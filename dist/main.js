"use strict";(()=>{var Kg=Object.create;var la=Object.defineProperty;var Yg=Object.getOwnPropertyDescriptor;var Xg=Object.getOwnPropertyNames;var Jg=Object.getPrototypeOf,Qg=Object.prototype.hasOwnProperty;var F=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),e0=(t,e)=>{for(var r in e)la(t,r,{get:e[r],enumerable:!0})},t0=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Xg(e))!Qg.call(t,i)&&i!==r&&la(t,i,{get:()=>e[i],enumerable:!(n=Yg(e,i))||n.enumerable});return t};var yt=(t,e,r)=>(r=t!=null?Kg(Jg(t)):{},t0(e||!t||!t.__esModule?la(r,"default",{value:t,enumerable:!0}):r,t));var Bc=F((AE,fa)=>{typeof Object.create=="function"?fa.exports=function(e,r){r&&(e.super_=r,e.prototype=Object.create(r.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:fa.exports=function(e,r){if(r){e.super_=r;var n=function(){};n.prototype=r.prototype,e.prototype=new n,e.prototype.constructor=e}}});var Fc=F(yi=>{"use strict";yi.byteLength=f0;yi.toByteArray=p0;yi.fromByteArray=w0;var it=[],ze=[],u0=typeof Uint8Array<"u"?Uint8Array:Array,ha="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(Xt=0,Pc=ha.length;Xt<Pc;++Xt)it[Xt]=ha[Xt],ze[ha.charCodeAt(Xt)]=Xt;var Xt,Pc;ze[45]=62;ze[95]=63;function Nc(t){var e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var r=t.indexOf("=");r===-1&&(r=e);var n=r===e?0:4-r%4;return[r,n]}function f0(t){var e=Nc(t),r=e[0],n=e[1];return(r+n)*3/4-n}function h0(t,e,r){return(e+r)*3/4-r}function p0(t){var e,r=Nc(t),n=r[0],i=r[1],o=new u0(h0(t,n,i)),a=0,s=i>0?n-4:n,d;for(d=0;d<s;d+=4)e=ze[t.charCodeAt(d)]<<18|ze[t.charCodeAt(d+1)]<<12|ze[t.charCodeAt(d+2)]<<6|ze[t.charCodeAt(d+3)],o[a++]=e>>16&255,o[a++]=e>>8&255,o[a++]=e&255;return i===2&&(e=ze[t.charCodeAt(d)]<<2|ze[t.charCodeAt(d+1)]>>4,o[a++]=e&255),i===1&&(e=ze[t.charCodeAt(d)]<<10|ze[t.charCodeAt(d+1)]<<4|ze[t.charCodeAt(d+2)]>>2,o[a++]=e>>8&255,o[a++]=e&255),o}function m0(t){return it[t>>18&63]+it[t>>12&63]+it[t>>6&63]+it[t&63]}function g0(t,e,r){for(var n,i=[],o=e;o<r;o+=3)n=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255),i.push(m0(n));return i.join("")}function w0(t){for(var e,r=t.length,n=r%3,i=[],o=16383,a=0,s=r-n;a<s;a+=o)i.push(g0(t,a,a+o>s?s:a+o));return n===1?(e=t[r-1],i.push(it[e>>2]+it[e<<4&63]+"==")):n===2&&(e=(t[r-2]<<8)+t[r-1],i.push(it[e>>10]+it[e>>4&63]+it[e<<2&63]+"=")),i.join("")}});var $c=F(pa=>{pa.read=function(t,e,r,n,i){var o,a,s=i*8-n-1,d=(1<<s)-1,l=d>>1,c=-7,u=r?i-1:0,f=r?-1:1,h=t[e+u];for(u+=f,o=h&(1<<-c)-1,h>>=-c,c+=s;c>0;o=o*256+t[e+u],u+=f,c-=8);for(a=o&(1<<-c)-1,o>>=-c,c+=n;c>0;a=a*256+t[e+u],u+=f,c-=8);if(o===0)o=1-l;else{if(o===d)return a?NaN:(h?-1:1)*(1/0);a=a+Math.pow(2,n),o=o-l}return(h?-1:1)*a*Math.pow(2,o-n)};pa.write=function(t,e,r,n,i,o){var a,s,d,l=o*8-i-1,c=(1<<l)-1,u=c>>1,f=i===23?Math.pow(2,-24)-Math.pow(2,-77):0,h=n?0:o-1,p=n?1:-1,m=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(s=isNaN(e)?1:0,a=c):(a=Math.floor(Math.log(e)/Math.LN2),e*(d=Math.pow(2,-a))<1&&(a--,d*=2),a+u>=1?e+=f/d:e+=f*Math.pow(2,1-u),e*d>=2&&(a++,d/=2),a+u>=c?(s=0,a=c):a+u>=1?(s=(e*d-1)*Math.pow(2,i),a=a+u):(s=e*Math.pow(2,u-1)*Math.pow(2,i),a=0));i>=8;t[r+h]=s&255,h+=p,s/=256,i-=8);for(a=a<<i|s,l+=i;l>0;t[r+h]=a&255,h+=p,a/=256,l-=8);t[r+h-p]|=m*128}});var xi=F(Tr=>{"use strict";var ma=Fc(),Sr=$c(),Mc=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;Tr.Buffer=R;Tr.SlowBuffer=E0;Tr.INSPECT_MAX_BYTES=50;var bi=2147483647;Tr.kMaxLength=bi;R.TYPED_ARRAY_SUPPORT=y0();!R.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function y0(){try{let t=new Uint8Array(1),e={foo:function(){return 42}};return Object.setPrototypeOf(e,Uint8Array.prototype),Object.setPrototypeOf(t,e),t.foo()===42}catch{return!1}}Object.defineProperty(R.prototype,"parent",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.buffer}});Object.defineProperty(R.prototype,"offset",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.byteOffset}});function bt(t){if(t>bi)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,R.prototype),e}function R(t,e,r){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return ba(t)}return Uc(t,e,r)}R.poolSize=8192;function Uc(t,e,r){if(typeof t=="string")return v0(t,e);if(ArrayBuffer.isView(t))return x0(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(ot(t,ArrayBuffer)||t&&ot(t.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(ot(t,SharedArrayBuffer)||t&&ot(t.buffer,SharedArrayBuffer)))return wa(t,e,r);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let n=t.valueOf&&t.valueOf();if(n!=null&&n!==t)return R.from(n,e,r);let i=_0(t);if(i)return i;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return R.from(t[Symbol.toPrimitive]("string"),e,r);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}R.from=function(t,e,r){return Uc(t,e,r)};Object.setPrototypeOf(R.prototype,Uint8Array.prototype);Object.setPrototypeOf(R,Uint8Array);function Gc(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function b0(t,e,r){return Gc(t),t<=0?bt(t):e!==void 0?typeof r=="string"?bt(t).fill(e,r):bt(t).fill(e):bt(t)}R.alloc=function(t,e,r){return b0(t,e,r)};function ba(t){return Gc(t),bt(t<0?0:va(t)|0)}R.allocUnsafe=function(t){return ba(t)};R.allocUnsafeSlow=function(t){return ba(t)};function v0(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!R.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let r=zc(t,e)|0,n=bt(r),i=n.write(t,e);return i!==r&&(n=n.slice(0,i)),n}function ga(t){let e=t.length<0?0:va(t.length)|0,r=bt(e);for(let n=0;n<e;n+=1)r[n]=t[n]&255;return r}function x0(t){if(ot(t,Uint8Array)){let e=new Uint8Array(t);return wa(e.buffer,e.byteOffset,e.byteLength)}return ga(t)}function wa(t,e,r){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(r||0))throw new RangeError('"length" is outside of buffer bounds');let n;return e===void 0&&r===void 0?n=new Uint8Array(t):r===void 0?n=new Uint8Array(t,e):n=new Uint8Array(t,e,r),Object.setPrototypeOf(n,R.prototype),n}function _0(t){if(R.isBuffer(t)){let e=va(t.length)|0,r=bt(e);return r.length===0||t.copy(r,0,0,e),r}if(t.length!==void 0)return typeof t.length!="number"||_a(t.length)?bt(0):ga(t);if(t.type==="Buffer"&&Array.isArray(t.data))return ga(t.data)}function va(t){if(t>=bi)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+bi.toString(16)+" bytes");return t|0}function E0(t){return+t!=t&&(t=0),R.alloc(+t)}R.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==R.prototype};R.compare=function(e,r){if(ot(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),ot(r,Uint8Array)&&(r=R.from(r,r.offset,r.byteLength)),!R.isBuffer(e)||!R.isBuffer(r))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===r)return 0;let n=e.length,i=r.length;for(let o=0,a=Math.min(n,i);o<a;++o)if(e[o]!==r[o]){n=e[o],i=r[o];break}return n<i?-1:i<n?1:0};R.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};R.concat=function(e,r){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return R.alloc(0);let n;if(r===void 0)for(r=0,n=0;n<e.length;++n)r+=e[n].length;let i=R.allocUnsafe(r),o=0;for(n=0;n<e.length;++n){let a=e[n];if(ot(a,Uint8Array))o+a.length>i.length?(R.isBuffer(a)||(a=R.from(a)),a.copy(i,o)):Uint8Array.prototype.set.call(i,a,o);else if(R.isBuffer(a))a.copy(i,o);else throw new TypeError('"list" argument must be an Array of Buffers');o+=a.length}return i};function zc(t,e){if(R.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||ot(t,ArrayBuffer))return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let r=t.length,n=arguments.length>2&&arguments[2]===!0;if(!n&&r===0)return 0;let i=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return r;case"utf8":case"utf-8":return ya(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return r*2;case"hex":return r>>>1;case"base64":return Jc(t).length;default:if(i)return n?-1:ya(t).length;e=(""+e).toLowerCase(),i=!0}}R.byteLength=zc;function k0(t,e,r){let n=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((r===void 0||r>this.length)&&(r=this.length),r<=0)||(r>>>=0,e>>>=0,r<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return N0(this,e,r);case"utf8":case"utf-8":return qc(this,e,r);case"ascii":return B0(this,e,r);case"latin1":case"binary":return P0(this,e,r);case"base64":return R0(this,e,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return F0(this,e,r);default:if(n)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),n=!0}}R.prototype._isBuffer=!0;function Jt(t,e,r){let n=t[e];t[e]=t[r],t[r]=n}R.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let r=0;r<e;r+=2)Jt(this,r,r+1);return this};R.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let r=0;r<e;r+=4)Jt(this,r,r+3),Jt(this,r+1,r+2);return this};R.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let r=0;r<e;r+=8)Jt(this,r,r+7),Jt(this,r+1,r+6),Jt(this,r+2,r+5),Jt(this,r+3,r+4);return this};R.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?qc(this,0,e):k0.apply(this,arguments)};R.prototype.toLocaleString=R.prototype.toString;R.prototype.equals=function(e){if(!R.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:R.compare(this,e)===0};R.prototype.inspect=function(){let e="",r=Tr.INSPECT_MAX_BYTES;return e=this.toString("hex",0,r).replace(/(.{2})/g,"$1 ").trim(),this.length>r&&(e+=" ... "),"<Buffer "+e+">"};Mc&&(R.prototype[Mc]=R.prototype.inspect);R.prototype.compare=function(e,r,n,i,o){if(ot(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),!R.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(r===void 0&&(r=0),n===void 0&&(n=e?e.length:0),i===void 0&&(i=0),o===void 0&&(o=this.length),r<0||n>e.length||i<0||o>this.length)throw new RangeError("out of range index");if(i>=o&&r>=n)return 0;if(i>=o)return-1;if(r>=n)return 1;if(r>>>=0,n>>>=0,i>>>=0,o>>>=0,this===e)return 0;let a=o-i,s=n-r,d=Math.min(a,s),l=this.slice(i,o),c=e.slice(r,n);for(let u=0;u<d;++u)if(l[u]!==c[u]){a=l[u],s=c[u];break}return a<s?-1:s<a?1:0};function jc(t,e,r,n,i){if(t.length===0)return-1;if(typeof r=="string"?(n=r,r=0):r>2147483647?r=2147483647:r<-2147483648&&(r=-2147483648),r=+r,_a(r)&&(r=i?0:t.length-1),r<0&&(r=t.length+r),r>=t.length){if(i)return-1;r=t.length-1}else if(r<0)if(i)r=0;else return-1;if(typeof e=="string"&&(e=R.from(e,n)),R.isBuffer(e))return e.length===0?-1:Lc(t,e,r,n,i);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?i?Uint8Array.prototype.indexOf.call(t,e,r):Uint8Array.prototype.lastIndexOf.call(t,e,r):Lc(t,[e],r,n,i);throw new TypeError("val must be string, number or Buffer")}function Lc(t,e,r,n,i){let o=1,a=t.length,s=e.length;if(n!==void 0&&(n=String(n).toLowerCase(),n==="ucs2"||n==="ucs-2"||n==="utf16le"||n==="utf-16le")){if(t.length<2||e.length<2)return-1;o=2,a/=2,s/=2,r/=2}function d(c,u){return o===1?c[u]:c.readUInt16BE(u*o)}let l;if(i){let c=-1;for(l=r;l<a;l++)if(d(t,l)===d(e,c===-1?0:l-c)){if(c===-1&&(c=l),l-c+1===s)return c*o}else c!==-1&&(l-=l-c),c=-1}else for(r+s>a&&(r=a-s),l=r;l>=0;l--){let c=!0;for(let u=0;u<s;u++)if(d(t,l+u)!==d(e,u)){c=!1;break}if(c)return l}return-1}R.prototype.includes=function(e,r,n){return this.indexOf(e,r,n)!==-1};R.prototype.indexOf=function(e,r,n){return jc(this,e,r,n,!0)};R.prototype.lastIndexOf=function(e,r,n){return jc(this,e,r,n,!1)};function S0(t,e,r,n){r=Number(r)||0;let i=t.length-r;n?(n=Number(n),n>i&&(n=i)):n=i;let o=e.length;n>o/2&&(n=o/2);let a;for(a=0;a<n;++a){let s=parseInt(e.substr(a*2,2),16);if(_a(s))return a;t[r+a]=s}return a}function C0(t,e,r,n){return vi(ya(e,t.length-r),t,r,n)}function T0(t,e,r,n){return vi(D0(e),t,r,n)}function A0(t,e,r,n){return vi(Jc(e),t,r,n)}function I0(t,e,r,n){return vi(H0(e,t.length-r),t,r,n)}R.prototype.write=function(e,r,n,i){if(r===void 0)i="utf8",n=this.length,r=0;else if(n===void 0&&typeof r=="string")i=r,n=this.length,r=0;else if(isFinite(r))r=r>>>0,isFinite(n)?(n=n>>>0,i===void 0&&(i="utf8")):(i=n,n=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let o=this.length-r;if((n===void 0||n>o)&&(n=o),e.length>0&&(n<0||r<0)||r>this.length)throw new RangeError("Attempt to write outside buffer bounds");i||(i="utf8");let a=!1;for(;;)switch(i){case"hex":return S0(this,e,r,n);case"utf8":case"utf-8":return C0(this,e,r,n);case"ascii":case"latin1":case"binary":return T0(this,e,r,n);case"base64":return A0(this,e,r,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return I0(this,e,r,n);default:if(a)throw new TypeError("Unknown encoding: "+i);i=(""+i).toLowerCase(),a=!0}};R.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function R0(t,e,r){return e===0&&r===t.length?ma.fromByteArray(t):ma.fromByteArray(t.slice(e,r))}function qc(t,e,r){r=Math.min(t.length,r);let n=[],i=e;for(;i<r;){let o=t[i],a=null,s=o>239?4:o>223?3:o>191?2:1;if(i+s<=r){let d,l,c,u;switch(s){case 1:o<128&&(a=o);break;case 2:d=t[i+1],(d&192)===128&&(u=(o&31)<<6|d&63,u>127&&(a=u));break;case 3:d=t[i+1],l=t[i+2],(d&192)===128&&(l&192)===128&&(u=(o&15)<<12|(d&63)<<6|l&63,u>2047&&(u<55296||u>57343)&&(a=u));break;case 4:d=t[i+1],l=t[i+2],c=t[i+3],(d&192)===128&&(l&192)===128&&(c&192)===128&&(u=(o&15)<<18|(d&63)<<12|(l&63)<<6|c&63,u>65535&&u<1114112&&(a=u))}}a===null?(a=65533,s=1):a>65535&&(a-=65536,n.push(a>>>10&1023|55296),a=56320|a&1023),n.push(a),i+=s}return O0(n)}var Dc=4096;function O0(t){let e=t.length;if(e<=Dc)return String.fromCharCode.apply(String,t);let r="",n=0;for(;n<e;)r+=String.fromCharCode.apply(String,t.slice(n,n+=Dc));return r}function B0(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]&127);return n}function P0(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]);return n}function N0(t,e,r){let n=t.length;(!e||e<0)&&(e=0),(!r||r<0||r>n)&&(r=n);let i="";for(let o=e;o<r;++o)i+=U0[t[o]];return i}function F0(t,e,r){let n=t.slice(e,r),i="";for(let o=0;o<n.length-1;o+=2)i+=String.fromCharCode(n[o]+n[o+1]*256);return i}R.prototype.slice=function(e,r){let n=this.length;e=~~e,r=r===void 0?n:~~r,e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),r<0?(r+=n,r<0&&(r=0)):r>n&&(r=n),r<e&&(r=e);let i=this.subarray(e,r);return Object.setPrototypeOf(i,R.prototype),i};function me(t,e,r){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>r)throw new RangeError("Trying to access beyond buffer length")}R.prototype.readUintLE=R.prototype.readUIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=this[e],o=1,a=0;for(;++a<r&&(o*=256);)i+=this[e+a]*o;return i};R.prototype.readUintBE=R.prototype.readUIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=this[e+--r],o=1;for(;r>0&&(o*=256);)i+=this[e+--r]*o;return i};R.prototype.readUint8=R.prototype.readUInt8=function(e,r){return e=e>>>0,r||me(e,1,this.length),this[e]};R.prototype.readUint16LE=R.prototype.readUInt16LE=function(e,r){return e=e>>>0,r||me(e,2,this.length),this[e]|this[e+1]<<8};R.prototype.readUint16BE=R.prototype.readUInt16BE=function(e,r){return e=e>>>0,r||me(e,2,this.length),this[e]<<8|this[e+1]};R.prototype.readUint32LE=R.prototype.readUInt32LE=function(e,r){return e=e>>>0,r||me(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};R.prototype.readUint32BE=R.prototype.readUInt32BE=function(e,r){return e=e>>>0,r||me(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};R.prototype.readBigUInt64LE=Ot(function(e){e=e>>>0,Cr(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&ln(e,this.length-8);let i=r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,o=this[++e]+this[++e]*2**8+this[++e]*2**16+n*2**24;return BigInt(i)+(BigInt(o)<<BigInt(32))});R.prototype.readBigUInt64BE=Ot(function(e){e=e>>>0,Cr(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&ln(e,this.length-8);let i=r*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],o=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n;return(BigInt(i)<<BigInt(32))+BigInt(o)});R.prototype.readIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=this[e],o=1,a=0;for(;++a<r&&(o*=256);)i+=this[e+a]*o;return o*=128,i>=o&&(i-=Math.pow(2,8*r)),i};R.prototype.readIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=r,o=1,a=this[e+--i];for(;i>0&&(o*=256);)a+=this[e+--i]*o;return o*=128,a>=o&&(a-=Math.pow(2,8*r)),a};R.prototype.readInt8=function(e,r){return e=e>>>0,r||me(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};R.prototype.readInt16LE=function(e,r){e=e>>>0,r||me(e,2,this.length);let n=this[e]|this[e+1]<<8;return n&32768?n|4294901760:n};R.prototype.readInt16BE=function(e,r){e=e>>>0,r||me(e,2,this.length);let n=this[e+1]|this[e]<<8;return n&32768?n|4294901760:n};R.prototype.readInt32LE=function(e,r){return e=e>>>0,r||me(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};R.prototype.readInt32BE=function(e,r){return e=e>>>0,r||me(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};R.prototype.readBigInt64LE=Ot(function(e){e=e>>>0,Cr(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&ln(e,this.length-8);let i=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(n<<24);return(BigInt(i)<<BigInt(32))+BigInt(r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)});R.prototype.readBigInt64BE=Ot(function(e){e=e>>>0,Cr(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&ln(e,this.length-8);let i=(r<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(i)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n)});R.prototype.readFloatLE=function(e,r){return e=e>>>0,r||me(e,4,this.length),Sr.read(this,e,!0,23,4)};R.prototype.readFloatBE=function(e,r){return e=e>>>0,r||me(e,4,this.length),Sr.read(this,e,!1,23,4)};R.prototype.readDoubleLE=function(e,r){return e=e>>>0,r||me(e,8,this.length),Sr.read(this,e,!0,52,8)};R.prototype.readDoubleBE=function(e,r){return e=e>>>0,r||me(e,8,this.length),Sr.read(this,e,!1,52,8)};function Ie(t,e,r,n,i,o){if(!R.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>i||e<o)throw new RangeError('"value" argument is out of bounds');if(r+n>t.length)throw new RangeError("Index out of range")}R.prototype.writeUintLE=R.prototype.writeUIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Ie(this,e,r,n,s,0)}let o=1,a=0;for(this[r]=e&255;++a<n&&(o*=256);)this[r+a]=e/o&255;return r+n};R.prototype.writeUintBE=R.prototype.writeUIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Ie(this,e,r,n,s,0)}let o=n-1,a=1;for(this[r+o]=e&255;--o>=0&&(a*=256);)this[r+o]=e/a&255;return r+n};R.prototype.writeUint8=R.prototype.writeUInt8=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,1,255,0),this[r]=e&255,r+1};R.prototype.writeUint16LE=R.prototype.writeUInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,65535,0),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeUint16BE=R.prototype.writeUInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,65535,0),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeUint32LE=R.prototype.writeUInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,4294967295,0),this[r+3]=e>>>24,this[r+2]=e>>>16,this[r+1]=e>>>8,this[r]=e&255,r+4};R.prototype.writeUint32BE=R.prototype.writeUInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,4294967295,0),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};function Wc(t,e,r,n,i){Xc(e,n,i,t,r,7);let o=Number(e&BigInt(4294967295));t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o;let a=Number(e>>BigInt(32)&BigInt(4294967295));return t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a,r}function Zc(t,e,r,n,i){Xc(e,n,i,t,r,7);let o=Number(e&BigInt(4294967295));t[r+7]=o,o=o>>8,t[r+6]=o,o=o>>8,t[r+5]=o,o=o>>8,t[r+4]=o;let a=Number(e>>BigInt(32)&BigInt(4294967295));return t[r+3]=a,a=a>>8,t[r+2]=a,a=a>>8,t[r+1]=a,a=a>>8,t[r]=a,r+8}R.prototype.writeBigUInt64LE=Ot(function(e,r=0){return Wc(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeBigUInt64BE=Ot(function(e,r=0){return Zc(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let d=Math.pow(2,8*n-1);Ie(this,e,r,n,d-1,-d)}let o=0,a=1,s=0;for(this[r]=e&255;++o<n&&(a*=256);)e<0&&s===0&&this[r+o-1]!==0&&(s=1),this[r+o]=(e/a>>0)-s&255;return r+n};R.prototype.writeIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let d=Math.pow(2,8*n-1);Ie(this,e,r,n,d-1,-d)}let o=n-1,a=1,s=0;for(this[r+o]=e&255;--o>=0&&(a*=256);)e<0&&s===0&&this[r+o+1]!==0&&(s=1),this[r+o]=(e/a>>0)-s&255;return r+n};R.prototype.writeInt8=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,1,127,-128),e<0&&(e=255+e+1),this[r]=e&255,r+1};R.prototype.writeInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,32767,-32768),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,32767,-32768),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,2147483647,-2147483648),this[r]=e&255,this[r+1]=e>>>8,this[r+2]=e>>>16,this[r+3]=e>>>24,r+4};R.prototype.writeInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};R.prototype.writeBigInt64LE=Ot(function(e,r=0){return Wc(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});R.prototype.writeBigInt64BE=Ot(function(e,r=0){return Zc(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function Vc(t,e,r,n,i,o){if(r+n>t.length)throw new RangeError("Index out of range");if(r<0)throw new RangeError("Index out of range")}function Kc(t,e,r,n,i){return e=+e,r=r>>>0,i||Vc(t,e,r,4,34028234663852886e22,-34028234663852886e22),Sr.write(t,e,r,n,23,4),r+4}R.prototype.writeFloatLE=function(e,r,n){return Kc(this,e,r,!0,n)};R.prototype.writeFloatBE=function(e,r,n){return Kc(this,e,r,!1,n)};function Yc(t,e,r,n,i){return e=+e,r=r>>>0,i||Vc(t,e,r,8,17976931348623157e292,-17976931348623157e292),Sr.write(t,e,r,n,52,8),r+8}R.prototype.writeDoubleLE=function(e,r,n){return Yc(this,e,r,!0,n)};R.prototype.writeDoubleBE=function(e,r,n){return Yc(this,e,r,!1,n)};R.prototype.copy=function(e,r,n,i){if(!R.isBuffer(e))throw new TypeError("argument should be a Buffer");if(n||(n=0),!i&&i!==0&&(i=this.length),r>=e.length&&(r=e.length),r||(r=0),i>0&&i<n&&(i=n),i===n||e.length===0||this.length===0)return 0;if(r<0)throw new RangeError("targetStart out of bounds");if(n<0||n>=this.length)throw new RangeError("Index out of range");if(i<0)throw new RangeError("sourceEnd out of bounds");i>this.length&&(i=this.length),e.length-r<i-n&&(i=e.length-r+n);let o=i-n;return this===e&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(r,n,i):Uint8Array.prototype.set.call(e,this.subarray(n,i),r),o};R.prototype.fill=function(e,r,n,i){if(typeof e=="string"){if(typeof r=="string"?(i=r,r=0,n=this.length):typeof n=="string"&&(i=n,n=this.length),i!==void 0&&typeof i!="string")throw new TypeError("encoding must be a string");if(typeof i=="string"&&!R.isEncoding(i))throw new TypeError("Unknown encoding: "+i);if(e.length===1){let a=e.charCodeAt(0);(i==="utf8"&&a<128||i==="latin1")&&(e=a)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(r<0||this.length<r||this.length<n)throw new RangeError("Out of range index");if(n<=r)return this;r=r>>>0,n=n===void 0?this.length:n>>>0,e||(e=0);let o;if(typeof e=="number")for(o=r;o<n;++o)this[o]=e;else{let a=R.isBuffer(e)?e:R.from(e,i),s=a.length;if(s===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(o=0;o<n-r;++o)this[o+r]=a[o%s]}return this};var kr={};function xa(t,e,r){kr[t]=class extends r{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(i){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:i,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}xa("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);xa("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);xa("ERR_OUT_OF_RANGE",function(t,e,r){let n=`The value of "${t}" is out of range.`,i=r;return Number.isInteger(r)&&Math.abs(r)>2**32?i=Hc(String(r)):typeof r=="bigint"&&(i=String(r),(r>BigInt(2)**BigInt(32)||r<-(BigInt(2)**BigInt(32)))&&(i=Hc(i)),i+="n"),n+=` It must be ${e}. Received ${i}`,n},RangeError);function Hc(t){let e="",r=t.length,n=t[0]==="-"?1:0;for(;r>=n+4;r-=3)e=`_${t.slice(r-3,r)}${e}`;return`${t.slice(0,r)}${e}`}function $0(t,e,r){Cr(e,"offset"),(t[e]===void 0||t[e+r]===void 0)&&ln(e,t.length-(r+1))}function Xc(t,e,r,n,i,o){if(t>r||t<e){let a=typeof e=="bigint"?"n":"",s;throw o>3?e===0||e===BigInt(0)?s=`>= 0${a} and < 2${a} ** ${(o+1)*8}${a}`:s=`>= -(2${a} ** ${(o+1)*8-1}${a}) and < 2 ** ${(o+1)*8-1}${a}`:s=`>= ${e}${a} and <= ${r}${a}`,new kr.ERR_OUT_OF_RANGE("value",s,t)}$0(n,i,o)}function Cr(t,e){if(typeof t!="number")throw new kr.ERR_INVALID_ARG_TYPE(e,"number",t)}function ln(t,e,r){throw Math.floor(t)!==t?(Cr(t,r),new kr.ERR_OUT_OF_RANGE(r||"offset","an integer",t)):e<0?new kr.ERR_BUFFER_OUT_OF_BOUNDS:new kr.ERR_OUT_OF_RANGE(r||"offset",`>= ${r?1:0} and <= ${e}`,t)}var M0=/[^+/0-9A-Za-z-_]/g;function L0(t){if(t=t.split("=")[0],t=t.trim().replace(M0,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function ya(t,e){e=e||1/0;let r,n=t.length,i=null,o=[];for(let a=0;a<n;++a){if(r=t.charCodeAt(a),r>55295&&r<57344){if(!i){if(r>56319){(e-=3)>-1&&o.push(239,191,189);continue}else if(a+1===n){(e-=3)>-1&&o.push(239,191,189);continue}i=r;continue}if(r<56320){(e-=3)>-1&&o.push(239,191,189),i=r;continue}r=(i-55296<<10|r-56320)+65536}else i&&(e-=3)>-1&&o.push(239,191,189);if(i=null,r<128){if((e-=1)<0)break;o.push(r)}else if(r<2048){if((e-=2)<0)break;o.push(r>>6|192,r&63|128)}else if(r<65536){if((e-=3)<0)break;o.push(r>>12|224,r>>6&63|128,r&63|128)}else if(r<1114112){if((e-=4)<0)break;o.push(r>>18|240,r>>12&63|128,r>>6&63|128,r&63|128)}else throw new Error("Invalid code point")}return o}function D0(t){let e=[];for(let r=0;r<t.length;++r)e.push(t.charCodeAt(r)&255);return e}function H0(t,e){let r,n,i,o=[];for(let a=0;a<t.length&&!((e-=2)<0);++a)r=t.charCodeAt(a),n=r>>8,i=r%256,o.push(i),o.push(n);return o}function Jc(t){return ma.toByteArray(L0(t))}function vi(t,e,r,n){let i;for(i=0;i<n&&!(i+r>=e.length||i>=t.length);++i)e[i+r]=t[i];return i}function ot(t,e){return t instanceof e||t!=null&&t.constructor!=null&&t.constructor.name!=null&&t.constructor.name===e.name}function _a(t){return t!==t}var U0=(function(){let t="0123456789abcdef",e=new Array(256);for(let r=0;r<16;++r){let n=r*16;for(let i=0;i<16;++i)e[n+i]=t[r]+t[i]}return e})();function Ot(t){return typeof BigInt>"u"?G0:t}function G0(){throw new Error("BigInt not supported")}});var ka=F((Ea,el)=>{var _i=xi(),at=_i.Buffer;function Qc(t,e){for(var r in t)e[r]=t[r]}at.from&&at.alloc&&at.allocUnsafe&&at.allocUnsafeSlow?el.exports=_i:(Qc(_i,Ea),Ea.Buffer=Qt);function Qt(t,e,r){return at(t,e,r)}Qt.prototype=Object.create(at.prototype);Qc(at,Qt);Qt.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return at(t,e,r)};Qt.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=at(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};Qt.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return at(t)};Qt.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return _i.SlowBuffer(t)}});var nl=F((Sa,rl)=>{var Ei=xi(),st=Ei.Buffer;function tl(t,e){for(var r in t)e[r]=t[r]}st.from&&st.alloc&&st.allocUnsafe&&st.allocUnsafeSlow?rl.exports=Ei:(tl(Ei,Sa),Sa.Buffer=er);function er(t,e,r){return st(t,e,r)}er.prototype=Object.create(st.prototype);tl(st,er);er.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return st(t,e,r)};er.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=st(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};er.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return st(t)};er.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Ei.SlowBuffer(t)}});var ol=F((PE,il)=>{var z0={}.toString;il.exports=Array.isArray||function(t){return z0.call(t)=="[object Array]"}});var Ar=F((NE,al)=>{"use strict";al.exports=TypeError});var Ca=F((FE,sl)=>{"use strict";sl.exports=Object});var ll=F(($E,cl)=>{"use strict";cl.exports=Error});var ul=F((ME,dl)=>{"use strict";dl.exports=EvalError});var hl=F((LE,fl)=>{"use strict";fl.exports=RangeError});var ml=F((DE,pl)=>{"use strict";pl.exports=ReferenceError});var Ta=F((HE,gl)=>{"use strict";gl.exports=SyntaxError});var yl=F((UE,wl)=>{"use strict";wl.exports=URIError});var vl=F((GE,bl)=>{"use strict";bl.exports=Math.abs});var _l=F((zE,xl)=>{"use strict";xl.exports=Math.floor});var kl=F((jE,El)=>{"use strict";El.exports=Math.max});var Cl=F((qE,Sl)=>{"use strict";Sl.exports=Math.min});var Al=F((WE,Tl)=>{"use strict";Tl.exports=Math.pow});var Rl=F((ZE,Il)=>{"use strict";Il.exports=Math.round});var Bl=F((VE,Ol)=>{"use strict";Ol.exports=Number.isNaN||function(e){return e!==e}});var Nl=F((KE,Pl)=>{"use strict";var j0=Bl();Pl.exports=function(e){return j0(e)||e===0?e:e<0?-1:1}});var $l=F((YE,Fl)=>{"use strict";Fl.exports=Object.getOwnPropertyDescriptor});var Ir=F((XE,Ml)=>{"use strict";var ki=$l();if(ki)try{ki([],"length")}catch{ki=null}Ml.exports=ki});var dn=F((JE,Ll)=>{"use strict";var Si=Object.defineProperty||!1;if(Si)try{Si({},"a",{value:1})}catch{Si=!1}Ll.exports=Si});var Aa=F((QE,Dl)=>{"use strict";Dl.exports=function(){if(typeof Symbol!="function"||typeof Object.getOwnPropertySymbols!="function")return!1;if(typeof Symbol.iterator=="symbol")return!0;var e={},r=Symbol("test"),n=Object(r);if(typeof r=="string"||Object.prototype.toString.call(r)!=="[object Symbol]"||Object.prototype.toString.call(n)!=="[object Symbol]")return!1;var i=42;e[r]=i;for(var o in e)return!1;if(typeof Object.keys=="function"&&Object.keys(e).length!==0||typeof Object.getOwnPropertyNames=="function"&&Object.getOwnPropertyNames(e).length!==0)return!1;var a=Object.getOwnPropertySymbols(e);if(a.length!==1||a[0]!==r||!Object.prototype.propertyIsEnumerable.call(e,r))return!1;if(typeof Object.getOwnPropertyDescriptor=="function"){var s=Object.getOwnPropertyDescriptor(e,r);if(s.value!==i||s.enumerable!==!0)return!1}return!0}});var Gl=F((e2,Ul)=>{"use strict";var Hl=typeof Symbol<"u"&&Symbol,q0=Aa();Ul.exports=function(){return typeof Hl!="function"||typeof Symbol!="function"||typeof Hl("foo")!="symbol"||typeof Symbol("bar")!="symbol"?!1:q0()}});var Ia=F((t2,zl)=>{"use strict";zl.exports=typeof Reflect<"u"&&Reflect.getPrototypeOf||null});var Ra=F((r2,jl)=>{"use strict";var W0=Ca();jl.exports=W0.getPrototypeOf||null});var Zl=F((n2,Wl)=>{"use strict";var Z0="Function.prototype.bind called on incompatible ",V0=Object.prototype.toString,K0=Math.max,Y0="[object Function]",ql=function(e,r){for(var n=[],i=0;i<e.length;i+=1)n[i]=e[i];for(var o=0;o<r.length;o+=1)n[o+e.length]=r[o];return n},X0=function(e,r){for(var n=[],i=r||0,o=0;i<e.length;i+=1,o+=1)n[o]=e[i];return n},J0=function(t,e){for(var r="",n=0;n<t.length;n+=1)r+=t[n],n+1<t.length&&(r+=e);return r};Wl.exports=function(e){var r=this;if(typeof r!="function"||V0.apply(r)!==Y0)throw new TypeError(Z0+r);for(var n=X0(arguments,1),i,o=function(){if(this instanceof i){var c=r.apply(this,ql(n,arguments));return Object(c)===c?c:this}return r.apply(e,ql(n,arguments))},a=K0(0,r.length-n.length),s=[],d=0;d<a;d++)s[d]="$"+d;if(i=Function("binder","return function ("+J0(s,",")+"){ return binder.apply(this,arguments); }")(o),r.prototype){var l=function(){};l.prototype=r.prototype,i.prototype=new l,l.prototype=null}return i}});var Rr=F((i2,Vl)=>{"use strict";var Q0=Zl();Vl.exports=Function.prototype.bind||Q0});var Ci=F((o2,Kl)=>{"use strict";Kl.exports=Function.prototype.call});var Ti=F((a2,Yl)=>{"use strict";Yl.exports=Function.prototype.apply});var Jl=F((s2,Xl)=>{"use strict";Xl.exports=typeof Reflect<"u"&&Reflect&&Reflect.apply});var Oa=F((c2,Ql)=>{"use strict";var ew=Rr(),tw=Ti(),rw=Ci(),nw=Jl();Ql.exports=nw||ew.call(rw,tw)});var Ai=F((l2,ed)=>{"use strict";var iw=Rr(),ow=Ar(),aw=Ci(),sw=Oa();ed.exports=function(e){if(e.length<1||typeof e[0]!="function")throw new ow("a function is required");return sw(iw,aw,e)}});var ad=F((d2,od)=>{"use strict";var cw=Ai(),td=Ir(),nd;try{nd=[].__proto__===Array.prototype}catch(t){if(!t||typeof t!="object"||!("code"in t)||t.code!=="ERR_PROTO_ACCESS")throw t}var Ba=!!nd&&td&&td(Object.prototype,"__proto__"),id=Object,rd=id.getPrototypeOf;od.exports=Ba&&typeof Ba.get=="function"?cw([Ba.get]):typeof rd=="function"?function(e){return rd(e==null?e:id(e))}:!1});var Pa=F((u2,dd)=>{"use strict";var sd=Ia(),cd=Ra(),ld=ad();dd.exports=sd?function(e){return sd(e)}:cd?function(e){if(!e||typeof e!="object"&&typeof e!="function")throw new TypeError("getProto: not an object");return cd(e)}:ld?function(e){return ld(e)}:null});var fd=F((f2,ud)=>{"use strict";var lw=Function.prototype.call,dw=Object.prototype.hasOwnProperty,uw=Rr();ud.exports=uw.call(lw,dw)});var $a=F((h2,yd)=>{"use strict";var j,fw=Ca(),hw=ll(),pw=ul(),mw=hl(),gw=ml(),Nr=Ta(),Pr=Ar(),ww=yl(),yw=vl(),bw=_l(),vw=kl(),xw=Cl(),_w=Al(),Ew=Rl(),kw=Nl(),gd=Function,Na=function(t){try{return gd('"use strict"; return ('+t+").constructor;")()}catch{}},un=Ir(),Sw=dn(),Fa=function(){throw new Pr},Cw=un?(function(){try{return arguments.callee,Fa}catch{try{return un(arguments,"callee").get}catch{return Fa}}})():Fa,Or=Gl()(),ge=Pa(),Tw=Ra(),Aw=Ia(),wd=Ti(),fn=Ci(),Br={},Iw=typeof Uint8Array>"u"||!ge?j:ge(Uint8Array),tr={__proto__:null,"%AggregateError%":typeof AggregateError>"u"?j:AggregateError,"%Array%":Array,"%ArrayBuffer%":typeof ArrayBuffer>"u"?j:ArrayBuffer,"%ArrayIteratorPrototype%":Or&&ge?ge([][Symbol.iterator]()):j,"%AsyncFromSyncIteratorPrototype%":j,"%AsyncFunction%":Br,"%AsyncGenerator%":Br,"%AsyncGeneratorFunction%":Br,"%AsyncIteratorPrototype%":Br,"%Atomics%":typeof Atomics>"u"?j:Atomics,"%BigInt%":typeof BigInt>"u"?j:BigInt,"%BigInt64Array%":typeof BigInt64Array>"u"?j:BigInt64Array,"%BigUint64Array%":typeof BigUint64Array>"u"?j:BigUint64Array,"%Boolean%":Boolean,"%DataView%":typeof DataView>"u"?j:DataView,"%Date%":Date,"%decodeURI%":decodeURI,"%decodeURIComponent%":decodeURIComponent,"%encodeURI%":encodeURI,"%encodeURIComponent%":encodeURIComponent,"%Error%":hw,"%eval%":eval,"%EvalError%":pw,"%Float16Array%":typeof Float16Array>"u"?j:Float16Array,"%Float32Array%":typeof Float32Array>"u"?j:Float32Array,"%Float64Array%":typeof Float64Array>"u"?j:Float64Array,"%FinalizationRegistry%":typeof FinalizationRegistry>"u"?j:FinalizationRegistry,"%Function%":gd,"%GeneratorFunction%":Br,"%Int8Array%":typeof Int8Array>"u"?j:Int8Array,"%Int16Array%":typeof Int16Array>"u"?j:Int16Array,"%Int32Array%":typeof Int32Array>"u"?j:Int32Array,"%isFinite%":isFinite,"%isNaN%":isNaN,"%IteratorPrototype%":Or&&ge?ge(ge([][Symbol.iterator]())):j,"%JSON%":typeof JSON=="object"?JSON:j,"%Map%":typeof Map>"u"?j:Map,"%MapIteratorPrototype%":typeof Map>"u"||!Or||!ge?j:ge(new Map()[Symbol.iterator]()),"%Math%":Math,"%Number%":Number,"%Object%":fw,"%Object.getOwnPropertyDescriptor%":un,"%parseFloat%":parseFloat,"%parseInt%":parseInt,"%Promise%":typeof Promise>"u"?j:Promise,"%Proxy%":typeof Proxy>"u"?j:Proxy,"%RangeError%":mw,"%ReferenceError%":gw,"%Reflect%":typeof Reflect>"u"?j:Reflect,"%RegExp%":RegExp,"%Set%":typeof Set>"u"?j:Set,"%SetIteratorPrototype%":typeof Set>"u"||!Or||!ge?j:ge(new Set()[Symbol.iterator]()),"%SharedArrayBuffer%":typeof SharedArrayBuffer>"u"?j:SharedArrayBuffer,"%String%":String,"%StringIteratorPrototype%":Or&&ge?ge(""[Symbol.iterator]()):j,"%Symbol%":Or?Symbol:j,"%SyntaxError%":Nr,"%ThrowTypeError%":Cw,"%TypedArray%":Iw,"%TypeError%":Pr,"%Uint8Array%":typeof Uint8Array>"u"?j:Uint8Array,"%Uint8ClampedArray%":typeof Uint8ClampedArray>"u"?j:Uint8ClampedArray,"%Uint16Array%":typeof Uint16Array>"u"?j:Uint16Array,"%Uint32Array%":typeof Uint32Array>"u"?j:Uint32Array,"%URIError%":ww,"%WeakMap%":typeof WeakMap>"u"?j:WeakMap,"%WeakRef%":typeof WeakRef>"u"?j:WeakRef,"%WeakSet%":typeof WeakSet>"u"?j:WeakSet,"%Function.prototype.call%":fn,"%Function.prototype.apply%":wd,"%Object.defineProperty%":Sw,"%Object.getPrototypeOf%":Tw,"%Math.abs%":yw,"%Math.floor%":bw,"%Math.max%":vw,"%Math.min%":xw,"%Math.pow%":_w,"%Math.round%":Ew,"%Math.sign%":kw,"%Reflect.getPrototypeOf%":Aw};if(ge)try{null.error}catch(t){hd=ge(ge(t)),tr["%Error.prototype%"]=hd}var hd,Rw=function t(e){var r;if(e==="%AsyncFunction%")r=Na("async function () {}");else if(e==="%GeneratorFunction%")r=Na("function* () {}");else if(e==="%AsyncGeneratorFunction%")r=Na("async function* () {}");else if(e==="%AsyncGenerator%"){var n=t("%AsyncGeneratorFunction%");n&&(r=n.prototype)}else if(e==="%AsyncIteratorPrototype%"){var i=t("%AsyncGenerator%");i&&ge&&(r=ge(i.prototype))}return tr[e]=r,r},pd={__proto__:null,"%ArrayBufferPrototype%":["ArrayBuffer","prototype"],"%ArrayPrototype%":["Array","prototype"],"%ArrayProto_entries%":["Array","prototype","entries"],"%ArrayProto_forEach%":["Array","prototype","forEach"],"%ArrayProto_keys%":["Array","prototype","keys"],"%ArrayProto_values%":["Array","prototype","values"],"%AsyncFunctionPrototype%":["AsyncFunction","prototype"],"%AsyncGenerator%":["AsyncGeneratorFunction","prototype"],"%AsyncGeneratorPrototype%":["AsyncGeneratorFunction","prototype","prototype"],"%BooleanPrototype%":["Boolean","prototype"],"%DataViewPrototype%":["DataView","prototype"],"%DatePrototype%":["Date","prototype"],"%ErrorPrototype%":["Error","prototype"],"%EvalErrorPrototype%":["EvalError","prototype"],"%Float32ArrayPrototype%":["Float32Array","prototype"],"%Float64ArrayPrototype%":["Float64Array","prototype"],"%FunctionPrototype%":["Function","prototype"],"%Generator%":["GeneratorFunction","prototype"],"%GeneratorPrototype%":["GeneratorFunction","prototype","prototype"],"%Int8ArrayPrototype%":["Int8Array","prototype"],"%Int16ArrayPrototype%":["Int16Array","prototype"],"%Int32ArrayPrototype%":["Int32Array","prototype"],"%JSONParse%":["JSON","parse"],"%JSONStringify%":["JSON","stringify"],"%MapPrototype%":["Map","prototype"],"%NumberPrototype%":["Number","prototype"],"%ObjectPrototype%":["Object","prototype"],"%ObjProto_toString%":["Object","prototype","toString"],"%ObjProto_valueOf%":["Object","prototype","valueOf"],"%PromisePrototype%":["Promise","prototype"],"%PromiseProto_then%":["Promise","prototype","then"],"%Promise_all%":["Promise","all"],"%Promise_reject%":["Promise","reject"],"%Promise_resolve%":["Promise","resolve"],"%RangeErrorPrototype%":["RangeError","prototype"],"%ReferenceErrorPrototype%":["ReferenceError","prototype"],"%RegExpPrototype%":["RegExp","prototype"],"%SetPrototype%":["Set","prototype"],"%SharedArrayBufferPrototype%":["SharedArrayBuffer","prototype"],"%StringPrototype%":["String","prototype"],"%SymbolPrototype%":["Symbol","prototype"],"%SyntaxErrorPrototype%":["SyntaxError","prototype"],"%TypedArrayPrototype%":["TypedArray","prototype"],"%TypeErrorPrototype%":["TypeError","prototype"],"%Uint8ArrayPrototype%":["Uint8Array","prototype"],"%Uint8ClampedArrayPrototype%":["Uint8ClampedArray","prototype"],"%Uint16ArrayPrototype%":["Uint16Array","prototype"],"%Uint32ArrayPrototype%":["Uint32Array","prototype"],"%URIErrorPrototype%":["URIError","prototype"],"%WeakMapPrototype%":["WeakMap","prototype"],"%WeakSetPrototype%":["WeakSet","prototype"]},hn=Rr(),Ii=fd(),Ow=hn.call(fn,Array.prototype.concat),Bw=hn.call(wd,Array.prototype.splice),md=hn.call(fn,String.prototype.replace),Ri=hn.call(fn,String.prototype.slice),Pw=hn.call(fn,RegExp.prototype.exec),Nw=/[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,Fw=/\\(\\)?/g,$w=function(e){var r=Ri(e,0,1),n=Ri(e,-1);if(r==="%"&&n!=="%")throw new Nr("invalid intrinsic syntax, expected closing `%`");if(n==="%"&&r!=="%")throw new Nr("invalid intrinsic syntax, expected opening `%`");var i=[];return md(e,Nw,function(o,a,s,d){i[i.length]=s?md(d,Fw,"$1"):a||o}),i},Mw=function(e,r){var n=e,i;if(Ii(pd,n)&&(i=pd[n],n="%"+i[0]+"%"),Ii(tr,n)){var o=tr[n];if(o===Br&&(o=Rw(n)),typeof o>"u"&&!r)throw new Pr("intrinsic "+e+" exists, but is not available. Please file an issue!");return{alias:i,name:n,value:o}}throw new Nr("intrinsic "+e+" does not exist!")};yd.exports=function(e,r){if(typeof e!="string"||e.length===0)throw new Pr("intrinsic name must be a non-empty string");if(arguments.length>1&&typeof r!="boolean")throw new Pr('"allowMissing" argument must be a boolean');if(Pw(/^%?[^%]*%?$/,e)===null)throw new Nr("`%` may not be present anywhere but at the beginning and end of the intrinsic name");var n=$w(e),i=n.length>0?n[0]:"",o=Mw("%"+i+"%",r),a=o.name,s=o.value,d=!1,l=o.alias;l&&(i=l[0],Bw(n,Ow([0,1],l)));for(var c=1,u=!0;c<n.length;c+=1){var f=n[c],h=Ri(f,0,1),p=Ri(f,-1);if((h==='"'||h==="'"||h==="`"||p==='"'||p==="'"||p==="`")&&h!==p)throw new Nr("property names with quotes must have matching quotes");if((f==="constructor"||!u)&&(d=!0),i+="."+f,a="%"+i+"%",Ii(tr,a))s=tr[a];else if(s!=null){if(!(f in s)){if(!r)throw new Pr("base intrinsic for "+e+" exists, but the property is not available.");return}if(un&&c+1>=n.length){var m=un(s,f);u=!!m,u&&"get"in m&&!("originalValue"in m.get)?s=m.get:s=s[f]}else u=Ii(s,f),s=s[f];u&&!d&&(tr[a]=s)}}return s}});var Ma=F((p2,xd)=>{"use strict";var bd=$a(),vd=Ai(),Lw=vd([bd("%String.prototype.indexOf%")]);xd.exports=function(e,r){var n=bd(e,!!r);return typeof n=="function"&&Lw(e,".prototype.")>-1?vd([n]):n}});var Sd=F((m2,kd)=>{"use strict";var Ed=Function.prototype.toString,Fr=typeof Reflect=="object"&&Reflect!==null&&Reflect.apply,Da,Oi;if(typeof Fr=="function"&&typeof Object.defineProperty=="function")try{Da=Object.defineProperty({},"length",{get:function(){throw Oi}}),Oi={},Fr(function(){throw 42},null,Da)}catch(t){t!==Oi&&(Fr=null)}else Fr=null;var Dw=/^\s*class\b/,Ha=function(e){try{var r=Ed.call(e);return Dw.test(r)}catch{return!1}},La=function(e){try{return Ha(e)?!1:(Ed.call(e),!0)}catch{return!1}},Bi=Object.prototype.toString,Hw="[object Object]",Uw="[object Function]",Gw="[object GeneratorFunction]",zw="[object HTMLAllCollection]",jw="[object HTML document.all class]",qw="[object HTMLCollection]",Ww=typeof Symbol=="function"&&!!Symbol.toStringTag,Zw=!(0 in[,]),Ua=function(){return!1};typeof document=="object"&&(_d=document.all,Bi.call(_d)===Bi.call(document.all)&&(Ua=function(e){if((Zw||!e)&&(typeof e>"u"||typeof e=="object"))try{var r=Bi.call(e);return(r===zw||r===jw||r===qw||r===Hw)&&e("")==null}catch{}return!1}));var _d;kd.exports=Fr?function(e){if(Ua(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;try{Fr(e,null,Da)}catch(r){if(r!==Oi)return!1}return!Ha(e)&&La(e)}:function(e){if(Ua(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;if(Ww)return La(e);if(Ha(e))return!1;var r=Bi.call(e);return r!==Uw&&r!==Gw&&!/^\[object HTML/.test(r)?!1:La(e)}});var Ad=F((g2,Td)=>{"use strict";var Vw=Sd(),Kw=Object.prototype.toString,Cd=Object.prototype.hasOwnProperty,Yw=function(e,r,n){for(var i=0,o=e.length;i<o;i++)Cd.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))},Xw=function(e,r,n){for(var i=0,o=e.length;i<o;i++)n==null?r(e.charAt(i),i,e):r.call(n,e.charAt(i),i,e)},Jw=function(e,r,n){for(var i in e)Cd.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))};function Qw(t){return Kw.call(t)==="[object Array]"}Td.exports=function(e,r,n){if(!Vw(r))throw new TypeError("iterator must be a function");var i;arguments.length>=3&&(i=n),Qw(e)?Yw(e,r,i):typeof e=="string"?Xw(e,r,i):Jw(e,r,i)}});var Rd=F((w2,Id)=>{"use strict";Id.exports=["Float16Array","Float32Array","Float64Array","Int8Array","Int16Array","Int32Array","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array"]});var Bd=F((y2,Od)=>{"use strict";var Ga=Rd(),ey=typeof globalThis>"u"?global:globalThis;Od.exports=function(){for(var e=[],r=0;r<Ga.length;r++)typeof ey[Ga[r]]=="function"&&(e[e.length]=Ga[r]);return e}});var $d=F((b2,Fd)=>{"use strict";var Pd=dn(),ty=Ta(),$r=Ar(),Nd=Ir();Fd.exports=function(e,r,n){if(!e||typeof e!="object"&&typeof e!="function")throw new $r("`obj` must be an object or a function`");if(typeof r!="string"&&typeof r!="symbol")throw new $r("`property` must be a string or a symbol`");if(arguments.length>3&&typeof arguments[3]!="boolean"&&arguments[3]!==null)throw new $r("`nonEnumerable`, if provided, must be a boolean or null");if(arguments.length>4&&typeof arguments[4]!="boolean"&&arguments[4]!==null)throw new $r("`nonWritable`, if provided, must be a boolean or null");if(arguments.length>5&&typeof arguments[5]!="boolean"&&arguments[5]!==null)throw new $r("`nonConfigurable`, if provided, must be a boolean or null");if(arguments.length>6&&typeof arguments[6]!="boolean")throw new $r("`loose`, if provided, must be a boolean");var i=arguments.length>3?arguments[3]:null,o=arguments.length>4?arguments[4]:null,a=arguments.length>5?arguments[5]:null,s=arguments.length>6?arguments[6]:!1,d=!!Nd&&Nd(e,r);if(Pd)Pd(e,r,{configurable:a===null&&d?d.configurable:!a,enumerable:i===null&&d?d.enumerable:!i,value:n,writable:o===null&&d?d.writable:!o});else if(s||!i&&!o&&!a)e[r]=n;else throw new ty("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.")}});var Dd=F((v2,Ld)=>{"use strict";var za=dn(),Md=function(){return!!za};Md.hasArrayLengthDefineBug=function(){if(!za)return null;try{return za([],"length",{value:1}).length!==1}catch{return!0}};Ld.exports=Md});var jd=F((x2,zd)=>{"use strict";var ry=$a(),Hd=$d(),ny=Dd()(),Ud=Ir(),Gd=Ar(),iy=ry("%Math.floor%");zd.exports=function(e,r){if(typeof e!="function")throw new Gd("`fn` is not a function");if(typeof r!="number"||r<0||r>4294967295||iy(r)!==r)throw new Gd("`length` must be a positive 32-bit integer");var n=arguments.length>2&&!!arguments[2],i=!0,o=!0;if("length"in e&&Ud){var a=Ud(e,"length");a&&!a.configurable&&(i=!1),a&&!a.writable&&(o=!1)}return(i||o||!n)&&(ny?Hd(e,"length",r,!0,!0):Hd(e,"length",r)),e}});var Wd=F((_2,qd)=>{"use strict";var oy=Rr(),ay=Ti(),sy=Oa();qd.exports=function(){return sy(oy,ay,arguments)}});var Kd=F((E2,Pi)=>{"use strict";var cy=jd(),Zd=dn(),ly=Ai(),Vd=Wd();Pi.exports=function(e){var r=ly(arguments),n=1+e.length-(arguments.length-1);return cy(r,n>0?n:0,!0)};Zd?Zd(Pi.exports,"apply",{value:Vd}):Pi.exports.apply=Vd});var Xd=F((k2,Yd)=>{"use strict";var dy=Aa();Yd.exports=function(){return dy()&&!!Symbol.toStringTag}});var ru=F((S2,tu)=>{"use strict";var $i=Ad(),uy=Bd(),Jd=Kd(),qa=Ma(),Fi=Ir(),Ni=Pa(),fy=qa("Object.prototype.toString"),eu=Xd()(),Qd=typeof globalThis>"u"?global:globalThis,ja=uy(),Wa=qa("String.prototype.slice"),hy=qa("Array.prototype.indexOf",!0)||function(e,r){for(var n=0;n<e.length;n+=1)if(e[n]===r)return n;return-1},Mi={__proto__:null};eu&&Fi&&Ni?$i(ja,function(t){var e=new Qd[t];if(Symbol.toStringTag in e&&Ni){var r=Ni(e),n=Fi(r,Symbol.toStringTag);if(!n&&r){var i=Ni(r);n=Fi(i,Symbol.toStringTag)}if(n&&n.get){var o=Jd(n.get);Mi["$"+t]=o}}}):$i(ja,function(t){var e=new Qd[t],r=e.slice||e.set;if(r){var n=Jd(r);Mi["$"+t]=n}});function py(t){var e=!1;return $i(Mi,function(r,n){if(!e)try{"$"+r(t)===n&&(e=Wa(n,1))}catch{}}),e}function my(t){var e=!1;return $i(Mi,function(r,n){if(!e)try{r(t),e=Wa(n,1)}catch{}}),e}function gy(t){return hy(ja,t)>-1}tu.exports=function(e){if(!e||typeof e!="object")return!1;if(!eu){var r=Wa(fy(e),8,-1);return gy(r)?r:r!=="Object"?!1:my(e)}return Fi?py(e):null}});var iu=F((C2,nu)=>{"use strict";var wy=ru();nu.exports=function(e){return!!wy(e)}});var au=F((T2,ou)=>{"use strict";var yy=Ar(),by=Ma(),vy=by("TypedArray.prototype.buffer",!0),xy=iu();ou.exports=vy||function(e){if(!xy(e))throw new yy("Not a Typed Array");return e.buffer}});var lu=F((A2,cu)=>{"use strict";var Ve=nl().Buffer,_y=ol(),Ey=au(),ky=ArrayBuffer.isView||function(e){try{return Ey(e),!0}catch{return!1}},Sy=typeof Uint8Array<"u",su=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",Cy=su&&(Ve.prototype instanceof Uint8Array||Ve.TYPED_ARRAY_SUPPORT);cu.exports=function(e,r){if(Ve.isBuffer(e))return e.constructor&&!("isBuffer"in e)?Ve.from(e):e;if(typeof e=="string")return Ve.from(e,r);if(su&&ky(e)){if(e.byteLength===0)return Ve.alloc(0);if(Cy){var n=Ve.from(e.buffer,e.byteOffset,e.byteLength);if(n.byteLength===e.byteLength)return n}var i=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),o=Ve.from(i);if(o.length===e.byteLength)return o}if(Sy&&e instanceof Uint8Array)return Ve.from(e);var a=_y(e);if(a)for(var s=0;s<e.length;s+=1){var d=e[s];if(typeof d!="number"||d<0||d>255||~~d!==d)throw new RangeError("Array items must be numbers in the range 0-255.")}if(a||Ve.isBuffer(e)&&e.constructor&&typeof e.constructor.isBuffer=="function"&&e.constructor.isBuffer(e))return Ve.from(e);throw new TypeError('The "data" argument must be a string, an Array, a Buffer, a Uint8Array, or a DataView.')}});var uu=F((I2,du)=>{"use strict";var Ty=ka().Buffer,Ay=lu();function Li(t,e){this._block=Ty.alloc(t),this._finalSize=e,this._blockSize=t,this._len=0}Li.prototype.update=function(t,e){t=Ay(t,e||"utf8");for(var r=this._block,n=this._blockSize,i=t.length,o=this._len,a=0;a<i;){for(var s=o%n,d=Math.min(i-a,n-s),l=0;l<d;l++)r[s+l]=t[a+l];o+=d,a+=d,o%n===0&&this._update(r)}return this._len+=i,this};Li.prototype.digest=function(t){var e=this._len%this._blockSize;this._block[e]=128,this._block.fill(0,e+1),e>=this._finalSize&&(this._update(this._block),this._block.fill(0));var r=this._len*8;if(r<=4294967295)this._block.writeUInt32BE(r,this._blockSize-4);else{var n=(r&4294967295)>>>0,i=(r-n)/4294967296;this._block.writeUInt32BE(i,this._blockSize-8),this._block.writeUInt32BE(n,this._blockSize-4)}this._update(this._block);var o=this._hash();return t?o.toString(t):o};Li.prototype._update=function(){throw new Error("_update must be implemented by subclass")};du.exports=Li});var pu=F((R2,hu)=>{"use strict";var Iy=Bc(),fu=uu(),Ry=ka().Buffer,Oy=[1518500249,1859775393,-1894007588,-899497514],By=new Array(80);function pn(){this.init(),this._w=By,fu.call(this,64,56)}Iy(pn,fu);pn.prototype.init=function(){return this._a=1732584193,this._b=4023233417,this._c=2562383102,this._d=271733878,this._e=3285377520,this};function Py(t){return t<<1|t>>>31}function Ny(t){return t<<5|t>>>27}function Fy(t){return t<<30|t>>>2}function $y(t,e,r,n){return t===0?e&r|~e&n:t===2?e&r|e&n|r&n:e^r^n}pn.prototype._update=function(t){for(var e=this._w,r=this._a|0,n=this._b|0,i=this._c|0,o=this._d|0,a=this._e|0,s=0;s<16;++s)e[s]=t.readInt32BE(s*4);for(;s<80;++s)e[s]=Py(e[s-3]^e[s-8]^e[s-14]^e[s-16]);for(var d=0;d<80;++d){var l=~~(d/20),c=Ny(r)+$y(l,n,i,o)+a+e[d]+Oy[l]|0;a=o,o=i,i=Fy(n),n=r,r=c}this._a=r+this._a|0,this._b=n+this._b|0,this._c=i+this._c|0,this._d=o+this._d|0,this._e=a+this._e|0};pn.prototype._hash=function(){var t=Ry.allocUnsafe(20);return t.writeInt32BE(this._a|0,0),t.writeInt32BE(this._b|0,4),t.writeInt32BE(this._c|0,8),t.writeInt32BE(this._d|0,12),t.writeInt32BE(this._e|0,16),t};hu.exports=pn});var gu=F((O2,mu)=>{"use strict";var Me=function(t){if(t=t||{},this.Promise=t.Promise||Promise,this.queues=Object.create(null),this.domainReentrant=t.domainReentrant||!1,this.domainReentrant){if(typeof process>"u"||typeof process.domain>"u")throw new Error("Domain-reentrant locks require `process.domain` to exist. Please flip `opts.domainReentrant = false`, use a NodeJS version that still implements Domain, or install a browser polyfill.");this.domains=Object.create(null)}this.timeout=t.timeout||Me.DEFAULT_TIMEOUT,this.maxOccupationTime=t.maxOccupationTime||Me.DEFAULT_MAX_OCCUPATION_TIME,this.maxExecutionTime=t.maxExecutionTime||Me.DEFAULT_MAX_EXECUTION_TIME,t.maxPending===1/0||Number.isInteger(t.maxPending)&&t.maxPending>=0?this.maxPending=t.maxPending:this.maxPending=Me.DEFAULT_MAX_PENDING};Me.DEFAULT_TIMEOUT=0;Me.DEFAULT_MAX_OCCUPATION_TIME=0;Me.DEFAULT_MAX_EXECUTION_TIME=0;Me.DEFAULT_MAX_PENDING=1e3;Me.prototype.acquire=function(t,e,r,n){if(Array.isArray(t))return this._acquireBatch(t,e,r,n);if(typeof e!="function")throw new Error("You must pass a function to execute");var i=null,o=null,a=null;typeof r!="function"&&(n=r,r=null,a=new this.Promise(function(v,E){i=v,o=E})),n=n||{};var s=!1,d=null,l=null,c=null,u=this,f=function(v,E,C){l&&(clearTimeout(l),l=null),c&&(clearTimeout(c),c=null),v&&(u.queues[t]&&u.queues[t].length===0&&delete u.queues[t],u.domainReentrant&&delete u.domains[t]),s||(a?E?o(E):i(C):typeof r=="function"&&r(E,C),s=!0),v&&u.queues[t]&&u.queues[t].length>0&&u.queues[t].shift()()},h=function(v){if(s)return f(v);d&&(clearTimeout(d),d=null),u.domainReentrant&&v&&(u.domains[t]=process.domain);var E=n.maxExecutionTime||u.maxExecutionTime;if(E&&(c=setTimeout(function(){u.queues[t]&&f(v,new Error("Maximum execution time is exceeded "+t))},E)),e.length===1){var C=!1;try{e(function(S,I){C||(C=!0,f(v,S,I))})}catch(S){C||(C=!0,f(v,S))}}else u._promiseTry(function(){return e()}).then(function(S){f(v,void 0,S)},function(S){f(v,S)})};u.domainReentrant&&process.domain&&(h=process.domain.bind(h));var p=n.maxPending||u.maxPending;if(!u.queues[t])u.queues[t]=[],h(!0);else if(u.domainReentrant&&process.domain&&process.domain===u.domains[t])h(!1);else if(u.queues[t].length>=p)f(!1,new Error("Too many pending tasks in queue "+t));else{var m=function(){h(!0)};n.skipQueue?u.queues[t].unshift(m):u.queues[t].push(m);var y=n.timeout||u.timeout;y&&(d=setTimeout(function(){d=null,f(!1,new Error("async-lock timed out in queue "+t))},y))}var g=n.maxOccupationTime||u.maxOccupationTime;if(g&&(l=setTimeout(function(){u.queues[t]&&f(!1,new Error("Maximum occupation time is exceeded in queue "+t))},g)),a)return a};Me.prototype._acquireBatch=function(t,e,r,n){typeof r!="function"&&(n=r,r=null);var i=this,o=function(s,d){return function(l){i.acquire(s,d,l,n)}},a=t.reduceRight(function(s,d){return o(d,s)},e);if(typeof r=="function")a(r);else return new this.Promise(function(s,d){a.length===1?a(function(l,c){l?d(l):s(c)}):s(a())})};Me.prototype.isBusy=function(t){return t?!!this.queues[t]:Object.keys(this.queues).length>0};Me.prototype._promiseTry=function(t){try{return this.Promise.resolve(t())}catch(e){return this.Promise.reject(e)}};mu.exports=Me});var yu=F((B2,wu)=>{"use strict";wu.exports=gu()});var vu=F((P2,bu)=>{"use strict";function My(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ct(t,e,r){return e=e instanceof RegExp?e:new RegExp(My(e),"g"),t.replace(e,r)}var Ly={clean:function(e){if(typeof e!="string")throw new Error("Expected a string, received: "+e);return e=ct(e,"./","/"),e=ct(e,"..","."),e=ct(e," ","-"),e=ct(e,/^[~^:?*\\\-]/g,""),e=ct(e,/[~^:?*\\]/g,"-"),e=ct(e,/[~^:?*\\\-]$/g,""),e=ct(e,"@{","-"),e=ct(e,/\.$/g,""),e=ct(e,/\/$/g,""),e=ct(e,/\.lock$/g,""),e}};bu.exports=Ly});var _u=F(Za=>{var xu;(function(t){typeof DO_NOT_EXPORT_CRC>"u"?typeof Za=="object"?t(Za):typeof define=="function"&&define.amd?define(function(){var e={};return t(e),e}):t(xu={}):t(xu={})})(function(t){t.version="1.2.2";function e(){for(var b=0,x=new Array(256),w=0;w!=256;++w)b=w,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,x[w]=b;return typeof Int32Array<"u"?new Int32Array(x):x}var r=e();function n(b){var x=0,w=0,_=0,T=typeof Int32Array<"u"?new Int32Array(4096):new Array(4096);for(_=0;_!=256;++_)T[_]=b[_];for(_=0;_!=256;++_)for(w=b[_],x=256+_;x<4096;x+=256)w=T[x]=w>>>8^b[w&255];var A=[];for(_=1;_!=16;++_)A[_-1]=typeof Int32Array<"u"?T.subarray(_*256,_*256+256):T.slice(_*256,_*256+256);return A}var i=n(r),o=i[0],a=i[1],s=i[2],d=i[3],l=i[4],c=i[5],u=i[6],f=i[7],h=i[8],p=i[9],m=i[10],y=i[11],g=i[12],v=i[13],E=i[14];function C(b,x){for(var w=x^-1,_=0,T=b.length;_<T;)w=w>>>8^r[(w^b.charCodeAt(_++))&255];return~w}function S(b,x){for(var w=x^-1,_=b.length-15,T=0;T<_;)w=E[b[T++]^w&255]^v[b[T++]^w>>8&255]^g[b[T++]^w>>16&255]^y[b[T++]^w>>>24]^m[b[T++]]^p[b[T++]]^h[b[T++]]^f[b[T++]]^u[b[T++]]^c[b[T++]]^l[b[T++]]^d[b[T++]]^s[b[T++]]^a[b[T++]]^o[b[T++]]^r[b[T++]];for(_+=15;T<_;)w=w>>>8^r[(w^b[T++])&255];return~w}function I(b,x){for(var w=x^-1,_=0,T=b.length,A=0,O=0;_<T;)A=b.charCodeAt(_++),A<128?w=w>>>8^r[(w^A)&255]:A<2048?(w=w>>>8^r[(w^(192|A>>6&31))&255],w=w>>>8^r[(w^(128|A&63))&255]):A>=55296&&A<57344?(A=(A&1023)+64,O=b.charCodeAt(_++)&1023,w=w>>>8^r[(w^(240|A>>8&7))&255],w=w>>>8^r[(w^(128|A>>2&63))&255],w=w>>>8^r[(w^(128|O>>6&15|(A&3)<<4))&255],w=w>>>8^r[(w^(128|O&63))&255]):(w=w>>>8^r[(w^(224|A>>12&15))&255],w=w>>>8^r[(w^(128|A>>6&63))&255],w=w>>>8^r[(w^(128|A&63))&255]);return~w}t.table=r,t.bstr=C,t.buf=S,t.str=I})});var vt=F(Se=>{"use strict";var Dy=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";function Hy(t,e){return Object.prototype.hasOwnProperty.call(t,e)}Se.assign=function(t){for(var e=Array.prototype.slice.call(arguments,1);e.length;){var r=e.shift();if(r){if(typeof r!="object")throw new TypeError(r+"must be non-object");for(var n in r)Hy(r,n)&&(t[n]=r[n])}}return t};Se.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var Uy={arraySet:function(t,e,r,n,i){if(e.subarray&&t.subarray){t.set(e.subarray(r,r+n),i);return}for(var o=0;o<n;o++)t[i+o]=e[r+o]},flattenChunks:function(t){var e,r,n,i,o,a;for(n=0,e=0,r=t.length;e<r;e++)n+=t[e].length;for(a=new Uint8Array(n),i=0,e=0,r=t.length;e<r;e++)o=t[e],a.set(o,i),i+=o.length;return a}},Gy={arraySet:function(t,e,r,n,i){for(var o=0;o<n;o++)t[i+o]=e[r+o]},flattenChunks:function(t){return[].concat.apply([],t)}};Se.setTyped=function(t){t?(Se.Buf8=Uint8Array,Se.Buf16=Uint16Array,Se.Buf32=Int32Array,Se.assign(Se,Uy)):(Se.Buf8=Array,Se.Buf16=Array,Se.Buf32=Array,Se.assign(Se,Gy))};Se.setTyped(Dy)});var qu=F(Dr=>{"use strict";var zy=vt(),jy=4,Eu=0,ku=1,qy=2;function Lr(t){for(var e=t.length;--e>=0;)t[e]=0}var Wy=0,Ru=1,Zy=2,Vy=3,Ky=258,es=29,vn=256,gn=vn+1+es,Mr=30,ts=19,Ou=2*gn+1,rr=15,Va=16,Yy=7,rs=256,Bu=16,Pu=17,Nu=18,Ja=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],Di=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],Xy=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],Fu=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Jy=512,xt=new Array((gn+2)*2);Lr(xt);var mn=new Array(Mr*2);Lr(mn);var wn=new Array(Jy);Lr(wn);var yn=new Array(Ky-Vy+1);Lr(yn);var ns=new Array(es);Lr(ns);var Hi=new Array(Mr);Lr(Hi);function Ka(t,e,r,n,i){this.static_tree=t,this.extra_bits=e,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=t&&t.length}var $u,Mu,Lu;function Ya(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function Du(t){return t<256?wn[t]:wn[256+(t>>>7)]}function bn(t,e){t.pending_buf[t.pending++]=e&255,t.pending_buf[t.pending++]=e>>>8&255}function Re(t,e,r){t.bi_valid>Va-r?(t.bi_buf|=e<<t.bi_valid&65535,bn(t,t.bi_buf),t.bi_buf=e>>Va-t.bi_valid,t.bi_valid+=r-Va):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=r)}function lt(t,e,r){Re(t,r[e*2],r[e*2+1])}function Hu(t,e){var r=0;do r|=t&1,t>>>=1,r<<=1;while(--e>0);return r>>>1}function Qy(t){t.bi_valid===16?(bn(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=t.bi_buf&255,t.bi_buf>>=8,t.bi_valid-=8)}function eb(t,e){var r=e.dyn_tree,n=e.max_code,i=e.stat_desc.static_tree,o=e.stat_desc.has_stree,a=e.stat_desc.extra_bits,s=e.stat_desc.extra_base,d=e.stat_desc.max_length,l,c,u,f,h,p,m=0;for(f=0;f<=rr;f++)t.bl_count[f]=0;for(r[t.heap[t.heap_max]*2+1]=0,l=t.heap_max+1;l<Ou;l++)c=t.heap[l],f=r[r[c*2+1]*2+1]+1,f>d&&(f=d,m++),r[c*2+1]=f,!(c>n)&&(t.bl_count[f]++,h=0,c>=s&&(h=a[c-s]),p=r[c*2],t.opt_len+=p*(f+h),o&&(t.static_len+=p*(i[c*2+1]+h)));if(m!==0){do{for(f=d-1;t.bl_count[f]===0;)f--;t.bl_count[f]--,t.bl_count[f+1]+=2,t.bl_count[d]--,m-=2}while(m>0);for(f=d;f!==0;f--)for(c=t.bl_count[f];c!==0;)u=t.heap[--l],!(u>n)&&(r[u*2+1]!==f&&(t.opt_len+=(f-r[u*2+1])*r[u*2],r[u*2+1]=f),c--)}}function Uu(t,e,r){var n=new Array(rr+1),i=0,o,a;for(o=1;o<=rr;o++)n[o]=i=i+r[o-1]<<1;for(a=0;a<=e;a++){var s=t[a*2+1];s!==0&&(t[a*2]=Hu(n[s]++,s))}}function tb(){var t,e,r,n,i,o=new Array(rr+1);for(r=0,n=0;n<es-1;n++)for(ns[n]=r,t=0;t<1<<Ja[n];t++)yn[r++]=n;for(yn[r-1]=n,i=0,n=0;n<16;n++)for(Hi[n]=i,t=0;t<1<<Di[n];t++)wn[i++]=n;for(i>>=7;n<Mr;n++)for(Hi[n]=i<<7,t=0;t<1<<Di[n]-7;t++)wn[256+i++]=n;for(e=0;e<=rr;e++)o[e]=0;for(t=0;t<=143;)xt[t*2+1]=8,t++,o[8]++;for(;t<=255;)xt[t*2+1]=9,t++,o[9]++;for(;t<=279;)xt[t*2+1]=7,t++,o[7]++;for(;t<=287;)xt[t*2+1]=8,t++,o[8]++;for(Uu(xt,gn+1,o),t=0;t<Mr;t++)mn[t*2+1]=5,mn[t*2]=Hu(t,5);$u=new Ka(xt,Ja,vn+1,gn,rr),Mu=new Ka(mn,Di,0,Mr,rr),Lu=new Ka(new Array(0),Xy,0,ts,Yy)}function Gu(t){var e;for(e=0;e<gn;e++)t.dyn_ltree[e*2]=0;for(e=0;e<Mr;e++)t.dyn_dtree[e*2]=0;for(e=0;e<ts;e++)t.bl_tree[e*2]=0;t.dyn_ltree[rs*2]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function zu(t){t.bi_valid>8?bn(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function rb(t,e,r,n){zu(t),n&&(bn(t,r),bn(t,~r)),zy.arraySet(t.pending_buf,t.window,e,r,t.pending),t.pending+=r}function Su(t,e,r,n){var i=e*2,o=r*2;return t[i]<t[o]||t[i]===t[o]&&n[e]<=n[r]}function Xa(t,e,r){for(var n=t.heap[r],i=r<<1;i<=t.heap_len&&(i<t.heap_len&&Su(e,t.heap[i+1],t.heap[i],t.depth)&&i++,!Su(e,n,t.heap[i],t.depth));)t.heap[r]=t.heap[i],r=i,i<<=1;t.heap[r]=n}function Cu(t,e,r){var n,i,o=0,a,s;if(t.last_lit!==0)do n=t.pending_buf[t.d_buf+o*2]<<8|t.pending_buf[t.d_buf+o*2+1],i=t.pending_buf[t.l_buf+o],o++,n===0?lt(t,i,e):(a=yn[i],lt(t,a+vn+1,e),s=Ja[a],s!==0&&(i-=ns[a],Re(t,i,s)),n--,a=Du(n),lt(t,a,r),s=Di[a],s!==0&&(n-=Hi[a],Re(t,n,s)));while(o<t.last_lit);lt(t,rs,e)}function Qa(t,e){var r=e.dyn_tree,n=e.stat_desc.static_tree,i=e.stat_desc.has_stree,o=e.stat_desc.elems,a,s,d=-1,l;for(t.heap_len=0,t.heap_max=Ou,a=0;a<o;a++)r[a*2]!==0?(t.heap[++t.heap_len]=d=a,t.depth[a]=0):r[a*2+1]=0;for(;t.heap_len<2;)l=t.heap[++t.heap_len]=d<2?++d:0,r[l*2]=1,t.depth[l]=0,t.opt_len--,i&&(t.static_len-=n[l*2+1]);for(e.max_code=d,a=t.heap_len>>1;a>=1;a--)Xa(t,r,a);l=o;do a=t.heap[1],t.heap[1]=t.heap[t.heap_len--],Xa(t,r,1),s=t.heap[1],t.heap[--t.heap_max]=a,t.heap[--t.heap_max]=s,r[l*2]=r[a*2]+r[s*2],t.depth[l]=(t.depth[a]>=t.depth[s]?t.depth[a]:t.depth[s])+1,r[a*2+1]=r[s*2+1]=l,t.heap[1]=l++,Xa(t,r,1);while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],eb(t,e),Uu(r,d,t.bl_count)}function Tu(t,e,r){var n,i=-1,o,a=e[1],s=0,d=7,l=4;for(a===0&&(d=138,l=3),e[(r+1)*2+1]=65535,n=0;n<=r;n++)o=a,a=e[(n+1)*2+1],!(++s<d&&o===a)&&(s<l?t.bl_tree[o*2]+=s:o!==0?(o!==i&&t.bl_tree[o*2]++,t.bl_tree[Bu*2]++):s<=10?t.bl_tree[Pu*2]++:t.bl_tree[Nu*2]++,s=0,i=o,a===0?(d=138,l=3):o===a?(d=6,l=3):(d=7,l=4))}function Au(t,e,r){var n,i=-1,o,a=e[1],s=0,d=7,l=4;for(a===0&&(d=138,l=3),n=0;n<=r;n++)if(o=a,a=e[(n+1)*2+1],!(++s<d&&o===a)){if(s<l)do lt(t,o,t.bl_tree);while(--s!==0);else o!==0?(o!==i&&(lt(t,o,t.bl_tree),s--),lt(t,Bu,t.bl_tree),Re(t,s-3,2)):s<=10?(lt(t,Pu,t.bl_tree),Re(t,s-3,3)):(lt(t,Nu,t.bl_tree),Re(t,s-11,7));s=0,i=o,a===0?(d=138,l=3):o===a?(d=6,l=3):(d=7,l=4)}}function nb(t){var e;for(Tu(t,t.dyn_ltree,t.l_desc.max_code),Tu(t,t.dyn_dtree,t.d_desc.max_code),Qa(t,t.bl_desc),e=ts-1;e>=3&&t.bl_tree[Fu[e]*2+1]===0;e--);return t.opt_len+=3*(e+1)+5+5+4,e}function ib(t,e,r,n){var i;for(Re(t,e-257,5),Re(t,r-1,5),Re(t,n-4,4),i=0;i<n;i++)Re(t,t.bl_tree[Fu[i]*2+1],3);Au(t,t.dyn_ltree,e-1),Au(t,t.dyn_dtree,r-1)}function ob(t){var e=4093624447,r;for(r=0;r<=31;r++,e>>>=1)if(e&1&&t.dyn_ltree[r*2]!==0)return Eu;if(t.dyn_ltree[18]!==0||t.dyn_ltree[20]!==0||t.dyn_ltree[26]!==0)return ku;for(r=32;r<vn;r++)if(t.dyn_ltree[r*2]!==0)return ku;return Eu}var Iu=!1;function ab(t){Iu||(tb(),Iu=!0),t.l_desc=new Ya(t.dyn_ltree,$u),t.d_desc=new Ya(t.dyn_dtree,Mu),t.bl_desc=new Ya(t.bl_tree,Lu),t.bi_buf=0,t.bi_valid=0,Gu(t)}function ju(t,e,r,n){Re(t,(Wy<<1)+(n?1:0),3),rb(t,e,r,!0)}function sb(t){Re(t,Ru<<1,3),lt(t,rs,xt),Qy(t)}function cb(t,e,r,n){var i,o,a=0;t.level>0?(t.strm.data_type===qy&&(t.strm.data_type=ob(t)),Qa(t,t.l_desc),Qa(t,t.d_desc),a=nb(t),i=t.opt_len+3+7>>>3,o=t.static_len+3+7>>>3,o<=i&&(i=o)):i=o=r+5,r+4<=i&&e!==-1?ju(t,e,r,n):t.strategy===jy||o===i?(Re(t,(Ru<<1)+(n?1:0),3),Cu(t,xt,mn)):(Re(t,(Zy<<1)+(n?1:0),3),ib(t,t.l_desc.max_code+1,t.d_desc.max_code+1,a+1),Cu(t,t.dyn_ltree,t.dyn_dtree)),Gu(t),n&&zu(t)}function lb(t,e,r){return t.pending_buf[t.d_buf+t.last_lit*2]=e>>>8&255,t.pending_buf[t.d_buf+t.last_lit*2+1]=e&255,t.pending_buf[t.l_buf+t.last_lit]=r&255,t.last_lit++,e===0?t.dyn_ltree[r*2]++:(t.matches++,e--,t.dyn_ltree[(yn[r]+vn+1)*2]++,t.dyn_dtree[Du(e)*2]++),t.last_lit===t.lit_bufsize-1}Dr._tr_init=ab;Dr._tr_stored_block=ju;Dr._tr_flush_block=cb;Dr._tr_tally=lb;Dr._tr_align=sb});var is=F((M2,Wu)=>{"use strict";function db(t,e,r,n){for(var i=t&65535|0,o=t>>>16&65535|0,a=0;r!==0;){a=r>2e3?2e3:r,r-=a;do i=i+e[n++]|0,o=o+i|0;while(--a);i%=65521,o%=65521}return i|o<<16|0}Wu.exports=db});var os=F((L2,Zu)=>{"use strict";function ub(){for(var t,e=[],r=0;r<256;r++){t=r;for(var n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;e[r]=t}return e}var fb=ub();function hb(t,e,r,n){var i=fb,o=n+r;t^=-1;for(var a=n;a<o;a++)t=t>>>8^i[(t^e[a])&255];return t^-1}Zu.exports=hb});var Ui=F((D2,Vu)=>{"use strict";Vu.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}});var nf=F(ft=>{"use strict";var Ce=vt(),je=qu(),Ju=is(),Bt=os(),pb=Ui(),ar=0,mb=1,gb=3,Mt=4,Ku=5,ut=0,Yu=1,qe=-2,wb=-3,as=-5,yb=-1,bb=1,Gi=2,vb=3,xb=4,_b=0,Eb=2,Wi=8,kb=9,Sb=15,Cb=8,Tb=29,Ab=256,cs=Ab+1+Tb,Ib=30,Rb=19,Ob=2*cs+1,Bb=15,W=3,Ft=258,Ke=Ft+W+1,Pb=32,Zi=42,ls=69,zi=73,ji=91,qi=103,nr=113,_n=666,he=1,En=2,ir=3,Gr=4,Nb=3;function $t(t,e){return t.msg=pb[e],e}function Xu(t){return(t<<1)-(t>4?9:0)}function Nt(t){for(var e=t.length;--e>=0;)t[e]=0}function Pt(t){var e=t.state,r=e.pending;r>t.avail_out&&(r=t.avail_out),r!==0&&(Ce.arraySet(t.output,e.pending_buf,e.pending_out,r,t.next_out),t.next_out+=r,e.pending_out+=r,t.total_out+=r,t.avail_out-=r,e.pending-=r,e.pending===0&&(e.pending_out=0))}function xe(t,e){je._tr_flush_block(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,Pt(t.strm)}function V(t,e){t.pending_buf[t.pending++]=e}function xn(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=e&255}function Fb(t,e,r,n){var i=t.avail_in;return i>n&&(i=n),i===0?0:(t.avail_in-=i,Ce.arraySet(e,t.input,t.next_in,i,r),t.state.wrap===1?t.adler=Ju(t.adler,e,i,r):t.state.wrap===2&&(t.adler=Bt(t.adler,e,i,r)),t.next_in+=i,t.total_in+=i,i)}function Qu(t,e){var r=t.max_chain_length,n=t.strstart,i,o,a=t.prev_length,s=t.nice_match,d=t.strstart>t.w_size-Ke?t.strstart-(t.w_size-Ke):0,l=t.window,c=t.w_mask,u=t.prev,f=t.strstart+Ft,h=l[n+a-1],p=l[n+a];t.prev_length>=t.good_match&&(r>>=2),s>t.lookahead&&(s=t.lookahead);do if(i=e,!(l[i+a]!==p||l[i+a-1]!==h||l[i]!==l[n]||l[++i]!==l[n+1])){n+=2,i++;do;while(l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&n<f);if(o=Ft-(f-n),n=f-Ft,o>a){if(t.match_start=e,a=o,o>=s)break;h=l[n+a-1],p=l[n+a]}}while((e=u[e&c])>d&&--r!==0);return a<=t.lookahead?a:t.lookahead}function or(t){var e=t.w_size,r,n,i,o,a;do{if(o=t.window_size-t.lookahead-t.strstart,t.strstart>=e+(e-Ke)){Ce.arraySet(t.window,t.window,e,e,0),t.match_start-=e,t.strstart-=e,t.block_start-=e,n=t.hash_size,r=n;do i=t.head[--r],t.head[r]=i>=e?i-e:0;while(--n);n=e,r=n;do i=t.prev[--r],t.prev[r]=i>=e?i-e:0;while(--n);o+=e}if(t.strm.avail_in===0)break;if(n=Fb(t.strm,t.window,t.strstart+t.lookahead,o),t.lookahead+=n,t.lookahead+t.insert>=W)for(a=t.strstart-t.insert,t.ins_h=t.window[a],t.ins_h=(t.ins_h<<t.hash_shift^t.window[a+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[a+W-1])&t.hash_mask,t.prev[a&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=a,a++,t.insert--,!(t.lookahead+t.insert<W)););}while(t.lookahead<Ke&&t.strm.avail_in!==0)}function $b(t,e){var r=65535;for(r>t.pending_buf_size-5&&(r=t.pending_buf_size-5);;){if(t.lookahead<=1){if(or(t),t.lookahead===0&&e===ar)return he;if(t.lookahead===0)break}t.strstart+=t.lookahead,t.lookahead=0;var n=t.block_start+r;if((t.strstart===0||t.strstart>=n)&&(t.lookahead=t.strstart-n,t.strstart=n,xe(t,!1),t.strm.avail_out===0)||t.strstart-t.block_start>=t.w_size-Ke&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=0,e===Mt?(xe(t,!0),t.strm.avail_out===0?ir:Gr):(t.strstart>t.block_start&&(xe(t,!1),t.strm.avail_out===0),he)}function ss(t,e){for(var r,n;;){if(t.lookahead<Ke){if(or(t),t.lookahead<Ke&&e===ar)return he;if(t.lookahead===0)break}if(r=0,t.lookahead>=W&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+W-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),r!==0&&t.strstart-r<=t.w_size-Ke&&(t.match_length=Qu(t,r)),t.match_length>=W)if(n=je._tr_tally(t,t.strstart-t.match_start,t.match_length-W),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=W){t.match_length--;do t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+W-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart;while(--t.match_length!==0);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else n=je._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(n&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=t.strstart<W-1?t.strstart:W-1,e===Mt?(xe(t,!0),t.strm.avail_out===0?ir:Gr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:En}function Hr(t,e){for(var r,n,i;;){if(t.lookahead<Ke){if(or(t),t.lookahead<Ke&&e===ar)return he;if(t.lookahead===0)break}if(r=0,t.lookahead>=W&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+W-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=W-1,r!==0&&t.prev_length<t.max_lazy_match&&t.strstart-r<=t.w_size-Ke&&(t.match_length=Qu(t,r),t.match_length<=5&&(t.strategy===bb||t.match_length===W&&t.strstart-t.match_start>4096)&&(t.match_length=W-1)),t.prev_length>=W&&t.match_length<=t.prev_length){i=t.strstart+t.lookahead-W,n=je._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-W),t.lookahead-=t.prev_length-1,t.prev_length-=2;do++t.strstart<=i&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+W-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart);while(--t.prev_length!==0);if(t.match_available=0,t.match_length=W-1,t.strstart++,n&&(xe(t,!1),t.strm.avail_out===0))return he}else if(t.match_available){if(n=je._tr_tally(t,0,t.window[t.strstart-1]),n&&xe(t,!1),t.strstart++,t.lookahead--,t.strm.avail_out===0)return he}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(n=je._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<W-1?t.strstart:W-1,e===Mt?(xe(t,!0),t.strm.avail_out===0?ir:Gr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:En}function Mb(t,e){for(var r,n,i,o,a=t.window;;){if(t.lookahead<=Ft){if(or(t),t.lookahead<=Ft&&e===ar)return he;if(t.lookahead===0)break}if(t.match_length=0,t.lookahead>=W&&t.strstart>0&&(i=t.strstart-1,n=a[i],n===a[++i]&&n===a[++i]&&n===a[++i])){o=t.strstart+Ft;do;while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<o);t.match_length=Ft-(o-i),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=W?(r=je._tr_tally(t,1,t.match_length-W),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(r=je._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),r&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=0,e===Mt?(xe(t,!0),t.strm.avail_out===0?ir:Gr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:En}function Lb(t,e){for(var r;;){if(t.lookahead===0&&(or(t),t.lookahead===0)){if(e===ar)return he;break}if(t.match_length=0,r=je._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,r&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=0,e===Mt?(xe(t,!0),t.strm.avail_out===0?ir:Gr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:En}function dt(t,e,r,n,i){this.good_length=t,this.max_lazy=e,this.nice_length=r,this.max_chain=n,this.func=i}var Ur;Ur=[new dt(0,0,0,0,$b),new dt(4,4,8,4,ss),new dt(4,5,16,8,ss),new dt(4,6,32,32,ss),new dt(4,4,16,16,Hr),new dt(8,16,32,32,Hr),new dt(8,16,128,128,Hr),new dt(8,32,128,256,Hr),new dt(32,128,258,1024,Hr),new dt(32,258,258,4096,Hr)];function Db(t){t.window_size=2*t.w_size,Nt(t.head),t.max_lazy_match=Ur[t.level].max_lazy,t.good_match=Ur[t.level].good_length,t.nice_match=Ur[t.level].nice_length,t.max_chain_length=Ur[t.level].max_chain,t.strstart=0,t.block_start=0,t.lookahead=0,t.insert=0,t.match_length=t.prev_length=W-1,t.match_available=0,t.ins_h=0}function Hb(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=Wi,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new Ce.Buf16(Ob*2),this.dyn_dtree=new Ce.Buf16((2*Ib+1)*2),this.bl_tree=new Ce.Buf16((2*Rb+1)*2),Nt(this.dyn_ltree),Nt(this.dyn_dtree),Nt(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new Ce.Buf16(Bb+1),this.heap=new Ce.Buf16(2*cs+1),Nt(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new Ce.Buf16(2*cs+1),Nt(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function ef(t){var e;return!t||!t.state?$t(t,qe):(t.total_in=t.total_out=0,t.data_type=Eb,e=t.state,e.pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?Zi:nr,t.adler=e.wrap===2?0:1,e.last_flush=ar,je._tr_init(e),ut)}function tf(t){var e=ef(t);return e===ut&&Db(t.state),e}function Ub(t,e){return!t||!t.state||t.state.wrap!==2?qe:(t.state.gzhead=e,ut)}function rf(t,e,r,n,i,o){if(!t)return qe;var a=1;if(e===yb&&(e=6),n<0?(a=0,n=-n):n>15&&(a=2,n-=16),i<1||i>kb||r!==Wi||n<8||n>15||e<0||e>9||o<0||o>xb)return $t(t,qe);n===8&&(n=9);var s=new Hb;return t.state=s,s.strm=t,s.wrap=a,s.gzhead=null,s.w_bits=n,s.w_size=1<<s.w_bits,s.w_mask=s.w_size-1,s.hash_bits=i+7,s.hash_size=1<<s.hash_bits,s.hash_mask=s.hash_size-1,s.hash_shift=~~((s.hash_bits+W-1)/W),s.window=new Ce.Buf8(s.w_size*2),s.head=new Ce.Buf16(s.hash_size),s.prev=new Ce.Buf16(s.w_size),s.lit_bufsize=1<<i+6,s.pending_buf_size=s.lit_bufsize*4,s.pending_buf=new Ce.Buf8(s.pending_buf_size),s.d_buf=1*s.lit_bufsize,s.l_buf=3*s.lit_bufsize,s.level=e,s.strategy=o,s.method=r,tf(t)}function Gb(t,e){return rf(t,e,Wi,Sb,Cb,_b)}function zb(t,e){var r,n,i,o;if(!t||!t.state||e>Ku||e<0)return t?$t(t,qe):qe;if(n=t.state,!t.output||!t.input&&t.avail_in!==0||n.status===_n&&e!==Mt)return $t(t,t.avail_out===0?as:qe);if(n.strm=t,r=n.last_flush,n.last_flush=e,n.status===Zi)if(n.wrap===2)t.adler=0,V(n,31),V(n,139),V(n,8),n.gzhead?(V(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),V(n,n.gzhead.time&255),V(n,n.gzhead.time>>8&255),V(n,n.gzhead.time>>16&255),V(n,n.gzhead.time>>24&255),V(n,n.level===9?2:n.strategy>=Gi||n.level<2?4:0),V(n,n.gzhead.os&255),n.gzhead.extra&&n.gzhead.extra.length&&(V(n,n.gzhead.extra.length&255),V(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(t.adler=Bt(t.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=ls):(V(n,0),V(n,0),V(n,0),V(n,0),V(n,0),V(n,n.level===9?2:n.strategy>=Gi||n.level<2?4:0),V(n,Nb),n.status=nr);else{var a=Wi+(n.w_bits-8<<4)<<8,s=-1;n.strategy>=Gi||n.level<2?s=0:n.level<6?s=1:n.level===6?s=2:s=3,a|=s<<6,n.strstart!==0&&(a|=Pb),a+=31-a%31,n.status=nr,xn(n,a),n.strstart!==0&&(xn(n,t.adler>>>16),xn(n,t.adler&65535)),t.adler=1}if(n.status===ls)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(n.gzhead.extra.length&65535)&&!(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Bt(t.adler,n.pending_buf,n.pending-i,i)),Pt(t),i=n.pending,n.pending===n.pending_buf_size));)V(n,n.gzhead.extra[n.gzindex]&255),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(t.adler=Bt(t.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=zi)}else n.status=zi;if(n.status===zi)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Bt(t.adler,n.pending_buf,n.pending-i,i)),Pt(t),i=n.pending,n.pending===n.pending_buf_size)){o=1;break}n.gzindex<n.gzhead.name.length?o=n.gzhead.name.charCodeAt(n.gzindex++)&255:o=0,V(n,o)}while(o!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=Bt(t.adler,n.pending_buf,n.pending-i,i)),o===0&&(n.gzindex=0,n.status=ji)}else n.status=ji;if(n.status===ji)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Bt(t.adler,n.pending_buf,n.pending-i,i)),Pt(t),i=n.pending,n.pending===n.pending_buf_size)){o=1;break}n.gzindex<n.gzhead.comment.length?o=n.gzhead.comment.charCodeAt(n.gzindex++)&255:o=0,V(n,o)}while(o!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=Bt(t.adler,n.pending_buf,n.pending-i,i)),o===0&&(n.status=qi)}else n.status=qi;if(n.status===qi&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&Pt(t),n.pending+2<=n.pending_buf_size&&(V(n,t.adler&255),V(n,t.adler>>8&255),t.adler=0,n.status=nr)):n.status=nr),n.pending!==0){if(Pt(t),t.avail_out===0)return n.last_flush=-1,ut}else if(t.avail_in===0&&Xu(e)<=Xu(r)&&e!==Mt)return $t(t,as);if(n.status===_n&&t.avail_in!==0)return $t(t,as);if(t.avail_in!==0||n.lookahead!==0||e!==ar&&n.status!==_n){var d=n.strategy===Gi?Lb(n,e):n.strategy===vb?Mb(n,e):Ur[n.level].func(n,e);if((d===ir||d===Gr)&&(n.status=_n),d===he||d===ir)return t.avail_out===0&&(n.last_flush=-1),ut;if(d===En&&(e===mb?je._tr_align(n):e!==Ku&&(je._tr_stored_block(n,0,0,!1),e===gb&&(Nt(n.head),n.lookahead===0&&(n.strstart=0,n.block_start=0,n.insert=0))),Pt(t),t.avail_out===0))return n.last_flush=-1,ut}return e!==Mt?ut:n.wrap<=0?Yu:(n.wrap===2?(V(n,t.adler&255),V(n,t.adler>>8&255),V(n,t.adler>>16&255),V(n,t.adler>>24&255),V(n,t.total_in&255),V(n,t.total_in>>8&255),V(n,t.total_in>>16&255),V(n,t.total_in>>24&255)):(xn(n,t.adler>>>16),xn(n,t.adler&65535)),Pt(t),n.wrap>0&&(n.wrap=-n.wrap),n.pending!==0?ut:Yu)}function jb(t){var e;return!t||!t.state?qe:(e=t.state.status,e!==Zi&&e!==ls&&e!==zi&&e!==ji&&e!==qi&&e!==nr&&e!==_n?$t(t,qe):(t.state=null,e===nr?$t(t,wb):ut))}function qb(t,e){var r=e.length,n,i,o,a,s,d,l,c;if(!t||!t.state||(n=t.state,a=n.wrap,a===2||a===1&&n.status!==Zi||n.lookahead))return qe;for(a===1&&(t.adler=Ju(t.adler,e,r,0)),n.wrap=0,r>=n.w_size&&(a===0&&(Nt(n.head),n.strstart=0,n.block_start=0,n.insert=0),c=new Ce.Buf8(n.w_size),Ce.arraySet(c,e,r-n.w_size,n.w_size,0),e=c,r=n.w_size),s=t.avail_in,d=t.next_in,l=t.input,t.avail_in=r,t.next_in=0,t.input=e,or(n);n.lookahead>=W;){i=n.strstart,o=n.lookahead-(W-1);do n.ins_h=(n.ins_h<<n.hash_shift^n.window[i+W-1])&n.hash_mask,n.prev[i&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=i,i++;while(--o);n.strstart=i,n.lookahead=W-1,or(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=W-1,n.match_available=0,t.next_in=d,t.input=l,t.avail_in=s,n.wrap=a,ut}ft.deflateInit=Gb;ft.deflateInit2=rf;ft.deflateReset=tf;ft.deflateResetKeep=ef;ft.deflateSetHeader=Ub;ft.deflate=zb;ft.deflateEnd=jb;ft.deflateSetDictionary=qb;ft.deflateInfo="pako deflate (from Nodeca project)"});var ds=F(zr=>{"use strict";var Vi=vt(),of=!0,af=!0;try{String.fromCharCode.apply(null,[0])}catch{of=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{af=!1}var kn=new Vi.Buf8(256);for(_t=0;_t<256;_t++)kn[_t]=_t>=252?6:_t>=248?5:_t>=240?4:_t>=224?3:_t>=192?2:1;var _t;kn[254]=kn[254]=1;zr.string2buf=function(t){var e,r,n,i,o,a=t.length,s=0;for(i=0;i<a;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<a&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),s+=r<128?1:r<2048?2:r<65536?3:4;for(e=new Vi.Buf8(s),o=0,i=0;o<s;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<a&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),r<128?e[o++]=r:r<2048?(e[o++]=192|r>>>6,e[o++]=128|r&63):r<65536?(e[o++]=224|r>>>12,e[o++]=128|r>>>6&63,e[o++]=128|r&63):(e[o++]=240|r>>>18,e[o++]=128|r>>>12&63,e[o++]=128|r>>>6&63,e[o++]=128|r&63);return e};function sf(t,e){if(e<65534&&(t.subarray&&af||!t.subarray&&of))return String.fromCharCode.apply(null,Vi.shrinkBuf(t,e));for(var r="",n=0;n<e;n++)r+=String.fromCharCode(t[n]);return r}zr.buf2binstring=function(t){return sf(t,t.length)};zr.binstring2buf=function(t){for(var e=new Vi.Buf8(t.length),r=0,n=e.length;r<n;r++)e[r]=t.charCodeAt(r);return e};zr.buf2string=function(t,e){var r,n,i,o,a=e||t.length,s=new Array(a*2);for(n=0,r=0;r<a;){if(i=t[r++],i<128){s[n++]=i;continue}if(o=kn[i],o>4){s[n++]=65533,r+=o-1;continue}for(i&=o===2?31:o===3?15:7;o>1&&r<a;)i=i<<6|t[r++]&63,o--;if(o>1){s[n++]=65533;continue}i<65536?s[n++]=i:(i-=65536,s[n++]=55296|i>>10&1023,s[n++]=56320|i&1023)}return sf(s,n)};zr.utf8border=function(t,e){var r;for(e=e||t.length,e>t.length&&(e=t.length),r=e-1;r>=0&&(t[r]&192)===128;)r--;return r<0||r===0?e:r+kn[t[r]]>e?r:e}});var us=F((G2,cf)=>{"use strict";function Wb(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}cf.exports=Wb});var ff=F(Tn=>{"use strict";var Sn=nf(),Cn=vt(),hs=ds(),ps=Ui(),Zb=us(),uf=Object.prototype.toString,Vb=0,fs=4,jr=0,lf=1,df=2,Kb=-1,Yb=0,Xb=8;function sr(t){if(!(this instanceof sr))return new sr(t);this.options=Cn.assign({level:Kb,method:Xb,chunkSize:16384,windowBits:15,memLevel:8,strategy:Yb,to:""},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Zb,this.strm.avail_out=0;var r=Sn.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(r!==jr)throw new Error(ps[r]);if(e.header&&Sn.deflateSetHeader(this.strm,e.header),e.dictionary){var n;if(typeof e.dictionary=="string"?n=hs.string2buf(e.dictionary):uf.call(e.dictionary)==="[object ArrayBuffer]"?n=new Uint8Array(e.dictionary):n=e.dictionary,r=Sn.deflateSetDictionary(this.strm,n),r!==jr)throw new Error(ps[r]);this._dict_set=!0}}sr.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i,o;if(this.ended)return!1;o=e===~~e?e:e===!0?fs:Vb,typeof t=="string"?r.input=hs.string2buf(t):uf.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new Cn.Buf8(n),r.next_out=0,r.avail_out=n),i=Sn.deflate(r,o),i!==lf&&i!==jr)return this.onEnd(i),this.ended=!0,!1;(r.avail_out===0||r.avail_in===0&&(o===fs||o===df))&&(this.options.to==="string"?this.onData(hs.buf2binstring(Cn.shrinkBuf(r.output,r.next_out))):this.onData(Cn.shrinkBuf(r.output,r.next_out)))}while((r.avail_in>0||r.avail_out===0)&&i!==lf);return o===fs?(i=Sn.deflateEnd(this.strm),this.onEnd(i),this.ended=!0,i===jr):(o===df&&(this.onEnd(jr),r.avail_out=0),!0)};sr.prototype.onData=function(t){this.chunks.push(t)};sr.prototype.onEnd=function(t){t===jr&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=Cn.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function ms(t,e){var r=new sr(e);if(r.push(t,!0),r.err)throw r.msg||ps[r.err];return r.result}function Jb(t,e){return e=e||{},e.raw=!0,ms(t,e)}function Qb(t,e){return e=e||{},e.gzip=!0,ms(t,e)}Tn.Deflate=sr;Tn.deflate=ms;Tn.deflateRaw=Jb;Tn.gzip=Qb});var pf=F((j2,hf)=>{"use strict";var Ki=30,ev=12;hf.exports=function(e,r){var n,i,o,a,s,d,l,c,u,f,h,p,m,y,g,v,E,C,S,I,b,x,w,_,T;n=e.state,i=e.next_in,_=e.input,o=i+(e.avail_in-5),a=e.next_out,T=e.output,s=a-(r-e.avail_out),d=a+(e.avail_out-257),l=n.dmax,c=n.wsize,u=n.whave,f=n.wnext,h=n.window,p=n.hold,m=n.bits,y=n.lencode,g=n.distcode,v=(1<<n.lenbits)-1,E=(1<<n.distbits)-1;e:do{m<15&&(p+=_[i++]<<m,m+=8,p+=_[i++]<<m,m+=8),C=y[p&v];t:for(;;){if(S=C>>>24,p>>>=S,m-=S,S=C>>>16&255,S===0)T[a++]=C&65535;else if(S&16){I=C&65535,S&=15,S&&(m<S&&(p+=_[i++]<<m,m+=8),I+=p&(1<<S)-1,p>>>=S,m-=S),m<15&&(p+=_[i++]<<m,m+=8,p+=_[i++]<<m,m+=8),C=g[p&E];r:for(;;){if(S=C>>>24,p>>>=S,m-=S,S=C>>>16&255,S&16){if(b=C&65535,S&=15,m<S&&(p+=_[i++]<<m,m+=8,m<S&&(p+=_[i++]<<m,m+=8)),b+=p&(1<<S)-1,b>l){e.msg="invalid distance too far back",n.mode=Ki;break e}if(p>>>=S,m-=S,S=a-s,b>S){if(S=b-S,S>u&&n.sane){e.msg="invalid distance too far back",n.mode=Ki;break e}if(x=0,w=h,f===0){if(x+=c-S,S<I){I-=S;do T[a++]=h[x++];while(--S);x=a-b,w=T}}else if(f<S){if(x+=c+f-S,S-=f,S<I){I-=S;do T[a++]=h[x++];while(--S);if(x=0,f<I){S=f,I-=S;do T[a++]=h[x++];while(--S);x=a-b,w=T}}}else if(x+=f-S,S<I){I-=S;do T[a++]=h[x++];while(--S);x=a-b,w=T}for(;I>2;)T[a++]=w[x++],T[a++]=w[x++],T[a++]=w[x++],I-=3;I&&(T[a++]=w[x++],I>1&&(T[a++]=w[x++]))}else{x=a-b;do T[a++]=T[x++],T[a++]=T[x++],T[a++]=T[x++],I-=3;while(I>2);I&&(T[a++]=T[x++],I>1&&(T[a++]=T[x++]))}}else if((S&64)===0){C=g[(C&65535)+(p&(1<<S)-1)];continue r}else{e.msg="invalid distance code",n.mode=Ki;break e}break}}else if((S&64)===0){C=y[(C&65535)+(p&(1<<S)-1)];continue t}else if(S&32){n.mode=ev;break e}else{e.msg="invalid literal/length code",n.mode=Ki;break e}break}}while(i<o&&a<d);I=m>>3,i-=I,m-=I<<3,p&=(1<<m)-1,e.next_in=i,e.next_out=a,e.avail_in=i<o?5+(o-i):5-(i-o),e.avail_out=a<d?257+(d-a):257-(a-d),n.hold=p,n.bits=m}});var xf=F((q2,vf)=>{"use strict";var mf=vt(),qr=15,gf=852,wf=592,yf=0,gs=1,bf=2,tv=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],rv=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],nv=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],iv=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];vf.exports=function(e,r,n,i,o,a,s,d){var l=d.bits,c=0,u=0,f=0,h=0,p=0,m=0,y=0,g=0,v=0,E=0,C,S,I,b,x,w=null,_=0,T,A=new mf.Buf16(qr+1),O=new mf.Buf16(qr+1),L=null,z=0,P,N,$;for(c=0;c<=qr;c++)A[c]=0;for(u=0;u<i;u++)A[r[n+u]]++;for(p=l,h=qr;h>=1&&A[h]===0;h--);if(p>h&&(p=h),h===0)return o[a++]=1<<24|64<<16|0,o[a++]=1<<24|64<<16|0,d.bits=1,0;for(f=1;f<h&&A[f]===0;f++);for(p<f&&(p=f),g=1,c=1;c<=qr;c++)if(g<<=1,g-=A[c],g<0)return-1;if(g>0&&(e===yf||h!==1))return-1;for(O[1]=0,c=1;c<qr;c++)O[c+1]=O[c]+A[c];for(u=0;u<i;u++)r[n+u]!==0&&(s[O[r[n+u]]++]=u);if(e===yf?(w=L=s,T=19):e===gs?(w=tv,_-=257,L=rv,z-=257,T=256):(w=nv,L=iv,T=-1),E=0,u=0,c=f,x=a,m=p,y=0,I=-1,v=1<<p,b=v-1,e===gs&&v>gf||e===bf&&v>wf)return 1;for(;;){P=c-y,s[u]<T?(N=0,$=s[u]):s[u]>T?(N=L[z+s[u]],$=w[_+s[u]]):(N=96,$=0),C=1<<c-y,S=1<<m,f=S;do S-=C,o[x+(E>>y)+S]=P<<24|N<<16|$|0;while(S!==0);for(C=1<<c-1;E&C;)C>>=1;if(C!==0?(E&=C-1,E+=C):E=0,u++,--A[c]===0){if(c===h)break;c=r[n+s[u]]}if(c>p&&(E&b)!==I){for(y===0&&(y=p),x+=f,m=c-y,g=1<<m;m+y<h&&(g-=A[m+y],!(g<=0));)m++,g<<=1;if(v+=1<<m,e===gs&&v>gf||e===bf&&v>wf)return 1;I=E&b,o[I]=p<<24|m<<16|x-a|0}}return E!==0&&(o[x+E]=c-y<<24|64<<16|0),d.bits=p,0}});var rh=F(Ye=>{"use strict";var Le=vt(),_s=is(),ht=os(),ov=pf(),An=xf(),av=0,Zf=1,Vf=2,_f=4,sv=5,Yi=6,cr=0,cv=1,lv=2,We=-2,Kf=-3,Es=-4,dv=-5,Ef=8,Yf=1,kf=2,Sf=3,Cf=4,Tf=5,Af=6,If=7,Rf=8,Of=9,Bf=10,Qi=11,Et=12,ws=13,Pf=14,ys=15,Nf=16,Ff=17,$f=18,Mf=19,Xi=20,Ji=21,Lf=22,Df=23,Hf=24,Uf=25,Gf=26,bs=27,zf=28,jf=29,oe=30,ks=31,uv=32,fv=852,hv=592,pv=15,mv=pv;function qf(t){return(t>>>24&255)+(t>>>8&65280)+((t&65280)<<8)+((t&255)<<24)}function gv(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Le.Buf16(320),this.work=new Le.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function Xf(t){var e;return!t||!t.state?We:(e=t.state,t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=e.wrap&1),e.mode=Yf,e.last=0,e.havedict=0,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new Le.Buf32(fv),e.distcode=e.distdyn=new Le.Buf32(hv),e.sane=1,e.back=-1,cr)}function Jf(t){var e;return!t||!t.state?We:(e=t.state,e.wsize=0,e.whave=0,e.wnext=0,Xf(t))}function Qf(t,e){var r,n;return!t||!t.state||(n=t.state,e<0?(r=0,e=-e):(r=(e>>4)+1,e<48&&(e&=15)),e&&(e<8||e>15))?We:(n.window!==null&&n.wbits!==e&&(n.window=null),n.wrap=r,n.wbits=e,Jf(t))}function eh(t,e){var r,n;return t?(n=new gv,t.state=n,n.window=null,r=Qf(t,e),r!==cr&&(t.state=null),r):We}function wv(t){return eh(t,mv)}var Wf=!0,vs,xs;function yv(t){if(Wf){var e;for(vs=new Le.Buf32(512),xs=new Le.Buf32(32),e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(An(Zf,t.lens,0,288,vs,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;An(Vf,t.lens,0,32,xs,0,t.work,{bits:5}),Wf=!1}t.lencode=vs,t.lenbits=9,t.distcode=xs,t.distbits=5}function th(t,e,r,n){var i,o=t.state;return o.window===null&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new Le.Buf8(o.wsize)),n>=o.wsize?(Le.arraySet(o.window,e,r-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):(i=o.wsize-o.wnext,i>n&&(i=n),Le.arraySet(o.window,e,r-n,i,o.wnext),n-=i,n?(Le.arraySet(o.window,e,r-n,n,0),o.wnext=n,o.whave=o.wsize):(o.wnext+=i,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=i))),0}function bv(t,e){var r,n,i,o,a,s,d,l,c,u,f,h,p,m,y=0,g,v,E,C,S,I,b,x,w=new Le.Buf8(4),_,T,A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!t||!t.state||!t.output||!t.input&&t.avail_in!==0)return We;r=t.state,r.mode===Et&&(r.mode=ws),a=t.next_out,i=t.output,d=t.avail_out,o=t.next_in,n=t.input,s=t.avail_in,l=r.hold,c=r.bits,u=s,f=d,x=cr;e:for(;;)switch(r.mode){case Yf:if(r.wrap===0){r.mode=ws;break}for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(r.wrap&2&&l===35615){r.check=0,w[0]=l&255,w[1]=l>>>8&255,r.check=ht(r.check,w,2,0),l=0,c=0,r.mode=kf;break}if(r.flags=0,r.head&&(r.head.done=!1),!(r.wrap&1)||(((l&255)<<8)+(l>>8))%31){t.msg="incorrect header check",r.mode=oe;break}if((l&15)!==Ef){t.msg="unknown compression method",r.mode=oe;break}if(l>>>=4,c-=4,b=(l&15)+8,r.wbits===0)r.wbits=b;else if(b>r.wbits){t.msg="invalid window size",r.mode=oe;break}r.dmax=1<<b,t.adler=r.check=1,r.mode=l&512?Bf:Et,l=0,c=0;break;case kf:for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(r.flags=l,(r.flags&255)!==Ef){t.msg="unknown compression method",r.mode=oe;break}if(r.flags&57344){t.msg="unknown header flags set",r.mode=oe;break}r.head&&(r.head.text=l>>8&1),r.flags&512&&(w[0]=l&255,w[1]=l>>>8&255,r.check=ht(r.check,w,2,0)),l=0,c=0,r.mode=Sf;case Sf:for(;c<32;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.head&&(r.head.time=l),r.flags&512&&(w[0]=l&255,w[1]=l>>>8&255,w[2]=l>>>16&255,w[3]=l>>>24&255,r.check=ht(r.check,w,4,0)),l=0,c=0,r.mode=Cf;case Cf:for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.head&&(r.head.xflags=l&255,r.head.os=l>>8),r.flags&512&&(w[0]=l&255,w[1]=l>>>8&255,r.check=ht(r.check,w,2,0)),l=0,c=0,r.mode=Tf;case Tf:if(r.flags&1024){for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.length=l,r.head&&(r.head.extra_len=l),r.flags&512&&(w[0]=l&255,w[1]=l>>>8&255,r.check=ht(r.check,w,2,0)),l=0,c=0}else r.head&&(r.head.extra=null);r.mode=Af;case Af:if(r.flags&1024&&(h=r.length,h>s&&(h=s),h&&(r.head&&(b=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),Le.arraySet(r.head.extra,n,o,h,b)),r.flags&512&&(r.check=ht(r.check,n,h,o)),s-=h,o+=h,r.length-=h),r.length))break e;r.length=0,r.mode=If;case If:if(r.flags&2048){if(s===0)break e;h=0;do b=n[o+h++],r.head&&b&&r.length<65536&&(r.head.name+=String.fromCharCode(b));while(b&&h<s);if(r.flags&512&&(r.check=ht(r.check,n,h,o)),s-=h,o+=h,b)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=Rf;case Rf:if(r.flags&4096){if(s===0)break e;h=0;do b=n[o+h++],r.head&&b&&r.length<65536&&(r.head.comment+=String.fromCharCode(b));while(b&&h<s);if(r.flags&512&&(r.check=ht(r.check,n,h,o)),s-=h,o+=h,b)break e}else r.head&&(r.head.comment=null);r.mode=Of;case Of:if(r.flags&512){for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(l!==(r.check&65535)){t.msg="header crc mismatch",r.mode=oe;break}l=0,c=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),t.adler=r.check=0,r.mode=Et;break;case Bf:for(;c<32;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}t.adler=r.check=qf(l),l=0,c=0,r.mode=Qi;case Qi:if(r.havedict===0)return t.next_out=a,t.avail_out=d,t.next_in=o,t.avail_in=s,r.hold=l,r.bits=c,lv;t.adler=r.check=1,r.mode=Et;case Et:if(e===sv||e===Yi)break e;case ws:if(r.last){l>>>=c&7,c-=c&7,r.mode=bs;break}for(;c<3;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}switch(r.last=l&1,l>>>=1,c-=1,l&3){case 0:r.mode=Pf;break;case 1:if(yv(r),r.mode=Xi,e===Yi){l>>>=2,c-=2;break e}break;case 2:r.mode=Ff;break;case 3:t.msg="invalid block type",r.mode=oe}l>>>=2,c-=2;break;case Pf:for(l>>>=c&7,c-=c&7;c<32;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if((l&65535)!==(l>>>16^65535)){t.msg="invalid stored block lengths",r.mode=oe;break}if(r.length=l&65535,l=0,c=0,r.mode=ys,e===Yi)break e;case ys:r.mode=Nf;case Nf:if(h=r.length,h){if(h>s&&(h=s),h>d&&(h=d),h===0)break e;Le.arraySet(i,n,o,h,a),s-=h,o+=h,d-=h,a+=h,r.length-=h;break}r.mode=Et;break;case Ff:for(;c<14;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(r.nlen=(l&31)+257,l>>>=5,c-=5,r.ndist=(l&31)+1,l>>>=5,c-=5,r.ncode=(l&15)+4,l>>>=4,c-=4,r.nlen>286||r.ndist>30){t.msg="too many length or distance symbols",r.mode=oe;break}r.have=0,r.mode=$f;case $f:for(;r.have<r.ncode;){for(;c<3;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.lens[A[r.have++]]=l&7,l>>>=3,c-=3}for(;r.have<19;)r.lens[A[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,_={bits:r.lenbits},x=An(av,r.lens,0,19,r.lencode,0,r.work,_),r.lenbits=_.bits,x){t.msg="invalid code lengths set",r.mode=oe;break}r.have=0,r.mode=Mf;case Mf:for(;r.have<r.nlen+r.ndist;){for(;y=r.lencode[l&(1<<r.lenbits)-1],g=y>>>24,v=y>>>16&255,E=y&65535,!(g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(E<16)l>>>=g,c-=g,r.lens[r.have++]=E;else{if(E===16){for(T=g+2;c<T;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(l>>>=g,c-=g,r.have===0){t.msg="invalid bit length repeat",r.mode=oe;break}b=r.lens[r.have-1],h=3+(l&3),l>>>=2,c-=2}else if(E===17){for(T=g+3;c<T;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}l>>>=g,c-=g,b=0,h=3+(l&7),l>>>=3,c-=3}else{for(T=g+7;c<T;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}l>>>=g,c-=g,b=0,h=11+(l&127),l>>>=7,c-=7}if(r.have+h>r.nlen+r.ndist){t.msg="invalid bit length repeat",r.mode=oe;break}for(;h--;)r.lens[r.have++]=b}}if(r.mode===oe)break;if(r.lens[256]===0){t.msg="invalid code -- missing end-of-block",r.mode=oe;break}if(r.lenbits=9,_={bits:r.lenbits},x=An(Zf,r.lens,0,r.nlen,r.lencode,0,r.work,_),r.lenbits=_.bits,x){t.msg="invalid literal/lengths set",r.mode=oe;break}if(r.distbits=6,r.distcode=r.distdyn,_={bits:r.distbits},x=An(Vf,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,_),r.distbits=_.bits,x){t.msg="invalid distances set",r.mode=oe;break}if(r.mode=Xi,e===Yi)break e;case Xi:r.mode=Ji;case Ji:if(s>=6&&d>=258){t.next_out=a,t.avail_out=d,t.next_in=o,t.avail_in=s,r.hold=l,r.bits=c,ov(t,f),a=t.next_out,i=t.output,d=t.avail_out,o=t.next_in,n=t.input,s=t.avail_in,l=r.hold,c=r.bits,r.mode===Et&&(r.back=-1);break}for(r.back=0;y=r.lencode[l&(1<<r.lenbits)-1],g=y>>>24,v=y>>>16&255,E=y&65535,!(g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(v&&(v&240)===0){for(C=g,S=v,I=E;y=r.lencode[I+((l&(1<<C+S)-1)>>C)],g=y>>>24,v=y>>>16&255,E=y&65535,!(C+g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}l>>>=C,c-=C,r.back+=C}if(l>>>=g,c-=g,r.back+=g,r.length=E,v===0){r.mode=Gf;break}if(v&32){r.back=-1,r.mode=Et;break}if(v&64){t.msg="invalid literal/length code",r.mode=oe;break}r.extra=v&15,r.mode=Lf;case Lf:if(r.extra){for(T=r.extra;c<T;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.length+=l&(1<<r.extra)-1,l>>>=r.extra,c-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=Df;case Df:for(;y=r.distcode[l&(1<<r.distbits)-1],g=y>>>24,v=y>>>16&255,E=y&65535,!(g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if((v&240)===0){for(C=g,S=v,I=E;y=r.distcode[I+((l&(1<<C+S)-1)>>C)],g=y>>>24,v=y>>>16&255,E=y&65535,!(C+g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}l>>>=C,c-=C,r.back+=C}if(l>>>=g,c-=g,r.back+=g,v&64){t.msg="invalid distance code",r.mode=oe;break}r.offset=E,r.extra=v&15,r.mode=Hf;case Hf:if(r.extra){for(T=r.extra;c<T;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.offset+=l&(1<<r.extra)-1,l>>>=r.extra,c-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){t.msg="invalid distance too far back",r.mode=oe;break}r.mode=Uf;case Uf:if(d===0)break e;if(h=f-d,r.offset>h){if(h=r.offset-h,h>r.whave&&r.sane){t.msg="invalid distance too far back",r.mode=oe;break}h>r.wnext?(h-=r.wnext,p=r.wsize-h):p=r.wnext-h,h>r.length&&(h=r.length),m=r.window}else m=i,p=a-r.offset,h=r.length;h>d&&(h=d),d-=h,r.length-=h;do i[a++]=m[p++];while(--h);r.length===0&&(r.mode=Ji);break;case Gf:if(d===0)break e;i[a++]=r.length,d--,r.mode=Ji;break;case bs:if(r.wrap){for(;c<32;){if(s===0)break e;s--,l|=n[o++]<<c,c+=8}if(f-=d,t.total_out+=f,r.total+=f,f&&(t.adler=r.check=r.flags?ht(r.check,i,f,a-f):_s(r.check,i,f,a-f)),f=d,(r.flags?l:qf(l))!==r.check){t.msg="incorrect data check",r.mode=oe;break}l=0,c=0}r.mode=zf;case zf:if(r.wrap&&r.flags){for(;c<32;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(l!==(r.total&4294967295)){t.msg="incorrect length check",r.mode=oe;break}l=0,c=0}r.mode=jf;case jf:x=cv;break e;case oe:x=Kf;break e;case ks:return Es;case uv:default:return We}return t.next_out=a,t.avail_out=d,t.next_in=o,t.avail_in=s,r.hold=l,r.bits=c,(r.wsize||f!==t.avail_out&&r.mode<oe&&(r.mode<bs||e!==_f))&&th(t,t.output,t.next_out,f-t.avail_out)?(r.mode=ks,Es):(u-=t.avail_in,f-=t.avail_out,t.total_in+=u,t.total_out+=f,r.total+=f,r.wrap&&f&&(t.adler=r.check=r.flags?ht(r.check,i,f,t.next_out-f):_s(r.check,i,f,t.next_out-f)),t.data_type=r.bits+(r.last?64:0)+(r.mode===Et?128:0)+(r.mode===Xi||r.mode===ys?256:0),(u===0&&f===0||e===_f)&&x===cr&&(x=dv),x)}function vv(t){if(!t||!t.state)return We;var e=t.state;return e.window&&(e.window=null),t.state=null,cr}function xv(t,e){var r;return!t||!t.state||(r=t.state,(r.wrap&2)===0)?We:(r.head=e,e.done=!1,cr)}function _v(t,e){var r=e.length,n,i,o;return!t||!t.state||(n=t.state,n.wrap!==0&&n.mode!==Qi)?We:n.mode===Qi&&(i=1,i=_s(i,e,r,0),i!==n.check)?Kf:(o=th(t,e,r,r),o?(n.mode=ks,Es):(n.havedict=1,cr))}Ye.inflateReset=Jf;Ye.inflateReset2=Qf;Ye.inflateResetKeep=Xf;Ye.inflateInit=wv;Ye.inflateInit2=eh;Ye.inflate=bv;Ye.inflateEnd=vv;Ye.inflateGetHeader=xv;Ye.inflateSetDictionary=_v;Ye.inflateInfo="pako inflate (from Nodeca project)"});var Ss=F((Z2,nh)=>{"use strict";nh.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var oh=F((V2,ih)=>{"use strict";function Ev(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}ih.exports=Ev});var sh=F(Rn=>{"use strict";var Wr=rh(),In=vt(),eo=ds(),fe=Ss(),Cs=Ui(),kv=us(),Sv=oh(),ah=Object.prototype.toString;function lr(t){if(!(this instanceof lr))return new lr(t);this.options=In.assign({chunkSize:16384,windowBits:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,e.windowBits===0&&(e.windowBits=-15)),e.windowBits>=0&&e.windowBits<16&&!(t&&t.windowBits)&&(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&(e.windowBits&15)===0&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new kv,this.strm.avail_out=0;var r=Wr.inflateInit2(this.strm,e.windowBits);if(r!==fe.Z_OK)throw new Error(Cs[r]);if(this.header=new Sv,Wr.inflateGetHeader(this.strm,this.header),e.dictionary&&(typeof e.dictionary=="string"?e.dictionary=eo.string2buf(e.dictionary):ah.call(e.dictionary)==="[object ArrayBuffer]"&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(r=Wr.inflateSetDictionary(this.strm,e.dictionary),r!==fe.Z_OK)))throw new Error(Cs[r])}lr.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i=this.options.dictionary,o,a,s,d,l,c=!1;if(this.ended)return!1;a=e===~~e?e:e===!0?fe.Z_FINISH:fe.Z_NO_FLUSH,typeof t=="string"?r.input=eo.binstring2buf(t):ah.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new In.Buf8(n),r.next_out=0,r.avail_out=n),o=Wr.inflate(r,fe.Z_NO_FLUSH),o===fe.Z_NEED_DICT&&i&&(o=Wr.inflateSetDictionary(this.strm,i)),o===fe.Z_BUF_ERROR&&c===!0&&(o=fe.Z_OK,c=!1),o!==fe.Z_STREAM_END&&o!==fe.Z_OK)return this.onEnd(o),this.ended=!0,!1;r.next_out&&(r.avail_out===0||o===fe.Z_STREAM_END||r.avail_in===0&&(a===fe.Z_FINISH||a===fe.Z_SYNC_FLUSH))&&(this.options.to==="string"?(s=eo.utf8border(r.output,r.next_out),d=r.next_out-s,l=eo.buf2string(r.output,s),r.next_out=d,r.avail_out=n-d,d&&In.arraySet(r.output,r.output,s,d,0),this.onData(l)):this.onData(In.shrinkBuf(r.output,r.next_out))),r.avail_in===0&&r.avail_out===0&&(c=!0)}while((r.avail_in>0||r.avail_out===0)&&o!==fe.Z_STREAM_END);return o===fe.Z_STREAM_END&&(a=fe.Z_FINISH),a===fe.Z_FINISH?(o=Wr.inflateEnd(this.strm),this.onEnd(o),this.ended=!0,o===fe.Z_OK):(a===fe.Z_SYNC_FLUSH&&(this.onEnd(fe.Z_OK),r.avail_out=0),!0)};lr.prototype.onData=function(t){this.chunks.push(t)};lr.prototype.onEnd=function(t){t===fe.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=In.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function Ts(t,e){var r=new lr(e);if(r.push(t,!0),r.err)throw r.msg||Cs[r.err];return r.result}function Cv(t,e){return e=e||{},e.raw=!0,Ts(t,e)}Rn.Inflate=lr;Rn.inflate=Ts;Rn.inflateRaw=Cv;Rn.ungzip=Ts});var dh=F((Y2,lh)=>{"use strict";var Tv=vt().assign,Av=ff(),Iv=sh(),Rv=Ss(),ch={};Tv(ch,Av,Iv,Rv);lh.exports=ch});var hh=F((X2,fh)=>{"use strict";var uh=(t,e)=>function(...r){let n=e.promiseModule;return new n((i,o)=>{e.multiArgs?r.push((...a)=>{e.errorFirst?a[0]?o(a):(a.shift(),i(a)):i(a)}):e.errorFirst?r.push((a,s)=>{a?o(a):i(s)}):r.push(i),t.apply(this,r)})};fh.exports=(t,e)=>{e=Object.assign({exclude:[/.+(Sync|Stream)$/],errorFirst:!0,promiseModule:Promise},e);let r=typeof t;if(!(t!==null&&(r==="object"||r==="function")))throw new TypeError(`Expected \`input\` to be a \`Function\` or \`Object\`, got \`${t===null?"null":r}\``);let n=o=>{let a=s=>typeof s=="string"?o===s:s.test(o);return e.include?e.include.some(a):!e.exclude.some(a)},i;r==="function"?i=function(...o){return e.excludeMain?t(...o):uh(t,e).apply(this,o)}:i=Object.create(Object.getPrototypeOf(t));for(let o in t){let a=t[o];i[o]=typeof a=="function"&&n(o)?uh(a,e):a}return i}});var _h=F((J2,xh)=>{function ph(t){return Array.isArray(t)?t:[t]}var Rs="",mh=" ",As="\\",Ov=/^\s+$/,Bv=/(?:[^\\]|^)\\$/,Pv=/^\\!/,Nv=/^\\#/,Fv=/\r?\n/g,$v=/^\.*\/|^\.+$/,Is="/",yh="node-ignore";typeof Symbol<"u"&&(yh=Symbol.for("node-ignore"));var gh=yh,Mv=(t,e,r)=>Object.defineProperty(t,e,{value:r}),Lv=/([0-z])-([0-z])/g,bh=()=>!1,Dv=t=>t.replace(Lv,(e,r,n)=>r.charCodeAt(0)<=n.charCodeAt(0)?e:Rs),Hv=t=>{let{length:e}=t;return t.slice(0,e-e%2)},Uv=[[/^\uFEFF/,()=>Rs],[/((?:\\\\)*?)(\\?\s+)$/,(t,e,r)=>e+(r.indexOf("\\")===0?mh:Rs)],[/(\\+?)\s/g,(t,e)=>{let{length:r}=e;return e.slice(0,r-r%2)+mh}],[/[\\$.|*+(){^]/g,t=>`\\${t}`],[/(?!\\)\?/g,()=>"[^/]"],[/^\//,()=>"^"],[/\//g,()=>"\\/"],[/^\^*\\\*\\\*\\\//,()=>"^(?:.*\\/)?"],[/^(?=[^^])/,function(){return/\/(?!$)/.test(this)?"^":"(?:^|\\/)"}],[/\\\/\\\*\\\*(?=\\\/|$)/g,(t,e,r)=>e+6<r.length?"(?:\\/[^\\/]+)*":"\\/.+"],[/(^|[^\\]+)(\\\*)+(?=.+)/g,(t,e,r)=>{let n=r.replace(/\\\*/g,"[^\\/]*");return e+n}],[/\\\\\\(?=[$.|*+(){^])/g,()=>As],[/\\\\/g,()=>As],[/(\\)?\[([^\]/]*?)(\\*)($|\])/g,(t,e,r,n,i)=>e===As?`\\[${r}${Hv(n)}${i}`:i==="]"&&n.length%2===0?`[${Dv(r)}${n}]`:"[]"],[/(?:[^*])$/,t=>/\/$/.test(t)?`${t}$`:`${t}(?=$|\\/$)`],[/(\^|\\\/)?\\\*$/,(t,e)=>`${e?`${e}[^/]+`:"[^/]*"}(?=$|\\/$)`]],wh=Object.create(null),Gv=(t,e)=>{let r=wh[t];return r||(r=Uv.reduce((n,[i,o])=>n.replace(i,o.bind(t)),t),wh[t]=r),e?new RegExp(r,"i"):new RegExp(r)},Ps=t=>typeof t=="string",zv=t=>t&&Ps(t)&&!Ov.test(t)&&!Bv.test(t)&&t.indexOf("#")!==0,jv=t=>t.split(Fv),Os=class{constructor(e,r,n,i){this.origin=e,this.pattern=r,this.negative=n,this.regex=i}},qv=(t,e)=>{let r=t,n=!1;t.indexOf("!")===0&&(n=!0,t=t.substr(1)),t=t.replace(Pv,"!").replace(Nv,"#");let i=Gv(t,e);return new Os(r,t,n,i)},Wv=(t,e)=>{throw new e(t)},kt=(t,e,r)=>Ps(t)?t?kt.isNotRelative(t)?r(`path should be a \`path.relative()\`d string, but got "${e}"`,RangeError):!0:r("path must not be empty",TypeError):r(`path must be a string, but got \`${e}\``,TypeError),vh=t=>$v.test(t);kt.isNotRelative=vh;kt.convert=t=>t;var Bs=class{constructor({ignorecase:e=!0,ignoreCase:r=e,allowRelativePaths:n=!1}={}){Mv(this,gh,!0),this._rules=[],this._ignoreCase=r,this._allowRelativePaths=n,this._initCache()}_initCache(){this._ignoreCache=Object.create(null),this._testCache=Object.create(null)}_addPattern(e){if(e&&e[gh]){this._rules=this._rules.concat(e._rules),this._added=!0;return}if(zv(e)){let r=qv(e,this._ignoreCase);this._added=!0,this._rules.push(r)}}add(e){return this._added=!1,ph(Ps(e)?jv(e):e).forEach(this._addPattern,this),this._added&&this._initCache(),this}addPattern(e){return this.add(e)}_testOne(e,r){let n=!1,i=!1;return this._rules.forEach(o=>{let{negative:a}=o;if(i===a&&n!==i||a&&!n&&!i&&!r)return;o.regex.test(e)&&(n=!a,i=a)}),{ignored:n,unignored:i}}_test(e,r,n,i){let o=e&&kt.convert(e);return kt(o,e,this._allowRelativePaths?bh:Wv),this._t(o,r,n,i)}_t(e,r,n,i){if(e in r)return r[e];if(i||(i=e.split(Is)),i.pop(),!i.length)return r[e]=this._testOne(e,n);let o=this._t(i.join(Is)+Is,r,n,i);return r[e]=o.ignored?o:this._testOne(e,n)}ignores(e){return this._test(e,this._ignoreCache,!1).ignored}createFilter(){return e=>!this.ignores(e)}filter(e){return ph(e).filter(this.createFilter())}test(e){return this._test(e,this._testCache,!0)}},to=t=>new Bs(t),Zv=t=>kt(t&&kt.convert(t),t,bh);to.isPathValid=Zv;to.default=to;xh.exports=to;if(typeof process<"u"&&(process.env&&process.env.IGNORE_TEST_WIN32||process.platform==="win32")){let t=r=>/^\\\\\?\\/.test(r)||/["<>|\u0000-\u001F]+/u.test(r)?r:r.replace(/\\/g,"/");kt.convert=t;let e=/^[a-z]:\//i;kt.isNotRelative=r=>e.test(r)||vh(r)}});var kh=F((Q2,Eh)=>{Eh.exports=function(t,e){var r=t,n=e,i=r.length,o=n.length,a=!1,s=null,d=i+1,l=[],c=[],u=[],f="",h=-1,p=0,m=1,y,g,v=function(){i>=o&&(y=r,g=i,r=n,n=y,i=o,o=g,a=!0,d=i+1)},E=function(b,x,w){return{x:b,y:x,k:w}},C=function(b,x){return{elem:b,t:x}},S=function(b,x,w){var _,T,A;for(x>w?_=l[b-1+d]:_=l[b+1+d],A=Math.max(x,w),T=A-b;T<i&&A<o&&r[T]===n[A];)++T,++A;return l[b+d]=c.length,c[c.length]=new E(T,A,_),A},I=function(b){var x,w,_,T,A;for(x=w=1,_=T=0,A=b.length-1;A>=0;--A)for(;_<b[A].x||T<b[A].y;)b[A].y-b[A].x>T-_?(a?u[u.length]=new C(n[T],h):u[u.length]=new C(n[T],m),++w,++T):b[A].y-b[A].x<T-_?(a?u[u.length]=new C(r[_],m):u[u.length]=new C(r[_],h),++x,++_):(u[u.length]=new C(r[_],p),f+=r[_],++x,++w,++_,++T)};return v(),{SES_DELETE:-1,SES_COMMON:0,SES_ADD:1,editdistance:function(){return s},getlcs:function(){return f},getses:function(){return u},compose:function(){var b,x,w,_,T,A,O,L;for(b=o-i,x=i+o+3,w={},O=0;O<x;++O)w[O]=-1,l[O]=-1;_=-1;do{for(++_,L=-_;L<=b-1;++L)w[L+d]=S(L,w[L-1+d]+1,w[L+1+d]);for(L=b+_;L>=b+1;--L)w[L+d]=S(L,w[L-1+d]+1,w[L+1+d]);w[b+d]=S(b,w[b-1+d]+1,w[b+1+d])}while(w[b+d]!==o);for(s=b+2*_,T=l[b+d],A=[];T!==-1;)A[A.length]=new E(c[T].x,c[T].y,null),T=c[T].k;I(A)}}}});var Th=F((ek,Ch)=>{var Vv=kh();function Kv(t,e){var r=new Vv(t,e);r.compose();for(var n=r.getses(),i,o,a=t.length-1,s=e.length-1,d=n.length-1;d>=0;--d)n[d].t===r.SES_COMMON?(o?(o.chain={file1index:a,file2index:s,chain:null},o=o.chain):(i={file1index:a,file2index:s,chain:null},o=i),a--,s--):n[d].t===r.SES_DELETE?a--:n[d].t===r.SES_ADD&&s--;var l={file1index:-1,file2index:-1,chain:null};return o?(o.chain=l,i):l}function Sh(t,e){for(var r=[],n=t.length,i=e.length,o=Kv(t,e);o!==null;o=o.chain){var a=n-o.file1index-1,s=i-o.file2index-1;n=o.file1index,i=o.file2index,(a||s)&&r.push({file1:[n+1,a],file2:[i+1,s]})}return r.reverse(),r}function Yv(t,e,r){var n,i=Sh(e,t),o=Sh(e,r),a=[];function s(O,L){a.push([O.file1[0],L,O.file1[1],O.file2[0],O.file2[1]])}for(n=0;n<i.length;n++)s(i[n],0);for(n=0;n<o.length;n++)s(o[n],2);a.sort(function(O,L){return O[0]-L[0]});var d=[],l=0;function c(O){O>l&&(d.push([1,l,O-l]),l=O)}for(var u=0;u<a.length;u++){for(var f=u,h=a[u],p=h[0],m=p+h[2];u<a.length-1;){var y=a[u+1],g=y[0];if(g>m)break;m=Math.max(m,g+y[2]),u++}if(c(p),f==u)h[4]>0&&d.push([h[1],h[3],h[4]]);else{var v={0:[t.length,-1,e.length,-1],2:[r.length,-1,e.length,-1]};for(n=f;n<=u;n++){h=a[n];var E=h[1],C=v[E],S=h[0],I=S+h[2],b=h[3],x=b+h[4];C[0]=Math.min(b,C[0]),C[1]=Math.max(x,C[1]),C[2]=Math.min(S,C[2]),C[3]=Math.max(I,C[3])}var w=v[0][0]+(p-v[0][2]),_=v[0][1]+(m-v[0][3]),T=v[2][0]+(p-v[2][2]),A=v[2][1]+(m-v[2][3]);d.push([-1,w,_-w,p,m-p,T,A-T])}l=m}return c(e.length),d}function Xv(t,e,r){var n=[],i=[t,e,r],o=Yv(t,e,r),a=[];function s(){a.length&&n.push({ok:a}),a=[]}function d(h){for(var p=0;p<h.length;p++)a.push(h[p])}function l(h){if(h[2]!=h[6])return!0;for(var p=h[1],m=h[5],y=0;y<h[2];y++)if(t[y+p]!=r[y+m])return!0;return!1}for(var c=0;c<o.length;c++){var u=o[c],f=u[0];f==-1?l(u)?(s(),n.push({conflict:{a:t.slice(u[1],u[1]+u[2]),aIndex:u[1],o:e.slice(u[3],u[3]+u[4]),oIndex:u[3],b:r.slice(u[5],u[5]+u[6]),bIndex:u[5]}})):d(i[0].slice(u[1],u[1]+u[2])):d(i[f].slice(u[1],u[1]+u[2]))}return s(),n}Ch.exports=Xv});var mi={$schema:"https://acode.app/schema/plugin/v0.1.0.json",id:"com.rsj_ronilson.gitlens.acode",name:"Git Lens Acode",main:"main.js",version:"1.0.0",readme:"readme.md",changelogs:"changelogs.md",repository:"https://github.com/ronilson-users/gitlens-acode-cm.git",icon:"icon.png",files:["assets/icon.svg"],minVersionCode:952,license:"MIT",keywords:["lens","acode","git","repo"],price:0,permissions:[],author:{name:"RjsRoni",email:"ronilson.stos@gmail.com",github:"https://github.com/ronilson-users/gitlens-acode-cm"}};var nt=class{constructor(e){this.listeners=new Set;this.value=e}get(){return this.value}set(e){Object.is(this.value,e)||(this.value=e,this.notify())}update(e){this.set(e(this.value))}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e(this.value)}};function n0(t){if(!t.includes("/"))throw new Error(`Invalid path: "${t}"`);return t.replace(/\/[^/]*$/,"")||"/"}function i0(t){if(t==="/")throw new Error(`Cannot get basename of "${t}"`);let e=t.lastIndexOf("/");return e===-1?t:t.slice(e+1)}function da(t){if(!t)return".";let e=[];for(let n of t.split("/"))n==="."||!n||(n===".."?e.length===0||e[e.length-1]===".."?e.push(".."):e[e.length-1]!=="/"&&e.pop():e.push(n));let r=e.join("/");return t.startsWith("/")?"/"+r:r||"."}function Oc(...t){if(t.length===0)return"";let e=t.join("/");return e=e.replace(/\/{2,}/g,"/"),e}function o0(t){if(t.length===0)return[];let e=t.split("/");return e[e.length-1]===""&&e.pop(),t[0]==="/"?e[0]="/":e[0]==="."&&e.shift(),e}function a0(...t){let e="";for(let r of t)if(r){if(!e){e=r;continue}r.startsWith("/")?e=r:e=da(Oc(e,r))}return e}function s0(t){var e;if(t.startsWith("content://com.android.externalstorage.documents/tree/primary")){if(t.indexOf("::")===-1){let n=decodeURIComponent(t).split("primary:")[1];return n.startsWith("/")||(n="/"+n),n}let r=t.split("::primary:")[1];return r.startsWith("/")||(r="/"+r),r}else if(t.startsWith("content://com.termux.documents/tree")){if(t.indexOf("::")===-1){let n=(e=decodeURIComponent(t).split("//")[2])==null?void 0:e.replace("data/data/com.termux/files/home","/$HOME");return n?`${n.startsWith("/")?n:"/"+n}`:"/$HOME"}return t.split("::")[1].replace("/data/data/com.termux/files/home","/$HOME")}else if(t.startsWith("file:///storage/emulated/0/"))return t.replace("file:///storage/emulated/0/","");throw new Error("Unsupported URI")}function c0(t){var a;if(!t||t==="."||t===".."||t==="./"||t==="../")throw new Error(`Cannot convert relative path "${t}" to URI. Paths must be absolute (starting with "/" or "/$HOME"). This usually happens when isomorphic-git tries to read the current directory.`);let e=da(t);if(e.startsWith("/$HOME")){let s=e.replace(/\/\$HOME(_BASEDIR)?/g,"");return s.startsWith("/")||(s="/"+s),"content://com.termux.documents/tree/%2Fdata%2Fdata%2Fcom.termux%2Ffiles%2Fhome::/data/data/com.termux/files/home"+s}let r=e.split("/"),n=localStorage.getItem("Path_ProjectRoot"),i,o;return n&&e.startsWith(n+"/")?(i=n.slice(1).replace(/\//g,"%2F"),o=e.slice(n.length+1)):n&&e===n?(i=n.slice(1).replace(/\//g,"%2F"),o=""):(i=((a=n==null?void 0:n.slice(1))==null?void 0:a.replace(/\//g,"%2F"))||r[1],o=r.slice(1).join("/")),`content://com.android.externalstorage.documents/tree/primary:${i}::primary:${o}`}var l0={dirname:n0,basename:i0,join:Oc,split:o0,resolve:a0,normalize:da,uriToPath:s0,pathToUri:c0},X=l0;function d0(t,e){return t.status!==e.status?!1:"dir"in t&&"dir"in e?t.dir===e.dir:!0}var _r=class _r{constructor(){this.onFolderChange=()=>{this.refresh()};this.editorManagerWired=!1;this.destroyed=!1;this.wireAttempts=0;this.refreshToken=0;this.store=new nt({status:"loading"}),this.refresh(),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("add-folder",this.onFolderChange),editorManager.on("remove-folder",this.onFolderChange),editorManager.on("update-folder",this.onFolderChange),this.editorManagerWired=!0}catch(e){if(this.wireAttempts++,this.wireAttempts>=_r.MAX_WIRE_ATTEMPTS){console.error(`[RepoWatcher] desistindo de wirar editorManager ap\xF3s ${this.wireAttempts} tentativas:`,e);return}let r=Math.min(10*2**(this.wireAttempts-1),_r.MAX_WIRE_DELAY_MS);console.error(`[RepoWatcher] editorManager indispon\xEDvel no construtor, tentando de novo em ${r}ms:`,e),setTimeout(()=>this.wireEditorManagerEvents(),r)}}setIfChanged(e){d0(this.store.get(),e)||this.store.set(e)}async refresh(){let e=++this.refreshToken,r=this.store.get(),n=window.addedFolder;if(!n||n.length===0){this.setIfChanged({status:"no-folder"});return}if(n.length>1){this.setIfChanged({status:"multiple-folders"});return}let i=n[0].url;if(!i||i.length===0||i.length>200){console.warn("Invalid directory path:",i),this.setIfChanged({status:"no-folder"});return}let o;try{o=X.uriToPath(i)}catch(a){console.error("[RepoWatcher] falha ao converter folderUrl em path:",i,a),this.setIfChanged({status:"no-folder"});return}if(!(r.status==="ready"&&r.dir===o)){try{localStorage.setItem("Path_ProjectRoot",o);let a=localStorage.getItem("Path_ProjectRoot");if(a!==o){console.error(`[RepoWatcher] Path_ProjectRoot N\xC3O foi persistido corretamente! Tentei salvar "${o}" mas localStorage.getItem() devolveu "${a}". localStorage pode estar bloqueado/indispon\xEDvel neste WebView. Abortando refresh pra evitar SecurityException no pr\xF3ximo git call.`),this.setIfChanged({status:"not-a-repo",dir:o});return}else console.log(`[RepoWatcher] folderUrl="${i}" -> dir="${o}" (Path_ProjectRoot salvo e confirmado)`)}catch(a){console.error(`[RepoWatcher] localStorage.setItem('Path_ProjectRoot', "${o}") lan\xE7ou erro:`,a),this.setIfChanged({status:"not-a-repo",dir:o});return}try{let a=await this.checkIsGitRepo(i);if(e!==this.refreshToken)return;this.setIfChanged(a?{status:"ready",dir:o}:{status:"not-a-repo",dir:o})}catch(a){if(console.error("Error checking repo status:",a),e!==this.refreshToken)return;this.setIfChanged({status:"no-folder"})}}}async checkIsGitRepo(e){try{let n=await acode.require("fs")(e);return(await Promise.race([n.lsDir(),new Promise((o,a)=>setTimeout(()=>a(new Error(`Tempo esgotado ao listar "${e}" (15s)`)),15e3))])).some(o=>o.name===".git"&&o.isDirectory)}catch(r){return typeof r=="string"&&(r.includes("Permission Denial")||r.includes("SecurityException"))?(console.warn("Permission denied accessing:",e),!1):(console.error("Error checking .git folder:",r),!1)}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}refreshNow(){return this.refresh()}destroy(){if(this.destroyed=!0,!!this.editorManagerWired)try{editorManager.off("add-folder",this.onFolderChange),editorManager.off("remove-folder",this.onFolderChange),editorManager.off("update-folder",this.onFolderChange)}catch(e){console.warn("[RepoWatcher] erro ao desregistrar editorManager:",e)}}};_r.MAX_WIRE_ATTEMPTS=10,_r.MAX_WIRE_DELAY_MS=2e3;var Er=_r;var gi=class{constructor(e,r=2500){this.repo=e;this.intervalMs=r;this.timer=null;this.lastRaw=null;this.inFlight=!1;this.store=new nt(null)}start(){this.timer||(this.tick(),this.timer=setInterval(()=>{this.tick()},this.intervalMs))}stop(){this.timer&&(clearInterval(this.timer),this.timer=null)}async tick(){if(!this.inFlight){this.inFlight=!0;try{let e=await this.repo.readHeadRaw();e!==this.lastRaw&&(this.lastRaw=e,this.store.set(e))}finally{this.inFlight=!1}}}destroy(){this.stop()}};function ua(){let t=editorManager.activeFile;return t?{uri:t.uri,filename:t.filename,location:t.location}:null}var wi=class{constructor(){this.onSwitchFile=()=>{this.store.set(ua())};this.editorManagerWired=!1;this.destroyed=!1;let e=null;try{e=ua()}catch(r){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor:",r)}this.store=new nt(e),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("switch-file",this.onSwitchFile),editorManager.on("remove-file",this.onSwitchFile),this.editorManagerWired=!0,this.store.set(ua())}catch(e){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor, tentando de novo:",e),setTimeout(()=>this.wireEditorManagerEvents(),0)}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}destroy(){this.destroyed=!0,this.editorManagerWired&&(editorManager.off("switch-file",this.onSwitchFile),editorManager.off("remove-file",this.onSwitchFile))}};var Do={};e0(Do,{Errors:()=>fp,STAGE:()=>Dt,TREE:()=>ye,WORKDIR:()=>nn,abortMerge:()=>mp,add:()=>ei,addNote:()=>Ep,addRemote:()=>bo,annotatedTag:()=>Sp,branch:()=>ni,checkout:()=>Tt,cherryPick:()=>Ip,clone:()=>Np,commit:()=>oi,currentBranch:()=>xo,default:()=>c_,deleteBranch:()=>ai,deleteRef:()=>_o,deleteRemote:()=>Eo,deleteTag:()=>Fp,expandOid:()=>$p,expandRef:()=>Mp,fastForward:()=>Hp,fetch:()=>Up,findMergeBase:()=>Gp,findRoot:()=>jp,getConfig:()=>si,getConfigAll:()=>qp,getRemoteInfo:()=>Wp,getRemoteInfo2:()=>Vp,hashBlob:()=>Kp,indexPack:()=>Yp,init:()=>ko,isDescendent:()=>Jp,isIgnored:()=>So,listBranches:()=>ci,listFiles:()=>Co,listNotes:()=>em,listRefs:()=>tm,listRemotes:()=>To,listServerRefs:()=>rm,listTags:()=>Ao,log:()=>Io,merge:()=>im,packObjects:()=>am,pull:()=>Ro,push:()=>Oo,readBlob:()=>Bo,readCommit:()=>Zt,readNote:()=>lm,readObject:()=>dm,readTag:()=>um,readTree:()=>Po,remove:()=>No,removeNote:()=>fm,renameBranch:()=>hm,resetIndex:()=>Fo,resolveRef:()=>vr,setConfig:()=>li,stash:()=>Vt,status:()=>bm,statusMatrix:()=>di,tag:()=>$o,updateIndex:()=>xm,version:()=>_m,walk:()=>Mo,writeBlob:()=>Em,writeCommit:()=>km,writeObject:()=>Sm,writeRef:()=>Lo,writeTag:()=>Cm,writeTree:()=>Tm});var nc=yt(pu(),1),ep=yt(yu(),1),fr=yt(vu(),1),tp=yt(_u(),1),mo=yt(dh(),1),Pn=yt(hh(),1),rp=yt(_h(),1),np=yt(Th(),1),q=class t extends Error{constructor(e){super(e),this.caller=""}toJSON(){return{code:this.code,data:this.data,caller:this.caller,message:this.message,stack:this.stack}}fromJSON(e){let r=new t(e.message);return r.code=e.code,r.data=e.data,r.caller=e.caller,r.stack=e.stack,r}get isIsomorphicGitError(){return!0}},Nn=class t extends q{constructor(e){super(`Modifying the index is not possible because you have unmerged files: ${e.toString}. Fix them up in the work tree, and then use 'git add/rm as appropriate to mark resolution and make a commit.`),this.code=this.name=t.code,this.data={filepaths:e}}};Nn.code="UnmergedPathsError";var G=class t extends q{constructor(e){super(`An internal error caused this command to fail.

If you're using an application that depends on isomorphic-git, please report this error to that application's developers.

If you're a developer and you believe this is a bug in isomorphic-git, please file an issue at https://github.com/isomorphic-git/isomorphic-git/issues with a minimal reproduction, version and environment details, and this error message: ${e}`),this.code=this.name=t.code,this.data={message:e}}};G.code="InternalError";var hr=class t extends q{constructor(e){super(`The filepath "${e}" contains unsafe character sequences`),this.code=this.name=t.code,this.data={filepath:e}}};hr.code="UnsafeFilepathError";var Xe=class{constructor(e){this.buffer=e,this._start=0}eof(){return this._start>=this.buffer.length}tell(){return this._start}seek(e){this._start=e}slice(e){let r=this.buffer.slice(this._start,this._start+e);return this._start+=e,r}toString(e,r){let n=this.buffer.toString(e,this._start,this._start+r);return this._start+=r,n}write(e,r,n){let i=this.buffer.write(e,this._start,r,n);return this._start+=r,i}copy(e,r,n){let i=e.copy(this.buffer,this._start,r,n);return this._start+=i,i}readUInt8(){let e=this.buffer.readUInt8(this._start);return this._start+=1,e}writeUInt8(e){let r=this.buffer.writeUInt8(e,this._start);return this._start+=1,r}readUInt16BE(){let e=this.buffer.readUInt16BE(this._start);return this._start+=2,e}writeUInt16BE(e){let r=this.buffer.writeUInt16BE(e,this._start);return this._start+=2,r}readUInt32BE(){let e=this.buffer.readUInt32BE(this._start);return this._start+=4,e}writeUInt32BE(e){let r=this.buffer.writeUInt32BE(e,this._start);return this._start+=4,r}};function go(t,e){return-(t<e)||+(t>e)}function ip(t,e){return go(t.path,e.path)}function op(t){let e=t>0?t>>12:0;e!==4&&e!==8&&e!==10&&e!==14&&(e=8);let r=t&511;return r&73?r=493:r=420,e!==8&&(r=0),(e<<12)+r}var pt=2**32;function Ah(t,e,r,n){if(t!==void 0&&e!==void 0)return[t,e];r===void 0&&(r=n.valueOf());let i=Math.floor(r/1e3),o=(r-i*1e3)*1e6;return[i,o]}function Vr(t){let[e,r]=Ah(t.ctimeSeconds,t.ctimeNanoseconds,t.ctimeMs,t.ctime),[n,i]=Ah(t.mtimeSeconds,t.mtimeNanoseconds,t.mtimeMs,t.mtime);return{ctimeSeconds:e%pt,ctimeNanoseconds:r%pt,mtimeSeconds:n%pt,mtimeNanoseconds:i%pt,dev:t.dev%pt,ino:t.ino%pt,mode:op(t.mode%pt),uid:t.uid%pt,gid:t.gid%pt,size:t.size>-1?t.size%pt:0}}function Jv(t){let e="";for(let r of new Uint8Array(t))r<16&&(e+="0"),e+=r.toString(16);return e}var Ns=null;async function gt(t){return Ns===null&&(Ns=await ex()),Ns?ap(t):Qv(t)}function Qv(t){return new nc.default().update(t).digest("hex")}async function ap(t){let e=await crypto.subtle.digest("SHA-1",t);return Jv(e)}async function ex(){try{return await ap(new Uint8Array([]))==="da39a3ee5e6b4b0d3255bfef95601890afd80709"}catch{}return!1}function tx(t){return{assumeValid:!!(t&32768),extended:!!(t&16384),stage:(t&12288)>>12,nameLength:t&4095}}function rx(t){let e=t.flags;return e.extended=!1,e.nameLength=Math.min(Buffer.from(t.path).length,4095),(e.assumeValid?32768:0)+(e.extended?16384:0)+((e.stage&3)<<12)+(e.nameLength&4095)}var js=class t{constructor(e,r){this._dirty=!1,this._unmergedPaths=r||new Set,this._entries=e||new Map}_addEntry(e){if(e.flags.stage===0)e.stages=[e],this._entries.set(e.path,e),this._unmergedPaths.delete(e.path);else{let r=this._entries.get(e.path);r||(this._entries.set(e.path,e),r=e),r.stages[e.flags.stage]=e,this._unmergedPaths.add(e.path)}}static async from(e){if(Buffer.isBuffer(e))return t.fromBuffer(e);if(e===null)return new t(null);throw new G("invalid type passed to GitIndex.from")}static async fromBuffer(e){if(e.length===0)throw new G("Index file is empty (.git/index)");let r=new t,n=new Xe(e),i=n.toString("utf8",4);if(i!=="DIRC")throw new G(`Invalid dircache magic file number: ${i}`);let o=await gt(e.slice(0,-20)),a=e.slice(-20).toString("hex");if(a!==o)throw new G(`Invalid checksum in GitIndex buffer: expected ${a} but saw ${o}`);let s=n.readUInt32BE();if(s!==2)throw new G(`Unsupported dircache version: ${s}`);let d=n.readUInt32BE(),l=0;for(;!n.eof()&&l<d;){let c={};c.ctimeSeconds=n.readUInt32BE(),c.ctimeNanoseconds=n.readUInt32BE(),c.mtimeSeconds=n.readUInt32BE(),c.mtimeNanoseconds=n.readUInt32BE(),c.dev=n.readUInt32BE(),c.ino=n.readUInt32BE(),c.mode=n.readUInt32BE(),c.uid=n.readUInt32BE(),c.gid=n.readUInt32BE(),c.size=n.readUInt32BE(),c.oid=n.slice(20).toString("hex");let u=n.readUInt16BE();c.flags=tx(u);let f=e.indexOf(0,n.tell()+1)-n.tell();if(f<1)throw new G(`Got a path length of: ${f}`);if(c.path=n.toString("utf8",f),c.path.includes("..\\")||c.path.includes("../"))throw new hr(c.path);let h=8-(n.tell()-12)%8;for(h===0&&(h=8);h--;){let p=n.readUInt8();if(p!==0)throw new G(`Expected 1-8 null characters but got '${p}' after ${c.path}`);if(n.eof())throw new G("Unexpected end of file")}c.stages=[],r._addEntry(c),l++}return r}get unmergedPaths(){return[...this._unmergedPaths]}get entries(){return[...this._entries.values()].sort(ip)}get entriesMap(){return this._entries}get entriesFlat(){return[...this.entries].flatMap(e=>e.stages.length>1?e.stages.filter(r=>r):e)}*[Symbol.iterator](){for(let e of this.entries)yield e}insert({filepath:e,stats:r,oid:n,stage:i=0}){r||(r={ctimeSeconds:0,ctimeNanoseconds:0,mtimeSeconds:0,mtimeNanoseconds:0,dev:0,ino:0,mode:0,uid:0,gid:0,size:0}),r=Vr(r);let o=Buffer.from(e),a={ctimeSeconds:r.ctimeSeconds,ctimeNanoseconds:r.ctimeNanoseconds,mtimeSeconds:r.mtimeSeconds,mtimeNanoseconds:r.mtimeNanoseconds,dev:r.dev,ino:r.ino,mode:r.mode||33188,uid:r.uid,gid:r.gid,size:r.size,path:e,oid:n,flags:{assumeValid:!1,extended:!1,stage:i,nameLength:o.length<4095?o.length:4095},stages:[]};this._addEntry(a),this._dirty=!0}delete({filepath:e}){if(this._entries.has(e))this._entries.delete(e);else for(let r of this._entries.keys())r.startsWith(e+"/")&&this._entries.delete(r);this._unmergedPaths.has(e)&&this._unmergedPaths.delete(e),this._dirty=!0}clear(){this._entries.clear(),this._dirty=!0}has({filepath:e}){return this._entries.has(e)}render(){return this.entries.map(e=>`${e.mode.toString(8)} ${e.oid}    ${e.path}`).join(`
`)}static async _entryToBuffer(e){let r=Buffer.from(e.path),n=Math.ceil((62+r.length+1)/8)*8,i=Buffer.alloc(n),o=new Xe(i),a=Vr(e);return o.writeUInt32BE(a.ctimeSeconds),o.writeUInt32BE(a.ctimeNanoseconds),o.writeUInt32BE(a.mtimeSeconds),o.writeUInt32BE(a.mtimeNanoseconds),o.writeUInt32BE(a.dev),o.writeUInt32BE(a.ino),o.writeUInt32BE(a.mode),o.writeUInt32BE(a.uid),o.writeUInt32BE(a.gid),o.writeUInt32BE(a.size),o.write(e.oid,20,"hex"),o.writeUInt16BE(rx(e)),o.write(e.path,r.length,"utf8"),i}async toObject(){let e=Buffer.alloc(12),r=new Xe(e);r.write("DIRC",4,"utf8"),r.writeUInt32BE(2),r.writeUInt32BE(this.entriesFlat.length);let n=[];for(let s of this.entries)if(n.push(t._entryToBuffer(s)),s.stages.length>1)for(let d of s.stages)d&&d!==s&&n.push(t._entryToBuffer(d));n=await Promise.all(n);let i=Buffer.concat(n),o=Buffer.concat([e,i]),a=await gt(o);return Buffer.concat([o,Buffer.from(a,"hex")])}};function no(t,e,r=!0,n=!0){let i=Vr(t),o=Vr(e);return r&&i.mode!==o.mode||i.mtimeSeconds!==o.mtimeSeconds||i.ctimeSeconds!==o.ctimeSeconds||i.uid!==o.uid||i.gid!==o.gid||n&&i.ino!==o.ino||i.size!==o.size}var Fs;function nx(){return Fs===void 0&&(Fs=new ep.default({maxPending:1/0})),Fs}function we(t,e){return nx().acquire(t,e)}var $s=Symbol("IndexCache");function ix(){return{map:new Map,stats:new Map}}async function ox(t,e,r){let[n,i]=await Promise.all([t.lstat(e),t.read(e)]),o=await js.from(i);r.map.set(e,o),r.stats.set(e,n)}async function ax(t,e,r){let n=r.stats.get(e);if(n===void 0)return!0;if(n===null)return!1;let i=await t.lstat(e);return i===null?!1:no(n,i)}var ue=class{static async acquire({fs:e,gitdir:r,cache:n,allowUnmerged:i=!0},o){n[$s]||(n[$s]=ix());let a=`${r}/index`,s,d=[];return await we(a,async()=>{let l=n[$s];await ax(e,a,l)&&await ox(e,a,l);let c=l.map.get(a);if(d=c.unmergedPaths,d.length&&!i)throw new Nn(d);if(s=await o(c),c._dirty){let u=await c.toObject();await e.write(a,u),l.stats.set(a,await e.lstat(a)),c._dirty=!1}}),s}};function io(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e>-1&&(t=t.slice(e+1)),t}function pr(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e===-1?".":e===0?"/":t.slice(0,e)}function sp(t){let e=new Map,r=function(i){if(!e.has(i)){let o={type:"tree",fullpath:i,basename:io(i),metadata:{},children:[]};e.set(i,o),o.parent=r(pr(i)),o.parent&&o.parent!==o&&o.parent.children.push(o)}return e.get(i)},n=function(i,o){if(!e.has(i)){let a={type:"blob",fullpath:i,basename:io(i),metadata:o,parent:r(pr(i)),children:[]};a.parent&&a.parent.children.push(a),e.set(i,a)}return e.get(i)};r(".");for(let i of t)n(i.path,i);return e}function sx(t){switch(t){case 16384:return"tree";case 33188:return"blob";case 33261:return"blob";case 40960:return"blob";case 57344:return"commit"}throw new G(`Unexpected GitTree entry mode: ${t.toString(8)}`)}var qs=class{constructor({fs:e,gitdir:r,cache:n}){this.treePromise=ue.acquire({fs:e,gitdir:r,cache:n},async function(o){return sp(o.entries)});let i=this;this.ConstructEntry=class{constructor(a){this._fullpath=a,this._type=!1,this._mode=!1,this._stat=!1,this._oid=!1}async type(){return i.type(this)}async mode(){return i.mode(this)}async stat(){return i.stat(this)}async content(){return i.content(this)}async oid(){return i.oid(this)}}}async readdir(e){let r=e._fullpath,i=(await this.treePromise).get(r);if(!i||i.type==="blob")return null;if(i.type!=="tree")throw new Error(`ENOTDIR: not a directory, scandir '${r}'`);let o=i.children.map(a=>a.fullpath);return o.sort(go),o}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let n=(await this.treePromise).get(e._fullpath);if(!n)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let i=n.type==="tree"?{}:Vr(n.metadata);e._type=n.type==="tree"?"tree":sx(i.mode),e._mode=i.mode,n.type==="tree"?e._stat=void 0:e._stat=i}return e._stat}async content(e){}async oid(e){if(e._oid===!1){let n=(await this.treePromise).get(e._fullpath);e._oid=n.metadata.oid}return e._oid}},wo=Symbol("GitWalkSymbol");function Dt(){let t=Object.create(null);return Object.defineProperty(t,wo,{value:function({fs:e,gitdir:r,cache:n}){return new qs({fs:e,gitdir:r,cache:n})}}),Object.freeze(t),t}var Q=class t extends q{constructor(e){super(`Could not find ${e}.`),this.code=this.name=t.code,this.data={what:e}}};Q.code="NotFoundError";var Ee=class t extends q{constructor(e,r,n,i){super(`Object ${e} ${i?`at ${i}`:""}was anticipated to be a ${n} but it is a ${r}.`),this.code=this.name=t.code,this.data={oid:e,actual:r,expected:n,filepath:i}}};Ee.code="ObjectTypeError";var Ht=class t extends q{constructor(e){super(`Expected a 40-char hex object id but saw "${e}".`),this.code=this.name=t.code,this.data={value:e}}};Ht.code="InvalidOidError";var De=class t extends q{constructor(e,r){super(`"${e}" would be an invalid git reference. (Hint: a valid alternative would be "${r}".)`),this.code=this.name=t.code,this.data={ref:e,suggestion:r}}};De.code="InvalidRefNameError";var Fn=class t extends q{constructor(e){super(`Could not find a fetch refspec for remote "${e}". Make sure the config file has an entry like the following:
[remote "${e}"]
	fetch = +refs/heads/*:refs/remotes/origin/*
`),this.code=this.name=t.code,this.data={remote:e}}};Fn.code="NoRefspecError";var oo=class t{constructor(e){if(this.refs=new Map,this.parsedConfig=[],e){let r=null;this.parsedConfig=e.trim().split(`
`).map(n=>{if(/^\s*#/.test(n))return{line:n,comment:!0};let i=n.indexOf(" ");if(n.startsWith("^")){let o=n.slice(1);return this.refs.set(r+"^{}",o),{line:n,ref:r,peeled:o}}else{let o=n.slice(0,i);return r=n.slice(i+1),this.refs.set(r,o),{line:n,ref:r,oid:o}}})}return this}static from(e){return new t(e)}delete(e){this.parsedConfig=this.parsedConfig.filter(r=>r.ref!==e),this.refs.delete(e)}toString(){return this.parsedConfig.map(({line:e})=>e).join(`
`)+`
`}},ao=class t{constructor({remotePath:e,localPath:r,force:n,matchPrefix:i}){Object.assign(this,{remotePath:e,localPath:r,force:n,matchPrefix:i})}static from(e){let[r,n,i,o,a]=e.match(/^(\+?)(.*?)(\*?):(.*?)(\*?)$/).slice(1),s=r==="+",d=i==="*";if(d!==(a==="*"))throw new G("Invalid refspec");return new t({remotePath:n,localPath:o,force:s,matchPrefix:d})}translate(e){if(this.matchPrefix){if(e.startsWith(this.remotePath))return this.localPath+e.replace(this.remotePath,"")}else if(e===this.remotePath)return this.localPath;return null}reverseTranslate(e){if(this.matchPrefix){if(e.startsWith(this.localPath))return this.remotePath+e.replace(this.localPath,"")}else if(e===this.localPath)return this.remotePath;return null}},Ws=class t{constructor(e=[]){this.rules=e}static from(e){let r=[];for(let n of e)r.push(ao.from(n));return new t(r)}add(e){let r=ao.from(e);this.rules.push(r)}translate(e){let r=[];for(let n of this.rules)for(let i of e){let o=n.translate(i);o&&r.push([i,o])}return r}translateOne(e){let r=null;for(let n of this.rules){let i=n.translate(e);i&&(r=i)}return r}localNamespaces(){return this.rules.filter(e=>e.matchPrefix).map(e=>e.localPath.replace(/\/$/,""))}};function cx(t,e){let r=t.replace(/\^\{\}$/,""),n=e.replace(/\^\{\}$/,""),i=-(r<n)||+(r>n);return i===0?t.endsWith("^{}")?1:-1:i}var lx=/(^|[/.])([/.]|$)|^@$|@{|[\x00-\x20\x7f~^:?*[\\]|\.lock(\/|$)/;function Kr(t,e){if(typeof t!="string")throw new TypeError("Reference name must be a string");return!lx.test(t)&&(!!e||t.includes("/"))}function dx(t,e){let r="",n=0,i=-1,o=0,a="\0";for(let s=0;s<=t.length;++s){if(s<t.length)a=t[s];else{if(a==="/")break;a="/"}if(a==="/"){if(!(i===s-1||o===1))if(o===2){if(r.length<2||n!==2||r.at(-1)!=="."||r.at(-2)!=="."){if(r.length>2){let d=r.lastIndexOf("/");d===-1?(r="",n=0):(r=r.slice(0,d),n=r.length-1-r.lastIndexOf("/")),i=s,o=0;continue}else if(r.length!==0){r="",n=0,i=s,o=0;continue}}e&&(r+=r.length>0?"/..":"..",n=2)}else r.length>0?r+="/"+t.slice(i+1,s):r=t.slice(i+1,s),n=s-i-1;i=s,o=0}else a==="."&&o!==-1?++o:o=-1}return r}function ux(t){return t.length>=2&&/^[a-zA-Z]:/.test(t)?t.slice(0,2):null}function fx(t){if(!t.length)return".";t=t.replace(/\\/g,"/");let e=ux(t),r=t[0]==="/"||e!==null&&t[2]==="/",n=t.at(-1)==="/",i=e?t.slice(2):t,o=dx(i,!r);if(!o.length){let a=e?r?e+"/":e:r?"/":".";return n&&!r?a+"/":a}return n&&(o+="/"),e?r?`${e}/${o}`:`${e}${o}`:r?`/${o}`:o}function B(...t){if(t.length===0)return".";let e;for(let r=0;r<t.length;++r){let n=t[r].replace(/\\/g,"/");n.length!==0&&(/^[a-zA-Z]:\//.test(n)||e===void 0?e=n:e+="/"+n)}return e===void 0?".":fx(e)}var hx=t=>{if(typeof t=="number")return t;t=t.toLowerCase();let e=parseInt(t);return t.endsWith("k")&&(e*=1024),t.endsWith("m")&&(e*=1024*1024),t.endsWith("g")&&(e*=1024*1024*1024),e},On=t=>{if(typeof t=="boolean")return t;if(t=t.trim().toLowerCase(),t==="true"||t==="yes"||t==="on")return!0;if(t==="false"||t==="no"||t==="off")return!1;throw Error(`Expected 'true', 'false', 'yes', 'no', 'on', or 'off', but got ${t}`)},Ih={core:{filemode:On,bare:On,logallrefupdates:On,symlinks:On,ignorecase:On,bigFileThreshold:hx}},px=/^\[([A-Za-z0-9-.]+)(?: "(.*)")?\]$/,mx=/^[A-Za-z0-9-.]+$/,gx=/^([A-Za-z][A-Za-z-]*)(?: *= *(.*))?$/,wx=/^[A-Za-z][A-Za-z-]*$/,yx=/^(.*?)( *[#;].*)$/,bx=t=>{let e=px.exec(t);if(e!=null){let[r,n]=e.slice(1);return[r,n]}return null},vx=t=>{let e=gx.exec(t);if(e!=null){let[r,n="true"]=e.slice(1),i=xx(n),o=_x(i);return[r,o]}return null},xx=t=>{let e=yx.exec(t);if(e==null)return t;let[r,n]=e.slice(1);return Rh(r)&&Rh(n)?`${r}${n}`:r},Rh=t=>(t.match(/(?:^|[^\\])"/g)||[]).length%2!==0,_x=t=>t.split("").reduce((e,r,n,i)=>{let o=r==='"'&&i[n-1]!=="\\",a=r==="\\"&&i[n+1]==='"';return o||a?e:e+r},""),Oh=t=>t!=null?t.toLowerCase():null,Zs=(t,e,r)=>[Oh(t),e,Oh(r)].filter(n=>n!=null).join("."),Bh=t=>{let e=t.split("."),r=e.shift(),n=e.pop(),i=e.length?e.join("."):void 0;return{section:r,subsection:i,name:n,path:Zs(r,i,n),sectionPath:Zs(r,i,null),isSection:!!r}},Ex=(t,e)=>t.reduce((r,n,i)=>e(n)?i:r,-1),Vs=class t{constructor(e){let r=null,n=null;this.parsedConfig=e?e.split(`
`).map(i=>{let o=null,a=null,s=i.trim(),d=bx(s),l=d!=null;if(l)[r,n]=d;else{let u=vx(s);u!=null&&([o,a]=u)}let c=Zs(r,n,o);return{line:i,isSection:l,section:r,subsection:n,name:o,value:a,path:c}}):[]}static from(e){return new t(e)}async get(e,r=!1){let n=Bh(e).path,i=this.parsedConfig.filter(o=>o.path===n).map(({section:o,name:a,value:s})=>{let d=Ih[o]&&Ih[o][a];return d?d(s):s});return r?i:i.pop()}async getall(e){return this.get(e,!0)}async getSubsections(e){return this.parsedConfig.filter(r=>r.isSection&&r.section===e).map(r=>r.subsection)}async deleteSection(e,r){this.parsedConfig=this.parsedConfig.filter(n=>!(n.section===e&&n.subsection===r))}async append(e,r){return this.set(e,r,!0)}async set(e,r,n=!1){let{section:i,subsection:o,name:a,path:s,sectionPath:d,isSection:l}=Bh(e),c=Ex(this.parsedConfig,u=>u.path===s);if(r==null)c!==-1&&this.parsedConfig.splice(c,1);else if(c!==-1){let u=this.parsedConfig[c],f=Object.assign({},u,{name:a,value:r,modified:!0});n?this.parsedConfig.splice(c+1,0,f):this.parsedConfig[c]=f}else{let u=this.parsedConfig.findIndex(h=>h.path===d),f={section:i,subsection:o,name:a,value:r,modified:!0,path:s};if(mx.test(i)&&wx.test(a))if(u>=0)this.parsedConfig.splice(u+1,0,f);else{let h={isSection:l,section:i,subsection:o,modified:!0,path:d};this.parsedConfig.push(h,f)}}}toString(){return this.parsedConfig.map(({line:e,section:r,subsection:n,name:i,value:o,modified:a=!1})=>a?i!=null&&o!=null?typeof o=="string"&&/[#;]/.test(o)?`	${i} = "${o}"`:`	${i} = ${o}`:n!=null?`[${r} "${n}"]`:`[${r}]`:e).join(`
`)}},ce=class{static async get({fs:e,gitdir:r}){let n=await e.read(`${r}/config`,{encoding:"utf8"});return Vs.from(n)}static async save({fs:e,gitdir:r,config:n}){await e.write(`${r}/config`,n.toString(),{encoding:"utf8"})}},Bn=t=>[`${t}`,`refs/${t}`,`refs/tags/${t}`,`refs/heads/${t}`,`refs/remotes/${t}`,`refs/remotes/${t}/HEAD`],Ks=["config","description","index","shallow","commondir"];function dr(t){if(Ks.includes(t))throw new De(t,`refs/heads/${t}`);if(!Kr(t,!0))throw new De(t,fr.default.clean(t))}var M=class t{static async updateRemoteRefs({fs:e,gitdir:r,remote:n,refs:i,symrefs:o,tags:a,refspecs:s=void 0,prune:d=!1,pruneTags:l=!1}){for(let g of i.values())if(!g.match(/[0-9a-f]{40}/))throw new Ht(g);let c=await ce.get({fs:e,gitdir:r});if(!s){if(s=await c.getall(`remote.${n}.fetch`),s.length===0)throw new Fn(n);s.unshift(`+HEAD:refs/remotes/${n}/HEAD`)}let u=Ws.from(s),f=new Map,h=u.translate([...i.keys()]),p=[];for(let[g,v]of u.translate([...o.keys()])){let E=u.translateOne(o.get(g));E&&(dr(E),p.push([v,`ref: ${E}`]))}let m=a?[...i.keys()].filter(g=>g.startsWith("refs/tags")&&!g.endsWith("^{}")):[];for(let[,g]of h)dr(g);for(let[g]of p)dr(g);if(m.forEach(dr),l){let g=await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"});await t.deleteRefs({fs:e,gitdir:r,refs:g.map(v=>`refs/tags/${v}`)})}for(let g of m)if(!await t.exists({fs:e,gitdir:r,ref:g})){let v=i.get(g);f.set(g,v)}for(let[g,v]of h){let E=i.get(g);f.set(v,E)}for(let[g,v]of p)f.set(g,v);let y=[];if(d){for(let g of u.localNamespaces()){let v=(await t.listRefs({fs:e,gitdir:r,filepath:g})).map(E=>`${g}/${E}`);for(let E of v)f.has(E)||y.push(E)}y.length>0&&await t.deleteRefs({fs:e,gitdir:r,refs:y})}for(let[g,v]of f)await we(g,async()=>e.write(B(r,g),`${v.trim()}
`,"utf8"));return{pruned:y}}static async writeRef({fs:e,gitdir:r,ref:n,value:i}){if(dr(n),!i.match(/[0-9a-f]{40}/))throw new Ht(i);await we(n,async()=>e.write(B(r,n),`${i.trim()}
`,"utf8"))}static async writeSymbolicRef({fs:e,gitdir:r,ref:n,value:i}){dr(n),await we(n,async()=>e.write(B(r,n),`ref: ${i.trim()}
`,"utf8"))}static async deleteRef({fs:e,gitdir:r,ref:n}){return t.deleteRefs({fs:e,gitdir:r,refs:[n]})}static async deleteRefs({fs:e,gitdir:r,refs:n}){n.forEach(dr),await Promise.all(n.map(s=>e.rm(B(r,s))));let i=await we("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"})),o=oo.from(i),a=o.refs.size;for(let s of n)o.refs.has(s)&&o.delete(s);o.refs.size<a&&(i=o.toString(),await we("packed-refs",async()=>e.write(`${r}/packed-refs`,i,{encoding:"utf8"})))}static async resolve({fs:e,gitdir:r,ref:n,depth:i=void 0,visited:o=new Set}){if(i!==void 0&&(i--,i===-1))return n;if(n.startsWith("ref: "))return n=n.slice(5),t.resolve({fs:e,gitdir:r,ref:n,depth:i,visited:o});if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let a=await t.packedRefs({fs:e,gitdir:r}),s=Bn(n).filter(d=>!Ks.includes(d));for(let d of s){let l=await we(d,async()=>await e.read(`${r}/${d}`,{encoding:"utf8"})||a.get(d));if(l){if(o.has(d))throw new G(`Circular reference detected while resolving ref "${d}"`);return o.add(d),t.resolve({fs:e,gitdir:r,ref:l.trim(),depth:i,visited:o})}}throw new Q(n)}static async isUnbornBranch({fs:e,gitdir:r,ref:n}){let i;try{i=await t.resolve({fs:e,gitdir:r,ref:"HEAD",depth:2})}catch{return!1}return i.startsWith("refs/heads/")?n==="HEAD"||Bn(n).includes(i):!1}static async exists({fs:e,gitdir:r,ref:n}){try{return await t.expand({fs:e,gitdir:r,ref:n}),!0}catch{return!1}}static async expand({fs:e,gitdir:r,ref:n}){if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let i=await t.packedRefs({fs:e,gitdir:r}),o=Bn(n).filter(a=>!Ks.includes(a));for(let a of o)if(await we(a,async()=>e.exists(`${r}/${a}`))||i.has(a))return a;throw new Q(n)}static async expandAgainstMap({ref:e,map:r}){let n=Bn(e);for(let i of n)if(await r.has(i))return i;throw new Q(e)}static resolveAgainstMap({ref:e,fullref:r=e,depth:n=void 0,map:i}){if(n!==void 0&&(n--,n===-1))return{fullref:r,oid:e};if(e.startsWith("ref: "))return e=e.slice(5),t.resolveAgainstMap({ref:e,fullref:r,depth:n,map:i});if(e.length===40&&/[0-9a-f]{40}/.test(e))return{fullref:r,oid:e};let o=Bn(e);for(let a of o){let s=i.get(a);if(s)return t.resolveAgainstMap({ref:s.trim(),fullref:a,depth:n,map:i})}throw new Q(e)}static async packedRefs({fs:e,gitdir:r}){let n=await we("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"}));return oo.from(n).refs}static async listRefs({fs:e,gitdir:r,filepath:n}){let i=t.packedRefs({fs:e,gitdir:r}),o=null;try{o=await e.readdirDeep(`${r}/${n}`),o=o.map(a=>a.replace(`${r}/${n}/`,""))}catch{o=[]}for(let a of(await i).keys())a.startsWith(n)&&(a=a.replace(n+"/",""),o.includes(a)||o.push(a));return o.sort(cx),o}static async listBranches({fs:e,gitdir:r,remote:n}){return n?t.listRefs({fs:e,gitdir:r,filepath:`refs/remotes/${n}`}):t.listRefs({fs:e,gitdir:r,filepath:"refs/heads"})}static async listTags({fs:e,gitdir:r}){return(await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"})).filter(i=>!i.endsWith("^{}"))}};function kx(t,e){return go(Ph(t),Ph(e))}function Ph(t){return t.mode==="040000"?t.path+"/":t.path}function cp(t){switch(t){case"040000":return"tree";case"100644":return"blob";case"100755":return"blob";case"120000":return"blob";case"160000":return"commit"}throw new G(`Unexpected GitTree entry mode: ${t}`)}function Sx(t){let e=[],r=0;for(;r<t.length;){let n=t.indexOf(32,r);if(n===-1)throw new G(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next space character.`);let i=t.indexOf(0,r);if(i===-1)throw new G(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next null character.`);let o=t.slice(r,n).toString("utf8");o==="40000"&&(o="040000");let a=cp(o),s=t.slice(n+1,i).toString("utf8"),d=s.replace(/[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/g,""),c=d.split(":")[0].toLowerCase().replace(/[. ]+$/,"");if(s.includes("\\")||s.includes("/")||d==="."||d===".."||c===".git"||/^\.?git~[1-9]$/.test(c))throw new hr(s);let u=t.slice(i+1,i+21).toString("hex");r=i+21,e.push({mode:o,path:s,oid:u,type:a})}return e}function Cx(t){if(typeof t=="number"&&(t=t.toString(8)),t.match(/^0?4.*/))return"040000";if(t.match(/^1006.*/))return"100644";if(t.match(/^1007.*/))return"100755";if(t.match(/^120.*/))return"120000";if(t.match(/^160.*/))return"160000";throw new G(`Could not understand file mode: ${t}`)}function Tx(t){return!t.oid&&t.sha&&(t.oid=t.sha),t.mode=Cx(t.mode),t.type||(t.type=cp(t.mode)),t}var Be=class t{constructor(e){if(Buffer.isBuffer(e))this._entries=Sx(e);else if(Array.isArray(e))this._entries=e.map(Tx);else throw new G("invalid type passed to GitTree constructor");this._entries.sort(ip)}static from(e){return new t(e)}render(){return this._entries.map(e=>`${e.mode} ${e.type} ${e.oid}    ${e.path}`).join(`
`)}toObject(){let e=[...this._entries];return e.sort(kx),Buffer.concat(e.map(r=>{let n=Buffer.from(r.mode.replace(/^0/,"")),i=Buffer.from(" "),o=Buffer.from(r.path,"utf8"),a=Buffer.from([0]),s=Buffer.from(r.oid,"hex");return Buffer.concat([n,i,o,a,s])}))}entries(){return this._entries}*[Symbol.iterator](){for(let e of this._entries)yield e}},Ut=class{static wrap({type:e,object:r}){let n=`${e} ${r.length}\0`,i=n.length,o=i+r.length,a=new Uint8Array(o);for(let s=0;s<i;s++)a[s]=n.charCodeAt(s);return a.set(r,i),a}static unwrap(e){let r=e.indexOf(32),n=e.indexOf(0),i=e.slice(0,r).toString("utf8"),o=e.slice(r+1,n).toString("utf8"),a=e.length-(n+1);if(parseInt(o)!==a)throw new G(`Length mismatch: expected ${o} bytes but got ${a} instead.`);return{type:i,object:Buffer.from(e.slice(n+1))}}};async function lp({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`,i=await t.read(`${e}/${n}`);return i?{object:i,format:"deflated",source:n}:null}function Ax(t,e){let r=new Xe(t),n=Nh(r);if(n!==e.byteLength)throw new G(`applyDelta expected source buffer to be ${n} bytes but the provided buffer was ${e.length} bytes`);let i=Nh(r),o,a=$h(r,e);if(a.byteLength===i)o=a;else{let s=[a],d=a.byteLength;for(;!r.eof();){let l=$h(r,e);s.push(l),d+=l.byteLength}if(i!==d)throw new G(`applyDelta expected target buffer to be ${i} bytes but the resulting buffer was ${d} bytes`);o=Buffer.concat(s,i)}return o}function Nh(t){let e=0,r=0,n=null;do n=t.readUInt8(),e|=(n&127)<<r,r+=7;while(n&128);return e}function Fh(t,e,r){let n=0,i=0;for(;r--;)e&1&&(n|=t.readUInt8()<<i),e>>=1,i+=8;return n}function $h(t,e){let r=t.readUInt8(),n=128,i=15,o=112;if(r&n){let a=Fh(t,r&i,4),s=Fh(t,(r&o)>>4,3);return s===0&&(s=65536),e.slice(a,a+s)}else return t.slice(r)}function Ix(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function dp(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:Ix(t)}var so=class{constructor(e){if(typeof Buffer>"u")throw new Error("Missing Buffer dependency");this.stream=dp(e),this.buffer=null,this.cursor=0,this.undoCursor=0,this.started=!1,this._ended=!1,this._discardedBytes=0}eof(){return this._ended&&this.cursor===this.buffer.length}tell(){return this._discardedBytes+this.cursor}async byte(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(1),this.buffer[this.undoCursor]}async chunk(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(this.buffer.length),this.buffer.slice(this.undoCursor,this.cursor)}async read(e){if(!this.eof())return this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e),this.buffer.slice(this.undoCursor,this.cursor)}async skip(e){this.eof()||(this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e))}async undo(){this.cursor=this.undoCursor}async _next(){this.started=!0;let{done:e,value:r}=await this.stream.next();return e&&(this._ended=!0,!r)?Buffer.alloc(0):(r&&(r=Buffer.from(r)),r)}_trim(){this.buffer=this.buffer.slice(this.undoCursor),this.cursor-=this.undoCursor,this._discardedBytes+=this.undoCursor,this.undoCursor=0}_moveCursor(e){this.undoCursor=this.cursor,this.cursor+=e,this.cursor>this.buffer.length&&(this.cursor=this.buffer.length)}async _accumulate(e){if(this._ended)return;let r=[this.buffer];for(;this.cursor+e>Rx(r);){let n=await this._next();if(this._ended)break;r.push(n)}this.buffer=Buffer.concat(r)}async _loadnext(){this._discardedBytes+=this.buffer.length,this.undoCursor=0,this.cursor=0,this.buffer=await this._next()}async _init(){this.buffer=await this._next()}};function Rx(t){return t.reduce((e,r)=>e+r.length,0)}async function Ox(t,e){let r=new so(t),n=await r.read(4);if(n=n.toString("utf8"),n!=="PACK")throw new G(`Invalid PACK header '${n}'`);let i=await r.read(4);if(i=i.readUInt32BE(0),i!==2)throw new G(`Invalid packfile version: ${i}`);let o=await r.read(4);if(o=o.readUInt32BE(0),!(o<1))for(;!r.eof()&&o--;){let a=r.tell(),{type:s,length:d,ofs:l,reference:c}=await Bx(r),u=new mo.default.Inflate;for(;!u.result;){let f=await r.chunk();if(!f)break;if(u.push(f,!1),u.err)throw new G(`Pako error: ${u.msg}`);if(u.result){if(u.result.length!==d)throw new G("Inflated object size is different from that stated in packfile.");await r.undo(),await r.read(f.length-u.strm.avail_in);let h=r.tell();await e({data:u.result,type:s,num:o,offset:a,end:h,reference:c,ofs:l})}}}}async function Bx(t){let e=await t.byte(),r=e>>4&7,n=e&15;if(e&128){let a=4;do e=await t.byte(),n|=(e&127)<<a,a+=7;while(e&128)}let i,o;if(r===6){let a=0;i=0;let s=[];do e=await t.byte(),i|=(e&127)<<a,a+=7,s.push(e);while(e&128);o=Buffer.from(s)}return r===7&&(o=await t.read(20)),{type:r,length:n,ofs:i,reference:o}}var Ms=!1;async function up(t){return Ms===null&&(Ms=Nx()),Ms?Px(t):mo.default.inflate(t)}async function Px(t){let e=new DecompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function Nx(){try{if(new DecompressionStream("deflate"))return!0}catch{}return!1}function Fx(t){let e=[],r=0,n=0;do{r=t.readUInt8();let i=r&127;e.push(i),n=r&128}while(n);return e.reduce((i,o)=>i+1<<7|o,-1)}function $x(t,e){let r=e,n=4,i=null;do i=t.readUInt8(),r|=(i&127)<<n,n+=7;while(i&128);return r}var $n=class t{constructor(e){Object.assign(this,e),this.offsetCache={}}static async fromIdx({idx:e,getExternalRefDelta:r}){let n=new Xe(e);if(n.slice(4).toString("hex")!=="ff744f63")return;let o=n.readUInt32BE();if(o!==2)throw new G(`Unable to read version ${o} packfile IDX. (Only version 2 supported)`);if(e.byteLength>2048*1024*1024)throw new G("To keep implementation simple, I haven't implemented the layer 5 feature needed to support packfiles > 2GB in size.");n.seek(n.tell()+1020);let a=n.readUInt32BE(),s=[];for(let c=0;c<a;c++){let u=n.slice(20).toString("hex");s[c]=u}n.seek(n.tell()+4*a);let d=new Map;for(let c=0;c<a;c++)d.set(s[c],n.readUInt32BE());let l=n.slice(20).toString("hex");return new t({hashes:s,crcs:{},offsets:d,packfileSha:l,getExternalRefDelta:r})}static async fromPack({pack:e,getExternalRefDelta:r,onProgress:n}){let i={1:"commit",2:"tree",3:"blob",4:"tag",6:"ofs-delta",7:"ref-delta"},o={},a=e.slice(-20).toString("hex"),s=[],d={},l=new Map,c=null,u=null;await Ox([e],async({data:y,type:g,reference:v,offset:E,num:C})=>{c===null&&(c=C);let S=Math.floor((c-C)*100/c);S!==u&&n&&await n({phase:"Receiving objects",loaded:c-C,total:c}),u=S,g=i[g],["commit","tree","blob","tag"].includes(g)?o[E]={type:g,offset:E}:g==="ofs-delta"?o[E]={type:g,offset:E}:g==="ref-delta"&&(o[E]={type:g,offset:E})});let f=Object.keys(o).map(Number);for(let[y,g]of f.entries()){let v=y+1===f.length?e.byteLength-20:f[y+1],E=o[g],C=tp.default.buf(e.slice(g,v))>>>0;E.end=v,E.crc=C}let h=new t({pack:Promise.resolve(e),packfileSha:a,crcs:d,hashes:s,offsets:l,getExternalRefDelta:r});u=null;let p=0,m=[0,0,0,0,0,0,0,0,0,0,0,0];for(let y in o){y=Number(y);let g=Math.floor(p*100/c);g!==u&&n&&await n({phase:"Resolving deltas",loaded:p,total:c}),p++,u=g;let v=o[y];if(!v.oid)try{h.readDepth=0,h.externalReadDepth=0;let{type:E,object:C}=await h.readSlice({start:y});m[h.readDepth]+=1;let S=await gt(Ut.wrap({type:E,object:C}));v.oid=S,s.push(S),l.set(S,y),d[S]=v.crc}catch{continue}}return s.sort(),h}async toBuffer(){let e=[],r=(l,c)=>{e.push(Buffer.from(l,c))};r("ff744f63","hex"),r("00000002","hex");let n=new Xe(Buffer.alloc(256*4));for(let l=0;l<256;l++){let c=0;for(let u of this.hashes)parseInt(u.slice(0,2),16)<=l&&c++;n.writeUInt32BE(c)}e.push(n.buffer);for(let l of this.hashes)r(l,"hex");let i=new Xe(Buffer.alloc(this.hashes.length*4));for(let l of this.hashes)i.writeUInt32BE(this.crcs[l]);e.push(i.buffer);let o=new Xe(Buffer.alloc(this.hashes.length*4));for(let l of this.hashes)o.writeUInt32BE(this.offsets.get(l));e.push(o.buffer),r(this.packfileSha,"hex");let a=Buffer.concat(e),s=await gt(a),d=Buffer.alloc(20);return d.write(s,"hex"),Buffer.concat([a,d])}async load({pack:e}){this.pack=e}async unload(){this.pack=null}async read({oid:e}){if(!this.offsets.get(e)){if(this.getExternalRefDelta)return this.externalReadDepth++,this.getExternalRefDelta(e);throw new G(`Could not read object ${e} from packfile`)}let r=this.offsets.get(e);return this.readSlice({start:r})}async readSlice({start:e}){if(this.offsetCache[e])return Object.assign({},this.offsetCache[e]);this.readDepth++;let r={16:"commit",32:"tree",48:"blob",64:"tag",96:"ofs_delta",112:"ref_delta"},n=await this.pack;if(!n)throw new G("Could not read packfile data. The packfile may be missing, corrupted, or too large to read into memory.");let i=n.slice(e),o=new Xe(i),a=o.readUInt8(),s=a&112,d=r[s];if(d===void 0)throw new G("Unrecognized type: 0b"+s.toString(2));let l=a&15,c=l;a&128&&(c=$x(o,l));let f=null,h=null;if(d==="ofs_delta"){let m=Fx(o),y=e-m;({object:f,type:d}=await this.readSlice({start:y}))}if(d==="ref_delta"){let m=o.slice(20).toString("hex");({object:f,type:d}=await this.read({oid:m}))}let p=i.slice(o.tell());if(h=Buffer.from(await up(p)),h.byteLength!==c)throw new G(`Packfile told us object would have length ${c} but it had length ${h.byteLength}`);return f&&(h=Buffer.from(Ax(h,f))),this.readDepth>3&&(this.offsetCache[e]={type:d,object:h}),{type:d,format:"content",object:h}}},ro=Symbol("PackfileCache");async function Mx({fs:t,filename:e,getExternalRefDelta:r,emitter:n,emitterPrefix:i}){let o=await t.read(e);return $n.fromIdx({idx:o,getExternalRefDelta:r})}function ic({fs:t,cache:e,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:o}){e[ro]||(e[ro]=new Map);let a=e[ro].get(r);return a||(a=Mx({fs:t,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:o}),e[ro].set(r,a)),a}async function Lx(t,{start:e=0,end:r=t.length}={}){return gt(t.subarray(e,r))}async function Dx({fs:t,cache:e,gitdir:r,oid:n,format:i="content",getExternalRefDelta:o}){let a=await t.readdir(B(r,"objects/pack"));a=a.filter(s=>s.endsWith(".idx"));for(let s of a){let d=`${r}/objects/pack/${s}`,l=await ic({fs:t,cache:e,filename:d,getExternalRefDelta:o});if(l.error)throw new G(l.error);if(l.offsets.has(n)){let c=d.replace(/idx$/,"pack");l.pack||(l.pack=t.read(c));let u=await l.pack;if(!u)throw l.pack=null,new G(`Could not read packfile at ${c}. The file may be missing, corrupted, or too large to read into memory.`);if(!l._checksumVerified){let h=l.packfileSha,p=u.subarray(-20),m=Array.from(p).map(g=>g.toString(16).padStart(2,"0")).join("");if(m!==h)throw new G(`Packfile trailer mismatch: expected ${h}, got ${m}. The packfile may be corrupted.`);let y=await Lx(u,{start:0,end:u.length-20});if(y!==h)throw new G(`Packfile payload corrupted: calculated ${y} but expected ${h}. The packfile may have been tampered with.`);l._checksumVerified=!0}let f=await l.read({oid:n,getExternalRefDelta:o});return f.format="content",f.source=`objects/pack/${s.replace(/idx$/,"pack")}`,f}}return null}async function ie({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){if(!["deflated","wrapped","content"].includes(i))throw new G(`invalid requested format "${i}"`);let o=c=>ie({fs:t,cache:e,gitdir:r,oid:c}),a;if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904"&&(a={format:"wrapped",object:Buffer.from("tree 0\0")}),a||(a=await lp({fs:t,gitdir:r,oid:n})),!a){if(a=await Dx({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:o}),!a)throw new Q(n);return a}if(i==="deflated"||(a.format==="deflated"&&(a.object=Buffer.from(await up(a.object)),a.format="wrapped"),i==="wrapped"))return a;let s=await gt(a.object);if(s!==n)throw new G(`SHA check failed! Expected ${n}, computed ${s}`);let{object:d,type:l}=Ut.unwrap(a.object);return a.type=l,a.object=d,a.format="content",a}var Je=class t extends q{constructor(e,r,n=!0){super(`Failed to create ${e} at ${r} because it already exists.${n?` (Hint: use 'force: true' parameter to overwrite existing ${e}.)`:""}`),this.code=this.name=t.code,this.data={noun:e,where:r,canForce:n}}};Je.code="AlreadyExistsError";var Mn=class t extends q{constructor(e,r,n){super(`Found multiple ${e} matching "${r}" (${n.join(", ")}). Use a longer abbreviation length to disambiguate them.`),this.code=this.name=t.code,this.data={nouns:e,short:r,matches:n}}};Mn.code="AmbiguousError";var Ln=class t extends q{constructor(e){super(`Your local changes to the following files would be overwritten by checkout: ${e.join(", ")}`),this.code=this.name=t.code,this.data={filepaths:e}}};Ln.code="CheckoutConflictError";var Dn=class t extends q{constructor(e,r){super(`Cannot cherry-pick merge commit ${e}. Merge commits have ${r} parents and require specifying which parent to use as the base.`),this.code=this.name=t.code,this.data={oid:e,parentCount:r}}};Dn.code="CherryPickMergeCommitError";var Hn=class t extends q{constructor(e){super(`Cannot cherry-pick root commit ${e}. Root commits have no parents.`),this.code=this.name=t.code,this.data={oid:e}}};Hn.code="CherryPickRootCommitError";var Un=class t extends q{constructor(e,r){super(`Failed to checkout "${e}" because commit ${r} is not available locally. Do a git fetch to make the branch available locally.`),this.code=this.name=t.code,this.data={ref:e,oid:r}}};Un.code="CommitNotFetchedError";var Gn=class t extends q{constructor(){super("Cannot create an empty commit when disallowEmpty is true."),this.code=this.name=t.code,this.data={}}};Gn.code="EmptyCommitError";var zn=class t extends q{constructor(){super("Empty response from git server."),this.code=this.name=t.code,this.data={}}};zn.code="EmptyServerResponseError";var jn=class t extends q{constructor(){super("A simple fast-forward merge was not possible."),this.code=this.name=t.code,this.data={}}};jn.code="FastForwardError";var qn=class t extends q{constructor(e,r){super(`One or more branches were not updated: ${e}`),this.code=this.name=t.code,this.data={prettyDetails:e,result:r}}};qn.code="GitPushError";var Yr=class t extends q{constructor(e,r,n){super(`HTTP Error: ${e} ${r}`),this.code=this.name=t.code,this.data={statusCode:e,statusMessage:r,response:n}}};Yr.code="HttpError";var Gt=class t extends q{constructor(e){let r="invalid filepath";e==="leading-slash"||e==="trailing-slash"?r='"filepath" parameter should not include leading or trailing directory separators because these can cause problems on some platforms.':e==="directory"&&(r='"filepath" should not be a directory.'),super(r),this.code=this.name=t.code,this.data={reason:e}}};Gt.code="InvalidFilepathError";var Wn=class t extends q{constructor(e){super(`Maximum search depth of ${e} exceeded.`),this.code=this.name=t.code,this.data={depth:e}}};Wn.code="MaxDepthError";var Xr=class t extends q{constructor(){super("Merges with conflicts are not supported yet."),this.code=this.name=t.code,this.data={}}};Xr.code="MergeNotSupportedError";var mr=class t extends q{constructor(e,r,n,i){super(`Automatic merge failed with one or more merge conflicts in the following files: ${e.toString()}. Fix conflicts then commit the result.`),this.code=this.name=t.code,this.data={filepaths:e,bothModified:r,deleteByUs:n,deleteByTheirs:i}}};mr.code="MergeConflictError";var _e=class t extends q{constructor(e){super(`No name was provided for ${e} in the argument or in the .git/config file.`),this.code=this.name=t.code,this.data={role:e}}};_e.code="MissingNameError";var Oe=class t extends q{constructor(e){super(`The function requires a "${e}" parameter but none was provided.`),this.code=this.name=t.code,this.data={parameter:e}}};Oe.code="MissingParameterError";var gr=class t extends q{constructor(e){super('There are multiple errors that were thrown by the method. Please refer to the "errors" property to see more'),this.code=this.name=t.code,this.data={errors:e},this.errors=e}};gr.code="MultipleGitError";var wr=class t extends q{constructor(e,r){super(`Expected "${e}" but received "${r}".`),this.code=this.name=t.code,this.data={expected:e,actual:r}}};wr.code="ParseError";var Jr=class t extends q{constructor(e){let r="";e==="not-fast-forward"?r=" because it was not a simple fast-forward":e==="tag-exists"&&(r=" because tag already exists"),super(`Push rejected${r}. Use "force: true" to override.`),this.code=this.name=t.code,this.data={reason:e}}};Jr.code="PushRejectedError";var Lt=class t extends q{constructor(e,r){super(`Remote does not support the "${e}" so the "${r}" parameter cannot be used.`),this.code=this.name=t.code,this.data={capability:e,parameter:r}}};Lt.code="RemoteCapabilityError";var Zn=class t extends q{constructor(e,r){super(`Remote did not reply using the "smart" HTTP protocol. Expected "001e# service=git-upload-pack" but received: ${e}`),this.code=this.name=t.code,this.data={preview:e,response:r}}};Zn.code="SmartHttpError";var Vn=class t extends q{constructor(e,r,n){super(`Git remote "${e}" uses an unrecognized transport protocol: "${r}"`),this.code=this.name=t.code,this.data={url:e,transport:r,suggestion:n}}};Vn.code="UnknownTransportError";var Kn=class t extends q{constructor(e){super(`Cannot parse remote URL: "${e}"`),this.code=this.name=t.code,this.data={url:e}}};Kn.code="UrlParseError";var Qr=class t extends q{constructor(){super("The operation was canceled."),this.code=this.name=t.code,this.data={}}};Qr.code="UserCanceledError";var Yn=class t extends q{constructor(e){super(`Could not merge index: Entry for '${e}' is not up to date. Either reset the index entry to HEAD, or stage your unstaged changes.`),this.code=this.name=t.code,this.data={filepath:e}}};Yn.code="IndexResetError";var Xn=class t extends q{constructor(e){super(`"${e}" does not point to any commit. You're maybe working on a repository with no commits yet. `),this.code=this.name=t.code,this.data={ref:e}}};Xn.code="NoCommitError";var fp=Object.freeze({__proto__:null,AlreadyExistsError:Je,AmbiguousError:Mn,CheckoutConflictError:Ln,CherryPickMergeCommitError:Dn,CherryPickRootCommitError:Hn,CommitNotFetchedError:Un,EmptyCommitError:Gn,EmptyServerResponseError:zn,FastForwardError:jn,GitPushError:qn,HttpError:Yr,InternalError:G,InvalidFilepathError:Gt,InvalidOidError:Ht,InvalidRefNameError:De,MaxDepthError:Wn,MergeNotSupportedError:Xr,MergeConflictError:mr,MissingNameError:_e,MissingParameterError:Oe,MultipleGitError:gr,NoRefspecError:Fn,NotFoundError:Q,ObjectTypeError:Ee,ParseError:wr,PushRejectedError:Jr,RemoteCapabilityError:Lt,SmartHttpError:Zn,UnknownTransportError:Vn,UnsafeFilepathError:hr,UrlParseError:Kn,UserCanceledError:Qr,UnmergedPathsError:Nn,IndexResetError:Yn,NoCommitError:Xn});function Ys({name:t,email:e,timestamp:r,timezoneOffset:n}){return n=Hx(n),`${t} <${e}> ${r} ${n}`}function Hx(t){let e=Ux(Gx(t));t=Math.abs(t);let r=Math.floor(t/60);t-=r*60;let n=String(r),i=String(t);return n.length<2&&(n="0"+n),i.length<2&&(i="0"+i),(e===-1?"-":"+")+n+i}function Ux(t){return Math.sign(t)||(Object.is(t,-0)?-1:1)}function Gx(t){return t===0?t:-t}function St(t){return t=t.replace(/\r/g,""),t=t.replace(/^\n+/,""),t=t.replace(/\n+$/,"")+`
`,t}function co(t){let[,e,r,n,i]=t.match(/^(.*) <(.*)> (.*) (.*)$/);return{name:e,email:r,timestamp:Number(n),timezoneOffset:zx(i)}}function zx(t){let[,e,r,n]=t.match(/(\+|-)(\d\d)(\d\d)/);return n=(e==="+"?1:-1)*(Number(r)*60+Number(n)),jx(n)}function jx(t){return t===0?t:-t}var He=class t{constructor(e){if(typeof e=="string")this._tag=e;else if(Buffer.isBuffer(e))this._tag=e.toString("utf8");else if(typeof e=="object")this._tag=t.render(e);else throw new G("invalid type passed to GitAnnotatedTag constructor")}static from(e){return new t(e)}static render(e){return`object ${e.object}
type ${e.type}
tag ${e.tag}
tagger ${Ys(e.tagger)}

${e.message}
${e.gpgsig?e.gpgsig:""}`}justHeaders(){return this._tag.slice(0,this._tag.indexOf(`

`))}message(){let e=this.withoutSignature();return e.slice(e.indexOf(`

`)+2)}parse(){return Object.assign(this.headers(),{message:this.message(),gpgsig:this.gpgsig()})}render(){return this._tag}headers(){let e=this.justHeaders().split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={};for(let i of r){let o=i.slice(0,i.indexOf(" ")),a=i.slice(i.indexOf(" ")+1);Array.isArray(n[o])?n[o].push(a):n[o]=a}return n.tagger&&(n.tagger=co(n.tagger)),n.committer&&(n.committer=co(n.committer)),n}withoutSignature(){let e=St(this._tag);return e.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1?e:e.slice(0,e.lastIndexOf(`
-----BEGIN PGP SIGNATURE-----`))}gpgsig(){if(this._tag.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1)return;let e=this._tag.slice(this._tag.indexOf("-----BEGIN PGP SIGNATURE-----"),this._tag.indexOf("-----END PGP SIGNATURE-----")+27);return St(e)}payload(){return this.withoutSignature()+`
`}toObject(){return Buffer.from(this._tag,"utf8")}static async sign(e,r,n){let i=e.payload(),{signature:o}=await r({payload:i,secretKey:n});o=St(o);let a=i+o;return t.from(a)}};function Ls(t){return t.trim().split(`
`).map(e=>" "+e).join(`
`)+`
`}function qx(t){return t.split(`
`).map(e=>e.replace(/^ /,"")).join(`
`)}var Pe=class t{constructor(e){if(typeof e=="string")this._commit=e;else if(Buffer.isBuffer(e))this._commit=e.toString("utf8");else if(typeof e=="object")this._commit=t.render(e);else throw new G("invalid type passed to GitCommit constructor")}static fromPayloadSignature({payload:e,signature:r}){let n=t.justHeaders(e),i=t.justMessage(e),o=St(n+`
gpgsig`+Ls(r)+`
`+i);return new t(o)}static from(e){return new t(e)}toObject(){return Buffer.from(this._commit,"utf8")}headers(){return this.parseHeaders()}message(){return t.justMessage(this._commit)}parse(){return Object.assign({message:this.message()},this.headers())}static justMessage(e){return St(e.slice(e.indexOf(`

`)+2))}static justHeaders(e){return e.slice(0,e.indexOf(`

`))}parseHeaders(){let e=t.justHeaders(this._commit).split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={parent:[]};for(let i of r){let o=i.slice(0,i.indexOf(" ")),a=i.slice(i.indexOf(" ")+1);Array.isArray(n[o])?n[o].push(a):n[o]=a}return n.author&&(n.author=co(n.author)),n.committer&&(n.committer=co(n.committer)),n}static renderHeaders(e){let r="";if(e.tree?r+=`tree ${e.tree}
`:r+=`tree 4b825dc642cb6eb9a060e54bf8d69288fbee4904
`,e.parent){if(e.parent.length===void 0)throw new G("commit 'parent' property should be an array");for(let o of e.parent)r+=`parent ${o}
`}let n=e.author;r+=`author ${Ys(n)}
`;let i=e.committer||e.author;return r+=`committer ${Ys(i)}
`,e.gpgsig&&(r+="gpgsig"+Ls(e.gpgsig)),r}static render(e){return t.renderHeaders(e)+`
`+St(e.message)}render(){return this._commit}withoutSignature(){let e=St(this._commit);if(e.indexOf(`
gpgsig`)===-1)return e;let r=e.slice(0,e.indexOf(`
gpgsig`)),n=e.slice(e.indexOf(`-----END PGP SIGNATURE-----
`)+28);return St(r+`
`+n)}isolateSignature(){let e=this._commit.slice(this._commit.indexOf("-----BEGIN PGP SIGNATURE-----"),this._commit.indexOf("-----END PGP SIGNATURE-----")+27);return qx(e)}static async sign(e,r,n){let i=e.withoutSignature(),o=t.justMessage(e._commit),{signature:a}=await r({payload:i,secretKey:n});a=St(a);let d=t.justHeaders(e._commit)+`
gpgsig`+Ls(a)+`
`+o;return t.from(d)}};async function en({fs:t,cache:e,gitdir:r,oid:n}){if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904")return{tree:Be.from([]),oid:n};let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=He.from(o).parse().object,en({fs:t,cache:e,gitdir:r,oid:n});if(i==="commit")return n=Pe.from(o).parse().tree,en({fs:t,cache:e,gitdir:r,oid:n});if(i!=="tree")throw new Ee(n,i,"tree");return{tree:Be.from(o),oid:n}}var Xs=class{constructor({fs:e,gitdir:r,ref:n,cache:i}){this.fs=e,this.cache=i,this.gitdir=r,this.mapPromise=(async()=>{let a=new Map,s;try{s=await M.resolve({fs:e,gitdir:r,ref:n})}catch(l){if(l instanceof Q&&await M.isUnbornBranch({fs:e,gitdir:r,ref:n}))s="4b825dc642cb6eb9a060e54bf8d69288fbee4904";else throw l}let d=await en({fs:e,cache:this.cache,gitdir:r,oid:s});return d.type="tree",d.mode="40000",a.set(".",d),a})();let o=this;this.ConstructEntry=class{constructor(s){this._fullpath=s,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return o.type(this)}async mode(){return o.mode(this)}async stat(){return o.stat(this)}async content(){return o.content(this)}async oid(){return o.oid(this)}}}async readdir(e){let r=e._fullpath,{fs:n,cache:i,gitdir:o}=this,a=await this.mapPromise,s=a.get(r);if(!s)throw new Error(`No obj for ${r}`);let d=s.oid;if(!d)throw new Error(`No oid for obj ${JSON.stringify(s)}`);if(s.type!=="tree")return null;let{type:l,object:c}=await ie({fs:n,cache:i,gitdir:o,oid:d});if(l!==s.type)throw new Ee(d,l,s.type);let u=Be.from(c);for(let f of u)a.set(B(r,f.path),f);return u.entries().map(f=>B(r,f.path))}async type(e){if(e._type===!1){let r=await this.mapPromise,{type:n}=r.get(e._fullpath);e._type=n}return e._type}async mode(e){if(e._mode===!1){let r=await this.mapPromise,{mode:n}=r.get(e._fullpath);e._mode=op(parseInt(n,8))}return e._mode}async stat(e){}async content(e){if(e._content===!1){let r=await this.mapPromise,{fs:n,cache:i,gitdir:o}=this,s=r.get(e._fullpath).oid,{type:d,object:l}=await ie({fs:n,cache:i,gitdir:o,oid:s});d!=="blob"?e._content=void 0:e._content=new Uint8Array(l)}return e._content}async oid(e){if(e._oid===!1){let n=(await this.mapPromise).get(e._fullpath);e._oid=n.oid}return e._oid}};function ye({ref:t="HEAD"}={}){let e=Object.create(null);return Object.defineProperty(e,wo,{value:function({fs:r,gitdir:n,cache:i}){return new Xs({fs:r,gitdir:n,ref:t,cache:i})}}),Object.freeze(e),e}var Js=class{constructor({fs:e,dir:r,gitdir:n,cache:i,refresh:o=!0}){this.fs=e,this.cache=i,this.dir=r,this.gitdir=n,this.refresh=o,this.config=null;let a=this;this.ConstructEntry=class{constructor(d){this._fullpath=d,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return a.type(this)}async mode(){return a.mode(this)}async stat(){return a.stat(this)}async content(){return a.content(this)}async oid(){return a.oid(this)}}}async readdir(e){if(await e.type()!=="tree")return null;let r=e._fullpath,{fs:n,dir:i}=this,o=await n.readdir(B(i,r));return o===null?null:o.map(a=>B(r,a))}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let{fs:r,dir:n}=this,i=await r.lstat(`${n}/${e._fullpath}`);if(!i)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let o=i.isDirectory()?"tree":"blob";o==="blob"&&!i.isFile()&&!i.isSymbolicLink()&&(o="special"),e._type=o,i=Vr(i),e._mode=i.mode,i.size===-1&&e._actualSize&&(i.size=e._actualSize),e._stat=i}return e._stat}async content(e){if(e._content===!1){let{fs:r,dir:n,gitdir:i}=this;if(await e.type()==="tree")e._content=void 0;else{let o;if(await e.mode()>>12===10)o=await r.readlink(`${n}/${e._fullpath}`);else{let s=await(await this._getGitConfig(r,i)).get("core.autocrlf");o=await r.read(`${n}/${e._fullpath}`,{autocrlf:s})}e._actualSize=o.length,e._stat&&e._stat.size===-1&&(e._stat.size=e._actualSize),e._content=new Uint8Array(o)}}return e._content}async oid(e){if(e._oid===!1){let r=this,{fs:n,gitdir:i,cache:o}=this,a;await ue.acquire({fs:n,gitdir:i,cache:o},async function(s){let d=s.entriesMap.get(e._fullpath),l=await e.stat(),u=await(await r._getGitConfig(n,i)).get("core.filemode"),f=typeof process<"u"?process.platform!=="win32":!0;if(!d||no(l,d,u,f)){let h=await e.content();h===void 0?a=void 0:(a=await gt(Ut.wrap({type:"blob",object:h})),r.refresh&&d&&a===d.oid&&(!u||l.mode===d.mode)&&no(l,d,u,f)&&s.insert({filepath:e._fullpath,stats:l,oid:a}))}else a=d.oid}),e._oid=a}return e._oid}async _getGitConfig(e,r){return this.config?this.config:(this.config=await ce.get({fs:e,gitdir:r}),this.config)}};function nn({refresh:t=!0}={}){let e=Object.create(null);return Object.defineProperty(e,wo,{value:function({fs:r,dir:n,gitdir:i,cache:o}){return new Js({fs:r,dir:n,gitdir:i,cache:o,refresh:t})}}),Object.freeze(e),e}function Wx(t,e){let r=e-t;return Array.from({length:r},(n,i)=>t+i)}var hp=typeof Array.prototype.flat>"u"?t=>t.reduce((e,r)=>e.concat(r),[]):t=>t.flat(),Qs=class{constructor(){this.value=null}consider(e){e!=null&&(this.value===null?this.value=e:e<this.value&&(this.value=e))}reset(){this.value=null}};function*Zx(t){let e=new Qs,r,n=[],i=t.length;for(let o=0;o<i;o++)n[o]=t[o].next().value,n[o]!==void 0&&e.consider(n[o]);if(e.value!==null)for(;;){let o=[];r=e.value,e.reset();for(let a=0;a<i;a++)n[a]!==void 0&&n[a]===r?(o[a]=n[a],n[a]=t[a].next().value):o[a]=null,n[a]!==void 0&&e.consider(n[a]);if(yield o,e.value===null)return}}async function Ct({fs:t,cache:e,dir:r,gitdir:n,trees:i,map:o=async(d,l)=>l,reduce:a=async(d,l)=>{let c=hp(l);return d!==void 0&&c.unshift(d),c},iterate:s=(d,l)=>Promise.all([...l].map(d))}){let d=i.map(h=>h[wo]({fs:t,dir:r,gitdir:n,cache:e})),l=new Array(d.length).fill("."),c=Wx(0,d.length),u=async h=>{c.forEach(y=>{let g=h[y];h[y]=g&&new d[y].ConstructEntry(g)});let m=(await Promise.all(c.map(y=>{let g=h[y];return g?d[y].readdir(g):[]}))).map(y=>(y===null?[]:y)[Symbol.iterator]());return{entries:h,children:Zx(m)}},f=async h=>{let{entries:p,children:m}=await u(h),y=p.find(v=>v&&v._fullpath)._fullpath,g=await o(y,p);if(g!==null){let v=await s(f,m);return v=v.filter(E=>E!==void 0),a(g,v)}};return f(l)}async function pp(t,e,r=10){try{await t(e)}catch(n){if(n===null||n.code==="EEXIST")return;if(n.code!=="ENOENT")throw n;let i=pr(e);if(i==="."||i==="/"||i===e)throw n;await pp(t,i,r);for(let o=0;;o++)try{await t(e);return}catch(a){if(a===null||a.code==="EEXIST")return;if(a.code==="ENOENT"&&o<r){await new Promise(s=>setTimeout(s,0));continue}throw a}}}async function ec(t,e){let r=await t.readdir(e);r==null?await t.rm(e):r.length?await Promise.all(r.map(n=>{let i=B(e,n);return t.lstat(i).then(o=>{if(o)return o.isDirectory()?ec(t,i):t.rm(i)})})).then(()=>t.rmdir(e)):await t.rmdir(e)}function Vx(t){return Kx(t)&&Mh(t.then)&&Mh(t.catch)}function Kx(t){return t&&typeof t=="object"}function Mh(t){return typeof t=="function"}function Lh(t){return Vx((r=>{try{return r.readFile().catch(n=>n)}catch(n){return n}})(t))}var Dh=["readFile","writeFile","mkdir","rmdir","unlink","stat","lstat","readdir","readlink","symlink"];function Hh(t,e){if(Lh(e))for(let r of Dh)t[`_${r}`]=e[r].bind(e);else for(let r of Dh)t[`_${r}`]=(0,Pn.default)(e[r].bind(e));Lh(e)?(e.cp&&(t._cp=e.cp.bind(e)),e.rm?t._rm=e.rm.bind(e):e.rmdir.length>1?t._rm=e.rmdir.bind(e):t._rm=ec.bind(null,t)):(e.cp&&(t._cp=(0,Pn.default)(e.cp.bind(e))),e.rm?t._rm=(0,Pn.default)(e.rm.bind(e)):e.rmdir.length>2?t._rm=(0,Pn.default)(e.rmdir.bind(e)):t._rm=ec.bind(null,t))}var D=class{constructor(e){if(typeof e._original_unwrapped_fs<"u")return e;let r=Object.getOwnPropertyDescriptor(e,"promises");r&&r.enumerable?Hh(this,e.promises):Hh(this,e),this._original_unwrapped_fs=e}async exists(e,r={}){try{return await this._stat(e),!0}catch(n){if(n.code==="ENOENT"||n.code==="ENOTDIR"||(n.code||"").includes("ENS"))return!1;throw console.log('Unhandled error in "FileSystem.exists()" function',n),n}}async read(e,r={}){try{let n=await this._readFile(e,r);if(r.autocrlf==="true")try{n=new TextDecoder("utf8",{fatal:!0}).decode(n),n=n.replace(/\r\n/g,`
`),n=new TextEncoder().encode(n)}catch{}return typeof n!="string"&&(n=Buffer.from(n)),n}catch{return null}}async write(e,r,n={}){try{await this._writeFile(e,r,n)}catch{await this.mkdir(pr(e)),await this._writeFile(e,r,n)}}async mkdir(e){await pp(this._mkdir,e)}async rm(e){try{await this._unlink(e)}catch(r){if(r.code!=="ENOENT")throw r}}async rmdir(e,r){try{r&&r.recursive?await this._rm(e,r):await this._rmdir(e)}catch(n){if(n.code!=="ENOENT")throw n}}async readdir(e){try{let r=await this._readdir(e);return r.sort(go),r}catch(r){return r.code==="ENOTDIR"?null:[]}}async readdirDeep(e){let r=await this._readdir(e);return(await Promise.all(r.map(async i=>{let o=e+"/"+i;return(await this._stat(o)).isDirectory()?this.readdirDeep(o):o}))).reduce((i,o)=>i.concat(o),[])}async lstat(e){try{return await this._lstat(e)}catch(r){if(r.code==="ENOENT"||(r.code||"").includes("ENS"))return null;throw r}}async readlink(e,r={encoding:"buffer"}){try{let n=await this._readlink(e,r);return Buffer.isBuffer(n)?n:Buffer.from(n)}catch(n){if(n.code==="ENOENT"||(n.code||"").includes("ENS"))return null;throw n}}async writelink(e,r){return this._symlink(r.toString("utf8"),e)}};function k(t,e){if(e===void 0)throw new Oe(t)}function Yx(t){return t.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(t)}async function U({fsp:t,dotgit:e}){k("fsp",t),k("dotgit",e);let r=await t._stat(e).catch(()=>({isFile:()=>!1,isDirectory:()=>!1}));return r.isDirectory()?e:r.isFile()?t._readFile(e,"utf8").then(n=>n.trimRight().substr(8)).then(n=>Yx(n)?n:B(pr(e),n)):e}async function lo(t,e){return!t&&!e?!1:t&&!e||!t&&e?!0:!(await t.type()==="tree"&&await e.type()==="tree"||await t.type()===await e.type()&&await t.mode()===await e.mode()&&await t.oid()===await e.oid())}async function mp({fs:t,dir:e,gitdir:r=B(e,".git"),commit:n="HEAD",cache:i={}}){try{k("fs",t),k("dir",e),k("gitdir",r);let o=new D(t),a=[ye({ref:n}),nn(),Dt()],s=[],d=await U({fsp:o,dotgit:r});await ue.acquire({fs:o,gitdir:d,cache:i},async function(c){s=c.unmergedPaths});let l=await Ct({fs:o,cache:i,dir:e,gitdir:d,trees:a,map:async function(c,[u,f,h]){let p=!await lo(f,h),m=s.includes(c),y=!await lo(h,u);if(p||m)return u?{path:c,mode:await u.mode(),oid:await u.oid(),type:await u.type(),content:await u.content()}:void 0;if(y)return!1;throw new Yn(c)}});await ue.acquire({fs:o,gitdir:d,cache:i},async function(c){for(let u of l)if(u!==!1){if(!u){await o.rmdir(`${e}/${u.path}`,{recursive:!0}),c.delete({filepath:u.path});continue}if(u.type==="blob"){let f=new TextDecoder().decode(u.content);await o.write(`${e}/${u.path}`,f,{mode:u.mode}),c.insert({filepath:u.path,oid:u.oid,stage:0})}}})}catch(o){throw o.caller="git.abortMerge",o}}var zt=class{static async isIgnored({fs:e,dir:r,gitdir:n=B(r,".git"),filepath:i}){if(io(i)===".git")return!0;if(i===".")return!1;let o="",a=B(n,"info","exclude");await e.exists(a)&&(o=await e.read(a,"utf8"));let s=[{gitignore:B(r,".gitignore"),filepath:i}],d=i.split("/").filter(Boolean);for(let c=1;c<d.length;c++){let u=d.slice(0,c).join("/"),f=d.slice(c).join("/");s.push({gitignore:B(r,u,".gitignore"),filepath:f})}let l=!1;for(let c of s){let u;try{u=await e.read(c.gitignore,"utf8")}catch(p){if(p.code==="NOENT")continue}let f=(0,rp.default)().add(o);f.add(u);let h=pr(c.filepath);if(h!=="."&&f.ignores(h))return!0;l?l=!f.test(c.filepath).unignored:l=f.test(c.filepath).ignored}return l}};async function Xx({fs:t,gitdir:e,object:r,format:n,oid:i}){if(n!=="deflated")throw new G("GitObjectStoreLoose expects objects to write to be in deflated format");let o=`objects/${i.slice(0,2)}/${i.slice(2)}`,a=`${e}/${o}`;await t.exists(a)||await t.write(a,r)}var Ds=null;async function gp(t){return Ds===null&&(Ds=Qx()),Ds?Jx(t):mo.default.deflate(t)}async function Jx(t){let e=new CompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function Qx(){try{return new CompressionStream("deflate").writable.close(),new Blob([]).stream().cancel(),!0}catch{return!1}}async function Ne({fs:t,gitdir:e,type:r,object:n,format:i="content",oid:o=void 0,dryRun:a=!1}){return i!=="deflated"&&(i!=="wrapped"&&(n=Ut.wrap({type:r,object:n})),o=await gt(n),n=Buffer.from(await gp(n))),a||await Xx({fs:t,gitdir:e,object:n,format:"deflated",oid:o}),o}function wp(t){let e;for(;~(e=t.indexOf(92));)t[e]=47;return t}async function ei({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,cache:i={},force:o=!1,parallel:a=!0}){try{k("fs",t),k("dir",e),k("gitdir",r),k("filepath",n);let s=new D(t),d=await U({fsp:s,dotgit:r});await ue.acquire({fs:s,gitdir:d,cache:i},async l=>{let u=await(await ce.get({fs:s,gitdir:d})).get("core.autocrlf");return tc({dir:e,gitdir:d,fs:s,filepath:n,index:l,force:o,parallel:a,autocrlf:u})})}catch(s){throw s.caller="git.add",s}}function e1(t,e){if(t.has({filepath:e}))return!0;let r=`${e}/`;for(let n of t.entriesMap.keys())if(n.startsWith(r))return!0;return!1}async function tc({dir:t,gitdir:e,fs:r,filepath:n,index:i,force:o,parallel:a,autocrlf:s}){n=Array.isArray(n)?n:[n];let d=n.map(async f=>{if(!o&&!e1(i,f)&&await zt.isIgnored({fs:r,dir:t,gitdir:e,filepath:f}))return;let h=await r.lstat(B(t,f));if(!h)throw new Q(f);if(h.isDirectory()){let p=await r.readdir(B(t,f));if(a){let m=p.map(y=>tc({dir:t,gitdir:e,fs:r,filepath:[B(f,y)],index:i,force:o,parallel:a,autocrlf:s}));await Promise.all(m)}else for(let m of p)await tc({dir:t,gitdir:e,fs:r,filepath:[B(f,m)],index:i,force:o,parallel:a,autocrlf:s})}else{let p=h.isSymbolicLink()?await r.readlink(B(t,f)).then(wp):await r.read(B(t,f),{autocrlf:s});if(p===null)throw new Q(f);let m=await Ne({fs:r,gitdir:e,type:"blob",object:p});i.insert({filepath:f,stats:h,oid:m})}}),l=await Promise.allSettled(d),c=l.filter(f=>f.status==="rejected").map(f=>f.reason);if(c.length>1)throw new gr(c);if(c.length===1)throw c[0];return l.filter(f=>f.status==="fulfilled"&&f.value).map(f=>f.value)}async function Jn({fs:t,gitdir:e,path:r}){return(await ce.get({fs:t,gitdir:e})).get(r)}function yp(t,...e){for(let r of e)if(r)for(let n of Object.keys(r)){let i=r[n];i!==void 0&&(t[n]=i)}return t}async function jt({fs:t,gitdir:e,author:r,commit:n}){let i=Math.floor(Date.now()/1e3),o={name:await Jn({fs:t,gitdir:e,path:"user.name"}),email:await Jn({fs:t,gitdir:e,path:"user.email"})||"",timestamp:i,timezoneOffset:new Date(i*1e3).getTimezoneOffset()},a=yp({},o,n?n.author:void 0,r);if(a.name!==void 0)return a}async function yr({fs:t,gitdir:e,author:r,committer:n,commit:i}){let o=Math.floor(Date.now()/1e3),a={name:await Jn({fs:t,gitdir:e,path:"user.name"}),email:await Jn({fs:t,gitdir:e,path:"user.email"})||"",timestamp:o,timezoneOffset:new Date(o*1e3).getTimezoneOffset()},s=yp({},a,i?i.committer:void 0,r,n);if(s.name!==void 0)return s}async function bp({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=He.from(o).parse().object,bp({fs:t,cache:e,gitdir:r,oid:n});if(i!=="commit")throw new Ee(n,i,"commit");return{commit:Pe.from(o),oid:n}}async function mt({fs:t,cache:e,gitdir:r,oid:n}){let{commit:i,oid:o}=await bp({fs:t,cache:e,gitdir:r,oid:n});return{oid:o,commit:i.parse(),payload:i.withoutSignature()}}var t1="4b825dc642cb6eb9a060e54bf8d69288fbee4904";async function ti({fs:t,cache:e,onSign:r,gitdir:n,message:i,author:o,committer:a,signingKey:s,amend:d=!1,dryRun:l=!1,noUpdateBranch:c=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p}){let m=!1,y=!1;f||(y=!(await t.read(`${n}/HEAD`,{encoding:"utf8"})).startsWith("ref:"),f=await M.resolve({fs:t,gitdir:n,ref:"HEAD",depth:2}));let g,v;try{g=await M.resolve({fs:t,gitdir:n,ref:f}),v=await mt({fs:t,gitdir:n,oid:g,cache:{}})}catch{m=!0}if(d&&m)throw new Xn(f);let E=d?await jt({fs:t,gitdir:n,author:o,commit:v.commit}):await jt({fs:t,gitdir:n,author:o});if(!E)throw new _e("author");let C=d?await yr({fs:t,gitdir:n,author:E,committer:a,commit:v.commit}):await yr({fs:t,gitdir:n,author:E,committer:a});if(!C)throw new _e("committer");return ue.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async function(S){let b=sp(S.entries).get(".");if(p||(p=await vp({fs:t,gitdir:n,inode:b,dryRun:l})),h?h=await Promise.all(h.map(_=>M.resolve({fs:t,gitdir:n,ref:_}))):d?h=v.commit.parent:h=g?[g]:[],u&&!d&&(m&&p===t1||!m&&p===v.commit.tree))throw new Gn;if(!i)if(d)i=v.commit.message;else throw new Oe("message");let x=Pe.from({tree:p,parent:h,author:E,committer:C,message:i});s&&(x=await Pe.sign(x,r,s));let w=await Ne({fs:t,gitdir:n,type:"commit",object:x.toObject(),dryRun:l});return!c&&!l&&await M.writeRef({fs:t,gitdir:n,ref:y?"HEAD":f,value:w}),w})}async function vp({fs:t,gitdir:e,inode:r,dryRun:n}){let i=r.children;for(let d of i)d.type==="tree"&&(d.metadata.mode="040000",d.metadata.oid=await vp({fs:t,gitdir:e,inode:d,dryRun:n}));let o=i.map(d=>({mode:d.metadata.mode,path:d.basename,oid:d.metadata.oid,type:d.type})),a=Be.from(o);return await Ne({fs:t,gitdir:e,type:"tree",object:a.toObject(),dryRun:n})}async function yo({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){return(await xp({fs:t,cache:e,gitdir:r,oid:n,filepath:i})).oid}async function xp({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){if(i.startsWith("/"))throw new Gt("leading-slash");if(i.endsWith("/"))throw new Gt("trailing-slash");let o=n,a=await en({fs:t,cache:e,gitdir:r,oid:n}),s=a.tree;if(i==="")return{mode:"040000",oid:a.oid,path:"",type:"tree"};{let d=i.split("/");return _p({fs:t,cache:e,gitdir:r,tree:s,pathArray:d,oid:o,filepath:i})}}async function _p({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:o,filepath:a}){let s=i.shift();for(let d of n)if(d.path===s){if(i.length===0)return d;{let{type:l,object:c}=await ie({fs:t,cache:e,gitdir:r,oid:d.oid});if(l!=="tree")throw new Ee(o,l,"tree",a);return n=Be.from(c),_p({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:o,filepath:a})}}throw new Q(`file or directory found at "${o}:${a}"`)}async function on({fs:t,cache:e,gitdir:r,oid:n,filepath:i=void 0}){i!==void 0&&(n=await yo({fs:t,cache:e,gitdir:r,oid:n,filepath:i}));let{tree:o,oid:a}=await en({fs:t,cache:e,gitdir:r,oid:n});return{oid:a,tree:o.entries()}}async function ri({fs:t,gitdir:e,tree:r}){let n=Be.from(r).toObject();return await Ne({fs:t,gitdir:e,type:"tree",object:n,format:"content"})}async function r1({fs:t,cache:e,onSign:r,gitdir:n,ref:i,oid:o,note:a,force:s,author:d,committer:l,signingKey:c}){let u;try{u=await M.resolve({gitdir:n,fs:t,ref:i})}catch(g){if(!(g instanceof Q))throw g}let h=(await on({fs:t,cache:e,gitdir:n,oid:u||"4b825dc642cb6eb9a060e54bf8d69288fbee4904"})).tree;if(s)h=h.filter(g=>g.path!==o);else for(let g of h)if(g.path===o)throw new Je("note",o);typeof a=="string"&&(a=Buffer.from(a,"utf8"));let p=await Ne({fs:t,gitdir:n,type:"blob",object:a,format:"content"});h.push({mode:"100644",path:o,oid:p,type:"blob"});let m=await ri({fs:t,gitdir:n,tree:h});return await ti({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tree:m,parent:u&&[u],message:`Note added by 'isomorphic-git addNote'
`,author:d,committer:l,signingKey:c})}async function Ep({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),ref:i="refs/notes/commits",oid:o,note:a,force:s,author:d,committer:l,signingKey:c,cache:u={}}){try{k("fs",t),k("gitdir",n),k("oid",o),k("note",a),c&&k("onSign",e);let f=new D(t),h=await jt({fs:f,gitdir:n,author:d});if(!h)throw new _e("author");let p=await yr({fs:f,gitdir:n,author:h,committer:l});if(!p)throw new _e("committer");let m=await U({fsp:f,dotgit:n});return await r1({fs:f,cache:u,onSign:e,gitdir:m,ref:i,oid:o,note:a,force:s,author:h,committer:p,signingKey:c})}catch(f){throw f.caller="git.addNote",f}}async function kp({fs:t,gitdir:e,remote:r,url:n,force:i}){if(!Kr(r,!0))throw new De(r,fr.default.clean(r));let o=await ce.get({fs:t,gitdir:e});if(!i&&(await o.getSubsections("remote")).includes(r)&&n!==await o.get(`remote.${r}.url`))throw new Je("remote",r);await o.set(`remote.${r}.url`,n),await o.set(`remote.${r}.fetch`,`+refs/heads/*:refs/remotes/${r}/*`),await ce.save({fs:t,gitdir:e,config:o})}async function bo({fs:t,dir:e,gitdir:r=B(e,".git"),remote:n,url:i,force:o=!1}){try{k("fs",t),k("gitdir",r),k("remote",n),k("url",i);let a=new D(t),s=await U({fsp:a,dotgit:r});return await kp({fs:a,gitdir:s,remote:n,url:i,force:o})}catch(a){throw a.caller="git.addRemote",a}}async function n1({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tagger:o,message:a=i,gpgsig:s,object:d,signingKey:l,force:c=!1}){if(i=i.startsWith("refs/tags/")?i:`refs/tags/${i}`,!c&&await M.exists({fs:t,gitdir:n,ref:i}))throw new Je("tag",i);let u=await M.resolve({fs:t,gitdir:n,ref:d||"HEAD"}),{type:f}=await ie({fs:t,cache:e,gitdir:n,oid:u}),h=He.from({object:u,type:f,tag:i.replace("refs/tags/",""),tagger:o,message:a,gpgsig:s});l&&(h=await He.sign(h,r,l));let p=await Ne({fs:t,gitdir:n,type:"tag",object:h.toObject()});await M.writeRef({fs:t,gitdir:n,ref:i,value:p})}async function Sp({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),ref:i,tagger:o,message:a=i,gpgsig:s,object:d,signingKey:l,force:c=!1,cache:u={}}){try{k("fs",t),k("gitdir",n),k("ref",i),l&&k("onSign",e);let f=new D(t),h=await U({fsp:f,dotgit:n}),p=await jt({fs:f,gitdir:h,author:o});if(!p)throw new _e("tagger");return await n1({fs:f,cache:u,onSign:e,gitdir:h,ref:i,tagger:p,message:a,gpgsig:s,object:d,signingKey:l,force:c})}catch(f){throw f.caller="git.annotatedTag",f}}async function i1({fs:t,gitdir:e,ref:r,object:n,checkout:i=!1,force:o=!1}){if(!Kr(r,!0))throw new De(r,fr.default.clean(r));let a=`refs/heads/${r}`;if(!o&&await M.exists({fs:t,gitdir:e,ref:a}))throw new Je("branch",r,!1);let s;try{s=await M.resolve({fs:t,gitdir:e,ref:n||"HEAD"})}catch{}s&&await M.writeRef({fs:t,gitdir:e,ref:a,value:s}),i&&await M.writeSymbolicRef({fs:t,gitdir:e,ref:"HEAD",value:a})}async function ni({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,object:i,checkout:o=!1,force:a=!1}){try{k("fs",t),k("gitdir",r),k("ref",n);let s=new D(t),d=await U({fsp:s,dotgit:r});return await i1({fs:s,gitdir:d,ref:n,object:i,checkout:o,force:a})}catch(s){throw s.caller="git.branch",s}}async function Qn(t,e,r){let n=r.split("/");n.pop();let i=e;for(let o of n){if(o===""||o===".")continue;i=`${i}/${o}`;let a=await t.lstat(i);if(a&&a.isSymbolicLink())throw new hr(r)}}var Cp=(t,e)=>{if(t==="."||e==null||e.length===0||e===".")return!0;let r=e.endsWith("/")?e.slice(0,-1):e;return r==="."?!0:r.length>=t.length?r===t||r.startsWith(`${t}/`):t.startsWith(`${r}/`)};async function oc({fs:t,cache:e,onProgress:r,onPostCheckout:n,dir:i,gitdir:o,remote:a,ref:s,filepaths:d,noCheckout:l,noUpdateHead:c,dryRun:u,force:f,track:h=!0,restoreFromIndex:p=!1,nonBlocking:m=!1,batchSize:y=100}){let g;if(n)try{g=await M.resolve({fs:t,gitdir:o,ref:"HEAD"})}catch{g="0000000000000000000000000000000000000000"}let v;try{v=await M.resolve({fs:t,gitdir:o,ref:s})}catch(E){if(s==="HEAD")throw E;let C=`${a}/${s}`;if(v=await M.resolve({fs:t,gitdir:o,ref:C}),h){let S=await ce.get({fs:t,gitdir:o});await S.set(`branch.${s}.remote`,a),await S.set(`branch.${s}.merge`,`refs/heads/${s}`),await ce.save({fs:t,gitdir:o,config:S})}await M.writeRef({fs:t,gitdir:o,ref:`refs/heads/${s}`,value:v})}if(!l){let E;try{E=await o1({fs:t,cache:e,onProgress:r,dir:i,gitdir:o,ref:s,force:f,filepaths:d,restoreFromIndex:p})}catch(x){throw x instanceof Q&&x.data.what===v?new Un(s,v):x}let C=E.filter(([x])=>x==="conflict").map(([x,w])=>w);if(C.length>0)throw new Ln(C);let S=E.filter(([x])=>x==="error").map(([x,w])=>w);if(S.length>0)throw new G(S.join(", "));if(u){n&&await n({previousHead:g,newHead:v,type:d!=null&&d.length>0?"file":"branch"});return}let I=0,b=E.length;if(await ue.acquire({fs:t,gitdir:o,cache:e},async function(x){await Promise.all(E.filter(([w])=>w==="delete"||w==="delete-index").map(async function([w,_]){let T=`${i}/${_}`;w==="delete"&&await t.rm(T),x.delete({filepath:_}),r&&await r({phase:"Updating workdir",loaded:++I,total:b})}))}),await ue.acquire({fs:t,gitdir:o,cache:e},async function(x){for(let[w,_]of E)if(w==="rmdir"||w==="rmdir-index"){let T=`${i}/${_}`;try{w==="rmdir"&&await t.rmdir(T),x.delete({filepath:_}),r&&await r({phase:"Updating workdir",loaded:++I,total:b})}catch(A){if(A.code==="ENOTEMPTY")console.log(`Did not delete ${_} because directory is not empty`);else throw A}}}),await Promise.all(E.filter(([x])=>x==="mkdir"||x==="mkdir-index").map(async function([x,w]){let _=`${i}/${w}`;await Qn(t,i,w),await t.mkdir(_),r&&await r({phase:"Updating workdir",loaded:++I,total:b})})),m){let x=E.filter(([_])=>_==="create"||_==="create-index"||_==="update"||_==="mkdir-index"),w=await Uh("Update Working Dir",x.map(([_,T,A,O,L])=>()=>s1({fs:t,cache:e,gitdir:o,dir:i},[_,T,A,O,L])),r,y);await ue.acquire({fs:t,gitdir:o,cache:e,allowUnmerged:!0},async function(_){await Uh("Update Index",w.map(([T,A,O])=>()=>a1({index:_,fullpath:T,oid:A,stats:O})),r,y)})}else await ue.acquire({fs:t,gitdir:o,cache:e,allowUnmerged:!0},async function(x){var T;let w=await Promise.allSettled(E.filter(([A])=>A==="create"||A==="create-index"||A==="update"||A==="mkdir-index").map(async function([A,O,L,z,P]){let N=`${i}/${O}`;if(A!=="create-index"&&A!=="mkdir-index"){await Qn(t,i,O);let{object:H}=await ie({fs:t,cache:e,gitdir:o,oid:L});if(P&&await t.rm(N),z===33188)await t.write(N,H);else if(z===33261)await t.write(N,H,{mode:511});else if(z===40960)await t.writelink(N,H);else throw new G(`Invalid mode 0o${z.toString(8)} detected in blob ${L}`)}let $=await t.lstat(N);z===33261&&($.mode=493),A==="mkdir-index"&&($.mode=57344),x.insert({filepath:O,stats:$,oid:L}),r&&await r({phase:"Updating workdir",loaded:++I,total:b})})),_=[];for(let A of w)A.status==="rejected"&&(_.push(A.reason),console.error("[isomorphic-git checkout] task rejected:",((T=A.reason)==null?void 0:T.stack)??A.reason));if(_.length>0)throw new gr(_)});n&&await n({previousHead:g,newHead:v,type:d!=null&&d.length>0?"file":"branch"})}if(!c){let E=await M.expand({fs:t,gitdir:o,ref:s});E.startsWith("refs/heads")?await M.writeSymbolicRef({fs:t,gitdir:o,ref:"HEAD",value:E}):await M.writeRef({fs:t,gitdir:o,ref:"HEAD",value:v})}}async function o1({fs:t,cache:e,onProgress:r,dir:n,gitdir:i,ref:o,force:a,filepaths:s,restoreFromIndex:d}){let l=0;return Ct({fs:t,cache:e,dir:n,gitdir:i,trees:[d?Dt():ye({ref:o}),nn(),Dt()],map:async function(c,[u,f,h]){if(c===".")return;if(s&&!s.some(m=>Cp(c,m)))return null;switch(r&&await r({phase:"Analyzing workdir",loaded:++l}),[!!h,!!u,!!f].map(Number).join("")){case"000":return;case"001":return!d&&a&&s&&s.includes(c)?["delete",c]:void 0;case"010":switch(await u.type()){case"tree":return["mkdir",c];case"blob":return["create",c,await u.oid(),await u.mode()];case"commit":return["mkdir-index",c,await u.oid(),await u.mode()];default:return["error",`new entry Unhandled type ${await u.type()}`]}case"011":switch(`${await u.type()}-${await f.type()}`){case"tree-tree":return;case"tree-blob":case"blob-tree":return["conflict",c];case"blob-blob":return await u.oid()!==await f.oid()?a?["update",c,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",c]:await u.mode()!==await f.mode()?a?["update",c,await u.oid(),await u.mode(),!0]:["conflict",c]:["create-index",c,await u.oid(),await u.mode()];case"commit-tree":return;case"commit-blob":return["conflict",c];default:return["error",`new entry Unhandled type ${u.type}`]}case"100":return["delete-index",c];case"101":switch(await h.type()){case"tree":return["rmdir-index",c];case"blob":return await h.oid()!==await f.oid()?a?["delete",c]:["conflict",c]:["delete",c];case"commit":return["rmdir-index",c];default:return["error",`delete entry Unhandled type ${await h.type()}`]}case"110":case"111":switch(`${await h.type()}-${await u.type()}`){case"tree-tree":return;case"blob-blob":{if(await h.oid()===await u.oid()&&await h.mode()===await u.mode()&&!a)return;if(f){if(await f.oid()!==await h.oid()&&await f.oid()!==await u.oid())return a?["update",c,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",c]}else if(a)return["update",c,await u.oid(),await u.mode(),await u.mode()!==await h.mode()];return await u.mode()!==await h.mode()?["update",c,await u.oid(),await u.mode(),!0]:await u.oid()!==await h.oid()?["update",c,await u.oid(),await u.mode(),!1]:void 0}case"tree-blob":return["update-dir-to-blob",c,await u.oid()];case"blob-tree":return["update-blob-to-tree",c];case"commit-commit":return["mkdir-index",c,await u.oid(),await u.mode()];default:return["error",`update entry Unhandled type ${await h.type()}-${await u.type()}`]}}},reduce:async function(c,u){return u=hp(u),c?c&&c[0]==="rmdir"?(u.push(c),u):(u.unshift(c),u):u}})}async function a1({index:t,fullpath:e,stats:r,oid:n}){try{t.insert({filepath:e,stats:r,oid:n})}catch(i){console.warn(`Error inserting ${e} into index:`,i)}}async function s1({fs:t,cache:e,gitdir:r,dir:n},[i,o,a,s,d]){let l=`${n}/${o}`;if(i!=="create-index"&&i!=="mkdir-index"){await Qn(t,n,o);let{object:u}=await ie({fs:t,cache:e,gitdir:r,oid:a});if(d&&await t.rm(l),s===33188)await t.write(l,u);else if(s===33261)await t.write(l,u,{mode:511});else if(s===40960)await t.writelink(l,u);else throw new G(`Invalid mode 0o${s.toString(8)} detected in blob ${a}`)}let c=await t.lstat(l);return s===33261&&(c.mode=493),i==="mkdir-index"&&(c.mode=57344),[o,a,c]}async function Uh(t,e,r,n){let i=[],o=[];for(let a=0;a<e.length;a+=n){let s=e.slice(a,a+n).map(l=>l());(await Promise.allSettled(s)).forEach(l=>{var c;l.status==="fulfilled"?i.push(l.value):(o.push(l.reason),console.error(`[isomorphic-git ${t}] task rejected:`,((c=l.reason)==null?void 0:c.stack)??l.reason))}),r&&await r({phase:"Updating workdir",loaded:a+s.length,total:e.length})}if(o.length>0)throw new gr(o);return i}async function Tt({fs:t,onProgress:e,onPostCheckout:r,dir:n,gitdir:i=B(n,".git"),remote:o="origin",ref:a,filepaths:s,noCheckout:d=!1,noUpdateHead:l=a===void 0,dryRun:c=!1,force:u=!1,track:f=!0,cache:h={},nonBlocking:p=!1,batchSize:m=100}){try{k("fs",t),k("dir",n),k("gitdir",i);let y=a||"HEAD",g=a===void 0&&s!=null&&s.length>0,v=new D(t),E=await U({fsp:v,dotgit:i});return await oc({fs:v,cache:h,onProgress:e,onPostCheckout:r,dir:n,gitdir:E,remote:o,ref:y,filepaths:s,noCheckout:d,noUpdateHead:l,dryRun:c,force:u,track:f,restoreFromIndex:g,nonBlocking:p,batchSize:m})}catch(y){throw y.caller="git.checkout",y}}var Hs=/^.*(\r?\n|$)/gm;function c1({branches:t,contents:e}){let r=t[1],n=t[2],i=e[0],o=e[1],a=e[2],s=o.match(Hs),d=i.match(Hs),l=a.match(Hs),c=(0,np.default)(s,d,l),u=7,f="",h=!0;for(let p of c)p.ok&&(f+=p.ok.join("")),p.conflict&&(h=!1,f+=`${"<".repeat(u)} ${r}
`,f+=p.conflict.a.join(""),f+=`${"=".repeat(u)}
`,f+=p.conflict.b.join(""),f+=`${">".repeat(u)} ${n}
`);return{cleanMerge:h,mergedText:f}}async function Tp({fs:t,cache:e,dir:r,gitdir:n=B(r,".git"),index:i,ourOid:o,baseOid:a,theirOid:s,ourName:d="ours",baseName:l="base",theirName:c="theirs",dryRun:u=!1,abortOnConflict:f=!0,mergeDriver:h}){let p=ye({ref:o}),m=ye({ref:a}),y=ye({ref:s}),g=[],v=[],E=[],C=[],S=await Ct({fs:t,cache:e,dir:r,gitdir:n,trees:[p,m,y],map:async function(I,[b,x,w]){let _=io(I),T=await lo(b,x),A=await lo(w,x);switch(`${T}-${A}`){case"false-false":return{mode:await x.mode(),path:_,oid:await x.oid(),type:await x.type()};case"false-true":return!w&&await b.type()==="tree"?{mode:await b.mode(),path:_,oid:await b.oid(),type:await b.type()}:w?{mode:await w.mode(),path:_,oid:await w.oid(),type:await w.type()}:void 0;case"true-false":return!b&&await w.type()==="tree"?{mode:await w.mode(),path:_,oid:await w.oid(),type:await w.type()}:b?{mode:await b.mode(),path:_,oid:await b.oid(),type:await b.type()}:void 0;case"true-true":{if(b&&w&&await b.type()==="tree"&&await w.type()==="tree")return{mode:await b.mode(),path:_,oid:await b.oid(),type:"tree"};if(b&&w&&await b.type()==="blob"&&await w.type()==="blob")return l1({fs:t,gitdir:n,path:_,ours:b,base:x,theirs:w,ourName:d,baseName:l,theirName:c,mergeDriver:h}).then(async O=>{if(O.cleanMerge)f||i.insert({filepath:I,oid:O.mergeResult.oid,stage:0});else if(g.push(I),v.push(I),!f){let L="";x&&await x.type()==="blob"&&(L=await x.oid());let z=await b.oid(),P=await w.oid();i.delete({filepath:I}),L&&i.insert({filepath:I,oid:L,stage:1}),i.insert({filepath:I,oid:z,stage:2}),i.insert({filepath:I,oid:P,stage:3})}return O.mergeResult});if(x&&!b&&w&&await x.type()==="blob"&&await w.type()==="blob"){if(g.push(I),E.push(I),!f){let O=await x.oid(),L=await w.oid();i.delete({filepath:I}),i.insert({filepath:I,oid:O,stage:1}),i.insert({filepath:I,oid:L,stage:3})}return{mode:await w.mode(),oid:await w.oid(),type:"blob",path:_}}if(x&&b&&!w&&await x.type()==="blob"&&await b.type()==="blob"){if(g.push(I),C.push(I),!f){let O=await x.oid(),L=await b.oid();i.delete({filepath:I}),i.insert({filepath:I,oid:O,stage:1}),i.insert({filepath:I,oid:L,stage:2})}return{mode:await b.mode(),oid:await b.oid(),type:"blob",path:_}}if(x&&!b&&!w&&(await x.type()==="blob"||await x.type()==="tree"))return;throw new Xr}}},reduce:g.length!==0&&(!r||f)?void 0:async(I,b)=>{let x=b.filter(Boolean);if(I&&!(I&&I.type==="tree"&&x.length===0&&I.path!==".")){if(x.length>0||I.path==="."&&x.length===0){let _=new Be(x).toObject(),T=await Ne({fs:t,gitdir:n,type:"tree",object:_,dryRun:u});I.oid=T}return I}}});return g.length!==0?(r&&!f&&await Ct({fs:t,cache:e,dir:r,gitdir:n,trees:[ye({ref:S.oid})],map:async function(I,[b]){let x=`${r}/${I}`;if(await b.type()==="blob"){let w=await b.mode(),_=await b.content();await t.write(x,_,{mode:w})}return!0}}),new mr(g,v,E,C)):S.oid}async function l1({fs:t,gitdir:e,path:r,ours:n,base:i,theirs:o,ourName:a,theirName:s,baseName:d,dryRun:l,mergeDriver:c=c1}){let u="blob",f="100755",h="",p="";i&&await i.type()==="blob"&&(f=await i.mode(),h=await i.oid(),p=Buffer.from(await i.content()).toString("utf8"));let m=f===await n.mode()?await o.mode():await n.mode();if(await n.oid()===await o.oid())return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};if(await n.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await o.oid(),type:u}};if(await o.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};let y=Buffer.from(await n.content()).toString("utf8"),g=Buffer.from(await o.content()).toString("utf8"),{mergedText:v,cleanMerge:E}=await c({branches:[d,a,s],contents:[p,y,g],path:r}),C=await Ne({fs:t,gitdir:e,type:"blob",object:Buffer.from(v,"utf8"),dryRun:l});return{cleanMerge:E,mergeResult:{mode:m,path:r,oid:C,type:u}}}var d1={stage:Dt,workdir:nn};async function u1(t,e,r,n,i=null){let o=B(r,n),a=await t.lstat(o);if(!a)throw new Q(o);if(a.isDirectory())throw new G(`${o}: file expected, but found directory`);let s=i?await lp({fs:t,gitdir:e,oid:i}):void 0,d=s?i:void 0;return s||await we(o,async()=>{let l=a.isSymbolicLink()?await t.readlink(o).then(wp):await t.read(o);if(l===null)throw new Q(o);d=await Ne({fs:t,gitdir:e,type:"blob",object:l})}),d}async function f1({fs:t,dir:e,gitdir:r,entries:n}){async function i(o){if(o.type==="tree"){if(!o.oid){let a=await Promise.all(o.children.map(i));o.oid=await ri({fs:t,gitdir:r,tree:a}),o.mode=16384}}else o.type==="blob"&&(o.oid=await u1(t,r,e,o.path,o.oid),o.mode=33188);return o.path=o.path.split("/").pop(),o}return Promise.all(n.map(i))}async function Gh({fs:t,dir:e,gitdir:r,treePair:n}){let i=n[1]==="stage",o=n.map(h=>typeof h=="string"?d1[h]():h),a=[],c=await Ct({fs:t,cache:{},dir:e,gitdir:r,trees:o,map:async(h,[p,m])=>{if(!(h==="."||await zt.isIgnored({fs:t,dir:e,gitdir:r,filepath:h}))&&m)return(!p||await p.oid()!==await m.oid()&&await m.oid()!==void 0)&&a.push([p,m]),{mode:await m.mode(),path:h,oid:await m.oid(),type:await m.type()}},reduce:async(h,p)=>(p=p.filter(Boolean),h?(h.children=p,h):p.length>0?p:void 0),iterate:async(h,p)=>{let m=[];for(let y of p){let[g,v]=y;i?v&&(await t.exists(`${e}/${v.toString()}`)?m.push(y):a.push([null,v])):g&&(v?m.push(y):a.push([g,null]))}return m.length?Promise.all(m.map(h)):[]}});if(a.length===0||c.length===0)return null;let f=(await f1({fs:t,dir:e,gitdir:r,entries:c})).filter(Boolean).map(h=>({mode:h.mode,path:h.path,oid:h.oid,type:h.type}));return ri({fs:t,gitdir:r,tree:f})}async function Ap({fs:t,dir:e,gitdir:r,stashCommit:n,parentCommit:i,wasStaged:o}){let a=[],s=[],d=await Ct({fs:t,cache:{},dir:e,gitdir:r,trees:[ye({ref:i}),ye({ref:n})],map:async(l,[c,u])=>{if(l==="."||await zt.isIgnored({fs:t,dir:e,gitdir:r,filepath:l}))return;let f=u?await u.type():await c.type();if(f!=="tree"&&f!=="blob")return;if(!u&&c){let p=f==="tree"?"rmdir":"rm";return f==="tree"&&a.push(l),f==="blob"&&o&&s.push({filepath:l,oid:await c.oid()}),{method:p,filepath:l}}let h=await u.oid();if(!c||await c.oid()!==h)return f==="tree"?{method:"mkdir",filepath:l}:(o&&s.push({filepath:l,oid:h,stats:await t.lstat(B(e,l))}),{method:"write",filepath:l,oid:h})}});await we(r,async()=>{for(let l of d){let c=B(e,l.filepath);switch(l.method){case"rmdir":await t.rmdir(c);break;case"mkdir":await Qn(t,e,l.filepath),await t.mkdir(c);break;case"rm":await t.rm(c);break;case"write":if(!a.some(u=>c.startsWith(u))){await Qn(t,e,l.filepath);let{object:u}=await ie({fs:t,cache:{},gitdir:r,oid:l.oid});await t.exists(c)&&await t.rm(c),await t.write(c,u)}break}}}),await ue.acquire({fs:t,gitdir:r,cache:{}},async l=>{s.forEach(({filepath:c,stats:u,oid:f})=>{l.insert({filepath:c,stats:u,oid:f})})})}async function zh({fs:t,cache:e,dir:r,gitdir:n,oid:i,dryRun:o=!1,noUpdateBranch:a=!1,abortOnConflict:s=!0,committer:d,mergeDriver:l}){let{commit:c,oid:u}=await mt({fs:t,cache:e,gitdir:n,oid:i});if(c.parent.length>1)throw new Dn(u,c.parent.length);if(c.parent.length===0)throw new Hn(u);let f=await M.resolve({fs:t,gitdir:n,ref:"HEAD"}),{commit:h}=await mt({fs:t,cache:e,gitdir:n,oid:f}),p=c.parent[0],{commit:m}=await mt({fs:t,cache:e,gitdir:n,oid:p}),y=await ue.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async v=>Tp({fs:t,cache:e,dir:r,gitdir:n,index:v,ourOid:h.tree,baseOid:m.tree,theirOid:c.tree,ourName:"HEAD",baseName:`parent of ${u.slice(0,7)}`,theirName:u.slice(0,7),dryRun:o,abortOnConflict:s,mergeDriver:l}));if(y instanceof mr)throw y;let g=await ti({fs:t,cache:e,gitdir:n,message:c.message,tree:y,parent:[f],author:c.author,committer:d,dryRun:o,noUpdateBranch:a});return r&&!o&&!a&&await Ap({fs:t,dir:r,gitdir:n,stashCommit:g,parentCommit:f,wasStaged:!0}),g}async function Ip({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,cache:i={},committer:o,dryRun:a=!1,noUpdateBranch:s=!1,abortOnConflict:d=!0,mergeDriver:l}){try{k("fs",t),k("gitdir",r),k("oid",n);let c=new D(t),u=await U({fsp:c,dotgit:r}),{commit:f}=await mt({fs:c,cache:i,gitdir:u,oid:n});if(f.parent&&f.parent.length>1)return await zh({fs:c,cache:i,dir:e,gitdir:u,oid:n,dryRun:a,noUpdateBranch:s,abortOnConflict:d,committer:void 0,mergeDriver:l});let h=await yr({fs:c,gitdir:u,committer:o});if(!h)throw new _e("committer");return await zh({fs:c,cache:i,dir:e,gitdir:u,oid:n,dryRun:a,noUpdateBranch:s,abortOnConflict:d,committer:h,mergeDriver:l})}catch(c){throw c.caller="git.cherryPick",c}}var h1=/^refs\/(heads\/|tags\/|remotes\/)?(.*)/;function ur(t){let e=h1.exec(t);return e?e[1]==="remotes/"&&t.endsWith("/HEAD")?e[2].slice(0,-5):e[2]:t}async function Wt({fs:t,gitdir:e,fullname:r=!1,test:n=!1}){let i=await M.resolve({fs:t,gitdir:e,ref:"HEAD",depth:2});if(n)try{await M.resolve({fs:t,gitdir:e,ref:i})}catch{return}if(i.startsWith("refs/"))return r?i:ur(i)}function p1(t){return t=t.replace(/^[^/@:]+@([^/@:]+):/,"https://$1/"),t=t.replace(/^ssh:\/\//,"https://"),t}function Rp({username:t="",password:e=""}){return`Basic ${Buffer.from(`${t}:${e}`).toString("base64")}`}async function ii(t,e){let r=dp(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function uo(t){let e=0,r=[];await ii(t,o=>{r.push(o),e+=o.byteLength});let n=new Uint8Array(e),i=0;for(let o of r)n.set(o,i),i+=o.byteLength;return n}var jh=/^(https?:\/\/)([^/?#]+)@/i;function qh(t){let e=t.match(jh);return e==null?{url:t,auth:{}}:{url:t.replace(jh,"$1"),auth:m1(t,e[2])}}function m1(t,e){let r=g1(t),n=e.indexOf(":")!==-1;if(r!==null)return{username:Wh(r.username),password:n?Wh(r.password):void 0};let i=e.indexOf(":");return{username:n?e.slice(0,i):e,password:n?e.slice(i+1):void 0}}function g1(t){if(typeof URL!="function")return null;try{return new URL(t)}catch{return null}}function Wh(t){try{return decodeURIComponent(t)}catch{return t}}function rc(t,e){let r=e.toString(16);return"0".repeat(t-r.length)+r}var se=class{static flush(){return Buffer.from("0000","utf8")}static delim(){return Buffer.from("0001","utf8")}static encode(e){typeof e=="string"&&(e=Buffer.from(e));let r=e.length+4,n=rc(4,r);return Buffer.concat([Buffer.from(n,"utf8"),e])}static streamReader(e){let r=new so(e);return async function(){try{let i=await r.read(4);if(i==null)return!0;if(i=parseInt(i.toString("utf8"),16),i===0||i===1)return null;let o=await r.read(i-4);return o??!0}catch(i){return e.error=i,!0}}}};async function Zh(t){let e={},r;for(;r=await t(),r!==!0;){if(r===null)continue;r=r.toString("utf8").replace(/\n$/,"");let n=r.indexOf("=");if(n>-1){let i=r.slice(0,n),o=r.slice(n+1);e[i]=o}else e[r]=!0}return{protocolVersion:2,capabilities2:e}}async function Vh(t,{service:e}){let r=new Set,n=new Map,i=new Map,o=se.streamReader(t),a=await o();for(;a===null;)a=await o();if(a===!0)throw new zn;if(a.includes("version 2"))return Zh(o);if(a.toString("utf8").replace(/\n$/,"")!==`# service=${e}`)throw new wr(`# service=${e}\\n`,a.toString("utf8"));let s=await o();for(;s===null;)s=await o();if(s===!0)return{capabilities:r,refs:n,symrefs:i};if(s=s.toString("utf8"),s.includes("version 2"))return Zh(o);let[d,l]=Us(s,"\0","\\x00");if(l.split(" ").map(c=>r.add(c)),d!=="0000000000000000000000000000000000000000 capabilities^{}"){let[c,u]=Us(d," "," ");for(n.set(u,c);;){let f=await o();if(f===!0)break;if(f!==null){let[h,p]=Us(f.toString("utf8")," "," ");n.set(p,h)}}}for(let c of r)if(c.startsWith("symref=")){let u=c.match(/symref=([^:]+):(.*)/);u.length===3&&i.set(u[1],u[2])}return{protocolVersion:1,capabilities:r,refs:n,symrefs:i}}function Us(t,e,r){let n=t.trim().split(e);if(n.length!==2)throw new wr(`Two strings separated by '${r}'`,t.toString("utf8"));return n}var Kh=(t,e)=>t.endsWith("?")?`${t}${e}`:`${t}/${e.replace(/^https?:\/\//,"")}`,Yh=(t,e)=>{(e.username||e.password)&&(t.Authorization=Rp(e)),e.headers&&Object.assign(t,e.headers)},Gs=async t=>{try{let e=Buffer.from(await uo(t.body)),r=e.toString("utf8");return{preview:r.length<256?r:r.slice(0,256)+"...",response:r,data:e}}catch{return{}}},tn=class{static async capabilities(){return["discover","connect"]}static async discover({http:e,onProgress:r,onAuth:n,onAuthSuccess:i,onAuthFailure:o,corsProxy:a,service:s,url:d,headers:l,signal:c,protocolVersion:u}){let{url:f,auth:h}=qh(d),p=a?Kh(a,f):f;(h.username||h.password)&&(l.Authorization=Rp(h)),u===2&&(l["Git-Protocol"]="version=2");let m,y,g=!1;do if(m=await e.request({onProgress:r,method:"GET",url:`${p}/info/refs?service=${s}`,headers:l,signal:c}),y=!1,m.statusCode===401||m.statusCode===203){let v=g?o:n;if(v){if(h=await v(f,{...h,headers:{...l}}),h&&h.cancel)throw new Qr;h&&(Yh(l,h),g=!0,y=!0)}}else m.statusCode===200&&g&&i&&await i(f,h);while(y);if(m.statusCode!==200){let{response:v}=await Gs(m);throw new Yr(m.statusCode,m.statusMessage,v)}if(m.headers["content-type"]===`application/x-${s}-advertisement`){let v=await Vh(m.body,{service:s});return v.auth=h,v}else{let{preview:v,response:E,data:C}=await Gs(m);try{let S=await Vh([C],{service:s});return S.auth=h,S}catch{throw new Zn(v,E)}}}static async connect({http:e,onProgress:r,corsProxy:n,service:i,url:o,auth:a,body:s,headers:d,signal:l}){let c=qh(o);c&&(o=c.url),n&&(o=Kh(n,o)),d["content-type"]=`application/x-${i}-request`,d.accept=`application/x-${i}-result`,Yh(d,a);let u=await e.request({onProgress:r,method:"POST",url:`${o}/${i}`,body:s,headers:d,signal:l});if(u.statusCode!==200){let{response:f}=Gs(u);throw new Yr(u.statusCode,u.statusMessage,f)}return u}},rn=class{static getRemoteHelperFor({url:e}){let r=new Map;r.set("http",tn),r.set("https",tn);let n=y1({url:e});if(!n)throw new Kn(e);if(r.has(n.transport))return r.get(n.transport);throw new Vn(e,n.transport,n.transport==="ssh"?p1(e):void 0)}},w1=/^[^/@:]+@[^/@:]+:/;function y1({url:t}){if(w1.test(t))return{transport:"ssh",address:t};let e=t.match(/(\w+)(:\/\/|::)(.*)/);if(e!==null){if(e[2]==="://")return{transport:e[1],address:e[0]};if(e[2]==="::")return{transport:e[1],address:e[3]}}}var qt=class{static async read({fs:e,gitdir:r}){let n=B(r,"shallow"),i=new Set;return await we(n,async function(){let o=await e.read(n,{encoding:"utf8"});if(o===null||o.trim()==="")return i;o.trim().split(`
`).map(a=>i.add(a))}),i}static async write({fs:e,gitdir:r,oids:n}){let i=B(r,"shallow");if(n.size>0){let o=[...n].join(`
`)+`
`;await we(i,async function(){await e.write(i,o,{encoding:"utf8"})})}else await we(i,async function(){await e.rm(i)})}};async function b1({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`;return t.exists(`${e}/${n}`)}async function v1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i}){let o=await t.readdir(B(r,"objects/pack"));o=o.filter(a=>a.endsWith(".idx"));for(let a of o){let s=`${r}/objects/pack/${a}`,d=await ic({fs:t,cache:e,filename:s,getExternalRefDelta:i});if(d.error)throw new G(d.error);if(d.offsets.has(n))return!0}return!1}async function Xh({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){let o=s=>ie({fs:t,cache:e,gitdir:r,oid:s}),a=await b1({fs:t,gitdir:r,oid:n});return a||(a=await v1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:o})),a}function fo({config:t,onAuth:e}){return e&&(async(r,n)=>{let i=n.username||await t.get(`credential.${r}.username`);return e(r,i?{...n,username:i}:n)})}function x1(t){let i="5041434b"+"00000002"+"00000000";return t.slice(0,12).toString("hex")===i}function Op(t,e){let r=t.map(n=>n.split("=",1)[0]);return e.filter(n=>{let i=n.split("=",1)[0];return r.includes(i)})}var vo={name:"isomorphic-git",version:"1.42.2",agent:"git/isomorphic-git@1.42.2"},Zr=class{constructor(){this._queue=[]}write(e){if(this._ended)throw Error("You cannot write to a FIFO that has already been ended!");if(this._waiting){let r=this._waiting;this._waiting=null,r({value:e})}else this._queue.push(e)}end(){if(this._ended=!0,this._waiting){let e=this._waiting;this._waiting=null,e({done:!0})}}destroy(e){this.error=e,this.end()}async next(){if(this._queue.length>0)return{value:this._queue.shift()};if(this._ended)return{done:!0};if(this._waiting)throw Error("You cannot call read until the previous call to read has returned!");return new Promise(e=>{this._waiting=e})}};function _1(t){let e=t.indexOf("\r"),r=t.indexOf(`
`);return e===-1&&r===-1?-1:e===-1?r+1:r===-1?e+1:r===e+1?r+1:Math.min(e,r)+1}function Bp(t){let e=new Zr,r="";return(async()=>(await ii(t,n=>{for(n=n.toString("utf8"),r+=n;;){let i=_1(r);if(i===-1||i===r.length&&r[i-1]==="\r")break;e.write(r.slice(0,i)),r=r.slice(i)}}),r.length>0&&e.write(r),e.end()))(),e}var ho=class{static demux(e){let r=se.streamReader(e),n=new Zr,i=new Zr,o=new Zr,a=async function(){let s=await r();if(s===null)return a();if(s===!0){n.end(),o.end(),e.error?i.destroy(e.error):i.end();return}switch(s[0]){case 1:{i.write(s.slice(1));break}case 2:{o.write(s.slice(1));break}case 3:{let d=s.slice(1);o.write(d),n.end(),o.end(),i.destroy(new Error(d.toString("utf8")));return}default:n.write(s)}a()};return a(),{packetlines:n,packfile:i,progress:o}}};async function E1(t){let{packetlines:e,packfile:r,progress:n}=ho.demux(t),i=[],o=[],a=[],s=!1,d=!1;return new Promise((l,c)=>{ii(e,u=>{let f=u.toString("utf8").trim();if(f.startsWith("shallow")){let h=f.slice(-41).trim();h.length!==40&&c(new Ht(h)),i.push(h)}else if(f.startsWith("unshallow")){let h=f.slice(-41).trim();h.length!==40&&c(new Ht(h)),o.push(h)}else if(f.startsWith("ACK")){let[,h,p]=f.split(" ");a.push({oid:h,status:p}),p||(d=!0)}else f.startsWith("NAK")?(s=!0,d=!0):(d=!0,s=!0);d&&(t.error?c(t.error):l({shallows:i,unshallows:o,acks:a,nak:s,packfile:r,progress:n}))}).finally(()=>{d||(t.error?c(t.error):l({shallows:i,unshallows:o,acks:a,nak:s,packfile:r,progress:n}))})})}function k1({capabilities:t=[],wants:e=[],haves:r=[],shallows:n=[],depth:i=null,since:o=null,exclude:a=[]}){let s=[];e=[...new Set(e)];let d=` ${t.join(" ")}`;for(let l of e)s.push(se.encode(`want ${l}${d}
`)),d="";for(let l of n)s.push(se.encode(`shallow ${l}
`));i!==null&&s.push(se.encode(`deepen ${i}
`)),o!==null&&s.push(se.encode(`deepen-since ${Math.floor(o.valueOf()/1e3)}
`));for(let l of a)s.push(se.encode(`deepen-not ${l}
`));s.push(se.flush());for(let l of r)s.push(se.encode(`have ${l}
`));return s.push(se.encode(`done
`)),s}async function ac({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:d,ref:l,remoteRef:c,remote:u,url:f,corsProxy:h,depth:p=null,since:m=null,exclude:y=[],relative:g=!1,tags:v=!1,singleBranch:E=!1,headers:C={},prune:S=!1,pruneTags:I=!1}){let b=l||await Wt({fs:t,gitdir:d,test:!0}),x=await ce.get({fs:t,gitdir:d}),w=u||b&&await x.get(`branch.${b}.remote`)||"origin",_=f||await x.get(`remote.${w}.url`);if(typeof _>"u")throw new Oe("remote OR url");let T=c||b&&await x.get(`branch.${b}.merge`)||l||"HEAD";h===void 0&&(h=await x.get("http.corsProxy"));let A=rn.getRemoteHelperFor({url:_}),O=await A.discover({http:r,onAuth:fo({config:x,onAuth:o}),onAuthSuccess:a,onAuthFailure:fo({config:x,onAuth:s}),corsProxy:h,service:"git-upload-pack",url:_,headers:C,protocolVersion:1}),L=O.auth,z=O.refs;if(z.size===0)return{defaultBranch:null,fetchHead:null,fetchHeadDescription:null};if(p!==null&&!O.capabilities.has("shallow"))throw new Lt("shallow","depth");if(m!==null&&!O.capabilities.has("deepen-since"))throw new Lt("deepen-since","since");if(y.length>0&&!O.capabilities.has("deepen-not"))throw new Lt("deepen-not","exclude");if(g===!0&&!O.capabilities.has("deepen-relative"))throw new Lt("deepen-relative","relative");let{oid:P,fullref:N}=M.resolveAgainstMap({ref:T,map:z});for(let J of z.keys())J===N||J==="HEAD"||J.startsWith("refs/heads/")||v&&J.startsWith("refs/tags/")||z.delete(J);let $=Op([...O.capabilities],["multi_ack_detailed","no-done","side-band-64k","ofs-delta",`agent=${vo.agent}`]);g&&$.push("deepen-relative");let H=E?[P]:z.values(),le=E?[b]:await M.listRefs({fs:t,gitdir:d,filepath:"refs"}),K=[];for(let J of le)try{J=await M.expand({fs:t,gitdir:d,ref:J});let ve=await M.resolve({fs:t,gitdir:d,ref:J});await Xh({fs:t,cache:e,gitdir:d,oid:ve})&&K.push(ve)}catch{}K=[...new Set(K)];let re=await qt.read({fs:t,gitdir:d}),Z=O.capabilities.has("shallow")?[...re]:[],$e=k1({capabilities:$,wants:H,haves:K,shallows:Z,depth:p,since:m,exclude:y}),de=Buffer.from(await uo($e)),be=await A.connect({http:r,onProgress:n,corsProxy:h,service:"git-upload-pack",url:_,auth:L,body:[de],headers:C}),ne=await E1(be.body);be.headers&&(ne.headers=be.headers);for(let J of ne.shallows)if(!re.has(J))try{let{object:ve}=await ie({fs:t,cache:e,gitdir:d,oid:J}),Ge=new Pe(ve),rt=await Promise.all(Ge.headers().parent.map(cn=>Xh({fs:t,cache:e,gitdir:d,oid:cn})));rt.length===0||rt.every(cn=>cn)||re.add(J)}catch{re.add(J)}for(let J of ne.unshallows)re.delete(J);if(await qt.write({fs:t,gitdir:d,oids:re}),E){let J=new Map([[N,P]]),ve=new Map,Ge=10,rt=N;for(;Ge--;){let ca=O.symrefs.get(rt);if(ca===void 0)break;ve.set(rt,ca),rt=ca}let sa=z.get(rt);sa&&J.set(rt,sa);let{pruned:cn}=await M.updateRemoteRefs({fs:t,gitdir:d,remote:w,refs:J,symrefs:ve,tags:v,prune:S});S&&(ne.pruned=cn)}else{let{pruned:J}=await M.updateRemoteRefs({fs:t,gitdir:d,remote:w,refs:z,symrefs:O.symrefs,tags:v,prune:S,pruneTags:I});S&&(ne.pruned=J)}if(ne.HEAD=O.symrefs.get("HEAD"),ne.HEAD===void 0){let{oid:J}=M.resolveAgainstMap({ref:"HEAD",map:z});for(let[ve,Ge]of z.entries())if(ve!=="HEAD"&&Ge===J){ne.HEAD=ve;break}}let Yt=N.startsWith("refs/tags")?"tag":"branch";if(ne.FETCH_HEAD={oid:P,description:`${Yt} '${ur(N)}' of ${_}`},n||i){let J=Bp(ne.progress);ii(J,async ve=>{if(i&&await i(ve),n){let Ge=ve.match(/([^:]*).*\((\d+?)\/(\d+?)\)/);Ge&&await n({phase:Ge[1].trim(),loaded:parseInt(Ge[2],10),total:parseInt(Ge[3],10)})}})}let et=Buffer.from(await uo(ne.packfile));if(be.body.error)throw be.body.error;let tt=et.slice(-20).toString("hex"),sn={defaultBranch:ne.HEAD,fetchHead:ne.FETCH_HEAD.oid,fetchHeadDescription:ne.FETCH_HEAD.description};if(ne.headers&&(sn.headers=ne.headers),S&&(sn.pruned=ne.pruned),tt!==""&&!x1(et)){sn.packfile=`objects/pack/pack-${tt}.pack`;let J=B(d,sn.packfile);await t.write(J,et);let ve=rt=>ie({fs:t,cache:e,gitdir:d,oid:rt}),Ge=await $n.fromPack({pack:et,getExternalRefDelta:ve,onProgress:n});await t.write(J.replace(/\.pack$/,".idx"),await Ge.toBuffer())}return sn}async function Pp({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:B(r,".git"),defaultBranch:i="master"}){if(await t.exists(n+"/config"))return;let o=["hooks","info","objects/info","objects/pack","refs/heads","refs/tags"];o=o.map(a=>n+"/"+a);for(let a of o)await t.mkdir(a);await t.write(n+"/config",`[core]
	repositoryformatversion = 0
	filemode = false
	bare = ${e}
`+(e?"":`	logallrefupdates = true
`)+`	symlinks = false
	ignorecase = true
`),await t.write(n+"/HEAD",`ref: refs/heads/${i}
`)}async function S1({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,onPostCheckout:d,dir:l,gitdir:c,url:u,corsProxy:f,ref:h,remote:p,depth:m,since:y,exclude:g,relative:v,singleBranch:E,noCheckout:C,noTags:S,headers:I,nonBlocking:b,batchSize:x=100}){try{if(await Pp({fs:t,gitdir:c}),await kp({fs:t,gitdir:c,remote:p,url:u,force:!1}),f){let T=await ce.get({fs:t,gitdir:c});await T.set("http.corsProxy",f),await ce.save({fs:t,gitdir:c,config:T})}let{defaultBranch:w,fetchHead:_}=await ac({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:c,ref:h,remote:p,corsProxy:f,depth:m,since:y,exclude:g,relative:v,singleBranch:E,headers:I,tags:!S});if(_===null)return;h=h||w,h=h.replace("refs/heads/",""),await oc({fs:t,cache:e,onProgress:n,onPostCheckout:d,dir:l,gitdir:c,ref:h,remote:p,noCheckout:C,nonBlocking:b,batchSize:x})}catch(w){throw await t.rmdir(c,{recursive:!0,maxRetries:10}).catch(()=>{}),w}}async function Np({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPostCheckout:s,dir:d,gitdir:l=B(d,".git"),url:c,corsProxy:u=void 0,ref:f=void 0,remote:h="origin",depth:p=void 0,since:m=void 0,exclude:y=[],relative:g=!1,singleBranch:v=!1,noCheckout:E=!1,noTags:C=!1,headers:S={},cache:I={},nonBlocking:b=!1,batchSize:x=100}){try{k("fs",t),k("http",e),k("gitdir",l),E||k("dir",d),k("url",c);let w=new D(t),_=await U({fsp:w,dotgit:l});return await S1({fs:w,cache:I,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPostCheckout:s,dir:d,gitdir:_,url:c,corsProxy:u,ref:f,remote:h,depth:p,since:m,exclude:y,relative:g,singleBranch:v,noCheckout:E,noTags:C,headers:S,nonBlocking:b,batchSize:x})}catch(w){throw w.caller="git.clone",w}}async function oi({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),message:i,author:o,committer:a,signingKey:s,amend:d=!1,dryRun:l=!1,noUpdateBranch:c=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p,cache:m={}}){try{k("fs",t),d||k("message",i),s&&k("onSign",e);let y=new D(t),g=await U({fsp:y,dotgit:n});return await ti({fs:y,cache:m,onSign:e,gitdir:g,message:i,author:o,committer:a,signingKey:s,amend:d,dryRun:l,noUpdateBranch:c,disallowEmpty:u,ref:f,parent:h,tree:p})}catch(y){throw y.caller="git.commit",y}}async function xo({fs:t,dir:e,gitdir:r=B(e,".git"),fullname:n=!1,test:i=!1}){try{k("fs",t),k("gitdir",r);let o=new D(t),a=await U({fsp:o,dotgit:r});return await Wt({fs:o,gitdir:a,fullname:n,test:i})}catch(o){throw o.caller="git.currentBranch",o}}async function C1({fs:t,gitdir:e,ref:r}){if(r=r.startsWith("refs/heads/")?r:`refs/heads/${r}`,!await M.exists({fs:t,gitdir:e,ref:r}))throw new Q(r);let i=await M.expand({fs:t,gitdir:e,ref:r}),o=await Wt({fs:t,gitdir:e,fullname:!0});if(i===o){let d=await M.resolve({fs:t,gitdir:e,ref:i});await M.writeRef({fs:t,gitdir:e,ref:"HEAD",value:d})}await M.deleteRef({fs:t,gitdir:e,ref:i});let a=ur(r),s=await ce.get({fs:t,gitdir:e});await s.deleteSection("branch",a),await ce.save({fs:t,gitdir:e,config:s})}async function ai({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n}){try{k("fs",t),k("ref",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await C1({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteBranch",i}}async function _o({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n}){try{k("fs",t),k("ref",n);let i=new D(t),o=await U({fsp:i,dotgit:r});await M.deleteRef({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteRef",i}}async function T1({fs:t,gitdir:e,remote:r}){let n=await ce.get({fs:t,gitdir:e});await n.deleteSection("remote",r),await ce.save({fs:t,gitdir:e,config:n})}async function Eo({fs:t,dir:e,gitdir:r=B(e,".git"),remote:n}){try{k("fs",t),k("remote",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await T1({fs:i,gitdir:o,remote:n})}catch(i){throw i.caller="git.deleteRemote",i}}async function A1({fs:t,gitdir:e,ref:r}){r=r.startsWith("refs/tags/")?r:`refs/tags/${r}`,await M.deleteRef({fs:t,gitdir:e,ref:r})}async function Fp({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n}){try{k("fs",t),k("ref",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await A1({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteTag",i}}async function I1({fs:t,gitdir:e,oid:r}){let n=r.slice(0,2);return(await t.readdir(`${e}/objects/${n}`)).map(o=>`${n}${o}`).filter(o=>o.startsWith(r))}async function R1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i}){let o=[],a=await t.readdir(B(r,"objects/pack"));a=a.filter(s=>s.endsWith(".idx"));for(let s of a){let d=`${r}/objects/pack/${s}`,l=await ic({fs:t,cache:e,filename:d,getExternalRefDelta:i});if(l.error)throw new G(l.error);for(let c of l.offsets.keys())c.startsWith(n)&&o.push(c)}return o}async function O1({fs:t,cache:e,gitdir:r,oid:n}){let i=s=>ie({fs:t,cache:e,gitdir:r,oid:s}),o=await I1({fs:t,gitdir:r,oid:n}),a=await R1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i});for(let s of a)o.indexOf(s)===-1&&o.push(s);if(o.length===1)return o[0];throw o.length>1?new Mn("oids",n,o):new Q(`an object matching "${n}"`)}async function $p({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,cache:i={}}){try{k("fs",t),k("gitdir",r),k("oid",n);let o=new D(t),a=await U({fsp:o,dotgit:r});return await O1({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.expandOid",o}}async function Mp({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n}){try{k("fs",t),k("gitdir",r),k("ref",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await M.expand({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.expandRef",i}}async function sc({fs:t,cache:e,gitdir:r,oids:n}){let i={},o=n.length,a=new Set,s=new Map,d=await qt.read({fs:t,gitdir:r}),l=async f=>{if(s.has(f))return s.get(f);let{object:h,type:p}=await ie({fs:t,cache:e,gitdir:r,oid:f});if(p!=="commit")throw new Ee(f,p,"commit");let m=Pe.from(h),{parent:y}=m.parseHeaders(),g=d.has(f)?[]:y;return s.set(f,g),g},c=n.map((f,h)=>({index:h,oid:f}));for(;c.length;){for(let{oid:h,index:p}of c)await l(h),i[h]||(i[h]=new Set),i[h].add(p),i[h].size===o&&a.add(h);let f=new Map;for(let{oid:h,index:p}of c)if(!a.has(h))for(let m of await l(h))(!i[m]||!i[m].has(p))&&f.set(m+":"+p,{oid:m,index:p});c=Array.from(f.values())}if(a.size<2)return[...a];let u=new Set;for(let f of a){let h=[...await l(f)],p=new Set;for(;h.length;){let m=h.pop();p.has(m)||(p.add(m),a.has(m)?u.add(m):h.push(...await l(m)))}}return[...a].filter(f=>!u.has(f))}async function Lp({fs:t,cache:e,dir:r,gitdir:n,ours:i,theirs:o,fastForward:a=!0,fastForwardOnly:s=!1,dryRun:d=!1,noUpdateBranch:l=!1,abortOnConflict:c=!0,message:u,author:f,committer:h,signingKey:p,onSign:m,mergeDriver:y,allowUnrelatedHistories:g=!1}){i===void 0&&(i=await Wt({fs:t,gitdir:n,fullname:!0})),i=await M.expand({fs:t,gitdir:n,ref:i}),o=await M.expand({fs:t,gitdir:n,ref:o});let v=await M.resolve({fs:t,gitdir:n,ref:i}),E=await M.resolve({fs:t,gitdir:n,ref:o}),C=await sc({fs:t,cache:e,gitdir:n,oids:[v,E]});if(C.length!==1)if(C.length===0&&g)C.push("4b825dc642cb6eb9a060e54bf8d69288fbee4904");else throw new Xr;let S=C[0];if(S===E)return{oid:v,alreadyMerged:!0};if(a&&S===v)return!d&&!l&&await M.writeRef({fs:t,gitdir:n,ref:i,value:E}),{oid:E,fastForward:!0};{if(s)throw new jn;let I=await ue.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async x=>Tp({fs:t,cache:e,dir:r,gitdir:n,index:x,ourOid:v,theirOid:E,baseOid:S,ourName:ur(i),baseName:"base",theirName:ur(o),dryRun:d,abortOnConflict:c,mergeDriver:y}));if(I instanceof mr)throw I;return u||(u=`Merge branch '${ur(o)}' into ${ur(i)}`),{oid:await ti({fs:t,cache:e,gitdir:n,message:u,ref:i,tree:I,parent:[v,E],author:f,committer:h,signingKey:p,onSign:m,dryRun:d,noUpdateBranch:l}),tree:I,mergeCommit:!0}}}async function Dp({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,dir:d,gitdir:l,ref:c,url:u,remote:f,remoteRef:h,prune:p,pruneTags:m,fastForward:y,fastForwardOnly:g,corsProxy:v,singleBranch:E,headers:C,author:S,committer:I,signingKey:b}){try{if(!c){let _=await Wt({fs:t,gitdir:l});if(!_)throw new Oe("ref");c=_}let{fetchHead:x,fetchHeadDescription:w}=await ac({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:l,corsProxy:v,ref:c,url:u,remote:f,remoteRef:h,singleBranch:E,headers:C,prune:p,pruneTags:m});await Lp({fs:t,cache:e,gitdir:l,ours:c,theirs:x,fastForward:y,fastForwardOnly:g,message:`Merge ${w}`,author:S,committer:I,signingKey:b,dryRun:!1,noUpdateBranch:!1}),await oc({fs:t,cache:e,onProgress:n,dir:d,gitdir:l,ref:c,remote:f,noCheckout:!1})}catch(x){throw x.caller="git.pull",x}}async function Hp({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:d=B(s,".git"),ref:l,url:c,remote:u,remoteRef:f,corsProxy:h,singleBranch:p,headers:m={},cache:y={}}){try{k("fs",t),k("http",e),k("gitdir",d);let g={name:"",email:"",timestamp:Date.now(),timezoneOffset:0},v=new D(t),E=await U({fsp:v,dotgit:d});return await Dp({fs:v,cache:y,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:E,ref:l,url:c,remote:u,remoteRef:f,fastForwardOnly:!0,corsProxy:h,singleBranch:p,headers:m,author:g,committer:g})}catch(g){throw g.caller="git.fastForward",g}}async function Up({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:d=B(s,".git"),ref:l,remote:c,remoteRef:u,url:f,corsProxy:h,depth:p=null,since:m=null,exclude:y=[],relative:g=!1,tags:v=!1,singleBranch:E=!1,headers:C={},prune:S=!1,pruneTags:I=!1,cache:b={}}){try{k("fs",t),k("http",e),k("gitdir",d);let x=new D(t),w=await U({fsp:x,dotgit:d});return await ac({fs:x,cache:b,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,gitdir:w,ref:l,remote:c,remoteRef:u,url:f,corsProxy:h,depth:p,since:m,exclude:y,relative:g,tags:v,singleBranch:E,headers:C,prune:S,pruneTags:I})}catch(x){throw x.caller="git.fetch",x}}async function Gp({fs:t,dir:e,gitdir:r=B(e,".git"),oids:n,cache:i={}}){try{k("fs",t),k("gitdir",r),k("oids",n);let o=new D(t),a=await U({fsp:o,dotgit:r});return await sc({fs:o,cache:i,gitdir:a,oids:n})}catch(o){throw o.caller="git.findMergeBase",o}}async function zp({fs:t,filepath:e}){if(await t.exists(B(e,".git")))return e;{let r=pr(e);if(r===e)throw new Q(`git root for ${e}`);return zp({fs:t,filepath:r})}}async function jp({fs:t,filepath:e}){try{return k("fs",t),k("filepath",e),await zp({fs:new D(t),filepath:e})}catch(r){throw r.caller="git.findRoot",r}}async function si({fs:t,dir:e,gitdir:r=B(e,".git"),path:n}){try{k("fs",t),k("gitdir",r),k("path",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await Jn({fs:i,gitdir:o,path:n})}catch(i){throw i.caller="git.getConfig",i}}async function B1({fs:t,gitdir:e,path:r}){return(await ce.get({fs:t,gitdir:e})).getall(r)}async function qp({fs:t,dir:e,gitdir:r=B(e,".git"),path:n}){try{k("fs",t),k("gitdir",r),k("path",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await B1({fs:i,gitdir:o,path:n})}catch(i){throw i.caller="git.getConfigAll",i}}function Jh(t,e,r){let n=e.split("/"),i=n.pop();if(i==="__proto__"||n.includes("__proto__"))return;let o=t;for(let a of n)Object.prototype.hasOwnProperty.call(o,a)||(o[a]={}),o=o[a];o[i]=r}async function Wp({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1}){try{k("http",t),k("url",o);let l=await rn.getRemoteHelperFor({url:o}).discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:1}),c={capabilities:[...l.capabilities]};for(let[u,f]of l.refs)Jh(c,u,f);for(let[u,f]of l.symrefs)Jh(c,u,f);return c}catch(d){throw d.caller="git.getRemoteInfo",d}}function Zp(t,e,r,n){let i=[];for(let[o,a]of t.refs){if(e&&!o.startsWith(e))continue;if(o.endsWith("^{}")){if(n){let d=o.replace("^{}",""),l=i[i.length-1],c=(l==null?void 0:l.ref)===d?l:i.find(u=>u.ref===d);c!==void 0&&(c.peeled=a)}continue}let s={ref:o,oid:a};r&&t.symrefs.has(o)&&(s.target=t.symrefs.get(o)),i.push(s)}return i}async function Vp({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1,protocolVersion:d=2}){try{k("http",t),k("url",o);let c=await rn.getRemoteHelperFor({url:o}).discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:d});if(c.protocolVersion===2)return{protocolVersion:c.protocolVersion,capabilities:c.capabilities2};let u={};for(let f of c.capabilities){let[h,p]=f.split("=");p?u[h]=p:u[h]=!0}return{protocolVersion:1,capabilities:u,refs:Zp(c,void 0,!0,!0)}}catch(l){throw l.caller="git.getRemoteInfo2",l}}async function P1({type:t,object:e,format:r="content",oid:n=void 0}){return r!=="deflated"&&(r!=="wrapped"&&(e=Ut.wrap({type:t,object:e})),n=await gt(e)),{oid:n,object:e}}async function Kp({object:t}){try{k("object",t),typeof t=="string"?t=Buffer.from(t,"utf8"):t instanceof Uint8Array||(t=new Uint8Array(t));let e="blob",{oid:r,object:n}=await P1({type:e,format:"content",object:t});return{oid:r,type:e,object:n,format:"wrapped"}}catch(e){throw e.caller="git.hashBlob",e}}async function N1({fs:t,cache:e,onProgress:r,dir:n,gitdir:i,filepath:o}){try{o=B(n,o);let a=await t.read(o),s=l=>ie({fs:t,cache:e,gitdir:i,oid:l}),d=await $n.fromPack({pack:a,getExternalRefDelta:s,onProgress:r});return await t.write(o.replace(/\.pack$/,".idx"),await d.toBuffer()),{oids:[...d.hashes]}}catch(a){throw a.caller="git.indexPack",a}}async function Yp({fs:t,onProgress:e,dir:r,gitdir:n=B(r,".git"),filepath:i,cache:o={}}){try{k("fs",t),k("dir",r),k("gitdir",r),k("filepath",i);let a=new D(t),s=await U({fsp:a,dotgit:n});return await N1({fs:a,cache:o,onProgress:e,dir:r,gitdir:s,filepath:i})}catch(a){throw a.caller="git.indexPack",a}}async function ko({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:B(r,".git"),defaultBranch:i="master"}){try{k("fs",t),k("gitdir",n),e||k("dir",r);let o=new D(t),a=await U({fsp:o,dotgit:n});return await Pp({fs:o,bare:e,dir:r,gitdir:a,defaultBranch:i})}catch(o){throw o.caller="git.init",o}}async function Xp({fs:t,cache:e,gitdir:r,oid:n,ancestor:i,depth:o}){let a=await qt.read({fs:t,gitdir:r});if(!n)throw new Oe("oid");if(!i)throw new Oe("ancestor");if(n===i)return!1;let s=[n],d=new Set,l=0;for(;s.length;){if(l++===o)throw new Wn(o);let c=s.shift(),{type:u,object:f}=await ie({fs:t,cache:e,gitdir:r,oid:c});if(u!=="commit")throw new Ee(c,u,"commit");let h=Pe.from(f).parse();for(let p of h.parent)if(p===i)return!0;if(!a.has(c))for(let p of h.parent)d.has(p)||(s.push(p),d.add(p))}return!1}async function Jp({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,ancestor:i,depth:o=-1,cache:a={}}){try{k("fs",t),k("gitdir",r),k("oid",n),k("ancestor",i);let s=new D(t),d=await U({fsp:s,dotgit:r});return await Xp({fs:s,cache:a,gitdir:d,oid:n,ancestor:i,depth:o})}catch(s){throw s.caller="git.isDescendent",s}}async function So({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n}){try{k("fs",t),k("dir",e),k("gitdir",r),k("filepath",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return zt.isIgnored({fs:i,dir:e,gitdir:o,filepath:n})}catch(i){throw i.caller="git.isIgnored",i}}async function ci({fs:t,dir:e,gitdir:r=B(e,".git"),remote:n}){try{k("fs",t),k("gitdir",r);let i=new D(t),o=await U({fsp:i,dotgit:r});return M.listBranches({fs:i,gitdir:o,remote:n})}catch(i){throw i.caller="git.listBranches",i}}async function F1({fs:t,gitdir:e,ref:r,cache:n}){if(r){let i=await M.resolve({gitdir:e,fs:t,ref:r}),o=[];return await Qp({fs:t,cache:n,gitdir:e,oid:i,filenames:o,prefix:""}),o}else return ue.acquire({fs:t,gitdir:e,cache:n},async function(i){return i.entries.map(o=>o.path)})}async function Qp({fs:t,cache:e,gitdir:r,oid:n,filenames:i,prefix:o}){let{tree:a}=await on({fs:t,cache:e,gitdir:r,oid:n});for(let s of a)s.type==="tree"?await Qp({fs:t,cache:e,gitdir:r,oid:s.oid,filenames:i,prefix:B(o,s.path)}):i.push(B(o,s.path))}async function Co({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,cache:i={}}){try{k("fs",t),k("gitdir",r);let o=new D(t),a=await U({fsp:o,dotgit:r});return await F1({fs:o,cache:i,gitdir:a,ref:n})}catch(o){throw o.caller="git.listFiles",o}}async function $1({fs:t,cache:e,gitdir:r,ref:n}){let i;try{i=await M.resolve({gitdir:r,fs:t,ref:n})}catch(s){if(s instanceof Q)return[]}return(await on({fs:t,cache:e,gitdir:r,oid:i})).tree.map(s=>({target:s.path,note:s.oid}))}async function em({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n="refs/notes/commits",cache:i={}}){try{k("fs",t),k("gitdir",r),k("ref",n);let o=new D(t),a=await U({fsp:o,dotgit:r});return await $1({fs:o,cache:i,gitdir:a,ref:n})}catch(o){throw o.caller="git.listNotes",o}}async function tm({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n}){try{k("fs",t),k("gitdir",r);let i=new D(t),o=await U({fsp:i,dotgit:r});return M.listRefs({fs:i,gitdir:o,filepath:n})}catch(i){throw i.caller="git.listRefs",i}}async function M1({fs:t,gitdir:e}){let r=await ce.get({fs:t,gitdir:e}),n=await r.getSubsections("remote");return Promise.all(n.map(async o=>{let a=await r.get(`remote.${o}.url`);return{remote:o,url:a}}))}async function To({fs:t,dir:e,gitdir:r=B(e,".git")}){try{k("fs",t),k("gitdir",r);let n=new D(t),i=await U({fsp:n,dotgit:r});return await M1({fs:n,gitdir:i})}catch(n){throw n.caller="git.listRemotes",n}}async function L1(t){let e=se.streamReader(t),r=[],n;for(;n=await e(),n!==!0;){if(n===null)continue;n=n.toString("utf8").replace(/\n$/,"");let[i,o,...a]=n.split(" "),s={ref:o,oid:i};for(let d of a){let[l,c]=d.split(":");l==="symref-target"?s.target=c:l==="peeled"&&(s.peeled=c)}r.push(s)}return r}async function D1({prefix:t,symrefs:e,peelTags:r}){let n=[];return n.push(se.encode(`command=ls-refs
`)),n.push(se.encode(`agent=${vo.agent}
`)),(r||e||t)&&n.push(se.delim()),r&&n.push(se.encode("peel")),e&&n.push(se.encode("symrefs")),t&&n.push(se.encode(`ref-prefix ${t}`)),n.push(se.flush()),n}async function rm({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1,protocolVersion:d=2,prefix:l,symrefs:c,peelTags:u}){try{k("http",t),k("url",o);let f=await tn.discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:d});if(f.protocolVersion===1)return Zp(f,l,c,u);let h=await D1({prefix:l,symrefs:c,peelTags:u}),p=await tn.connect({http:t,auth:f.auth,headers:a,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,body:h});return L1(p.body)}catch(f){throw f.caller="git.listServerRefs",f}}async function Ao({fs:t,dir:e,gitdir:r=B(e,".git")}){try{k("fs",t),k("gitdir",r);let n=new D(t),i=await U({fsp:n,dotgit:r});return M.listTags({fs:n,gitdir:i})}catch(n){throw n.caller="git.listTags",n}}function H1(t,e){return t.committer.timestamp-e.committer.timestamp}var U1="e69de29bb2d1d6434b8b29ae775ad8c2e48c5391";async function Qh({fs:t,cache:e,gitdir:r,oid:n,fileId:i}){if(i===U1)return;let o=n,a,s=await en({fs:t,cache:e,gitdir:r,oid:n}),d=s.tree;return i===s.oid?a=s.path:(a=await nm({fs:t,cache:e,gitdir:r,tree:d,fileId:i,oid:o}),Array.isArray(a)&&(a.length===0?a=void 0:a.length===1&&(a=a[0]))),a}async function nm({fs:t,cache:e,gitdir:r,tree:n,fileId:i,oid:o,filepaths:a=[],parentPath:s=""}){let d=n.entries().map(function(l){let c;return l.oid===i?(c=B(s,l.path),a.push(c)):l.type==="tree"&&(c=ie({fs:t,cache:e,gitdir:r,oid:l.oid}).then(function({object:u}){return nm({fs:t,cache:e,gitdir:r,tree:Be.from(u),fileId:i,oid:o,filepaths:a,parentPath:B(s,l.path)})})),c});return await Promise.all(d),a}async function G1({fs:t,cache:e,gitdir:r,filepath:n,ref:i,depth:o,since:a,force:s,follow:d,includeChanges:l}){let c=typeof a>"u"?void 0:Math.floor(a.valueOf()/1e3),u=[],f=await qt.read({fs:t,gitdir:r}),h=await M.resolve({fs:t,gitdir:r,ref:i}),p=[await mt({fs:t,cache:e,gitdir:r,oid:h})],m,y,g,v;function E(C){v&&n&&u.push(C)}for(;p.length>0;){let C=p.pop();if(c!==void 0&&C.commit.committer.timestamp<=c)break;if(n){let S;try{S=await xp({fs:t,cache:e,gitdir:r,oid:C.commit.tree,filepath:n}),g&&(m!==S.oid||y!==S.mode)&&u.push(g),m=S.oid,y=S.mode,g=C,v=!0}catch(I){if(I instanceof Q){let b=d&&m;if(b&&(b=await Qh({fs:t,cache:e,gitdir:r,oid:C.commit.tree,fileId:m}),b))if(Array.isArray(b)){if(g){let x=await Qh({fs:t,cache:e,gitdir:r,oid:g.commit.tree,fileId:m});if(Array.isArray(x))if(b=b.filter(w=>x.indexOf(w)===-1),b.length===1)b=b[0],n=b,g&&u.push(g);else{b=!1,g&&u.push(g);break}}}else n=b,g&&u.push(g);if(!b){if(v&&m&&(u.push(g),!s))break;if(!s&&!d)throw I}g=C,v=!1}else throw I}}else u.push(C);if(o!==void 0&&u.length===o){E(C);break}if(!f.has(C.oid))for(let S of C.commit.parent){let I=await mt({fs:t,cache:e,gitdir:r,oid:S});p.map(b=>b.oid).includes(I.oid)||p.push(I)}p.length===0&&E(C),p.sort((S,I)=>H1(S.commit,I.commit))}if(l)for(let C of u)C.commit.changes=await z1({fs:t,cache:e,gitdir:r,commit:C,shallow:f.has(C.oid)});return u}async function z1({fs:t,cache:e,gitdir:r,commit:n,shallow:i}){let o=i||!n.commit.parent[0]?"4b825dc642cb6eb9a060e54bf8d69288fbee4904":n.commit.parent[0];return Ct({fs:t,cache:e,gitdir:r,trees:[ye({ref:n.oid}),ye({ref:o})],map:async(a,[s,d])=>{let[l,c]=await Promise.all([s&&s.type(),d&&d.type()]);if(l==="tree")return c&&c!=="tree"?[null,await d.oid(),a]:void 0;if(c==="tree")return l?[await s.oid(),null,a]:void 0;let[u,f]=await Promise.all([s?s.oid():null,d?d.oid():null]);if(u!==f)return[u,f,a]}})}async function Io({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,ref:i="HEAD",depth:o,since:a,force:s,follow:d,includeChanges:l=!1,cache:c={}}){try{k("fs",t),k("gitdir",r),k("ref",i);let u=new D(t),f=await U({fsp:u,dotgit:r});return await G1({fs:u,cache:c,gitdir:f,filepath:n,ref:i,depth:o,since:a,force:s,follow:d,includeChanges:l})}catch(u){throw u.caller="git.log",u}}async function im({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),ours:i,theirs:o,fastForward:a=!0,fastForwardOnly:s=!1,dryRun:d=!1,noUpdateBranch:l=!1,abortOnConflict:c=!0,message:u,author:f,committer:h,signingKey:p,cache:m={},mergeDriver:y,allowUnrelatedHistories:g=!1}){try{k("fs",t),p&&k("onSign",e);let v=new D(t),E=await U({fsp:v,dotgit:n}),C=await jt({fs:v,gitdir:E,author:f});if(!C&&(!s||!a))throw new _e("author");let S=await yr({fs:v,gitdir:E,author:C,committer:h});if(!S&&(!s||!a))throw new _e("committer");return await Lp({fs:v,cache:m,dir:r,gitdir:E,ours:i,theirs:o,fastForward:a,fastForwardOnly:s,dryRun:d,noUpdateBranch:l,abortOnConflict:c,message:u,author:C,committer:S,signingKey:p,onSign:e,mergeDriver:y,allowUnrelatedHistories:g})}catch(v){throw v.caller="git.merge",v}}var j1={commit:16,tree:32,blob:48,tag:64,ofs_delta:96,ref_delta:112};async function om({fs:t,cache:e,dir:r,gitdir:n=B(r,".git"),oids:i}){let o=new nc.default,a=[];function s(c,u){let f=Buffer.from(c,u);a.push(f),o.update(f)}async function d({stype:c,object:u}){let f=j1[c],h=u.length,p=h>15?128:0,m=h&15;h=h>>>4;let y=(p|f|m).toString(16);for(s(y,"hex");p;)p=h>127?128:0,y=p|h&127,s(rc(2,y),"hex"),h=h>>>7;s(Buffer.from(await gp(u)))}s("PACK"),s("00000002","hex"),s(rc(8,i.length),"hex");for(let c of i){let{type:u,object:f}=await ie({fs:t,cache:e,gitdir:n,oid:c});await d({write:s,object:f,stype:u})}let l=o.digest();return a.push(l),a}async function q1({fs:t,cache:e,gitdir:r,oids:n,write:i}){let o=await om({fs:t,cache:e,gitdir:r,oids:n}),a=Buffer.from(await uo(o)),d=`pack-${a.slice(-20).toString("hex")}.pack`;return i?(await t.write(B(r,`objects/pack/${d}`),a),{filename:d}):{filename:d,packfile:new Uint8Array(a)}}async function am({fs:t,dir:e,gitdir:r=B(e,".git"),oids:n,write:i=!1,cache:o={}}){try{k("fs",t),k("gitdir",r),k("oids",n);let a=new D(t),s=await U({fsp:a,dotgit:r});return await q1({fs:a,cache:o,gitdir:s,oids:n,write:i})}catch(a){throw a.caller="git.packObjects",a}}async function Ro({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:d=B(s,".git"),ref:l,url:c,remote:u,remoteRef:f,prune:h=!1,pruneTags:p=!1,fastForward:m=!0,fastForwardOnly:y=!1,corsProxy:g,singleBranch:v,headers:E={},author:C,committer:S,signingKey:I,cache:b={}}){try{k("fs",t),k("gitdir",d);let x=new D(t),w=await U({fsp:x,dotgit:d}),_=await jt({fs:x,gitdir:w,author:C});if(!_)throw new _e("author");let T=await yr({fs:x,gitdir:w,author:_,committer:S});if(!T)throw new _e("committer");return await Dp({fs:x,cache:b,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:w,ref:l,url:c,remote:u,remoteRef:f,fastForward:m,fastForwardOnly:y,corsProxy:g,singleBranch:v,headers:E,author:_,committer:T,signingKey:I,prune:h,pruneTags:p})}catch(x){throw x.caller="git.pull",x}}async function W1({fs:t,cache:e,dir:r,gitdir:n=B(r,".git"),start:i,finish:o}){let a=await qt.read({fs:t,gitdir:n}),s=new Set,d=new Set;for(let u of i)s.add(await M.resolve({fs:t,gitdir:n,ref:u}));for(let u of o)try{let f=await M.resolve({fs:t,gitdir:n,ref:u});d.add(f)}catch{}let l=new Set;async function c(u){l.add(u);let{type:f,object:h}=await ie({fs:t,cache:e,gitdir:n,oid:u});if(f==="tag"){let m=He.from(h).headers().object;return c(m)}if(f!=="commit")throw new Ee(u,f,"commit");if(!a.has(u)){let m=Pe.from(h).headers().parent;for(u of m)!d.has(u)&&!l.has(u)&&await c(u)}}for(let u of s)await c(u);return l}async function zs({fs:t,cache:e,dir:r,gitdir:n=B(r,".git"),oids:i}){let o=new Set;async function a(s){if(o.has(s))return;o.add(s);let{type:d,object:l}=await ie({fs:t,cache:e,gitdir:n,oid:s});if(d==="tag"){let u=He.from(l).headers().object;await a(u)}else if(d==="commit"){let u=Pe.from(l).headers().tree;await a(u)}else if(d==="tree"){let c=Be.from(l);for(let u of c)u.type==="blob"&&o.add(u.oid),u.type==="tree"&&await a(u.oid)}}for(let s of i)await a(s);return o}async function Z1(t){let e={},r="",n=se.streamReader(t),i=await n();for(;i!==!0;)i!==null&&(r+=i.toString("utf8")+`
`),i=await n();let o=r.toString("utf8").split(`
`);if(i=o.shift(),!i.startsWith("unpack "))throw new wr('unpack ok" or "unpack [error message]',i);e.ok=i==="unpack ok",e.ok||(e.error=i.slice(7)),e.refs={};for(let a of o){if(a.trim()==="")continue;let s=a.slice(0,2),d=a.slice(3),l=d.indexOf(" ");l===-1&&(l=d.length);let c=d.slice(0,l),u=d.slice(l+1);e.refs[c]={ok:s==="ok",error:u}}return e}async function V1({capabilities:t=[],triplets:e=[]}){let r=[],n=`\0 ${t.join(" ")}`;for(let i of e)r.push(se.encode(`${i.oldoid} ${i.oid} ${i.fullRef}${n}
`)),n="";return r.push(se.flush()),r}async function K1({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,onPrePush:d,gitdir:l,ref:c,remoteRef:u,remote:f,url:h,force:p=!1,delete:m=!1,corsProxy:y,headers:g={},signal:v}){let E=c||await Wt({fs:t,gitdir:l});if(typeof E>"u")throw new Oe("ref");let C=await ce.get({fs:t,gitdir:l});f=f||await C.get(`branch.${E}.pushRemote`)||await C.get("remote.pushDefault")||await C.get(`branch.${E}.remote`)||"origin";let S=h||await C.get(`remote.${f}.pushurl`)||await C.get(`remote.${f}.url`);if(typeof S>"u")throw new Oe("remote OR url");let I=u||await C.get(`branch.${E}.merge`);if(typeof S>"u")throw new Oe("remoteRef");y===void 0&&(y=await C.get("http.corsProxy"));let b=await M.expand({fs:t,gitdir:l,ref:E}),x=m?"0000000000000000000000000000000000000000":await M.resolve({fs:t,gitdir:l,ref:b}),w=rn.getRemoteHelperFor({url:S}),_=await w.discover({http:r,onAuth:fo({config:C,onAuth:o}),onAuthSuccess:a,onAuthFailure:fo({config:C,onAuth:s}),corsProxy:y,service:"git-receive-pack",url:S,headers:g,protocolVersion:1,signal:v}),T=_.auth,A;if(!I)A=b;else try{A=await M.expandAgainstMap({ref:I,map:_.refs})}catch(Z){if(Z instanceof Q)A=I.startsWith("refs/")?I:`refs/heads/${I}`;else throw Z}let O=_.refs.get(A)||"0000000000000000000000000000000000000000";if(d&&!await d({remote:f,url:S,localRef:{ref:m?"(delete)":b,oid:x},remoteRef:{ref:A,oid:O}}))throw new Qr;let L=!_.capabilities.has("no-thin"),z=new Set;if(!m){let Z=[..._.refs.values()],$e=new Set;if(O!=="0000000000000000000000000000000000000000"){let de=[];try{de=await sc({fs:t,cache:e,gitdir:l,oids:[x,O]})}catch{de=[]}for(let be of de)Z.push(be);L&&($e=await zs({fs:t,cache:e,gitdir:l,oids:de}))}if(!Z.includes(x)){let de=await W1({fs:t,cache:e,gitdir:l,start:[x],finish:Z});z=await zs({fs:t,cache:e,gitdir:l,oids:de})}if(L){try{let de=await M.resolve({fs:t,gitdir:l,ref:`refs/remotes/${f}/HEAD`,depth:2}),{oid:be}=await M.resolveAgainstMap({ref:de.replace(`refs/remotes/${f}/`,""),fullref:de,map:_.refs}),ne=[be];for(let Yt of await zs({fs:t,cache:e,gitdir:l,oids:ne}))$e.add(Yt)}catch{}for(let de of $e)z.delete(de)}if(x===O&&(p=!0),!p){if(b.startsWith("refs/tags")&&O!=="0000000000000000000000000000000000000000")throw new Jr("tag-exists");if(x!=="0000000000000000000000000000000000000000"&&O!=="0000000000000000000000000000000000000000"&&!await Xp({fs:t,cache:e,gitdir:l,oid:x,ancestor:O,depth:-1}))throw new Jr("not-fast-forward")}}let P=Op([..._.capabilities],["report-status","side-band-64k",`agent=${vo.agent}`]),N=await V1({capabilities:P,triplets:[{oldoid:O,oid:x,fullRef:A}]}),$=m?[]:await om({fs:t,cache:e,gitdir:l,oids:[...z]}),H=await w.connect({http:r,onProgress:n,corsProxy:y,service:"git-receive-pack",url:S,auth:T,headers:g,body:[...N,...$],signal:v}),{packfile:le,progress:K}=await ho.demux(H.body);if(i){let Z=Bp(K);ii(Z,async $e=>{await i($e)})}let re=await Z1(le);if(H.headers&&(re.headers=H.headers),f&&re.ok&&re.refs[A].ok&&!b.startsWith("refs/tags")){let Z=`refs/remotes/${f}/${A.replace("refs/heads/","")}`;m?await M.deleteRef({fs:t,gitdir:l,ref:Z}):await M.writeRef({fs:t,gitdir:l,ref:Z,value:x})}if(re.ok&&Object.values(re.refs).every(Z=>Z.ok))return re;{let Z=Object.entries(re.refs).filter(([$e,de])=>!de.ok).map(([$e,de])=>`
  - ${$e}: ${de.error}`).join("");throw new qn(Z,re)}}async function Oo({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPrePush:s,dir:d,gitdir:l=B(d,".git"),ref:c,remoteRef:u,remote:f="origin",url:h,force:p=!1,delete:m=!1,corsProxy:y,headers:g={},cache:v={},signal:E}){try{k("fs",t),k("http",e),k("gitdir",l);let C=new D(t),S=await U({fsp:C,dotgit:l});return await K1({fs:C,cache:v,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPrePush:s,gitdir:S,ref:c,remoteRef:u,remote:f,url:h,force:p,delete:m,corsProxy:y,headers:g,signal:E})}catch(C){throw C.caller="git.push",C}}async function sm({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=He.from(o).parse().object,sm({fs:t,cache:e,gitdir:r,oid:n});if(i!=="blob")throw new Ee(n,i,"blob");return{oid:n,blob:new Uint8Array(o)}}async function cm({fs:t,cache:e,gitdir:r,oid:n,filepath:i=void 0}){return i!==void 0&&(n=await yo({fs:t,cache:e,gitdir:r,oid:n,filepath:i})),await sm({fs:t,cache:e,gitdir:r,oid:n})}async function Bo({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,filepath:i,cache:o={}}){try{k("fs",t),k("gitdir",r),k("oid",n);let a=new D(t),s=await U({fsp:a,dotgit:r});return await cm({fs:a,cache:o,gitdir:s,oid:n,filepath:i})}catch(a){throw a.caller="git.readBlob",a}}async function Zt({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,cache:i={}}){try{k("fs",t),k("gitdir",r),k("oid",n);let o=new D(t),a=await U({fsp:o,dotgit:r});return await mt({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.readCommit",o}}async function Y1({fs:t,cache:e,gitdir:r,ref:n="refs/notes/commits",oid:i}){let o=await M.resolve({gitdir:r,fs:t,ref:n}),{blob:a}=await cm({fs:t,cache:e,gitdir:r,oid:o,filepath:i});return a}async function lm({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n="refs/notes/commits",oid:i,cache:o={}}){try{k("fs",t),k("gitdir",r),k("ref",n),k("oid",i);let a=new D(t),s=await U({fsp:a,dotgit:r});return await Y1({fs:a,cache:o,gitdir:s,ref:n,oid:i})}catch(a){throw a.caller="git.readNote",a}}async function dm({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,format:i="parsed",filepath:o=void 0,encoding:a=void 0,cache:s={}}){try{k("fs",t),k("gitdir",r),k("oid",n);let d=new D(t),l=await U({fsp:d,dotgit:r});o!==void 0&&(n=await yo({fs:d,cache:s,gitdir:l,oid:n,filepath:o}));let u=await ie({fs:d,cache:s,gitdir:l,oid:n,format:i==="parsed"?"content":i});if(u.oid=n,i==="parsed")switch(u.format="parsed",u.type){case"commit":u.object=Pe.from(u.object).parse();break;case"tree":u.object=Be.from(u.object).entries();break;case"blob":a?u.object=u.object.toString(a):(u.object=new Uint8Array(u.object),u.format="content");break;case"tag":u.object=He.from(u.object).parse();break;default:throw new Ee(u.oid,u.type,"blob|commit|tag|tree")}else(u.format==="deflated"||u.format==="wrapped")&&(u.type=u.format);return u}catch(d){throw d.caller="git.readObject",d}}async function X1({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n,format:"content"});if(i!=="tag")throw new Ee(n,i,"tag");let a=He.from(o);return{oid:n,tag:a.parse(),payload:a.payload()}}async function um({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,cache:i={}}){try{k("fs",t),k("gitdir",r),k("oid",n);let o=new D(t),a=await U({fsp:o,dotgit:r});return await X1({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.readTag",o}}async function Po({fs:t,dir:e,gitdir:r=B(e,".git"),oid:n,filepath:i=void 0,cache:o={}}){try{k("fs",t),k("gitdir",r),k("oid",n);let a=new D(t),s=await U({fsp:a,dotgit:r});return await on({fs:a,cache:o,gitdir:s,oid:n,filepath:i})}catch(a){throw a.caller="git.readTree",a}}async function No({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,cache:i={}}){try{k("fs",t),k("gitdir",r),k("filepath",n);let o=new D(t),a=await U({fsp:o,dotgit:r});await ue.acquire({fs:o,gitdir:a,cache:i},async function(s){s.delete({filepath:n})})}catch(o){throw o.caller="git.remove",o}}async function J1({fs:t,cache:e,onSign:r,gitdir:n,ref:i="refs/notes/commits",oid:o,author:a,committer:s,signingKey:d}){let l;try{l=await M.resolve({gitdir:n,fs:t,ref:i})}catch(p){if(!(p instanceof Q))throw p}let u=(await on({fs:t,cache:e,gitdir:n,oid:l||"4b825dc642cb6eb9a060e54bf8d69288fbee4904"})).tree;u=u.filter(p=>p.path!==o);let f=await ri({fs:t,gitdir:n,tree:u});return await ti({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tree:f,parent:l&&[l],message:`Note removed by 'isomorphic-git removeNote'
`,author:a,committer:s,signingKey:d})}async function fm({fs:t,onSign:e,dir:r,gitdir:n=B(r,".git"),ref:i="refs/notes/commits",oid:o,author:a,committer:s,signingKey:d,cache:l={}}){try{k("fs",t),k("gitdir",n),k("oid",o);let c=new D(t),u=await U({fsp:c,dotgit:n}),f=await jt({fs:c,gitdir:u,author:a});if(!f)throw new _e("author");let h=await yr({fs:c,gitdir:u,author:f,committer:s});if(!h)throw new _e("committer");return await J1({fs:c,cache:l,onSign:e,gitdir:u,ref:i,oid:o,author:f,committer:h,signingKey:d})}catch(c){throw c.caller="git.removeNote",c}}async function Q1({fs:t,gitdir:e,oldref:r,ref:n,checkout:i=!1}){if(!Kr(n,!0))throw new De(n,fr.default.clean(n));if(!Kr(r,!0))throw new De(r,fr.default.clean(r));let o=`refs/heads/${r}`,a=`refs/heads/${n}`;if(await M.exists({fs:t,gitdir:e,ref:a}))throw new Je("branch",n,!1);let d=await M.resolve({fs:t,gitdir:e,ref:o,depth:1});await M.writeRef({fs:t,gitdir:e,ref:a,value:d}),await M.deleteRef({fs:t,gitdir:e,ref:o});let c=await Wt({fs:t,gitdir:e,fullname:!0})===o;(i||c)&&await M.writeSymbolicRef({fs:t,gitdir:e,ref:"HEAD",value:a})}async function hm({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,oldref:i,checkout:o=!1}){try{k("fs",t),k("gitdir",r),k("ref",n),k("oldref",i);let a=new D(t),s=await U({fsp:a,dotgit:r});return await Q1({fs:a,gitdir:s,ref:n,oldref:i,checkout:o})}catch(a){throw a.caller="git.renameBranch",a}}async function pm({gitdir:t,type:e,object:r}){return gt(Ut.wrap({type:e,object:r}))}async function Fo({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,ref:i,cache:o={}}){try{k("fs",t),k("gitdir",r),k("filepath",n);let a=new D(t),s=await U({fsp:a,dotgit:r}),d,l;try{d=await M.resolve({fs:a,gitdir:s,ref:i||"HEAD"})}catch(f){if(i)throw f}if(d)try{d=await yo({fs:a,cache:o,gitdir:s,oid:d,filepath:n})}catch{d=null}let c={ctime:new Date(0),mtime:new Date(0),dev:0,ino:0,mode:0,uid:0,gid:0,size:0},u=e&&await a.read(B(e,n));u&&(l=await pm({gitdir:s,type:"blob",object:u}),d===l&&(c=await a.lstat(B(e,n)))),await ue.acquire({fs:a,gitdir:s,cache:o},async function(f){f.delete({filepath:n}),d&&f.insert({filepath:n,stats:c,oid:d})})}catch(a){throw a.caller="git.reset",a}}async function vr({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,depth:i}){try{k("fs",t),k("gitdir",r),k("ref",n);let o=new D(t),a=await U({fsp:o,dotgit:r});return await M.resolve({fs:o,gitdir:a,ref:n,depth:i})}catch(o){throw o.caller="git.resolveRef",o}}async function li({fs:t,dir:e,gitdir:r=B(e,".git"),path:n,value:i,append:o=!1}){try{k("fs",t),k("gitdir",r),k("path",n);let a=new D(t),s=await U({fsp:a,dotgit:r}),d=await ce.get({fs:a,gitdir:s});o?await d.append(n,i):await d.set(n,i),await ce.save({fs:a,gitdir:s,config:d})}catch(a){throw a.caller="git.setConfig",a}}async function mm({fs:t,gitdir:e,commit:r}){let n=Pe.from(r).toObject();return await Ne({fs:t,gitdir:e,type:"commit",object:n,format:"content"})}var po=class t{static get timezoneOffsetForRefLogEntry(){let e=new Date().getTimezoneOffset(),r=Math.abs(Math.floor(e/60)),n=Math.abs(e%60).toString().padStart(2,"0");return`${e>0?"-":"+"}${r.toString().padStart(2,"0")}${n}`}static createStashReflogEntry(e,r,n){let i=e.name.replace(/\s/g,""),o="0000000000000000000000000000000000000000",a=Math.floor(Date.now()/1e3),s=t.timezoneOffsetForRefLogEntry;return`${o} ${r} ${i} ${e.email} ${a} ${s}	${n}
`}static getStashReflogEntry(e,r=!1){return e.split(`
`).filter(o=>o).reverse().map((o,a)=>r?`stash@{${a}}: ${o.split("	")[1]}`:o)}},br=class t{constructor({fs:e,dir:r,gitdir:n=B(r,".git")}){Object.assign(this,{fs:e,dir:r,gitdir:n,_author:null})}static get refStash(){return"refs/stash"}static get refLogsStash(){return"logs/refs/stash"}get refStashPath(){return B(this.gitdir,t.refStash)}get refLogsStashPath(){return B(this.gitdir,t.refLogsStash)}async getAuthor(){if(!this._author&&(this._author=await jt({fs:this.fs,gitdir:this.gitdir,author:{}}),!this._author))throw new _e("author");return this._author}async getStashSHA(e,r){return await this.fs.exists(this.refStashPath)?(r||await this.readStashReflogs({parsed:!1}))[e].split(" ")[1]:null}async writeStashCommit({message:e,tree:r,parent:n}){return mm({fs:this.fs,gitdir:this.gitdir,commit:{message:e,tree:r,parent:n,author:await this.getAuthor(),committer:await this.getAuthor()}})}async readStashCommit(e){let r=await this.readStashReflogs({parsed:!1});if(e!==0&&(e<0||e>r.length-1))throw new De(`stash@${e}`,"number that is in range of [0, num of stash pushed]");let n=await this.getStashSHA(e,r);return n?mt({fs:this.fs,cache:{},gitdir:this.gitdir,oid:n}):{}}async writeStashRef(e){return M.writeRef({fs:this.fs,gitdir:this.gitdir,ref:t.refStash,value:e})}async writeStashReflogEntry({stashCommit:e,message:r}){let n=await this.getAuthor(),i=po.createStashReflogEntry(n,e,r),o=this.refLogsStashPath;await we(o,async()=>{let a=await this.fs.exists(o)?await this.fs.read(o,"utf8"):"";await this.fs.write(o,a+i,"utf8")})}async readStashReflogs({parsed:e=!1}){if(!await this.fs.exists(this.refLogsStashPath))return[];let r=await this.fs.read(this.refLogsStashPath,"utf8");return po.getStashReflogEntry(r,e)}};async function gm({fs:t,dir:e,gitdir:r,message:n=""}){let i=new br({fs:t,dir:e,gitdir:r});await i.getAuthor();let o=await Wt({fs:t,gitdir:r,fullname:!1}),a=await M.resolve({fs:t,gitdir:r,ref:"HEAD"}),d=(await Zt({fs:t,dir:e,gitdir:r,oid:a})).commit.message,l=[a],c=null,u=ye({ref:"HEAD"}),f=await Gh({fs:t,dir:e,gitdir:r,treePair:[ye({ref:"HEAD"}),"stage"]});if(f){let y=await i.writeStashCommit({message:`stash-Index: WIP on ${o} - ${new Date().toISOString()}`,tree:f,parent:l});l.push(y),c=f,u=Dt()}let h=await Gh({fs:t,dir:e,gitdir:r,treePair:[u,"workdir"]});if(h){let y=await i.writeStashCommit({message:`stash-WorkDir: WIP on ${o} - ${new Date().toISOString()}`,tree:h,parent:[l[l.length-1]]});l.push(y),c=h}if(!c||!f&&!h)throw new Q("changes, nothing to stash");let p=(n.trim()||`WIP on ${o}`)+`: ${a.substring(0,7)} ${d}`;return{stashCommit:await i.writeStashCommit({message:p,tree:c,parent:l}),stashMsg:p,branch:o,stashMgr:i}}async function e_({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i,stashMsg:o,branch:a,stashMgr:s}=await gm({fs:t,dir:e,gitdir:r,message:n});return await s.writeStashRef(i),await s.writeStashReflogEntry({stashCommit:i,message:o}),await Tt({fs:t,dir:e,gitdir:r,ref:a,track:!1,force:!0}),i}async function t_({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i}=await gm({fs:t,dir:e,gitdir:r,message:n});return i}async function wm({fs:t,dir:e,gitdir:r,refIdx:n=0}){let o=await new br({fs:t,dir:e,gitdir:r}).readStashCommit(n),{parent:a=null}=o.commit?o.commit:{};if(!(!a||!Array.isArray(a)))for(let s=0;s<a.length-1;s++){let l=(await mt({fs:t,cache:{},gitdir:r,oid:a[s+1]})).commit.message.startsWith("stash-Index");await Ap({fs:t,dir:e,gitdir:r,stashCommit:a[s+1],parentCommit:a[s],wasStaged:l})}}async function ym({fs:t,dir:e,gitdir:r,refIdx:n=0}){let i=new br({fs:t,dir:e,gitdir:r});if(!(await i.readStashCommit(n)).commit)return;let a=i.refStashPath;await we(a,async()=>{await t.exists(a)&&await t.rm(a)});let s=await i.readStashReflogs({parsed:!1});if(!s.length)return;s.splice(n,1);let d=i.refLogsStashPath;await we(d,async()=>{if(s.length){await t.write(d,s.reverse().join(`
`)+`
`,"utf8");let l=s[s.length-1].split(" ")[1];await i.writeStashRef(l)}else await t.rm(d)})}async function r_({fs:t,dir:e,gitdir:r}){return new br({fs:t,dir:e,gitdir:r}).readStashReflogs({parsed:!0})}async function n_({fs:t,dir:e,gitdir:r}){let n=new br({fs:t,dir:e,gitdir:r}),i=[n.refStashPath,n.refLogsStashPath];await we(i,async()=>{await Promise.all(i.map(async o=>{if(await t.exists(o))return t.rm(o)}))})}async function i_({fs:t,dir:e,gitdir:r,refIdx:n=0}){await wm({fs:t,dir:e,gitdir:r,refIdx:n}),await ym({fs:t,dir:e,gitdir:r,refIdx:n})}async function Vt({fs:t,dir:e,gitdir:r=B(e,".git"),op:n="push",message:i="",refIdx:o=0}){k("fs",t),k("dir",e),k("gitdir",r),k("op",n);let a={push:e_,apply:wm,drop:ym,list:r_,clear:n_,pop:i_,create:t_},s=["apply","drop","pop"];try{let d=new D(t),l=await U({fsp:d,dotgit:r});["refs","logs","logs/refs"].map(f=>B(l,f)).forEach(async f=>{await d.exists(f)||await d.mkdir(f)});let u=a[n];if(u){if(s.includes(n)&&o<0)throw new De(`stash@${o}`,"number that is in range of [0, num of stash pushed]");return await u({fs:d,dir:e,gitdir:l,message:i,refIdx:o})}throw new Error(`To be implemented: ${n}`)}catch(d){throw d.caller="git.stash",d}}async function bm({fs:t,dir:e,gitdir:r=B(e,".git"),filepath:n,cache:i={},refresh:o=!0}){try{k("fs",t),k("gitdir",r),k("filepath",n);let a=new D(t),s=await U({fsp:a,dotgit:r}),d=await o_({fs:a,cache:i,gitdir:s}),l=await vm({fs:a,cache:i,gitdir:s,tree:d,path:n}),c=await ue.acquire({fs:a,gitdir:s,cache:i},async function(y){for(let g of y)if(g.path===n)return g;return null});if(l===null&&c===null&&await zt.isIgnored({fs:a,gitdir:s,dir:e,filepath:n}))return"ignored";let u=await a.lstat(B(e,n)),f=l!==null,h=c!==null,p=u!==null,m=async()=>{if(h&&!no(c,u))return c.oid;{let g=await(await ce.get({fs:a,gitdir:s})).get("core.autocrlf"),v=await a.read(B(e,n),{autocrlf:g}),E=await pm({gitdir:s,type:"blob",object:v});return o&&h&&c.oid===E&&u.size!==-1&&ue.acquire({fs:a,gitdir:s,cache:i},async function(C){C.insert({filepath:n,stats:u,oid:E})}),E}};if(!f&&!p&&!h)return"absent";if(!f&&!p&&h)return"*absent";if(!f&&p&&!h)return"*added";if(!f&&p&&h)return await m()===c.oid?"added":"*added";if(f&&!p&&!h)return"deleted";if(f&&!p&&h)return l===c.oid,"*deleted";if(f&&p&&!h)return await m()===l?"*undeleted":"*undeletemodified";if(f&&p&&h){let y=await m();return y===l?y===c.oid?"unmodified":"*unmodified":y===c.oid?"modified":"*modified"}}catch(a){throw a.caller="git.status",a}}async function vm({fs:t,cache:e,gitdir:r,tree:n,path:i}){typeof i=="string"&&(i=i.split("/"));let o=i.shift();for(let a of n)if(a.path===o){if(i.length===0)return a.oid;let{type:s,object:d}=await ie({fs:t,cache:e,gitdir:r,oid:a.oid});if(s==="tree"){let l=Be.from(d);return vm({fs:t,cache:e,gitdir:r,tree:l,path:i})}if(s==="blob")throw new Ee(a.oid,s,"blob",i.join("/"))}return null}async function o_({fs:t,cache:e,gitdir:r}){let n;try{n=await M.resolve({fs:t,gitdir:r,ref:"HEAD"})}catch(o){if(o instanceof Q)return[]}let{tree:i}=await on({fs:t,cache:e,gitdir:r,oid:n});return i}async function di({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n="HEAD",filepaths:i=["."],filter:o,cache:a={},ignored:s=!1,refresh:d=!0}){try{k("fs",t),k("gitdir",r),k("ref",n);let l=new D(t),c=await U({fsp:l,dotgit:r});return await Ct({fs:l,cache:a,dir:e,gitdir:c,trees:[ye({ref:n}),nn({refresh:d}),Dt()],map:async function(u,[f,h,p]){if(!f&&!p&&h&&!s&&await zt.isIgnored({fs:l,dir:e,filepath:u})||!i.some(x=>Cp(u,x)))return null;if(o&&!o(u))return;let[m,y,g]=await Promise.all([f&&f.type(),h&&h.type(),p&&p.type()]),v=[m,y,g].includes("blob");if((m==="tree"||m==="special")&&!v)return;if(m==="commit")return null;if((y==="tree"||y==="special")&&!v)return;if(g==="commit")return null;if((g==="tree"||g==="special")&&!v)return;let E=m==="blob"?await f.oid():void 0,C=g==="blob"?await p.oid():void 0,S;m!=="blob"&&y==="blob"&&g!=="blob"?S="42":y==="blob"&&(S=await h.oid());let I=[void 0,E,S,C],b=I.map(x=>I.indexOf(x));return b.shift(),[u,...b]}})}catch(l){throw l.caller="git.statusMatrix",l}}async function $o({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,object:i,force:o=!1}){try{k("fs",t),k("gitdir",r),k("ref",n);let a=new D(t);if(n===void 0)throw new Oe("ref");n=n.startsWith("refs/tags/")?n:`refs/tags/${n}`;let s=await U({fsp:a,dotgit:r}),d=await M.resolve({fs:a,gitdir:s,ref:i||"HEAD"});if(!o&&await M.exists({fs:a,gitdir:s,ref:n}))throw new Je("tag",n);await M.writeRef({fs:a,gitdir:s,ref:n,value:d})}catch(a){throw a.caller="git.tag",a}}async function xm({fs:t,dir:e,gitdir:r=B(e,".git"),cache:n={},filepath:i,oid:o,mode:a,add:s,remove:d,force:l}){try{k("fs",t),k("gitdir",r),k("filepath",i);let c=new D(t),u=await U({fsp:c,dotgit:r});if(d)return await ue.acquire({fs:c,gitdir:u,cache:n},async function(h){if(!l){let p=await c.lstat(B(e,i));if(p){if(p.isDirectory())throw new Gt("directory");return}}h.has({filepath:i})&&h.delete({filepath:i})});let f;if(!o){if(f=await c.lstat(B(e,i)),!f)throw new Q(`file at "${i}" on disk and "remove" not set`);if(f.isDirectory())throw new Gt("directory")}return await ue.acquire({fs:c,gitdir:u,cache:n},async function(h){if(!s&&!h.has({filepath:i}))throw new Q(`file at "${i}" in index and "add" not set`);let p;if(o)p={ctime:new Date(0),mtime:new Date(0),dev:0,ino:0,mode:a,uid:0,gid:0,size:0};else{p=f;let m=p.isSymbolicLink()?await c.readlink(B(e,i)):await c.read(B(e,i));o=await Ne({fs:c,gitdir:u,type:"blob",format:"content",object:m})}return h.insert({filepath:i,oid:o,stats:p}),o})}catch(c){throw c.caller="git.updateIndex",c}}function _m(){try{return vo.version}catch(t){throw t.caller="git.version",t}}async function Mo({fs:t,dir:e,gitdir:r=B(e,".git"),trees:n,map:i,reduce:o,iterate:a,cache:s={}}){try{k("fs",t),k("gitdir",r),k("trees",n);let d=new D(t),l=await U({fsp:d,dotgit:r});return await Ct({fs:d,cache:s,dir:e,gitdir:l,trees:n,map:i,reduce:o,iterate:a})}catch(d){throw d.caller="git.walk",d}}async function Em({fs:t,dir:e,gitdir:r=B(e,".git"),blob:n}){try{k("fs",t),k("gitdir",r),k("blob",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await Ne({fs:i,gitdir:o,type:"blob",object:n,format:"content"})}catch(i){throw i.caller="git.writeBlob",i}}async function km({fs:t,dir:e,gitdir:r=B(e,".git"),commit:n}){try{k("fs",t),k("gitdir",r),k("commit",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await mm({fs:i,gitdir:o,commit:n})}catch(i){throw i.caller="git.writeCommit",i}}async function Sm({fs:t,dir:e,gitdir:r=B(e,".git"),type:n,object:i,format:o="parsed",oid:a,encoding:s=void 0}){try{let d=new D(t),l=await U({fsp:d,dotgit:r});if(o==="parsed"){switch(n){case"commit":i=Pe.from(i).toObject();break;case"tree":i=Be.from(i).toObject();break;case"blob":i=Buffer.from(i,s);break;case"tag":i=He.from(i).toObject();break;default:throw new Ee(a||"",n,"blob|commit|tag|tree")}o="content"}return a=await Ne({fs:d,gitdir:l,type:n,object:i,oid:a,format:o}),a}catch(d){throw d.caller="git.writeObject",d}}async function Lo({fs:t,dir:e,gitdir:r=B(e,".git"),ref:n,value:i,force:o=!1,symbolic:a=!1}){try{k("fs",t),k("gitdir",r),k("ref",n),k("value",i);let s=new D(t);if(!Kr(n,!0))throw new De(n,fr.default.clean(n));let d=await U({fsp:s,dotgit:r});if(!o&&await M.exists({fs:s,gitdir:d,ref:n}))throw new Je("ref",n);a?await M.writeSymbolicRef({fs:s,gitdir:d,ref:n,value:i}):(i=await M.resolve({fs:s,gitdir:d,ref:i}),await M.writeRef({fs:s,gitdir:d,ref:n,value:i}))}catch(s){throw s.caller="git.writeRef",s}}async function a_({fs:t,gitdir:e,tag:r}){let n=He.from(r).toObject();return await Ne({fs:t,gitdir:e,type:"tag",object:n,format:"content"})}async function Cm({fs:t,dir:e,gitdir:r=B(e,".git"),tag:n}){try{k("fs",t),k("gitdir",r),k("tag",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await a_({fs:i,gitdir:o,tag:n})}catch(i){throw i.caller="git.writeTag",i}}async function Tm({fs:t,dir:e,gitdir:r=B(e,".git"),tree:n}){try{k("fs",t),k("gitdir",r),k("tree",n);let i=new D(t),o=await U({fsp:i,dotgit:r});return await ri({fs:i,gitdir:o,tree:n})}catch(i){throw i.caller="git.writeTree",i}}var s_={Errors:fp,STAGE:Dt,TREE:ye,WORKDIR:nn,add:ei,abortMerge:mp,addNote:Ep,addRemote:bo,annotatedTag:Sp,branch:ni,cherryPick:Ip,checkout:Tt,clone:Np,commit:oi,getConfig:si,getConfigAll:qp,setConfig:li,currentBranch:xo,deleteBranch:ai,deleteRef:_o,deleteRemote:Eo,deleteTag:Fp,expandOid:$p,expandRef:Mp,fastForward:Hp,fetch:Up,findMergeBase:Gp,findRoot:jp,getRemoteInfo:Wp,getRemoteInfo2:Vp,hashBlob:Kp,indexPack:Yp,init:ko,isDescendent:Jp,isIgnored:So,listBranches:ci,listFiles:Co,listNotes:em,listRefs:tm,listRemotes:To,listServerRefs:rm,listTags:Ao,log:Io,merge:im,packObjects:am,pull:Ro,push:Oo,readBlob:Bo,readCommit:Zt,readNote:lm,readObject:dm,readTag:um,readTree:Po,remove:No,removeNote:fm,renameBranch:hm,resetIndex:Fo,updateIndex:xm,resolveRef:vr,status:bm,statusMatrix:di,tag:$o,version:_m,walk:Mo,writeBlob:Em,writeCommit:km,writeObject:Sm,writeRef:Lo,writeTag:Cm,writeTree:Tm,stash:Vt},c_=s_;function l_(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function d_(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:l_(t)}async function u_(t,e){let r=d_(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function f_(t){let e=0,r=[];await u_(t,o=>{r.push(o),e+=o.byteLength});let n=new Uint8Array(e),i=0;for(let o of r)n.set(o,i),i+=o.byteLength;return n}function h_(t){if(t[Symbol.asyncIterator])return t;let e=t.getReader();return{next(){return e.read()},return(){return e.releaseLock(),{}},[Symbol.asyncIterator](){return this}}}async function p_({onProgress:t,url:e,method:r="GET",headers:n={},fetchOptions:i={},body:o,signal:a}){o&&(o=await f_(o));let s=await fetch(e,{...i,method:r,headers:n,body:o,signal:a??i.signal}),d=s.body&&s.body.getReader?h_(s.body):[new Uint8Array(await s.arrayBuffer())];n={};for(let[l,c]of s.headers.entries())n[l]=c;return{url:s.url,method:s.method,statusCode:s.status,statusMessage:s.statusText,body:d,headers:n}}var m_={request:p_},cc=m_;function Am(t){let e=new Set;for(let r of String(t??"").split(/[,;\n]/)){let n=r.trim().replace(/^\.\//,"").replace(/\/+$/,"");!n||n===".git"||/[\/\\*?\[\]]/.test(n)||e.add(n)}return[...e]}function Im(t){let e=new Set;for(let r of t){let n=r.split("/")[0];n&&e.add(n)}return[...e]}function Rm(t){let e=new Set([...t.indexTop,...t.headTop]),r=new Set(t.excluded),n=t.rootEntries.filter(o=>r.has(o)&&!e.has(o));if(n.length===0)return;let i=new Set([...t.rootEntries,...e]);for(let o of n)i.delete(o);return i.delete(".git"),[...i]}var Om=()=>"";function Bm(t){Om=t}var Ho="main";function g_(t,e,r){return{staged:r!==0?r!==t:t!==0,unstaged:r===3||r!==2&&e===2||r===t&&e===0}}var ui=class{constructor(e,r){this.warnedAboutMissingProxy=!1;this.dir=e,this.corsProxy=r==null?void 0:r.corsProxy}get fs(){if(!window.fs)throw new Error("window.fs is not defined \u2014 setupGitEnv() must run before any Git operation.");return window.fs}async initRepository(e=Ho){await ko({fs:this.fs,dir:this.dir,defaultBranch:e});let r=await ci({fs:this.fs,dir:this.dir});if(r.includes(e)){await Tt({fs:this.fs,dir:this.dir,ref:e});return}if(r.length===0){await this.createInitialCommit(e);return}r.includes("master")&&(await ni({fs:this.fs,dir:this.dir,ref:e,checkout:!1,force:!0}),await Tt({fs:this.fs,dir:this.dir,ref:e}),await ai({fs:this.fs,dir:this.dir,ref:"master"}))}async createInitialCommit(e=Ho){let r=`${this.dir}/.gitkeep`;await this.fs.promises.writeFile(r,""),await ei({fs:this.fs,dir:this.dir,filepath:".gitkeep"}),await oi({fs:this.fs,dir:this.dir,message:" \u{1F680} Initial commit",author:{name:"Git lens Plugin",email:"plugin@acode.app"}})}async isRepo(){try{return await vr({fs:this.fs,dir:this.dir,ref:"HEAD"}),!0}catch{return!1}}async currentBranch(){return await xo({fs:this.fs,dir:this.dir,fullname:!1})??null}async hasUncommittedChanges(){return(await this.status()).some(r=>!r.isIgnored&&(r.staged||r.unstaged))}async readHeadRaw(){try{let e=await this.fs.promises.readFile(`${this.dir}/.git/HEAD`,{encoding:"utf8"});return typeof e=="string"?e.trim():new TextDecoder().decode(e).trim()}catch{return null}}async listBranches(){return ci({fs:this.fs,dir:this.dir})}async checkoutBranch(e,r){let n={fs:this.fs,dir:this.dir,ref:e,onProgress:r},i;try{i=await this.diffTrees(e,"HEAD")}catch(a){if(a.code!=="NotFoundError")throw a;await Tt(n);return}let o=i.map(a=>a.path);await Tt(o.length>0?{...n,filepaths:o}:{...n,noCheckout:!0}),await this.removeEmptyDirs(i.filter(a=>a.status==="deleted").map(a=>a.path))}async removeEmptyDirs(e){for(let r of e){let n=r.split("/").slice(0,-1);for(;n.length>0;){let i=`${this.dir}/${n.join("/")}`;try{if((await this.fs.promises.readdir(i)).length>0)break;await this.fs.promises.rmdir(i)}catch{}n.pop()}}}async createBranch(e,r=!0){await ni({fs:this.fs,dir:this.dir,ref:e,checkout:r})}async classifyRow(e,r,n,i){if(r===1&&n===1&&i===1)return null;let{staged:o,unstaged:a}=g_(r,n,i),s=await So({fs:this.fs,dir:this.dir,filepath:e});return{filepath:e,head:r,workdir:n,stage:i,key:`${r}-${n}-${i}`,staged:s?!1:o,unstaged:s?!1:a,isIgnored:s}}async status(){let e=await this.scanPaths(),r=await di({fs:this.fs,dir:this.dir,...e?{filepaths:e}:{}}),n=[];for(let[i,o,a,s]of r){let d=await this.classifyRow(i,o,a,s);d&&n.push(d)}return n}async scanPaths(){try{let e=Am(Om());if(e.length===0)return;let r=(await this.fs.promises.readdir(this.dir)).filter(o=>o!==".git");if(!r.some(o=>e.includes(o)))return;let n=Im(await Co({fs:this.fs,dir:this.dir})),i=[];try{let o=await vr({fs:this.fs,dir:this.dir,ref:"HEAD"}),{commit:a}=await Zt({fs:this.fs,dir:this.dir,oid:o}),{tree:s}=await Po({fs:this.fs,dir:this.dir,oid:a.tree});i=s.map(d=>d.path)}catch{}return Rm({rootEntries:r,indexTop:n,headTop:i,excluded:e})}catch(e){console.warn("[GitRepo] scanPaths falhou; usando scan completo",e);return}}async statusOne(e){let n=(await di({fs:this.fs,dir:this.dir,filepaths:[e]}))[0];if(!n)return null;let[,i,o,a]=n;return this.classifyRow(e,i,o,a)}async add(e){await ei({fs:this.fs,dir:this.dir,filepath:e})}async addAll(e){for(let r of e)await this.add(r)}async unstage(e){await Fo({fs:this.fs,dir:this.dir,filepath:e})}async remove(e){await No({fs:this.fs,dir:this.dir,filepath:e})}async discardChanges(e,r){r?await this.fs.promises.unlink(`${this.dir}/${e}`):await Tt({fs:this.fs,dir:this.dir,ref:"HEAD",filepaths:[e],force:!0})}async commit(e,r){return oi({fs:this.fs,dir:this.dir,message:e,author:r})}async log(e){return(await Io({fs:this.fs,dir:this.dir,filepath:e==null?void 0:e.filepath,depth:e==null?void 0:e.depth,ref:e==null?void 0:e.ref})).map(n=>({oid:n.oid,message:n.commit.message,author:{name:n.commit.author.name,email:n.commit.author.email,timestamp:n.commit.author.timestamp},parent:n.commit.parent}))}async lastCommitFor(e){let[r]=await this.log({filepath:e,depth:1});return r??null}async getCommit(e){try{let{commit:r}=await Zt({fs:this.fs,dir:this.dir,oid:e});return{oid:e,message:r.message,author:{name:r.author.name,email:r.author.email,timestamp:r.author.timestamp},parent:r.parent,tree:r.tree}}catch(r){return console.error(`[GitRepo] getCommit("${e}") failed:`,r),null}}async changedFiles(e){let{commit:r}=await Zt({fs:this.fs,dir:this.dir,oid:e});return this.diffTrees(e,r.parent[0])}async diffTrees(e,r){let n=[ye({ref:e})];r&&n.push(ye({ref:r}));let i=[];return await Mo({fs:this.fs,dir:this.dir,trees:n,map:async(o,[a,s])=>{let[d,l]=await Promise.all([a==null?void 0:a.oid(),s==null?void 0:s.oid()]);if(d===l)return null;let[c,u]=await Promise.all([a==null?void 0:a.type(),s==null?void 0:s.type()]),f=c==="blob",h=u==="blob";return o!=="."&&(f||h)&&i.push({path:o,status:h?f?"modified":"deleted":"added"}),!0}}),i.sort((o,a)=>o.path.localeCompare(a.path))}async fileVersions(e,r){let{commit:n}=await Zt({fs:this.fs,dir:this.dir,oid:e}),i=async o=>{if(!o)return null;try{return await this.readBlobAt(o,r)}catch(a){if(a.code==="NotFoundError")return null;throw a}};return{before:await i(n.parent[0]),after:await i(e)}}async readBlobAt(e,r){let{blob:n}=await Bo({fs:this.fs,dir:this.dir,oid:e,filepath:r});return n}async listTags(){let e=await Ao({fs:this.fs,dir:this.dir});return e.length===0?[]:(await Promise.all(e.map(async n=>{try{let i=await vr({fs:this.fs,dir:this.dir,ref:`refs/tags/${n}`});return{name:n,oid:i}}catch(i){return console.warn(`[GitRepo] failed to resolve tag "${n}":`,i),null}}))).filter(n=>n!==null)}async createTag(e){let r=e.ref??"HEAD";if(e.annotated){if(!e.message)throw new Error("Annotated tag requires a message.");await $o({fs:this.fs,dir:this.dir,ref:e.name,object:r,message:e.message,tagger:e.tagger});return}let n=await vr({fs:this.fs,dir:this.dir,ref:r});await Lo({fs:this.fs,dir:this.dir,ref:`refs/tags/${e.name}`,value:n,force:!1})}async deleteTag(e){await _o({fs:this.fs,dir:this.dir,ref:`refs/tags/${e}`})}warnIfNoProxy(e){this.corsProxy||this.warnedAboutMissingProxy||(this.warnedAboutMissingProxy=!0,console.warn(`[GitRepo] ${e}() called without corsProxy configured. Against GitHub/GitLab this usually fails with an opaque CORS error. Configure options.corsProxy in the GitRepo constructor (e.g. via settings).`))}async push(e){this.warnIfNoProxy("push"),await Oo({fs:this.fs,http:cc,dir:this.dir,remote:e.remote??"origin",ref:e.ref,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async pull(e){this.warnIfNoProxy("pull"),await Ro({fs:this.fs,http:cc,dir:this.dir,remote:e.remote??"origin",ref:e.ref,author:e.author,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async getAuthor(){let e=await si({fs:this.fs,dir:this.dir,path:"user.name"}),r=await si({fs:this.fs,dir:this.dir,path:"user.email"});return!e||!r?null:{name:e,email:r}}async setAuthor(e){await li({fs:this.fs,dir:this.dir,path:"user.name",value:e.name}),await li({fs:this.fs,dir:this.dir,path:"user.email",value:e.email})}async deleteBranch(e){await ai({fs:this.fs,dir:this.dir,ref:e})}async listRemotes(){return To({fs:this.fs,dir:this.dir})}async addRemote(e,r){await bo({fs:this.fs,dir:this.dir,remote:e,url:r})}async deleteRemote(e){await Eo({fs:this.fs,dir:this.dir,remote:e})}async listStashes(){let e=await Vt({fs:this.fs,dir:this.dir,op:"list"});return(Array.isArray(e)?e:typeof e=="string"?e.split(`
`).filter(n=>n.trim().length>0):[]).map((n,i)=>({index:i,label:n}))}async stashShowFiles(e){return[]}async stashPush(e){await Vt({fs:this.fs,dir:this.dir,op:"push",message:e})}async stashApply(e){await Vt({fs:this.fs,dir:this.dir,op:"apply",refIdx:e})}async stashPop(e){await Vt({fs:this.fs,dir:this.dir,op:"pop",refIdx:e})}async stashDrop(e){await Vt({fs:this.fs,dir:this.dir,op:"drop",refIdx:e})}};var Y=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`,Pm=Y(`
  <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/>
  <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>
`),Nm=Y(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <path d="M6 9v6"/>
  <path d="M18 9a9 9 0 0 1-9 9"/>
  <circle cx="18" cy="6" r="3"/>
`),Fm=Y(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="2" y1="12" x2="8" y2="12"/>
  <line x1="16" y1="12" x2="22" y2="12"/>
`),$m=Y(`
  <circle cx="12" cy="12" r="10"/>
  <polyline points="12 6 12 12 16 14"/>
`),Mm=Y(`
  <rect x="2" y="4" width="20" height="6" rx="2"/>
  <rect x="2" y="14" width="20" height="6" rx="2"/>
  <line x1="6" y1="7" x2="6.01" y2="7"/>
  <line x1="6" y1="17" x2="6.01" y2="17"/>
`),lk=Y(`
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
`),Lm=Y(`
  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
  <circle cx="12" cy="7" r="4"/>
`),Uo=Y(`
  <path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.24H4a1 1 0 0 0-1 1v5.59a2 2 0 0 0 .59 1.41l9.58 9.59a2 2 0 0 0 2.82 0l4.59-4.59a2 2 0 0 0 .01-2.83Z"/>
  <circle cx="7.5" cy="7.5" r="1.5"/>
`),Dm=Y(`
  <rect x="3" y="4" width="18" height="4" rx="1"/>
  <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/>
  <line x1="10" y1="12" x2="14" y2="12"/>
`),dk=Y(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M6 9v12"/>
  <path d="M18 15V9a9 9 0 0 0-9-9"/>
`),uk=Y(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M13 6h3a2 2 0 0 1 2 2v7"/>
  <line x1="6" y1="9" x2="6" y2="21"/>
`),Hm=Y(`
  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
`),Um=Y(`
  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
  <polyline points="9 12 11 14 15 10"/>
`),fk=Y(`
  <line x1="12" y1="19" x2="12" y2="5"/>
  <polyline points="5 12 12 5 19 12"/>
`),hk=Y(`
  <line x1="12" y1="5" x2="12" y2="19"/>
  <polyline points="19 12 12 19 5 12"/>
`),Gm=Y(`
  <path d="M21.5 2v6h-6"/>
  <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
`),pk=Y(`
  <circle cx="11" cy="11" r="8"/>
  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
`),mk=Y(`
  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
`),gk=Y(`
  <circle cx="12" cy="12" r="3"/>
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
`),Kt=Y(`
  <polyline points="3 6 5 6 21 6"/>
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
`),zm='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',jm='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',fi='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',qm='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',wk=Y(`
  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
  <polyline points="13 2 13 9 20 9"/>
`),yk=Y(`
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
  <polyline points="14 2 14 8 20 8"/>
  <line x1="12" y1="18" x2="12" y2="12"/>
  <line x1="9" y1="15" x2="15" y2="15"/>
`),Wm=Y(`
  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
`),bk=Y(`
  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
`),lc=Y(`
  <polyline points="9 6 15 12 9 18"/>
`),dc=Y(`
  <polyline points="6 9 12 15 18 9"/>
`);var vk=Y(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <circle cx="18" cy="12" r="3"/>
  <path d="M6 9v6"/>
  <path d="M6 12h9"/>
`),xk=Y(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="12" y1="2" x2="12" y2="8"/>
  <line x1="12" y1="16" x2="12" y2="22"/>
`),Zm=Y(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="18" cy="18" r="3"/>
  <path d="M6 9v9"/>
  <path d="M6 12h6a3 3 0 0 1 3 3v3"/>
`),_k=Y(`
  <circle cx="12" cy="12" r="10"/>
  <circle cx="12" cy="12" r="6"/>
  <circle cx="12" cy="12" r="2"/>
`),Vm=Y(`
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
  <path d="M3 3v5h5"/>
  <path d="M12 7v5l4 2"/>
`);var Te=class{constructor(e){this.badgeEl=null;this.isOpen=e.defaultOpen??!0,this.onToggle=e.onToggle,this.highlightOpen=e.highlightOpen??!0,this.element=document.createElement("div"),this.element.className="gl-tile",this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl=document.createElement("button"),this.headerEl.type="button",this.headerEl.className="gl-tile__header",this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.headerEl.setAttribute("aria-controls",`gl-tile-body-${Math.random().toString(36).slice(2,9)}`),this.chevronEl=document.createElement("span"),this.chevronEl.className="gl-tile__chevron",this.chevronEl.innerHTML=this.isOpen?dc:lc,this.iconEl=document.createElement("span"),this.iconEl.className="gl-tile__icon",e.icon?this.iconEl.innerHTML=e.icon:this.iconEl.style.display="none",e.accentColor&&(this.iconEl.style.color=e.accentColor),this.titleEl=document.createElement("span"),this.titleEl.className="gl-tile__title",this.titleEl.textContent=e.title,this.headerEl.append(this.chevronEl,this.iconEl,this.titleEl),e.badge&&this.setBadge(e.badge),this.headerEl.addEventListener("click",()=>this.toggle()),this.bodyEl=document.createElement("div"),this.bodyEl.className="gl-tile__body",this.bodyEl.id=this.headerEl.getAttribute("aria-controls")||void 0,this.bodyEl.style.display=this.isOpen?"":"none",this.element.append(this.headerEl,this.bodyEl)}setIcon(e){e?(this.iconEl.innerHTML=e,this.iconEl.style.display=""):(this.iconEl.innerHTML="",this.iconEl.style.display="none")}setAccentColor(e){this.iconEl.style.color=e??""}setBadge(e,r="default"){var n;e?(this.badgeEl||(this.badgeEl=document.createElement("span"),this.badgeEl.className="gl-tile__badge",this.headerEl.appendChild(this.badgeEl)),this.badgeEl.textContent=e,this.badgeEl.classList.toggle("gl-tile__badge--red",r==="red")):((n=this.badgeEl)==null||n.remove(),this.badgeEl=null)}toggle(e=!this.isOpen){var r;this.isOpen=e,this.render(),(r=this.onToggle)==null||r.call(this,this.isOpen)}setTitle(e){this.titleEl.textContent=e}setContent(e){if(this.bodyEl.innerHTML="",typeof e=="string"){this.bodyEl.textContent=e;return}let r=Array.isArray(e)?e:[e];for(let n of r)this.bodyEl.appendChild(n)}render(){this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.bodyEl.style.display=this.isOpen?"":"none",this.chevronEl.innerHTML=this.isOpen?dc:lc}};function pe(t="Carregando..."){let e=document.createElement("div");e.className="gl-loading";let r=document.createElement("span");r.className="gl-loading__spinner",r.setAttribute("aria-hidden","true"),e.appendChild(r);let n=document.createElement("p");return n.className="gl-loading__text",n.textContent=t,e.appendChild(n),e}var Km={info:"var(--primary-text-color, #ccc)",warning:"var(--git-modified, #e2b93d)",error:"var(--error-text-color, #f44)",success:"var(--git-added, #3c3)",accent:"#fafafa"};function Ym(){let t=document.createElement("div");t.className="gl-statusbar",t.setAttribute("role","status"),t.setAttribute("aria-live","polite");let e=document.createElement("span");e.className="gl-statusbar__text",t.appendChild(e);function r(n,i="info"){e.textContent=n,e.style.color=Km[i]??Km.info}return{element:t,setStatus:r}}function w_(t){if(t&&typeof t=="object"&&"code"in t){let e=t.code;return typeof e=="string"?e:null}return null}function y_(t){return t instanceof Error?t.message:String(t)}var Xm={CheckoutConflictError:()=>({code:"CheckoutConflictError",title:"Mudan\xE7as n\xE3o commitadas",message:"Essa troca de branch sobrescreveria mudan\xE7as que voc\xEA ainda n\xE3o commitou. Fa\xE7a commit ou descarte essas mudan\xE7as antes de trocar."}),NotFoundError:t=>({code:"NotFoundError",title:"N\xE3o encontrado",message:`O Git n\xE3o encontrou algo que precisava (branch, commit ou objeto). ${t}`}),AlreadyExistsError:()=>({code:"AlreadyExistsError",title:"J\xE1 existe",message:"J\xE1 existe uma tag (ou branch) com esse nome. Escolha outro nome ou apague a existente antes de criar de novo."})};function Go(t){let e=y_(t),r=w_(t);return r&&r in Xm?Xm[r](e):{code:r,title:"Erro do Git",message:e}}var b_={success:2500,info:3e3,warning:3500,error:4500},v_={success:zm,info:jm,warning:fi,error:qm},x_=3,wt=null;function __(){return wt!=null&&wt.isConnected?(document.body.lastElementChild!==wt&&document.body.appendChild(wt),wt):(wt=document.createElement("div"),wt.className="gl-toast-stack",document.body.appendChild(wt),wt)}function zo(t,e){let r=e.trim()||"Opera\xE7\xE3o conclu\xEDda",n=__();for(;n.children.length>=x_;){let c=n.firstElementChild;c!=null&&c._dismissTimer&&clearTimeout(c._dismissTimer),c==null||c.remove()}let i=document.createElement("div");i.className=`gl-toast gl-toast--${t}`,i.setAttribute("role",t==="error"?"alert":"status");let o=document.createElement("span");o.className="gl-toast__icon",o.innerHTML=v_[t],o.setAttribute("aria-hidden","true");let a=document.createElement("span");a.className="gl-toast__text",a.textContent=r,i.append(o,a),n.appendChild(i);let s=b_[t],d=!1,l=()=>{if(d)return;d=!0,i.classList.add("gl-toast--leaving");let c=()=>{i.remove(),n.children.length||n.remove()},u=setTimeout(c,400);i.addEventListener("animationend",()=>{clearTimeout(u),c()},{once:!0})};i._dismissTimer=setTimeout(l,s),i.addEventListener("click",()=>{i._dismissTimer&&clearTimeout(i._dismissTimer),l()},{once:!0})}function Ae(t){zo("success",t)}function Jm(t){zo("info",t)}function ke(t){zo("warning",t)}function Qe(t){zo("error",t)}function ae(t,e){let r=Go(t);console.error(`[git] code=${r.code??"desconhecido"}`,{originalError:t,parsedInfo:r});let n=r.title!=="Erro do Git";Qe(n||!e?r.message:e)}var E_=1e5;function k_(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s). A opera\xE7\xE3o pode ter ficado presa numa chamada de arquivo \u2014 tente novamente.`)),e))])}function Qm(t,e,r){let n=0,i={busy:!1},o=()=>{jo(t,e,r,i,()=>n)};if(o(),!r)return()=>{n++};let a=r.store.subscribe(()=>{o()});return()=>{n++,a()}}async function jo(t,e,r,n,i){let o=i();t.setContent(pe("Loading branches..."));let a,s;try{[a,s]=await Promise.all([e.listBranches(),e.currentBranch()])}catch(d){if(o!==i())return;console.error("[BranchTile] falha ao carregar branches:",d),t.setContent(I_(d,()=>jo(t,e,r,n,i)));return}o===i()&&t.setContent(S_(t,e,a,s,r,n,i))}function S_(t,e,r,n,i,o,a){let s=document.createElement("div");if(s.className="gl-branch-tile",s.appendChild(C_(t,e,i,o,a)),r.length===0){let d=document.createElement("p");return d.className="gl-message",d.textContent="No Branch found.",s.appendChild(d),s}return s.appendChild(T_(t,e,r,n,i,o,a)),s}function C_(t,e,r,n,i){let o=document.createElement("div");o.className="gl-branch-create";let a=document.createElement("button");a.type="button",a.className="gl-btn gl-btn--secondary gl-branch-create__toggle",a.textContent="New branch";let s=document.createElement("form");s.className="gl-branch-create__form",s.hidden=!0;let d=document.createElement("input");d.type="text",d.className="gl-branch-create__input",d.placeholder="branch-name",d.autocomplete="off",d.spellcheck=!1;let l=document.createElement("div");l.className="gl-branch-create__actions";let c=document.createElement("button");c.type="submit",c.className="gl-btn gl-btn--primary",c.textContent="Create";let u=document.createElement("button");u.type="button",u.className="gl-btn gl-btn--secondary",u.textContent="Cancel",l.append(c,u),s.append(d,l),o.append(a,s);let f=()=>{a.hidden=!0,s.hidden=!1,d.value="",d.focus()},h=()=>{s.hidden=!0,a.hidden=!1};a.addEventListener("click",f),u.addEventListener("click",h),s.addEventListener("submit",m=>{m.preventDefault();let y=d.value.trim();y&&p(y)});async function p(m){if(n.busy)return;n.busy=!0,d.disabled=!0,c.disabled=!0,u.disabled=!0;let y=c.textContent;c.textContent="Creating...";try{await e.createBranch(m,!0),await(r==null?void 0:r.tick()),r||await jo(t,e,r,n,i)}catch(g){d.disabled=!1,c.disabled=!1,u.disabled=!1,c.textContent=y,ae(g,`N\xE3o foi poss\xEDvel criar a branch "${m}"`)}finally{n.busy=!1}}return o}function T_(t,e,r,n,i,o,a){let s=document.createElement("ul");s.className="gl-branch-list";for(let d of r){let l=d===n,c=document.createElement("li");c.className="gl-branch-item"+(l?" gl-branch-item--current":""),c.setAttribute("role",l?"presentation":"button"),c.tabIndex=l?-1:0;let u=document.createElement("span");u.className="gl-branch-item__dot",u.setAttribute("aria-hidden","true"),c.appendChild(u);let f=document.createElement("span");if(f.className="gl-branch-item__label",f.textContent=d,c.appendChild(f),l){let h=document.createElement("span");h.className="gl-branch-item__badge",h.textContent="current",c.appendChild(h)}else{let h=()=>{A_(t,e,d,c,s,i,o,a)};c.addEventListener("click",h),c.addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),h())})}s.appendChild(c)}return s}async function A_(t,e,r,n,i,o,a,s){if(a.busy)return;a.busy=!0,i.classList.add("gl-branch-list--busy");let d=n.querySelector(".gl-branch-item__label"),l=(d==null?void 0:d.textContent)??r;d&&(d.textContent=`Trocando para ${r}...`);let c=!1;try{await k_(e.checkoutBranch(r,u=>{if(c||!d)return;let f=u.total&&u.total>0?` (${u.loaded}/${u.total})`:"";d.textContent=`Switching to ${r}...${f}`}),E_,`switch to "${r}"`),await(o==null?void 0:o.tick()),o||await jo(t,e,o,a,s)}catch(u){c=!0,n.isConnected&&(i.classList.remove("gl-branch-list--busy"),d!=null&&d.isConnected&&(d.textContent=l)),o==null||o.tick(),ae(u)}finally{a.busy=!1}}function I_(t,e){let r=document.createElement("div");r.className="gl-branch-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Error loading branches: ${i}`,r.appendChild(n);let o=document.createElement("button");return o.type="button",o.className="gl-btn gl-btn--secondary",o.textContent="Try again",o.addEventListener("click",e),r.appendChild(o),r}var eg=new Map([["0-2-0",{symbol:"U",color:"var(--git-untracked)",desc:"Untracked"}],["0-2-2",{symbol:"A",color:"var(--git-added)",desc:"Added"}],["0-2-3",{symbol:"A",color:"var(--git-added)",desc:"Added, with unstaged changes"}],["0-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Added, then deleted from disk"}],["1-2-1",{symbol:"M",color:"var(--git-modified)",desc:"Modified (unstaged)"}],["1-2-2",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged)"}],["1-2-3",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged) with unstaged"}],["1-1-3",{symbol:"M",color:"var(--git-modified)",desc:"Staged change reverted on disk"}],["1-0-1",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (unstaged)"}],["1-0-0",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (staged)"}],["1-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Modified (staged), then deleted from disk"}],["1-1-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file kept on disk)"}],["1-2-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file modified on disk)"}],["default",{symbol:"??",color:"var(--git-ignored)",desc:"Unknown"}]]);function tg(t){return eg.get(t)??eg.get("default")}function R_(t){var e;try{let r=acode.require("helpers");return((e=r==null?void 0:r.getIconForFile)==null?void 0:e.call(r,t))||"icon-file"}catch{return"icon-file"}}function ng(t){let e=t.lastIndexOf("/");return e===-1?{dir:"",base:t}:{dir:t.slice(0,e+1),base:t.slice(e+1)}}async function O_(t,e){var i;if(e.workdir===0){(i=window.toast)==null||i.call(window,"Arquivo removido do working dir \u2014 nada para abrir.",3e3);return}let r;try{r=X.pathToUri(`${t.dir}/${e.filepath}`)}catch(o){console.error("[ChangesTile] falha ao montar URI:",e.filepath,o),ae(o);return}let n=editorManager.getFile(r,"uri");if(n){editorManager.switchFile(n.id);return}try{let o=await acode.fsOperation(r).readFile("utf8"),{base:a}=ng(e.filepath);acode.newEditorFile(a,{uri:r,text:o,render:!0})}catch(o){console.error("[ChangesTile] falha ao abrir arquivo:",e.filepath,o),ae(o)}}function ig(t,e,r,n){let i=new nt([]),o=[],a=0,s={unstaged:d("unstaged","Nenhuma mudan\xE7a no working dir."),staged:d("staged","Nenhum arquivo staged.")};function d(P,N){let $=document.createElement("div");$.className="gl-changes";let H=document.createElement("div");H.className="gl-changes-toolbar";let le=null;P==="unstaged"&&(le=document.createElement("button"),le.type="button",le.className="gl-btn gl-btn--secondary gl-changes-toolbar__stage-all",le.textContent="Add all",le.hidden=!0,le.addEventListener("click",()=>{z(le)}),H.appendChild(le));let K=document.createElement("p");K.className="gl-message",K.textContent=N,K.hidden=!0,K.style.display="none";let re=document.createElement("ul");return re.className="gl-changes-list",re.hidden=!0,re.style.display="none",$.append(H,K,re),{wrapper:$,listEl:re,emptyEl:K,stageAllBtn:le,items:new Map}}function l(P){let N=s[P],$=P==="unstaged"?t:e,H=N.items.size;N.listEl.hidden=H===0,N.listEl.style.display=H===0?"none":"",N.emptyEl.hidden=H!==0,N.emptyEl.style.display=H!==0?"none":"",N.stageAllBtn&&(N.stageAllBtn.hidden=H===0),$.setBadge(H?String(H):null)}function c(P,N){if(!N)return;let $=s[P],H=$.items.get(N.filepath),le=P==="unstaged"?N.unstaged:N.staged;if(H&&(H.remove(),$.items.delete(N.filepath)),le){let K=_(N,P);$.items.set(N.filepath,K),$.listEl.appendChild(K)}l(P)}function u(P,N){let $=s[P],H=$.items.get(N);H&&(H.remove(),$.items.delete(N),l(P))}function f(P){o=P;for(let N of["unstaged","staged"]){let $=s[N];$.listEl.innerHTML="",$.items.clear();for(let H of P){if(!(N==="unstaged"?H.unstaged:H.staged))continue;let K=_(H,N);$.items.set(H.filepath,K),$.listEl.appendChild(K)}l(N)}t.setContent(s.unstaged.wrapper),e.setContent(s.staged.wrapper),i.set(o.filter(N=>N.staged))}function h(P,N){let $=o.findIndex(H=>H.filepath===P);N?$===-1?o.push(N):o[$]=N:$!==-1&&o.splice($,1),N?(c("unstaged",N),c("staged",N)):(u("unstaged",P),u("staged",P)),i.set(o.filter(H=>H.staged))}let p=!1,m=!1,y=!1,g=P=>{for(let N of[s.unstaged,s.staged])N.wrapper.style.opacity=P?"0.5":""},v=async()=>{if(p){m=!0;return}p=!0;let P=++a;y?g(!0):(t.setContent(pe("Loading Changes...")),e.setContent(pe("Loading Staged...")));try{let N=await r.status();if(P!==a)return;f(N),y=!0}catch(N){if(P!==a)return;console.error("[ChangesTile] failed to load status:",N),y=!1;let $=()=>{v()};t.setContent(rg(N,$)),e.setContent(rg(N,$)),t.setBadge(null),e.setBadge(null),i.set([])}finally{p=!1,g(!1),m&&(m=!1,v())}},E=async P=>{let N=a;try{let $=await r.statusOne(P);if(N!==a)return;h(P,$)}catch($){if(N!==a)return;console.error("[ChangesTile] failed to update status of",P,$),ae($)}};v();let C=[];n&&C.push(n.store.subscribe(()=>{v()}));let S=null,I=null,b=P=>{if(!(P!=null&&P.uri))return;let N;try{let $=X.uriToPath(P.uri),H=r.dir.endsWith("/")?r.dir:`${r.dir}/`;if(!$.startsWith(H))return;N=$.slice(H.length)}catch{return}S&&I===N&&clearTimeout(S),I=N,S=setTimeout(()=>{E(N)},900)},x=()=>{try{editorManager.on("save-file",b),C.push(()=>editorManager.off("save-file",b))}catch(P){console.error("[ChangesTile] editorManager indispon\xEDvel ao montar 'save-file', tentando de novo:",P),setTimeout(x,0)}};x();let w=()=>{S&&clearTimeout(S),m=!1,a++,p=!1;for(let P of C)P()};function _(P,N){let{symbol:$,color:H,desc:le}=tg(P.key),{dir:K,base:re}=ng(P.filepath),Z=document.createElement("li");Z.className="gl-changes-item",Z.setAttribute("role","button"),Z.tabIndex=0;let $e=()=>{O_(r,P)};Z.addEventListener("click",$e),Z.addEventListener("keydown",tt=>{(tt.key==="Enter"||tt.key===" ")&&(tt.preventDefault(),$e())});let de=document.createElement("span");de.className=`file-icon gl-changes-item__file-icon ${R_(re)}`,de.setAttribute("aria-hidden","true"),Z.appendChild(de);let be=document.createElement("span");be.className="gl-changes-item__status",be.style.color=H,be.textContent=$,be.title=le,be.setAttribute("aria-hidden","true"),Z.appendChild(be);let ne=document.createElement("span");ne.className="gl-changes-item__path gl-changes-item__path--stacked",ne.title=P.filepath;let Yt=document.createElement("span");if(Yt.className="gl-changes-item__base",Yt.textContent=re,ne.appendChild(Yt),K){let tt=document.createElement("span");tt.className="gl-changes-item__dir",tt.textContent=K.replace(/\/$/,""),ne.appendChild(tt)}Z.appendChild(ne);let et=document.createElement("span");return et.className="gl-changes-item__actions",N==="unstaged"?(et.appendChild(T("+","Add to stage","gl-changes-item__action--stage",()=>{A(P,Z)})),et.appendChild(T(Kt,"Discard changes","gl-changes-item__action--discard",()=>{L(P,Z)},!0))):et.appendChild(T("\u2013","Remove to stage","gl-changes-item__action--unstage",()=>{O(P,Z)})),Z.appendChild(et),Z}function T(P,N,$,H,le=!1){let K=document.createElement("button");return K.type="button",K.className=`gl-changes-item__action ${$}`,le?K.innerHTML=P:K.textContent=P,K.setAttribute("aria-label",N),K.title=N,K.addEventListener("click",re=>{re.stopPropagation(),H()}),K}async function A(P,N){N.classList.add("gl-changes-item--busy");try{P.workdir===0?await r.remove(P.filepath):await r.add(P.filepath),await E(P.filepath)}catch($){N.classList.remove("gl-changes-item--busy"),ae($)}}async function O(P,N){N.classList.add("gl-changes-item--busy");try{await r.unstage(P.filepath),await E(P.filepath)}catch($){N.classList.remove("gl-changes-item--busy"),ae($)}}async function L(P,N){if(confirm(`Discard the changes in "${P.filepath}"?

This cannot be undone.`)){N.classList.add("gl-changes-item--busy");try{await r.discardChanges(P.filepath,P.head===0),await E(P.filepath)}catch(H){N.classList.remove("gl-changes-item--busy"),ae(H)}}}async function z(P){let N=o.filter(H=>H.unstaged);P.disabled=!0;let $=P.textContent;P.textContent="Adding...";try{for(let H of N)H.workdir===0?await r.remove(H.filepath):await r.add(H.filepath);await v(),P.disabled=!1,P.textContent=$}catch(H){P.disabled=!1,P.textContent=$,ae(H)}}return{unsubscribe:w,stagedStore:i,reload:v}}function rg(t,e){let r=document.createElement("div");r.className="gl-changes-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Try again: ${i}`,r.appendChild(n);let o=document.createElement("button");return o.type="button",o.className="gl-btn gl-btn--secondary",o.textContent="Try again",o.addEventListener("click",e),r.appendChild(o),r}function og(t,e){let r=document.createElement("div");r.className="gl-author-form";let n=document.createElement("input");n.type="text",n.placeholder="Nome (user.name)",n.className="gl-input gl-author-form__input",n.autocomplete="name";let i=document.createElement("input");i.type="email",i.placeholder="Email (user.email)",i.className="gl-input gl-author-form__input",i.autocomplete="email";let o=document.createElement("button");o.type="button",o.className="gl-btn gl-author-form__save",o.textContent="Salvar",r.append(n,i,o),t.setContent(r);let a=!1,s=!1;function d(u){s=u,o.disabled=u,o.textContent=u?"Salvando...":"Salvar"}async function l(){try{let u=await e.getAuthor();if(!u){a=!1,t.setBadge("!","red");return}n.value=u.name,i.value=u.email,a=!0,t.setBadge(null)}catch(u){console.warn("[AuthorTile] getAuthor falhou:",u),a=!1,t.setBadge("!","red")}}async function c(){if(s)return;let u=n.value.trim(),f=i.value.trim();if(!u||!f){ke("Preencha nome e email.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f)){ke("Email inv\xE1lido.");return}n.value=u,i.value=f,d(!0);try{await e.setAuthor({name:u,email:f}),a=!0,t.setBadge(null),Ae("Autor salvo.")}catch(h){console.error("[AuthorTile] setAuthor falhou:",h),Qe("N\xE3o foi poss\xEDvel salvar o autor.")}finally{d(!1)}}return o.addEventListener("click",()=>{c()}),l(),{unsubscribe:()=>{},isConfigured:()=>a}}function ag(t,e,r,n){let i=document.createElement("div");i.className="gl-commit-form";let o=document.createElement("textarea");o.className="gl-commit-message",o.placeholder="Menssage do commit...",o.rows=3,o.setAttribute("aria-label","Mensagem do commit");let a=document.createElement("button");a.type="button",a.className="gl-btn",i.append(o,a),t.setContent(i);let s=!1,d=r.get().length,l=new Set;function c(){let h=o.value.trim().length>0,p=!s&&d>0&&h;a.disabled=!p,a.textContent=d===0?"Nada staged":`Commit (${d})`,t.setBadge(d>0?String(d):null)}async function u(){if(s)return;let h=o.value.trim();if(!h){ke("Escreva uma mensagem de commit.");return}if(d===0){ke("Nenhum arquivo staged.");return}if(!n()){ke("Configure o autor (nome + email) antes de commitar.");return}let p=await e.getAuthor();if(!p){ke("Configure o autor (nome + email) antes de commitar.");return}s=!0,c();try{await e.commit(h,p),o.value="",Ae("Commit criado.");for(let m of l)m()}catch(m){ae(m)}finally{s=!1,c()}}o.addEventListener("input",c),o.addEventListener("keydown",h=>{(h.ctrlKey||h.metaKey)&&h.key==="Enter"&&(h.preventDefault(),u())}),a.addEventListener("click",()=>{u()});let f=r.subscribe(h=>{d=h.length,c()});return c(),{unsubscribe:f,onCommit:h=>(l.add(h),()=>{l.delete(h)})}}function qo(t,e={}){var d;let r=document.createElement("li");r.className="gl-commit-item";let n=document.createElement("span");n.className="gl-commit-item__hash",n.textContent=t.oid.slice(0,7),n.title=`Copiar hash completo (${t.oid})`,n.setAttribute("role","button"),n.setAttribute("tabindex","0");let i=()=>{var l;B_(t.oid).then(c=>{c&&Jm(`Hash copiado: ${t.oid.slice(0,7)}`)}),(l=e.onClickHash)==null||l.call(e,t)};n.addEventListener("click",i),n.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),i())});let o=document.createElement("span");o.className="gl-commit-item__message",o.textContent=t.message.split(`
`)[0],o.title=t.message;let a=document.createElement("span");a.className="gl-commit-item__meta",a.textContent=`${t.author.name} \xB7 ${uc(t.author.timestamp)}`,r.append(n,o,a);let s=((d=e.tags)==null?void 0:d.filter(l=>l.oid===t.oid))??[];if(s.length>0){let l=document.createElement("span");l.className="gl-commit-item__tag";let c=s.slice(0,2).map(f=>f.name).join(", "),u=s.length>2?` +${s.length-2}`:"";l.textContent=`\u{1F3F7} ${c}${u}`,l.title=s.map(f=>f.name).join(`
`),a.appendChild(document.createTextNode(" \xB7 ")),a.appendChild(l)}return r}function Fe(t){let e=document.createElement("li");return e.className="gl-commit-empty",e.textContent=t,e}async function B_(t){var e,r;try{let n=(r=(e=window.acode)==null?void 0:e.require)==null?void 0:r.call(e,"clipboard");if(n!=null&&n.copy)return await n.copy(t),!0}catch{}try{return await navigator.clipboard.writeText(t),!0}catch(n){return console.warn("[commitItem] clipboard indispon\xEDvel:",n),!1}}function uc(t){let r=Math.floor(Date.now()/1e3)-t;return r<60?"agora":r<3600?`${Math.floor(r/60)} min`:r<86400?`${Math.floor(r/3600)} h`:r<604800?`${Math.floor(r/86400)} d`:new Date(t*1e3).toLocaleDateString("pt-BR",{day:"2-digit",month:"short"})}var P_=30;function sg(t,e){let r=document.createElement("ul");r.className="gl-commit-list",t.setContent(r);let n=0;async function i(){let a=++n;r.innerHTML="",r.appendChild(pe("Loading history..."));try{let[s,d]=await Promise.all([e.log({depth:P_}),e.listTags().catch(()=>[])]);if(a!==n)return;o(s,d)}catch(s){if(a!==n)return;console.error("[CommitsTile] log falhou:",s),r.innerHTML="",r.appendChild(Fe("Unable to load history.")),t.setBadge(null)}}function o(a,s){if(r.innerHTML="",t.setBadge(a.length?String(a.length):null),a.length===0){r.appendChild(Fe("No commits yet."));return}for(let d of a)r.appendChild(qo(d,{tags:s}))}return i(),{unsubscribe:()=>{n++},reload:i}}function N_(t,e){if(!t.uri)return null;let r;try{r=X.uriToPath(t.uri)}catch(o){return console.warn("[FileHistoryTile] uriToPath falhou pra file.uri:",t.uri,o),null}let n=e.endsWith("/")?e:`${e}/`;return r.startsWith(n)&&r.slice(n.length)||null}var F_=30;function cg(t,e,r){let n=document.createElement("ul");n.className="gl-commit-list",t.setContent(n);let i=0;async function o(l){let c=++i;if(!l){t.setBadge(null),s("No file open.");return}let u=N_(l,e.dir);if(!u){t.setBadge(null),s("This file is not within the current repository.");return}n.innerHTML="",n.appendChild(pe("Carregando hist\xF3rico..."));try{let f=await e.log({filepath:u,depth:F_});if(c!==i)return;a(f)}catch(f){if(c!==i)return;if(Go(f).code==="NotFoundError"){t.setBadge(null),s("No commit has touched this file yet.");return}console.error("[FileHistoryTile] log falhou:",f,{filepath:u}),t.setBadge(null),s("Unable to load the history for this file.")}}function a(l){if(n.innerHTML="",t.setBadge(l.length?String(l.length):null),l.length===0){s("No commit has touched this file yet.");return}for(let c of l)n.appendChild(qo(c))}function s(l){n.innerHTML="",n.appendChild(Fe(l))}o(r.get());let d=r.subscribe(l=>{o(l)});return{unsubscribe:()=>{i++,d()}}}function lg(t,e){let r=document.createElement("div");r.className="gl-tags";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-tags-toolbar__btn",o.title="Recarregar tags",o.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>',o.addEventListener("click",()=>{x()});let a=document.createElement("button");a.type="button",a.className="gl-tags-toolbar__btn",a.title="Nova tag",a.setAttribute("aria-label","Nova tag"),a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',a.setAttribute("aria-expanded","false"),a.addEventListener("click",()=>v()),n.append(i,a,o);let s=document.createElement("div");s.className="gl-tags-form",s.hidden=!0;let d=document.createElement("input");d.type="text",d.className="gl-tags-form__name",d.placeholder="Nome da tag (ex.: v1.0.0)",d.setAttribute("aria-label","Nome da tag");let l=document.createElement("label");l.className="gl-tags-form__checkbox";let c=document.createElement("input");c.type="checkbox";let u=document.createElement("span");u.textContent="Anotada (com mensagem)",l.append(c,u);let f=document.createElement("textarea");f.className="gl-tags-form__message",f.placeholder="Mensagem da tag...",f.rows=3,f.hidden=!0,f.setAttribute("aria-label","Mensagem da tag"),c.addEventListener("change",()=>{f.hidden=!c.checked,c.checked&&f.focus()});let h=document.createElement("div");h.className="gl-tags-form__actions";let p=document.createElement("button");p.type="button",p.className="gl-btn gl-btn--secondary",p.textContent="Cancelar",p.addEventListener("click",()=>g());let m=document.createElement("button");m.type="button",m.className="gl-btn",m.textContent="Criar tag",m.addEventListener("click",()=>{S()}),h.append(p,m),s.append(d,l,f,h);function y(){s.hidden=!1,a.setAttribute("aria-expanded","true"),d.focus()}function g(){s.hidden=!0,a.setAttribute("aria-expanded","false"),d.value="",f.value="",c.checked=!1,f.hidden=!0,a.focus()}function v(){s.hidden?y():g()}function E(A){if(!A)return"Escreva um nome pra tag.";if(A==="@")return"Nome de tag inv\xE1lido.";if(A.startsWith("-"))return'Nome de tag n\xE3o pode come\xE7ar com "-".';if(A.startsWith("/")||A.endsWith("/"))return'Nome de tag n\xE3o pode come\xE7ar nem terminar com "/".';if(A.endsWith("."))return'Nome de tag n\xE3o pode terminar com ".".';if(A.includes(".."))return'Nome de tag n\xE3o pode conter "..".';if(A.includes("@{"))return'Nome de tag n\xE3o pode conter "@{".';if(/\s/.test(A))return"Nome de tag n\xE3o pode conter espa\xE7os.";if(/[~^:?*\\[\]]/.test(A))return"Nome de tag inv\xE1lido: sem ~ ^ : ? * [ ] \\ .";for(let O of A.split("/"))if(O.endsWith(".lock"))return'Componente de nome n\xE3o pode terminar com ".lock".';return null}let C=!1;async function S(){if(C)return;let A=d.value.trim(),O=E(A);if(O){ke(O);return}let L=c.checked,z=f.value.trim();if(L&&!z){ke("Tag anotada precisa de uma mensagem.");return}let P=null;if(L&&(P=await e.getAuthor(),!P)){ke("Configure o autor (nome + email) antes de criar uma tag anotada.");return}C=!0,m.disabled=!0,m.textContent="Criando...";try{await e.createTag({name:A,annotated:L,message:L?z:void 0,tagger:P??void 0}),Ae(`Tag "${A}" criada.`),g(),await x()}catch(N){console.error("[TagsTile] createTag falhou:",N),ae(N,`N\xE3o foi poss\xEDvel criar a tag "${A}".`)}finally{C=!1,m.disabled=!1,m.textContent="Criar tag"}}let I=document.createElement("ul");I.className="gl-tags-list",r.append(n,s,I),t.setContent(r);let b=0;async function x(){let A=++b;I.innerHTML="",I.appendChild(pe("Carregando tags..."));try{let O=await e.listTags();if(A!==b)return;let L=await M_(e,O);if(A!==b)return;w(O,L)}catch(O){if(A!==b)return;console.error("[TagsTile] listTags falhou:",O),t.setBadge(null),i.textContent="erro",I.innerHTML="",I.appendChild(Fe("N\xE3o foi poss\xEDvel carregar as tags."))}}function w(A,O){if(I.innerHTML="",i.textContent=A.length===0?"nenhuma":`${A.length} tag${A.length>1?"s":""}`,t.setBadge(A.length?String(A.length):null),A.length===0){I.appendChild(Fe("Nenhuma tag neste reposit\xF3rio."));return}let L=[...A].sort((z,P)=>{let N=O.get(z.oid),$=O.get(P.oid);return N&&$?$.author.timestamp-N.author.timestamp:N?-1:$?1:z.name.localeCompare(P.name)});for(let z of L)I.appendChild(_(z,O.get(z.oid)))}function _(A,O){let L=document.createElement("li");L.className="gl-tags-item";let z=document.createElement("span");z.className="gl-tags-item__icon",z.innerHTML=Uo,z.setAttribute("aria-hidden","true");let P=document.createElement("div");P.className="gl-tags-item__body";let N=document.createElement("div");N.className="gl-tags-item__name",N.textContent=A.name;let $=document.createElement("div");if($.className="gl-tags-item__meta",O){let le=O.message.split(`
`)[0];$.textContent=`${A.oid.slice(0,7)} \xB7 ${le} \xB7 ${uc(O.author.timestamp)}`,$.title=`${O.author.name} <${O.author.email}>
${O.message}`}else $.textContent=A.oid.slice(0,7),$.title="Commit alvo n\xE3o p\xF4de ser carregado";P.append(N,$);let H=document.createElement("button");return H.type="button",H.className="gl-tags-item__action gl-tags-item__action--delete",H.title=`Deletar tag "${A.name}"`,H.setAttribute("aria-label",`Deletar tag ${A.name}`),H.innerHTML=Kt,H.addEventListener("click",()=>{T(A,L,H)}),L.append(z,P,H),L}async function T(A,O,L){if(window.confirm(`Deletar a tag "${A.name}"?`)){O.classList.add("gl-tags-item--busy"),L.disabled=!0;try{await e.deleteTag(A.name),Ae(`Tag "${A.name}" deletada.`),await x()}catch(P){O.classList.remove("gl-tags-item--busy"),L.disabled=!1,console.error("[TagsTile] deleteTag falhou:",P),ae(P,`N\xE3o foi poss\xEDvel deletar "${A.name}".`)}}}return x(),{unsubscribe:()=>{b++},reload:x}}var $_=4;async function M_(t,e){let r=new Map,n=[...new Set(e.map(a=>a.oid))],i=0;async function o(){for(;i<n.length;){let a=i++,s=n[a];try{let[d]=await t.log({ref:s,depth:1});d&&r.set(s,d)}catch(d){console.warn(`[TagsTile] falha ao ler commit ${s}:`,d)}}}return await Promise.all(Array.from({length:Math.min($_,n.length)},()=>o())),r}var L_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h.79a4.5 4.5 0 1 1 0 9Z"/></svg>',D_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>';function dg(t,e){let r=document.createElement("div");r.className="gl-remote";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-changes-toolbar__btn",o.title="Novo remote",o.setAttribute("aria-label","Novo remote"),o.setAttribute("aria-expanded","false"),o.innerHTML=D_,o.addEventListener("click",()=>p()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Nome (ex.: origin)",s.setAttribute("aria-label","Nome do remote");let d=document.createElement("input");d.type="text",d.className="gl-tags-form__name",d.placeholder="URL (ex.: https://github.com/usuario/repo.git)",d.setAttribute("aria-label","URL do remote");let l=document.createElement("div");l.className="gl-tags-form__actions";let c=document.createElement("button");c.type="button",c.className="gl-btn gl-btn--secondary",c.textContent="Cancelar",c.addEventListener("click",()=>h());let u=document.createElement("button");u.type="button",u.className="gl-btn",u.textContent="Adicionar",u.addEventListener("click",()=>{y()}),l.append(c,u),a.append(s,d,l);function f(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function h(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value="",d.value=""}function p(){a.hidden?f():h()}let m=!1;async function y(){if(m)return;let b=s.value.trim(),x=d.value.trim();if(!b){ke("Escreva um nome pro remote.");return}if(/[\s~^:?*\\[\]]/.test(b)){ke("Nome de remote inv\xE1lido: sem espa\xE7os nem ~ ^ : ? * [ ] \\ .");return}if(!x){ke("Escreva a URL do remote.");return}m=!0,u.disabled=!0,u.textContent="Adicionando...";try{await e.addRemote(b,x),Ae(`Remote "${b}" adicionado.`),h(),await E()}catch(w){console.error("[RemoteTile] addRemote falhou:",w),ae(w)}finally{m=!1,u.disabled=!1,u.textContent="Adicionar"}}let g=document.createElement("ul");g.className="gl-tags-list",r.append(n,a,g),t.setContent(r);let v=0;async function E(){let b=++v;try{let x=await e.listRemotes();if(b!==v)return;C(x)}catch(x){if(b!==v)return;console.error("[RemoteTile] listRemotes falhou:",x),t.setBadge(null),i.textContent="erro",g.innerHTML="",g.appendChild(Fe("N\xE3o foi poss\xEDvel carregar os remotes."))}}function C(b){if(g.innerHTML="",i.textContent=b.length===0?"nenhum":`${b.length} remote${b.length>1?"s":""}`,t.setBadge(b.length?String(b.length):null),b.length===0){g.appendChild(Fe('Nenhum remote configurado. Toque em "+" pra adicionar um.'));return}for(let x of b)g.appendChild(S(x))}function S(b){let x=document.createElement("li");x.className="gl-tags-item";let w=document.createElement("span");w.className="gl-tags-item__icon",w.innerHTML=L_,w.setAttribute("aria-hidden","true");let _=document.createElement("div");_.className="gl-tags-item__body";let T=document.createElement("div");T.className="gl-tags-item__name",T.textContent=b.remote;let A=document.createElement("div");A.className="gl-tags-item__meta",A.textContent=b.url,A.title=b.url,_.append(T,A);let O=document.createElement("button");return O.type="button",O.className="gl-tags-item__action gl-tags-item__action--delete",O.title=`Remover "${b.remote}"`,O.setAttribute("aria-label",`Remover remote ${b.remote}`),O.innerHTML=Kt,O.addEventListener("click",()=>{I(b,x,O)}),x.append(w,_,O),x}async function I(b,x,w){if(window.confirm(`Remover o remote "${b.remote}" (${b.url})?

Isso s\xF3 tira a refer\xEAncia local \u2014 n\xE3o apaga nada no servidor.`)){x.classList.add("gl-tags-item--busy"),w.disabled=!0;try{await e.deleteRemote(b.remote),Ae(`Remote "${b.remote}" removido.`),await E()}catch(T){x.classList.remove("gl-tags-item--busy"),w.disabled=!1,console.error("[RemoteTile] deleteRemote falhou:",T),Qe(`N\xE3o foi poss\xEDvel remover "${b.remote}".`)}}}return E(),{unsubscribe:()=>{v++},reload:E}}var Wo=3e4;function Zo(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s).`)),e))])}var H_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2"/><path d="M10 12h4"/></svg>',U_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',G_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>';function ug(t,e){let r=document.createElement("div");r.className="gl-stashes";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-changes-toolbar__btn",o.title="Guardar mudan\xE7as (stash)",o.setAttribute("aria-label","Guardar mudan\xE7as"),o.setAttribute("aria-expanded","false"),o.innerHTML=G_,o.addEventListener("click",()=>h()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Mensagem do stash (opcional)",s.setAttribute("aria-label","Mensagem do stash");let d=document.createElement("div");d.className="gl-tags-form__actions";let l=document.createElement("button");l.type="button",l.className="gl-btn gl-btn--secondary",l.textContent="Cancelar",l.addEventListener("click",()=>f());let c=document.createElement("button");c.type="button",c.className="gl-btn",c.textContent="Guardar mudan\xE7as",c.addEventListener("click",()=>{m()}),d.append(l,c),a.append(s,d);function u(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function f(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value=""}function h(){a.hidden?u():f()}let p=!1;async function m(){if(!p){p=!0,c.disabled=!0,c.textContent="Saving...";try{let w=s.value.trim();await Zo(e.stashPush(w||void 0),Wo,"save changes to the stash"),Ae("Changes saved in the stash."),f(),await v()}catch(w){console.error("[StashesTile] stashPush failed:",w),ae(w)}finally{p=!1,c.disabled=!1,c.textContent="Save changess"}}}let y=document.createElement("ul");y.className="gl-tags-list",r.append(n,a,y),t.setContent(r);let g=0;async function v(){let w=++g;try{let _=await e.listStashes();if(w!==g)return;E(_)}catch(_){if(w!==g)return;console.error("[StashesTile] listStashes failed:",_),t.setBadge(null),i.textContent="erro",y.innerHTML="",y.appendChild(Fe("Unable to load the stashes."))}}function E(w){if(y.innerHTML="",i.textContent=w.length===0?"none":`(${w.length} stash${w.length>1?"es":""})`,t.setBadge(w.length?String(w.length):null),w.length===0){y.appendChild(Fe("No saved stash."));return}for(let _ of w)y.appendChild(S(_))}function C(w){let _=w.replace(/^stash@\{\d+\}:\s*/,"").trim();if(!_)return"No message";let T=_.match(/^(?:WIP on|On)\s+[^:]+:\s*(.+)$/i);return T&&T[1].trim()?T[1].trim():_}function S(w){let _=document.createElement("li");_.className="gl-tags-item gl-stash-item";let T=document.createElement("span");T.className="gl-tags-item__icon",T.innerHTML=H_,T.setAttribute("aria-hidden","true");let A=document.createElement("div");A.className="gl-tags-item__body";let O=document.createElement("div");O.className="gl-tags-item__name",O.textContent=`stash@{${w.index}}`;let L=document.createElement("div");L.className="gl-tags-item__meta",L.textContent=C(w.label),L.title=w.label,A.append(O,L);let z=document.createElement("div");z.className="gl-changes-item__actions gl-stash-actions";let P=document.createElement("button");P.type="button",P.className="gl-tags-item__action gl-stash-action--primary",P.title="Aplicar e remover da lista (pop)",P.setAttribute("aria-label",`Aplicar e remover stash@{${w.index}}`),P.innerHTML=U_,P.addEventListener("click",()=>{I(w,_,P)});let N=document.createElement("button");N.type="button",N.className="gl-tags-item__action",N.title="Aplicar sem remover da lista",N.setAttribute("aria-label",`Aplicar stash@{${w.index}} (manter na lista)`),N.textContent="A",N.addEventListener("click",()=>{b(w,_,N)});let $=document.createElement("button");return $.type="button",$.className="gl-tags-item__action gl-tags-item__action--delete",$.title="Descartar sem aplicar",$.setAttribute("aria-label",`Descartar stash@{${w.index}}`),$.innerHTML=Kt,$.addEventListener("click",()=>{x(w,_,$)}),z.append(P,N,$),_.append(T,A,z),_}async function I(w,_,T){if(window.confirm(`Aplicar stash@{${w.index}} e remover da lista?

This overwrites the working directory. If a conflict occurs, isomorphic-git does not abort automatically \u2014 you resolve it manually afterward.`)){_.classList.add("gl-tags-item--busy"),T.disabled=!0;try{await Zo(e.stashPop(w.index),Wo,`aplicar e remover stash@{${w.index}}`),Ae("Stash applied and removed"),await v()}catch(O){_.classList.remove("gl-tags-item--busy"),T.disabled=!1,console.error("[StashesTile] stashPop falhou:",O),ae(O)}}}async function b(w,_,T){if(window.confirm(`Aplicar stash@{${w.index}} sem remover da lista?

Isso sobrescreve o working dir. Se der conflito, o isomorphic-git n\xE3o aborta sozinho \u2014 voc\xEA resolve na m\xE3o depois.`)){_.classList.add("gl-tags-item--busy"),T.disabled=!0;try{await Zo(e.stashApply(w.index),Wo,`aplicar stash@{${w.index}}`),Ae("Stash aplicado (ainda est\xE1 na lista)."),await v()}catch(O){_.classList.remove("gl-tags-item--busy"),T.disabled=!1,console.error("[StashesTile] stashApply falhou:",O),ae(O)}}}async function x(w,_,T){if(window.confirm(`Descartar stash@{${w.index}} sem aplicar?

Isso n\xE3o pode ser desfeito.`)){_.classList.add("gl-tags-item--busy"),T.disabled=!0;try{await Zo(e.stashDrop(w.index),Wo,`descartar stash@{${w.index}}`),Ae("Stash discarded."),await v()}catch(O){_.classList.remove("gl-tags-item--busy"),T.disabled=!1,console.error("[StashesTile] stashDrop failed:",O),Qe(`N\xE3o foi poss\xEDvel descartar stash@{${w.index}}.`)}}}return v(),{unsubscribe:()=>{g++},reload:v}}var Vo=`# Secrets \u2014 never commit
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
`,fc=[{id:"node",label:"Node / JS / TS",content:`# Dependencies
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

${Vo}`},{id:"acode-plugin",label:"Acode Plugin",content:`# Dependencies
node_modules/
dist

# plugin.zip is generated by pack \u2014 do not commit.
# dist/ is intentionally committed: Acode loads the plugin from it.
plugin.zip

${Vo}`},{id:"python",label:"Python",content:`__pycache__/
*.py[cod]
.venv/
venv/
*.egg-info/
.pytest_cache/
dist/
build/

${Vo}`},{id:"basic",label:"Basic (any project)",content:Vo}],z_=`# Normalize line endings (Termux, Windows and plugin)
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
`;function j_(t){return`# ${((t.split(/[\\/]/).filter(Boolean).pop()??"project").replace(/\.git$/,"")||"project").replace(/[`#*_[\]<>]/g,"")||"project"}

Short project description.

## How to run


## How to contribute

`}var q_=[{title:"Small, frequent commits",text:"One commit per idea. Short imperative message, preferably with a prefix: feat:, fix:, docs:, chore:."},{title:"One branch per task",text:"Keep main always working and work on branches like feat/name or fix/name."},{title:"Secrets never go in",text:"Tokens and .env live in .gitignore. If a secret was already committed, revoke it: deleting afterwards doesn't clean the history."},{title:".gitignore after the fact",text:"It doesn't affect files that are already tracked. To stop tracking without deleting from disk, use git rm --cached <file> in Termux."},{title:"Review before committing",text:"Check the Changes list, stage only what belongs to the commit and read the summary before confirming."},{title:"Large binaries",text:"Avoid committing heavy images and videos: the repository only grows. For that there's Git LFS (available only in Termux)."},{title:"Termux and plugin together",text:"If Termux shows 'mode change' on everything, file modes diverged. Use git config core.fileMode false or normalize with update-index --chmod."},{title:"Pull before push",text:"Bring remote changes in before sending yours, to avoid conflicts at the worst moment."}];async function Ko(t){try{return await window.fs.promises.stat(t),!0}catch(e){if((e==null?void 0:e.code)==="ENOENT")return!1;let n=e instanceof Error?e:new Error(String(e));throw Object.assign(n,{path:t})}}async function hi(t,e){try{return await e()}catch(r){return console.warn(`[StartGuide] check failed (${t}):`,r),null}}async function hc(t,e){try{await window.fs.promises.writeFile(t,e,{flag:"wx"});return}catch(r){let n=r==null?void 0:r.code;if(n==="EEXIST")return;if(n!=="EINVAL"&&n!=="ENOTSUP")throw r}await Ko(t)||await window.fs.promises.writeFile(t,e)}async function W_(t){let e=t.dir,r=await hi(".gitignore",()=>Ko(`${e}/.gitignore`)),n=await hi(".gitattributes",()=>Ko(`${e}/.gitattributes`)),i=await hi("readme.md",()=>Ko(`${e}/readme.md`)),o=await hi("author",async()=>await t.getAuthor()!==null),a=await hi("remote",async()=>(await t.listRemotes()).length>0);return{gitignore:r,gitattributes:n,readme:i,author:o,remote:a}}function fg(t,e,r={}){let n=document.createElement("div");n.className="gl-guide",t.setContent(n);let i=!1,o=!1,a=0,s=fc[0].id;function d(p,m){let y=document.createElement("button");return y.type="button",y.className="gl-btn gl-btn--secondary gl-guide__btn",y.textContent=p,y.addEventListener("click",m),y}function l(p){var C;let m=document.createElement("div");m.className="gl-guide__item";let y=document.createElement("span");y.className="gl-guide__mark",p.state===!0?(y.textContent="\u2713",y.classList.add("is-done")):p.state===null?(y.textContent="?",y.classList.add("is-unknown")):y.textContent="\u25CB";let g=document.createElement("div");g.className="gl-guide__body";let v=document.createElement("div");v.className="gl-guide__title",v.textContent=p.title;let E=document.createElement("div");if(E.className="gl-guide__hint",E.textContent=p.state===null?"Couldn't verify right now. Tap refresh.":p.state?p.doneHint:p.todoHint,g.append(v,E),p.state===!1&&((C=p.actions)!=null&&C.length)){let S=document.createElement("div");S.className="gl-guide__actions",S.append(...p.actions),g.appendChild(S)}return m.append(y,g),m}async function c(p,m){var y;try{await m(),(y=r.onFilesChanged)==null||y.call(r)}catch(g){let v=g instanceof Error?g.message:String(g);Qe(`${p}: ${v}`)}finally{i||f()}}function u(p){n.innerHTML="";let m=Object.values(p),y=m.filter(_=>_===!1).length,g=m.filter(_=>_===null).length;t.setBadge(y>0?String(y):g>0?"?":null);let v=document.createElement("div");v.className="gl-guide__header";let E=m.filter(_=>_===!0).length,C=document.createElement("span");C.className="gl-guide__progress",C.textContent=`${E}/${m.length} completed`;let S=document.createElement("button");S.type="button",S.className="gl-btn gl-guide__refresh",S.setAttribute("aria-label","Refresh"),S.innerHTML=Gm,S.addEventListener("click",()=>{f()}),v.append(C,S),n.appendChild(v);let I=document.createElement("select");I.className="gl-guide__select",I.setAttribute("aria-label",".gitignore template");for(let _ of fc){let T=document.createElement("option");T.value=_.id,T.textContent=_.label,T.selected=_.id===s,I.appendChild(T)}if(I.addEventListener("change",()=>{s=I.value}),n.appendChild(l({state:p.gitignore,title:".gitignore",doneHint:"Exists. Check that it covers dependencies, builds and secrets.",todoHint:"Defines what Git ignores: dependencies, builds and secrets.",actions:[I,d("Create .gitignore",()=>{c("Error creating .gitignore",async()=>{let _=fc.find(T=>T.id===s);await hc(`${e.dir}/.gitignore`,_.content)})})]})),n.appendChild(l({state:p.gitattributes,title:".gitattributes",doneHint:"Exists.",todoHint:"Normalizes line endings and marks images/binaries.",actions:[d("Create .gitattributes",()=>{c("Error creating .gitattributes",()=>hc(`${e.dir}/.gitattributes`,z_))})]})),p.gitattributes===!1){let _=document.createElement("div");_.className="gl-guide__hint gl-guide__note",_.textContent=".gitattributes applies to Termux's git; the plugin ignores it.",n.appendChild(_)}n.appendChild(l({state:p.readme,title:"readme.md",doneHint:"Exists.",todoHint:"Explains what the project does and how to run it.",actions:[d("Create readme.md",()=>{c("Error creating readme.md",()=>hc(`${e.dir}/readme.md`,j_(e.dir)))})]})),n.appendChild(l({state:p.author,title:"Author (name and email)",doneHint:"Configured.",todoHint:"Goes into every commit. Set it in the Author tile."})),n.appendChild(l({state:p.remote,title:"Remote (backup)",doneHint:"A remote is configured.",todoHint:"A copy outside the phone. Add one in the Remote tile."}));let b=document.createElement("details");b.className="gl-guide__tips";let x=document.createElement("summary");x.textContent="Best-practice tips",b.appendChild(x);let w=document.createElement("ul");for(let _ of q_){let T=document.createElement("li"),A=document.createElement("strong");A.textContent=_.title,T.append(A,document.createTextNode(` \u2014 ${_.text}`)),w.appendChild(T)}b.appendChild(w),n.appendChild(b)}async function f(){if(i)return;let p=++a;n.innerHTML="",n.appendChild(pe("Checking repository..."));let m=await W_(e);i||p!==a||u(m)}let h=null;return typeof IntersectionObserver>"u"?(o=!0,f()):(h=new IntersectionObserver(p=>{var y;(((y=p[p.length-1])==null?void 0:y.isIntersecting)??!1)&&!o&&(o=!0,f())}),h.observe(n)),{unsubscribe:()=>{i=!0,a++,h==null||h.disconnect()},reload:f}}var Yo=class{constructor(e,r={}){this.headWatcher=null;this.activeFileWatcher=null;this.changesHandle=null;this.cleanups=[];this.isVisible=!1;this.renderedReadyDir=null;this.statusBarHandle=null;this.contentEl=null;this.activeRepo=null;this.container=e,this.onCommitHook=r.onCommit,this.repoWatcher=new Er,this.unsubscribeRepo=this.repoWatcher.subscribe(n=>this.render(n)),this.render(this.repoWatcher.get())}render(e){if(!(e.status==="ready"&&this.renderedReadyDir===e.dir))switch(this.teardownReady(),this.container.innerHTML="",this.renderedReadyDir=e.status==="ready"?e.dir:null,this.container.classList.add("gl-sidebar"),this.container.style.display="flex",this.container.style.flexDirection="column",this.container.style.height="100%",this.container.style.overflow="hidden",this.contentEl=document.createElement("div"),this.contentEl.className="gl-sidebar__content scroll",this.contentEl.style.flex="1",this.contentEl.style.overflowY="auto",this.contentEl.style.minHeight="0",this.statusBarHandle=Ym(),this.container.appendChild(this.contentEl),this.container.appendChild(this.statusBarHandle.element),e.status){case"loading":this.contentEl.appendChild(pe("Checking repository...")),this.statusBarHandle.setStatus("Checking repository...","info");break;case"no-folder":this.contentEl.appendChild(this.renderMessage("No directory open. Open a project.","info",Wm)),this.statusBarHandle.setStatus("No folder open","info");break;case"multiple-folders":this.contentEl.appendChild(this.renderMessage("Multiple directories open. Select only one.","warning",fi)),this.statusBarHandle.setStatus("Multiple folders open","warning");break;case"not-a-repo":this.contentEl.appendChild(this.renderNotARepo(e.dir)),this.statusBarHandle.setStatus("Not a Git repository","warning");break;case"ready":this.contentEl.appendChild(this.renderReady(e.dir)),this.statusBarHandle.setStatus("Graph \xB7 Commits","accent");break}}renderMessage(e,r="info",n){let i=document.createElement("div");if(i.className=`gl-message gl-message--${r}`,n){let a=document.createElement("span");a.className="gl-message__icon",a.innerHTML=n,a.setAttribute("aria-hidden","true"),i.appendChild(a)}let o=document.createElement("span");return o.className="gl-message__text",o.textContent=e,i.appendChild(o),i}renderNotARepo(e){let r=document.createElement("div");r.className="gl-not-a-repo",r.appendChild(this.renderMessage("The current directory is not a Git repository.","warning",fi));let n=document.createElement("button");return n.type="button",n.className="gl-btn gl-btn--secondary",n.textContent="Initialize repository",n.addEventListener("click",()=>this.handleInit(e,n)),r.appendChild(n),r}async handleInit(e,r){r.disabled=!0,r.textContent="Starting...";try{await new ui(e).initRepository(Ho),await this.repoWatcher.refreshNow()}catch(n){let i=n instanceof Error?n.message:String(n);Qe(`Error while starting: ${i}`)}finally{r.isConnected&&(r.disabled=!1,r.textContent="Initialize repository")}}renderReady(e){let r=document.createElement("div");r.className="gl-ready";let n=new ui(e);this.activeRepo=n,this.headWatcher=new gi(n),this.isVisible&&this.headWatcher.start(),this.activeFileWatcher=new wi;let i=new Te({title:"Start Guide",defaultOpen:!1,icon:Pm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(i.element);let o=fg(i,n,{onFilesChanged:()=>l.reload()});this.cleanups.push(o.unsubscribe);let a=new Te({title:"Branch",defaultOpen:!1,icon:Nm,accentColor:"var(--accent-color)",highlightOpen:!0});a.setContent(pe("Loading branches...")),r.appendChild(a.element),this.cleanups.push(Qm(a,n,this.headWatcher));let s=new Te({title:"Changes",defaultOpen:!1,icon:Hm,accentColor:"var(--accent-color)",highlightOpen:!0});s.setContent(pe("Loading changes...")),r.appendChild(s.element);let d=new Te({title:"Staged Files",defaultOpen:!1,icon:Um,accentColor:"var(--accent-color)",highlightOpen:!0});d.setContent(pe("Loading staged...")),r.appendChild(d.element);let l=ig(s,d,n,this.headWatcher);this.changesHandle=l,this.cleanups.push(l.unsubscribe);let c=new Te({title:"Author",defaultOpen:!1,icon:Lm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(c.element);let u=og(c,n);this.cleanups.push(u.unsubscribe);let f=new Te({title:"Commit",defaultOpen:!1,icon:Fm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(f.element);let h=ag(f,n,l.stagedStore,u.isConfigured);this.cleanups.push(h.unsubscribe);let p=new Te({title:"Commits Recentes",defaultOpen:!1,icon:$m,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(p.element);let m=sg(p,n);this.cleanups.push(m.unsubscribe),this.cleanups.push(h.onCommit(()=>{l.reload(),m.reload()}));let y=new Te({title:"File History",defaultOpen:!1,icon:Vm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(y.element);let g=cg(y,n,this.activeFileWatcher);this.cleanups.push(g.unsubscribe);let v=new Te({title:"Tags",defaultOpen:!1,icon:Uo,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(v.element),v.setContent(pe("Loading tags..."));let E=lg(v,n);this.cleanups.push(E.unsubscribe),this.cleanups.push(h.onCommit(()=>{E.reload()}));let C=new Te({title:"Remote",defaultOpen:!1,icon:Mm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(C.element);let S=dg(C,n);this.cleanups.push(S.unsubscribe);let I=new Te({title:"Stashes",defaultOpen:!1,icon:Dm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(I.element);let b=ug(I,n);this.cleanups.push(b.unsubscribe);let x=[{title:"Commits Graphs",defaultOpen:!1,icon:Zm,accentColor:"var(--git-ignored)",highlightOpen:!0}];for(let w of x){let _=new Te(w);_.setContent("Em constru\xE7\xE3o..."),r.appendChild(_.element)}return this.cleanups.push(h.onCommit(()=>{var w;l.reload(),m.reload(),E.reload(),(w=this.onCommitHook)==null||w.call(this)})),r}teardownReady(){var e,r;for(let n of this.cleanups)try{n()}catch(i){console.warn("[Sidebar] erro em cleanup:",i)}this.cleanups=[],(e=this.activeFileWatcher)==null||e.destroy(),this.activeFileWatcher=null,(r=this.headWatcher)==null||r.destroy(),this.headWatcher=null,this.changesHandle=null,this.activeRepo=null}setVisible(e){var r,n;this.isVisible=e,e?(r=this.headWatcher)==null||r.start():(n=this.headWatcher)==null||n.stop()}getActiveRepo(){return this.activeRepo}refreshHeadNow(){var e,r;(e=this.headWatcher)==null||e.tick(),(r=this.changesHandle)==null||r.reload()}destroy(){this.teardownReady(),this.unsubscribeRepo(),this.repoWatcher.destroy()}};function hg(t){if(t==="")return[];let e=t.split(`
`);return e[e.length-1]===""&&e.pop(),e}function pg(t,e){let r=hg(t),n=hg(e),i=0;for(;i<r.length&&i<n.length&&r[i]===n[i];)i++;let o=0;for(;o<r.length-i&&o<n.length-i&&r[r.length-1-o]===n[n.length-1-o];)o++;let a=r.slice(i,r.length-o),s=n.slice(i,n.length-o),d=s.length+1;if((a.length+1)*d>2e6)return null;let l=new Uint32Array((a.length+1)*d);for(let p=a.length-1;p>=0;p--)for(let m=s.length-1;m>=0;m--)l[p*d+m]=a[p]===s[m]?l[(p+1)*d+m+1]+1:Math.max(l[(p+1)*d+m],l[p*d+m+1]);let c=p=>({type:" ",text:p}),u=r.slice(0,i).map(c),f=0,h=0;for(;f<a.length||h<s.length;)f<a.length&&h<s.length&&a[f]===s[h]?(u.push(c(a[f])),f++,h++):f<a.length&&(h===s.length||l[(f+1)*d+h]>=l[f*d+h+1])?u.push({type:"-",text:a[f++]}):u.push({type:"+",text:s[h++]});return u.concat(r.slice(r.length-o).map(c))}function mg(t,e=3){let r=new Array(t.length).fill(!1);t.forEach((i,o)=>{if(i.type!==" ")for(let a=Math.max(0,o-e);a<=Math.min(t.length-1,o+e);a++)r[a]=!0});let n=[];return t.forEach((i,o)=>{var a;r[o]?n.push(i):((a=n[n.length-1])==null?void 0:a.type)!=="gap"&&n.push({type:"gap",text:"\u22EF"})}),n}function wg(t){let e=new Map;for(let o of t)e.set(o.oid,o);let r=new Map;for(let o of e.values())for(let a of new Set(o.parent??[]))e.has(a)&&r.set(a,(r.get(a)??0)+1);let n=[...e.values()].filter(o=>!r.has(o.oid)),i=[];for(;n.length>0;){let o=0;for(let s=1;s<n.length;s++)n[s].author.timestamp>n[o].author.timestamp&&(o=s);let[a]=n.splice(o,1);i.push(a);for(let s of new Set(a.parent??[])){let d=e.get(s);if(!d)continue;let l=(r.get(s)??0)-1;r.set(s,l),l===0&&n.push(d)}}return i}function gg(t){let e=t.indexOf(null);return e===-1?t.length:e}function yg(t){let e=[],r=0;return t.map(n=>{let i=[],o=e.findIndex(l=>(l==null?void 0:l.oid)===n.oid),a=o===-1?gg(e):o,s=o===-1?r++:e[a].color,d=a+1;for(e.forEach((l,c)=>{if(!l)return;let u=l.oid===n.oid?a:c;i.push({half:"top",from:c,to:u,color:l.color}),d=Math.max(d,c+1)}),e.forEach((l,c)=>{(l==null?void 0:l.oid)===n.oid&&(e[c]=null)}),e.forEach((l,c)=>{l&&i.push({half:"bottom",from:c,to:c,color:l.color})}),[...new Set(n.parent??[])].forEach((l,c)=>{let u=a;c>0?(u=e.findIndex(f=>(f==null?void 0:f.oid)===l),u===-1&&(u=gg(e),e[u]={oid:l,color:r++})):e[a]={oid:l,color:s},i.push({half:"bottom",from:a,to:u,color:e[u].color}),d=Math.max(d,u+1)});e.length>0&&!e[e.length-1];)e.pop();return{commit:n,lane:a,color:s,segments:i,width:d}})}var pc=50,Xo=44,an=14,bg=["#4a9eff","#f06c8a","#3ccb7f","#e2b93d","#b07cff","#ff8c42"],mc="http://www.w3.org/2000/svg",Jo=t=>bg[t%bg.length];async function Z_(t,e){let n=["HEAD",...await t.listBranches()],i=await Promise.all(n.map(a=>t.log({ref:a,depth:e}).catch(()=>[]))),o=new Map;return n.forEach((a,s)=>{let d=i[s][0];s===0||!d||o.set(d.oid,[...o.get(d.oid)??[],a])}),{rows:yg(wg(i.flat())),refs:o,hasMore:i.some(a=>a.length===e)}}function te(t,e,r){let n=document.createElement(t);return n.style.cssText=e,r!==void 0&&(n.textContent=r),n}function V_(t,e){let r=document.createElementNS(mc,"svg");r.setAttribute("width",String(e*an)),r.setAttribute("height",String(Xo)),r.style.flexShrink="0",r.style.overflow="visible";let n=a=>a*an+an/2,i=Xo/2;for(let a of t.segments){let[s,d]=a.half==="top"?[0,i]:[i,Xo],l=(s+d)/2,c=document.createElementNS(mc,"path");c.setAttribute("d",`M ${n(a.from)} ${s} C ${n(a.from)} ${l} ${n(a.to)} ${l} ${n(a.to)} ${d}`),c.setAttribute("stroke",Jo(a.color)),c.setAttribute("stroke-width","2"),c.setAttribute("fill","none"),c.setAttribute("stroke-linecap","square"),r.appendChild(c)}let o=document.createElementNS(mc,"circle");return o.setAttribute("cx",String(n(t.lane))),o.setAttribute("cy",String(i)),o.setAttribute("r","4"),o.setAttribute("fill",Jo(t.color)),r.appendChild(o),r}function K_(t,e,r){let{commit:n}=t,i=te("div",`display:flex;align-items:center;gap:6px;height:${Xo}px;padding:0 8px;`);i.appendChild(V_(t,e));let o=te("div","flex:1;min-width:0;"),a=te("div","display:flex;gap:4px;align-items:center;white-space:nowrap;font-size:13px;");for(let l of r)a.appendChild(te("span",`border:1px solid ${Jo(t.color)};border-radius:8px;padding:0 6px;font-size:10px;`,l));a.appendChild(te("span","overflow:hidden;text-overflow:ellipsis;",n.message.split(`
`)[0]));let s=new Date(n.author.timestamp*1e3).toLocaleDateString(),d=te("div","font-size:11px;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",`${n.oid.slice(0,7)} \xB7 ${n.author.name} \xB7 ${s}`);return o.append(a,d),i.appendChild(o),i}var Y_={added:["A","#3ccb7f"],modified:["M","#e2b93d"],deleted:["D","#f06c8a"]},gc=20,X_=2e5,wc=500,J_={"+":"background:rgba(60,203,127,0.18);","-":"background:rgba(240,108,138,0.18);"," ":"",gap:"opacity:0.5;text-align:center;"};async function Q_(t,e,r,n){n.textContent="Carregando diff...";try{let{before:i,after:o}=await t.fileVersions(e,r),a=[i,o].filter(c=>c!==null);if(a.some(c=>c.length>X_)){n.textContent="Arquivo grande demais para mostrar o diff.";return}if(a.some(c=>c.includes(0))){n.textContent="Arquivo bin\xE1rio.";return}let s=c=>c?new TextDecoder().decode(c):"",d=pg(s(i),s(o));if(!d){n.textContent="Mudan\xE7a grande demais para mostrar o diff.";return}if(!d.some(c=>c.type!==" ")){n.textContent="Sem mudan\xE7as no texto.";return}let l=mg(d);n.replaceChildren();for(let c of l.slice(0,wc)){let u=c.type==="gap"?"":`${c.type} `;n.appendChild(te("div",J_[c.type],u+c.text))}l.length>wc&&n.appendChild(te("div","opacity:0.6;",`Diff cortado em ${wc} linhas.`))}catch(i){console.error("[CommitGraph] falha no diff:",i),n.textContent="N\xE3o foi poss\xEDvel carregar o diff."}}function vg(t,e,r){let[n,i]=Y_[r.status],o=te("div",""),a=te("div","display:flex;gap:6px;padding:5px 0;");a.append(te("b",`color:${i};`,n),te("span","min-width:0;",r.path)),o.appendChild(a);let s=null;return a.addEventListener("click",()=>{if(s){s.remove(),s=null;return}s=te("div","font-family:monospace;font-size:11px;white-space:pre-wrap;border:1px solid rgba(128,128,128,0.4);border-radius:4px;padding:4px;"),o.appendChild(s),Q_(t,e,r.path,s)}),o}function eE(t,e,r,n){let{commit:i}=t,o=te("div","display:flex;gap:6px;padding:0 8px;"),a=te("div",`position:relative;flex-shrink:0;width:${e*an}px;`);for(let h of t.segments){if(h.half!=="bottom")continue;let p=h.to*an+an/2-1;a.appendChild(te("span",`position:absolute;top:0;bottom:0;width:2px;left:${p}px;background:${Jo(h.color)};`))}let s=te("div","flex:1;min-width:0;font-size:12px;padding:4px 0 12px;overflow-wrap:anywhere;user-select:text;"),d=new Date(i.author.timestamp*1e3).toLocaleString(),l=i.message.trim(),c=l.split(`
`).slice(1).join(`
`).trim(),u=n?l:c;u&&s.appendChild(te("div","white-space:pre-wrap;font-size:13px;margin-bottom:8px;",u)),s.append(te("div","opacity:0.6;",`${i.author.name} <${i.author.email}>`),te("div","opacity:0.6;",d),te("div","opacity:0.6;",i.oid));let f=te("div","margin-top:8px;","Carregando arquivos...");return s.appendChild(f),r.changedFiles(i.oid).then(h=>{var m;let p=(((m=i.parent)==null?void 0:m.length)??0)>1?" (em rela\xE7\xE3o ao 1\xBA pai)":"";f.replaceChildren(te("div","font-weight:bold;",`${h.length} arquivo(s) alterado(s)${p}`));for(let y of h.slice(0,gc))f.appendChild(vg(r,i.oid,y));if(h.length>gc){let y=te("button","display:block;margin:8px 0;padding:6px 12px;",`Ver todos (${h.length})`);y.addEventListener("click",()=>{y.remove();for(let g of h.slice(gc))f.appendChild(vg(r,i.oid,g))}),f.appendChild(y)}},h=>{console.error("[CommitGraph] falha ao listar arquivos:",h),f.textContent="N\xE3o foi poss\xEDvel listar os arquivos."}),o.append(a,s),o}function xg(t){let e=0;async function r(n,i=pc){let o=++e,a=s=>t.replaceChildren(te("p","padding:16px;text-align:center;",s));if(!n){a("Nenhum reposit\xF3rio ativo. Abra a aba Git Lens e tente de novo.");return}i===pc&&a("Carregando hist\xF3rico...");try{let{rows:s,refs:d,hasMore:l}=await Z_(n,i);if(o!==e)return;if(s.length===0){a("Nenhum commit ainda.");return}let c=Math.max(...s.map(f=>f.width)),u=document.createDocumentFragment();for(let f of s){let h=te("div",""),p=K_(f,c,d.get(f.commit.oid)??[]),m=null;p.addEventListener("click",()=>{var y,g;if(m)m.remove(),m=null;else{let v=(g=(y=p.lastElementChild)==null?void 0:y.firstElementChild)==null?void 0:g.lastElementChild,E=!!v&&v.scrollWidth>v.clientWidth;m=eE(f,c,n,E),h.appendChild(m)}}),h.appendChild(p),u.appendChild(h)}if(l){let f=te("button","display:block;margin:12px auto;padding:8px 16px;","Carregar mais");f.addEventListener("click",()=>{r(n,i+pc)}),u.appendChild(f)}t.replaceChildren(u)}catch(s){if(o!==e)return;console.error("[CommitGraph] falha ao carregar:",s),a("N\xE3o foi poss\xEDvel carregar o hist\xF3rico.")}}return{load:r}}var _g="gitlens-page";function Eg(t){let e=acode.require("page"),r=acode.require("actionStack"),n=tag("span",{className:"icon arrow_back",onclick:()=>d()}),i=e("GitLens",{lead:n}),o=tag("div",{className:"gitlens-page__body scroll"});o.style.cssText="height:100%;overflow-y:auto;",i.appendBody(o);let a=xg(o);function s(){r.push({id:_g,action:d}),app.append(i),a.load(t())}function d(){r.remove(_g),i.hide()}return i.show=s,{page:i,open:s,close:d}}var yc=[{key:"userName",label:"Nome (git config)",type:"text"},{key:"userEmail",label:"Email (git config)",type:"email"},{key:"defaultRemote",label:"Remote padr\xE3o",type:"text"},{key:"defaultBranch",label:"Branch padr\xE3o",type:"text"},{key:"gitlabHost",label:"Host do GitLab",type:"text"},{key:"autoFetchInterval",label:"Intervalo de fetch (ms)",type:"number"},{key:"diffTool",label:"Ferramenta de diff",type:"text"},{key:"excludeGlobs",label:"Pastas fora do scan",type:"text"},{key:"blameEnabled",label:"Blame no editor",type:"boolean"},{key:"showBlameInline",label:"Blame no fim da linha",type:"boolean"},{key:"blameGutterPosition",label:"Barras do blame na margem",type:"select",options:[["left","Borda esquerda"],["inner","Junto ao c\xF3digo"],["off","Ocultas"]]},{key:"enableStatusBar",label:"Status bar",type:"boolean"},{key:"enableNotifications",label:"Notifica\xE7\xF5es",type:"boolean"},{key:"githubToken",label:"Token do GitHub",type:"password"},{key:"gitlabToken",label:"Token do GitLab",type:"password"}];var Qo=acode.require("settings"),bc={githubToken:"",gitlabToken:"",gitlabHost:"https://gitlab.com",defaultRemote:"origin",defaultBranch:"main",userName:"",userEmail:"",autoFetchInterval:3e3,blameEnabled:!0,showBlameInline:!0,blameGutterPosition:"left",enableStatusBar:!0,enableNotifications:!0,diffTool:"native",excludeGlobs:"node_modules,dist,.git"},ea="gitlens.config",At={getAll(){let t=Qo.get(ea);return{...bc,...t??{}}},get(t){return this.getAll()[t]},set(t,e){let r={...this.getAll(),[t]:e};Qo.update({[ea]:r})},setMany(t){let e={...this.getAll(),...t};Qo.update({[ea]:e})},reset(){Qo.update({[ea]:bc})},defaults:bc};async function tE(){let t=navigator.userAgent+"gitlens-acode",e=new TextEncoder,r=await crypto.subtle.importKey("raw",e.encode(t),{name:"PBKDF2"},!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:e.encode("gitlens-salt"),iterations:1e5,hash:"SHA-256"},r,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}function kg(t){return btoa(String.fromCharCode(...new Uint8Array(t)))}async function Sg(t,e){if(!e){At.set(t,"");return}let r=await tE(),n=crypto.getRandomValues(new Uint8Array(12)),i=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},r,new TextEncoder().encode(e)),o=`${kg(n.buffer)}:${kg(i)}`;At.set(t,o)}var Fg=yt(xi());var vc=class extends Error{constructor(...e){super(...e)}};function Ue(t,e="Unknown Error"){return class extends vc{constructor(...r){super(...r),this.code=t,this.name=t,this.message?this.message=t+": "+this.message:this.message=t+": "+rE(this.code,e)}}}var Cg=Ue("EEXIST","File or directory already exists."),pi=Ue("ENOENT","No such file or directory."),Tg=Ue("ENOTDIR","Expected a directory but found a file."),nC=Ue("ENOTEMPTY","Directory is not empty."),iC=Ue("ETIMEDOUT","Operation timed out."),oC=Ue("EACCES","Permission denied."),aC=Ue("EISDIR","Expected a file but found a directory."),sC=Ue("REPO_ERROR"),cC=Ue("NO_FOLDER_SELECTED","No folder is currently selected."),lC=Ue("MULTIPLE_FOLDER_SELECTED","Multiple folders are selected."),dC=Ue("REPO_NOT_FOUND","Git repository not found."),uC=Ue("REPO_NOT_INITIALIZED","Git repository not initialized."),fC=Ue("REPO_HAS_INITIALIZED","The selected folder is already a Git repository. Please refresh.");function rE(t,e="Unknown error"){switch(t){case"REPO_ERROR":return"Repository Error";case"NO_FOLDER_SELECTED":return"No folder is currently selected.";case"MULTIPLE_FOLDER_SELECTED":return"Multiple folders are selected.";case"REPO_NOT_FOUND":return"Git repository not found.";case"REPO_NOT_INITIALIZED":return"Git repository not initialized.";case"REPO_HAS_INITIALIZED":return"The selected folder is already a Git repository. Please refresh.";case"EEXIST":return"File or directory already exists.";case"ENOENT":return"No such file or directory.";case"ENOTDIR":return"Expected a directory but found a file.";case"ENOTEMPTY":return"Directory is not empty.";case"ETIMEDOUT":return"Operation timed out.";case"EACCES":return"Permission denied.";case"EISDIR":return"Expected a file but found a directory.";default:return e}}var nE=acode.require("fsOperation");function Pg(){try{return localStorage.getItem("GitLensAcode_DebugFs")==="1"}catch{return!1}}function ee(...t){Pg()&&console.log(...t)}function Ag(...t){Pg()&&console.warn(...t)}var xc=15e3;function Ig(t){return(t==null?void 0:t.code)==="ETIMEDOUT"}function It(t){let e=nE(t);return new Proxy(e,{get(r,n){let i=r[n];return typeof i!="function"?i:(...o)=>{let a=`${String(n)}() em uri="${t}"`,s,d=new Promise((l,c)=>{s=setTimeout(()=>{console.error(`[fileSystem TIMEOUT] ${a} n\xE3o respondeu em ${xc/1e3}s \u2014 prov\xE1vel IPC nativa presa (SAF).`);let u=new Error(`Tempo esgotado: ${a} (${xc/1e3}s)`);u.code="ETIMEDOUT",c(u)},xc)});return Promise.race([new Promise(l=>l(i.apply(r,o))),d]).finally(()=>clearTimeout(s))}}})}function xr(t,e,...r){return t=X.normalize(t),(typeof e>"u"||typeof e=="function")&&(e={}),typeof e=="string"&&(e={encoding:e}),[t,e,...r]}function Rg(t,e,r,...n){return t=X.normalize(t),(typeof r>"u"||typeof r=="function")&&(r={}),typeof r=="string"&&(r={encoding:r}),[t,e,r,...n]}function Og(t,e,...r){return[X.normalize(t),X.normalize(e),...r]}var _c=0;function iE(t){let e=t,r=e.size??e.length??0,n=Number(e.modifiedDate||e.lastModified||0);return n>0||(_c=Math.max(_c+1e3,Date.now()),n=_c),{type:t.isDirectory?"dir":"file",mode:438,size:r,ino:0,mtimeMs:n,ctimeMs:n,uid:1,gid:1,dev:1,isFile:()=>t.isFile,isDirectory:()=>t.isDirectory,isSymbolicLink:()=>!1}}function oE(t){return new Uint8Array(Buffer.from(t,"utf8"))}function Bg(t){return Buffer.from(t).toString("utf8")}var ta=class{constructor(){this.readFile=this._wrap(this.readFile,Rg),this.writeFile=this._wrap(this.writeFile,Rg),this.unlink=this._wrap(this.unlink,xr),this.readdir=this._wrap(this.readdir,xr),this.mkdir=this._wrap(this.mkdir,xr),this.rmdir=this._wrap(this.rmdir,xr),this.rename=this._wrap(this.rename,Og),this.stat=this._wrap(this.stat,xr),this.lstat=this._wrap(this.lstat,xr),this.readlink=this._wrap(this.readlink,xr),this.symlink=this._wrap(this.symlink,Og)}_wrap(e,r){return async(...n)=>{let i=n;n=r(...n);try{return await e.apply(this,n)}catch(o){throw o}}}async readFile(e,r){let n=typeof r=="string"?r:r==null?void 0:r.encoding;if(n&&n!="utf8")throw new Error('Only "utf8" encoding is supported in readFile');let i,o=null;ee(`[PromiseFs.readFile] path="${e}" encoding="${n}"`);try{if(o=await this._stat(e),!o.exists)throw ee(`[PromiseFs.readFile] path="${e}" n\xE3o existe (via _stat) \u2014 ENOENT direto, sem chamar o nativo`),new pi(e);let a=X.pathToUri(e);ee("[PromiseFs.readFile] stat=",o,`uri="${a}"`);let s=await It(a).readFile();i=new Uint8Array(s),ee(`[PromiseFs.readFile] sucesso, ${i.byteLength} bytes lidos`)}catch(a){throw typeof a=="string"&&a.includes("EISDIR")?new pi(e):a}return n==="utf8"?Bg(i):(i.toString=()=>Bg(i),i)}async writeFile(e,r,n){typeof r=="string"&&(r=oE(r)),ee(`[PromiseFs.writeFile] path="${e}" bytes=${r.byteLength}`);let i=X.pathToUri(e);try{let o=await It(i).exists();ee(`[PromiseFs.writeFile] uri="${i}" exists=${o}`),o||(ee("[PromiseFs.writeFile] arquivo n\xE3o existe, criando via createFile()"),await this.createFile(e));let a=r,s=a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer:a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength);await It(i).writeFile(s),ee("[PromiseFs.writeFile] sucesso")}catch(o){throw console.error(`[PromiseFs.writeFile] falhou para uri="${i}":`,o),o}}async unlink(e,r){ee(`[PromiseFs.unlink] path="${e}"`);try{let n=await this._stat(e);if(ee("[PromiseFs.unlink] stat=",n),n.exists){let i=X.pathToUri(e);ee(`[PromiseFs.unlink] deletando uri="${i}"`),await It(i).delete(),ee("[PromiseFs.unlink] sucesso")}else ee("[PromiseFs.unlink] path n\xE3o existe, nada a fazer")}catch(n){let i=n instanceof Error?n:new Error(String(n));throw i.message=`[PromiseFs.unlink()] ${i.message}`,console.error("[PromiseFs.unlink] erro:",i),i}}async readdir(e,r){ee(`[PromiseFs.readdir] path="${e}"`);let n=await this._stat(e);if(ee("[PromiseFs.readdir] stat=",n),!n.isDirectory)throw new Tg;let i=X.pathToUri(e);try{let a=(await It(i).lsDir()).map(s=>s.name);return ee(`[PromiseFs.readdir] uri="${i}" -> ${a.length} itens:`,a),a}catch(o){throw console.error(`[PromiseFs.readdir] falhou para uri="${i}":`,o),o}}async mkdir(e,r){ee(`[PromiseFs.mkdir] path="${e}"`);let n=await this._stat(e);if(ee("[PromiseFs.mkdir] stat=",n),n.exists)throw new Cg;let i=X.dirname(e),o=X.basename(e),a=X.pathToUri(i);ee(`[PromiseFs.mkdir] dirnamePath="${i}" dirnameUri="${a}" basename="${o}"`);try{let s=await It(a).createDirectory(o);return ee("[PromiseFs.mkdir] sucesso, result=",s),s}catch(s){throw console.error(`[PromiseFs.mkdir] falhou em dirnameUri="${a}" basename="${o}":`,s),typeof s=="string"&&s.includes("java.io.FileNotFoundException")?new pi:s}}async rmdir(e,r){return ee(`[PromiseFs.rmdir] path="${e}" (delegando para unlink)`),await this.unlink(e,r)}async rename(e,r){ee(`[PromiseFs.rename] oldPath="${e}" newPath="${r}"`);let n=X.basename(r),i=await this._stat(e);ee("[PromiseFs.rename] entry=",i,`basename="${n}"`);try{await It(i.url).renameTo(n),ee("[PromiseFs.rename] sucesso")}catch(o){throw console.error("[PromiseFs.rename] falhou:",o),o}}async _stat(e){let r;try{r=X.pathToUri(e)}catch(a){return Ag(`[PromiseFs._stat] path n\xE3o resolv\xEDvel ("${e}"), tratando como inexistente:`,(a==null?void 0:a.message)??a),{name:X.basename(e),url:"",isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}ee(`[PromiseFs._stat] path="${e}" uri="${r}"`);let n=It(r),i;try{let s=await n.stat();if(s.exists!==!1&&(s.isFile||s.isDirectory))return{...s,exists:!0}}catch(a){if(Ig(a))throw a;i=a}let o=!1;try{o=await n.exists()}catch(a){if(Ig(a))throw a;Ag(`[PromiseFs._stat] exists() falhou (tratando como inexistente) para uri="${r}":`,a)}if(o){if(i)throw i;return{...await n.stat(),exists:!0}}return{name:X.basename(e),url:r,isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}async stat(e,r){ee(`[PromiseFs.stat] path="${e}"`);let n=await this._stat(e);if(!n.exists)throw new pi;return iE(n)}async lstat(e,r){return await this.stat(e)}symlink(e,r){throw new Error("symlink not supported.")}readlink(e,r){throw new Error("readlink not supported")}async createFile(e){let r=X.dirname(e),n=X.basename(e),i=X.pathToUri(r);ee(`[PromiseFs.createFile] path="${e}" dirnamePath="${r}" dirnameUri="${i}" filename="${n}"`);try{let o=await It(i).createFile(n,"");return ee("[PromiseFs.createFile] sucesso, result=",o),o}catch(o){throw console.error(`[PromiseFs.createFile] falhou em dirnameUri="${i}" filename="${n}":`,o),o}}};var Ng=aE;function aE(t){var e,r;if(typeof t!="function")throw new Error("expected a function but got "+t);return function(){return e||(e=!0,r=t.apply(this,arguments),t=void 0),r}}function Rt(t,e=void 0){typeof t=="function"&&(e=t);let r=e;return e=Ng((i,...o)=>(i&&console.error("[FileSystem.wrapCallback] callback recebeu erro:",i),r==null?void 0:r(i,...o))),[(...i)=>e(null,...i),e]}var ra=class{constructor(){this.promises=new ta,this.readFile=this.readFile.bind(this),this.writeFile=this.writeFile.bind(this),this.unlink=this.unlink.bind(this),this.readdir=this.readdir.bind(this),this.mkdir=this.mkdir.bind(this),this.rmdir=this.rmdir.bind(this),this.rename=this.rename.bind(this),this.stat=this.stat.bind(this),this.lstat=this.lstat.bind(this),this.symlink=this.symlink.bind(this),this.readlink=this.readlink.bind(this)}writeFile(e,r,n,i){let[o,a]=Rt(n,i);this.promises.writeFile(e,r,n).then(o).catch(a)}readFile(e,r,n){let[i,o]=Rt(r,n);this.promises.readFile(e,r).then(i).catch(o)}unlink(e,r){let[n,i]=Rt(void 0,r);this.promises.unlink(e).then(n).catch(i)}readdir(e,r,n){let[i,o]=Rt(r,n);this.promises.readdir(e,r).then(i).catch(o)}mkdir(e,r,n){let[i,o]=Rt(r,n);this.promises.mkdir(e,r).then(i).catch(o)}rmdir(e,r,n){let[i,o]=Rt(r,n);this.promises.rmdir(e,r).then(i).catch(o)}rename(e,r,n){let[i,o]=Rt(n);this.promises.rename(e,r).then(i).catch(o)}stat(e,r,n){let[i,o]=Rt(r,n);this.promises.stat(e,r).then(i).catch(o)}lstat(e,r,n){let[i,o]=Rt(r,n);this.promises.lstat(e,r).then(i).catch(o)}symlink(e,r,n){throw new Error("symlink not supported.")}readlink(e,r,n){throw new Error("readlink not supported.")}};function $g(){if(window.Buffer||(window.Buffer=Fg.Buffer),!window.fs)try{let t=new ra;window.fs=t,window.pfs=t.promises,console.log("\u2705 Git environment configured successfully")}catch(t){console.error("\u274C Failed to setup Git environment:",t),window.fs={promises:{readFile:async()=>{throw new Error("FS not available")},writeFile:async()=>{throw new Error("FS not available")}}}}}function Mg(t){let e=acode.require("commands"),r=acode.require("palette"),n=()=>((async()=>{var o,a;let i;try{i=await Promise.resolve(t.getItems())}catch(s){console.error(`[${t.name}] failed to load items:`,s),(o=window.toast)==null||o.call(window,"Error loading list",2500);return}if(i.length===0){(a=window.toast)==null||a.call(window,t.placeholder??"No items found",2500);return}r(()=>i,s=>{t.onSelect(s)},t.placeholder??"Select...")})(),!0);return e.addCommand({name:t.name,description:t.description,bindKey:t.bindKey,exec:n}),()=>{e.removeCommand(t.name)}}function Ec(t,e,r={}){let n=new Map,i=p=>{let m=r.ignoreWhitespace?p.replace(/\s+/g,""):p,y=n.get(m);return y===void 0&&(y=n.size,n.set(m,y)),y},o=Int32Array.from(t,p=>i(p)),a=Int32Array.from(e,p=>i(p)),s=new Int32Array(a.length).fill(-1),d=Math.min(o.length,a.length),l=0;for(;l<d&&o[l]===a[l];)s[l]=l,l++;let c=0;for(;c<d-l&&o[o.length-1-c]===a[a.length-1-c];)s[a.length-1-c]=o.length-1-c,c++;let u=o.length-l-c,f=a.length-l-c;if(u===0||f===0)return s;let h=sE(o,l,u,a,l,f,r.maxEditDistance??1e3);for(let p=0;p<f;p++){let m=h[p];m>=0&&(s[l+p]=l+m)}return s}function sE(t,e,r,n,i,o,a){let s=new Int32Array(o).fill(-1),d=Math.min(r+o,a),l=d+1,c=new Int32Array(2*d+3),u=[],f=-1;for(let m=0;m<=d&&f<0;m++){u.push(c.slice(l-m,l+m+2));for(let y=-m;y<=m;y+=2){let g=y===-m||y!==m&&c[l+y-1]<c[l+y+1]?c[l+y+1]:c[l+y-1]+1,v=g-y;for(;g<r&&v<o&&t[e+g]===n[i+v];)g++,v++;if(c[l+y]=g,g>=r&&v>=o){f=m;break}}}if(f<0)return s;let h=r,p=o;for(let m=f;m>0;m--){let y=u[m],g=h-p,E=g===-m||g!==m&&y[g-1+m]<y[g+1+m]?g+1:g-1,C=y[E+m],S=C-E;for(;h>C&&p>S;)h--,p--,s[p]=h;h=C,p=S}for(;h>0&&p>0;)h--,p--,s[p]=h;return s}var Ze=class extends Error{constructor(e,r){super(r),this.name="BlameError",this.code=e}};var Lg=new TextDecoder("utf-8"),Cc=t=>t.split(/\r\n|\n|\r/),kc=()=>typeof performance<"u"?performance.now():Date.now(),cE=()=>new Promise(t=>setTimeout(t,0));function Sc(t){if(t!=null&&t.aborted)throw new Ze("ABORTED","blame cancelado")}function Dg(t){let e=[],r=0;for(let n=1;n<=t.length;n++)(n===t.length||t[n]!==t[r])&&(e.push({start:r,end:n,oid:t[r]}),r=n);return e}function lE(t){let e=t.commit.message.replace(/\s+$/,"");return{oid:t.oid,shortOid:t.oid.slice(0,7),authorName:t.commit.author.name,authorEmail:t.commit.author.email,timestamp:t.commit.author.timestamp,summary:e.split(`
`,1)[0].trim(),message:e}}async function Hg(t,e,r={}){let n=r.maxDepth??200,i=!!r.ignoreWhitespace,{signal:o}=r,a=await t.resolveHead();Sc(o);let s=await t.log(e,n);if(Sc(o),s.length===0)throw new Ze("NO_HISTORY","arquivo sem hist\xF3rico (nunca commitado)");let d=s.length>=n||s[s.length-1].boundary===!0,l=await t.readFileAt(s[0].oid,e);if(!l)throw new Ze("NO_HISTORY","arquivo n\xE3o existe na vers\xE3o mais recente");let c=Cc(Lg.decode(l)),u=c.length,f=new Array(u).fill(null),h=Int32Array.from({length:u},(E,C)=>C),p=u,m=c,y=kc();for(let E=0;E<s.length&&p>0;E++){let C=s[E],S=s[E+1];if(!S){for(let w=0;w<u;w++)h[w]>=0&&(f[w]=C.oid,h[w]=-1);p=0;break}let I=await t.readFileAt(S.oid,e);Sc(o);let b=I?Cc(Lg.decode(I)):[],x=Ec(b,m,{ignoreWhitespace:i});for(let w=0;w<u;w++){let _=h[w];if(_<0)continue;let T=x[_];T<0?(f[w]=C.oid,h[w]=-1,p--):h[w]=T}m=b,kc()-y>12&&(await cE(),y=kc())}let g=new Set;for(let E of f)E&&g.add(E);let v={};for(let E of s)g.has(E.oid)&&(v[E.oid]=lE(E));return{filepath:e,headOid:a,lines:c,lineOids:f,blocks:Dg(f),commits:v,truncated:d,hasWorkingChanges:!1}}function Ug(t,e,r={}){let n=Cc(e),i=Ec(t.lines,n,{ignoreWhitespace:r.ignoreWhitespace}),o=new Array(n.length),a=!1;for(let s=0;s<n.length;s++){let d=i[s];d>=0?o[s]=t.lineOids[d]:(o[s]=null,a=!0)}return!a&&n.length===t.lines.length?t:{...t,lines:n,lineOids:o,blocks:Dg(o),hasWorkingChanges:!0}}function dE(t,e){return e?new Promise((r,n)=>{let i=()=>n(new Ze("ABORTED","blame cancelado"));if(e.aborted){i();return}e.addEventListener("abort",i,{once:!0}),t.then(r,n).finally(()=>e.removeEventListener("abort",i))}):t}var na=class{constructor(e,r={}){this.cache=new Map;this.inFlight=new Map;this.noHistory=new Set;this.source=e,this.maxDepth=r.maxDepth??200,this.ignoreWhitespace=!!r.ignoreWhitespace,this.cacheSize=r.cacheSize??8}async get(e,r={}){let i=`${await this.source.resolveHead()}|${this.ignoreWhitespace?1:0}|${e}`;if(this.noHistory.has(i))throw new Ze("NO_HISTORY","arquivo sem hist\xF3rico");let o=this.cache.get(i);if(o)this.cache.delete(i),this.cache.set(i,o);else{let a=this.inFlight.get(i);a||(a=Hg(this.source,e,{maxDepth:this.maxDepth,ignoreWhitespace:this.ignoreWhitespace}).then(s=>(this.store(i,s),s)).catch(s=>{throw s instanceof Ze&&s.code==="NO_HISTORY"&&this.noHistory.add(i),s}).finally(()=>{this.inFlight.delete(i)}),this.inFlight.set(i,a)),o=await dE(a,r.signal)}return r.workingText===void 0?o:Ug(o,r.workingText,{ignoreWhitespace:this.ignoreWhitespace})}headOid(){return this.source.resolveHead()}invalidate(e){let r=e?`|${e}`:null,n=i=>!r||i.endsWith(r);for(let i of Array.from(this.cache.keys()))n(i)&&this.cache.delete(i);for(let i of Array.from(this.noHistory))n(i)&&this.noHistory.delete(i)}clear(){this.cache.clear(),this.noHistory.clear()}store(e,r){for(this.cache.set(e,r);this.cache.size>this.cacheSize;){let n=this.cache.keys().next().value;if(n===void 0)break;this.cache.delete(n)}}};function Tc(t){let e=t;return(e==null?void 0:e.code)==="NotFoundError"||(e==null?void 0:e.name)==="NotFoundError"}function Gg(t){let{git:e,fs:r,dir:n,onRead:i}=t,o=t.ref??"HEAD",a={},s=new Map,d=new Map,l=new Map;function c(m,y,g){let v=m.get(y);return v||(v=g().catch(E=>{throw m.delete(y),E}),m.set(y,v)),v}let u=m=>c(s,m,async()=>{i==null||i("commit");let y=await e.readCommit({fs:r,dir:n,oid:m,cache:a});return{oid:y.oid,commit:y.commit}}),f=m=>c(d,m,async()=>(i==null||i("tree"),(await e.readTree({fs:r,dir:n,oid:m,cache:a})).tree)),h=m=>c(l,m,async()=>{i==null||i("blob");let y=await e.readBlob({fs:r,dir:n,oid:m,cache:a});for(;l.size>=128;){let g=l.keys().next().value;if(g===void 0)break;l.delete(g)}return y.blob});async function p(m,y){let g;try{g=(await u(m)).commit.tree}catch(E){if(Tc(E))return null;throw E}let v=y.split("/");for(let E=0;E<v.length;E++){let S=(await f(g)).find(I=>I.path===v[E]);if(!S)return null;if(E===v.length-1)return S.type==="blob"?S.oid:null;if(S.type!=="tree")return null;g=S.oid}return null}return{resolveHead:()=>e.resolveRef({fs:r,dir:n,ref:o}),log:async(m,y)=>{var I;let g;try{g=await e.resolveRef({fs:r,dir:n,ref:o})}catch(b){if(Tc(b))return[];throw b}let v=g,E=await p(g,m);if(E===null)return[];let C=[],S="limit";for(let b=0;b<5e3;b++){let x=await u(v),w=x.commit.parent[0],_=w?await p(w,m):null;if(_!==E&&(C.push(x),C.length>=y)){S="depth";break}if(!w||_===null){S="end";break}v=w,E=_}if(S==="limit"&&((I=C[C.length-1])==null?void 0:I.oid)!==v){let b=await u(v);C.push({...b,boundary:!0})}return C},readFileAt:async(m,y)=>{try{let g=await p(m,y);return g?await h(g):null}catch(g){if(Tc(g))return null;throw g}}}}function zg(t,e=Date.now()/1e3,r=365){let n=Math.max(0,e-t)/86400;return Math.min(1,n/r)}function jg(t){return`hsl(${Math.round(40+175*Math.min(1,Math.max(0,t)))} 70% 55%)`}var qg="hsl(40 95% 55%)";function ia(t,e,r){return`${t} ${t===1?e:r}`}function Ac(t,e=Date.now()/1e3){let r=Math.max(0,e-t);if(r<60)return"agora";let n=Math.floor(r/60);if(n<60)return`h\xE1 ${n} min`;let i=Math.floor(n/60);if(i<24)return`h\xE1 ${i} h`;let o=Math.floor(i/24);return o<7?`h\xE1 ${ia(o,"dia","dias")}`:o<30?`h\xE1 ${ia(Math.floor(o/7),"semana","semanas")}`:o<365?`h\xE1 ${ia(Math.floor(o/30),"m\xEAs","meses")}`:`h\xE1 ${ia(Math.floor(o/365),"ano","anos")}`}function oa(t,e){let r=0,n=t.length-1;for(;r<=n;){let i=r+n>>1,o=t[i];if(e<o.start)n=i-1;else if(e>=o.end)r=i+1;else return i}return-1}function Wg(t,e){let r=oa(t,e);return r<0?null:t[r]}function Zg(t,e,r){let n=oa(t,e);return n<0?null:t[n+r]??null}function Ic(t,e,r){if(!t||!e)return null;let n;if(t.startsWith("content://")||t.startsWith("file://"))try{n=X.uriToPath(t)}catch{return null}else n=t;let i=X.join(n,e),o=r.endsWith("/")?r:r+"/";if(!i.startsWith(o))return null;let a=i.slice(o.length);return a?a.replace(/^\/+|\/+$/g,""):null}var uE=250,fE=350,hE=12,aa=class{constructor(e){this.enabled=!1;this.timer=null;this.debounce=null;this.rafId=0;this.token=0;this.view=null;this.gutterEl=null;this.pillEl=null;this.sheetEl=null;this.service=null;this.serviceDir=null;this.result=null;this.resultPath=null;this.lastDoc=null;this.lastPath=null;this.lastCursorLine=-1;this.lastHeadOid=null;this.headCheckInFlight=!1;this.ticksSinceHeadCheck=0;this.lastError="";this.errorLogged=!1;this.onScroll=()=>this.scheduleRender();this.onGutterClick=e=>{var o,a;let r=(a=(o=e.target).closest)==null?void 0:a.call(o,".gl-blame-bar");if(!r||!this.result)return;let n=Number(r.dataset.start),i=this.result.blocks.find(s=>s.start===n);i&&this.openSheet(i.start)};this.getRepo=e.getRepo,this.ignoreWhitespace=!!e.ignoreWhitespace,this.getAppearance=e.getAppearance??(()=>({gutter:"left",inline:!0}))}get isEnabled(){return this.enabled}start(){this.enabled||(this.enabled=!0,this.timer=setInterval(()=>this.tick(),uE),this.tick())}stop(){this.enabled=!1,this.timer&&clearInterval(this.timer),this.debounce&&clearTimeout(this.debounce),this.timer=null,this.debounce=null,this.token++,this.result=null,this.resultPath=null,this.lastPath=null,this.lastHeadOid=null,this.ticksSinceHeadCheck=0,this.lastDoc=null,this.detach()}toggle(){return this.enabled?this.stop():this.start(),this.enabled}refresh(){this.lastDoc=null,this.lastError=""}redraw(){this.scheduleRender()}jumpBlock(e){var s;let r=this.view,n=this.result;if(!r||!n)return;let i=r.state.doc;if(i.lines!==n.lines.length)return;let o=i.lineAt(r.state.selection.main.head).number-1,a=Zg(n.blocks,o,e);if(!a){(s=window.toast)==null||s.call(window,e===1?"\xDAltimo bloco":"Primeiro bloco",1200);return}r.dispatch({selection:{anchor:i.line(a.start+1).from},scrollIntoView:!0})}diagnose(){let e,r;try{e=editorManager==null?void 0:editorManager.editor,r=editorManager==null?void 0:editorManager.activeFile}catch{}let n=this.getRepo(),i=n?Ic((r==null?void 0:r.location)??null,(r==null?void 0:r.filename)??null,n.dir):null;return[`ligado: ${this.enabled?"sim":"n\xE3o"}`,`editor: ${e?"ok":"n\xE3o"}`,`repo: ${n?n.dir:"n\xE3o detectado"}`,`arquivo: ${i??"fora do repo / nenhum"}`,`blame: ${this.result?this.result.blocks.length+" blocos":"sem resultado"}`,this.lastError?`erro: ${this.lastError}`:""].filter(Boolean).join(" | ")}tick(){try{this.tickInner()}catch(e){this.lastError=e instanceof Error?e.message:String(e),this.errorLogged||(this.errorLogged=!0,console.error("[Blame] erro no ciclo:",e))}}tickInner(){var s;if(!this.enabled)return;let e=editorManager==null?void 0:editorManager.editor,r=this.getRepo();if(!((e==null?void 0:e.dom)instanceof Element)||!r){this.detach();return}(e!==this.view||!((s=e.dom)!=null&&s.isConnected))&&this.attach(e);let n=editorManager.activeFile,i=Ic((n==null?void 0:n.location)??null,(n==null?void 0:n.filename)??null,r.dir);if(!i){this.result&&(this.result=null,this.resultPath=null,this.scheduleRender()),this.lastPath=null;return}let o=e.state.doc;(i!==this.lastPath||o!==this.lastDoc||r.dir!==this.serviceDir)&&(this.lastPath=i,this.lastDoc=o,this.scheduleBlame(r,i)),++this.ticksSinceHeadCheck>=hE&&(this.ticksSinceHeadCheck=0,this.checkHead(r));let a=o.lineAt(e.state.selection.main.head).number;a!==this.lastCursorLine&&(this.lastCursorLine=a,this.scheduleRender())}async checkHead(e){if(!(this.headCheckInFlight||document.hidden)){this.headCheckInFlight=!0;try{let r=await this.getService(e).headOid();if(!this.enabled)return;let n=this.lastHeadOid!==null&&r!==this.lastHeadOid;this.lastHeadOid=r,n&&this.refresh()}catch{}finally{this.headCheckInFlight=!1}}}scheduleBlame(e,r){this.resultPath!==r&&(this.result=null,this.resultPath=r,this.scheduleRender()),this.debounce&&clearTimeout(this.debounce),this.debounce=setTimeout(()=>{this.runBlame(e,r)},fE)}getService(e){return(!this.service||this.serviceDir!==e.dir)&&(this.service=new na(Gg({git:Do,fs:window.fs,dir:e.dir}),{ignoreWhitespace:this.ignoreWhitespace}),this.serviceDir=e.dir),this.service}async runBlame(e,r){let n=this.view;if(!n||!this.enabled)return;let i=++this.token;try{let o=n.state.doc.toString(),a=await this.getService(e).get(r,{workingText:o});if(i!==this.token)return;this.result=a,this.resultPath=r}catch(o){if(i!==this.token)return;o instanceof Ze||console.warn("[Blame]",o),this.lastError=o instanceof Error?o.message:String(o),this.result=null}this.scheduleRender()}attach(e){this.detach(),this.view=e;let r=e.dom;getComputedStyle(r).position==="static"&&(r.style.position="relative");let n=document.createElement("div");n.className="gl-blame-gutter",n.addEventListener("click",this.onGutterClick);let i=document.createElement("div");i.className="gl-blame-pill",r.append(n,i),e.scrollDOM.addEventListener("scroll",this.onScroll,{passive:!0}),this.gutterEl=n,this.pillEl=i,this.lastDoc=null,this.lastCursorLine=-1}detach(){var e,r,n,i,o;this.closeSheet(),this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0;try{(r=(e=this.view)==null?void 0:e.scrollDOM)==null||r.removeEventListener("scroll",this.onScroll)}catch{}(n=this.gutterEl)==null||n.removeEventListener("click",this.onGutterClick),(i=this.gutterEl)==null||i.remove(),(o=this.pillEl)==null||o.remove(),this.gutterEl=null,this.pillEl=null,this.view=null}scheduleRender(){this.rafId||(this.rafId=requestAnimationFrame(()=>this.render()))}render(){this.rafId=0;let e=this.view,r=this.gutterEl,n=this.pillEl;if(!e||!r||!n)return;let i=this.result,o=e.state.doc;r.replaceChildren(),n.style.display="none";let a=this.getAppearance(),s=a.gutter!=="off";if(!i||o.lines!==i.lines.length)return;let d=e.dom.getBoundingClientRect(),l=e.documentTop-d.top,c=e.dom.querySelector(".cm-gutters"),u=c==null?void 0:c.getBoundingClientRect(),f=u?u.left-d.left:0,h=u?u.width:0;r.style.left=(a.gutter==="inner"?f+h+2:f)+"px";let p=o.lineAt(e.viewport.from).number-1,m=o.lineAt(e.viewport.to).number-1,y=o.lineAt(e.state.selection.main.head).number-1,g=Wg(i.blocks,y),v=document.createDocumentFragment(),E=s?Math.max(0,oa(i.blocks,p)):i.blocks.length;for(;E<i.blocks.length;E++){let w=i.blocks[E];if(w.start>m)break;let _=e.lineBlockAt(o.line(w.start+1).from).top+l,T=e.lineBlockAt(o.line(w.end).from).bottom+l,A=w.oid?i.commits[w.oid]:null,O=document.createElement("div");O.className="gl-blame-bar",O.style.top=_+"px",O.style.height=Math.max(2,T-_)+"px",O.style.setProperty("--gl-c",A?jg(zg(A.timestamp)):qg),g&&w.oid&&g.oid===w.oid&&O.classList.add("is-active"),O.dataset.start=String(w.start),v.appendChild(O)}if(r.appendChild(v),!g||!a.inline)return;let C=g.oid?i.commits[g.oid]:null;n.textContent=C?`${C.authorName} \u2022 ${Ac(C.timestamp)} \u2022 ${C.summary}`:"N\xE3o commitado";let S=o.line(y+1),I=e.coordsAtPos(S.to);if(!I)return;let b=I.right-d.left+24,x=d.width-b-28;x<60||(n.style.left=b+"px",n.style.top=I.top-d.top+"px",n.style.maxWidth=x+"px",n.style.height=I.bottom-I.top+"px",n.style.display="block")}openSheet(e){let r=this.view,n=this.result;if(!r||!n)return;let i=n.blocks.find(f=>f.start===e);if(!i)return;this.closeSheet();let o=i.oid?n.commits[i.oid]:null,a=document.createElement("div");a.className="gl-blame-sheet";let s=document.createElement("h4"),d=document.createElement("p"),l=document.createElement("p");if(o){s.textContent=o.summary||"(no message)",d.textContent=`${o.authorName} \u2022 ${o.shortOid} \u2022 ${Ac(o.timestamp)} (${new Date(o.timestamp*1e3).toLocaleString("pt-BR")})`;let f=o.message.split(`
`).slice(1).join(`
`).trim();l.textContent=f,l.hidden=!f}else s.textContent="Lines not yet committed",d.textContent=`Linhas ${i.start+1}\u2013${i.end}`,l.hidden=!0;if(a.append(s,d,l),n.truncated){let f=document.createElement("p");f.textContent="Limited history: the age may be greater than what is shown.",a.appendChild(f)}let c=document.createElement("div");c.className="gl-row";let u=(f,h)=>{let p=document.createElement("button");return p.type="button",p.textContent=f,p.addEventListener("click",h),p};c.append(u("\u2039 Next",()=>{this.closeSheet(),this.jumpBlock(-1)}),u("Previous \u203A",()=>{this.closeSheet(),this.jumpBlock(1)}),u("Close",()=>this.closeSheet())),a.appendChild(c),r.dom.appendChild(a),this.sheetEl=a}closeSheet(){var e;(e=this.sheetEl)==null||e.remove(),this.sheetEl=null}};var pE=`@charset "UTF-8";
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
  border-radius: var(--tile-radius);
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
  bottom: 8px;
  z-index: 20;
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
.gl-guide__refresh {
  min-width: 32px;
  min-height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}
.gl-guide__refresh svg {
  width: 16px;
  height: 16px;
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
  padding: 5px;
  text-align: center;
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
}`;document.head.appendChild(document.createElement("style")).appendChild(document.createTextNode(pE));var Vg="gitlens.openPage",mE=new Set(["githubToken","gitlabToken"]);function gE(t){return mE.has(t)}var Rc=class{constructor(){this.baseUrl="";this.sidebarAppId=mi.id;this.iconClass="Gitlens_Acode";this.sidebar=null;this.visibilityObserver=null;this.gitlensPage=null;this.blameRepoWatcher=null;this.blameAppearance={gutter:"left",inline:!0};this.blame=new aa({getRepo:()=>this.getBlameRepo(),getAppearance:()=>this.blameAppearance});this.sidebarApps=null;this.cleanupCheckoutCommand=null}async init(e,r,n){await $g(),this.sidebarApps=acode.require("sidebarApps"),acode.addIcon(this.iconClass,`${this.baseUrl}assets/icon.svg`),this.addSidebarApp(),this.registerCommands(),this.blameRepoWatcher=new Er,Bm(()=>At.get("excludeGlobs")),this.applyBlameSettings()}registerCommands(){this.gitlensPage=Eg(()=>this.getActiveRepo());let e=acode.require("commands");e.addCommand({name:Vg,description:"GitLens: Open Commits Graph",bindKey:{win:"Ctrl-Alt-G",mac:"Command-Alt-G"},exec:()=>{var r;return(r=this.gitlensPage)==null||r.open(),!0}}),e.addCommand({name:"gitlens.toggleBlame",description:"GitLens: Toggle Blame",bindKey:{win:"Ctrl-Alt-B"},exec:()=>{var n;let r=this.blame.toggle();return At.set("blameEnabled",r),(n=window.toast)==null||n.call(window,r?"Blame Actived":"Blame desativado",1500),!0}}),e.addCommand({name:"gitlens.blameNext",description:"GitLens: Next Blame Block",bindKey:{win:"Ctrl-Alt-J"},exec:()=>(this.blame.jumpBlock(1),!0)}),e.addCommand({name:"gitlens.blameDiagnose",description:"GitLens: Blame Diagnose",exec:()=>{var r;return(r=window.toast)==null||r.call(window,this.blame.diagnose(),6e3),!0}}),e.addCommand({name:"gitlens.blamePrev",description:"GitLens: Previous Blame Block",bindKey:{win:"Ctrl-Alt-K"},exec:()=>(this.blame.jumpBlock(-1),!0)}),this.cleanupCheckoutCommand=Mg({name:"gitlens.checkoutBranch",description:"GitLens: Switch branches",placeholder:"Select the branch...",getItems:async()=>{var n;let r=this.getActiveRepo();return r?r.listBranches():((n=window.toast)==null||n.call(window,"Nenhum reposit\xF3rio Git ativo",2500),[])},onSelect:async r=>{var i;let n=this.getActiveRepo();if(n)try{await n.checkoutBranch(r),(i=window.toast)==null||i.call(window,`Branch: ${r}`,2e3)}catch(o){ae(o)}}})}applyBlameSettings(){let e=At.getAll();this.blameAppearance={gutter:e.blameGutterPosition,inline:e.showBlameInline},e.blameEnabled&&!this.blame.isEnabled?this.blame.start():!e.blameEnabled&&this.blame.isEnabled?this.blame.stop():this.blame.redraw()}getBlameRepo(){var n;let e=this.getActiveRepo();if(e)return e;let r=(n=this.blameRepoWatcher)==null?void 0:n.get();return(r==null?void 0:r.status)==="ready"?{dir:r.dir}:null}getActiveRepo(){var e,r;return((r=(e=this.sidebar)==null?void 0:e.getActiveRepo)==null?void 0:r.call(e))??null}addSidebarApp(){this.sidebarApps&&this.sidebarApps.add(this.iconClass,this.sidebarAppId,"Git Lens Acode",e=>{e.className="container-sidebar-lens";let r=document.createElement("div");r.className="container-sidebar-lens__body",r.addEventListener("touchstart",n=>n.stopPropagation(),{passive:!0}),r.addEventListener("touchmove",n=>n.stopPropagation(),{passive:!0}),r.innerHTML="",this.sidebar=new Yo(r,{onCommit:()=>this.blame.refresh()}),e.appendChild(r),this.visibilityObserver=new IntersectionObserver(([n])=>{var i;(i=this.sidebar)==null||i.setVisible(n.isIntersecting)}),this.visibilityObserver.observe(e)},!1,()=>{var e;(e=this.sidebar)==null||e.refreshHeadNow()})}get setting(){let e=At.getAll();return{list:yc.map(n=>{if(n.type==="boolean")return{key:n.key,text:n.label,checkbox:!!e[n.key]};if(n.type==="select"){let i=n.options??[];return{key:n.key,text:n.label,select:i,value:e[n.key],valueText:o=>{var a;return((a=i.find(([s])=>s===o))==null?void 0:a[1])??String(o)}}}if(n.type==="password"){let i=!!e[n.key];return{key:n.key,text:n.label,prompt:!0,promptType:"password",value:"",valueText:()=>i?"\u2022".repeat(8):"N\xE3o definido"}}return{key:n.key,text:n.label,prompt:!0,promptType:n.type,value:e[n.key]}}),cb:(n,i)=>{if(gE(n)){Sg(n,String(i??""));return}let o=yc.find(s=>s.key===n),a=(o==null?void 0:o.type)==="number"?Number(i):i;At.set(n,a),(n==="blameEnabled"||n==="showBlameInline"||n==="blameGutterPosition")&&this.applyBlameSettings()}}}async destroy(){var r,n,i,o,a;(r=this.visibilityObserver)==null||r.disconnect(),this.visibilityObserver=null,this.sidebarApps&&this.sidebarApps.remove(this.sidebarAppId),(n=this.sidebar)==null||n.destroy();let e=acode.require("commands");e.removeCommand(Vg);for(let s of["gitlens.toggleBlame","gitlens.blameNext","gitlens.blamePrev","gitlens.blameDiagnose"])try{e.removeCommand(s)}catch{}this.blame.stop(),(i=this.blameRepoWatcher)==null||i.destroy(),this.blameRepoWatcher=null,(o=this.cleanupCheckoutCommand)==null||o.call(this),this.cleanupCheckoutCommand=null,(a=this.gitlensPage)==null||a.close(),this.gitlensPage=null,console.log("Plugin destru\xEDdo")}};if(window.acode){let t=new Rc;acode.setPluginInit(mi.id,async(e,r,{cacheFileUrl:n,cacheFile:i})=>{t.baseUrl=e.endsWith("/")?e:`${e}/`,await t.init(r,i,n)},t.setting),acode.setPluginUnmount(mi.id,()=>{t.destroy()})}})();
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
