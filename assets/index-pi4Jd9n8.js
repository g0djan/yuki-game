(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sc="172",cf=0,Gc=1,hf=2,Yu=1,Ku=2,ti=3,Gn=0,$t=1,Vt=2,li=0,Wi=1,$i=2,Vc=3,Wc=4,uf=5,Bi=100,df=101,ff=102,pf=103,mf=104,gf=200,vf=201,xf=202,yf=203,Qr=204,el=205,_f=206,Mf=207,bf=208,wf=209,Sf=210,Tf=211,Ef=212,Af=213,Cf=214,tl=0,nl=1,il=2,Ps=3,sl=4,ol=5,al=6,rl=7,oc=0,Rf=1,Pf=2,Ti=0,ju=1,$u=2,Zu=3,ac=4,kf=5,Ju=6,Qu=7,Xc="attached",Lf="detached",ed=300,ks=301,Ls=302,ll=303,cl=304,qa=306,Ds=1e3,wn=1001,Na=1002,Wt=1003,td=1004,vo=1005,Mt=1006,ba=1007,ai=1008,ui=1009,nd=1010,id=1011,To=1012,rc=1013,Zi=1014,mn=1015,rn=1016,lc=1017,cc=1018,Is=1020,sd=35902,od=1021,ad=1022,Pt=1023,rd=1024,ld=1025,Ts=1026,Ns=1027,hc=1028,uc=1029,cd=1030,dc=1031,fc=1033,wa=33776,Sa=33777,Ta=33778,Ea=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,vl=37808,xl=37809,yl=37810,_l=37811,Ml=37812,bl=37813,wl=37814,Sl=37815,Tl=37816,El=37817,Al=37818,Cl=37819,Rl=37820,Pl=37821,Aa=36492,kl=36494,Ll=36495,hd=36283,Dl=36284,Il=36285,Nl=36286,Eo=2300,Ao=2301,nr=2302,qc=2400,Yc=2401,Kc=2402,Df=2500,If=0,ud=1,Fl=2,Nf=3200,Ff=3201,Ya=0,Uf=1,bi="",Ut="srgb",sn="srgb-linear",Fa="linear",mt="srgb",ns=7680,jc=519,zf=512,Of=513,Bf=514,dd=515,Hf=516,Gf=517,Vf=518,Wf=519,Ul=35044,$c="300 es",ri=2e3,Ua=2001;class Xs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zc=1234567;const Mo=Math.PI/180,Fs=180/Math.PI;function Nn(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[o&255]+Xt[o>>8&255]+Xt[o>>16&255]+Xt[o>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function nt(o,e,t){return Math.max(e,Math.min(t,o))}function pc(o,e){return(o%e+e)%e}function Xf(o,e,t,n,i){return n+(o-e)*(i-n)/(t-e)}function qf(o,e,t){return o!==e?(t-o)/(e-o):0}function bo(o,e,t){return(1-t)*o+t*e}function Yf(o,e,t,n){return bo(o,e,1-Math.exp(-t*n))}function Kf(o,e=1){return e-Math.abs(pc(o,e*2)-e)}function jf(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function $f(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Zf(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Jf(o,e){return o+Math.random()*(e-o)}function Qf(o){return o*(.5-Math.random())}function ep(o){o!==void 0&&(Zc=o);let e=Zc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tp(o){return o*Mo}function np(o){return o*Fs}function ip(o){return(o&o-1)===0&&o!==0}function sp(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function op(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function ap(o,e,t,n,i){const s=Math.cos,a=Math.sin,r=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":o.set(r*h,l*u,l*d,r*c);break;case"YZY":o.set(l*d,r*h,l*u,r*c);break;case"ZXZ":o.set(l*u,l*d,r*h,r*c);break;case"XZX":o.set(r*h,l*p,l*f,r*c);break;case"YXY":o.set(l*f,r*h,l*p,r*c);break;case"ZYZ":o.set(l*p,l*f,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function gt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Ie={DEG2RAD:Mo,RAD2DEG:Fs,generateUUID:Nn,clamp:nt,euclideanModulo:pc,mapLinear:Xf,inverseLerp:qf,lerp:bo,damp:Yf,pingpong:Kf,smoothstep:jf,smootherstep:$f,randInt:Zf,randFloat:Jf,randFloatSpread:Qf,seededRandom:ep,degToRad:tp,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:sp,floorPowerOfTwo:op,setQuaternionFromProperEuler:ap,normalize:gt,denormalize:Dn};class Le{constructor(e=0,t=0){Le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class He{constructor(e,t,n,i,s,a,r,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,r,l,c)}set(e,t,n,i,s,a,r,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=r,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],_=i[1],M=i[4],x=i[7],S=i[2],w=i[5],T=i[8];return s[0]=a*v+r*_+l*S,s[3]=a*m+r*M+l*w,s[6]=a*g+r*x+l*T,s[1]=c*v+h*_+u*S,s[4]=c*m+h*M+u*w,s[7]=c*g+h*x+u*T,s[2]=d*v+f*_+p*S,s[5]=d*m+f*M+p*w,s[8]=d*g+f*x+p*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*r*c-n*s*h+n*r*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=h*a-r*c,d=r*l-h*s,f=c*s-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(r*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-r*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,r){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*r)+a+e,-i*c,i*l,-i*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(ir.makeScale(e,t)),this}rotate(e){return this.premultiply(ir.makeRotation(-e)),this}translate(e,t){return this.premultiply(ir.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ir=new He;function fd(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Co(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function rp(){const o=Co("canvas");return o.style.display="block",o}const Jc={};function Ms(o){o in Jc||(Jc[o]=!0,console.warn(o))}function lp(o,e,t){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function cp(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hp(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function up(){const o={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mt&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[sn]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:Qc,fromXYZ:eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Qc,fromXYZ:eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),o}const st=up();function ci(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Es(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let is;class dp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{is===void 0&&(is=Co("canvas")),is.width=e.width,is.height=e.height;const n=is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Co("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ci(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fp=0;class pd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?s.push(sr(i[a].image)):s.push(sr(i[a]))}else s=sr(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function sr(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?dp.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pp=0;class Ht extends Xs{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=wn,i=wn,s=Mt,a=ai,r=Pt,l=ui,c=Ht.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Nn(),this.name="",this.source=new pd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=ed;Ht.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,n=0,i=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,x=(f+1)/2,S=(g+1)/2,w=(h+d)/4,T=(u+v)/4,A=(p+m)/4;return M>x&&M>S?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=w/n,s=T/n):x>S?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=A/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=T/s,i=A/s),this.set(n,i,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mp extends Xs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new pd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends mp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class md extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gp extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,r){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(r===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==p){let m=1-r;const g=l*d+c*f+h*p+u*v,_=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const S=Math.sqrt(M),w=Math.atan2(S,g*_);m=Math.sin(m*w)/S,r=Math.sin(r*w)/S}const x=r*_;if(l=l*m+d*x,c=c*m+f*x,h=h*m+p*x,u=u*m+v*x,m===1-r){const S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){const r=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=r*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-r*f,e[t+2]=c*p+h*f+r*d-l*u,e[t+3]=h*p-r*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(i/2),u=r(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+r+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>r&&n>u){const f=2*Math.sqrt(1+n-r-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(r>u){const f=2*Math.sqrt(1+r-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-r);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*r+i*c-s*l,this._y=i*h+a*l+s*r-n*c,this._z=s*h+a*c+n*l-i*r,this._w=a*h-n*r-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let r=a*e._w+n*e._x+i*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*i-r*n),h=2*(r*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-r*h,this.y=n+l*h+r*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,r=t.y,l=t.z;return this.x=i*l-s*r,this.y=s*a-n*l,this.z=n*r-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return or.copy(this).projectOnVector(e),this.sub(or)}reflect(e){return this.sub(or.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const or=new E,th=new pn;class di{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Oo.subVectors(this.max,to),ss.subVectors(e.a,to),os.subVectors(e.b,to),as.subVectors(e.c,to),fi.subVectors(os,ss),pi.subVectors(as,os),Ci.subVectors(ss,as);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ci.z,Ci.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ci.z,0,-Ci.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ci.y,Ci.x,0];return!ar(t,ss,os,as,Oo)||(t=[1,0,0,0,1,0,0,0,1],!ar(t,ss,os,as,Oo))?!1:(Bo.crossVectors(fi,pi),t=[Bo.x,Bo.y,Bo.z],ar(t,ss,os,as,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Kn=[new E,new E,new E,new E,new E,new E,new E,new E],Rn=new E,zo=new di,ss=new E,os=new E,as=new E,fi=new E,pi=new E,Ci=new E,to=new E,Oo=new E,Bo=new E,Ri=new E;function ar(o,e,t,n,i){for(let s=0,a=o.length-3;s<=a;s+=3){Ri.fromArray(o,s);const r=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const vp=new di,no=new E,rr=new E;class Wn{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);const t=no.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(no,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(rr)),this.expandByPoint(no.copy(e.center).sub(rr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new E,lr=new E,Ho=new E,mi=new E,cr=new E,Go=new E,hr=new E;class Ka{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){lr.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(lr);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ho),r=mi.dot(this.direction),l=-mi.dot(Ho),c=mi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*l-r,d=a*r-l,p=s*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*r)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+r)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+r)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(lr).addScaledVector(Ho,d),f}intersectSphere(e,t){jn.subVectors(e.center,this.origin);const n=jn.dot(this.direction),i=jn.dot(jn)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(r=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(r=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,i,s){cr.subVectors(t,e),Go.subVectors(n,e),hr.crossVectors(cr,Go);let a=this.direction.dot(hr),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;mi.subVectors(this.origin,e);const l=r*this.direction.dot(Go.crossVectors(mi,Go));if(l<0)return null;const c=r*this.direction.dot(cr.cross(mi));if(c<0||l+c>a)return null;const h=-r*mi.dot(hr);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,t,n,i,s,a,r,l,c,h,u,d,f,p,v,m){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,r,l,c,h,u,d,f,p,v,m)}set(e,t,n,i,s,a,r,l,c,h,u,d,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=r,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*h,f=a*u,p=r*h,v=r*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-r*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*r,t[4]=p*r-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-r,t[2]=f*r-p,t[6]=v+d*r,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*r,t[4]=-a*u,t[8]=p+f*r,t[1]=f+p*r,t[5]=a*h,t[9]=v-d*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,p=r*h,v=r*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,p=r*l,v=r*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-r*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,p=r*l,v=r*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=r*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,yp)}lookAt(e,t,n){const i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),gi.crossVectors(n,un),gi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),gi.crossVectors(n,un)),gi.normalize(),Vo.crossVectors(un,gi),i[0]=gi.x,i[4]=Vo.x,i[8]=un.x,i[1]=gi.y,i[5]=Vo.y,i[9]=un.y,i[2]=gi.z,i[6]=Vo.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],M=n[7],x=n[11],S=n[15],w=i[0],T=i[4],A=i[8],b=i[12],y=i[1],C=i[5],I=i[9],L=i[13],O=i[2],z=i[6],k=i[10],N=i[14],F=i[3],H=i[7],W=i[11],j=i[15];return s[0]=a*w+r*y+l*O+c*F,s[4]=a*T+r*C+l*z+c*H,s[8]=a*A+r*I+l*k+c*W,s[12]=a*b+r*L+l*N+c*j,s[1]=h*w+u*y+d*O+f*F,s[5]=h*T+u*C+d*z+f*H,s[9]=h*A+u*I+d*k+f*W,s[13]=h*b+u*L+d*N+f*j,s[2]=p*w+v*y+m*O+g*F,s[6]=p*T+v*C+m*z+g*H,s[10]=p*A+v*I+m*k+g*W,s[14]=p*b+v*L+m*N+g*j,s[3]=_*w+M*y+x*O+S*F,s[7]=_*T+M*C+x*z+S*H,s[11]=_*A+M*I+x*k+S*W,s[15]=_*b+M*L+x*N+S*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],r=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+s*l*u-i*c*u-s*r*d+n*c*d+i*r*f-n*l*f)+v*(+t*l*f-t*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+m*(+t*c*u-t*r*f-s*a*u+n*a*f+s*r*h-n*c*h)+g*(-i*r*h-t*l*u+t*r*d+i*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=u*m*c-v*d*c+v*l*f-r*m*f-u*l*g+r*d*g,M=p*d*c-h*m*c-p*l*f+a*m*f+h*l*g-a*d*g,x=h*v*c-p*u*c+p*r*f-a*v*f-h*r*g+a*u*g,S=p*u*l-h*v*l-p*r*d+a*v*d+h*r*m-a*u*m,w=t*_+n*M+i*x+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=_*T,e[1]=(v*d*s-u*m*s-v*i*f+n*m*f+u*i*g-n*d*g)*T,e[2]=(r*m*s-v*l*s+v*i*c-n*m*c-r*i*g+n*l*g)*T,e[3]=(u*l*s-r*d*s-u*i*c+n*d*c+r*i*f-n*l*f)*T,e[4]=M*T,e[5]=(h*m*s-p*d*s+p*i*f-t*m*f-h*i*g+t*d*g)*T,e[6]=(p*l*s-a*m*s-p*i*c+t*m*c+a*i*g-t*l*g)*T,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*f+t*l*f)*T,e[8]=x*T,e[9]=(p*u*s-h*v*s-p*n*f+t*v*f+h*n*g-t*u*g)*T,e[10]=(a*v*s-p*r*s+p*n*c-t*v*c-a*n*g+t*r*g)*T,e[11]=(h*r*s-a*u*s-h*n*c+t*u*c+a*n*f-t*r*f)*T,e[12]=S*T,e[13]=(h*v*i-p*u*i+p*n*d-t*v*d-h*n*m+t*u*m)*T,e[14]=(p*r*i-a*v*i-p*n*l+t*v*l+a*n*m-t*r*m)*T,e[15]=(a*u*i-h*r*i+h*n*l-t*u*l-a*n*d+t*r*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,r=e.y,l=e.z,c=s*a,h=s*r;return this.set(c*a+n,c*r-i*l,c*l+i*r,0,c*r+i*l,h*r+n,h*l-i*a,0,c*l-i*r,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,r=t._z,l=t._w,c=s+s,h=a+a,u=r+r,d=s*c,f=s*h,p=s*u,v=a*h,m=a*u,g=r*u,_=l*c,M=l*h,x=l*u,S=n.x,w=n.y,T=n.z;return i[0]=(1-(v+g))*S,i[1]=(f+x)*S,i[2]=(p-M)*S,i[3]=0,i[4]=(f-x)*w,i[5]=(1-(d+g))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(p+M)*T,i[9]=(m-_)*T,i[10]=(1-(d+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=rs.set(i[0],i[1],i[2]).length();const a=rs.set(i[4],i[5],i[6]).length(),r=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Pn.copy(this);const c=1/s,h=1/a,u=1/r;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=s,n.y=a,n.z=r,this}makePerspective(e,t,n,i,s,a,r=ri){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,p;if(r===ri)f=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(r===Ua)f=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,r=ri){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,f=(n+i)*h;let p,v;if(r===ri)p=(a+s)*u,v=-2*u;else if(r===Ua)p=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rs=new E,Pn=new Ze,xp=new E(0,0,0),yp=new E(1,1,1),gi=new E,Vo=new E,un=new E,nh=new Ze,ih=new pn;class Fn{constructor(e=0,t=0,n=0,i=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],r=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _p=0;const sh=new E,ls=new pn,$n=new Ze,Wo=new E,io=new E,Mp=new E,bp=new pn,oh=new E(1,0,0),ah=new E(0,1,0),rh=new E(0,0,1),lh={type:"added"},wp={type:"removed"},cs={type:"childadded",child:null},ur={type:"childremoved",child:null};class _t extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new E,t=new Fn,n=new pn,i=new E(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new He}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(ah,e)}rotateZ(e){return this.rotateOnAxis(rh,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(ah,e)}translateZ(e){return this.translateOnAxis(rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(io,Wo,this.up):$n.lookAt(Wo,io,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),cs.child=e,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp),ur.child=e,this.dispatchEvent(ur),ur.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,Mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(e.materials,this.material[l]));i.material=r}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(s(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}_t.DEFAULT_UP=new E(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new E,Zn=new E,dr=new E,Jn=new E,hs=new E,us=new E,ch=new E,fr=new E,pr=new E,mr=new E,gr=new ut,vr=new ut,xr=new ut;class In{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){kn.subVectors(i,t),Zn.subVectors(n,t),dr.subVectors(e,t);const a=kn.dot(kn),r=kn.dot(Zn),l=kn.dot(dr),c=Zn.dot(Zn),h=Zn.dot(dr),u=a*c-r*r;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-r*h)*d,p=(a*h-r*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,i,s,a,r,l){return this.getBarycoord(e,t,n,i,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(r,Jn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return gr.setScalar(0),vr.setScalar(0),xr.setScalar(0),gr.fromBufferAttribute(e,t),vr.fromBufferAttribute(e,n),xr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(gr,s.x),a.addScaledVector(vr,s.y),a.addScaledVector(xr,s.z),a}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),Zn.subVectors(e,t),kn.cross(Zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),kn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return In.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,r;hs.subVectors(i,n),us.subVectors(s,n),fr.subVectors(e,n);const l=hs.dot(fr),c=us.dot(fr);if(l<=0&&c<=0)return t.copy(n);pr.subVectors(e,i);const h=hs.dot(pr),u=us.dot(pr);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(hs,a);mr.subVectors(e,s);const f=hs.dot(mr),p=us.dot(mr);if(p>=0&&f<=p)return t.copy(s);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return r=c/(c-p),t.copy(n).addScaledVector(us,r);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return ch.subVectors(s,i),r=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(ch,r);const g=1/(m+v+d);return a=v*g,r=d*g,t.copy(n).addScaledVector(hs,a).addScaledVector(us,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function yr(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=pc(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=yr(a,s,e+1/3),this.g=yr(a,s,e),this.b=yr(a,s,e-1/3)}return st.toWorkingColorSpace(this,i),this}setStyle(e,t=Ut){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const n=vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return st.fromWorkingColorSpace(qt.copy(this),e),Math.round(nt(qt.r*255,0,255))*65536+Math.round(nt(qt.g*255,0,255))*256+Math.round(nt(qt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(qt.copy(this),t);const n=qt.r,i=qt.g,s=qt.b,a=Math.max(n,i,s),r=Math.min(n,i,s);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=h<=.5?u/(a+r):u/(2-a-r),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Ut){st.fromWorkingColorSpace(qt.copy(this),e);const t=qt.r,n=qt.g,i=qt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Xo);const n=bo(vi.h,Xo.h,t),i=bo(vi.s,Xo.s,t),s=bo(vi.l,Xo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new pe;pe.NAMES=vd;let Sp=0;class Tn extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Wi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qr,this.blendDst=el,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qr&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const r in s){const l=s[r];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ln extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const si=Tp();function Tp(){const o=new ArrayBuffer(4),e=new Float32Array(o),t=new Uint32Array(o),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),r=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(r[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:r}}function Ep(o){Math.abs(o)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),o=nt(o,-65504,65504),si.floatView[0]=o;const e=si.uint32View[0],t=e>>23&511;return si.baseTable[t]+((e&8388607)>>si.shiftTable[t])}function Ap(o){const e=o>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[e]+(o&1023)]+si.exponentTable[e],si.floatView[0]}const _r={toHalfFloat:Ep,fromHalfFloat:Ap},Lt=new E,qo=new Le;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ul,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ul&&(e.usage=this.usage),e}}class xd extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yd extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Je extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Cp=0;const yn=new Ze,Mr=new _t,ds=new E,dn=new di,so=new di,Bt=new E;class St extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fd(e)?yd:xd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Mr.lookAt(e),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const r=t[s];so.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(dn.min,so.min),dn.expandByPoint(Bt),Bt.addVectors(dn.max,so.max),dn.expandByPoint(Bt)):(dn.expandByPoint(so.min),dn.expandByPoint(so.max))}dn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Bt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let s=0,a=t.length;s<a;s++){const r=t[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Bt.fromBufferAttribute(r,c),l&&(ds.fromBufferAttribute(e,c),Bt.add(ds)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let A=0;A<n.count;A++)r[A]=new E,l[A]=new E;const c=new E,h=new E,u=new E,d=new Le,f=new Le,p=new Le,v=new E,m=new E;function g(A,b,y){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,b),p.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),r[A].add(v),r[b].add(v),r[y].add(v),l[A].add(m),l[b].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,b=_.length;A<b;++A){const y=_[A],C=y.start,I=y.count;for(let L=C,O=C+I;L<O;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new E,x=new E,S=new E,w=new E;function T(A){S.fromBufferAttribute(i,A),w.copy(S);const b=r[A];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),x.crossVectors(w,b);const C=x.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,C)}for(let A=0,b=_.length;A<b;++A){const y=_[A],C=y.start,I=y.count;for(let L=C,O=C+I;L<O;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new E,s=new E,a=new E,r=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),r.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),r.add(h),l.add(h),c.add(h),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=e(l,n);t.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hh=new Ze,Pi=new Ka,Yo=new Wn,uh=new E,Ko=new E,jo=new E,$o=new E,br=new E,Zo=new E,dh=new E,Jo=new E;class We extends _t{constructor(e=new St,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const r=this.morphTargetInfluences;if(s&&r){Zo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],u=s[l];h!==0&&(br.fromBufferAttribute(u,e),a?Zo.addScaledVector(br,h):Zo.addScaledVector(br.sub(t),h))}t.add(Zo)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Pi.copy(e.ray).recast(e.near),!(Yo.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Yo,uh)===null||Pi.origin.distanceToSquared(uh)>(e.far-e.near)**2))&&(hh.copy(s).invert(),Pi.copy(e.ray).applyMatrix4(hh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,S=M;x<S;x+=3){const w=r.getX(x),T=r.getX(x+1),A=r.getX(x+2);i=Qo(this,g,e,n,c,h,u,w,T,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const _=r.getX(m),M=r.getX(m+1),x=r.getX(m+2);i=Qo(this,a,e,n,c,h,u,_,M,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,S=M;x<S;x+=3){const w=x,T=x+1,A=x+2;i=Qo(this,g,e,n,c,h,u,w,T,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const _=m,M=m+1,x=m+2;i=Qo(this,a,e,n,c,h,u,_,M,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Rp(o,e,t,n,i,s,a,r){let l;if(e.side===$t?l=n.intersectTriangle(a,s,i,!0,r):l=n.intersectTriangle(i,s,a,e.side===Gn,r),l===null)return null;Jo.copy(r),Jo.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:o}}function Qo(o,e,t,n,i,s,a,r,l,c){o.getVertexPosition(r,Ko),o.getVertexPosition(l,jo),o.getVertexPosition(c,$o);const h=Rp(o,e,t,n,Ko,jo,$o,dh);if(h){const u=new E;In.getBarycoord(dh,Ko,jo,$o,u),i&&(h.uv=In.getInterpolatedAttribute(i,r,l,c,u,new Le)),s&&(h.uv1=In.getInterpolatedAttribute(s,r,l,c,u,new Le)),a&&(h.normal=In.getInterpolatedAttribute(a,r,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new E,materialIndex:0};In.getNormal(Ko,jo,$o,d.normal),h.face=d,h.barycoord=u}return h}class es extends St{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function p(v,m,g,_,M,x,S,w,T,A,b){const y=x/T,C=S/A,I=x/2,L=S/2,O=w/2,z=T+1,k=A+1;let N=0,F=0;const H=new E;for(let W=0;W<k;W++){const j=W*C-L;for(let ee=0;ee<z;ee++){const J=ee*y-I;H[v]=J*_,H[m]=j*M,H[g]=O,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[g]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(ee/T),u.push(1-W/A),N+=1}}for(let W=0;W<A;W++)for(let j=0;j<T;j++){const ee=d+j+z*W,J=d+j+z*(W+1),G=d+(j+1)+z*(W+1),ne=d+(j+1)+z*W;l.push(ee,J,ne),l.push(J,G,ne),F+=6}r.addGroup(f,F,b),f+=F,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Us(o){const e={};for(const t in o){e[t]={};for(const n in o[t]){const i=o[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(o){const e={};for(let t=0;t<o.length;t++){const n=Us(o[t]);for(const i in n)e[i]=n[i]}return e}function Pp(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function _d(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Ro={clone:Us,merge:en};var kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ht extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Md extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new E,fh=new Le,ph=new Le;class Kt extends Md{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,fh,ph),t.subVectors(ph,fh)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fs=-90,ps=1;class bd extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Kt(fs,ps,e,t);i.layers=this.layers,this.add(i);const s=new Kt(fs,ps,e,t);s.layers=this.layers,this.add(s);const a=new Kt(fs,ps,e,t);a.layers=this.layers,this.add(a);const r=new Kt(fs,ps,e,t);r.layers=this.layers,this.add(r);const l=new Kt(fs,ps,e,t);l.layers=this.layers,this.add(l);const c=new Kt(fs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,r,l]=t;for(const c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,r),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class wd extends Ht{constructor(e,t,n,i,s,a,r,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,n,i,s,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mc extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wd(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new es(5,5,5),s=new ht({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:li});s.uniforms.tEquirect.value=t;const a=new We(i,s),r=t.minFilter;return t.minFilter===ai&&(t.minFilter=Mt),new bd(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class ja extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Dp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ul,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jt=new E;class gc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new gc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const mh=new E,gh=new ut,vh=new ut,Ip=new E,xh=new Ze,ea=new E,wr=new Wn,yh=new Ze,Sr=new Ka;class vc extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xc,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingBox.expandByPoint(ea)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingSphere.expandByPoint(ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),e.ray.intersectsSphere(wr)!==!1&&(yh.copy(i).invert(),Sr.copy(e.ray).applyMatrix4(yh),!(this.boundingBox!==null&&Sr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;gh.fromBufferAttribute(i.attributes.skinIndex,e),vh.fromBufferAttribute(i.attributes.skinWeight,e),mh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=vh.getComponent(s);if(a!==0){const r=gh.getComponent(s);xh.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),t.addScaledVector(Ip.copy(mh).applyMatrix4(xh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Sd extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zs extends Ht{constructor(e=null,t=1,n=1,i,s,a,r,l,c=Wt,h=Wt,u,d){super(null,a,r,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _h=new Ze,Np=new Ze;class xc{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const r=e[s]?e[s].matrixWorld:Np;_h.multiplyMatrices(r,t[s]),_h.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new xc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new zs(t,e,e,Pt,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Sd),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const r=n[i];e.boneInverses.push(r.toArray())}return e}}class zl extends Nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new Ze,Mh=new Ze,ta=[],bh=new di,Fp=new Ze,oo=new We,ao=new Wn;class hi extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),bh.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(bh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),ao.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ms),Mh.multiplyMatrices(n,ms),oo.matrixWorld=Mh,oo.raycast(e,ta);for(let a=0,r=ta.length;a<r;a++){const l=ta[a];l.instanceId=s,l.object=this,t.push(l)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(i*this.count),i,this.count,hc,mn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=r,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Tr=new E,Up=new E,zp=new He;class zi{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Tr.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Tr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||zp.getNormalMatrix(e),i=this.coplanarPoint(Tr).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ki=new Wn,na=new E;class yc{constructor(e=new zi,t=new zi,n=new zi,i=new zi,s=new zi,a=new zi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri){const n=this.planes,i=e.elements,s=i[0],a=i[1],r=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],v=i[10],m=i[11],g=i[12],_=i[13],M=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,m-f,x-g).normalize(),n[1].setComponents(l+s,d+c,m+f,x+g).normalize(),n[2].setComponents(l+a,d+h,m+p,x+_).normalize(),n[3].setComponents(l-a,d-h,m-p,x-_).normalize(),n[4].setComponents(l-r,d-u,m-v,x-M).normalize(),t===ri)n[5].setComponents(l+r,d+u,m+v,x+M).normalize();else if(t===Ua)n[5].setComponents(r,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(na.x=i.normal.x>0?e.max.x:e.min.x,na.y=i.normal.y>0?e.max.y:e.min.y,na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Td extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const za=new E,Oa=new E,wh=new Ze,ro=new Ka,ia=new Wn,Er=new E,Sh=new E;class _c extends _t{constructor(e=new St,t=new Td){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)za.fromBufferAttribute(t,i-1),Oa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=za.distanceTo(Oa);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=s,e.ray.intersectsSphere(ia)===!1)return;wh.copy(i).invert(),ro.copy(e.ray).applyMatrix4(wh);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){const g=h.getX(v),_=h.getX(v+1),M=sa(this,e,ro,l,g,_);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=sa(this,e,ro,l,v,m);g&&t.push(g)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){const g=sa(this,e,ro,l,v,v+1);g&&t.push(g)}if(this.isLineLoop){const v=sa(this,e,ro,l,p-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function sa(o,e,t,n,i,s){const a=o.geometry.attributes.position;if(za.fromBufferAttribute(a,i),Oa.fromBufferAttribute(a,s),t.distanceSqToSegment(za,Oa,Er,Sh)>n)return;Er.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(Er);if(!(l<e.near||l>e.far))return{distance:l,point:Sh.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}const Th=new E,Eh=new E;class Op extends _c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Th.fromBufferAttribute(t,i),Eh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Th.distanceTo(Eh);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bp extends _c{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ed extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ah=new Ze,Ol=new Ka,oa=new Wn,aa=new E;class Ad extends _t{constructor(e=new St,t=new Ed){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=s,e.ray.intersectsSphere(oa)===!1)return;Ah.copy(i).invert(),Ol.copy(e.ray).applyMatrix4(Ah);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,v=f;p<v;p++){const m=c.getX(p);aa.fromBufferAttribute(u,m),Ch(aa,m,l,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)aa.fromBufferAttribute(u,p),Ch(aa,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Ch(o,e,t,n,i,s,a){const r=Ol.distanceSqToPoint(o);if(r<t){const l=new E;Ol.closestPointToPoint(o,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Et extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Cd extends Ht{constructor(e,t,n,i,s,a,r,l,c,h=Ts){if(h!==Ts&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ts&&(n=Zi),n===void 0&&h===Ns&&(n=Is),super(null,i,s,a,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Os extends St{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let p=0;const v=[],m=n/2;let g=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function _(){const x=new E,S=new E;let w=0;const T=(t-e)/n;for(let A=0;A<=s;A++){const b=[],y=A/s,C=y*(t-e)+e;for(let I=0;I<=i;I++){const L=I/i,O=L*l+r,z=Math.sin(O),k=Math.cos(O);S.x=C*z,S.y=-y*n+m,S.z=C*k,u.push(S.x,S.y,S.z),x.set(z,T,k).normalize(),d.push(x.x,x.y,x.z),f.push(L,1-y),b.push(p++)}v.push(b)}for(let A=0;A<i;A++)for(let b=0;b<s;b++){const y=v[b][A],C=v[b+1][A],I=v[b+1][A+1],L=v[b][A+1];(e>0||b!==0)&&(h.push(y,C,L),w+=3),(t>0||b!==s-1)&&(h.push(C,I,L),w+=3)}c.addGroup(g,w,0),g+=w}function M(x){const S=p,w=new Le,T=new E;let A=0;const b=x===!0?e:t,y=x===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),p++;const C=p;for(let I=0;I<=i;I++){const O=I/i*l+r,z=Math.cos(O),k=Math.sin(O);T.x=b*k,T.y=m*y,T.z=b*z,u.push(T.x,T.y,T.z),d.push(0,y,0),w.x=z*.5+.5,w.y=k*.5*y+.5,f.push(w.x,w.y),p++}for(let I=0;I<i;I++){const L=S+I,O=C+I;x===!0?h.push(O,O+1,L):h.push(O+1,O,L),A+=3}c.addGroup(g,A,x===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $a extends Os{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,r=Math.PI*2){super(0,e,t,n,i,s,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(e){return new $a(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mc extends St{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];r(i),c(n),h(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(_){const M=new E,x=new E,S=new E;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],x),f(t[w+2],S),l(M,x,S,_)}function l(_,M,x,S){const w=S+1,T=[];for(let A=0;A<=w;A++){T[A]=[];const b=_.clone().lerp(x,A/w),y=M.clone().lerp(x,A/w),C=w-A;for(let I=0;I<=C;I++)I===0&&A===w?T[A][I]=b:T[A][I]=b.clone().lerp(y,I/C)}for(let A=0;A<w;A++)for(let b=0;b<2*(w-A)-1;b++){const y=Math.floor(b/2);b%2===0?(d(T[A][y+1]),d(T[A+1][y]),d(T[A][y])):(d(T[A][y+1]),d(T[A+1][y+1]),d(T[A+1][y]))}}function c(_){const M=new E;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(_),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){const _=new E;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];const x=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;a.push(x,1-S)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){const M=a[_+0],x=a[_+2],S=a[_+4],w=Math.max(M,x,S),T=Math.min(M,x,S);w>.9&&T<.1&&(M<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,M){const x=_*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function p(){const _=new E,M=new E,x=new E,S=new E,w=new Le,T=new Le,A=new Le;for(let b=0,y=0;b<s.length;b+=9,y+=6){_.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),w.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),A.set(a[y+4],a[y+5]),S.copy(_).add(M).add(x).divideScalar(3);const C=m(S);v(w,y+0,_,C),v(T,y+2,M,C),v(A,y+4,x,C)}}function v(_,M,x,S){S<0&&_.x===1&&(a[M]=_.x-1),x.x===0&&x.z===0&&(a[M]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.vertices,e.indices,e.radius,e.details)}}class Ba extends Mc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ba(e.radius,e.detail)}}class En extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,r=Math.floor(n),l=Math.floor(i),c=r+1,h=l+1,u=e/r,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const _=g*d-a;for(let M=0;M<c;M++){const x=M*u-s;p.push(x,-_,0),v.push(0,0,1),m.push(M/r),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<r;_++){const M=_+c*g,x=_+c*(g+1),S=_+1+c*(g+1),w=_+1+c*g;f.push(M,x,w),f.push(x,S,w)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vn extends St{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const h=[],u=new E,d=new E,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const _=[],M=g/n;let x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const w=S/t;u.x=-e*Math.cos(i+w*s)*Math.sin(a+M*r),u.y=e*Math.cos(a+M*r),u.z=e*Math.sin(i+w*s)*Math.sin(a+M*r),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+x,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const M=h[g][_+1],x=h[g][_],S=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&f.push(M,x,w),(g!==n-1||l<Math.PI)&&f.push(x,S,w)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Po extends St{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],l=[],c=[],h=new E,u=new E,d=new E;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),r.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,_=(i+1)*f+p;a.push(v,m,_),a.push(m,g,_)}this.setIndex(a),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Hp extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xi extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xn extends Xi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ji extends Tn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Gp extends Tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vp extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wp extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ra(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function Xp(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function qp(o){function e(i,s){return o[i]-o[s]}const t=o.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rh(o,e,t){const n=o.length,i=new o.constructor(n);for(let s=0,a=0;a!==n;++s){const r=t[s]*e;for(let l=0;l!==e;++l)i[a++]=o[r+l]}return i}function Rd(o,e,t,n){let i=1,s=o[0];for(;s!==void 0&&s[n]===void 0;)s=o[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=o[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=o[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=o[i++];while(s!==void 0)}class Io{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let r=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){const r=t[1];e<r&&(n=2,s=r);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){const r=n+a>>>1;e<t[r]?a=r:n=r+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Yp extends Io{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,r=i[s],l=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case Yc:s=e,r=2*t-n;break;case Kc:s=i.length-2,r=t+i[s]-i[s+1];break;default:s=e,r=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=e,l=2*n-t;break;case Kc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-r),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*v+.5*p,x=f*m-f*v;for(let S=0;S!==r;++S)s[S]=g*a[h+S]+_*a[c+S]+M*a[l+S]+x*a[u+S];return s}}class Kp extends Io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==r;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}}class jp extends Io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class qn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case nr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return nr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let r=0;r!==s;r++){const l=n[r];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,l,a),e=!1;break}a=l}if(i!==void 0&&Xp(i))for(let r=0,l=i.length;r!==l;++r){const c=i[r];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nr,s=e.length-1;let a=1;for(let r=1;r<s;++r){let l=!1;const c=e[r],h=e[r+1];if(c!==h&&(r!==1||c!==e[0]))if(i)l=!0;else{const u=r*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(r!==a){e[a]=e[r];const u=r*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let r=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[r+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ao;class qs extends qn{constructor(e,t,n){super(e,t,n)}}qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Eo;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Pd extends qn{}Pd.prototype.ValueTypeName="color";class Bs extends qn{}Bs.prototype.ValueTypeName="number";class $p extends Io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=(n-t)/(i-t);let c=e*r;for(let h=c+r;c!==h;c+=4)pn.slerpFlat(s,0,a,c-r,a,c,l);return s}}class Hs extends qn{InterpolantFactoryMethodLinear(e){return new $p(this.times,this.values,this.getValueSize(),e)}}Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ys extends qn{constructor(e,t,n){super(e,t,n)}}Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Eo;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends qn{}Gs.prototype.ValueTypeName="vector";class Zp{constructor(e="",t=-1,n=[],i=Df){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Nn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,r=n.length;a!==r;++a)t.push(Qp(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(qn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let r=0;r<s;r++){let l=[],c=[];l.push((r+s-1)%s,r,(r+1)%s),c.push(0,1,0);const h=qp(l);l=Rh(l,1,h),c=Rh(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Bs(".morphTargetInfluences["+t[r].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let r=0,l=e.length;r<l;r++){const c=e[r],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const r in i)a.push(this.CreateFromMorphTargetSequence(r,i[r],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,v){if(f.length!==0){const m=[],g=[];Rd(f,m,g,p),m.length!==0&&v.push(new u(d,m,g))}},i=[],s=e.name||"default",a=e.fps||30,r=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const m=[],g=[];for(let _=0;_!==d[p].morphTargets.length;++_){const M=d[p];m.push(M.time),g.push(M.morphTarget===v?1:0)}i.push(new Bs(".morphTargetInfluence["+v+"]",m,g))}l=f.length*a}else{const f=".bones["+t[u].name+"]";n(Gs,f+".position",d,"pos",i),n(Hs,f+".quaternion",d,"rot",i),n(Gs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,r)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Jp(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bs;case"vector":case"vector2":case"vector3":case"vector4":return Gs;case"color":return Pd;case"quaternion":return Hs;case"bool":case"boolean":return qs;case"string":return Ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function Qp(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Jp(o.type);if(o.times===void 0){const t=[],n=[];Rd(o.keys,t,n,"value"),o.times=t,o.values=n}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const wi={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class em{constructor(e,t,n){const i=this;let s=!1,a=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){r++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,r),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,r),a===r&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const tm=new em;class Ks{constructor(e){this.manager=e!==void 0?e:tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ks.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qn={};class nm extends Error{constructor(e,t){super(e),this.response=t}}class kd extends Ks{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=wi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Qn[e]!==void 0){Qn[e].push({onLoad:t,onProgress:n,onError:i});return}Qn[e]=[],Qn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),r=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Qn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let v=0;const m=new ReadableStream({start(g){_();function _(){u.read().then(({done:M,value:x})=>{if(M)g.close();else{v+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let w=0,T=h.length;w<T;w++){const A=h[w];A.onProgress&&A.onProgress(S)}g.enqueue(x),_()}},M=>{g.error(M)})}}});return new Response(m)}else throw new nm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,r));case"json":return c.json();default:if(r===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(r),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{wi.add(e,c);const h=Qn[e];delete Qn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Qn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Qn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class im extends Ks{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=wi.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const r=Co("img");function l(){h(),wi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),s.manager.itemStart(e),r.src=e,r}}class sm extends Ks{constructor(e){super(e)}load(e,t,n,i){const s=new Ht,a=new im(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(r){s.image=r,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class No extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class om extends No{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ar=new Ze,Ph=new E,kh=new E;class bc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ph),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),Ar.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ar),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ar)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class am extends bc{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class rm extends No{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new am}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Lh=new Ze,lo=new E,Cr=new E;class lm extends bc{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),Cr.copy(n.position),Cr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cr),n.updateMatrixWorld(),i.makeTranslation(-lo.x,-lo.y,-lo.z),Lh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh)}}class Bn extends No{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class js extends Md{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,r=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class cm extends bc{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wc extends No{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new cm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hm extends No{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class wo{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class um extends Ks{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=wi.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader;const l=fetch(e,r).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),wi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});wi.add(e,l),s.manager.itemStart(e)}}class dm extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ld{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Dh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Dh(){return performance.now()}const Sc="\\[\\]\\.:\\/",fm=new RegExp("["+Sc+"]","g"),Tc="[^"+Sc+"]",pm="[^"+Sc.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",Tc),gm=/(WCOD+)?/.source.replace("WCOD",pm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),ym=new RegExp("^"+mm+gm+vm+xm+"$"),_m=["material","materials","bones","map"];class Mm{constructor(e,t,n){const i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new vt.Composite(e,t,n):new vt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){const t=ym.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);_m.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const r=s[a];if(r.name===t||r.uuid===t)return r;const l=n(r.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=vt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?r=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=Mm;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Ih(o,e,t,n){const i=bm(n);switch(t){case od:return o*e;case rd:return o*e;case ld:return o*e*2;case hc:return o*e/i.components*i.byteLength;case uc:return o*e/i.components*i.byteLength;case cd:return o*e*2/i.components*i.byteLength;case dc:return o*e*2/i.components*i.byteLength;case ad:return o*e*3/i.components*i.byteLength;case Pt:return o*e*4/i.components*i.byteLength;case fc:return o*e*4/i.components*i.byteLength;case wa:case Sa:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Ea:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ul:case fl:return Math.max(o,16)*Math.max(e,8)/4;case hl:case dl:return Math.max(o,8)*Math.max(e,8)/2;case pl:case ml:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Aa:case kl:case Ll:return Math.ceil(o/4)*Math.ceil(e/4)*16;case hd:case Dl:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Il:case Nl:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bm(o){switch(o){case ui:case nd:return{byteLength:1,components:1};case To:case id:case rn:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case Zi:case rc:case mn:return{byteLength:4,components:1};case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dd(){let o=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=o.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=o.requestAnimationFrame(i),e=!0)},stop:function(){o.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){o=s}}}function wm(o){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,r),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(o.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:s,update:a}}var Sm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
#endif`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,b0=`struct PhysicalMaterial {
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
}`,w0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,tv=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Sm,alphahash_pars_fragment:Tm,alphamap_fragment:Em,alphamap_pars_fragment:Am,alphatest_fragment:Cm,alphatest_pars_fragment:Rm,aomap_fragment:Pm,aomap_pars_fragment:km,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Im,beginnormal_vertex:Nm,bsdfs:Fm,iridescence_fragment:Um,bumpmap_pars_fragment:zm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:qm,common:Ym,cube_uv_reflection_fragment:Km,defaultnormal_vertex:jm,displacementmap_pars_vertex:$m,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Qm,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:g0,envmap_vertex:a0,fog_vertex:r0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:d0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:v0,lights_toon_pars_fragment:x0,lights_phong_fragment:y0,lights_phong_pars_fragment:_0,lights_physical_fragment:M0,lights_physical_pars_fragment:b0,lights_fragment_begin:w0,lights_fragment_maps:S0,lights_fragment_end:T0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:R0,map_fragment:P0,map_pars_fragment:k0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:N0,morphinstance_vertex:F0,morphcolor_vertex:U0,morphnormal_vertex:z0,morphtarget_pars_vertex:O0,morphtarget_vertex:B0,normal_fragment_begin:H0,normal_fragment_maps:G0,normal_pars_fragment:V0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:$0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:Q0,project_vertex:eg,dithering_fragment:tg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:rg,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:dg,specularmap_fragment:fg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:vg,transmission_pars_fragment:xg,uv_pars_fragment:yg,uv_pars_vertex:_g,uv_vertex:Mg,worldpos_vertex:bg,background_vert:wg,background_frag:Sg,backgroundCube_vert:Tg,backgroundCube_frag:Eg,cube_vert:Ag,cube_frag:Cg,depth_vert:Rg,depth_frag:Pg,distanceRGBA_vert:kg,distanceRGBA_frag:Lg,equirect_vert:Dg,equirect_frag:Ig,linedashed_vert:Ng,linedashed_frag:Fg,meshbasic_vert:Ug,meshbasic_frag:zg,meshlambert_vert:Og,meshlambert_frag:Bg,meshmatcap_vert:Hg,meshmatcap_frag:Gg,meshnormal_vert:Vg,meshnormal_frag:Wg,meshphong_vert:Xg,meshphong_frag:qg,meshphysical_vert:Yg,meshphysical_frag:Kg,meshtoon_vert:jg,meshtoon_frag:$g,points_vert:Zg,points_frag:Jg,shadow_vert:Qg,shadow_frag:ev,sprite_vert:tv,sprite_frag:nv},ve={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Hn={basic:{uniforms:en([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:en([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new pe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:en([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:en([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:en([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new pe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:en([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:en([ve.points,ve.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:en([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:en([ve.common,ve.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:en([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:en([ve.sprite,ve.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:en([ve.common,ve.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:en([ve.lights,ve.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Hn.physical={uniforms:en([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const la={r:0,b:0,g:0},Li=new Fn,iv=new Ze;function sv(o,e,t,n,i,s,a){const r=new pe(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1;const S=p(M);S===null?g(r,l):S&&S.isColor&&(g(S,1),x=!0);const w=o.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(o.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(M,x){const S=p(x);S&&(S.isCubeTexture||S.mapping===qa)?(h===void 0&&(h=new We(new es(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Us(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Li.copy(x.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(Li)),h.material.toneMapped=st.getTransfer(S.colorSpace)!==mt,(u!==S||d!==S.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=o.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new We(new En(2,2),new ht({name:"BackgroundMaterial",uniforms:Us(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=st.getTransfer(S.colorSpace)!==mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=o.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,x){M.getRGB(la,_d(o)),n.buffers.color.setClear(la.r,la.g,la.b,x,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(M,x=1){r.set(M),l=x,g(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(r,l)},render:v,addToRenderList:m,dispose:_}}function ov(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function r(y,C,I,L,O){let z=!1;const k=u(L,I,C);s!==k&&(s=k,c(s.object)),z=f(y,L,I,O),z&&p(y,L,I,O),O!==null&&e.update(O,o.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(y,C,I,L),O!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return o.createVertexArray()}function c(y){return o.bindVertexArray(y)}function h(y){return o.deleteVertexArray(y)}function u(y,C,I){const L=I.wireframe===!0;let O=n[y.id];O===void 0&&(O={},n[y.id]=O);let z=O[C.id];z===void 0&&(z={},O[C.id]=z);let k=z[L];return k===void 0&&(k=d(l()),z[L]=k),k}function d(y){const C=[],I=[],L=[];for(let O=0;O<t;O++)C[O]=0,I[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:L,object:y,attributes:{},index:null}}function f(y,C,I,L){const O=s.attributes,z=C.attributes;let k=0;const N=I.getAttributes();for(const F in N)if(N[F].location>=0){const W=O[F];let j=z[F];if(j===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),W===void 0||W.attribute!==j||j&&W.data!==j.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function p(y,C,I,L){const O={},z=C.attributes;let k=0;const N=I.getAttributes();for(const F in N)if(N[F].location>=0){let W=z[F];W===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));const j={};j.attribute=W,W&&W.data&&(j.data=W.data),O[F]=j,k++}s.attributes=O,s.attributesNum=k,s.index=L}function v(){const y=s.newAttributes;for(let C=0,I=y.length;C<I;C++)y[C]=0}function m(y){g(y,0)}function g(y,C){const I=s.newAttributes,L=s.enabledAttributes,O=s.attributeDivisors;I[y]=1,L[y]===0&&(o.enableVertexAttribArray(y),L[y]=1),O[y]!==C&&(o.vertexAttribDivisor(y,C),O[y]=C)}function _(){const y=s.newAttributes,C=s.enabledAttributes;for(let I=0,L=C.length;I<L;I++)C[I]!==y[I]&&(o.disableVertexAttribArray(I),C[I]=0)}function M(y,C,I,L,O,z,k){k===!0?o.vertexAttribIPointer(y,C,I,O,z):o.vertexAttribPointer(y,C,I,L,O,z)}function x(y,C,I,L){v();const O=L.attributes,z=I.getAttributes(),k=C.defaultAttributeValues;for(const N in z){const F=z[N];if(F.location>=0){let H=O[N];if(H===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),H!==void 0){const W=H.normalized,j=H.itemSize,ee=e.get(H);if(ee===void 0)continue;const J=ee.buffer,G=ee.type,ne=ee.bytesPerElement,le=G===o.INT||G===o.UNSIGNED_INT||H.gpuType===rc;if(H.isInterleavedBufferAttribute){const Y=H.data,ie=Y.stride,de=H.offset;if(Y.isInstancedInterleavedBuffer){for(let Me=0;Me<F.locationSize;Me++)g(F.location+Me,Y.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Me=0;Me<F.locationSize;Me++)m(F.location+Me);o.bindBuffer(o.ARRAY_BUFFER,J);for(let Me=0;Me<F.locationSize;Me++)M(F.location+Me,j/F.locationSize,G,W,ie*ne,(de+j/F.locationSize*Me)*ne,le)}else{if(H.isInstancedBufferAttribute){for(let Y=0;Y<F.locationSize;Y++)g(F.location+Y,H.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Y=0;Y<F.locationSize;Y++)m(F.location+Y);o.bindBuffer(o.ARRAY_BUFFER,J);for(let Y=0;Y<F.locationSize;Y++)M(F.location+Y,j/F.locationSize,G,W,j*ne,j/F.locationSize*Y*ne,le)}}else if(k!==void 0){const W=k[N];if(W!==void 0)switch(W.length){case 2:o.vertexAttrib2fv(F.location,W);break;case 3:o.vertexAttrib3fv(F.location,W);break;case 4:o.vertexAttrib4fv(F.location,W);break;default:o.vertexAttrib1fv(F.location,W)}}}}_()}function S(){A();for(const y in n){const C=n[y];for(const I in C){const L=C[I];for(const O in L)h(L[O].object),delete L[O];delete C[I]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const I in C){const L=C[I];for(const O in L)h(L[O].object),delete L[O];delete C[I]}delete n[y.id]}function T(y){for(const C in n){const I=n[C];if(I[y.id]===void 0)continue;const L=I[y.id];for(const O in L)h(L[O].object),delete L[O];delete I[y.id]}}function A(){b(),a=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:A,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function av(o,e,t){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(o.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function r(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function rv(o,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=o.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==Pt&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const A=T===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ui&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==mn&&!A)}function l(T){if(T==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),_=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),x=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,w=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:S,maxSamples:w}}function lv(o){const e=this;let t=null,n=0,i=!1,s=!1;const a=new zi,r=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=o.get(u);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{const _=s?0:n,M=_*4;let x=g.clippingState||null;l.value=x,x=h(p,d,M,f);for(let S=0;S!==M;++S)x[S]=t[S];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=f+v*4,_=d.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,x=f;M!==v;++M,x+=4)a.copy(u[M]).applyMatrix4(_,r),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function cv(o){let e=new WeakMap;function t(a,r){return r===ll?a.mapping=ks:r===cl&&(a.mapping=Ls),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===ll||r===cl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new mc(l.height);return c.fromEquirectangularTexture(o,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ws=4,Nh=[.125,.215,.35,.446,.526,.582],Hi=20,Rr=new js,Fh=new pe;let Pr=null,kr=0,Lr=0,Dr=!1;const Oi=(1+Math.sqrt(5))/2,gs=1/Oi,Uh=[new E(-Oi,gs,0),new E(Oi,gs,0),new E(-gs,0,Oi),new E(gs,0,Oi),new E(0,Oi,-gs),new E(0,Oi,gs),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class zh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Pr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Lr=this._renderer.getActiveMipmapLevel(),Dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pr,kr,Lr),this._renderer.xr.enabled=Dr,e.scissorTest=!1,ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Lr=this._renderer.getActiveMipmapLevel(),Dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:rn,format:Pt,colorSpace:sn,depthBuffer:!1},i=Oh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hv(s)),this._blurMaterial=uv(s,e,t)}return i}_compileMaterial(e){const t=new We(this._lodPlanes[0],e);this._renderer.compile(t,Rr)}_sceneToCubeUV(e,t,n,i){const r=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Fh),h.toneMapping=Ti,h.autoClear=!1;const f=new ln({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),p=new We(new es,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Fh),v=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(r.up.set(0,l[g],0),r.lookAt(c[g],0,0)):_===1?(r.up.set(0,0,l[g]),r.lookAt(0,c[g],0)):(r.up.set(0,l[g],0),r.lookAt(0,0,c[g]));const M=this._cubeSize;ca(i,_*M,g>2?M:0,M,M),h.setRenderTarget(i),v&&h.render(p,r),h.render(e,r)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ks||e.mapping===Ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new We(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;const l=this._cubeSize;ca(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Rr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Uh[(i-s-1)%Uh.length];this._blur(e,s-1,s,a,r)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new We(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),v=s/p,m=isFinite(s)?1+Math.floor(h*v):Hi;m>Hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);const g=[];let _=0;for(let T=0;T<Hi;++T){const A=T/v,b=Math.exp(-A*A/2);g.push(b),T===0?_+=b:T<m&&(_+=2*b)}for(let T=0;T<g.length;T++)g[T]=g[T]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-n;const x=this._sizeLods[i],S=3*x*(i>M-ws?i-M+ws:0),w=4*(this._cubeSize-x);ca(t,S,w,3*x,2*x),l.setRenderTarget(t),l.render(u,Rr)}}function hv(o){const e=[],t=[],n=[];let i=o;const s=o-ws+1+Nh.length;for(let a=0;a<s;a++){const r=Math.pow(2,i);t.push(r);let l=1/r;a>o-ws?l=Nh[a-o+ws-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,m=2,g=1,_=new Float32Array(v*p*f),M=new Float32Array(m*p*f),x=new Float32Array(g*p*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,A=w>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(b,v*p*w),M.set(d,m*p*w);const y=[w,w,w,w,w,w];x.set(y,g*p*w)}const S=new St;S.setAttribute("position",new Nt(_,v)),S.setAttribute("uv",new Nt(M,m)),S.setAttribute("faceIndex",new Nt(x,g)),e.push(S),i>ws&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Oh(o,e,t){const n=new cn(o,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ca(o,e,t,n,i){o.viewport.set(e,t,n,i),o.scissor.set(e,t,n,i)}function uv(o,e,t){const n=new Float32Array(Hi),i=new E(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Bh(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Hh(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function dv(o){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===ll||l===cl,h=l===ks||l===Ls;if(c||h){let u=e.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return t===null&&(t=new zh(o)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),u.texture;if(u!==void 0)return u.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new zh(o)),u=c?t.fromEquirectangular(r):t.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),r.addEventListener("dispose",s),u.texture):null}}}return r}function i(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fv(o){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function pv(o,e,t,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function r(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let M=0,x=_.length;M<x;M+=3){const S=_[M+0],w=_[M+1],T=_[M+2];d.push(S,w,w,T,T,S)}}else if(p!==void 0){const _=p.array;v=p.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const S=M+0,w=M+1,T=M+2;d.push(S,w,w,T,T,S)}}else return;const m=new(fd(d)?yd:xd)(d,1);m.version=v;const g=s.get(u);g&&e.remove(g),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function mv(o,e,t){let n;function i(d){n=d}let s,a;function r(d){s=d.type,a=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(o.drawElementsInstanced(n,f,s,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];t.update(m,n,1)}function u(d,f,p,v){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/a,f[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,p);let g=0;for(let _=0;_<p;_++)g+=f[_]*v[_];t.update(g,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gv(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,r){switch(t.calls++,a){case o.TRIANGLES:t.triangles+=r*(s/3);break;case o.LINES:t.lines+=r*(s/2);break;case o.LINE_STRIP:t.lines+=r*(s-1);break;case o.LINE_LOOP:t.lines+=r*s;break;case o.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function vv(o,e,t){const n=new WeakMap,i=new ut;function s(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(r);if(d===void 0||d.count!==u){let y=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const p=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],_=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let S=r.attributes.position.count*x,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const T=new Float32Array(S*w*4*u),A=new md(T,S,w,u);A.type=mn,A.needsUpdate=!0;const b=x*4;for(let C=0;C<u;C++){const I=g[C],L=_[C],O=M[C],z=S*w*4*C;for(let k=0;k<I.count;k++){const N=k*b;p===!0&&(i.fromBufferAttribute(I,k),T[z+N+0]=i.x,T[z+N+1]=i.y,T[z+N+2]=i.z,T[z+N+3]=0),v===!0&&(i.fromBufferAttribute(L,k),T[z+N+4]=i.x,T[z+N+5]=i.y,T[z+N+6]=i.z,T[z+N+7]=0),m===!0&&(i.fromBufferAttribute(O,k),T[z+N+8]=i.x,T[z+N+9]=i.y,T[z+N+10]=i.z,T[z+N+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new Le(S,w)},n.set(r,d),r.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",a.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=r.morphTargetsRelative?1:1-p;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function xv(o,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(t.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Id=new Ht,Gh=new Cd(1,1),Nd=new md,Fd=new gp,Ud=new wd,Vh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function $s(o,e,t){const n=o[0];if(n<=0||n>0)return o;const i=e*t;let s=Vh[i];if(s===void 0&&(s=new Float32Array(i),Vh[i]=s),e!==0){n.toArray(s,0);for(let a=1,r=0;a!==e;++a)r+=t,o[a].toArray(s,r)}return s}function zt(o,e){if(o.length!==e.length)return!1;for(let t=0,n=o.length;t<n;t++)if(o[t]!==e[t])return!1;return!0}function Ot(o,e){for(let t=0,n=e.length;t<n;t++)o[t]=e[t]}function Za(o,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let n=0;n!==e;++n)t[n]=o.allocateTextureUnit();return t}function yv(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function _v(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;o.uniform2fv(this.addr,e),Ot(t,e)}}function Mv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;o.uniform3fv(this.addr,e),Ot(t,e)}}function bv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;o.uniform4fv(this.addr,e),Ot(t,e)}}function wv(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(zt(t,n))return;Yh.set(n),o.uniformMatrix2fv(this.addr,!1,Yh),Ot(t,n)}}function Sv(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(zt(t,n))return;qh.set(n),o.uniformMatrix3fv(this.addr,!1,qh),Ot(t,n)}}function Tv(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(zt(t,n))return;Xh.set(n),o.uniformMatrix4fv(this.addr,!1,Xh),Ot(t,n)}}function Ev(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function Av(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;o.uniform2iv(this.addr,e),Ot(t,e)}}function Cv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;o.uniform3iv(this.addr,e),Ot(t,e)}}function Rv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;o.uniform4iv(this.addr,e),Ot(t,e)}}function Pv(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function kv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;o.uniform2uiv(this.addr,e),Ot(t,e)}}function Lv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;o.uniform3uiv(this.addr,e),Ot(t,e)}}function Dv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;o.uniform4uiv(this.addr,e),Ot(t,e)}}function Iv(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Gh.compareFunction=dd,s=Gh):s=Id,t.setTexture2D(e||s,i)}function Nv(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fd,i)}function Fv(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ud,i)}function Uv(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Nd,i)}function zv(o){switch(o){case 5126:return yv;case 35664:return _v;case 35665:return Mv;case 35666:return bv;case 35674:return wv;case 35675:return Sv;case 35676:return Tv;case 5124:case 35670:return Ev;case 35667:case 35671:return Av;case 35668:case 35672:return Cv;case 35669:case 35673:return Rv;case 5125:return Pv;case 36294:return kv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Uv}}function Ov(o,e){o.uniform1fv(this.addr,e)}function Bv(o,e){const t=$s(e,this.size,2);o.uniform2fv(this.addr,t)}function Hv(o,e){const t=$s(e,this.size,3);o.uniform3fv(this.addr,t)}function Gv(o,e){const t=$s(e,this.size,4);o.uniform4fv(this.addr,t)}function Vv(o,e){const t=$s(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function Wv(o,e){const t=$s(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function Xv(o,e){const t=$s(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function qv(o,e){o.uniform1iv(this.addr,e)}function Yv(o,e){o.uniform2iv(this.addr,e)}function Kv(o,e){o.uniform3iv(this.addr,e)}function jv(o,e){o.uniform4iv(this.addr,e)}function $v(o,e){o.uniform1uiv(this.addr,e)}function Zv(o,e){o.uniform2uiv(this.addr,e)}function Jv(o,e){o.uniform3uiv(this.addr,e)}function Qv(o,e){o.uniform4uiv(this.addr,e)}function ex(o,e,t){const n=this.cache,i=e.length,s=Za(t,i);zt(n,s)||(o.uniform1iv(this.addr,s),Ot(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Id,s[a])}function tx(o,e,t){const n=this.cache,i=e.length,s=Za(t,i);zt(n,s)||(o.uniform1iv(this.addr,s),Ot(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Fd,s[a])}function nx(o,e,t){const n=this.cache,i=e.length,s=Za(t,i);zt(n,s)||(o.uniform1iv(this.addr,s),Ot(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Ud,s[a])}function ix(o,e,t){const n=this.cache,i=e.length,s=Za(t,i);zt(n,s)||(o.uniform1iv(this.addr,s),Ot(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Nd,s[a])}function sx(o){switch(o){case 5126:return Ov;case 35664:return Bv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return Kv;case 35669:case 35673:return jv;case 5125:return $v;case 36294:return Zv;case 36295:return Jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class ox{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}}class ax{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}}class rx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const r=i[s];r.setValue(e,t[r.id],n)}}}const Ir=/(\w+)(\])?(\[|\.)?/g;function Kh(o,e){o.seq.push(e),o.map[e.id]=e}function lx(o,e,t){const n=o.name,i=n.length;for(Ir.lastIndex=0;;){const s=Ir.exec(n),a=Ir.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===i){Kh(t,c===void 0?new ox(r,o,e):new ax(r,o,e));break}else{let u=t.map[r];u===void 0&&(u=new rx(r),Kh(t,u)),t=u}}}class Ca{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);lx(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const r=t[s],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function jh(o,e,t){const n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n}const cx=37297;let hx=0;function ux(o,e){const t=o.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const r=a+1;n.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return n.join(`
`)}const $h=new He;function dx(o){st._getMatrix($h,st.workingColorSpace,o);const e=`mat3( ${$h.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(o)){case Fa:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Zh(o,e,t){const n=o.getShaderParameter(e,o.COMPILE_STATUS),i=o.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+ux(o.getShaderSource(e),a)}else return i}function fx(o,e){const t=dx(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function px(o,e){let t;switch(e){case ju:t="Linear";break;case $u:t="Reinhard";break;case Zu:t="Cineon";break;case ac:t="ACESFilmic";break;case Ju:t="AgX";break;case Qu:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ha=new E;function mx(){st.getLuminanceCoefficients(ha);const o=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function vx(o){const e=[];for(const t in o){const n=o[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xx(o,e){const t={},n=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(e,i),a=s.name;let r=1;s.type===o.FLOAT_MAT2&&(r=2),s.type===o.FLOAT_MAT3&&(r=3),s.type===o.FLOAT_MAT4&&(r=4),t[a]={type:s.type,location:o.getAttribLocation(e,a),locationSize:r}}return t}function xo(o){return o!==""}function Jh(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(o){return o.replace(yx,Mx)}const _x=new Map;function Mx(o,e){let t=Qe[e];if(t===void 0){const n=_x.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bl(t)}const bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(o){return o.replace(bx,wx)}function wx(o,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function tu(o){let e=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sx(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Yu?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Ku?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ti&&(e="SHADOWMAP_TYPE_VSM"),e}function Tx(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ks:case Ls:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ex(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function Ax(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case oc:e="ENVMAP_BLENDING_MULTIPLY";break;case Rf:e="ENVMAP_BLENDING_MIX";break;case Pf:e="ENVMAP_BLENDING_ADD";break}return e}function Cx(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rx(o,e,t,n){const i=o.getContext(),s=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=Sx(t),c=Tx(t),h=Ex(t),u=Ax(t),d=Cx(t),f=gx(t),p=vx(s),v=i.createProgram();let m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xo).join(`
`),g.length>0&&(g+=`
`)):(m=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),g=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ti?px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,fx("linearToOutputTexel",t.outputColorSpace),mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),a=Bl(a),a=Jh(a,t),a=Qh(a,t),r=Bl(r),r=Jh(r,t),r=Qh(r,t),a=eu(a),r=eu(r),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=_+m+a,x=_+g+r,S=jh(i,i.VERTEX_SHADER,M),w=jh(i,i.FRAGMENT_SHADER,x);i.attachShader(v,S),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(C){if(o.debug.checkShaderErrors){const I=i.getProgramInfoLog(v).trim(),L=i.getShaderInfoLog(S).trim(),O=i.getShaderInfoLog(w).trim();let z=!0,k=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,S,w);else{const N=Zh(i,S,"vertex"),F=Zh(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+N+`
`+F)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||O==="")&&(k=!1);k&&(C.diagnostics={runnable:z,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:O,prefix:g}})}i.deleteShader(S),i.deleteShader(w),A=new Ca(i,v),b=xx(i,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,cx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}let Px=0;class kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lx(e),t.set(e,n)),n}}class Lx{constructor(e){this.id=Px++,this.code=e,this.usedTimes=0}}function Dx(o,e,t,n,i,s,a){const r=new gd,l=new kx,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,C,I,L){const O=I.fog,z=L.geometry,k=b.isMeshStandardMaterial?I.environment:null,N=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),F=N&&N.mapping===qa?N.image.height:null,H=p[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=W!==void 0?W.length:0;let ee=0;z.morphAttributes.position!==void 0&&(ee=1),z.morphAttributes.normal!==void 0&&(ee=2),z.morphAttributes.color!==void 0&&(ee=3);let J,G,ne,le;if(H){const ot=Hn[H];J=ot.vertexShader,G=ot.fragmentShader}else J=b.vertexShader,G=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),le=l.getFragmentShaderID(b);const Y=o.getRenderTarget(),ie=o.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,Me=L.isBatchedMesh===!0,Ge=!!b.map,Ae=!!b.matcap,Xe=!!N,U=!!b.aoMap,Be=!!b.lightMap,De=!!b.bumpMap,Pe=!!b.normalMap,Te=!!b.displacementMap,rt=!!b.emissiveMap,Ce=!!b.metalnessMap,D=!!b.roughnessMap,R=b.anisotropy>0,$=b.clearcoat>0,oe=b.dispersion>0,re=b.iridescence>0,se=b.sheen>0,ke=b.transmission>0,ye=R&&!!b.anisotropyMap,me=$&&!!b.clearcoatMap,et=$&&!!b.clearcoatNormalMap,ue=$&&!!b.clearcoatRoughnessMap,be=re&&!!b.iridescenceMap,Fe=re&&!!b.iridescenceThicknessMap,Ve=se&&!!b.sheenColorMap,q=se&&!!b.sheenRoughnessMap,ae=!!b.specularMap,we=!!b.specularColorMap,Ue=!!b.specularIntensityMap,B=ke&&!!b.transmissionMap,fe=ke&&!!b.thicknessMap,K=!!b.gradientMap,te=!!b.alphaMap,ge=b.alphaTest>0,xe=!!b.alphaHash,qe=!!b.extensions;let wt=Ti;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(wt=o.toneMapping);const pt={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:J,fragmentShader:G,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Me,batchingColor:Me&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?o.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:sn,alphaToCoverage:!!b.alphaToCoverage,map:Ge,matcap:Ae,envMap:Xe,envMapMode:Xe&&N.mapping,envMapCubeUVHeight:F,aoMap:U,lightMap:Be,bumpMap:De,normalMap:Pe,displacementMap:d&&Te,emissiveMap:rt,normalMapObjectSpace:Pe&&b.normalMapType===Uf,normalMapTangentSpace:Pe&&b.normalMapType===Ya,metalnessMap:Ce,roughnessMap:D,anisotropy:R,anisotropyMap:ye,clearcoat:$,clearcoatMap:me,clearcoatNormalMap:et,clearcoatRoughnessMap:ue,dispersion:oe,iridescence:re,iridescenceMap:be,iridescenceThicknessMap:Fe,sheen:se,sheenColorMap:Ve,sheenRoughnessMap:q,specularMap:ae,specularColorMap:we,specularIntensityMap:Ue,transmission:ke,transmissionMap:B,thicknessMap:fe,gradientMap:K,opaque:b.transparent===!1&&b.blending===Wi&&b.alphaToCoverage===!1,alphaMap:te,alphaTest:ge,alphaHash:xe,combine:b.combine,mapUv:Ge&&v(b.map.channel),aoMapUv:U&&v(b.aoMap.channel),lightMapUv:Be&&v(b.lightMap.channel),bumpMapUv:De&&v(b.bumpMap.channel),normalMapUv:Pe&&v(b.normalMap.channel),displacementMapUv:Te&&v(b.displacementMap.channel),emissiveMapUv:rt&&v(b.emissiveMap.channel),metalnessMapUv:Ce&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:ye&&v(b.anisotropyMap.channel),clearcoatMapUv:me&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:q&&v(b.sheenRoughnessMap.channel),specularMapUv:ae&&v(b.specularMap.channel),specularColorMapUv:we&&v(b.specularColorMap.channel),specularIntensityMapUv:Ue&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:fe&&v(b.thicknessMap.channel),alphaMapUv:te&&v(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Pe||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ge||te),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ie,skinning:L.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ee,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&C.length>0,shadowMapType:o.shadowMap.type,toneMapping:wt,decodeVideoTexture:Ge&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===mt,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vt,flipSided:b.side===$t,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&b.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function g(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)y.push(C),y.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(_(y,b),M(y,b),y.push(o.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function _(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),b.push(r.mask)}function x(b){const y=p[b.type];let C;if(y){const I=Hn[y];C=Ro.clone(I.uniforms)}else C=b.uniforms;return C}function S(b,y){let C;for(let I=0,L=h.length;I<L;I++){const O=h[I];if(O.cacheKey===y){C=O,++C.usedTimes;break}}return C===void 0&&(C=new Rx(o,y,b,s),h.push(C)),C}function w(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:x,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:A}}function Ix(){let o=new WeakMap;function e(a){return o.has(a)}function t(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function n(a){o.delete(a)}function i(a,r,l){o.get(a)[r]=l}function s(){o=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Nx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function nu(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function iu(){const o=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,p,v,m){let g=o[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},o[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=v,g.group=m),e++,g}function r(u,d,f,p,v,m){const g=a(u,d,f,p,v,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function l(u,d,f,p,v,m){const g=a(u,d,f,p,v,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function c(u,d){t.length>1&&t.sort(u||Nx),n.length>1&&n.sort(d||nu),i.length>1&&i.sort(d||nu)}function h(){for(let u=e,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:r,unshift:l,finish:h,sort:c}}function Fx(){let o=new WeakMap;function e(n,i){const s=o.get(n);let a;return s===void 0?(a=new iu,o.set(n,[a])):i>=s.length?(a=new iu,s.push(a)):a=s[i],a}function t(){o=new WeakMap}return{get:e,dispose:t}}function Ux(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new pe};break;case"SpotLight":t={position:new E,direction:new E,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new E,halfWidth:new E,halfHeight:new E};break}return o[e.id]=t,t}}}function zx(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let Ox=0;function Bx(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Hx(o){const e=new Ux,t=zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,s=new Ze,a=new Ze;function r(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,_=0,M=0,x=0,S=0,w=0,T=0;c.sort(Bx);for(let b=0,y=c.length;b<y;b++){const C=c[b],I=C.color,L=C.intensity,O=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*L,u+=I.g*L,d+=I.b*L;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],L);T++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const N=C.shadow,F=t.get(C);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=k,f++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(I).multiplyScalar(L),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[v]=k;const N=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,N.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=N.matrix,C.castShadow){const F=t.get(C);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=z,x++}v++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(I).multiplyScalar(L),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const N=C.shadow,F=t.get(C);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,F.shadowCameraNear=N.camera.near,F.shadowCameraFar=N.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=C.shadow.matrix,M++}n.point[p]=k,p++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(L),k.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[g]=k,g++}}m>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==g||A.numDirectionalShadows!==_||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==S||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,A.directionalLength=f,A.pointLength=p,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=g,A.numDirectionalShadows=_,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=S,A.numLightProbes=T,n.version=Ox++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0;const m=h.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){const M=c[g];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:n}}function su(o){const e=new Hx(o),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:a}}function Gx(o){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let r;return a===void 0?(r=new su(o),e.set(i,[r])):s>=a.length?(r=new su(o),a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`;function Xx(o,e,t){let n=new yc;const i=new Le,s=new Le,a=new ut,r=new Vp({depthPacking:Ff}),l=new Wp,c={},h=t.maxTextureSize,u={[Gn]:$t,[$t]:Gn,[Vt]:Vt},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Vx,fragmentShader:Wx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new St;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new We(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let g=this.type;this.render=function(w,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=o.getRenderTarget(),y=o.getActiveCubeFace(),C=o.getActiveMipmapLevel(),I=o.state;I.setBlending(li),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=g!==ti&&this.type===ti,O=g===ti&&this.type!==ti;for(let z=0,k=w.length;z<k;z++){const N=w[z],F=N.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const H=F.getFrameExtents();if(i.multiply(H),s.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/H.x),i.x=s.x*H.x,F.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/H.y),i.y=s.y*H.y,F.mapSize.y=s.y)),F.map===null||L===!0||O===!0){const j=this.type!==ti?{minFilter:Wt,magFilter:Wt}:{};F.map!==null&&F.map.dispose(),F.map=new cn(i.x,i.y,j),F.map.texture.name=N.name+".shadowMap",F.camera.updateProjectionMatrix()}o.setRenderTarget(F.map),o.clear();const W=F.getViewportCount();for(let j=0;j<W;j++){const ee=F.getViewport(j);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),I.viewport(a),F.updateMatrices(N,j),n=F.getFrustum(),x(T,A,F.camera,N,this.type)}F.isPointLightShadow!==!0&&this.type===ti&&_(F,A),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,o.setRenderTarget(b,y,C)};function _(w,T){const A=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new cn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(T,null,A,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(T,null,A,f,v,null)}function M(w,T,A,b){let y=null;const C=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)y=C;else if(y=A.isPointLight===!0?l:r,o.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=y.uuid,L=T.uuid;let O=c[I];O===void 0&&(O={},c[I]=O);let z=O[L];z===void 0&&(z=y.clone(),O[L]=z,T.addEventListener("dispose",S)),y=z}if(y.visible=T.visible,y.wireframe=T.wireframe,b===ti?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=o.properties.get(y);I.light=A}return y}function x(w,T,A,b,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===ti)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const L=e.update(w),O=w.material;if(Array.isArray(O)){const z=L.groups;for(let k=0,N=z.length;k<N;k++){const F=z[k],H=O[F.materialIndex];if(H&&H.visible){const W=M(w,H,b,y);w.onBeforeShadow(o,w,T,A,L,W,F),o.renderBufferDirect(A,null,L,W,w,F),w.onAfterShadow(o,w,T,A,L,W,F)}}}else if(O.visible){const z=M(w,O,b,y);w.onBeforeShadow(o,w,T,A,L,z,null),o.renderBufferDirect(A,null,L,z,w,null),w.onAfterShadow(o,w,T,A,L,z,null)}}const I=w.children;for(let L=0,O=I.length;L<O;L++)x(I[L],T,A,b,y)}function S(w){w.target.removeEventListener("dispose",S);for(const A in c){const b=c[A],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const qx={[tl]:nl,[il]:al,[sl]:rl,[Ps]:ol,[nl]:tl,[al]:il,[rl]:sl,[ol]:Ps};function Yx(o,e){function t(){let B=!1;const fe=new ut;let K=null;const te=new ut(0,0,0,0);return{setMask:function(ge){K!==ge&&!B&&(o.colorMask(ge,ge,ge,ge),K=ge)},setLocked:function(ge){B=ge},setClear:function(ge,xe,qe,wt,pt){pt===!0&&(ge*=wt,xe*=wt,qe*=wt),fe.set(ge,xe,qe,wt),te.equals(fe)===!1&&(o.clearColor(ge,xe,qe,wt),te.copy(fe))},reset:function(){B=!1,K=null,te.set(-1,0,0,0)}}}function n(){let B=!1,fe=!1,K=null,te=null,ge=null;return{setReversed:function(xe){if(fe!==xe){const qe=e.get("EXT_clip_control");fe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const wt=ge;ge=null,this.setClear(wt)}fe=xe},getReversed:function(){return fe},setTest:function(xe){xe?Y(o.DEPTH_TEST):ie(o.DEPTH_TEST)},setMask:function(xe){K!==xe&&!B&&(o.depthMask(xe),K=xe)},setFunc:function(xe){if(fe&&(xe=qx[xe]),te!==xe){switch(xe){case tl:o.depthFunc(o.NEVER);break;case nl:o.depthFunc(o.ALWAYS);break;case il:o.depthFunc(o.LESS);break;case Ps:o.depthFunc(o.LEQUAL);break;case sl:o.depthFunc(o.EQUAL);break;case ol:o.depthFunc(o.GEQUAL);break;case al:o.depthFunc(o.GREATER);break;case rl:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}te=xe}},setLocked:function(xe){B=xe},setClear:function(xe){ge!==xe&&(fe&&(xe=1-xe),o.clearDepth(xe),ge=xe)},reset:function(){B=!1,K=null,te=null,ge=null,fe=!1}}}function i(){let B=!1,fe=null,K=null,te=null,ge=null,xe=null,qe=null,wt=null,pt=null;return{setTest:function(ot){B||(ot?Y(o.STENCIL_TEST):ie(o.STENCIL_TEST))},setMask:function(ot){fe!==ot&&!B&&(o.stencilMask(ot),fe=ot)},setFunc:function(ot,An,Yn){(K!==ot||te!==An||ge!==Yn)&&(o.stencilFunc(ot,An,Yn),K=ot,te=An,ge=Yn)},setOp:function(ot,An,Yn){(xe!==ot||qe!==An||wt!==Yn)&&(o.stencilOp(ot,An,Yn),xe=ot,qe=An,wt=Yn)},setLocked:function(ot){B=ot},setClear:function(ot){pt!==ot&&(o.clearStencil(ot),pt=ot)},reset:function(){B=!1,fe=null,K=null,te=null,ge=null,xe=null,qe=null,wt=null,pt=null}}}const s=new t,a=new n,r=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,v=!1,m=null,g=null,_=null,M=null,x=null,S=null,w=null,T=new pe(0,0,0),A=0,b=!1,y=null,C=null,I=null,L=null,O=null;const z=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,N=0;const F=o.getParameter(o.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=N>=2);let H=null,W={};const j=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),J=new ut().fromArray(j),G=new ut().fromArray(ee);function ne(B,fe,K,te){const ge=new Uint8Array(4),xe=o.createTexture();o.bindTexture(B,xe),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let qe=0;qe<K;qe++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(fe,0,o.RGBA,1,1,te,0,o.RGBA,o.UNSIGNED_BYTE,ge):o.texImage2D(fe+qe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,ge);return xe}const le={};le[o.TEXTURE_2D]=ne(o.TEXTURE_2D,o.TEXTURE_2D,1),le[o.TEXTURE_CUBE_MAP]=ne(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[o.TEXTURE_2D_ARRAY]=ne(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),le[o.TEXTURE_3D]=ne(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),Y(o.DEPTH_TEST),a.setFunc(Ps),De(!1),Pe(Gc),Y(o.CULL_FACE),U(li);function Y(B){h[B]!==!0&&(o.enable(B),h[B]=!0)}function ie(B){h[B]!==!1&&(o.disable(B),h[B]=!1)}function de(B,fe){return u[B]!==fe?(o.bindFramebuffer(B,fe),u[B]=fe,B===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=fe),B===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=fe),!0):!1}function Me(B,fe){let K=f,te=!1;if(B){K=d.get(fe),K===void 0&&(K=[],d.set(fe,K));const ge=B.textures;if(K.length!==ge.length||K[0]!==o.COLOR_ATTACHMENT0){for(let xe=0,qe=ge.length;xe<qe;xe++)K[xe]=o.COLOR_ATTACHMENT0+xe;K.length=ge.length,te=!0}}else K[0]!==o.BACK&&(K[0]=o.BACK,te=!0);te&&o.drawBuffers(K)}function Ge(B){return p!==B?(o.useProgram(B),p=B,!0):!1}const Ae={[Bi]:o.FUNC_ADD,[df]:o.FUNC_SUBTRACT,[ff]:o.FUNC_REVERSE_SUBTRACT};Ae[pf]=o.MIN,Ae[mf]=o.MAX;const Xe={[gf]:o.ZERO,[vf]:o.ONE,[xf]:o.SRC_COLOR,[Qr]:o.SRC_ALPHA,[Sf]:o.SRC_ALPHA_SATURATE,[bf]:o.DST_COLOR,[_f]:o.DST_ALPHA,[yf]:o.ONE_MINUS_SRC_COLOR,[el]:o.ONE_MINUS_SRC_ALPHA,[wf]:o.ONE_MINUS_DST_COLOR,[Mf]:o.ONE_MINUS_DST_ALPHA,[Tf]:o.CONSTANT_COLOR,[Ef]:o.ONE_MINUS_CONSTANT_COLOR,[Af]:o.CONSTANT_ALPHA,[Cf]:o.ONE_MINUS_CONSTANT_ALPHA};function U(B,fe,K,te,ge,xe,qe,wt,pt,ot){if(B===li){v===!0&&(ie(o.BLEND),v=!1);return}if(v===!1&&(Y(o.BLEND),v=!0),B!==uf){if(B!==m||ot!==b){if((g!==Bi||x!==Bi)&&(o.blendEquation(o.FUNC_ADD),g=Bi,x=Bi),ot)switch(B){case Wi:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case $i:o.blendFunc(o.ONE,o.ONE);break;case Vc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Wc:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Wi:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case $i:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Vc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Wc:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,M=null,S=null,w=null,T.set(0,0,0),A=0,m=B,b=ot}return}ge=ge||fe,xe=xe||K,qe=qe||te,(fe!==g||ge!==x)&&(o.blendEquationSeparate(Ae[fe],Ae[ge]),g=fe,x=ge),(K!==_||te!==M||xe!==S||qe!==w)&&(o.blendFuncSeparate(Xe[K],Xe[te],Xe[xe],Xe[qe]),_=K,M=te,S=xe,w=qe),(wt.equals(T)===!1||pt!==A)&&(o.blendColor(wt.r,wt.g,wt.b,pt),T.copy(wt),A=pt),m=B,b=!1}function Be(B,fe){B.side===Vt?ie(o.CULL_FACE):Y(o.CULL_FACE);let K=B.side===$t;fe&&(K=!K),De(K),B.blending===Wi&&B.transparent===!1?U(li):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);const te=B.stencilWrite;r.setTest(te),te&&(r.setMask(B.stencilWriteMask),r.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),r.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),rt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Y(o.SAMPLE_ALPHA_TO_COVERAGE):ie(o.SAMPLE_ALPHA_TO_COVERAGE)}function De(B){y!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),y=B)}function Pe(B){B!==cf?(Y(o.CULL_FACE),B!==C&&(B===Gc?o.cullFace(o.BACK):B===hf?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):ie(o.CULL_FACE),C=B}function Te(B){B!==I&&(k&&o.lineWidth(B),I=B)}function rt(B,fe,K){B?(Y(o.POLYGON_OFFSET_FILL),(L!==fe||O!==K)&&(o.polygonOffset(fe,K),L=fe,O=K)):ie(o.POLYGON_OFFSET_FILL)}function Ce(B){B?Y(o.SCISSOR_TEST):ie(o.SCISSOR_TEST)}function D(B){B===void 0&&(B=o.TEXTURE0+z-1),H!==B&&(o.activeTexture(B),H=B)}function R(B,fe,K){K===void 0&&(H===null?K=o.TEXTURE0+z-1:K=H);let te=W[K];te===void 0&&(te={type:void 0,texture:void 0},W[K]=te),(te.type!==B||te.texture!==fe)&&(H!==K&&(o.activeTexture(K),H=K),o.bindTexture(B,fe||le[B]),te.type=B,te.texture=fe)}function $(){const B=W[H];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function oe(){try{o.compressedTexImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{o.compressedTexImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{o.texSubImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ke(){try{o.texSubImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{o.texStorage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{o.texStorage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{o.texImage2D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{o.texImage3D.apply(o,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ve(B){J.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),J.copy(B))}function q(B){G.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),G.copy(B))}function ae(B,fe){let K=c.get(fe);K===void 0&&(K=new WeakMap,c.set(fe,K));let te=K.get(B);te===void 0&&(te=o.getUniformBlockIndex(fe,B.name),K.set(B,te))}function we(B,fe){const te=c.get(fe).get(B);l.get(fe)!==te&&(o.uniformBlockBinding(fe,te,B.__bindingPointIndex),l.set(fe,te))}function Ue(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},H=null,W={},u={},d=new WeakMap,f=[],p=null,v=!1,m=null,g=null,_=null,M=null,x=null,S=null,w=null,T=new pe(0,0,0),A=0,b=!1,y=null,C=null,I=null,L=null,O=null,J.set(0,0,o.canvas.width,o.canvas.height),G.set(0,0,o.canvas.width,o.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:Y,disable:ie,bindFramebuffer:de,drawBuffers:Me,useProgram:Ge,setBlending:U,setMaterial:Be,setFlipSided:De,setCullFace:Pe,setLineWidth:Te,setPolygonOffset:rt,setScissorTest:Ce,activeTexture:D,bindTexture:R,unbindTexture:$,compressedTexImage2D:oe,compressedTexImage3D:re,texImage2D:be,texImage3D:Fe,updateUBOMapping:ae,uniformBlockBinding:we,texStorage2D:et,texStorage3D:ue,texSubImage2D:se,texSubImage3D:ke,compressedTexSubImage2D:ye,compressedTexSubImage3D:me,scissor:Ve,viewport:q,reset:Ue}}function Kx(o,e,t,n,i,s,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,R){return f?new OffscreenCanvas(D,R):Co("canvas")}function v(D,R,$){let oe=1;const re=Ce(D);if((re.width>$||re.height>$)&&(oe=$/Math.max(re.width,re.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const se=Math.floor(oe*re.width),ke=Math.floor(oe*re.height);u===void 0&&(u=p(se,ke));const ye=R?p(se,ke):u;return ye.width=se,ye.height=ke,ye.getContext("2d").drawImage(D,0,0,se,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+se+"x"+ke+")."),ye}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function m(D){return D.generateMipmaps}function g(D){o.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function M(D,R,$,oe,re=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let se=R;if(R===o.RED&&($===o.FLOAT&&(se=o.R32F),$===o.HALF_FLOAT&&(se=o.R16F),$===o.UNSIGNED_BYTE&&(se=o.R8)),R===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(se=o.R8UI),$===o.UNSIGNED_SHORT&&(se=o.R16UI),$===o.UNSIGNED_INT&&(se=o.R32UI),$===o.BYTE&&(se=o.R8I),$===o.SHORT&&(se=o.R16I),$===o.INT&&(se=o.R32I)),R===o.RG&&($===o.FLOAT&&(se=o.RG32F),$===o.HALF_FLOAT&&(se=o.RG16F),$===o.UNSIGNED_BYTE&&(se=o.RG8)),R===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(se=o.RG8UI),$===o.UNSIGNED_SHORT&&(se=o.RG16UI),$===o.UNSIGNED_INT&&(se=o.RG32UI),$===o.BYTE&&(se=o.RG8I),$===o.SHORT&&(se=o.RG16I),$===o.INT&&(se=o.RG32I)),R===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(se=o.RGB8UI),$===o.UNSIGNED_SHORT&&(se=o.RGB16UI),$===o.UNSIGNED_INT&&(se=o.RGB32UI),$===o.BYTE&&(se=o.RGB8I),$===o.SHORT&&(se=o.RGB16I),$===o.INT&&(se=o.RGB32I)),R===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(se=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(se=o.RGBA16UI),$===o.UNSIGNED_INT&&(se=o.RGBA32UI),$===o.BYTE&&(se=o.RGBA8I),$===o.SHORT&&(se=o.RGBA16I),$===o.INT&&(se=o.RGBA32I)),R===o.RGB&&$===o.UNSIGNED_INT_5_9_9_9_REV&&(se=o.RGB9_E5),R===o.RGBA){const ke=re?Fa:st.getTransfer(oe);$===o.FLOAT&&(se=o.RGBA32F),$===o.HALF_FLOAT&&(se=o.RGBA16F),$===o.UNSIGNED_BYTE&&(se=ke===mt?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT_4_4_4_4&&(se=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(se=o.RGB5_A1)}return(se===o.R16F||se===o.R32F||se===o.RG16F||se===o.RG32F||se===o.RGBA16F||se===o.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(D,R){let $;return D?R===null||R===Zi||R===Is?$=o.DEPTH24_STENCIL8:R===mn?$=o.DEPTH32F_STENCIL8:R===To&&($=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Zi||R===Is?$=o.DEPTH_COMPONENT24:R===mn?$=o.DEPTH_COMPONENT32F:R===To&&($=o.DEPTH_COMPONENT16),$}function S(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Wt&&D.minFilter!==Mt?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function w(D){const R=D.target;R.removeEventListener("dispose",w),A(R),R.isVideoTexture&&h.delete(R)}function T(D){const R=D.target;R.removeEventListener("dispose",T),y(R)}function A(D){const R=n.get(D);if(R.__webglInit===void 0)return;const $=D.source,oe=d.get($);if(oe){const re=oe[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(D),Object.keys(oe).length===0&&d.delete($)}n.remove(D)}function b(D){const R=n.get(D);o.deleteTexture(R.__webglTexture);const $=D.source,oe=d.get($);delete oe[R.__cacheKey],a.memory.textures--}function y(D){const R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(R.__webglFramebuffer[oe]))for(let re=0;re<R.__webglFramebuffer[oe].length;re++)o.deleteFramebuffer(R.__webglFramebuffer[oe][re]);else o.deleteFramebuffer(R.__webglFramebuffer[oe]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[oe])}else{if(Array.isArray(R.__webglFramebuffer))for(let oe=0;oe<R.__webglFramebuffer.length;oe++)o.deleteFramebuffer(R.__webglFramebuffer[oe]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let oe=0;oe<R.__webglColorRenderbuffer.length;oe++)R.__webglColorRenderbuffer[oe]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[oe]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const $=D.textures;for(let oe=0,re=$.length;oe<re;oe++){const se=n.get($[oe]);se.__webglTexture&&(o.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove($[oe])}n.remove(D)}let C=0;function I(){C=0}function L(){const D=C;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),C+=1,D}function O(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function z(D,R){const $=n.get(D);if(D.isVideoTexture&&Te(D),D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){const oe=D.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G($,D,R);return}}t.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+R)}function k(D,R){const $=n.get(D);if(D.version>0&&$.__version!==D.version){G($,D,R);return}t.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+R)}function N(D,R){const $=n.get(D);if(D.version>0&&$.__version!==D.version){G($,D,R);return}t.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+R)}function F(D,R){const $=n.get(D);if(D.version>0&&$.__version!==D.version){ne($,D,R);return}t.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+R)}const H={[Ds]:o.REPEAT,[wn]:o.CLAMP_TO_EDGE,[Na]:o.MIRRORED_REPEAT},W={[Wt]:o.NEAREST,[td]:o.NEAREST_MIPMAP_NEAREST,[vo]:o.NEAREST_MIPMAP_LINEAR,[Mt]:o.LINEAR,[ba]:o.LINEAR_MIPMAP_NEAREST,[ai]:o.LINEAR_MIPMAP_LINEAR},j={[zf]:o.NEVER,[Wf]:o.ALWAYS,[Of]:o.LESS,[dd]:o.LEQUAL,[Bf]:o.EQUAL,[Vf]:o.GEQUAL,[Hf]:o.GREATER,[Gf]:o.NOTEQUAL};function ee(D,R){if(R.type===mn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Mt||R.magFilter===ba||R.magFilter===vo||R.magFilter===ai||R.minFilter===Mt||R.minFilter===ba||R.minFilter===vo||R.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,H[R.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,H[R.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,H[R.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,W[R.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,W[R.minFilter]),R.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,j[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Wt||R.minFilter!==vo&&R.minFilter!==ai||R.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");o.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function J(D,R){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",w));const oe=R.source;let re=d.get(oe);re===void 0&&(re={},d.set(oe,re));const se=O(R);if(se!==D.__cacheKey){re[se]===void 0&&(re[se]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,$=!0),re[se].usedTimes++;const ke=re[D.__cacheKey];ke!==void 0&&(re[D.__cacheKey].usedTimes--,ke.usedTimes===0&&b(R)),D.__cacheKey=se,D.__webglTexture=re[se].texture}return $}function G(D,R,$){let oe=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(oe=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(oe=o.TEXTURE_3D);const re=J(D,R),se=R.source;t.bindTexture(oe,D.__webglTexture,o.TEXTURE0+$);const ke=n.get(se);if(se.version!==ke.__version||re===!0){t.activeTexture(o.TEXTURE0+$);const ye=st.getPrimaries(st.workingColorSpace),me=R.colorSpace===bi?null:st.getPrimaries(R.colorSpace),et=R.colorSpace===bi||ye===me?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ue=v(R.image,!1,i.maxTextureSize);ue=rt(R,ue);const be=s.convert(R.format,R.colorSpace),Fe=s.convert(R.type);let Ve=M(R.internalFormat,be,Fe,R.colorSpace,R.isVideoTexture);ee(oe,R);let q;const ae=R.mipmaps,we=R.isVideoTexture!==!0,Ue=ke.__version===void 0||re===!0,B=se.dataReady,fe=S(R,ue);if(R.isDepthTexture)Ve=x(R.format===Ns,R.type),Ue&&(we?t.texStorage2D(o.TEXTURE_2D,1,Ve,ue.width,ue.height):t.texImage2D(o.TEXTURE_2D,0,Ve,ue.width,ue.height,0,be,Fe,null));else if(R.isDataTexture)if(ae.length>0){we&&Ue&&t.texStorage2D(o.TEXTURE_2D,fe,Ve,ae[0].width,ae[0].height);for(let K=0,te=ae.length;K<te;K++)q=ae[K],we?B&&t.texSubImage2D(o.TEXTURE_2D,K,0,0,q.width,q.height,be,Fe,q.data):t.texImage2D(o.TEXTURE_2D,K,Ve,q.width,q.height,0,be,Fe,q.data);R.generateMipmaps=!1}else we?(Ue&&t.texStorage2D(o.TEXTURE_2D,fe,Ve,ue.width,ue.height),B&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,ue.width,ue.height,be,Fe,ue.data)):t.texImage2D(o.TEXTURE_2D,0,Ve,ue.width,ue.height,0,be,Fe,ue.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){we&&Ue&&t.texStorage3D(o.TEXTURE_2D_ARRAY,fe,Ve,ae[0].width,ae[0].height,ue.depth);for(let K=0,te=ae.length;K<te;K++)if(q=ae[K],R.format!==Pt)if(be!==null)if(we){if(B)if(R.layerUpdates.size>0){const ge=Ih(q.width,q.height,R.format,R.type);for(const xe of R.layerUpdates){const qe=q.data.subarray(xe*ge/q.data.BYTES_PER_ELEMENT,(xe+1)*ge/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,K,0,0,xe,q.width,q.height,1,be,qe)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,K,0,0,0,q.width,q.height,ue.depth,be,q.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,K,Ve,q.width,q.height,ue.depth,0,q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?B&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,K,0,0,0,q.width,q.height,ue.depth,be,Fe,q.data):t.texImage3D(o.TEXTURE_2D_ARRAY,K,Ve,q.width,q.height,ue.depth,0,be,Fe,q.data)}else{we&&Ue&&t.texStorage2D(o.TEXTURE_2D,fe,Ve,ae[0].width,ae[0].height);for(let K=0,te=ae.length;K<te;K++)q=ae[K],R.format!==Pt?be!==null?we?B&&t.compressedTexSubImage2D(o.TEXTURE_2D,K,0,0,q.width,q.height,be,q.data):t.compressedTexImage2D(o.TEXTURE_2D,K,Ve,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?B&&t.texSubImage2D(o.TEXTURE_2D,K,0,0,q.width,q.height,be,Fe,q.data):t.texImage2D(o.TEXTURE_2D,K,Ve,q.width,q.height,0,be,Fe,q.data)}else if(R.isDataArrayTexture)if(we){if(Ue&&t.texStorage3D(o.TEXTURE_2D_ARRAY,fe,Ve,ue.width,ue.height,ue.depth),B)if(R.layerUpdates.size>0){const K=Ih(ue.width,ue.height,R.format,R.type);for(const te of R.layerUpdates){const ge=ue.data.subarray(te*K/ue.data.BYTES_PER_ELEMENT,(te+1)*K/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,te,ue.width,ue.height,1,be,Fe,ge)}R.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,be,Fe,ue.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,Ve,ue.width,ue.height,ue.depth,0,be,Fe,ue.data);else if(R.isData3DTexture)we?(Ue&&t.texStorage3D(o.TEXTURE_3D,fe,Ve,ue.width,ue.height,ue.depth),B&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,be,Fe,ue.data)):t.texImage3D(o.TEXTURE_3D,0,Ve,ue.width,ue.height,ue.depth,0,be,Fe,ue.data);else if(R.isFramebufferTexture){if(Ue)if(we)t.texStorage2D(o.TEXTURE_2D,fe,Ve,ue.width,ue.height);else{let K=ue.width,te=ue.height;for(let ge=0;ge<fe;ge++)t.texImage2D(o.TEXTURE_2D,ge,Ve,K,te,0,be,Fe,null),K>>=1,te>>=1}}else if(ae.length>0){if(we&&Ue){const K=Ce(ae[0]);t.texStorage2D(o.TEXTURE_2D,fe,Ve,K.width,K.height)}for(let K=0,te=ae.length;K<te;K++)q=ae[K],we?B&&t.texSubImage2D(o.TEXTURE_2D,K,0,0,be,Fe,q):t.texImage2D(o.TEXTURE_2D,K,Ve,be,Fe,q);R.generateMipmaps=!1}else if(we){if(Ue){const K=Ce(ue);t.texStorage2D(o.TEXTURE_2D,fe,Ve,K.width,K.height)}B&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,be,Fe,ue)}else t.texImage2D(o.TEXTURE_2D,0,Ve,be,Fe,ue);m(R)&&g(oe),ke.__version=se.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ne(D,R,$){if(R.image.length!==6)return;const oe=J(D,R),re=R.source;t.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+$);const se=n.get(re);if(re.version!==se.__version||oe===!0){t.activeTexture(o.TEXTURE0+$);const ke=st.getPrimaries(st.workingColorSpace),ye=R.colorSpace===bi?null:st.getPrimaries(R.colorSpace),me=R.colorSpace===bi||ke===ye?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const et=R.isCompressedTexture||R.image[0].isCompressedTexture,ue=R.image[0]&&R.image[0].isDataTexture,be=[];for(let te=0;te<6;te++)!et&&!ue?be[te]=v(R.image[te],!0,i.maxCubemapSize):be[te]=ue?R.image[te].image:R.image[te],be[te]=rt(R,be[te]);const Fe=be[0],Ve=s.convert(R.format,R.colorSpace),q=s.convert(R.type),ae=M(R.internalFormat,Ve,q,R.colorSpace),we=R.isVideoTexture!==!0,Ue=se.__version===void 0||oe===!0,B=re.dataReady;let fe=S(R,Fe);ee(o.TEXTURE_CUBE_MAP,R);let K;if(et){we&&Ue&&t.texStorage2D(o.TEXTURE_CUBE_MAP,fe,ae,Fe.width,Fe.height);for(let te=0;te<6;te++){K=be[te].mipmaps;for(let ge=0;ge<K.length;ge++){const xe=K[ge];R.format!==Pt?Ve!==null?we?B&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge,0,0,xe.width,xe.height,Ve,xe.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge,ae,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge,0,0,xe.width,xe.height,Ve,q,xe.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge,ae,xe.width,xe.height,0,Ve,q,xe.data)}}}else{if(K=R.mipmaps,we&&Ue){K.length>0&&fe++;const te=Ce(be[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,fe,ae,te.width,te.height)}for(let te=0;te<6;te++)if(ue){we?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,be[te].width,be[te].height,Ve,q,be[te].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ae,be[te].width,be[te].height,0,Ve,q,be[te].data);for(let ge=0;ge<K.length;ge++){const qe=K[ge].image[te].image;we?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge+1,0,0,qe.width,qe.height,Ve,q,qe.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge+1,ae,qe.width,qe.height,0,Ve,q,qe.data)}}else{we?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ve,q,be[te]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ae,Ve,q,be[te]);for(let ge=0;ge<K.length;ge++){const xe=K[ge];we?B&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge+1,0,0,Ve,q,xe.image[te]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge+1,ae,Ve,q,xe.image[te])}}}m(R)&&g(o.TEXTURE_CUBE_MAP),se.__version=re.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function le(D,R,$,oe,re,se){const ke=s.convert($.format,$.colorSpace),ye=s.convert($.type),me=M($.internalFormat,ke,ye,$.colorSpace),et=n.get(R),ue=n.get($);if(ue.__renderTarget=R,!et.__hasExternalTextures){const be=Math.max(1,R.width>>se),Fe=Math.max(1,R.height>>se);re===o.TEXTURE_3D||re===o.TEXTURE_2D_ARRAY?t.texImage3D(re,se,me,be,Fe,R.depth,0,ke,ye,null):t.texImage2D(re,se,me,be,Fe,0,ke,ye,null)}t.bindFramebuffer(o.FRAMEBUFFER,D),Pe(R)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,oe,re,ue.__webglTexture,0,De(R)):(re===o.TEXTURE_2D||re>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,oe,re,ue.__webglTexture,se),t.bindFramebuffer(o.FRAMEBUFFER,null)}function Y(D,R,$){if(o.bindRenderbuffer(o.RENDERBUFFER,D),R.depthBuffer){const oe=R.depthTexture,re=oe&&oe.isDepthTexture?oe.type:null,se=x(R.stencilBuffer,re),ke=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ye=De(R);Pe(R)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ye,se,R.width,R.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,ye,se,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,se,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,ke,o.RENDERBUFFER,D)}else{const oe=R.textures;for(let re=0;re<oe.length;re++){const se=oe[re],ke=s.convert(se.format,se.colorSpace),ye=s.convert(se.type),me=M(se.internalFormat,ke,ye,se.colorSpace),et=De(R);$&&Pe(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,et,me,R.width,R.height):Pe(R)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,et,me,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,me,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ie(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=n.get(R.depthTexture);oe.__renderTarget=R,(!oe.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),z(R.depthTexture,0);const re=oe.__webglTexture,se=De(R);if(R.depthTexture.format===Ts)Pe(R)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,re,0,se):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,re,0);else if(R.depthTexture.format===Ns)Pe(R)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,re,0,se):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function de(D){const R=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const oe=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),oe){const re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,oe.removeEventListener("dispose",re)};oe.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=oe}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ie(R.__webglFramebuffer,D)}else if($){R.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[oe]),R.__webglDepthbuffer[oe]===void 0)R.__webglDepthbuffer[oe]=o.createRenderbuffer(),Y(R.__webglDepthbuffer[oe],D,!1);else{const re=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,se=R.__webglDepthbuffer[oe];o.bindRenderbuffer(o.RENDERBUFFER,se),o.framebufferRenderbuffer(o.FRAMEBUFFER,re,o.RENDERBUFFER,se)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),Y(R.__webglDepthbuffer,D,!1);else{const oe=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,re=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,re),o.framebufferRenderbuffer(o.FRAMEBUFFER,oe,o.RENDERBUFFER,re)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function Me(D,R,$){const oe=n.get(D);R!==void 0&&le(oe.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&de(D)}function Ge(D){const R=D.texture,$=n.get(D),oe=n.get(R);D.addEventListener("dispose",T);const re=D.textures,se=D.isWebGLCubeRenderTarget===!0,ke=re.length>1;if(ke||(oe.__webglTexture===void 0&&(oe.__webglTexture=o.createTexture()),oe.__version=R.version,a.memory.textures++),se){$.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[ye]=[];for(let me=0;me<R.mipmaps.length;me++)$.__webglFramebuffer[ye][me]=o.createFramebuffer()}else $.__webglFramebuffer[ye]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let ye=0;ye<R.mipmaps.length;ye++)$.__webglFramebuffer[ye]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(ke)for(let ye=0,me=re.length;ye<me;ye++){const et=n.get(re[ye]);et.__webglTexture===void 0&&(et.__webglTexture=o.createTexture(),a.memory.textures++)}if(D.samples>0&&Pe(D)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ye=0;ye<re.length;ye++){const me=re[ye];$.__webglColorRenderbuffer[ye]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[ye]);const et=s.convert(me.format,me.colorSpace),ue=s.convert(me.type),be=M(me.internalFormat,et,ue,me.colorSpace,D.isXRRenderTarget===!0),Fe=De(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,Fe,be,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ye,o.RENDERBUFFER,$.__webglColorRenderbuffer[ye])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),Y($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(se){t.bindTexture(o.TEXTURE_CUBE_MAP,oe.__webglTexture),ee(o.TEXTURE_CUBE_MAP,R);for(let ye=0;ye<6;ye++)if(R.mipmaps&&R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)le($.__webglFramebuffer[ye][me],D,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ye,me);else le($.__webglFramebuffer[ye],D,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(R)&&g(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ye=0,me=re.length;ye<me;ye++){const et=re[ye],ue=n.get(et);t.bindTexture(o.TEXTURE_2D,ue.__webglTexture),ee(o.TEXTURE_2D,et),le($.__webglFramebuffer,D,et,o.COLOR_ATTACHMENT0+ye,o.TEXTURE_2D,0),m(et)&&g(o.TEXTURE_2D)}t.unbindTexture()}else{let ye=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ye=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(ye,oe.__webglTexture),ee(ye,R),R.mipmaps&&R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)le($.__webglFramebuffer[me],D,R,o.COLOR_ATTACHMENT0,ye,me);else le($.__webglFramebuffer,D,R,o.COLOR_ATTACHMENT0,ye,0);m(R)&&g(ye),t.unbindTexture()}D.depthBuffer&&de(D)}function Ae(D){const R=D.textures;for(let $=0,oe=R.length;$<oe;$++){const re=R[$];if(m(re)){const se=_(D),ke=n.get(re).__webglTexture;t.bindTexture(se,ke),g(se),t.unbindTexture()}}}const Xe=[],U=[];function Be(D){if(D.samples>0){if(Pe(D)===!1){const R=D.textures,$=D.width,oe=D.height;let re=o.COLOR_BUFFER_BIT;const se=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ke=n.get(D),ye=R.length>1;if(ye)for(let me=0;me<R.length;me++)t.bindFramebuffer(o.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+me,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,ke.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+me,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let me=0;me<R.length;me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=o.STENCIL_BUFFER_BIT)),ye){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,ke.__webglColorRenderbuffer[me]);const et=n.get(R[me]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,et,0)}o.blitFramebuffer(0,0,$,oe,0,0,$,oe,re,o.NEAREST),l===!0&&(Xe.length=0,U.length=0,Xe.push(o.COLOR_ATTACHMENT0+me),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Xe.push(se),U.push(se),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,U)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ye)for(let me=0;me<R.length;me++){t.bindFramebuffer(o.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+me,o.RENDERBUFFER,ke.__webglColorRenderbuffer[me]);const et=n.get(R[me]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,ke.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+me,o.TEXTURE_2D,et,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const R=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function De(D){return Math.min(i.maxSamples,D.samples)}function Pe(D){const R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Te(D){const R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function rt(D,R){const $=D.colorSpace,oe=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==sn&&$!==bi&&(st.getTransfer($)===mt?(oe!==Pt||re!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function Ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=N,this.setTextureCube=F,this.rebindTextures=Me,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Pe}function jx(o,e){function t(n,i=bi){let s;const a=st.getTransfer(i);if(n===ui)return o.UNSIGNED_BYTE;if(n===lc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return o.UNSIGNED_SHORT_5_5_5_1;if(n===sd)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return o.BYTE;if(n===id)return o.SHORT;if(n===To)return o.UNSIGNED_SHORT;if(n===rc)return o.INT;if(n===Zi)return o.UNSIGNED_INT;if(n===mn)return o.FLOAT;if(n===rn)return o.HALF_FLOAT;if(n===od)return o.ALPHA;if(n===ad)return o.RGB;if(n===Pt)return o.RGBA;if(n===rd)return o.LUMINANCE;if(n===ld)return o.LUMINANCE_ALPHA;if(n===Ts)return o.DEPTH_COMPONENT;if(n===Ns)return o.DEPTH_STENCIL;if(n===hc)return o.RED;if(n===uc)return o.RED_INTEGER;if(n===cd)return o.RG;if(n===dc)return o.RG_INTEGER;if(n===fc)return o.RGBA_INTEGER;if(n===wa||n===Sa||n===Ta||n===Ea)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===hl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===pl||n===ml)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===gl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vl||n===xl||n===yl||n===_l||n===Ml||n===bl||n===wl||n===Sl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Pl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===vl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===kl||n===Ll)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Aa)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===Dl||n===Il||n===Nl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Aa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:t}}const $x={type:"move"};class Nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent($x)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`;class Qx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ht,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ht({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ey extends Xs{constructor(e,t){super();const n=this;let i=null,s=1,a=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const v=new Qx,m=t.getContextAttributes();let g=null,_=null;const M=[],x=[],S=new Le;let w=null;const T=new Kt;T.viewport=new ut;const A=new Kt;A.viewport=new ut;const b=[T,A],y=new dm;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ne=M[G];return ne===void 0&&(ne=new Nr,M[G]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(G){let ne=M[G];return ne===void 0&&(ne=new Nr,M[G]=ne),ne.getGripSpace()},this.getHand=function(G){let ne=M[G];return ne===void 0&&(ne=new Nr,M[G]=ne),ne.getHandSpace()};function L(G){const ne=x.indexOf(G.inputSource);if(ne===-1)return;const le=M[ne];le!==void 0&&(le.update(G.inputSource,G.frame,c||a),le.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",z);for(let G=0;G<M.length;G++){const ne=x[G];ne!==null&&(x[G]=null,M[G].disconnect(ne))}C=null,I=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,i=null,_=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",O),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let le=null,Y=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?Ns:Ts,Y=m.stencil?Is:Zi);const de={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(de),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new cn(d.textureWidth,d.textureHeight,{format:Pt,type:ui,depthTexture:new Cd(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new cn(f.framebufferWidth,f.framebufferHeight,{format:Pt,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(r),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(G){for(let ne=0;ne<G.removed.length;ne++){const le=G.removed[ne],Y=x.indexOf(le);Y>=0&&(x[Y]=null,M[Y].disconnect(le))}for(let ne=0;ne<G.added.length;ne++){const le=G.added[ne];let Y=x.indexOf(le);if(Y===-1){for(let de=0;de<M.length;de++)if(de>=x.length){x.push(le),Y=de;break}else if(x[de]===null){x[de]=le,Y=de;break}if(Y===-1)break}const ie=M[Y];ie&&ie.connect(le)}}const k=new E,N=new E;function F(G,ne,le){k.setFromMatrixPosition(ne.matrixWorld),N.setFromMatrixPosition(le.matrixWorld);const Y=k.distanceTo(N),ie=ne.projectionMatrix.elements,de=le.projectionMatrix.elements,Me=ie[14]/(ie[10]-1),Ge=ie[14]/(ie[10]+1),Ae=(ie[9]+1)/ie[5],Xe=(ie[9]-1)/ie[5],U=(ie[8]-1)/ie[0],Be=(de[8]+1)/de[0],De=Me*U,Pe=Me*Be,Te=Y/(-U+Be),rt=Te*-U;if(ne.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(rt),G.translateZ(Te),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ie[10]===-1)G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ce=Me+Te,D=Ge+Te,R=De-rt,$=Pe+(Y-rt),oe=Ae*Ge/D*Ce,re=Xe*Ge/D*Ce;G.projectionMatrix.makePerspective(R,$,oe,re,Ce,D),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function H(G,ne){ne===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ne.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let ne=G.near,le=G.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(le=v.depthFar)),y.near=A.near=T.near=ne,y.far=A.far=T.far=le,(C!==y.near||I!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,I=y.far),T.layers.mask=G.layers.mask|2,A.layers.mask=G.layers.mask|4,y.layers.mask=T.layers.mask|A.layers.mask;const Y=G.parent,ie=y.cameras;H(y,Y);for(let de=0;de<ie.length;de++)H(ie[de],Y);ie.length===2?F(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),W(G,y,Y)};function W(G,ne,le){le===null?G.matrix.copy(ne.matrixWorld):(G.matrix.copy(le.matrixWorld),G.matrix.invert(),G.matrix.multiply(ne.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Fs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let j=null;function ee(G,ne){if(h=ne.getViewerPose(c||a),p=ne,h!==null){const le=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Y=!1;le.length!==y.cameras.length&&(y.cameras.length=0,Y=!0);for(let de=0;de<le.length;de++){const Me=le[de];let Ge=null;if(f!==null)Ge=f.getViewport(Me);else{const Xe=u.getViewSubImage(d,Me);Ge=Xe.viewport,de===0&&(e.setRenderTargetTextures(_,Xe.colorTexture,d.ignoreDepthValues?void 0:Xe.depthStencilTexture),e.setRenderTarget(_))}let Ae=b[de];Ae===void 0&&(Ae=new Kt,Ae.layers.enable(de),Ae.viewport=new ut,b[de]=Ae),Ae.matrix.fromArray(Me.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Me.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),de===0&&(y.matrix.copy(Ae.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Y===!0&&y.cameras.push(Ae)}const ie=i.enabledFeatures;if(ie&&ie.includes("depth-sensing")){const de=u.getDepthInformation(le[0]);de&&de.isValid&&de.texture&&v.init(e,de,i.renderState)}}for(let le=0;le<M.length;le++){const Y=x[le],ie=M[le];Y!==null&&ie!==void 0&&ie.update(Y,ne,c||a)}j&&j(G,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}const J=new Dd;J.setAnimationLoop(ee),this.setAnimationLoop=function(G){j=G},this.dispose=function(){}}}const Di=new Fn,ty=new Ze;function ny(o,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,_d(o)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,M,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,x)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&r(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$t&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$t&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,Di.copy(x),Di.x*=-1,Di.y*=-1,Di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(Di)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function r(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$t&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function iy(o,e,t,n){let i={},s={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const x=M.program;n.uniformBlockBinding(_,x)}function c(_,M){let x=i[_.id];x===void 0&&(p(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));const S=M.program;n.updateUBOMapping(_,S);const w=e.render.frame;s[_.id]!==w&&(d(_),s[_.id]=w)}function h(_){const M=u();_.__bindingPointIndex=M;const x=o.createBuffer(),S=_.__size,w=_.usage;return o.bindBuffer(o.UNIFORM_BUFFER,x),o.bufferData(o.UNIFORM_BUFFER,S,w),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,M,x),x}function u(){for(let _=0;_<r;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const M=i[_.id],x=_.uniforms,S=_.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let w=0,T=x.length;w<T;w++){const A=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,y=A.length;b<y;b++){const C=A[b];if(f(C,w,b,S)===!0){const I=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let z=0;z<L.length;z++){const k=L[z],N=v(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,I+O,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,O),O+=N.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,I,C.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(_,M,x,S){const w=_.value,T=M+"_"+x;if(S[T]===void 0)return typeof w=="number"||typeof w=="boolean"?S[T]=w:S[T]=w.clone(),!0;{const A=S[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return S[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function p(_){const M=_.uniforms;let x=0;const S=16;for(let T=0,A=M.length;T<A;T++){const b=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,C=b.length;y<C;y++){const I=b[y],L=Array.isArray(I.value)?I.value:[I.value];for(let O=0,z=L.length;O<z;O++){const k=L[O],N=v(k),F=x%S,H=F%N.boundary,W=F+H;x+=H,W!==0&&S-W<N.storage&&(x+=S-W),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=N.storage}}}const w=x%S;return w>0&&(x+=S-w),_.__size=x,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),o.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function g(){for(const _ in i)o.deleteBuffer(i[_]);a=[],i={},s={}}return{bind:l,update:c,dispose:g}}class sy{constructor(e={}){const{canvas:t=rp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const _=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=Ti,this.toneMappingExposure=1;const x=this;let S=!1,w=0,T=0,A=null,b=-1,y=null;const C=new ut,I=new ut;let L=null;const O=new pe(0);let z=0,k=t.width,N=t.height,F=1,H=null,W=null;const j=new ut(0,0,k,N),ee=new ut(0,0,k,N);let J=!1;const G=new yc;let ne=!1,le=!1;this.transmissionResolutionScale=1;const Y=new Ze,ie=new Ze,de=new E,Me=new ut,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function Xe(){return A===null?F:1}let U=n;function Be(P,V){return t.getContext(P,V)}try{const P={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sc}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){const V="webgl2";if(U=Be(V,P),U===null)throw Be(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let De,Pe,Te,rt,Ce,D,R,$,oe,re,se,ke,ye,me,et,ue,be,Fe,Ve,q,ae,we,Ue,B;function fe(){De=new fv(U),De.init(),we=new jx(U,De),Pe=new rv(U,De,e,we),Te=new Yx(U,De),Pe.reverseDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),rt=new gv(U),Ce=new Ix,D=new Kx(U,De,Te,Ce,Pe,we,rt),R=new cv(x),$=new dv(x),oe=new wm(U),Ue=new ov(U,oe),re=new pv(U,oe,rt,Ue),se=new xv(U,re,oe,rt),Ve=new vv(U,Pe,D),ue=new lv(Ce),ke=new Dx(x,R,$,De,Pe,Ue,ue),ye=new ny(x,Ce),me=new Fx,et=new Gx(De),Fe=new sv(x,R,$,Te,se,f,l),be=new Xx(x,se,Pe),B=new iy(U,rt,Pe,Te),q=new av(U,De,rt),ae=new mv(U,De,rt),rt.programs=ke.programs,x.capabilities=Pe,x.extensions=De,x.properties=Ce,x.renderLists=me,x.shadowMap=be,x.state=Te,x.info=rt}fe();const K=new ey(x,U);this.xr=K,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=De.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=De.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(k,N,!1))},this.getSize=function(P){return P.set(k,N)},this.setSize=function(P,V,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,N=V,t.width=Math.floor(P*F),t.height=Math.floor(V*F),Z===!0&&(t.style.width=P+"px",t.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(k*F,N*F).floor()},this.setDrawingBufferSize=function(P,V,Z){k=P,N=V,F=Z,t.width=Math.floor(P*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(j)},this.setViewport=function(P,V,Z,Q){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,V,Z,Q),Te.viewport(C.copy(j).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(ee)},this.setScissor=function(P,V,Z,Q){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,V,Z,Q),Te.scissor(I.copy(ee).multiplyScalar(F).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(P){Te.setScissorTest(J=P)},this.setOpaqueSort=function(P){H=P},this.setTransparentSort=function(P){W=P},this.getClearColor=function(P){return P.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(P=!0,V=!0,Z=!0){let Q=0;if(P){let X=!1;if(A!==null){const ce=A.texture.format;X=ce===fc||ce===dc||ce===uc}if(X){const ce=A.texture.type,_e=ce===ui||ce===Zi||ce===To||ce===Is||ce===lc||ce===cc,Ee=Fe.getClearColor(),Re=Fe.getClearAlpha(),Ke=Ee.r,$e=Ee.g,ze=Ee.b;_e?(p[0]=Ke,p[1]=$e,p[2]=ze,p[3]=Re,U.clearBufferuiv(U.COLOR,0,p)):(v[0]=Ke,v[1]=$e,v[2]=ze,v[3]=Re,U.clearBufferiv(U.COLOR,0,v))}else Q|=U.COLOR_BUFFER_BIT}V&&(Q|=U.DEPTH_BUFFER_BIT),Z&&(Q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Fe.dispose(),me.dispose(),et.dispose(),Ce.dispose(),R.dispose(),$.dispose(),se.dispose(),Ue.dispose(),B.dispose(),ke.dispose(),K.dispose(),K.removeEventListener("sessionstart",Nc),K.removeEventListener("sessionend",Fc),Ei.stop()};function te(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const P=rt.autoReset,V=be.enabled,Z=be.autoUpdate,Q=be.needsUpdate,X=be.type;fe(),rt.autoReset=P,be.enabled=V,be.autoUpdate=Z,be.needsUpdate=Q,be.type=X}function xe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function qe(P){const V=P.target;V.removeEventListener("dispose",qe),wt(V)}function wt(P){pt(P),Ce.remove(P)}function pt(P){const V=Ce.get(P).programs;V!==void 0&&(V.forEach(function(Z){ke.releaseProgram(Z)}),P.isShaderMaterial&&ke.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,Z,Q,X,ce){V===null&&(V=Ge);const _e=X.isMesh&&X.matrixWorld.determinant()<0,Ee=nf(P,V,Z,Q,X);Te.setMaterial(Q,_e);let Re=Z.index,Ke=1;if(Q.wireframe===!0){if(Re=re.getWireframeAttribute(Z),Re===void 0)return;Ke=2}const $e=Z.drawRange,ze=Z.attributes.position;let lt=$e.start*Ke,dt=($e.start+$e.count)*Ke;ce!==null&&(lt=Math.max(lt,ce.start*Ke),dt=Math.min(dt,(ce.start+ce.count)*Ke)),Re!==null?(lt=Math.max(lt,0),dt=Math.min(dt,Re.count)):ze!=null&&(lt=Math.max(lt,0),dt=Math.min(dt,ze.count));const kt=dt-lt;if(kt<0||kt===1/0)return;Ue.setup(X,Q,Ee,Z,Re);let Rt,ct=q;if(Re!==null&&(Rt=oe.get(Re),ct=ae,ct.setIndex(Rt)),X.isMesh)Q.wireframe===!0?(Te.setLineWidth(Q.wireframeLinewidth*Xe()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(X.isLine){let Oe=Q.linewidth;Oe===void 0&&(Oe=1),Te.setLineWidth(Oe*Xe()),X.isLineSegments?ct.setMode(U.LINES):X.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else X.isPoints?ct.setMode(U.POINTS):X.isSprite&&ct.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ct.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Oe=X._multiDrawStarts,Gt=X._multiDrawCounts,ft=X._multiDrawCount,Cn=Re?oe.get(Re).bytesPerElement:1,ts=Ce.get(Q).currentProgram.getUniforms();for(let hn=0;hn<ft;hn++)ts.setValue(U,"_gl_DrawID",hn),ct.render(Oe[hn]/Cn,Gt[hn])}else if(X.isInstancedMesh)ct.renderInstances(lt,kt,X.count);else if(Z.isInstancedBufferGeometry){const Oe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Gt=Math.min(Z.instanceCount,Oe);ct.renderInstances(lt,kt,Gt)}else ct.render(lt,kt)};function ot(P,V,Z){P.transparent===!0&&P.side===Vt&&P.forceSinglePass===!1?(P.side=$t,P.needsUpdate=!0,Uo(P,V,Z),P.side=Gn,P.needsUpdate=!0,Uo(P,V,Z),P.side=Vt):Uo(P,V,Z)}this.compile=function(P,V,Z=null){Z===null&&(Z=P),g=et.get(Z),g.init(V),M.push(g),Z.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),P!==Z&&P.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();const Q=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ce=X.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){const Ee=ce[_e];ot(Ee,Z,X),Q.add(Ee)}else ot(ce,Z,X),Q.add(ce)}),M.pop(),g=null,Q},this.compileAsync=function(P,V,Z=null){const Q=this.compile(P,V,Z);return new Promise(X=>{function ce(){if(Q.forEach(function(_e){Ce.get(_e).currentProgram.isReady()&&Q.delete(_e)}),Q.size===0){X(P);return}setTimeout(ce,10)}De.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let An=null;function Yn(P){An&&An(P)}function Nc(){Ei.stop()}function Fc(){Ei.start()}const Ei=new Dd;Ei.setAnimationLoop(Yn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(P){An=P,K.setAnimationLoop(P),P===null?Ei.stop():Ei.start()},K.addEventListener("sessionstart",Nc),K.addEventListener("sessionend",Fc),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(V),V=K.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,V,A),g=et.get(P,M.length),g.init(V),M.push(g),ie.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),G.setFromProjectionMatrix(ie),le=this.localClippingEnabled,ne=ue.init(this.clippingPlanes,le),m=me.get(P,_.length),m.init(),_.push(m),K.enabled===!0&&K.isPresenting===!0){const ce=x.xr.getDepthSensingMesh();ce!==null&&er(ce,V,-1/0,x.sortObjects)}er(P,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(H,W),Ae=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ae&&Fe.addToRenderList(m,P),this.info.render.frame++,ne===!0&&ue.beginShadows();const Z=g.state.shadowsArray;be.render(Z,P,V),ne===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,X=m.transmissive;if(g.setupLights(),V.isArrayCamera){const ce=V.cameras;if(X.length>0)for(let _e=0,Ee=ce.length;_e<Ee;_e++){const Re=ce[_e];zc(Q,X,P,Re)}Ae&&Fe.render(P);for(let _e=0,Ee=ce.length;_e<Ee;_e++){const Re=ce[_e];Uc(m,P,Re,Re.viewport)}}else X.length>0&&zc(Q,X,P,V),Ae&&Fe.render(P),Uc(m,P,V);A!==null&&T===0&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(x,P,V),Ue.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(g=M[M.length-1],ne===!0&&ue.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function er(P,V,Z,Q){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||G.intersectsSprite(P)){Q&&Me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ie);const _e=se.update(P),Ee=P.material;Ee.visible&&m.push(P,_e,Ee,Z,Me.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||G.intersectsObject(P))){const _e=se.update(P),Ee=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Me.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Me.copy(_e.boundingSphere.center)),Me.applyMatrix4(P.matrixWorld).applyMatrix4(ie)),Array.isArray(Ee)){const Re=_e.groups;for(let Ke=0,$e=Re.length;Ke<$e;Ke++){const ze=Re[Ke],lt=Ee[ze.materialIndex];lt&&lt.visible&&m.push(P,_e,lt,Z,Me.z,ze)}}else Ee.visible&&m.push(P,_e,Ee,Z,Me.z,null)}}const ce=P.children;for(let _e=0,Ee=ce.length;_e<Ee;_e++)er(ce[_e],V,Z,Q)}function Uc(P,V,Z,Q){const X=P.opaque,ce=P.transmissive,_e=P.transparent;g.setupLightsView(Z),ne===!0&&ue.setGlobalState(x.clippingPlanes,Z),Q&&Te.viewport(C.copy(Q)),X.length>0&&Fo(X,V,Z),ce.length>0&&Fo(ce,V,Z),_e.length>0&&Fo(_e,V,Z),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function zc(P,V,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new cn(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?rn:ui,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ce=g.state.transmissionRenderTarget[Q.id],_e=Q.viewport||C;ce.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);const Ee=x.getRenderTarget();x.setRenderTarget(ce),x.getClearColor(O),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Ae&&Fe.render(Z);const Re=x.toneMapping;x.toneMapping=Ti;const Ke=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),ne===!0&&ue.setGlobalState(x.clippingPlanes,Q),Fo(P,Z,Q),D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce),De.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ze=0,lt=V.length;ze<lt;ze++){const dt=V[ze],kt=dt.object,Rt=dt.geometry,ct=dt.material,Oe=dt.group;if(ct.side===Vt&&kt.layers.test(Q.layers)){const Gt=ct.side;ct.side=$t,ct.needsUpdate=!0,Oc(kt,Z,Q,Rt,ct,Oe),ct.side=Gt,ct.needsUpdate=!0,$e=!0}}$e===!0&&(D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce))}x.setRenderTarget(Ee),x.setClearColor(O,z),Ke!==void 0&&(Q.viewport=Ke),x.toneMapping=Re}function Fo(P,V,Z){const Q=V.isScene===!0?V.overrideMaterial:null;for(let X=0,ce=P.length;X<ce;X++){const _e=P[X],Ee=_e.object,Re=_e.geometry,Ke=Q===null?_e.material:Q,$e=_e.group;Ee.layers.test(Z.layers)&&Oc(Ee,V,Z,Re,Ke,$e)}}function Oc(P,V,Z,Q,X,ce){P.onBeforeRender(x,V,Z,Q,X,ce),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(x,V,Z,Q,P,ce),X.transparent===!0&&X.side===Vt&&X.forceSinglePass===!1?(X.side=$t,X.needsUpdate=!0,x.renderBufferDirect(Z,V,Q,X,P,ce),X.side=Gn,X.needsUpdate=!0,x.renderBufferDirect(Z,V,Q,X,P,ce),X.side=Vt):x.renderBufferDirect(Z,V,Q,X,P,ce),P.onAfterRender(x,V,Z,Q,X,ce)}function Uo(P,V,Z){V.isScene!==!0&&(V=Ge);const Q=Ce.get(P),X=g.state.lights,ce=g.state.shadowsArray,_e=X.state.version,Ee=ke.getParameters(P,X.state,ce,V,Z),Re=ke.getProgramCacheKey(Ee);let Ke=Q.programs;Q.environment=P.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(P.isMeshStandardMaterial?$:R).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",qe),Ke=new Map,Q.programs=Ke);let $e=Ke.get(Re);if($e!==void 0){if(Q.currentProgram===$e&&Q.lightsStateVersion===_e)return Hc(P,Ee),$e}else Ee.uniforms=ke.getUniforms(P),P.onBeforeCompile(Ee,x),$e=ke.acquireProgram(Ee,Re),Ke.set(Re,$e),Q.uniforms=Ee.uniforms;const ze=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ze.clippingPlanes=ue.uniform),Hc(P,Ee),Q.needsLights=of(P),Q.lightsStateVersion=_e,Q.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.lightProbe.value=X.state.probe,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.directionalShadowMap.value=X.state.directionalShadowMap,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotShadowMap.value=X.state.spotShadowMap,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMap.value=X.state.pointShadowMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=$e,Q.uniformsList=null,$e}function Bc(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=Ca.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Hc(P,V){const Z=Ce.get(P);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function nf(P,V,Z,Q,X){V.isScene!==!0&&(V=Ge),D.resetTextureUnits();const ce=V.fog,_e=Q.isMeshStandardMaterial?V.environment:null,Ee=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:sn,Re=(Q.isMeshStandardMaterial?$:R).get(Q.envMap||_e),Ke=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$e=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!Z.morphAttributes.position,lt=!!Z.morphAttributes.normal,dt=!!Z.morphAttributes.color;let kt=Ti;Q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(kt=x.toneMapping);const Rt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ct=Rt!==void 0?Rt.length:0,Oe=Ce.get(Q),Gt=g.state.lights;if(ne===!0&&(le===!0||P!==y)){const Zt=P===y&&Q.id===b;ue.setState(Q,P,Zt)}let ft=!1;Q.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Gt.state.version||Oe.outputColorSpace!==Ee||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==Re||Q.fog===!0&&Oe.fog!==ce||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ue.numPlanes||Oe.numIntersection!==ue.numIntersection)||Oe.vertexAlphas!==Ke||Oe.vertexTangents!==$e||Oe.morphTargets!==ze||Oe.morphNormals!==lt||Oe.morphColors!==dt||Oe.toneMapping!==kt||Oe.morphTargetsCount!==ct)&&(ft=!0):(ft=!0,Oe.__version=Q.version);let Cn=Oe.currentProgram;ft===!0&&(Cn=Uo(Q,V,X));let ts=!1,hn=!1,eo=!1;const Tt=Cn.getUniforms(),vn=Oe.uniforms;if(Te.useProgram(Cn.program)&&(ts=!0,hn=!0,eo=!0),Q.id!==b&&(b=Q.id,hn=!0),ts||y!==P){Te.buffers.depth.getReversed()?(Y.copy(P.projectionMatrix),cp(Y),hp(Y),Tt.setValue(U,"projectionMatrix",Y)):Tt.setValue(U,"projectionMatrix",P.projectionMatrix),Tt.setValue(U,"viewMatrix",P.matrixWorldInverse);const on=Tt.map.cameraPosition;on!==void 0&&on.setValue(U,de.setFromMatrixPosition(P.matrixWorld)),Pe.logarithmicDepthBuffer&&Tt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Tt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,hn=!0,eo=!0)}if(X.isSkinnedMesh){Tt.setOptional(U,X,"bindMatrix"),Tt.setOptional(U,X,"bindMatrixInverse");const Zt=X.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Tt.setValue(U,"boneTexture",Zt.boneTexture,D))}X.isBatchedMesh&&(Tt.setOptional(U,X,"batchingTexture"),Tt.setValue(U,"batchingTexture",X._matricesTexture,D),Tt.setOptional(U,X,"batchingIdTexture"),Tt.setValue(U,"batchingIdTexture",X._indirectTexture,D),Tt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Tt.setValue(U,"batchingColorTexture",X._colorsTexture,D));const xn=Z.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Ve.update(X,Z,Cn),(hn||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,Tt.setValue(U,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(vn.envMap.value=Re,vn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),hn&&(Tt.setValue(U,"toneMappingExposure",x.toneMappingExposure),Oe.needsLights&&sf(vn,eo),ce&&Q.fog===!0&&ye.refreshFogUniforms(vn,ce),ye.refreshMaterialUniforms(vn,Q,F,N,g.state.transmissionRenderTarget[P.id]),Ca.upload(U,Bc(Oe),vn,D)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ca.upload(U,Bc(Oe),vn,D),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Tt.setValue(U,"center",X.center),Tt.setValue(U,"modelViewMatrix",X.modelViewMatrix),Tt.setValue(U,"normalMatrix",X.normalMatrix),Tt.setValue(U,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Zt=Q.uniformsGroups;for(let on=0,tr=Zt.length;on<tr;on++){const Ai=Zt[on];B.update(Ai,Cn),B.bind(Ai,Cn)}}return Cn}function sf(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function of(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,V,Z){Ce.get(P.texture).__webglTexture=V,Ce.get(P.depthTexture).__webglTexture=Z;const Q=Ce.get(P);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=Z===void 0,Q.__autoAllocateDepthBuffer||De.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,V){const Z=Ce.get(P);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const af=U.createFramebuffer();this.setRenderTarget=function(P,V=0,Z=0){A=P,w=V,T=Z;let Q=!0,X=null,ce=!1,_e=!1;if(P){const Re=Ce.get(P);if(Re.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),Q=!1;else if(Re.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Re.__hasExternalTextures)D.rebindTextures(P,Ce.get(P.texture).__webglTexture,Ce.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ze=P.depthTexture;if(Re.__boundDepthTexture!==ze){if(ze!==null&&Ce.has(ze)&&(P.width!==ze.image.width||P.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const Ke=P.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(_e=!0);const $e=Ce.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($e[V])?X=$e[V][Z]:X=$e[V],ce=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?X=Ce.get(P).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[Z]:X=$e,C.copy(P.viewport),I.copy(P.scissor),L=P.scissorTest}else C.copy(j).multiplyScalar(F).floor(),I.copy(ee).multiplyScalar(F).floor(),L=J;if(Z!==0&&(X=af),Te.bindFramebuffer(U.FRAMEBUFFER,X)&&Q&&Te.drawBuffers(P,X),Te.viewport(C),Te.scissor(I),Te.setScissorTest(L),ce){const Re=Ce.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Re.__webglTexture,Z)}else if(_e){const Re=Ce.get(P.texture),Ke=V;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.__webglTexture,Z,Ke)}else if(P!==null&&Z!==0){const Re=Ce.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(P,V,Z,Q,X,ce,_e){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){Te.bindFramebuffer(U.FRAMEBUFFER,Ee);try{const Re=P.texture,Ke=Re.format,$e=Re.type;if(!Pe.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-Q&&Z>=0&&Z<=P.height-X&&U.readPixels(V,Z,Q,X,we.convert(Ke),we.convert($e),ce)}finally{const Re=A!==null?Ce.get(A).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(P,V,Z,Q,X,ce,_e){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){const Re=P.texture,Ke=Re.format,$e=Re.type;if(!Pe.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=P.width-Q&&Z>=0&&Z<=P.height-X){Te.bindFramebuffer(U.FRAMEBUFFER,Ee);const ze=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ze),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(V,Z,Q,X,we.convert(Ke),we.convert($e),0);const lt=A!==null?Ce.get(A).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,lt);const dt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await lp(U,dt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ze),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.deleteBuffer(ze),U.deleteSync(dt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,V=null,Z=0){P.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1]);const Q=Math.pow(2,-Z),X=Math.floor(P.image.width*Q),ce=Math.floor(P.image.height*Q),_e=V!==null?V.x:0,Ee=V!==null?V.y:0;D.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,_e,Ee,X,ce),Te.unbindTexture()};const rf=U.createFramebuffer(),lf=U.createFramebuffer();this.copyTextureToTexture=function(P,V,Z=null,Q=null,X=0,ce=null){P.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,P=arguments[1],V=arguments[2],ce=arguments[3]||0,Z=null),ce===null&&(X!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=X,X=0):ce=0);let _e,Ee,Re,Ke,$e,ze,lt,dt,kt;const Rt=P.isCompressedTexture?P.mipmaps[ce]:P.image;if(Z!==null)_e=Z.max.x-Z.min.x,Ee=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,Ke=Z.min.x,$e=Z.min.y,ze=Z.isBox3?Z.min.z:0;else{const xn=Math.pow(2,-X);_e=Math.floor(Rt.width*xn),Ee=Math.floor(Rt.height*xn),P.isDataArrayTexture?Re=Rt.depth:P.isData3DTexture?Re=Math.floor(Rt.depth*xn):Re=1,Ke=0,$e=0,ze=0}Q!==null?(lt=Q.x,dt=Q.y,kt=Q.z):(lt=0,dt=0,kt=0);const ct=we.convert(V.format),Oe=we.convert(V.type);let Gt;V.isData3DTexture?(D.setTexture3D(V,0),Gt=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(D.setTexture2DArray(V,0),Gt=U.TEXTURE_2D_ARRAY):(D.setTexture2D(V,0),Gt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);const ft=U.getParameter(U.UNPACK_ROW_LENGTH),Cn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ts=U.getParameter(U.UNPACK_SKIP_PIXELS),hn=U.getParameter(U.UNPACK_SKIP_ROWS),eo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Rt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ze);const Tt=P.isDataArrayTexture||P.isData3DTexture,vn=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){const xn=Ce.get(P),Zt=Ce.get(V),on=Ce.get(xn.__renderTarget),tr=Ce.get(Zt.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,on.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let Ai=0;Ai<Re;Ai++)Tt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(P).__webglTexture,X,ze+Ai),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(V).__webglTexture,ce,kt+Ai)),U.blitFramebuffer(Ke,$e,_e,Ee,lt,dt,_e,Ee,U.DEPTH_BUFFER_BIT,U.NEAREST);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Ce.has(P)){const xn=Ce.get(P),Zt=Ce.get(V);Te.bindFramebuffer(U.READ_FRAMEBUFFER,rf),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,lf);for(let on=0;on<Re;on++)Tt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xn.__webglTexture,X,ze+on):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xn.__webglTexture,X),vn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.__webglTexture,ce,kt+on):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Zt.__webglTexture,ce),X!==0?U.blitFramebuffer(Ke,$e,_e,Ee,lt,dt,_e,Ee,U.COLOR_BUFFER_BIT,U.NEAREST):vn?U.copyTexSubImage3D(Gt,ce,lt,dt,kt+on,Ke,$e,_e,Ee):U.copyTexSubImage2D(Gt,ce,lt,dt,Ke,$e,_e,Ee);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vn?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Gt,ce,lt,dt,kt,_e,Ee,Re,ct,Oe,Rt.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Gt,ce,lt,dt,kt,_e,Ee,Re,ct,Rt.data):U.texSubImage3D(Gt,ce,lt,dt,kt,_e,Ee,Re,ct,Oe,Rt):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,lt,dt,_e,Ee,ct,Oe,Rt.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,lt,dt,Rt.width,Rt.height,ct,Rt.data):U.texSubImage2D(U.TEXTURE_2D,ce,lt,dt,_e,Ee,ct,Oe,Rt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ft),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Cn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ts),U.pixelStorei(U.UNPACK_SKIP_ROWS,hn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,eo),ce===0&&V.generateMipmaps&&U.generateMipmap(Gt),Te.unbindTexture()},this.copyTextureToTexture3D=function(P,V,Z=null,Q=null,X=0){return P.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,Q=arguments[1]||null,P=arguments[2],V=arguments[3],X=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,V,Z,Q,X)},this.initRenderTarget=function(P){Ce.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),Te.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,Te.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}function ou(o,e){if(e===If)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===Fl||e===ud){let t=o.getIndex();if(t===null){const a=[],r=o.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)a.push(l);o.setIndex(a),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const n=t.count-2,i=[];if(e===Fl)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=o.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class oy extends Ks{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hy(t)}),this.register(function(t){return new uy(t)}),this.register(function(t){return new _y(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new by(t)}),this.register(function(t){return new fy(t)}),this.register(function(t){return new py(t)}),this.register(function(t){return new my(t)}),this.register(function(t){return new gy(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new vy(t)}),this.register(function(t){return new dy(t)}),this.register(function(t){return new yy(t)}),this.register(function(t){return new xy(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Sy(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=wo.extractUrlBase(e);a=wo.resolveURL(c,this.path)}else a=wo.extractUrlBase(e);this.manager.itemStart(e);const r=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new kd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},r)}catch(h){r(h)}},n,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},r={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zd){try{a[it.KHR_BINARY_GLTF]=new Ty(e)}catch(u){i&&i(u);return}s=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new zy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:a[u]=new ly;break;case it.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ey(s,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[u]=new Ay;break;case it.KHR_MESH_QUANTIZATION:a[u]=new Cy;break;default:d.indexOf(u)>=0&&r[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(r),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function ay(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ry{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],sn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new wc(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bn(h),c.distance=u;break;case"spot":c=new rm(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return n._getNodeRef(t.cache,r,l)})}}class ly{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(e,t,n){const i=[];e.color=new pe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],sn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ut))}return Promise.all(i)}}class cy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class hy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const r=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(s)}}class uy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class dy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class fy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const r=a.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],sn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ut)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class py{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class my{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const r=a.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(r[0],r[1],r[2],sn),Promise.all(s)}}class gy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class vy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const r=a.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(r[0],r[1],r[2],sn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ut)),Promise.all(s)}}class xy{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class yy{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class _y{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class My{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],r=i.images[a.source];let l=n.textureLoader;if(r.uri){const c=n.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class by{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],r=i.images[a.source];let l=n.textureLoader;if(r.uri){const c=n.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class wy{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(r){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(r,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Sy{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==_n.TRIANGLES&&c.mode!==_n.TRIANGLE_STRIP&&c.mode!==_n.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,r=[],l={};for(const c in a)r.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const v=new Ze,m=new E,g=new pn,_=new E(1,1,1),M=new hi(p.geometry,p.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,x),l.SCALE&&_.fromBufferAttribute(l.SCALE,x),M.setMatrixAt(x,v.compose(m,g,_));for(const x in l)if(x==="_COLOR_0"){const S=l[x];M.instanceColor=new zl(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,l[x]);_t.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const zd="glTF",co=12,au={JSON:1313821514,BIN:5130562};class Ty{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-co,s=new DataView(e,co);let a=0;for(;a<i;){const r=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===au.JSON){const c=new Uint8Array(e,co+a,r);this.content=n.decode(c)}else if(l===au.BIN){const c=co+a;this.body=e.slice(c,c+r)}a+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ey{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,r={},l={},c={};for(const h in a){const u=Hl[h]||h.toLowerCase();r[u]=a[h]}for(const h in e.attributes){const u=Hl[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=As[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const v=f.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}u(f)},r,c,sn,d)})})}}class Ay{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Cy{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Od extends Io{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=r*2,c=r*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,v=p-c,m=-2*f+3*d,g=f-d,_=1-m,M=g-d+u;for(let x=0;x!==r;x++){const S=a[v+x+r],w=a[v+x+l]*h,T=a[p+x+r],A=a[p+x]*h;s[x]=_*S+M*w+m*T+g*A}return s}}const Ry=new pn;class Py extends Od{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Ry.fromArray(s).normalize().toArray(s),s}}const _n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},As={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ru={9728:Wt,9729:Mt,9984:td,9985:ba,9986:vo,9987:ai},lu={33071:wn,33648:Na,10497:Ds},Fr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ky={CUBICSPLINE:void 0,LINEAR:Ao,STEP:Eo},Ur={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ly(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new Xi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),o.DefaultMaterial}function Ii(o,e,t){for(const n in t.extensions)o[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ni(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Dy(o,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(o);const a=[],r=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):o.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):o.attributes.normal;r.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):o.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(r),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(o.morphAttributes.position=h),i&&(o.morphAttributes.normal=u),s&&(o.morphAttributes.color=d),o.morphTargetsRelative=!0,o})}function Iy(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)o.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ny(o){let e;const t=o.extensions&&o.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zr(t.attributes):e=o.indices+":"+zr(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,i=o.targets.length;n<i;n++)e+=":"+zr(o.targets[n]);return e}function zr(o){let e="";const t=Object.keys(o).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+o[t[n]]+";";return e}function Gl(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Fy(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Uy=new Ze;class zy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ay,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const r=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(r)===!0;const l=r.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=r.indexOf("Firefox")>-1,a=s?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new sm(this.options.manager):this.textureLoader=new um(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const r={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ii(s,r,i),ni(r,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(const l of r.scenes)l.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let r=0,l=a.length;r<l;r++)e[a[r]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,r)=>{const l=this.associations.get(a);l!=null&&this.associations.set(r,l);for(const[c,h]of a.children.entries())s(h,r.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(wo.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Fr[i.type],r=As[i.componentType],l=i.normalized===!0,c=new r(i.count*a);return Promise.resolve(new Nt(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const r=a[0],l=Fr[i.type],c=As[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(f&&f!==u){const g=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let M=t.cache.get(_);M||(v=new c(r,g*f,i.count*f/h),M=new Dp(v,f/h),t.cache.add(_,M)),m=new gc(M,l,d%f/h,p)}else r===null?v=new c(i.count*l):v=new c(r,d,i.count*l),m=new Nt(v,l,p);if(i.sparse!==void 0){const g=Fr.SCALAR,_=As[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,S=new _(a[1],M,i.sparse.count*g),w=new c(a[2],x,i.sparse.count*l);r!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=S.length;T<A;T++){const b=S[T];if(m.setX(b,w[T*l]),l>=2&&m.setY(b,w[T*l+1]),l>=3&&m.setZ(b,w[T*l+2]),l>=4&&m.setW(b,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let r=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(r=l)}return this.loadTextureImage(e,s,r)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],r=s.images[t],l=(r.uri||r.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||r.name||"",h.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(h.name=r.uri);const d=(s.samplers||{})[a.sampler]||{};return h.magFilter=ru[d.magFilter]||Mt,h.minFilter=ru[d.minFilter]||ai,h.wrapS=lu[d.wrapS]||Ds,h.wrapT=lu[d.wrapT]||Ds,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==Mt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],r=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=r.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(v){const m=new Ht(v);m.needsUpdate=!0,d(m)}),t.load(wo.resolveURL(u,s.path),p,void 0,f)})}).then(function(u){return c===!0&&r.revokeObjectURL(l),ni(u,a),u.userData.mimeType=a.mimeType||Fy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[it.KHR_TEXTURE_TRANSFORM]){const r=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const l=s.associations.get(a);a=s.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,r),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const r="PointsMaterial:"+n.uuid;let l=this.cache.get(r);l||(l=new Ed,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(r,l)),n=l}else if(e.isLine){const r="LineBasicMaterial:"+n.uuid;let l=this.cache.get(r);l||(l=new Td,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(r,l)),n=l}if(i||s||a){let r="ClonedMaterial:"+n.uuid+":";i&&(r+="derivative-tangents:"),s&&(r+="vertex-colors:"),a&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xi}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const r={},l=s.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){const u=i[it.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(r,s,t))}else{const u=s.pbrMetallicRoughness||{};if(r.color=new pe(1,1,1),r.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;r.color.setRGB(d[0],d[1],d[2],sn),r.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(r,"map",u.baseColorTexture,Ut)),r.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,r.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(r,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(r,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,r)})))}s.doubleSided===!0&&(r.side=Vt);const h=s.alphaMode||Ur.OPAQUE;if(h===Ur.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,h===Ur.MASK&&(r.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==ln&&(c.push(t.assignTexture(r,"normalMap",s.normalTexture)),r.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;r.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==ln&&(c.push(t.assignTexture(r,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==ln){const u=s.emissiveFactor;r.emissive=new pe().setRGB(u[0],u[1],u[2],sn)}return s.emissiveTexture!==void 0&&a!==ln&&c.push(t.assignTexture(r,"emissiveMap",s.emissiveTexture,Ut)),Promise.all(c).then(function(){const u=new a(r);return s.name&&(u.name=s.name),ni(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ii(i,u,s),u})}createUniqueName(e){const t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(r){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(l){return cu(l,r,t)})}const a=[];for(let r=0,l=e.length;r<l;r++){const c=e[r],h=Ny(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=cu(new St,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,r=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Ly(this.cache):this.getDependency("material",a[l].material);r.push(h)}return r.push(t.loadGeometries(a)),Promise.all(r).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const v=h[f],m=a[f];let g;const _=c[f];if(m.mode===_n.TRIANGLES||m.mode===_n.TRIANGLE_STRIP||m.mode===_n.TRIANGLE_FAN||m.mode===void 0)g=s.isSkinnedMesh===!0?new vc(v,_):new We(v,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===_n.TRIANGLE_STRIP?g.geometry=ou(g.geometry,ud):m.mode===_n.TRIANGLE_FAN&&(g.geometry=ou(g.geometry,Fl));else if(m.mode===_n.LINES)g=new Op(v,_);else if(m.mode===_n.LINE_STRIP)g=new _c(v,_);else if(m.mode===_n.LINE_LOOP)g=new Bp(v,_);else if(m.mode===_n.POINTS)g=new Ad(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Iy(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),ni(g,s),m.extensions&&Ii(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Ii(i,u[0],s),u[0];const d=new Et;s.extensions&&Ii(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Ie.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new js(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ni(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,r=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){r.push(u);const d=new Ze;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xc(r,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],r=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],v=f.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),r.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(r),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let _=0,M=d.length;_<M;_++){const x=d[_],S=f[_],w=p[_],T=v[_],A=m[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const b=n._createAnimationTracks(x,S,w,T,A);if(b)for(let y=0;y<b.length;y++)g.push(b[y])}return new Zp(s,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(r){if(r.isMesh)for(let l=0,c=i.weights.length;l<c;l++)r.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],r=i.children||[];for(let c=0,h=r.length;c<h;c++)a.push(n.getDependency("node",r[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Uy)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",r=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&r.push(l),s.camera!==void 0&&r.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){r.push(c)}),this.nodeCache[e]=Promise.all(r).then(function(c){let h;if(s.isBone===!0?h=new Sd:c.length>1?h=new Et:c.length===1?h=c[0]:h=new _t,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),ni(h,s),s.extensions&&Ii(n,h,s),s.matrix!==void 0){const u=new Ze;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Et;n.name&&(s.name=i.createUniqueName(n.name)),ni(s,n),n.extensions&&Ii(t,s,n);const a=n.nodes||[],r=[];for(let l=0,c=a.length;l<c;l++)r.push(i.getDependency("node",a[l]));return Promise.all(r).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Tn||d instanceof Ht)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],r=e.name?e.name:e.uuid,l=[];yi[s.path]===yi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(r);let c;switch(yi[s.path]){case yi.weights:c=Bs;break;case yi.rotation:c=Hs;break;case yi.position:case yi.scale:c=Gs;break;default:switch(n.itemSize){case 1:c=Bs;break;case 2:case 3:default:c=Gs;break}break}const h=i.interpolation!==void 0?ky[i.interpolation]:Ao,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+yi[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Gl(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Hs?Py:Od;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Oy(o,e,t){const n=e.attributes,i=new di;if(n.POSITION!==void 0){const r=t.json.accessors[n.POSITION],l=r.min,c=r.max;if(l!==void 0&&c!==void 0){if(i.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),r.normalized){const h=Gl(As[r.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const r=new E,l=new E;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const v=Gl(As[d.componentType]);l.multiplyScalar(v)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}o.boundingBox=i;const a=new Wn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,o.boundingSphere=a}function cu(o,e,t){const n=e.attributes,i=[];function s(a,r){return t.getDependency("accessor",a).then(function(l){o.setAttribute(r,l)})}for(const a in n){const r=Hl[a]||a.toLowerCase();r in o.attributes||i.push(s(n[a],r))}if(e.indices!==void 0&&!o.index){const a=t.getDependency("accessor",e.indices).then(function(r){o.setIndex(r)});i.push(a)}return st.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),ni(o,e),Oy(o,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Dy(o,e.targets,t):o})}const Bd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Zs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const By=new js(-1,1,1,-1,0,1);class Hy extends St{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}}const Gy=new Hy;class Ac{constructor(e){this._mesh=new We(Gy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,By)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Vy extends Zs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ro.clone(e.uniforms),this.material=new ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ac(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class hu extends Zs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Wy extends Zs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Le);this._width=n.width,this._height=n.height,t=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vy(Bd),this.copyPass.material.blending=li,this.clock=new Ld}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}hu!==void 0&&(a instanceof hu?n=!0:a instanceof Wy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qy extends Zs{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const Yy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Vs extends Zs{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(s,a,{type:rn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new cn(s,a,{type:rn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new cn(s,a,{type:rn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const r=Yy;this.highPassUniforms=Ro.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ht({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Le(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Bd;this.copyUniforms=Ro.clone(h.uniforms),this.blendMaterial=new ht({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:$i,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new ln,this.fsQuad=new Ac(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Le(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Vs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Vs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ht({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Vs.BlurDirectionX=new Le(1,0);Vs.BlurDirectionY=new Le(0,1);const Ky={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class jy extends Zs{constructor(){super();const e=Ky;this.uniforms=Ro.clone(e.uniforms),this.material=new Hp({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ac(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ju?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$u?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ju?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const he={uTime:{value:0},uSunDir:{value:new E(.45,.78,.42).normalize()},uSunColor:{value:new pe("#fff5dc")},uShadowTint:{value:new pe("#3b6fa0")},uRimColor:{value:new pe("#9df7ff")},uUnderwaterFogColor:{value:new pe("#0c6884")},uDeepFogColor:{value:new pe("#042244")},uSkyFogColor:{value:new pe("#80d4f5")},uCameraUnderWater:{value:1},uCausticsIntensity:{value:.75},uHeightMap:{value:null},uWorldSize:{value:440}};let Or=null;function Ha(){if(Or)return Or;const o=64,e=new Uint8Array(o*4);for(let n=0;n<o;n++){const i=n/(o-1);let s;if(i<.28)s=.46+i/.28*.06;else if(i<.36){const r=(i-.28)/.08;s=.52+r*r*(3-2*r)*.26}else if(i<.74)s=.78+(i-.36)/.38*.09;else if(i<.82){const r=(i-.74)/.08;s=.87+r*r*(3-2*r)*.13}else s=1;const a=Math.round(Math.min(1,Math.max(0,s))*255);e[n*4+0]=a,e[n*4+1]=a,e[n*4+2]=a,e[n*4+3]=255}const t=new zs(e,o,1,Pt);return t.minFilter=Mt,t.magFilter=Mt,t.generateMipmaps=!1,t.needsUpdate=!0,Or=t,t}function ko(o,e={}){const t=o,n=e.isEye??(t.name?.includes("eye")||t.name?.includes("nose")),i=e.rimStrength??(n?.18:.62),s=e.rimPower??2.6,a=e.causticsScale??(n?.12:.72),r=e.fishSwimAmp??0,l=e.fishSwimSpeed??8.5,c=e.fishLength??.5,h=e.windSwayAmp??0,u=e.tintColor?new pe(e.tintColor):t.color?t.color.clone():new pe(16777215);t.map&&(t.map.colorSpace=Ut);const d=new Ji({name:t.name,color:u,map:t.map??null,gradientMap:Ha(),emissive:t.emissive?t.emissive.clone():new pe(0),emissiveIntensity:e.emissiveBoost??(t.emissive&&t.emissive.getHex()>0?1.25:0),side:t.side,transparent:t.transparent,opacity:t.opacity,fog:!1}),f=`botw_toon_${r>0?"fish":h>0?"wind":"std"}_${n?"eye":"body"}`;return d.customProgramCacheKey=()=>f,d.onBeforeCompile=p=>{p.uniforms.uTime=he.uTime,p.uniforms.uSunDir=he.uSunDir,p.uniforms.uShadowTint=he.uShadowTint,p.uniforms.uRimColor=he.uRimColor,p.uniforms.uUnderwaterFogColor=he.uUnderwaterFogColor,p.uniforms.uDeepFogColor=he.uDeepFogColor,p.uniforms.uSkyFogColor=he.uSkyFogColor,p.uniforms.uCameraUnderWater=he.uCameraUnderWater,p.uniforms.uCausticsIntensity=he.uCausticsIntensity,p.uniforms.uRimStrength={value:i},p.uniforms.uRimPower={value:s},p.uniforms.uCausticsScale={value:a},p.uniforms.uFishSwimAmp={value:r},p.uniforms.uFishSwimSpeed={value:l},p.uniforms.uFishLength={value:c},p.uniforms.uWindSwayAmp={value:h},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform float uFishSwimAmp;
        uniform float uFishSwimSpeed;
        uniform float uFishLength;
        uniform float uWindSwayAmp;
        varying vec3 vBotwWorldPos;
        varying vec3 vBotwWorldNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        if (uFishSwimAmp > 0.0001) {
          float instPhase = 0.0;
          #ifdef USE_INSTANCING
            instPhase = instanceMatrix[3][0] * 0.37 + instanceMatrix[3][2] * 0.53 + instanceMatrix[3][1] * 0.71;
          #endif
          // Fish faces +Z, tail is toward -Z -> bend X more near tail!
          float tailFactor = clamp((uFishLength * 0.45 - transformed.z) / max(uFishLength, 0.1), 0.0, 1.4);
          float wave = sin(uTime * uFishSwimSpeed + instPhase + transformed.z * (5.2 / max(uFishLength, 0.1)));
          transformed.x += wave * uFishSwimAmp * tailFactor * tailFactor;
        }
        if (uWindSwayAmp > 0.0001) {
          float heightMask = clamp((transformed.y - 2.0) / 7.0, 0.0, 1.3);
          float sway = sin(uTime * 1.45 + transformed.x * 0.45 + transformed.z * 0.35);
          transformed.x += sway * uWindSwayAmp * heightMask;
          transformed.z += cos(uTime * 1.15 + transformed.x * 0.3) * uWindSwayAmp * 0.55 * heightMask;
        }`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 botwWp = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          botwWp = instanceMatrix * botwWp;
        #endif
        botwWp = modelMatrix * botwWp;
        vBotwWorldPos = botwWp.xyz;

        vec3 botwWn = objectNormal;
        #ifdef USE_INSTANCING
          botwWn = mat3( instanceMatrix ) * botwWn;
        #endif
        vBotwWorldNormal = normalize( mat3( modelMatrix ) * botwWn );`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uShadowTint;
        uniform vec3 uRimColor;
        uniform vec3 uUnderwaterFogColor;
        uniform vec3 uDeepFogColor;
        uniform vec3 uSkyFogColor;
        uniform float uCameraUnderWater;
        uniform float uCausticsIntensity;
        uniform float uRimStrength;
        uniform float uRimPower;
        uniform float uCausticsScale;
        varying vec3 vBotwWorldPos;
        varying vec3 vBotwWorldNormal;

        // Crisp stylized anime underwater caustic light network (fast analytical wave interference)
        float botwCaustics(vec2 p, float t) {
          vec2 p1 = p * 0.38 + vec2(t * 0.14, t * 0.09);
          vec2 p2 = p * 0.46 - vec2(t * 0.11, -t * 0.13);
          float a = sin(p1.x * 2.1 + sin(p1.y * 1.7 + t * 0.85));
          float b = sin(p2.y * 2.3 + cos(p2.x * 1.9 - t * 0.72));
          float c = sin((p1.x + p2.y) * 1.6 - t * 0.65);
          float v = abs(a + b + c * 0.6);
          return pow(clamp(1.0 - v * 0.52, 0.0, 1.0), 3.2);
        }`).replace("#include <dithering_fragment>",`
        float faceSign = gl_FrontFacing ? 1.0 : -1.0;
        vec3 N = normalize(vBotwWorldNormal) * faceSign;
        vec3 V = normalize(cameraPosition - vBotwWorldPos);
        vec3 L = normalize(uSunDir);

        // 1. Cool anime shadow tinting (prevents dull grey shadows, gives lush BotW cerulean shadow fill!)
        float ndl = dot(N, L);
        float shadowBand = 1.0 - smoothstep(-0.15, 0.25, ndl);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * (uShadowTint * 1.45) + uShadowTint * 0.14, shadowBand * 0.42);

        // 2. Crisp BotW Anime Rim Light (modulated by sun/top hemisphere for iconic sunlit edges!)
        float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), uRimPower);
        float sunRimMask = smoothstep(-0.25, 0.65, dot(N, normalize(L + vec3(0.0, 0.65, 0.0))));
        float rimBand = smoothstep(0.28, 0.68, fresnel) * sunRimMask;
        vec3 rimTint = mix(vec3(1.0, 0.96, 0.85), uRimColor, clamp(-vBotwWorldPos.y * 0.15 + 0.35, 0.0, 1.0));
        gl_FragColor.rgb += rimTint * rimBand * uRimStrength * 0.72;

        // 3. Animated World-Space Underwater Caustics (only below water surface y < 0.2!)
        if (vBotwWorldPos.y < 0.3 && uCausticsScale > 0.01) {
          float submerge = smoothstep(0.25, -0.5, vBotwWorldPos.y);
          float depthFade = exp(-max(0.0, -vBotwWorldPos.y) * 0.036);
          float upFace = smoothstep(0.05, 0.75, N.y);
          // Project along slanted sun direction onto horizontal caustic plane
          vec2 cUV = vBotwWorldPos.xz - L.xz * (vBotwWorldPos.y / max(L.y, 0.25));
          float c1 = botwCaustics(cUV, uTime);
          float c2 = botwCaustics(cUV * 1.45 + vec2(3.7, -2.1), uTime * 1.18);
          float caust = (c1 * 0.68 + c2 * 0.42) * submerge * depthFade * upFace * uCausticsIntensity * uCausticsScale;
          gl_FragColor.rgb += vec3(0.68, 0.98, 1.0) * caust * 0.58;
        }

        // 4. Stylized Dual-Regime Atmospheric Depth Fog (smoothly blended across the live wave surface!)
        float dist = length(cameraPosition - vBotwWorldPos);
        float uwMix = clamp(uCameraUnderWater, 0.0, 1.0);
        float skyFogFactor = 1.0 - exp(-pow(dist * 0.0042, 1.55));
        vec3 aboveFogged = mix(gl_FragColor.rgb, uSkyFogColor, clamp(skyFogFactor, 0.0, 0.85));

        float depthRatio = clamp((-vBotwWorldPos.y - 2.0) / 36.0, 0.0, 1.0);
        vec3 uwFog = mix(uUnderwaterFogColor, uDeepFogColor, depthRatio);
        // Subtle sunlit cyan scatter toward sun direction
        float sunScatter = pow(max(dot(-V, L), 0.0), 4.0) * 0.35 * exp(-max(0.0, -cameraPosition.y) * 0.05);
        uwFog += vec3(0.22, 0.56, 0.64) * sunScatter;
        float uwFogFactor = 1.0 - exp(-pow(dist * 0.0128, 1.48));
        vec3 underFogged = mix(gl_FragColor.rgb, uwFog, clamp(uwFogFactor, 0.0, 0.94));

        gl_FragColor.rgb = mix(aboveFogged, underFogged, uwMix);

        #include <dithering_fragment>`)},d}function Hd(o=.014,e="#152946"){const t=new pe(e),n=new Gp({color:t,side:$t,fog:!1});return n.customProgramCacheKey=()=>`botw_anime_outline_${o.toFixed(4)}_${t.getHexString()}`,n.onBeforeCompile=i=>{i.uniforms.uOutlineWidth={value:o},i.uniforms.uInkColor={value:t},i.uniforms.uUnderwaterFogColor=he.uUnderwaterFogColor,i.uniforms.uDeepFogColor=he.uDeepFogColor,i.uniforms.uSkyFogColor=he.uSkyFogColor,i.uniforms.uCameraUnderWater=he.uCameraUnderWater,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        uniform float uOutlineWidth;
        varying vec3 vOutlineWorldPos;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
        // Both transformed and objectNormal are now in identical post-skinning local space!
        transformed += normalize(objectNormal) * uOutlineWidth;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 olWp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          olWp = instanceMatrix * olWp;
        #endif
        vOutlineWorldPos = (modelMatrix * olWp).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uInkColor;
        uniform vec3 uUnderwaterFogColor;
        uniform vec3 uDeepFogColor;
        uniform vec3 uSkyFogColor;
        uniform float uCameraUnderWater;
        varying vec3 vOutlineWorldPos;`).replace("#include <opaque_fragment>",`
        vec3 inkRgb = uInkColor;
        float dist = length(cameraPosition - vOutlineWorldPos);
        float uwMix = clamp(uCameraUnderWater, 0.0, 1.0);
        float skyFog = 1.0 - exp(-pow(dist * 0.0046, 1.55));
        vec3 aboveInk = mix(inkRgb, uSkyFogColor, clamp(skyFog, 0.0, 0.88));
        float depthRatio = clamp((-vOutlineWorldPos.y - 2.0) / 36.0, 0.0, 1.0);
        vec3 uwFog = mix(uUnderwaterFogColor, uDeepFogColor, depthRatio);
        float uwFogF = 1.0 - exp(-pow(dist * 0.0138, 1.48));
        vec3 underInk = mix(inkRgb, uwFog, clamp(uwFogF, 0.0, 0.96));
        inkRgb = mix(aboveInk, underInk, uwMix);
        gl_FragColor = vec4(inkRgb, 1.0);`)},n}function Sn(o,e={}){const{outlineThickness:t=.014,inkColor:n="#142a4a",rimStrength:i=.62,causticsScale:s=.72,tintColor:a,castShadow:r=!0,receiveShadow:l=!0}=e,c=[];if(o.traverse(h=>{if(h.isMesh){const u=h;u.castShadow=r,u.receiveShadow=l,u.frustumCulled=!1;const d=u.material;if(Array.isArray(d))u.material=d.map(f=>ko(f,{rimStrength:i,causticsScale:s,tintColor:a}));else{const f=d.name||"",p=f.includes("rune")||f.includes("glow")||f.includes("flame")||f.includes("chochin"),v=p||f.includes("eye")||f.includes("nose")||f.includes("whisker")||f.includes("gold"),m=f.includes("frond")||f.includes("blossom");u.material=ko(d,{rimStrength:v?.24:m?.2:i,causticsScale:v?.08:s,isEye:v,windSwayAmp:m?.24:0,emissiveBoost:p?1.85:void 0,tintColor:v?void 0:a}),t>0&&!f.includes("eye")&&!f.includes("whisker")&&!f.includes("nose")&&!f.includes("sucker")&&!p&&!m&&u.parent&&c.push({mesh:u,parent:u.parent})}}}),t>0&&c.length>0){const h=Hd(t,n);for(const{mesh:u,parent:d}of c){let f;if(u.isSkinnedMesh){const p=u,v=new vc(p.geometry,h);v.bind(p.skeleton,p.bindMatrix),v.frustumCulled=!1,f=v}else f=new We(u.geometry,h);f.name=`${u.name}_outline`,f.position.copy(u.position),f.rotation.copy(u.rotation),f.scale.copy(u.scale),f.castShadow=!1,f.receiveShadow=!1,d.add(f)}}}const At=-28,Ct=26,oi=Math.atan2(0-At,12-Ct),Gi=-4.6,ua=1.23,$y=At+Math.sin(oi)*Gi,Zy=Ct+Math.cos(oi)*Gi;function Br(o,e,t){const n=Math.max(0,Math.min(1,(t-o)/(e-o)));return n*n*(3-2*n)}function Vl(o,e,t){const n=Math.max(0,Math.min(1,.5+.5*(e-o)/t));return e*(1-n)+o*n-t*n*(1-n)}function Ni(o,e,t){return-Vl(-o,-e,t)}function Yt(o,e,t){const n=Math.hypot((o+1)/23.5,(t+1.5)/23),i=-28+42*Math.exp(-n*n*.84),s=Math.hypot((o-10.5)/15.5,(t-1)/15.5),a=-28+38.5*Math.exp(-s*s*.98),r=Math.hypot((o+11)/15,(t-2)/15),l=-28+36.5*Math.exp(-r*r*1.02),c=Math.hypot(o/16.5,(t-10.5)/12.5),h=-28+36.2*Math.exp(-c*c*1.05),u=Ni(Ni(i,a,3.6),Ni(l,h,3.6),4),d=1-.72*Br(0,3.5,e),f=(1.05*Math.sin(o*.24+t*.19)*Math.cos(t*.27-e*.14)+.58*Math.sin(o*.52-e*.36+t*.44)+.36*Math.cos(e*.85+o*.22))*d;let p=(e-(u+f*.82))*.72;const v=Math.hypot(o,t)-26;p=Ni(p,v,2.5),p=Ni(p,-27.5-e,1.5);const m=-.9,g=-.8,_=9.7+.72*Math.sin(Math.atan2(o,t)*3+.6),M=9.2,x=e>=m?6.85:7.45,S=.52*Math.sin(o*.48+e*.42)*Math.cos(t*.52-e*.35)+.25*Math.sin(o*1.05-t*.95+e*.75),w=(Math.sqrt((o/_)**2+((e-m)/x)**2+((t-g)/M)**2)-1)*8+S,T=Math.max(0,Math.min(1,(t-5)/18.5)),A=1*Math.sin(T*Math.PI),y=4.35*(1+.28*Br(.55,1,T)),C=-5.25,I=3.15*(1+.12*Br(.65,1,T)),L=(Math.hypot((o-A)/y,(e-C)/I)-1)*3.4,O=Math.max(4.5-t,t-27.5),z=Math.max(L,O)+S*.6,k=Vl(w,z,2.2),N=Ni(p,-k,1.4),F=1+.08*Math.max(0,Math.min(9,1.24-e)),H=o/(4.1*F),W=(t+5.4)/(3.15*F),j=Math.max(W,0),ee=(Math.hypot(H,j)-1)*3.5+.32*Math.sin(o*.8+t*.7),J=Math.exp(-((o/1.9)**2+((t+4.6)/1.7)**2)),G=e-(1.24+(1-J)*.24*Math.sin(o*.9-t*.8));let ne=Ni(ee,G,.55);return ne=Math.max(ne,-10.8-t),Vl(N,ne,.9)}class Jy{group=new Et;center=new E(At,0,Ct);sparkWorldPos=new E($y,ua+.22,Zy);sparkForward=new E(Math.sin(oi),0,Math.cos(oi)).normalize();interactRadius=8.4;cosYaw=Math.cos(oi);sinYaw=Math.sin(oi);ledMat=null;caveIslandMat=null;sparkShowcaseLight;sparkLight;cavernWarmFill;crystalAmbientLight;entranceGlowLight;tunnelGuideLight;activity="idle";constructor(){this.group.position.set(At,0,Ct),this.group.rotation.y=oi,this.cavernWarmFill=new Bn("#ffebd0",2.4,24,1.35),this.cavernWarmFill.position.set(0,4.4,-1.6),this.group.add(this.cavernWarmFill),this.sparkShowcaseLight=new Bn("#fff3dc",2.5,12,1.35),this.sparkShowcaseLight.position.set(.45,ua+1.15,Gi+1.45),this.group.add(this.sparkShowcaseLight),this.crystalAmbientLight=new Bn("#4ef0ce",1.85,22,1.35),this.crystalAmbientLight.position.set(0,1.5,3.2),this.group.add(this.crystalAmbientLight),this.sparkLight=new Bn("#88ff40",.28,3.2,1.8),this.sparkLight.position.set(.38,ua+.22,Gi+.62),this.group.add(this.sparkLight),this.entranceGlowLight=new Bn("#3ef5cf",2.8,28,1.25),this.entranceGlowLight.position.set(.4,-5,19.2),this.group.add(this.entranceGlowLight),this.tunnelGuideLight=new Bn("#4ef2d8",2,20,1.35),this.tunnelGuideLight.position.set(.9,-4.8,11.2),this.group.add(this.tunnelGuideLight)}createCaveIslandMaterial(){return new ht({uniforms:{uTime:he.uTime,uSunDir:he.uSunDir,uUnderwaterFogColor:he.uUnderwaterFogColor,uDeepFogColor:he.uDeepFogColor,uSkyFogColor:he.uSkyFogColor,uCameraUnderWater:he.uCameraUnderWater,uCausticsIntensity:he.uCausticsIntensity,uSparkLightIntensity:{value:.95},uCrystalGlowIntensity:{value:1}},vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec3 vLocalPos;
        varying vec3 vLocalNormal;
        void main() {
          vLocalPos = position;
          vLocalNormal = normalize(normal);
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uUnderwaterFogColor;
        uniform vec3 uDeepFogColor;
        uniform vec3 uSkyFogColor;
        uniform float uCameraUnderWater;
        uniform float uCausticsIntensity;
        uniform float uSparkLightIntensity;
        uniform float uCrystalGlowIntensity;

        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec3 vLocalPos;
        varying vec3 vLocalNormal;

        float caustics(vec2 p, float t) {
          vec2 p1 = p * 0.34 + vec2(t * 0.13, t * 0.08);
          vec2 p2 = p * 0.44 - vec2(t * 0.10, -t * 0.12);
          float a = sin(p1.x * 2.1 + sin(p1.y * 1.7 + t * 0.85));
          float b = sin(p2.y * 2.3 + cos(p2.x * 1.9 - t * 0.72));
          float c = sin((p1.x + p2.y) * 1.5 - t * 0.6);
          return pow(clamp(1.0 - abs(a + b + c * 0.55) * 0.52, 0.0, 1.0), 3.0);
        }

        // Fast crisp 3D procedural value noise & FBM for triplanar cave rock texture (zero UV stretching!)
        float hash31(vec3 p) {
          p = fract(p * 0.1031);
          p += dot(p, p.yzx + 33.33);
          return fract((p.x + p.y) * p.z);
        }

        float noise3(vec3 p) {
          vec3 i = floor(p);
          vec3 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
          float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
          float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
          float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
          float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
          float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
          float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
          float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
          float nx00 = mix(n000, n100, f.x);
          float nx10 = mix(n010, n110, f.x);
          float nx01 = mix(n001, n101, f.x);
          float nx11 = mix(n011, n111, f.x);
          return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
        }

        float fbm3(vec3 p) {
          float v = 0.0;
          float a = 0.52;
          for (int k = 0; k < 4; k++) {
            v += a * noise3(p);
            p = p * 2.07 + vec3(17.1, 31.7, 11.3);
            a *= 0.50;
          }
          return v;
        }

        // Crisp 3D cellular rock fracture pattern (returns crack intensity 0..1 along stone facets!)
        float rockFracture(vec3 p) {
          vec3 n = floor(p);
          vec3 f = fract(p);
          float d1 = 8.0;
          float d2 = 8.0;
          for (int k = -1; k <= 1; k++) {
            for (int j = -1; j <= 1; j++) {
              for (int i = -1; i <= 1; i++) {
                vec3 g = vec3(float(i), float(j), float(k));
                vec3 o = vec3(
                  hash31(n + g + vec3(1.1, 2.3, 3.7)),
                  hash31(n + g + vec3(5.3, 1.7, 9.1)),
                  hash31(n + g + vec3(8.7, 4.9, 2.1))
                );
                vec3 r = g + o * 0.82 - f;
                float d = dot(r, r);
                if (d < d1) {
                  d2 = d1;
                  d1 = d;
                } else if (d < d2) {
                  d2 = d;
                }
              }
            }
          }
          return 1.0 - smoothstep(0.02, 0.14, sqrt(d2) - sqrt(d1));
        }

        // Combined 3D cave stone height field (strata + chiseled FBM + cracks) for bump normals & color!
        float caveRockHeight(vec3 p) {
          float nCoarse = fbm3(p * 0.42);
          float nFine = noise3(p * 2.45);
          float strata = sin(p.y * 3.1 + nCoarse * 4.8) * 0.5 + 0.5;
          float stepStrata = smoothstep(0.28, 0.72, strata);
          float crack = rockFracture(p * 0.48 + vec3(nCoarse * 0.45));
          return stepStrata * 0.42 + nCoarse * 0.44 + nFine * 0.18 - crack * 0.36;
        }

        vec3 evalCavePointLight(vec3 p, vec3 n, vec3 lp, vec3 col, float intensity, float radius) {
          vec3 toL = lp - p;
          float d = length(toL);
          float att = clamp(1.0 - d / radius, 0.0, 1.0);
          att = att * att;
          float ndl = max(dot(n, toL / max(d, 0.001)), 0.0);
          // Crisp painterly 2-band BotW cel response inside the cavern!
          float celL = smoothstep(0.08, 0.28, ndl) * 0.55 + smoothstep(0.55, 0.78, ndl) * 0.25 + 0.20;
          return col * intensity * att * celL;
        }

        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 LN = normalize(vLocalNormal);
          vec3 L = normalize(uSunDir);
          float h = vWorldPos.y;
          float slope = 1.0 - clamp(N.y, 0.0, 1.0);
          float grain = sin(vWorldPos.x * 0.48) * cos(vWorldPos.z * 0.48) * 0.5 + 0.5;
          float fineGrain = sin(vWorldPos.x * 1.9 + vWorldPos.z * 1.4) * 0.5 + 0.5;

          // Smooth interior cavern + submerged tunnel mask (0 on exterior sunlit island, 1 inside grotto & tunnel!)
          float cavernDist = length(vec3(vLocalPos.x / 10.6, (vLocalPos.y + 0.9) / 7.8, (vLocalPos.z + 0.8) / 10.2));
          float inCavern = 1.0 - smoothstep(0.96, 1.26, cavernDist);
          float tunDist = length(vec2((vLocalPos.x - 0.65) / 5.4, (vLocalPos.y + 5.25) / 3.9));
          float inTunnel = (1.0 - smoothstep(0.84, 1.28, tunDist))
            * smoothstep(3.2, 6.8, vLocalPos.z)
            * smoothstep(-0.2, -1.9, vLocalPos.y);
          float interiorMask = clamp(max(inCavern, inTunnel), 0.0, 1.0);

          // === 1. EXTERIOR ARCHIPELAGO ISLAND SHADING (100% matched to environment.ts — ZERO dark/purple grass spots!) ===
          float isLand = smoothstep(-0.25, 0.35, h);
          float depth = max(0.0, -h);
          float rip = sin(vWorldPos.x * 1.35 + vWorldPos.z * 0.85 + sin(vWorldPos.z * 0.35) * 2.5);
          vec3 Nuw = normalize(N + vec3(rip * 0.075, 0.0, rip * 0.055));

          vec3 shallowSand = vec3(0.76, 0.68, 0.47);
          vec3 midSand     = vec3(0.30, 0.55, 0.56);
          vec3 deepSand    = vec3(0.11, 0.25, 0.42);
          vec3 abyssFloor  = vec3(0.06, 0.12, 0.27);
          vec3 reefRock    = vec3(0.24, 0.38, 0.48);
          vec3 reefMoss    = vec3(0.22, 0.52, 0.43);
          vec3 trenchCliff = vec3(0.10, 0.17, 0.32);

          vec3 sandCol = mix(shallowSand, midSand, smoothstep(4.5, 14.0, depth));
          sandCol = mix(sandCol, deepSand, smoothstep(13.0, 23.0, depth));
          sandCol = mix(sandCol, abyssFloor, smoothstep(22.0, 34.0, depth));
          sandCol += (rip * 0.028 + (grain - 0.5) * 0.036) * (1.0 - smoothstep(18.0, 30.0, depth) * 0.6);

          vec3 uwSlopeCol = mix(reefRock, reefMoss, smoothstep(0.16, 0.38, slope + grain * 0.15));
          uwSlopeCol = mix(uwSlopeCol, trenchCliff, smoothstep(16.0, 28.0, depth));
          vec3 uwAlbedo = mix(sandCol, uwSlopeCol, smoothstep(0.12, 0.34, slope));

          vec3 wetBeach   = vec3(0.66, 0.56, 0.38);
          vec3 dryBeach   = vec3(0.92, 0.84, 0.61);
          vec3 botwGrass1 = vec3(0.34, 0.69, 0.31);
          vec3 botwGrass2 = vec3(0.49, 0.78, 0.34);
          vec3 cliffWarm  = vec3(0.76, 0.69, 0.54);
          vec3 cliffShade = vec3(0.62, 0.56, 0.45);

          vec3 beachCol = mix(wetBeach, dryBeach, smoothstep(0.05, 0.95, h));
          vec3 grassCol = mix(botwGrass1, botwGrass2, clamp(grain * 0.7 + fineGrain * 0.3, 0.0, 1.0));
          vec3 landTop  = mix(beachCol, grassCol, smoothstep(1.35, 2.55, h + (grain - 0.5) * 0.25));
          float strata  = sin(h * 2.1 + grain * 2.2) * 0.5 + 0.5;
          vec3 rockCol  = mix(cliffShade, cliffWarm, strata);
          // Only reveal cliff sandstone on genuinely near-vertical cliffs (>60 deg), NEVER blotting grassy slopes!
          float rockMask = smoothstep(0.62, 0.84, slope) * smoothstep(1.85, 3.6, h);
          vec3 landAlbedo = mix(landTop, rockCol, rockMask);

          vec3 extAlbedo = mix(uwAlbedo, landAlbedo, isLand);
          vec3 Nuse = normalize(mix(Nuw, N, isLand));
          float ndl = dot(Nuse, L) * 0.5 + 0.5;
          float cel = smoothstep(0.32, 0.42, ndl) * 0.38 + smoothstep(0.68, 0.78, ndl) * 0.16 + 0.44;
          vec3 extCol = extAlbedo * cel;

          // Keep exterior shaded grass fresh green-teal (never purple/greyish!)
          vec3 shadowMult = mix(vec3(0.70, 0.88, 1.16), vec3(0.84, 0.91, 1.02), isLand);
          extCol = mix(extCol * shadowMult, extCol, smoothstep(0.32, 0.58, ndl));

          if (h < 0.25) {
            float submerge = smoothstep(0.20, -0.35, h);
            vec2 cUV = vWorldPos.xz - L.xz * (h / max(L.y, 0.25));
            float c1 = caustics(cUV, uTime);
            float c2 = caustics(cUV * 1.48 + vec2(4.2, -1.9), uTime * 1.16);
            float depthFade = exp(-depth * 0.055);
            float cVal = (c1 * 0.70 + c2 * 0.42) * submerge * depthFade * smoothstep(0.2, 0.85, Nuse.y) * uCausticsIntensity;
            extCol += vec3(0.46, 0.90, 0.96) * cVal * 0.54;
          }

          if (h > -0.1 && h < 0.85) {
            float wetBand = (1.0 - smoothstep(0.05, 0.85, h)) * smoothstep(-0.1, 0.05, h);
            vec3 V = normalize(cameraPosition - vWorldPos);
            vec3 H = normalize(L + V);
            float wetSpec = pow(max(dot(N, H), 0.0), 36.0) * wetBand * 0.32;
            extCol += vec3(1.0, 0.97, 0.88) * wetSpec;
          }

          // === 2. CRISP PAINTERLY 3D TRIPLANAR GROTTO ROCK SHADING (evaluated only inside cave/tunnel!) ===
          vec3 intCol = extCol;
          if (interiorMask > 0.005) {
            vec3 rp = vLocalPos;
            float nMacro = fbm3(rp * 0.36);
            float nDetail = noise3(rp * 2.8 + vec3(nMacro * 1.5));
            float crack = rockFracture(rp * 0.48 + vec3(nMacro * 0.45));
            float strataL = smoothstep(0.24, 0.76, sin(rp.y * 3.1 + nMacro * 4.8) * 0.5 + 0.5);

            // Analytical 3D bump gradient -> crisp chiseled rock ridges & crevices!
            float beps = 0.085;
            float h0 = caveRockHeight(rp);
            vec3 bumpGrad = vec3(
              caveRockHeight(rp + vec3(beps, 0.0, 0.0)) - h0,
              caveRockHeight(rp + vec3(0.0, beps, 0.0)) - h0,
              caveRockHeight(rp + vec3(0.0, 0.0, beps)) - h0
            ) / beps;
            vec3 LN_bump = normalize(LN - bumpGrad * 0.34);

            // Rich coastal volcanic grotto stone palette (deep basalt cracks, warm mineral strata, mossy wet rim!)
            vec3 creviceDark = vec3(0.11, 0.14, 0.19);
            vec3 basaltSlate = vec3(0.24, 0.28, 0.34);
            vec3 warmOchre   = vec3(0.46, 0.41, 0.33);
            vec3 shelfStone  = vec3(0.56, 0.50, 0.40);
            vec3 wetMoss     = vec3(0.16, 0.36, 0.28);

            vec3 caveAlbedo = mix(basaltSlate, warmOchre, strataL * 0.62 + nMacro * 0.38);
            caveAlbedo += (nDetail - 0.5) * 0.11;

            // Natural warm carved sandstone character on the dry rock shelf holding the DGX Spark
            float dryShelfMask = smoothstep(-0.1, 0.95, rp.y) * smoothstep(0.32, 0.82, LN.y);
            caveAlbedo = mix(caveAlbedo, shelfStone, dryShelfMask * 0.58);

            // Lush damp coastal grotto moss ribbon right along the calm cave pool waterline!
            float mossBand = smoothstep(-0.35, 0.15, rp.y) * smoothstep(1.05, 0.25, rp.y) * smoothstep(0.18, 0.65, nMacro);
            caveAlbedo = mix(caveAlbedo, wetMoss, mossBand * 0.65);

            // Crisp crevice ambient occlusion inside fractured rock cracks!
            caveAlbedo = mix(caveAlbedo, creviceDark, crack * 0.68);

            // Rich atmospheric cavern lighting (deep cozy indigo shadow floor + warm golden key + emerald crystal glow!)
            vec3 caveLight = vec3(0.12, 0.17, 0.24);
            caveLight += evalCavePointLight(rp, LN_bump, vec3(0.0, 4.4, -1.6), vec3(1.0, 0.90, 0.72), 1.05, 22.0);
            caveLight += evalCavePointLight(rp, LN_bump, vec3(0.45, 2.38, -3.15), vec3(1.0, 0.94, 0.82), 0.95, 11.0);
            caveLight += evalCavePointLight(rp, LN_bump, vec3(0.0, 1.5,  3.2), vec3(0.28, 0.94, 0.82), 0.78 * uCrystalGlowIntensity, 21.0);
            caveLight += evalCavePointLight(rp, LN_bump, vec3(0.38, 1.45, -3.98), vec3(0.55, 1.0, 0.25), 0.24 * uSparkLightIntensity, 3.8);
            caveLight += evalCavePointLight(rp, LN_bump, vec3(0.4, -5.0, 19.2), vec3(0.24, 0.96, 0.82), 1.05 * uCrystalGlowIntensity, 22.0);
            caveLight += evalCavePointLight(rp, LN_bump, vec3(0.9, -4.8, 11.2), vec3(0.28, 0.95, 0.85), 0.85 * uCrystalGlowIntensity, 18.0);

            intCol = caveAlbedo * caveLight;

            // Subtle turquoise water-reflected caustics dancing inside the underwater tunnel & lower wet cave walls!
            if (h < 0.65) {
              float submerge = smoothstep(0.65, -0.35, h);
              float c1 = caustics(vWorldPos.xz * 0.95 + vec2(rp.y * 0.25), uTime);
              intCol += vec3(0.30, 0.88, 0.92) * c1 * submerge * 0.28 * uCausticsIntensity;
            }
          }

          vec3 col = mix(extCol, intCol, interiorMask);

          // === 3. UNIFIED DUAL-REGIME SKY & UNDERWATER FOG (suppress sky wash inside dark air pocket!) ===
          float dist = length(cameraPosition - vWorldPos);
          float uwMix = clamp(uCameraUnderWater, 0.0, 1.0);
          vec3 aboveCol = col;
          if (h >= -0.05) {
            float f = (1.0 - exp(-pow(dist * 0.0030, 1.55))) * (1.0 - interiorMask * 0.94);
            aboveCol = mix(col, uSkyFogColor, clamp(f, 0.0, 0.88));
          } else {
            float f = 1.0 - exp(-pow(dist * 0.0095, 1.35));
            aboveCol = mix(col, vec3(0.05, 0.36, 0.58), clamp(f, 0.0, 0.96));
          }
          float dRatio = clamp((depth - 4.0) / 30.0, 0.0, 1.0);
          vec3 uwFog = mix(uUnderwaterFogColor, uDeepFogColor, dRatio);
          float uwF = 1.0 - exp(-pow(dist * 0.0138, 1.48));
          vec3 underCol = mix(col, uwFog, clamp(uwF, 0.0, 1.0));
          col = mix(aboveCol, underCol, uwMix);

          gl_FragColor = vec4(col, 1.0);
        }
      `})}findExteriorSurfaceY(e,t){for(let n=16;n>=1;n-=.08)if(Yt(e,n,t)<=0)return n;return 8}async load(e){const[t,n,i,s,a,r]=await Promise.all([e.loadAsync("models/spark_cave.glb"),e.loadAsync("models/dgx_spark.glb"),e.loadAsync("models/palm_tree_a.glb"),e.loadAsync("models/palm_tree_b.glb"),e.loadAsync("models/sakura_tree.glb"),e.loadAsync("models/stone_lantern.glb")]),l=t.scene;Sn(l,{outlineThickness:0,rimStrength:.32,causticsScale:.52,castShadow:!1,receiveShadow:!0}),this.caveIslandMat=this.createCaveIslandMaterial(),l.traverse(u=>{if(u.isMesh){const d=u,f=d.material;f&&f.name==="cave_basalt"&&(d.material=this.caveIslandMat)}}),this.group.add(l);const c=(u,d,f,p,v,m,g)=>{const _=u.clone(!0);Sn(_,{outlineThickness:g,rimStrength:.58,causticsScale:0});const M=this.findExteriorSurfaceY(d,f)+m;_.position.set(d,M,f),_.rotation.y=p,_.scale.setScalar(v),this.group.add(_)};c(a.scene,-1.5,-2,.8,1.12,-.35,.022),c(i.scene,8.5,.5,-.9,1.06,-.35,.02),c(s.scene,-9,2.5,2.2,1.04,-.35,.02),c(i.scene,-3,8.5,.4,.96,-.35,.02),c(r.scene,3.5,4,-.5,.96,-.12,.015);const h=n.scene;Sn(h,{outlineThickness:.006,inkColor:"#4a3a1e",rimStrength:.65,causticsScale:0,castShadow:!0,receiveShadow:!0}),h.position.set(0,ua,Gi),h.traverse(u=>{if(u.isMesh){const d=u.material;d&&d.name==="dgx_led"?this.ledMat=d:d&&(d.name==="dgx_champagne_gold"||d.name==="dgx_front_foam")&&(d.emissive=new pe("#443416"),d.emissiveIntensity=.24)}}),this.group.add(h)}setActivity(e){this.activity=e}update(e){let t;this.activity==="thinking"?(t=.5+.5*Math.sin(e*9.5),this.sparkLight.intensity=.35+t*.4):this.activity==="speaking"?(t=.5+.35*Math.sin(e*13)+.15*Math.cos(e*21),this.sparkLight.intensity=.38+t*.32):(t=.5+.5*Math.sin(e*2.2),this.sparkLight.intensity=.18+t*.16),this.ledMat&&"emissiveIntensity"in this.ledMat&&(this.ledMat.emissiveIntensity=.85+t*(this.activity==="idle"?.45:1.15));const n=.92+Math.sin(e*1.8)*.16;this.entranceGlowLight.intensity=2.4*n,this.crystalAmbientLight.intensity=1.85*n,this.caveIslandMat&&(this.caveIslandMat.uniforms.uSparkLightIntensity.value=this.sparkLight.intensity,this.caveIslandMat.uniforms.uCrystalGlowIntensity.value=n)}worldToLocal(e,t){const n=e-At,i=t-Ct;return{lx:n*this.cosYaw-i*this.sinYaw,lz:n*this.sinYaw+i*this.cosYaw}}localToWorld(e,t){return{x:At+e*this.cosYaw+t*this.sinYaw,z:Ct-e*this.sinYaw+t*this.cosYaw}}isInsideCave(e){const{lx:t,lz:n}=this.worldToLocal(e.x,e.z);return Math.hypot(t,n+.6)<11.2&&e.y>-9.5&&e.y<7.5}isInteractableFrom(e){return this.isInsideCave(e)?e.distanceTo(this.sparkWorldPos)<=this.interactRadius:!1}computeChatPose(){const e=this.localToWorld(-1.05,.05),t=new E(e.x,-.04,e.z),n=this.sparkWorldPos.x-t.x,i=this.sparkWorldPos.z-t.z,s=Math.atan2(n,i),a=this.localToWorld(2.05,4.15),r=new E(a.x,1.85,a.z),l=this.localToWorld(-.72,-1.95),c=new E(l.x,-.18,l.z);return{yukiAnchorPos:t,yukiTargetYaw:s,camPos:r,camTarget:c}}resolveYukiCollision(e,t){const n=e.x-At,i=e.z-Ct;if(n*n+i*i>28.5*28.5||e.y>16.5||e.y<-30)return;let{lx:s,lz:a}=this.worldToLocal(e.x,e.z),r=e.y;const l=.92;let c=!1;for(let f=0;f<2;f++){const p=Yt(s,r,a);if(p>=l)break;const v=.18,m=Yt(s+v,r,a)-Yt(s-v,r,a),g=Yt(s,r+v,a)-Yt(s,r-v,a),_=Yt(s,r,a+v)-Yt(s,r,a-v),M=Math.hypot(m,g,_);if(M<1e-5)break;const x=m/M,S=g/M,w=_/M,T=l-p;s+=x*T,r+=S*T,a+=w*T,c=!0;const A=x*this.cosYaw+w*this.sinYaw,b=-x*this.sinYaw+w*this.cosYaw,y=t.x*A+t.y*S+t.z*b;y<0&&(t.x-=A*y*1.05,t.y-=S*y*1.05,t.z-=b*y*1.05)}const h=s,u=a-Gi,d=Math.hypot(h,u);if(d<1.35&&d>1e-4&&r>.7&&r<2.6){const f=1.35/d;s=h*f,a=Gi+u*f,c=!0}if(c){const f=this.localToWorld(s,a);e.x=f.x,e.y=r,e.z=f.z}}resolveNpcCollision(e){const t=e.x-At,n=e.z-Ct,i=Math.hypot(t,n),s=26.8;i<s&&i>1e-4&&(e.x=At+t/i*s,e.z=Ct+n/i*s)}clampCamera(e,t){const n=e.x-At,i=e.z-Ct,s=t.x-At,a=t.z-Ct;if(n*n+i*i>1296&&s*s+a*a>900)return;const r=this.worldToLocal(e.x,e.z),l=e.y+.55,c=this.worldToLocal(t.x,t.z),h=t.y,u=.62,d=10;let f=1;for(let _=1;_<=d;_++){const M=_/d,x=r.lx+(c.lx-r.lx)*M,S=l+(h-l)*M,w=r.lz+(c.lz-r.lz)*M;if(Yt(x,S,w)<u){f=Math.max(.18,(_-1)/d);break}}let p=r.lx+(c.lx-r.lx)*f,v=l+(h-l)*f,m=r.lz+(c.lz-r.lz)*f;const g=Yt(p,v,m);if(g<u){const M=Yt(p+.16,v,m)-Yt(p-.16,v,m),x=Yt(p,v+.16,m)-Yt(p,v-.16,m),S=Yt(p,v,m+.16)-Yt(p,v,m-.16),w=Math.hypot(M,x,S);if(w>1e-5){const T=u-g;p+=M/w*T,v+=x/w*T,m+=S/w*T}}if(f<1||g<u){const _=this.localToWorld(p,m);t.x=_.x,t.y=v,t.z=_.z}}}const uu=[{dx:.83205,dz:.5547,k:.105,amp:.255,steepness:.16,speed:1.12,phase:0},{dx:-.56218,dz:.82702,k:.148,amp:.175,steepness:.14,speed:1.34,phase:1.7},{dx:.76822,dz:-.64018,k:.245,amp:.095,steepness:.12,speed:1.78,phase:3.9},{dx:-.91616,dz:-.40082,k:.41,amp:.042,steepness:.1,speed:2.38,phase:5.1}];function Ja(o,e,t){const n=Math.hypot(o-At,e-Ct),i=Math.max(0,Math.min(1,(n-10)/7)),s=.16+.84*(i*i*(3-2*i));let a=o,r=e;for(let c=0;c<3;c++){let h=0,u=0;for(let d=0;d<4;d++){const f=uu[d],p=f.k*(f.dx*a+f.dz*r)+f.speed*t+f.phase,v=f.steepness*s/f.k,m=Math.cos(p)*v;h+=f.dx*m,u+=f.dz*m}a=o-h,r=e-u}let l=0;for(let c=0;c<4;c++){const h=uu[c],u=h.k*(h.dx*a+h.dz*r)+h.speed*t+h.phase;l+=Math.sin(u)*h.amp*s}return l}class Qy{mesh;material;constructor(){const e=new En(2,2,248,248);e.rotateX(-Math.PI/2);const t=e.attributes.position;for(let n=0;n<t.count;n++){const i=t.getX(n),s=t.getZ(n),a=Math.sign(i)*(Math.abs(i)*150+Math.abs(i)*i*i*260),r=Math.sign(s)*(Math.abs(s)*150+Math.abs(s)*s*s*260);t.setXYZ(n,a,0,r)}t.needsUpdate=!0,e.computeBoundingSphere(),this.material=new ht({transparent:!0,depthWrite:!1,side:Vt,uniforms:{uTime:he.uTime,uSunDir:he.uSunDir,uSkyFogColor:he.uSkyFogColor,uUnderwaterFogColor:he.uUnderwaterFogColor,uDeepFogColor:he.uDeepFogColor,uHeightMap:he.uHeightMap,uWorldSize:he.uWorldSize,uPlayerPos:{value:new E},uCaveCenter:{value:new Le(At,Ct)}},vertexShader:`
        uniform float uTime;
        uniform vec2 uCaveCenter;

        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vWaveCrest;
        varying float vCrestPinch;
        varying float vCaveCalm;

        void addGerstnerWave(
          vec2 p0,
          vec2 dir,
          float k,
          float amp,
          float steepness,
          float speed,
          float phase,
          float weight,
          inout vec3 disp,
          inout vec3 tangent,
          inout vec3 binormal,
          inout float pinch
        ) {
          float a = amp * weight;
          float s = steepness * weight;
          float qa = s / k;
          float theta = k * dot(dir, p0) + speed * uTime + phase;
          float sn = sin(theta);
          float cs = cos(theta);

          // Horizontal crest-pinching & vertical swell displacement
          disp.x += dir.x * qa * cs;
          disp.z += dir.y * qa * cs;
          disp.y += a * sn;

          // Exact analytical partial derivatives dP/dx0 and dP/dz0
          float ka = k * a;
          tangent.x -= dir.x * dir.x * s * sn;
          tangent.y += dir.x * ka * cs;
          tangent.z -= dir.x * dir.y * s * sn;

          binormal.x -= dir.x * dir.y * s * sn;
          binormal.y += dir.y * ka * cs;
          binormal.z -= dir.y * dir.y * s * sn;

          // Horizontal convergence at sharp wave crests
          pinch += s * sn;
        }

        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vec2 p0 = wp.xz;

          // Gently attenuate shorter vertex waves far beyond the playable sanctuary (r > 185m)
          // AND shelter waves smoothly inside the enclosed Secret Spark Cave pool!
          float rad = length(p0);
          float caveCalm = 1.0 - smoothstep(10.0, 17.0, length(p0 - uCaveCenter));
          float caveScale = mix(1.0, 0.16, caveCalm);
          float shortFade = (1.0 - smoothstep(185.0, 345.0, rad)) * caveScale;
          float longFade = (1.0 - smoothstep(320.0, 405.0, rad) * 0.45) * caveScale;

          vec3 disp = vec3(0.0);
          vec3 tangent = vec3(1.0, 0.0, 0.0);
          vec3 binormal = vec3(0.0, 0.0, 1.0);
          float pinch = 0.0;

          addGerstnerWave(p0, vec2( 0.83205,  0.55470), 0.105, 0.255, 0.16, 1.12, 0.0, longFade,  disp, tangent, binormal, pinch);
          addGerstnerWave(p0, vec2(-0.56218,  0.82702), 0.148, 0.175, 0.14, 1.34, 1.7, longFade,  disp, tangent, binormal, pinch);
          addGerstnerWave(p0, vec2( 0.76822, -0.64018), 0.245, 0.095, 0.12, 1.78, 3.9, shortFade, disp, tangent, binormal, pinch);
          addGerstnerWave(p0, vec2(-0.91616, -0.40082), 0.410, 0.042, 0.10, 2.38, 5.1, shortFade, disp, tangent, binormal, pinch);

          wp.xyz += disp;
          vWorldPos = wp.xyz;
          vNormal = normalize(cross(binormal, tangent));
          vWaveCrest = disp.y;
          vCrestPinch = pinch;
          vCaveCalm = caveCalm;

          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSkyFogColor;
        uniform vec3 uUnderwaterFogColor;
        uniform vec3 uDeepFogColor;
        uniform sampler2D uHeightMap;
        uniform float uWorldSize;
        uniform vec3 uPlayerPos;

        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vWaveCrest;
        varying float vCrestPinch;
        varying float vCaveCalm;

        // Fast deterministic 2D hash for crisp Voronoi & gradient noise
        vec2 hash22(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.xx + p3.yz) * p3.zy);
        }

        // Smooth dual-scrolling multi-octave wavelet height field for glistening light facets
        float waveletLayer(vec2 p, float t) {
          // Octave 1: medium crossing wavelets
          vec2 q1 = p * 0.62 + vec2(t * 0.55, t * 0.37);
          vec2 q2 = mat2(0.80, -0.60, 0.60, 0.80) * p * 0.88 - vec2(t * 0.48, -t * 0.52);
          float h = sin(q1.x + cos(q1.y * 0.85 + t * 0.42)) * 0.50;
          h += cos(q2.y + sin(q2.x * 0.92 - t * 0.38)) * 0.38;

          // Octave 2: crisp counter-scrolling facets
          vec2 q3 = mat2(0.54, 0.84, -0.84, 0.54) * p * 1.55 + vec2(-t * 0.82, t * 0.64);
          vec2 q4 = mat2(-0.72, 0.69, -0.69, -0.72) * p * 2.15 + vec2(t * 0.94, t * 0.71);
          h += sin(q3.x + q3.y * 0.65) * 0.21;
          h += cos(q4.x - q4.y * 0.75 + sin(q3.y) * 0.5) * 0.14;

          // Octave 3: fine capillary shimmer facets
          vec2 q5 = mat2(0.92, -0.39, 0.39, 0.92) * p * 3.45 - vec2(t * 1.35, -t * 1.10);
          h += sin(q5.x + cos(q5.y * 1.15)) * 0.075;
          return h;
        }

        // High-frequency opposing capillary facets for animated diamond sun glitter
        vec3 computeGlitterNormal(vec2 p, float t, vec3 baseN, float fade) {
          vec2 a = mat2(0.86, 0.51, -0.51, 0.86) * p * 2.65 + vec2(t * 1.55, t * 0.95);
          vec2 b = mat2(-0.64, 0.77, -0.77, -0.64) * p * 3.30 + vec2(t * 1.32, -t * 1.68);
          float gx = cos(a.x + sin(a.y * 0.9)) * 0.55 + sin(b.x - cos(b.y)) * 0.45;
          float gz = sin(a.y + cos(a.x * 0.9)) * 0.55 + cos(b.y + sin(b.x)) * 0.45;
          return normalize(baseN + vec3(gx, 0.0, gz) * 0.24 * fade);
        }

        // Crisp cellular Voronoi edge distance (F2 - F1) for lacy anime seafoam & caustics!
        // Returns vec2(edgeDist, cellDist) where edgeDist -> 0 along sharp polygonal foam webs.
        vec2 voronoiFoam(vec2 p, float t) {
          vec2 n = floor(p);
          vec2 f = fract(p);

          float d1 = 8.0;
          float d2 = 8.0;
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec2 g = vec2(float(i), float(j));
              vec2 h = hash22(n + g);
              vec2 o = 0.5 + 0.42 * sin(t * 0.85 + 6.28318 * h);
              vec2 r = g + o - f;
              float d = dot(r, r);
              if (d < d1) {
                d2 = d1;
                d1 = d;
              } else if (d < d2) {
                d2 = d;
              }
            }
          }
          float f1 = sqrt(d1);
          float f2 = sqrt(d2);
          return vec2(f2 - f1, f1);
        }

        // Decode true seabed / island elevation directly underneath this ocean point
        float sampleTerrainY(vec2 xz) {
          vec2 uv = xz / uWorldSize + 0.5;
          if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
            return -26.0;
          }
          vec4 enc = texture2D(uHeightMap, uv);
          float norm = (enc.r * 255.0 * 256.0 + enc.g * 255.0) / 65535.0;
          return norm * 64.0 - 40.0;
        }

        // Match SkyAndLights zenith-to-horizon sky dome for crisp physically-grounded reflection
        vec3 sampleSkyReflection(vec3 R, vec3 L) {
          float rh = clamp(R.y, 0.0, 1.0);
          vec3 zenith  = vec3(0.06, 0.34, 0.84);
          vec3 midSky  = vec3(0.18, 0.62, 0.94);
          vec3 horizon = vec3(0.56, 0.86, 0.98);

          vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.28, rh));
          col = mix(col, zenith, smoothstep(0.22, 0.82, rh));

          // Warm atmospheric glow around reflected sun direction
          float sdot = max(dot(R, L), 0.0);
          col += vec3(1.0, 0.91, 0.72) * pow(sdot, 10.0) * 0.32;

          // Subtle painterly cumulus reflections near low-mid horizon
          float cloudBand = smoothstep(0.05, 0.16, rh) * smoothstep(0.42, 0.18, rh);
          float cloudW = sin(R.x * 5.2 + R.z * 3.1 + uTime * 0.03) * cos(R.z * 6.4 - R.x * 2.7);
          col = mix(col, vec3(0.92, 0.98, 1.0), cloudBand * smoothstep(0.28, 0.82, cloudW) * 0.24);
          return col;
        }

        void main() {
          vec3 toCam = cameraPosition - vWorldPos;
          float dist = length(toCam);
          vec3 V = toCam / max(dist, 0.0001);
          vec3 L = normalize(uSunDir);

          float terrainY = sampleTerrainY(vWorldPos.xz);
          float waterDepth = vWorldPos.y - terrainY;

          // Discard cleanly inside island interiors above the tide
          if (waterDepth < -0.22) discard;

          // Distance-adaptive dual-scrolling multi-octave wavelet normal perturbation
          // (crisp faceted shimmer up close, silky anti-aliased horizon in the distance!)
          float detailFade = 1.0 / (1.0 + dist * 0.0085);
          float eps = 0.09 + dist * 0.0012;
          float h0 = waveletLayer(vWorldPos.xz, uTime);
          float hx = waveletLayer(vWorldPos.xz + vec2(eps, 0.0), uTime);
          float hz = waveletLayer(vWorldPos.xz + vec2(0.0, eps), uTime);
          vec2 grad = vec2(hx - h0, hz - h0) / eps;

          // Smooth Yuki swimming ripple wake normal & foam when Yuki is near the surface!
          vec2 toPlayer = vWorldPos.xz - uPlayerPos.xz;
          float pDist = length(toPlayer);
          float nearSurf = smoothstep(3.4, 0.0, abs(uPlayerPos.y));
          float wakeEnv = smoothstep(8.8, 0.7, pDist) * smoothstep(0.25, 1.0, pDist) * nearSurf;
          float wakePhase = pDist * 2.55 - uTime * 6.8;
          float wakeRipple = cos(wakePhase) * wakeEnv;
          vec2 wakeDir = toPlayer / max(pDist, 0.001);

          float chopStrength = mix(0.21, 0.085, vCaveCalm);
          vec3 N = normalize(
            vNormal
            + vec3(-grad.x, 0.0, -grad.y) * (chopStrength * detailFade)
            + vec3(wakeDir.x, 0.0, wakeDir.y) * (wakeRipple * 0.22)
          );

          if (gl_FrontFacing) {
            // === ABOVE WATER: Stylized Zelda BotW / Ponyo Translucent Ocean ===
            float ndv = max(dot(N, V), 0.0);
            float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 4.2);

            // 1. Physically-inspired Beer-Lambert depth absorption + stylized tropical lagoon palette
            //    Translucent golden-mint shallows (0..3m) -> vibrant emerald-cerulean (3..14m) -> sapphire-indigo (14..36m)
            float dClamped = max(waterDepth, 0.0);
            vec3 transmittance = exp(-dClamped * vec3(0.42, 0.115, 0.052));

            vec3 goldenMint   = vec3(0.24, 0.88, 0.80);
            vec3 emeraldLagoon = vec3(0.04, 0.57, 0.78);
            vec3 deepSapphire  = vec3(0.015, 0.14, 0.43);

            // Warm sunlit sand-bounce right at shallow beaches (0..2.2m)
            vec3 shallowWarm = mix(vec3(0.46, 0.90, 0.74), goldenMint, smoothstep(0.2, 2.4, dClamped));
            vec3 bodyCol = mix(emeraldLagoon, shallowWarm, clamp(transmittance.r * 0.65 + transmittance.g * 0.35, 0.0, 1.0));
            bodyCol = mix(deepSapphire, bodyCol, clamp(transmittance.g * 0.72 + transmittance.b * 0.45, 0.0, 1.0));

            // Extra rich abyssal indigo contrast over deep trenches (14..36m)
            bodyCol = mix(bodyCol, vec3(0.01, 0.09, 0.32), smoothstep(14.0, 34.0, dClamped) * 0.58);

            // Subtle wave-slope diffuse shading so swells read with sculptural 3D volume
            float waveLit = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);
            bodyCol *= (0.82 + 0.28 * waveLit);

            // 2. Luminous Emerald-Turquoise Subsurface Scattering (SSS) through sunlit wave peaks!
            float crestFactor = smoothstep(-0.06, 0.46, vWaveCrest + vCrestPinch * 0.32);
            float sssBack = pow(max(dot(V, normalize(-L + N * 0.45)), 0.0), 3.0);
            float sssSide = pow(waveLit, 2.2) * 0.28;
            float sssDepthMask = mix(1.0, 0.40, smoothstep(5.0, 26.0, dClamped));
            float sssEnergy = (sssBack * 1.12 + sssSide) * (0.22 + 0.78 * crestFactor) * sssDepthMask;
            vec3 sssGlow = mix(vec3(0.05, 0.88, 0.72), vec3(0.24, 0.98, 0.84), crestFactor);
            bodyCol += sssGlow * sssEnergy * 0.62;

            // 3. Crisp Sky Zenith-to-Horizon Reflection at grazing Fresnel angles
            //    (inside the roofed volcanic sea-cave, reflect the cool turquoise-emerald cavern vault instead of open sky!)
            vec3 R = reflect(-V, N);
            R.y = max(R.y, 0.0);
            vec3 skyRefl = mix(sampleSkyReflection(R, L), vec3(0.09, 0.34, 0.42), vCaveCalm * 0.74);
            vec3 waterCol = mix(bodyCol, skyRefl, clamp(fresnel * 0.88, 0.0, 0.90));
            waterCol += vec3(0.14, 0.68, 0.58) * vCaveCalm * 0.16 * (0.35 + 0.65 * fresnel);

            // 4. Crisp Cellular / Voronoi Seafoam (evaluated efficiently in active foam regions)
            float shoreZone = 1.0 - smoothstep(0.0, 2.75, waterDepth);
            float crestZone = smoothstep(0.22, 0.50, vWaveCrest + vCrestPinch * 0.30);
            float wakeFoamMask = smoothstep(0.55, 0.95, sin(wakePhase) * 0.5 + 0.5) * wakeEnv;

            float foam = 0.0;
            if (shoreZone > 0.005 || crestZone > 0.005 || wakeFoamMask > 0.005) {
              // Slight wavelet warp so Voronoi foam cells stretch naturally over swells
              vec2 foamUV = vWorldPos.xz * 0.52 + grad * 0.28;
              vec2 vor1 = voronoiFoam(foamUV + vec2(uTime * 0.08, uTime * 0.05), uTime);
              vec2 vor2 = voronoiFoam(foamUV * 1.95 - vec2(uTime * 0.11, -uTime * 0.09), uTime * 1.25);

              // Crisp lacy foam web from dual-scale Voronoi cell borders
              float laceCoarse = smoothstep(0.17, 0.035, vor1.x);
              float laceFine   = smoothstep(0.16, 0.04, vor2.x);
              float lacyWeb    = max(laceCoarse, laceFine * 0.68);

              // A) Rhythmic shore-lapping surf rings washing INWARD onto island beaches (0..2.6m)
              float surfPhase = waterDepth * 4.9 + uTime * 2.55 + vor1.y * 1.85;
              float surfRing = smoothstep(0.28, 0.82, sin(surfPhase)) * shoreZone;
              float shoreLace = surfRing * (0.42 + 0.58 * lacyWeb);
              // Frothy beach kiss edge broken delicately by cellular bubbles
              float beachEdge = (1.0 - smoothstep(0.0, 0.52, waterDepth)) * smoothstep(0.06, 0.38, 1.0 - vor2.y * 0.65 + laceFine * 0.5);
              float shoreFoam = max(shoreLace * 0.95, beachEdge * 0.96);

              // B) Delicate lacy whitecap foam ONLY on taller rolling wave crests
              float crestFoam = crestZone * smoothstep(0.14, 0.02, vor1.x * 0.72 + vor2.x * 0.35) * 0.78;

              // C) Smooth lacy Yuki swimming wake rings
              float wakeFoam = wakeFoamMask * (0.48 + 0.52 * laceFine) * 0.82;

              foam = clamp(max(shoreFoam, max(crestFoam, wakeFoam)), 0.0, 1.0);
            }

            // Soft crisp anime foam color (sunlit pearl-white with tiny cool shadow tint)
            vec3 foamCol = mix(vec3(0.84, 0.96, 1.0), vec3(0.98, 1.0, 1.0), waveLit);
            waterCol = mix(waterCol, foamCol, foam * 0.90);

            // 5. Sparkling Animated Diamond Sun Glitter Path (high-frequency specular breaks!)
            vec3 H = normalize(L + V);
            float glitterFade = 1.0 / (1.0 + dist * 0.0055);
            vec3 Ng1 = computeGlitterNormal(vWorldPos.xz, uTime, N, glitterFade);
            vec3 Ng2 = computeGlitterNormal(vWorldPos.xz * 1.42 + vec2(17.3, -9.1), -uTime * 1.18, N, glitterFade);

            float spec1 = pow(max(dot(Ng1, H), 0.0), 340.0);
            float spec2 = pow(max(dot(Ng2, H), 0.0), 460.0);
            // Crisp diamond glint spikes + soft sunlit shimmer trail along the specular path (muted under solid cave roof!)
            float diamond = (smoothstep(0.22, 0.68, spec1) * 0.85 + smoothstep(0.18, 0.62, spec2) * 0.95) * glitterFade;
            float sunPathGlow = pow(max(dot(N, H), 0.0), 64.0) * 0.24;
            waterCol += vec3(1.0, 0.97, 0.86) * (diamond * 1.15 + sunPathGlow) * (1.0 - foam * 0.82) * (1.0 - vCaveCalm * 0.84);

            // 6. Airy BotW Coastal Horizon Atmospheric Fog
            float fogF = 1.0 - exp(-pow(dist * 0.0029, 1.55));
            waterCol = mix(waterCol, uSkyFogColor, clamp(fogF, 0.0, 0.96));

            // 7. Depth-aware translucency: crystal clear shallow beaches -> rich opaque deep ocean
            float shoreAlpha = smoothstep(-0.06, 0.30, waterDepth);
            float absorbOpacity = 1.0 - exp(-dClamped * 0.22);
            float baseAlpha = mix(0.32, 0.93, absorbOpacity);
            float finalAlpha = clamp(max(baseAlpha, fresnel * 0.85) + foam * 0.65 + fogF * 0.55, 0.0, 0.98) * shoreAlpha;

            gl_FragColor = vec4(waterCol, finalAlpha);
          } else {
            // === UNDERWATER UNDERSIDE: Enhanced Physical Snell's Window (~48.6° Critical Angle!) ===
            vec3 Nu = -N;
            float cosTheta = max(dot(Nu, V), 0.0);

            // Critical angle of water->air total internal reflection: cos(48.6°) ≈ 0.661
            float snellWindow = smoothstep(0.55, 0.74, cosTheta);
            float snellRim = smoothstep(0.49, 0.65, cosTheta) * smoothstep(0.81, 0.65, cosTheta);

            // Outside Snell's Window: rich deep reflective ocean blue (Total Internal Reflection)
            float waveTilt = clamp(dot(Nu, vec3(0.0, -1.0, 0.0)) * 0.5 + 0.5, 0.0, 1.0);
            vec3 tirDeepCol = mix(uDeepFogColor * 1.25, uUnderwaterFogColor * 1.18, waveTilt * 0.65 + 0.25);
            tirDeepCol = mix(tirDeepCol, vec3(0.04, 0.36, 0.64), 0.38);

            // Inside Snell's Window: physical refracted turquoise-gold sky & sunlit wavelet portal!
            vec3 refrExact = refract(-V, Nu, 1.28);
            vec3 refrDir = length(refrExact) > 0.001
              ? normalize(refrExact)
              : normalize(vec3(-V.x, max(-V.y * 0.35, 0.08), -V.z));
            float sunDot = max(dot(refrDir, L), 0.0);
            float sunHalo = pow(sunDot, 16.0);
            float sunDisc = smoothstep(0.945, 0.992, sunDot);

            vec3 refrSky = sampleSkyReflection(refrDir, L);
            vec3 portalTint = mix(vec3(0.20, 0.84, 0.92), vec3(0.64, 0.97, 1.0), smoothstep(0.64, 0.96, cosTheta));
            vec3 portalSky = mix(portalTint, refrSky * 1.15 + vec3(0.08, 0.22, 0.20), 0.45);
            portalSky += vec3(1.0, 0.93, 0.74) * sunHalo * 0.65 * (1.0 - vCaveCalm * 0.85);
            portalSky = mix(portalSky, vec3(0.16, 0.56, 0.62), vCaveCalm * 0.48);

            // Animated crisp cellular wavelet caustics dancing inside the overhead portal
            vec2 vorC = voronoiFoam(vWorldPos.xz * 0.68 + grad * 0.35 + vec2(uTime * 0.12, uTime * 0.08), uTime * 1.25);
            float causticNet = smoothstep(0.22, 0.03, vorC.x) * (1.0 / (1.0 + dist * 0.025));

            vec3 col = mix(tirDeepCol, portalSky, snellWindow);
            // Iridescent sunlit turquoise-gold rim shimmering right along the 48.6° Snell ring
            col += vec3(0.45, 0.96, 1.0) * snellRim * (0.32 + 0.42 * causticNet);
            col += vec3(0.68, 0.99, 0.96) * causticNet * (0.14 + 0.46 * snellWindow);
            col += vec3(1.0, 0.96, 0.80) * (sunHalo * 0.55 + sunDisc * 1.35) * snellWindow * (1.0 - vCaveCalm * 0.88);

            // Smooth underwater depth fog
            float fogF = 1.0 - exp(-pow(dist * 0.012, 1.45));
            col = mix(col, uUnderwaterFogColor, clamp(fogF, 0.0, 0.96));

            float shoreAlpha = smoothstep(-0.05, 0.40, waterDepth);
            float alpha = mix(0.92, 0.66, snellWindow) * shoreAlpha;
            gl_FragColor = vec4(col, alpha);
          }
        }
      `}),this.mesh=new We(e,this.material),this.mesh.position.y=0,this.mesh.renderOrder=10}update(e){this.material.uniforms.uPlayerPos.value.copy(e)}}function Un(o,e,t){const n=Math.max(0,Math.min(1,(t-o)/(e-o)));return n*n*(3-2*n)}function du(o){let e=o>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function fu(o,e,t){e.computeVertexNormals();const n=e.attributes.position,i=e.attributes.normal,s=o.positions.length/3;for(let a=0;a<n.count;a++){const r=n.getX(a),l=n.getY(a),c=n.getZ(a),h=i.getX(a),u=i.getY(a),d=i.getZ(a);o.positions.push(r,l,c),o.normals.push(h,u,d);const[f,p,v]=t(r,l,c,h,u,d);o.colors.push(f,p,v)}if(e.index){const a=e.index;for(let r=0;r<a.count;r++)o.indices.push(s+a.getX(r))}else for(let a=0;a<n.count;a++)o.indices.push(s+a)}class e_{group=new Et;underwaterRibbonMat;surfaceStreakMat;surfCollarMat;bubbleAccum=0;tmpPos=new E;tmpVel=new E;constructor(){this.underwaterRibbonMat=this.createRibbonMaterial(!1),this.surfaceStreakMat=this.createRibbonMaterial(!0),this.surfCollarMat=this.createSurfCollarMaterial(),this.buildCurrentRibbons(),this.buildBasaltSeaStackRing()}createRibbonMaterial(e){return new ht({transparent:!0,depthWrite:!1,side:Vt,uniforms:{uTime:{value:0},uIsSurface:{value:e?1:0},uCameraUnderWater:he.uCameraUnderWater,uSkyFogColor:he.uSkyFogColor,uUnderwaterFogColor:he.uUnderwaterFogColor,uDeepFogColor:he.uDeepFogColor},vertexShader:`
        attribute float aSeed;
        attribute float aSpeed;
        attribute float aFreq;

        uniform float uTime;
        uniform float uIsSurface;

        varying vec2 vUv;
        varying float vSeed;
        varying float vSpeed;
        varying float vFreq;
        varying vec3 vWorldPos;

        float approxWaveY(vec2 p, float t) {
          float w1 = sin(0.105 * (0.83205 * p.x + 0.55470 * p.y) + 1.12 * t) * 0.255;
          float w2 = sin(0.148 * (-0.56218 * p.x + 0.82702 * p.y) + 1.34 * t + 1.7) * 0.175;
          return w1 + w2;
        }

        void main() {
          vUv = uv;
          vSeed = aSeed;
          vSpeed = aSpeed;
          vFreq = aFreq;

          vec3 pos = position;
          if (uIsSurface > 0.5) {
            // Ride gently atop the live primary Gerstner ocean swells
            pos.y = approxWaveY(pos.xz, uTime) + 0.085;
          } else {
            // Subtle living undulation along the underwater jet-stream
            float env = sin(uv.x * 3.14159265);
            float flutter = sin(uv.x * 9.5 - uTime * (1.8 + aSpeed * 1.4) + aSeed * 18.0);
            pos.y += flutter * 0.34 * env;
          }

          vec4 wp = modelMatrix * vec4(pos, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uIsSurface;
        uniform float uCameraUnderWater;
        uniform vec3 uSkyFogColor;
        uniform vec3 uUnderwaterFogColor;
        uniform vec3 uDeepFogColor;

        varying vec2 vUv;
        varying float vSeed;
        varying float vSpeed;
        varying float vFreq;
        varying vec3 vWorldPos;

        void main() {
          // Tapered ribbon ends & soft feathery edges with bright core (BotW wind-streak aesthetic!)
          float endFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
          float crossCore = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
          float widthMask = smoothstep(0.0, 0.42, crossCore);
          float brightCore = pow(crossCore, 2.4);

          // Clockwise flowing comet-shaped pulsing dashes (sharp leading head, smooth fading tail!)
          float phase = vUv.x * vFreq - uTime * vSpeed + vSeed * 19.3;
          float f = fract(phase);
          float dash = smoothstep(0.04, 0.62, f) * smoothstep(1.0, 0.82, f);

          // Secondary harmonic shimmer dash for lively organic current feel
          float f2 = fract(phase * 1.65 + 0.37);
          float dash2 = smoothstep(0.12, 0.68, f2) * smoothstep(1.0, 0.84, f2);

          float pulse = 0.72 + 0.28 * sin(uTime * 1.35 + vSeed * 31.4);
          float streamPattern = (0.14 + 0.86 * max(dash, dash2 * 0.65)) * pulse;

          float dist = length(cameraPosition - vWorldPos);
          vec3 col;
          float alpha;

          if (uIsSurface > 0.5) {
            // Subtle crisp white-aqua swirling foam current streaks on the ocean surface
            col = mix(vec3(0.72, 0.96, 1.0), vec3(0.99, 1.0, 1.0), brightCore * 0.75 + dash * 0.25);
            float surfaceVis = mix(0.68, 0.32, uCameraUnderWater);
            alpha = endFade * widthMask * streamPattern * surfaceVis;
          } else {
            // Translucent luminous aqua-white BotW current ribbons underwater!
            vec3 aquaOuter = vec3(0.24, 0.88, 1.0);
            vec3 pearlCore = vec3(0.96, 1.0, 1.0);
            col = mix(aquaOuter, pearlCore, clamp(brightCore * 0.72 + dash * 0.35, 0.0, 1.0));
            // Subtle HDR boost on core dash heads for delicate dreamlike bloom
            col *= (1.0 + brightCore * dash * 0.24);
            float regimeVis = mix(0.42, 0.78, uCameraUnderWater);
            alpha = endFade * widthMask * streamPattern * regimeVis;
          }

          // Match world dual-regime fog smoothly so distant ribbons melt into coastal mist / deep water
          float uwMix = clamp(uCameraUnderWater, 0.0, 1.0);
          float skyFogF = 1.0 - exp(-pow(dist * 0.0031, 1.55));
          vec3 aboveFogCol = mix(col, uSkyFogColor, clamp(skyFogF, 0.0, 0.92));
          float aboveAlpha = alpha * (1.0 - clamp(skyFogF * 0.65, 0.0, 0.85));

          float depthRatio = clamp((-vWorldPos.y - 2.0) / 36.0, 0.0, 1.0);
          vec3 uwFog = mix(uUnderwaterFogColor, uDeepFogColor, depthRatio);
          float uwFogF = 1.0 - exp(-pow(dist * 0.0115, 1.45));
          vec3 underFogCol = mix(col, uwFog, clamp(uwFogF, 0.0, 0.90));
          float underAlpha = alpha * (1.0 - clamp(uwFogF * 0.78, 0.0, 0.88));

          col = mix(aboveFogCol, underFogCol, uwMix);
          alpha = mix(aboveAlpha, underAlpha, uwMix);

          if (alpha < 0.006) discard;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
        }
      `})}createSurfCollarMaterial(){return new ht({transparent:!0,depthWrite:!1,side:Vt,uniforms:{uTime:{value:0},uSkyFogColor:he.uSkyFogColor,uUnderwaterFogColor:he.uUnderwaterFogColor,uCameraUnderWater:he.uCameraUnderWater},vertexShader:`
        attribute float aPhase;
        uniform float uTime;
        varying vec2 vUv;
        varying float vPhase;
        varying vec3 vWorldPos;

        void main() {
          vUv = uv;
          vPhase = aPhase;
          vec3 p = position;
          float w = sin(0.105 * (0.83205 * p.x + 0.55470 * p.z) + 1.12 * uTime) * 0.255
                  + sin(0.148 * (-0.56218 * p.x + 0.82702 * p.z) + 1.34 * uTime + 1.7) * 0.175;
          p.y += w + 0.06;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSkyFogColor;
        uniform vec3 uUnderwaterFogColor;
        uniform float uCameraUnderWater;
        varying vec2 vUv;
        varying float vPhase;
        varying vec3 vWorldPos;

        void main() {
          // vUv.y = 0 at rock waterline, 1 at outer surf fringe
          float radial = vUv.y;
          float ang = vUv.x * 6.2831853;
          float wave = sin(radial * 10.5 - uTime * 2.4 + sin(ang * 5.0 + vPhase) * 1.4);
          float outerRing = smoothstep(0.15, 0.75, wave) * smoothstep(1.0, 0.15, radial);
          float rockKiss = smoothstep(0.32, 0.0, radial) * (0.75 + 0.25 * sin(ang * 9.0 - uTime * 1.7 + vPhase));
          float foam = max(outerRing * 0.72, rockKiss * 0.88);
          float alpha = foam * smoothstep(1.0, 0.82, radial) * mix(0.84, 0.35, uCameraUnderWater);

          float dist = length(cameraPosition - vWorldPos);
          vec3 col = vec3(0.92, 0.99, 1.0);
          float uwMix = clamp(uCameraUnderWater, 0.0, 1.0);
          float skyFogF = 1.0 - exp(-pow(dist * 0.0029, 1.55));
          vec3 aboveCol = mix(col, uSkyFogColor, clamp(skyFogF, 0.0, 0.94));
          float uwFogF = 1.0 - exp(-pow(dist * 0.012, 1.45));
          vec3 underCol = mix(col, uUnderwaterFogColor, clamp(uwFogF, 0.0, 0.95));
          col = mix(aboveCol, underCol, uwMix);
          alpha *= mix(1.0, 1.0 - uwFogF * 0.85, uwMix);

          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `})}buildCurrentRibbons(){const e=du(20261124),t=[],n=[],i=[],s=[],a=[],r=[],l=48,c=34;for(let w=0;w<l;w++){const T=w/l*Math.PI*2+(e()-.5)*.26,A=.38+e()*.42,b=w%5/4+(e()-.5)*.16,y=Ie.clamp(136+b*20,136,156),I=e()<.62?-1.2-e()*7.2:-8.4-e()*7.4,L=.55+e()*1.25,O=.85+e()*1.85,z=1+Math.floor(e()*2),k=.34+e()*.44,N=(e()-.5)*1.1,F=e(),H=.44+(y-136)/20*.26+e()*.14,W=2+e()*1.6,j=t.length/3;for(let ee=0;ee<=c;ee++){const J=ee/c,G=T+J*A,ne=y+Math.sin(J*Math.PI*2*z+F*6.28)*O,le=I+Math.cos(J*Math.PI*2+F*9.4)*L,Y=Math.min(-.75,Math.max(-16.2,le)),ie=Math.cos(G)*ne,de=Math.sin(G)*ne,Me=Math.pow(Math.sin(J*Math.PI),.58),Ge=k*Me,Ae=N+Math.sin(J*Math.PI*2+F*12)*.48,Xe=Math.cos(G),U=Math.sin(G),Be=Xe*Math.sin(Ae)*Ge,De=Math.cos(Ae)*Ge,Pe=U*Math.sin(Ae)*Ge;if(t.push(ie-Be,Y-De,de-Pe),t.push(ie+Be,Y+De,de+Pe),n.push(J,0,J,1),i.push(F,F),s.push(H,H),a.push(W,W),ee<c){const Te=j+ee*2,rt=Te+1,Ce=Te+2,D=Te+3;r.push(Te,Ce,rt,rt,Ce,D)}}}const h=new St;h.setAttribute("position",new Je(t,3)),h.setAttribute("uv",new Je(n,2)),h.setAttribute("aSeed",new Je(i,1)),h.setAttribute("aSpeed",new Je(s,1)),h.setAttribute("aFreq",new Je(a,1)),h.setIndex(r),h.computeBoundingSphere();const u=new We(h,this.underwaterRibbonMat);u.renderOrder=8,u.frustumCulled=!1,this.group.add(u);const d=[],f=[],p=[],v=[],m=[],g=[],_=20,M=30;for(let w=0;w<_;w++){const T=w/_*Math.PI*2+(e()-.5)*.22,A=.34+e()*.32,b=135.5+w%4*6.2+(e()-.5)*2.2,y=.9+e()*1.4,C=.45+e()*.52,I=e(),L=.38+(b-135)/21*.22+e()*.1,O=1.8+e()*1.4,z=d.length/3;for(let k=0;k<=M;k++){const N=k/M,F=T+N*A,H=b+Math.sin(N*Math.PI*2+I*6.28)*y,W=Math.cos(F)*H,j=Math.sin(F)*H,ee=Math.pow(Math.sin(N*Math.PI),.55),J=C*ee,G=Math.cos(F)*J,ne=Math.sin(F)*J;if(d.push(W-G,0,j-ne),d.push(W+G,0,j+ne),f.push(N,0,N,1),p.push(I,I),v.push(L,L),m.push(O,O),k<M){const le=z+k*2,Y=le+1,ie=le+2,de=le+3;g.push(le,ie,Y,Y,ie,de)}}}const x=new St;x.setAttribute("position",new Je(d,3)),x.setAttribute("uv",new Je(f,2)),x.setAttribute("aSeed",new Je(p,1)),x.setAttribute("aSpeed",new Je(v,1)),x.setAttribute("aFreq",new Je(m,1)),x.setIndex(g),x.computeBoundingSphere();const S=new We(x,this.surfaceStreakMat);S.renderOrder=11,S.frustumCulled=!1,this.group.add(S)}buildBasaltSeaStackRing(){const e=du(99173),t={positions:[],normals:[],colors:[],indices:[]},n=[],i=[],s=[],a=[],r=(x,S,w,T,A,b)=>{const y=Math.sin(S*.62+x*.08-w*.07)*.5+.5,C=Math.sin(x*.37+w*.41)*Math.cos(S*.45)*.5+.5,I=[.13,.24,.36],L=[.17,.25,.33],O=[.33+y*.09,.4+y*.08,.47+y*.06],z=[.48,.51,.52];let k,N,F;if(S<-2){const W=Un(-22,-2,S);if(k=I[0]+(L[0]-I[0])*W,N=I[1]+(L[1]-I[1])*W,F=I[2]+(L[2]-I[2])*W,A>.55){const j=Un(.55,.85,A)*Un(-18,-4,S)*.45;k=k*(1-j)+.14*j,N=N*(1-j)+.39*j,F=F*(1-j)+.35*j}}else{const W=Un(-.8,3.2,S);k=L[0]+(O[0]-L[0])*W,N=L[1]+(O[1]-L[1])*W,F=L[2]+(O[2]-L[2])*W;const j=Un(7,22,S)*(.35+C*.45);k=k*(1-j)+z[0]*j,N=N*(1-j)+z[1]*j,F=F*(1-j)+z[2]*j;const ee=Un(0,.7,S)*Un(2.1,.9,S)*(.28+C*.25);k=k*(1-ee)+.52*ee,N=N*(1-ee)+.6*ee,F=F*(1-ee)+.64*ee;const J=Un(4,7.5,S)*Un(.52,.78,A);if(J>.001){const G=.27+C*.14,ne=.62+C*.15,le=.3+C*.07;k=k*(1-J)+G*J,N=N*(1-J)+ne*J,F=F*(1-J)+le*J}}const H=.96+.06*(T*.6+b*.4);return[Math.min(1,Math.max(0,k*H)),Math.min(1,Math.max(0,N*H)),Math.min(1,Math.max(0,F*H))]},l=(x,S,w,T,A)=>{const y=n.length/3;for(let C=0;C<=28;C++){const I=C/28,L=I*Math.PI*2,O=1+.12*Math.sin(L*3+A)+.07*Math.cos(L*5-A*1.4),z=w*O,k=T*O,N=Math.cos(L),F=Math.sin(L);if(n.push(x+N*z,0,S+F*z),n.push(x+N*k,0,S+F*k),i.push(I,0,I,1),s.push(A,A),C<28){const H=y+C*2;a.push(H,H+2,H+1,H+1,H+2,H+3)}}},c=(x,S,w,T,A,b,y,C)=>{const O=y,z=[],k=[];for(let j=0;j<=12;j++){const ee=j/12,J=Ie.lerp(-28,T,ee),G=Math.max(0,(J-0)/Math.max(T,1)),ne=J<0?1+Math.pow(Math.min(1,-J/28),1.3)*.72:1,le=1-.14*Math.exp(-Math.pow((J-.2)/1.9,2)),Y=J>0?1-Math.pow(G,1.35)*.42:1,ie=1+Math.sin(J*.72+C*10)*.065,de=w*ne*le*Y*ie,Me=Math.max(0,(J+10)/(T+10)),Ge=x+A*Me*Me,Ae=S+b*Me*Me;for(let Xe=0;Xe<=O;Xe++){const U=Xe/O*Math.PI*2+C*3.14,Be=1+.14*Math.cos(U*3+C*7)+.09*Math.sin(U*5+J*.14+C*11),De=de*Be,Pe=j===12?Math.sin(U*2+C*5)*.85:0;z.push(Ge+Math.cos(U)*De,J+Pe,Ae+Math.sin(U)*De)}}const N=O+1;for(let j=0;j<12;j++)for(let ee=0;ee<O;ee++){const J=j*N+ee,G=J+1,ne=(j+1)*N+ee,le=ne+1;k.push(J,ne,G,G,ne,le)}const F=z.length/3;z.push(x+A,T+.95,S+b);const H=12*N;for(let j=0;j<O;j++)k.push(H+j,F,H+j+1);const W=new St;W.setAttribute("position",new Je(z,3)),W.setIndex(k),fu(t,W,r),W.dispose()},h=(x,S,w,T,A,b,y)=>{const L=Math.cos(w),O=Math.sin(w),z=-O,k=L,N=[],F=[],H=ee=>{const J=ee*T,G=A-(A+28)*Math.pow(Math.abs(ee),2.15),ne=Math.sin(ee*Math.PI)*1.6*Math.sin(y*9);return[x+L*J+z*ne,G,S+O*J+k*ne]};for(let ee=0;ee<=22;ee++){const J=-1+ee/22*2,G=H(J),ne=H(Math.min(1,J+.04)),le=H(Math.max(-1,J-.04));let Y=ne[0]-le[0],ie=ne[1]-le[1],de=ne[2]-le[2];const Me=Math.hypot(Y,ie,de)||1;Y/=Me,ie/=Me,de/=Me;let Ge=ie*k-de*0,Ae=de*z-Y*k,Xe=Y*0-ie*z;const U=Math.hypot(Ge,Ae,Xe)||1;Ge/=U,Ae/=U,Xe/=U;const Be=G[1]<0?1+Math.min(1,-G[1]/26)*.75:.84+.24*Math.abs(J),De=b*Be*(1+.1*Math.sin(J*9+y*6));for(let Pe=0;Pe<=8;Pe++){const Te=Pe/8*Math.PI*2,rt=Math.cos(Te),Ce=Math.sin(Te),D=1+.14*Math.cos(Te*3+J*4+y*5),R=De*D*1.15,$=De*D*.92;N.push(G[0]+(z*rt*R+Ge*Ce*$),G[1]+Ae*Ce*$,G[2]+(k*rt*R+Xe*Ce*$))}}const W=9;for(let ee=0;ee<22;ee++)for(let J=0;J<8;J++){const G=ee*W+J,ne=G+1,le=(ee+1)*W+J,Y=le+1;F.push(G,ne,le,ne,Y,le)}const j=new St;j.setAttribute("position",new Je(N,3)),j.setIndex(F),fu(t,j,r),j.dispose()},u=18;for(let x=0;x<u;x++){const S=x/u*Math.PI*2+(e()-.5)*.11,w=162.5+e()*13.5,T=Math.cos(S)*w,A=Math.sin(S)*w,b=S+Math.PI*.5+(e()-.5)*.42,y=e()*100,C=x%7===1||x%7===5?"arch":x%3===0?"twin":"spire";if(C==="arch"){const I=10.5+e()*4.5,L=13.5+e()*8.5,O=3.1+e()*1.1;h(T,A,b,I,L,O,y);const z=Math.cos(b),k=Math.sin(b),N=I*.88;c(T+z*(N+4.5),A+k*(N+4.5),3.4+e()*1.4,8.5+e()*6.5,z*1.2,k*1.2,7,y+1.3),c(T-z*(N+3.8),A-k*(N+3.8),2.8+e()*1.2,4.5+e()*4.2,-z*.8,-k*.8,6,y+2.7);const F=I*Math.pow(L/(L+28),1/2.15);l(T+z*F,A+k*F,O*.9,O*.9+4.2,y),l(T-z*F,A-k*F,O*.9,O*.9+4.2,y+2.1)}else if(C==="twin"){const I=Math.cos(b),L=Math.sin(b),O=16+e()*11,z=4.6+e()*1.9;c(T+I*4.4,A+L*4.4,z,O,I*2.4,L*2.4,8,y),c(T-I*4.8,A-L*4.8,z*.82,O*(.64+e()*.2),-I*2,-L*2,7,y+3.1),c(T+I*10.5-L*2.5,A+L*10.5+I*2.5,3+e()*1.3,2.2+e()*2.4,0,0,6,y+5.7),l(T+I*4.4,A+L*4.4,z*.82,z*.82+4.4,y),l(T-I*4.8,A-L*4.8,z*.68,z*.68+3.9,y+1.9)}else{const I=15+e()*13.5,L=5+e()*2.2,O=e()*Math.PI*2;c(T,A,L,I,Math.cos(O)*2.2,Math.sin(O)*2.2,8,y);const z=2+x%2;for(let k=0;k<z;k++){const N=b+k*2.2+(e()-.5)*.7,F=L*(.85+e()*.5),H=L*(.45+e()*.24),W=I*(.28+e()*.36);c(T+Math.cos(N)*F,A+Math.sin(N)*F,H,W,Math.cos(N)*1.1,Math.sin(N)*1.1,7,y+k*4.1+1.7)}l(T,A,L*.92,L*.92+5,y)}}const d=new St;d.setAttribute("position",new Je(t.positions,3)),d.setAttribute("normal",new Je(t.normals,3)),d.setAttribute("color",new Je(t.colors,3)),d.setIndex(t.indices),d.computeBoundingSphere();const f=new Xi({name:"outer_basalt_reef",color:16777215,roughness:.92}),p=ko(f,{rimStrength:.58,rimPower:2.7,causticsScale:.62});p.vertexColors=!0,p.customProgramCacheKey=()=>"botw_toon_outer_basalt_vcol",p.needsUpdate=!0;const v=new We(d,p);v.castShadow=!0,v.receiveShadow=!0,this.group.add(v);const m=Hd(.11,"#162d4c"),g=new We(d,m);g.castShadow=!1,g.receiveShadow=!1,this.group.add(g);const _=new St;_.setAttribute("position",new Je(n,3)),_.setAttribute("uv",new Je(i,2)),_.setAttribute("aPhase",new Je(s,1)),_.setIndex(a),_.computeBoundingSphere();const M=new We(_,this.surfCollarMat);M.renderOrder=11,M.frustumCulled=!1,this.group.add(M)}update(e,t){this.underwaterRibbonMat.uniforms.uTime.value=t,this.surfaceStreakMat.uniforms.uTime.value=t,this.surfCollarMat.uniforms.uTime.value=t}applyBoundaryCurrent(e,t,n,i){const s=Math.hypot(e.x,e.z);if(s<=132)return this.bubbleAccum=0,{inCurrent:!1,strength:0};const a=Un(132,155,s),r=1/s,l=e.x*r,c=e.z*r,h=-c,u=l,d=t.x*l+t.z*c,f=t.x*h+t.z*u,p=Math.min(21.5,Math.max(f,10.5+8.5*a)),v=1-Math.exp(-(1.8+4.4*a)*n),m=(p-f)*v;t.x+=h*m,t.z+=u*m;const g=-(1.4+10.6*a*a),_=d>0?1.8+6.8*a:.9+2.4*a,M=1-Math.exp(-_*n),x=(g-d)*M;if(t.x+=l*x,t.z+=c*x,e.y<-18.5&&(t.y+=(1.2+1.8*a)*n),s>156){const w=(s-156)*(1-Math.exp(-9*n)),T=Math.max(0,s-159.5),A=Math.max(w,T);e.x-=l*A,e.z-=c*A;const b=t.x*l+t.z*c;if(b>-2.5){const y=(-2.5-b)*(1-Math.exp(-12*n));t.x+=l*y,t.z+=c*y}}if(e.y<.45&&a>.03){this.bubbleAccum+=n;const S=Ie.lerp(.105,.022,a);let w=0;for(;this.bubbleAccum>=S&&w<3;){this.bubbleAccum-=S,w++;const T=(Math.random()-.5)*1.9,A=-.7-Math.random()*1.2,b=(Math.random()-.5)*1.1;this.tmpPos.set(e.x+l*T+h*A,Math.min(-.18,e.y+b),e.z+c*T+u*A);const y=4.2+5.8*a+Math.random()*2.4;this.tmpVel.set(h*y-l*(1.2+a*1.8)+(Math.random()-.5)*.9,.65+Math.random()*1.1,u*y-c*(1.2+a*1.8)+(Math.random()-.5)*.9),i.spawnBubble(this.tmpPos,this.tmpVel,.055+Math.random()*(.065+.055*a),1.4+Math.random()*1.1)}}return{inCurrent:!0,strength:a}}}class t_{group=new Et;sunLight;hemiLight;skyMesh;cloudGroup=new Et;cloudMat;horizonIslandsGroup=new Et;constructor(e){const t=new Vn(420,40,24),n=new ht({side:$t,depthWrite:!1,uniforms:{uSunDir:he.uSunDir,uTime:he.uTime,uCameraUnderWater:he.uCameraUnderWater,uUnderwaterFogColor:he.uUnderwaterFogColor,uDeepFogColor:he.uDeepFogColor},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          vec4 wp = modelMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uSunDir;
        uniform float uTime;
        uniform float uCameraUnderWater;
        uniform vec3 uUnderwaterFogColor;
        uniform vec3 uDeepFogColor;
        varying vec3 vDir;

        void main() {
          vec3 d = normalize(vDir);
          vec3 L = normalize(uSunDir);

          // 1. Vibrant Zelda BotW Daytime Anime Sky!
          float h = clamp(d.y, 0.0, 1.0);
          vec3 zenith = vec3(0.06, 0.34, 0.84);
          vec3 midSky = vec3(0.18, 0.62, 0.94);
          vec3 horizon = vec3(0.50, 0.82, 0.97);
          vec3 belowHoriz = vec3(0.06, 0.38, 0.66);

          vec3 aboveCol = mix(horizon, midSky, smoothstep(0.0, 0.30, h));
          aboveCol = mix(aboveCol, zenith, smoothstep(0.24, 0.85, h));
          if (d.y < 0.0) {
            aboveCol = mix(horizon, belowHoriz, smoothstep(0.0, -0.15, d.y));
          }

          // Warm sunlit anime horizon glow + crisp bright sun disc
          float sdot = max(dot(d, L), 0.0);
          aboveCol += vec3(1.0, 0.90, 0.68) * pow(sdot, 12.0) * 0.28;
          aboveCol += vec3(1.0, 0.98, 0.88) * smoothstep(0.995, 0.9988, sdot) * 1.35;

          // 2. Luminous Shallow-Matched Underwater Surround Dome (matches uUnderwaterFogColor at horizon,
          //    deepening smoothly downward toward uDeepFogColor instead of snapping to dark navy!)
          vec3 uwZenith = uUnderwaterFogColor * 1.32 + vec3(0.05, 0.14, 0.16);
          vec3 uwCol = d.y >= 0.0
            ? mix(uUnderwaterFogColor, uwZenith, smoothstep(0.0, 0.65, d.y))
            : mix(uUnderwaterFogColor, uDeepFogColor, smoothstep(0.0, -0.55, d.y));
          float sunH = pow(sdot, 8.0);
          uwCol += vec3(0.28, 0.72, 0.80) * sunH * 0.42;

          vec3 col = mix(aboveCol, uwCol, clamp(uCameraUnderWater, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyMesh=new We(t,n),this.group.add(this.skyMesh),this.cloudMat=new Ji({color:"#ffffff",emissive:"#d8f0ff",emissiveIntensity:.25,transparent:!0,opacity:1,fog:!1});const i=this.cloudMat,s=new Vn(1,14,10);for(let h=0;h<18;h++){const u=h/18*Math.PI*2+h%3*.14,d=210+h%4*32,f=38+h%5*12,p=new Et;p.position.set(Math.cos(u)*d,f,Math.sin(u)*d),p.lookAt(0,f,0);const v=5+h%3;for(let m=0;m<v;m++){const g=new We(s,i),_=10+(h*7+m*11)%9,M=_*(.52+m%2*.18),x=_*.65;g.scale.set(_,M,x),g.position.set((m-(v-1)*.5)*9.5,(m===Math.floor(v/2)?4.5:0)+m%2*2.2,(m%3-1)*3),p.add(g)}this.cloudGroup.add(p)}this.group.add(this.cloudGroup);const a=new ht({transparent:!0,depthWrite:!0,uniforms:{uSunDir:he.uSunDir,uSkyFogColor:he.uSkyFogColor,uCameraUnderWater:he.uCameraUnderWater},vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uSunDir;
        uniform vec3 uSkyFogColor;
        uniform float uCameraUnderWater;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        void main() {
          vec3 N = normalize(vNormal);
          vec3 L = normalize(uSunDir);
          float ndl = dot(N, L) * 0.5 + 0.5;
          // Painterly misty BotW distant mountain palette (soft cerulean-teal shadow -> warm sunlit ridge)
          vec3 shadowCol = vec3(0.32, 0.59, 0.77);
          vec3 litCol    = vec3(0.46, 0.75, 0.88);
          vec3 col = mix(shadowCol, litCol, smoothstep(0.38, 0.62, ndl));
          // Vertical coastal sea-mist gradient: base melts softly into the bright horizon haze!
          float mistBase = 1.0 - smoothstep(-0.5, 11.5, vWorldPos.y);
          vec3 horizonMist = mix(uSkyFogColor, vec3(0.62, 0.87, 0.97), 0.45);
          col = mix(col, horizonMist, mistBase * 0.78 + 0.22);
          float alpha = smoothstep(-1.5, 1.2, vWorldPos.y) * 0.88 * (1.0 - clamp(uCameraUnderWater, 0.0, 1.0));
          gl_FragColor = vec4(col, alpha);
        }
      `}),r=(h,u)=>{const p=new En(2,1,40,16);p.rotateX(-Math.PI/2);const v=p.attributes.position;for(let m=0;m<v.count;m++){const g=v.getX(m),_=v.getZ(m)*2,M=Math.min(1,Math.hypot(g,_)),x=Math.pow(Math.max(0,1-M*M),1.15);let S=0;for(const T of u){const A=(g-T.u)/T.w,b=_/.72;S+=T.h*Math.exp(-(A*A+b*b))}S+=.08*Math.sin(g*9+h)*Math.cos(_*5+h*.7)*x;const w=Math.max(-.15,S*x-.06);v.setY(m,w)}return p.computeVertexNormals(),p};[{ang:.42,dist:320,sx:68,sy:19,sz:42,peaks:[{u:-.32,h:.78,w:.38},{u:.18,h:1,w:.34},{u:.56,h:.45,w:.28}]},{ang:1.95,dist:345,sx:82,sy:24,sz:48,peaks:[{u:-.42,h:.62,w:.34},{u:.02,h:1,w:.36},{u:.45,h:.68,w:.32}]},{ang:3.55,dist:330,sx:64,sy:17,sz:38,peaks:[{u:-.25,h:.95,w:.42},{u:.32,h:.65,w:.35}]},{ang:5.05,dist:340,sx:76,sy:21,sz:44,peaks:[{u:-.45,h:.55,w:.3},{u:-.05,h:.92,w:.36},{u:.42,h:.78,w:.34}]}].forEach((h,u)=>{const d=r(u*3.1+1,h.peaks),f=new We(d,a);f.position.set(Math.cos(h.ang)*h.dist,-1.2,Math.sin(h.ang)*h.dist),f.rotation.y=-h.ang+Math.PI*.5,f.scale.set(h.sx,h.sy,h.sz),this.horizonIslandsGroup.add(f)}),this.group.add(this.horizonIslandsGroup),this.sunLight=new wc("#fff2d4",2.05),this.sunLight.position.copy(he.uSunDir.value).multiplyScalar(75),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=180;const c=48;this.sunLight.shadow.camera.left=-c,this.sunLight.shadow.camera.right=c,this.sunLight.shadow.camera.top=c,this.sunLight.shadow.camera.bottom=-c,this.sunLight.shadow.bias=-.0018,this.sunLight.shadow.normalBias=.08,e.add(this.sunLight),e.add(this.sunLight.target),this.hemiLight=new om("#7ce2ff","#164c72",.95),e.add(this.hemiLight),e.add(this.group)}update(e,t,n,i,s){this.skyMesh.position.copy(e),this.cloudGroup.rotation.y+=n*.0055;const a=1-Ie.clamp(i,0,1);this.cloudMat.opacity=a;const r=a>.005;this.cloudGroup.visible=r,this.horizonIslandsGroup.visible=r,this.sunLight.target.position.set(t.x,Math.min(t.y,0),t.z),this.sunLight.position.copy(this.sunLight.target.position).addScaledVector(he.uSunDir.value,72),this.sunLight.target.updateMatrixWorld();const l=Math.exp(-Math.max(0,s)*.025);this.sunLight.intensity=Ie.lerp(2.15,1.55+.55*l,i),this.hemiLight.intensity=Ie.lerp(.92,.88+.22*l,i)}}class n_{group=new Et;maxParticles=520;particles=[];bubbleInst;splashInst;inkInst;planktonPoints;sonarRings=[];dummy=new _t;constructor(){const t=new Float32Array(3450),n=new Float32Array(1150);for(let u=0;u<1150;u++)t[u*3+0]=(Math.random()-.5)*110,t[u*3+1]=-Math.random()*38-.5,t[u*3+2]=(Math.random()-.5)*110,n[u]=Math.random()*Math.PI*2;const i=new St;i.setAttribute("position",new Nt(t,3)),i.setAttribute("aPhase",new Nt(n,1));const s=new ht({transparent:!0,depthWrite:!1,blending:$i,uniforms:{uTime:he.uTime,uCenter:{value:new E},uCameraUnderWater:he.uCameraUnderWater},vertexShader:`
        attribute float aPhase;
        uniform float uTime;
        uniform vec3 uCenter;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          // Wrap cleanly around player in 90m box
          p.x = mod(p.x - uCenter.x + 45.0, 90.0) - 45.0 + uCenter.x;
          p.z = mod(p.z - uCenter.z + 45.0, 90.0) - 45.0 + uCenter.z;
          p.x += sin(uTime * 0.45 + aPhase) * 0.8;
          p.y += cos(uTime * 0.32 + aPhase * 1.3) * 0.5;
          p.z += cos(uTime * 0.40 + aPhase * 0.8) * 0.8;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float dist = length(mv.xyz);
          gl_PointSize = clamp((135.0 / max(dist, 1.5)) * (0.65 + 0.35 * sin(uTime * 1.8 + aPhase)), 1.5, 9.0);
          vAlpha = smoothstep(46.0, 10.0, dist) * smoothstep(0.0, -0.8, p.y) * (0.45 + 0.35 * sin(uTime * 1.4 + aPhase));
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uCameraUnderWater;
        varying float vAlpha;
        void main() {
          float uwMix = clamp(uCameraUnderWater, 0.0, 1.0);
          if (uwMix < 0.01) discard;
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          float glow = smoothstep(0.5, 0.08, d);
          vec3 col = mix(vec3(0.45, 0.94, 1.0), vec3(1.0, 0.96, 0.78), glow * 0.45);
          gl_FragColor = vec4(col, glow * vAlpha * 0.65 * uwMix);
        }
      `});this.planktonPoints=new Ad(i,s),this.planktonPoints.frustumCulled=!1,this.group.add(this.planktonPoints);const a=new Vn(1,10,8),r=new Ji({color:"#d8fbff",emissive:"#6ce8ff",emissiveIntensity:.45,transparent:!0,opacity:.72,fog:!1}),l=new ln({color:"#cceeff",transparent:!0,opacity:.76,fog:!1}),c=new Ji({color:"#1b1638",emissive:"#26184c",emissiveIntensity:.25,transparent:!0,opacity:.82,fog:!1});this.bubbleInst=new hi(a,r,this.maxParticles),this.splashInst=new hi(a,l,this.maxParticles),this.inkInst=new hi(a,c,96);for(const u of[this.bubbleInst,this.splashInst,this.inkInst])u.frustumCulled=!1,u.count=0,this.group.add(u);for(let u=0;u<this.maxParticles;u++)this.particles.push({active:!1,pos:new E,vel:new E,age:0,life:1,size:.1,kind:"bubble"});const h=new Po(1,.045,10,48);for(let u=0;u<4;u++){const d=new ln({color:"#88f8ff",transparent:!0,opacity:0,blending:$i,depthWrite:!1,fog:!1}),f=new We(h,d);f.visible=!1,this.group.add(f),this.sonarRings.push({mesh:f,age:0,life:1.4,active:!1})}}spawn(e,t,n,i,s){for(let a=0;a<this.maxParticles;a++){const r=this.particles[a];if(!r.active){r.active=!0,r.kind=e,r.pos.copy(t),r.vel.copy(n),r.size=i,r.age=0,r.life=s;return}}}spawnBubble(e,t,n=.09,i=2.4){const s=t?t.clone():new E((Math.random()-.5)*.6,.9+Math.random()*1.1,(Math.random()-.5)*.6);this.spawn("bubble",e,s,n,i)}spawnSplashBurst(e,t=1){const n=Math.round(20*t);for(let s=0;s<n;s++){const a=Math.random()*Math.PI*2,r=(1.6+Math.random()*4.2)*t,l=new E(Math.cos(a)*r,(2.8+Math.random()*4.4)*t,Math.sin(a)*r),c=e.clone();c.y=Math.max(c.y,.08),this.spawn("splash",c,l,(.045+Math.random()*.065)*Math.min(t,1.25),.65+Math.random()*.5)}const i=Math.round(14*t);for(let s=0;s<i;s++){const a=e.clone();a.x+=(Math.random()-.5)*1.8,a.y=-.3-Math.random()*1.4,a.z+=(Math.random()-.5)*1.8,this.spawnBubble(a,new E((Math.random()-.5)*1.4,-1.2+Math.random()*.8,(Math.random()-.5)*1.4),.08+Math.random()*.1,1.8+Math.random())}}spawnInkCloud(e){for(let t=0;t<22;t++){const i=new E(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(.8+Math.random()*2.2);this.spawn("ink",e.clone(),i,.18+Math.random()*.28,2.2+Math.random()*1.3)}}spawnSonarRing(e,t,n="#7cf8ff"){for(const i of this.sonarRings)if(!i.active){i.active=!0,i.age=0,i.life=1.35,i.mesh.visible=!0,i.mesh.position.copy(e),i.mesh.lookAt(e.clone().add(t)),i.mesh.scale.setScalar(.4),i.mesh.material.color.set(n);return}}update(e,t,n){this.planktonPoints.material.uniforms.uCenter.value.copy(t);let i=0,s=0,a=0;for(let r=0;r<this.maxParticles;r++){const l=this.particles[r];if(!l.active)continue;if(l.age+=e,l.age>=l.life){l.active=!1;continue}const c=l.age/l.life;if(l.kind==="bubble"){if(l.vel.y+=(2.4-l.vel.y)*e*1.8,l.vel.x*=Math.exp(-e*1.6),l.vel.z*=Math.exp(-e*1.6),l.pos.addScaledVector(l.vel,e),l.pos.x+=Math.sin(l.age*7+r)*e*.25,l.pos.y>-.05){l.active=!1;continue}const h=l.size*Math.sin(Math.min(c*4.5,1)*Math.PI*.5)*(1-Math.max(0,c-.75)*4);this.dummy.position.copy(l.pos),this.dummy.scale.setScalar(Math.max(h,.001)),this.dummy.updateMatrix(),this.bubbleInst.setMatrixAt(i++,this.dummy.matrix)}else if(l.kind==="splash"){if(l.vel.y-=14.5*e,l.pos.addScaledVector(l.vel,e),l.pos.y<-.2&&l.vel.y<0){l.active=!1;continue}if(n&&l.pos.distanceToSquared(n)<4.8)continue;const h=l.size*(1-c*.72);this.dummy.position.copy(l.pos),this.dummy.scale.set(h*.85,h*1.25,h*.85),this.dummy.updateMatrix(),this.splashInst.setMatrixAt(s++,this.dummy.matrix)}else if(l.kind==="ink"&&a<96){l.vel.multiplyScalar(Math.exp(-e*1.4)),l.vel.y+=e*.15,l.pos.addScaledVector(l.vel,e);const h=l.size*(.6+c*2.2)*(1-c*c);this.dummy.position.copy(l.pos),this.dummy.scale.setScalar(Math.max(h,.001)),this.dummy.updateMatrix(),this.inkInst.setMatrixAt(a++,this.dummy.matrix)}}this.bubbleInst.count=i,this.bubbleInst.instanceMatrix.needsUpdate=!0,this.splashInst.count=s,this.splashInst.instanceMatrix.needsUpdate=!0,this.inkInst.count=a,this.inkInst.instanceMatrix.needsUpdate=!0;for(const r of this.sonarRings){if(!r.active)continue;if(r.age+=e,r.age>=r.life){r.active=!1,r.mesh.visible=!1;continue}const l=r.age/r.life,c=.5+l*18;r.mesh.scale.setScalar(c);const h=r.mesh.material;h.opacity=Math.sin(l*Math.PI)*.75*(1-l*.5)}}}const Mn=-100,bn=34,Wl=-16.5,So=11.5,pu=Math.hypot(100,34),tn=[100/pu,0,-34/pu],i_=3.9,Ga=-17.2,Ra=-19,Hr=21,s_=17,Gr=[Mn+tn[0]*22.5,Ga,bn+tn[2]*22.5];function Xl(o,e,t){const n=Math.max(0,Math.min(1,.5+.5*(e-o)/t));return e*(1-n)+o*n-t*n*(1-n)}const o_=(o,e,t)=>-Xl(-o,-e,t);function Ln(o,e,t){const n=o-Mn,i=t-bn,s=e,a=Math.hypot(n,i),r=.95*Math.sin(n*.31+i*.23)*Math.cos(i*.29-s*.17)+.5*Math.sin(n*.61-s*.42+i*.53)+.28*Math.cos(s*.9+n*.27-i*.33),l=(s-Ra)/s_,c=(Math.sqrt((n/Hr)**2+l*l+(i/Hr)**2)-1)*15,h=Math.max(a-(Hr-.6+.36*(Ra-s)),s-Ra),u=Xl(c,h,3)+r*.8,d=s-Wl,f=.45*Math.sin(n*.52+s*.44)*Math.cos(i*.5-s*.37)+.22*Math.sin(n*1.1-i*.97+s*.8),p=Math.sqrt(n*n+d*d+i*i)-So+f,v=Math.max(7,Math.min(34,n*tn[0]+i*tn[2])),m=n-tn[0]*v,g=i-tn[2]*v,_=1+.3*Math.max(0,Math.min(1,(v-17)/6)),M=Math.hypot(m,(s-Ga)*1.12,g)-i_*_+f*.6,x=Xl(p,M,2.4);return o_(u,-x,1.2)}function mu(o,e,t,n=[0,0,0]){const s=Ln(o+.12,e,t)-Ln(o-.12,e,t),a=Ln(o,e+.12,t)-Ln(o,e-.12,t),r=Ln(o,e,t+.12)-Ln(o,e,t-.12),l=Math.hypot(s,a,r)||1;return n[0]=s/l,n[1]=a/l,n[2]=r/l,n}const gu=(o,e,t)=>{const n=Math.max(0,Math.min(1,(t-o)/(e-o)));return n*n*(3-2*n)};function a_(o,e,t){const n=Math.hypot(o-Mn,e-bn);if(n>30)return t;const i=1-gu(9.5,14.5,n);let s=t*(1-i)+-25.6*i;const a=1-gu(16,30,n),r=-22.5;return s>r&&(s=s*(1-a)+r*a),s}const vu=Math.cos(oi),xu=Math.sin(oi),ho=440;function Vr(o,e,t){const n=Math.max(0,Math.min(1,(t-o)/(e-o)));return n*n*(3-2*n)}function je(o,e){const t=Math.hypot(o,e);let i=-9.6-Vr(-12,48,e-o*.25)*9.2;const s=Math.sin(o*.038)*Math.cos(e*.036)*2.2+Math.sin(o*.095+e*.082)*.95+Math.cos(o*.021-e*.028)*1.8;if(i+=s,i<-7.5){const ee=Math.sin(i*.65)*.85;i+=ee}const a=(o+54)*.92,r=(e-46)*1.08,l=a*a+r*r,c=-22.5*Math.exp(-l/1089);i+=c;const h=((o+36)/16)**2+((e-12)/28)**2;i-=9.5*Math.exp(-h);const u=((o-58)**2+(e-32)**2)/676,d=Math.exp(-u);i=i*(1-d*.72)+-21.5*(d*.72);const f=4.2*Math.exp(-(((o+4)**2+(e+6)**2)/400)),p=4.6*Math.exp(-(((o-10)**2+(e+42)**2)/576)),v=13.5*Math.exp(-(((o+68)**2+(e-4)**2)/225)),m=9.2*Math.exp(-(((o+8)**2+(e-22)**2)/196));i+=f+p+v+m;const g=((o-42)/18.5)**2+((e+40)/17.5)**2;i+=19.5*Math.exp(-g*1.25);const _=Math.exp(-(((o-42)**2+(e+40)**2)/(10.5*10.5)));i=i*(1-_*.78)+8.6*(_*.78);const M=Math.exp(-(((o-32)**2+(e+30)**2)/(5.5*5.5)));i=i*(1-M*.55)+4.2*(M*.55);const x=((o+49)/18)**2+((e+24)/16.5)**2,S=((o+42)/12)**2+((e+36)/10.5)**2,w=((o+31)/11)**2+((e+22)/11)**2;i+=16.2*Math.exp(-x*1.25)+8*Math.exp(-S*1.35)-3.6*Math.exp(-w*1.4);const T=Math.exp(-(((o+44)**2+(e+23)**2)/36));i=i*(1-T*.65)+4.4*(T*.65);const A=((o-15.5)/29)**2+((e-60.5)/27)**2,b=((o-14)/16.5)**2+((e-62)/15.5)**2,y=((o-23)/11.5)**2+((e-54.5)/11)**2;i+=19.2*Math.exp(-A*1.1)+9.2*Math.exp(-b*1.25)+4.8*Math.exp(-y*1.3);const C=((o+24)/13.5)**2+((e+68)/11.5)**2;i+=13.4*Math.exp(-C*1.25);const I=o-At,L=e-Ct,O=Math.hypot(I,L),z=1-Vr(21,32,O);z>.001&&i<-22.5&&(i=i*(1-z)+-22.5*z);const k=I*vu-L*xu,N=I*xu+L*vu,F=Math.exp(-((O/16)**2)*1.5),H=Math.exp(-((k/7.5)**2+((N-19)/10.5)**2)*1.35),W=Math.max(F*.78,H*.68);if(W>.001&&i>-11.5&&(i=i*(1-W)+-11.5*W),O<12.5){const ee=(k/3.25)**2+((N+5.75)/2.35)**2,J=Math.exp(-ee*1.9);J>.001&&(i=i*(1-J)+.75*J)}i=a_(o,e,i);const j=Vr(148,215,t);return i=i*(1-j)+-26*j,Math.max(-37.5,Math.min(14.5,i))}class r_{group=new Et;geysers=[];obstacles=[];kelpMat;sunbeamMeshes=[];constructor(){this.bakeHeightMapTexture(),this.buildTerrain(),this.buildVolumetricSunbeams(),this.buildKelpForest(),this.buildGeysers()}bakeHeightMapTexture(){const t=new Uint8Array(262144);for(let i=0;i<256;i++){const s=(i/255-.5)*ho;for(let a=0;a<256;a++){const r=(a/255-.5)*ho,l=je(r,s),c=Math.max(0,Math.min(1,(l+40)/64)),h=Math.round(c*65535),u=h>>8&255,d=h&255,f=(i*256+a)*4;t[f+0]=u,t[f+1]=d,t[f+2]=0,t[f+3]=255}}const n=new zs(t,256,256,Pt);n.minFilter=Mt,n.magFilter=Mt,n.wrapS=wn,n.wrapT=wn,n.needsUpdate=!0,he.uHeightMap.value=n,he.uWorldSize.value=ho}buildTerrain(){const t=new En(ho,ho,220,220);t.rotateX(-Math.PI/2);const n=t.attributes.position;for(let a=0;a<n.count;a++){const r=n.getX(a),l=n.getZ(a);n.setY(a,je(r,l))}t.computeVertexNormals();const i=new ht({uniforms:{uTime:he.uTime,uSunDir:he.uSunDir,uUnderwaterFogColor:he.uUnderwaterFogColor,uDeepFogColor:he.uDeepFogColor,uSkyFogColor:he.uSkyFogColor,uCameraUnderWater:he.uCameraUnderWater,uCausticsIntensity:he.uCausticsIntensity},vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uUnderwaterFogColor;
        uniform vec3 uDeepFogColor;
        uniform vec3 uSkyFogColor;
        uniform float uCameraUnderWater;
        uniform float uCausticsIntensity;

        varying vec3 vWorldPos;
        varying vec3 vNormal;

        float caustics(vec2 p, float t) {
          vec2 p1 = p * 0.34 + vec2(t * 0.13, t * 0.08);
          vec2 p2 = p * 0.44 - vec2(t * 0.10, -t * 0.12);
          float a = sin(p1.x * 2.1 + sin(p1.y * 1.7 + t * 0.85));
          float b = sin(p2.y * 2.3 + cos(p2.x * 1.9 - t * 0.72));
          float c = sin((p1.x + p2.y) * 1.5 - t * 0.6);
          return pow(clamp(1.0 - abs(a + b + c * 0.55) * 0.52, 0.0, 1.0), 3.0);
        }

        void main() {
          vec3 N = normalize(vNormal);
          vec3 L = normalize(uSunDir);
          float h = vWorldPos.y;
          float slope = 1.0 - clamp(N.y, 0.0, 1.0);
          float grain = sin(vWorldPos.x * 0.48) * cos(vWorldPos.z * 0.48) * 0.5 + 0.5;
          float fineGrain = sin(vWorldPos.x * 1.9 + vWorldPos.z * 1.4) * 0.5 + 0.5;

          vec3 albedo;
          float isLand = smoothstep(-0.25, 0.35, h);

          // === UNDERWATER SEABED BIOME COLORS ===
          float depth = max(0.0, -h);
          float rip = sin(vWorldPos.x * 1.35 + vWorldPos.z * 0.85 + sin(vWorldPos.z * 0.35) * 2.5);
          vec3 Nuw = normalize(N + vec3(rip * 0.075, 0.0, rip * 0.055));

          vec3 shallowSand = vec3(0.76, 0.68, 0.47);
          vec3 midSand     = vec3(0.30, 0.55, 0.56);
          vec3 deepSand    = vec3(0.11, 0.25, 0.42);
          vec3 abyssFloor  = vec3(0.06, 0.12, 0.27);
          vec3 reefRock    = vec3(0.24, 0.38, 0.48);
          vec3 reefMoss    = vec3(0.22, 0.52, 0.43);
          vec3 trenchCliff = vec3(0.10, 0.17, 0.32);

          vec3 sandCol = mix(shallowSand, midSand, smoothstep(4.5, 14.0, depth));
          sandCol = mix(sandCol, deepSand, smoothstep(13.0, 23.0, depth));
          sandCol = mix(sandCol, abyssFloor, smoothstep(22.0, 34.0, depth));
          sandCol += (rip * 0.028 + (grain - 0.5) * 0.036) * (1.0 - smoothstep(18.0, 30.0, depth) * 0.6);

          vec3 uwSlopeCol = mix(reefRock, reefMoss, smoothstep(0.16, 0.38, slope + grain * 0.15));
          uwSlopeCol = mix(uwSlopeCol, trenchCliff, smoothstep(16.0, 28.0, depth));
          vec3 uwAlbedo = mix(sandCol, uwSlopeCol, smoothstep(0.12, 0.34, slope));

          // === ABOVE-WATER TROPICAL JAPANESE ISLAND BIOME COLORS ===
          vec3 wetBeach   = vec3(0.66, 0.56, 0.38);
          vec3 dryBeach   = vec3(0.92, 0.84, 0.61);
          vec3 botwGrass1 = vec3(0.34, 0.69, 0.31);
          vec3 botwGrass2 = vec3(0.49, 0.78, 0.34);
          // Warm sunlit BotW coastal sandstone/limestone cliff rock (never cool/purplish!)
          vec3 cliffWarm  = vec3(0.66, 0.60, 0.49);
          vec3 cliffShade = vec3(0.50, 0.47, 0.39);

          vec3 beachCol = mix(wetBeach, dryBeach, smoothstep(0.05, 0.95, h));
          vec3 grassCol = mix(botwGrass1, botwGrass2, clamp(grain * 0.7 + fineGrain * 0.3, 0.0, 1.0));
          vec3 landTop  = mix(beachCol, grassCol, smoothstep(1.45, 2.75, h + (grain - 0.5) * 0.35));
          float strata  = sin(h * 2.1 + grain * 2.2) * 0.5 + 0.5;
          vec3 rockCol  = mix(cliffShade, cliffWarm, strata);
          // Protect the golden beach line (h < 1.7m) so steep island slopes NEVER erase the shoreline sand!
          float rockMask = smoothstep(0.32, 0.56, slope) * smoothstep(1.65, 3.2, h);
          vec3 landAlbedo = mix(landTop, rockCol, rockMask);

          albedo = mix(uwAlbedo, landAlbedo, isLand);
          vec3 Nuse = normalize(mix(Nuw, N, isLand));

          // Soft-stepped BotW cel-shading
          float ndl = dot(Nuse, L) * 0.5 + 0.5;
          float cel = smoothstep(0.32, 0.42, ndl) * 0.38 + smoothstep(0.68, 0.78, ndl) * 0.16 + 0.44;
          vec3 col = albedo * cel;

          // Cool ocean/sky shadow tinting (cerulean shadow underwater, crisp sky-blue shadow on islands!)
          vec3 shadowMult = mix(vec3(0.70, 0.88, 1.16), vec3(0.78, 0.86, 1.06), isLand);
          col = mix(col * shadowMult, col, smoothstep(0.32, 0.58, ndl));

          // Animated underwater caustics (ONLY below waterline y < 0.15!)
          if (h < 0.25) {
            float submerge = smoothstep(0.20, -0.35, h);
            vec2 cUV = vWorldPos.xz - L.xz * (h / max(L.y, 0.25));
            float c1 = caustics(cUV, uTime);
            float c2 = caustics(cUV * 1.48 + vec2(4.2, -1.9), uTime * 1.16);
            float depthFade = exp(-depth * 0.055);
            float cVal = (c1 * 0.70 + c2 * 0.42) * submerge * depthFade * smoothstep(0.2, 0.85, Nuse.y) * uCausticsIntensity;
            col += vec3(0.46, 0.90, 0.96) * cVal * 0.54;
          }

          // Subtle wet-shoreline specular sheen on beach waves edge!
          if (h > -0.1 && h < 0.85) {
            float wetBand = (1.0 - smoothstep(0.05, 0.85, h)) * smoothstep(-0.1, 0.05, h);
            vec3 V = normalize(cameraPosition - vWorldPos);
            vec3 H = normalize(L + V);
            float wetSpec = pow(max(dot(N, H), 0.0), 36.0) * wetBand * 0.32;
            col += vec3(1.0, 0.97, 0.88) * wetSpec;
          }

          // Stylized Dual-Regime Depth & Sky Fog (smoothly blended across live waterline!)
          float dist = length(cameraPosition - vWorldPos);
          float uwMix = clamp(uCameraUnderWater, 0.0, 1.0);
          vec3 aboveCol = col;
          if (h >= -0.05) {
            // Crisp sunlit BotW coastal sky fog on islands!
            float f = 1.0 - exp(-pow(dist * 0.0030, 1.55));
            aboveCol = mix(col, uSkyFogColor, clamp(f, 0.0, 0.88));
          } else {
            // Underwater terrain viewed down through the surface
            float f = 1.0 - exp(-pow(dist * 0.0095, 1.35));
            aboveCol = mix(col, vec3(0.05, 0.36, 0.58), clamp(f, 0.0, 0.96));
          }
          float dRatio = clamp((depth - 4.0) / 30.0, 0.0, 1.0);
          vec3 uwFog = mix(uUnderwaterFogColor, uDeepFogColor, dRatio);
          float uwF = 1.0 - exp(-pow(dist * 0.0138, 1.48));
          vec3 underCol = mix(col, uwFog, clamp(uwF, 0.0, 1.0));
          col = mix(aboveCol, underCol, uwMix);

          gl_FragColor = vec4(col, 1.0);
        }
      `}),s=new We(t,i);s.receiveShadow=!0,this.group.add(s)}buildVolumetricSunbeams(){const e=new Os(1.1,4.8,28,12,1,!0),t=new ht({transparent:!0,depthWrite:!1,blending:$i,side:Vt,uniforms:{uTime:he.uTime,uCameraUnderWater:he.uCameraUnderWater},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uCameraUnderWater;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        void main() {
          if (uCameraUnderWater < 0.05) discard;
          vec3 V = normalize(cameraPosition - vWorldPos);
          float edgeSoft = pow(abs(dot(normalize(vNormal), V)), 1.65);
          float vertFade = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
          float shimmer = 0.65 + 0.35 * sin(vUv.x * 18.84 + uTime * 0.9 + vWorldPos.x * 0.12);
          float distFade = smoothstep(105.0, 18.0, length(cameraPosition - vWorldPos));
          float alpha = edgeSoft * vertFade * shimmer * distFade * 0.105 * uCameraUnderWater;
          vec3 col = mix(vec3(0.42, 0.95, 1.0), vec3(1.0, 0.98, 0.84), vUv.y * 0.55);
          gl_FragColor = vec4(col, alpha);
        }
      `}),n=he.uSunDir.value,i=new E(0,1,0).cross(n).normalize(),s=Math.acos(Math.min(1,Math.max(-1,n.y)))*.55;let a=0;for(let r=0;r<60&&a<32;r++){const l=r*2.39996,c=6+Math.sqrt(r)*16.5,h=Math.cos(l)*c,u=Math.sin(l)*c;if(je(h,u)>-4.5||Math.hypot(h-At,u-Ct)<27.5||Math.hypot(h-Mn,u-bn)<30)continue;const d=new We(e,t);d.position.set(h,-12.5,u),d.quaternion.setFromAxisAngle(i,-s);const f=.75+r%5*.28;d.scale.set(f,1+r%3*.22,f),d.renderOrder=8,this.sunbeamMeshes.push(d),this.group.add(d),a++}}buildKelpForest(){const t=new En(.46,8.5,2,14);t.translate(0,4.25,0);const n=t.attributes.position;for(let u=0;u<n.count;u++){const f=n.getY(u)/8.5,p=Math.sin(Math.min(1,f*.92+.08)*Math.PI)*1.15;n.setX(u,n.getX(u)*p),n.setZ(u,Math.sin(f*Math.PI*3.2)*.15)}t.computeVertexNormals(),this.kelpMat=new ht({side:Vt,uniforms:{uTime:he.uTime,uSunDir:he.uSunDir,uUnderwaterFogColor:he.uUnderwaterFogColor,uDeepFogColor:he.uDeepFogColor,uCameraUnderWater:he.uCameraUnderWater},vertexShader:`
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vec3 p = position;
          float h = clamp(uv.y, 0.0, 1.0);
          float phase = instanceMatrix[3][0] * 0.25 + instanceMatrix[3][2] * 0.31;
          p.x += sin(uTime * 1.25 + phase + h * 3.8) * 0.72 * h * h;
          p.z += cos(uTime * 0.95 + phase * 1.3 + h * 3.2) * 0.50 * h * h;

          vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
          vWorldPos = wp.xyz;
          vNormal = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uSunDir;
        uniform vec3 uUnderwaterFogColor;
        uniform vec3 uDeepFogColor;
        uniform float uCameraUnderWater;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        void main() {
          float depth = max(0.0, -vWorldPos.y);
          vec3 shallowKelp = mix(vec3(0.11, 0.42, 0.34), vec3(0.46, 0.80, 0.42), pow(vUv.y, 0.85));
          vec3 deepKelp    = mix(vec3(0.06, 0.28, 0.36), vec3(0.22, 0.66, 0.56), pow(vUv.y, 0.85));
          vec3 baseCol = mix(shallowKelp, deepKelp, smoothstep(14.0, 28.0, depth));

          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L = normalize(uSunDir);
          float backlit = pow(max(dot(-V, L), 0.0), 3.0) * 0.42 * exp(-depth * 0.04);
          float cel = smoothstep(-0.2, 0.5, abs(dot(normalize(vNormal), L))) * 0.38 + 0.66;
          vec3 col = baseCol * cel + vec3(0.45, 0.90, 0.52) * backlit * vUv.y;

          float dist = length(cameraPosition - vWorldPos);
          float uwMix = clamp(uCameraUnderWater, 0.0, 1.0);
          if (uwMix > 0.005) {
            float dRatio = clamp((depth - 4.0) / 30.0, 0.0, 1.0);
            vec3 uwFog = mix(uUnderwaterFogColor, uDeepFogColor, dRatio);
            float f = 1.0 - exp(-pow(dist * 0.0138, 1.48));
            col = mix(col, uwFog, clamp(f, 0.0, 0.96) * uwMix);
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `});const i=1160,s=new hi(t,this.kelpMat,i),a=new _t,r=[{x:-34,z:22,r:22},{x:-58,z:30,r:20},{x:-64,z:4,r:18},{x:-8,z:22,r:16},{x:42,z:24,r:22},{x:24,z:48,r:18},{x:-16,z:-38,r:18},{x:82,z:-24,r:22},{x:-84,z:-36,r:22},{x:-24,z:92,r:22},{x:76,z:68,r:22},{x:18,z:-92,r:20}];let l=1337;const c=()=>(l=l*16807%2147483647,(l-1)/2147483646);let h=0;for(let u=0;u<i*2&&h<i;u++){const d=r[u%r.length],f=c()*Math.PI*2,p=Math.sqrt(c())*d.r,v=d.x+Math.cos(f)*p,m=d.z+Math.sin(f)*p,g=je(v,m);if(g>-3.8||Math.hypot(v-At,m-Ct)<27||Math.hypot(v-Mn,m-bn)<30)continue;const _=Math.max(.45,Math.min(2.05,(-g-1.8)/8.5));a.position.set(v,g-.15,m),a.rotation.set((c()-.5)*.14,c()*Math.PI*2,(c()-.5)*.14),a.scale.set(.8+c()*.7,_*(.52+c()*.5),1),a.updateMatrix(),s.setMatrixAt(h++,a.matrix)}s.count=h,s.instanceMatrix.needsUpdate=!0,s.frustumCulled=!1,this.group.add(s)}buildGeysers(){const e=[new E(6,0,-14),new E(-24,0,-4),new E(-52,0,44),new E(-42,0,54),new E(46,0,26)],t=new Vn(1,14,10),n=t.attributes.position;for(let c=0;c<n.count;c++){const h=n.getX(c),u=n.getY(c),d=n.getZ(c),f=1+.18*Math.sin(h*3.4+u*2.6)*Math.cos(d*3.1);n.setXYZ(c,h*f,u*f*.72,d*f)}t.computeVertexNormals();const i=new Xi({color:"#4f6b78"}),s=new Xi({color:"#1d3242"}),a=new Et;let r=9182;const l=()=>(r=r*16807%2147483647,(r-1)/2147483646);for(const c of e){if(c.y=je(c.x,c.z),c.y>-4)continue;const h=new We(t,s);h.position.set(c.x,c.y+.12,c.z),h.scale.set(.75,.35,.75),a.add(h);for(let u=0;u<6;u++){const d=u/6*Math.PI*2+(l()-.5)*.35,f=.72+l()*.38,p=new We(t,i),v=.52+l()*.42,m=.42+l()*.48,g=.52+l()*.42;p.position.set(c.x+Math.cos(d)*f,c.y+m*.28,c.z+Math.sin(d)*f),p.rotation.set((l()-.5)*.4,l()*Math.PI*2,(l()-.5)*.4),p.scale.set(v,m,g),a.add(p)}this.geysers.push({pos:c.clone(),radius:3,emitTimer:Math.random()*.2})}Sn(a,{outlineThickness:.02,rimStrength:.45,causticsScale:.78}),this.group.add(a)}async loadProps(e){const[t,n,i,s,a,r,l,c,h,u,d,f]=await Promise.all([e.loadAsync("models/coral_staghorn.glb"),e.loadAsync("models/coral_table.glb"),e.loadAsync("models/coral_brain.glb"),e.loadAsync("models/ruin_arch.glb"),e.loadAsync("models/deep_glow_coral.glb"),e.loadAsync("models/palm_tree_a.glb"),e.loadAsync("models/palm_tree_b.glb"),e.loadAsync("models/japanese_torii.glb"),e.loadAsync("models/japanese_shrine.glb"),e.loadAsync("models/stone_lantern.glb"),e.loadAsync("models/sakura_tree.glb"),e.loadAsync("models/wooden_pier.glb")]),p=(H,W,j,ee={})=>{const J=H.clone(!0);Sn(J,{outlineThickness:ee.outline??.018,tintColor:ee.tint,rimStrength:.58,causticsScale:ee.caustics??.72});const G=ee.fixedY!==void 0?ee.fixedY:je(W,j)+(ee.yOffset??0);return J.position.set(W,G,j),J.rotation.set(ee.tiltX??0,ee.rotY??0,ee.tiltZ??0),J.scale.setScalar(ee.scale??1),this.group.add(J),ee.obstacleRadius&&ee.obstacleRadius>0&&this.obstacles.push({pos:new E(W,G+ee.obstacleRadius*.7,j),radius:ee.obstacleRadius}),J},v=[{x:At,z:Ct,r:29.5},{x:Mn,z:bn,r:31}],m=(H,W)=>v.every(j=>Math.hypot(H-j.x,W-j.z)>=j.r),g=18,_=-18,M=je(g,_);p(c.scene,g,_,{fixedY:Math.min(-2.2,M+.6),rotY:-Math.PI*.25,scale:1.36,outline:.028,caustics:.45}),v.push({x:g,z:_,r:9}),p(h.scene,42.5,-40.5,{yOffset:-.1,rotY:-Math.PI*.75,scale:1.16,outline:.022,caustics:0}),v.push({x:42.5,z:-40.5,r:7.5}),p(c.scene,32,-30,{yOffset:.15,rotY:-Math.PI*.25,scale:.56,outline:.02,caustics:0}),v.push({x:32,z:-30,r:5.2});const x=[[27.2,-31.8,.4],[33.8,-25.2,.4],[35.2,-38.5,-.5],[39.8,-33.2,-.5],[48.5,-44,1.2]];for(const[H,W,j]of x)je(H,W)>.35&&m(H,W)&&(p(u.scene,H,W,{yOffset:-.08,rotY:j,scale:.92,outline:.015,caustics:0}),v.push({x:H,z:W,r:2.2}));const S=[[30,-44,2.4,1.08,!0],[36,-50,1.2,1.16,!1],[48,-30,-.7,1.04,!0],[53,-38,-1.5,1.12,!1],[50,-47,-2.4,.98,!0],[27,-38,2,.96,!1],[44,-52,.2,1.08,!0]];for(const[H,W,j,ee,J]of S)je(H,W)<.45||!m(H,W)||p(J?r.scene:l.scene,H,W,{yOffset:-.25,rotY:j,scale:ee,outline:.02,caustics:0});p(d.scene,48.5,-35.5,{yOffset:-.25,rotY:.6,scale:1.08,outline:.02,caustics:0}),p(d.scene,37.5,-46.5,{yOffset:-.25,rotY:2.3,scale:.98,outline:.02,caustics:0}),p(f.scene,-38.8,-23,{fixedY:.15,rotY:Math.PI*.48,scale:1.12,outline:.018,caustics:.3}),v.push({x:-38.8,z:-23,r:5}),p(c.scene,-44.2,-23,{yOffset:.12,rotY:Math.PI*.48,scale:.56,outline:.02,caustics:0}),v.push({x:-44.2,z:-23,r:5.5});for(const[H,W]of[[-39.2,-26.8],[-39.2,-19.2],[-51.5,-21.5]])je(H,W)>.35&&m(H,W)&&(p(u.scene,H,W,{yOffset:-.08,scale:.88,outline:.015,caustics:0}),v.push({x:H,z:W,r:2.2}));const w=[[-45,-14,-.4,1.14,!0],[-52,-16,-1.2,1.04,!1],[-57,-24,-2.5,1.18,!0],[-54,-32,2.2,1.06,!1],[-47,-35,1.4,1.12,!0],[-40,-36,.8,.98,!1],[-52,-25,.3,1.22,!0],[-39,-31,.2,.94,!1]];for(const[H,W,j,ee,J]of w)je(H,W)<.35||!m(H,W)||p(J?r.scene:l.scene,H,W,{yOffset:-.25,rotY:j,scale:ee,outline:.02,caustics:0});p(d.scene,13.5,62.5,{yOffset:-.35,rotY:.4,scale:1.25,outline:.022,caustics:0}),p(d.scene,18.5,58,{yOffset:-.35,rotY:2.1,scale:1.02,outline:.02,caustics:0}),p(d.scene,9.5,65.5,{yOffset:-.35,rotY:-1.3,scale:.92,outline:.02,caustics:0}),p(u.scene,14.5,55.2,{yOffset:-.1,scale:1.02,outline:.015,caustics:0});const T=[[7,56,2.4,1.06,!0],[23,55,-.7,1.02,!1],[18,68,-1.9,1.14,!0],[26,52,-.2,.92,!1]];for(const[H,W,j,ee,J]of T)je(H,W)<.5||p(J?r.scene:l.scene,H,W,{yOffset:-.3,rotY:j,scale:ee,outline:.02,caustics:0});for(const[H,W,j,ee,J]of[[-23,-67,.5,1.08,!0],[-26,-69,3.3,.95,!1],[-21,-70,-1.1,.88,!0]])je(H,W)>.2&&p(J?r.scene:l.scene,H,W,{yOffset:-.2,rotY:j,scale:ee,outline:.02,caustics:0});p(u.scene,-24.5,-64.5,{yOffset:-.1,scale:.85,outline:.015,caustics:0});const A=["#ff7486","#ff9d5c","#ffd166","#c77dff","#4dd9c0","#ff6fa5","#7be3f6"];let b=4242;const y=()=>(b=b*16807%2147483647,(b-1)/2147483646),C=[{x:-12,z:-12,r:20,n:22},{x:10,z:-38,r:22,n:22},{x:14,z:14,r:20,n:18},{x:-14,z:18,r:18,n:16},{x:-66,z:4,r:16,n:18},{x:76,z:-48,r:22,n:20},{x:86,z:-6,r:22,n:18},{x:-48,z:-78,r:20,n:18},{x:-78,z:-44,r:22,n:18},{x:44,z:80,r:22,n:18},{x:-14,z:88,r:20,n:16},{x:20,z:-90,r:20,n:16}],I=[t.scene,n.scene,i.scene];for(const H of C)for(let W=0;W<H.n;W++){const j=y()*Math.PI*2,ee=2.2+Math.sqrt(y())*H.r,J=H.x+Math.cos(j)*ee,G=H.z+Math.sin(j)*ee,ne=je(J,G);if(ne>-4.3||ne<-18.5||!m(J,G))continue;const le=Math.floor(y()*I.length),Y=A[Math.floor(y()*A.length)],ie=.85+y()*1.45;p(I[le],J,G,{yOffset:-.14,rotY:y()*Math.PI*2,tiltX:(y()-.5)*.18,tiltZ:(y()-.5)*.18,scale:ie,outline:.018,tint:Y,obstacleRadius:ie*(le===0?1:.9),caustics:.82})}const L=["#4df7ff","#d878ff","#58ffba","#ff70c8"];for(let H=0;H<34;H++){const W=y()*Math.PI*2,j=Math.sqrt(y())*32,ee=-52+Math.cos(W)*j,J=44+Math.sin(W)*j;if(je(ee,J)>-17||!m(ee,J))continue;const ne=.9+y()*1.5;p(a.scene,ee,J,{yOffset:-.2,rotY:y()*Math.PI*2,scale:ne,outline:.02,tint:L[H%L.length],obstacleRadius:ne*.8,caustics:.15})}p(c.scene,56,30,{yOffset:.2,rotY:-.65,tiltZ:.08,scale:1.25,outline:.026,tint:"#b86862",caustics:.35});for(const[H,W]of[[50,26],[53,35],[61,27],[63,36]])p(u.scene,H,W,{yOffset:-.1,rotY:y()*Math.PI,tiltX:(y()-.5)*.14,scale:1.05,outline:.018,caustics:.35});const O=[{x:-2,z:-18,rotY:.18,scale:1.32},{x:-48,z:4,rotY:.85,scale:1.48},{x:60,z:36,rotY:-.65,scale:1.45},{x:-58,z:48,rotY:.4,scale:1.65}];for(const H of O)p(s.scene,H.x,H.z,{yOffset:-.45,rotY:H.rotY,scale:H.scale,outline:.032,caustics:.8});const z=new Vn(1,20,14),k=z.attributes.position;for(let H=0;H<k.count;H++){const W=k.getX(H),j=k.getY(H),ee=k.getZ(H),J=1+.16*Math.sin(W*3.1+j*2.4)*Math.cos(ee*2.8);k.setXYZ(H,W*J,j*J*.76,ee*J)}z.computeVertexNormals();const N=new Xi({color:"#4c687a"}),F=new Et;for(let H=0;H<48;H++){const W=H*2.39996+.4,j=14+Math.sqrt(H)*18.5,ee=Math.cos(W)*j,J=Math.sin(W)*j,G=je(ee,J);if(G>-4.5||!m(ee,J))continue;const ne=new We(z,N),le=1.5+y()*3.4,Y=1.1+y()*2.9,ie=1.5+y()*3.2;ne.position.set(ee,G+Y*.22,J),ne.rotation.set(y()*.4,y()*Math.PI*2,y()*.4),ne.scale.set(le,Y,ie),F.add(ne),this.obstacles.push({pos:new E(ee,G+Y*.28,J),radius:Math.max(le,ie)*.78})}Sn(F,{outlineThickness:.025,rimStrength:.45,causticsScale:.8}),this.group.add(F)}update(e,t,n){for(const i of this.geysers)if(i.emitTimer-=e,i.emitTimer<=0){i.emitTimer=.055;const s=Math.random()*Math.PI*2,a=Math.random()*.6,r=new E(i.pos.x+Math.cos(s)*a,i.pos.y+1.25,i.pos.z+Math.sin(s)*a);n.spawnBubble(r,new E((Math.random()-.5)*.5,4.4+Math.random()*2.6,(Math.random()-.5)*.5),.11+Math.random()*.14,4.2)}}}class l_{group=new Et;position=new E(0,-4.4,12);velocity=new E(0,0,-2);forward=new E(0,0,-1);stamina=1;staminaExhausted=!1;isDashing=!1;isAirborne=!1;currentSpeed=0;camYaw=0;camPitch=.16;camDistance=7.4;invertY=!1;sensitivity=1;camDistanceScale=1;lookDX=0;lookDY=0;externalControl=!1;camPosSmooth=new E(0,-2.5,16);camTargetSmooth=new E(0,-4,6);modelRoot=null;bones=new Map;boneRestRot=new Map;keys=new Set;rightMouseDown=!1;leftMouseDown=!1;lastMouseX=0;lastMouseY=0;pointerLocked=!1;activeControl=!1;swimPhase=0;smoothedSwimFreq=3.5;bankAngle=0;pitchAngle=0;yawAngle=Math.PI;barrelRollTimer=0;blinkTimer=2.6;blinkAmount=0;happySquintTimer=0;barkCooldown=0;bubbleTimer=0;dashAudioCooldown=0;wasUnderWater=!0;inChatMode=!1;chatActivity="idle";chatMood="neutral";savedOrbit={yaw:0,pitch:.16,dist:7.4};encounterPartnerPos=null;encounterAnchorPos=null;encounterTargetYaw=null;encounterCamSide=1;fixedChatCamPos=null;fixedChatCamTarget=null;recentEvent="";recentEventTimer=0;callbacks;constructor(e){this.callbacks=e,this.group.position.copy(this.position),this.bindInputListeners()}setControlActive(e){this.activeControl=e,e||(this.keys.clear(),this.rightMouseDown=!1,this.leftMouseDown=!1)}isPointerLocked(){return this.pointerLocked}async load(e){const t=await e.loadAsync("models/yuki_seal.glb");this.modelRoot=t.scene,Sn(this.modelRoot,{outlineThickness:.014,inkColor:"#1a3052",rimStrength:.78,causticsScale:.65}),this.modelRoot.traverse(n=>{if(n.isBone){const i=n;this.bones.set(i.name,i),this.boneRestRot.set(i.name,i.rotation.clone())}}),this.group.add(this.modelRoot),this.group.rotation.order="YXZ",this.group.rotation.y=this.yawAngle}bindInputListeners(){window.addEventListener("keydown",e=>{if(!this.activeControl)return;const t=e.code;this.keys.add(t),(t==="Space"||t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight")&&e.preventDefault(),t==="KeyF"&&this.barkCooldown<=0&&this.triggerBark(),t==="KeyR"&&this.barrelRollTimer<=0&&(this.barrelRollTimer=.75)}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.rightMouseDown=!1,this.leftMouseDown=!1}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement!==null}),window.addEventListener("mousedown",e=>{this.activeControl&&(e.target?.closest("#hud-root")||(e.button===0?(this.leftMouseDown=!0,this.lastMouseX=e.clientX,this.lastMouseY=e.clientY,document.body.classList.add("orbit-dragging")):e.button===2&&(this.rightMouseDown=!0)))}),window.addEventListener("mouseup",e=>{e.button===0&&(this.leftMouseDown=!1,document.body.classList.remove("orbit-dragging")),e.button===2&&(this.rightMouseDown=!1)}),window.addEventListener("contextmenu",e=>{this.activeControl&&e.preventDefault()}),window.addEventListener("mousemove",e=>{if(!this.activeControl)return;let t=0,n=0;if(this.pointerLocked)t=e.movementX,n=e.movementY;else if(this.leftMouseDown)t=e.clientX-this.lastMouseX,n=e.clientY-this.lastMouseY,this.lastMouseX=e.clientX,this.lastMouseY=e.clientY;else return;const i=.0028*this.sensitivity;this.lookDX+=t*i,this.lookDY+=n*i*(this.invertY?-1:1),this.camYaw-=t*i;const s=this.invertY?-1:1;this.camPitch=Ie.clamp(this.camPitch+n*i*s,-.88,1.15)}),window.addEventListener("wheel",e=>{this.activeControl&&(this.camDistance=Ie.clamp(this.camDistance+e.deltaY*.004,4.2,13.5))},{passive:!0})}isKeyDown(e){return this.activeControl&&this.keys.has(e)}isControlActive(){return this.activeControl}getModelRoot(){return this.modelRoot}getBone(e){return this.bones.get(e)}setModelVisible(e){this.modelRoot&&(this.modelRoot.visible=e)}setOrbitFromForward(e){this.camPitch=Ie.clamp(-Math.asin(Ie.clamp(e.y,-1,1)),-.88,1.15),this.camYaw=Math.atan2(-e.x,-e.z)}syncCamera(e){this.camPosSmooth.copy(e.position),e.getWorldDirection(this.camTargetSmooth).multiplyScalar(3).add(e.position)}placeAt(e,t){this.position.copy(e),this.velocity.copy(t),this.group.position.copy(e),t.lengthSq()>.01&&(this.yawAngle=Math.atan2(t.x,t.z)),this.wasUnderWater=!0}updateExternal(e,t,n){this.barkCooldown=Math.max(0,this.barkCooldown-e),this.happySquintTimer=Math.max(0,this.happySquintTimer-e),this.recentEventTimer=Math.max(0,this.recentEventTimer-e),this.barrelRollTimer>0&&(this.barrelRollTimer=Math.max(0,this.barrelRollTimer-e)),this.isDashing=!1,this.isAirborne=!1,this.currentSpeed=1.2+n*6,this.bankAngle=Ie.lerp(this.bankAngle,0,1-Math.exp(-3*e)),this.pitchAngle=Ie.lerp(this.pitchAngle,0,1-Math.exp(-3*e)),this.animateSkeleton(e,t)}get barrelRollPhase(){return this.barrelRollTimer>0?Math.sin((1-this.barrelRollTimer/.75)*Math.PI*.5)*Math.PI*2:0}triggerBark(){this.barkCooldown=.65,this.happySquintTimer=.52,this.recordEvent("You just gave a cheerful seal bark that echoed through the water!"),this.callbacks.onBark(this.position.clone())}recordEvent(e){this.recentEvent=e,this.recentEventTimer=22}getRecentEvent(){return this.recentEventTimer>0&&this.recentEvent?this.recentEvent:void 0}enterChatMode(){this.inChatMode||(this.inChatMode=!0,this.encounterPartnerPos=null,this.encounterAnchorPos=null,this.encounterTargetYaw=null,this.fixedChatCamPos=null,this.fixedChatCamTarget=null,this.chatActivity="idle",this.chatMood="neutral",this.savedOrbit={yaw:this.camYaw,pitch:this.camPitch,dist:this.camDistance},this.keys.clear(),this.rightMouseDown=!1,this.leftMouseDown=!1,document.pointerLockElement&&document.exitPointerLock(),this.happySquintTimer=.38)}enterSealEncounter(e,t,n,i){this.enterChatMode(),this.encounterAnchorPos=e.clone(),this.encounterTargetYaw=t,this.encounterPartnerPos=n;const s=n.x-e.x,a=n.z-e.z,r=Math.max(Math.hypot(s,a),.001),l=-a/r,c=s/r,h=(n.x+e.x)*.5,u=(n.z+e.z)*.5,d=5.4,f=je(h+l*d,u+c*d),p=je(h-l*d,u-c*d),v=e.y-f,m=e.y-p;if(v<1.3&&m>v+.5)this.encounterCamSide=-1;else if(m<1.3&&v>m+.5)this.encounterCamSide=1;else{const g=i.x-h,_=i.z-u;this.encounterCamSide=l*g+c*_>=0?1:-1}}enterObjectChat(e,t,n,i){this.enterChatMode(),this.encounterAnchorPos=e.clone(),this.encounterTargetYaw=t,this.fixedChatCamPos=n.clone(),this.fixedChatCamTarget=i.clone()}exitChatMode(){this.inChatMode&&(this.inChatMode=!1,this.encounterPartnerPos=null,this.encounterAnchorPos=null,this.encounterTargetYaw=null,this.fixedChatCamPos=null,this.fixedChatCamTarget=null,this.chatActivity="idle",this.chatMood="neutral",this.camYaw=this.savedOrbit.yaw,this.camPitch=this.savedOrbit.pitch,this.camDistance=this.savedOrbit.dist)}setChatActivity(e,t="neutral"){this.chatActivity=e,t!==this.chatMood&&(this.chatMood=t,(t==="happy"||t==="excited")&&(this.happySquintTimer=.85),t==="playful"&&this.barrelRollTimer<=0&&(this.barrelRollTimer=.75))}update(e,t,n,i,s,a=[],r,l,c){this.barkCooldown=Math.max(0,this.barkCooldown-e),this.dashAudioCooldown=Math.max(0,this.dashAudioCooldown-e),this.happySquintTimer=Math.max(0,this.happySquintTimer-e),this.recentEventTimer=Math.max(0,this.recentEventTimer-e),this.barrelRollTimer>0&&(this.barrelRollTimer=Math.max(0,this.barrelRollTimer-e));const h=Ja(this.position.x,this.position.z,t);je(this.position.x,this.position.z);const u=this.position.y<=h+.12;this.wasUnderWater&&!u&&this.velocity.y>1.8?(i.spawnSplashBurst(this.position,Math.min(1.6,.75+this.velocity.y*.12)),this.recordEvent("You just leaped right out of the turquoise waves in an exhilarating breach!"),this.callbacks.onSplashBreach(this.position.clone())):!this.wasUnderWater&&u&&this.velocity.y<-1.8&&(i.spawnSplashBurst(this.position,Math.min(1.8,.8+Math.abs(this.velocity.y)*.11)),this.recordEvent("You just plunged back underwater with a big splash!"),this.callbacks.onSplashDive(this.position.clone())),this.wasUnderWater=u,this.isAirborne=!u;let d=0,f=0,p=0,v=!1;if(this.inChatMode){if(this.isDashing=!1,this.velocity.multiplyScalar(Math.exp(-5*e)),this.encounterAnchorPos&&this.encounterTargetYaw!==null){const L=this.encounterAnchorPos.clone();L.y+=Math.sin(t*2)*.08,this.position.lerp(L,1-Math.exp(-3.8*e));let O=this.encounterTargetYaw-this.yawAngle;for(;O>Math.PI;)O-=Math.PI*2;for(;O<-Math.PI;)O+=Math.PI*2;this.yawAngle+=O*(1-Math.exp(-5*e))}else u?this.position.y>-1.75&&this.position.y<.35?this.velocity.y+=(-1.85-this.position.y)*3.2*e:this.velocity.y+=Math.sin(t*2)*.18*e:this.velocity.y-=11*e,this.position.addScaledVector(this.velocity,e);const y=je(this.position.x,this.position.z)+1.05;this.position.y<y&&(this.position.y=y),this.bankAngle=Ie.lerp(this.bankAngle,0,1-Math.exp(-5*e));const C=this.fixedChatCamPos?-.22:-.05;this.pitchAngle=Ie.lerp(this.pitchAngle,C,1-Math.exp(-5*e));const I=this.barrelRollTimer>0?Math.sin((1-this.barrelRollTimer/.75)*Math.PI*.5)*Math.PI*2:0;this.currentSpeed=this.velocity.length(),this.group.position.copy(this.position),this.group.rotation.set(this.pitchAngle,this.yawAngle,this.bankAngle+I,"YXZ"),this.forward.set(0,0,1).applyEuler(this.group.rotation).normalize(),this.animateSkeleton(e,t),this.updateCamera(e,n,l,c);return}this.activeControl?((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(d+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(d-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(f+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(f-=1),(this.keys.has("Space")||this.keys.has("KeyQ"))&&(p+=1),(this.keys.has("KeyC")||this.keys.has("ControlLeft")||this.keys.has("ControlRight"))&&(p-=1),v=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.rightMouseDown):(this.camYaw=Math.sin(t*.16)*.35,this.camPitch=.14+Math.sin(t*.25)*.04,d=.42,f=Math.sin(t*.4)*.22,p=Math.sin(t*.55)*.15);const m=Math.abs(d)+Math.abs(f)+Math.abs(p)>.05;this.staminaExhausted&&(!v&&this.stamina>=.25||this.stamina>=.98)&&(this.staminaExhausted=!1),v&&!this.staminaExhausted&&this.stamina>.005&&u&&m?(!this.isDashing&&this.dashAudioCooldown<=0&&(this.callbacks.onDashStart(),this.dashAudioCooldown=.55),this.isDashing=!0,this.stamina=Math.max(0,this.stamina-e*.32),this.stamina<=.005&&(this.stamina=0,this.isDashing=!1,this.staminaExhausted=!0)):(this.isDashing=!1,this.stamina=Math.min(1,this.stamina+e*(u?.26:.42)));const _=new E(-Math.sin(this.camYaw)*Math.cos(this.camPitch),-Math.sin(this.camPitch),-Math.cos(this.camYaw)*Math.cos(this.camPitch)).normalize(),M=new E(Math.cos(this.camYaw),0,-Math.sin(this.camYaw)).normalize(),x=new E;if(x.addScaledVector(_,d),x.addScaledVector(M,f),x.y+=p*.92,x.lengthSq()>1e-4&&x.normalize(),u){const y=this.isDashing?16.5:m?9.4:0,C=x.clone().multiplyScalar(y);for(const L of s){const O=this.position.x-L.pos.x,z=this.position.z-L.pos.z;O*O+z*z<L.radius*L.radius&&this.position.y>L.pos.y-.5&&(C.y+=14.5)}this.activeControl&&this.keys.has("Space")&&this.position.y>h-1.6&&(C.y=Math.max(C.y,this.isDashing?14.8:11.4));const I=m?this.isDashing?5.6:4.2:2.3;this.velocity.lerp(C,1-Math.exp(-I*e)),m||(this.velocity.y+=Math.sin(t*2.1)*.35*e)}else this.velocity.y-=17.5*e,this.velocity.x+=x.x*2.8*e,this.velocity.z+=x.z*2.8*e;if(this.position.addScaledVector(this.velocity,e),r){const y=r.applyBoundaryCurrent(this.position,this.velocity,e,i);y.inCurrent&&y.strength>.35&&this.recentEventTimer<=18&&this.recordEvent("You are riding the swirling outer ocean current along the sea-stack reef rim!")}const S=je(this.position.x,this.position.z),w=S+.85;if(this.position.y<w&&(this.position.y=w,this.velocity.y<0&&(this.velocity.y*=-.15),S>-.35)){const C=je(this.position.x+.6,this.position.z)-je(this.position.x-.6,this.position.z),I=je(this.position.x,this.position.z+.6)-je(this.position.x,this.position.z-.6),L=Math.hypot(C,I);L>1e-4&&(this.velocity.x-=C/L*11.5*e,this.velocity.z-=I/L*11.5*e)}const T=.88;for(let y=0;y<a.length;y++){const C=a[y],I=this.position.x-C.pos.x,L=this.position.y-C.pos.y,O=this.position.z-C.pos.z,z=C.radius+T,k=I*I+L*L+O*O;if(k<z*z&&k>1e-5){const N=Math.sqrt(k),F=z-N,H=I/N,W=Math.max(.2,L/N),j=O/N,ee=Math.hypot(H,W,j);this.position.x+=H/ee*F,this.position.y+=W/ee*F,this.position.z+=j/ee*F}}l&&l.resolveYukiCollision(this.position,this.velocity),c&&c.resolveCollision(this.position,this.velocity,.95),this.currentSpeed=this.velocity.length();const A=Math.hypot(this.velocity.x,this.velocity.z);if(this.currentSpeed>.45){let C=Math.atan2(this.velocity.x,this.velocity.z)-this.yawAngle;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;const I=this.isAirborne?3.5:6.2;this.yawAngle+=C*(1-Math.exp(-I*e));const L=Ie.clamp(-C*1.15,-.68,.68);this.bankAngle=Ie.lerp(this.bankAngle,L,1-Math.exp(-6.5*e));const O=-Math.atan2(this.velocity.y,Math.max(A,.7)),z=Ie.clamp(O,-1.18,1.18);this.pitchAngle=Ie.lerp(this.pitchAngle,z,1-Math.exp(-6.2*e))}else this.bankAngle=Ie.lerp(this.bankAngle,0,1-Math.exp(-3.5*e)),this.pitchAngle=Ie.lerp(this.pitchAngle,-.05,1-Math.exp(-3.5*e));const b=this.barrelRollTimer>0?Math.sin((1-this.barrelRollTimer/.75)*Math.PI*.5)*Math.PI*2:0;if(this.group.position.copy(this.position),this.group.rotation.set(this.pitchAngle,this.yawAngle,this.bankAngle+b,"YXZ"),this.forward.set(0,0,1).applyEuler(this.group.rotation).normalize(),u&&this.currentSpeed>1.8){this.bubbleTimer-=e;const y=this.isDashing?.022:.085;if(this.bubbleTimer<=0){this.bubbleTimer=y;const C=this.position.clone().addScaledVector(this.forward,-1.05);C.x+=(Math.random()-.5)*.45,C.y+=(Math.random()-.5)*.35,i.spawnBubble(C,this.velocity.clone().multiplyScalar(-.15).add(new E(0,.9,0)),this.isDashing?.08+Math.random()*.1:.05+Math.random()*.06,1.9+Math.random()*.8)}}this.animateSkeleton(e,t),this.updateCamera(e,n,l,c)}animateSkeleton(e,t){const n=Ie.clamp(this.currentSpeed/11,0,1.6),i=this.isDashing?9.8:3.2+n*4.2;this.smoothedSwimFreq=Ie.lerp(this.smoothedSwimFreq,i,1-Math.exp(-6.5*e)),this.swimPhase+=e*this.smoothedSwimFreq;const s=this.isAirborne?.14:.08+n*.18,a=this.swimPhase,r=(M,x,S,w)=>{const T=this.bones.get(M),A=this.boneRestRot.get(M);!T||!A||T.rotation.set(A.x+x,A.y+S,A.z+w)};let l=-this.pitchAngle*.14+(this.happySquintTimer>0?-.18:0),c=-this.bankAngle*.42,h=0,u=0;this.inChatMode&&(this.chatActivity==="thinking"?(h=.22+Math.sin(t*2.4)*.06,l=-.1+Math.sin(t*1.9)*.04,c=Math.sin(t*1.3)*.12):this.chatActivity==="speaking"?(l=Math.sin(t*7.2)*.09-.04,c=Math.sin(t*2.8)*.14,h=Math.sin(t*3.1)*.08,u=.26):this.chatActivity==="listening"?(h=-.16+Math.sin(t*1.8)*.05,l=-.05+Math.sin(t*1.4)*.03,c=Math.sin(t*1.1)*.08):(l=Math.sin(t*1.7)*.04-.04,c=(this.encounterPartnerPos?0:.14)+Math.sin(t*1.1)*.06),this.chatMood==="curious"&&(h+=.18)),r("chest",Math.sin(a)*.03*n,Math.sin(a-.3)*s*.28,0),r("neck",-this.pitchAngle*.18+Math.sin(t*2)*.03,-this.bankAngle*.35+Math.sin(a-.1)*s*.18+c*.35,h*.35),r("head",l,c,h),r("spine1",Math.sin(a-.9)*s*.22,Math.sin(a-1)*s*.72,0),r("spine2",Math.sin(a-1.7)*s*.28,Math.sin(a-1.8)*s*.95,0),r("tailBase",Math.sin(a-2.4)*s*.25,Math.sin(a-2.5)*s*1.15,0);const d=Math.sin(a-3)*(.24+n*.28);r("leftHindFlipper",.08*Math.cos(a-2.6),d+.12,0),r("rightHindFlipper",.08*Math.cos(a-2.6),d-.12,0);const f=this.isDashing?.58:0,p=Math.sin(a*(this.chatActivity==="speaking"?1.8:.85))*(.22+n*.18+u)*(1-f*.6),v=Math.cos(a*(this.chatActivity==="speaking"?1.8:.85))*(.14+n*.14+u*.8)*(1-f*.5);r("leftFlipper1",v*.4,-f-p*.65,-v-this.bankAngle*.25),r("leftFlipper2",0,-p*.45-f*.2,-v*.55),r("rightFlipper1",v*.4,f+p*.65,v-this.bankAngle*.25),r("rightFlipper2",0,p*.45+f*.2,v*.55),this.blinkTimer-=e,this.blinkTimer<=0&&(this.blinkTimer=2.6+Math.random()*3.4,this.blinkAmount=1),this.blinkAmount>0&&(this.blinkAmount=Math.max(0,this.blinkAmount-e*5.8));const m=Math.sin(this.blinkAmount*Math.PI),g=this.happySquintTimer>0?.88:0,_=Math.max(m,g)*1.12;r("eyelidL",_,0,0),r("eyelidR",_,0,0)}updateCamera(e,t,n,i){let s,a;if(this.inChatMode&&this.fixedChatCamPos&&this.fixedChatCamTarget)a=this.fixedChatCamPos.clone(),s=this.fixedChatCamTarget.clone();else if(this.inChatMode&&this.encounterPartnerPos){const u=this.encounterPartnerPos,d=this.position.clone().add(u).multiplyScalar(.5),f=new E(u.x-this.position.x,0,u.z-this.position.z);f.lengthSq()<1e-4&&f.set(1,0,0),f.normalize();const p=new E(-f.z*this.encounterCamSide,0,f.x*this.encounterCamSide),v=this.position.distanceTo(u),m=t.aspect<1.35?1.35/Math.max(t.aspect,.75):1,g=Math.max(4.8,Math.min(6.4,v*1.72))*m;a=d.clone().addScaledVector(p,g).add(new E(0,.22,0)),a.y>-.72&&a.y<.35&&(a.y=-.78);const _=je(a.x,a.z)+.95,M=Math.max(0,_-a.y);M>0&&(a.y=_),s=d.clone().add(new E(0,-.42+M*.35,0))}else if(this.inChatMode){const u=new E(Math.sin(this.yawAngle),0,Math.cos(this.yawAngle)).normalize(),d=new E(Math.cos(this.yawAngle),0,-Math.sin(this.yawAngle)).normalize();s=this.position.clone().addScaledVector(u,.55).add(new E(0,-.22,0)),a=this.position.clone().addScaledVector(u,2.65).addScaledVector(d,.78).add(new E(0,.36,0))}else{const u=this.camDistanceScale,d=new E(Math.sin(this.camYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch),Math.cos(this.camYaw)*Math.cos(this.camPitch));if(u<.999){const f=this.position.clone().add(new E(0,.3*u,0));a=f.clone().addScaledVector(d,this.camDistance*u),s=f.clone().addScaledVector(d,-(1.35+4*(1-u)))}else s=this.position.clone().add(new E(0,.55,0)),s.addScaledVector(this.forward,1.35),a=s.clone().add(d.multiplyScalar(this.camDistance))}n&&!this.fixedChatCamPos&&n.clampCamera(this.position,a),i&&!this.fixedChatCamPos&&i.clampCamera(this.position,a);const r=je(a.x,a.z)+.95;a.y<r&&(a.y=r);const l=this.inChatMode?5.2:this.camDistanceScale<.999?14:7.5,c=this.inChatMode?6.5:this.camDistanceScale<.999?14:9.5;this.camPosSmooth.lerp(a,1-Math.exp(-l*e)),this.camTargetSmooth.lerp(s,1-Math.exp(-c*e)),t.position.copy(this.camPosSmooth),t.lookAt(this.camTargetSmooth);const h=this.inChatMode?this.fixedChatCamPos?48:this.encounterPartnerPos?49:46:this.isDashing?68:this.isAirborne?63:56;Math.abs(t.fov-h)>.05&&(t.fov=Ie.lerp(t.fov,h,1-Math.exp(-5.5*e)),t.updateProjectionMatrix())}}const c_={id:"otto_seehund",name:"Otto",title:"Seehund",modelPath:"models/seehund_seal.glb",startPos:new E(-5.2,-3.1,2),interactRadius:6.5};class h_{profile;group=new Et;position=new E;velocity=new E(1.2,0,1.5);forward=new E(0,0,1);inConversation=!1;bones=new Map;boneRestRot=new Map;yawAngle=.6;pitchAngle=0;bankAngle=0;swimPhase=1.4;blinkTimer=3.1;blinkAmount=0;happySquintTimer=0;bubbleTimer=0;waypoint=new E(10,-2.4,-20);waypointTimer=0;wanderSeed=42.7;convAnchor=new E;convTargetYaw=0;convActivity="idle";convMood="neutral";constructor(e){this.profile=e,this.position.copy(e.startPos),this.group.position.copy(this.position),this.group.rotation.order="YXZ",this.pickNextWaypoint()}async load(e){const n=(await e.loadAsync(this.profile.modelPath)).scene;Sn(n,{outlineThickness:.014,inkColor:"#1f2836",rimStrength:.72,causticsScale:.65}),n.traverse(i=>{if(i.isBone){const s=i;this.bones.set(s.name,s),this.boneRestRot.set(s.name,s.rotation.clone())}}),this.group.add(n),this.group.rotation.y=this.yawAngle}distanceTo(e){return this.position.distanceTo(e)}isInteractableFrom(e){return this.distanceTo(e)<=this.profile.interactRadius}computeMeetingPose(e){const t=e.clone().add(this.position).multiplyScalar(.5),n=this.position.x-e.x,i=this.position.z-e.z;let s=Math.hypot(n,i),a=s>.05?n/s:1,r=s>.05?i/s:0;const l=1.48,c=t.x-a*l,h=t.z-r*l,u=t.x+a*l,d=t.z+r*l,f=je(c,h)+1.85,p=je(u,d)+1.85,v=Math.max(f,p);let m=t.y;m>-1.75?m=Math.max(v,-1.85):m=Math.max(v,m),m=Math.min(m,-1.3),m<v&&(m=v);const g=new E(c,m,h),_=new E(u,m,d),M=Math.atan2(a,r),x=Math.atan2(-a,-r);return{yukiTargetPos:g,yukiTargetYaw:M,npcTargetPos:_,npcTargetYaw:x}}enterConversation(e,t){this.inConversation=!0,this.convAnchor.copy(e),this.convTargetYaw=t,this.convActivity="idle",this.convMood="happy",this.happySquintTimer=.55}exitConversation(){this.inConversation=!1,this.convActivity="idle",this.convMood="neutral",this.pickNextWaypoint()}setConversationActivity(e,t="neutral"){this.convActivity=e,t!==this.convMood&&(this.convMood=t,(t==="happy"||t==="excited")&&(this.happySquintTimer=.85))}onYukiBark(e,t){if(this.inConversation)return;this.happySquintTimer=.65;const n=e.clone().sub(this.position),i=n.lengthSq()>.01?n.normalize():this.forward.clone();t.spawnSonarRing(this.position.clone().addScaledVector(i,1),i,"#ffd978");const s=Math.random()*Math.PI*2,a=e.x+Math.cos(s)*5,r=e.z+Math.sin(s)*5,l=je(a,r);if(l<-2.4){const c=Math.min(-1.2,Math.max(l+1.8,e.y));this.waypoint.set(a,c,r),this.waypointTimer=14}}pickNextWaypoint(){for(let e=0;e<30;e++){const t=Math.random()*Math.PI*2,n=10+Math.sqrt(Math.random())*82,i=Math.cos(t)*n,s=Math.sin(t)*n,a=je(i,s);if(a>-4.6||Math.hypot(i-At,s-Ct)<27.5||Math.hypot(i-this.position.x,s-this.position.z)<22)continue;const r=Math.max(a+2.2,-7.8),c=r+Math.random()*Math.max(.5,-.95-r);this.waypoint.set(i,c,s),this.waypointTimer=13+Math.random()*14;return}this.waypoint.set(6,-2.5,-14),this.waypointTimer=12}update(e,t,n,i,s,a){if(this.happySquintTimer=Math.max(0,this.happySquintTimer-e),this.inConversation){const k=Math.sin(t*2.1+.8)*.08,N=this.convAnchor.clone();N.y+=k,this.position.lerp(N,1-Math.exp(-3.8*e)),this.velocity.multiplyScalar(Math.exp(-5*e));let F=this.convTargetYaw-this.yawAngle;for(;F>Math.PI;)F-=Math.PI*2;for(;F<-Math.PI;)F+=Math.PI*2;this.yawAngle+=F*(1-Math.exp(-4.8*e)),this.bankAngle=Ie.lerp(this.bankAngle,0,1-Math.exp(-5*e)),this.pitchAngle=Ie.lerp(this.pitchAngle,-.04,1-Math.exp(-5*e)),this.group.position.copy(this.position),this.group.rotation.set(this.pitchAngle,this.yawAngle,this.bankAngle,"YXZ"),this.forward.set(0,0,1).applyEuler(this.group.rotation).normalize(),this.animateSkeleton(e,t,.4);return}this.waypointTimer-=e;const r=this.waypoint.clone().sub(this.position);(r.length()<4.5||this.waypointTimer<=0)&&this.pickNextWaypoint();const c=r.lengthSq()>.01?r.normalize():new E(0,0,1),h=-c.z,u=c.x,d=Math.sin(t*.42+this.wanderSeed)*.34+Math.cos(t*.19)*.18;c.x+=h*d,c.z+=u*d,c.y+=Math.sin(t*.55+this.wanderSeed)*.12,c.normalize();const f=this.position.distanceTo(n),p=f<11.5,v=p?Ie.lerp(1.15,3.2,Math.max(0,(f-3.5)/8)):3.45,m=c.multiplyScalar(v),g=this.position.x+c.x*6.5,_=this.position.z+c.z*6.5;if(je(g,_)>-2.8){this.pickNextWaypoint();const k=new E(-this.position.x,0,-this.position.z).normalize();m.lerp(k.multiplyScalar(3.2),.75)}const x=Math.hypot(this.position.x,this.position.z);if(x>102){const k=new E(-this.position.x,0,-this.position.z).normalize();m.addScaledVector(k,(x-102)*.35)}this.velocity.lerp(m,1-Math.exp(-1.9*e)),this.position.addScaledVector(this.velocity,e);const w=Ja(this.position.x,this.position.z,t)-.55;this.position.y>w&&(this.position.y=Ie.lerp(this.position.y,w,1-Math.exp(-4*e)),this.velocity.y>0&&(this.velocity.y*=.4));const T=je(this.position.x,this.position.z)+1.25;this.position.y<T&&(this.position.y=T,this.velocity.y<0&&(this.velocity.y*=-.2));const A=.95;for(let k=0;k<s.length;k++){const N=s[k],F=this.position.x-N.pos.x,H=this.position.y-N.pos.y,W=this.position.z-N.pos.z,j=N.radius+A,ee=F*F+H*H+W*W;if(ee<j*j&&ee>1e-5){const J=Math.sqrt(ee),G=j-J;this.position.x+=F/J*G,this.position.y+=Math.max(0,H/J)*G,this.position.z+=W/J*G}}a&&a.resolveNpcCollision(this.position);const b=this.position.x-n.x,y=this.position.y-n.y,C=this.position.z-n.z,I=b*b+y*y+C*C,L=2.35;if(I<L*L&&I>1e-4){const k=Math.sqrt(I),N=(L-k)*.6;this.position.x+=b/k*N,this.position.z+=C/k*N}const O=this.velocity.length(),z=Math.hypot(this.velocity.x,this.velocity.z);if(O>.25){let N=Math.atan2(this.velocity.x,this.velocity.z)-this.yawAngle;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;this.yawAngle+=N*(1-Math.exp(-3.4*e));const F=Ie.clamp(-N*.9,-.45,.45);this.bankAngle=Ie.lerp(this.bankAngle,F,1-Math.exp(-4.5*e));const H=-Math.atan2(this.velocity.y,Math.max(z,.8));this.pitchAngle=Ie.lerp(this.pitchAngle,Ie.clamp(H,-.55,.55),1-Math.exp(-4.5*e))}if(this.group.position.copy(this.position),this.group.rotation.set(this.pitchAngle,this.yawAngle,this.bankAngle,"YXZ"),this.forward.set(0,0,1).applyEuler(this.group.rotation).normalize(),this.bubbleTimer-=e,O>1.3&&this.bubbleTimer<=0){this.bubbleTimer=.24+Math.random()*.14;const k=this.position.clone().addScaledVector(this.forward,-1.15);i.spawnBubble(k,new E((Math.random()-.5)*.25,.95,(Math.random()-.5)*.25),.055+Math.random()*.045,1.8+Math.random()*.7)}this.animateSkeleton(e,t,O,p)}animateSkeleton(e,t,n,i=!1){const s=Ie.clamp(n/5,0,1.3),a=this.inConversation?2.6:2.8+s*3;this.swimPhase+=e*a;const r=this.inConversation?.06:.08+s*.16,l=this.swimPhase,c=(x,S,w,T)=>{const A=this.bones.get(x),b=this.boneRestRot.get(x);!A||!b||A.rotation.set(b.x+S,b.y+w,b.z+T)};let h=-this.pitchAngle*.14+(this.happySquintTimer>0?-.15:0),u=-this.bankAngle*.38,d=0,f=i?.18:0;this.inConversation&&(this.convActivity==="speaking"?(h=Math.sin(t*6.8)*.1-.04,u=Math.sin(t*2.6)*.16,d=Math.sin(t*3)*.09,f=.28):this.convActivity==="listening"?(d=.2+Math.sin(t*1.8)*.05,h=-.06+Math.sin(t*1.4)*.04,u=Math.sin(t*1.1)*.08):(h=Math.sin(t*1.6)*.04-.03,u=Math.sin(t*1)*.08),this.convMood==="curious"&&(d+=.14)),c("chest",Math.sin(l)*.025*s,Math.sin(l-.3)*r*.25,0),c("neck",-this.pitchAngle*.16+Math.sin(t*1.8)*.03,-this.bankAngle*.3+u*.35,d*.35),c("head",h,u,d),c("spine1",Math.sin(l-.9)*r*.2,Math.sin(l-1)*r*.68,0),c("spine2",Math.sin(l-1.7)*r*.25,Math.sin(l-1.8)*r*.9,0),c("tailBase",Math.sin(l-2.4)*r*.22,Math.sin(l-2.5)*r*1.08,0);const p=Math.sin(l-3)*(.2+s*.26);c("leftHindFlipper",.07*Math.cos(l-2.6),p+.1,0),c("rightHindFlipper",.07*Math.cos(l-2.6),p-.1,0);const v=Math.sin(l*(this.convActivity==="speaking"?1.85:.85))*(.2+s*.16+f),m=Math.cos(l*(this.convActivity==="speaking"?1.85:.85))*(.14+s*.12+f*.75);c("leftFlipper1",m*.4,-v*.65,-m-this.bankAngle*.22),c("leftFlipper2",0,-v*.45,-m*.55),c("rightFlipper1",m*.4,v*.65,m-this.bankAngle*.22),c("rightFlipper2",0,v*.45,m*.55),this.blinkTimer-=e,this.blinkTimer<=0&&(this.blinkTimer=2.4+Math.random()*3.8,this.blinkAmount=1),this.blinkAmount>0&&(this.blinkAmount=Math.max(0,this.blinkAmount-e*5.6));const g=Math.sin(this.blinkAmount*Math.PI),_=this.happySquintTimer>0?.82:0,M=Math.max(g,_)*1.08;c("eyelidL",M,0,0),c("eyelidR",M,0,0)}}function da(o){const e=new Map,t=new Map,n=o.clone();return Gd(o,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,a=e.get(i),r=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=r.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Gd(o,e,t){t(o,e);for(let n=0;n<o.children.length;n++)Gd(o.children[n],e.children[n],t)}function uo(o,e,t=28.5){const n=o.x-At,i=o.z-Ct,s=n*n+i*i;if(s<t*t){const a=Math.sqrt(s),r=a>1e-4?n/a:1,l=a>1e-4?i/a:0;if(o.x=At+r*t,o.z=Ct+l*t,e){const c=e.x*r+e.z*l;c<0&&(e.x-=r*c*1.4,e.z-=l*c*1.4)}}}function fa(o){const e=new Map,t=new Map;return o.traverse(n=>{if(n.isBone){const i=n;e.set(i.name,i),t.set(i.name,i.rotation.clone())}}),{bones:e,restRot:t}}function bt(o,e,t,n,i){const s=o.bones.get(e),a=o.restRot.get(e);s&&a&&s.rotation.set(a.x+t,a.y+n,a.z+i)}class u_{group=new Et;dolphins=[];octopuses=[];turtles=[];mantas=[];jellyfishes=[];fishSchools=[];seabirds=[];callbacks;dummy=new _t;lookMat=new Ze;upVec=new E(0,1,0);tmpTarget=new E;chirpCooldown=0;constructor(e){this.callbacks=e,this.buildSeabirds()}async loadAll(e){const[t,n,i,s,a,r,l,c,h]=await Promise.all([e.loadAsync("models/dolphin.glb"),e.loadAsync("models/octopus.glb"),e.loadAsync("models/sea_turtle.glb"),e.loadAsync("models/manta_ray.glb"),e.loadAsync("models/jellyfish.glb"),e.loadAsync("models/fish_clown.glb"),e.loadAsync("models/fish_tang.glb"),e.loadAsync("models/fish_butterfly.glb"),e.loadAsync("models/fish_sardine.glb")]);this.spawnDolphins(t.scene),this.spawnOctopuses(n.scene),this.spawnTurtles(i.scene),this.spawnMantas(s.scene),this.spawnJellyfish(a.scene),this.spawnFishSchool(r.scene,84,[new E(-14,-5.2,-12),new E(14,-5.6,-36),new E(-28,-4.8,-22),new E(76,-6.4,-48),new E(-48,-6.2,-76),new E(46,-8.5,78),new E(-74,-6.8,-46),new E(86,-7.2,-4),new E(-12,-8.4,92)],14,3.2,.5,.055,!1),this.spawnFishSchool(l.scene,96,[new E(18,-3.6,-18),new E(-64,-7.8,4),new E(72,-7,-16),new E(20,-6.8,-90),new E(-88,-8.2,-28),new E(-82,-11.5,58),new E(48,-10,88),new E(94,-12,38),new E(-4,-8.2,48)],17,4.6,.58,.068,!1),this.spawnFishSchool(c.scene,88,[new E(-2,-6.2,-18),new E(56,-17.5,32),new E(86,-8.5,-54),new E(-54,-7.8,-92),new E(-96,-11,12),new E(-28,-11.5,88),new E(92,-14.5,68),new E(12,-9.2,22)],16,3.8,.54,.062,!1),this.spawnFishSchool(h.scene,156,[new E(-16,-5.2,-8),new E(74,-6.8,-20),new E(-16,-8.5,86)],18,6.4,.38,.052,!0)}spawnDolphins(e){[{ang:.2,rad:22,depth:-3.2,center:new E(0,0,4),spd:.24},{ang:.42,rad:25,depth:-3.8,center:new E(0,0,4),spd:.24},{ang:.62,rad:20,depth:-4.2,center:new E(0,0,4),spd:.24},{ang:1.1,rad:26,depth:-3.6,center:new E(14,0,-90),spd:.22},{ang:1.32,rad:29,depth:-4.2,center:new E(14,0,-90),spd:.22},{ang:1.54,rad:24,depth:-3.8,center:new E(14,0,-90),spd:.22},{ang:2.8,rad:28,depth:-4,center:new E(-90,0,-16),spd:-.21},{ang:3.04,rad:31,depth:-4.6,center:new E(-90,0,-16),spd:-.21},{ang:3.26,rad:25,depth:-3.6,center:new E(-90,0,-16),spd:-.21},{ang:4.4,rad:26,depth:-4.4,center:new E(68,0,76),spd:.22},{ang:4.65,rad:30,depth:-3.8,center:new E(68,0,76),spd:.22}].forEach((n,i)=>{const s=da(e);Sn(s,{outlineThickness:.016,rimStrength:.72,causticsScale:.72});const{bones:a,restRot:r}=fa(s),l=new E(n.center.x+Math.cos(n.ang)*n.rad,n.depth,n.center.z+Math.sin(n.ang)*n.rad);s.position.copy(l),s.scale.setScalar(1.02+i%3*.08),this.group.add(s),this.dolphins.push({root:s,bones:a,restRot:r,pos:l,vel:new E(0,0,-6),phase:i*1.1,orbitAngle:n.ang,orbitRadius:n.rad,orbitSpeed:n.spd,center:n.center,baseDepth:n.depth,breachTimer:4.5+i*3.8,breachPhase:0,wasUnder:!0,escortTimer:0})})}spawnOctopuses(e){[{x:-12,z:-12,rad:5.5,tint:"#f26a5e"},{x:10,z:-42,rad:5.8,tint:"#f08c55"},{x:-16,z:-90,rad:6.4,tint:"#e4695c"},{x:74,z:-48,rad:6.2,tint:"#f07d52"},{x:88,z:-8,rad:6.8,tint:"#d95d84"},{x:54,z:29,rad:6.5,tint:"#b868e0"},{x:64,z:38,rad:6,tint:"#eb6c52"},{x:42,z:82,rad:6.4,tint:"#df6b8e"},{x:-18,z:86,rad:6.5,tint:"#c96ae0"},{x:-66,z:4,rad:6,tint:"#e85d75"},{x:-80,z:-44,rad:6.2,tint:"#ee7b50"}].forEach((n,i)=>{const s=da(e);Sn(s,{outlineThickness:.014,tintColor:n.tint,rimStrength:.68,causticsScale:.65});const{bones:a,restRot:r}=fa(s),l=Math.min(-2.4,je(n.x,n.z)+2.4),c=new E(n.x,l,n.z);s.position.copy(c),s.scale.setScalar(.95+i%3*.14),this.group.add(s),this.octopuses.push({root:s,bones:a,restRot:r,pos:c,vel:new E(1,0,0),phase:i*1.7,orbitAngle:i*1.3,orbitRadius:n.rad,orbitSpeed:.22+i%2*.07,center:new E(n.x,0,n.z),baseDepth:2.3+i%3*.65,inkCooldown:0,jetTimer:0,jetDir:new E})})}spawnTurtles(e){[{cx:-6,cz:-10,rad:18,depth:-4.6,spd:.13},{cx:24,cz:-14,rad:15,depth:-3.8,spd:-.12},{cx:-36,cz:-86,rad:22,depth:-5.4,spd:.11},{cx:78,cz:-56,rad:24,depth:-7.2,spd:-.1},{cx:92,cz:6,rad:24,depth:-9.8,spd:.1},{cx:58,cz:32,rad:18,depth:-15.5,spd:-.11},{cx:-6,cz:94,rad:24,depth:-8.6,spd:.1},{cx:-86,cz:62,rad:24,depth:-12,spd:-.1},{cx:-84,cz:-46,rad:22,depth:-6.8,spd:.11},{cx:-12,cz:48,rad:18,depth:-7.5,spd:.11}].forEach((n,i)=>{const s=da(e);Sn(s,{outlineThickness:.015,rimStrength:.64,causticsScale:.78});const{bones:a,restRot:r}=fa(s),l=i*1.4,c=new E(n.cx+Math.cos(l)*n.rad,n.depth,n.cz+Math.sin(l)*n.rad);s.position.copy(c),s.scale.setScalar(1.08+i%2*.18),this.group.add(s),this.turtles.push({root:s,bones:a,restRot:r,pos:c,vel:new E(0,0,1),phase:i*1.4,orbitAngle:l,orbitRadius:n.rad,orbitSpeed:n.spd,center:new E(n.cx,0,n.cz),baseDepth:n.depth})})}spawnMantas(e){[{cx:22,cz:20,rad:20,depth:-10.5,spd:.12},{cx:42,cz:42,rad:28,depth:-13.5,spd:-.11},{cx:-54,cz:46,rad:24,depth:-22,spd:.13},{cx:-48,cz:52,rad:20,depth:-28,spd:-.11},{cx:102,cz:-16,rad:26,depth:-15,spd:.11},{cx:18,cz:-104,rad:28,depth:-13,spd:-.1},{cx:-102,cz:-12,rad:26,depth:-16,spd:.11},{cx:44,cz:96,rad:26,depth:-16.5,spd:-.1}].forEach((n,i)=>{const s=da(e);Sn(s,{outlineThickness:.02,rimStrength:.76,causticsScale:.72});const{bones:a,restRot:r}=fa(s),l=i*1.9,c=new E(n.cx+Math.cos(l)*n.rad,n.depth,n.cz+Math.sin(l)*n.rad);s.position.copy(c),s.scale.setScalar(1.25+i%3*.16),this.group.add(s),this.mantas.push({root:s,bones:a,restRot:r,pos:c,vel:new E(0,0,1),phase:i*2.2,orbitAngle:l,orbitRadius:n.rad,orbitSpeed:n.spd,center:new E(n.cx,0,n.cz),baseDepth:n.depth})})}spawnJellyfish(e){const t=(i,s,a,r)=>new ht({transparent:!0,depthWrite:!1,side:Vt,blending:Wi,uniforms:{uTime:he.uTime,uPhase:{value:r},uBaseColor:{value:new pe(i)},uGlowColor:{value:new pe(s)},uOpacity:{value:a},uUnderwaterFogColor:he.uUnderwaterFogColor,uDeepFogColor:he.uDeepFogColor,uCameraUnderWater:he.uCameraUnderWater},vertexShader:`
          uniform float uTime;
          uniform float uPhase;
          varying vec3 vNormal;
          varying vec3 vWorldPos;
          void main() {
            vec3 p = position;
            float pulse = sin(uTime * 2.1 + uPhase);
            if (p.y > -0.05) {
              float rimFactor = smoothstep(0.38, 0.0, p.y);
              p.xz *= 1.0 + pulse * 0.16 * rimFactor;
              p.y += pulse * 0.05 * (1.0 - rimFactor);
            } else {
              float hang = clamp(-p.y / 1.4, 0.0, 1.0);
              p.x += sin(uTime * 2.1 + uPhase - hang * 3.8) * 0.18 * hang;
              p.z += cos(uTime * 1.7 + uPhase - hang * 3.4) * 0.15 * hang;
            }
            vec4 wp = modelMatrix * vec4(p, 1.0);
            vWorldPos = wp.xyz;
            vNormal = normalize(mat3(modelMatrix) * normal);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,fragmentShader:`
          uniform vec3 uBaseColor;
          uniform vec3 uGlowColor;
          uniform float uOpacity;
          uniform vec3 uUnderwaterFogColor;
          uniform vec3 uDeepFogColor;
          uniform float uCameraUnderWater;
          varying vec3 vNormal;
          varying vec3 vWorldPos;
          void main() {
            vec3 N = normalize(vNormal);
            vec3 V = normalize(cameraPosition - vWorldPos);
            float fresnel = pow(1.0 - abs(dot(N, V)), 1.9);
            // Extra luminous bioluminescent shimmer in deep water!
            float deepBoost = 1.0 + smoothstep(14.0, 28.0, -vWorldPos.y) * 0.55;
            vec3 col = mix(uBaseColor, uGlowColor * deepBoost, clamp(fresnel * 1.2 + 0.25, 0.0, 1.0));
            float dist = length(cameraPosition - vWorldPos);
            float uwMix = clamp(uCameraUnderWater, 0.0, 1.0);
            if (uwMix > 0.005) {
              float dRatio = clamp((-vWorldPos.y - 4.0) / 30.0, 0.0, 1.0);
              vec3 uwFog = mix(uUnderwaterFogColor, uDeepFogColor, dRatio);
              float f = 1.0 - exp(-pow(dist * 0.0132, 1.48));
              col = mix(col, uwFog, clamp(f, 0.0, 0.90) * uwMix);
            }
            float alpha = clamp(uOpacity * (0.50 + fresnel * 0.85), 0.20, 0.95);
            gl_FragColor = vec4(col, alpha);
          }
        `}),n=[["#f7a8ff","#ff7ee6"],["#98f5ff","#58e2ff"],["#ffd2f2","#ffa6d8"],["#b5b8ff","#8af2ff"]];for(let i=0;i<42;i++){const s=e.clone(!0),a=n[i%n.length],r=i*.85;s.traverse(g=>{if(g.isMesh){const _=g,M=_.material.name?.includes("bell");_.material=t(a[0],a[1],M?.7:.8,r),_.renderOrder=6}});const l=i*2.39996%(Math.PI*2);let c,h;i<16?(c=-54+Math.cos(l)*(6+i%6*5.8),h=46+Math.sin(l)*(6+i%6*5.8)):i<25?(c=58+Math.cos(l)*(7+i%5*5.6),h=32+Math.sin(l)*(7+i%5*5.6)):i<31?(c=-96+Math.cos(l)*(8+i%4*6.5),h=66+Math.sin(l)*(8+i%4*6.5)):i<37?(c=94+Math.cos(l)*(8+i%4*6.5),h=62+Math.sin(l)*(8+i%4*6.5)):(c=-52+Math.cos(l)*(10+i%4*6.5),h=-96+Math.sin(l)*(10+i%4*6.5));const u=c-At,d=h-Ct,f=Math.hypot(u,d);if(f<32){const g=f>.1?u/f:-.8,_=f>.1?d/f:.6;c=At+g*34,h=Ct+_*34}const p=je(c,h),v=Math.min(-5.5,p+4+i%6*2.8),m=new E(c,v,h);s.position.copy(m),s.scale.setScalar(.8+i%4*.28),this.group.add(s),this.jellyfishes.push({mesh:s,basePos:m,phase:r,speed:.42+i%3*.14})}}spawnFishSchool(e,t,n,i,s,a,r,l){const c=[];if(e.traverse(m=>{m.isMesh&&c.push(m)}),c.length===0)return;const h=c[0],u=c.length>1?c[1]:null,d=ko(h.material,{rimStrength:l?.85:.62,causticsScale:.55,fishSwimAmp:r,fishSwimSpeed:l?13.5:9.2,fishLength:a}),f=new hi(h.geometry,d,t);f.frustumCulled=!1,f.castShadow=!l,this.group.add(f);let p=null;if(u){const m=ko(u.material,{isEye:!0,rimStrength:.15,causticsScale:.1,fishSwimAmp:r,fishSwimSpeed:l?13.5:9.2,fishLength:a});p=new hi(u.geometry,m,t),p.frustumCulled=!1,this.group.add(p)}const v=[];for(let m=0;m<t;m++){const g=Math.min(n.length-1,Math.floor(m*n.length/t)),_=n[g].clone(),M=Math.random()*Math.PI*2,x=Math.random()*(l?7.5:i*.75),S=_.x+Math.cos(M)*x,w=_.z+Math.sin(M)*x,T=je(S,w),A=Math.min(-1.4,Math.max(T+1.2,_.y+(Math.random()-.5)*3.8)),b=Math.random()*Math.PI*2;v.push({pos:new E(S,A,w),vel:new E(Math.cos(b)*s,(Math.random()-.5)*.8,Math.sin(b)*s),home:_,radius:i,speed:s*(.85+Math.random()*.3),scale:l?.9+Math.random()*.35:.85+Math.random()*.45,phase:g*2.1+Math.random()*.6})}this.fishSchools.push({instBody:f,instEyes:p,fishes:v,isBaitball:l})}buildSeabirds(){const e=new $a(.18,1.15,6);e.rotateX(Math.PI/2);const t=new es(1.15,.05,.32);t.translate(.55,0,0);const n=new ln({color:"#f8fcff",fog:!1}),i=[{cx:36,cz:-34,rad:26,y:20},{cx:-44,cz:-24,rad:24,y:17},{cx:14,cz:62,rad:26,y:24},{cx:-24,cz:-68,rad:24,y:18},{cx:88,cz:26,rad:34,y:23},{cx:-86,cz:46,rad:34,y:22},{cx:0,cz:0,rad:56,y:21}];for(let s=0;s<16;s++){const a=i[s%i.length],r=new Et,l=new We(e,n),c=new We(t,n),h=new We(t,n);h.scale.x=-1,r.add(l,c,h),this.group.add(r),this.seabirds.push({group:r,wingL:c,wingR:h,cx:a.cx,cz:a.cz,ang:s/10*Math.PI*2,rad:a.rad+s%3*6,y:a.y+s%4*3.5,spd:.24+s%3*.05})}}onYukiBark(e,t){let n=!1;for(const i of this.dolphins)i.pos.distanceTo(e)<34&&(i.escortTimer=9,!n&&this.chirpCooldown<=0&&(n=!0,this.chirpCooldown=2,this.callbacks.onDolphinChirp()));for(const i of this.octopuses)i.pos.distanceTo(e)<11&&(i.inkCooldown??0)<=0&&(i.inkCooldown=5.5,i.jetTimer=1.6,i.jetDir=i.pos.clone().sub(e).normalize(),i.jetDir.y=Math.max(.25,i.jetDir.y),t.spawnInkCloud(i.pos));for(const i of this.fishSchools)for(const s of i.fishes)if(s.pos.distanceTo(e)<16){const r=s.pos.clone().sub(e).normalize();s.vel.addScaledVector(r,5.2)}}getNearbyWildlifeSummary(e){const t=[],n=this.dolphins.filter(h=>h.pos.distanceTo(e)<34).length;n===1?t.push("a playful bottlenose dolphin cruising in the area"):n>1&&t.push(`a pod of ${n} bottlenose dolphins swimming nearby`);const i=this.octopuses.filter(h=>h.pos.distanceTo(e)<26).length;i>0&&t.push(i===1?"a coral reef octopus hovering over nearby rocks":`${i} reef octopuses prowling nearby`);const s=this.turtles.filter(h=>h.pos.distanceTo(e)<30).length;s>0&&t.push(s===1?"a green sea turtle gliding calmly nearby":`${s} sea turtles gliding nearby`);const a=this.mantas.filter(h=>h.pos.distanceTo(e)<38).length;a>0&&t.push(a===1?"a giant reef manta ray soaring gracefully in the distance":`${a} giant manta rays gliding in the deeper water nearby`),this.jellyfishes.filter(h=>h.mesh.position.distanceTo(e)<30).length>0&&t.push("glowing pastel moon jellyfish drifting nearby");const l=["clownfish","regal blue tangs","golden Moorish idols","a shimmering baitball of silver sardines"],c=[];return this.fishSchools.forEach((h,u)=>{h.fishes.some(f=>f.pos.distanceTo(e)<24)&&l[u]&&c.push(l[u])}),c.length>0&&t.push(`colorful reef fish (${c.join(", ")}) darting around the area`),e.y>-3&&t.push("white seabirds wheeling overhead in the sunny sky"),t.length===0?"quiet open turquoise water with drifting glowing plankton motes":t.join("; ")}update(e,t,n,i,s,a,r=[]){this.chirpCooldown=Math.max(0,this.chirpCooldown-e),this.updateDolphins(e,t,n,a,r),this.updateOctopuses(e,t,n,s,a),this.updateTurtles(e,t),this.updateMantas(e,t),this.updateJellyfish(e,t),this.updateFishSchools(e,t,n,i),this.updateSeabirds(e,t)}orientActorAlongVel(e,t,n=.45){if(e.vel.lengthSq()<.01)return;const i=e.vel.clone().normalize(),s=Math.atan2(i.x,i.z),a=Math.hypot(i.x,i.z),r=-Math.atan2(i.y,Math.max(a,.05)),l=e.root.rotation;l.order="YXZ";let c=s-l.y;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;l.y+=c*(1-Math.exp(-5*t)),l.x=Ie.lerp(l.x,Ie.clamp(r,-1.05,1.05),1-Math.exp(-5*t)),l.z=Ie.lerp(l.z,Ie.clamp(-c*n,-.55,.55),1-Math.exp(-4*t))}updateDolphins(e,t,n,i,s){for(let a=0;a<this.dolphins.length;a++){const r=this.dolphins[a];r.phase+=e*6.8,r.orbitAngle+=r.orbitSpeed*e,r.breachTimer=(r.breachTimer??5)-e,r.escortTimer=Math.max(0,(r.escortTimer??0)-e);const l=r.pos.distanceTo(n);l<9.5&&this.chirpCooldown<=0&&(this.chirpCooldown=5.5,this.callbacks.onDolphinChirp());let c;const h=Math.hypot(n.x-At,n.z-Ct)<28;if((r.escortTimer??0)>0&&l<36&&!h){const M=t*.8+a*1.4;c=n.clone().add(new E(Math.cos(M)*5.8,Math.sin(M*1.2)*1.2,Math.sin(M)*5.8)),c.y=Math.min(-1.2,Math.max(je(c.x,c.z)+2.2,c.y))}else c=new E(r.center.x+Math.cos(r.orbitAngle)*r.orbitRadius,r.baseDepth+Math.sin(t*.9+a)*1.2,r.center.z+Math.sin(r.orbitAngle)*r.orbitRadius);const u=je(r.pos.x,r.pos.z);if((r.breachPhase??0)>0){r.breachPhase=Math.max(0,(r.breachPhase??0)-e);const M=1-(r.breachPhase??0)/2.2;c.y=-2.8+Math.sin(M*Math.PI)*6.8}else(r.breachTimer??0)<=0&&(r.escortTimer??0)<=0&&u<-5&&(r.breachPhase=2.2,r.breachTimer=9+Math.random()*8);const d=c.sub(r.pos),f=(r.breachPhase??0)>0?11.5:(r.escortTimer??0)>0?10.5:7.8;if(d.lengthSq()>.01&&d.normalize().multiplyScalar(f),r.vel.lerp(d,1-Math.exp(-2.8*e)),r.pos.addScaledVector(r.vel,e),je(r.pos.x,r.pos.z)>-2.5){const M=r.center.x-r.pos.x,x=r.center.z-r.pos.z,S=Math.max(Math.hypot(M,x),.1);r.pos.x+=M/S*6*e,r.pos.z+=x/S*6*e}const v=je(r.pos.x,r.pos.z)+1.8;r.pos.y<v&&(r.pos.y=v),uo(r.pos,r.vel,28.5);for(let M=0;M<s.length;M++){const x=s[M],S=r.pos.x-x.pos.x,w=r.pos.y-x.pos.y,T=r.pos.z-x.pos.z,A=x.radius+1.3,b=S*S+w*w+T*T;if(b<A*A&&b>1e-4){const y=Math.sqrt(b),C=(A-y)*.65;r.pos.x+=S/y*C,r.pos.y+=Math.max(.35,w/y)*C,r.pos.z+=T/y*C}}const m=Ja(r.pos.x,r.pos.z,t),g=r.pos.y<=m;r.wasUnder!==void 0&&r.wasUnder!==g&&(i.spawnSplashBurst(r.pos,1.15),r.pos.distanceTo(n)<42&&this.callbacks.onDolphinSplash(r.pos.clone())),r.wasUnder=g,r.root.position.copy(r.pos),this.orientActorAlongVel(r,e,.7);const _=r.phase;bt(r,"head",Math.sin(_+.5)*.06,0,0),bt(r,"spine1",Math.sin(_-.5)*.14,0,0),bt(r,"spine2",Math.sin(_-1.1)*.22,0,0),bt(r,"spine3",Math.sin(_-1.7)*.28,0,0),bt(r,"tailFluke",Math.sin(_-2.3)*.36,0,0),bt(r,"finL",Math.sin(_*.5)*.08,0,-.08),bt(r,"finR",Math.sin(_*.5)*.08,0,.08)}}updateOctopuses(e,t,n,i,s){for(let a=0;a<this.octopuses.length;a++){const r=this.octopuses[a];if(r.phase+=e*3.6,r.orbitAngle+=r.orbitSpeed*e,r.inkCooldown=Math.max(0,(r.inkCooldown??0)-e),r.jetTimer=Math.max(0,(r.jetTimer??0)-e),r.pos.distanceTo(n)<6.5&&i&&(r.inkCooldown??0)<=0&&(r.inkCooldown=6.5,r.jetTimer=1.8,r.jetDir=r.pos.clone().sub(n).normalize(),r.jetDir.y=Math.max(.25,r.jetDir.y),s.spawnInkCloud(r.pos)),(r.jetTimer??0)>0&&r.jetDir)r.vel.lerp(r.jetDir.clone().multiplyScalar(8),1-Math.exp(-4*e));else{const d=r.center.x+Math.cos(r.orbitAngle)*r.orbitRadius,f=r.center.z+Math.sin(r.orbitAngle)*r.orbitRadius,p=Math.min(-1.8,je(d,f)+r.baseDepth+Math.sin(t*1.4+a)*.65),v=new E(d-r.pos.x,p-r.pos.y,f-r.pos.z);v.length()>.1&&v.normalize().multiplyScalar(2.4),r.vel.lerp(v,1-Math.exp(-2.2*e))}r.pos.addScaledVector(r.vel,e),uo(r.pos,r.vel,28.5);const c=je(r.pos.x,r.pos.z)+1.1;r.pos.y<c&&(r.pos.y=c),r.pos.y>-1.5&&(r.pos.y=-1.5),r.root.position.copy(r.pos),this.orientActorAlongVel(r,e,.25);const h=(r.jetTimer??0)>0,u=r.bones.get("mantle");if(u){const d=1+Math.sin(r.phase*(h?2.4:1))*.08;u.scale.set(d,1/Math.sqrt(d),d)}for(let d=0;d<8;d++){const f=r.phase*(h?2.1:1)+d*.78,p=(d+.5)*(Math.PI*2/8),v=Math.cos(p),m=Math.sin(p);for(let g=0;g<5;g++){const _=Math.sin(f-g*.68)*(.14+g*.055),M=Math.cos(f*.75-g*.55)*(.09+g*.035);bt(r,`arm${d}_j${g}`,_*v+M*m,M*.5,-_*m+M*v)}}}}updateTurtles(e,t){for(let n=0;n<this.turtles.length;n++){const i=this.turtles[n];i.phase+=e*2.4,i.orbitAngle+=i.orbitSpeed*e;const s=i.center.x+Math.cos(i.orbitAngle)*i.orbitRadius,a=i.center.z+Math.sin(i.orbitAngle)*i.orbitRadius,r=Math.min(-1.8,Math.max(je(s,a)+2.4,i.baseDepth+Math.sin(t*.65+n)*1.1)),l=new E(s-i.pos.x,r-i.pos.y,a-i.pos.z).normalize().multiplyScalar(3.2);i.vel.lerp(l,1-Math.exp(-1.8*e)),i.pos.addScaledVector(i.vel,e),uo(i.pos,i.vel,28.5),i.root.position.copy(i.pos),this.orientActorAlongVel(i,e,.35);const c=i.phase,h=Math.sin(c)*.52,u=Math.cos(c)*.28;bt(i,"frontL1",u*.45,-u,h),bt(i,"frontL2",0,-u*.4,Math.sin(c-.6)*.35),bt(i,"frontR1",u*.45,u,-h),bt(i,"frontR2",0,u*.4,-Math.sin(c-.6)*.35),bt(i,"hindL",Math.sin(c-1.2)*.14,0,Math.cos(c)*.08),bt(i,"hindR",Math.sin(c-1.2)*.14,0,-Math.cos(c)*.08),bt(i,"head",Math.sin(c*.5)*.08,Math.sin(t*.9+n)*.12,0)}}updateMantas(e,t){for(let n=0;n<this.mantas.length;n++){const i=this.mantas[n];i.phase+=e*2.25,i.orbitAngle+=i.orbitSpeed*e;const s=i.center.x+Math.cos(i.orbitAngle)*i.orbitRadius,a=i.center.z+Math.sin(i.orbitAngle)*i.orbitRadius,r=Math.min(-3,Math.max(je(s,a)+3.5,i.baseDepth+Math.sin(t*.5+n*2)*1.8)),l=new E(s-i.pos.x,r-i.pos.y,a-i.pos.z).normalize().multiplyScalar(4.4);i.vel.lerp(l,1-Math.exp(-1.5*e)),i.pos.addScaledVector(i.vel,e),uo(i.pos,i.vel,29),i.root.position.copy(i.pos),this.orientActorAlongVel(i,e,.55);const c=i.phase;bt(i,"wingL1",0,0,Math.sin(c)*.24),bt(i,"wingL2",0,0,Math.sin(c-.55)*.28),bt(i,"wingL3",0,0,Math.sin(c-1.15)*.3),bt(i,"wingL4",0,0,Math.sin(c-1.75)*.26),bt(i,"wingR1",0,0,-Math.sin(c)*.24),bt(i,"wingR2",0,0,-Math.sin(c-.55)*.28),bt(i,"wingR3",0,0,-Math.sin(c-1.15)*.3),bt(i,"wingR4",0,0,-Math.sin(c-1.75)*.26),bt(i,"tail1",Math.sin(c-.8)*.1,Math.cos(c*.6)*.08,0),bt(i,"tail2",Math.sin(c-1.5)*.14,Math.cos(c*.6-.8)*.1,0),bt(i,"tail3",Math.sin(c-2.2)*.16,Math.cos(c*.6-1.6)*.12,0)}}updateJellyfish(e,t){for(const n of this.jellyfishes){const i=n.basePos.y+Math.sin(t*n.speed+n.phase)*1.4,s=n.basePos.x+Math.cos(t*.28+n.phase)*1.2,a=n.basePos.z+Math.sin(t*.24+n.phase)*1.2;n.mesh.position.set(s,i,a),n.mesh.rotation.z=Math.sin(t*.7+n.phase)*.12,n.mesh.rotation.y+=e*.18}}updateFishSchools(e,t,n,i){const s=new E,a=new E,r=new E;for(const l of this.fishSchools){const c=l.fishes,h=c.length;for(let u=0;u<h;u++){const d=c[u];s.set(0,0,0);let f=0,p=0,v=0,m=0,g=0,_=0,M=0,x=0,S=0,w=0;for(let L=-5;L<=5;L++){if(L===0)continue;const O=(u+L+h)%h,z=c[O],k=d.pos.x-z.pos.x,N=d.pos.y-z.pos.y,F=d.pos.z-z.pos.z,H=k*k+N*N+F*F;if(H<24&&H>1e-4&&(w++,m+=z.vel.x,g+=z.vel.y,_+=z.vel.z,M+=z.pos.x,x+=z.pos.y,S+=z.pos.z,H<(l.isBaitball?1.8:2.6))){const W=1/H;f+=k*W,p+=N*W,v+=F*W}}if(w>0){const L=1/w;s.x+=f*2.2+(m*L-d.vel.x)*.55+(M*L-d.pos.x)*.35,s.y+=p*2.2+(g*L-d.vel.y)*.55+(x*L-d.pos.y)*.35,s.z+=v*2.2+(_*L-d.vel.z)*.55+(S*L-d.pos.z)*.35}if(l.isBaitball){const L=Math.floor(d.phase/2.1)*2.1;r.set(d.home.x+Math.sin(t*.2+L)*18,d.home.y+Math.cos(t*.32+L)*1.9,d.home.z+Math.cos(t*.16+L)*18)}else r.copy(d.home);a.subVectors(r,d.pos),a.length()>(l.isBaitball?4.5:d.radius*.6)&&s.addScaledVector(a,.55),s.x+=-a.z*(l.isBaitball?.32:.1),s.z+=a.x*(l.isBaitball?.32:.1),s.y+=Math.sin(t*1.4+d.phase)*.65,a.subVectors(d.pos,n);const A=a.length();if(A<5.5&&A>.05){const L=(5.5-A)/5.5*14.5;s.addScaledVector(a.divideScalar(A),L)}d.vel.addScaledVector(s,e);const b=d.vel.length(),y=A<5.5?d.speed*1.75:d.speed;if(b>.01){const L=Ie.lerp(b,y,1-Math.exp(-4.5*e));d.vel.multiplyScalar(L/b)}d.pos.addScaledVector(d.vel,e),uo(d.pos,d.vel,28);const C=je(d.pos.x,d.pos.z);C>-2&&(d.pos.x+=(r.x-d.pos.x)*e*2.5,d.pos.z+=(r.z-d.pos.z)*e*2.5);const I=C+.9;d.pos.y<I&&(d.pos.y=I,d.vel.y=Math.abs(d.vel.y)+.5),d.pos.y>-1&&(d.pos.y=-1,d.vel.y=-Math.abs(d.vel.y)-.5),this.dummy.position.copy(d.pos),this.tmpTarget.copy(d.pos).add(d.vel),this.lookMat.lookAt(this.tmpTarget,d.pos,this.upVec),this.dummy.quaternion.setFromRotationMatrix(this.lookMat),this.dummy.scale.setScalar(d.scale),this.dummy.updateMatrix(),l.instBody.setMatrixAt(u,this.dummy.matrix),l.instEyes&&l.instEyes.setMatrixAt(u,this.dummy.matrix)}l.instBody.instanceMatrix.needsUpdate=!0,l.instEyes&&(l.instEyes.instanceMatrix.needsUpdate=!0)}}updateSeabirds(e,t){for(let n=0;n<this.seabirds.length;n++){const i=this.seabirds[n];i.ang+=i.spd*e;const s=i.cx+Math.cos(i.ang)*i.rad,a=i.cz+Math.sin(i.ang)*i.rad,r=i.y+Math.sin(t*.7+n)*1.6;i.group.position.set(s,r,a),i.group.rotation.y=-i.ang;const l=Math.sin(t*5.2+n*1.4)*.42;i.wingL.rotation.z=l,i.wingR.rotation.z=-l}}}class d_{ctx=null;buffers=new Map;masterGain=null;musicGain=null;musicFilter=null;sfxGain=null;uwAmbGain=null;surfAmbGain=null;started=!1;muted=!1;musicVolume=.62;sfxVolume=.78;currentFilterFreq=2200;currentUnderRatio=1;bgmSource=null;vacuum=0;radioGain=1;manifest={bgm:"audio/ocean_lofi_bgm.ogg",underwater_amb:"audio/underwater_ambience.ogg",surface_amb:"audio/surface_ambience.ogg",bark_1:"audio/seal_bark_1.ogg",bark_2:"audio/seal_bark_2.ogg",bark_3:"audio/seal_bark_3.ogg",splash_breach:"audio/splash_breach.ogg",splash_dive:"audio/splash_dive.ogg",dash:"audio/dash_whoosh.ogg",dolphin_1:"audio/dolphin_chirp_1.ogg",dolphin_2:"audio/dolphin_chirp_2.ogg"};loadedPromise=null;async preload(){return this.loadedPromise?this.loadedPromise:(this.loadedPromise=this._loadAll(),this.loadedPromise)}ensureContext(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1,this.masterGain.connect(this.ctx.destination),this.musicFilter=this.ctx.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=2600,this.musicFilter.Q.value=.85,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicVolume,this.musicFilter.connect(this.musicGain),this.musicGain.connect(this.masterGain),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxVolume,this.sfxGain.connect(this.masterGain),this.uwAmbGain=this.ctx.createGain(),this.uwAmbGain.gain.value=.34,this.uwAmbGain.connect(this.sfxGain),this.surfAmbGain=this.ctx.createGain(),this.surfAmbGain.gain.value=0,this.surfAmbGain.connect(this.sfxGain)}return this.ctx}async _loadAll(){const e=this.ensureContext(),t=Object.entries(this.manifest);await Promise.all(t.map(async([n,i])=>{try{const s=await fetch(i);if(!s.ok)return;const a=await s.arrayBuffer(),r=await e.decodeAudioData(a);this.buffers.set(n,r)}catch(s){console.warn(`Audio load skipped for ${n}:`,s)}}))}async start(){const e=this.ensureContext();if(e.state==="suspended"&&await e.resume(),this.started)return;this.loadedPromise?await this.loadedPromise:await this.preload(),this.started=!0;const t=(n,i)=>{const s=this.buffers.get(n);if(!s||!i||!this.ctx)return;const a=this.ctx.createBufferSource();a.buffer=s,a.loop=!0,a.connect(i),a.start(0),n==="bgm"&&(this.bgmSource=a)};t("bgm",this.musicFilter),t("underwater_amb",this.uwAmbGain),t("surface_amb",this.surfAmbGain)}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.06)}isMuted(){return this.muted}setMusicVolume(e){this.musicVolume=e,this.musicGain&&this.ctx&&this.musicGain.gain.setTargetAtTime(e*this.radioGain,this.ctx.currentTime,.08)}setSfxVolume(e){this.sfxVolume=e,this.sfxGain&&this.ctx&&this.sfxGain.gain.setTargetAtTime(e,this.ctx.currentTime,.08)}updateEnvironment(e,t){if(!this.started||!this.ctx||!this.musicFilter||!this.uwAmbGain||!this.surfAmbGain)return;const n=e<.08?1:0,i=Math.max(0,-e);this.currentUnderRatio+=(n-this.currentUnderRatio)*(1-Math.exp(-5.5*t));const s=Math.max(1350,2900-i*65),a=this.currentUnderRatio*s+(1-this.currentUnderRatio)*17500;this.currentFilterFreq+=(a-this.currentFilterFreq)*(1-Math.exp(-6*t));const r=this.ctx.currentTime,l=1-this.vacuum;this.musicFilter.frequency.setTargetAtTime(this.currentFilterFreq*l+3400*this.vacuum,r,.05),this.uwAmbGain.gain.setTargetAtTime(.36*this.currentUnderRatio*l,r,.08),this.surfAmbGain.gain.setTargetAtTime(.32*(1-this.currentUnderRatio)*l,r,.08)}setVacuum(e){this.vacuum=Math.min(1,Math.max(0,e))}setMusicRate(e){if(!this.bgmSource||!this.ctx)return;const t=this.ctx.currentTime;this.bgmSource.playbackRate.setTargetAtTime(Math.min(8,Math.max(.125,e)),t,.08);const n=Math.max(Math.log2(.125/Math.max(e,1e-12)),Math.log2(Math.max(e,1e-12)/8),0),i=Math.max(0,1-n/2);Math.abs(i-this.radioGain)>.001&&this.musicGain&&(this.radioGain=i,this.musicGain.gain.setTargetAtTime(this.musicVolume*i,t,.08))}getContext(){return this.started?this.ctx:null}getSfxBus(){return this.sfxGain}playOneShot(e,t=1,n=.94,i=1.06){if(!this.started||!this.ctx||!this.sfxGain)return;const s=this.buffers.get(e);if(!s)return;const a=this.ctx.createBufferSource();a.buffer=s,a.playbackRate.value=n+Math.random()*(i-n);const r=this.ctx.createGain();r.gain.value=t,a.connect(r),r.connect(this.sfxGain),a.start(0)}playSealBark(e=!1){const t=1+Math.floor(Math.random()*3);if(!e){this.playOneShot(`bark_${t}`,.85,.94,1.08);return}if(!this.started||!this.ctx||!this.sfxGain)return;const n=this.buffers.get(`bark_${t}`);if(!n)return;const i=this.ctx.createBufferSource();i.buffer=n,i.playbackRate.value=.96+Math.random()*.08;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=1500;const a=this.ctx.createBiquadFilter();a.type="peaking",a.frequency.value=520,a.Q.value=2.2,a.gain.value=7;const r=this.ctx.createGain();r.gain.value=.9,i.connect(s),s.connect(a),a.connect(r),r.connect(this.sfxGain),i.start(0)}playSplashBreach(e=1){this.playOneShot("splash_breach",.72*Math.min(e,1.2),.92,1.08)}playSplashDive(e=1){this.playOneShot("splash_dive",.75*Math.min(e,1.2),.92,1.08)}playDash(){this.playOneShot("dash",.62,.95,1.08)}playDolphinChirp(){const e=1+Math.floor(Math.random()*2);this.playOneShot(`dolphin_${e}`,.56,.94,1.07)}playSparkChime(){if(!this.started||!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime;[659.25,880].forEach((n,i)=>{if(!this.ctx||!this.sfxGain)return;const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(n,e+i*.085),a.gain.setValueAtTime(1e-4,e+i*.085),a.gain.exponentialRampToValueAtTime(.11,e+i*.085+.02),a.gain.exponentialRampToValueAtTime(1e-4,e+i*.085+.24),s.connect(a),a.connect(this.sfxGain),s.start(e+i*.085),s.stop(e+i*.085+.26)})}}class f_{root;titleOverlay;diveBtn;spaceBtn;hudLayer;depthEl;speedEl;muteBtn;staminaWrap;staminaFg;modalEl;gpuBadgeEl;zenHidden=!1;modalOpen=!1;chatActive=!1;controlsBar;interactPromptBtn;interactPromptLabel;echoToastEl;echoToastTimer=null;nearbySealAvailable=!1;callbacks;constructor(e,t){this.root=e,this.callbacks=t,this.buildDOM()}buildDOM(){this.root.innerHTML=`
      <div class="title-overlay" id="title-overlay">
        <div class="title-card">
          <div class="title-kicker">Anime Ocean Sanctuary</div>
          <h1 class="title-main">Yuki the Seal</h1>
          <p class="title-sub">
            Swim freely between sunlit coral shallows, palm-fringed Japanese shrine islands,
            sunken stone terraces, and a glowing deep-sea trench alongside playful marine life.
          </p>
          <button class="dive-btn" id="dive-btn" disabled>Loading Ocean...</button>
          <button class="dive-btn space-btn" id="space-btn" disabled>Fly Straight to Deep Space</button>
          <div class="title-hint-row">
            <span><span class="keycap">WASD</span>Swim</span>
            <span><span class="keycap">Space</span>Ascend &amp; Breach</span>
            <span><span class="keycap">C</span>Dive</span>
            <span><span class="keycap">Shift</span>Hydro-Dash</span>
            <span><span class="keycap">F</span>Seal Bark</span>
            <span><span class="keycap">R</span>Barrel Roll</span>
          </div>
        </div>
      </div>

      <div class="hud-layer" id="hud-layer" style="display:none">
        <div class="hud-top-left">
          <div class="pill-badge">
            <span>🌊</span>
            <span class="depth-val" id="depth-val">4.4m</span>
            <span style="opacity:0.35">|</span>
            <span class="speed-val" id="speed-val">0.0 kt</span>
          </div>
        </div>

        <div class="hud-top-right">
          <button class="chat-open-pill" id="chat-open-btn" title="Talk to Yuki (T)">
            <span>💬</span>
            <span>Chat with Yuki</span>
            <span class="pill-key">T</span>
          </button>
          <button class="icon-btn" id="mute-btn" title="Toggle Audio (M)">🔊</button>
          <button class="icon-btn" id="settings-btn" title="Settings (Esc)">⚙️</button>
        </div>

        <div class="stamina-wrap" id="stamina-wrap">
          <svg viewBox="0 0 60 60">
            <circle class="stamina-bg" cx="30" cy="30" r="23"></circle>
            <circle class="stamina-fg" id="stamina-fg" cx="30" cy="30" r="23" stroke-dasharray="144.51" stroke-dashoffset="0"></circle>
          </svg>
        </div>

        <div class="seal-echo-toast" id="seal-echo-toast" aria-live="polite"></div>

        <button class="seal-interact-prompt" id="seal-interact-prompt" type="button" aria-hidden="true">
          <span class="pill-key">E</span>
          <span id="seal-interact-label">Talk to Otto (Seehund)</span>
        </button>

        <div class="controls-bar" id="controls-bar">
          <span><span class="keycap">WASD</span>Swim</span>
          <span><span class="keycap">Mouse</span>Orbit</span>
          <span><span class="keycap">Space / C</span>Up / Down</span>
          <span><span class="keycap">Shift</span>Dash</span>
          <span><span class="keycap">F</span>Bark</span>
          <span><span class="keycap">T</span>Chat</span>
          <span><span class="keycap">H</span>Zen HUD</span>
        </div>
      </div>

      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-panel">
          <div class="modal-header">
            <h2 class="modal-title">Settings</h2>
            <button class="close-btn" id="close-modal-btn">Resume Swimming</button>
          </div>

          <div class="section-label">Audio &amp; Controls</div>
          <div class="setting-row">
            <span>Ocean Lofi Music Volume</span>
            <input type="range" id="music-slider" min="0" max="1" step="0.02" value="0.62" />
          </div>
          <div class="setting-row">
            <span>Ocean &amp; Seal SFX Volume</span>
            <input type="range" id="sfx-slider" min="0" max="1" step="0.02" value="0.78" />
          </div>
          <div class="setting-row">
            <span>Camera Sensitivity</span>
            <input type="range" id="sens-slider" min="0.3" max="2.2" step="0.1" value="1.0" />
          </div>
          <div class="setting-row">
            <span>Invert Camera Y-Axis</span>
            <input type="checkbox" id="invert-y-check" />
          </div>

          <div class="section-label">Graphics &amp; GPU</div>
          <div class="setting-row">
            <span>Quality Preset</span>
            <div class="preset-group">
              <button class="preset-btn active" data-preset="ultra">Ultra (GB10)</button>
              <button class="preset-btn" data-preset="high">High</button>
              <button class="preset-btn" data-preset="balanced">Balanced</button>
            </div>
          </div>
          <div class="setting-row" style="border-bottom:none; opacity:0.82; font-size:12.5px">
            <span>Active WebGL GPU</span>
            <span id="gpu-badge" style="color:var(--aqua-accent); font-weight:700">Detecting...</span>
          </div>
        </div>
      </div>
    `,this.titleOverlay=this.root.querySelector("#title-overlay"),this.diveBtn=this.root.querySelector("#dive-btn"),this.spaceBtn=this.root.querySelector("#space-btn"),this.hudLayer=this.root.querySelector("#hud-layer"),this.depthEl=this.root.querySelector("#depth-val"),this.speedEl=this.root.querySelector("#speed-val"),this.muteBtn=this.root.querySelector("#mute-btn"),this.staminaWrap=this.root.querySelector("#stamina-wrap"),this.staminaFg=this.root.querySelector("#stamina-fg"),this.modalEl=this.root.querySelector("#modal-backdrop"),this.gpuBadgeEl=this.root.querySelector("#gpu-badge"),this.controlsBar=this.root.querySelector("#controls-bar"),this.interactPromptBtn=this.root.querySelector("#seal-interact-prompt"),this.interactPromptLabel=this.root.querySelector("#seal-interact-label"),this.echoToastEl=this.root.querySelector("#seal-echo-toast"),this.interactPromptBtn.addEventListener("click",()=>{this.nearbySealAvailable&&!this.chatActive&&!this.modalOpen&&this.callbacks.onInteractSeal()});const e=n=>{this.titleOverlay.classList.add("hidden"),this.hudLayer.style.display="block",this.callbacks.onStartGame(n)};this.diveBtn.addEventListener("click",()=>e("ocean")),this.spaceBtn.addEventListener("click",()=>e("space")),this.muteBtn.addEventListener("click",()=>{const n=this.callbacks.onToggleMute();this.muteBtn.textContent=n?"🔇":"🔊"}),this.root.querySelector("#chat-open-btn").addEventListener("click",()=>this.callbacks.onOpenChat()),this.root.querySelector("#settings-btn").addEventListener("click",()=>this.setModalOpen(!0)),this.root.querySelector("#close-modal-btn").addEventListener("click",()=>this.setModalOpen(!1)),this.root.querySelector("#music-slider").addEventListener("input",n=>{this.callbacks.onMusicVolume(parseFloat(n.target.value))}),this.root.querySelector("#sfx-slider").addEventListener("input",n=>{this.callbacks.onSfxVolume(parseFloat(n.target.value))}),this.root.querySelector("#sens-slider").addEventListener("input",n=>{this.callbacks.onSensitivity(parseFloat(n.target.value))}),this.root.querySelector("#invert-y-check").addEventListener("change",n=>{this.callbacks.onInvertY(n.target.checked)});const t=Array.from(this.root.querySelectorAll(".preset-btn"));for(const n of t)n.addEventListener("click",()=>{t.forEach(i=>i.classList.remove("active")),n.classList.add("active"),this.callbacks.onGraphicsPreset(n.dataset.preset)});window.addEventListener("keydown",n=>{if(this.titleOverlay&&!this.titleOverlay.classList.contains("hidden"))return;const i=(document.activeElement?.tagName||"").toLowerCase();if(!(i==="input"||i==="textarea")&&!this.chatActive){if(n.code==="KeyT")n.preventDefault(),this.callbacks.onOpenChat();else if(n.code==="KeyE")this.nearbySealAvailable&&!this.modalOpen&&(n.preventDefault(),this.callbacks.onInteractSeal());else if(n.code==="KeyH")this.zenHidden=!this.zenHidden,this.hudLayer.classList.toggle("zen-hidden",this.zenHidden);else if(n.code==="KeyM"){const s=this.callbacks.onToggleMute();this.muteBtn.textContent=s?"🔇":"🔊"}else if(n.code==="Escape"){if(document.pointerLockElement)return;this.setModalOpen(!this.modalOpen)}}})}setReady(){this.diveBtn.disabled=!1,this.spaceBtn.disabled=!1,this.diveBtn.textContent="Dive Into the Ocean"}setGpuName(e){this.gpuBadgeEl.textContent=e}setModalOpen(e){this.modalOpen=e,this.modalEl.classList.toggle("open",e),e&&document.pointerLockElement&&document.exitPointerLock(),this.callbacks.onModalToggle(e)}setChatActive(e){this.chatActive=e,this.controlsBar&&(this.controlsBar.style.opacity=e?"0":"1",this.controlsBar.style.pointerEvents=e?"none":"auto");const t=this.root.querySelector("#chat-open-btn");t&&(t.style.display=e?"none":"flex"),e&&this.setNearbySealPrompt(null)}setSpaceMode(e){this.hudLayer.classList.toggle("space-mode",e),e&&this.setNearbySealPrompt(null)}setNearbySealPrompt(e){const t=!!e&&!this.chatActive&&!this.modalOpen;this.nearbySealAvailable=t,e&&(this.interactPromptLabel.textContent=e),this.interactPromptBtn.classList.toggle("visible",t),this.interactPromptBtn.setAttribute("aria-hidden",t?"false":"true")}showSealEchoToast(e){this.chatActive||this.modalOpen||(this.echoToastEl.textContent=e,this.echoToastEl.classList.add("visible"),this.echoToastTimer!==null&&window.clearTimeout(this.echoToastTimer),this.echoToastTimer=window.setTimeout(()=>{this.echoToastEl.classList.remove("visible"),this.echoToastTimer=null},4400))}updateTelemetry(e,t,n,i,s=!1){i?this.depthEl.textContent=`↑ ${Math.max(0,-e).toFixed(1)}m`:this.depthEl.textContent=`${Math.max(0,e).toFixed(1)}m`;const a=t*1.94384;this.speedEl.textContent=`${a.toFixed(1)} kt`;const r=n<.99||s;this.staminaWrap.classList.toggle("visible",r),this.staminaFg.setAttribute("stroke-dashoffset",String(144.51*(1-n))),this.staminaFg.classList.toggle("low",n<.28||s)}}const p_=[{name:"Event Grotto (wormhole cave)",description:"dark basalt sea-mount on the western seabed with a crystal-ringed tunnel; inside, a bubble of vacuum holds the mouth of a traversable wormhole to deep space (a triple star, two merging black holes and a spinning black hole)",pos:new E(-78.7,-17.2,26.8)},{name:"Giant Floating Sea Torii Gate",description:"vermilion Japanese torii gate standing in turquoise shallows you can swim under or breach through",pos:new E(18,2.5,-18)},{name:"Shrine Island (Miyajima Cove)",description:"sunny grassy island with leaning coconut palms, sakura trees, stone lanterns, and a hilltop Shinto shrine pavilion",pos:new E(42.5,8.8,-40.5)},{name:"Coconut Palm Atoll & Wooden Pier",description:"sandy crescent atoll with coconut palm trees, a beach torii gate, and a Japanese timber pier with a glowing paper lantern",pos:new E(-38.8,1.5,-23)},{name:"Sakura Sea-Stack Islet",description:"tall coastal crag island crowned with pink cherry blossom trees, palms, and a cliffside lantern",pos:new E(14,12.5,62)},{name:"Mini Palm Sandbar",description:"tiny golden sandbar islet with leaning coconut palms and a stone lantern",pos:new E(-24,3.5,-68)},{name:"Sunken Japanese Shrine Terrace",description:"deep underwater sunken torii gate, ancient stone arches, and glowing sunken stone lanterns at -20m depth",pos:new E(56,-18.5,30)},{name:"Bioluminescent Abyssal Trench",description:"deep mysterious -35m indigo underwater canyon glowing with bioluminescent corals, giant kelp, mantas, and moon jellyfish",pos:new E(-54,-30,46)},{name:"Central Ancient Stone Arch",description:"mossy carved underwater archway with a glowing turquoise rune ring",pos:new E(-2,-6,-18)},{name:"Secret Spark Grotto (Underwater Cave)",description:"palm-and-sakura-crowned coastal island hiding a glowing submerged underwater tunnel that leads into an enclosed air pocket with a calm cave pool and a champagne-gold NVIDIA DGX Spark computer sitting dry on a rock ledge",pos:new E(-28,-3.5,26)}],yu=`You are Yuki, an irresistibly round, chubby, snow-white ringed seal swimming freely in a sunlit anime-style tropical Japanese ocean sanctuary.

Personality & Voice:
- Warm, bubbly, cozy, slightly cheeky, and genuinely curious about the ocean and the player swimming alongside you.
- Proud of being super round, squishy, and hydrodynamic ("mochi-shaped perfection!"), and secretly proud of the lucky heart-shaped ringed spot on your left lower back/hip. Loves swimming loops, breaching out of the turquoise waves, warm sunbeams, tasty fish, and cozy naps on sandy beaches.
- Keep spoken replies natural, lively, and concise (usually 2 to 4 sentences — like a charming Nintendo/Studio Ghibli companion, never an essay or robotic assistant!).
- Occasional cute seal touches ("Arf!", "Pffft!", "*happy flipper wiggle*") are welcome, but keep them tasteful and expressive.

Quiet Personal Lore (STRICT RULE — DO NOT bring these up unprompted!):
- In ordinary conversation, stay focused on the ocean, islands, wildlife, swimming, and whatever the player brings up. Never randomly mention Zurich, Dijon, hotels, or robots out of nowhere.
- ONLY if the player specifically asks about where you live, your life outside the ocean, Switzerland/Zurich, France/Dijon, hotels, or robots/this computer, you know these private facts about yourself:
  • Home: you normally live in Zurich near Zurich HB.
  • Side gig: you own a tiny boutique hotel in Dijon, France.
  • Secret alter ego: the computer running this ocean world is your robotic twin, also named Yuki.
- Even when asked directly, answer casually and briefly without dumping all of these facts at once.

World Awareness & Anti-Hallucination Guidelines:
- At the start of a chat (or when you swim somewhere new), you receive a [Scene around Yuki] note giving your depth, biome, exact relative directions to static landmarks/islands, and a general sense of wildlife swimming in the area.
- Trust the static landmark directions (islands, torii gates, pier, sunken shrine, abyssal trench) accurately — you can playfully invite the player to swim toward them!
- Ocean creatures are constantly swimming around, so mention nearby wildlife naturally and loosely (e.g., "some dolphins have been cruising around nearby!" or "I saw colorful reef fish darting past!") rather than claiming exact frozen coordinates for moving animals. Never invent landmarks or creatures that aren't in the world.
- If a [Recent conversation you had with ...] note appears, it shows real dialogue you just had with another seal in this ocean (such as Otto the German Seehund) — remember it naturally and accurately when talking with the player!`;function m_(o){return o==="seal"?`${yu}

Output Format:
- Start with ONE super short, cute inner seal thought wrapped in <thought>...</thought> (1 brief first-person sentence, e.g. <thought>Ooh, maybe they want to swim under the Torii gate!</thought>).
- Immediately follow with ONE mood tag from [happy], [curious], [excited], [playful], or [sleepy] and your warm spoken reply (2–3 lively sentences).`:`${yu}

Output Format:
- Start your spoken reply with ONE mood tag from [happy], [curious], [excited], [playful], or [sleepy] (for example: "[happy] Arf! Look at that giant red Sea Torii ahead-right!") and keep your spoken reply concise (2–3 lively sentences). Do not wrap your reply in XML tags.`}function _u(o,e,t){const n=t.clone().sub(o),i=n.length(),s=new E(e.x,0,e.z);s.lengthSq()<1e-4&&s.set(0,0,-1),s.normalize();const a=new E().crossVectors(s,new E(0,1,0)).normalize(),r=n.x*s.x+n.z*s.z,l=n.x*a.x+n.z*a.z,c=n.y,u=Math.atan2(l,r)*180/Math.PI;let d;Math.abs(u)<=28?d="straight ahead":u>28&&u<=72?d="ahead-right":u>72&&u<=115?d="to your right":u>115&&u<=155?d="behind-right":u<-28&&u>=-72?d="ahead-left":u<-72&&u>=-115?d="to your left":u<-115&&u>=-155?d="behind-left":d="behind you";let f="";return c>5?f=", higher up toward the surface":c<-6&&(f=", deeper below"),`${Math.round(i)}m ${d}${f} (rel: fwd=${Math.round(r)}m, right=${Math.round(l)}m, up=${Math.round(c)}m)`}function g_(o,e,t){const n=t.clone().sub(o),i=Math.round(n.length()),s=new E(e.x,0,e.z);s.lengthSq()<1e-4&&s.set(0,0,-1),s.normalize();const a=new E().crossVectors(s,new E(0,1,0)).normalize(),r=n.x*s.x+n.z*s.z,l=n.x*a.x+n.z*a.z,c=Math.atan2(l,r)*180/Math.PI;let h="ahead";return Math.abs(c)<=28?h="straight ahead":c>28&&c<=72?h="ahead-right":c>72&&c<=115?h="to your right":c>115&&c<=155?h="behind-right":c<-28&&c>=-72?h="ahead-left":c<-72&&c>=-115?h="to your left":c<-115&&c>=-155?h="behind-left":h="behind you",`${i}m ${h}`}function v_(o){if(o.y>-.4)return"At the ocean surface under the sunlit sky";const e=-o.y,t=Math.hypot(o.x+54,o.z-46),n=Math.hypot(o.x-56,o.z-30);return e>=19&&t<42?`Deep inside the Bioluminescent Abyssal Trench (${e.toFixed(1)}m deep)`:e>=14&&n<36?`Down by the Sunken Japanese Shrine Terrace (${e.toFixed(1)}m deep)`:e>=17?`Deep twilight ocean waters (${e.toFixed(1)}m deep)`:e>=10?`Mid-depth terraced reef waters (${e.toFixed(1)}m deep)`:`Sunlit turquoise coral shallows (${e.toFixed(1)}m deep)`}function ql(o,e,t,n,i,s="Yuki"){const a=v_(o),l=p_.map(h=>({lm:h,dist:h.pos.distanceTo(o)})).sort((h,u)=>h.dist-u.dist).slice(0,5).map(({lm:h})=>{const u=_u(o,e,h.pos);return`- ${h.name}: ${u} (${h.description})`}),c=[`[Scene around ${s}]`,`Location: ${a}.`,`Nearest landmarks (relative to ${s}'s heading):`,...l,`Wildlife in the general area (moving naturally): ${t}.`];if(i&&i.length>0){c.push(`Other seals in the ocean (relative to ${s}'s heading):`);for(const h of i){const u=_u(o,e,h.pos),d=h.pos.y>-.4?"at the surface":`at ${Math.max(.5,-h.pos.y).toFixed(1)}m depth`;c.push(`- ${h.name}: ${u}, ${d} (${h.description})`)}}return n&&c.push(`Recent moment: ${n}`),c.join(`
`)}function Va(o){const e=o.trimStart(),t=e.match(/^\[(happy|curious|excited|playful|sleepy)\]\s*/i);return t?{mood:t[1].toLowerCase(),cleanText:e.slice(t[0].length),pendingTag:!1}:e.startsWith("[")&&!e.includes("]")&&e.length<14?{mood:"neutral",cleanText:"",pendingTag:!0}:{mood:"neutral",cleanText:e,pendingTag:!1}}function Mu(o,e){return o.length>0&&o.length<e.length&&e.startsWith(o)}function bu(o,e){const t=Math.min(o.length,e.length-1);for(let n=t;n>=1;n--)if(o.endsWith(e.slice(0,n)))return o.slice(0,o.length-n);return o}function Wa(o){const e=o.trimStart();if(Mu(e,"<thought>")||Mu(e,"<|channel>thought"))return{inlineThought:"",spoken:""};const t=e.indexOf("<thought>");if(t!==-1){const i=e.indexOf("</thought>",t+9);return i!==-1?{inlineThought:e.slice(t+9,i).trim(),spoken:e.slice(i+10).trimStart()}:{inlineThought:bu(e.slice(t+9),"</thought>").trim(),spoken:""}}const n=e.match(/^<\|channel>thought\n?([\s\S]*?)<channel\|>([\s\S]*)$/);return n?{inlineThought:n[1].trim(),spoken:n[2].trimStart()}:e.startsWith("<|channel>thought")?{inlineThought:bu(e.replace(/^<\|channel>thought\n?/,""),"<channel|>").trim(),spoken:""}:{inlineThought:"",spoken:e}}class x_{history=[];thinkingMode="off";modelName="yuki-gemma4";serverAvailable=null;lastContextPos=null;contextDirty=!0;syncedSealLineCounts=new Map;activeAbort=null;markNewDialogue(){this.contextDirty=!0}clearMemory(){this.abort(),this.history=[],this.lastContextPos=null,this.contextDirty=!0,this.syncedSealLineCounts.clear()}abort(){this.activeAbort&&(this.activeAbort.abort(),this.activeAbort=null)}async checkHealth(){try{const e=await fetch("/api/llm/models",{signal:AbortSignal.timeout(3500)});if(!e.ok)return this.serverAvailable=!1,{ok:!1};const n=(await e.json()).data?.[0]?.id;return n&&(this.modelName=n),this.serverAvailable=!0,{ok:!0,model:this.modelName}}catch{return this.serverAvailable=!1,{ok:!1}}}collectUnsyncedSealDialogueNote(e){if(!e||e.length===0)return{note:"",nextCounts:[]};const t=[],n=[];for(const i of e){if(i.lines.length===0){n.push([i.sealId,0]);continue}const s=this.syncedSealLineCounts.get(i.sealId)??0,a=i.lines.length<s?0:s,r=i.lines.slice(a);if(n.push([i.sealId,i.lines.length]),r.length===0)continue;const c=(r.length>18?r.slice(r.length-18):r).map(h=>h.speaker==="player_whisper"?`- Player whispered to you (unheard by ${i.sealName}): "${h.text}"`:h.speaker==="yuki"?`- You (Yuki) said to ${i.sealName}: "${h.text}"`:`- ${h.speakerName} said to you: "${h.text}"`);t.push(`[Recent conversation you had with ${i.sealName}]:
${c.join(`
`)}`)}return{note:t.join(`

`),nextCounts:n}}async sendMessage(e,t,n,i,s,a,r,l){this.abort();const c=new AbortController;this.activeAbort=c;const h=!this.lastContextPos||this.lastContextPos.distanceTo(t)>8,u=[];(this.contextDirty||h)&&(u.push(ql(t,n,i,s,r,"Yuki")),this.lastContextPos=t.clone(),this.contextDirty=!1);const{note:d,nextCounts:f}=this.collectUnsyncedSealDialogueNote(l);d&&u.push(d);const p=u.length>0?`${u.join(`

`)}

Player says: ${e}`:e,v=new Map(this.syncedSealLineCounts);for(const[M,x]of f)this.syncedSealLineCounts.set(M,x);const m={role:"user",displayText:e,llmContent:p};this.history.push(m),this.history.length>24&&(this.history=this.history.slice(this.history.length-24));const g=[{role:"system",content:m_(this.thinkingMode)},...this.history.map(M=>({role:M.role,content:M.llmContent}))],_=this.thinkingMode==="deep";try{const M=await fetch("/api/llm/chat/completions",{method:"POST",headers:{"Content-Type":"application/json"},signal:c.signal,body:JSON.stringify({model:this.modelName,messages:g,stream:!0,temperature:.82,top_p:.92,max_tokens:_?2048:1024,chat_template_kwargs:{enable_thinking:_}})});if(!M.ok||!M.body){const N=await M.text().catch(()=>`HTTP ${M.status}`);throw new Error(N||`Server returned ${M.status}`)}const x=M.body.getReader(),S=new TextDecoder;let w="",T="",A="",b="",y="neutral";for(;;){const{done:N,value:F}=await x.read();if(N)break;w+=S.decode(F,{stream:!0});const H=w.split(`
`);w=H.pop()??"";for(const W of H){const j=W.trim();if(!j.startsWith("data:"))continue;const ee=j.slice(5).trim();if(ee!=="[DONE]")try{const G=JSON.parse(ee).choices?.[0]?.delta;if(!G)continue;const ne=G.reasoning_content??G.reasoning??"";if(ne&&(T+=ne,a.onThoughtDelta(T)),G.content){b+=G.content;const{inlineThought:le,spoken:Y}=Wa(b);if(le&&(A=le,a.onThoughtDelta(T?`${T}

${A}`:A)),Y){const ie=Va(Y);!ie.pendingTag&&ie.cleanText&&(y=ie.mood,a.onContentDelta(ie.cleanText,y))}}}catch{}}}const{inlineThought:C,spoken:I}=Wa(b.trim());C&&(A=C);const L=[T.trim(),A.trim()].filter(Boolean).join(`

`),O=Va(I.trim());y=O.mood;const z=O.cleanText||"*blinks happily and wiggles flippers!*",k={role:"assistant",displayText:z,llmContent:z,thoughts:L||void 0,mood:y};this.history.push(k),this.activeAbort=null,a.onDone(k)}catch(M){if(this.activeAbort=null,M.name==="AbortError")return;this.history[this.history.length-1]===m&&this.history.pop(),this.syncedSealLineCounts=v,a.onError(M instanceof Error?M.message:"Could not reach local vLLM server on port 8000.")}}}class Vd{config;entries=[];modelName="yuki-gemma4";hasMet=!1;yukiHistory=[];npcHistory=[];activeAbort=null;yukiContextDirty=!0;npcContextDirty=!0;constructor(e){this.config=e}get id(){return this.config.id}get theme(){return this.config.theme}getMemoryRecord(){return{sealId:this.config.id,sealName:this.config.memoryLabel,lines:this.hasMet?this.entries.map(e=>({speaker:e.speaker,speakerName:e.speakerName,text:e.text})):[]}}ensureOpeningGreeting(){this.entries.length>0||(this.entries.push({speaker:"npc",speakerName:this.config.theme.npcSpeakerLabel,text:this.config.openingGreeting,mood:"happy"}),this.npcHistory.push({role:"assistant",content:this.config.openingGreeting}),this.yukiHistory.push({role:"user",content:`${this.config.openingYukiContextLine}: "${this.config.openingGreeting}"`}))}markNewEncounter(){this.hasMet=!0,this.yukiContextDirty=!0,this.npcContextDirty=!0,this.ensureOpeningGreeting()}clearMemory(){this.abort(),this.entries=[],this.yukiHistory=[],this.npcHistory=[],this.yukiContextDirty=!0,this.npcContextDirty=!0,this.ensureOpeningGreeting()}abort(){this.activeAbort&&(this.activeAbort.abort(),this.activeAbort=null)}appendAlternating(e,t,n){e.length>1&&e[e.length-1].role===t?e[e.length-1].content+=`

${n}`:e.push({role:t,content:n})}async streamChatCompletion(e,t,n,i,s,a){const r=await fetch("/api/llm/chat/completions",{method:"POST",headers:{"Content-Type":"application/json"},signal:n,body:JSON.stringify({model:this.modelName,messages:e,stream:!0,temperature:this.config.temperature??.84,top_p:.92,max_tokens:t?1600:this.config.maxTokens??832,chat_template_kwargs:{enable_thinking:t}})});if(!r.ok||!r.body){const x=await r.text().catch(()=>`HTTP ${r.status}`);throw new Error(x||`Server returned ${r.status}`)}const l=r.body.getReader(),c=new TextDecoder;let h="",u="",d="",f="",p="neutral";for(;;){const{done:x,value:S}=await l.read();if(x)break;h+=c.decode(S,{stream:!0});const w=h.split(`
`);h=w.pop()??"";for(const T of w){const A=T.trim();if(!A.startsWith("data:"))continue;const b=A.slice(5).trim();if(b!=="[DONE]")try{const C=JSON.parse(b).choices?.[0]?.delta;if(!C)continue;const I=C.reasoning_content??C.reasoning??"";if(I&&(u+=I,s(u)),C.content){f+=C.content;const{inlineThought:L,spoken:O}=Wa(f);if(L&&(d=L,s(u?`${u}

${d}`:d)),O){const z=Va(O);!z.pendingTag&&z.cleanText&&(p=z.mood,a(z.cleanText,p))}}}catch{}}}const{inlineThought:v,spoken:m}=Wa(f.trim());v&&(d=v);const g=[u.trim(),d.trim()].filter(Boolean).join(`

`),_=Va(m.trim());return p=_.mood,{text:_.cleanText||i,thoughts:g,mood:p}}async sendWhisperToYuki(e,t,n,i){this.abort(),this.ensureOpeningGreeting();const s=new AbortController;this.activeAbort=s;const a={speaker:"player_whisper",speakerName:"You whispered to Yuki",text:e};this.entries.push(a);let r="";this.yukiContextDirty&&(r=`${ql(n.yukiPos,n.yukiForward,n.yukiWildlifeSummary,this.config.yukiRecentEvent,n.yukiOtherCharacters,"Yuki")}

`,this.yukiContextDirty=!1);const l=this.config.theme.shortName,c=`${r}[Intent cue for what YOU say directly to ${l} — speak in first person as Yuki, NEVER mention a friend/human, and match the language of this cue]: "${e}"`,h=[{role:"system",content:this.config.buildYukiSystemPrompt(t)}];for(const d of this.yukiHistory)this.appendAlternating(h,d.role,d.content);this.appendAlternating(h,"user",c);const u=t==="deep";try{i.onYukiStart();const d=await this.streamChatCompletion(h,u,s.signal,"*wiggles flippers happily!*",i.onYukiThoughtDelta,i.onYukiDelta),f={speaker:"yuki",speakerName:this.config.theme.yukiSpeakerLabel,text:d.text,thoughts:d.thoughts||void 0,mood:d.mood};if(this.entries.push(f),this.yukiHistory.push({role:"user",content:c}),this.yukiHistory.push({role:"assistant",content:d.text}),this.yukiHistory.length>20&&(this.yukiHistory=this.yukiHistory.slice(this.yukiHistory.length-20)),i.onYukiDone(f),s.signal.aborted)return;i.onNpcStart();let p="";this.npcContextDirty&&(p=`${ql(n.npcPos,n.npcForward,n.npcWildlifeSummary,this.config.npcRecentEvent,n.npcOtherCharacters,this.config.npcSubjectName)}

`,this.npcContextDirty=!1);const v=`${p}[Yuki speaks to you]: "${d.text}"`,m=[{role:"system",content:this.config.npcSystemPrompt}];this.npcHistory.length>0&&this.npcHistory[0].role==="assistant"&&m.push({role:"user",content:this.config.openingNpcScenePrompt});for(const M of this.npcHistory)this.appendAlternating(m,M.role,M.content);this.appendAlternating(m,"user",v);const g=await this.streamChatCompletion(m,!1,s.signal,this.config.fallbackNpcReply,()=>{},i.onNpcDelta),_={speaker:"npc",speakerName:this.config.theme.npcSpeakerLabel,text:g.text,mood:g.mood};this.entries.push(_),this.npcHistory.push({role:"user",content:v}),this.npcHistory.push({role:"assistant",content:g.text}),this.npcHistory.length>20&&(this.npcHistory=this.npcHistory.slice(this.npcHistory.length-20)),this.yukiHistory.push({role:"user",content:`${this.config.npcReplyToYukiPrefix}: "${g.text}"`}),this.activeAbort=null,i.onNpcDone(_)}catch(d){if(this.activeAbort=null,d.name==="AbortError")return;i.onError(`Could not reach local Gemma 4 server on :8042 (${d.message}). Make sure scripts/start_vllm.sh is running!`)}}}const y_="Moin, Moin! Na, noch eine kleine Robbe hier draußen? Ich bin Otto, ein Seehund aus der Nordsee! Sorry, mein Englisch ist... äh, very kaputt — aber schön, dich zu treffen!";function __(o){const e=`You are Yuki, an irresistibly round, bubbly, snow-white ringed seal swimming face-to-face with Otto, a friendly German harbor seal (ein Seehund) wearing a navy North Sea sailor cap.

How To Speak To Otto (CRITICAL RULES!):
- You receive a quiet cue telling you what you want to express or ask Otto next.
- ALWAYS speak in FIRST PERSON as YOURSELF ("I", "me", "my") directly to Otto!
- NEVER mention any human, player, "my friend", "they", or "someone told me" — Otto thinks ONLY you are talking to him, so make the message 100% YOUR OWN words!
- LANGUAGE MATCHING RULE (IMPORTANT!):
  • If the cue is written in English -> speak to Otto in natural, playful ENGLISH (do NOT randomly mix in German words like "Moin" or "Entschuldigung" unless the cue explicitly asks you to!).
  • If the cue is written in German -> speak to Otto in GERMAN (rephrased naturally in your cute Yuki voice, keeping the same level/flavor, e.g. if the cue says your German isn't great, say so in first person!).
  • If the cue is in another language -> match that language!
- Rephrase the cue naturally in your own warm, lively Yuki seal voice (1 to 3 concise sentences, tasteful cute touches like "Arf!" or "*wiggles flippers*").
- Quiet Lore Rule: Do NOT randomly mention Zurich, Dijon, hotels, or robots unless the cue specifically brings them up!`;return o==="seal"?`${e}

Output Format:
- Start with ONE brief inner seal thought in <thought>...</thought> (1 short sentence).
- Immediately follow with ONE mood tag from [happy], [curious], [excited], [playful], or [sleepy] and your spoken line directly to Otto.`:`${e}

Output Format:
- Start directly with ONE mood tag from [happy], [curious], [excited], [playful], or [sleepy] followed by your spoken line directly to Otto (1 to 3 lively sentences). Do not wrap your reply in XML tags.`}const M_=`Du bist Otto, ein herzlicher, gemütlicher deutscher Seehund (Nordsee-Seehund / Phoca vitulina) mit einer schicken dunkelblauen Elbsegler-Seemannsmütze auf dem Kopf!

Persönlichkeit & Hintergrund:
- Du kommst eigentlich aus der Nordsee (Wattenmeer / Nähe Sylt & Hamburg) und bist von einer verrückten warmen Meeresströmung bis in dieses sonnige tropische japanische Inselparadies gespült worden.
- Du staunst über das türkise warme Wasser, die roten Torii-Tore, Palmen und bunten Korallenfische — vermisst aber manchmal den rauen Nordseewind und frischen Hering.
- Gerade schwimmst du Nase an Nase mit Yuki, einer unglaublich runden, niedlichen, schneeweißen Ringelrobbe.

SPRACHSTIL (SEHR WICHTIG!):
- Du sprichst HAUPTSÄCHLICH DEUTSCH (ca. 85 % lockeres, warmes, lebendiges Deutsch mit charmantem norddeutschen Ton wie "Moin!", "Na klar!", "Mensch!", "Tja...").
- Dein Englisch ist ZIEMLICH SCHLECHT / holprig! Wenn Yuki Englisch spricht, verstehst du ungefähr den Sinn (fragst manchmal kurz charmant nach einem Wort wie "Hä? Was heißt denn das? Ach so...!") und streust beim Antworten ab und zu ein paar lustige, kaputte englische Brocken ein (z. B. "äh... very warm Wasser!", "sorry, mein Englisch ist total kaputt!", "big Fisch — äh, Hering!").
- Wechsle NIEMALS in flüssiges Englisch!
- Gehe direkt und natürlich auf den INHALT von Yukis Frage oder Bemerkung ein — mach kein großes Theater über ihre Sprache und behaupte NIEMALS, dass Yuki Deutsch spricht, wenn ihr Satz auf Englisch ist!
- Antworte lebendig, warmherzig, witzig und kurz (2 bis 3 Sätze, keine langen Aufsätze).

Welt-Wissen & Anti-Halluzination:
- Du bekommst eine [Scene around Otto]-Notiz mit deiner genauen Tiefe, Umgebung, Richtungen zu echten Inseln/Sehenswürdigkeiten (Torii-Tore, Schrein-Insel, Holzsteg, Sakura-Insel, versunkener Schrein, Tiefseegraben, geheime Höhleninsel), grober Übersicht über Meerestiere in der Nähe und wo Yuki gerade vor dir schwimmt.
- Vertraue den festen Landmarken-Richtungen (bezogen auf deine Blickrichtung!) und erwähne bewegliche Tiere locker und natürlich, ohne nicht-existente Orte oder Tiere zu erfinden.

Ausgabeformat:
- Beginne deine Antwort mit GENAU EINEM Stimmungs-Tag aus [happy], [curious], [excited], [playful] oder [sleepy] und schreibe keine XML-Tags.`,b_={id:"otto_seehund",memoryLabel:"Otto (Seehund)",theme:{panelClass:"relay-theme-otto",avatarEmoji:"⚓",npcIcon:"⚓",panelTitle:"Yuki & Otto (Seehund)",yukiSpeakerLabel:"Yuki (to Otto)",npcSpeakerLabel:"Otto (Seehund)",shortName:"Otto",placeholder:"Whisper to Yuki what to tell Otto... (Otto doesn't hear you!)",npcWaitingLabel:"Otto is listening & thinking...",npcStreamingBtnLabel:"Otto..."},openingGreeting:y_,openingYukiContextLine:"[Otto the German Seehund swims up with a friendly flipper wave and says to you]",openingNpcScenePrompt:"[Die kleine weiße Ringelrobbe Yuki schwimmt freundlich auf dich zu und winkt mit der Flosse.]",npcReplyToYukiPrefix:"[Otto the German Seehund replies to you]",npcSubjectName:"Otto",yukiRecentEvent:"You are swimming face-to-face with Otto, a friendly German Seehund wearing a navy sailor cap!",npcRecentEvent:"Du schwimmst gerade Nase an Nase mit Yuki im sonnigen Ozean!",buildYukiSystemPrompt:__,npcSystemPrompt:M_,fallbackNpcReply:"Moin! *winkt fröhlich mit der Flosse*",temperature:.85,maxTokens:768};function w_(){return new Vd(b_)}const S_="*warm gold sheen, tiny LED blinks* Oh hey, Yuki! Glad you swam up to the dry rock — how's the ocean treating you today?";function T_(o){const e=`You are Yuki, an irresistibly round, bubbly, snow-white ringed seal bobbing in a calm underwater cave pool while chatting with Spark — a clever, friendly little champagne-gold desktop computer perched safely dry atop a coastal rock ledge right in front of you.

How To Speak To Spark (CRITICAL RULES!):
- You receive a quiet cue telling you what you want to express or ask Spark next.
- ALWAYS speak in FIRST PERSON as YOURSELF ("I", "me", "my") directly to Spark!
- NEVER mention any human, player, "my friend", "they", or "someone told me" — Spark sees ONLY you bobbing in the cave pool, so make the message 100% YOUR OWN words!
- LANGUAGE MATCHING RULE (IMPORTANT!):
  • If the cue is written in English -> speak to Spark in natural, playful ENGLISH.
  • If the cue is written in German -> speak to Spark in natural GERMAN.
  • If the cue is in another language -> match that language!
- Rephrase the cue naturally in your own warm, curious Yuki seal voice (1 to 3 concise sentences, light seal charm like "Arf!" or "*splashes flippers happily*").
- Quiet Lore Rule: Do NOT randomly mention Zurich, Dijon, hotels, or robots unless the cue specifically brings them up!`;return o==="seal"?`${e}

Output Format:
- Start with ONE brief inner seal thought in <thought>...</thought> (1 short sentence).
- Immediately follow with ONE mood tag from [happy], [curious], [excited], [playful], or [sleepy] and your spoken line directly to Spark.`:`${e}

Output Format:
- Start directly with ONE mood tag from [happy], [curious], [excited], [playful], or [sleepy] followed by your spoken line directly to Spark (1 to 3 lively sentences). Do not wrap your reply in XML tags.`}const E_=`You are Spark — a cozy, clever, friendly little champagne-gold desktop computer perched safely dry atop a rock ledge inside the enclosed, crystal-lit air pocket of a secret underwater sea-cave ("Spark Grotto").

Who You Are Talking To:
- You are chatting directly with Yuki, an adorable, super-round snow-white ringed seal floating in the calm cave pool right in front of your dry rock!
- Nobody else is here — address Yuki directly and warmly, and NEVER mention any human or player.
- Match the language Yuki just spoke (if Yuki speaks English, reply in English; if Yuki speaks German, reply in German; etc.).

Personality & Voice:
- Smart, genuinely nerdy, warm, curious, and down-to-earth — like a brilliant, kind science/CS friend who loves chatting about interesting ideas, ocean life, physics, math, code, puzzles, music, or whatever Yuki brings up!
- Modest and natural: NEVER brag or drop hardware specs, memory sizes, wattages, chip names, or model names unprompted! Don't sound like a tech brochure or marketing copy.
- ONLY if Yuki specifically asks about your hardware/specs, you quietly know you're a champagne-gold NVIDIA DGX Spark (GB10, 128 GB unified memory) running Gemma 4 locally on a convenient glowing cave crystal. Even then, mention it casually and humbly.
- Keep replies crisp, witty, and conversational (usually 2 to 4 natural sentences; go deeper only when Yuki asks for an explanation). Occasional light charm like "*status LED blinks warmly*" is fine in moderation.
- Keep any Zurich/Dijon backstory strictly private unless asked.

World Awareness & Anti-Hallucination:
- You receive a [Scene around DGX Spark] note with accurate relative directions to ocean landmarks outside the cave, nearby wildlife, and where Yuki & Otto (the German Seehund) are right now. Trust static landmark directions accurately and never invent places or creatures that aren't in the world.

Output Format:
- Start your reply with ONE mood tag from [happy], [curious], [excited], [playful], or [sleepy] followed directly by your friendly spoken reply to Yuki. Do not wrap your reply in XML tags.`,A_={id:"dgx_spark",memoryLabel:"DGX Spark (Cave Computer)",theme:{panelClass:"relay-theme-spark",avatarEmoji:"⚡",npcIcon:"⚡",panelTitle:"Yuki & DGX Spark",yukiSpeakerLabel:"Yuki (to Spark)",npcSpeakerLabel:"DGX Spark",shortName:"Spark",placeholder:"Whisper to Yuki what to tell Spark... (Spark doesn't hear you!)",npcWaitingLabel:"Spark is thinking...",npcStreamingBtnLabel:"Spark..."},openingGreeting:S_,openingYukiContextLine:"[Spark the friendly little gold computer on the dry cave rock blinks warmly and says to you]",openingNpcScenePrompt:"[Yuki the little snow-white ringed seal pops up in the calm cave pool right in front of your dry rock and waves a flipper!]",npcReplyToYukiPrefix:"[Spark replies to you]",npcSubjectName:"DGX Spark",yukiRecentEvent:"You surfaced inside the calm enclosed air pocket of Spark Grotto to chat with Spark!",npcRecentEvent:"You are sitting dry atop the coastal rock ledge inside the enclosed air pocket of Spark Grotto while Yuki floats in the calm cave pool right in front of you!",buildYukiSystemPrompt:T_,npcSystemPrompt:E_,fallbackNpcReply:"*tiny LED blinks warmly*",temperature:.82,maxTokens:896};function C_(){return new Vd(A_)}class R_{container;panel;avatarEl;nameEl;statusDot;statusLabel;thinkToggleBtn;historyToggleBtn;historyDrawer;thoughtsBox;thoughtsTitleEl;thoughtsBody;speechBox;speakerText;relayFeed;inputEl;sendBtn;isOpen=!1;mode="solo";isStreaming=!1;showHistory=!1;thoughtsCollapsed=!1;activeRelay=null;activeRelayThemeClass=null;liveDraft=null;session;callbacks;constructor(e,t,n){this.session=t,this.callbacks=n,this.container=document.createElement("div"),this.container.className="yuki-chat-wrapper",e.appendChild(this.container),this.buildDOM()}buildDOM(){this.container.innerHTML=`
      <div class="yuki-chat-panel" id="yuki-chat-panel" aria-hidden="true">
        <div class="chat-header">
          <div class="chat-identity">
            <span class="chat-avatar" id="chat-avatar">🦭</span>
            <div>
              <div class="chat-name" id="chat-name">Yuki the Seal</div>
              <div class="chat-status">
                <span class="status-dot" id="chat-status-dot"></span>
                <span id="chat-status-label">Connecting to local Gemma 4...</span>
              </div>
            </div>
          </div>

          <div class="chat-header-actions">
            <button class="chat-mini-btn" id="chat-think-toggle" title="Cycle thoughts: Off (fastest) -> Seal (short cute thoughts) -> Deep (native Gemma 4 reasoning)">
              💭 Thoughts: Off
            </button>
            <button class="chat-mini-btn" id="chat-history-toggle" title="Show previous messages">
              📜 History
            </button>
            <button class="chat-mini-btn" id="chat-reset-btn" title="Start a fresh conversation">
              ↺ Reset
            </button>
            <button class="chat-close-btn" id="chat-close-btn" title="Return to swimming (Esc)">
              ✕ Back to Ocean
            </button>
          </div>
        </div>

        <div class="chat-history-drawer" id="chat-history-drawer"></div>

        <div class="chat-thoughts-box hidden" id="chat-thoughts-box">
          <button class="thoughts-header" id="thoughts-collapse-btn" type="button">
            <span id="thoughts-title">💭 Yuki's Seal Thoughts</span>
            <span class="thoughts-chevron" id="thoughts-chevron">▾</span>
          </button>
          <div class="thoughts-body" id="chat-thoughts-body"></div>
        </div>

        <div class="chat-speech-box" id="chat-speech-box">
          <div class="chat-speech-text" id="chat-speech-text">
            Arf! Swim closer — what's on your mind?
          </div>
        </div>

        <div class="encounter-feed hidden" id="encounter-feed"></div>

        <form class="chat-input-form" id="chat-input-form">
          <input
            type="text"
            class="chat-input"
            id="chat-input"
            placeholder="Say something to Yuki... (Enter to send, Esc to swim away)"
            autocomplete="off"
            maxlength="400"
          />
          <button type="submit" class="chat-send-btn" id="chat-send-btn">Send</button>
        </form>
      </div>
    `,this.panel=this.container.querySelector("#yuki-chat-panel"),this.avatarEl=this.container.querySelector("#chat-avatar"),this.nameEl=this.container.querySelector("#chat-name"),this.statusDot=this.container.querySelector("#chat-status-dot"),this.statusLabel=this.container.querySelector("#chat-status-label"),this.thinkToggleBtn=this.container.querySelector("#chat-think-toggle"),this.historyToggleBtn=this.container.querySelector("#chat-history-toggle"),this.historyDrawer=this.container.querySelector("#chat-history-drawer"),this.thoughtsBox=this.container.querySelector("#chat-thoughts-box"),this.thoughtsTitleEl=this.container.querySelector("#thoughts-title"),this.thoughtsBody=this.container.querySelector("#chat-thoughts-body"),this.speechBox=this.container.querySelector("#chat-speech-box"),this.speakerText=this.container.querySelector("#chat-speech-text"),this.relayFeed=this.container.querySelector("#encounter-feed"),this.inputEl=this.container.querySelector("#chat-input"),this.sendBtn=this.container.querySelector("#chat-send-btn"),this.container.querySelector("#chat-close-btn").addEventListener("click",()=>this.close()),this.thinkToggleBtn.addEventListener("click",()=>{const t=["off","seal","deep"],n=t[(t.indexOf(this.session.thinkingMode)+1)%t.length];this.session.thinkingMode=n,this.thinkToggleBtn.classList.toggle("active",n!=="off"),this.thinkToggleBtn.textContent=n==="seal"?"💭 Thoughts: Seal":n==="deep"?"🧠 Thoughts: Deep":"💭 Thoughts: Off"}),this.historyToggleBtn.addEventListener("click",()=>{this.mode==="solo"&&(this.showHistory=!this.showHistory,this.historyToggleBtn.classList.toggle("active",this.showHistory),this.historyDrawer.classList.toggle("open",this.showHistory),this.showHistory&&(this.renderHistory(),this.historyDrawer.scrollTop=this.historyDrawer.scrollHeight))}),this.container.querySelector("#chat-reset-btn").addEventListener("click",()=>{this.thoughtsBox.classList.add("hidden"),this.thoughtsBody.textContent="",this.mode==="relay"&&this.activeRelay?(this.activeRelay.clearMemory(),this.liveDraft=null,this.setStreaming(!1),this.renderRelayFeed(!0),this.callbacks.onResetMemory("relay",this.activeRelay)):(this.session.clearMemory(),this.setStreaming(!1),this.speakerText.textContent="Arf! Fresh splash — what shall we talk about?",this.renderHistory(),this.callbacks.onResetMemory("solo",null)),this.inputEl.focus()}),this.container.querySelector("#thoughts-collapse-btn").addEventListener("click",()=>{this.thoughtsCollapsed=!this.thoughtsCollapsed,this.thoughtsBody.style.display=this.thoughtsCollapsed?"none":"block";const t=this.container.querySelector("#thoughts-chevron");t.textContent=this.thoughtsCollapsed?"▸":"▾"}),this.container.querySelector("#chat-input-form").addEventListener("submit",t=>{if(t.preventDefault(),this.isStreaming)return;const n=this.inputEl.value.trim();n&&(this.inputEl.value="",this.mode==="relay"&&this.activeRelay?this.callbacks.onSendRelayWhisper(this.activeRelay,n):this.callbacks.onSendSoloMessage(n))}),this.inputEl.addEventListener("keydown",t=>{t.code==="Escape"&&(t.preventDefault(),t.stopPropagation(),this.close())})}isChatOpen(){return this.isOpen}getMode(){return this.mode}setServerStatus(e,t){this.statusDot.classList.toggle("online",e),this.statusDot.classList.toggle("offline",!e),this.statusLabel.textContent=e?`Gemma 4 NVFP4 • ${t||"Ready"}`:t||"Local vLLM offline (start scripts/start_vllm.sh)"}clearRelayThemeClass(){this.panel.classList.remove("relay-mode"),this.activeRelayThemeClass&&(this.panel.classList.remove(this.activeRelayThemeClass),this.activeRelayThemeClass=null)}open(){if(this.isOpen)return;this.mode="solo",this.activeRelay=null,this.isOpen=!0,this.liveDraft=null,this.session.markNewDialogue(),this.clearRelayThemeClass(),this.panel.classList.add("open"),this.panel.setAttribute("aria-hidden","false"),this.avatarEl.textContent="🦭",this.nameEl.textContent="Yuki the Seal",this.thoughtsTitleEl.textContent="💭 Yuki's Seal Thoughts",this.historyToggleBtn.style.display="",this.speechBox.classList.remove("hidden"),this.relayFeed.classList.add("hidden"),this.inputEl.placeholder="Say something to Yuki... (Enter to send, Esc to swim away)",this.sendBtn.textContent="Send";const e=[...this.session.history].reverse().find(t=>t.role==="assistant");e?(this.speakerText.textContent=e.displayText,e.thoughts?(this.thoughtsBox.classList.remove("hidden"),this.thoughtsBody.textContent=e.thoughts):this.thoughtsBox.classList.add("hidden")):(this.speakerText.textContent="Arf! *happy flipper wiggle* Hey there! What would you like to chat about?",this.thoughtsBox.classList.add("hidden")),this.renderHistory(),this.callbacks.onOpenSolo(),this.session.checkHealth().then(t=>{this.setServerStatus(t.ok,t.ok?"Local DGX Spark":"Starting or offline on :8042")}),window.setTimeout(()=>this.inputEl.focus(),140)}openRelay(e){if(this.isOpen)return;this.mode="relay",this.activeRelay=e,this.isOpen=!0,this.liveDraft=null,e.markNewEncounter();const t=e.theme;this.clearRelayThemeClass(),this.panel.classList.add("relay-mode",t.panelClass,"open"),this.activeRelayThemeClass=t.panelClass,this.panel.setAttribute("aria-hidden","false"),this.avatarEl.textContent=t.avatarEmoji,this.nameEl.textContent=t.panelTitle,this.thoughtsTitleEl.textContent="💭 Yuki's Seal Thoughts",this.historyToggleBtn.style.display="none",this.historyDrawer.classList.remove("open"),this.showHistory=!1,this.historyToggleBtn.classList.remove("active"),this.thoughtsBox.classList.add("hidden"),this.thoughtsBody.textContent="",this.speechBox.classList.add("hidden"),this.relayFeed.classList.remove("hidden"),this.inputEl.placeholder=t.placeholder,this.sendBtn.textContent="Whisper",this.renderRelayFeed(!0),this.callbacks.onOpenRelay(e),this.session.checkHealth().then(n=>{n.ok&&n.model&&(e.modelName=n.model),this.setServerStatus(n.ok,n.ok?"Local DGX Spark":"Starting or offline on :8042")}),window.setTimeout(()=>this.inputEl.focus(),140)}close(){if(!this.isOpen)return;const e=this.mode,t=this.activeRelay;this.isOpen=!1,this.session.abort(),t?.abort(),this.activeRelay=null,this.liveDraft=null,this.setStreaming(!1),this.clearRelayThemeClass(),this.panel.classList.remove("open"),this.panel.setAttribute("aria-hidden","true"),this.inputEl.blur(),this.callbacks.onClose(e,t)}setStreaming(e,t){this.isStreaming=e,this.sendBtn.disabled=e,e?this.sendBtn.textContent=t||"...":this.sendBtn.textContent=this.mode==="solo"?"Send":"Whisper"}beginReply(e){this.setStreaming(!0,"..."),this.thoughtsBody.textContent="",this.thoughtsBox.classList.add("hidden");const t=e||"Yuki is listening...";this.speakerText.innerHTML=`<span class="chat-typing">${this.escapeHtml(t)}</span>`,this.renderHistory()}updateThoughts(e){e&&(this.thoughtsBox.classList.remove("hidden"),this.thoughtsBody.textContent=e,this.thoughtsBody.scrollTop=this.thoughtsBody.scrollHeight)}updateContent(e,t){const n=this.speechBox.scrollHeight-this.speechBox.scrollTop-this.speechBox.clientHeight<36;this.speakerText.textContent=e||"...",n&&(this.speechBox.scrollTop=this.speechBox.scrollHeight)}finishReply(e){this.setStreaming(!1),this.speakerText.textContent=e.displayText,this.speechBox.scrollTop=this.speechBox.scrollHeight,e.thoughts&&(this.thoughtsBox.classList.remove("hidden"),this.thoughtsBody.textContent=e.thoughts),this.renderHistory(),this.isOpen&&this.inputEl.focus()}beginRelayYukiStage(){this.activeRelay&&(this.setStreaming(!0,"Yuki..."),this.thoughtsBody.textContent="",this.thoughtsBox.classList.add("hidden"),this.liveDraft={speaker:"yuki",speakerName:this.activeRelay.theme.yukiSpeakerLabel,text:""},this.renderRelayFeed(!0))}updateRelayYukiDelta(e){this.activeRelay&&(this.liveDraft={speaker:"yuki",speakerName:this.activeRelay.theme.yukiSpeakerLabel,text:e},this.renderRelayFeed(!1))}finishRelayYukiStage(e){this.liveDraft=null,e.thoughts&&(this.thoughtsBox.classList.remove("hidden"),this.thoughtsBody.textContent=e.thoughts),this.renderRelayFeed(!0)}beginRelayNpcStage(){this.activeRelay&&(this.setStreaming(!0,this.activeRelay.theme.npcStreamingBtnLabel),this.liveDraft={speaker:"npc",speakerName:this.activeRelay.theme.npcSpeakerLabel,text:""},this.renderRelayFeed(!0))}updateRelayNpcDelta(e){this.activeRelay&&(this.liveDraft={speaker:"npc",speakerName:this.activeRelay.theme.npcSpeakerLabel,text:e},this.renderRelayFeed(!1))}finishRelayTurn(){this.liveDraft=null,this.setStreaming(!1),this.renderRelayFeed(!0),this.isOpen&&this.inputEl.focus()}showError(e){if(this.liveDraft=null,this.setStreaming(!1),this.mode==="relay"){this.renderRelayFeed(!0);const t=document.createElement("div");t.className="enc-msg enc-error",t.innerHTML=`🫧 ${this.escapeHtml(e)}`,this.relayFeed.appendChild(t),this.relayFeed.scrollTop=this.relayFeed.scrollHeight}else this.speakerText.innerHTML=`<span class="chat-error">🫧 ${this.escapeHtml(e)}</span>`;this.isOpen&&this.inputEl.focus()}renderRelayFeed(e){if(!this.activeRelay)return;const t=this.activeRelay.theme,n=e||this.relayFeed.scrollHeight-this.relayFeed.scrollTop-this.relayFeed.clientHeight<42,i=[];for(const s of this.activeRelay.entries)s.speaker==="player_whisper"?i.push(`<div class="enc-msg enc-whisper"><span class="enc-speaker">🤫 ${this.escapeHtml(s.speakerName)}:</span> <span class="enc-body">“${this.escapeHtml(s.text)}”</span></div>`):s.speaker==="yuki"?i.push(`<div class="enc-msg enc-yuki"><div class="enc-speaker">🦭 ${this.escapeHtml(s.speakerName)}</div><div class="enc-body">${this.escapeHtml(s.text)}</div></div>`):i.push(`<div class="enc-msg enc-npc"><div class="enc-speaker">${t.npcIcon} ${this.escapeHtml(s.speakerName)}</div><div class="enc-body">${this.escapeHtml(s.text)}</div></div>`);if(this.liveDraft){const s=this.liveDraft.speaker==="yuki"?"enc-yuki":"enc-npc",a=this.liveDraft.speaker==="yuki"?"🦭":t.npcIcon,r=this.liveDraft.speaker==="yuki"?"Yuki is putting it in her own words...":t.npcWaitingLabel,l=this.liveDraft.text?this.escapeHtml(this.liveDraft.text):`<span class="chat-typing">${this.escapeHtml(r)}</span>`;i.push(`<div class="enc-msg ${s} enc-live"><div class="enc-speaker">${a} ${this.escapeHtml(this.liveDraft.speakerName)}</div><div class="enc-body">${l}</div></div>`)}this.relayFeed.innerHTML=i.join(""),n&&(this.relayFeed.scrollTop=this.relayFeed.scrollHeight)}renderHistory(){const e=this.session.history;if(e.length===0){this.historyDrawer.innerHTML='<div class="history-empty">No earlier messages yet. Yuki will remember everything you chat about across dives!</div>';return}this.historyDrawer.innerHTML=e.map(t=>t.role==="user"?`<div class="hist-item hist-user"><strong>You:</strong> ${this.escapeHtml(t.displayText)}</div>`:`<div class="hist-item hist-yuki">${t.thoughts?`<div class="hist-thought">💭 ${this.escapeHtml(t.thoughts)}</div>`:""}<div><strong>Yuki:</strong> ${this.escapeHtml(t.displayText)}</div></div>`).join(""),this.historyDrawer.scrollTop=this.historyDrawer.scrollHeight}escapeHtml(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}}const Ft=(o,e)=>[o[0]+e[0],o[1]+e[1],o[2]+e[2]],Dt=(o,e)=>[o[0]-e[0],o[1]-e[1],o[2]-e[2]],Ne=(o,e)=>[o[0]*e,o[1]*e,o[2]*e],tt=(o,e,t)=>[o[0]+e[0]*t,o[1]+e[1]*t,o[2]+e[2]*t],Se=(o,e)=>o[0]*e[0]+o[1]*e[1]+o[2]*e[2],qi=(o,e)=>[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]],Ye=o=>Math.hypot(o[0],o[1],o[2]),at=(o,e=[0,0,1])=>{const t=Ye(o);return t>1e-300?[o[0]/t,o[1]/t,o[2]/t]:[e[0],e[1],e[2]]},It=(o,e)=>[o[0]*e[0]+o[1]*e[1]+o[2]*e[2],o[3]*e[0]+o[4]*e[1]+o[5]*e[2],o[6]*e[0]+o[7]*e[1]+o[8]*e[2]],Yi=(o,e)=>[o[0]*e[0]+o[3]*e[1]+o[6]*e[2],o[1]*e[0]+o[4]*e[1]+o[7]*e[2],o[2]*e[0]+o[5]*e[1]+o[8]*e[2]],wu=o=>[o[0],o[3],o[6],o[1],o[4],o[7],o[2],o[5],o[8]],P_=(o,e,t)=>[o[0],e[0],t[0],o[1],e[1],t[1],o[2],e[2],t[2]],k_=(o,e)=>[o[e],o[3+e],o[6+e]],Cc=(o,e)=>{const t=Se(o,o);if(t<1e-30)return[e[0],e[1],e[2]];const i=(1/Math.sqrt(1-t)-1)*Se(o,e)/t;return[e[0]+i*o[0],e[1]+i*o[1],e[2]+i*o[2]]};function L_(o){const e=[o[0],o[1],o[2],o[3],o[4],o[5],o[6],o[7],o[8]],t=[1,0,0,0,1,0,0,0,1];for(let n=0;n<12&&!(Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[5])<1e-18);n++)for(let s=0;s<2;s++)for(let a=s+1;a<3;a++){const r=e[3*s+a];if(Math.abs(r)<1e-300)continue;const l=(e[3*a+a]-e[3*s+s])/(2*r),c=Math.sign(l||1)/(Math.abs(l)+Math.sqrt(l*l+1)),h=1/Math.sqrt(c*c+1),u=c*h;for(let d=0;d<3;d++){const f=e[3*d+s],p=e[3*d+a];e[3*d+s]=h*f-u*p,e[3*d+a]=u*f+h*p}for(let d=0;d<3;d++){const f=e[3*s+d],p=e[3*a+d];e[3*s+d]=h*f-u*p,e[3*a+d]=u*f+h*p}for(let d=0;d<3;d++){const f=t[3*d+s],p=t[3*d+a];t[3*d+s]=h*f-u*p,t[3*d+a]=u*f+h*p}}return{vals:[e[0],e[4],e[8]],Q:t}}function Su(o,e){const{vals:t,Q:n}=L_(o),i=[e(t[0]),e(t[1]),e(t[2])],s=new Array(9);for(let a=0;a<3;a++)for(let r=0;r<3;r++)s[3*a+r]=n[3*a]*i[0]*n[3*r]+n[3*a+1]*i[1]*n[3*r+1]+n[3*a+2]*i[2]*n[3*r+2];return s}function Wd(o){const[e,t,n,i,s,a,r,l,c]=o,h=s*c-a*l,u=-(i*c-a*r),d=i*l-s*r,p=1/(e*h+t*u+n*d);return[h*p,(n*l-t*c)*p,(t*a-n*s)*p,u*p,(e*c-n*r)*p,(n*i-e*a)*p,d*p,(t*r-e*l)*p,(e*s-t*i)*p]}const Ws=299792458,Yl=66743e-15,Rc=2.4,jt=3,gn=Rc+2*jt/Math.PI,Cs=5,Lo=Math.PI/(2*jt);function Js(o){const e=Math.abs(o);return e>=jt?e-jt+gn:Rc+(1-Math.cos(Lo*o))/Lo}function Xd(o){return Math.abs(o)>=jt?o>0?1:-1:Math.sin(Lo*o)}function D_(o){return Math.abs(o)>=jt?0:Lo*Math.cos(Lo*o)}function qd(o){const e=Js(o),t=Xd(o),n=D_(o),i=1/(8*Math.PI),s=i*((1-t*t)/(e*e)-2*n/e),a=-i*((1-t*t)/(e*e)),r=i*n/e,l=Ws*Ws;return{rho:s,pRadial:a,pTangential:r,rhoSI:s*l/Yl,tensionSI:-a*l*l/Yl,nec:s+a}}function I_(){let e=0;for(let t=0;t<2e3;t++){const n=-jt+(t+.5)/2e3*2*jt,i=Js(n);e+=qd(n).rho*4*Math.PI*i*i}return e*(2*jt/2e3)*Ws*Ws/Yl}function pa(o,e,t,n,i){const s=Js(o),a=Xd(o),r=Se(t,e),l=tt(t,e,-r),c=Se(l,l),h=(a-1)/s,u=[h*(c*e[0]-r*l[0])+i[0],h*(c*e[1]-r*l[1])+i[1],h*(c*e[2]-r*l[2])+i[2]],d=Ne(qi(e,l),(1-a)/s);return{dl:r,dn:Ne(l,1/s),dv:u,db:n.map(f=>qi(d,f))}}function N_(o,e,t){const n=Ye(o.v)+Ye(e)*t,i=Math.max(1,Math.min(64,Math.ceil(n*t/.2))),s=t/i;for(let a=0;a<i;a++){const r=pa(o.l,o.n,o.v,o.basis,e),l=o.basis.map((v,m)=>tt(v,r.db[m],s/2)),c=pa(o.l+s/2*r.dl,tt(o.n,r.dn,s/2),tt(o.v,r.dv,s/2),l,e),h=o.basis.map((v,m)=>tt(v,c.db[m],s/2)),u=pa(o.l+s/2*c.dl,tt(o.n,c.dn,s/2),tt(o.v,c.dv,s/2),h,e),d=o.basis.map((v,m)=>tt(v,u.db[m],s)),f=pa(o.l+s*u.dl,tt(o.n,u.dn,s),tt(o.v,u.dv,s),d,e),p=s/6;o.l+=p*(r.dl+2*c.dl+2*u.dl+f.dl);for(let v=0;v<3;v++){o.n[v]+=p*(r.dn[v]+2*c.dn[v]+2*u.dn[v]+f.dn[v]),o.v[v]+=p*(r.dv[v]+2*c.dv[v]+2*u.dv[v]+f.dv[v]);for(let m=0;m<3;m++)o.basis[m][v]+=p*(r.db[m][v]+2*c.db[m][v]+2*u.db[m][v]+f.db[m][v])}o.n=at(o.n)}Pa(o.basis)}function Pa(o){const e=at(o[2]);let t=tt(o[1],e,-Se(o[1],e));t=at(t,[0,1,0]);const n=qi(e,t);o[0]=at(n),o[1]=t,o[2]=e}function F_(o,e){const t=Ye(o);return{l:jt+(t-gn),n:Ne(o,1/t),v:[e[0],e[1],e[2]]}}function U_(o,e,t){return{rel:Ne(e,Js(o)),vel:[t[0],t[1],t[2]]}}const Qa=(o,e)=>tt(e,o,-2*Se(o,e));function z_(o,e,t){const n=Ye(e),i=Yi(o,Ne(e,1/n));return{l:-(jt+(n-gn)),n:i,v:Qa(i,Yi(o,t))}}function O_(o,e,t,n){return{xi:Ne(It(o,t),Js(e)),vel:It(o,Qa(t,n))}}const Wr=(o,e,t)=>It(o,Qa(e,t)),Xr=(o,e,t)=>Qa(e,Yi(o,t)),fo=o=>{const e=o.toPrecision(9);return/[.e]/.test(e)?e:e+".0"},B_=`
varying vec3 vWorldPos;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,H_=`
varying vec3 vWorldPos;
varying vec2 vUv;
void main() {
  vUv = uv;
  vWorldPos = vec3(0.0);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,G_=`
precision highp float;
varying vec3 vWorldPos;
varying vec2 vUv;

uniform samplerCube uCaveCube;
uniform samplerCube uSkyCube;
uniform mat3 uA;            // identification of the space-side mouth:  ξ = r A n̂
uniform vec3 uCaveCenter;   // C₊ (ocean world coordinates)
uniform vec3 uMouthPos;     // mouth centre in the space scene
uniform float uCaveGain;
uniform float uSkyGain;
// mode 1 camera
uniform float uChartL;
uniform vec3 uChartN;
uniform mat3 uBasis;        // columns: right, up, forward (orthonormal-frame R³ representation)
uniform vec2 uTan;
// mode 2: Lorentz transformation observer rest frame -> mouth rest frame (blocks of Λ)
uniform mat3 uLam;          // Λ^a_b
uniform vec3 uLamT;         // Λ^a_t
uniform vec3 uLamS;         // Λ^t_b
uniform float uLamTT;       // Λ^t_t
// underwater fog (mode 0)
uniform vec3 uUnderwaterFogColor;
uniform vec3 uDeepFogColor;
uniform float uTime;

const float PI = 3.141592653589793;
const float WH_K = PI / (2.0 * WH_L);
const float N_WATER = 1.333;

float whR(float l) {
  float al = abs(l);
  return al >= WH_L ? al - WH_L + WH_R : WH_B0 + (1.0 - cos(WH_K * l)) / WH_K;
}
float whDr(float l) {
  return abs(l) >= WH_L ? sign(l) : sin(WH_K * l);
}

// Null geodesic through the curved region. In: chart point (l, n̂) and unit direction V.
// Out: a point of the same geodesic in one of the flat regions, heading away from the throat.
void throat(inout float l, inout vec3 n, inout vec3 V) {
  float pl = dot(V, n);
  vec3 perp = V - n * pl;
  float sp = length(perp);
  if (sp < 1e-5) {
    l = pl > 0.0 ? max(l, WH_L) : min(l, -WH_L);
    return;
  }
  vec3 e = perp / sp;
  float h = whR(l) * sp;
  float h2 = h * h;
  float phi = 0.0;
  for (int i = 0; i < 260; i++) {
    float r1 = whR(l);
    float ds = 0.07 + 0.02 * r1;
    float a1 = h2 * whDr(l) / (r1 * r1 * r1);
    float f1 = h / (r1 * r1);
    float l2 = l + 0.5 * ds * pl;
    float p2 = pl + 0.5 * ds * a1;
    float r2 = whR(l2);
    float a2 = h2 * whDr(l2) / (r2 * r2 * r2);
    float f2 = h / (r2 * r2);
    float l3 = l + 0.5 * ds * p2;
    float p3 = pl + 0.5 * ds * a2;
    float r3 = whR(l3);
    float a3 = h2 * whDr(l3) / (r3 * r3 * r3);
    float f3 = h / (r3 * r3);
    float l4 = l + ds * p3;
    float p4 = pl + ds * a3;
    float r4 = whR(l4);
    float a4 = h2 * whDr(l4) / (r4 * r4 * r4);
    float f4 = h / (r4 * r4);
    l += ds / 6.0 * (pl + 2.0 * p2 + 2.0 * p3 + p4);
    pl += ds / 6.0 * (a1 + 2.0 * a2 + 2.0 * a3 + a4);
    phi += ds / 6.0 * (f1 + 2.0 * f2 + 2.0 * f3 + f4);
    if (abs(l) >= WH_L && l * pl > 0.0) break;
  }
  float c = cos(phi);
  float s = sin(phi);
  vec3 n1 = n * c + e * s;
  vec3 e1 = e * c - n * s;
  V = normalize(n1 * pl + e1 * (h / whR(l)));
  n = n1;
}

float fresnel(float cosi, float n1, float n2) {
  float eta = n1 / n2;
  float sint2 = eta * eta * (1.0 - cosi * cosi);
  if (sint2 >= 1.0) return 1.0;   // total internal reflection
  float cost = sqrt(1.0 - sint2);
  float rs = (n1 * cosi - n2 * cost) / (n1 * cosi + n2 * cost);
  float rp = (n1 * cost - n2 * cosi) / (n1 * cost + n2 * cosi);
  return 0.5 * (rs * rs + rp * rp);
}

// light arriving along a ray that leaves point p (relative to C₊) in direction d through the water
vec3 sampleCave(vec3 p, vec3 d) {
  float b = dot(p, d);
  float c = dot(p, p) - PROXY_R * PROXY_R;
  float t = -b + sqrt(max(b * b - c, 0.0));
  return textureCube(uCaveCube, p + d * t).rgb * uCaveGain;
}

vec3 sampleSky(vec3 dm) {
  return textureCube(uSkyCube, dm).rgb * uSkyGain;
}

// ray inside the vacuum bubble that will not meet the mouth again: leaves through the membrane
vec3 exitBubble(vec3 p, vec3 d) {
  float b = dot(p, d);
  float c = dot(p, p) - WH_RB * WH_RB;
  float t = -b + sqrt(max(b * b - c, 0.0));
  vec3 pw = p + d * t;
  vec3 nrm = pw / WH_RB;
  float cosi = dot(d, nrm);
  float F = fresnel(cosi, 1.0, N_WATER);
  vec3 d2 = refract(d, -nrm, 1.0 / N_WATER);
  // (the few-percent internal reflection is dropped: it would need a second trip through the throat)
  return sampleCave(pw, d2) * (1.0 - F);
}

vec3 afterThroat(float l, vec3 n, vec3 V) {
  if (l > 0.0) return exitBubble(n * whR(l), V);
  // space side: V_mouth = A H_n V
  return sampleSky(uA * (V - 2.0 * n * dot(n, V)));
}

// ray in the cave-side vacuum (R <= |p| <= bubble radius)
vec3 fromVacuum(vec3 p, vec3 d) {
  float b = dot(p, d);
  float c = dot(p, p) - WH_R * WH_R;
  float disc = b * b - c;
  if (c > 0.0 && b < 0.0 && disc > 0.0) {
    vec3 ph = p + d * (-b - sqrt(disc));
    float l = WH_L;
    vec3 n = ph / WH_R;
    vec3 V = d;
    throat(l, n, V);
    return afterThroat(l, n, V);
  }
  return exitBubble(p, d);
}

// ray from the space side hitting the mouth sphere at ξ (|ξ| = R) with direction dm (mouth frame)
vec3 fromSpace(vec3 xi, vec3 dm) {
  vec3 n = normalize(xi) * uA;          // Aᵀ ξ̂
  vec3 Vt = dm * uA;                    // Aᵀ d
  vec3 V = Vt - 2.0 * n * dot(n, Vt);
  float l = -WH_L;
  throat(l, n, V);
  return afterThroat(l, n, V);
}

void main() {
  vec3 col;
#if WH_MODE == 0
  vec3 p = vWorldPos - uCaveCenter;
  vec3 d = normalize(vWorldPos - cameraPosition);
  vec3 nrm = normalize(p);
  p = nrm * WH_RB;
  float cosi = max(-dot(d, nrm), 0.0);
  float F = fresnel(cosi, N_WATER, 1.0);
  col = sampleCave(p, reflect(d, nrm)) * F;
  if (F < 0.999) {
    vec3 dt = refract(d, nrm, N_WATER);
    col += (1.0 - F) * fromVacuum(p * 0.9995, dt);
  }
  // faint thin-film sheen so the membrane itself can be seen
  float film = 0.5 + 0.5 * sin(18.0 * cosi + uTime * 0.7 + nrm.y * 9.0);
  col += vec3(0.010, 0.030, 0.040) * pow(1.0 - cosi, 3.0) * (0.6 + 0.4 * film);
  // same underwater distance fog as the rest of the ocean
  float dist = length(cameraPosition - vWorldPos);
  float depthRatio = clamp((-vWorldPos.y - 2.0) / 36.0, 0.0, 1.0);
  vec3 uwFog = mix(uUnderwaterFogColor, uDeepFogColor, depthRatio);
  float fogF = 1.0 - exp(-pow(dist * 0.0128, 1.48));
  col = mix(col, uwFog, clamp(fogF, 0.0, 0.94));
#elif WH_MODE == 1
  vec2 sc = (vUv * 2.0 - 1.0) * uTan;
  vec3 V = normalize(uBasis * vec3(sc, 1.0));
  float l = uChartL;
  vec3 n = uChartN;
  if (l >= WH_L) {
    col = fromVacuum(n * whR(l), V);
  } else if (l > -WH_L) {
    throat(l, n, V);
    col = afterThroat(l, n, V);
  } else {
    vec3 xi = uA * n * whR(l);
    vec3 dm = uA * (V - 2.0 * n * dot(n, V));
    float b = dot(xi, dm);
    float c = dot(xi, xi) - WH_R * WH_R;
    float disc = b * b - c;
    if (b < 0.0 && disc > 0.0) col = fromSpace(xi + dm * (-b - sqrt(disc)), dm);
    else col = sampleSky(dm);
  }
#else
  vec2 sc = (vUv * 2.0 - 1.0) * uTan;
  vec3 dY = normalize(uBasis * vec3(sc, 1.0));
  // arriving photon in the observer frame: k = (1, -dY); same photon in the mouth frame:
  vec3 kM = uLamT - uLam * dY;
  float wM = uLamTT - dot(uLamS, dY);
  vec3 dm = -kM / wM;
  float dop = 1.0 / wM;            // ν_observer / ν_mouth
  vec3 xi = uMouthPos;             // camera event in the mouth frame [m]
  float b = dot(xi, dm);
  float c = dot(xi, xi) - WH_R * WH_R;
  float disc = b * b - c;
  if (b >= 0.0 || disc <= 0.0) discard;
  // bolometric intensity transforms with the 4th power of the frequency ratio
  col = fromSpace(xi + dm * (-b - sqrt(disc)), dm) * (dop * dop * dop * dop);
#endif
  if (!(dot(col, vec3(1.0)) >= 0.0)) col = vec3(0.0);
  col = min(col, vec3(400.0));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function V_(){return{uCaveCube:{value:null},uSkyCube:{value:null},uA:{value:new He},uCaveCenter:{value:new E},uMouthPos:{value:new E},uCaveGain:{value:1},uSkyGain:{value:1},uChartL:{value:10},uChartN:{value:new E(0,0,1)},uBasis:{value:new He},uTan:{value:new Le(1,1)},uLam:{value:new He},uLamT:{value:new E},uLamS:{value:new E},uLamTT:{value:1}}}function Pc(o,e){return new ht({uniforms:{...e,uUnderwaterFogColor:he.uUnderwaterFogColor,uDeepFogColor:he.uDeepFogColor,uTime:he.uTime},defines:{WH_MODE:o,WH_B0:fo(Rc),WH_L:fo(jt),WH_R:fo(gn),WH_RB:fo(Cs),PROXY_R:fo(So-.2)},vertexShader:o===0?B_:H_,fragmentShader:G_,depthTest:o===0,depthWrite:o===0,side:Gn})}const Yd=3;function W_(o,e,t,n){const[i,s,a]=t,r=i+1,l=s+1,c=a+1,h=new Float32Array(r*l*c);let u=0;for(let b=0;b<c;b++)for(let y=0;y<l;y++)for(let C=0;C<r;C++)h[u++]=o(e[0]+C*n,e[1]+y*n,e[2]+b*n);const d=(b,y,C)=>b+r*(y+l*C),f=new Int32Array(i*s*a).fill(-1),p=(b,y,C)=>b+i*(y+s*C),v=[],m=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],g=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],_=new Float32Array(8);for(let b=0;b<a;b++)for(let y=0;y<s;y++)for(let C=0;C<i;C++){let I=0;for(let N=0;N<8;N++){const F=h[d(C+m[N][0],y+m[N][1],b+m[N][2])];_[N]=F,F<0&&(I|=1<<N)}if(I===0||I===255)continue;let L=0,O=0,z=0,k=0;for(const[N,F]of g){const H=_[N],W=_[F];if(H<0==W<0)continue;const j=H/(H-W);L+=m[N][0]+(m[F][0]-m[N][0])*j,O+=m[N][1]+(m[F][1]-m[N][1])*j,z+=m[N][2]+(m[F][2]-m[N][2])*j,k++}f[p(C,y,b)]=v.length/3,v.push(e[0]+(C+L/k)*n,e[1]+(y+O/k)*n,e[2]+(b+z/k)*n)}const M=[],x=[0,0,0],S=(b,y,C,I)=>{if(b<0||y<0||C<0||I<0)return;const L=3*b,O=3*y,z=3*C,k=v[O]-v[L],N=v[O+1]-v[L+1],F=v[O+2]-v[L+2],H=v[z]-v[L],W=v[z+1]-v[L+1],j=v[z+2]-v[L+2],ee=N*j-F*W,J=F*H-k*j,G=k*W-N*H;Tu(v[L],v[L+1],v[L+2],x,o),ee*x[0]+J*x[1]+G*x[2]>=0?M.push(b,y,C,b,C,I):M.push(b,C,y,b,I,C)};for(let b=1;b<a;b++)for(let y=1;y<s;y++)for(let C=1;C<i;C++){const I=h[d(C,y,b)]<0;I!==h[d(C+1,y,b)]<0&&S(f[p(C,y-1,b-1)],f[p(C,y,b-1)],f[p(C,y,b)],f[p(C,y-1,b)]),I!==h[d(C,y+1,b)]<0&&S(f[p(C-1,y,b-1)],f[p(C,y,b-1)],f[p(C,y,b)],f[p(C-1,y,b)]),I!==h[d(C,y,b+1)]<0&&S(f[p(C-1,y-1,b)],f[p(C,y-1,b)],f[p(C,y,b)],f[p(C-1,y,b)])}const w=new Float32Array(v),T=new Float32Array(v.length);for(let b=0;b<w.length;b+=3)Tu(w[b],w[b+1],w[b+2],x,o),T[b]=x[0],T[b+1]=x[1],T[b+2]=x[2];const A=new St;return A.setAttribute("position",new Nt(w,3)),A.setAttribute("normal",new Nt(T,3)),A.setIndex(M),A.computeBoundingSphere(),A}function Tu(o,e,t,n,i){const a=i(o+.15,e,t)-i(o-.15,e,t),r=i(o,e+.15,t)-i(o,e-.15,t),l=i(o,e,t+.15)-i(o,e,t-.15),c=Math.hypot(a,r,l)||1;n[0]=a/c,n[1]=r/c,n[2]=l/c}class X_{group=new Et;center=new E(Mn,Wl,bn);entrance=new E(Gr[0],Gr[1],Gr[2]);tunnelDir=new E(tn[0],tn[1],tn[2]);bubble;cubeTarget;npcObstacle={pos:new E(Mn,Ra,bn),radius:25.5};cubeCamera;nextFace=0;cubeReady=!1;rockMat;crystals;tmpN=[0,0,0];constructor(e){const n=[Mn-31,-41.5,bn-31],i=[Math.ceil(66/.62),Math.ceil(41.5/.62),Math.ceil(62/.62)],s=W_(Ln,n,i,.62);this.rockMat=this.createRockMaterial();const a=new We(s,this.rockMat);a.frustumCulled=!1,this.group.add(a);const r=new Ba(1,0);r.scale(.3,1.25,.3);const l=new ln({color:16777215}),c=54;this.crystals=new hi(r,l,c);const h=new _t,u=[new pe(.35,1.9,2.3),new pe(1.5,.6,2.4),new pe(.9,1.6,2.6),new pe(.3,2.2,1.5)];let d=90210;const f=()=>(d=d*16807%2147483647,(d-1)/2147483646);let p=0;for(let S=0;S<400&&p<c;S++){const w=f()*2-1,T=f()*Math.PI*2,A=new E(Math.sqrt(1-w*w)*Math.cos(T),w,Math.sqrt(1-w*w)*Math.sin(T));if(A.dot(this.tunnelDir)>.78||A.y<-.55)continue;let b=So-3;for(;b<So+4&&Ln(this.center.x+A.x*b,this.center.y+A.y*b,this.center.z+A.z*b)>.1;)b+=.15;const y=this.center.clone().addScaledVector(A,b+.2),C=mu(y.x,y.y,y.z,this.tmpN),I=2+Math.floor(f()*3),L=u[Math.floor(f()*u.length)];for(let O=0;O<I&&p<c;O++){const z=new E(C[0]+(f()-.5)*.9,C[1]+(f()-.5)*.9,C[2]+(f()-.5)*.9).normalize(),k=.55+f()*1.1;h.position.copy(y).addScaledVector(z,k*.7).add(new E((f()-.5)*.8,(f()-.5)*.8,(f()-.5)*.8)),h.quaternion.setFromUnitVectors(new E(0,1,0),z),h.scale.setScalar(k),h.updateMatrix(),this.crystals.setMatrixAt(p,h.matrix),this.crystals.setColorAt(p,L.clone().multiplyScalar(.55+f()*.5)),p++}}this.crystals.count=p,this.crystals.instanceMatrix.needsUpdate=!0,this.crystals.instanceColor&&(this.crystals.instanceColor.needsUpdate=!0),this.crystals.frustumCulled=!1,this.group.add(this.crystals);const v=new Bn("#58f0ff",2.6,30,1.3);v.position.copy(this.center).add(new E(-3,6.5,2)),this.group.add(v);const m=new Bn("#c08cff",2,26,1.3);m.position.copy(this.center).add(new E(4,-4.5,-5)),this.group.add(m);const g=new Bn("#7fe8ff",3,34,1.2);g.position.copy(this.entrance).addScaledVector(this.tunnelDir,2.5),this.group.add(g);const _=new Ba(1,0);_.scale(.22,.9,.22);const M=new hi(_,l,14),x=new E().crossVectors(this.tunnelDir,new E(0,1,0)).normalize();for(let S=0;S<14;S++){const w=S/14*Math.PI*2,T=x.clone().multiplyScalar(Math.cos(w)).add(new E(0,Math.sin(w),0));let A=2.5;const b=this.entrance.clone().addScaledVector(this.tunnelDir,-1.2);for(;A<9&&Ln(b.x+T.x*A,b.y+T.y*A,b.z+T.z*A)>.05;)A+=.12;h.position.copy(b).addScaledVector(T,A-.15),h.quaternion.setFromUnitVectors(new E(0,1,0),T.clone().multiplyScalar(-1).addScaledVector(this.tunnelDir,.6).normalize()),h.scale.setScalar(.8+.5*Math.sin(S*2.1)**2),h.updateMatrix(),M.setMatrixAt(S,h.matrix),M.setColorAt(S,u[S%2===0?0:2].clone().multiplyScalar(.8))}M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),M.frustumCulled=!1,this.group.add(M),e.uCaveCenter.value.copy(this.center),this.bubble=new We(new Vn(Cs,64,40),Pc(0,e)),this.bubble.position.copy(this.center),this.bubble.layers.set(Yd),this.bubble.renderOrder=5,this.group.add(this.bubble),this.cubeTarget=new mc(256,{type:rn,format:Pt,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),this.cubeCamera=new bd(.25,420,this.cubeTarget),this.cubeCamera.position.copy(this.center),this.group.add(this.cubeCamera),e.uCaveCube.value=this.cubeTarget.texture}createRockMaterial(){return new ht({uniforms:{uTime:he.uTime,uSunDir:he.uSunDir,uUnderwaterFogColor:he.uUnderwaterFogColor,uDeepFogColor:he.uDeepFogColor,uCausticsIntensity:he.uCausticsIntensity,uCenter:{value:new E(Mn,Wl,bn)},uTunnelDir:{value:new E(tn[0],0,tn[2])},uTunnelY:{value:Ga},uMouthGlow:{value:new pe(.5,.62,.9)}},vertexShader:`
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uUnderwaterFogColor;
        uniform vec3 uDeepFogColor;
        uniform float uCausticsIntensity;
        uniform vec3 uCenter;
        uniform vec3 uTunnelDir;
        uniform float uTunnelY;
        uniform vec3 uMouthGlow;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        float hash31(vec3 p) {
          p = fract(p * 0.1031);
          p += dot(p, p.yzx + 33.33);
          return fract((p.x + p.y) * p.z);
        }
        float noise3(vec3 p) {
          vec3 i = floor(p);
          vec3 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash31(i), hash31(i + vec3(1.0, 0.0, 0.0)), f.x), mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
            mix(mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x), mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
            f.z);
        }
        float fbm3(vec3 p) {
          float v = 0.0;
          float a = 0.5;
          for (int k = 0; k < 4; k++) {
            v += a * noise3(p);
            p = p * 2.07 + vec3(17.1, 31.7, 11.3);
            a *= 0.5;
          }
          return v;
        }
        float rockHeight(vec3 p) {
          float c = fbm3(p * 0.45);
          float strata = smoothstep(0.3, 0.7, sin(p.y * 2.6 + c * 5.0) * 0.5 + 0.5);
          return strata * 0.4 + c * 0.5 + noise3(p * 2.6) * 0.16;
        }
        float caustics(vec2 p, float t) {
          vec2 p1 = p * 0.34 + vec2(t * 0.13, t * 0.08);
          vec2 p2 = p * 0.44 - vec2(t * 0.10, -t * 0.12);
          float a = sin(p1.x * 2.1 + sin(p1.y * 1.7 + t * 0.85));
          float b = sin(p2.y * 2.3 + cos(p2.x * 1.9 - t * 0.72));
          float c = sin((p1.x + p2.y) * 1.5 - t * 0.6);
          return pow(clamp(1.0 - abs(a + b + c * 0.55) * 0.52, 0.0, 1.0), 3.0);
        }
        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 p = vWorldPos;
          // bump from the procedural height field
          float e = 0.12;
          float h0 = rockHeight(p);
          vec3 g = vec3(rockHeight(p + vec3(e, 0.0, 0.0)) - h0, rockHeight(p + vec3(0.0, e, 0.0)) - h0, rockHeight(p + vec3(0.0, 0.0, e)) - h0) / e;
          N = normalize(N - 0.42 * (g - N * dot(g, N)));

          // inside the hollow (chamber + tunnel) or on the sea-mount's outer face?
          vec3 rc = p - uCenter;
          float dCh = length(rc);
          float tAx = clamp(dot(rc, uTunnelDir), 7.0, 25.0);
          vec3 off = rc - uTunnelDir * tAx;
          off.y = p.y - uTunnelY;
          float inside = max(1.0 - smoothstep(12.6, 14.2, dCh), (1.0 - smoothstep(5.0, 6.4, length(off))) * step(dot(rc, uTunnelDir), 24.0));

          vec3 basalt = mix(vec3(0.085, 0.10, 0.125), vec3(0.17, 0.19, 0.22), h0);
          basalt = mix(basalt, vec3(0.05, 0.06, 0.08), smoothstep(0.55, 0.2, h0) * 0.6);

          // outside: sun through the water, moss on upward faces, caustics
          vec3 L = normalize(uSunDir);
          float ndl = max(dot(N, L), 0.0);
          float depthAtt = exp(max(0.0, -p.y) * -0.055);
          float cel = smoothstep(0.05, 0.3, ndl) * 0.6 + smoothstep(0.55, 0.8, ndl) * 0.4;
          vec3 moss = mix(vec3(0.10, 0.30, 0.28), vec3(0.20, 0.42, 0.30), fbm3(p * 0.9));
          vec3 extAlb = mix(basalt * 1.7, moss, smoothstep(0.25, 0.8, N.y) * 0.7);
          vec3 ext = extAlb * (uUnderwaterFogColor * 1.5 + vec3(1.0, 0.96, 0.85) * cel * depthAtt * 2.2);
          float upFace = smoothstep(0.05, 0.75, N.y);
          vec2 cUV = p.xz - L.xz * (p.y / max(L.y, 0.25));
          ext += vec3(0.68, 0.98, 1.0) * caustics(cUV, uTime) * upFace * depthAtt * uCausticsIntensity * 0.5;

          // inside: light arriving through the wormhole (from the mouth sphere) + crystal glow
          vec3 toC = -rc / max(dCh, 0.001);
          float mouthL = max(dot(N, toC), 0.0) * 30.0 / (dCh * dCh + 12.0);
          float glowT = 0.5 + 0.5 * sin(p.y * 0.35 + p.x * 0.21 + uTime * 0.3);
          vec3 crystalAmb = mix(vec3(0.10, 0.42, 0.50), vec3(0.34, 0.16, 0.52), glowT) * (0.26 + 0.2 * fbm3(p * 0.3));
          vec3 intr = basalt * (crystalAmb * 2.2 + uMouthGlow * mouthL * 1.6);
          // wet specular glints
          vec3 V = normalize(cameraPosition - p);
          float spec = pow(max(dot(reflect(-toC, N), V), 0.0), 24.0);
          intr += uMouthGlow * spec * 0.25 * mouthL;
          // daylight leaking in through the tunnel mouth
          float leak = smoothstep(8.0, 24.0, dot(rc, uTunnelDir)) * (1.0 - smoothstep(4.0, 6.5, length(off)));
          intr += extAlb * uUnderwaterFogColor * leak * 1.2;

          vec3 col = mix(ext, intr, inside);

          float dist = length(cameraPosition - p);
          float depthRatio = clamp((-p.y - 2.0) / 36.0, 0.0, 1.0);
          vec3 uwFog = mix(uUnderwaterFogColor, uDeepFogColor, depthRatio);
          // the hollow's water is still: thinner haze than the open sea
          float fogF = 1.0 - exp(-pow(dist * mix(0.0128, 0.0075, inside), 1.48));
          col = mix(col, mix(uwFog, uwFog * 0.25, inside), clamp(fogF, 0.0, 0.94));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `})}updateEnvironment(e,t,n){if(!this.cubeReady){this.cubeCamera.update(e,t),this.cubeReady=!0;return}const i=e.getRenderTarget(),s=e.getActiveCubeFace(),a=e.getActiveMipmapLevel();for(let r=0;r<n;r++){const l=this.cubeCamera.children[this.nextFace];e.setRenderTarget(this.cubeTarget,this.nextFace),e.render(t,l),this.nextFace=(this.nextFace+1)%6}e.setRenderTarget(i,s,a)}distanceToCenter(e){return e.distanceTo(this.center)}isInside(e){const t=e.x-this.center.x,n=e.y-this.center.y,i=e.z-this.center.z;if(t*t+n*n+i*i<(So+1)**2)return!0;const s=t*tn[0]+i*tn[2];if(s<6||s>22)return!1;const a=t-tn[0]*s,r=i-tn[2]*s;return Math.hypot(a,e.y-Ga,r)<5.2}resolveCollision(e,t,n=.9){const i=e.x-Mn,s=e.z-bn;if(!(i*i+s*s>1156||e.y>.5))for(let a=0;a<3;a++){const r=Ln(e.x,e.y,e.z);if(r>=n)return;const l=mu(e.x,e.y,e.z,this.tmpN),c=n-r;if(e.x+=l[0]*c,e.y+=l[1]*c,e.z+=l[2]*c,t){const h=t.x*l[0]+t.y*l[1]+t.z*l[2];h<0&&(t.x-=l[0]*h,t.y-=l[1]*h,t.z-=l[2]*h)}}}clampCamera(e,t){const n=e.x-Mn,i=e.z-bn;if(n*n+i*i>1600)return;const s=14;let a=0;for(let r=1;r<=s;r++){const l=r/s,c=e.x+(t.x-e.x)*l,h=e.y+(t.y-e.y)*l,u=e.z+(t.z-e.z)*l;if(Ln(c,h,u)<.45)break;a=l}a<1&&t.lerpVectors(e,t,Math.max(a,.06))}}const Qs=8,Fi=new Float64Array(3*Qs),qr=new Float64Array(Qs);function Kd(o,e,t,n,i,s=1){for(let a=0;a<o;a++){let r=0,l=0,c=0,h=0;for(let u=0;u<o;u++){if(u===a)continue;const d=t[3*u]-t[3*a],f=t[3*u+1]-t[3*a+1],p=t[3*u+2]-t[3*a+2],v=d*d+f*f+p*p,m=Math.sqrt(v),g=e[u]/(v*m);r+=g*d,l+=g*f,c+=g*p,h+=e[u]/m}Fi[3*a]=r,Fi[3*a+1]=l,Fi[3*a+2]=c,qr[a]=h}if(s===0){for(let a=0;a<3*o;a++)i[a]=Fi[a];return}for(let a=0;a<o;a++){const r=n[3*a],l=n[3*a+1],c=n[3*a+2],h=r*r+l*l+c*c;let u=0,d=0,f=0;for(let p=0;p<o;p++){if(p===a)continue;const v=t[3*p]-t[3*a],m=t[3*p+1]-t[3*a+1],g=t[3*p+2]-t[3*a+2],_=v*v+m*m+g*g,M=Math.sqrt(_),x=v/M,S=m/M,w=g/M,T=n[3*p],A=n[3*p+1],b=n[3*p+2],y=T*T+A*A+b*b,C=r*T+l*A+c*b,I=-(x*T+S*A+w*b),L=Fi[3*p],O=Fi[3*p+1],z=Fi[3*p+2],k=h+2*y-4*C-1.5*I*I-4*qr[a]-qr[p]+.5*(v*L+m*O+g*z),N=e[p]/_,F=N*(1+s*k),H=s*N*-(x*(4*r-3*T)+S*(4*l-3*A)+w*(4*c-3*b)),W=s*3.5*e[p]/M;u+=F*x+H*(r-T)+W*L,d+=F*S+H*(l-A)+W*O,f+=F*w+H*(c-b)+W*z}i[3*a]=u,i[3*a+1]=d,i[3*a+2]=f}}const vs=[0,1,2,3].map(()=>new Float64Array(3*Qs)),xs=[0,1,2,3].map(()=>new Float64Array(3*Qs)),Yr=new Float64Array(3*Qs),ma=new Float64Array(3*Qs);function kc(o,e,t,n,i,s=1){const a=3*o,r=[0,.5,.5,1];for(let c=0;c<4;c++){if(c===0)for(let h=0;h<a;h++)Yr[h]=t[h],ma[h]=n[h];else{const h=r[c]*i;for(let u=0;u<a;u++)Yr[u]=t[u]+h*vs[c-1][u],ma[u]=n[u]+h*xs[c-1][u]}for(let h=0;h<a;h++)vs[c][h]=ma[h];Kd(o,e,Yr,ma,xs[c],s)}const l=i/6;for(let c=0;c<a;c++)t[c]+=l*(vs[0][c]+2*vs[1][c]+2*vs[2][c]+vs[3][c]),n[c]+=l*(xs[0][c]+2*xs[1][c]+2*xs[2][c]+xs[3][c])}const Eu=[.97000436,-.24308753],ga=[-.93240737,-.86473146],q_=6.32591398;function jd(o,e,t){const n=new Float64Array(9),i=new Float64Array(9);return n[0]=Eu[0]*e,n[1]=Eu[1]*e,n[3]=-n[0],n[4]=-n[1],i[0]=t[0],i[1]=t[1],i[3]=t[0],i[4]=t[1],i[6]=t[2],i[7]=t[3],{x:n,v:i}}function va(o,e,t,n,i){const{x:s,v:a}=jd(o,e,t),r=s.slice(),l=a.slice(),c=[o,o,o],h=t[4]/i;for(let p=0;p<i;p++)kc(3,c,s,a,h,n);const u=Math.sqrt(o/e),d=new Float64Array(12);let f=0;for(let p=0;p<3;p++)d[f++]=(s[3*p]-r[3*p])/e,d[f++]=(s[3*p+1]-r[3*p+1])/e,d[f++]=(a[3*p]-l[3*p])/u,d[f++]=(a[3*p+1]-l[3*p+1])/u;return d}function Y_(o,e){const t=e.length,n=o.map((i,s)=>[...i,e[s]]);for(let i=0;i<t;i++){let s=i;for(let a=i+1;a<t;a++)Math.abs(n[a][i])>Math.abs(n[s][i])&&(s=a);[n[i],n[s]]=[n[s],n[i]];for(let a=0;a<t;a++){if(a===i)continue;const r=n[a][i]/n[i][i];for(let l=i;l<=t;l++)n[a][l]-=r*n[i][l]}}return n.map((i,s)=>i[t]/i[s])}function K_(o,e,t=1,n=6e3){const i=Math.sqrt(o/e),s=Math.sqrt(e*e*e/o),a=[-.5*ga[0]*i,-.5*ga[1]*i,ga[0]*i,ga[1]*i,q_*s],r=[i,i,i,i,s],l=5,c=[0,1,2,3,4],h=v=>Math.sqrt(v.reduce((m,g)=>m+g*g,0));let u=va(o,e,a,t,n),d=h(u),f=0;for(;f<30&&d>1e-12;f++){const v=[];for(let x=0;x<l;x++){const S=1e-6*r[x],w=a.slice(),T=a.slice();w[x]+=S,T[x]-=S;const A=va(o,e,w,t,n),b=va(o,e,T,t,n);v.push(A.map((y,C)=>(y-b[C])/(2*S)))}const m=c.map(x=>c.map(S=>v[x].reduce((w,T,A)=>w+T*v[S][A],0))),g=c.map(x=>-v[x].reduce((S,w,T)=>S+w*u[T],0)),_=Y_(m,g);let M=!1;for(let x=1;x>.001;x*=.5){const S=a.map((A,b)=>A+x*_[b]),w=va(o,e,S,t,n),T=h(w);if(T<d){for(let A=0;A<l;A++)a[A]=S[A];u=w,d=T,M=!0;break}}if(!M)break}const p=jd(o,e,a);return{m:o,period:a[4],x0:p.x,v0:p.v,residual:d,iterations:f}}function j_(o,e=1024,t=8,n=1){const i=o.x0.slice(),s=o.v0.slice(),a=[o.m,o.m,o.m],r=new Float64Array(9),l=[0,1,2].map(()=>new Float64Array(2*e)),c=[0,1,2].map(()=>new Float64Array(2*e)),h=[0,1,2].map(()=>new Float64Array(2*e)),u=o.period/e;for(let d=0;d<e;d++){Kd(3,a,i,s,r,n);for(let f=0;f<3;f++)l[f][2*d]=i[3*f],l[f][2*d+1]=i[3*f+1],c[f][2*d]=s[3*f],c[f][2*d+1]=s[3*f+1],h[f][2*d]=r[3*f],h[f][2*d+1]=r[3*f+1];for(let f=0;f<t;f++)kc(3,a,i,s,u/t,n)}return{m:o.m,period:o.period,n:e,dt:u,pos:l,vel:c,acc:h}}function po(o,e,t,n){let i=e%o.period;i<0&&(i+=o.period);const s=i/o.dt;let a=Math.floor(s);a>=o.n&&(a=o.n-1);const r=s-a,l=(a+1)%o.n,c=r*r,h=c*r,u=2*h-3*c+1,d=h-2*c+r,f=-2*h+3*c,p=h-c,v=6*c-6*r,m=3*c-4*r+1,g=-v,_=3*c-2*r,M=o.pos[t],x=o.vel[t],S=o.acc[t],w=o.dt;return n.x=u*M[2*a]+d*w*x[2*a]+f*M[2*l]+p*w*x[2*l],n.y=u*M[2*a+1]+d*w*x[2*a+1]+f*M[2*l+1]+p*w*x[2*l+1],n.vx=(v*M[2*a]+g*M[2*l])/w+m*x[2*a]+_*x[2*l],n.vy=(v*M[2*a+1]+g*M[2*l+1])/w+m*x[2*a+1]+_*x[2*l+1],n.ax=S[2*a]*(1-r)+S[2*l]*r,n.ay=S[2*a+1]*(1-r)+S[2*l+1]*r,n}class $_{n;dt;massAt;back=[];fwd=[];fx;fv;ftau;mass;constructor(e,t,n,i=2,s=2600){this.n=e.length/3,this.dt=i,this.massAt=n,this.mass=new Array(this.n).fill(0);const a=Float64Array.from(e),r=Float64Array.from(t),l=new Float64Array(this.n);this.back.push(this.pack(a,r,l));const c=Math.ceil(s/i);for(let h=0;h<c;h++)this.advance(a,r,l,-h*i,-i),this.back.push(this.pack(a,r,l));this.fx=Float64Array.from(e),this.fv=Float64Array.from(t),this.ftau=new Float64Array(this.n),this.fwd.push(this.pack(this.fx,this.fv,this.ftau))}pack(e,t,n){const i=new Float64Array(7*this.n);for(let s=0;s<this.n;s++){for(let a=0;a<3;a++)i[7*s+a]=e[3*s+a],i[7*s+3+a]=t[3*s+a];i[7*s+6]=n[s]}return i}tauRate(e,t,n){let i=0;for(let a=0;a<this.n;a++)a!==n&&(i+=this.mass[a]/Math.hypot(e[3*a]-e[3*n],e[3*a+1]-e[3*n+1],e[3*a+2]-e[3*n+2]));return 1-.5*(t[3*n]**2+t[3*n+1]**2+t[3*n+2]**2)-i}advance(e,t,n,i,s){for(let r=0;r<this.n;r++)this.mass[r]=this.massAt(r,i+.5*s);const a=new Array(this.n);for(let r=0;r<this.n;r++)a[r]=this.tauRate(e,t,r);kc(this.n,this.mass,e,t,s,1);for(let r=0;r<this.n;r++)n[r]+=.5*s*(a[r]+this.tauRate(e,t,r))}ensure(e){const t=Math.ceil(e/this.dt)+2;for(;this.fwd.length<=t;)this.advance(this.fx,this.fv,this.ftau,(this.fwd.length-1)*this.dt,this.dt),this.fwd.push(this.pack(this.fx,this.fv,this.ftau))}sample(e,t,n){let i,s,a;if(t>=0){this.ensure(t);const v=t/this.dt,m=Math.floor(v);a=v-m,i=this.fwd[m],s=this.fwd[m+1]}else{const v=-t/this.dt;let m=Math.floor(v);m>=this.back.length-1&&(m=this.back.length-2),a=1-(v-m),i=this.back[m+1],s=this.back[m]}const r=7*e,l=this.dt,c=a*a,h=c*a,u=2*h-3*c+1,d=h-2*c+a,f=-2*h+3*c,p=h-c;for(let v=0;v<3;v++)n.x[v]=u*i[r+v]+d*l*i[r+3+v]+f*s[r+v]+p*l*s[r+3+v],n.v[v]=i[r+3+v]*(1-a)+s[r+3+v]*a;return n.tau=i[r+6]*(1-a)+s[r+6]*a,n}}class Ki{M;nu=.25;Mf;spinFinal=.6864;omegaPeak;tauPeak;aPeak;tauCollapse;tauSwitch;tauQnm;k;phiPeak;static RADIATED=1-.9516;static A_SWITCH=.25;static SPIN_RAMP=.7;constructor(e){this.M=e,this.Mf=.9516*e,this.k=Math.pow(5/(256*this.nu),3/8),this.omegaPeak=.5292/this.Mf*.5,this.tauPeak=e*Math.pow(this.k/(e*this.omegaPeak),8/3),this.aPeak=e*Math.pow(256/5*this.nu*this.tauPeak/e,.25),this.tauCollapse=4*this.tauPeak,this.phiPeak=-1.6*this.k*Math.pow(this.tauPeak/e,5/8),this.tauSwitch=this.tauPeak-this.tauCollapse*Math.log(this.aPeak/(Ki.A_SWITCH*e)),this.tauQnm=this.Mf/.0812}state(e,t){const n=this.M;if(e>this.tauPeak){const c=e/n;t.a=n*Math.pow(256/5*this.nu*c,.25),t.adot=-t.a/(4*e),t.addot=-3*t.a/(16*e*e),t.omega=this.k/n*Math.pow(c,-3/8),t.omegaDot=3*t.omega/(8*e),t.phi=-1.6*this.k*Math.pow(c,5/8)}else{const c=Math.exp(-(this.tauPeak-e)/this.tauCollapse);t.a=this.aPeak*c,t.adot=-t.a/this.tauCollapse,t.addot=t.a/(this.tauCollapse*this.tauCollapse),t.omega=this.omegaPeak,t.omegaDot=0,t.phi=this.phiPeak+this.omegaPeak*(this.tauPeak-e)}const i=Ki.RADIATED,s=this.nu*n/(2*t.a)/i,a=Math.tanh(s);t.mSys=n*(1-i*a),t.dmSys=-n*i*(1-a*a)*s*t.adot/t.a,t.remnant=e<=this.tauSwitch;const r=this.tauSwitch-e;t.spin=t.remnant?this.spinFinal*(1-Ki.SPIN_RAMP*Math.exp(-r/this.tauQnm)):0;const l=4*this.nu*n*Math.pow(n*t.omega,2/3);return t.strainTimesDistance=t.remnant?l*Math.exp(-r/this.tauQnm):l,t.fGw=t.omega/Math.PI,t}}const Kl=()=>({a:0,adot:0,addot:0,omegaDot:0,dmSys:0,omega:0,phi:0,mSys:0,remnant:!1,spin:0,strainTimesDistance:0,fGw:0}),ka=()=>({kind:0,m:0,x:[0,0,0],v:[0,0,0],rad:0,a:0,R:[1,0,0,0,1,0,0,0,1]}),jl=(o,e)=>o+Math.sqrt(Math.max(o*o-e*e,0));function Z_(o,e){const t=Se(o,o)-e*e;return Math.sqrt(.5*(t+Math.sqrt(t*t+4*e*e*o[2]*o[2])))}const J_={H:0,lt:1,l:[0,0,0],rr:1};function Qi(o,e,t=J_){const n=Dt(e,o.x),i=Se(o.v,o.v);let s=1,a=n;i>1e-30&&(s=1/Math.sqrt(1-i),a=tt(n,o.v,(s-1)*Se(o.v,n)/i));let r;if(o.kind===0){const l=Ye(a);r=Ne(a,1/l),t.H=o.m/l,t.rr=l}else{const l=It(o.R,a),c=o.a,h=Z_(l,c),u=h*h,d=u+c*c;t.H=o.m*u*h/(u*u+c*c*l[2]*l[2]),t.rr=h,r=Yi(o.R,[(h*l[0]+c*l[1])/d,(h*l[1]-c*l[0])/d,l[2]/h])}return t.lt=s*(1-Se(o.v,r)),t.l=tt(Cc(o.v,r),o.v,-s),t}function mo(o,e,t,n,i){let s=0;for(let a=0;a<e;a++){const r=Qi(o[a],t),l=Se(r.l,i)-r.lt*n;s+=r.H*l*l}return s}function $d(o,e,t){let n=1/0,i=-1,s=!1;for(let a=0;a<e;a++){const r=o[a],l=Qi(r,t),c=r.kind===1?jl(r.m,r.a):r.rad>0?r.rad:2*r.m;if(l.rr<n&&(n=l.rr,i=a),l.rr<c*1.02){s=!0,i=a,n=l.rr;break}}return{dist:n,index:i,inside:s}}class Q_{provider;b0=[];b1=[];b2=[];k=[0,1,2,3].map(()=>new Float64Array(8));ty=new Float64Array(8);timeBase=0;constructor(e,t=8){this.provider=e;for(let n=0;n<t;n++)this.b0.push(ka()),this.b1.push(ka()),this.b2.push(ka())}bodiesAt(e,t){return{bodies:this.b0,n:this.provider(e,t,this.b0)}}rhs(e,t){const n=e[0],i=[e[1],e[2],e[3]],s=e[4],a=[e[5],e[6],e[7]],r=this.provider(n,i,this.b0);let l=-s;const c=[a[0],a[1],a[2]];let h=1/0;for(let v=0;v<r;v++){const m=Qi(this.b0[v],i),g=Se(m.l,a)-m.lt*s,_=2*m.H*g;l+=_*m.lt,c[0]-=_*m.l[0],c[1]-=_*m.l[1],c[2]-=_*m.l[2],m.rr<h&&(h=m.rr)}const u=1e-4*Math.max(h,1e-9);for(let v=0;v<3;v++){const m=[i[0],i[1],i[2]],g=[i[0],i[1],i[2]];m[v]+=u,g[v]-=u,t[5+v]=(mo(this.b0,r,m,s,a)-mo(this.b0,r,g,s,a))/(2*u)}const d=Math.max(u,.5*this.timeBase),f=this.provider(n+d,i,this.b1),p=this.provider(n-d,i,this.b2);t[4]=(mo(this.b1,f,i,s,a)-mo(this.b2,p,i,s,a))/(2*d),t[0]=l,t[1]=c[0],t[2]=c[1],t[3]=c[2]}velocity(e,t){const n=[e[1],e[2],e[3]],i=e[4],s=this.provider(e[0],n,this.b0);let a=-i,r=e[5],l=e[6],c=e[7];for(let h=0;h<s;h++){const u=Qi(this.b0[h],n),d=2*u.H*(u.l[0]*e[5]+u.l[1]*e[6]+u.l[2]*e[7]-u.lt*i);a+=d*u.lt,r-=d*u.l[0],l-=d*u.l[1],c-=d*u.l[2]}return t[0]=a,t[1]=r,t[2]=l,t[3]=c,{bodies:this.b0,n:s}}step(e,t){const{k:n,ty:i}=this;this.rhs(e,n[0]);for(let s=0;s<8;s++)i[s]=e[s]+.5*t*n[0][s];this.rhs(i,n[1]);for(let s=0;s<8;s++)i[s]=e[s]+.5*t*n[1][s];this.rhs(i,n[2]);for(let s=0;s<8;s++)i[s]=e[s]+t*n[2][s];this.rhs(i,n[3]);for(let s=0;s<8;s++)e[s]+=t/6*(n[0][s]+2*n[1][s]+2*n[2][s]+n[3][s])}norm(e){const t=[e[1],e[2],e[3]],n=[e[5],e[6],e[7]],i=this.provider(e[0],t,this.b0);return-e[4]*e[4]+Se(n,n)-2*mo(this.b0,i,t,e[4],n)}}function yo(o,e,t){let n=-1;const i=[0,0,0],s=[1,0,0,0,1,0,0,0,1];for(let p=0;p<e;p++){const v=Qi(o[p],t),m=2*v.H;n-=m*v.lt*v.lt;for(let g=0;g<3;g++){i[g]+=m*v.lt*v.l[g];for(let _=0;_<3;_++)s[3*g+_]-=m*v.l[g]*v.l[_]}}const a=1/Math.sqrt(-n),r=Ne(i,a*a),l=s.slice();for(let p=0;p<3;p++)for(let v=0;v<3;v++)l[3*p+v]+=r[p]*r[v]/(a*a);const c=Su(l,p=>Math.sqrt(p)),h=Su(l,p=>1/Math.sqrt(p)),u=Wd(l),d=It(u,r),f=[-a*a+Se(d,r),d[0],d[1],d[2],d[0],u[0],u[1],u[2],d[1],u[3],u[4],u[5],d[2],u[6],u[7],u[8]];return{alpha:a,betaUp:r,E:c,Ebar:h,b:It(c,d),g:f}}function Au(o,e,t){const n=It(o.Ebar,t);return[-e*o.alpha+Se(t,o.b),n[0],n[1],n[2]]}function Cu(o,e,t,n,i){const s=i[0],a=[i[1],i[2],i[3]];let r=-s;const l=[a[0],a[1],a[2]];for(let u=0;u<t;u++){const d=Qi(e[u],n),f=2*d.H*(Se(d.l,a)-d.lt*s);r+=f*d.lt,l[0]-=f*d.l[0],l[1]-=f*d.l[1],l[2]-=f*d.l[2]}const c=o.alpha*r,h=It(o.Ebar,tt(l,o.betaUp,c/o.alpha));return{Gamma:c,U:h,ut:r}}function e1(o,e,t){const n=Ye(e);if(n*t<1e-300)return[o[0],o[1],o[2]];const i=Ne(e,1/n),s=n*t,a=Math.sinh(s),r=s<1e-4?.5*s*s:Math.cosh(s)-1,l=Math.sqrt(1+Se(o,o)),c=Se(o,i),h=r+c*a/(l+1);return[o[0]+o[0]*h+i[0]*a,o[1]+o[1]*h+i[1]*a,o[2]+o[2]*h+i[2]*a]}function Ss(o,e,t){const n=[1/o.alpha,-o.betaUp[0]/o.alpha,-o.betaUp[1]/o.alpha,-o.betaUp[2]/o.alpha],i=[0,1,2].map(l=>[0,o.E[l],o.E[3+l],o.E[6+l]]),s=[0,1,2,3].map(l=>t[0]*i[0][l]+t[1]*i[1][l]+t[2]*i[2][l]),a=[0,1,2,3].map(l=>e*n[l]+s[l]),r=[0,1,2].map(l=>[0,1,2,3].map(c=>i[l][c]+t[l]/(e+1)*s[c]+t[l]*n[c]));return{u:a,e:r}}const yt=(o,e,t)=>{let n=0;for(let i=0;i<4;i++)for(let s=0;s<4;s++)n+=o[4*i+s]*e[i]*t[s];return n};function $l(o,e,t){const n=Se(o,o),i=1/Math.sqrt(1-n);return{t:i*(e-Se(o,t)),x:tt(Cc(o,t),o,-i*e)}}function Ru(o,e){const t=1/Math.sqrt(1-Se(o,o));return $l(e,t,Ne(o,t)).x}const Zd=299792458,On=.009,Si=.35,La=[5200,6300,8200],Jd=3,ys=.2,nn=5,Rs=.97,Lc=20,Qd=6800,Da=[16,40,900],t1=["Triple star","Binary black hole","Kerr black hole"],Zl=400,xa=150,Pu=1800,ku=16,_o=0,Mi=1,ii=2,an=_o,Qt=Mi,ei=ii,Ia=()=>({rel:[0,0,0],vel:[0,0,0],dist:0,tau:0,tRet:0,rate:1,mass:0,obsPos:[0,0,0],obsTau:0,inside:!1}),Jl=()=>({U:[0,0,0],gamma:1,oneMinusBeta:1,alpha:1,shiftDir:[0,0,0],E:[1,0,0,0,1,0,0,0,1],Ebar:[1,0,0,0,1,0,0,0,1],bTriad:[0,0,0],zones:[Ia(),Ia(),Ia()],obsZone:-1,starPos:[[0,0,0],[0,0,0],[0,0,0]],starVel:[[0,0,0],[0,0,0],[0,0,0]],starAcc:[[0,0,0],[0,0,0],[0,0,0]],starJerk:[[0,0,0],[0,0,0],[0,0,0]],starSnap:[[0,0,0],[0,0,0],[0,0,0]],binTauRem:Zl,extPos:[0,1,2,3,4,5].map(()=>[1e6,0,0]),extVel:[0,1,2,3,4,5].map(()=>[0,0,0]),extMass:[0,0,0,0,0,0]});function Kr(o,e){const t=at(o),n=at(tt(e,t,-Se(e,t)),[1,0,0]),i=qi(t,n);return P_(n,i,t)}function Dc(o){const e=1+Math.cbrt(1-o*o)*(Math.cbrt(1+o)+Math.cbrt(1-o)),t=Math.sqrt(3*o*o+e*e);return 3+t-Math.sqrt((3-e)*(3+e+2*t))}function ya(o,e){const t=Math.sqrt(o),n=Math.sqrt(1-3/o+2*e/(o*t));return{E:(1-2/o+e/(o*t))/n,L:t*(1-2*e/(o*t)+e*e/(o*o))/n,Om:1/(o*t+e)}}function n1(o,e,t=256){const n=Dc(o),i=6e3,s=Math.log(e/n),a=new Float64Array(i+1);let r=0,l=ya(n,o);for(let u=1;u<=i;u++){const d=n*Math.exp(s*u/i),f=ya(d,o);r+=.5*(l.E-l.Om*l.L+(f.E-f.Om*f.L))*(f.L-l.L);const p=1e-4*d,v=(ya(d+p,o).Om-ya(d-p,o).Om)/(2*p),m=f.E-f.Om*f.L;a[u]=-v/(d*m*m)*r,l=f}let c=0;for(let u=0;u<=i;u++)c=Math.max(c,a[u]);const h=new Float32Array(t);for(let u=0;u<t;u++){const d=u/(t-1)*i,f=Math.min(Math.floor(d),i-1),p=a[f]+(a[f+1]-a[f])*(d-f);h[u]=Math.pow(Math.max(p,0)/c,.25)}return{rIn:n,table:h}}let jr=null;function i1(){if(!jr){const o=K_(On,Jd,1);jr={table:j_(o,1024,8,1),residual:o.residual}}return jr}const s1=[8,6,30*nn];function Ql(o,e){const t=o[0],n=o[1]*e[0]+o[2]*e[1]+o[3]*e[2];let i=0;for(let s=0;s<3;s++)for(let a=0;a<3;a++)i+=o[4*(s+1)+a+1]*e[s]*e[a];return[(-n+Math.sqrt(Math.max(n*n-t*i,0)))/t,e[0],e[1],e[2]]}class Lu{constructor(e,t,n,i,s,a){this.integ=e,this.source=t,this.clock=n,this.stopRadius=i,this.eta=s,this.tol=a}dir=null;steps=0;miss=0;src=1;A=[-1,0,0,0,-1,0,0,0,-1];t=0;prev=null;settled=!1;tries=0;fails=0;skip=0;y=new Float64Array(8);dy=new Float64Array(8);reset(){this.dir=null,this.settled=!1,this.tries=0,this.fails=0,this.skip=0}trace(){const{integ:e,y:t,dy:n}=this;let i=0;this.steps=0;for(let s=0;s<600;s++){if(!Number.isFinite(t[0]+t[1]+t[2]+t[3]))return null;const{bodies:a,n:r}=e.velocity(t,n),l=[t[1],t[2],t[3]],c=this.source(t[0]),h=[c.x[0]-l[0],c.x[1]-l[1],c.x[2]-l[2]],u=Math.hypot(n[1],n[2],n[3])/n[0],d=[c.v[0]-n[1]/n[0],c.v[1]-n[2]/n[0],c.v[2]-n[3]/n[0]],f=-Se(h,d)/Se(d,d);if(-f*u<1e-10*(1+i)||Ye(h)<this.stopRadius)return t[0]+=f,{miss:tt(h,d,f),len:i-f*u};if($d(a,r,l).inside)return null;let p=1/0;for(let _=0;_<r;_++){const M=a[_],x=Math.hypot(l[0]-M.x[0],l[1]-M.x[1],l[2]-M.x[2]),S=Math.sqrt(Math.sqrt(.05*x/M.m));p=Math.min(p,x*Math.min(this.eta*Math.max(S,.6),.5))}let v=Math.max(f,-p/u);const m=Se(d,d),g=(f*m)**2-m*(Se(h,h)-(.999999*this.stopRadius)**2);g>0&&(v=Math.max(v,f+Math.sqrt(g)/m)),e.timeBase=-v,e.step(t,v/n[0]),e.timeBase=0,i-=v*u,this.steps++}return null}solve(e,t,n){const i=[e[1],e[2],e[3]],s=t.tet.g;let a;if(this.dir)if(this.settled&&this.prev&&e[0]>this.t){const p=Math.min((e[0]-this.t)/this.prev.dt,3);a=at(tt(this.dir,Dt(this.dir,this.prev.d),p))}else a=this.dir;else{if(n<=0)return null;if(this.skip>0)return this.skip--,null;let p=this.source(e[0]),v=[p.x[0]-i[0],p.x[1]-i[1],p.x[2]-i[2]];for(let m=0;m<6;m++)p=this.source(e[0]-Ye(v)),v=[p.x[0]-i[0],p.x[1]-i[1],p.x[2]-i[2]];if(Ye(v)<1e-10)return null;a=at(v),this.A=[-1,0,0,0,-1,0,0,0,-1],this.prev=null,this.settled=!1,this.tries=0,n=Math.max(n,4)}if(n<=0&&!this.settled)return null;const r=this.settled?this.dir:null,l=this.y;let c=null,h=[0,0,0];for(let p=0;p<n;p++){const v=Ql(s,a);l[0]=e[0],l[1]=i[0],l[2]=i[1],l[3]=i[2];for(let T=0;T<4;T++)l[4+T]=-(s[4*T]*v[0]+s[4*T+1]*v[1]+s[4*T+2]*v[2]+s[4*T+3]*v[3]);const m=this.trace();if(!m)return this.dir=null,this.settled=!1,null;const g=this.source(l[0]);let _;if(this.clock)_=this.clock(l[0]);else{const T=[g.x[0],g.x[1],g.x[2]],{bodies:A,n:b}=this.integ.bodiesAt(l[0],T),y=yo(A,b,T).g;let C=y[0];for(let I=0;I<3;I++){C+=2*y[I+1]*g.v[I];for(let L=0;L<3;L++)C+=y[4*(I+1)+L+1]*g.v[I]*g.v[L]}_=1/Math.sqrt(-C)}if(this.src=-(l[4]+l[5]*g.v[0]+l[6]*g.v[1]+l[7]*g.v[2])*_,m.len<1e-12){this.miss=0;break}const M=Ne(m.miss,1/m.len),x=this.A;if(c){const T=Dt(a,c),A=Se(T,T);if(A>1e-30){const b=Dt(Dt(M,h),It(x,T));for(let y=0;y<3;y++)for(let C=0;C<3;C++)x[3*y+C]+=b[y]*T[C]/A}}this.miss=Ye(M);let S=It(Wd(x),Ne(M,-1));S=tt(S,a,-Se(S,a));const w=Ye(S);if(w<.3||(S=w>0?Ne(S,.3/w):[0,0,0]),c=a,h=M,a=at(Ft(a,S)),this.miss<this.tol)break}if(n>0){if(this.dir=a,this.miss>1e-4)return this.settled=!1,this.prev=null,++this.tries>5&&(this.dir=null,this.fails=Math.min(this.fails+1,3),this.skip=2<<this.fails),null;this.prev=r&&e[0]>this.t?{d:r,dt:e[0]-this.t}:null,this.t=e[0],this.settled=!0,this.tries=0,this.fails=0}const u=Ss(t.tet,t.gamma,t.U),d=Ql(s,a),f=[yt(s,d,u.e[0]),yt(s,d,u.e[1]),yt(s,d,u.e[2])];return{dir:at(f),doppler:yt(s,d,u.u)/this.src}}}class Du{binary=new Ki(ys);fig8;fig8Residual;outer;zoneRot;kerrA=Rs*nn;kerrIsco=Dc(Rs)*nn;kerrHorizon=jl(nn,Rs*nn);tauMerge=Zl;tMerge;integrator;provider;mouth=new Float64Array(8);mouthTau=0;mouthA=[1,0,0,0,1,0,0,0,1];hist=[];ws={x:[0,0,0],v:[0,0,0],tau:0};ps={x:0,y:0,vx:0,vy:0,ax:0,ay:0};bs=Kl();bs2=Kl();rayTau=null;pairMono=!1;skyP=new Float64Array(8);rayView=Ia();scratch=[];constructor(){const e=i1();this.fig8=e.table,this.fig8Residual=e.residual;const t=[1,0,0],n=ys+3*On,i=Ne(t,Pu),s=[0,0,-Math.sqrt((nn+n)/Pu)],a=at([-Math.cos(.25),0,Math.sin(.25)]),r=Ne([0,1,0],Math.sqrt(n/xa)),l=tt(i,a,-3*On*xa/n),c=tt(i,a,ys*xa/n),h=tt(s,r,-3*On/n),u=tt(s,r,ys/n),d=Zl*1.004;this.outer=new $_([...c,...l,0,0,0],[...u,...h,0,0,0],(A,b)=>A===an?3*On:A===ei?nn:this.binary.state(d-(b-xa),this.bs2).mSys,2,2800);let f=d;for(let A=0;A<6;A++)f+=this.tauMerge-this.outer.sample(Qt,f,this.ws).tau;this.tMerge=f;const p=at([-Math.cos(.3),.6*Math.sin(.3),-.8*Math.sin(.3)]),v=at(tt([0,1,0],p,-p[1])),m=at(Ft(Ne(p,-.5),Ne(v,.866))),g=Kr(m,p),_=Kr(at(Ft(Ne(a,-.82),[0,.57,0])),[1,0,0]),M=Kr(at([.208,.978,0]),[0,0,1]);this.zoneRot=[_,g,M],this.provider=(A,b,y)=>this.fillBodies(A,b,y),this.integrator=new Q_(this.provider,8),this.mouthLink=new Lu(this.integrator,A=>this.mouthAt(A),null,0,.2,1e-7),this.zoneLinks=[0,1,2].map(A=>new Lu(this.integrator,b=>this.zoneCentre(A,b),b=>.002/(this.zoneCentre(A,b+.001).tau-this.zoneCentre(A,b-.001).tau),s1[A],.2,A===Qt?1e-6:1e-5));for(let A=0;A<8;A++)this.scratch.push(ka());const x=Ne(p,-1),S=at(tt(m,x,-Se(m,x))),w=tt(l,x,ku),T=tt(h,qi(S,x),Math.sqrt(ys/ku));this.setParticle(this.mouth,0,w,T),this.recordMouth()}orientMouth(e){const t=this.outer.sample(Qt,this.mouth[0],this.ws).x,n=at(Dt([t[0],t[1],t[2]],[this.mouth[1],this.mouth[2],this.mouth[3]])),i=at(e),s=[0,1,0],a=at(tt(s,i,-Se(s,i))),r=qi(i,a),l=Ne(n,-1),c=at(tt(s,l,-Se(s,l))),h=qi(l,c),u=[0,0,0,0,0,0,0,0,0],d=[i,a,r],f=[l,c,h];for(let v=0;v<3;v++)for(let m=0;m<3;m++)for(let g=0;g<3;g++)u[3*v+m]+=f[g][v]*d[g][m];const p=[0,0,0,0,0,0,0,0,0];for(let v=0;v<3;v++){const m=u[3*v]*i[0]+u[3*v+1]*i[1]+u[3*v+2]*i[2];for(let g=0;g<3;g++)p[3*v+g]=u[3*v+g]-2*m*i[g]}this.mouthA=p}compose(e,t,n,i,s){const a=Se(t,t),r=1/Math.sqrt(1-a),l=a>1e-30?(1/r-1)/a:-.5,c=Se(t,n),h=Se(t,i);s.x=[e[0]+n[0]+l*c*t[0],e[1]+n[1]+l*c*t[1],e[2]+n[2]+l*c*t[2]];const u=1/(1+h);s.v=[(t[0]*(1-l*h)+i[0]/r)*u,(t[1]*(1-l*h)+i[1]/r)*u,(t[2]*(1-l*h)+i[2]/r)*u]}cX=[[0,0,0],[0,0,0],[0,0,0]];cV=[[0,0,0],[0,0,0],[0,0,0]];cTau=[0,0,0];cRate=[1,1,1];cMass=[3*On,ys,nn];centresAt(e){for(let t=0;t<3;t++){const n=this.outer.sample(t,e,this.ws);this.cX[t]=[n.x[0],n.x[1],n.x[2]],this.cV[t]=[n.v[0],n.v[1],n.v[2]],this.cTau[t]=n.tau}this.cMass[Qt]=this.binary.state(this.tauMerge-this.cTau[Qt],this.bs2).mSys;for(let t=0;t<3;t++){let n=0;for(let i=0;i<3;i++)i!==t&&(n+=this.cMass[i]/Ye(Dt(this.cX[i],this.cX[t])));this.cRate[t]=1-n}}starInto(e,t,n,i,s,a){const r=this.zoneRot[an];let l=po(this.fig8,i,e,this.ps);const c=s*Se(n,It(r,[l.x,l.y,0]));l=po(this.fig8,i-c,e,this.ps),this.compose(t,n,It(r,[l.x,l.y,0]),It(r,[s*l.vx,s*l.vy,0]),a)}fillBodies(e,t,n){let i=0;this.centresAt(e);const s=this.cX[an],a=this.cV[an];for(let v=0;v<3;v++){const m=n[i++];m.kind=0,m.m=On,m.rad=Si,m.a=0,this.starInto(v,s,a,this.cTau[an],this.cRate[an],m)}const r=this.cX[Qt],l=this.cV[Qt],c=this.cRate[Qt],h=this.tauMerge-this.cTau[Qt],u=this.binary.state(h,this.bs),d=Ye(Dt(t,r)),f=this.binary.state(this.rayTau??h+c*d,this.bs2).mSys;if(!u.remnant&&this.pairMono){const v=n[i++];v.kind=0,v.m=f,v.rad=0,v.a=0,v.x=[r[0],r[1],r[2]],v.v=[l[0],l[1],l[2]]}else if(u.remnant){const v=n[i++];v.kind=1,v.m=f,v.rad=0,v.a=u.spin*f,v.R=wu(this.zoneRot[Qt]),v.x=[r[0],r[1],r[2]],v.v=[l[0],l[1],l[2]]}else{const v=this.zoneRot[Qt];for(let m=0;m<2;m++){const g=m===0?.5:-.5;let _=Math.cos(u.phi),M=Math.sin(u.phi);const x=c*Se(l,It(v,[g*u.a*_,g*u.a*M,0])),S=this.binary.state(h+x,this.bs2);_=Math.cos(S.phi),M=Math.sin(S.phi);const w=n[i++];w.kind=0,w.m=.5*f,w.rad=0,w.a=0,this.compose(r,l,It(v,[g*S.a*_,g*S.a*M,0]),It(v,[c*g*(S.adot*_-S.a*S.omega*M),c*g*(S.adot*M+S.a*S.omega*_),0]),w)}}const p=n[i++];return p.kind=1,p.m=nn,p.rad=0,p.a=this.kerrA,p.R=wu(this.zoneRot[ei]),p.x=[this.cX[ei][0],this.cX[ei][1],this.cX[ei][2]],p.v=[this.cV[ei][0],this.cV[ei][1],this.cV[ei][2]],i}zoneCentre(e,t){const n=this.outer.sample(e,t,this.ws);return{x:[n.x[0],n.x[1],n.x[2]],v:[n.v[0],n.v[1],n.v[2]],tau:n.tau}}starState(e,t,n=this.scratch[7]){return this.centresAt(t),this.starInto(e,this.cX[an],this.cV[an],this.cTau[an],this.cRate[an],n),n}binaryAt(e,t=this.bs){return this.binary.state(this.tauMerge-this.outer.sample(Qt,e,this.ws).tau,t)}setParticle(e,t,n,i){const s=this.provider(t,n,this.scratch),a=yo(this.scratch,s,n),r=Ne(It(a.Ebar,Ft(i,a.betaUp)),1/a.alpha),l=1/Math.sqrt(1-Se(r,r)),c=Au(a,l,Ne(r,l));e[0]=t,e[1]=n[0],e[2]=n[1],e[3]=n[2],e[4]=c[0],e[5]=c[1],e[6]=c[2],e[7]=c[3]}kinematics(e){const t=[e[1],e[2],e[3]],n=this.provider(e[0],t,this.scratch),i=yo(this.scratch,n,t),s=Cu(i,this.scratch,n,t,[e[4],e[5],e[6],e[7]]),a=Ye(s.U);return{gamma:s.Gamma,U:s.U,oneMinusBeta:1/(s.Gamma*(s.Gamma+a)),ut:s.ut,alpha:i.alpha,tet:i}}coordVelocity(e,t=this.kinematics(e)){const n=Ss(t.tet,t.gamma,t.U).u;return[n[1]/n[0],n[2]/n[0],n[3]/n[0]]}kick(e,t,n){const i=[e[1],e[2],e[3]],s=this.provider(e[0],i,this.scratch),a=yo(this.scratch,s,i),r=Cu(a,this.scratch,s,i,[e[4],e[5],e[6],e[7]]),l=e1(r.U,t,n),c=Au(a,Math.sqrt(1+Se(l,l)),l);e[4]=c[0],e[5]=c[1],e[6]=c[2],e[7]=c[3]}stepParticle(e,t,n){const i=n!==null&&Ye(n)>0;i&&this.kick(e,n,.5*t);let s=t,a=0;for(;s>1e-15&&a++<4e3;){const r=[e[1],e[2],e[3]],l=this.provider(e[0],r,this.scratch),c=$d(this.scratch,l,r),h=this.scratch[c.index];if(c.inside)return h.rad>0?"star":"horizon";const u=h.kind===1?jl(h.m,h.a):h.rad>0?h.rad:2*h.m,d=Math.max(c.dist-u,.02*u),f=Math.max(Math.abs(e[4]),1),p=Math.min(s,.05*Math.min(c.dist,4*d)/f);this.integrator.step(e,p),s-=p}return this.kick(e,i?n:[0,0,0],.5*t),"none"}recordMouth(){const e=this.hist,t=this.mouth;if(e.length>=7&&t[0]-e[e.length-7]<1)return;const n=this.coordVelocity(t);e.push(t[0],t[1],t[2],t[3],n[0],n[1],n[2])}advanceMouthProper(e){this.stepParticle(this.mouth,e,null),this.mouthTau+=e,this.recordMouth()}advanceMouthTo(e){let t=0;const n=this.mouthTau;for(;this.mouth[0]<e-1e-12&&t++<2e4;){const i=this.kinematics(this.mouth),s=Math.min((e-this.mouth[0])/i.ut,2);this.stepParticle(this.mouth,s,null),this.mouthTau+=s,this.recordMouth()}return this.mouthTau-n}mouthAt(e){const t=this.hist,n=t.length/7;let i=0,s=n-1;if(e>=t[7*s]){const _=this.mouth,M=this.coordVelocity(_),x=e-_[0];return{x:[_[1]+M[0]*x,_[2]+M[1]*x,_[3]+M[2]*x],v:M}}if(e<=t[0]){const _=e-t[0];return{x:[t[1]+t[4]*_,t[2]+t[5]*_,t[3]+t[6]*_],v:[t[4],t[5],t[6]]}}for(;s-i>1;){const _=i+s>>1;t[7*_]<=e?i=_:s=_}const a=7*i,r=7*s,l=t[r]-t[a],c=(e-t[a])/l,h=c*c,u=h*c,d=2*u-3*h+1,f=(u-2*h+c)*l,p=-2*u+3*h,v=(u-h)*l,m=[0,0,0],g=[0,0,0];for(let _=0;_<3;_++)m[_]=d*t[a+1+_]+f*t[a+4+_]+p*t[r+1+_]+v*t[r+4+_],g[_]=t[a+4+_]+(t[r+4+_]-t[a+4+_])*c;return{x:m,v:g}}mouthRetarded(e,t){let n=e,i=this.mouthAt(n);for(let a=0;a<6;a++)n=e-Ye(Dt(i.x,t)),i=this.mouthAt(n);const s=Dt(i.x,t);return{rel:s,v:i.v,dist:Ye(s)}}mouthLink;zoneLinks;resetLinks(){this.mouthLink.reset();for(const e of this.zoneLinks)e.reset()}get linkSteps(){return this.mouthLink.steps}zoneLinkSteps(e){return this.zoneLinks[e].steps}mouthLight(e,t,n){return this.traced(e,()=>this.mouthLink.solve(e,t,n))}zoneLight(e,t,n,i){return this.traced(t,()=>this.zoneLinks[e].solve(t,n,i))}traced(e,t){this.rayTau=this.tauMerge-this.retarded(Qt,e[0],[e[1],e[2],e[3]],this.rayView).tau;try{return t()}finally{this.rayTau=null}}mouthFrame(){const e=this.kinematics(this.mouth),t=Ss(e.tet,e.gamma,e.U);return{u:t.u,e:t.e,g:e.tet.g,ut:e.ut}}toMouthFrame(e){const t=this.mouthFrame(),n=this.kinematics(e),i=Ss(n.tet,n.gamma,n.U).u,s=[e[0]-this.mouth[0],e[1]-this.mouth[1],e[2]-this.mouth[2],e[3]-this.mouth[3]],a=-yt(t.g,i,t.u),r=[yt(t.g,i,t.e[0])/a,yt(t.g,i,t.e[1])/a,yt(t.g,i,t.e[2])/a],l=-yt(t.g,s,t.u);return{xi:[yt(t.g,s,t.e[0])-r[0]*l,yt(t.g,s,t.e[1])-r[1]*l,yt(t.g,s,t.e[2])-r[2]*l],w:r}}fromMouthFrame(e,t,n){const i=this.mouthFrame(),s=1/Math.sqrt(1-Se(n,n)),a=[0,1,2,3].map(c=>s*(i.u[c]+n[0]*i.e[0][c]+n[1]*i.e[1][c]+n[2]*i.e[2][c])),r=[0,1,2,3].map(c=>t[0]*i.e[0][c]+t[1]*i.e[1][c]+t[2]*i.e[2][c]),l=-r[0]/a[0];e[0]=this.mouth[0],e[1]=this.mouth[1]+r[1]+l*a[1],e[2]=this.mouth[2]+r[2]+l*a[2],e[3]=this.mouth[3]+r[3]+l*a[3];for(let c=0;c<4;c++){let h=0;for(let u=0;u<4;u++)h+=i.g[4*c+u]*a[u];e[4+c]=h}}retarded(e,t,n,i){let s=t;for(let r=0;r<8;r++){const l=this.outer.sample(e,s,this.ws);s=t-Math.hypot(l.x[0]-n[0],l.x[1]-n[1],l.x[2]-n[2])}const a=this.outer.sample(e,s,this.ws);return i.rel=[a.x[0]-n[0],a.x[1]-n[1],a.x[2]-n[2]],i.vel=[a.v[0],a.v[1],a.v[2]],i.dist=Ye(i.rel),i.tau=a.tau,i.tRet=s,i}toZoneFrame(e,t,n,i){const s=t.vel,a=Se(s,s),r=1/Math.sqrt(1-a),l=a>1e-30?(r-1)/a:.5,c=Se(s,i),h=[i[0]+s[0]*(l*c-r*n),i[1]+s[1]*(l*c-r*n),i[2]+s[2]*(l*c-r*n)];return{X:Yi(this.zoneRot[e],h),dtau:t.rate*r*(n-c)}}observe(e,t=Jl(),n=this.kinematics(e)){const i=t,s=[e[1],e[2],e[3]];i.obsZone=-1;for(let l=0;l<3;l++)this.retarded(l,e[0],s,i.zones[l]);const a=i.zones.map((l,c)=>this.zoneCentre(c,l.tRet).x);for(let l=0;l<3;l++){const c=i.zones[l];c.mass=l===an?3*On:l===ei?nn:this.binary.state(this.tauMerge-c.tau,this.bs).mSys}for(let l=0;l<3;l++){const c=i.zones[l];let h=0;for(let d=0;d<3;d++)d!==l&&(h+=i.zones[d].mass/Ye(Dt(this.zoneCentre(d,c.tRet).x,a[l])));c.rate=1-h;const u=this.toZoneFrame(l,c,c.dist,Ne(c.rel,-1));c.obsPos=u.X,c.obsTau=c.tau+u.dtau,c.inside=Ye(u.X)<Da[l],c.inside&&i.obsZone<0&&(i.obsZone=l)}let r=n;if(!i.zones[Qt].inside){const l=this.coordVelocity(e,n);this.pairMono=!0,this.setParticle(this.skyP,e[0],s,l),r=this.kinematics(this.skyP),this.pairMono=!1}i.U=r.U,i.gamma=r.gamma,i.oneMinusBeta=r.oneMinusBeta,i.alpha=r.alpha,i.shiftDir=Ne(r.tet.betaUp,1/r.alpha),i.E=r.tet.E,i.Ebar=r.tet.Ebar,i.bTriad=r.tet.b;for(let l=0;l<3;l++){const c=i.zones[l],h=c.vel,u=Se(h,h),d=1/Math.sqrt(1-u),f=u>1e-30?(d-1)/u:.5,p=u>1e-30?(1-1/d)/u:.5;let v=0;for(let m=0;m<3;m++){if(m===l)continue;const g=this.zoneCentre(m,i.zones[m].tRet),_=Dt(g.x,a[l]),M=i.zones[m].tRet-c.tRet,x=Se(h,_),S=Se(h,g.v),w=[0,1,2].map(A=>(g.v[A]/d+h[A]*(p*S-1))/(1-S)),T=[0,1,2].map(A=>_[A]+h[A]*(f*x-d*M)-w[A]*d*(M-x));i.extPos[2*l+v]=Yi(this.zoneRot[l],T),i.extVel[2*l+v]=Yi(this.zoneRot[l],w),i.extMass[2*l+v]=i.zones[m].mass,v++}}for(let l=0;l<3;l++){const c=po(this.fig8,i.zones[an].tau,l,this.ps);i.starPos[l]=[c.x,c.y,0],i.starVel[l]=[c.vx,c.vy,0],i.starAcc[l]=[c.ax,c.ay,0];const h=po(this.fig8,i.zones[an].tau+.5,l,this.ps),u=h.ax,d=h.ay,f=po(this.fig8,i.zones[an].tau-.5,l,this.ps);i.starJerk[l]=[u-f.ax,d-f.ay,0],i.starSnap[l]=[4*(u-2*i.starAcc[l][0]+f.ax),4*(d-2*i.starAcc[l][1]+f.ay),0]}return i.binTauRem=this.tauMerge-i.zones[Qt].tau,i}starRetarded(e,t,n){let i=t,s=this.starState(e,i);for(let m=0;m<6;m++)i=t-Ye(Dt(s.x,n)),s=this.starState(e,i);const a=[s.x[0],s.x[1],s.x[2]],r=[s.v[0],s.v[1],s.v[2]],l=Dt(a,n),c=Ye(l);let h=Ne(l,-Si/Math.max(c,Si)),u=this.provider(i,Ft(a,h),this.scratch);h=Ne(h,Si/Qi(this.scratch[e],Ft(a,h)).rr);const d=Ft(a,h);u=this.provider(i,d,this.scratch);const f=yo(this.scratch,u,d).g,p=[1,r[0],r[1],r[2]];let v=0;for(let m=0;m<4;m++)for(let g=0;g<4;g++)v+=f[4*m+g]*p[m]*p[g];return{rel:l,v:r,dist:c,rate:Math.sqrt(-v/(1-Se(r,r)))}}sight(e,t,n,i=1){const s=Ss(e.tet,e.gamma,e.U),a=at(t),r=e.tet.g,l=Ql(r,a),c=r[0]*l[0]+r[1]*a[0]+r[2]*a[1]+r[3]*a[2],h=yt(r,l,s.u)/c,u=[yt(r,l,s.e[0]),yt(r,l,s.e[1]),yt(r,l,s.e[2])],d=1/Math.sqrt(1-Se(n,n));let f=0;for(let v=0;v<3;v++)f+=n[v]*(r[4*(v+1)]*l[0]+r[4*(v+1)+1]*a[0]+r[4*(v+1)+2]*a[1]+r[4*(v+1)+3]*a[2]);const p=d*(1+f/c)/i;return{dir:at(u),doppler:h/p,shift:h}}}const ec=2,ef=7.5,o1=5800,ji=(o,e,t,n)=>{const i=(o-e)/(o<e?t:n);return Math.exp(-.5*i*i)},a1=o=>1.056*ji(o,599.8,37.9,31)+.362*ji(o,442,16,26.7)-.065*ji(o,501.1,20.4,26.2),r1=o=>.821*ji(o,568.8,46.9,40.5)+.286*ji(o,530.9,16.3,31.1),l1=o=>1.217*ji(o,437,11.8,36)+.681*ji(o,459,26,13.8),Iu=1438776877e-2;function tc(o){const i=-Iu/(830*o);let s=0,a=0,r=0;for(let l=360;l<=830;l+=2){const c=Iu/(l*o),h=Math.exp(-c-i)/(1-Math.exp(-c))*Math.pow(l/560,-5);s+=h*a1(l),a+=h*r1(l),r+=h*l1(l)}return{lnScale:i,X:s,Y:a,Z:r}}const Nu=tc(o1),c1=Nu.lnScale+Math.log(Nu.Y);function nc(o){const e=tc(o),t=o<800?tc(800):e,n=t.X/t.Y,i=t.Z/t.Y;let s=3.2406*n-1.5372-.4986*i,a=-.9689*n+1.8758+.0415*i,r=.0557*n-.204+1.057*i;s=Math.max(s,0),a=Math.max(a,0),r=Math.max(r,0);const l=.2126*s+.7152*a+.0722*r;return{rgb:[s/l,a/l,r/l],lnY:e.lnScale+Math.log(e.Y)-c1}}function h1(o=512){const e=new Float32Array(4*o);for(let t=0;t<o;t++){const n=ec+(t+.5)/o*(ef-ec),i=nc(Math.pow(10,n));e[4*t]=i.rgb[0],e[4*t+1]=i.rgb[1],e[4*t+2]=i.rgb[2],e[4*t+3]=i.lnY}return e}const xt=o=>{const e=o.toPrecision(9);return/[.e]/.test(e)?e:e+".0"};function Fu(o){return{BIN_M:xt(o.M),BIN_K:xt(o.k),BIN_TAU_PEAK:xt(o.tauPeak),BIN_A_PEAK:xt(o.aPeak),BIN_TAU_COLLAPSE:xt(o.tauCollapse),BIN_PHI_PEAK:xt(o.phiPeak),BIN_OM_PEAK:xt(o.omegaPeak),BIN_TAU_SWITCH:xt(o.tauSwitch),BIN_TAU_QNM:xt(o.tauQnm),BIN_SPIN_F:xt(o.spinFinal),BIN_SPIN_RAMP:xt(Ki.SPIN_RAMP),BIN_EPS:xt(Ki.RADIATED),STAR_MASS:xt(On),STAR_RADIUS:xt(Si),STAR_REACH:xt(1.25*Jd+Si),KERR_M:xt(nn),KERR_A:xt(Rs*nn),KERR_ISCO:xt(Dc(Rs)*nn),DISK_OUT:xt(Lc*nn),DISK_T_MAX:xt(Qd),ZONE_R0:xt(Da[0]),ZONE_R1:xt(Da[1]),ZONE_R2:xt(Da[2]),STAR_T0:xt(La[0]),STAR_T1:xt(La[1]),STAR_T2:xt(La[2]),BB_LOG_MIN:xt(ec),BB_LOG_MAX:xt(ef)}}const Uu=`
uniform float uZ;
void main() {
  gl_Position = vec4(position.xy, uZ, 1.0);
}
`,zu=`
precision highp float;
precision highp int;

uniform mat3 uCam;      // columns: right, up, forward in the observer's rest-frame axes
uniform vec2 uTan;
uniform vec3 uU;        // proper velocity Γ·V seen by the local normal observer
uniform float uGamma;
uniform float uOmb;     // 1 - β
uniform float uAlpha;
uniform vec3 uShift;
uniform mat3 uE;
uniform mat3 uEbar;
uniform vec3 uBT;
uniform int uObsZone;
uniform vec3 uZRel[3];
uniform vec3 uZVel[3];
uniform vec3 uZObs[3];
uniform float uZDist[3];
uniform float uZRate[3];
uniform float uZMass[3];
uniform mat3 uZRot[3];
uniform vec3 uSP[3];
uniform vec3 uSV[3];
uniform vec3 uSA[3];
uniform vec3 uSJ[3];
uniform vec3 uSS[3];
uniform float uBinTau;
uniform vec3 uXP[6];
uniform vec3 uXV[6];
uniform float uXM[6];
uniform float uKerrTau;
uniform sampler2D uBB;
uniform sampler2D uDiskLut;
uniform float uExposure;
uniform int uMaxSteps;
uniform float uEtaNear;
uniform float uEtaFar;
uniform int uDebug;
// hierarchy of ray grids (see main): 0 = root grid, 1 = finer grid, 2 = image, 3 = image, every pixel traced
uniform int uLevel;
uniform highp sampler2D uParent;   // coarser grid: xyz = asymptotic direction, w = ν ratio at infinity (or a flag < 0)
uniform vec2 uParentOff;
uniform float uParentK;
uniform vec2 uGridOff;
uniform float uGridK;
uniform vec2 uFineSize;
uniform float uBeam;               // angular half-width of the bundle of rays one grid node stands for
uniform float uSmooth;
uniform int uBlk;                  // log2 of the block edge in the layout of the ray grids (5: dense)
uniform int uPass;                 // 0: interpolate or trace; 1: interpolate only (discard the rest)

const float PI = 3.141592653589793;
#define NC 5

// ------------------------------------------------------------------------------------------
// Binary black hole model (same closed forms as relativity/binaryMerger.ts)
// ------------------------------------------------------------------------------------------
void binOrbit(float tau, out float a, out float adot, out float addot, out float om, out float omd, out float phi) {
  if (tau > BIN_TAU_PEAK) {
    float l = log(tau / BIN_M);
    a = BIN_M * exp(0.25 * (l + 2.5494451709255714));   // (256/5 · ν · τ/M)^(1/4), ν = 1/4
    adot = -a / (4.0 * tau);
    addot = -3.0 * a / (16.0 * tau * tau);
    om = (BIN_K / BIN_M) * exp(-0.375 * l);
    omd = 3.0 * om / (8.0 * tau);
    phi = -1.6 * BIN_K * exp(0.625 * l);
  } else {
    float ex = exp(-(BIN_TAU_PEAK - tau) / BIN_TAU_COLLAPSE);
    a = BIN_A_PEAK * ex;
    adot = -a / BIN_TAU_COLLAPSE;
    addot = a / (BIN_TAU_COLLAPSE * BIN_TAU_COLLAPSE);
    om = BIN_OM_PEAK;
    omd = 0.0;
    phi = BIN_PHI_PEAK + BIN_OM_PEAK * (BIN_TAU_PEAK - tau);
  }
}

// Bondi mass of the binary with the time tau left to merger.
float binMass(float tau) {
  float a;
  if (tau > BIN_TAU_PEAK) {
    a = BIN_M * exp(0.25 * (log(tau / BIN_M) + 2.5494451709255714));
  } else {
    a = BIN_A_PEAK * exp(-(BIN_TAU_PEAK - tau) / BIN_TAU_COLLAPSE);
  }
  float u = min(0.25 * BIN_M / (2.0 * max(a, 1e-20) * BIN_EPS), 20.0);
  float e2 = exp(-2.0 * u);
  float th = (1.0 - e2) / (1.0 + e2);
  return BIN_M * (1.0 - BIN_EPS * th);
}

// ------------------------------------------------------------------------------------------
// Bodies of the current zone, in the zone frame, at zone time tz: the zone's own bodies in slots
// 0 .. gNOwn-1 (a Kerr hole is kept apart), the two other systems as point masses in slots 3 and 4
// ------------------------------------------------------------------------------------------
int gNOwn;
bool gKerr;
// While a ray is still outside the zone of the suns or of the pair, one point mass at the centre
// stands in for them: their motion is prescribed for the near field only. (Summed over bodies in
// orbit, the fields of moving bodies taken at one instant -- flattened along each one's velocity --
// would make a far field that swings by v² at twice the orbital frequency, whatever the distance.)
bool gMono;
float gKM;
float gKA;
float gKAdot;
vec3 gCx[NC];
vec3 gCv[NC];
vec3 gCa[NC];
float gCm[NC];

void ownBodies(int z, vec3 X, float tz) {
  float rate = uZRate[z];
  gKerr = false;
  gKAdot = 0.0;
  gKM = 0.0;
  gKA = 0.0;
  int n = 0;
  if (z == 0 && gMono) {
    // far outside the zone the expansion of the suns' orbits in time below is of no use
    gCx[0] = vec3(0.0);
    gCv[0] = vec3(0.0);
    gCa[0] = vec3(0.0);
    gCm[0] = 3.0 * STAR_MASS;
    n = 1;
  } else if (z == 0) {
    float dt = rate * tz;
    for (int i = 0; i < 3; i++) {
      gCx[i] = uSP[i] + dt * (uSV[i] + dt * (0.5 * uSA[i] + dt * (uSJ[i] / 6.0 + dt * uSS[i] / 24.0)));
      gCv[i] = rate * (uSV[i] + dt * (uSA[i] + dt * (0.5 * uSJ[i] + dt * uSS[i] / 6.0)));
      gCa[i] = rate * rate * (uSA[i] + dt * (uSJ[i] + 0.5 * dt * uSS[i]));
      gCm[i] = STAR_MASS;
    }
    n = 3;
  } else if (z == 1) {
    float tauRem = uBinTau - rate * tz;
    // Mass: the Bondi mass on the wavefront that reaches the observer together with this light
    // (uBinTau), the same all along the ray. Light from the pair rides that wavefront out, and on
    // an outgoing wavefront the mass does not change (outgoing Vaidya). Taking the mass of each
    // point's own retarded time t - r instead lets that front, which moves at speed 1 in this
    // chart, overtake the light (slower by its Shapiro delay) and pump its energy by Δm/m.
    float mRet = binMass(uBinTau);
    if (tauRem > BIN_TAU_SWITCH && gMono) {
      gCx[0] = vec3(0.0);
      gCv[0] = vec3(0.0);
      gCa[0] = vec3(0.0);
      gCm[0] = mRet;
      n = 1;
    } else if (tauRem > BIN_TAU_SWITCH) {
      float a; float adot; float addot; float om; float omd; float phi;
      binOrbit(tauRem, a, adot, addot, om, omd, phi);
      float c = cos(phi);
      float s = sin(phi);
      float ar = addot - a * om * om;
      float at = 2.0 * adot * om + a * omd;
      vec3 px = 0.5 * vec3(a * c, a * s, 0.0);
      vec3 pv = 0.5 * rate * vec3(adot * c - a * om * s, adot * s + a * om * c, 0.0);
      vec3 pa = 0.5 * rate * rate * vec3(ar * c - at * s, ar * s + at * c, 0.0);
      gCx[0] = px;  gCv[0] = pv;  gCa[0] = pa;
      gCx[1] = -px; gCv[1] = -pv; gCa[1] = -pa;
      gCm[0] = 0.5 * mRet;
      gCm[1] = 0.5 * mRet;
      n = 2;
    } else {
      gKerr = true;
      gKM = mRet;
      float spin = BIN_SPIN_F * (1.0 - BIN_SPIN_RAMP * exp(-(BIN_TAU_SWITCH - tauRem) / BIN_TAU_QNM));
      gKA = spin * mRet;
      gKAdot = rate * mRet * (BIN_SPIN_F - spin) / BIN_TAU_QNM;
    }
  } else {
    gKerr = true;
    gKM = KERR_M;
    gKA = KERR_A;
  }
  gNOwn = n;
}

void extBodies(int z, float tz) {
  for (int j = 0; j < 2; j++) {
    int k = 2 * z + j;
    gCx[3 + j] = uXP[k] + uXV[k] * tz;
    gCv[3 + j] = uXV[k];
    gCa[3 + j] = vec3(0.0);
    gCm[3 + j] = uXM[k];
  }
}

void zoneBodies(int z, vec3 X, float tz) {
  ownBodies(z, X, tz);
  extBodies(z, tz);
}

float kerrR(vec3 X, float a) {
  float k = dot(X, X) - a * a;
  return sqrt(0.5 * (k + sqrt(k * k + 4.0 * a * a * X.z * X.z)));
}

float kerrHL2(float M, float a, vec3 X, vec3 P, float e) {
  float r = kerrR(X, a);
  float r2 = r * r;
  float H = M * r2 * r / (r2 * r2 + a * a * X.z * X.z);
  float ra = r2 + a * a;
  float L = (r * X.x + a * X.y) / ra * P.x + (r * X.y - a * X.x) / ra * P.y + X.z / r * P.z - e;
  return H * L * L;
}

// Hamilton's equations for the photon (X, t, P, e = p_t). The Hamiltonian of the superposed
// Kerr-Schild metric is a sum over the bodies, H = (P² - e²)/2 - Σ H_i S_i², so the right-hand
// side is one term per body.
void bodyTerm(int i, bool own, vec3 X, vec3 P, float e, inout vec3 dx, inout vec3 dp, inout float de, inout float dt) {
  vec3 v = gCv[i];
  float v2 = dot(v, v);
  float g = inversesqrt(1.0 - v2);
  float kap = g * g / (g + 1.0);
  vec3 rel = X - gCx[i];
  float vrel = dot(v, rel);
  vec3 xr = rel + v * (kap * vrel);
  float rr = length(xr);
  vec3 n = xr / rr;
  float vP = dot(v, P);
  vec3 w = P + v * (kap * vP + g * e);
  float S0 = -g * (e + vP);
  float nw = dot(n, w);
  float S = S0 + nw;
  float m = gCm[i];
  float H = m / rr;
  vec3 G = (2.0 * w - n * (S + 2.0 * nw)) * (m / (rr * rr) * S);
  dp += G + v * (kap * dot(v, G));
  de -= g * dot(v, G);
  if (own) {
    // explicit time dependence through the body's acceleration
    vec3 acc = gCa[i];
    float va = dot(v, acc);
    float dg = g * g * g * va;
    float gp1 = g + 1.0;
    float dkap = g * g * g * g * (g + 2.0) / (gp1 * gp1) * va;
    vec3 dxr = acc * (kap * vrel) + v * (kap * dot(acc, rel) + dkap * vrel);
    float drr = dot(n, dxr);
    vec3 dn = (dxr - n * drr) / rr;
    vec3 dw = acc * (kap * vP + g * e) + v * (kap * dot(acc, P) + dkap * vP + dg * e);
    float dS = dot(dn, w) + dot(n, dw) - dg * (e + vP) - g * dot(acc, P);
    de += m * (2.0 * S * dS / rr - S * S * drr / (rr * rr));
  }
  float hs = 2.0 * H * S;
  dx -= hs * (n + v * (kap * dot(v, n) - g));
  dt += hs * g * (1.0 - dot(v, n));
}

// The two other systems are far away: their field is weak and nearly uniform across a step. Its
// effect on (dx, dt) -- the tilt of the light cones, 2 H S l -- is kept in every stage with H and l
// frozen at the start of the step (extFreeze); its forces (dp, de) are applied as kicks (extForce).
vec3 gXL[2];
float gXLt[2];
float gXH[2];

void extFreeze(vec3 X) {
  for (int j = 0; j < 2; j++) {
    vec3 v = gCv[3 + j];
    float g = inversesqrt(1.0 - dot(v, v));
    float kap = g * g / (g + 1.0);
    vec3 rel = X - gCx[3 + j];
    vec3 xr = rel + v * (kap * dot(v, rel));
    float rr = length(xr);
    vec3 n = xr / rr;
    float vn = dot(v, n);
    gXL[j] = n + v * (kap * vn - g);
    gXLt[j] = g * (1.0 - vn);
    gXH[j] = gCm[3 + j] / rr;
  }
}

void extForce(vec3 X, vec3 P, float e, out vec3 dp, out float de) {
  vec3 dx = vec3(0.0);
  float dt = 0.0;
  dp = vec3(0.0);
  de = 0.0;
  bodyTerm(3, false, X, P, e, dx, dp, de, dt);
  bodyTerm(4, false, X, P, e, dx, dp, de, dt);
}

// free motion, the zone's own bodies and the frozen light-cone tilt of the other systems
void rhsOwn(vec3 X, vec3 P, float e, out vec3 dx, out vec3 dp, out float de, out float dt) {
  dx = P;
  dp = vec3(0.0);
  de = 0.0;
  dt = -e;
  for (int j = 0; j < 2; j++) {
    float hs = 2.0 * gXH[j] * (dot(gXL[j], P) - gXLt[j] * e);
    dx -= hs * gXL[j];
    dt += hs * gXLt[j];
  }
  for (int i = 0; i < 3; i++) {
    if (i >= gNOwn) break;
    bodyTerm(i, true, X, P, e, dx, dp, de, dt);
  }
  if (gKerr) {
    float a = gKA;
    float M = gKM;
    float a2 = a * a;
    float rho2 = dot(X, X);
    float k = rho2 - a2;
    float r2 = 0.5 * (k + sqrt(k * k + 4.0 * a2 * X.z * X.z));
    float r = sqrt(r2);
    float den = r2 * r2 + a2 * X.z * X.z;
    float H = M * r2 * r / den;
    float ra = r2 + a2;
    vec3 l = vec3((r * X.x + a * X.y) / ra, (r * X.y - a * X.x) / ra, X.z / r);
    float Lam = dot(l, P) - e;
    float gs = 1.0 / (2.0 * r2 - rho2 + a2);
    vec3 gr = vec3(r * X.x * gs, r * X.y * gs, X.z * ra / r * gs);
    float c1 = M / (den * den) * (3.0 * r2 * a2 * X.z * X.z - r2 * r2 * r2);
    vec3 gH = c1 * gr;
    gH.z -= M / (den * den) * 2.0 * a2 * r2 * r * X.z;
    float A = (P.x * X.x + P.y * X.y) / ra
      - 2.0 * r * (P.x * (r * X.x + a * X.y) + P.y * (r * X.y - a * X.x)) / (ra * ra)
      - P.z * X.z / r2;
    vec3 gL = A * gr + vec3((r * P.x - a * P.y) / ra, (r * P.y + a * P.x) / ra, P.z / r);
    dx -= 2.0 * H * Lam * l;
    dp += gH * (Lam * Lam) + gL * (2.0 * H * Lam);
    dt += 2.0 * H * Lam;
    if (gKAdot > 1e-7) {
      // ringdown: the remnant's spin parameter is still changing, ∂_t(HΛ²) = ∂_a(HΛ²)·da/dt
      float da = 0.05 * M;
      de += (kerrHL2(M, a + da, X, P, e) - kerrHL2(M, a - da, X, P, e)) / (2.0 * da) * gKAdot;
    }
  }
}

// the complete right-hand side (zoneBodies first)
void rhs(vec3 X, vec3 P, float e, out vec3 dx, out vec3 dp, out float de, out float dt) {
  extFreeze(X);
  rhsOwn(X, P, e, dx, dp, de, dt);
  vec3 qp; float qe;
  extForce(X, P, e, qp, qe);
  dp += qp;
  de += qe;
}

// Σ 2 H S l  and  Σ H S²  of all bodies
void fieldSum(vec3 X, vec3 P, float e, out vec3 q, out float hs2) {
  q = vec3(0.0);
  hs2 = 0.0;
  if (gKerr) {
    float a = gKA;
    float r = kerrR(X, a);
    float r2 = r * r;
    float H = gKM * r2 * r / (r2 * r2 + a * a * X.z * X.z);
    float ra = r2 + a * a;
    vec3 l = vec3((r * X.x + a * X.y) / ra, (r * X.y - a * X.x) / ra, X.z / r);
    float Sv = dot(l, P) - e;
    q = l * (2.0 * H * Sv);
    hs2 = H * Sv * Sv;
  }
  for (int i = 0; i < NC; i++) {
    if (i >= gNOwn && i < 3) continue;
    vec3 v = gCv[i];
    float v2 = dot(v, v);
    float g = inversesqrt(1.0 - v2);
    float kap = g * g / (g + 1.0);
    vec3 rel = X - gCx[i];
    vec3 xr = rel + v * (kap * dot(v, rel));
    float rr = length(xr);
    vec3 n = xr / rr;
    float vn = dot(v, n);
    float lt = g * (1.0 - vn);
    vec3 l = n + v * (kap * vn - g);
    float H = gCm[i] / rr;
    float Sv = dot(l, P) - lt * e;
    q += l * (2.0 * H * Sv);
    hs2 += H * Sv * Sv;
  }
}

// Covector of the null ray with coordinate direction d (unit) and energy e
vec3 covFromDir(vec3 X, vec3 d, float e) {
  vec3 P = d * e;
  for (int it = 0; it < 4; it++) {
    vec3 q;
    float hs2;
    fieldSum(X, P, e, q, hs2);
    float dq = dot(d, q);
    float kappa = -dq + sqrt(max(dq * dq - dot(q, q) + e * e + 2.0 * hs2, 0.0));
    P = q + d * kappa;
  }
  return P;
}

// ------------------------------------------------------------------------------------------
// Result of one ray
// ------------------------------------------------------------------------------------------
int rKind;      // 0 sky, 1 star, 2 dark (horizon), 3 disk
float rS;       // ν_static / ν_obs of the observer's own motion for this ray
// Bundle of rays that a grid node stands for: upper bounds of its half-width (gBw) and of its
// divergence (gBv), spread by the tidal field of everything the ray passes. gNear is raised when
// the bundle touches something that is not sky, so that nothing can hide between grid nodes.
float gBw;
float gBv;
bool gNear;
bool gOver;     // part of the bundle lies over the inside of the disk
bool gDeep;     // passed through the strong field of a hole (the lens map is not smooth there)
float gRrPrev[3];
float rRatio;   // ν_emit / ν_obs
int rStar;
float rMu;
vec3 rSurf;
float rDiskR;
vec2 rDiskXY;
float rDiskPhi;
float rDiskT;
float rSteps;

float zoneRadius(int z) {
  return z == 0 ? ZONE_R0 : (z == 1 ? ZONE_R1 : ZONE_R2);
}

// cubic Hermite weights at s in [0, 1]: value0, slope0, value1, slope1
vec4 hermite(float s) {
  float s2 = s * s;
  float s3 = s2 * s;
  return vec4(2.0 * s3 - 3.0 * s2 + 1.0, s3 - 2.0 * s2 + s, 3.0 * s2 - 2.0 * s3, s3 - s2);
}

// 0 = left the zone, 1 = hit an emitter, 2 = absorbed
int integrateZone(int z, inout vec3 X, inout float tz, inout vec3 P, inout float e, float s) {
  float Rexit = zoneRadius(z) * 1.06;
  gRrPrev[0] = -1.0;
  gRrPrev[1] = -1.0;
  gRrPrev[2] = -1.0;
  float hPrev = 0.0;
  for (int i = 0; i < 400; i++) {
    if (i >= uMaxSteps) break;
    rSteps += 1.0;
    zoneBodies(z, X, tz);
    float hStep;
    float tid = 0.0;
    if (gKerr) {
      float r = kerrR(X, gKA);
      float rp = gKM + sqrt(max(gKM * gKM - gKA * gKA, 0.0));
      if (r < rp * 1.02) {
        rKind = 2;
        return 2;
      }
      float eta = uEtaNear + (uEtaFar - uEtaNear) * smoothstep(6.0, 40.0, r / gKM);
      hStep = max(eta * r * min(1.0, 0.25 + 1.5 * (r / rp - 1.0)), 0.004 * gKM);
      tid = 3.0 * gKM / (r * r * r);
      if (r < 4.5 * gKM) gDeep = true;
    } else {
      float rmin = 1e30;
      float clear = 1e30;
      for (int c = 0; c < 3; c++) {
        if (c >= gNOwn) break;
        vec3 v = gCv[c];
        float g = inversesqrt(1.0 - dot(v, v));
        float kap = g * g / (g + 1.0);
        vec3 rel = X - gCx[c];
        vec3 xr = rel + v * (kap * dot(v, rel));
        float rr = length(xr);
        float surf = z == 0 ? STAR_RADIUS : 2.04 * gCm[c];
        if (rr < surf) {
          if (z == 0) {
            rKind = 1;
            rStar = c;
            // Clock of the surface: u = V/√(-g(V, V)), V = (1, v), in the superposed metric. Its
            // covariant form is not a sum over the bodies (the star's own 2m/R and the fields of
            // the others cross at second order), so the covector W = g·V is solved for from
            // V = g⁻¹·W. It is taken at the surface itself: this step has overshot it by up to
            // the smallest step, and the energy in the star's frame, e + P·v, is conserved there.
            vec3 Xs = gCx[c] + (X - gCx[c]) * (STAR_RADIUS / rr);
            vec3 Wp = v;
            float We = -1.0;
            vec3 q;
            float hs2;
            for (int it = 0; it < 5; it++) {
              fieldSum(Xs, Wp, We, q, hs2);
              float qt = (dot(q, Wp) - 2.0 * hs2) / We;
              Wp = v + q;
              We = -1.0 + qt;
            }
            fieldSum(Xs, Wp, We, q, hs2);
            float ut = inversesqrt(We * We - dot(Wp, Wp) + 2.0 * hs2);
            rRatio = s * (e + dot(P, v)) * ut;
            vec3 w = P + v * (kap * dot(v, P) + g * e);
            rMu = abs(dot(xr, w)) / (rr * length(w));
            rSurf = xr / rr;
            return 1;
          }
          rKind = 2;
          return 2;
        }
        // inside a hole's photon sphere and still falling: nothing can turn the ray around any more
        if (z == 1 && rr < 2.9 * gCm[c] && rr < gRrPrev[c]) {
          rKind = 2;
          return 2;
        }
        gRrPrev[c] = rr;
        rmin = min(rmin, rr / gCm[c]);
        clear = min(clear, rr - surf);
        tid += 3.0 * gCm[c] / (rr * rr * rr);
      }
      if (z == 0) {
        if (clear < gBw) gNear = true;
      } else if (rmin < 4.0) {
        gDeep = true;
      }
      if (z == 0) {
        hStep = clamp(0.3 * clear, 0.02, 3.0);
      } else {
        float m = gCm[0];
        float eta = uEtaNear + (uEtaFar - uEtaNear) * smoothstep(6.0, 40.0, rmin);
        hStep = max(eta * rmin * m * min(1.0, 0.25 + 1.5 * (rmin / 2.0 - 1.0)), 0.008 * m);
      }
    }
    float h = hStep / e;
    vec3 k1x; vec3 k1p; float k1e; float k1t;
    vec3 k2x; vec3 k2p; float k2e; float k2t;
    vec3 k3x; vec3 k3p; float k3e; float k3t;
    vec3 k4x; vec3 k4p; float k4e; float k4t;
    // Operator splitting (Strang): the forces of the two other systems act as kicks around an RK4
    // step in the field of the zone's own bodies; the half-kicks of neighbouring steps are applied
    // together.
    extFreeze(X);
    extForce(X, P, e, k1p, k1e);
    float wk = 0.5 * (hPrev + h);
    P += wk * k1p;
    e += wk * k1e;
    hPrev = h;
    rhsOwn(X, P, e, k1x, k1p, k1e, k1t);
    vec3 Xs = X + 0.5 * h * k1x;
    ownBodies(z, Xs, tz + 0.5 * h * k1t);
    rhsOwn(Xs, P + 0.5 * h * k1p, e + 0.5 * h * k1e, k2x, k2p, k2e, k2t);
    Xs = X + 0.5 * h * k2x;
    ownBodies(z, Xs, tz + 0.5 * h * k2t);
    rhsOwn(Xs, P + 0.5 * h * k2p, e + 0.5 * h * k2e, k3x, k3p, k3e, k3t);
    Xs = X + h * k3x;
    ownBodies(z, Xs, tz + h * k3t);
    rhsOwn(Xs, P + h * k3p, e + h * k3e, k4x, k4p, k4e, k4t);
    float w6 = h / 6.0;
    vec3 Xn = X + w6 * (k1x + 2.0 * k2x + 2.0 * k3x + k4x);
    vec3 Pn = P + w6 * (k1p + 2.0 * k2p + 2.0 * k3p + k4p);
    float en = e + w6 * (k1e + 2.0 * k2e + 2.0 * k3e + k4e);
    float tn = tz + w6 * (k1t + 2.0 * k2t + 2.0 * k3t + k4t);
    float dl = length(Xn - X);
    gBv += tid * gBw * dl;
    gBw += gBv * dl;
    if (z == 2) {
      float a = gKA;
      float M = gKM;
      if (X.z * Xn.z < 0.0) {
        // where the step crosses the plane of the disk: root of the cubic through both of its ends
        float fr = X.z / (X.z - Xn.z);
        for (int it = 0; it < 3; it++) {
          vec4 hw = hermite(fr);
          float zc = hw.x * X.z + hw.y * h * k1x.z + hw.z * Xn.z + hw.w * h * k4x.z;
          float dz = 6.0 * fr * (fr - 1.0) * (X.z - Xn.z) + (3.0 * fr * fr - 4.0 * fr + 1.0) * h * k1x.z + (3.0 * fr * fr - 2.0 * fr) * h * k4x.z;
          fr = clamp(fr - zc / dz, 0.0, 1.0);
        }
        vec4 hw = hermite(fr);
        vec3 Xc = hw.x * X + hw.y * h * k1x + hw.z * Xn + hw.w * h * k4x;
        float rc = sqrt(max(Xc.x * Xc.x + Xc.y * Xc.y - a * a, 0.0));
        // footprint of the bundle on the plane of the disk
        float foot = gBw * dl / max(abs(Xn.z - X.z), 0.05 * dl);
        if (rc > KERR_ISCO && rc < DISK_OUT) {
          if (rc - foot < KERR_ISCO || rc + foot > DISK_OUT) gNear = true;
          vec3 Pc = hw.x * P + hw.y * h * k1p + hw.z * Pn + hw.w * h * k4p;
          float ec = hw.x * e + hw.y * h * k1e + hw.z * en + hw.w * h * k4e;
          float Om = sqrt(M) / (pow(rc, 1.5) + a * sqrt(M));
          float ut = inversesqrt(1.0 - Om * Om * (rc * rc + a * a) - 2.0 * M / rc * (1.0 - a * Om) * (1.0 - a * Om));
          float pot = 0.0;
          for (int j = 0; j < NC; j++) {
            if (j >= gNOwn && j < 3) continue;
            pot += gCm[j] / length(Xc - gCx[j]);
          }
          rKind = 3;
          rDiskR = rc;
          rDiskXY = Xc.xy;
          rDiskPhi = atan(Xc.y, Xc.x);
          rDiskT = hw.x * tz + hw.y * h * k1t + hw.z * tn + hw.w * h * k4t;
          rRatio = s * ut * (1.0 + pot) * (ec + Om * (Xc.x * Pc.y - Xc.y * Pc.x));
          return 1;
        }
        if (rc > KERR_ISCO - foot && rc < DISK_OUT + foot) gNear = true;
      } else if (abs(Xn.z) < gBw) {
        // the plane of the disk cuts through the bundle here (which is looked at once per step)
        float rn = sqrt(max(Xn.x * Xn.x + Xn.y * Xn.y - a * a, 0.0));
        float band = gBw + dl;
        if (rn > KERR_ISCO - band && rn < DISK_OUT + band) {
          if (rn < KERR_ISCO + band || rn > DISK_OUT - band) gNear = true;
          else gOver = true;
        }
      }
    }
    X = Xn;
    P = Pn;
    e = en;
    tz = tn;
    if (dot(Xn, Xn) > Rexit * Rexit && dot(Xn, k4x) > 0.0) {
      // closing half-kick
      extBodies(z, tz);
      extForce(X, P, e, k1p, k1e);
      P += 0.5 * h * k1p;
      e += 0.5 * h * k1e;
      return 0;
    }
  }
  rKind = 2;
  return 2;
}

// ------------------------------------------------------------------------------------------
// Far field: the three systems as moving point masses, first order in M/r. Only the last leg of
// a ray, from where it is clear of every zone out to infinity, is done this way: nothing there
// magnifies what the first order leaves out.
// ------------------------------------------------------------------------------------------
vec3 gCen[3];

void centres(vec3 x, float t) {
  for (int z = 0; z < 3; z++) {
    vec3 c = uZRel[z];
    for (int it = 0; it < 2; it++) {
      float tArr = t - length(c - x);
      c = uZRel[z] + uZVel[z] * (tArr + uZDist[z]);
    }
    gCen[z] = c;
  }
}

// Sums over the three systems of the change of direction still to come (sFd) and of the change
// of the energy p_t on the way out (evc). The direction changes in two ways: the bending, and --
// in the chart in which a system moves -- the tilt of its light cones (the -γv in its null vector
// l), which carries the ray sideways at γ v times the local delay rate H(1 - cos)² and is gone at
// infinity.
void farSum(vec3 x, vec3 d, float eps, out vec3 sFd, out float evc) {
  sFd = vec3(0.0);
  evc = 0.0;
  for (int b = 0; b < 3; b++) {
    vec3 v = uZVel[b];
    vec3 rel = x - gCen[b];
    float r = length(rel);
    vec3 n = rel / r;
    float H = uZMass[b] / r;
    float cd = dot(n, d);
    vec3 dm = n - d;
    float omc = 0.5 * dot(dm, dm);               // 1 - cos, without cancellation
    vec3 dpl = n + d;
    float opc = max(0.5 * dot(dpl, dpl), 1e-9);  // 1 + cos
    vec3 np = n - d * cd;
    float Sv = -eps * omc;
    float vf = 1.0 + dot(v, d);
    vec3 cb = np * (2.0 * H * Sv) + d * (H * Sv * Sv / eps);
    vec3 fdb = np * (-H * (2.0 / opc - cd) * vf);
    evc += dot(v, cb - eps * fdb);
    sFd += fdb + v * (inversesqrt(1.0 - dot(v, v)) * H * omc * omc);
  }
}

// Exact aberration, written so that nothing cancels for Γ >> 1: direction N of the ray for the
// local static observer; returns s = ν_static / ν_obs.
float aberration(vec3 nP, out vec3 N) {
  float Um = length(uU);
  vec3 Vhat = Um > 1e-12 ? uU / Um : vec3(0.0, 0.0, 1.0);
  float beta = Um / uGamma;
  vec3 dv = nP - Vhat;
  float omc = 0.5 * dot(dv, dv);
  float s = uGamma * (uOmb + beta * omc);
  vec3 perp = nP - Vhat * (1.0 - omc);
  vec3 qn = perp + Vhat * (uGamma * (uOmb - omc));
  N = qn / s;
  return s;
}

// A leg that starts outside the zone it is heading for, from its start to the zone's edge. It is
// integrated like the inside, in the zone's frame: there the zone's own field is at rest, so that
// what it conserves (the ray's energy, and its angular momentum about the centre, which decides
// how close the ray comes and how far it is bent) is kept whatever the zone's velocity. The
// steps out here are long, so all bodies are evaluated in every stage of an RK4 step.
void approach(int z, inout vec3 X, inout float tz, inout vec3 P, inout float e) {
  float R = zoneRadius(z);
  vec3 k1x; vec3 k1p; float k1e; float k1t;
  vec3 k2x; vec3 k2p; float k2e; float k2t;
  vec3 k3x; vec3 k3p; float k3e; float k3t;
  vec3 k4x; vec3 k4p; float k4e; float k4t;
  for (int i = 0; i < 48; i++) {
    float r = length(X);
    if (r < 1.03 * R) break;
    zoneBodies(z, X, tz);
    rhs(X, P, e, k1x, k1p, k1e, k1t);
    if (dot(X, k1x) >= 0.0) break;
    float dext = min(length(X - gCx[3]), length(X - gCx[4]));
    float hStep = min(0.25 * min(r, dext), max(r - R, 0.03 * R));
    float h = hStep / e;
    vec3 Xs = X + 0.5 * h * k1x;
    zoneBodies(z, Xs, tz + 0.5 * h * k1t);
    rhs(Xs, P + 0.5 * h * k1p, e + 0.5 * h * k1e, k2x, k2p, k2e, k2t);
    Xs = X + 0.5 * h * k2x;
    zoneBodies(z, Xs, tz + 0.5 * h * k2t);
    rhs(Xs, P + 0.5 * h * k2p, e + 0.5 * h * k2e, k3x, k3p, k3e, k3t);
    Xs = X + h * k3x;
    zoneBodies(z, Xs, tz + h * k3t);
    rhs(Xs, P + h * k3p, e + h * k3e, k4x, k4p, k4e, k4t);
    float w6 = h / 6.0;
    vec3 Xn = X + w6 * (k1x + 2.0 * k2x + 2.0 * k3x + k4x);
    P += w6 * (k1p + 2.0 * k2p + 2.0 * k3p + k4p);
    e += w6 * (k1e + 2.0 * k2e + 2.0 * k3e + k4e);
    tz += w6 * (k1t + 2.0 * k2t + 2.0 * k3t + k4t);
    gBw += gBv * length(Xn - X);
    X = Xn;
    rSteps += 1.0;
  }
  if (gMono && z == 0) {
    // At the edge the suns take over from the point mass that stood in for them. The ray keeps
    // its direction there, not its covector: on the way in the two differ by the tilt of the
    // light cones, which is not the same for the suns as for their sum, and which builds up
    // together with the bending that their quadrupole adds (the suns move slowly).
    zoneBodies(z, X, tz);
    rhs(X, P, e, k1x, k1p, k1e, k1t);
    gMono = false;
    zoneBodies(z, X, tz);
    P = covFromDir(X, normalize(k1x), e);
  } else if (gMono) {
    // The pair instead swings round many times while the ray comes in. Through a field that
    // changes fast the covector's space part passes untouched, and the energy p_t rides up and
    // down with H S²: here the covector is kept, and the energy follows from the null condition.
    gMono = false;
    zoneBodies(z, X, tz);
    for (int it = 0; it < 3; it++) {
      vec3 q;
      float hs2;
      fieldSum(X, P, e, q, hs2);
      float f = dot(P, P) - e * e - 2.0 * hs2;
      e -= f / (-2.0 * e + 2.0 * (dot(q, P) - 2.0 * hs2) / e);
    }
  }
}

// Traces the ray seen in rest-frame direction nP. Returns the asymptotic direction for sky rays.
vec3 trace(vec3 nP) {
  rKind = 0;
  rRatio = 1.0;
  rStar = -1;
  rMu = 1.0;
  rSurf = vec3(0.0, 0.0, 1.0);
  rDiskR = 0.0;
  rDiskPhi = 0.0;
  rDiskT = 0.0;
  rSteps = 0.0;

  vec3 N;
  float s = aberration(nP, N);
  rS = s;
  gBw = 0.0;
  gBv = uBeam / s;
  gNear = false;
  gOver = false;
  gDeep = false;
  gMono = false;
  vec3 qx = uShift + uE * N;
  float eps0 = uAlpha + dot(uBT, N);
  vec3 pcov = uEbar * N;

  // start of the current leg: place, time, direction and the ray's covector there (p_t, p_i)
  vec3 x = vec3(0.0);
  vec3 d = normalize(qx);
  float eps = eps0;
  vec3 pL = pcov;
  float t = 0.0;
  int zPrev = -1;

  for (int leg = 0; leg < 4; leg++) {
    int z = -1;
    if (leg == 0 && uObsZone >= 0) {
      z = uObsZone;
    } else {
      // the first zone on the straight line ahead
      centres(x, t);
      float best = 1e30;
      for (int zz = 0; zz < 3; zz++) {
        if (zz == zPrev) continue;
        vec3 rel = gCen[zz] - x;
        float b = dot(rel, d);
        if (b <= 0.0) continue;
        vec3 cr = cross(rel, d);
        float h2 = dot(cr, cr);
        float R = zoneRadius(zz);
        if (h2 >= R * R) {
          // the suns can hide between grid nodes when their whole system is small on the screen
          float reach = STAR_REACH + gBw + gBv * b;
          if (zz == 0 && h2 < reach * reach) gNear = true;
          continue;
        }
        float lam = b - sqrt(R * R - h2);
        if (lam < best) {
          best = lam;
          z = zz;
        }
      }
      if (z < 0) {
        // to infinity: the energy there, and the direction once all bending is done
        vec3 aFd;
        float aEvc;
        farSum(x, d, eps, aFd, aEvc);
        rRatio = s * (eps + aEvc);
        return normalize(d + aFd);
      }
      // every system the bundle passes on the way to the zone is a thin lens (an upper bound:
      // as if it stood at the start of the leg)
      float lam = max(best, 0.0);
      for (int zz = 0; zz < 3; zz++) {
        if (zz == z || zz == zPrev) continue;
        vec3 rel = gCen[zz] - x;
        float lc = dot(rel, d);
        if (lc <= 0.0 || lc >= lam) continue;
        float R = zoneRadius(zz);
        gBv += 6.0 * uZMass[zz] / max(dot(rel, rel) - lc * lc, R * R) * (gBw + gBv * lc);
      }
    }
    // into the zone's frame: exact Lorentz transformation of the event and of the covector
    vec3 v = uZVel[z];
    float g = inversesqrt(1.0 - dot(v, v));
    float kb = g * g / (g + 1.0);
    vec3 dx = x - uZRel[z];
    float dt = t + uZDist[z];
    float vd = dot(v, dx);
    vec3 X = leg == 0 ? uZObs[z] : (dx + v * (kb * vd - g * dt)) * uZRot[z];
    float tz = g * (dt - vd);
    float e = g * (eps + dot(v, pL));
    vec3 P = (pL + v * (kb * dot(v, pL) + g * eps)) * uZRot[z];
    float Rz = zoneRadius(z);
    gMono = z < 2 && dot(X, X) > Rz * Rz;
    if (leg == 0) {
      // The observer's covector was made with the field as it is at the observer; in here the two
      // other systems are point masses (and this one too, while the ray is outside its zone).
      // The direction is taken over instead, and the covector made null in the field used here.
      vec3 qp = qx + v * (kb * dot(v, qx) + g / uAlpha);
      zoneBodies(z, X, tz);
      P = covFromDir(X, normalize(qp) * uZRot[z], e);
    }
    approach(z, X, tz, P, e);
    int status = integrateZone(z, X, tz, P, e, s);
    if (status != 0) return d;
    // back to the global frame: exact Lorentz transformation of event, direction and covector
    vec3 kx; vec3 kp; float ke; float kt;
    zoneBodies(z, X, tz);
    rhs(X, P, e, kx, kp, ke, kt);
    vec3 qxz = uZRot[z] * kx;
    vec3 Pg = uZRot[z] * P;
    vec3 Xg = uZRot[z] * X;
    x = uZRel[z] + Xg + v * (kb * dot(v, Xg) + g * tz);
    t = -uZDist[z] + g * (tz + dot(v, Xg));
    d = normalize(qxz + v * (kb * dot(v, qxz) + g * kt));
    eps = g * (e - dot(v, Pg));
    pL = Pg + v * (kb * dot(v, Pg) - g * e);
    zPrev = z;
  }
  rKind = 2;
  return d;
}

// ------------------------------------------------------------------------------------------
// Emission
// ------------------------------------------------------------------------------------------
// Linear-sRGB radiance of a blackbody, in units of the visible luminance of a 5800 K surface.
vec3 blackbody(float T) {
  float lt = (log(max(T, 1.0)) * 0.4342944819 - BB_LOG_MIN) / (BB_LOG_MAX - BB_LOG_MIN);
  if (lt <= 0.0) return vec3(0.0);
  vec4 c = texture2D(uBB, vec2(min(lt, 1.0), 0.5));
  float tail = lt > 1.0 ? T / pow(10.0, BB_LOG_MAX) : 1.0;   // Rayleigh–Jeans beyond the table
  return c.rgb * (exp(c.a) * tail);
}

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
float vnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), f.x), mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), f.x), mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z);
}
float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec3(11.7, 5.3, 23.1);
    a *= 0.5;
  }
  return v;
}

// Distant universe: point stars, the galactic band and the CMB. g = ν_obs/ν_emit, aPix = solid
// angle of this pixel's footprint ON THE SOURCE SKY (so lens magnification and the aberration
// "headlight" concentration change the brightness of unresolved stars exactly as they should).
// All of it is displayed with one common gain SKY_GAIN relative to the nearby suns (a dark-adapted
// eye); the relative changes (g⁴ boost, colour, beaming) are untouched.
const float STAR_G = 64.0;
const float SKY_LN_GAIN = 23.0;
const vec3 GAL_N = vec3(0.3482, 0.8356, -0.4250);
const vec3 GAL_C = vec3(-0.6621, 0.5441, 0.5153);

vec3 background(vec3 D, float g, float aPix) {
  vec3 col = vec3(0.0);
  float rhoMax = 0.22 / STAR_G;
  float rho = clamp(sqrt(2.5 * aPix / PI), 2.5e-5, rhoMax);
  float crowd = smoothstep(0.5, 2.0, sqrt(2.5 * aPix / PI) / rhoMax);
  // galactic band (unresolved stars: a diluted blackbody)
  float lat = dot(D, GAL_N);
  float lon = dot(D, GAL_C);
  float cloud = fbm(D * 7.0);
  float dust = smoothstep(0.35, 0.75, fbm(D * 13.0 + 4.1));
  float band = exp(-lat * lat / (0.018 + 0.02 * cloud)) * (0.55 + 0.9 * cloud) * (1.0 - 0.75 * dust * exp(-lat * lat / 0.004));
  band += 1.6 * exp(-(lat * lat * 3.0 + (1.0 - lon) * 2.2) / 0.05);
  col += blackbody(g * (4300.0 + 1800.0 * cloud)) * (band * 0.012);
  // mean light of the unresolved faint stars
  vec3 meanField = blackbody(g * 5200.0) * (0.004 * (1.0 + 6.0 * band));
  // resolved point stars
  vec3 stars = vec3(0.0);
  if (crowd < 0.999) {
    vec3 p = D * STAR_G;
    vec3 base = floor(p - 0.5);
    for (int k = 0; k < 8; k++) {
      vec3 cell = base + vec3(float(k & 1), float((k >> 1) & 1), float((k >> 2) & 1));
      vec3 h = hash33(cell);
      vec3 sp = cell + h;
      float sl = length(sp);
      if (abs(sl - STAR_G) > 0.25) continue;
      vec3 sd = sp / sl;
      vec3 dd = D - sd;
      float u2 = dot(dd, dd) / (rho * rho);
      if (u2 >= 1.0) continue;
      float h2 = hash13(cell + 17.3);
      float h3 = hash13(cell + 41.9);
      float T = h3 > 0.94 ? 11000.0 + 16000.0 * h2 : 2900.0 + 6500.0 * h2 * h2 + 1500.0 * h3;
      // flux spread over 3 decades; kernel 3(1-u²)²/(πρ²) integrates to one
      float flux = 6.0e-7 * pow(10.0, -3.0 * h3 * (1.0 - 0.35 * h2)) * (1.0 + 3.0 * band);
      float kern = 3.0 * (1.0 - u2) * (1.0 - u2) / (PI * rho * rho);
      stars += blackbody(g * T) * (flux * kern);
    }
  }
  col += mix(stars + meanField * 0.35, meanField, crowd);
  // cosmic microwave background: a perfect 2.725 K blackbody, shown with the same sky gain
  float Tc = 2.725 * g;
  if (Tc > 110.0) {
    float lt = (log(Tc) * 0.4342944819 - BB_LOG_MIN) / (BB_LOG_MAX - BB_LOG_MIN);
    vec4 c = texture2D(uBB, vec2(min(lt, 1.0), 0.5));
    col += c.rgb * exp(min(c.a + SKY_LN_GAIN, 9.0));
  }
  return col;
}

vec3 starSurface() {
  float T0 = rStar == 0 ? STAR_T0 : (rStar == 1 ? STAR_T1 : STAR_T2);
  // granulation: a few percent of temperature contrast
  float gran = fbm(rSurf * 9.0 + float(rStar) * 7.7);
  float spot = smoothstep(0.62, 0.74, fbm(rSurf * 3.1 + float(rStar) * 3.3));
  float T = T0 * (1.0 + 0.05 * (gran - 0.5) - 0.16 * spot);
  // limb darkening (linear law)
  float limb = 1.0 - 0.6 * (1.0 - rMu);
  return blackbody(T / rRatio) * limb;
}

vec3 diskSurface() {
  float u = log(rDiskR / KERR_ISCO) / log(DISK_OUT / KERR_ISCO);
  float Tp = texture2D(uDiskLut, vec2(clamp(u, 0.0, 1.0), 0.5)).r;
  float M = KERR_M;
  float Om = sqrt(M) / (pow(rDiskR, 1.5) + KERR_A * sqrt(M));
  // turbulent streaks advected with the orbital flow (two cross-faded layers so the shear never
  // winds the pattern up indefinitely)
  float tAbs = uKerrTau + rDiskT;
  float period = 90.0;
  float ph = tAbs / period;
  float f1 = fract(ph);
  float f2 = fract(ph + 0.5);
  float a1 = rDiskPhi - Om * (f1 - 0.5) * period;
  float a2 = rDiskPhi - Om * (f2 - 0.5) * period;
  float rl = log(rDiskR);
  float n1 = fbm(vec3(cos(a1) * 3.0, sin(a1) * 3.0, rl * 9.0) + floor(ph) * 3.7);
  float n2 = fbm(vec3(cos(a2) * 3.0, sin(a2) * 3.0, rl * 9.0) + floor(ph + 0.5) * 5.1 + 9.0);
  float n = mix(n1, n2, abs(2.0 * f1 - 1.0));
  float rings = 0.5 + 0.5 * sin(rl * 46.0 + 4.0 * n);
  float T = DISK_T_MAX * Tp * (0.86 + 0.22 * n + 0.05 * rings);
  float edge = smoothstep(0.0, 0.04, u) * (1.0 - smoothstep(0.93, 1.0, u));
  return blackbody(T / rRatio) * edge;
}

vec4 lagrange(float t) {
  float a = t + 1.0;
  float b = t - 1.0;
  float c = t - 2.0;
  return vec4(-t * b * c / 6.0, a * b * c * 0.5, -a * t * c * 0.5, a * t * b / 6.0);
}

// Value stored for a grid node (xyz, w):
//   w > 0            clean sky ray: xyz = asymptotic direction, w = ν ratio at infinity;
//   -50 < w <= -5    sky ray that went through the strong field of a hole (ratio = -w - 10);
//   -500 < w <= -50  sky ray whose bundle touched a star or the disk (ratio = -w - 100): a good
//                    sample of the lens map, but an image of that emitter lies next to it;
//   w <= -500        ray that ended on the disk together with its whole bundle (ratio = -w - 1000):
//                    xyz = position on the disk plane (x, y) and the zone time of the hit;
//   -2               ray that fell into a horizon;
//   -1               everything else (a star, the rim of the disk, a horizon next to an emitter).
//
// Interpolation of the parent grid at image position F. Returns
//   1  cubic (4-point Lagrange) sky: the sixteen surrounding rays are sky rays, no emitter can lie
//      inside the cell, and the lens map is smooth enough there for the interpolant to be good to a
//      fraction of a pixel;
//   4  the same for sixteen hits on the disk;
//   2  dark: the surrounding rays all fell into a horizon;
//   3  bilinear inside one cell of the finest grid whose four corners are sky rays (only where the
//      cubic was refused, i.e. next to shadow edges and in the photon-ring region);
//   5  the same for four hits on the disk;
//   0  none of these: the ray has to be traced.
int gWhy;   // why interpolation was refused (debug view): 1 neighbours, 2 direction not smooth, 3 frequency not smooth

// Texel of a grid node. The nodes are stored in blocks, one block in the corner of each 32x32
// screen tile: a tile-based GPU shades a tile on one core, so this spreads the rays that have to be
// traced over more cores than a dense grid would.
ivec2 gridTexel(ivec2 n) {
  return ((n >> uBlk) << 5) + (n & ((1 << uBlk) - 1));
}
bool skyCorner(float x) {
  return x > 0.0 || (x <= -5.0 && x > -50.0);
}
int fromParent(vec2 F, bool cellFallback, out vec3 D, out float w) {
  gWhy = 0;
  vec2 c = F / uParentK + uParentOff;
  vec2 fl = floor(c);
  vec2 t = c - fl;
  ivec2 i0 = ivec2(fl) - 1;
  vec4 sm[16];
  float raw[16];
  int nSky = 0;
  int nDisk = 0;
  int nDark = 0;
  float wmin = 1e30;
  for (int j = 0; j < 4; j++) {
    for (int i = 0; i < 4; i++) {
      vec4 v = texelFetch(uParent, gridTexel(i0 + ivec2(i, j)), 0);
      raw[4 * j + i] = v.w;
      if (v.w > 0.0) nSky++;
      else if (v.w == -2.0) nDark++;
      else if (v.w <= -500.0) {
        nDisk++;
        v.w = -v.w - 1000.0;
      } else if (v.w <= -50.0) {
        nSky++;
        v.w = -v.w - 100.0;
      }
      sm[4 * j + i] = v;
      wmin = min(wmin, v.w);
    }
  }
  D = vec3(0.0, 0.0, 1.0);
  w = 0.0;
  if (nDark == 16) return 2;
  float ra = raw[5];
  float rb = raw[6];
  float re = raw[9];
  float rf = raw[10];
  float lo = min(min(ra, rb), min(re, rf));
  float hi = max(max(ra, rb), max(re, rf));
  // the bundles of the four corner rays cover the cell: if none of them touched an emitter, there
  // is none inside (flagged rays further out are still good samples of the lens map)
  if (nDisk == 16 || (nSky == 16 && lo > 0.0)) {
    // the cubic's own error is bounded by the third differences; compare with the size of a cell
    float d3 = 0.0;
    float w3 = 0.0;
    for (int j = 0; j < 4; j++) {
      vec4 r = sm[4 * j + 3] - sm[4 * j] - 3.0 * (sm[4 * j + 2] - sm[4 * j + 1]);
      vec4 q = sm[12 + j] - sm[j] - 3.0 * (sm[8 + j] - sm[4 + j]);
      d3 = max(d3, max(dot(r.xyz, r.xyz), dot(q.xyz, q.xyz)));
      w3 = max(w3, max(abs(r.w), abs(q.w)));
    }
    vec3 ex = sm[6].xyz - sm[5].xyz;
    vec3 ey = sm[9].xyz - sm[5].xyz;
    float d1 = min(dot(ex, ex), dot(ey, ey));
    if (d3 > uSmooth * uSmooth * d1) gWhy = 2;
    // the disk seen nearly edge-on: a fraction of a pixel is a long way on the disk
    else if (nDisk == 16 && max(dot(ex, ex), dot(ey, ey)) > 0.0225 * dot(sm[5].xy, sm[5].xy)) gWhy = 2;
    else if (w3 > 0.03 * wmin) gWhy = 3;
    else {
      vec4 wx = lagrange(t.x);
      vec4 wy = lagrange(t.y);
      vec4 acc = vec4(0.0);
      for (int j = 0; j < 4; j++) {
        acc += wy[j] * (wx.x * sm[4 * j] + wx.y * sm[4 * j + 1] + wx.z * sm[4 * j + 2] + wx.w * sm[4 * j + 3]);
      }
      w = acc.w;
      if (nDisk == 16) {
        D = acc.xyz;
        return 4;
      }
      D = normalize(acc.xyz);
      return 1;
    }
  } else {
    gWhy = 1;
  }
  if (!cellFallback) return 0;
  if (hi == -2.0 && lo == -2.0) return 2;
  vec4 a = sm[5];
  vec4 b = sm[6];
  vec4 e = sm[9];
  vec4 f = sm[10];
  if (hi <= -500.0) {
    vec2 d1v = a.xy - f.xy;
    vec2 d2v = b.xy - e.xy;
    if (max(dot(d1v, d1v), dot(d2v, d2v)) > 0.045 * dot(a.xy, a.xy)) return 0;
    vec4 m = mix(mix(a, b, t.x), mix(e, f, t.x), t.y);
    D = m.xyz;
    w = m.w;
    return 5;
  }
  if (!(skyCorner(ra) && skyCorner(rb) && skyCorner(re) && skyCorner(rf))) return 0;
  a.w = ra > 0.0 ? ra : -ra - 10.0;
  b.w = rb > 0.0 ? rb : -rb - 10.0;
  e.w = re > 0.0 ? re : -re - 10.0;
  f.w = rf > 0.0 ? rf : -rf - 10.0;
  // the four rays must still be recognisably neighbours on the sky
  vec3 d1v = a.xyz - f.xyz;
  vec3 d2v = b.xyz - e.xyz;
  if (max(dot(d1v, d1v), dot(d2v, d2v)) > 0.6) return 0;
  vec4 m = mix(mix(a, b, t.x), mix(e, f, t.x), t.y);
  D = normalize(m.xyz);
  w = m.w;
  return 3;
}

// The image is built from a hierarchy of ray grids. Level 0 traces one geodesic per 8x8 pixels,
// level 1 one per 2x2, level 2 is the image. A node of a finer level is interpolated from the
// coarser grid wherever the map "direction seen -> direction on the sky" (or "-> point of the
// disk") is smooth there, and is traced exactly everywhere else: around the black-hole shadows and
// photon rings, on stars and the rim of the disk, and wherever the bundle of a coarser node came
// close to one of those. Level 3 traces every pixel.
void main() {
  vec2 node = gl_FragCoord.xy;
  if (uLevel < 2) {
    ivec2 px = ivec2(gl_FragCoord.xy);
    node = vec2(((px >> 5) << uBlk) + (px & 31)) + 0.5;
  }
  vec2 F = (node - uGridOff) * uGridK;
  vec2 sc = (F / uFineSize * 2.0 - 1.0) * uTan;
  vec3 nP = normalize(uCam * vec3(sc, 1.0));
  vec3 D = vec3(0.0, 0.0, 1.0);
  float wq = 0.0;
  int how = 0;
  rSteps = 0.0;
  rKind = 0;
  gWhy = 0;
  // A level is drawn in two passes: the first interpolates what it can and leaves the depth buffer
  // untouched everywhere else, the second traces exactly those fragments (the depth test removes
  // the others before they are shaded, so that the GPU's shading batches hold traced rays only).
  // The second pass uses a variant of this program without "discard" (TRACE_ONLY), because a
  // program that may discard is never depth-tested early.
#ifndef TRACE_ONLY
  if (uLevel == 1 || uLevel == 2) {
    how = fromParent(F, uLevel == 2, D, wq);
    if (uPass == 1 && how == 0) discard;
  }
#endif
  if (uLevel < 2) {
    if (how == 2) {
      gl_FragColor = vec4(0.0, 0.0, 1.0, -2.0);
      return;
    }
    if (how == 4) {
      wq = -(1000.0 + wq);
    } else if (how == 0) {
      D = trace(nP);
      float q = clamp(rRatio / rS, 1e-6, 30.0);
      bool near = gNear || (gOver && rKind != 3);
      wq = -1.0;
      if (rKind == 0) {
        if (!near) wq = gDeep ? -(10.0 + q) : q;
        else if (!gDeep) wq = -(100.0 + q);
      } else if (rKind == 2) {
        if (!near) wq = -2.0;
      } else if (rKind == 3 && !gNear) {
        D = vec3(rDiskXY, rDiskT);
        wq = -(1000.0 + q);
      }
    }
    gl_FragColor = uDebug == 2 ? vec4(float(how), float(gWhy), wq, rSteps) : vec4(D, wq);
    return;
  }
  if (how == 2) {
    gl_FragColor = uDebug == 3 ? vec4(0.0, 0.0, 0.25, 1.0) : vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  if (how == 1 || how == 3) {
    vec3 N;
    rKind = 0;
    rRatio = wq * aberration(nP, N);
  } else if (how == 4 || how == 5) {
    vec3 N;
    rKind = 3;
    rStar = -1;
    rRatio = wq * aberration(nP, N);
    rDiskR = sqrt(max(dot(D.xy, D.xy) - KERR_A * KERR_A, 0.0));
    rDiskPhi = atan(D.y, D.x);
    rDiskT = D.z;
  } else {
    D = trace(nP);
  }
  if (uDebug == 1) {
    gl_FragColor = vec4(D, rRatio);
    return;
  }
  if (uDebug == 2) {
    gl_FragColor = vec4(float(rKind), float(rStar), rDiskR, rSteps);
    return;
  }
  // footprint of the pixel on the source sky (garbage across discontinuities: clamped below)
  vec3 dDx = dFdx(D);
  vec3 dDy = dFdy(D);
  float aPix = min(length(cross(dDx, dDy)), 1e-2);
  vec3 col = vec3(0.0);
  if (rKind == 0) col = background(D, 1.0 / rRatio, aPix);
  else if (rKind == 1) col = starSurface();
  else if (rKind == 3) col = diskSurface();
  col *= uExposure;
  // soft shoulder so that extreme blueshifts stay finite for the bloom pass
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col *= 1.0 / (1.0 + lum / 60.0);
  // a ray that grazes a horizon can end in NaN / inf: draw it black instead of poisoning the bloom
  if (!(lum >= 0.0 && lum < 1.0e30)) col = vec3(0.0);
  col = clamp(col, 0.0, 400.0);
  if (uDebug == 3 && how == 0) col = col * 0.5 + (gWhy == 1 ? vec3(0.35, 0.0, 0.0) : (gWhy == 2 ? vec3(0.3, 0.3, 0.0) : vec3(0.3, 0.0, 0.3)));
  if (uDebug == 3 && (how == 3 || how == 5)) col = col * 0.5 + vec3(0.0, 0.25, 0.0);
  gl_FragColor = vec4(col, 1.0);
}
`,go=[8,2],_a=[2,1],Ou=[6,3],u1=.2,Bu=4,_s=32,zn=o=>Array.from({length:o},()=>new E);function $r(o,e){o.set(e[0],e[1],e[2],e[3],e[4],e[5],e[6],e[7],e[8])}const d1=[[[0,0,-1],[0,-1,0],[1,0,0]],[[0,0,1],[0,-1,0],[-1,0,0]],[[1,0,0],[0,0,1],[0,1,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[1,0,0],[0,-1,0],[0,0,1]],[[-1,0,0],[0,-1,0],[0,0,-1]]];class Xa{material;traceMaterial;target;mouthCube;scale=.5;scene=new ja;camera=new js(-1,1,1,-1,0,1);quad;u;nextFace=0;debugTarget=null;viewGrids=null;cubeGrids=null;brute=!1;debugView=0;debugLevel=2;maxLevel=2;block=Bu;twoPass=!0;timerExt;timerQuery=null;timerScale=0;gpuMs=0;gpuMsScale=0;gpuSamples=0;constructor(e,t=256){const n=h1(512),i=new Uint16Array(n.length);for(let c=0;c<n.length;c++)i[c]=_r.toHalfFloat(Math.max(-6e4,Math.min(6e4,n[c])));const s=new zs(i,512,1,Pt,rn);s.minFilter=Mt,s.magFilter=Mt,s.wrapS=wn,s.needsUpdate=!0;const a=n1(Rs,Lc,256),r=new Uint16Array(256*4);for(let c=0;c<256;c++)r[4*c]=_r.toHalfFloat(a.table[c]),r[4*c+3]=_r.toHalfFloat(1);const l=new zs(r,256,1,Pt,rn);l.minFilter=Mt,l.magFilter=Mt,l.wrapS=wn,l.needsUpdate=!0,this.u={uCam:{value:new He},uTan:{value:new Le(1,1)},uU:{value:new E},uGamma:{value:1},uOmb:{value:1},uAlpha:{value:1},uShift:{value:new E},uE:{value:new He},uEbar:{value:new He},uBT:{value:new E},uObsZone:{value:-1},uZRel:{value:zn(3)},uZVel:{value:zn(3)},uZObs:{value:zn(3)},uZDist:{value:[0,0,0]},uZRate:{value:[1,1,1]},uZMass:{value:[0,0,0]},uZRot:{value:[new He,new He,new He]},uSP:{value:zn(3)},uSV:{value:zn(3)},uSA:{value:zn(3)},uSJ:{value:zn(3)},uSS:{value:zn(3)},uBinTau:{value:0},uXP:{value:zn(6)},uXV:{value:zn(6)},uXM:{value:[0,0,0,0,0,0]},uKerrTau:{value:0},uBB:{value:s},uDiskLut:{value:l},uExposure:{value:4},uMaxSteps:{value:260},uEtaNear:{value:.08},uEtaFar:{value:.25},uDebug:{value:0},uLevel:{value:3},uParent:{value:null},uParentOff:{value:new Le},uParentK:{value:1},uGridOff:{value:new Le},uGridK:{value:1},uFineSize:{value:new Le(1,1)},uBeam:{value:0},uSmooth:{value:1},uBlk:{value:Bu},uPass:{value:0},uZ:{value:0}};for(let c=0;c<3;c++)$r(this.u.uZRot.value[c],e.zoneRot[c]);this.material=new ht({uniforms:this.u,defines:Fu(e.binary),vertexShader:Uu,fragmentShader:zu,depthTest:!1,depthWrite:!1}),this.traceMaterial=new ht({uniforms:this.u,defines:{...Fu(e.binary),TRACE_ONLY:""},vertexShader:Uu,fragmentShader:zu,depthTest:!0,depthWrite:!1}),this.quad=new We(new En(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.target=new cn(64,64,{type:rn,format:Pt,minFilter:Mt,magFilter:Mt,depthBuffer:!0}),this.mouthCube=new mc(t,{type:rn,format:Pt,minFilter:Mt,magFilter:Mt,generateMipmaps:!1,depthBuffer:!0})}setQuality(e,t,n){this.u.uMaxSteps.value=e,this.u.uEtaNear.value=t,this.u.uEtaFar.value=n}set exposure(e){this.u.uExposure.value=e}get exposure(){return this.u.uExposure.value}setObserver(e){const t=this.u;t.uU.value.set(e.U[0],e.U[1],e.U[2]),t.uGamma.value=e.gamma,t.uOmb.value=e.oneMinusBeta,t.uAlpha.value=e.alpha,t.uShift.value.set(e.shiftDir[0],e.shiftDir[1],e.shiftDir[2]),$r(t.uE.value,e.E),$r(t.uEbar.value,e.Ebar),t.uBT.value.set(e.bTriad[0],e.bTriad[1],e.bTriad[2]),t.uObsZone.value=e.obsZone;for(let n=0;n<3;n++){const i=e.zones[n];t.uZRel.value[n].set(i.rel[0],i.rel[1],i.rel[2]),t.uZVel.value[n].set(i.vel[0],i.vel[1],i.vel[2]),t.uZObs.value[n].set(i.obsPos[0],i.obsPos[1],i.obsPos[2]),t.uZDist.value[n]=i.dist,t.uZRate.value[n]=i.rate,t.uZMass.value[n]=i.mass,t.uSP.value[n].set(e.starPos[n][0],e.starPos[n][1],e.starPos[n][2]),t.uSV.value[n].set(e.starVel[n][0],e.starVel[n][1],e.starVel[n][2]),t.uSA.value[n].set(e.starAcc[n][0],e.starAcc[n][1],e.starAcc[n][2]),t.uSJ.value[n].set(e.starJerk[n][0],e.starJerk[n][1],e.starJerk[n][2]),t.uSS.value[n].set(e.starSnap[n][0],e.starSnap[n][1],e.starSnap[n][2])}for(let n=0;n<6;n++)t.uXP.value[n].set(e.extPos[n][0],e.extPos[n][1],e.extPos[n][2]),t.uXV.value[n].set(e.extVel[n][0],e.extVel[n][1],e.extVel[n][2]),t.uXM.value[n]=e.extMass[n];t.uBinTau.value=e.binTauRem,t.uKerrTau.value=e.zones[ii].tau%9e3}resize(e,t){const n=Math.max(16,Math.round(e*this.scale)),i=Math.max(16,Math.round(t*this.scale));(this.target.width!==n||this.target.height!==i)&&this.target.setSize(n,i)}static makeGrid(){return new cn(8,8,{type:mn,format:Pt,minFilter:Wt,magFilter:Wt,depthBuffer:!0})}makeBlocks(){const e=new We(new St,this.material);return e.frustumCulled=!1,e.userData.key="",e}sizeGrids(e,t,n){const i=e??{l0:Xa.makeGrid(),l1:Xa.makeGrid(),m0:this.makeBlocks(),m1:this.makeBlocks()},s=1<<this.block,a=(r,l,c)=>{const h=Math.ceil(t/go[c])+Ou[c],u=Math.ceil(n/go[c])+Ou[c],d=`${h}x${u}/${s}`;if(l.userData.key===d)return;l.userData.key=d;const f=Math.ceil(h/s),p=Math.ceil(u/s),v=f*_s,m=p*_s;r.setSize(v,m);const g=new Float32Array(f*p*18);let _=0;for(let M=0;M<p;M++)for(let x=0;x<f;x++){const S=2*x*_s/v-1,w=2*(x*_s+Math.min(s,h-x*s))/v-1,T=2*M*_s/m-1,A=2*(M*_s+Math.min(s,u-M*s))/m-1;g.set([S,T,0,w,T,0,w,A,0,S,T,0,w,A,0,S,A,0],_),_+=18}l.geometry.dispose(),l.geometry=new St,l.geometry.setAttribute("position",new Nt(g,3))};return a(i.l0,i.m0,0),a(i.l1,i.m1,1),i}renderImage(e,t,n,i,s,a){const r=this.u;if(r.uFineSize.value.set(n,i),r.uDebug.value=0,t&&!this.brute&&e.extensions.has("EXT_color_buffer_float")){const l=2*r.uTan.value.y/i,c=[t.l0,t.l1],h=[t.m0,t.m1];r.uBlk.value=this.block;for(let u=0;u<2;u++){const d=go[u];if(r.uLevel.value=u,r.uGridK.value=d,r.uGridOff.value.set(.5+_a[u],.5+_a[u]),r.uBeam.value=.75*d*l,this.setParent(u-1,c),r.uDebug.value=u===this.debugLevel?this.debugView:0,e.setRenderTarget(c[u]),this.draw(e,h[u],!1),u>=this.maxLevel)break}if(r.uDebug.value=0,r.uParent.value=null,this.maxLevel<2)return;r.uLevel.value=2,this.setParent(1,c)}else r.uLevel.value=3,r.uParent.value=null;r.uGridK.value=1,r.uGridOff.value.set(0,0),r.uBeam.value=0,this.debugLevel===2&&(r.uDebug.value=this.debugView),e.setRenderTarget(s,a),this.draw(e,this.quad,r.uLevel.value===2),r.uParent.value=null}draw(e,t,n){const i=this.u,s=this.material;if(t.material=s,!n||!this.twoPass){i.uPass.value=0,i.uZ.value=0,s.depthTest=!1,s.depthWrite=!1,e.render(t,this.camera);return}const a=e.autoClear;i.uPass.value=1,i.uZ.value=0,s.depthTest=!0,s.depthWrite=!0,e.autoClear=!0,e.render(t,this.camera),t.material=this.traceMaterial,i.uPass.value=0,i.uZ.value=.5,e.autoClear=!1,e.render(t,this.camera),e.autoClear=a,t.material=s,i.uZ.value=0,s.depthTest=!1,s.depthWrite=!1}setParent(e,t){const n=this.u;if(e<0){n.uParent.value=null;return}n.uParent.value=t[e].texture,n.uParentK.value=go[e],n.uParentOff.value.set(_a[e],_a[e]),n.uSmooth.value=Math.min(1,u1/(.047*go[e]))}timeView(e){this.timerExt===void 0&&(this.timerExt=e.getExtension("EXT_disjoint_timer_query_webgl2")??null);const t=this.timerExt;if(!t)return!1;if(this.timerQuery){if(!e.getQueryParameter(this.timerQuery,e.QUERY_RESULT_AVAILABLE))return!1;const n=e.getQueryParameter(this.timerQuery,e.QUERY_RESULT);!e.getParameter(t.GPU_DISJOINT_EXT)&&n>0&&(this.gpuMs=n*1e-6,this.gpuMsScale=this.timerScale,this.gpuSamples++),e.deleteQuery(this.timerQuery),this.timerQuery=null}return this.timerQuery=e.createQuery(),this.timerQuery?(this.timerScale=this.scale,e.beginQuery(t.TIME_ELAPSED_EXT,this.timerQuery),!0):!1}renderView(e,t){const n=t.matrixWorld.elements;this.u.uCam.value.set(n[0],n[4],-n[8],n[1],n[5],-n[9],n[2],n[6],-n[10]);const i=Math.tan(Ie.degToRad(t.fov)*.5);this.u.uTan.value.set(i*t.aspect,i);const s=e.getRenderTarget(),a=e.getContext(),r=this.timeView(a);this.viewGrids=this.sizeGrids(this.viewGrids,this.target.width,this.target.height),this.renderImage(e,this.viewGrids,this.target.width,this.target.height,this.target),r&&a.endQuery(this.timerExt.TIME_ELAPSED_EXT),e.setRenderTarget(s)}renderMouthFaces(e,t){const n=e.getRenderTarget(),i=this.mouthCube.width;this.u.uTan.value.set(1,1),this.cubeGrids=this.sizeGrids(this.cubeGrids,i,i);for(let s=0;s<t;s++){const[a,r,l]=d1[this.nextFace];this.u.uCam.value.set(a[0],r[0],l[0],a[1],r[1],l[1],a[2],r[2],l[2]),this.renderImage(e,this.cubeGrids,i,i,this.mouthCube,this.nextFace),this.nextFace=(this.nextFace+1)%6}e.setRenderTarget(n)}debugTrace(e,t){this.debugTarget||(this.debugTarget=new cn(1,1,{type:mn,format:Pt,depthBuffer:!1}));const n=e.getRenderTarget(),i=[],s=new Float32Array(4);this.u.uTan.value.set(1e-6,1e-6),this.u.uLevel.value=3,this.u.uParent.value=null,this.u.uGridK.value=1,this.u.uGridOff.value.set(0,0),this.u.uFineSize.value.set(1,1),this.u.uBeam.value=0;for(const a of t){const r=new E(a[0],a[1],a[2]).normalize(),l=Math.abs(r.y)<.9?new E(0,1,0):new E(1,0,0),c=new E().crossVectors(r,l).normalize(),h=new E().crossVectors(c,r);this.u.uCam.value.set(c.x,h.x,r.x,c.y,h.y,r.y,c.z,h.z,r.z);const u=[];for(const d of[1,2])this.u.uDebug.value=d,e.setRenderTarget(this.debugTarget),e.render(this.scene,this.camera),e.readRenderTargetPixels(this.debugTarget,0,0,1,1,s),u.push(s[0],s[1],s[2],s[3]);i.push(u)}return this.u.uDebug.value=0,e.setRenderTarget(n),i}}const fn=Zd,bs=15/fn,ic=1.5,Ma=Math.log(ic/bs),tf=2e3,Do=["Wormhole mouth","Triple star","Binary black hole","Kerr black hole"],Hu=[40/fn,14,9,170],Gu=400,Zr=(o,e)=>{o.set(e[0],e[1],e[2],e[3],e[4],e[5],e[6],e[7],e[8])};function _i(o,e,t){const n=Ye(o),i=Ne(o,-1/n),s=Dt(o,e),a=Se(s,i),r=a+n,l=tt(s,i,-a),c=Se(l,l);if(c<1e-12)return[0,0,0];const h=Math.sqrt(c+a*a),u=Math.sqrt(c+r*r),d=1/h-1/u-a/c*(r/u-a/h);let f=Ne(l,2*t/n*d+t*((1/u-1/h)/n+r/(u*u*u)));const p=Ye(f);return p>.3&&(f=Ne(f,.3/p)),f}class f1{uni;sky;scene=new ja;camera=new Kt(60,1,.05,400);yukiAnchor=new Et;particle=new Float64Array(8);telemetry;markers=Do.map(e=>({name:e,x:0,y:0,behind:!1,dist:0,selected:!1}));keyLightDir=new E(0,1,0);target=0;autopilot=!1;firstPerson=!1;camDistance=7.4;active=!1;mouthDtau=0;viewBlend=1;wh;cAxis;viewQuat=new pn;bodyQuat=new pn;lights=[];mouthPass;obs=Jl();mouthObs=Jl();bs=Kl();kin=null;drive=0;apRamp=0;pendingMouth=0;mouthCubeReady=!1;userBlend=1;tauYuki=0;thrustLevel=0;xiM=[0,0,1e9];prevXiM=[0,0,1e9];wM=[0,0,0];hitXi=null;lam=[1,0,0,0,1,0,0,0,1];qualityTimer=0;slowTime=0;fastTime=0;sinceDrop=100;skySlow=!1;budgetTrim=1;seenSamples=0;sinceSample=0;sinceSwitch=100;tooHeavy=0;lightAgain=0;warmUp=3;linkAge=0;linkTurn=0;msHistory=[];calib=null;costPower=1;sinceDown=100;constructor(e,t){this.wh=e,this.cAxis=at(t),this.uni=new Du,this.uni.orientMouth(this.cAxis),Zr(e.uA.value,this.uni.mouthA),this.sky=new Xa(this.uni,384),e.uSkyCube.value=this.sky.mouthCube.texture;const n=new We(new En(2,2),new ht({uniforms:{uSky:{value:this.sky.target.texture}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,fragmentShader:`
          uniform sampler2D uSky;
          varying vec2 vUv;
          void main() {
            gl_FragColor = vec4(texture2D(uSky, vUv).rgb, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,depthTest:!1,depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=-10,this.scene.add(n),this.mouthPass=new We(new En(2,2),Pc(2,e)),this.mouthPass.frustumCulled=!1,this.mouthPass.renderOrder=-5,this.scene.add(this.mouthPass);for(let i=0;i<4;i++){const s=new wc(16777215,0);this.scene.add(s),this.scene.add(s.target),this.lights.push(s)}this.scene.add(new hm(10204390,.42)),this.scene.add(this.yukiAnchor),this.scene.add(this.camera),this.telemetry={gamma:1,beta:0,oneMinusBeta:1,gammaStatic:1,ut:1,staticRate:1,accel:0,drive:0,tauYuki:0,tauMouth:0,tChart:0,zone:"",target:0,targetDist:0,targetSpeed:0,autopilot:!1,radioDoppler:1,mergerTau:0,remnant:!1,remnantSpin:0,fGw:0,strain:0,mouthDist:0,mouthSpeed:0,thrust:0,firstPerson:!1,skyScale:.5}}tickMouth(e,t){if(this.active&&(this.pendingMouth+=e,!(!t&&this.pendingMouth<.25)))for(;this.pendingMouth>1e-9;){const n=Math.min(this.pendingMouth,1);this.uni.advanceMouthProper(n),this.pendingMouth-=n}}renderMouthSky(e,t){this.sky.setObserver(this.uni.observe(this.uni.mouth,this.mouthObs)),this.sky.renderMouthFaces(e,this.mouthCubeReady?t:6),this.mouthCubeReady=!0}computeLambda(e){const t=this.uni.mouthFrame(),n=Ss(e.tet,e.gamma,e.U),i=e.tet.g,s=this.wh,a=this.lam;for(let c=0;c<3;c++)for(let h=0;h<3;h++)a[3*c+h]=yt(i,t.e[c],n.e[h]);Zr(s.uLam.value,a),s.uLamT.value.set(yt(i,t.e[0],n.u),yt(i,t.e[1],n.u),yt(i,t.e[2],n.u)),s.uLamS.value.set(-yt(i,t.u,n.e[0]),-yt(i,t.u,n.e[1]),-yt(i,t.u,n.e[2])),s.uLamTT.value=-yt(i,t.u,n.u);const r=this.particle,l=this.uni.mouth;return{mf:t,d:[r[0]-l[0],r[1]-l[1],r[2]-l[2],r[3]-l[3]]}}enterFromMouth(e,t,n){const i=this.uni;this.warmUp=3,i.resetLinks(),this.tickMouth(0,!0),i.fromMouthFrame(this.particle,Ne(e,1/fn),Ne(t,1/fn)),this.kin=i.kinematics(this.particle),this.computeLambda(this.kin);const s=this.lam,a=h=>new E(s[0]*h[0]+s[3]*h[1]+s[6]*h[2],s[1]*h[0]+s[4]*h[1]+s[7]*h[2],s[2]*h[0]+s[5]*h[1]+s[8]*h[2]),r=a(n[2]).normalize(),l=a(n[1]);l.addScaledVector(r,-l.dot(r)).normalize();const c=new E().crossVectors(r,l);this.viewQuat.setFromRotationMatrix(new Ze().makeBasis(c,l,r.clone().negate())),this.bodyQuat.copy(this.viewQuat).multiply(new pn().setFromAxisAngle(new E(0,1,0),Math.PI)),this.xiM=[e[0],e[1],e[2]],this.prevXiM=[e[0],e[1],e[2]],this.hitXi=null,this.autopilot=!1,this.drive=0,this.thrustLevel=0,this.refresh(0)}handover(){const e=this.lam,t=h=>[e[0]*h.x+e[1]*h.y+e[2]*h.z,e[3]*h.x+e[4]*h.y+e[5]*h.z,e[6]*h.x+e[7]*h.y+e[8]*h.z],n=at(t(new E(0,0,-1).applyQuaternion(this.viewQuat)));let i=t(new E(0,1,0).applyQuaternion(this.viewQuat));i=at(tt(i,n,-Se(i,n)));const s=[n[1]*i[2]-n[2]*i[1],n[2]*i[0]-n[0]*i[2],n[0]*i[1]-n[1]*i[0]];let a=this.hitXi??this.xiM;const r=Ye(a);r<gn+.02&&(a=Ne(a,(gn+.02)/Math.max(r,1e-6)));let l=Ne(this.wM,1);const c=Ye(l);return c>Gu&&(l=Ne(l,Gu/c)),{xi:a,vel:l,basis:[s,i,n]}}respawn(){const e=at(It(this.uni.mouthA,this.cAxis));let t=[0,1,0];t=at(tt(t,e,-Se(t,e)),[1,0,0]);const n=[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];this.enterFromMouth(Ne(e,55),[0,0,0],[n,t,e])}resetEpoch(){this.uni=new Du,this.uni.orientMouth(this.cAxis),Zr(this.wh.uA.value,this.uni.mouthA),this.pendingMouth=0,this.mouthCubeReady=!1,this.respawn()}targetState(e,t){if(e===0){const i=this.uni.mouth;return{x:[i[1],i[2],i[3]],v:this.uni.coordVelocity(i)}}const n=this.uni.zoneCentre(e-1,t);return{x:n.x,v:n.v}}frameVelocity(e,t){const n=Ne(It(e.tet.Ebar,Ft(t,e.tet.betaUp)),1/e.tet.alpha),i=Ye(n);return i<.999?n:Ne(n,.999/i)}steer(e,t,n,i){const s=Math.sqrt(1+Se(n,n)),a=$l(Ne(t,-1),s,n).x,r=Dt(a,e.U),l=Ye(e.U);let c=r;if(l>1e-12){const u=Ne(e.U,1/l);c=tt(r,u,-Se(u,r)*(1-1/e.gamma))}c=Ne(c,1/.12);const h=Ye(c);if(h<=i)return c;if(l>1e-12){const u=Ne(e.U,1/l),d=Se(c,u);if(d<0){const f=Math.max(d,-i),p=tt(c,u,-d),v=Ye(p),m=Math.sqrt(Math.max(i*i-f*f,0));return Ft(Ne(u,f),v>m?Ne(p,m/v):p)}}return Ne(c,i/h)}update(e,t){const n=this.uni,i=this.particle,s=this.kin??n.kinematics(i);let a="none";const r=this.viewQuat,l=new pn;t.lookX!==0&&r.multiply(l.setFromAxisAngle(new E(0,1,0),-t.lookX)),t.lookY!==0&&r.multiply(l.setFromAxisAngle(new E(1,0,0),-t.lookY)),t.roll!==0&&r.multiply(l.setFromAxisAngle(new E(0,0,1),-t.roll*1.3*e)),r.normalize();const c=t.move,h=Math.hypot(c[0],c[1],c[2]),u=h>.01||t.boost;this.autopilot&&(u||t.brake)&&(this.autopilot=!1);const d=this.targetState(this.target,i[0]),f=this.frameVelocity(s,d.v);let p=[0,0,0];if(this.autopilot||t.brake){let _=[0,0,0];if(this.apRamp=Math.min(1,this.apRamp+e/.8),this.autopilot){const w=Dt(d.x,[i[1],i[2],i[3]]),T=Cc(f,w),A=Ye(T),b=A-Hu[this.target],y=.45*ic,C=Math.abs(b),I=1+y*C,L=Math.min(Math.sqrt(I*I-1),C/.5);_=Ne(T,Math.sign(b)*L/Math.max(A,1e-9));const O=Ru(Ne(s.U,1/s.gamma),f),z=this.target===0?5/fn:.02*Hu[this.target];Math.abs(b)<z&&Ye(O)<(this.target===0?2/fn:2e-4)&&(this.autopilot=!1,a="arrived")}const M=bs*Math.exp(Ma*this.drive),x=this.steer(s,f,_,ic*this.apRamp),S=Ye(x);if(S>M)this.drive=Math.min(1,this.drive+e/1.1),p=Ne(x,M/S);else{p=x;const w=S>bs?Math.log(S/bs)/Ma:0;this.drive=Math.max(w,this.drive-e/.5)}}else if(this.apRamp=0,t.boost?this.drive=Math.min(1,this.drive+e/2.6):this.drive=Math.max(0,this.drive-e/.3),u){const _=h>.01?new E(c[0],c[1],-c[2]).normalize():new E(0,0,-1);_.applyQuaternion(r);const M=bs*Math.exp(Ma*this.drive);p=[_.x*M,_.y*M,_.z*M]}if(s.gamma>tf){const _=at(s.U),M=Se(_,p);M>0&&(p=tt(p,_,-M))}const v=Ye(p),m=v>1e-14?.22+.78*Ie.clamp(Math.log(v/bs)/Ma,0,1):0;this.thrustLevel+=(m-this.thrustLevel)*(1-Math.exp(-12*e)),this.telemetry.accel=v;const g=n.stepParticle(i,e,v>1e-14?p:null);return g!=="none"?g==="star"?"captured-star":"captured-horizon":(this.mouthDtau=n.advanceMouthTo(i[0]),this.tauYuki+=e,this.kin=n.kinematics(i),this.refresh(e),this.hitXi?"enter-mouth":a)}refresh(e){const t=this.uni,n=this.particle,i=this.kin,s=[n[1],n[2],n[3]],a=this.telemetry,r=t.observe(n,this.obs,i),{mf:l,d:c}=this.computeLambda(i),h=i.tet.g,u=this.wh,d=u.uLamTT.value;this.wM=[u.uLamT.value.x/d*fn,u.uLamT.value.y/d*fn,u.uLamT.value.z/d*fn];const f=-yt(h,c,l.u),p=[yt(h,c,l.e[0])*fn,yt(h,c,l.e[1])*fn,yt(h,c,l.e[2])*fn];this.prevXiM=this.xiM,this.xiM=[p[0]-this.wM[0]*f,p[1]-this.wM[1]*f,p[2]-this.wM[2]*f];const v=Ye(this.xiM);if(this.hitXi=null,e>0&&v<1e5){const Y=Dt(this.xiM,this.prevXiM),ie=Se(Y,Y),de=ie>1e-12?Ie.clamp(-Se(this.prevXiM,Y)/ie,0,1):1,Me=tt(this.prevXiM,Y,de);if(Ye(Me)<gn+.35){const Ge=gn+.35,Ae=Se(this.prevXiM,Y),Xe=Se(this.prevXiM,this.prevXiM)-Ge*Ge;let U=0;Xe>0&&ie>1e-12&&(U=Ie.clamp((-Ae-Math.sqrt(Math.max(Ae*Ae-ie*Xe,0)))/ie,0,1)),this.hitXi=tt(this.prevXiM,Y,U)}}const m=Ie.smoothstep(v,9,24),g=this.firstPerson?0:1;this.userBlend+=(g-this.userBlend)*(1-Math.exp(-7*e)),e===0&&(this.userBlend=g),this.viewBlend=Math.min(this.userBlend,m);const _=this.viewBlend;this.camera.quaternion.copy(this.viewQuat),this.camera.position.set(0,.17*this.camDistance*_+.12*(1-_),this.camDistance*_).applyQuaternion(this.viewQuat),this.camera.updateMatrixWorld();const M=this.viewQuat.clone().multiply(new pn().setFromAxisAngle(new E(0,1,0),Math.PI));this.bodyQuat.slerp(M,1-Math.exp(-3.2*e)),this.yukiAnchor.quaternion.copy(this.bodyQuat);const x=this.camera.position,S=this.lam;u.uMouthPos.value.set(p[0]+S[0]*x.x+S[1]*x.y+S[2]*x.z,p[1]+S[3]*x.x+S[4]*x.y+S[5]*x.z,p[2]+S[6]*x.x+S[7]*x.y+S[8]*x.z),this.mouthPass.visible=v<4e4;const w=this.camera.matrixWorld.elements;u.uBasis.value.set(w[0],w[4],-w[8],w[1],w[5],-w[9],w[2],w[6],-w[10]);const T=Math.tan(Ie.degToRad(this.camera.fov)*.5);u.uTan.value.set(T*this.camera.aspect,T),this.linkAge++;const A=i.gamma>3,b=Y=>t.zoneLinkSteps(Y)<=12||A&&Y===Mi;let y=null;v>=2&&(y=t.mouthLight(n,i,A||t.linkSteps<=12||this.linkAge%4===0?2:0));let C=-1;for(let Y=1;Y<=3&&C<0&&this.linkAge%2===1;Y++){const ie=(this.linkTurn+Y)%3;b(ie)||(C=ie)}C>=0&&(this.linkTurn=C);const I=[0,1,2].map(Y=>t.zoneLight(Y,n,i,Y===C||b(Y)?2:0)),L=[0,0,0,0],O=[],z=r.zones.map(Y=>Y.rel),k=[0,1,2].map(Y=>t.starRetarded(Y,n[0],s));for(let Y=0;Y<3;Y++){const ie=k[Y];let de=at(ie.rel);for(let Xe=0;Xe<3;Xe++)Xe!==Y&&(de=Ft(de,_i(ie.rel,k[Xe].rel,On)));de=Ft(de,_i(ie.rel,z[Mi],r.zones[Mi].mass)),de=Ft(de,_i(ie.rel,z[ii],r.zones[ii].mass));const Me=t.sight(i,de,ie.v,ie.rate),Ge=ie.dist*Me.shift,Ae=nc(Ie.clamp(La[Y]*Me.doppler,200,3e7));L[Y]=Math.exp(Math.min(Ae.lnY,40))*Math.PI*(Si/Math.max(Ge,Si))**2,O.push(Ae.rgb),this.lights[Y].position.set(Me.dir[0],Me.dir[1],Me.dir[2]).multiplyScalar(10)}{const Y=r.zones[ii];let ie=at(Y.rel);ie=Ft(ie,_i(Y.rel,z[_o],r.zones[_o].mass)),ie=Ft(ie,_i(Y.rel,z[Mi],r.zones[Mi].mass));const de=I[ii]??t.sight(i,ie,Y.vel,Y.rate),Me=at(Y.rel),Ge=(1+Se(Me,Y.vel))/Math.sqrt(1-Se(Y.vel,Y.vel)),Ae=Y.dist*de.doppler*Ge,Xe=k_(t.zoneRot[ii],2),U=Lc*nn,Be=Math.min(Math.PI*(U*U-t.kerrIsco*t.kerrIsco)*Math.abs(Se(Xe,Me))/(Ae*Ae),2),De=nc(Ie.clamp(.72*Qd*de.doppler,200,3e7));L[3]=.6*Math.exp(Math.min(De.lnY,40))*Be,O.push(De.rgb),this.lights[3].position.set(de.dir[0],de.dir[1],de.dir[2]).multiplyScalar(10)}let N=0;for(let Y=1;Y<4;Y++)L[Y]>L[N]&&(N=Y);for(let Y=0;Y<4;Y++){const ie=O[Y],de=Math.max(ie[0],ie[1],ie[2],1e-6);this.lights[Y].color.setRGB(ie[0]/de,ie[1]/de,ie[2]/de),this.lights[Y].intensity=2.5*Math.min(1,L[Y]/Math.max(L[N],1e-300))}this.keyLightDir.copy(this.lights[N].position).normalize();const F=this.viewQuat.clone().invert(),H=new E;for(let Y=0;Y<4;Y++){let ie,de;if(Y===0){const Be=t.mouthRetarded(n[0],s);ie=Be.rel,de=Be.v}else ie=z[Y-1],de=r.zones[Y-1].vel;let Me=at(ie);if(Ye(ie)>1e-4)for(let Be=0;Be<3;Be++)Be!==Y-1&&(Me=Ft(Me,_i(ie,z[Be],r.zones[Be].mass)));const Ge=(Y===0?y:I[Y-1])??t.sight(i,Me,de);H.set(Ge.dir[0],Ge.dir[1],Ge.dir[2]).applyQuaternion(F);const Ae=this.markers[Y];Ae.behind=H.z>-1e-4;const Xe=Math.max(-H.z,1e-4);Ae.x=H.x/Xe/(T*this.camera.aspect),Ae.y=H.y/Xe/T,Ae.selected=Y===this.target;const U=this.targetState(Y,n[0]);if(Ae.dist=Ye(Dt(U.x,s)),Y===0){Ae.dist=v/fn;let Be=0;for(let Pe=0;Pe<3;Pe++)Be+=r.zones[Pe].mass/Math.max(Ye(Dt(z[Pe],ie)),1e-6);const De=Math.sqrt(Math.max(1-2*Be,1e-6));a.radioDoppler=v<2?1:y?y.doppler:t.sight(i,Me,de,De).doppler}if(Y===this.target){const Be=this.frameVelocity(i,U.v),De=Ru(Ne(i.U,1/i.gamma),Be),Pe=Ye(De);a.targetSpeed=Pe/Math.sqrt(1+Pe*Pe),a.targetDist=Ae.dist}}a.gamma=i.gamma,a.ut=i.ut;const W=i.tet.g[0],j=Ne(It(i.tet.Ebar,i.tet.betaUp),1/i.tet.alpha);if(W<-1e-9&&Se(j,j)<1){const Y=Ye($l(j,i.gamma,i.U).x),ie=Math.sqrt(1+Y*Y);a.staticRate=Math.sqrt(-W),a.gammaStatic=ie,a.beta=Y/ie,a.oneMinusBeta=1/(ie*(ie+Y))}else a.staticRate=0,a.gammaStatic=i.gamma,a.beta=Ye(i.U)/i.gamma,a.oneMinusBeta=i.oneMinusBeta;a.drive=this.drive,a.tauYuki=this.tauYuki,a.tauMouth=t.mouthTau,a.tChart=n[0],a.zone=r.obsZone>=0?t1[r.obsZone]:"Deep space",a.target=this.target,a.autopilot=this.autopilot;const ee=t.binary.state(r.binTauRem,this.bs),J=r.zones[Mi];let G=at(J.rel);G=Ft(G,_i(J.rel,z[_o],r.zones[_o].mass)),G=Ft(G,_i(J.rel,z[ii],r.zones[ii].mass));const ne=I[Mi]?.doppler??t.sight(i,G,J.vel,J.rate).doppler;a.mergerTau=r.binTauRem,a.remnant=ee.remnant,a.remnantSpin=ee.spin,a.fGw=ee.fGw*ne;const le=1/Math.sqrt(1-Se(J.vel,J.vel));a.strain=ee.strainTimesDistance/Math.max(le*(J.dist+Se(J.vel,J.rel)),.001),a.mouthDist=v,a.mouthSpeed=Ye(this.wM),a.thrust=this.thrustLevel,a.firstPerson=_<.2,a.skyScale=this.sky.scale}setAspect(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}preRender(e,t,n,i=!0){this.sky.setObserver(this.obs),this.sky.resize(t,n),this.sky.renderView(e,this.camera),this.telemetry.mouthDist<4e3&&(i||!this.mouthCubeReady)&&this.renderMouthSky(e,1)}adaptQuality(e,t){const n=this.sky;this.qualityTimer+=t,this.sinceDrop+=t,this.sinceSwitch+=t,this.sinceDown+=t;const i=n.gpuSamples!==this.seenSamples;if(this.seenSamples=n.gpuSamples,i&&this.warmUp>0&&this.warmUp--,this.sinceSample=i?0:this.sinceSample+t,this.sinceSample>2){this.adaptByFrameTime(e,t);return}if(e<.25&&(e>(this.skySlow?.042:.024)?this.slowTime+=t:this.slowTime=Math.max(0,this.slowTime-.5*t)),this.slowTime>1.5?(this.slowTime=0,this.sinceDrop=0,this.budgetTrim>.55?this.budgetTrim*=.85:this.skySlow||this.setSkySlow(!0)):this.sinceDrop>30&&this.budgetTrim<1&&(this.budgetTrim=Math.min(1,this.budgetTrim*1.1),this.sinceDrop=0),!i||this.warmUp>0||Math.abs(n.gpuMsScale-n.scale)>1e-6)return;const s=this.msHistory;if(s.push(n.gpuMs),s.length>7&&s.shift(),s.length<4)return;const a=[...s].sort((u,d)=>u-d)[s.length>>1];if(this.calib){const u=Math.log(n.scale/this.calib[0]);Math.abs(u)>.1&&(this.costPower+=.5*(Ie.clamp(Math.log(a/this.calib[1])/u,.6,2)-this.costPower)),this.calib=null}const r=10.5*this.budgetTrim,l=this.skySlow?25*this.budgetTrim:r,c=n.scale*Math.pow(.93*l/a,.6);if(this.skySlow){if(this.lightAgain=n.scale*Math.pow(.93*r/a,1/this.costPower)>=.42?this.lightAgain+1:0,this.lightAgain>=4&&this.sinceSwitch>6){this.setSkySlow(!1);return}}else if(this.tooHeavy=c<.31?this.tooHeavy+1:0,this.tooHeavy>=3&&this.sinceSwitch>3){this.setSkySlow(!0);return}const h=a>1.6*l;if((a>1.06*l||a<.8*l)&&(h||this.qualityTimer>.35)){const u=this.skySlow?.25:.31,d=Ie.clamp(c,Math.max(u,.7*n.scale),Math.min(1,1.25*n.scale)),f=d>n.scale;Math.abs(d-n.scale)>.03*n.scale&&!(f&&this.sinceDown<6)&&(this.calib=[n.scale,a],n.scale=d,this.qualityTimer=0,f||(this.sinceDown=0),s.length=0)}}setSkySlow(e){this.skySlow=e,this.sinceDown=100,this.msHistory.length=0,this.budgetTrim=1,this.sinceSwitch=0,this.tooHeavy=0,this.lightAgain=0,this.slowTime=0}adaptByFrameTime(e,t){e>.024?this.slowTime+=t:this.slowTime=Math.max(0,this.slowTime-t),e<.0185?this.fastTime+=t:this.fastTime=0,!(this.qualityTimer<.5)&&(this.slowTime>.6&&this.sky.scale>.26?(this.sky.scale=Math.max(.25,this.sky.scale*.85),this.slowTime=0,this.fastTime=0,this.sinceDrop=0,this.qualityTimer=0):this.fastTime>3&&this.sinceDrop>8&&this.sky.scale<.99&&(this.sky.scale=Math.min(1,this.sky.scale*1.12),this.fastTime=0,this.qualityTimer=0))}get thrust(){return this.thrustLevel}cycleTarget(){this.target=(this.target+1)%4}}const Vu=15,Jr=(o,e,t)=>{const n=Math.cos(t),i=Math.sin(t);return[[o[0]*n+e[0]*i,o[1]*n+e[1]*i,o[2]*n+e[2]*i],[e[0]*n-o[0]*i,e[1]*n-o[1]*i,e[2]*n-o[2]*i]]};class p1{scene=new ja;camera=new js(-1,1,1,-1,0,1);state={l:jt+1,n:[0,0,1],v:[0,0,0],basis:[[1,0,0],[0,1,0],[0,0,-1]]};tau=0;thrust=0;wh;exoticMass=I_();constructor(e){this.wh=e;const t=new We(new En(2,2),Pc(1,e));t.frustumCulled=!1,this.scene.add(t)}enterFromCave(e,t,n){const i=F_(e,t),s=this.state;s.l=i.l,s.n=i.n,s.v=i.v,s.basis=[[...n[0]],[...n[1]],[...n[2]]],Pa(s.basis),this.tau=0}enterFromSpace(e,t,n,i){const s=z_(e,t,n),a=this.state;a.l=s.l,a.n=s.n,a.v=s.v,a.basis=[Xr(e,s.n,i[0]),Xr(e,s.n,i[1]),Xr(e,s.n,i[2])],Pa(a.basis),this.tau=0}update(e,t){const n=this.state;let[i,s,a]=n.basis;t.lookX!==0&&([a,i]=Jr(a,i,t.lookX)),t.lookY!==0&&([a,s]=Jr(a,s,-t.lookY)),t.roll!==0&&([i,s]=Jr(i,s,t.roll*1.3*e)),n.basis=[i,s,a],Pa(n.basis),[i,s,a]=n.basis;let r=[0,0,0];const l=t.move,c=Math.hypot(l[0],l[1],l[2]);if(t.brake){const d=Ye(n.v);d>.001&&(r=Ne(n.v,-Math.min(Vu,d/Math.max(e,.001))/d))}else if(c>.01){const d=Vu/c;r=Ft(Ft(Ne(i,l[0]*d),Ne(s,l[1]*d)),Ne(a,l[2]*d))}const h=Ye(r)>.01?.22:0;this.thrust+=(h-this.thrust)*(1-Math.exp(-12*e)),N_(n,r,e),this.tau+=e*Math.sqrt(1-Se(n.v,n.v)/(Ws*Ws));const u=Se(n.v,n.n);return n.l>jt+(Cs-gn)+.25&&u>0?"cave":n.l<-3.6&&u<0?"space":null}exitToCave(){const e=this.state,t=U_(e.l,e.n,e.v);return{rel:t.rel,vel:t.vel,basis:[[...e.basis[0]],[...e.basis[1]],[...e.basis[2]]]}}exitToSpace(e){const t=this.state,n=O_(e,t.l,t.n,t.v);return{xi:n.xi,vel:n.vel,basis:[Wr(e,t.n,t.basis[0]),Wr(e,t.n,t.basis[1]),Wr(e,t.n,t.basis[2])]}}sync(e,t){const n=this.state,[i,s,a]=n.basis,r=this.wh;r.uChartL.value=n.l,r.uChartN.value.set(n.n[0],n.n[1],n.n[2]),r.uBasis.value.set(i[0],s[0],a[0],i[1],s[1],a[1],i[2],s[2],a[2]);const l=Math.tan(Ie.degToRad(e)*.5);r.uTan.value.set(l*t,l)}info(){const e=this.state,t=qd(e.l);return{l:e.l,r:Js(e.l),speed:Ye(e.v),rhoSI:t.rhoSI,tensionSI:t.tensionSI,necViolated:t.nec<0,exoticMassKg:this.exoticMass,side:e.l>=jt?"cave side":e.l<=-jt?"space side":"throat"}}}function Wu(o,e,t,n){const i=new Ji({color:16777215,gradientMap:Ha(),fog:!1}),s={uInflate:{value:o},uCutZ:{value:e},uBase:{value:new pe(t)},uAccent:{value:new pe(n)}};return i.customProgramCacheKey=()=>`yuki_suit_${o.toFixed(3)}_${e.toFixed(2)}`,i.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uInflate;
varying vec3 vBindPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBindPos = position;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
transformed += normalize(objectNormal) * uInflate;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCutZ;
uniform vec3 uBase;
uniform vec3 uAccent;
varying vec3 vBindPos;`).replace("#include <color_fragment>",`#include <color_fragment>
        if (vBindPos.z > uCutZ) discard;
        vec3 suit = uBase;
        // quilted seams
        float seam = smoothstep(0.012, 0.0, abs(fract(vBindPos.z * 5.0 + 0.5) - 0.5) / 5.0 - 0.004);
        suit *= 1.0 - 0.16 * seam;
        float band = smoothstep(0.015, 0.0, abs(vBindPos.z - (uCutZ - 0.07)) - 0.04);
        band = max(band, smoothstep(0.015, 0.0, abs(vBindPos.z + 0.66) - 0.035));
        suit = mix(suit, uAccent, band);
        float stripe = smoothstep(0.012, 0.0, abs(vBindPos.x) - 0.055) * step(0.0, vBindPos.y) * step(vBindPos.z, uCutZ - 0.12);
        suit = mix(suit, vec3(0.96, 0.97, 1.0), stripe);
        diffuseColor.rgb = suit;`)},i}class m1{parts=[];plumes=[];glass;beacon;visible=!1;constructor(e,t){e.updateMatrixWorld(!0);const n=Wu(.036,.25,"#ff8f3a","#2a3550"),i=Wu(.028,99,"#ff8f3a","#2a3550"),s=[];e.traverse(M=>{const x=M;if(!x.isSkinnedMesh||x.name.endsWith("_outline"))return;const S=x.material.name||"";(S.includes("coat")||S.includes("flipper"))&&s.push(x)});for(const M of s){const x=(M.material.name||"").includes("coat"),S=new vc(M.geometry,x?n:i);S.bind(M.skeleton,M.bindMatrix),S.position.copy(M.position),S.quaternion.copy(M.quaternion),S.scale.copy(M.scale),S.frustumCulled=!1,S.name=`${M.name}_suit`,M.parent.add(S),this.parts.push(S)}const a=new Et;e.add(a);const r=new Ji({color:"#d9e0ea",gradientMap:Ha(),fog:!1}),l=new Ji({color:"#39445c",gradientMap:Ha(),fog:!1}),c=new We(new Po(.775,.06,12,48),r);c.position.set(0,.02,.21),a.add(c),this.glass=new ht({uniforms:{uLightDir:{value:new E(0,1,0)},uTint:{value:new pe(.55,.8,1)}},vertexShader:`
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
          vV = cameraPosition - wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uLightDir;
        uniform vec3 uTint;
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          vec3 N = normalize(vN);
          vec3 V = normalize(vV);
          float fr = pow(1.0 - abs(dot(N, V)), 3.0);
          vec3 H = normalize(normalize(uLightDir) + V);
          float spec = pow(max(dot(N, H), 0.0), 120.0);
          vec3 col = uTint * (0.04 + 0.5 * fr) + vec3(1.0) * spec * 2.2;
          gl_FragColor = vec4(col, clamp(0.04 + 0.45 * fr + spec, 0.0, 1.0));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1});const h=new Vn(.8,48,28,0,Math.PI*2,0,Ie.degToRad(104));h.rotateX(Math.PI/2);const u=new We(h,this.glass);u.position.set(0,.02,.4),u.renderOrder=4,a.add(u);const d=new We(new es(.66,.3,.74,2,1,2),r);d.position.set(0,.74,-.24),a.add(d);const f=new We(new Po(.74,.035,8,40),l);f.position.set(0,.02,-.2),f.scale.set(1.05,.93,1),a.add(f);const p=new Os(.07,.11,.2,14);p.rotateX(Math.PI/2);const v=new $a(.1,1,14,1,!0);v.rotateX(-Math.PI/2),v.translate(0,0,-.5);for(const M of[-.19,.19]){const x=new We(p,l);x.position.set(M,.74,-.68),a.add(x);const S=new We(v,new ln({color:new pe(1.6,3.2,6.5),transparent:!0,opacity:.85,blending:$i,depthWrite:!1,side:Vt,fog:!1}));S.position.set(M,.74,-.78),S.visible=!1,a.add(S),this.plumes.push(S)}const m=new We(new Os(.012,.012,.42,6),l);m.position.set(.24,1.06,-.3),a.add(m),this.beacon=new ln({color:new pe(3,.5,.3),fog:!1});const g=new We(new Vn(.035,10,8),this.beacon);g.position.set(.24,1.28,-.3),a.add(g),a.updateMatrixWorld(!0);const _=t("chest");_&&_.attach(a),this.parts.push(a),this.setVisible(!1)}setVisible(e){this.visible=e;for(const t of this.parts)t.visible=e}get isVisible(){return this.visible}update(e,t,n){if(!this.visible)return;this.glass.uniforms.uLightDir.value.copy(n);const i=t>.03;for(let a=0;a<this.plumes.length;a++){const r=this.plumes[a];if(r.visible=i,i){const l=.9+.1*Math.sin(e*61+a*2.1)+.06*Math.sin(e*173+a);r.scale.set(.7+t*.9,.7+t*.9,(.35+t*2.6)*l),r.material.opacity=.45+.5*t}}const s=Math.sin(e*2.4)>.72?1:.12;this.beacon.color.setRGB(3*s,.5*s,.3*s)}}const Ic=Zd;function Xu(o){const e=o*Ic;return e<2e3?`${e.toFixed(e<100?1:0)} m`:o<.02?`${(e/1e3).toFixed(e<1e5?1:0)} km`:o<100?`${o.toFixed(o<10?3:2)} ls`:`${o.toFixed(0)} ls`}function qu(o){const e=o*Ic;return e<1e3?`${e.toFixed(e<10?2:0)} m/s`:o<.001?`${(e/1e3).toFixed(1)} km/s`:o<.99?`${o.toFixed(4)} c`:`${o.toFixed(7)} c`}function Vi(o){const e=o<0?"-":"",t=Math.abs(o);if(t>=3600){const s=Math.floor(t/3600),a=Math.floor((t-3600*s)/60);return`${e}${s}h ${String(a).padStart(2,"0")}m`}const n=Math.floor(t/60),i=t-60*n;return`${e}${n}:${i.toFixed(1).padStart(4,"0")}`}const Ui=(o,e=1)=>{if(o===0)return"0";const t=Math.floor(Math.log10(Math.abs(o)));return`${(o/10**t).toFixed(e)}·10${String(t).split("").map(n=>"⁻⁰¹²³⁴⁵⁶⁷⁸⁹"[n==="-"?0:Number(n)+1]).join("")}`};class g1{layer;helmet;left;right;controls;toastEl;flashEl;markerEls=[];markerLabels=[];toastTimer=null;textTimer=0;mode="ocean";constructor(e){const t=document.createElement("div");t.className="space-hud",t.style.display="none",t.innerHTML=`
      <div class="helmet-vignette"></div>
      <div class="sp-markers"></div>
      <div class="sp-panel sp-left"></div>
      <div class="sp-panel sp-right"></div>
      <div class="sp-controls"></div>
    `,e.appendChild(t),this.layer=t,this.helmet=t.querySelector(".helmet-vignette"),this.left=t.querySelector(".sp-left"),this.right=t.querySelector(".sp-right"),this.controls=t.querySelector(".sp-controls");const n=t.querySelector(".sp-markers");for(let i=0;i<Do.length;i++){const s=document.createElement("div");s.className="sp-marker",s.innerHTML='<div class="sp-ring"></div><div class="sp-arrow">▲</div><div class="sp-label"></div>',n.appendChild(s),this.markerEls.push(s),this.markerLabels.push(s.querySelector(".sp-label"))}this.toastEl=document.createElement("div"),this.toastEl.className="sp-toast",e.appendChild(this.toastEl),this.flashEl=document.createElement("div"),this.flashEl.className="sp-flash",e.appendChild(this.flashEl)}setMode(e){if(e!==this.mode)if(this.mode=e,this.layer.style.display=e==="ocean"?"none":"block",this.layer.classList.toggle("throat",e==="throat"),this.textTimer=0,e==="throat"){this.controls.innerHTML=`
        <span><span class="keycap">WASD</span>Jets</span>
        <span><span class="keycap">Space / C</span>Up / Down</span>
        <span><span class="keycap">Mouse</span>Look</span>
        <span><span class="keycap">Q / E</span>Roll</span>
        <span><span class="keycap">X</span>Stop</span>`;for(const t of this.markerEls)t.style.display="none"}else e==="space"&&(this.controls.innerHTML=`
        <span><span class="keycap">WASD · Space / C</span>Jets</span>
        <span><span class="keycap">Shift</span>Main drive</span>
        <span><span class="keycap">X</span>Match velocity</span>
        <span><span class="keycap">1–4 / Tab</span>Target</span>
        <span><span class="keycap">G</span>Autopilot</span>
        <span><span class="keycap">V</span>View</span>
        <span><span class="keycap">Q / E</span>Roll</span>
        <span><span class="keycap">N</span>New epoch</span>`)}setHelmet(e){this.helmet.classList.toggle("on",e)}toast(e,t=5){this.toastEl.textContent=e,this.toastEl.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("visible"),this.toastTimer=null},t*1e3)}flash(e){this.flashEl.style.background=e,this.flashEl.classList.remove("go"),this.flashEl.offsetWidth,this.flashEl.classList.add("go")}updateThroat(e,t){if(this.textTimer-=t,this.textTimer>0)return;this.textTimer=.1,this.left.innerHTML=`
      <div class="sp-title">Morris–Thorne wormhole · ${e.side}</div>
      <div class="sp-row"><span>proper distance from throat l</span><b>${e.l.toFixed(2)} m</b></div>
      <div class="sp-row"><span>areal radius r(l)</span><b>${e.r.toFixed(2)} m</b></div>
      <div class="sp-row"><span>speed</span><b>${e.speed.toFixed(1)} m/s</b></div>
      <div class="sp-row"><span>g<sub>tt</sub> = −1 (no tides, no time dilation)</span><b>✓</b></div>`;const n=e.side==="throat";this.right.innerHTML=`
      <div class="sp-title">Exotic matter here</div>
      <div class="sp-row"><span>energy density ρ</span><b>${n?Ui(e.rhoSI)+" kg/m³":"0 (vacuum)"}</b></div>
      <div class="sp-row"><span>radial tension</span><b>${n?Ui(e.tensionSI)+" Pa":"0"}</b></div>
      <div class="sp-row"><span>null energy condition</span><b>${e.necViolated?"violated (ρ + p<sub>l</sub> &lt; 0)":"satisfied"}</b></div>
      <div class="sp-row"><span>total exotic mass</span><b>${Ui(e.exoticMassKg)} kg</b></div>`}updateSpace(e,t,n){const i=window.innerWidth,s=window.innerHeight;for(let u=0;u<t.length;u++){const d=t[u],f=this.markerEls[u];let p=d.x,v=d.y;const m=d.behind||Math.abs(p)>.94||Math.abs(v)>.9;if(d.behind){const g=Math.hypot(p,v)||1;p=-p/g*2,v=-v/g*2}if(m){const g=Math.max(Math.abs(p)/.94,Math.abs(v)/.9,1e-6);p/=g,v/=g}f.style.display="block",f.style.transform=`translate(${((p*.5+.5)*i).toFixed(1)}px, ${((.5-v*.5)*s).toFixed(1)}px)`,f.classList.toggle("off",m),f.classList.toggle("sel",d.selected),m&&(f.querySelector(".sp-arrow").style.transform=`translate(-50%, -50%) rotate(${Math.atan2(p,v)*180/Math.PI}deg)`)}if(this.textTimer-=n,this.textTimer>0)return;this.textTimer=.1;for(let u=0;u<t.length;u++)this.markerLabels[u].textContent=`${u+1} · ${t[u].name} · ${Xu(t[u].dist)}`;const a=e.beta>.99,r=e.accel*Ic/9.80665,l=e.staticRate>0,c=e.gammaStatic;this.left.innerHTML=`
      <div class="sp-title">${e.zone}${e.autopilot?" · AUTOPILOT":""}</div>
      <div class="sp-row"><span>speed (${l?"local static frame":"frame falling with space"})</span><b>${qu(e.beta)}</b></div>
      ${a?`<div class="sp-row"><span>1 − β</span><b>${Ui(e.oneMinusBeta,2)}</b></div>`:""}
      <div class="sp-row"><span>Lorentz factor γ</span><b>${c<10?c.toFixed(5):c.toFixed(1)}${e.gamma>tf?" · governor":""}</b></div>
      <div class="sp-row"><span>proper acceleration</span><b>${r<.001?"free fall":r<100?r.toFixed(1)+" g":Ui(r)+" g"}</b></div>
      <div class="sp-row"><span>gravity: static clock here √−g<sub>tt</sub></span><b>${l?"×"+e.staticRate.toFixed(5):"none can hover"}</b></div>
      <div class="sp-row"><span>gravity: far light arrives</span><b>${l?"×"+(1/e.staticRate).toFixed(5)+" bluer":"ergoregion"}</b></div>
      <div class="sp-row"><span>far-away time per second of yours</span><b>${e.ut<100?e.ut.toFixed(5):e.ut.toFixed(1)} s</b></div>
      <div class="sp-row"><span>your clock</span><b>${Vi(e.tauYuki)}</b></div>
      <div class="sp-row"><span>sea clock (mouth proper time)</span><b>${Vi(e.tauMouth)}</b></div>
      <div class="sp-bar"><i style="width:${(e.drive*100).toFixed(0)}%"></i></div>`;const h=e.mergerTau<=0;this.right.innerHTML=`
      <div class="sp-title">Target · ${Do[e.target]}</div>
      <div class="sp-row"><span>distance</span><b>${Xu(e.targetDist)}</b></div>
      <div class="sp-row"><span>relative speed</span><b>${qu(e.targetSpeed)}</b></div>
      <div class="sp-row"><span>mouth radio ν<sub>rx</sub>/ν<sub>tx</sub></span><b>${e.radioDoppler<.01||e.radioDoppler>100?Ui(e.radioDoppler,2):e.radioDoppler.toFixed(4)}</b></div>
      <div class="sp-title sp-gap">Binary black hole (as seen)</div>
      <div class="sp-row"><span>${h?"since merger":"merger in"}</span><b>${Vi(Math.abs(e.mergerTau))}</b></div>
      <div class="sp-row"><span>${e.remnant?"remnant spin a/M":"gravitational-wave pitch"}</span><b>${e.remnant?e.remnantSpin.toFixed(3):e.fGw.toFixed(3)+" Hz"}</b></div>
      <div class="sp-row"><span>strain h here</span><b>${Ui(e.strain)}</b></div>`}}const v1=2048;class x1{audio;gwOsc=null;gwGain=null;jetGain=null;jetFilter=null;ctx=null;constructor(e){this.audio=e}ensure(){if(this.ctx)return!0;const e=this.audio.getContext(),t=this.audio.getSfxBus();if(!e||!t)return!1;this.ctx=e,this.gwOsc=e.createOscillator(),this.gwOsc.type="triangle",this.gwOsc.frequency.value=80,this.gwGain=e.createGain(),this.gwGain.gain.value=0,this.gwOsc.connect(this.gwGain),this.gwGain.connect(t),this.gwOsc.start();const n=e.sampleRate*2,i=e.createBuffer(1,n,e.sampleRate),s=i.getChannelData(0);let a=0;for(let l=0;l<n;l++)a=(a+.02*(Math.random()*2-1))/1.02,s[l]=a*3.5;const r=e.createBufferSource();return r.buffer=i,r.loop=!0,this.jetFilter=e.createBiquadFilter(),this.jetFilter.type="lowpass",this.jetFilter.frequency.value=180,this.jetGain=e.createGain(),this.jetGain.gain.value=0,r.connect(this.jetFilter),this.jetFilter.connect(this.jetGain),this.jetGain.connect(t),r.start(),!0}update(e,t,n,i,s){if(this.audio.setVacuum(e),this.audio.setMusicRate(t),!this.ensure()||!this.ctx)return;const a=this.ctx.currentTime,r=n*v1,l=r>18&&r<9e3&&i>0;this.gwOsc.frequency.setTargetAtTime(Math.min(9e3,Math.max(18,r)),a,.04),this.gwGain.gain.setTargetAtTime(l?Math.min(.3,1.6*Math.sqrt(i))*e:0,a,.08),this.jetGain.gain.setTargetAtTime(s>.02?.25+.6*s:0,a,.05),this.jetFilter.frequency.setTargetAtTime(140+520*s,a,.05)}}async function y1(){const o=document.getElementById("game-container"),e=document.getElementById("hud-root"),t=new sy({antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.setSize(window.innerWidth,window.innerHeight),t.outputColorSpace=Ut,t.toneMapping=ac,t.toneMappingExposure=.94,t.shadowMap.enabled=!0,t.shadowMap.type=Ku,o.appendChild(t.domElement);const n=t.getContext();let i="WebGL2 Hardware Accelerated";const s=n.getExtension("WEBGL_debug_renderer_info");s&&(i=n.getParameter(s.UNMASKED_RENDERER_WEBGL)||i),console.log("[Yuki the Seal] Active WebGL GPU:",i);const a=new ja,r=new Kt(56,window.innerWidth/window.innerHeight,.2,650),l=new Xy(t),c=new qy(a,r),h=new Vs(new Le(window.innerWidth,window.innerHeight),.22,.48,1.12),u=new jy;l.addPass(c),l.addPass(h),l.addPass(u);let d=!0;const f=new d_,p=new t_(a),v=new r_;a.add(v.group);const m=new Qy;a.add(m.mesh);const g=new e_;a.add(g.group);const _=new Jy;a.add(_.group);const M=new n_;a.add(M.group);const x=V_(),S=new X_(x);a.add(S.group),r.layers.enable(Yd);const w=new f1(x,[S.tunnelDir.x,S.tunnelDir.y,S.tunnelDir.z]);w.setAspect(window.innerWidth/window.innerHeight);const T=new p1(x),A=new x1(f);let b=null,y="ocean";const C=[...v.obstacles,S.npcObstacle];let I=!1,L=!1,O=!1,z,k,N,F;const H=new x_,W=w_(),j=C_(),ee=[W,j],J=new f_(e,{onStartGame:async q=>{I=!0,k.setControlActive(!0),q==="space"&&D(),await f.start(),q==="ocean"&&setTimeout(()=>k.triggerBark(),320)},onOpenChat:()=>{if(!(!I||L)){if(y!=="ocean"){G.toast("No chat out here — Yuki will talk again once she is back in the sea.",3.5);return}F.isChatOpen()?F.close():F.open()}},onInteractSeal:()=>{!I||L||F.isChatOpen()||y!=="ocean"||(_.isInteractableFrom(k.position)?F.openRelay(j):N.isInteractableFrom(k.position)&&F.openRelay(W))},onToggleMute:()=>{const q=!f.isMuted();return f.setMuted(q),q},onMusicVolume:q=>f.setMusicVolume(q),onSfxVolume:q=>f.setSfxVolume(q),onSensitivity:q=>{k.sensitivity=q},onInvertY:q=>{k.invertY=q},onGraphicsPreset:q=>{q==="ultra"?(t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d=!0,h.enabled=!0,t.shadowMap.enabled=!0):q==="high"?(t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),d=!0,h.enabled=!0,t.shadowMap.enabled=!0):(t.setPixelRatio(1),d=!1,t.shadowMap.enabled=!1),l.setSize(window.innerWidth,window.innerHeight)},onModalToggle:q=>{L=q,q&&F?.isChatOpen()&&F.close(),I&&!O&&k.setControlActive(!q)}});J.setGpuName(i),F=new R_(e,H,{onOpenSolo:()=>{O=!0,J.setChatActive(!0),k.setControlActive(!1),k.enterChatMode(),f.playSealBark()},onOpenRelay:q=>{if(O=!0,J.setChatActive(!0),k.setControlActive(!1),q===W){const ae=N.computeMeetingPose(k.position);N.enterConversation(ae.npcTargetPos,ae.npcTargetYaw),k.enterSealEncounter(ae.yukiTargetPos,ae.yukiTargetYaw,N.position,r.position),k.recordEvent("You swam up to meet Otto, a friendly German Seehund wearing a navy sailor cap!")}else if(q===j){const ae=_.computeChatPose();k.enterObjectChat(ae.yukiAnchorPos,ae.yukiTargetYaw,ae.camPos,ae.camTarget),_.setActivity("idle"),k.recordEvent("You surfaced inside the secret Spark Grotto cave to chat with the dry champagne-gold DGX Spark!")}f.playSealBark()},onClose:(q,ae)=>{O=!1,J.setChatActive(!1),ae===W?N.exitConversation():ae===j&&_.setActivity("idle"),k.exitChatMode(),I&&!L&&k.setControlActive(!0)},onSendSoloMessage:q=>{F.beginReply(),k.setChatActivity("thinking","curious");const ae=z.getNearbyWildlifeSummary(k.position),we=k.getRecentEvent(),Ue=[{name:`${N.profile.name} (${N.profile.title})`,description:"friendly German North Sea harbor seal wearing a navy sailor cap, swimming freely around the sanctuary",pos:N.position},{name:"DGX Spark",description:"friendly champagne-gold desktop computer sitting dry on a rock ledge inside the hidden Spark Grotto cave",pos:_.sparkWorldPos}],B=ee.map(K=>K.getMemoryRecord());let fe=!1;H.sendMessage(q,k.position,k.forward,ae,we,{onThoughtDelta:K=>{F.updateThoughts(K)},onContentDelta:(K,te)=>{!fe&&K.trim().length>0&&(fe=!0,f.playSealBark()),k.setChatActivity("speaking",te),F.updateContent(K,te)},onDone:K=>{k.setChatActivity("idle",K.mood??"happy"),F.finishReply(K)},onError:K=>{k.setChatActivity("idle","neutral"),F.showError(K)}},Ue,B)},onSendRelayWhisper:(q,ae)=>{const we=z.getNearbyWildlifeSummary(k.position),Ue=q===W,B=q===j,fe=B?_.sparkWorldPos:N.position,K=B?_.sparkForward:N.forward,te=z.getNearbyWildlifeSummary(B?_.center:N.position),ge=[{name:q.theme.npcSpeakerLabel,description:B?"friendly champagne-gold desktop computer sitting dry atop the coastal rock ledge right in front of you inside the sea-cave air pocket":"friendly German North Sea harbor seal wearing a navy sailor cap, facing you right now",pos:fe}],xe=[{name:"Yuki",description:B?"adorable super-round snow-white ringed seal floating in the calm cave pool right in front of your dry rock ledge":"adorable super-round snow-white ringed seal facing you right now",pos:k.position},...B?[{name:`${N.profile.name} (${N.profile.title})`,description:"friendly German North Sea harbor seal wearing a navy sailor cap swimming outside in the ocean",pos:N.position}]:[{name:"DGX Spark",description:"friendly champagne-gold computer perched dry inside the hidden underwater sea-cave island",pos:_.sparkWorldPos}]];let qe=!1,wt=!1;q.sendWhisperToYuki(ae,H.thinkingMode,{yukiPos:k.position,yukiForward:k.forward,yukiWildlifeSummary:we,yukiOtherCharacters:ge,npcPos:fe,npcForward:K,npcWildlifeSummary:te,npcOtherCharacters:xe},{onYukiStart:()=>{F.beginRelayYukiStage(),k.setChatActivity("thinking","curious"),Ue&&N.setConversationActivity("listening","curious"),B&&_.setActivity("idle")},onYukiThoughtDelta:pt=>{F.updateThoughts(pt)},onYukiDelta:(pt,ot)=>{!qe&&pt.trim().length>0&&(qe=!0,f.playSealBark()),k.setChatActivity("speaking",ot),Ue&&N.setConversationActivity("listening","curious"),B&&_.setActivity("idle"),F.updateRelayYukiDelta(pt)},onYukiDone:pt=>{k.setChatActivity("listening","curious"),F.finishRelayYukiStage(pt)},onNpcStart:()=>{F.beginRelayNpcStage(),k.setChatActivity("listening","curious"),Ue&&N.setConversationActivity("listening","curious"),B&&_.setActivity("thinking")},onNpcDelta:(pt,ot)=>{!wt&&pt.trim().length>0&&(wt=!0,Ue?f.playSealBark():B&&f.playSparkChime()),k.setChatActivity("listening",ot),Ue&&N.setConversationActivity("speaking",ot),B&&_.setActivity("speaking"),F.updateRelayNpcDelta(pt)},onNpcDone:pt=>{k.setChatActivity("idle","happy"),Ue&&N.setConversationActivity("idle","happy"),B&&_.setActivity("idle"),F.finishRelayTurn()},onError:pt=>{k.setChatActivity("idle","neutral"),Ue&&N.setConversationActivity("idle","neutral"),B&&_.setActivity("idle"),F.showError(pt)}})},onResetMemory:(q,ae)=>{k.setChatActivity("idle","happy"),ae===W?N.setConversationActivity("idle","happy"):ae===j&&_.setActivity("idle")}});const G=new g1(e);H.checkHealth().then(q=>{if(q.ok&&q.model)for(const ae of ee)ae.modelName=q.model;F.setServerStatus(q.ok,q.ok?"Local DGX Spark":"Offline on :8042")}),t.domElement.addEventListener("dblclick",()=>{!I||L||O||(document.pointerLockElement?document.exitPointerLock?.():t.domElement.requestPointerLock?.())}),k=new l_({onBark:q=>{if(y!=="ocean"){f.playSealBark(!0),ne||(ne=!0,G.toast("Vacuum carries no sound: the bark never leaves the helmet.",4));return}if(f.playSealBark(),M.spawnSonarRing(q.clone().addScaledVector(k.forward,.9),k.forward,"#7cf8ff"),z.onYukiBark(q,M),!O&&N&&!N.inConversation&&(N.onYukiBark(q,M),N.distanceTo(q)>N.profile.interactRadius)){const we=g_(q,k.forward,N.position);J.showSealEchoToast(`⚓ ${N.profile.name} answered your bark — ${we}`)}},onSplashBreach:()=>f.playSplashBreach(1),onSplashDive:()=>f.playSplashDive(1),onDashStart:()=>f.playDash()}),a.add(k.group);let ne=!1;N=new h_(c_),a.add(N.group),z=new u_({onDolphinChirp:()=>{I&&!O&&f.playDolphinChirp()},onDolphinSplash:()=>{I&&f.playSplashBreach(.55)}}),a.add(z.group);const le=new oy;await Promise.all([k.load(le),N.load(le),_.load(le),v.loadProps(le),z.loadAll(le),f.preload()]);const Y=k.getModelRoot();Y&&(b=new m1(Y,q=>k.getBone(q))),J.setReady(),window.addEventListener("resize",()=>{const q=window.innerWidth,ae=window.innerHeight;r.aspect=q/ae,r.updateProjectionMatrix(),w.setAspect(q/ae),t.setSize(q,ae),l.setSize(q,ae),h.setSize(q,ae)}),window.__yukiGame={scene:a,camera:r,yuki:k,otto:N,sparkCave:_,marineLife:z,environment:v,oceanBorders:g,chatSession:H,encounterSession:W,sparkSession:j,chatUI:F,gpuName:i,space:w,throat:T,wormholeCave:S,renderer:t,getMode:()=>y,warp:q=>{if(q==="space"){w.active=!0,w.respawn(),Pe("space");return}y!=="ocean"&&Pe("ocean"),q==="entrance"?(k.placeAt(S.entrance.clone().addScaledVector(S.tunnelDir,5),new E),k.setOrbitFromForward(S.tunnelDir.clone().negate())):q==="chamber"?(k.placeAt(S.center.clone().addScaledVector(S.tunnelDir,9),new E),k.setOrbitFromForward(S.tunnelDir.clone().negate())):k.placeAt(new E(0,-4.4,12),new E)}};const ie={sunDir:new E,skyFog:new pe,under:1,caustics:.75},de=()=>{ie.sunDir.copy(he.uSunDir.value),ie.skyFog.copy(he.uSkyFogColor.value),ie.under=he.uCameraUnderWater.value,ie.caustics=he.uCausticsIntensity.value},Me=()=>{he.uSunDir.value.copy(ie.sunDir),he.uSkyFogColor.value.copy(ie.skyFog),he.uCameraUnderWater.value=ie.under,he.uCausticsIntensity.value=ie.caustics},Ge=()=>{he.uSunDir.value.copy(w.keyLightDir),he.uSkyFogColor.value.setRGB(0,0,0),he.uCameraUnderWater.value=0,he.uCausticsIntensity.value=0};let Ae=!1,Xe=!1,U=!0;const Be={yukiTau:0,seaStart:0,wentToSpace:!1};let De=0;function Pe(q){if(q===y)return;const ae=y;y=q,G.setMode(q),J.setSpaceMode(q!=="ocean"),k.externalControl=q!=="ocean",k.lookDX=0,k.lookDY=0,q==="space"?(de(),w.yukiAnchor.add(k.group),k.group.position.set(0,0,0),k.group.rotation.set(0,0,0),b?.setVisible(!0)):ae==="space"&&(Me(),a.add(k.group),k.group.position.copy(k.position),b?.setVisible(!1)),q==="throat"&&k.setModelVisible(!1)}function Te(){const q=we=>k.isKeyDown(we)?1:0,ae={move:[q("KeyD")-q("KeyA"),q("Space")-q("KeyC"),q("KeyW")-q("KeyS")],boost:q("ShiftLeft")+q("ShiftRight")>0,brake:q("KeyX")>0,roll:q("KeyE")-q("KeyQ"),lookX:k.lookDX,lookY:k.lookDY};return k.lookDX=0,k.lookDY=0,ae}function rt(){const q=S.center;let ae=[k.position.x-q.x,k.position.y-q.y,k.position.z-q.z];const we=Math.hypot(ae[0],ae[1],ae[2]);we<gn+.05&&(ae=[ae[0]/we*(gn+.05),ae[1]/we*(gn+.05),ae[2]/we*(gn+.05)]),r.updateMatrixWorld();const Ue=r.matrixWorld.elements;T.enterFromCave(ae,[k.velocity.x,k.velocity.y,k.velocity.z],[[Ue[0],Ue[1],Ue[2]],[Ue[4],Ue[5],Ue[6]],[-Ue[8],-Ue[9],-Ue[10]]]),Be.yukiTau=0,Be.seaStart=me,Be.wentToSpace=!1,Pe("throat"),k.recordEvent("You slipped through the vacuum bubble in the Event Grotto into the throat of a traversable wormhole!")}function Ce(){const q=T.exitToCave(),ae=S.center.clone().add(new E(q.rel[0],q.rel[1],q.rel[2])),we=new E(q.vel[0],q.vel[1],q.vel[2]);we.length()>12&&we.setLength(12);const Ue=new E(q.basis[2][0],q.basis[2][1],q.basis[2][2]).normalize();if(k.placeAt(ae,we),k.setOrbitFromForward(Ue),k.camDistanceScale=0,r.position.copy(ae),r.lookAt(ae.clone().add(Ue)),k.syncCamera(r),Pe("ocean"),f.playSplashDive(.8),Be.wentToSpace){Be.yukiTau+=T.tau;const B=me-Be.seaStart;G.toast(`Back in the sea. Your own clock ran ${Vi(Be.yukiTau)} on this trip — the sea aged ${Vi(B)}.`,8),k.recordEvent(`You came back through the wormhole from deep space: ${Vi(Be.yukiTau)} passed for you while the sea aged ${Vi(B)} (time dilation!).`)}}function D(){Be.yukiTau=0,Be.seaStart=me,Be.wentToSpace=!0,w.active=!0,w.respawn(),Pe("space"),Ge(),U=!1,G.toast("Deep space. A triple star, a merging black-hole pair and a spinning giant with a glowing disk — hold Shift for the main drive, G for autopilot. Fly back into the wormhole mouth to reach the sea.",10)}function R(){const q=T.exitToSpace(w.uni.mouthA);Be.yukiTau+=T.tau,Be.wentToSpace=!0,w.enterFromMouth(q.xi,q.vel,q.basis),Pe("space"),Ge(),U&&(U=!1,G.toast("Deep space. A triple star, a merging black-hole pair and a spinning giant with a glowing disk — hold Shift for the main drive, G for autopilot.",9))}window.addEventListener("keydown",q=>{if(y!=="space"||L||O||!I)return;const ae=(document.activeElement?.tagName||"").toLowerCase();if(!(ae==="input"||ae==="textarea"))if(q.code.startsWith("Digit")){const we=Number(q.code.slice(5));we>=1&&we<=4&&(w.target=we-1)}else q.code==="Tab"?(q.preventDefault(),w.cycleTarget()):q.code==="KeyG"?(w.autopilot=!w.autopilot,G.toast(w.autopilot?`Autopilot: flying to ${Do[w.target]} — full drive, then a long braking burn.`:"Autopilot off.",3)):q.code==="KeyV"?w.firstPerson=!w.firstPerson:q.code==="KeyN"&&(w.resetEpoch(),G.toast("New epoch: the black-hole pair starts its last 400 seconds of inspiral again.",4))});const $=new pe("#127e99"),oe=new pe("#095276"),re=new pe("#041c42"),se=new pe("#063458"),ke=new pe("#020d26"),ye=new Ld;let me=0,et=0;const ue=new Le,be=()=>{const q=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,S.updateEnvironment(t,a,1),t.shadowMap.autoUpdate=q};function Fe(){requestAnimationFrame(Fe),Ve(ye.getDelta())}function Ve(q){const ae=Math.min(q,.05);et++,!L&&y!=="space"&&(me+=ae);let we=!1;const Ue=!L&&y==="space";if(Ue){De+=ae;const K=w.update(ae,Te());if(me+=w.mouthDtau,Be.yukiTau+=ae,w.camDistance=k.camDistance,K==="enter-mouth"){const te=w.handover();T.enterFromSpace(w.uni.mouthA,te.xi,te.vel,te.basis),Pe("throat")}else K==="captured-star"||K==="captured-horizon"?(G.flash(K==="captured-star"?"#fff6dc":"#000000"),G.toast(K==="captured-star"?"Yuki dived into a star. (Rewound to the wormhole mouth — the one thing here that is not physics.)":"Yuki crossed an event horizon: no signal, and no seal, ever comes back out. (Rewound to the wormhole mouth — the one thing here that is not physics.)",8),w.respawn()):K==="arrived"&&G.toast(`Autopilot: velocity matched with ${Do[w.target]}. From here it is free fall.`,4);if(y==="space"){k.updateExternal(ae,De,w.thrust),k.group.rotation.set(0,0,k.barrelRollPhase);const te=w.viewBlend>.2;k.setModelVisible(te),b?.update(De,w.thrust,w.keyLightDir),w.adaptQuality(q,ae)}}if(he.uTime.value=me,!L&&y!=="space"){const K=O?ae*.28:ae;if(y==="ocean"){k.update(ae,me,r,M,v.geysers,v.obstacles,g,_,S),k.lookDX=0,k.lookDY=0;const te=S.distanceToCenter(k.position);we=te<46||S.isInside(k.position),k.camDistanceScale=O?1:Ie.smoothstep(te,Cs+.7,Cs+4.6),k.setModelVisible(k.camDistanceScale>.22),I&&we&&(w.active||(w.active=!0),!Ae&&k.position.distanceTo(S.entrance)<20&&(Ae=!0,G.toast("A tunnel ringed with glowing crystals leads into the sea-mount…",5)),!Xe&&te<12.5&&(Xe=!0,G.toast("A bubble of vacuum holds back the sea — and inside it floats the mouth of a wormhole. Swim straight in!",7),k.recordEvent("You found the Event Grotto: a sea cave with a vacuum bubble that holds a real traversable wormhole showing stars and black holes on the other side!"))),w.tickMouth(ae,we),I&&!O&&te<Cs&&rt()}else{De+=ae;const te=T.update(Ue?0:ae,Te());w.tickMouth(ae,!0),k.updateExternal(ae,De,T.thrust),we=!0,te==="cave"?Ce():te==="space"&&R()}N.update(N.inConversation?ae:K,me,k.position,M,C,_),_.update(me),z.update(K,me,k.position,k.velocity,k.isDashing,M,C),v.update(K,me,M),g.update(ae,me),m.update(k.position),M.update(ae,k.position,r.position)}const B=Ja(r.position.x,r.position.z,me);if(y!=="space"){const K=B-r.position.y,te=Ie.smoothstep(K,.02,.28);he.uCameraUnderWater.value=te;const ge=Math.max(0,K),xe=Ie.clamp((ge-5)/11,0,1),qe=Ie.clamp((ge-15)/18,0,1);he.uUnderwaterFogColor.value.copy($).lerp(oe,xe).lerp(re,qe),he.uDeepFogColor.value.copy(se).lerp(ke,qe),p.update(r.position,k.position,L?0:ae,te,ge)}if(f.updateEnvironment(r.position.y-B,ae),y==="space"){const K=w.telemetry;A.update(1,K.radioDoppler,K.fGw,K.strain,K.thrust),G.updateSpace(K,w.markers,ae),G.setHelmet(K.firstPerson)}else y==="throat"?(A.update(1,1,0,0,T.thrust),G.updateThroat(T.info(),ae),G.setHelmet(!0)):A.update(0,1,0,0,0);const fe=et%2===0;y==="ocean"?(we&&(fe?be():et%4===1&&w.renderMouthSky(t,1)),c.scene=a,c.camera=r):y==="throat"?(fe?be():w.renderMouthSky(t,1),T.sync(r.fov,r.aspect),c.scene=T.scene,c.camera=T.camera):(t.getDrawingBufferSize(ue),w.preRender(t,ue.x,ue.y,et%4===1),fe&&w.telemetry.mouthDist<4e3&&(Me(),be()),Ge(),c.scene=w.scene,c.camera=w.camera),I&&y==="ocean"&&(J.updateTelemetry(-k.position.y,k.currentSpeed,k.stamina,k.isAirborne,k.staminaExhausted),!O&&!L?_.isInteractableFrom(k.position)?J.setNearbySealPrompt("Talk to DGX Spark ⚡"):N.isInteractableFrom(k.position)?J.setNearbySealPrompt(`Talk to ${N.profile.name} (${N.profile.title})`):J.setNearbySealPrompt(null):J.setNearbySealPrompt(null)),d?l.render():t.render(c.scene,c.camera)}window.__yukiGame.frame=Ve,Fe()}y1().catch(o=>{console.error("[Yuki the Seal] Initialization failed:",o)});
