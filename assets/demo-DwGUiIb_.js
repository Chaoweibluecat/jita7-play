(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const bp="modulepreload",wp=function(i,t){return new URL(i,t).href},eu={},Za=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");s=l(e.map(h=>{if(h=wp(h,n),h in eu)return;eu[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const _=a[p];if(_.href===h&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":bp,u||(d.as="script"),d.crossOrigin="",d.href=h,c&&d.setAttribute("nonce",c),document.head.appendChild(d),u)return new Promise((p,_)=>{d.addEventListener("load",p),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};const ah="180",Ep=0,nu=1,Tp=2,oh=1,Ap=2,di=3,Ni=0,on=1,gn=2,Ii=0,$s=1,Zc=2,iu=3,su=4,Rp=5,Zi=100,Cp=101,Pp=102,Ip=103,Lp=104,Dp=200,Up=201,Np=202,Fp=203,Qc=204,tl=205,Op=206,zp=207,Bp=208,kp=209,Vp=210,Hp=211,Gp=212,Wp=213,Xp=214,el=0,nl=1,il=2,tr=3,sl=4,rl=5,al=6,ol=7,ch=0,qp=1,Yp=2,Li=0,$p=1,jp=2,Jp=3,Kp=4,Zp=5,Qp=6,t0=7,ru="attached",e0="detached",rd=300,er=301,nr=302,cl=303,ll=304,Do=306,Wr=1e3,ts=1001,hl=1002,vn=1003,n0=1004,ua=1005,On=1006,jo=1007,es=1008,ei=1009,ad=1010,od=1011,Xr=1012,lh=1013,os=1014,zn=1015,sa=1016,hh=1017,uh=1018,qr=1020,cd=35902,ld=35899,hd=1021,ud=1022,Cn=1023,Yr=1026,$r=1027,fh=1028,dh=1029,fd=1030,ph=1031,mh=1033,Qa=33776,to=33777,eo=33778,no=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,_l=37496,vl=37808,xl=37809,yl=37810,Ml=37811,Sl=37812,bl=37813,wl=37814,El=37815,Tl=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,Ll=36492,Dl=36494,Ul=36495,Nl=36283,Fl=36284,Ol=36285,zl=36286,mo=2300,Bl=2301,Jo=2302,au=2400,ou=2401,cu=2402,i0=2500,s0=0,r0=1,lu=2,a0=3200,o0=3201,gh=0,c0=1,Ci="",mn="srgb",ir="srgb-linear",go="linear",_e="srgb",ms=7680,hu=519,l0=512,h0=513,u0=514,dd=515,f0=516,d0=517,p0=518,m0=519,kl=35044,uu="300 es",Zn=2e3,_o=2001;class lr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fu=1234567;const Fr=Math.PI/180,sr=180/Math.PI;function In(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function _h(i,t){return(i%t+t)%t}function g0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _0(i,t,e){return i!==t?(e-i)/(t-i):0}function Or(i,t,e){return(1-e)*i+e*t}function v0(i,t,e,n){return Or(i,t,1-Math.exp(-e*n))}function x0(i,t=1){return t-Math.abs(_h(i,t*2)-t)}function y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function M0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function S0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function b0(i,t){return i+Math.random()*(t-i)}function w0(i){return i*(.5-Math.random())}function E0(i){i!==void 0&&(fu=i);let t=fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function T0(i){return i*Fr}function A0(i){return i*sr}function R0(i){return(i&i-1)===0&&i!==0}function C0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function P0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ne={DEG2RAD:Fr,RAD2DEG:sr,generateUUID:In,clamp:ne,euclideanModulo:_h,mapLinear:g0,inverseLerp:_0,lerp:Or,damp:v0,pingpong:x0,smoothstep:y0,smootherstep:M0,randInt:S0,randFloat:b0,randFloatSpread:w0,seededRandom:E0,degToRad:T0,radToDeg:A0,isPowerOfTwo:R0,ceilPowerOfTwo:C0,floorPowerOfTwo:P0,setQuaternionFromProperEuler:I0,normalize:de,denormalize:Fn};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==p){let g=1-o;const m=c*f+l*d+h*p+u*_,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const R=Math.sqrt(x),T=Math.atan2(R,m*M);g=Math.sin(g*T)/R,o=Math.sin(o*T)/R}const v=o*M;if(c=c*g+f*v,l=l*g+d*v,h=h*g+p*v,u=u*g+_*v,g===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new P,du=new hr;class te{constructor(t,e,n,s,r,a,o,c,l){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],M=s[1],x=s[4],v=s[7],R=s[2],T=s[5],A=s[8];return r[0]=a*_+o*M+c*R,r[3]=a*g+o*x+c*T,r[6]=a*m+o*v+c*A,r[1]=l*_+h*M+u*R,r[4]=l*g+h*x+u*T,r[7]=l*m+h*v+u*A,r[2]=f*_+d*M+p*R,r[5]=f*g+d*x+p*T,r[8]=f*m+d*v+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Zo.makeScale(t,e)),this}rotate(t){return this.premultiply(Zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zo=new te;function pd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function L0(){const i=jr("canvas");return i.style.display="block",i}const pu={};function Jr(i){i in pu||(pu[i]=!0,console.warn(i))}function D0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const mu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U0(){const i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:t,whitePoint:n,transfer:go,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const le=U0();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class N0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=jr("canvas")),gs.width=t.width,gs.height=t.height;const s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let F0=0;class vh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?N0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let O0=0;const tc=new P;class Xe extends lr{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=ts,s=ts,r=On,a=es,o=Cn,c=ei,l=Xe.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=In(),this.name="",this.source=new vh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wr:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wr:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=rd;Xe.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(d+1)/2,R=(m+1)/2,T=(h+f)/4,A=(u+_)/4,L=(p+g)/4;return x>v&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=A/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=L/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class z0 extends lr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Xe(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new vh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends z0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class md extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class B0 extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),da.subVectors(this.max,mr),_s.subVectors(t.a,mr),vs.subVectors(t.b,mr),xs.subVectors(t.c,mr),Si.subVectors(vs,_s),bi.subVectors(xs,vs),Vi.subVectors(_s,xs);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Vi.z,Vi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Vi.z,0,-Vi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Vi.y,Vi.x,0];return!ec(e,_s,vs,xs,da)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,_s,vs,xs,da))?!1:(pa.crossVectors(Si,bi),e=[pa.x,pa.y,pa.z],ec(e,_s,vs,xs,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ri=[new P,new P,new P,new P,new P,new P,new P,new P],Ln=new P,fa=new yi,_s=new P,vs=new P,xs=new P,Si=new P,bi=new P,Vi=new P,mr=new P,da=new P,pa=new P,Hi=new P;function ec(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);const o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=t.dot(Hi),l=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const k0=new yi,gr=new P,nc=new P;class ni{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):k0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);const e=gr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(nc)),this.expandByPoint(gr.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ai=new P,ic=new P,ma=new P,wi=new P,sc=new P,ga=new P,rc=new P;class ra{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ic.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(ic);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ma),o=wi.dot(this.direction),c=-wi.dot(ma),l=wi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ic).addScaledVector(ma,f),d}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){sc.subVectors(e,t),ga.subVectors(n,t),rc.crossVectors(sc,ga);let a=this.direction.dot(rc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wi.subVectors(this.origin,t);const c=o*this.direction.dot(ga.crossVectors(wi,ga));if(c<0)return null;const l=o*this.direction.dot(sc.cross(wi));if(l<0||c+l>a)return null;const h=-o*wi.dot(rc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,_,g){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,_,g)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(V0,t,H0)}lookAt(t,e,n){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ei.crossVectors(n,fn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ei.crossVectors(n,fn)),Ei.normalize(),_a.crossVectors(fn,Ei),s[0]=Ei.x,s[4]=_a.x,s[8]=fn.x,s[1]=Ei.y,s[5]=_a.y,s[9]=fn.y,s[2]=Ei.z,s[6]=_a.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],M=n[3],x=n[7],v=n[11],R=n[15],T=s[0],A=s[4],L=s[8],b=s[12],S=s[1],I=s[5],U=s[9],V=s[13],D=s[2],H=s[6],F=s[10],j=s[14],k=s[3],rt=s[7],at=s[11],vt=s[15];return r[0]=a*T+o*S+c*D+l*k,r[4]=a*A+o*I+c*H+l*rt,r[8]=a*L+o*U+c*F+l*at,r[12]=a*b+o*V+c*j+l*vt,r[1]=h*T+u*S+f*D+d*k,r[5]=h*A+u*I+f*H+d*rt,r[9]=h*L+u*U+f*F+d*at,r[13]=h*b+u*V+f*j+d*vt,r[2]=p*T+_*S+g*D+m*k,r[6]=p*A+_*I+g*H+m*rt,r[10]=p*L+_*U+g*F+m*at,r[14]=p*b+_*V+g*j+m*vt,r[3]=M*T+x*S+v*D+R*k,r[7]=M*A+x*I+v*H+R*rt,r[11]=M*L+x*U+v*F+R*at,r[15]=M*b+x*V+v*j+R*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+_*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+g*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+m*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],M=u*g*l-_*f*l+_*c*d-o*g*d-u*c*m+o*f*m,x=p*f*l-h*g*l-p*c*d+a*g*d+h*c*m-a*f*m,v=h*_*l-p*u*l+p*o*d-a*_*d-h*o*m+a*u*m,R=p*u*c-h*_*c-p*o*f+a*_*f+h*o*g-a*u*g,T=e*M+n*x+s*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=M*A,t[1]=(_*f*r-u*g*r-_*s*d+n*g*d+u*s*m-n*f*m)*A,t[2]=(o*g*r-_*c*r+_*s*l-n*g*l-o*s*m+n*c*m)*A,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*A,t[4]=x*A,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*A,t[6]=(p*c*r-a*g*r-p*s*l+e*g*l+a*s*m-e*c*m)*A,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*A,t[8]=v*A,t[9]=(p*u*r-h*_*r-p*n*d+e*_*d+h*n*m-e*u*m)*A,t[10]=(a*_*r-p*o*r+p*n*l-e*_*l-a*n*m+e*o*m)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*A,t[12]=R*A,t[13]=(h*_*s-p*u*s+p*n*f-e*_*f-h*n*g+e*u*g)*A,t[14]=(p*o*s-a*_*s-p*n*c+e*_*c+a*n*g-e*o*g)*A,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,_=a*h,g=a*u,m=o*u,M=c*l,x=c*h,v=c*u,R=n.x,T=n.y,A=n.z;return s[0]=(1-(_+m))*R,s[1]=(d+v)*R,s[2]=(p-x)*R,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+m))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(p+x)*A,s[9]=(g-M)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ys.set(s[0],s[1],s[2]).length();const a=ys.set(s[4],s[5],s[6]).length(),o=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);const l=1/r,h=1/a,u=1/o;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Zn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Zn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===_o)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Zn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===_o)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ys=new P,Dn=new ie,V0=new P(0,0,0),H0=new P(1,1,1),Ei=new P,_a=new P,fn=new P,_u=new ie,vu=new hr;class Vn{constructor(t=0,e=0,n=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vu.setFromEuler(this),this.setFromQuaternion(vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let G0=0;const xu=new P,Ms=new hr,oi=new ie,va=new P,_r=new P,W0=new P,X0=new hr,yu=new P(1,0,0),Mu=new P(0,1,0),Su=new P(0,0,1),bu={type:"added"},q0={type:"removed"},Ss={type:"childadded",child:null},ac={type:"childremoved",child:null};class we extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new P,e=new Vn,n=new hr,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new te}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?va.copy(t):va.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(_r,va,this.up):oi.lookAt(va,_r,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(oi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(q0),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,W0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,X0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}we.DEFAULT_UP=new P(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new P,ci=new P,oc=new P,li=new P,bs=new P,ws=new P,wu=new P,cc=new P,lc=new P,hc=new P,uc=new he,fc=new he,dc=new he;class Tn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ci.subVectors(n,e),oc.subVectors(t,e);const a=Un.dot(Un),o=Un.dot(ci),c=Un.dot(oc),l=ci.dot(ci),h=ci.dot(oc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return uc.setScalar(0),fc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(t,e),fc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(fc,r.y),a.addScaledVector(dc,r.z),a}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ci.subVectors(t,e),Un.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Un.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;bs.subVectors(s,n),ws.subVectors(r,n),cc.subVectors(t,n);const c=bs.dot(cc),l=ws.dot(cc);if(c<=0&&l<=0)return e.copy(n);lc.subVectors(t,s);const h=bs.dot(lc),u=ws.dot(lc);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(bs,a);hc.subVectors(t,r);const d=bs.dot(hc),p=ws.dot(hc);if(p>=0&&d<=p)return e.copy(r);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(ws,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return wu.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(wu,o);const m=1/(g+_+f);return a=_*m,o=f*m,e.copy(n).addScaledVector(bs,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},xa={h:0,s:0,l:0};function pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=_h(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pc(a,r,t+1/3),this.g=pc(a,r,t),this.b=pc(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=_d[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return le.workingToColorSpace(Ye.copy(this),t),Math.round(ne(Ye.r*255,0,255))*65536+Math.round(ne(Ye.g*255,0,255))*256+Math.round(ne(Ye.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ye.copy(this),e);const n=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=mn){le.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,s=Ye.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(xa);const n=Or(Ti.h,xa.h,e),s=Or(Ti.s,xa.s,e),r=Or(Ti.l,xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Wt;Wt.NAMES=_d;let Y0=0;class Mi extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=In(),this.name="",this.type="Material",this.blending=$s,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=tl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qc&&(n.blendSrc=this.blendSrc),this.blendDst!==tl&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qn extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new P,ya=new lt;let $0=0;class cn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}}class vd extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xd extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let j0=0;const Sn=new ie,mc=new we,Es=new P,dn=new yi,vr=new yi,ke=new P;class Le extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?xd:vd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(dn.min,vr.min),dn.expandByPoint(ke),ke.addVectors(dn.max,vr.max),dn.expandByPoint(ke)):(dn.expandByPoint(vr.min),dn.expandByPoint(vr.max))}dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ke.fromBufferAttribute(o,l),c&&(Es.fromBufferAttribute(t,l),ke.add(Es)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new P,c[L]=new P;const l=new P,h=new P,u=new P,f=new lt,d=new lt,p=new lt,_=new P,g=new P;function m(L,b,S){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),o[L].add(_),o[b].add(_),o[S].add(_),c[L].add(g),c[b].add(g),c[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,b=M.length;L<b;++L){const S=M[L],I=S.start,U=S.count;for(let V=I,D=I+U;V<D;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const x=new P,v=new P,R=new P,T=new P;function A(L){R.fromBufferAttribute(s,L),T.copy(R);const b=o[L];x.copy(b),x.sub(R.multiplyScalar(R.dot(b))).normalize(),v.crossVectors(T,b);const I=v.dot(c[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,I)}for(let L=0,b=M.length;L<b;++L){const S=M[L],I=S.start,U=S.count;for(let V=I,D=I+U;V<D;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new cn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new ie,Gi=new ra,Ma=new ni,Tu=new P,Sa=new P,ba=new P,wa=new P,gc=new P,Ea=new P,Au=new P,Ta=new P;class Oe extends we{constructor(t=new Le,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(gc.fromBufferAttribute(u,t),a?Ea.addScaledVector(gc,h):Ea.addScaledVector(gc.sub(e),h))}e.add(Ea)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Ma.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Ma,Tu)===null||Gi.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,R=x;v<R;v+=3){const T=o.getX(v),A=o.getX(v+1),L=o.getX(v+2);s=Aa(this,m,t,n,l,h,u,T,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const M=o.getX(g),x=o.getX(g+1),v=o.getX(g+2);s=Aa(this,a,t,n,l,h,u,M,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,R=x;v<R;v+=3){const T=v,A=v+1,L=v+2;s=Aa(this,m,t,n,l,h,u,T,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const M=g,x=g+1,v=g+2;s=Aa(this,a,t,n,l,h,u,M,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function J0(i,t,e,n,s,r,a,o){let c;if(t.side===on?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ni,o),c===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ta);return l<e.near||l>e.far?null:{distance:l,point:Ta.clone(),object:i}}function Aa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Sa),i.getVertexPosition(c,ba),i.getVertexPosition(l,wa);const h=J0(i,t,e,n,Sa,ba,wa,Au);if(h){const u=new P;Tn.getBarycoord(Au,Sa,ba,wa,u),s&&(h.uv=Tn.getInterpolatedAttribute(s,o,c,l,u,new lt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,o,c,l,u,new lt)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};Tn.getNormal(Sa,ba,wa,f.normal),h.face=f,h.barycoord=u}return h}class ds extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function p(_,g,m,M,x,v,R,T,A,L,b){const S=v/A,I=R/L,U=v/2,V=R/2,D=T/2,H=A+1,F=L+1;let j=0,k=0;const rt=new P;for(let at=0;at<F;at++){const vt=at*I-V;for(let Et=0;Et<H;Et++){const zt=Et*S-U;rt[_]=zt*M,rt[g]=vt*x,rt[m]=D,l.push(rt.x,rt.y,rt.z),rt[_]=0,rt[g]=0,rt[m]=T>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Et/A),u.push(1-at/L),j+=1}}for(let at=0;at<L;at++)for(let vt=0;vt<A;vt++){const Et=f+vt+H*at,zt=f+vt+H*(at+1),Yt=f+(vt+1)+H*(at+1),Xt=f+(vt+1)+H*at;c.push(Et,zt,Xt),c.push(zt,Yt,Xt),k+=6}o.addGroup(d,k,b),d+=k,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=rr(i[e]);for(const s in n)t[s]=n[s]}return t}function K0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Z0={clone:rr,merge:tn};var Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=K0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Md extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new P,Ru=new lt,Cu=new lt;class rn extends Md{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Ru,Cu),e.subVectors(Cu,Ru)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,As=1;class em extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(Ts,As,t,e);s.layers=this.layers,this.add(s);const r=new rn(Ts,As,t,e);r.layers=this.layers,this.add(r);const a=new rn(Ts,As,t,e);a.layers=this.layers,this.add(a);const o=new rn(Ts,As,t,e);o.layers=this.layers,this.add(o);const c=new rn(Ts,As,t,e);c.layers=this.layers,this.add(c);const l=new rn(Ts,As,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Sd extends Xe{constructor(t=[],e=er,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nm extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ds(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ii});r.uniforms.tEquirect.value=e;const a=new Oe(s,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=On),new em(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Pr extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const im={type:"move"};class _c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(im)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Uo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new Uo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sm extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new P;class vo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new vo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class bd extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rs;const xr=new P,Cs=new P,Ps=new P,Is=new lt,yr=new lt,wd=new ie,Ra=new P,Mr=new P,Ca=new P,Pu=new lt,vc=new lt,Iu=new lt;class am extends we{constructor(t=new bd){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rm(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new vo(n,3,0,!1)),Rs.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Pa(Ra.set(-.5,-.5,0),Ps,a,Cs,s,r),Pa(Mr.set(.5,-.5,0),Ps,a,Cs,s,r),Pa(Ca.set(.5,.5,0),Ps,a,Cs,s,r),Pu.set(0,0),vc.set(1,0),Iu.set(1,1);let o=t.ray.intersectTriangle(Ra,Mr,Ca,!1,xr);if(o===null&&(Pa(Mr.set(-.5,.5,0),Ps,a,Cs,s,r),vc.set(0,1),o=t.ray.intersectTriangle(Ra,Ca,Mr,!1,xr),o===null))return;const c=t.ray.origin.distanceTo(xr);c<t.near||c>t.far||e.push({distance:c,point:xr.clone(),uv:Tn.getInterpolation(xr,Ra,Mr,Ca,Pu,vc,Iu,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Pa(i,t,e,n,s,r){Is.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(yr.x=r*Is.x-s*Is.y,yr.y=s*Is.x+r*Is.y):yr.copy(Is),i.copy(t),i.x+=yr.x,i.y+=yr.y,i.applyMatrix4(wd)}const Lu=new P,Du=new he,Uu=new he,om=new P,Nu=new ie,Ia=new P,xc=new ni,Fu=new ie,yc=new ra;class qM extends Oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ru,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ia),this.boundingBox.expandByPoint(Ia)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ia),this.boundingSphere.expandByPoint(Ia)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(s),t.ray.intersectsSphere(xc)!==!1&&(Fu.copy(s).invert(),yc.copy(t.ray).applyMatrix4(Fu),!(this.boundingBox!==null&&yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===e0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Du.fromBufferAttribute(s.attributes.skinIndex,t),Uu.fromBufferAttribute(s.attributes.skinWeight,t),Lu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Uu.getComponent(r);if(a!==0){const o=Du.getComponent(r);Nu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(om.copy(Lu).applyMatrix4(Nu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class cm extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xh extends Xe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=vn,h=vn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ou=new ie,lm=new ie;class Ed{constructor(t=[],e=[]){this.uuid=In(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:lm;Ou.multiplyMatrices(o,e[r]),Ou.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ed(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new xh(e,t,t,Cn,zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new cm),this.bones.push(a),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class zu extends cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ls=new ie,Bu=new ie,La=[],ku=new yi,hm=new ie,Sr=new Oe,br=new ni;class Td extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),ku.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(ku)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),br.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Bu.multiplyMatrices(n,Ls),Sr.matrixWorld=Bu,Sr.raycast(t,La);for(let a=0,o=La.length;a<o;a++){const c=La[a];c.instanceId=r,c.object=this,e.push(c)}La.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xh(new Float32Array(s*this.count),s,this.count,fh,zn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mc=new P,um=new P,fm=new te;class ji{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Mc.subVectors(n,e).cross(um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fm.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new ni,dm=new lt(.5,.5),Da=new P;class yh{constructor(t=new ji,e=new ji,n=new ji,s=new ji,r=new ji,a=new ji){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],M=r[12],x=r[13],v=r[14],R=r[15];if(s[0].setComponents(l-a,d-h,m-p,R-M).normalize(),s[1].setComponents(l+a,d+h,m+p,R+M).normalize(),s[2].setComponents(l+o,d+u,m+_,R+x).normalize(),s[3].setComponents(l-o,d-u,m-_,R-x).normalize(),n)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,m-g,R-v).normalize();else if(s[4].setComponents(l-c,d-f,m-g,R-v).normalize(),e===Zn)s[5].setComponents(l+c,d+f,m+g,R+v).normalize();else if(e===_o)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);const e=dm.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pm extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xo=new P,yo=new P,Vu=new ie,wr=new ra,Ua=new ni,Sc=new P,Hu=new P;class Ad extends we{constructor(t=new Le,e=new pm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xo.fromBufferAttribute(e,s-1),yo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xo.distanceTo(yo);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;Vu.copy(s).invert(),wr.copy(t.ray).applyMatrix4(Vu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=l){const m=h.getX(_),M=h.getX(_+1),x=Na(this,t,wr,c,m,M,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(d),m=Na(this,t,wr,c,_,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=l){const m=Na(this,t,wr,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Na(this,t,wr,c,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Na(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(xo.fromBufferAttribute(o,s),yo.fromBufferAttribute(o,r),e.distanceSqToSegment(xo,yo,Sc,Hu)>n)return;Sc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Sc);if(!(l<t.near||l>t.far))return{distance:l,point:Hu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Gu=new P,Wu=new P;class YM extends Ad{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Gu.fromBufferAttribute(e,s),Wu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gu.distanceTo(Wu);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $M extends Ad{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class mm extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xu=new ie,Vl=new ra,Fa=new ni,Oa=new P;class jM extends we{constructor(t=new Le,e=new mm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;Xu.copy(s).invert(),Vl.copy(t.ray).applyMatrix4(Xu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,_=d;p<_;p++){const g=l.getX(p);Oa.fromBufferAttribute(u,g),qu(Oa,g,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)Oa.fromBufferAttribute(u,p),qu(Oa,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qu(i,t,e,n,s,r,a){const o=Vl.distanceSqToPoint(i);if(o<e){const c=new P;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class gm extends Xe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mh extends Xe{constructor(t,e,n=os,s,r,a,o=vn,c=vn,l,h=Yr,u=1){if(h!==Yr&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Rd extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Cd extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new P,h=new lt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cd(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class No extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],g=n/2;let m=0;M(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function M(){const v=new P,R=new P;let T=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const b=[],S=L/r,I=S*(e-t)+t;for(let U=0;U<=s;U++){const V=U/s,D=V*c+o,H=Math.sin(D),F=Math.cos(D);R.x=I*H,R.y=-S*n+g,R.z=I*F,u.push(R.x,R.y,R.z),v.set(H,A,F).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-S),b.push(p++)}_.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){const S=_[b][L],I=_[b+1][L],U=_[b+1][L+1],V=_[b][L+1];(t>0||b!==0)&&(h.push(S,I,V),T+=3),(e>0||b!==r-1)&&(h.push(I,U,V),T+=3)}l.addGroup(m,T,0),m+=T}function x(v){const R=p,T=new lt,A=new P;let L=0;const b=v===!0?t:e,S=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),p++;const I=p;for(let U=0;U<=s;U++){const D=U/s*c+o,H=Math.cos(D),F=Math.sin(D);A.x=b*F,A.y=g*S,A.z=b*H,u.push(A.x,A.y,A.z),f.push(0,S,0),T.x=H*.5+.5,T.y=F*.5*S+.5,d.push(T.x,T.y),p++}for(let U=0;U<s;U++){const V=R+U,D=I+U;v===!0?h.push(D,D+1,V):h.push(D+1,D,V),L+=3}l.addGroup(m,L,v===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sh extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new P,v=new P,R=new P;for(let T=0;T<e.length;T+=3)d(e[T+0],x),d(e[T+1],v),d(e[T+2],R),c(x,v,R,M)}function c(M,x,v,R){const T=R+1,A=[];for(let L=0;L<=T;L++){A[L]=[];const b=M.clone().lerp(v,L/T),S=x.clone().lerp(v,L/T),I=T-L;for(let U=0;U<=I;U++)U===0&&L===T?A[L][U]=b:A[L][U]=b.clone().lerp(S,U/I)}for(let L=0;L<T;L++)for(let b=0;b<2*(T-L)-1;b++){const S=Math.floor(b/2);b%2===0?(f(A[L][S+1]),f(A[L+1][S]),f(A[L][S])):(f(A[L][S+1]),f(A[L+1][S+1]),f(A[L+1][S]))}}function l(M){const x=new P;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const M=new P;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=g(M)/2/Math.PI+.5,R=m(M)/Math.PI+.5;a.push(v,1-R)}p(),u()}function u(){for(let M=0;M<a.length;M+=6){const x=a[M+0],v=a[M+2],R=a[M+4],T=Math.max(x,v,R),A=Math.min(x,v,R);T>.9&&A<.1&&(x<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function p(){const M=new P,x=new P,v=new P,R=new P,T=new lt,A=new lt,L=new lt;for(let b=0,S=0;b<r.length;b+=9,S+=6){M.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),R.copy(M).add(x).add(v).divideScalar(3);const I=g(R);_(T,S+0,M,I),_(A,S+2,x,I),_(L,S+4,v,I)}}function _(M,x,v,R){R<0&&M.x===1&&(a[x]=M.x-1),v.x===0&&v.z===0&&(a[x]=R/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sh(t.vertices,t.indices,t.radius,t.details)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new lt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,s=[],r=[],a=[],o=new P,c=new ie;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class bh extends ii{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class _m extends bh{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const za=new P,bc=new wh,wc=new wh,Ec=new wh;class Mo extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),l=za);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),bc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,g),wc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,g),Ec.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),wc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ec.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(bc.calc(c),wc.calc(c),Ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yu(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function vm(i,t){const e=1-i;return e*e*t}function xm(i,t){return 2*(1-i)*i*t}function ym(i,t){return i*i*t}function zr(i,t,e,n){return vm(i,t)+xm(i,e)+ym(i,n)}function Mm(i,t){const e=1-i;return e*e*e*t}function Sm(i,t){const e=1-i;return 3*e*e*i*t}function bm(i,t){return 3*(1-i)*i*i*t}function wm(i,t){return i*i*i*t}function Br(i,t,e,n,s){return Mm(i,t)+Sm(i,e)+bm(i,n)+wm(i,s)}class Pd extends ii{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Em extends ii{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y),Br(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Id extends ii{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tm extends ii{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ld extends ii{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dd extends ii{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y),zr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ud extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yu(o,c.x,l.x,h.x,u.x),Yu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var So=Object.freeze({__proto__:null,ArcCurve:_m,CatmullRomCurve3:Mo,CubicBezierCurve:Pd,CubicBezierCurve3:Em,EllipseCurve:bh,LineCurve:Id,LineCurve3:Tm,QuadraticBezierCurve:Ld,QuadraticBezierCurve3:Dd,SplineCurve:Ud});class Am extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new So[s.type]().fromJSON(s))}return this}}class $u extends Am{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Id(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ld(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Pd(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ud(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new bh(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Eh extends $u{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new $u().fromJSON(s))}return this}}function Rm(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Nd(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Dm(i,t,r,e)),i.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Kr(r,a,e,o,c,l,0),a}function Nd(i,t,e,n,s){let r;if(s===Wm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ju(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ju(a/n|0,i[a],i[a+1],r);return r&&ar(r,r.next)&&(Qr(r),r=r.next),r}function cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||Re(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&zm(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Pm(i,n,s,r):Cm(i)){t.push(c.i,i.i,l.i),Qr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Im(cs(i),t),Kr(i,t,e,n,s,r,2)):a===2&&Lm(i,t,e,n,s,r):Kr(cs(i),t,e,n,s,r,1);break}}}function Cm(i){const t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ir(s,o,r,c,a,l,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Pm(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Re(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),_=Math.max(o,c,l),g=Math.max(h,u,f),m=Hl(d,p,t,e,n),M=Hl(_,g,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=m&&v&&v.z<=M;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Ir(o,h,c,u,l,f,x.x,x.y)&&Re(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ir(o,h,c,u,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Ir(o,h,c,u,l,f,x.x,x.y)&&Re(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ir(o,h,c,u,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Im(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ar(n,s)&&Od(n,e,e.next,s)&&Zr(n,s)&&Zr(s,n)&&(t.push(n.i,e.i,s.i),Qr(e),Qr(e.next),e=i=s),e=e.next}while(e!==i);return cs(e)}function Lm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vm(a,o)){let c=zd(a,o);a=cs(a,a.next),c=cs(c,c.next),Kr(a,t,e,n,s,r,0),Kr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Dm(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Nd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(km(l))}s.sort(Um);for(let r=0;r<s.length;r++)e=Nm(s[r],e);return e}function Um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Nm(i,t){const e=Fm(i,t);if(!e)return t;const n=zd(e,i);return cs(n,n.next),cs(e,e.next)}function Fm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(ar(i,e))return e;do{if(ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Fd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Zr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Om(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Om(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function zm(i,t,e,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bm(s)}function Bm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function km(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ir(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Fd(i,t,e,n,s,r,a,o)}function Vm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hm(i,t)&&(Zr(i,t)&&Zr(t,i)&&Gm(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||ar(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ar(i,t){return i.x===t.x&&i.y===t.y}function Od(i,t,e,n){const s=ka(Re(i,t,e)),r=ka(Re(i,t,n)),a=ka(Re(e,n,i)),o=ka(Re(e,n,t));return!!(s!==r&&a!==o||s===0&&Ba(i,e,t)||r===0&&Ba(i,n,t)||a===0&&Ba(e,i,n)||o===0&&Ba(e,t,n))}function Ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ka(i){return i>0?1:i<0?-1:0}function Hm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function Gm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zd(i,t){const e=Gl(i.i,i.x,i.y),n=Gl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ju(i,t,e,n){const s=Gl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Xm{static triangulate(t,e,n=2){return Rm(t,e,n)}}class ks{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ks.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ju(t),Ku(n,t);let a=t.length;e.forEach(Ju);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Ku(n,e[c]);const o=Xm.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Ju(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Fo extends Le{constructor(t=new Eh([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:qm;let x,v=!1,R,T,A,L;m&&(x=m.getSpacedPoints(h),v=!0,f=!1,R=m.computeFrenetFrames(h,!1),T=new P,A=new P,L=new P),f||(g=0,d=0,p=0,_=0);const b=o.extractPoints(l);let S=b.shape;const I=b.holes;if(!ks.isClockWise(S)){S=S.reverse();for(let G=0,Z=I.length;G<Z;G++){const $=I[G];ks.isClockWise($)&&(I[G]=$.reverse())}}function V(G){const $=10000000000000001e-36;let Q=G[0];for(let ft=1;ft<=G.length;ft++){const ot=ft%G.length,dt=G[ot],$t=dt.x-Q.x,Vt=dt.y-Q.y,E=$t*$t+Vt*Vt,y=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(Q.x),Math.abs(Q.y)),O=$*y*y;if(E<=O){G.splice(ot,1),ft--;continue}Q=dt}}V(S),I.forEach(V);const D=I.length,H=S;for(let G=0;G<D;G++){const Z=I[G];S=S.concat(Z)}function F(G,Z,$){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(Z,$)}const j=S.length;function k(G,Z,$){let Q,ft,ot;const dt=G.x-Z.x,$t=G.y-Z.y,Vt=$.x-G.x,E=$.y-G.y,y=dt*dt+$t*$t,O=dt*E-$t*Vt;if(Math.abs(O)>Number.EPSILON){const q=Math.sqrt(y),st=Math.sqrt(Vt*Vt+E*E),W=Z.x-$t/q,At=Z.y+dt/q,pt=$.x-E/st,Ct=$.y+Vt/st,Pt=((pt-W)*E-(Ct-At)*Vt)/(dt*E-$t*Vt);Q=W+dt*Pt-G.x,ft=At+$t*Pt-G.y;const ct=Q*Q+ft*ft;if(ct<=2)return new lt(Q,ft);ot=Math.sqrt(ct/2)}else{let q=!1;dt>Number.EPSILON?Vt>Number.EPSILON&&(q=!0):dt<-Number.EPSILON?Vt<-Number.EPSILON&&(q=!0):Math.sign($t)===Math.sign(E)&&(q=!0),q?(Q=-$t,ft=dt,ot=Math.sqrt(y)):(Q=dt,ft=$t,ot=Math.sqrt(y/2))}return new lt(Q/ot,ft/ot)}const rt=[];for(let G=0,Z=H.length,$=Z-1,Q=G+1;G<Z;G++,$++,Q++)$===Z&&($=0),Q===Z&&(Q=0),rt[G]=k(H[G],H[$],H[Q]);const at=[];let vt,Et=rt.concat();for(let G=0,Z=D;G<Z;G++){const $=I[G];vt=[];for(let Q=0,ft=$.length,ot=ft-1,dt=Q+1;Q<ft;Q++,ot++,dt++)ot===ft&&(ot=0),dt===ft&&(dt=0),vt[Q]=k($[Q],$[ot],$[dt]);at.push(vt),Et=Et.concat(vt)}let zt;if(g===0)zt=ks.triangulateShape(H,I);else{const G=[],Z=[];for(let $=0;$<g;$++){const Q=$/g,ft=d*Math.cos(Q*Math.PI/2),ot=p*Math.sin(Q*Math.PI/2)+_;for(let dt=0,$t=H.length;dt<$t;dt++){const Vt=F(H[dt],rt[dt],ot);ht(Vt.x,Vt.y,-ft),Q===0&&G.push(Vt)}for(let dt=0,$t=D;dt<$t;dt++){const Vt=I[dt];vt=at[dt];const E=[];for(let y=0,O=Vt.length;y<O;y++){const q=F(Vt[y],vt[y],ot);ht(q.x,q.y,-ft),Q===0&&E.push(q)}Q===0&&Z.push(E)}}zt=ks.triangulateShape(G,Z)}const Yt=zt.length,Xt=p+_;for(let G=0;G<j;G++){const Z=f?F(S[G],Et[G],Xt):S[G];v?(A.copy(R.normals[0]).multiplyScalar(Z.x),T.copy(R.binormals[0]).multiplyScalar(Z.y),L.copy(x[0]).add(A).add(T),ht(L.x,L.y,L.z)):ht(Z.x,Z.y,0)}for(let G=1;G<=h;G++)for(let Z=0;Z<j;Z++){const $=f?F(S[Z],Et[Z],Xt):S[Z];v?(A.copy(R.normals[G]).multiplyScalar($.x),T.copy(R.binormals[G]).multiplyScalar($.y),L.copy(x[G]).add(A).add(T),ht(L.x,L.y,L.z)):ht($.x,$.y,u/h*G)}for(let G=g-1;G>=0;G--){const Z=G/g,$=d*Math.cos(Z*Math.PI/2),Q=p*Math.sin(Z*Math.PI/2)+_;for(let ft=0,ot=H.length;ft<ot;ft++){const dt=F(H[ft],rt[ft],Q);ht(dt.x,dt.y,u+$)}for(let ft=0,ot=I.length;ft<ot;ft++){const dt=I[ft];vt=at[ft];for(let $t=0,Vt=dt.length;$t<Vt;$t++){const E=F(dt[$t],vt[$t],Q);v?ht(E.x,E.y+x[h-1].y,x[h-1].x+$):ht(E.x,E.y,u+$)}}}J(),tt();function J(){const G=s.length/3;if(f){let Z=0,$=j*Z;for(let Q=0;Q<Yt;Q++){const ft=zt[Q];xt(ft[2]+$,ft[1]+$,ft[0]+$)}Z=h+g*2,$=j*Z;for(let Q=0;Q<Yt;Q++){const ft=zt[Q];xt(ft[0]+$,ft[1]+$,ft[2]+$)}}else{for(let Z=0;Z<Yt;Z++){const $=zt[Z];xt($[2],$[1],$[0])}for(let Z=0;Z<Yt;Z++){const $=zt[Z];xt($[0]+j*h,$[1]+j*h,$[2]+j*h)}}n.addGroup(G,s.length/3-G,0)}function tt(){const G=s.length/3;let Z=0;K(H,Z),Z+=H.length;for(let $=0,Q=I.length;$<Q;$++){const ft=I[$];K(ft,Z),Z+=ft.length}n.addGroup(G,s.length/3-G,1)}function K(G,Z){let $=G.length;for(;--$>=0;){const Q=$;let ft=$-1;ft<0&&(ft=G.length-1);for(let ot=0,dt=h+g*2;ot<dt;ot++){const $t=j*ot,Vt=j*(ot+1),E=Z+Q+$t,y=Z+ft+$t,O=Z+ft+Vt,q=Z+Q+Vt;kt(E,y,O,q)}}}function ht(G,Z,$){c.push(G),c.push(Z),c.push($)}function xt(G,Z,$){se(G),se(Z),se($);const Q=s.length/3,ft=M.generateTopUV(n,s,Q-3,Q-2,Q-1);C(ft[0]),C(ft[1]),C(ft[2])}function kt(G,Z,$,Q){se(G),se(Z),se(Q),se(Z),se($),se(Q);const ft=s.length/3,ot=M.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);C(ot[0]),C(ot[1]),C(ot[3]),C(ot[1]),C(ot[2]),C(ot[3])}function se(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function C(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ym(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new So[s.type]().fromJSON(s)),new Fo(n,t.options)}}const qm={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new lt(r,a),new lt(o,c),new lt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new lt(a,1-c),new lt(l,1-u),new lt(f,1-p),new lt(_,1-m)]:[new lt(o,1-c),new lt(h,1-u),new lt(d,1-p),new lt(g,1-m)]}};function Ym(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Bd extends Sh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bd(t.radius,t.detail)}}class Oo extends Le{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new P,f=new lt,d=new P,p=new P,_=new P;let g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let M=0;M<=e;M++){const x=n+M*h*s,v=Math.sin(x),R=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*R,a.push(u.x,u.y,u.z),f.x=M/e,f.y=T/(t.length-1),o.push(f.x,f.y);const A=c[3*T+0]*v,L=c[3*T+1],b=c[3*T+0]*R;l.push(A,L,b)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const v=x+M*t.length,R=v,T=v+t.length,A=v+t.length+1,L=v+1;r.push(R,T,L),r.push(A,L,T)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.points,t.segments,t.phiStart,t.phiLength)}}class xn extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const M=m*f-a;for(let x=0;x<l;x++){const v=x*u-r;p.push(v,-M,0),_.push(0,0,1),g.push(x/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const x=M+l*m,v=M+l*(m+1),R=M+1+l*(m+1),T=M+1+l*m;d.push(x,v,T),d.push(v,R,T)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.widthSegments,t.heightSegments)}}class zo extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const M=[],x=m/n;let v=0;m===0&&a===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const T=R/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+x*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(T+v,1-x),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const x=h[m][M+1],v=h[m][M],R=h[m+1][M],T=h[m+1][M+1];(m!==0||a>0)&&d.push(x,v,T),(m!==n-1||c<Math.PI)&&d.push(v,R,T)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class aa extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,M=(s+1)*d+p;a.push(_,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bo extends Le{constructor(t=new Dd(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,c=new P,l=new lt;let h=new P;const u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function _(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),M(),m()}function g(x){h=t.getPointAt(x/e,h);const v=a.normals[x],R=a.binormals[x];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,L=Math.sin(A),b=-Math.cos(A);c.x=b*v.x+L*R.x,c.y=b*v.y+L*R.y,c.z=b*v.z+L*R.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const R=(s+1)*(x-1)+(v-1),T=(s+1)*x+(v-1),A=(s+1)*x+v,L=(s+1)*(x-1)+v;p.push(R,T,L),p.push(T,A,L)}}function M(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bo(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class nn extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class JM extends nn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class kd extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $m extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=a0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jm extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Va(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Km(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Zu(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=i[o+c]}return s}function Vd(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}class ko{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Zm extends ko{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ou:r=t,o=2*e-n;break;case cu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ou:a=t,c=2*n-e;break;case cu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,M=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,x=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+M*a[l+R]+x*a[c+R]+v*a[u+R];return r}}class Qm extends ko{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}}class tg extends ko{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Yn{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Va(e,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Va(t.times,Array),values:Va(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zm(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case Bl:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Jm(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{const u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Bl;class ur extends Yn{constructor(t,e,n){super(t,e,n)}}ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=mo;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class Hd extends Yn{constructor(t,e,n,s){super(t,e,n,s)}}Hd.prototype.ValueTypeName="color";class bo extends Yn{constructor(t,e,n,s){super(t,e,n,s)}}bo.prototype.ValueTypeName="number";class eg extends ko{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e);let l=t*o;for(let h=l+o;l!==h;l+=4)hr.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Vo extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new eg(this.times,this.values,this.getValueSize(),t)}}Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;class fr extends Yn{constructor(t,e,n){super(t,e,n)}}fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=mo;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;class wo extends Yn{constructor(t,e,n,s){super(t,e,n,s)}}wo.prototype.ValueTypeName="vector";class KM{constructor(t="",e=-1,n=[],s=i0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=In(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(ig(n[a]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Km(c);c=Zu(c,1,h),l=Zu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new bo(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,_){if(d.length!==0){const g=[],m=[];Vd(d,g,m,p),g.length!==0&&_.push(new u(f,g,m))}},s=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let _=0;_<f[p].morphTargets.length;_++)d[f[p].morphTargets[_]]=-1;for(const _ in d){const g=[],m=[];for(let M=0;M!==f[p].morphTargets.length;++M){const x=f[p];g.push(x.time),m.push(x.morphTarget===_?1:0)}s.push(new bo(".morphTargetInfluence["+_+"]",g,m))}c=d.length*a}else{const d=".bones["+e[u].name+"]";n(wo,d+".position",f,"pos",s),n(Vo,d+".quaternion",f,"rot",s),n(wo,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function ng(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bo;case"vector":case"vector2":case"vector3":case"vector4":return wo;case"color":return Hd;case"quaternion":return Vo;case"bool":case"boolean":return ur;case"string":return fr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ig(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=ng(i.type);if(i.times===void 0){const e=[],n=[];Vd(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const gi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class sg{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const rg=new sg;class oa{constructor(t){this.manager=t!==void 0?t:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}oa.DEFAULT_MATERIAL_NAME="__DEFAULT";const hi={};class ag extends Error{constructor(t,e){super(t),this.response=e}}class ZM extends oa{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=gi.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(hi[t]!==void 0){hi[t].push({onLoad:e,onProgress:n,onError:s});return}hi[t]=[],hi[t].push({onLoad:e,onProgress:n,onError:s});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=hi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const g=new ReadableStream({start(m){M();function M(){u.read().then(({done:x,value:v})=>{if(x)m.close();else{_+=v.byteLength;const R=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let T=0,A=h.length;T<A;T++){const L=h[T];L.onProgress&&L.onProgress(R)}m.enqueue(v),M()}},x=>{m.error(x)})}}});return new Response(g)}else throw new ag(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{gi.add(`file:${t}`,l);const h=hi[t];delete hi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=hi[t];if(h===void 0)throw this.manager.itemError(t),l;delete hi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ds=new WeakMap;class og extends oa{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=gi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ds.get(a);u===void 0&&(u=[],Ds.set(a,u)),u.push({onLoad:e,onError:s})}return a}const o=jr("img");function c(){h(),e&&e(this);const u=Ds.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Ds.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),gi.remove(`image:${t}`);const f=Ds.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Ds.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gi.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class QM extends oa{constructor(t){super(t)}load(t,e,n,s){const r=new Xe,a=new og(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ho extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gd extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tc=new ie,Qu=new P,tf=new P;class Th{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yh,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class cg extends Th{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=sr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class tS extends Ho{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new cg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ef=new ie,Er=new P,Ac=new P;class lg extends Th{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(t.matrixWorld),n.position.copy(Er),Ac.copy(n.position),Ac.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ac),n.updateMatrixWorld(),s.makeTranslation(-Er.x,-Er.y,-Er.z),ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef,n.coordinateSystem,n.reversedDepth)}}class Ah extends Ho{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Rh extends Md{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class hg extends Th{constructor(){super(new Rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wl extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new hg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class eS{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Rc=new WeakMap;class nS extends oa{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=gi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{if(Rc.has(a)===!0)s&&s(Rc.get(a)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(l),r.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),Rc.set(c,l),gi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});gi.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class ug extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ch="\\[\\]\\.:\\/",fg=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",dg="[^"+Ch.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Ph),mg=/(WCOD+)?/.source.replace("WCOD",dg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),vg=new RegExp("^"+pg+mg+gg+_g+"$"),xg=["material","materials","bones","map"];class yg{constructor(t,e,n){const s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ve{constructor(t,e,n){this.path=e,this.parsedPath=n||ve.parseTrackName(e),this.node=ve.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ve.Composite(t,e,n):new ve(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){const e=vg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=ve.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[s];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ve.Composite=yg;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function nf(i,t,e,n){const s=Mg(n);switch(e){case hd:return i*t;case fh:return i*t/s.components*s.byteLength;case dh:return i*t/s.components*s.byteLength;case fd:return i*t*2/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case ud:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case mh:return i*t*4/s.components*s.byteLength;case Qa:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ol:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mg(i){switch(i){case ei:case ad:return{byteLength:1,components:1};case Xr:case od:case sa:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case os:case lh:case zn:return{byteLength:4,components:1};case cd:case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ah}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ah);function Wd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sg(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qg=`#define PI 3.141592653589793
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
} // validated`,Yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",t_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h_=`#ifdef USE_GRADIENTMAP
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
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p_=`uniform bool receiveShadow;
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
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y_=`PhysicalMaterial material;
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
#endif`,M_=`struct PhysicalMaterial {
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
}`,S_=`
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L_=`#if defined( USE_POINTS_UV )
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
#endif`,D_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`#ifdef USE_MORPHTARGETS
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
#endif`,B_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X_=`#ifdef USE_NORMALMAP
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
#endif`,q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,P1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,z1=`#define LAMBERT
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
}`,B1=`#define LAMBERT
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
}`,k1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,H1=`#define NORMAL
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
}`,G1=`#define NORMAL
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
}`,W1=`#define PHONG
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
}`,X1=`#define PHONG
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
}`,q1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,$1=`#define TOON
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
}`,j1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,K1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,ev=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:bg,alphahash_pars_fragment:wg,alphamap_fragment:Eg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Rg,aomap_fragment:Cg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Dg,beginnormal_vertex:Ug,bsdfs:Ng,iridescence_fragment:Fg,bumpmap_pars_fragment:Og,clipping_planes_fragment:zg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Vg,color_fragment:Hg,color_pars_fragment:Gg,color_pars_vertex:Wg,color_vertex:Xg,common:qg,cube_uv_reflection_fragment:Yg,defaultnormal_vertex:$g,displacementmap_pars_vertex:jg,displacementmap_vertex:Jg,emissivemap_fragment:Kg,emissivemap_pars_fragment:Zg,colorspace_fragment:Qg,colorspace_pars_fragment:t_,envmap_fragment:e_,envmap_common_pars_fragment:n_,envmap_pars_fragment:i_,envmap_pars_vertex:s_,envmap_physical_pars_fragment:m_,envmap_vertex:r_,fog_vertex:a_,fog_pars_vertex:o_,fog_fragment:c_,fog_pars_fragment:l_,gradientmap_pars_fragment:h_,lightmap_pars_fragment:u_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:d_,lights_pars_begin:p_,lights_toon_fragment:g_,lights_toon_pars_fragment:__,lights_phong_fragment:v_,lights_phong_pars_fragment:x_,lights_physical_fragment:y_,lights_physical_pars_fragment:M_,lights_fragment_begin:S_,lights_fragment_maps:b_,lights_fragment_end:w_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:R_,map_fragment:C_,map_pars_fragment:P_,map_particle_fragment:I_,map_particle_pars_fragment:L_,metalnessmap_fragment:D_,metalnessmap_pars_fragment:U_,morphinstance_vertex:N_,morphcolor_vertex:F_,morphnormal_vertex:O_,morphtarget_pars_vertex:z_,morphtarget_vertex:B_,normal_fragment_begin:k_,normal_fragment_maps:V_,normal_pars_fragment:H_,normal_pars_vertex:G_,normal_vertex:W_,normalmap_pars_fragment:X_,clearcoat_normal_fragment_begin:q_,clearcoat_normal_fragment_maps:Y_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:j_,opaque_fragment:J_,packing:K_,premultiplied_alpha_fragment:Z_,project_vertex:Q_,dithering_fragment:t1,dithering_pars_fragment:e1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:s1,shadowmap_pars_vertex:r1,shadowmap_vertex:a1,shadowmask_pars_fragment:o1,skinbase_vertex:c1,skinning_pars_vertex:l1,skinning_vertex:h1,skinnormal_vertex:u1,specularmap_fragment:f1,specularmap_pars_fragment:d1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:_1,uv_pars_fragment:v1,uv_pars_vertex:x1,uv_vertex:y1,worldpos_vertex:M1,background_vert:S1,background_frag:b1,backgroundCube_vert:w1,backgroundCube_frag:E1,cube_vert:T1,cube_frag:A1,depth_vert:R1,depth_frag:C1,distanceRGBA_vert:P1,distanceRGBA_frag:I1,equirect_vert:L1,equirect_frag:D1,linedashed_vert:U1,linedashed_frag:N1,meshbasic_vert:F1,meshbasic_frag:O1,meshlambert_vert:z1,meshlambert_frag:B1,meshmatcap_vert:k1,meshmatcap_frag:V1,meshnormal_vert:H1,meshnormal_frag:G1,meshphong_vert:W1,meshphong_frag:X1,meshphysical_vert:q1,meshphysical_frag:Y1,meshtoon_vert:$1,meshtoon_frag:j1,points_vert:J1,points_frag:K1,shadow_vert:Z1,shadow_frag:Q1,sprite_vert:tv,sprite_frag:ev},bt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Kn={basic:{uniforms:tn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:tn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:tn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:tn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:tn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:tn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:tn([bt.points,bt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:tn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:tn([bt.common,bt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:tn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:tn([bt.sprite,bt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:tn([bt.common,bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:tn([bt.lights,bt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Kn.physical={uniforms:tn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Ha={r:0,b:0,g:0},Xi=new Vn,nv=new ie;function iv(i,t,e,n,s,r,a){const o=new Wt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const R=p(x);R===null?m(o,c):R&&R.isColor&&(m(R,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,v){const R=p(v);R&&(R.isCubeTexture||R.mapping===Do)?(h===void 0&&(h=new Oe(new ds(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:rr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xi.copy(v.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(Xi)),h.material.toneMapped=le.getTransfer(R.colorSpace)!==_e,(u!==R||f!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Oe(new xn(2,2),new Hn({name:"BackgroundMaterial",uniforms:rr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=le.getTransfer(R.colorSpace)!==_e,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(Ha,yd(i)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,v,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),c=v,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(o,c)},render:_,addToRenderList:g,dispose:M}}function sv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(S,I,U,V,D){let H=!1;const F=u(V,U,I);r!==F&&(r=F,l(r.object)),H=d(S,V,U,D),H&&p(S,V,U,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(S,I,U,V),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,U){const V=U.wireframe===!0;let D=n[S.id];D===void 0&&(D={},n[S.id]=D);let H=D[I.id];H===void 0&&(H={},D[I.id]=H);let F=H[V];return F===void 0&&(F=f(c()),H[V]=F),F}function f(S){const I=[],U=[],V=[];for(let D=0;D<e;D++)I[D]=0,U[D]=0,V[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:V,object:S,attributes:{},index:null}}function d(S,I,U,V){const D=r.attributes,H=I.attributes;let F=0;const j=U.getAttributes();for(const k in j)if(j[k].location>=0){const at=D[k];let vt=H[k];if(vt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;F++}return r.attributesNum!==F||r.index!==V}function p(S,I,U,V){const D={},H=I.attributes;let F=0;const j=U.getAttributes();for(const k in j)if(j[k].location>=0){let at=H[k];at===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));const vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),D[k]=vt,F++}r.attributes=D,r.attributesNum=F,r.index=V}function _(){const S=r.newAttributes;for(let I=0,U=S.length;I<U;I++)S[I]=0}function g(S){m(S,0)}function m(S,I){const U=r.newAttributes,V=r.enabledAttributes,D=r.attributeDivisors;U[S]=1,V[S]===0&&(i.enableVertexAttribArray(S),V[S]=1),D[S]!==I&&(i.vertexAttribDivisor(S,I),D[S]=I)}function M(){const S=r.newAttributes,I=r.enabledAttributes;for(let U=0,V=I.length;U<V;U++)I[U]!==S[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function x(S,I,U,V,D,H,F){F===!0?i.vertexAttribIPointer(S,I,U,D,H):i.vertexAttribPointer(S,I,U,V,D,H)}function v(S,I,U,V){_();const D=V.attributes,H=U.getAttributes(),F=I.defaultAttributeValues;for(const j in H){const k=H[j];if(k.location>=0){let rt=D[j];if(rt===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const at=rt.normalized,vt=rt.itemSize,Et=t.get(rt);if(Et===void 0)continue;const zt=Et.buffer,Yt=Et.type,Xt=Et.bytesPerElement,J=Yt===i.INT||Yt===i.UNSIGNED_INT||rt.gpuType===lh;if(rt.isInterleavedBufferAttribute){const tt=rt.data,K=tt.stride,ht=rt.offset;if(tt.isInstancedInterleavedBuffer){for(let xt=0;xt<k.locationSize;xt++)m(k.location+xt,tt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<k.locationSize;xt++)g(k.location+xt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let xt=0;xt<k.locationSize;xt++)x(k.location+xt,vt/k.locationSize,Yt,at,K*Xt,(ht+vt/k.locationSize*xt)*Xt,J)}else{if(rt.isInstancedBufferAttribute){for(let tt=0;tt<k.locationSize;tt++)m(k.location+tt,rt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let tt=0;tt<k.locationSize;tt++)g(k.location+tt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let tt=0;tt<k.locationSize;tt++)x(k.location+tt,vt/k.locationSize,Yt,at,vt*Xt,vt/k.locationSize*tt*Xt,J)}}else if(F!==void 0){const at=F[j];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(k.location,at);break;case 3:i.vertexAttrib3fv(k.location,at);break;case 4:i.vertexAttrib4fv(k.location,at);break;default:i.vertexAttrib1fv(k.location,at)}}}}M()}function R(){L();for(const S in n){const I=n[S];for(const U in I){const V=I[U];for(const D in V)h(V[D].object),delete V[D];delete I[U]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const I=n[S.id];for(const U in I){const V=I[U];for(const D in V)h(V[D].object),delete V[D];delete I[U]}delete n[S.id]}function A(S){for(const I in n){const U=n[I];if(U[S.id]===void 0)continue;const V=U[S.id];for(const D in V)h(V[D].object),delete V[D];delete U[S.id]}}function L(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function rv(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*f[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function av(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Cn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===sa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ei&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zn&&!L)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:R,maxSamples:T}}function ov(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ji,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,x=M*4;let v=m.clippingState||null;c.value=v,v=h(p,f,x,d);for(let R=0;R!==x;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=d+_*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,v=d;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function cv(i){let t=new WeakMap;function e(a,o){return o===cl?a.mapping=er:o===ll&&(a.mapping=nr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===cl||o===ll)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new nm(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Vs=4,sf=[.125,.215,.35,.446,.526,.582],Qi=20,Cc=new Rh,rf=new Wt;let Pc=null,Ic=0,Lc=0,Dc=!1;const Ji=(1+Math.sqrt(5))/2,Us=1/Ji,af=[new P(-Ji,Us,0),new P(Ji,Us,0),new P(-Us,0,Ji),new P(Us,0,Ji),new P(0,Ji,-Us),new P(0,Ji,Us),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],lv=new P;class of{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=lv}=r;Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pc,Ic,Lc),this._renderer.xr.enabled=Dc,t.scissorTest=!1,Ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:sa,format:Cn,colorSpace:ir,depthBuffer:!1},s=cf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hv(r)),this._blurMaterial=uv(r,t,e)}return s}_compileMaterial(t){const e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,Cc)}_sceneToCubeUV(t,e,n,s,r){const c=new rn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(rf),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new qn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Oe(new ds,_);let m=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,m=!0):(_.color.copy(rf),m=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const R=this._cubeSize;Ga(s,v*R,x>2?R:0,R,R),u.setRenderTarget(s),m&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Ga(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Cc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=af[(s-r-1)%af.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Oe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Qi-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):Qi;g>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qi}`);const m=[];let M=0;for(let A=0;A<Qi;++A){const L=A/_,b=Math.exp(-L*L/2);m.push(b),A===0?M+=b:A<g&&(M+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;const v=this._sizeLods[s],R=3*v*(s>x-Vs?s-x+Vs:0),T=4*(this._cubeSize-v);Ga(e,R,T,3*v,2*v),c.setRenderTarget(e),c.render(u,Cc)}}function hv(i){const t=[],e=[],n=[];let s=i;const r=i-Vs+1+sf.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Vs?c=sf[a-i+Vs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,_=3,g=2,m=1,M=new Float32Array(_*p*d),x=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,L=T>2?0:-1,b=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];M.set(b,_*p*T),x.set(f,g*p*T);const S=[T,T,T,T,T,T];v.set(S,m*p*T)}const R=new Le;R.setAttribute("position",new cn(M,_)),R.setAttribute("uv",new cn(x,g)),R.setAttribute("faceIndex",new cn(v,m)),t.push(R),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cf(i,t,e){const n=new Fi(i,t,e);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function uv(i,t,e){const n=new Float32Array(Qi),s=new P(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function lf(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function hf(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function fv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===cl||c===ll,h=c===er||c===nr;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new of(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new of(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function dv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,p=u.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let x=0,v=M.length;x<v;x+=3){const R=M[x+0],T=M[x+1],A=M[x+2];f.push(R,T,T,A,A,R)}}else if(p!==void 0){const M=p.array;_=p.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const R=x+0,T=x+1,A=x+2;f.push(R,T,T,A,A,R)}}else return;const g=new(pd(f)?xd:vd)(f,1);g.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function mv(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,_){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/a,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*_[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,t,e){const n=new WeakMap,s=new he;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const T=new Float32Array(v*R*4*u),A=new md(T,v,R,u);A.type=zn,A.needsUpdate=!0;const L=x*4;for(let S=0;S<u;S++){const I=g[S],U=m[S],V=M[S],D=v*R*4*S;for(let H=0;H<I.count;H++){const F=H*L;d===!0&&(s.fromBufferAttribute(I,H),T[D+F+0]=s.x,T[D+F+1]=s.y,T[D+F+2]=s.z,T[D+F+3]=0),p===!0&&(s.fromBufferAttribute(U,H),T[D+F+4]=s.x,T[D+F+5]=s.y,T[D+F+6]=s.z,T[D+F+7]=0),_===!0&&(s.fromBufferAttribute(V,H),T[D+F+8]=s.x,T[D+F+9]=s.y,T[D+F+10]=s.z,T[D+F+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new lt(v,R)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vv(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Xd=new Xe,uf=new Mh(1,1),qd=new md,Yd=new B0,$d=new Sd,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function dr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Go(i,t){let e=df[t];e===void 0&&(e=new Int32Array(t),df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function bv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),Be(e,n)}}function wv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,n))return;mf.set(n),i.uniformMatrix3fv(this.addr,!1,mf),Be(e,n)}}function Ev(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,n))return;pf.set(n),i.uniformMatrix4fv(this.addr,!1,pf),Be(e,n)}}function Tv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function Pv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Dv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Uv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uf.compareFunction=dd,r=uf):r=Xd,e.setTexture2D(t||r,s)}function Nv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yd,s)}function Fv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$d,s)}function Ov(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qd,s)}function zv(i){switch(i){case 5126:return xv;case 35664:return yv;case 35665:return Mv;case 35666:return Sv;case 35674:return bv;case 35675:return wv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Bv(i,t){i.uniform1fv(this.addr,t)}function kv(i,t){const e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function Vv(i,t){const e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function Hv(i,t){const e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function Gv(i,t){const e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wv(i,t){const e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xv(i,t){const e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qv(i,t){i.uniform1iv(this.addr,t)}function Yv(i,t){i.uniform2iv(this.addr,t)}function $v(i,t){i.uniform3iv(this.addr,t)}function jv(i,t){i.uniform4iv(this.addr,t)}function Jv(i,t){i.uniform1uiv(this.addr,t)}function Kv(i,t){i.uniform2uiv(this.addr,t)}function Zv(i,t){i.uniform3uiv(this.addr,t)}function Qv(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){const n=this.cache,s=t.length,r=Go(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xd,r[a])}function ex(i,t,e){const n=this.cache,s=t.length,r=Go(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yd,r[a])}function nx(i,t,e){const n=this.cache,s=t.length,r=Go(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||$d,r[a])}function ix(i,t,e){const n=this.cache,s=t.length,r=Go(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qd,r[a])}function sx(i){switch(i){case 5126:return Bv;case 35664:return kv;case 35665:return Vv;case 35666:return Hv;case 35674:return Gv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return $v;case 35669:case 35673:return jv;case 5125:return Jv;case 36294:return Kv;case 36295:return Zv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class rx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zv(e.type)}}class ax{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}}class ox{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Uc=/(\w+)(\])?(\[|\.)?/g;function _f(i,t){i.seq.push(t),i.map[t.id]=t}function cx(i,t,e){const n=i.name,s=n.length;for(Uc.lastIndex=0;;){const r=Uc.exec(n),a=Uc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){_f(e,l===void 0?new rx(o,i,t):new ax(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ox(o),_f(e,u)),e=u}}}class io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);cx(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function vf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const lx=37297;let hx=0;function ux(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const xf=new te;function fx(i){le._getMatrix(xf,le.workingColorSpace,i);const t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ux(i.getShaderSource(t),o)}else return r}function dx(i,t){const e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(i,t){let e;switch(t){case $p:e="Linear";break;case jp:e="Reinhard";break;case Jp:e="Cineon";break;case Kp:e="ACESFilmic";break;case Qp:e="AgX";break;case t0:e="Neutral";break;case Zp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wa=new P;function mx(){le.getLuminanceCoefficients(Wa);const i=Wa.x.toFixed(4),t=Wa.y.toFixed(4),e=Wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function _x(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lr(i){return i!==""}function Mf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(i){return i.replace(xx,Mx)}const yx=new Map;function Mx(i,t){let e=ee[t];if(e===void 0){const n=yx.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xl(e)}const Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(Sx,bx)}function bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ap?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Ex(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nr&&(t="ENVMAP_MODE_REFRACTION"),t}function Ax(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ch:t="ENVMAP_BLENDING_MULTIPLY";break;case qp:t="ENVMAP_BLENDING_MIX";break;case Yp:t="ENVMAP_BLENDING_ADD";break}return t}function Rx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=wx(e),l=Ex(e),h=Tx(e),u=Ax(e),f=Rx(e),d=gx(e),p=_x(r),_=s.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Lr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Lr).join(`
`),m.length>0&&(m+=`
`)):(g=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),m=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?ee.tonemapping_pars_fragment:"",e.toneMapping!==Li?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Xl(a),a=Mf(a,e),a=Sf(a,e),o=Xl(o),o=Mf(o,e),o=Sf(o,e),a=bf(a),o=bf(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=M+g+a,v=M+m+o,R=vf(s,s.VERTEX_SHADER,x),T=vf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(I){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(R)||"",D=s.getShaderInfoLog(T)||"",H=U.trim(),F=V.trim(),j=D.trim();let k=!0,rt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,T);else{const at=yf(s,R,"vertex"),vt=yf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+at+`
`+vt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||j==="")&&(rt=!1);rt&&(I.diagnostics={runnable:k,programLog:H,vertexShader:{log:F,prefix:g},fragmentShader:{log:j,prefix:m}})}s.deleteShader(R),s.deleteShader(T),L=new io(s,_),b=vx(s,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,lx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}let Px=0;class Ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lx(t),e.set(t,n)),n}}class Lx{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}}function Dx(i,t,e,n,s,r,a){const o=new gd,c=new Ix,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,I,U,V){const D=U.fog,H=V.geometry,F=b.isMeshStandardMaterial?U.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),k=j&&j.mapping===Do?j.image.height:null,rt=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vt=at!==void 0?at.length:0;let Et=0;H.morphAttributes.position!==void 0&&(Et=1),H.morphAttributes.normal!==void 0&&(Et=2),H.morphAttributes.color!==void 0&&(Et=3);let zt,Yt,Xt,J;if(rt){const fe=Kn[rt];zt=fe.vertexShader,Yt=fe.fragmentShader}else zt=b.vertexShader,Yt=b.fragmentShader,c.update(b),Xt=c.getVertexShaderID(b),J=c.getFragmentShaderID(b);const tt=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),ht=V.isInstancedMesh===!0,xt=V.isBatchedMesh===!0,kt=!!b.map,se=!!b.matcap,C=!!j,G=!!b.aoMap,Z=!!b.lightMap,$=!!b.bumpMap,Q=!!b.normalMap,ft=!!b.displacementMap,ot=!!b.emissiveMap,dt=!!b.metalnessMap,$t=!!b.roughnessMap,Vt=b.anisotropy>0,E=b.clearcoat>0,y=b.dispersion>0,O=b.iridescence>0,q=b.sheen>0,st=b.transmission>0,W=Vt&&!!b.anisotropyMap,At=E&&!!b.clearcoatMap,pt=E&&!!b.clearcoatNormalMap,Ct=E&&!!b.clearcoatRoughnessMap,Pt=O&&!!b.iridescenceMap,ct=O&&!!b.iridescenceThicknessMap,Mt=q&&!!b.sheenColorMap,Rt=q&&!!b.sheenRoughnessMap,Dt=!!b.specularMap,St=!!b.specularColorMap,Qt=!!b.specularIntensityMap,N=st&&!!b.transmissionMap,gt=st&&!!b.thicknessMap,yt=!!b.gradientMap,Ft=!!b.alphaMap,ut=b.alphaTest>0,it=!!b.alphaHash,Bt=!!b.extensions;let Kt=Li;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Kt=i.toneMapping);const ye={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:zt,fragmentShader:Yt,defines:b.defines,customVertexShaderID:Xt,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:xt,batchingColor:xt&&V._colorsTexture!==null,instancing:ht,instancingColor:ht&&V.instanceColor!==null,instancingMorph:ht&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ir,alphaToCoverage:!!b.alphaToCoverage,map:kt,matcap:se,envMap:C,envMapMode:C&&j.mapping,envMapCubeUVHeight:k,aoMap:G,lightMap:Z,bumpMap:$,normalMap:Q,displacementMap:f&&ft,emissiveMap:ot,normalMapObjectSpace:Q&&b.normalMapType===c0,normalMapTangentSpace:Q&&b.normalMapType===gh,metalnessMap:dt,roughnessMap:$t,anisotropy:Vt,anisotropyMap:W,clearcoat:E,clearcoatMap:At,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ct,dispersion:y,iridescence:O,iridescenceMap:Pt,iridescenceThicknessMap:ct,sheen:q,sheenColorMap:Mt,sheenRoughnessMap:Rt,specularMap:Dt,specularColorMap:St,specularIntensityMap:Qt,transmission:st,transmissionMap:N,thicknessMap:gt,gradientMap:yt,opaque:b.transparent===!1&&b.blending===$s&&b.alphaToCoverage===!1,alphaMap:Ft,alphaTest:ut,alphaHash:it,combine:b.combine,mapUv:kt&&_(b.map.channel),aoMapUv:G&&_(b.aoMap.channel),lightMapUv:Z&&_(b.lightMap.channel),bumpMapUv:$&&_(b.bumpMap.channel),normalMapUv:Q&&_(b.normalMap.channel),displacementMapUv:ft&&_(b.displacementMap.channel),emissiveMapUv:ot&&_(b.emissiveMap.channel),metalnessMapUv:dt&&_(b.metalnessMap.channel),roughnessMapUv:$t&&_(b.roughnessMap.channel),anisotropyMapUv:W&&_(b.anisotropyMap.channel),clearcoatMapUv:At&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(b.sheenRoughnessMap.channel),specularMapUv:Dt&&_(b.specularMap.channel),specularColorMapUv:St&&_(b.specularColorMap.channel),specularIntensityMapUv:Qt&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:gt&&_(b.thicknessMap.channel),alphaMapUv:Ft&&_(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Q||Vt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!H.attributes.uv&&(kt||Ft),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:V.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:kt&&b.map.isVideoTexture===!0&&le.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:ot&&b.emissiveMap.isVideoTexture===!0&&le.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gn,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function m(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(M(S,b),x(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const S=p[b.type];let I;if(S){const U=Kn[S];I=Z0.clone(U.uniforms)}else I=b.uniforms;return I}function R(b,S){let I;for(let U=0,V=h.length;U<V;U++){const D=h[U];if(D.cacheKey===S){I=D,++I.usedTimes;break}}return I===void 0&&(I=new Cx(i,S,b,r),h.push(I)),I}function T(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:L}}function Ux(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,p,_,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),t++,m}function o(u,f,d,p,_,g){const m=a(u,f,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,p,_,g){const m=a(u,f,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||Nx),n.length>1&&n.sort(f||Ef),s.length>1&&s.sort(f||Ef)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Fx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Tf,i.set(n,[a])):s>=r.length?(a=new Tf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ox(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Wt};break;case"SpotLight":e={position:new P,direction:new P,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function zx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Bx=0;function kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vx(i){const t=new Ox,e=zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new ie,a=new ie;function o(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,M=0,x=0,v=0,R=0,T=0,A=0;l.sort(kx);for(let b=0,S=l.length;b<S;b++){const I=l[b],U=I.color,V=I.intensity,D=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*V,u+=U.g*V,f+=U.b*V;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],V);A++}else if(I.isDirectionalLight){const F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,k=e.get(I);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=I.shadow.matrix,M++}n.directional[d]=F,d++}else if(I.isSpotLight){const F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(U).multiplyScalar(V),F.distance=D,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[_]=F;const j=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,j.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[_]=j.matrix,I.castShadow){const k=e.get(I);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=H,v++}_++}else if(I.isRectAreaLight){const F=t.get(I);F.color.copy(U).multiplyScalar(V),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=F,g++}else if(I.isPointLight){const F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){const j=I.shadow,k=e.get(I);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=I.shadow.matrix,x++}n.point[p]=F,p++}else if(I.isHemisphereLight){const F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(V),F.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[m]=F,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==p||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==M||L.numPointShadows!==x||L.numSpotShadows!==v||L.numSpotMaps!==R||L.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=d,L.pointLength=p,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=M,L.numPointShadows=x,L.numSpotShadows=v,L.numSpotMaps=R,L.numLightProbes=A,n.version=Bx++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0;const g=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const x=l[m];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function Af(i){const t=new Vx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Hx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Af(i),t.set(s,[o])):r>=a.length?(o=new Af(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Gx=`void main() {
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
}`;function Xx(i,t,e){let n=new yh;const s=new lt,r=new lt,a=new he,o=new $m({depthPacking:o0}),c=new jm,l={},h=e.maxTextureSize,u={[Ni]:on,[on]:Ni,[gn]:gn},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Gx,fragmentShader:Wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Le;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Oe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oh;let m=this.type;this.render=function(T,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ii),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=m!==di&&this.type===di,D=m===di&&this.type!==di;for(let H=0,F=T.length;H<F;H++){const j=T[H],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const rt=k.getFrameExtents();if(s.multiply(rt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,k.mapSize.y=r.y)),k.map===null||V===!0||D===!0){const vt=this.type!==di?{minFilter:vn,magFilter:vn}:{};k.map!==null&&k.map.dispose(),k.map=new Fi(s.x,s.y,vt),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const at=k.getViewportCount();for(let vt=0;vt<at;vt++){const Et=k.getViewport(vt);a.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),U.viewport(a),k.updateMatrices(j,vt),n=k.getFrustum(),v(A,L,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===di&&M(k,L),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,S,I)};function M(T,A){const L=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,L,d,_,null)}function x(T,A,L,b){let S=null;const I=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)S=I;else if(S=L.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=S.uuid,V=A.uuid;let D=l[U];D===void 0&&(D={},l[U]=D);let H=D[V];H===void 0&&(H=S.clone(),D[V]=H,A.addEventListener("dispose",R)),S=H}if(S.visible=A.visible,S.wireframe=A.wireframe,b===di?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=i.properties.get(S);U.light=L}return S}function v(T,A,L,b,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===di)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const V=t.update(T),D=T.material;if(Array.isArray(D)){const H=V.groups;for(let F=0,j=H.length;F<j;F++){const k=H[F],rt=D[k.materialIndex];if(rt&&rt.visible){const at=x(T,rt,b,S);T.onBeforeShadow(i,T,A,L,V,at,k),i.renderBufferDirect(L,null,V,at,T,k),T.onAfterShadow(i,T,A,L,V,at,k)}}}else if(D.visible){const H=x(T,D,b,S);T.onBeforeShadow(i,T,A,L,V,H,null),i.renderBufferDirect(L,null,V,H,T,null),T.onAfterShadow(i,T,A,L,V,H,null)}}const U=T.children;for(let V=0,D=U.length;V<D;V++)v(U[V],A,L,b,S)}function R(T){T.target.removeEventListener("dispose",R);for(const L in l){const b=l[L],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const qx={[el]:nl,[il]:al,[sl]:ol,[tr]:rl,[nl]:el,[al]:il,[ol]:sl,[rl]:tr};function Yx(i,t){function e(){let N=!1;const gt=new he;let yt=null;const Ft=new he(0,0,0,0);return{setMask:function(ut){yt!==ut&&!N&&(i.colorMask(ut,ut,ut,ut),yt=ut)},setLocked:function(ut){N=ut},setClear:function(ut,it,Bt,Kt,ye){ye===!0&&(ut*=Kt,it*=Kt,Bt*=Kt),gt.set(ut,it,Bt,Kt),Ft.equals(gt)===!1&&(i.clearColor(ut,it,Bt,Kt),Ft.copy(gt))},reset:function(){N=!1,yt=null,Ft.set(-1,0,0,0)}}}function n(){let N=!1,gt=!1,yt=null,Ft=null,ut=null;return{setReversed:function(it){if(gt!==it){const Bt=t.get("EXT_clip_control");it?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),gt=it;const Kt=ut;ut=null,this.setClear(Kt)}},getReversed:function(){return gt},setTest:function(it){it?tt(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(it){yt!==it&&!N&&(i.depthMask(it),yt=it)},setFunc:function(it){if(gt&&(it=qx[it]),Ft!==it){switch(it){case el:i.depthFunc(i.NEVER);break;case nl:i.depthFunc(i.ALWAYS);break;case il:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case sl:i.depthFunc(i.EQUAL);break;case rl:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=it}},setLocked:function(it){N=it},setClear:function(it){ut!==it&&(gt&&(it=1-it),i.clearDepth(it),ut=it)},reset:function(){N=!1,yt=null,Ft=null,ut=null,gt=!1}}}function s(){let N=!1,gt=null,yt=null,Ft=null,ut=null,it=null,Bt=null,Kt=null,ye=null;return{setTest:function(fe){N||(fe?tt(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(fe){gt!==fe&&!N&&(i.stencilMask(fe),gt=fe)},setFunc:function(fe,si,jn){(yt!==fe||Ft!==si||ut!==jn)&&(i.stencilFunc(fe,si,jn),yt=fe,Ft=si,ut=jn)},setOp:function(fe,si,jn){(it!==fe||Bt!==si||Kt!==jn)&&(i.stencilOp(fe,si,jn),it=fe,Bt=si,Kt=jn)},setLocked:function(fe){N=fe},setClear:function(fe){ye!==fe&&(i.clearStencil(fe),ye=fe)},reset:function(){N=!1,gt=null,yt=null,Ft=null,ut=null,it=null,Bt=null,Kt=null,ye=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,M=null,x=null,v=null,R=null,T=null,A=new Wt(0,0,0),L=0,b=!1,S=null,I=null,U=null,V=null,D=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,j=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=j>=2);let rt=null,at={};const vt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),zt=new he().fromArray(vt),Yt=new he().fromArray(Et);function Xt(N,gt,yt,Ft){const ut=new Uint8Array(4),it=i.createTexture();i.bindTexture(N,it),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<yt;Bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(gt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return it}const J={};J[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(tr),$(!1),Q(nu),tt(i.CULL_FACE),G(Ii);function tt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function K(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ht(N,gt){return u[N]!==gt?(i.bindFramebuffer(N,gt),u[N]=gt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function xt(N,gt){let yt=d,Ft=!1;if(N){yt=f.get(gt),yt===void 0&&(yt=[],f.set(gt,yt));const ut=N.textures;if(yt.length!==ut.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Bt=ut.length;it<Bt;it++)yt[it]=i.COLOR_ATTACHMENT0+it;yt.length=ut.length,Ft=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(yt)}function kt(N){return p!==N?(i.useProgram(N),p=N,!0):!1}const se={[Zi]:i.FUNC_ADD,[Cp]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};se[Ip]=i.MIN,se[Lp]=i.MAX;const C={[Dp]:i.ZERO,[Up]:i.ONE,[Np]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[Vp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Op]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[tl]:i.ONE_MINUS_SRC_ALPHA,[kp]:i.ONE_MINUS_DST_COLOR,[zp]:i.ONE_MINUS_DST_ALPHA,[Hp]:i.CONSTANT_COLOR,[Gp]:i.ONE_MINUS_CONSTANT_COLOR,[Wp]:i.CONSTANT_ALPHA,[Xp]:i.ONE_MINUS_CONSTANT_ALPHA};function G(N,gt,yt,Ft,ut,it,Bt,Kt,ye,fe){if(N===Ii){_===!0&&(K(i.BLEND),_=!1);return}if(_===!1&&(tt(i.BLEND),_=!0),N!==Rp){if(N!==g||fe!==b){if((m!==Zi||v!==Zi)&&(i.blendEquation(i.FUNC_ADD),m=Zi,v=Zi),fe)switch(N){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,x=null,R=null,T=null,A.set(0,0,0),L=0,g=N,b=fe}return}ut=ut||gt,it=it||yt,Bt=Bt||Ft,(gt!==m||ut!==v)&&(i.blendEquationSeparate(se[gt],se[ut]),m=gt,v=ut),(yt!==M||Ft!==x||it!==R||Bt!==T)&&(i.blendFuncSeparate(C[yt],C[Ft],C[it],C[Bt]),M=yt,x=Ft,R=it,T=Bt),(Kt.equals(A)===!1||ye!==L)&&(i.blendColor(Kt.r,Kt.g,Kt.b,ye),A.copy(Kt),L=ye),g=N,b=!1}function Z(N,gt){N.side===gn?K(i.CULL_FACE):tt(i.CULL_FACE);let yt=N.side===on;gt&&(yt=!yt),$(yt),N.blending===$s&&N.transparent===!1?G(Ii):G(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const Ft=N.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function Q(N){N!==Ep?(tt(i.CULL_FACE),N!==I&&(N===nu?i.cullFace(i.BACK):N===Tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),I=N}function ft(N){N!==U&&(F&&i.lineWidth(N),U=N)}function ot(N,gt,yt){N?(tt(i.POLYGON_OFFSET_FILL),(V!==gt||D!==yt)&&(i.polygonOffset(gt,yt),V=gt,D=yt)):K(i.POLYGON_OFFSET_FILL)}function dt(N){N?tt(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function $t(N){N===void 0&&(N=i.TEXTURE0+H-1),rt!==N&&(i.activeTexture(N),rt=N)}function Vt(N,gt,yt){yt===void 0&&(rt===null?yt=i.TEXTURE0+H-1:yt=rt);let Ft=at[yt];Ft===void 0&&(Ft={type:void 0,texture:void 0},at[yt]=Ft),(Ft.type!==N||Ft.texture!==gt)&&(rt!==yt&&(i.activeTexture(yt),rt=yt),i.bindTexture(N,gt||J[N]),Ft.type=N,Ft.texture=gt)}function E(){const N=at[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(N){zt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),zt.copy(N))}function Rt(N){Yt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Yt.copy(N))}function Dt(N,gt){let yt=l.get(gt);yt===void 0&&(yt=new WeakMap,l.set(gt,yt));let Ft=yt.get(N);Ft===void 0&&(Ft=i.getUniformBlockIndex(gt,N.name),yt.set(N,Ft))}function St(N,gt){const Ft=l.get(gt).get(N);c.get(gt)!==Ft&&(i.uniformBlockBinding(gt,Ft,N.__bindingPointIndex),c.set(gt,Ft))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,at={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,M=null,x=null,v=null,R=null,T=null,A=new Wt(0,0,0),L=0,b=!1,S=null,I=null,U=null,V=null,D=null,zt.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:K,bindFramebuffer:ht,drawBuffers:xt,useProgram:kt,setBlending:G,setMaterial:Z,setFlipSided:$,setCullFace:Q,setLineWidth:ft,setPolygonOffset:ot,setScissorTest:dt,activeTexture:$t,bindTexture:Vt,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Pt,texImage3D:ct,updateUBOMapping:Dt,uniformBlockBinding:St,texStorage2D:pt,texStorage3D:Ct,texSubImage2D:q,texSubImage3D:st,compressedTexSubImage2D:W,compressedTexSubImage3D:At,scissor:Mt,viewport:Rt,reset:Qt}}function $x(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return d?new OffscreenCanvas(E,y):jr("canvas")}function _(E,y,O){let q=1;const st=Vt(E);if((st.width>O||st.height>O)&&(q=O/Math.max(st.width,st.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const W=Math.floor(q*st.width),At=Math.floor(q*st.height);u===void 0&&(u=p(W,At));const pt=y?p(W,At):u;return pt.width=W,pt.height=At,pt.getContext("2d").drawImage(E,0,0,W,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+W+"x"+At+")."),pt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),E;return E}function g(E){return E.generateMipmaps}function m(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(E,y,O,q,st=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let W=y;if(y===i.RED&&(O===i.FLOAT&&(W=i.R32F),O===i.HALF_FLOAT&&(W=i.R16F),O===i.UNSIGNED_BYTE&&(W=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.R8UI),O===i.UNSIGNED_SHORT&&(W=i.R16UI),O===i.UNSIGNED_INT&&(W=i.R32UI),O===i.BYTE&&(W=i.R8I),O===i.SHORT&&(W=i.R16I),O===i.INT&&(W=i.R32I)),y===i.RG&&(O===i.FLOAT&&(W=i.RG32F),O===i.HALF_FLOAT&&(W=i.RG16F),O===i.UNSIGNED_BYTE&&(W=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RG8UI),O===i.UNSIGNED_SHORT&&(W=i.RG16UI),O===i.UNSIGNED_INT&&(W=i.RG32UI),O===i.BYTE&&(W=i.RG8I),O===i.SHORT&&(W=i.RG16I),O===i.INT&&(W=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGB8UI),O===i.UNSIGNED_SHORT&&(W=i.RGB16UI),O===i.UNSIGNED_INT&&(W=i.RGB32UI),O===i.BYTE&&(W=i.RGB8I),O===i.SHORT&&(W=i.RGB16I),O===i.INT&&(W=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),O===i.UNSIGNED_INT&&(W=i.RGBA32UI),O===i.BYTE&&(W=i.RGBA8I),O===i.SHORT&&(W=i.RGBA16I),O===i.INT&&(W=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),y===i.RGBA){const At=st?go:le.getTransfer(q);O===i.FLOAT&&(W=i.RGBA32F),O===i.HALF_FLOAT&&(W=i.RGBA16F),O===i.UNSIGNED_BYTE&&(W=At===_e?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(E,y){let O;return E?y===null||y===os||y===qr?O=i.DEPTH24_STENCIL8:y===zn?O=i.DEPTH32F_STENCIL8:y===Xr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===os||y===qr?O=i.DEPTH_COMPONENT24:y===zn?O=i.DEPTH_COMPONENT32F:y===Xr&&(O=i.DEPTH_COMPONENT16),O}function R(E,y){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==vn&&E.minFilter!==On?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){const y=E.target;y.removeEventListener("dispose",T),L(y),y.isVideoTexture&&h.delete(y)}function A(E){const y=E.target;y.removeEventListener("dispose",A),S(y)}function L(E){const y=n.get(E);if(y.__webglInit===void 0)return;const O=E.source,q=f.get(O);if(q){const st=q[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(E),Object.keys(q).length===0&&f.delete(O)}n.remove(E)}function b(E){const y=n.get(E);i.deleteTexture(y.__webglTexture);const O=E.source,q=f.get(O);delete q[y.__cacheKey],a.memory.textures--}function S(E){const y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let st=0;st<y.__webglFramebuffer[q].length;st++)i.deleteFramebuffer(y.__webglFramebuffer[q][st]);else i.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)i.deleteFramebuffer(y.__webglFramebuffer[q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=E.textures;for(let q=0,st=O.length;q<st;q++){const W=n.get(O[q]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(E)}let I=0;function U(){I=0}function V(){const E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function D(E){const y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function H(E,y){const O=n.get(E);if(E.isVideoTexture&&dt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){const q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(O,E,y);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function F(E,y){const O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){J(O,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function j(E,y){const O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){J(O,E,y);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function k(E,y){const O=n.get(E);if(E.version>0&&O.__version!==E.version){tt(O,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}const rt={[Wr]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},at={[vn]:i.NEAREST,[n0]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},vt={[l0]:i.NEVER,[m0]:i.ALWAYS,[h0]:i.LESS,[dd]:i.LEQUAL,[u0]:i.EQUAL,[p0]:i.GEQUAL,[f0]:i.GREATER,[d0]:i.NOTEQUAL};function Et(E,y){if(y.type===zn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===On||y.magFilter===jo||y.magFilter===ua||y.magFilter===es||y.minFilter===On||y.minFilter===jo||y.minFilter===ua||y.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,rt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,rt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,rt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,at[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,at[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,vt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vn||y.minFilter!==ua&&y.minFilter!==es||y.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function zt(E,y){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));const q=y.source;let st=f.get(q);st===void 0&&(st={},f.set(q,st));const W=D(y);if(W!==E.__cacheKey){st[W]===void 0&&(st[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),st[W].usedTimes++;const At=st[E.__cacheKey];At!==void 0&&(st[E.__cacheKey].usedTimes--,At.usedTimes===0&&b(y)),E.__cacheKey=W,E.__webglTexture=st[W].texture}return O}function Yt(E,y,O){return Math.floor(Math.floor(E/O)/y)}function Xt(E,y,O,q){const W=E.updateRanges;if(W.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,q,y.data);else{W.sort((ct,Mt)=>ct.start-Mt.start);let At=0;for(let ct=1;ct<W.length;ct++){const Mt=W[At],Rt=W[ct],Dt=Mt.start+Mt.count,St=Yt(Rt.start,y.width,4),Qt=Yt(Mt.start,y.width,4);Rt.start<=Dt+1&&St===Qt&&Yt(Rt.start+Rt.count-1,y.width,4)===St?Mt.count=Math.max(Mt.count,Rt.start+Rt.count-Mt.start):(++At,W[At]=Rt)}W.length=At+1;const pt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ct=0,Mt=W.length;ct<Mt;ct++){const Rt=W[ct],Dt=Math.floor(Rt.start/4),St=Math.ceil(Rt.count/4),Qt=Dt%y.width,N=Math.floor(Dt/y.width),gt=St,yt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Qt,N,gt,yt,O,q,y.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function J(E,y,O){let q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=i.TEXTURE_3D);const st=zt(E,y),W=y.source;e.bindTexture(q,E.__webglTexture,i.TEXTURE0+O);const At=n.get(W);if(W.version!==At.__version||st===!0){e.activeTexture(i.TEXTURE0+O);const pt=le.getPrimaries(le.workingColorSpace),Ct=y.colorSpace===Ci?null:le.getPrimaries(y.colorSpace),Pt=y.colorSpace===Ci||pt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ct=_(y.image,!1,s.maxTextureSize);ct=$t(y,ct);const Mt=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type);let Dt=x(y.internalFormat,Mt,Rt,y.colorSpace,y.isVideoTexture);Et(q,y);let St;const Qt=y.mipmaps,N=y.isVideoTexture!==!0,gt=At.__version===void 0||st===!0,yt=W.dataReady,Ft=R(y,ct);if(y.isDepthTexture)Dt=v(y.format===$r,y.type),gt&&(N?e.texStorage2D(i.TEXTURE_2D,1,Dt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Dt,ct.width,ct.height,0,Mt,Rt,null));else if(y.isDataTexture)if(Qt.length>0){N&&gt&&e.texStorage2D(i.TEXTURE_2D,Ft,Dt,Qt[0].width,Qt[0].height);for(let ut=0,it=Qt.length;ut<it;ut++)St=Qt[ut],N?yt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,Mt,Rt,St.data):e.texImage2D(i.TEXTURE_2D,ut,Dt,St.width,St.height,0,Mt,Rt,St.data);y.generateMipmaps=!1}else N?(gt&&e.texStorage2D(i.TEXTURE_2D,Ft,Dt,ct.width,ct.height),yt&&Xt(y,ct,Mt,Rt)):e.texImage2D(i.TEXTURE_2D,0,Dt,ct.width,ct.height,0,Mt,Rt,ct.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Dt,Qt[0].width,Qt[0].height,ct.depth);for(let ut=0,it=Qt.length;ut<it;ut++)if(St=Qt[ut],y.format!==Cn)if(Mt!==null)if(N){if(yt)if(y.layerUpdates.size>0){const Bt=nf(St.width,St.height,y.format,y.type);for(const Kt of y.layerUpdates){const ye=St.data.subarray(Kt*Bt/St.data.BYTES_PER_ELEMENT,(Kt+1)*Bt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Kt,St.width,St.height,1,Mt,ye)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ct.depth,Mt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Dt,St.width,St.height,ct.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ct.depth,Mt,Rt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Dt,St.width,St.height,ct.depth,0,Mt,Rt,St.data)}else{N&&gt&&e.texStorage2D(i.TEXTURE_2D,Ft,Dt,Qt[0].width,Qt[0].height);for(let ut=0,it=Qt.length;ut<it;ut++)St=Qt[ut],y.format!==Cn?Mt!==null?N?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Dt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?yt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St.width,St.height,Mt,Rt,St.data):e.texImage2D(i.TEXTURE_2D,ut,Dt,St.width,St.height,0,Mt,Rt,St.data)}else if(y.isDataArrayTexture)if(N){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Dt,ct.width,ct.height,ct.depth),yt)if(y.layerUpdates.size>0){const ut=nf(ct.width,ct.height,y.format,y.type);for(const it of y.layerUpdates){const Bt=ct.data.subarray(it*ut/ct.data.BYTES_PER_ELEMENT,(it+1)*ut/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ct.width,ct.height,1,Mt,Rt,Bt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Rt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,ct.width,ct.height,ct.depth,0,Mt,Rt,ct.data);else if(y.isData3DTexture)N?(gt&&e.texStorage3D(i.TEXTURE_3D,Ft,Dt,ct.width,ct.height,ct.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Rt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,ct.width,ct.height,ct.depth,0,Mt,Rt,ct.data);else if(y.isFramebufferTexture){if(gt)if(N)e.texStorage2D(i.TEXTURE_2D,Ft,Dt,ct.width,ct.height);else{let ut=ct.width,it=ct.height;for(let Bt=0;Bt<Ft;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,Dt,ut,it,0,Mt,Rt,null),ut>>=1,it>>=1}}else if(Qt.length>0){if(N&&gt){const ut=Vt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Dt,ut.width,ut.height)}for(let ut=0,it=Qt.length;ut<it;ut++)St=Qt[ut],N?yt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt,Rt,St):e.texImage2D(i.TEXTURE_2D,ut,Dt,Mt,Rt,St);y.generateMipmaps=!1}else if(N){if(gt){const ut=Vt(ct);e.texStorage2D(i.TEXTURE_2D,Ft,Dt,ut.width,ut.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Rt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Mt,Rt,ct);g(y)&&m(q),At.__version=W.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function tt(E,y,O){if(y.image.length!==6)return;const q=zt(E,y),st=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);const W=n.get(st);if(st.version!==W.__version||q===!0){e.activeTexture(i.TEXTURE0+O);const At=le.getPrimaries(le.workingColorSpace),pt=y.colorSpace===Ci?null:le.getPrimaries(y.colorSpace),Ct=y.colorSpace===Ci||At===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Pt=y.isCompressedTexture||y.image[0].isCompressedTexture,ct=y.image[0]&&y.image[0].isDataTexture,Mt=[];for(let it=0;it<6;it++)!Pt&&!ct?Mt[it]=_(y.image[it],!0,s.maxCubemapSize):Mt[it]=ct?y.image[it].image:y.image[it],Mt[it]=$t(y,Mt[it]);const Rt=Mt[0],Dt=r.convert(y.format,y.colorSpace),St=r.convert(y.type),Qt=x(y.internalFormat,Dt,St,y.colorSpace),N=y.isVideoTexture!==!0,gt=W.__version===void 0||q===!0,yt=st.dataReady;let Ft=R(y,Rt);Et(i.TEXTURE_CUBE_MAP,y);let ut;if(Pt){N&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Qt,Rt.width,Rt.height);for(let it=0;it<6;it++){ut=Mt[it].mipmaps;for(let Bt=0;Bt<ut.length;Bt++){const Kt=ut[Bt];y.format!==Cn?Dt!==null?N?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt,0,0,Kt.width,Kt.height,Dt,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt,Qt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt,0,0,Kt.width,Kt.height,Dt,St,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt,Qt,Kt.width,Kt.height,0,Dt,St,Kt.data)}}}else{if(ut=y.mipmaps,N&&gt){ut.length>0&&Ft++;const it=Vt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Qt,it.width,it.height)}for(let it=0;it<6;it++)if(ct){N?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Mt[it].width,Mt[it].height,Dt,St,Mt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Qt,Mt[it].width,Mt[it].height,0,Dt,St,Mt[it].data);for(let Bt=0;Bt<ut.length;Bt++){const ye=ut[Bt].image[it].image;N?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt+1,0,0,ye.width,ye.height,Dt,St,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt+1,Qt,ye.width,ye.height,0,Dt,St,ye.data)}}else{N?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Dt,St,Mt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Qt,Dt,St,Mt[it]);for(let Bt=0;Bt<ut.length;Bt++){const Kt=ut[Bt];N?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt+1,0,0,Dt,St,Kt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt+1,Qt,Dt,St,Kt.image[it])}}}g(y)&&m(i.TEXTURE_CUBE_MAP),W.__version=st.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function K(E,y,O,q,st,W){const At=r.convert(O.format,O.colorSpace),pt=r.convert(O.type),Ct=x(O.internalFormat,At,pt,O.colorSpace),Pt=n.get(y),ct=n.get(O);if(ct.__renderTarget=y,!Pt.__hasExternalTextures){const Mt=Math.max(1,y.width>>W),Rt=Math.max(1,y.height>>W);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,W,Ct,Mt,Rt,y.depth,0,At,pt,null):e.texImage2D(st,W,Ct,Mt,Rt,0,At,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,st,ct.__webglTexture,0,ft(y)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,st,ct.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(E,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){const q=y.depthTexture,st=q&&q.isDepthTexture?q.type:null,W=v(y.stencilBuffer,st),At=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=ft(y);ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,W,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,W,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,W,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,E)}else{const q=y.textures;for(let st=0;st<q.length;st++){const W=q[st],At=r.convert(W.format,W.colorSpace),pt=r.convert(W.type),Ct=x(W.internalFormat,At,pt,W.colorSpace),Pt=ft(y);O&&ot(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Ct,y.width,y.height):ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);const st=q.__webglTexture,W=ft(y);if(y.depthTexture.format===Yr)ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(y.depthTexture.format===$r)ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function kt(E){const y=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){const q=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",st)};q.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=q}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const q=E.texture.mipmaps;q&&q.length>0?xt(y.__webglFramebuffer[0],E):xt(y.__webglFramebuffer,E)}else if(O){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=i.createRenderbuffer(),ht(y.__webglDepthbuffer[q],E,!1);else{const st=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,W)}}else{const q=E.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ht(y.__webglDepthbuffer,E,!1);else{const st=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,W)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(E,y,O){const q=n.get(E);y!==void 0&&K(q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&kt(E)}function C(E){const y=E.texture,O=n.get(E),q=n.get(y);E.addEventListener("dispose",A);const st=E.textures,W=E.isWebGLCubeRenderTarget===!0,At=st.length>1;if(At||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=y.version,a.memory.textures++),W){O.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[pt]=[];for(let Ct=0;Ct<y.mipmaps.length;Ct++)O.__webglFramebuffer[pt][Ct]=i.createFramebuffer()}else O.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)O.__webglFramebuffer[pt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(At)for(let pt=0,Ct=st.length;pt<Ct;pt++){const Pt=n.get(st[pt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ot(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let pt=0;pt<st.length;pt++){const Ct=st[pt];O.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[pt]);const Pt=r.convert(Ct.format,Ct.colorSpace),ct=r.convert(Ct.type),Mt=x(Ct.internalFormat,Pt,ct,Ct.colorSpace,E.isXRRenderTarget===!0),Rt=ft(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,O.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Et(i.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ct=0;Ct<y.mipmaps.length;Ct++)K(O.__webglFramebuffer[pt][Ct],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct);else K(O.__webglFramebuffer[pt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(y)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let pt=0,Ct=st.length;pt<Ct;pt++){const Pt=st[pt],ct=n.get(Pt);let Mt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Mt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ct.__webglTexture),Et(Mt,Pt),K(O.__webglFramebuffer,E,Pt,i.COLOR_ATTACHMENT0+pt,Mt,0),g(Pt)&&m(Mt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,q.__webglTexture),Et(pt,y),y.mipmaps&&y.mipmaps.length>0)for(let Ct=0;Ct<y.mipmaps.length;Ct++)K(O.__webglFramebuffer[Ct],E,y,i.COLOR_ATTACHMENT0,pt,Ct);else K(O.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,pt,0);g(y)&&m(pt),e.unbindTexture()}E.depthBuffer&&kt(E)}function G(E){const y=E.textures;for(let O=0,q=y.length;O<q;O++){const st=y[O];if(g(st)){const W=M(E),At=n.get(st).__webglTexture;e.bindTexture(W,At),m(W),e.unbindTexture()}}}const Z=[],$=[];function Q(E){if(E.samples>0){if(ot(E)===!1){const y=E.textures,O=E.width,q=E.height;let st=i.COLOR_BUFFER_BIT;const W=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(E),pt=y.length>1;if(pt)for(let Pt=0;Pt<y.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const Ct=E.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Pt=0;Pt<y.length;Pt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Pt]);const ct=n.get(y[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,st,i.NEAREST),c===!0&&(Z.length=0,$.length=0,Z.push(i.COLOR_ATTACHMENT0+Pt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Z.push(W),$.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Pt=0;Pt<y.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Pt]);const ct=n.get(y[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ft(E){return Math.min(s.maxSamples,E.samples)}function ot(E){const y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function dt(E){const y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function $t(E,y){const O=E.colorSpace,q=E.format,st=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==ir&&O!==Ci&&(le.getTransfer(O)===_e?(q!==Cn||st!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Vt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=se,this.setupRenderTarget=C,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ot}function jx(i,t){function e(n,s=Ci){let r;const a=le.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ad)return i.BYTE;if(n===od)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===lh)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===sa)return i.HALF_FLOAT;if(n===hd)return i.ALPHA;if(n===ud)return i.RGB;if(n===Cn)return i.RGBA;if(n===Yr)return i.DEPTH_COMPONENT;if(n===$r)return i.DEPTH_STENCIL;if(n===fh)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===fd)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===Qa||n===to||n===eo||n===no)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vl||n===xl||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Fl||n===Ol||n===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Rd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hn({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qx extends lr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new Zx,m={},M=e.getContextAttributes();let x=null,v=null;const R=[],T=[],A=new lt;let L=null;const b=new rn;b.viewport=new he;const S=new rn;S.viewport=new he;const I=[b,S],U=new ug;let V=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=R[J];return tt===void 0&&(tt=new _c,R[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=R[J];return tt===void 0&&(tt=new _c,R[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=R[J];return tt===void 0&&(tt=new _c,R[J]=tt),tt.getHandSpace()};function H(J){const tt=T.indexOf(J.inputSource);if(tt===-1)return;const K=R[tt];K!==void 0&&(K.update(J.inputSource,J.frame,l||a),K.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",j);for(let J=0;J<R.length;J++){const tt=T[J];tt!==null&&(T[J]=null,R[J].disconnect(tt))}V=null,D=null,g.reset();for(const J in m)delete m[J];t.setRenderTarget(x),d=null,f=null,u=null,s=null,v=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ht=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=M.stencil?$r:Yr,ht=M.stencil?qr:os);const kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Fi(f.textureWidth,f.textureHeight,{format:Cn,type:ei,depthTexture:new Mh(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const K={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Fi(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(J){for(let tt=0;tt<J.removed.length;tt++){const K=J.removed[tt],ht=T.indexOf(K);ht>=0&&(T[ht]=null,R[ht].disconnect(K))}for(let tt=0;tt<J.added.length;tt++){const K=J.added[tt];let ht=T.indexOf(K);if(ht===-1){for(let kt=0;kt<R.length;kt++)if(kt>=T.length){T.push(K),ht=kt;break}else if(T[kt]===null){T[kt]=K,ht=kt;break}if(ht===-1)break}const xt=R[ht];xt&&xt.connect(K)}}const k=new P,rt=new P;function at(J,tt,K){k.setFromMatrixPosition(tt.matrixWorld),rt.setFromMatrixPosition(K.matrixWorld);const ht=k.distanceTo(rt),xt=tt.projectionMatrix.elements,kt=K.projectionMatrix.elements,se=xt[14]/(xt[10]-1),C=xt[14]/(xt[10]+1),G=(xt[9]+1)/xt[5],Z=(xt[9]-1)/xt[5],$=(xt[8]-1)/xt[0],Q=(kt[8]+1)/kt[0],ft=se*$,ot=se*Q,dt=ht/(-$+Q),$t=dt*-$;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX($t),J.translateZ(dt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),xt[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Vt=se+dt,E=C+dt,y=ft-$t,O=ot+(ht-$t),q=G*C/E*Vt,st=Z*C/E*Vt;J.projectionMatrix.makePerspective(y,O,q,st,Vt,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function vt(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,K=J.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(K=g.depthFar)),U.near=S.near=b.near=tt,U.far=S.far=b.far=K,(V!==U.near||D!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,D=U.far),U.layers.mask=J.layers.mask|6,b.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const ht=J.parent,xt=U.cameras;vt(U,ht);for(let kt=0;kt<xt.length;kt++)vt(xt[kt],ht);xt.length===2?at(U,b,S):U.projectionMatrix.copy(b.projectionMatrix),Et(J,U,ht)};function Et(J,tt,K){K===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(K.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=sr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(J){return m[J]};let zt=null;function Yt(J,tt){if(h=tt.getViewerPose(l||a),p=tt,h!==null){const K=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ht=!1;K.length!==U.cameras.length&&(U.cameras.length=0,ht=!0);for(let C=0;C<K.length;C++){const G=K[C];let Z=null;if(d!==null)Z=d.getViewport(G);else{const Q=u.getViewSubImage(f,G);Z=Q.viewport,C===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let $=I[C];$===void 0&&($=new rn,$.layers.enable(C),$.viewport=new he,I[C]=$),$.matrix.fromArray(G.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(G.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Z.x,Z.y,Z.width,Z.height),C===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ht===!0&&U.cameras.push($)}const xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const C=u.getDepthInformation(K[0]);C&&C.isValid&&C.texture&&g.init(C,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let C=0;C<K.length;C++){const G=K[C].camera;if(G){let Z=m[G];Z||(Z=new Rd,m[G]=Z);const $=u.getCameraImage(G);Z.sourceTexture=$}}}}for(let K=0;K<R.length;K++){const ht=T[K],xt=R[K];ht!==null&&xt!==void 0&&xt.update(ht,tt,l||a)}zt&&zt(J,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}const Xt=new Wd;Xt.setAnimationLoop(Yt),this.setAnimationLoop=function(J){zt=J},this.dispose=function(){}}}const qi=new Vn,ty=new ie;function ey(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,yd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,M,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),x=M.envMap,v=M.envMapRotation;x&&(g.envMap.value=x,qi.copy(v),qi.x*=-1,qi.y*=-1,qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),g.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(qi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ny(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function l(M,x){let v=s[M.id];v===void 0&&(p(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",g));const R=x.program;n.updateUBOMapping(M,R);const T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){const x=u();M.__bindingPointIndex=x;const v=i.createBuffer(),R=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const x=s[M.id],v=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,A=v.length;T<A;T++){const L=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,S=L.length;b<S;b++){const I=L[b];if(d(I,T,b,R)===!0){const U=I.__offset,V=Array.isArray(I.value)?I.value:[I.value];let D=0;for(let H=0;H<V.length;H++){const F=V[H],j=_(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,U+D,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,D),D+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,x,v,R){const T=M.value,A=x+"_"+v;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{const L=R[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return R[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function p(M){const x=M.uniforms;let v=0;const R=16;for(let A=0,L=x.length;A<L;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,I=b.length;S<I;S++){const U=b[S],V=Array.isArray(U.value)?U.value:[U.value];for(let D=0,H=V.length;D<H;D++){const F=V[D],j=_(F),k=v%R,rt=k%j.boundary,at=k+rt;v+=rt,at!==0&&R-at<j.storage&&(v+=R-at),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=j.storage}}}const T=v%R;return T>0&&(v+=R-T),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}class iy{constructor(t={}){const{canvas:e=L0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=mn;let T=0,A=0,L=null,b=-1,S=null;const I=new he,U=new he;let V=null;const D=new Wt(0);let H=0,F=e.width,j=e.height,k=1,rt=null,at=null;const vt=new he(0,0,F,j),Et=new he(0,0,F,j);let zt=!1;const Yt=new yh;let Xt=!1,J=!1;const tt=new ie,K=new P,ht=new he,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function se(){return L===null?k:1}let C=n;function G(w,z){return e.getContext(w,z)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ah}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),C===null){const z="webgl2";if(C=G(z,w),C===null)throw G(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Z,$,Q,ft,ot,dt,$t,Vt,E,y,O,q,st,W,At,pt,Ct,Pt,ct,Mt,Rt,Dt,St,Qt;function N(){Z=new dv(C),Z.init(),Dt=new jx(C,Z),$=new av(C,Z,t,Dt),Q=new Yx(C,Z),$.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),ft=new gv(C),ot=new Ux,dt=new $x(C,Z,Q,ot,$,Dt,ft),$t=new cv(v),Vt=new fv(v),E=new Sg(C),St=new sv(C,E),y=new pv(C,E,ft,St),O=new vv(C,y,E,ft),ct=new _v(C,$,dt),pt=new ov(ot),q=new Dx(v,$t,Vt,Z,$,St,pt),st=new ey(v,ot),W=new Fx,At=new Hx(Z),Pt=new iv(v,$t,Vt,Q,O,d,c),Ct=new Xx(v,O,$),Qt=new ny(C,ft,$,Q),Mt=new rv(C,Z,ft),Rt=new mv(C,Z,ft),ft.programs=q.programs,v.capabilities=$,v.extensions=Z,v.properties=ot,v.renderLists=W,v.shadowMap=Ct,v.state=Q,v.info=ft}N();const gt=new Qx(v,C);this.xr=gt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const w=Z.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Z.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(F,j,!1))},this.getSize=function(w){return w.set(F,j)},this.setSize=function(w,z,X=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,j=z,e.width=Math.floor(w*k),e.height=Math.floor(z*k),X===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(F*k,j*k).floor()},this.setDrawingBufferSize=function(w,z,X){F=w,j=z,k=X,e.width=Math.floor(w*X),e.height=Math.floor(z*X),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(vt)},this.setViewport=function(w,z,X,Y){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,z,X,Y),Q.viewport(I.copy(vt).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(Et)},this.setScissor=function(w,z,X,Y){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,z,X,Y),Q.scissor(U.copy(Et).multiplyScalar(k).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(w){Q.setScissorTest(zt=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,X=!0){let Y=0;if(w){let B=!1;if(L!==null){const mt=L.texture.format;B=mt===mh||mt===ph||mt===dh}if(B){const mt=L.texture.type,wt=mt===ei||mt===os||mt===Xr||mt===qr||mt===hh||mt===uh,Ot=Pt.getClearColor(),Ut=Pt.getClearAlpha(),qt=Ot.r,jt=Ot.g,Ht=Ot.b;wt?(p[0]=qt,p[1]=jt,p[2]=Ht,p[3]=Ut,C.clearBufferuiv(C.COLOR,0,p)):(_[0]=qt,_[1]=jt,_[2]=Ht,_[3]=Ut,C.clearBufferiv(C.COLOR,0,_))}else Y|=C.COLOR_BUFFER_BIT}z&&(Y|=C.DEPTH_BUFFER_BIT),X&&(Y|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Pt.dispose(),W.dispose(),At.dispose(),ot.dispose(),$t.dispose(),Vt.dispose(),O.dispose(),St.dispose(),Qt.dispose(),q.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",jn),gt.removeEventListener("sessionend",jh),Bi.stop()};function yt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=ft.autoReset,z=Ct.enabled,X=Ct.autoUpdate,Y=Ct.needsUpdate,B=Ct.type;N(),ft.autoReset=w,Ct.enabled=z,Ct.autoUpdate=X,Ct.needsUpdate=Y,Ct.type=B}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function it(w){const z=w.target;z.removeEventListener("dispose",it),Bt(z)}function Bt(w){Kt(w),ot.remove(w)}function Kt(w){const z=ot.get(w).programs;z!==void 0&&(z.forEach(function(X){q.releaseProgram(X)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,X,Y,B,mt){z===null&&(z=xt);const wt=B.isMesh&&B.matrixWorld.determinant()<0,Ot=_p(w,z,X,Y,B);Q.setMaterial(Y,wt);let Ut=X.index,qt=1;if(Y.wireframe===!0){if(Ut=y.getWireframeAttribute(X),Ut===void 0)return;qt=2}const jt=X.drawRange,Ht=X.attributes.position;let ae=jt.start*qt,ge=(jt.start+jt.count)*qt;mt!==null&&(ae=Math.max(ae,mt.start*qt),ge=Math.min(ge,(mt.start+mt.count)*qt)),Ut!==null?(ae=Math.max(ae,0),ge=Math.min(ge,Ut.count)):Ht!=null&&(ae=Math.max(ae,0),ge=Math.min(ge,Ht.count));const Ie=ge-ae;if(Ie<0||Ie===1/0)return;St.setup(B,Y,Ot,X,Ut);let Se,xe=Mt;if(Ut!==null&&(Se=E.get(Ut),xe=Rt,xe.setIndex(Se)),B.isMesh)Y.wireframe===!0?(Q.setLineWidth(Y.wireframeLinewidth*se()),xe.setMode(C.LINES)):xe.setMode(C.TRIANGLES);else if(B.isLine){let Gt=Y.linewidth;Gt===void 0&&(Gt=1),Q.setLineWidth(Gt*se()),B.isLineSegments?xe.setMode(C.LINES):B.isLineLoop?xe.setMode(C.LINE_LOOP):xe.setMode(C.LINE_STRIP)}else B.isPoints?xe.setMode(C.POINTS):B.isSprite&&xe.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))xe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Gt=B._multiDrawStarts,Te=B._multiDrawCounts,ce=B._multiDrawCount,hn=Ut?E.get(Ut).bytesPerElement:1,ps=ot.get(Y).currentProgram.getUniforms();for(let un=0;un<ce;un++)ps.setValue(C,"_gl_DrawID",un),xe.render(Gt[un]/hn,Te[un])}else if(B.isInstancedMesh)xe.renderInstances(ae,Ie,B.count);else if(X.isInstancedBufferGeometry){const Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,Gt);xe.renderInstances(ae,Ie,Te)}else xe.render(ae,Ie)};function ye(w,z,X){w.transparent===!0&&w.side===gn&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,ha(w,z,X),w.side=Ni,w.needsUpdate=!0,ha(w,z,X),w.side=gn):ha(w,z,X)}this.compile=function(w,z,X=null){X===null&&(X=w),m=At.get(X),m.init(z),x.push(m),X.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),w!==X&&w.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const Y=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const mt=B.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){const Ot=mt[wt];ye(Ot,X,B),Y.add(Ot)}else ye(mt,X,B),Y.add(mt)}),m=x.pop(),Y},this.compileAsync=function(w,z,X=null){const Y=this.compile(w,z,X);return new Promise(B=>{function mt(){if(Y.forEach(function(wt){ot.get(wt).currentProgram.isReady()&&Y.delete(wt)}),Y.size===0){B(w);return}setTimeout(mt,10)}Z.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let fe=null;function si(w){fe&&fe(w)}function jn(){Bi.stop()}function jh(){Bi.start()}const Bi=new Wd;Bi.setAnimationLoop(si),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(w){fe=w,gt.setAnimationLoop(w),w===null?Bi.stop():Bi.start()},gt.addEventListener("sessionstart",jn),gt.addEventListener("sessionend",jh),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(z),z=gt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,z,L),m=At.get(w,x.length),m.init(z),x.push(m),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Yt.setFromProjectionMatrix(tt,Zn,z.reversedDepth),J=this.localClippingEnabled,Xt=pt.init(this.clippingPlanes,J),g=W.get(w,M.length),g.init(),M.push(g),gt.enabled===!0&&gt.isPresenting===!0){const mt=v.xr.getDepthSensingMesh();mt!==null&&Yo(mt,z,-1/0,v.sortObjects)}Yo(w,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(rt,at),kt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,kt&&Pt.addToRenderList(g,w),this.info.render.frame++,Xt===!0&&pt.beginShadows();const X=m.state.shadowsArray;Ct.render(X,w,z),Xt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,B=g.transmissive;if(m.setupLights(),z.isArrayCamera){const mt=z.cameras;if(B.length>0)for(let wt=0,Ot=mt.length;wt<Ot;wt++){const Ut=mt[wt];Kh(Y,B,w,Ut)}kt&&Pt.render(w);for(let wt=0,Ot=mt.length;wt<Ot;wt++){const Ut=mt[wt];Jh(g,w,Ut,Ut.viewport)}}else B.length>0&&Kh(Y,B,w,z),kt&&Pt.render(w),Jh(g,w,z);L!==null&&A===0&&(dt.updateMultisampleRenderTarget(L),dt.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(v,w,z),St.resetDefaultState(),b=-1,S=null,x.pop(),x.length>0?(m=x[x.length-1],Xt===!0&&pt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Yo(w,z,X,Y){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Yt.intersectsSprite(w)){Y&&ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(tt);const wt=O.update(w),Ot=w.material;Ot.visible&&g.push(w,wt,Ot,X,ht.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Yt.intersectsObject(w))){const wt=O.update(w),Ot=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ht.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ht.copy(wt.boundingSphere.center)),ht.applyMatrix4(w.matrixWorld).applyMatrix4(tt)),Array.isArray(Ot)){const Ut=wt.groups;for(let qt=0,jt=Ut.length;qt<jt;qt++){const Ht=Ut[qt],ae=Ot[Ht.materialIndex];ae&&ae.visible&&g.push(w,wt,ae,X,ht.z,Ht)}}else Ot.visible&&g.push(w,wt,Ot,X,ht.z,null)}}const mt=w.children;for(let wt=0,Ot=mt.length;wt<Ot;wt++)Yo(mt[wt],z,X,Y)}function Jh(w,z,X,Y){const B=w.opaque,mt=w.transmissive,wt=w.transparent;m.setupLightsView(X),Xt===!0&&pt.setGlobalState(v.clippingPlanes,X),Y&&Q.viewport(I.copy(Y)),B.length>0&&la(B,z,X),mt.length>0&&la(mt,z,X),wt.length>0&&la(wt,z,X),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Kh(w,z,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Fi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?sa:ei,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const mt=m.state.transmissionRenderTarget[Y.id],wt=Y.viewport||I;mt.setSize(wt.z*v.transmissionResolutionScale,wt.w*v.transmissionResolutionScale);const Ot=v.getRenderTarget(),Ut=v.getActiveCubeFace(),qt=v.getActiveMipmapLevel();v.setRenderTarget(mt),v.getClearColor(D),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),kt&&Pt.render(X);const jt=v.toneMapping;v.toneMapping=Li;const Ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),Xt===!0&&pt.setGlobalState(v.clippingPlanes,Y),la(w,X,Y),dt.updateMultisampleRenderTarget(mt),dt.updateRenderTargetMipmap(mt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let ge=0,Ie=z.length;ge<Ie;ge++){const Se=z[ge],xe=Se.object,Gt=Se.geometry,Te=Se.material,ce=Se.group;if(Te.side===gn&&xe.layers.test(Y.layers)){const hn=Te.side;Te.side=on,Te.needsUpdate=!0,Zh(xe,X,Y,Gt,Te,ce),Te.side=hn,Te.needsUpdate=!0,ae=!0}}ae===!0&&(dt.updateMultisampleRenderTarget(mt),dt.updateRenderTargetMipmap(mt))}v.setRenderTarget(Ot,Ut,qt),v.setClearColor(D,H),Ht!==void 0&&(Y.viewport=Ht),v.toneMapping=jt}function la(w,z,X){const Y=z.isScene===!0?z.overrideMaterial:null;for(let B=0,mt=w.length;B<mt;B++){const wt=w[B],Ot=wt.object,Ut=wt.geometry,qt=wt.group;let jt=wt.material;jt.allowOverride===!0&&Y!==null&&(jt=Y),Ot.layers.test(X.layers)&&Zh(Ot,z,X,Ut,jt,qt)}}function Zh(w,z,X,Y,B,mt){w.onBeforeRender(v,z,X,Y,B,mt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,z,X,Y,w,mt),B.transparent===!0&&B.side===gn&&B.forceSinglePass===!1?(B.side=on,B.needsUpdate=!0,v.renderBufferDirect(X,z,Y,B,w,mt),B.side=Ni,B.needsUpdate=!0,v.renderBufferDirect(X,z,Y,B,w,mt),B.side=gn):v.renderBufferDirect(X,z,Y,B,w,mt),w.onAfterRender(v,z,X,Y,B,mt)}function ha(w,z,X){z.isScene!==!0&&(z=xt);const Y=ot.get(w),B=m.state.lights,mt=m.state.shadowsArray,wt=B.state.version,Ot=q.getParameters(w,B.state,mt,z,X),Ut=q.getProgramCacheKey(Ot);let qt=Y.programs;Y.environment=w.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(w.isMeshStandardMaterial?Vt:$t).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",it),qt=new Map,Y.programs=qt);let jt=qt.get(Ut);if(jt!==void 0){if(Y.currentProgram===jt&&Y.lightsStateVersion===wt)return tu(w,Ot),jt}else Ot.uniforms=q.getUniforms(w),w.onBeforeCompile(Ot,v),jt=q.acquireProgram(Ot,Ut),qt.set(Ut,jt),Y.uniforms=Ot.uniforms;const Ht=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=pt.uniform),tu(w,Ot),Y.needsLights=xp(w),Y.lightsStateVersion=wt,Y.needsLights&&(Ht.ambientLightColor.value=B.state.ambient,Ht.lightProbe.value=B.state.probe,Ht.directionalLights.value=B.state.directional,Ht.directionalLightShadows.value=B.state.directionalShadow,Ht.spotLights.value=B.state.spot,Ht.spotLightShadows.value=B.state.spotShadow,Ht.rectAreaLights.value=B.state.rectArea,Ht.ltc_1.value=B.state.rectAreaLTC1,Ht.ltc_2.value=B.state.rectAreaLTC2,Ht.pointLights.value=B.state.point,Ht.pointLightShadows.value=B.state.pointShadow,Ht.hemisphereLights.value=B.state.hemi,Ht.directionalShadowMap.value=B.state.directionalShadowMap,Ht.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ht.spotShadowMap.value=B.state.spotShadowMap,Ht.spotLightMatrix.value=B.state.spotLightMatrix,Ht.spotLightMap.value=B.state.spotLightMap,Ht.pointShadowMap.value=B.state.pointShadowMap,Ht.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=jt,Y.uniformsList=null,jt}function Qh(w){if(w.uniformsList===null){const z=w.currentProgram.getUniforms();w.uniformsList=io.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function tu(w,z){const X=ot.get(w);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function _p(w,z,X,Y,B){z.isScene!==!0&&(z=xt),dt.resetTextureUnits();const mt=z.fog,wt=Y.isMeshStandardMaterial?z.environment:null,Ot=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ir,Ut=(Y.isMeshStandardMaterial?Vt:$t).get(Y.envMap||wt),qt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,ge=!!X.morphAttributes.color;let Ie=Li;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ie=v.toneMapping);const Se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=Se!==void 0?Se.length:0,Gt=ot.get(Y),Te=m.state.lights;if(Xt===!0&&(J===!0||w!==S)){const Je=w===S&&Y.id===b;pt.setState(Y,w,Je)}let ce=!1;Y.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Te.state.version||Gt.outputColorSpace!==Ot||B.isBatchedMesh&&Gt.batching===!1||!B.isBatchedMesh&&Gt.batching===!0||B.isBatchedMesh&&Gt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Gt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Gt.instancing===!1||!B.isInstancedMesh&&Gt.instancing===!0||B.isSkinnedMesh&&Gt.skinning===!1||!B.isSkinnedMesh&&Gt.skinning===!0||B.isInstancedMesh&&Gt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Gt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Gt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Gt.instancingMorph===!1&&B.morphTexture!==null||Gt.envMap!==Ut||Y.fog===!0&&Gt.fog!==mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==pt.numPlanes||Gt.numIntersection!==pt.numIntersection)||Gt.vertexAlphas!==qt||Gt.vertexTangents!==jt||Gt.morphTargets!==Ht||Gt.morphNormals!==ae||Gt.morphColors!==ge||Gt.toneMapping!==Ie||Gt.morphTargetsCount!==xe)&&(ce=!0):(ce=!0,Gt.__version=Y.version);let hn=Gt.currentProgram;ce===!0&&(hn=ha(Y,z,B));let ps=!1,un=!1,pr=!1;const Ae=hn.getUniforms(),yn=Gt.uniforms;if(Q.useProgram(hn.program)&&(ps=!0,un=!0,pr=!0),Y.id!==b&&(b=Y.id,un=!0),ps||S!==w){Q.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ae.setValue(C,"projectionMatrix",w.projectionMatrix),Ae.setValue(C,"viewMatrix",w.matrixWorldInverse);const sn=Ae.map.cameraPosition;sn!==void 0&&sn.setValue(C,K.setFromMatrixPosition(w.matrixWorld)),$.logarithmicDepthBuffer&&Ae.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ae.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,un=!0,pr=!0)}if(B.isSkinnedMesh){Ae.setOptional(C,B,"bindMatrix"),Ae.setOptional(C,B,"bindMatrixInverse");const Je=B.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ae.setValue(C,"boneTexture",Je.boneTexture,dt))}B.isBatchedMesh&&(Ae.setOptional(C,B,"batchingTexture"),Ae.setValue(C,"batchingTexture",B._matricesTexture,dt),Ae.setOptional(C,B,"batchingIdTexture"),Ae.setValue(C,"batchingIdTexture",B._indirectTexture,dt),Ae.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&Ae.setValue(C,"batchingColorTexture",B._colorsTexture,dt));const Mn=X.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&ct.update(B,X,hn),(un||Gt.receiveShadow!==B.receiveShadow)&&(Gt.receiveShadow=B.receiveShadow,Ae.setValue(C,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(yn.envMap.value=Ut,yn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(yn.envMapIntensity.value=z.environmentIntensity),un&&(Ae.setValue(C,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&vp(yn,pr),mt&&Y.fog===!0&&st.refreshFogUniforms(yn,mt),st.refreshMaterialUniforms(yn,Y,k,j,m.state.transmissionRenderTarget[w.id]),io.upload(C,Qh(Gt),yn,dt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(io.upload(C,Qh(Gt),yn,dt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ae.setValue(C,"center",B.center),Ae.setValue(C,"modelViewMatrix",B.modelViewMatrix),Ae.setValue(C,"normalMatrix",B.normalMatrix),Ae.setValue(C,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Je=Y.uniformsGroups;for(let sn=0,$o=Je.length;sn<$o;sn++){const ki=Je[sn];Qt.update(ki,hn),Qt.bind(ki,hn)}}return hn}function vp(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function xp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,z,X){const Y=ot.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ot.get(w.texture).__webglTexture=z,ot.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){const X=ot.get(w);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const yp=C.createFramebuffer();this.setRenderTarget=function(w,z=0,X=0){L=w,T=z,A=X;let Y=!0,B=null,mt=!1,wt=!1;if(w){const Ut=ot.get(w);if(Ut.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(C.FRAMEBUFFER,null),Y=!1;else if(Ut.__webglFramebuffer===void 0)dt.setupRenderTarget(w);else if(Ut.__hasExternalTextures)dt.rebindTextures(w,ot.get(w.texture).__webglTexture,ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ht=w.depthTexture;if(Ut.__boundDepthTexture!==Ht){if(Ht!==null&&ot.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(w)}}const qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(wt=!0);const jt=ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(jt[z])?B=jt[z][X]:B=jt[z],mt=!0):w.samples>0&&dt.useMultisampledRTT(w)===!1?B=ot.get(w).__webglMultisampledFramebuffer:Array.isArray(jt)?B=jt[X]:B=jt,I.copy(w.viewport),U.copy(w.scissor),V=w.scissorTest}else I.copy(vt).multiplyScalar(k).floor(),U.copy(Et).multiplyScalar(k).floor(),V=zt;if(X!==0&&(B=yp),Q.bindFramebuffer(C.FRAMEBUFFER,B)&&Y&&Q.drawBuffers(w,B),Q.viewport(I),Q.scissor(U),Q.setScissorTest(V),mt){const Ut=ot.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ut.__webglTexture,X)}else if(wt){const Ut=z;for(let qt=0;qt<w.textures.length;qt++){const jt=ot.get(w.textures[qt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+qt,jt.__webglTexture,X,Ut)}}else if(w!==null&&X!==0){const Ut=ot.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ut.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(w,z,X,Y,B,mt,wt,Ot=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Ut=Ut[wt]),Ut){Q.bindFramebuffer(C.FRAMEBUFFER,Ut);try{const qt=w.textures[Ot],jt=qt.format,Ht=qt.type;if(!$.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-Y&&X>=0&&X<=w.height-B&&(w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ot),C.readPixels(z,X,Y,B,Dt.convert(jt),Dt.convert(Ht),mt))}finally{const qt=L!==null?ot.get(L).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,z,X,Y,B,mt,wt,Ot=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Ut=Ut[wt]),Ut)if(z>=0&&z<=w.width-Y&&X>=0&&X<=w.height-B){Q.bindFramebuffer(C.FRAMEBUFFER,Ut);const qt=w.textures[Ot],jt=qt.format,Ht=qt.type;if(!$.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ae),C.bufferData(C.PIXEL_PACK_BUFFER,mt.byteLength,C.STREAM_READ),w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ot),C.readPixels(z,X,Y,B,Dt.convert(jt),Dt.convert(Ht),0);const ge=L!==null?ot.get(L).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,ge);const Ie=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await D0(C,Ie,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ae),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,mt),C.deleteBuffer(ae),C.deleteSync(Ie),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,X=0){const Y=Math.pow(2,-X),B=Math.floor(w.image.width*Y),mt=Math.floor(w.image.height*Y),wt=z!==null?z.x:0,Ot=z!==null?z.y:0;dt.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,X,0,0,wt,Ot,B,mt),Q.unbindTexture()};const Mp=C.createFramebuffer(),Sp=C.createFramebuffer();this.copyTextureToTexture=function(w,z,X=null,Y=null,B=0,mt=null){mt===null&&(B!==0?(Jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=B,B=0):mt=0);let wt,Ot,Ut,qt,jt,Ht,ae,ge,Ie;const Se=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(X!==null)wt=X.max.x-X.min.x,Ot=X.max.y-X.min.y,Ut=X.isBox3?X.max.z-X.min.z:1,qt=X.min.x,jt=X.min.y,Ht=X.isBox3?X.min.z:0;else{const Mn=Math.pow(2,-B);wt=Math.floor(Se.width*Mn),Ot=Math.floor(Se.height*Mn),w.isDataArrayTexture?Ut=Se.depth:w.isData3DTexture?Ut=Math.floor(Se.depth*Mn):Ut=1,qt=0,jt=0,Ht=0}Y!==null?(ae=Y.x,ge=Y.y,Ie=Y.z):(ae=0,ge=0,Ie=0);const xe=Dt.convert(z.format),Gt=Dt.convert(z.type);let Te;z.isData3DTexture?(dt.setTexture3D(z,0),Te=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(dt.setTexture2DArray(z,0),Te=C.TEXTURE_2D_ARRAY):(dt.setTexture2D(z,0),Te=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);const ce=C.getParameter(C.UNPACK_ROW_LENGTH),hn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ps=C.getParameter(C.UNPACK_SKIP_PIXELS),un=C.getParameter(C.UNPACK_SKIP_ROWS),pr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Se.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Se.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,qt),C.pixelStorei(C.UNPACK_SKIP_ROWS,jt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ht);const Ae=w.isDataArrayTexture||w.isData3DTexture,yn=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){const Mn=ot.get(w),Je=ot.get(z),sn=ot.get(Mn.__renderTarget),$o=ot.get(Je.__renderTarget);Q.bindFramebuffer(C.READ_FRAMEBUFFER,sn.__webglFramebuffer),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,$o.__webglFramebuffer);for(let ki=0;ki<Ut;ki++)Ae&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ot.get(w).__webglTexture,B,Ht+ki),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ot.get(z).__webglTexture,mt,Ie+ki)),C.blitFramebuffer(qt,jt,wt,Ot,ae,ge,wt,Ot,C.DEPTH_BUFFER_BIT,C.NEAREST);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||ot.has(w)){const Mn=ot.get(w),Je=ot.get(z);Q.bindFramebuffer(C.READ_FRAMEBUFFER,Mp),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,Sp);for(let sn=0;sn<Ut;sn++)Ae?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mn.__webglTexture,B,Ht+sn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Mn.__webglTexture,B),yn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Je.__webglTexture,mt,Ie+sn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Je.__webglTexture,mt),B!==0?C.blitFramebuffer(qt,jt,wt,Ot,ae,ge,wt,Ot,C.COLOR_BUFFER_BIT,C.NEAREST):yn?C.copyTexSubImage3D(Te,mt,ae,ge,Ie+sn,qt,jt,wt,Ot):C.copyTexSubImage2D(Te,mt,ae,ge,qt,jt,wt,Ot);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else yn?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Te,mt,ae,ge,Ie,wt,Ot,Ut,xe,Gt,Se.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(Te,mt,ae,ge,Ie,wt,Ot,Ut,xe,Se.data):C.texSubImage3D(Te,mt,ae,ge,Ie,wt,Ot,Ut,xe,Gt,Se):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,mt,ae,ge,wt,Ot,xe,Gt,Se.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,mt,ae,ge,Se.width,Se.height,xe,Se.data):C.texSubImage2D(C.TEXTURE_2D,mt,ae,ge,wt,Ot,xe,Gt,Se);C.pixelStorei(C.UNPACK_ROW_LENGTH,ce),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,hn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ps),C.pixelStorei(C.UNPACK_SKIP_ROWS,un),C.pixelStorei(C.UNPACK_SKIP_IMAGES,pr),mt===0&&z.generateMipmaps&&C.generateMipmap(Te),Q.unbindTexture()},this.initRenderTarget=function(w){ot.get(w).__webglFramebuffer===void 0&&dt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?dt.setTextureCube(w,0):w.isData3DTexture?dt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?dt.setTexture2DArray(w,0):dt.setTexture2D(w,0),Q.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,Q.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const Tr=new P;function bn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Tr.copy(t),Tr[n]=0,Tr.normalize();const l=.5*a/(a+o),h=1-Tr.angleTo(i)/c;return Math.sign(Tr[e])===1?h*l:o/(a+o)+l+l*(1-h)}class Lh extends ds{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new P,g=.5/a;for(let m=0,M=0;m<u.length;m+=3,M+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[M+0]=bn(_,l,"z","y",r,n),d[M+1]=1-bn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[M+0]=1-bn(_,l,"z","y",r,n),d[M+1]=1-bn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[M+0]=1-bn(_,l,"x","z",r,t),d[M+1]=bn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[M+0]=1-bn(_,l,"x","z",r,t),d[M+1]=1-bn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[M+0]=1-bn(_,l,"x","y",r,t),d[M+1]=1-bn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[M+0]=bn(_,l,"x","y",r,t),d[M+1]=1-bn(_,l,"y","x",r,e);break}}static fromJSON(t){return new Lh(t.width,t.height,t.depth,t.segments,t.radius)}}const Nc=new Map,sy=new ds,ry=new zo(1,32,20),Fc=new Map;function Tt(i,t=0,e=0,n=0){const s=new Pr;return i.add(s),s.position.set(t,e,n),s}function ay(i){return typeof i!="string"?i:(Nc.has(i)||Nc.set(i,new nn({color:i,roughness:.8})),Nc.get(i))}function Pe(i,t,e,n=0,s=0,r=0){const a=new Oe(t,ay(e));return a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,i.add(a),a}function et(i,t,e,n,s,r,a,o,c=0){if(!c){const h=Pe(i,sy,t,e,n,s);return h.scale.set(r,a,o),h}const l=[r,a,o,c].join("/");return Fc.has(l)||Fc.set(l,new Lh(r,a,o,3,c)),Pe(i,Fc.get(l),t,e,n,s)}function nt(i,t,e,n,s,r,a,o){const c=Pe(i,ry,t,e,n,s);return c.scale.set(r,a,o),c}function me(i,t,e,n,s,r,a,o,c=40){return Pe(i,new No(r,a,o,c),t,e,n,s)}function Ee(i,t,e,n,s,r,a){return Pe(i,new aa(r,a,12,48),t,e,n,s)}function _n(i,t,e,...n){const s=new Mo(n.map(r=>new P(...r)));return Pe(i,new Bo(s,Math.max(8,n.length*4),e,10,!1),t)}function Gn(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new gm(n);return s.colorSpace=mn,s.anisotropy=8,s}const oy=Gn(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#30100aff"),t.addColorStop(.48,"#40120588"),t.addColorStop(1,"#561a0500"),i.fillStyle=t,i.fillRect(0,0,128,128)});function je(i,t,e,n,s,r,a=.48){const o=new qn({map:oy,transparent:!0,opacity:a,depthWrite:!1}),c=Pe(i,new xn(s,r),o,t,e+.009,n);return c.rotation.x=-Math.PI/2,c.castShadow=c.receiveShadow=!1,c}function $n(i,t,e,n,s,r){const a=Tt(i,e,n,s);a.scale.setScalar(r),nt(a,t,0,-.26,0,.58,.43,.12);for(const o of[-1,1])nt(a,t,.255*o,.49,0,.188,.285,.095).rotation.z=-o*.24,nt(a,t,.69*o,.16,-.15,.165,.24,.09).rotation.z=-o*.52;return a}const zs="#fff1ce",Rf="#331d24",cy="#ff9326",ly="#bf4b18";function hy(i,t){const e=Tt(i,t*.343,.263,-.045);e.rotation.z=-t*.27;for(const n of[!1,!0]){const s=new Eh;s.moveTo(-.19,-.065),s.quadraticCurveTo(-.145,.125,-.041,.315),s.quadraticCurveTo(0,.378,.041,.315),s.quadraticCurveTo(.145,.125,.19,-.065),s.closePath();const r=new Fo(s,{depth:n?.01:.07,bevelSize:.035,bevelThickness:.054,bevelSegments:5}),a=Pe(e,r,n?"#ff897a":cy,0,n?.014:0,n?.075:-.065);n&&a.scale.set(.66,.72,.45)}return e}function Oc(i,t,e,n){const s=new P(...t),r=new P(...e),a=s.clone().cross(r).normalize(),o=[],c=[];for(let h=0;h<=30;h++){const u=h/30;for(let f=0;f<=6;f++){const d=s.clone().lerp(r,u).addScaledVector(a,(f/3-1)*n*Math.sin(Math.PI*u)**.6).normalize();o.push(.545*d.x,.46*d.y,.456*d.z);const p=h*7+f;h&&f&&c.push(p-8,p-1,p,p-8,p,p-7)}}const l=new Le;l.setAttribute("position",new re(o,3)),l.setIndex(c),l.computeVertexNormals(),Pe(i,l,new nn({color:ly,side:gn})).castShadow=!1}function ql(i,t=!1){const e=t?"#fff2d5":"#ff9326",n=t?"#26212c":"#bf4b18",s=t?"#1e9cb7":"#e93022",r=Tt(i),a=Tt(r);nt(a,e,0,.608,-.11,.402,.418,.67),nt(a,zs,0,.57,.245,.333,.375,.337);for(const D of[-.47,-.26,-.05]){const H=Math.sqrt(1-((D+.11)/.67)**2);nt(a,n,0,.72,D,.39*H,.315*H,.062).rotation.x=.13}function o(D,H){const F=new P(.218*H,.54,D?.328:-.483),j=Tt(r,F.x,F.y,F.z);nt(j,e,0,-.165,0,.146,.29,.141),D||nt(a,e,F.x,.534,F.z-.022,.19,.303,.253);const k=Tt(r,F.x,.139,F.z+.03);nt(k,zs,0,0,0,.151,.139,.172);for(const rt of[-.05,.05])nt(k,"#edc49b",rt,-.039,.155,.006,.039,.008);return{front:D,side:H,hip:F,leg:j,paw:k}}const c=[o(!0,-1),o(!0,1),o(!1,-1),o(!1,1)],l=Tt(a,0,.68,-.63),h=new Mo([[0,0,0],[0,.145,-.28],[-.05,.47,-.49],[-.12,.83,-.54],[-.13,.98,-.714],[-.09,.91,-.86]].map(D=>new P(...D)));for(let D=0;D<9;D++){const H=new Mo(Array.from({length:6},(F,j)=>h.getPointAt((D+j/5)/9)));Pe(l,new Bo(H,9,.104,18),D===8?zs:D%2?n:e)}const u=h.getPoint(1);nt(l,zs,u.x,u.y,u.z,.104,.104,.104),t&&(l.scale.setScalar(.62),nt(a,"#342939",-.083,.83,-.32,.302,.184,.382),nt(a,"#ff962e",.213,.715,-.17,.198,.254,.374));const f=Tt(a,0,.852,.307);f.rotation.x=.16,Ee(f,s,0,0,0,.313,.091).rotation.x=Math.PI/2,nt(f,s,.314,-.018,.02,.105,.11,.11);for(const D of[-1,1])nt(f,s,.421,D*.006,-.112,.094,.047,.189).rotation.x=D*.59;const d=Tt(f,0,-.102,.39);Ee(d,"#934623",0,.066,0,.046,.016),nt(d,"#ffc52e",0,0,0,.095,.095,.095),nt(d,Rf,0,-.03,.089,.019,.019,.009);const p=Tt(a,0,1.174,.386);nt(p,e,0,0,0,.54,.455,.45),t?(nt(p,"#ed832d",.222,.162,.181,.268,.285,.212),nt(p,"#302735",-.29,.196,.098,.235,.216,.207)):Oc(p,[0,.32,-1],[0,.36,1],.129);const _=[],g=[];for(const D of[-1,1]){const H=hy(p,D);if(t){const j=H.children[0];j.material=new nn({color:D<0?"#302634":"#ef8b33"}),D>0&&(H.scale.y=.64)}g.push(H),Oc(p,[D*.36,.51,-.8],[D*.31,.49,.88],.093);for(const j of[-.175,.105])Oc(p,[D*.61,j+.13,-.57],[D*.76,j,.6],.071);nt(p,zs,D*.123,-.189,.348,.192,.144,.108);const F=Tt(p,D*.218,.009,.407);F.rotation.y=D*.36,nt(F,"#46231b",0,0,0,.099,.126,.038),nt(F,"#f5ae34",0,-.006,.01,.089,.11,.036),nt(F,"#201921",.014,.014,.024,.073,.103,.033),nt(F,"#fffceb",-.012,.066,.055,.027,.027,.008),nt(F,"#fffceb",.05,-.027,.052,.009,.009,.005),_.push(F),nt(p,n,D*.201,.165,.38,.075,.021,.021).rotation.z=D*.36,_n(p,Rf,.009,[0,-.142,.465],[D*.067,-.188,.462],[D*.128,-.158,.456]);for(let j=0;j<2;j++){const k=-.151-j*.058;_n(p,"#60331d",.005,[D*.266,k,.416],[D*.44,k+.02-j*.018,.387],[D*(.68-j*.04),k+.066-j*.107,.33]).castShadow=!1}for(const[j,k]of[[.173,-.155],[.211,-.192],[.233,-.145]])nt(p,"#bc7861",D*j,k,.449-(j-.173)*.27,.01,.01,.01)}nt(p,"#70312b",0,-.113,.47,.061,.039,.029),nt(p,"#ff9d89",0,-.103,.488,.048,.022,.017);const m=nt(p,"#882f2e",0,-.2,.457,.062,.047,.012),M=Tt(p,0,-.207,.543),x=new P(0,-1,0),v=new P,R=r.position.clone();let T=0,A=0,L=0,b=0,S=0;function I(D,H,F,j,k,rt=0,at=0,vt=0,Et=!1,zt=0){const Yt=Ne.clamp(D-T,0,.1),Xt=Math.hypot(r.position.x-R.x,r.position.z-R.z);R.copy(r.position),T=D;const J=!Et&&(k!==0||A>0&&A<.2&&!vt);A=k;const tt=Number(Et),K=Et?0:vt,ht=Et?0:zt,xt=J?1-ht:0,kt=xt*Ne.smoothstep(-k,0,.95),se=xt-kt,C=Et?0:H;b=Ne.damp(b,C,24,Yt),S=Ne.damp(S,rt,16,Yt);const G=J||Et?0:b*(1-K)*(1-ht),Z=S*G,$=1.76+.54*S,Q=Xt||Yt*(4.95+2.7*S);C&&!J&&Q<1.5&&(L=(L+Q/$)%1);const ft=L*2*Math.PI,ot=-Math.cos(ft*2-Math.PI*S),dt=Math.sin(ft)*Z,$t=(.035+.034*S)*G*ot,Vt=.11*dt+.16*ht+.08*tt,E=.19*K+.18*tt+.09*ht;a.scale.set(1+E*.48-Vt*.2,1-E-Vt*.32,1+Vt+.08*K),a.position.set(0,.009+.009*Math.sin(D*2.7)+.038*G+$t-.05*K-.064*tt,.19*F+.18*ht),a.rotation.set(.045*G+.102*dt-.16*k+.09*ht+.08*tt,0,.24*at+.044*G*Math.sin(ft)*(1-S)),a.updateMatrix(),p.scale.set(1/a.scale.x,1/a.scale.y,1/a.scale.z),p.position.y=1.174-.046*Z-.069*tt-.055*ht-.42*$t,p.rotation.set(.095+.028*Math.sin(2*D)+F*.17-j*.24-.07*tt-.065*dt,-.51*(1-b)*(1-tt)*(1-ht)+Math.sin(D*.97)*.089-.15*at,.052*Math.sin(D*1.7)-.56*a.rotation.z),l.rotation.set(-.14-.46*G-.12*Z-.42*tt-.48*ht-.35*xt-.09*Math.cos(D*3.3),.72+.15*Math.sin(D*2.1)+.09*G*Math.sin(ft-.8)-.08*at,.12*Math.sin(D*2.1)-.12*dt,"YXZ"),_.forEach(O=>O.scale.y=1-.96*Math.max(0,Math.cos(D*1.91))**270),g[0].rotation.z=.27+.24*Math.max(0,Math.cos(D*2.4))**20;for(const O of g)O.rotation.x=-.34*Z-.32*ht-.2*tt-.16*K;d.rotation.x=.28*G*Math.sin(ft*2-.6)+.31*k,m.visible=j>.16;const y=.29-.06*S;for(const{front:O,side:q,hip:st,leg:W,paw:At}of c){const pt=O===q<0?0:.5,Ct=(L+1-pt+q*.19*S+y/2)%1,Pt=Ne.clamp((Ct-y)/(1-y),0,1),ct=$*(y/2-Math.min(Ct,y)+y*Ne.smoothstep(Pt,0,1)),Mt=Math.sin(Math.PI*Pt)**2*G,Rt=O&&q>0?F:0,Dt=O?-.1*se+.18*kt+.18*tt+.81*ht:.16*se-.09*kt+.08*tt-.33*ht;At.position.set(st.x+q*(.046*tt+.05*K+.065*ht+.09*Rt),.139+(.19+.07*S)*Mt+.206*se+.32*ht+.39*Rt,st.z+.03+ct*G+Dt+.19*F+.38*Rt),At.rotation.x=Mt*(.78-1.18*Pt)+.49*se-.37*ht-.56*Rt,W.position.copy(st).applyMatrix4(a.matrix),v.subVectors(At.position,W.position),W.scale.y=v.length()/.407,W.quaternion.setFromUnitVectors(x,v.normalize())}}const U=nt(p,"#ff8a8a",0,-.251,.469,.058,.086,.02);U.visible=!1;function V(D,H){const F=Math.sin(Math.PI*Ne.clamp(H,0,1)),j=F*F,k=D==="groom",rt=D==="crouch"||D==="back",at=D==="sit";U.visible=k&&F>.22;for(const[vt,Et]of g.entries())Et.rotation.y=D==="ear"?(vt?-1:1)*Math.sin(H*9)*F:0,rt&&(Et.rotation.x-=.65*F);if(D){if((D==="glance"||D==="ear")&&(p.rotation.y+=1.05*F,p.rotation.x-=.25*F),D==="tilt"&&(p.rotation.z+=.47*F,p.rotation.x-=.21*F),D==="blink"||k)for(const vt of _)vt.scale.y*=1-.97*F;D==="startle"&&(p.position.y+=.14*F,p.rotation.x-=.27*F,l.rotation.x+=.49*F),(at||rt)&&(a.scale.y*=1-(at?.16:.36)*F,a.rotation.x+=F*(at?-.39:.115),a.position.y-=(at?.076:.02)*F,p.rotation.x+=F*(at?.52:-.22),l.rotation.x-=.61*F),k&&(p.rotation.x+=F*(.46+.12*Math.sin(H*20)),p.rotation.y+=.78*F),a.updateMatrix();for(const{front:vt,side:Et,hip:zt,leg:Yt,paw:Xt}of c)vt&&Et>0&&(k||D==="hover")&&(Xt.position.y+=F*(k?.45:.31),Xt.position.z+=F*(k?.28:.23)),vt&&D==="knead"&&(Xt.position.y+=j*.16*(1+Et*Math.sin(H*21))),D==="back"&&(Xt.position.y+=F*.132*Math.max(0,Et*(vt?1:-1)*Math.sin(H*18))),at&&!vt&&(Xt.position.z+=.34*F),Yt.position.copy(zt).applyMatrix4(a.matrix),v.subVectors(Xt.position,Yt.position),Yt.scale.y=v.length()/.407,Yt.quaternion.setFromUnitVectors(x,v.normalize())}}return{root:r,animate:I,mouthAnchor:M,perform:V,head:p,ears:g}}function uy(i,t=!1){const e=Tt(i),n=Tt(e,0,1.5,0),s="#f3a274",r=t?"#605457":"#362337",a=t?"#fffaf1":"#314674",o=t?"#286570":"#28304b",c=[],l=[];nt(n,a,0,.325,0,.552,.708,.389),me(n,a,0,.29,0,.48,.56,.94),me(n,"#233555",0,-.185,0,.556,.525,.117),h();function h(){nt(n,"#f6b64b",0,.34,.535,.14,.108,.025);for(const g of[-.167,-.06,.06,.167])nt(n,"#f6b64b",g,.49-Math.abs(g)*.39,.512,.046,.06,.02)}const u=Tt(n,0,1.423,0);et(u,s,0,0,0,1.05,1.05,.925,.415),nt(u,r,0,.247,-.083,.617,.547,.55),nt(u,r,-.208,.44,.27,.47,.207,.261).rotation.z=.24,nt(u,r,.374,.396,.235,.295,.242,.251).rotation.z=-.62,nt(u,r,.032,.708,.054,.086,.203,.104).rotation.z=-.71,nt(u,"#d47957",0,-.106,.46,.083,.057,.056);const f=nt(u,"#692e2c",0,-.269,.454,.088,.018,.015);et(u,r,0,0,.514,.14,.033,.036);const d=[];for(const g of[-1,1]){nt(u,s,g*.526,-.055,0,.102,.139,.083),nt(u,r,g*.222,-.011,.47,.043,.07,.021),Ee(u,r,g*.227,0,.511,.174,.024),et(u,r,g*.428,0,.3,.03,.043,.434).rotation.y=-g*.21,d.push(nt(u,r,g*.21,.216,.437,.117,.028,.038)),nt(u,"#ed8668",g*.31,-.177,.415,.086,.042,.017).rotation.y=g*.43;const m=Tt(e,g*.245,1.35,0);me(m,o,0,-.56,0,.235,.177,1.145),nt(m,zs,0,-1.141,.064,.163,.149,.233),et(m,"#ffb42d",0,-1.228,.083,.381,.208,.592,.095),c.push(m);const M=Tt(n,g*.51,.65,0);nt(M,a,g*.064,-.25,0,.179,.403,.187).rotation.z=g*.21,nt(M,s,g*.122,-.645,.082,.132,.325,.14).rotation.x=-.31,nt(M,s,g*.122,-.893,.167,.152,.19,.145),l.push(M)}const p=Tt(l[0],-.114,-1.116,.155);p.visible=!t,et(p,"#183952",0,0,0,.321,.081,.55,.04),nt(p,"#abd3d4",0,-.043,-.13,.036,.007,.037);function _(g,m,M){n.position.y=1.5+.019*Math.sin(g*2)+m*.064*Math.abs(Math.sin(g*9)),n.rotation.x=m*.208,u.rotation.x=.26+.135*(1-M)+Math.sin(g*1.68)*.045,u.rotation.y=-.182*(1-M),f.scale.y=.018+.06*M;for(let x=0;x<2;x++){const v=x*2-1;d[x].rotation.z=v*(.56*M-.12),c[x].rotation.x=v*m*.52*Math.sin(g*9),l[x].rotation.x=t?-.26-.68*M:-v*m*.62*Math.sin(g*9)-(x===0?1.17*(1-M):0)-M*.98,l[x].rotation.z=v*M*.21}}return{root:e,animate:_}}const Ki="#252735",fy="#414354",Dr="#171420",Jn="#fff3da",so="#36ad71",ro="#17624f",jd="#80d994",Cf="#ffc35b";function dy(i,t){const e=Tt(i,.242*t,.209,-.035);e.scale.x=t;for(const n of[!1,!0]){const s=new Eh;s.moveTo(-.164,-.05),s.quadraticCurveTo(-.106,.13,.052,.303),s.quadraticCurveTo(.1,.354,.12,.273),t<0&&!n&&(s.lineTo(.135,.196),s.lineTo(.054,.148),s.lineTo(.148,.108)),s.quadraticCurveTo(.156,.048,.156,-.05),s.closePath();const r=new Fo(s,{depth:n?.01:.072,bevelSize:.017,bevelThickness:.032,bevelSegments:5}),a=Pe(e,r,n?"#dd8582":Ki,n?-.021:0,n?.006:0,n?.051:-.045);n&&a.scale.set(.57,.66,.53)}return e}function py(){const i=new zo(1,32,20),t=i.getAttribute("position");for(let e=0;e<t.count;e++){const n=t.getY(e);n>0&&t.setY(e,.38*n*(2-n))}return i.computeVertexNormals(),i}function my(i){_n(i,"#995033",.026,[.335,.487,.205],[.205,.585,.257],[0,.73,.28],[-.187,.854,.172],[-.225,.89,-.044],[-.123,.844,-.235],[.127,.653,-.323],[.283,.522,-.174],[.352,.456,.132]);const e=Tt(i,.333,.446,.212);e.rotation.y=.55;for(const n of[-1,1])nt(e,ro,.179,n*.044,0,.052,.087,.044).rotation.z=-n*.57;nt(e,ro,0,0,0,.17,.121,.071),nt(e,so,0,.01,.01,.164,.11,.072),_n(e,ro,.007,[-.068,.106,.023],[-.037,.048,.072],[-.032,-.023,.078],[-.073,-.084,.038]),nt(e,Cf,-.096,.024,.072,.025,.025,.012),nt(e,Dr,-.096,.024,.082,.011,.011,.006);for(const n of[.028,.078])_n(e,jd,.006,[n,.043,.076-n*.125],[n+.023,.005,.081-n*.14],[n,-.034,.075-n*.125]);return Ee(e,Cf,-.036,.121,0,.034,.009),e}const Jd=2.5,gy=3.1/Jd,zc=.54;function Pf(i,t,e){const n=t%1,s=Math.max(0,(n-zc)/(1-zc));i.position.z+=e*gy*(zc/2-n+s*s*(3-2*s)),i.position.y+=e*.134*Math.sin(Math.PI*s)**2}function If(i,t,e,n,s){i.position.y=(t+n)/2,i.position.z=(e+s)/2,i.rotation.x=Math.atan2(e-s,t-n),i.scale.y=Math.hypot(t-n,e-s)/2}function _y(i){const t=Tt(i),e=Tt(t,0,.59,-.063),n=Tt(e,0,-.59,.063);nt(n,Ki,0,.59,-.063,.261,.541,.258).rotation.x=.19,nt(n,Jn,0,.696,.148,.174,.327,.113).rotation.x=.12;const s=[-1,1].map(A=>{const L=nt(t,Ki,A*.201,.257,-.136,.178,.257,.247),b=nt(t,Ki,A*.201,.257,-.136,.09,.16,.095),S=nt(t,Jn,A*.286,.069,.041,.095,.069,.145),I=nt(t,Ki,A*.126,.455,.138,.105,.376,.108),U=Tt(t,A*.126,0,.246);nt(U,Jn,0,.147,-.052,.096,A<0?.128:.095,.099),nt(U,Jn,0,.087,0,.118,.087,.145);for(const V of[-.039,.039])nt(U,"#dbbfa2",V,.075,.134,.005,.028,.007);return{s:A,thigh:L,hock:b,rear:S,arm:I,front:U}}),r=Tt(t,-.129,.149,-.248);_n(r,Ki,.075,[0,0,0],[-.198,-.029,-.082],[-.38,-.063,.019],[-.426,-.069,.253],[-.39,-.046,.42],[-.305,.016,.515]);const a=Tt(r,-.305,.016,.515);nt(a,Jn,0,0,0,.076,.076,.076),_n(a,Jn,.075,[0,0,0],[.045,.051,.026],[.076,.123,.029]),nt(a,Jn,.076,.123,.029,.075,.075,.075);const o=my(n),c=Tt(n,0,.935,.015);Ee(c,ro,0,0,0,.209,.055).rotation.x=Math.PI/2,Ee(c,so,0,.021,0,.213,.054).rotation.x=Math.PI/2+.09;const l=Tt(c,-.21,-.022,.165);nt(l,so,-.092,-.081,0,.054,.137,.036).rotation.z=-.81,nt(l,jd,-.013,-.099,.022,.049,.12,.032).rotation.z=-.16,nt(l,so,0,0,.02,.08,.066,.057).rotation.z=.49;const h=Tt(n,0,.935,.015),u=Tt(h,0,.385,.077);nt(u,Ki,0,0,0,.432,.357,.365);const f=nt(u,Jn,0,-.213,.279,.165,.095,.094),d=Tt(u,0,-.164,.371);d.rotation.x=.11,nt(d,"#522331",0,-.033,0,.058,.052,.02),nt(d,"#ff8b83",0,-.059,.017,.036,.019,.006);const p=py(),_=[-1,1].map(A=>{const L=dy(u,A),b=Tt(u,A*.174,.033,.332);b.rotation.set(-.088,A*.361,A*.085,"YXZ"),Pe(b,p,Dr).scale.set(.116,.091,.04),Pe(b,p,"#69ce83",0,-.005,.007).scale.set(.104,.078,.041),Pe(b,p,"#b4e977",0,-.033,.024).scale.set(.085,.048,.024);const S=Tt(b,-A*.011,-.021,.047);nt(S,Dr,0,0,0,.035,.05,.013),nt(S,"#fffef0",-.014,.019,.012,.014,.014,.005),nt(S,Jn,.017,-.015,.011,.006,.006,.004);const I=Tt(u,A*.181,.111,.307);I.rotation.y=A*.397,nt(I,fy,0,0,0,.071,.016,.016),nt(u,Jn,A*.085,-.137,.301,.139,.097,.085),_n(u,Dr,.008,[0,-.124,.387],[0,-.151,.384],[A*.054,-.176,.382],[A*.111,A<0?-.159:-.143,.386]);for(let U=0;U<2;U++){const V=-.113-U*.044;nt(u,"#b7826d",A*(.145+U*.024),V,.377-U*.009,.009,.009,.008),_n(u,"#f2dcc2",.0045,[A*.186,V,.352],[A*.328,V+.012-U*.018,.323],[A*(.54-U*.032),V+.063-U*.092,.252]).castShadow=!1}return{s:A,pinna:L,eye:b,pupil:S,brow:I}});nt(u,Dr,0,-.1,.376,.052,.034,.025),nt(u,"#f28a83",0,-.094,.388,.043,.024,.018);let g,m=0,M=0,x=0,v=0,R=0;function T(A,L,b=!1,S=!1){const I=Math.max(0,A-(g??A));g=A,m+=I,A=m,M=Ne.damp(M,L?1:0,12,I),x=Ne.clamp(x+I*(b?7:-4),0,1),v=Ne.clamp(v+I*(S?8:b?-10:-5),0,1),b&&!S&&(R=(R+Jd*I)%1);const U=Ne.smoothstep(v,0,1),V=Ne.smoothstep(x,0,1)*(1-U),D=V+U,H=2*Math.PI*R,F=Math.sin(A*2.35),j=M*(.5+.5*Math.sin(A*17+.7*Math.sin(A*6)))*(.7+.3*Math.sin(A*4.2)),k=Math.tanh(3*Math.sin(A*1.13))*(1-M),rt=.008*F+.022*V*Math.sin(2*H-1.4),at=1.15*D-.1*U;e.position.y=.59+.044*D+rt,e.rotation.x=at,c.rotation.x=-.57*at,h.rotation.x=-.8*at,u.rotation.set(-.2*at+.032*Math.sin(A*1.7)-.083*M+.055*j,.117*Math.sin(A*.92)*(1-.8*M),.039*Math.sin(A*1.26)+.034*M);const vt=Math.max(0,Math.cos(A*1.63+1.7))**180;for(const{s:Et,pinna:zt,eye:Yt,pupil:Xt,brow:J}of _){const tt=Math.max(0,Math.cos(A*1.32+Et*1.7))**42;zt.rotation.z=-Et*(.168+.19*tt-.057*M),Yt.scale.y=(1-.95*vt)*(1+.22*M+.05*F),Xt.position.x=-Et*.011+.019*k,J.rotation.z=Et*(.11+.17*j),J.position.y=.111+(Et<0?.018:.006)*M}d.visible=j>.045,d.scale.y=j,f.position.y=-.213-.031*j;for(const{s:Et,thigh:zt,hock:Yt,rear:Xt,arm:J,front:tt}of s){const K=R+(Et<0?0:.5);tt.position.set(Et*(.126+.022*D),.13*U,.246+.164*D+.22*U),Xt.position.set(Et*(.286-.117*D),.069+.114*U,.041-.471*D-.16*U),Pf(tt,K,V),Pf(Xt,K+.215,V);const ht=tt.position,xt=Xt.position;If(J,.74+rt,.317,ht.y+.09,ht.z-.057),J.position.set(ht.x,Ne.lerp(.455+rt,J.position.y,D),Ne.lerp(.138,J.position.z,D)),J.rotation.x=Ne.lerp(-.17,J.rotation.x,D),J.scale.y=Ne.lerp(.376,J.scale.y,D);const kt=xt.z+.43;zt.position.set(Et*(.201-.032*D),.257+D*(.255+rt+.3*(xt.y-.069)),-.136+D*(-.266+.24*kt)),zt.scale.set(.178-.036*D,.257+.034*D,.247-.079*D),zt.rotation.x=-D*(.15+.9*kt),Yt.position.x=zt.position.x,If(Yt,zt.position.y,zt.position.z-.054*D,xt.y+.07*(1-D),xt.z-.036-.13*(1-D))}r.position.set(-.129+.068*D,.149+D*(.5+rt),-.248-.297*D),r.rotation.set(1.1*D+.065*V*Math.sin(H),.062*Math.sin(A*1.54)-2.35*D,0),a.rotation.z=.25*Math.sin(A*2.1)+.17*M,l.rotation.z=.058*F+.08*j,o.rotation.x=-at,o.rotation.z=.14+.029*Math.sin(A*2.35-.6)}return T(0,!1),g=void 0,{root:t,animate:T}}const Wn=.052,Zt=(i,t)=>({x:(i-544)*Wn,z:(t-166)*Wn}),ln=(i,t,e,n)=>({...Zt(i,t),w:e*Wn,d:n*Wn}),oe=ln(500,295,940,502),He=Zt(493,60),ta={x:0,z:0,w:5.58,d:3.35},Pn=1.5,Yl=ln(503,286,170,57),wn=ln(123,127,138,127),$l=ln(181,321,49,20),ao=ln(126,499,162,60),Eo=ln(366,280,69,42),oo=ln(807,208,121,62),co=ln(767,78,112,45),lo=ln(750,426,70,62),Kd=ln(637,429,73,39),Zd=[ln(462,143,32,32),ln(539,103,32,32),ln(544,224,32,32)],jl=[Zt(95,405),Zt(917,475)],Dh=[Zt(231,90),Zt(375,76),Zt(650,356)],ns=ln(694,270,7,51),Hs=.3;function Ve(i,t,e,n){return{...Zt((i+e)/2,(t+n)/2),w:Math.abs(i-e)*Wn||Hs,d:Math.abs(t-n)*Wn||Hs}}const vy=[Ve(30,44,970,44),Ve(970,44,970,546),Ve(30,546,970,546),Ve(30,44,30,546)],Qd=[Ve(275,44,275,187),Ve(275,253,275,395),Ve(275,480,275,546),Ve(30,310,275,310),Ve(403,44,403,106),Ve(403,182,403,235),Ve(403,395,492,395),Ve(577,395,694,395),Ve(694,44,694,85),Ve(694,158,694,245),Ve(694,296,694,446),Ve(694,515,694,546),Ve(694,346,815,346),Ve(898,346,970,346)],en=[...vy,...Qd],Uh=[{base:ta,h:Pn},{base:wn,h:1.12},{base:ao,h:1.55},{base:Yl,h:1.11},{base:Eo,h:1.38},{base:oo,h:1.78},{base:Kd,h:.98},...Zd.map(i=>({base:i,h:.88}))],Nh=[...en,co,$l,lo,...Dh.map(i=>({...i,w:.96,d:.96}))],tp=Uh.map(i=>i.base),Lt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),ue=(i,t,e)=>Math.max(t,Math.min(e,i)),rs=(i,t,e=0)=>Math.abs(i.x-t.x)<t.w/2+e&&Math.abs(i.z-t.z)<t.d/2+e,Yi=.43,Xa=.95;function ho(i,t,e){const n=i.x-t.x,s=i.z-t.z,r=t.w/2,a=t.d/2;if(Math.abs(n)>=r+e||Math.abs(s)>=a+e)return!1;const o=n-ue(n,-r,r),c=s-ue(s,-a,a),l=Math.hypot(o,c);return l>=e-1e-8?!1:(l>0?(i.x+=o*(e-l)/l,i.z+=c*(e-l)/l):r-Math.abs(n)<a-Math.abs(s)?i.x=t.x+(Math.sign(n)||1)*(r+e):i.z=t.z+(Math.sign(s)||1)*(a+e),!0)}function Oi(i,t,e){for(const n of t)ho(i,n,e)}function Bc(i,t,e,n){for(let s=0;s<3;s++){let r=!1;for(const a of Nh)ho(i,a,t)&&(r=!0);for(const{base:a,h:o}of Uh)e<o&&ho(i,a,t)&&(r=!0);if(n&&ho(i,ns,t)&&(r=!0),!r)break}i.x=ue(i.x,oe.x-oe.w/2+t,oe.x+oe.w/2-t),i.z=ue(i.z,oe.z-oe.d/2+t,oe.z+oe.d/2-t)}function ep(i,t,e,n){let s=0,r=1;for(const a of["x","z"]){const o=(a==="x"?e.w:e.d)/2+n,c=t[a]-i[a],l=e[a]-i[a];if(!c){if(Math.abs(l)>=o)return!1;continue}const h=(l-o)/c,u=(l+o)/c;if(s=Math.max(s,Math.min(h,u)),r=Math.min(r,Math.max(h,u)),s>=r)return!1}return!0}function De(i,t,e,n){return!e.some(s=>ep(i,t,s,n))}const To=[...Nh,...tp,ns];function Fh(i,t){const e=i.flatMap(s=>[-1,1].flatMap(r=>[-1,1].map(a=>({x:s.x+r*(s.w/2+.51),z:s.z+a*(s.d/2+.51)})))).filter(s=>rs(s,t,-.42)&&i.every(r=>!rs(s,r,.41))),n=e.map(s=>e.map(r=>De(s,r,i,.39)));return function(r,a){const o={...a};if(Oi(o,i,.42),De(r,o,i,.38))return o;const c=[r,...e,o],l=c.map(()=>1/0),h=[],u=new Set;for(l[0]=0;;){let f=-1;for(let d=0;d<c.length;d++)!u.has(d)&&l[d]<(l[f]??1/0)&&(f=d);if(f===-1)return o;if(f===c.length-1){for(;h[f]>0;)f=h[f];return c[f]}u.add(f),c.forEach((d,p)=>{const _=l[f]+Lt(c[f],d);_<l[p]&&(n[f-1]?.[p-1]??De(c[f],d,i,.39))&&(l[p]=_,h[p]=f)})}}}const np=Fh(To,oe),Lf={buddy:{name:"布奇",role:"街头向导",bio:"号称认识全村的狗。其实是狗都认识他。",pace:3.1,routine:[{point:Zt(349,457),seconds:5,facing:-.29,activity:"研究扫地机"},{point:Zt(309,214),seconds:3,facing:-1.57,activity:"偷瞄卧室"},{point:He,seconds:9,facing:.1,activity:"窗台望风"},{point:Zt(426,205),seconds:3,facing:1.8,activity:"盯着饼干"}]},owner:{name:"主人",role:"铲屎官",bio:"最大的愿望是趁水还热，坐下来喝一口。",pace:1.56,routine:[{point:Zt(637,127),seconds:6,facing:-1.05,activity:"刷手机"},{point:Zt(644,220),seconds:4,facing:-2.3,activity:"查看餐桌"},{point:Zt(665,117),seconds:3,facing:1.3,activity:"朝厨房张望"}]}},Ns=Zt(493,91),kc=1.598,Df=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z);class Uf{x;z;y=0;angle;moving=!1;activity;stop=0;wait;waypoint;goal;repath=0;flight=0;ascending=!1;get jumping(){return this.flight>0}profile;constructor(t){this.profile=t;const e=t.routine[0];this.x=e.point.x,this.z=e.point.z,this.angle=e.facing,this.waypoint=e.point,this.wait=e.seconds,this.activity=e.activity,e.point===He&&(this.y=kc)}face(t,e){this.activity=e,this.moving=!1,this.angle=Df(this,t)}rest(t){const e=this.profile.routine;if(this.wait>0&&Lt(this,e[this.stop].point)<.1){this.moving=!1,this.activity=e[this.stop].activity,this.angle=e[this.stop].facing,this.wait-=t,this.wait<=0&&(this.stop=(this.stop+1)%e.length);return}const n=e[this.stop];this.go(t,n.point,"闲逛")&&(this.wait=n.seconds)}advanceJump(t){if(!this.jumping)return!1;this.flight=Math.max(0,this.flight-t);const e=1-this.flight/.56,n=this.ascending?e:1-e;return this.x=Ns.x+(He.x-Ns.x)*n,this.z=Ns.z+(He.z-Ns.z)*n,this.y=kc*n+.62*Math.sin(Math.PI*e),this.jumping||(this.y=this.ascending?kc:0),!0}go(t,e,n,s=this.profile.pace){this.activity=n;const r=e===He;if(this.y>0||r&&Lt(this,Ns)<.08)return this.moving=!1,r&&this.y>0?!0:(this.ascending=r,this.flight=.56,this.angle=r?Math.PI:0,this.goal=void 0,!1);const a=r?Ns:e;if(Lt(this,a)<.07)return this.moving=!1,!r;this.repath-=t,(this.goal!==a||this.repath<=0||Lt(this,this.waypoint)<.04)&&(this.goal=a,this.waypoint=np(this,a),this.repath=.18),this.angle=Df(this,this.waypoint);const o=Math.min(Lt(this,this.waypoint),s*t);return this.x+=Math.sin(this.angle)*o,this.z+=Math.cos(this.angle)*o,Oi(this,To,.4),this.moving=o>0,!r&&Lt(this,a)<.07}}const Nf=Zt(613,342),Vc=Zt(484,499),kr=Zt(541,505),Oh=2.05,Ff={visit:{tag:"线索",title:"不请自来",goal:"buddy",hint:"找布奇聊聊，听听他的馊主意"},dare:{tag:"布奇",title:"杯水风波",goal:"cup",hint:"去客餐厅，把杯子推到桌沿"},meet:{tag:"碰头",title:"风头已过",goal:"buddy",hint:"找布奇碰头，他有个新点子"},lead:{tag:"布奇",title:"专车接送",goal:"buddy",hint:"跟上布奇，去玄关踩点"},drive:{tag:"布奇",title:"专车接送",goal:"rover",hint:"骑上扫地机，去玄关接布奇"},crew:{tag:"闲逛",title:"罐头巷 7 号",goal:null,hint:"找布奇结伴，或自己逛逛"}},xy={visit:{talk:"dare",nudge:"dare",escape:"meet"},dare:{escape:"meet"},meet:{talk:"lead"},lead:{arrive:"drive"},drive:{honk:"crew"},crew:{}};class zh{lead="visit";heardDare=!1;get current(){return Ff[this.lead]}get cupActive(){return this.lead==="visit"||this.lead==="dare"}send(t){t==="talk"&&this.cupActive&&(this.heardDare=!0),this.lead=xy[this.lead][t]??this.lead}checkpoint(){return JSON.stringify({lead:this.lead,heardDare:this.heardDare})}static restore(t){const e=new zh;if(!t)return e;try{const n=JSON.parse(t);typeof n?.lead=="string"&&Object.hasOwn(Ff,n.lead)&&(e.lead=n.lead,e.heardDare=n.heardDare===!0)}catch{}return e}}const Ao=[.77,1.4,1.99,2.71],uo=.416;class yy{cat={...Zt(327,511),y:0,angle:1.05};owner=new Uf(Lf.owner);buddy=new Uf(Lf.buddy);following=!1;toy=null;noise=null;zoomies=0;night=!1;closingSpot=Zt(638,204);attention=0;ownerAttention=0;waiting=!1;line="";rover={...Zt(362,516),angle:-.25};riding=!1;speed=0;bump=0;blocked=!1;talking=0;chats=0;phase="calm";taps=0;swat=0;meow=0;elapsed=0;calm=0;hidden=-1;vy=0;moving=!1;sprinting=!1;landing=0;jumpBuffer=0;story;constructor(t=new zh){this.story=t,t.cupActive||(this.taps=3),(t.lead==="meet"||t.lead==="lead")&&Object.assign(this.buddy,Nf),t.lead==="drive"&&Object.assign(this.buddy,Vc)}arriveHome(){this.riding=this.moving=this.sprinting=!1,this.hidden=-1,this.talking=this.vy=this.swat=this.meow=this.speed=this.jumpBuffer=0,Object.assign(this.cat,{...Zt(327,511),y:0,angle:1.05}),Lt(this.cat,this.rover)<1.42&&Object.assign(this.cat,Zt(313,478))}get canHonk(){return this.story.lead==="drive"&&this.riding&&Lt(this.rover,kr)<=Oh}get goal(){return this.phase!=="calm"?null:this.story.lead==="drive"&&this.riding?"door":this.story.current.goal}get guideWaiting(){return this.waiting&&this.story.lead==="lead"}buddyNear(t){return!this.buddy.jumping&&Lt(this.cat,this.buddy)<t&&De(this.cat,this.buddy,en,.04)}get stars(){return this.phase==="alert"||this.phase==="chase"?this.calm>=2?1:2:0}get onTable(){return rs(this.cat,ta)&&this.cat.y>=Pn}get cup(){return{x:Ao[this.taps],z:0}}get nearBox(){return jl.findIndex(t=>Lt(t,this.cat)<1.62&&De(this.cat,t,en,0))}get canPush(){return this.story.cupActive&&this.onTable&&Lt(this.cat,this.cup)<2.12&&this.cat.y===Pn}get ground(){return Uh.find(({base:t,h:e})=>this.cat.y>=e&&rs(this.cat,t))?.h??0}get action(){return this.actionFor()}actionFor(t){if(this.phase==="caught"||this.swat||this.phase==="alert")return null;if(this.hidden>=0)return"leave";if(this.riding)return"park";if(this.canPush)return"push";if(this.cat.y>.35)return null;if(this.phase==="chase"&&this.nearBox>=0)return"hide";const e=this.phase==="calm"&&this.buddyNear(2.84),n=Lt(this.cat,this.rover)<2.14&&De(this.cat,this.rover,en,.04);return t==="ride"&&n?"ride":e&&(t==="talk"||!n||Lt(this.cat,this.buddy)<Lt(this.cat,this.rover))?"talk":n?"ride":null}jump(){this.phase==="caught"||this.hidden>=0||this.swat||(this.riding&&this.park(),this.cat.y===this.ground?this.vy=9.1:this.jumpBuffer=.15)}call(){return this.phase==="caught"||this.meow>0||this.phase==="alert"?!1:(this.meow=.64,this.calm=0,this.hidden=-1,this.talking=0,this.canHonk?(this.story.send("honk"),this.following=!0,this.line="布奇：限乘一猫？早说啊，我跑着跟！",this.talking=3):!this.stars&&this.buddyNear(5.5)&&(this.talking=1.5,this.attention=4,this.line="布奇：小点声，我是偷溜来的。"),Lt(this.cat,this.owner)<7&&De(this.cat,this.owner,en,0)&&(this.ownerAttention=2.3),!0)}park(){this.riding=!1,this.speed=0,this.cat.y=0;for(let t=0;t<12;t++){const e=this.rover.angle+Math.PI*(t/6-.5),n={x:this.rover.x+Math.sin(e)*1.42,z:this.rover.z+Math.cos(e)*1.42};if(rs(n,oe,-Yi)&&De(this.rover,n,To,Yi)){Object.assign(this.cat,n);return}}}act(t){const e=this.actionFor(t);if(t&&t!==e)return null;switch(e){case"ride":this.riding=!0,this.vy=0,this.speed=0,this.talking=0,Object.assign(this.cat,this.rover,{y:uo});break;case"park":this.park();break;case"talk":this.talk();break;case"push":this.story.send("nudge"),this.talking=0,this.cat.x=this.cup.x-1.15,this.cat.z=.12,this.cat.angle=1.43,this.swat=.5;break;case"hide":this.hidden=this.nearBox,Object.assign(this.cat,jl[this.hidden]),this.cat.y=0,this.vy=0;break;case"leave":this.hidden=-1;break}return e}drive(t,e,n){const s=this.rover,r=Math.hypot(e,n);if(r>.06){const h=Math.atan2(e,n)-s.angle;s.angle+=Math.atan2(Math.sin(h),Math.cos(h))*Math.min(1,t*14)}this.speed+=(Math.min(r,1)*(this.sprinting?10.6:7.65)-this.speed)*Math.min(1,t*9);const a=s.x,o=s.z;s.x+=Math.sin(s.angle)*this.speed*t,s.z+=Math.cos(s.angle)*this.speed*t,Bc(s,Xa,0,!0);const c=Math.hypot(s.x-a,s.z-o),l=c<t*this.speed*.38&&this.speed>3;l&&!this.blocked&&!this.bump&&(this.bump=.72),this.blocked=l,this.moving=c>1e-4,Object.assign(this.cat,s,{y:uo})}talk(){const{cat:t,buddy:e,story:n}=this;switch(this.talking=3,this.chats++,t.angle=Math.atan2(e.x-t.x,e.z-t.z),e.face(t,"跟七斤聊天"),n.lead){case"visit":this.line="布奇：你在这家说了算？推个杯子给我看看。";break;case"dare":this.line=this.taps?"布奇：都推到这儿了，别告诉我你在擦桌子。":this.chats%2?"布奇：跑丢了就钻纸箱，千万忍住别喵。":"布奇：桌上那个青杯子。你推，我负责望风。";break;case"meet":this.line=n.heardDare?"布奇：说好望风，我可没说望哪边。跟我来！":"布奇：我还没教你，你就会了？跟我来！";break;case"lead":this.line="布奇：玄关那块门垫，就是咱的停车位。";break;case"drive":this.line="布奇：开扫地机到门垫上，喵一声算按喇叭。";break;case"crew":this.following=!this.following,this.line=this.following?"布奇：你带路，我断后。狗来了咱俩换。":"布奇：我去窗边看看，鱼摊老板该收工了。";break}n.send("talk")}updateBuddy(t){const{buddy:e,cat:n,story:s}=this;if(e.advanceJump(t))return;const r=Lt(n,e);this.stars||s.lead==="meet"?e.go(t,Nf,"去沙发旁接应",4.1)&&e.face(n,"等七斤碰头"):this.talking>0?e.face(n,"跟七斤聊天"):s.lead==="lead"?(this.waiting=r>(this.waiting?4.6:7)&&Lt(n,Vc)>4.5,this.waiting?e.face(n,"回头等七斤"):e.go(t,Vc,"带路去玄关")&&r<5&&(s.send("arrive"),this.line="布奇：把扫地机开到门垫上，喵一声！",this.talking=3)):s.lead==="drive"?e.face(n,"在玄关等车"):this.toy?e.go(t,this.toy,"追毛线球",5):this.following||this.attention>0?r>1.8||!De(n,e,en,0)?e.go(t,n,"跟着七斤",4.45):e.face(n,"陪七斤闲逛"):this.buddyNear(2.45)?e.face(n,"打量七斤"):e.rest(t)}step(t,e,n,s=!1){if(this.zoomies=Math.max(0,this.zoomies-t),this.landing=Math.max(0,this.landing-t),this.sprinting=s&&Math.hypot(e,n)>.12&&this.hidden<0,this.jumpBuffer&&this.cat.y===this.ground&&!this.riding&&!this.vy&&(this.vy=9.1,this.jumpBuffer=0),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),this.elapsed+=t,this.phase==="caught"){this.elapsed>=1.65&&(this.phase="calm",this.calm=0,this.taps=2,this.vy=0,this.riding=!1,this.speed=0,Object.assign(this.cat,{x:Ao[2]-1.15,z:.12,y:Pn,angle:1.43}));return}this.attention=Math.max(0,this.attention-t),this.ownerAttention=Math.max(0,this.ownerAttention-t),this.updateBuddy(t),this.phase==="calm"&&(this.ownerAttention>0||this.story.cupActive&&this.onTable?this.owner.face(this.cat,"盯着七斤"):this.noise?this.owner.go(t,this.noise,"检查罐头",2.85):this.night?this.owner.go(t,this.closingSpot,"收拾餐桌")&&this.owner.face(this.cup,"打瞌睡"):this.owner.rest(t)),this.meow=Math.max(0,this.meow-t),this.bump=Math.max(0,this.bump-t),this.talking=Math.max(0,this.talking-t);const r=this.cat,a=this.owner;if(this.moving=!1,this.swat>0){this.swat=Math.max(0,this.swat-t),!this.swat&&++this.taps===3&&(this.phase="alert",this.elapsed=0);return}if(this.phase==="alert"&&(a.face(r,"当场目击"),this.elapsed>1.5&&(this.phase="chase",this.elapsed=0)),this.riding)this.drive(t,e,n);else if(this.hidden<0){const o=r.x,c=r.z,l=Math.hypot(e,n);if(l>.06){const u=(this.onTable&&this.phase==="calm"?2.92:this.sprinting?this.zoomies?11:8.1:4.95)*t/Math.max(1,l);r.x+=e*u,r.z+=n*u,r.angle=Math.atan2(e,n)}Bc(r,Yi,r.y,!1);const h=this.ground;if(this.vy-=19*t,r.y=Math.max(h,r.y+t*this.vy),r.y===h&&(this.vy<-4&&(this.landing=.18),this.vy=0),this.onTable&&Oi(r,[{...this.cup,w:.49,d:.49}],.29),r.y<uo&&Lt(r,this.rover)<Yi+Xa){const u=Math.atan2(r.x-this.rover.x,r.z-this.rover.z);r.x=this.rover.x+Math.sin(u)*(Yi+Xa),r.z=this.rover.z+Math.cos(u)*(Yi+Xa),Bc(r,Yi,r.y,!1)}this.moving=l>.06&&Math.hypot(o-r.x,c-r.z)>t*.05}if(this.phase==="chase"){if(this.hidden>=0)this.calm+=t,a.moving=!1,a.activity="四处找猫",a.angle+=t*1.8;else{this.noise&&!this.meow?a.go(t,this.noise,"检查罐头",3.35):a.go(t,r,"追赶七斤",3.35);const o=Lt(a,r);if(o<(this.onTable?2.5:1.03)&&r.y<Pn+.38&&De(a,r,en,0)){this.phase="caught",this.elapsed=0,a.face(r,"拎住七斤");return}!this.onTable&&!this.meow&&(this.noise||o>9||!De(a,r,To,0))?this.calm+=t*.72:this.calm=Math.max(0,this.calm-t)}this.calm>=4&&(this.phase="calm",this.calm=0,this.attention=0,this.story.send("escape"))}}}function My(i){const t=Tt(i),e=Tt(t),n="#2c3648",s="#fffcde",r="#ffac20",a=new qn({color:"#5efed5"});je(t,0,.032,0,2.68,2.68,.63),me(e,n,0,.187,0,.949,.917,.238,64),me(e,s,0,.302,0,.921,.952,.153,64),me(e,s,0,.393,0,.849,.921,.046,64),Ee(e,r,0,.308,0,.944,.019).rotation.x=Math.PI/2,Ee(e,"#d4d4bb",0,.414,0,.709,.009).rotation.x=Math.PI/2,me(e,n,0,.422,-.581,.201,.226,.105),me(e,a,0,.481,-.581,.164,.163,.018),me(e,n,0,.495,-.581,.127,.133,.022),$n(e,"#ed8722",0,uo+.014,.063,.224).rotation.x=-Math.PI/2,et(e,n,0,.239,.917,.552,.238,.11,.046);for(const l of[-1,1]){et(e,a,l*.108,.25,.976,.055,.097,.018,.009);for(let h=0;h<4;h++){const u=l*(1.43+h*.113);et(e,n,Math.sin(u)*.944,.26,Math.cos(u)*.944,.028,.146,.028).rotation.y=u}}const o=[-1,1].map(l=>{const h=Tt(e,l*.703,.085,.528);for(let u=0;u<3;u++){const f=Tt(h);f.rotation.y=u*Math.PI*2/3,et(f,n,0,0,.19,.116,.036,.382,.018);for(const d of[-.04,0,.04])et(f,r,d,-.018,.366,.029,.036,.124)}return h});function c(l,h,u){t.position.set(l.rover.x,.025,l.rover.z),t.rotation.y=l.rover.angle,a.color.set(l.bump>.44?"#ff4333":l.riding?"#42ffad":"#52ddff"),l.riding?(o.forEach((f,d)=>f.rotation.y+=u*(d?-15:15)),e.rotation.z=.006*Math.sin(h*39),e.rotation.x=.044*Math.max(0,l.bump-.4)*Math.sin(h*25)):e.rotation.set(0,0,0)}return c}const Ce="#fff0cd",an="#ae5833",Xn="#753c2a",Gs="#28998b";let Hc=31;function Ge(){return Hc=Hc*16807%2147483647,Hc/2147483647}function ip(i){const t=Gn(1024,128,e=>{e.fillStyle=i,e.fillRect(0,0,1024,128);for(let n=0;n<210;n++){const s=Ge()*1024,r=Ge()*128,a=40+Ge()*900;e.fillStyle=n%2?"rgba(133,55,3,.067)":"rgba(255,237,165,.095)",e.beginPath(),e.moveTo(s-a/2,r),e.quadraticCurveTo(s,r+Ge()*9-4,s+a/2,r),e.quadraticCurveTo(s,r+Ge()*10-5,s-a/2,r),e.fill()}for(let n=0;n<10;n++){e.strokeStyle="rgba(152,66,19,.085)",e.lineWidth=1.6;const s=Ge()*1024,r=Ge()*128;for(let a=1;a<=3;a++)e.beginPath(),e.ellipse(s,r,a*a*11,a*3,0,0,Math.PI*2),e.stroke()}});return new nn({map:t})}function zi(i,t,e,n,s,r=Ce){const a=Tt(i,t,e,n);a.scale.setScalar(s),je(a,0,0,0,.99,.99),me(a,r,0,.289,0,.362,.273,.57),me(a,r,0,.543,0,.39,.39,.107),me(a,Xn,0,.594,0,.335,.335,.016);for(let o=0;o<13;o++){const c=Tt(a,0,.56,0);c.rotation.y=o*2.4;const l=.53+Ge()*.65,h=.1+Ge()*.46,u=["#397746","#82b841","#4a994e","#257151"][o%4];_n(c,u,.018,[0,0,0],[h*.5,l*.57,0],[h,l*.75,0]),nt(c,u,h,l*.75,0,.166,.424,.062).rotation.z=-h*1.81}return a}const sp=["#db5131","#2e7880","#e4ac34","#35536c","#9c6e5a","#79b699"];function Ro(i,t,e,n,s){const r=Tt(i,t,e,n),a=sp[s];et(r,Ce,0,.095,0,1.03,.151,.747,.026);for(const o of[.02,.177])et(r,a,0,o,0,1.096,.046,.81,.016);et(r,a,0,.095,.382,1.1,.205,.095,.043);for(const o of[-.45,.45])et(r,"#efbd62",o,.098,.431,.025,.199,.006);return r}function Sy(i){const t=Tt(i,ta.x,0,0);je(t,0,.025,0,8,5,.56);for(const h of[-1,1])for(const u of[-1,1])et(t,an,h*2.39,.665,u*1.32,.206,1.33,.206,.046),je(t,h*2.39,.026,u*1.32,.88,.88);et(t,an,0,1.225,0,5.12,.251,2.995,.05),et(t,"#a95d30",0,1.36,0,5.56,.134,3.33,.05);const e=["#eaa359","#e69e55","#eda85f"].map(ip);for(let h=0;h<5;h++)et(t,e[h%3],0,Pn-.064,(h-2)*.67,ta.w,.128,.67,.017);const n=Tt(t,-2.06,Pn,-.81);n.rotation.y=-.19,je(n,0,0,0,1.91,1.41),Ro(n,0,0,0,3),Ro(n,.04,.201,0,0).rotation.y=-.13,zi(n,-.13,.403,0,.708,"#f3eace");const s=Tt(t,2.07,Pn,1.126);je(s,0,0,0,1.45,1.29),me(s,Ce,0,.056,0,.527,.392,.093),Ee(s,Ce,0,.104,0,.51,.023).rotation.x=Math.PI/2,Ee(s,Gs,0,.104,0,.434,.012).rotation.x=Math.PI/2;for(let h=0;h<3;h++){const u=Tt(s,h===2?.026:h*.344-.176,h===2?.246:.15,h===2?.112:-.072);me(u,"#cd742d",0,0,0,.18,.196,.09,14);for(let f=0;f<7;f++)nt(u,"#693a2c",Ge()*.21-.105,.049,Ge()*.19-.094,.027,.017,.024)}const r=Tt(i,Ao[0],Pn,0),a=new nn({color:"#009994",roughness:.25}),o=je(r,0,0,0,1.16,1.08,.63),c=[[0,.009],[.228,.009],[.264,.023],[.282,.048],[.29,.084],[.326,.69],[.321,.708],[.29,.716],[.285,.705],[.26,.085],[0,.085]];Pe(r,new Oo(c.map(([h,u])=>new lt(h,u)),64),a),Ee(r,Ce,0,.71,0,.307,.022).rotation.x=Math.PI/2;const l=me(r,"#693726",0,.624,0,.286,.27,.046);return Ee(r,a,.342,.379,0,.18,.053).scale.y=1.25,$n(r,Ce,0,.37,.302,.198).rotation.x=.054,r.rotation.y=-.18,{mug:r,mugShadow:o,coffee:l,frame:t}}function by(i){const t=Tt(i,Yl.x,0,Yl.z),e="#2a8b8a",n="#4bad9f";t.scale.set(1.75,1.08,1.52),je(t,0,.034,0,6.39,2.86);for(const s of[-1,1]){for(const a of[-.69,.69])me(t,Xn,s*2.13,.19,a,.098,.072,.38);et(t,e,s*2.242,.94,0,.48,1.28,1.86,.172),et(t,n,s*1.002,1.364,-.64,1.979,1.434,.552,.17).rotation.x=-.124,et(t,n,s*1.002,.813,.167,1.98,.355,1.483,.139);for(const a of[-.44,.44])nt(t,e,s*1.002+a,1.543,-.368,.043,.043,.018);const r=Tt(t,s*1.458,1.46,-.016);r.rotation.set(-.25,s*.31,-s*.33),et(r,s>0?"#ffb429":"#ef7553",0,0,0,.94,.947,.387,.189);for(let a=-1;a<=1;a++)et(r,"#fff0ae",a*.22,0,.194,.046,.616,.012).rotation.z=.35}return et(t,"#20666a",0,.502,0,4.88,.488,1.811,.118),t}function Of(i,t,e,n,s,r){const a=Tt(i,t,e,.133);et(a,Xn,0,0,0,n,s,.092,.032),et(a,Ce,0,0,.051,n-.104,s-.104,.026);const o=["#f59a52","#67bdbe","#f5c653"][r];if(et(a,o,0,0,.073,n*.78,s*.795,.014),r===1){nt(a,"#ffe180",n*.15,s*.151,.09,n*.13,n*.13,.01);for(const c of[-1,1])nt(a,c===1?"#267467":"#6da949",n*.124*c,-s*.163,.102+c*.005,n*.25,s*.148,.016).rotation.z=c*.183}else $n(a,r?Xn:Ce,0,0,.104,n*.34).rotation.z=.24}function Gc(i){const t=Tt(i,.465,3.201,.175),e=Gn(1024,768,n=>{const s=n.createLinearGradient(0,0,0,768);s.addColorStop(0,"#81d8ff"),s.addColorStop(.7,"#ffffd9"),n.fillStyle=s,n.fillRect(0,0,1024,768);function r(a,o,c,l){n.fillStyle=l,n.beginPath(),n.arc(a,o,c,0,2*Math.PI),n.fill()}for(let a=0;a<11;a++)r(446+Math.sin(a)*294,160+Ge()*90,65,"#ffffef");for(let a=0;a<11;a++)r(112*a,596+Ge()*123,287,"#91cfb2");n.fillStyle="#fff2ce",n.fillRect(265,493,391,260),n.fillStyle="#ef9167",n.beginPath(),n.moveTo(189,513),n.lineTo(441,368),n.lineTo(704,513),n.fill();for(let a=0;a<60;a++){const o=Ge()*1024,c=773+Ge()*119-(o<212||o>713?363:112);r(o,c,88,a%2?"#b2db58":"#8bcb64"),r(o-12,c-24,67,"#d0e864")}});Pe(t,new xn(4.36,3.304),new qn({map:e})).castShadow=!1;for(const n of[-2.18,-.744,.744,2.18])et(t,Ce,n,0,.055,.099,3.355,.137,.012);for(const n of[-1.664,.36,1.664])et(t,Ce,0,n,.065,4.54,.096,.133,.014);et(t,an,0,-1.742,.118,4.89,.156,.468,.034),me(t,Xn,0,1.892,.27,.052,.052,6.47).rotation.z=Math.PI/2;for(const n of[-1,1]){nt(t,"#da982e",n*3.24,1.892,.27,.109,.109,.109);for(let s=0;s<6;s++){const r=n*(1.877+s*.182);_n(t,s%2?"#ffbd4c":"#f8a43a",.159,[r,1.803,.264],[r+n*.092,.76,.284],[r+n*(.562-s*.064),-.684,.34],[r+n*.19,-2.419,.444]),Ee(t,an,r,1.835,.268,.09,.027).rotation.y=Math.PI/2}me(t,"#cc6533",n*2.704,-.714,.343,.479,.475,.187).scale.z=.51}zi(t,1.53,-1.662,.214,.49,"#f26b37")}function wy(i){const t=Tt(i,$l.x,0,$l.z);et(t,Xn,0,1.874,-.48,2.369,3.735,.086);for(const e of[-1,1])et(t,an,e*1.155,1.873,0,.13,3.746,1.028);for(let e=0;e<=4;e++){const n=e*.876+.178;if(et(t,"#ce7a42",0,n,0,2.425,.132,1.038,.017),e===4)break;for(let s=0;s<9&&!(e%2&&s>4);s++){const r=.34+Ge()*.37;et(t,sp[(e*7+s)%6],-1+s*.222,n+.067+r/2,.13,.196,r,.562,.017),et(t,Ce,-1+s*.222,n+.172,.418,.156,.032,.009)}e%2&&zi(t,.608,n+.068,.135,.42)}return zi(t,-.554,3.75,0,.899,"#dd5c38"),t}function $e(i,t,e=0){return Tt(i,t.x,e,t.z)}function Ey(i){et(i,"#45694d",oe.x,-.81,oe.z,oe.w+50,.12,oe.d+50).castShadow=!1,et(i,"#744433",oe.x,-.39,oe.z,oe.w+.25,.72,oe.d+.25).castShadow=!1,et(i,"#ba774c",oe.x,-.128,oe.z,oe.w+.36,.18,oe.d+.36).castShadow=!1;const t=oe.z+oe.d/2;for(let c=0;c<5;c++)et(i,"#c7ac86",Zt(541,546).x,-.66,t+c*1.2+.8,4.18,.21,1.11,.062);for(const c of[-1,1])for(let l=-13;l<=13;l++){if(c>0&&Math.abs(l-1)<2)continue;const h=oe.x+l*1.88,u=oe.z+c*(oe.d/2+1.34);nt(i,l%2?"#5e8a47":"#658f49",h,-.63,u,1.42,.64,1.06).castShadow=!1,nt(i,"#87a94e",h+.36,-.51,u+.28,.61,.43,.64).castShadow=!1}const e=["#d88a50","#d08a55","#dc945a","#e59c60"].map(ip);for(const c of e)c.map.wrapS=Wr,c.map.repeat.x=7;const n=oe.d/42;for(let c=0;c<42;c++){const l=et(i,e[Math.floor(Ge()*4)],oe.x,-.065,oe.z+(c-20.5)*n,oe.w,.127,n);l.castShadow=!1}const s=Gn(128,128,c=>{c.fillStyle="#f5eed6",c.fillRect(0,0,128,128),c.fillStyle="#8ac3b4",c.fillRect(2,2,124,124)});s.wrapS=s.wrapT=Wr,s.repeat.set(13,24);const r=et(i,new nn({map:s}),Zt(832,295).x,0,oe.z,14.352,.025,oe.d);r.castShadow=!1;const a=$e(i,Zt(340,411));for(const[c,l]of["#a84c32","#ffd88b","#d46539"].entries())et(a,l,0,.006+c*.007,0,4.92-c*.22,.009,6.98-c*.22);for(const c of[-1,1])for(let l=-3;l<=3;l++)et(a,"#ffaf5b",c*1.95,.027,l*.79,.228,.005,.228).rotation.y=.785;$n(a,"#e68a49",0,.034,0,.88).rotation.x=-Math.PI/2;const o=$e(i,Zt(517,314));for(const[c,l]of["#ba5331","#ffcc86","#d76d42"].entries())et(o,l,0,.009+c*.009,0,9.73-c*.34,.011,6.34-c*.34);for(let c=-8;c<=8;c++)for(const l of[-1,1])et(o,"#fbaa60",c*.49,.036,l*2.51,.22,.004,.22).rotation.y=.785}function Ty(i){const t=en.map(l=>{const h=$e(i,l),u=Math.max(l.w,l.d);l.d>l.w&&(h.rotation.y=Math.PI/2),et(h,Xn,0,.16,0,u,.32,Hs+.08).castShadow=!1,et(h,"#b4764d",0,.34,0,u,.08,Hs+.115,.019).castShadow=!1,et(h,"#ffdf9c",0,.387,0,u,.021,Hs-.095).castShadow=!1;for(const f of[-1,1])et(h,an,f*(u/2-.11),.207,0,.22,.414,.434,.018).castShadow=!1;return h}),e=en.map((l,h)=>{const u=$e(i,l),f=Math.max(l.w,l.d);return l.d>l.w&&(u.rotation.y=h===3?Math.PI/2:-Math.PI/2),h===2&&(u.rotation.y=Math.PI),et(u,"#f5cf98",0,4,0,f,5.28,Hs).castShadow=!1,et(u,"#97bbab",0,.765,0,f,1.122,.345).castShadow=!1,et(u,Ce,0,1.36,0,f+.006,.118,.439,.021).castShadow=!1,et(u,an,0,.102,0,f+.012,.204,.393,.017).castShadow=!1,et(u,an,0,6.64,0,f,.144,.337).castShadow=!1,u}),n=e[0];for(const l of[126,335,530,890]){const h=Tt(n,Zt(l,44).x-oe.x-.465,0,.153);l===530&&(h.scale.x=1.38),l===335&&(h.scale.x=.81),Gc(h)}for(const l of[64,204,239,432,615,653,799,936])Of(Tt(n,0,0,.17),Zt(l,44).x-oe.x,l%2?3.47:3.04,1.42,1.59,l%3);Gc(Tt(e[1],-4.7,0,.18)),Gc(Tt(e[3],-6.1,0,.18));for(const[l,h]of[[1,5],[3,3],[4,-1.7],[6,.4],[7,.2],[10,.4],[13,2.1],[14,-1.3]]){const u=e[l];for(const f of[-1,1]){const d=Tt(u,h,0,.18*f);d.rotation.y=f>0?0:Math.PI,Of(d,0,3.34,1.66,1.88,l%3)}}const s=Tt(e[2],oe.x-Zt(541,546).x,0,.208);et(s,an,0,2.19,0,4.21,4.38,.15),et(s,Gs,0,2.08,.113,3.83,4.16,.135);for(const l of[-1,1])et(s,"#258579",l*.88,1.99,.19,1.45,3.46,.055,.012);nt(s,"#ffae24",1.56,1.78,.326,.131,.131,.135);const r=$e(i,Zt(541,517),.011);et(r,"#cf7952",0,0,0,4.3,.026,1.88),$n(r,Ce,0,.021,0,.61).rotation.x=-Math.PI/2;const a=$e(i,ns);et(a,"#f4cd97",0,4.39,0,.295,4.48,ns.d).castShadow=!1,et(a,"#eb773b",0,2.17,0,.45,.22,ns.d,.05);for(const l of[-1,1])et(a,"#eb773b",0,1.12,l*1.26,.45,2.21,.185,.04);const o=$e(i,He,1.51);et(o,an,0,0,-.12,3.17,.17,1.35,.048),je(o,0,.091,0,1.94,1.48);const c=$e(i,ns,.017);for(let l=-2;l<=2;l++)et(c,"#f08e36",0,.017,l*.475,.42,.036,.24,.017);return{sections:e,footings:t,opening:a}}function Co(i,t,e,n){const s=$e(i,t);je(s,0,.021,0,t.w*1.47,t.d*1.47),et(s,an,0,e/2,0,t.w,e,t.d,.042),et(s,"#dd8b4f",0,e-.06,0,t.w+.09,.12,t.d+.09,.043);for(let r=0;r<n;r++){const a=t.w/n,o=(r+.5)*a-t.w/2;et(s,"#e49957",o,e*.459,t.d/2,a-.061,e-.255,.084,.031),nt(s,"#ffcb5c",o,e*.642,t.d/2+.113,.066,.066,.066)}return s}function Ay(i){const t=$e(i,wn);je(t,0,.02,0,wn.w*1.38,wn.d*1.34),et(t,Xn,0,.42,0,wn.w,.78,wn.d,.129),et(t,an,0,1.06,-wn.d/2,wn.w,2.12,.24,.118),et(t,Ce,0,.892,0,wn.w-.164,.37,wn.d-.07,.164);for(const s of[-1,1])et(t,"#fff0c5",s*1.56,1.223,-2.03,2.78,.43,1.51,.21).rotation.y=.11*s;et(t,"#e8684b",0,.979,.971,wn.w-.06,.377,4.77,.155);for(const s of[-1.12,-.84])et(t,"#ffbe62",0,1.172,s,wn.w-.331,.021,.132);for(const s of[-1,1])$n(t,"#f9b474",s*1.615,1.181,1.512,.527).rotation.x=-Math.PI/2;const e=$e(i,Zt(173,251));return nt(e,"#5e9990",0,0,0,4.4,.034,2.11),nt(e,"#72bab0",0,.016,0,4.11,.024,1.88),["#f07c47","#f09d27","#e3bb2a"].forEach((s,r)=>nt(e,s,r*.64-2,.211,r*.28-.41,.2,.2,.2)),t}function Ry(i){const t=wy(i),e=$e(i,ao);for(const n of[-3.66,3.66])for(const s of[-1.24,1.24])et(e,Xn,n,.71,s,.235,1.427,.235);et(e,an,0,1.442,0,ao.w,.216,ao.d,.066),et(e,"#424657",0,1.606,.64,.918,.094,.566,.035),et(e,"#424657",0,2.04,.645,.178,.857,.085),et(e,"#273141",0,2.612,.632,2.64,1.61,.143,.064),et(e,"#659ea7",0,2.612,.554,2.47,1.446,.02),$n(e,Ce,0,2.61,.527,.49).rotation.y=Math.PI,et(e,"#494957",0,1.608,-.448,1.628,.104,.589,.046);for(let n=0;n<4;n++)et(e,Ce,0,1.669,-.631+n*.123,1.426,.017,.079);for(let n=0;n<4;n++)Ro(e,-2.64,1.556+n*.203,.16,n).rotation.y=n*.113;return zi(e,2.62,1.56,.481,.965,"#ee6f4c"),[t,e]}function Cy(i){const t=Co(i,co,1.96,4);et(t,Ce,0,1.966,0,co.w+.16,.202,co.d+.16,.062);for(const s of[-1.86,-.41])me(t,"#3e4550",s,2.09,0,.61,.61,.057),Ee(t,"#98a8a1",s,2.124,0,.427,.044).rotation.x=Math.PI/2;zi(t,1.8,2.088,0,.82,Gs);const e=Co(i,oo,1.78,3);et(e,Ce,0,1.75,0,oo.w+.12,.17,oo.d+.12,.052),me(e,Gs,-1.23,2.037,0,.862,.558,.409);for(let s=0;s<6;s++){const r=s*2.4;nt(e,s%2?"#ffa321":"#ed5521",-1.23+Math.cos(r)*.423,2.26+s*.066,Math.sin(r)*.399,.307,.31,.307)}const n=$e(i,lo);n.rotation.y=Math.PI/2,et(n,Ce,0,1.453,0,lo.d,2.87,lo.w,.118),nt(n,"#233e4c",0,1.24,1.827,1.066,1.066,.091),nt(n,"#59869a",0,1.24,1.865,.844,.844,.09),Ee(n,"#adb8bb",0,1.24,1.923,.938,.091),et(n,"#2b5162",.439,2.55,1.832,1.68,.268,.034);for(let s=0;s<4;s++)nt(n,Gs,-1.22+s*.228,2.55,1.858,.08,.08,.042);for(let s=0;s<3;s++)et(n,[Gs,Ce,"#ef7867"][s],0,2.99+s*.18,0,1.938,.199,1.59,.07);return[t,e,n]}function Py(i){jl.forEach((t,e)=>{const n=$e(i,t,.02);n.rotation.y=e?-.35:.27,je(n,0,0,0,2.48,2.35);for(const s of[-1,1])et(n,"#d9964f",s*.69,.467,0,.047,.934,1.176),et(n,"#ebac63",0,.467,s*.57,1.39,.932,.057),e?et(n,s>0?"#ffbcbb":Ce,s*.646,.894,0,.178,.194,1.28,.064):et(n,"#ffc67b",s*.882,.878,0,.44,.043,1.167).rotation.z=-s*.37;et(n,"#734427",0,.101,0,1.344,.15,1.13),et(n,Ce,.316,.465,.603,.483,.338,.009),$n(n,Xn,-.262,.465,.627,.245).rotation.z=.25})}function Iy(i){Ey(i);const t=Ty(i),e=[by(i),Ay(i),...Ry(i),...Cy(i)];Py(i);const n=Co(i,Eo,1.38,3);for(let h=0;h<2;h++)Ro(n,-.9,1.381+h*.204,.08,h+1).rotation.y=.21*h;zi(n,.884,1.38,-.233,.945,Ce);const s=Co(i,Kd,.98,3);for(const h of[-1,1])nt(s,"#eca43c",h*.5,1.049,0,.334,.098,.636),nt(s,"#ffbb31",h*.5,1.143,-.176,.333,.174,.427);for(const h of Dh)e.push(zi(i,h.x,0,h.z,1.46,"#e79054"));for(const h of Zd){const u=$e(i,h);for(const f of[-.667,.667])for(const d of[-.667,.667])et(u,Xn,f,.41,d,.135,.822,.135,.041);et(u,an,0,.771,0,h.w,.219,h.d,.092),et(u,"#efa841",0,.862,0,h.w-.12,.103,h.d-.12,.051),je(u,0,.011,0,2.59,2.59)}const r=$e(i,Zt(362,518));et(r,"#263749",0,.018,.034,2.31,.036,2.327,.017),et(r,"#485968",0,.039,.034,2.18,.015,2.17);for(let h=0;h<5;h++)et(r,h<4?"#63e9a3":"#293331",h*.147-.29,.051,1.038,.097,.012,.058);const{mug:a,mugShadow:o,coffee:c,frame:l}=Sy(i);return e.push(l,n,s),{...t,mug:a,mugShadow:o,coffee:c,furnishings:e}}function zf(i,t,e){const n=e.w>e.d?"z":"x",s=i[n]-e[n],r=t[n]-e[n];return s*r>0&&Math.abs(s)>.32?!1:ep(i,t,e,.72)}function Ly(i){const t=new Map,e=i.map(r=>{r.updateWorldMatrix(!0,!0);const a=[];r.traverse(c=>{if(!(c instanceof Oe)||c.material.transparent)return;const l=c.material;let h=t.get(l);h||(h=l.clone(),h.transparent=!0,h.opacity=.12,h.depthWrite=!1,t.set(l,h));const u=c.geometry;u.boundingBox||u.computeBoundingBox();const f=u.boundingBox.clone().applyMatrix4(c.matrixWorld);a.push({obj:c,solid:l,ghost:h,bounds:f})});const o=new yi;for(const c of a)o.union(c.bounds);return{parts:a,bounds:o,faded:!1,linger:0}}),n=new ra,s=new P;return(r,a,o=.2)=>{n.origin.copy(r),n.direction.copy(a).addScaledVector(we.DEFAULT_UP,.93).sub(r);const c=n.direction.length();n.direction.normalize();const l=h=>n.intersectBox(h,s)!==null&&s.distanceTo(r)<c-.16;for(const h of e){const u=l(h.bounds)&&h.parts.some(d=>l(d.bounds));h.linger=u?.12:Math.max(0,h.linger-o);const f=h.linger>0;if(h.faded!==f){h.faded=f;for(const d of h.parts)d.obj.material=f?d.ghost:d.solid}}}}function Dy(i,t,e,n){const{shot:s,progress:r}=t,a=s.subject==="cat"?e:s.subject==="friend"?n:null,o=new P(a?.x??0,s.subject==="cat"?e.y:0,a?.z??0),c=new P(...s.eye).lerp(new P(...s.to),r*(2-r));i.position.copy(o).add(c.multiplyScalar(Math.max(1,(1.1/i.aspect)**.68))),i.fov=45,i.updateProjectionMatrix(),i.lookAt(o.add(new P(...s.look))),i.updateMatrixWorld()}function Uy(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Bf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);const p=Bf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Bf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new cn(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const _=h.getComponent(f,p);o.setComponent(f+u,p,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function iS(i,t){if(t===s0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===lu||t===r0){let e=i.getIndex();if(e===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=e.count-2,s=[];if(t===lu)for(let a=1;a<=n;a++)s.push(e.getX(0)),s.push(e.getX(a)),s.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(e.getX(a)),s.push(e.getX(a+1)),s.push(e.getX(a+2))):(s.push(e.getX(a+2)),s.push(e.getX(a+1)),s.push(e.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}const Bn=Math.PI,Js=Bn*2,Bs=i=>Ne.clamp(i,0,1),rp='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',Ks="#fff3d1",Jl="#203452",fo="#ef263c";function Bh(i,t,e,n,s){i.save(),i.translate(t,e),i.scale(n,n),i.rotate(-.24),i.fillStyle=s;for(const[r,a,o,c,l]of[[0,.32,.58,.42,0],[-.7,-.1,.2,.29,-.48],[.7,-.1,.2,.29,.48],[-.26,-.53,.22,.32,-.18],[.26,-.53,.22,.32,.18]])i.beginPath(),i.ellipse(r,a,o,c,l,0,Js),i.fill();i.restore()}function Ny(i){const t=Gn(580,400,p=>{p.fillStyle="#fffcf5",p.fillRect(0,0,580,400),p.strokeStyle="#c2cad4",p.lineWidth=4,p.beginPath(),p.moveTo(0,400),p.lineTo(290,172),p.lineTo(580,400),p.stroke(),p.beginPath(),p.moveTo(0,0),p.lineTo(290,236),p.lineTo(580,0),p.fillStyle="#ffffff",p.fill(),p.stroke(),p.fillStyle="#ffffff",p.fillRect(48,46,484,135),p.strokeStyle="#1a7687",p.lineWidth=6,p.strokeRect(26,26,528,348),p.setLineDash([20,9]),p.strokeStyle=fo,p.lineWidth=7,p.strokeRect(10,10,560,380),p.setLineDash([]),p.font=`1000 113px ${rp}`,p.textAlign="center",p.fillStyle=Jl,p.strokeStyle=Jl,p.lineWidth=3,p.strokeText("九命保单",290,163,478),p.fillText("九命保单",290,163,478),p.fillStyle="#ffbc2f",p.fillRect(61,185,458,9),p.fillStyle="#758799";for(const[_,g]of[257,291,223,148].entries())p.fillRect(64,221+_*31,g,11);p.strokeStyle=fo,p.lineWidth=10,p.setLineDash([]),p.beginPath(),p.arc(451,275,71,0,Js),p.stroke(),Bh(p,451,275,63,fo)}),e=7,n=16,s=[],r=[],a=[];for(let p=0;p<e;p++)for(let _=0;_<=n;_++){const g=_/n,m=s.length/3;for(const M of[p,p+1]){const x=M===0||M===e?M/e:M/e+(.5-g)*.136+.016*Math.sin(_*17+M*9);s.push((x-.5)*1.16,.012,(g-.5)*.8),r.push(x,1-g)}_<n&&a.push(m,m+2,m+1,m+1,m+2,m+3)}const o=s.length/3,c=(n+1)*2;for(let p=0;p<o;p++){s.push(s[p*3],0,s[p*3+2]),r.push(r[p*2],r[p*2+1]);const _=p%c;_<c-2&&a.push(p,p+2,p+o,p+2,p+o+2,p+o),(_===0||_===c-2)&&a.push(p,p+1,p+o,p+1,p+o+1,p+o)}const l=new Le,h=new re(s,3);l.setAttribute("position",h),l.setAttribute("uv",new re(r,2)),l.setIndex(a),l.boundingSphere=new ni(new P,2),Pe(i,l,new qn({map:t,side:gn})).castShadow=!1;let u=0,f=0,d=!1;return(p,_)=>{const g=Bs(_);if(g===u&&(g<1||d))return;g===1&&u<1&&(f=p);const m=g===1?Bs((p-f)/.78):0;d=m===1,u=g;for(let M=0;M<e;M++){const x=M-3,v=Bs(m*1.3-M*.046),R=4*v*(1-v),T=Math.sin(M*5+1)*(.48*v+1.1*R),A=Math.cos(T),L=Math.sin(T),b=x*1.16/e;for(let S=0;S<=n;S++){const I=Bs(g*6-2*S/n),U=Bs(g*6-3-2*S/n),V=.052*(Math.min(0,x)*I+Math.max(0,x)*U),D=(x<0?I:U)*(.004+.027*Math.sin(M*4+S*.48)**2);for(let H=0;H<2;H++){const F=M*c+S*2+H,j=s[F*3]-b,k=s[F*3+2],rt=b+j*A-k*L+V+x*.095*v,at=k*A+j*L+.25*v*Math.cos(M*4),vt=D+R*(.4+.13*(M%4)+k*.65);h.setXYZ(F,rt,vt+.012,at),h.setXYZ(F+o,rt,vt,at)}}}h.needsUpdate=!0}}function Fy(i){const t=Tt(i,0,.37,0);nt(t,"#d71566",0,0,0,.341,.341,.341);const e=[];for(const[n,[s,r]]of[[.13,.24],[1.26,.52],[-.52,1.2],[.81,-.82],[0,-.53]].entries())for(let a=-3;a<=3;a++){const o=a*.038,c=.338+n*.003,l=new aa(Math.sqrt(c*c-o*o),.02,6,32);l.translate(0,0,o),l.rotateX(s),l.rotateY(r);const h=new Wt(["#ff3185","#ff70ae","#fa2478","#ff5195"][(n+a+4)%4]),u=new Float32Array(l.attributes.position.count*3);for(let f=0;f<u.length;f+=3)h.toArray(u,f);l.setAttribute("color",new cn(u,3)),e.push(l)}return Pe(t,Uy(e),new nn({vertexColors:!0,roughness:1})),_n(t,"#ff4289",.023,[.26,-.12,.19],[.31,-.28,.18],[.42,-.339,.07],[.59,-.346,.1],[.61,-.346,.24],[.47,-.346,.38],[.52,-.346,.46]),nt(t,"#ff4289",.52,-.346,.46,.024,.023,.024),()=>{}}function Oy(i){const t=new nn({color:"#d6e4ea",metalness:.42,roughness:.29}),e=Gn(768,168,s=>{s.fillStyle="#027e9d",s.fillRect(0,0,768,168);for(const r of[0,384,768]){s.fillStyle="#ffbd27",s.beginPath(),s.ellipse(r,79,101,70,0,0,Js),s.fill(),s.fillStyle=Jl,s.beginPath(),s.moveTo(r-37,59),s.lineTo(r-75,32),s.lineTo(r-75,91),s.lineTo(r-37,67),s.fill(),s.beginPath(),s.ellipse(r+9,61,57,32,0,0,Js),s.fill(),s.fillStyle=Ks,s.beginPath(),s.arc(r+39,54,9,0,Js),s.fill(),s.fillStyle=fo,s.fillRect(r-111,89,222,59),s.font=`900 54px ${rp}`,s.textAlign="center",s.fillStyle=Ks,s.fillText("金枪鱼",r,137);for(const a of[52,81,110])s.beginPath(),s.moveTo(r+120,a),s.bezierCurveTo(r+142,a-25,r+160,a+25,r+183,a),s.strokeStyle="#71e2df",s.lineWidth=8,s.stroke()}s.fillStyle=Ks;for(const r of[1,160])s.fillRect(0,r,768,7)});me(i,t,0,.204,0,.273,.273,.39,32),Pe(i,new No(.275,.275,.34,32,1,!0,-Bn),new nn({map:e}),0,.204,0);for(const s of[.017,.391])Ee(i,t,0,s,0,.273,.017).rotation.x=Bn/2;Ee(i,"#8eabb9",0,.398,0,.212,.006).rotation.x=Bn/2;const n=Ee(i,t,0,.406,.04,.067,.014);return n.rotation.x=Bn/2,n.scale.y=1.45,me(i,"#839bab",0,.405,-.063,.034,.034,.018,16),()=>{}}function zy(i){const t=Gn(320,480,c=>{c.fillStyle="#a35222",c.fillRect(0,0,320,480);for(let l=0;l<480;l+=12){c.fillStyle="#e8a345",c.fillRect(0,l,320,10),c.fillStyle="#ffda84",c.fillRect(0,l+1,320,3);for(let h=-12;h<320;h+=12){const u=h+6*Math.sin(l);c.beginPath(),c.moveTo(u,l+10),c.lineTo(u+7,l),c.lineWidth=2,c.strokeStyle="#b8662c",c.stroke()}}Bh(c,160,80,51,"#a95629")});et(i,"#b93429",0,.084,0,1.1,.168,.64,.064),et(i,"#ff5c36",0,.9,0,1.04,1.6,.22,.09),et(i,Ks,0,.903,.1,.92,1.403,.091,.044),Pe(i,new xn(.84,1.316),new nn({map:t}),0,.903,.147).castShadow=!1;for(const c of[-1,1])nt(i,"#ffc33d",c*.419,1.622,.099,.041,.041,.021);const e=[],n=[],s=24,r=new Wt("#662625"),a=new Wt("#fff3bb");for(const[c,l,h,u]of[[.04,1.49,-.25,.65],[-.16,1.23,.34,.8],[.18,1.05,-.31,.74]])for(let f=0;f<s;f++)for(let d=-1;d<=1;d++)for(const p of[0,1])for(const _ of[0,2,1,1,2,3]){const g=(f+(_>>1))/s,m=Math.sin(Bn*g)**.56,M=c+d*.114+h*g+.05*Math.sin(Bn*g)+.008*Math.sin(61*g+d),x=p+(_&1),v=x===0?-.024:x===1?.019:.036+.013*Math.cos(103*g);e.push(M+v*m,l-.042*Math.abs(d)-u*g,.154+p*.001);const R=p?a:r;n.push(R.r,R.g,R.b)}const o=new Le;return o.setAttribute("position",new re(e,3)),o.setAttribute("color",new re(n,3)),o.setDrawRange(0,0),Pe(i,o,new qn({vertexColors:!0})).castShadow=!1,(c,l)=>o.setDrawRange(0,Math.round(Bs(l)*3*s)*36)}function By(i){me(i,"#126779",0,.084,0,1.28,1.22,.168,48),nt(i,"#ffd79c",0,.165,0,1.05,.144,1.05),Ee(i,"#efa26b",0,.277,0,.61,.017).rotation.x=Bn/2;function t(r,a,o,c){const l=new aa(r,a,12,96),h=l.attributes.position;for(let u=0;u<h.count;u++){const f=Math.atan2(h.getY(u),h.getX(u)),d=Math.cos(6*f)**12,p=(1-.48*Math.max(0,Math.sin(f))**6)*(1-.1*d),_=Math.hypot(h.getX(u),h.getY(u))-.016*d;h.setXYZ(u,_*Math.cos(f),.083+p*(o-h.getZ(u)),_*Math.sin(f))}l.computeVertexNormals(),Pe(i,l,c)}t(1.035,.25,.26,"#11afa9"),t(1.278,.018,.235,"#ffb33d"),t(1.033,.022,.506,Ks);const e=Gn(96,64,r=>{r.fillStyle="#ff6343",r.fillRect(0,0,96,64),Bh(r,48,32,32,Ks)});et(i,new nn({map:e}),0,.204,1.292,.245,.158,.028,.013);const n=Gn(256,152,r=>{r.lineJoin="round",r.strokeStyle="#31417c",r.fillStyle="#fff8cf",r.lineWidth=12;for(const[a,[o,c,l]]of[[10,140,89],[84,113,103],[154,83,123]].entries()){const h=a?"z":"Z";r.font=`italic 1000 ${l}px sans-serif`,r.strokeText(h,o,c),r.fillText(h,o,c)}}),s=new am(new bd({map:n,transparent:!0,depthWrite:!1}));return i.add(s),s.visible=!1,(r,a)=>{if(s.visible=a>=1,!s.visible)return;const o=r*.59%1;s.position.set(.47+.23*o+.055*Math.sin(o*Js),1.05+.77*o,0),s.scale.set(.65+.24*o,.39+.14*o,1),s.material.opacity=Math.sin(Bn*o)**.55}}function ky(i){const t=new nn({color:"#ffaf0e",roughness:.25,metalness:.38}),e=new nn({color:"#ffe172",roughness:.22,metalness:.25}),n="#eb1e38";Ee(i,n,0,1.17,0,.102,.031).scale.y=1.08;const s=Tt(i,0,1.12,0);Ee(s,t,0,-.105,0,.082,.032).rotation.y=Bn/2;for(const l of[-.034,.017])me(s,n,0,l,0,.104,.104,.056,20);const r=[[.42,-.865],[.45,-.84],[.446,-.797],[.374,-.728],[.33,-.614],[.313,-.4],[.284,-.301],[.214,-.221],[.124,-.178],[0,-.17]];Pe(s,new Oo(r.map(([l,h])=>new lt(l,h)),40),t),me(s,"#773216",0,-.858,0,.421,.421,.012,40);for(const[l,h,u]of[[.432,-.842,.033],[.36,-.71,.016],[.305,-.37,.018]])Ee(s,e,0,h,0,l,u).rotation.x=Bn/2;nt(s,"#fff1a2",-.176,-.406,.259,.043,.097,.02).rotation.set(-.34,-.59,-.25);const a=Tt(s,0,-.86,0);me(a,"#92382b",0,-.072,0,.035,.035,.144,12),nt(a,"#fb5423",0,-.156,0,.102,.104,.102);let o=!1,c=0;return(l,h,u)=>{u&&!o&&(c=l),o=u;const f=(l-c)*12;s.rotation.z=u?.42*Math.sin(f):0,a.rotation.z=u?-.73*Math.sin(f*2):0}}const Vy={policy:Ny,yarn:Fy,tin:Oy,scratch:zy,bed:By,bell:ky};function Ar(i,t){const e=Tt(i);return e.name=t,{root:e,animate:Vy[t](e)}}function Hy(i,t){const e=Gn(96,96,o=>{o.fillStyle="white";for(const[c,l,h]of[[14,42,10],[34,23,10],[62,23,10],[82,42,10],[48,63,22],[34,71,13],[62,71,13]])o.beginPath(),o.arc(c,l,h,0,Math.PI*2),o.fill()}),n=new qn({map:e,color:"#fff891",transparent:!0,depthWrite:!1}),s=new Td(new xn(.43,.43),n,24);s.frustumCulled=!1,s.count=0;const r=new we;i.add(s);let a=-1;return(o,c,l)=>{if(!l){s.count=0,a=-1;return}if(n.opacity=.72+.24*Math.sin(o*4),o-a<.14)return;a=o,s.count=0;let h=c,u=1.02;for(let f=0;f<9&&s.count<24;f++){const d=t(h,l),p=Lt(h,d);if(p<.015)break;const _=(d.x-h.x)/p,g=(d.z-h.z)/p;for(;u<p&&s.count<24;){const m=s.count%2?-.105:.105;r.position.set(h.x+_*u+m*g,.082,h.z+g*u-m*_),r.rotation.set(-Math.PI/2,Math.atan2(-_,-g),0,"YXZ"),r.updateMatrix(),s.setMatrixAt(s.count++,r.matrix),u+=.72}if(u-=p,h=d,Lt(d,l)<.03)break}s.instanceMatrix.needsUpdate=!0}}const{smoothstep:Rr,lerp:kf}=Ne,Nn=i=>new Wt(i);function pi(i,t,e,n,s,r,a,o,c,l){return{hour:i,top:Nn(t),horizon:Nn(e),fog:Nn(n),key:Nn(s),sky:Nn(r),bounce:Nn(a),power:o,ambient:c,window:Nn(l)}}const Wc=pi(0,"#101b50","#655398","#413f77","#9dc5ff","#aecaff","#d794ad",1.46,1.53,"#5967a8"),Xc=[Wc,pi(4.8,"#192661","#946599","#655889","#acc5ff","#c6d0ff","#dda1bb",1.28,1.53,"#766cb7"),pi(6.1,"#7255af","#ffb87e","#fcac91","#ff9856","#fbd5ed","#ffb699",1.93,1.78,"#ffb388"),pi(7.7,"#50b4f5","#fff0b2","#ffdfb5","#ffd394","#fbf0ff","#ffd0b3",2.48,1.82,"#ffe6bd"),pi(11,"#2195eb","#a0ebff","#ade6fb","#fff2d6","#fffbfc","#ffddcd",2.63,1.83,"#ffffff"),pi(15,"#299aec","#b5eeff","#bce7fe","#fff0ca","#fff9f6","#ffdfca",2.6,1.82,"#fffaf3"),pi(17.4,"#667aca","#ffca72","#ffcb96","#ffb665","#ffe1eb","#ffb997",2.43,1.78,"#ffd391"),pi(18.5,"#513a97","#ff8264","#ed8193","#ff8353","#edc8ff","#ff9e91",1.94,1.69,"#ff916f"),pi(19.5,"#202063","#a3528b","#734a89","#beb5ff","#cbc6ff","#ed90af",1.38,1.56,"#996fb0"),{...Wc,hour:21},{...Wc,hour:24}],ap=`
  float stars(vec2 p) {
    vec2 cell=floor(p);
    vec3 h=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
    h+=dot(h,h.yzx+33.33);
    vec3 seed=fract((h.xxy+h.yzz)*h.zyx);
    vec2 d=abs(fract(p)-.2-.6*seed.xy);
    float r=length(d);
    float aa=clamp(fwidth(p.x)*.55,.008,.24);
    float size=.028+seed.x*.048;
    float core=1.-smoothstep(size-aa,size+aa,r);
    float rays=max(0.,1.-min(d.x,d.y)*50.)*max(0.,1.-r*4.);
    return step(.855,seed.z)*(core+step(.98,seed.z)*rays)*(.38+.62*seed.y);
  }
  vec3 moon(vec2 p) {
    float r=length(p);
    float rim=1.-smoothstep(.97,1.03,r);
    float shade=smoothstep(.83,.89,length(p-vec2(.39,.26)));
    return vec3(1.,.95,.72)*rim*(.46+.54*shade)+vec3(.19,.29,.53)*exp(-1.3*r);
  }`;function Gy(i){const t=new Wt,e=new Wt,n=new P,s={value:0},r=new Hn({depthWrite:!1,uniforms:{topColor:{value:t},horizon:{value:e},orb:{value:n},night:s},vertexShader:`varying vec3 ray;
      void main(){
        vec3 eye=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
        ray=eye*mat3(viewMatrix);
        gl_Position=vec4(position.xy,1.,1.);
      }`,fragmentShader:`varying vec3 ray;
      uniform vec3 topColor,horizon,orb;
      uniform float night;
      ${ap}
      void main(){
        vec3 d=normalize(ray);
        float up=clamp(d.y,0.,1.);
        vec3 sky=mix(horizon,topColor,1.-exp(-up*5.));
        if(night>0.){
          vec2 p=d.xz/(1.+up);
          float sparkle=stars(p*84.)*smoothstep(.015,.19,up);
          vec3 right=normalize(cross(orb,vec3(0.,1.,0.)));
          vec2 disk=vec2(dot(d,right),dot(d,cross(right,orb)))/.034;
          sky+=night*(vec3(.83,.91,1.)*sparkle+step(0.,dot(d,orb))*moon(disk));
        }
        float sun=length(d-orb);
        sky+=(1.-night)*vec3(1.,.73,.34)*(.62*exp(-6.*sun)+1.-smoothstep(.041,.045,sun));
        gl_FragColor=vec4(sky,1.);
        #include <colorspace_fragment>
      }`}),a=new Oe(new xn(2,2),r);return a.frustumCulled=!1,a.renderOrder=1e3,i.add(a),i.background=null,(o,c,l,h,u)=>{t.lerpColors(o.top,c.top,l),e.lerpColors(o.horizon,c.horizon,l),s.value=u;const f=(h-12)*Math.PI/12;n.set(-.58*Math.sin(f)+.04*u,.12+.105*u+.84*Math.max(0,Math.cos(f)),-1).normalize()}}function Wy(i){const t=[],e={value:0};let n=0,s,r=1;i.traverse(a=>{if(!(a instanceof Oe&&a.geometry instanceof xn))return;const o=a.material;if(!(o instanceof qn&&o.map)||o.transparent)return;t.push(o);const c=a.getWorldScale(new P),{width:l,height:h}=a.geometry.parameters;c.x*l>n&&(n=c.x*l,s=o,r=n/(c.y*h))});for(const a of t){const o={value:+(a===s)};a.onBeforeCompile=c=>{Object.assign(c.uniforms,{night:e,showMoon:o,aspect:{value:r}}),c.fragmentShader=`uniform float night,showMoon,aspect;
${ap}
`+c.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec2 p=vMapUv;
        vec2 pane=abs(p-vec2(.45,.274));
        float light=step(abs(pane.x-.073),.029)*step(pane.y,.042)*step(.65,sampledDiffuseColor.r);
        float star=stars(p*vec2(32.,24.))*smoothstep(.7,.94,p.y);
        vec2 disk=(p-vec2(.52,.82))*vec2(aspect,1.)/.062;
        diffuseColor.rgb+=night*(vec3(star)+vec3(1.,.51,.09)*light+showMoon*moon(disk));`)},a.needsUpdate=!0}return(a,o,c,l)=>{e.value=l;for(const h of t)h.color.lerpColors(a.window,o.window,c)}}function Xy(i,t){const e=i.onBeforeCompile.bind(i),n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-town-lit",i.onBeforeCompile=(s,r)=>{e(s,r),s.uniforms.lit=t,s.vertexShader=`attribute vec4 townLight; varying vec4 lamp;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lamp=townLight;`),s.fragmentShader=`uniform float lit; varying vec4 lamp;
`+s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance+=lit*(lamp.rgb+lamp.a*diffuseColor.rgb*.85);`)},i.needsUpdate=!0}function qy(i,t){const e=i.getObjectByName("street");if(!(e instanceof Oe&&e.material instanceof kd))return;const{width:n,height:s}=e.geometry.parameters,r=Math.round(n*6),a=Math.round(s*6),o=new Uint8ClampedArray(r*a*4);for(const{x:l,z:h,color:u,size:f}of t){const d=f>2,p=f<.6,_=r/2+l*6,g=a/2-h*6,m=6*(d?5:p?3.5:3),M=new Wt(u).multiplyScalar(d?142:p?23:182);for(let x=Math.max(0,Math.floor(g-m));x<Math.min(a,g+m);x++)for(let v=Math.max(0,Math.floor(_-m));v<Math.min(r,_+m);v++){const R=Math.max(0,1-((v-_)**2+(x-g)**2)/(m*m))**3,T=(x*r+v)*4;o[T]+=M.r*R,o[T+1]+=M.g*R,o[T+2]+=M.b*R}}const c=new xh(new Uint8Array(o.buffer),r,a);return c.magFilter=c.minFilter=On,c.needsUpdate=!0,e.material.lightMap=c,e.material.needsUpdate=!0,e.material}function Yy(i){const t={value:0},e=[],n=[];i.traverse(c=>{if(c instanceof Oe&&c.geometry.hasAttribute("townLight")){e.push(c);for(const l of c.userData.sources){const h=c.localToWorld(new P(l.x,l.y,l.z));n.push({...l,x:h.x,y:h.y,z:h.z})}}});const s=qy(i,n),r=n.filter(c=>c.size<2),a=new Td(new xn,new Hn({transparent:!0,blending:Zc,depthWrite:!1,uniforms:{lit:t},vertexShader:`varying vec2 p; varying vec3 tint;
      void main(){
        vec4 center=modelViewMatrix*instanceMatrix[3];
        float size=instanceMatrix[0][0];
        float fade=size<.6?smoothstep(6.25,7.5,-center.z):smoothstep(1.8,4.,-center.z);
        tint=instanceColor*fade;
        p=position.xy*2.;
        center.xy+=p*size*1.35;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`varying vec2 p; varying vec3 tint; uniform float lit;
      void main(){
        float a=max(0.,1.-length(p));
        gl_FragColor=vec4(tint,lit*.58*a*a*a);
        #include <colorspace_fragment>
      }`}),r.length);r.forEach(({x:c,y:l,z:h,color:u,size:f},d)=>{a.setMatrixAt(d,new ie().makeScale(f,f,f).setPosition(c,l,h)),a.setColorAt(d,new Wt(u))}),r.length&&i.add(a);const o=new Ah("#ffcc96",0,6);return i.add(o),(c,l)=>{if(e.length){for(const h of new Set(e.map(u=>u.material)))h instanceof kd&&Xy(h,t);e.length=0}t.value=c,a.visible=c>.001,s&&(s.lightMapIntensity=c*3.1),o.intensity=c*11,o.position.copy(l),o.position.y=Math.max(4.4,l.y+3.1)}}function $y(i,t,e){const n=e==="home",s=i.children.find(_=>_ instanceof Gd),r=n?i.children.find(_=>_ instanceof Ah):void 0,a=n?i.children.find(_=>_ instanceof Wl&&_!==t):void 0,o=n?void 0:Gy(i),c=n?Wy(i):void 0,l=e==="street"?Yy(i):void 0,h=Nn("#ffdfb4"),u=Nn("#41375d"),f=Nn("#ffb669"),d=Nn("#fff6ef"),p=i.fog??(i.fog=new Uo("#ade6fb",35,88));return(_,g)=>{const m=_%24;let M=1;for(;m>Xc[M].hour;)M++;const x=Xc[M-1],v=Xc[M],R=Rr(m,x.hour,v.hour),T=1-Rr(m,4.8,6.4)+Rr(m,18.1,19.9),A=1-Rr(m,5.5,7)+Rr(m,17.45,19.1),L=(m-12)*Math.PI/12,b=Math.max(0,Math.cos(L));t.color.lerpColors(x.key,v.key,R),t.intensity=kf(x.power,v.power,R)*(n?.88:1);const S=24*Math.sin(L)-10*b,I=13+14*b+10*T;t.position.set(S,I,n?-17:12).multiplyScalar(n?.4:1).add(t.target.position),s&&(s.color.lerpColors(x.sky,v.sky,R),s.groundColor.lerpColors(x.bounce,v.bounce,R),s.intensity=kf(x.ambient,v.ambient,R)*(n?.94:1)),p.color.lerpColors(x.fog,v.fog,R),n&&(p.color.lerp(h,.65*(1-A)).lerp(u,T),i.background instanceof Wt&&i.background.copy(p.color),r&&(r.intensity=10.5+A*9,r.color.lerpColors(h,f,A)),a&&(a.intensity=1.14+A*.16,a.color.lerpColors(d,f,A))),o?.(x,v,R,m,T),c?.(x,v,R,T),l?.(A,g)}}const Kl=Zt(205,229),Po=Zt(295,363),Fs={x:Eo.x,z:Eo.z+.56},Ri={x:.63,z:.39},jy=[...Nh,...tp];class Jy{yarn={...Zt(452,346),vx:0,vz:0,turn:0};marks=0;stroke=0;scratchTime=0;tinTime=0;tin={...Fs,y:1.41};bait=0;get noisy(){return this.bait>0}get rolling(){return Math.hypot(this.yarn.vx,this.yarn.vz)>.25}near(t,e){const n=t.cat;return t.riding||t.hidden>=0||this.stroke||t.swat||t.phase==="caught"||t.phase==="alert"||t.vy?null:e&&t.onTable&&Lt(n,Ri)<2.48?"settle":!this.tinTime&&Lt(n,Fs)<1.92&&De(n,Fs,en,0)?"tin":n.y>.2?null:!t.stars&&Lt(n,Kl)<1.81?"sleep":Lt(n,this.yarn)<1.84&&De(n,this.yarn,en,0)?"yarn":Lt(n,Po)<1.95?"scratch":null}act(t,e){const n=t.cat,s=r=>n.angle=Math.atan2(r.x-n.x,r.z-n.z);if(this.stroke=.42,e==="tin")return s(Fs),this.tinTime=8,"七斤：自由落体。这门课我教了六年。";if(e==="scratch")return s(Po),this.scratchTime=1.12,this.marks=Math.min(3,this.marks+1),t.zoomies=12,this.marks<3?"爪子已磨利 · 12 秒疯跑加速":"房东的押金，主人的事。";if(e==="yarn"){const r=Lt(n,this.yarn)>.14?s(this.yarn):n.angle;return this.yarn.vx=Math.sin(r)*11,this.yarn.vz=Math.cos(r)*11,"七斤：这条蛇已经被我杀了十五次。"}return e==="settle"&&s(Ri),""}step(t,e){this.stroke=Math.max(0,this.stroke-e),this.scratchTime=Math.max(0,this.scratchTime-e);const n=this.yarn;if(this.rolling){const s=n.x+n.vx*e,r=n.z+n.vz*e;n.x=s,n.z=r,Oi(n,jy,.37),Math.abs(s-n.x)>1e-4&&(n.vx*=-.68),Math.abs(r-n.z)>1e-4&&(n.vz*=-.68),n.turn+=Math.hypot(n.vx,n.vz)*e/.37,n.vx*=Math.exp(-e*1.38),n.vz*=Math.exp(-e*1.38),t.phase==="calm"&&!t.following&&t.story.cupActive&&Lt(n,t.buddy)<8&&!t.talking&&(t.toy=n)}else t.toy=null;if(this.bait=Math.max(0,this.bait-e),this.tinTime>0){this.tinTime=Math.max(0,this.tinTime-e);const s=8-this.tinTime,r=Math.max(0,s-.19);this.tin.z=Fs.z+Math.min(2.95,s*3.6),this.tin.y=Math.max(.09,1.41-8*r*r)+Math.max(0,.2-Math.abs(r-.57)*1.5),s>=.61&&s-e<.61&&(this.bait=3.25),this.tinTime||Object.assign(this.tin,Fs,{y:1.41})}t.noise=this.noisy&&!t.meow?this.tin:null}}const Ws={x:30,z:25},qc={x:14,z:-23.5},Yc={x:16,z:17},Pi=[{id:"fish",x:-6.8,z:-9.8,w:5.4,d:2.6,h:1.1},{id:"duck",x:21,z:-14.5,w:5.4,d:2.6,h:1.1},{id:"prawn",x:-21,z:16,w:5.4,d:2.6,h:1.1}],Wo=[{id:"shop1",x:-17,z:-15.5,w:6.6,d:5,h:5.5},{id:"shop2",x:9.8,z:14,w:6.3,d:5.4,h:5.5},{id:"van1",x:11.4,z:-6.2,w:6.7,d:3.1,h:3.3},{id:"van2",x:-13,z:9.7,w:6.8,d:3.1,h:3.3},{id:"crate1",x:-14,z:-6.4,w:3.1,d:2.2,h:1.35},{id:"crate2",x:24,z:11,w:3.6,d:2.4,h:1.45},{id:"crate3",x:-6.4,z:16.7,w:3.4,d:2.2,h:1.45},{id:"crate4",x:6.6,z:-15,w:2.5,d:2.5,h:1.3},{id:"palm1",x:-24,z:-6.6,w:3.4,d:3.4,h:1.25},{id:"palm2",x:23.5,z:-5.8,w:3.4,d:3.4,h:1.25},{id:"palm3",x:-24.5,z:9.7,w:3.4,d:3.4,h:1.25},{id:"palm4",x:20,z:18.8,w:3.4,d:3.4,h:1.25},{id:"palm5",x:-8,z:-19.6,w:3.4,d:3.4,h:1.25}],Ky={butch:"布奇",hua:"花卷",doctor:"王医生"},Zy={mischief:"犯贱",agility:"撒野",charm:"撒娇"},Vf={home:"罐头巷 7 号",town:"鱼塘镇 · 老街",clinic:"鱼塘镇宠物门诊"},Jt={carrier:Zt(480,446),bowl:Zt(617,306),window:{x:He.x,z:He.z+1.49},door:Zt(540,508),stand:{x:Pi[0].x,z:Pi[0].z+2.47},awning:{x:-11.5,z:-2.4},poster:{x:11.4,z:-4.46},vet:{x:14},desk:{x:2.5,z:-4.3},side:{x:27,z:-20},scent:{x:-21,z:10},kittens:{x:9,z:9.5},alley:{x:2.1,z:18},lunch:{x:-4.5,z:-4.7}},Zl={butch:{role:"老街野猫",bio:"靠鱼摊的下脚料过活。会带路，不进别人家。",routine:[[0,"在雨棚下守夜",Jt.awning],[7,"等鱼摊卸货",Jt.awning],[12,"巡视晒谷场",Jt.alley],[17,"在巷口等七斤",Jt.scent],[21,"在雨棚下守夜",Jt.awning]]},hua:{role:"鱼市的社区猫",bio:"有固定饭点，没固定主人。每天给货车底下的两只小猫留饭。",routine:[[0,"守着小猫",Jt.kittens],[8,"检查鱼筐",Jt.scent],[15,"等小猫吃饭",Jt.kittens],[19,"守着小猫",Jt.kittens]]},doctor:{role:"宠物医生",bio:"从业十二年。最大的弱点是吃饭时有猫拿脑袋蹭他。",routine:[[0,"整理病历",Jt.desk],[12,"吃盒饭",Jt.lunch],[14,"看诊",Jt.desk],[18,"值晚班",Jt.desk]]}};function Ur(i,t){const e=Zl[i].routine;let n=0;for(;n+1<e.length&&t>=e[n+1][0];)n++;return e[n]}const $c={cup:["你最好不要","碰一碰桌上的杯子"],chase:["当面作案","绕沙发甩开主人，或者钻进纸箱"],search:["星期五去哪儿？","闻闻玄关的猫包，再去沙发旁听动静"],window:["有事窗外说","到客餐厅窗边找布奇"],escape:["门的另一边","去玄关扒门，或在窗边拨开窗扣"],meet:["头一回上街","找到布奇，问问怎么弄吃的"],fish:["兄弟，搞点吃的","到阿满鲜鱼摊前，伸爪或喵叫讨食"],share:["鱼头归谁","把鱼叼到布奇跟前，决定怎么分"],hua:["你朋友挺帅的","去见花卷，别把她吓跑"],kittens:["别光顾着耍帅","把小猫叫出来，带它们回到花卷身边"],balance:["我经常这么跳","登上木箱，走过鱼摊旁的窄墙"],news:["明天坐车","和花卷说说明天的出门计划"],vet:["提前挂号","去北边的宠物门诊，想办法混进去"],sneak:["请勿惊动病患","趁看门狗睡着，绕到诊桌旁"],charm:["拿下主刀医生","观察王医生，换着花样撒娇"],friday:["星期五","主人带七斤准时赴约"],end:["几天以后","窗外又传来布奇的声音"]},Qy={cup:"chase",chase:"search",search:"window",window:"escape",escape:"meet",meet:"fish",fish:"share",share:"hua",hua:"kittens",kittens:"balance",balance:"news",news:"vet",vet:"sneak",sneak:"charm",charm:"friday",friday:"end"},kh="jita7:friday:1";class Di{stage="cup";minutes=452;seconds=0;skills={mischief:0,agility:0,charm:0};stamina=100;satiety=90;clues={bag:!1,food:!1};memory={caught:!1,invited:!1,shared:!1,helped:!1,boasted:!1,noticed:!1,poster:!1};trust={butch:0,hua:0,doctor:0};fish=null;attempts=0;delivered=0;kittenId=-1;exit="window";entrance="front";get area(){return["cup","chase","search","window","escape","end"].includes(this.stage)?"home":["sneak","charm","friday"].includes(this.stage)?"clinic":"town"}get day(){return["星期二","星期三","星期四","星期五"][Math.min(3,Math.floor(this.minutes/1440))]}get hour(){return this.minutes/60%24}get clock(){const t=Math.floor(this.minutes%1440);return[Math.floor(t/60),t%60].map(e=>String(e).padStart(2,"0")).join(":")}get title(){return $c[this.stage][0]}get hint(){return this.stage==="search"&&this.clues.bag?"去沙发旁，听听猫粮袋的动静":this.stage==="search"&&this.clues.food?"去玄关，闻一下主人刚拿出的猫包":this.stage==="kittens"?this.delivered===1?"还有一只，闻一闻它在哪儿":"靠近小猫，轻轻喵一声":this.stage==="vet"&&this.trust.hua>=3?"花卷指了条近路：北边正门或东北侧门":$c[this.stage][1]}tick(t,e=!1){this.seconds+=t;const n=Math.floor(this.minutes/1440);this.minutes=Math.min((n+1)*1440-1,this.minutes+t*2.8),this.satiety=ue(this.satiety-t*(e?.24:.072),0,100),this.stamina=ue(this.stamina+t*(e?-(16-this.skills.agility):this.satiety<25?7:14),0,100)}learn(t){this.skills[t]=Math.min(3,this.skills[t]+1)}advance(t){return this.stage!==t||t==="search"&&!(this.clues.bag&&this.clues.food)||t==="fish"&&!this.fish||t==="kittens"&&this.delivered<2||t==="charm"&&this.trust.doctor<100?!1:(this.stage=Qy[t],t==="chase"&&(this.learn("mischief"),this.minutes=Math.max(510,this.minutes)),t==="window"&&(this.minutes=Math.max(this.minutes,1020)),t==="escape"&&(this.minutes=1860,this.learn("agility"),this.satiety=58),t==="share"&&(this.fish=null,this.minutes=Math.max(2400,this.minutes)),t==="kittens"&&(this.minutes=3420,this.learn("charm"),this.memory.helped=!0,this.trust.hua+=2,this.satiety=42),t==="balance"&&(this.minutes=Math.max(3900,this.minutes),this.learn("agility")),t==="charm"&&(this.minutes=4860,this.learn("charm")),!0)}inspect(t){this.stage!=="search"||this.clues[t]||(this.clues[t]=!0,this.advance("search"))}divide(t){!this.fish||this.stage!=="share"||(this.memory.shared=t,this.trust.butch+=t?2:-1,this.satiety=Math.min(100,this.satiety+(t?23:44)),this.advance("share"))}checkpoint(){if(this.stage==="kittens"&&this.delivered===2){const e=Object.assign(new Di,this,{skills:{...this.skills},trust:{...this.trust},memory:{...this.memory}});return e.advance("kittens"),e.checkpoint()}const t=this.stage==="chase"?"cup":this.stage;return JSON.stringify({...this,stage:t,version:1})}static restore(t){const e=new Di;try{if(!t)return e;const n=JSON.parse(t);if(n?.version!==1||typeof n.stage!="string"||!Object.hasOwn($c,n.stage))return e;e.stage=n.stage==="chase"?"cup":n.stage;for(const s of["seconds","minutes","satiety","attempts","delivered"])Number.isFinite(n[s])&&n[s]>=0&&(e[s]=n[s]);e.minutes=Math.min(e.minutes,5759),e.delivered=Math.min(2,Math.floor(e.delivered)),e.satiety=Math.min(100,e.satiety);for(const s of Object.keys(e.skills))Number.isInteger(n.skills?.[s])&&(e.skills[s]=ue(n.skills[s],0,3));for(const s of Object.keys(e.memory))e.memory[s]=n.memory?.[s]===!0;for(const s of Object.keys(e.trust))Number.isFinite(n.trust?.[s])&&(e.trust[s]=ue(n.trust[s],-1,100));e.clues={bag:n.clues?.bag===!0,food:n.clues?.food===!0},e.stage==="share"&&(e.fish=n.fish==="large"?"large":"small"),e.kittenId=n.kittenId===1?1:0,e.exit=n.exit==="door"?"door":"window",e.entrance=n.entrance==="side"?"side":"front"}catch{return new Di}return e}}function qa(i,t){return t.reduce((e,n)=>Lt(i,e)<Lt(i,n)?e:n)}const or="#fff2cf",Vr="#213741",Vh="#328d95";function Ya(i,t,e,n,s=Vr,r=or){const a=Gn(768,Math.round(768*n/e),c=>{const{height:l}=c.canvas;c.fillStyle=r,c.fillRect(0,0,768,l),c.textAlign="center",c.textBaseline="middle",c.fillStyle=s;const h=t.split(`
`),u=Math.min(640/Math.max(...h.map(f=>f.length)),l*.73/h.length);c.font=`900 ${u}px system-ui,sans-serif`,h.forEach((f,d)=>c.fillText(f,384,l/2+(d-(h.length-1)/2)*u*1.24))}),o=new Oe(new xn(e,n),new qn({map:a,side:gn}));return i.add(o),o}function tM(i){const t=Tt(i);et(t,Vh,0,.92,0,2.44,1.84,1.86,.235),et(t,or,0,.46,0,2.5,.92,1.89,.203),et(t,"#15414a",0,.878,0,2.52,.104,1.94,.038),et(t,Vr,0,.92,.945,1.85,1.427,.122,.054),et(t,"#ffbc37",0,.41,1.036,1.67,.282,.198,.083);for(let e=-4;e<=4;e++)et(t,"#bfc7c3",e*.19,.934,1.057,.038,1.324,.03);for(let e=-2;e<=2;e++)et(t,"#c6d6cd",0,.962+e*.236,1.08,1.77,.031,.031);et(t,"#f49b29",-.867,.978,1.113,.215,.37,.09,.032);for(const e of[-1,1]){for(let n=-2;n<=2;n++)et(t,Vr,e*1.221,1.326,.196*n,.035,.459,.091,.01);$n(t,"#db6743",e*1.256,.437,.017,.294).rotation.y=e*Math.PI/2}return _n(t,Vr,.072,[-.36,1.84,0],[-.31,2.044,0],[.31,2.044,0],[.36,1.84,0]),t}function eM(i){const t=tM(i);t.position.set(Jt.carrier.x,.02,Jt.carrier.z),t.rotation.y=-.73;const e=Tt(i,Jt.bowl.x,0,Jt.bowl.z);return et(e,"#f08b31",0,.66,0,.93,1.32,.472,.116),et(e,or,0,1.28,0,.986,.137,.432,.032),$n(e,or,0,.79,.247,.32),me(e,Vh,-.96,.15,.41,.55,.67,.3),me(e,"#7a3f2a",-.96,.31,.41,.45,.45,.04),{bag:t,food:e}}function sS(i){const t=ql(i,!0);t.root.scale.setScalar(.88);const e=[!1,!0].map((c,l)=>{const h=ql(i,c);return h.root.scale.setScalar(.44+l*.07),h}),n=Tt(i,-17.94,0,-6.4);et(n,"#8c593e",0,.695,0,5.83,1.37,1.06,.06),et(n,"#f6aa65",0,1.37,0,5.89,.1,1.17,.044);const s=Tt(i,Jt.vet.x,0,-24.2);et(s,Vh,0,2,0,6,4,.32,.12);for(const c of[-1,1])et(s,"#a0eddb",c*.802,1.41,.19,1.536,2.82,.09),et(s,Vr,c*.18,1.47,.258,.063,.69,.052);Ya(s,"✚  鱼塘镇宠物门诊",5.9,1.16,or,"#0c7778").position.set(0,3.49,.24),Ya(s,"周五 09:00 开诊",1.31,.52).position.set(2.23,1.87,.21);const r=Tt(i,Jt.poster.x,0,Jt.poster.z);et(r,"#68442a",0,1.28,0,.12,2.55,.121);const a=Ya(r,`寻 猫 启 事
七斤  ·  胆小，温顺
酬谢 500 元`,2.63,1.87,"#302526","#ffedac");return a.position.set(0,1.88,.093),a.rotation.z=.11,Ya(i,"门诊后门",2.7,.66,or,"#22716b").position.set(27,1.46,-23.88),{hua:t,kittens:e,post:r,wall:n}}function nM(i){const t=new nn({color:"#c4f7ff",transparent:!0,opacity:.37,side:gn,depthWrite:!1}),e=Tt(i,0,1.13,.294);return me(e,t,0,0,0,.773,.37,.744).rotation.x=Math.PI/2,Ee(e,"#26a1c1",0,0,.373,.771,.034),e}function iM(i,t,e,n,s){const r=new sm;r.background=new Wt("#ffdea2"),r.fog=new Uo("#ffdfb4",14,43);const a=new rn(46,1,.08,57),o=new Gd("#fff4eb","#ffd0bc",1.73),c=new Wl("#fff1c9",2.32);c.position.set(-4,7,-4.6),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:30}),c.shadow.normalBias=.015,c.shadow.bias=-23e-5,c.shadow.radius=3.25,c.shadow.mapSize.set(2048,2048);const l=new Wl("#fff6ef",1.14);l.position.set(3,4,4);const h=new Ah("#ffdf8b",10.5,6.9);h.position.set(-1,3.12,-3.65),r.add(o,c,c.target,l,h);const u=Iy(r),f=s?sM(r):null,d=Ly(u.furnishings),p=ql(r),_=uy(r),g=_y(r),m=s?eM(r):null,M=s?nM(p.root):null,x=je(r,0,0,0,1.52,1.36),v=Ee(r,new qn({color:"#ffdb37",transparent:!0}),kr.x,.092,kr.z,Oh,.067);v.rotation.x=Math.PI/2,v.castShadow=v.receiveShadow=!1;const R=Hy(r,np),T=$y(r,c,"home"),A=My(r),L=Ar(r,"bed"),b=Ar(r,"scratch"),S=Ar(r,"yarn"),I=Ar(r,"tin"),U=Ar(r,"policy");b.root.position.set(Po.x,.025,Po.z),L.root.position.set(Kl.x,.038,Kl.z),U.root.position.set(Ri.x,1.52,Ri.z);let V=0,D=0;const H=$n(r,"#cb292d",Ri.x-.31,1.534,Ri.z+.09,.19);H.rotation.x=-Math.PI/2;const F=je(r,0,0,0,1.25,2.15,.54),j=je(r,0,0,0,2.1,1.2),k=new P;let rt=0,at=0,vt=!1;function Et(){a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix()}Et(),window.addEventListener("resize",Et);const zt={yaw:0,tilt:0,zoom:1,manual:!1,lookBack:!1},Yt=en.map(()=>0);function Xt(K,ht,xt,kt,se=0,C){const G=K.cat,Z=K.owner,$=K.buddy,Q=K.phase!=="calm";v.visible=K.story.lead==="drive",v.material.opacity=.74+.22*Math.cos(ht*4);const ft=1-Math.exp(-xt*7.6);(s||K.riding||K.moving||K.vy||zt.manual)&&(vt=!0);const ot=!C&&K.onTable&&!Q&&!zt.manual&&Math.abs(G.x)<1.82&&Math.abs(G.z)<1.22,dt=!C&&K.talking>0&&!K.moving&&!K.riding&&Lt(G,$)<4&&!zt.manual;at+=((vt&&!ot&&!dt?1:0)-at)*ft;const Vt=Math.max(1,1.2/a.aspect),E=at*(K.riding?1.05:.52),y=new P(G.x-Math.sin(zt.yaw)*E,1.01+Math.min(2,G.y)*.65,G.z-Math.cos(zt.yaw)*E);vt||y.set(Zt(344,514).x,.75,Zt(344,514).z),ot&&y.set(.66+.19*(G.x+.52),2.23,0),dt&&y.set((G.x+$.x)*.5,.94+$.y*.46,(G.z+$.z)*.5),k.lerp(y,ft);const O=(5.08+(1-at)*(ot?1.44:dt?1.08:0)+at*(Q?4.7:K.riding?3.5:2.15))*Math.pow(Vt,.83-.28*at),q=ue(.317+at*(Q?.355:K.riding?.19:.126)+zt.tilt,.18,1.29),st=46+at*(5+(K.sprinting?6:0));a.fov+=(st-a.fov)*ft,a.updateProjectionMatrix(),a.position.setFromSphericalCoords(O*zt.zoom,Math.PI/2-q,dt?Math.atan2(G.x-$.x,G.z-$.z)-.95:zt.yaw+(zt.lookBack?Math.PI:0)).add(k),a.lookAt(k),a.updateMatrixWorld(),kt&&Dy(a,kt,G,$);const W=C?.f.stage==="end";if(C&&(C.activity==="latch"&&C.f.exit==="window"||C.activity==="talk"&&["window","escape"].includes(C.f.stage))){const Rt=new P(He.x-.28,1.92,He.z+.46);a.position.set(-3.62,1.17,3.28).multiplyScalar(Math.pow(Vt,.64)).add(Rt),a.lookAt(Rt),a.updateMatrixWorld()}if(W){const Rt=new P(He.x+.48,1.68,He.z+.48);a.position.set(.87,1.41,4.53*Math.pow(Vt,.73)).add(Rt),a.lookAt(Rt),a.updateMatrixWorld()}if(s&&kt&&a.aspect<1&&!s.committed){const Rt=new P(s.mug.x-.12,2.36,-.22);a.position.set(.5,1.25,4.25/Math.max(.33,a.aspect)).add(Rt),a.lookAt(Rt),a.updateMatrixWorld()}u.sections.forEach((Rt,Dt)=>{Yt[Dt]=zf(a.position,G,en[Dt])?.105:Math.max(0,Yt[Dt]-xt);const St=Yt[Dt]>0;Rt.visible=!St,u.footings[Dt].visible=St}),u.opening.visible=!zf(a.position,G,ns);const At=20/c.shadow.mapSize.x;c.target.position.set(Math.round(G.x/At)*At,0,Math.round(G.z/At)*At),c.position.copy(c.target.position).add(new P(-6,10.5,-6.9)),T(e.hour,k);let pt;!s&&!kt&&!K.stars&&K.hidden<0&&!K.onTable&&!K.riding&&(e.objective==="settle"||e.objective==="cup"?pt={x:-1.45,z:2.27}:!e.ending&&!["drive","lead"].includes(K.story.lead)&&(pt=kr)),R(ht,G,C?.active&&!kt&&!C.heat?C.target:pt),D=e.ending==="stamp"?Math.min(2.5,D+xt):0,H.visible=D>.7,H.scale.setScalar(.19*ue((D-.7)*5,0,1)),H.position.y=1.564;const Ct=s&&!s.running?s.reach:Math.max(D>0&&D<2.4?.44*Math.abs(Math.sin(D*8)):0,Math.sin(Math.PI*K.swat/.5),Math.sin(Math.PI*n.stroke/.42),n.scratchTime?Math.abs(Math.sin(ht*15)):0);S.root.position.set(n.yarn.x,.036,n.yarn.z),S.root.rotation.x=n.yarn.turn,I.root.position.set(n.tin.x,n.tin.y,n.tin.z),I.root.rotation.x=n.tinTime?Math.min(6,(8-n.tinTime)*3):0,b.animate(ht,n.marks/3,!!n.scratchTime),L.animate(ht,se,se>0),U.root.visible=!s&&(K.story.cupActive||!!kt||e.file),U.root.position.set(e.file?Ri.x:1.03,1.516,e.file?Ri.z:0),e.ending==="shred"?V=Math.min(1,V+xt*.99):V=0,U.animate(ht,V,!1);const Pt=Ne.smoothstep(.5-K.swat,.16,.45);if(u.mug.position.x=K.cup.x+(K.swat?(Ao[K.taps+1]-K.cup.x)*Pt:0),u.mug.rotation.z=-.05*Ct,s){const Rt=s.mug;u.mug.position.set(Rt.x,Rt.y,0),u.mug.rotation.z=Rt.tilt,u.mugShadow.visible=!s.committed,u.mug.rotation.y=-.18+Math.min(s.fall*2.1,Math.PI/2),u.mug.rotation.order="ZYX",u.coffee.visible=s.fall<.43,f?.(s.fall)}const ct=K.hidden>=0;kt&&e.ending&&kt.shot.subject!=="cat"&&(rt=.62),p.root.position.set(G.x,G.y-(ct?.56:0)+(K.riding?.038:0),G.z),W&&p.root.position.set(He.x+.85,1.61,He.z+.16),d(a.position,p.root.position,xt),p.root.scale.setScalar(ct?.72:1),p.root.scale.y*=1-.53*se,rt+=Math.atan2(Math.sin(G.angle-rt),Math.cos(G.angle-rt))*Math.min(1,xt*17),p.root.rotation.y=W?.22:ct?zt.yaw:rt,p.animate(ht,Number(K.moving&&!K.riding),Ct,Math.sin(K.meow/.64*Math.PI),ue(K.vy/6,-1,1),Number(K.sprinting&&!K.riding),0,K.landing/.18,K.riding),C&&p.perform(C.cue,C.cuePhase),M&&(M.visible=!!W),s&&(p.ears[1].scale.y=W?.68:1),F.position.set(G.x,K.ground+.041,G.z),F.rotation.z=rt,F.visible=!W&&!ct&&!K.riding,_.root.position.set(Z.x,0,Z.z),_.root.rotation.y=Z.angle,_.root.rotation.x=Z.activity==="打瞌睡"?.105+.06*Math.sin(ht*1.3):0,_.animate(ht,Z.moving?Q?1:.52:0,Q?1:s&&!s.running?s.progress:Z.activity==="盯着七斤"?.42:0),j.position.set(Z.x,.043,Z.z),m&&(m.bag.visible=m.food.visible=!!s?.running,m.food.rotation.z=C?.cue==="startle"?Math.sin(ht*31)*.13:0),g.root.visible=!s||!!W||C?.f.stage==="window"||C?.f.stage==="escape",s?g.root.position.set(He.x-.68,1.61,He.z-.17):g.root.position.set($.x,$.y,$.z);const Mt=$.angle-g.root.rotation.y;g.root.rotation.y+=Math.atan2(Math.sin(Mt),Math.cos(Mt))*Math.min(1,xt*13),s&&(g.root.rotation.y=W?.84:.18),g.animate(ht,C?.activity==="talk"?C.lineData[0]==="布奇":K.talking>0,!s&&$.moving,!s&&$.jumping),x.position.set($.x,.045,$.z),x.visible=!s&&$.y<1.5,A(K,ht,xt),t(r,a,ht,K.sprinting?.32:0,K.phase==="caught"?.48:0)}function J(K,ht,xt,kt,se){const C={x:ht,z:kt};if(!se||Lt(k,C)>15||!De(k,C,en,0)){K.hidden=!0;return}const G=new P(ht,xt,kt).project(a);K.hidden=G.z>1||G.z<0||Math.abs(G.x)>.97||Math.abs(G.y)>.99,K.style.left=`${ue((G.x+1)*50,4,96)}%`,K.style.top=`${ue((1-G.y)*50,10,93)}%`}function tt(){Object.assign(zt,{yaw:0,tilt:0,zoom:1,manual:!1,lookBack:!1}),rt=1.05,at=0,vt=!1,Yt.fill(0),k.set(Zt(344,514).x,.75,Zt(344,514).z)}return tt(),{view:zt,reset:tt,draw:Xt,pin:J,bag:m?.bag}}function sM(i){const t=Tt(i,4.84,.024,.12),e="#703b20";nt(t,e,0,0,0,.98,.012,.58),nt(t,e,-.43,0,.2,.52,.013,.515),nt(t,"#c6854e",.37,.013,.32,.24,.003,.043);const n=Array.from({length:16},(s,r)=>{const a=.018+r%4*.009;return nt(i,e,0,0,0,a,a,a)});return s=>{t.visible=s>.61,t.scale.setScalar(.02+Ne.smoothstep(s,.61,1.07)),n.forEach((r,a)=>{const o=a*2.4,c=ue((s-.36-a%3*.06)*1.82,0,1);r.visible=c>0,r.position.set(3.54+c*(1.42+Math.sin(o)*1.14),.047+(1-c)*1.32+Math.sin(c*Math.PI)*(.24+a%4*.133),c*(Math.cos(o)*.88+.2)),r.scale.y=c===1?.016:.05})}}function rM(i){const t=new Mh(1,1),e=new Fi(1,1,{depthTexture:t,samples:2}),n=new xn(2,2),s=new lt,r={world:{value:e.texture},depthMap:{value:t},pixel:{value:new lt},focus:{value:0},damage:{value:0},clock:{value:0}},a=new Hn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
      uniform sampler2D world,depthMap;
      uniform vec2 pixel;
      uniform float focus,damage,clock;
      float depthAt(vec2 p){return 1.-texture2D(depthMap,p).r;}
      void main(){
        vec3 rgb=texture2D(world,coord).rgb;
        float z=depthAt(coord);
        vec2 x=vec2(pixel.x,0.),y=vec2(0.,pixel.y);
        float edge=max(abs(depthAt(coord+x)+depthAt(coord-x)-2.*z),abs(depthAt(coord+y)+depthAt(coord-y)-2.*z));
        float line=smoothstep(.11,.5,edge/max(z,.002)) * smoothstep(.0015,.006,z);
        float luma=dot(rgb,vec3(.2126,.7152,.0722));
        rgb=mix(vec3(luma),rgb,1.16);
        rgb=mix(rgb,vec3(.034,.011,.026),line*.66);
        vec2 uv=coord-.5;
        float radius=length(uv);
        float angle=atan(uv.y,uv.x);
        float dash=pow(max(0.,sin(angle*91.+sin(angle*37.)*4.)),20.);
        float speed=focus*smoothstep(.34,.67,radius)*dash*step(.35,fract(radius*2.-clock*2.+sin(angle*7.)));
        rgb+=vec3(.59,.49,.36)*speed;
        rgb=mix(rgb,vec3(.97,.042,.015),damage*smoothstep(.24,.7,radius));
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }`}),o=new Oe(n,a),c=new Rh(-1,1,1,-1,0,1);return o.frustumCulled=!1,(l,h,u,f,d)=>{i.getDrawingBufferSize(s),e.setSize(s.x,s.y);const p=Math.min(1.85,i.getPixelRatio()*1.14);r.pixel.value.set(p/s.x,p/s.y),r.focus.value=f,r.damage.value=d,r.clock.value=u,i.setRenderTarget(e),i.render(l,h),i.setRenderTarget(null),i.render(o,c)}}const aM={home:"罐头巷 7 号",street:"鱼塘镇老街",harbor:"月牙码头"},oM={fish:{title:"活着的证据",region:"street",text:"白天步行到摊前喵叫，跳起来接小鱼。也能直接抢一份。把吃的交给布奇。"},cup:{title:"杯底的死讯",region:"home",text:"跳上餐桌，推开压住回执的杯子，甩掉主人。"},quay:{title:"死者请走夜门",region:"street",text:"到老街北边的早市牌楼，进月牙码头。"},policy:{title:"九命互助社",region:"harbor",text:"夜班开放档案。引开值班鹅，踩鱼箱跳上高台，叼走原件。"},settle:{title:"生死由爪",region:"home",text:"把原件带回家，在餐桌上决定签字还是撕毁。"},free:{title:"九条命，八个坑",region:"street",text:"案子已结。继续逛街、陪布奇兜风，或者睡个好觉。"}},cM=i=>i>=18||i<6;class Hh{minutes=980;region="street";intro=!1;receipt=!1;witness=!1;crossed=!1;file=!1;ending=null;scratched=!1;get day(){return Math.floor(this.minutes/1440)+1}get hour(){return this.minutes/60%24}get night(){return cM(this.hour)}get darkness(){return ue((Math.abs(this.hour-12)-4.7)/2.5,0,1)}get part(){return this.night?3:this.hour<11?0:this.hour<16?1:2}get clock(){const t=Math.floor(this.minutes)%1440;return[Math.floor(t/60),t%60].map(e=>String(e).padStart(2,"0")).join(":")}get objective(){return this.ending?"free":this.file?"settle":!this.receipt&&(this.region==="home"||this.witness)?"cup":this.witness?this.region==="harbor"?"policy":"quay":"fish"}get hasClues(){return this.witness&&this.receipt}get goal(){return oM[this.objective]}tick(t){this.minutes+=t*2}sleepUntil(t){const e=Math.floor(this.minutes),s=(Math.floor(t*60)-e%1440+1440)%1440;this.minutes=e+(s||1440)}progress(t){return this[t]||t==="file"&&!this.hasClues?!1:(this[t]=!0,!0)}finish(t){return!this.file||this.ending?0:(this.ending=t,t==="stamp"?9:1)}checkpoint(){return JSON.stringify({...this,minutes:Math.floor(this.minutes)})}static restore(t,e){const n=new Hh;if(t)try{const s=JSON.parse(t);typeof s?.region=="string"&&Object.hasOwn(aM,s.region)&&(n.region=s.region),Number.isFinite(s?.minutes)&&s.minutes>=0&&s.minutes<1e9&&(n.minutes=s.minutes);for(const r of["intro","receipt","witness","crossed","scratched"])n[r]=s?.[r]===!0;n.file=n.hasClues&&s?.file===!0,n.file&&(s.ending==="stamp"||s.ending==="shred")&&(n.ending=s.ending)}catch{}return e!=="visit"&&e!=="dare"&&(n.receipt=!0),n}}const is=1e3,ss=592,_i="#38252b",kn="#fff8df",mi=({x:i,z:t})=>({x:i/Wn+544,y:t/Wn+166});let lM;function xi(i,t,e,n="",s=3){e&&(i.fillStyle=e,i.fill(t)),n&&(i.strokeStyle=n,i.lineWidth=s,i.stroke(t))}function be(i,t,e,n,s,r,a,o="",c=3){const l=new Path2D;l.roundRect(t,e,n,s,r),xi(i,l,a,o,c)}function Me(i,t,e,n,s,r="",a=3,o=n,c=0){const l=new Path2D;l.ellipse(t,e,n,o,c,0,Math.PI*2),xi(i,l,s,r,a)}function En(i,t,e,n){xi(i,new Path2D(t),"",e,n)}function hM(){const i=document.createElement("canvas");i.width=is,i.height=ss;const t=i.getContext("2d");t.fillStyle="#517863",t.fillRect(0,0,is,ss),En(t,"M5 24Q271 53 412 25T995 16M31 568Q531 558 962 572","#79995e",26),t.fillStyle="#f4c990",t.fillRect(30,44,940,502),t.fillStyle="#d99b697f";for(let e=54;e<540;e+=27){t.fillRect(31,e,664,1.5);for(let n=e%54?140:70;n<695;n+=140)t.fillRect(n,e,1.5,27)}t.fillStyle="#e7b47e",t.fillRect(402,394,288,147),t.fillStyle="#b1d6c6",t.fillRect(695,51,268,490),t.fillStyle="#f4f2d4";for(let e=713;e<963;e+=31)t.fillRect(e-1,51,2,490);for(let e=62;e<541;e+=31)t.fillRect(695,e-1,268,2);be(t,30,44,940,502,5,"","#593d32",13),t.fillStyle="#674032";for(const e of Qd){const{x:n,y:s}=mi(e),r=Math.max(13,e.w/Wn),a=Math.max(13,e.d/Wn);t.fillRect(n-r/2,s-a/2,r,a)}En(t,"M481 44H612M85 44H182M970 176V258M30 352V433","#a3efe0",10),En(t,"M501 546H582","#3c8076",13),t.setLineDash([6,3]),En(t,"M694 244V298","#ee7649",10),t.setLineDash([]),be(t,54,63,138,127,8,"#ad6d4d"),be(t,61,70,124,111,7,"#ffecc9"),be(t,72,78,95,32,12,"#fffdf3"),be(t,61,112,124,69,6,"#ed775a"),En(t,"M62 128H185M62 136H185","#ffcc89",4);for(const{x:e,y:n}of Dh.map(mi))Me(t,e,n,19,"#ac6142","#346244",2),Me(t,e,n,24,"#7da84b","#346244",2,10,.61),Me(t,e,n,26,"#85b94f","#346244",2,11,-.61),Me(t,e,n,10,"#bfd452","#346244",2);be(t,44,469,163,60,7,"#b37650","#884932",4),t.save(),t.translate(164,497),t.rotate(-.175),be(t,-30,-17,59,37,1,"#fff4d3"),t.restore();for(const[e,n]of[[94,481],[95,404]])be(t,e-24,n-19,48,38,3,"#e59548","#8c4a2c"),t.fillStyle="#8c4a2c",t.fillRect(e-24,n-1.5,48,3),t.fillStyle="#ffe4a0",t.fillRect(e-5,n-19,10,38);be(t,332,259,69,42,6,"#b47044","#96532c"),be(t,425,252,187,121,14,"#c96945"),be(t,433,260,171,105,10,"","#f7a557",4),be(t,418,257,170,57,14,"#287b77","#22544e",4),be(t,434,263,64,35,7,"#58b6a2"),be(t,504,263,67,35,7,"#58b6a2"),t.save(),t.translate(462,281),t.rotate(.314),be(t,-14,-13,27,27,1,"#ffc93e"),t.restore();for(const[e,n]of[[461,143],[539,102],[543,229]])be(t,e-17,n-17,34,34,9,"#efab50","#84462e",4),t.fillStyle="#84462e",t.fillRect(e-12,n+9,24,4);return be(t,496,125,96,81,11,"#e49a59","#945539",5),be(t,711,55,112,45,6,"#f9f1d7","#4e786e",4),Me(t,734,77,13,"#627878"),Me(t,765,77,11,"#627878"),be(t,746,177,121,62,13,"#e6a760","#996347",4),Me(t,786,206,28,"#fff0ce","",0,18),Me(t,777,206,10,"#e76740"),Me(t,795,202,11,"#f4aa21"),Me(t,790,213,8,"#8ba338"),be(t,715,395,70,62,8,"#fff7d8","#547271"),Me(t,749,425,23,"#425467"),Me(t,749,425,15,"#78a5ae"),be(t,883,436,66,75,16,"#c38b56","#95613f"),xi(t,new Path2D("M893 470Q923 423 940 471T893 489Z"),"#f7ddd0"),be(t,601,409,73,39,5,"#bd7653"),t.lineCap="round",En(t,"M627 418L624 437M643 418L646 437","#f7b139",13),i}function Hf(i,t,e,n=1){i.save(),i.translate(t.x,t.y),i.scale(n,n);const s=new Path2D(e?"M-21 0V-23L-8-16Q0-18 8-16L21-23V0Q22 18 0 18T-21 0Z":"M-21 0V-12L-16-15L-21-18V-23L-8-16Q0-18 8-16L21-23V0Q22 18 0 18T-21 0Z");xi(i,s,"",kn,10),xi(i,s,e?"#ff9327":"#302936",_i,4),e&&En(i,"M-9-14L-7-10M0-15V-8M9-14L7-10","#b94c24",3),Me(i,0,9,13,kn,"",0,7),En(i,"M-9-1V2M9-1V2",e?_i:"#cfea77",4.5),En(i,"M-1 7H1",_i,4),i.restore()}function uM(i,t,e){i.save(),i.translate(t.x,t.y),Me(i,0,0,25,e?"#d93630":"#384671",kn,4),Me(i,0,-3,18,"#f1ad76"),xi(i,new Path2D("M-19-3Q-19-25 0-23T19-4L9-10L0-4L-9-9Z"),"#382638");for(const n of[-8,8])Me(i,n,1,6,"",_i,3.5);En(i,"M-2 1H2",_i,3),e&&(Me(i,18,-19,13,"#d93630",kn,3),En(i,"M18-26V-19",kn,4),Me(i,18,-13,2.2,kn)),i.restore()}function fM(i,t,e,n,s){i.save(),i.translate(t.x,t.y),i.rotate(-e),i.scale(s,s);const r=i.createRadialGradient(0,0,22,0,0,92);r.addColorStop(0,"#62fff685"),r.addColorStop(1,"#c9fff900"),i.beginPath(),i.moveTo(0,0),i.arc(0,0,92,-2.16,-.98),i.fillStyle=r,i.fill(),n&&i.translate(0,-8);const a=new Path2D("M0-49L16-24L0-29L-16-24Z");xi(i,a,"",kn,9),xi(i,a,"#59fff2","#193944",4),i.restore()}const dM=[["卧室",75,274],["书房",75,337],["走廊",332,141],["客餐厅",470,221],["厨房",873,78],["洗衣房",750,373],["玄关",444,507],["小猫门",648,271]];function pM(i,t,e){i.textAlign="center",i.textBaseline="middle",i.font='800 21px "PingFang SC",system-ui,sans-serif',i.strokeStyle="#fff4d9d9",i.lineWidth=5,i.fillStyle="#664432";const n=t.map(([,r])=>({...r,w:26,h:27}));n.push({...e,w:15,h:15});const s=(r,a,o,c)=>n.some(l=>Math.abs(r-l.x)<o+l.w+3&&Math.abs(a-l.y)<c+l.h+3);for(const[r,a,o]of dM){const c=r.length*11;s(a,o,c,12)||(i.strokeText(r,a,o),i.fillText(r,a,o),n.push({x:a,y:o,w:c,h:12}))}i.font='700 17px "PingFang SC",system-ui,sans-serif';for(const[r,a]of t){const o=Math.ceil(i.measureText(r).width/2)+9,c=o+32;for(const[l,h]of[[0,45],[c,0],[-c,0],[0,-45],[c,45],[-c,45],[c,-45],[-c,-45]]){const u=a.x+l,f=a.y+h;if(!(u<o+10||u>is-o-10||f<20||f>ss-20||s(u,f,o,13))){be(i,u-o,f-13,o*2,26,12,"#39282aed"),i.fillStyle=kn,i.fillText(r,u,f),n.push({x:u,y:f,w:o,h:13});break}}}}function mM(i,t,e,n,s,r){i.width!==is&&(i.width=is),i.height!==ss&&(i.height=ss);const a=i.getContext("2d"),o=mi(t.cat),c=mi(t.rover),l=mi(t.owner),h=mi(t.cup),u=mi(t.buddy),f=mi(kr),d=t.stars>0,p=d||r?null:t.goal;a.save(),a.clearRect(0,0,is,ss),a.beginPath(),a.roundRect(0,0,is,ss,32),a.clip(),a.drawImage(lM??=hM(),0,0),a.lineJoin="round",a.lineCap="round";const _=n?.82:1;p==="door"&&Me(a,f.x,f.y,Oh/Wn,"#ffdd4166","#ffe116",7);const g=p==="buddy"?u:p==="rover"?c:null;if(g&&Me(a,g.x,g.y,33,"#ffda3c","#563d18",3),r||Hf(a,u,!1,_),r?.target){const M=mi(r.target);Me(a,M.x,M.y,22,t.stars?"#89f1bf":"#ffdd2c",_i,5)}uM(a,l,d),p==="cup"||p==="settle"?(a.save(),a.translate(h.x,h.y),a.rotate(Math.PI/4),be(a,-18,-18,36,36,5,"#ffdf39",kn,10),be(a,-18,-18,36,36,5,"",_i,4),a.restore(),En(a,`M${h.x} ${h.y-10}v11`,_i,6),Me(a,h.x,h.y+9,3.4,_i)):Me(a,h.x,h.y,11,"#1a9690",kn,4);const m=t.riding?32:22;if(Me(a,c.x,c.y,m,"#384951",kn,4),Me(a,c.x,c.y,m-6,t.riding?"#59fff2":"#f8eee1"),Me(a,c.x+6,c.y-6,5,"#29998c"),fM(a,o,e,t.riding,_),Hf(a,o,!0,_),n&&!r){const M=[[t.riding?"七斤 · 扫地机":"七斤",o],[`${t.owner.profile.name} · ${t.owner.activity}`,l],[`${t.buddy.profile.name} · ${t.buddy.activity}`,u]];t.riding||M.push(["扫地机",c]),p==="door"&&M.push(["接车点",f]),p==="settle"&&M.push(["签收保单",h]),t.story.cupActive&&M.push(["推杯子",h]);const x=(t.riding?45:37)*_;pM(a,M,{x:o.x-Math.sin(e)*x,y:o.y-Math.cos(e)*x})}a.restore()}const Gf={murmur:"cat-murmur",reply:"cat-reply"};let We,Zs,ls=!1,gM=.68,Ql=0,Nr=0,pn;const th=new Map,Io=new Set;function Gh(i){if(!(ls||!window.AudioContext)){if(!We){const t=We=new AudioContext;Zs=t.createGain(),Zs.gain.value=gM,Zs.connect(t.destination)}if(i&&!th.size){const t=We;for(const e of Object.keys(Gf)){const n=`./sfx/${Gf[e]}.wav`;th.set(e,fetch(n).then(async s=>{if(!s.ok)throw new Error(`HTTP ${s.status}`);return t.decodeAudioData(await s.arrayBuffer())}).catch(s=>(console.warn(`无法加载音效 ${n}`,s),null)))}}We.state==="suspended"&&We.resume()}}function Wh(i,t,e){Zs&&(Io.add(i),i.onended=()=>{Io.delete(i),i.disconnect(),t.disconnect()},i.connect(t).connect(Zs),i.start(e))}function ca(){Ql++,pn=void 0;for(const i of Io)i.stop();Io.clear(),Nr=0}function _M(i,t=!0){ls=i,ls?ca():Gh(t)}function Xs(i,t,e,n=0){if(ls||!We)return;const s=We.createOscillator(),r=We.createGain(),a=We.currentTime+n;s.frequency.setValueAtTime(i,a),s.frequency.exponentialRampToValueAtTime(t,a+e),r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(.053,a+.035),r.gain.exponentialRampToValueAtTime(1e-4,a+e),Wh(s,r,a),s.stop(a+e)}const vM={call:{name:"murmur",rate:1},buddy:{name:"murmur",rate:.87},reply:{name:"reply",rate:.94},ride:{name:"reply",rate:1},panic:{name:"reply",rate:.9}};async function Xh(i){if(ls||!We||We.currentTime<Nr)return;const t=Ql,e=We,{name:n,rate:s}=vM[i];Nr=1/0;const r=await th.get(n);if(Ql!==t||ls)return;if(!r){Nr=0;return}const a=e.createBufferSource(),o=e.createGain();a.buffer=r,a.playbackRate.value=s,Nr=e.currentTime+r.duration/s+.12,Wh(a,o,e.currentTime)}function xM(i){if(!We||ls||!Zs)return;const t=We.currentTime;if(i<.4){pn&&(pn.gain.gain.setTargetAtTime(0,t,.045),pn.tone.stop(t+.23),pn=void 0);return}pn||(pn={tone:We.createOscillator(),gain:We.createGain()},pn.tone.setPeriodicWave(We.createPeriodicWave(new Float32Array(5),new Float32Array([0,1,.49,.2,.065]))),pn.gain.gain.value=0,Wh(pn.tone,pn.gain,t)),pn.tone.frequency.setTargetAtTime(49+i*3.15,t,.095),pn.gain.gain.setTargetAtTime(.016+i*.0014,t,.06)}class yM{time=0;progress=0;reach=0;secondPush=!1;fall=0;holding=!1;get committed(){return this.progress>=1}get running(){return this.fall>=1.14}get warning(){return this.progress>=.67}get cue(){return this.committed?"":this.warning?"「你再动一下试试。」":this.progress>.15?"「七斤。」":"「别碰。」"}press(){this.committed||(this.warning&&(this.secondPush=!0),this.holding=!0)}release(){this.holding=!1}step(t){if(this.time+=t,this.committed)this.fall+=t;else if(this.holding){const n=this.secondPush?1:.67;this.progress=Math.min(n,this.progress+t*(this.secondPush?.71:.59)),this.warning&&!this.secondPush&&(this.holding=!1),this.committed&&(this.holding=!1)}const e=this.holding||this.committed&&this.fall<.12;this.reach=ue(this.reach+t*(e?5.3:-3.8),0,1)}get mug(){const t=Math.max(0,this.fall-.23);return{x:ta.w/2-.96*(1-this.progress)+Math.min(1.16,t*1.8),y:Math.max(.32,Pn-6.5*t*t)+.13*Math.max(0,1-Math.abs(t-.55)*9),tilt:this.committed?-Math.min(1.57,.09+this.fall*1.94):-.018*this.reach}}get frame(){if(this.running)return;const t=this.mug.x;if(this.committed)return{progress:ue(this.fall/.95,0,1),shot:{eye:[5.28,2.38,2.11],to:[6.51,1.03,2.77],look:[t,this.mug.y+.32,0],length:1,who:"",text:""}};const e=this.progress;return{progress:Math.min(1,this.time*.075+e*.82),shot:{eye:[3.22+e,3.01,4.53],to:[3.15+e,2.7,3.31],look:[t-.32,2.25,-.18],length:1,who:"",text:""}}}}const op=[{id:"shed1",x:-12,z:-10,w:9,d:7,h:6.2},{id:"shed2",x:13,z:-11,w:8,d:6,h:5.7},{id:"stage",x:0,z:-9,w:8,d:5,h:3.1},{id:"crate1",x:0,z:-4.7,w:3.9,d:3.5,h:1.54},{id:"crate2",x:5.62,z:-9,w:3.15,d:3.1,h:1.5},{id:"crate3",x:-12,z:5.25,w:4,d:3.8,h:1.35},{id:"crate4",x:6.6,z:3.35,w:3.4,d:3.2,h:1.35},{id:"boat",x:13,z:9,w:9,d:4.2,h:3},{id:"tank1",x:-6.2,z:1,w:2.9,d:2.9,h:2.3},{id:"tank2",x:14,z:-2,w:3.6,d:3.6,h:2.4}];op.find(i=>i.id==="crate1");op.find(i=>i.id==="crate2");const MM={x:0,z:-22.2},qs=[...Wo,...Pi],SM=Wo.filter(i=>i.h>1.6),bM=Fh(qs,{x:0,z:0,w:2*Ws.x,d:2*Ws.z}),ui=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),fi=(i,t)=>Math.max(0,i-t),wM=(i,t)=>Wo.find(e=>e.id.startsWith("crate")&&e.h<=t&&rs(i,e)),$a=[[-3,-3],[-12,-2],[-22,-1],[-28,5],[-28,15],[-23,22],[-11,21],[-1,19],[3,10],[7,5],[17,4],[26,1],[27.5,-9],[26.6,-18],[14,-21],[1,-19],[0,-8],[0,2]].map(([i,t])=>({x:i,z:t})),EM=[[-2,1],[-3,-1],[-4,-3],[5,-4],[7,-3],[9,-3],[13,5],[15,5],[-15,6],[-17,6],[-19,6],[-4,14],[-4,16],[7,19],[10,19],[4,-18],[2,-18]].map(([i,t])=>({x:i,z:t})),jc=[[{x:-11,z:-9},{x:-19,z:-9},{x:-12,z:0}],[{x:22,z:-10},{x:18,z:-19},{x:7,z:-20}],[{x:-16,z:15},{x:-26,z:19},{x:-8,z:21}],[{x:17,z:13},{x:17,z:4},{x:26,z:5}]],TM=i=>({x:i.x,z:i.z+(i.z<0?2.3:-2.3)});function Os(i,t,e=0){for(const n of qs)n.id.startsWith("crate")&&e>=n.h||Oi(i,[n],t);i.x=ue(i.x,t-Ws.x,Ws.x-t),i.z=ue(i.z,t-Ws.z,Ws.z-t)}class AM{cat={x:-.94,y:0,z:5.25,angle:1.04};bike={x:1.2,z:5.12,angle:-2.63};geese=jc.map(t=>({...t[0],angle:0,stop:1,moving:!1,angry:!1,stun:0,warning:0,charge:0,wait:0,repath:0,waypoint:t[0]}));signs=EM.map(t=>({...t,angle:0,down:0}));events=[];taken=new Set;stats={bank:0,best:0};night=!1;spareLife=!1;savedThisRun=!1;riding=!1;moving=!1;started=!1;sprinting=!1;speed=0;steer=0;drift=0;pivot=0;boost=!1;energy=1;tired=!1;vy=0;landing=0;meow=0;swat=0;slide=0;cooldown=0;heat=0;calm=0;hits=0;invincible=0;busted=0;impact=0;time=0;race=-1;lap=0;grace=0;heading=0;turnSign=1;vx=0;vz=0;jumpBuffer=0;giftCooldown=0;treat=0;treatVendor=-1;treatTarget={x:0,z:0};gifted=!1;get canBeg(){return this.vendor>=0&&!this.riding&&!this.cargo&&!this.heat&&!this.night&&this.race<0&&!this.giftCooldown}get flyingTime(){return 1-this.treat/2.25}lastSeen={x:0,z:0};honk=0;get ground(){return wM(this.cat,this.cat.y)?.h??0}get stars(){return this.heat?Math.max(1,Math.ceil(this.heat*(1-this.calm/3.4))):0}get cargo(){return this.taken.size}get payout(){return this.cargo*[0,3,5,8][this.cargo]}get tuned(){return this.stats.bank>=10}get canTravel(){return!this.treat&&!this.heat&&!this.cargo&&this.race<0&&!this.busted}returnToStreet(t=!1){this.riding&&this.dismount(),Object.assign(this.cat,{x:t?0:qc.x,z:t?-19:qc.z+1.4,y:0,angle:0}),this.started=!0,this.moving=!1,this.sprinting=!1,this.vx=this.vz=this.vy=this.slide=this.jumpBuffer=0}dismount(){this.race>=0&&this.toggleRace(),this.riding=!1,this.vy=4.6,this.cat.y=.65,this.steer=this.drift=this.pivot=0,this.vx=Math.sin(this.heading)*this.speed*.55,this.vz=Math.cos(this.heading)*this.speed*.55,this.speed=0,this.boost=!1}turnAround(){!this.riding||this.pivot||this.busted||(this.pivot=.42,this.turnSign=this.steer>0?-1:1,this.speed=0)}get vendor(){return Pi.findIndex((t,e)=>!this.taken.has(e)&&rs(this.cat,t,1.72))}get action(){if(this.busted||this.treat)return null;if(this.race<0){if(this.vendor>=0)return"snatch";if(Lt(this.cat,Yc)<2.75&&!this.heat&&(this.cargo||!this.riding))return this.cargo?"deliver":"greet";if(Lt(this.cat,MM)<2.8&&!this.heat&&!this.cargo)return"harbor";if(Lt(this.cat,qc)<2.4&&!this.heat&&!this.cargo)return"home"}return this.riding?"dismount":Lt(this.cat,this.bike)<2.65&&De(this.cat,this.bike,qs,0)?"mount":null}get destination(){if(this.race>=0)return $a[this.race];if(this.heat)return null;if(this.cargo)return Yc;const t=this.cat;return Pi.map(TM).reduce((e,n)=>Lt(t,e)<=Lt(t,n)?e:n)}get district(){return this.cat.z<-16?"罐头巷":this.cat.x<-12?"码头西街":this.cat.z>9?"晒谷场":this.cat.x>13?"东市口":"鱼塘镇 · 老街"}pop(t,e,n=this.cat){this.events.push({text:t,style:e,at:{x:n.x,z:n.z}})}raiseAlarm(){this.alarm(2)}rideOnly(){if(this.riding){this.dismount();return}this.action==="mount"&&this.act()}act(){const t=this.action;if(!t)return null;if(this.started=!0,t==="mount")this.riding=!0,this.speed=this.vx=this.vz=this.vy=this.slide=0,this.sprinting=!1,this.heading=this.bike.angle,Object.assign(this.cat,this.bike,{y:0}),this.pop(this.tuned?"七号特快 · 改装版":"借用成功 · 没问车主","mint");else if(t==="dismount")this.dismount();else if(t==="snatch"){const e=this.vendor;this.gifted=!1,this.taken.add(e),this.swat=.33,this.pop(this.night&&e!==1?"自助夜市：付款失败，已自动报警。":["老板：试吃不包括整条！","鸭子已经熟了，案子也是！","老板：这虾还没称呢！"][e],"danger"),this.alarm([0,2,3,5][this.cargo]),this.riding&&Math.abs(this.speed)<3.5&&Math.cos(this.bike.angle-ui(this.cat,Pi[e]))>.42&&this.turnAround()}else if(t==="deliver"){const e=this.payout,n=!this.tuned&&this.stats.bank+e>=10;this.stats.bank+=e,this.taken.clear(),this.hits=0,this.energy=1,this.pop(`${this.gifted?"靠脸吃饭":"布奇分赃"}  +${e} 鱼干${n?"  ·  引擎升级！":""}`,"gold"),this.gifted=!1}else t==="greet"&&this.pop(this.tuned?"布奇：全村就你骑车不戴头盔。":"布奇：攒够 10 条鱼干，我帮你改车。","mint");return t}alarm(t){this.grace=this.heat?.45:1.55,this.calm=0,this.heat=Math.max(this.heat,t),this.lastSeen={x:this.cat.x,z:this.cat.z},[...this.geese].sort((n,s)=>Lt(n,this.cat)-Lt(s,this.cat)).slice(0,Math.min(4,this.heat)).forEach(n=>{n.angry=!0,n.repath=0})}call(){return this.busted||this.meow?!1:(this.meow=.64,this.canBeg&&!this.treat?(this.treatVendor=this.vendor,this.treat=2.25,this.giftCooldown=3.25,this.treatTarget={x:this.cat.x,z:this.cat.z},this.cat.angle=ui(this.cat,Pi[this.vendor]),this.vx=this.vz=0,this.pop("老板：卖萌不抵钱。接住就归你！","mint")):this.heat?(this.honk=.8,this.calm=0,this.pop("全村都听到了！","danger")):Lt(this.cat,Yc)<4?this.pop("布奇：暗号对了，鱼呢？","mint"):!this.giftCooldown&&!this.riding&&this.geese.some(t=>Lt(t,this.cat)<4)&&(this.pop("巡逻鹅：叫得再甜也没用。","gold"),this.giftCooldown=4),!0)}jump(){!this.riding&&!this.busted&&(this.jumpBuffer=.16)}swipe(){if(this.treat)return;if(this.riding){this.turnAround();return}if(this.cooldown||this.busted||this.race>=0)return;this.cooldown=1.05,this.slide=.24,this.swat=.34,this.started=!0;const t=this.geese.find(e=>Lt(e,this.cat)<3&&!e.stun&&De(e,this.cat,qs,.02));t&&(this.cat.angle=ui(this.cat,t))}toggleRace(){if(!(this.busted||this.treat)){if(this.race>=0){this.race=-1,this.pop("退出计时 · 驾照依旧没有","gold");return}if(!this.riding||this.heat||this.cargo){this.pop(this.heat||this.cargo?"先把这单了结！":"先骑上红色小摩托","gold");return}this.race=0,this.lap=0,this.energy=1,this.tired=!1,this.pop("老街飞车  ·  穿过黄色光圈","gold")}}drive(t,e,n,s){const r=this.bike;if(this.pivot){r.angle+=this.turnSign*Math.PI*Math.min(this.pivot,t)/.42,this.pivot=fi(this.pivot,t),this.heading=r.angle,this.cat.angle=r.angle,this.steer=-this.turnSign,this.drift=1,this.moving=!1;return}this.steer+=(e-this.steer)*Math.min(1,12*t),this.drift+=((s&&Math.abs(this.speed)>4?1:0)-this.drift)*Math.min(1,t*9);const a=n>0?n*(this.boost?19:this.tuned?14:12.5):n*5.8,o=s?16:n?a*this.speed<0?30:this.boost?24:15:6;this.speed+=ue((s?0:a)-this.speed,-t*o,t*o);const c=n<0||this.speed<-.15?-1:1;r.angle-=this.steer*c*t*(2.55+1.15*this.drift-Math.abs(this.speed)*.045);const l=r.angle-this.heading;this.heading+=Math.atan2(Math.sin(l),Math.cos(l))*Math.min(1,t*(12-9.6*this.drift));const h=r.x,u=r.z;r.x+=Math.sin(this.heading)*this.speed*t,r.z+=Math.cos(this.heading)*this.speed*t,Os(r,.85),Math.hypot(r.x-h,r.z-u)<Math.abs(this.speed)*t*.51&&(Math.abs(this.speed)>5.2&&(this.impact=.32,this.pop("咣！","gold")),this.speed*=.1),Object.assign(this.cat,r),this.moving=Math.abs(this.speed)>.15,this.started||=this.moving||Math.abs(e)>.1}walk(t,e,n){const s=this.cat,r=Math.hypot(e,n),a=(this.sprinting?9.85:5.86)/Math.max(1,r);this.jumpBuffer&&s.y===this.ground&&!this.vy&&(this.vy=9.15,this.jumpBuffer=0),this.jumpBuffer=fi(this.jumpBuffer,t),r>.06&&!this.slide&&(s.angle=Math.atan2(e,n));const o=Math.min(1,(this.vy?6:19)*t);this.slide?(this.vx=Math.sin(s.angle)*14,this.vz=Math.cos(s.angle)*14):(this.vx+=(e*a-this.vx)*o,this.vz+=(n*a-this.vz)*o),s.x+=this.vx*t,s.z+=this.vz*t,Os(s,.44,s.y),this.moving=Math.hypot(this.vx,this.vz)>.34,this.started||=this.moving||!!this.vy;const c=this.ground;if(this.vy-=21*t,s.y+=this.vy*t,s.y<=c&&(this.vy<-4&&(this.landing=.19),this.vy=0,s.y=c),Lt(this.bike,s)<1.04&&s.y<.67){const l=ui(this.bike,s);s.x=this.bike.x+Math.sin(l)*1.04,s.z=this.bike.z+Math.cos(l)*1.04,Os(s,.44,s.y)}}loseHeat(){this.heat=this.calm=this.hits=0,this.savedThisRun=!1;for(const t of this.geese)t.angry=!1,t.warning=t.charge=t.repath=0,t.wait=1.1}patrol(t){const e=this.cat;let n=!1;for(const[s,r]of this.geese.entries()){if(r.moving=!1,r.stun=fi(r.stun,t),r.wait=fi(r.wait,t),r.stun)continue;const a=Lt(r,e);if(a<(this.riding?1.55:1.37)&&(this.slide||this.riding&&Math.abs(this.speed)>7)&&this.race<0){r.stun=2.45,r.charge=r.warning=0,r.repath=0;const l=ui(e,r);r.x+=Math.sin(l)*1.75,r.z+=Math.cos(l)*1.75,Os(r,.41),r.angry||this.alarm(Math.min(5,this.heat+1)),this.pop("鹅！","gold",r);continue}if(r.angry&&(this.honk||a<(this.riding?14.5:this.night?7.5:10.7)&&De(r,e,SM,.08))&&(n=!0,this.lastSeen={x:e.x,z:e.z}),r.wait)continue;if(r.angry&&this.grace){r.angle=ui(r,e);continue}if(r.warning){r.warning=fi(r.warning,t),r.warning||(r.charge=.38);continue}if(r.charge){if(r.charge=fi(r.charge,t),r.moving=!0,r.x+=Math.sin(r.angle)*t*13,r.z+=Math.cos(r.angle)*t*13,Os(r,.4),r.charge||(r.wait=.77,r.repath=0),a<(this.riding?1.64:1.14)&&e.y<1.07&&!this.invincible&&De(r,e,qs,0)){if(this.invincible=1.55,this.hits++,this.impact=.34,this.speed*=.43,this.hits>=3&&this.spareLife&&!this.savedThisRun){this.savedThisRun=!0,this.hits=2,this.invincible=2.5,this.energy=1,this.tired=!1,r.stun=2.3,r.charge=0,this.pop("第九命抵扣成功。快跑！","mint");continue}if(this.hits>=3){this.pop("鹅口落网 · 赃物全数退还","danger"),this.busted=1.9,this.speed=0,this.boost=!1,this.taken.clear(),this.loseHeat();return}this.pop(`被啄了！还剩 ${3-this.hits} 次机会`,"danger")}continue}if(r.angry&&a<3.8&&De(r,e,qs,.1)){r.angle=ui(r,e),r.warning=.4;continue}const o=r.angry?this.lastSeen:jc[s][r.stop];if(Lt(r,o)<.56){r.angry?r.angle+=t*2.6:(r.stop=(r.stop+1)%jc[s].length,r.wait=1.6);continue}r.repath-=t,r.repath<=0&&(r.waypoint=bM(r,o),r.repath=.19);const c=Math.min(Lt(r,r.waypoint),t*(r.angry?(this.riding?7.15:5.2)+this.heat*.34:1.39));r.angle=ui(r,r.waypoint),r.x+=Math.sin(r.angle)*c,r.z+=Math.cos(r.angle)*c,Os(r,.4),r.moving=c>0}this.heat&&(this.calm=n||this.grace?0:this.calm+t,this.calm>=3.4&&(this.loseHeat(),this.pop(this.cargo?"脱身！去绿圈找布奇分赃":"全村撤警 · 鹅已下班","mint")))}step(t,e,n,s=!1,r=!1){this.time+=t;for(const o of["cooldown","slide","swat","grace","invincible","busted","meow","impact","landing","giftCooldown","honk"])this[o]=fi(this[o],t);if(this.busted)return;const a=s&&!this.tired&&(this.riding?n<-.05:Math.hypot(e,n)>.08);this.boost=a&&this.riding,this.sprinting=a&&!this.riding,this.energy=ue(this.energy+(a?-.26:.175)*t,0,1),this.energy||(this.tired=!0),this.energy>.31&&(this.tired=!1),this.riding?this.drive(t,e,-n,r):this.walk(t,e,n),this.treat&&(this.treat=fi(this.treat,t),this.treat<=.97&&this.cat.y>.76&&Lt(this.cat,this.treatTarget)<1.4?(this.taken.add(this.treatVendor),this.gifted=!0,this.treat=0,this.swat=.29,this.pop("接住了！本次收入属于劳务报酬。","mint")):this.treat||(this.giftCooldown=0,this.pop("没接住。再喵一声，老板心软。","gold")));for(const o of this.signs)o.down=fi(o.down,t),!o.down&&Lt(this.cat,o)<(this.riding?1.19:.81)&&this.cat.y<.55&&(o.angle=ui(this.cat,o),o.down=6,(this.riding||this.slide)&&this.pop("哐！","gold",o));if(this.race>=0&&(this.lap+=t,Lt(this.cat,$a[this.race])<2.62))if(++this.race===$a.length){const o=!this.stats.best||this.lap<this.stats.best;o&&(this.stats.best=this.lap),this.stats.bank+=5,this.race=-1,this.pop(`${o?"刷新纪录":"完赛"} ${this.lap.toFixed(1)} 秒  +5 鱼干`,"gold")}else this.energy=Math.min(1,this.energy+.24),this.pop(`${this.race} / ${$a.length}`,"mint");this.patrol(t)}}function Ze(i,t=[]){return{lines:i,options:t}}const Qe={phone:i=>Ze([["主人",i.memory.caught?"别舔了，你爪子上还有咖啡。":"出来吧。杯子又没说是你。","groom"],["主人","喂？周五上午九点。对，公的，八个月。","ear"],["主人","七斤，过三天带你出去玩，坐车去。","startle"],["七斤","坐车！","tilt"]]),bag:()=>Ze([["七斤","这个味道……上回坐车也有。","back"],["主人","先把包晾一晾，周五还得用。"]]),food:()=>Ze([["主人","今晚正常吃。周四晚上就不能放粮了？","startle"],["七斤","他刚刚是不是说了两遍「吃」？","tilt"]]),window:i=>Ze([["布奇","出来吗？花卷说，明早鱼摊卸货。"],["七斤","星期五我也要出去。坐车。","tilt"],["布奇","你连去哪儿都不知道？"]],[{text:"先带我去鱼摊。鱼头归你。",reply:["布奇","记住了啊。明早我帮你盯着老板。"],effect:()=>{i.memory.invited=!0,i.trust.butch++}},{text:"我在家吃鱼都不用自己挑刺。",reply:["布奇","那你来。给我看看你怎么挑的。"],effect:()=>{i.memory.boasted=!0}}]),escape:i=>Ze([["鱼塘镇",i.exit==="window"?"星期三 · 一扇没扣严的窗。":"星期三 · 一扇开了三次才肯出去的门。"],["布奇","别在路中间发呆。你那铃铛半条街都听得见。"]]),market:i=>Ze([["七斤","哪条是去过刺的？","tilt"],["布奇","你问它。"],["布奇",i.memory.invited?"我给你望风。老板要回头了你就撒手。":"看他眼睛。回头你就松爪，装作在洗脸。"],["布奇","或者喵一声，接他扔的边角料。反正我没试过。"]]),divide:i=>Ze([["布奇",i.memory.invited?"你说过鱼头归我。":"这条归你。我等下一筐。"],["七斤",i.fish==="large"?"我刚才是叼它，还是它在遛我？":"就这么大点儿，分了你能吃饱？"]],[{text:"把鱼头拨给布奇",reply:["布奇","我知道你家有空调了。下次别一边吃一边说。"],effect:()=>i.divide(!0)},{text:"自己吃，空盘子留给他",reply:["布奇","你们家连盘子也算一道菜？"],effect:()=>i.divide(!1)}]),hua:i=>Ze([["花卷","嘘。车底还有两只，别把它们吓出来。","crouch"],["七斤","我可以表演一个……"],["花卷","行。表演一下怎么把小猫叫回来。"]],[{text:"蹲下来，先慢慢眨眼",reply:["花卷","对。轻一点，别学布奇。","blink"],effect:()=>{i.trust.hua++,i.learn("charm")}},{text:"我可是村里跑得最快的猫",reply:["花卷","有多快？能比货车快吗？"],effect:()=>{i.memory.boasted=!0}}]),thanks:i=>Ze([["花卷","两只，齐了。明天还得教它们过马路。"],["布奇",i.memory.shared?"今晚挤挤吧，我知道有个不漏雨的地方。":"你不是不爱分东西吗？那块干纸板得分。"],["鱼塘镇","星期四 · 雨停了。"],["七斤","花卷，看好了。这种墙我天天走。","glance"]]),reveal:i=>Ze([["七斤","明天别等我。主人要带我出去玩。","tilt"],["布奇","坐车。"],["花卷","八个月？最近是不是把带门的那个包拿出来了？"],["七斤","嗯。还不让吃夜宵。"],["花卷","……"],["布奇","……"],["七斤","笑什么？","ear"],["花卷","你要被噶了。"],["七斤","……哪儿？","crouch"],["布奇","你刚低头看的那儿。"],["布奇","那你不回家不就完了。"],["七斤","我家有空调。"],["花卷","王医生午休在门诊。去求求他。"],["七斤","我为了不去医院，现在得自己去医院？","tilt"],["花卷",i.trust.hua>=3?"侧门的锁坏了。上次送我去的时候，我自己开的。":"从正门走，先看看狗睡没睡。"]]),poster:()=>Ze([["布奇","五百？"],["七斤","他们贴的什么照片啊……","groom"],["布奇","还认识回家的路吗？我送你。"]]),doctor:i=>Ze([["王医生","你是从哪儿进来的？"],["鱼塘镇","王医生　·　从业十二年"],["王医生",i.entrance==="side"?"又是那只三花教的吧。":"别蹭了。裤子刚洗过。"]]),deal:()=>Ze([["王医生","你的预约是明天。你今天自己来的？"],["七斤","喵。","blink"],["王医生","……明天当着你主人的面，可别这么熟。"]]),friday:()=>Ze([["鱼塘镇","星期五 · 上午九点"],["主人","这两天到处找它，今早自己钻进猫包了。"],["王医生","交给我。"],["鱼塘镇","门关上了。"],["王医生","等下出去，装得虚弱一点。"],["七斤","喵。","blink"],["主人","怎么样？"],["王医生","很成功。"]]),end:()=>Ze([["鱼塘镇","几天后。"],["布奇","听说你被噶了？"],["七斤","嗯。"],["布奇","疼吗？"],["七斤","耳朵有点疼。","ear"]])};class Wf{elapsed=0;x=50;y=82;aimX=50;aimY=82;fish=[{x:27,y:40,id:"small"},{x:71,y:28,id:"large"}];held=-1;noise=0;result=null;note="把爪子移到鱼身，按住再慢慢向下拖。";lastSlip=0;help;constructor(t){this.help=t}get period(){return this.help?8:5.8}get glance(){return this.elapsed%this.period>this.period-1.86}get watching(){return this.elapsed%this.period>this.period-1.12}get nearest(){return this.fish.findIndex(t=>Math.hypot(this.x-t.x,this.y-t.y)<11)}grab(){this.result||this.lastSlip||(this.held=this.nearest,this.note=this.held<0?"勾空了，往鱼肚子上挪一点。":"往下拖。眼睛睁开前松爪，鱼不会复位。")}release(){this.held>=0&&(this.note="装作路过。等老板转头，再勾回那条鱼。"),this.held=-1}step(t,e=0,n=0){if(this.result)return;this.elapsed+=t,this.lastSlip=Math.max(0,this.lastSlip-t);const s=this.fish[this.held],r=s?s.id==="large"?9:14:42;this.aimX=ue(this.aimX+e*t*r,6,94),this.aimY=ue(this.aimY+n*t*r,12,91);const a=this.aimX-this.x,o=this.aimY-this.y,c=Math.hypot(a,o),l=Math.min(1,t*r/Math.max(.001,c));if(this.x+=a*l,this.y+=o*l,!s){this.noise=Math.max(0,this.noise-t*9);return}if(c>35){this.release(),this.lastSlip=.47,this.noise+=17,this.note="太急了！鱼滑回去了。",s.y=Math.max(23,s.y-6);return}s.x=ue(s.x+a*l,11,89),s.y=ue(s.y+o*l,17,85),Math.hypot(s.x-50,s.y-57)<16&&(this.noise+=t*69,this.note="当啷！从铁盆两边绕。"),this.watching&&(this.noise+=t*104),this.noise>=100?this.result="caught":s.y>=79&&(this.result=s.id)}}const cp=["blink","knead","tilt","meow"],RM={blink:"慢眨眼",knead:"踩奶",tilt:"歪头",meow:"轻轻喵"},Xf=[{hint:"医生隔着镜片看着你。眼神放松一点。",want:"blink",line:"你胆子倒挺大。"},{hint:"他把头偏向左边，像是在问你是谁。",want:"tilt",line:"还学我？"},{hint:"医生把一块软毛巾铺在腿上。",want:"knead",line:"轻点儿，这是我新裤子。"},{hint:"「叫什么名字啊？」他凑近了听。",want:"meow",line:"七斤？你不是明天才来吗？"},{hint:"他把手伸到你面前，等你卸下戒备。",want:"blink",line:"你自己提前来挂号的？"},{hint:"他又低头看预约单。叫住他。",want:"meow",line:"……别叫了，我这就去拿道具。"}];class Jc{elapsed=0;score=0;round=0;pause=0;line="";cue=null;last=null;bonus;constructor(t){this.bonus=t}get mood(){return Xf[this.round%Xf.length]}get phase(){return .5-.5*Math.cos(this.elapsed*2.2)}get zone(){return .175+this.bonus*.026}get ready(){return Math.abs(this.phase-.5)<this.zone}play(t){return this.pause>0||this.score===100?!1:(this.pause=1.38,this.cue=t==="meow"?"ear":t,t===this.last&&t!==this.mood.want?(this.line="「这招你刚才用过了。」",!1):(this.last=t,t!==this.mood.want?(this.line="他没反应。看看他的动作，再试一次。",!1):this.ready?(this.line=`「${this.mood.line}」`,this.score=Math.min(100,this.score+17),this.round++,!0):(this.line="他又低头了。等亮点进黄区再来。",!1)))}step(t){this.pause?(this.pause=Math.max(0,this.pause-t),this.pause||(this.cue=null)):this.elapsed+=t}}class qf{tolerance;constructor(t=0){this.tolerance=.126+t*.018}time=0;catches=0;cooldown=0;note="爪尖进入黄色缺口时再按一下。";get target(){return[.31,.72,.42][this.catches]??.5}get dot(){return .5-.5*Math.cos(this.time*(1.76+.2*this.catches))}step(t){this.time+=t,this.cooldown=Math.max(0,this.cooldown-t)}tap(){return this.cooldown||this.catches>=3?!1:(this.cooldown=.28,Math.abs(this.dot-this.target)>this.tolerance?(this.note="爪子打滑了。别急，前面拨开的还算。",!1):(this.catches++,this.note=["","第一格开了。","差最后一下。","咔哒。"][this.catches],!0))}}class Yf{elapsed=0;offset=0;velocity=0;falls=0;recover=0;done=!1;get progress(){return Math.min(1,this.elapsed/12)}step(t,e){if(this.done)return;if(this.recover){this.recover=Math.max(0,this.recover-t);return}this.elapsed+=t;const n=(this.elapsed<3?1:Math.sin(this.elapsed*1.75))*1.45;this.velocity+=(n+this.offset*.52+e*3.9-this.velocity*2.55)*t,this.offset+=this.velocity*t,Math.abs(this.offset)>1?(this.falls++,this.offset=this.velocity=0,this.recover=1.7,this.elapsed=0):this.elapsed>=12&&(this.done=!0)}}const lp=[...Wo,...Pi],CM=Fh(lp,{x:0,z:0,w:60,d:50}),eh=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),PM=[{x:11.4,z:-3.44},{x:-12.9,z:7.22}],$f=[{x:-4,z:1,w:4,d:1.55},{x:3.3,z:1.1,w:4,d:1.5},{x:3.3,z:-5.7,w:4.1,d:1.56}],jf={x:2.35,z:-3.42},IM={x:-14,z:-4.42},Jf={x:14,z:-21.78};class Kc{x;z;goal;angle=0;moving=!1;waypoint;delay=0;constructor(t){this.x=t.x,this.z=t.z,this.goal=this.waypoint=t}go(t,e,n,s=.2){if(this.moving=Lt(this,e)>s,!this.moving)return;this.delay-=t,(this.delay<=0||Lt(this,this.waypoint)<.04||Lt(this.goal,e)>1)&&(this.waypoint=CM(this,e),this.delay=.25,this.goal=e),this.angle=eh(this,this.waypoint);const r=Math.min(n*t,Lt(this,this.waypoint));this.x+=Math.sin(this.angle)*r,this.z+=Math.cos(this.angle)*r,Oi(this,lp,.4)}}class LM{f;house=new yy;opening=new yM;toys=new Jy;town=new AM;butch=new Kc(Jt.awning);hua=new Kc(Jt.kittens);kittens=PM.map(t=>new Kc(t));clinic={x:0,y:0,z:6,angle:Math.PI};dog={x:0,z:.45};dogClock=0;doctor=Jt.desk;dogWake=0;docWalk=0;kitten=-1;savedKitten=-1;activity="story";fishing=new Wf(!1);lock=new qf;balance=new Yf;charm=new Jc(0);conversation={lines:[],options:[]};line=0;afterTalk=()=>{};cue=null;cueTime=0;cueLength=1;time=0;notice="";noticeTime=0;sense=!1;spent=!1;jumped=!1;watched=!1;constructor(t=new Di){this.f=t;const e=this.house;Object.assign(e.owner,{x:3.32,z:-2.18,angle:-.61}),t.stage==="cup"?Object.assign(e.cat,{x:.73,z:.26,y:Pn,angle:1.32}):(Object.assign(this.opening,{progress:1,fall:2}),e.taps=3,e.story.lead="crew",t.stage==="end"&&this.ending()),t.area==="town"&&(Object.assign(this.butch,Ur("butch",t.hour)[2]),Object.assign(this.hua,Ur("hua",t.hour)[2]),this.town.started=!0,t.stage==="kittens"&&t.delivered===1&&(this.savedKitten=t.kittenId===1?1:0,Object.assign(this.kittens[this.savedKitten],Jt.kittens))),t.area==="clinic"&&((t.stage==="charm"||t.stage==="friday")&&(Object.assign(this.clinic,jf),this.charm=new Jc(t.skills.charm)),t.stage==="charm"&&(this.activity="boss",this.charm.score=Math.min(85,t.trust.doctor),this.charm.round=Math.round(this.charm.score/17)),t.stage==="friday"&&this.friday())}get player(){return this.f.area==="home"?this.house.cat:this.f.area==="town"?this.town.cat:this.clinic}get heat(){return this.f.area==="home"?this.house.stars:this.f.area==="town"?this.town.stars:0}get cuePhase(){return 1-this.cueTime/this.cueLength}get dogAsleep(){return this.dogClock%7.5>3.4}get lineData(){return this.conversation.lines[this.line]}get choosing(){return this.activity==="talk"&&this.line===this.conversation.lines.length-1&&this.conversation.options.length>0}get active(){return this.activity==="story"}get target(){const t=this.f,e=this.player;switch(t.stage){case"search":return t.clues.bag?Jt.bowl:t.clues.food?Jt.carrier:qa(e,[Jt.carrier,Jt.bowl]);case"window":return Jt.window;case"escape":return qa(e,[Jt.window,Jt.door]);case"meet":case"share":return this.butch;case"fish":return Jt.stand;case"hua":case"news":return this.hua;case"kittens":return this.kitten>=0?this.hua:qa(e,this.kittens.filter((n,s)=>s!==this.savedKitten));case"balance":return IM;case"vet":return t.trust.hua>=3?qa(e,[Jf,Jt.side]):Jf;case"sneak":return jf}}get hint(){return this.heat?this.house.hidden>=0?"稳住，千万别喵！":"绕开视线，甩掉追兵":this.f.stage==="kittens"&&this.kitten>=0?"小猫跟上了。慢走，带回花卷身边":this.f.stage==="fish"&&this.town.treat?this.town.treat>1.24?"盯住空中的鱼……":"现在跳！":this.f.stage==="sneak"?this.dogAsleep?"狗睡着了，快穿过走廊！":"狗醒着。走两侧，别进红圈":this.f.hint}get reachable(){if(!this.target||this.heat)return!1;const t=this.f.stage==="fish"?3.4:this.f.stage==="kittens"?2.94:2.38;return Lt(this.player,this.target)>t?!1:this.f.area!=="home"||De(this.player,this.target,en,.01)}get action(){if(this.house.hidden>=0)return"离开纸箱";if(this.town.busted&&this.f.area==="town")return null;if(this.heat&&this.town.riding)return"下车";if(this.heat)return this.f.area==="home"&&this.house.action==="hide"?"钻进去":null;if(!this.active)return null;const t=this.f;if(t.area==="town"&&this.town.riding||t.area==="home"&&this.house.riding)return"下车";if(t.area==="town"&&this.town.treat)return"跳起来接鱼";if(this.reachable)switch(t.stage){case"search":return this.target===Jt.carrier?"闻闻猫包":"扒拉猫粮袋";case"window":return"跟布奇说话";case"escape":return this.target===Jt.window?"拨开窗扣":"扒门溜出去";case"meet":case"share":return"找布奇";case"fish":return"伸爪偷鱼";case"hua":case"news":return"和花卷聊天";case"kittens":return this.kitten<0?"蹲下喵一声":"把小猫交给花卷";case"balance":return"上墙走一圈";case"vet":return this.target===Jt.side?"钻侧门":"进门诊";case"sneak":return"蹭医生裤腿"}if(t.area==="town"){if(!t.memory.poster&&Lt(this.player,Jt.poster)<2.47)return"看寻猫启事";if(this.town.action==="mount"&&!t.fish&&this.kitten<0)return"骑小摩托"}if(t.area==="home"&&t.stage!=="cup"){if(this.house.action==="ride")return"骑扫地机";const e=this.toys.near(this.house,!1);if(e==="tin")return"推落罐头";if(e==="yarn")return"拍毛线球";if(e==="scratch")return"磨爪子"}return null}play(t,e=1.24){this.cue=t,this.cueLength=this.cueTime=e}say(t,e=2.36){this.notice=t,this.noticeTime=e}chat(t,e=()=>{}){this.activity="talk",this.conversation=t,this.afterTalk=e,this.line=0,this.noticeTime=0,this.play(this.lineData[2]??null)}next(t=0){if(this.activity==="talk"){if(this.choosing){const e=this.conversation.options[t];if(!e)return;e.effect?.(),this.conversation.lines.push(e.reply),this.conversation.options=[]}if(this.line+1<this.conversation.lines.length){this.line++,this.play(this.lineData[2]??null);return}this.activity="story",this.cue=null,this.cueTime=0,this.afterTalk()}}jump(){!this.active||this.f.stage==="cup"||(this.f.area==="home"?this.house.jump():this.f.area==="town"&&(this.town.riding||(this.jumped=!0),this.town.jump()))}meow(){return!this.active||this.f.stage==="cup"?!1:this.f.area==="home"?this.house.call():this.f.area==="clinic"?(this.dogClock=0,this.say("你叫醒了看门狗。"),!0):this.f.stage==="kittens"&&this.reachable&&this.kitten<0?(this.act(),!0):this.f.fish?(this.say("嘴里有鱼，叫不出来。"),!1):this.f.stage==="fish"&&this.town.canBeg&&this.reachable?this.town.call():this.town.heat?this.town.call():(this.play("tilt"),this.say("喵。",.8),!0)}act(){const t=this.f,e=this.action;if(!e)return;if(this.heat&&this.town.riding){this.town.rideOnly();return}if(this.heat||this.house.hidden>=0){this.f.area==="home"&&this.house.act();return}if(this.town.treat){this.jump();return}if(this.house.riding||e==="骑扫地机"){this.house.act("ride")??this.house.act();return}if(this.town.riding||e==="骑小摩托"){this.town.rideOnly();return}if(e==="看寻猫启事"){t.memory.poster=!0,this.chat(Qe.poster());return}if(!this.reachable){const s=this.toys.near(this.house,!1);s&&t.area==="home"&&(this.say(this.toys.act(this.house,s)),t.learn("mischief"));return}const n=this.player;switch(n.angle=eh(n,this.target),t.area==="home"&&(this.house.moving=!1),t.area==="town"&&(this.town.moving=!1),t.stage){case"search":{const s=this.target===Jt.carrier;this.chat(s?Qe.bag():Qe.food(),()=>t.inspect(s?"bag":"food"));break}case"window":n.angle=eh(n,He),this.chat(Qe.window(t),()=>t.advance("window"));break;case"escape":t.exit=this.target===Jt.door?"door":"window",this.lock=new qf(t.skills.mischief),this.activity="latch";break;case"meet":this.chat(Qe.market(t),()=>t.advance("meet"));break;case"fish":this.activity="fish",this.fishing=new Wf(t.memory.invited||t.attempts>=2);break;case"share":this.chat(Qe.divide(t));break;case"hua":this.chat(Qe.hua(t),()=>t.advance("hua"));break;case"kittens":{this.kitten===-1?(this.kitten=this.kittens.findIndex(s=>s===this.target),this.play("crouch"),this.say("别跑太快，等它跟上。")):Lt(this.kittens[this.kitten],this.hua)<4.1?(this.savedKitten=t.kittenId=this.kitten,this.kitten=-1,t.delivered++,t.delivered===2?this.chat(Qe.thanks(t),()=>t.advance("kittens")):this.say("花卷：还有一只，叫得比你还响。")):this.say("小猫还在路上，等等它。");break}case"balance":this.activity="wall",this.balance=new Yf;break;case"news":this.chat(Qe.reveal(t),()=>t.advance("news"));break;case"vet":{t.entrance=this.target===Jt.side?"side":"front",t.advance("vet"),t.entrance==="side"&&Object.assign(this.clinic,{x:6.48,z:-1.96});break}case"sneak":this.chat(Qe.doctor(t),()=>{t.advance("sneak"),this.activity="boss",this.charm=new Jc(t.skills.charm)});break}}tap(){this.activity==="latch"&&(this.play("hover",.45),this.lock.tap()&&this.lock.catches===3&&this.chat(Qe.escape(this.f),()=>{this.f.advance("escape"),this.town.started=!0}))}trick(t){if(this.activity!=="boss"||this.charm.pause)return;const e=this.charm.play(t);this.play(this.charm.cue,1.3),e&&(this.f.trust.doctor=this.charm.score)}friday(){this.chat(Qe.friday(),()=>{this.f.advance("friday"),this.ending()})}ending(){Object.assign(this.house.cat,{x:Jt.window.x+.91,z:Jt.window.z+.2,y:0,angle:-2.7}),this.chat(Qe.end(),()=>{this.activity="finish"})}cancel(){["latch","fish","wall"].includes(this.activity)&&(this.activity="story",this.play("groom"))}townStep(t,e,n,s,r){const{town:a,f:o}=this,c=o.fish==="large"?.76:1;a.step(t,e*c,n*c,s,r);const{cat:l}=a;a.busted&&o.fish&&(o.fish=null,o.stage="fish",this.say("鹅收走了鱼。再试一次。")),a.night=o.hour>=18;const h=Ur("butch",o.hour)[2],u=Ur("hua",o.hour)[2];if(Lt(l,this.butch)>2.38?this.butch.go(t,h,3):this.butch.moving=!1,Lt(l,this.hua)>2.38?this.hua.go(t,u,2.56):this.hua.moving=!1,this.jumped&&!a.vy&&a.landing>0&&(a.ground===0&&this.f.stage==="balance"&&(this.play("sit",1.64),this.say("七斤：我本来就想跳到地上。")),this.jumped=!1),o.stage==="fish"&&a.gifted&&a.cargo&&(a.taken.clear(),a.gifted=!1,o.fish="small",o.learn("charm"),o.advance("fish"),this.say("接住了！叼去给布奇看看。")),a.heat&&!this.watched&&(this.watched=!0,this.say("快跑！绕过车和墙，别让鹅看见你。")),a.heat||(this.watched=!1),o.stage==="hua"&&!o.memory.noticed&&Lt(this.hua,l)<5&&(this.play("crouch",1.9),o.memory.noticed=!0),this.kitten>=0){const f=this.kittens[this.kitten];f.go(t,l,Lt(l,f)>6?4.2:3.4,1.15)}this.savedKitten>=0&&this.kittens[this.savedKitten].go(t,this.hua,3,1.26),o.delivered===2&&this.kittens.forEach(f=>f.go(t,this.hua,3,1.27)),a.events.length=0}clinicStep(t,e,n,s){const r=this.clinic,a=Math.hypot(e,n);if(this.dogClock+=t,this.dogWake=Math.max(0,this.dogWake-t),this.docWalk=a>.08?1:0,this.docWalk){const o=(s?6.8:3.69)*t/Math.max(1,a);r.x+=e*o,r.z+=n*o,r.angle=Math.atan2(e,n),Oi(r,$f,.43),r.x=ue(r.x,-7.44,7.44),r.z=ue(r.z,-6.45,6.88)}!this.dogAsleep&&Lt(this.dog,r)<(s?4.98:3.56)&&De(r,this.dog,$f,0)&&(this.dogWake=1,this.dogClock=2.6,r.z=5.9,r.x=.3,this.say("狗醒了！等它合眼，或者贴墙走。"),this.play("back"))}step(t,e,n,s=!1,r=!1){this.time+=t,this.cueTime=Math.max(0,this.cueTime-t),this.cueTime||(this.cue=null),this.noticeTime=Math.max(0,this.noticeTime-t);const{f:a,house:o,opening:c}=this;if(this.activity==="finish")return;if(this.activity==="talk"){a.seconds+=t,this.cue==="back"&&Lt(o.cat,Jt.carrier)<1.85&&(o.cat.z+=t*.32);return}const l=s&&!this.spent&&Math.hypot(e,n)>.1&&this.active;if(a.stamina<1&&(this.spent=!0),a.stamina>27&&(this.spent=!1),a.tick(t,l),this.activity==="fish"){this.fishing.step(t,e,n);const h=this.fishing.result;h&&(this.activity="story",h==="caught"?(a.attempts++,this.town.raiseAlarm(),this.play("groom"),this.say("摊主：洗什么脸？我看见了！")):(a.fish=h,a.learn("mischief"),a.advance("fish"),this.say(h==="small"?"悄悄得手。去找布奇。":"鱼尾扫翻了盆！叼着大鱼跑得慢。"),h==="large"&&this.town.raiseAlarm()));return}if(this.activity==="latch"){this.lock.step(t);return}if(this.activity==="wall"){this.balance.step(t,e),(this.balance.done||this.balance.falls>=3)&&(this.activity="story",a.advance("balance"),this.balance.done?(a.trust.hua++,this.say("花卷：还行。再来一次？")):(this.play("sit"),this.say("花卷：行了。地上也能聊天。")));return}if(this.activity==="boss"){this.charm.step(t),this.charm.score>=100&&!this.charm.pause&&this.chat(Qe.deal(),()=>{a.advance("charm"),this.friday()});return}if(a.stage==="cup"){const h=c.reach,u=c.warning;c.step(t),h===0&&c.reach>0&&this.play("hover",.42),!u&&c.warning&&this.play("ear",.87),!c.progress&&!this.cue&&this.play("glance",2.8),Object.assign(o.cat,{x:Math.min(1.63,c.mug.x-1.1),y:Pn,z:.26,angle:1.32}),c.running&&(a.advance("cup"),o.taps=3,o.phase="alert",o.elapsed=0,this.play("ear",.69));return}if(a.area==="town"){this.townStep(t,e,n,l,r);return}if(a.area==="clinic"){this.clinicStep(t,e,n,l);return}this.toys.step(o,t),o.step(t,e,n,l),o.cat.y<.38&&!o.riding&&Oi(o.cat,[{...Jt.carrier,w:2.11,d:1.93},{...Jt.bowl,w:.85,d:.48}],.43),a.stage==="chase"&&(o.phase==="caught"||o.phase==="calm")&&(a.memory.caught=o.phase==="caught",a.advance("chase"),o.phase="calm",o.story.lead="crew",o.calm=0,o.hidden=-1,o.vy=0,o.taps=3,o.moving=!1,a.memory.caught&&o.arriveHome(),this.chat(Qe.phone(a))),this.cue==="back"&&Lt(o.cat,Jt.carrier)<1.9&&(o.cat.z+=t*.47),Object.assign(o.buddy,He,{y:1.598,moving:!1,angle:.18})}}const $i="#241925",Kf="#fff1c9",Zf="#ef4938";function DM(i,t){const e=i.getContext("2d");function n(a){const o=i.getBoundingClientRect(),c=t();c.aimX=(a.clientX-o.left)/o.width*100,c.aimY=(a.clientY-o.top)/o.height*100}i.onpointerdown=a=>{i.setPointerCapture(a.pointerId),n(a);const o=t();o.x=o.aimX,o.y=o.aimY,o.grab()},i.onpointermove=n,i.onlostpointercapture=()=>t().release();function s(a,o,c,l,h,u=0,f=!0){e.beginPath(),e.ellipse(a,o,c,l,u,0,Math.PI*2),e.fillStyle=h,e.fill(),f&&(e.strokeStyle=$i,e.lineWidth=4,e.stroke())}function r(a,o,c,l,h=Kf){e.font=`900 ${l}px system-ui`,e.fillStyle=h,e.textAlign="center",e.textBaseline="middle",e.lineWidth=8,e.strokeStyle=$i,e.strokeText(a,o,c),e.fillText(a,o,c)}return()=>{const a=t();e.fillStyle="#dc8443",e.fillRect(0,0,900,520);for(let h=0;h<10;h++)e.fillStyle=h%2?"#9e472977":"#ffbf7533",e.fillRect(0,h*51,900,3),s(100+h*297%660,h*49+12,22,4,"#ad522a88",-.03,!1);for(const h of[242,638]){e.fillStyle=$i,e.beginPath(),e.roundRect(h-159,61,318,313,28),e.fill(),e.fillStyle="#258da6",e.beginPath(),e.roundRect(h-154,66,308,303,24),e.fill(),e.fillStyle="#8adada",e.beginPath(),e.roundRect(h-140,80,280,275,12),e.fill();for(let u=0;u<39;u++)s(h-124+u*75%238,95+u*37%240,14,8,"#d1f6e8",u*.73,!1)}s(450,296,102,74,"#ede8c4"),s(450,294,91,62,"#7d97a6"),s(450,290,70,46,"#4f5b71",0,!1),r("搪瓷盆",450,294,20);for(const[h,u]of a.fish.entries()){const f=u.x*9,d=u.y*5.2;e.save(),e.translate(f,d),e.scale(h?1.22:.82,h?1.22:.82),e.rotate(a.held===h?.15*Math.sin(a.elapsed*18):-.14);const p=h?"#fc9235":"#2cacca";s(-91,-9,36,15,p,.58),s(-91,12,36,15,p,-.58),s(-3,-38,33,13,p,.6),s(0,0,84,43,p),s(4,15,74,22,"#fcf2ce",0,!1);for(let _=-2;_<=1;_++)s(_*18,-17,4,13,h?"#da4736":"#12667a",-.3,!1);s(51,-10,14,14,"#fff"),s(56,-8,6,6,$i),s(-4,7,23,9,p,.43),e.restore(),r(h?"大鱼 · 重":"小鱼 · 轻",f,d-63,22)}e.fillStyle="#241925cf",e.fillRect(0,417,900,103),r("▼　拖到桌沿　▼",450,466,28,"#ffd132");const o=a.watching?Zf:a.glance?"#fdb848":"#89f1bf";e.fillStyle=$i,e.fillRect(0,0,900,53),r(a.watching?"老板正盯着你！松爪":a.glance?"要回头了！":"老板在找零",205,27,25,o),s(453,27,40,a.watching?19:10,UM),s(453+(a.glance?0:22),27,8,8,$i),e.fillStyle="#685158",e.fillRect(563,20,302,15),e.fillStyle=Zf,e.fillRect(563,20,302*ue(a.noise/100,0,1),15);const c=a.x*9,l=a.y*5.2;e.fillStyle="#ee8825",e.strokeStyle=$i,e.lineWidth=5,e.beginPath(),e.roundRect(c-33,l+12,66,533,24),e.fill(),e.stroke(),s(c,l+16,51,38,"#fff3d9");for(let h=-1;h<=1;h++)s(c+h*30,l-8+Math.abs(h)*8,20,24,a.held===-1?Kf:"#ffcb82")}}const UM="#fff8eb",It=i=>document.getElementById(i),pe=(i,t)=>{i.textContent!==t&&(i.textContent=t)},cr=It("scene"),Qf=It("radar"),Hr=It("push"),NM=It("caption"),FM=It("tip"),Ui=It("stick"),An=It("page"),Qn=new Set,OM=matchMedia("(pointer:coarse), (max-width:720px)"),qh=new Hh;let ea=!0;function zM(){try{return Di.restore(localStorage.getItem(kh))}catch{return ea=!1,new Di}}const Xo=new URLSearchParams(location.search).get("asset")==="carrier",Nt=Xo?new Di:zM();Xo&&(ea=!1,Nt.stage="search");const _t=new LM(Nt),Fe=_t.opening,BM=DM(It("stall"),()=>_t.fishing);let td="",hp=0;function hs(){if(!ea)return;const i=Nt.checkpoint();if(i!==td)try{localStorage.setItem(kh,i),td=i,hp=_t.time}catch{ea=!1}}function kM(){const i=new iy({canvas:cr,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=oh;function t(){i.setPixelRatio(Math.min(1.5,devicePixelRatio,1640/Math.max(innerWidth,innerHeight))),i.setSize(innerWidth,innerHeight,!1)}return t(),window.addEventListener("resize",t),i}function up(i){It("boot").hidden=!1,pe(It("boot"),"画面加载失败。请检查 WebGL 2 或刷新重试。"),console.error(i)}function VM(){try{const i=kM(),t=rM(i);return{r:i,render:t,home:iM(i,t,qh,_t.toys,Fe)}}catch(i){throw up(i),i}}const{r:HM,render:ed,home:us}=VM();if(Xo&&us.bag){Object.assign(_t.house.cat,{x:-5.52,z:15.65,angle:1.4});const i=us.bag;Za(()=>import("./fitting-rdmQ351j.js"),[],import.meta.url).then(t=>t.tryCarrier(i))}let Rn,fp,Ys,as=!1,ti=!1,ja=!1,qo=!1,nh=0,na=0,Lo=0,Cr="",ih=0,sh=0,nd="",id="";const Yh=()=>Nt.area==="town"?Rn?.view:us.view;async function sd(){if(!as){as=!0,fs(),ca(),hs(),pe(It("boot"),Nt.area==="town"?"鱼塘镇　·　老街":"鱼塘镇　·　宠物门诊"),It("boot").hidden=!1;try{if(Nt.area==="town"&&!Rn){const[i,t]=await Promise.all([Za(()=>import("./streetView-CcrwBhQ_.js"),[],import.meta.url),Za(()=>import("./radar-D2pdWxqV.js"),[],import.meta.url)]);fp=t.radar,Rn=i.streetView(HM,ed,_t.town,qh)}Nt.area==="clinic"&&!Ys&&(Ys=(await Za(async()=>{const{clinicView:i}=await import("./clinic-CjOPVS9Y.js");return{clinicView:i}},[],import.meta.url)).clinicView(ed)),as=!1,nh=performance.now(),It("boot").hidden=!0}catch(i){up(i)}}}function $h(){na=Lo=0,Ui.children[0].setAttribute("style","")}function fs(){Qn.clear(),Fe.release(),_t.fishing.release(),$h(),qo=!1}function ia(){if(Xo){location.href="demo.html";return}try{localStorage.removeItem(kh)}catch{}location.reload()}function Gr(){if(as||_t.activity==="finish")return;if(An.open){An.close();return}fs(),ca(),hs(),ti=!1,pe(An.querySelector("h2"),`${Nt.day} ${Nt.clock} · ${Nt.title}`),pe(An.querySelector("p"),`${_t.hint}。${ea?"自动保存到本机。":"本次进度仅在当前页面保留。"}`);const i=It("entries");i.replaceChildren();const t=(n,s)=>{const r=document.createElement("article"),a=document.createElement("b"),o=document.createElement("p");pe(a,n),pe(o,s),r.append(a,o),i.append(r)};t("本事",Object.entries(Nt.skills).map(([n,s])=>`${Zy[n]} ${"●".repeat(s)}${"○".repeat(3-s)}`).join("　"));const e=[Nt.clues.bag?"又是那个带门的包。":"",Nt.clues.food?"周四晚上没有夜宵。":"",Nt.memory.poster?"我值五百块。照片不值。":"",Nt.memory.helped?"花卷的两只小猫安全了。":""];t("关于星期五",e.filter(Boolean).join(" ")||"主人说，三天后带我出门。");for(const n of Object.keys(Zl)){if(n==="doctor"&&Nt.area!=="clinic"||n==="hua"&&Nt.area==="home")continue;const s=Zl[n];t(`${Ky[n]} · ${s.role}　${Ur(n,Nt.hour)[1]}`,s.bio+(Nt.trust[n]>0?"　愿意帮忙":"")+(n==="butch"&&Nt.trust[n]<0?"　还记得你独吞了鱼。":""))}t("操作","WASD 移动 · 拖动环视 · Shift 冲刺 · 空格跳 · E 互动 · Q 喵 · 按住 Alt 闻气味 · M 地图。点选对话或按 1 / 2。"),pe(It("new"),"从头开始"),An.showModal()}function Qs(i=0){if(as||An.open||ti)return;if(Gh(!0),_t.activity==="talk"){_t.next(i),hs();return}if(_t.activity==="latch"){_t.tap(),Xs(230,137,.18);return}if(!_t.active)return;if(Nt.stage==="cup"){Fe.press();return}const t=_t.action;if(!t){_t.say("靠近一点再伸爪。",.9);return}_t.act(),Xs(186,138,.18),(t.includes("布奇")||t.includes("花卷"))&&Xh("buddy")}function dp(){!An.open&&!ti&&_t.meow()&&Xh("call")}function rh(){!_t.active||Nt.area==="clinic"||Nt.stage==="cup"||(fs(),ca(),ti=!ti,document.body.classList.toggle("large",ti))}function pp(i){if(!as){if(An.open){i==="KeyJ"&&Gr();return}if(_t.activity==="finish"){(i==="KeyR"||i==="Enter")&&ia();return}if(ti){["KeyM","Escape"].includes(i)&&rh();return}if(i==="KeyJ"){Gr();return}if(i==="Escape"){["wall","latch","fish"].includes(_t.activity)?_t.cancel():Gr();return}if(i==="KeyR"&&(Nt.stage==="cup"||Nt.stage==="chase")){ia();return}if(_t.activity==="talk"){["KeyE","Enter","Space","Digit1","Digit2"].includes(i)&&Qs(i==="Digit2"?1:0);return}if(_t.activity==="boss"){const t=cp[Number(i.replace("Digit",""))-1];t&&(_t.trick(t),t==="meow"&&Xh("call"));return}if(_t.activity==="fish"){(i==="Space"||i==="KeyE")&&_t.fishing.grab();return}(i==="KeyE"||i==="Enter")&&Qs(),i==="KeyQ"&&dp(),i==="Space"&&(_t.activity==="latch"?Qs():_t.jump()),i==="KeyM"&&rh(),i==="KeyF"&&Nt.area==="town"&&_t.active&&_t.town.swipe()}}function mp(i){i.currentTarget.setPointerCapture(i.pointerId),Qs()}Hr.onpointerdown=mp;Hr.onlostpointercapture=()=>Fe.release();cr.onpointerdown=i=>{if(Nt.stage==="cup"){mp(i);return}_t.active&&(cr.setPointerCapture(i.pointerId),ih=i.clientX,sh=i.clientY)};cr.onpointermove=i=>{if(!cr.hasPointerCapture(i.pointerId)||Nt.stage==="cup"||!_t.active)return;const t=Yh();t&&(t.yaw-=(i.clientX-ih)*.007,t.tilt=ue(t.tilt+(i.clientY-sh)*.004,-.2,.58),Rn&&Nt.area==="town"?Rn.view.manual=1.4:us.view.manual=!0,ih=i.clientX,sh=i.clientY)};cr.onlostpointercapture=()=>Fe.release();It("again").onclick=ia;It("resume").onclick=()=>An.close();It("journal").onclick=Gr;It("reset").onclick=()=>Nt.stage==="cup"||Nt.stage==="chase"?ia():Gr();It("new").onclick=()=>{It("new").textContent==="确认重置"?ia():pe(It("new"),"确认重置")};It("audio").onclick=()=>{ja=!ja,_M(ja),pe(It("audio"),ja?"声音 关":"声音 开")};It("jump").onclick=()=>_t.jump();It("hide").onclick=()=>Qs();It("meow").onclick=dp;It("mapToggle").onclick=rh;It("cancelFish").onclick=()=>_t.cancel();It("sense").onclick=()=>{_t.sense=!_t.sense};It("fast").onpointerdown=i=>{It("fast").setPointerCapture(i.pointerId),qo=!0};It("fast").onlostpointercapture=()=>{qo=!1};Ui.onpointerdown=i=>{Ui.setPointerCapture(i.pointerId),gp(i)};Ui.onpointermove=gp;Ui.onlostpointercapture=$h;function gp(i){if(!Ui.hasPointerCapture(i.pointerId))return;const t=Ui.getBoundingClientRect(),e=(i.clientX-t.x-t.width/2)/(.36*t.width),n=(i.clientY-t.y-t.height/2)/(.36*t.height),s=Math.max(1,Math.hypot(e,n));na=e/s,Lo=n/s,Ui.children[0].setAttribute("style",`translate:${na*t.width*.28}px ${Lo*t.width*.28}px`)}window.addEventListener("keydown",i=>{i.ctrlKey||i.metaKey||(!An.open&&["AltLeft","AltRight","Space","Enter","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Escape"].includes(i.code)&&i.preventDefault(),!i.repeat&&(An.open||Qn.add(i.code),Gh(!0),pp(i.code)))});window.addEventListener("keyup",i=>{Qn.delete(i.code),(i.code==="KeyE"||i.code==="Enter")&&Fe.release(),(i.code==="Space"||i.code==="KeyE")&&_t.fishing.release()});window.addEventListener("blur",fs);document.addEventListener("visibilitychange",()=>{fs(),document.hidden&&(hs(),ca())});window.addEventListener("pagehide",hs);const Ja=(i,t)=>Number(Qn.has(i))-Number(Qn.has(t));function GM(i){const t=ue(na+Ja("KeyD","KeyA")+Ja("ArrowRight","ArrowLeft"),-1,1),e=ue(Lo+Ja("KeyS","KeyW")+Ja("ArrowDown","ArrowUp"),-1,1),n=_t.active&&Nt.area!=="clinic"&&!(Nt.area==="town"&&_t.town.riding)?Yh()?.yaw??0:0,s=Math.cos(n),r=Math.sin(n),a=Fe.warning,o=Fe.fall,c=_t.house.bump;_t.step(i,s*t+r*e,-r*t+s*e,qo||Qn.has("ShiftLeft")||Qn.has("ShiftRight"),Qn.has("Space")),!a&&Fe.warning&&Xs(317,235,.23),o<.65&&Fe.fall>=.65&&(Xs(312,154,.27),Xs(171,92,.36,.085)),c<_t.house.bump&&Xs(150,82,.15)}function Ka(i,t,e){i.replaceChildren(...t.map((n,s)=>{const r=document.createElement("button");return pe(r,n),r.onclick=()=>e(s),r}))}function WM(){const i=_t.activity,t=i==="talk",e=i==="wall"||i==="boss"||i==="latch";if(It("dialogue").hidden=!t,It("challenge").hidden=!e,It("fishgame").hidden=i!=="fish",It("finish").hidden=i!=="finish",document.body.classList.toggle("cinematic",t),t){const n=_t.lineData;pe(document.querySelector("#line b"),n[0]),pe(document.querySelector("#line p"),n[1]);const s=n[1]+_t.choosing;Cr!==s&&(Cr=s,Ka(It("options"),_t.choosing?_t.conversation.options.map((r,a)=>`${a+1}　${r.text}`):["继续　↵"],Qs))}else if(i==="finish")pe(It("finish").querySelector("small"),"鱼塘镇　·　几天后"),pe(It("finish").querySelector("h1"),"基TA7"),pe(It("finish").querySelector("p"),`七斤　/　${Math.floor(Nt.seconds/60)} 分 ${Math.floor(Nt.seconds%60)} 秒　·　${Nt.memory.shared?"分了半条鱼的兄弟":"鱼是自己吃的"}`);else if(i==="fish")BM(),pe(document.querySelector("#fishgame p"),_t.fishing.note),pe(document.querySelector("#fishgame article div"),_t.fishing.help?"布奇在望风 · 找零时间延长":"听见盆响就松手，别让警戒条变满");else if(e){const n=_t.balance,s=_t.charm,r=_t.lock;let a="",o="",c="",l=0,h=.5,u=.16;i==="boss"?(a=`王医生　/　职业操守 ${100-s.score}%`,o=s.pause?s.line:s.mood.hint,c="等亮点进入黄区，选最合适的动作。数字 1 — 4 或点选。",l=s.phase,u=s.zone):i==="latch"?(a=`${Nt.exit==="door"?"扒门":"拨窗扣"}　${r.catches} / 3`,o=r.note,c="E 伸爪　·　Esc 放弃",l=r.dot,h=r.target,u=r.tolerance):(a=`墙头平衡　${Math.floor(n.progress*100)}%`,o=n.recover?"刚才那下不算。":"盯住白点，左右轻点让它留在中间。",c="A / D 调整重心　·　掉下去三次也能继续",l=.5+n.offset*.5,u=.31),pe(document.querySelector("#challenge b"),a),pe(document.querySelector("#challenge p"),o),pe(document.querySelector("#challenge small"),c);const f=It("challenge").querySelector(".track");f.style.setProperty("--start",(h-u)*100+"%"),f.style.setProperty("--width",u*200+"%"),f.style.setProperty("--pos",l*100+"%"),Cr!==i&&(Cr=i,i==="boss"&&Ka(It("controls"),cp.map((d,p)=>`${p+1} ${RM[d]}`),d=>pp("Digit"+(d+1))),i==="latch"&&Ka(It("controls"),["伸爪","先松手"],d=>d?_t.cancel():_t.tap()),i==="wall"&&(Ka(It("controls"),["◀ 左","右 ▶"],()=>{}),It("controls").querySelectorAll("button").forEach((d,p)=>{d.onpointerdown=_=>{d.setPointerCapture(_.pointerId),na=p?1:-1},d.onlostpointercapture=$h})))}else Cr=""}function XM(){const i=Nt.stage==="cup",t=!i&&_t.active;document.body.classList.toggle("running",!i),It("chase").hidden=!t,It("mission").hidden=!t,It("mapToggle").hidden=!t||Nt.area==="clinic",It("condition").hidden=!t,It("stars").hidden=!_t.heat||!t,It("splash").hidden=Fe.fall<.67||!i,It("journal").hidden=i||!_t.active,It("reset").hidden=!i&&Nt.stage!=="chase",It("tools").hidden=!_t.active,It("stars").textContent="★".repeat(_t.heat)+"☆".repeat(5-_t.heat),It("hide").hidden=!0,It("jump").hidden=Nt.area==="clinic",It("meow").hidden=Nt.area==="clinic",It("tip").hidden=!_t.active,pe(document.querySelector("header small"),i?`${Vf[Nt.area]}　/　${Nt.day} ${Nt.clock}`:Vf[Nt.area]),pe(It("mission").querySelector("small"),`${Nt.day}　${Nt.clock}`),pe(It("mission").querySelector("h1"),Nt.title),pe(It("mission").querySelector("p"),_t.hint);const e=_t.sense||Qn.has("AltLeft")||Qn.has("AltRight");document.body.classList.toggle("nose",e&&t),pe(It("sense"),e?"收起嗅觉":"闻一闻　Alt");const n=_t.target,s=_t.player;if(n&&t){const c=Math.atan2(n.x-s.x,s.z-n.z)+(Yh()?.yaw??0),l=["↑","↗","→","↘","↓","↙","←","↖"][(Math.round(c*4/Math.PI)+8)%8];pe(It("sense"),`${l} ${Math.ceil(Lt(s,n))} m　${e?"跟着爪印":"闻一闻"}`)}const r=document.querySelectorAll("#condition i");r[0].style.setProperty("--level",Nt.stamina+"%"),r[1].style.setProperty("--level",Nt.satiety+"%");const a=_t.action;Hr.hidden=!_t.active||(i?Fe.committed:!a);const o=i&&Fe.warning&&!Fe.secondPush;pe(Hr.querySelector("span"),i?Fe.warning?"再按住，推下去":Fe.holding?"松开收爪":"按住伸爪":a??""),Hr.querySelector("i").style.transform=`scaleX(${i?Fe.progress:0})`,pe(NM,_t.active?i?Fe.cue:_t.noticeTime?_t.notice:"":""),pe(FM,i?Fe.committed?"":o?"松开，再按一次":"松开就收爪":OM.matches?"":_t.town.riding?"W/S 油门与倒车 · A/D 转向 · F 掉头 · E 下车":"WASD 移动　·　空格跳　·　Q 喵　·　Shift 冲刺　·　拖动视角"),t&&Nt.area==="home"&&mM(Qf,_t.house,us.view.yaw,ti,void 0,{target:n}),t&&Nt.area==="town"&&Rn&&fp?.(Qf,_t.town,Rn.view.yaw,ti,n,[_t.butch,_t.hua]),WM()}function po(i){const t=Math.min(.1,Math.max(0,(i-nh)/1e3));if(nh=i,!document.hidden&&!as&&!An.open){if(Nt.area==="town"&&!Rn||Nt.area==="clinic"&&!Ys){sd(),requestAnimationFrame(po);return}if(!ti)for(let n=t;n>0;n-=1/90)GM(Math.min(n,1/90));if(Nt.area==="town"&&!Rn||Nt.area==="clinic"&&!Ys){sd(),requestAnimationFrame(po);return}id!==Nt.area&&(id=Nt.area,fs(),us.reset(),Rn?.reset());const e=Nt.stage+":"+_t.activity;e!==nd&&(nd=e,fs(),hs()),_t.time-hp>5&&hs(),qh.minutes=Nt.minutes,Nt.area==="home"?us.draw(_t.house,_t.time,t,Fe.frame,0,_t):Nt.area==="town"&&Rn?Rn.draw(_t.time,t,void 0,0,_t):Nt.area==="clinic"&&Ys&&Ys.draw(_t,_t.time,t),xM(_t.active&&Nt.area==="town"&&_t.town.riding?Math.abs(_t.town.speed):0),XM(),It("boot").hidden=!0}requestAnimationFrame(po)}requestAnimationFrame(po);export{Bl as $,YM as A,cn as B,Wt as C,Wl as D,Ad as E,ZM as F,$M as G,jM as H,Td as I,Pr as J,rn as K,oa as L,JM as M,ua as N,we as O,Ah as P,hr as Q,Wr as R,mn as S,QM as T,Ne as U,lt as V,Rh as W,Ed as X,KM as Y,cm as Z,mo as _,eS as a,vo as a0,Xe as a1,wo as a2,bo as a3,Vo as a4,le as a5,Ni as a6,ko as a7,yi as a8,ni as a9,Lh as aA,Bd as aB,No as aC,Tn as aD,Ws as aE,sm as aF,Uo as aG,Gd as aH,$y as aI,Ly as aJ,ql as aK,_y as aL,Hy as aM,Fh as aN,Yc as aO,TM as aP,qc as aQ,ue as aR,Dy as aS,sS as aT,MM as aU,$a as aV,Ya as aW,$f as aX,uy as aY,$n as aZ,tM as a_,r0 as aa,lu as ab,sg as ac,Pi as ad,Lt as ae,Tt as af,nt as ag,me as ah,et as ai,je as aj,Eh as ak,_n as al,Pe as am,aa as an,Ee as ao,Fo as ap,Cd as aq,Oo as ar,re as as,Gn as at,zo as au,Wo as av,kd as aw,xn as ax,Vn as ay,ds as az,ir as b,tS as c,ie as d,P as e,zu as f,nS as g,rm as h,es as i,jo as j,n0 as k,On as l,vn as m,hl as n,ts as o,mm as p,Mi as q,pm as r,nn as s,gn as t,qn as u,ve as v,Le as w,qM as x,Oe as y,iS as z};
