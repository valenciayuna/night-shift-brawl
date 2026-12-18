(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,ee=1022,M=1023,te=1026,N=1027,ne=1028,re=1029,ie=1030,ae=1031,oe=1033,se=33776,ce=33777,le=33778,P=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,De=37814,Oe=37815,ke=37816,Ae=37817,je=37818,Me=37819,Ne=37820,Pe=37821,F=36492,Fe=36494,Ie=36495,Le=36283,I=36284,Re=36285,L=36286,R=2300,ze=2301,Be=2302,Ve=2303,He=2400,Ue=2401,We=2402,Ge=3200,Ke=`srgb`,qe=`srgb-linear`,Je=`linear`,Ye=`srgb`,Xe=7680,Ze=35044,Qe=2e3;function $e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nt(){let e=tt(`canvas`);return e.style.display=`block`,e}var rt={};function it(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function at(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ot(...e){let t=e.join(` `);t in rt||(rt[t]=!0,z(...e))}function st(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},lt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ut=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dt=Math.PI/180,ft=180/Math.PI;function pt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ut[e&255]+ut[e>>8&255]+ut[e>>16&255]+ut[e>>24&255]+`-`+ut[t&255]+ut[t>>8&255]+`-`+ut[t>>16&15|64]+ut[t>>24&255]+`-`+ut[n&63|128]+ut[n>>8&255]+`-`+ut[n>>16&255]+ut[n>>24&255]+ut[r&255]+ut[r>>8&255]+ut[r>>16&255]+ut[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function mt(e,t){return(e%t+t)%t}function ht(e,t,n){return(1-n)*e+n*t}function gt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function _t(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vt(e,t){if(t.constructor===Float32Array)return e;let n=_t(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yt(e,t){if(t.constructor===Float32Array)return e;let n=_t(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}o=Symbol.iterator;var bt=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=bt,e.prototype.isVector2=!0;var xt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var H=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ct.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ct.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return St.copy(this).projectOnVector(e),this.sub(St)}reflect(e){return this.sub(St.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=H,t.prototype.isVector3=!0;var St=new H,Ct=new xt,U=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ot(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wt.makeScale(e,t)),this}rotate(e){return ot(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wt.makeRotation(-e)),this}translate(e,t){return ot(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=U,n.prototype.isMatrix3=!0;var wt=new U,Tt=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Et=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dt(){let e={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ot(e.r),e.g=Ot(e.g),e.b=Ot(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=kt(e.r),e.g=kt(e.g),e.b=kt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Je:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[qe]:{primaries:t,whitePoint:r,transfer:Je,toXYZ:Tt,fromXYZ:Et,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:Tt,fromXYZ:Et,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),e}var W=Dt();function Ot(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function kt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var At,jt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{At===void 0&&(At=tt(`canvas`)),At.width=e.width,At.height=e.height;let t=At.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=At}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ot(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ot(t[e]/255)*255):t[e]=Ot(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Mt=0,Nt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mt++}),this.uuid=pt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Pt(r[t].image)):e.push(Pt(r[t]))}else e=Pt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Pt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?jt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Ft=0,It=new H,Lt=class e extends lt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=M,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ft++}),this.uuid=pt(),this.name=``,this.source=new Nt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(It).x}get height(){return this.source.getSize(It).y}get depth(){return this.source.getSize(It).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null,Lt.DEFAULT_MAPPING=300,Lt.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var Rt=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=Rt,r.prototype.isVector4=!0;var zt=class extends lt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Lt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Nt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Bt=class extends zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vt=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ht=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ut=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Wt.setFromMatrixColumn(e,0).length(),i=1/Wt.setFromMatrixColumn(e,1).length(),a=1/Wt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kt,e,qt)}lookAt(e,t,n){let r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Jt.crossVectors(n,Xt),Jt.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Jt.crossVectors(n,Xt)),Jt.normalize(),Yt.crossVectors(Xt,Jt),r[0]=Jt.x,r[4]=Yt.x,r[8]=Xt.x,r[1]=Jt.y,r[5]=Yt.y,r[9]=Xt.y,r[2]=Jt.z,r[6]=Yt.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Wt.set(r[0],r[1],r[2]).length(),o=Wt.set(r[4],r[5],r[6]).length(),s=Wt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Gt.copy(this);let c=1/a,l=1/o,u=1/s;return Gt.elements[0]*=c,Gt.elements[1]*=c,Gt.elements[2]*=c,Gt.elements[4]*=l,Gt.elements[5]*=l,Gt.elements[6]*=l,Gt.elements[8]*=u,Gt.elements[9]*=u,Gt.elements[10]*=u,t.setFromRotationMatrix(Gt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=Ut,i.prototype.isMatrix4=!0;var Wt=new H,Gt=new Ut,Kt=new H(0,0,0),qt=new H(1,1,1),Jt=new H,Yt=new H,Xt=new H,Zt=new Ut,Qt=new xt,$t=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qt.setFromEuler(this),this.setFromQuaternion(Qt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER=`XYZ`;var en=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tn=0,nn=new H,rn=new xt,an=new Ut,on=new H,sn=new H,cn=new H,ln=new xt,un=new H(1,0,0),dn=new H(0,1,0),fn=new H(0,0,1),pn={type:`added`},mn={type:`removed`},hn={type:`childadded`,child:null},gn={type:`childremoved`,child:null},_n=class e extends lt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tn++}),this.uuid=pt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new $t,r=new xt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new U}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new en,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.multiply(rn),this}rotateOnWorldAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.premultiply(rn),this}rotateX(e){return this.rotateOnAxis(un,e)}rotateY(e){return this.rotateOnAxis(dn,e)}rotateZ(e){return this.rotateOnAxis(fn,e)}translateOnAxis(e,t){return nn.copy(e).applyQuaternion(this.quaternion),this.position.add(nn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(un,e)}translateY(e){return this.translateOnAxis(dn,e)}translateZ(e){return this.translateOnAxis(fn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?on.copy(e):on.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(sn,on,this.up):an.lookAt(on,sn,this.up),this.quaternion.setFromRotationMatrix(an),r&&(an.extractRotation(r.matrixWorld),rn.setFromRotationMatrix(an),this.quaternion.premultiply(rn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mn),gn.child=e,this.dispatchEvent(gn),gn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,e,cn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};_n.DEFAULT_UP=new H(0,1,0),_n.DEFAULT_MATRIX_AUTO_UPDATE=!0,_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=class extends _n{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yn={type:`move`},bn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sn={h:0,s:0,l:0},Cn={h:0,s:0,l:0};function wn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Tn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,W.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=W.workingColorSpace){return this.r=e,this.g=t,this.b=n,W.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=W.workingColorSpace){if(e=mt(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wn(i,r,e+1/3),this.g=wn(i,r,e),this.b=wn(i,r,e-1/3)}return W.colorSpaceToWorking(this,r),this}setStyle(e,t=Ke){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=xn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ot(e.r),this.g=Ot(e.g),this.b=Ot(e.b),this}copyLinearToSRGB(e){return this.r=kt(e.r),this.g=kt(e.g),this.b=kt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return W.workingToColorSpace(En.copy(this),e),Math.round(V(En.r*255,0,255))*65536+Math.round(V(En.g*255,0,255))*256+Math.round(V(En.b*255,0,255))}getHexString(e=Ke){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=W.workingColorSpace){W.workingToColorSpace(En.copy(this),t);let n=En.r,r=En.g,i=En.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=W.workingColorSpace){return W.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Ke){W.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,r=En.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(Cn);let n=ht(Sn.h,Cn.h,t),r=ht(Sn.s,Cn.s,t),i=ht(Sn.l,Cn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Tn;Tn.NAMES=xn;var Dn=class extends _n{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new H,kn=new H,An=new H,jn=new H,Mn=new H,Nn=new H,Pn=new H,Fn=new H,In=new H,Ln=new H,Rn=new Rt,zn=new Rt,Bn=new Rt,Vn=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),On.subVectors(e,t),r.cross(On);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){On.subVectors(r,t),kn.subVectors(n,t),An.subVectors(e,t);let a=On.dot(On),o=On.dot(kn),s=On.dot(An),c=kn.dot(kn),l=kn.dot(An),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,jn)!==null&&jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,jn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,jn.x),s.addScaledVector(a,jn.y),s.addScaledVector(o,jn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Rn.setScalar(0),zn.setScalar(0),Bn.setScalar(0),Rn.fromBufferAttribute(e,t),zn.fromBufferAttribute(e,n),Bn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Rn,i.x),a.addScaledVector(zn,i.y),a.addScaledVector(Bn,i.z),a}static isFrontFacing(e,t,n,r){return On.subVectors(n,t),kn.subVectors(e,t),On.cross(kn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),On.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Mn.subVectors(r,n),Nn.subVectors(i,n),Fn.subVectors(e,n);let s=Mn.dot(Fn),c=Nn.dot(Fn);if(s<=0&&c<=0)return t.copy(n);In.subVectors(e,r);let l=Mn.dot(In),u=Nn.dot(In);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Mn,a);Ln.subVectors(e,i);let f=Mn.dot(Ln),p=Nn.dot(Ln);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Nn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Pn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Pn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Mn,a).addScaledVector(Nn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Wn):Wn.fromBufferAttribute(r,t),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Gn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Gn.copy(e.boundingBox)),Gn.applyMatrix4(e.matrixWorld),this.union(Gn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qn),$n.subVectors(this.max,Qn),Kn.subVectors(e.a,Qn),qn.subVectors(e.b,Qn),Jn.subVectors(e.c,Qn),Yn.subVectors(qn,Kn),Xn.subVectors(Jn,qn),Zn.subVectors(Kn,Jn);let t=[0,-Yn.z,Yn.y,0,-Xn.z,Xn.y,0,-Zn.z,Zn.y,Yn.z,0,-Yn.x,Xn.z,0,-Xn.x,Zn.z,0,-Zn.x,-Yn.y,Yn.x,0,-Xn.y,Xn.x,0,-Zn.y,Zn.x,0];return!nr(t,Kn,qn,Jn,$n)||(t=[1,0,0,0,1,0,0,0,1],!nr(t,Kn,qn,Jn,$n))?!1:(er.crossVectors(Yn,Xn),t=[er.x,er.y,er.z],nr(t,Kn,qn,Jn,$n))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new H,new H,new H,new H,new H,new H,new H,new H],Wn=new H,Gn=new Hn,Kn=new H,qn=new H,Jn=new H,Yn=new H,Xn=new H,Zn=new H,Qn=new H,$n=new H,er=new H,tr=new H;function nr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){tr.fromArray(e,a);let o=i.x*Math.abs(tr.x)+i.y*Math.abs(tr.y)+i.z*Math.abs(tr.z),s=t.dot(tr),c=n.dot(tr),l=r.dot(tr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rr=new H,ir=new bt,ar=0,or=class extends lt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ar++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ze,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:_t(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix4(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyNormalMatrix(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.transformDirection(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yt(e,this.array):Math.round(e*t)}},sr=class extends or{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cr=class extends or{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lr=class extends or{constructor(e,t,n){super(new Float32Array(e),t,n)}},ur=new Hn,dr=new H,fr=new H,pr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ur.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(fr)),this.expandByPoint(dr.copy(e.center).sub(fr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mr=0,hr=new Ut,gr=new _n,_r=new H,vr=new Hn,yr=new Hn,br=new H,xr=class e extends lt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=pt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($e(e)?cr:sr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hr.makeRotationFromQuaternion(e),this.applyMatrix4(hr),this}rotateX(e){return hr.makeRotationX(e),this.applyMatrix4(hr),this}rotateY(e){return hr.makeRotationY(e),this.applyMatrix4(hr),this}rotateZ(e){return hr.makeRotationZ(e),this.applyMatrix4(hr),this}translate(e,t,n){return hr.makeTranslation(e,t,n),this.applyMatrix4(hr),this}scale(e,t,n){return hr.makeScale(e,t,n),this.applyMatrix4(hr),this}lookAt(e){return gr.lookAt(e),gr.updateMatrix(),this.applyMatrix4(gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vr.setFromBufferAttribute(n),this.morphTargetsRelative?(br.addVectors(this.boundingBox.min,vr.min),this.boundingBox.expandByPoint(br),br.addVectors(this.boundingBox.max,vr.max),this.boundingBox.expandByPoint(br)):(this.boundingBox.expandByPoint(vr.min),this.boundingBox.expandByPoint(vr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(vr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yr.setFromBufferAttribute(n),this.morphTargetsRelative?(br.addVectors(vr.min,yr.min),vr.expandByPoint(br),br.addVectors(vr.max,yr.max),vr.expandByPoint(br)):(vr.expandByPoint(yr.min),vr.expandByPoint(yr.max))}vr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)br.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(br));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)br.fromBufferAttribute(a,t),o&&(_r.fromBufferAttribute(e,t),br.add(_r)),r=Math.max(r,n.distanceToSquared(br))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new or(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new bt,p=new bt,m=new bt,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new or(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)br.fromBufferAttribute(e,t),br.normalize(),e.setXYZ(t,br.x,br.y,br.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new or(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sr=new H,Cr=new H,wr=new U,Tr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sr.subVectors(n,t).cross(Cr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Sr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wr.getNormalMatrix(e),r=this.coplanarPoint(Sr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Er=0,Dr=class extends lt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=pt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xe,this.stencilZFail=Xe,this.stencilZPass=Xe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Tr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new bt().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Or=new H,kr=new H,Ar=new H,jr=new H,Mr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Or.copy(this.origin).addScaledVector(this.direction,t),Or.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){kr.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),jr.copy(this.origin).sub(kr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ar),o=jr.dot(this.direction),s=-jr.dot(Ar),c=jr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(kr).addScaledVector(Ar,d),f}intersectSphere(e,t){if(e.radius<0)return null;Or.subVectors(e.center,this.origin);let n=Or.dot(this.direction),r=Or.dot(Or)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Or)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,ce=ee-N*M,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=ne*(le*D+P*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nr=class extends Dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Tn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pr=new Ut,Fr=new Mr,Ir=new pr,Lr=new H,Rr=new H,zr=new H,Br=new H,Vr=new H,Hr=new H,Ur=new H,Wr=new H,Gr=class extends _n{constructor(e=new xr,t=new Nr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Hr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Vr.fromBufferAttribute(s,e),a?Hr.addScaledVector(Vr,r):Hr.addScaledVector(Vr.sub(t),r))}t.add(Hr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(i),Fr.copy(e.ray).recast(e.near),Ir.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Ir,Lr)===null||Fr.origin.distanceToSquared(Lr)>(e.far-e.near)**2)||(Pr.copy(i).invert(),Fr.copy(e.ray).applyMatrix4(Pr),(n.boundingBox===null||Fr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=qr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=qr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=qr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=qr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Kr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Wr.copy(s),Wr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Wr);return l<n.near||l>n.far?null:{distance:l,point:Wr.clone(),object:e}}function qr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Rr),e.getVertexPosition(c,zr),e.getVertexPosition(l,Br);let u=Kr(e,t,n,r,Rr,zr,Br,Ur);if(u){let e=new H;Vn.getBarycoord(Ur,Rr,zr,Br,e),i&&(u.uv=Vn.getInterpolatedAttribute(i,s,c,l,e,new bt)),a&&(u.uv1=Vn.getInterpolatedAttribute(a,s,c,l,e,new bt)),o&&(u.normal=Vn.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Vn.getNormal(Rr,zr,Br,t.normal),u.face=t,u.barycoord=e}return u}var Jr=class extends Lt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yr=new pr,Xr=new bt(.5,.5),Zr=new H,Qr=class{constructor(e=new Tr,t=new Tr,n=new Tr,r=new Tr,i=new Tr,a=new Tr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){return Yr.center.set(0,0,0),Yr.radius=.7071067811865476+Xr.distanceTo(e.center),Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Zr.x=r.normal.x>0?e.max.x:e.min.x,Zr.y=r.normal.y>0?e.max.y:e.min.y,Zr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$r=new Ut,ei=class e{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];$r.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Qr),n[e].setFromProjectionMatrix($r,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ti=class extends Lt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ni=class extends Lt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class extends Lt{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ii=class extends ri{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ai=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class e extends xr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lr(c,3)),this.setAttribute(`normal`,new lr(l,3)),this.setAttribute(`uv`,new lr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},si=class e extends xr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lr(p,3)),this.setAttribute(`normal`,new lr(m,3)),this.setAttribute(`uv`,new lr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function ci(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ui(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ui(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function li(e){let t={};for(let n=0;n<e.length;n++){let r=ci(e[n]);for(let e in r)t[e]=r[e]}return t}function ui(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function di(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:W.workingColorSpace}var pi={clone:ci,merge:li},mi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Dr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mi,this.fragmentShader=hi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ci(e.uniforms),this.uniformsGroups=di(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Tn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new bt().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Rt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_i=class extends gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vi=class extends Dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ge,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yi=class extends Dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xi(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Si=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ci=class extends Si{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:He,endingEnd:He}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ue:i=e,o=2*t-n;break;case We:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ue:a=e,s=2*n-t;break;case We:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wi=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ti=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ei=class extends Si{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ki(n,t,g,y,r);i[p]=Di(x,o,_,b,m)}return i}};function Di(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Oi(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ki(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Di(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Oi(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ai=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bi(t,this.TimeBufferType),this.values=bi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bi(e.times,Array),values:bi(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xi(e.settings)&&(n.settings={inTangents:bi(e.settings.inTangents,Array),outTangents:bi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ti(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ci(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ei(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case R:t=this.InterpolantFactoryMethodDiscrete;break;case ze:t=this.InterpolantFactoryMethodLinear;break;case Be:t=this.InterpolantFactoryMethodSmooth;break;case Ve:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return ze;case this.InterpolantFactoryMethodSmooth:return Be;case this.InterpolantFactoryMethodBezier:return Ve}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xi(this.settings)&&(ji(this.settings.inTangents,e),ji(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xi(this.settings)&&(Mi(this.settings.inTangents,e),Mi(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Be,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xi(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ji(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Mi(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ai.prototype.ValueTypeName=``,Ai.prototype.TimeBufferType=Float32Array,Ai.prototype.ValueBufferType=Float32Array,Ai.prototype.DefaultInterpolation=ze;var Ni=class extends Ai{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName=`bool`,Ni.prototype.ValueBufferType=Array,Ni.prototype.DefaultInterpolation=R,Ni.prototype.InterpolantFactoryMethodLinear=void 0,Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}};Pi.prototype.ValueTypeName=`color`;var Fi=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}};Fi.prototype.ValueTypeName=`number`;var Ii=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Li=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ii(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName=`quaternion`,Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Ai{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName=`string`,Ri.prototype.ValueBufferType=Array,Ri.prototype.DefaultInterpolation=R,Ri.prototype.InterpolantFactoryMethodLinear=void 0,Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}};zi.prototype.ValueTypeName=`vector`;var Bi=new H,Vi=new xt,Hi=new H,Ui=class extends _n{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bi,Vi,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bi,Vi,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Bi,Vi,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bi,Vi,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new H,Gi=new bt,Ki=new bt,qi=class extends Ui{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ft*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ft*2*Math.atan(Math.tan(dt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Gi,Ki),t.subVectors(Ki,Gi)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=class extends Ui{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yi=-90,Xi=1,Zi=class extends _n{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qi(Yi,Xi,e,t);r.layers=this.layers,this.add(r);let i=new qi(Yi,Xi,e,t);i.layers=this.layers,this.add(i);let a=new qi(Yi,Xi,e,t);a.layers=this.layers,this.add(a);let o=new qi(Yi,Xi,e,t);o.layers=this.layers,this.add(o);let s=new qi(Yi,Xi,e,t);s.layers=this.layers,this.add(s);let c=new qi(Yi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qi=class extends qi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},$i=`\\[\\]\\.:\\/`,ea=RegExp(`[\\[\\]\\.:\\/]`,`g`),ta=`[^\\[\\]\\.:\\/]`,na=`[^`+$i.replace(`\\.`,``)+`]`,ra=`((?:WC+[\\/:])*)`.replace(`WC`,ta),ia=`(WCOD+)?`.replace(`WCOD`,na),aa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ta),oa=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ta),sa=RegExp(`^`+ra+ia+aa+oa+`$`),ca=[`material`,`materials`,`bones`,`map`],la=class{constructor(e,t,n){let r=n||ua.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ua=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ea,``)}static parseTrackName(e){let t=sa.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ca.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ua.Composite=la,ua.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ua.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ua.prototype.GetterByBindingType=[ua.prototype._getValue_direct,ua.prototype._getValue_array,ua.prototype._getValue_arrayElement,ua.prototype._getValue_toArray],ua.prototype.SetterByBindingTypeAndVersioning=[[ua.prototype._setValue_direct,ua.prototype._setValue_direct_setNeedsUpdate,ua.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ua.prototype._setValue_array,ua.prototype._setValue_array_setNeedsUpdate,ua.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ua.prototype._setValue_arrayElement,ua.prototype._setValue_arrayElement_setNeedsUpdate,ua.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ua.prototype._setValue_fromArray,ua.prototype._setValue_fromArray_setNeedsUpdate,ua.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function da(e,t,n,r){let i=fa(r);switch(n){case j:return e*t;case ne:case re:return e*t/i.components*i.byteLength;case ie:case ae:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case M:case oe:return e*t*4/i.components*i.byteLength;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ne:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Pe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case F:case Fe:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Le:case I:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Re:case L:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fa(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function pa(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ma(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},K={common:{diffuse:{value:new Tn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Tn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new Tn(0xffffff)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},ha={basic:{uniforms:li([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:li([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Tn(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:li([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Tn(0)},specular:{value:new Tn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:li([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new Tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:li([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new Tn(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:li([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:li([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:li([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:li([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:li([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:li([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:li([K.common,K.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:li([K.lights,K.fog,{color:{value:new Tn(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};ha.physical={uniforms:li([ha.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new Tn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new Tn(0)},specularColor:{value:new Tn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var ga={r:0,b:0,g:0},_a=new Ut,va=new U;va.set(-1,0,0,0,1,0,0,0,1);function ya(e,t,n,r,i,a){let o=new Tn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Gr(new oi(1,1,1),new gi({name:`BackgroundCubeMaterial`,uniforms:ci(ha.backgroundCube.uniforms),vertexShader:ha.backgroundCube.vertexShader,fragmentShader:ha.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_a.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(va),l.material.toneMapped=W.getTransfer(i.colorSpace)!==Ye,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Gr(new si(2,2),new gi({name:`BackgroundMaterial`,uniforms:ci(ha.background.uniforms),vertexShader:ha.background.vertexShader,fragmentShader:ha.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=W.getTransfer(i.colorSpace)!==Ye,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ga,fi(e)),n.buffers.color.setClear(ga.r,ga.g,ga.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ba(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function xa(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sa(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ca(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Tr,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wa=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ti(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oi(5,5,5),i=new gi({name:`CubemapFromEquirect`,uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Gr(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new Zi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ta=256,Ea=3,Da=20,Oa=256,ka=16,Aa=3,ja=new H,Ma=new Tn,Na=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zi(1,10,null),this._boxMesh=new Gr(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ja}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ma));let h=new Zi(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ba(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=za(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ta,gt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ta:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pa(e,!1,!1),n=Math.log2(e)-Ea;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pa(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ba()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=za()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ia(),this._integrationMaterial=La());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ka);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Aa)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Oa*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ra());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Pa(e,t,n){return new wa(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:qe,depthBuffer:n})}function Fa(e,t,n){return new gi({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ia(){return Fa(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oa}u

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
	`)}function La(){return Fa(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ka}},`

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
	`)}function Ra(){return Fa(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Da}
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
	`)}function za(){return Fa(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ba(){return Fa(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Va(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new wa(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Na(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Na(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ha(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ua(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?cr:sr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Wa(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ga(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ka(e,t,n){let r=new WeakMap,i=new Rt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Vt(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new bt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function qa(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ja={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ya(e,t,n,r,i,a){let o=new Bt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xr;u.setAttribute(`position`,new lr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lr([0,2,0,0,2,0],2));let d=new _i({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Gr(u,d),p=new Ji(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Bt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new Bt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ri(t,n),a===!0&&(l.format=N,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},W.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ja[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Xa=new Lt,Za=new ri(1,1),Qa=new ii(1),$a=new Vt,eo=new Ht,to=new ti,no=[],ro=[],io=new Float32Array(16),ao=new Float32Array(9),oo=new Float32Array(4);function so(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=no[i];if(a===void 0&&(a=new Float32Array(i),no[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function co(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function lo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function uo(e,t){let n=ro[t];n===void 0&&(n=new Int32Array(t),ro[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function po(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(co(n,t))return;e.uniform2fv(this.addr,t),lo(n,t)}}function mo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(co(n,t))return;e.uniform3fv(this.addr,t),lo(n,t)}}function ho(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(co(n,t))return;e.uniform4fv(this.addr,t),lo(n,t)}}function go(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(co(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),lo(n,t)}else{if(co(n,r))return;oo.set(r),e.uniformMatrix2fv(this.addr,!1,oo),lo(n,r)}}function _o(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(co(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),lo(n,t)}else{if(co(n,r))return;ao.set(r),e.uniformMatrix3fv(this.addr,!1,ao),lo(n,r)}}function vo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(co(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),lo(n,t)}else{if(co(n,r))return;io.set(r),e.uniformMatrix4fv(this.addr,!1,io),lo(n,r)}}function yo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(co(n,t))return;e.uniform2iv(this.addr,t),lo(n,t)}}function xo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(co(n,t))return;e.uniform3iv(this.addr,t),lo(n,t)}}function So(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(co(n,t))return;e.uniform4iv(this.addr,t),lo(n,t)}}function Co(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(co(n,t))return;e.uniform2uiv(this.addr,t),lo(n,t)}}function To(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(co(n,t))return;e.uniform3uiv(this.addr,t),lo(n,t)}}function Eo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(co(n,t))return;e.uniform4uiv(this.addr,t),lo(n,t)}}function Do(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Oo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Do(Za):Xa,n.setTexture2D(t||a,i)}function ko(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||eo,i)}function Ao(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Do(Qa):to,n.setTextureCube(t||a,i)}function jo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||$a,i)}function Mo(e){switch(e){case 5126:return fo;case 35664:return po;case 35665:return mo;case 35666:return ho;case 35674:return go;case 35675:return _o;case 35676:return vo;case 5124:case 35670:return yo;case 35667:case 35671:return bo;case 35668:case 35672:return xo;case 35669:case 35673:return So;case 5125:return Co;case 36294:return wo;case 36295:return To;case 36296:return Eo;case 35678:case 36198:case 36298:case 36306:case 35682:return Oo;case 35679:case 36299:case 36307:return ko;case 35680:case 36300:case 36308:case 36293:return Ao;case 36289:case 36303:case 36311:case 36292:return jo}}function No(e,t){e.uniform1fv(this.addr,t)}function Po(e,t){let n=so(t,this.size,2);e.uniform2fv(this.addr,n)}function Fo(e,t){let n=so(t,this.size,3);e.uniform3fv(this.addr,n)}function Io(e,t){let n=so(t,this.size,4);e.uniform4fv(this.addr,n)}function Lo(e,t){let n=so(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ro(e,t){let n=so(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function zo(e,t){let n=so(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Bo(e,t){e.uniform1iv(this.addr,t)}function Vo(e,t){e.uniform2iv(this.addr,t)}function Ho(e,t){e.uniform3iv(this.addr,t)}function Uo(e,t){e.uniform4iv(this.addr,t)}function Wo(e,t){e.uniform1uiv(this.addr,t)}function Go(e,t){e.uniform2uiv(this.addr,t)}function Ko(e,t){e.uniform3uiv(this.addr,t)}function qo(e,t){e.uniform4uiv(this.addr,t)}function Jo(e,t,n){let r=this.cache,i=t.length,a=uo(n,i);co(r,a)||(e.uniform1iv(this.addr,a),lo(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Do(Za):Xa;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Yo(e,t,n){let r=this.cache,i=t.length,a=uo(n,i);co(r,a)||(e.uniform1iv(this.addr,a),lo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||eo,a[e])}function Xo(e,t,n){let r=this.cache,i=t.length,a=uo(n,i);co(r,a)||(e.uniform1iv(this.addr,a),lo(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Do(Qa):to;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Zo(e,t,n){let r=this.cache,i=t.length,a=uo(n,i);co(r,a)||(e.uniform1iv(this.addr,a),lo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||$a,a[e])}function Qo(e){switch(e){case 5126:return No;case 35664:return Po;case 35665:return Fo;case 35666:return Io;case 35674:return Lo;case 35675:return Ro;case 35676:return zo;case 5124:case 35670:return Bo;case 35667:case 35671:return Vo;case 35668:case 35672:return Ho;case 35669:case 35673:return Uo;case 5125:return Wo;case 36294:return Go;case 36295:return Ko;case 36296:return qo;case 35678:case 36198:case 36298:case 36306:case 35682:return Jo;case 35679:case 36299:case 36307:return Yo;case 35680:case 36300:case 36308:case 36293:return Xo;case 36289:case 36303:case 36311:case 36292:return Zo}}var $o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mo(t.type)}},es=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qo(t.type)}},ts=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ns=/(\w+)(\])?(\[|\.)?/g;function rs(e,t){e.seq.push(t),e.map[t.id]=t}function is(e,t,n){let r=e.name,i=r.length;for(ns.lastIndex=0;;){let a=ns.exec(r),o=ns.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rs(n,l===void 0?new $o(s,e,t):new es(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ts(s),rs(n,e)),n=e}}}var as=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);is(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function os(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ss=37297,cs=0;function ls(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var us=new U;function ds(e){W._getMatrix(us,W.workingColorSpace,e);let t=`mat3( ${us.elements.map(e=>e.toFixed(4))} )`;switch(W.getTransfer(e)){case Je:return[t,`LinearTransferOETF`];case Ye:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function fs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ls(e.getShaderSource(t),r)}return i}function ps(e,t){let n=ds(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ms={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function hs(e,t){let n=ms[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var gs=new H;function _s(){return W.getLuminanceCoefficients(gs),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gs.x.toFixed(4)}, ${gs.y.toFixed(4)}, ${gs.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function vs(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(xs).join(`
`)}function ys(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function bs(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xs(e){return e!==``}function Ss(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ws=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ts(e){return e.replace(ws,Es)}function Es(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ts(n)}var Ds=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Os(e){return e.replace(Ds,ks)}function ks(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function As(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var js={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ms(e){return js[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ns={302:`ENVMAP_MODE_REFRACTION`};function Ps(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ns[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Fs={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Is(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Fs[e.combine]||`ENVMAP_BLENDING_NONE`}function Ls(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ms(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Ps(n),d=Is(n),f=vs(n),p=ys(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xs).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xs).join(`
`),g.length>0&&(g+=`
`)):(h=[As(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(xs).join(`
`),g=[As(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:hs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,ps(`linearToOutputTexel`,n.outputColorSpace),_s(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(xs).join(`
`)),o=Ts(o),o=Ss(o,n),o=Cs(o,n),s=Ts(s),s=Ss(s,n),s=Cs(s,n),o=Os(o),s=Os(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=os(i,i.VERTEX_SHADER,v),x=os(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fs(i,b,`vertex`),n=fs(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new as(i,m),w=bs(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ss)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cs++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Rs=0,zs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bs(e),t.set(e,n)),n}},Bs=class{constructor(e){this.id=Rs++,this.code=e,this.usedTimes=0}};function Vs(e){return e===1030||e===37490||e===36285}function Hs(e,t,n,r,i,a){let o=new en,s=new zs,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ha[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:W.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Vs(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&W.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&W.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ha[t];n=pi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ls(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Us(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ws(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ks(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ws),r.length>1&&r.sort(t||Gs),i.length>1&&i.sort(t||Gs)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function qs(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ks,e.set(t,[i])):n>=r.length?(i=new Ks,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Js(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new Tn};break;case`SpotLight`:n={position:new H,direction:new H,color:new Tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new Tn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new Tn,groundColor:new Tn};break;case`RectAreaLight`:n={color:new Tn,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Ys(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Xs=0;function Zs(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Qs(e){let t=new Js,n=Ys(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new Ut,o=new Ut;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Zs);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Xs++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function $s(e){let t=new Qs(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ec(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new $s(e),t.set(n,[a])):r>=i.length?(a=new $s(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var tc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nc=`uniform sampler2D shadow_pass;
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
}`,rc=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ic=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ac=new Ut,oc=new H,sc=new H;function cc(e,t,n){let r=new Qr,i=new bt,a=new bt,o=new Rt,s=new vi,c=new yi,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:tc,fragmentShader:nc}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new xr;g.setAttribute(`position`,new or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Gr(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Bt(i.x,i.y,{format:ie,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ri(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new wa(i.x),d.map.depthTexture=new ii(i.x,C)):(d.map=new Bt(i.x,i.y),d.map.depthTexture=new ri(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),oc.setFromMatrixPosition(l.matrixWorld),e.position.copy(oc),sc.copy(e.position),sc.add(rc[t]),e.up.copy(ic[t]),e.lookAt(sc),e.updateMatrixWorld(),n.makeTranslation(-oc.x,-oc.y,-oc.z),ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ac,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new Bt(i.x,i.y,{format:ie,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function lc(e,t){function n(){let t=!1,n=new Rt,r=null,i=new Rt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Tn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Rt().fromArray(ie),se=new Rt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function we(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function L(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function R(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Tn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:L,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:R}}function uc(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new bt,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tt(`canvas`)}function D(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Je:W.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),le(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function le(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let pe={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},me={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Ae(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);ge(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===N,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ye(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=da(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=da(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=je(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=je(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ae(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);ge(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===N,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=je(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,De(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=De(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)we(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(i.__webglFramebuffer[0],t,0):we(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(i.maxSamples,e.samples)}function Oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ke(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(W.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Oe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ge(c,a),Se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function dc(e,t){function n(n,r=``){let i,a=W.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var fc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pc=`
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

}`,mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ai(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gi({vertexShader:fc,fragmentShader:pc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gr(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hc=class extends lt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new mc,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new bt,T=null,E=null,D=new qi;D.viewport=new Rt;let k=new qi;k.viewport=new Rt;let A=[D,k],j=new Qi,ee=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new bn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new bn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new bn,x[e]=t),t.getHandSpace()};function re(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,ne=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?N:te,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Bt(d.textureWidth,d.textureHeight,{format:M,type:v,depthTexture:new ri(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Bt(f.framebufferWidth,f.framebufferHeight,{format:M,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(ee!==j.near||ne!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,ne=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),se(e,j,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ft*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new qi,o.layers.enable(n),o.viewport=new Rt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ai,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let P=new pa;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},gc=new Ut,_c=new U;_c.set(-1,0,0,0,1,0,0,0,1);function vc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,fi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(gc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_c),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function yc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var bc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xc=null;function Sc(){return xc===null&&(xc=new Jr(bc,16,16,ie,T),xc.name=`DFG_LUT`,xc.minFilter=h,xc.magFilter=h,xc.wrapS=u,xc.wrapT=u,xc.generateMipmaps=!1,xc.needsUpdate=!0),xc}var Cc=class{constructor(e={}){let{canvas:t=nt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([oe,ae,re]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,k=null,A=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,N=null,ne=null,ie=null,se=null;this._outputColorSpace=Ke;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Rt,pe=new Rt,me=null,he=new Tn(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Rt(0,0,_e,ve),Ce=new Rt(0,0,_e,ve),we=!1,Te=new Qr,Ee=new ei,De=!1,Oe=!1,ke=new Ut,Ae=new H,je=new Rt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,R,ze,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Xe,Ze,$e,et,tt,rt,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),B(`WebGLRenderer: `+e.message),e}function ot(){Ie=new Ha(F),Ie.init(),tt=new dc(F,Ie),Le=new Sa(F,Ie,e,tt),I=new lc(F,Ie),Le.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ne=F.createFramebuffer(),ie=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Ga(F),L=new Us,R=new uc(F,Ie,I,L,Le,tt,Re),ze=new Va(M),Be=new ma(F),rt=new ba(F,Be),Ve=new Ua(F,Be,Re,rt),He=new qa(F,Ve,Be,rt,Re),Ze=new Ka(F,Le,R),Je=new Ca(L),Ue=new Hs(M,ze,Ie,Le,rt,Je),We=new vc(M,L),Ge=new qs,qe=new ec(Ie),Xe=new ya(M,ze,I,He,p,s),Ye=new cc(M,He,Le),at=new yc(F,Re,Le,I),$e=new xa(F,Ie,Re),et=new Wa(F,Ie,Re),Re.programs=Ue.programs,M.capabilities=Le,M.extensions=Ie,M.properties=L,M.renderLists=Ge,M.shadowMap=Ye,M.state=I,M.info=Re}m!==1009&&(ee=new Ya(m,t.width,t.height,o,r,i));let ct=new hc(M,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ct.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,F.clearBufferiv(F.COLOR,0,b))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Xe.dispose(),Ge.dispose(),qe.dispose(),R.dispose(),L.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),rt.dispose(),at.dispose(),Ue.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,_t),ct.removeEventListener(`sessionend`,vt),yt.stop()};function lt(e){e.preventDefault(),it(`WebGLRenderer: Context Lost.`),te=!0}function ut(){it(`WebGLRenderer: Context Restored.`),te=!1;let e=Re.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;ot(),Re.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function dt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){V(e),L.remove(e)}function V(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Be.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),De===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=qe.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),De===!0&&Je.setGlobalState(this.clippingPlanes,t),N!==null&&Ye.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),k=j.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new pa;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,ct.setAnimationLoop(e),e===null?yt.stop():yt.start()},ct.addEventListener(`sessionstart`,_t),ct.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;N!==null&&N.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=ee!==null&&(P===null||n)&&ee.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),k=qe.get(e,j.length),k.init(t),k.state.textureUnits=R.getTextureUnits(),j.push(k),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Qe,t.reversedDepth),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),w=Ge.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,M.sortObjects)}bt(e,t,0,M.sortObjects),w.finish(),N!==null&&N.updateLights(k.state.lightsArray),M.sortObjects===!0&&w.sort(be,xe),Ne=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ne&&Xe.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Je.beginShadows();let i=k.state.shadowsArray;if(Ye.render(i,e,t),De===!0&&Je.endShadows(),(r&&ee.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);Ne&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(w,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Ne&&Xe.render(e),xt(w,e,t)}P!==null&&le===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),rt.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(k=j[j.length-1],R.setTextureUnits(k.state.textureUnits),De===!0&&Je.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,N!==null&&N.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=He.update(e),a=e.material;a.visible&&w.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,je.z,s,t)}}else a.visible&&w.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),De===!0&&Je.setGlobalState(M.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Bt(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:W.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(he),ge=M.getClearAlpha(),ge<1&&M.setClearColor(0xffffff,.5),M.clear(),Ne&&Xe.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),De===!0&&Je.setGlobalState(M.clippingPlanes,r),Ct(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,U(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(he,ge),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&U(o,t,n,s,l,c)}}function U(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ue.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),Ot(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=as.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=Me),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:W.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=k.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?Et(r,t,i,s,h):Tt(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(I.useProgram(C.program)&&(w=!0,T=!0,E=!0),r.id!==ue&&(ue=r.id,T=!0),w||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(F,`projectionMatrix`,e.projectionMatrix),D.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&D.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&D.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&D.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&D.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){D.setOptional(F,i,`bindMatrix`),D.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(D.setOptional(F,i,`batchingTexture`),D.setValue(F,`batchingTexture`,i._matricesTexture,R),D.setOptional(F,i,`batchingIdTexture`),D.setValue(F,`batchingIdTexture`,i._indirectTexture,R),D.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Sc()),T){if(D.setValue(F,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&At(O,E),a&&r.fog===!0&&We.refreshFogUniforms(O,a),We.refreshMaterialUniforms(O,r,ye,ve,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}as.upload(F,Dt(v),O,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(as.upload(F,Dt(v),O,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(F,`center`,i.center),D.setValue(F,`modelViewMatrix`,i.modelViewMatrix),D.setValue(F,`normalMatrix`,i.normalMatrix),D.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,C),at.bind(n,C)}}return C}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ne),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Mt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await st(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ie),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=W._getDrawingBufferColorSpace(e),t.unpackColorSpace=W._getUnpackColorSpace()}},wc={kai:[{intro:[[`kai`,`KAI`,`My lunch, Spike. Give it back, my mom made that.`,``,`angry`],[`spike`,`SPIKE`,`That bag is tonight's tribute for the Blackout, courier.`,``,`smug`],[`kai`,`KAI`,`That's my mom's fried rice. Not tribute. Give it back!`,``,`angry`]],mid:[[`kai`,`KAI`,`Two waves just to steal one lunch bag?`,``,`shock`],[`spike`,`SPIKE`,`Every shop in this city pays. So do you!`,``,`angry`]],boss:[[`warden`,`WARDEN`,`Little courier. This rooftop is mine, I've seized your bag.`,``,`smug`],[`kai`,`KAI`,`The only thing I'm seizing is your face. Right now.`,``,`angry`]],clear:[[`warden`,`WARDEN`,`Ugh... I already sent the bag down... to the alley below...`,``,`hurt`],[`kai`,`KAI`,`The alley. Wait for me, fried rice. Don't go cold yet.`,``,`happy`]]},{intro:[[`kai`,`KAI`,`This whole dark alley, just to ambush one courier?`,``,`shock`],[`cobra`,`COBRA`,`We get paid per punch. Your lunch is the bonus.`,``,`smug`],[`kai`,`KAI`,`Fine. Then earn your bonus yourself.`,``,`angry`]],mid:[[`cobra`,`COBRA`,`He's still standing?! Call the others!`,``,`shock`],[`kai`,`KAI`,`Call them. I'm just warming up.`,``,`smug`]],boss:[[`cutter`,`CUTTER`,`Kai, right? Your bag's at the dock warehouse. I just guard this alley.`,``,`smug`],[`kai`,`KAI`,`Move, guard. Or I'll park you in a trash can.`,``,`angry`]],clear:[[`cutter`,`CUTTER`,`The old dock warehouse... Warden holds the key...`,``,`hurt`],[`kai`,`KAI`,`Warden again. He still owes me a second round.`,``,`angry`]]},{intro:[[`warden`,`WARDEN`,`I only store seized goods. Don't hit a man on overtime.`,``,`smug`],[`kai`,`KAI`,`I'm on overtime too. Difference is, my lunch isn't seized goods.`,``,`smug`],[`warden`,`WARDEN`,`Then take it yourself. Watch out, Kai!`,``,`angry`]],mid:[[`kai`,`KAI`,`A warehouse this big, all seized from ordinary people?`,``,`shock`],[`gorate`,`GORATE`,`Including your lunch, courier. And soon, you.`,``,`angry`]],boss:[[`warden`,`WARDEN`,`Round two, courier. This time I'm not playing.`,``,`angry`],[`kai`,`KAI`,`Good. Because now I'm really hungry.`,``,`angry`]],clear:[[`warden`,`WARDEN`,`The bag... I loaded it on the last train... bound for the Landlord's dojo...`,``,`hurt`],[`kai`,`KAI`,`The last train hasn't left yet. Run, Kai, run!`,``,`shock`]]},{intro:[[`kai`,`KAI`,`The last train is still here. Mom's bag is on board.`,``,`angry`],[`cutter`,`CUTTER`,`Ticket or excuse, courier? This platform is closed to you.`,``,`smug`],[`kai`,`KAI`,`My excuse is simple: that lunch is almost breakfast.`,``,`angry`]],mid:[[`kai`,`KAI`,`This platform never ends. Which end is the train?!`,``,`shock`],[`bruno`,`BRUNO`,`At the far end, kid. Through me first.`,``,`smug`]],boss:[[`cutter`,`CUTTER`,`Us again, Kai. That train leaves any minute.`,``,`smug`],[`kai`,`KAI`,`Then move fast. I have to catch that train.`,``,`angry`]],clear:[[`cutter`,`CUTTER`,`Get on... this train stops at the dojo... the Landlord is waiting...`,``,`hurt`],[`kai`,`KAI`,`Good. Let him wait. I'm bringing the bill.`,``,`smug`]]},{intro:[[`landlord`,`THE LANDLORD`,`You rode the last train for one bag. Pathetic.`,``,`smug`],[`kai`,`KAI`,`There's my mom's soft-boiled egg inside. This is honor.`,``,`angry`],[`landlord`,`THE LANDLORD`,`Then let's finish before the egg cooks through.`,``,`angry`]],mid:[[`kai`,`KAI`,`Your men are running out, Landlord. Come down and face me.`,``,`smug`],[`landlord`,`THE LANDLORD`,`Bold words, little courier.`,``,`angry`]],boss:[[`landlord`,`THE LANDLORD`,`This bag is a symbol. This city pays tribute, or the lights go out.`,``,`angry`],[`kai`,`KAI`,`This city just wants dinner in peace. Starting with me.`,``,`angry`]],clear:[[`landlord`,`THE LANDLORD`,`Beaten... by a courier... and a pack of fried rice...`,``,`hurt`],[`kai`,`KAI`,`The bag is back. The egg... still soft-boiled. Perfect.`,``,`happy`]]}],kaiEnding:[[`kai`,`KAI`,`The bag made it home. Shift over, Mom. I'm coming home.`,``,`happy`],[`kai`,`KAI`,`Tomorrow night? Let the Blackout work overtime thinking about me.`,``,`smug`]],vex:[{intro:[[`vex`,`VEX`,`I used to guard this rooftop for the Blackout. Tonight I burn their road down.`,``,`angry`],[`spike`,`SPIKE`,`The traitor dares return? Cutter holds your family's debt book, Vex.`,``,`smug`],[`vex`,`VEX`,`That forged debt threatens my sister Rara. I burn that book tonight.`,``,`angry`]],mid:[[`spike`,`SPIKE`,`She knows all our moves!`,``,`shock`],[`vex`,`VEX`,`I taught you. You forgot to study.`,``,`smug`]],boss:[[`warden`,`WARDEN`,`Vex. This rooftop is no longer your place.`,``,`angry`],[`vex`,`VEX`,`My place is wherever that book is hidden, Warden.`,``,`angry`]],clear:[[`warden`,`WARDEN`,`The book... I took it to the alley... Cutter has it now...`,``,`hurt`],[`vex`,`VEX`,`Cutter. Old friend. This gets personal.`,``,`sad`]]},{intro:[[`vex`,`VEX`,`This alley was my territory. I know every corner.`,``,`smug`],[`cobra`,`COBRA`,`Do you remember how we swarm traitors?`,``,`smug`],[`vex`,`VEX`,`I remember. I taught you. Shame you're slow students.`,``,`smug`]],mid:[[`cobra`,`COBRA`,`Why is she getting faster?!`,``,`shock`],[`vex`,`VEX`,`Because Rara is waiting at home. Move.`,``,`angry`]],boss:[[`cutter`,`CUTTER`,`Vex. We were a team once. Now you're the gang's fugitive.`,``,`sad`],[`vex`,`VEX`,`The team ended when you made my family collateral, Cutter.`,``,`angry`]],clear:[[`cutter`,`CUTTER`,`I moved the book to Warden's warehouse... Vex, I'm sorry...`,``,`hurt`],[`vex`,`VEX`,`Keep your sorry. Prove it later, if you dare.`,``,`sad`]]},{intro:[[`warden`,`WARDEN`,`Vex. Your family's debt book is safe in my warehouse. Negotiate?`,``,`smug`],[`vex`,`VEX`,`I negotiate with a katana, Warden. You taught me that.`,``,`angry`],[`warden`,`WARDEN`,`Then don't blame your teacher.`,``,`angry`]],mid:[[`vex`,`VEX`,`All these seized goods... from people you extorted.`,``,`sad`],[`gorate`,`GORATE`,`And you used to help collect them, Vex.`,``,`smug`]],boss:[[`warden`,`WARDEN`,`That book keeps Rara safe. Think again.`,``,`angry`],[`vex`,`VEX`,`Rara is safe when that forged book burns. Begin, Warden.`,``,`angry`]],clear:[[`warden`,`WARDEN`,`The book... I loaded it on the last train... to the Landlord's dojo...`,``,`hurt`],[`vex`,`VEX`,`That train hasn't left. I can still board it.`,``,`angry`]]},{intro:[[`vex`,`VEX`,`The last train is still here. The book is on board.`,``,`angry`],[`cutter`,`CUTTER`,`Rara is safe as long as you obey, Vex. Go home.`,``,`smug`],[`vex`,`VEX`,`Wrong. Rara is safe when that book burns.`,``,`angry`]],mid:[[`bruno`,`BRUNO`,`Little Vex, brave enough to fight her own gang now.`,``,`smug`],[`vex`,`VEX`,`This gang abandoned me first, Bruno.`,``,`sad`]],boss:[[`cutter`,`CUTTER`,`Leave this platform, Vex. Last time I ask nicely.`,``,`angry`],[`vex`,`VEX`,`You were never nice, Cutter. That's the problem.`,``,`angry`]],clear:[[`cutter`,`CUTTER`,`Get on, Vex... this train goes to the dojo... the Landlord knows you're coming... Forgive me.`,``,`hurt`],[`vex`,`VEX`,`Apology accepted. Now let me finish this.`,``,`smug`]]},{intro:[[`landlord`,`THE LANDLORD`,`You return, my student. Family debt isn't paid with fists.`,``,`smug`],[`vex`,`VEX`,`The debt is forged, and you forged it. This is my resignation.`,``,`angry`],[`landlord`,`THE LANDLORD`,`Let's see who still stands when the lights go out.`,``,`angry`]],mid:[[`vex`,`VEX`,`I used to fear you. Now I just pity you.`,``,`sad`],[`landlord`,`THE LANDLORD`,`Pity doesn't pay debts, Vex.`,``,`angry`]],boss:[[`landlord`,`THE LANDLORD`,`This book is your family's life. One more step and I burn it.`,``,`angry`],[`vex`,`VEX`,`Burn it. That was my plan all night.`,``,`smug`]],clear:[[`landlord`,`THE LANDLORD`,`You... are truly free now, Vex...`,``,`hurt`],[`vex`,`VEX`,`The debt book burns. Rara is free. I am free.`,``,`happy`]]}],vexEnding:[[`vex`,`VEX`,`I'm coming home, Rara. Tonight our lights stay on.`,``,`happy`],[`vex`,`VEX`,`The Blackout is finished. My new shift: protecting my own family.`,``,`smug`]]},Tc=new URL(`bg-rooftop-CE2ekgyB.webp`,import.meta.url).href,Ec=new URL(`bg-alley-DcwRJzgC.webp`,import.meta.url).href,Dc=new URL(`bg-warehouse-lZ_HYSE3.webp`,import.meta.url).href,Oc=new URL(`key-art-C_pLvOc7.webp`,import.meta.url).href,kc=new URL(`kai-CH3ur5xe.webp`,import.meta.url).href,Ac=new URL(`spike-eir5wUuG.webp`,import.meta.url).href,jc=new URL(`cobra-CQCq0QkU.webp`,import.meta.url).href,Mc=new URL(`gorate-Ds_bj_RV.webp`,import.meta.url).href,Nc=new URL(`warden-B91YCXJb.webp`,import.meta.url).href,Pc=new URL(`cutter-BqOtuQNW.webp`,import.meta.url).href,Fc=new URL(`landlord-CJkwKfRU.webp`,import.meta.url).href,Ic=new URL(`vex-p-TvVeXJ.webp`,import.meta.url).href,Lc=new URL(`bruno-5S6oCXfd.webp`,import.meta.url).href,Rc=new URL(`ibu-CY-szM6D.webp`,import.meta.url).href,zc=new URL(`rara-DsZJg0C5.webp`,import.meta.url).href,Bc=new URL(`bg-subway-DI6fazKn.webp`,import.meta.url).href,Vc=new URL(`bg-dojo-LSlHa3vA.webp`,import.meta.url).href,Hc=`data:image/webp;base64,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`,Uc=`data:image/webp;base64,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`,Wc=`data:image/webp;base64,UklGRkIFAABXRUJQVlA4WAoAAAAQAAAA9QAALwAAQUxQSFYAAAABYNg2kqL03/QxM/1HxATgLTIEBMlFZAAh6NIcKjjZhOeWJ7qzAaJPayGijproGrHWam4Rv/8fhVh3IOq4w5le+PcJNY1mbQKt3uHSjhpRsHvhWQD9CFZQOCDGBAAAUBkAnQEq9gAwAD5ZJo5FI6Ihm6meJDgFhKbTlYg+N288sFgH1D3xvg2aHZx+wD4k7hPnoej/yMSuIuBwHyv3NVq/xrLSNMrRFHyu9TJSISYnbbvPOh4w7xQyy8pvZitg1ItdH/GBwnAa/YE6EI8ZDSBgpYUGvkCpoxK785g7shM+BWfqyRdnUBljuo/dkaEvyoNOcFlck+3Rw5S0rDJfzk93Zp2MAsxdWXrNlOJfsZz8cNn5poQOFjtp/x/cxAAoUIDtszI/0X4/8Qdl9VxxAnNddAD+/uJr6h8H7aXJh+0QUqf7njW2/syKQuq5VAQAkd0RuwaLQ94xxg8LJssKHATKm28U6+Sup7l9nVtoy+XBtS3ZWZNA7D3f5+hZXrjv8oHFMlnab6Q58VvdYnmj83tuEuMj012IKvXw5ytfL2aVP2kXzrdKH+Hq46VY0xggYDx0JHxc6cskR/J8CHrmHkHyveGMY6ZIxWhyZzsjFdQxeUPumsesY6I/ZFWLC3c/PSadZhITTV48yw7UgvgN7SAzhnmzBXA3j0/x3eX/x3eX8F2zYgDAJ5HL/o5Iup5rcMUbSiZfBBzxv+1HZlT17HqjoDB4X67v6/UKqvAAADk7hqyC95hoDscV+aChGUK6NukmtDvkJIxaGfHfRSgypqDD/w9AhluBhJZXYjIJDsGUFEtc6nV4E/VdXzCyAt980UxeehZefiNdGYdhpu4j8oNk3Jax4P9Ni97nwY4iNYgZv38dG1XMcmtEIp0cSMJF0lHNXBJ700Y0o8i13xLd7yEQ7dGMQTQflJNaf+S6Nv1BWeAVOSjmEfv1D64NXlkwpAS5mhYL6eel8c+ahkCMlqG5YkbAJT/s04EMYj9H3Fes22qNcMU4o/mLd4mDxjjTzFA77CJerj+QN7Gzu3Xe0JYW9dhc/g2r0EzCT4s2E1GUjVyjvGdbBbSsE+D/DNwnYI8CPJm9jZnXdb+P9UKOPQQYCySQxD5QxebTY1bfM2kVjjPoWMaNdzKOBOIsK7n0uYDxpLHS7zTURmSu/SlB9pHpwcdEeYb8v6fkEoL4Jj55YyKmPXtO66B8rzbnmInUpNExaOEiLUz+RtW3Lt6RjS/zpGRiUski5iJ0j0Jjg2oEFyM+RcevWEVpSR9a5huuuOZntJafpCOAKbL1Ceph/KI8nrvN9XYdyqm9Xs764Rk8uM04H87NyJruKzTMKj29VxR7CVSRaBBtK15dSBQNlmVDaYx3i8cPE3H5La6SOcyffpuqt2/K+cQPXPfCNN2KxE5fDF/xFquMI9Ksp3dAQ8B+XSt2Y18np5IVqfxbZd/kfa5E7YJbk8j9R/IfZoe0Kdwi4/e8i47cPiqzAW5Kpv2D3TmrSkzWxL1w5lWgGtmsDNs3TL/ehrhDjCHn7aWGj99R/5o6C6YH22llhbApa3b+aNZtD861mM+K+dVew9N5XtHMtrIK8OELXPy3fGzdTLPc4uDCsn5lKCyeLp8Eg7NJ5iNfjLMxHUxDa17PP/kz15DYPybpNUMBqCF0xfu9n04RFIqk7veKalgtJQLE8TwPwnxbPdC3bwKQWjmBHulPGjg+MtgOHarDAO4DqKjd1wt2d08hrcuCmjwj2OkfpNF26EAAAA==`,Gc=`data:image/webp;base64,UklGRhQFAABXRUJQVlA4WAoAAAAQAAAA7QAAPwAAQUxQSEAAAAABYNhIUpvtv2lyxiZDREwAgSJzvlvkTNIxIT7qHw870UyiebcsopnE8//zf8fH3j4E7snsTULSiY+v/io6GQUBVlA4IK4EAADQGgCdASruAEAAPlUijkUjoiGaa+fMOAVEtLberzLl9+C2qnggTf1cChipkHmo40Ydv3Ia5vae3Pbq8OXryTBxJPcKDaC78lkEFgxjYjby7qXiugK1pk0OxlHbnmqeFI99hu2b0hS4oaNgVZgY2bsSBLjxjxvdA2WaZBlBnUeiyX1beU5+c6TbHZPM82I4JgT179uj/QE0aJlRXiQvUyyyyywQn3R3eQeaDdsuJDRA9axWhvejddSpth63kQmucYrEkD+s/xLL3DFHN66APaiwielg53eOTj1x2EsfeZAAAP73tQqf9fNm24wHmriA8tn6kM2D/XFeyIgUD8VpqzU9v+YLvTrz6ieJYW/25/ayq0p5geI+BriLO4kvrGm782yhL/i7rwRnMu9GtgibsopUv+PZTeMEG0BWeobBir1XVPtHy+/3qXqeWld6WfbTm8Y0pFbMw3cIQjyMFkXBXwwDVNufocuwCB4VFUGUX2i9nhP0nWfdC5QZ/OxBF//At+YoonJZlTlFaZeyxZf/+R7sC+Se10U/cRcV9XRT5IIWepUMQG91WSBRIeEhCdJT7gmA+Pe7Kj0NE6FcDGSEa7qr0/+gEaG0mqGk8r82dHrVVjS8Bs6lXOs6jXntxr/7x7tZin9YGXA2fCL+XTzPA2+GaqiVqCeUfF2xGDBUNrgspbaOchzzrhD4Ev29njfpxoh4bhkGNHF4p6haqs91Wa+8oTTbig3ixU1I5Gdi1SN5CLwYeBo0IhIVqMGAf+XrlFHH/bEZbacTDaDfoFI6Dq7/4C+4RCJIFaIGfYYDV4bRrdWIz1a12XZWomokKaiFJY+96OFpwitkjPJorXtkgPlDwnX2hJE4egUd+FxrtED+3O0SE6e4xDnbFpVKtPxfBL1rO4CLOQevo0ZCax8rjV/sd12Sbi5eQbtpa45RhQWjVA08VtmcsVmunoLWqL4tWhrVUnEOupbVg1qtS6D3dA5xC1t0y6AV/xJ+bt/EL0O5H0k2siSuMXBbFxR1ZoLoTiv/PpKnYZIATKqpln5hqbV69SWLQgGO5LEfnN9OJ0sCk8AOoLV+MAA39o3v8dEfSuW8JpytAhds/a0dxxRBeCL1UvW+R+qxPVTAig/aWulvRJXJAkXC26hBhcz9rJgImMuX7t4W4468ySfM2D6D5efqTXsEd3u7xLp9PJ6VK00o/SBfO//mdhX/8/nGAxYjY3UObFonzKdkNXaJ4M/BGeCZvvH1Ihx0KIWkMxlUQK0zeBSp7ffT3fyXEIwuvloBDHPMEL7UY9tG/iCH7GejIOgv3cXhcOjC9GDu3qAsOOqlxMvFpjVydkevVW+BpB5swwAffhbvnPBeXl8Uj40fHJ4p2mO8yAO+H4Jkeln3rmy1B5yJ/47cylpsBCidrcHz2IfTXZYQvzukbm/7byKZGB092YjobOzUBbt5Ytv5WrcAGBGnxGPmdKeb6JEmi5lrtce9vyVIcNZ6w8/zpRvbkn1zmTZzXu/W1qbzd8wVEfPH6NehaG2vbovmHjkvavRdiYKgzHbDyU3hOJvaaueFCRSHN2qN3Hc8wfZb/iMZ5OA+pSnGjnYQvyIMtYu+kVgA`,Kc=new URL(`chain-DmjrjPfB.webp`,import.meta.url).href,qc=`data:image/webp;base64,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`,Jc=`data:image/webp;base64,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`,Yc=`data:image/webp;base64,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`,Xc=`data:image/webp;base64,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`,Zc=`data:image/webp;base64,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`,Qc=`data:image/webp;base64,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`,$c=`data:image/webp;base64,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`,el=new URL(`lunchbag-DIS5oSMC.webp`,import.meta.url).href,tl=new URL(`book-DG3LAkCM.webp`,import.meta.url).href,nl=new URL(`parcel--9FWwAvm.webp`,import.meta.url).href,rl=`data:image/webp;base64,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`,il=`data:image/webp;base64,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`,al=`data:image/webp;base64,UklGRr4DAABXRUJQVlA4WAoAAAAQAAAA/wAASgAAQUxQSFUAAAABYNg2kqL03/QzQ44vIiYAmcOFSC4ZDYO/1eINcNWqHO4wRK5Vf2QO63JW0z/8gT+4YPC3NIQ/iH/4g/gHnQOD91RgyPiSfpaVHvY6o/TDmZo4v+QDAFZQOCBCAwAAMBYAnQEqAAFLAD5hLJJFpCUhl8mkMFAGBLE3bq8MMdyM3O2sDjq9F8zehb0AbcTzO/tB+qvvfdIB0qXoAdMX+4gNcXy8IIm0xXLkTRixp9qzHM+5RwY7YmL0dTgibZLopJ3zzrMPvF/+sTY/wJ3vU7+hPN2V11tM4CQp7ZYT543GdWkjXO4uX9aoDk08+Czj90JL9ADQXBhoiRkcuhk5nivjpua1+HhlKY+BV2VtYrR721o1CTNrH1vwAP79NmgAB1caaAQCcLqt2mxvwU1Q2C2w4IUJpMbVz0ai08eNFRx03nLTMcYcZBLCGB8o/TKIFWbPhCRGRJqX/z+HbAzJc/vFPxpzVBhTNsdGfXu+xO6t6urmKDnSDAT5zG2122vx0JfZuojYXN8tAfS5f9wqM0tfzdpyRt9urdPzAAAIY5uNuVcuRYW5TIfqBdTdMJ80xdVnBfmBGICwA4EJzTumdf8OvnJFhQ5NONBxKlBTp7/5xh9fUL765Zbh6IbL/3ZWRCbCX7u3zb+L0MTC+TqnXoqcf+6cRLyCew2pHb5wvJ3VuxidPW6/62QVB7UqDjA9Sd28KgtVu2fzUM9r8QScHw0SQGmNk/EdUDlWQ2+uA/cQsoy3ayh4aVqPanzyJfXVv3oHdjyA9699uVHrABTr+vQbAFTOysELSkXyJWprS97ISVL9IgPn8o9rO4Z2f0r66sS9zowBQvhd1iyiVBT/UTYEzl18zfeD9A4gAtAWa1InevQexnL89li4yihI5fpyBz0e6Qd/O+zB2+qEY4y/jiuJ+MZOcETnomfOUucFGN3nXy2miFTxCWXJbSkU3eBPo8qWSMSvaGwHPVh1QQ//W0VHSDJhAl9bzxoiKvROJDTLkANsPSN5chrPAGyf4Ay4mPG0+crPkNrrRSh/s+7faGOsOj495uTKtWWKWUoLO8Cehhw0qiPKbXwP2CAdorK/FiuyUB1/SMDUP0LwdlTGM7Gta0L1X0N2XnaMS8us7+g3ol7RpjsUBsyBKHjmCCIipPKDwoE8XiAOCp63Te/Sg9fPz2gFNiMSx2yAgi9DlwnAZI0BMHzILkGiW1IK2Bv+gfewkdl+hs2XaPynflN5tgAA`,ol=`data:image/webp;base64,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`,sl=new URL(`kai-xBT4_GTs.webp`,import.meta.url).href,cl=new URL(`spike-DIOnuTdK.webp`,import.meta.url).href,ll=new URL(`cobra-DZUKqQy0.webp`,import.meta.url).href,ul=new URL(`vex-AHaqZc8v.webp`,import.meta.url).href,dl=new URL(`gorate-Di6_Ig9r.webp`,import.meta.url).href,fl=new URL(`bruno-BU9oG6NT.webp`,import.meta.url).href,pl=new URL(`warden-d7rJWkv5.webp`,import.meta.url).href,ml=new URL(`cutter-C83GFJbT.webp`,import.meta.url).href,hl=new URL(`landlord-ChooPOo1.webp`,import.meta.url).href,gl=new URL(`kai-b-ColZg7cJ.webp`,import.meta.url).href,_l=new URL(`kai-a-CTtyrR5r.webp`,import.meta.url).href,vl=new URL(`kai-c-Br8H1FYs.webp`,import.meta.url).href,yl=new URL(`vex-b-CvrHi9tC.webp`,import.meta.url).href,bl=new URL(`vex-a-CPcPsBvw.webp`,import.meta.url).href,xl=new URL(`vex-c-DRhSeR1G.webp`,import.meta.url).href,Sl=new URL(`kai-rwVWFlzS.webp`,import.meta.url).href,Cl=new URL(`spike-B78tDUmN.webp`,import.meta.url).href,wl=new URL(`cobra-BpZ5IJV4.webp`,import.meta.url).href,Tl=new URL(`gorate-BaoNlKKi.webp`,import.meta.url).href,El=new URL(`vex-6BXysdhF.webp`,import.meta.url).href,Dl=new URL(`bruno-BMZMQCEJ.webp`,import.meta.url).href,Ol=new URL(`warden-BPLJQN60.webp`,import.meta.url).href,kl=new URL(`cutter-CxhMkHtP.webp`,import.meta.url).href,Al=new URL(`landlord-DW6PWG5M.webp`,import.meta.url).href,jl=`data:image/webp;base64,UklGRpATAABXRUJQVlA4WAoAAAAQAAAA/wAA/wAAQUxQSBMBAAABDzD/ERECbrVtrRs4Sp3vCKzgDVjLHXgCrUTnViOwgemsgO/vAP/5PuEcI/o/AeajsYgn7UUWY1WRiXISkcBIwto9E0vYNxaE2nC4KG2coeWOpW1ghVY7DjZ3wiDJCGm+Ph8ByVZhIVG0juYhWeUghbZX+RepqAIkq/wQO1qiZVWAFJWH7Gn1rMIQwoo6Gc/SFrQNbaI51i1tO9zEu6CZAYzOQ2ZVgFSVQPY6iyiqO0hW3SwQSbWFGNWE2avMEJV1ObOueMLayz0p+8oSVvKs6PeKBcQYXqYlhQVFmukFg640k1vu5SqtBW5umWGiND0utQRXz8bC5s6CNsGEFXsOlXphlEwrPRllP1xVWNC//7+qAgBWUDggVhIAADBTAJ0BKgABAAE+MRiKRCIhoRHLJIwgAwSzt3C6/Wh6lZreE1xF4H5PoonYh+a+3H4M+rn88+wB+m/+l6rf7Y+on9jP2A95b0j+gf/IP9J1i/oNeXJ+3nwy/tl+z/s1f/bOIP5L2jf1X8WPNPwdeRva31McZfThqU/Jvtt+c/Mr8t/iz/aeBfwx/uvUC/IP5r/i/zP/u3wD/Af7vtxdU/zXoC+yX0P/Zf3394P8V6UH+f6J/Xv2Af5L/Qf89+b/ra+D75L7AX85/s3+2/v37k/6f6W/67/zf6X/Nfsp7kv0L/I/9H/Uf475BP5R/Sf9R/fP8x/7P8j/////953sp/b72LP1U+/8XyxhH7mM3pI8HYn3/ZbwxNhZlGxtuJ0KLK2VdsQMWJv4y4RH8bo2FrpdZH5AnbT2pYY+KDvL3rkOyXHysZjarKUVYmKQFau0o8KU0WVsrVTFu93jacViWh21QZsQQaGQRfghpCg6/EPzNhYCkcBt4jM+yZwcHFpklufVKCHtZWsKb+wDWJAp3SRBvXKMv4Jrxdd9i0JCERtDM0UUh5EeuEi//xHfJuZ3BJsZ4Pcslq/FZSG9jq1C8itmdifnn37ZaJzLBVL+J1ybA3NDZdkHR6xROn7FY33m0Qx1PrO/BcnPEG6Ce0I4RXBVKRTEfH5vmogvLM7Eymfdfn/1c4P1oXN9HPSf6dPrJ1CXyS6+WQc0yi/b6JYp30vv9IlmaAf3YC88gUyNSQE7E5DhvoDvXsp0Ucssoo+o4N+AP8ZCZUVLtALKJ2zttoBJPLQyd1jD2BCiytlhLojUXF0vWVszsgJ2QE7ICdkBOyAnZATsgJ2QE7ICdkBOyAnZATsgJ2QE7ICdkBOyAnZATsgJ2QE7ICdkBOyAnZATsgEgAP7/7llNH5iewHMBLgK4YHwG/mI5csPk2Rk1dp9iwaLbL4OwHB2T8F8yf4sP4u60/zwHZPzEsR+KnqHTNivXUxlCkR2dUd+tSbeC4e0pxd3Mf65aHDn2VvMAdyBUUL/U8QvGvsZ+h8TtvdaKP0yTm6Ip7GggUl3VisCn0x3J16btdz/lDULVzVH82Qsb2xN5r/yTzg7/Glm9pk7hb2G9AvxxmciXvJmrqx0tGeBIKhPTMCv//enQNHr7alih1S+w98DiPqN+JMXuqfB34+Fct9/iJLNHW3K+/r+DJUfHkNozSbEo8hNczFaM/6zux9GxwMXlpTCylle7Nd309n6yWLB95PPjhaUozzFJ4LARmqGmZTKmOxwA89+AP9WbcWJ8uym+f8ARpjh+2NRnRCfvUCd9lEKxbILXESuXcTf+WjMEM+Gty86WQc2LeVRWV+0BnbjTq/LLs12wu7lwzo7dyHtnHKTigi3M8Vrrfn8rDMr8tnEidpC2d80XVATvwZi10w+LK0ePC+QKybVkAb2jo5T9HD80490AzMxdScYkC2lcMaikIPSeaGckZUT5V4Jg2/l6qsMVelUlSmyJWIrk5D2UH8855GCG4efTvymyaKHNmZ5q6LMaUBXpgafyULij2ZHdItH860/DFDfLd9JAcHFXGdpcDCBy8rjj2V5+hruEY5mSacypogahjnWloZGWh6QjPMddIB79ebugszrh0xJdA7QBrY9V1dkWG4Kp08PNj9mP54GSVS51zK/9L76YdWWqx3+oHBJGtPtZrH8cRiYkXyhQkpuy9PbYnqGhQwsgc2R+vm/cCfr/qI0HbZrGIbZ67uFGPvyntaaa3zxnPszDRsn2Gl1006jo41xqBJyWZtFs3UK9MVE0N+7CTwYkkbQu3SBZa66+YeYmh81NQjYf/ekE4Dykf4DJY0om+x/bDq9s8q+xkXiPAWXMp+89ASZT+rHsnD2DTVO5AfiO8tPXG5C7PyVCSucfIgGH9wGXVfwgf4lm9g400Ig1hLmY4/s+1bWJ3KR2Dl18MTqR7bwbGcI+eRaCO6/o+O1GwqE83wDxJEXd/Vtcggq3QzmReaE4IaHmphdHpqqzOwMH/X23x0TLZ23zmArL7ExtsFQzayolndkUf4fL4QnXu5gIj3oOFTq4r3MAdtqaxb2AZ+ve28GSOb+WqlaO+xUuxkQEYGMLVumksLMb646EB9nn8zjjBVM+ziVOHxsZjlxMOg4l/Zd8qsjfRqAH0N330QyuMXCIj5pJeCLNrf2szbSyMdaCKCRXJ3zT6yMjJgXZv3oXiMD2bz9Fqn/+ozX+4bAl3BSbsFcoP0u93NmpALojuRm/jqcYHN9baiTfTL8kPLMohyoD5PceeZxu0uU1QDabs+PYgM57oF+Xd7l6BDE3fuyeAWBBlIAJi0cBPj9+nW+tR7/HpoEikGsJVvHpMXPMinL8hyn0fEKCbZH56+RzCpOOcx5oAGIqTO79j8hB97pWtGJmULBdv1fPZqNf1pyJIrY112ubHzBlHHMyiC5jLC6efm4N4nnSAr3p+d/+SYnTpCpGufvH/L44RjOf0TdzV3CHv9Mjmo8K3NRunxY1bnDx4D5VqAvHIzvim7bGyIkSRdVB3T4+NbJWkCj0w3pgKEk0PuSft+D2fPPHWSRyEOzNz0cQM8MMkk5u5RR3PPHAVZcg4maYG7HShmTKEzT4mQuANJyByF9BofpcWom/YffZnKzOJ/jrs+DJVMQY1rLsYhODTc0I6x/9g9MvoQQ0YEM/l1OesAX7ZUU6PO7B1eTSDTR5x4bvmzmxF2dkRuCv8l72szcBVOpw4O1TwSbwwYnKpelgnL9Sno3g3Kiy4nnSjewQYZfyDH6Sry3QTUZFJas2U+78qZmpWqmFdaJtoqDRz1pf4BOEBXd44mPk5O2vBMBTQzf/8CYX//57SfctsEzjq6OzLeRK3dd9urn+zhFUcupMvqSEUU6JjQq3zptO/R6jxMpSLe9tRs5d5OJeNUHUJikBUWolo0mJEEfiZtpVkFk7jNXnufaxC9gqFGrFLPWVbRa4Vd/1vpODmZ91vfM5BIbB2bJvQi2megArgH2Klmc5f2QENbrjm5q/JZ90/3P2fJP/6zXq8LzjLTaT3clN/2c4XnnD+FBYuXY3G5n54kvt7en3jhxREmVu8Y523vj4q3ae4UiFyERNTlEuMKnNDUfMq26WiSfZQW5CWJ5gQrOSbmY/9nUgwD2sAMp5LegulaN7wTjJDnp7oFEKTBL0jR9yMglOTczhKyHu0xpjDOt5lT7+OhnHIHF28D3YFDpUO2T+0XSGzndr6N0h8QwW4GJSt3D8IJ3lp//TL3yEG9xCpWHz9u4QlhClmU/5QcDIdrAGBuJfJ+0uVHzyLrz/glN4KPgLAPLOoZfCM0FbkFq5mq37zDTy/77mXn/Yv2I/m/69P4opLi68HCrT3JN5GOl0QnlhbysnBwbNwXjO8O6vG/NNvs12oufaDIcVhJPVX1wNMngPeJw9siLv0pp+7AKPsdOCTRTklibLmOZ8Ti9sMkArfD3kmQjqHQuIDzODpJtR9MzkdFGZeIA4kBU4+i/C6TWLOnpqhhBWUHT+drXghrqEzMqGJvmYpJq87zdecpXx4TWAZBwEkGJudmtM6h7I8d+Qa4bW9kEnPTqSAR2f4MGcvPZtim1vtGJ1VOK5V4ihKQLyToSKdv68jX3Rp+v4fiqYsi9r2TRv0E5n2nqGQWMuoKL5R4GfoigV/QpvWQW9VPlngdk5zcLaeE+xhmlfEmDhRNfIpOtu5vVqZoqZv3v/Wr+qt4+r6EmvAy0Szw4Xj4Hc6aNYFzHIWLANK0hhLE0AgDvR68COMQ+N6MY07V9TbK9+Ovh2OaT8BkQOFta2WqmaKABdxxHV37P0jSp0pnVlPSNiLd1y18lb/vsHf4GwoSAWVokYMsKxp3mHj30PReO0M5KSsGUQilOSoGzdLI9o0xtU2VEhBY8cJvEgWGtX5YsRaMOBVnTXgKNrfLaG4S+awvjpyZm8INgKeqyyF9bN9+sfHqLwi23K08azpjQkjKVUfwah+hZAj1mFd80adO8PJXnHeb5gg4gg9L/VLMafkQBOjGwijbdxFQ2x+8lsh5YIxC8jxwtqYD+yi71C6lYwBJeVexg+6TsLTfKUnTjO6iH0wtR9Oy7CbSjT4xBhXlDwh0fBjTyUaIO5nrDJFBfNxvKAyhN/bnfM4vXSfZHY3TTXTIP7iqq8UExuA1hiUgtlHExRoQwBBaY652Vtr7k5MHIjqh0c9lVabPEef5tlMQd/DkuwqdbrEtkROSu9XpsYgGJO/y7R8upZ50wyfgUmuzvP2eP33mhvsvW8uGWk2t8JJCu+KaerbESHTg+jsEaeXQRUBJNaLbbua1WZE7fkUjj2TP5Aitnu0xXQc04Hq4nAM1fqkNxMafjH2hTJ66XRXpfo5u0gytloNgO/RGmjOM6guPGnJn7ep7t6E77rP3aLZHhnCk0+zWg9KQ7HK/8BENkXOkNBUuEpogutmiLkkyW9XE/CcCL/mTLu8QYhIytfyUQaG+E0QVWoAQgLoJCsBqzgckjvc5QkmnpyStoSwMQavELYQ5uO2UhEwP95TW4zbUi6E59iU5zpZvntL1+F1+kxxcJ7Z1NZ4QWphEwDfcYJTe/MQ/Vp7km/JE9zZviRECzfb/p/8iT826l04Z/TRfRZUQeneo3i2HuetmOQB9QeFHT/yDk4+zOUfU/35Yl8QWRiOnkBfobYxFfyIUaoeKm6LpULSzIsTVSbX6Liux7B9940/ewoRVjMD1hNx2+BRhAFgds/bBAFKV04tqJpdlToD7aVL8X7ky5rUj4UhscIq4kW0t8K/uZiOUB/mKcXDQtwNgIiuf/PlINKJkyisrI/iaH88Y8VJJCZp5jmufKVuQ67Rgn4M1jfhDTJPzrjaCDNwjpHmuAxBHTpfAf1dkU3X3/9T/CbMETVcTN2qoqUKrVkBHuRkMM9UJBcrZsBY7bAQKk9EBdjxk24CdsGxA4pFjLaMOTokGUpJsluy23/HP2fXr1txfy8C0SxrvDnOUUeP87URtbDzaH0TyhvarGfHU7HLV2Nc4FXB0eUC3F9rcnmjD+/YOWO6pmMR4Od0KATIJQl0KCVrNW2y9q1TIfNBxm3W1PMUkZpoowvzC6PD8kDzXxRrIkswFVW5D1UIVofXZGQFmNOhK9EsH2RAeNhvduuJykOtdShKfoK5yEFELktohdZUtZP2ujhNOi8ZWFuLVPGBH3HIZrcN8Jdf9scGw8pm+u2hm7Cs+0/jP2pSeIsikfCN7nZCW1xN8x2psoYmhqk/4tI7DKIrvjSESgf0LXFumzesUnW+DVxE+zXtnJRdGRlSmyWfNcDFS9qPzprZnjZR6GtUP57S751I+qC2srXDTr/M1HFLuVNhPdsm4eHoKR8wjmGMBBPs5Bl8F6XJHBZmupNeRr8WwasjaJrBtq/n/l6RGlRguEAYUBkHQoB8WQyj4l2Ec91L/vVKOBRKvBe32tMFbn8qkioZJDeGp/GggQFGsPreAsOvg+x1P5xYDaCQecfE+ccbHg00sBp/9G0uSQct87PzqNnx+obhbX8Pm+nBJYAPhoUM1+g3+eeHS/pdwF2DUuVWku4A2CuUZa07ZmFToFf6UDS0+b0IrICGJgTOJ22B5ex2ML3EeyxrM3SNMSclxFzj98s5qt0cOfz//CO9DOq+2ORwO9AdvvuQHrisu7QCRDX7xQmMYqJNLQduZijCXbt/zHFOfKqGJTO0zs9kTyxKveYmZqHhWsIr18/jXY0EWa28wh2kW3hoKsn1pSDRh+L6GtIwCuwUat5aqWcEOvWIlO+gV54p4u7Avf4+VZCFrNbEWf4Jhpas2ghEUZUtjSh48JF7EU1UM8YDAMuDp23SoAH+hW2KJ9AZ8wyDl69MWPxCVzVNsvl8LwCUHn9vxD0X8VgItQxgu/6B2SJWFCCJLKal5Yf/pE2NKSgntZnEj5KYjPaMmtqfF177mEQnWgWrTEKQyyjfG3auJZ2aNRLviOfpLXEnm6Dva8G8/KmvA6syj3vlsnl780go04cxoPf9TuBR0LYXfCa7/5BaE4rk6LoPtmz6Vx8q8Cgtj2vaN8vJ8MafUzy/Sg0HuDqJltDVqAoI+tOw6hEj0sX2UzMLItGskyXgWIgTH8WNbpqOGqpxOs3WH+SnK96iMae1RaOH/yglKDs6ueWDVyvn3c1S0BPRJMKYzvHpfiauoN3DD6Fcu2/Orz/Erm3boQJjM/2o2GTBhyg7vtlHP/+Q/lL+/tbjZR/jf2JmWkb5Ad/biC6cESmI1xmCfDeRFB0AAAAAAAAAAAAAAAA`,Ml=`data:image/webp;base64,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`,Nl=new URL(`spike-pHpVIgM9.webp`,import.meta.url).href,Pl=new URL(`cobra-DsCF8ff4.webp`,import.meta.url).href,Fl=new URL(`gorate-nHm3LUFo.webp`,import.meta.url).href,Il=new URL(`bruno-CI1k50aw.webp`,import.meta.url).href,Ll=new URL(`warden-D3yj1SPi.webp`,import.meta.url).href,Rl=new URL(`cutter-DMLirBu6.webp`,import.meta.url).href,zl=new URL(`landlord-CwZCFOjS.webp`,import.meta.url).href,Bl=new URL(`kai-COsngYCe.webp`,import.meta.url).href,Vl=new URL(`spike-BUZj6VT_.webp`,import.meta.url).href,Hl=new URL(`cobra-C2mZrvht.webp`,import.meta.url).href,Ul=new URL(`gorate-Br3gPts3.webp`,import.meta.url).href,Wl=new URL(`bruno-B8rFJWpJ.webp`,import.meta.url).href,Gl=new URL(`vex-xy3rq_Qz.webp`,import.meta.url).href,Kl=new URL(`warden-w1kHXpa7.webp`,import.meta.url).href,ql=new URL(`cutter-BBlDvkv5.webp`,import.meta.url).href,Jl=new URL(`landlord-BcoJxoDg.webp`,import.meta.url).href,Yl=new URL(`kai-C6ygQohH.webp`,import.meta.url).href,Xl=new URL(`vex-CnvKpv-5.webp`,import.meta.url).href,Zl=`modulepreload`,Ql=function(e,t){return new URL(e,t).href},$l={},eu={},tu=function(e){return e.pathname.endsWith(`.css`)},nu=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ru=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ql(t,n);let r=s(t),i=tu(r);return nu($l,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?eu[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Zl,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete eu[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(eu[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},iu=Object.assign({"./assets/music/alley.ogg":()=>ru(()=>import(`./alley-BBnUwKNa.js`).then(e=>e.default),[],import.meta.url),"./assets/music/boss.ogg":()=>ru(()=>import(`./boss-BoX9hb-G.js`).then(e=>e.default),[],import.meta.url),"./assets/music/dojo.ogg":()=>ru(()=>import(`./dojo-BpTVRypK.js`).then(e=>e.default),[],import.meta.url),"./assets/music/rooftop.ogg":()=>ru(()=>import(`./rooftop-D9Mq8yqi.js`).then(e=>e.default),[],import.meta.url),"./assets/music/station.ogg":()=>ru(()=>import(`./station-BgB6SBy_.js`).then(e=>e.default),[],import.meta.url),"./assets/music/warehouse.ogg":()=>ru(()=>import(`./warehouse-BaGcvxzK.js`).then(e=>e.default),[],import.meta.url)}),au={kai:Sl,spike:Cl,cobra:wl,gorate:Tl,vex:El,bruno:Dl,warden:Ol,cutter:kl,landlord:Al,ibu:jl,rara:Ml},ou=performance.now(),su=(e,t)=>{try{typeof window<`u`&&window.__bootProgress&&window.__bootProgress(e,t)}catch{}},cu=e=>{try{typeof window<`u`&&window.__bootFail&&window.__bootFail(e)}catch{}};su(12,`STARTING ENGINE…`);var lu=320,uu=180,du=1/60,q={ink:`#12121c`,bone:`#e8e0d0`,red:`#c03030`,gold:`#d8a43c`,concrete:`#4a4a58`,skin:`#e0a878`,skinD:`#b87a4e`,hair:`#f2ede2`,dark:`#23232f`,blue:`#31517a`,blueL:`#4a76a8`,brown:`#6e4a2f`,yellow:`#e0b83c`,grey:`#8a8a96`,green:`#3f7a4a`,teal:`#2f6e6a`,purple:`#5a3a6e`,white:`#ffffff`},J=e=>document.getElementById(e),Y=(e,t,n)=>Math.max(t,Math.min(n,e)),fu=(e,t,n)=>e+(t-e)*n,pu=(e,t)=>e+Math.random()*(t-e),mu=(e,t)=>Math.floor(pu(e,t+1)),hu=(e,t)=>Math.hypot(e.x-t.x,(e.y-t.y)*1.6),gu=J(`game`),_u;try{_u=new Cc({canvas:gu,antialias:!1,powerPreference:`default`,failIfMajorPerformanceCaveat:!1})}catch(e){throw cu(`WebGL cannot run in this browser: `+(e&&e.message||e)),e}_u.setPixelRatio(1),_u.setSize(lu*3,540,!1),gu.addEventListener&&gu.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),cu(`Graphics (WebGL) lost - device memory full. Close other tabs and try again.`)});var vu=new Dn;vu.background=new Tn(1777203);var yu=new Ji(0,lu,uu,0,-10,10);yu.position.z=5;function bu(){let e=Math.min(innerWidth/lu,innerHeight/uu),t=J(`stage`);t.style.width=Math.floor(lu*e)+`px`,t.style.height=Math.floor(uu*e)+`px`,t.style.fontSize=Math.max(7,Math.floor(uu*e/34))+`px`}addEventListener(`resize`,bu),bu();var xu=80,Su=96,Cu=16,wu=1280,Tu=768,Eu=document.createElement(`canvas`);Eu.width=wu,Eu.height=Tu;var Du=Eu.getContext(`2d`);Du.imageSmoothingEnabled=!1;var Ou={},ku=0,Au={kai:{skin:q.skin,hair:q.hair,top:q.red,bottom:q.dark,shoe:q.bone,bulk:1,hairStyle:`spike`},spike:{skin:q.skinD,hair:q.brown,top:q.blue,bottom:q.brown,shoe:q.dark,bulk:1.05,hairStyle:`mohawk`},cobra:{skin:q.skin,hair:q.ink,top:q.yellow,bottom:q.dark,shoe:q.red,bulk:.88,hairStyle:`bandana`},gorate:{skin:q.skinD,hair:q.ink,top:q.grey,bottom:q.dark,shoe:q.brown,bulk:1.45,hairStyle:`bald`},warden:{skin:q.skin,hair:q.ink,top:q.dark,bottom:q.ink,shoe:q.ink,bulk:1.2,hairStyle:`bald`,coat:!0},cutter:{skin:q.bone,hair:q.purple,top:q.purple,bottom:q.ink,shoe:q.bone,bulk:.85,hairStyle:`spike`},landlord:{skin:q.skinD,hair:q.grey,top:q.brown,bottom:q.concrete,shoe:q.ink,bulk:1.7,hairStyle:`flat`}},ju=[`idle0`,`idle1`,`idle2`,`idle3`,`walk0`,`walk1`,`walk2`,`walk3`,`walk4`,`walk5`,`punch1`,`punch2`,`punch3`,`kick`,`jump`,`hurt`,`down`,`grab`,`windup`,`swing`,`throw`,`block`,`dash`,`special`];function X(e,t,n,r,i,a){e.fillStyle=a,e.fillRect(Math.round(t),Math.round(n),Math.round(r),Math.round(i))}function Mu(e,t,n,r,i,a,o){e.strokeStyle=q.ink,e.lineWidth=a+3,e.lineCap=`round`,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke(),e.strokeStyle=o,e.lineWidth=a,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()}function Nu(e,t){let n=parseInt(e.slice(1),16);return`rgb(${Y((n>>16&255)*t,0,255)|0},${Y((n>>8&255)*t,0,255)|0},${Y((n&255)*t,0,255)|0})`}function Pu(e,t){let n={idle0:0,idle1:-1.5,idle2:-2,idle3:-1}[e]??0,r={hip:[40,58+n],sh:[43,36+n],head:[47,24+n],eF:[52,44+n],hF:[58,38+n],eB:[34,45+n],hB:[40,40+n],kF:[47,73],fF:[52,90],kB:[33,73],fB:[27,90],lean:3};if(e.startsWith(`walk`)){let t=e.slice(4)/6*Math.PI*2,n=Math.sin(t),i=Math.max(0,Math.cos(t));r.hip[1]+=Math.abs(Math.sin(t*2))*-1.5,r.sh[1]+=Math.abs(Math.sin(t*2))*-1.5,r.head[1]+=Math.abs(Math.sin(t*2))*-1.5,r.kF=[40+n*11,72-i*4],r.fF=[40+n*16,90-i*7],r.kB=[40-n*11,72-Math.max(0,-Math.cos(t))*4],r.fB=[40-n*16,90-Math.max(0,-Math.cos(t))*7],r.eF=[50-n*6,45],r.hF=[55-n*8,40],r.eB=[36+n*6,45],r.hB=[41+n*8,41]}return e===`punch1`&&(r.lean=7,r.sh=[46,36],r.head=[50,24],r.eF=[58,36],r.hF=[72,35],r.eB=[36,44],r.hB=[43,39],r.kF=[48,72],r.fF=[55,90],r.kB=[31,74],r.fB=[24,90]),e===`punch2`&&(r.lean=8,r.sh=[46,38],r.head=[50,26],r.eF=[57,42],r.hF=[71,43],r.eB=[35,42],r.hB=[42,36],r.kF=[47,73],r.fF=[54,90],r.kB=[30,73],r.fB=[23,90]),(e===`punch3`||e===`swing`)&&(r.lean=11,r.sh=[48,35],r.head=[53,23],r.eF=[60,31],r.hF=[75,28],r.eB=[34,46],r.hB=[38,52],r.kF=[49,71],r.fF=[58,90],r.kB=[29,75],r.fB=[20,90]),e===`kick`&&(r.lean=-6,r.sh=[38,35],r.head=[42,23],r.kF=[56,52],r.fF=[74,46],r.kB=[38,73],r.fB=[36,90],r.eF=[46,30],r.hF=[54,24],r.eB=[30,44],r.hB=[24,50]),e===`jump`&&(r.hip=[40,52],r.sh=[44,31],r.head=[48,19],r.kF=[50,64],r.fF=[46,76],r.kB=[32,66],r.fB=[26,76],r.eF=[53,24],r.hF=[60,16],r.eB=[34,38],r.hB=[28,44]),e===`hurt`&&(r.lean=-9,r.sh=[36,37],r.head=[38,24],r.eF=[48,30],r.hF=[56,22],r.eB=[28,32],r.hB=[20,26],r.kF=[46,73],r.fF=[52,90],r.kB=[30,73],r.fB=[24,90]),(e===`grab`||e===`throw`)&&(r.lean=8,r.sh=[46,36],r.head=[50,24],r.eF=[56,40],r.hF=[68,40],r.eB=[50,48],r.hB=[62,48],r.kF=[48,72],r.fF=[55,90],r.kB=[31,74],r.fB=[24,90]),e===`windup`&&(r.lean=-5,r.sh=[39,35],r.head=[43,23],r.eF=[50,24],r.hF=[44,12],r.eB=[32,45],r.hB=[38,40],r.kF=[47,72],r.fF=[53,90],r.kB=[31,74],r.fB=[25,90]),e===`block`&&(r.lean=1,r.eF=[52,40],r.hF=[54,30],r.eB=[46,46],r.hB=[50,36],r.kF=[46,73],r.fF=[51,90],r.kB=[32,73],r.fB=[26,90]),e===`dash`&&(r.lean=16,r.hip=[36,60],r.sh=[46,40],r.head=[52,30],r.kF=[48,72],r.fF=[58,88],r.kB=[26,70],r.fB=[14,84],r.eF=[54,48],r.hF=[62,54],r.eB=[38,50],r.hB=[30,58]),e===`special`&&(r.lean=6,r.sh=[45,34],r.head=[49,22],r.eF=[58,26],r.hF=[70,18],r.eB=[32,42],r.hB=[22,48],r.kF=[54,58],r.fF=[70,62],r.kB=[36,74],r.fB=[34,90]),r.hip[0]=40+(r.hip[0]-40)*t,r}function Fu(e,t,n,r,i){let a=r.bulk;if(i===`down`){Mu(e,t+16,n+84,t+38,n+80,11,r.bottom),Mu(e,t+20,n+88,t+42,n+86,10,Nu(r.bottom,.7)),X(e,t+10,n+82,9,6,r.shoe),X(e,t+13,n+86,9,5,r.shoe),Mu(e,t+36,n+81,t+56,n+79,15,r.top),Mu(e,t+50,n+80,t+64,n+88,7,r.skin),Mu(e,t+48,n+76,t+60,n+70,7,Nu(r.skin,.8)),e.fillStyle=q.ink,e.beginPath(),e.arc(t+62,n+76,10,0,7),e.fill(),e.fillStyle=r.skin,e.beginPath(),e.arc(t+62,n+76,8.5,0,7),e.fill(),X(e,t+56,n+66,13,6,r.hair),X(e,t+64,n+73,3,3,q.ink);return}let o=Pu(i,a),[s,c,l,u,d,f,p,m,h,g,_]=[o.hip,o.sh,o.head,o.eF,o.hF,o.eB,o.hB,o.kF,o.fF,o.kB,o.fB].map(e=>[t+e[0],n+e[1]]),v=Nu(r.top,.62),y=Nu(r.bottom,.65),b=Nu(r.skin,.78);Mu(e,...s,...g,11*a,y),Mu(e,...g,..._,10*a,y),X(e,_[0]-3,_[1]-4,13,6,Nu(r.shoe,.7)),Mu(e,...c,...f,10*a,v),Mu(e,...f,...p,8*a,b),e.fillStyle=b,e.beginPath(),e.arc(p[0],p[1],5,0,7),e.fill(),r.coat&&(e.fillStyle=q.ink,e.beginPath(),e.moveTo(c[0]-11*a,c[1]),e.lineTo(s[0]-16*a,n+88),e.lineTo(s[0]-2,n+88),e.lineTo(c[0]+2,c[1]+8),e.fill(),e.fillStyle=Nu(r.top,1.15),e.beginPath(),e.moveTo(c[0]-9*a,c[1]+2),e.lineTo(s[0]-13*a,n+86),e.lineTo(s[0]-3,n+86),e.lineTo(c[0],c[1]+8),e.fill());let x=13*a;if(e.fillStyle=q.ink,e.beginPath(),e.moveTo(c[0]-x-2,c[1]-4),e.lineTo(c[0]+x+2,c[1]-2),e.lineTo(s[0]+x*.8+2,s[1]+4),e.lineTo(s[0]-x*.8-2,s[1]+4),e.closePath(),e.fill(),e.fillStyle=r.top,e.beginPath(),e.moveTo(c[0]-x,c[1]-3),e.lineTo(c[0]+x,c[1]-1),e.lineTo(s[0]+x*.8,s[1]+3),e.lineTo(s[0]-x*.8,s[1]+3),e.closePath(),e.fill(),e.fillStyle=v,e.beginPath(),e.moveTo(c[0]-x,c[1]-3),e.lineTo(c[0]-x*.25,c[1]-2),e.lineTo(s[0]-x*.3,s[1]+3),e.lineTo(s[0]-x*.8,s[1]+3),e.closePath(),e.fill(),e.fillStyle=Nu(r.top,1.35),e.fillRect(c[0]+x*.45,c[1],3,s[1]-c[1]),e.fillStyle=q.dark,e.beginPath(),e.moveTo(c[0]-3,c[1]-2),e.lineTo(c[0]+6,c[1]-1),e.lineTo(c[0]+1,s[1]-4),e.closePath(),e.fill(),X(e,s[0]-x*.85,s[1]+1,x*1.7,5,q.ink),X(e,s[0]-2,s[1]+1,6,5,q.gold),Mu(e,...s,...m,12*a,r.bottom),Mu(e,...m,...h,11*a,Nu(r.bottom,1.12)),X(e,h[0]-3,h[1]-4,14,6,r.shoe),X(e,h[0]-3,h[1]-4,14,2,q.bone),e.fillStyle=q.ink,e.beginPath(),e.arc(l[0],l[1],11.5,0,7),e.fill(),e.fillStyle=r.skin,e.beginPath(),e.arc(l[0],l[1],10,0,7),e.fill(),X(e,l[0]+7,l[1]+1,5,5,r.skin),X(e,l[0]+4,l[1]-2,4,4,q.ink),X(e,l[0]+2,l[1]-6,7,2.5,q.ink),X(e,l[0]+5,l[1]+6,6,2,Nu(r.skin,.55)),X(e,l[0]-3,l[1]+1,4,5,Nu(r.skin,.85)),e.fillStyle=r.hair,r.hairStyle===`spike`){e.beginPath();let t=l[0],n=l[1];e.moveTo(t-11,n+2),e.lineTo(t-14,n-10),e.lineTo(t-6,n-6),e.lineTo(t-7,n-17),e.lineTo(t+1,n-9),e.lineTo(t+4,n-19),e.lineTo(t+8,n-9),e.lineTo(t+15,n-14),e.lineTo(t+12,n-4),e.lineTo(t+16,n+1),e.lineTo(t+8,n+1),e.lineTo(t-4,n-3),e.closePath(),e.fill()}else r.hairStyle===`mohawk`?(e.beginPath(),e.moveTo(l[0]-3,l[1]-8),e.lineTo(l[0]+1,l[1]-20),e.lineTo(l[0]+6,l[1]-19),e.lineTo(l[0]+7,l[1]-7),e.closePath(),e.fill()):r.hairStyle===`bandana`?(X(e,l[0]-11,l[1]-10,22,7,q.red),X(e,l[0]-11,l[1]-10,22,2,`#e05050`),Mu(e,l[0]-10,l[1]-6,l[0]-19,l[1]+4,4,q.red),Mu(e,l[0]-9,l[1]-4,l[0]-16,l[1]+8,3.5,Nu(q.red,.8)),X(e,l[0]+6,l[1]-9,5,5,q.bone)):r.hairStyle===`flat`?(X(e,l[0]-11,l[1]-12,22,8,r.hair),X(e,l[0]-11,l[1]-12,22,3,Nu(r.hair,1.3))):X(e,l[0]-6,l[1]-10,11,4,`rgba(255,255,255,.4)`);Mu(e,...c,...u,11*a,r.top),Mu(e,...u,...d,9*a,r.skin),e.fillStyle=q.ink,e.beginPath(),e.arc(d[0],d[1],6.5,0,7),e.fill(),e.fillStyle=r.skin,e.beginPath(),e.arc(d[0],d[1],5.2,0,7),e.fill(),X(e,d[0]+1,d[1]-4,2,3,Nu(r.skin,.7)),X(e,d[0]+4,d[1]-3,2,3,Nu(r.skin,.7)),[`punch3`,`swing`,`kick`,`special`].includes(i)&&(e.strokeStyle=`rgba(232,224,208,.85)`,e.lineWidth=3,e.beginPath(),e.arc(t+44,n+44,34,-.9,.5),e.stroke(),e.strokeStyle=`rgba(216,164,60,.7)`,e.lineWidth=2,e.beginPath(),e.arc(t+44,n+44,39,-.7,.35),e.stroke())}for(let[e,t]of Object.entries(Au))for(let n of ju){let r=ku%Cu,i=Math.floor(ku/Cu);Fu(Du,r*xu,i*Su,t,n),Ou[e+`:`+n]={col:r,row:i},ku++}function Iu(e,t){let n=ku%Cu,r=Math.floor(ku/Cu);t(Du,n*xu,r*Su),Ou[e]={col:n,row:r},ku++}Iu(`bat`,(e,t,n)=>{Mu(e,t+16,n+66,t+58,n+58,9,q.brown),Mu(e,t+48,n+60,t+64,n+57,13,`#8a5f36`)}),Iu(`pipe`,(e,t,n)=>{Mu(e,t+16,n+66,t+62,n+60,6,q.grey),X(e,t+56,n+54,10,11,q.concrete)}),Iu(`crate`,(e,t,n)=>{X(e,t+18,n+44,44,44,q.brown),X(e,t+18,n+44,44,6,`#8a5f36`),X(e,t+18,n+82,44,6,`#8a5f36`),X(e,t+37,n+44,6,44,`#8a5f36`),X(e,t+18,n+63,44,5,`#54371e`),X(e,t+18,n+44,44,3,q.ink)}),Iu(`spark`,(e,t,n)=>{X(e,t+36,n+44,8,8,q.bone),X(e,t+24,n+47,32,3,q.gold),X(e,t+38,n+32,4,32,q.gold)}),Iu(`shadow`,(e,t,n)=>{e.fillStyle=`rgba(0,0,0,.45)`,e.beginPath(),e.ellipse(t+40,n+88,24,6,0,0,Math.PI*2),e.fill()}),Iu(`barrel`,(e,t,n)=>{X(e,t+24,n+40,32,48,`#31517a`),X(e,t+24,n+40,32,6,`#4a76a8`),X(e,t+24,n+58,32,5,q.ink),X(e,t+24,n+76,32,5,q.ink),X(e,t+30,n+46,5,36,`rgba(255,255,255,.25)`),X(e,t+24,n+40,32,3,q.ink)}),Iu(`food`,(e,t,n)=>{X(e,t+22,n+62,36,8,q.bone),X(e,t+28,n+50,24,13,`#c97a3a`),X(e,t+33,n+44,14,8,`#e0a878`),X(e,t+52,n+40,5,14,q.bone),X(e,t+30,n+54,4,4,q.red),X(e,t+42,n+56,4,4,q.green)});var Lu=new ni(Eu);Lu.magFilter=f,Lu.minFilter=f,Lu.generateMipmaps=!1,Lu.colorSpace=Ke;function Ru(e,t,n,r,i,a){e.fillStyle=`#12121c`;let o=(t,n,r,i,o)=>{e.strokeStyle=`#12121c`,e.lineWidth=o+5,e.lineCap=`round`,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke(),e.strokeStyle=a,e.lineWidth=o,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()};o(t+r*.5,n+i*.62,t+r*.3,n+i*.96,r*.15),o(t+r*.5,n+i*.62,t+r*.72,n+i*.96,r*.15),o(t+r*.5,n+i*.34,t+r*.78,n+i*.5,r*.13),o(t+r*.5,n+i*.34,t+r*.24,n+i*.56,r*.13),e.fillStyle=a,e.beginPath(),e.moveTo(t+r*.3,n+i*.3),e.lineTo(t+r*.7,n+i*.3),e.lineTo(t+r*.62,n+i*.66),e.lineTo(t+r*.38,n+i*.66),e.closePath(),e.fill(),e.strokeStyle=`#12121c`,e.lineWidth=4,e.stroke(),e.fillStyle=`#e0a878`,e.beginPath(),e.arc(t+r*.54,n+i*.16,r*.16,0,7),e.fill(),e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(t+r*.5,n+i*.1,r*.17,Math.PI,0),e.fill()}function zu(e,t,n,r){let i=document.createElement(`canvas`);i.width=t||512,i.height=n||512;try{let t=i.getContext(`2d`),n=i.width/640,a=i.height/360;if(e===`bg`){t.scale(n,a),[`#232a52`,`#1d2347`,`#171c3a`,`#12162e`].forEach((e,n)=>{t.fillStyle=e,t.fillRect(0,n*62,640,62)}),t.fillStyle=`#e8e0d0`,t.beginPath(),t.arc(520,64,30,0,7),t.fill(),t.fillStyle=`#1d2347`,t.beginPath(),t.arc(536,54,26,0,7),t.fill();for(let e=0;e<640;e+=52){let n=70+e*37%90;t.fillStyle=`#141830`,t.fillRect(e,262-n,46,n),t.fillStyle=`#d8a43c`;for(let r=270-n;r<248;r+=16)for(let n=e+7;n<e+38;n+=14)n*r%3&&t.fillRect(n,r,6,8)}t.fillStyle=`#33334a`,t.fillRect(0,262,640,98),t.fillStyle=`#565668`,t.fillRect(0,262,640,5),t.fillStyle=`#26263a`;for(let e=0;e<640;e+=64)t.fillRect(e,262,4,98)}else if(e===`prop`)t.scale(i.width/128,i.height/128),t.fillStyle=`#8a5f36`,t.fillRect(18,30,92,84),t.fillStyle=`#6e4a2f`,t.fillRect(18,30,92,12),t.fillRect(18,102,92,12),t.fillRect(58,30,12,84),t.strokeStyle=`#3a2812`,t.lineWidth=5,t.strokeRect(20,32,88,80);else{let n=r||4,a=e===`sheet`?4:e===`strip`?2:1,o=i.width/n,s=i.height/a;for(let e=0;e<a;e++)for(let r=0;r<n;r++)Ru(t,r*o+o*.11,e*s+s*.06,o*.78,s*.89,(e+r)%2?`#c03030`:`#d8a43c`)}}catch{}return i}var Bu={};function Vu(e,t,n,r){let i=(e||`sheet`)+`_`+t+`x`+n+`_`+(r||4);return Bu[i]||(Bu[i]=zu(e||`sheet`,t,n,r)),Bu[i]}var Hu={started:0,loaded:0,failed:0},Uu=0,Wu=[];function Gu(){for(;Uu<4&&Wu.length;){let e=Wu.shift();Uu++,e().then(()=>{Uu--,Gu()},()=>{Uu--,Gu()})}}function Ku(e,t,n,r,i){let a=new ni(Vu(t,n,r,i));a.colorSpace=Ke,a.magFilter=h,a.minFilter=h,a.generateMipmaps=!1;let o={src:e,base:a,clones:[],started:!1,loaded:!1,failed:!1,promise:null,cloneTex(){let e=a.clone();return e.needsUpdate=!0,e.generateMipmaps=!1,e.magFilter=h,e.minFilter=h,o.clones.push(e),e},ensure(){return o.promise?o.promise:(o.started=!0,Hu.started++,!e||typeof Image>`u`?(o.loaded=!0,Hu.loaded++,o.promise=Promise.resolve(!0),o.promise):(o.promise=new Promise(t=>{let n=0,r=()=>new Promise(i=>{n++;let s=new Image;s.decoding=`async`;let c=!1,l=setTimeout(()=>{c||(c=!0,s.onerror&&s.onerror())},15e3);s.onload=()=>{if(c)return;c=!0,clearTimeout(l);let e=()=>{o.loaded=!0,Hu.loaded++,a.image=s,a.dispose&&a.dispose(),a.needsUpdate=!0;for(let e of o.clones)e.image=s,e.dispose&&e.dispose(),e.needsUpdate=!0;t(!0),i()};s.decode?s.decode().then(e,e):e()},s.onerror=()=>{clearTimeout(l),n<3?setTimeout(()=>{Wu.push(r),Gu(),i()},450*n):(o.failed=!0,Hu.failed++,t(!1),i())},s.src=n>1?e+(e.includes(`?`)?`&`:`?`)+`r=`+n:e});Wu.push(r),Gu()}),o.promise))}};return o}function qu(e=54,t=64){let n=Lu.clone();n.needsUpdate=!0,n.repeat.set(xu/wu,Su/Tu);let r=new Nr({map:n,transparent:!0,alphaTest:.08,depthWrite:!1,depthTest:!1,side:2}),i=new Gr(new si(e,t),r);return i.visible=!1,vu.add(i),{mesh:i,tex:n,mat:r,frame:``}}function Ju(e,t){if(e.frame===t)return;e.frame=t;let n=Ou[t];n&&e.tex.offset.set(n.col*xu/wu,1-(n.row+1)*Su/Tu)}var Yu={kai:kc,spike:Ac,cobra:jc,gorate:Mc,warden:Nc,cutter:Pc,landlord:Fc,vex:Ic,bruno:Lc,ibu:Rc,rara:zc},Xu={kai:62,spike:63,cobra:61,gorate:72,warden:80,cutter:68,landlord:88,vex:63,bruno:70,ibu:58,rara:54},Zu={};for(let[e,t]of Object.entries(Yu))Zu[e]=Ku(t,`sheet`,1024,1024);var Qu={punch1:3,punch2:4,punch3:5,kick:6,jump:7,hurt:8,down:9,windup:10,swing:11,block:12,dash:13,special:14,grab:15,throw:15};function $u(e,t){return t===`ibu`||t===`rara`?e.startsWith(`walk`)?4+e.slice(4)%4:{idle0:1,offer:2,wave:3,worried:t===`ibu`?13:3,hurt:10,clap:11,hug:t===`ibu`?14:12,hold:t===`ibu`?12:13}[e]??1:e.startsWith(`idle`)?0:e.startsWith(`walk`)?[1,1,0,2,2,0][e.slice(4)%6]:t===`cobra`&&e===`swing`?5:t===`gorate`&&e===`block`?0:t===`spike`&&e===`swing`?5:t===`cobra`&&e===`block`?0:Qu[e]??0}var ed={};for(let e of Object.keys(Yu)){ed[e]=[];for(let t=0;t<6;t++){let t=Zu[e].cloneTex();t.repeat.set(.248,.248);let n=new Nr({map:t,transparent:!0,alphaTest:.05,depthWrite:!1,depthTest:!1,side:2}),r=new Gr(new si(1,1),n);r.visible=!1,vu.add(r),ed[e].push({mesh:r,tex:t,mat:n})}}var td={kai:sl,spike:cl,cobra:ll,vex:ul,gorate:dl,bruno:fl,warden:pl,cutter:ml,landlord:hl},nd={kai:8,spike:8,cobra:9,vex:10,gorate:9,bruno:9,warden:9,cutter:8,landlord:8},rd={},id={};for(let[e,t]of Object.entries(td)){let n=Ku(t,`strip`,Math.ceil(nd[e]/2)*288,512,Math.ceil(nd[e]/2));id[e]=n,rd[e]=[];for(let t=0;t<6;t++){let t=n.cloneTex();t.repeat.set(1/Math.ceil(nd[e]/2),.5);let r=new Nr({map:t,transparent:!0,alphaTest:.05,depthWrite:!1,depthTest:!1,side:2}),i=new Gr(new si(1,1),r);i.visible=!1,vu.add(i),rd[e].push({mesh:i,tex:t,mat:r})}}var ad={kai:Bl,spike:Vl,cobra:Hl,gorate:Ul,bruno:Wl,vex:Gl,warden:Kl,cutter:ql,landlord:Jl},od={kai:8,spike:11,cobra:9,gorate:9,bruno:9,vex:8,warden:9,cutter:8,landlord:8},sd={},cd={};for(let[e,t]of Object.entries(ad)){let n=Ku(t,`strip`,Math.ceil(od[e]/2)*384,512,Math.ceil(od[e]/2));cd[e]=n,sd[e]=[];for(let t=0;t<6;t++){let t=n.cloneTex();t.repeat.set(1/Math.ceil(od[e]/2),.5);let r=new Nr({map:t,transparent:!0,alphaTest:.05,depthWrite:!1,depthTest:!1,side:2}),i=new Gr(new si(1,1),r);i.visible=!1,vu.add(i),sd[e].push({mesh:i,tex:t,mat:r})}}var ld={kai:Yl,vex:Xl},ud=.92,dd={},fd={};for(let[e,t]of Object.entries(ld)){let n=Ku(t,`strip`,1536,512,4);fd[e]=n;let r=n.cloneTex();r.repeat.set(.25,.5);let i=new Nr({map:r,transparent:!0,alphaTest:.05,depthWrite:!1,depthTest:!1,side:2}),a=new Gr(new si(1,1),i);a.visible=!1,vu.add(a),dd[e]={mesh:a,tex:r,mat:i}}function pd(e){let t=ud-e;return t<.15?0:t<.27?1:t<.38?2:t<.5?3:t<.62?4:t<.74?5:t<.84?6:7}var md={bottle:0,wrench:1,brick:2,soda:3,katana:0,chain:1,pipe:2,crowbar:3,bat:0},hd={bottle:`b`,wrench:`b`,brick:`b`,soda:`b`,katana:`a`,chain:`a`,pipe:`a`,crowbar:`a`,bat:`c`},gd=[],_d={};for(let[e,t]of[[gl,`kai`],[_l,`kai`],[vl,`kai`],[yl,`vex`],[bl,`vex`],[xl,`vex`]]){let n=e===gl||e===yl?`b`:e===_l||e===bl?`a`:`c`,r=Ku(e,`sheet`,1024,1024);_d[t+n]=r;for(let n=0;n<3;n++){let n=r.cloneTex();n.repeat.set(.248,.248);let i=new Nr({map:n,transparent:!0,alphaTest:.05,depthWrite:!1,depthTest:!1,side:2}),a=new Gr(new si(1,1),i);a.visible=!1,vu.add(a),gd.push({mesh:a,tex:n,mat:i,kind:t,sheet:e===gl||e===yl?`b`:e===_l||e===bl?`a`:`c`})}}var vd=0,yd={spike:Nl,cobra:Pl,gorate:Fl,bruno:Il,warden:Ll,cutter:Rl,landlord:zl},bd={},xd={};for(let[e,t]of Object.entries(yd)){let n=Ku(t,`armed`,1024,256);xd[e]=n,bd[e]=[];for(let t=0;t<5;t++){let t=n.cloneTex();t.repeat.set(.248,.992);let r=new Nr({map:t,transparent:!0,alphaTest:.05,depthWrite:!1,depthTest:!1,side:2}),i=new Gr(new si(1,1),r);i.visible=!1,vu.add(i),bd[e].push({mesh:i,tex:t,mat:r})}}var Sd={},Cd=1,wd={kai:`bat`,vex:`katana`},Td={},Ed=new WeakMap,Dd=0;function Od(e){return Ed.has(e)||Ed.set(e,`e`+ ++Dd),Ed.get(e)}var kd=`hero`;function Ad(e,t){let n=t.startsWith(`walk`)?`walk`:t.startsWith(`idle`)?`idle`:t,r=Td[e];return!r||r.cat!==n?(Td[e]={cat:n,t:Q.time},0):Y((Q.time-r.t)/.09,0,1)}function jd(e,t,n,r,i,a,o,s,c=0,l=null,u=0,d=!1){if(Zu[e]&&Zu[e].ensure(),a.startsWith(`walk`)&&(l&&cd[e]?cd[e].ensure():id[e]&&id[e].ensure()),l&&xd[e]&&xd[e].ensure(),d&&l&&_d[e+hd[l]]&&_d[e+hd[l]].ensure(),d&&a===`special`&&fd[e]&&fd[e].ensure(),d&&a===`special`&&dd[e]){let a=dd[e],c=pd(u),l=ud-u;a.tex.offset.set(c%4*.25,c<4?.5:0),a.tex.needsUpdate=!0;let d=Xu[e]||64,f=1.18-n/300,p=l<.27||l>.74?0:Math.sin((l-.27)/.47*Math.PI)*17,m=c===0?1+Math.sin(Q.time*55)*.018:1;a.mesh.visible=!0,a.mat.opacity=s?.65:1,Cd=a.mat.opacity,a.mesh.scale.set(i*d*1.5*f*m,d*f/m,1),a.mesh.rotation&&(a.mesh.rotation.z=0),a.mesh.position.set(t-Q.camX,n+r+p+d/2-9,Y(n/40,-1,2)),a.mesh.renderOrder=152,o>0?a.mat.color.setScalar(3.2):e===`vex`?a.mat.color.setRGB(1.25,.78,1.18):a.mat.color.setRGB(1.22,1.08,.82),Sd[e]=(Sd[e]||0)+1;return}if(l&&!d&&bd[e]&&(a.startsWith(`idle`)||a===`windup`||a===`swing`||a===`hurt`)){let l=Sd[e]||0;if(l>=bd[e].length)return;Sd[e]=l+1;let u=bd[e][l],f=a===`hurt`?1:a.startsWith(`idle`)?0:a.startsWith(`walk`)?1:a===`windup`?2:3;u.tex.offset.set(f*.25+.001,.004);let p=Xu[e]||64;u.mesh.visible=!0,u.mat.opacity=s?.65:1,d&&(Cd=u.mat.opacity);let m=a.startsWith(`idle`)?Math.sin(Q.time*6+c)*1.4:0,h={gorate:1.16,cobra:1.13,cutter:1.22,landlord:1.14}[e]||1,g=(a===`windup`||a===`swing`?1.3:1)*h;u.mesh.scale.set(i*p*g*(1.18-n/300),p*(a===`windup`||a===`swing`?1.08:1)*h*(1.18-n/300),1),u.mesh.rotation&&(u.mesh.rotation.z=0),u.mesh.position.set(t-Q.camX,n+r+p/2-9+m,Y(n/40,-1,2)),u.mesh.renderOrder=d?150:10+Math.round(80-n),o>0?u.mat.color.setScalar(3.2):e===`warden`?u.mat.color.setRGB(1.45,1.5,1.65):d&&e===`vex`?u.mat.color.setRGB(1.3,.72,1.2):u.mat.color.setScalar(1);return}if(d&&(e===`kai`||e===`vex`)&&(a===`swing`||a===`idle0`)&&l in md){let c=gd.find(t=>t.kind===e&&t.sheet===hd[l]&&!t.mesh.visible)||gd[0];vd++;let f=Y((.32-u)/.32,0,1),p={bat:`arc`,pipe:`arc`,katana:`diag`,chain:`whirl`,wrench:`chop`,crowbar:`chop`,bottle:`smash`,brick:`throw`,soda:`throw`,crate:`throw`}[l]||`arc`,m=a===`idle0`?0:p===`diag`?[0,0,2,3][Y(Math.floor(f*4),0,3)]:p===`whirl`?[0,1,2,1][Y(Math.floor(f*4),0,3)]:p===`chop`?[1,1,2,3][Y(Math.floor(f*4),0,3)]:p===`smash`?[0,1,2,2][Y(Math.floor(f*4),0,3)]:Y(Math.floor(f*4),0,3),h=md[l];c.tex.offset.set(m*.25+.001,1-(h+1)*.25+.001),c.tex.needsUpdate=!0;let g=Xu[e];c.mesh.visible=!0,c.mat.opacity=s?.65:1,d&&(Cd=c.mat.opacity);let _=a===`swing`?Math.sin(f*Math.PI):0,v=a===`swing`?i*({arc:-.22*_,diag:-.34*f,whirl:Math.sin(f*Math.PI*2)*.18,chop:.3*Math.sin(f*Math.PI),smash:.26*_,throw:-.12*_}[p]||0):0,y=a===`swing`?i*({arc:5*_,diag:7*f,whirl:2*_,chop:1,smash:3*_,throw:4*f}[p]||0):0,b=a===`swing`&&{arc:2*_,diag:-3*f,whirl:3*_,chop:5*_,smash:4*_,throw:2*_}[p]||0,x=({kai:{katana:1.03,chain:1.02,pipe:1.02,crowbar:1.04,bottle:.94,wrench:.95,brick:.96,soda:.95,bat:1.05,crate:1.02},vex:{katana:1.14,chain:1.1,pipe:1.14,crowbar:1.11,bottle:1.13,wrench:1.1,brick:1.08,soda:1.11,bat:1.2,crate:1.06}}[e]||{})[l]||1;c.mesh.scale.set(i*g*x*(1.18-n/300),g*x*(1.18-n/300),1),c.mesh.rotation&&(c.mesh.rotation.z=v),c.mesh.position.set(t-Q.camX+y,n+r+g*x/2-9+b,Y(n/40,-1,2)),c.mesh.renderOrder=151,o>0?c.mat.color.setScalar(3.2):e===`warden`?c.mat.color.setRGB(1.45,1.5,1.65):d&&e===`vex`?c.mat.color.setRGB(1.3,.72,1.2):c.mat.color.setScalar(1),Sd[e]=(Sd[e]||0)+1;return}if(a.startsWith(`walk`)&&(l&&sd[e]||rd[e])){let u=!(!l||!sd[e]||d&&l===`crate`||d&&l!==wd[e]),f=u?sd[e]:rd[e],p=Sd[e]||0;if(p>=f.length)return;Sd[e]=p+1;let m=f[p],h=u?od[e]:nd[e]||8,g=Math.floor(c*1.5)%h,_=Math.ceil(h/2);m.tex.offset.set(g%_/_,g<_?.5:0),m.tex.needsUpdate=!0;let v=Xu[e]||64,y=Math.abs(Math.sin(c*4.5))*1.6;m.mesh.visible=!0,m.mat.opacity=s?.65:1,d&&(Cd=m.mat.opacity);let b=Ad(kd,a),x=.97+.03*b,S=(u?{bruno:.92,cobra:.93,landlord:.93,gorate:.91,spike:.93,warden:.95,cutter:1,kai:1.03,vex:1}:{bruno:.87,gorate:.91,spike:.93,cobra:.93,warden:.95,landlord:.96,vex:1,cutter:1.01,kai:1.03})[e]||1;m.mesh.scale.set(i*v*S*((u?384:288)/256)*(1.18-n/300)/x,v*S*(1.18-n/300)*x,1),m.mesh.rotation&&(m.mesh.rotation.z=i*.05*(1-b)),m.mesh.position.set(t-Q.camX,n+r+v/2-9+y,Y(n/40,-1,2)),m.mesh.renderOrder=d?150:10+Math.round(80-n),o>0?m.mat.color.setScalar(3.2):e===`warden`?m.mat.color.setRGB(1.45,1.5,1.65):d&&e===`vex`?m.mat.color.setRGB(1.3,.72,1.2):m.mat.color.setScalar(1);return}let f=ed[e];if(!f)return;let p=Sd[e]||0;if(p>=f.length)return;Sd[e]=p+1;let m=f[p],h=$u(a,e);m.tex.offset.set(h%4*.25+.001,1-(Math.floor(h/4)+1)*.25+.001);let g=Xu[e]||64,_=a.startsWith(`idle`)?Math.sin(Q.time*6)*1.2:0;m.mesh.visible=!0,m.mat.opacity=s?.65:1,d&&(Cd=m.mat.opacity);let v=Ad(kd,a),y=.97+.03*v;m.mesh.scale.set(i*g*(1.18-n/300)/y,g*(1.18-n/300)*y,1),m.mesh.rotation&&(m.mesh.rotation.z=i*.05*(1-v)),m.mesh.position.set(t-Q.camX,n+r+g/2-9+_,Y(n/40,-1,2)),m.mesh.renderOrder=d?150:10+Math.round(80-n),o>0?m.mat.color.setScalar(3.2):e===`warden`?m.mat.color.setRGB(1.45,1.5,1.65):d&&e===`vex`?m.mat.color.setRGB(1.3,.72,1.2):m.mat.color.setScalar(1)}var Md={barrel:Hc,crate:Uc,bat:Wc,pipe:Gc,chain:Kc,katana:qc,bottle:Jc,wrench:Yc,cone:Xc,trashcan:Zc,box:Qc,food:$c,lunchbag:el,book:tl,parcel:nl,soda:rl,medkit:il,crowbar:al,brick:ol},Nd={barrel:34,crate:24,bat:30,pipe:30,chain:20,katana:34,bottle:15,wrench:22,cone:26,trashcan:32,box:28,food:16,lunchbag:18,book:20,parcel:22,soda:13,medkit:17,crowbar:30,brick:16},Pd={},Fd={barrel:[157,235],crate:[206,212],bat:[246,48],pipe:[238,64],chain:[235,240],katana:[256,53],bottle:[256,240],wrench:[250,95],cone:[207,233],trashcan:[198,232],box:[218,249],food:[219,131],lunchbag:[219,256],book:[243,256],parcel:[256,183],soda:[102,193],medkit:[229,132],crowbar:[256,75],brick:[232,135]};for(let[e,t]of Object.entries(Md))Pd[e]=Ku(t,`prop`,...Fd[e]||[256,256]);var Id={};for(let e of Object.keys(Md)){Id[e]=[];for(let t=0;t<14;t++){let t=new Nr({map:Pd[e].cloneTex(),transparent:!0,alphaTest:.05,depthWrite:!1,depthTest:!1,side:2}),n=new Gr(new si(1,1),t);n.visible=!1,vu.add(n),Id[e].push({mesh:n,mat:t})}}var Ld={},Rd=document.createElement(`canvas`);Rd.width=128,Rd.height=32;{let e=Rd.getContext(`2d`);e.fillStyle=`rgba(0,0,0,.5)`,e.beginPath(),e.ellipse(64,16,60,13,0,0,7),e.fill(),e.fillStyle=`rgba(0,0,0,.35)`,e.beginPath(),e.ellipse(64,16,44,9,0,0,7),e.fill()}var zd=new ni(Rd),Bd=[];for(let e=0;e<48;e++){let e=new Nr({map:zd,color:0,transparent:!0,opacity:1,depthWrite:!1,depthTest:!1}),t=new Gr(new si(48,12),e);t.visible=!1,t.renderOrder=9,vu.add(t),Bd.push(t)}var Vd=0;function Hd(e,t,n=46,r=-2){if(Vd>=Bd.length)return;let i=Bd[Vd++];i.visible=!0,i.scale.set(n/46,.72,1),i.renderOrder=8+Math.round(80-t),i.position.set(e-Q.camX,t+r,-1)}var Ud=-9,Wd={bat:[.38,0],wrench:[.12,0],pipe:[-.35,0],katana:[-.42,0],crowbar:[-.42,0],chain:[0,.42],bottle:[0,.3],brick:[0,0],soda:[0,.1],crate:[0,0]},Gd={bat:-1,wrench:-1},Kd={kai:[19,33],spike:[19,33],cobra:[21,33],vex:[19,33],gorate:[22,37],bruno:[21,35],warden:[21,39],cutter:[21,35],landlord:[23,41]};function qd(e,t,n){let r=Kd[e]||[20,30],i=1.18-n/300,a=r[0],o=r[1];e===`cobra`&&Math.floor(t*1.5)%9<4&&(a+=9,o+=4);let s=Math.abs(Math.sin(t*4.5))*1.6+Math.sin(t*9)*.8;return[a*i,(o+s)*i]}function Jd(e,t,n=0){return e===`chain`?Math.sin(n*4.5)*.16*t:e===`bottle`?-.18*t:e===`brick`||e===`soda`||e===`crate`?0:-.5*t}function Yd(e,t,n,r=0,i=1,a=!1,o=1,s=0,c=!1,l=1){let u=Id[e];if(!u)return;let d=Ld[e]||0;if(d>=u.length)return;Ld[e]=d+1,Pd[e]&&Pd[e].ensure();let f=u[d],p=Pd[e]&&Pd[e].base.image,m=(Nd[e]||20)*o,h=p&&p.width?p.width/p.height:1,g=h>=1?m:m*h,_=h>=1?m/h:m;f.mesh.visible=!0;let v=c?i*(Gd[e]||1):i;f.mesh.scale.set(v*g,_,1);let y=c&&Wd[e]||[0,0],b=v*y[0]*g,x=y[1]*_,S=c?-(Math.cos(s)*b-Math.sin(s)*x):0,C=c?-(Math.sin(s)*b+Math.cos(s)*x):0;f.mesh.position.set(t-Q.camX+S,n+r+(c?0:_/2-2)+C,Y(n/40,-1,2)),f.mesh.renderOrder=(a?40:6)+Math.round(80-n),f.mesh.rotation&&(f.mesh.rotation.z=s),f.mat.opacity=l}function Xd(e,t){let n=document.createElement(`canvas`);n.width=640,n.height=180;let r=n.getContext(`2d`);r.imageSmoothingEnabled=!1;let i=[`#0d1020`,`#141830`,`#1d2140`,`#2a2a4a`];if(t===0){i.forEach((e,t)=>X(r,0,t*28,640,28,e));for(let e=0;e<90;e++)X(r,mu(0,638),mu(2,80),2,2,q.bone);if(e===0){r.fillStyle=q.bone,r.beginPath(),r.arc(520,42,22,0,7),r.fill(),r.fillStyle=`#141830`,r.beginPath(),r.arc(532,36,19,0,7),r.fill();for(let e=0;e<640;e+=46){let t=mu(38,86);X(r,e,128-t,42,t,`#191c30`);for(let n=134-t;n<120;n+=11)for(let t=e+5;t<e+36;t+=11)Math.random()<.45&&X(r,t,n,5,6,Math.random()<.7?q.gold:q.bone)}}else if(e===1){X(r,0,20,640,112,`#1c1a26`);for(let e=28;e<128;e+=14){X(r,0,e,640,2,`#12121c`);for(let t=e%28?0:22;t<640;t+=44)X(r,t,e,2,14,`#12121c`)}X(r,70,34,120,26,q.ink),X(r,76,40,108,4,q.red),X(r,76,48,70,4,`#ff7a5a`),X(r,430,26,96,22,q.ink),X(r,436,32,84,4,q.teal),X(r,436,40,50,4,q.bone),X(r,250,18,60,44,`#23232f`),X(r,258,26,44,28,`#2e3a4a`)}else{X(r,0,0,640,132,`#1a1a22`);for(let e=20;e<640;e+=120)X(r,e,0,26,132,`#2a2a36`),X(r,e,0,4,132,`#3a3a4a`);for(let e=60;e<640;e+=120)X(r,e,14,54,30,`#33404e`),X(r,e+4,18,46,22,`#46586a`),X(r,e+25,14,3,30,q.ink);X(r,0,96,640,4,q.gold)}}else{X(r,0,118,640,62,e===2?`#33333f`:`#2c2c38`);for(let e=0;e<640;e+=40)X(r,e,118,2,62,`#1c1c26`);for(let e=132;e<180;e+=16)X(r,0,e,640,2,`#22222e`);if(X(r,0,118,640,3,`#565668`),e===0){for(let e=6;e<640;e+=28)X(r,e,88,3,32,q.concrete);X(r,0,88,640,3,q.grey),X(r,0,102,640,2,q.concrete),X(r,90,96,54,24,`#3a3a48`),X(r,96,101,42,3,q.ink),X(r,96,107,42,3,q.ink),X(r,470,92,70,28,`#3a3a48`),X(r,478,98,54,3,q.ink),X(r,478,105,54,3,q.ink),X(r,300,78,10,42,q.concrete),X(r,296,74,18,8,q.grey)}else if(e===1){for(let e of[60,430])X(r,e,92,74,30,`#2f4a3a`),X(r,e-3,88,80,7,`#3f6a4e`),X(r,e+8,100,58,3,`#1e3328`);X(r,240,100,30,20,q.brown),X(r,248,84,26,18,`#8a5f36`);for(let e=520;e<630;e+=18)X(r,e,52,3,44,q.concrete);X(r,515,52,120,3,q.grey),X(r,515,72,120,2,q.concrete)}else{for(let[e,t,n]of[[70,86,36],[112,96,28],[470,82,42],[520,98,26]])X(r,e,t,n,n,q.brown),X(r,e,t,n,5,`#8a5f36`),X(r,e,t+n-5,n,5,`#54371e`),X(r,e+n/2-2,t,5,n,`#8a5f36`);X(r,270,96,52,24,q.gold),X(r,282,78,26,20,`#b8872e`),X(r,326,72,5,50,q.concrete),X(r,326,116,26,4,q.grey),r.fillStyle=q.ink,r.beginPath(),r.arc(284,124,9,0,7),r.arc(314,124,9,0,7),r.fill()}}let a=new ni(n);return a.magFilter=f,a.minFilter=f,a.generateMipmaps=!1,a.wrapS=l,a.colorSpace=Ke,a}var Zd=[Tc,Ec,Dc,Bc,Vc],Qd=[[1600,900],[1600,800],[1600,900],[1600,900],[1600,900]],$d=Zd.map((e,t)=>{let n=Ku(e,`bg`,...Qd[t]);return n.base.wrapS=l,n.base.repeat.set(2,1),n}),ef=$d.map(e=>e.base);function tf(e,t){e&&e.dataset&&e.dataset.kind!==t&&(e.dataset.kind=t,e.textContent=``,e.style.backgroundImage=`url(${au[t]||Sl})`,e.style.backgroundSize=`cover`,e.style.backgroundPosition=`center top`)}tf(document.getElementById(`p-portrait`),`kai`),document.getElementById(`overlay`).style.backgroundImage=`linear-gradient(180deg,rgba(10,10,18,.18),rgba(10,10,18,.86)),url(${Oc})`,document.getElementById(`overlay`).style.backgroundSize=`cover`,document.getElementById(`overlay`).style.backgroundPosition=`center`;{let e=document.getElementById(`wrap`);e&&e.style&&(e.style.backgroundImage=`linear-gradient(180deg,rgba(7,7,13,.82),rgba(7,7,13,.94)),url(${Oc})`,e.style.backgroundSize=`cover`,e.style.backgroundPosition=`center`)}var nf=[];for(let e=0;e<2;e++){let t=e===0?ef[0]:Xd(0,e);t.repeat.set(1,1);let n=new Gr(new si(640,180),new Nr({map:t,transparent:e===1,depthWrite:!1}));n.position.set(160,90,e===0?-4:-3),vu.add(n),e===1&&(n.visible=!1),nf.push({mesh:n,tex:t})}function rf(e){$d[e]&&$d[e].ensure(),nf[0].tex=ef[e],nf[0].mesh.material.map=ef[e],nf[0].mesh.material.needsUpdate=!0;let t=nf[1].tex;nf[1].tex=Xd(e,1),nf[1].mesh.material.map=nf[1].tex,nf[1].mesh.material.needsUpdate=!0,t.dispose()}var Z=null,af=!1,of=[`rooftop`,`alley`,`warehouse`,`station`,`dojo`],sf=`boss`,cf={},lf={},uf={},df=null,ff=null,pf=``;function mf(){return Q.bossSpawned&&Jf.some(e=>!e.dead)||Jf.some(e=>!e.dead&&Uf[e.type]?.boss)?sf:of[Q.stage]||of[0]}function hf(){return Z?(ff||(ff=Z.createGain(),ff.gain.value=0,ff.connect(Z.destination)),ff):null}function gf(e){if(!e)return Promise.resolve(null);if(typeof e==`string`)return Promise.resolve(e);try{return Promise.resolve(e()).then(e=>e&&e.default||e||null).catch(()=>null)}catch{return Promise.resolve(null)}}function _f(e){return cf[e]?Promise.resolve(cf[e]):lf[e]?lf[e]:uf[e]&&performance.now()-uf[e]<2e4||!Z||typeof fetch>`u`?Promise.resolve(null):(lf[e]=gf(iu[`./assets/music/`+e+`.ogg`]).then(e=>{if(!e)throw Error(`no music url`);return fetch(e)}).then(e=>{if(!e.ok)throw Error(`music `+e.status);return e.arrayBuffer()}).then(e=>Z.decodeAudioData(e)).then(t=>(cf[e]=t,delete lf[e],yf(),t)).catch(()=>(delete lf[e],uf[e]=performance.now(),null)),lf[e])}function vf(e=0){if(!df)return;let t=df,n=t._gain;try{t.onended=null,e>0&&n&&Z?(n.gain.setTargetAtTime(0,Z.currentTime,e/3),setTimeout(()=>{try{t.stop(),t.disconnect(),n.disconnect()}catch{}},e*1e3+150)):(t.stop(),t.disconnect(),n&&n.disconnect())}catch{}df=null,pf=``}function yf(){if(!Z||_p===void 0||!_p)return;let e=hf();if(!e)return;let t=mf(),n=(Q.mode===`play`||Q.mode===`cutscene`)&&!Q.paused&&!af,r=n?typeof Cp==`function`&&(Cp()||typeof Gp==`function`&&Gp())?.05:.32:0;try{e.gain.setTargetAtTime(r,Z.currentTime,.12)}catch{e.gain.value=r}if(!n&&pf&&pf!==t&&vf(),n&&(t!==sf&&_f(sf),Q.stage+1<of.length&&_f(of[Q.stage+1]),!(pf===t&&df))){if(!cf[t])_f(t);else{vf(.45);try{let n=Z.createBufferSource();n.buffer=cf[t],n.loop=!0;let r=Z.createGain();r.gain.value=0,r.gain.setTargetAtTime(1,Z.currentTime,.15),n.connect(r),r.connect(e),n._gain=r,n.start(),df=n,pf=t}catch{df=null,pf=``}}}}setInterval(yf,250);var bf=null,xf={count:0,last:``,peak:0};function Sf(){if(!Z)return null;if(!bf){bf=Z.createGain(),bf.gain.value=.9;try{let e=Z.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=6,e.ratio.value=12,e.attack.value=.002,e.release.value=.12,bf.connect(e),e.connect(Z.destination)}catch{bf.connect(Z.destination)}}return bf}function Cf(){if(af)return null;try{Z??(Z=new(window.AudioContext||window.webkitAudioContext))}catch{return null}return Z.state===`suspended`&&Z.resume().catch(()=>{}),Sf()?Z:null}function wf(e,t,n,r=`bandpass`,i=.8){let a=Cf();if(a)try{let o=Math.max(1,a.sampleRate*e|0),s=a.createBuffer(1,o,a.sampleRate),c=s.getChannelData(0);for(let e=0;e<o;e++)c[e]=(Math.random()*2-1)*(1-e/o)**1.6;let l=a.createBufferSource();l.buffer=s;let u=a.createBiquadFilter();u.type=r,u.frequency.value=n,u.Q.value=i;let d=a.createGain(),f=typeof Cp==`function`&&Cp()?.35:1;d.gain.setValueAtTime(t*f,a.currentTime),d.gain.exponentialRampToValueAtTime(.001,a.currentTime+e),l.connect(u),u.connect(d),d.connect(bf),l.start(),xf.count++,xf.peak=Math.max(xf.peak,t*f)}catch{}}function Tf(e,t,n,r){let i=Cf();if(i)try{let a=i.createOscillator(),o=i.createGain();a.type=`sine`,a.frequency.setValueAtTime(e,i.currentTime),a.frequency.exponentialRampToValueAtTime(Math.max(30,t),i.currentTime+n);let s=typeof Cp==`function`&&Cp()?.35:1;o.gain.setValueAtTime(r*s,i.currentTime),o.gain.exponentialRampToValueAtTime(.001,i.currentTime+n),a.connect(o),o.connect(bf),a.start(),a.stop(i.currentTime+n+.02),xf.count++,xf.peak=Math.max(xf.peak,r*s)}catch{}}function Ef(e=.22){let t=Cf();if(t)try{let n=.14,r=t.sampleRate*n|0,i=t.createBuffer(1,r,t.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=(Math.random()*2-1)*Math.sin(Math.PI*e/r);let o=t.createBufferSource();o.buffer=i;let s=t.createBiquadFilter();s.type=`bandpass`,s.Q.value=1.4,s.frequency.setValueAtTime(500,t.currentTime),s.frequency.exponentialRampToValueAtTime(2400,t.currentTime+n);let c=t.createGain();c.gain.value=e,o.connect(s),s.connect(c),c.connect(bf),o.start(),xf.count++,xf.last=`whoosh`}catch{}}function Df(e=.05,t=.05,n=!0){wf(e,Math.min(.85,t*7),n?5200:900,n?`highpass`:`bandpass`)}var Of={punch:()=>{xf.last=`punch`,wf(.1,.92,950),Tf(160,52,.13,.82),Ef(.1)},kick:()=>{xf.last=`kick`,wf(.11,.8,750),Tf(115,42,.15,.8)},weapon:()=>{xf.last=`weapon`,wf(.1,.85,2100),wf(.16,.5,4200,`highpass`),Tf(180,60,.12,.6)},heavy:()=>{xf.last=`heavy`,wf(.16,.9,650),Tf(100,36,.2,.9)},whiff:()=>Ef(.2),hurt:()=>{xf.last=`hurt`,wf(.1,.65,900),Tf(190,70,.12,.55)},block:()=>{xf.last=`block`,wf(.07,.6,2600),Tf(260,120,.07,.4)},pickup:()=>{xf.last=`pickup`,wf(.07,.55,3200,`highpass`),Tf(420,660,.09,.35)},down:()=>{xf.last=`down`,wf(.22,.85,420,`lowpass`),Tf(90,32,.26,.9)},jump:()=>Ef(.13),boss:()=>{xf.last=`boss`,wf(.35,.85,300,`lowpass`),Tf(70,34,.4,.9)},clear:()=>{xf.last=`clear`,wf(.18,.6,3400,`highpass`),Tf(330,520,.18,.45)},specialCharge:()=>{xf.last=`specialCharge`,Tf(90,420,.34,.5),Ef(.16)},specialHit:()=>{xf.last=`specialHit`,wf(.14,.95,620),Tf(105,34,.2,.95),Ef(.24)}},kf={},Af={};typeof navigator<`u`&&navigator.maxTouchPoints>0&&document.body&&document.body.classList.add(`touch`);var jf=new Map,Mf=new Set;function Nf(){let e=new Set(Mf);for(let t of jf.values())t&&e.add(t);for(let t of e)kf[t]=!0;for(let t in kf)e.has(t)||(kf[t]=!1)}function Pf(){jf.clear(),Mf.clear();for(let e in Af)delete Af[e];Nf()}function Ff(e,t){let n=document.elementFromPoint&&document.elementFromPoint(e,t),r=n&&n.closest?n.closest(`#touch-ui .tbtn`):null;return r?r.dataset.key:null}addEventListener(`pointerdown`,e=>{let t=e.target&&e.target.closest?e.target.closest(`#touch-ui .tbtn`):null;if(!t)return;e.preventDefault();let n=t.dataset.key;jf.set(e.pointerId,n),Af[n]=!0,Nf()},{passive:!1}),addEventListener(`pointermove`,e=>{if(!jf.has(e.pointerId))return;e.preventDefault();let t=Ff(e.clientX,e.clientY);t!==jf.get(e.pointerId)&&(jf.set(e.pointerId,t),t&&(Af[t]=!0),Nf())},{passive:!1});var If=e=>{jf.has(e.pointerId)&&(jf.delete(e.pointerId),Nf())};addEventListener(`pointerup`,If),addEventListener(`pointercancel`,If);var Lf=e=>{e.touches&&e.touches.length===0&&(jf.clear(),Nf())};addEventListener(`touchend`,Lf,{passive:!0}),addEventListener(`touchcancel`,Lf,{passive:!0});var Rf=document.getElementById(`touch-ui`);Rf&&Rf.addEventListener&&Rf.addEventListener(`contextmenu`,e=>e.preventDefault());var zf=document.getElementById(`overlay`);zf.addEventListener&&zf.addEventListener(`pointerdown`,e=>{e.target&&e.target.closest&&e.target.closest(`.hero-card`)||(Q.mode===`title`||Q.mode===`over`||Q.mode===`win`)&&(Af.Enter=!0)});var Bf=document.getElementById(`start-btn`);Bf&&Bf.addEventListener&&Bf.addEventListener(`click`,e=>{e.stopPropagation(),e.currentTarget&&e.currentTarget.blur&&e.currentTarget.blur(),Af.Enter=!0}),addEventListener(`keydown`,e=>{[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`Enter`].includes(e.code)&&e.preventDefault(),Mf.has(e.code)||(Af[e.code]=!0),Mf.add(e.code),Nf()}),addEventListener(`keyup`,e=>{Mf.delete(e.code),Nf()});var Vf=!0;function Hf(){Vf=!1,Pf(),typeof Ep==`function`&&Ep(),Q.mode===`play`&&!Cp()&&fm(!0)}addEventListener(`blur`,Hf),addEventListener(`focus`,()=>{Vf=!0}),typeof document<`u`&&document.addEventListener&&document.addEventListener(`visibilitychange`,()=>{document.hidden?Hf():Vf=!0});var Uf={spike:{name:`SPIKE`,hp:42,speed:34,dmg:6,score:100,scale:1,range:30,windup:.55,cd:1.5,weapon:`bat`},cobra:{name:`COBRA`,hp:34,speed:62,dmg:6,score:150,scale:.96,range:28,windup:.28,cd:1.1,weapon:`wrench`},gorate:{name:`GORATE`,hp:95,speed:24,dmg:14,score:300,scale:1.18,range:34,windup:.7,cd:1.9,weapon:`chain`,heavy:!0},bruno:{name:`BRUNO`,hp:120,speed:27,dmg:15,score:350,scale:1.22,range:36,windup:.62,cd:1.8,weapon:`wrench`,heavy:!0},warden:{name:`WARDEN`,hp:340,speed:40,dmg:18,score:1500,scale:1.35,range:42,windup:.52,cd:1.05,weapon:`crowbar`,boss:!0,heavy:!0,poise:58},cutter:{name:`CUTTER`,hp:300,speed:82,dmg:14,score:2e3,scale:1.12,range:36,windup:.38,cd:.8,weapon:`katana`,boss:!0,poise:40},landlord:{name:`THE LANDLORD`,hp:500,speed:27,dmg:23,score:3e3,scale:1.55,range:48,windup:.72,cd:1.35,weapon:`bat`,boss:!0,heavy:!0,poise:82}},Wf=[{name:`STAGE 1 - ROOFTOP`,bg:0,length:1500,boss:`warden`,waves:[[`spike`,`spike`],[`spike`,`spike`,`cobra`],[`cobra`,`spike`,`spike`],[`spike`,`cobra`,`gorate`]]},{name:`STAGE 2 - ALLEY`,bg:1,length:1500,boss:`cutter`,waves:[[`cobra`,`cobra`,`spike`],[`spike`,`gorate`,`cobra`],[`cobra`,`cobra`,`cobra`,`spike`],[`gorate`,`cobra`,`spike`,`cobra`]]},{name:`STAGE 3 - WAREHOUSE`,bg:2,length:1500,boss:`warden`,waves:[[`gorate`,`cobra`,`spike`],[`cobra`,`gorate`,`spike`],[`gorate`,`bruno`,`spike`],[`cobra`,`spike`,`gorate`,`bruno`]]},{name:`STAGE 4 - STATION`,bg:3,length:1500,boss:`cutter`,waves:[[`cobra`,`cobra`,`spike`],[`bruno`,`cobra`,`spike`],[`cobra`,`gorate`,`bruno`],[`bruno`,`cobra`,`spike`,`gorate`]]},{name:`STAGE 5 - DOJO`,bg:4,length:1500,boss:`landlord`,waves:[[`cobra`,`bruno`,`spike`],[`gorate`,`cobra`,`bruno`],[`bruno`,`bruno`,`cobra`],[`cobra`,`gorate`,`bruno`,`spike`]]}],Gf={bat:{name:`BAT`,dmg:16,range:46,dur:7,knock:150,cd:.42},pipe:{name:`PIPE`,dmg:12,range:40,dur:8,knock:70,cd:.28,stunned:.9},crate:{name:`CRATE`,dmg:20,range:200,dur:1,knock:180,cd:.4,thrown:!0},chain:{name:`CHAIN`,dmg:13,range:52,dur:6,knock:110,cd:.36},katana:{name:`KATANA`,dmg:18,range:48,dur:5,knock:90,cd:.34},bottle:{name:`BOTTLE`,dmg:14,range:36,dur:2,knock:80,cd:.26,stunned:.6},wrench:{name:`WRENCH`,dmg:15,range:38,dur:8,knock:120,cd:.34},crowbar:{name:`CROWBAR`,dmg:17,range:44,dur:7,knock:140,cd:.38},brick:{name:`BRICK`,dmg:18,range:200,dur:1,knock:160,cd:.4,thrown:!0},soda:{name:`SODA CAN`,dmg:10,range:200,dur:1,knock:60,cd:.32,thrown:!0,stunned:.5}},Kf=[`bat`,`pipe`,`chain`,`katana`,`bottle`,`wrench`,`crowbar`,`brick`,`soda`,`crate`],Q={mode:`title`,stage:0,wave:-1,camX:0,gateX:0,score:0,lives:3,timer:99,hitStop:0,shake:0,msgT:0,bossCardT:0,time:0,stageT:0,clearT:0,firstFrameMs:0,jsMs:0,fps:60,debug:!1,bossSpawned:!1,goArrow:!1,meter:0,hits:0,hitsT:0,paused:!1,lastGain:0},qf={kai:{name:`KAI`,maxHp:100,speed:104,dmgMul:1,cdMul:1},vex:{name:`VEX`,maxHp:85,speed:134,dmgMul:.82,cdMul:.82}},$={kind:`kai`,x:70,y:44,z:0,vx:0,vy:0,vz:0,mvx:0,mvy:0,hp:100,maxHp:100,face:1,state:`idle`,t:0,combo:0,comboT:0,atkCd:0,dashCd:0,iframes:0,flash:0,weapon:null,weaponDur:0,grabbed:null,walkT:0,dead:!1,spHit1:!1,spHit2:!1,guard:100},Jf=[],Yf=[],Xf=[],Zf=[],Qf=[],$f=[],ep=26,tp=52,np=[];for(let e=0;e<36;e++)np.push(qu());var rp=[];for(let e=0;e<20;e++){let e=qu(34,42);Ju(e,`shadow`),rp.push(e)}function ip(e,t=1.4){let n=J(`message`);n.textContent=e,n.style.opacity=1,Q.msgT=Math.min(t,1.2),n.classList&&n.classList.toggle(`cut-label`,Q.mode===`cutscene`)}function ap(e,t,n=26){Zf.push({x:e,y:t,z:n,t:.12})}function op(e,t,n=8,r=null){for(let i=0;i<n;i++)Qf.push({x:e,y:t,z:pu(14,32),vx:pu(-45,45),vy:pu(-8,8),vz:pu(0,42),t:pu(.15,.32),col:r})}function sp(e,t){for(let[n,r]of[[0,0],[0,16],[0,-16],[58,0],[-58,0],[58,16],[-58,-16],[116,0],[-116,0],[116,16],[174,0]]){let i=Y(e+n,30,Wf[Q.stage].length-30),a=Y(t+r,ep,tp),o=Jf.some(e=>!e.dead&&Math.abs(e.x-i)<48&&Math.abs(e.y-a)<15),s=$f.some(e=>!e.dead&&Math.abs(e.x-i)<42&&Math.abs(e.y-a)<15);if(!o&&!s)return[i,a]}return[Y(e,30,Wf[Q.stage].length-30),Y(t,ep,tp)]}function cp(e,t,n){e!==`vex`&&Uf[e]||(e=`cobra`);let r=Uf[e];[t,n]=sp(t,n??pu(32,50));let i=Jf.filter(e=>!e.dead).length,a={kind:e,type:e,x:t,y:n,z:0,vx:0,vy:0,vz:0,mvx:0,mvy:0,hp:r.hp,maxHp:r.hp,face:-1,slotSide:r.boss||i%2==0?1:-1,slotLane:r.boss?0:[-10,8,-4,11,-11,5][i%6],state:`enter`,t:0,atkCd:pu(1,1.9),flash:0,iframes:0,stunned:0,downT:0,walkT:pu(0,9),weapon:{spike:`bat`,cobra:`wrench`,gorate:`chain`,bruno:`wrench`,warden:`crowbar`,cutter:`katana`,landlord:`bat`}[e]||`bat`,hasWeapon:!0,phase:1,minionsCalled:!1,token:!1,dead:!1,hitDone:!1,poise:0,poiseMax:r.poise||0,specialCd:2.2,atkKind:`normal`,comboLeft:0,blockCd:0};return Jf.push(a),a}function lp(){let e=Wf[Q.stage];Q.wave++,Q.wave>=e.waves.length?up():(Q.gateX=320+Q.wave*300,e.waves[Q.wave].forEach((t,n)=>{cp(t,Y($.x+185+n*58,30,e.length-30),[32,48,38,52][n%4])}),Q.timer=99,Q.lastClear=Q.time,Q.pendingWaveMsg=`WAVE `+(Q.wave+1),Q.wave===2&&Op(`mid`))}function up(){Q.timer=99,Q.lastClear=Q.time,Q.msgT=0,J(`message`).style.opacity=0;let e=Wf[Q.stage];Q.bossSpawned=!0,Q.gateX=e.length-60;let t=cp(e.boss,Math.min($.x+150,Q.camX+255,e.length-70),46),n=Q.stage===2||Q.stage===3?1.35:1;n>1&&(t.maxHp=t.hp=Math.round(t.maxHp*n),t.poiseMax=Math.round(t.poiseMax*1.25),t.dmgMul=1.18),t.state=`bossintro`,t.t=.45,J(`boss-card-name`).textContent=Uf[e.boss].name,J(`boss-card`).style.display=`flex`,Q.bossCardT=1.2,Of.boss(),J(`boss-bar-wrap`).style.display=`none`,J(`boss-name`).textContent=Uf[e.boss].name,Op(`boss`)}var dp=[],fp=0,pp=0,mp=null,hp=null,gp=0,_p=!1,vp=0,yp=0,bp=[],xp={kai:[520,`square`],vex:[740,`triangle`],spike:[300,`sawtooth`],cobra:[380,`square`],gorate:[210,`sawtooth`],bruno:[190,`triangle`],warden:[240,`square`],cutter:[460,`triangle`],landlord:[168,`sawtooth`],ibu:[430,`triangle`],rara:[880,`sine`]};function Sp(){_p=!0;try{Z??(Z=new(window.AudioContext||window.webkitAudioContext)),Z.state===`suspended`&&Z.resume(),yf()}catch{}}addEventListener(`pointerdown`,Sp),addEventListener(`touchstart`,Sp,{passive:!0}),addEventListener(`keydown`,Sp);function Cp(){return fp<dp.length}function wp(e,t=Q.stage){let n=$.kind===`vex`?`vex`:`kai`;return e===`ending`?wc[n+`Ending`]||[]:wc[n]?.[t]?.[e]||[]}function Tp(){let e=J(`dialogue`);return Cp()&&!!e&&e.style.display===`flex`}function Ep(){for(let e of bp)try{e.stop()}catch{}bp=[]}function Dp(e,t){if(!(af||!_p||!Vf||typeof document<`u`&&document.hidden||!(Tp()||typeof Kp==`function`&&Kp())))try{Z??(Z=new(window.AudioContext||window.webkitAudioContext)),Z.state===`suspended`&&Z.resume();let[n,r]=xp[e]||xp.kai,i=t===`angry`?1.18:t===`happy`?1.12:t===`sad`||t===`hurt`?.88:t===`shock`?1.3:t===`smug`?.94:1,a=Z.currentTime,o=Z.createOscillator(),s=Z.createGain();o.type=r,o.frequency.setValueAtTime(n*i*(.94+Math.random()*.12),a),o.frequency.exponentialRampToValueAtTime(n*i*.82,a+.055),s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(.045,a+.008),s.gain.exponentialRampToValueAtTime(1e-4,a+.06),o.connect(s),s.connect(Sf()||Z.destination),o.start(a),o.stop(a+.07),bp.push(o),o.onended=()=>{bp=bp.filter(e=>e!==o)},yp++}catch{}}function Op(e,t=null,n=Q.stage){let r=wp(e,n);if(!r.length)return t&&t(),!1;dp=r,fp=0,hp=t,vp=performance.now(),delete Af.Enter,delete Af.Space,typeof document<`u`&&document.body&&document.body.classList&&document.body.classList.add(`dialogue-on`);let i=J(`dlg-bars`);return i&&i.classList&&i.classList.add(`on`),Mp(),!0}function kp(e){return Op(`intro`,null,e)}function Ap(){mp&&(clearInterval(mp),mp=null),Ep();let e=J(`dialogue`);e&&(e.style.display=`none`,e.classList&&e.classList.remove(`speaking`));let t=J(`dlg-bars`);t&&t.classList&&t.classList.remove(`on`),typeof document<`u`&&document.body&&document.body.classList&&document.body.classList.remove(`dialogue-on`);let n=hp;hp=null,n&&n()}function jp(e){let t=J(`dlg-portrait`);if(!t)return;t.style.backgroundImage=`url(${au[e]||Sl})`;let n=e===`ibu`||e===`rara`;t.style.backgroundSize=n?`240%`:`cover`,t.style.backgroundPosition=n?`50% 0%`:`center top`}function Mp(){let e=dp[fp];if(!e)return;vp=performance.now();let[t,n,r,i,a]=e,o=J(`dialogue`);if(!o)return;o.style.display=`flex`,o.classList&&(o.className=`expr-`+(a||`idle`)+` speaking`),o.style.animation=`none`,o.offsetWidth,o.style.animation=``,jp(t),J(`dlg-name`).textContent=n+(t!==$.kind&&t!==`ibu`&&t!==`rara`&&!Jf.some(e=>!e.dead&&e.type===t)?` · OFF-SCREEN`:``);let s=J(`dlg-en`);s&&(s.textContent=``),pp=0,J(`dlg-text`).textContent=``,mp&&clearInterval(mp),mp=setInterval(()=>{Vf&&!document.hidden&&(pp++,pp%3==0&&!/\s/.test(r[pp-1]||``)&&Dp(t,a),J(`dlg-text`).textContent=r.slice(0,pp),s&&(s.textContent=(i||``).slice(0,Math.ceil((i||``).length*pp/Math.max(1,r.length)))),pp>=r.length&&(clearInterval(mp),mp=null,o.classList&&o.classList.remove(`speaking`)))},18)}function Np(){if(!Cp()||performance.now()-gp<450)return;let e=dp[fp][2];if(pp<e.length){gp=performance.now(),Ep(),pp=e.length,J(`dlg-text`).textContent=e;let t=J(`dlg-en`);t&&(t.textContent=dp[fp][3]||``),mp&&(clearInterval(mp),mp=null);let n=J(`dialogue`);n&&n.classList&&n.classList.remove(`speaking`)}else fp++,Cp()?Mp():Ap()}function Pp(e=!1){Cp()&&(fp=dp.length,e&&(hp=null),Ap())}addEventListener(`keydown`,e=>{(e.code===`Enter`||e.code===`Space`)&&typeof Gp==`function`&&Gp()?(e.preventDefault&&e.preventDefault(),delete Af.Enter,delete Af.Space,e.repeat||om()):fp<dp.length&&(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault&&e.preventDefault(),delete Af.Enter,delete Af.Space,!e.repeat&&performance.now()-vp>=450&&Np())});{let e=typeof document<`u`&&document.getElementById(`stage`);e&&e.addEventListener&&e.addEventListener(`click`,e=>{typeof Gp==`function`&&Gp()&&!(e.target&&e.target.closest&&e.target.closest(`#dialogue`))&&om()});let t=typeof document<`u`&&document.getElementById(`dialogue`);t&&t.addEventListener&&t.addEventListener(`click`,()=>{typeof Gp==`function`&&Gp()?om():performance.now()-vp<450||Np()});let n=typeof document<`u`&&document.getElementById(`dlg-skip`);n&&n.addEventListener&&n.addEventListener(`click`,e=>{e.stopPropagation(),e.currentTarget&&e.currentTarget.blur&&e.currentTarget.blur(),typeof Gp==`function`&&Gp()?sm():Pp()})}var Fp=[],Ip=0,Lp=0,Rp=null,zp=null,Bp=0,Vp=!1,Hp=0,Up=0,Wp={kai:!1,vex:!1};function Gp(){return Ip<Fp.length}function Kp(){let e=J(`dialogue`);return Gp()&&!!e&&e.style.display===`flex`}function qp(){return{active:Gp(),shot:Ip,total:Fp.length,label:Fp[Ip]?.label||``,line:Fp[Ip]?.line?.[2]||``,t:Lp}}var Jp=(e,t,n)=>e+(t-e)*n,Yp=e=>(e=Y(e,0,1),e*e*(3-2*e));function Xp(e,t,n=0,r=1){if(!Array.isArray(e))return e;let i=Yp((t-n)/r);return Jp(e[0],e[1],i)}function Zp(e,t,n){if(!Array.isArray(e)||!Array.isArray(e[0]))return e??n;let r=n;for(let[n,i]of e)t>=n&&(r=i);return r}function Qp(e){return e===`vex`?[{bg:1,cam:[0,40],dur:4.8,label:`HOME - RARA WAITS AT THE DOOR`,actors:[{k:`rara`,x:235,y:44,face:-1,pose:`worried`},{k:`vex`,x:[60,150],y:44,face:1,pose:[[0,`walk0`],[.7,`idle0`]],weapon:`katana`}],line:[`rara`,`RARA`,`Vex... the Blackout people came again today. I’m scared.`,``,`sad`]},{bg:0,cam:[70,10],dur:4.6,label:`BEFORE MIDNIGHT - BLACKOUT ROOFTOP`,actors:[{k:`vex`,x:[215,185],y:44,face:-1,pose:`idle0`,weapon:`katana`}],line:[`vex`,`VEX`,`This rooftop was my territory. I guarded it for the Blackout.`,``,`sad`]},{bg:1,cam:[0,45],dur:5.2,label:`ONE WEEK AGO - SHOP ALLEY`,actors:[{k:`vex`,x:95,y:44,face:1,pose:`idle0`},{k:`cutter`,x:235,y:44,face:-1,pose:`idle0`,weapon:`katana`,prop:`book`,propScale:.5},{k:`spike`,x:282,y:38,face:-1,pose:`idle0`,weapon:`bat`}],props:[{name:`crate`,x:150,y:36},{name:`barrel`,x:175,y:34}],line:[`cutter`,`CUTTER`,`Your family debt book is mine, Vex. Rara stays safe if you obey.`,``,`smug`]},{bg:1,cam:[45,95],dur:5,label:`A DEBT THAT NEVER EXISTED`,actors:[{k:`vex`,x:[95,125],y:44,face:1,pose:[[0,`idle0`],[.55,`hurt`],[.8,`idle0`]]},{k:`cutter`,x:[235,355],y:44,face:1,pose:[[0,`idle0`],[.45,`walk0`]],weapon:`katana`,prop:`book`,propScale:.5},{k:`spike`,x:[282,385],y:38,face:1,pose:[[0,`idle0`],[.45,`walk0`]],weapon:`bat`}],line:[`vex`,`VEX`,`The debt is forged. You wrote it, then you collect it.`,``,`angry`]},{bg:0,cam:[0,110],dur:4.8,label:`TONIGHT - VEX QUITS THE GANG`,actors:[{k:`vex`,x:[-35,205],y:44,face:1,pose:`walk0`,weapon:`katana`}],line:[`vex`,`VEX`,`Tonight I burn that book. Rara goes free.`,``,`angry`]},{bg:0,cam:[55,35],dur:4.8,label:`ROOFTOP - THE BLACKOUT GUARD WAITS`,actors:[{k:`vex`,x:[55,110],y:44,face:1,pose:[[0,`walk0`],[.6,`idle0`]],weapon:`katana`},{k:`spike`,x:255,y:44,face:-1,pose:`idle0`,weapon:`bat`},{k:`spike`,x:292,y:37,face:-1,pose:`idle0`,weapon:`bat`}],line:[`spike`,`SPIKE`,`The traitor dares come back to our rooftop?`,``,`smug`]}]:[{bg:1,cam:[0,40],dur:4.8,label:`BEFORE THE SHIFT - MOM PACKS LUNCH`,actors:[{k:`ibu`,x:150,y:44,face:1,pose:[[0,`offer`],[.55,`wave`]]},{k:`kai`,x:[228,198],y:44,face:-1,pose:[[0,`idle0`],[.55,`hold`]],prop:`lunchbag`,propFrom:.55,propDx:16,propDz:30}],line:[`ibu`,`MOM`,`Your lunch, Kai. Fried rice, soft-boiled egg. Be careful out there.`,``,`happy`]},{bg:1,cam:[0,55],dur:5,label:`23:47 - KAI, NIGHT COURIER, LAST PACKAGE`,actors:[{k:`kai`,x:[15,185],y:44,face:1,pose:[[0,`walk0`],[.78,`idle0`]],prop:`parcel`,propUntil:.78}],props:[{name:`crate`,x:238,y:36},{name:`crate`,x:262,y:34},{name:`barrel`,x:222,y:33}],line:[`kai`,`KAI`,`One last package to drop off, then home to Mom’s cooking.`,``,`happy`]},{bg:1,cam:[35,85],dur:5.2,label:`THE BLACKOUT SHAKES DOWN THE SHOPS`,actors:[{k:`kai`,x:80,y:44,face:1,pose:`idle0`},{k:`spike`,x:[330,245],y:44,face:-1,pose:[[0,`walk0`],[.55,`idle0`]],weapon:`bat`},{k:`cobra`,x:[365,285],y:38,face:-1,pose:[[0,`walk0`],[.55,`idle0`]],weapon:`wrench`}],props:[{name:`crate`,x:205,y:36},{name:`barrel`,x:188,y:33}],line:[`spike`,`SPIKE`,`This week’s tribute. Pay up, or your shop lights go out for good.`,``,`smug`]},{bg:1,cam:[55,75],dur:4.6,label:`KAI CANNOT JUST WATCH`,actors:[{k:`kai`,x:[80,150],y:44,face:1,pose:[[0,`walk0`],[.6,`idle0`]],prop:`lunchbag`},{k:`spike`,x:245,y:44,face:-1,pose:`idle0`,weapon:`bat`},{k:`cobra`,x:285,y:38,face:-1,pose:`idle0`,weapon:`wrench`}],line:[`kai`,`KAI`,`They already pay rent, Spike. Stop shaking down people’s shops.`,``,`angry`]},{bg:1,cam:[65,85],dur:4.8,label:`MOM’S LUNCH SEIZED AS TRIBUTE`,shakeAt:.42,actors:[{k:`kai`,x:[150,138],y:44,face:1,pose:[[0,`idle0`],[.42,`hurt`],[.75,`idle0`]],prop:`lunchbag`,propUntil:.42},{k:`spike`,x:[245,172],y:44,face:-1,pose:[[0,`dash`],[.45,`idle0`]],weapon:`bat`,prop:`lunchbag`,propFrom:.45},{k:`cobra`,x:285,y:38,face:-1,pose:`idle0`,weapon:`wrench`}],line:[`spike`,`SPIKE`,`Your lunch bag will be tonight’s tribute, courier.`,``,`smug`]},{bg:0,cam:[0,125],dur:4.8,label:`SPIKE FLEES TO THE ROOF - KAI GIVES CHASE`,actors:[{k:`spike`,x:[130,345],y:44,face:1,pose:`walk0`,weapon:`bat`,prop:`lunchbag`,propDx:26,propDz:40},{k:`kai`,x:[-35,215],y:44,face:1,pose:`walk0`}],line:[`kai`,`KAI`,`That’s my mom’s fried rice, soft-boiled egg and all! Give it back!`,``,`angry`]},{bg:0,cam:[60,35],dur:4.6,label:`ROOFTOP - NO WAY DOWN FOR SPIKE`,actors:[{k:`kai`,x:[60,112],y:44,face:1,pose:[[0,`walk0`],[.55,`idle0`]]},{k:`spike`,x:255,y:44,face:-1,pose:`idle0`,weapon:`bat`,prop:`lunchbag`,propDx:-24,propDz:38},{k:`spike`,x:292,y:37,face:-1,pose:`idle0`,weapon:`bat`}],line:[`kai`,`KAI`,`Nobody up here will save you, Spike. Give my lunch back.`,``,`angry`]}]}function $p(e,t){let n=e,r=e===`vex`?`katana`:null,i={kai:[[`The alley below. The trail of my lunch bag leads here.`],[`The dock warehouse. Warden stores the seized goods here.`],[`The station. The last train hasn’t left, Mom’s bag is on board.`],[`The Landlord’s dojo. The Blackout boss waits inside.`]],vex:[[`Down to the alley. Cutter has the book now.`],[`Warden’s warehouse. The forged book is hidden here.`],[`The station. The last train hasn’t left, the book is on board.`],[`The Landlord’s dojo. Tonight that book burns.`]]}[e][t],a=e===`vex`?`VEX`:`KAI`,o=[e,a,i[0],``,`angry`],s=(e,t,i,a,o,s={})=>({bg:e,cam:t,dur:3.4,label:o,actors:[{k:n,x:[i,a],y:44,face:1,pose:`walk0`,weapon:r}],...s});return t===0?[s(0,[40,130],60,345,`DOWN FROM THE ROOF`),{bg:1,cam:[0,45],dur:3.8,label:`LANDING IN THE ALLEY BELOW`,actors:[{k:n,x:[70,165],y:44,z:[85,0],face:1,pose:[[0,`jump`],[.92,`idle0`]],weapon:r}],line:o}]:t===1?[s(1,[30,120],40,345,`THROUGH THE ALLEY TO THE DOCKS`),{bg:2,cam:[0,50],dur:3.8,label:`DOCK WAREHOUSE DOOR`,actors:[{k:n,x:[35,150],y:44,face:1,pose:[[0,`walk0`],[.65,`idle0`]],weapon:r}],props:[{name:`crate`,x:225,y:36},{name:`barrel`,x:255,y:34}],line:o}]:t===2?[s(2,[30,120],40,345,`OUT OF THE WAREHOUSE, RUN TO THE STATION`),{bg:3,cam:[0,60],dur:3.8,label:`PLATFORM - THE LAST TRAIN IS STILL HERE`,actors:[{k:n,x:[30,170],y:44,face:1,pose:`walk0`,weapon:r}],line:o}]:[{bg:3,cam:[0,150],dur:4,label:`THE LAST TRAIN SPEEDS TO THE DOJO`,fx:`speed`,actors:[{k:n,x:150,y:44,face:1,pose:`idle0`,weapon:r}],line:[e,a,e===`kai`?`Hang on, fried rice. Almost there.`:`Hang on, Rara. Almost done.`,e===`kai`?`Hang on, fried rice. We’re almost there.`:`Hang on, Rara. It’s almost over.`,`sad`]},{bg:4,cam:[0,50],dur:3.8,label:`ARRIVING AT THE LANDLORD’S DOJO`,actors:[{k:n,x:[35,150],y:44,face:1,pose:[[0,`walk0`],[.65,`idle0`]],weapon:r}],line:o}]}function em(e){return e===`vex`?[{bg:1,cam:[60,0],dur:4.6,label:`THE FORGED DEBT BOOK BURNS - RARA IS FREE`,fx:`embers`,actors:[{k:`vex`,x:[190,110],y:44,face:-1,pose:[[0,`idle0`],[.4,`walk0`]],weapon:`katana`}],props:[{name:`book`,x:215,y:36}],line:[`vex`,`VEX`,`I’m coming home, Rara. Tonight our lights stay on.`,``,`happy`]},{bg:1,cam:[0,30],dur:4.8,label:`HOME - RARA IS FREE`,actors:[{k:`rara`,x:[245,205],y:44,face:-1,pose:[[0,`wave`],[.5,`hug`]]},{k:`vex`,x:[70,155],y:44,face:1,pose:[[0,`walk0`],[.65,`idle0`]]}],line:[`rara`,`RARA`,`You’re home! The lights... our lights stay on!`,``,`happy`]},{bg:1,cam:[0,30],dur:4.6,label:`A NEW SHIFT`,actors:[{k:`rara`,x:205,y:44,face:-1,pose:`clap`},{k:`vex`,x:155,y:44,face:1,pose:`idle0`}],line:[`vex`,`VEX`,`The Blackout is finished. My new shift: protecting my own family.`,``,`smug`]}]:[{bg:1,cam:[60,0],dur:4.6,label:`LUNCH MADE IT HOME - SHIFT OVER`,actors:[{k:`kai`,x:[210,105],y:44,face:-1,pose:`walk0`,prop:`lunchbag`}],line:[`kai`,`KAI`,`The bag made it home. Shift over, Mom. I’m coming home.`,``,`happy`]},{bg:1,cam:[0,30],dur:4.8,label:`HOME - MOM IS WAITING`,actors:[{k:`ibu`,x:[245,205],y:44,face:-1,pose:[[0,`wave`],[.5,`hug`]]},{k:`kai`,x:[70,155],y:44,face:1,pose:[[0,`walk0`],[.65,`idle0`]],prop:`lunchbag`}],line:[`ibu`,`MOM`,`You made it home. Come eat, the egg is still soft-boiled.`,``,`happy`]},{bg:1,cam:[0,30],dur:4.6,label:`TOMORROW NIGHT`,actors:[{k:`ibu`,x:205,y:44,face:-1,pose:`clap`},{k:`kai`,x:155,y:44,face:1,pose:`idle0`,prop:`lunchbag`}],line:[`kai`,`KAI`,`Tomorrow night? Let the Blackout work overtime thinking about me.`,``,`smug`]}]}function tm(e){for(let t of e){$d[t.bg]&&$d[t.bg].ensure();for(let e of t.actors||[]){let t=e.k===`hero`?$.kind:e.k;Zu[t]&&Zu[t].ensure(),id[t]&&id[t].ensure(),cd[t]&&cd[t].ensure(),xd[t]&&xd[t].ensure()}}}function nm(e,t){if(!e||!e.length)return t&&t(),!1;Fp=e,Ip=0,Rp=t||null,Bp=performance.now(),delete Af.Enter,delete Af.Space,Q.mode=`cutscene`,fm(!1),Jf=[],Yf=[],Xf=[],Zf=[],Qf=[],$f=[],Q.goArrow=!1,Q.hits=0,Q.hitsT=0,Q.msgT=0,J(`message`).style.opacity=0,Q.bossCardT=0,J(`boss-card`).style.display=`none`,J(`boss-bar-wrap`).style.display=`none`,J(`overlay`).style.display=`none`,document.body&&document.body.classList&&document.body.classList.add(`dialogue-on`);let n=J(`dlg-bars`);return n&&n.classList&&n.classList.add(`on`),tm(e),rm(),!0}function rm(){let e=Fp[Ip];if(!e)return;Lp=0,Vp=!1,Bp=performance.now(),rf(e.bg);let t=e.line,n=J(`dialogue`);if(!n)return;t?n.style.display=`flex`:(n.style.display=`none`,ip(e.label||``,Math.min(2.6,e.dur))),n.classList&&(n.className=`expr-`+(t&&t[4]||`idle`)+` speaking`);let r=t?t[0]:$.kind;jp(r),J(`dlg-name`).textContent=t?t[1]:``,t&&e.label&&ip(e.label,1.6);let i=J(`dlg-en`);i&&(i.textContent=``);let a=J(`dlg-next`);a&&(a.textContent=`TAP / ENTER - NEXT ▸`);let o=t?t[2]:``,s=0;Hp=0,J(`dlg-text`).textContent=``,zp&&clearInterval(zp),zp=setInterval(()=>{Vf&&!document.hidden&&(s++,Hp=s,t&&s%3==0&&!/\s/.test(o[s-1]||``)&&Dp(r,t[4]),J(`dlg-text`).textContent=o.slice(0,s),i&&t&&(i.textContent=(t[3]||``).slice(0,Math.ceil((t[3]||``).length*s/Math.max(1,o.length)))),s>=o.length&&(clearInterval(zp),zp=null,n.classList&&n.classList.remove(`speaking`)))},18)}function im(){zp&&(clearInterval(zp),zp=null),Ep(),Fp=[],Ip=0,Lp=0;let e=J(`dialogue`);e&&(e.style.display=`none`,e.classList&&e.classList.remove(`speaking`));let t=J(`dlg-bars`);t&&t.classList&&t.classList.remove(`on`),document.body&&document.body.classList&&document.body.classList.remove(`dialogue-on`);let n=J(`dlg-next`);n&&(n.textContent=`ENTER / TAP - NEXT ▸`);let r=Rp;Rp=null,r&&r()}function am(){Gp()&&(Rp=null,im())}function om(){if(!Gp()||performance.now()-Bp<450||performance.now()-Up<450)return;let e=Fp[Ip]?.line?.[2]||``;e&&Hp<e.length?(Up=performance.now(),Hp=e.length,zp&&(clearInterval(zp),zp=null),Ep(),J(`dlg-text`).textContent=e):(Ep(),Ip++,Gp()?rm():im())}function sm(){Gp()&&(Ip=Fp.length,im())}function cm(e){if(!Gp())return;let t=Fp[Ip];Lp+=e,Q.time+=e;let n=Y(Lp/t.dur,0,1);t.cam&&(Q.camX=Jp(t.cam[0],t.cam[1],Yp(n))),t.shakeAt&&!Vp&&n>=t.shakeAt&&(Vp=!0,Q.shake=.55,Df(.06,.09,!1)),t.fx===`speed`&&Math.random()<.75&&Qf.push({x:Q.camX+330,y:pu(30,52),z:pu(18,95),vx:-pu(190,300),vy:0,vz:0,t:.55,col:`#9fb4d8`}),t.fx===`embers`&&Math.random()<.6&&Qf.push({x:215+pu(-12,12),y:36,z:pu(4,26),vx:pu(-9,9),vy:0,vz:pu(16,34),t:pu(.5,1.1),col:`#ffb35a`});for(let n of Qf)n.t-=e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,t.fx!==`embers`&&(n.vz-=60*e),n.z<0&&(n.z=0);Qf=Qf.filter(e=>e.t>0),Q.shake=Math.max(0,Q.shake-e*2.4),Lp>=t.dur&&om()}function lm(){let e=Fp[Ip];if(!e)return;let t=Y(Lp/e.dur,0,1);for(let n of e.props||[])Yd(n.name,Xp(n.x,t),n.y||40,n.z||2,1,!1,n.scale||1,n.rot||0,!1);let n=[...e.actors||[]].sort((e,t)=>(e.y||44)-(t.y||44));for(let e of n){let r=e.k===`hero`?$.kind:e.k,i=Xp(e.x,t,e.delay||0,e.span||1),a=e.y||44,o=Xp(e.z??0,t)+(e.arc?Math.sin(t*Math.PI)*e.arc:0),s=Zp(e.face,t,1),c=Zp(e.pose,t,`idle0`),l=Lp*7+(e.phase||0);Im._key=`cut-`+r+`-`+n.indexOf(e),Im(r,i,a,o,s,c,Uf[r]?.scale||1,0,!1,l,e.weapon||null,.3,r===$.kind),e.prop&&t>=(e.propFrom||0)&&t<=(e.propUntil??1)&&Yd(e.prop,i+s*(e.propDx||19),a,o+(e.propDz||31),s,!0,e.propScale||(e.prop===`parcel`?.82:e.prop===`lunchbag`?.9:.95),e.prop===`parcel`||e.prop===`book`?0:-.12*s,!0)}for(let e of Qf)Km(`spark`,e.x,e.y,e.z,.2,1,1,e.col)}function um(e,t={}){Gp()&&!t.fromCutscene&&am();let n=Wf[e];Q.stage=e,Q.wave=-1,Q.camX=0,Q.gateX=320,Q.timer=99,Q.bossSpawned=!1,Q.goArrow=!1,Jf=[],Yf=[],Xf=[],Zf=[],Qf=[],$f=[{x:240,y:42,hp:22,dead:!1,kind:`barrel`},{x:620,y:36,hp:22,dead:!1,kind:`trashcan`},{x:1010,y:44,hp:22,dead:!1,kind:`crate`},{x:1360,y:38,hp:22,dead:!1,kind:`box`},{x:430,y:34,hp:16,dead:!1,kind:`cone`},{x:820,y:34,hp:16,dead:!1,kind:`cone`}],Object.assign($,{x:70,y:44,z:0,vx:0,vy:0,vz:0,mvx:0,mvy:0,hp:$.maxHp,face:1,state:`idle`,t:0,weapon:t.keepWeapon?$.weapon:null,weaponDur:t.keepWeapon?$.weaponDur:0,iframes:0,dead:!1,grabbed:null,atkCd:0,dashCd:0,combo:0,comboT:0}),Q.hits=0,Q.hitsT=0,rf(n.bg);for(let e of new Set([...n.waves.flat(),n.boss]))Zu[e]&&Zu[e].ensure(),id[e]&&id[e].ensure(),cd[e]&&cd[e].ensure(),xd[e]&&xd[e].ensure();let r=Wf[e+1];if(r){$d[r.bg]&&$d[r.bg].ensure();for(let e of new Set([...r.waves.flat(),r.boss]))Zu[e]&&Zu[e].ensure(),id[e]&&id[e].ensure(),cd[e]&&cd[e].ensure(),xd[e]&&xd[e].ensure()}Q.bossCardT=0,J(`boss-card`).style.display=`none`,J(`boss-bar-wrap`).style.display=`none`,J(`wave-label`).textContent=n.name,lp(),t.skipIntro||kp(e)}function dm(e){if(!qf[e])return;$.kind=e,$.maxHp=qf[e].maxHp,$.hp=$.maxHp;let t=J(`p-name`);t&&(t.textContent=qf[e].name),tf(document.getElementById(`p-portrait`),e);for(let t of Object.keys(qf)){let n=document.getElementById(`hero-`+t);n&&n.classList&&n.classList.toggle(`selected`,t===e)}}{let e=document.getElementById(`face-kai`),t=document.getElementById(`face-vex`);e&&(e.style.backgroundImage=`url(${Sl})`),t&&(t.style.backgroundImage=`url(${El})`);for(let e of Object.keys(qf)){let t=document.getElementById(`hero-`+e);t&&t.addEventListener&&t.addEventListener(`click`,t=>{t.stopPropagation(),t.currentTarget&&t.currentTarget.blur&&t.currentTarget.blur(),dm(e),Df(.04,.04,!0)})}}function fm(e){Q.paused=!!e&&Q.mode===`play`;let t=J(`pause-overlay`);t&&t.style&&(t.style.display=Q.paused?`flex`:`none`)}function pm(){Q.mode===`play`&&!Cp()&&(fm(!Q.paused),yf())}{let e=typeof document<`u`&&document.getElementById(`pause-btn`);e&&e.addEventListener&&e.addEventListener(`click`,e=>{e.stopPropagation(),e.currentTarget&&e.currentTarget.blur&&e.currentTarget.blur(),pm()});let t=typeof document<`u`&&document.getElementById(`resume-btn`);t&&t.addEventListener&&t.addEventListener(`click`,e=>{e.stopPropagation(),e.currentTarget&&e.currentTarget.blur&&e.currentTarget.blur(),fm(!1)});let n=typeof document<`u`&&document.getElementById(`restart-btn`);n&&n.addEventListener&&n.addEventListener(`click`,e=>{e.stopPropagation(),e.currentTarget&&e.currentTarget.blur&&e.currentTarget.blur(),fm(!1),gm()});let r=typeof document<`u`&&document.getElementById(`menu-btn`);r&&r.addEventListener&&r.addEventListener(`click`,e=>{e.stopPropagation(),e.currentTarget&&e.currentTarget.blur&&e.currentTarget.blur(),hm()})}var mm=0;function hm(){mm++,fm(!1),am(),Pp(!0),Q.mode=`title`,Jf=[],Yf=[],Q.bossCardT=0,J(`boss-card`).style.display=`none`,J(`boss-bar-wrap`).style.display=`none`;let e=J(`overlay`);e.style.display=`flex`,J(`title`).innerHTML=`NIGHT SHIFT<br/>BRAWL`,J(`subtitle`).textContent=`ONE NIGHT SHIFT. FIVE STAGES. EVERY THUG IN THE CITY.`,J(`controls`).innerHTML=`ARROWS/WASD - MOVE · Z/J - PUNCH · E/U - PICK UP · X/K - KICK<br/>C/L - JUMP · SHIFT/I - DASH · V/O - BLOCK · B - SPECIAL (SP FULL) · ESC/P - PAUSE · M - MUSIC`,J(`start-hint`).textContent=`PRESS ENTER OR TAP START`;let t=J(`start-btn`);t&&(t.innerHTML=`▶ &nbsp;START GAME`),Q.score=0,Q.lives=3,Q.meter=0,Q.hits=0,Q.timer=99,Xf=[],Zf=[],Qf=[],$.weapon=null,$.dead=!1,$.hp=$.maxHp,$.state=`idle`,$.grabbed=null,Q.bossSpawned=!1,Q.wave=-1,Q.camX=0,Q.gateX=320,Q.clearT=0,Q.hitStop=0,Q.shake=0,Q.pendingWaveMsg=null,Q.goArrow=!1,$f=[]}function gm(){mm++,Q.score=0,Q.lives=3,Q.meter=0,Q.hits=0,fm(!1),dm($.kind),J(`overlay`).style.display=`none`,Wp[$.kind]=!0,nm(Qp($.kind),()=>{Q.mode=`play`,um(0,{skipIntro:!0,fromCutscene:!0})})}function _m(e){delete Af.Enter,delete Af.Space,Q.paused=!1;let t=J(`pause-overlay`);t&&t.style&&(t.style.display=`none`),Q.mode=e?`win`:`over`;let n=J(`overlay`);n.style.display=`flex`,J(`title`).innerHTML=e?`SHIFT<br/>COMPLETE!`:`GAME<br/>OVER`,J(`subtitle`).textContent=(e?`THE CITY IS SAFE TONIGHT. `:qf[$.kind].name+` FELL AT `+(Wf[Q.stage]?.name||``)+`. `)+`SCORE `+Q.score,J(`controls`).innerHTML=`ARROWS/WASD - MOVE · Z/J - PUNCH · E/U - PICK UP · X/K - KICK<br/>C/L - JUMP · SHIFT/I - DASH · V/O - BLOCK · B - SPECIAL (SP FULL) · ESC/P - PAUSE · M - MUSIC`,J(`start-hint`).textContent=`PRESS ENTER TO PLAY AGAIN`;let r=J(`start-btn`);r&&(r.innerHTML=`▶ &nbsp;PLAY AGAIN`),e&&Of.clear()}function vm(e,t,n,r={}){let i=r.dir||$.face;if(e.dead||e.state===`down`||e.state===`bossintro`||e.iframes>0&&!r.launch)return!1;if(!r.launch&&e.hp>t&&(e.blockCd||0)<=0&&(e.type===`cobra`||e.type===`gorate`)&&[`chase`,`walk`,`idle`].includes(e.state)&&Math.random()<.22)return e.blockCd=2.2,e.hp=Math.max(1,e.hp-1),ap(e.x,e.y,30),Of.block(),ip(`BLOCKED!`,.4),`blocked`;if(Uf[e.type].boss&&e.phase>=2&&!r.heavyHit&&!r.launch&&e.blockCd<=0&&[`chase`,`walk`,`idle`,`recover`].includes(e.state)&&Math.random()<.3)return e.hp=Math.max(1,e.hp-1),e.blockCd=2.4,e.atkCd=Math.min(e.atkCd,.28),e.face=$.x>=e.x?1:-1,ap(e.x-i*16,e.y,34),Of.block(),ip(`BOSS BLOCKED!`,.5),`blocked`;e.hp-=t,e.flash=.09,Uf[e.type].boss||(e.token=!1),ap(e.x-i*14,e.y,30),op(e.x-i*10,e.y,r.heavyHit?14:7),Q.score+=10,Q.lastGain=10,Q.hits++,Q.hitsT=2.2,$.state!==`special`&&(Q.meter=Y(Q.meter+(r.heavyHit?7:4),0,100));let a=Uf[e.type].heavy;return e.hp<=0?(e.dead=!0,e.state=`down`,e.downT=1.6,e.vx=n*i,e.vz=r.launch?85:40,Q.score+=Uf[e.type].score,Q.lastGain=Uf[e.type].score,Of.down(),e.hasWeapon&&e.weapon&&(bm(e.weapon,e.x,e.y),e.hasWeapon=!1),Q.hitStop=Math.max(Q.hitStop,.09),Q.shake=Math.min(1,Q.shake+.45),!0):Uf[e.type].boss?(e.poise=(e.poise||0)+t*(r.heavyHit?1.7:1)*(r.launch?1.35:1),r.stunned&&(e.poise+=18),e.poise>=(e.poiseMax||50)?(e.poise=0,e.poiseMax=Math.round((e.poiseMax||50)*1.18),e.token=!1,e.comboLeft=0,e.state=`down`,e.downT=1.05,e.vx=n*.8*i,e.vz=70,e.stunned=0,e.hasWeapon&&e.weapon&&Math.random()<.65&&(bm(e.weapon,e.x,e.y),e.hasWeapon=!1),ip(`GUARD BROKEN: `+Uf[e.type].name+`!`,1),Of.heavy(),Q.hitStop=Math.max(Q.hitStop,.1),Q.shake=Math.min(1,Q.shake+.55)):(e.vx+=n*.05*i,r.stunned&&(e.stunned=Math.max(e.stunned,Math.min(r.stunned,.3)))),Q.hitStop=Math.max(Q.hitStop,r.heavyHit?.07:.04),Q.shake=Math.min(1,Q.shake+(r.heavyHit?.35:.15)),Of[r.weaponHit?`weapon`:r.kickHit?`kick`:r.heavyHit?`heavy`:`punch`](),!0):(r.stunned&&(e.stunned=Math.max(e.stunned,r.stunned)),!a||r.forceDown?r.launch||t>=16?(e.state=`down`,e.downT=.85,e.vx=n*i,e.vz=r.launch?95:50,e.token=!1,e.hasWeapon&&e.weapon&&Math.random()<.8&&(bm(e.weapon,e.x,e.y),e.hasWeapon=!1)):(e.state=`hurt`,e.t=.28,e.vx=n*.45*i):(e.state=`hurt`,e.t=.16,e.vx=n*.12*i),Q.hitStop=Math.max(Q.hitStop,r.heavyHit?.085:.055),Q.shake=Math.min(1,Q.shake+(r.heavyHit?.4:.18)),Of[r.weaponHit?`weapon`:r.kickHit?`kick`:r.heavyHit?`heavy`:`punch`](),!0)}function ym(e,t){if(!($.iframes>0||$.dead||Q.mode!==`play`)){if($.state===`block`){if($.guard=($.guard??100)-e*1.6,$.guard<=0&&($.guard=45,$.state=`hurt`,$.t=.5,$.hp-=Math.round(e*.6),$.iframes=.8,ip(`GUARD BREAK!`,.9),Of.heavy(),op($.x,$.y,16),$.hp>0)||($.hp-=Math.max(1,Math.round(e*.25)),$.iframes=Math.max($.iframes,.35),$.x+=($.x<t?-1:1)*7,ap($.x,$.y,30),op($.x,$.y,6),Of.block(),$.hp>0))return}else $.hp-=e,$.flash=.1,$.iframes=1.1,$.state=`hurt`,$.t=.32,$.vx=($.x<t?-1:1)*95,Q.hitStop=Math.max(Q.hitStop,.07),Q.shake=Math.min(1,Q.shake+.5),Of.hurt();if($.hp<=0){if(Q.lives--,Q.lives<0){$.dead=!0,$.state=`down`;let e=mm,t=()=>{e===mm&&Q.mode===`play`&&(Q.paused?setTimeout(t,300):_m(!1))};setTimeout(t,900)}else{$.hp=$.maxHp,$.x=Math.max(40,$.x-60),$.iframes=3;for(let e of Jf)!e.dead&&e.state!==`bossintro`&&(e.x=Y(e.x+90,20,Wf[Q.stage].length-56));ip(`GET UP! x`+Q.lives,1.3)}}}}function bm(e,t,n,r){Yf.push({type:e,dur:r,x:Y(t,24,Wf[Q.stage].length-24),y:Y(n,28,50),t:25,vz:0,z:0,vx:pu(-26,26)})}function xm(){let e=null,t=1e9;for(let n of Yf){if(n.z>=8||(n.type===`food`||n.type===`medkit`)&&$.hp>=$.maxHp&&Yf.some(e=>e!==n&&e.type!==`food`&&e.type!==`medkit`&&Math.abs(e.x-$.x)<24&&Math.abs(e.y-$.y)<16))continue;let r=Math.hypot(n.x-$.x,(n.y-$.y)*1.6);Math.abs(n.x-$.x)<24&&Math.abs(n.y-$.y)<16&&r<t&&(t=r,e=n)}return e}function Sm(e){return e?(e.type===`food`||e.type===`medkit`)&&$.hp>=$.maxHp?(ip(`HP FULL`,.6),!1):(Yf.splice(Yf.indexOf(e),1),e.type===`food`||e.type===`medkit`?($.hp=Y($.hp+(e.type===`medkit`?55:35),0,$.maxHp),Q.score+=200,$.state=`pickup`,$.t=.3,$.pickupType=e.type,Of.pickup(),ip(e.type===`medkit`?`HP +55`:`HP +35`,.8),!0):($.weapon&&bm($.weapon,$.x-$.face*14,$.y,$.weaponDur),$.weapon=e.type,$.weaponDur=e.dur??Gf[e.type].dur,$.state=`pickup`,$.t=.34,$.pickupType=e.type,Of.pickup(),op($.x,$.y,10,0xd8a43c),ip(Gf[e.type].name+`!`,.7),!0)):!1}function Cm(e){for(let e of[`KeyZ`,`KeyJ`,`KeyX`,`KeyK`])delete Tm[e];if($.atkCd>0||$.state===`hurt`||$.dead)return;if(e===`punch`&&!$.weapon){let e=$.z<=0&&!$.grabbed&&Jf.find(e=>!e.dead&&!Uf[e.type].boss&&e.state!==`grabbed`&&(e.stunned>0||e.state===`down`)&&Math.abs(e.x-$.x)<34&&Math.abs(e.y-$.y)<18);if(e&&!$.grabbed){$.grabbed=e,e.state=`grabbed`,e.t=1.6,e.token=!1,$.state=`grab`,$.t=.2;return}}if($.grabbed){let e=$.grabbed;$.grabbed=null,e.state=`hurt`,vm(e,Math.max(1,Math.round(14*qf[$.kind].dmgMul)),200,{forceDown:!0,launch:!0,heavyHit:!0}),e.dead||(e.state=`down`,e.downT=1),e.vx=$.face*230,e.vz=110,e.thrown=!0,$.state=`throw`,$.t=.3,$.atkCd=.38;return}let t,n,r,i,a={};if($.weapon&&e!==`kick`){let e=Gf[$.weapon];if(t=e.dmg,n=e.range,r=e.cd,i=e.knock,a={stunned:e.stunned||0,launch:$.weapon===`bat`,heavyHit:!0,weaponHit:!0},$.state=`swing`,$.t=.32,e.thrown){Xf.push({type:$.weapon,x:$.x+$.face*18,y:$.y,z:30,vx:$.face*330,t:1.1,from:`player`}),$.weapon=null,$.atkCd=r,Of.heavy();return}}else e===`kick`?(t=11,n=38,r=.42,i=165,a={launch:!0,heavyHit:!0,kickHit:!0},$.state=`kick`,$.t=.3,$.combo=0):($.combo=$.comboT>0?$.combo%3+1:1,$.comboT=.85,t=[7,8,13][$.combo-1],n=34,r=.3,i=[55,70,190][$.combo-1],a={launch:$.combo===3,heavyHit:$.combo===3},$.state=`punch`+$.combo,$.t=.24,$.x+=$.face*5);let o=$.weapon;t=Math.max(1,Math.round(t*qf[$.kind].dmgMul)),$.atkCd=r*qf[$.kind].cdMul;let s=!1;for(let e of $f){if(e.dead)continue;let r=(e.x-$.x)*$.face;if(r>-12&&r<n+14&&Math.abs(e.y-$.y)<19&&(e.hp-=t,s=!0,op(e.x,e.y,8),e.hp<=0)){e.dead=!0,Q.score+=150,op(e.x,e.y,22),Of.heavy();let t=Math.random();t<.4?Yf.push({type:`food`,x:e.x,y:Y(e.y,28,50),t:25,z:0,vz:0,vx:0}):t<.55?Yf.push({type:`medkit`,x:e.x,y:Y(e.y,28,50),t:25,z:0,vz:0,vx:0}):bm(Kf[Math.floor(Math.random()*Kf.length)],e.x,e.y)}}for(let r of Jf){if(r.dead||r.state===`down`||r.state===`grabbed`)continue;let o=(r.x-$.x)*$.face;if(o>-12&&o<n+($.weapon?16:10)&&Math.abs(r.y-$.y)<($.weapon?26:23)&&Math.abs((r.z||0)-$.z)<46){let n=vm(r,t,i,a);if(n===!0?s=!0:n===`blocked`&&s!==!0&&(s=`blocked`),!$.weapon&&e===`punch`&&$.combo<3)break}}s&&e!==`kick`&&o===`bottle`&&op($.x+$.face*26,$.y,16,4173402),s===!0&&e!==`kick`&&o&&$.weapon===o&&($.weaponDur--,$.weaponDur<=0&&(ip(`WEAPON BROKE!`,.8),o===`bottle`&&op($.x+$.face*20,$.y,22,8052874),$.weapon=null)),s||Of.whiff()}var wm=!1,Tm={};function Em(e){return Af[e]?(Tm[e]=.18,!0):Tm[e]>0}function Dm(e){wm=!0;let t=$;for(let t in Tm)Tm[t]-=e;t.atkCd-=e,t.comboT-=e,t.iframes-=e,t.flash-=e,t.t-=e,t.dashCd-=e,t.state!==`block`&&(t.guard=Math.min(100,(t.guard??100)+e*16)),t.comboT<=0&&(t.combo=0);let n=[`punch1`,`punch2`,`punch3`,`kick`,`swing`,`grab`,`pickup`,`throw`,`hurt`,`dash`,`special`].includes(t.state)&&t.t>0,r=(kf.KeyV||kf.KeyO)&&t.z<=0&&!t.dead&&!n;if((Em(`ShiftLeft`)||Em(`ShiftRight`)||Em(`KeyI`))&&t.dashCd<=0&&t.state!==`hurt`&&!n&&!t.grabbed&&!t.dead&&(t.state=`dash`,t.t=.22,t.dashCd=.55,t.iframes=Math.max(t.iframes,.26),t.vx=t.face*320,Df(.09,.05,!1),op(t.x,t.y,8)),t.state===`dash`&&(t.x+=t.vx*e),r&&t.state!==`dash`&&(t.state=`block`,t.t=.12,t.mvx=0,t.mvy=0),Em(`KeyB`)&&Q.meter>=100&&t.state!==`hurt`&&!t.grabbed&&!t.dead&&!n&&(Q.meter=0,t.state=`special`,t.t=ud,t.spHit1=!1,t.spHit2=!1,t.iframes=Math.max(t.iframes,1),t.mvx=0,t.mvy=0,ip(t.kind===`vex`?`PHANTOM CYCLONE!`:`CYCLONE KICK!`,1),Of.specialCharge(),op(t.x,t.y,18,t.kind===`vex`?3135688:0xd8a43c)),t.state===`special`&&t.t>0){let n=ud-t.t,r=t.kind===`vex`?3135688:0xd8a43c;n<.27?Math.random()<.75&&op(t.x+pu(-20,20),t.y,2,r):n<.74&&(t.x+=t.face*46*e,Math.random()<.9&&op(t.x,t.y,3,r));let i=(e,i,a,o,s)=>{if(e||n<i)return e;let c=!1;for(let e of Jf)!e.dead&&Math.abs(e.x-t.x)<74&&Math.abs(e.y-t.y)<30&&vm(e,Math.max(1,Math.round(a*qf[t.kind].dmgMul)),o,{forceDown:s,launch:s,heavyHit:!0,dir:Math.sign(e.x-t.x)||t.face})&&(c=!0);return Of.specialHit(),Q.shake=Math.max(Q.shake,c?1:.55),Q.hitStop=Math.max(Q.hitStop,c?.07:.03),op(t.x+t.face*22,t.y,c?24:12,r),!0};t.spHit1=i(t.spHit1,.4,15,170,!1),t.spHit2=i(t.spHit2,.6,15,240,!0)}t.state===`special`&&t.t<=0&&(t.state=`idle`),(Em(`KeyE`)||Em(`KeyU`))&&t.z<=0&&!t.dead&&t.state!==`hurt`&&!t.grabbed&&!n&&!r&&Sm(xm());let i=0,a=0,o=[`punch1`,`punch2`,`punch3`,`kick`,`swing`,`grab`,`pickup`,`throw`,`hurt`,`dash`,`special`].includes(t.state)&&t.t>0;if(!r){if(!o&&t.state!==`special`&&!t.dead){(kf.ArrowLeft||kf.KeyA)&&(i=-1,t.face=-1),(kf.ArrowRight||kf.KeyD)&&(i=1,t.face=1),(kf.ArrowUp||kf.KeyW)&&(a=1),(kf.ArrowDown||kf.KeyS)&&(a=-1);let r=t.z>0?118:qf[t.kind].speed,o=i&&a?.82:1,s=1-Math.exp(-(i||a?9:11)*e);t.mvx=fu(t.mvx,i*r*o,s),t.mvy=fu(t.mvy,a*52*o,s),t.x+=t.mvx*e,t.y+=t.mvy*e;let c=Y(Math.hypot(t.mvx/qf[t.kind].speed,t.mvy/52),0,1.15);i||a||c>.12?(t.state=t.z>0?`jump`:`walk`,t.walkT+=e*9*Math.max(c,.25)):t.z<=0&&!n&&(t.state=`idle`),(Em(`KeyZ`)||Em(`KeyJ`))&&Cm(`punch`),(Em(`KeyX`)||Em(`KeyK`))&&Cm(`kick`),(Af.KeyC||Af.KeyL)&&t.z<=0&&(t.vz=200,t.state=`jump`,Of.jump())}else{let n=Math.exp(-11*e);t.mvx*=n,t.mvy*=n,t.state!==`dash`&&(t.x+=t.mvx*e,t.y+=t.mvy*e)}}t.state===`hurt`&&(t.x+=t.vx*e,t.vx*=.001**e),(t.z>0||t.vz>0)&&(t.z+=t.vz*e,t.vz-=720*e,t.z<=0&&(t.z=0,t.vz=0,n||(t.state=`idle`)));let s=Wf[Q.stage],c=Jf.some(e=>!e.dead)?Math.min(Q.gateX,s.length-24):s.length-24;if(t.x=Y(t.x,22,c),t.y=Y(t.y,ep,tp),t.grabbed){let n=t.grabbed;n.x=t.x+t.face*22,n.y=t.y,n.z=14,n.t-=e,n.t<=0&&(t.grabbed=null,n.state=`hurt`,n.t=.3)}}function Om(e){let t=Uf[e.type],n=($.x-e.x)*e.face,r=e.atkKind||`normal`,i=(r===`rush`?54:r===`slam`?58:t.range)+(e.hasWeapon?10:0),a=(e.dmgMul||1)*(r===`slam`?1.15:r===`rush`||r===`phantom`?1.1:1);r===`slam`?(Q.shake=Math.min(1,Q.shake+.85),ap(e.x+e.face*38,e.y,6),op(e.x+e.face*38,e.y,22),Of.heavy(),Math.abs($.x-e.x)<76&&Math.abs($.y-e.y)<21&&$.z<10&&ym(Math.round(t.dmg*a),e.x)):n>-12&&n<i&&Math.abs($.y-e.y)<16&&$.z<22?ym(Math.round((t.dmg+(e.hasWeapon?2:0))*a),e.x):Of.whiff()}function km(e,t){let n=Uf[e.type];if(e.flash-=t,e.atkCd-=t,e.t-=t,e.iframes-=t,e.specialCd=(e.specialCd||0)-t,e.blockCd=(e.blockCd||0)-t,e.poise>0&&e.state!==`down`&&(e.poise=Math.max(0,e.poise-t*7)),(e.z>0||e.vz>0)&&(e.z+=e.vz*t,e.vz-=980*t,e.z<=0&&(e.z=0,e.vz=0)),e.thrown&&e.state===`down`&&Math.abs(e.vx)>60)for(let t of Jf)t!==e&&!t.dead&&t.state!==`down`&&Math.abs(t.x-e.x)<24&&Math.abs(t.y-e.y)<14&&(vm(t,12,160,{forceDown:!0,launch:!0,heavyHit:!0,dir:Math.sign(e.vx)||1}),e.thrown=!1);switch(e.state){case`bossintro`:e.face=$.x>=e.x?1:-1,e.t<=0&&(e.state=`chase`);return;case`grabbed`:return;case`down`:e.x=Y(e.x+e.vx*t,20,Wf[Q.stage].length-56),e.vx*=.002**t,e.downT-=t,e.downT<=0&&!e.dead&&(e.state=`chase`,e.iframes=.4,e.thrown=!1);return;case`hurt`:e.x=Y(e.x+e.vx*t,20,Wf[Q.stage].length-56),e.vx*=.001**t,e.stunned>0&&(e.stunned-=t,e.t=Math.max(e.t,.1)),e.t<=0&&e.stunned<=0&&(e.state=`chase`);return;case`windup`:e.atkKind!==`rush`&&!Uf[e.type]?.boss&&(e.face=$.x>=e.x?1:-1),e.t<=0&&(e.state=`strike`,e.t=e.atkKind===`rush`?.26:.16,Om(e));return;case`strike`:if(e.atkKind===`rush`&&(e.x=Y(e.x+e.face*285*t,20,Wf[Q.stage].length-20),e.walkT+=t*14,op(e.x,e.y,1)),e.atkKind===`phantom`&&(e.x=Y(e.x+e.face*190*t,20,Wf[Q.stage].length-20)),e.t<=0){if(e.comboLeft>0){e.comboLeft--,e.state=`windup`,e.face=$.x>=e.x?1:-1,e.t=e.type===`cutter`?.34:e.type===`landlord`?.62:.44;return}e.state=`recover`,e.t=e.type===`cobra`?.32:Uf[e.type].boss?.42:.55,e.token=!1,e.atkKind=`normal`}return;case`recover`:e.face=$.x>=e.x?1:-1,e.type===`cobra`&&(e.x-=e.face*70*t,e.walkT+=t*12),e.t<=0&&(e.state=`chase`);return}if(e.stunned>0){e.stunned-=t,e.state=`hurt`,e.t=Math.max(e.t,.1);return}if(n.boss){let t=e.hp/e.maxHp;e.type===`warden`?(e.phase===1&&t<.66&&(e.phase=2,e.hasWeapon&&(bm(e.weapon||`crowbar`,e.x,e.y),e.hasWeapon=!1),ip(`WARDEN ENRAGED!`,1.2)),e.phase===2&&t<.33&&(e.phase=3,e.minionsCalled||(e.minionsCalled=!0,cp(`spike`,e.x-120,36),cp(`spike`,e.x+120,48),ip(`WARDEN CALLS BACKUP!`,1.2)))):t<.5&&e.phase===1&&(e.phase=2,e.poise=0,ip(n.name+` ENRAGED!`,1.1),e.type===`landlord`&&!e.minionsCalled&&(e.minionsCalled=!0,cp(`bruno`,e.x-130,36),ip(`LANDLORD CALLS BRUNO!`,1.2)))}let r=$.x-e.x,i=$.y-e.y,a=Math.abs(r);e.face=r>=0?1:-1;let o=Jf.filter(e=>e.token&&!e.dead).length,s=e.type===`cobra`?n.range-2:n.range-4,c=$.x+(e.slotSide||1)*s,l=Y($.y+(e.slotLane||0),28,50);if(n.boss&&e.specialCd<=0&&e.atkCd<=0&&(e.token||o<2)){if(e.type===`cutter`&&a>64&&a<205){ap(e.x,e.y,34),op(e.x,e.y,16,0x9a4ae0),e.x=Y($.x+($.face||1)*52,24,Wf[Q.stage].length-24),e.y=$.y,e.face=$.x>=e.x?1:-1,ap(e.x,e.y,34),e.token=!0,e.state=`windup`,e.atkKind=`phantom`,e.t=.5,e.comboLeft=+(e.phase>=2),e.atkCd=1.15,e.specialCd=4.4,ip(`PHANTOM SLASH!`,.7);return}if(e.type===`warden`&&a>72&&a<190&&Math.abs(i)<17){e.token=!0,e.state=`windup`,e.atkKind=`rush`,e.t=.58,e.comboLeft=0,e.atkCd=1.5,e.specialCd=4.8,ip(`WARDEN RUSH!`,.7);return}if(e.type===`landlord`&&a<82&&Math.abs(i)<19){e.token=!0,e.state=`windup`,e.atkKind=`slam`,e.t=.8,e.comboLeft=+(e.phase>=2),e.atkCd=1.8,e.specialCd=4.6,ip(`LANDLORD SLAM - JUMP!`,.8);return}}if(a<n.range+6&&Math.abs(i)<16&&e.atkCd<=0&&(e.token||o<2)){e.token=!0,e.state=`windup`,e.atkKind=`normal`,e.t=n.windup*(n.boss&&e.phase>=2?.8:1),e.comboLeft=n.boss?e.type===`cutter`?e.phase>=2?2:1:+(e.phase>=2):0,e.atkCd=n.cd*pu(.85,1.2);return}let u=n.speed*(n.boss&&e.phase>=2?1.45:1)*(e.type===`cobra`&&a<130?1.7:1)*(a>130?2.2:a>80?1.8:1),d=1,f=1;for(let t of $f){if(t.dead)continue;let n=Math.sign(c-e.x||1),r=(t.x-e.x)*n;if(r>-30&&r<78&&Math.abs(t.y-e.y)<24&&Math.abs(c-t.x)>26){let i=t.y>=39?-1:1;l=Y(t.y+i*17,ep,tp),r>-30&&(c=t.x+n*52),Math.abs(e.y-l)>5&&(d=.9,f=2.4)}}if(e.stuckT=(e.stuckT||0)+t,e.stuckT>.5){let t=Math.hypot(e.x-(e.lastX??e.x),(e.y-(e.lastY??e.y))*1.8);Math.hypot(c-e.x,(l-e.y)*1.8)>42&&t<4&&(e.y=Y(e.y+(e.y>=39?-17:17),ep,tp),e.mvy=(e.y>=39?-1:1)*u*.8),e.stuckT=0,e.lastX=e.x,e.lastY=e.y}let p=Y(Math.hypot(c-e.x,(l-e.y)*1.8)/70,.25,1),m=(Math.abs(c-e.x)>3?Y(c-e.x,-1,1):0)*u*p*d,h=(Math.abs(l-e.y)>2.5?Y(l-e.y,-1,1):0)*u*.55*p*f,g=1-Math.exp(-8*t);e.mvx=fu(e.mvx,m,g),e.mvy=fu(e.mvy,h,g),e.x+=e.mvx*t,e.y+=e.mvy*t;let _=Math.hypot(e.mvx,e.mvy*1.8),v=_>7;v&&(e.walkT+=t*(e.type===`cobra`?12:8)*Y(_/Math.max(1,u),.3,1.15)),e.state=v?`walk`:`idle`,e.x=Y(e.x,20,Wf[Q.stage].length-20),e.y=Y(e.y,ep,tp)}function Am(){let e=Jf.filter(e=>!e.dead&&e.state!==`grabbed`);for(let t=0;t<4;t++){for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n];if(Math.abs(r.z-i.z)>24)continue;let a=i.x-r.x,o=(i.y-r.y)*1.8,s=Uf[r.type].heavy||Uf[i.type].heavy?60:52,c=Math.hypot(a,o);if(c>=s)continue;c<.01&&(a=t%2?1:-1,o=(n%2?1:-1)*.6,c=Math.hypot(a,o));let l=(s-c)/c*.5,u=r.state===`down`,d=i.state===`down`,f=u?.25:.5,p=d?.25:.5;if(r.x-=a*l*f*2*.5,r.y-=o/1.8*l*f*2*.5,i.x+=a*l*p*2*.5,i.y+=o/1.8*l*p*2*.5,r.y=Y(r.y,ep,tp),i.y=Y(i.y,ep,tp),r.x=Y(r.x,20,Wf[Q.stage].length-20),i.x=Y(i.x,20,Wf[Q.stage].length-20),Math.abs(r.y-i.y)<13&&Math.abs(i.x-r.x)<44){let e=i.x>=r.x?1:-1,t=(44-Math.abs(i.x-r.x))/2;r.x=Y(r.x-e*t,20,Wf[Q.stage].length-20),i.x=Y(i.x+e*t,20,Wf[Q.stage].length-20)}}for(let t of[...e,$])if(!(t.state===`down`||t.dead||(t.z||0)>20))for(let e of $f){if(e.dead)continue;let n=e.kind===`cone`?11:e.kind===`crate`||e.kind===`box`?19:17,r=t.x-e.x,i=t.y-e.y;if(Math.abs(r)>=n||Math.abs(i)>=12)continue;let a=n-Math.abs(r);12-Math.abs(i)<=a?(t.y=Y(e.y+(i>=0?12:-12),ep,tp),Math.sign(t.mvy||0)!==Math.sign(i||1)&&(t.mvy=0)):(t.x=Y(e.x+(r>=0?n:-n),20,Wf[Q.stage].length-20),Math.sign(t.mvx||0)!==Math.sign(r||1)&&(t.mvx=0))}if(!$.dead&&$.z<24)for(let t of e){if(t.state===`down`)continue;let e=t.x-$.x,n=(t.y-$.y)*1.8,r=Math.hypot(e,n);if(r>=31)continue;r<.01&&(e=t.face,n=0,r=1);let i=(31-r)/r;t.x+=e*i*.72,t.y=Y(t.y+n/1.8*i*.72,ep,tp),$.x=Y($.x-e*i*.28,22,Wf[Q.stage].length-24),$.y=Y($.y-n/1.8*i*.28,ep,tp)}}for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n];if(Math.abs(r.x-i.x)<40&&Math.abs(r.y-i.y)<12){let e=i.x>=r.x?1:-1;i.x=Y(r.x+e*44,20,Wf[Q.stage].length-20),Math.abs(r.x-i.x)<40&&(i.y=Y(r.y+(r.y<39?15:-15),ep,tp))}r.y=Y(r.y,ep,tp),i.y=Y(i.y,ep,tp)}}function jm(e){if(Q.bossCardT>0&&(Q.bossCardT-=e,Q.bossCardT<=0&&(J(`boss-card`).style.display=`none`)),Cp()||(Q.time+=e,Q.bossCardT>0)){wm=!0;return}if(Q.hitStop>0){Q.hitStop-=e;return}let t=Jf.some(e=>!e.dead),n=Q.bossCardT>0||Jf.some(e=>!e.dead&&e.state===`bossintro`);t&&!n&&!Cp()&&(Q.timer-=e),Q.timer<=0&&t&&!n&&!Cp()&&(Q.timer=99,!(!Jf.some(e=>!e.dead)||Q.time-(Q.lastClear||-99)<3)&&$.state!==`special`&&$.state!==`dash`&&($.iframes=0,ym(12,$.x+1),ip(`TIME’S UP! -12 HP`,1.25))),Dm(e);for(let t of Jf)km(t,e);Am(),Jf=Jf.filter(e=>!(e.dead&&e.downT<=-.4));for(let t of Yf)t.t-=e,t.z=0,t.vx&&(t.x+=t.vx*e,t.vx*=Math.max(0,1-e*6));Yf=Yf.filter(e=>e.t>0);for(let t of Xf){t.x+=t.vx*e,t.t-=e;for(let e of Jf)if(!e.dead&&e.state!==`down`&&Math.abs(e.x-t.x)<22&&Math.abs(e.y-t.y)<15){let n=Gf[t.type]||Gf.crate;vm(e,Math.max(1,Math.round(n.dmg*qf[$.kind].dmgMul)),n.knock,{forceDown:!0,launch:!0,heavyHit:!0,stunned:n.stunned||0,dir:Math.sign(t.vx)||1}),t.t=0;break}if(t.t>0){for(let e of $f)if(!e.dead&&Math.abs(e.x-t.x)<20&&Math.abs(e.y-t.y)<16){if(e.hp-=Gf[t.type]?.dmg||10,op(e.x,e.y,10),t.t=0,e.hp<=0){e.dead=!0,Q.score+=150,op(e.x,e.y,22),Of.heavy();let t=Math.random();t<.4?Yf.push({type:`food`,x:e.x,y:Y(e.y,28,50),t:25,z:0,vz:0,vx:0}):t<.55?Yf.push({type:`medkit`,x:e.x,y:Y(e.y,28,50),t:25,z:0,vz:0,vx:0}):bm(Kf[Math.floor(Math.random()*Kf.length)],e.x,e.y)}break}}}Xf=Xf.filter(e=>e.t>0);for(let t of Zf)t.t-=e;Zf=Zf.filter(e=>e.t>0);for(let t of Qf)t.t-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.vz-=420*e,t.z<0&&(t.z=0);Qf=Qf.filter(e=>e.t>0),Q.hitsT>0&&(Q.hitsT-=e,Q.hitsT<=0&&(Q.hits=0));let r=Jf.filter(e=>!e.dead);if(r.length===0&&(Q.lastClear=Q.time),Q.mode===`play`&&r.length===0&&!$.dead){if(Q.bossSpawned){if(Q.clearT+=e,Q.clearT>.9){Q.clearT=0,Q.score+=1e3,Of.clear(),Q.bossSpawned=!1;let e=Q.stage>=Wf.length-1,t=Q.stage;Op(`clear`,()=>{e?nm(em($.kind),()=>_m(!0)):nm($p($.kind,t),()=>{Q.mode=`play`,ip(`STAGE CLEAR!`,1.6),um(t+1,{fromCutscene:!0,keepWeapon:!0})})},t)}}else $.x>=Q.gateX-30||Q.wave<0?lp():Q.goArrow=!0}else Q.goArrow=!1;let i=Y($.x-130+$.face*18,0,Wf[Q.stage].length-lu);Q.camX=fu(Q.camX,i,1-.001**e),Q.shake=Math.max(0,Q.shake-e*2.4)}function Mm(e){return e.state===`down`||e.dead?`down`:e.state===`hurt`||e.stunned>0?`hurt`:e.state===`windup`?`windup`:e.state===`strike`?e.hasWeapon?`swing`:`punch3`:e.state===`grabbed`?`hurt`:e.state===`walk`?`walk`+Math.floor(e.walkT)%6:`idle`+Math.floor(Q.time*6+e.walkT)%4}function Nm(){let e=$;return e.dead?`down`:e.state===`pickup`&&e.t>0?`grab`:[`punch1`,`punch2`,`punch3`,`kick`,`swing`,`grab`,`throw`,`hurt`,`dash`,`block`,`special`].includes(e.state)&&e.t>0?e.state:e.z>4?`jump`:e.state===`walk`?`walk`+Math.floor(e.walkT)%6:`idle`+Math.floor(Q.time*6)%4}var Pm=0,Fm=0;function Im(e,t,n,r,i,a,o,s,c,l=0,u=null,d=0,f=!1){kd=f?`hero`:Im._key||e;let p=t-Q.camX;n+r,p<-50||p>370||(Hd(t+(a===`swing`||a===`strike`||a===`windup`?i*7:a===`down`?i*10:0),n,(f?40:36)*(o||1),Ud),jd(e,t,n,r,i,a,s,c,l,u,d,f))}var Lm=document.createElement(`canvas`);Lm.width=32,Lm.height=32;{let e=Lm.getContext(`2d`);e.fillStyle=`#12121c`,e.beginPath(),e.moveTo(16,30),e.lineTo(2,6),e.lineTo(30,6),e.closePath(),e.fill(),e.fillStyle=`#d8a43c`,e.beginPath(),e.moveTo(16,26),e.lineTo(6,9),e.lineTo(26,9),e.closePath(),e.fill()}var Rm=document.createElement(`canvas`);Rm.width=128,Rm.height=32;{let e=Rm.getContext(`2d`);e.strokeStyle=`rgba(216,164,60,.95)`,e.lineWidth=5,e.beginPath(),e.ellipse(64,16,56,11,0,0,7),e.stroke()}function zm(e,t,n,r){let i=new Nr({map:new ni(e),transparent:!0,depthWrite:!1,depthTest:!1}),a=new Gr(new si(t,n),i);return a.visible=!1,a.renderOrder=r,vu.add(a),a}var Bm=zm(Lm,9,9,200),Vm=zm(Rm,38,10,9),Hm=document.createElement(`canvas`);Hm.width=128,Hm.height=128;{let e=Hm.getContext(`2d`);e.strokeStyle=`rgba(255,255,255,.9)`,e.lineCap=`round`,e.lineWidth=13,e.beginPath(),e.arc(64,64,48,-1.15,.75),e.stroke(),e.strokeStyle=`rgba(255,255,255,.45)`,e.lineWidth=22,e.beginPath(),e.arc(64,64,44,-.95,.55),e.stroke()}var Um=zm(Hm,64,64,60),Wm={bat:0xd8a43c,pipe:0xb8c4d4,katana:0xe8f4ff,chain:0x9fb4d8,wrench:0xffc46b,crowbar:0xff7a5a,bottle:8052874,brick:0xe08a6b,soda:0xff8ab0,crate:0xc98a4a},Gm={wrench:.62,bottle:.7,brick:.7,soda:.66,chain:1.12,katana:1.08};function Km(e,t,n,r,i=1,a=1,o=1,s=null){let c=t-Q.camX;if(c<-50||c>370||Pm>=np.length)return;let l=np[Pm++];Ju(l,e),l.mesh.visible=!0,l.mesh.scale.set(a*i,i,1),l.mesh.position.set(c,n+r+9,Y(n/40,-1,2)),l.mesh.renderOrder=5,s&&l.mat.color.set?l.mat.color.set(s):l.mat.color.setScalar(1),l.mat.opacity=o}var qm={x:0,y:0,ringX:0,ringY:0};function Jm(){let e=$.weapon in md&&Nm().startsWith(`idle`),t=$.weapon===`crate`&&Nm().startsWith(`idle`);if(Im($.kind,$.x,$.y,$.z,$.face,e?`idle0`:t?`grab`:Nm(),1,$.flash,$.iframes>.55&&!$.dead,$.walkT,$.weapon,Nm().startsWith(`idle`)?.32:$.t,!0),Q.mode===`play`&&!$.dead){let e=$.x-Q.camX,t=$.y+$.z+(Xu[$.kind]||62)-9,n=Math.sin(Q.time*7)*1.6;Bm.visible=!0,Bm.position.set(e,t-2+n,3),Vm.visible=!0,Vm.position.set(e,$.y+Ud,-1),qm={x:e,y:t-2+n,ringX:e,ringY:$.y+Ud}}else Bm.visible=!1,Vm.visible=!1;if(Q.mode===`play`&&$.state===`special`&&$.t>0){let e=ud-$.t,t=Y(e/ud,0,1),n=(e<.27?.45+e/.27*.55:1)*(1.18+.22*Math.sin(t*Math.PI));Um.visible=!0,Um.material.color.set($.kind===`vex`?3135688:0xffc46b),Um.material.opacity=e<.27?.3+e/.27*.35:Math.sin(Y((e-.2)/.72,0,1)*Math.PI)*.62,Um.scale.set($.face*n,n,1),Um.rotation&&(Um.rotation.z=$.face*(2.4-t*7.5)),Um.position.set($.x-Q.camX,$.y+$.z+32+(e>.27&&e<.74?Math.sin((e-.27)/.47*Math.PI)*17:0),3)}else if(Q.mode===`play`&&$.weapon&&$.state===`swing`&&$.t>0){let e=Y((.32-$.t)/.32,0,1),t=(Gm[$.weapon]||1)*(.85+.3*Math.sin(e*Math.PI));Um.visible=!0,Um.material.color.set(Wm[$.weapon]||0xffffff),Um.material.opacity=Math.sin(e*Math.PI)*.85,Um.scale.set($.face*t,t,1),Um.rotation&&(Um.rotation.z=$.face*(1.15-e*2.3)),Um.position.set($.x-Q.camX+$.face*14,$.y+$.z+34,3)}else Um.visible=!1}var Ym=!1;function Xm(){Ym||(Ym=!0,vu.traverse&&vu.traverse(e=>{e.frustumCulled=!1}));let e=Q.shake>0?pu(-1,1)*Q.shake*4:0,t=Q.shake>0?pu(-1,1)*Q.shake*2.5:0;nf[0].tex.offset.x=Q.camX*45e-5,nf.forEach(n=>n.mesh.position.set(160+e,90+t,n.mesh.position.z)),Pm=0,Fm=0,Vd=0;for(let e in ed)for(let t of ed[e])t.mesh.visible=!1;for(let e in rd)for(let t of rd[e])t.mesh.visible=!1;for(let e of gd)e.mesh.visible=!1;for(let e in bd)for(let t of bd[e])t.mesh.visible=!1;for(let e in sd)for(let t of sd[e])t.mesh.visible=!1;for(let e in dd)dd[e].mesh.visible=!1;for(let e in Id)for(let t of Id[e])t.mesh.visible=!1;for(let e of Bd)e.visible=!1;vd=0;for(let e in Sd)Sd[e]=0;for(let e in Ld)Ld[e]=0;if(Gp()){Bm.visible=!1,Vm.visible=!1,Um.visible=!1,lm();for(let e=Pm;e<np.length;e++)np[e].mesh.visible=!1;_u.render(vu,yu),$m();return}for(let e of $f)e.dead||(Hd(e.x,e.y,34,Ud),Yd(e.kind||`barrel`,e.x,e.y,-7));for(let e of Yf){Hd(e.x,e.y,Math.max(18,(Nd[e.type]||20)*.85),Ud);let t=e.t<3&&Math.floor(Q.time*7)%2==0?.3:1;Yd(e.type,e.x,e.y,-7,1,!1,1,0,!1,t)}let n=[...Jf].sort((e,t)=>e.y-t.y),r=!1;for(let e of n)if(!r&&$.y-16<=e.y&&(Jm(),r=!0),Im._key=Od(e),Im(e.kind,e.x,e.y,e.z,e.face,Mm(e),Uf[e.type].scale,e.state===`windup`?.12:e.flash,!1,e.walkT,e.hasWeapon?e.weapon:null,e.t),e.hasWeapon&&e.state!==`down`&&!bd[e.kind]&&(!Mm(e).startsWith(`walk`)||!sd[e.kind])){let[t,n]=qd(e.kind,0,e.y);Yd(e.weapon,e.x+e.face*t,e.y,e.z+n-2,e.face,!0,1,e.state===`windup`?-1.9:e.state===`strike`?.45:Jd(e.weapon,e.face),!0)}if(r||Jm(),$.weapon&&$.weapon!==`crate`&&$.weapon!==wd[$.kind]&&Nm().startsWith(`walk`)){let[e,t]=qd($.kind,$.walkT,$.y);Yd($.weapon,$.x+$.face*e,$.y,$.z+t-2,$.face,!0,1,Jd($.weapon,$.face,$.walkT),!0)}if($.state===`pickup`&&$.t>0&&$.pickupType){let e=1-(1-Y(1-$.t/.34,0,1))**2,t=$.pickupType===`crate`?34:32;Yd($.pickupType,$.x+$.face*16,$.y,$.z+2+(t-2)*e,$.face,!0,.85+.15*e,(1-e)*-.6*$.face,!0)}else if($.weapon===`crate`&&Nm()!==`swing`)Yd(`crate`,$.x+$.face*19,$.y,$.z+34,$.face,!0,1,0,!0);else if($.weapon&&Nm()===`kick`)Yd($.weapon,$.x+$.face*17,$.y,$.z+36,$.face,!0,1,Jd($.weapon,$.face),!0);else if($.weapon&&Nm()===`special`){let e=ud-$.t,t=$.face*(e*11);Yd($.weapon,$.x+Math.cos(t)*24,$.y,$.z+32+Math.sin(t)*15,$.face,!0,1,t+1.2,!0)}else $.weapon&&[`jump`,`dash`,`block`,`grab`,`throw`].includes(Nm())?Yd($.weapon,$.x+$.face*16,$.y,$.z+34,$.face,!0,1,Jd($.weapon,$.face),!0):$.weapon&&(Nm()===`hurt`||Nm()===`down`)?Yd($.weapon,$.x+$.face*16,$.y,$.z+14,$.face,!0,1,-.5*$.face,!0):$.weapon&&!($.weapon in md)&&Nm()!==`swing`&&!Nm().startsWith(`walk`)&&Yd($.weapon,$.x+($.weapon===`crate`?0:$.face*19),$.y,$.z+($.weapon===`crate`?52:[`brick`,`soda`,`bottle`].includes($.weapon)?30:34),$.face,!0,1,(Nm()===`swing`?.55:$.weapon===`bottle`?-.15:-.75)*$.face,$.weapon!==`crate`);for(let e of Xf)Yd(e.type,e.x,e.y,e.z,Math.sign(e.vx));for(let e of Zf)Km(`spark`,e.x,e.y,e.z,.24);for(let e of Qf)Km(`spark`,e.x,e.y,e.z,.2,1,1,e.col);for(let e=Pm;e<np.length;e++)np[e].mesh.visible=!1;for(let e in ed)for(let t=Sd[e]||0;t<ed[e].length;t++)ed[e][t].mesh.visible=!1;for(let e in rd)for(let t=Sd[e]||0;t<rd[e].length;t++)rd[e][t].mesh.visible=!1;for(let e in sd)for(let t=Sd[e]||0;t<sd[e].length;t++)sd[e][t].mesh.visible=!1;for(let e in bd)for(let t=Sd[e]||0;t<bd[e].length;t++)bd[e][t].mesh.visible=!1;for(let e in Id)for(let t=Ld[e]||0;t<Id[e].length;t++)Id[e][t].mesh.visible=!1;for(let e=Vd;e<Bd.length;e++)Bd[e].visible=!1;for(let e=Fm;e<rp.length;e++)rp[e].mesh.visible=!1;_u.render(vu,yu),$m()}var Zm=typeof document<`u`&&document.querySelector?document.querySelector(`.plate.right`):null,Qm=typeof document<`u`&&document.querySelector?document.querySelector(`.plate.left`):null;function $m(){let e=Q.mode===`play`;for(let t of[Qm,Zm,J(`timer-box`)])t&&t.style&&(t.style.display=e?``:`none`);let t=J(`go-arrow`);t&&t.style&&(t.style.display=Q.goArrow&&Q.mode===`play`&&!Cp()?`block`:`none`),J(`php`).style.width=Y($.hp/$.maxHp*100,0,100)+`%`,J(`lives`).textContent=`×`+Math.max(0,Q.lives),J(`timer`).textContent=Math.max(0,Math.ceil(Q.timer)),J(`score`).textContent=`SCORE `+Q.score;let n=J(`combo`);n.textContent=Q.hits>=2?Q.hits+` HITS!`:``;let r=xm(),i=J(`pickup-prompt`),a=!$.weapon&&!$.grabbed&&Jf.find(e=>!e.dead&&!Uf[e.type].boss&&e.state!==`grabbed`&&(e.stunned>0||e.state===`down`)&&Math.abs(e.x-$.x)<34&&Math.abs(e.y-$.y)<18);if(a&&Q.mode===`play`&&!$.dead&&$.z<=0&&!Cp()){i.style.display=`block`,i.textContent=`Z / HIT — GRAB!`;let e=Y((a.x-Q.camX)/lu*100,12,88),t=Y((1-(a.y+44)/180)*100,18,82);i.style.left=e+`%`,i.style.top=t+`%`}else if(r&&Q.mode===`play`&&!$.dead&&$.z<=0&&!Cp()){i.style.display=`block`,i.textContent=`E / TAKE - `+(Gf[r.type]?.name||(r.type===`medkit`?`MEDKIT`:`FOOD`));let e=Y((r.x-Q.camX)/lu*100,12,88),t=Y((1-(r.y+34)/180)*100,18,82);i.style.left=e+`%`,i.style.top=t+`%`}else i.style.display=`none`;let o=J(`meter-wrap`);o&&o.style&&(o.style.display=e?`flex`:`none`);let s=J(`meter-fill`);s.style.width=Q.meter+`%`;let c=Q.meter>=100;s.style.background=c?`#fff3d0`:`#d8a43c`,s.style.boxShadow=c?`0 0 10px 3px rgba(255,196,107,.95)`:`none`;let l=J(`meter-label`);l&&(l.textContent=c?`SP ★ READY! B`:`SP ★`),J(`weapon-label`).textContent=$.weapon?Gf[$.weapon].name+` · `+$.weaponDur+`×`:`BARE HANDS`;let u=Jf.find(e=>Uf[e.type].boss&&!e.dead),d=u||Jf.filter(e=>!e.dead).sort((e,t)=>hu($,e)-hu($,t))[0];for(let e of[`enemy-name`,`ehp`,`e-portrait`]){let t=J(e),n=e===`e-portrait`?t:t&&t.parentElement;n&&n.style&&(n.style.display=d?``:`none`)}if(Zm&&Zm.classList&&Zm.classList.toggle(`compact`,!d),d){J(`enemy-name`).textContent=`TARGET · `+Uf[d.type].name,J(`ehp`).style.width=Y(d.hp/d.maxHp*100,0,100)+`%`;let e=J(`e-portrait`);e&&e.dataset&&e.dataset.kind!==d.type&&tf(e,d.type)}else J(`enemy-name`).textContent=``,J(`ehp`).style.width=`0%`;J(`boss-bar-wrap`).style.display=u&&!Cp()?`block`:`none`,u&&(J(`boss-hp`).style.width=Y(u.hp/u.maxHp*100,0,100)+`%`),Q.pendingWaveMsg&&Q.mode===`play`&&!Cp()&&(ip(Q.pendingWaveMsg,1.1),Q.pendingWaveMsg=null),Q.msgT>0&&(Q.mode===`play`||Q.mode===`cutscene`)&&!Q.paused&&!Cp()&&(Q.msgT-=ih,Q.msgT<=0&&(J(`message`).style.opacity=0)),Q.debug?(J(`debug`).style.display=`block`,J(`debug`).textContent=`FPS ${Q.fps.toFixed(0)}  JS ${Q.jsMs.toFixed(2)}ms  DRAW ${_u.info.render.calls}
FIRST FRAME ${Q.firstFrameMs.toFixed(0)}ms  STAGE ${Q.stage+1} WAVE ${Q.wave+1} ENEMIES ${Jf.filter(e=>!e.dead).length}`):J(`debug`).style.display=`none`}var eh=0,th=performance.now(),nh=0,rh=0,ih=du;function ah(e){requestAnimationFrame(ah);let t=performance.now(),n=Math.min((e-th)/1e3,.1);if(th=e,ih=n,nh++,rh+=n,rh>=.5&&(Q.fps=nh/rh,nh=0,rh=0),(Q.mode===`title`||Q.mode===`over`||Q.mode===`win`)&&(Af.Digit1&&dm(`kai`),Af.Digit2&&dm(`vex`)),Af.Enter&&(Q.mode===`title`||Q.mode===`over`||Q.mode===`win`)&&(delete Af.Enter,oh&&gm()),Af.KeyM&&(af=!af,af&&Ep(),yf(),ip(af?`SUARA MATI`:`SUARA NYALA`,.8)),Af.Backquote&&(Q.debug=!Q.debug),(Af.Escape||Af.KeyP)&&Q.mode===`play`&&pm(),wm=!1,Q.mode===`cutscene`)cm(n),wm=!0;else if(Q.mode===`play`&&!Q.paused){eh+=n;let e=0;for(;eh>=du&&e<5;)if(jm(du),eh-=du,e++,wm)for(let e in Af)delete Af[e];e===5&&(eh=0)}else Q.time+=n,wm=!0;typeof document<`u`&&document.body&&document.body.classList&&document.body.classList.toggle(`playing`,Q.mode===`play`),Xm(),Q.firstFrameMs||(Q.firstFrameMs=performance.now()-ou);let r=performance.now()-t;if(Q.jsMs=Q.jsMs?fu(Q.jsMs,r,.05):r,wm)for(let e in Af)delete Af[e]}requestAnimationFrame(ah),window.__game={G:Q,player:$,HEROES:qf,SPECIAL_DUR:ud,specialFrame:pd,FLOOR_BASE_DY:Ud,ARMED_RUN_FRAMES:od,selectHero:dm,startGame:gm,toMenu:hm,PROP_H:Nd,GRIP_PT:Wd,RUN_FIST:Kd,fistAnchor:qd,heldRot:Jd,dropWeapon:bm,startStage:um,spawnWave:lp,spawnBoss:up,playerAttack:Cm,hurtPlayer:ym,pickupDrop:Sm,nearestDrop:xm,advanceDialogue:Np,skipDialogue:Pp,dialogueActive:Cp,dialogueVisible:Tp,cutsceneActive:Gp,cutsceneVisible:Kp,cutsceneInfo:qp,advanceCutscene:om,skipCutscene:sm,openingShots:Qp,transitionShots:$p,endingShots:em,playCutscene:nm,openingSeen:Wp,showScene:Op,sceneLines:wp,SCENES:wc,voiceBlip:Dp,stopBlips:Ep,VOICE_BLIP:xp,get blipCount(){return yp},MUSIC_TRACKS:of,MUSIC_BOSS:sf,desiredMusicKey:mf,updateMusic:yf,togglePause:pm,setPaused:fm,showMsg:ip,get muted(){return af},audioState:()=>({ctx:Z?Z.state:`none`,unlocked:_p,sfx:{...xf},music:pf,muted:af,blips:yp}),get enemies(){return Jf},get drops(){return Yf},get barrels(){return $f},LANE_MIN:ep,LANE_MAX:tp,get shadowSprites(){return Bd},get heroMarkerPos(){return qm},get heroOpacity(){return Cd},bootState:()=>({started:Hu.started,loaded:Hu.loaded,failed:Hu.failed,essentialDone:oh,tex:{bg0:[$d[0].loaded,$d[0].base.image&&$d[0].base.image.width],kaiSheet:[Zu.kai.loaded,Zu.kai.base.image&&Zu.kai.base.image.width],kaiRun:[id.kai.loaded,id.kai.base.image&&id.kai.base.image.width],spikeArmedRun:[cd.spike.loaded,cd.spike.base.image&&cd.spike.base.image.width],specialKai:[fd.kai.loaded,fd.kai.base.image&&fd.kai.base.image.width],specialVex:[fd.vex.loaded,fd.vex.base.image&&fd.vex.base.image.width]}}),inputState:()=>({keys:Object.keys(kf).filter(e=>kf[e]),touch:[...jf.entries()],keyboard:[...Mf]}),metrics:()=>({firstFrameMs:Q.firstFrameMs,jsMs:Q.jsMs,fps:Q.fps,drawCalls:_u.info.render.calls,mode:Q.mode,stage:Q.stage,wave:Q.wave,score:Q.score,playerHp:$.hp,alive:Jf.filter(e=>!e.dead).length})};var oh=!1;{let e=e=>new Promise(t=>{if(!e||typeof Image>`u`)return t(!1);let n=new Image,r=!1,i=e=>{r||(r=!0,t(e))};n.onload=()=>i(!0),n.onerror=()=>i(!1),setTimeout(()=>i(!1),8e3),n.src=e}),t=[()=>$d[0].ensure(),()=>e(Sl),()=>e(El),()=>e(Cl),()=>e(au.cutter),()=>e(au.ibu),()=>e(au.rara),()=>Zu.kai.ensure(),()=>id.kai.ensure(),()=>cd.kai.ensure(),()=>Zu.vex.ensure(),()=>id.vex.ensure(),()=>cd.vex.ensure(),()=>Zu.spike.ensure(),()=>id.spike.ensure(),()=>xd.spike.ensure(),()=>cd.spike.ensure(),()=>Zu.ibu.ensure(),()=>Zu.rara.ensure(),...Object.values(fd).map(e=>()=>e.ensure()),...Object.keys(Pd).map(e=>()=>Pd[e].ensure())],n=0;su(25,`LOADING STAGE 1… 0/`+t.length),Promise.all(t.map(e=>Promise.resolve().then(e).catch(()=>!1).then(e=>(n++,su(25+Math.round(n/t.length*70),`LOADING STAGE 1… `+n+`/`+t.length),e)))).then(()=>{oh=!0;try{typeof window<`u`&&window.__bootReady&&window.__bootReady()}catch{}for(let e of Object.values(_d))e.ensure();for(let e of[`warden`,`cobra`,`gorate`,`bruno`,`cutter`,`landlord`,...Object.keys(Zu)])Zu[e].ensure(),id[e]&&id[e].ensure(),cd[e]&&cd[e].ensure(),xd[e]&&xd[e].ensure();for(let e of $d)e.ensure();for(let t of Object.values(au))e(t);e(Oc)})}{let e=new URLSearchParams(location.search);if(e.has(`debug`)&&(Q.debug=!0),e.has(`play`)){let t=()=>{oh?(gm(),e.has(`stage`)&&um(Y(+e.get(`stage`)||0,0,Wf.length-1)),e.has(`boss`)&&(Jf=[],Q.wave=Wf[Q.stage].waves.length,up())):setTimeout(t,150)};t()}}