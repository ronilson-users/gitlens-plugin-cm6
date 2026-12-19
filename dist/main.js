"use strict";(()=>{var b0=Object.create;var ya=Object.defineProperty;var v0=Object.getOwnPropertyDescriptor;var x0=Object.getOwnPropertyNames;var _0=Object.getPrototypeOf,E0=Object.prototype.hasOwnProperty;var $=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),k0=(t,e)=>{for(var r in e)ya(t,r,{get:e[r],enumerable:!0})},C0=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of x0(e))!E0.call(t,i)&&i!==r&&ya(t,i,{get:()=>e[i],enumerable:!(n=v0(e,i))||n.enumerable});return t};var it=(t,e,r)=>(r=t!=null?b0(_0(t)):{},C0(e||!t||!t.__esModule?ya(r,"default",{value:t,enumerable:!0}):r,t));var zl=$((m2,xa)=>{typeof Object.create=="function"?xa.exports=function(e,r){r&&(e.super_=r,e.prototype=Object.create(r.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:xa.exports=function(e,r){if(r){e.super_=r;var n=function(){};n.prototype=r.prototype,e.prototype=new n,e.prototype.constructor=e}}});var ql=$(_i=>{"use strict";_i.byteLength=M0;_i.toByteArray=L0;_i.fromByteArray=U0;var at=[],ze=[],$0=typeof Uint8Array<"u"?Uint8Array:Array,_a="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(Jt=0,jl=_a.length;Jt<jl;++Jt)at[Jt]=_a[Jt],ze[_a.charCodeAt(Jt)]=Jt;var Jt,jl;ze[45]=62;ze[95]=63;function Wl(t){var e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var r=t.indexOf("=");r===-1&&(r=e);var n=r===e?0:4-r%4;return[r,n]}function M0(t){var e=Wl(t),r=e[0],n=e[1];return(r+n)*3/4-n}function F0(t,e,r){return(e+r)*3/4-r}function L0(t){var e,r=Wl(t),n=r[0],i=r[1],o=new $0(F0(t,n,i)),a=0,s=i>0?n-4:n,d;for(d=0;d<s;d+=4)e=ze[t.charCodeAt(d)]<<18|ze[t.charCodeAt(d+1)]<<12|ze[t.charCodeAt(d+2)]<<6|ze[t.charCodeAt(d+3)],o[a++]=e>>16&255,o[a++]=e>>8&255,o[a++]=e&255;return i===2&&(e=ze[t.charCodeAt(d)]<<2|ze[t.charCodeAt(d+1)]>>4,o[a++]=e&255),i===1&&(e=ze[t.charCodeAt(d)]<<10|ze[t.charCodeAt(d+1)]<<4|ze[t.charCodeAt(d+2)]>>2,o[a++]=e>>8&255,o[a++]=e&255),o}function D0(t){return at[t>>18&63]+at[t>>12&63]+at[t>>6&63]+at[t&63]}function H0(t,e,r){for(var n,i=[],o=e;o<r;o+=3)n=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255),i.push(D0(n));return i.join("")}function U0(t){for(var e,r=t.length,n=r%3,i=[],o=16383,a=0,s=r-n;a<s;a+=o)i.push(H0(t,a,a+o>s?s:a+o));return n===1?(e=t[r-1],i.push(at[e>>2]+at[e<<4&63]+"==")):n===2&&(e=(t[r-2]<<8)+t[r-1],i.push(at[e>>10]+at[e>>4&63]+at[e<<2&63]+"=")),i.join("")}});var Zl=$(Ea=>{Ea.read=function(t,e,r,n,i){var o,a,s=i*8-n-1,d=(1<<s)-1,c=d>>1,l=-7,u=r?i-1:0,f=r?-1:1,h=t[e+u];for(u+=f,o=h&(1<<-l)-1,h>>=-l,l+=s;l>0;o=o*256+t[e+u],u+=f,l-=8);for(a=o&(1<<-l)-1,o>>=-l,l+=n;l>0;a=a*256+t[e+u],u+=f,l-=8);if(o===0)o=1-c;else{if(o===d)return a?NaN:(h?-1:1)*(1/0);a=a+Math.pow(2,n),o=o-c}return(h?-1:1)*a*Math.pow(2,o-n)};Ea.write=function(t,e,r,n,i,o){var a,s,d,c=o*8-i-1,l=(1<<c)-1,u=l>>1,f=i===23?Math.pow(2,-24)-Math.pow(2,-77):0,h=n?0:o-1,p=n?1:-1,m=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(s=isNaN(e)?1:0,a=l):(a=Math.floor(Math.log(e)/Math.LN2),e*(d=Math.pow(2,-a))<1&&(a--,d*=2),a+u>=1?e+=f/d:e+=f*Math.pow(2,1-u),e*d>=2&&(a++,d/=2),a+u>=l?(s=0,a=l):a+u>=1?(s=(e*d-1)*Math.pow(2,i),a=a+u):(s=e*Math.pow(2,u-1)*Math.pow(2,i),a=0));i>=8;t[r+h]=s&255,h+=p,s/=256,i-=8);for(a=a<<i|s,c+=i;c>0;t[r+h]=a&255,h+=p,a/=256,c-=8);t[r+h-p]|=m*128}});var fn=$(Ar=>{"use strict";var ka=ql(),Sr=Zl(),Vl=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;Ar.Buffer=R;Ar.SlowBuffer=Z0;Ar.INSPECT_MAX_BYTES=50;var Ei=2147483647;Ar.kMaxLength=Ei;R.TYPED_ARRAY_SUPPORT=G0();!R.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function G0(){try{let t=new Uint8Array(1),e={foo:function(){return 42}};return Object.setPrototypeOf(e,Uint8Array.prototype),Object.setPrototypeOf(t,e),t.foo()===42}catch{return!1}}Object.defineProperty(R.prototype,"parent",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.buffer}});Object.defineProperty(R.prototype,"offset",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.byteOffset}});function vt(t){if(t>Ei)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,R.prototype),e}function R(t,e,r){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return Aa(t)}return Jl(t,e,r)}R.poolSize=8192;function Jl(t,e,r){if(typeof t=="string")return j0(t,e);if(ArrayBuffer.isView(t))return W0(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(st(t,ArrayBuffer)||t&&st(t.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(st(t,SharedArrayBuffer)||t&&st(t.buffer,SharedArrayBuffer)))return Sa(t,e,r);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let n=t.valueOf&&t.valueOf();if(n!=null&&n!==t)return R.from(n,e,r);let i=q0(t);if(i)return i;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return R.from(t[Symbol.toPrimitive]("string"),e,r);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}R.from=function(t,e,r){return Jl(t,e,r)};Object.setPrototypeOf(R.prototype,Uint8Array.prototype);Object.setPrototypeOf(R,Uint8Array);function Ql(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function z0(t,e,r){return Ql(t),t<=0?vt(t):e!==void 0?typeof r=="string"?vt(t).fill(e,r):vt(t).fill(e):vt(t)}R.alloc=function(t,e,r){return z0(t,e,r)};function Aa(t){return Ql(t),vt(t<0?0:Ia(t)|0)}R.allocUnsafe=function(t){return Aa(t)};R.allocUnsafeSlow=function(t){return Aa(t)};function j0(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!R.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let r=ec(t,e)|0,n=vt(r),i=n.write(t,e);return i!==r&&(n=n.slice(0,i)),n}function Ca(t){let e=t.length<0?0:Ia(t.length)|0,r=vt(e);for(let n=0;n<e;n+=1)r[n]=t[n]&255;return r}function W0(t){if(st(t,Uint8Array)){let e=new Uint8Array(t);return Sa(e.buffer,e.byteOffset,e.byteLength)}return Ca(t)}function Sa(t,e,r){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(r||0))throw new RangeError('"length" is outside of buffer bounds');let n;return e===void 0&&r===void 0?n=new Uint8Array(t):r===void 0?n=new Uint8Array(t,e):n=new Uint8Array(t,e,r),Object.setPrototypeOf(n,R.prototype),n}function q0(t){if(R.isBuffer(t)){let e=Ia(t.length)|0,r=vt(e);return r.length===0||t.copy(r,0,0,e),r}if(t.length!==void 0)return typeof t.length!="number"||Ba(t.length)?vt(0):Ca(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Ca(t.data)}function Ia(t){if(t>=Ei)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Ei.toString(16)+" bytes");return t|0}function Z0(t){return+t!=t&&(t=0),R.alloc(+t)}R.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==R.prototype};R.compare=function(e,r){if(st(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),st(r,Uint8Array)&&(r=R.from(r,r.offset,r.byteLength)),!R.isBuffer(e)||!R.isBuffer(r))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===r)return 0;let n=e.length,i=r.length;for(let o=0,a=Math.min(n,i);o<a;++o)if(e[o]!==r[o]){n=e[o],i=r[o];break}return n<i?-1:i<n?1:0};R.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};R.concat=function(e,r){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return R.alloc(0);let n;if(r===void 0)for(r=0,n=0;n<e.length;++n)r+=e[n].length;let i=R.allocUnsafe(r),o=0;for(n=0;n<e.length;++n){let a=e[n];if(st(a,Uint8Array))o+a.length>i.length?(R.isBuffer(a)||(a=R.from(a)),a.copy(i,o)):Uint8Array.prototype.set.call(i,a,o);else if(R.isBuffer(a))a.copy(i,o);else throw new TypeError('"list" argument must be an Array of Buffers');o+=a.length}return i};function ec(t,e){if(R.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||st(t,ArrayBuffer))return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let r=t.length,n=arguments.length>2&&arguments[2]===!0;if(!n&&r===0)return 0;let i=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return r;case"utf8":case"utf-8":return Ta(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return r*2;case"hex":return r>>>1;case"base64":return cc(t).length;default:if(i)return n?-1:Ta(t).length;e=(""+e).toLowerCase(),i=!0}}R.byteLength=ec;function V0(t,e,r){let n=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((r===void 0||r>this.length)&&(r=this.length),r<=0)||(r>>>=0,e>>>=0,r<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return iw(this,e,r);case"utf8":case"utf-8":return rc(this,e,r);case"ascii":return rw(this,e,r);case"latin1":case"binary":return nw(this,e,r);case"base64":return ew(this,e,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return ow(this,e,r);default:if(n)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),n=!0}}R.prototype._isBuffer=!0;function Qt(t,e,r){let n=t[e];t[e]=t[r],t[r]=n}R.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let r=0;r<e;r+=2)Qt(this,r,r+1);return this};R.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let r=0;r<e;r+=4)Qt(this,r,r+3),Qt(this,r+1,r+2);return this};R.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let r=0;r<e;r+=8)Qt(this,r,r+7),Qt(this,r+1,r+6),Qt(this,r+2,r+5),Qt(this,r+3,r+4);return this};R.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?rc(this,0,e):V0.apply(this,arguments)};R.prototype.toLocaleString=R.prototype.toString;R.prototype.equals=function(e){if(!R.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:R.compare(this,e)===0};R.prototype.inspect=function(){let e="",r=Ar.INSPECT_MAX_BYTES;return e=this.toString("hex",0,r).replace(/(.{2})/g,"$1 ").trim(),this.length>r&&(e+=" ... "),"<Buffer "+e+">"};Vl&&(R.prototype[Vl]=R.prototype.inspect);R.prototype.compare=function(e,r,n,i,o){if(st(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),!R.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(r===void 0&&(r=0),n===void 0&&(n=e?e.length:0),i===void 0&&(i=0),o===void 0&&(o=this.length),r<0||n>e.length||i<0||o>this.length)throw new RangeError("out of range index");if(i>=o&&r>=n)return 0;if(i>=o)return-1;if(r>=n)return 1;if(r>>>=0,n>>>=0,i>>>=0,o>>>=0,this===e)return 0;let a=o-i,s=n-r,d=Math.min(a,s),c=this.slice(i,o),l=e.slice(r,n);for(let u=0;u<d;++u)if(c[u]!==l[u]){a=c[u],s=l[u];break}return a<s?-1:s<a?1:0};function tc(t,e,r,n,i){if(t.length===0)return-1;if(typeof r=="string"?(n=r,r=0):r>2147483647?r=2147483647:r<-2147483648&&(r=-2147483648),r=+r,Ba(r)&&(r=i?0:t.length-1),r<0&&(r=t.length+r),r>=t.length){if(i)return-1;r=t.length-1}else if(r<0)if(i)r=0;else return-1;if(typeof e=="string"&&(e=R.from(e,n)),R.isBuffer(e))return e.length===0?-1:Kl(t,e,r,n,i);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?i?Uint8Array.prototype.indexOf.call(t,e,r):Uint8Array.prototype.lastIndexOf.call(t,e,r):Kl(t,[e],r,n,i);throw new TypeError("val must be string, number or Buffer")}function Kl(t,e,r,n,i){let o=1,a=t.length,s=e.length;if(n!==void 0&&(n=String(n).toLowerCase(),n==="ucs2"||n==="ucs-2"||n==="utf16le"||n==="utf-16le")){if(t.length<2||e.length<2)return-1;o=2,a/=2,s/=2,r/=2}function d(l,u){return o===1?l[u]:l.readUInt16BE(u*o)}let c;if(i){let l=-1;for(c=r;c<a;c++)if(d(t,c)===d(e,l===-1?0:c-l)){if(l===-1&&(l=c),c-l+1===s)return l*o}else l!==-1&&(c-=c-l),l=-1}else for(r+s>a&&(r=a-s),c=r;c>=0;c--){let l=!0;for(let u=0;u<s;u++)if(d(t,c+u)!==d(e,u)){l=!1;break}if(l)return c}return-1}R.prototype.includes=function(e,r,n){return this.indexOf(e,r,n)!==-1};R.prototype.indexOf=function(e,r,n){return tc(this,e,r,n,!0)};R.prototype.lastIndexOf=function(e,r,n){return tc(this,e,r,n,!1)};function K0(t,e,r,n){r=Number(r)||0;let i=t.length-r;n?(n=Number(n),n>i&&(n=i)):n=i;let o=e.length;n>o/2&&(n=o/2);let a;for(a=0;a<n;++a){let s=parseInt(e.substr(a*2,2),16);if(Ba(s))return a;t[r+a]=s}return a}function X0(t,e,r,n){return ki(Ta(e,t.length-r),t,r,n)}function Y0(t,e,r,n){return ki(cw(e),t,r,n)}function J0(t,e,r,n){return ki(cc(e),t,r,n)}function Q0(t,e,r,n){return ki(dw(e,t.length-r),t,r,n)}R.prototype.write=function(e,r,n,i){if(r===void 0)i="utf8",n=this.length,r=0;else if(n===void 0&&typeof r=="string")i=r,n=this.length,r=0;else if(isFinite(r))r=r>>>0,isFinite(n)?(n=n>>>0,i===void 0&&(i="utf8")):(i=n,n=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let o=this.length-r;if((n===void 0||n>o)&&(n=o),e.length>0&&(n<0||r<0)||r>this.length)throw new RangeError("Attempt to write outside buffer bounds");i||(i="utf8");let a=!1;for(;;)switch(i){case"hex":return K0(this,e,r,n);case"utf8":case"utf-8":return X0(this,e,r,n);case"ascii":case"latin1":case"binary":return Y0(this,e,r,n);case"base64":return J0(this,e,r,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Q0(this,e,r,n);default:if(a)throw new TypeError("Unknown encoding: "+i);i=(""+i).toLowerCase(),a=!0}};R.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function ew(t,e,r){return e===0&&r===t.length?ka.fromByteArray(t):ka.fromByteArray(t.slice(e,r))}function rc(t,e,r){r=Math.min(t.length,r);let n=[],i=e;for(;i<r;){let o=t[i],a=null,s=o>239?4:o>223?3:o>191?2:1;if(i+s<=r){let d,c,l,u;switch(s){case 1:o<128&&(a=o);break;case 2:d=t[i+1],(d&192)===128&&(u=(o&31)<<6|d&63,u>127&&(a=u));break;case 3:d=t[i+1],c=t[i+2],(d&192)===128&&(c&192)===128&&(u=(o&15)<<12|(d&63)<<6|c&63,u>2047&&(u<55296||u>57343)&&(a=u));break;case 4:d=t[i+1],c=t[i+2],l=t[i+3],(d&192)===128&&(c&192)===128&&(l&192)===128&&(u=(o&15)<<18|(d&63)<<12|(c&63)<<6|l&63,u>65535&&u<1114112&&(a=u))}}a===null?(a=65533,s=1):a>65535&&(a-=65536,n.push(a>>>10&1023|55296),a=56320|a&1023),n.push(a),i+=s}return tw(n)}var Xl=4096;function tw(t){let e=t.length;if(e<=Xl)return String.fromCharCode.apply(String,t);let r="",n=0;for(;n<e;)r+=String.fromCharCode.apply(String,t.slice(n,n+=Xl));return r}function rw(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]&127);return n}function nw(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]);return n}function iw(t,e,r){let n=t.length;(!e||e<0)&&(e=0),(!r||r<0||r>n)&&(r=n);let i="";for(let o=e;o<r;++o)i+=uw[t[o]];return i}function ow(t,e,r){let n=t.slice(e,r),i="";for(let o=0;o<n.length-1;o+=2)i+=String.fromCharCode(n[o]+n[o+1]*256);return i}R.prototype.slice=function(e,r){let n=this.length;e=~~e,r=r===void 0?n:~~r,e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),r<0?(r+=n,r<0&&(r=0)):r>n&&(r=n),r<e&&(r=e);let i=this.subarray(e,r);return Object.setPrototypeOf(i,R.prototype),i};function me(t,e,r){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>r)throw new RangeError("Trying to access beyond buffer length")}R.prototype.readUintLE=R.prototype.readUIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=this[e],o=1,a=0;for(;++a<r&&(o*=256);)i+=this[e+a]*o;return i};R.prototype.readUintBE=R.prototype.readUIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=this[e+--r],o=1;for(;r>0&&(o*=256);)i+=this[e+--r]*o;return i};R.prototype.readUint8=R.prototype.readUInt8=function(e,r){return e=e>>>0,r||me(e,1,this.length),this[e]};R.prototype.readUint16LE=R.prototype.readUInt16LE=function(e,r){return e=e>>>0,r||me(e,2,this.length),this[e]|this[e+1]<<8};R.prototype.readUint16BE=R.prototype.readUInt16BE=function(e,r){return e=e>>>0,r||me(e,2,this.length),this[e]<<8|this[e+1]};R.prototype.readUint32LE=R.prototype.readUInt32LE=function(e,r){return e=e>>>0,r||me(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};R.prototype.readUint32BE=R.prototype.readUInt32BE=function(e,r){return e=e>>>0,r||me(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};R.prototype.readBigUInt64LE=Ot(function(e){e=e>>>0,Tr(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&un(e,this.length-8);let i=r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,o=this[++e]+this[++e]*2**8+this[++e]*2**16+n*2**24;return BigInt(i)+(BigInt(o)<<BigInt(32))});R.prototype.readBigUInt64BE=Ot(function(e){e=e>>>0,Tr(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&un(e,this.length-8);let i=r*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],o=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n;return(BigInt(i)<<BigInt(32))+BigInt(o)});R.prototype.readIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=this[e],o=1,a=0;for(;++a<r&&(o*=256);)i+=this[e+a]*o;return o*=128,i>=o&&(i-=Math.pow(2,8*r)),i};R.prototype.readIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=r,o=1,a=this[e+--i];for(;i>0&&(o*=256);)a+=this[e+--i]*o;return o*=128,a>=o&&(a-=Math.pow(2,8*r)),a};R.prototype.readInt8=function(e,r){return e=e>>>0,r||me(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};R.prototype.readInt16LE=function(e,r){e=e>>>0,r||me(e,2,this.length);let n=this[e]|this[e+1]<<8;return n&32768?n|4294901760:n};R.prototype.readInt16BE=function(e,r){e=e>>>0,r||me(e,2,this.length);let n=this[e+1]|this[e]<<8;return n&32768?n|4294901760:n};R.prototype.readInt32LE=function(e,r){return e=e>>>0,r||me(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};R.prototype.readInt32BE=function(e,r){return e=e>>>0,r||me(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};R.prototype.readBigInt64LE=Ot(function(e){e=e>>>0,Tr(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&un(e,this.length-8);let i=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(n<<24);return(BigInt(i)<<BigInt(32))+BigInt(r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)});R.prototype.readBigInt64BE=Ot(function(e){e=e>>>0,Tr(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&un(e,this.length-8);let i=(r<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(i)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n)});R.prototype.readFloatLE=function(e,r){return e=e>>>0,r||me(e,4,this.length),Sr.read(this,e,!0,23,4)};R.prototype.readFloatBE=function(e,r){return e=e>>>0,r||me(e,4,this.length),Sr.read(this,e,!1,23,4)};R.prototype.readDoubleLE=function(e,r){return e=e>>>0,r||me(e,8,this.length),Sr.read(this,e,!0,52,8)};R.prototype.readDoubleBE=function(e,r){return e=e>>>0,r||me(e,8,this.length),Sr.read(this,e,!1,52,8)};function Ie(t,e,r,n,i,o){if(!R.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>i||e<o)throw new RangeError('"value" argument is out of bounds');if(r+n>t.length)throw new RangeError("Index out of range")}R.prototype.writeUintLE=R.prototype.writeUIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Ie(this,e,r,n,s,0)}let o=1,a=0;for(this[r]=e&255;++a<n&&(o*=256);)this[r+a]=e/o&255;return r+n};R.prototype.writeUintBE=R.prototype.writeUIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Ie(this,e,r,n,s,0)}let o=n-1,a=1;for(this[r+o]=e&255;--o>=0&&(a*=256);)this[r+o]=e/a&255;return r+n};R.prototype.writeUint8=R.prototype.writeUInt8=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,1,255,0),this[r]=e&255,r+1};R.prototype.writeUint16LE=R.prototype.writeUInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,65535,0),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeUint16BE=R.prototype.writeUInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,65535,0),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeUint32LE=R.prototype.writeUInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,4294967295,0),this[r+3]=e>>>24,this[r+2]=e>>>16,this[r+1]=e>>>8,this[r]=e&255,r+4};R.prototype.writeUint32BE=R.prototype.writeUInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,4294967295,0),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};function nc(t,e,r,n,i){lc(e,n,i,t,r,7);let o=Number(e&BigInt(4294967295));t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o;let a=Number(e>>BigInt(32)&BigInt(4294967295));return t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a,r}function ic(t,e,r,n,i){lc(e,n,i,t,r,7);let o=Number(e&BigInt(4294967295));t[r+7]=o,o=o>>8,t[r+6]=o,o=o>>8,t[r+5]=o,o=o>>8,t[r+4]=o;let a=Number(e>>BigInt(32)&BigInt(4294967295));return t[r+3]=a,a=a>>8,t[r+2]=a,a=a>>8,t[r+1]=a,a=a>>8,t[r]=a,r+8}R.prototype.writeBigUInt64LE=Ot(function(e,r=0){return nc(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeBigUInt64BE=Ot(function(e,r=0){return ic(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let d=Math.pow(2,8*n-1);Ie(this,e,r,n,d-1,-d)}let o=0,a=1,s=0;for(this[r]=e&255;++o<n&&(a*=256);)e<0&&s===0&&this[r+o-1]!==0&&(s=1),this[r+o]=(e/a>>0)-s&255;return r+n};R.prototype.writeIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let d=Math.pow(2,8*n-1);Ie(this,e,r,n,d-1,-d)}let o=n-1,a=1,s=0;for(this[r+o]=e&255;--o>=0&&(a*=256);)e<0&&s===0&&this[r+o+1]!==0&&(s=1),this[r+o]=(e/a>>0)-s&255;return r+n};R.prototype.writeInt8=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,1,127,-128),e<0&&(e=255+e+1),this[r]=e&255,r+1};R.prototype.writeInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,32767,-32768),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,32767,-32768),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,2147483647,-2147483648),this[r]=e&255,this[r+1]=e>>>8,this[r+2]=e>>>16,this[r+3]=e>>>24,r+4};R.prototype.writeInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};R.prototype.writeBigInt64LE=Ot(function(e,r=0){return nc(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});R.prototype.writeBigInt64BE=Ot(function(e,r=0){return ic(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function oc(t,e,r,n,i,o){if(r+n>t.length)throw new RangeError("Index out of range");if(r<0)throw new RangeError("Index out of range")}function ac(t,e,r,n,i){return e=+e,r=r>>>0,i||oc(t,e,r,4,34028234663852886e22,-34028234663852886e22),Sr.write(t,e,r,n,23,4),r+4}R.prototype.writeFloatLE=function(e,r,n){return ac(this,e,r,!0,n)};R.prototype.writeFloatBE=function(e,r,n){return ac(this,e,r,!1,n)};function sc(t,e,r,n,i){return e=+e,r=r>>>0,i||oc(t,e,r,8,17976931348623157e292,-17976931348623157e292),Sr.write(t,e,r,n,52,8),r+8}R.prototype.writeDoubleLE=function(e,r,n){return sc(this,e,r,!0,n)};R.prototype.writeDoubleBE=function(e,r,n){return sc(this,e,r,!1,n)};R.prototype.copy=function(e,r,n,i){if(!R.isBuffer(e))throw new TypeError("argument should be a Buffer");if(n||(n=0),!i&&i!==0&&(i=this.length),r>=e.length&&(r=e.length),r||(r=0),i>0&&i<n&&(i=n),i===n||e.length===0||this.length===0)return 0;if(r<0)throw new RangeError("targetStart out of bounds");if(n<0||n>=this.length)throw new RangeError("Index out of range");if(i<0)throw new RangeError("sourceEnd out of bounds");i>this.length&&(i=this.length),e.length-r<i-n&&(i=e.length-r+n);let o=i-n;return this===e&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(r,n,i):Uint8Array.prototype.set.call(e,this.subarray(n,i),r),o};R.prototype.fill=function(e,r,n,i){if(typeof e=="string"){if(typeof r=="string"?(i=r,r=0,n=this.length):typeof n=="string"&&(i=n,n=this.length),i!==void 0&&typeof i!="string")throw new TypeError("encoding must be a string");if(typeof i=="string"&&!R.isEncoding(i))throw new TypeError("Unknown encoding: "+i);if(e.length===1){let a=e.charCodeAt(0);(i==="utf8"&&a<128||i==="latin1")&&(e=a)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(r<0||this.length<r||this.length<n)throw new RangeError("Out of range index");if(n<=r)return this;r=r>>>0,n=n===void 0?this.length:n>>>0,e||(e=0);let o;if(typeof e=="number")for(o=r;o<n;++o)this[o]=e;else{let a=R.isBuffer(e)?e:R.from(e,i),s=a.length;if(s===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(o=0;o<n-r;++o)this[o+r]=a[o%s]}return this};var Cr={};function Ra(t,e,r){Cr[t]=class extends r{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(i){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:i,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Ra("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Ra("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Ra("ERR_OUT_OF_RANGE",function(t,e,r){let n=`The value of "${t}" is out of range.`,i=r;return Number.isInteger(r)&&Math.abs(r)>2**32?i=Yl(String(r)):typeof r=="bigint"&&(i=String(r),(r>BigInt(2)**BigInt(32)||r<-(BigInt(2)**BigInt(32)))&&(i=Yl(i)),i+="n"),n+=` It must be ${e}. Received ${i}`,n},RangeError);function Yl(t){let e="",r=t.length,n=t[0]==="-"?1:0;for(;r>=n+4;r-=3)e=`_${t.slice(r-3,r)}${e}`;return`${t.slice(0,r)}${e}`}function aw(t,e,r){Tr(e,"offset"),(t[e]===void 0||t[e+r]===void 0)&&un(e,t.length-(r+1))}function lc(t,e,r,n,i,o){if(t>r||t<e){let a=typeof e=="bigint"?"n":"",s;throw o>3?e===0||e===BigInt(0)?s=`>= 0${a} and < 2${a} ** ${(o+1)*8}${a}`:s=`>= -(2${a} ** ${(o+1)*8-1}${a}) and < 2 ** ${(o+1)*8-1}${a}`:s=`>= ${e}${a} and <= ${r}${a}`,new Cr.ERR_OUT_OF_RANGE("value",s,t)}aw(n,i,o)}function Tr(t,e){if(typeof t!="number")throw new Cr.ERR_INVALID_ARG_TYPE(e,"number",t)}function un(t,e,r){throw Math.floor(t)!==t?(Tr(t,r),new Cr.ERR_OUT_OF_RANGE(r||"offset","an integer",t)):e<0?new Cr.ERR_BUFFER_OUT_OF_BOUNDS:new Cr.ERR_OUT_OF_RANGE(r||"offset",`>= ${r?1:0} and <= ${e}`,t)}var sw=/[^+/0-9A-Za-z-_]/g;function lw(t){if(t=t.split("=")[0],t=t.trim().replace(sw,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Ta(t,e){e=e||1/0;let r,n=t.length,i=null,o=[];for(let a=0;a<n;++a){if(r=t.charCodeAt(a),r>55295&&r<57344){if(!i){if(r>56319){(e-=3)>-1&&o.push(239,191,189);continue}else if(a+1===n){(e-=3)>-1&&o.push(239,191,189);continue}i=r;continue}if(r<56320){(e-=3)>-1&&o.push(239,191,189),i=r;continue}r=(i-55296<<10|r-56320)+65536}else i&&(e-=3)>-1&&o.push(239,191,189);if(i=null,r<128){if((e-=1)<0)break;o.push(r)}else if(r<2048){if((e-=2)<0)break;o.push(r>>6|192,r&63|128)}else if(r<65536){if((e-=3)<0)break;o.push(r>>12|224,r>>6&63|128,r&63|128)}else if(r<1114112){if((e-=4)<0)break;o.push(r>>18|240,r>>12&63|128,r>>6&63|128,r&63|128)}else throw new Error("Invalid code point")}return o}function cw(t){let e=[];for(let r=0;r<t.length;++r)e.push(t.charCodeAt(r)&255);return e}function dw(t,e){let r,n,i,o=[];for(let a=0;a<t.length&&!((e-=2)<0);++a)r=t.charCodeAt(a),n=r>>8,i=r%256,o.push(i),o.push(n);return o}function cc(t){return ka.toByteArray(lw(t))}function ki(t,e,r,n){let i;for(i=0;i<n&&!(i+r>=e.length||i>=t.length);++i)e[i+r]=t[i];return i}function st(t,e){return t instanceof e||t!=null&&t.constructor!=null&&t.constructor.name!=null&&t.constructor.name===e.name}function Ba(t){return t!==t}var uw=(function(){let t="0123456789abcdef",e=new Array(256);for(let r=0;r<16;++r){let n=r*16;for(let i=0;i<16;++i)e[n+i]=t[r]+t[i]}return e})();function Ot(t){return typeof BigInt>"u"?fw:t}function fw(){throw new Error("BigInt not supported")}});var Pa=$((Oa,uc)=>{var Ci=fn(),lt=Ci.Buffer;function dc(t,e){for(var r in t)e[r]=t[r]}lt.from&&lt.alloc&&lt.allocUnsafe&&lt.allocUnsafeSlow?uc.exports=Ci:(dc(Ci,Oa),Oa.Buffer=er);function er(t,e,r){return lt(t,e,r)}er.prototype=Object.create(lt.prototype);dc(lt,er);er.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return lt(t,e,r)};er.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=lt(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};er.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return lt(t)};er.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Ci.SlowBuffer(t)}});var pc=$((Na,hc)=>{var Si=fn(),ct=Si.Buffer;function fc(t,e){for(var r in t)e[r]=t[r]}ct.from&&ct.alloc&&ct.allocUnsafe&&ct.allocUnsafeSlow?hc.exports=Si:(fc(Si,Na),Na.Buffer=tr);function tr(t,e,r){return ct(t,e,r)}tr.prototype=Object.create(ct.prototype);fc(ct,tr);tr.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return ct(t,e,r)};tr.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=ct(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};tr.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return ct(t)};tr.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Si.SlowBuffer(t)}});var gc=$((v2,mc)=>{var hw={}.toString;mc.exports=Array.isArray||function(t){return hw.call(t)=="[object Array]"}});var Ir=$((x2,wc)=>{"use strict";wc.exports=TypeError});var $a=$((_2,yc)=>{"use strict";yc.exports=Object});var vc=$((E2,bc)=>{"use strict";bc.exports=Error});var _c=$((k2,xc)=>{"use strict";xc.exports=EvalError});var kc=$((C2,Ec)=>{"use strict";Ec.exports=RangeError});var Sc=$((S2,Cc)=>{"use strict";Cc.exports=ReferenceError});var Ma=$((T2,Tc)=>{"use strict";Tc.exports=SyntaxError});var Ic=$((A2,Ac)=>{"use strict";Ac.exports=URIError});var Bc=$((I2,Rc)=>{"use strict";Rc.exports=Math.abs});var Pc=$((R2,Oc)=>{"use strict";Oc.exports=Math.floor});var $c=$((B2,Nc)=>{"use strict";Nc.exports=Math.max});var Fc=$((O2,Mc)=>{"use strict";Mc.exports=Math.min});var Dc=$((P2,Lc)=>{"use strict";Lc.exports=Math.pow});var Uc=$((N2,Hc)=>{"use strict";Hc.exports=Math.round});var zc=$(($2,Gc)=>{"use strict";Gc.exports=Number.isNaN||function(e){return e!==e}});var Wc=$((M2,jc)=>{"use strict";var pw=zc();jc.exports=function(e){return pw(e)||e===0?e:e<0?-1:1}});var Zc=$((F2,qc)=>{"use strict";qc.exports=Object.getOwnPropertyDescriptor});var Rr=$((L2,Vc)=>{"use strict";var Ti=Zc();if(Ti)try{Ti([],"length")}catch{Ti=null}Vc.exports=Ti});var hn=$((D2,Kc)=>{"use strict";var Ai=Object.defineProperty||!1;if(Ai)try{Ai({},"a",{value:1})}catch{Ai=!1}Kc.exports=Ai});var Fa=$((H2,Xc)=>{"use strict";Xc.exports=function(){if(typeof Symbol!="function"||typeof Object.getOwnPropertySymbols!="function")return!1;if(typeof Symbol.iterator=="symbol")return!0;var e={},r=Symbol("test"),n=Object(r);if(typeof r=="string"||Object.prototype.toString.call(r)!=="[object Symbol]"||Object.prototype.toString.call(n)!=="[object Symbol]")return!1;var i=42;e[r]=i;for(var o in e)return!1;if(typeof Object.keys=="function"&&Object.keys(e).length!==0||typeof Object.getOwnPropertyNames=="function"&&Object.getOwnPropertyNames(e).length!==0)return!1;var a=Object.getOwnPropertySymbols(e);if(a.length!==1||a[0]!==r||!Object.prototype.propertyIsEnumerable.call(e,r))return!1;if(typeof Object.getOwnPropertyDescriptor=="function"){var s=Object.getOwnPropertyDescriptor(e,r);if(s.value!==i||s.enumerable!==!0)return!1}return!0}});var Qc=$((U2,Jc)=>{"use strict";var Yc=typeof Symbol<"u"&&Symbol,mw=Fa();Jc.exports=function(){return typeof Yc!="function"||typeof Symbol!="function"||typeof Yc("foo")!="symbol"||typeof Symbol("bar")!="symbol"?!1:mw()}});var La=$((G2,ed)=>{"use strict";ed.exports=typeof Reflect<"u"&&Reflect.getPrototypeOf||null});var Da=$((z2,td)=>{"use strict";var gw=$a();td.exports=gw.getPrototypeOf||null});var id=$((j2,nd)=>{"use strict";var ww="Function.prototype.bind called on incompatible ",yw=Object.prototype.toString,bw=Math.max,vw="[object Function]",rd=function(e,r){for(var n=[],i=0;i<e.length;i+=1)n[i]=e[i];for(var o=0;o<r.length;o+=1)n[o+e.length]=r[o];return n},xw=function(e,r){for(var n=[],i=r||0,o=0;i<e.length;i+=1,o+=1)n[o]=e[i];return n},_w=function(t,e){for(var r="",n=0;n<t.length;n+=1)r+=t[n],n+1<t.length&&(r+=e);return r};nd.exports=function(e){var r=this;if(typeof r!="function"||yw.apply(r)!==vw)throw new TypeError(ww+r);for(var n=xw(arguments,1),i,o=function(){if(this instanceof i){var l=r.apply(this,rd(n,arguments));return Object(l)===l?l:this}return r.apply(e,rd(n,arguments))},a=bw(0,r.length-n.length),s=[],d=0;d<a;d++)s[d]="$"+d;if(i=Function("binder","return function ("+_w(s,",")+"){ return binder.apply(this,arguments); }")(o),r.prototype){var c=function(){};c.prototype=r.prototype,i.prototype=new c,c.prototype=null}return i}});var Br=$((W2,od)=>{"use strict";var Ew=id();od.exports=Function.prototype.bind||Ew});var Ii=$((q2,ad)=>{"use strict";ad.exports=Function.prototype.call});var Ri=$((Z2,sd)=>{"use strict";sd.exports=Function.prototype.apply});var cd=$((V2,ld)=>{"use strict";ld.exports=typeof Reflect<"u"&&Reflect&&Reflect.apply});var Ha=$((K2,dd)=>{"use strict";var kw=Br(),Cw=Ri(),Sw=Ii(),Tw=cd();dd.exports=Tw||kw.call(Sw,Cw)});var Bi=$((X2,ud)=>{"use strict";var Aw=Br(),Iw=Ir(),Rw=Ii(),Bw=Ha();ud.exports=function(e){if(e.length<1||typeof e[0]!="function")throw new Iw("a function is required");return Bw(Aw,Rw,e)}});var wd=$((Y2,gd)=>{"use strict";var Ow=Bi(),fd=Rr(),pd;try{pd=[].__proto__===Array.prototype}catch(t){if(!t||typeof t!="object"||!("code"in t)||t.code!=="ERR_PROTO_ACCESS")throw t}var Ua=!!pd&&fd&&fd(Object.prototype,"__proto__"),md=Object,hd=md.getPrototypeOf;gd.exports=Ua&&typeof Ua.get=="function"?Ow([Ua.get]):typeof hd=="function"?function(e){return hd(e==null?e:md(e))}:!1});var Ga=$((J2,xd)=>{"use strict";var yd=La(),bd=Da(),vd=wd();xd.exports=yd?function(e){return yd(e)}:bd?function(e){if(!e||typeof e!="object"&&typeof e!="function")throw new TypeError("getProto: not an object");return bd(e)}:vd?function(e){return vd(e)}:null});var Ed=$((Q2,_d)=>{"use strict";var Pw=Function.prototype.call,Nw=Object.prototype.hasOwnProperty,$w=Br();_d.exports=$w.call(Pw,Nw)});var Wa=$((ek,Id)=>{"use strict";var j,Mw=$a(),Fw=vc(),Lw=_c(),Dw=kc(),Hw=Sc(),$r=Ma(),Nr=Ir(),Uw=Ic(),Gw=Bc(),zw=Pc(),jw=$c(),Ww=Fc(),qw=Dc(),Zw=Uc(),Vw=Wc(),Td=Function,za=function(t){try{return Td('"use strict"; return ('+t+").constructor;")()}catch{}},pn=Rr(),Kw=hn(),ja=function(){throw new Nr},Xw=pn?(function(){try{return arguments.callee,ja}catch{try{return pn(arguments,"callee").get}catch{return ja}}})():ja,Or=Qc()(),ge=Ga(),Yw=Da(),Jw=La(),Ad=Ri(),mn=Ii(),Pr={},Qw=typeof Uint8Array>"u"||!ge?j:ge(Uint8Array),rr={__proto__:null,"%AggregateError%":typeof AggregateError>"u"?j:AggregateError,"%Array%":Array,"%ArrayBuffer%":typeof ArrayBuffer>"u"?j:ArrayBuffer,"%ArrayIteratorPrototype%":Or&&ge?ge([][Symbol.iterator]()):j,"%AsyncFromSyncIteratorPrototype%":j,"%AsyncFunction%":Pr,"%AsyncGenerator%":Pr,"%AsyncGeneratorFunction%":Pr,"%AsyncIteratorPrototype%":Pr,"%Atomics%":typeof Atomics>"u"?j:Atomics,"%BigInt%":typeof BigInt>"u"?j:BigInt,"%BigInt64Array%":typeof BigInt64Array>"u"?j:BigInt64Array,"%BigUint64Array%":typeof BigUint64Array>"u"?j:BigUint64Array,"%Boolean%":Boolean,"%DataView%":typeof DataView>"u"?j:DataView,"%Date%":Date,"%decodeURI%":decodeURI,"%decodeURIComponent%":decodeURIComponent,"%encodeURI%":encodeURI,"%encodeURIComponent%":encodeURIComponent,"%Error%":Fw,"%eval%":eval,"%EvalError%":Lw,"%Float16Array%":typeof Float16Array>"u"?j:Float16Array,"%Float32Array%":typeof Float32Array>"u"?j:Float32Array,"%Float64Array%":typeof Float64Array>"u"?j:Float64Array,"%FinalizationRegistry%":typeof FinalizationRegistry>"u"?j:FinalizationRegistry,"%Function%":Td,"%GeneratorFunction%":Pr,"%Int8Array%":typeof Int8Array>"u"?j:Int8Array,"%Int16Array%":typeof Int16Array>"u"?j:Int16Array,"%Int32Array%":typeof Int32Array>"u"?j:Int32Array,"%isFinite%":isFinite,"%isNaN%":isNaN,"%IteratorPrototype%":Or&&ge?ge(ge([][Symbol.iterator]())):j,"%JSON%":typeof JSON=="object"?JSON:j,"%Map%":typeof Map>"u"?j:Map,"%MapIteratorPrototype%":typeof Map>"u"||!Or||!ge?j:ge(new Map()[Symbol.iterator]()),"%Math%":Math,"%Number%":Number,"%Object%":Mw,"%Object.getOwnPropertyDescriptor%":pn,"%parseFloat%":parseFloat,"%parseInt%":parseInt,"%Promise%":typeof Promise>"u"?j:Promise,"%Proxy%":typeof Proxy>"u"?j:Proxy,"%RangeError%":Dw,"%ReferenceError%":Hw,"%Reflect%":typeof Reflect>"u"?j:Reflect,"%RegExp%":RegExp,"%Set%":typeof Set>"u"?j:Set,"%SetIteratorPrototype%":typeof Set>"u"||!Or||!ge?j:ge(new Set()[Symbol.iterator]()),"%SharedArrayBuffer%":typeof SharedArrayBuffer>"u"?j:SharedArrayBuffer,"%String%":String,"%StringIteratorPrototype%":Or&&ge?ge(""[Symbol.iterator]()):j,"%Symbol%":Or?Symbol:j,"%SyntaxError%":$r,"%ThrowTypeError%":Xw,"%TypedArray%":Qw,"%TypeError%":Nr,"%Uint8Array%":typeof Uint8Array>"u"?j:Uint8Array,"%Uint8ClampedArray%":typeof Uint8ClampedArray>"u"?j:Uint8ClampedArray,"%Uint16Array%":typeof Uint16Array>"u"?j:Uint16Array,"%Uint32Array%":typeof Uint32Array>"u"?j:Uint32Array,"%URIError%":Uw,"%WeakMap%":typeof WeakMap>"u"?j:WeakMap,"%WeakRef%":typeof WeakRef>"u"?j:WeakRef,"%WeakSet%":typeof WeakSet>"u"?j:WeakSet,"%Function.prototype.call%":mn,"%Function.prototype.apply%":Ad,"%Object.defineProperty%":Kw,"%Object.getPrototypeOf%":Yw,"%Math.abs%":Gw,"%Math.floor%":zw,"%Math.max%":jw,"%Math.min%":Ww,"%Math.pow%":qw,"%Math.round%":Zw,"%Math.sign%":Vw,"%Reflect.getPrototypeOf%":Jw};if(ge)try{null.error}catch(t){kd=ge(ge(t)),rr["%Error.prototype%"]=kd}var kd,ey=function t(e){var r;if(e==="%AsyncFunction%")r=za("async function () {}");else if(e==="%GeneratorFunction%")r=za("function* () {}");else if(e==="%AsyncGeneratorFunction%")r=za("async function* () {}");else if(e==="%AsyncGenerator%"){var n=t("%AsyncGeneratorFunction%");n&&(r=n.prototype)}else if(e==="%AsyncIteratorPrototype%"){var i=t("%AsyncGenerator%");i&&ge&&(r=ge(i.prototype))}return rr[e]=r,r},Cd={__proto__:null,"%ArrayBufferPrototype%":["ArrayBuffer","prototype"],"%ArrayPrototype%":["Array","prototype"],"%ArrayProto_entries%":["Array","prototype","entries"],"%ArrayProto_forEach%":["Array","prototype","forEach"],"%ArrayProto_keys%":["Array","prototype","keys"],"%ArrayProto_values%":["Array","prototype","values"],"%AsyncFunctionPrototype%":["AsyncFunction","prototype"],"%AsyncGenerator%":["AsyncGeneratorFunction","prototype"],"%AsyncGeneratorPrototype%":["AsyncGeneratorFunction","prototype","prototype"],"%BooleanPrototype%":["Boolean","prototype"],"%DataViewPrototype%":["DataView","prototype"],"%DatePrototype%":["Date","prototype"],"%ErrorPrototype%":["Error","prototype"],"%EvalErrorPrototype%":["EvalError","prototype"],"%Float32ArrayPrototype%":["Float32Array","prototype"],"%Float64ArrayPrototype%":["Float64Array","prototype"],"%FunctionPrototype%":["Function","prototype"],"%Generator%":["GeneratorFunction","prototype"],"%GeneratorPrototype%":["GeneratorFunction","prototype","prototype"],"%Int8ArrayPrototype%":["Int8Array","prototype"],"%Int16ArrayPrototype%":["Int16Array","prototype"],"%Int32ArrayPrototype%":["Int32Array","prototype"],"%JSONParse%":["JSON","parse"],"%JSONStringify%":["JSON","stringify"],"%MapPrototype%":["Map","prototype"],"%NumberPrototype%":["Number","prototype"],"%ObjectPrototype%":["Object","prototype"],"%ObjProto_toString%":["Object","prototype","toString"],"%ObjProto_valueOf%":["Object","prototype","valueOf"],"%PromisePrototype%":["Promise","prototype"],"%PromiseProto_then%":["Promise","prototype","then"],"%Promise_all%":["Promise","all"],"%Promise_reject%":["Promise","reject"],"%Promise_resolve%":["Promise","resolve"],"%RangeErrorPrototype%":["RangeError","prototype"],"%ReferenceErrorPrototype%":["ReferenceError","prototype"],"%RegExpPrototype%":["RegExp","prototype"],"%SetPrototype%":["Set","prototype"],"%SharedArrayBufferPrototype%":["SharedArrayBuffer","prototype"],"%StringPrototype%":["String","prototype"],"%SymbolPrototype%":["Symbol","prototype"],"%SyntaxErrorPrototype%":["SyntaxError","prototype"],"%TypedArrayPrototype%":["TypedArray","prototype"],"%TypeErrorPrototype%":["TypeError","prototype"],"%Uint8ArrayPrototype%":["Uint8Array","prototype"],"%Uint8ClampedArrayPrototype%":["Uint8ClampedArray","prototype"],"%Uint16ArrayPrototype%":["Uint16Array","prototype"],"%Uint32ArrayPrototype%":["Uint32Array","prototype"],"%URIErrorPrototype%":["URIError","prototype"],"%WeakMapPrototype%":["WeakMap","prototype"],"%WeakSetPrototype%":["WeakSet","prototype"]},gn=Br(),Oi=Ed(),ty=gn.call(mn,Array.prototype.concat),ry=gn.call(Ad,Array.prototype.splice),Sd=gn.call(mn,String.prototype.replace),Pi=gn.call(mn,String.prototype.slice),ny=gn.call(mn,RegExp.prototype.exec),iy=/[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,oy=/\\(\\)?/g,ay=function(e){var r=Pi(e,0,1),n=Pi(e,-1);if(r==="%"&&n!=="%")throw new $r("invalid intrinsic syntax, expected closing `%`");if(n==="%"&&r!=="%")throw new $r("invalid intrinsic syntax, expected opening `%`");var i=[];return Sd(e,iy,function(o,a,s,d){i[i.length]=s?Sd(d,oy,"$1"):a||o}),i},sy=function(e,r){var n=e,i;if(Oi(Cd,n)&&(i=Cd[n],n="%"+i[0]+"%"),Oi(rr,n)){var o=rr[n];if(o===Pr&&(o=ey(n)),typeof o>"u"&&!r)throw new Nr("intrinsic "+e+" exists, but is not available. Please file an issue!");return{alias:i,name:n,value:o}}throw new $r("intrinsic "+e+" does not exist!")};Id.exports=function(e,r){if(typeof e!="string"||e.length===0)throw new Nr("intrinsic name must be a non-empty string");if(arguments.length>1&&typeof r!="boolean")throw new Nr('"allowMissing" argument must be a boolean');if(ny(/^%?[^%]*%?$/,e)===null)throw new $r("`%` may not be present anywhere but at the beginning and end of the intrinsic name");var n=ay(e),i=n.length>0?n[0]:"",o=sy("%"+i+"%",r),a=o.name,s=o.value,d=!1,c=o.alias;c&&(i=c[0],ry(n,ty([0,1],c)));for(var l=1,u=!0;l<n.length;l+=1){var f=n[l],h=Pi(f,0,1),p=Pi(f,-1);if((h==='"'||h==="'"||h==="`"||p==='"'||p==="'"||p==="`")&&h!==p)throw new $r("property names with quotes must have matching quotes");if((f==="constructor"||!u)&&(d=!0),i+="."+f,a="%"+i+"%",Oi(rr,a))s=rr[a];else if(s!=null){if(!(f in s)){if(!r)throw new Nr("base intrinsic for "+e+" exists, but the property is not available.");return}if(pn&&l+1>=n.length){var m=pn(s,f);u=!!m,u&&"get"in m&&!("originalValue"in m.get)?s=m.get:s=s[f]}else u=Oi(s,f),s=s[f];u&&!d&&(rr[a]=s)}}return s}});var qa=$((tk,Od)=>{"use strict";var Rd=Wa(),Bd=Bi(),ly=Bd([Rd("%String.prototype.indexOf%")]);Od.exports=function(e,r){var n=Rd(e,!!r);return typeof n=="function"&&ly(e,".prototype.")>-1?Bd([n]):n}});var Md=$((rk,$d)=>{"use strict";var Nd=Function.prototype.toString,Mr=typeof Reflect=="object"&&Reflect!==null&&Reflect.apply,Va,Ni;if(typeof Mr=="function"&&typeof Object.defineProperty=="function")try{Va=Object.defineProperty({},"length",{get:function(){throw Ni}}),Ni={},Mr(function(){throw 42},null,Va)}catch(t){t!==Ni&&(Mr=null)}else Mr=null;var cy=/^\s*class\b/,Ka=function(e){try{var r=Nd.call(e);return cy.test(r)}catch{return!1}},Za=function(e){try{return Ka(e)?!1:(Nd.call(e),!0)}catch{return!1}},$i=Object.prototype.toString,dy="[object Object]",uy="[object Function]",fy="[object GeneratorFunction]",hy="[object HTMLAllCollection]",py="[object HTML document.all class]",my="[object HTMLCollection]",gy=typeof Symbol=="function"&&!!Symbol.toStringTag,wy=!(0 in[,]),Xa=function(){return!1};typeof document=="object"&&(Pd=document.all,$i.call(Pd)===$i.call(document.all)&&(Xa=function(e){if((wy||!e)&&(typeof e>"u"||typeof e=="object"))try{var r=$i.call(e);return(r===hy||r===py||r===my||r===dy)&&e("")==null}catch{}return!1}));var Pd;$d.exports=Mr?function(e){if(Xa(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;try{Mr(e,null,Va)}catch(r){if(r!==Ni)return!1}return!Ka(e)&&Za(e)}:function(e){if(Xa(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;if(gy)return Za(e);if(Ka(e))return!1;var r=$i.call(e);return r!==uy&&r!==fy&&!/^\[object HTML/.test(r)?!1:Za(e)}});var Dd=$((nk,Ld)=>{"use strict";var yy=Md(),by=Object.prototype.toString,Fd=Object.prototype.hasOwnProperty,vy=function(e,r,n){for(var i=0,o=e.length;i<o;i++)Fd.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))},xy=function(e,r,n){for(var i=0,o=e.length;i<o;i++)n==null?r(e.charAt(i),i,e):r.call(n,e.charAt(i),i,e)},_y=function(e,r,n){for(var i in e)Fd.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))};function Ey(t){return by.call(t)==="[object Array]"}Ld.exports=function(e,r,n){if(!yy(r))throw new TypeError("iterator must be a function");var i;arguments.length>=3&&(i=n),Ey(e)?vy(e,r,i):typeof e=="string"?xy(e,r,i):_y(e,r,i)}});var Ud=$((ik,Hd)=>{"use strict";Hd.exports=["Float16Array","Float32Array","Float64Array","Int8Array","Int16Array","Int32Array","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array"]});var zd=$((ok,Gd)=>{"use strict";var Ya=Ud(),ky=typeof globalThis>"u"?global:globalThis;Gd.exports=function(){for(var e=[],r=0;r<Ya.length;r++)typeof ky[Ya[r]]=="function"&&(e[e.length]=Ya[r]);return e}});var Zd=$((ak,qd)=>{"use strict";var jd=hn(),Cy=Ma(),Fr=Ir(),Wd=Rr();qd.exports=function(e,r,n){if(!e||typeof e!="object"&&typeof e!="function")throw new Fr("`obj` must be an object or a function`");if(typeof r!="string"&&typeof r!="symbol")throw new Fr("`property` must be a string or a symbol`");if(arguments.length>3&&typeof arguments[3]!="boolean"&&arguments[3]!==null)throw new Fr("`nonEnumerable`, if provided, must be a boolean or null");if(arguments.length>4&&typeof arguments[4]!="boolean"&&arguments[4]!==null)throw new Fr("`nonWritable`, if provided, must be a boolean or null");if(arguments.length>5&&typeof arguments[5]!="boolean"&&arguments[5]!==null)throw new Fr("`nonConfigurable`, if provided, must be a boolean or null");if(arguments.length>6&&typeof arguments[6]!="boolean")throw new Fr("`loose`, if provided, must be a boolean");var i=arguments.length>3?arguments[3]:null,o=arguments.length>4?arguments[4]:null,a=arguments.length>5?arguments[5]:null,s=arguments.length>6?arguments[6]:!1,d=!!Wd&&Wd(e,r);if(jd)jd(e,r,{configurable:a===null&&d?d.configurable:!a,enumerable:i===null&&d?d.enumerable:!i,value:n,writable:o===null&&d?d.writable:!o});else if(s||!i&&!o&&!a)e[r]=n;else throw new Cy("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.")}});var Xd=$((sk,Kd)=>{"use strict";var Ja=hn(),Vd=function(){return!!Ja};Vd.hasArrayLengthDefineBug=function(){if(!Ja)return null;try{return Ja([],"length",{value:1}).length!==1}catch{return!0}};Kd.exports=Vd});var tu=$((lk,eu)=>{"use strict";var Sy=Wa(),Yd=Zd(),Ty=Xd()(),Jd=Rr(),Qd=Ir(),Ay=Sy("%Math.floor%");eu.exports=function(e,r){if(typeof e!="function")throw new Qd("`fn` is not a function");if(typeof r!="number"||r<0||r>4294967295||Ay(r)!==r)throw new Qd("`length` must be a positive 32-bit integer");var n=arguments.length>2&&!!arguments[2],i=!0,o=!0;if("length"in e&&Jd){var a=Jd(e,"length");a&&!a.configurable&&(i=!1),a&&!a.writable&&(o=!1)}return(i||o||!n)&&(Ty?Yd(e,"length",r,!0,!0):Yd(e,"length",r)),e}});var nu=$((ck,ru)=>{"use strict";var Iy=Br(),Ry=Ri(),By=Ha();ru.exports=function(){return By(Iy,Ry,arguments)}});var au=$((dk,Mi)=>{"use strict";var Oy=tu(),iu=hn(),Py=Bi(),ou=nu();Mi.exports=function(e){var r=Py(arguments),n=1+e.length-(arguments.length-1);return Oy(r,n>0?n:0,!0)};iu?iu(Mi.exports,"apply",{value:ou}):Mi.exports.apply=ou});var lu=$((uk,su)=>{"use strict";var Ny=Fa();su.exports=function(){return Ny()&&!!Symbol.toStringTag}});var hu=$((fk,fu)=>{"use strict";var Di=Dd(),$y=zd(),cu=au(),es=qa(),Li=Rr(),Fi=Ga(),My=es("Object.prototype.toString"),uu=lu()(),du=typeof globalThis>"u"?global:globalThis,Qa=$y(),ts=es("String.prototype.slice"),Fy=es("Array.prototype.indexOf",!0)||function(e,r){for(var n=0;n<e.length;n+=1)if(e[n]===r)return n;return-1},Hi={__proto__:null};uu&&Li&&Fi?Di(Qa,function(t){var e=new du[t];if(Symbol.toStringTag in e&&Fi){var r=Fi(e),n=Li(r,Symbol.toStringTag);if(!n&&r){var i=Fi(r);n=Li(i,Symbol.toStringTag)}if(n&&n.get){var o=cu(n.get);Hi["$"+t]=o}}}):Di(Qa,function(t){var e=new du[t],r=e.slice||e.set;if(r){var n=cu(r);Hi["$"+t]=n}});function Ly(t){var e=!1;return Di(Hi,function(r,n){if(!e)try{"$"+r(t)===n&&(e=ts(n,1))}catch{}}),e}function Dy(t){var e=!1;return Di(Hi,function(r,n){if(!e)try{r(t),e=ts(n,1)}catch{}}),e}function Hy(t){return Fy(Qa,t)>-1}fu.exports=function(e){if(!e||typeof e!="object")return!1;if(!uu){var r=ts(My(e),8,-1);return Hy(r)?r:r!=="Object"?!1:Dy(e)}return Li?Ly(e):null}});var mu=$((hk,pu)=>{"use strict";var Uy=hu();pu.exports=function(e){return!!Uy(e)}});var wu=$((pk,gu)=>{"use strict";var Gy=Ir(),zy=qa(),jy=zy("TypedArray.prototype.buffer",!0),Wy=mu();gu.exports=jy||function(e){if(!Wy(e))throw new Gy("Not a Typed Array");return e.buffer}});var vu=$((mk,bu)=>{"use strict";var Ke=pc().Buffer,qy=gc(),Zy=wu(),Vy=ArrayBuffer.isView||function(e){try{return Zy(e),!0}catch{return!1}},Ky=typeof Uint8Array<"u",yu=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",Xy=yu&&(Ke.prototype instanceof Uint8Array||Ke.TYPED_ARRAY_SUPPORT);bu.exports=function(e,r){if(Ke.isBuffer(e))return e.constructor&&!("isBuffer"in e)?Ke.from(e):e;if(typeof e=="string")return Ke.from(e,r);if(yu&&Vy(e)){if(e.byteLength===0)return Ke.alloc(0);if(Xy){var n=Ke.from(e.buffer,e.byteOffset,e.byteLength);if(n.byteLength===e.byteLength)return n}var i=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),o=Ke.from(i);if(o.length===e.byteLength)return o}if(Ky&&e instanceof Uint8Array)return Ke.from(e);var a=qy(e);if(a)for(var s=0;s<e.length;s+=1){var d=e[s];if(typeof d!="number"||d<0||d>255||~~d!==d)throw new RangeError("Array items must be numbers in the range 0-255.")}if(a||Ke.isBuffer(e)&&e.constructor&&typeof e.constructor.isBuffer=="function"&&e.constructor.isBuffer(e))return Ke.from(e);throw new TypeError('The "data" argument must be a string, an Array, a Buffer, a Uint8Array, or a DataView.')}});var _u=$((gk,xu)=>{"use strict";var Yy=Pa().Buffer,Jy=vu();function Ui(t,e){this._block=Yy.alloc(t),this._finalSize=e,this._blockSize=t,this._len=0}Ui.prototype.update=function(t,e){t=Jy(t,e||"utf8");for(var r=this._block,n=this._blockSize,i=t.length,o=this._len,a=0;a<i;){for(var s=o%n,d=Math.min(i-a,n-s),c=0;c<d;c++)r[s+c]=t[a+c];o+=d,a+=d,o%n===0&&this._update(r)}return this._len+=i,this};Ui.prototype.digest=function(t){var e=this._len%this._blockSize;this._block[e]=128,this._block.fill(0,e+1),e>=this._finalSize&&(this._update(this._block),this._block.fill(0));var r=this._len*8;if(r<=4294967295)this._block.writeUInt32BE(r,this._blockSize-4);else{var n=(r&4294967295)>>>0,i=(r-n)/4294967296;this._block.writeUInt32BE(i,this._blockSize-8),this._block.writeUInt32BE(n,this._blockSize-4)}this._update(this._block);var o=this._hash();return t?o.toString(t):o};Ui.prototype._update=function(){throw new Error("_update must be implemented by subclass")};xu.exports=Ui});var Cu=$((wk,ku)=>{"use strict";var Qy=zl(),Eu=_u(),eb=Pa().Buffer,tb=[1518500249,1859775393,-1894007588,-899497514],rb=new Array(80);function wn(){this.init(),this._w=rb,Eu.call(this,64,56)}Qy(wn,Eu);wn.prototype.init=function(){return this._a=1732584193,this._b=4023233417,this._c=2562383102,this._d=271733878,this._e=3285377520,this};function nb(t){return t<<1|t>>>31}function ib(t){return t<<5|t>>>27}function ob(t){return t<<30|t>>>2}function ab(t,e,r,n){return t===0?e&r|~e&n:t===2?e&r|e&n|r&n:e^r^n}wn.prototype._update=function(t){for(var e=this._w,r=this._a|0,n=this._b|0,i=this._c|0,o=this._d|0,a=this._e|0,s=0;s<16;++s)e[s]=t.readInt32BE(s*4);for(;s<80;++s)e[s]=nb(e[s-3]^e[s-8]^e[s-14]^e[s-16]);for(var d=0;d<80;++d){var c=~~(d/20),l=ib(r)+ab(c,n,i,o)+a+e[d]+tb[c]|0;a=o,o=i,i=ob(n),n=r,r=l}this._a=r+this._a|0,this._b=n+this._b|0,this._c=i+this._c|0,this._d=o+this._d|0,this._e=a+this._e|0};wn.prototype._hash=function(){var t=eb.allocUnsafe(20);return t.writeInt32BE(this._a|0,0),t.writeInt32BE(this._b|0,4),t.writeInt32BE(this._c|0,8),t.writeInt32BE(this._d|0,12),t.writeInt32BE(this._e|0,16),t};ku.exports=wn});var Tu=$((yk,Su)=>{"use strict";var Fe=function(t){if(t=t||{},this.Promise=t.Promise||Promise,this.queues=Object.create(null),this.domainReentrant=t.domainReentrant||!1,this.domainReentrant){if(typeof process>"u"||typeof process.domain>"u")throw new Error("Domain-reentrant locks require `process.domain` to exist. Please flip `opts.domainReentrant = false`, use a NodeJS version that still implements Domain, or install a browser polyfill.");this.domains=Object.create(null)}this.timeout=t.timeout||Fe.DEFAULT_TIMEOUT,this.maxOccupationTime=t.maxOccupationTime||Fe.DEFAULT_MAX_OCCUPATION_TIME,this.maxExecutionTime=t.maxExecutionTime||Fe.DEFAULT_MAX_EXECUTION_TIME,t.maxPending===1/0||Number.isInteger(t.maxPending)&&t.maxPending>=0?this.maxPending=t.maxPending:this.maxPending=Fe.DEFAULT_MAX_PENDING};Fe.DEFAULT_TIMEOUT=0;Fe.DEFAULT_MAX_OCCUPATION_TIME=0;Fe.DEFAULT_MAX_EXECUTION_TIME=0;Fe.DEFAULT_MAX_PENDING=1e3;Fe.prototype.acquire=function(t,e,r,n){if(Array.isArray(t))return this._acquireBatch(t,e,r,n);if(typeof e!="function")throw new Error("You must pass a function to execute");var i=null,o=null,a=null;typeof r!="function"&&(n=r,r=null,a=new this.Promise(function(v,_){i=v,o=_})),n=n||{};var s=!1,d=null,c=null,l=null,u=this,f=function(v,_,T){c&&(clearTimeout(c),c=null),l&&(clearTimeout(l),l=null),v&&(u.queues[t]&&u.queues[t].length===0&&delete u.queues[t],u.domainReentrant&&delete u.domains[t]),s||(a?_?o(_):i(T):typeof r=="function"&&r(_,T),s=!0),v&&u.queues[t]&&u.queues[t].length>0&&u.queues[t].shift()()},h=function(v){if(s)return f(v);d&&(clearTimeout(d),d=null),u.domainReentrant&&v&&(u.domains[t]=process.domain);var _=n.maxExecutionTime||u.maxExecutionTime;if(_&&(l=setTimeout(function(){u.queues[t]&&f(v,new Error("Maximum execution time is exceeded "+t))},_)),e.length===1){var T=!1;try{e(function(C,A){T||(T=!0,f(v,C,A))})}catch(C){T||(T=!0,f(v,C))}}else u._promiseTry(function(){return e()}).then(function(C){f(v,void 0,C)},function(C){f(v,C)})};u.domainReentrant&&process.domain&&(h=process.domain.bind(h));var p=n.maxPending||u.maxPending;if(!u.queues[t])u.queues[t]=[],h(!0);else if(u.domainReentrant&&process.domain&&process.domain===u.domains[t])h(!1);else if(u.queues[t].length>=p)f(!1,new Error("Too many pending tasks in queue "+t));else{var m=function(){h(!0)};n.skipQueue?u.queues[t].unshift(m):u.queues[t].push(m);var y=n.timeout||u.timeout;y&&(d=setTimeout(function(){d=null,f(!1,new Error("async-lock timed out in queue "+t))},y))}var g=n.maxOccupationTime||u.maxOccupationTime;if(g&&(c=setTimeout(function(){u.queues[t]&&f(!1,new Error("Maximum occupation time is exceeded in queue "+t))},g)),a)return a};Fe.prototype._acquireBatch=function(t,e,r,n){typeof r!="function"&&(n=r,r=null);var i=this,o=function(s,d){return function(c){i.acquire(s,d,c,n)}},a=t.reduceRight(function(s,d){return o(d,s)},e);if(typeof r=="function")a(r);else return new this.Promise(function(s,d){a.length===1?a(function(c,l){c?d(c):s(l)}):s(a())})};Fe.prototype.isBusy=function(t){return t?!!this.queues[t]:Object.keys(this.queues).length>0};Fe.prototype._promiseTry=function(t){try{return this.Promise.resolve(t())}catch(e){return this.Promise.reject(e)}};Su.exports=Fe});var Iu=$((bk,Au)=>{"use strict";Au.exports=Tu()});var Bu=$((vk,Ru)=>{"use strict";function sb(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function dt(t,e,r){return e=e instanceof RegExp?e:new RegExp(sb(e),"g"),t.replace(e,r)}var lb={clean:function(e){if(typeof e!="string")throw new Error("Expected a string, received: "+e);return e=dt(e,"./","/"),e=dt(e,"..","."),e=dt(e," ","-"),e=dt(e,/^[~^:?*\\\-]/g,""),e=dt(e,/[~^:?*\\]/g,"-"),e=dt(e,/[~^:?*\\\-]$/g,""),e=dt(e,"@{","-"),e=dt(e,/\.$/g,""),e=dt(e,/\/$/g,""),e=dt(e,/\.lock$/g,""),e}};Ru.exports=lb});var Pu=$(rs=>{var Ou;(function(t){typeof DO_NOT_EXPORT_CRC>"u"?typeof rs=="object"?t(rs):typeof define=="function"&&define.amd?define(function(){var e={};return t(e),e}):t(Ou={}):t(Ou={})})(function(t){t.version="1.2.2";function e(){for(var b=0,x=new Array(256),w=0;w!=256;++w)b=w,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,x[w]=b;return typeof Int32Array<"u"?new Int32Array(x):x}var r=e();function n(b){var x=0,w=0,E=0,k=typeof Int32Array<"u"?new Int32Array(4096):new Array(4096);for(E=0;E!=256;++E)k[E]=b[E];for(E=0;E!=256;++E)for(w=b[E],x=256+E;x<4096;x+=256)w=k[x]=w>>>8^b[w&255];var I=[];for(E=1;E!=16;++E)I[E-1]=typeof Int32Array<"u"?k.subarray(E*256,E*256+256):k.slice(E*256,E*256+256);return I}var i=n(r),o=i[0],a=i[1],s=i[2],d=i[3],c=i[4],l=i[5],u=i[6],f=i[7],h=i[8],p=i[9],m=i[10],y=i[11],g=i[12],v=i[13],_=i[14];function T(b,x){for(var w=x^-1,E=0,k=b.length;E<k;)w=w>>>8^r[(w^b.charCodeAt(E++))&255];return~w}function C(b,x){for(var w=x^-1,E=b.length-15,k=0;k<E;)w=_[b[k++]^w&255]^v[b[k++]^w>>8&255]^g[b[k++]^w>>16&255]^y[b[k++]^w>>>24]^m[b[k++]]^p[b[k++]]^h[b[k++]]^f[b[k++]]^u[b[k++]]^l[b[k++]]^c[b[k++]]^d[b[k++]]^s[b[k++]]^a[b[k++]]^o[b[k++]]^r[b[k++]];for(E+=15;k<E;)w=w>>>8^r[(w^b[k++])&255];return~w}function A(b,x){for(var w=x^-1,E=0,k=b.length,I=0,O=0;E<k;)I=b.charCodeAt(E++),I<128?w=w>>>8^r[(w^I)&255]:I<2048?(w=w>>>8^r[(w^(192|I>>6&31))&255],w=w>>>8^r[(w^(128|I&63))&255]):I>=55296&&I<57344?(I=(I&1023)+64,O=b.charCodeAt(E++)&1023,w=w>>>8^r[(w^(240|I>>8&7))&255],w=w>>>8^r[(w^(128|I>>2&63))&255],w=w>>>8^r[(w^(128|O>>6&15|(I&3)<<4))&255],w=w>>>8^r[(w^(128|O&63))&255]):(w=w>>>8^r[(w^(224|I>>12&15))&255],w=w>>>8^r[(w^(128|I>>6&63))&255],w=w>>>8^r[(w^(128|I&63))&255]);return~w}t.table=r,t.bstr=T,t.buf=C,t.str=A})});var xt=$(Ce=>{"use strict";var cb=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";function db(t,e){return Object.prototype.hasOwnProperty.call(t,e)}Ce.assign=function(t){for(var e=Array.prototype.slice.call(arguments,1);e.length;){var r=e.shift();if(r){if(typeof r!="object")throw new TypeError(r+"must be non-object");for(var n in r)db(r,n)&&(t[n]=r[n])}}return t};Ce.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var ub={arraySet:function(t,e,r,n,i){if(e.subarray&&t.subarray){t.set(e.subarray(r,r+n),i);return}for(var o=0;o<n;o++)t[i+o]=e[r+o]},flattenChunks:function(t){var e,r,n,i,o,a;for(n=0,e=0,r=t.length;e<r;e++)n+=t[e].length;for(a=new Uint8Array(n),i=0,e=0,r=t.length;e<r;e++)o=t[e],a.set(o,i),i+=o.length;return a}},fb={arraySet:function(t,e,r,n,i){for(var o=0;o<n;o++)t[i+o]=e[r+o]},flattenChunks:function(t){return[].concat.apply([],t)}};Ce.setTyped=function(t){t?(Ce.Buf8=Uint8Array,Ce.Buf16=Uint16Array,Ce.Buf32=Int32Array,Ce.assign(Ce,ub)):(Ce.Buf8=Array,Ce.Buf16=Array,Ce.Buf32=Array,Ce.assign(Ce,fb))};Ce.setTyped(cb)});var rf=$(Hr=>{"use strict";var hb=xt(),pb=4,Nu=0,$u=1,mb=2;function Dr(t){for(var e=t.length;--e>=0;)t[e]=0}var gb=0,Uu=1,wb=2,yb=3,bb=258,cs=29,En=256,bn=En+1+cs,Lr=30,ds=19,Gu=2*bn+1,nr=15,ns=16,vb=7,us=256,zu=16,ju=17,Wu=18,ss=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],Gi=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],xb=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],qu=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],_b=512,_t=new Array((bn+2)*2);Dr(_t);var yn=new Array(Lr*2);Dr(yn);var vn=new Array(_b);Dr(vn);var xn=new Array(bb-yb+1);Dr(xn);var fs=new Array(cs);Dr(fs);var zi=new Array(Lr);Dr(zi);function is(t,e,r,n,i){this.static_tree=t,this.extra_bits=e,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=t&&t.length}var Zu,Vu,Ku;function os(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function Xu(t){return t<256?vn[t]:vn[256+(t>>>7)]}function _n(t,e){t.pending_buf[t.pending++]=e&255,t.pending_buf[t.pending++]=e>>>8&255}function Re(t,e,r){t.bi_valid>ns-r?(t.bi_buf|=e<<t.bi_valid&65535,_n(t,t.bi_buf),t.bi_buf=e>>ns-t.bi_valid,t.bi_valid+=r-ns):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=r)}function ut(t,e,r){Re(t,r[e*2],r[e*2+1])}function Yu(t,e){var r=0;do r|=t&1,t>>>=1,r<<=1;while(--e>0);return r>>>1}function Eb(t){t.bi_valid===16?(_n(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=t.bi_buf&255,t.bi_buf>>=8,t.bi_valid-=8)}function kb(t,e){var r=e.dyn_tree,n=e.max_code,i=e.stat_desc.static_tree,o=e.stat_desc.has_stree,a=e.stat_desc.extra_bits,s=e.stat_desc.extra_base,d=e.stat_desc.max_length,c,l,u,f,h,p,m=0;for(f=0;f<=nr;f++)t.bl_count[f]=0;for(r[t.heap[t.heap_max]*2+1]=0,c=t.heap_max+1;c<Gu;c++)l=t.heap[c],f=r[r[l*2+1]*2+1]+1,f>d&&(f=d,m++),r[l*2+1]=f,!(l>n)&&(t.bl_count[f]++,h=0,l>=s&&(h=a[l-s]),p=r[l*2],t.opt_len+=p*(f+h),o&&(t.static_len+=p*(i[l*2+1]+h)));if(m!==0){do{for(f=d-1;t.bl_count[f]===0;)f--;t.bl_count[f]--,t.bl_count[f+1]+=2,t.bl_count[d]--,m-=2}while(m>0);for(f=d;f!==0;f--)for(l=t.bl_count[f];l!==0;)u=t.heap[--c],!(u>n)&&(r[u*2+1]!==f&&(t.opt_len+=(f-r[u*2+1])*r[u*2],r[u*2+1]=f),l--)}}function Ju(t,e,r){var n=new Array(nr+1),i=0,o,a;for(o=1;o<=nr;o++)n[o]=i=i+r[o-1]<<1;for(a=0;a<=e;a++){var s=t[a*2+1];s!==0&&(t[a*2]=Yu(n[s]++,s))}}function Cb(){var t,e,r,n,i,o=new Array(nr+1);for(r=0,n=0;n<cs-1;n++)for(fs[n]=r,t=0;t<1<<ss[n];t++)xn[r++]=n;for(xn[r-1]=n,i=0,n=0;n<16;n++)for(zi[n]=i,t=0;t<1<<Gi[n];t++)vn[i++]=n;for(i>>=7;n<Lr;n++)for(zi[n]=i<<7,t=0;t<1<<Gi[n]-7;t++)vn[256+i++]=n;for(e=0;e<=nr;e++)o[e]=0;for(t=0;t<=143;)_t[t*2+1]=8,t++,o[8]++;for(;t<=255;)_t[t*2+1]=9,t++,o[9]++;for(;t<=279;)_t[t*2+1]=7,t++,o[7]++;for(;t<=287;)_t[t*2+1]=8,t++,o[8]++;for(Ju(_t,bn+1,o),t=0;t<Lr;t++)yn[t*2+1]=5,yn[t*2]=Yu(t,5);Zu=new is(_t,ss,En+1,bn,nr),Vu=new is(yn,Gi,0,Lr,nr),Ku=new is(new Array(0),xb,0,ds,vb)}function Qu(t){var e;for(e=0;e<bn;e++)t.dyn_ltree[e*2]=0;for(e=0;e<Lr;e++)t.dyn_dtree[e*2]=0;for(e=0;e<ds;e++)t.bl_tree[e*2]=0;t.dyn_ltree[us*2]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function ef(t){t.bi_valid>8?_n(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function Sb(t,e,r,n){ef(t),n&&(_n(t,r),_n(t,~r)),hb.arraySet(t.pending_buf,t.window,e,r,t.pending),t.pending+=r}function Mu(t,e,r,n){var i=e*2,o=r*2;return t[i]<t[o]||t[i]===t[o]&&n[e]<=n[r]}function as(t,e,r){for(var n=t.heap[r],i=r<<1;i<=t.heap_len&&(i<t.heap_len&&Mu(e,t.heap[i+1],t.heap[i],t.depth)&&i++,!Mu(e,n,t.heap[i],t.depth));)t.heap[r]=t.heap[i],r=i,i<<=1;t.heap[r]=n}function Fu(t,e,r){var n,i,o=0,a,s;if(t.last_lit!==0)do n=t.pending_buf[t.d_buf+o*2]<<8|t.pending_buf[t.d_buf+o*2+1],i=t.pending_buf[t.l_buf+o],o++,n===0?ut(t,i,e):(a=xn[i],ut(t,a+En+1,e),s=ss[a],s!==0&&(i-=fs[a],Re(t,i,s)),n--,a=Xu(n),ut(t,a,r),s=Gi[a],s!==0&&(n-=zi[a],Re(t,n,s)));while(o<t.last_lit);ut(t,us,e)}function ls(t,e){var r=e.dyn_tree,n=e.stat_desc.static_tree,i=e.stat_desc.has_stree,o=e.stat_desc.elems,a,s,d=-1,c;for(t.heap_len=0,t.heap_max=Gu,a=0;a<o;a++)r[a*2]!==0?(t.heap[++t.heap_len]=d=a,t.depth[a]=0):r[a*2+1]=0;for(;t.heap_len<2;)c=t.heap[++t.heap_len]=d<2?++d:0,r[c*2]=1,t.depth[c]=0,t.opt_len--,i&&(t.static_len-=n[c*2+1]);for(e.max_code=d,a=t.heap_len>>1;a>=1;a--)as(t,r,a);c=o;do a=t.heap[1],t.heap[1]=t.heap[t.heap_len--],as(t,r,1),s=t.heap[1],t.heap[--t.heap_max]=a,t.heap[--t.heap_max]=s,r[c*2]=r[a*2]+r[s*2],t.depth[c]=(t.depth[a]>=t.depth[s]?t.depth[a]:t.depth[s])+1,r[a*2+1]=r[s*2+1]=c,t.heap[1]=c++,as(t,r,1);while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],kb(t,e),Ju(r,d,t.bl_count)}function Lu(t,e,r){var n,i=-1,o,a=e[1],s=0,d=7,c=4;for(a===0&&(d=138,c=3),e[(r+1)*2+1]=65535,n=0;n<=r;n++)o=a,a=e[(n+1)*2+1],!(++s<d&&o===a)&&(s<c?t.bl_tree[o*2]+=s:o!==0?(o!==i&&t.bl_tree[o*2]++,t.bl_tree[zu*2]++):s<=10?t.bl_tree[ju*2]++:t.bl_tree[Wu*2]++,s=0,i=o,a===0?(d=138,c=3):o===a?(d=6,c=3):(d=7,c=4))}function Du(t,e,r){var n,i=-1,o,a=e[1],s=0,d=7,c=4;for(a===0&&(d=138,c=3),n=0;n<=r;n++)if(o=a,a=e[(n+1)*2+1],!(++s<d&&o===a)){if(s<c)do ut(t,o,t.bl_tree);while(--s!==0);else o!==0?(o!==i&&(ut(t,o,t.bl_tree),s--),ut(t,zu,t.bl_tree),Re(t,s-3,2)):s<=10?(ut(t,ju,t.bl_tree),Re(t,s-3,3)):(ut(t,Wu,t.bl_tree),Re(t,s-11,7));s=0,i=o,a===0?(d=138,c=3):o===a?(d=6,c=3):(d=7,c=4)}}function Tb(t){var e;for(Lu(t,t.dyn_ltree,t.l_desc.max_code),Lu(t,t.dyn_dtree,t.d_desc.max_code),ls(t,t.bl_desc),e=ds-1;e>=3&&t.bl_tree[qu[e]*2+1]===0;e--);return t.opt_len+=3*(e+1)+5+5+4,e}function Ab(t,e,r,n){var i;for(Re(t,e-257,5),Re(t,r-1,5),Re(t,n-4,4),i=0;i<n;i++)Re(t,t.bl_tree[qu[i]*2+1],3);Du(t,t.dyn_ltree,e-1),Du(t,t.dyn_dtree,r-1)}function Ib(t){var e=4093624447,r;for(r=0;r<=31;r++,e>>>=1)if(e&1&&t.dyn_ltree[r*2]!==0)return Nu;if(t.dyn_ltree[18]!==0||t.dyn_ltree[20]!==0||t.dyn_ltree[26]!==0)return $u;for(r=32;r<En;r++)if(t.dyn_ltree[r*2]!==0)return $u;return Nu}var Hu=!1;function Rb(t){Hu||(Cb(),Hu=!0),t.l_desc=new os(t.dyn_ltree,Zu),t.d_desc=new os(t.dyn_dtree,Vu),t.bl_desc=new os(t.bl_tree,Ku),t.bi_buf=0,t.bi_valid=0,Qu(t)}function tf(t,e,r,n){Re(t,(gb<<1)+(n?1:0),3),Sb(t,e,r,!0)}function Bb(t){Re(t,Uu<<1,3),ut(t,us,_t),Eb(t)}function Ob(t,e,r,n){var i,o,a=0;t.level>0?(t.strm.data_type===mb&&(t.strm.data_type=Ib(t)),ls(t,t.l_desc),ls(t,t.d_desc),a=Tb(t),i=t.opt_len+3+7>>>3,o=t.static_len+3+7>>>3,o<=i&&(i=o)):i=o=r+5,r+4<=i&&e!==-1?tf(t,e,r,n):t.strategy===pb||o===i?(Re(t,(Uu<<1)+(n?1:0),3),Fu(t,_t,yn)):(Re(t,(wb<<1)+(n?1:0),3),Ab(t,t.l_desc.max_code+1,t.d_desc.max_code+1,a+1),Fu(t,t.dyn_ltree,t.dyn_dtree)),Qu(t),n&&ef(t)}function Pb(t,e,r){return t.pending_buf[t.d_buf+t.last_lit*2]=e>>>8&255,t.pending_buf[t.d_buf+t.last_lit*2+1]=e&255,t.pending_buf[t.l_buf+t.last_lit]=r&255,t.last_lit++,e===0?t.dyn_ltree[r*2]++:(t.matches++,e--,t.dyn_ltree[(xn[r]+En+1)*2]++,t.dyn_dtree[Xu(e)*2]++),t.last_lit===t.lit_bufsize-1}Hr._tr_init=Rb;Hr._tr_stored_block=tf;Hr._tr_flush_block=Ob;Hr._tr_tally=Pb;Hr._tr_align=Bb});var hs=$((kk,nf)=>{"use strict";function Nb(t,e,r,n){for(var i=t&65535|0,o=t>>>16&65535|0,a=0;r!==0;){a=r>2e3?2e3:r,r-=a;do i=i+e[n++]|0,o=o+i|0;while(--a);i%=65521,o%=65521}return i|o<<16|0}nf.exports=Nb});var ps=$((Ck,of)=>{"use strict";function $b(){for(var t,e=[],r=0;r<256;r++){t=r;for(var n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;e[r]=t}return e}var Mb=$b();function Fb(t,e,r,n){var i=Mb,o=n+r;t^=-1;for(var a=n;a<o;a++)t=t>>>8^i[(t^e[a])&255];return t^-1}of.exports=Fb});var ji=$((Sk,af)=>{"use strict";af.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}});var mf=$(pt=>{"use strict";var Se=xt(),je=rf(),df=hs(),Pt=ps(),Lb=ji(),sr=0,Db=1,Hb=3,Lt=4,sf=5,ht=0,lf=1,We=-2,Ub=-3,ms=-5,Gb=-1,zb=1,Wi=2,jb=3,Wb=4,qb=0,Zb=2,Ki=8,Vb=9,Kb=15,Xb=8,Yb=29,Jb=256,ws=Jb+1+Yb,Qb=30,ev=19,tv=2*ws+1,rv=15,q=3,Mt=258,Xe=Mt+q+1,nv=32,Xi=42,ys=69,qi=73,Zi=91,Vi=103,ir=113,Cn=666,he=1,Sn=2,or=3,zr=4,iv=3;function Ft(t,e){return t.msg=Lb[e],e}function cf(t){return(t<<1)-(t>4?9:0)}function $t(t){for(var e=t.length;--e>=0;)t[e]=0}function Nt(t){var e=t.state,r=e.pending;r>t.avail_out&&(r=t.avail_out),r!==0&&(Se.arraySet(t.output,e.pending_buf,e.pending_out,r,t.next_out),t.next_out+=r,e.pending_out+=r,t.total_out+=r,t.avail_out-=r,e.pending-=r,e.pending===0&&(e.pending_out=0))}function xe(t,e){je._tr_flush_block(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,Nt(t.strm)}function V(t,e){t.pending_buf[t.pending++]=e}function kn(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=e&255}function ov(t,e,r,n){var i=t.avail_in;return i>n&&(i=n),i===0?0:(t.avail_in-=i,Se.arraySet(e,t.input,t.next_in,i,r),t.state.wrap===1?t.adler=df(t.adler,e,i,r):t.state.wrap===2&&(t.adler=Pt(t.adler,e,i,r)),t.next_in+=i,t.total_in+=i,i)}function uf(t,e){var r=t.max_chain_length,n=t.strstart,i,o,a=t.prev_length,s=t.nice_match,d=t.strstart>t.w_size-Xe?t.strstart-(t.w_size-Xe):0,c=t.window,l=t.w_mask,u=t.prev,f=t.strstart+Mt,h=c[n+a-1],p=c[n+a];t.prev_length>=t.good_match&&(r>>=2),s>t.lookahead&&(s=t.lookahead);do if(i=e,!(c[i+a]!==p||c[i+a-1]!==h||c[i]!==c[n]||c[++i]!==c[n+1])){n+=2,i++;do;while(c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&n<f);if(o=Mt-(f-n),n=f-Mt,o>a){if(t.match_start=e,a=o,o>=s)break;h=c[n+a-1],p=c[n+a]}}while((e=u[e&l])>d&&--r!==0);return a<=t.lookahead?a:t.lookahead}function ar(t){var e=t.w_size,r,n,i,o,a;do{if(o=t.window_size-t.lookahead-t.strstart,t.strstart>=e+(e-Xe)){Se.arraySet(t.window,t.window,e,e,0),t.match_start-=e,t.strstart-=e,t.block_start-=e,n=t.hash_size,r=n;do i=t.head[--r],t.head[r]=i>=e?i-e:0;while(--n);n=e,r=n;do i=t.prev[--r],t.prev[r]=i>=e?i-e:0;while(--n);o+=e}if(t.strm.avail_in===0)break;if(n=ov(t.strm,t.window,t.strstart+t.lookahead,o),t.lookahead+=n,t.lookahead+t.insert>=q)for(a=t.strstart-t.insert,t.ins_h=t.window[a],t.ins_h=(t.ins_h<<t.hash_shift^t.window[a+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[a+q-1])&t.hash_mask,t.prev[a&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=a,a++,t.insert--,!(t.lookahead+t.insert<q)););}while(t.lookahead<Xe&&t.strm.avail_in!==0)}function av(t,e){var r=65535;for(r>t.pending_buf_size-5&&(r=t.pending_buf_size-5);;){if(t.lookahead<=1){if(ar(t),t.lookahead===0&&e===sr)return he;if(t.lookahead===0)break}t.strstart+=t.lookahead,t.lookahead=0;var n=t.block_start+r;if((t.strstart===0||t.strstart>=n)&&(t.lookahead=t.strstart-n,t.strstart=n,xe(t,!1),t.strm.avail_out===0)||t.strstart-t.block_start>=t.w_size-Xe&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=0,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:zr):(t.strstart>t.block_start&&(xe(t,!1),t.strm.avail_out===0),he)}function gs(t,e){for(var r,n;;){if(t.lookahead<Xe){if(ar(t),t.lookahead<Xe&&e===sr)return he;if(t.lookahead===0)break}if(r=0,t.lookahead>=q&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+q-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),r!==0&&t.strstart-r<=t.w_size-Xe&&(t.match_length=uf(t,r)),t.match_length>=q)if(n=je._tr_tally(t,t.strstart-t.match_start,t.match_length-q),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=q){t.match_length--;do t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+q-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart;while(--t.match_length!==0);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else n=je._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(n&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=t.strstart<q-1?t.strstart:q-1,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:zr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:Sn}function Ur(t,e){for(var r,n,i;;){if(t.lookahead<Xe){if(ar(t),t.lookahead<Xe&&e===sr)return he;if(t.lookahead===0)break}if(r=0,t.lookahead>=q&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+q-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=q-1,r!==0&&t.prev_length<t.max_lazy_match&&t.strstart-r<=t.w_size-Xe&&(t.match_length=uf(t,r),t.match_length<=5&&(t.strategy===zb||t.match_length===q&&t.strstart-t.match_start>4096)&&(t.match_length=q-1)),t.prev_length>=q&&t.match_length<=t.prev_length){i=t.strstart+t.lookahead-q,n=je._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-q),t.lookahead-=t.prev_length-1,t.prev_length-=2;do++t.strstart<=i&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+q-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart);while(--t.prev_length!==0);if(t.match_available=0,t.match_length=q-1,t.strstart++,n&&(xe(t,!1),t.strm.avail_out===0))return he}else if(t.match_available){if(n=je._tr_tally(t,0,t.window[t.strstart-1]),n&&xe(t,!1),t.strstart++,t.lookahead--,t.strm.avail_out===0)return he}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(n=je._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<q-1?t.strstart:q-1,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:zr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:Sn}function sv(t,e){for(var r,n,i,o,a=t.window;;){if(t.lookahead<=Mt){if(ar(t),t.lookahead<=Mt&&e===sr)return he;if(t.lookahead===0)break}if(t.match_length=0,t.lookahead>=q&&t.strstart>0&&(i=t.strstart-1,n=a[i],n===a[++i]&&n===a[++i]&&n===a[++i])){o=t.strstart+Mt;do;while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<o);t.match_length=Mt-(o-i),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=q?(r=je._tr_tally(t,1,t.match_length-q),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(r=je._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),r&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=0,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:zr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:Sn}function lv(t,e){for(var r;;){if(t.lookahead===0&&(ar(t),t.lookahead===0)){if(e===sr)return he;break}if(t.match_length=0,r=je._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,r&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=0,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:zr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:Sn}function ft(t,e,r,n,i){this.good_length=t,this.max_lazy=e,this.nice_length=r,this.max_chain=n,this.func=i}var Gr;Gr=[new ft(0,0,0,0,av),new ft(4,4,8,4,gs),new ft(4,5,16,8,gs),new ft(4,6,32,32,gs),new ft(4,4,16,16,Ur),new ft(8,16,32,32,Ur),new ft(8,16,128,128,Ur),new ft(8,32,128,256,Ur),new ft(32,128,258,1024,Ur),new ft(32,258,258,4096,Ur)];function cv(t){t.window_size=2*t.w_size,$t(t.head),t.max_lazy_match=Gr[t.level].max_lazy,t.good_match=Gr[t.level].good_length,t.nice_match=Gr[t.level].nice_length,t.max_chain_length=Gr[t.level].max_chain,t.strstart=0,t.block_start=0,t.lookahead=0,t.insert=0,t.match_length=t.prev_length=q-1,t.match_available=0,t.ins_h=0}function dv(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=Ki,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new Se.Buf16(tv*2),this.dyn_dtree=new Se.Buf16((2*Qb+1)*2),this.bl_tree=new Se.Buf16((2*ev+1)*2),$t(this.dyn_ltree),$t(this.dyn_dtree),$t(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new Se.Buf16(rv+1),this.heap=new Se.Buf16(2*ws+1),$t(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new Se.Buf16(2*ws+1),$t(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function ff(t){var e;return!t||!t.state?Ft(t,We):(t.total_in=t.total_out=0,t.data_type=Zb,e=t.state,e.pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?Xi:ir,t.adler=e.wrap===2?0:1,e.last_flush=sr,je._tr_init(e),ht)}function hf(t){var e=ff(t);return e===ht&&cv(t.state),e}function uv(t,e){return!t||!t.state||t.state.wrap!==2?We:(t.state.gzhead=e,ht)}function pf(t,e,r,n,i,o){if(!t)return We;var a=1;if(e===Gb&&(e=6),n<0?(a=0,n=-n):n>15&&(a=2,n-=16),i<1||i>Vb||r!==Ki||n<8||n>15||e<0||e>9||o<0||o>Wb)return Ft(t,We);n===8&&(n=9);var s=new dv;return t.state=s,s.strm=t,s.wrap=a,s.gzhead=null,s.w_bits=n,s.w_size=1<<s.w_bits,s.w_mask=s.w_size-1,s.hash_bits=i+7,s.hash_size=1<<s.hash_bits,s.hash_mask=s.hash_size-1,s.hash_shift=~~((s.hash_bits+q-1)/q),s.window=new Se.Buf8(s.w_size*2),s.head=new Se.Buf16(s.hash_size),s.prev=new Se.Buf16(s.w_size),s.lit_bufsize=1<<i+6,s.pending_buf_size=s.lit_bufsize*4,s.pending_buf=new Se.Buf8(s.pending_buf_size),s.d_buf=1*s.lit_bufsize,s.l_buf=3*s.lit_bufsize,s.level=e,s.strategy=o,s.method=r,hf(t)}function fv(t,e){return pf(t,e,Ki,Kb,Xb,qb)}function hv(t,e){var r,n,i,o;if(!t||!t.state||e>sf||e<0)return t?Ft(t,We):We;if(n=t.state,!t.output||!t.input&&t.avail_in!==0||n.status===Cn&&e!==Lt)return Ft(t,t.avail_out===0?ms:We);if(n.strm=t,r=n.last_flush,n.last_flush=e,n.status===Xi)if(n.wrap===2)t.adler=0,V(n,31),V(n,139),V(n,8),n.gzhead?(V(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),V(n,n.gzhead.time&255),V(n,n.gzhead.time>>8&255),V(n,n.gzhead.time>>16&255),V(n,n.gzhead.time>>24&255),V(n,n.level===9?2:n.strategy>=Wi||n.level<2?4:0),V(n,n.gzhead.os&255),n.gzhead.extra&&n.gzhead.extra.length&&(V(n,n.gzhead.extra.length&255),V(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(t.adler=Pt(t.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=ys):(V(n,0),V(n,0),V(n,0),V(n,0),V(n,0),V(n,n.level===9?2:n.strategy>=Wi||n.level<2?4:0),V(n,iv),n.status=ir);else{var a=Ki+(n.w_bits-8<<4)<<8,s=-1;n.strategy>=Wi||n.level<2?s=0:n.level<6?s=1:n.level===6?s=2:s=3,a|=s<<6,n.strstart!==0&&(a|=nv),a+=31-a%31,n.status=ir,kn(n,a),n.strstart!==0&&(kn(n,t.adler>>>16),kn(n,t.adler&65535)),t.adler=1}if(n.status===ys)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(n.gzhead.extra.length&65535)&&!(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),Nt(t),i=n.pending,n.pending===n.pending_buf_size));)V(n,n.gzhead.extra[n.gzindex]&255),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=qi)}else n.status=qi;if(n.status===qi)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),Nt(t),i=n.pending,n.pending===n.pending_buf_size)){o=1;break}n.gzindex<n.gzhead.name.length?o=n.gzhead.name.charCodeAt(n.gzindex++)&255:o=0,V(n,o)}while(o!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),o===0&&(n.gzindex=0,n.status=Zi)}else n.status=Zi;if(n.status===Zi)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),Nt(t),i=n.pending,n.pending===n.pending_buf_size)){o=1;break}n.gzindex<n.gzhead.comment.length?o=n.gzhead.comment.charCodeAt(n.gzindex++)&255:o=0,V(n,o)}while(o!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),o===0&&(n.status=Vi)}else n.status=Vi;if(n.status===Vi&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&Nt(t),n.pending+2<=n.pending_buf_size&&(V(n,t.adler&255),V(n,t.adler>>8&255),t.adler=0,n.status=ir)):n.status=ir),n.pending!==0){if(Nt(t),t.avail_out===0)return n.last_flush=-1,ht}else if(t.avail_in===0&&cf(e)<=cf(r)&&e!==Lt)return Ft(t,ms);if(n.status===Cn&&t.avail_in!==0)return Ft(t,ms);if(t.avail_in!==0||n.lookahead!==0||e!==sr&&n.status!==Cn){var d=n.strategy===Wi?lv(n,e):n.strategy===jb?sv(n,e):Gr[n.level].func(n,e);if((d===or||d===zr)&&(n.status=Cn),d===he||d===or)return t.avail_out===0&&(n.last_flush=-1),ht;if(d===Sn&&(e===Db?je._tr_align(n):e!==sf&&(je._tr_stored_block(n,0,0,!1),e===Hb&&($t(n.head),n.lookahead===0&&(n.strstart=0,n.block_start=0,n.insert=0))),Nt(t),t.avail_out===0))return n.last_flush=-1,ht}return e!==Lt?ht:n.wrap<=0?lf:(n.wrap===2?(V(n,t.adler&255),V(n,t.adler>>8&255),V(n,t.adler>>16&255),V(n,t.adler>>24&255),V(n,t.total_in&255),V(n,t.total_in>>8&255),V(n,t.total_in>>16&255),V(n,t.total_in>>24&255)):(kn(n,t.adler>>>16),kn(n,t.adler&65535)),Nt(t),n.wrap>0&&(n.wrap=-n.wrap),n.pending!==0?ht:lf)}function pv(t){var e;return!t||!t.state?We:(e=t.state.status,e!==Xi&&e!==ys&&e!==qi&&e!==Zi&&e!==Vi&&e!==ir&&e!==Cn?Ft(t,We):(t.state=null,e===ir?Ft(t,Ub):ht))}function mv(t,e){var r=e.length,n,i,o,a,s,d,c,l;if(!t||!t.state||(n=t.state,a=n.wrap,a===2||a===1&&n.status!==Xi||n.lookahead))return We;for(a===1&&(t.adler=df(t.adler,e,r,0)),n.wrap=0,r>=n.w_size&&(a===0&&($t(n.head),n.strstart=0,n.block_start=0,n.insert=0),l=new Se.Buf8(n.w_size),Se.arraySet(l,e,r-n.w_size,n.w_size,0),e=l,r=n.w_size),s=t.avail_in,d=t.next_in,c=t.input,t.avail_in=r,t.next_in=0,t.input=e,ar(n);n.lookahead>=q;){i=n.strstart,o=n.lookahead-(q-1);do n.ins_h=(n.ins_h<<n.hash_shift^n.window[i+q-1])&n.hash_mask,n.prev[i&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=i,i++;while(--o);n.strstart=i,n.lookahead=q-1,ar(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=q-1,n.match_available=0,t.next_in=d,t.input=c,t.avail_in=s,n.wrap=a,ht}pt.deflateInit=fv;pt.deflateInit2=pf;pt.deflateReset=hf;pt.deflateResetKeep=ff;pt.deflateSetHeader=uv;pt.deflate=hv;pt.deflateEnd=pv;pt.deflateSetDictionary=mv;pt.deflateInfo="pako deflate (from Nodeca project)"});var bs=$(jr=>{"use strict";var Yi=xt(),gf=!0,wf=!0;try{String.fromCharCode.apply(null,[0])}catch{gf=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{wf=!1}var Tn=new Yi.Buf8(256);for(Et=0;Et<256;Et++)Tn[Et]=Et>=252?6:Et>=248?5:Et>=240?4:Et>=224?3:Et>=192?2:1;var Et;Tn[254]=Tn[254]=1;jr.string2buf=function(t){var e,r,n,i,o,a=t.length,s=0;for(i=0;i<a;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<a&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),s+=r<128?1:r<2048?2:r<65536?3:4;for(e=new Yi.Buf8(s),o=0,i=0;o<s;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<a&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),r<128?e[o++]=r:r<2048?(e[o++]=192|r>>>6,e[o++]=128|r&63):r<65536?(e[o++]=224|r>>>12,e[o++]=128|r>>>6&63,e[o++]=128|r&63):(e[o++]=240|r>>>18,e[o++]=128|r>>>12&63,e[o++]=128|r>>>6&63,e[o++]=128|r&63);return e};function yf(t,e){if(e<65534&&(t.subarray&&wf||!t.subarray&&gf))return String.fromCharCode.apply(null,Yi.shrinkBuf(t,e));for(var r="",n=0;n<e;n++)r+=String.fromCharCode(t[n]);return r}jr.buf2binstring=function(t){return yf(t,t.length)};jr.binstring2buf=function(t){for(var e=new Yi.Buf8(t.length),r=0,n=e.length;r<n;r++)e[r]=t.charCodeAt(r);return e};jr.buf2string=function(t,e){var r,n,i,o,a=e||t.length,s=new Array(a*2);for(n=0,r=0;r<a;){if(i=t[r++],i<128){s[n++]=i;continue}if(o=Tn[i],o>4){s[n++]=65533,r+=o-1;continue}for(i&=o===2?31:o===3?15:7;o>1&&r<a;)i=i<<6|t[r++]&63,o--;if(o>1){s[n++]=65533;continue}i<65536?s[n++]=i:(i-=65536,s[n++]=55296|i>>10&1023,s[n++]=56320|i&1023)}return yf(s,n)};jr.utf8border=function(t,e){var r;for(e=e||t.length,e>t.length&&(e=t.length),r=e-1;r>=0&&(t[r]&192)===128;)r--;return r<0||r===0?e:r+Tn[t[r]]>e?r:e}});var vs=$((Ik,bf)=>{"use strict";function gv(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}bf.exports=gv});var Ef=$(Rn=>{"use strict";var An=mf(),In=xt(),_s=bs(),Es=ji(),wv=vs(),_f=Object.prototype.toString,yv=0,xs=4,Wr=0,vf=1,xf=2,bv=-1,vv=0,xv=8;function lr(t){if(!(this instanceof lr))return new lr(t);this.options=In.assign({level:bv,method:xv,chunkSize:16384,windowBits:15,memLevel:8,strategy:vv,to:""},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new wv,this.strm.avail_out=0;var r=An.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(r!==Wr)throw new Error(Es[r]);if(e.header&&An.deflateSetHeader(this.strm,e.header),e.dictionary){var n;if(typeof e.dictionary=="string"?n=_s.string2buf(e.dictionary):_f.call(e.dictionary)==="[object ArrayBuffer]"?n=new Uint8Array(e.dictionary):n=e.dictionary,r=An.deflateSetDictionary(this.strm,n),r!==Wr)throw new Error(Es[r]);this._dict_set=!0}}lr.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i,o;if(this.ended)return!1;o=e===~~e?e:e===!0?xs:yv,typeof t=="string"?r.input=_s.string2buf(t):_f.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new In.Buf8(n),r.next_out=0,r.avail_out=n),i=An.deflate(r,o),i!==vf&&i!==Wr)return this.onEnd(i),this.ended=!0,!1;(r.avail_out===0||r.avail_in===0&&(o===xs||o===xf))&&(this.options.to==="string"?this.onData(_s.buf2binstring(In.shrinkBuf(r.output,r.next_out))):this.onData(In.shrinkBuf(r.output,r.next_out)))}while((r.avail_in>0||r.avail_out===0)&&i!==vf);return o===xs?(i=An.deflateEnd(this.strm),this.onEnd(i),this.ended=!0,i===Wr):(o===xf&&(this.onEnd(Wr),r.avail_out=0),!0)};lr.prototype.onData=function(t){this.chunks.push(t)};lr.prototype.onEnd=function(t){t===Wr&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=In.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function ks(t,e){var r=new lr(e);if(r.push(t,!0),r.err)throw r.msg||Es[r.err];return r.result}function _v(t,e){return e=e||{},e.raw=!0,ks(t,e)}function Ev(t,e){return e=e||{},e.gzip=!0,ks(t,e)}Rn.Deflate=lr;Rn.deflate=ks;Rn.deflateRaw=_v;Rn.gzip=Ev});var Cf=$((Bk,kf)=>{"use strict";var Ji=30,kv=12;kf.exports=function(e,r){var n,i,o,a,s,d,c,l,u,f,h,p,m,y,g,v,_,T,C,A,b,x,w,E,k;n=e.state,i=e.next_in,E=e.input,o=i+(e.avail_in-5),a=e.next_out,k=e.output,s=a-(r-e.avail_out),d=a+(e.avail_out-257),c=n.dmax,l=n.wsize,u=n.whave,f=n.wnext,h=n.window,p=n.hold,m=n.bits,y=n.lencode,g=n.distcode,v=(1<<n.lenbits)-1,_=(1<<n.distbits)-1;e:do{m<15&&(p+=E[i++]<<m,m+=8,p+=E[i++]<<m,m+=8),T=y[p&v];t:for(;;){if(C=T>>>24,p>>>=C,m-=C,C=T>>>16&255,C===0)k[a++]=T&65535;else if(C&16){A=T&65535,C&=15,C&&(m<C&&(p+=E[i++]<<m,m+=8),A+=p&(1<<C)-1,p>>>=C,m-=C),m<15&&(p+=E[i++]<<m,m+=8,p+=E[i++]<<m,m+=8),T=g[p&_];r:for(;;){if(C=T>>>24,p>>>=C,m-=C,C=T>>>16&255,C&16){if(b=T&65535,C&=15,m<C&&(p+=E[i++]<<m,m+=8,m<C&&(p+=E[i++]<<m,m+=8)),b+=p&(1<<C)-1,b>c){e.msg="invalid distance too far back",n.mode=Ji;break e}if(p>>>=C,m-=C,C=a-s,b>C){if(C=b-C,C>u&&n.sane){e.msg="invalid distance too far back",n.mode=Ji;break e}if(x=0,w=h,f===0){if(x+=l-C,C<A){A-=C;do k[a++]=h[x++];while(--C);x=a-b,w=k}}else if(f<C){if(x+=l+f-C,C-=f,C<A){A-=C;do k[a++]=h[x++];while(--C);if(x=0,f<A){C=f,A-=C;do k[a++]=h[x++];while(--C);x=a-b,w=k}}}else if(x+=f-C,C<A){A-=C;do k[a++]=h[x++];while(--C);x=a-b,w=k}for(;A>2;)k[a++]=w[x++],k[a++]=w[x++],k[a++]=w[x++],A-=3;A&&(k[a++]=w[x++],A>1&&(k[a++]=w[x++]))}else{x=a-b;do k[a++]=k[x++],k[a++]=k[x++],k[a++]=k[x++],A-=3;while(A>2);A&&(k[a++]=k[x++],A>1&&(k[a++]=k[x++]))}}else if((C&64)===0){T=g[(T&65535)+(p&(1<<C)-1)];continue r}else{e.msg="invalid distance code",n.mode=Ji;break e}break}}else if((C&64)===0){T=y[(T&65535)+(p&(1<<C)-1)];continue t}else if(C&32){n.mode=kv;break e}else{e.msg="invalid literal/length code",n.mode=Ji;break e}break}}while(i<o&&a<d);A=m>>3,i-=A,m-=A<<3,p&=(1<<m)-1,e.next_in=i,e.next_out=a,e.avail_in=i<o?5+(o-i):5-(i-o),e.avail_out=a<d?257+(d-a):257-(a-d),n.hold=p,n.bits=m}});var Of=$((Ok,Bf)=>{"use strict";var Sf=xt(),qr=15,Tf=852,Af=592,If=0,Cs=1,Rf=2,Cv=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],Sv=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],Tv=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],Av=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];Bf.exports=function(e,r,n,i,o,a,s,d){var c=d.bits,l=0,u=0,f=0,h=0,p=0,m=0,y=0,g=0,v=0,_=0,T,C,A,b,x,w=null,E=0,k,I=new Sf.Buf16(qr+1),O=new Sf.Buf16(qr+1),L=null,z=0,N,P,F;for(l=0;l<=qr;l++)I[l]=0;for(u=0;u<i;u++)I[r[n+u]]++;for(p=c,h=qr;h>=1&&I[h]===0;h--);if(p>h&&(p=h),h===0)return o[a++]=1<<24|64<<16|0,o[a++]=1<<24|64<<16|0,d.bits=1,0;for(f=1;f<h&&I[f]===0;f++);for(p<f&&(p=f),g=1,l=1;l<=qr;l++)if(g<<=1,g-=I[l],g<0)return-1;if(g>0&&(e===If||h!==1))return-1;for(O[1]=0,l=1;l<qr;l++)O[l+1]=O[l]+I[l];for(u=0;u<i;u++)r[n+u]!==0&&(s[O[r[n+u]]++]=u);if(e===If?(w=L=s,k=19):e===Cs?(w=Cv,E-=257,L=Sv,z-=257,k=256):(w=Tv,L=Av,k=-1),_=0,u=0,l=f,x=a,m=p,y=0,A=-1,v=1<<p,b=v-1,e===Cs&&v>Tf||e===Rf&&v>Af)return 1;for(;;){N=l-y,s[u]<k?(P=0,F=s[u]):s[u]>k?(P=L[z+s[u]],F=w[E+s[u]]):(P=96,F=0),T=1<<l-y,C=1<<m,f=C;do C-=T,o[x+(_>>y)+C]=N<<24|P<<16|F|0;while(C!==0);for(T=1<<l-1;_&T;)T>>=1;if(T!==0?(_&=T-1,_+=T):_=0,u++,--I[l]===0){if(l===h)break;l=r[n+s[u]]}if(l>p&&(_&b)!==A){for(y===0&&(y=p),x+=f,m=l-y,g=1<<m;m+y<h&&(g-=I[m+y],!(g<=0));)m++,g<<=1;if(v+=1<<m,e===Cs&&v>Tf||e===Rf&&v>Af)return 1;A=_&b,o[A]=p<<24|m<<16|x-a|0}}return _!==0&&(o[x+_]=l-y<<24|64<<16|0),d.bits=p,0}});var hh=$(Ye=>{"use strict";var Le=xt(),Bs=hs(),mt=ps(),Iv=Cf(),Bn=Of(),Rv=0,ih=1,oh=2,Pf=4,Bv=5,Qi=6,cr=0,Ov=1,Pv=2,qe=-2,ah=-3,Os=-4,Nv=-5,Nf=8,sh=1,$f=2,Mf=3,Ff=4,Lf=5,Df=6,Hf=7,Uf=8,Gf=9,zf=10,ro=11,kt=12,Ss=13,jf=14,Ts=15,Wf=16,qf=17,Zf=18,Vf=19,eo=20,to=21,Kf=22,Xf=23,Yf=24,Jf=25,Qf=26,As=27,eh=28,th=29,oe=30,Ps=31,$v=32,Mv=852,Fv=592,Lv=15,Dv=Lv;function rh(t){return(t>>>24&255)+(t>>>8&65280)+((t&65280)<<8)+((t&255)<<24)}function Hv(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Le.Buf16(320),this.work=new Le.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function lh(t){var e;return!t||!t.state?qe:(e=t.state,t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=e.wrap&1),e.mode=sh,e.last=0,e.havedict=0,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new Le.Buf32(Mv),e.distcode=e.distdyn=new Le.Buf32(Fv),e.sane=1,e.back=-1,cr)}function ch(t){var e;return!t||!t.state?qe:(e=t.state,e.wsize=0,e.whave=0,e.wnext=0,lh(t))}function dh(t,e){var r,n;return!t||!t.state||(n=t.state,e<0?(r=0,e=-e):(r=(e>>4)+1,e<48&&(e&=15)),e&&(e<8||e>15))?qe:(n.window!==null&&n.wbits!==e&&(n.window=null),n.wrap=r,n.wbits=e,ch(t))}function uh(t,e){var r,n;return t?(n=new Hv,t.state=n,n.window=null,r=dh(t,e),r!==cr&&(t.state=null),r):qe}function Uv(t){return uh(t,Dv)}var nh=!0,Is,Rs;function Gv(t){if(nh){var e;for(Is=new Le.Buf32(512),Rs=new Le.Buf32(32),e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(Bn(ih,t.lens,0,288,Is,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;Bn(oh,t.lens,0,32,Rs,0,t.work,{bits:5}),nh=!1}t.lencode=Is,t.lenbits=9,t.distcode=Rs,t.distbits=5}function fh(t,e,r,n){var i,o=t.state;return o.window===null&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new Le.Buf8(o.wsize)),n>=o.wsize?(Le.arraySet(o.window,e,r-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):(i=o.wsize-o.wnext,i>n&&(i=n),Le.arraySet(o.window,e,r-n,i,o.wnext),n-=i,n?(Le.arraySet(o.window,e,r-n,n,0),o.wnext=n,o.whave=o.wsize):(o.wnext+=i,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=i))),0}function zv(t,e){var r,n,i,o,a,s,d,c,l,u,f,h,p,m,y=0,g,v,_,T,C,A,b,x,w=new Le.Buf8(4),E,k,I=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!t||!t.state||!t.output||!t.input&&t.avail_in!==0)return qe;r=t.state,r.mode===kt&&(r.mode=Ss),a=t.next_out,i=t.output,d=t.avail_out,o=t.next_in,n=t.input,s=t.avail_in,c=r.hold,l=r.bits,u=s,f=d,x=cr;e:for(;;)switch(r.mode){case sh:if(r.wrap===0){r.mode=Ss;break}for(;l<16;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if(r.wrap&2&&c===35615){r.check=0,w[0]=c&255,w[1]=c>>>8&255,r.check=mt(r.check,w,2,0),c=0,l=0,r.mode=$f;break}if(r.flags=0,r.head&&(r.head.done=!1),!(r.wrap&1)||(((c&255)<<8)+(c>>8))%31){t.msg="incorrect header check",r.mode=oe;break}if((c&15)!==Nf){t.msg="unknown compression method",r.mode=oe;break}if(c>>>=4,l-=4,b=(c&15)+8,r.wbits===0)r.wbits=b;else if(b>r.wbits){t.msg="invalid window size",r.mode=oe;break}r.dmax=1<<b,t.adler=r.check=1,r.mode=c&512?zf:kt,c=0,l=0;break;case $f:for(;l<16;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if(r.flags=c,(r.flags&255)!==Nf){t.msg="unknown compression method",r.mode=oe;break}if(r.flags&57344){t.msg="unknown header flags set",r.mode=oe;break}r.head&&(r.head.text=c>>8&1),r.flags&512&&(w[0]=c&255,w[1]=c>>>8&255,r.check=mt(r.check,w,2,0)),c=0,l=0,r.mode=Mf;case Mf:for(;l<32;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}r.head&&(r.head.time=c),r.flags&512&&(w[0]=c&255,w[1]=c>>>8&255,w[2]=c>>>16&255,w[3]=c>>>24&255,r.check=mt(r.check,w,4,0)),c=0,l=0,r.mode=Ff;case Ff:for(;l<16;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}r.head&&(r.head.xflags=c&255,r.head.os=c>>8),r.flags&512&&(w[0]=c&255,w[1]=c>>>8&255,r.check=mt(r.check,w,2,0)),c=0,l=0,r.mode=Lf;case Lf:if(r.flags&1024){for(;l<16;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}r.length=c,r.head&&(r.head.extra_len=c),r.flags&512&&(w[0]=c&255,w[1]=c>>>8&255,r.check=mt(r.check,w,2,0)),c=0,l=0}else r.head&&(r.head.extra=null);r.mode=Df;case Df:if(r.flags&1024&&(h=r.length,h>s&&(h=s),h&&(r.head&&(b=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),Le.arraySet(r.head.extra,n,o,h,b)),r.flags&512&&(r.check=mt(r.check,n,h,o)),s-=h,o+=h,r.length-=h),r.length))break e;r.length=0,r.mode=Hf;case Hf:if(r.flags&2048){if(s===0)break e;h=0;do b=n[o+h++],r.head&&b&&r.length<65536&&(r.head.name+=String.fromCharCode(b));while(b&&h<s);if(r.flags&512&&(r.check=mt(r.check,n,h,o)),s-=h,o+=h,b)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=Uf;case Uf:if(r.flags&4096){if(s===0)break e;h=0;do b=n[o+h++],r.head&&b&&r.length<65536&&(r.head.comment+=String.fromCharCode(b));while(b&&h<s);if(r.flags&512&&(r.check=mt(r.check,n,h,o)),s-=h,o+=h,b)break e}else r.head&&(r.head.comment=null);r.mode=Gf;case Gf:if(r.flags&512){for(;l<16;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if(c!==(r.check&65535)){t.msg="header crc mismatch",r.mode=oe;break}c=0,l=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),t.adler=r.check=0,r.mode=kt;break;case zf:for(;l<32;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}t.adler=r.check=rh(c),c=0,l=0,r.mode=ro;case ro:if(r.havedict===0)return t.next_out=a,t.avail_out=d,t.next_in=o,t.avail_in=s,r.hold=c,r.bits=l,Pv;t.adler=r.check=1,r.mode=kt;case kt:if(e===Bv||e===Qi)break e;case Ss:if(r.last){c>>>=l&7,l-=l&7,r.mode=As;break}for(;l<3;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}switch(r.last=c&1,c>>>=1,l-=1,c&3){case 0:r.mode=jf;break;case 1:if(Gv(r),r.mode=eo,e===Qi){c>>>=2,l-=2;break e}break;case 2:r.mode=qf;break;case 3:t.msg="invalid block type",r.mode=oe}c>>>=2,l-=2;break;case jf:for(c>>>=l&7,l-=l&7;l<32;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if((c&65535)!==(c>>>16^65535)){t.msg="invalid stored block lengths",r.mode=oe;break}if(r.length=c&65535,c=0,l=0,r.mode=Ts,e===Qi)break e;case Ts:r.mode=Wf;case Wf:if(h=r.length,h){if(h>s&&(h=s),h>d&&(h=d),h===0)break e;Le.arraySet(i,n,o,h,a),s-=h,o+=h,d-=h,a+=h,r.length-=h;break}r.mode=kt;break;case qf:for(;l<14;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if(r.nlen=(c&31)+257,c>>>=5,l-=5,r.ndist=(c&31)+1,c>>>=5,l-=5,r.ncode=(c&15)+4,c>>>=4,l-=4,r.nlen>286||r.ndist>30){t.msg="too many length or distance symbols",r.mode=oe;break}r.have=0,r.mode=Zf;case Zf:for(;r.have<r.ncode;){for(;l<3;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}r.lens[I[r.have++]]=c&7,c>>>=3,l-=3}for(;r.have<19;)r.lens[I[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,E={bits:r.lenbits},x=Bn(Rv,r.lens,0,19,r.lencode,0,r.work,E),r.lenbits=E.bits,x){t.msg="invalid code lengths set",r.mode=oe;break}r.have=0,r.mode=Vf;case Vf:for(;r.have<r.nlen+r.ndist;){for(;y=r.lencode[c&(1<<r.lenbits)-1],g=y>>>24,v=y>>>16&255,_=y&65535,!(g<=l);){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if(_<16)c>>>=g,l-=g,r.lens[r.have++]=_;else{if(_===16){for(k=g+2;l<k;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if(c>>>=g,l-=g,r.have===0){t.msg="invalid bit length repeat",r.mode=oe;break}b=r.lens[r.have-1],h=3+(c&3),c>>>=2,l-=2}else if(_===17){for(k=g+3;l<k;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}c>>>=g,l-=g,b=0,h=3+(c&7),c>>>=3,l-=3}else{for(k=g+7;l<k;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}c>>>=g,l-=g,b=0,h=11+(c&127),c>>>=7,l-=7}if(r.have+h>r.nlen+r.ndist){t.msg="invalid bit length repeat",r.mode=oe;break}for(;h--;)r.lens[r.have++]=b}}if(r.mode===oe)break;if(r.lens[256]===0){t.msg="invalid code -- missing end-of-block",r.mode=oe;break}if(r.lenbits=9,E={bits:r.lenbits},x=Bn(ih,r.lens,0,r.nlen,r.lencode,0,r.work,E),r.lenbits=E.bits,x){t.msg="invalid literal/lengths set",r.mode=oe;break}if(r.distbits=6,r.distcode=r.distdyn,E={bits:r.distbits},x=Bn(oh,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,E),r.distbits=E.bits,x){t.msg="invalid distances set",r.mode=oe;break}if(r.mode=eo,e===Qi)break e;case eo:r.mode=to;case to:if(s>=6&&d>=258){t.next_out=a,t.avail_out=d,t.next_in=o,t.avail_in=s,r.hold=c,r.bits=l,Iv(t,f),a=t.next_out,i=t.output,d=t.avail_out,o=t.next_in,n=t.input,s=t.avail_in,c=r.hold,l=r.bits,r.mode===kt&&(r.back=-1);break}for(r.back=0;y=r.lencode[c&(1<<r.lenbits)-1],g=y>>>24,v=y>>>16&255,_=y&65535,!(g<=l);){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if(v&&(v&240)===0){for(T=g,C=v,A=_;y=r.lencode[A+((c&(1<<T+C)-1)>>T)],g=y>>>24,v=y>>>16&255,_=y&65535,!(T+g<=l);){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}c>>>=T,l-=T,r.back+=T}if(c>>>=g,l-=g,r.back+=g,r.length=_,v===0){r.mode=Qf;break}if(v&32){r.back=-1,r.mode=kt;break}if(v&64){t.msg="invalid literal/length code",r.mode=oe;break}r.extra=v&15,r.mode=Kf;case Kf:if(r.extra){for(k=r.extra;l<k;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}r.length+=c&(1<<r.extra)-1,c>>>=r.extra,l-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=Xf;case Xf:for(;y=r.distcode[c&(1<<r.distbits)-1],g=y>>>24,v=y>>>16&255,_=y&65535,!(g<=l);){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if((v&240)===0){for(T=g,C=v,A=_;y=r.distcode[A+((c&(1<<T+C)-1)>>T)],g=y>>>24,v=y>>>16&255,_=y&65535,!(T+g<=l);){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}c>>>=T,l-=T,r.back+=T}if(c>>>=g,l-=g,r.back+=g,v&64){t.msg="invalid distance code",r.mode=oe;break}r.offset=_,r.extra=v&15,r.mode=Yf;case Yf:if(r.extra){for(k=r.extra;l<k;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}r.offset+=c&(1<<r.extra)-1,c>>>=r.extra,l-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){t.msg="invalid distance too far back",r.mode=oe;break}r.mode=Jf;case Jf:if(d===0)break e;if(h=f-d,r.offset>h){if(h=r.offset-h,h>r.whave&&r.sane){t.msg="invalid distance too far back",r.mode=oe;break}h>r.wnext?(h-=r.wnext,p=r.wsize-h):p=r.wnext-h,h>r.length&&(h=r.length),m=r.window}else m=i,p=a-r.offset,h=r.length;h>d&&(h=d),d-=h,r.length-=h;do i[a++]=m[p++];while(--h);r.length===0&&(r.mode=to);break;case Qf:if(d===0)break e;i[a++]=r.length,d--,r.mode=to;break;case As:if(r.wrap){for(;l<32;){if(s===0)break e;s--,c|=n[o++]<<l,l+=8}if(f-=d,t.total_out+=f,r.total+=f,f&&(t.adler=r.check=r.flags?mt(r.check,i,f,a-f):Bs(r.check,i,f,a-f)),f=d,(r.flags?c:rh(c))!==r.check){t.msg="incorrect data check",r.mode=oe;break}c=0,l=0}r.mode=eh;case eh:if(r.wrap&&r.flags){for(;l<32;){if(s===0)break e;s--,c+=n[o++]<<l,l+=8}if(c!==(r.total&4294967295)){t.msg="incorrect length check",r.mode=oe;break}c=0,l=0}r.mode=th;case th:x=Ov;break e;case oe:x=ah;break e;case Ps:return Os;case $v:default:return qe}return t.next_out=a,t.avail_out=d,t.next_in=o,t.avail_in=s,r.hold=c,r.bits=l,(r.wsize||f!==t.avail_out&&r.mode<oe&&(r.mode<As||e!==Pf))&&fh(t,t.output,t.next_out,f-t.avail_out)?(r.mode=Ps,Os):(u-=t.avail_in,f-=t.avail_out,t.total_in+=u,t.total_out+=f,r.total+=f,r.wrap&&f&&(t.adler=r.check=r.flags?mt(r.check,i,f,t.next_out-f):Bs(r.check,i,f,t.next_out-f)),t.data_type=r.bits+(r.last?64:0)+(r.mode===kt?128:0)+(r.mode===eo||r.mode===Ts?256:0),(u===0&&f===0||e===Pf)&&x===cr&&(x=Nv),x)}function jv(t){if(!t||!t.state)return qe;var e=t.state;return e.window&&(e.window=null),t.state=null,cr}function Wv(t,e){var r;return!t||!t.state||(r=t.state,(r.wrap&2)===0)?qe:(r.head=e,e.done=!1,cr)}function qv(t,e){var r=e.length,n,i,o;return!t||!t.state||(n=t.state,n.wrap!==0&&n.mode!==ro)?qe:n.mode===ro&&(i=1,i=Bs(i,e,r,0),i!==n.check)?ah:(o=fh(t,e,r,r),o?(n.mode=Ps,Os):(n.havedict=1,cr))}Ye.inflateReset=ch;Ye.inflateReset2=dh;Ye.inflateResetKeep=lh;Ye.inflateInit=Uv;Ye.inflateInit2=uh;Ye.inflate=zv;Ye.inflateEnd=jv;Ye.inflateGetHeader=Wv;Ye.inflateSetDictionary=qv;Ye.inflateInfo="pako inflate (from Nodeca project)"});var Ns=$((Nk,ph)=>{"use strict";ph.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var gh=$(($k,mh)=>{"use strict";function Zv(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}mh.exports=Zv});var yh=$(Pn=>{"use strict";var Zr=hh(),On=xt(),no=bs(),ue=Ns(),$s=ji(),Vv=vs(),Kv=gh(),wh=Object.prototype.toString;function dr(t){if(!(this instanceof dr))return new dr(t);this.options=On.assign({chunkSize:16384,windowBits:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,e.windowBits===0&&(e.windowBits=-15)),e.windowBits>=0&&e.windowBits<16&&!(t&&t.windowBits)&&(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&(e.windowBits&15)===0&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Vv,this.strm.avail_out=0;var r=Zr.inflateInit2(this.strm,e.windowBits);if(r!==ue.Z_OK)throw new Error($s[r]);if(this.header=new Kv,Zr.inflateGetHeader(this.strm,this.header),e.dictionary&&(typeof e.dictionary=="string"?e.dictionary=no.string2buf(e.dictionary):wh.call(e.dictionary)==="[object ArrayBuffer]"&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(r=Zr.inflateSetDictionary(this.strm,e.dictionary),r!==ue.Z_OK)))throw new Error($s[r])}dr.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i=this.options.dictionary,o,a,s,d,c,l=!1;if(this.ended)return!1;a=e===~~e?e:e===!0?ue.Z_FINISH:ue.Z_NO_FLUSH,typeof t=="string"?r.input=no.binstring2buf(t):wh.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new On.Buf8(n),r.next_out=0,r.avail_out=n),o=Zr.inflate(r,ue.Z_NO_FLUSH),o===ue.Z_NEED_DICT&&i&&(o=Zr.inflateSetDictionary(this.strm,i)),o===ue.Z_BUF_ERROR&&l===!0&&(o=ue.Z_OK,l=!1),o!==ue.Z_STREAM_END&&o!==ue.Z_OK)return this.onEnd(o),this.ended=!0,!1;r.next_out&&(r.avail_out===0||o===ue.Z_STREAM_END||r.avail_in===0&&(a===ue.Z_FINISH||a===ue.Z_SYNC_FLUSH))&&(this.options.to==="string"?(s=no.utf8border(r.output,r.next_out),d=r.next_out-s,c=no.buf2string(r.output,s),r.next_out=d,r.avail_out=n-d,d&&On.arraySet(r.output,r.output,s,d,0),this.onData(c)):this.onData(On.shrinkBuf(r.output,r.next_out))),r.avail_in===0&&r.avail_out===0&&(l=!0)}while((r.avail_in>0||r.avail_out===0)&&o!==ue.Z_STREAM_END);return o===ue.Z_STREAM_END&&(a=ue.Z_FINISH),a===ue.Z_FINISH?(o=Zr.inflateEnd(this.strm),this.onEnd(o),this.ended=!0,o===ue.Z_OK):(a===ue.Z_SYNC_FLUSH&&(this.onEnd(ue.Z_OK),r.avail_out=0),!0)};dr.prototype.onData=function(t){this.chunks.push(t)};dr.prototype.onEnd=function(t){t===ue.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=On.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function Ms(t,e){var r=new dr(e);if(r.push(t,!0),r.err)throw r.msg||$s[r.err];return r.result}function Xv(t,e){return e=e||{},e.raw=!0,Ms(t,e)}Pn.Inflate=dr;Pn.inflate=Ms;Pn.inflateRaw=Xv;Pn.ungzip=Ms});var xh=$((Fk,vh)=>{"use strict";var Yv=xt().assign,Jv=Ef(),Qv=yh(),ex=Ns(),bh={};Yv(bh,Jv,Qv,ex);vh.exports=bh});var kh=$((Lk,Eh)=>{"use strict";var _h=(t,e)=>function(...r){let n=e.promiseModule;return new n((i,o)=>{e.multiArgs?r.push((...a)=>{e.errorFirst?a[0]?o(a):(a.shift(),i(a)):i(a)}):e.errorFirst?r.push((a,s)=>{a?o(a):i(s)}):r.push(i),t.apply(this,r)})};Eh.exports=(t,e)=>{e=Object.assign({exclude:[/.+(Sync|Stream)$/],errorFirst:!0,promiseModule:Promise},e);let r=typeof t;if(!(t!==null&&(r==="object"||r==="function")))throw new TypeError(`Expected \`input\` to be a \`Function\` or \`Object\`, got \`${t===null?"null":r}\``);let n=o=>{let a=s=>typeof s=="string"?o===s:s.test(o);return e.include?e.include.some(a):!e.exclude.some(a)},i;r==="function"?i=function(...o){return e.excludeMain?t(...o):_h(t,e).apply(this,o)}:i=Object.create(Object.getPrototypeOf(t));for(let o in t){let a=t[o];i[o]=typeof a=="function"&&n(o)?_h(a,e):a}return i}});var Ph=$((Dk,Oh)=>{function Ch(t){return Array.isArray(t)?t:[t]}var Ds="",Sh=" ",Fs="\\",tx=/^\s+$/,rx=/(?:[^\\]|^)\\$/,nx=/^\\!/,ix=/^\\#/,ox=/\r?\n/g,ax=/^\.*\/|^\.+$/,Ls="/",Ih="node-ignore";typeof Symbol<"u"&&(Ih=Symbol.for("node-ignore"));var Th=Ih,sx=(t,e,r)=>Object.defineProperty(t,e,{value:r}),lx=/([0-z])-([0-z])/g,Rh=()=>!1,cx=t=>t.replace(lx,(e,r,n)=>r.charCodeAt(0)<=n.charCodeAt(0)?e:Ds),dx=t=>{let{length:e}=t;return t.slice(0,e-e%2)},ux=[[/^\uFEFF/,()=>Ds],[/((?:\\\\)*?)(\\?\s+)$/,(t,e,r)=>e+(r.indexOf("\\")===0?Sh:Ds)],[/(\\+?)\s/g,(t,e)=>{let{length:r}=e;return e.slice(0,r-r%2)+Sh}],[/[\\$.|*+(){^]/g,t=>`\\${t}`],[/(?!\\)\?/g,()=>"[^/]"],[/^\//,()=>"^"],[/\//g,()=>"\\/"],[/^\^*\\\*\\\*\\\//,()=>"^(?:.*\\/)?"],[/^(?=[^^])/,function(){return/\/(?!$)/.test(this)?"^":"(?:^|\\/)"}],[/\\\/\\\*\\\*(?=\\\/|$)/g,(t,e,r)=>e+6<r.length?"(?:\\/[^\\/]+)*":"\\/.+"],[/(^|[^\\]+)(\\\*)+(?=.+)/g,(t,e,r)=>{let n=r.replace(/\\\*/g,"[^\\/]*");return e+n}],[/\\\\\\(?=[$.|*+(){^])/g,()=>Fs],[/\\\\/g,()=>Fs],[/(\\)?\[([^\]/]*?)(\\*)($|\])/g,(t,e,r,n,i)=>e===Fs?`\\[${r}${dx(n)}${i}`:i==="]"&&n.length%2===0?`[${cx(r)}${n}]`:"[]"],[/(?:[^*])$/,t=>/\/$/.test(t)?`${t}$`:`${t}(?=$|\\/$)`],[/(\^|\\\/)?\\\*$/,(t,e)=>`${e?`${e}[^/]+`:"[^/]*"}(?=$|\\/$)`]],Ah=Object.create(null),fx=(t,e)=>{let r=Ah[t];return r||(r=ux.reduce((n,[i,o])=>n.replace(i,o.bind(t)),t),Ah[t]=r),e?new RegExp(r,"i"):new RegExp(r)},Gs=t=>typeof t=="string",hx=t=>t&&Gs(t)&&!tx.test(t)&&!rx.test(t)&&t.indexOf("#")!==0,px=t=>t.split(ox),Hs=class{constructor(e,r,n,i){this.origin=e,this.pattern=r,this.negative=n,this.regex=i}},mx=(t,e)=>{let r=t,n=!1;t.indexOf("!")===0&&(n=!0,t=t.substr(1)),t=t.replace(nx,"!").replace(ix,"#");let i=fx(t,e);return new Hs(r,t,n,i)},gx=(t,e)=>{throw new e(t)},Ct=(t,e,r)=>Gs(t)?t?Ct.isNotRelative(t)?r(`path should be a \`path.relative()\`d string, but got "${e}"`,RangeError):!0:r("path must not be empty",TypeError):r(`path must be a string, but got \`${e}\``,TypeError),Bh=t=>ax.test(t);Ct.isNotRelative=Bh;Ct.convert=t=>t;var Us=class{constructor({ignorecase:e=!0,ignoreCase:r=e,allowRelativePaths:n=!1}={}){sx(this,Th,!0),this._rules=[],this._ignoreCase=r,this._allowRelativePaths=n,this._initCache()}_initCache(){this._ignoreCache=Object.create(null),this._testCache=Object.create(null)}_addPattern(e){if(e&&e[Th]){this._rules=this._rules.concat(e._rules),this._added=!0;return}if(hx(e)){let r=mx(e,this._ignoreCase);this._added=!0,this._rules.push(r)}}add(e){return this._added=!1,Ch(Gs(e)?px(e):e).forEach(this._addPattern,this),this._added&&this._initCache(),this}addPattern(e){return this.add(e)}_testOne(e,r){let n=!1,i=!1;return this._rules.forEach(o=>{let{negative:a}=o;if(i===a&&n!==i||a&&!n&&!i&&!r)return;o.regex.test(e)&&(n=!a,i=a)}),{ignored:n,unignored:i}}_test(e,r,n,i){let o=e&&Ct.convert(e);return Ct(o,e,this._allowRelativePaths?Rh:gx),this._t(o,r,n,i)}_t(e,r,n,i){if(e in r)return r[e];if(i||(i=e.split(Ls)),i.pop(),!i.length)return r[e]=this._testOne(e,n);let o=this._t(i.join(Ls)+Ls,r,n,i);return r[e]=o.ignored?o:this._testOne(e,n)}ignores(e){return this._test(e,this._ignoreCache,!1).ignored}createFilter(){return e=>!this.ignores(e)}filter(e){return Ch(e).filter(this.createFilter())}test(e){return this._test(e,this._testCache,!0)}},io=t=>new Us(t),wx=t=>Ct(t&&Ct.convert(t),t,Rh);io.isPathValid=wx;io.default=io;Oh.exports=io;if(typeof process<"u"&&(process.env&&process.env.IGNORE_TEST_WIN32||process.platform==="win32")){let t=r=>/^\\\\\?\\/.test(r)||/["<>|\u0000-\u001F]+/u.test(r)?r:r.replace(/\\/g,"/");Ct.convert=t;let e=/^[a-z]:\//i;Ct.isNotRelative=r=>e.test(r)||Bh(r)}});var $h=$((Hk,Nh)=>{Nh.exports=function(t,e){var r=t,n=e,i=r.length,o=n.length,a=!1,s=null,d=i+1,c=[],l=[],u=[],f="",h=-1,p=0,m=1,y,g,v=function(){i>=o&&(y=r,g=i,r=n,n=y,i=o,o=g,a=!0,d=i+1)},_=function(b,x,w){return{x:b,y:x,k:w}},T=function(b,x){return{elem:b,t:x}},C=function(b,x,w){var E,k,I;for(x>w?E=c[b-1+d]:E=c[b+1+d],I=Math.max(x,w),k=I-b;k<i&&I<o&&r[k]===n[I];)++k,++I;return c[b+d]=l.length,l[l.length]=new _(k,I,E),I},A=function(b){var x,w,E,k,I;for(x=w=1,E=k=0,I=b.length-1;I>=0;--I)for(;E<b[I].x||k<b[I].y;)b[I].y-b[I].x>k-E?(a?u[u.length]=new T(n[k],h):u[u.length]=new T(n[k],m),++w,++k):b[I].y-b[I].x<k-E?(a?u[u.length]=new T(r[E],m):u[u.length]=new T(r[E],h),++x,++E):(u[u.length]=new T(r[E],p),f+=r[E],++x,++w,++E,++k)};return v(),{SES_DELETE:-1,SES_COMMON:0,SES_ADD:1,editdistance:function(){return s},getlcs:function(){return f},getses:function(){return u},compose:function(){var b,x,w,E,k,I,O,L;for(b=o-i,x=i+o+3,w={},O=0;O<x;++O)w[O]=-1,c[O]=-1;E=-1;do{for(++E,L=-E;L<=b-1;++L)w[L+d]=C(L,w[L-1+d]+1,w[L+1+d]);for(L=b+E;L>=b+1;--L)w[L+d]=C(L,w[L-1+d]+1,w[L+1+d]);w[b+d]=C(b,w[b-1+d]+1,w[b+1+d])}while(w[b+d]!==o);for(s=b+2*E,k=c[b+d],I=[];k!==-1;)I[I.length]=new _(l[k].x,l[k].y,null),k=l[k].k;A(I)}}}});var Lh=$((Uk,Fh)=>{var yx=$h();function bx(t,e){var r=new yx(t,e);r.compose();for(var n=r.getses(),i,o,a=t.length-1,s=e.length-1,d=n.length-1;d>=0;--d)n[d].t===r.SES_COMMON?(o?(o.chain={file1index:a,file2index:s,chain:null},o=o.chain):(i={file1index:a,file2index:s,chain:null},o=i),a--,s--):n[d].t===r.SES_DELETE?a--:n[d].t===r.SES_ADD&&s--;var c={file1index:-1,file2index:-1,chain:null};return o?(o.chain=c,i):c}function Mh(t,e){for(var r=[],n=t.length,i=e.length,o=bx(t,e);o!==null;o=o.chain){var a=n-o.file1index-1,s=i-o.file2index-1;n=o.file1index,i=o.file2index,(a||s)&&r.push({file1:[n+1,a],file2:[i+1,s]})}return r.reverse(),r}function vx(t,e,r){var n,i=Mh(e,t),o=Mh(e,r),a=[];function s(O,L){a.push([O.file1[0],L,O.file1[1],O.file2[0],O.file2[1]])}for(n=0;n<i.length;n++)s(i[n],0);for(n=0;n<o.length;n++)s(o[n],2);a.sort(function(O,L){return O[0]-L[0]});var d=[],c=0;function l(O){O>c&&(d.push([1,c,O-c]),c=O)}for(var u=0;u<a.length;u++){for(var f=u,h=a[u],p=h[0],m=p+h[2];u<a.length-1;){var y=a[u+1],g=y[0];if(g>m)break;m=Math.max(m,g+y[2]),u++}if(l(p),f==u)h[4]>0&&d.push([h[1],h[3],h[4]]);else{var v={0:[t.length,-1,e.length,-1],2:[r.length,-1,e.length,-1]};for(n=f;n<=u;n++){h=a[n];var _=h[1],T=v[_],C=h[0],A=C+h[2],b=h[3],x=b+h[4];T[0]=Math.min(b,T[0]),T[1]=Math.max(x,T[1]),T[2]=Math.min(C,T[2]),T[3]=Math.max(A,T[3])}var w=v[0][0]+(p-v[0][2]),E=v[0][1]+(m-v[0][3]),k=v[2][0]+(p-v[2][2]),I=v[2][1]+(m-v[2][3]);d.push([-1,w,E-w,p,m-p,k,I-k])}c=m}return l(e.length),d}function xx(t,e,r){var n=[],i=[t,e,r],o=vx(t,e,r),a=[];function s(){a.length&&n.push({ok:a}),a=[]}function d(h){for(var p=0;p<h.length;p++)a.push(h[p])}function c(h){if(h[2]!=h[6])return!0;for(var p=h[1],m=h[5],y=0;y<h[2];y++)if(t[y+p]!=r[y+m])return!0;return!1}for(var l=0;l<o.length;l++){var u=o[l],f=u[0];f==-1?c(u)?(s(),n.push({conflict:{a:t.slice(u[1],u[1]+u[2]),aIndex:u[1],o:e.slice(u[3],u[3]+u[4]),oIndex:u[3],b:r.slice(u[5],u[5]+u[6]),bIndex:u[5]}})):d(i[0].slice(u[1],u[1]+u[2])):d(i[f].slice(u[1],u[1]+u[2]))}return s(),n}Fh.exports=xx});var bi={$schema:"https://acode.app/schema/plugin/v0.1.0.json",id:"com.rsj_ronilson.gitlens.acode",name:"Git Lens Acode",main:"main.js",version:"1.0.0",readme:"readme.md",changelogs:"changelogs.md",repository:"https://github.com/ronilson-users/gitlens-acode-cm.git",icon:"icon.png",files:["assets/icon.svg"],minVersionCode:952,license:"MIT",keywords:["lens","acode","git","repo"],price:0,permissions:[],author:{name:"RjsRoni",email:"ronilson.stos@gmail.com",github:"https://github.com/ronilson-users/gitlens-acode-cm"}};var ot=class{constructor(e){this.listeners=new Set;this.value=e}get(){return this.value}set(e){Object.is(this.value,e)||(this.value=e,this.notify())}update(e){this.set(e(this.value))}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e(this.value)}};function T0(t){if(!t.includes("/"))throw new Error(`Invalid path: "${t}"`);return t.replace(/\/[^/]*$/,"")||"/"}function A0(t){if(t==="/")throw new Error(`Cannot get basename of "${t}"`);let e=t.lastIndexOf("/");return e===-1?t:t.slice(e+1)}function ba(t){if(!t)return".";let e=[];for(let n of t.split("/"))n==="."||!n||(n===".."?e.length===0||e[e.length-1]===".."?e.push(".."):e[e.length-1]!=="/"&&e.pop():e.push(n));let r=e.join("/");return t.startsWith("/")?"/"+r:r||"."}function Gl(...t){if(t.length===0)return"";let e=t.join("/");return e=e.replace(/\/{2,}/g,"/"),e}function I0(t){if(t.length===0)return[];let e=t.split("/");return e[e.length-1]===""&&e.pop(),t[0]==="/"?e[0]="/":e[0]==="."&&e.shift(),e}function R0(...t){let e="";for(let r of t)if(r){if(!e){e=r;continue}r.startsWith("/")?e=r:e=ba(Gl(e,r))}return e}function B0(t){var e;if(t.startsWith("content://com.android.externalstorage.documents/tree/primary")){if(t.indexOf("::")===-1){let n=decodeURIComponent(t).split("primary:")[1];return n.startsWith("/")||(n="/"+n),n}let r=t.split("::primary:")[1];return r.startsWith("/")||(r="/"+r),r}else if(t.startsWith("content://com.termux.documents/tree")){if(t.indexOf("::")===-1){let n=(e=decodeURIComponent(t).split("//")[2])==null?void 0:e.replace("data/data/com.termux/files/home","/$HOME");return n?`${n.startsWith("/")?n:"/"+n}`:"/$HOME"}return t.split("::")[1].replace("/data/data/com.termux/files/home","/$HOME")}else if(t.startsWith("file:///storage/emulated/0/"))return t.replace("file:///storage/emulated/0/","");throw new Error("Unsupported URI")}function O0(t){var a;if(!t||t==="."||t===".."||t==="./"||t==="../")throw new Error(`Cannot convert relative path "${t}" to URI. Paths must be absolute (starting with "/" or "/$HOME"). This usually happens when isomorphic-git tries to read the current directory.`);let e=ba(t);if(e.startsWith("/$HOME")){let s=e.replace(/\/\$HOME(_BASEDIR)?/g,"");return s.startsWith("/")||(s="/"+s),"content://com.termux.documents/tree/%2Fdata%2Fdata%2Fcom.termux%2Ffiles%2Fhome::/data/data/com.termux/files/home"+s}let r=e.split("/"),n=localStorage.getItem("Path_ProjectRoot"),i,o;return n&&e.startsWith(n+"/")?(i=n.slice(1).replace(/\//g,"%2F"),o=e.slice(n.length+1)):n&&e===n?(i=n.slice(1).replace(/\//g,"%2F"),o=""):(i=((a=n==null?void 0:n.slice(1))==null?void 0:a.replace(/\//g,"%2F"))||r[1],o=r.slice(1).join("/")),`content://com.android.externalstorage.documents/tree/primary:${i}::primary:${o}`}var P0={dirname:T0,basename:A0,join:Gl,split:I0,resolve:R0,normalize:ba,uriToPath:B0,pathToUri:O0},Y=P0;function N0(t,e){return t.status!==e.status?!1:"dir"in t&&"dir"in e?t.dir===e.dir:!0}var Er=class Er{constructor(){this.onFolderChange=()=>{this.refresh()};this.editorManagerWired=!1;this.destroyed=!1;this.wireAttempts=0;this.refreshToken=0;this.store=new ot({status:"loading"}),this.refresh(),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("add-folder",this.onFolderChange),editorManager.on("remove-folder",this.onFolderChange),editorManager.on("update-folder",this.onFolderChange),this.editorManagerWired=!0}catch(e){if(this.wireAttempts++,this.wireAttempts>=Er.MAX_WIRE_ATTEMPTS){console.error(`[RepoWatcher] desistindo de wirar editorManager ap\xF3s ${this.wireAttempts} tentativas:`,e);return}let r=Math.min(10*2**(this.wireAttempts-1),Er.MAX_WIRE_DELAY_MS);console.error(`[RepoWatcher] editorManager indispon\xEDvel no construtor, tentando de novo em ${r}ms:`,e),setTimeout(()=>this.wireEditorManagerEvents(),r)}}setIfChanged(e){N0(this.store.get(),e)||this.store.set(e)}async refresh(){let e=++this.refreshToken,r=this.store.get(),n=window.addedFolder;if(!n||n.length===0){this.setIfChanged({status:"no-folder"});return}if(n.length>1){this.setIfChanged({status:"multiple-folders"});return}let i=n[0].url;if(!i||i.length===0||i.length>200){console.warn("Invalid directory path:",i),this.setIfChanged({status:"no-folder"});return}let o;try{o=Y.uriToPath(i)}catch(a){console.error("[RepoWatcher] falha ao converter folderUrl em path:",i,a),this.setIfChanged({status:"no-folder"});return}if(!(r.status==="ready"&&r.dir===o)){try{localStorage.setItem("Path_ProjectRoot",o);let a=localStorage.getItem("Path_ProjectRoot");if(a!==o){console.error(`[RepoWatcher] Path_ProjectRoot N\xC3O foi persistido corretamente! Tentei salvar "${o}" mas localStorage.getItem() devolveu "${a}". localStorage pode estar bloqueado/indispon\xEDvel neste WebView. Abortando refresh pra evitar SecurityException no pr\xF3ximo git call.`),this.setIfChanged({status:"not-a-repo",dir:o});return}else console.log(`[RepoWatcher] folderUrl="${i}" -> dir="${o}" (Path_ProjectRoot salvo e confirmado)`)}catch(a){console.error(`[RepoWatcher] localStorage.setItem('Path_ProjectRoot', "${o}") lan\xE7ou erro:`,a),this.setIfChanged({status:"not-a-repo",dir:o});return}try{let a=await this.checkIsGitRepo(i);if(e!==this.refreshToken)return;this.setIfChanged(a?{status:"ready",dir:o}:{status:"not-a-repo",dir:o})}catch(a){if(console.error("Error checking repo status:",a),e!==this.refreshToken)return;this.setIfChanged({status:"no-folder"})}}}async checkIsGitRepo(e){try{let n=await acode.require("fs")(e);return(await Promise.race([n.lsDir(),new Promise((o,a)=>setTimeout(()=>a(new Error(`Tempo esgotado ao listar "${e}" (15s)`)),15e3))])).some(o=>o.name===".git"&&o.isDirectory)}catch(r){return typeof r=="string"&&(r.includes("Permission Denial")||r.includes("SecurityException"))?(console.warn("Permission denied accessing:",e),!1):(console.error("Error checking .git folder:",r),!1)}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}refreshNow(){return this.refresh()}destroy(){if(this.destroyed=!0,!!this.editorManagerWired)try{editorManager.off("add-folder",this.onFolderChange),editorManager.off("remove-folder",this.onFolderChange),editorManager.off("update-folder",this.onFolderChange)}catch(e){console.warn("[RepoWatcher] erro ao desregistrar editorManager:",e)}}};Er.MAX_WIRE_ATTEMPTS=10,Er.MAX_WIRE_DELAY_MS=2e3;var kr=Er;var vi=class{constructor(e,r=2500){this.repo=e;this.intervalMs=r;this.timer=null;this.lastRaw=null;this.inFlight=!1;this.store=new ot(null)}start(){this.timer||(this.tick(),this.timer=setInterval(()=>{this.tick()},this.intervalMs))}stop(){this.timer&&(clearInterval(this.timer),this.timer=null)}async tick(){if(!this.inFlight){this.inFlight=!0;try{let e=await this.repo.readHeadRaw();e!==this.lastRaw&&(this.lastRaw=e,this.store.set(e))}finally{this.inFlight=!1}}}destroy(){this.stop()}};function va(){let t=editorManager.activeFile;return t?{uri:t.uri,filename:t.filename,location:t.location}:null}var xi=class{constructor(){this.onSwitchFile=()=>{this.store.set(va())};this.editorManagerWired=!1;this.destroyed=!1;let e=null;try{e=va()}catch(r){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor:",r)}this.store=new ot(e),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("switch-file",this.onSwitchFile),editorManager.on("remove-file",this.onSwitchFile),this.editorManagerWired=!0,this.store.set(va())}catch(e){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor, tentando de novo:",e),setTimeout(()=>this.wireEditorManagerEvents(),0)}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}destroy(){this.destroyed=!0,this.editorManagerWired&&(editorManager.off("switch-file",this.onSwitchFile),editorManager.off("remove-file",this.onSwitchFile))}};var sn={};k0(sn,{Errors:()=>Ep,STAGE:()=>Ht,TREE:()=>ye,WORKDIR:()=>on,abortMerge:()=>Sp,add:()=>ni,addNote:()=>Np,addRemote:()=>_o,annotatedTag:()=>Eo,branch:()=>ai,checkout:()=>At,cherryPick:()=>Dp,clone:()=>jp,commit:()=>li,currentBranch:()=>Co,default:()=>O_,deleteBranch:()=>ci,deleteRef:()=>So,deleteRemote:()=>To,deleteTag:()=>Wp,expandOid:()=>qp,expandRef:()=>Zp,fastForward:()=>Xp,fetch:()=>Yp,findMergeBase:()=>Jp,findRoot:()=>em,getConfig:()=>di,getConfigAll:()=>tm,getRemoteInfo:()=>rm,getRemoteInfo2:()=>im,hashBlob:()=>om,indexPack:()=>am,init:()=>Ao,isDescendent:()=>lm,isIgnored:()=>Io,listBranches:()=>ui,listFiles:()=>Ro,listNotes:()=>dm,listRefs:()=>um,listRemotes:()=>Bo,listServerRefs:()=>fm,listTags:()=>Oo,log:()=>Po,merge:()=>pm,packObjects:()=>gm,pull:()=>No,push:()=>$o,readBlob:()=>Mo,readCommit:()=>Vt,readNote:()=>bm,readObject:()=>vm,readTag:()=>xm,readTree:()=>Fo,remove:()=>Lo,removeNote:()=>_m,renameBranch:()=>Em,resetIndex:()=>Do,resolveRef:()=>xr,setConfig:()=>fi,stash:()=>Kt,status:()=>Im,statusMatrix:()=>hi,tag:()=>Bm,updateIndex:()=>Om,version:()=>Pm,walk:()=>Ho,writeBlob:()=>Nm,writeCommit:()=>$m,writeObject:()=>Mm,writeRef:()=>Uo,writeTag:()=>Fm,writeTree:()=>Lm});var fl=it(Cu(),1),up=it(Iu(),1),hr=it(Bu(),1),fp=it(Pu(),1),yo=it(xh(),1),Mn=it(kh(),1),hp=it(Ph(),1),pp=it(Lh(),1),W=class t extends Error{constructor(e){super(e),this.caller=""}toJSON(){return{code:this.code,data:this.data,caller:this.caller,message:this.message,stack:this.stack}}fromJSON(e){let r=new t(e.message);return r.code=e.code,r.data=e.data,r.caller=e.caller,r.stack=e.stack,r}get isIsomorphicGitError(){return!0}},Fn=class t extends W{constructor(e){super(`Modifying the index is not possible because you have unmerged files: ${e.toString}. Fix them up in the work tree, and then use 'git add/rm as appropriate to mark resolution and make a commit.`),this.code=this.name=t.code,this.data={filepaths:e}}};Fn.code="UnmergedPathsError";var G=class t extends W{constructor(e){super(`An internal error caused this command to fail.

If you're using an application that depends on isomorphic-git, please report this error to that application's developers.

If you're a developer and you believe this is a bug in isomorphic-git, please file an issue at https://github.com/isomorphic-git/isomorphic-git/issues with a minimal reproduction, version and environment details, and this error message: ${e}`),this.code=this.name=t.code,this.data={message:e}}};G.code="InternalError";var pr=class t extends W{constructor(e){super(`The filepath "${e}" contains unsafe character sequences`),this.code=this.name=t.code,this.data={filepath:e}}};pr.code="UnsafeFilepathError";var Je=class{constructor(e){this.buffer=e,this._start=0}eof(){return this._start>=this.buffer.length}tell(){return this._start}seek(e){this._start=e}slice(e){let r=this.buffer.slice(this._start,this._start+e);return this._start+=e,r}toString(e,r){let n=this.buffer.toString(e,this._start,this._start+r);return this._start+=r,n}write(e,r,n){let i=this.buffer.write(e,this._start,r,n);return this._start+=r,i}copy(e,r,n){let i=e.copy(this.buffer,this._start,r,n);return this._start+=i,i}readUInt8(){let e=this.buffer.readUInt8(this._start);return this._start+=1,e}writeUInt8(e){let r=this.buffer.writeUInt8(e,this._start);return this._start+=1,r}readUInt16BE(){let e=this.buffer.readUInt16BE(this._start);return this._start+=2,e}writeUInt16BE(e){let r=this.buffer.writeUInt16BE(e,this._start);return this._start+=2,r}readUInt32BE(){let e=this.buffer.readUInt32BE(this._start);return this._start+=4,e}writeUInt32BE(e){let r=this.buffer.writeUInt32BE(e,this._start);return this._start+=4,r}};function bo(t,e){return-(t<e)||+(t>e)}function mp(t,e){return bo(t.path,e.path)}function gp(t){let e=t>0?t>>12:0;e!==4&&e!==8&&e!==10&&e!==14&&(e=8);let r=t&511;return r&73?r=493:r=420,e!==8&&(r=0),(e<<12)+r}var gt=2**32;function Dh(t,e,r,n){if(t!==void 0&&e!==void 0)return[t,e];r===void 0&&(r=n.valueOf());let i=Math.floor(r/1e3),o=(r-i*1e3)*1e6;return[i,o]}function Kr(t){let[e,r]=Dh(t.ctimeSeconds,t.ctimeNanoseconds,t.ctimeMs,t.ctime),[n,i]=Dh(t.mtimeSeconds,t.mtimeNanoseconds,t.mtimeMs,t.mtime);return{ctimeSeconds:e%gt,ctimeNanoseconds:r%gt,mtimeSeconds:n%gt,mtimeNanoseconds:i%gt,dev:t.dev%gt,ino:t.ino%gt,mode:gp(t.mode%gt),uid:t.uid%gt,gid:t.gid%gt,size:t.size>-1?t.size%gt:0}}function _x(t){let e="";for(let r of new Uint8Array(t))r<16&&(e+="0"),e+=r.toString(16);return e}var zs=null;async function yt(t){return zs===null&&(zs=await kx()),zs?wp(t):Ex(t)}function Ex(t){return new fl.default().update(t).digest("hex")}async function wp(t){let e=await crypto.subtle.digest("SHA-1",t);return _x(e)}async function kx(){try{return await wp(new Uint8Array([]))==="da39a3ee5e6b4b0d3255bfef95601890afd80709"}catch{}return!1}function Cx(t){return{assumeValid:!!(t&32768),extended:!!(t&16384),stage:(t&12288)>>12,nameLength:t&4095}}function Sx(t){let e=t.flags;return e.extended=!1,e.nameLength=Math.min(Buffer.from(t.path).length,4095),(e.assumeValid?32768:0)+(e.extended?16384:0)+((e.stage&3)<<12)+(e.nameLength&4095)}var Qs=class t{constructor(e,r){this._dirty=!1,this._unmergedPaths=r||new Set,this._entries=e||new Map}_addEntry(e){if(e.flags.stage===0)e.stages=[e],this._entries.set(e.path,e),this._unmergedPaths.delete(e.path);else{let r=this._entries.get(e.path);r||(this._entries.set(e.path,e),r=e),r.stages[e.flags.stage]=e,this._unmergedPaths.add(e.path)}}static async from(e){if(Buffer.isBuffer(e))return t.fromBuffer(e);if(e===null)return new t(null);throw new G("invalid type passed to GitIndex.from")}static async fromBuffer(e){if(e.length===0)throw new G("Index file is empty (.git/index)");let r=new t,n=new Je(e),i=n.toString("utf8",4);if(i!=="DIRC")throw new G(`Invalid dircache magic file number: ${i}`);let o=await yt(e.slice(0,-20)),a=e.slice(-20).toString("hex");if(a!==o)throw new G(`Invalid checksum in GitIndex buffer: expected ${a} but saw ${o}`);let s=n.readUInt32BE();if(s!==2)throw new G(`Unsupported dircache version: ${s}`);let d=n.readUInt32BE(),c=0;for(;!n.eof()&&c<d;){let l={};l.ctimeSeconds=n.readUInt32BE(),l.ctimeNanoseconds=n.readUInt32BE(),l.mtimeSeconds=n.readUInt32BE(),l.mtimeNanoseconds=n.readUInt32BE(),l.dev=n.readUInt32BE(),l.ino=n.readUInt32BE(),l.mode=n.readUInt32BE(),l.uid=n.readUInt32BE(),l.gid=n.readUInt32BE(),l.size=n.readUInt32BE(),l.oid=n.slice(20).toString("hex");let u=n.readUInt16BE();l.flags=Cx(u);let f=e.indexOf(0,n.tell()+1)-n.tell();if(f<1)throw new G(`Got a path length of: ${f}`);if(l.path=n.toString("utf8",f),l.path.includes("..\\")||l.path.includes("../"))throw new pr(l.path);let h=8-(n.tell()-12)%8;for(h===0&&(h=8);h--;){let p=n.readUInt8();if(p!==0)throw new G(`Expected 1-8 null characters but got '${p}' after ${l.path}`);if(n.eof())throw new G("Unexpected end of file")}l.stages=[],r._addEntry(l),c++}return r}get unmergedPaths(){return[...this._unmergedPaths]}get entries(){return[...this._entries.values()].sort(mp)}get entriesMap(){return this._entries}get entriesFlat(){return[...this.entries].flatMap(e=>e.stages.length>1?e.stages.filter(r=>r):e)}*[Symbol.iterator](){for(let e of this.entries)yield e}insert({filepath:e,stats:r,oid:n,stage:i=0}){r||(r={ctimeSeconds:0,ctimeNanoseconds:0,mtimeSeconds:0,mtimeNanoseconds:0,dev:0,ino:0,mode:0,uid:0,gid:0,size:0}),r=Kr(r);let o=Buffer.from(e),a={ctimeSeconds:r.ctimeSeconds,ctimeNanoseconds:r.ctimeNanoseconds,mtimeSeconds:r.mtimeSeconds,mtimeNanoseconds:r.mtimeNanoseconds,dev:r.dev,ino:r.ino,mode:r.mode||33188,uid:r.uid,gid:r.gid,size:r.size,path:e,oid:n,flags:{assumeValid:!1,extended:!1,stage:i,nameLength:o.length<4095?o.length:4095},stages:[]};this._addEntry(a),this._dirty=!0}delete({filepath:e}){if(this._entries.has(e))this._entries.delete(e);else for(let r of this._entries.keys())r.startsWith(e+"/")&&this._entries.delete(r);this._unmergedPaths.has(e)&&this._unmergedPaths.delete(e),this._dirty=!0}clear(){this._entries.clear(),this._dirty=!0}has({filepath:e}){return this._entries.has(e)}render(){return this.entries.map(e=>`${e.mode.toString(8)} ${e.oid}    ${e.path}`).join(`
`)}static async _entryToBuffer(e){let r=Buffer.from(e.path),n=Math.ceil((62+r.length+1)/8)*8,i=Buffer.alloc(n),o=new Je(i),a=Kr(e);return o.writeUInt32BE(a.ctimeSeconds),o.writeUInt32BE(a.ctimeNanoseconds),o.writeUInt32BE(a.mtimeSeconds),o.writeUInt32BE(a.mtimeNanoseconds),o.writeUInt32BE(a.dev),o.writeUInt32BE(a.ino),o.writeUInt32BE(a.mode),o.writeUInt32BE(a.uid),o.writeUInt32BE(a.gid),o.writeUInt32BE(a.size),o.write(e.oid,20,"hex"),o.writeUInt16BE(Sx(e)),o.write(e.path,r.length,"utf8"),i}async toObject(){let e=Buffer.alloc(12),r=new Je(e);r.write("DIRC",4,"utf8"),r.writeUInt32BE(2),r.writeUInt32BE(this.entriesFlat.length);let n=[];for(let s of this.entries)if(n.push(t._entryToBuffer(s)),s.stages.length>1)for(let d of s.stages)d&&d!==s&&n.push(t._entryToBuffer(d));n=await Promise.all(n);let i=Buffer.concat(n),o=Buffer.concat([e,i]),a=await yt(o);return Buffer.concat([o,Buffer.from(a,"hex")])}};function ao(t,e,r=!0,n=!0){let i=Kr(t),o=Kr(e);return r&&i.mode!==o.mode||i.mtimeSeconds!==o.mtimeSeconds||i.ctimeSeconds!==o.ctimeSeconds||i.uid!==o.uid||i.gid!==o.gid||n&&i.ino!==o.ino||i.size!==o.size}var js;function Tx(){return js===void 0&&(js=new up.default({maxPending:1/0})),js}function we(t,e){return Tx().acquire(t,e)}var Ws=Symbol("IndexCache");function Ax(){return{map:new Map,stats:new Map}}async function Ix(t,e,r){let[n,i]=await Promise.all([t.lstat(e),t.read(e)]),o=await Qs.from(i);r.map.set(e,o),r.stats.set(e,n)}async function Rx(t,e,r){let n=r.stats.get(e);if(n===void 0)return!0;if(n===null)return!1;let i=await t.lstat(e);return i===null?!1:ao(n,i)}var de=class{static async acquire({fs:e,gitdir:r,cache:n,allowUnmerged:i=!0},o){n[Ws]||(n[Ws]=Ax());let a=`${r}/index`,s,d=[];return await we(a,async()=>{let c=n[Ws];await Rx(e,a,c)&&await Ix(e,a,c);let l=c.map.get(a);if(d=l.unmergedPaths,d.length&&!i)throw new Fn(d);if(s=await o(l),l._dirty){let u=await l.toObject();await e.write(a,u),c.stats.set(a,await e.lstat(a)),l._dirty=!1}}),s}};function so(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e>-1&&(t=t.slice(e+1)),t}function mr(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e===-1?".":e===0?"/":t.slice(0,e)}function yp(t){let e=new Map,r=function(i){if(!e.has(i)){let o={type:"tree",fullpath:i,basename:so(i),metadata:{},children:[]};e.set(i,o),o.parent=r(mr(i)),o.parent&&o.parent!==o&&o.parent.children.push(o)}return e.get(i)},n=function(i,o){if(!e.has(i)){let a={type:"blob",fullpath:i,basename:so(i),metadata:o,parent:r(mr(i)),children:[]};a.parent&&a.parent.children.push(a),e.set(i,a)}return e.get(i)};r(".");for(let i of t)n(i.path,i);return e}function Bx(t){switch(t){case 16384:return"tree";case 33188:return"blob";case 33261:return"blob";case 40960:return"blob";case 57344:return"commit"}throw new G(`Unexpected GitTree entry mode: ${t.toString(8)}`)}var el=class{constructor({fs:e,gitdir:r,cache:n}){this.treePromise=de.acquire({fs:e,gitdir:r,cache:n},async function(o){return yp(o.entries)});let i=this;this.ConstructEntry=class{constructor(a){this._fullpath=a,this._type=!1,this._mode=!1,this._stat=!1,this._oid=!1}async type(){return i.type(this)}async mode(){return i.mode(this)}async stat(){return i.stat(this)}async content(){return i.content(this)}async oid(){return i.oid(this)}}}async readdir(e){let r=e._fullpath,i=(await this.treePromise).get(r);if(!i||i.type==="blob")return null;if(i.type!=="tree")throw new Error(`ENOTDIR: not a directory, scandir '${r}'`);let o=i.children.map(a=>a.fullpath);return o.sort(bo),o}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let n=(await this.treePromise).get(e._fullpath);if(!n)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let i=n.type==="tree"?{}:Kr(n.metadata);e._type=n.type==="tree"?"tree":Bx(i.mode),e._mode=i.mode,n.type==="tree"?e._stat=void 0:e._stat=i}return e._stat}async content(e){}async oid(e){if(e._oid===!1){let n=(await this.treePromise).get(e._fullpath);e._oid=n.metadata.oid}return e._oid}},vo=Symbol("GitWalkSymbol");function Ht(){let t=Object.create(null);return Object.defineProperty(t,vo,{value:function({fs:e,gitdir:r,cache:n}){return new el({fs:e,gitdir:r,cache:n})}}),Object.freeze(t),t}var Q=class t extends W{constructor(e){super(`Could not find ${e}.`),this.code=this.name=t.code,this.data={what:e}}};Q.code="NotFoundError";var Ee=class t extends W{constructor(e,r,n,i){super(`Object ${e} ${i?`at ${i}`:""}was anticipated to be a ${n} but it is a ${r}.`),this.code=this.name=t.code,this.data={oid:e,actual:r,expected:n,filepath:i}}};Ee.code="ObjectTypeError";var Ut=class t extends W{constructor(e){super(`Expected a 40-char hex object id but saw "${e}".`),this.code=this.name=t.code,this.data={value:e}}};Ut.code="InvalidOidError";var De=class t extends W{constructor(e,r){super(`"${e}" would be an invalid git reference. (Hint: a valid alternative would be "${r}".)`),this.code=this.name=t.code,this.data={ref:e,suggestion:r}}};De.code="InvalidRefNameError";var Ln=class t extends W{constructor(e){super(`Could not find a fetch refspec for remote "${e}". Make sure the config file has an entry like the following:
[remote "${e}"]
	fetch = +refs/heads/*:refs/remotes/origin/*
`),this.code=this.name=t.code,this.data={remote:e}}};Ln.code="NoRefspecError";var lo=class t{constructor(e){if(this.refs=new Map,this.parsedConfig=[],e){let r=null;this.parsedConfig=e.trim().split(`
`).map(n=>{if(/^\s*#/.test(n))return{line:n,comment:!0};let i=n.indexOf(" ");if(n.startsWith("^")){let o=n.slice(1);return this.refs.set(r+"^{}",o),{line:n,ref:r,peeled:o}}else{let o=n.slice(0,i);return r=n.slice(i+1),this.refs.set(r,o),{line:n,ref:r,oid:o}}})}return this}static from(e){return new t(e)}delete(e){this.parsedConfig=this.parsedConfig.filter(r=>r.ref!==e),this.refs.delete(e)}toString(){return this.parsedConfig.map(({line:e})=>e).join(`
`)+`
`}},co=class t{constructor({remotePath:e,localPath:r,force:n,matchPrefix:i}){Object.assign(this,{remotePath:e,localPath:r,force:n,matchPrefix:i})}static from(e){let[r,n,i,o,a]=e.match(/^(\+?)(.*?)(\*?):(.*?)(\*?)$/).slice(1),s=r==="+",d=i==="*";if(d!==(a==="*"))throw new G("Invalid refspec");return new t({remotePath:n,localPath:o,force:s,matchPrefix:d})}translate(e){if(this.matchPrefix){if(e.startsWith(this.remotePath))return this.localPath+e.replace(this.remotePath,"")}else if(e===this.remotePath)return this.localPath;return null}reverseTranslate(e){if(this.matchPrefix){if(e.startsWith(this.localPath))return this.remotePath+e.replace(this.localPath,"")}else if(e===this.localPath)return this.remotePath;return null}},tl=class t{constructor(e=[]){this.rules=e}static from(e){let r=[];for(let n of e)r.push(co.from(n));return new t(r)}add(e){let r=co.from(e);this.rules.push(r)}translate(e){let r=[];for(let n of this.rules)for(let i of e){let o=n.translate(i);o&&r.push([i,o])}return r}translateOne(e){let r=null;for(let n of this.rules){let i=n.translate(e);i&&(r=i)}return r}localNamespaces(){return this.rules.filter(e=>e.matchPrefix).map(e=>e.localPath.replace(/\/$/,""))}};function Ox(t,e){let r=t.replace(/\^\{\}$/,""),n=e.replace(/\^\{\}$/,""),i=-(r<n)||+(r>n);return i===0?t.endsWith("^{}")?1:-1:i}var Px=/(^|[/.])([/.]|$)|^@$|@{|[\x00-\x20\x7f~^:?*[\\]|\.lock(\/|$)/;function Xr(t,e){if(typeof t!="string")throw new TypeError("Reference name must be a string");return!Px.test(t)&&(!!e||t.includes("/"))}function Nx(t,e){let r="",n=0,i=-1,o=0,a="\0";for(let s=0;s<=t.length;++s){if(s<t.length)a=t[s];else{if(a==="/")break;a="/"}if(a==="/"){if(!(i===s-1||o===1))if(o===2){if(r.length<2||n!==2||r.at(-1)!=="."||r.at(-2)!=="."){if(r.length>2){let d=r.lastIndexOf("/");d===-1?(r="",n=0):(r=r.slice(0,d),n=r.length-1-r.lastIndexOf("/")),i=s,o=0;continue}else if(r.length!==0){r="",n=0,i=s,o=0;continue}}e&&(r+=r.length>0?"/..":"..",n=2)}else r.length>0?r+="/"+t.slice(i+1,s):r=t.slice(i+1,s),n=s-i-1;i=s,o=0}else a==="."&&o!==-1?++o:o=-1}return r}function $x(t){return t.length>=2&&/^[a-zA-Z]:/.test(t)?t.slice(0,2):null}function Mx(t){if(!t.length)return".";t=t.replace(/\\/g,"/");let e=$x(t),r=t[0]==="/"||e!==null&&t[2]==="/",n=t.at(-1)==="/",i=e?t.slice(2):t,o=Nx(i,!r);if(!o.length){let a=e?r?e+"/":e:r?"/":".";return n&&!r?a+"/":a}return n&&(o+="/"),e?r?`${e}/${o}`:`${e}${o}`:r?`/${o}`:o}function B(...t){if(t.length===0)return".";let e;for(let r=0;r<t.length;++r){let n=t[r].replace(/\\/g,"/");n.length!==0&&(/^[a-zA-Z]:\//.test(n)||e===void 0?e=n:e+="/"+n)}return e===void 0?".":Mx(e)}var Fx=t=>{if(typeof t=="number")return t;t=t.toLowerCase();let e=parseInt(t);return t.endsWith("k")&&(e*=1024),t.endsWith("m")&&(e*=1024*1024),t.endsWith("g")&&(e*=1024*1024*1024),e},Nn=t=>{if(typeof t=="boolean")return t;if(t=t.trim().toLowerCase(),t==="true"||t==="yes"||t==="on")return!0;if(t==="false"||t==="no"||t==="off")return!1;throw Error(`Expected 'true', 'false', 'yes', 'no', 'on', or 'off', but got ${t}`)},Hh={core:{filemode:Nn,bare:Nn,logallrefupdates:Nn,symlinks:Nn,ignorecase:Nn,bigFileThreshold:Fx}},Lx=/^\[([A-Za-z0-9-.]+)(?: "(.*)")?\]$/,Dx=/^[A-Za-z0-9-.]+$/,Hx=/^([A-Za-z][A-Za-z-]*)(?: *= *(.*))?$/,Ux=/^[A-Za-z][A-Za-z-]*$/,Gx=/^(.*?)( *[#;].*)$/,zx=t=>{let e=Lx.exec(t);if(e!=null){let[r,n]=e.slice(1);return[r,n]}return null},jx=t=>{let e=Hx.exec(t);if(e!=null){let[r,n="true"]=e.slice(1),i=Wx(n),o=qx(i);return[r,o]}return null},Wx=t=>{let e=Gx.exec(t);if(e==null)return t;let[r,n]=e.slice(1);return Uh(r)&&Uh(n)?`${r}${n}`:r},Uh=t=>(t.match(/(?:^|[^\\])"/g)||[]).length%2!==0,qx=t=>t.split("").reduce((e,r,n,i)=>{let o=r==='"'&&i[n-1]!=="\\",a=r==="\\"&&i[n+1]==='"';return o||a?e:e+r},""),Gh=t=>t!=null?t.toLowerCase():null,rl=(t,e,r)=>[Gh(t),e,Gh(r)].filter(n=>n!=null).join("."),zh=t=>{let e=t.split("."),r=e.shift(),n=e.pop(),i=e.length?e.join("."):void 0;return{section:r,subsection:i,name:n,path:rl(r,i,n),sectionPath:rl(r,i,null),isSection:!!r}},Zx=(t,e)=>t.reduce((r,n,i)=>e(n)?i:r,-1),nl=class t{constructor(e){let r=null,n=null;this.parsedConfig=e?e.split(`
`).map(i=>{let o=null,a=null,s=i.trim(),d=zx(s),c=d!=null;if(c)[r,n]=d;else{let u=jx(s);u!=null&&([o,a]=u)}let l=rl(r,n,o);return{line:i,isSection:c,section:r,subsection:n,name:o,value:a,path:l}}):[]}static from(e){return new t(e)}async get(e,r=!1){let n=zh(e).path,i=this.parsedConfig.filter(o=>o.path===n).map(({section:o,name:a,value:s})=>{let d=Hh[o]&&Hh[o][a];return d?d(s):s});return r?i:i.pop()}async getall(e){return this.get(e,!0)}async getSubsections(e){return this.parsedConfig.filter(r=>r.isSection&&r.section===e).map(r=>r.subsection)}async deleteSection(e,r){this.parsedConfig=this.parsedConfig.filter(n=>!(n.section===e&&n.subsection===r))}async append(e,r){return this.set(e,r,!0)}async set(e,r,n=!1){let{section:i,subsection:o,name:a,path:s,sectionPath:d,isSection:c}=zh(e),l=Zx(this.parsedConfig,u=>u.path===s);if(r==null)l!==-1&&this.parsedConfig.splice(l,1);else if(l!==-1){let u=this.parsedConfig[l],f=Object.assign({},u,{name:a,value:r,modified:!0});n?this.parsedConfig.splice(l+1,0,f):this.parsedConfig[l]=f}else{let u=this.parsedConfig.findIndex(h=>h.path===d),f={section:i,subsection:o,name:a,value:r,modified:!0,path:s};if(Dx.test(i)&&Ux.test(a))if(u>=0)this.parsedConfig.splice(u+1,0,f);else{let h={isSection:c,section:i,subsection:o,modified:!0,path:d};this.parsedConfig.push(h,f)}}}toString(){return this.parsedConfig.map(({line:e,section:r,subsection:n,name:i,value:o,modified:a=!1})=>a?i!=null&&o!=null?typeof o=="string"&&/[#;]/.test(o)?`	${i} = "${o}"`:`	${i} = ${o}`:n!=null?`[${r} "${n}"]`:`[${r}]`:e).join(`
`)}},le=class{static async get({fs:e,gitdir:r}){let n=await e.read(`${r}/config`,{encoding:"utf8"});return nl.from(n)}static async save({fs:e,gitdir:r,config:n}){await e.write(`${r}/config`,n.toString(),{encoding:"utf8"})}},$n=t=>[`${t}`,`refs/${t}`,`refs/tags/${t}`,`refs/heads/${t}`,`refs/remotes/${t}`,`refs/remotes/${t}/HEAD`],il=["config","description","index","shallow","commondir"];function ur(t){if(il.includes(t))throw new De(t,`refs/heads/${t}`);if(!Xr(t,!0))throw new De(t,hr.default.clean(t))}var M=class t{static async updateRemoteRefs({fs:e,gitdir:r,remote:n,refs:i,symrefs:o,tags:a,refspecs:s=void 0,prune:d=!1,pruneTags:c=!1}){for(let g of i.values())if(!g.match(/[0-9a-f]{40}/))throw new Ut(g);let l=await le.get({fs:e,gitdir:r});if(!s){if(s=await l.getall(`remote.${n}.fetch`),s.length===0)throw new Ln(n);s.unshift(`+HEAD:refs/remotes/${n}/HEAD`)}let u=tl.from(s),f=new Map,h=u.translate([...i.keys()]),p=[];for(let[g,v]of u.translate([...o.keys()])){let _=u.translateOne(o.get(g));_&&(ur(_),p.push([v,`ref: ${_}`]))}let m=a?[...i.keys()].filter(g=>g.startsWith("refs/tags")&&!g.endsWith("^{}")):[];for(let[,g]of h)ur(g);for(let[g]of p)ur(g);if(m.forEach(ur),c){let g=await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"});await t.deleteRefs({fs:e,gitdir:r,refs:g.map(v=>`refs/tags/${v}`)})}for(let g of m)if(!await t.exists({fs:e,gitdir:r,ref:g})){let v=i.get(g);f.set(g,v)}for(let[g,v]of h){let _=i.get(g);f.set(v,_)}for(let[g,v]of p)f.set(g,v);let y=[];if(d){for(let g of u.localNamespaces()){let v=(await t.listRefs({fs:e,gitdir:r,filepath:g})).map(_=>`${g}/${_}`);for(let _ of v)f.has(_)||y.push(_)}y.length>0&&await t.deleteRefs({fs:e,gitdir:r,refs:y})}for(let[g,v]of f)await we(g,async()=>e.write(B(r,g),`${v.trim()}
`,"utf8"));return{pruned:y}}static async writeRef({fs:e,gitdir:r,ref:n,value:i}){if(ur(n),!i.match(/[0-9a-f]{40}/))throw new Ut(i);await we(n,async()=>e.write(B(r,n),`${i.trim()}
`,"utf8"))}static async writeSymbolicRef({fs:e,gitdir:r,ref:n,value:i}){ur(n),await we(n,async()=>e.write(B(r,n),`ref: ${i.trim()}
`,"utf8"))}static async deleteRef({fs:e,gitdir:r,ref:n}){return t.deleteRefs({fs:e,gitdir:r,refs:[n]})}static async deleteRefs({fs:e,gitdir:r,refs:n}){n.forEach(ur),await Promise.all(n.map(s=>e.rm(B(r,s))));let i=await we("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"})),o=lo.from(i),a=o.refs.size;for(let s of n)o.refs.has(s)&&o.delete(s);o.refs.size<a&&(i=o.toString(),await we("packed-refs",async()=>e.write(`${r}/packed-refs`,i,{encoding:"utf8"})))}static async resolve({fs:e,gitdir:r,ref:n,depth:i=void 0,visited:o=new Set}){if(i!==void 0&&(i--,i===-1))return n;if(n.startsWith("ref: "))return n=n.slice(5),t.resolve({fs:e,gitdir:r,ref:n,depth:i,visited:o});if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let a=await t.packedRefs({fs:e,gitdir:r}),s=$n(n).filter(d=>!il.includes(d));for(let d of s){let c=await we(d,async()=>await e.read(`${r}/${d}`,{encoding:"utf8"})||a.get(d));if(c){if(o.has(d))throw new G(`Circular reference detected while resolving ref "${d}"`);return o.add(d),t.resolve({fs:e,gitdir:r,ref:c.trim(),depth:i,visited:o})}}throw new Q(n)}static async isUnbornBranch({fs:e,gitdir:r,ref:n}){let i;try{i=await t.resolve({fs:e,gitdir:r,ref:"HEAD",depth:2})}catch{return!1}return i.startsWith("refs/heads/")?n==="HEAD"||$n(n).includes(i):!1}static async exists({fs:e,gitdir:r,ref:n}){try{return await t.expand({fs:e,gitdir:r,ref:n}),!0}catch{return!1}}static async expand({fs:e,gitdir:r,ref:n}){if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let i=await t.packedRefs({fs:e,gitdir:r}),o=$n(n).filter(a=>!il.includes(a));for(let a of o)if(await we(a,async()=>e.exists(`${r}/${a}`))||i.has(a))return a;throw new Q(n)}static async expandAgainstMap({ref:e,map:r}){let n=$n(e);for(let i of n)if(await r.has(i))return i;throw new Q(e)}static resolveAgainstMap({ref:e,fullref:r=e,depth:n=void 0,map:i}){if(n!==void 0&&(n--,n===-1))return{fullref:r,oid:e};if(e.startsWith("ref: "))return e=e.slice(5),t.resolveAgainstMap({ref:e,fullref:r,depth:n,map:i});if(e.length===40&&/[0-9a-f]{40}/.test(e))return{fullref:r,oid:e};let o=$n(e);for(let a of o){let s=i.get(a);if(s)return t.resolveAgainstMap({ref:s.trim(),fullref:a,depth:n,map:i})}throw new Q(e)}static async packedRefs({fs:e,gitdir:r}){let n=await we("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"}));return lo.from(n).refs}static async listRefs({fs:e,gitdir:r,filepath:n}){let i=t.packedRefs({fs:e,gitdir:r}),o=null;try{o=await e.readdirDeep(`${r}/${n}`),o=o.map(a=>a.replace(`${r}/${n}/`,""))}catch{o=[]}for(let a of(await i).keys())a.startsWith(n)&&(a=a.replace(n+"/",""),o.includes(a)||o.push(a));return o.sort(Ox),o}static async listBranches({fs:e,gitdir:r,remote:n}){return n?t.listRefs({fs:e,gitdir:r,filepath:`refs/remotes/${n}`}):t.listRefs({fs:e,gitdir:r,filepath:"refs/heads"})}static async listTags({fs:e,gitdir:r}){return(await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"})).filter(i=>!i.endsWith("^{}"))}};function Vx(t,e){return bo(jh(t),jh(e))}function jh(t){return t.mode==="040000"?t.path+"/":t.path}function bp(t){switch(t){case"040000":return"tree";case"100644":return"blob";case"100755":return"blob";case"120000":return"blob";case"160000":return"commit"}throw new G(`Unexpected GitTree entry mode: ${t}`)}function Kx(t){let e=[],r=0;for(;r<t.length;){let n=t.indexOf(32,r);if(n===-1)throw new G(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next space character.`);let i=t.indexOf(0,r);if(i===-1)throw new G(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next null character.`);let o=t.slice(r,n).toString("utf8");o==="40000"&&(o="040000");let a=bp(o),s=t.slice(n+1,i).toString("utf8"),d=s.replace(/[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/g,""),l=d.split(":")[0].toLowerCase().replace(/[. ]+$/,"");if(s.includes("\\")||s.includes("/")||d==="."||d===".."||l===".git"||/^\.?git~[1-9]$/.test(l))throw new pr(s);let u=t.slice(i+1,i+21).toString("hex");r=i+21,e.push({mode:o,path:s,oid:u,type:a})}return e}function Xx(t){if(typeof t=="number"&&(t=t.toString(8)),t.match(/^0?4.*/))return"040000";if(t.match(/^1006.*/))return"100644";if(t.match(/^1007.*/))return"100755";if(t.match(/^120.*/))return"120000";if(t.match(/^160.*/))return"160000";throw new G(`Could not understand file mode: ${t}`)}function Yx(t){return!t.oid&&t.sha&&(t.oid=t.sha),t.mode=Xx(t.mode),t.type||(t.type=bp(t.mode)),t}var Oe=class t{constructor(e){if(Buffer.isBuffer(e))this._entries=Kx(e);else if(Array.isArray(e))this._entries=e.map(Yx);else throw new G("invalid type passed to GitTree constructor");this._entries.sort(mp)}static from(e){return new t(e)}render(){return this._entries.map(e=>`${e.mode} ${e.type} ${e.oid}    ${e.path}`).join(`
`)}toObject(){let e=[...this._entries];return e.sort(Vx),Buffer.concat(e.map(r=>{let n=Buffer.from(r.mode.replace(/^0/,"")),i=Buffer.from(" "),o=Buffer.from(r.path,"utf8"),a=Buffer.from([0]),s=Buffer.from(r.oid,"hex");return Buffer.concat([n,i,o,a,s])}))}entries(){return this._entries}*[Symbol.iterator](){for(let e of this._entries)yield e}},Gt=class{static wrap({type:e,object:r}){let n=`${e} ${r.length}\0`,i=n.length,o=i+r.length,a=new Uint8Array(o);for(let s=0;s<i;s++)a[s]=n.charCodeAt(s);return a.set(r,i),a}static unwrap(e){let r=e.indexOf(32),n=e.indexOf(0),i=e.slice(0,r).toString("utf8"),o=e.slice(r+1,n).toString("utf8"),a=e.length-(n+1);if(parseInt(o)!==a)throw new G(`Length mismatch: expected ${o} bytes but got ${a} instead.`);return{type:i,object:Buffer.from(e.slice(n+1))}}};async function vp({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`,i=await t.read(`${e}/${n}`);return i?{object:i,format:"deflated",source:n}:null}function Jx(t,e){let r=new Je(t),n=Wh(r);if(n!==e.byteLength)throw new G(`applyDelta expected source buffer to be ${n} bytes but the provided buffer was ${e.length} bytes`);let i=Wh(r),o,a=Zh(r,e);if(a.byteLength===i)o=a;else{let s=[a],d=a.byteLength;for(;!r.eof();){let c=Zh(r,e);s.push(c),d+=c.byteLength}if(i!==d)throw new G(`applyDelta expected target buffer to be ${i} bytes but the resulting buffer was ${d} bytes`);o=Buffer.concat(s,i)}return o}function Wh(t){let e=0,r=0,n=null;do n=t.readUInt8(),e|=(n&127)<<r,r+=7;while(n&128);return e}function qh(t,e,r){let n=0,i=0;for(;r--;)e&1&&(n|=t.readUInt8()<<i),e>>=1,i+=8;return n}function Zh(t,e){let r=t.readUInt8(),n=128,i=15,o=112;if(r&n){let a=qh(t,r&i,4),s=qh(t,(r&o)>>4,3);return s===0&&(s=65536),e.slice(a,a+s)}else return t.slice(r)}function Qx(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function xp(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:Qx(t)}var uo=class{constructor(e){if(typeof Buffer>"u")throw new Error("Missing Buffer dependency");this.stream=xp(e),this.buffer=null,this.cursor=0,this.undoCursor=0,this.started=!1,this._ended=!1,this._discardedBytes=0}eof(){return this._ended&&this.cursor===this.buffer.length}tell(){return this._discardedBytes+this.cursor}async byte(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(1),this.buffer[this.undoCursor]}async chunk(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(this.buffer.length),this.buffer.slice(this.undoCursor,this.cursor)}async read(e){if(!this.eof())return this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e),this.buffer.slice(this.undoCursor,this.cursor)}async skip(e){this.eof()||(this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e))}async undo(){this.cursor=this.undoCursor}async _next(){this.started=!0;let{done:e,value:r}=await this.stream.next();return e&&(this._ended=!0,!r)?Buffer.alloc(0):(r&&(r=Buffer.from(r)),r)}_trim(){this.buffer=this.buffer.slice(this.undoCursor),this.cursor-=this.undoCursor,this._discardedBytes+=this.undoCursor,this.undoCursor=0}_moveCursor(e){this.undoCursor=this.cursor,this.cursor+=e,this.cursor>this.buffer.length&&(this.cursor=this.buffer.length)}async _accumulate(e){if(this._ended)return;let r=[this.buffer];for(;this.cursor+e>e1(r);){let n=await this._next();if(this._ended)break;r.push(n)}this.buffer=Buffer.concat(r)}async _loadnext(){this._discardedBytes+=this.buffer.length,this.undoCursor=0,this.cursor=0,this.buffer=await this._next()}async _init(){this.buffer=await this._next()}};function e1(t){return t.reduce((e,r)=>e+r.length,0)}async function t1(t,e){let r=new uo(t),n=await r.read(4);if(n=n.toString("utf8"),n!=="PACK")throw new G(`Invalid PACK header '${n}'`);let i=await r.read(4);if(i=i.readUInt32BE(0),i!==2)throw new G(`Invalid packfile version: ${i}`);let o=await r.read(4);if(o=o.readUInt32BE(0),!(o<1))for(;!r.eof()&&o--;){let a=r.tell(),{type:s,length:d,ofs:c,reference:l}=await r1(r),u=new yo.default.Inflate;for(;!u.result;){let f=await r.chunk();if(!f)break;if(u.push(f,!1),u.err)throw new G(`Pako error: ${u.msg}`);if(u.result){if(u.result.length!==d)throw new G("Inflated object size is different from that stated in packfile.");await r.undo(),await r.read(f.length-u.strm.avail_in);let h=r.tell();await e({data:u.result,type:s,num:o,offset:a,end:h,reference:l,ofs:c})}}}}async function r1(t){let e=await t.byte(),r=e>>4&7,n=e&15;if(e&128){let a=4;do e=await t.byte(),n|=(e&127)<<a,a+=7;while(e&128)}let i,o;if(r===6){let a=0;i=0;let s=[];do e=await t.byte(),i|=(e&127)<<a,a+=7,s.push(e);while(e&128);o=Buffer.from(s)}return r===7&&(o=await t.read(20)),{type:r,length:n,ofs:i,reference:o}}var qs=!1;async function _p(t){return qs===null&&(qs=i1()),qs?n1(t):yo.default.inflate(t)}async function n1(t){let e=new DecompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function i1(){try{if(new DecompressionStream("deflate"))return!0}catch{}return!1}function o1(t){let e=[],r=0,n=0;do{r=t.readUInt8();let i=r&127;e.push(i),n=r&128}while(n);return e.reduce((i,o)=>i+1<<7|o,-1)}function a1(t,e){let r=e,n=4,i=null;do i=t.readUInt8(),r|=(i&127)<<n,n+=7;while(i&128);return r}var Dn=class t{constructor(e){Object.assign(this,e),this.offsetCache={}}static async fromIdx({idx:e,getExternalRefDelta:r}){let n=new Je(e);if(n.slice(4).toString("hex")!=="ff744f63")return;let o=n.readUInt32BE();if(o!==2)throw new G(`Unable to read version ${o} packfile IDX. (Only version 2 supported)`);if(e.byteLength>2048*1024*1024)throw new G("To keep implementation simple, I haven't implemented the layer 5 feature needed to support packfiles > 2GB in size.");n.seek(n.tell()+1020);let a=n.readUInt32BE(),s=[];for(let l=0;l<a;l++){let u=n.slice(20).toString("hex");s[l]=u}n.seek(n.tell()+4*a);let d=new Map;for(let l=0;l<a;l++)d.set(s[l],n.readUInt32BE());let c=n.slice(20).toString("hex");return new t({hashes:s,crcs:{},offsets:d,packfileSha:c,getExternalRefDelta:r})}static async fromPack({pack:e,getExternalRefDelta:r,onProgress:n}){let i={1:"commit",2:"tree",3:"blob",4:"tag",6:"ofs-delta",7:"ref-delta"},o={},a=e.slice(-20).toString("hex"),s=[],d={},c=new Map,l=null,u=null;await t1([e],async({data:y,type:g,reference:v,offset:_,num:T})=>{l===null&&(l=T);let C=Math.floor((l-T)*100/l);C!==u&&n&&await n({phase:"Receiving objects",loaded:l-T,total:l}),u=C,g=i[g],["commit","tree","blob","tag"].includes(g)?o[_]={type:g,offset:_}:g==="ofs-delta"?o[_]={type:g,offset:_}:g==="ref-delta"&&(o[_]={type:g,offset:_})});let f=Object.keys(o).map(Number);for(let[y,g]of f.entries()){let v=y+1===f.length?e.byteLength-20:f[y+1],_=o[g],T=fp.default.buf(e.slice(g,v))>>>0;_.end=v,_.crc=T}let h=new t({pack:Promise.resolve(e),packfileSha:a,crcs:d,hashes:s,offsets:c,getExternalRefDelta:r});u=null;let p=0,m=[0,0,0,0,0,0,0,0,0,0,0,0];for(let y in o){y=Number(y);let g=Math.floor(p*100/l);g!==u&&n&&await n({phase:"Resolving deltas",loaded:p,total:l}),p++,u=g;let v=o[y];if(!v.oid)try{h.readDepth=0,h.externalReadDepth=0;let{type:_,object:T}=await h.readSlice({start:y});m[h.readDepth]+=1;let C=await yt(Gt.wrap({type:_,object:T}));v.oid=C,s.push(C),c.set(C,y),d[C]=v.crc}catch{continue}}return s.sort(),h}async toBuffer(){let e=[],r=(c,l)=>{e.push(Buffer.from(c,l))};r("ff744f63","hex"),r("00000002","hex");let n=new Je(Buffer.alloc(256*4));for(let c=0;c<256;c++){let l=0;for(let u of this.hashes)parseInt(u.slice(0,2),16)<=c&&l++;n.writeUInt32BE(l)}e.push(n.buffer);for(let c of this.hashes)r(c,"hex");let i=new Je(Buffer.alloc(this.hashes.length*4));for(let c of this.hashes)i.writeUInt32BE(this.crcs[c]);e.push(i.buffer);let o=new Je(Buffer.alloc(this.hashes.length*4));for(let c of this.hashes)o.writeUInt32BE(this.offsets.get(c));e.push(o.buffer),r(this.packfileSha,"hex");let a=Buffer.concat(e),s=await yt(a),d=Buffer.alloc(20);return d.write(s,"hex"),Buffer.concat([a,d])}async load({pack:e}){this.pack=e}async unload(){this.pack=null}async read({oid:e}){if(!this.offsets.get(e)){if(this.getExternalRefDelta)return this.externalReadDepth++,this.getExternalRefDelta(e);throw new G(`Could not read object ${e} from packfile`)}let r=this.offsets.get(e);return this.readSlice({start:r})}async readSlice({start:e}){if(this.offsetCache[e])return Object.assign({},this.offsetCache[e]);this.readDepth++;let r={16:"commit",32:"tree",48:"blob",64:"tag",96:"ofs_delta",112:"ref_delta"},n=await this.pack;if(!n)throw new G("Could not read packfile data. The packfile may be missing, corrupted, or too large to read into memory.");let i=n.slice(e),o=new Je(i),a=o.readUInt8(),s=a&112,d=r[s];if(d===void 0)throw new G("Unrecognized type: 0b"+s.toString(2));let c=a&15,l=c;a&128&&(l=a1(o,c));let f=null,h=null;if(d==="ofs_delta"){let m=o1(o),y=e-m;({object:f,type:d}=await this.readSlice({start:y}))}if(d==="ref_delta"){let m=o.slice(20).toString("hex");({object:f,type:d}=await this.read({oid:m}))}let p=i.slice(o.tell());if(h=Buffer.from(await _p(p)),h.byteLength!==l)throw new G(`Packfile told us object would have length ${l} but it had length ${h.byteLength}`);return f&&(h=Buffer.from(Jx(h,f))),this.readDepth>3&&(this.offsetCache[e]={type:d,object:h}),{type:d,format:"content",object:h}}},oo=Symbol("PackfileCache");async function s1({fs:t,filename:e,getExternalRefDelta:r,emitter:n,emitterPrefix:i}){let o=await t.read(e);return Dn.fromIdx({idx:o,getExternalRefDelta:r})}function hl({fs:t,cache:e,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:o}){e[oo]||(e[oo]=new Map);let a=e[oo].get(r);return a||(a=s1({fs:t,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:o}),e[oo].set(r,a)),a}async function l1(t,{start:e=0,end:r=t.length}={}){return yt(t.subarray(e,r))}async function c1({fs:t,cache:e,gitdir:r,oid:n,format:i="content",getExternalRefDelta:o}){let a=await t.readdir(B(r,"objects/pack"));a=a.filter(s=>s.endsWith(".idx"));for(let s of a){let d=`${r}/objects/pack/${s}`,c=await hl({fs:t,cache:e,filename:d,getExternalRefDelta:o});if(c.error)throw new G(c.error);if(c.offsets.has(n)){let l=d.replace(/idx$/,"pack");c.pack||(c.pack=t.read(l));let u=await c.pack;if(!u)throw c.pack=null,new G(`Could not read packfile at ${l}. The file may be missing, corrupted, or too large to read into memory.`);if(!c._checksumVerified){let h=c.packfileSha,p=u.subarray(-20),m=Array.from(p).map(g=>g.toString(16).padStart(2,"0")).join("");if(m!==h)throw new G(`Packfile trailer mismatch: expected ${h}, got ${m}. The packfile may be corrupted.`);let y=await l1(u,{start:0,end:u.length-20});if(y!==h)throw new G(`Packfile payload corrupted: calculated ${y} but expected ${h}. The packfile may have been tampered with.`);c._checksumVerified=!0}let f=await c.read({oid:n,getExternalRefDelta:o});return f.format="content",f.source=`objects/pack/${s.replace(/idx$/,"pack")}`,f}}return null}async function ie({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){if(!["deflated","wrapped","content"].includes(i))throw new G(`invalid requested format "${i}"`);let o=l=>ie({fs:t,cache:e,gitdir:r,oid:l}),a;if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904"&&(a={format:"wrapped",object:Buffer.from("tree 0\0")}),a||(a=await vp({fs:t,gitdir:r,oid:n})),!a){if(a=await c1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:o}),!a)throw new Q(n);return a}if(i==="deflated"||(a.format==="deflated"&&(a.object=Buffer.from(await _p(a.object)),a.format="wrapped"),i==="wrapped"))return a;let s=await yt(a.object);if(s!==n)throw new G(`SHA check failed! Expected ${n}, computed ${s}`);let{object:d,type:c}=Gt.unwrap(a.object);return a.type=c,a.object=d,a.format="content",a}var Qe=class t extends W{constructor(e,r,n=!0){super(`Failed to create ${e} at ${r} because it already exists.${n?` (Hint: use 'force: true' parameter to overwrite existing ${e}.)`:""}`),this.code=this.name=t.code,this.data={noun:e,where:r,canForce:n}}};Qe.code="AlreadyExistsError";var Hn=class t extends W{constructor(e,r,n){super(`Found multiple ${e} matching "${r}" (${n.join(", ")}). Use a longer abbreviation length to disambiguate them.`),this.code=this.name=t.code,this.data={nouns:e,short:r,matches:n}}};Hn.code="AmbiguousError";var Un=class t extends W{constructor(e){super(`Your local changes to the following files would be overwritten by checkout: ${e.join(", ")}`),this.code=this.name=t.code,this.data={filepaths:e}}};Un.code="CheckoutConflictError";var Gn=class t extends W{constructor(e,r){super(`Cannot cherry-pick merge commit ${e}. Merge commits have ${r} parents and require specifying which parent to use as the base.`),this.code=this.name=t.code,this.data={oid:e,parentCount:r}}};Gn.code="CherryPickMergeCommitError";var zn=class t extends W{constructor(e){super(`Cannot cherry-pick root commit ${e}. Root commits have no parents.`),this.code=this.name=t.code,this.data={oid:e}}};zn.code="CherryPickRootCommitError";var jn=class t extends W{constructor(e,r){super(`Failed to checkout "${e}" because commit ${r} is not available locally. Do a git fetch to make the branch available locally.`),this.code=this.name=t.code,this.data={ref:e,oid:r}}};jn.code="CommitNotFetchedError";var Wn=class t extends W{constructor(){super("Cannot create an empty commit when disallowEmpty is true."),this.code=this.name=t.code,this.data={}}};Wn.code="EmptyCommitError";var qn=class t extends W{constructor(){super("Empty response from git server."),this.code=this.name=t.code,this.data={}}};qn.code="EmptyServerResponseError";var Zn=class t extends W{constructor(){super("A simple fast-forward merge was not possible."),this.code=this.name=t.code,this.data={}}};Zn.code="FastForwardError";var Vn=class t extends W{constructor(e,r){super(`One or more branches were not updated: ${e}`),this.code=this.name=t.code,this.data={prettyDetails:e,result:r}}};Vn.code="GitPushError";var Yr=class t extends W{constructor(e,r,n){super(`HTTP Error: ${e} ${r}`),this.code=this.name=t.code,this.data={statusCode:e,statusMessage:r,response:n}}};Yr.code="HttpError";var zt=class t extends W{constructor(e){let r="invalid filepath";e==="leading-slash"||e==="trailing-slash"?r='"filepath" parameter should not include leading or trailing directory separators because these can cause problems on some platforms.':e==="directory"&&(r='"filepath" should not be a directory.'),super(r),this.code=this.name=t.code,this.data={reason:e}}};zt.code="InvalidFilepathError";var Kn=class t extends W{constructor(e){super(`Maximum search depth of ${e} exceeded.`),this.code=this.name=t.code,this.data={depth:e}}};Kn.code="MaxDepthError";var Jr=class t extends W{constructor(){super("Merges with conflicts are not supported yet."),this.code=this.name=t.code,this.data={}}};Jr.code="MergeNotSupportedError";var gr=class t extends W{constructor(e,r,n,i){super(`Automatic merge failed with one or more merge conflicts in the following files: ${e.toString()}. Fix conflicts then commit the result.`),this.code=this.name=t.code,this.data={filepaths:e,bothModified:r,deleteByUs:n,deleteByTheirs:i}}};gr.code="MergeConflictError";var _e=class t extends W{constructor(e){super(`No name was provided for ${e} in the argument or in the .git/config file.`),this.code=this.name=t.code,this.data={role:e}}};_e.code="MissingNameError";var Be=class t extends W{constructor(e){super(`The function requires a "${e}" parameter but none was provided.`),this.code=this.name=t.code,this.data={parameter:e}}};Be.code="MissingParameterError";var wr=class t extends W{constructor(e){super('There are multiple errors that were thrown by the method. Please refer to the "errors" property to see more'),this.code=this.name=t.code,this.data={errors:e},this.errors=e}};wr.code="MultipleGitError";var yr=class t extends W{constructor(e,r){super(`Expected "${e}" but received "${r}".`),this.code=this.name=t.code,this.data={expected:e,actual:r}}};yr.code="ParseError";var Qr=class t extends W{constructor(e){let r="";e==="not-fast-forward"?r=" because it was not a simple fast-forward":e==="tag-exists"&&(r=" because tag already exists"),super(`Push rejected${r}. Use "force: true" to override.`),this.code=this.name=t.code,this.data={reason:e}}};Qr.code="PushRejectedError";var Dt=class t extends W{constructor(e,r){super(`Remote does not support the "${e}" so the "${r}" parameter cannot be used.`),this.code=this.name=t.code,this.data={capability:e,parameter:r}}};Dt.code="RemoteCapabilityError";var Xn=class t extends W{constructor(e,r){super(`Remote did not reply using the "smart" HTTP protocol. Expected "001e# service=git-upload-pack" but received: ${e}`),this.code=this.name=t.code,this.data={preview:e,response:r}}};Xn.code="SmartHttpError";var Yn=class t extends W{constructor(e,r,n){super(`Git remote "${e}" uses an unrecognized transport protocol: "${r}"`),this.code=this.name=t.code,this.data={url:e,transport:r,suggestion:n}}};Yn.code="UnknownTransportError";var Jn=class t extends W{constructor(e){super(`Cannot parse remote URL: "${e}"`),this.code=this.name=t.code,this.data={url:e}}};Jn.code="UrlParseError";var en=class t extends W{constructor(){super("The operation was canceled."),this.code=this.name=t.code,this.data={}}};en.code="UserCanceledError";var Qn=class t extends W{constructor(e){super(`Could not merge index: Entry for '${e}' is not up to date. Either reset the index entry to HEAD, or stage your unstaged changes.`),this.code=this.name=t.code,this.data={filepath:e}}};Qn.code="IndexResetError";var ei=class t extends W{constructor(e){super(`"${e}" does not point to any commit. You're maybe working on a repository with no commits yet. `),this.code=this.name=t.code,this.data={ref:e}}};ei.code="NoCommitError";var Ep=Object.freeze({__proto__:null,AlreadyExistsError:Qe,AmbiguousError:Hn,CheckoutConflictError:Un,CherryPickMergeCommitError:Gn,CherryPickRootCommitError:zn,CommitNotFetchedError:jn,EmptyCommitError:Wn,EmptyServerResponseError:qn,FastForwardError:Zn,GitPushError:Vn,HttpError:Yr,InternalError:G,InvalidFilepathError:zt,InvalidOidError:Ut,InvalidRefNameError:De,MaxDepthError:Kn,MergeNotSupportedError:Jr,MergeConflictError:gr,MissingNameError:_e,MissingParameterError:Be,MultipleGitError:wr,NoRefspecError:Ln,NotFoundError:Q,ObjectTypeError:Ee,ParseError:yr,PushRejectedError:Qr,RemoteCapabilityError:Dt,SmartHttpError:Xn,UnknownTransportError:Yn,UnsafeFilepathError:pr,UrlParseError:Jn,UserCanceledError:en,UnmergedPathsError:Fn,IndexResetError:Qn,NoCommitError:ei});function ol({name:t,email:e,timestamp:r,timezoneOffset:n}){return n=d1(n),`${t} <${e}> ${r} ${n}`}function d1(t){let e=u1(f1(t));t=Math.abs(t);let r=Math.floor(t/60);t-=r*60;let n=String(r),i=String(t);return n.length<2&&(n="0"+n),i.length<2&&(i="0"+i),(e===-1?"-":"+")+n+i}function u1(t){return Math.sign(t)||(Object.is(t,-0)?-1:1)}function f1(t){return t===0?t:-t}function St(t){return t=t.replace(/\r/g,""),t=t.replace(/^\n+/,""),t=t.replace(/\n+$/,"")+`
`,t}function fo(t){let[,e,r,n,i]=t.match(/^(.*) <(.*)> (.*) (.*)$/);return{name:e,email:r,timestamp:Number(n),timezoneOffset:h1(i)}}function h1(t){let[,e,r,n]=t.match(/(\+|-)(\d\d)(\d\d)/);return n=(e==="+"?1:-1)*(Number(r)*60+Number(n)),p1(n)}function p1(t){return t===0?t:-t}var He=class t{constructor(e){if(typeof e=="string")this._tag=e;else if(Buffer.isBuffer(e))this._tag=e.toString("utf8");else if(typeof e=="object")this._tag=t.render(e);else throw new G("invalid type passed to GitAnnotatedTag constructor")}static from(e){return new t(e)}static render(e){return`object ${e.object}
type ${e.type}
tag ${e.tag}
tagger ${ol(e.tagger)}

${e.message}
${e.gpgsig?e.gpgsig:""}`}justHeaders(){return this._tag.slice(0,this._tag.indexOf(`

`))}message(){let e=this.withoutSignature();return e.slice(e.indexOf(`

`)+2)}parse(){return Object.assign(this.headers(),{message:this.message(),gpgsig:this.gpgsig()})}render(){return this._tag}headers(){let e=this.justHeaders().split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={};for(let i of r){let o=i.slice(0,i.indexOf(" ")),a=i.slice(i.indexOf(" ")+1);Array.isArray(n[o])?n[o].push(a):n[o]=a}return n.tagger&&(n.tagger=fo(n.tagger)),n.committer&&(n.committer=fo(n.committer)),n}withoutSignature(){let e=St(this._tag);return e.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1?e:e.slice(0,e.lastIndexOf(`
-----BEGIN PGP SIGNATURE-----`))}gpgsig(){if(this._tag.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1)return;let e=this._tag.slice(this._tag.indexOf("-----BEGIN PGP SIGNATURE-----"),this._tag.indexOf("-----END PGP SIGNATURE-----")+27);return St(e)}payload(){return this.withoutSignature()+`
`}toObject(){return Buffer.from(this._tag,"utf8")}static async sign(e,r,n){let i=e.payload(),{signature:o}=await r({payload:i,secretKey:n});o=St(o);let a=i+o;return t.from(a)}};function Zs(t){return t.trim().split(`
`).map(e=>" "+e).join(`
`)+`
`}function m1(t){return t.split(`
`).map(e=>e.replace(/^ /,"")).join(`
`)}var Pe=class t{constructor(e){if(typeof e=="string")this._commit=e;else if(Buffer.isBuffer(e))this._commit=e.toString("utf8");else if(typeof e=="object")this._commit=t.render(e);else throw new G("invalid type passed to GitCommit constructor")}static fromPayloadSignature({payload:e,signature:r}){let n=t.justHeaders(e),i=t.justMessage(e),o=St(n+`
gpgsig`+Zs(r)+`
`+i);return new t(o)}static from(e){return new t(e)}toObject(){return Buffer.from(this._commit,"utf8")}headers(){return this.parseHeaders()}message(){return t.justMessage(this._commit)}parse(){return Object.assign({message:this.message()},this.headers())}static justMessage(e){return St(e.slice(e.indexOf(`

`)+2))}static justHeaders(e){return e.slice(0,e.indexOf(`

`))}parseHeaders(){let e=t.justHeaders(this._commit).split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={parent:[]};for(let i of r){let o=i.slice(0,i.indexOf(" ")),a=i.slice(i.indexOf(" ")+1);Array.isArray(n[o])?n[o].push(a):n[o]=a}return n.author&&(n.author=fo(n.author)),n.committer&&(n.committer=fo(n.committer)),n}static renderHeaders(e){let r="";if(e.tree?r+=`tree ${e.tree}
`:r+=`tree 4b825dc642cb6eb9a060e54bf8d69288fbee4904
`,e.parent){if(e.parent.length===void 0)throw new G("commit 'parent' property should be an array");for(let o of e.parent)r+=`parent ${o}
`}let n=e.author;r+=`author ${ol(n)}
`;let i=e.committer||e.author;return r+=`committer ${ol(i)}
`,e.gpgsig&&(r+="gpgsig"+Zs(e.gpgsig)),r}static render(e){return t.renderHeaders(e)+`
`+St(e.message)}render(){return this._commit}withoutSignature(){let e=St(this._commit);if(e.indexOf(`
gpgsig`)===-1)return e;let r=e.slice(0,e.indexOf(`
gpgsig`)),n=e.slice(e.indexOf(`-----END PGP SIGNATURE-----
`)+28);return St(r+`
`+n)}isolateSignature(){let e=this._commit.slice(this._commit.indexOf("-----BEGIN PGP SIGNATURE-----"),this._commit.indexOf("-----END PGP SIGNATURE-----")+27);return m1(e)}static async sign(e,r,n){let i=e.withoutSignature(),o=t.justMessage(e._commit),{signature:a}=await r({payload:i,secretKey:n});a=St(a);let d=t.justHeaders(e._commit)+`
gpgsig`+Zs(a)+`
`+o;return t.from(d)}};async function tn({fs:t,cache:e,gitdir:r,oid:n}){if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904")return{tree:Oe.from([]),oid:n};let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=He.from(o).parse().object,tn({fs:t,cache:e,gitdir:r,oid:n});if(i==="commit")return n=Pe.from(o).parse().tree,tn({fs:t,cache:e,gitdir:r,oid:n});if(i!=="tree")throw new Ee(n,i,"tree");return{tree:Oe.from(o),oid:n}}var al=class{constructor({fs:e,gitdir:r,ref:n,cache:i}){this.fs=e,this.cache=i,this.gitdir=r,this.mapPromise=(async()=>{let a=new Map,s;try{s=await M.resolve({fs:e,gitdir:r,ref:n})}catch(c){if(c instanceof Q&&await M.isUnbornBranch({fs:e,gitdir:r,ref:n}))s="4b825dc642cb6eb9a060e54bf8d69288fbee4904";else throw c}let d=await tn({fs:e,cache:this.cache,gitdir:r,oid:s});return d.type="tree",d.mode="40000",a.set(".",d),a})();let o=this;this.ConstructEntry=class{constructor(s){this._fullpath=s,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return o.type(this)}async mode(){return o.mode(this)}async stat(){return o.stat(this)}async content(){return o.content(this)}async oid(){return o.oid(this)}}}async readdir(e){let r=e._fullpath,{fs:n,cache:i,gitdir:o}=this,a=await this.mapPromise,s=a.get(r);if(!s)throw new Error(`No obj for ${r}`);let d=s.oid;if(!d)throw new Error(`No oid for obj ${JSON.stringify(s)}`);if(s.type!=="tree")return null;let{type:c,object:l}=await ie({fs:n,cache:i,gitdir:o,oid:d});if(c!==s.type)throw new Ee(d,c,s.type);let u=Oe.from(l);for(let f of u)a.set(B(r,f.path),f);return u.entries().map(f=>B(r,f.path))}async type(e){if(e._type===!1){let r=await this.mapPromise,{type:n}=r.get(e._fullpath);e._type=n}return e._type}async mode(e){if(e._mode===!1){let r=await this.mapPromise,{mode:n}=r.get(e._fullpath);e._mode=gp(parseInt(n,8))}return e._mode}async stat(e){}async content(e){if(e._content===!1){let r=await this.mapPromise,{fs:n,cache:i,gitdir:o}=this,s=r.get(e._fullpath).oid,{type:d,object:c}=await ie({fs:n,cache:i,gitdir:o,oid:s});d!=="blob"?e._content=void 0:e._content=new Uint8Array(c)}return e._content}async oid(e){if(e._oid===!1){let n=(await this.mapPromise).get(e._fullpath);e._oid=n.oid}return e._oid}};function ye({ref:t="HEAD"}={}){let e=Object.create(null);return Object.defineProperty(e,vo,{value:function({fs:r,gitdir:n,cache:i}){return new al({fs:r,gitdir:n,ref:t,cache:i})}}),Object.freeze(e),e}var sl=class{constructor({fs:e,dir:r,gitdir:n,cache:i,refresh:o=!0}){this.fs=e,this.cache=i,this.dir=r,this.gitdir=n,this.refresh=o,this.config=null;let a=this;this.ConstructEntry=class{constructor(d){this._fullpath=d,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return a.type(this)}async mode(){return a.mode(this)}async stat(){return a.stat(this)}async content(){return a.content(this)}async oid(){return a.oid(this)}}}async readdir(e){if(await e.type()!=="tree")return null;let r=e._fullpath,{fs:n,dir:i}=this,o=await n.readdir(B(i,r));return o===null?null:o.map(a=>B(r,a))}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let{fs:r,dir:n}=this,i=await r.lstat(`${n}/${e._fullpath}`);if(!i)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let o=i.isDirectory()?"tree":"blob";o==="blob"&&!i.isFile()&&!i.isSymbolicLink()&&(o="special"),e._type=o,i=Kr(i),e._mode=i.mode,i.size===-1&&e._actualSize&&(i.size=e._actualSize),e._stat=i}return e._stat}async content(e){if(e._content===!1){let{fs:r,dir:n,gitdir:i}=this;if(await e.type()==="tree")e._content=void 0;else{let o;if(await e.mode()>>12===10)o=await r.readlink(`${n}/${e._fullpath}`);else{let s=await(await this._getGitConfig(r,i)).get("core.autocrlf");o=await r.read(`${n}/${e._fullpath}`,{autocrlf:s})}e._actualSize=o.length,e._stat&&e._stat.size===-1&&(e._stat.size=e._actualSize),e._content=new Uint8Array(o)}}return e._content}async oid(e){if(e._oid===!1){let r=this,{fs:n,gitdir:i,cache:o}=this,a;await de.acquire({fs:n,gitdir:i,cache:o},async function(s){let d=s.entriesMap.get(e._fullpath),c=await e.stat(),u=await(await r._getGitConfig(n,i)).get("core.filemode"),f=typeof process<"u"?process.platform!=="win32":!0;if(!d||ao(c,d,u,f)){let h=await e.content();h===void 0?a=void 0:(a=await yt(Gt.wrap({type:"blob",object:h})),r.refresh&&d&&a===d.oid&&(!u||c.mode===d.mode)&&ao(c,d,u,f)&&s.insert({filepath:e._fullpath,stats:c,oid:a}))}else a=d.oid}),e._oid=a}return e._oid}async _getGitConfig(e,r){return this.config?this.config:(this.config=await le.get({fs:e,gitdir:r}),this.config)}};function on({refresh:t=!0}={}){let e=Object.create(null);return Object.defineProperty(e,vo,{value:function({fs:r,dir:n,gitdir:i,cache:o}){return new sl({fs:r,dir:n,gitdir:i,cache:o,refresh:t})}}),Object.freeze(e),e}function g1(t,e){let r=e-t;return Array.from({length:r},(n,i)=>t+i)}var kp=typeof Array.prototype.flat>"u"?t=>t.reduce((e,r)=>e.concat(r),[]):t=>t.flat(),ll=class{constructor(){this.value=null}consider(e){e!=null&&(this.value===null?this.value=e:e<this.value&&(this.value=e))}reset(){this.value=null}};function*w1(t){let e=new ll,r,n=[],i=t.length;for(let o=0;o<i;o++)n[o]=t[o].next().value,n[o]!==void 0&&e.consider(n[o]);if(e.value!==null)for(;;){let o=[];r=e.value,e.reset();for(let a=0;a<i;a++)n[a]!==void 0&&n[a]===r?(o[a]=n[a],n[a]=t[a].next().value):o[a]=null,n[a]!==void 0&&e.consider(n[a]);if(yield o,e.value===null)return}}async function Tt({fs:t,cache:e,dir:r,gitdir:n,trees:i,map:o=async(d,c)=>c,reduce:a=async(d,c)=>{let l=kp(c);return d!==void 0&&l.unshift(d),l},iterate:s=(d,c)=>Promise.all([...c].map(d))}){let d=i.map(h=>h[vo]({fs:t,dir:r,gitdir:n,cache:e})),c=new Array(d.length).fill("."),l=g1(0,d.length),u=async h=>{l.forEach(y=>{let g=h[y];h[y]=g&&new d[y].ConstructEntry(g)});let m=(await Promise.all(l.map(y=>{let g=h[y];return g?d[y].readdir(g):[]}))).map(y=>(y===null?[]:y)[Symbol.iterator]());return{entries:h,children:w1(m)}},f=async h=>{let{entries:p,children:m}=await u(h),y=p.find(v=>v&&v._fullpath)._fullpath,g=await o(y,p);if(g!==null){let v=await s(f,m);return v=v.filter(_=>_!==void 0),a(g,v)}};return f(c)}async function Cp(t,e,r=10){try{await t(e)}catch(n){if(n===null||n.code==="EEXIST")return;if(n.code!=="ENOENT")throw n;let i=mr(e);if(i==="."||i==="/"||i===e)throw n;await Cp(t,i,r);for(let o=0;;o++)try{await t(e);return}catch(a){if(a===null||a.code==="EEXIST")return;if(a.code==="ENOENT"&&o<r){await new Promise(s=>setTimeout(s,0));continue}throw a}}}async function cl(t,e){let r=await t.readdir(e);r==null?await t.rm(e):r.length?await Promise.all(r.map(n=>{let i=B(e,n);return t.lstat(i).then(o=>{if(o)return o.isDirectory()?cl(t,i):t.rm(i)})})).then(()=>t.rmdir(e)):await t.rmdir(e)}function y1(t){return b1(t)&&Vh(t.then)&&Vh(t.catch)}function b1(t){return t&&typeof t=="object"}function Vh(t){return typeof t=="function"}function Kh(t){return y1((r=>{try{return r.readFile().catch(n=>n)}catch(n){return n}})(t))}var Xh=["readFile","writeFile","mkdir","rmdir","unlink","stat","lstat","readdir","readlink","symlink"];function Yh(t,e){if(Kh(e))for(let r of Xh)t[`_${r}`]=e[r].bind(e);else for(let r of Xh)t[`_${r}`]=(0,Mn.default)(e[r].bind(e));Kh(e)?(e.cp&&(t._cp=e.cp.bind(e)),e.rm?t._rm=e.rm.bind(e):e.rmdir.length>1?t._rm=e.rmdir.bind(e):t._rm=cl.bind(null,t)):(e.cp&&(t._cp=(0,Mn.default)(e.cp.bind(e))),e.rm?t._rm=(0,Mn.default)(e.rm.bind(e)):e.rmdir.length>2?t._rm=(0,Mn.default)(e.rmdir.bind(e)):t._rm=cl.bind(null,t))}var D=class{constructor(e){if(typeof e._original_unwrapped_fs<"u")return e;let r=Object.getOwnPropertyDescriptor(e,"promises");r&&r.enumerable?Yh(this,e.promises):Yh(this,e),this._original_unwrapped_fs=e}async exists(e,r={}){try{return await this._stat(e),!0}catch(n){if(n.code==="ENOENT"||n.code==="ENOTDIR"||(n.code||"").includes("ENS"))return!1;throw console.log('Unhandled error in "FileSystem.exists()" function',n),n}}async read(e,r={}){try{let n=await this._readFile(e,r);if(r.autocrlf==="true")try{n=new TextDecoder("utf8",{fatal:!0}).decode(n),n=n.replace(/\r\n/g,`
`),n=new TextEncoder().encode(n)}catch{}return typeof n!="string"&&(n=Buffer.from(n)),n}catch{return null}}async write(e,r,n={}){try{await this._writeFile(e,r,n)}catch{await this.mkdir(mr(e)),await this._writeFile(e,r,n)}}async mkdir(e){await Cp(this._mkdir,e)}async rm(e){try{await this._unlink(e)}catch(r){if(r.code!=="ENOENT")throw r}}async rmdir(e,r){try{r&&r.recursive?await this._rm(e,r):await this._rmdir(e)}catch(n){if(n.code!=="ENOENT")throw n}}async readdir(e){try{let r=await this._readdir(e);return r.sort(bo),r}catch(r){return r.code==="ENOTDIR"?null:[]}}async readdirDeep(e){let r=await this._readdir(e);return(await Promise.all(r.map(async i=>{let o=e+"/"+i;return(await this._stat(o)).isDirectory()?this.readdirDeep(o):o}))).reduce((i,o)=>i.concat(o),[])}async lstat(e){try{return await this._lstat(e)}catch(r){if(r.code==="ENOENT"||(r.code||"").includes("ENS"))return null;throw r}}async readlink(e,r={encoding:"buffer"}){try{let n=await this._readlink(e,r);return Buffer.isBuffer(n)?n:Buffer.from(n)}catch(n){if(n.code==="ENOENT"||(n.code||"").includes("ENS"))return null;throw n}}async writelink(e,r){return this._symlink(r.toString("utf8"),e)}};function S(t,e){if(e===void 0)throw new Be(t)}function v1(t){return t.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(t)}async function H({fsp:t,dotgit:e}){S("fsp",t),S("dotgit",e);let r=await t._stat(e).catch(()=>({isFile:()=>!1,isDirectory:()=>!1}));return r.isDirectory()?e:r.isFile()?t._readFile(e,"utf8").then(n=>n.trimRight().substr(8)).then(n=>v1(n)?n:B(mr(e),n)):e}async function ho(t,e){return!t&&!e?!1:t&&!e||!t&&e?!0:!(await t.type()==="tree"&&await e.type()==="tree"||await t.type()===await e.type()&&await t.mode()===await e.mode()&&await t.oid()===await e.oid())}async function Sp({fs:t,dir:e,gitdir:r=B(e,".git"),commit:n="HEAD",cache:i={}}){try{S("fs",t),S("dir",e),S("gitdir",r);let o=new D(t),a=[ye({ref:n}),on(),Ht()],s=[],d=await H({fsp:o,dotgit:r});await de.acquire({fs:o,gitdir:d,cache:i},async function(l){s=l.unmergedPaths});let c=await Tt({fs:o,cache:i,dir:e,gitdir:d,trees:a,map:async function(l,[u,f,h]){let p=!await ho(f,h),m=s.includes(l),y=!await ho(h,u);if(p||m)return u?{path:l,mode:await u.mode(),oid:await u.oid(),type:await u.type(),content:await u.content()}:void 0;if(y)return!1;throw new Qn(l)}});await de.acquire({fs:o,gitdir:d,cache:i},async function(l){for(let u of c)if(u!==!1){if(!u){await o.rmdir(`${e}/${u.path}`,{recursive:!0}),l.delete({filepath:u.path});continue}if(u.type==="blob"){let f=new TextDecoder().decode(u.content);await o.write(`${e}/${u.path}`,f,{mode:u.mode}),l.insert({filepath:u.path,oid:u.oid,stage:0})}}})}catch(o){throw o.caller="git.abortMerge",o}}var jt=class{static async isIgnored({fs:e,dir:r,gitdir:n=B(r,".git"),filepath:i}){if(so(i)===".git")return!0;if(i===".")return!1;let o="",a=B(n,"info","exclude");await e.exists(a)&&(o=await e.read(a,"utf8"));let s=[{gitignore:B(r,".gitignore"),filepath:i}],d=i.split("/").filter(Boolean);for(let l=1;l<d.length;l++){let u=d.slice(0,l).join("/"),f=d.slice(l).join("/");s.push({gitignore:B(r,u,".gitignore"),filepath:f})}let c=!1;for(let l of s){let u;try{u=await e.read(l.gitignore,"utf8")}catch(p){if(p.code==="NOENT")continue}let f=(0,hp.default)().add(o);f.add(u);let h=mr(l.filepath);if(h!=="."&&f.ignores(h))return!0;c?c=!f.test(l.filepath).unignored:c=f.test(l.filepath).ignored}return c}};async function x1({fs:t,gitdir:e,object:r,format:n,oid:i}){if(n!=="deflated")throw new G("GitObjectStoreLoose expects objects to write to be in deflated format");let o=`objects/${i.slice(0,2)}/${i.slice(2)}`,a=`${e}/${o}`;await t.exists(a)||await t.write(a,r)}var Vs=null;async function Tp(t){return Vs===null&&(Vs=E1()),Vs?_1(t):yo.default.deflate(t)}async function _1(t){let e=new CompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function E1(){try{return new CompressionStream("deflate").writable.close(),new Blob([]).stream().cancel(),!0}catch{return!1}}async function Ne({fs:t,gitdir:e,type:r,object:n,format:i="content",oid:o=void 0,dryRun:a=!1}){return i!=="deflated"&&(i!=="wrapped"&&(n=Gt.wrap({type:r,object:n})),o=await yt(n),n=Buffer.from(await Tp(n))),a||await x1({fs:t,gitdir:e,object:n,format:"deflated",oid:o}),o}function Ap(t){let e;for(;~(e=t.indexOf(92));)t[e]=47;return t}async function ni({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,cache:i={},force:o=!1,parallel:a=!0}){try{S("fs",t),S("dir",e),S("gitdir",r),S("filepath",n);let s=new D(t),d=await H({fsp:s,dotgit:r});await de.acquire({fs:s,gitdir:d,cache:i},async c=>{let u=await(await le.get({fs:s,gitdir:d})).get("core.autocrlf");return dl({dir:e,gitdir:d,fs:s,filepath:n,index:c,force:o,parallel:a,autocrlf:u})})}catch(s){throw s.caller="git.add",s}}function k1(t,e){if(t.has({filepath:e}))return!0;let r=`${e}/`;for(let n of t.entriesMap.keys())if(n.startsWith(r))return!0;return!1}async function dl({dir:t,gitdir:e,fs:r,filepath:n,index:i,force:o,parallel:a,autocrlf:s}){n=Array.isArray(n)?n:[n];let d=n.map(async f=>{if(!o&&!k1(i,f)&&await jt.isIgnored({fs:r,dir:t,gitdir:e,filepath:f}))return;let h=await r.lstat(B(t,f));if(!h)throw new Q(f);if(h.isDirectory()){let p=await r.readdir(B(t,f));if(a){let m=p.map(y=>dl({dir:t,gitdir:e,fs:r,filepath:[B(f,y)],index:i,force:o,parallel:a,autocrlf:s}));await Promise.all(m)}else for(let m of p)await dl({dir:t,gitdir:e,fs:r,filepath:[B(f,m)],index:i,force:o,parallel:a,autocrlf:s})}else{let p=h.isSymbolicLink()?await r.readlink(B(t,f)).then(Ap):await r.read(B(t,f),{autocrlf:s});if(p===null)throw new Q(f);let m=await Ne({fs:r,gitdir:e,type:"blob",object:p});i.insert({filepath:f,stats:h,oid:m})}}),c=await Promise.allSettled(d),l=c.filter(f=>f.status==="rejected").map(f=>f.reason);if(l.length>1)throw new wr(l);if(l.length===1)throw l[0];return c.filter(f=>f.status==="fulfilled"&&f.value).map(f=>f.value)}async function ti({fs:t,gitdir:e,path:r}){return(await le.get({fs:t,gitdir:e})).get(r)}function Ip(t,...e){for(let r of e)if(r)for(let n of Object.keys(r)){let i=r[n];i!==void 0&&(t[n]=i)}return t}async function Wt({fs:t,gitdir:e,author:r,commit:n}){let i=Math.floor(Date.now()/1e3),o={name:await ti({fs:t,gitdir:e,path:"user.name"}),email:await ti({fs:t,gitdir:e,path:"user.email"})||"",timestamp:i,timezoneOffset:new Date(i*1e3).getTimezoneOffset()},a=Ip({},o,n?n.author:void 0,r);if(a.name!==void 0)return a}async function br({fs:t,gitdir:e,author:r,committer:n,commit:i}){let o=Math.floor(Date.now()/1e3),a={name:await ti({fs:t,gitdir:e,path:"user.name"}),email:await ti({fs:t,gitdir:e,path:"user.email"})||"",timestamp:o,timezoneOffset:new Date(o*1e3).getTimezoneOffset()},s=Ip({},a,i?i.committer:void 0,r,n);if(s.name!==void 0)return s}async function Rp({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=He.from(o).parse().object,Rp({fs:t,cache:e,gitdir:r,oid:n});if(i!=="commit")throw new Ee(n,i,"commit");return{commit:Pe.from(o),oid:n}}async function wt({fs:t,cache:e,gitdir:r,oid:n}){let{commit:i,oid:o}=await Rp({fs:t,cache:e,gitdir:r,oid:n});return{oid:o,commit:i.parse(),payload:i.withoutSignature()}}var C1="4b825dc642cb6eb9a060e54bf8d69288fbee4904";async function ii({fs:t,cache:e,onSign:r,gitdir:n,message:i,author:o,committer:a,signingKey:s,amend:d=!1,dryRun:c=!1,noUpdateBranch:l=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p}){let m=!1,y=!1;f||(y=!(await t.read(`${n}/HEAD`,{encoding:"utf8"})).startsWith("ref:"),f=await M.resolve({fs:t,gitdir:n,ref:"HEAD",depth:2}));let g,v;try{g=await M.resolve({fs:t,gitdir:n,ref:f}),v=await wt({fs:t,gitdir:n,oid:g,cache:{}})}catch{m=!0}if(d&&m)throw new ei(f);let _=d?await Wt({fs:t,gitdir:n,author:o,commit:v.commit}):await Wt({fs:t,gitdir:n,author:o});if(!_)throw new _e("author");let T=d?await br({fs:t,gitdir:n,author:_,committer:a,commit:v.commit}):await br({fs:t,gitdir:n,author:_,committer:a});if(!T)throw new _e("committer");return de.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async function(C){let b=yp(C.entries).get(".");if(p||(p=await Bp({fs:t,gitdir:n,inode:b,dryRun:c})),h?h=await Promise.all(h.map(E=>M.resolve({fs:t,gitdir:n,ref:E}))):d?h=v.commit.parent:h=g?[g]:[],u&&!d&&(m&&p===C1||!m&&p===v.commit.tree))throw new Wn;if(!i)if(d)i=v.commit.message;else throw new Be("message");let x=Pe.from({tree:p,parent:h,author:_,committer:T,message:i});s&&(x=await Pe.sign(x,r,s));let w=await Ne({fs:t,gitdir:n,type:"commit",object:x.toObject(),dryRun:c});return!l&&!c&&await M.writeRef({fs:t,gitdir:n,ref:y?"HEAD":f,value:w}),w})}async function Bp({fs:t,gitdir:e,inode:r,dryRun:n}){let i=r.children;for(let d of i)d.type==="tree"&&(d.metadata.mode="040000",d.metadata.oid=await Bp({fs:t,gitdir:e,inode:d,dryRun:n}));let o=i.map(d=>({mode:d.metadata.mode,path:d.basename,oid:d.metadata.oid,type:d.type})),a=Oe.from(o);return await Ne({fs:t,gitdir:e,type:"tree",object:a.toObject(),dryRun:n})}async function xo({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){return(await Op({fs:t,cache:e,gitdir:r,oid:n,filepath:i})).oid}async function Op({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){if(i.startsWith("/"))throw new zt("leading-slash");if(i.endsWith("/"))throw new zt("trailing-slash");let o=n,a=await tn({fs:t,cache:e,gitdir:r,oid:n}),s=a.tree;if(i==="")return{mode:"040000",oid:a.oid,path:"",type:"tree"};{let d=i.split("/");return Pp({fs:t,cache:e,gitdir:r,tree:s,pathArray:d,oid:o,filepath:i})}}async function Pp({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:o,filepath:a}){let s=i.shift();for(let d of n)if(d.path===s){if(i.length===0)return d;{let{type:c,object:l}=await ie({fs:t,cache:e,gitdir:r,oid:d.oid});if(c!=="tree")throw new Ee(o,c,"tree",a);return n=Oe.from(l),Pp({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:o,filepath:a})}}throw new Q(`file or directory found at "${o}:${a}"`)}async function an({fs:t,cache:e,gitdir:r,oid:n,filepath:i=void 0}){i!==void 0&&(n=await xo({fs:t,cache:e,gitdir:r,oid:n,filepath:i}));let{tree:o,oid:a}=await tn({fs:t,cache:e,gitdir:r,oid:n});return{oid:a,tree:o.entries()}}async function oi({fs:t,gitdir:e,tree:r}){let n=Oe.from(r).toObject();return await Ne({fs:t,gitdir:e,type:"tree",object:n,format:"content"})}async function S1({fs:t,cache:e,onSign:r,gitdir:n,ref:i,oid:o,note:a,force:s,author:d,committer:c,signingKey:l}){let u;try{u=await M.resolve({gitdir:n,fs:t,ref:i})}catch(g){if(!(g instanceof Q))throw g}let h=(await an({fs:t,cache:e,gitdir:n,oid:u||"4b825dc642cb6eb9a060e54bf8d69288fbee4904"})).tree;if(s)h=h.filter(g=>g.path!==o);else for(let g of h)if(g.path===o)throw new Qe("note",o);typeof a=="string"&&(a=Buffer.from(a,"utf8"));let p=await Ne({fs:t,gitdir:n,type:"blob",object:a,format:"content"});h.push({mode:"100644",path:o,oid:p,type:"blob"});let m=await oi({fs:t,gitdir:n,tree:h});return await ii({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tree:m,parent:u&&[u],message:`Note added by 'isomorphic-git addNote'
`,author:d,committer:c,signingKey:l})}async function Np({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),ref:i="refs/notes/commits",oid:o,note:a,force:s,author:d,committer:c,signingKey:l,cache:u={}}){try{S("fs",t),S("gitdir",n),S("oid",o),S("note",a),l&&S("onSign",e);let f=new D(t),h=await Wt({fs:f,gitdir:n,author:d});if(!h)throw new _e("author");let p=await br({fs:f,gitdir:n,author:h,committer:c});if(!p)throw new _e("committer");let m=await H({fsp:f,dotgit:n});return await S1({fs:f,cache:u,onSign:e,gitdir:m,ref:i,oid:o,note:a,force:s,author:h,committer:p,signingKey:l})}catch(f){throw f.caller="git.addNote",f}}async function $p({fs:t,gitdir:e,remote:r,url:n,force:i}){if(!Xr(r,!0))throw new De(r,hr.default.clean(r));let o=await le.get({fs:t,gitdir:e});if(!i&&(await o.getSubsections("remote")).includes(r)&&n!==await o.get(`remote.${r}.url`))throw new Qe("remote",r);await o.set(`remote.${r}.url`,n),await o.set(`remote.${r}.fetch`,`+refs/heads/*:refs/remotes/${r}/*`),await le.save({fs:t,gitdir:e,config:o})}async function _o({fs:t,dir:e,gitdir:r=B(e,".git"),remote:n,url:i,force:o=!1}){try{S("fs",t),S("gitdir",r),S("remote",n),S("url",i);let a=new D(t),s=await H({fsp:a,dotgit:r});return await $p({fs:a,gitdir:s,remote:n,url:i,force:o})}catch(a){throw a.caller="git.addRemote",a}}async function T1({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tagger:o,message:a=i,gpgsig:s,object:d,signingKey:c,force:l=!1}){if(i=i.startsWith("refs/tags/")?i:`refs/tags/${i}`,!l&&await M.exists({fs:t,gitdir:n,ref:i}))throw new Qe("tag",i);let u=await M.resolve({fs:t,gitdir:n,ref:d||"HEAD"}),{type:f}=await ie({fs:t,cache:e,gitdir:n,oid:u}),h=He.from({object:u,type:f,tag:i.replace("refs/tags/",""),tagger:o,message:a,gpgsig:s});c&&(h=await He.sign(h,r,c));let p=await Ne({fs:t,gitdir:n,type:"tag",object:h.toObject()});await M.writeRef({fs:t,gitdir:n,ref:i,value:p})}async function Eo({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),ref:i,tagger:o,message:a=i,gpgsig:s,object:d,signingKey:c,force:l=!1,cache:u={}}){try{S("fs",t),S("gitdir",n),S("ref",i),c&&S("onSign",e);let f=new D(t),h=await H({fsp:f,dotgit:n}),p=await Wt({fs:f,gitdir:h,author:o});if(!p)throw new _e("tagger");return await T1({fs:f,cache:u,onSign:e,gitdir:h,ref:i,tagger:p,message:a,gpgsig:s,object:d,signingKey:c,force:l})}catch(f){throw f.caller="git.annotatedTag",f}}async function A1({fs:t,gitdir:e,ref:r,object:n,checkout:i=!1,force:o=!1}){if(!Xr(r,!0))throw new De(r,hr.default.clean(r));let a=`refs/heads/${r}`;if(!o&&await M.exists({fs:t,gitdir:e,ref:a}))throw new Qe("branch",r,!1);let s;try{s=await M.resolve({fs:t,gitdir:e,ref:n||"HEAD"})}catch{}s&&await M.writeRef({fs:t,gitdir:e,ref:a,value:s}),i&&await M.writeSymbolicRef({fs:t,gitdir:e,ref:"HEAD",value:a})}async function ai({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,object:i,checkout:o=!1,force:a=!1}){try{S("fs",t),S("gitdir",r),S("ref",n);let s=new D(t),d=await H({fsp:s,dotgit:r});return await A1({fs:s,gitdir:d,ref:n,object:i,checkout:o,force:a})}catch(s){throw s.caller="git.branch",s}}async function ri(t,e,r){let n=r.split("/");n.pop();let i=e;for(let o of n){if(o===""||o===".")continue;i=`${i}/${o}`;let a=await t.lstat(i);if(a&&a.isSymbolicLink())throw new pr(r)}}var Mp=(t,e)=>{if(t==="."||e==null||e.length===0||e===".")return!0;let r=e.endsWith("/")?e.slice(0,-1):e;return r==="."?!0:r.length>=t.length?r===t||r.startsWith(`${t}/`):t.startsWith(`${r}/`)};async function pl({fs:t,cache:e,onProgress:r,onPostCheckout:n,dir:i,gitdir:o,remote:a,ref:s,filepaths:d,noCheckout:c,noUpdateHead:l,dryRun:u,force:f,track:h=!0,restoreFromIndex:p=!1,nonBlocking:m=!1,batchSize:y=100}){let g;if(n)try{g=await M.resolve({fs:t,gitdir:o,ref:"HEAD"})}catch{g="0000000000000000000000000000000000000000"}let v;try{v=await M.resolve({fs:t,gitdir:o,ref:s})}catch(_){if(s==="HEAD")throw _;let T=`${a}/${s}`;if(v=await M.resolve({fs:t,gitdir:o,ref:T}),h){let C=await le.get({fs:t,gitdir:o});await C.set(`branch.${s}.remote`,a),await C.set(`branch.${s}.merge`,`refs/heads/${s}`),await le.save({fs:t,gitdir:o,config:C})}await M.writeRef({fs:t,gitdir:o,ref:`refs/heads/${s}`,value:v})}if(!c){let _;try{_=await I1({fs:t,cache:e,onProgress:r,dir:i,gitdir:o,ref:s,force:f,filepaths:d,restoreFromIndex:p})}catch(x){throw x instanceof Q&&x.data.what===v?new jn(s,v):x}let T=_.filter(([x])=>x==="conflict").map(([x,w])=>w);if(T.length>0)throw new Un(T);let C=_.filter(([x])=>x==="error").map(([x,w])=>w);if(C.length>0)throw new G(C.join(", "));if(u){n&&await n({previousHead:g,newHead:v,type:d!=null&&d.length>0?"file":"branch"});return}let A=0,b=_.length;if(await de.acquire({fs:t,gitdir:o,cache:e},async function(x){await Promise.all(_.filter(([w])=>w==="delete"||w==="delete-index").map(async function([w,E]){let k=`${i}/${E}`;w==="delete"&&await t.rm(k),x.delete({filepath:E}),r&&await r({phase:"Updating workdir",loaded:++A,total:b})}))}),await de.acquire({fs:t,gitdir:o,cache:e},async function(x){for(let[w,E]of _)if(w==="rmdir"||w==="rmdir-index"){let k=`${i}/${E}`;try{w==="rmdir"&&await t.rmdir(k),x.delete({filepath:E}),r&&await r({phase:"Updating workdir",loaded:++A,total:b})}catch(I){if(I.code==="ENOTEMPTY")console.log(`Did not delete ${E} because directory is not empty`);else throw I}}}),await Promise.all(_.filter(([x])=>x==="mkdir"||x==="mkdir-index").map(async function([x,w]){let E=`${i}/${w}`;await ri(t,i,w),await t.mkdir(E),r&&await r({phase:"Updating workdir",loaded:++A,total:b})})),m){let x=_.filter(([E])=>E==="create"||E==="create-index"||E==="update"||E==="mkdir-index"),w=await Jh("Update Working Dir",x.map(([E,k,I,O,L])=>()=>B1({fs:t,cache:e,gitdir:o,dir:i},[E,k,I,O,L])),r,y);await de.acquire({fs:t,gitdir:o,cache:e,allowUnmerged:!0},async function(E){await Jh("Update Index",w.map(([k,I,O])=>()=>R1({index:E,fullpath:k,oid:I,stats:O})),r,y)})}else await de.acquire({fs:t,gitdir:o,cache:e,allowUnmerged:!0},async function(x){var k;let w=await Promise.allSettled(_.filter(([I])=>I==="create"||I==="create-index"||I==="update"||I==="mkdir-index").map(async function([I,O,L,z,N]){let P=`${i}/${O}`;if(I!=="create-index"&&I!=="mkdir-index"){await ri(t,i,O);let{object:U}=await ie({fs:t,cache:e,gitdir:o,oid:L});if(N&&await t.rm(P),z===33188)await t.write(P,U);else if(z===33261)await t.write(P,U,{mode:511});else if(z===40960)await t.writelink(P,U);else throw new G(`Invalid mode 0o${z.toString(8)} detected in blob ${L}`)}let F=await t.lstat(P);z===33261&&(F.mode=493),I==="mkdir-index"&&(F.mode=57344),x.insert({filepath:O,stats:F,oid:L}),r&&await r({phase:"Updating workdir",loaded:++A,total:b})})),E=[];for(let I of w)I.status==="rejected"&&(E.push(I.reason),console.error("[isomorphic-git checkout] task rejected:",((k=I.reason)==null?void 0:k.stack)??I.reason));if(E.length>0)throw new wr(E)});n&&await n({previousHead:g,newHead:v,type:d!=null&&d.length>0?"file":"branch"})}if(!l){let _=await M.expand({fs:t,gitdir:o,ref:s});_.startsWith("refs/heads")?await M.writeSymbolicRef({fs:t,gitdir:o,ref:"HEAD",value:_}):await M.writeRef({fs:t,gitdir:o,ref:"HEAD",value:v})}}async function I1({fs:t,cache:e,onProgress:r,dir:n,gitdir:i,ref:o,force:a,filepaths:s,restoreFromIndex:d}){let c=0;return Tt({fs:t,cache:e,dir:n,gitdir:i,trees:[d?Ht():ye({ref:o}),on(),Ht()],map:async function(l,[u,f,h]){if(l===".")return;if(s&&!s.some(m=>Mp(l,m)))return null;switch(r&&await r({phase:"Analyzing workdir",loaded:++c}),[!!h,!!u,!!f].map(Number).join("")){case"000":return;case"001":return!d&&a&&s&&s.includes(l)?["delete",l]:void 0;case"010":switch(await u.type()){case"tree":return["mkdir",l];case"blob":return["create",l,await u.oid(),await u.mode()];case"commit":return["mkdir-index",l,await u.oid(),await u.mode()];default:return["error",`new entry Unhandled type ${await u.type()}`]}case"011":switch(`${await u.type()}-${await f.type()}`){case"tree-tree":return;case"tree-blob":case"blob-tree":return["conflict",l];case"blob-blob":return await u.oid()!==await f.oid()?a?["update",l,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",l]:await u.mode()!==await f.mode()?a?["update",l,await u.oid(),await u.mode(),!0]:["conflict",l]:["create-index",l,await u.oid(),await u.mode()];case"commit-tree":return;case"commit-blob":return["conflict",l];default:return["error",`new entry Unhandled type ${u.type}`]}case"100":return["delete-index",l];case"101":switch(await h.type()){case"tree":return["rmdir-index",l];case"blob":return await h.oid()!==await f.oid()?a?["delete",l]:["conflict",l]:["delete",l];case"commit":return["rmdir-index",l];default:return["error",`delete entry Unhandled type ${await h.type()}`]}case"110":case"111":switch(`${await h.type()}-${await u.type()}`){case"tree-tree":return;case"blob-blob":{if(await h.oid()===await u.oid()&&await h.mode()===await u.mode()&&!a)return;if(f){if(await f.oid()!==await h.oid()&&await f.oid()!==await u.oid())return a?["update",l,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",l]}else if(a)return["update",l,await u.oid(),await u.mode(),await u.mode()!==await h.mode()];return await u.mode()!==await h.mode()?["update",l,await u.oid(),await u.mode(),!0]:await u.oid()!==await h.oid()?["update",l,await u.oid(),await u.mode(),!1]:void 0}case"tree-blob":return["update-dir-to-blob",l,await u.oid()];case"blob-tree":return["update-blob-to-tree",l];case"commit-commit":return["mkdir-index",l,await u.oid(),await u.mode()];default:return["error",`update entry Unhandled type ${await h.type()}-${await u.type()}`]}}},reduce:async function(l,u){return u=kp(u),l?l&&l[0]==="rmdir"?(u.push(l),u):(u.unshift(l),u):u}})}async function R1({index:t,fullpath:e,stats:r,oid:n}){try{t.insert({filepath:e,stats:r,oid:n})}catch(i){console.warn(`Error inserting ${e} into index:`,i)}}async function B1({fs:t,cache:e,gitdir:r,dir:n},[i,o,a,s,d]){let c=`${n}/${o}`;if(i!=="create-index"&&i!=="mkdir-index"){await ri(t,n,o);let{object:u}=await ie({fs:t,cache:e,gitdir:r,oid:a});if(d&&await t.rm(c),s===33188)await t.write(c,u);else if(s===33261)await t.write(c,u,{mode:511});else if(s===40960)await t.writelink(c,u);else throw new G(`Invalid mode 0o${s.toString(8)} detected in blob ${a}`)}let l=await t.lstat(c);return s===33261&&(l.mode=493),i==="mkdir-index"&&(l.mode=57344),[o,a,l]}async function Jh(t,e,r,n){let i=[],o=[];for(let a=0;a<e.length;a+=n){let s=e.slice(a,a+n).map(c=>c());(await Promise.allSettled(s)).forEach(c=>{var l;c.status==="fulfilled"?i.push(c.value):(o.push(c.reason),console.error(`[isomorphic-git ${t}] task rejected:`,((l=c.reason)==null?void 0:l.stack)??c.reason))}),r&&await r({phase:"Updating workdir",loaded:a+s.length,total:e.length})}if(o.length>0)throw new wr(o);return i}async function At({fs:t,onProgress:e,onPostCheckout:r,dir:n,gitdir:i=B(n,".git"),remote:o="origin",ref:a,filepaths:s,noCheckout:d=!1,noUpdateHead:c=a===void 0,dryRun:l=!1,force:u=!1,track:f=!0,cache:h={},nonBlocking:p=!1,batchSize:m=100}){try{S("fs",t),S("dir",n),S("gitdir",i);let y=a||"HEAD",g=a===void 0&&s!=null&&s.length>0,v=new D(t),_=await H({fsp:v,dotgit:i});return await pl({fs:v,cache:h,onProgress:e,onPostCheckout:r,dir:n,gitdir:_,remote:o,ref:y,filepaths:s,noCheckout:d,noUpdateHead:c,dryRun:l,force:u,track:f,restoreFromIndex:g,nonBlocking:p,batchSize:m})}catch(y){throw y.caller="git.checkout",y}}var Ks=/^.*(\r?\n|$)/gm;function O1({branches:t,contents:e}){let r=t[1],n=t[2],i=e[0],o=e[1],a=e[2],s=o.match(Ks),d=i.match(Ks),c=a.match(Ks),l=(0,pp.default)(s,d,c),u=7,f="",h=!0;for(let p of l)p.ok&&(f+=p.ok.join("")),p.conflict&&(h=!1,f+=`${"<".repeat(u)} ${r}
`,f+=p.conflict.a.join(""),f+=`${"=".repeat(u)}
`,f+=p.conflict.b.join(""),f+=`${">".repeat(u)} ${n}
`);return{cleanMerge:h,mergedText:f}}async function Fp({fs:t,cache:e,dir:r,gitdir:n=B(r,".git"),index:i,ourOid:o,baseOid:a,theirOid:s,ourName:d="ours",baseName:c="base",theirName:l="theirs",dryRun:u=!1,abortOnConflict:f=!0,mergeDriver:h}){let p=ye({ref:o}),m=ye({ref:a}),y=ye({ref:s}),g=[],v=[],_=[],T=[],C=await Tt({fs:t,cache:e,dir:r,gitdir:n,trees:[p,m,y],map:async function(A,[b,x,w]){let E=so(A),k=await ho(b,x),I=await ho(w,x);switch(`${k}-${I}`){case"false-false":return{mode:await x.mode(),path:E,oid:await x.oid(),type:await x.type()};case"false-true":return!w&&await b.type()==="tree"?{mode:await b.mode(),path:E,oid:await b.oid(),type:await b.type()}:w?{mode:await w.mode(),path:E,oid:await w.oid(),type:await w.type()}:void 0;case"true-false":return!b&&await w.type()==="tree"?{mode:await w.mode(),path:E,oid:await w.oid(),type:await w.type()}:b?{mode:await b.mode(),path:E,oid:await b.oid(),type:await b.type()}:void 0;case"true-true":{if(b&&w&&await b.type()==="tree"&&await w.type()==="tree")return{mode:await b.mode(),path:E,oid:await b.oid(),type:"tree"};if(b&&w&&await b.type()==="blob"&&await w.type()==="blob")return P1({fs:t,gitdir:n,path:E,ours:b,base:x,theirs:w,ourName:d,baseName:c,theirName:l,mergeDriver:h}).then(async O=>{if(O.cleanMerge)f||i.insert({filepath:A,oid:O.mergeResult.oid,stage:0});else if(g.push(A),v.push(A),!f){let L="";x&&await x.type()==="blob"&&(L=await x.oid());let z=await b.oid(),N=await w.oid();i.delete({filepath:A}),L&&i.insert({filepath:A,oid:L,stage:1}),i.insert({filepath:A,oid:z,stage:2}),i.insert({filepath:A,oid:N,stage:3})}return O.mergeResult});if(x&&!b&&w&&await x.type()==="blob"&&await w.type()==="blob"){if(g.push(A),_.push(A),!f){let O=await x.oid(),L=await w.oid();i.delete({filepath:A}),i.insert({filepath:A,oid:O,stage:1}),i.insert({filepath:A,oid:L,stage:3})}return{mode:await w.mode(),oid:await w.oid(),type:"blob",path:E}}if(x&&b&&!w&&await x.type()==="blob"&&await b.type()==="blob"){if(g.push(A),T.push(A),!f){let O=await x.oid(),L=await b.oid();i.delete({filepath:A}),i.insert({filepath:A,oid:O,stage:1}),i.insert({filepath:A,oid:L,stage:2})}return{mode:await b.mode(),oid:await b.oid(),type:"blob",path:E}}if(x&&!b&&!w&&(await x.type()==="blob"||await x.type()==="tree"))return;throw new Jr}}},reduce:g.length!==0&&(!r||f)?void 0:async(A,b)=>{let x=b.filter(Boolean);if(A&&!(A&&A.type==="tree"&&x.length===0&&A.path!==".")){if(x.length>0||A.path==="."&&x.length===0){let E=new Oe(x).toObject(),k=await Ne({fs:t,gitdir:n,type:"tree",object:E,dryRun:u});A.oid=k}return A}}});return g.length!==0?(r&&!f&&await Tt({fs:t,cache:e,dir:r,gitdir:n,trees:[ye({ref:C.oid})],map:async function(A,[b]){let x=`${r}/${A}`;if(await b.type()==="blob"){let w=await b.mode(),E=await b.content();await t.write(x,E,{mode:w})}return!0}}),new gr(g,v,_,T)):C.oid}async function P1({fs:t,gitdir:e,path:r,ours:n,base:i,theirs:o,ourName:a,theirName:s,baseName:d,dryRun:c,mergeDriver:l=O1}){let u="blob",f="100755",h="",p="";i&&await i.type()==="blob"&&(f=await i.mode(),h=await i.oid(),p=Buffer.from(await i.content()).toString("utf8"));let m=f===await n.mode()?await o.mode():await n.mode();if(await n.oid()===await o.oid())return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};if(await n.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await o.oid(),type:u}};if(await o.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};let y=Buffer.from(await n.content()).toString("utf8"),g=Buffer.from(await o.content()).toString("utf8"),{mergedText:v,cleanMerge:_}=await l({branches:[d,a,s],contents:[p,y,g],path:r}),T=await Ne({fs:t,gitdir:e,type:"blob",object:Buffer.from(v,"utf8"),dryRun:c});return{cleanMerge:_,mergeResult:{mode:m,path:r,oid:T,type:u}}}var N1={stage:Ht,workdir:on};async function $1(t,e,r,n,i=null){let o=B(r,n),a=await t.lstat(o);if(!a)throw new Q(o);if(a.isDirectory())throw new G(`${o}: file expected, but found directory`);let s=i?await vp({fs:t,gitdir:e,oid:i}):void 0,d=s?i:void 0;return s||await we(o,async()=>{let c=a.isSymbolicLink()?await t.readlink(o).then(Ap):await t.read(o);if(c===null)throw new Q(o);d=await Ne({fs:t,gitdir:e,type:"blob",object:c})}),d}async function M1({fs:t,dir:e,gitdir:r,entries:n}){async function i(o){if(o.type==="tree"){if(!o.oid){let a=await Promise.all(o.children.map(i));o.oid=await oi({fs:t,gitdir:r,tree:a}),o.mode=16384}}else o.type==="blob"&&(o.oid=await $1(t,r,e,o.path,o.oid),o.mode=33188);return o.path=o.path.split("/").pop(),o}return Promise.all(n.map(i))}async function Qh({fs:t,dir:e,gitdir:r,treePair:n}){let i=n[1]==="stage",o=n.map(h=>typeof h=="string"?N1[h]():h),a=[],l=await Tt({fs:t,cache:{},dir:e,gitdir:r,trees:o,map:async(h,[p,m])=>{if(!(h==="."||await jt.isIgnored({fs:t,dir:e,gitdir:r,filepath:h}))&&m)return(!p||await p.oid()!==await m.oid()&&await m.oid()!==void 0)&&a.push([p,m]),{mode:await m.mode(),path:h,oid:await m.oid(),type:await m.type()}},reduce:async(h,p)=>(p=p.filter(Boolean),h?(h.children=p,h):p.length>0?p:void 0),iterate:async(h,p)=>{let m=[];for(let y of p){let[g,v]=y;i?v&&(await t.exists(`${e}/${v.toString()}`)?m.push(y):a.push([null,v])):g&&(v?m.push(y):a.push([g,null]))}return m.length?Promise.all(m.map(h)):[]}});if(a.length===0||l.length===0)return null;let f=(await M1({fs:t,dir:e,gitdir:r,entries:l})).filter(Boolean).map(h=>({mode:h.mode,path:h.path,oid:h.oid,type:h.type}));return oi({fs:t,gitdir:r,tree:f})}async function Lp({fs:t,dir:e,gitdir:r,stashCommit:n,parentCommit:i,wasStaged:o}){let a=[],s=[],d=await Tt({fs:t,cache:{},dir:e,gitdir:r,trees:[ye({ref:i}),ye({ref:n})],map:async(c,[l,u])=>{if(c==="."||await jt.isIgnored({fs:t,dir:e,gitdir:r,filepath:c}))return;let f=u?await u.type():await l.type();if(f!=="tree"&&f!=="blob")return;if(!u&&l){let p=f==="tree"?"rmdir":"rm";return f==="tree"&&a.push(c),f==="blob"&&o&&s.push({filepath:c,oid:await l.oid()}),{method:p,filepath:c}}let h=await u.oid();if(!l||await l.oid()!==h)return f==="tree"?{method:"mkdir",filepath:c}:(o&&s.push({filepath:c,oid:h,stats:await t.lstat(B(e,c))}),{method:"write",filepath:c,oid:h})}});await we(r,async()=>{for(let c of d){let l=B(e,c.filepath);switch(c.method){case"rmdir":await t.rmdir(l);break;case"mkdir":await ri(t,e,c.filepath),await t.mkdir(l);break;case"rm":await t.rm(l);break;case"write":if(!a.some(u=>l.startsWith(u))){await ri(t,e,c.filepath);let{object:u}=await ie({fs:t,cache:{},gitdir:r,oid:c.oid});await t.exists(l)&&await t.rm(l),await t.write(l,u)}break}}}),await de.acquire({fs:t,gitdir:r,cache:{}},async c=>{s.forEach(({filepath:l,stats:u,oid:f})=>{c.insert({filepath:l,stats:u,oid:f})})})}async function ep({fs:t,cache:e,dir:r,gitdir:n,oid:i,dryRun:o=!1,noUpdateBranch:a=!1,abortOnConflict:s=!0,committer:d,mergeDriver:c}){let{commit:l,oid:u}=await wt({fs:t,cache:e,gitdir:n,oid:i});if(l.parent.length>1)throw new Gn(u,l.parent.length);if(l.parent.length===0)throw new zn(u);let f=await M.resolve({fs:t,gitdir:n,ref:"HEAD"}),{commit:h}=await wt({fs:t,cache:e,gitdir:n,oid:f}),p=l.parent[0],{commit:m}=await wt({fs:t,cache:e,gitdir:n,oid:p}),y=await de.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async v=>Fp({fs:t,cache:e,dir:r,gitdir:n,index:v,ourOid:h.tree,baseOid:m.tree,theirOid:l.tree,ourName:"HEAD",baseName:`parent of ${u.slice(0,7)}`,theirName:u.slice(0,7),dryRun:o,abortOnConflict:s,mergeDriver:c}));if(y instanceof gr)throw y;let g=await ii({fs:t,cache:e,gitdir:n,message:l.message,tree:y,parent:[f],author:l.author,committer:d,dryRun:o,noUpdateBranch:a});return r&&!o&&!a&&await Lp({fs:t,dir:r,gitdir:n,stashCommit:g,parentCommit:f,wasStaged:!0}),g}async function Dp({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,cache:i={},committer:o,dryRun:a=!1,noUpdateBranch:s=!1,abortOnConflict:d=!0,mergeDriver:c}){try{S("fs",t),S("gitdir",r),S("oid",n);let l=new D(t),u=await H({fsp:l,dotgit:r}),{commit:f}=await wt({fs:l,cache:i,gitdir:u,oid:n});if(f.parent&&f.parent.length>1)return await ep({fs:l,cache:i,dir:e,gitdir:u,oid:n,dryRun:a,noUpdateBranch:s,abortOnConflict:d,committer:void 0,mergeDriver:c});let h=await br({fs:l,gitdir:u,committer:o});if(!h)throw new _e("committer");return await ep({fs:l,cache:i,dir:e,gitdir:u,oid:n,dryRun:a,noUpdateBranch:s,abortOnConflict:d,committer:h,mergeDriver:c})}catch(l){throw l.caller="git.cherryPick",l}}var F1=/^refs\/(heads\/|tags\/|remotes\/)?(.*)/;function fr(t){let e=F1.exec(t);return e?e[1]==="remotes/"&&t.endsWith("/HEAD")?e[2].slice(0,-5):e[2]:t}async function Zt({fs:t,gitdir:e,fullname:r=!1,test:n=!1}){let i=await M.resolve({fs:t,gitdir:e,ref:"HEAD",depth:2});if(n)try{await M.resolve({fs:t,gitdir:e,ref:i})}catch{return}if(i.startsWith("refs/"))return r?i:fr(i)}function L1(t){return t=t.replace(/^[^/@:]+@([^/@:]+):/,"https://$1/"),t=t.replace(/^ssh:\/\//,"https://"),t}function Hp({username:t="",password:e=""}){return`Basic ${Buffer.from(`${t}:${e}`).toString("base64")}`}async function si(t,e){let r=xp(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function po(t){let e=0,r=[];await si(t,o=>{r.push(o),e+=o.byteLength});let n=new Uint8Array(e),i=0;for(let o of r)n.set(o,i),i+=o.byteLength;return n}var tp=/^(https?:\/\/)([^/?#]+)@/i;function rp(t){let e=t.match(tp);return e==null?{url:t,auth:{}}:{url:t.replace(tp,"$1"),auth:D1(t,e[2])}}function D1(t,e){let r=H1(t),n=e.indexOf(":")!==-1;if(r!==null)return{username:np(r.username),password:n?np(r.password):void 0};let i=e.indexOf(":");return{username:n?e.slice(0,i):e,password:n?e.slice(i+1):void 0}}function H1(t){if(typeof URL!="function")return null;try{return new URL(t)}catch{return null}}function np(t){try{return decodeURIComponent(t)}catch{return t}}function ul(t,e){let r=e.toString(16);return"0".repeat(t-r.length)+r}var se=class{static flush(){return Buffer.from("0000","utf8")}static delim(){return Buffer.from("0001","utf8")}static encode(e){typeof e=="string"&&(e=Buffer.from(e));let r=e.length+4,n=ul(4,r);return Buffer.concat([Buffer.from(n,"utf8"),e])}static streamReader(e){let r=new uo(e);return async function(){try{let i=await r.read(4);if(i==null)return!0;if(i=parseInt(i.toString("utf8"),16),i===0||i===1)return null;let o=await r.read(i-4);return o??!0}catch(i){return e.error=i,!0}}}};async function ip(t){let e={},r;for(;r=await t(),r!==!0;){if(r===null)continue;r=r.toString("utf8").replace(/\n$/,"");let n=r.indexOf("=");if(n>-1){let i=r.slice(0,n),o=r.slice(n+1);e[i]=o}else e[r]=!0}return{protocolVersion:2,capabilities2:e}}async function op(t,{service:e}){let r=new Set,n=new Map,i=new Map,o=se.streamReader(t),a=await o();for(;a===null;)a=await o();if(a===!0)throw new qn;if(a.includes("version 2"))return ip(o);if(a.toString("utf8").replace(/\n$/,"")!==`# service=${e}`)throw new yr(`# service=${e}\\n`,a.toString("utf8"));let s=await o();for(;s===null;)s=await o();if(s===!0)return{capabilities:r,refs:n,symrefs:i};if(s=s.toString("utf8"),s.includes("version 2"))return ip(o);let[d,c]=Xs(s,"\0","\\x00");if(c.split(" ").map(l=>r.add(l)),d!=="0000000000000000000000000000000000000000 capabilities^{}"){let[l,u]=Xs(d," "," ");for(n.set(u,l);;){let f=await o();if(f===!0)break;if(f!==null){let[h,p]=Xs(f.toString("utf8")," "," ");n.set(p,h)}}}for(let l of r)if(l.startsWith("symref=")){let u=l.match(/symref=([^:]+):(.*)/);u.length===3&&i.set(u[1],u[2])}return{protocolVersion:1,capabilities:r,refs:n,symrefs:i}}function Xs(t,e,r){let n=t.trim().split(e);if(n.length!==2)throw new yr(`Two strings separated by '${r}'`,t.toString("utf8"));return n}var ap=(t,e)=>t.endsWith("?")?`${t}${e}`:`${t}/${e.replace(/^https?:\/\//,"")}`,sp=(t,e)=>{(e.username||e.password)&&(t.Authorization=Hp(e)),e.headers&&Object.assign(t,e.headers)},Ys=async t=>{try{let e=Buffer.from(await po(t.body)),r=e.toString("utf8");return{preview:r.length<256?r:r.slice(0,256)+"...",response:r,data:e}}catch{return{}}},rn=class{static async capabilities(){return["discover","connect"]}static async discover({http:e,onProgress:r,onAuth:n,onAuthSuccess:i,onAuthFailure:o,corsProxy:a,service:s,url:d,headers:c,signal:l,protocolVersion:u}){let{url:f,auth:h}=rp(d),p=a?ap(a,f):f;(h.username||h.password)&&(c.Authorization=Hp(h)),u===2&&(c["Git-Protocol"]="version=2");let m,y,g=!1;do if(m=await e.request({onProgress:r,method:"GET",url:`${p}/info/refs?service=${s}`,headers:c,signal:l}),y=!1,m.statusCode===401||m.statusCode===203){let v=g?o:n;if(v){if(h=await v(f,{...h,headers:{...c}}),h&&h.cancel)throw new en;h&&(sp(c,h),g=!0,y=!0)}}else m.statusCode===200&&g&&i&&await i(f,h);while(y);if(m.statusCode!==200){let{response:v}=await Ys(m);throw new Yr(m.statusCode,m.statusMessage,v)}if(m.headers["content-type"]===`application/x-${s}-advertisement`){let v=await op(m.body,{service:s});return v.auth=h,v}else{let{preview:v,response:_,data:T}=await Ys(m);try{let C=await op([T],{service:s});return C.auth=h,C}catch{throw new Xn(v,_)}}}static async connect({http:e,onProgress:r,corsProxy:n,service:i,url:o,auth:a,body:s,headers:d,signal:c}){let l=rp(o);l&&(o=l.url),n&&(o=ap(n,o)),d["content-type"]=`application/x-${i}-request`,d.accept=`application/x-${i}-result`,sp(d,a);let u=await e.request({onProgress:r,method:"POST",url:`${o}/${i}`,body:s,headers:d,signal:c});if(u.statusCode!==200){let{response:f}=Ys(u);throw new Yr(u.statusCode,u.statusMessage,f)}return u}},nn=class{static getRemoteHelperFor({url:e}){let r=new Map;r.set("http",rn),r.set("https",rn);let n=G1({url:e});if(!n)throw new Jn(e);if(r.has(n.transport))return r.get(n.transport);throw new Yn(e,n.transport,n.transport==="ssh"?L1(e):void 0)}},U1=/^[^/@:]+@[^/@:]+:/;function G1({url:t}){if(U1.test(t))return{transport:"ssh",address:t};let e=t.match(/(\w+)(:\/\/|::)(.*)/);if(e!==null){if(e[2]==="://")return{transport:e[1],address:e[0]};if(e[2]==="::")return{transport:e[1],address:e[3]}}}var qt=class{static async read({fs:e,gitdir:r}){let n=B(r,"shallow"),i=new Set;return await we(n,async function(){let o=await e.read(n,{encoding:"utf8"});if(o===null||o.trim()==="")return i;o.trim().split(`
`).map(a=>i.add(a))}),i}static async write({fs:e,gitdir:r,oids:n}){let i=B(r,"shallow");if(n.size>0){let o=[...n].join(`
`)+`
`;await we(i,async function(){await e.write(i,o,{encoding:"utf8"})})}else await we(i,async function(){await e.rm(i)})}};async function z1({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`;return t.exists(`${e}/${n}`)}async function j1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i}){let o=await t.readdir(B(r,"objects/pack"));o=o.filter(a=>a.endsWith(".idx"));for(let a of o){let s=`${r}/objects/pack/${a}`,d=await hl({fs:t,cache:e,filename:s,getExternalRefDelta:i});if(d.error)throw new G(d.error);if(d.offsets.has(n))return!0}return!1}async function lp({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){let o=s=>ie({fs:t,cache:e,gitdir:r,oid:s}),a=await z1({fs:t,gitdir:r,oid:n});return a||(a=await j1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:o})),a}function mo({config:t,onAuth:e}){return e&&(async(r,n)=>{let i=n.username||await t.get(`credential.${r}.username`);return e(r,i?{...n,username:i}:n)})}function W1(t){let i="5041434b"+"00000002"+"00000000";return t.slice(0,12).toString("hex")===i}function Up(t,e){let r=t.map(n=>n.split("=",1)[0]);return e.filter(n=>{let i=n.split("=",1)[0];return r.includes(i)})}var ko={name:"isomorphic-git",version:"1.42.2",agent:"git/isomorphic-git@1.42.2"},Vr=class{constructor(){this._queue=[]}write(e){if(this._ended)throw Error("You cannot write to a FIFO that has already been ended!");if(this._waiting){let r=this._waiting;this._waiting=null,r({value:e})}else this._queue.push(e)}end(){if(this._ended=!0,this._waiting){let e=this._waiting;this._waiting=null,e({done:!0})}}destroy(e){this.error=e,this.end()}async next(){if(this._queue.length>0)return{value:this._queue.shift()};if(this._ended)return{done:!0};if(this._waiting)throw Error("You cannot call read until the previous call to read has returned!");return new Promise(e=>{this._waiting=e})}};function q1(t){let e=t.indexOf("\r"),r=t.indexOf(`
`);return e===-1&&r===-1?-1:e===-1?r+1:r===-1?e+1:r===e+1?r+1:Math.min(e,r)+1}function Gp(t){let e=new Vr,r="";return(async()=>(await si(t,n=>{for(n=n.toString("utf8"),r+=n;;){let i=q1(r);if(i===-1||i===r.length&&r[i-1]==="\r")break;e.write(r.slice(0,i)),r=r.slice(i)}}),r.length>0&&e.write(r),e.end()))(),e}var go=class{static demux(e){let r=se.streamReader(e),n=new Vr,i=new Vr,o=new Vr,a=async function(){let s=await r();if(s===null)return a();if(s===!0){n.end(),o.end(),e.error?i.destroy(e.error):i.end();return}switch(s[0]){case 1:{i.write(s.slice(1));break}case 2:{o.write(s.slice(1));break}case 3:{let d=s.slice(1);o.write(d),n.end(),o.end(),i.destroy(new Error(d.toString("utf8")));return}default:n.write(s)}a()};return a(),{packetlines:n,packfile:i,progress:o}}};async function Z1(t){let{packetlines:e,packfile:r,progress:n}=go.demux(t),i=[],o=[],a=[],s=!1,d=!1;return new Promise((c,l)=>{si(e,u=>{let f=u.toString("utf8").trim();if(f.startsWith("shallow")){let h=f.slice(-41).trim();h.length!==40&&l(new Ut(h)),i.push(h)}else if(f.startsWith("unshallow")){let h=f.slice(-41).trim();h.length!==40&&l(new Ut(h)),o.push(h)}else if(f.startsWith("ACK")){let[,h,p]=f.split(" ");a.push({oid:h,status:p}),p||(d=!0)}else f.startsWith("NAK")?(s=!0,d=!0):(d=!0,s=!0);d&&(t.error?l(t.error):c({shallows:i,unshallows:o,acks:a,nak:s,packfile:r,progress:n}))}).finally(()=>{d||(t.error?l(t.error):c({shallows:i,unshallows:o,acks:a,nak:s,packfile:r,progress:n}))})})}function V1({capabilities:t=[],wants:e=[],haves:r=[],shallows:n=[],depth:i=null,since:o=null,exclude:a=[]}){let s=[];e=[...new Set(e)];let d=` ${t.join(" ")}`;for(let c of e)s.push(se.encode(`want ${c}${d}
`)),d="";for(let c of n)s.push(se.encode(`shallow ${c}
`));i!==null&&s.push(se.encode(`deepen ${i}
`)),o!==null&&s.push(se.encode(`deepen-since ${Math.floor(o.valueOf()/1e3)}
`));for(let c of a)s.push(se.encode(`deepen-not ${c}
`));s.push(se.flush());for(let c of r)s.push(se.encode(`have ${c}
`));return s.push(se.encode(`done
`)),s}async function ml({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:d,ref:c,remoteRef:l,remote:u,url:f,corsProxy:h,depth:p=null,since:m=null,exclude:y=[],relative:g=!1,tags:v=!1,singleBranch:_=!1,headers:T={},prune:C=!1,pruneTags:A=!1}){let b=c||await Zt({fs:t,gitdir:d,test:!0}),x=await le.get({fs:t,gitdir:d}),w=u||b&&await x.get(`branch.${b}.remote`)||"origin",E=f||await x.get(`remote.${w}.url`);if(typeof E>"u")throw new Be("remote OR url");let k=l||b&&await x.get(`branch.${b}.merge`)||c||"HEAD";h===void 0&&(h=await x.get("http.corsProxy"));let I=nn.getRemoteHelperFor({url:E}),O=await I.discover({http:r,onAuth:mo({config:x,onAuth:o}),onAuthSuccess:a,onAuthFailure:mo({config:x,onAuth:s}),corsProxy:h,service:"git-upload-pack",url:E,headers:T,protocolVersion:1}),L=O.auth,z=O.refs;if(z.size===0)return{defaultBranch:null,fetchHead:null,fetchHeadDescription:null};if(p!==null&&!O.capabilities.has("shallow"))throw new Dt("shallow","depth");if(m!==null&&!O.capabilities.has("deepen-since"))throw new Dt("deepen-since","since");if(y.length>0&&!O.capabilities.has("deepen-not"))throw new Dt("deepen-not","exclude");if(g===!0&&!O.capabilities.has("deepen-relative"))throw new Dt("deepen-relative","relative");let{oid:N,fullref:P}=M.resolveAgainstMap({ref:k,map:z});for(let J of z.keys())J===P||J==="HEAD"||J.startsWith("refs/heads/")||v&&J.startsWith("refs/tags/")||z.delete(J);let F=Up([...O.capabilities],["multi_ack_detailed","no-done","side-band-64k","ofs-delta",`agent=${ko.agent}`]);g&&F.push("deepen-relative");let U=_?[N]:z.values(),fe=_?[b]:await M.listRefs({fs:t,gitdir:d,filepath:"refs"}),K=[];for(let J of fe)try{J=await M.expand({fs:t,gitdir:d,ref:J});let ve=await M.resolve({fs:t,gitdir:d,ref:J});await lp({fs:t,cache:e,gitdir:d,oid:ve})&&K.push(ve)}catch{}K=[...new Set(K)];let re=await qt.read({fs:t,gitdir:d}),Z=O.capabilities.has("shallow")?[...re]:[],Me=V1({capabilities:F,wants:U,haves:K,shallows:Z,depth:p,since:m,exclude:y}),ce=Buffer.from(await po(Me)),be=await I.connect({http:r,onProgress:n,corsProxy:h,service:"git-upload-pack",url:E,auth:L,body:[ce],headers:T}),ne=await Z1(be.body);be.headers&&(ne.headers=be.headers);for(let J of ne.shallows)if(!re.has(J))try{let{object:ve}=await ie({fs:t,cache:e,gitdir:d,oid:J}),Ge=new Pe(ve),nt=await Promise.all(Ge.headers().parent.map(dn=>lp({fs:t,cache:e,gitdir:d,oid:dn})));nt.length===0||nt.every(dn=>dn)||re.add(J)}catch{re.add(J)}for(let J of ne.unshallows)re.delete(J);if(await qt.write({fs:t,gitdir:d,oids:re}),_){let J=new Map([[P,N]]),ve=new Map,Ge=10,nt=P;for(;Ge--;){let wa=O.symrefs.get(nt);if(wa===void 0)break;ve.set(nt,wa),nt=wa}let ga=z.get(nt);ga&&J.set(nt,ga);let{pruned:dn}=await M.updateRemoteRefs({fs:t,gitdir:d,remote:w,refs:J,symrefs:ve,tags:v,prune:C});C&&(ne.pruned=dn)}else{let{pruned:J}=await M.updateRemoteRefs({fs:t,gitdir:d,remote:w,refs:z,symrefs:O.symrefs,tags:v,prune:C,pruneTags:A});C&&(ne.pruned=J)}if(ne.HEAD=O.symrefs.get("HEAD"),ne.HEAD===void 0){let{oid:J}=M.resolveAgainstMap({ref:"HEAD",map:z});for(let[ve,Ge]of z.entries())if(ve!=="HEAD"&&Ge===J){ne.HEAD=ve;break}}let Yt=P.startsWith("refs/tags")?"tag":"branch";if(ne.FETCH_HEAD={oid:N,description:`${Yt} '${fr(P)}' of ${E}`},n||i){let J=Gp(ne.progress);si(J,async ve=>{if(i&&await i(ve),n){let Ge=ve.match(/([^:]*).*\((\d+?)\/(\d+?)\)/);Ge&&await n({phase:Ge[1].trim(),loaded:parseInt(Ge[2],10),total:parseInt(Ge[3],10)})}})}let tt=Buffer.from(await po(ne.packfile));if(be.body.error)throw be.body.error;let rt=tt.slice(-20).toString("hex"),cn={defaultBranch:ne.HEAD,fetchHead:ne.FETCH_HEAD.oid,fetchHeadDescription:ne.FETCH_HEAD.description};if(ne.headers&&(cn.headers=ne.headers),C&&(cn.pruned=ne.pruned),rt!==""&&!W1(tt)){cn.packfile=`objects/pack/pack-${rt}.pack`;let J=B(d,cn.packfile);await t.write(J,tt);let ve=nt=>ie({fs:t,cache:e,gitdir:d,oid:nt}),Ge=await Dn.fromPack({pack:tt,getExternalRefDelta:ve,onProgress:n});await t.write(J.replace(/\.pack$/,".idx"),await Ge.toBuffer())}return cn}async function zp({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:B(r,".git"),defaultBranch:i="master"}){if(await t.exists(n+"/config"))return;let o=["hooks","info","objects/info","objects/pack","refs/heads","refs/tags"];o=o.map(a=>n+"/"+a);for(let a of o)await t.mkdir(a);await t.write(n+"/config",`[core]
	repositoryformatversion = 0
	filemode = false
	bare = ${e}
`+(e?"":`	logallrefupdates = true
`)+`	symlinks = false
	ignorecase = true
`),await t.write(n+"/HEAD",`ref: refs/heads/${i}
`)}async function K1({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,onPostCheckout:d,dir:c,gitdir:l,url:u,corsProxy:f,ref:h,remote:p,depth:m,since:y,exclude:g,relative:v,singleBranch:_,noCheckout:T,noTags:C,headers:A,nonBlocking:b,batchSize:x=100}){try{if(await zp({fs:t,gitdir:l}),await $p({fs:t,gitdir:l,remote:p,url:u,force:!1}),f){let k=await le.get({fs:t,gitdir:l});await k.set("http.corsProxy",f),await le.save({fs:t,gitdir:l,config:k})}let{defaultBranch:w,fetchHead:E}=await ml({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:l,ref:h,remote:p,corsProxy:f,depth:m,since:y,exclude:g,relative:v,singleBranch:_,headers:A,tags:!C});if(E===null)return;h=h||w,h=h.replace("refs/heads/",""),await pl({fs:t,cache:e,onProgress:n,onPostCheckout:d,dir:c,gitdir:l,ref:h,remote:p,noCheckout:T,nonBlocking:b,batchSize:x})}catch(w){throw await t.rmdir(l,{recursive:!0,maxRetries:10}).catch(()=>{}),w}}async function jp({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPostCheckout:s,dir:d,gitdir:c=B(d,".git"),url:l,corsProxy:u=void 0,ref:f=void 0,remote:h="origin",depth:p=void 0,since:m=void 0,exclude:y=[],relative:g=!1,singleBranch:v=!1,noCheckout:_=!1,noTags:T=!1,headers:C={},cache:A={},nonBlocking:b=!1,batchSize:x=100}){try{S("fs",t),S("http",e),S("gitdir",c),_||S("dir",d),S("url",l);let w=new D(t),E=await H({fsp:w,dotgit:c});return await K1({fs:w,cache:A,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPostCheckout:s,dir:d,gitdir:E,url:l,corsProxy:u,ref:f,remote:h,depth:p,since:m,exclude:y,relative:g,singleBranch:v,noCheckout:_,noTags:T,headers:C,nonBlocking:b,batchSize:x})}catch(w){throw w.caller="git.clone",w}}async function li({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),message:i,author:o,committer:a,signingKey:s,amend:d=!1,dryRun:c=!1,noUpdateBranch:l=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p,cache:m={}}){try{S("fs",t),d||S("message",i),s&&S("onSign",e);let y=new D(t),g=await H({fsp:y,dotgit:n});return await ii({fs:y,cache:m,onSign:e,gitdir:g,message:i,author:o,committer:a,signingKey:s,amend:d,dryRun:c,noUpdateBranch:l,disallowEmpty:u,ref:f,parent:h,tree:p})}catch(y){throw y.caller="git.commit",y}}async function Co({fs:t,dir:e,gitdir:r=B(e,".git"),fullname:n=!1,test:i=!1}){try{S("fs",t),S("gitdir",r);let o=new D(t),a=await H({fsp:o,dotgit:r});return await Zt({fs:o,gitdir:a,fullname:n,test:i})}catch(o){throw o.caller="git.currentBranch",o}}async function X1({fs:t,gitdir:e,ref:r}){if(r=r.startsWith("refs/heads/")?r:`refs/heads/${r}`,!await M.exists({fs:t,gitdir:e,ref:r}))throw new Q(r);let i=await M.expand({fs:t,gitdir:e,ref:r}),o=await Zt({fs:t,gitdir:e,fullname:!0});if(i===o){let d=await M.resolve({fs:t,gitdir:e,ref:i});await M.writeRef({fs:t,gitdir:e,ref:"HEAD",value:d})}await M.deleteRef({fs:t,gitdir:e,ref:i});let a=fr(r),s=await le.get({fs:t,gitdir:e});await s.deleteSection("branch",a),await le.save({fs:t,gitdir:e,config:s})}async function ci({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n}){try{S("fs",t),S("ref",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await X1({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteBranch",i}}async function So({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n}){try{S("fs",t),S("ref",n);let i=new D(t),o=await H({fsp:i,dotgit:r});await M.deleteRef({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteRef",i}}async function Y1({fs:t,gitdir:e,remote:r}){let n=await le.get({fs:t,gitdir:e});await n.deleteSection("remote",r),await le.save({fs:t,gitdir:e,config:n})}async function To({fs:t,dir:e,gitdir:r=B(e,".git"),remote:n}){try{S("fs",t),S("remote",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await Y1({fs:i,gitdir:o,remote:n})}catch(i){throw i.caller="git.deleteRemote",i}}async function J1({fs:t,gitdir:e,ref:r}){r=r.startsWith("refs/tags/")?r:`refs/tags/${r}`,await M.deleteRef({fs:t,gitdir:e,ref:r})}async function Wp({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n}){try{S("fs",t),S("ref",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await J1({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteTag",i}}async function Q1({fs:t,gitdir:e,oid:r}){let n=r.slice(0,2);return(await t.readdir(`${e}/objects/${n}`)).map(o=>`${n}${o}`).filter(o=>o.startsWith(r))}async function e_({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i}){let o=[],a=await t.readdir(B(r,"objects/pack"));a=a.filter(s=>s.endsWith(".idx"));for(let s of a){let d=`${r}/objects/pack/${s}`,c=await hl({fs:t,cache:e,filename:d,getExternalRefDelta:i});if(c.error)throw new G(c.error);for(let l of c.offsets.keys())l.startsWith(n)&&o.push(l)}return o}async function t_({fs:t,cache:e,gitdir:r,oid:n}){let i=s=>ie({fs:t,cache:e,gitdir:r,oid:s}),o=await Q1({fs:t,gitdir:r,oid:n}),a=await e_({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i});for(let s of a)o.indexOf(s)===-1&&o.push(s);if(o.length===1)return o[0];throw o.length>1?new Hn("oids",n,o):new Q(`an object matching "${n}"`)}async function qp({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await t_({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.expandOid",o}}async function Zp({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n}){try{S("fs",t),S("gitdir",r),S("ref",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await M.expand({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.expandRef",i}}async function gl({fs:t,cache:e,gitdir:r,oids:n}){let i={},o=n.length,a=new Set,s=new Map,d=await qt.read({fs:t,gitdir:r}),c=async f=>{if(s.has(f))return s.get(f);let{object:h,type:p}=await ie({fs:t,cache:e,gitdir:r,oid:f});if(p!=="commit")throw new Ee(f,p,"commit");let m=Pe.from(h),{parent:y}=m.parseHeaders(),g=d.has(f)?[]:y;return s.set(f,g),g},l=n.map((f,h)=>({index:h,oid:f}));for(;l.length;){for(let{oid:h,index:p}of l)await c(h),i[h]||(i[h]=new Set),i[h].add(p),i[h].size===o&&a.add(h);let f=new Map;for(let{oid:h,index:p}of l)if(!a.has(h))for(let m of await c(h))(!i[m]||!i[m].has(p))&&f.set(m+":"+p,{oid:m,index:p});l=Array.from(f.values())}if(a.size<2)return[...a];let u=new Set;for(let f of a){let h=[...await c(f)],p=new Set;for(;h.length;){let m=h.pop();p.has(m)||(p.add(m),a.has(m)?u.add(m):h.push(...await c(m)))}}return[...a].filter(f=>!u.has(f))}async function Vp({fs:t,cache:e,dir:r,gitdir:n,ours:i,theirs:o,fastForward:a=!0,fastForwardOnly:s=!1,dryRun:d=!1,noUpdateBranch:c=!1,abortOnConflict:l=!0,message:u,author:f,committer:h,signingKey:p,onSign:m,mergeDriver:y,allowUnrelatedHistories:g=!1}){i===void 0&&(i=await Zt({fs:t,gitdir:n,fullname:!0})),i=await M.expand({fs:t,gitdir:n,ref:i}),o=await M.expand({fs:t,gitdir:n,ref:o});let v=await M.resolve({fs:t,gitdir:n,ref:i}),_=await M.resolve({fs:t,gitdir:n,ref:o}),T=await gl({fs:t,cache:e,gitdir:n,oids:[v,_]});if(T.length!==1)if(T.length===0&&g)T.push("4b825dc642cb6eb9a060e54bf8d69288fbee4904");else throw new Jr;let C=T[0];if(C===_)return{oid:v,alreadyMerged:!0};if(a&&C===v)return!d&&!c&&await M.writeRef({fs:t,gitdir:n,ref:i,value:_}),{oid:_,fastForward:!0};{if(s)throw new Zn;let A=await de.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async x=>Fp({fs:t,cache:e,dir:r,gitdir:n,index:x,ourOid:v,theirOid:_,baseOid:C,ourName:fr(i),baseName:"base",theirName:fr(o),dryRun:d,abortOnConflict:l,mergeDriver:y}));if(A instanceof gr)throw A;return u||(u=`Merge branch '${fr(o)}' into ${fr(i)}`),{oid:await ii({fs:t,cache:e,gitdir:n,message:u,ref:i,tree:A,parent:[v,_],author:f,committer:h,signingKey:p,onSign:m,dryRun:d,noUpdateBranch:c}),tree:A,mergeCommit:!0}}}async function Kp({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,dir:d,gitdir:c,ref:l,url:u,remote:f,remoteRef:h,prune:p,pruneTags:m,fastForward:y,fastForwardOnly:g,corsProxy:v,singleBranch:_,headers:T,author:C,committer:A,signingKey:b}){try{if(!l){let E=await Zt({fs:t,gitdir:c});if(!E)throw new Be("ref");l=E}let{fetchHead:x,fetchHeadDescription:w}=await ml({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:c,corsProxy:v,ref:l,url:u,remote:f,remoteRef:h,singleBranch:_,headers:T,prune:p,pruneTags:m});await Vp({fs:t,cache:e,gitdir:c,ours:l,theirs:x,fastForward:y,fastForwardOnly:g,message:`Merge ${w}`,author:C,committer:A,signingKey:b,dryRun:!1,noUpdateBranch:!1}),await pl({fs:t,cache:e,onProgress:n,dir:d,gitdir:c,ref:l,remote:f,noCheckout:!1})}catch(x){throw x.caller="git.pull",x}}async function Xp({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:d=B(s,".git"),ref:c,url:l,remote:u,remoteRef:f,corsProxy:h,singleBranch:p,headers:m={},cache:y={}}){try{S("fs",t),S("http",e),S("gitdir",d);let g={name:"",email:"",timestamp:Date.now(),timezoneOffset:0},v=new D(t),_=await H({fsp:v,dotgit:d});return await Kp({fs:v,cache:y,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:_,ref:c,url:l,remote:u,remoteRef:f,fastForwardOnly:!0,corsProxy:h,singleBranch:p,headers:m,author:g,committer:g})}catch(g){throw g.caller="git.fastForward",g}}async function Yp({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:d=B(s,".git"),ref:c,remote:l,remoteRef:u,url:f,corsProxy:h,depth:p=null,since:m=null,exclude:y=[],relative:g=!1,tags:v=!1,singleBranch:_=!1,headers:T={},prune:C=!1,pruneTags:A=!1,cache:b={}}){try{S("fs",t),S("http",e),S("gitdir",d);let x=new D(t),w=await H({fsp:x,dotgit:d});return await ml({fs:x,cache:b,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,gitdir:w,ref:c,remote:l,remoteRef:u,url:f,corsProxy:h,depth:p,since:m,exclude:y,relative:g,tags:v,singleBranch:_,headers:T,prune:C,pruneTags:A})}catch(x){throw x.caller="git.fetch",x}}async function Jp({fs:t,dir:e,gitdir:r=B(e,".git"),oids:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("oids",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await gl({fs:o,cache:i,gitdir:a,oids:n})}catch(o){throw o.caller="git.findMergeBase",o}}async function Qp({fs:t,filepath:e}){if(await t.exists(B(e,".git")))return e;{let r=mr(e);if(r===e)throw new Q(`git root for ${e}`);return Qp({fs:t,filepath:r})}}async function em({fs:t,filepath:e}){try{return S("fs",t),S("filepath",e),await Qp({fs:new D(t),filepath:e})}catch(r){throw r.caller="git.findRoot",r}}async function di({fs:t,dir:e,gitdir:r=B(e,".git"),path:n}){try{S("fs",t),S("gitdir",r),S("path",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await ti({fs:i,gitdir:o,path:n})}catch(i){throw i.caller="git.getConfig",i}}async function r_({fs:t,gitdir:e,path:r}){return(await le.get({fs:t,gitdir:e})).getall(r)}async function tm({fs:t,dir:e,gitdir:r=B(e,".git"),path:n}){try{S("fs",t),S("gitdir",r),S("path",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await r_({fs:i,gitdir:o,path:n})}catch(i){throw i.caller="git.getConfigAll",i}}function cp(t,e,r){let n=e.split("/"),i=n.pop();if(i==="__proto__"||n.includes("__proto__"))return;let o=t;for(let a of n)Object.prototype.hasOwnProperty.call(o,a)||(o[a]={}),o=o[a];o[i]=r}async function rm({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1}){try{S("http",t),S("url",o);let c=await nn.getRemoteHelperFor({url:o}).discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:1}),l={capabilities:[...c.capabilities]};for(let[u,f]of c.refs)cp(l,u,f);for(let[u,f]of c.symrefs)cp(l,u,f);return l}catch(d){throw d.caller="git.getRemoteInfo",d}}function nm(t,e,r,n){let i=[];for(let[o,a]of t.refs){if(e&&!o.startsWith(e))continue;if(o.endsWith("^{}")){if(n){let d=o.replace("^{}",""),c=i[i.length-1],l=(c==null?void 0:c.ref)===d?c:i.find(u=>u.ref===d);l!==void 0&&(l.peeled=a)}continue}let s={ref:o,oid:a};r&&t.symrefs.has(o)&&(s.target=t.symrefs.get(o)),i.push(s)}return i}async function im({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1,protocolVersion:d=2}){try{S("http",t),S("url",o);let l=await nn.getRemoteHelperFor({url:o}).discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:d});if(l.protocolVersion===2)return{protocolVersion:l.protocolVersion,capabilities:l.capabilities2};let u={};for(let f of l.capabilities){let[h,p]=f.split("=");p?u[h]=p:u[h]=!0}return{protocolVersion:1,capabilities:u,refs:nm(l,void 0,!0,!0)}}catch(c){throw c.caller="git.getRemoteInfo2",c}}async function n_({type:t,object:e,format:r="content",oid:n=void 0}){return r!=="deflated"&&(r!=="wrapped"&&(e=Gt.wrap({type:t,object:e})),n=await yt(e)),{oid:n,object:e}}async function om({object:t}){try{S("object",t),typeof t=="string"?t=Buffer.from(t,"utf8"):t instanceof Uint8Array||(t=new Uint8Array(t));let e="blob",{oid:r,object:n}=await n_({type:e,format:"content",object:t});return{oid:r,type:e,object:n,format:"wrapped"}}catch(e){throw e.caller="git.hashBlob",e}}async function i_({fs:t,cache:e,onProgress:r,dir:n,gitdir:i,filepath:o}){try{o=B(n,o);let a=await t.read(o),s=c=>ie({fs:t,cache:e,gitdir:i,oid:c}),d=await Dn.fromPack({pack:a,getExternalRefDelta:s,onProgress:r});return await t.write(o.replace(/\.pack$/,".idx"),await d.toBuffer()),{oids:[...d.hashes]}}catch(a){throw a.caller="git.indexPack",a}}async function am({fs:t,onProgress:e,dir:r,gitdir:n=B(r,".git"),filepath:i,cache:o={}}){try{S("fs",t),S("dir",r),S("gitdir",r),S("filepath",i);let a=new D(t),s=await H({fsp:a,dotgit:n});return await i_({fs:a,cache:o,onProgress:e,dir:r,gitdir:s,filepath:i})}catch(a){throw a.caller="git.indexPack",a}}async function Ao({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:B(r,".git"),defaultBranch:i="master"}){try{S("fs",t),S("gitdir",n),e||S("dir",r);let o=new D(t),a=await H({fsp:o,dotgit:n});return await zp({fs:o,bare:e,dir:r,gitdir:a,defaultBranch:i})}catch(o){throw o.caller="git.init",o}}async function sm({fs:t,cache:e,gitdir:r,oid:n,ancestor:i,depth:o}){let a=await qt.read({fs:t,gitdir:r});if(!n)throw new Be("oid");if(!i)throw new Be("ancestor");if(n===i)return!1;let s=[n],d=new Set,c=0;for(;s.length;){if(c++===o)throw new Kn(o);let l=s.shift(),{type:u,object:f}=await ie({fs:t,cache:e,gitdir:r,oid:l});if(u!=="commit")throw new Ee(l,u,"commit");let h=Pe.from(f).parse();for(let p of h.parent)if(p===i)return!0;if(!a.has(l))for(let p of h.parent)d.has(p)||(s.push(p),d.add(p))}return!1}async function lm({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,ancestor:i,depth:o=-1,cache:a={}}){try{S("fs",t),S("gitdir",r),S("oid",n),S("ancestor",i);let s=new D(t),d=await H({fsp:s,dotgit:r});return await sm({fs:s,cache:a,gitdir:d,oid:n,ancestor:i,depth:o})}catch(s){throw s.caller="git.isDescendent",s}}async function Io({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n}){try{S("fs",t),S("dir",e),S("gitdir",r),S("filepath",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return jt.isIgnored({fs:i,dir:e,gitdir:o,filepath:n})}catch(i){throw i.caller="git.isIgnored",i}}async function ui({fs:t,dir:e,gitdir:r=B(e,".git"),remote:n}){try{S("fs",t),S("gitdir",r);let i=new D(t),o=await H({fsp:i,dotgit:r});return M.listBranches({fs:i,gitdir:o,remote:n})}catch(i){throw i.caller="git.listBranches",i}}async function o_({fs:t,gitdir:e,ref:r,cache:n}){if(r){let i=await M.resolve({gitdir:e,fs:t,ref:r}),o=[];return await cm({fs:t,cache:n,gitdir:e,oid:i,filenames:o,prefix:""}),o}else return de.acquire({fs:t,gitdir:e,cache:n},async function(i){return i.entries.map(o=>o.path)})}async function cm({fs:t,cache:e,gitdir:r,oid:n,filenames:i,prefix:o}){let{tree:a}=await an({fs:t,cache:e,gitdir:r,oid:n});for(let s of a)s.type==="tree"?await cm({fs:t,cache:e,gitdir:r,oid:s.oid,filenames:i,prefix:B(o,s.path)}):i.push(B(o,s.path))}async function Ro({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,cache:i={}}){try{S("fs",t),S("gitdir",r);let o=new D(t),a=await H({fsp:o,dotgit:r});return await o_({fs:o,cache:i,gitdir:a,ref:n})}catch(o){throw o.caller="git.listFiles",o}}async function a_({fs:t,cache:e,gitdir:r,ref:n}){let i;try{i=await M.resolve({gitdir:r,fs:t,ref:n})}catch(s){if(s instanceof Q)return[]}return(await an({fs:t,cache:e,gitdir:r,oid:i})).tree.map(s=>({target:s.path,note:s.oid}))}async function dm({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n="refs/notes/commits",cache:i={}}){try{S("fs",t),S("gitdir",r),S("ref",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await a_({fs:o,cache:i,gitdir:a,ref:n})}catch(o){throw o.caller="git.listNotes",o}}async function um({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n}){try{S("fs",t),S("gitdir",r);let i=new D(t),o=await H({fsp:i,dotgit:r});return M.listRefs({fs:i,gitdir:o,filepath:n})}catch(i){throw i.caller="git.listRefs",i}}async function s_({fs:t,gitdir:e}){let r=await le.get({fs:t,gitdir:e}),n=await r.getSubsections("remote");return Promise.all(n.map(async o=>{let a=await r.get(`remote.${o}.url`);return{remote:o,url:a}}))}async function Bo({fs:t,dir:e,gitdir:r=B(e,".git")}){try{S("fs",t),S("gitdir",r);let n=new D(t),i=await H({fsp:n,dotgit:r});return await s_({fs:n,gitdir:i})}catch(n){throw n.caller="git.listRemotes",n}}async function l_(t){let e=se.streamReader(t),r=[],n;for(;n=await e(),n!==!0;){if(n===null)continue;n=n.toString("utf8").replace(/\n$/,"");let[i,o,...a]=n.split(" "),s={ref:o,oid:i};for(let d of a){let[c,l]=d.split(":");c==="symref-target"?s.target=l:c==="peeled"&&(s.peeled=l)}r.push(s)}return r}async function c_({prefix:t,symrefs:e,peelTags:r}){let n=[];return n.push(se.encode(`command=ls-refs
`)),n.push(se.encode(`agent=${ko.agent}
`)),(r||e||t)&&n.push(se.delim()),r&&n.push(se.encode("peel")),e&&n.push(se.encode("symrefs")),t&&n.push(se.encode(`ref-prefix ${t}`)),n.push(se.flush()),n}async function fm({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1,protocolVersion:d=2,prefix:c,symrefs:l,peelTags:u}){try{S("http",t),S("url",o);let f=await rn.discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:d});if(f.protocolVersion===1)return nm(f,c,l,u);let h=await c_({prefix:c,symrefs:l,peelTags:u}),p=await rn.connect({http:t,auth:f.auth,headers:a,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,body:h});return l_(p.body)}catch(f){throw f.caller="git.listServerRefs",f}}async function Oo({fs:t,dir:e,gitdir:r=B(e,".git")}){try{S("fs",t),S("gitdir",r);let n=new D(t),i=await H({fsp:n,dotgit:r});return M.listTags({fs:n,gitdir:i})}catch(n){throw n.caller="git.listTags",n}}function d_(t,e){return t.committer.timestamp-e.committer.timestamp}var u_="e69de29bb2d1d6434b8b29ae775ad8c2e48c5391";async function dp({fs:t,cache:e,gitdir:r,oid:n,fileId:i}){if(i===u_)return;let o=n,a,s=await tn({fs:t,cache:e,gitdir:r,oid:n}),d=s.tree;return i===s.oid?a=s.path:(a=await hm({fs:t,cache:e,gitdir:r,tree:d,fileId:i,oid:o}),Array.isArray(a)&&(a.length===0?a=void 0:a.length===1&&(a=a[0]))),a}async function hm({fs:t,cache:e,gitdir:r,tree:n,fileId:i,oid:o,filepaths:a=[],parentPath:s=""}){let d=n.entries().map(function(c){let l;return c.oid===i?(l=B(s,c.path),a.push(l)):c.type==="tree"&&(l=ie({fs:t,cache:e,gitdir:r,oid:c.oid}).then(function({object:u}){return hm({fs:t,cache:e,gitdir:r,tree:Oe.from(u),fileId:i,oid:o,filepaths:a,parentPath:B(s,c.path)})})),l});return await Promise.all(d),a}async function f_({fs:t,cache:e,gitdir:r,filepath:n,ref:i,depth:o,since:a,force:s,follow:d,includeChanges:c}){let l=typeof a>"u"?void 0:Math.floor(a.valueOf()/1e3),u=[],f=await qt.read({fs:t,gitdir:r}),h=await M.resolve({fs:t,gitdir:r,ref:i}),p=[await wt({fs:t,cache:e,gitdir:r,oid:h})],m,y,g,v;function _(T){v&&n&&u.push(T)}for(;p.length>0;){let T=p.pop();if(l!==void 0&&T.commit.committer.timestamp<=l)break;if(n){let C;try{C=await Op({fs:t,cache:e,gitdir:r,oid:T.commit.tree,filepath:n}),g&&(m!==C.oid||y!==C.mode)&&u.push(g),m=C.oid,y=C.mode,g=T,v=!0}catch(A){if(A instanceof Q){let b=d&&m;if(b&&(b=await dp({fs:t,cache:e,gitdir:r,oid:T.commit.tree,fileId:m}),b))if(Array.isArray(b)){if(g){let x=await dp({fs:t,cache:e,gitdir:r,oid:g.commit.tree,fileId:m});if(Array.isArray(x))if(b=b.filter(w=>x.indexOf(w)===-1),b.length===1)b=b[0],n=b,g&&u.push(g);else{b=!1,g&&u.push(g);break}}}else n=b,g&&u.push(g);if(!b){if(v&&m&&(u.push(g),!s))break;if(!s&&!d)throw A}g=T,v=!1}else throw A}}else u.push(T);if(o!==void 0&&u.length===o){_(T);break}if(!f.has(T.oid))for(let C of T.commit.parent){let A=await wt({fs:t,cache:e,gitdir:r,oid:C});p.map(b=>b.oid).includes(A.oid)||p.push(A)}p.length===0&&_(T),p.sort((C,A)=>d_(C.commit,A.commit))}if(c)for(let T of u)T.commit.changes=await h_({fs:t,cache:e,gitdir:r,commit:T,shallow:f.has(T.oid)});return u}async function h_({fs:t,cache:e,gitdir:r,commit:n,shallow:i}){let o=i||!n.commit.parent[0]?"4b825dc642cb6eb9a060e54bf8d69288fbee4904":n.commit.parent[0];return Tt({fs:t,cache:e,gitdir:r,trees:[ye({ref:n.oid}),ye({ref:o})],map:async(a,[s,d])=>{let[c,l]=await Promise.all([s&&s.type(),d&&d.type()]);if(c==="tree")return l&&l!=="tree"?[null,await d.oid(),a]:void 0;if(l==="tree")return c?[await s.oid(),null,a]:void 0;let[u,f]=await Promise.all([s?s.oid():null,d?d.oid():null]);if(u!==f)return[u,f,a]}})}async function Po({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,ref:i="HEAD",depth:o,since:a,force:s,follow:d,includeChanges:c=!1,cache:l={}}){try{S("fs",t),S("gitdir",r),S("ref",i);let u=new D(t),f=await H({fsp:u,dotgit:r});return await f_({fs:u,cache:l,gitdir:f,filepath:n,ref:i,depth:o,since:a,force:s,follow:d,includeChanges:c})}catch(u){throw u.caller="git.log",u}}async function pm({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),ours:i,theirs:o,fastForward:a=!0,fastForwardOnly:s=!1,dryRun:d=!1,noUpdateBranch:c=!1,abortOnConflict:l=!0,message:u,author:f,committer:h,signingKey:p,cache:m={},mergeDriver:y,allowUnrelatedHistories:g=!1}){try{S("fs",t),p&&S("onSign",e);let v=new D(t),_=await H({fsp:v,dotgit:n}),T=await Wt({fs:v,gitdir:_,author:f});if(!T&&(!s||!a))throw new _e("author");let C=await br({fs:v,gitdir:_,author:T,committer:h});if(!C&&(!s||!a))throw new _e("committer");return await Vp({fs:v,cache:m,dir:r,gitdir:_,ours:i,theirs:o,fastForward:a,fastForwardOnly:s,dryRun:d,noUpdateBranch:c,abortOnConflict:l,message:u,author:T,committer:C,signingKey:p,onSign:e,mergeDriver:y,allowUnrelatedHistories:g})}catch(v){throw v.caller="git.merge",v}}var p_={commit:16,tree:32,blob:48,tag:64,ofs_delta:96,ref_delta:112};async function mm({fs:t,cache:e,dir:r,gitdir:n=B(r,".git"),oids:i}){let o=new fl.default,a=[];function s(l,u){let f=Buffer.from(l,u);a.push(f),o.update(f)}async function d({stype:l,object:u}){let f=p_[l],h=u.length,p=h>15?128:0,m=h&15;h=h>>>4;let y=(p|f|m).toString(16);for(s(y,"hex");p;)p=h>127?128:0,y=p|h&127,s(ul(2,y),"hex"),h=h>>>7;s(Buffer.from(await Tp(u)))}s("PACK"),s("00000002","hex"),s(ul(8,i.length),"hex");for(let l of i){let{type:u,object:f}=await ie({fs:t,cache:e,gitdir:n,oid:l});await d({write:s,object:f,stype:u})}let c=o.digest();return a.push(c),a}async function m_({fs:t,cache:e,gitdir:r,oids:n,write:i}){let o=await mm({fs:t,cache:e,gitdir:r,oids:n}),a=Buffer.from(await po(o)),d=`pack-${a.slice(-20).toString("hex")}.pack`;return i?(await t.write(B(r,`objects/pack/${d}`),a),{filename:d}):{filename:d,packfile:new Uint8Array(a)}}async function gm({fs:t,dir:e,gitdir:r=B(e,".git"),oids:n,write:i=!1,cache:o={}}){try{S("fs",t),S("gitdir",r),S("oids",n);let a=new D(t),s=await H({fsp:a,dotgit:r});return await m_({fs:a,cache:o,gitdir:s,oids:n,write:i})}catch(a){throw a.caller="git.packObjects",a}}async function No({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:d=B(s,".git"),ref:c,url:l,remote:u,remoteRef:f,prune:h=!1,pruneTags:p=!1,fastForward:m=!0,fastForwardOnly:y=!1,corsProxy:g,singleBranch:v,headers:_={},author:T,committer:C,signingKey:A,cache:b={}}){try{S("fs",t),S("gitdir",d);let x=new D(t),w=await H({fsp:x,dotgit:d}),E=await Wt({fs:x,gitdir:w,author:T});if(!E)throw new _e("author");let k=await br({fs:x,gitdir:w,author:E,committer:C});if(!k)throw new _e("committer");return await Kp({fs:x,cache:b,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:w,ref:c,url:l,remote:u,remoteRef:f,fastForward:m,fastForwardOnly:y,corsProxy:g,singleBranch:v,headers:_,author:E,committer:k,signingKey:A,prune:h,pruneTags:p})}catch(x){throw x.caller="git.pull",x}}async function g_({fs:t,cache:e,dir:r,gitdir:n=B(r,".git"),start:i,finish:o}){let a=await qt.read({fs:t,gitdir:n}),s=new Set,d=new Set;for(let u of i)s.add(await M.resolve({fs:t,gitdir:n,ref:u}));for(let u of o)try{let f=await M.resolve({fs:t,gitdir:n,ref:u});d.add(f)}catch{}let c=new Set;async function l(u){c.add(u);let{type:f,object:h}=await ie({fs:t,cache:e,gitdir:n,oid:u});if(f==="tag"){let m=He.from(h).headers().object;return l(m)}if(f!=="commit")throw new Ee(u,f,"commit");if(!a.has(u)){let m=Pe.from(h).headers().parent;for(u of m)!d.has(u)&&!c.has(u)&&await l(u)}}for(let u of s)await l(u);return c}async function Js({fs:t,cache:e,dir:r,gitdir:n=B(r,".git"),oids:i}){let o=new Set;async function a(s){if(o.has(s))return;o.add(s);let{type:d,object:c}=await ie({fs:t,cache:e,gitdir:n,oid:s});if(d==="tag"){let u=He.from(c).headers().object;await a(u)}else if(d==="commit"){let u=Pe.from(c).headers().tree;await a(u)}else if(d==="tree"){let l=Oe.from(c);for(let u of l)u.type==="blob"&&o.add(u.oid),u.type==="tree"&&await a(u.oid)}}for(let s of i)await a(s);return o}async function w_(t){let e={},r="",n=se.streamReader(t),i=await n();for(;i!==!0;)i!==null&&(r+=i.toString("utf8")+`
`),i=await n();let o=r.toString("utf8").split(`
`);if(i=o.shift(),!i.startsWith("unpack "))throw new yr('unpack ok" or "unpack [error message]',i);e.ok=i==="unpack ok",e.ok||(e.error=i.slice(7)),e.refs={};for(let a of o){if(a.trim()==="")continue;let s=a.slice(0,2),d=a.slice(3),c=d.indexOf(" ");c===-1&&(c=d.length);let l=d.slice(0,c),u=d.slice(c+1);e.refs[l]={ok:s==="ok",error:u}}return e}async function y_({capabilities:t=[],triplets:e=[]}){let r=[],n=`\0 ${t.join(" ")}`;for(let i of e)r.push(se.encode(`${i.oldoid} ${i.oid} ${i.fullRef}${n}
`)),n="";return r.push(se.flush()),r}async function b_({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,onPrePush:d,gitdir:c,ref:l,remoteRef:u,remote:f,url:h,force:p=!1,delete:m=!1,corsProxy:y,headers:g={},signal:v}){let _=l||await Zt({fs:t,gitdir:c});if(typeof _>"u")throw new Be("ref");let T=await le.get({fs:t,gitdir:c});f=f||await T.get(`branch.${_}.pushRemote`)||await T.get("remote.pushDefault")||await T.get(`branch.${_}.remote`)||"origin";let C=h||await T.get(`remote.${f}.pushurl`)||await T.get(`remote.${f}.url`);if(typeof C>"u")throw new Be("remote OR url");let A=u||await T.get(`branch.${_}.merge`);if(typeof C>"u")throw new Be("remoteRef");y===void 0&&(y=await T.get("http.corsProxy"));let b=await M.expand({fs:t,gitdir:c,ref:_}),x=m?"0000000000000000000000000000000000000000":await M.resolve({fs:t,gitdir:c,ref:b}),w=nn.getRemoteHelperFor({url:C}),E=await w.discover({http:r,onAuth:mo({config:T,onAuth:o}),onAuthSuccess:a,onAuthFailure:mo({config:T,onAuth:s}),corsProxy:y,service:"git-receive-pack",url:C,headers:g,protocolVersion:1,signal:v}),k=E.auth,I;if(!A)I=b;else try{I=await M.expandAgainstMap({ref:A,map:E.refs})}catch(Z){if(Z instanceof Q)I=A.startsWith("refs/")?A:`refs/heads/${A}`;else throw Z}let O=E.refs.get(I)||"0000000000000000000000000000000000000000";if(d&&!await d({remote:f,url:C,localRef:{ref:m?"(delete)":b,oid:x},remoteRef:{ref:I,oid:O}}))throw new en;let L=!E.capabilities.has("no-thin"),z=new Set;if(!m){let Z=[...E.refs.values()],Me=new Set;if(O!=="0000000000000000000000000000000000000000"){let ce=[];try{ce=await gl({fs:t,cache:e,gitdir:c,oids:[x,O]})}catch{ce=[]}for(let be of ce)Z.push(be);L&&(Me=await Js({fs:t,cache:e,gitdir:c,oids:ce}))}if(!Z.includes(x)){let ce=await g_({fs:t,cache:e,gitdir:c,start:[x],finish:Z});z=await Js({fs:t,cache:e,gitdir:c,oids:ce})}if(L){try{let ce=await M.resolve({fs:t,gitdir:c,ref:`refs/remotes/${f}/HEAD`,depth:2}),{oid:be}=await M.resolveAgainstMap({ref:ce.replace(`refs/remotes/${f}/`,""),fullref:ce,map:E.refs}),ne=[be];for(let Yt of await Js({fs:t,cache:e,gitdir:c,oids:ne}))Me.add(Yt)}catch{}for(let ce of Me)z.delete(ce)}if(x===O&&(p=!0),!p){if(b.startsWith("refs/tags")&&O!=="0000000000000000000000000000000000000000")throw new Qr("tag-exists");if(x!=="0000000000000000000000000000000000000000"&&O!=="0000000000000000000000000000000000000000"&&!await sm({fs:t,cache:e,gitdir:c,oid:x,ancestor:O,depth:-1}))throw new Qr("not-fast-forward")}}let N=Up([...E.capabilities],["report-status","side-band-64k",`agent=${ko.agent}`]),P=await y_({capabilities:N,triplets:[{oldoid:O,oid:x,fullRef:I}]}),F=m?[]:await mm({fs:t,cache:e,gitdir:c,oids:[...z]}),U=await w.connect({http:r,onProgress:n,corsProxy:y,service:"git-receive-pack",url:C,auth:k,headers:g,body:[...P,...F],signal:v}),{packfile:fe,progress:K}=await go.demux(U.body);if(i){let Z=Gp(K);si(Z,async Me=>{await i(Me)})}let re=await w_(fe);if(U.headers&&(re.headers=U.headers),f&&re.ok&&re.refs[I].ok&&!b.startsWith("refs/tags")){let Z=`refs/remotes/${f}/${I.replace("refs/heads/","")}`;m?await M.deleteRef({fs:t,gitdir:c,ref:Z}):await M.writeRef({fs:t,gitdir:c,ref:Z,value:x})}if(re.ok&&Object.values(re.refs).every(Z=>Z.ok))return re;{let Z=Object.entries(re.refs).filter(([Me,ce])=>!ce.ok).map(([Me,ce])=>`
  - ${Me}: ${ce.error}`).join("");throw new Vn(Z,re)}}async function $o({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPrePush:s,dir:d,gitdir:c=B(d,".git"),ref:l,remoteRef:u,remote:f="origin",url:h,force:p=!1,delete:m=!1,corsProxy:y,headers:g={},cache:v={},signal:_}){try{S("fs",t),S("http",e),S("gitdir",c);let T=new D(t),C=await H({fsp:T,dotgit:c});return await b_({fs:T,cache:v,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPrePush:s,gitdir:C,ref:l,remoteRef:u,remote:f,url:h,force:p,delete:m,corsProxy:y,headers:g,signal:_})}catch(T){throw T.caller="git.push",T}}async function wm({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=He.from(o).parse().object,wm({fs:t,cache:e,gitdir:r,oid:n});if(i!=="blob")throw new Ee(n,i,"blob");return{oid:n,blob:new Uint8Array(o)}}async function ym({fs:t,cache:e,gitdir:r,oid:n,filepath:i=void 0}){return i!==void 0&&(n=await xo({fs:t,cache:e,gitdir:r,oid:n,filepath:i})),await wm({fs:t,cache:e,gitdir:r,oid:n})}async function Mo({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,filepath:i,cache:o={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let a=new D(t),s=await H({fsp:a,dotgit:r});return await ym({fs:a,cache:o,gitdir:s,oid:n,filepath:i})}catch(a){throw a.caller="git.readBlob",a}}async function Vt({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await wt({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.readCommit",o}}async function v_({fs:t,cache:e,gitdir:r,ref:n="refs/notes/commits",oid:i}){let o=await M.resolve({gitdir:r,fs:t,ref:n}),{blob:a}=await ym({fs:t,cache:e,gitdir:r,oid:o,filepath:i});return a}async function bm({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n="refs/notes/commits",oid:i,cache:o={}}){try{S("fs",t),S("gitdir",r),S("ref",n),S("oid",i);let a=new D(t),s=await H({fsp:a,dotgit:r});return await v_({fs:a,cache:o,gitdir:s,ref:n,oid:i})}catch(a){throw a.caller="git.readNote",a}}async function vm({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,format:i="parsed",filepath:o=void 0,encoding:a=void 0,cache:s={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let d=new D(t),c=await H({fsp:d,dotgit:r});o!==void 0&&(n=await xo({fs:d,cache:s,gitdir:c,oid:n,filepath:o}));let u=await ie({fs:d,cache:s,gitdir:c,oid:n,format:i==="parsed"?"content":i});if(u.oid=n,i==="parsed")switch(u.format="parsed",u.type){case"commit":u.object=Pe.from(u.object).parse();break;case"tree":u.object=Oe.from(u.object).entries();break;case"blob":a?u.object=u.object.toString(a):(u.object=new Uint8Array(u.object),u.format="content");break;case"tag":u.object=He.from(u.object).parse();break;default:throw new Ee(u.oid,u.type,"blob|commit|tag|tree")}else(u.format==="deflated"||u.format==="wrapped")&&(u.type=u.format);return u}catch(d){throw d.caller="git.readObject",d}}async function x_({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n,format:"content"});if(i!=="tag")throw new Ee(n,i,"tag");let a=He.from(o);return{oid:n,tag:a.parse(),payload:a.payload()}}async function xm({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await x_({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.readTag",o}}async function Fo({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,filepath:i=void 0,cache:o={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let a=new D(t),s=await H({fsp:a,dotgit:r});return await an({fs:a,cache:o,gitdir:s,oid:n,filepath:i})}catch(a){throw a.caller="git.readTree",a}}async function Lo({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("filepath",n);let o=new D(t),a=await H({fsp:o,dotgit:r});await de.acquire({fs:o,gitdir:a,cache:i},async function(s){s.delete({filepath:n})})}catch(o){throw o.caller="git.remove",o}}async function __({fs:t,cache:e,onSign:r,gitdir:n,ref:i="refs/notes/commits",oid:o,author:a,committer:s,signingKey:d}){let c;try{c=await M.resolve({gitdir:n,fs:t,ref:i})}catch(p){if(!(p instanceof Q))throw p}let u=(await an({fs:t,cache:e,gitdir:n,oid:c||"4b825dc642cb6eb9a060e54bf8d69288fbee4904"})).tree;u=u.filter(p=>p.path!==o);let f=await oi({fs:t,gitdir:n,tree:u});return await ii({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tree:f,parent:c&&[c],message:`Note removed by 'isomorphic-git removeNote'
`,author:a,committer:s,signingKey:d})}async function _m({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),ref:i="refs/notes/commits",oid:o,author:a,committer:s,signingKey:d,cache:c={}}){try{S("fs",t),S("gitdir",n),S("oid",o);let l=new D(t),u=await H({fsp:l,dotgit:n}),f=await Wt({fs:l,gitdir:u,author:a});if(!f)throw new _e("author");let h=await br({fs:l,gitdir:u,author:f,committer:s});if(!h)throw new _e("committer");return await __({fs:l,cache:c,onSign:e,gitdir:u,ref:i,oid:o,author:f,committer:h,signingKey:d})}catch(l){throw l.caller="git.removeNote",l}}async function E_({fs:t,gitdir:e,oldref:r,ref:n,checkout:i=!1}){if(!Xr(n,!0))throw new De(n,hr.default.clean(n));if(!Xr(r,!0))throw new De(r,hr.default.clean(r));let o=`refs/heads/${r}`,a=`refs/heads/${n}`;if(await M.exists({fs:t,gitdir:e,ref:a}))throw new Qe("branch",n,!1);let d=await M.resolve({fs:t,gitdir:e,ref:o,depth:1});await M.writeRef({fs:t,gitdir:e,ref:a,value:d}),await M.deleteRef({fs:t,gitdir:e,ref:o});let l=await Zt({fs:t,gitdir:e,fullname:!0})===o;(i||l)&&await M.writeSymbolicRef({fs:t,gitdir:e,ref:"HEAD",value:a})}async function Em({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,oldref:i,checkout:o=!1}){try{S("fs",t),S("gitdir",r),S("ref",n),S("oldref",i);let a=new D(t),s=await H({fsp:a,dotgit:r});return await E_({fs:a,gitdir:s,ref:n,oldref:i,checkout:o})}catch(a){throw a.caller="git.renameBranch",a}}async function km({gitdir:t,type:e,object:r}){return yt(Gt.wrap({type:e,object:r}))}async function Do({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,ref:i,cache:o={}}){try{S("fs",t),S("gitdir",r),S("filepath",n);let a=new D(t),s=await H({fsp:a,dotgit:r}),d,c;try{d=await M.resolve({fs:a,gitdir:s,ref:i||"HEAD"})}catch(f){if(i)throw f}if(d)try{d=await xo({fs:a,cache:o,gitdir:s,oid:d,filepath:n})}catch{d=null}let l={ctime:new Date(0),mtime:new Date(0),dev:0,ino:0,mode:0,uid:0,gid:0,size:0},u=e&&await a.read(B(e,n));u&&(c=await km({gitdir:s,type:"blob",object:u}),d===c&&(l=await a.lstat(B(e,n)))),await de.acquire({fs:a,gitdir:s,cache:o},async function(f){f.delete({filepath:n}),d&&f.insert({filepath:n,stats:l,oid:d})})}catch(a){throw a.caller="git.reset",a}}async function xr({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,depth:i}){try{S("fs",t),S("gitdir",r),S("ref",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await M.resolve({fs:o,gitdir:a,ref:n,depth:i})}catch(o){throw o.caller="git.resolveRef",o}}async function fi({fs:t,dir:e,gitdir:r=B(e,".git"),path:n,value:i,append:o=!1}){try{S("fs",t),S("gitdir",r),S("path",n);let a=new D(t),s=await H({fsp:a,dotgit:r}),d=await le.get({fs:a,gitdir:s});o?await d.append(n,i):await d.set(n,i),await le.save({fs:a,gitdir:s,config:d})}catch(a){throw a.caller="git.setConfig",a}}async function Cm({fs:t,gitdir:e,commit:r}){let n=Pe.from(r).toObject();return await Ne({fs:t,gitdir:e,type:"commit",object:n,format:"content"})}var wo=class t{static get timezoneOffsetForRefLogEntry(){let e=new Date().getTimezoneOffset(),r=Math.abs(Math.floor(e/60)),n=Math.abs(e%60).toString().padStart(2,"0");return`${e>0?"-":"+"}${r.toString().padStart(2,"0")}${n}`}static createStashReflogEntry(e,r,n){let i=e.name.replace(/\s/g,""),o="0000000000000000000000000000000000000000",a=Math.floor(Date.now()/1e3),s=t.timezoneOffsetForRefLogEntry;return`${o} ${r} ${i} ${e.email} ${a} ${s}	${n}
`}static getStashReflogEntry(e,r=!1){return e.split(`
`).filter(o=>o).reverse().map((o,a)=>r?`stash@{${a}}: ${o.split("	")[1]}`:o)}},vr=class t{constructor({fs:e,dir:r,gitdir:n=B(r,".git")}){Object.assign(this,{fs:e,dir:r,gitdir:n,_author:null})}static get refStash(){return"refs/stash"}static get refLogsStash(){return"logs/refs/stash"}get refStashPath(){return B(this.gitdir,t.refStash)}get refLogsStashPath(){return B(this.gitdir,t.refLogsStash)}async getAuthor(){if(!this._author&&(this._author=await Wt({fs:this.fs,gitdir:this.gitdir,author:{}}),!this._author))throw new _e("author");return this._author}async getStashSHA(e,r){return await this.fs.exists(this.refStashPath)?(r||await this.readStashReflogs({parsed:!1}))[e].split(" ")[1]:null}async writeStashCommit({message:e,tree:r,parent:n}){return Cm({fs:this.fs,gitdir:this.gitdir,commit:{message:e,tree:r,parent:n,author:await this.getAuthor(),committer:await this.getAuthor()}})}async readStashCommit(e){let r=await this.readStashReflogs({parsed:!1});if(e!==0&&(e<0||e>r.length-1))throw new De(`stash@${e}`,"number that is in range of [0, num of stash pushed]");let n=await this.getStashSHA(e,r);return n?wt({fs:this.fs,cache:{},gitdir:this.gitdir,oid:n}):{}}async writeStashRef(e){return M.writeRef({fs:this.fs,gitdir:this.gitdir,ref:t.refStash,value:e})}async writeStashReflogEntry({stashCommit:e,message:r}){let n=await this.getAuthor(),i=wo.createStashReflogEntry(n,e,r),o=this.refLogsStashPath;await we(o,async()=>{let a=await this.fs.exists(o)?await this.fs.read(o,"utf8"):"";await this.fs.write(o,a+i,"utf8")})}async readStashReflogs({parsed:e=!1}){if(!await this.fs.exists(this.refLogsStashPath))return[];let r=await this.fs.read(this.refLogsStashPath,"utf8");return wo.getStashReflogEntry(r,e)}};async function Sm({fs:t,dir:e,gitdir:r,message:n=""}){let i=new vr({fs:t,dir:e,gitdir:r});await i.getAuthor();let o=await Zt({fs:t,gitdir:r,fullname:!1}),a=await M.resolve({fs:t,gitdir:r,ref:"HEAD"}),d=(await Vt({fs:t,dir:e,gitdir:r,oid:a})).commit.message,c=[a],l=null,u=ye({ref:"HEAD"}),f=await Qh({fs:t,dir:e,gitdir:r,treePair:[ye({ref:"HEAD"}),"stage"]});if(f){let y=await i.writeStashCommit({message:`stash-Index: WIP on ${o} - ${new Date().toISOString()}`,tree:f,parent:c});c.push(y),l=f,u=Ht()}let h=await Qh({fs:t,dir:e,gitdir:r,treePair:[u,"workdir"]});if(h){let y=await i.writeStashCommit({message:`stash-WorkDir: WIP on ${o} - ${new Date().toISOString()}`,tree:h,parent:[c[c.length-1]]});c.push(y),l=h}if(!l||!f&&!h)throw new Q("changes, nothing to stash");let p=(n.trim()||`WIP on ${o}`)+`: ${a.substring(0,7)} ${d}`;return{stashCommit:await i.writeStashCommit({message:p,tree:l,parent:c}),stashMsg:p,branch:o,stashMgr:i}}async function k_({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i,stashMsg:o,branch:a,stashMgr:s}=await Sm({fs:t,dir:e,gitdir:r,message:n});return await s.writeStashRef(i),await s.writeStashReflogEntry({stashCommit:i,message:o}),await At({fs:t,dir:e,gitdir:r,ref:a,track:!1,force:!0}),i}async function C_({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i}=await Sm({fs:t,dir:e,gitdir:r,message:n});return i}async function Tm({fs:t,dir:e,gitdir:r,refIdx:n=0}){let o=await new vr({fs:t,dir:e,gitdir:r}).readStashCommit(n),{parent:a=null}=o.commit?o.commit:{};if(!(!a||!Array.isArray(a)))for(let s=0;s<a.length-1;s++){let c=(await wt({fs:t,cache:{},gitdir:r,oid:a[s+1]})).commit.message.startsWith("stash-Index");await Lp({fs:t,dir:e,gitdir:r,stashCommit:a[s+1],parentCommit:a[s],wasStaged:c})}}async function Am({fs:t,dir:e,gitdir:r,refIdx:n=0}){let i=new vr({fs:t,dir:e,gitdir:r});if(!(await i.readStashCommit(n)).commit)return;let a=i.refStashPath;await we(a,async()=>{await t.exists(a)&&await t.rm(a)});let s=await i.readStashReflogs({parsed:!1});if(!s.length)return;s.splice(n,1);let d=i.refLogsStashPath;await we(d,async()=>{if(s.length){await t.write(d,s.reverse().join(`
`)+`
`,"utf8");let c=s[s.length-1].split(" ")[1];await i.writeStashRef(c)}else await t.rm(d)})}async function S_({fs:t,dir:e,gitdir:r}){return new vr({fs:t,dir:e,gitdir:r}).readStashReflogs({parsed:!0})}async function T_({fs:t,dir:e,gitdir:r}){let n=new vr({fs:t,dir:e,gitdir:r}),i=[n.refStashPath,n.refLogsStashPath];await we(i,async()=>{await Promise.all(i.map(async o=>{if(await t.exists(o))return t.rm(o)}))})}async function A_({fs:t,dir:e,gitdir:r,refIdx:n=0}){await Tm({fs:t,dir:e,gitdir:r,refIdx:n}),await Am({fs:t,dir:e,gitdir:r,refIdx:n})}async function Kt({fs:t,dir:e,gitdir:r=B(e,".git"),op:n="push",message:i="",refIdx:o=0}){S("fs",t),S("dir",e),S("gitdir",r),S("op",n);let a={push:k_,apply:Tm,drop:Am,list:S_,clear:T_,pop:A_,create:C_},s=["apply","drop","pop"];try{let d=new D(t),c=await H({fsp:d,dotgit:r});["refs","logs","logs/refs"].map(f=>B(c,f)).forEach(async f=>{await d.exists(f)||await d.mkdir(f)});let u=a[n];if(u){if(s.includes(n)&&o<0)throw new De(`stash@${o}`,"number that is in range of [0, num of stash pushed]");return await u({fs:d,dir:e,gitdir:c,message:i,refIdx:o})}throw new Error(`To be implemented: ${n}`)}catch(d){throw d.caller="git.stash",d}}async function Im({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,cache:i={},refresh:o=!0}){try{S("fs",t),S("gitdir",r),S("filepath",n);let a=new D(t),s=await H({fsp:a,dotgit:r}),d=await I_({fs:a,cache:i,gitdir:s}),c=await Rm({fs:a,cache:i,gitdir:s,tree:d,path:n}),l=await de.acquire({fs:a,gitdir:s,cache:i},async function(y){for(let g of y)if(g.path===n)return g;return null});if(c===null&&l===null&&await jt.isIgnored({fs:a,gitdir:s,dir:e,filepath:n}))return"ignored";let u=await a.lstat(B(e,n)),f=c!==null,h=l!==null,p=u!==null,m=async()=>{if(h&&!ao(l,u))return l.oid;{let g=await(await le.get({fs:a,gitdir:s})).get("core.autocrlf"),v=await a.read(B(e,n),{autocrlf:g}),_=await km({gitdir:s,type:"blob",object:v});return o&&h&&l.oid===_&&u.size!==-1&&de.acquire({fs:a,gitdir:s,cache:i},async function(T){T.insert({filepath:n,stats:u,oid:_})}),_}};if(!f&&!p&&!h)return"absent";if(!f&&!p&&h)return"*absent";if(!f&&p&&!h)return"*added";if(!f&&p&&h)return await m()===l.oid?"added":"*added";if(f&&!p&&!h)return"deleted";if(f&&!p&&h)return c===l.oid,"*deleted";if(f&&p&&!h)return await m()===c?"*undeleted":"*undeletemodified";if(f&&p&&h){let y=await m();return y===c?y===l.oid?"unmodified":"*unmodified":y===l.oid?"modified":"*modified"}}catch(a){throw a.caller="git.status",a}}async function Rm({fs:t,cache:e,gitdir:r,tree:n,path:i}){typeof i=="string"&&(i=i.split("/"));let o=i.shift();for(let a of n)if(a.path===o){if(i.length===0)return a.oid;let{type:s,object:d}=await ie({fs:t,cache:e,gitdir:r,oid:a.oid});if(s==="tree"){let c=Oe.from(d);return Rm({fs:t,cache:e,gitdir:r,tree:c,path:i})}if(s==="blob")throw new Ee(a.oid,s,"blob",i.join("/"))}return null}async function I_({fs:t,cache:e,gitdir:r}){let n;try{n=await M.resolve({fs:t,gitdir:r,ref:"HEAD"})}catch(o){if(o instanceof Q)return[]}let{tree:i}=await an({fs:t,cache:e,gitdir:r,oid:n});return i}async function hi({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n="HEAD",filepaths:i=["."],filter:o,cache:a={},ignored:s=!1,refresh:d=!0}){try{S("fs",t),S("gitdir",r),S("ref",n);let c=new D(t),l=await H({fsp:c,dotgit:r});return await Tt({fs:c,cache:a,dir:e,gitdir:l,trees:[ye({ref:n}),on({refresh:d}),Ht()],map:async function(u,[f,h,p]){if(!f&&!p&&h&&!s&&await jt.isIgnored({fs:c,dir:e,filepath:u})||!i.some(x=>Mp(u,x)))return null;if(o&&!o(u))return;let[m,y,g]=await Promise.all([f&&f.type(),h&&h.type(),p&&p.type()]),v=[m,y,g].includes("blob");if((m==="tree"||m==="special")&&!v)return;if(m==="commit")return null;if((y==="tree"||y==="special")&&!v)return;if(g==="commit")return null;if((g==="tree"||g==="special")&&!v)return;let _=m==="blob"?await f.oid():void 0,T=g==="blob"?await p.oid():void 0,C;m!=="blob"&&y==="blob"&&g!=="blob"?C="42":y==="blob"&&(C=await h.oid());let A=[void 0,_,C,T],b=A.map(x=>A.indexOf(x));return b.shift(),[u,...b]}})}catch(c){throw c.caller="git.statusMatrix",c}}async function Bm({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,object:i,force:o=!1}){try{S("fs",t),S("gitdir",r),S("ref",n);let a=new D(t);if(n===void 0)throw new Be("ref");n=n.startsWith("refs/tags/")?n:`refs/tags/${n}`;let s=await H({fsp:a,dotgit:r}),d=await M.resolve({fs:a,gitdir:s,ref:i||"HEAD"});if(!o&&await M.exists({fs:a,gitdir:s,ref:n}))throw new Qe("tag",n);await M.writeRef({fs:a,gitdir:s,ref:n,value:d})}catch(a){throw a.caller="git.tag",a}}async function Om({fs:t,dir:e,gitdir:r=B(e,".git"),cache:n={},filepath:i,oid:o,mode:a,add:s,remove:d,force:c}){try{S("fs",t),S("gitdir",r),S("filepath",i);let l=new D(t),u=await H({fsp:l,dotgit:r});if(d)return await de.acquire({fs:l,gitdir:u,cache:n},async function(h){if(!c){let p=await l.lstat(B(e,i));if(p){if(p.isDirectory())throw new zt("directory");return}}h.has({filepath:i})&&h.delete({filepath:i})});let f;if(!o){if(f=await l.lstat(B(e,i)),!f)throw new Q(`file at "${i}" on disk and "remove" not set`);if(f.isDirectory())throw new zt("directory")}return await de.acquire({fs:l,gitdir:u,cache:n},async function(h){if(!s&&!h.has({filepath:i}))throw new Q(`file at "${i}" in index and "add" not set`);let p;if(o)p={ctime:new Date(0),mtime:new Date(0),dev:0,ino:0,mode:a,uid:0,gid:0,size:0};else{p=f;let m=p.isSymbolicLink()?await l.readlink(B(e,i)):await l.read(B(e,i));o=await Ne({fs:l,gitdir:u,type:"blob",format:"content",object:m})}return h.insert({filepath:i,oid:o,stats:p}),o})}catch(l){throw l.caller="git.updateIndex",l}}function Pm(){try{return ko.version}catch(t){throw t.caller="git.version",t}}async function Ho({fs:t,dir:e,gitdir:r=B(e,".git"),trees:n,map:i,reduce:o,iterate:a,cache:s={}}){try{S("fs",t),S("gitdir",r),S("trees",n);let d=new D(t),c=await H({fsp:d,dotgit:r});return await Tt({fs:d,cache:s,dir:e,gitdir:c,trees:n,map:i,reduce:o,iterate:a})}catch(d){throw d.caller="git.walk",d}}async function Nm({fs:t,dir:e,gitdir:r=B(e,".git"),blob:n}){try{S("fs",t),S("gitdir",r),S("blob",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await Ne({fs:i,gitdir:o,type:"blob",object:n,format:"content"})}catch(i){throw i.caller="git.writeBlob",i}}async function $m({fs:t,dir:e,gitdir:r=B(e,".git"),commit:n}){try{S("fs",t),S("gitdir",r),S("commit",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await Cm({fs:i,gitdir:o,commit:n})}catch(i){throw i.caller="git.writeCommit",i}}async function Mm({fs:t,dir:e,gitdir:r=B(e,".git"),type:n,object:i,format:o="parsed",oid:a,encoding:s=void 0}){try{let d=new D(t),c=await H({fsp:d,dotgit:r});if(o==="parsed"){switch(n){case"commit":i=Pe.from(i).toObject();break;case"tree":i=Oe.from(i).toObject();break;case"blob":i=Buffer.from(i,s);break;case"tag":i=He.from(i).toObject();break;default:throw new Ee(a||"",n,"blob|commit|tag|tree")}o="content"}return a=await Ne({fs:d,gitdir:c,type:n,object:i,oid:a,format:o}),a}catch(d){throw d.caller="git.writeObject",d}}async function Uo({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,value:i,force:o=!1,symbolic:a=!1}){try{S("fs",t),S("gitdir",r),S("ref",n),S("value",i);let s=new D(t);if(!Xr(n,!0))throw new De(n,hr.default.clean(n));let d=await H({fsp:s,dotgit:r});if(!o&&await M.exists({fs:s,gitdir:d,ref:n}))throw new Qe("ref",n);a?await M.writeSymbolicRef({fs:s,gitdir:d,ref:n,value:i}):(i=await M.resolve({fs:s,gitdir:d,ref:i}),await M.writeRef({fs:s,gitdir:d,ref:n,value:i}))}catch(s){throw s.caller="git.writeRef",s}}async function R_({fs:t,gitdir:e,tag:r}){let n=He.from(r).toObject();return await Ne({fs:t,gitdir:e,type:"tag",object:n,format:"content"})}async function Fm({fs:t,dir:e,gitdir:r=B(e,".git"),tag:n}){try{S("fs",t),S("gitdir",r),S("tag",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await R_({fs:i,gitdir:o,tag:n})}catch(i){throw i.caller="git.writeTag",i}}async function Lm({fs:t,dir:e,gitdir:r=B(e,".git"),tree:n}){try{S("fs",t),S("gitdir",r),S("tree",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await oi({fs:i,gitdir:o,tree:n})}catch(i){throw i.caller="git.writeTree",i}}var B_={Errors:Ep,STAGE:Ht,TREE:ye,WORKDIR:on,add:ni,abortMerge:Sp,addNote:Np,addRemote:_o,annotatedTag:Eo,branch:ai,cherryPick:Dp,checkout:At,clone:jp,commit:li,getConfig:di,getConfigAll:tm,setConfig:fi,currentBranch:Co,deleteBranch:ci,deleteRef:So,deleteRemote:To,deleteTag:Wp,expandOid:qp,expandRef:Zp,fastForward:Xp,fetch:Yp,findMergeBase:Jp,findRoot:em,getRemoteInfo:rm,getRemoteInfo2:im,hashBlob:om,indexPack:am,init:Ao,isDescendent:lm,isIgnored:Io,listBranches:ui,listFiles:Ro,listNotes:dm,listRefs:um,listRemotes:Bo,listServerRefs:fm,listTags:Oo,log:Po,merge:pm,packObjects:gm,pull:No,push:$o,readBlob:Mo,readCommit:Vt,readNote:bm,readObject:vm,readTag:xm,readTree:Fo,remove:Lo,removeNote:_m,renameBranch:Em,resetIndex:Do,updateIndex:Om,resolveRef:xr,status:Im,statusMatrix:hi,tag:Bm,version:Pm,walk:Ho,writeBlob:Nm,writeCommit:$m,writeObject:Mm,writeRef:Uo,writeTag:Fm,writeTree:Lm,stash:Kt},O_=B_;function P_(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function N_(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:P_(t)}async function $_(t,e){let r=N_(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function M_(t){let e=0,r=[];await $_(t,o=>{r.push(o),e+=o.byteLength});let n=new Uint8Array(e),i=0;for(let o of r)n.set(o,i),i+=o.byteLength;return n}function F_(t){if(t[Symbol.asyncIterator])return t;let e=t.getReader();return{next(){return e.read()},return(){return e.releaseLock(),{}},[Symbol.asyncIterator](){return this}}}async function L_({onProgress:t,url:e,method:r="GET",headers:n={},fetchOptions:i={},body:o,signal:a}){o&&(o=await M_(o));let s=await fetch(e,{...i,method:r,headers:n,body:o,signal:a??i.signal}),d=s.body&&s.body.getReader?F_(s.body):[new Uint8Array(await s.arrayBuffer())];n={};for(let[c,l]of s.headers.entries())n[c]=l;return{url:s.url,method:s.method,statusCode:s.status,statusMessage:s.statusText,body:d,headers:n}}var D_={request:L_},wl=D_;function Dm(t){let e=new Set;for(let r of String(t??"").split(/[,;\n]/)){let n=r.trim().replace(/^\.\//,"").replace(/\/+$/,"");!n||n===".git"||/[\/\\*?\[\]]/.test(n)||e.add(n)}return[...e]}function Hm(t){let e=new Set;for(let r of t){let n=r.split("/")[0];n&&e.add(n)}return[...e]}function Um(t){let e=new Set([...t.indexTop,...t.headTop]),r=new Set(t.excluded),n=t.rootEntries.filter(o=>r.has(o)&&!e.has(o));if(n.length===0)return;let i=new Set([...t.rootEntries,...e]);for(let o of n)i.delete(o);return i.delete(".git"),[...i]}var Gm=()=>"";function zm(t){Gm=t}var Go="main";function H_(t,e,r){return{staged:r!==0?r!==t:t!==0,unstaged:r===3||r!==2&&e===2||r===t&&e===0}}var It=class{constructor(e,r){this.warnedAboutMissingProxy=!1;this.dir=e,this.corsProxy=r==null?void 0:r.corsProxy}get fs(){if(!window.fs)throw new Error("window.fs is not defined \u2014 setupGitEnv() must run before any Git operation.");return window.fs}async initRepository(e=Go){await Ao({fs:this.fs,dir:this.dir,defaultBranch:e});let r=await ui({fs:this.fs,dir:this.dir});if(r.includes(e)){await At({fs:this.fs,dir:this.dir,ref:e});return}if(r.length===0){await this.createInitialCommit(e);return}r.includes("master")&&(await ai({fs:this.fs,dir:this.dir,ref:e,checkout:!1,force:!0}),await At({fs:this.fs,dir:this.dir,ref:e}),await ci({fs:this.fs,dir:this.dir,ref:"master"}))}async createInitialCommit(e=Go){let r=`${this.dir}/.gitkeep`;await this.fs.promises.writeFile(r,""),await ni({fs:this.fs,dir:this.dir,filepath:".gitkeep"}),await li({fs:this.fs,dir:this.dir,message:" \u{1F680} Initial commit",author:{name:"Git lens Plugin",email:"plugin@acode.app"}})}async isRepo(){try{return await xr({fs:this.fs,dir:this.dir,ref:"HEAD"}),!0}catch{return!1}}async currentBranch(){return await Co({fs:this.fs,dir:this.dir,fullname:!1})??null}async hasUncommittedChanges(){return(await this.status()).some(r=>!r.isIgnored&&(r.staged||r.unstaged))}async readHeadRaw(){try{let e=await this.fs.promises.readFile(`${this.dir}/.git/HEAD`,{encoding:"utf8"});return typeof e=="string"?e.trim():new TextDecoder().decode(e).trim()}catch{return null}}async listBranches(){return ui({fs:this.fs,dir:this.dir})}async checkoutBranch(e,r){let n={fs:this.fs,dir:this.dir,ref:e,onProgress:r},i;try{i=await this.diffTrees(e,"HEAD")}catch(a){if(a.code!=="NotFoundError")throw a;await At(n);return}let o=i.map(a=>a.path);await At(o.length>0?{...n,filepaths:o}:{...n,noCheckout:!0}),await this.removeEmptyDirs(i.filter(a=>a.status==="deleted").map(a=>a.path))}async removeEmptyDirs(e){for(let r of e){let n=r.split("/").slice(0,-1);for(;n.length>0;){let i=`${this.dir}/${n.join("/")}`;try{if((await this.fs.promises.readdir(i)).length>0)break;await this.fs.promises.rmdir(i)}catch{}n.pop()}}}async createBranch(e,r=!0){await ai({fs:this.fs,dir:this.dir,ref:e,checkout:r})}async classifyRow(e,r,n,i){if(r===1&&n===1&&i===1)return null;let{staged:o,unstaged:a}=H_(r,n,i),s=await Io({fs:this.fs,dir:this.dir,filepath:e});return{filepath:e,head:r,workdir:n,stage:i,key:`${r}-${n}-${i}`,staged:s?!1:o,unstaged:s?!1:a,isIgnored:s}}async status(){let e=await this.scanPaths(),r=await hi({fs:this.fs,dir:this.dir,...e?{filepaths:e}:{}}),n=[];for(let[i,o,a,s]of r){let d=await this.classifyRow(i,o,a,s);d&&n.push(d)}return n}async scanPaths(){try{let e=Dm(Gm());if(e.length===0)return;let r=(await this.fs.promises.readdir(this.dir)).filter(o=>o!==".git");if(!r.some(o=>e.includes(o)))return;let n=Hm(await Ro({fs:this.fs,dir:this.dir})),i=[];try{let o=await xr({fs:this.fs,dir:this.dir,ref:"HEAD"}),{commit:a}=await Vt({fs:this.fs,dir:this.dir,oid:o}),{tree:s}=await Fo({fs:this.fs,dir:this.dir,oid:a.tree});i=s.map(d=>d.path)}catch{}return Um({rootEntries:r,indexTop:n,headTop:i,excluded:e})}catch(e){console.warn("[GitRepo] scanPaths falhou; usando scan completo",e);return}}async statusOne(e){let n=(await hi({fs:this.fs,dir:this.dir,filepaths:[e]}))[0];if(!n)return null;let[,i,o,a]=n;return this.classifyRow(e,i,o,a)}async add(e){await ni({fs:this.fs,dir:this.dir,filepath:e})}async addAll(e){for(let r of e)await this.add(r)}async unstage(e){await Do({fs:this.fs,dir:this.dir,filepath:e})}async remove(e){await Lo({fs:this.fs,dir:this.dir,filepath:e})}async discardChanges(e,r){r?await this.fs.promises.unlink(`${this.dir}/${e}`):await At({fs:this.fs,dir:this.dir,ref:"HEAD",filepaths:[e],force:!0})}async commit(e,r){return li({fs:this.fs,dir:this.dir,message:e,author:r})}async log(e){return(await Po({fs:this.fs,dir:this.dir,filepath:e==null?void 0:e.filepath,depth:e==null?void 0:e.depth,ref:e==null?void 0:e.ref})).map(n=>({oid:n.oid,message:n.commit.message,author:{name:n.commit.author.name,email:n.commit.author.email,timestamp:n.commit.author.timestamp},parent:n.commit.parent}))}async lastCommitFor(e){let[r]=await this.log({filepath:e,depth:1});return r??null}async getCommit(e){try{let{commit:r}=await Vt({fs:this.fs,dir:this.dir,oid:e});return{oid:e,message:r.message,author:{name:r.author.name,email:r.author.email,timestamp:r.author.timestamp},parent:r.parent,tree:r.tree}}catch(r){return console.error(`[GitRepo] getCommit("${e}") failed:`,r),null}}async changedFiles(e){let{commit:r}=await Vt({fs:this.fs,dir:this.dir,oid:e});return this.diffTrees(e,r.parent[0])}async diffTrees(e,r){let n=[ye({ref:e})];r&&n.push(ye({ref:r}));let i=[];return await Ho({fs:this.fs,dir:this.dir,trees:n,map:async(o,[a,s])=>{let[d,c]=await Promise.all([a==null?void 0:a.oid(),s==null?void 0:s.oid()]);if(d===c)return null;let[l,u]=await Promise.all([a==null?void 0:a.type(),s==null?void 0:s.type()]),f=l==="blob",h=u==="blob";return o!=="."&&(f||h)&&i.push({path:o,status:h?f?"modified":"deleted":"added"}),!0}}),i.sort((o,a)=>o.path.localeCompare(a.path))}async fileVersions(e,r){let{commit:n}=await Vt({fs:this.fs,dir:this.dir,oid:e}),i=async o=>{if(!o)return null;try{return await this.readBlobAt(o,r)}catch(a){if(a.code==="NotFoundError")return null;throw a}};return{before:await i(n.parent[0]),after:await i(e)}}async readBlobAt(e,r){let{blob:n}=await Mo({fs:this.fs,dir:this.dir,oid:e,filepath:r});return n}async listTags(){let e=await Oo({fs:this.fs,dir:this.dir});return e.length===0?[]:(await Promise.all(e.map(async n=>{try{let i=await xr({fs:this.fs,dir:this.dir,ref:`refs/tags/${n}`});return{name:n,oid:i}}catch(i){return console.warn(`[GitRepo] failed to resolve tag "${n}":`,i),null}}))).filter(n=>n!==null)}async createTag(e){let r=e.ref??"HEAD";if(e.annotated){if(!e.message)throw new Error("Annotated tag requires a message.");await Eo({fs:this.fs,dir:this.dir,ref:e.name,object:r,message:e.message,tagger:e.tagger});return}let n=await xr({fs:this.fs,dir:this.dir,ref:r});await Uo({fs:this.fs,dir:this.dir,ref:`refs/tags/${e.name}`,value:n,force:!1})}async deleteTag(e){await So({fs:this.fs,dir:this.dir,ref:`refs/tags/${e}`})}warnIfNoProxy(e){this.corsProxy||this.warnedAboutMissingProxy||(this.warnedAboutMissingProxy=!0,console.warn(`[GitRepo] ${e}() called without corsProxy configured. Against GitHub/GitLab this usually fails with an opaque CORS error. Configure options.corsProxy in the GitRepo constructor (e.g. via settings).`))}async push(e){this.warnIfNoProxy("push"),await $o({fs:this.fs,http:wl,dir:this.dir,remote:e.remote??"origin",ref:e.ref,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async pull(e){this.warnIfNoProxy("pull"),await No({fs:this.fs,http:wl,dir:this.dir,remote:e.remote??"origin",ref:e.ref,author:e.author,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async getAuthor(){let e=await di({fs:this.fs,dir:this.dir,path:"user.name"}),r=await di({fs:this.fs,dir:this.dir,path:"user.email"});return!e||!r?null:{name:e,email:r}}async setAuthor(e){await fi({fs:this.fs,dir:this.dir,path:"user.name",value:e.name}),await fi({fs:this.fs,dir:this.dir,path:"user.email",value:e.email})}async deleteBranch(e){await ci({fs:this.fs,dir:this.dir,ref:e})}async listRemotes(){return Bo({fs:this.fs,dir:this.dir})}async addRemote(e,r){await _o({fs:this.fs,dir:this.dir,remote:e,url:r})}async deleteRemote(e){await To({fs:this.fs,dir:this.dir,remote:e})}async listStashes(){let e=await Kt({fs:this.fs,dir:this.dir,op:"list"});return(Array.isArray(e)?e:typeof e=="string"?e.split(`
`).filter(n=>n.trim().length>0):[]).map((n,i)=>({index:i,label:n}))}async stashShowFiles(e){return[]}async stashPush(e){await Kt({fs:this.fs,dir:this.dir,op:"push",message:e})}async stashApply(e){await Kt({fs:this.fs,dir:this.dir,op:"apply",refIdx:e})}async stashPop(e){await Kt({fs:this.fs,dir:this.dir,op:"pop",refIdx:e})}async stashDrop(e){await Kt({fs:this.fs,dir:this.dir,op:"drop",refIdx:e})}};var X=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`,jm=X(`
  <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/>
  <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>
`),yl=X(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <path d="M6 9v6"/>
  <path d="M18 9a9 9 0 0 1-9 9"/>
  <circle cx="18" cy="6" r="3"/>
`),Wm=X(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="2" y1="12" x2="8" y2="12"/>
  <line x1="16" y1="12" x2="22" y2="12"/>
`),qm=X(`
  <circle cx="12" cy="12" r="10"/>
  <polyline points="12 6 12 12 16 14"/>
`),Zm=X(`
  <rect x="2" y="4" width="20" height="6" rx="2"/>
  <rect x="2" y="14" width="20" height="6" rx="2"/>
  <line x1="6" y1="7" x2="6.01" y2="7"/>
  <line x1="6" y1="17" x2="6.01" y2="17"/>
`),Xk=X(`
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
`),Vm=X(`
  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
  <circle cx="12" cy="7" r="4"/>
`),zo=X(`
  <path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.24H4a1 1 0 0 0-1 1v5.59a2 2 0 0 0 .59 1.41l9.58 9.59a2 2 0 0 0 2.82 0l4.59-4.59a2 2 0 0 0 .01-2.83Z"/>
  <circle cx="7.5" cy="7.5" r="1.5"/>
`),Km=X(`
  <rect x="3" y="4" width="18" height="4" rx="1"/>
  <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/>
  <line x1="10" y1="12" x2="14" y2="12"/>
`),Yk=X(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M6 9v12"/>
  <path d="M18 15V9a9 9 0 0 0-9-9"/>
`),Jk=X(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M13 6h3a2 2 0 0 1 2 2v7"/>
  <line x1="6" y1="9" x2="6" y2="21"/>
`),Xm=X(`
  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
`),Ym=X(`
  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
  <polyline points="9 12 11 14 15 10"/>
`),Qk=X(`
  <line x1="12" y1="19" x2="12" y2="5"/>
  <polyline points="5 12 12 5 19 12"/>
`),eC=X(`
  <line x1="12" y1="5" x2="12" y2="19"/>
  <polyline points="19 12 12 19 5 12"/>
`),tC=X(`
  <path d="M21.5 2v6h-6"/>
  <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
`),rC=X(`
  <circle cx="11" cy="11" r="8"/>
  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
`),nC=X(`
  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
`),iC=X(`
  <circle cx="12" cy="12" r="3"/>
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
`),Xt=X(`
  <polyline points="3 6 5 6 21 6"/>
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
`),Jm='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',Qm='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',jo='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',eg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',oC=X(`
  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
  <polyline points="13 2 13 9 20 9"/>
`),aC=X(`
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
  <polyline points="14 2 14 8 20 8"/>
  <line x1="12" y1="18" x2="12" y2="12"/>
  <line x1="9" y1="15" x2="15" y2="15"/>
`),tg=X(`
  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
`),sC=X(`
  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
`),bl=X(`
  <polyline points="9 6 15 12 9 18"/>
`),vl=X(`
  <polyline points="6 9 12 15 18 9"/>
`);var lC=X(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <circle cx="18" cy="12" r="3"/>
  <path d="M6 9v6"/>
  <path d="M6 12h9"/>
`),cC=X(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="12" y1="2" x2="12" y2="8"/>
  <line x1="12" y1="16" x2="12" y2="22"/>
`),rg=X(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="18" cy="18" r="3"/>
  <path d="M6 9v9"/>
  <path d="M6 12h6a3 3 0 0 1 3 3v3"/>
`),dC=X(`
  <circle cx="12" cy="12" r="10"/>
  <circle cx="12" cy="12" r="6"/>
  <circle cx="12" cy="12" r="2"/>
`),ng=X(`
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
  <path d="M3 3v5h5"/>
  <path d="M12 7v5l4 2"/>
`);var Te=class{constructor(e){this.badgeEl=null;this.isOpen=e.defaultOpen??!0,this.onToggle=e.onToggle,this.highlightOpen=e.highlightOpen??!0,this.element=document.createElement("div"),this.element.className="gl-tile",this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl=document.createElement("button"),this.headerEl.type="button",this.headerEl.className="gl-tile__header",this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.headerEl.setAttribute("aria-controls",`gl-tile-body-${Math.random().toString(36).slice(2,9)}`),this.chevronEl=document.createElement("span"),this.chevronEl.className="gl-tile__chevron",this.chevronEl.innerHTML=this.isOpen?vl:bl,this.iconEl=document.createElement("span"),this.iconEl.className="gl-tile__icon",e.icon?this.iconEl.innerHTML=e.icon:this.iconEl.style.display="none",e.accentColor&&(this.iconEl.style.color=e.accentColor),this.titleEl=document.createElement("span"),this.titleEl.className="gl-tile__title",this.titleEl.textContent=e.title,this.headerEl.append(this.chevronEl,this.iconEl,this.titleEl),e.badge&&this.setBadge(e.badge),this.headerEl.addEventListener("click",()=>this.toggle()),this.bodyEl=document.createElement("div"),this.bodyEl.className="gl-tile__body",this.bodyEl.id=this.headerEl.getAttribute("aria-controls")??"",this.bodyEl.style.display=this.isOpen?"":"none",this.element.append(this.headerEl,this.bodyEl)}setIcon(e){e?(this.iconEl.innerHTML=e,this.iconEl.style.display=""):(this.iconEl.innerHTML="",this.iconEl.style.display="none")}setAccentColor(e){this.iconEl.style.color=e??""}setBadge(e,r="default"){var n;e?(this.badgeEl||(this.badgeEl=document.createElement("span"),this.badgeEl.className="gl-tile__badge",this.headerEl.appendChild(this.badgeEl)),this.badgeEl.textContent=e,this.badgeEl.classList.toggle("gl-tile__badge--red",r==="red")):((n=this.badgeEl)==null||n.remove(),this.badgeEl=null)}toggle(e=!this.isOpen){var r;this.isOpen=e,this.render(),(r=this.onToggle)==null||r.call(this,this.isOpen)}setTitle(e){this.titleEl.textContent=e}setContent(e){if(this.bodyEl.innerHTML="",typeof e=="string"){this.bodyEl.textContent=e;return}let r=Array.isArray(e)?e:[e];for(let n of r)this.bodyEl.appendChild(n)}render(){this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.bodyEl.style.display=this.isOpen?"":"none",this.chevronEl.innerHTML=this.isOpen?vl:bl}};function pe(t="Carregando..."){let e=document.createElement("div");e.className="gl-loading";let r=document.createElement("span");r.className="gl-loading__spinner",r.setAttribute("aria-hidden","true"),e.appendChild(r);let n=document.createElement("p");return n.className="gl-loading__text",n.textContent=t,e.appendChild(n),e}var ig={info:"var(--primary-text-color, #ccc)",warning:"var(--git-modified, #e2b93d)",error:"var(--error-text-color, #f44)",success:"var(--git-added, #3c3)",accent:"#fafafa"};function og(){let t=document.createElement("div");t.className="gl-statusbar",t.setAttribute("role","status"),t.setAttribute("aria-live","polite");let e=document.createElement("span");e.className="gl-statusbar__text",t.appendChild(e);function r(n,i="info"){e.textContent=n,e.style.color=ig[i]??ig.info}return{element:t,setStatus:r}}function U_(t){if(t&&typeof t=="object"&&"code"in t){let e=t.code;return typeof e=="string"?e:null}return null}function G_(t){return t instanceof Error?t.message:String(t)}var ag={CheckoutConflictError:()=>({code:"CheckoutConflictError",title:"Uncommitted changes",message:"Switching branches would overwrite changes you haven't committed yet. Commit or discard those changes before switching."}),NotFoundError:t=>({code:"NotFoundError",title:"Not found",message:`Git couldn't find something it needed (branch, commit, or object). ${t}`}),AlreadyExistsError:()=>({code:"AlreadyExistsError",title:"Already exists",message:"A tag (or branch) with that name already exists. Choose another name or delete the existing one before creating it again."})};function Wo(t){let e=G_(t),r=U_(t);return r&&r in ag?ag[r](e):{code:r,title:"Git error",message:e}}var z_={success:2500,info:3e3,warning:3500,error:4500},j_={success:Jm,info:Qm,warning:jo,error:eg},W_=3,bt=null;function q_(){return bt!=null&&bt.isConnected?(document.body.lastElementChild!==bt&&document.body.appendChild(bt),bt):(bt=document.createElement("div"),bt.className="gl-toast-stack",document.body.appendChild(bt),bt)}function qo(t,e){let r=e.trim()||"Opera\xE7\xE3o conclu\xEDda",n=q_();for(;n.children.length>=W_;){let l=n.firstElementChild;l!=null&&l._dismissTimer&&clearTimeout(l._dismissTimer),l==null||l.remove()}let i=document.createElement("div");i.className=`gl-toast gl-toast--${t}`,i.setAttribute("role",t==="error"?"alert":"status");let o=document.createElement("span");o.className="gl-toast__icon",o.innerHTML=j_[t],o.setAttribute("aria-hidden","true");let a=document.createElement("span");a.className="gl-toast__text",a.textContent=r,i.append(o,a),n.appendChild(i);let s=z_[t],d=!1,c=()=>{if(d)return;d=!0,i.classList.add("gl-toast--leaving");let l=()=>{i.remove(),n.children.length||n.remove()},u=setTimeout(l,400);i.addEventListener("animationend",()=>{clearTimeout(u),l()},{once:!0})};i._dismissTimer=setTimeout(c,s),i.addEventListener("click",()=>{i._dismissTimer&&clearTimeout(i._dismissTimer),c()},{once:!0})}function Ae(t){qo("success",t)}function sg(t){qo("info",t)}function ke(t){qo("warning",t)}function et(t){qo("error",t)}function ae(t,e){let r=Wo(t);console.error(`[git] code=${r.code??"desconhecido"}`,{originalError:t,parsedInfo:r});let n=r.title!=="Erro do Git";et(n||!e?r.message:e)}var Z_=1e5;function V_(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s). A opera\xE7\xE3o pode ter ficado presa numa chamada de arquivo \u2014 tente novamente.`)),e))])}function lg(t,e,r){let n=0,i={busy:!1},o=()=>{Zo(t,e,r,i,()=>n)};if(o(),!r)return()=>{n++};let a=r.store.subscribe(()=>{o()});return()=>{n++,a()}}async function Zo(t,e,r,n,i){let o=i();t.setContent(pe("Loading branches..."));let a,s;try{[a,s]=await Promise.all([e.listBranches(),e.currentBranch()])}catch(d){if(o!==i())return;console.error("[BranchTile] falha ao carregar branches:",d),t.setContent(Q_(d,()=>Zo(t,e,r,n,i)));return}o===i()&&t.setContent(K_(t,e,a,s,r,n,i))}function K_(t,e,r,n,i,o,a){let s=document.createElement("div");if(s.className="gl-branch-tile",s.appendChild(X_(t,e,i,o,a)),r.length===0){let d=document.createElement("p");return d.className="gl-message",d.textContent="No Branch found.",s.appendChild(d),s}return s.appendChild(Y_(t,e,r,n,i,o,a)),s}function X_(t,e,r,n,i){let o=document.createElement("div");o.className="gl-branch-create";let a=document.createElement("button");a.type="button",a.className="gl-btn gl-btn--secondary gl-branch-create__toggle",a.textContent="New branch";let s=document.createElement("form");s.className="gl-branch-create__form",s.hidden=!0;let d=document.createElement("input");d.type="text",d.className="gl-branch-create__input",d.placeholder="branch-name",d.autocomplete="off",d.spellcheck=!1;let c=document.createElement("div");c.className="gl-branch-create__actions";let l=document.createElement("button");l.type="submit",l.className="gl-btn gl-btn--primary",l.textContent="Create";let u=document.createElement("button");u.type="button",u.className="gl-btn gl-btn--secondary",u.textContent="Cancel",c.append(l,u),s.append(d,c),o.append(a,s);let f=()=>{a.hidden=!0,s.hidden=!1,d.value="",d.focus()},h=()=>{s.hidden=!0,a.hidden=!1};a.addEventListener("click",f),u.addEventListener("click",h),s.addEventListener("submit",m=>{m.preventDefault();let y=d.value.trim();y&&p(y)});async function p(m){if(n.busy)return;n.busy=!0,d.disabled=!0,l.disabled=!0,u.disabled=!0;let y=l.textContent;l.textContent="Creating...";try{await e.createBranch(m,!0),await(r==null?void 0:r.tick()),r||await Zo(t,e,r,n,i)}catch(g){d.disabled=!1,l.disabled=!1,u.disabled=!1,l.textContent=y,ae(g,`N\xE3o foi poss\xEDvel criar a branch "${m}"`)}finally{n.busy=!1}}return o}function Y_(t,e,r,n,i,o,a){let s=document.createElement("ul");s.className="gl-branch-list";for(let d of r){let c=d===n,l=document.createElement("li");l.className="gl-branch-item"+(c?" gl-branch-item--current":""),l.setAttribute("role",c?"presentation":"button"),l.tabIndex=c?-1:0;let u=document.createElement("span");u.className="gl-branch-item__dot",u.setAttribute("aria-hidden","true"),l.appendChild(u);let f=document.createElement("span");if(f.className="gl-branch-item__label",f.textContent=d,l.appendChild(f),c){let h=document.createElement("span");h.className="gl-branch-item__badge",h.textContent="current",l.appendChild(h)}else{let h=()=>{J_(t,e,d,l,s,i,o,a)};l.addEventListener("click",h),l.addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),h())})}s.appendChild(l)}return s}async function J_(t,e,r,n,i,o,a,s){if(a.busy)return;a.busy=!0,i.classList.add("gl-branch-list--busy");let d=n.querySelector(".gl-branch-item__label"),c=(d==null?void 0:d.textContent)??r;d&&(d.textContent=`Trocando para ${r}...`);let l=!1;try{await V_(e.checkoutBranch(r,u=>{if(l||!d)return;let f=u.total&&u.total>0?` (${u.loaded}/${u.total})`:"";d.textContent=`Switching to ${r}...${f}`}),Z_,`switch to "${r}"`),await(o==null?void 0:o.tick()),o||await Zo(t,e,o,a,s)}catch(u){l=!0,n.isConnected&&(i.classList.remove("gl-branch-list--busy"),d!=null&&d.isConnected&&(d.textContent=c)),o==null||o.tick(),ae(u)}finally{a.busy=!1}}function Q_(t,e){let r=document.createElement("div");r.className="gl-branch-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Error loading branches: ${i}`,r.appendChild(n);let o=document.createElement("button");return o.type="button",o.className="gl-btn gl-btn--secondary",o.textContent="Try again",o.addEventListener("click",e),r.appendChild(o),r}var cg=new Map([["0-2-0",{symbol:"U",color:"var(--git-untracked)",desc:"Untracked"}],["0-2-2",{symbol:"A",color:"var(--git-added)",desc:"Added"}],["0-2-3",{symbol:"A",color:"var(--git-added)",desc:"Added, with unstaged changes"}],["0-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Added, then deleted from disk"}],["1-2-1",{symbol:"M",color:"var(--git-modified)",desc:"Modified (unstaged)"}],["1-2-2",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged)"}],["1-2-3",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged) with unstaged"}],["1-1-3",{symbol:"M",color:"var(--git-modified)",desc:"Staged change reverted on disk"}],["1-0-1",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (unstaged)"}],["1-0-0",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (staged)"}],["1-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Modified (staged), then deleted from disk"}],["1-1-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file kept on disk)"}],["1-2-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file modified on disk)"}],["default",{symbol:"??",color:"var(--git-ignored)",desc:"Unknown"}]]);function dg(t){return cg.get(t)??cg.get("default")}var xl=new Map;function ug(t,e){xl.set(t,{base:e,at:Date.now()})}function fg(t,e=Date.now()){let r=xl.get(t);return r?(xl.delete(t),e-r.at<=15e3?r.base:null):null}function eE(t){var e;try{let r=acode.require("helpers");return((e=r==null?void 0:r.getIconForFile)==null?void 0:e.call(r,t))||"icon-file"}catch{return"icon-file"}}function pg(t){let e=t.lastIndexOf("/");return e===-1?{dir:"",base:t}:{dir:t.slice(0,e+1),base:t.slice(e+1)}}async function tE(t,e,r){var o;if(e.workdir===0){(o=window.toast)==null||o.call(window,"Arquivo removido do working dir \u2014 nada para abrir.",3e3);return}let n;try{n=Y.pathToUri(`${t.dir}/${e.filepath}`)}catch(a){console.error("[ChangesTile] falha ao montar URI:",e.filepath,a),ae(a);return}ug(e.filepath,r==="staged"?"head":"index");let i=editorManager.getFile(n,"uri");if(i){editorManager.switchFile(i.id);return}try{let a=await acode.fsOperation(n).readFile("utf-8"),{base:s}=pg(e.filepath);acode.newEditorFile(s,{uri:n,text:a,render:!0})}catch(a){console.error("[ChangesTile] falha ao abrir arquivo:",e.filepath,a),ae(a)}}function mg(t,e,r,n){let i=new ot([]),o=[],a=0,s={unstaged:d("unstaged","Nenhuma mudan\xE7a no working dir."),staged:d("staged","Nenhum arquivo staged.")};function d(N,P){let F=document.createElement("div");F.className="gl-changes";let U=document.createElement("div");U.className="gl-changes-toolbar";let fe=null;N==="unstaged"&&(fe=document.createElement("button"),fe.type="button",fe.className="gl-btn gl-btn--secondary gl-changes-toolbar__stage-all",fe.textContent="Add all",fe.hidden=!0,fe.addEventListener("click",()=>{z(fe)}),U.appendChild(fe));let K=document.createElement("p");K.className="gl-message",K.textContent=P,K.hidden=!0,K.style.display="none";let re=document.createElement("ul");return re.className="gl-changes-list",re.hidden=!0,re.style.display="none",F.append(U,K,re),{wrapper:F,listEl:re,emptyEl:K,stageAllBtn:fe,items:new Map}}function c(N){let P=s[N],F=N==="unstaged"?t:e,U=P.items.size;P.listEl.hidden=U===0,P.listEl.style.display=U===0?"none":"",P.emptyEl.hidden=U!==0,P.emptyEl.style.display=U!==0?"none":"",P.stageAllBtn&&(P.stageAllBtn.hidden=U===0),F.setBadge(U?String(U):null)}function l(N,P){if(!P)return;let F=s[N],U=F.items.get(P.filepath),fe=N==="unstaged"?P.unstaged:P.staged;if(U&&(U.remove(),F.items.delete(P.filepath)),fe){let K=E(P,N);F.items.set(P.filepath,K),F.listEl.appendChild(K)}c(N)}function u(N,P){let F=s[N],U=F.items.get(P);U&&(U.remove(),F.items.delete(P),c(N))}function f(N){o=N;for(let P of["unstaged","staged"]){let F=s[P];F.listEl.innerHTML="",F.items.clear();for(let U of N){if(!(P==="unstaged"?U.unstaged:U.staged))continue;let K=E(U,P);F.items.set(U.filepath,K),F.listEl.appendChild(K)}c(P)}t.setContent(s.unstaged.wrapper),e.setContent(s.staged.wrapper),i.set(o.filter(P=>P.staged))}function h(N,P){let F=o.findIndex(U=>U.filepath===N);P?F===-1?o.push(P):o[F]=P:F!==-1&&o.splice(F,1),P?(l("unstaged",P),l("staged",P)):(u("unstaged",N),u("staged",N)),i.set(o.filter(U=>U.staged))}let p=!1,m=!1,y=!1,g=N=>{for(let P of[s.unstaged,s.staged])P.wrapper.style.opacity=N?"0.5":""},v=async()=>{if(p){m=!0;return}p=!0;let N=++a;y?g(!0):(t.setContent(pe("Loading Changes...")),e.setContent(pe("Loading Staged...")));try{let P=await r.status();if(N!==a)return;f(P),y=!0}catch(P){if(N!==a)return;console.error("[ChangesTile] failed to load status:",P),y=!1;let F=()=>{v()};t.setContent(hg(P,F)),e.setContent(hg(P,F)),t.setBadge(null),e.setBadge(null),i.set([])}finally{p=!1,g(!1),m&&(m=!1,v())}},_=async N=>{let P=a;try{let F=await r.statusOne(N);if(P!==a)return;h(N,F)}catch(F){if(P!==a)return;console.error("[ChangesTile] failed to update status of",N,F),ae(F)}};v();let T=[];n&&T.push(n.store.subscribe(()=>{v()}));let C=null,A=null,b=N=>{if(!(N!=null&&N.uri))return;let P;try{let F=Y.uriToPath(N.uri),U=r.dir.endsWith("/")?r.dir:`${r.dir}/`;if(!F.startsWith(U))return;P=F.slice(U.length)}catch{return}C&&A===P&&clearTimeout(C),A=P,C=setTimeout(()=>{_(P)},900)},x=()=>{try{editorManager.on("save-file",b),T.push(()=>editorManager.off("save-file",b))}catch(N){console.error("[ChangesTile] editorManager indispon\xEDvel ao montar 'save-file', tentando de novo:",N),setTimeout(x,0)}};x();let w=()=>{C&&clearTimeout(C),m=!1,a++,p=!1;for(let N of T)N()};function E(N,P){let{symbol:F,color:U,desc:fe}=dg(N.key),{dir:K,base:re}=pg(N.filepath),Z=document.createElement("li");Z.className="gl-changes-item",Z.setAttribute("role","button"),Z.tabIndex=0;let Me=()=>{tE(r,N,P)};Z.addEventListener("click",Me),Z.addEventListener("keydown",rt=>{(rt.key==="Enter"||rt.key===" ")&&(rt.preventDefault(),Me())});let ce=document.createElement("span");ce.className=`file-icon gl-changes-item__file-icon ${eE(re)}`,ce.setAttribute("aria-hidden","true"),Z.appendChild(ce);let be=document.createElement("span");be.className="gl-changes-item__status",be.style.color=U,be.textContent=F,be.title=fe,be.setAttribute("aria-hidden","true"),Z.appendChild(be);let ne=document.createElement("span");ne.className="gl-changes-item__path gl-changes-item__path--stacked",ne.title=N.filepath;let Yt=document.createElement("span");if(Yt.className="gl-changes-item__base",Yt.textContent=re,ne.appendChild(Yt),K){let rt=document.createElement("span");rt.className="gl-changes-item__dir",rt.textContent=K.replace(/\/$/,""),ne.appendChild(rt)}Z.appendChild(ne);let tt=document.createElement("span");return tt.className="gl-changes-item__actions",P==="unstaged"?(tt.appendChild(k("+","Add to stage","gl-changes-item__action--stage",()=>{I(N,Z)})),tt.appendChild(k(Xt,"Discard changes","gl-changes-item__action--discard",()=>{L(N,Z)},!0))):tt.appendChild(k("\u2013","Remove to stage","gl-changes-item__action--unstage",()=>{O(N,Z)})),Z.appendChild(tt),Z}function k(N,P,F,U,fe=!1){let K=document.createElement("button");return K.type="button",K.className=`gl-changes-item__action ${F}`,fe?K.innerHTML=N:K.textContent=N,K.setAttribute("aria-label",P),K.title=P,K.addEventListener("click",re=>{re.stopPropagation(),U()}),K}async function I(N,P){P.classList.add("gl-changes-item--busy");try{N.workdir===0?await r.remove(N.filepath):await r.add(N.filepath),await _(N.filepath)}catch(F){P.classList.remove("gl-changes-item--busy"),ae(F)}}async function O(N,P){P.classList.add("gl-changes-item--busy");try{await r.unstage(N.filepath),await _(N.filepath)}catch(F){P.classList.remove("gl-changes-item--busy"),ae(F)}}async function L(N,P){if(confirm(`Discard the changes in "${N.filepath}"?

This cannot be undone.`)){P.classList.add("gl-changes-item--busy");try{await r.discardChanges(N.filepath,N.head===0),await _(N.filepath)}catch(U){P.classList.remove("gl-changes-item--busy"),ae(U)}}}async function z(N){let P=o.filter(U=>U.unstaged);N.disabled=!0;let F=N.textContent;N.textContent="Adding...";try{for(let U of P)U.workdir===0?await r.remove(U.filepath):await r.add(U.filepath);await v(),N.disabled=!1,N.textContent=F}catch(U){N.disabled=!1,N.textContent=F,ae(U)}}return{unsubscribe:w,stagedStore:i,reload:v}}function hg(t,e){let r=document.createElement("div");r.className="gl-changes-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Try again: ${i}`,r.appendChild(n);let o=document.createElement("button");return o.type="button",o.className="gl-btn gl-btn--secondary",o.textContent="Try again",o.addEventListener("click",e),r.appendChild(o),r}function gg(t,e){let r=document.createElement("div");r.className="gl-author-form";let n=document.createElement("input");n.type="text",n.placeholder="Nome (user.name)",n.className="gl-input gl-author-form__input",n.autocomplete="name";let i=document.createElement("input");i.type="email",i.placeholder="Email (user.email)",i.className="gl-input gl-author-form__input",i.autocomplete="email";let o=document.createElement("button");o.type="button",o.className="gl-btn gl-author-form__save",o.textContent="Salvar",r.append(n,i,o),t.setContent(r);let a=!1,s=!1;function d(u){s=u,o.disabled=u,o.textContent=u?"Salvando...":"Salvar"}async function c(){try{let u=await e.getAuthor();if(!u){a=!1,t.setBadge("!","red");return}n.value=u.name,i.value=u.email,a=!0,t.setBadge(null)}catch(u){console.warn("[AuthorTile] getAuthor falhou:",u),a=!1,t.setBadge("!","red")}}async function l(){if(s)return;let u=n.value.trim(),f=i.value.trim();if(!u||!f){ke("Preencha nome e email.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f)){ke("Email inv\xE1lido.");return}n.value=u,i.value=f,d(!0);try{await e.setAuthor({name:u,email:f}),a=!0,t.setBadge(null),Ae("Autor salvo.")}catch(h){console.error("[AuthorTile] setAuthor falhou:",h),et("N\xE3o foi poss\xEDvel salvar o autor.")}finally{d(!1)}}return o.addEventListener("click",()=>{l()}),c(),{unsubscribe:()=>{},isConfigured:()=>a}}function wg(t,e,r,n){let i=document.createElement("div");i.className="gl-commit-form";let o=document.createElement("textarea");o.className="gl-commit-message",o.placeholder="Menssage do commit...",o.rows=3,o.setAttribute("aria-label","Mensagem do commit");let a=document.createElement("button");a.type="button",a.className="gl-btn",i.append(o,a),t.setContent(i);let s=!1,d=r.get().length,c=new Set;function l(){let h=o.value.trim().length>0,p=!s&&d>0&&h;a.disabled=!p,a.textContent=d===0?"Nada staged":`Commit (${d})`,t.setBadge(d>0?String(d):null)}async function u(){if(s)return;let h=o.value.trim();if(!h){ke("Escreva uma mensagem de commit.");return}if(d===0){ke("Nenhum arquivo staged.");return}if(!n()){ke("Configure o autor (nome + email) antes de commitar.");return}let p=await e.getAuthor();if(!p){ke("Configure o autor (nome + email) antes de commitar.");return}s=!0,l();try{await e.commit(h,p),o.value="",Ae("Commit criado.");for(let m of c)m()}catch(m){ae(m)}finally{s=!1,l()}}o.addEventListener("input",l),o.addEventListener("keydown",h=>{(h.ctrlKey||h.metaKey)&&h.key==="Enter"&&(h.preventDefault(),u())}),a.addEventListener("click",()=>{u()});let f=r.subscribe(h=>{d=h.length,l()});return l(),{unsubscribe:f,onCommit:h=>(c.add(h),()=>{c.delete(h)})}}function Vo(t,e={}){var d;let r=document.createElement("li");r.className="gl-commit-item";let n=document.createElement("span");n.className="gl-commit-item__hash",n.textContent=t.oid.slice(0,7),n.title=`Copiar hash completo (${t.oid})`,n.setAttribute("role","button"),n.setAttribute("tabindex","0");let i=()=>{var c;rE(t.oid).then(l=>{l&&sg(`Hash copiado: ${t.oid.slice(0,7)}`)}),(c=e.onClickHash)==null||c.call(e,t)};n.addEventListener("click",i),n.addEventListener("keydown",c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),i())});let o=document.createElement("span");o.className="gl-commit-item__message",o.textContent=t.message.split(`
`)[0],o.title=t.message;let a=document.createElement("span");a.className="gl-commit-item__meta",a.textContent=`${t.author.name} \xB7 ${_l(t.author.timestamp)}`,r.append(n,o,a);let s=((d=e.tags)==null?void 0:d.filter(c=>c.oid===t.oid))??[];if(s.length>0){let c=document.createElement("span");c.className="gl-commit-item__tag";let l=s.slice(0,2).map(f=>f.name).join(", "),u=s.length>2?` +${s.length-2}`:"";c.textContent=`\u{1F3F7} ${l}${u}`,c.title=s.map(f=>f.name).join(`
`),a.appendChild(document.createTextNode(" \xB7 ")),a.appendChild(c)}return r}function $e(t){let e=document.createElement("li");return e.className="gl-commit-empty",e.textContent=t,e}async function rE(t){var e,r;try{let n=(r=(e=window.acode)==null?void 0:e.require)==null?void 0:r.call(e,"clipboard");if(n!=null&&n.copy)return await n.copy(t),!0}catch{}try{return await navigator.clipboard.writeText(t),!0}catch(n){return console.warn("[commitItem] clipboard indispon\xEDvel:",n),!1}}function _l(t){let r=Math.floor(Date.now()/1e3)-t;return r<60?"agora":r<3600?`${Math.floor(r/60)} min`:r<86400?`${Math.floor(r/3600)} h`:r<604800?`${Math.floor(r/86400)} d`:new Date(t*1e3).toLocaleDateString("pt-BR",{day:"2-digit",month:"short"})}var nE=30;function yg(t,e){let r=document.createElement("ul");r.className="gl-commit-list",t.setContent(r);let n=0;async function i(){let a=++n;r.innerHTML="",r.appendChild(pe("Loading history..."));try{let[s,d]=await Promise.all([e.log({depth:nE}),e.listTags().catch(()=>[])]);if(a!==n)return;o(s,d)}catch(s){if(a!==n)return;console.error("[CommitsTile] log falhou:",s),r.innerHTML="",r.appendChild($e("Unable to load history.")),t.setBadge(null)}}function o(a,s){if(r.innerHTML="",t.setBadge(a.length?String(a.length):null),a.length===0){r.appendChild($e("No commits yet."));return}for(let d of a)r.appendChild(Vo(d,{tags:s}))}return i(),{unsubscribe:()=>{n++},reload:i}}function iE(t,e){if(!t.uri)return null;let r;try{r=Y.uriToPath(t.uri)}catch(o){return console.warn("[FileHistoryTile] uriToPath falhou pra file.uri:",t.uri,o),null}let n=e.endsWith("/")?e:`${e}/`;return r.startsWith(n)&&r.slice(n.length)||null}var oE=30;function bg(t,e,r){let n=document.createElement("ul");n.className="gl-commit-list",t.setContent(n);let i=0;async function o(c){let l=++i;if(!c){t.setBadge(null),s("No file open.");return}let u=iE(c,e.dir);if(!u){t.setBadge(null),s("This file is not within the current repository.");return}n.innerHTML="",n.appendChild(pe("Carregando hist\xF3rico..."));try{let f=await e.log({filepath:u,depth:oE});if(l!==i)return;a(f)}catch(f){if(l!==i)return;if(Wo(f).code==="NotFoundError"){t.setBadge(null),s("No commit has touched this file yet.");return}console.error("[FileHistoryTile] log falhou:",f,{filepath:u}),t.setBadge(null),s("Unable to load the history for this file.")}}function a(c){if(n.innerHTML="",t.setBadge(c.length?String(c.length):null),c.length===0){s("No commit has touched this file yet.");return}for(let l of c)n.appendChild(Vo(l))}function s(c){n.innerHTML="",n.appendChild($e(c))}o(r.get());let d=r.subscribe(c=>{o(c)});return{unsubscribe:()=>{i++,d()}}}function vg(t,e){let r=document.createElement("div");r.className="gl-tags";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-tags-toolbar__btn",o.title="Nova tag",o.setAttribute("aria-label","Nova tag"),o.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',o.setAttribute("aria-expanded","false"),o.addEventListener("click",()=>g()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Nome da tag (ex.: v1.0.0)",s.setAttribute("aria-label","Nome da tag");let d=document.createElement("label");d.className="gl-tags-form__checkbox";let c=document.createElement("input");c.type="checkbox";let l=document.createElement("span");l.textContent="Anotada (com mensagem)",d.append(c,l);let u=document.createElement("textarea");u.className="gl-tags-form__message",u.placeholder="Mensagem da tag...",u.rows=3,u.hidden=!0,u.setAttribute("aria-label","Mensagem da tag"),c.addEventListener("change",()=>{u.hidden=!c.checked,c.checked&&u.focus()});let f=document.createElement("div");f.className="gl-tags-form__actions";let h=document.createElement("button");h.type="button",h.className="gl-btn gl-btn--secondary",h.textContent="Cancelar",h.addEventListener("click",()=>y());let p=document.createElement("button");p.type="button",p.className="gl-btn",p.textContent="Criar tag",p.addEventListener("click",()=>{T()}),f.append(h,p),a.append(s,d,u,f);function m(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function y(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value="",u.value="",c.checked=!1,u.hidden=!0,o.focus()}function g(){a.hidden?m():y()}function v(k){if(!k)return"Escreva um nome pra tag.";if(k==="@")return"Nome de tag inv\xE1lido.";if(k.startsWith("-"))return'Nome de tag n\xE3o pode come\xE7ar com "-".';if(k.startsWith("/")||k.endsWith("/"))return'Nome de tag n\xE3o pode come\xE7ar nem terminar com "/".';if(k.endsWith("."))return'Nome de tag n\xE3o pode terminar com ".".';if(k.includes(".."))return'Nome de tag n\xE3o pode conter "..".';if(k.includes("@{"))return'Nome de tag n\xE3o pode conter "@{".';if(/\s/.test(k))return"Nome de tag n\xE3o pode conter espa\xE7os.";if(/[~^:?*\\[\]]/.test(k))return"Nome de tag inv\xE1lido: sem ~ ^ : ? * [ ] \\ .";for(let I of k.split("/"))if(I.endsWith(".lock"))return'Componente de nome n\xE3o pode terminar com ".lock".';return null}let _=!1;async function T(){if(_)return;let k=s.value.trim(),I=v(k);if(I){ke(I);return}let O=c.checked,L=u.value.trim();if(O&&!L){ke("Tag anotada precisa de uma mensagem.");return}let z=null;if(O&&(z=await e.getAuthor(),!z)){ke("Configure o autor (nome + email) antes de criar uma tag anotada.");return}_=!0,p.disabled=!0,p.textContent="Criando...";try{await e.createTag({name:k,annotated:O,message:O?L:void 0,tagger:z??void 0}),Ae(`Tag "${k}" criada.`),y(),await b()}catch(N){console.error("[TagsTile] createTag falhou:",N),ae(N,`N\xE3o foi poss\xEDvel criar a tag "${k}".`)}finally{_=!1,p.disabled=!1,p.textContent="Criar tag"}}let C=document.createElement("ul");C.className="gl-tags-list",r.append(n,a,C),t.setContent(r);let A=0;async function b(){let k=++A;C.innerHTML="",C.appendChild(pe("Carregando tags..."));try{let I=await e.listTags();if(k!==A)return;let O=await sE(e,I);if(k!==A)return;x(I,O)}catch(I){if(k!==A)return;console.error("[TagsTile] listTags falhou:",I),t.setBadge(null),i.textContent="erro",C.innerHTML="",C.appendChild($e("N\xE3o foi poss\xEDvel carregar as tags."))}}function x(k,I){if(C.innerHTML="",i.textContent=k.length===0?"nenhuma":`${k.length} tag${k.length>1?"s":""}`,t.setBadge(k.length?String(k.length):null),k.length===0){C.appendChild($e("Nenhuma tag neste reposit\xF3rio."));return}let O=[...k].sort((L,z)=>{let N=I.get(L.oid),P=I.get(z.oid);return N&&P?P.author.timestamp-N.author.timestamp:N?-1:P?1:L.name.localeCompare(z.name)});for(let L of O)C.appendChild(w(L,I.get(L.oid)))}function w(k,I){let O=document.createElement("li");O.className="gl-tags-item";let L=document.createElement("span");L.className="gl-tags-item__icon",L.innerHTML=zo,L.setAttribute("aria-hidden","true");let z=document.createElement("div");z.className="gl-tags-item__body";let N=document.createElement("div");N.className="gl-tags-item__name",N.textContent=k.name;let P=document.createElement("div");if(P.className="gl-tags-item__meta",I){let U=I.message.split(`
`)[0];P.textContent=`${k.oid.slice(0,7)} \xB7 ${U} \xB7 ${_l(I.author.timestamp)}`,P.title=`${I.author.name} <${I.author.email}>
${I.message}`}else P.textContent=k.oid.slice(0,7),P.title="Commit alvo n\xE3o p\xF4de ser carregado";z.append(N,P);let F=document.createElement("button");return F.type="button",F.className="gl-tags-item__action gl-tags-item__action--delete",F.title=`Deletar tag "${k.name}"`,F.setAttribute("aria-label",`Deletar tag ${k.name}`),F.innerHTML=Xt,F.addEventListener("click",()=>{E(k,O,F)}),O.append(L,z,F),O}async function E(k,I,O){if(window.confirm(`Deletar a tag "${k.name}"?`)){I.classList.add("gl-tags-item--busy"),O.disabled=!0;try{await e.deleteTag(k.name),Ae(`Tag "${k.name}" deletada.`),await b()}catch(z){I.classList.remove("gl-tags-item--busy"),O.disabled=!1,console.error("[TagsTile] deleteTag falhou:",z),ae(z,`N\xE3o foi poss\xEDvel deletar "${k.name}".`)}}}return b(),{unsubscribe:()=>{A++},reload:b}}var aE=4;async function sE(t,e){let r=new Map,n=[...new Set(e.map(a=>a.oid))],i=0;async function o(){for(;i<n.length;){let a=i++,s=n[a];try{let[d]=await t.log({ref:s,depth:1});d&&r.set(s,d)}catch(d){console.warn(`[TagsTile] falha ao ler commit ${s}:`,d)}}}return await Promise.all(Array.from({length:Math.min(aE,n.length)},()=>o())),r}var lE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h.79a4.5 4.5 0 1 1 0 9Z"/></svg>',cE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>';function xg(t,e){let r=document.createElement("div");r.className="gl-remote";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-changes-toolbar__btn",o.title="Novo remote",o.setAttribute("aria-label","Novo remote"),o.setAttribute("aria-expanded","false"),o.innerHTML=cE,o.addEventListener("click",()=>p()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Nome (ex.: origin)",s.setAttribute("aria-label","Nome do remote");let d=document.createElement("input");d.type="text",d.className="gl-tags-form__name",d.placeholder="URL (ex.: https://github.com/usuario/repo.git)",d.setAttribute("aria-label","URL do remote");let c=document.createElement("div");c.className="gl-tags-form__actions";let l=document.createElement("button");l.type="button",l.className="gl-btn gl-btn--secondary",l.textContent="Cancelar",l.addEventListener("click",()=>h());let u=document.createElement("button");u.type="button",u.className="gl-btn",u.textContent="Adicionar",u.addEventListener("click",()=>{y()}),c.append(l,u),a.append(s,d,c);function f(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function h(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value="",d.value=""}function p(){a.hidden?f():h()}let m=!1;async function y(){if(m)return;let b=s.value.trim(),x=d.value.trim();if(!b){ke("Escreva um nome pro remote.");return}if(/[\s~^:?*\\[\]]/.test(b)){ke("Nome de remote inv\xE1lido: sem espa\xE7os nem ~ ^ : ? * [ ] \\ .");return}if(!x){ke("Escreva a URL do remote.");return}m=!0,u.disabled=!0,u.textContent="Adicionando...";try{await e.addRemote(b,x),Ae(`Remote "${b}" adicionado.`),h(),await _()}catch(w){console.error("[RemoteTile] addRemote falhou:",w),ae(w)}finally{m=!1,u.disabled=!1,u.textContent="Adicionar"}}let g=document.createElement("ul");g.className="gl-tags-list",r.append(n,a,g),t.setContent(r);let v=0;async function _(){let b=++v;try{let x=await e.listRemotes();if(b!==v)return;T(x)}catch(x){if(b!==v)return;console.error("[RemoteTile] listRemotes falhou:",x),t.setBadge(null),i.textContent="erro",g.innerHTML="",g.appendChild($e("N\xE3o foi poss\xEDvel carregar os remotes."))}}function T(b){if(g.innerHTML="",i.textContent=b.length===0?"nenhum":`${b.length} remote${b.length>1?"s":""}`,t.setBadge(b.length?String(b.length):null),b.length===0){g.appendChild($e('Nenhum remote configurado. Toque em "+" pra adicionar um.'));return}for(let x of b)g.appendChild(C(x))}function C(b){let x=document.createElement("li");x.className="gl-tags-item";let w=document.createElement("span");w.className="gl-tags-item__icon",w.innerHTML=lE,w.setAttribute("aria-hidden","true");let E=document.createElement("div");E.className="gl-tags-item__body";let k=document.createElement("div");k.className="gl-tags-item__name",k.textContent=b.remote;let I=document.createElement("div");I.className="gl-tags-item__meta",I.textContent=b.url,I.title=b.url,E.append(k,I);let O=document.createElement("button");return O.type="button",O.className="gl-tags-item__action gl-tags-item__action--delete",O.title=`Remover "${b.remote}"`,O.setAttribute("aria-label",`Remover remote ${b.remote}`),O.innerHTML=Xt,O.addEventListener("click",()=>{A(b,x,O)}),x.append(w,E,O),x}async function A(b,x,w){if(window.confirm(`Remover o remote "${b.remote}" (${b.url})?

Isso s\xF3 tira a refer\xEAncia local \u2014 n\xE3o apaga nada no servidor.`)){x.classList.add("gl-tags-item--busy"),w.disabled=!0;try{await e.deleteRemote(b.remote),Ae(`Remote "${b.remote}" removido.`),await _()}catch(k){x.classList.remove("gl-tags-item--busy"),w.disabled=!1,console.error("[RemoteTile] deleteRemote falhou:",k),et(`N\xE3o foi poss\xEDvel remover "${b.remote}".`)}}}return _(),{unsubscribe:()=>{v++},reload:_}}var Ko=3e4;function Xo(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s).`)),e))])}var dE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2"/><path d="M10 12h4"/></svg>',uE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',fE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>';function _g(t,e){let r=document.createElement("div");r.className="gl-stashes";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-changes-toolbar__btn",o.title="Guardar mudan\xE7as (stash)",o.setAttribute("aria-label","Guardar mudan\xE7as"),o.setAttribute("aria-expanded","false"),o.innerHTML=fE,o.addEventListener("click",()=>h()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Mensagem do stash (opcional)",s.setAttribute("aria-label","Mensagem do stash");let d=document.createElement("div");d.className="gl-tags-form__actions";let c=document.createElement("button");c.type="button",c.className="gl-btn gl-btn--secondary",c.textContent="Cancelar",c.addEventListener("click",()=>f());let l=document.createElement("button");l.type="button",l.className="gl-btn",l.textContent="Guardar mudan\xE7as",l.addEventListener("click",()=>{m()}),d.append(c,l),a.append(s,d);function u(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function f(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value=""}function h(){a.hidden?u():f()}let p=!1;async function m(){if(!p){p=!0,l.disabled=!0,l.textContent="Saving...";try{let w=s.value.trim();await Xo(e.stashPush(w||void 0),Ko,"save changes to the stash"),Ae("Changes saved in the stash."),f(),await v()}catch(w){console.error("[StashesTile] stashPush failed:",w),ae(w)}finally{p=!1,l.disabled=!1,l.textContent="Save changess"}}}let y=document.createElement("ul");y.className="gl-tags-list",r.append(n,a,y),t.setContent(r);let g=0;async function v(){let w=++g;try{let E=await e.listStashes();if(w!==g)return;_(E)}catch(E){if(w!==g)return;console.error("[StashesTile] listStashes failed:",E),t.setBadge(null),i.textContent="erro",y.innerHTML="",y.appendChild($e("Unable to load the stashes."))}}function _(w){if(y.innerHTML="",i.textContent=w.length===0?"none":`(${w.length} stash${w.length>1?"es":""})`,t.setBadge(w.length?String(w.length):null),w.length===0){y.appendChild($e("No saved stash."));return}for(let E of w)y.appendChild(C(E))}function T(w){let E=w.replace(/^stash@\{\d+\}:\s*/,"").trim();if(!E)return"No message";let k=E.match(/^(?:WIP on|On)\s+[^:]+:\s*(.+)$/i);return k&&k[1].trim()?k[1].trim():E}function C(w){let E=document.createElement("li");E.className="gl-tags-item gl-stash-item";let k=document.createElement("span");k.className="gl-tags-item__icon",k.innerHTML=dE,k.setAttribute("aria-hidden","true");let I=document.createElement("div");I.className="gl-tags-item__body";let O=document.createElement("div");O.className="gl-tags-item__name",O.textContent=`stash@{${w.index}}`;let L=document.createElement("div");L.className="gl-tags-item__meta",L.textContent=T(w.label),L.title=w.label,I.append(O,L);let z=document.createElement("div");z.className="gl-changes-item__actions gl-stash-actions";let N=document.createElement("button");N.type="button",N.className="gl-tags-item__action gl-stash-action--primary",N.title="Aplicar e remover da lista (pop)",N.setAttribute("aria-label",`Aplicar e remover stash@{${w.index}}`),N.innerHTML=uE,N.addEventListener("click",()=>{A(w,E,N)});let P=document.createElement("button");P.type="button",P.className="gl-tags-item__action",P.title="Aplicar sem remover da lista",P.setAttribute("aria-label",`Aplicar stash@{${w.index}} (manter na lista)`),P.textContent="A",P.addEventListener("click",()=>{b(w,E,P)});let F=document.createElement("button");return F.type="button",F.className="gl-tags-item__action gl-tags-item__action--delete",F.title="Descartar sem aplicar",F.setAttribute("aria-label",`Descartar stash@{${w.index}}`),F.innerHTML=Xt,F.addEventListener("click",()=>{x(w,E,F)}),z.append(N,P,F),E.append(k,I,z),E}async function A(w,E,k){if(window.confirm(`Aplicar stash@{${w.index}} e remover da lista?

This overwrites the working directory. If a conflict occurs, isomorphic-git does not abort automatically \u2014 you resolve it manually afterward.`)){E.classList.add("gl-tags-item--busy"),k.disabled=!0;try{await Xo(e.stashPop(w.index),Ko,`aplicar e remover stash@{${w.index}}`),Ae("Stash applied and removed"),await v()}catch(O){E.classList.remove("gl-tags-item--busy"),k.disabled=!1,console.error("[StashesTile] stashPop falhou:",O),ae(O)}}}async function b(w,E,k){if(window.confirm(`Aplicar stash@{${w.index}} sem remover da lista?

Isso sobrescreve o working dir. Se der conflito, o isomorphic-git n\xE3o aborta sozinho \u2014 voc\xEA resolve na m\xE3o depois.`)){E.classList.add("gl-tags-item--busy"),k.disabled=!0;try{await Xo(e.stashApply(w.index),Ko,`aplicar stash@{${w.index}}`),Ae("Stash aplicado (ainda est\xE1 na lista)."),await v()}catch(O){E.classList.remove("gl-tags-item--busy"),k.disabled=!1,console.error("[StashesTile] stashApply falhou:",O),ae(O)}}}async function x(w,E,k){if(window.confirm(`Descartar stash@{${w.index}} sem aplicar?

Isso n\xE3o pode ser desfeito.`)){E.classList.add("gl-tags-item--busy"),k.disabled=!0;try{await Xo(e.stashDrop(w.index),Ko,`descartar stash@{${w.index}}`),Ae("Stash discarded."),await v()}catch(O){E.classList.remove("gl-tags-item--busy"),k.disabled=!1,console.error("[StashesTile] stashDrop failed:",O),et(`N\xE3o foi poss\xEDvel descartar stash@{${w.index}}.`)}}}return v(),{unsubscribe:()=>{g++},reload:v}}var Yo=`# Secrets \u2014 never commit
.env
.env.*
!.env.example
*.pem
*.key

# Logs
*.log

# System / editors
.DS_Store
Thumbs.db
.idea/
.vscode/
*.swp
`,El=[{id:"node",label:"Node / JS / TS",content:`# Dependencies
node_modules/

# Build (generated \u2014 do not commit)
dist/
build/
out/
.parcel-cache/

# Tests / cache
coverage/
.eslintcache
.cache/

${Yo}`},{id:"acode-plugin",label:"Acode Plugin",content:`# Dependencies
node_modules/
dist

# plugin.zip is generated by pack \u2014 do not commit.
# dist/ is intentionally committed: Acode loads the plugin from it.
plugin.zip

${Yo}`},{id:"python",label:"Python",content:`__pycache__/
*.py[cod]
.venv/
venv/
*.egg-info/
.pytest_cache/
dist/
build/

${Yo}`},{id:"basic",label:"Basic (any project)",content:Yo}],hE=`# Normalize line endings (Termux, Windows and plugin)
* text=auto eol=lf

# Binaries: no text diff/merge
*.png binary
*.jpg binary
*.jpeg binary
*.gif binary
*.webp binary
*.pdf binary
*.zip binary
*.mp4 binary
`;function pE(t){return`# ${((t.split(/[\\/]/).filter(Boolean).pop()??"project").replace(/\.git$/,"")||"project").replace(/[`#*_[\]<>]/g,"")||"project"}

Short project description.

## How to run


## How to contribute

`}var mE=[{title:"Small, frequent commits",text:"One commit per idea. Short imperative message, preferably with a prefix: feat:, fix:, docs:, chore:."},{title:"One branch per task",text:"Keep main always working and work on branches like feat/name or fix/name."},{title:"Secrets never go in",text:"Tokens and .env live in .gitignore. If a secret was already committed, revoke it: deleting afterwards doesn't clean the history."},{title:".gitignore after the fact",text:"It doesn't affect files that are already tracked. To stop tracking without deleting from disk, use git rm --cached <file> in Termux."},{title:"Review before committing",text:"Check the Changes list, stage only what belongs to the commit and read the summary before confirming."},{title:"Large binaries",text:"Avoid committing heavy images and videos: the repository only grows. For that there's Git LFS (available only in Termux)."},{title:"Termux and plugin together",text:"If Termux shows 'mode change' on everything, file modes diverged. Use git config core.fileMode false or normalize with update-index --chmod."},{title:"Pull before push",text:"Bring remote changes in before sending yours, to avoid conflicts at the worst moment."}];async function Jo(t){try{return await window.fs.promises.stat(t),!0}catch(e){if((e==null?void 0:e.code)==="ENOENT")return!1;let n=e instanceof Error?e:new Error(String(e));throw Object.assign(n,{path:t})}}async function pi(t,e){try{return await e()}catch(r){return console.warn(`[StartGuide] check failed (${t}):`,r),null}}async function kl(t,e){try{await window.fs.promises.writeFile(t,e,{flag:"wx"});return}catch(r){let n=r==null?void 0:r.code;if(n==="EEXIST")return;if(n!=="EINVAL"&&n!=="ENOTSUP")throw r}await Jo(t)||await window.fs.promises.writeFile(t,e)}async function gE(t){let e=t.dir,r=await pi(".gitignore",()=>Jo(`${e}/.gitignore`)),n=await pi(".gitattributes",()=>Jo(`${e}/.gitattributes`)),i=await pi("readme.md",()=>Jo(`${e}/readme.md`)),o=await pi("author",async()=>await t.getAuthor()!==null),a=await pi("remote",async()=>(await t.listRemotes()).length>0);return{gitignore:r,gitattributes:n,readme:i,author:o,remote:a}}function Eg(t,e,r={}){let n=document.createElement("div");n.className="gl-guide",t.setContent(n);let i=!1,o=!1,a=!1,s=0,d=El[0].id;function c(m,y){let g=document.createElement("button");return g.type="button",g.className="gl-btn gl-btn--secondary gl-guide__btn",g.textContent=m,g.addEventListener("click",y),g}function l(m){var C;let y=document.createElement("div");y.className="gl-guide__item";let g=document.createElement("span");g.className="gl-guide__mark",m.state===!0?(g.textContent="\u2713",g.classList.add("is-done")):m.state===null?(g.textContent="?",g.classList.add("is-unknown")):g.textContent="\u25CB";let v=document.createElement("div");v.className="gl-guide__body";let _=document.createElement("div");_.className="gl-guide__title",_.textContent=m.title;let T=document.createElement("div");if(T.className="gl-guide__hint",T.textContent=m.state===null?"Couldn't verify right now. Will retry when this tile is reopened.":m.state?m.doneHint:m.todoHint,v.append(_,T),m.state===!1&&((C=m.actions)!=null&&C.length)){let A=document.createElement("div");A.className="gl-guide__actions",A.append(...m.actions),v.appendChild(A)}return y.append(g,v),y}async function u(m,y){var g;try{await y(),(g=r.onFilesChanged)==null||g.call(r)}catch(v){let _=v instanceof Error?v.message:String(v);et(`${m}: ${_}`)}finally{i||h()}}function f(m){n.innerHTML="";let y=Object.values(m),g=y.filter(E=>E===!1).length,v=y.filter(E=>E===null).length;a=v>0,t.setBadge(g>0?String(g):v>0?"?":null);let _=document.createElement("div");_.className="gl-guide__header";let T=y.filter(E=>E===!0).length,C=document.createElement("span");C.className="gl-guide__progress",C.textContent=`${T}/${y.length} completed`,_.append(C),n.appendChild(_);let A=document.createElement("select");A.className="gl-guide__select",A.setAttribute("aria-label",".gitignore template");for(let E of El){let k=document.createElement("option");k.value=E.id,k.textContent=E.label,k.selected=E.id===d,A.appendChild(k)}if(A.addEventListener("change",()=>{d=A.value}),n.appendChild(l({state:m.gitignore,title:".gitignore",doneHint:"Exists. Check that it covers dependencies, builds and secrets.",todoHint:"Defines what Git ignores: dependencies, builds and secrets.",actions:[A,c("Create .gitignore",()=>{u("Error creating .gitignore",async()=>{let E=El.find(k=>k.id===d);await kl(`${e.dir}/.gitignore`,E.content)})})]})),n.appendChild(l({state:m.gitattributes,title:".gitattributes",doneHint:"Exists.",todoHint:"Normalizes line endings and marks images/binaries.",actions:[c("Create .gitattributes",()=>{u("Error creating .gitattributes",()=>kl(`${e.dir}/.gitattributes`,hE))})]})),m.gitattributes===!1){let E=document.createElement("div");E.className="gl-guide__hint gl-guide__note",E.textContent=".gitattributes applies to Termux's git; the plugin ignores it.",n.appendChild(E)}n.appendChild(l({state:m.readme,title:"readme.md",doneHint:"Exists.",todoHint:"Explains what the project does and how to run it.",actions:[c("Create readme.md",()=>{u("Error creating readme.md",()=>kl(`${e.dir}/readme.md`,pE(e.dir)))})]})),n.appendChild(l({state:m.author,title:"Author (name and email)",doneHint:"Configured.",todoHint:"Goes into every commit. Set it in the Author tile."})),n.appendChild(l({state:m.remote,title:"Remote (backup)",doneHint:"A remote is configured.",todoHint:"A copy outside the phone. Add one in the Remote tile."}));let b=document.createElement("details");b.className="gl-guide__tips";let x=document.createElement("summary");x.textContent="Best-practice tips",b.appendChild(x);let w=document.createElement("ul");for(let E of mE){let k=document.createElement("li"),I=document.createElement("strong");I.textContent=E.title,k.append(I,document.createTextNode(` \u2014 ${E.text}`)),w.appendChild(k)}b.appendChild(w),n.appendChild(b)}async function h(){if(i)return;let m=++s;n.innerHTML="",n.appendChild(pe("Checking repository..."));let y=await gE(e);i||m!==s||f(y)}let p=null;return typeof IntersectionObserver>"u"?(o=!0,h()):(p=new IntersectionObserver(m=>{var g;(((g=m[m.length-1])==null?void 0:g.isIntersecting)??!1)&&(!o||a)&&(o=!0,h())}),p.observe(n)),{unsubscribe:()=>{i=!0,s++,p==null||p.disconnect()},reload:h}}var Qo=class{constructor(e,r={}){this.headWatcher=null;this.activeFileWatcher=null;this.changesHandle=null;this.cleanups=[];this.isVisible=!1;this.renderedReadyDir=null;this.statusBarHandle=null;this.contentEl=null;this.activeRepo=null;this.container=e,this.onCommitHook=r.onCommit,this.repoWatcher=new kr,this.unsubscribeRepo=this.repoWatcher.subscribe(n=>this.render(n)),this.render(this.repoWatcher.get())}render(e){if(!(e.status==="ready"&&this.renderedReadyDir===e.dir))switch(this.teardownReady(),this.container.innerHTML="",this.renderedReadyDir=e.status==="ready"?e.dir:null,this.container.classList.add("gl-sidebar"),this.container.style.display="flex",this.container.style.flexDirection="column",this.container.style.height="100%",this.container.style.overflow="hidden",this.contentEl=document.createElement("div"),this.contentEl.className="gl-sidebar__content scroll",this.contentEl.style.flex="1",this.contentEl.style.overflowY="auto",this.contentEl.style.minHeight="0",this.statusBarHandle=og(),this.container.appendChild(this.contentEl),this.container.appendChild(this.statusBarHandle.element),e.status){case"loading":this.contentEl.appendChild(pe("Checking repository...")),this.statusBarHandle.setStatus("Checking repository...","info");break;case"no-folder":this.contentEl.appendChild(this.renderMessage("No directory open. Open a project.","info",tg)),this.statusBarHandle.setStatus("No folder open","info");break;case"multiple-folders":this.contentEl.appendChild(this.renderMessage("Multiple directories open. Select only one.","warning",jo)),this.statusBarHandle.setStatus("Multiple folders open","warning");break;case"not-a-repo":this.contentEl.appendChild(this.renderNotARepo(e.dir)),this.statusBarHandle.setStatus("Not a Git repository","warning");break;case"ready":this.contentEl.appendChild(this.renderReady(e.dir)),this.statusBarHandle.setStatus("Graph \xB7 Commits","accent");break}}renderMessage(e,r="info",n){let i=document.createElement("div");if(i.className=`gl-message gl-message--${r}`,n){let a=document.createElement("span");a.className="gl-message__icon",a.innerHTML=n,a.setAttribute("aria-hidden","true"),i.appendChild(a)}let o=document.createElement("span");return o.className="gl-message__text",o.textContent=e,i.appendChild(o),i}renderNotARepo(e){let r=document.createElement("div");r.className="gl-not-a-repo",r.textContent="The folder currently open doesn't have a Git repository.";let n=document.createElement("div");n.className="gl-not-a-repo__icon",n.innerHTML=yl,r.appendChild(n);let i=document.createElement("button");return i.type="button",i.className="gl-btn gl-btn--secondary",i.textContent="Inicializar reposit\xF3rio",i.addEventListener("click",()=>this.handleInit(e,i)),r.appendChild(i),r}async handleInit(e,r){r.disabled=!0,r.textContent="Starting...";try{await new It(e).initRepository(Go),await this.repoWatcher.refreshNow()}catch(n){let i=n instanceof Error?n.message:String(n);et(`Error while starting: ${i}`)}finally{r.isConnected&&(r.disabled=!1,r.textContent="Initialize repository")}}renderReady(e){let r=document.createElement("div");r.className="gl-ready";let n=new It(e);this.activeRepo=n,this.headWatcher=new vi(n),this.isVisible&&this.headWatcher.start(),this.activeFileWatcher=new xi;let i=new Te({title:"Start Guide",defaultOpen:!1,icon:jm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(i.element);let o=Eg(i,n,{onFilesChanged:()=>c.reload()});this.cleanups.push(o.unsubscribe);let a=new Te({title:"Branch",defaultOpen:!1,icon:yl,accentColor:"var(--accent-color)",highlightOpen:!0});a.setContent(pe("Loading branches...")),r.appendChild(a.element),this.cleanups.push(lg(a,n,this.headWatcher));let s=new Te({title:"Changes",defaultOpen:!1,icon:Xm,accentColor:"var(--accent-color)",highlightOpen:!0});s.setContent(pe("Loading changes...")),r.appendChild(s.element);let d=new Te({title:"Staged Files",defaultOpen:!1,icon:Ym,accentColor:"var(--accent-color)",highlightOpen:!0});d.setContent(pe("Loading staged...")),r.appendChild(d.element);let c=mg(s,d,n,this.headWatcher);this.changesHandle=c,this.cleanups.push(c.unsubscribe);let l=new Te({title:"Author",defaultOpen:!1,icon:Vm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(l.element);let u=gg(l,n);this.cleanups.push(u.unsubscribe);let f=new Te({title:"Commit",defaultOpen:!1,icon:Wm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(f.element);let h=wg(f,n,c.stagedStore,u.isConfigured);this.cleanups.push(h.unsubscribe);let p=new Te({title:"Commits Recentes",defaultOpen:!1,icon:qm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(p.element);let m=yg(p,n);this.cleanups.push(m.unsubscribe),this.cleanups.push(h.onCommit(()=>{c.reload(),m.reload()}));let y=new Te({title:"File History",defaultOpen:!1,icon:ng,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(y.element);let g=bg(y,n,this.activeFileWatcher);this.cleanups.push(g.unsubscribe);let v=new Te({title:"Tags",defaultOpen:!1,icon:zo,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(v.element),v.setContent(pe("Loading tags..."));let _=vg(v,n);this.cleanups.push(_.unsubscribe),this.cleanups.push(h.onCommit(()=>{_.reload()}));let T=new Te({title:"Remote",defaultOpen:!1,icon:Zm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(T.element);let C=xg(T,n);this.cleanups.push(C.unsubscribe);let A=new Te({title:"Stashes",defaultOpen:!1,icon:Km,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(A.element);let b=_g(A,n);this.cleanups.push(b.unsubscribe);let x=[{title:"Commits Graphs",defaultOpen:!1,icon:rg,accentColor:"var(--git-ignored)",highlightOpen:!0}];for(let w of x){let E=new Te(w);E.setContent("Em constru\xE7\xE3o..."),r.appendChild(E.element)}return this.cleanups.push(h.onCommit(()=>{var w;c.reload(),m.reload(),_.reload(),(w=this.onCommitHook)==null||w.call(this)})),r}teardownReady(){var e,r;for(let n of this.cleanups)try{n()}catch(i){console.warn("[Sidebar] erro em cleanup:",i)}this.cleanups=[],(e=this.activeFileWatcher)==null||e.destroy(),this.activeFileWatcher=null,(r=this.headWatcher)==null||r.destroy(),this.headWatcher=null,this.changesHandle=null,this.activeRepo=null}setVisible(e){var r,n;this.isVisible=e,e?(r=this.headWatcher)==null||r.start():(n=this.headWatcher)==null||n.stop()}getActiveRepo(){return this.activeRepo}refreshHeadNow(){var e,r;(e=this.headWatcher)==null||e.tick(),(r=this.changesHandle)==null||r.reload()}destroy(){this.teardownReady(),this.unsubscribeRepo(),this.repoWatcher.destroy()}};function kg(t){if(t==="")return[];let e=t.split(`
`);return e[e.length-1]===""&&e.pop(),e}function Cg(t,e){let r=kg(t),n=kg(e),i=0;for(;i<r.length&&i<n.length&&r[i]===n[i];)i++;let o=0;for(;o<r.length-i&&o<n.length-i&&r[r.length-1-o]===n[n.length-1-o];)o++;let a=r.slice(i,r.length-o),s=n.slice(i,n.length-o),d=s.length+1;if((a.length+1)*d>2e6)return null;let c=new Uint32Array((a.length+1)*d);for(let p=a.length-1;p>=0;p--)for(let m=s.length-1;m>=0;m--)c[p*d+m]=a[p]===s[m]?c[(p+1)*d+m+1]+1:Math.max(c[(p+1)*d+m],c[p*d+m+1]);let l=p=>({type:" ",text:p}),u=r.slice(0,i).map(l),f=0,h=0;for(;f<a.length||h<s.length;)f<a.length&&h<s.length&&a[f]===s[h]?(u.push(l(a[f])),f++,h++):f<a.length&&(h===s.length||c[(f+1)*d+h]>=c[f*d+h+1])?u.push({type:"-",text:a[f++]}):u.push({type:"+",text:s[h++]});return u.concat(r.slice(r.length-o).map(l))}function Sg(t,e=3){let r=new Array(t.length).fill(!1);t.forEach((i,o)=>{if(i.type!==" ")for(let a=Math.max(0,o-e);a<=Math.min(t.length-1,o+e);a++)r[a]=!0});let n=[];return t.forEach((i,o)=>{var a;r[o]?n.push(i):((a=n[n.length-1])==null?void 0:a.type)!=="gap"&&n.push({type:"gap",text:"\u22EF"})}),n}function Ag(t){let e=new Map;for(let o of t)e.set(o.oid,o);let r=new Map;for(let o of e.values())for(let a of new Set(o.parent??[]))e.has(a)&&r.set(a,(r.get(a)??0)+1);let n=[...e.values()].filter(o=>!r.has(o.oid)),i=[];for(;n.length>0;){let o=0;for(let s=1;s<n.length;s++)n[s].author.timestamp>n[o].author.timestamp&&(o=s);let[a]=n.splice(o,1);i.push(a);for(let s of new Set(a.parent??[])){let d=e.get(s);if(!d)continue;let c=(r.get(s)??0)-1;r.set(s,c),c===0&&n.push(d)}}return i}function Tg(t){let e=t.indexOf(null);return e===-1?t.length:e}function Ig(t){let e=[],r=0;return t.map(n=>{let i=[],o=e.findIndex(c=>(c==null?void 0:c.oid)===n.oid),a=o===-1?Tg(e):o,s=o===-1?r++:e[a].color,d=a+1;for(e.forEach((c,l)=>{if(!c)return;let u=c.oid===n.oid?a:l;i.push({half:"top",from:l,to:u,color:c.color}),d=Math.max(d,l+1)}),e.forEach((c,l)=>{(c==null?void 0:c.oid)===n.oid&&(e[l]=null)}),e.forEach((c,l)=>{c&&i.push({half:"bottom",from:l,to:l,color:c.color})}),[...new Set(n.parent??[])].forEach((c,l)=>{let u=a;l>0?(u=e.findIndex(f=>(f==null?void 0:f.oid)===c),u===-1&&(u=Tg(e),e[u]={oid:c,color:r++})):e[a]={oid:c,color:s},i.push({half:"bottom",from:a,to:u,color:e[u].color}),d=Math.max(d,u+1)});e.length>0&&!e[e.length-1];)e.pop();return{commit:n,lane:a,color:s,segments:i,width:d}})}var Cl=50,ea=44,ln=14,Rg=["#4a9eff","#f06c8a","#3ccb7f","#e2b93d","#b07cff","#ff8c42"],Sl="http://www.w3.org/2000/svg",ta=t=>Rg[t%Rg.length];async function wE(t,e){let n=["HEAD",...await t.listBranches()],i=await Promise.all(n.map(a=>t.log({ref:a,depth:e}).catch(()=>[]))),o=new Map;return n.forEach((a,s)=>{let d=i[s][0];s===0||!d||o.set(d.oid,[...o.get(d.oid)??[],a])}),{rows:Ig(Ag(i.flat())),refs:o,hasMore:i.some(a=>a.length===e)}}function te(t,e,r){let n=document.createElement(t);return n.style.cssText=e,r!==void 0&&(n.textContent=r),n}function yE(t,e){let r=document.createElementNS(Sl,"svg");r.setAttribute("width",String(e*ln)),r.setAttribute("height",String(ea)),r.style.flexShrink="0",r.style.overflow="visible";let n=a=>a*ln+ln/2,i=ea/2;for(let a of t.segments){let[s,d]=a.half==="top"?[0,i]:[i,ea],c=(s+d)/2,l=document.createElementNS(Sl,"path");l.setAttribute("d",`M ${n(a.from)} ${s} C ${n(a.from)} ${c} ${n(a.to)} ${c} ${n(a.to)} ${d}`),l.setAttribute("stroke",ta(a.color)),l.setAttribute("stroke-width","2"),l.setAttribute("fill","none"),l.setAttribute("stroke-linecap","square"),r.appendChild(l)}let o=document.createElementNS(Sl,"circle");return o.setAttribute("cx",String(n(t.lane))),o.setAttribute("cy",String(i)),o.setAttribute("r","4"),o.setAttribute("fill",ta(t.color)),r.appendChild(o),r}function bE(t,e,r){let{commit:n}=t,i=te("div",`display:flex;align-items:center;gap:6px;height:${ea}px;padding:0 8px;`);i.appendChild(yE(t,e));let o=te("div","flex:1;min-width:0;"),a=te("div","display:flex;gap:4px;align-items:center;white-space:nowrap;font-size:13px;");for(let c of r)a.appendChild(te("span",`border:1px solid ${ta(t.color)};border-radius:8px;padding:0 6px;font-size:10px;`,c));a.appendChild(te("span","overflow:hidden;text-overflow:ellipsis;",n.message.split(`
`)[0]));let s=new Date(n.author.timestamp*1e3).toLocaleDateString(),d=te("div","font-size:11px;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",`${n.oid.slice(0,7)} \xB7 ${n.author.name} \xB7 ${s}`);return o.append(a,d),i.appendChild(o),i}var vE={added:["A","#3ccb7f"],modified:["M","#e2b93d"],deleted:["D","#f06c8a"]},Tl=20,xE=2e5,Al=500,_E={"+":"background:rgba(60,203,127,0.18);","-":"background:rgba(240,108,138,0.18);"," ":"",gap:"opacity:0.5;text-align:center;"};async function EE(t,e,r,n){n.textContent="Carregando diff...";try{let{before:i,after:o}=await t.fileVersions(e,r),a=[i,o].filter(l=>l!==null);if(a.some(l=>l.length>xE)){n.textContent="Arquivo grande demais para mostrar o diff.";return}if(a.some(l=>l.includes(0))){n.textContent="Arquivo bin\xE1rio.";return}let s=l=>l?new TextDecoder().decode(l):"",d=Cg(s(i),s(o));if(!d){n.textContent="Mudan\xE7a grande demais para mostrar o diff.";return}if(!d.some(l=>l.type!==" ")){n.textContent="Sem mudan\xE7as no texto.";return}let c=Sg(d);n.replaceChildren();for(let l of c.slice(0,Al)){let u=l.type==="gap"?"":`${l.type} `;n.appendChild(te("div",_E[l.type],u+l.text))}c.length>Al&&n.appendChild(te("div","opacity:0.6;",`Diff cortado em ${Al} linhas.`))}catch(i){console.error("[CommitGraph] falha no diff:",i),n.textContent="N\xE3o foi poss\xEDvel carregar o diff."}}function Bg(t,e,r){let[n,i]=vE[r.status],o=te("div",""),a=te("div","display:flex;gap:6px;padding:5px 0;");a.append(te("b",`color:${i};`,n),te("span","min-width:0;",r.path)),o.appendChild(a);let s=null;return a.addEventListener("click",()=>{if(s){s.remove(),s=null;return}s=te("div","font-family:monospace;font-size:11px;white-space:pre-wrap;border:1px solid rgba(128,128,128,0.4);border-radius:4px;padding:4px;"),o.appendChild(s),EE(t,e,r.path,s)}),o}function kE(t,e,r,n){let{commit:i}=t,o=te("div","display:flex;gap:6px;padding:0 8px;"),a=te("div",`position:relative;flex-shrink:0;width:${e*ln}px;`);for(let h of t.segments){if(h.half!=="bottom")continue;let p=h.to*ln+ln/2-1;a.appendChild(te("span",`position:absolute;top:0;bottom:0;width:2px;left:${p}px;background:${ta(h.color)};`))}let s=te("div","flex:1;min-width:0;font-size:12px;padding:4px 0 12px;overflow-wrap:anywhere;user-select:text;"),d=new Date(i.author.timestamp*1e3).toLocaleString(),c=i.message.trim(),l=c.split(`
`).slice(1).join(`
`).trim(),u=n?c:l;u&&s.appendChild(te("div","white-space:pre-wrap;font-size:13px;margin-bottom:8px;",u)),s.append(te("div","opacity:0.6;",`${i.author.name} <${i.author.email}>`),te("div","opacity:0.6;",d),te("div","opacity:0.6;",i.oid));let f=te("div","margin-top:8px;","Carregando arquivos...");return s.appendChild(f),r.changedFiles(i.oid).then(h=>{var m;let p=(((m=i.parent)==null?void 0:m.length)??0)>1?" (em rela\xE7\xE3o ao 1\xBA pai)":"";f.replaceChildren(te("div","font-weight:bold;",`${h.length} arquivo(s) alterado(s)${p}`));for(let y of h.slice(0,Tl))f.appendChild(Bg(r,i.oid,y));if(h.length>Tl){let y=te("button","display:block;margin:8px 0;padding:6px 12px;",`Ver todos (${h.length})`);y.addEventListener("click",()=>{y.remove();for(let g of h.slice(Tl))f.appendChild(Bg(r,i.oid,g))}),f.appendChild(y)}},h=>{console.error("[CommitGraph] falha ao listar arquivos:",h),f.textContent="N\xE3o foi poss\xEDvel listar os arquivos."}),o.append(a,s),o}function Og(t){let e=0;async function r(n,i=Cl){let o=++e,a=s=>t.replaceChildren(te("p","padding:16px;text-align:center;",s));if(!n){a("Nenhum reposit\xF3rio ativo. Abra a aba Git Lens e tente de novo.");return}i===Cl&&a("Carregando hist\xF3rico...");try{let{rows:s,refs:d,hasMore:c}=await wE(n,i);if(o!==e)return;if(s.length===0){a("Nenhum commit ainda.");return}let l=Math.max(...s.map(f=>f.width)),u=document.createDocumentFragment();for(let f of s){let h=te("div",""),p=bE(f,l,d.get(f.commit.oid)??[]),m=null;p.addEventListener("click",()=>{var y,g;if(m)m.remove(),m=null;else{let v=(g=(y=p.lastElementChild)==null?void 0:y.firstElementChild)==null?void 0:g.lastElementChild,_=!!v&&v.scrollWidth>v.clientWidth;m=kE(f,l,n,_),h.appendChild(m)}}),h.appendChild(p),u.appendChild(h)}if(c){let f=te("button","display:block;margin:12px auto;padding:8px 16px;","Carregar mais");f.addEventListener("click",()=>{r(n,i+Cl)}),u.appendChild(f)}t.replaceChildren(u)}catch(s){if(o!==e)return;console.error("[CommitGraph] falha ao carregar:",s),a("N\xE3o foi poss\xEDvel carregar o hist\xF3rico.")}}return{load:r}}var Pg="gitlens-page";function Ng(t){let e=acode.require("page"),r=acode.require("actionStack"),n=tag("span",{className:"icon arrow_back",onclick:()=>d()}),i=e("GitLens",{lead:n}),o=tag("div",{className:"gitlens-page__body scroll"});o.style.cssText="height:100%;overflow-y:auto;",i.appendBody(o);let a=Og(o);function s(){r.push({id:Pg,action:d}),app.append(i),a.load(t())}function d(){r.remove(Pg),i.hide()}return i.show=s,{page:i,open:s,close:d}}var Il=[{key:"userName",label:"Nome (git config)",type:"text"},{key:"userEmail",label:"Email (git config)",type:"email"},{key:"defaultRemote",label:"Remote padr\xE3o",type:"text"},{key:"defaultBranch",label:"Branch padr\xE3o",type:"text"},{key:"gitlabHost",label:"Host do GitLab",type:"text"},{key:"autoFetchInterval",label:"Intervalo de fetch (ms)",type:"number"},{key:"diffTool",label:"Ferramenta de diff",type:"text"},{key:"excludeGlobs",label:"Pastas fora do scan",type:"text"},{key:"blameEnabled",label:"Blame no editor",type:"boolean"},{key:"changeMarks",label:"Marcas de mudan\xE7a no editor",type:"boolean"},{key:"showBlameInline",label:"Blame no fim da linha",type:"boolean"},{key:"blameGutterPosition",label:"Barras do blame na margem",type:"select",options:[["left","Borda esquerda"],["inner","Junto ao c\xF3digo"],["off","Ocultas"]]},{key:"showAvatarPhotos",label:"Author photos (Gravatar / GitHub)",type:"boolean"},{key:"enableStatusBar",label:"Status bar",type:"boolean"},{key:"enableNotifications",label:"Notifica\xE7\xF5es",type:"boolean"},{key:"githubToken",label:"Token do GitHub",type:"password"},{key:"gitlabToken",label:"Token do GitLab",type:"password"}];var ra=acode.require("settings"),Rl={githubToken:"",gitlabToken:"",gitlabHost:"https://gitlab.com",defaultRemote:"origin",defaultBranch:"main",userName:"",userEmail:"",autoFetchInterval:3e3,blameEnabled:!0,showBlameInline:!0,blameGutterPosition:"left",changeMarks:!0,showAvatarPhotos:!0,enableStatusBar:!0,enableNotifications:!0,diffTool:"native",excludeGlobs:"node_modules,dist,.git"},na="gitlens.config",Ze={getAll(){let t=ra.get(na);return{...Rl,...t??{}}},get(t){return this.getAll()[t]},set(t,e){let r={...this.getAll(),[t]:e};ra.update({[na]:r})},setMany(t){let e={...this.getAll(),...t};ra.update({[na]:e})},reset(){ra.update({[na]:Rl})},defaults:Rl};async function CE(){let t=navigator.userAgent+"gitlens-acode",e=new TextEncoder,r=await crypto.subtle.importKey("raw",e.encode(t),{name:"PBKDF2"},!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:e.encode("gitlens-salt"),iterations:1e5,hash:"SHA-256"},r,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}function $g(t){return btoa(String.fromCharCode(...new Uint8Array(t)))}async function Mg(t,e){if(!e){Ze.set(t,"");return}let r=await CE(),n=crypto.getRandomValues(new Uint8Array(12)),i=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},r,new TextEncoder().encode(e)),o=`${$g(n.buffer)}:${$g(i)}`;Ze.set(t,o)}var qg=it(fn());var Nl=it(fn());var Bl=class extends Error{constructor(...e){super(...e)}};function Ue(t,e="Unknown Error"){return class extends Bl{constructor(...r){super(...r),this.code=t,this.name=t,this.message?this.message=t+": "+this.message:this.message=t+": "+SE(this.code,e)}}}var Fg=Ue("EEXIST","File or directory already exists."),mi=Ue("ENOENT","No such file or directory."),Lg=Ue("ENOTDIR","Expected a directory but found a file."),ZS=Ue("ENOTEMPTY","Directory is not empty."),VS=Ue("ETIMEDOUT","Operation timed out."),KS=Ue("EACCES","Permission denied."),XS=Ue("EISDIR","Expected a file but found a directory."),YS=Ue("REPO_ERROR"),JS=Ue("NO_FOLDER_SELECTED","No folder is currently selected."),QS=Ue("MULTIPLE_FOLDER_SELECTED","Multiple folders are selected."),eT=Ue("REPO_NOT_FOUND","Git repository not found."),tT=Ue("REPO_NOT_INITIALIZED","Git repository not initialized."),rT=Ue("REPO_HAS_INITIALIZED","The selected folder is already a Git repository. Please refresh.");function SE(t,e="Unknown error"){switch(t){case"REPO_ERROR":return"Repository Error";case"NO_FOLDER_SELECTED":return"No folder is currently selected.";case"MULTIPLE_FOLDER_SELECTED":return"Multiple folders are selected.";case"REPO_NOT_FOUND":return"Git repository not found.";case"REPO_NOT_INITIALIZED":return"Git repository not initialized.";case"REPO_HAS_INITIALIZED":return"The selected folder is already a Git repository. Please refresh.";case"EEXIST":return"File or directory already exists.";case"ENOENT":return"No such file or directory.";case"ENOTDIR":return"Expected a directory but found a file.";case"ENOTEMPTY":return"Directory is not empty.";case"ETIMEDOUT":return"Operation timed out.";case"EACCES":return"Permission denied.";case"EISDIR":return"Expected a file but found a directory.";default:return e}}var TE=acode.require("fsOperation");function jg(){try{return localStorage.getItem("GitLensAcode_DebugFs")==="1"}catch{return!1}}function ee(...t){jg()&&console.log(...t)}function Dg(...t){jg()&&console.warn(...t)}var Ol=15e3;function Hg(t){return(t==null?void 0:t.code)==="ETIMEDOUT"}function Rt(t){let e=TE(t);return new Proxy(e,{get(r,n){let i=r[n];return typeof i!="function"?i:(...o)=>{let a=`${String(n)}() em uri="${t}"`,s,d=new Promise((c,l)=>{s=setTimeout(()=>{console.error(`[fileSystem TIMEOUT] ${a} n\xE3o respondeu em ${Ol/1e3}s \u2014 prov\xE1vel IPC nativa presa (SAF).`);let u=new Error(`Tempo esgotado: ${a} (${Ol/1e3}s)`);u.code="ETIMEDOUT",l(u)},Ol)});return Promise.race([new Promise(c=>c(i.apply(r,o))),d]).finally(()=>clearTimeout(s))}}})}function _r(t,e,...r){return t=Y.normalize(t),(typeof e>"u"||typeof e=="function")&&(e={}),typeof e=="string"&&(e={encoding:e}),[t,e,...r]}function Ug(t,e,r,...n){return t=Y.normalize(t),(typeof r>"u"||typeof r=="function")&&(r={}),typeof r=="string"&&(r={encoding:r}),[t,e,r,...n]}function Gg(t,e,...r){return[Y.normalize(t),Y.normalize(e),...r]}var Pl=0;function AE(t){let e=t,r=e.size??e.length??0,n=Number(e.modifiedDate||e.lastModified||0);return n>0||(Pl=Math.max(Pl+1e3,Date.now()),n=Pl),{type:t.isDirectory?"dir":"file",mode:438,size:r,ino:0,mtimeMs:n,ctimeMs:n,uid:1,gid:1,dev:1,isFile:()=>t.isFile,isDirectory:()=>t.isDirectory,isSymbolicLink:()=>!1}}function IE(t){return new Uint8Array(Nl.Buffer.from(t,"utf8"))}function zg(t){let e=t instanceof Uint8Array?t:new Uint8Array(t);return Nl.Buffer.from(e).toString("utf8")}var ia=class{constructor(){this.readFile=this._wrap(this.readFile,Ug),this.writeFile=this._wrap(this.writeFile,Ug),this.unlink=this._wrap(this.unlink,_r),this.readdir=this._wrap(this.readdir,_r),this.mkdir=this._wrap(this.mkdir,_r),this.rmdir=this._wrap(this.rmdir,_r),this.rename=this._wrap(this.rename,Gg),this.stat=this._wrap(this.stat,_r),this.lstat=this._wrap(this.lstat,_r),this.readlink=this._wrap(this.readlink,_r),this.symlink=this._wrap(this.symlink,Gg)}_wrap(e,r){return async(...n)=>{let i=n;n=r(...n);try{return await e.apply(this,n)}catch(o){throw o}}}async readFile(e,r){let n=typeof r=="string"?r:r==null?void 0:r.encoding;if(n&&n!=="utf8")throw new Error('Only "utf8" encoding is supported in readFile');let i,o=null;ee(`[PromiseFs.readFile] path="${e}" encoding="${n}"`);try{if(o=await this._stat(e),!o.exists)throw ee(`[PromiseFs.readFile] path="${e}" n\xE3o existe (via _stat) \u2014 ENOENT direto, sem chamar o nativo`),new mi(e);let a=Y.pathToUri(e);ee("[PromiseFs.readFile] stat=",o,`uri="${a}"`);let s=await Rt(a).readFile();i=new Uint8Array(s),ee(`[PromiseFs.readFile] sucesso, ${i.byteLength} bytes lidos`)}catch(a){throw typeof a=="string"&&a.includes("EISDIR")?new mi(e):a}return n==="utf8"?zg(i):(i.toString=()=>zg(i),i)}async writeFile(e,r,n){typeof r=="string"&&(r=IE(r)),ee(`[PromiseFs.writeFile] path="${e}" bytes=${r.byteLength}`);let i=Y.pathToUri(e);try{let o=await Rt(i).exists();ee(`[PromiseFs.writeFile] uri="${i}" exists=${o}`),o||(ee("[PromiseFs.writeFile] arquivo n\xE3o existe, criando via createFile()"),await this.createFile(e));let a=r,s=a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer:a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength);await Rt(i).writeFile(s),ee("[PromiseFs.writeFile] sucesso")}catch(o){throw console.error(`[PromiseFs.writeFile] falhou para uri="${i}":`,o),o}}async unlink(e,r){ee(`[PromiseFs.unlink] path="${e}"`);try{let n=await this._stat(e);if(ee("[PromiseFs.unlink] stat=",n),n.exists){let i=Y.pathToUri(e);ee(`[PromiseFs.unlink] deletando uri="${i}"`),await Rt(i).delete(),ee("[PromiseFs.unlink] sucesso")}else ee("[PromiseFs.unlink] path n\xE3o existe, nada a fazer")}catch(n){let i=n instanceof Error?n:new Error(String(n));throw i.message=`[PromiseFs.unlink()] ${i.message}`,console.error("[PromiseFs.unlink] erro:",i),i}}async readdir(e,r){ee(`[PromiseFs.readdir] path="${e}"`);let n=await this._stat(e);if(ee("[PromiseFs.readdir] stat=",n),!n.isDirectory)throw new Lg;let i=Y.pathToUri(e);try{let a=(await Rt(i).lsDir()).map(s=>s.name);return ee(`[PromiseFs.readdir] uri="${i}" -> ${a.length} itens:`,a),a}catch(o){throw console.error(`[PromiseFs.readdir] falhou para uri="${i}":`,o),o}}async mkdir(e,r){ee(`[PromiseFs.mkdir] path="${e}"`);let n=await this._stat(e);if(ee("[PromiseFs.mkdir] stat=",n),n.exists)throw new Fg;let i=Y.dirname(e),o=Y.basename(e),a=Y.pathToUri(i);ee(`[PromiseFs.mkdir] dirnamePath="${i}" dirnameUri="${a}" basename="${o}"`);try{let s=await Rt(a).createDirectory(o);return ee("[PromiseFs.mkdir] sucesso, result=",s),s}catch(s){throw console.error(`[PromiseFs.mkdir] falhou em dirnameUri="${a}" basename="${o}":`,s),typeof s=="string"&&s.includes("java.io.FileNotFoundException")?new mi:s}}async rmdir(e,r){return ee(`[PromiseFs.rmdir] path="${e}" (delegando para unlink)`),await this.unlink(e,r)}async rename(e,r){ee(`[PromiseFs.rename] oldPath="${e}" newPath="${r}"`);let n=Y.basename(r),i=await this._stat(e);ee("[PromiseFs.rename] entry=",i,`basename="${n}"`);try{await Rt(i.url).renameTo(n),ee("[PromiseFs.rename] sucesso")}catch(o){throw console.error("[PromiseFs.rename] falhou:",o),o}}async _stat(e){let r;try{r=Y.pathToUri(e)}catch(a){return Dg(`[PromiseFs._stat] path n\xE3o resolv\xEDvel ("${e}"), tratando como inexistente:`,(a==null?void 0:a.message)??a),{name:Y.basename(e),url:"",isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}ee(`[PromiseFs._stat] path="${e}" uri="${r}"`);let n=Rt(r),i;try{let s=await n.stat();if(s.exists!==!1&&(s.isFile||s.isDirectory))return{...s,exists:!0}}catch(a){if(Hg(a))throw a;i=a}let o=!1;try{o=await n.exists()}catch(a){if(Hg(a))throw a;Dg(`[PromiseFs._stat] exists() falhou (tratando como inexistente) para uri="${r}":`,a)}if(o){if(i)throw i;return{...await n.stat(),exists:!0}}return{name:Y.basename(e),url:r,isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}async stat(e,r){ee(`[PromiseFs.stat] path="${e}"`);let n=await this._stat(e);if(!n.exists)throw new mi;return AE(n)}async lstat(e,r){return await this.stat(e)}symlink(e,r){throw new Error("symlink not supported.")}readlink(e,r){throw new Error("readlink not supported")}async createFile(e){let r=Y.dirname(e),n=Y.basename(e),i=Y.pathToUri(r);ee(`[PromiseFs.createFile] path="${e}" dirnamePath="${r}" dirnameUri="${i}" filename="${n}"`);try{let o=await Rt(i).createFile(n,"");return ee("[PromiseFs.createFile] sucesso, result=",o),o}catch(o){throw console.error(`[PromiseFs.createFile] falhou em dirnameUri="${i}" filename="${n}":`,o),o}}};var Wg=RE;function RE(t){var e,r;if(typeof t!="function")throw new Error("expected a function but got "+t);return function(){return e||(e=!0,r=t.apply(this,arguments),t=void 0),r}}function Bt(t,e=void 0){typeof t=="function"&&(e=t);let r=e;return e=Wg((i,...o)=>(i&&console.error("[FileSystem.wrapCallback] callback recebeu erro:",i),r==null?void 0:r(i,...o))),[(...i)=>e(null,...i),e]}var oa=class{constructor(){this.promises=new ia,this.readFile=this.readFile.bind(this),this.writeFile=this.writeFile.bind(this),this.unlink=this.unlink.bind(this),this.readdir=this.readdir.bind(this),this.mkdir=this.mkdir.bind(this),this.rmdir=this.rmdir.bind(this),this.rename=this.rename.bind(this),this.stat=this.stat.bind(this),this.lstat=this.lstat.bind(this),this.symlink=this.symlink.bind(this),this.readlink=this.readlink.bind(this)}writeFile(e,r,n,i){let[o,a]=Bt(n,i);this.promises.writeFile(e,r,n).then(o).catch(a)}readFile(e,r,n){let[i,o]=Bt(r,n);this.promises.readFile(e,r).then(i).catch(o)}unlink(e,r){let[n,i]=Bt(void 0,r);this.promises.unlink(e).then(n).catch(i)}readdir(e,r,n){let[i,o]=Bt(r,n);this.promises.readdir(e,r).then(i).catch(o)}mkdir(e,r,n){let[i,o]=Bt(r,n);this.promises.mkdir(e,r).then(i).catch(o)}rmdir(e,r,n){let[i,o]=Bt(r,n);this.promises.rmdir(e,r).then(i).catch(o)}rename(e,r,n){let[i,o]=Bt(n);this.promises.rename(e,r).then(i).catch(o)}stat(e,r,n){let[i,o]=Bt(r,n);this.promises.stat(e,r).then(i).catch(o)}lstat(e,r,n){let[i,o]=Bt(r,n);this.promises.lstat(e,r).then(i).catch(o)}symlink(e,r,n){throw new Error("symlink not supported.")}readlink(e,r,n){throw new Error("readlink not supported.")}};function Zg(){if(window.Buffer||(window.Buffer=qg.Buffer),!window.fs)try{let t=new oa;window.fs=t,window.pfs=t.promises,console.log("\u2705 Git environment configured successfully")}catch(t){console.error("\u274C Failed to setup Git environment:",t),window.fs={promises:{readFile:async()=>{throw new Error("FS not available")},writeFile:async()=>{throw new Error("FS not available")}}}}}function Vg(t){let e=acode.require("commands"),r=acode.require("palette"),n=()=>((async()=>{var o,a;let i;try{i=await Promise.resolve(t.getItems())}catch(s){console.error(`[${t.name}] failed to load items:`,s),(o=window.toast)==null||o.call(window,"Error loading list",2500);return}if(i.length===0){(a=window.toast)==null||a.call(window,t.placeholder??"No items found",2500);return}r(()=>i,s=>{t.onSelect(s)},t.placeholder??"Select...")})(),!0);return e.addCommand({name:t.name,description:t.description,bindKey:t.bindKey,exec:n}),()=>{e.removeCommand(t.name)}}function gi(t,e,r={}){let n=new Map,i=p=>{let m=r.ignoreWhitespace?p.replace(/\s+/g,""):p,y=n.get(m);return y===void 0&&(y=n.size,n.set(m,y)),y},o=Int32Array.from(t,p=>i(p)),a=Int32Array.from(e,p=>i(p)),s=new Int32Array(a.length).fill(-1),d=Math.min(o.length,a.length),c=0;for(;c<d&&o[c]===a[c];)s[c]=c,c++;let l=0;for(;l<d-c&&o[o.length-1-l]===a[a.length-1-l];)s[a.length-1-l]=o.length-1-l,l++;let u=o.length-c-l,f=a.length-c-l;if(u===0||f===0)return s;let h=BE(o,c,u,a,c,f,r.maxEditDistance??1e3);for(let p=0;p<f;p++){let m=h[p];m>=0&&(s[c+p]=c+m)}return s}function BE(t,e,r,n,i,o,a){let s=new Int32Array(o).fill(-1),d=Math.min(r+o,a),c=d+1,l=new Int32Array(2*d+3),u=[],f=-1;for(let m=0;m<=d&&f<0;m++){u.push(l.slice(c-m,c+m+2));for(let y=-m;y<=m;y+=2){let g=y===-m||y!==m&&l[c+y-1]<l[c+y+1]?l[c+y+1]:l[c+y-1]+1,v=g-y;for(;g<r&&v<o&&t[e+g]===n[i+v];)g++,v++;if(l[c+y]=g,g>=r&&v>=o){f=m;break}}}if(f<0)return s;let h=r,p=o;for(let m=f;m>0;m--){let y=u[m],g=h-p,_=g===-m||g!==m&&y[g-1+m]<y[g+1+m]?g+1:g-1,T=y[_+m],C=T-_;for(;h>T&&p>C;)h--,p--,s[p]=h;h=T,p=C}for(;h>0&&p>0;)h--,p--,s[p]=h;return s}var Ve=class extends Error{constructor(e,r){super(r),this.name="BlameError",this.code=e}};var Kg=new TextDecoder("utf-8"),Fl=t=>{if(t.length===0)return[];let e=t.split(/\r\n|\n|\r/);return e.length>0&&e[e.length-1]===""&&e.pop(),e},$l=()=>typeof performance<"u"?performance.now():Date.now(),OE=()=>new Promise(t=>setTimeout(t,0));function Ml(t){if(t!=null&&t.aborted)throw new Ve("ABORTED","blame cancelled")}function Xg(t){let e=[],r=0;for(let n=1;n<=t.length;n++)(n===t.length||t[n]!==t[r])&&(e.push({start:r,end:n,oid:t[r]}),r=n);return e}function PE(t){let e=t.commit.message.replace(/\s+$/,"");return{oid:t.oid,shortOid:t.oid.slice(0,7),authorName:t.commit.author.name,authorEmail:t.commit.author.email,timestamp:t.commit.author.timestamp,summary:e.split(`
`,1)[0].trim(),message:e}}async function Yg(t,e,r={}){let n=r.maxDepth??200,i=!!r.ignoreWhitespace,{signal:o}=r,a=await t.resolveHead();Ml(o);let s=await t.log(e,n+1);if(Ml(o),s.length===0)throw new Ve("NO_HISTORY","file with no history (never committed)");let d=s.length>n||s[s.length-1].boundary===!0;s.length>n&&(s.length=n);let c=await t.readFileAt(s[0].oid,e);if(!c)throw new Ve("NO_HISTORY","file does not exist in the latest version");let l=Fl(Kg.decode(c)),u=l.length,f=new Array(u).fill(null),h=Int32Array.from({length:u},(_,T)=>T),p=u,m=l,y=$l();for(let _=0;_<s.length&&p>0;_++){let T=s[_],C=s[_+1];if(!C){for(let w=0;w<u;w++)h[w]>=0&&(f[w]=T.oid,h[w]=-1);p=0;break}let A=await t.readFileAt(C.oid,e);Ml(o);let b=A?Fl(Kg.decode(A)):[],x=gi(b,m,{ignoreWhitespace:i});for(let w=0;w<u;w++){let E=h[w];if(E<0)continue;let k=x[E];k<0?(f[w]=T.oid,h[w]=-1,p--):h[w]=k}m=b,$l()-y>12&&(await OE(),y=$l())}let g=new Set;for(let _ of f)_&&g.add(_);let v={};for(let _ of s)g.has(_.oid)&&(v[_.oid]=PE(_));return{filepath:e,headOid:a,lines:l,lineOids:f,blocks:Xg(f),commits:v,truncated:d,hasWorkingChanges:!1}}function Jg(t,e,r={}){let n=Fl(e),i=gi(t.lines,n,{ignoreWhitespace:r.ignoreWhitespace}),o=new Array(n.length),a=!1;for(let s=0;s<n.length;s++){let d=i[s];if(d>=0){let c=t.lineOids[d];o[s]=c,(s>=t.lineOids.length||c!==t.lineOids[s])&&(a=!0)}else o[s]=null,a=!0}return n.length!==t.lines.length&&(a=!0),a?{...t,lines:n,lineOids:o,blocks:Xg(o),hasWorkingChanges:!0}:t}function NE(t,e){return e?new Promise((r,n)=>{let i=()=>n(new Ve("ABORTED","blame cancelado"));if(e.aborted){i();return}e.addEventListener("abort",i,{once:!0}),t.then(r,n).finally(()=>e.removeEventListener("abort",i))}):t}var aa=class{constructor(e,r={}){this.cache=new Map;this.inFlight=new Map;this.noHistory=new Set;this.source=e,this.maxDepth=r.maxDepth??200,this.ignoreWhitespace=!!r.ignoreWhitespace,this.cacheSize=r.cacheSize??8}async get(e,r={}){let i=`${await this.source.resolveHead()}|${this.ignoreWhitespace?1:0}|${e}`;if(this.noHistory.has(i))throw new Ve("NO_HISTORY","file with no history");let o=this.cache.get(i);if(o)this.cache.delete(i),this.cache.set(i,o);else{let a=this.inFlight.get(i);a||(a=Yg(this.source,e,{maxDepth:this.maxDepth,ignoreWhitespace:this.ignoreWhitespace}).then(s=>(this.store(i,s),s)).catch(s=>{throw s instanceof Ve&&s.code==="NO_HISTORY"&&this.noHistory.add(i),s}).finally(()=>{this.inFlight.delete(i)}),this.inFlight.set(i,a)),o=await NE(a,r.signal)}return r.workingText===void 0?o:Jg(o,r.workingText,{ignoreWhitespace:this.ignoreWhitespace})}headOid(){return this.source.resolveHead()}invalidate(e){let r=e?`|${e}`:null,n=i=>!r||i.endsWith(r);for(let i of Array.from(this.cache.keys()))n(i)&&this.cache.delete(i);for(let i of Array.from(this.noHistory))n(i)&&this.noHistory.delete(i)}clear(){this.cache.clear(),this.noHistory.clear()}store(e,r){for(this.cache.set(e,r);this.cache.size>this.cacheSize;){let n=this.cache.keys().next().value;if(n===void 0)break;this.cache.delete(n)}}};function Ll(t){let e=t;return(e==null?void 0:e.code)==="NotFoundError"||(e==null?void 0:e.name)==="NotFoundError"}function Qg(t){let{git:e,fs:r,dir:n,onRead:i}=t,o=t.ref??"HEAD",a={},s=new Map,d=new Map,c=new Map;function l(m,y,g){let v=m.get(y);return v||(v=g().catch(_=>{throw m.delete(y),_}),m.set(y,v)),v}let u=m=>l(s,m,async()=>{i==null||i("commit");let y=await e.readCommit({fs:r,dir:n,oid:m,cache:a});return{oid:y.oid,commit:y.commit}}),f=m=>l(d,m,async()=>(i==null||i("tree"),(await e.readTree({fs:r,dir:n,oid:m,cache:a})).tree)),h=m=>l(c,m,async()=>{i==null||i("blob");let y=await e.readBlob({fs:r,dir:n,oid:m,cache:a});for(;c.size>=128;){let g=c.keys().next().value;if(g===void 0)break;c.delete(g)}return y.blob});async function p(m,y){let g;try{g=(await u(m)).commit.tree}catch(_){if(Ll(_))return null;throw _}let v=y.split("/");for(let _=0;_<v.length;_++){let C=(await f(g)).find(A=>A.path===v[_]);if(!C)return null;if(_===v.length-1)return C.type==="blob"?C.oid:null;if(C.type!=="tree")return null;g=C.oid}return null}return{resolveHead:()=>e.resolveRef({fs:r,dir:n,ref:o}),log:async(m,y)=>{var A;let g;try{g=await e.resolveRef({fs:r,dir:n,ref:o})}catch(b){if(Ll(b))return[];throw b}let v=g,_=await p(g,m);if(_===null)return[];let T=[],C="limit";for(let b=0;b<5e3;b++){let x=await u(v),w=x.commit.parent[0],E=w?await p(w,m):null;if(E!==_&&(T.push(x),T.length>=y)){C="depth";break}if(!w||E===null){C="end";break}v=w,_=E}if(C==="limit"&&((A=T[T.length-1])==null?void 0:A.oid)!==v){let b=await u(v);T.push({...b,boundary:!0})}return T},readFileAt:async(m,y)=>{try{let g=await p(m,y);return g?await h(g):null}catch(g){if(Ll(g))return null;throw g}}}}function e0(t,e=Date.now()/1e3,r=365){let n=Math.max(0,e-t)/86400;return Math.min(1,n/r)}function t0(t){return`hsl(${Math.round(40+175*Math.min(1,Math.max(0,t)))} 70% 55%)`}var r0="hsl(40 95% 55%)";function sa(t,e,r){return`${t} ${t===1?e:r}`}function Dl(t,e=Date.now()/1e3){let r=Math.max(0,e-t);if(r<60)return"agora";let n=Math.floor(r/60);if(n<60)return`h\xE1 ${n} min`;let i=Math.floor(n/60);if(i<24)return`h\xE1 ${i} h`;let o=Math.floor(i/24);return o<7?`h\xE1 ${sa(o,"dia","dias")}`:o<30?`h\xE1 ${sa(Math.floor(o/7),"semana","semanas")}`:o<365?`h\xE1 ${sa(Math.floor(o/30),"m\xEAs","meses")}`:`h\xE1 ${sa(Math.floor(o/365),"ano","anos")}`}function la(t,e){let r=0,n=t.length-1;for(;r<=n;){let i=r+n>>1,o=t[i];if(e<o.start)n=i-1;else if(e>=o.end)r=i+1;else return i}return-1}function n0(t,e){let r=la(t,e);return r<0?null:t[r]}function i0(t,e,r){let n=la(t,e);return n<0?null:t[n+r]??null}function wi(t,e,r){if(!t||!e)return null;let n;if(t.startsWith("content://")||t.startsWith("file://"))try{n=Y.uriToPath(t)}catch{return null}else n=t;let i=Y.join(n,e),o=r.endsWith("/")?r:r+"/";if(!i.startsWith(o))return null;let a=i.slice(o.length);return a?a.replace(/^\/+|\/+$/g,""):null}function o0(t){let e=t.gap??24,r=t.rightSafe??28,n=t.minWidth??60,i=t.documentTop+t.block.top,o=t.documentTop+t.block.bottom,a=1,s=t.coords!==null&&t.coords.top>=i-a&&t.coords.bottom<=o+a,d,c,l;if(s&&t.coords)d=t.coords.right,c=t.coords.top,l=t.coords.bottom-t.coords.top;else if(t.lineEmpty)d=t.contentLeft,l=Math.min(t.lineHeight,Math.max(1,o-i)),c=Math.max(i,o-l);else return null;let u=d-t.hostLeft+e,f=t.hostWidth-u-r;return f<n?null:{left:u,top:c-t.hostTop,height:l,maxWidth:f}}var $E=/^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/,a0=new Map,s0=()=>!0;function ca(t,e,r=40){let n=document.createElement("span");return n.className="gl-avatar",n.style.width=`${r}px`,n.style.height=`${r}px`,n.style.backgroundColor=`hsl(${UE(e||t)} 45% 40%)`,n.textContent=HE(t),n.title=t,s0()&&ME(e,r).then(i=>{i&&(n.style.backgroundImage=`url("${i}")`,n.textContent="")}),n}function l0(t){s0=t}function da(...t){let e=document.createElement("div");e.className="gl-sheet-head";let r=document.createElement("div");return r.className="gl-sheet-text",r.append(...t),e.append(r),e}function ME(t,e){let r=`${t.trim().toLowerCase()}|${e}`,n=a0.get(r);return n||(n=FE(t,e),a0.set(r,n)),n}async function FE(t,e){let r=await LE(t,e*2);return r?new Promise(n=>{let i=new Image;i.onload=()=>n(r),i.onerror=()=>n(null),i.src=r}):null}async function LE(t,e){var o;let r=t.trim().toLowerCase();if(!r)return null;let n=(o=$E.exec(r))==null?void 0:o[1];return n?`https://github.com/${n}.png?size=${e}`:`https://www.gravatar.com/avatar/${await DE(r)}?s=${e}&d=404`}async function DE(t){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(e),r=>r.toString(16).padStart(2,"0")).join("")}function HE(t){return t.trim().split(/[\s._-]+/).filter(Boolean).slice(0,2).map(r=>r.charAt(0).toUpperCase()).join("")||"?"}function UE(t){let e=0;for(let r of t)e=(e*31+r.charCodeAt(0))%360;return e}var GE=250,zE=350,jE=12,ua=class{constructor(e){this.enabled=!1;this.timer=null;this.debounce=null;this.rafId=0;this.token=0;this.view=null;this.gutterEl=null;this.pillEl=null;this.sheetEl=null;this.service=null;this.serviceDir=null;this.result=null;this.resultPath=null;this.lastDoc=null;this.lastPath=null;this.lastCursorLine=-1;this.lastHeadOid=null;this.headCheckInFlight=!1;this.ticksSinceHeadCheck=0;this.lastError="";this.errorLogged=!1;this.onScroll=()=>this.scheduleRender();this.onGutterClick=e=>{var o,a;let r=(a=(o=e.target).closest)==null?void 0:a.call(o,".gl-blame-bar");if(!r||!this.result)return;let n=Number(r.dataset.start),i=this.result.blocks.find(s=>s.start===n);i&&this.openSheet(i.start)};this.getRepo=e.getRepo,this.ignoreWhitespace=!!e.ignoreWhitespace,this.getAppearance=e.getAppearance??(()=>({gutter:"left",inline:!0}))}get isEnabled(){return this.enabled}start(){this.enabled||(this.enabled=!0,this.timer=setInterval(()=>this.tick(),GE),this.tick())}stop(){this.enabled=!1,this.timer&&clearInterval(this.timer),this.debounce&&clearTimeout(this.debounce),this.timer=null,this.debounce=null,this.token++,this.result=null,this.resultPath=null,this.lastPath=null,this.lastHeadOid=null,this.ticksSinceHeadCheck=0,this.lastDoc=null,this.detach()}toggle(){return this.enabled?this.stop():this.start(),this.enabled}refresh(){this.lastDoc=null,this.lastError=""}redraw(){this.scheduleRender()}jumpBlock(e){var s;let r=this.view,n=this.result;if(!r||!n)return;let i=r.state.doc;if(i.lines!==n.lines.length)return;let o=i.lineAt(r.state.selection.main.head).number-1,a=i0(n.blocks,o,e);if(!a){(s=window.toast)==null||s.call(window,e===1?"\xDAltimo bloco":"Primeiro bloco",1200);return}r.dispatch({selection:{anchor:i.line(a.start+1).from},scrollIntoView:!0})}diagnose(){let e,r;try{e=editorManager==null?void 0:editorManager.editor,r=editorManager==null?void 0:editorManager.activeFile}catch{}let n=this.getRepo(),i=n?wi((r==null?void 0:r.location)??null,(r==null?void 0:r.filename)??null,n.dir):null;return[`ligado: ${this.enabled?"sim":"n\xE3o"}`,`editor: ${e?"ok":"n\xE3o"}`,`repo: ${n?n.dir:"n\xE3o detectado"}`,`arquivo: ${i??"fora do repo / nenhum"}`,`blame: ${this.result?this.result.blocks.length+" blocos":"sem resultado"}`,this.lastError?`erro: ${this.lastError}`:""].filter(Boolean).join(" | ")}tick(){try{this.tickInner()}catch(e){this.lastError=e instanceof Error?e.message:String(e),this.errorLogged||(this.errorLogged=!0,console.error("[Blame] erro no ciclo:",e))}}tickInner(){var s;if(!this.enabled)return;let e=editorManager==null?void 0:editorManager.editor,r=this.getRepo();if(!((e==null?void 0:e.dom)instanceof Element)||!r){this.detach();return}(e!==this.view||!((s=e.dom)!=null&&s.isConnected))&&this.attach(e);let n=editorManager.activeFile,i=wi((n==null?void 0:n.location)??null,(n==null?void 0:n.filename)??null,r.dir);if(!i){this.result&&(this.result=null,this.resultPath=null,this.scheduleRender()),this.lastPath=null;return}let o=e.state.doc;(i!==this.lastPath||o!==this.lastDoc||r.dir!==this.serviceDir)&&(this.lastPath=i,this.lastDoc=o,this.scheduleBlame(r,i)),++this.ticksSinceHeadCheck>=jE&&(this.ticksSinceHeadCheck=0,this.checkHead(r));let a=o.lineAt(e.state.selection.main.head).number;a!==this.lastCursorLine&&(this.lastCursorLine=a,this.scheduleRender())}async checkHead(e){if(!(this.headCheckInFlight||document.hidden)){this.headCheckInFlight=!0;try{let r=await this.getService(e).headOid();if(!this.enabled)return;let n=this.lastHeadOid!==null&&r!==this.lastHeadOid;this.lastHeadOid=r,n&&this.refresh()}catch{}finally{this.headCheckInFlight=!1}}}scheduleBlame(e,r){this.resultPath!==r&&(this.result=null,this.resultPath=r,this.scheduleRender()),this.debounce&&clearTimeout(this.debounce),this.debounce=setTimeout(()=>{this.runBlame(e,r)},zE)}getService(e){return(!this.service||this.serviceDir!==e.dir)&&(this.service=new aa(Qg({git:sn,fs:window.fs,dir:e.dir}),{ignoreWhitespace:this.ignoreWhitespace}),this.serviceDir=e.dir),this.service}async runBlame(e,r){let n=this.view;if(!n||!this.enabled)return;let i=++this.token;try{let o=n.state.doc.toString(),a=await this.getService(e).get(r,{workingText:o});if(i!==this.token)return;this.result=a,this.resultPath=r}catch(o){if(i!==this.token)return;o instanceof Ve||console.warn("[Blame]",o),this.lastError=o instanceof Error?o.message:String(o),this.result=null}this.scheduleRender()}attach(e){this.detach(),this.view=e;let r=e.dom;getComputedStyle(r).position==="static"&&(r.style.position="relative");let n=document.createElement("div");n.className="gl-blame-gutter",n.addEventListener("click",this.onGutterClick);let i=document.createElement("div");i.className="gl-blame-pill",r.append(n,i),e.scrollDOM.addEventListener("scroll",this.onScroll,{passive:!0}),this.gutterEl=n,this.pillEl=i,this.lastDoc=null,this.lastCursorLine=-1}detach(){var e,r,n,i,o;this.closeSheet(),this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0;try{(r=(e=this.view)==null?void 0:e.scrollDOM)==null||r.removeEventListener("scroll",this.onScroll)}catch{}(n=this.gutterEl)==null||n.removeEventListener("click",this.onGutterClick),(i=this.gutterEl)==null||i.remove(),(o=this.pillEl)==null||o.remove(),this.gutterEl=null,this.pillEl=null,this.view=null}scheduleRender(){this.rafId||(this.rafId=requestAnimationFrame(()=>this.render()))}render(){this.rafId=0;let e=this.view,r=this.gutterEl,n=this.pillEl;if(!e||!r||!n)return;let i=this.result,o=e.state.doc;r.replaceChildren(),n.style.display="none";let a=this.getAppearance(),s=a.gutter!=="off";if(!i||o.lines!==i.lines.length)return;let d=e.dom.getBoundingClientRect(),c=e.documentTop-d.top,l=e.dom.querySelector(".cm-gutters"),u=l==null?void 0:l.getBoundingClientRect(),f=u?u.left-d.left:0,h=u?u.width:0;r.style.left=(a.gutter==="inner"?f+h+2:f)+"px";let p=o.lineAt(e.viewport.from).number-1,m=o.lineAt(e.viewport.to).number-1,y=o.lineAt(e.state.selection.main.head).number-1,g=n0(i.blocks,y),v=document.createDocumentFragment(),_=s?Math.max(0,la(i.blocks,p)):i.blocks.length;for(;_<i.blocks.length;_++){let w=i.blocks[_];if(w.start>m)break;let E=e.lineBlockAt(o.line(w.start+1).from).top+c,k=e.lineBlockAt(o.line(w.end).from).bottom+c,I=w.oid?i.commits[w.oid]:null,O=document.createElement("div");O.className="gl-blame-bar",O.style.top=E+"px",O.style.height=Math.max(2,k-E)+"px",O.style.setProperty("--gl-c",I?t0(e0(I.timestamp)):r0),g&&w.oid&&g.oid===w.oid&&O.classList.add("is-active"),O.dataset.start=String(w.start),v.appendChild(O)}if(r.appendChild(v),!g||!a.inline)return;let T=g.oid?i.commits[g.oid]:null;n.textContent=T?`${T.authorName} \u2022 ${Dl(T.timestamp)} \u2022 ${T.summary}`:"N\xE3o commitado";let C=o.line(y+1),A=e.contentDOM,b=A?A.getBoundingClientRect().left+(parseFloat(getComputedStyle(A).paddingLeft)||0):d.left,x=o0({block:e.lineBlockAt(C.from),documentTop:e.documentTop,hostLeft:d.left,hostTop:d.top,hostWidth:d.width,coords:e.coordsAtPos(C.to,-1)??null,contentLeft:b,lineEmpty:C.length===0,lineHeight:e.defaultLineHeight||20});x&&(n.style.left=x.left+"px",n.style.top=x.top+"px",n.style.maxWidth=x.maxWidth+"px",n.style.height=x.height+"px",n.style.display="block")}openSheet(e){let r=this.view,n=this.result;if(!r||!n)return;let i=n.blocks.find(h=>h.start===e);if(!i)return;this.closeSheet();let o=i.oid?n.commits[i.oid]:null,a=document.createElement("div");a.className="gl-blame-sheet";let s=document.createElement("h4"),d=document.createElement("p"),c=document.createElement("p");if(o){s.textContent=o.summary||"(no message)",d.textContent=`${o.authorName} \u2022 ${o.shortOid} \u2022 ${Dl(o.timestamp)} (${new Date(o.timestamp*1e3).toLocaleString("pt-BR")})`;let h=o.message.split(`
`).slice(1).join(`
`).trim();c.textContent=h,c.hidden=!h}else s.textContent="Lines not yet committed",d.textContent=`Linhas ${i.start+1}\u2013${i.end}`,c.hidden=!0;let l=da(s,d);if(o&&l.prepend(ca(o.authorName,o.authorEmail)),a.append(l,c),n.truncated){let h=document.createElement("p");h.textContent="Limited history: the age may be greater than what is shown.",a.appendChild(h)}let u=document.createElement("div");u.className="gl-row";let f=(h,p)=>{let m=document.createElement("button");return m.type="button",m.textContent=h,m.addEventListener("click",p),m};u.append(f("\u2039 Previous",()=>{this.closeSheet(),this.jumpBlock(-1)}),f("Next \u203A",()=>{this.closeSheet(),this.jumpBlock(1)}),f("Close",()=>this.closeSheet())),a.appendChild(u),r.dom.appendChild(a),this.sheetEl=a}closeSheet(){var e;(e=this.sheetEl)==null||e.remove(),this.sheetEl=null}};var fa=t=>t.split(/\r\n|\n|\r/);function c0(t,e,r={}){let n=e.length,i=gi(t,e,r),o=[],a=0,s=0;for(;s<n;){if(i[s]>=0){i[s]>a&&o.push({kind:"removed",start:s,end:s,oldStart:a,oldEnd:i[s]}),a=i[s]+1,s++;continue}let d=s;for(;d<n&&i[d]<0;)d++;let c=d<n?i[d]:t.length,l=c>a;o.push({kind:l?"modified":"added",start:s,end:d,oldStart:a,oldEnd:l?c:a}),l&&(a=c),s=d}return a<t.length&&o.push({kind:"removed",start:n,end:n,oldStart:a,oldEnd:t.length}),o}function d0(t,e){for(let r of t)if(r.kind==="removed"?e===r.start:e>=r.start&&e<r.end)return r;return null}function u0(t,e){let r=d0(t,e),n=r?Math.max(r.start,r.end-1):e;return t.find(i=>i.start>n)??null}function f0(t,e){let r=d0(t,e);if(r&&e>r.start)return r;let n=r?r.start:e;for(let i=t.length-1;i>=0;i--)if(t[i].start<n)return t[i];return null}function h0(t,e,r){let n=t.length,i=s=>{let d=0;for(let c=0;c<s;c++)d+=t[c].length+1;return d},o=i(n)-1,a=e.slice(r.oldStart,r.oldEnd).join(`
`);return r.kind==="removed"?r.start<n?{from:i(r.start),to:i(r.start),insert:a+`
`}:{from:o,to:o,insert:`
`+a}:r.kind==="modified"?{from:i(r.start),to:i(r.end-1)+t[r.end-1].length,insert:a}:r.end<n?{from:i(r.start),to:i(r.end),insert:""}:r.start>0?{from:i(r.start)-1,to:o,insert:""}:{from:0,to:o,insert:""}}function p0(t){let e=Math.min(t.length,8e3);for(let r=0;r<e;r++)if(t[r]===0)return!0;return!1}function WE(t){let e=t;return(e==null?void 0:e.code)==="NotFoundError"||(e==null?void 0:e.name)==="NotFoundError"}async function m0(t){let{git:e,fs:r,dir:n,filepath:i}=t,o=async a=>{let s=a?[e.TREE({ref:"HEAD"}),e.STAGE()]:[e.STAGE()],d=async l=>l&&await l.type()==="blob"?await l.oid():null;return(await e.walk({fs:r,dir:n,trees:s,map:async(l,u)=>{if(l!=="."){if(l===i){let f=a?u[0]:null,h=a?u[1]:u[0];return{head:await d(f),index:await d(h)}}return i.startsWith(l+"/")?void 0:null}}}))[0]??{head:null,index:null}};try{return await o(!0)}catch(a){if(WE(a))return o(!1);throw a}}async function Hl(t){let{git:e,fs:r,dir:n}=t,i="-";try{i=await e.resolveRef({fs:r,dir:n,ref:"HEAD"})}catch{}let o="noindex";try{let a=await r.promises.stat(`${n}/.git/index`);o=`${a.size}:${a.mtimeMs}`}catch{}return`${i}|${o}`}function g0(t,e=64){let{git:r,fs:n,dir:i}=t,o=new Map;return a=>{let s=o.get(a);if(!s){for(;o.size>=e;){let d=o.keys().next().value;if(d===void 0)break;o.delete(d)}s=r.readBlob({fs:n,dir:i,oid:a}).then(d=>d.blob).catch(d=>{throw o.delete(a),d}),o.set(a,s)}return s}}var qE=250,ZE=250,VE=12,KE=2e4,XE=40,YE=new TextDecoder("utf-8"),yi=(t,e=1800)=>{var r;(r=window.toast)==null||r.call(window,t,e)},ha=class{constructor(e){this.enabled=!1;this.timer=null;this.debounce=null;this.rafId=0;this.token=0;this.view=null;this.gutterEl=null;this.sheetEl=null;this.ctx=null;this.readBlob=null;this.baseCache=null;this.baseChoice=new Map;this.marks=null;this.lastDoc=null;this.lastPath=null;this.pendingJump=null;this.ticksSinceFp=0;this.fpInFlight=!1;this.lastError="";this.errorLogged=!1;this.onScroll=()=>this.scheduleRender();this.onGutterClick=e=>{var i,o;let r=(o=(i=e.target).closest)==null?void 0:o.call(i,".gl-chg-bar");if(!r||!this.marks)return;let n=this.marks.hunks[Number(r.dataset.i)];n&&this.openSheet(n)};this.getRepo=e.getRepo,this.getInnerShift=e.getInnerShift??(()=>0)}get isEnabled(){return this.enabled}start(){this.enabled||(this.enabled=!0,this.timer=setInterval(()=>this.tick(),qE),this.tick())}stop(){this.enabled=!1,this.timer&&clearInterval(this.timer),this.debounce&&clearTimeout(this.debounce),this.timer=null,this.debounce=null,this.token++,this.marks=null,this.baseCache=null,this.lastPath=null,this.lastDoc=null,this.pendingJump=null,this.detach()}toggle(){return this.enabled?this.stop():this.start(),this.enabled}redraw(){this.scheduleRender()}setBase(e,r){this.baseChoice.set(e,r),this.recomputeNow()}toggleBase(){let e=this.lastPath;if(!e)return;let r=(this.baseChoice.get(e)??"index")==="index"?"head":"index";this.baseChoice.set(e,r),yi(r==="index"?"Comparing against the index (what still needs to be staged)":"Comparando com o HEAD (tudo n\xE3o commitado)",2200),this.recomputeNow()}jump(e){let r=this.view,n=this.marks;if(!r||!n||n.docLines!==r.state.doc.lines)return;if(n.hunks.length===0){yi("No changes to this file",1500);return}let i=r.state.doc.lineAt(r.state.selection.main.head).number-1,o=e===1?u0(n.hunks,i):f0(n.hunks,i);if(!o){yi(e===1?"Last change":"First change",1200);return}this.goTo(o),this.sheetEl&&this.openSheet(o)}diagnose(){let e=this.marks;return[`marcas: ${this.enabled?"on":"off"}`,`arquivo: ${this.lastPath??"outside the repository / none"}`,e?`base: ${e.base} | trechos: ${e.hunks.length}`:"no results",this.lastError?`erro: ${this.lastError}`:""].filter(Boolean).join(" | ")}tick(){try{this.tickInner()}catch(e){this.lastError=e instanceof Error?e.message:String(e),this.errorLogged||(this.errorLogged=!0,console.error("[ChangeMarks] error in the cycle:",e))}}tickInner(){var s,d;if(!this.enabled)return;let e=editorManager==null?void 0:editorManager.editor,r=this.getRepo();if(!((e==null?void 0:e.dom)instanceof Element)||!r){this.detach();return}(e!==this.view||!e.dom.isConnected)&&this.attach(e);let n=editorManager.activeFile,i=wi((n==null?void 0:n.location)??null,(n==null?void 0:n.filename)??null,r.dir);if(!i){this.marks&&(this.marks=null,this.scheduleRender()),this.lastPath=null;return}let o=fg(i);o&&(this.baseChoice.set(i,o),this.pendingJump=i,this.lastDoc=null);let a=e.state.doc;(i!==this.lastPath||a!==this.lastDoc||r.dir!==((s=this.ctx)==null?void 0:s.dir))&&(i!==this.lastPath&&((d=this.marks)==null?void 0:d.path)!==i&&(this.marks=null,this.closeSheet(),this.scheduleRender()),this.lastPath=i,this.lastDoc=a,this.scheduleCompute(r,i)),++this.ticksSinceFp>=VE&&(this.ticksSinceFp=0,this.checkFingerprint(r,i))}scheduleCompute(e,r){this.debounce&&clearTimeout(this.debounce),this.debounce=setTimeout(()=>{this.runCompute(e,r)},ZE)}recomputeNow(){let e=this.getRepo(),r=this.lastPath;!e||!r||(this.debounce&&clearTimeout(this.debounce),this.runCompute(e,r))}getCtx(e){return(!this.ctx||this.ctx.dir!==e.dir)&&(this.ctx={git:sn,fs:window.fs,dir:e.dir},this.readBlob=g0(this.ctx),this.baseCache=null),this.ctx}async checkFingerprint(e,r){if(this.fpInFlight||document.hidden)return;let n=this.baseCache;if(!(!n||n.path!==r)){this.fpInFlight=!0;try{let i=await Hl(this.getCtx(e));if(!this.enabled||this.baseCache!==n)return;i!==n.fp&&(this.baseCache=null,this.runCompute(e,r))}catch{}finally{this.fpInFlight=!1}}}async runCompute(e,r){let n=this.view;if(!n||!this.enabled)return;let i=++this.token;try{let o=this.getCtx(e),a=this.baseCache;if(!a||a.path!==r||a.dir!==e.dir){let[u,f]=await Promise.all([m0({...o,filepath:r}),Hl(o)]);if(i!==this.token)return;a={dir:e.dir,path:r,oids:u,fp:f},this.baseCache=a}let s=this.baseChoice.get(r)??"index",d=s==="index"?a.oids.index:a.oids.head,c=null;if(d&&this.readBlob){let u=await this.readBlob(d);if(i!==this.token)return;p0(u)||(c=fa(YE.decode(u)))}let l=n.state.doc;if(!c||l.lines>KE)this.marks={path:r,base:s,hunks:[],baseLines:[],docLines:l.lines};else{let u=fa(l.toString());this.marks={path:r,base:s,hunks:c0(c,u),baseLines:c,docLines:u.length}}if(this.pendingJump===r){this.pendingJump=null;let u=this.marks.hunks[0];u&&this.goTo(u)}}catch(o){if(i!==this.token)return;this.lastError=o instanceof Error?o.message:String(o),console.warn("[ChangeMarks]",o),this.marks=null}this.scheduleRender()}goTo(e){let r=this.view;if(!r)return;let n=r.state.doc,i=Math.min(Math.max(e.start,0),n.lines-1)+1,o=n.line(i).from,a={selection:{anchor:o}};try{a.effects=r.constructor.scrollIntoView(o,{y:"center"})}catch{a.scrollIntoView=!0}r.dispatch(a)}attach(e){this.detach(),this.view=e;let r=e.dom;getComputedStyle(r).position==="static"&&(r.style.position="relative");let n=document.createElement("div");n.className="gl-chg-gutter",n.addEventListener("click",this.onGutterClick),r.appendChild(n),e.scrollDOM.addEventListener("scroll",this.onScroll,{passive:!0}),this.gutterEl=n,this.lastDoc=null}detach(){var e,r,n,i;this.closeSheet(),this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0;try{(r=(e=this.view)==null?void 0:e.scrollDOM)==null||r.removeEventListener("scroll",this.onScroll)}catch{}(n=this.gutterEl)==null||n.removeEventListener("click",this.onGutterClick),(i=this.gutterEl)==null||i.remove(),this.gutterEl=null,this.view=null}scheduleRender(){this.rafId||(this.rafId=requestAnimationFrame(()=>this.render()))}render(){this.rafId=0;let e=this.view,r=this.gutterEl;if(!e||!r)return;r.replaceChildren();let n=this.marks,i=e.state.doc;if(!n||n.path!==this.lastPath||i.lines!==n.docLines||n.hunks.length===0)return;let o=e.dom.getBoundingClientRect(),a=e.documentTop-o.top,s=e.dom.querySelector(".cm-gutters"),d=s==null?void 0:s.getBoundingClientRect(),c=d?d.left-o.left:0,l=d?d.width:0;r.style.left=c+l+2+this.getInnerShift()+"px";let u=i.lines,f=i.lineAt(e.viewport.from).number-1,h=i.lineAt(e.viewport.to).number-1,p=document.createDocumentFragment();n.hunks.forEach((m,y)=>{let g=m.kind==="removed";if(g?m.start<f-1||m.start>h+1:m.end-1<f||m.start>h)return;let v,_;if(g)v=(m.start<u?e.lineBlockAt(i.line(m.start+1).from).top:e.lineBlockAt(i.line(u).from).bottom)+a-7,_=14;else{let C=e.lineBlockAt(i.line(m.start+1).from).top,A=e.lineBlockAt(i.line(m.end).from).bottom;v=C+a,_=Math.max(2,A-C)}let T=document.createElement("div");T.className=`gl-chg-bar is-${m.kind}`,T.style.top=v+"px",T.style.height=_+"px",T.dataset.i=String(y),p.appendChild(T)}),r.appendChild(p)}describe(e){let r=e.start+1,n=e.end,i=r===n?`Linha ${r}`:`Linhas ${r}\u2013${n}`;if(e.kind==="added")return`${i} adicionada${r===n?"":"s"}`;if(e.kind==="modified")return`${i} modificada${r===n?"":"s"}`;let o=e.oldEnd-e.oldStart,a=this.marks&&e.start>=this.marks.docLines?"no fim do arquivo":`antes da linha ${r}`;return`${o} linha${o===1?"":"s"} removida${o===1?"":"s"} ${a}`}openSheet(e){let r=this.view,n=this.marks;if(!r||!n)return;this.closeSheet();let i=document.createElement("div");i.className="gl-blame-sheet gl-chg-sheet";let o=document.createElement("h4");o.textContent=this.describe(e);let a=document.createElement("p");a.textContent=`Comparando com ${n.base==="index"?"o index (falta dar stage)":"o HEAD (n\xE3o commitado)"}`;let s=da(o,a);if(i.append(s),this.showAuthor(s),e.oldEnd>e.oldStart){let u=n.baseLines.slice(e.oldStart,e.oldEnd),f=u.slice(0,XE);u.length>f.length&&f.push(`\u2026 +${u.length-f.length} linhas`);let h=document.createElement("pre");h.className="gl-chg-old",h.textContent=f.join(`
`),i.appendChild(h)}let d=(u,f,h="")=>{let p=document.createElement("button");return p.type="button",p.textContent=u,h&&(p.className=h),p.addEventListener("click",f),p},c=document.createElement("div");c.className="gl-row",c.append(d("\u2039 Anterior",()=>this.jump(-1)),d("Pr\xF3ximo \u203A",()=>this.jump(1)));let l=document.createElement("div");l.className="gl-row",l.append(d("Descartar trecho",()=>this.discard(e),"gl-chg-danger"),d(n.base==="index"?"Base: HEAD":"Base: index",()=>{this.closeSheet(),this.toggleBase()}),d("Fechar",()=>this.closeSheet())),i.append(c,l),r.dom.appendChild(i),this.sheetEl=i}closeSheet(){var e;(e=this.sheetEl)==null||e.remove(),this.sheetEl=null}async showAuthor(e){let r=this.getRepo();if(r)try{let n=await new It(r.dir).getAuthor();n&&e.isConnected&&e.prepend(ca(n.name,n.email))}catch{}}discard(e){let r=this.view,n=this.marks;if(!r||!n)return;let i=r.state.doc;if(i.lines!==n.docLines){yi("Aguarde a atualiza\xE7\xE3o das marcas",1500);return}let o=fa(i.toString()),a=h0(o,n.baseLines,e);this.closeSheet(),r.dispatch({changes:{from:a.from,to:a.to,insert:a.insert}}),yi("Trecho descartado (desfazer volta atr\xE1s)",2200)}};var JE=100,QE=20,pa=200;function ma(t){return JSON.stringify(t,null,2)}function e2(t,e,r){let n=Number(t);return!Number.isFinite(n)||n<1?e:Math.min(Math.floor(n),r)}function w0(t){var a,s;let e=null;try{e=((s=(a=window.acode)==null?void 0:a.require)==null?void 0:s.call(a,"mcp"))??null}catch{e=null}if(!e||typeof e.registerTool!="function")return()=>{};let r=e,n=d=>async c=>{let l=t();if(!l)return ma({error:"Nenhum reposit\xF3rio Git ativo"});try{let u=new It(l);return await u.isRepo()?ma(await d(u,c)):ma({error:"A pasta ativa n\xE3o \xE9 um reposit\xF3rio Git"})}catch(u){return ma({error:u instanceof Error?u.message:String(u)})}},i=[{name:"gitlens_status",description:"Git Lens: current branch and pending changes (staged/unstaged files) of the active repository. Read-only.",inputSchema:{type:"object",properties:{}},handler:n(async d=>{let[c,l]=await Promise.all([d.currentBranch(),d.status()]),u=l.filter(f=>!f.isIgnored).map(f=>({path:f.filepath,staged:f.staged,unstaged:f.unstaged,key:f.key}));return{dir:d.dir,branch:c,detached:c===null,changedCount:u.length,truncated:u.length>pa,files:u.slice(0,pa)}})},{name:"gitlens_list_branches",description:"Git Lens: lists local branches and the current one. Read-only.",inputSchema:{type:"object",properties:{}},handler:n(async d=>{let[c,l]=await Promise.all([d.currentBranch(),d.listBranches()]);return{current:c,branches:l}})},{name:"gitlens_log",description:"Git Lens: recent commits (newest first). Optional filters: limit (default 20, max 100), branch, filepath. Read-only.",inputSchema:{type:"object",properties:{limit:{type:"number",description:"Max commits (1-100)"},branch:{type:"string",description:"Branch or tag to start from"},filepath:{type:"string",description:"Only commits that touched this path (relative to repo root)"}}},handler:n(async(d,c)=>(await d.log({depth:e2(c.limit,QE,JE),ref:typeof c.branch=="string"&&c.branch?c.branch:void 0,filepath:typeof c.filepath=="string"&&c.filepath?c.filepath:void 0})).map(u=>{var f;return{oid:u.oid,short:u.oid.slice(0,7),message:u.message.split(`
`)[0],author:u.author.name,date:new Date(u.author.timestamp*1e3).toISOString(),merge:(((f=u.parent)==null?void 0:f.length)??0)>1}}))},{name:"gitlens_changed_files",description:"Git Lens: files added/modified/deleted by a commit (compared to its first parent). Requires the commit oid. Read-only.",inputSchema:{type:"object",properties:{oid:{type:"string",description:"Full commit oid"}},required:["oid"]},handler:n(async(d,c)=>{let l=typeof c.oid=="string"?c.oid:"";if(!l)throw new Error("Par\xE2metro 'oid' \xE9 obrigat\xF3rio");let u=await d.changedFiles(l);return{oid:l,count:u.length,truncated:u.length>pa,files:u.slice(0,pa)}})}],o=[];for(let d of i)try{let c=r.registerTool(d);typeof c=="function"?o.push(c):typeof r.unregisterTool=="function"&&o.push(()=>{var l;return(l=r.unregisterTool)==null?void 0:l.call(r,d.name)})}catch(c){console.warn(`[GitLens] falha ao registrar a tool ${d.name}:`,c)}return()=>{for(let d of o)try{d()}catch{}}}var t2=`@charset "UTF-8";
/* GitLens Style Roni \u2014 Entry Point
 * ------------------------------------------------------------
 * Ordem: abstracts \u2192 base \u2192 layout \u2192 components \u2192 utilities.
 * Mixins n\xE3o emitem CSS; cada partial faz
 *   @use "../abstracts/mixins" as *;
 * quando precisa deles.
 * -------------------------------- */
/* Abstract */
/* ============================================================
   IDENTIDADE VISUAL - GitLens Style Roni
   Inspirado no GitLens + GitHub Dark
   ============================================================ */
:root {
  /* --- Sem\xE2nticas de A\xE7\xE3o (Brand) --- */
  --color-primary: #1f6feb; /* Azul principal GitHub/GitLens */
  --color-primary-hover: #58a6ff;
  --color-secondary: #3fb950; /* Verde sucesso */
  --color-secondary-hover: #2ea043;
  /* --- Sem\xE2nticas de Status --- */
  --color-success: #3fb950;
  --color-success-bg: rgba(63, 185, 80, 0.15);
  --color-success-hover: #2ea043;
  --color-error: #f85149;
  --color-error-hover: #da3633;
  --color-error-bg: rgba(248, 81, 73, 0.15);
  --color-warning: #d29922;
  --color-warning-hover: #bb8009;
  --color-warning-bg: rgba(210, 153, 34, 0.15);
  --color-info: #58a6ff;
  --color-info-hover: #388bfd;
  --color-info-bg: rgba(88, 166, 255, 0.15);
  /* --- Paleta Base (Tema - GitHub Dark) --- */
  /* Fundos */
  --bg-primary: #14161a; /* Fundo principal */
  --bg-secondary: #191f2a; /* Mais profundo / se\xE7\xF5es */
  --bg-elevated: #282e37; /* Cards, sidebar, dropdowns */
  --bg-overlay: #1c2128; /* Modais, overlays */
  --bg-code: #0d1117; /* Blocos de c\xF3digo */
  --bg-hover: rgba(177, 186, 196, 0.08);
  --bg-active: rgba(177, 186, 196, 0.12);
  --bg-selected: rgba(56, 139, 253, 0.15); /* Sele\xE7\xE3o azul */
  /* Bordas */
  --border-primary: #30363d;
  --border-secondary: #21262d;
  --border-muted: rgba(240, 246, 252, 0.1);
  /* Textos */
  --text-muted: #6e7681;
  --text-link: #58a6ff;
  --text-link-hover: #79c0ff;
  --text-primary: #c9d1d9;
  --text-secondary: #bec8d3;
  --text-muted: #8b949e;
  --border-color: #30363d;
  --border-strong: #484f58;
  --border-strong-open: #6e7681;
  /* --- Accent (azul GitLens) --- */
  --accent-color: #58a6ff;
  --accent-hover: #7ccff2;
  --accent-bg: rgba(56, 139, 253, 0.15);
  /* --- Status (aliases) --- */
  --danger-color: var(--color-error);
  --danger-bg: var(--color-error-bg);
  --success-color: var(--color-success);
  --success-bg: var(--color-success-bg);
  --warning-color: var(--color-warning);
  --warning-bg: var(--color-warning-bg);
  --info-color: var(--accent-color);
  --info-bg: var(--accent-bg);
  /* --- Paleta Git (id\xEAntica ao GitHub/GitLens) --- */
  --git-added: #3fb950;
  --git-modified: #d29922;
  --git-deleted: #f85149;
  --git-renamed: #a371f7;
  --git-untracked: #8b949e;
  --git-conflict: #db61a2;
  --git-ignored: #6e7681;
  /* Fundos dos badges (rgba direto: color-mix() n\xE3o existe em WebView antigo) */
  --git-added-bg: rgba(63, 185, 80, 0.15);
  --git-modified-bg: rgba(210, 153, 34, 0.15);
  --git-deleted-bg: rgba(248, 81, 73, 0.15);
  --git-renamed-bg: rgba(163, 113, 247, 0.15);
  --git-untracked-bg: rgba(139, 148, 158, 0.15);
  --git-conflict-bg: rgba(219, 97, 162, 0.15);
  --git-ignored-bg: rgba(110, 118, 129, 0.15);
  /* --- Componentes (antes eram cores soltas nos arquivos) --- */
  --toolbar-btn-bg: #084b82;
  --path-dir-color: #fef365;
  /* --- Layout --- */
  --tile-radius: 6px;
  --tile-padding: 4px;
  --tile-gap: 8px;
  --sidebar-width: 340px;
  --sidebar-width-mobile: 85vw;
  --touch-target: 36px; /* alvo m\xEDnimo em tela de toque */
  --input-form-radius: 2px;
  /* --- Tipografia --- */
  --font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica,
    Arial, sans-serif;
  --font-mono:
    ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono",
    monospace;
  --font-size-base: 14px;
  --font-size-md: 13px;
  --font-size-sm: 12px;
  --font-size-xs: 11px;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  /* --- Sombras --- */
  --shadow-sm: 0 1px 0 rgba(1, 4, 9, 0.04);
  --shadow-md: 0 3px 6px rgba(1, 4, 9, 0.12);
  --shadow-lg: 0 8px 24px rgba(1, 4, 9, 0.2);
  /* --- Anima\xE7\xF5es --- */
  --transition-fast: 100ms ease;
  --transition-normal: 200ms ease;
  --transition-slow: 300ms ease;
}

/* Base */
/* ============================================================
   RESET \u2014 escopado no plugin (antes \`*\` global afetava o Acode todo)
   ============================================================ */
.container-sidebar-lens,
.container-sidebar-lens *,
.container-sidebar-lens *::before,
.container-sidebar-lens *::after,
.gl-toast-stack,
.gl-toast-stack *,
.gl-toast-stack *::before,
.gl-toast-stack *::after {
  box-sizing: border-box;
}

@media (prefers-reduced-motion: reduce) {
  .container-sidebar-lens,
  .container-sidebar-lens *,
  .container-sidebar-lens *::before,
  .container-sidebar-lens *::after,
  .gl-toast-stack,
  .gl-toast-stack *,
  .gl-toast-stack *::before,
  .gl-toast-stack *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
/* O atributo \`hidden\` perde pra qualquer \`display:\` de classe
   (ex.: .gl-btn \xE9 inline-flex, .gl-branch-create__form \xE9 flex) \u2014
   o UA stylesheet tem especificidade m\xEDnima. Garante que \`el.hidden = true\`
   sempre esconda, em todo o plugin. */
.container-sidebar-lens [hidden],
.gl-toast-stack [hidden] {
  display: none !important;
}

/* Layout */
/* CONTAINER PRINCIPAL DO PLUGIN */
.container-sidebar-lens {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  height: 100%;
  padding: 0;
  box-sizing: border-box;
  overflow-x: hidden;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-family);
  font-size: var(--font-size-base);
}

.container-sidebar-lens__body {
  flex: 1;
  min-height: 0;
  min-width: 0;
  width: 100%;
  max-width: 100%;
  overflow-y: auto;
  box-sizing: border-box;
  padding: 5px;
  background: var(--bg-primary);
  touch-action: pan-y;
  overscroll-behavior: contain;
}
.container-sidebar-lens__body::-webkit-scrollbar {
  width: 2px;
}
.container-sidebar-lens__body::-webkit-scrollbar-track {
  background: transparent;
}
.container-sidebar-lens__body::-webkit-scrollbar-thumb {
  background: var(--border-color);
  border-radius: 2px;
  /* antes: transparent \u2192 a barra sumia ao tocar */
}
.container-sidebar-lens__body::-webkit-scrollbar-thumb:hover {
  background: var(--border-strong);
}

/* ============================================================
   SIDEBAR (Acode) + Toggler
   ============================================================ */
#sidebar {
  box-sizing: border-box;
  min-width: 85vw;
  width: 100vw;
  height: 100%;
  overflow-x: hidden;
}

#sidebar .container {
  padding-top: 10px;
}

.floating {
  border-radius: 25% !important;
  border: 3px solid !important;
}

.show-terminal-btn {
  border-radius: 25% !important;
  cursor: pointer !important;
  padding: 5px !important;
}

/* ============================================================
   TOAST STACK \u2014 posicionamento do container (ver _toast.scss
   pro estilo de cada toast individual)

   Esse arquivo \xE9 referenciado por coment\xE1rio em _toast.scss mas
   n\xE3o existia \u2014 \xE9 a causa mais prov\xE1vel do toast "n\xE3o renderizar":
   sem isso, o <div class="gl-toast-stack"> que notify.ts cria e
   anexa em document.body n\xE3o tem position/z-index nenhum, ent\xE3o
   fica sentado no fluxo normal do documento (provavelmente fora da
   \xE1rea vis\xEDvel do app, j\xE1 que o layout do Acode n\xE3o usa document
   flow pro shell principal) \u2014 ele est\xE1 no DOM, s\xF3 invis\xEDvel.
   ============================================================ */
.gl-toast-stack {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 999999;
  display: flex;
  flex-direction: column-reverse;
  gap: 8px;
  padding: 12px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  pointer-events: none;
  max-width: 480px;
  margin: 0 auto;
}

/* Components */
/* ============================================================
   TILE \u2014 se\xE7\xE3o colaps\xE1vel
   ============================================================ */
.gl-tile {
  border: 1px solid var(--border-color);
  margin-bottom: 2px;
  background: var(--bg-secondary);
  overflow-x: hidden;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.gl-tile:hover {
  border-color: var(--border-strong);
}
.gl-tile.gl-tile--open {
  border-color: var(--border-strong-open);
  box-shadow: var(--shadow-sm);
}

.gl-tile__header {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  text-align: left;
  cursor: pointer;
  user-select: none;
  transition: background var(--transition-fast);
}
.gl-tile__header:hover {
  background: var(--bg-hover);
}
.gl-tile__header:active {
  background: var(--bg-active);
}
.gl-tile__header:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: -2px;
}

.gl-tile--open .gl-tile__header {
  border-bottom-color: var(--border-color);
}

.gl-tile__chevron {
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
  flex-shrink: 0;
}
.gl-tile__chevron svg {
  width: 100%;
  height: 100%;
}

.gl-tile--open .gl-tile__chevron {
  color: var(--accent-color);
}

.gl-tile__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}
.gl-tile__icon svg {
  width: 100%;
  height: 100%;
  display: block;
}

.gl-tile__title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  letter-spacing: -0.01em;
}

.gl-tile__body {
  padding: 4px 8px 8px;
  background: var(--bg-primary);
  font-size: var(--font-size-base);
  line-height: 1.5;
  min-width: 0;
  overflow: hidden;
}

.gl-tile__badge--red {
  background: var(--danger-color, #e5484d);
  color: #fff;
}

/* =============================================
   MENSAGENS & ESTADOS
   =========================================== */
.gl-message {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 8px;
  padding: 12px 14px;
  border-radius: var(--tile-radius);
  border: 1px solid transparent;
  border-left: 3px solid var(--text-muted);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: var(--font-size-base);
  line-height: 1.5;
  text-align: left;
}

.gl-message__icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  color: inherit;
}
.gl-message__icon svg {
  width: 100%;
  height: 100%;
  display: block;
}

.gl-message__text {
  flex: 1;
  min-width: 0;
}

.gl-message--info {
  border-left-color: var(--info-color);
  background: var(--info-bg);
  color: var(--text-primary);
}

.gl-message--success {
  border-left-color: var(--success-color);
  background: var(--success-bg);
}

.gl-message--warning {
  border-left-color: var(--warning-color);
  background: var(--warning-bg);
  color: var(--text-primary);
}

.gl-message--error {
  border-left-color: var(--danger-color);
  background: var(--danger-bg);
  color: var(--text-primary);
}

/* ============================================================
   TOAST \u2014 feedback flutuante pr\xF3prio
   (posicionamento do container: ver _toast-stack.scss)
   ============================================================ */
.gl-toast {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 8px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-left: 3px solid var(--text-muted);
  box-shadow: var(--shadow-lg);
  color: var(--text-primary);
  font-size: var(--font-size-base);
  font-family: var(--font-family);
  line-height: 1.4;
  pointer-events: auto;
  opacity: 0;
  transform: translateY(10px) scale(0.98);
  animation: gl-toast-in 180ms ease-out forwards;
}

.gl-toast--leaving {
  animation: gl-toast-out 160ms ease-in forwards;
}

.gl-toast__icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 1px;
}
.gl-toast__icon svg {
  width: 100%;
  height: 100%;
  display: block;
}

.gl-toast__text {
  flex: 1;
  min-width: 0;
  word-break: break-word;
}

.gl-toast--success {
  border-left-color: var(--success-color);
}
.gl-toast--success .gl-toast__icon {
  color: var(--success-color);
}

.gl-toast--info {
  border-left-color: var(--info-color);
}
.gl-toast--info .gl-toast__icon {
  color: var(--info-color);
}

.gl-toast--warning {
  border-left-color: var(--warning-color);
}
.gl-toast--warning .gl-toast__icon {
  color: var(--warning-color);
}

.gl-toast--error {
  border-left-color: var(--danger-color);
}
.gl-toast--error .gl-toast__icon {
  color: var(--danger-color);
}

@keyframes gl-toast-in {
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
@keyframes gl-toast-out {
  to {
    opacity: 0;
    transform: translateY(6px) scale(0.98);
  }
}
/* ============================================================
   MIXINS
   ============================================================ */
/* Hover s\xF3 em dispositivos com hover real. No touch o :hover
   "gruda" depois do toque; isso evita. */
/* Anel de foco dos inputs. A 1\xAA declara\xE7\xE3o de box-shadow \xE9 fallback
   pra WebView sem color-mix() (Chrome < 111). */
/* Foco por teclado (bot\xF5es, itens clic\xE1veis) */
/* Base de input/textarea do plugin */
/* Bot\xE3o de submit de formul\xE1rio (author/commit): ocupa a largura
   toda, com "lift" no hover s\xF3 onde hover existe. */
/* ============================================================
   BOT\xD5ES
   Por padr\xE3o ocupa 100% da largura da coluna (block). Use
   .gl-btn--auto pra largura do conte\xFAdo.
   FIX: removida a \`margin: 0 8px\` \u2014 somada ao width:100% fazia o
   bot\xE3o vazar pela direita e obrigava overrides em cada form.
   ============================================================ */
.gl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  gap: 6px;
  margin: 0;
  padding: 8px 12px;
  min-height: var(--touch-target);
  border: 1px solid transparent;
  border-radius: var(--tile-radius);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  line-height: 1.2;
  cursor: pointer;
  transition: background-color var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast), box-shadow var(--transition-fast), transform var(--transition-fast), opacity var(--transition-fast);
}
@media (hover: hover) {
  .gl-btn:not(:disabled):hover {
    box-shadow: var(--shadow-sm);
  }
}
.gl-btn:active:not(:disabled) {
  transform: translateY(1px);
}
.gl-btn:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}
.gl-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: none;
}

.gl-btn--auto {
  width: auto;
}

/* ---------- Variantes de cor ---------- */
/* Prim\xE1rio */
.gl-btn--primary {
  background: var(--color-primary);
  color: #ffffff;
  border-color: var(--color-primary);
}
@media (hover: hover) {
  .gl-btn--primary:not(:disabled):hover {
    background: var(--color-primary-hover);
    border-color: var(--color-primary-hover);
  }
}

/* Secund\xE1rio */
.gl-btn--secondary {
  background: var(--color-primary);
  color: var(--text-primary);
  border-color: var(--border-color);
}
@media (hover: hover) {
  .gl-btn--secondary:not(:disabled):hover {
    background: var(--bg-hover);
    border-color: var(--border-strong);
  }
}

/* Perigo */
.gl-btn--danger {
  background: var(--danger-color);
  color: #ffffff;
  border-color: var(--danger-color);
}
@media (hover: hover) {
  .gl-btn--danger:not(:disabled):hover {
    background: var(--color-error-hover);
    border-color: var(--color-error-hover);
  }
}

/* Outline (s\xF3 borda) */
.gl-btn--outline {
  background: transparent;
  color: var(--text-primary);
  border-color: var(--border-color);
}
@media (hover: hover) {
  .gl-btn--outline:not(:disabled):hover {
    background: var(--bg-hover);
    border-color: var(--border-strong);
  }
}

/* Ghost (sem fundo e sem borda) */
.gl-btn--ghost {
  background: transparent;
  color: var(--text-secondary);
  border-color: transparent;
}
@media (hover: hover) {
  .gl-btn--ghost:not(:disabled):hover {
    background: var(--bg-hover);
    color: var(--text-primary);
  }
}

/* ---------- Tamanhos ---------- */
.gl-btn--sm {
  padding: 4px 10px;
  min-height: 28px;
  font-size: var(--font-size-sm);
  gap: 4px;
}

.gl-btn--lg {
  padding: 10px 16px;
  font-size: 15px;
  gap: 8px;
}

/* ---------- Estado de Loading ---------- */
.gl-btn--loading {
  position: relative;
  color: transparent !important; /* esconde o texto */
  pointer-events: none;
}
.gl-btn--loading::after {
  content: "";
  position: absolute;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: gl-btn-spin 0.6s linear infinite;
}

/* Ajuste de cor do spinner conforme a variante */
.gl-btn--primary.gl-btn--loading::after,
.gl-btn--danger.gl-btn--loading::after {
  border-color: rgba(255, 255, 255, 0.3);
  border-right-color: #ffffff;
}

.gl-btn--secondary.gl-btn--loading::after,
.gl-btn--outline.gl-btn--loading::after,
.gl-btn--ghost.gl-btn--loading::after {
  border-color: rgba(255, 255, 255, 0.15);
  border-right-color: var(--text-primary);
}

@keyframes gl-btn-spin {
  to {
    transform: rotate(360deg);
  }
}
.gl-branch-tile {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 8px 0 4px; /* respiro entre o header "Branch" e o conte\xFAdo */
}

.gl-branch-create {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.gl-branch-create__form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.gl-branch-create__form[hidden] {
  display: none;
}

.gl-branch-create__toggle[hidden] {
  display: none;
}

.gl-branch-create__input {
  display: block;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.gl-branch-create__input:focus {
  outline: none;
  border-color: var(--accent-color);
  box-shadow: 0 0 0 3px rgba(88, 166, 255, 0.25);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-color) 25%, transparent);
}
.gl-branch-create__input::placeholder {
  color: var(--text-muted);
  opacity: 1;
}
.gl-branch-create__input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.gl-branch-create__input {
  margin: 0;
  min-height: 38px; /* mesma altura visual dos bot\xF5es abaixo */
  padding: 8px 12px;
  background: var(--bg-primary);
  border-radius: var(--input-form-radius);
}

.gl-branch-create__actions {
  display: flex;
  gap: 8px;
  width: 100%;
  margin: 0;
}

.gl-branch-create__form .gl-btn {
  width: auto;
  flex: 1 1 0;
  min-width: 0;
}

.gl-branch-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.gl-branch-list--busy {
  opacity: 0.6;
  pointer-events: none;
}

.gl-branch-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  min-height: var(--touch-target);
  border-radius: var(--tile-radius);
  cursor: pointer;
  font-size: var(--font-size-base);
  color: var(--text-primary);
  transition: background-color var(--transition-fast);
}
@media (hover: hover) {
  .gl-branch-item:not(.gl-branch-item--current):hover {
    background: var(--bg-hover);
  }
}
.gl-branch-item:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: -2px;
}

.gl-branch-item--current {
  background: var(--accent-bg);
  cursor: default;
  font-weight: var(--font-weight-semibold);
  color: var(--accent-color);
}

.gl-branch-item__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--text-muted);
  flex-shrink: 0;
  transition: background-color var(--transition-fast), box-shadow var(--transition-fast);
}

.gl-branch-item--current .gl-branch-item__dot {
  background: var(--accent-color);
  box-shadow: 0 0 0 2px var(--accent-bg);
}

.gl-branch-item__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gl-branch-item--current .gl-branch-item__label {
  color: var(--accent-color);
}

.gl-branch-item__badge {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--accent-color);
  background: var(--accent-bg);
  padding: 2px 6px;
  border-radius: 10px;
  flex-shrink: 0;
  letter-spacing: 0.02em;
}

.gl-branch-error {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 4px 0;
}

/* ============================================================
   LOADING
   ============================================================ */
.gl-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 32px 8px;
}

.gl-loading__spinner {
  display: inline-block;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 3px solid var(--border-color);
  border-top-color: var(--color-primary);
  animation: gl-spin 0.7s linear infinite;
}

.gl-loading__text {
  margin: 0;
  color: var(--text-secondary);
  font-size: var(--font-size-base);
  line-height: 1.5;
  text-align: center;
}

@keyframes gl-spin {
  to {
    transform: rotate(360deg);
  }
}
/* ============================================================
   STATUS GIT \u2014 Badges
   Fundos v\xEAm de --git-*-bg (rgba) em vez de color-mix(),
   que n\xE3o existe em WebView Android antigo.
   ============================================================ */
.gl-status {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  border-radius: 4px;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  font-family: var(--font-family);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.gl-status--added {
  color: var(--git-added);
  background: var(--git-added-bg);
}

.gl-status--modified {
  color: var(--git-modified);
  background: var(--git-modified-bg);
}

.gl-status--deleted {
  color: var(--git-deleted);
  background: var(--git-deleted-bg);
}

.gl-status--renamed {
  color: var(--git-renamed);
  background: var(--git-renamed-bg);
}

.gl-status--untracked {
  color: var(--git-untracked);
  background: var(--git-untracked-bg);
}

.gl-status--conflict {
  color: var(--git-conflict);
  background: var(--git-conflict-bg);
}

.gl-status--ignored {
  color: var(--git-ignored);
  background: var(--git-ignored-bg);
}

/* ============================================================
   CHANGES \u2014 lista de arquivos modificados
   ============================================================ */
.gl-changes {
  display: flex;
  flex-direction: column;
  min-height: 0;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
}

.gl-changes-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 4px;
  border-bottom: 1px solid var(--border-strong);
}

.gl-changes-toolbar__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: var(--toolbar-btn-bg);
  color: var(--text-secondary);
  cursor: pointer;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}
.gl-changes-toolbar__btn svg {
  width: 16px;
  height: 16px;
}
@media (hover: hover) {
  .gl-changes-toolbar__btn:hover {
    background: var(--color-primary);
    color: var(--text-primary);
  }
}
.gl-changes-toolbar__btn:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}
@media (pointer: coarse) {
  .gl-changes-toolbar__btn {
    width: var(--touch-target);
    height: var(--touch-target);
  }
}

.gl-changes-toolbar__stage-all {
  margin-left: auto;
  padding: 4px 10px;
  font-size: var(--font-size-sm);
}

/* toolbar fica como est\xE1 \u2014 n\xE3o rola, \xE9 irm\xE3o da lista */
.gl-changes-list {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: min(200px, 30vh);
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  touch-action: pan-y;
}
.gl-changes-list::-webkit-scrollbar {
  width: 2px;
}
.gl-changes-list::-webkit-scrollbar-track {
  background: transparent;
}
.gl-changes-list::-webkit-scrollbar-thumb {
  background: var(--border-color);
  border-radius: 2px;
}

.gl-changes-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  margin: 0;
  border-bottom: 1px solid var(--border-strong);
  border-radius: 4px;
  background-color: transparent;
  color: var(--text-primary);
  font-family: var(--font-family);
  font-size: var(--font-size-md);
  line-height: 1.4;
  cursor: pointer;
  user-select: none;
  transition: background-color 0.15s ease, opacity 0.15s ease;
}
.gl-changes-item:last-child {
  border-bottom: none;
}
@media (hover: hover) {
  .gl-changes-item:hover {
    background: var(--bg-hover);
  }
}
.gl-changes-item:focus {
  outline: none;
}
.gl-changes-item:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: -2px;
}
.gl-changes-item--busy {
  opacity: 0.5;
  pointer-events: none;
}

.gl-changes-item__status {
  flex: 0 0 auto;
  width: 18px;
  text-align: center;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-md);
  font-family: var(--font-mono);
}

.gl-changes-item__file-icon {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  font-size: 15px;
}

.gl-changes-item__path {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: var(--font-size-md);
}

.gl-changes-item__dir {
  color: var(--path-dir-color);
}

.gl-changes-item__base {
  color: var(--text-primary);
}

.gl-changes-item__actions {
  display: flex;
  flex: 0 0 auto;
  gap: 4px;
}

.gl-changes-item__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}
.gl-changes-item__action svg {
  width: 14px;
  height: 14px;
}
@media (hover: hover) {
  .gl-changes-item__action:hover {
    background: var(--bg-active);
  }
}
.gl-changes-item__action:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 1px;
}
@media (pointer: coarse) {
  .gl-changes-item__action {
    width: var(--touch-target);
    height: var(--touch-target);
  }
}

.gl-changes-item__action--stage {
  color: var(--git-added);
}

.gl-changes-item__action--unstage {
  color: var(--text-secondary);
}

.gl-changes-item__action--discard {
  color: var(--danger-color);
}

.gl-changes-error {
  padding: 8px;
}

.gl-changes-item__path--stacked {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  line-height: 1.2;
  gap: 2px;
}

.gl-changes-item__path--stacked .gl-changes-item__base {
  font-weight: var(--font-weight-medium);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.gl-changes-item__path--stacked .gl-changes-item__dir {
  font-size: 0.75em;
  opacity: 0.65;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  font-weight: var(--font-weight-normal);
}

/* ============================================================
   AUTHOR \u2014 form de user.name / user.email
   FIX: sem !important \u2014 a especificidade vem do seletor duplo
   (.gl-author-form .gl-author-form__input). Se o Acode ainda
   sobrescrever algum padding/radius, teste no aparelho.
   ============================================================ */
.gl-author-form {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
  padding: 0.15rem;
  width: 100%;
  box-sizing: border-box;
}

.gl-author-form .gl-author-form__input {
  display: block;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.gl-author-form .gl-author-form__input:focus {
  outline: none;
  border-color: var(--accent-color);
  box-shadow: 0 0 0 3px rgba(88, 166, 255, 0.25);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-color) 25%, transparent);
}
.gl-author-form .gl-author-form__input::placeholder {
  color: var(--text-muted);
  opacity: 1;
}
.gl-author-form .gl-author-form__input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.gl-author-form .gl-author-form__input {
  padding: 5px;
  border-radius: var(--input-form-radius);
  line-height: 1.4;
}

.gl-author-form .gl-author-form__save {
  width: 100%;
  margin: 0;
  justify-content: center;
  padding: 10px 16px;
  font-weight: var(--font-weight-semibold);
  border-radius: var(--tile-radius);
  transition: background-color var(--transition-fast), border-color var(--transition-fast), opacity var(--transition-fast), transform var(--transition-fast);
}
@media (hover: hover) {
  .gl-author-form .gl-author-form__save:not(:disabled):hover {
    transform: translateY(-1px);
  }
}
.gl-author-form .gl-author-form__save:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* ============================================================
   COMMIT \u2014 form de mensagem + bot\xE3o
   ============================================================ */
.gl-commit-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.gl-commit-message {
  display: block;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.gl-commit-message:focus {
  outline: none;
  border-color: var(--accent-color);
  box-shadow: 0 0 0 3px rgba(88, 166, 255, 0.25);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-color) 25%, transparent);
}
.gl-commit-message::placeholder {
  color: var(--text-muted);
  opacity: 1;
}
.gl-commit-message:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.gl-commit-message {
  padding: 10px 12px;
  border-radius: var(--tile-radius);
  line-height: 1.45;
  resize: vertical;
  min-height: 72px;
}

.gl-commit-form .gl-btn {
  width: 100%;
  margin: 0;
  justify-content: center;
  padding: 10px 16px;
  font-weight: var(--font-weight-semibold);
  border-radius: var(--tile-radius);
  transition: background-color var(--transition-fast), border-color var(--transition-fast), opacity var(--transition-fast), transform var(--transition-fast);
}
@media (hover: hover) {
  .gl-commit-form .gl-btn:not(:disabled):hover {
    transform: translateY(-1px);
  }
}
.gl-commit-form .gl-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* ============================================================
   COMMIT LIST \u2014 hist\xF3rico (CommitsTile + FileHistoryTile)
   ============================================================ */
.gl-commit-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.gl-commit-item {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto auto;
  column-gap: 8px;
  row-gap: 2px;
  padding: 8px;
  border-bottom: 1px solid var(--border-strong);
  transition: background var(--transition-fast);
}
.gl-commit-item:last-child {
  border-bottom: none;
}
@media (hover: hover) {
  .gl-commit-item:hover {
    background: var(--bg-hover);
  }
}

.gl-commit-item__hash {
  grid-row: 1/span 2;
  align-self: center;
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
  color: var(--accent-color);
  background: var(--accent-bg);
  padding: 3px 6px;
  border-radius: 4px;
  letter-spacing: 0.02em;
}

.gl-commit-item__message {
  font-size: var(--font-size-base);
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.gl-commit-item__meta {
  font-size: var(--font-size-xs);
  color: var(--text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.gl-commit-empty {
  padding: 12px 8px;
  text-align: center;
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  font-style: italic;
}

/* ============================================================
   TAGS \u2014 lista de tags locais (TagsTile)
   ============================================================ */
.gl-tags {
  display: flex;
  flex-direction: column;
  padding: 12px;
  gap: 0;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  box-sizing: border-box;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
}
.gl-tags-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0 10px;
  border-bottom: 1px solid #242e73;
  margin-bottom: 4px;
  width: 100%;
}
.gl-tags-toolbar__count {
  flex: 1;
  font-size: 12px;
  color: #9ca3af;
  letter-spacing: 0.02em;
  font-weight: 500;
  padding: 4px 0;
  line-height: 1.4;
}
.gl-tags-toolbar__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: #4b88f3;
  color: #93c5fd;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.gl-tags-toolbar__btn svg {
  width: 16px;
  height: 16px;
}
.gl-tags-toolbar__btn:hover {
  background: #2563eb;
  color: #ffffff;
}
.gl-tags-toolbar__btn:active {
  background: #1d4ed8;
}
.gl-tags-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 0 16px;
  border-bottom: 1px solid #242e73;
  margin-bottom: 8px;
  width: 100%;
}
.gl-tags-form[hidden] {
  display: none !important;
}
.gl-tags-form__name {
  width: 100%;
  box-sizing: border-box;
  padding: 10px 12px;
  border: 1px solid rgba(255, 99, 99, 0.1215686275) !important;
  border-radius: 6px !important;
  background: #8998ba !important;
  color: #f3f4f6 !important;
  font-size: 14px !important;
  outline: none !important;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.gl-tags-form__name::placeholder {
  color: #6b7280 !important;
}
.gl-tags-form__name:focus {
  border-color: #3b82f6 !important;
  box-shadow: 0 0 0 3px rgba(40, 115, 245, 0.2) !important;
}
.gl-tags-form__checkbox {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
  font-size: 13px !important;
  color: #d1d5db !important;
  cursor: pointer !important;
  user-select: none !important;
  margin: 2px 0 !important;
  width: 100% !important;
}
.gl-tags-form__checkbox input[type=checkbox] {
  appearance: none !important;
  -webkit-appearance: none !important;
  box-sizing: border-box !important;
  width: 18px !important;
  height: 18px !important;
  min-width: 18px !important;
  min-height: 18px !important;
  flex: 0 0 auto !important;
  border: 1.5px solid #fff217 !important;
  border-radius: 4px !important;
  background: #8998ba !important;
  cursor: pointer !important;
  position: relative !important;
  margin: 0 !important;
  padding: 0 !important;
  transition: background 0.15s ease, border-color 0.15s ease !important;
}
.gl-tags-form__checkbox input[type=checkbox]:checked {
  background: #2563eb !important;
  border-color: #2563eb !important;
}
.gl-tags-form__checkbox input[type=checkbox]:checked::after {
  content: "";
  position: absolute;
  left: 5px;
  top: 2px;
  width: 5px;
  height: 9px;
  border: solid #ffffff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.gl-tags-form__checkbox span {
  flex: 1 1 auto;
  min-width: 0;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gl-tags-form__message {
  width: 100%;
  box-sizing: border-box;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  border-radius: 6px !important;
  background: #8998ba !important;
  color: #f3f4f6 !important;
  font-size: 13px !important;
  resize: vertical;
  min-height: 56px;
  outline: none !important;
  font-family: inherit !important;
  line-height: 1.45 !important;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.gl-tags-form__message::placeholder {
  color: #6b7280 !important;
}
.gl-tags-form__message[hidden] {
  display: none;
}
.gl-tags-form__message:focus {
  border-color: #3b82f6 !important;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2) !important;
}
.gl-tags-form__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 4px;
  width: 100%;
}
.gl-tags-list {
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 6px !important;
  width: 100% !important;
  max-width: 100% !important;
  min-width: 0 !important;
}
.gl-tags-item {
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
  padding: 10px 12px !important;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  transition: background 0.15s ease, border-color 0.15s ease;
  width: 100% !important;
  max-width: 100% !important;
  min-width: 0 !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}
.gl-tags-item__icon {
  flex: 0 0 auto !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #2563eb;
}
.gl-tags-item__body {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  overflow: hidden !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 2px !important;
}
.gl-tags-item__name {
  font-size: 14px;
  font-weight: 600;
  color: #f3f4f6;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100% !important;
}
.gl-tags-item__meta {
  font-size: 12px;
  color: #9ca3af;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100% !important;
}
.gl-tags-item__action {
  flex: 0 0 auto !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #9ca3af;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.gl-tags-item__action svg {
  width: 16px;
  height: 16px;
}
.gl-tags-item__action:hover:not(:disabled) {
  background: rgba(250, 51, 51, 0.15);
  color: #fa3333;
}
.gl-tags-item__action:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.gl-tags-item--busy {
  opacity: 0.6;
  pointer-events: none;
}
.gl-tags-item:hover {
  background: rgba(153, 153, 153, 0.0588235294);
  border-color: rgba(255, 255, 255, 0.12);
}

/* ===== Stashes (antes _stashe.scss) ===== */
.gl-stashes {
  display: flex;
  flex-direction: column;
}

.gl-stash-item {
  align-items: flex-start;
  padding: 10px 12px;
}

/* FIX: \`var(--accent, #3b82f6)\` \u2014 --accent n\xE3o existe; era sempre o
   fallback. Agora usa o accent do tema. */
.gl-stash-item .gl-tags-item__name {
  font-family: var(--font-mono);
  font-size: 0.85em;
  font-weight: var(--font-weight-semibold);
  color: var(--accent-color);
}

.gl-stash-item .gl-tags-item__meta {
  font-size: 0.8em;
  color: var(--text-muted);
  line-height: 1.35;
  margin-top: 2px;
  word-break: break-word;
}

.gl-stash-actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
  margin-left: 8px;
}

.gl-stash-action--primary {
  color: var(--accent-color);
}

.gl-sidebar__content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.gl-statusbar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  background: #147cfb;
  font-size: 9px;
  min-height: 15px;
  border-radius: 3px;
  border: 1px solid var(--border-color);
}
.gl-statusbar__text {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gl-blame-gutter {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 12px;
  overflow: hidden;
  pointer-events: none;
  z-index: 201;
}

.gl-blame-bar {
  position: absolute;
  left: 0;
  width: 12px;
  pointer-events: auto;
  touch-action: manipulation;
}
.gl-blame-bar::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 1px;
  bottom: 1px;
  width: 4px;
  border-radius: 3px;
  background: var(--gl-c);
  opacity: 0.8;
}
.gl-blame-bar.is-active::before {
  opacity: 1;
  width: 5px;
  box-shadow: 0 0 6px var(--gl-c);
}

.gl-blame-pill {
  position: absolute;
  display: none;
  z-index: 6;
  pointer-events: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font: 12px/1.3 sans-serif;
  opacity: 0.5;
  padding: 0 4px;
}

.gl-blame-sheet {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 30px;
  z-index: 500;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--popup-background-color, #252526);
  color: var(--popup-text-color, #eee);
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.45);
  font: 13px/1.45 sans-serif;
}
.gl-blame-sheet h4 {
  margin: 0 0 2px;
  font-size: 14px;
}
.gl-blame-sheet .gl-sheet-head {
  display: flex;
  align-items: center;
  gap: 10px;
}
.gl-blame-sheet .gl-sheet-text {
  flex: 1;
  min-width: 0;
}
.gl-blame-sheet p {
  margin: 2px 0;
  opacity: 0.85;
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 30vh;
  overflow: auto;
}
.gl-blame-sheet .gl-row {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
.gl-blame-sheet button {
  flex: 1;
  padding: 8px;
  border: 0;
  border-radius: 8px;
  background: rgba(127, 127, 127, 0.25);
  color: inherit;
  font: inherit;
}

.gl-avatar {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 50%;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  color: #fff;
  font: 600 14px/1 sans-serif;
  user-select: none;
}

.gl-chg-gutter {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 12px;
  overflow: hidden;
  pointer-events: none;
  z-index: 201;
}

.gl-chg-bar {
  position: absolute;
  left: 0;
  width: 12px;
  pointer-events: auto;
  touch-action: manipulation;
}
.gl-chg-bar::before {
  content: "";
  position: absolute;
  left: 1px;
  top: 0;
  bottom: 0;
  width: 3px;
  border-radius: 2px;
  background: var(--gl-chg-c);
}
.gl-chg-bar.is-added {
  --gl-chg-c: var(--git-added, #3fb950);
}
.gl-chg-bar.is-modified {
  --gl-chg-c: var(--gl-chg-modified, #58a6ff);
}
.gl-chg-bar.is-removed {
  --gl-chg-c: var(--git-deleted, #f85149);
}
.gl-chg-bar.is-removed::before {
  top: 3px;
  bottom: auto;
  width: 0;
  height: 0;
  border-radius: 0;
  background: none;
  border-left: 7px solid var(--gl-chg-c);
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
}

.gl-chg-old {
  margin: 6px 0;
  padding: 6px 8px;
  max-height: 28vh;
  overflow: auto;
  border-left: 3px solid var(--git-deleted, #f85149);
  border-radius: 6px;
  background: var(--git-deleted-bg, rgba(248, 81, 73, 0.15));
  font: 12px/1.4 monospace;
  white-space: pre;
}

.gl-chg-sheet .gl-chg-danger {
  color: var(--git-deleted, #f85149);
}

.gl-guide {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 8px 4px;
}
.gl-guide__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.gl-guide__progress {
  font-size: 12px;
  opacity: 0.8;
}
.gl-guide__item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}
.gl-guide__mark {
  flex: 0 0 20px;
  text-align: center;
  font-weight: 700;
  opacity: 0.6;
}
.gl-guide__mark.is-done {
  color: var(--git-added);
  opacity: 1;
}
.gl-guide__mark.is-unknown {
  color: var(--git-modified);
  opacity: 1;
}
.gl-guide__body {
  flex: 1;
  min-width: 0;
}
.gl-guide__title {
  font-weight: 600;
}
.gl-guide__hint {
  font-size: 12px;
  opacity: 0.75;
  margin-top: 2px;
}
.gl-guide__note {
  margin: -6px 0 0 30px;
}
.gl-guide__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}
.gl-guide__select {
  min-width: 0;
  max-width: 100%;
}
.gl-guide__btn {
  white-space: nowrap;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gl-guide__tips {
  border-top: 1px solid var(--git-ignored);
  padding-top: 8px;
  font-size: 12px;
}
.gl-guide__tips summary {
  cursor: pointer;
  font-weight: 600;
}
.gl-guide__tips ul {
  margin: 8px 0 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* Utilities */
/* HELPERS \u2014 utilidades pontuais */
.gl-not-a-repo {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 32px 24px;
  text-align: center;
  height: 100%;
}

.gl-not-a-repo__icon {
  width: 15px;
  height: 15px;
  color: #4a4f57;
  opacity: 0.7;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.gl-not-a-repo__icon svg {
  width: 100%;
  height: 100%;
  fill: currentColor;
  stroke: currentColor;
}

/* LineHistoryTile \u2014 contexto da linha + preview do conte\xFAdo */
.gl-line-history__context {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary, #888);
  padding: 6px 12px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.gl-line-history__preview {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  color: var(--text-primary, #ddd);
  padding: 2px 12px 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border-bottom: 1px solid var(--border-color, rgba(255, 255, 255, 0.08));
}

.gl-line-history__deeper {
  display: block;
  margin: 8px auto;
}

.gl-line-history__actions {
  list-style: none;
  padding: 4px 0;
}`;document.head.appendChild(document.createElement("style")).appendChild(document.createTextNode(t2));var y0="gitlens.openPage",r2=new Set(["githubToken","gitlabToken"]);function n2(t){return r2.has(t)}var Ul=class{constructor(){this.baseUrl="";this.sidebarAppId=bi.id;this.iconClass="Gitlens_Acode";this.sidebar=null;this.visibilityObserver=null;this.gitlensPage=null;this.blameRepoWatcher=null;this.blameAppearance={gutter:"left",inline:!0};this.blame=new ua({getRepo:()=>this.getBlameRepo(),getAppearance:()=>this.blameAppearance});this.changeMarks=new ha({getRepo:()=>this.getBlameRepo(),getInnerShift:()=>this.blame.isEnabled&&this.blameAppearance.gutter==="inner"?14:0});this.sidebarApps=null;this.cleanupCheckoutCommand=null;this.cleanupMcpTools=null}async init(e,r,n){await Zg(),this.sidebarApps=acode.require("sidebarApps"),acode.addIcon(this.iconClass,`${this.baseUrl}assets/icon.svg`),this.addSidebarApp(),this.registerCommands(),this.blameRepoWatcher=new kr,zm(()=>Ze.get("excludeGlobs")),l0(()=>Ze.get("showAvatarPhotos")),this.applyBlameSettings(),this.applyChangeSettings(),this.cleanupMcpTools=w0(()=>{var i;return((i=this.getBlameRepo())==null?void 0:i.dir)??null})}registerCommands(){this.gitlensPage=Ng(()=>this.getActiveRepo());let e=acode.require("commands");e.addCommand({name:y0,description:"GitLens: Open Commits Graph",bindKey:{win:"Ctrl-Alt-G",mac:"Command-Alt-G"},exec:()=>{var r;return(r=this.gitlensPage)==null||r.open(),!0}}),e.addCommand({name:"gitlens.toggleBlame",description:"GitLens: Toggle Blame",bindKey:{win:"Ctrl-Alt-B"},exec:()=>{var n;let r=this.blame.toggle();return Ze.set("blameEnabled",r),(n=window.toast)==null||n.call(window,r?"Blame Actived":"Blame desativado",1500),!0}}),e.addCommand({name:"gitlens.blameNext",description:"GitLens: Next Blame Block",bindKey:{win:"Ctrl-Alt-J"},exec:()=>(this.blame.jumpBlock(1),!0)}),e.addCommand({name:"gitlens.blameDiagnose",description:"GitLens: Blame Diagnose",exec:()=>{var r;return(r=window.toast)==null||r.call(window,this.blame.diagnose(),6e3),!0}}),e.addCommand({name:"gitlens.blamePrev",description:"GitLens: Previous Blame Block",bindKey:{win:"Ctrl-Alt-K"},exec:()=>(this.blame.jumpBlock(-1),!0)}),e.addCommand({name:"gitlens.toggleChangeMarks",description:"GitLens: Toggle Change Marks",exec:()=>{var n;let r=this.changeMarks.toggle();return Ze.set("changeMarks",r),(n=window.toast)==null||n.call(window,r?"Marcas de mudan\xE7a ativadas":"Marcas de mudan\xE7a desativadas",1500),!0}}),e.addCommand({name:"gitlens.changeNext",description:"GitLens: Next Change",bindKey:{win:"Ctrl-Alt-N"},exec:()=>(this.changeMarks.jump(1),!0)}),e.addCommand({name:"gitlens.changePrev",description:"GitLens: Previous Change",bindKey:{win:"Ctrl-Alt-P"},exec:()=>(this.changeMarks.jump(-1),!0)}),e.addCommand({name:"gitlens.changeToggleBase",description:"GitLens: Change Marks \u2014 compare with index / HEAD",exec:()=>(this.changeMarks.toggleBase(),!0)}),this.cleanupCheckoutCommand=Vg({name:"gitlens.checkoutBranch",description:"GitLens: Switch branches",placeholder:"Select the branch...",getItems:async()=>{var n;let r=this.getActiveRepo();return r?r.listBranches():((n=window.toast)==null||n.call(window,"No active Git",2500),[])},onSelect:async r=>{var i;let n=this.getActiveRepo();if(n)try{await n.checkoutBranch(r),(i=window.toast)==null||i.call(window,`Branch: ${r}`,2e3)}catch(o){ae(o)}}})}applyChangeSettings(){let e=Ze.getAll().changeMarks;e&&!this.changeMarks.isEnabled?this.changeMarks.start():!e&&this.changeMarks.isEnabled&&this.changeMarks.stop()}applyBlameSettings(){let e=Ze.getAll();this.blameAppearance={gutter:e.blameGutterPosition,inline:e.showBlameInline},e.blameEnabled&&!this.blame.isEnabled?this.blame.start():!e.blameEnabled&&this.blame.isEnabled?this.blame.stop():this.blame.redraw(),this.changeMarks.redraw()}getBlameRepo(){var n;let e=this.getActiveRepo();if(e)return e;let r=(n=this.blameRepoWatcher)==null?void 0:n.get();return(r==null?void 0:r.status)==="ready"?{dir:r.dir}:null}getActiveRepo(){var e,r;return((r=(e=this.sidebar)==null?void 0:e.getActiveRepo)==null?void 0:r.call(e))??null}addSidebarApp(){this.sidebarApps&&this.sidebarApps.add(this.iconClass,this.sidebarAppId,"Git Lens Acode",e=>{e.className="container-sidebar-lens";let r=document.createElement("div");r.className="container-sidebar-lens__body",r.addEventListener("touchstart",n=>n.stopPropagation(),{passive:!0}),r.addEventListener("touchmove",n=>n.stopPropagation(),{passive:!0}),r.innerHTML="",this.sidebar=new Qo(r,{onCommit:()=>this.blame.refresh()}),e.appendChild(r),this.visibilityObserver=new IntersectionObserver(([n])=>{var i;(i=this.sidebar)==null||i.setVisible(n.isIntersecting)}),this.visibilityObserver.observe(e)},!1,()=>{var e;(e=this.sidebar)==null||e.refreshHeadNow()})}get setting(){let e=Ze.getAll();return{list:Il.map(n=>{if(n.type==="boolean")return{key:n.key,text:n.label,checkbox:!!e[n.key]};if(n.type==="select"){let i=n.options??[];return{key:n.key,text:n.label,select:i,value:e[n.key],valueText:o=>{var a;return((a=i.find(([s])=>s===o))==null?void 0:a[1])??String(o)}}}if(n.type==="password"){let i=!!e[n.key];return{key:n.key,text:n.label,prompt:n.label,promptType:"password",value:"",valueText:()=>i?"\u2022".repeat(8):"N\xE3o definido"}}return{key:n.key,text:n.label,prompt:n.label,promptType:n.type,value:e[n.key]}}),cb:(n,i)=>{if(n2(n)){Mg(n,String(i??""));return}let o=Il.find(s=>s.key===n),a=(o==null?void 0:o.type)==="number"?Number(i):i;Ze.set(n,a),(n==="blameEnabled"||n==="showBlameInline"||n==="blameGutterPosition")&&this.applyBlameSettings(),n==="changeMarks"&&this.applyChangeSettings()}}}async destroy(){var r,n,i,o,a,s;(r=this.visibilityObserver)==null||r.disconnect(),this.visibilityObserver=null,this.sidebarApps&&this.sidebarApps.remove(this.sidebarAppId),(n=this.sidebar)==null||n.destroy();let e=acode.require("commands");e.removeCommand(y0);for(let d of["gitlens.toggleBlame","gitlens.blameNext","gitlens.blamePrev","gitlens.blameDiagnose","gitlens.toggleChangeMarks","gitlens.changeNext","gitlens.changePrev","gitlens.changeToggleBase"])try{e.removeCommand(d)}catch{}this.blame.stop(),this.changeMarks.stop(),(i=this.blameRepoWatcher)==null||i.destroy(),this.blameRepoWatcher=null,(o=this.cleanupCheckoutCommand)==null||o.call(this),this.cleanupCheckoutCommand=null,(a=this.cleanupMcpTools)==null||a.call(this),this.cleanupMcpTools=null,(s=this.gitlensPage)==null||s.close(),this.gitlensPage=null,console.log("Plugin destru\xEDdo")}};if(window.acode){let t=new Ul;acode.setPluginInit(bi.id,async(e,r,{cacheFileUrl:n,cacheFile:i})=>{t.baseUrl=e.endsWith("/")?e:`${e}/`,await t.init(r,i,n)},t.setting),acode.setPluginUnmount(bi.id,()=>{t.destroy()})}})();
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)

safe-buffer/index.js:
safe-buffer/index.js:
  (*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> *)

crc-32/crc32.js:
  (*! crc32.js (C) 2014-present SheetJS -- http://sheetjs.com *)

isomorphic-git/index.js:
  (*!
   * This code for `path.join` is directly copied from @zenfs/core/path for bundle size improvements.
   * SPDX-License-Identifier: LGPL-3.0-or-later
   * Copyright (c) James Prevett and other ZenFS contributors.
   *
   * Windows support added:
   *   - Backslashes are normalised to forward slashes before processing.
   *   - Drive-letter prefixes (e.g. "C:") are detected and preserved through
   *     normalisation, so absolute Windows paths are handled correctly.
   *   - An absolute argument passed to join() resets the accumulated path,
   *     matching Node behaviour and handling worktree gitdir paths properly.
   *
   * Limitation: UNC paths (e.g. \\server\share) are not supported. The leading
   *   backslashes are normalised to forward slashes and then collapsed by
   *   normalizeString, losing the UNC root. Git on Windows works with
   *   drive-letter paths, so this is not expected to be a practical issue.
   *)
*/
