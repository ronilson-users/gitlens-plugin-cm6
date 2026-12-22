"use strict";(()=>{var C0=Object.create;var ka=Object.defineProperty;var T0=Object.getOwnPropertyDescriptor;var S0=Object.getOwnPropertyNames;var A0=Object.getPrototypeOf,I0=Object.prototype.hasOwnProperty;var $=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),R0=(t,e)=>{for(var r in e)ka(t,r,{get:e[r],enumerable:!0})},O0=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of S0(e))!I0.call(t,i)&&i!==r&&ka(t,i,{get:()=>e[i],enumerable:!(n=T0(e,i))||n.enumerable});return t};var it=(t,e,r)=>(r=t!=null?C0(A0(t)):{},O0(e||!t||!t.__esModule?ka(r,"default",{value:t,enumerable:!0}):r,t));var Kc=$((y2,Sa)=>{typeof Object.create=="function"?Sa.exports=function(e,r){r&&(e.super_=r,e.prototype=Object.create(r.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:Sa.exports=function(e,r){if(r){e.super_=r;var n=function(){};n.prototype=r.prototype,e.prototype=new n,e.prototype.constructor=e}}});var Jc=$(Ci=>{"use strict";Ci.byteLength=G0;Ci.toByteArray=j0;Ci.fromByteArray=Z0;var at=[],ze=[],U0=typeof Uint8Array<"u"?Uint8Array:Array,Aa="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(Jt=0,Xc=Aa.length;Jt<Xc;++Jt)at[Jt]=Aa[Jt],ze[Aa.charCodeAt(Jt)]=Jt;var Jt,Xc;ze[45]=62;ze[95]=63;function Yc(t){var e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var r=t.indexOf("=");r===-1&&(r=e);var n=r===e?0:4-r%4;return[r,n]}function G0(t){var e=Yc(t),r=e[0],n=e[1];return(r+n)*3/4-n}function z0(t,e,r){return(e+r)*3/4-r}function j0(t){var e,r=Yc(t),n=r[0],i=r[1],o=new U0(z0(t,n,i)),a=0,s=i>0?n-4:n,d;for(d=0;d<s;d+=4)e=ze[t.charCodeAt(d)]<<18|ze[t.charCodeAt(d+1)]<<12|ze[t.charCodeAt(d+2)]<<6|ze[t.charCodeAt(d+3)],o[a++]=e>>16&255,o[a++]=e>>8&255,o[a++]=e&255;return i===2&&(e=ze[t.charCodeAt(d)]<<2|ze[t.charCodeAt(d+1)]>>4,o[a++]=e&255),i===1&&(e=ze[t.charCodeAt(d)]<<10|ze[t.charCodeAt(d+1)]<<4|ze[t.charCodeAt(d+2)]>>2,o[a++]=e>>8&255,o[a++]=e&255),o}function W0(t){return at[t>>18&63]+at[t>>12&63]+at[t>>6&63]+at[t&63]}function q0(t,e,r){for(var n,i=[],o=e;o<r;o+=3)n=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255),i.push(W0(n));return i.join("")}function Z0(t){for(var e,r=t.length,n=r%3,i=[],o=16383,a=0,s=r-n;a<s;a+=o)i.push(q0(t,a,a+o>s?s:a+o));return n===1?(e=t[r-1],i.push(at[e>>2]+at[e<<4&63]+"==")):n===2&&(e=(t[r-2]<<8)+t[r-1],i.push(at[e>>10]+at[e>>4&63]+at[e<<2&63]+"=")),i.join("")}});var Qc=$(Ia=>{Ia.read=function(t,e,r,n,i){var o,a,s=i*8-n-1,d=(1<<s)-1,l=d>>1,c=-7,u=r?i-1:0,f=r?-1:1,h=t[e+u];for(u+=f,o=h&(1<<-c)-1,h>>=-c,c+=s;c>0;o=o*256+t[e+u],u+=f,c-=8);for(a=o&(1<<-c)-1,o>>=-c,c+=n;c>0;a=a*256+t[e+u],u+=f,c-=8);if(o===0)o=1-l;else{if(o===d)return a?NaN:(h?-1:1)*(1/0);a=a+Math.pow(2,n),o=o-l}return(h?-1:1)*a*Math.pow(2,o-n)};Ia.write=function(t,e,r,n,i,o){var a,s,d,l=o*8-i-1,c=(1<<l)-1,u=c>>1,f=i===23?Math.pow(2,-24)-Math.pow(2,-77):0,h=n?0:o-1,p=n?1:-1,m=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(s=isNaN(e)?1:0,a=c):(a=Math.floor(Math.log(e)/Math.LN2),e*(d=Math.pow(2,-a))<1&&(a--,d*=2),a+u>=1?e+=f/d:e+=f*Math.pow(2,1-u),e*d>=2&&(a++,d/=2),a+u>=c?(s=0,a=c):a+u>=1?(s=(e*d-1)*Math.pow(2,i),a=a+u):(s=e*Math.pow(2,u-1)*Math.pow(2,i),a=0));i>=8;t[r+h]=s&255,h+=p,s/=256,i-=8);for(a=a<<i|s,l+=i;l>0;t[r+h]=a&255,h+=p,a/=256,l-=8);t[r+h-p]|=m*128}});var pn=$(Ir=>{"use strict";var Ra=Jc(),Sr=Qc(),el=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;Ir.Buffer=R;Ir.SlowBuffer=Q0;Ir.INSPECT_MAX_BYTES=50;var Ti=2147483647;Ir.kMaxLength=Ti;R.TYPED_ARRAY_SUPPORT=V0();!R.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function V0(){try{let t=new Uint8Array(1),e={foo:function(){return 42}};return Object.setPrototypeOf(e,Uint8Array.prototype),Object.setPrototypeOf(t,e),t.foo()===42}catch{return!1}}Object.defineProperty(R.prototype,"parent",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.buffer}});Object.defineProperty(R.prototype,"offset",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.byteOffset}});function vt(t){if(t>Ti)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,R.prototype),e}function R(t,e,r){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return Na(t)}return il(t,e,r)}R.poolSize=8192;function il(t,e,r){if(typeof t=="string")return X0(t,e);if(ArrayBuffer.isView(t))return Y0(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(st(t,ArrayBuffer)||t&&st(t.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(st(t,SharedArrayBuffer)||t&&st(t.buffer,SharedArrayBuffer)))return Ba(t,e,r);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let n=t.valueOf&&t.valueOf();if(n!=null&&n!==t)return R.from(n,e,r);let i=J0(t);if(i)return i;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return R.from(t[Symbol.toPrimitive]("string"),e,r);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}R.from=function(t,e,r){return il(t,e,r)};Object.setPrototypeOf(R.prototype,Uint8Array.prototype);Object.setPrototypeOf(R,Uint8Array);function ol(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function K0(t,e,r){return ol(t),t<=0?vt(t):e!==void 0?typeof r=="string"?vt(t).fill(e,r):vt(t).fill(e):vt(t)}R.alloc=function(t,e,r){return K0(t,e,r)};function Na(t){return ol(t),vt(t<0?0:$a(t)|0)}R.allocUnsafe=function(t){return Na(t)};R.allocUnsafeSlow=function(t){return Na(t)};function X0(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!R.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let r=al(t,e)|0,n=vt(r),i=n.write(t,e);return i!==r&&(n=n.slice(0,i)),n}function Oa(t){let e=t.length<0?0:$a(t.length)|0,r=vt(e);for(let n=0;n<e;n+=1)r[n]=t[n]&255;return r}function Y0(t){if(st(t,Uint8Array)){let e=new Uint8Array(t);return Ba(e.buffer,e.byteOffset,e.byteLength)}return Oa(t)}function Ba(t,e,r){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(r||0))throw new RangeError('"length" is outside of buffer bounds');let n;return e===void 0&&r===void 0?n=new Uint8Array(t):r===void 0?n=new Uint8Array(t,e):n=new Uint8Array(t,e,r),Object.setPrototypeOf(n,R.prototype),n}function J0(t){if(R.isBuffer(t)){let e=$a(t.length)|0,r=vt(e);return r.length===0||t.copy(r,0,0,e),r}if(t.length!==void 0)return typeof t.length!="number"||Ma(t.length)?vt(0):Oa(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Oa(t.data)}function $a(t){if(t>=Ti)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Ti.toString(16)+" bytes");return t|0}function Q0(t){return+t!=t&&(t=0),R.alloc(+t)}R.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==R.prototype};R.compare=function(e,r){if(st(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),st(r,Uint8Array)&&(r=R.from(r,r.offset,r.byteLength)),!R.isBuffer(e)||!R.isBuffer(r))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===r)return 0;let n=e.length,i=r.length;for(let o=0,a=Math.min(n,i);o<a;++o)if(e[o]!==r[o]){n=e[o],i=r[o];break}return n<i?-1:i<n?1:0};R.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};R.concat=function(e,r){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return R.alloc(0);let n;if(r===void 0)for(r=0,n=0;n<e.length;++n)r+=e[n].length;let i=R.allocUnsafe(r),o=0;for(n=0;n<e.length;++n){let a=e[n];if(st(a,Uint8Array))o+a.length>i.length?(R.isBuffer(a)||(a=R.from(a)),a.copy(i,o)):Uint8Array.prototype.set.call(i,a,o);else if(R.isBuffer(a))a.copy(i,o);else throw new TypeError('"list" argument must be an Array of Buffers');o+=a.length}return i};function al(t,e){if(R.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||st(t,ArrayBuffer))return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let r=t.length,n=arguments.length>2&&arguments[2]===!0;if(!n&&r===0)return 0;let i=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return r;case"utf8":case"utf-8":return Pa(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return r*2;case"hex":return r>>>1;case"base64":return ml(t).length;default:if(i)return n?-1:Pa(t).length;e=(""+e).toLowerCase(),i=!0}}R.byteLength=al;function ew(t,e,r){let n=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((r===void 0||r>this.length)&&(r=this.length),r<=0)||(r>>>=0,e>>>=0,r<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return dw(this,e,r);case"utf8":case"utf-8":return cl(this,e,r);case"ascii":return cw(this,e,r);case"latin1":case"binary":return lw(this,e,r);case"base64":return aw(this,e,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return uw(this,e,r);default:if(n)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),n=!0}}R.prototype._isBuffer=!0;function Qt(t,e,r){let n=t[e];t[e]=t[r],t[r]=n}R.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let r=0;r<e;r+=2)Qt(this,r,r+1);return this};R.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let r=0;r<e;r+=4)Qt(this,r,r+3),Qt(this,r+1,r+2);return this};R.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let r=0;r<e;r+=8)Qt(this,r,r+7),Qt(this,r+1,r+6),Qt(this,r+2,r+5),Qt(this,r+3,r+4);return this};R.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?cl(this,0,e):ew.apply(this,arguments)};R.prototype.toLocaleString=R.prototype.toString;R.prototype.equals=function(e){if(!R.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:R.compare(this,e)===0};R.prototype.inspect=function(){let e="",r=Ir.INSPECT_MAX_BYTES;return e=this.toString("hex",0,r).replace(/(.{2})/g,"$1 ").trim(),this.length>r&&(e+=" ... "),"<Buffer "+e+">"};el&&(R.prototype[el]=R.prototype.inspect);R.prototype.compare=function(e,r,n,i,o){if(st(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),!R.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(r===void 0&&(r=0),n===void 0&&(n=e?e.length:0),i===void 0&&(i=0),o===void 0&&(o=this.length),r<0||n>e.length||i<0||o>this.length)throw new RangeError("out of range index");if(i>=o&&r>=n)return 0;if(i>=o)return-1;if(r>=n)return 1;if(r>>>=0,n>>>=0,i>>>=0,o>>>=0,this===e)return 0;let a=o-i,s=n-r,d=Math.min(a,s),l=this.slice(i,o),c=e.slice(r,n);for(let u=0;u<d;++u)if(l[u]!==c[u]){a=l[u],s=c[u];break}return a<s?-1:s<a?1:0};function sl(t,e,r,n,i){if(t.length===0)return-1;if(typeof r=="string"?(n=r,r=0):r>2147483647?r=2147483647:r<-2147483648&&(r=-2147483648),r=+r,Ma(r)&&(r=i?0:t.length-1),r<0&&(r=t.length+r),r>=t.length){if(i)return-1;r=t.length-1}else if(r<0)if(i)r=0;else return-1;if(typeof e=="string"&&(e=R.from(e,n)),R.isBuffer(e))return e.length===0?-1:tl(t,e,r,n,i);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?i?Uint8Array.prototype.indexOf.call(t,e,r):Uint8Array.prototype.lastIndexOf.call(t,e,r):tl(t,[e],r,n,i);throw new TypeError("val must be string, number or Buffer")}function tl(t,e,r,n,i){let o=1,a=t.length,s=e.length;if(n!==void 0&&(n=String(n).toLowerCase(),n==="ucs2"||n==="ucs-2"||n==="utf16le"||n==="utf-16le")){if(t.length<2||e.length<2)return-1;o=2,a/=2,s/=2,r/=2}function d(c,u){return o===1?c[u]:c.readUInt16BE(u*o)}let l;if(i){let c=-1;for(l=r;l<a;l++)if(d(t,l)===d(e,c===-1?0:l-c)){if(c===-1&&(c=l),l-c+1===s)return c*o}else c!==-1&&(l-=l-c),c=-1}else for(r+s>a&&(r=a-s),l=r;l>=0;l--){let c=!0;for(let u=0;u<s;u++)if(d(t,l+u)!==d(e,u)){c=!1;break}if(c)return l}return-1}R.prototype.includes=function(e,r,n){return this.indexOf(e,r,n)!==-1};R.prototype.indexOf=function(e,r,n){return sl(this,e,r,n,!0)};R.prototype.lastIndexOf=function(e,r,n){return sl(this,e,r,n,!1)};function tw(t,e,r,n){r=Number(r)||0;let i=t.length-r;n?(n=Number(n),n>i&&(n=i)):n=i;let o=e.length;n>o/2&&(n=o/2);let a;for(a=0;a<n;++a){let s=parseInt(e.substr(a*2,2),16);if(Ma(s))return a;t[r+a]=s}return a}function rw(t,e,r,n){return Si(Pa(e,t.length-r),t,r,n)}function nw(t,e,r,n){return Si(mw(e),t,r,n)}function iw(t,e,r,n){return Si(ml(e),t,r,n)}function ow(t,e,r,n){return Si(gw(e,t.length-r),t,r,n)}R.prototype.write=function(e,r,n,i){if(r===void 0)i="utf8",n=this.length,r=0;else if(n===void 0&&typeof r=="string")i=r,n=this.length,r=0;else if(isFinite(r))r=r>>>0,isFinite(n)?(n=n>>>0,i===void 0&&(i="utf8")):(i=n,n=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let o=this.length-r;if((n===void 0||n>o)&&(n=o),e.length>0&&(n<0||r<0)||r>this.length)throw new RangeError("Attempt to write outside buffer bounds");i||(i="utf8");let a=!1;for(;;)switch(i){case"hex":return tw(this,e,r,n);case"utf8":case"utf-8":return rw(this,e,r,n);case"ascii":case"latin1":case"binary":return nw(this,e,r,n);case"base64":return iw(this,e,r,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return ow(this,e,r,n);default:if(a)throw new TypeError("Unknown encoding: "+i);i=(""+i).toLowerCase(),a=!0}};R.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function aw(t,e,r){return e===0&&r===t.length?Ra.fromByteArray(t):Ra.fromByteArray(t.slice(e,r))}function cl(t,e,r){r=Math.min(t.length,r);let n=[],i=e;for(;i<r;){let o=t[i],a=null,s=o>239?4:o>223?3:o>191?2:1;if(i+s<=r){let d,l,c,u;switch(s){case 1:o<128&&(a=o);break;case 2:d=t[i+1],(d&192)===128&&(u=(o&31)<<6|d&63,u>127&&(a=u));break;case 3:d=t[i+1],l=t[i+2],(d&192)===128&&(l&192)===128&&(u=(o&15)<<12|(d&63)<<6|l&63,u>2047&&(u<55296||u>57343)&&(a=u));break;case 4:d=t[i+1],l=t[i+2],c=t[i+3],(d&192)===128&&(l&192)===128&&(c&192)===128&&(u=(o&15)<<18|(d&63)<<12|(l&63)<<6|c&63,u>65535&&u<1114112&&(a=u))}}a===null?(a=65533,s=1):a>65535&&(a-=65536,n.push(a>>>10&1023|55296),a=56320|a&1023),n.push(a),i+=s}return sw(n)}var rl=4096;function sw(t){let e=t.length;if(e<=rl)return String.fromCharCode.apply(String,t);let r="",n=0;for(;n<e;)r+=String.fromCharCode.apply(String,t.slice(n,n+=rl));return r}function cw(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]&127);return n}function lw(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]);return n}function dw(t,e,r){let n=t.length;(!e||e<0)&&(e=0),(!r||r<0||r>n)&&(r=n);let i="";for(let o=e;o<r;++o)i+=ww[t[o]];return i}function uw(t,e,r){let n=t.slice(e,r),i="";for(let o=0;o<n.length-1;o+=2)i+=String.fromCharCode(n[o]+n[o+1]*256);return i}R.prototype.slice=function(e,r){let n=this.length;e=~~e,r=r===void 0?n:~~r,e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),r<0?(r+=n,r<0&&(r=0)):r>n&&(r=n),r<e&&(r=e);let i=this.subarray(e,r);return Object.setPrototypeOf(i,R.prototype),i};function me(t,e,r){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>r)throw new RangeError("Trying to access beyond buffer length")}R.prototype.readUintLE=R.prototype.readUIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=this[e],o=1,a=0;for(;++a<r&&(o*=256);)i+=this[e+a]*o;return i};R.prototype.readUintBE=R.prototype.readUIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=this[e+--r],o=1;for(;r>0&&(o*=256);)i+=this[e+--r]*o;return i};R.prototype.readUint8=R.prototype.readUInt8=function(e,r){return e=e>>>0,r||me(e,1,this.length),this[e]};R.prototype.readUint16LE=R.prototype.readUInt16LE=function(e,r){return e=e>>>0,r||me(e,2,this.length),this[e]|this[e+1]<<8};R.prototype.readUint16BE=R.prototype.readUInt16BE=function(e,r){return e=e>>>0,r||me(e,2,this.length),this[e]<<8|this[e+1]};R.prototype.readUint32LE=R.prototype.readUInt32LE=function(e,r){return e=e>>>0,r||me(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};R.prototype.readUint32BE=R.prototype.readUInt32BE=function(e,r){return e=e>>>0,r||me(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};R.prototype.readBigUInt64LE=Bt(function(e){e=e>>>0,Ar(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&hn(e,this.length-8);let i=r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,o=this[++e]+this[++e]*2**8+this[++e]*2**16+n*2**24;return BigInt(i)+(BigInt(o)<<BigInt(32))});R.prototype.readBigUInt64BE=Bt(function(e){e=e>>>0,Ar(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&hn(e,this.length-8);let i=r*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],o=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n;return(BigInt(i)<<BigInt(32))+BigInt(o)});R.prototype.readIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=this[e],o=1,a=0;for(;++a<r&&(o*=256);)i+=this[e+a]*o;return o*=128,i>=o&&(i-=Math.pow(2,8*r)),i};R.prototype.readIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||me(e,r,this.length);let i=r,o=1,a=this[e+--i];for(;i>0&&(o*=256);)a+=this[e+--i]*o;return o*=128,a>=o&&(a-=Math.pow(2,8*r)),a};R.prototype.readInt8=function(e,r){return e=e>>>0,r||me(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};R.prototype.readInt16LE=function(e,r){e=e>>>0,r||me(e,2,this.length);let n=this[e]|this[e+1]<<8;return n&32768?n|4294901760:n};R.prototype.readInt16BE=function(e,r){e=e>>>0,r||me(e,2,this.length);let n=this[e+1]|this[e]<<8;return n&32768?n|4294901760:n};R.prototype.readInt32LE=function(e,r){return e=e>>>0,r||me(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};R.prototype.readInt32BE=function(e,r){return e=e>>>0,r||me(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};R.prototype.readBigInt64LE=Bt(function(e){e=e>>>0,Ar(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&hn(e,this.length-8);let i=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(n<<24);return(BigInt(i)<<BigInt(32))+BigInt(r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)});R.prototype.readBigInt64BE=Bt(function(e){e=e>>>0,Ar(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&hn(e,this.length-8);let i=(r<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(i)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n)});R.prototype.readFloatLE=function(e,r){return e=e>>>0,r||me(e,4,this.length),Sr.read(this,e,!0,23,4)};R.prototype.readFloatBE=function(e,r){return e=e>>>0,r||me(e,4,this.length),Sr.read(this,e,!1,23,4)};R.prototype.readDoubleLE=function(e,r){return e=e>>>0,r||me(e,8,this.length),Sr.read(this,e,!0,52,8)};R.prototype.readDoubleBE=function(e,r){return e=e>>>0,r||me(e,8,this.length),Sr.read(this,e,!1,52,8)};function Ie(t,e,r,n,i,o){if(!R.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>i||e<o)throw new RangeError('"value" argument is out of bounds');if(r+n>t.length)throw new RangeError("Index out of range")}R.prototype.writeUintLE=R.prototype.writeUIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Ie(this,e,r,n,s,0)}let o=1,a=0;for(this[r]=e&255;++a<n&&(o*=256);)this[r+a]=e/o&255;return r+n};R.prototype.writeUintBE=R.prototype.writeUIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Ie(this,e,r,n,s,0)}let o=n-1,a=1;for(this[r+o]=e&255;--o>=0&&(a*=256);)this[r+o]=e/a&255;return r+n};R.prototype.writeUint8=R.prototype.writeUInt8=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,1,255,0),this[r]=e&255,r+1};R.prototype.writeUint16LE=R.prototype.writeUInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,65535,0),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeUint16BE=R.prototype.writeUInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,65535,0),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeUint32LE=R.prototype.writeUInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,4294967295,0),this[r+3]=e>>>24,this[r+2]=e>>>16,this[r+1]=e>>>8,this[r]=e&255,r+4};R.prototype.writeUint32BE=R.prototype.writeUInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,4294967295,0),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};function ll(t,e,r,n,i){pl(e,n,i,t,r,7);let o=Number(e&BigInt(4294967295));t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o;let a=Number(e>>BigInt(32)&BigInt(4294967295));return t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a,r}function dl(t,e,r,n,i){pl(e,n,i,t,r,7);let o=Number(e&BigInt(4294967295));t[r+7]=o,o=o>>8,t[r+6]=o,o=o>>8,t[r+5]=o,o=o>>8,t[r+4]=o;let a=Number(e>>BigInt(32)&BigInt(4294967295));return t[r+3]=a,a=a>>8,t[r+2]=a,a=a>>8,t[r+1]=a,a=a>>8,t[r]=a,r+8}R.prototype.writeBigUInt64LE=Bt(function(e,r=0){return ll(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeBigUInt64BE=Bt(function(e,r=0){return dl(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let d=Math.pow(2,8*n-1);Ie(this,e,r,n,d-1,-d)}let o=0,a=1,s=0;for(this[r]=e&255;++o<n&&(a*=256);)e<0&&s===0&&this[r+o-1]!==0&&(s=1),this[r+o]=(e/a>>0)-s&255;return r+n};R.prototype.writeIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let d=Math.pow(2,8*n-1);Ie(this,e,r,n,d-1,-d)}let o=n-1,a=1,s=0;for(this[r+o]=e&255;--o>=0&&(a*=256);)e<0&&s===0&&this[r+o+1]!==0&&(s=1),this[r+o]=(e/a>>0)-s&255;return r+n};R.prototype.writeInt8=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,1,127,-128),e<0&&(e=255+e+1),this[r]=e&255,r+1};R.prototype.writeInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,32767,-32768),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,2,32767,-32768),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,2147483647,-2147483648),this[r]=e&255,this[r+1]=e>>>8,this[r+2]=e>>>16,this[r+3]=e>>>24,r+4};R.prototype.writeInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Ie(this,e,r,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};R.prototype.writeBigInt64LE=Bt(function(e,r=0){return ll(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});R.prototype.writeBigInt64BE=Bt(function(e,r=0){return dl(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function ul(t,e,r,n,i,o){if(r+n>t.length)throw new RangeError("Index out of range");if(r<0)throw new RangeError("Index out of range")}function fl(t,e,r,n,i){return e=+e,r=r>>>0,i||ul(t,e,r,4,34028234663852886e22,-34028234663852886e22),Sr.write(t,e,r,n,23,4),r+4}R.prototype.writeFloatLE=function(e,r,n){return fl(this,e,r,!0,n)};R.prototype.writeFloatBE=function(e,r,n){return fl(this,e,r,!1,n)};function hl(t,e,r,n,i){return e=+e,r=r>>>0,i||ul(t,e,r,8,17976931348623157e292,-17976931348623157e292),Sr.write(t,e,r,n,52,8),r+8}R.prototype.writeDoubleLE=function(e,r,n){return hl(this,e,r,!0,n)};R.prototype.writeDoubleBE=function(e,r,n){return hl(this,e,r,!1,n)};R.prototype.copy=function(e,r,n,i){if(!R.isBuffer(e))throw new TypeError("argument should be a Buffer");if(n||(n=0),!i&&i!==0&&(i=this.length),r>=e.length&&(r=e.length),r||(r=0),i>0&&i<n&&(i=n),i===n||e.length===0||this.length===0)return 0;if(r<0)throw new RangeError("targetStart out of bounds");if(n<0||n>=this.length)throw new RangeError("Index out of range");if(i<0)throw new RangeError("sourceEnd out of bounds");i>this.length&&(i=this.length),e.length-r<i-n&&(i=e.length-r+n);let o=i-n;return this===e&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(r,n,i):Uint8Array.prototype.set.call(e,this.subarray(n,i),r),o};R.prototype.fill=function(e,r,n,i){if(typeof e=="string"){if(typeof r=="string"?(i=r,r=0,n=this.length):typeof n=="string"&&(i=n,n=this.length),i!==void 0&&typeof i!="string")throw new TypeError("encoding must be a string");if(typeof i=="string"&&!R.isEncoding(i))throw new TypeError("Unknown encoding: "+i);if(e.length===1){let a=e.charCodeAt(0);(i==="utf8"&&a<128||i==="latin1")&&(e=a)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(r<0||this.length<r||this.length<n)throw new RangeError("Out of range index");if(n<=r)return this;r=r>>>0,n=n===void 0?this.length:n>>>0,e||(e=0);let o;if(typeof e=="number")for(o=r;o<n;++o)this[o]=e;else{let a=R.isBuffer(e)?e:R.from(e,i),s=a.length;if(s===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(o=0;o<n-r;++o)this[o+r]=a[o%s]}return this};var Tr={};function Fa(t,e,r){Tr[t]=class extends r{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(i){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:i,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Fa("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Fa("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Fa("ERR_OUT_OF_RANGE",function(t,e,r){let n=`The value of "${t}" is out of range.`,i=r;return Number.isInteger(r)&&Math.abs(r)>2**32?i=nl(String(r)):typeof r=="bigint"&&(i=String(r),(r>BigInt(2)**BigInt(32)||r<-(BigInt(2)**BigInt(32)))&&(i=nl(i)),i+="n"),n+=` It must be ${e}. Received ${i}`,n},RangeError);function nl(t){let e="",r=t.length,n=t[0]==="-"?1:0;for(;r>=n+4;r-=3)e=`_${t.slice(r-3,r)}${e}`;return`${t.slice(0,r)}${e}`}function fw(t,e,r){Ar(e,"offset"),(t[e]===void 0||t[e+r]===void 0)&&hn(e,t.length-(r+1))}function pl(t,e,r,n,i,o){if(t>r||t<e){let a=typeof e=="bigint"?"n":"",s;throw o>3?e===0||e===BigInt(0)?s=`>= 0${a} and < 2${a} ** ${(o+1)*8}${a}`:s=`>= -(2${a} ** ${(o+1)*8-1}${a}) and < 2 ** ${(o+1)*8-1}${a}`:s=`>= ${e}${a} and <= ${r}${a}`,new Tr.ERR_OUT_OF_RANGE("value",s,t)}fw(n,i,o)}function Ar(t,e){if(typeof t!="number")throw new Tr.ERR_INVALID_ARG_TYPE(e,"number",t)}function hn(t,e,r){throw Math.floor(t)!==t?(Ar(t,r),new Tr.ERR_OUT_OF_RANGE(r||"offset","an integer",t)):e<0?new Tr.ERR_BUFFER_OUT_OF_BOUNDS:new Tr.ERR_OUT_OF_RANGE(r||"offset",`>= ${r?1:0} and <= ${e}`,t)}var hw=/[^+/0-9A-Za-z-_]/g;function pw(t){if(t=t.split("=")[0],t=t.trim().replace(hw,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Pa(t,e){e=e||1/0;let r,n=t.length,i=null,o=[];for(let a=0;a<n;++a){if(r=t.charCodeAt(a),r>55295&&r<57344){if(!i){if(r>56319){(e-=3)>-1&&o.push(239,191,189);continue}else if(a+1===n){(e-=3)>-1&&o.push(239,191,189);continue}i=r;continue}if(r<56320){(e-=3)>-1&&o.push(239,191,189),i=r;continue}r=(i-55296<<10|r-56320)+65536}else i&&(e-=3)>-1&&o.push(239,191,189);if(i=null,r<128){if((e-=1)<0)break;o.push(r)}else if(r<2048){if((e-=2)<0)break;o.push(r>>6|192,r&63|128)}else if(r<65536){if((e-=3)<0)break;o.push(r>>12|224,r>>6&63|128,r&63|128)}else if(r<1114112){if((e-=4)<0)break;o.push(r>>18|240,r>>12&63|128,r>>6&63|128,r&63|128)}else throw new Error("Invalid code point")}return o}function mw(t){let e=[];for(let r=0;r<t.length;++r)e.push(t.charCodeAt(r)&255);return e}function gw(t,e){let r,n,i,o=[];for(let a=0;a<t.length&&!((e-=2)<0);++a)r=t.charCodeAt(a),n=r>>8,i=r%256,o.push(i),o.push(n);return o}function ml(t){return Ra.toByteArray(pw(t))}function Si(t,e,r,n){let i;for(i=0;i<n&&!(i+r>=e.length||i>=t.length);++i)e[i+r]=t[i];return i}function st(t,e){return t instanceof e||t!=null&&t.constructor!=null&&t.constructor.name!=null&&t.constructor.name===e.name}function Ma(t){return t!==t}var ww=(function(){let t="0123456789abcdef",e=new Array(256);for(let r=0;r<16;++r){let n=r*16;for(let i=0;i<16;++i)e[n+i]=t[r]+t[i]}return e})();function Bt(t){return typeof BigInt>"u"?yw:t}function yw(){throw new Error("BigInt not supported")}});var Da=$((La,wl)=>{var Ai=pn(),ct=Ai.Buffer;function gl(t,e){for(var r in t)e[r]=t[r]}ct.from&&ct.alloc&&ct.allocUnsafe&&ct.allocUnsafeSlow?wl.exports=Ai:(gl(Ai,La),La.Buffer=er);function er(t,e,r){return ct(t,e,r)}er.prototype=Object.create(ct.prototype);gl(ct,er);er.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return ct(t,e,r)};er.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=ct(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};er.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return ct(t)};er.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Ai.SlowBuffer(t)}});var vl=$((Ha,bl)=>{var Ii=pn(),lt=Ii.Buffer;function yl(t,e){for(var r in t)e[r]=t[r]}lt.from&&lt.alloc&&lt.allocUnsafe&&lt.allocUnsafeSlow?bl.exports=Ii:(yl(Ii,Ha),Ha.Buffer=tr);function tr(t,e,r){return lt(t,e,r)}tr.prototype=Object.create(lt.prototype);yl(lt,tr);tr.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return lt(t,e,r)};tr.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=lt(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};tr.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return lt(t)};tr.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Ii.SlowBuffer(t)}});var _l=$((E2,xl)=>{var bw={}.toString;xl.exports=Array.isArray||function(t){return bw.call(t)=="[object Array]"}});var Rr=$((k2,El)=>{"use strict";El.exports=TypeError});var Ua=$((C2,kl)=>{"use strict";kl.exports=Object});var Tl=$((T2,Cl)=>{"use strict";Cl.exports=Error});var Al=$((S2,Sl)=>{"use strict";Sl.exports=EvalError});var Rl=$((A2,Il)=>{"use strict";Il.exports=RangeError});var Bl=$((I2,Ol)=>{"use strict";Ol.exports=ReferenceError});var Ga=$((R2,Pl)=>{"use strict";Pl.exports=SyntaxError});var $l=$((O2,Nl)=>{"use strict";Nl.exports=URIError});var Ml=$((B2,Fl)=>{"use strict";Fl.exports=Math.abs});var Dl=$((P2,Ll)=>{"use strict";Ll.exports=Math.floor});var Ul=$((N2,Hl)=>{"use strict";Hl.exports=Math.max});var zl=$(($2,Gl)=>{"use strict";Gl.exports=Math.min});var Wl=$((F2,jl)=>{"use strict";jl.exports=Math.pow});var Zl=$((M2,ql)=>{"use strict";ql.exports=Math.round});var Kl=$((L2,Vl)=>{"use strict";Vl.exports=Number.isNaN||function(e){return e!==e}});var Yl=$((D2,Xl)=>{"use strict";var vw=Kl();Xl.exports=function(e){return vw(e)||e===0?e:e<0?-1:1}});var Ql=$((H2,Jl)=>{"use strict";Jl.exports=Object.getOwnPropertyDescriptor});var Or=$((U2,ed)=>{"use strict";var Ri=Ql();if(Ri)try{Ri([],"length")}catch{Ri=null}ed.exports=Ri});var mn=$((G2,td)=>{"use strict";var Oi=Object.defineProperty||!1;if(Oi)try{Oi({},"a",{value:1})}catch{Oi=!1}td.exports=Oi});var za=$((z2,rd)=>{"use strict";rd.exports=function(){if(typeof Symbol!="function"||typeof Object.getOwnPropertySymbols!="function")return!1;if(typeof Symbol.iterator=="symbol")return!0;var e={},r=Symbol("test"),n=Object(r);if(typeof r=="string"||Object.prototype.toString.call(r)!=="[object Symbol]"||Object.prototype.toString.call(n)!=="[object Symbol]")return!1;var i=42;e[r]=i;for(var o in e)return!1;if(typeof Object.keys=="function"&&Object.keys(e).length!==0||typeof Object.getOwnPropertyNames=="function"&&Object.getOwnPropertyNames(e).length!==0)return!1;var a=Object.getOwnPropertySymbols(e);if(a.length!==1||a[0]!==r||!Object.prototype.propertyIsEnumerable.call(e,r))return!1;if(typeof Object.getOwnPropertyDescriptor=="function"){var s=Object.getOwnPropertyDescriptor(e,r);if(s.value!==i||s.enumerable!==!0)return!1}return!0}});var od=$((j2,id)=>{"use strict";var nd=typeof Symbol<"u"&&Symbol,xw=za();id.exports=function(){return typeof nd!="function"||typeof Symbol!="function"||typeof nd("foo")!="symbol"||typeof Symbol("bar")!="symbol"?!1:xw()}});var ja=$((W2,ad)=>{"use strict";ad.exports=typeof Reflect<"u"&&Reflect.getPrototypeOf||null});var Wa=$((q2,sd)=>{"use strict";var _w=Ua();sd.exports=_w.getPrototypeOf||null});var dd=$((Z2,ld)=>{"use strict";var Ew="Function.prototype.bind called on incompatible ",kw=Object.prototype.toString,Cw=Math.max,Tw="[object Function]",cd=function(e,r){for(var n=[],i=0;i<e.length;i+=1)n[i]=e[i];for(var o=0;o<r.length;o+=1)n[o+e.length]=r[o];return n},Sw=function(e,r){for(var n=[],i=r||0,o=0;i<e.length;i+=1,o+=1)n[o]=e[i];return n},Aw=function(t,e){for(var r="",n=0;n<t.length;n+=1)r+=t[n],n+1<t.length&&(r+=e);return r};ld.exports=function(e){var r=this;if(typeof r!="function"||kw.apply(r)!==Tw)throw new TypeError(Ew+r);for(var n=Sw(arguments,1),i,o=function(){if(this instanceof i){var c=r.apply(this,cd(n,arguments));return Object(c)===c?c:this}return r.apply(e,cd(n,arguments))},a=Cw(0,r.length-n.length),s=[],d=0;d<a;d++)s[d]="$"+d;if(i=Function("binder","return function ("+Aw(s,",")+"){ return binder.apply(this,arguments); }")(o),r.prototype){var l=function(){};l.prototype=r.prototype,i.prototype=new l,l.prototype=null}return i}});var Br=$((V2,ud)=>{"use strict";var Iw=dd();ud.exports=Function.prototype.bind||Iw});var Bi=$((K2,fd)=>{"use strict";fd.exports=Function.prototype.call});var Pi=$((X2,hd)=>{"use strict";hd.exports=Function.prototype.apply});var md=$((Y2,pd)=>{"use strict";pd.exports=typeof Reflect<"u"&&Reflect&&Reflect.apply});var qa=$((J2,gd)=>{"use strict";var Rw=Br(),Ow=Pi(),Bw=Bi(),Pw=md();gd.exports=Pw||Rw.call(Bw,Ow)});var Ni=$((Q2,wd)=>{"use strict";var Nw=Br(),$w=Rr(),Fw=Bi(),Mw=qa();wd.exports=function(e){if(e.length<1||typeof e[0]!="function")throw new $w("a function is required");return Mw(Nw,Fw,e)}});var Ed=$((ek,_d)=>{"use strict";var Lw=Ni(),yd=Or(),vd;try{vd=[].__proto__===Array.prototype}catch(t){if(!t||typeof t!="object"||!("code"in t)||t.code!=="ERR_PROTO_ACCESS")throw t}var Za=!!vd&&yd&&yd(Object.prototype,"__proto__"),xd=Object,bd=xd.getPrototypeOf;_d.exports=Za&&typeof Za.get=="function"?Lw([Za.get]):typeof bd=="function"?function(e){return bd(e==null?e:xd(e))}:!1});var Va=$((tk,Sd)=>{"use strict";var kd=ja(),Cd=Wa(),Td=Ed();Sd.exports=kd?function(e){return kd(e)}:Cd?function(e){if(!e||typeof e!="object"&&typeof e!="function")throw new TypeError("getProto: not an object");return Cd(e)}:Td?function(e){return Td(e)}:null});var Id=$((rk,Ad)=>{"use strict";var Dw=Function.prototype.call,Hw=Object.prototype.hasOwnProperty,Uw=Br();Ad.exports=Uw.call(Dw,Hw)});var Ya=$((nk,$d)=>{"use strict";var j,Gw=Ua(),zw=Tl(),jw=Al(),Ww=Rl(),qw=Bl(),Fr=Ga(),$r=Rr(),Zw=$l(),Vw=Ml(),Kw=Dl(),Xw=Ul(),Yw=zl(),Jw=Wl(),Qw=Zl(),ey=Yl(),Pd=Function,Ka=function(t){try{return Pd('"use strict"; return ('+t+").constructor;")()}catch{}},gn=Or(),ty=mn(),Xa=function(){throw new $r},ry=gn?(function(){try{return arguments.callee,Xa}catch{try{return gn(arguments,"callee").get}catch{return Xa}}})():Xa,Pr=od()(),ge=Va(),ny=Wa(),iy=ja(),Nd=Pi(),wn=Bi(),Nr={},oy=typeof Uint8Array>"u"||!ge?j:ge(Uint8Array),rr={__proto__:null,"%AggregateError%":typeof AggregateError>"u"?j:AggregateError,"%Array%":Array,"%ArrayBuffer%":typeof ArrayBuffer>"u"?j:ArrayBuffer,"%ArrayIteratorPrototype%":Pr&&ge?ge([][Symbol.iterator]()):j,"%AsyncFromSyncIteratorPrototype%":j,"%AsyncFunction%":Nr,"%AsyncGenerator%":Nr,"%AsyncGeneratorFunction%":Nr,"%AsyncIteratorPrototype%":Nr,"%Atomics%":typeof Atomics>"u"?j:Atomics,"%BigInt%":typeof BigInt>"u"?j:BigInt,"%BigInt64Array%":typeof BigInt64Array>"u"?j:BigInt64Array,"%BigUint64Array%":typeof BigUint64Array>"u"?j:BigUint64Array,"%Boolean%":Boolean,"%DataView%":typeof DataView>"u"?j:DataView,"%Date%":Date,"%decodeURI%":decodeURI,"%decodeURIComponent%":decodeURIComponent,"%encodeURI%":encodeURI,"%encodeURIComponent%":encodeURIComponent,"%Error%":zw,"%eval%":eval,"%EvalError%":jw,"%Float16Array%":typeof Float16Array>"u"?j:Float16Array,"%Float32Array%":typeof Float32Array>"u"?j:Float32Array,"%Float64Array%":typeof Float64Array>"u"?j:Float64Array,"%FinalizationRegistry%":typeof FinalizationRegistry>"u"?j:FinalizationRegistry,"%Function%":Pd,"%GeneratorFunction%":Nr,"%Int8Array%":typeof Int8Array>"u"?j:Int8Array,"%Int16Array%":typeof Int16Array>"u"?j:Int16Array,"%Int32Array%":typeof Int32Array>"u"?j:Int32Array,"%isFinite%":isFinite,"%isNaN%":isNaN,"%IteratorPrototype%":Pr&&ge?ge(ge([][Symbol.iterator]())):j,"%JSON%":typeof JSON=="object"?JSON:j,"%Map%":typeof Map>"u"?j:Map,"%MapIteratorPrototype%":typeof Map>"u"||!Pr||!ge?j:ge(new Map()[Symbol.iterator]()),"%Math%":Math,"%Number%":Number,"%Object%":Gw,"%Object.getOwnPropertyDescriptor%":gn,"%parseFloat%":parseFloat,"%parseInt%":parseInt,"%Promise%":typeof Promise>"u"?j:Promise,"%Proxy%":typeof Proxy>"u"?j:Proxy,"%RangeError%":Ww,"%ReferenceError%":qw,"%Reflect%":typeof Reflect>"u"?j:Reflect,"%RegExp%":RegExp,"%Set%":typeof Set>"u"?j:Set,"%SetIteratorPrototype%":typeof Set>"u"||!Pr||!ge?j:ge(new Set()[Symbol.iterator]()),"%SharedArrayBuffer%":typeof SharedArrayBuffer>"u"?j:SharedArrayBuffer,"%String%":String,"%StringIteratorPrototype%":Pr&&ge?ge(""[Symbol.iterator]()):j,"%Symbol%":Pr?Symbol:j,"%SyntaxError%":Fr,"%ThrowTypeError%":ry,"%TypedArray%":oy,"%TypeError%":$r,"%Uint8Array%":typeof Uint8Array>"u"?j:Uint8Array,"%Uint8ClampedArray%":typeof Uint8ClampedArray>"u"?j:Uint8ClampedArray,"%Uint16Array%":typeof Uint16Array>"u"?j:Uint16Array,"%Uint32Array%":typeof Uint32Array>"u"?j:Uint32Array,"%URIError%":Zw,"%WeakMap%":typeof WeakMap>"u"?j:WeakMap,"%WeakRef%":typeof WeakRef>"u"?j:WeakRef,"%WeakSet%":typeof WeakSet>"u"?j:WeakSet,"%Function.prototype.call%":wn,"%Function.prototype.apply%":Nd,"%Object.defineProperty%":ty,"%Object.getPrototypeOf%":ny,"%Math.abs%":Vw,"%Math.floor%":Kw,"%Math.max%":Xw,"%Math.min%":Yw,"%Math.pow%":Jw,"%Math.round%":Qw,"%Math.sign%":ey,"%Reflect.getPrototypeOf%":iy};if(ge)try{null.error}catch(t){Rd=ge(ge(t)),rr["%Error.prototype%"]=Rd}var Rd,ay=function t(e){var r;if(e==="%AsyncFunction%")r=Ka("async function () {}");else if(e==="%GeneratorFunction%")r=Ka("function* () {}");else if(e==="%AsyncGeneratorFunction%")r=Ka("async function* () {}");else if(e==="%AsyncGenerator%"){var n=t("%AsyncGeneratorFunction%");n&&(r=n.prototype)}else if(e==="%AsyncIteratorPrototype%"){var i=t("%AsyncGenerator%");i&&ge&&(r=ge(i.prototype))}return rr[e]=r,r},Od={__proto__:null,"%ArrayBufferPrototype%":["ArrayBuffer","prototype"],"%ArrayPrototype%":["Array","prototype"],"%ArrayProto_entries%":["Array","prototype","entries"],"%ArrayProto_forEach%":["Array","prototype","forEach"],"%ArrayProto_keys%":["Array","prototype","keys"],"%ArrayProto_values%":["Array","prototype","values"],"%AsyncFunctionPrototype%":["AsyncFunction","prototype"],"%AsyncGenerator%":["AsyncGeneratorFunction","prototype"],"%AsyncGeneratorPrototype%":["AsyncGeneratorFunction","prototype","prototype"],"%BooleanPrototype%":["Boolean","prototype"],"%DataViewPrototype%":["DataView","prototype"],"%DatePrototype%":["Date","prototype"],"%ErrorPrototype%":["Error","prototype"],"%EvalErrorPrototype%":["EvalError","prototype"],"%Float32ArrayPrototype%":["Float32Array","prototype"],"%Float64ArrayPrototype%":["Float64Array","prototype"],"%FunctionPrototype%":["Function","prototype"],"%Generator%":["GeneratorFunction","prototype"],"%GeneratorPrototype%":["GeneratorFunction","prototype","prototype"],"%Int8ArrayPrototype%":["Int8Array","prototype"],"%Int16ArrayPrototype%":["Int16Array","prototype"],"%Int32ArrayPrototype%":["Int32Array","prototype"],"%JSONParse%":["JSON","parse"],"%JSONStringify%":["JSON","stringify"],"%MapPrototype%":["Map","prototype"],"%NumberPrototype%":["Number","prototype"],"%ObjectPrototype%":["Object","prototype"],"%ObjProto_toString%":["Object","prototype","toString"],"%ObjProto_valueOf%":["Object","prototype","valueOf"],"%PromisePrototype%":["Promise","prototype"],"%PromiseProto_then%":["Promise","prototype","then"],"%Promise_all%":["Promise","all"],"%Promise_reject%":["Promise","reject"],"%Promise_resolve%":["Promise","resolve"],"%RangeErrorPrototype%":["RangeError","prototype"],"%ReferenceErrorPrototype%":["ReferenceError","prototype"],"%RegExpPrototype%":["RegExp","prototype"],"%SetPrototype%":["Set","prototype"],"%SharedArrayBufferPrototype%":["SharedArrayBuffer","prototype"],"%StringPrototype%":["String","prototype"],"%SymbolPrototype%":["Symbol","prototype"],"%SyntaxErrorPrototype%":["SyntaxError","prototype"],"%TypedArrayPrototype%":["TypedArray","prototype"],"%TypeErrorPrototype%":["TypeError","prototype"],"%Uint8ArrayPrototype%":["Uint8Array","prototype"],"%Uint8ClampedArrayPrototype%":["Uint8ClampedArray","prototype"],"%Uint16ArrayPrototype%":["Uint16Array","prototype"],"%Uint32ArrayPrototype%":["Uint32Array","prototype"],"%URIErrorPrototype%":["URIError","prototype"],"%WeakMapPrototype%":["WeakMap","prototype"],"%WeakSetPrototype%":["WeakSet","prototype"]},yn=Br(),$i=Id(),sy=yn.call(wn,Array.prototype.concat),cy=yn.call(Nd,Array.prototype.splice),Bd=yn.call(wn,String.prototype.replace),Fi=yn.call(wn,String.prototype.slice),ly=yn.call(wn,RegExp.prototype.exec),dy=/[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,uy=/\\(\\)?/g,fy=function(e){var r=Fi(e,0,1),n=Fi(e,-1);if(r==="%"&&n!=="%")throw new Fr("invalid intrinsic syntax, expected closing `%`");if(n==="%"&&r!=="%")throw new Fr("invalid intrinsic syntax, expected opening `%`");var i=[];return Bd(e,dy,function(o,a,s,d){i[i.length]=s?Bd(d,uy,"$1"):a||o}),i},hy=function(e,r){var n=e,i;if($i(Od,n)&&(i=Od[n],n="%"+i[0]+"%"),$i(rr,n)){var o=rr[n];if(o===Nr&&(o=ay(n)),typeof o>"u"&&!r)throw new $r("intrinsic "+e+" exists, but is not available. Please file an issue!");return{alias:i,name:n,value:o}}throw new Fr("intrinsic "+e+" does not exist!")};$d.exports=function(e,r){if(typeof e!="string"||e.length===0)throw new $r("intrinsic name must be a non-empty string");if(arguments.length>1&&typeof r!="boolean")throw new $r('"allowMissing" argument must be a boolean');if(ly(/^%?[^%]*%?$/,e)===null)throw new Fr("`%` may not be present anywhere but at the beginning and end of the intrinsic name");var n=fy(e),i=n.length>0?n[0]:"",o=hy("%"+i+"%",r),a=o.name,s=o.value,d=!1,l=o.alias;l&&(i=l[0],cy(n,sy([0,1],l)));for(var c=1,u=!0;c<n.length;c+=1){var f=n[c],h=Fi(f,0,1),p=Fi(f,-1);if((h==='"'||h==="'"||h==="`"||p==='"'||p==="'"||p==="`")&&h!==p)throw new Fr("property names with quotes must have matching quotes");if((f==="constructor"||!u)&&(d=!0),i+="."+f,a="%"+i+"%",$i(rr,a))s=rr[a];else if(s!=null){if(!(f in s)){if(!r)throw new $r("base intrinsic for "+e+" exists, but the property is not available.");return}if(gn&&c+1>=n.length){var m=gn(s,f);u=!!m,u&&"get"in m&&!("originalValue"in m.get)?s=m.get:s=s[f]}else u=$i(s,f),s=s[f];u&&!d&&(rr[a]=s)}}return s}});var Ja=$((ik,Ld)=>{"use strict";var Fd=Ya(),Md=Ni(),py=Md([Fd("%String.prototype.indexOf%")]);Ld.exports=function(e,r){var n=Fd(e,!!r);return typeof n=="function"&&py(e,".prototype.")>-1?Md([n]):n}});var Gd=$((ok,Ud)=>{"use strict";var Hd=Function.prototype.toString,Mr=typeof Reflect=="object"&&Reflect!==null&&Reflect.apply,es,Mi;if(typeof Mr=="function"&&typeof Object.defineProperty=="function")try{es=Object.defineProperty({},"length",{get:function(){throw Mi}}),Mi={},Mr(function(){throw 42},null,es)}catch(t){t!==Mi&&(Mr=null)}else Mr=null;var my=/^\s*class\b/,ts=function(e){try{var r=Hd.call(e);return my.test(r)}catch{return!1}},Qa=function(e){try{return ts(e)?!1:(Hd.call(e),!0)}catch{return!1}},Li=Object.prototype.toString,gy="[object Object]",wy="[object Function]",yy="[object GeneratorFunction]",by="[object HTMLAllCollection]",vy="[object HTML document.all class]",xy="[object HTMLCollection]",_y=typeof Symbol=="function"&&!!Symbol.toStringTag,Ey=!(0 in[,]),rs=function(){return!1};typeof document=="object"&&(Dd=document.all,Li.call(Dd)===Li.call(document.all)&&(rs=function(e){if((Ey||!e)&&(typeof e>"u"||typeof e=="object"))try{var r=Li.call(e);return(r===by||r===vy||r===xy||r===gy)&&e("")==null}catch{}return!1}));var Dd;Ud.exports=Mr?function(e){if(rs(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;try{Mr(e,null,es)}catch(r){if(r!==Mi)return!1}return!ts(e)&&Qa(e)}:function(e){if(rs(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;if(_y)return Qa(e);if(ts(e))return!1;var r=Li.call(e);return r!==wy&&r!==yy&&!/^\[object HTML/.test(r)?!1:Qa(e)}});var Wd=$((ak,jd)=>{"use strict";var ky=Gd(),Cy=Object.prototype.toString,zd=Object.prototype.hasOwnProperty,Ty=function(e,r,n){for(var i=0,o=e.length;i<o;i++)zd.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))},Sy=function(e,r,n){for(var i=0,o=e.length;i<o;i++)n==null?r(e.charAt(i),i,e):r.call(n,e.charAt(i),i,e)},Ay=function(e,r,n){for(var i in e)zd.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))};function Iy(t){return Cy.call(t)==="[object Array]"}jd.exports=function(e,r,n){if(!ky(r))throw new TypeError("iterator must be a function");var i;arguments.length>=3&&(i=n),Iy(e)?Ty(e,r,i):typeof e=="string"?Sy(e,r,i):Ay(e,r,i)}});var Zd=$((sk,qd)=>{"use strict";qd.exports=["Float16Array","Float32Array","Float64Array","Int8Array","Int16Array","Int32Array","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array"]});var Kd=$((ck,Vd)=>{"use strict";var ns=Zd(),Ry=typeof globalThis>"u"?global:globalThis;Vd.exports=function(){for(var e=[],r=0;r<ns.length;r++)typeof Ry[ns[r]]=="function"&&(e[e.length]=ns[r]);return e}});var Qd=$((lk,Jd)=>{"use strict";var Xd=mn(),Oy=Ga(),Lr=Rr(),Yd=Or();Jd.exports=function(e,r,n){if(!e||typeof e!="object"&&typeof e!="function")throw new Lr("`obj` must be an object or a function`");if(typeof r!="string"&&typeof r!="symbol")throw new Lr("`property` must be a string or a symbol`");if(arguments.length>3&&typeof arguments[3]!="boolean"&&arguments[3]!==null)throw new Lr("`nonEnumerable`, if provided, must be a boolean or null");if(arguments.length>4&&typeof arguments[4]!="boolean"&&arguments[4]!==null)throw new Lr("`nonWritable`, if provided, must be a boolean or null");if(arguments.length>5&&typeof arguments[5]!="boolean"&&arguments[5]!==null)throw new Lr("`nonConfigurable`, if provided, must be a boolean or null");if(arguments.length>6&&typeof arguments[6]!="boolean")throw new Lr("`loose`, if provided, must be a boolean");var i=arguments.length>3?arguments[3]:null,o=arguments.length>4?arguments[4]:null,a=arguments.length>5?arguments[5]:null,s=arguments.length>6?arguments[6]:!1,d=!!Yd&&Yd(e,r);if(Xd)Xd(e,r,{configurable:a===null&&d?d.configurable:!a,enumerable:i===null&&d?d.enumerable:!i,value:n,writable:o===null&&d?d.writable:!o});else if(s||!i&&!o&&!a)e[r]=n;else throw new Oy("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.")}});var ru=$((dk,tu)=>{"use strict";var is=mn(),eu=function(){return!!is};eu.hasArrayLengthDefineBug=function(){if(!is)return null;try{return is([],"length",{value:1}).length!==1}catch{return!0}};tu.exports=eu});var su=$((uk,au)=>{"use strict";var By=Ya(),nu=Qd(),Py=ru()(),iu=Or(),ou=Rr(),Ny=By("%Math.floor%");au.exports=function(e,r){if(typeof e!="function")throw new ou("`fn` is not a function");if(typeof r!="number"||r<0||r>4294967295||Ny(r)!==r)throw new ou("`length` must be a positive 32-bit integer");var n=arguments.length>2&&!!arguments[2],i=!0,o=!0;if("length"in e&&iu){var a=iu(e,"length");a&&!a.configurable&&(i=!1),a&&!a.writable&&(o=!1)}return(i||o||!n)&&(Py?nu(e,"length",r,!0,!0):nu(e,"length",r)),e}});var lu=$((fk,cu)=>{"use strict";var $y=Br(),Fy=Pi(),My=qa();cu.exports=function(){return My($y,Fy,arguments)}});var fu=$((hk,Di)=>{"use strict";var Ly=su(),du=mn(),Dy=Ni(),uu=lu();Di.exports=function(e){var r=Dy(arguments),n=1+e.length-(arguments.length-1);return Ly(r,n>0?n:0,!0)};du?du(Di.exports,"apply",{value:uu}):Di.exports.apply=uu});var pu=$((pk,hu)=>{"use strict";var Hy=za();hu.exports=function(){return Hy()&&!!Symbol.toStringTag}});var bu=$((mk,yu)=>{"use strict";var Gi=Wd(),Uy=Kd(),mu=fu(),as=Ja(),Ui=Or(),Hi=Va(),Gy=as("Object.prototype.toString"),wu=pu()(),gu=typeof globalThis>"u"?global:globalThis,os=Uy(),ss=as("String.prototype.slice"),zy=as("Array.prototype.indexOf",!0)||function(e,r){for(var n=0;n<e.length;n+=1)if(e[n]===r)return n;return-1},zi={__proto__:null};wu&&Ui&&Hi?Gi(os,function(t){var e=new gu[t];if(Symbol.toStringTag in e&&Hi){var r=Hi(e),n=Ui(r,Symbol.toStringTag);if(!n&&r){var i=Hi(r);n=Ui(i,Symbol.toStringTag)}if(n&&n.get){var o=mu(n.get);zi["$"+t]=o}}}):Gi(os,function(t){var e=new gu[t],r=e.slice||e.set;if(r){var n=mu(r);zi["$"+t]=n}});function jy(t){var e=!1;return Gi(zi,function(r,n){if(!e)try{"$"+r(t)===n&&(e=ss(n,1))}catch{}}),e}function Wy(t){var e=!1;return Gi(zi,function(r,n){if(!e)try{r(t),e=ss(n,1)}catch{}}),e}function qy(t){return zy(os,t)>-1}yu.exports=function(e){if(!e||typeof e!="object")return!1;if(!wu){var r=ss(Gy(e),8,-1);return qy(r)?r:r!=="Object"?!1:Wy(e)}return Ui?jy(e):null}});var xu=$((gk,vu)=>{"use strict";var Zy=bu();vu.exports=function(e){return!!Zy(e)}});var Eu=$((wk,_u)=>{"use strict";var Vy=Rr(),Ky=Ja(),Xy=Ky("TypedArray.prototype.buffer",!0),Yy=xu();_u.exports=Xy||function(e){if(!Yy(e))throw new Vy("Not a Typed Array");return e.buffer}});var Tu=$((yk,Cu)=>{"use strict";var Ke=vl().Buffer,Jy=_l(),Qy=Eu(),eb=ArrayBuffer.isView||function(e){try{return Qy(e),!0}catch{return!1}},tb=typeof Uint8Array<"u",ku=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",rb=ku&&(Ke.prototype instanceof Uint8Array||Ke.TYPED_ARRAY_SUPPORT);Cu.exports=function(e,r){if(Ke.isBuffer(e))return e.constructor&&!("isBuffer"in e)?Ke.from(e):e;if(typeof e=="string")return Ke.from(e,r);if(ku&&eb(e)){if(e.byteLength===0)return Ke.alloc(0);if(rb){var n=Ke.from(e.buffer,e.byteOffset,e.byteLength);if(n.byteLength===e.byteLength)return n}var i=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),o=Ke.from(i);if(o.length===e.byteLength)return o}if(tb&&e instanceof Uint8Array)return Ke.from(e);var a=Jy(e);if(a)for(var s=0;s<e.length;s+=1){var d=e[s];if(typeof d!="number"||d<0||d>255||~~d!==d)throw new RangeError("Array items must be numbers in the range 0-255.")}if(a||Ke.isBuffer(e)&&e.constructor&&typeof e.constructor.isBuffer=="function"&&e.constructor.isBuffer(e))return Ke.from(e);throw new TypeError('The "data" argument must be a string, an Array, a Buffer, a Uint8Array, or a DataView.')}});var Au=$((bk,Su)=>{"use strict";var nb=Da().Buffer,ib=Tu();function ji(t,e){this._block=nb.alloc(t),this._finalSize=e,this._blockSize=t,this._len=0}ji.prototype.update=function(t,e){t=ib(t,e||"utf8");for(var r=this._block,n=this._blockSize,i=t.length,o=this._len,a=0;a<i;){for(var s=o%n,d=Math.min(i-a,n-s),l=0;l<d;l++)r[s+l]=t[a+l];o+=d,a+=d,o%n===0&&this._update(r)}return this._len+=i,this};ji.prototype.digest=function(t){var e=this._len%this._blockSize;this._block[e]=128,this._block.fill(0,e+1),e>=this._finalSize&&(this._update(this._block),this._block.fill(0));var r=this._len*8;if(r<=4294967295)this._block.writeUInt32BE(r,this._blockSize-4);else{var n=(r&4294967295)>>>0,i=(r-n)/4294967296;this._block.writeUInt32BE(i,this._blockSize-8),this._block.writeUInt32BE(n,this._blockSize-4)}this._update(this._block);var o=this._hash();return t?o.toString(t):o};ji.prototype._update=function(){throw new Error("_update must be implemented by subclass")};Su.exports=ji});var Ou=$((vk,Ru)=>{"use strict";var ob=Kc(),Iu=Au(),ab=Da().Buffer,sb=[1518500249,1859775393,-1894007588,-899497514],cb=new Array(80);function bn(){this.init(),this._w=cb,Iu.call(this,64,56)}ob(bn,Iu);bn.prototype.init=function(){return this._a=1732584193,this._b=4023233417,this._c=2562383102,this._d=271733878,this._e=3285377520,this};function lb(t){return t<<1|t>>>31}function db(t){return t<<5|t>>>27}function ub(t){return t<<30|t>>>2}function fb(t,e,r,n){return t===0?e&r|~e&n:t===2?e&r|e&n|r&n:e^r^n}bn.prototype._update=function(t){for(var e=this._w,r=this._a|0,n=this._b|0,i=this._c|0,o=this._d|0,a=this._e|0,s=0;s<16;++s)e[s]=t.readInt32BE(s*4);for(;s<80;++s)e[s]=lb(e[s-3]^e[s-8]^e[s-14]^e[s-16]);for(var d=0;d<80;++d){var l=~~(d/20),c=db(r)+fb(l,n,i,o)+a+e[d]+sb[l]|0;a=o,o=i,i=ub(n),n=r,r=c}this._a=r+this._a|0,this._b=n+this._b|0,this._c=i+this._c|0,this._d=o+this._d|0,this._e=a+this._e|0};bn.prototype._hash=function(){var t=ab.allocUnsafe(20);return t.writeInt32BE(this._a|0,0),t.writeInt32BE(this._b|0,4),t.writeInt32BE(this._c|0,8),t.writeInt32BE(this._d|0,12),t.writeInt32BE(this._e|0,16),t};Ru.exports=bn});var Pu=$((xk,Bu)=>{"use strict";var Me=function(t){if(t=t||{},this.Promise=t.Promise||Promise,this.queues=Object.create(null),this.domainReentrant=t.domainReentrant||!1,this.domainReentrant){if(typeof process>"u"||typeof process.domain>"u")throw new Error("Domain-reentrant locks require `process.domain` to exist. Please flip `opts.domainReentrant = false`, use a NodeJS version that still implements Domain, or install a browser polyfill.");this.domains=Object.create(null)}this.timeout=t.timeout||Me.DEFAULT_TIMEOUT,this.maxOccupationTime=t.maxOccupationTime||Me.DEFAULT_MAX_OCCUPATION_TIME,this.maxExecutionTime=t.maxExecutionTime||Me.DEFAULT_MAX_EXECUTION_TIME,t.maxPending===1/0||Number.isInteger(t.maxPending)&&t.maxPending>=0?this.maxPending=t.maxPending:this.maxPending=Me.DEFAULT_MAX_PENDING};Me.DEFAULT_TIMEOUT=0;Me.DEFAULT_MAX_OCCUPATION_TIME=0;Me.DEFAULT_MAX_EXECUTION_TIME=0;Me.DEFAULT_MAX_PENDING=1e3;Me.prototype.acquire=function(t,e,r,n){if(Array.isArray(t))return this._acquireBatch(t,e,r,n);if(typeof e!="function")throw new Error("You must pass a function to execute");var i=null,o=null,a=null;typeof r!="function"&&(n=r,r=null,a=new this.Promise(function(v,_){i=v,o=_})),n=n||{};var s=!1,d=null,l=null,c=null,u=this,f=function(v,_,T){l&&(clearTimeout(l),l=null),c&&(clearTimeout(c),c=null),v&&(u.queues[t]&&u.queues[t].length===0&&delete u.queues[t],u.domainReentrant&&delete u.domains[t]),s||(a?_?o(_):i(T):typeof r=="function"&&r(_,T),s=!0),v&&u.queues[t]&&u.queues[t].length>0&&u.queues[t].shift()()},h=function(v){if(s)return f(v);d&&(clearTimeout(d),d=null),u.domainReentrant&&v&&(u.domains[t]=process.domain);var _=n.maxExecutionTime||u.maxExecutionTime;if(_&&(c=setTimeout(function(){u.queues[t]&&f(v,new Error("Maximum execution time is exceeded "+t))},_)),e.length===1){var T=!1;try{e(function(k,A){T||(T=!0,f(v,k,A))})}catch(k){T||(T=!0,f(v,k))}}else u._promiseTry(function(){return e()}).then(function(k){f(v,void 0,k)},function(k){f(v,k)})};u.domainReentrant&&process.domain&&(h=process.domain.bind(h));var p=n.maxPending||u.maxPending;if(!u.queues[t])u.queues[t]=[],h(!0);else if(u.domainReentrant&&process.domain&&process.domain===u.domains[t])h(!1);else if(u.queues[t].length>=p)f(!1,new Error("Too many pending tasks in queue "+t));else{var m=function(){h(!0)};n.skipQueue?u.queues[t].unshift(m):u.queues[t].push(m);var y=n.timeout||u.timeout;y&&(d=setTimeout(function(){d=null,f(!1,new Error("async-lock timed out in queue "+t))},y))}var g=n.maxOccupationTime||u.maxOccupationTime;if(g&&(l=setTimeout(function(){u.queues[t]&&f(!1,new Error("Maximum occupation time is exceeded in queue "+t))},g)),a)return a};Me.prototype._acquireBatch=function(t,e,r,n){typeof r!="function"&&(n=r,r=null);var i=this,o=function(s,d){return function(l){i.acquire(s,d,l,n)}},a=t.reduceRight(function(s,d){return o(d,s)},e);if(typeof r=="function")a(r);else return new this.Promise(function(s,d){a.length===1?a(function(l,c){l?d(l):s(c)}):s(a())})};Me.prototype.isBusy=function(t){return t?!!this.queues[t]:Object.keys(this.queues).length>0};Me.prototype._promiseTry=function(t){try{return this.Promise.resolve(t())}catch(e){return this.Promise.reject(e)}};Bu.exports=Me});var $u=$((_k,Nu)=>{"use strict";Nu.exports=Pu()});var Mu=$((Ek,Fu)=>{"use strict";function hb(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function dt(t,e,r){return e=e instanceof RegExp?e:new RegExp(hb(e),"g"),t.replace(e,r)}var pb={clean:function(e){if(typeof e!="string")throw new Error("Expected a string, received: "+e);return e=dt(e,"./","/"),e=dt(e,"..","."),e=dt(e," ","-"),e=dt(e,/^[~^:?*\\\-]/g,""),e=dt(e,/[~^:?*\\]/g,"-"),e=dt(e,/[~^:?*\\\-]$/g,""),e=dt(e,"@{","-"),e=dt(e,/\.$/g,""),e=dt(e,/\/$/g,""),e=dt(e,/\.lock$/g,""),e}};Fu.exports=pb});var Du=$(cs=>{var Lu;(function(t){typeof DO_NOT_EXPORT_CRC>"u"?typeof cs=="object"?t(cs):typeof define=="function"&&define.amd?define(function(){var e={};return t(e),e}):t(Lu={}):t(Lu={})})(function(t){t.version="1.2.2";function e(){for(var b=0,x=new Array(256),w=0;w!=256;++w)b=w,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,x[w]=b;return typeof Int32Array<"u"?new Int32Array(x):x}var r=e();function n(b){var x=0,w=0,E=0,C=typeof Int32Array<"u"?new Int32Array(4096):new Array(4096);for(E=0;E!=256;++E)C[E]=b[E];for(E=0;E!=256;++E)for(w=b[E],x=256+E;x<4096;x+=256)w=C[x]=w>>>8^b[w&255];var I=[];for(E=1;E!=16;++E)I[E-1]=typeof Int32Array<"u"?C.subarray(E*256,E*256+256):C.slice(E*256,E*256+256);return I}var i=n(r),o=i[0],a=i[1],s=i[2],d=i[3],l=i[4],c=i[5],u=i[6],f=i[7],h=i[8],p=i[9],m=i[10],y=i[11],g=i[12],v=i[13],_=i[14];function T(b,x){for(var w=x^-1,E=0,C=b.length;E<C;)w=w>>>8^r[(w^b.charCodeAt(E++))&255];return~w}function k(b,x){for(var w=x^-1,E=b.length-15,C=0;C<E;)w=_[b[C++]^w&255]^v[b[C++]^w>>8&255]^g[b[C++]^w>>16&255]^y[b[C++]^w>>>24]^m[b[C++]]^p[b[C++]]^h[b[C++]]^f[b[C++]]^u[b[C++]]^c[b[C++]]^l[b[C++]]^d[b[C++]]^s[b[C++]]^a[b[C++]]^o[b[C++]]^r[b[C++]];for(E+=15;C<E;)w=w>>>8^r[(w^b[C++])&255];return~w}function A(b,x){for(var w=x^-1,E=0,C=b.length,I=0,B=0;E<C;)I=b.charCodeAt(E++),I<128?w=w>>>8^r[(w^I)&255]:I<2048?(w=w>>>8^r[(w^(192|I>>6&31))&255],w=w>>>8^r[(w^(128|I&63))&255]):I>=55296&&I<57344?(I=(I&1023)+64,B=b.charCodeAt(E++)&1023,w=w>>>8^r[(w^(240|I>>8&7))&255],w=w>>>8^r[(w^(128|I>>2&63))&255],w=w>>>8^r[(w^(128|B>>6&15|(I&3)<<4))&255],w=w>>>8^r[(w^(128|B&63))&255]):(w=w>>>8^r[(w^(224|I>>12&15))&255],w=w>>>8^r[(w^(128|I>>6&63))&255],w=w>>>8^r[(w^(128|I&63))&255]);return~w}t.table=r,t.bstr=T,t.buf=k,t.str=A})});var xt=$(Ce=>{"use strict";var mb=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";function gb(t,e){return Object.prototype.hasOwnProperty.call(t,e)}Ce.assign=function(t){for(var e=Array.prototype.slice.call(arguments,1);e.length;){var r=e.shift();if(r){if(typeof r!="object")throw new TypeError(r+"must be non-object");for(var n in r)gb(r,n)&&(t[n]=r[n])}}return t};Ce.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var wb={arraySet:function(t,e,r,n,i){if(e.subarray&&t.subarray){t.set(e.subarray(r,r+n),i);return}for(var o=0;o<n;o++)t[i+o]=e[r+o]},flattenChunks:function(t){var e,r,n,i,o,a;for(n=0,e=0,r=t.length;e<r;e++)n+=t[e].length;for(a=new Uint8Array(n),i=0,e=0,r=t.length;e<r;e++)o=t[e],a.set(o,i),i+=o.length;return a}},yb={arraySet:function(t,e,r,n,i){for(var o=0;o<n;o++)t[i+o]=e[r+o]},flattenChunks:function(t){return[].concat.apply([],t)}};Ce.setTyped=function(t){t?(Ce.Buf8=Uint8Array,Ce.Buf16=Uint16Array,Ce.Buf32=Int32Array,Ce.assign(Ce,wb)):(Ce.Buf8=Array,Ce.Buf16=Array,Ce.Buf32=Array,Ce.assign(Ce,yb))};Ce.setTyped(mb)});var lf=$(Ur=>{"use strict";var bb=xt(),vb=4,Hu=0,Uu=1,xb=2;function Hr(t){for(var e=t.length;--e>=0;)t[e]=0}var _b=0,Zu=1,Eb=2,kb=3,Cb=258,ms=29,Cn=256,xn=Cn+1+ms,Dr=30,gs=19,Vu=2*xn+1,nr=15,ls=16,Tb=7,ws=256,Ku=16,Xu=17,Yu=18,hs=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],Wi=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],Sb=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],Ju=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Ab=512,_t=new Array((xn+2)*2);Hr(_t);var vn=new Array(Dr*2);Hr(vn);var _n=new Array(Ab);Hr(_n);var En=new Array(Cb-kb+1);Hr(En);var ys=new Array(ms);Hr(ys);var qi=new Array(Dr);Hr(qi);function ds(t,e,r,n,i){this.static_tree=t,this.extra_bits=e,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=t&&t.length}var Qu,ef,tf;function us(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function rf(t){return t<256?_n[t]:_n[256+(t>>>7)]}function kn(t,e){t.pending_buf[t.pending++]=e&255,t.pending_buf[t.pending++]=e>>>8&255}function Re(t,e,r){t.bi_valid>ls-r?(t.bi_buf|=e<<t.bi_valid&65535,kn(t,t.bi_buf),t.bi_buf=e>>ls-t.bi_valid,t.bi_valid+=r-ls):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=r)}function ut(t,e,r){Re(t,r[e*2],r[e*2+1])}function nf(t,e){var r=0;do r|=t&1,t>>>=1,r<<=1;while(--e>0);return r>>>1}function Ib(t){t.bi_valid===16?(kn(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=t.bi_buf&255,t.bi_buf>>=8,t.bi_valid-=8)}function Rb(t,e){var r=e.dyn_tree,n=e.max_code,i=e.stat_desc.static_tree,o=e.stat_desc.has_stree,a=e.stat_desc.extra_bits,s=e.stat_desc.extra_base,d=e.stat_desc.max_length,l,c,u,f,h,p,m=0;for(f=0;f<=nr;f++)t.bl_count[f]=0;for(r[t.heap[t.heap_max]*2+1]=0,l=t.heap_max+1;l<Vu;l++)c=t.heap[l],f=r[r[c*2+1]*2+1]+1,f>d&&(f=d,m++),r[c*2+1]=f,!(c>n)&&(t.bl_count[f]++,h=0,c>=s&&(h=a[c-s]),p=r[c*2],t.opt_len+=p*(f+h),o&&(t.static_len+=p*(i[c*2+1]+h)));if(m!==0){do{for(f=d-1;t.bl_count[f]===0;)f--;t.bl_count[f]--,t.bl_count[f+1]+=2,t.bl_count[d]--,m-=2}while(m>0);for(f=d;f!==0;f--)for(c=t.bl_count[f];c!==0;)u=t.heap[--l],!(u>n)&&(r[u*2+1]!==f&&(t.opt_len+=(f-r[u*2+1])*r[u*2],r[u*2+1]=f),c--)}}function of(t,e,r){var n=new Array(nr+1),i=0,o,a;for(o=1;o<=nr;o++)n[o]=i=i+r[o-1]<<1;for(a=0;a<=e;a++){var s=t[a*2+1];s!==0&&(t[a*2]=nf(n[s]++,s))}}function Ob(){var t,e,r,n,i,o=new Array(nr+1);for(r=0,n=0;n<ms-1;n++)for(ys[n]=r,t=0;t<1<<hs[n];t++)En[r++]=n;for(En[r-1]=n,i=0,n=0;n<16;n++)for(qi[n]=i,t=0;t<1<<Wi[n];t++)_n[i++]=n;for(i>>=7;n<Dr;n++)for(qi[n]=i<<7,t=0;t<1<<Wi[n]-7;t++)_n[256+i++]=n;for(e=0;e<=nr;e++)o[e]=0;for(t=0;t<=143;)_t[t*2+1]=8,t++,o[8]++;for(;t<=255;)_t[t*2+1]=9,t++,o[9]++;for(;t<=279;)_t[t*2+1]=7,t++,o[7]++;for(;t<=287;)_t[t*2+1]=8,t++,o[8]++;for(of(_t,xn+1,o),t=0;t<Dr;t++)vn[t*2+1]=5,vn[t*2]=nf(t,5);Qu=new ds(_t,hs,Cn+1,xn,nr),ef=new ds(vn,Wi,0,Dr,nr),tf=new ds(new Array(0),Sb,0,gs,Tb)}function af(t){var e;for(e=0;e<xn;e++)t.dyn_ltree[e*2]=0;for(e=0;e<Dr;e++)t.dyn_dtree[e*2]=0;for(e=0;e<gs;e++)t.bl_tree[e*2]=0;t.dyn_ltree[ws*2]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function sf(t){t.bi_valid>8?kn(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function Bb(t,e,r,n){sf(t),n&&(kn(t,r),kn(t,~r)),bb.arraySet(t.pending_buf,t.window,e,r,t.pending),t.pending+=r}function Gu(t,e,r,n){var i=e*2,o=r*2;return t[i]<t[o]||t[i]===t[o]&&n[e]<=n[r]}function fs(t,e,r){for(var n=t.heap[r],i=r<<1;i<=t.heap_len&&(i<t.heap_len&&Gu(e,t.heap[i+1],t.heap[i],t.depth)&&i++,!Gu(e,n,t.heap[i],t.depth));)t.heap[r]=t.heap[i],r=i,i<<=1;t.heap[r]=n}function zu(t,e,r){var n,i,o=0,a,s;if(t.last_lit!==0)do n=t.pending_buf[t.d_buf+o*2]<<8|t.pending_buf[t.d_buf+o*2+1],i=t.pending_buf[t.l_buf+o],o++,n===0?ut(t,i,e):(a=En[i],ut(t,a+Cn+1,e),s=hs[a],s!==0&&(i-=ys[a],Re(t,i,s)),n--,a=rf(n),ut(t,a,r),s=Wi[a],s!==0&&(n-=qi[a],Re(t,n,s)));while(o<t.last_lit);ut(t,ws,e)}function ps(t,e){var r=e.dyn_tree,n=e.stat_desc.static_tree,i=e.stat_desc.has_stree,o=e.stat_desc.elems,a,s,d=-1,l;for(t.heap_len=0,t.heap_max=Vu,a=0;a<o;a++)r[a*2]!==0?(t.heap[++t.heap_len]=d=a,t.depth[a]=0):r[a*2+1]=0;for(;t.heap_len<2;)l=t.heap[++t.heap_len]=d<2?++d:0,r[l*2]=1,t.depth[l]=0,t.opt_len--,i&&(t.static_len-=n[l*2+1]);for(e.max_code=d,a=t.heap_len>>1;a>=1;a--)fs(t,r,a);l=o;do a=t.heap[1],t.heap[1]=t.heap[t.heap_len--],fs(t,r,1),s=t.heap[1],t.heap[--t.heap_max]=a,t.heap[--t.heap_max]=s,r[l*2]=r[a*2]+r[s*2],t.depth[l]=(t.depth[a]>=t.depth[s]?t.depth[a]:t.depth[s])+1,r[a*2+1]=r[s*2+1]=l,t.heap[1]=l++,fs(t,r,1);while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],Rb(t,e),of(r,d,t.bl_count)}function ju(t,e,r){var n,i=-1,o,a=e[1],s=0,d=7,l=4;for(a===0&&(d=138,l=3),e[(r+1)*2+1]=65535,n=0;n<=r;n++)o=a,a=e[(n+1)*2+1],!(++s<d&&o===a)&&(s<l?t.bl_tree[o*2]+=s:o!==0?(o!==i&&t.bl_tree[o*2]++,t.bl_tree[Ku*2]++):s<=10?t.bl_tree[Xu*2]++:t.bl_tree[Yu*2]++,s=0,i=o,a===0?(d=138,l=3):o===a?(d=6,l=3):(d=7,l=4))}function Wu(t,e,r){var n,i=-1,o,a=e[1],s=0,d=7,l=4;for(a===0&&(d=138,l=3),n=0;n<=r;n++)if(o=a,a=e[(n+1)*2+1],!(++s<d&&o===a)){if(s<l)do ut(t,o,t.bl_tree);while(--s!==0);else o!==0?(o!==i&&(ut(t,o,t.bl_tree),s--),ut(t,Ku,t.bl_tree),Re(t,s-3,2)):s<=10?(ut(t,Xu,t.bl_tree),Re(t,s-3,3)):(ut(t,Yu,t.bl_tree),Re(t,s-11,7));s=0,i=o,a===0?(d=138,l=3):o===a?(d=6,l=3):(d=7,l=4)}}function Pb(t){var e;for(ju(t,t.dyn_ltree,t.l_desc.max_code),ju(t,t.dyn_dtree,t.d_desc.max_code),ps(t,t.bl_desc),e=gs-1;e>=3&&t.bl_tree[Ju[e]*2+1]===0;e--);return t.opt_len+=3*(e+1)+5+5+4,e}function Nb(t,e,r,n){var i;for(Re(t,e-257,5),Re(t,r-1,5),Re(t,n-4,4),i=0;i<n;i++)Re(t,t.bl_tree[Ju[i]*2+1],3);Wu(t,t.dyn_ltree,e-1),Wu(t,t.dyn_dtree,r-1)}function $b(t){var e=4093624447,r;for(r=0;r<=31;r++,e>>>=1)if(e&1&&t.dyn_ltree[r*2]!==0)return Hu;if(t.dyn_ltree[18]!==0||t.dyn_ltree[20]!==0||t.dyn_ltree[26]!==0)return Uu;for(r=32;r<Cn;r++)if(t.dyn_ltree[r*2]!==0)return Uu;return Hu}var qu=!1;function Fb(t){qu||(Ob(),qu=!0),t.l_desc=new us(t.dyn_ltree,Qu),t.d_desc=new us(t.dyn_dtree,ef),t.bl_desc=new us(t.bl_tree,tf),t.bi_buf=0,t.bi_valid=0,af(t)}function cf(t,e,r,n){Re(t,(_b<<1)+(n?1:0),3),Bb(t,e,r,!0)}function Mb(t){Re(t,Zu<<1,3),ut(t,ws,_t),Ib(t)}function Lb(t,e,r,n){var i,o,a=0;t.level>0?(t.strm.data_type===xb&&(t.strm.data_type=$b(t)),ps(t,t.l_desc),ps(t,t.d_desc),a=Pb(t),i=t.opt_len+3+7>>>3,o=t.static_len+3+7>>>3,o<=i&&(i=o)):i=o=r+5,r+4<=i&&e!==-1?cf(t,e,r,n):t.strategy===vb||o===i?(Re(t,(Zu<<1)+(n?1:0),3),zu(t,_t,vn)):(Re(t,(Eb<<1)+(n?1:0),3),Nb(t,t.l_desc.max_code+1,t.d_desc.max_code+1,a+1),zu(t,t.dyn_ltree,t.dyn_dtree)),af(t),n&&sf(t)}function Db(t,e,r){return t.pending_buf[t.d_buf+t.last_lit*2]=e>>>8&255,t.pending_buf[t.d_buf+t.last_lit*2+1]=e&255,t.pending_buf[t.l_buf+t.last_lit]=r&255,t.last_lit++,e===0?t.dyn_ltree[r*2]++:(t.matches++,e--,t.dyn_ltree[(En[r]+Cn+1)*2]++,t.dyn_dtree[rf(e)*2]++),t.last_lit===t.lit_bufsize-1}Ur._tr_init=Fb;Ur._tr_stored_block=cf;Ur._tr_flush_block=Lb;Ur._tr_tally=Db;Ur._tr_align=Mb});var bs=$((Sk,df)=>{"use strict";function Hb(t,e,r,n){for(var i=t&65535|0,o=t>>>16&65535|0,a=0;r!==0;){a=r>2e3?2e3:r,r-=a;do i=i+e[n++]|0,o=o+i|0;while(--a);i%=65521,o%=65521}return i|o<<16|0}df.exports=Hb});var vs=$((Ak,uf)=>{"use strict";function Ub(){for(var t,e=[],r=0;r<256;r++){t=r;for(var n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;e[r]=t}return e}var Gb=Ub();function zb(t,e,r,n){var i=Gb,o=n+r;t^=-1;for(var a=n;a<o;a++)t=t>>>8^i[(t^e[a])&255];return t^-1}uf.exports=zb});var Zi=$((Ik,ff)=>{"use strict";ff.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}});var xf=$(pt=>{"use strict";var Te=xt(),je=lf(),gf=bs(),Pt=vs(),jb=Zi(),sr=0,Wb=1,qb=3,Lt=4,hf=5,ht=0,pf=1,We=-2,Zb=-3,xs=-5,Vb=-1,Kb=1,Vi=2,Xb=3,Yb=4,Jb=0,Qb=2,Ji=8,ev=9,tv=15,rv=8,nv=29,iv=256,Es=iv+1+nv,ov=30,av=19,sv=2*Es+1,cv=15,q=3,Ft=258,Xe=Ft+q+1,lv=32,Qi=42,ks=69,Ki=73,Xi=91,Yi=103,ir=113,Sn=666,he=1,An=2,or=3,jr=4,dv=3;function Mt(t,e){return t.msg=jb[e],e}function mf(t){return(t<<1)-(t>4?9:0)}function $t(t){for(var e=t.length;--e>=0;)t[e]=0}function Nt(t){var e=t.state,r=e.pending;r>t.avail_out&&(r=t.avail_out),r!==0&&(Te.arraySet(t.output,e.pending_buf,e.pending_out,r,t.next_out),t.next_out+=r,e.pending_out+=r,t.total_out+=r,t.avail_out-=r,e.pending-=r,e.pending===0&&(e.pending_out=0))}function xe(t,e){je._tr_flush_block(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,Nt(t.strm)}function V(t,e){t.pending_buf[t.pending++]=e}function Tn(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=e&255}function uv(t,e,r,n){var i=t.avail_in;return i>n&&(i=n),i===0?0:(t.avail_in-=i,Te.arraySet(e,t.input,t.next_in,i,r),t.state.wrap===1?t.adler=gf(t.adler,e,i,r):t.state.wrap===2&&(t.adler=Pt(t.adler,e,i,r)),t.next_in+=i,t.total_in+=i,i)}function wf(t,e){var r=t.max_chain_length,n=t.strstart,i,o,a=t.prev_length,s=t.nice_match,d=t.strstart>t.w_size-Xe?t.strstart-(t.w_size-Xe):0,l=t.window,c=t.w_mask,u=t.prev,f=t.strstart+Ft,h=l[n+a-1],p=l[n+a];t.prev_length>=t.good_match&&(r>>=2),s>t.lookahead&&(s=t.lookahead);do if(i=e,!(l[i+a]!==p||l[i+a-1]!==h||l[i]!==l[n]||l[++i]!==l[n+1])){n+=2,i++;do;while(l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&n<f);if(o=Ft-(f-n),n=f-Ft,o>a){if(t.match_start=e,a=o,o>=s)break;h=l[n+a-1],p=l[n+a]}}while((e=u[e&c])>d&&--r!==0);return a<=t.lookahead?a:t.lookahead}function ar(t){var e=t.w_size,r,n,i,o,a;do{if(o=t.window_size-t.lookahead-t.strstart,t.strstart>=e+(e-Xe)){Te.arraySet(t.window,t.window,e,e,0),t.match_start-=e,t.strstart-=e,t.block_start-=e,n=t.hash_size,r=n;do i=t.head[--r],t.head[r]=i>=e?i-e:0;while(--n);n=e,r=n;do i=t.prev[--r],t.prev[r]=i>=e?i-e:0;while(--n);o+=e}if(t.strm.avail_in===0)break;if(n=uv(t.strm,t.window,t.strstart+t.lookahead,o),t.lookahead+=n,t.lookahead+t.insert>=q)for(a=t.strstart-t.insert,t.ins_h=t.window[a],t.ins_h=(t.ins_h<<t.hash_shift^t.window[a+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[a+q-1])&t.hash_mask,t.prev[a&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=a,a++,t.insert--,!(t.lookahead+t.insert<q)););}while(t.lookahead<Xe&&t.strm.avail_in!==0)}function fv(t,e){var r=65535;for(r>t.pending_buf_size-5&&(r=t.pending_buf_size-5);;){if(t.lookahead<=1){if(ar(t),t.lookahead===0&&e===sr)return he;if(t.lookahead===0)break}t.strstart+=t.lookahead,t.lookahead=0;var n=t.block_start+r;if((t.strstart===0||t.strstart>=n)&&(t.lookahead=t.strstart-n,t.strstart=n,xe(t,!1),t.strm.avail_out===0)||t.strstart-t.block_start>=t.w_size-Xe&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=0,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:jr):(t.strstart>t.block_start&&(xe(t,!1),t.strm.avail_out===0),he)}function _s(t,e){for(var r,n;;){if(t.lookahead<Xe){if(ar(t),t.lookahead<Xe&&e===sr)return he;if(t.lookahead===0)break}if(r=0,t.lookahead>=q&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+q-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),r!==0&&t.strstart-r<=t.w_size-Xe&&(t.match_length=wf(t,r)),t.match_length>=q)if(n=je._tr_tally(t,t.strstart-t.match_start,t.match_length-q),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=q){t.match_length--;do t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+q-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart;while(--t.match_length!==0);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else n=je._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(n&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=t.strstart<q-1?t.strstart:q-1,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:jr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:An}function Gr(t,e){for(var r,n,i;;){if(t.lookahead<Xe){if(ar(t),t.lookahead<Xe&&e===sr)return he;if(t.lookahead===0)break}if(r=0,t.lookahead>=q&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+q-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=q-1,r!==0&&t.prev_length<t.max_lazy_match&&t.strstart-r<=t.w_size-Xe&&(t.match_length=wf(t,r),t.match_length<=5&&(t.strategy===Kb||t.match_length===q&&t.strstart-t.match_start>4096)&&(t.match_length=q-1)),t.prev_length>=q&&t.match_length<=t.prev_length){i=t.strstart+t.lookahead-q,n=je._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-q),t.lookahead-=t.prev_length-1,t.prev_length-=2;do++t.strstart<=i&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+q-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart);while(--t.prev_length!==0);if(t.match_available=0,t.match_length=q-1,t.strstart++,n&&(xe(t,!1),t.strm.avail_out===0))return he}else if(t.match_available){if(n=je._tr_tally(t,0,t.window[t.strstart-1]),n&&xe(t,!1),t.strstart++,t.lookahead--,t.strm.avail_out===0)return he}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(n=je._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<q-1?t.strstart:q-1,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:jr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:An}function hv(t,e){for(var r,n,i,o,a=t.window;;){if(t.lookahead<=Ft){if(ar(t),t.lookahead<=Ft&&e===sr)return he;if(t.lookahead===0)break}if(t.match_length=0,t.lookahead>=q&&t.strstart>0&&(i=t.strstart-1,n=a[i],n===a[++i]&&n===a[++i]&&n===a[++i])){o=t.strstart+Ft;do;while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<o);t.match_length=Ft-(o-i),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=q?(r=je._tr_tally(t,1,t.match_length-q),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(r=je._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),r&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=0,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:jr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:An}function pv(t,e){for(var r;;){if(t.lookahead===0&&(ar(t),t.lookahead===0)){if(e===sr)return he;break}if(t.match_length=0,r=je._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,r&&(xe(t,!1),t.strm.avail_out===0))return he}return t.insert=0,e===Lt?(xe(t,!0),t.strm.avail_out===0?or:jr):t.last_lit&&(xe(t,!1),t.strm.avail_out===0)?he:An}function ft(t,e,r,n,i){this.good_length=t,this.max_lazy=e,this.nice_length=r,this.max_chain=n,this.func=i}var zr;zr=[new ft(0,0,0,0,fv),new ft(4,4,8,4,_s),new ft(4,5,16,8,_s),new ft(4,6,32,32,_s),new ft(4,4,16,16,Gr),new ft(8,16,32,32,Gr),new ft(8,16,128,128,Gr),new ft(8,32,128,256,Gr),new ft(32,128,258,1024,Gr),new ft(32,258,258,4096,Gr)];function mv(t){t.window_size=2*t.w_size,$t(t.head),t.max_lazy_match=zr[t.level].max_lazy,t.good_match=zr[t.level].good_length,t.nice_match=zr[t.level].nice_length,t.max_chain_length=zr[t.level].max_chain,t.strstart=0,t.block_start=0,t.lookahead=0,t.insert=0,t.match_length=t.prev_length=q-1,t.match_available=0,t.ins_h=0}function gv(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=Ji,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new Te.Buf16(sv*2),this.dyn_dtree=new Te.Buf16((2*ov+1)*2),this.bl_tree=new Te.Buf16((2*av+1)*2),$t(this.dyn_ltree),$t(this.dyn_dtree),$t(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new Te.Buf16(cv+1),this.heap=new Te.Buf16(2*Es+1),$t(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new Te.Buf16(2*Es+1),$t(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function yf(t){var e;return!t||!t.state?Mt(t,We):(t.total_in=t.total_out=0,t.data_type=Qb,e=t.state,e.pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?Qi:ir,t.adler=e.wrap===2?0:1,e.last_flush=sr,je._tr_init(e),ht)}function bf(t){var e=yf(t);return e===ht&&mv(t.state),e}function wv(t,e){return!t||!t.state||t.state.wrap!==2?We:(t.state.gzhead=e,ht)}function vf(t,e,r,n,i,o){if(!t)return We;var a=1;if(e===Vb&&(e=6),n<0?(a=0,n=-n):n>15&&(a=2,n-=16),i<1||i>ev||r!==Ji||n<8||n>15||e<0||e>9||o<0||o>Yb)return Mt(t,We);n===8&&(n=9);var s=new gv;return t.state=s,s.strm=t,s.wrap=a,s.gzhead=null,s.w_bits=n,s.w_size=1<<s.w_bits,s.w_mask=s.w_size-1,s.hash_bits=i+7,s.hash_size=1<<s.hash_bits,s.hash_mask=s.hash_size-1,s.hash_shift=~~((s.hash_bits+q-1)/q),s.window=new Te.Buf8(s.w_size*2),s.head=new Te.Buf16(s.hash_size),s.prev=new Te.Buf16(s.w_size),s.lit_bufsize=1<<i+6,s.pending_buf_size=s.lit_bufsize*4,s.pending_buf=new Te.Buf8(s.pending_buf_size),s.d_buf=1*s.lit_bufsize,s.l_buf=3*s.lit_bufsize,s.level=e,s.strategy=o,s.method=r,bf(t)}function yv(t,e){return vf(t,e,Ji,tv,rv,Jb)}function bv(t,e){var r,n,i,o;if(!t||!t.state||e>hf||e<0)return t?Mt(t,We):We;if(n=t.state,!t.output||!t.input&&t.avail_in!==0||n.status===Sn&&e!==Lt)return Mt(t,t.avail_out===0?xs:We);if(n.strm=t,r=n.last_flush,n.last_flush=e,n.status===Qi)if(n.wrap===2)t.adler=0,V(n,31),V(n,139),V(n,8),n.gzhead?(V(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),V(n,n.gzhead.time&255),V(n,n.gzhead.time>>8&255),V(n,n.gzhead.time>>16&255),V(n,n.gzhead.time>>24&255),V(n,n.level===9?2:n.strategy>=Vi||n.level<2?4:0),V(n,n.gzhead.os&255),n.gzhead.extra&&n.gzhead.extra.length&&(V(n,n.gzhead.extra.length&255),V(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(t.adler=Pt(t.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=ks):(V(n,0),V(n,0),V(n,0),V(n,0),V(n,0),V(n,n.level===9?2:n.strategy>=Vi||n.level<2?4:0),V(n,dv),n.status=ir);else{var a=Ji+(n.w_bits-8<<4)<<8,s=-1;n.strategy>=Vi||n.level<2?s=0:n.level<6?s=1:n.level===6?s=2:s=3,a|=s<<6,n.strstart!==0&&(a|=lv),a+=31-a%31,n.status=ir,Tn(n,a),n.strstart!==0&&(Tn(n,t.adler>>>16),Tn(n,t.adler&65535)),t.adler=1}if(n.status===ks)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(n.gzhead.extra.length&65535)&&!(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),Nt(t),i=n.pending,n.pending===n.pending_buf_size));)V(n,n.gzhead.extra[n.gzindex]&255),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=Ki)}else n.status=Ki;if(n.status===Ki)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),Nt(t),i=n.pending,n.pending===n.pending_buf_size)){o=1;break}n.gzindex<n.gzhead.name.length?o=n.gzhead.name.charCodeAt(n.gzindex++)&255:o=0,V(n,o)}while(o!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),o===0&&(n.gzindex=0,n.status=Xi)}else n.status=Xi;if(n.status===Xi)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),Nt(t),i=n.pending,n.pending===n.pending_buf_size)){o=1;break}n.gzindex<n.gzhead.comment.length?o=n.gzhead.comment.charCodeAt(n.gzindex++)&255:o=0,V(n,o)}while(o!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=Pt(t.adler,n.pending_buf,n.pending-i,i)),o===0&&(n.status=Yi)}else n.status=Yi;if(n.status===Yi&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&Nt(t),n.pending+2<=n.pending_buf_size&&(V(n,t.adler&255),V(n,t.adler>>8&255),t.adler=0,n.status=ir)):n.status=ir),n.pending!==0){if(Nt(t),t.avail_out===0)return n.last_flush=-1,ht}else if(t.avail_in===0&&mf(e)<=mf(r)&&e!==Lt)return Mt(t,xs);if(n.status===Sn&&t.avail_in!==0)return Mt(t,xs);if(t.avail_in!==0||n.lookahead!==0||e!==sr&&n.status!==Sn){var d=n.strategy===Vi?pv(n,e):n.strategy===Xb?hv(n,e):zr[n.level].func(n,e);if((d===or||d===jr)&&(n.status=Sn),d===he||d===or)return t.avail_out===0&&(n.last_flush=-1),ht;if(d===An&&(e===Wb?je._tr_align(n):e!==hf&&(je._tr_stored_block(n,0,0,!1),e===qb&&($t(n.head),n.lookahead===0&&(n.strstart=0,n.block_start=0,n.insert=0))),Nt(t),t.avail_out===0))return n.last_flush=-1,ht}return e!==Lt?ht:n.wrap<=0?pf:(n.wrap===2?(V(n,t.adler&255),V(n,t.adler>>8&255),V(n,t.adler>>16&255),V(n,t.adler>>24&255),V(n,t.total_in&255),V(n,t.total_in>>8&255),V(n,t.total_in>>16&255),V(n,t.total_in>>24&255)):(Tn(n,t.adler>>>16),Tn(n,t.adler&65535)),Nt(t),n.wrap>0&&(n.wrap=-n.wrap),n.pending!==0?ht:pf)}function vv(t){var e;return!t||!t.state?We:(e=t.state.status,e!==Qi&&e!==ks&&e!==Ki&&e!==Xi&&e!==Yi&&e!==ir&&e!==Sn?Mt(t,We):(t.state=null,e===ir?Mt(t,Zb):ht))}function xv(t,e){var r=e.length,n,i,o,a,s,d,l,c;if(!t||!t.state||(n=t.state,a=n.wrap,a===2||a===1&&n.status!==Qi||n.lookahead))return We;for(a===1&&(t.adler=gf(t.adler,e,r,0)),n.wrap=0,r>=n.w_size&&(a===0&&($t(n.head),n.strstart=0,n.block_start=0,n.insert=0),c=new Te.Buf8(n.w_size),Te.arraySet(c,e,r-n.w_size,n.w_size,0),e=c,r=n.w_size),s=t.avail_in,d=t.next_in,l=t.input,t.avail_in=r,t.next_in=0,t.input=e,ar(n);n.lookahead>=q;){i=n.strstart,o=n.lookahead-(q-1);do n.ins_h=(n.ins_h<<n.hash_shift^n.window[i+q-1])&n.hash_mask,n.prev[i&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=i,i++;while(--o);n.strstart=i,n.lookahead=q-1,ar(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=q-1,n.match_available=0,t.next_in=d,t.input=l,t.avail_in=s,n.wrap=a,ht}pt.deflateInit=yv;pt.deflateInit2=vf;pt.deflateReset=bf;pt.deflateResetKeep=yf;pt.deflateSetHeader=wv;pt.deflate=bv;pt.deflateEnd=vv;pt.deflateSetDictionary=xv;pt.deflateInfo="pako deflate (from Nodeca project)"});var Cs=$(Wr=>{"use strict";var eo=xt(),_f=!0,Ef=!0;try{String.fromCharCode.apply(null,[0])}catch{_f=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{Ef=!1}var In=new eo.Buf8(256);for(Et=0;Et<256;Et++)In[Et]=Et>=252?6:Et>=248?5:Et>=240?4:Et>=224?3:Et>=192?2:1;var Et;In[254]=In[254]=1;Wr.string2buf=function(t){var e,r,n,i,o,a=t.length,s=0;for(i=0;i<a;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<a&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),s+=r<128?1:r<2048?2:r<65536?3:4;for(e=new eo.Buf8(s),o=0,i=0;o<s;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<a&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),r<128?e[o++]=r:r<2048?(e[o++]=192|r>>>6,e[o++]=128|r&63):r<65536?(e[o++]=224|r>>>12,e[o++]=128|r>>>6&63,e[o++]=128|r&63):(e[o++]=240|r>>>18,e[o++]=128|r>>>12&63,e[o++]=128|r>>>6&63,e[o++]=128|r&63);return e};function kf(t,e){if(e<65534&&(t.subarray&&Ef||!t.subarray&&_f))return String.fromCharCode.apply(null,eo.shrinkBuf(t,e));for(var r="",n=0;n<e;n++)r+=String.fromCharCode(t[n]);return r}Wr.buf2binstring=function(t){return kf(t,t.length)};Wr.binstring2buf=function(t){for(var e=new eo.Buf8(t.length),r=0,n=e.length;r<n;r++)e[r]=t.charCodeAt(r);return e};Wr.buf2string=function(t,e){var r,n,i,o,a=e||t.length,s=new Array(a*2);for(n=0,r=0;r<a;){if(i=t[r++],i<128){s[n++]=i;continue}if(o=In[i],o>4){s[n++]=65533,r+=o-1;continue}for(i&=o===2?31:o===3?15:7;o>1&&r<a;)i=i<<6|t[r++]&63,o--;if(o>1){s[n++]=65533;continue}i<65536?s[n++]=i:(i-=65536,s[n++]=55296|i>>10&1023,s[n++]=56320|i&1023)}return kf(s,n)};Wr.utf8border=function(t,e){var r;for(e=e||t.length,e>t.length&&(e=t.length),r=e-1;r>=0&&(t[r]&192)===128;)r--;return r<0||r===0?e:r+In[t[r]]>e?r:e}});var Ts=$((Bk,Cf)=>{"use strict";function _v(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}Cf.exports=_v});var If=$(Bn=>{"use strict";var Rn=xf(),On=xt(),As=Cs(),Is=Zi(),Ev=Ts(),Af=Object.prototype.toString,kv=0,Ss=4,qr=0,Tf=1,Sf=2,Cv=-1,Tv=0,Sv=8;function cr(t){if(!(this instanceof cr))return new cr(t);this.options=On.assign({level:Cv,method:Sv,chunkSize:16384,windowBits:15,memLevel:8,strategy:Tv,to:""},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Ev,this.strm.avail_out=0;var r=Rn.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(r!==qr)throw new Error(Is[r]);if(e.header&&Rn.deflateSetHeader(this.strm,e.header),e.dictionary){var n;if(typeof e.dictionary=="string"?n=As.string2buf(e.dictionary):Af.call(e.dictionary)==="[object ArrayBuffer]"?n=new Uint8Array(e.dictionary):n=e.dictionary,r=Rn.deflateSetDictionary(this.strm,n),r!==qr)throw new Error(Is[r]);this._dict_set=!0}}cr.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i,o;if(this.ended)return!1;o=e===~~e?e:e===!0?Ss:kv,typeof t=="string"?r.input=As.string2buf(t):Af.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new On.Buf8(n),r.next_out=0,r.avail_out=n),i=Rn.deflate(r,o),i!==Tf&&i!==qr)return this.onEnd(i),this.ended=!0,!1;(r.avail_out===0||r.avail_in===0&&(o===Ss||o===Sf))&&(this.options.to==="string"?this.onData(As.buf2binstring(On.shrinkBuf(r.output,r.next_out))):this.onData(On.shrinkBuf(r.output,r.next_out)))}while((r.avail_in>0||r.avail_out===0)&&i!==Tf);return o===Ss?(i=Rn.deflateEnd(this.strm),this.onEnd(i),this.ended=!0,i===qr):(o===Sf&&(this.onEnd(qr),r.avail_out=0),!0)};cr.prototype.onData=function(t){this.chunks.push(t)};cr.prototype.onEnd=function(t){t===qr&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=On.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function Rs(t,e){var r=new cr(e);if(r.push(t,!0),r.err)throw r.msg||Is[r.err];return r.result}function Av(t,e){return e=e||{},e.raw=!0,Rs(t,e)}function Iv(t,e){return e=e||{},e.gzip=!0,Rs(t,e)}Bn.Deflate=cr;Bn.deflate=Rs;Bn.deflateRaw=Av;Bn.gzip=Iv});var Of=$((Nk,Rf)=>{"use strict";var to=30,Rv=12;Rf.exports=function(e,r){var n,i,o,a,s,d,l,c,u,f,h,p,m,y,g,v,_,T,k,A,b,x,w,E,C;n=e.state,i=e.next_in,E=e.input,o=i+(e.avail_in-5),a=e.next_out,C=e.output,s=a-(r-e.avail_out),d=a+(e.avail_out-257),l=n.dmax,c=n.wsize,u=n.whave,f=n.wnext,h=n.window,p=n.hold,m=n.bits,y=n.lencode,g=n.distcode,v=(1<<n.lenbits)-1,_=(1<<n.distbits)-1;e:do{m<15&&(p+=E[i++]<<m,m+=8,p+=E[i++]<<m,m+=8),T=y[p&v];t:for(;;){if(k=T>>>24,p>>>=k,m-=k,k=T>>>16&255,k===0)C[a++]=T&65535;else if(k&16){A=T&65535,k&=15,k&&(m<k&&(p+=E[i++]<<m,m+=8),A+=p&(1<<k)-1,p>>>=k,m-=k),m<15&&(p+=E[i++]<<m,m+=8,p+=E[i++]<<m,m+=8),T=g[p&_];r:for(;;){if(k=T>>>24,p>>>=k,m-=k,k=T>>>16&255,k&16){if(b=T&65535,k&=15,m<k&&(p+=E[i++]<<m,m+=8,m<k&&(p+=E[i++]<<m,m+=8)),b+=p&(1<<k)-1,b>l){e.msg="invalid distance too far back",n.mode=to;break e}if(p>>>=k,m-=k,k=a-s,b>k){if(k=b-k,k>u&&n.sane){e.msg="invalid distance too far back",n.mode=to;break e}if(x=0,w=h,f===0){if(x+=c-k,k<A){A-=k;do C[a++]=h[x++];while(--k);x=a-b,w=C}}else if(f<k){if(x+=c+f-k,k-=f,k<A){A-=k;do C[a++]=h[x++];while(--k);if(x=0,f<A){k=f,A-=k;do C[a++]=h[x++];while(--k);x=a-b,w=C}}}else if(x+=f-k,k<A){A-=k;do C[a++]=h[x++];while(--k);x=a-b,w=C}for(;A>2;)C[a++]=w[x++],C[a++]=w[x++],C[a++]=w[x++],A-=3;A&&(C[a++]=w[x++],A>1&&(C[a++]=w[x++]))}else{x=a-b;do C[a++]=C[x++],C[a++]=C[x++],C[a++]=C[x++],A-=3;while(A>2);A&&(C[a++]=C[x++],A>1&&(C[a++]=C[x++]))}}else if((k&64)===0){T=g[(T&65535)+(p&(1<<k)-1)];continue r}else{e.msg="invalid distance code",n.mode=to;break e}break}}else if((k&64)===0){T=y[(T&65535)+(p&(1<<k)-1)];continue t}else if(k&32){n.mode=Rv;break e}else{e.msg="invalid literal/length code",n.mode=to;break e}break}}while(i<o&&a<d);A=m>>3,i-=A,m-=A<<3,p&=(1<<m)-1,e.next_in=i,e.next_out=a,e.avail_in=i<o?5+(o-i):5-(i-o),e.avail_out=a<d?257+(d-a):257-(a-d),n.hold=p,n.bits=m}});var Lf=$(($k,Mf)=>{"use strict";var Bf=xt(),Zr=15,Pf=852,Nf=592,$f=0,Os=1,Ff=2,Ov=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],Bv=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],Pv=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],Nv=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];Mf.exports=function(e,r,n,i,o,a,s,d){var l=d.bits,c=0,u=0,f=0,h=0,p=0,m=0,y=0,g=0,v=0,_=0,T,k,A,b,x,w=null,E=0,C,I=new Bf.Buf16(Zr+1),B=new Bf.Buf16(Zr+1),L=null,z=0,N,P,M;for(c=0;c<=Zr;c++)I[c]=0;for(u=0;u<i;u++)I[r[n+u]]++;for(p=l,h=Zr;h>=1&&I[h]===0;h--);if(p>h&&(p=h),h===0)return o[a++]=1<<24|64<<16|0,o[a++]=1<<24|64<<16|0,d.bits=1,0;for(f=1;f<h&&I[f]===0;f++);for(p<f&&(p=f),g=1,c=1;c<=Zr;c++)if(g<<=1,g-=I[c],g<0)return-1;if(g>0&&(e===$f||h!==1))return-1;for(B[1]=0,c=1;c<Zr;c++)B[c+1]=B[c]+I[c];for(u=0;u<i;u++)r[n+u]!==0&&(s[B[r[n+u]]++]=u);if(e===$f?(w=L=s,C=19):e===Os?(w=Ov,E-=257,L=Bv,z-=257,C=256):(w=Pv,L=Nv,C=-1),_=0,u=0,c=f,x=a,m=p,y=0,A=-1,v=1<<p,b=v-1,e===Os&&v>Pf||e===Ff&&v>Nf)return 1;for(;;){N=c-y,s[u]<C?(P=0,M=s[u]):s[u]>C?(P=L[z+s[u]],M=w[E+s[u]]):(P=96,M=0),T=1<<c-y,k=1<<m,f=k;do k-=T,o[x+(_>>y)+k]=N<<24|P<<16|M|0;while(k!==0);for(T=1<<c-1;_&T;)T>>=1;if(T!==0?(_&=T-1,_+=T):_=0,u++,--I[c]===0){if(c===h)break;c=r[n+s[u]]}if(c>p&&(_&b)!==A){for(y===0&&(y=p),x+=f,m=c-y,g=1<<m;m+y<h&&(g-=I[m+y],!(g<=0));)m++,g<<=1;if(v+=1<<m,e===Os&&v>Pf||e===Ff&&v>Nf)return 1;A=_&b,o[A]=p<<24|m<<16|x-a|0}}return _!==0&&(o[x+_]=c-y<<24|64<<16|0),d.bits=p,0}});var bh=$(Ye=>{"use strict";var Le=xt(),Ms=bs(),mt=vs(),$v=Of(),Pn=Lf(),Fv=0,dh=1,uh=2,Df=4,Mv=5,ro=6,lr=0,Lv=1,Dv=2,qe=-2,fh=-3,Ls=-4,Hv=-5,Hf=8,hh=1,Uf=2,Gf=3,zf=4,jf=5,Wf=6,qf=7,Zf=8,Vf=9,Kf=10,oo=11,kt=12,Bs=13,Xf=14,Ps=15,Yf=16,Jf=17,Qf=18,eh=19,no=20,io=21,th=22,rh=23,nh=24,ih=25,oh=26,Ns=27,ah=28,sh=29,oe=30,Ds=31,Uv=32,Gv=852,zv=592,jv=15,Wv=jv;function ch(t){return(t>>>24&255)+(t>>>8&65280)+((t&65280)<<8)+((t&255)<<24)}function qv(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Le.Buf16(320),this.work=new Le.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function ph(t){var e;return!t||!t.state?qe:(e=t.state,t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=e.wrap&1),e.mode=hh,e.last=0,e.havedict=0,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new Le.Buf32(Gv),e.distcode=e.distdyn=new Le.Buf32(zv),e.sane=1,e.back=-1,lr)}function mh(t){var e;return!t||!t.state?qe:(e=t.state,e.wsize=0,e.whave=0,e.wnext=0,ph(t))}function gh(t,e){var r,n;return!t||!t.state||(n=t.state,e<0?(r=0,e=-e):(r=(e>>4)+1,e<48&&(e&=15)),e&&(e<8||e>15))?qe:(n.window!==null&&n.wbits!==e&&(n.window=null),n.wrap=r,n.wbits=e,mh(t))}function wh(t,e){var r,n;return t?(n=new qv,t.state=n,n.window=null,r=gh(t,e),r!==lr&&(t.state=null),r):qe}function Zv(t){return wh(t,Wv)}var lh=!0,$s,Fs;function Vv(t){if(lh){var e;for($s=new Le.Buf32(512),Fs=new Le.Buf32(32),e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(Pn(dh,t.lens,0,288,$s,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;Pn(uh,t.lens,0,32,Fs,0,t.work,{bits:5}),lh=!1}t.lencode=$s,t.lenbits=9,t.distcode=Fs,t.distbits=5}function yh(t,e,r,n){var i,o=t.state;return o.window===null&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new Le.Buf8(o.wsize)),n>=o.wsize?(Le.arraySet(o.window,e,r-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):(i=o.wsize-o.wnext,i>n&&(i=n),Le.arraySet(o.window,e,r-n,i,o.wnext),n-=i,n?(Le.arraySet(o.window,e,r-n,n,0),o.wnext=n,o.whave=o.wsize):(o.wnext+=i,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=i))),0}function Kv(t,e){var r,n,i,o,a,s,d,l,c,u,f,h,p,m,y=0,g,v,_,T,k,A,b,x,w=new Le.Buf8(4),E,C,I=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!t||!t.state||!t.output||!t.input&&t.avail_in!==0)return qe;r=t.state,r.mode===kt&&(r.mode=Bs),a=t.next_out,i=t.output,d=t.avail_out,o=t.next_in,n=t.input,s=t.avail_in,l=r.hold,c=r.bits,u=s,f=d,x=lr;e:for(;;)switch(r.mode){case hh:if(r.wrap===0){r.mode=Bs;break}for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(r.wrap&2&&l===35615){r.check=0,w[0]=l&255,w[1]=l>>>8&255,r.check=mt(r.check,w,2,0),l=0,c=0,r.mode=Uf;break}if(r.flags=0,r.head&&(r.head.done=!1),!(r.wrap&1)||(((l&255)<<8)+(l>>8))%31){t.msg="incorrect header check",r.mode=oe;break}if((l&15)!==Hf){t.msg="unknown compression method",r.mode=oe;break}if(l>>>=4,c-=4,b=(l&15)+8,r.wbits===0)r.wbits=b;else if(b>r.wbits){t.msg="invalid window size",r.mode=oe;break}r.dmax=1<<b,t.adler=r.check=1,r.mode=l&512?Kf:kt,l=0,c=0;break;case Uf:for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(r.flags=l,(r.flags&255)!==Hf){t.msg="unknown compression method",r.mode=oe;break}if(r.flags&57344){t.msg="unknown header flags set",r.mode=oe;break}r.head&&(r.head.text=l>>8&1),r.flags&512&&(w[0]=l&255,w[1]=l>>>8&255,r.check=mt(r.check,w,2,0)),l=0,c=0,r.mode=Gf;case Gf:for(;c<32;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.head&&(r.head.time=l),r.flags&512&&(w[0]=l&255,w[1]=l>>>8&255,w[2]=l>>>16&255,w[3]=l>>>24&255,r.check=mt(r.check,w,4,0)),l=0,c=0,r.mode=zf;case zf:for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.head&&(r.head.xflags=l&255,r.head.os=l>>8),r.flags&512&&(w[0]=l&255,w[1]=l>>>8&255,r.check=mt(r.check,w,2,0)),l=0,c=0,r.mode=jf;case jf:if(r.flags&1024){for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.length=l,r.head&&(r.head.extra_len=l),r.flags&512&&(w[0]=l&255,w[1]=l>>>8&255,r.check=mt(r.check,w,2,0)),l=0,c=0}else r.head&&(r.head.extra=null);r.mode=Wf;case Wf:if(r.flags&1024&&(h=r.length,h>s&&(h=s),h&&(r.head&&(b=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),Le.arraySet(r.head.extra,n,o,h,b)),r.flags&512&&(r.check=mt(r.check,n,h,o)),s-=h,o+=h,r.length-=h),r.length))break e;r.length=0,r.mode=qf;case qf:if(r.flags&2048){if(s===0)break e;h=0;do b=n[o+h++],r.head&&b&&r.length<65536&&(r.head.name+=String.fromCharCode(b));while(b&&h<s);if(r.flags&512&&(r.check=mt(r.check,n,h,o)),s-=h,o+=h,b)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=Zf;case Zf:if(r.flags&4096){if(s===0)break e;h=0;do b=n[o+h++],r.head&&b&&r.length<65536&&(r.head.comment+=String.fromCharCode(b));while(b&&h<s);if(r.flags&512&&(r.check=mt(r.check,n,h,o)),s-=h,o+=h,b)break e}else r.head&&(r.head.comment=null);r.mode=Vf;case Vf:if(r.flags&512){for(;c<16;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(l!==(r.check&65535)){t.msg="header crc mismatch",r.mode=oe;break}l=0,c=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),t.adler=r.check=0,r.mode=kt;break;case Kf:for(;c<32;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}t.adler=r.check=ch(l),l=0,c=0,r.mode=oo;case oo:if(r.havedict===0)return t.next_out=a,t.avail_out=d,t.next_in=o,t.avail_in=s,r.hold=l,r.bits=c,Dv;t.adler=r.check=1,r.mode=kt;case kt:if(e===Mv||e===ro)break e;case Bs:if(r.last){l>>>=c&7,c-=c&7,r.mode=Ns;break}for(;c<3;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}switch(r.last=l&1,l>>>=1,c-=1,l&3){case 0:r.mode=Xf;break;case 1:if(Vv(r),r.mode=no,e===ro){l>>>=2,c-=2;break e}break;case 2:r.mode=Jf;break;case 3:t.msg="invalid block type",r.mode=oe}l>>>=2,c-=2;break;case Xf:for(l>>>=c&7,c-=c&7;c<32;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if((l&65535)!==(l>>>16^65535)){t.msg="invalid stored block lengths",r.mode=oe;break}if(r.length=l&65535,l=0,c=0,r.mode=Ps,e===ro)break e;case Ps:r.mode=Yf;case Yf:if(h=r.length,h){if(h>s&&(h=s),h>d&&(h=d),h===0)break e;Le.arraySet(i,n,o,h,a),s-=h,o+=h,d-=h,a+=h,r.length-=h;break}r.mode=kt;break;case Jf:for(;c<14;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(r.nlen=(l&31)+257,l>>>=5,c-=5,r.ndist=(l&31)+1,l>>>=5,c-=5,r.ncode=(l&15)+4,l>>>=4,c-=4,r.nlen>286||r.ndist>30){t.msg="too many length or distance symbols",r.mode=oe;break}r.have=0,r.mode=Qf;case Qf:for(;r.have<r.ncode;){for(;c<3;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.lens[I[r.have++]]=l&7,l>>>=3,c-=3}for(;r.have<19;)r.lens[I[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,E={bits:r.lenbits},x=Pn(Fv,r.lens,0,19,r.lencode,0,r.work,E),r.lenbits=E.bits,x){t.msg="invalid code lengths set",r.mode=oe;break}r.have=0,r.mode=eh;case eh:for(;r.have<r.nlen+r.ndist;){for(;y=r.lencode[l&(1<<r.lenbits)-1],g=y>>>24,v=y>>>16&255,_=y&65535,!(g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(_<16)l>>>=g,c-=g,r.lens[r.have++]=_;else{if(_===16){for(C=g+2;c<C;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(l>>>=g,c-=g,r.have===0){t.msg="invalid bit length repeat",r.mode=oe;break}b=r.lens[r.have-1],h=3+(l&3),l>>>=2,c-=2}else if(_===17){for(C=g+3;c<C;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}l>>>=g,c-=g,b=0,h=3+(l&7),l>>>=3,c-=3}else{for(C=g+7;c<C;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}l>>>=g,c-=g,b=0,h=11+(l&127),l>>>=7,c-=7}if(r.have+h>r.nlen+r.ndist){t.msg="invalid bit length repeat",r.mode=oe;break}for(;h--;)r.lens[r.have++]=b}}if(r.mode===oe)break;if(r.lens[256]===0){t.msg="invalid code -- missing end-of-block",r.mode=oe;break}if(r.lenbits=9,E={bits:r.lenbits},x=Pn(dh,r.lens,0,r.nlen,r.lencode,0,r.work,E),r.lenbits=E.bits,x){t.msg="invalid literal/lengths set",r.mode=oe;break}if(r.distbits=6,r.distcode=r.distdyn,E={bits:r.distbits},x=Pn(uh,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,E),r.distbits=E.bits,x){t.msg="invalid distances set",r.mode=oe;break}if(r.mode=no,e===ro)break e;case no:r.mode=io;case io:if(s>=6&&d>=258){t.next_out=a,t.avail_out=d,t.next_in=o,t.avail_in=s,r.hold=l,r.bits=c,$v(t,f),a=t.next_out,i=t.output,d=t.avail_out,o=t.next_in,n=t.input,s=t.avail_in,l=r.hold,c=r.bits,r.mode===kt&&(r.back=-1);break}for(r.back=0;y=r.lencode[l&(1<<r.lenbits)-1],g=y>>>24,v=y>>>16&255,_=y&65535,!(g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(v&&(v&240)===0){for(T=g,k=v,A=_;y=r.lencode[A+((l&(1<<T+k)-1)>>T)],g=y>>>24,v=y>>>16&255,_=y&65535,!(T+g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}l>>>=T,c-=T,r.back+=T}if(l>>>=g,c-=g,r.back+=g,r.length=_,v===0){r.mode=oh;break}if(v&32){r.back=-1,r.mode=kt;break}if(v&64){t.msg="invalid literal/length code",r.mode=oe;break}r.extra=v&15,r.mode=th;case th:if(r.extra){for(C=r.extra;c<C;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.length+=l&(1<<r.extra)-1,l>>>=r.extra,c-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=rh;case rh:for(;y=r.distcode[l&(1<<r.distbits)-1],g=y>>>24,v=y>>>16&255,_=y&65535,!(g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if((v&240)===0){for(T=g,k=v,A=_;y=r.distcode[A+((l&(1<<T+k)-1)>>T)],g=y>>>24,v=y>>>16&255,_=y&65535,!(T+g<=c);){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}l>>>=T,c-=T,r.back+=T}if(l>>>=g,c-=g,r.back+=g,v&64){t.msg="invalid distance code",r.mode=oe;break}r.offset=_,r.extra=v&15,r.mode=nh;case nh:if(r.extra){for(C=r.extra;c<C;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}r.offset+=l&(1<<r.extra)-1,l>>>=r.extra,c-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){t.msg="invalid distance too far back",r.mode=oe;break}r.mode=ih;case ih:if(d===0)break e;if(h=f-d,r.offset>h){if(h=r.offset-h,h>r.whave&&r.sane){t.msg="invalid distance too far back",r.mode=oe;break}h>r.wnext?(h-=r.wnext,p=r.wsize-h):p=r.wnext-h,h>r.length&&(h=r.length),m=r.window}else m=i,p=a-r.offset,h=r.length;h>d&&(h=d),d-=h,r.length-=h;do i[a++]=m[p++];while(--h);r.length===0&&(r.mode=io);break;case oh:if(d===0)break e;i[a++]=r.length,d--,r.mode=io;break;case Ns:if(r.wrap){for(;c<32;){if(s===0)break e;s--,l|=n[o++]<<c,c+=8}if(f-=d,t.total_out+=f,r.total+=f,f&&(t.adler=r.check=r.flags?mt(r.check,i,f,a-f):Ms(r.check,i,f,a-f)),f=d,(r.flags?l:ch(l))!==r.check){t.msg="incorrect data check",r.mode=oe;break}l=0,c=0}r.mode=ah;case ah:if(r.wrap&&r.flags){for(;c<32;){if(s===0)break e;s--,l+=n[o++]<<c,c+=8}if(l!==(r.total&4294967295)){t.msg="incorrect length check",r.mode=oe;break}l=0,c=0}r.mode=sh;case sh:x=Lv;break e;case oe:x=fh;break e;case Ds:return Ls;case Uv:default:return qe}return t.next_out=a,t.avail_out=d,t.next_in=o,t.avail_in=s,r.hold=l,r.bits=c,(r.wsize||f!==t.avail_out&&r.mode<oe&&(r.mode<Ns||e!==Df))&&yh(t,t.output,t.next_out,f-t.avail_out)?(r.mode=Ds,Ls):(u-=t.avail_in,f-=t.avail_out,t.total_in+=u,t.total_out+=f,r.total+=f,r.wrap&&f&&(t.adler=r.check=r.flags?mt(r.check,i,f,t.next_out-f):Ms(r.check,i,f,t.next_out-f)),t.data_type=r.bits+(r.last?64:0)+(r.mode===kt?128:0)+(r.mode===no||r.mode===Ps?256:0),(u===0&&f===0||e===Df)&&x===lr&&(x=Hv),x)}function Xv(t){if(!t||!t.state)return qe;var e=t.state;return e.window&&(e.window=null),t.state=null,lr}function Yv(t,e){var r;return!t||!t.state||(r=t.state,(r.wrap&2)===0)?qe:(r.head=e,e.done=!1,lr)}function Jv(t,e){var r=e.length,n,i,o;return!t||!t.state||(n=t.state,n.wrap!==0&&n.mode!==oo)?qe:n.mode===oo&&(i=1,i=Ms(i,e,r,0),i!==n.check)?fh:(o=yh(t,e,r,r),o?(n.mode=Ds,Ls):(n.havedict=1,lr))}Ye.inflateReset=mh;Ye.inflateReset2=gh;Ye.inflateResetKeep=ph;Ye.inflateInit=Zv;Ye.inflateInit2=wh;Ye.inflate=Kv;Ye.inflateEnd=Xv;Ye.inflateGetHeader=Yv;Ye.inflateSetDictionary=Jv;Ye.inflateInfo="pako inflate (from Nodeca project)"});var Hs=$((Mk,vh)=>{"use strict";vh.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var _h=$((Lk,xh)=>{"use strict";function Qv(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}xh.exports=Qv});var kh=$($n=>{"use strict";var Vr=bh(),Nn=xt(),ao=Cs(),ue=Hs(),Us=Zi(),ex=Ts(),tx=_h(),Eh=Object.prototype.toString;function dr(t){if(!(this instanceof dr))return new dr(t);this.options=Nn.assign({chunkSize:16384,windowBits:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,e.windowBits===0&&(e.windowBits=-15)),e.windowBits>=0&&e.windowBits<16&&!(t&&t.windowBits)&&(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&(e.windowBits&15)===0&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new ex,this.strm.avail_out=0;var r=Vr.inflateInit2(this.strm,e.windowBits);if(r!==ue.Z_OK)throw new Error(Us[r]);if(this.header=new tx,Vr.inflateGetHeader(this.strm,this.header),e.dictionary&&(typeof e.dictionary=="string"?e.dictionary=ao.string2buf(e.dictionary):Eh.call(e.dictionary)==="[object ArrayBuffer]"&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(r=Vr.inflateSetDictionary(this.strm,e.dictionary),r!==ue.Z_OK)))throw new Error(Us[r])}dr.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i=this.options.dictionary,o,a,s,d,l,c=!1;if(this.ended)return!1;a=e===~~e?e:e===!0?ue.Z_FINISH:ue.Z_NO_FLUSH,typeof t=="string"?r.input=ao.binstring2buf(t):Eh.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new Nn.Buf8(n),r.next_out=0,r.avail_out=n),o=Vr.inflate(r,ue.Z_NO_FLUSH),o===ue.Z_NEED_DICT&&i&&(o=Vr.inflateSetDictionary(this.strm,i)),o===ue.Z_BUF_ERROR&&c===!0&&(o=ue.Z_OK,c=!1),o!==ue.Z_STREAM_END&&o!==ue.Z_OK)return this.onEnd(o),this.ended=!0,!1;r.next_out&&(r.avail_out===0||o===ue.Z_STREAM_END||r.avail_in===0&&(a===ue.Z_FINISH||a===ue.Z_SYNC_FLUSH))&&(this.options.to==="string"?(s=ao.utf8border(r.output,r.next_out),d=r.next_out-s,l=ao.buf2string(r.output,s),r.next_out=d,r.avail_out=n-d,d&&Nn.arraySet(r.output,r.output,s,d,0),this.onData(l)):this.onData(Nn.shrinkBuf(r.output,r.next_out))),r.avail_in===0&&r.avail_out===0&&(c=!0)}while((r.avail_in>0||r.avail_out===0)&&o!==ue.Z_STREAM_END);return o===ue.Z_STREAM_END&&(a=ue.Z_FINISH),a===ue.Z_FINISH?(o=Vr.inflateEnd(this.strm),this.onEnd(o),this.ended=!0,o===ue.Z_OK):(a===ue.Z_SYNC_FLUSH&&(this.onEnd(ue.Z_OK),r.avail_out=0),!0)};dr.prototype.onData=function(t){this.chunks.push(t)};dr.prototype.onEnd=function(t){t===ue.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=Nn.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function Gs(t,e){var r=new dr(e);if(r.push(t,!0),r.err)throw r.msg||Us[r.err];return r.result}function rx(t,e){return e=e||{},e.raw=!0,Gs(t,e)}$n.Inflate=dr;$n.inflate=Gs;$n.inflateRaw=rx;$n.ungzip=Gs});var Sh=$((Hk,Th)=>{"use strict";var nx=xt().assign,ix=If(),ox=kh(),ax=Hs(),Ch={};nx(Ch,ix,ox,ax);Th.exports=Ch});var Rh=$((Uk,Ih)=>{"use strict";var Ah=(t,e)=>function(...r){let n=e.promiseModule;return new n((i,o)=>{e.multiArgs?r.push((...a)=>{e.errorFirst?a[0]?o(a):(a.shift(),i(a)):i(a)}):e.errorFirst?r.push((a,s)=>{a?o(a):i(s)}):r.push(i),t.apply(this,r)})};Ih.exports=(t,e)=>{e=Object.assign({exclude:[/.+(Sync|Stream)$/],errorFirst:!0,promiseModule:Promise},e);let r=typeof t;if(!(t!==null&&(r==="object"||r==="function")))throw new TypeError(`Expected \`input\` to be a \`Function\` or \`Object\`, got \`${t===null?"null":r}\``);let n=o=>{let a=s=>typeof s=="string"?o===s:s.test(o);return e.include?e.include.some(a):!e.exclude.some(a)},i;r==="function"?i=function(...o){return e.excludeMain?t(...o):Ah(t,e).apply(this,o)}:i=Object.create(Object.getPrototypeOf(t));for(let o in t){let a=t[o];i[o]=typeof a=="function"&&n(o)?Ah(a,e):a}return i}});var Dh=$((Gk,Lh)=>{function Oh(t){return Array.isArray(t)?t:[t]}var Ws="",Bh=" ",zs="\\",sx=/^\s+$/,cx=/(?:[^\\]|^)\\$/,lx=/^\\!/,dx=/^\\#/,ux=/\r?\n/g,fx=/^\.*\/|^\.+$/,js="/",$h="node-ignore";typeof Symbol<"u"&&($h=Symbol.for("node-ignore"));var Ph=$h,hx=(t,e,r)=>Object.defineProperty(t,e,{value:r}),px=/([0-z])-([0-z])/g,Fh=()=>!1,mx=t=>t.replace(px,(e,r,n)=>r.charCodeAt(0)<=n.charCodeAt(0)?e:Ws),gx=t=>{let{length:e}=t;return t.slice(0,e-e%2)},wx=[[/^\uFEFF/,()=>Ws],[/((?:\\\\)*?)(\\?\s+)$/,(t,e,r)=>e+(r.indexOf("\\")===0?Bh:Ws)],[/(\\+?)\s/g,(t,e)=>{let{length:r}=e;return e.slice(0,r-r%2)+Bh}],[/[\\$.|*+(){^]/g,t=>`\\${t}`],[/(?!\\)\?/g,()=>"[^/]"],[/^\//,()=>"^"],[/\//g,()=>"\\/"],[/^\^*\\\*\\\*\\\//,()=>"^(?:.*\\/)?"],[/^(?=[^^])/,function(){return/\/(?!$)/.test(this)?"^":"(?:^|\\/)"}],[/\\\/\\\*\\\*(?=\\\/|$)/g,(t,e,r)=>e+6<r.length?"(?:\\/[^\\/]+)*":"\\/.+"],[/(^|[^\\]+)(\\\*)+(?=.+)/g,(t,e,r)=>{let n=r.replace(/\\\*/g,"[^\\/]*");return e+n}],[/\\\\\\(?=[$.|*+(){^])/g,()=>zs],[/\\\\/g,()=>zs],[/(\\)?\[([^\]/]*?)(\\*)($|\])/g,(t,e,r,n,i)=>e===zs?`\\[${r}${gx(n)}${i}`:i==="]"&&n.length%2===0?`[${mx(r)}${n}]`:"[]"],[/(?:[^*])$/,t=>/\/$/.test(t)?`${t}$`:`${t}(?=$|\\/$)`],[/(\^|\\\/)?\\\*$/,(t,e)=>`${e?`${e}[^/]+`:"[^/]*"}(?=$|\\/$)`]],Nh=Object.create(null),yx=(t,e)=>{let r=Nh[t];return r||(r=wx.reduce((n,[i,o])=>n.replace(i,o.bind(t)),t),Nh[t]=r),e?new RegExp(r,"i"):new RegExp(r)},Vs=t=>typeof t=="string",bx=t=>t&&Vs(t)&&!sx.test(t)&&!cx.test(t)&&t.indexOf("#")!==0,vx=t=>t.split(ux),qs=class{constructor(e,r,n,i){this.origin=e,this.pattern=r,this.negative=n,this.regex=i}},xx=(t,e)=>{let r=t,n=!1;t.indexOf("!")===0&&(n=!0,t=t.substr(1)),t=t.replace(lx,"!").replace(dx,"#");let i=yx(t,e);return new qs(r,t,n,i)},_x=(t,e)=>{throw new e(t)},Ct=(t,e,r)=>Vs(t)?t?Ct.isNotRelative(t)?r(`path should be a \`path.relative()\`d string, but got "${e}"`,RangeError):!0:r("path must not be empty",TypeError):r(`path must be a string, but got \`${e}\``,TypeError),Mh=t=>fx.test(t);Ct.isNotRelative=Mh;Ct.convert=t=>t;var Zs=class{constructor({ignorecase:e=!0,ignoreCase:r=e,allowRelativePaths:n=!1}={}){hx(this,Ph,!0),this._rules=[],this._ignoreCase=r,this._allowRelativePaths=n,this._initCache()}_initCache(){this._ignoreCache=Object.create(null),this._testCache=Object.create(null)}_addPattern(e){if(e&&e[Ph]){this._rules=this._rules.concat(e._rules),this._added=!0;return}if(bx(e)){let r=xx(e,this._ignoreCase);this._added=!0,this._rules.push(r)}}add(e){return this._added=!1,Oh(Vs(e)?vx(e):e).forEach(this._addPattern,this),this._added&&this._initCache(),this}addPattern(e){return this.add(e)}_testOne(e,r){let n=!1,i=!1;return this._rules.forEach(o=>{let{negative:a}=o;if(i===a&&n!==i||a&&!n&&!i&&!r)return;o.regex.test(e)&&(n=!a,i=a)}),{ignored:n,unignored:i}}_test(e,r,n,i){let o=e&&Ct.convert(e);return Ct(o,e,this._allowRelativePaths?Fh:_x),this._t(o,r,n,i)}_t(e,r,n,i){if(e in r)return r[e];if(i||(i=e.split(js)),i.pop(),!i.length)return r[e]=this._testOne(e,n);let o=this._t(i.join(js)+js,r,n,i);return r[e]=o.ignored?o:this._testOne(e,n)}ignores(e){return this._test(e,this._ignoreCache,!1).ignored}createFilter(){return e=>!this.ignores(e)}filter(e){return Oh(e).filter(this.createFilter())}test(e){return this._test(e,this._testCache,!0)}},so=t=>new Zs(t),Ex=t=>Ct(t&&Ct.convert(t),t,Fh);so.isPathValid=Ex;so.default=so;Lh.exports=so;if(typeof process<"u"&&(process.env&&process.env.IGNORE_TEST_WIN32||process.platform==="win32")){let t=r=>/^\\\\\?\\/.test(r)||/["<>|\u0000-\u001F]+/u.test(r)?r:r.replace(/\\/g,"/");Ct.convert=t;let e=/^[a-z]:\//i;Ct.isNotRelative=r=>e.test(r)||Mh(r)}});var Uh=$((zk,Hh)=>{Hh.exports=function(t,e){var r=t,n=e,i=r.length,o=n.length,a=!1,s=null,d=i+1,l=[],c=[],u=[],f="",h=-1,p=0,m=1,y,g,v=function(){i>=o&&(y=r,g=i,r=n,n=y,i=o,o=g,a=!0,d=i+1)},_=function(b,x,w){return{x:b,y:x,k:w}},T=function(b,x){return{elem:b,t:x}},k=function(b,x,w){var E,C,I;for(x>w?E=l[b-1+d]:E=l[b+1+d],I=Math.max(x,w),C=I-b;C<i&&I<o&&r[C]===n[I];)++C,++I;return l[b+d]=c.length,c[c.length]=new _(C,I,E),I},A=function(b){var x,w,E,C,I;for(x=w=1,E=C=0,I=b.length-1;I>=0;--I)for(;E<b[I].x||C<b[I].y;)b[I].y-b[I].x>C-E?(a?u[u.length]=new T(n[C],h):u[u.length]=new T(n[C],m),++w,++C):b[I].y-b[I].x<C-E?(a?u[u.length]=new T(r[E],m):u[u.length]=new T(r[E],h),++x,++E):(u[u.length]=new T(r[E],p),f+=r[E],++x,++w,++E,++C)};return v(),{SES_DELETE:-1,SES_COMMON:0,SES_ADD:1,editdistance:function(){return s},getlcs:function(){return f},getses:function(){return u},compose:function(){var b,x,w,E,C,I,B,L;for(b=o-i,x=i+o+3,w={},B=0;B<x;++B)w[B]=-1,l[B]=-1;E=-1;do{for(++E,L=-E;L<=b-1;++L)w[L+d]=k(L,w[L-1+d]+1,w[L+1+d]);for(L=b+E;L>=b+1;--L)w[L+d]=k(L,w[L-1+d]+1,w[L+1+d]);w[b+d]=k(b,w[b-1+d]+1,w[b+1+d])}while(w[b+d]!==o);for(s=b+2*E,C=l[b+d],I=[];C!==-1;)I[I.length]=new _(c[C].x,c[C].y,null),C=c[C].k;A(I)}}}});var jh=$((jk,zh)=>{var kx=Uh();function Cx(t,e){var r=new kx(t,e);r.compose();for(var n=r.getses(),i,o,a=t.length-1,s=e.length-1,d=n.length-1;d>=0;--d)n[d].t===r.SES_COMMON?(o?(o.chain={file1index:a,file2index:s,chain:null},o=o.chain):(i={file1index:a,file2index:s,chain:null},o=i),a--,s--):n[d].t===r.SES_DELETE?a--:n[d].t===r.SES_ADD&&s--;var l={file1index:-1,file2index:-1,chain:null};return o?(o.chain=l,i):l}function Gh(t,e){for(var r=[],n=t.length,i=e.length,o=Cx(t,e);o!==null;o=o.chain){var a=n-o.file1index-1,s=i-o.file2index-1;n=o.file1index,i=o.file2index,(a||s)&&r.push({file1:[n+1,a],file2:[i+1,s]})}return r.reverse(),r}function Tx(t,e,r){var n,i=Gh(e,t),o=Gh(e,r),a=[];function s(B,L){a.push([B.file1[0],L,B.file1[1],B.file2[0],B.file2[1]])}for(n=0;n<i.length;n++)s(i[n],0);for(n=0;n<o.length;n++)s(o[n],2);a.sort(function(B,L){return B[0]-L[0]});var d=[],l=0;function c(B){B>l&&(d.push([1,l,B-l]),l=B)}for(var u=0;u<a.length;u++){for(var f=u,h=a[u],p=h[0],m=p+h[2];u<a.length-1;){var y=a[u+1],g=y[0];if(g>m)break;m=Math.max(m,g+y[2]),u++}if(c(p),f==u)h[4]>0&&d.push([h[1],h[3],h[4]]);else{var v={0:[t.length,-1,e.length,-1],2:[r.length,-1,e.length,-1]};for(n=f;n<=u;n++){h=a[n];var _=h[1],T=v[_],k=h[0],A=k+h[2],b=h[3],x=b+h[4];T[0]=Math.min(b,T[0]),T[1]=Math.max(x,T[1]),T[2]=Math.min(k,T[2]),T[3]=Math.max(A,T[3])}var w=v[0][0]+(p-v[0][2]),E=v[0][1]+(m-v[0][3]),C=v[2][0]+(p-v[2][2]),I=v[2][1]+(m-v[2][3]);d.push([-1,w,E-w,p,m-p,C,I-C])}l=m}return c(e.length),d}function Sx(t,e,r){var n=[],i=[t,e,r],o=Tx(t,e,r),a=[];function s(){a.length&&n.push({ok:a}),a=[]}function d(h){for(var p=0;p<h.length;p++)a.push(h[p])}function l(h){if(h[2]!=h[6])return!0;for(var p=h[1],m=h[5],y=0;y<h[2];y++)if(t[y+p]!=r[y+m])return!0;return!1}for(var c=0;c<o.length;c++){var u=o[c],f=u[0];f==-1?l(u)?(s(),n.push({conflict:{a:t.slice(u[1],u[1]+u[2]),aIndex:u[1],o:e.slice(u[3],u[3]+u[4]),oIndex:u[3],b:r.slice(u[5],u[5]+u[6]),bIndex:u[5]}})):d(i[0].slice(u[1],u[1]+u[2])):d(i[f].slice(u[1],u[1]+u[2]))}return s(),n}zh.exports=Sx});var _i={$schema:"https://acode.app/schema/plugin/v0.1.0.json",id:"rsjronilson.gitlens.acode",name:"Git Lens Acode",main:"main.js",version:"1.0.0",readme:"readme.md",changelogs:"changelogs.md",repository:"https://github.com/ronilson-users/gitlens-acode-cm.git",icon:"icon.png",files:["assets/icon.svg"],minVersionCode:1e3,license:"MIT",keywords:["lens","acode","git","repo","graph"],price:0,permissions:[],author:{name:"RjsRoni",email:"ronilson.stos@gmail.com",github:"https://github.com/ronilson-users/gitlens-acode-cm"}};var ot=class{constructor(e){this.listeners=new Set;this.value=e}get(){return this.value}set(e){Object.is(this.value,e)||(this.value=e,this.notify())}update(e){this.set(e(this.value))}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e(this.value)}};function P0(t){if(!t.includes("/"))throw new Error(`Invalid path: "${t}"`);return t.replace(/\/[^/]*$/,"")||"/"}function N0(t){if(t==="/")throw new Error(`Cannot get basename of "${t}"`);let e=t.lastIndexOf("/");return e===-1?t:t.slice(e+1)}function Ca(t){if(!t)return".";let e=[];for(let n of t.split("/"))n==="."||!n||(n===".."?e.length===0||e[e.length-1]===".."?e.push(".."):e[e.length-1]!=="/"&&e.pop():e.push(n));let r=e.join("/");return t.startsWith("/")?"/"+r:r||"."}function Vc(...t){if(t.length===0)return"";let e=t.join("/");return e=e.replace(/\/{2,}/g,"/"),e}function $0(t){if(t.length===0)return[];let e=t.split("/");return e[e.length-1]===""&&e.pop(),t[0]==="/"?e[0]="/":e[0]==="."&&e.shift(),e}function F0(...t){let e="";for(let r of t)if(r){if(!e){e=r;continue}r.startsWith("/")?e=r:e=Ca(Vc(e,r))}return e}function M0(t){var e;if(t.startsWith("content://com.android.externalstorage.documents/tree/primary")){if(t.indexOf("::")===-1){let n=decodeURIComponent(t).split("primary:")[1];return n.startsWith("/")||(n="/"+n),n}let r=t.split("::primary:")[1];return r.startsWith("/")||(r="/"+r),r}else if(t.startsWith("content://com.termux.documents/tree")){if(t.indexOf("::")===-1){let n=(e=decodeURIComponent(t).split("//")[2])==null?void 0:e.replace("data/data/com.termux/files/home","/$HOME");return n?`${n.startsWith("/")?n:"/"+n}`:"/$HOME"}return t.split("::")[1].replace("/data/data/com.termux/files/home","/$HOME")}else if(t.startsWith("file:///storage/emulated/0/"))return t.replace("file:///storage/emulated/0/","");throw new Error("Unsupported URI")}function L0(t){var a;if(!t||t==="."||t===".."||t==="./"||t==="../")throw new Error(`Cannot convert relative path "${t}" to URI. Paths must be absolute (starting with "/" or "/$HOME"). This usually happens when isomorphic-git tries to read the current directory.`);let e=Ca(t);if(e.startsWith("/$HOME")){let s=e.replace(/\/\$HOME(_BASEDIR)?/g,"");return s.startsWith("/")||(s="/"+s),"content://com.termux.documents/tree/%2Fdata%2Fdata%2Fcom.termux%2Ffiles%2Fhome::/data/data/com.termux/files/home"+s}let r=e.split("/"),n=localStorage.getItem("Path_ProjectRoot"),i,o;return n&&e.startsWith(n+"/")?(i=n.slice(1).replace(/\//g,"%2F"),o=e.slice(n.length+1)):n&&e===n?(i=n.slice(1).replace(/\//g,"%2F"),o=""):(i=((a=n==null?void 0:n.slice(1))==null?void 0:a.replace(/\//g,"%2F"))||r[1],o=r.slice(1).join("/")),`content://com.android.externalstorage.documents/tree/primary:${i}::primary:${o}`}var D0={dirname:P0,basename:N0,join:Vc,split:$0,resolve:F0,normalize:Ca,uriToPath:M0,pathToUri:L0},Y=D0;function H0(t,e){return t.status!==e.status?!1:"dir"in t&&"dir"in e?t.dir===e.dir:!0}var kr=class kr{constructor(){this.onFolderChange=()=>{this.refresh()};this.editorManagerWired=!1;this.destroyed=!1;this.wireAttempts=0;this.refreshToken=0;this.store=new ot({status:"loading"}),this.refresh(),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("add-folder",this.onFolderChange),editorManager.on("remove-folder",this.onFolderChange),editorManager.on("update-folder",this.onFolderChange),this.editorManagerWired=!0}catch(e){if(this.wireAttempts++,this.wireAttempts>=kr.MAX_WIRE_ATTEMPTS){console.error(`[RepoWatcher] desistindo de wirar editorManager ap\xF3s ${this.wireAttempts} tentativas:`,e);return}let r=Math.min(10*2**(this.wireAttempts-1),kr.MAX_WIRE_DELAY_MS);console.error(`[RepoWatcher] editorManager indispon\xEDvel no construtor, tentando de novo em ${r}ms:`,e),setTimeout(()=>this.wireEditorManagerEvents(),r)}}setIfChanged(e){H0(this.store.get(),e)||this.store.set(e)}async refresh(){let e=++this.refreshToken,r=this.store.get(),n=window.addedFolder;if(!n||n.length===0){this.setIfChanged({status:"no-folder"});return}if(n.length>1){this.setIfChanged({status:"multiple-folders"});return}let i=n[0].url;if(!i||i.length===0||i.length>200){console.warn("Invalid directory path:",i),this.setIfChanged({status:"no-folder"});return}let o;try{o=Y.uriToPath(i)}catch(a){console.error("[RepoWatcher] falha ao converter folderUrl em path:",i,a),this.setIfChanged({status:"no-folder"});return}if(!(r.status==="ready"&&r.dir===o)){try{localStorage.setItem("Path_ProjectRoot",o);let a=localStorage.getItem("Path_ProjectRoot");if(a!==o){console.error(`[RepoWatcher] Path_ProjectRoot N\xC3O foi persistido corretamente! Tentei salvar "${o}" mas localStorage.getItem() devolveu "${a}". localStorage pode estar bloqueado/indispon\xEDvel neste WebView. Abortando refresh pra evitar SecurityException no pr\xF3ximo git call.`),this.setIfChanged({status:"not-a-repo",dir:o});return}else console.log(`[RepoWatcher] folderUrl="${i}" -> dir="${o}" (Path_ProjectRoot salvo e confirmado)`)}catch(a){console.error(`[RepoWatcher] localStorage.setItem('Path_ProjectRoot', "${o}") lan\xE7ou erro:`,a),this.setIfChanged({status:"not-a-repo",dir:o});return}try{let a=await this.checkIsGitRepo(i);if(e!==this.refreshToken)return;this.setIfChanged(a?{status:"ready",dir:o}:{status:"not-a-repo",dir:o})}catch(a){if(console.error("Error checking repo status:",a),e!==this.refreshToken)return;this.setIfChanged({status:"no-folder"})}}}async checkIsGitRepo(e){try{let n=await acode.require("fs")(e);return(await Promise.race([n.lsDir(),new Promise((o,a)=>setTimeout(()=>a(new Error(`Tempo esgotado ao listar "${e}" (15s)`)),15e3))])).some(o=>o.name===".git"&&o.isDirectory)}catch(r){return typeof r=="string"&&(r.includes("Permission Denial")||r.includes("SecurityException"))?(console.warn("Permission denied accessing:",e),!1):(console.error("Error checking .git folder:",r),!1)}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}refreshNow(){return this.refresh()}destroy(){if(this.destroyed=!0,!!this.editorManagerWired)try{editorManager.off("add-folder",this.onFolderChange),editorManager.off("remove-folder",this.onFolderChange),editorManager.off("update-folder",this.onFolderChange)}catch(e){console.warn("[RepoWatcher] erro ao desregistrar editorManager:",e)}}};kr.MAX_WIRE_ATTEMPTS=10,kr.MAX_WIRE_DELAY_MS=2e3;var Cr=kr;var Ei=class{constructor(e,r=2500){this.repo=e;this.intervalMs=r;this.timer=null;this.lastRaw=null;this.inFlight=!1;this.store=new ot(null)}start(){this.timer||(this.tick(),this.timer=setInterval(()=>{this.tick()},this.intervalMs))}stop(){this.timer&&(clearInterval(this.timer),this.timer=null)}async tick(){if(!this.inFlight){this.inFlight=!0;try{let e=await this.repo.readHeadRaw();e!==this.lastRaw&&(this.lastRaw=e,this.store.set(e))}finally{this.inFlight=!1}}}destroy(){this.stop()}};function Ta(){let t=editorManager.activeFile;return t?{uri:t.uri,filename:t.filename,location:t.location}:null}var ki=class{constructor(){this.onSwitchFile=()=>{this.store.set(Ta())};this.editorManagerWired=!1;this.destroyed=!1;let e=null;try{e=Ta()}catch(r){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor:",r)}this.store=new ot(e),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("switch-file",this.onSwitchFile),editorManager.on("remove-file",this.onSwitchFile),this.editorManagerWired=!0,this.store.set(Ta())}catch(e){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor, tentando de novo:",e),setTimeout(()=>this.wireEditorManagerEvents(),0)}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}destroy(){this.destroyed=!0,this.editorManagerWired&&(editorManager.off("switch-file",this.onSwitchFile),editorManager.off("remove-file",this.onSwitchFile))}};var cn={};R0(cn,{Errors:()=>Ip,STAGE:()=>Ht,TREE:()=>ye,WORKDIR:()=>an,abortMerge:()=>Bp,add:()=>oi,addNote:()=>Hp,addRemote:()=>Co,annotatedTag:()=>To,branch:()=>ci,checkout:()=>At,cherryPick:()=>Wp,clone:()=>Xp,commit:()=>di,currentBranch:()=>Ao,default:()=>L_,deleteBranch:()=>ui,deleteRef:()=>Io,deleteRemote:()=>Ro,deleteTag:()=>Yp,expandOid:()=>Jp,expandRef:()=>Qp,fastForward:()=>rm,fetch:()=>nm,findMergeBase:()=>im,findRoot:()=>am,getConfig:()=>fi,getConfigAll:()=>sm,getRemoteInfo:()=>cm,getRemoteInfo2:()=>dm,hashBlob:()=>um,indexPack:()=>fm,init:()=>Oo,isDescendent:()=>pm,isIgnored:()=>Bo,listBranches:()=>hi,listFiles:()=>Po,listNotes:()=>gm,listRefs:()=>wm,listRemotes:()=>No,listServerRefs:()=>ym,listTags:()=>$o,log:()=>Fo,merge:()=>vm,packObjects:()=>_m,pull:()=>Mo,push:()=>Lo,readBlob:()=>Do,readCommit:()=>Vt,readNote:()=>Cm,readObject:()=>Tm,readTag:()=>Ho,readTree:()=>Uo,remove:()=>Go,removeNote:()=>Sm,renameBranch:()=>Am,resetIndex:()=>zo,resolveRef:()=>xr,setConfig:()=>pi,stash:()=>Kt,status:()=>Nm,statusMatrix:()=>mi,tag:()=>Fm,updateIndex:()=>Mm,version:()=>Lm,walk:()=>jo,writeBlob:()=>Dm,writeCommit:()=>Hm,writeObject:()=>Um,writeRef:()=>Wo,writeTag:()=>Gm,writeTree:()=>zm});var yc=it(Ou(),1),wp=it($u(),1),hr=it(Mu(),1),yp=it(Du(),1),xo=it(Sh(),1),Ln=it(Rh(),1),bp=it(Dh(),1),vp=it(jh(),1),W=class t extends Error{constructor(e){super(e),this.caller=""}toJSON(){return{code:this.code,data:this.data,caller:this.caller,message:this.message,stack:this.stack}}fromJSON(e){let r=new t(e.message);return r.code=e.code,r.data=e.data,r.caller=e.caller,r.stack=e.stack,r}get isIsomorphicGitError(){return!0}},Dn=class t extends W{constructor(e){super(`Modifying the index is not possible because you have unmerged files: ${e.toString}. Fix them up in the work tree, and then use 'git add/rm as appropriate to mark resolution and make a commit.`),this.code=this.name=t.code,this.data={filepaths:e}}};Dn.code="UnmergedPathsError";var G=class t extends W{constructor(e){super(`An internal error caused this command to fail.

If you're using an application that depends on isomorphic-git, please report this error to that application's developers.

If you're a developer and you believe this is a bug in isomorphic-git, please file an issue at https://github.com/isomorphic-git/isomorphic-git/issues with a minimal reproduction, version and environment details, and this error message: ${e}`),this.code=this.name=t.code,this.data={message:e}}};G.code="InternalError";var pr=class t extends W{constructor(e){super(`The filepath "${e}" contains unsafe character sequences`),this.code=this.name=t.code,this.data={filepath:e}}};pr.code="UnsafeFilepathError";var Je=class{constructor(e){this.buffer=e,this._start=0}eof(){return this._start>=this.buffer.length}tell(){return this._start}seek(e){this._start=e}slice(e){let r=this.buffer.slice(this._start,this._start+e);return this._start+=e,r}toString(e,r){let n=this.buffer.toString(e,this._start,this._start+r);return this._start+=r,n}write(e,r,n){let i=this.buffer.write(e,this._start,r,n);return this._start+=r,i}copy(e,r,n){let i=e.copy(this.buffer,this._start,r,n);return this._start+=i,i}readUInt8(){let e=this.buffer.readUInt8(this._start);return this._start+=1,e}writeUInt8(e){let r=this.buffer.writeUInt8(e,this._start);return this._start+=1,r}readUInt16BE(){let e=this.buffer.readUInt16BE(this._start);return this._start+=2,e}writeUInt16BE(e){let r=this.buffer.writeUInt16BE(e,this._start);return this._start+=2,r}readUInt32BE(){let e=this.buffer.readUInt32BE(this._start);return this._start+=4,e}writeUInt32BE(e){let r=this.buffer.writeUInt32BE(e,this._start);return this._start+=4,r}};function _o(t,e){return-(t<e)||+(t>e)}function xp(t,e){return _o(t.path,e.path)}function _p(t){let e=t>0?t>>12:0;e!==4&&e!==8&&e!==10&&e!==14&&(e=8);let r=t&511;return r&73?r=493:r=420,e!==8&&(r=0),(e<<12)+r}var gt=2**32;function Wh(t,e,r,n){if(t!==void 0&&e!==void 0)return[t,e];r===void 0&&(r=n.valueOf());let i=Math.floor(r/1e3),o=(r-i*1e3)*1e6;return[i,o]}function Xr(t){let[e,r]=Wh(t.ctimeSeconds,t.ctimeNanoseconds,t.ctimeMs,t.ctime),[n,i]=Wh(t.mtimeSeconds,t.mtimeNanoseconds,t.mtimeMs,t.mtime);return{ctimeSeconds:e%gt,ctimeNanoseconds:r%gt,mtimeSeconds:n%gt,mtimeNanoseconds:i%gt,dev:t.dev%gt,ino:t.ino%gt,mode:_p(t.mode%gt),uid:t.uid%gt,gid:t.gid%gt,size:t.size>-1?t.size%gt:0}}function Ax(t){let e="";for(let r of new Uint8Array(t))r<16&&(e+="0"),e+=r.toString(16);return e}var Ks=null;async function yt(t){return Ks===null&&(Ks=await Rx()),Ks?Ep(t):Ix(t)}function Ix(t){return new yc.default().update(t).digest("hex")}async function Ep(t){let e=await crypto.subtle.digest("SHA-1",t);return Ax(e)}async function Rx(){try{return await Ep(new Uint8Array([]))==="da39a3ee5e6b4b0d3255bfef95601890afd80709"}catch{}return!1}function Ox(t){return{assumeValid:!!(t&32768),extended:!!(t&16384),stage:(t&12288)>>12,nameLength:t&4095}}function Bx(t){let e=t.flags;return e.extended=!1,e.nameLength=Math.min(Buffer.from(t.path).length,4095),(e.assumeValid?32768:0)+(e.extended?16384:0)+((e.stage&3)<<12)+(e.nameLength&4095)}var oc=class t{constructor(e,r){this._dirty=!1,this._unmergedPaths=r||new Set,this._entries=e||new Map}_addEntry(e){if(e.flags.stage===0)e.stages=[e],this._entries.set(e.path,e),this._unmergedPaths.delete(e.path);else{let r=this._entries.get(e.path);r||(this._entries.set(e.path,e),r=e),r.stages[e.flags.stage]=e,this._unmergedPaths.add(e.path)}}static async from(e){if(Buffer.isBuffer(e))return t.fromBuffer(e);if(e===null)return new t(null);throw new G("invalid type passed to GitIndex.from")}static async fromBuffer(e){if(e.length===0)throw new G("Index file is empty (.git/index)");let r=new t,n=new Je(e),i=n.toString("utf8",4);if(i!=="DIRC")throw new G(`Invalid dircache magic file number: ${i}`);let o=await yt(e.slice(0,-20)),a=e.slice(-20).toString("hex");if(a!==o)throw new G(`Invalid checksum in GitIndex buffer: expected ${a} but saw ${o}`);let s=n.readUInt32BE();if(s!==2)throw new G(`Unsupported dircache version: ${s}`);let d=n.readUInt32BE(),l=0;for(;!n.eof()&&l<d;){let c={};c.ctimeSeconds=n.readUInt32BE(),c.ctimeNanoseconds=n.readUInt32BE(),c.mtimeSeconds=n.readUInt32BE(),c.mtimeNanoseconds=n.readUInt32BE(),c.dev=n.readUInt32BE(),c.ino=n.readUInt32BE(),c.mode=n.readUInt32BE(),c.uid=n.readUInt32BE(),c.gid=n.readUInt32BE(),c.size=n.readUInt32BE(),c.oid=n.slice(20).toString("hex");let u=n.readUInt16BE();c.flags=Ox(u);let f=e.indexOf(0,n.tell()+1)-n.tell();if(f<1)throw new G(`Got a path length of: ${f}`);if(c.path=n.toString("utf8",f),c.path.includes("..\\")||c.path.includes("../"))throw new pr(c.path);let h=8-(n.tell()-12)%8;for(h===0&&(h=8);h--;){let p=n.readUInt8();if(p!==0)throw new G(`Expected 1-8 null characters but got '${p}' after ${c.path}`);if(n.eof())throw new G("Unexpected end of file")}c.stages=[],r._addEntry(c),l++}return r}get unmergedPaths(){return[...this._unmergedPaths]}get entries(){return[...this._entries.values()].sort(xp)}get entriesMap(){return this._entries}get entriesFlat(){return[...this.entries].flatMap(e=>e.stages.length>1?e.stages.filter(r=>r):e)}*[Symbol.iterator](){for(let e of this.entries)yield e}insert({filepath:e,stats:r,oid:n,stage:i=0}){r||(r={ctimeSeconds:0,ctimeNanoseconds:0,mtimeSeconds:0,mtimeNanoseconds:0,dev:0,ino:0,mode:0,uid:0,gid:0,size:0}),r=Xr(r);let o=Buffer.from(e),a={ctimeSeconds:r.ctimeSeconds,ctimeNanoseconds:r.ctimeNanoseconds,mtimeSeconds:r.mtimeSeconds,mtimeNanoseconds:r.mtimeNanoseconds,dev:r.dev,ino:r.ino,mode:r.mode||33188,uid:r.uid,gid:r.gid,size:r.size,path:e,oid:n,flags:{assumeValid:!1,extended:!1,stage:i,nameLength:o.length<4095?o.length:4095},stages:[]};this._addEntry(a),this._dirty=!0}delete({filepath:e}){if(this._entries.has(e))this._entries.delete(e);else for(let r of this._entries.keys())r.startsWith(e+"/")&&this._entries.delete(r);this._unmergedPaths.has(e)&&this._unmergedPaths.delete(e),this._dirty=!0}clear(){this._entries.clear(),this._dirty=!0}has({filepath:e}){return this._entries.has(e)}render(){return this.entries.map(e=>`${e.mode.toString(8)} ${e.oid}    ${e.path}`).join(`
`)}static async _entryToBuffer(e){let r=Buffer.from(e.path),n=Math.ceil((62+r.length+1)/8)*8,i=Buffer.alloc(n),o=new Je(i),a=Xr(e);return o.writeUInt32BE(a.ctimeSeconds),o.writeUInt32BE(a.ctimeNanoseconds),o.writeUInt32BE(a.mtimeSeconds),o.writeUInt32BE(a.mtimeNanoseconds),o.writeUInt32BE(a.dev),o.writeUInt32BE(a.ino),o.writeUInt32BE(a.mode),o.writeUInt32BE(a.uid),o.writeUInt32BE(a.gid),o.writeUInt32BE(a.size),o.write(e.oid,20,"hex"),o.writeUInt16BE(Bx(e)),o.write(e.path,r.length,"utf8"),i}async toObject(){let e=Buffer.alloc(12),r=new Je(e);r.write("DIRC",4,"utf8"),r.writeUInt32BE(2),r.writeUInt32BE(this.entriesFlat.length);let n=[];for(let s of this.entries)if(n.push(t._entryToBuffer(s)),s.stages.length>1)for(let d of s.stages)d&&d!==s&&n.push(t._entryToBuffer(d));n=await Promise.all(n);let i=Buffer.concat(n),o=Buffer.concat([e,i]),a=await yt(o);return Buffer.concat([o,Buffer.from(a,"hex")])}};function lo(t,e,r=!0,n=!0){let i=Xr(t),o=Xr(e);return r&&i.mode!==o.mode||i.mtimeSeconds!==o.mtimeSeconds||i.ctimeSeconds!==o.ctimeSeconds||i.uid!==o.uid||i.gid!==o.gid||n&&i.ino!==o.ino||i.size!==o.size}var Xs;function Px(){return Xs===void 0&&(Xs=new wp.default({maxPending:1/0})),Xs}function we(t,e){return Px().acquire(t,e)}var Ys=Symbol("IndexCache");function Nx(){return{map:new Map,stats:new Map}}async function $x(t,e,r){let[n,i]=await Promise.all([t.lstat(e),t.read(e)]),o=await oc.from(i);r.map.set(e,o),r.stats.set(e,n)}async function Fx(t,e,r){let n=r.stats.get(e);if(n===void 0)return!0;if(n===null)return!1;let i=await t.lstat(e);return i===null?!1:lo(n,i)}var de=class{static async acquire({fs:e,gitdir:r,cache:n,allowUnmerged:i=!0},o){n[Ys]||(n[Ys]=Nx());let a=`${r}/index`,s,d=[];return await we(a,async()=>{let l=n[Ys];await Fx(e,a,l)&&await $x(e,a,l);let c=l.map.get(a);if(d=c.unmergedPaths,d.length&&!i)throw new Dn(d);if(s=await o(c),c._dirty){let u=await c.toObject();await e.write(a,u),l.stats.set(a,await e.lstat(a)),c._dirty=!1}}),s}};function uo(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e>-1&&(t=t.slice(e+1)),t}function mr(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e===-1?".":e===0?"/":t.slice(0,e)}function kp(t){let e=new Map,r=function(i){if(!e.has(i)){let o={type:"tree",fullpath:i,basename:uo(i),metadata:{},children:[]};e.set(i,o),o.parent=r(mr(i)),o.parent&&o.parent!==o&&o.parent.children.push(o)}return e.get(i)},n=function(i,o){if(!e.has(i)){let a={type:"blob",fullpath:i,basename:uo(i),metadata:o,parent:r(mr(i)),children:[]};a.parent&&a.parent.children.push(a),e.set(i,a)}return e.get(i)};r(".");for(let i of t)n(i.path,i);return e}function Mx(t){switch(t){case 16384:return"tree";case 33188:return"blob";case 33261:return"blob";case 40960:return"blob";case 57344:return"commit"}throw new G(`Unexpected GitTree entry mode: ${t.toString(8)}`)}var ac=class{constructor({fs:e,gitdir:r,cache:n}){this.treePromise=de.acquire({fs:e,gitdir:r,cache:n},async function(o){return kp(o.entries)});let i=this;this.ConstructEntry=class{constructor(a){this._fullpath=a,this._type=!1,this._mode=!1,this._stat=!1,this._oid=!1}async type(){return i.type(this)}async mode(){return i.mode(this)}async stat(){return i.stat(this)}async content(){return i.content(this)}async oid(){return i.oid(this)}}}async readdir(e){let r=e._fullpath,i=(await this.treePromise).get(r);if(!i||i.type==="blob")return null;if(i.type!=="tree")throw new Error(`ENOTDIR: not a directory, scandir '${r}'`);let o=i.children.map(a=>a.fullpath);return o.sort(_o),o}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let n=(await this.treePromise).get(e._fullpath);if(!n)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let i=n.type==="tree"?{}:Xr(n.metadata);e._type=n.type==="tree"?"tree":Mx(i.mode),e._mode=i.mode,n.type==="tree"?e._stat=void 0:e._stat=i}return e._stat}async content(e){}async oid(e){if(e._oid===!1){let n=(await this.treePromise).get(e._fullpath);e._oid=n.metadata.oid}return e._oid}},Eo=Symbol("GitWalkSymbol");function Ht(){let t=Object.create(null);return Object.defineProperty(t,Eo,{value:function({fs:e,gitdir:r,cache:n}){return new ac({fs:e,gitdir:r,cache:n})}}),Object.freeze(t),t}var Q=class t extends W{constructor(e){super(`Could not find ${e}.`),this.code=this.name=t.code,this.data={what:e}}};Q.code="NotFoundError";var ke=class t extends W{constructor(e,r,n,i){super(`Object ${e} ${i?`at ${i}`:""}was anticipated to be a ${n} but it is a ${r}.`),this.code=this.name=t.code,this.data={oid:e,actual:r,expected:n,filepath:i}}};ke.code="ObjectTypeError";var Ut=class t extends W{constructor(e){super(`Expected a 40-char hex object id but saw "${e}".`),this.code=this.name=t.code,this.data={value:e}}};Ut.code="InvalidOidError";var De=class t extends W{constructor(e,r){super(`"${e}" would be an invalid git reference. (Hint: a valid alternative would be "${r}".)`),this.code=this.name=t.code,this.data={ref:e,suggestion:r}}};De.code="InvalidRefNameError";var Hn=class t extends W{constructor(e){super(`Could not find a fetch refspec for remote "${e}". Make sure the config file has an entry like the following:
[remote "${e}"]
	fetch = +refs/heads/*:refs/remotes/origin/*
`),this.code=this.name=t.code,this.data={remote:e}}};Hn.code="NoRefspecError";var fo=class t{constructor(e){if(this.refs=new Map,this.parsedConfig=[],e){let r=null;this.parsedConfig=e.trim().split(`
`).map(n=>{if(/^\s*#/.test(n))return{line:n,comment:!0};let i=n.indexOf(" ");if(n.startsWith("^")){let o=n.slice(1);return this.refs.set(r+"^{}",o),{line:n,ref:r,peeled:o}}else{let o=n.slice(0,i);return r=n.slice(i+1),this.refs.set(r,o),{line:n,ref:r,oid:o}}})}return this}static from(e){return new t(e)}delete(e){this.parsedConfig=this.parsedConfig.filter(r=>r.ref!==e),this.refs.delete(e)}toString(){return this.parsedConfig.map(({line:e})=>e).join(`
`)+`
`}},ho=class t{constructor({remotePath:e,localPath:r,force:n,matchPrefix:i}){Object.assign(this,{remotePath:e,localPath:r,force:n,matchPrefix:i})}static from(e){let[r,n,i,o,a]=e.match(/^(\+?)(.*?)(\*?):(.*?)(\*?)$/).slice(1),s=r==="+",d=i==="*";if(d!==(a==="*"))throw new G("Invalid refspec");return new t({remotePath:n,localPath:o,force:s,matchPrefix:d})}translate(e){if(this.matchPrefix){if(e.startsWith(this.remotePath))return this.localPath+e.replace(this.remotePath,"")}else if(e===this.remotePath)return this.localPath;return null}reverseTranslate(e){if(this.matchPrefix){if(e.startsWith(this.localPath))return this.remotePath+e.replace(this.localPath,"")}else if(e===this.localPath)return this.remotePath;return null}},sc=class t{constructor(e=[]){this.rules=e}static from(e){let r=[];for(let n of e)r.push(ho.from(n));return new t(r)}add(e){let r=ho.from(e);this.rules.push(r)}translate(e){let r=[];for(let n of this.rules)for(let i of e){let o=n.translate(i);o&&r.push([i,o])}return r}translateOne(e){let r=null;for(let n of this.rules){let i=n.translate(e);i&&(r=i)}return r}localNamespaces(){return this.rules.filter(e=>e.matchPrefix).map(e=>e.localPath.replace(/\/$/,""))}};function Lx(t,e){let r=t.replace(/\^\{\}$/,""),n=e.replace(/\^\{\}$/,""),i=-(r<n)||+(r>n);return i===0?t.endsWith("^{}")?1:-1:i}var Dx=/(^|[/.])([/.]|$)|^@$|@{|[\x00-\x20\x7f~^:?*[\\]|\.lock(\/|$)/;function Yr(t,e){if(typeof t!="string")throw new TypeError("Reference name must be a string");return!Dx.test(t)&&(!!e||t.includes("/"))}function Hx(t,e){let r="",n=0,i=-1,o=0,a="\0";for(let s=0;s<=t.length;++s){if(s<t.length)a=t[s];else{if(a==="/")break;a="/"}if(a==="/"){if(!(i===s-1||o===1))if(o===2){if(r.length<2||n!==2||r.at(-1)!=="."||r.at(-2)!=="."){if(r.length>2){let d=r.lastIndexOf("/");d===-1?(r="",n=0):(r=r.slice(0,d),n=r.length-1-r.lastIndexOf("/")),i=s,o=0;continue}else if(r.length!==0){r="",n=0,i=s,o=0;continue}}e&&(r+=r.length>0?"/..":"..",n=2)}else r.length>0?r+="/"+t.slice(i+1,s):r=t.slice(i+1,s),n=s-i-1;i=s,o=0}else a==="."&&o!==-1?++o:o=-1}return r}function Ux(t){return t.length>=2&&/^[a-zA-Z]:/.test(t)?t.slice(0,2):null}function Gx(t){if(!t.length)return".";t=t.replace(/\\/g,"/");let e=Ux(t),r=t[0]==="/"||e!==null&&t[2]==="/",n=t.at(-1)==="/",i=e?t.slice(2):t,o=Hx(i,!r);if(!o.length){let a=e?r?e+"/":e:r?"/":".";return n&&!r?a+"/":a}return n&&(o+="/"),e?r?`${e}/${o}`:`${e}${o}`:r?`/${o}`:o}function O(...t){if(t.length===0)return".";let e;for(let r=0;r<t.length;++r){let n=t[r].replace(/\\/g,"/");n.length!==0&&(/^[a-zA-Z]:\//.test(n)||e===void 0?e=n:e+="/"+n)}return e===void 0?".":Gx(e)}var zx=t=>{if(typeof t=="number")return t;t=t.toLowerCase();let e=parseInt(t);return t.endsWith("k")&&(e*=1024),t.endsWith("m")&&(e*=1024*1024),t.endsWith("g")&&(e*=1024*1024*1024),e},Fn=t=>{if(typeof t=="boolean")return t;if(t=t.trim().toLowerCase(),t==="true"||t==="yes"||t==="on")return!0;if(t==="false"||t==="no"||t==="off")return!1;throw Error(`Expected 'true', 'false', 'yes', 'no', 'on', or 'off', but got ${t}`)},qh={core:{filemode:Fn,bare:Fn,logallrefupdates:Fn,symlinks:Fn,ignorecase:Fn,bigFileThreshold:zx}},jx=/^\[([A-Za-z0-9-.]+)(?: "(.*)")?\]$/,Wx=/^[A-Za-z0-9-.]+$/,qx=/^([A-Za-z][A-Za-z-]*)(?: *= *(.*))?$/,Zx=/^[A-Za-z][A-Za-z-]*$/,Vx=/^(.*?)( *[#;].*)$/,Kx=t=>{let e=jx.exec(t);if(e!=null){let[r,n]=e.slice(1);return[r,n]}return null},Xx=t=>{let e=qx.exec(t);if(e!=null){let[r,n="true"]=e.slice(1),i=Yx(n),o=Jx(i);return[r,o]}return null},Yx=t=>{let e=Vx.exec(t);if(e==null)return t;let[r,n]=e.slice(1);return Zh(r)&&Zh(n)?`${r}${n}`:r},Zh=t=>(t.match(/(?:^|[^\\])"/g)||[]).length%2!==0,Jx=t=>t.split("").reduce((e,r,n,i)=>{let o=r==='"'&&i[n-1]!=="\\",a=r==="\\"&&i[n+1]==='"';return o||a?e:e+r},""),Vh=t=>t!=null?t.toLowerCase():null,cc=(t,e,r)=>[Vh(t),e,Vh(r)].filter(n=>n!=null).join("."),Kh=t=>{let e=t.split("."),r=e.shift(),n=e.pop(),i=e.length?e.join("."):void 0;return{section:r,subsection:i,name:n,path:cc(r,i,n),sectionPath:cc(r,i,null),isSection:!!r}},Qx=(t,e)=>t.reduce((r,n,i)=>e(n)?i:r,-1),lc=class t{constructor(e){let r=null,n=null;this.parsedConfig=e?e.split(`
`).map(i=>{let o=null,a=null,s=i.trim(),d=Kx(s),l=d!=null;if(l)[r,n]=d;else{let u=Xx(s);u!=null&&([o,a]=u)}let c=cc(r,n,o);return{line:i,isSection:l,section:r,subsection:n,name:o,value:a,path:c}}):[]}static from(e){return new t(e)}async get(e,r=!1){let n=Kh(e).path,i=this.parsedConfig.filter(o=>o.path===n).map(({section:o,name:a,value:s})=>{let d=qh[o]&&qh[o][a];return d?d(s):s});return r?i:i.pop()}async getall(e){return this.get(e,!0)}async getSubsections(e){return this.parsedConfig.filter(r=>r.isSection&&r.section===e).map(r=>r.subsection)}async deleteSection(e,r){this.parsedConfig=this.parsedConfig.filter(n=>!(n.section===e&&n.subsection===r))}async append(e,r){return this.set(e,r,!0)}async set(e,r,n=!1){let{section:i,subsection:o,name:a,path:s,sectionPath:d,isSection:l}=Kh(e),c=Qx(this.parsedConfig,u=>u.path===s);if(r==null)c!==-1&&this.parsedConfig.splice(c,1);else if(c!==-1){let u=this.parsedConfig[c],f=Object.assign({},u,{name:a,value:r,modified:!0});n?this.parsedConfig.splice(c+1,0,f):this.parsedConfig[c]=f}else{let u=this.parsedConfig.findIndex(h=>h.path===d),f={section:i,subsection:o,name:a,value:r,modified:!0,path:s};if(Wx.test(i)&&Zx.test(a))if(u>=0)this.parsedConfig.splice(u+1,0,f);else{let h={isSection:l,section:i,subsection:o,modified:!0,path:d};this.parsedConfig.push(h,f)}}}toString(){return this.parsedConfig.map(({line:e,section:r,subsection:n,name:i,value:o,modified:a=!1})=>a?i!=null&&o!=null?typeof o=="string"&&/[#;]/.test(o)?`	${i} = "${o}"`:`	${i} = ${o}`:n!=null?`[${r} "${n}"]`:`[${r}]`:e).join(`
`)}},ce=class{static async get({fs:e,gitdir:r}){let n=await e.read(`${r}/config`,{encoding:"utf8"});return lc.from(n)}static async save({fs:e,gitdir:r,config:n}){await e.write(`${r}/config`,n.toString(),{encoding:"utf8"})}},Mn=t=>[`${t}`,`refs/${t}`,`refs/tags/${t}`,`refs/heads/${t}`,`refs/remotes/${t}`,`refs/remotes/${t}/HEAD`],dc=["config","description","index","shallow","commondir"];function ur(t){if(dc.includes(t))throw new De(t,`refs/heads/${t}`);if(!Yr(t,!0))throw new De(t,hr.default.clean(t))}var F=class t{static async updateRemoteRefs({fs:e,gitdir:r,remote:n,refs:i,symrefs:o,tags:a,refspecs:s=void 0,prune:d=!1,pruneTags:l=!1}){for(let g of i.values())if(!g.match(/[0-9a-f]{40}/))throw new Ut(g);let c=await ce.get({fs:e,gitdir:r});if(!s){if(s=await c.getall(`remote.${n}.fetch`),s.length===0)throw new Hn(n);s.unshift(`+HEAD:refs/remotes/${n}/HEAD`)}let u=sc.from(s),f=new Map,h=u.translate([...i.keys()]),p=[];for(let[g,v]of u.translate([...o.keys()])){let _=u.translateOne(o.get(g));_&&(ur(_),p.push([v,`ref: ${_}`]))}let m=a?[...i.keys()].filter(g=>g.startsWith("refs/tags")&&!g.endsWith("^{}")):[];for(let[,g]of h)ur(g);for(let[g]of p)ur(g);if(m.forEach(ur),l){let g=await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"});await t.deleteRefs({fs:e,gitdir:r,refs:g.map(v=>`refs/tags/${v}`)})}for(let g of m)if(!await t.exists({fs:e,gitdir:r,ref:g})){let v=i.get(g);f.set(g,v)}for(let[g,v]of h){let _=i.get(g);f.set(v,_)}for(let[g,v]of p)f.set(g,v);let y=[];if(d){for(let g of u.localNamespaces()){let v=(await t.listRefs({fs:e,gitdir:r,filepath:g})).map(_=>`${g}/${_}`);for(let _ of v)f.has(_)||y.push(_)}y.length>0&&await t.deleteRefs({fs:e,gitdir:r,refs:y})}for(let[g,v]of f)await we(g,async()=>e.write(O(r,g),`${v.trim()}
`,"utf8"));return{pruned:y}}static async writeRef({fs:e,gitdir:r,ref:n,value:i}){if(ur(n),!i.match(/[0-9a-f]{40}/))throw new Ut(i);await we(n,async()=>e.write(O(r,n),`${i.trim()}
`,"utf8"))}static async writeSymbolicRef({fs:e,gitdir:r,ref:n,value:i}){ur(n),await we(n,async()=>e.write(O(r,n),`ref: ${i.trim()}
`,"utf8"))}static async deleteRef({fs:e,gitdir:r,ref:n}){return t.deleteRefs({fs:e,gitdir:r,refs:[n]})}static async deleteRefs({fs:e,gitdir:r,refs:n}){n.forEach(ur),await Promise.all(n.map(s=>e.rm(O(r,s))));let i=await we("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"})),o=fo.from(i),a=o.refs.size;for(let s of n)o.refs.has(s)&&o.delete(s);o.refs.size<a&&(i=o.toString(),await we("packed-refs",async()=>e.write(`${r}/packed-refs`,i,{encoding:"utf8"})))}static async resolve({fs:e,gitdir:r,ref:n,depth:i=void 0,visited:o=new Set}){if(i!==void 0&&(i--,i===-1))return n;if(n.startsWith("ref: "))return n=n.slice(5),t.resolve({fs:e,gitdir:r,ref:n,depth:i,visited:o});if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let a=await t.packedRefs({fs:e,gitdir:r}),s=Mn(n).filter(d=>!dc.includes(d));for(let d of s){let l=await we(d,async()=>await e.read(`${r}/${d}`,{encoding:"utf8"})||a.get(d));if(l){if(o.has(d))throw new G(`Circular reference detected while resolving ref "${d}"`);return o.add(d),t.resolve({fs:e,gitdir:r,ref:l.trim(),depth:i,visited:o})}}throw new Q(n)}static async isUnbornBranch({fs:e,gitdir:r,ref:n}){let i;try{i=await t.resolve({fs:e,gitdir:r,ref:"HEAD",depth:2})}catch{return!1}return i.startsWith("refs/heads/")?n==="HEAD"||Mn(n).includes(i):!1}static async exists({fs:e,gitdir:r,ref:n}){try{return await t.expand({fs:e,gitdir:r,ref:n}),!0}catch{return!1}}static async expand({fs:e,gitdir:r,ref:n}){if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let i=await t.packedRefs({fs:e,gitdir:r}),o=Mn(n).filter(a=>!dc.includes(a));for(let a of o)if(await we(a,async()=>e.exists(`${r}/${a}`))||i.has(a))return a;throw new Q(n)}static async expandAgainstMap({ref:e,map:r}){let n=Mn(e);for(let i of n)if(await r.has(i))return i;throw new Q(e)}static resolveAgainstMap({ref:e,fullref:r=e,depth:n=void 0,map:i}){if(n!==void 0&&(n--,n===-1))return{fullref:r,oid:e};if(e.startsWith("ref: "))return e=e.slice(5),t.resolveAgainstMap({ref:e,fullref:r,depth:n,map:i});if(e.length===40&&/[0-9a-f]{40}/.test(e))return{fullref:r,oid:e};let o=Mn(e);for(let a of o){let s=i.get(a);if(s)return t.resolveAgainstMap({ref:s.trim(),fullref:a,depth:n,map:i})}throw new Q(e)}static async packedRefs({fs:e,gitdir:r}){let n=await we("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"}));return fo.from(n).refs}static async listRefs({fs:e,gitdir:r,filepath:n}){let i=t.packedRefs({fs:e,gitdir:r}),o=null;try{o=await e.readdirDeep(`${r}/${n}`),o=o.map(a=>a.replace(`${r}/${n}/`,""))}catch{o=[]}for(let a of(await i).keys())a.startsWith(n)&&(a=a.replace(n+"/",""),o.includes(a)||o.push(a));return o.sort(Lx),o}static async listBranches({fs:e,gitdir:r,remote:n}){return n?t.listRefs({fs:e,gitdir:r,filepath:`refs/remotes/${n}`}):t.listRefs({fs:e,gitdir:r,filepath:"refs/heads"})}static async listTags({fs:e,gitdir:r}){return(await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"})).filter(i=>!i.endsWith("^{}"))}};function e1(t,e){return _o(Xh(t),Xh(e))}function Xh(t){return t.mode==="040000"?t.path+"/":t.path}function Cp(t){switch(t){case"040000":return"tree";case"100644":return"blob";case"100755":return"blob";case"120000":return"blob";case"160000":return"commit"}throw new G(`Unexpected GitTree entry mode: ${t}`)}function t1(t){let e=[],r=0;for(;r<t.length;){let n=t.indexOf(32,r);if(n===-1)throw new G(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next space character.`);let i=t.indexOf(0,r);if(i===-1)throw new G(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next null character.`);let o=t.slice(r,n).toString("utf8");o==="40000"&&(o="040000");let a=Cp(o),s=t.slice(n+1,i).toString("utf8"),d=s.replace(/[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/g,""),c=d.split(":")[0].toLowerCase().replace(/[. ]+$/,"");if(s.includes("\\")||s.includes("/")||d==="."||d===".."||c===".git"||/^\.?git~[1-9]$/.test(c))throw new pr(s);let u=t.slice(i+1,i+21).toString("hex");r=i+21,e.push({mode:o,path:s,oid:u,type:a})}return e}function r1(t){if(typeof t=="number"&&(t=t.toString(8)),t.match(/^0?4.*/))return"040000";if(t.match(/^1006.*/))return"100644";if(t.match(/^1007.*/))return"100755";if(t.match(/^120.*/))return"120000";if(t.match(/^160.*/))return"160000";throw new G(`Could not understand file mode: ${t}`)}function n1(t){return!t.oid&&t.sha&&(t.oid=t.sha),t.mode=r1(t.mode),t.type||(t.type=Cp(t.mode)),t}var Be=class t{constructor(e){if(Buffer.isBuffer(e))this._entries=t1(e);else if(Array.isArray(e))this._entries=e.map(n1);else throw new G("invalid type passed to GitTree constructor");this._entries.sort(xp)}static from(e){return new t(e)}render(){return this._entries.map(e=>`${e.mode} ${e.type} ${e.oid}    ${e.path}`).join(`
`)}toObject(){let e=[...this._entries];return e.sort(e1),Buffer.concat(e.map(r=>{let n=Buffer.from(r.mode.replace(/^0/,"")),i=Buffer.from(" "),o=Buffer.from(r.path,"utf8"),a=Buffer.from([0]),s=Buffer.from(r.oid,"hex");return Buffer.concat([n,i,o,a,s])}))}entries(){return this._entries}*[Symbol.iterator](){for(let e of this._entries)yield e}},Gt=class{static wrap({type:e,object:r}){let n=`${e} ${r.length}\0`,i=n.length,o=i+r.length,a=new Uint8Array(o);for(let s=0;s<i;s++)a[s]=n.charCodeAt(s);return a.set(r,i),a}static unwrap(e){let r=e.indexOf(32),n=e.indexOf(0),i=e.slice(0,r).toString("utf8"),o=e.slice(r+1,n).toString("utf8"),a=e.length-(n+1);if(parseInt(o)!==a)throw new G(`Length mismatch: expected ${o} bytes but got ${a} instead.`);return{type:i,object:Buffer.from(e.slice(n+1))}}};async function Tp({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`,i=await t.read(`${e}/${n}`);return i?{object:i,format:"deflated",source:n}:null}function i1(t,e){let r=new Je(t),n=Yh(r);if(n!==e.byteLength)throw new G(`applyDelta expected source buffer to be ${n} bytes but the provided buffer was ${e.length} bytes`);let i=Yh(r),o,a=Qh(r,e);if(a.byteLength===i)o=a;else{let s=[a],d=a.byteLength;for(;!r.eof();){let l=Qh(r,e);s.push(l),d+=l.byteLength}if(i!==d)throw new G(`applyDelta expected target buffer to be ${i} bytes but the resulting buffer was ${d} bytes`);o=Buffer.concat(s,i)}return o}function Yh(t){let e=0,r=0,n=null;do n=t.readUInt8(),e|=(n&127)<<r,r+=7;while(n&128);return e}function Jh(t,e,r){let n=0,i=0;for(;r--;)e&1&&(n|=t.readUInt8()<<i),e>>=1,i+=8;return n}function Qh(t,e){let r=t.readUInt8(),n=128,i=15,o=112;if(r&n){let a=Jh(t,r&i,4),s=Jh(t,(r&o)>>4,3);return s===0&&(s=65536),e.slice(a,a+s)}else return t.slice(r)}function o1(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function Sp(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:o1(t)}var po=class{constructor(e){if(typeof Buffer>"u")throw new Error("Missing Buffer dependency");this.stream=Sp(e),this.buffer=null,this.cursor=0,this.undoCursor=0,this.started=!1,this._ended=!1,this._discardedBytes=0}eof(){return this._ended&&this.cursor===this.buffer.length}tell(){return this._discardedBytes+this.cursor}async byte(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(1),this.buffer[this.undoCursor]}async chunk(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(this.buffer.length),this.buffer.slice(this.undoCursor,this.cursor)}async read(e){if(!this.eof())return this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e),this.buffer.slice(this.undoCursor,this.cursor)}async skip(e){this.eof()||(this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e))}async undo(){this.cursor=this.undoCursor}async _next(){this.started=!0;let{done:e,value:r}=await this.stream.next();return e&&(this._ended=!0,!r)?Buffer.alloc(0):(r&&(r=Buffer.from(r)),r)}_trim(){this.buffer=this.buffer.slice(this.undoCursor),this.cursor-=this.undoCursor,this._discardedBytes+=this.undoCursor,this.undoCursor=0}_moveCursor(e){this.undoCursor=this.cursor,this.cursor+=e,this.cursor>this.buffer.length&&(this.cursor=this.buffer.length)}async _accumulate(e){if(this._ended)return;let r=[this.buffer];for(;this.cursor+e>a1(r);){let n=await this._next();if(this._ended)break;r.push(n)}this.buffer=Buffer.concat(r)}async _loadnext(){this._discardedBytes+=this.buffer.length,this.undoCursor=0,this.cursor=0,this.buffer=await this._next()}async _init(){this.buffer=await this._next()}};function a1(t){return t.reduce((e,r)=>e+r.length,0)}async function s1(t,e){let r=new po(t),n=await r.read(4);if(n=n.toString("utf8"),n!=="PACK")throw new G(`Invalid PACK header '${n}'`);let i=await r.read(4);if(i=i.readUInt32BE(0),i!==2)throw new G(`Invalid packfile version: ${i}`);let o=await r.read(4);if(o=o.readUInt32BE(0),!(o<1))for(;!r.eof()&&o--;){let a=r.tell(),{type:s,length:d,ofs:l,reference:c}=await c1(r),u=new xo.default.Inflate;for(;!u.result;){let f=await r.chunk();if(!f)break;if(u.push(f,!1),u.err)throw new G(`Pako error: ${u.msg}`);if(u.result){if(u.result.length!==d)throw new G("Inflated object size is different from that stated in packfile.");await r.undo(),await r.read(f.length-u.strm.avail_in);let h=r.tell();await e({data:u.result,type:s,num:o,offset:a,end:h,reference:c,ofs:l})}}}}async function c1(t){let e=await t.byte(),r=e>>4&7,n=e&15;if(e&128){let a=4;do e=await t.byte(),n|=(e&127)<<a,a+=7;while(e&128)}let i,o;if(r===6){let a=0;i=0;let s=[];do e=await t.byte(),i|=(e&127)<<a,a+=7,s.push(e);while(e&128);o=Buffer.from(s)}return r===7&&(o=await t.read(20)),{type:r,length:n,ofs:i,reference:o}}var Js=!1;async function Ap(t){return Js===null&&(Js=d1()),Js?l1(t):xo.default.inflate(t)}async function l1(t){let e=new DecompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function d1(){try{if(new DecompressionStream("deflate"))return!0}catch{}return!1}function u1(t){let e=[],r=0,n=0;do{r=t.readUInt8();let i=r&127;e.push(i),n=r&128}while(n);return e.reduce((i,o)=>i+1<<7|o,-1)}function f1(t,e){let r=e,n=4,i=null;do i=t.readUInt8(),r|=(i&127)<<n,n+=7;while(i&128);return r}var Un=class t{constructor(e){Object.assign(this,e),this.offsetCache={}}static async fromIdx({idx:e,getExternalRefDelta:r}){let n=new Je(e);if(n.slice(4).toString("hex")!=="ff744f63")return;let o=n.readUInt32BE();if(o!==2)throw new G(`Unable to read version ${o} packfile IDX. (Only version 2 supported)`);if(e.byteLength>2048*1024*1024)throw new G("To keep implementation simple, I haven't implemented the layer 5 feature needed to support packfiles > 2GB in size.");n.seek(n.tell()+1020);let a=n.readUInt32BE(),s=[];for(let c=0;c<a;c++){let u=n.slice(20).toString("hex");s[c]=u}n.seek(n.tell()+4*a);let d=new Map;for(let c=0;c<a;c++)d.set(s[c],n.readUInt32BE());let l=n.slice(20).toString("hex");return new t({hashes:s,crcs:{},offsets:d,packfileSha:l,getExternalRefDelta:r})}static async fromPack({pack:e,getExternalRefDelta:r,onProgress:n}){let i={1:"commit",2:"tree",3:"blob",4:"tag",6:"ofs-delta",7:"ref-delta"},o={},a=e.slice(-20).toString("hex"),s=[],d={},l=new Map,c=null,u=null;await s1([e],async({data:y,type:g,reference:v,offset:_,num:T})=>{c===null&&(c=T);let k=Math.floor((c-T)*100/c);k!==u&&n&&await n({phase:"Receiving objects",loaded:c-T,total:c}),u=k,g=i[g],["commit","tree","blob","tag"].includes(g)?o[_]={type:g,offset:_}:g==="ofs-delta"?o[_]={type:g,offset:_}:g==="ref-delta"&&(o[_]={type:g,offset:_})});let f=Object.keys(o).map(Number);for(let[y,g]of f.entries()){let v=y+1===f.length?e.byteLength-20:f[y+1],_=o[g],T=yp.default.buf(e.slice(g,v))>>>0;_.end=v,_.crc=T}let h=new t({pack:Promise.resolve(e),packfileSha:a,crcs:d,hashes:s,offsets:l,getExternalRefDelta:r});u=null;let p=0,m=[0,0,0,0,0,0,0,0,0,0,0,0];for(let y in o){y=Number(y);let g=Math.floor(p*100/c);g!==u&&n&&await n({phase:"Resolving deltas",loaded:p,total:c}),p++,u=g;let v=o[y];if(!v.oid)try{h.readDepth=0,h.externalReadDepth=0;let{type:_,object:T}=await h.readSlice({start:y});m[h.readDepth]+=1;let k=await yt(Gt.wrap({type:_,object:T}));v.oid=k,s.push(k),l.set(k,y),d[k]=v.crc}catch{continue}}return s.sort(),h}async toBuffer(){let e=[],r=(l,c)=>{e.push(Buffer.from(l,c))};r("ff744f63","hex"),r("00000002","hex");let n=new Je(Buffer.alloc(256*4));for(let l=0;l<256;l++){let c=0;for(let u of this.hashes)parseInt(u.slice(0,2),16)<=l&&c++;n.writeUInt32BE(c)}e.push(n.buffer);for(let l of this.hashes)r(l,"hex");let i=new Je(Buffer.alloc(this.hashes.length*4));for(let l of this.hashes)i.writeUInt32BE(this.crcs[l]);e.push(i.buffer);let o=new Je(Buffer.alloc(this.hashes.length*4));for(let l of this.hashes)o.writeUInt32BE(this.offsets.get(l));e.push(o.buffer),r(this.packfileSha,"hex");let a=Buffer.concat(e),s=await yt(a),d=Buffer.alloc(20);return d.write(s,"hex"),Buffer.concat([a,d])}async load({pack:e}){this.pack=e}async unload(){this.pack=null}async read({oid:e}){if(!this.offsets.get(e)){if(this.getExternalRefDelta)return this.externalReadDepth++,this.getExternalRefDelta(e);throw new G(`Could not read object ${e} from packfile`)}let r=this.offsets.get(e);return this.readSlice({start:r})}async readSlice({start:e}){if(this.offsetCache[e])return Object.assign({},this.offsetCache[e]);this.readDepth++;let r={16:"commit",32:"tree",48:"blob",64:"tag",96:"ofs_delta",112:"ref_delta"},n=await this.pack;if(!n)throw new G("Could not read packfile data. The packfile may be missing, corrupted, or too large to read into memory.");let i=n.slice(e),o=new Je(i),a=o.readUInt8(),s=a&112,d=r[s];if(d===void 0)throw new G("Unrecognized type: 0b"+s.toString(2));let l=a&15,c=l;a&128&&(c=f1(o,l));let f=null,h=null;if(d==="ofs_delta"){let m=u1(o),y=e-m;({object:f,type:d}=await this.readSlice({start:y}))}if(d==="ref_delta"){let m=o.slice(20).toString("hex");({object:f,type:d}=await this.read({oid:m}))}let p=i.slice(o.tell());if(h=Buffer.from(await Ap(p)),h.byteLength!==c)throw new G(`Packfile told us object would have length ${c} but it had length ${h.byteLength}`);return f&&(h=Buffer.from(i1(h,f))),this.readDepth>3&&(this.offsetCache[e]={type:d,object:h}),{type:d,format:"content",object:h}}},co=Symbol("PackfileCache");async function h1({fs:t,filename:e,getExternalRefDelta:r,emitter:n,emitterPrefix:i}){let o=await t.read(e);return Un.fromIdx({idx:o,getExternalRefDelta:r})}function bc({fs:t,cache:e,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:o}){e[co]||(e[co]=new Map);let a=e[co].get(r);return a||(a=h1({fs:t,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:o}),e[co].set(r,a)),a}async function p1(t,{start:e=0,end:r=t.length}={}){return yt(t.subarray(e,r))}async function m1({fs:t,cache:e,gitdir:r,oid:n,format:i="content",getExternalRefDelta:o}){let a=await t.readdir(O(r,"objects/pack"));a=a.filter(s=>s.endsWith(".idx"));for(let s of a){let d=`${r}/objects/pack/${s}`,l=await bc({fs:t,cache:e,filename:d,getExternalRefDelta:o});if(l.error)throw new G(l.error);if(l.offsets.has(n)){let c=d.replace(/idx$/,"pack");l.pack||(l.pack=t.read(c));let u=await l.pack;if(!u)throw l.pack=null,new G(`Could not read packfile at ${c}. The file may be missing, corrupted, or too large to read into memory.`);if(!l._checksumVerified){let h=l.packfileSha,p=u.subarray(-20),m=Array.from(p).map(g=>g.toString(16).padStart(2,"0")).join("");if(m!==h)throw new G(`Packfile trailer mismatch: expected ${h}, got ${m}. The packfile may be corrupted.`);let y=await p1(u,{start:0,end:u.length-20});if(y!==h)throw new G(`Packfile payload corrupted: calculated ${y} but expected ${h}. The packfile may have been tampered with.`);l._checksumVerified=!0}let f=await l.read({oid:n,getExternalRefDelta:o});return f.format="content",f.source=`objects/pack/${s.replace(/idx$/,"pack")}`,f}}return null}async function ie({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){if(!["deflated","wrapped","content"].includes(i))throw new G(`invalid requested format "${i}"`);let o=c=>ie({fs:t,cache:e,gitdir:r,oid:c}),a;if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904"&&(a={format:"wrapped",object:Buffer.from("tree 0\0")}),a||(a=await Tp({fs:t,gitdir:r,oid:n})),!a){if(a=await m1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:o}),!a)throw new Q(n);return a}if(i==="deflated"||(a.format==="deflated"&&(a.object=Buffer.from(await Ap(a.object)),a.format="wrapped"),i==="wrapped"))return a;let s=await yt(a.object);if(s!==n)throw new G(`SHA check failed! Expected ${n}, computed ${s}`);let{object:d,type:l}=Gt.unwrap(a.object);return a.type=l,a.object=d,a.format="content",a}var Qe=class t extends W{constructor(e,r,n=!0){super(`Failed to create ${e} at ${r} because it already exists.${n?` (Hint: use 'force: true' parameter to overwrite existing ${e}.)`:""}`),this.code=this.name=t.code,this.data={noun:e,where:r,canForce:n}}};Qe.code="AlreadyExistsError";var Gn=class t extends W{constructor(e,r,n){super(`Found multiple ${e} matching "${r}" (${n.join(", ")}). Use a longer abbreviation length to disambiguate them.`),this.code=this.name=t.code,this.data={nouns:e,short:r,matches:n}}};Gn.code="AmbiguousError";var zn=class t extends W{constructor(e){super(`Your local changes to the following files would be overwritten by checkout: ${e.join(", ")}`),this.code=this.name=t.code,this.data={filepaths:e}}};zn.code="CheckoutConflictError";var jn=class t extends W{constructor(e,r){super(`Cannot cherry-pick merge commit ${e}. Merge commits have ${r} parents and require specifying which parent to use as the base.`),this.code=this.name=t.code,this.data={oid:e,parentCount:r}}};jn.code="CherryPickMergeCommitError";var Wn=class t extends W{constructor(e){super(`Cannot cherry-pick root commit ${e}. Root commits have no parents.`),this.code=this.name=t.code,this.data={oid:e}}};Wn.code="CherryPickRootCommitError";var qn=class t extends W{constructor(e,r){super(`Failed to checkout "${e}" because commit ${r} is not available locally. Do a git fetch to make the branch available locally.`),this.code=this.name=t.code,this.data={ref:e,oid:r}}};qn.code="CommitNotFetchedError";var Zn=class t extends W{constructor(){super("Cannot create an empty commit when disallowEmpty is true."),this.code=this.name=t.code,this.data={}}};Zn.code="EmptyCommitError";var Vn=class t extends W{constructor(){super("Empty response from git server."),this.code=this.name=t.code,this.data={}}};Vn.code="EmptyServerResponseError";var Kn=class t extends W{constructor(){super("A simple fast-forward merge was not possible."),this.code=this.name=t.code,this.data={}}};Kn.code="FastForwardError";var Xn=class t extends W{constructor(e,r){super(`One or more branches were not updated: ${e}`),this.code=this.name=t.code,this.data={prettyDetails:e,result:r}}};Xn.code="GitPushError";var Jr=class t extends W{constructor(e,r,n){super(`HTTP Error: ${e} ${r}`),this.code=this.name=t.code,this.data={statusCode:e,statusMessage:r,response:n}}};Jr.code="HttpError";var zt=class t extends W{constructor(e){let r="invalid filepath";e==="leading-slash"||e==="trailing-slash"?r='"filepath" parameter should not include leading or trailing directory separators because these can cause problems on some platforms.':e==="directory"&&(r='"filepath" should not be a directory.'),super(r),this.code=this.name=t.code,this.data={reason:e}}};zt.code="InvalidFilepathError";var Yn=class t extends W{constructor(e){super(`Maximum search depth of ${e} exceeded.`),this.code=this.name=t.code,this.data={depth:e}}};Yn.code="MaxDepthError";var Qr=class t extends W{constructor(){super("Merges with conflicts are not supported yet."),this.code=this.name=t.code,this.data={}}};Qr.code="MergeNotSupportedError";var gr=class t extends W{constructor(e,r,n,i){super(`Automatic merge failed with one or more merge conflicts in the following files: ${e.toString()}. Fix conflicts then commit the result.`),this.code=this.name=t.code,this.data={filepaths:e,bothModified:r,deleteByUs:n,deleteByTheirs:i}}};gr.code="MergeConflictError";var _e=class t extends W{constructor(e){super(`No name was provided for ${e} in the argument or in the .git/config file.`),this.code=this.name=t.code,this.data={role:e}}};_e.code="MissingNameError";var Oe=class t extends W{constructor(e){super(`The function requires a "${e}" parameter but none was provided.`),this.code=this.name=t.code,this.data={parameter:e}}};Oe.code="MissingParameterError";var wr=class t extends W{constructor(e){super('There are multiple errors that were thrown by the method. Please refer to the "errors" property to see more'),this.code=this.name=t.code,this.data={errors:e},this.errors=e}};wr.code="MultipleGitError";var yr=class t extends W{constructor(e,r){super(`Expected "${e}" but received "${r}".`),this.code=this.name=t.code,this.data={expected:e,actual:r}}};yr.code="ParseError";var en=class t extends W{constructor(e){let r="";e==="not-fast-forward"?r=" because it was not a simple fast-forward":e==="tag-exists"&&(r=" because tag already exists"),super(`Push rejected${r}. Use "force: true" to override.`),this.code=this.name=t.code,this.data={reason:e}}};en.code="PushRejectedError";var Dt=class t extends W{constructor(e,r){super(`Remote does not support the "${e}" so the "${r}" parameter cannot be used.`),this.code=this.name=t.code,this.data={capability:e,parameter:r}}};Dt.code="RemoteCapabilityError";var Jn=class t extends W{constructor(e,r){super(`Remote did not reply using the "smart" HTTP protocol. Expected "001e# service=git-upload-pack" but received: ${e}`),this.code=this.name=t.code,this.data={preview:e,response:r}}};Jn.code="SmartHttpError";var Qn=class t extends W{constructor(e,r,n){super(`Git remote "${e}" uses an unrecognized transport protocol: "${r}"`),this.code=this.name=t.code,this.data={url:e,transport:r,suggestion:n}}};Qn.code="UnknownTransportError";var ei=class t extends W{constructor(e){super(`Cannot parse remote URL: "${e}"`),this.code=this.name=t.code,this.data={url:e}}};ei.code="UrlParseError";var tn=class t extends W{constructor(){super("The operation was canceled."),this.code=this.name=t.code,this.data={}}};tn.code="UserCanceledError";var ti=class t extends W{constructor(e){super(`Could not merge index: Entry for '${e}' is not up to date. Either reset the index entry to HEAD, or stage your unstaged changes.`),this.code=this.name=t.code,this.data={filepath:e}}};ti.code="IndexResetError";var ri=class t extends W{constructor(e){super(`"${e}" does not point to any commit. You're maybe working on a repository with no commits yet. `),this.code=this.name=t.code,this.data={ref:e}}};ri.code="NoCommitError";var Ip=Object.freeze({__proto__:null,AlreadyExistsError:Qe,AmbiguousError:Gn,CheckoutConflictError:zn,CherryPickMergeCommitError:jn,CherryPickRootCommitError:Wn,CommitNotFetchedError:qn,EmptyCommitError:Zn,EmptyServerResponseError:Vn,FastForwardError:Kn,GitPushError:Xn,HttpError:Jr,InternalError:G,InvalidFilepathError:zt,InvalidOidError:Ut,InvalidRefNameError:De,MaxDepthError:Yn,MergeNotSupportedError:Qr,MergeConflictError:gr,MissingNameError:_e,MissingParameterError:Oe,MultipleGitError:wr,NoRefspecError:Hn,NotFoundError:Q,ObjectTypeError:ke,ParseError:yr,PushRejectedError:en,RemoteCapabilityError:Dt,SmartHttpError:Jn,UnknownTransportError:Qn,UnsafeFilepathError:pr,UrlParseError:ei,UserCanceledError:tn,UnmergedPathsError:Dn,IndexResetError:ti,NoCommitError:ri});function uc({name:t,email:e,timestamp:r,timezoneOffset:n}){return n=g1(n),`${t} <${e}> ${r} ${n}`}function g1(t){let e=w1(y1(t));t=Math.abs(t);let r=Math.floor(t/60);t-=r*60;let n=String(r),i=String(t);return n.length<2&&(n="0"+n),i.length<2&&(i="0"+i),(e===-1?"-":"+")+n+i}function w1(t){return Math.sign(t)||(Object.is(t,-0)?-1:1)}function y1(t){return t===0?t:-t}function Tt(t){return t=t.replace(/\r/g,""),t=t.replace(/^\n+/,""),t=t.replace(/\n+$/,"")+`
`,t}function mo(t){let[,e,r,n,i]=t.match(/^(.*) <(.*)> (.*) (.*)$/);return{name:e,email:r,timestamp:Number(n),timezoneOffset:b1(i)}}function b1(t){let[,e,r,n]=t.match(/(\+|-)(\d\d)(\d\d)/);return n=(e==="+"?1:-1)*(Number(r)*60+Number(n)),v1(n)}function v1(t){return t===0?t:-t}var He=class t{constructor(e){if(typeof e=="string")this._tag=e;else if(Buffer.isBuffer(e))this._tag=e.toString("utf8");else if(typeof e=="object")this._tag=t.render(e);else throw new G("invalid type passed to GitAnnotatedTag constructor")}static from(e){return new t(e)}static render(e){return`object ${e.object}
type ${e.type}
tag ${e.tag}
tagger ${uc(e.tagger)}

${e.message}
${e.gpgsig?e.gpgsig:""}`}justHeaders(){return this._tag.slice(0,this._tag.indexOf(`

`))}message(){let e=this.withoutSignature();return e.slice(e.indexOf(`

`)+2)}parse(){return Object.assign(this.headers(),{message:this.message(),gpgsig:this.gpgsig()})}render(){return this._tag}headers(){let e=this.justHeaders().split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={};for(let i of r){let o=i.slice(0,i.indexOf(" ")),a=i.slice(i.indexOf(" ")+1);Array.isArray(n[o])?n[o].push(a):n[o]=a}return n.tagger&&(n.tagger=mo(n.tagger)),n.committer&&(n.committer=mo(n.committer)),n}withoutSignature(){let e=Tt(this._tag);return e.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1?e:e.slice(0,e.lastIndexOf(`
-----BEGIN PGP SIGNATURE-----`))}gpgsig(){if(this._tag.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1)return;let e=this._tag.slice(this._tag.indexOf("-----BEGIN PGP SIGNATURE-----"),this._tag.indexOf("-----END PGP SIGNATURE-----")+27);return Tt(e)}payload(){return this.withoutSignature()+`
`}toObject(){return Buffer.from(this._tag,"utf8")}static async sign(e,r,n){let i=e.payload(),{signature:o}=await r({payload:i,secretKey:n});o=Tt(o);let a=i+o;return t.from(a)}};function Qs(t){return t.trim().split(`
`).map(e=>" "+e).join(`
`)+`
`}function x1(t){return t.split(`
`).map(e=>e.replace(/^ /,"")).join(`
`)}var Pe=class t{constructor(e){if(typeof e=="string")this._commit=e;else if(Buffer.isBuffer(e))this._commit=e.toString("utf8");else if(typeof e=="object")this._commit=t.render(e);else throw new G("invalid type passed to GitCommit constructor")}static fromPayloadSignature({payload:e,signature:r}){let n=t.justHeaders(e),i=t.justMessage(e),o=Tt(n+`
gpgsig`+Qs(r)+`
`+i);return new t(o)}static from(e){return new t(e)}toObject(){return Buffer.from(this._commit,"utf8")}headers(){return this.parseHeaders()}message(){return t.justMessage(this._commit)}parse(){return Object.assign({message:this.message()},this.headers())}static justMessage(e){return Tt(e.slice(e.indexOf(`

`)+2))}static justHeaders(e){return e.slice(0,e.indexOf(`

`))}parseHeaders(){let e=t.justHeaders(this._commit).split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={parent:[]};for(let i of r){let o=i.slice(0,i.indexOf(" ")),a=i.slice(i.indexOf(" ")+1);Array.isArray(n[o])?n[o].push(a):n[o]=a}return n.author&&(n.author=mo(n.author)),n.committer&&(n.committer=mo(n.committer)),n}static renderHeaders(e){let r="";if(e.tree?r+=`tree ${e.tree}
`:r+=`tree 4b825dc642cb6eb9a060e54bf8d69288fbee4904
`,e.parent){if(e.parent.length===void 0)throw new G("commit 'parent' property should be an array");for(let o of e.parent)r+=`parent ${o}
`}let n=e.author;r+=`author ${uc(n)}
`;let i=e.committer||e.author;return r+=`committer ${uc(i)}
`,e.gpgsig&&(r+="gpgsig"+Qs(e.gpgsig)),r}static render(e){return t.renderHeaders(e)+`
`+Tt(e.message)}render(){return this._commit}withoutSignature(){let e=Tt(this._commit);if(e.indexOf(`
gpgsig`)===-1)return e;let r=e.slice(0,e.indexOf(`
gpgsig`)),n=e.slice(e.indexOf(`-----END PGP SIGNATURE-----
`)+28);return Tt(r+`
`+n)}isolateSignature(){let e=this._commit.slice(this._commit.indexOf("-----BEGIN PGP SIGNATURE-----"),this._commit.indexOf("-----END PGP SIGNATURE-----")+27);return x1(e)}static async sign(e,r,n){let i=e.withoutSignature(),o=t.justMessage(e._commit),{signature:a}=await r({payload:i,secretKey:n});a=Tt(a);let d=t.justHeaders(e._commit)+`
gpgsig`+Qs(a)+`
`+o;return t.from(d)}};async function rn({fs:t,cache:e,gitdir:r,oid:n}){if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904")return{tree:Be.from([]),oid:n};let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=He.from(o).parse().object,rn({fs:t,cache:e,gitdir:r,oid:n});if(i==="commit")return n=Pe.from(o).parse().tree,rn({fs:t,cache:e,gitdir:r,oid:n});if(i!=="tree")throw new ke(n,i,"tree");return{tree:Be.from(o),oid:n}}var fc=class{constructor({fs:e,gitdir:r,ref:n,cache:i}){this.fs=e,this.cache=i,this.gitdir=r,this.mapPromise=(async()=>{let a=new Map,s;try{s=await F.resolve({fs:e,gitdir:r,ref:n})}catch(l){if(l instanceof Q&&await F.isUnbornBranch({fs:e,gitdir:r,ref:n}))s="4b825dc642cb6eb9a060e54bf8d69288fbee4904";else throw l}let d=await rn({fs:e,cache:this.cache,gitdir:r,oid:s});return d.type="tree",d.mode="40000",a.set(".",d),a})();let o=this;this.ConstructEntry=class{constructor(s){this._fullpath=s,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return o.type(this)}async mode(){return o.mode(this)}async stat(){return o.stat(this)}async content(){return o.content(this)}async oid(){return o.oid(this)}}}async readdir(e){let r=e._fullpath,{fs:n,cache:i,gitdir:o}=this,a=await this.mapPromise,s=a.get(r);if(!s)throw new Error(`No obj for ${r}`);let d=s.oid;if(!d)throw new Error(`No oid for obj ${JSON.stringify(s)}`);if(s.type!=="tree")return null;let{type:l,object:c}=await ie({fs:n,cache:i,gitdir:o,oid:d});if(l!==s.type)throw new ke(d,l,s.type);let u=Be.from(c);for(let f of u)a.set(O(r,f.path),f);return u.entries().map(f=>O(r,f.path))}async type(e){if(e._type===!1){let r=await this.mapPromise,{type:n}=r.get(e._fullpath);e._type=n}return e._type}async mode(e){if(e._mode===!1){let r=await this.mapPromise,{mode:n}=r.get(e._fullpath);e._mode=_p(parseInt(n,8))}return e._mode}async stat(e){}async content(e){if(e._content===!1){let r=await this.mapPromise,{fs:n,cache:i,gitdir:o}=this,s=r.get(e._fullpath).oid,{type:d,object:l}=await ie({fs:n,cache:i,gitdir:o,oid:s});d!=="blob"?e._content=void 0:e._content=new Uint8Array(l)}return e._content}async oid(e){if(e._oid===!1){let n=(await this.mapPromise).get(e._fullpath);e._oid=n.oid}return e._oid}};function ye({ref:t="HEAD"}={}){let e=Object.create(null);return Object.defineProperty(e,Eo,{value:function({fs:r,gitdir:n,cache:i}){return new fc({fs:r,gitdir:n,ref:t,cache:i})}}),Object.freeze(e),e}var hc=class{constructor({fs:e,dir:r,gitdir:n,cache:i,refresh:o=!0}){this.fs=e,this.cache=i,this.dir=r,this.gitdir=n,this.refresh=o,this.config=null;let a=this;this.ConstructEntry=class{constructor(d){this._fullpath=d,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return a.type(this)}async mode(){return a.mode(this)}async stat(){return a.stat(this)}async content(){return a.content(this)}async oid(){return a.oid(this)}}}async readdir(e){if(await e.type()!=="tree")return null;let r=e._fullpath,{fs:n,dir:i}=this,o=await n.readdir(O(i,r));return o===null?null:o.map(a=>O(r,a))}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let{fs:r,dir:n}=this,i=await r.lstat(`${n}/${e._fullpath}`);if(!i)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let o=i.isDirectory()?"tree":"blob";o==="blob"&&!i.isFile()&&!i.isSymbolicLink()&&(o="special"),e._type=o,i=Xr(i),e._mode=i.mode,i.size===-1&&e._actualSize&&(i.size=e._actualSize),e._stat=i}return e._stat}async content(e){if(e._content===!1){let{fs:r,dir:n,gitdir:i}=this;if(await e.type()==="tree")e._content=void 0;else{let o;if(await e.mode()>>12===10)o=await r.readlink(`${n}/${e._fullpath}`);else{let s=await(await this._getGitConfig(r,i)).get("core.autocrlf");o=await r.read(`${n}/${e._fullpath}`,{autocrlf:s})}e._actualSize=o.length,e._stat&&e._stat.size===-1&&(e._stat.size=e._actualSize),e._content=new Uint8Array(o)}}return e._content}async oid(e){if(e._oid===!1){let r=this,{fs:n,gitdir:i,cache:o}=this,a;await de.acquire({fs:n,gitdir:i,cache:o},async function(s){let d=s.entriesMap.get(e._fullpath),l=await e.stat(),u=await(await r._getGitConfig(n,i)).get("core.filemode"),f=typeof process<"u"?process.platform!=="win32":!0;if(!d||lo(l,d,u,f)){let h=await e.content();h===void 0?a=void 0:(a=await yt(Gt.wrap({type:"blob",object:h})),r.refresh&&d&&a===d.oid&&(!u||l.mode===d.mode)&&lo(l,d,u,f)&&s.insert({filepath:e._fullpath,stats:l,oid:a}))}else a=d.oid}),e._oid=a}return e._oid}async _getGitConfig(e,r){return this.config?this.config:(this.config=await ce.get({fs:e,gitdir:r}),this.config)}};function an({refresh:t=!0}={}){let e=Object.create(null);return Object.defineProperty(e,Eo,{value:function({fs:r,dir:n,gitdir:i,cache:o}){return new hc({fs:r,dir:n,gitdir:i,cache:o,refresh:t})}}),Object.freeze(e),e}function _1(t,e){let r=e-t;return Array.from({length:r},(n,i)=>t+i)}var Rp=typeof Array.prototype.flat>"u"?t=>t.reduce((e,r)=>e.concat(r),[]):t=>t.flat(),pc=class{constructor(){this.value=null}consider(e){e!=null&&(this.value===null?this.value=e:e<this.value&&(this.value=e))}reset(){this.value=null}};function*E1(t){let e=new pc,r,n=[],i=t.length;for(let o=0;o<i;o++)n[o]=t[o].next().value,n[o]!==void 0&&e.consider(n[o]);if(e.value!==null)for(;;){let o=[];r=e.value,e.reset();for(let a=0;a<i;a++)n[a]!==void 0&&n[a]===r?(o[a]=n[a],n[a]=t[a].next().value):o[a]=null,n[a]!==void 0&&e.consider(n[a]);if(yield o,e.value===null)return}}async function St({fs:t,cache:e,dir:r,gitdir:n,trees:i,map:o=async(d,l)=>l,reduce:a=async(d,l)=>{let c=Rp(l);return d!==void 0&&c.unshift(d),c},iterate:s=(d,l)=>Promise.all([...l].map(d))}){let d=i.map(h=>h[Eo]({fs:t,dir:r,gitdir:n,cache:e})),l=new Array(d.length).fill("."),c=_1(0,d.length),u=async h=>{c.forEach(y=>{let g=h[y];h[y]=g&&new d[y].ConstructEntry(g)});let m=(await Promise.all(c.map(y=>{let g=h[y];return g?d[y].readdir(g):[]}))).map(y=>(y===null?[]:y)[Symbol.iterator]());return{entries:h,children:E1(m)}},f=async h=>{let{entries:p,children:m}=await u(h),y=p.find(v=>v&&v._fullpath)._fullpath,g=await o(y,p);if(g!==null){let v=await s(f,m);return v=v.filter(_=>_!==void 0),a(g,v)}};return f(l)}async function Op(t,e,r=10){try{await t(e)}catch(n){if(n===null||n.code==="EEXIST")return;if(n.code!=="ENOENT")throw n;let i=mr(e);if(i==="."||i==="/"||i===e)throw n;await Op(t,i,r);for(let o=0;;o++)try{await t(e);return}catch(a){if(a===null||a.code==="EEXIST")return;if(a.code==="ENOENT"&&o<r){await new Promise(s=>setTimeout(s,0));continue}throw a}}}async function mc(t,e){let r=await t.readdir(e);r==null?await t.rm(e):r.length?await Promise.all(r.map(n=>{let i=O(e,n);return t.lstat(i).then(o=>{if(o)return o.isDirectory()?mc(t,i):t.rm(i)})})).then(()=>t.rmdir(e)):await t.rmdir(e)}function k1(t){return C1(t)&&ep(t.then)&&ep(t.catch)}function C1(t){return t&&typeof t=="object"}function ep(t){return typeof t=="function"}function tp(t){return k1((r=>{try{return r.readFile().catch(n=>n)}catch(n){return n}})(t))}var rp=["readFile","writeFile","mkdir","rmdir","unlink","stat","lstat","readdir","readlink","symlink"];function np(t,e){if(tp(e))for(let r of rp)t[`_${r}`]=e[r].bind(e);else for(let r of rp)t[`_${r}`]=(0,Ln.default)(e[r].bind(e));tp(e)?(e.cp&&(t._cp=e.cp.bind(e)),e.rm?t._rm=e.rm.bind(e):e.rmdir.length>1?t._rm=e.rmdir.bind(e):t._rm=mc.bind(null,t)):(e.cp&&(t._cp=(0,Ln.default)(e.cp.bind(e))),e.rm?t._rm=(0,Ln.default)(e.rm.bind(e)):e.rmdir.length>2?t._rm=(0,Ln.default)(e.rmdir.bind(e)):t._rm=mc.bind(null,t))}var D=class{constructor(e){if(typeof e._original_unwrapped_fs<"u")return e;let r=Object.getOwnPropertyDescriptor(e,"promises");r&&r.enumerable?np(this,e.promises):np(this,e),this._original_unwrapped_fs=e}async exists(e,r={}){try{return await this._stat(e),!0}catch(n){if(n.code==="ENOENT"||n.code==="ENOTDIR"||(n.code||"").includes("ENS"))return!1;throw console.log('Unhandled error in "FileSystem.exists()" function',n),n}}async read(e,r={}){try{let n=await this._readFile(e,r);if(r.autocrlf==="true")try{n=new TextDecoder("utf8",{fatal:!0}).decode(n),n=n.replace(/\r\n/g,`
`),n=new TextEncoder().encode(n)}catch{}return typeof n!="string"&&(n=Buffer.from(n)),n}catch{return null}}async write(e,r,n={}){try{await this._writeFile(e,r,n)}catch{await this.mkdir(mr(e)),await this._writeFile(e,r,n)}}async mkdir(e){await Op(this._mkdir,e)}async rm(e){try{await this._unlink(e)}catch(r){if(r.code!=="ENOENT")throw r}}async rmdir(e,r){try{r&&r.recursive?await this._rm(e,r):await this._rmdir(e)}catch(n){if(n.code!=="ENOENT")throw n}}async readdir(e){try{let r=await this._readdir(e);return r.sort(_o),r}catch(r){return r.code==="ENOTDIR"?null:[]}}async readdirDeep(e){let r=await this._readdir(e);return(await Promise.all(r.map(async i=>{let o=e+"/"+i;return(await this._stat(o)).isDirectory()?this.readdirDeep(o):o}))).reduce((i,o)=>i.concat(o),[])}async lstat(e){try{return await this._lstat(e)}catch(r){if(r.code==="ENOENT"||(r.code||"").includes("ENS"))return null;throw r}}async readlink(e,r={encoding:"buffer"}){try{let n=await this._readlink(e,r);return Buffer.isBuffer(n)?n:Buffer.from(n)}catch(n){if(n.code==="ENOENT"||(n.code||"").includes("ENS"))return null;throw n}}async writelink(e,r){return this._symlink(r.toString("utf8"),e)}};function S(t,e){if(e===void 0)throw new Oe(t)}function T1(t){return t.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(t)}async function H({fsp:t,dotgit:e}){S("fsp",t),S("dotgit",e);let r=await t._stat(e).catch(()=>({isFile:()=>!1,isDirectory:()=>!1}));return r.isDirectory()?e:r.isFile()?t._readFile(e,"utf8").then(n=>n.trimRight().substr(8)).then(n=>T1(n)?n:O(mr(e),n)):e}async function go(t,e){return!t&&!e?!1:t&&!e||!t&&e?!0:!(await t.type()==="tree"&&await e.type()==="tree"||await t.type()===await e.type()&&await t.mode()===await e.mode()&&await t.oid()===await e.oid())}async function Bp({fs:t,dir:e,gitdir:r=O(e,".git"),commit:n="HEAD",cache:i={}}){try{S("fs",t),S("dir",e),S("gitdir",r);let o=new D(t),a=[ye({ref:n}),an(),Ht()],s=[],d=await H({fsp:o,dotgit:r});await de.acquire({fs:o,gitdir:d,cache:i},async function(c){s=c.unmergedPaths});let l=await St({fs:o,cache:i,dir:e,gitdir:d,trees:a,map:async function(c,[u,f,h]){let p=!await go(f,h),m=s.includes(c),y=!await go(h,u);if(p||m)return u?{path:c,mode:await u.mode(),oid:await u.oid(),type:await u.type(),content:await u.content()}:void 0;if(y)return!1;throw new ti(c)}});await de.acquire({fs:o,gitdir:d,cache:i},async function(c){for(let u of l)if(u!==!1){if(!u){await o.rmdir(`${e}/${u.path}`,{recursive:!0}),c.delete({filepath:u.path});continue}if(u.type==="blob"){let f=new TextDecoder().decode(u.content);await o.write(`${e}/${u.path}`,f,{mode:u.mode}),c.insert({filepath:u.path,oid:u.oid,stage:0})}}})}catch(o){throw o.caller="git.abortMerge",o}}var jt=class{static async isIgnored({fs:e,dir:r,gitdir:n=O(r,".git"),filepath:i}){if(uo(i)===".git")return!0;if(i===".")return!1;let o="",a=O(n,"info","exclude");await e.exists(a)&&(o=await e.read(a,"utf8"));let s=[{gitignore:O(r,".gitignore"),filepath:i}],d=i.split("/").filter(Boolean);for(let c=1;c<d.length;c++){let u=d.slice(0,c).join("/"),f=d.slice(c).join("/");s.push({gitignore:O(r,u,".gitignore"),filepath:f})}let l=!1;for(let c of s){let u;try{u=await e.read(c.gitignore,"utf8")}catch(p){if(p.code==="NOENT")continue}let f=(0,bp.default)().add(o);f.add(u);let h=mr(c.filepath);if(h!=="."&&f.ignores(h))return!0;l?l=!f.test(c.filepath).unignored:l=f.test(c.filepath).ignored}return l}};async function S1({fs:t,gitdir:e,object:r,format:n,oid:i}){if(n!=="deflated")throw new G("GitObjectStoreLoose expects objects to write to be in deflated format");let o=`objects/${i.slice(0,2)}/${i.slice(2)}`,a=`${e}/${o}`;await t.exists(a)||await t.write(a,r)}var ec=null;async function Pp(t){return ec===null&&(ec=I1()),ec?A1(t):xo.default.deflate(t)}async function A1(t){let e=new CompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function I1(){try{return new CompressionStream("deflate").writable.close(),new Blob([]).stream().cancel(),!0}catch{return!1}}async function Ne({fs:t,gitdir:e,type:r,object:n,format:i="content",oid:o=void 0,dryRun:a=!1}){return i!=="deflated"&&(i!=="wrapped"&&(n=Gt.wrap({type:r,object:n})),o=await yt(n),n=Buffer.from(await Pp(n))),a||await S1({fs:t,gitdir:e,object:n,format:"deflated",oid:o}),o}function Np(t){let e;for(;~(e=t.indexOf(92));)t[e]=47;return t}async function oi({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,cache:i={},force:o=!1,parallel:a=!0}){try{S("fs",t),S("dir",e),S("gitdir",r),S("filepath",n);let s=new D(t),d=await H({fsp:s,dotgit:r});await de.acquire({fs:s,gitdir:d,cache:i},async l=>{let u=await(await ce.get({fs:s,gitdir:d})).get("core.autocrlf");return gc({dir:e,gitdir:d,fs:s,filepath:n,index:l,force:o,parallel:a,autocrlf:u})})}catch(s){throw s.caller="git.add",s}}function R1(t,e){if(t.has({filepath:e}))return!0;let r=`${e}/`;for(let n of t.entriesMap.keys())if(n.startsWith(r))return!0;return!1}async function gc({dir:t,gitdir:e,fs:r,filepath:n,index:i,force:o,parallel:a,autocrlf:s}){n=Array.isArray(n)?n:[n];let d=n.map(async f=>{if(!o&&!R1(i,f)&&await jt.isIgnored({fs:r,dir:t,gitdir:e,filepath:f}))return;let h=await r.lstat(O(t,f));if(!h)throw new Q(f);if(h.isDirectory()){let p=await r.readdir(O(t,f));if(a){let m=p.map(y=>gc({dir:t,gitdir:e,fs:r,filepath:[O(f,y)],index:i,force:o,parallel:a,autocrlf:s}));await Promise.all(m)}else for(let m of p)await gc({dir:t,gitdir:e,fs:r,filepath:[O(f,m)],index:i,force:o,parallel:a,autocrlf:s})}else{let p=h.isSymbolicLink()?await r.readlink(O(t,f)).then(Np):await r.read(O(t,f),{autocrlf:s});if(p===null)throw new Q(f);let m=await Ne({fs:r,gitdir:e,type:"blob",object:p});i.insert({filepath:f,stats:h,oid:m})}}),l=await Promise.allSettled(d),c=l.filter(f=>f.status==="rejected").map(f=>f.reason);if(c.length>1)throw new wr(c);if(c.length===1)throw c[0];return l.filter(f=>f.status==="fulfilled"&&f.value).map(f=>f.value)}async function ni({fs:t,gitdir:e,path:r}){return(await ce.get({fs:t,gitdir:e})).get(r)}function $p(t,...e){for(let r of e)if(r)for(let n of Object.keys(r)){let i=r[n];i!==void 0&&(t[n]=i)}return t}async function Wt({fs:t,gitdir:e,author:r,commit:n}){let i=Math.floor(Date.now()/1e3),o={name:await ni({fs:t,gitdir:e,path:"user.name"}),email:await ni({fs:t,gitdir:e,path:"user.email"})||"",timestamp:i,timezoneOffset:new Date(i*1e3).getTimezoneOffset()},a=$p({},o,n?n.author:void 0,r);if(a.name!==void 0)return a}async function br({fs:t,gitdir:e,author:r,committer:n,commit:i}){let o=Math.floor(Date.now()/1e3),a={name:await ni({fs:t,gitdir:e,path:"user.name"}),email:await ni({fs:t,gitdir:e,path:"user.email"})||"",timestamp:o,timezoneOffset:new Date(o*1e3).getTimezoneOffset()},s=$p({},a,i?i.committer:void 0,r,n);if(s.name!==void 0)return s}async function Fp({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=He.from(o).parse().object,Fp({fs:t,cache:e,gitdir:r,oid:n});if(i!=="commit")throw new ke(n,i,"commit");return{commit:Pe.from(o),oid:n}}async function wt({fs:t,cache:e,gitdir:r,oid:n}){let{commit:i,oid:o}=await Fp({fs:t,cache:e,gitdir:r,oid:n});return{oid:o,commit:i.parse(),payload:i.withoutSignature()}}var O1="4b825dc642cb6eb9a060e54bf8d69288fbee4904";async function ai({fs:t,cache:e,onSign:r,gitdir:n,message:i,author:o,committer:a,signingKey:s,amend:d=!1,dryRun:l=!1,noUpdateBranch:c=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p}){let m=!1,y=!1;f||(y=!(await t.read(`${n}/HEAD`,{encoding:"utf8"})).startsWith("ref:"),f=await F.resolve({fs:t,gitdir:n,ref:"HEAD",depth:2}));let g,v;try{g=await F.resolve({fs:t,gitdir:n,ref:f}),v=await wt({fs:t,gitdir:n,oid:g,cache:{}})}catch{m=!0}if(d&&m)throw new ri(f);let _=d?await Wt({fs:t,gitdir:n,author:o,commit:v.commit}):await Wt({fs:t,gitdir:n,author:o});if(!_)throw new _e("author");let T=d?await br({fs:t,gitdir:n,author:_,committer:a,commit:v.commit}):await br({fs:t,gitdir:n,author:_,committer:a});if(!T)throw new _e("committer");return de.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async function(k){let b=kp(k.entries).get(".");if(p||(p=await Mp({fs:t,gitdir:n,inode:b,dryRun:l})),h?h=await Promise.all(h.map(E=>F.resolve({fs:t,gitdir:n,ref:E}))):d?h=v.commit.parent:h=g?[g]:[],u&&!d&&(m&&p===O1||!m&&p===v.commit.tree))throw new Zn;if(!i)if(d)i=v.commit.message;else throw new Oe("message");let x=Pe.from({tree:p,parent:h,author:_,committer:T,message:i});s&&(x=await Pe.sign(x,r,s));let w=await Ne({fs:t,gitdir:n,type:"commit",object:x.toObject(),dryRun:l});return!c&&!l&&await F.writeRef({fs:t,gitdir:n,ref:y?"HEAD":f,value:w}),w})}async function Mp({fs:t,gitdir:e,inode:r,dryRun:n}){let i=r.children;for(let d of i)d.type==="tree"&&(d.metadata.mode="040000",d.metadata.oid=await Mp({fs:t,gitdir:e,inode:d,dryRun:n}));let o=i.map(d=>({mode:d.metadata.mode,path:d.basename,oid:d.metadata.oid,type:d.type})),a=Be.from(o);return await Ne({fs:t,gitdir:e,type:"tree",object:a.toObject(),dryRun:n})}async function ko({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){return(await Lp({fs:t,cache:e,gitdir:r,oid:n,filepath:i})).oid}async function Lp({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){if(i.startsWith("/"))throw new zt("leading-slash");if(i.endsWith("/"))throw new zt("trailing-slash");let o=n,a=await rn({fs:t,cache:e,gitdir:r,oid:n}),s=a.tree;if(i==="")return{mode:"040000",oid:a.oid,path:"",type:"tree"};{let d=i.split("/");return Dp({fs:t,cache:e,gitdir:r,tree:s,pathArray:d,oid:o,filepath:i})}}async function Dp({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:o,filepath:a}){let s=i.shift();for(let d of n)if(d.path===s){if(i.length===0)return d;{let{type:l,object:c}=await ie({fs:t,cache:e,gitdir:r,oid:d.oid});if(l!=="tree")throw new ke(o,l,"tree",a);return n=Be.from(c),Dp({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:o,filepath:a})}}throw new Q(`file or directory found at "${o}:${a}"`)}async function sn({fs:t,cache:e,gitdir:r,oid:n,filepath:i=void 0}){i!==void 0&&(n=await ko({fs:t,cache:e,gitdir:r,oid:n,filepath:i}));let{tree:o,oid:a}=await rn({fs:t,cache:e,gitdir:r,oid:n});return{oid:a,tree:o.entries()}}async function si({fs:t,gitdir:e,tree:r}){let n=Be.from(r).toObject();return await Ne({fs:t,gitdir:e,type:"tree",object:n,format:"content"})}async function B1({fs:t,cache:e,onSign:r,gitdir:n,ref:i,oid:o,note:a,force:s,author:d,committer:l,signingKey:c}){let u;try{u=await F.resolve({gitdir:n,fs:t,ref:i})}catch(g){if(!(g instanceof Q))throw g}let h=(await sn({fs:t,cache:e,gitdir:n,oid:u||"4b825dc642cb6eb9a060e54bf8d69288fbee4904"})).tree;if(s)h=h.filter(g=>g.path!==o);else for(let g of h)if(g.path===o)throw new Qe("note",o);typeof a=="string"&&(a=Buffer.from(a,"utf8"));let p=await Ne({fs:t,gitdir:n,type:"blob",object:a,format:"content"});h.push({mode:"100644",path:o,oid:p,type:"blob"});let m=await si({fs:t,gitdir:n,tree:h});return await ai({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tree:m,parent:u&&[u],message:`Note added by 'isomorphic-git addNote'
`,author:d,committer:l,signingKey:c})}async function Hp({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),ref:i="refs/notes/commits",oid:o,note:a,force:s,author:d,committer:l,signingKey:c,cache:u={}}){try{S("fs",t),S("gitdir",n),S("oid",o),S("note",a),c&&S("onSign",e);let f=new D(t),h=await Wt({fs:f,gitdir:n,author:d});if(!h)throw new _e("author");let p=await br({fs:f,gitdir:n,author:h,committer:l});if(!p)throw new _e("committer");let m=await H({fsp:f,dotgit:n});return await B1({fs:f,cache:u,onSign:e,gitdir:m,ref:i,oid:o,note:a,force:s,author:h,committer:p,signingKey:c})}catch(f){throw f.caller="git.addNote",f}}async function Up({fs:t,gitdir:e,remote:r,url:n,force:i}){if(!Yr(r,!0))throw new De(r,hr.default.clean(r));let o=await ce.get({fs:t,gitdir:e});if(!i&&(await o.getSubsections("remote")).includes(r)&&n!==await o.get(`remote.${r}.url`))throw new Qe("remote",r);await o.set(`remote.${r}.url`,n),await o.set(`remote.${r}.fetch`,`+refs/heads/*:refs/remotes/${r}/*`),await ce.save({fs:t,gitdir:e,config:o})}async function Co({fs:t,dir:e,gitdir:r=O(e,".git"),remote:n,url:i,force:o=!1}){try{S("fs",t),S("gitdir",r),S("remote",n),S("url",i);let a=new D(t),s=await H({fsp:a,dotgit:r});return await Up({fs:a,gitdir:s,remote:n,url:i,force:o})}catch(a){throw a.caller="git.addRemote",a}}async function P1({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tagger:o,message:a=i,gpgsig:s,object:d,signingKey:l,force:c=!1}){if(i=i.startsWith("refs/tags/")?i:`refs/tags/${i}`,!c&&await F.exists({fs:t,gitdir:n,ref:i}))throw new Qe("tag",i);let u=await F.resolve({fs:t,gitdir:n,ref:d||"HEAD"}),{type:f}=await ie({fs:t,cache:e,gitdir:n,oid:u}),h=He.from({object:u,type:f,tag:i.replace("refs/tags/",""),tagger:o,message:a,gpgsig:s});l&&(h=await He.sign(h,r,l));let p=await Ne({fs:t,gitdir:n,type:"tag",object:h.toObject()});await F.writeRef({fs:t,gitdir:n,ref:i,value:p})}async function To({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),ref:i,tagger:o,message:a=i,gpgsig:s,object:d,signingKey:l,force:c=!1,cache:u={}}){try{S("fs",t),S("gitdir",n),S("ref",i),l&&S("onSign",e);let f=new D(t),h=await H({fsp:f,dotgit:n}),p=await Wt({fs:f,gitdir:h,author:o});if(!p)throw new _e("tagger");return await P1({fs:f,cache:u,onSign:e,gitdir:h,ref:i,tagger:p,message:a,gpgsig:s,object:d,signingKey:l,force:c})}catch(f){throw f.caller="git.annotatedTag",f}}async function N1({fs:t,gitdir:e,ref:r,object:n,checkout:i=!1,force:o=!1}){if(!Yr(r,!0))throw new De(r,hr.default.clean(r));let a=`refs/heads/${r}`;if(!o&&await F.exists({fs:t,gitdir:e,ref:a}))throw new Qe("branch",r,!1);let s;try{s=await F.resolve({fs:t,gitdir:e,ref:n||"HEAD"})}catch{}s&&await F.writeRef({fs:t,gitdir:e,ref:a,value:s}),i&&await F.writeSymbolicRef({fs:t,gitdir:e,ref:"HEAD",value:a})}async function ci({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,object:i,checkout:o=!1,force:a=!1}){try{S("fs",t),S("gitdir",r),S("ref",n);let s=new D(t),d=await H({fsp:s,dotgit:r});return await N1({fs:s,gitdir:d,ref:n,object:i,checkout:o,force:a})}catch(s){throw s.caller="git.branch",s}}async function ii(t,e,r){let n=r.split("/");n.pop();let i=e;for(let o of n){if(o===""||o===".")continue;i=`${i}/${o}`;let a=await t.lstat(i);if(a&&a.isSymbolicLink())throw new pr(r)}}var Gp=(t,e)=>{if(t==="."||e==null||e.length===0||e===".")return!0;let r=e.endsWith("/")?e.slice(0,-1):e;return r==="."?!0:r.length>=t.length?r===t||r.startsWith(`${t}/`):t.startsWith(`${r}/`)};async function vc({fs:t,cache:e,onProgress:r,onPostCheckout:n,dir:i,gitdir:o,remote:a,ref:s,filepaths:d,noCheckout:l,noUpdateHead:c,dryRun:u,force:f,track:h=!0,restoreFromIndex:p=!1,nonBlocking:m=!1,batchSize:y=100}){let g;if(n)try{g=await F.resolve({fs:t,gitdir:o,ref:"HEAD"})}catch{g="0000000000000000000000000000000000000000"}let v;try{v=await F.resolve({fs:t,gitdir:o,ref:s})}catch(_){if(s==="HEAD")throw _;let T=`${a}/${s}`;if(v=await F.resolve({fs:t,gitdir:o,ref:T}),h){let k=await ce.get({fs:t,gitdir:o});await k.set(`branch.${s}.remote`,a),await k.set(`branch.${s}.merge`,`refs/heads/${s}`),await ce.save({fs:t,gitdir:o,config:k})}await F.writeRef({fs:t,gitdir:o,ref:`refs/heads/${s}`,value:v})}if(!l){let _;try{_=await $1({fs:t,cache:e,onProgress:r,dir:i,gitdir:o,ref:s,force:f,filepaths:d,restoreFromIndex:p})}catch(x){throw x instanceof Q&&x.data.what===v?new qn(s,v):x}let T=_.filter(([x])=>x==="conflict").map(([x,w])=>w);if(T.length>0)throw new zn(T);let k=_.filter(([x])=>x==="error").map(([x,w])=>w);if(k.length>0)throw new G(k.join(", "));if(u){n&&await n({previousHead:g,newHead:v,type:d!=null&&d.length>0?"file":"branch"});return}let A=0,b=_.length;if(await de.acquire({fs:t,gitdir:o,cache:e},async function(x){await Promise.all(_.filter(([w])=>w==="delete"||w==="delete-index").map(async function([w,E]){let C=`${i}/${E}`;w==="delete"&&await t.rm(C),x.delete({filepath:E}),r&&await r({phase:"Updating workdir",loaded:++A,total:b})}))}),await de.acquire({fs:t,gitdir:o,cache:e},async function(x){for(let[w,E]of _)if(w==="rmdir"||w==="rmdir-index"){let C=`${i}/${E}`;try{w==="rmdir"&&await t.rmdir(C),x.delete({filepath:E}),r&&await r({phase:"Updating workdir",loaded:++A,total:b})}catch(I){if(I.code==="ENOTEMPTY")console.log(`Did not delete ${E} because directory is not empty`);else throw I}}}),await Promise.all(_.filter(([x])=>x==="mkdir"||x==="mkdir-index").map(async function([x,w]){let E=`${i}/${w}`;await ii(t,i,w),await t.mkdir(E),r&&await r({phase:"Updating workdir",loaded:++A,total:b})})),m){let x=_.filter(([E])=>E==="create"||E==="create-index"||E==="update"||E==="mkdir-index"),w=await ip("Update Working Dir",x.map(([E,C,I,B,L])=>()=>M1({fs:t,cache:e,gitdir:o,dir:i},[E,C,I,B,L])),r,y);await de.acquire({fs:t,gitdir:o,cache:e,allowUnmerged:!0},async function(E){await ip("Update Index",w.map(([C,I,B])=>()=>F1({index:E,fullpath:C,oid:I,stats:B})),r,y)})}else await de.acquire({fs:t,gitdir:o,cache:e,allowUnmerged:!0},async function(x){var C;let w=await Promise.allSettled(_.filter(([I])=>I==="create"||I==="create-index"||I==="update"||I==="mkdir-index").map(async function([I,B,L,z,N]){let P=`${i}/${B}`;if(I!=="create-index"&&I!=="mkdir-index"){await ii(t,i,B);let{object:U}=await ie({fs:t,cache:e,gitdir:o,oid:L});if(N&&await t.rm(P),z===33188)await t.write(P,U);else if(z===33261)await t.write(P,U,{mode:511});else if(z===40960)await t.writelink(P,U);else throw new G(`Invalid mode 0o${z.toString(8)} detected in blob ${L}`)}let M=await t.lstat(P);z===33261&&(M.mode=493),I==="mkdir-index"&&(M.mode=57344),x.insert({filepath:B,stats:M,oid:L}),r&&await r({phase:"Updating workdir",loaded:++A,total:b})})),E=[];for(let I of w)I.status==="rejected"&&(E.push(I.reason),console.error("[isomorphic-git checkout] task rejected:",((C=I.reason)==null?void 0:C.stack)??I.reason));if(E.length>0)throw new wr(E)});n&&await n({previousHead:g,newHead:v,type:d!=null&&d.length>0?"file":"branch"})}if(!c){let _=await F.expand({fs:t,gitdir:o,ref:s});_.startsWith("refs/heads")?await F.writeSymbolicRef({fs:t,gitdir:o,ref:"HEAD",value:_}):await F.writeRef({fs:t,gitdir:o,ref:"HEAD",value:v})}}async function $1({fs:t,cache:e,onProgress:r,dir:n,gitdir:i,ref:o,force:a,filepaths:s,restoreFromIndex:d}){let l=0;return St({fs:t,cache:e,dir:n,gitdir:i,trees:[d?Ht():ye({ref:o}),an(),Ht()],map:async function(c,[u,f,h]){if(c===".")return;if(s&&!s.some(m=>Gp(c,m)))return null;switch(r&&await r({phase:"Analyzing workdir",loaded:++l}),[!!h,!!u,!!f].map(Number).join("")){case"000":return;case"001":return!d&&a&&s&&s.includes(c)?["delete",c]:void 0;case"010":switch(await u.type()){case"tree":return["mkdir",c];case"blob":return["create",c,await u.oid(),await u.mode()];case"commit":return["mkdir-index",c,await u.oid(),await u.mode()];default:return["error",`new entry Unhandled type ${await u.type()}`]}case"011":switch(`${await u.type()}-${await f.type()}`){case"tree-tree":return;case"tree-blob":case"blob-tree":return["conflict",c];case"blob-blob":return await u.oid()!==await f.oid()?a?["update",c,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",c]:await u.mode()!==await f.mode()?a?["update",c,await u.oid(),await u.mode(),!0]:["conflict",c]:["create-index",c,await u.oid(),await u.mode()];case"commit-tree":return;case"commit-blob":return["conflict",c];default:return["error",`new entry Unhandled type ${u.type}`]}case"100":return["delete-index",c];case"101":switch(await h.type()){case"tree":return["rmdir-index",c];case"blob":return await h.oid()!==await f.oid()?a?["delete",c]:["conflict",c]:["delete",c];case"commit":return["rmdir-index",c];default:return["error",`delete entry Unhandled type ${await h.type()}`]}case"110":case"111":switch(`${await h.type()}-${await u.type()}`){case"tree-tree":return;case"blob-blob":{if(await h.oid()===await u.oid()&&await h.mode()===await u.mode()&&!a)return;if(f){if(await f.oid()!==await h.oid()&&await f.oid()!==await u.oid())return a?["update",c,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",c]}else if(a)return["update",c,await u.oid(),await u.mode(),await u.mode()!==await h.mode()];return await u.mode()!==await h.mode()?["update",c,await u.oid(),await u.mode(),!0]:await u.oid()!==await h.oid()?["update",c,await u.oid(),await u.mode(),!1]:void 0}case"tree-blob":return["update-dir-to-blob",c,await u.oid()];case"blob-tree":return["update-blob-to-tree",c];case"commit-commit":return["mkdir-index",c,await u.oid(),await u.mode()];default:return["error",`update entry Unhandled type ${await h.type()}-${await u.type()}`]}}},reduce:async function(c,u){return u=Rp(u),c?c&&c[0]==="rmdir"?(u.push(c),u):(u.unshift(c),u):u}})}async function F1({index:t,fullpath:e,stats:r,oid:n}){try{t.insert({filepath:e,stats:r,oid:n})}catch(i){console.warn(`Error inserting ${e} into index:`,i)}}async function M1({fs:t,cache:e,gitdir:r,dir:n},[i,o,a,s,d]){let l=`${n}/${o}`;if(i!=="create-index"&&i!=="mkdir-index"){await ii(t,n,o);let{object:u}=await ie({fs:t,cache:e,gitdir:r,oid:a});if(d&&await t.rm(l),s===33188)await t.write(l,u);else if(s===33261)await t.write(l,u,{mode:511});else if(s===40960)await t.writelink(l,u);else throw new G(`Invalid mode 0o${s.toString(8)} detected in blob ${a}`)}let c=await t.lstat(l);return s===33261&&(c.mode=493),i==="mkdir-index"&&(c.mode=57344),[o,a,c]}async function ip(t,e,r,n){let i=[],o=[];for(let a=0;a<e.length;a+=n){let s=e.slice(a,a+n).map(l=>l());(await Promise.allSettled(s)).forEach(l=>{var c;l.status==="fulfilled"?i.push(l.value):(o.push(l.reason),console.error(`[isomorphic-git ${t}] task rejected:`,((c=l.reason)==null?void 0:c.stack)??l.reason))}),r&&await r({phase:"Updating workdir",loaded:a+s.length,total:e.length})}if(o.length>0)throw new wr(o);return i}async function At({fs:t,onProgress:e,onPostCheckout:r,dir:n,gitdir:i=O(n,".git"),remote:o="origin",ref:a,filepaths:s,noCheckout:d=!1,noUpdateHead:l=a===void 0,dryRun:c=!1,force:u=!1,track:f=!0,cache:h={},nonBlocking:p=!1,batchSize:m=100}){try{S("fs",t),S("dir",n),S("gitdir",i);let y=a||"HEAD",g=a===void 0&&s!=null&&s.length>0,v=new D(t),_=await H({fsp:v,dotgit:i});return await vc({fs:v,cache:h,onProgress:e,onPostCheckout:r,dir:n,gitdir:_,remote:o,ref:y,filepaths:s,noCheckout:d,noUpdateHead:l,dryRun:c,force:u,track:f,restoreFromIndex:g,nonBlocking:p,batchSize:m})}catch(y){throw y.caller="git.checkout",y}}var tc=/^.*(\r?\n|$)/gm;function L1({branches:t,contents:e}){let r=t[1],n=t[2],i=e[0],o=e[1],a=e[2],s=o.match(tc),d=i.match(tc),l=a.match(tc),c=(0,vp.default)(s,d,l),u=7,f="",h=!0;for(let p of c)p.ok&&(f+=p.ok.join("")),p.conflict&&(h=!1,f+=`${"<".repeat(u)} ${r}
`,f+=p.conflict.a.join(""),f+=`${"=".repeat(u)}
`,f+=p.conflict.b.join(""),f+=`${">".repeat(u)} ${n}
`);return{cleanMerge:h,mergedText:f}}async function zp({fs:t,cache:e,dir:r,gitdir:n=O(r,".git"),index:i,ourOid:o,baseOid:a,theirOid:s,ourName:d="ours",baseName:l="base",theirName:c="theirs",dryRun:u=!1,abortOnConflict:f=!0,mergeDriver:h}){let p=ye({ref:o}),m=ye({ref:a}),y=ye({ref:s}),g=[],v=[],_=[],T=[],k=await St({fs:t,cache:e,dir:r,gitdir:n,trees:[p,m,y],map:async function(A,[b,x,w]){let E=uo(A),C=await go(b,x),I=await go(w,x);switch(`${C}-${I}`){case"false-false":return{mode:await x.mode(),path:E,oid:await x.oid(),type:await x.type()};case"false-true":return!w&&await b.type()==="tree"?{mode:await b.mode(),path:E,oid:await b.oid(),type:await b.type()}:w?{mode:await w.mode(),path:E,oid:await w.oid(),type:await w.type()}:void 0;case"true-false":return!b&&await w.type()==="tree"?{mode:await w.mode(),path:E,oid:await w.oid(),type:await w.type()}:b?{mode:await b.mode(),path:E,oid:await b.oid(),type:await b.type()}:void 0;case"true-true":{if(b&&w&&await b.type()==="tree"&&await w.type()==="tree")return{mode:await b.mode(),path:E,oid:await b.oid(),type:"tree"};if(b&&w&&await b.type()==="blob"&&await w.type()==="blob")return D1({fs:t,gitdir:n,path:E,ours:b,base:x,theirs:w,ourName:d,baseName:l,theirName:c,mergeDriver:h}).then(async B=>{if(B.cleanMerge)f||i.insert({filepath:A,oid:B.mergeResult.oid,stage:0});else if(g.push(A),v.push(A),!f){let L="";x&&await x.type()==="blob"&&(L=await x.oid());let z=await b.oid(),N=await w.oid();i.delete({filepath:A}),L&&i.insert({filepath:A,oid:L,stage:1}),i.insert({filepath:A,oid:z,stage:2}),i.insert({filepath:A,oid:N,stage:3})}return B.mergeResult});if(x&&!b&&w&&await x.type()==="blob"&&await w.type()==="blob"){if(g.push(A),_.push(A),!f){let B=await x.oid(),L=await w.oid();i.delete({filepath:A}),i.insert({filepath:A,oid:B,stage:1}),i.insert({filepath:A,oid:L,stage:3})}return{mode:await w.mode(),oid:await w.oid(),type:"blob",path:E}}if(x&&b&&!w&&await x.type()==="blob"&&await b.type()==="blob"){if(g.push(A),T.push(A),!f){let B=await x.oid(),L=await b.oid();i.delete({filepath:A}),i.insert({filepath:A,oid:B,stage:1}),i.insert({filepath:A,oid:L,stage:2})}return{mode:await b.mode(),oid:await b.oid(),type:"blob",path:E}}if(x&&!b&&!w&&(await x.type()==="blob"||await x.type()==="tree"))return;throw new Qr}}},reduce:g.length!==0&&(!r||f)?void 0:async(A,b)=>{let x=b.filter(Boolean);if(A&&!(A&&A.type==="tree"&&x.length===0&&A.path!==".")){if(x.length>0||A.path==="."&&x.length===0){let E=new Be(x).toObject(),C=await Ne({fs:t,gitdir:n,type:"tree",object:E,dryRun:u});A.oid=C}return A}}});return g.length!==0?(r&&!f&&await St({fs:t,cache:e,dir:r,gitdir:n,trees:[ye({ref:k.oid})],map:async function(A,[b]){let x=`${r}/${A}`;if(await b.type()==="blob"){let w=await b.mode(),E=await b.content();await t.write(x,E,{mode:w})}return!0}}),new gr(g,v,_,T)):k.oid}async function D1({fs:t,gitdir:e,path:r,ours:n,base:i,theirs:o,ourName:a,theirName:s,baseName:d,dryRun:l,mergeDriver:c=L1}){let u="blob",f="100755",h="",p="";i&&await i.type()==="blob"&&(f=await i.mode(),h=await i.oid(),p=Buffer.from(await i.content()).toString("utf8"));let m=f===await n.mode()?await o.mode():await n.mode();if(await n.oid()===await o.oid())return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};if(await n.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await o.oid(),type:u}};if(await o.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};let y=Buffer.from(await n.content()).toString("utf8"),g=Buffer.from(await o.content()).toString("utf8"),{mergedText:v,cleanMerge:_}=await c({branches:[d,a,s],contents:[p,y,g],path:r}),T=await Ne({fs:t,gitdir:e,type:"blob",object:Buffer.from(v,"utf8"),dryRun:l});return{cleanMerge:_,mergeResult:{mode:m,path:r,oid:T,type:u}}}var H1={stage:Ht,workdir:an};async function U1(t,e,r,n,i=null){let o=O(r,n),a=await t.lstat(o);if(!a)throw new Q(o);if(a.isDirectory())throw new G(`${o}: file expected, but found directory`);let s=i?await Tp({fs:t,gitdir:e,oid:i}):void 0,d=s?i:void 0;return s||await we(o,async()=>{let l=a.isSymbolicLink()?await t.readlink(o).then(Np):await t.read(o);if(l===null)throw new Q(o);d=await Ne({fs:t,gitdir:e,type:"blob",object:l})}),d}async function G1({fs:t,dir:e,gitdir:r,entries:n}){async function i(o){if(o.type==="tree"){if(!o.oid){let a=await Promise.all(o.children.map(i));o.oid=await si({fs:t,gitdir:r,tree:a}),o.mode=16384}}else o.type==="blob"&&(o.oid=await U1(t,r,e,o.path,o.oid),o.mode=33188);return o.path=o.path.split("/").pop(),o}return Promise.all(n.map(i))}async function op({fs:t,dir:e,gitdir:r,treePair:n}){let i=n[1]==="stage",o=n.map(h=>typeof h=="string"?H1[h]():h),a=[],c=await St({fs:t,cache:{},dir:e,gitdir:r,trees:o,map:async(h,[p,m])=>{if(!(h==="."||await jt.isIgnored({fs:t,dir:e,gitdir:r,filepath:h}))&&m)return(!p||await p.oid()!==await m.oid()&&await m.oid()!==void 0)&&a.push([p,m]),{mode:await m.mode(),path:h,oid:await m.oid(),type:await m.type()}},reduce:async(h,p)=>(p=p.filter(Boolean),h?(h.children=p,h):p.length>0?p:void 0),iterate:async(h,p)=>{let m=[];for(let y of p){let[g,v]=y;i?v&&(await t.exists(`${e}/${v.toString()}`)?m.push(y):a.push([null,v])):g&&(v?m.push(y):a.push([g,null]))}return m.length?Promise.all(m.map(h)):[]}});if(a.length===0||c.length===0)return null;let f=(await G1({fs:t,dir:e,gitdir:r,entries:c})).filter(Boolean).map(h=>({mode:h.mode,path:h.path,oid:h.oid,type:h.type}));return si({fs:t,gitdir:r,tree:f})}async function jp({fs:t,dir:e,gitdir:r,stashCommit:n,parentCommit:i,wasStaged:o}){let a=[],s=[],d=await St({fs:t,cache:{},dir:e,gitdir:r,trees:[ye({ref:i}),ye({ref:n})],map:async(l,[c,u])=>{if(l==="."||await jt.isIgnored({fs:t,dir:e,gitdir:r,filepath:l}))return;let f=u?await u.type():await c.type();if(f!=="tree"&&f!=="blob")return;if(!u&&c){let p=f==="tree"?"rmdir":"rm";return f==="tree"&&a.push(l),f==="blob"&&o&&s.push({filepath:l,oid:await c.oid()}),{method:p,filepath:l}}let h=await u.oid();if(!c||await c.oid()!==h)return f==="tree"?{method:"mkdir",filepath:l}:(o&&s.push({filepath:l,oid:h,stats:await t.lstat(O(e,l))}),{method:"write",filepath:l,oid:h})}});await we(r,async()=>{for(let l of d){let c=O(e,l.filepath);switch(l.method){case"rmdir":await t.rmdir(c);break;case"mkdir":await ii(t,e,l.filepath),await t.mkdir(c);break;case"rm":await t.rm(c);break;case"write":if(!a.some(u=>c.startsWith(u))){await ii(t,e,l.filepath);let{object:u}=await ie({fs:t,cache:{},gitdir:r,oid:l.oid});await t.exists(c)&&await t.rm(c),await t.write(c,u)}break}}}),await de.acquire({fs:t,gitdir:r,cache:{}},async l=>{s.forEach(({filepath:c,stats:u,oid:f})=>{l.insert({filepath:c,stats:u,oid:f})})})}async function ap({fs:t,cache:e,dir:r,gitdir:n,oid:i,dryRun:o=!1,noUpdateBranch:a=!1,abortOnConflict:s=!0,committer:d,mergeDriver:l}){let{commit:c,oid:u}=await wt({fs:t,cache:e,gitdir:n,oid:i});if(c.parent.length>1)throw new jn(u,c.parent.length);if(c.parent.length===0)throw new Wn(u);let f=await F.resolve({fs:t,gitdir:n,ref:"HEAD"}),{commit:h}=await wt({fs:t,cache:e,gitdir:n,oid:f}),p=c.parent[0],{commit:m}=await wt({fs:t,cache:e,gitdir:n,oid:p}),y=await de.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async v=>zp({fs:t,cache:e,dir:r,gitdir:n,index:v,ourOid:h.tree,baseOid:m.tree,theirOid:c.tree,ourName:"HEAD",baseName:`parent of ${u.slice(0,7)}`,theirName:u.slice(0,7),dryRun:o,abortOnConflict:s,mergeDriver:l}));if(y instanceof gr)throw y;let g=await ai({fs:t,cache:e,gitdir:n,message:c.message,tree:y,parent:[f],author:c.author,committer:d,dryRun:o,noUpdateBranch:a});return r&&!o&&!a&&await jp({fs:t,dir:r,gitdir:n,stashCommit:g,parentCommit:f,wasStaged:!0}),g}async function Wp({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,cache:i={},committer:o,dryRun:a=!1,noUpdateBranch:s=!1,abortOnConflict:d=!0,mergeDriver:l}){try{S("fs",t),S("gitdir",r),S("oid",n);let c=new D(t),u=await H({fsp:c,dotgit:r}),{commit:f}=await wt({fs:c,cache:i,gitdir:u,oid:n});if(f.parent&&f.parent.length>1)return await ap({fs:c,cache:i,dir:e,gitdir:u,oid:n,dryRun:a,noUpdateBranch:s,abortOnConflict:d,committer:void 0,mergeDriver:l});let h=await br({fs:c,gitdir:u,committer:o});if(!h)throw new _e("committer");return await ap({fs:c,cache:i,dir:e,gitdir:u,oid:n,dryRun:a,noUpdateBranch:s,abortOnConflict:d,committer:h,mergeDriver:l})}catch(c){throw c.caller="git.cherryPick",c}}var z1=/^refs\/(heads\/|tags\/|remotes\/)?(.*)/;function fr(t){let e=z1.exec(t);return e?e[1]==="remotes/"&&t.endsWith("/HEAD")?e[2].slice(0,-5):e[2]:t}async function Zt({fs:t,gitdir:e,fullname:r=!1,test:n=!1}){let i=await F.resolve({fs:t,gitdir:e,ref:"HEAD",depth:2});if(n)try{await F.resolve({fs:t,gitdir:e,ref:i})}catch{return}if(i.startsWith("refs/"))return r?i:fr(i)}function j1(t){return t=t.replace(/^[^/@:]+@([^/@:]+):/,"https://$1/"),t=t.replace(/^ssh:\/\//,"https://"),t}function qp({username:t="",password:e=""}){return`Basic ${Buffer.from(`${t}:${e}`).toString("base64")}`}async function li(t,e){let r=Sp(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function wo(t){let e=0,r=[];await li(t,o=>{r.push(o),e+=o.byteLength});let n=new Uint8Array(e),i=0;for(let o of r)n.set(o,i),i+=o.byteLength;return n}var sp=/^(https?:\/\/)([^/?#]+)@/i;function cp(t){let e=t.match(sp);return e==null?{url:t,auth:{}}:{url:t.replace(sp,"$1"),auth:W1(t,e[2])}}function W1(t,e){let r=q1(t),n=e.indexOf(":")!==-1;if(r!==null)return{username:lp(r.username),password:n?lp(r.password):void 0};let i=e.indexOf(":");return{username:n?e.slice(0,i):e,password:n?e.slice(i+1):void 0}}function q1(t){if(typeof URL!="function")return null;try{return new URL(t)}catch{return null}}function lp(t){try{return decodeURIComponent(t)}catch{return t}}function wc(t,e){let r=e.toString(16);return"0".repeat(t-r.length)+r}var se=class{static flush(){return Buffer.from("0000","utf8")}static delim(){return Buffer.from("0001","utf8")}static encode(e){typeof e=="string"&&(e=Buffer.from(e));let r=e.length+4,n=wc(4,r);return Buffer.concat([Buffer.from(n,"utf8"),e])}static streamReader(e){let r=new po(e);return async function(){try{let i=await r.read(4);if(i==null)return!0;if(i=parseInt(i.toString("utf8"),16),i===0||i===1)return null;let o=await r.read(i-4);return o??!0}catch(i){return e.error=i,!0}}}};async function dp(t){let e={},r;for(;r=await t(),r!==!0;){if(r===null)continue;r=r.toString("utf8").replace(/\n$/,"");let n=r.indexOf("=");if(n>-1){let i=r.slice(0,n),o=r.slice(n+1);e[i]=o}else e[r]=!0}return{protocolVersion:2,capabilities2:e}}async function up(t,{service:e}){let r=new Set,n=new Map,i=new Map,o=se.streamReader(t),a=await o();for(;a===null;)a=await o();if(a===!0)throw new Vn;if(a.includes("version 2"))return dp(o);if(a.toString("utf8").replace(/\n$/,"")!==`# service=${e}`)throw new yr(`# service=${e}\\n`,a.toString("utf8"));let s=await o();for(;s===null;)s=await o();if(s===!0)return{capabilities:r,refs:n,symrefs:i};if(s=s.toString("utf8"),s.includes("version 2"))return dp(o);let[d,l]=rc(s,"\0","\\x00");if(l.split(" ").map(c=>r.add(c)),d!=="0000000000000000000000000000000000000000 capabilities^{}"){let[c,u]=rc(d," "," ");for(n.set(u,c);;){let f=await o();if(f===!0)break;if(f!==null){let[h,p]=rc(f.toString("utf8")," "," ");n.set(p,h)}}}for(let c of r)if(c.startsWith("symref=")){let u=c.match(/symref=([^:]+):(.*)/);u.length===3&&i.set(u[1],u[2])}return{protocolVersion:1,capabilities:r,refs:n,symrefs:i}}function rc(t,e,r){let n=t.trim().split(e);if(n.length!==2)throw new yr(`Two strings separated by '${r}'`,t.toString("utf8"));return n}var fp=(t,e)=>t.endsWith("?")?`${t}${e}`:`${t}/${e.replace(/^https?:\/\//,"")}`,hp=(t,e)=>{(e.username||e.password)&&(t.Authorization=qp(e)),e.headers&&Object.assign(t,e.headers)},nc=async t=>{try{let e=Buffer.from(await wo(t.body)),r=e.toString("utf8");return{preview:r.length<256?r:r.slice(0,256)+"...",response:r,data:e}}catch{return{}}},nn=class{static async capabilities(){return["discover","connect"]}static async discover({http:e,onProgress:r,onAuth:n,onAuthSuccess:i,onAuthFailure:o,corsProxy:a,service:s,url:d,headers:l,signal:c,protocolVersion:u}){let{url:f,auth:h}=cp(d),p=a?fp(a,f):f;(h.username||h.password)&&(l.Authorization=qp(h)),u===2&&(l["Git-Protocol"]="version=2");let m,y,g=!1;do if(m=await e.request({onProgress:r,method:"GET",url:`${p}/info/refs?service=${s}`,headers:l,signal:c}),y=!1,m.statusCode===401||m.statusCode===203){let v=g?o:n;if(v){if(h=await v(f,{...h,headers:{...l}}),h&&h.cancel)throw new tn;h&&(hp(l,h),g=!0,y=!0)}}else m.statusCode===200&&g&&i&&await i(f,h);while(y);if(m.statusCode!==200){let{response:v}=await nc(m);throw new Jr(m.statusCode,m.statusMessage,v)}if(m.headers["content-type"]===`application/x-${s}-advertisement`){let v=await up(m.body,{service:s});return v.auth=h,v}else{let{preview:v,response:_,data:T}=await nc(m);try{let k=await up([T],{service:s});return k.auth=h,k}catch{throw new Jn(v,_)}}}static async connect({http:e,onProgress:r,corsProxy:n,service:i,url:o,auth:a,body:s,headers:d,signal:l}){let c=cp(o);c&&(o=c.url),n&&(o=fp(n,o)),d["content-type"]=`application/x-${i}-request`,d.accept=`application/x-${i}-result`,hp(d,a);let u=await e.request({onProgress:r,method:"POST",url:`${o}/${i}`,body:s,headers:d,signal:l});if(u.statusCode!==200){let{response:f}=nc(u);throw new Jr(u.statusCode,u.statusMessage,f)}return u}},on=class{static getRemoteHelperFor({url:e}){let r=new Map;r.set("http",nn),r.set("https",nn);let n=V1({url:e});if(!n)throw new ei(e);if(r.has(n.transport))return r.get(n.transport);throw new Qn(e,n.transport,n.transport==="ssh"?j1(e):void 0)}},Z1=/^[^/@:]+@[^/@:]+:/;function V1({url:t}){if(Z1.test(t))return{transport:"ssh",address:t};let e=t.match(/(\w+)(:\/\/|::)(.*)/);if(e!==null){if(e[2]==="://")return{transport:e[1],address:e[0]};if(e[2]==="::")return{transport:e[1],address:e[3]}}}var qt=class{static async read({fs:e,gitdir:r}){let n=O(r,"shallow"),i=new Set;return await we(n,async function(){let o=await e.read(n,{encoding:"utf8"});if(o===null||o.trim()==="")return i;o.trim().split(`
`).map(a=>i.add(a))}),i}static async write({fs:e,gitdir:r,oids:n}){let i=O(r,"shallow");if(n.size>0){let o=[...n].join(`
`)+`
`;await we(i,async function(){await e.write(i,o,{encoding:"utf8"})})}else await we(i,async function(){await e.rm(i)})}};async function K1({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`;return t.exists(`${e}/${n}`)}async function X1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i}){let o=await t.readdir(O(r,"objects/pack"));o=o.filter(a=>a.endsWith(".idx"));for(let a of o){let s=`${r}/objects/pack/${a}`,d=await bc({fs:t,cache:e,filename:s,getExternalRefDelta:i});if(d.error)throw new G(d.error);if(d.offsets.has(n))return!0}return!1}async function pp({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){let o=s=>ie({fs:t,cache:e,gitdir:r,oid:s}),a=await K1({fs:t,gitdir:r,oid:n});return a||(a=await X1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:o})),a}function yo({config:t,onAuth:e}){return e&&(async(r,n)=>{let i=n.username||await t.get(`credential.${r}.username`);return e(r,i?{...n,username:i}:n)})}function Y1(t){let i="5041434b"+"00000002"+"00000000";return t.slice(0,12).toString("hex")===i}function Zp(t,e){let r=t.map(n=>n.split("=",1)[0]);return e.filter(n=>{let i=n.split("=",1)[0];return r.includes(i)})}var So={name:"isomorphic-git",version:"1.42.2",agent:"git/isomorphic-git@1.42.2"},Kr=class{constructor(){this._queue=[]}write(e){if(this._ended)throw Error("You cannot write to a FIFO that has already been ended!");if(this._waiting){let r=this._waiting;this._waiting=null,r({value:e})}else this._queue.push(e)}end(){if(this._ended=!0,this._waiting){let e=this._waiting;this._waiting=null,e({done:!0})}}destroy(e){this.error=e,this.end()}async next(){if(this._queue.length>0)return{value:this._queue.shift()};if(this._ended)return{done:!0};if(this._waiting)throw Error("You cannot call read until the previous call to read has returned!");return new Promise(e=>{this._waiting=e})}};function J1(t){let e=t.indexOf("\r"),r=t.indexOf(`
`);return e===-1&&r===-1?-1:e===-1?r+1:r===-1?e+1:r===e+1?r+1:Math.min(e,r)+1}function Vp(t){let e=new Kr,r="";return(async()=>(await li(t,n=>{for(n=n.toString("utf8"),r+=n;;){let i=J1(r);if(i===-1||i===r.length&&r[i-1]==="\r")break;e.write(r.slice(0,i)),r=r.slice(i)}}),r.length>0&&e.write(r),e.end()))(),e}var bo=class{static demux(e){let r=se.streamReader(e),n=new Kr,i=new Kr,o=new Kr,a=async function(){let s=await r();if(s===null)return a();if(s===!0){n.end(),o.end(),e.error?i.destroy(e.error):i.end();return}switch(s[0]){case 1:{i.write(s.slice(1));break}case 2:{o.write(s.slice(1));break}case 3:{let d=s.slice(1);o.write(d),n.end(),o.end(),i.destroy(new Error(d.toString("utf8")));return}default:n.write(s)}a()};return a(),{packetlines:n,packfile:i,progress:o}}};async function Q1(t){let{packetlines:e,packfile:r,progress:n}=bo.demux(t),i=[],o=[],a=[],s=!1,d=!1;return new Promise((l,c)=>{li(e,u=>{let f=u.toString("utf8").trim();if(f.startsWith("shallow")){let h=f.slice(-41).trim();h.length!==40&&c(new Ut(h)),i.push(h)}else if(f.startsWith("unshallow")){let h=f.slice(-41).trim();h.length!==40&&c(new Ut(h)),o.push(h)}else if(f.startsWith("ACK")){let[,h,p]=f.split(" ");a.push({oid:h,status:p}),p||(d=!0)}else f.startsWith("NAK")?(s=!0,d=!0):(d=!0,s=!0);d&&(t.error?c(t.error):l({shallows:i,unshallows:o,acks:a,nak:s,packfile:r,progress:n}))}).finally(()=>{d||(t.error?c(t.error):l({shallows:i,unshallows:o,acks:a,nak:s,packfile:r,progress:n}))})})}function e_({capabilities:t=[],wants:e=[],haves:r=[],shallows:n=[],depth:i=null,since:o=null,exclude:a=[]}){let s=[];e=[...new Set(e)];let d=` ${t.join(" ")}`;for(let l of e)s.push(se.encode(`want ${l}${d}
`)),d="";for(let l of n)s.push(se.encode(`shallow ${l}
`));i!==null&&s.push(se.encode(`deepen ${i}
`)),o!==null&&s.push(se.encode(`deepen-since ${Math.floor(o.valueOf()/1e3)}
`));for(let l of a)s.push(se.encode(`deepen-not ${l}
`));s.push(se.flush());for(let l of r)s.push(se.encode(`have ${l}
`));return s.push(se.encode(`done
`)),s}async function xc({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:d,ref:l,remoteRef:c,remote:u,url:f,corsProxy:h,depth:p=null,since:m=null,exclude:y=[],relative:g=!1,tags:v=!1,singleBranch:_=!1,headers:T={},prune:k=!1,pruneTags:A=!1}){let b=l||await Zt({fs:t,gitdir:d,test:!0}),x=await ce.get({fs:t,gitdir:d}),w=u||b&&await x.get(`branch.${b}.remote`)||"origin",E=f||await x.get(`remote.${w}.url`);if(typeof E>"u")throw new Oe("remote OR url");let C=c||b&&await x.get(`branch.${b}.merge`)||l||"HEAD";h===void 0&&(h=await x.get("http.corsProxy"));let I=on.getRemoteHelperFor({url:E}),B=await I.discover({http:r,onAuth:yo({config:x,onAuth:o}),onAuthSuccess:a,onAuthFailure:yo({config:x,onAuth:s}),corsProxy:h,service:"git-upload-pack",url:E,headers:T,protocolVersion:1}),L=B.auth,z=B.refs;if(z.size===0)return{defaultBranch:null,fetchHead:null,fetchHeadDescription:null};if(p!==null&&!B.capabilities.has("shallow"))throw new Dt("shallow","depth");if(m!==null&&!B.capabilities.has("deepen-since"))throw new Dt("deepen-since","since");if(y.length>0&&!B.capabilities.has("deepen-not"))throw new Dt("deepen-not","exclude");if(g===!0&&!B.capabilities.has("deepen-relative"))throw new Dt("deepen-relative","relative");let{oid:N,fullref:P}=F.resolveAgainstMap({ref:C,map:z});for(let J of z.keys())J===P||J==="HEAD"||J.startsWith("refs/heads/")||v&&J.startsWith("refs/tags/")||z.delete(J);let M=Zp([...B.capabilities],["multi_ack_detailed","no-done","side-band-64k","ofs-delta",`agent=${So.agent}`]);g&&M.push("deepen-relative");let U=_?[N]:z.values(),fe=_?[b]:await F.listRefs({fs:t,gitdir:d,filepath:"refs"}),X=[];for(let J of fe)try{J=await F.expand({fs:t,gitdir:d,ref:J});let ve=await F.resolve({fs:t,gitdir:d,ref:J});await pp({fs:t,cache:e,gitdir:d,oid:ve})&&X.push(ve)}catch{}X=[...new Set(X)];let re=await qt.read({fs:t,gitdir:d}),Z=B.capabilities.has("shallow")?[...re]:[],Fe=e_({capabilities:M,wants:U,haves:X,shallows:Z,depth:p,since:m,exclude:y}),le=Buffer.from(await wo(Fe)),be=await I.connect({http:r,onProgress:n,corsProxy:h,service:"git-upload-pack",url:E,auth:L,body:[le],headers:T}),ne=await Q1(be.body);be.headers&&(ne.headers=be.headers);for(let J of ne.shallows)if(!re.has(J))try{let{object:ve}=await ie({fs:t,cache:e,gitdir:d,oid:J}),Ge=new Pe(ve),nt=await Promise.all(Ge.headers().parent.map(fn=>pp({fs:t,cache:e,gitdir:d,oid:fn})));nt.length===0||nt.every(fn=>fn)||re.add(J)}catch{re.add(J)}for(let J of ne.unshallows)re.delete(J);if(await qt.write({fs:t,gitdir:d,oids:re}),_){let J=new Map([[P,N]]),ve=new Map,Ge=10,nt=P;for(;Ge--;){let Ea=B.symrefs.get(nt);if(Ea===void 0)break;ve.set(nt,Ea),nt=Ea}let _a=z.get(nt);_a&&J.set(nt,_a);let{pruned:fn}=await F.updateRemoteRefs({fs:t,gitdir:d,remote:w,refs:J,symrefs:ve,tags:v,prune:k});k&&(ne.pruned=fn)}else{let{pruned:J}=await F.updateRemoteRefs({fs:t,gitdir:d,remote:w,refs:z,symrefs:B.symrefs,tags:v,prune:k,pruneTags:A});k&&(ne.pruned=J)}if(ne.HEAD=B.symrefs.get("HEAD"),ne.HEAD===void 0){let{oid:J}=F.resolveAgainstMap({ref:"HEAD",map:z});for(let[ve,Ge]of z.entries())if(ve!=="HEAD"&&Ge===J){ne.HEAD=ve;break}}let Yt=P.startsWith("refs/tags")?"tag":"branch";if(ne.FETCH_HEAD={oid:N,description:`${Yt} '${fr(P)}' of ${E}`},n||i){let J=Vp(ne.progress);li(J,async ve=>{if(i&&await i(ve),n){let Ge=ve.match(/([^:]*).*\((\d+?)\/(\d+?)\)/);Ge&&await n({phase:Ge[1].trim(),loaded:parseInt(Ge[2],10),total:parseInt(Ge[3],10)})}})}let tt=Buffer.from(await wo(ne.packfile));if(be.body.error)throw be.body.error;let rt=tt.slice(-20).toString("hex"),un={defaultBranch:ne.HEAD,fetchHead:ne.FETCH_HEAD.oid,fetchHeadDescription:ne.FETCH_HEAD.description};if(ne.headers&&(un.headers=ne.headers),k&&(un.pruned=ne.pruned),rt!==""&&!Y1(tt)){un.packfile=`objects/pack/pack-${rt}.pack`;let J=O(d,un.packfile);await t.write(J,tt);let ve=nt=>ie({fs:t,cache:e,gitdir:d,oid:nt}),Ge=await Un.fromPack({pack:tt,getExternalRefDelta:ve,onProgress:n});await t.write(J.replace(/\.pack$/,".idx"),await Ge.toBuffer())}return un}async function Kp({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:O(r,".git"),defaultBranch:i="master"}){if(await t.exists(n+"/config"))return;let o=["hooks","info","objects/info","objects/pack","refs/heads","refs/tags"];o=o.map(a=>n+"/"+a);for(let a of o)await t.mkdir(a);await t.write(n+"/config",`[core]
	repositoryformatversion = 0
	filemode = false
	bare = ${e}
`+(e?"":`	logallrefupdates = true
`)+`	symlinks = false
	ignorecase = true
`),await t.write(n+"/HEAD",`ref: refs/heads/${i}
`)}async function t_({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,onPostCheckout:d,dir:l,gitdir:c,url:u,corsProxy:f,ref:h,remote:p,depth:m,since:y,exclude:g,relative:v,singleBranch:_,noCheckout:T,noTags:k,headers:A,nonBlocking:b,batchSize:x=100}){try{if(await Kp({fs:t,gitdir:c}),await Up({fs:t,gitdir:c,remote:p,url:u,force:!1}),f){let C=await ce.get({fs:t,gitdir:c});await C.set("http.corsProxy",f),await ce.save({fs:t,gitdir:c,config:C})}let{defaultBranch:w,fetchHead:E}=await xc({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:c,ref:h,remote:p,corsProxy:f,depth:m,since:y,exclude:g,relative:v,singleBranch:_,headers:A,tags:!k});if(E===null)return;h=h||w,h=h.replace("refs/heads/",""),await vc({fs:t,cache:e,onProgress:n,onPostCheckout:d,dir:l,gitdir:c,ref:h,remote:p,noCheckout:T,nonBlocking:b,batchSize:x})}catch(w){throw await t.rmdir(c,{recursive:!0,maxRetries:10}).catch(()=>{}),w}}async function Xp({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPostCheckout:s,dir:d,gitdir:l=O(d,".git"),url:c,corsProxy:u=void 0,ref:f=void 0,remote:h="origin",depth:p=void 0,since:m=void 0,exclude:y=[],relative:g=!1,singleBranch:v=!1,noCheckout:_=!1,noTags:T=!1,headers:k={},cache:A={},nonBlocking:b=!1,batchSize:x=100}){try{S("fs",t),S("http",e),S("gitdir",l),_||S("dir",d),S("url",c);let w=new D(t),E=await H({fsp:w,dotgit:l});return await t_({fs:w,cache:A,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPostCheckout:s,dir:d,gitdir:E,url:c,corsProxy:u,ref:f,remote:h,depth:p,since:m,exclude:y,relative:g,singleBranch:v,noCheckout:_,noTags:T,headers:k,nonBlocking:b,batchSize:x})}catch(w){throw w.caller="git.clone",w}}async function di({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),message:i,author:o,committer:a,signingKey:s,amend:d=!1,dryRun:l=!1,noUpdateBranch:c=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p,cache:m={}}){try{S("fs",t),d||S("message",i),s&&S("onSign",e);let y=new D(t),g=await H({fsp:y,dotgit:n});return await ai({fs:y,cache:m,onSign:e,gitdir:g,message:i,author:o,committer:a,signingKey:s,amend:d,dryRun:l,noUpdateBranch:c,disallowEmpty:u,ref:f,parent:h,tree:p})}catch(y){throw y.caller="git.commit",y}}async function Ao({fs:t,dir:e,gitdir:r=O(e,".git"),fullname:n=!1,test:i=!1}){try{S("fs",t),S("gitdir",r);let o=new D(t),a=await H({fsp:o,dotgit:r});return await Zt({fs:o,gitdir:a,fullname:n,test:i})}catch(o){throw o.caller="git.currentBranch",o}}async function r_({fs:t,gitdir:e,ref:r}){if(r=r.startsWith("refs/heads/")?r:`refs/heads/${r}`,!await F.exists({fs:t,gitdir:e,ref:r}))throw new Q(r);let i=await F.expand({fs:t,gitdir:e,ref:r}),o=await Zt({fs:t,gitdir:e,fullname:!0});if(i===o){let d=await F.resolve({fs:t,gitdir:e,ref:i});await F.writeRef({fs:t,gitdir:e,ref:"HEAD",value:d})}await F.deleteRef({fs:t,gitdir:e,ref:i});let a=fr(r),s=await ce.get({fs:t,gitdir:e});await s.deleteSection("branch",a),await ce.save({fs:t,gitdir:e,config:s})}async function ui({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n}){try{S("fs",t),S("ref",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await r_({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteBranch",i}}async function Io({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n}){try{S("fs",t),S("ref",n);let i=new D(t),o=await H({fsp:i,dotgit:r});await F.deleteRef({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteRef",i}}async function n_({fs:t,gitdir:e,remote:r}){let n=await ce.get({fs:t,gitdir:e});await n.deleteSection("remote",r),await ce.save({fs:t,gitdir:e,config:n})}async function Ro({fs:t,dir:e,gitdir:r=O(e,".git"),remote:n}){try{S("fs",t),S("remote",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await n_({fs:i,gitdir:o,remote:n})}catch(i){throw i.caller="git.deleteRemote",i}}async function i_({fs:t,gitdir:e,ref:r}){r=r.startsWith("refs/tags/")?r:`refs/tags/${r}`,await F.deleteRef({fs:t,gitdir:e,ref:r})}async function Yp({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n}){try{S("fs",t),S("ref",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await i_({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteTag",i}}async function o_({fs:t,gitdir:e,oid:r}){let n=r.slice(0,2);return(await t.readdir(`${e}/objects/${n}`)).map(o=>`${n}${o}`).filter(o=>o.startsWith(r))}async function a_({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i}){let o=[],a=await t.readdir(O(r,"objects/pack"));a=a.filter(s=>s.endsWith(".idx"));for(let s of a){let d=`${r}/objects/pack/${s}`,l=await bc({fs:t,cache:e,filename:d,getExternalRefDelta:i});if(l.error)throw new G(l.error);for(let c of l.offsets.keys())c.startsWith(n)&&o.push(c)}return o}async function s_({fs:t,cache:e,gitdir:r,oid:n}){let i=s=>ie({fs:t,cache:e,gitdir:r,oid:s}),o=await o_({fs:t,gitdir:r,oid:n}),a=await a_({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i});for(let s of a)o.indexOf(s)===-1&&o.push(s);if(o.length===1)return o[0];throw o.length>1?new Gn("oids",n,o):new Q(`an object matching "${n}"`)}async function Jp({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await s_({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.expandOid",o}}async function Qp({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n}){try{S("fs",t),S("gitdir",r),S("ref",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await F.expand({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.expandRef",i}}async function _c({fs:t,cache:e,gitdir:r,oids:n}){let i={},o=n.length,a=new Set,s=new Map,d=await qt.read({fs:t,gitdir:r}),l=async f=>{if(s.has(f))return s.get(f);let{object:h,type:p}=await ie({fs:t,cache:e,gitdir:r,oid:f});if(p!=="commit")throw new ke(f,p,"commit");let m=Pe.from(h),{parent:y}=m.parseHeaders(),g=d.has(f)?[]:y;return s.set(f,g),g},c=n.map((f,h)=>({index:h,oid:f}));for(;c.length;){for(let{oid:h,index:p}of c)await l(h),i[h]||(i[h]=new Set),i[h].add(p),i[h].size===o&&a.add(h);let f=new Map;for(let{oid:h,index:p}of c)if(!a.has(h))for(let m of await l(h))(!i[m]||!i[m].has(p))&&f.set(m+":"+p,{oid:m,index:p});c=Array.from(f.values())}if(a.size<2)return[...a];let u=new Set;for(let f of a){let h=[...await l(f)],p=new Set;for(;h.length;){let m=h.pop();p.has(m)||(p.add(m),a.has(m)?u.add(m):h.push(...await l(m)))}}return[...a].filter(f=>!u.has(f))}async function em({fs:t,cache:e,dir:r,gitdir:n,ours:i,theirs:o,fastForward:a=!0,fastForwardOnly:s=!1,dryRun:d=!1,noUpdateBranch:l=!1,abortOnConflict:c=!0,message:u,author:f,committer:h,signingKey:p,onSign:m,mergeDriver:y,allowUnrelatedHistories:g=!1}){i===void 0&&(i=await Zt({fs:t,gitdir:n,fullname:!0})),i=await F.expand({fs:t,gitdir:n,ref:i}),o=await F.expand({fs:t,gitdir:n,ref:o});let v=await F.resolve({fs:t,gitdir:n,ref:i}),_=await F.resolve({fs:t,gitdir:n,ref:o}),T=await _c({fs:t,cache:e,gitdir:n,oids:[v,_]});if(T.length!==1)if(T.length===0&&g)T.push("4b825dc642cb6eb9a060e54bf8d69288fbee4904");else throw new Qr;let k=T[0];if(k===_)return{oid:v,alreadyMerged:!0};if(a&&k===v)return!d&&!l&&await F.writeRef({fs:t,gitdir:n,ref:i,value:_}),{oid:_,fastForward:!0};{if(s)throw new Kn;let A=await de.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async x=>zp({fs:t,cache:e,dir:r,gitdir:n,index:x,ourOid:v,theirOid:_,baseOid:k,ourName:fr(i),baseName:"base",theirName:fr(o),dryRun:d,abortOnConflict:c,mergeDriver:y}));if(A instanceof gr)throw A;return u||(u=`Merge branch '${fr(o)}' into ${fr(i)}`),{oid:await ai({fs:t,cache:e,gitdir:n,message:u,ref:i,tree:A,parent:[v,_],author:f,committer:h,signingKey:p,onSign:m,dryRun:d,noUpdateBranch:l}),tree:A,mergeCommit:!0}}}async function tm({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,dir:d,gitdir:l,ref:c,url:u,remote:f,remoteRef:h,prune:p,pruneTags:m,fastForward:y,fastForwardOnly:g,corsProxy:v,singleBranch:_,headers:T,author:k,committer:A,signingKey:b}){try{if(!c){let E=await Zt({fs:t,gitdir:l});if(!E)throw new Oe("ref");c=E}let{fetchHead:x,fetchHeadDescription:w}=await xc({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:l,corsProxy:v,ref:c,url:u,remote:f,remoteRef:h,singleBranch:_,headers:T,prune:p,pruneTags:m});await em({fs:t,cache:e,gitdir:l,ours:c,theirs:x,fastForward:y,fastForwardOnly:g,message:`Merge ${w}`,author:k,committer:A,signingKey:b,dryRun:!1,noUpdateBranch:!1}),await vc({fs:t,cache:e,onProgress:n,dir:d,gitdir:l,ref:c,remote:f,noCheckout:!1})}catch(x){throw x.caller="git.pull",x}}async function rm({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:d=O(s,".git"),ref:l,url:c,remote:u,remoteRef:f,corsProxy:h,singleBranch:p,headers:m={},cache:y={}}){try{S("fs",t),S("http",e),S("gitdir",d);let g={name:"",email:"",timestamp:Date.now(),timezoneOffset:0},v=new D(t),_=await H({fsp:v,dotgit:d});return await tm({fs:v,cache:y,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:_,ref:l,url:c,remote:u,remoteRef:f,fastForwardOnly:!0,corsProxy:h,singleBranch:p,headers:m,author:g,committer:g})}catch(g){throw g.caller="git.fastForward",g}}async function nm({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:d=O(s,".git"),ref:l,remote:c,remoteRef:u,url:f,corsProxy:h,depth:p=null,since:m=null,exclude:y=[],relative:g=!1,tags:v=!1,singleBranch:_=!1,headers:T={},prune:k=!1,pruneTags:A=!1,cache:b={}}){try{S("fs",t),S("http",e),S("gitdir",d);let x=new D(t),w=await H({fsp:x,dotgit:d});return await xc({fs:x,cache:b,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,gitdir:w,ref:l,remote:c,remoteRef:u,url:f,corsProxy:h,depth:p,since:m,exclude:y,relative:g,tags:v,singleBranch:_,headers:T,prune:k,pruneTags:A})}catch(x){throw x.caller="git.fetch",x}}async function im({fs:t,dir:e,gitdir:r=O(e,".git"),oids:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("oids",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await _c({fs:o,cache:i,gitdir:a,oids:n})}catch(o){throw o.caller="git.findMergeBase",o}}async function om({fs:t,filepath:e}){if(await t.exists(O(e,".git")))return e;{let r=mr(e);if(r===e)throw new Q(`git root for ${e}`);return om({fs:t,filepath:r})}}async function am({fs:t,filepath:e}){try{return S("fs",t),S("filepath",e),await om({fs:new D(t),filepath:e})}catch(r){throw r.caller="git.findRoot",r}}async function fi({fs:t,dir:e,gitdir:r=O(e,".git"),path:n}){try{S("fs",t),S("gitdir",r),S("path",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await ni({fs:i,gitdir:o,path:n})}catch(i){throw i.caller="git.getConfig",i}}async function c_({fs:t,gitdir:e,path:r}){return(await ce.get({fs:t,gitdir:e})).getall(r)}async function sm({fs:t,dir:e,gitdir:r=O(e,".git"),path:n}){try{S("fs",t),S("gitdir",r),S("path",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await c_({fs:i,gitdir:o,path:n})}catch(i){throw i.caller="git.getConfigAll",i}}function mp(t,e,r){let n=e.split("/"),i=n.pop();if(i==="__proto__"||n.includes("__proto__"))return;let o=t;for(let a of n)Object.prototype.hasOwnProperty.call(o,a)||(o[a]={}),o=o[a];o[i]=r}async function cm({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1}){try{S("http",t),S("url",o);let l=await on.getRemoteHelperFor({url:o}).discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:1}),c={capabilities:[...l.capabilities]};for(let[u,f]of l.refs)mp(c,u,f);for(let[u,f]of l.symrefs)mp(c,u,f);return c}catch(d){throw d.caller="git.getRemoteInfo",d}}function lm(t,e,r,n){let i=[];for(let[o,a]of t.refs){if(e&&!o.startsWith(e))continue;if(o.endsWith("^{}")){if(n){let d=o.replace("^{}",""),l=i[i.length-1],c=(l==null?void 0:l.ref)===d?l:i.find(u=>u.ref===d);c!==void 0&&(c.peeled=a)}continue}let s={ref:o,oid:a};r&&t.symrefs.has(o)&&(s.target=t.symrefs.get(o)),i.push(s)}return i}async function dm({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1,protocolVersion:d=2}){try{S("http",t),S("url",o);let c=await on.getRemoteHelperFor({url:o}).discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:d});if(c.protocolVersion===2)return{protocolVersion:c.protocolVersion,capabilities:c.capabilities2};let u={};for(let f of c.capabilities){let[h,p]=f.split("=");p?u[h]=p:u[h]=!0}return{protocolVersion:1,capabilities:u,refs:lm(c,void 0,!0,!0)}}catch(l){throw l.caller="git.getRemoteInfo2",l}}async function l_({type:t,object:e,format:r="content",oid:n=void 0}){return r!=="deflated"&&(r!=="wrapped"&&(e=Gt.wrap({type:t,object:e})),n=await yt(e)),{oid:n,object:e}}async function um({object:t}){try{S("object",t),typeof t=="string"?t=Buffer.from(t,"utf8"):t instanceof Uint8Array||(t=new Uint8Array(t));let e="blob",{oid:r,object:n}=await l_({type:e,format:"content",object:t});return{oid:r,type:e,object:n,format:"wrapped"}}catch(e){throw e.caller="git.hashBlob",e}}async function d_({fs:t,cache:e,onProgress:r,dir:n,gitdir:i,filepath:o}){try{o=O(n,o);let a=await t.read(o),s=l=>ie({fs:t,cache:e,gitdir:i,oid:l}),d=await Un.fromPack({pack:a,getExternalRefDelta:s,onProgress:r});return await t.write(o.replace(/\.pack$/,".idx"),await d.toBuffer()),{oids:[...d.hashes]}}catch(a){throw a.caller="git.indexPack",a}}async function fm({fs:t,onProgress:e,dir:r,gitdir:n=O(r,".git"),filepath:i,cache:o={}}){try{S("fs",t),S("dir",r),S("gitdir",r),S("filepath",i);let a=new D(t),s=await H({fsp:a,dotgit:n});return await d_({fs:a,cache:o,onProgress:e,dir:r,gitdir:s,filepath:i})}catch(a){throw a.caller="git.indexPack",a}}async function Oo({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:O(r,".git"),defaultBranch:i="master"}){try{S("fs",t),S("gitdir",n),e||S("dir",r);let o=new D(t),a=await H({fsp:o,dotgit:n});return await Kp({fs:o,bare:e,dir:r,gitdir:a,defaultBranch:i})}catch(o){throw o.caller="git.init",o}}async function hm({fs:t,cache:e,gitdir:r,oid:n,ancestor:i,depth:o}){let a=await qt.read({fs:t,gitdir:r});if(!n)throw new Oe("oid");if(!i)throw new Oe("ancestor");if(n===i)return!1;let s=[n],d=new Set,l=0;for(;s.length;){if(l++===o)throw new Yn(o);let c=s.shift(),{type:u,object:f}=await ie({fs:t,cache:e,gitdir:r,oid:c});if(u!=="commit")throw new ke(c,u,"commit");let h=Pe.from(f).parse();for(let p of h.parent)if(p===i)return!0;if(!a.has(c))for(let p of h.parent)d.has(p)||(s.push(p),d.add(p))}return!1}async function pm({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,ancestor:i,depth:o=-1,cache:a={}}){try{S("fs",t),S("gitdir",r),S("oid",n),S("ancestor",i);let s=new D(t),d=await H({fsp:s,dotgit:r});return await hm({fs:s,cache:a,gitdir:d,oid:n,ancestor:i,depth:o})}catch(s){throw s.caller="git.isDescendent",s}}async function Bo({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n}){try{S("fs",t),S("dir",e),S("gitdir",r),S("filepath",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return jt.isIgnored({fs:i,dir:e,gitdir:o,filepath:n})}catch(i){throw i.caller="git.isIgnored",i}}async function hi({fs:t,dir:e,gitdir:r=O(e,".git"),remote:n}){try{S("fs",t),S("gitdir",r);let i=new D(t),o=await H({fsp:i,dotgit:r});return F.listBranches({fs:i,gitdir:o,remote:n})}catch(i){throw i.caller="git.listBranches",i}}async function u_({fs:t,gitdir:e,ref:r,cache:n}){if(r){let i=await F.resolve({gitdir:e,fs:t,ref:r}),o=[];return await mm({fs:t,cache:n,gitdir:e,oid:i,filenames:o,prefix:""}),o}else return de.acquire({fs:t,gitdir:e,cache:n},async function(i){return i.entries.map(o=>o.path)})}async function mm({fs:t,cache:e,gitdir:r,oid:n,filenames:i,prefix:o}){let{tree:a}=await sn({fs:t,cache:e,gitdir:r,oid:n});for(let s of a)s.type==="tree"?await mm({fs:t,cache:e,gitdir:r,oid:s.oid,filenames:i,prefix:O(o,s.path)}):i.push(O(o,s.path))}async function Po({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,cache:i={}}){try{S("fs",t),S("gitdir",r);let o=new D(t),a=await H({fsp:o,dotgit:r});return await u_({fs:o,cache:i,gitdir:a,ref:n})}catch(o){throw o.caller="git.listFiles",o}}async function f_({fs:t,cache:e,gitdir:r,ref:n}){let i;try{i=await F.resolve({gitdir:r,fs:t,ref:n})}catch(s){if(s instanceof Q)return[]}return(await sn({fs:t,cache:e,gitdir:r,oid:i})).tree.map(s=>({target:s.path,note:s.oid}))}async function gm({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n="refs/notes/commits",cache:i={}}){try{S("fs",t),S("gitdir",r),S("ref",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await f_({fs:o,cache:i,gitdir:a,ref:n})}catch(o){throw o.caller="git.listNotes",o}}async function wm({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n}){try{S("fs",t),S("gitdir",r);let i=new D(t),o=await H({fsp:i,dotgit:r});return F.listRefs({fs:i,gitdir:o,filepath:n})}catch(i){throw i.caller="git.listRefs",i}}async function h_({fs:t,gitdir:e}){let r=await ce.get({fs:t,gitdir:e}),n=await r.getSubsections("remote");return Promise.all(n.map(async o=>{let a=await r.get(`remote.${o}.url`);return{remote:o,url:a}}))}async function No({fs:t,dir:e,gitdir:r=O(e,".git")}){try{S("fs",t),S("gitdir",r);let n=new D(t),i=await H({fsp:n,dotgit:r});return await h_({fs:n,gitdir:i})}catch(n){throw n.caller="git.listRemotes",n}}async function p_(t){let e=se.streamReader(t),r=[],n;for(;n=await e(),n!==!0;){if(n===null)continue;n=n.toString("utf8").replace(/\n$/,"");let[i,o,...a]=n.split(" "),s={ref:o,oid:i};for(let d of a){let[l,c]=d.split(":");l==="symref-target"?s.target=c:l==="peeled"&&(s.peeled=c)}r.push(s)}return r}async function m_({prefix:t,symrefs:e,peelTags:r}){let n=[];return n.push(se.encode(`command=ls-refs
`)),n.push(se.encode(`agent=${So.agent}
`)),(r||e||t)&&n.push(se.delim()),r&&n.push(se.encode("peel")),e&&n.push(se.encode("symrefs")),t&&n.push(se.encode(`ref-prefix ${t}`)),n.push(se.flush()),n}async function ym({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1,protocolVersion:d=2,prefix:l,symrefs:c,peelTags:u}){try{S("http",t),S("url",o);let f=await nn.discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:d});if(f.protocolVersion===1)return lm(f,l,c,u);let h=await m_({prefix:l,symrefs:c,peelTags:u}),p=await nn.connect({http:t,auth:f.auth,headers:a,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,body:h});return p_(p.body)}catch(f){throw f.caller="git.listServerRefs",f}}async function $o({fs:t,dir:e,gitdir:r=O(e,".git")}){try{S("fs",t),S("gitdir",r);let n=new D(t),i=await H({fsp:n,dotgit:r});return F.listTags({fs:n,gitdir:i})}catch(n){throw n.caller="git.listTags",n}}function g_(t,e){return t.committer.timestamp-e.committer.timestamp}var w_="e69de29bb2d1d6434b8b29ae775ad8c2e48c5391";async function gp({fs:t,cache:e,gitdir:r,oid:n,fileId:i}){if(i===w_)return;let o=n,a,s=await rn({fs:t,cache:e,gitdir:r,oid:n}),d=s.tree;return i===s.oid?a=s.path:(a=await bm({fs:t,cache:e,gitdir:r,tree:d,fileId:i,oid:o}),Array.isArray(a)&&(a.length===0?a=void 0:a.length===1&&(a=a[0]))),a}async function bm({fs:t,cache:e,gitdir:r,tree:n,fileId:i,oid:o,filepaths:a=[],parentPath:s=""}){let d=n.entries().map(function(l){let c;return l.oid===i?(c=O(s,l.path),a.push(c)):l.type==="tree"&&(c=ie({fs:t,cache:e,gitdir:r,oid:l.oid}).then(function({object:u}){return bm({fs:t,cache:e,gitdir:r,tree:Be.from(u),fileId:i,oid:o,filepaths:a,parentPath:O(s,l.path)})})),c});return await Promise.all(d),a}async function y_({fs:t,cache:e,gitdir:r,filepath:n,ref:i,depth:o,since:a,force:s,follow:d,includeChanges:l}){let c=typeof a>"u"?void 0:Math.floor(a.valueOf()/1e3),u=[],f=await qt.read({fs:t,gitdir:r}),h=await F.resolve({fs:t,gitdir:r,ref:i}),p=[await wt({fs:t,cache:e,gitdir:r,oid:h})],m,y,g,v;function _(T){v&&n&&u.push(T)}for(;p.length>0;){let T=p.pop();if(c!==void 0&&T.commit.committer.timestamp<=c)break;if(n){let k;try{k=await Lp({fs:t,cache:e,gitdir:r,oid:T.commit.tree,filepath:n}),g&&(m!==k.oid||y!==k.mode)&&u.push(g),m=k.oid,y=k.mode,g=T,v=!0}catch(A){if(A instanceof Q){let b=d&&m;if(b&&(b=await gp({fs:t,cache:e,gitdir:r,oid:T.commit.tree,fileId:m}),b))if(Array.isArray(b)){if(g){let x=await gp({fs:t,cache:e,gitdir:r,oid:g.commit.tree,fileId:m});if(Array.isArray(x))if(b=b.filter(w=>x.indexOf(w)===-1),b.length===1)b=b[0],n=b,g&&u.push(g);else{b=!1,g&&u.push(g);break}}}else n=b,g&&u.push(g);if(!b){if(v&&m&&(u.push(g),!s))break;if(!s&&!d)throw A}g=T,v=!1}else throw A}}else u.push(T);if(o!==void 0&&u.length===o){_(T);break}if(!f.has(T.oid))for(let k of T.commit.parent){let A=await wt({fs:t,cache:e,gitdir:r,oid:k});p.map(b=>b.oid).includes(A.oid)||p.push(A)}p.length===0&&_(T),p.sort((k,A)=>g_(k.commit,A.commit))}if(l)for(let T of u)T.commit.changes=await b_({fs:t,cache:e,gitdir:r,commit:T,shallow:f.has(T.oid)});return u}async function b_({fs:t,cache:e,gitdir:r,commit:n,shallow:i}){let o=i||!n.commit.parent[0]?"4b825dc642cb6eb9a060e54bf8d69288fbee4904":n.commit.parent[0];return St({fs:t,cache:e,gitdir:r,trees:[ye({ref:n.oid}),ye({ref:o})],map:async(a,[s,d])=>{let[l,c]=await Promise.all([s&&s.type(),d&&d.type()]);if(l==="tree")return c&&c!=="tree"?[null,await d.oid(),a]:void 0;if(c==="tree")return l?[await s.oid(),null,a]:void 0;let[u,f]=await Promise.all([s?s.oid():null,d?d.oid():null]);if(u!==f)return[u,f,a]}})}async function Fo({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,ref:i="HEAD",depth:o,since:a,force:s,follow:d,includeChanges:l=!1,cache:c={}}){try{S("fs",t),S("gitdir",r),S("ref",i);let u=new D(t),f=await H({fsp:u,dotgit:r});return await y_({fs:u,cache:c,gitdir:f,filepath:n,ref:i,depth:o,since:a,force:s,follow:d,includeChanges:l})}catch(u){throw u.caller="git.log",u}}async function vm({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),ours:i,theirs:o,fastForward:a=!0,fastForwardOnly:s=!1,dryRun:d=!1,noUpdateBranch:l=!1,abortOnConflict:c=!0,message:u,author:f,committer:h,signingKey:p,cache:m={},mergeDriver:y,allowUnrelatedHistories:g=!1}){try{S("fs",t),p&&S("onSign",e);let v=new D(t),_=await H({fsp:v,dotgit:n}),T=await Wt({fs:v,gitdir:_,author:f});if(!T&&(!s||!a))throw new _e("author");let k=await br({fs:v,gitdir:_,author:T,committer:h});if(!k&&(!s||!a))throw new _e("committer");return await em({fs:v,cache:m,dir:r,gitdir:_,ours:i,theirs:o,fastForward:a,fastForwardOnly:s,dryRun:d,noUpdateBranch:l,abortOnConflict:c,message:u,author:T,committer:k,signingKey:p,onSign:e,mergeDriver:y,allowUnrelatedHistories:g})}catch(v){throw v.caller="git.merge",v}}var v_={commit:16,tree:32,blob:48,tag:64,ofs_delta:96,ref_delta:112};async function xm({fs:t,cache:e,dir:r,gitdir:n=O(r,".git"),oids:i}){let o=new yc.default,a=[];function s(c,u){let f=Buffer.from(c,u);a.push(f),o.update(f)}async function d({stype:c,object:u}){let f=v_[c],h=u.length,p=h>15?128:0,m=h&15;h=h>>>4;let y=(p|f|m).toString(16);for(s(y,"hex");p;)p=h>127?128:0,y=p|h&127,s(wc(2,y),"hex"),h=h>>>7;s(Buffer.from(await Pp(u)))}s("PACK"),s("00000002","hex"),s(wc(8,i.length),"hex");for(let c of i){let{type:u,object:f}=await ie({fs:t,cache:e,gitdir:n,oid:c});await d({write:s,object:f,stype:u})}let l=o.digest();return a.push(l),a}async function x_({fs:t,cache:e,gitdir:r,oids:n,write:i}){let o=await xm({fs:t,cache:e,gitdir:r,oids:n}),a=Buffer.from(await wo(o)),d=`pack-${a.slice(-20).toString("hex")}.pack`;return i?(await t.write(O(r,`objects/pack/${d}`),a),{filename:d}):{filename:d,packfile:new Uint8Array(a)}}async function _m({fs:t,dir:e,gitdir:r=O(e,".git"),oids:n,write:i=!1,cache:o={}}){try{S("fs",t),S("gitdir",r),S("oids",n);let a=new D(t),s=await H({fsp:a,dotgit:r});return await x_({fs:a,cache:o,gitdir:s,oids:n,write:i})}catch(a){throw a.caller="git.packObjects",a}}async function Mo({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:d=O(s,".git"),ref:l,url:c,remote:u,remoteRef:f,prune:h=!1,pruneTags:p=!1,fastForward:m=!0,fastForwardOnly:y=!1,corsProxy:g,singleBranch:v,headers:_={},author:T,committer:k,signingKey:A,cache:b={}}){try{S("fs",t),S("gitdir",d);let x=new D(t),w=await H({fsp:x,dotgit:d}),E=await Wt({fs:x,gitdir:w,author:T});if(!E)throw new _e("author");let C=await br({fs:x,gitdir:w,author:E,committer:k});if(!C)throw new _e("committer");return await tm({fs:x,cache:b,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:w,ref:l,url:c,remote:u,remoteRef:f,fastForward:m,fastForwardOnly:y,corsProxy:g,singleBranch:v,headers:_,author:E,committer:C,signingKey:A,prune:h,pruneTags:p})}catch(x){throw x.caller="git.pull",x}}async function __({fs:t,cache:e,dir:r,gitdir:n=O(r,".git"),start:i,finish:o}){let a=await qt.read({fs:t,gitdir:n}),s=new Set,d=new Set;for(let u of i)s.add(await F.resolve({fs:t,gitdir:n,ref:u}));for(let u of o)try{let f=await F.resolve({fs:t,gitdir:n,ref:u});d.add(f)}catch{}let l=new Set;async function c(u){l.add(u);let{type:f,object:h}=await ie({fs:t,cache:e,gitdir:n,oid:u});if(f==="tag"){let m=He.from(h).headers().object;return c(m)}if(f!=="commit")throw new ke(u,f,"commit");if(!a.has(u)){let m=Pe.from(h).headers().parent;for(u of m)!d.has(u)&&!l.has(u)&&await c(u)}}for(let u of s)await c(u);return l}async function ic({fs:t,cache:e,dir:r,gitdir:n=O(r,".git"),oids:i}){let o=new Set;async function a(s){if(o.has(s))return;o.add(s);let{type:d,object:l}=await ie({fs:t,cache:e,gitdir:n,oid:s});if(d==="tag"){let u=He.from(l).headers().object;await a(u)}else if(d==="commit"){let u=Pe.from(l).headers().tree;await a(u)}else if(d==="tree"){let c=Be.from(l);for(let u of c)u.type==="blob"&&o.add(u.oid),u.type==="tree"&&await a(u.oid)}}for(let s of i)await a(s);return o}async function E_(t){let e={},r="",n=se.streamReader(t),i=await n();for(;i!==!0;)i!==null&&(r+=i.toString("utf8")+`
`),i=await n();let o=r.toString("utf8").split(`
`);if(i=o.shift(),!i.startsWith("unpack "))throw new yr('unpack ok" or "unpack [error message]',i);e.ok=i==="unpack ok",e.ok||(e.error=i.slice(7)),e.refs={};for(let a of o){if(a.trim()==="")continue;let s=a.slice(0,2),d=a.slice(3),l=d.indexOf(" ");l===-1&&(l=d.length);let c=d.slice(0,l),u=d.slice(l+1);e.refs[c]={ok:s==="ok",error:u}}return e}async function k_({capabilities:t=[],triplets:e=[]}){let r=[],n=`\0 ${t.join(" ")}`;for(let i of e)r.push(se.encode(`${i.oldoid} ${i.oid} ${i.fullRef}${n}
`)),n="";return r.push(se.flush()),r}async function C_({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,onPrePush:d,gitdir:l,ref:c,remoteRef:u,remote:f,url:h,force:p=!1,delete:m=!1,corsProxy:y,headers:g={},signal:v}){let _=c||await Zt({fs:t,gitdir:l});if(typeof _>"u")throw new Oe("ref");let T=await ce.get({fs:t,gitdir:l});f=f||await T.get(`branch.${_}.pushRemote`)||await T.get("remote.pushDefault")||await T.get(`branch.${_}.remote`)||"origin";let k=h||await T.get(`remote.${f}.pushurl`)||await T.get(`remote.${f}.url`);if(typeof k>"u")throw new Oe("remote OR url");let A=u||await T.get(`branch.${_}.merge`);if(typeof k>"u")throw new Oe("remoteRef");y===void 0&&(y=await T.get("http.corsProxy"));let b=await F.expand({fs:t,gitdir:l,ref:_}),x=m?"0000000000000000000000000000000000000000":await F.resolve({fs:t,gitdir:l,ref:b}),w=on.getRemoteHelperFor({url:k}),E=await w.discover({http:r,onAuth:yo({config:T,onAuth:o}),onAuthSuccess:a,onAuthFailure:yo({config:T,onAuth:s}),corsProxy:y,service:"git-receive-pack",url:k,headers:g,protocolVersion:1,signal:v}),C=E.auth,I;if(!A)I=b;else try{I=await F.expandAgainstMap({ref:A,map:E.refs})}catch(Z){if(Z instanceof Q)I=A.startsWith("refs/")?A:`refs/heads/${A}`;else throw Z}let B=E.refs.get(I)||"0000000000000000000000000000000000000000";if(d&&!await d({remote:f,url:k,localRef:{ref:m?"(delete)":b,oid:x},remoteRef:{ref:I,oid:B}}))throw new tn;let L=!E.capabilities.has("no-thin"),z=new Set;if(!m){let Z=[...E.refs.values()],Fe=new Set;if(B!=="0000000000000000000000000000000000000000"){let le=[];try{le=await _c({fs:t,cache:e,gitdir:l,oids:[x,B]})}catch{le=[]}for(let be of le)Z.push(be);L&&(Fe=await ic({fs:t,cache:e,gitdir:l,oids:le}))}if(!Z.includes(x)){let le=await __({fs:t,cache:e,gitdir:l,start:[x],finish:Z});z=await ic({fs:t,cache:e,gitdir:l,oids:le})}if(L){try{let le=await F.resolve({fs:t,gitdir:l,ref:`refs/remotes/${f}/HEAD`,depth:2}),{oid:be}=await F.resolveAgainstMap({ref:le.replace(`refs/remotes/${f}/`,""),fullref:le,map:E.refs}),ne=[be];for(let Yt of await ic({fs:t,cache:e,gitdir:l,oids:ne}))Fe.add(Yt)}catch{}for(let le of Fe)z.delete(le)}if(x===B&&(p=!0),!p){if(b.startsWith("refs/tags")&&B!=="0000000000000000000000000000000000000000")throw new en("tag-exists");if(x!=="0000000000000000000000000000000000000000"&&B!=="0000000000000000000000000000000000000000"&&!await hm({fs:t,cache:e,gitdir:l,oid:x,ancestor:B,depth:-1}))throw new en("not-fast-forward")}}let N=Zp([...E.capabilities],["report-status","side-band-64k",`agent=${So.agent}`]),P=await k_({capabilities:N,triplets:[{oldoid:B,oid:x,fullRef:I}]}),M=m?[]:await xm({fs:t,cache:e,gitdir:l,oids:[...z]}),U=await w.connect({http:r,onProgress:n,corsProxy:y,service:"git-receive-pack",url:k,auth:C,headers:g,body:[...P,...M],signal:v}),{packfile:fe,progress:X}=await bo.demux(U.body);if(i){let Z=Vp(X);li(Z,async Fe=>{await i(Fe)})}let re=await E_(fe);if(U.headers&&(re.headers=U.headers),f&&re.ok&&re.refs[I].ok&&!b.startsWith("refs/tags")){let Z=`refs/remotes/${f}/${I.replace("refs/heads/","")}`;m?await F.deleteRef({fs:t,gitdir:l,ref:Z}):await F.writeRef({fs:t,gitdir:l,ref:Z,value:x})}if(re.ok&&Object.values(re.refs).every(Z=>Z.ok))return re;{let Z=Object.entries(re.refs).filter(([Fe,le])=>!le.ok).map(([Fe,le])=>`
  - ${Fe}: ${le.error}`).join("");throw new Xn(Z,re)}}async function Lo({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPrePush:s,dir:d,gitdir:l=O(d,".git"),ref:c,remoteRef:u,remote:f="origin",url:h,force:p=!1,delete:m=!1,corsProxy:y,headers:g={},cache:v={},signal:_}){try{S("fs",t),S("http",e),S("gitdir",l);let T=new D(t),k=await H({fsp:T,dotgit:l});return await C_({fs:T,cache:v,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPrePush:s,gitdir:k,ref:c,remoteRef:u,remote:f,url:h,force:p,delete:m,corsProxy:y,headers:g,signal:_})}catch(T){throw T.caller="git.push",T}}async function Em({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=He.from(o).parse().object,Em({fs:t,cache:e,gitdir:r,oid:n});if(i!=="blob")throw new ke(n,i,"blob");return{oid:n,blob:new Uint8Array(o)}}async function km({fs:t,cache:e,gitdir:r,oid:n,filepath:i=void 0}){return i!==void 0&&(n=await ko({fs:t,cache:e,gitdir:r,oid:n,filepath:i})),await Em({fs:t,cache:e,gitdir:r,oid:n})}async function Do({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,filepath:i,cache:o={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let a=new D(t),s=await H({fsp:a,dotgit:r});return await km({fs:a,cache:o,gitdir:s,oid:n,filepath:i})}catch(a){throw a.caller="git.readBlob",a}}async function Vt({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await wt({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.readCommit",o}}async function T_({fs:t,cache:e,gitdir:r,ref:n="refs/notes/commits",oid:i}){let o=await F.resolve({gitdir:r,fs:t,ref:n}),{blob:a}=await km({fs:t,cache:e,gitdir:r,oid:o,filepath:i});return a}async function Cm({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n="refs/notes/commits",oid:i,cache:o={}}){try{S("fs",t),S("gitdir",r),S("ref",n),S("oid",i);let a=new D(t),s=await H({fsp:a,dotgit:r});return await T_({fs:a,cache:o,gitdir:s,ref:n,oid:i})}catch(a){throw a.caller="git.readNote",a}}async function Tm({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,format:i="parsed",filepath:o=void 0,encoding:a=void 0,cache:s={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let d=new D(t),l=await H({fsp:d,dotgit:r});o!==void 0&&(n=await ko({fs:d,cache:s,gitdir:l,oid:n,filepath:o}));let u=await ie({fs:d,cache:s,gitdir:l,oid:n,format:i==="parsed"?"content":i});if(u.oid=n,i==="parsed")switch(u.format="parsed",u.type){case"commit":u.object=Pe.from(u.object).parse();break;case"tree":u.object=Be.from(u.object).entries();break;case"blob":a?u.object=u.object.toString(a):(u.object=new Uint8Array(u.object),u.format="content");break;case"tag":u.object=He.from(u.object).parse();break;default:throw new ke(u.oid,u.type,"blob|commit|tag|tree")}else(u.format==="deflated"||u.format==="wrapped")&&(u.type=u.format);return u}catch(d){throw d.caller="git.readObject",d}}async function S_({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ie({fs:t,cache:e,gitdir:r,oid:n,format:"content"});if(i!=="tag")throw new ke(n,i,"tag");let a=He.from(o);return{oid:n,tag:a.parse(),payload:a.payload()}}async function Ho({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await S_({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.readTag",o}}async function Uo({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,filepath:i=void 0,cache:o={}}){try{S("fs",t),S("gitdir",r),S("oid",n);let a=new D(t),s=await H({fsp:a,dotgit:r});return await sn({fs:a,cache:o,gitdir:s,oid:n,filepath:i})}catch(a){throw a.caller="git.readTree",a}}async function Go({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,cache:i={}}){try{S("fs",t),S("gitdir",r),S("filepath",n);let o=new D(t),a=await H({fsp:o,dotgit:r});await de.acquire({fs:o,gitdir:a,cache:i},async function(s){s.delete({filepath:n})})}catch(o){throw o.caller="git.remove",o}}async function A_({fs:t,cache:e,onSign:r,gitdir:n,ref:i="refs/notes/commits",oid:o,author:a,committer:s,signingKey:d}){let l;try{l=await F.resolve({gitdir:n,fs:t,ref:i})}catch(p){if(!(p instanceof Q))throw p}let u=(await sn({fs:t,cache:e,gitdir:n,oid:l||"4b825dc642cb6eb9a060e54bf8d69288fbee4904"})).tree;u=u.filter(p=>p.path!==o);let f=await si({fs:t,gitdir:n,tree:u});return await ai({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tree:f,parent:l&&[l],message:`Note removed by 'isomorphic-git removeNote'
`,author:a,committer:s,signingKey:d})}async function Sm({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),ref:i="refs/notes/commits",oid:o,author:a,committer:s,signingKey:d,cache:l={}}){try{S("fs",t),S("gitdir",n),S("oid",o);let c=new D(t),u=await H({fsp:c,dotgit:n}),f=await Wt({fs:c,gitdir:u,author:a});if(!f)throw new _e("author");let h=await br({fs:c,gitdir:u,author:f,committer:s});if(!h)throw new _e("committer");return await A_({fs:c,cache:l,onSign:e,gitdir:u,ref:i,oid:o,author:f,committer:h,signingKey:d})}catch(c){throw c.caller="git.removeNote",c}}async function I_({fs:t,gitdir:e,oldref:r,ref:n,checkout:i=!1}){if(!Yr(n,!0))throw new De(n,hr.default.clean(n));if(!Yr(r,!0))throw new De(r,hr.default.clean(r));let o=`refs/heads/${r}`,a=`refs/heads/${n}`;if(await F.exists({fs:t,gitdir:e,ref:a}))throw new Qe("branch",n,!1);let d=await F.resolve({fs:t,gitdir:e,ref:o,depth:1});await F.writeRef({fs:t,gitdir:e,ref:a,value:d}),await F.deleteRef({fs:t,gitdir:e,ref:o});let c=await Zt({fs:t,gitdir:e,fullname:!0})===o;(i||c)&&await F.writeSymbolicRef({fs:t,gitdir:e,ref:"HEAD",value:a})}async function Am({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,oldref:i,checkout:o=!1}){try{S("fs",t),S("gitdir",r),S("ref",n),S("oldref",i);let a=new D(t),s=await H({fsp:a,dotgit:r});return await I_({fs:a,gitdir:s,ref:n,oldref:i,checkout:o})}catch(a){throw a.caller="git.renameBranch",a}}async function Im({gitdir:t,type:e,object:r}){return yt(Gt.wrap({type:e,object:r}))}async function zo({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,ref:i,cache:o={}}){try{S("fs",t),S("gitdir",r),S("filepath",n);let a=new D(t),s=await H({fsp:a,dotgit:r}),d,l;try{d=await F.resolve({fs:a,gitdir:s,ref:i||"HEAD"})}catch(f){if(i)throw f}if(d)try{d=await ko({fs:a,cache:o,gitdir:s,oid:d,filepath:n})}catch{d=null}let c={ctime:new Date(0),mtime:new Date(0),dev:0,ino:0,mode:0,uid:0,gid:0,size:0},u=e&&await a.read(O(e,n));u&&(l=await Im({gitdir:s,type:"blob",object:u}),d===l&&(c=await a.lstat(O(e,n)))),await de.acquire({fs:a,gitdir:s,cache:o},async function(f){f.delete({filepath:n}),d&&f.insert({filepath:n,stats:c,oid:d})})}catch(a){throw a.caller="git.reset",a}}async function xr({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,depth:i}){try{S("fs",t),S("gitdir",r),S("ref",n);let o=new D(t),a=await H({fsp:o,dotgit:r});return await F.resolve({fs:o,gitdir:a,ref:n,depth:i})}catch(o){throw o.caller="git.resolveRef",o}}async function pi({fs:t,dir:e,gitdir:r=O(e,".git"),path:n,value:i,append:o=!1}){try{S("fs",t),S("gitdir",r),S("path",n);let a=new D(t),s=await H({fsp:a,dotgit:r}),d=await ce.get({fs:a,gitdir:s});o?await d.append(n,i):await d.set(n,i),await ce.save({fs:a,gitdir:s,config:d})}catch(a){throw a.caller="git.setConfig",a}}async function Rm({fs:t,gitdir:e,commit:r}){let n=Pe.from(r).toObject();return await Ne({fs:t,gitdir:e,type:"commit",object:n,format:"content"})}var vo=class t{static get timezoneOffsetForRefLogEntry(){let e=new Date().getTimezoneOffset(),r=Math.abs(Math.floor(e/60)),n=Math.abs(e%60).toString().padStart(2,"0");return`${e>0?"-":"+"}${r.toString().padStart(2,"0")}${n}`}static createStashReflogEntry(e,r,n){let i=e.name.replace(/\s/g,""),o="0000000000000000000000000000000000000000",a=Math.floor(Date.now()/1e3),s=t.timezoneOffsetForRefLogEntry;return`${o} ${r} ${i} ${e.email} ${a} ${s}	${n}
`}static getStashReflogEntry(e,r=!1){return e.split(`
`).filter(o=>o).reverse().map((o,a)=>r?`stash@{${a}}: ${o.split("	")[1]}`:o)}},vr=class t{constructor({fs:e,dir:r,gitdir:n=O(r,".git")}){Object.assign(this,{fs:e,dir:r,gitdir:n,_author:null})}static get refStash(){return"refs/stash"}static get refLogsStash(){return"logs/refs/stash"}get refStashPath(){return O(this.gitdir,t.refStash)}get refLogsStashPath(){return O(this.gitdir,t.refLogsStash)}async getAuthor(){if(!this._author&&(this._author=await Wt({fs:this.fs,gitdir:this.gitdir,author:{}}),!this._author))throw new _e("author");return this._author}async getStashSHA(e,r){return await this.fs.exists(this.refStashPath)?(r||await this.readStashReflogs({parsed:!1}))[e].split(" ")[1]:null}async writeStashCommit({message:e,tree:r,parent:n}){return Rm({fs:this.fs,gitdir:this.gitdir,commit:{message:e,tree:r,parent:n,author:await this.getAuthor(),committer:await this.getAuthor()}})}async readStashCommit(e){let r=await this.readStashReflogs({parsed:!1});if(e!==0&&(e<0||e>r.length-1))throw new De(`stash@${e}`,"number that is in range of [0, num of stash pushed]");let n=await this.getStashSHA(e,r);return n?wt({fs:this.fs,cache:{},gitdir:this.gitdir,oid:n}):{}}async writeStashRef(e){return F.writeRef({fs:this.fs,gitdir:this.gitdir,ref:t.refStash,value:e})}async writeStashReflogEntry({stashCommit:e,message:r}){let n=await this.getAuthor(),i=vo.createStashReflogEntry(n,e,r),o=this.refLogsStashPath;await we(o,async()=>{let a=await this.fs.exists(o)?await this.fs.read(o,"utf8"):"";await this.fs.write(o,a+i,"utf8")})}async readStashReflogs({parsed:e=!1}){if(!await this.fs.exists(this.refLogsStashPath))return[];let r=await this.fs.read(this.refLogsStashPath,"utf8");return vo.getStashReflogEntry(r,e)}};async function Om({fs:t,dir:e,gitdir:r,message:n=""}){let i=new vr({fs:t,dir:e,gitdir:r});await i.getAuthor();let o=await Zt({fs:t,gitdir:r,fullname:!1}),a=await F.resolve({fs:t,gitdir:r,ref:"HEAD"}),d=(await Vt({fs:t,dir:e,gitdir:r,oid:a})).commit.message,l=[a],c=null,u=ye({ref:"HEAD"}),f=await op({fs:t,dir:e,gitdir:r,treePair:[ye({ref:"HEAD"}),"stage"]});if(f){let y=await i.writeStashCommit({message:`stash-Index: WIP on ${o} - ${new Date().toISOString()}`,tree:f,parent:l});l.push(y),c=f,u=Ht()}let h=await op({fs:t,dir:e,gitdir:r,treePair:[u,"workdir"]});if(h){let y=await i.writeStashCommit({message:`stash-WorkDir: WIP on ${o} - ${new Date().toISOString()}`,tree:h,parent:[l[l.length-1]]});l.push(y),c=h}if(!c||!f&&!h)throw new Q("changes, nothing to stash");let p=(n.trim()||`WIP on ${o}`)+`: ${a.substring(0,7)} ${d}`;return{stashCommit:await i.writeStashCommit({message:p,tree:c,parent:l}),stashMsg:p,branch:o,stashMgr:i}}async function R_({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i,stashMsg:o,branch:a,stashMgr:s}=await Om({fs:t,dir:e,gitdir:r,message:n});return await s.writeStashRef(i),await s.writeStashReflogEntry({stashCommit:i,message:o}),await At({fs:t,dir:e,gitdir:r,ref:a,track:!1,force:!0}),i}async function O_({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i}=await Om({fs:t,dir:e,gitdir:r,message:n});return i}async function Bm({fs:t,dir:e,gitdir:r,refIdx:n=0}){let o=await new vr({fs:t,dir:e,gitdir:r}).readStashCommit(n),{parent:a=null}=o.commit?o.commit:{};if(!(!a||!Array.isArray(a)))for(let s=0;s<a.length-1;s++){let l=(await wt({fs:t,cache:{},gitdir:r,oid:a[s+1]})).commit.message.startsWith("stash-Index");await jp({fs:t,dir:e,gitdir:r,stashCommit:a[s+1],parentCommit:a[s],wasStaged:l})}}async function Pm({fs:t,dir:e,gitdir:r,refIdx:n=0}){let i=new vr({fs:t,dir:e,gitdir:r});if(!(await i.readStashCommit(n)).commit)return;let a=i.refStashPath;await we(a,async()=>{await t.exists(a)&&await t.rm(a)});let s=await i.readStashReflogs({parsed:!1});if(!s.length)return;s.splice(n,1);let d=i.refLogsStashPath;await we(d,async()=>{if(s.length){await t.write(d,s.reverse().join(`
`)+`
`,"utf8");let l=s[s.length-1].split(" ")[1];await i.writeStashRef(l)}else await t.rm(d)})}async function B_({fs:t,dir:e,gitdir:r}){return new vr({fs:t,dir:e,gitdir:r}).readStashReflogs({parsed:!0})}async function P_({fs:t,dir:e,gitdir:r}){let n=new vr({fs:t,dir:e,gitdir:r}),i=[n.refStashPath,n.refLogsStashPath];await we(i,async()=>{await Promise.all(i.map(async o=>{if(await t.exists(o))return t.rm(o)}))})}async function N_({fs:t,dir:e,gitdir:r,refIdx:n=0}){await Bm({fs:t,dir:e,gitdir:r,refIdx:n}),await Pm({fs:t,dir:e,gitdir:r,refIdx:n})}async function Kt({fs:t,dir:e,gitdir:r=O(e,".git"),op:n="push",message:i="",refIdx:o=0}){S("fs",t),S("dir",e),S("gitdir",r),S("op",n);let a={push:R_,apply:Bm,drop:Pm,list:B_,clear:P_,pop:N_,create:O_},s=["apply","drop","pop"];try{let d=new D(t),l=await H({fsp:d,dotgit:r});["refs","logs","logs/refs"].map(f=>O(l,f)).forEach(async f=>{await d.exists(f)||await d.mkdir(f)});let u=a[n];if(u){if(s.includes(n)&&o<0)throw new De(`stash@${o}`,"number that is in range of [0, num of stash pushed]");return await u({fs:d,dir:e,gitdir:l,message:i,refIdx:o})}throw new Error(`To be implemented: ${n}`)}catch(d){throw d.caller="git.stash",d}}async function Nm({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,cache:i={},refresh:o=!0}){try{S("fs",t),S("gitdir",r),S("filepath",n);let a=new D(t),s=await H({fsp:a,dotgit:r}),d=await $_({fs:a,cache:i,gitdir:s}),l=await $m({fs:a,cache:i,gitdir:s,tree:d,path:n}),c=await de.acquire({fs:a,gitdir:s,cache:i},async function(y){for(let g of y)if(g.path===n)return g;return null});if(l===null&&c===null&&await jt.isIgnored({fs:a,gitdir:s,dir:e,filepath:n}))return"ignored";let u=await a.lstat(O(e,n)),f=l!==null,h=c!==null,p=u!==null,m=async()=>{if(h&&!lo(c,u))return c.oid;{let g=await(await ce.get({fs:a,gitdir:s})).get("core.autocrlf"),v=await a.read(O(e,n),{autocrlf:g}),_=await Im({gitdir:s,type:"blob",object:v});return o&&h&&c.oid===_&&u.size!==-1&&de.acquire({fs:a,gitdir:s,cache:i},async function(T){T.insert({filepath:n,stats:u,oid:_})}),_}};if(!f&&!p&&!h)return"absent";if(!f&&!p&&h)return"*absent";if(!f&&p&&!h)return"*added";if(!f&&p&&h)return await m()===c.oid?"added":"*added";if(f&&!p&&!h)return"deleted";if(f&&!p&&h)return l===c.oid,"*deleted";if(f&&p&&!h)return await m()===l?"*undeleted":"*undeletemodified";if(f&&p&&h){let y=await m();return y===l?y===c.oid?"unmodified":"*unmodified":y===c.oid?"modified":"*modified"}}catch(a){throw a.caller="git.status",a}}async function $m({fs:t,cache:e,gitdir:r,tree:n,path:i}){typeof i=="string"&&(i=i.split("/"));let o=i.shift();for(let a of n)if(a.path===o){if(i.length===0)return a.oid;let{type:s,object:d}=await ie({fs:t,cache:e,gitdir:r,oid:a.oid});if(s==="tree"){let l=Be.from(d);return $m({fs:t,cache:e,gitdir:r,tree:l,path:i})}if(s==="blob")throw new ke(a.oid,s,"blob",i.join("/"))}return null}async function $_({fs:t,cache:e,gitdir:r}){let n;try{n=await F.resolve({fs:t,gitdir:r,ref:"HEAD"})}catch(o){if(o instanceof Q)return[]}let{tree:i}=await sn({fs:t,cache:e,gitdir:r,oid:n});return i}async function mi({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n="HEAD",filepaths:i=["."],filter:o,cache:a={},ignored:s=!1,refresh:d=!0}){try{S("fs",t),S("gitdir",r),S("ref",n);let l=new D(t),c=await H({fsp:l,dotgit:r});return await St({fs:l,cache:a,dir:e,gitdir:c,trees:[ye({ref:n}),an({refresh:d}),Ht()],map:async function(u,[f,h,p]){if(!f&&!p&&h&&!s&&await jt.isIgnored({fs:l,dir:e,filepath:u})||!i.some(x=>Gp(u,x)))return null;if(o&&!o(u))return;let[m,y,g]=await Promise.all([f&&f.type(),h&&h.type(),p&&p.type()]),v=[m,y,g].includes("blob");if((m==="tree"||m==="special")&&!v)return;if(m==="commit")return null;if((y==="tree"||y==="special")&&!v)return;if(g==="commit")return null;if((g==="tree"||g==="special")&&!v)return;let _=m==="blob"?await f.oid():void 0,T=g==="blob"?await p.oid():void 0,k;m!=="blob"&&y==="blob"&&g!=="blob"?k="42":y==="blob"&&(k=await h.oid());let A=[void 0,_,k,T],b=A.map(x=>A.indexOf(x));return b.shift(),[u,...b]}})}catch(l){throw l.caller="git.statusMatrix",l}}async function Fm({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,object:i,force:o=!1}){try{S("fs",t),S("gitdir",r),S("ref",n);let a=new D(t);if(n===void 0)throw new Oe("ref");n=n.startsWith("refs/tags/")?n:`refs/tags/${n}`;let s=await H({fsp:a,dotgit:r}),d=await F.resolve({fs:a,gitdir:s,ref:i||"HEAD"});if(!o&&await F.exists({fs:a,gitdir:s,ref:n}))throw new Qe("tag",n);await F.writeRef({fs:a,gitdir:s,ref:n,value:d})}catch(a){throw a.caller="git.tag",a}}async function Mm({fs:t,dir:e,gitdir:r=O(e,".git"),cache:n={},filepath:i,oid:o,mode:a,add:s,remove:d,force:l}){try{S("fs",t),S("gitdir",r),S("filepath",i);let c=new D(t),u=await H({fsp:c,dotgit:r});if(d)return await de.acquire({fs:c,gitdir:u,cache:n},async function(h){if(!l){let p=await c.lstat(O(e,i));if(p){if(p.isDirectory())throw new zt("directory");return}}h.has({filepath:i})&&h.delete({filepath:i})});let f;if(!o){if(f=await c.lstat(O(e,i)),!f)throw new Q(`file at "${i}" on disk and "remove" not set`);if(f.isDirectory())throw new zt("directory")}return await de.acquire({fs:c,gitdir:u,cache:n},async function(h){if(!s&&!h.has({filepath:i}))throw new Q(`file at "${i}" in index and "add" not set`);let p;if(o)p={ctime:new Date(0),mtime:new Date(0),dev:0,ino:0,mode:a,uid:0,gid:0,size:0};else{p=f;let m=p.isSymbolicLink()?await c.readlink(O(e,i)):await c.read(O(e,i));o=await Ne({fs:c,gitdir:u,type:"blob",format:"content",object:m})}return h.insert({filepath:i,oid:o,stats:p}),o})}catch(c){throw c.caller="git.updateIndex",c}}function Lm(){try{return So.version}catch(t){throw t.caller="git.version",t}}async function jo({fs:t,dir:e,gitdir:r=O(e,".git"),trees:n,map:i,reduce:o,iterate:a,cache:s={}}){try{S("fs",t),S("gitdir",r),S("trees",n);let d=new D(t),l=await H({fsp:d,dotgit:r});return await St({fs:d,cache:s,dir:e,gitdir:l,trees:n,map:i,reduce:o,iterate:a})}catch(d){throw d.caller="git.walk",d}}async function Dm({fs:t,dir:e,gitdir:r=O(e,".git"),blob:n}){try{S("fs",t),S("gitdir",r),S("blob",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await Ne({fs:i,gitdir:o,type:"blob",object:n,format:"content"})}catch(i){throw i.caller="git.writeBlob",i}}async function Hm({fs:t,dir:e,gitdir:r=O(e,".git"),commit:n}){try{S("fs",t),S("gitdir",r),S("commit",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await Rm({fs:i,gitdir:o,commit:n})}catch(i){throw i.caller="git.writeCommit",i}}async function Um({fs:t,dir:e,gitdir:r=O(e,".git"),type:n,object:i,format:o="parsed",oid:a,encoding:s=void 0}){try{let d=new D(t),l=await H({fsp:d,dotgit:r});if(o==="parsed"){switch(n){case"commit":i=Pe.from(i).toObject();break;case"tree":i=Be.from(i).toObject();break;case"blob":i=Buffer.from(i,s);break;case"tag":i=He.from(i).toObject();break;default:throw new ke(a||"",n,"blob|commit|tag|tree")}o="content"}return a=await Ne({fs:d,gitdir:l,type:n,object:i,oid:a,format:o}),a}catch(d){throw d.caller="git.writeObject",d}}async function Wo({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,value:i,force:o=!1,symbolic:a=!1}){try{S("fs",t),S("gitdir",r),S("ref",n),S("value",i);let s=new D(t);if(!Yr(n,!0))throw new De(n,hr.default.clean(n));let d=await H({fsp:s,dotgit:r});if(!o&&await F.exists({fs:s,gitdir:d,ref:n}))throw new Qe("ref",n);a?await F.writeSymbolicRef({fs:s,gitdir:d,ref:n,value:i}):(i=await F.resolve({fs:s,gitdir:d,ref:i}),await F.writeRef({fs:s,gitdir:d,ref:n,value:i}))}catch(s){throw s.caller="git.writeRef",s}}async function F_({fs:t,gitdir:e,tag:r}){let n=He.from(r).toObject();return await Ne({fs:t,gitdir:e,type:"tag",object:n,format:"content"})}async function Gm({fs:t,dir:e,gitdir:r=O(e,".git"),tag:n}){try{S("fs",t),S("gitdir",r),S("tag",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await F_({fs:i,gitdir:o,tag:n})}catch(i){throw i.caller="git.writeTag",i}}async function zm({fs:t,dir:e,gitdir:r=O(e,".git"),tree:n}){try{S("fs",t),S("gitdir",r),S("tree",n);let i=new D(t),o=await H({fsp:i,dotgit:r});return await si({fs:i,gitdir:o,tree:n})}catch(i){throw i.caller="git.writeTree",i}}var M_={Errors:Ip,STAGE:Ht,TREE:ye,WORKDIR:an,add:oi,abortMerge:Bp,addNote:Hp,addRemote:Co,annotatedTag:To,branch:ci,cherryPick:Wp,checkout:At,clone:Xp,commit:di,getConfig:fi,getConfigAll:sm,setConfig:pi,currentBranch:Ao,deleteBranch:ui,deleteRef:Io,deleteRemote:Ro,deleteTag:Yp,expandOid:Jp,expandRef:Qp,fastForward:rm,fetch:nm,findMergeBase:im,findRoot:am,getRemoteInfo:cm,getRemoteInfo2:dm,hashBlob:um,indexPack:fm,init:Oo,isDescendent:pm,isIgnored:Bo,listBranches:hi,listFiles:Po,listNotes:gm,listRefs:wm,listRemotes:No,listServerRefs:ym,listTags:$o,log:Fo,merge:vm,packObjects:_m,pull:Mo,push:Lo,readBlob:Do,readCommit:Vt,readNote:Cm,readObject:Tm,readTag:Ho,readTree:Uo,remove:Go,removeNote:Sm,renameBranch:Am,resetIndex:zo,updateIndex:Mm,resolveRef:xr,status:Nm,statusMatrix:mi,tag:Fm,version:Lm,walk:jo,writeBlob:Dm,writeCommit:Hm,writeObject:Um,writeRef:Wo,writeTag:Gm,writeTree:zm,stash:Kt},L_=M_;function D_(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function H_(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:D_(t)}async function U_(t,e){let r=H_(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function G_(t){let e=0,r=[];await U_(t,o=>{r.push(o),e+=o.byteLength});let n=new Uint8Array(e),i=0;for(let o of r)n.set(o,i),i+=o.byteLength;return n}function z_(t){if(t[Symbol.asyncIterator])return t;let e=t.getReader();return{next(){return e.read()},return(){return e.releaseLock(),{}},[Symbol.asyncIterator](){return this}}}async function j_({onProgress:t,url:e,method:r="GET",headers:n={},fetchOptions:i={},body:o,signal:a}){o&&(o=await G_(o));let s=await fetch(e,{...i,method:r,headers:n,body:o,signal:a??i.signal}),d=s.body&&s.body.getReader?z_(s.body):[new Uint8Array(await s.arrayBuffer())];n={};for(let[l,c]of s.headers.entries())n[l]=c;return{url:s.url,method:s.method,statusCode:s.status,statusMessage:s.statusText,body:d,headers:n}}var W_={request:j_},Ec=W_;function jm(t){let e=new Set;for(let r of String(t??"").split(/[,;\n]/)){let n=r.trim().replace(/^\.\//,"").replace(/\/+$/,"");!n||n===".git"||/[\/\\*?\[\]]/.test(n)||e.add(n)}return[...e]}function Wm(t){let e=new Set;for(let r of t){let n=r.split("/")[0];n&&e.add(n)}return[...e]}function qm(t){let e=new Set([...t.indexTop,...t.headTop]),r=new Set(t.excluded),n=t.rootEntries.filter(o=>r.has(o)&&!e.has(o));if(n.length===0)return;let i=new Set([...t.rootEntries,...e]);for(let o of n)i.delete(o);return i.delete(".git"),[...i]}var Zm=()=>"";function Vm(t){Zm=t}var qo="main";function q_(t,e,r){return{staged:r!==0?r!==t:t!==0,unstaged:r===3||r!==2&&e===2||r===t&&e===0}}var It=class{constructor(e,r){this.warnedAboutMissingProxy=!1;this.dir=e,this.corsProxy=r==null?void 0:r.corsProxy}get fs(){if(!window.fs)throw new Error("window.fs is not defined \u2014 setupGitEnv() must run before any Git operation.");return window.fs}async initRepository(e=qo){await Oo({fs:this.fs,dir:this.dir,defaultBranch:e});let r=await hi({fs:this.fs,dir:this.dir});if(r.includes(e)){await At({fs:this.fs,dir:this.dir,ref:e});return}if(r.length===0){await this.createInitialCommit(e);return}r.includes("master")&&(await ci({fs:this.fs,dir:this.dir,ref:e,checkout:!1,force:!0}),await At({fs:this.fs,dir:this.dir,ref:e}),await ui({fs:this.fs,dir:this.dir,ref:"master"}))}async createInitialCommit(e=qo){let r=`${this.dir}/.gitkeep`;await this.fs.promises.writeFile(r,""),await oi({fs:this.fs,dir:this.dir,filepath:".gitkeep"}),await di({fs:this.fs,dir:this.dir,message:" \u{1F680} Initial commit",author:{name:"Git lens Plugin",email:"plugin@acode.app"}})}async isRepo(){try{return await xr({fs:this.fs,dir:this.dir,ref:"HEAD"}),!0}catch{return!1}}async currentBranch(){return await Ao({fs:this.fs,dir:this.dir,fullname:!1})??null}async hasUncommittedChanges(){return(await this.status()).some(r=>!r.isIgnored&&(r.staged||r.unstaged))}async readHeadRaw(){try{let e=await this.fs.promises.readFile(`${this.dir}/.git/HEAD`,{encoding:"utf8"});return typeof e=="string"?e.trim():new TextDecoder().decode(e).trim()}catch{return null}}async listBranches(){return hi({fs:this.fs,dir:this.dir})}async checkoutBranch(e,r){let n={fs:this.fs,dir:this.dir,ref:e,onProgress:r},i;try{i=await this.diffTrees(e,"HEAD")}catch(a){if(a.code!=="NotFoundError")throw a;await At(n);return}let o=i.map(a=>a.path);await At(o.length>0?{...n,filepaths:o}:{...n,noCheckout:!0}),await this.removeEmptyDirs(i.filter(a=>a.status==="deleted").map(a=>a.path))}async removeEmptyDirs(e){for(let r of e){let n=r.split("/").slice(0,-1);for(;n.length>0;){let i=`${this.dir}/${n.join("/")}`;try{if((await this.fs.promises.readdir(i)).length>0)break;await this.fs.promises.rmdir(i)}catch{}n.pop()}}}async createBranch(e,r=!0){await ci({fs:this.fs,dir:this.dir,ref:e,checkout:r})}async classifyRow(e,r,n,i){if(r===1&&n===1&&i===1)return null;let{staged:o,unstaged:a}=q_(r,n,i),s=await Bo({fs:this.fs,dir:this.dir,filepath:e});return{filepath:e,head:r,workdir:n,stage:i,key:`${r}-${n}-${i}`,staged:s?!1:o,unstaged:s?!1:a,isIgnored:s}}async status(){let e=await this.scanPaths(),r=await mi({fs:this.fs,dir:this.dir,...e?{filepaths:e}:{}}),n=[];for(let[i,o,a,s]of r){let d=await this.classifyRow(i,o,a,s);d&&n.push(d)}return n}async scanPaths(){try{let e=jm(Zm());if(e.length===0)return;let r=(await this.fs.promises.readdir(this.dir)).filter(o=>o!==".git");if(!r.some(o=>e.includes(o)))return;let n=Wm(await Po({fs:this.fs,dir:this.dir})),i=[];try{let o=await xr({fs:this.fs,dir:this.dir,ref:"HEAD"}),{commit:a}=await Vt({fs:this.fs,dir:this.dir,oid:o}),{tree:s}=await Uo({fs:this.fs,dir:this.dir,oid:a.tree});i=s.map(d=>d.path)}catch{}return qm({rootEntries:r,indexTop:n,headTop:i,excluded:e})}catch(e){console.warn("[GitRepo] scanPaths falhou; usando scan completo",e);return}}async statusOne(e){let n=(await mi({fs:this.fs,dir:this.dir,filepaths:[e]}))[0];if(!n)return null;let[,i,o,a]=n;return this.classifyRow(e,i,o,a)}async add(e){await oi({fs:this.fs,dir:this.dir,filepath:e})}async addAll(e){for(let r of e)await this.add(r)}async unstage(e){await zo({fs:this.fs,dir:this.dir,filepath:e})}async remove(e){await Go({fs:this.fs,dir:this.dir,filepath:e})}async discardChanges(e,r){r?await this.fs.promises.unlink(`${this.dir}/${e}`):await At({fs:this.fs,dir:this.dir,ref:"HEAD",filepaths:[e],force:!0})}async commit(e,r){return di({fs:this.fs,dir:this.dir,message:e,author:r})}async log(e){return(await Fo({fs:this.fs,dir:this.dir,filepath:e==null?void 0:e.filepath,depth:e==null?void 0:e.depth,ref:e==null?void 0:e.ref})).map(n=>({oid:n.oid,message:n.commit.message,author:{name:n.commit.author.name,email:n.commit.author.email,timestamp:n.commit.author.timestamp},parent:n.commit.parent}))}async lastCommitFor(e){let[r]=await this.log({filepath:e,depth:1});return r??null}async getCommit(e){try{let{commit:r}=await Vt({fs:this.fs,dir:this.dir,oid:e});return{oid:e,message:r.message,author:{name:r.author.name,email:r.author.email,timestamp:r.author.timestamp},parent:r.parent,tree:r.tree}}catch(r){return console.error(`[GitRepo] getCommit("${e}") failed:`,r),null}}async changedFiles(e){let{commit:r}=await Vt({fs:this.fs,dir:this.dir,oid:e});return this.diffTrees(e,r.parent[0])}async diffTrees(e,r){let n=[ye({ref:e})];r&&n.push(ye({ref:r}));let i=[];return await jo({fs:this.fs,dir:this.dir,trees:n,map:async(o,[a,s])=>{let[d,l]=await Promise.all([a==null?void 0:a.oid(),s==null?void 0:s.oid()]);if(d===l)return null;let[c,u]=await Promise.all([a==null?void 0:a.type(),s==null?void 0:s.type()]),f=c==="blob",h=u==="blob";return o!=="."&&(f||h)&&i.push({path:o,status:h?f?"modified":"deleted":"added"}),!0}}),i.sort((o,a)=>o.path.localeCompare(a.path))}async fileVersions(e,r){let{commit:n}=await Vt({fs:this.fs,dir:this.dir,oid:e}),i=async o=>{if(!o)return null;try{return await this.readBlobAt(o,r)}catch(a){if(a.code==="NotFoundError")return null;throw a}};return{before:await i(n.parent[0]),after:await i(e)}}async readBlobAt(e,r){let{blob:n}=await Do({fs:this.fs,dir:this.dir,oid:e,filepath:r});return n}async listTags(){let e=await $o({fs:this.fs,dir:this.dir});return e.length===0?[]:(await Promise.all(e.map(async n=>{try{let i=await xr({fs:this.fs,dir:this.dir,ref:`refs/tags/${n}`});return{name:n,oid:i}}catch(i){return console.warn(`[GitRepo] failed to resolve tag "${n}":`,i),null}}))).filter(n=>n!==null)}async listTagTargets(){let e=await this.listTags();return Promise.all(e.map(async r=>({name:r.name,oid:await this.peelTag(r.oid)})))}async peelTag(e){try{let{tag:r}=await Ho({fs:this.fs,dir:this.dir,oid:e});return this.peelTag(r.object)}catch{return e}}async createTag(e){let r=e.ref??"HEAD";if(e.annotated){if(!e.message)throw new Error("Annotated tag requires a message.");await To({fs:this.fs,dir:this.dir,ref:e.name,object:r,message:e.message,tagger:e.tagger});return}let n=await xr({fs:this.fs,dir:this.dir,ref:r});await Wo({fs:this.fs,dir:this.dir,ref:`refs/tags/${e.name}`,value:n,force:!1})}async deleteTag(e){await Io({fs:this.fs,dir:this.dir,ref:`refs/tags/${e}`})}warnIfNoProxy(e){this.corsProxy||this.warnedAboutMissingProxy||(this.warnedAboutMissingProxy=!0,console.warn(`[GitRepo] ${e}() called without corsProxy configured. Against GitHub/GitLab this usually fails with an opaque CORS error. Configure options.corsProxy in the GitRepo constructor (e.g. via settings).`))}async push(e){this.warnIfNoProxy("push"),await Lo({fs:this.fs,http:Ec,dir:this.dir,remote:e.remote??"origin",ref:e.ref,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async pull(e){this.warnIfNoProxy("pull"),await Mo({fs:this.fs,http:Ec,dir:this.dir,remote:e.remote??"origin",ref:e.ref,author:e.author,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async getAuthor(){let e=await fi({fs:this.fs,dir:this.dir,path:"user.name"}),r=await fi({fs:this.fs,dir:this.dir,path:"user.email"});return!e||!r?null:{name:e,email:r}}async setAuthor(e){await pi({fs:this.fs,dir:this.dir,path:"user.name",value:e.name}),await pi({fs:this.fs,dir:this.dir,path:"user.email",value:e.email})}async deleteBranch(e){await ui({fs:this.fs,dir:this.dir,ref:e})}async listRemotes(){return No({fs:this.fs,dir:this.dir})}async addRemote(e,r){await Co({fs:this.fs,dir:this.dir,remote:e,url:r})}async deleteRemote(e){await Ro({fs:this.fs,dir:this.dir,remote:e})}async listStashes(){let e=await Kt({fs:this.fs,dir:this.dir,op:"list"});return(Array.isArray(e)?e:typeof e=="string"?e.split(`
`).filter(n=>n.trim().length>0):[]).map((n,i)=>({index:i,label:n}))}async stashShowFiles(e){return[]}async stashPush(e){await Kt({fs:this.fs,dir:this.dir,op:"push",message:e})}async stashApply(e){await Kt({fs:this.fs,dir:this.dir,op:"apply",refIdx:e})}async stashPop(e){await Kt({fs:this.fs,dir:this.dir,op:"pop",refIdx:e})}async stashDrop(e){await Kt({fs:this.fs,dir:this.dir,op:"drop",refIdx:e})}};var K=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`,Km=K(`
  <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/>
  <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>
`),Zo=K(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <path d="M6 9v6"/>
  <path d="M18 9a9 9 0 0 1-9 9"/>
  <circle cx="18" cy="6" r="3"/>
`),Xm=K(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="2" y1="12" x2="8" y2="12"/>
  <line x1="16" y1="12" x2="22" y2="12"/>
`),Ym=K(`
  <circle cx="12" cy="12" r="10"/>
  <polyline points="12 6 12 12 16 14"/>
`),Jm=K(`
  <rect x="2" y="4" width="20" height="6" rx="2"/>
  <rect x="2" y="14" width="20" height="6" rx="2"/>
  <line x1="6" y1="7" x2="6.01" y2="7"/>
  <line x1="6" y1="17" x2="6.01" y2="17"/>
`),Qm=K(`
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
`),kc=K(`
  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
  <circle cx="12" cy="7" r="4"/>
`),Vo=K(`
  <path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.24H4a1 1 0 0 0-1 1v5.59a2 2 0 0 0 .59 1.41l9.58 9.59a2 2 0 0 0 2.82 0l4.59-4.59a2 2 0 0 0 .01-2.83Z"/>
  <circle cx="7.5" cy="7.5" r="1.5"/>
`),Ko=K(`
  <rect x="3" y="4" width="18" height="4" rx="1"/>
  <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/>
  <line x1="10" y1="12" x2="14" y2="12"/>
`),Qk=K(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M6 9v12"/>
  <path d="M18 15V9a9 9 0 0 0-9-9"/>
`),eC=K(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M13 6h3a2 2 0 0 1 2 2v7"/>
  <line x1="6" y1="9" x2="6" y2="21"/>
`),ln=K(`
  <path d="M12 5v14M5 12h14"/>
`),eg=K(`
  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
`),tg=K(`
  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
  <polyline points="9 12 11 14 15 10"/>
`),tC=K(`
  <line x1="12" y1="19" x2="12" y2="5"/>
  <polyline points="5 12 12 5 19 12"/>
`),rC=K(`
  <line x1="12" y1="5" x2="12" y2="19"/>
  <polyline points="19 12 12 19 5 12"/>
`),nC=K(`
  <path d="M21.5 2v6h-6"/>
  <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
`),rg=K(`
  <circle cx="11" cy="11" r="8"/>
  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
`),iC=K(`
  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
`),oC=K(`
  <circle cx="12" cy="12" r="3"/>
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
`),Xt=K(`
  <polyline points="3 6 5 6 21 6"/>
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
`),ng='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',ig='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',Xo='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',og='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',aC=K(`
  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
  <polyline points="13 2 13 9 20 9"/>
`),sC=K(`
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
  <polyline points="14 2 14 8 20 8"/>
  <line x1="12" y1="18" x2="12" y2="12"/>
  <line x1="9" y1="15" x2="15" y2="15"/>
`),Cc=K(`
  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
`),cC=K(`
  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
`),gi=K(`
  <polyline points="9 6 15 12 9 18"/>
`),Tc=K(`
  <polyline points="6 9 12 15 18 9"/>
`);var lC=K(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <circle cx="18" cy="12" r="3"/>
  <path d="M6 9v6"/>
  <path d="M6 12h9"/>
`),dC=K(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="12" y1="2" x2="12" y2="8"/>
  <line x1="12" y1="16" x2="12" y2="22"/>
`),uC=K(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="18" cy="18" r="3"/>
  <path d="M6 9v9"/>
  <path d="M6 12h6a3 3 0 0 1 3 3v3"/>
`),fC=K(`
  <circle cx="12" cy="12" r="10"/>
  <circle cx="12" cy="12" r="6"/>
  <circle cx="12" cy="12" r="2"/>
`),ag=K(`
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
  <path d="M3 3v5h5"/>
  <path d="M12 7v5l4 2"/>
`);var Se=class{constructor(e){this.badgeEl=null;this.isOpen=e.defaultOpen??!0,this.onToggle=e.onToggle,this.highlightOpen=e.highlightOpen??!0,this.element=document.createElement("div"),this.element.className="gl-tile",this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl=document.createElement("button"),this.headerEl.type="button",this.headerEl.className="gl-tile__header",this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.headerEl.setAttribute("aria-controls",`gl-tile-body-${Math.random().toString(36).slice(2,9)}`),this.chevronEl=document.createElement("span"),this.chevronEl.className="gl-tile__chevron",this.chevronEl.innerHTML=this.isOpen?Tc:gi,this.iconEl=document.createElement("span"),this.iconEl.className="gl-tile__icon",e.icon?this.iconEl.innerHTML=e.icon:this.iconEl.style.display="none",e.accentColor&&(this.iconEl.style.color=e.accentColor),this.titleEl=document.createElement("span"),this.titleEl.className="gl-tile__title",this.titleEl.textContent=e.title,this.headerEl.append(this.chevronEl,this.iconEl,this.titleEl),e.badge&&this.setBadge(e.badge),this.headerEl.addEventListener("click",()=>this.toggle()),this.bodyEl=document.createElement("div"),this.bodyEl.className="gl-tile__body",this.bodyEl.id=this.headerEl.getAttribute("aria-controls")??"",this.bodyEl.style.display=this.isOpen?"":"none",this.element.append(this.headerEl,this.bodyEl)}setIcon(e){e?(this.iconEl.innerHTML=e,this.iconEl.style.display=""):(this.iconEl.innerHTML="",this.iconEl.style.display="none")}setAccentColor(e){this.iconEl.style.color=e??""}setBadge(e,r="default"){var n;e?(this.badgeEl||(this.badgeEl=document.createElement("span"),this.badgeEl.className="gl-tile__badge",this.headerEl.appendChild(this.badgeEl)),this.badgeEl.textContent=e,this.badgeEl.classList.toggle("gl-tile__badge--red",r==="red")):((n=this.badgeEl)==null||n.remove(),this.badgeEl=null)}toggle(e=!this.isOpen){var r;this.isOpen=e,this.render(),(r=this.onToggle)==null||r.call(this,this.isOpen)}setTitle(e){this.titleEl.textContent=e}setContent(e){if(this.bodyEl.innerHTML="",typeof e=="string"){this.bodyEl.textContent=e;return}let r=Array.isArray(e)?e:[e];for(let n of r)this.bodyEl.appendChild(n)}render(){this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.bodyEl.style.display=this.isOpen?"":"none",this.chevronEl.innerHTML=this.isOpen?Tc:gi}};function pe(t="Carregando..."){let e=document.createElement("div");e.className="gl-loading";let r=document.createElement("span");r.className="gl-loading__spinner",r.setAttribute("aria-hidden","true"),e.appendChild(r);let n=document.createElement("p");return n.className="gl-loading__text",n.textContent=t,e.appendChild(n),e}var sg={info:"var(--primary-text-color, #ccc)",warning:"var(--git-modified, #e2b93d)",error:"var(--error-text-color, #f44)",success:"var(--git-added, #3c3)",accent:"#fafafa"};function cg(){let t=document.createElement("div");t.className="gl-statusbar",t.setAttribute("role","status"),t.setAttribute("aria-live","polite");let e=document.createElement("span");e.className="gl-statusbar__text",t.appendChild(e);function r(n,i="info"){e.textContent=n,e.style.color=sg[i]??sg.info}return{element:t,setStatus:r}}function Z_(t){if(t&&typeof t=="object"&&"code"in t){let e=t.code;return typeof e=="string"?e:null}return null}function V_(t){return t instanceof Error?t.message:String(t)}var lg={CheckoutConflictError:()=>({code:"CheckoutConflictError",title:"Uncommitted changes",message:"Switching branches would overwrite changes you haven't committed yet. Commit or discard those changes before switching."}),NotFoundError:t=>({code:"NotFoundError",title:"Not found",message:`Git couldn't find something it needed (branch, commit, or object). ${t}`}),AlreadyExistsError:()=>({code:"AlreadyExistsError",title:"Already exists",message:"A tag (or branch) with that name already exists. Choose another name or delete the existing one before creating it again."})};function Yo(t){let e=V_(t),r=Z_(t);return r&&r in lg?lg[r](e):{code:r,title:"Git error",message:e}}var K_={success:2500,info:3e3,warning:3500,error:4500},X_={success:ng,info:ig,warning:Xo,error:og},Y_=3,bt=null;function J_(){return bt!=null&&bt.isConnected?(document.body.lastElementChild!==bt&&document.body.appendChild(bt),bt):(bt=document.createElement("div"),bt.className="gl-toast-stack",document.body.appendChild(bt),bt)}function Jo(t,e){let r=e.trim()||"Opera\xE7\xE3o conclu\xEDda",n=J_();for(;n.children.length>=Y_;){let c=n.firstElementChild;c!=null&&c._dismissTimer&&clearTimeout(c._dismissTimer),c==null||c.remove()}let i=document.createElement("div");i.className=`gl-toast gl-toast--${t}`,i.setAttribute("role",t==="error"?"alert":"status");let o=document.createElement("span");o.className="gl-toast__icon",o.innerHTML=X_[t],o.setAttribute("aria-hidden","true");let a=document.createElement("span");a.className="gl-toast__text",a.textContent=r,i.append(o,a),n.appendChild(i);let s=K_[t],d=!1,l=()=>{if(d)return;d=!0,i.classList.add("gl-toast--leaving");let c=()=>{i.remove(),n.children.length||n.remove()},u=setTimeout(c,400);i.addEventListener("animationend",()=>{clearTimeout(u),c()},{once:!0})};i._dismissTimer=setTimeout(l,s),i.addEventListener("click",()=>{i._dismissTimer&&clearTimeout(i._dismissTimer),l()},{once:!0})}function Ae(t){Jo("success",t)}function dg(t){Jo("info",t)}function Ee(t){Jo("warning",t)}function et(t){Jo("error",t)}function ae(t,e){let r=Yo(t);console.error(`[git] code=${r.code??"desconhecido"}`,{originalError:t,parsedInfo:r});let n=r.title!=="Erro do Git";et(n||!e?r.message:e)}var Q_=1e5;function eE(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s). A opera\xE7\xE3o pode ter ficado presa numa chamada de arquivo \u2014 tente novamente.`)),e))])}function ug(t,e,r){let n=0,i={busy:!1},o=()=>{Qo(t,e,r,i,()=>n)};if(o(),!r)return()=>{n++};let a=r.store.subscribe(()=>{o()});return()=>{n++,a()}}async function Qo(t,e,r,n,i){let o=i();t.setContent(pe("Loading branches..."));let a,s;try{[a,s]=await Promise.all([e.listBranches(),e.currentBranch()])}catch(d){if(o!==i())return;console.error("[BranchTile] falha ao carregar branches:",d),t.setContent(oE(d,()=>Qo(t,e,r,n,i)));return}o===i()&&t.setContent(tE(t,e,a,s,r,n,i))}function tE(t,e,r,n,i,o,a){let s=document.createElement("div");if(s.className="gl-branch-tile",s.appendChild(rE(t,e,i,o,a)),r.length===0){let d=document.createElement("p");return d.className="gl-message",d.textContent="No Branch found.",s.appendChild(d),s}return s.appendChild(nE(t,e,r,n,i,o,a)),s}function rE(t,e,r,n,i){let o=document.createElement("div");o.className="gl-branch-create";let a=document.createElement("button");a.type="button",a.className="gl-btn gl-btn--secondary gl-branch-create__toggle",a.textContent="New branch";let s=document.createElement("form");s.className="gl-branch-create__form",s.hidden=!0;let d=document.createElement("input");d.type="text",d.className="gl-branch-create__input",d.placeholder="branch-name",d.autocomplete="off",d.spellcheck=!1;let l=document.createElement("div");l.className="gl-branch-create__actions";let c=document.createElement("button");c.type="submit",c.className="gl-btn gl-btn--primary",c.textContent="Create";let u=document.createElement("button");u.type="button",u.className="gl-btn gl-btn--secondary",u.textContent="Cancel",l.append(c,u),s.append(d,l),o.append(a,s);let f=()=>{a.hidden=!0,s.hidden=!1,d.value="",d.focus()},h=()=>{s.hidden=!0,a.hidden=!1};a.addEventListener("click",f),u.addEventListener("click",h),s.addEventListener("submit",m=>{m.preventDefault();let y=d.value.trim();y&&p(y)});async function p(m){if(n.busy)return;n.busy=!0,d.disabled=!0,c.disabled=!0,u.disabled=!0;let y=c.textContent;c.textContent="Creating...";try{await e.createBranch(m,!0),await(r==null?void 0:r.tick()),r||await Qo(t,e,r,n,i)}catch(g){d.disabled=!1,c.disabled=!1,u.disabled=!1,c.textContent=y,ae(g,`N\xE3o foi poss\xEDvel criar a branch "${m}"`)}finally{n.busy=!1}}return o}function nE(t,e,r,n,i,o,a){let s=document.createElement("ul");s.className="gl-branch-list";for(let d of r){let l=d===n,c=document.createElement("li");c.className="gl-branch-item"+(l?" gl-branch-item--current":""),c.setAttribute("role",l?"presentation":"button"),c.tabIndex=l?-1:0;let u=document.createElement("span");u.className="gl-branch-item__dot",u.setAttribute("aria-hidden","true"),c.appendChild(u);let f=document.createElement("span");if(f.className="gl-branch-item__label",f.textContent=d,c.appendChild(f),l){let h=document.createElement("span");h.className="gl-branch-item__badge",h.textContent="current",c.appendChild(h)}else{let h=()=>{iE(t,e,d,c,s,i,o,a)};c.addEventListener("click",h),c.addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),h())})}s.appendChild(c)}return s}async function iE(t,e,r,n,i,o,a,s){if(a.busy)return;a.busy=!0,i.classList.add("gl-branch-list--busy");let d=n.querySelector(".gl-branch-item__label"),l=(d==null?void 0:d.textContent)??r;d&&(d.textContent=`Trocando para ${r}...`);let c=!1;try{await eE(e.checkoutBranch(r,u=>{if(c||!d)return;let f=u.total&&u.total>0?` (${u.loaded}/${u.total})`:"";d.textContent=`Switching to ${r}...${f}`}),Q_,`switch to "${r}"`),await(o==null?void 0:o.tick()),o||await Qo(t,e,o,a,s)}catch(u){c=!0,n.isConnected&&(i.classList.remove("gl-branch-list--busy"),d!=null&&d.isConnected&&(d.textContent=l)),o==null||o.tick(),ae(u)}finally{a.busy=!1}}function oE(t,e){let r=document.createElement("div");r.className="gl-branch-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Error loading branches: ${i}`,r.appendChild(n);let o=document.createElement("button");return o.type="button",o.className="gl-btn gl-btn--secondary",o.textContent="Try again",o.addEventListener("click",e),r.appendChild(o),r}var fg=new Map([["0-2-0",{symbol:"U",color:"var(--git-untracked)",desc:"Untracked"}],["0-2-2",{symbol:"A",color:"var(--git-added)",desc:"Added"}],["0-2-3",{symbol:"A",color:"var(--git-added)",desc:"Added, with unstaged changes"}],["0-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Added, then deleted from disk"}],["1-2-1",{symbol:"M",color:"var(--git-modified)",desc:"Modified (unstaged)"}],["1-2-2",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged)"}],["1-2-3",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged) with unstaged"}],["1-1-3",{symbol:"M",color:"var(--git-modified)",desc:"Staged change reverted on disk"}],["1-0-1",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (unstaged)"}],["1-0-0",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (staged)"}],["1-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Modified (staged), then deleted from disk"}],["1-1-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file kept on disk)"}],["1-2-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file modified on disk)"}],["default",{symbol:"??",color:"var(--git-ignored)",desc:"Unknown"}]]);function hg(t){return fg.get(t)??fg.get("default")}var Sc=new Map;function pg(t,e){Sc.set(t,{base:e,at:Date.now()})}function mg(t,e=Date.now()){let r=Sc.get(t);return r?(Sc.delete(t),e-r.at<=15e3?r.base:null):null}function aE(t){var e;try{let r=acode.require("helpers");return((e=r==null?void 0:r.getIconForFile)==null?void 0:e.call(r,t))||"icon-file"}catch{return"icon-file"}}function wg(t){let e=t.lastIndexOf("/");return e===-1?{dir:"",base:t}:{dir:t.slice(0,e+1),base:t.slice(e+1)}}async function sE(t,e,r){var o;if(e.workdir===0){(o=window.toast)==null||o.call(window,"Arquivo removido do working dir \u2014 nada para abrir.",3e3);return}let n;try{n=Y.pathToUri(`${t.dir}/${e.filepath}`)}catch(a){console.error("[ChangesTile] falha ao montar URI:",e.filepath,a),ae(a);return}pg(e.filepath,r==="staged"?"head":"index");let i=editorManager.getFile(n,"uri");if(i){editorManager.switchFile(i.id);return}try{let a=await acode.fsOperation(n).readFile("utf-8"),{base:s}=wg(e.filepath);acode.newEditorFile(s,{uri:n,text:a,render:!0})}catch(a){console.error("[ChangesTile] falha ao abrir arquivo:",e.filepath,a),ae(a)}}function yg(t,e,r,n){let i=new ot([]),o=[],a=0,s={unstaged:d("unstaged","Nenhuma mudan\xE7a no working dir."),staged:d("staged","Nenhum arquivo staged.")};function d(N,P){let M=document.createElement("div");M.className="gl-changes";let U=document.createElement("div");U.className="gl-changes-toolbar";let fe=null;N==="unstaged"&&(fe=document.createElement("button"),fe.type="button",fe.className="gl-btn gl-btn--secondary gl-changes-toolbar__stage-all",fe.textContent="Add all",fe.hidden=!0,fe.addEventListener("click",()=>{z(fe)}),U.appendChild(fe));let X=document.createElement("p");X.className="gl-message",X.textContent=P,X.hidden=!0,X.style.display="none";let re=document.createElement("ul");return re.className="gl-changes-list",re.hidden=!0,re.style.display="none",M.append(U,X,re),{wrapper:M,listEl:re,emptyEl:X,stageAllBtn:fe,items:new Map}}function l(N){let P=s[N],M=N==="unstaged"?t:e,U=P.items.size;P.listEl.hidden=U===0,P.listEl.style.display=U===0?"none":"",P.emptyEl.hidden=U!==0,P.emptyEl.style.display=U!==0?"none":"",P.stageAllBtn&&(P.stageAllBtn.hidden=U===0),M.setBadge(U?String(U):null)}function c(N,P){if(!P)return;let M=s[N],U=M.items.get(P.filepath),fe=N==="unstaged"?P.unstaged:P.staged;if(U&&(U.remove(),M.items.delete(P.filepath)),fe){let X=E(P,N);M.items.set(P.filepath,X),M.listEl.appendChild(X)}l(N)}function u(N,P){let M=s[N],U=M.items.get(P);U&&(U.remove(),M.items.delete(P),l(N))}function f(N){o=N;for(let P of["unstaged","staged"]){let M=s[P];M.listEl.innerHTML="",M.items.clear();for(let U of N){if(!(P==="unstaged"?U.unstaged:U.staged))continue;let X=E(U,P);M.items.set(U.filepath,X),M.listEl.appendChild(X)}l(P)}t.setContent(s.unstaged.wrapper),e.setContent(s.staged.wrapper),i.set(o.filter(P=>P.staged))}function h(N,P){let M=o.findIndex(U=>U.filepath===N);P?M===-1?o.push(P):o[M]=P:M!==-1&&o.splice(M,1),P?(c("unstaged",P),c("staged",P)):(u("unstaged",N),u("staged",N)),i.set(o.filter(U=>U.staged))}let p=!1,m=!1,y=!1,g=N=>{for(let P of[s.unstaged,s.staged])P.wrapper.style.opacity=N?"0.5":""},v=async()=>{if(p){m=!0;return}p=!0;let N=++a;y?g(!0):(t.setContent(pe("Loading Changes...")),e.setContent(pe("Loading Staged...")));try{let P=await r.status();if(N!==a)return;f(P),y=!0}catch(P){if(N!==a)return;console.error("[ChangesTile] failed to load status:",P),y=!1;let M=()=>{v()};t.setContent(gg(P,M)),e.setContent(gg(P,M)),t.setBadge(null),e.setBadge(null),i.set([])}finally{p=!1,g(!1),m&&(m=!1,v())}},_=async N=>{let P=a;try{let M=await r.statusOne(N);if(P!==a)return;h(N,M)}catch(M){if(P!==a)return;console.error("[ChangesTile] failed to update status of",N,M),ae(M)}};v();let T=[];n&&T.push(n.store.subscribe(()=>{v()}));let k=null,A=null,b=N=>{if(!(N!=null&&N.uri))return;let P;try{let M=Y.uriToPath(N.uri),U=r.dir.endsWith("/")?r.dir:`${r.dir}/`;if(!M.startsWith(U))return;P=M.slice(U.length)}catch{return}k&&A===P&&clearTimeout(k),A=P,k=setTimeout(()=>{_(P)},900)},x=()=>{try{editorManager.on("save-file",b),T.push(()=>editorManager.off("save-file",b))}catch(N){console.error("[ChangesTile] editorManager indispon\xEDvel ao montar 'save-file', tentando de novo:",N),setTimeout(x,0)}};x();let w=()=>{k&&clearTimeout(k),m=!1,a++,p=!1;for(let N of T)N()};function E(N,P){let{symbol:M,color:U,desc:fe}=hg(N.key),{dir:X,base:re}=wg(N.filepath),Z=document.createElement("li");Z.className="gl-changes-item",Z.setAttribute("role","button"),Z.tabIndex=0;let Fe=()=>{sE(r,N,P)};Z.addEventListener("click",Fe),Z.addEventListener("keydown",rt=>{(rt.key==="Enter"||rt.key===" ")&&(rt.preventDefault(),Fe())});let le=document.createElement("span");le.className=`file-icon gl-changes-item__file-icon ${aE(re)}`,le.setAttribute("aria-hidden","true"),Z.appendChild(le);let be=document.createElement("span");be.className="gl-changes-item__status",be.style.color=U,be.textContent=M,be.title=fe,be.setAttribute("aria-hidden","true"),Z.appendChild(be);let ne=document.createElement("span");ne.className="gl-changes-item__path gl-changes-item__path--stacked",ne.title=N.filepath;let Yt=document.createElement("span");if(Yt.className="gl-changes-item__base",Yt.textContent=re,ne.appendChild(Yt),X){let rt=document.createElement("span");rt.className="gl-changes-item__dir",rt.textContent=X.replace(/\/$/,""),ne.appendChild(rt)}Z.appendChild(ne);let tt=document.createElement("span");return tt.className="gl-changes-item__actions",P==="unstaged"?(tt.appendChild(C("+","Add to stage","gl-changes-item__action--stage",()=>{I(N,Z)})),tt.appendChild(C(Xt,"Discard changes","gl-changes-item__action--discard",()=>{L(N,Z)},!0))):tt.appendChild(C("\u2013","Remove to stage","gl-changes-item__action--unstage",()=>{B(N,Z)})),Z.appendChild(tt),Z}function C(N,P,M,U,fe=!1){let X=document.createElement("button");return X.type="button",X.className=`gl-changes-item__action ${M}`,fe?X.innerHTML=N:X.textContent=N,X.setAttribute("aria-label",P),X.title=P,X.addEventListener("click",re=>{re.stopPropagation(),U()}),X}async function I(N,P){P.classList.add("gl-changes-item--busy");try{N.workdir===0?await r.remove(N.filepath):await r.add(N.filepath),await _(N.filepath)}catch(M){P.classList.remove("gl-changes-item--busy"),ae(M)}}async function B(N,P){P.classList.add("gl-changes-item--busy");try{await r.unstage(N.filepath),await _(N.filepath)}catch(M){P.classList.remove("gl-changes-item--busy"),ae(M)}}async function L(N,P){if(confirm(`Discard the changes in "${N.filepath}"?

This cannot be undone.`)){P.classList.add("gl-changes-item--busy");try{await r.discardChanges(N.filepath,N.head===0),await _(N.filepath)}catch(U){P.classList.remove("gl-changes-item--busy"),ae(U)}}}async function z(N){let P=o.filter(U=>U.unstaged);N.disabled=!0;let M=N.textContent;N.textContent="Adding...";try{for(let U of P)U.workdir===0?await r.remove(U.filepath):await r.add(U.filepath);await v(),N.disabled=!1,N.textContent=M}catch(U){N.disabled=!1,N.textContent=M,ae(U)}}return{unsubscribe:w,stagedStore:i,reload:v}}function gg(t,e){let r=document.createElement("div");r.className="gl-changes-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Try again: ${i}`,r.appendChild(n);let o=document.createElement("button");return o.type="button",o.className="gl-btn gl-btn--secondary",o.textContent="Try again",o.addEventListener("click",e),r.appendChild(o),r}function bg(t,e){let r=document.createElement("div");r.className="gl-author-form";let n=document.createElement("input");n.type="text",n.placeholder="Nome (user.name)",n.className="gl-input gl-author-form__input",n.autocomplete="name";let i=document.createElement("input");i.type="email",i.placeholder="Email (user.email)",i.className="gl-input gl-author-form__input",i.autocomplete="email";let o=document.createElement("button");o.type="button",o.className="gl-btn gl-author-form__save",o.textContent="Salvar",r.append(n,i,o),t.setContent(r);let a=!1,s=!1;function d(u){s=u,o.disabled=u,o.textContent=u?"Salvando...":"Salvar"}async function l(){try{let u=await e.getAuthor();if(!u){a=!1,t.setBadge("!","red");return}n.value=u.name,i.value=u.email,a=!0,t.setBadge(null)}catch(u){console.warn("[AuthorTile] getAuthor falhou:",u),a=!1,t.setBadge("!","red")}}async function c(){if(s)return;let u=n.value.trim(),f=i.value.trim();if(!u||!f){Ee("Preencha nome e email.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f)){Ee("Email inv\xE1lido.");return}n.value=u,i.value=f,d(!0);try{await e.setAuthor({name:u,email:f}),a=!0,t.setBadge(null),Ae("Autor salvo.")}catch(h){console.error("[AuthorTile] setAuthor falhou:",h),et("N\xE3o foi poss\xEDvel salvar o autor.")}finally{d(!1)}}return o.addEventListener("click",()=>{c()}),l(),{unsubscribe:()=>{},isConfigured:()=>a}}function vg(t,e,r,n){let i=document.createElement("div");i.className="gl-commit-form";let o=document.createElement("textarea");o.className="gl-commit-message",o.placeholder="Menssage do commit...",o.rows=3,o.setAttribute("aria-label","Mensagem do commit");let a=document.createElement("button");a.type="button",a.className="gl-btn",i.append(o,a),t.setContent(i);let s=!1,d=r.get().length,l=new Set;function c(){let h=o.value.trim().length>0,p=!s&&d>0&&h;a.disabled=!p,a.textContent=d===0?"Nada staged":`Commit (${d})`,t.setBadge(d>0?String(d):null)}async function u(){if(s)return;let h=o.value.trim();if(!h){Ee("Escreva uma mensagem de commit.");return}if(d===0){Ee("Nenhum arquivo staged.");return}if(!n()){Ee("Configure o autor (nome + email) antes de commitar.");return}let p=await e.getAuthor();if(!p){Ee("Configure o autor (nome + email) antes de commitar.");return}s=!0,c();try{await e.commit(h,p),o.value="",Ae("Commit criado.");for(let m of l)m()}catch(m){ae(m)}finally{s=!1,c()}}o.addEventListener("input",c),o.addEventListener("keydown",h=>{(h.ctrlKey||h.metaKey)&&h.key==="Enter"&&(h.preventDefault(),u())}),a.addEventListener("click",()=>{u()});let f=r.subscribe(h=>{d=h.length,c()});return c(),{unsubscribe:f,onCommit:h=>(l.add(h),()=>{l.delete(h)})}}function ea(t,e={}){var d;let r=document.createElement("li");r.className="gl-commit-item";let n=document.createElement("span");n.className="gl-commit-item__hash",n.textContent=t.oid.slice(0,7),n.title=`Copiar hash completo (${t.oid})`,n.setAttribute("role","button"),n.setAttribute("tabindex","0");let i=()=>{var l;cE(t.oid).then(c=>{c&&dg(`Hash copiado: ${t.oid.slice(0,7)}`)}),(l=e.onClickHash)==null||l.call(e,t)};n.addEventListener("click",i),n.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),i())});let o=document.createElement("span");o.className="gl-commit-item__message",o.textContent=t.message.split(`
`)[0],o.title=t.message;let a=document.createElement("span");a.className="gl-commit-item__meta",a.textContent=`${t.author.name} \xB7 ${Ac(t.author.timestamp)}`,r.append(n,o,a);let s=((d=e.tags)==null?void 0:d.filter(l=>l.oid===t.oid))??[];if(s.length>0){let l=document.createElement("span");l.className="gl-commit-item__tag";let c=s.slice(0,2).map(f=>f.name).join(", "),u=s.length>2?` +${s.length-2}`:"";l.textContent=`\u{1F3F7} ${c}${u}`,l.title=s.map(f=>f.name).join(`
`),a.appendChild(document.createTextNode(" \xB7 ")),a.appendChild(l)}return r}function $e(t){let e=document.createElement("li");return e.className="gl-commit-empty",e.textContent=t,e}async function cE(t){var e,r;try{let n=(r=(e=window.acode)==null?void 0:e.require)==null?void 0:r.call(e,"clipboard");if(n!=null&&n.copy)return await n.copy(t),!0}catch{}try{return await navigator.clipboard.writeText(t),!0}catch(n){return console.warn("[commitItem] clipboard indispon\xEDvel:",n),!1}}function Ac(t){let r=Math.floor(Date.now()/1e3)-t;return r<60?"agora":r<3600?`${Math.floor(r/60)} min`:r<86400?`${Math.floor(r/3600)} h`:r<604800?`${Math.floor(r/86400)} d`:new Date(t*1e3).toLocaleDateString("pt-BR",{day:"2-digit",month:"short"})}var lE=30;function xg(t,e){let r=document.createElement("ul");r.className="gl-commit-list",t.setContent(r);let n=0;async function i(){let a=++n;r.innerHTML="",r.appendChild(pe("Loading history..."));try{let[s,d]=await Promise.all([e.log({depth:lE}),e.listTags().catch(()=>[])]);if(a!==n)return;o(s,d)}catch(s){if(a!==n)return;console.error("[CommitsTile] log falhou:",s),r.innerHTML="",r.appendChild($e("Unable to load history.")),t.setBadge(null)}}function o(a,s){if(r.innerHTML="",t.setBadge(a.length?String(a.length):null),a.length===0){r.appendChild($e("No commits yet."));return}for(let d of a)r.appendChild(ea(d,{tags:s}))}return i(),{unsubscribe:()=>{n++},reload:i}}function dE(t,e){if(!t.uri)return null;let r;try{r=Y.uriToPath(t.uri)}catch(o){return console.warn("[FileHistoryTile] uriToPath falhou pra file.uri:",t.uri,o),null}let n=e.endsWith("/")?e:`${e}/`;return r.startsWith(n)&&r.slice(n.length)||null}var uE=30;function _g(t,e,r){let n=document.createElement("ul");n.className="gl-commit-list",t.setContent(n);let i=0;async function o(l){let c=++i;if(!l){t.setBadge(null),s("No file open.");return}let u=dE(l,e.dir);if(!u){t.setBadge(null),s("This file is not within the current repository.");return}n.innerHTML="",n.appendChild(pe("Carregando hist\xF3rico..."));try{let f=await e.log({filepath:u,depth:uE});if(c!==i)return;a(f)}catch(f){if(c!==i)return;if(Yo(f).code==="NotFoundError"){t.setBadge(null),s("No commit has touched this file yet.");return}console.error("[FileHistoryTile] log falhou:",f,{filepath:u}),t.setBadge(null),s("Unable to load the history for this file.")}}function a(l){if(n.innerHTML="",t.setBadge(l.length?String(l.length):null),l.length===0){s("No commit has touched this file yet.");return}for(let c of l)n.appendChild(ea(c))}function s(l){n.innerHTML="",n.appendChild($e(l))}o(r.get());let d=r.subscribe(l=>{o(l)});return{unsubscribe:()=>{i++,d()}}}function Eg(t,e){let r=document.createElement("div");r.className="gl-tags";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-tags-toolbar__btn",o.title="Nova tag",o.setAttribute("aria-label","Nova tag"),o.innerHTML=ln,o.setAttribute("aria-expanded","false"),o.addEventListener("click",()=>g()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Nome da tag (ex.: v1.0.0)",s.setAttribute("aria-label","Nome da tag");let d=document.createElement("label");d.className="gl-tags-form__checkbox";let l=document.createElement("input");l.type="checkbox";let c=document.createElement("span");c.textContent="Anotada (com mensagem)",d.append(l,c);let u=document.createElement("textarea");u.className="gl-tags-form__message",u.placeholder="Mensagem da tag...",u.rows=3,u.hidden=!0,u.setAttribute("aria-label","Mensagem da tag"),l.addEventListener("change",()=>{u.hidden=!l.checked,l.checked&&u.focus()});let f=document.createElement("div");f.className="gl-tags-form__actions";let h=document.createElement("button");h.type="button",h.className="gl-btn gl-btn--secondary",h.textContent="Cancelar",h.addEventListener("click",()=>y());let p=document.createElement("button");p.type="button",p.className="gl-btn gl-btn--primary",p.textContent="Criar tag",p.addEventListener("click",()=>{T()}),f.append(h,p),a.append(s,d,u,f);function m(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function y(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value="",u.value="",l.checked=!1,u.hidden=!0,o.focus()}function g(){a.hidden?m():y()}function v(C){if(!C)return"Escreva um nome pra tag.";if(C==="@")return"Nome de tag inv\xE1lido.";if(C.startsWith("-"))return'Nome de tag n\xE3o pode come\xE7ar com "-".';if(C.startsWith("/")||C.endsWith("/"))return'Nome de tag n\xE3o pode come\xE7ar nem terminar com "/".';if(C.endsWith("."))return'Nome de tag n\xE3o pode terminar com ".".';if(C.includes(".."))return'Nome de tag n\xE3o pode conter "..".';if(C.includes("@{"))return'Nome de tag n\xE3o pode conter "@{".';if(/\s/.test(C))return"Nome de tag n\xE3o pode conter espa\xE7os.";if(/[~^:?*\\[\]]/.test(C))return"Nome de tag inv\xE1lido: sem ~ ^ : ? * [ ] \\ .";for(let I of C.split("/"))if(I.endsWith(".lock"))return'Componente de nome n\xE3o pode terminar com ".lock".';return null}let _=!1;async function T(){if(_)return;let C=s.value.trim(),I=v(C);if(I){Ee(I);return}let B=l.checked,L=u.value.trim();if(B&&!L){Ee("Tag anotada precisa de uma mensagem.");return}let z=null;if(B&&(z=await e.getAuthor(),!z)){Ee("Configure o autor (nome + email) antes de criar uma tag anotada.");return}_=!0,p.disabled=!0,p.textContent="Criando...";try{await e.createTag({name:C,annotated:B,message:B?L:void 0,tagger:z??void 0}),Ae(`Tag "${C}" criada.`),y(),await b()}catch(N){console.error("[TagsTile] createTag falhou:",N),ae(N,`N\xE3o foi poss\xEDvel criar a tag "${C}".`)}finally{_=!1,p.disabled=!1,p.textContent="Criar tag"}}let k=document.createElement("ul");k.className="gl-tags-list",r.append(n,a,k),t.setContent(r);let A=0;async function b(){let C=++A;k.innerHTML="",k.appendChild(pe("Carregando tags..."));try{let I=await e.listTagTargets();if(C!==A)return;let B=await hE(e,I);if(C!==A)return;x(I,B)}catch(I){if(C!==A)return;console.error("[TagsTile] listTags falhou:",I),t.setBadge(null),i.textContent="erro",k.innerHTML="",k.appendChild($e("N\xE3o foi poss\xEDvel carregar as tags."))}}function x(C,I){if(k.innerHTML="",i.textContent=C.length===0?"nenhuma":`${C.length} tag${C.length>1?"s":""}`,t.setBadge(C.length?String(C.length):null),C.length===0){k.appendChild($e("Nenhuma tag neste reposit\xF3rio."));return}let B=[...C].sort((L,z)=>{let N=I.get(L.oid),P=I.get(z.oid);return N&&P?P.author.timestamp-N.author.timestamp:N?-1:P?1:L.name.localeCompare(z.name)});for(let L of B)k.appendChild(w(L,I.get(L.oid)))}function w(C,I){let B=document.createElement("li");B.className="gl-tags-item";let L=document.createElement("span");L.className="gl-tags-item__icon",L.innerHTML=Vo,L.setAttribute("aria-hidden","true");let z=document.createElement("div");z.className="gl-tags-item__body";let N=document.createElement("div");N.className="gl-tags-item__name",N.textContent=C.name;let P=document.createElement("div");if(P.className="gl-tags-item__meta",I){let U=I.message.split(`
`)[0];P.textContent=`${C.oid.slice(0,7)} \xB7 ${U} \xB7 ${Ac(I.author.timestamp)}`,P.title=`${I.author.name} <${I.author.email}>
${I.message}`}else P.textContent=C.oid.slice(0,7),P.title="Commit alvo n\xE3o p\xF4de ser carregado";z.append(N,P);let M=document.createElement("button");return M.type="button",M.className="gl-tags-item__action gl-tags-item__action--delete",M.title=`Deletar tag "${C.name}"`,M.setAttribute("aria-label",`Deletar tag ${C.name}`),M.innerHTML=Xt,M.addEventListener("click",()=>{E(C,B,M)}),B.append(L,z,M),B}async function E(C,I,B){if(window.confirm(`Deletar a tag "${C.name}"?`)){I.classList.add("gl-tags-item--busy"),B.disabled=!0;try{await e.deleteTag(C.name),Ae(`Tag "${C.name}" deletada.`),await b()}catch(z){I.classList.remove("gl-tags-item--busy"),B.disabled=!1,console.error("[TagsTile] deleteTag falhou:",z),ae(z,`N\xE3o foi poss\xEDvel deletar "${C.name}".`)}}}return b(),{unsubscribe:()=>{A++},reload:b}}var fE=4;async function hE(t,e){let r=new Map,n=[...new Set(e.map(a=>a.oid))],i=0;async function o(){for(;i<n.length;){let a=i++,s=n[a];try{let[d]=await t.log({ref:s,depth:1});d&&r.set(s,d)}catch(d){console.warn(`[TagsTile] falha ao ler commit ${s}:`,d)}}}return await Promise.all(Array.from({length:Math.min(fE,n.length)},()=>o())),r}var kg=1;function Cg(t,e){let r=document.createElement("div");r.className="gl-remote";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-changes-toolbar__btn",o.title="Novo remote",o.setAttribute("aria-label","Novo remote"),o.setAttribute("aria-expanded","false"),o.innerHTML=ln,o.addEventListener("click",()=>p()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Nome (ex.: origin)",s.setAttribute("aria-label","Nome do remote");let d=document.createElement("input");d.type="text",d.className="gl-tags-form__name",d.placeholder="URL (ex.: https://github.com/usuario/repo.git)",d.setAttribute("aria-label","URL do remote");let l=document.createElement("div");l.className="gl-tags-form__actions";let c=document.createElement("button");c.type="button",c.className="gl-btn gl-btn--secondary",c.textContent="Cancelar",c.addEventListener("click",()=>h());let u=document.createElement("button");u.type="button",u.className="gl-btn gl-btn--primary",u.textContent="Adicionar",u.addEventListener("click",()=>{g()}),l.append(c,u),a.append(s,d,l);function f(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function h(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value="",d.value=""}function p(){a.hidden?f():h()}let m=!1,y=0;async function g(){if(m)return;if(y>=kg){Ee("Este reposit\xF3rio j\xE1 tem um remote. Remova-o para trocar a URL.");return}let x=s.value.trim(),w=d.value.trim();if(!x){Ee("Escreva um nome pro remote.");return}if(/[\s~^:?*\\[\]]/.test(x)){Ee("Nome de remote inv\xE1lido: sem espa\xE7os nem ~ ^ : ? * [ ] \\ .");return}if(!w){Ee("Escreva a URL do remote.");return}m=!0,u.disabled=!0,u.textContent="Adicionando...";try{await e.addRemote(x,w),Ae(`Remote "${x}" adicionado.`),h(),await T()}catch(E){console.error("[RemoteTile] addRemote falhou:",E),ae(E)}finally{m=!1,u.disabled=!1,u.textContent="Adicionar"}}let v=document.createElement("ul");v.className="gl-tags-list",r.append(n,a,v),t.setContent(r);let _=0;async function T(){let x=++_;try{let w=await e.listRemotes();if(x!==_)return;k(w)}catch(w){if(x!==_)return;console.error("[RemoteTile] listRemotes falhou:",w),t.setBadge(null),i.textContent="erro",v.innerHTML="",v.appendChild($e("N\xE3o foi poss\xEDvel carregar os remotes."))}}function k(x){v.innerHTML="",i.textContent=x.length===0?"nenhum":`${x.length} remote${x.length>1?"s":""}`,t.setBadge(x.length?String(x.length):null),y=x.length;let w=y>=kg;if(o.style.display=w?"none":"",w&&h(),x.length===0){v.appendChild($e('Nenhum remote configurado. Toque em "+" pra adicionar um.'));return}for(let E of x)v.appendChild(A(E))}function A(x){let w=document.createElement("li");w.className="gl-tags-item";let E=document.createElement("span");E.className="gl-tags-item__icon",E.innerHTML=Qm,E.setAttribute("aria-hidden","true");let C=document.createElement("div");C.className="gl-tags-item__body";let I=document.createElement("div");I.className="gl-tags-item__name",I.textContent=x.remote;let B=document.createElement("div");B.className="gl-tags-item__meta",B.textContent=x.url,B.title=x.url,C.append(I,B);let L=document.createElement("button");return L.type="button",L.className="gl-tags-item__action gl-tags-item__action--delete",L.title=`Remover "${x.remote}"`,L.setAttribute("aria-label",`Remover remote ${x.remote}`),L.innerHTML=Xt,L.addEventListener("click",()=>{b(x,w,L)}),w.append(E,C,L),w}async function b(x,w,E){if(window.confirm(`Remover o remote "${x.remote}" (${x.url})?

Isso s\xF3 tira a refer\xEAncia local \u2014 n\xE3o apaga nada no servidor.`)){w.classList.add("gl-tags-item--busy"),E.disabled=!0;try{await e.deleteRemote(x.remote),Ae(`Remote "${x.remote}" removido.`),await T()}catch(I){w.classList.remove("gl-tags-item--busy"),E.disabled=!1,console.error("[RemoteTile] deleteRemote falhou:",I),et(`N\xE3o foi poss\xEDvel remover "${x.remote}".`)}}}return T(),{unsubscribe:()=>{_++},reload:T}}var ta=3e4,Tg="Save changes";function ra(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s).`)),e))])}function Sg(t,e){let r=document.createElement("div");r.className="gl-stashes";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-changes-toolbar__btn",o.title="Guardar mudan\xE7as (stash)",o.setAttribute("aria-label","Guardar mudan\xE7as"),o.setAttribute("aria-expanded","false"),o.innerHTML=ln,o.addEventListener("click",()=>h()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Mensagem do stash (opcional)",s.setAttribute("aria-label","Mensagem do stash");let d=document.createElement("div");d.className="gl-tags-form__actions";let l=document.createElement("button");l.type="button",l.className="gl-btn gl-btn--secondary",l.textContent="Cancelar",l.addEventListener("click",()=>f());let c=document.createElement("button");c.type="button",c.className="gl-btn gl-btn--primary",c.textContent=Tg,c.addEventListener("click",()=>{m()}),d.append(l,c),a.append(s,d);function u(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function f(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value=""}function h(){a.hidden?u():f()}let p=!1;async function m(){if(!p){p=!0,c.disabled=!0,c.textContent="Saving...";try{let w=s.value.trim();await ra(e.stashPush(w||void 0),ta,"save changes to the stash"),Ae("Changes saved in the stash."),f(),await v()}catch(w){console.error("[StashesTile] stashPush failed:",w),ae(w)}finally{p=!1,c.disabled=!1,c.textContent=Tg}}}let y=document.createElement("ul");y.className="gl-tags-list",r.append(n,a,y),t.setContent(r);let g=0;async function v(){let w=++g;try{let E=await e.listStashes();if(w!==g)return;_(E)}catch(E){if(w!==g)return;console.error("[StashesTile] listStashes failed:",E),t.setBadge(null),i.textContent="erro",y.innerHTML="",y.appendChild($e("Unable to load the stashes."))}}function _(w){if(y.innerHTML="",i.textContent=w.length===0?"none":`(${w.length} stash${w.length>1?"es":""})`,t.setBadge(w.length?String(w.length):null),w.length===0){y.appendChild($e("No saved stash."));return}for(let E of w)y.appendChild(k(E))}function T(w){let E=w.replace(/^stash@\{\d+\}:\s*/,"").trim();if(!E)return"No message";let C=E.match(/^(?:WIP on|On)\s+[^:]+:\s*(.+)$/i);return C&&C[1].trim()?C[1].trim():E}function k(w){let E=document.createElement("li");E.className="gl-tags-item gl-stash-item";let C=document.createElement("span");C.className="gl-tags-item__icon",C.innerHTML=Ko,C.setAttribute("aria-hidden","true");let I=document.createElement("div");I.className="gl-tags-item__body";let B=document.createElement("div");B.className="gl-tags-item__name",B.textContent=`stash@{${w.index}}`;let L=document.createElement("div");L.className="gl-tags-item__meta",L.textContent=T(w.label),L.title=w.label,I.append(B,L);let z=document.createElement("div");z.className="gl-changes-item__actions gl-stash-actions";let N=document.createElement("button");N.type="button",N.className="gl-tags-item__action gl-stash-action--primary",N.title="Aplicar e remover da lista (pop)",N.setAttribute("aria-label",`Aplicar e remover stash@{${w.index}}`),N.innerHTML=gi,N.addEventListener("click",()=>{A(w,E,N)});let P=document.createElement("button");P.type="button",P.className="gl-tags-item__action",P.title="Aplicar sem remover da lista",P.setAttribute("aria-label",`Aplicar stash@{${w.index}} (manter na lista)`),P.textContent="A",P.addEventListener("click",()=>{b(w,E,P)});let M=document.createElement("button");return M.type="button",M.className="gl-tags-item__action gl-tags-item__action--delete",M.title="Descartar sem aplicar",M.setAttribute("aria-label",`Descartar stash@{${w.index}}`),M.innerHTML=Xt,M.addEventListener("click",()=>{x(w,E,M)}),z.append(N,P,M),E.append(C,I,z),E}async function A(w,E,C){if(window.confirm(`Aplicar stash@{${w.index}} e remover da lista?

This overwrites the working directory. If a conflict occurs, isomorphic-git does not abort automatically \u2014 you resolve it manually afterward.`)){E.classList.add("gl-tags-item--busy"),C.disabled=!0;try{await ra(e.stashPop(w.index),ta,`aplicar e remover stash@{${w.index}}`),Ae("Stash applied and removed"),await v()}catch(B){E.classList.remove("gl-tags-item--busy"),C.disabled=!1,console.error("[StashesTile] stashPop falhou:",B),ae(B)}}}async function b(w,E,C){if(window.confirm(`Aplicar stash@{${w.index}} sem remover da lista?

Isso sobrescreve o working dir. Se der conflito, o isomorphic-git n\xE3o aborta sozinho \u2014 voc\xEA resolve na m\xE3o depois.`)){E.classList.add("gl-tags-item--busy"),C.disabled=!0;try{await ra(e.stashApply(w.index),ta,`aplicar stash@{${w.index}}`),Ae("Stash aplicado (ainda est\xE1 na lista)."),await v()}catch(B){E.classList.remove("gl-tags-item--busy"),C.disabled=!1,console.error("[StashesTile] stashApply falhou:",B),ae(B)}}}async function x(w,E,C){if(window.confirm(`Descartar stash@{${w.index}} sem aplicar?

Isso n\xE3o pode ser desfeito.`)){E.classList.add("gl-tags-item--busy"),C.disabled=!0;try{await ra(e.stashDrop(w.index),ta,`descartar stash@{${w.index}}`),Ae("Stash discarded."),await v()}catch(B){E.classList.remove("gl-tags-item--busy"),C.disabled=!1,console.error("[StashesTile] stashDrop failed:",B),et(`N\xE3o foi poss\xEDvel descartar stash@{${w.index}}.`)}}}return v(),{unsubscribe:()=>{g++},reload:v}}var na=`# Secrets \u2014 never commit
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
`,Ic=[{id:"node",label:"Node / JS / TS",content:`# Dependencies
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

${na}`},{id:"acode-plugin",label:"Acode Plugin",content:`# Dependencies
node_modules/
dist

# plugin.zip is generated by pack \u2014 do not commit.
# dist/ is intentionally committed: Acode loads the plugin from it.
plugin.zip

${na}`},{id:"python",label:"Python",content:`__pycache__/
*.py[cod]
.venv/
venv/
*.egg-info/
.pytest_cache/
dist/
build/

${na}`},{id:"basic",label:"Basic (any project)",content:na}],pE=`# Normalize line endings (Termux, Windows and plugin)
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
`;function mE(t){return`# ${((t.split(/[\\/]/).filter(Boolean).pop()??"project").replace(/\.git$/,"")||"project").replace(/[`#*_[\]<>]/g,"")||"project"}

Short project description.

## How to run


## How to contribute

`}var gE=[{title:"Small, frequent commits",text:"One commit per idea. Short imperative message, preferably with a prefix: feat:, fix:, docs:, chore:."},{title:"One branch per task",text:"Keep main always working and work on branches like feat/name or fix/name."},{title:"Secrets never go in",text:"Tokens and .env live in .gitignore. If a secret was already committed, revoke it: deleting afterwards doesn't clean the history."},{title:".gitignore after the fact",text:"It doesn't affect files that are already tracked. To stop tracking without deleting from disk, use git rm --cached <file> in Termux."},{title:"Review before committing",text:"Check the Changes list, stage only what belongs to the commit and read the summary before confirming."},{title:"Large binaries",text:"Avoid committing heavy images and videos: the repository only grows. For that there's Git LFS (available only in Termux)."},{title:"Termux and plugin together",text:"If Termux shows 'mode change' on everything, file modes diverged. Use git config core.fileMode false or normalize with update-index --chmod."},{title:"Pull before push",text:"Bring remote changes in before sending yours, to avoid conflicts at the worst moment."}];async function ia(t){try{return await window.fs.promises.stat(t),!0}catch(e){if((e==null?void 0:e.code)==="ENOENT")return!1;let n=e instanceof Error?e:new Error(String(e));throw Object.assign(n,{path:t})}}async function wi(t,e){try{return await e()}catch(r){return console.warn(`[StartGuide] check failed (${t}):`,r),null}}async function Rc(t,e){try{await window.fs.promises.writeFile(t,e,{flag:"wx"});return}catch(r){let n=r==null?void 0:r.code;if(n==="EEXIST")return;if(n!=="EINVAL"&&n!=="ENOTSUP")throw r}await ia(t)||await window.fs.promises.writeFile(t,e)}async function wE(t){let e=t.dir,r=await wi(".gitignore",()=>ia(`${e}/.gitignore`)),n=await wi(".gitattributes",()=>ia(`${e}/.gitattributes`)),i=await wi("readme.md",()=>ia(`${e}/readme.md`)),o=await wi("author",async()=>await t.getAuthor()!==null),a=await wi("remote",async()=>(await t.listRemotes()).length>0);return{gitignore:r,gitattributes:n,readme:i,author:o,remote:a}}function Ag(t,e,r={}){let n=document.createElement("div");n.className="gl-guide",t.setContent(n);let i=!1,o=!1,a=!1,s=0,d=Ic[0].id;function l(m,y){let g=document.createElement("button");return g.type="button",g.className="gl-btn gl-btn--secondary gl-guide__btn",g.textContent=m,g.addEventListener("click",y),g}function c(m){var k;let y=document.createElement("div");y.className="gl-guide__item";let g=document.createElement("span");g.className="gl-guide__mark",m.state===!0?(g.textContent="\u2713",g.classList.add("is-done")):m.state===null?(g.textContent="?",g.classList.add("is-unknown")):g.textContent="\u25CB";let v=document.createElement("div");v.className="gl-guide__body";let _=document.createElement("div");_.className="gl-guide__title",_.textContent=m.title;let T=document.createElement("div");if(T.className="gl-guide__hint",T.textContent=m.state===null?"Couldn't verify right now. Will retry when this tile is reopened.":m.state?m.doneHint:m.todoHint,v.append(_,T),m.state===!1&&((k=m.actions)!=null&&k.length)){let A=document.createElement("div");A.className="gl-guide__actions",A.append(...m.actions),v.appendChild(A)}return y.append(g,v),y}async function u(m,y){var g;try{await y(),(g=r.onFilesChanged)==null||g.call(r)}catch(v){let _=v instanceof Error?v.message:String(v);et(`${m}: ${_}`)}finally{i||h()}}function f(m){n.innerHTML="";let y=Object.values(m),g=y.filter(E=>E===!1).length,v=y.filter(E=>E===null).length;a=v>0,t.setBadge(g>0?String(g):v>0?"?":null);let _=document.createElement("div");_.className="gl-guide__header";let T=y.filter(E=>E===!0).length,k=document.createElement("span");k.className="gl-guide__progress",k.textContent=`${T}/${y.length} completed`,_.append(k),n.appendChild(_);let A=document.createElement("select");A.className="gl-guide__select",A.setAttribute("aria-label",".gitignore template");for(let E of Ic){let C=document.createElement("option");C.value=E.id,C.textContent=E.label,C.selected=E.id===d,A.appendChild(C)}if(A.addEventListener("change",()=>{d=A.value}),n.appendChild(c({state:m.gitignore,title:".gitignore",doneHint:"Exists. Check that it covers dependencies, builds and secrets.",todoHint:"Defines what Git ignores: dependencies, builds and secrets.",actions:[A,l("Create .gitignore",()=>{u("Error creating .gitignore",async()=>{let E=Ic.find(C=>C.id===d);await Rc(`${e.dir}/.gitignore`,E.content)})})]})),n.appendChild(c({state:m.gitattributes,title:".gitattributes",doneHint:"Exists.",todoHint:"Normalizes line endings and marks images/binaries.",actions:[l("Create .gitattributes",()=>{u("Error creating .gitattributes",()=>Rc(`${e.dir}/.gitattributes`,pE))})]})),m.gitattributes===!1){let E=document.createElement("div");E.className="gl-guide__hint gl-guide__note",E.textContent=".gitattributes applies to Termux's git; the plugin ignores it.",n.appendChild(E)}n.appendChild(c({state:m.readme,title:"readme.md",doneHint:"Exists.",todoHint:"Explains what the project does and how to run it.",actions:[l("Create readme.md",()=>{u("Error creating readme.md",()=>Rc(`${e.dir}/readme.md`,mE(e.dir)))})]})),n.appendChild(c({state:m.author,title:"Author (name and email)",doneHint:"Configured.",todoHint:"Goes into every commit. Set it in the Author tile."})),n.appendChild(c({state:m.remote,title:"Remote (backup)",doneHint:"A remote is configured.",todoHint:"A copy outside the phone. Add one in the Remote tile."}));let b=document.createElement("details");b.className="gl-guide__tips";let x=document.createElement("summary");x.textContent="Best-practice tips",b.appendChild(x);let w=document.createElement("ul");for(let E of gE){let C=document.createElement("li"),I=document.createElement("strong");I.textContent=E.title,C.append(I,document.createTextNode(` \u2014 ${E.text}`)),w.appendChild(C)}b.appendChild(w),n.appendChild(b)}async function h(){if(i)return;let m=++s;n.innerHTML="",n.appendChild(pe("Checking repository..."));let y=await wE(e);i||m!==s||f(y)}let p=null;return typeof IntersectionObserver>"u"?(o=!0,h()):(p=new IntersectionObserver(m=>{var g;(((g=m[m.length-1])==null?void 0:g.isIntersecting)??!1)&&(!o||a)&&(o=!0,h())}),p.observe(n)),{unsubscribe:()=>{i=!0,s++,p==null||p.disconnect()},reload:h}}var oa=class{constructor(e,r={}){this.headWatcher=null;this.activeFileWatcher=null;this.changesHandle=null;this.cleanups=[];this.isVisible=!1;this.renderedReadyDir=null;this.statusBarHandle=null;this.contentEl=null;this.activeRepo=null;this.container=e,this.onCommitHook=r.onCommit,this.repoWatcher=new Cr,this.unsubscribeRepo=this.repoWatcher.subscribe(n=>this.render(n)),this.render(this.repoWatcher.get())}render(e){if(!(e.status==="ready"&&this.renderedReadyDir===e.dir))switch(this.teardownReady(),this.container.innerHTML="",this.renderedReadyDir=e.status==="ready"?e.dir:null,this.container.classList.add("gl-sidebar"),this.container.style.display="flex",this.container.style.flexDirection="column",this.container.style.height="100%",this.container.style.overflow="hidden",this.contentEl=document.createElement("div"),this.contentEl.className="gl-sidebar__content scroll",this.contentEl.style.flex="1",this.contentEl.style.overflowY="auto",this.contentEl.style.minHeight="0",this.statusBarHandle=cg(),this.container.appendChild(this.contentEl),this.container.appendChild(this.statusBarHandle.element),e.status){case"loading":this.contentEl.appendChild(pe("Checking repository...")),this.statusBarHandle.setStatus("Checking repository...","info");break;case"no-folder":this.contentEl.appendChild(this.renderMessage("No directory open. Open a project.","info",Cc)),this.statusBarHandle.setStatus("No folder open","info");break;case"multiple-folders":this.contentEl.appendChild(this.renderMessage("Multiple directories open. Select only one.","warning",Xo)),this.statusBarHandle.setStatus("Multiple folders open","warning");break;case"not-a-repo":this.contentEl.appendChild(this.renderNotARepo(e.dir)),this.statusBarHandle.setStatus("Not a Git repository","warning");break;case"ready":this.contentEl.appendChild(this.renderReady(e.dir)),this.statusBarHandle.setStatus("Graph \xB7 Commits","accent");break}}renderMessage(e,r="info",n){let i=document.createElement("div");if(i.className=`gl-message gl-message--${r}`,n){let a=document.createElement("span");a.className="gl-message__icon",a.innerHTML=n,a.setAttribute("aria-hidden","true"),i.appendChild(a)}let o=document.createElement("span");return o.className="gl-message__text",o.textContent=e,i.appendChild(o),i}renderNotARepo(e){let r=document.createElement("div");r.className="gl-not-a-repo",r.textContent="The folder currently open doesn't have a Git repository.";let n=document.createElement("div");n.className="gl-not-a-repo__icon",n.innerHTML=Zo,r.appendChild(n);let i=document.createElement("button");return i.type="button",i.className="gl-btn gl-btn--secondary",i.textContent="Inicializar reposit\xF3rio",i.addEventListener("click",()=>this.handleInit(e,i)),r.appendChild(i),r}async handleInit(e,r){r.disabled=!0,r.textContent="Starting...";try{await new It(e).initRepository(qo),await this.repoWatcher.refreshNow()}catch(n){let i=n instanceof Error?n.message:String(n);et(`Error while starting: ${i}`)}finally{r.isConnected&&(r.disabled=!1,r.textContent="Initialize repository")}}renderReady(e){let r=document.createElement("div");r.className="gl-ready";let n=new It(e);this.activeRepo=n,this.headWatcher=new Ei(n),this.isVisible&&this.headWatcher.start(),this.activeFileWatcher=new ki;let i=new Se({title:"Start Guide",defaultOpen:!1,icon:Km,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(i.element);let o=Ag(i,n,{onFilesChanged:()=>l.reload()});this.cleanups.push(o.unsubscribe);let a=new Se({title:"Branch",defaultOpen:!1,icon:Zo,accentColor:"var(--accent-color)",highlightOpen:!0});a.setContent(pe("Loading branches...")),r.appendChild(a.element),this.cleanups.push(ug(a,n,this.headWatcher));let s=new Se({title:"Changes",defaultOpen:!1,icon:eg,accentColor:"var(--accent-color)",highlightOpen:!0});s.setContent(pe("Loading changes...")),r.appendChild(s.element);let d=new Se({title:"Staged Files",defaultOpen:!1,icon:tg,accentColor:"var(--accent-color)",highlightOpen:!0});d.setContent(pe("Loading staged...")),r.appendChild(d.element);let l=yg(s,d,n,this.headWatcher);this.changesHandle=l,this.cleanups.push(l.unsubscribe);let c=new Se({title:"Author",defaultOpen:!1,icon:kc,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(c.element);let u=bg(c,n);this.cleanups.push(u.unsubscribe);let f=new Se({title:"Commit",defaultOpen:!1,icon:Xm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(f.element);let h=vg(f,n,l.stagedStore,u.isConfigured);this.cleanups.push(h.unsubscribe);let p=new Se({title:"Commits Recentes",defaultOpen:!1,icon:Ym,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(p.element);let m=xg(p,n);this.cleanups.push(m.unsubscribe),this.cleanups.push(h.onCommit(()=>{l.reload(),m.reload()}));let y=new Se({title:"File History",defaultOpen:!1,icon:ag,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(y.element);let g=_g(y,n,this.activeFileWatcher);this.cleanups.push(g.unsubscribe);let v=new Se({title:"Tags",defaultOpen:!1,icon:Vo,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(v.element),v.setContent(pe("Loading tags..."));let _=Eg(v,n);this.cleanups.push(_.unsubscribe),this.cleanups.push(h.onCommit(()=>{_.reload()}));let T=new Se({title:"Remote",defaultOpen:!1,icon:Jm,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(T.element);let k=Cg(T,n);this.cleanups.push(k.unsubscribe);let A=new Se({title:"Stashes",defaultOpen:!1,icon:Ko,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(A.element);let b=Sg(A,n);this.cleanups.push(b.unsubscribe);let x=[{title:"Contributors",defaultOpen:!1,icon:kc,accentColor:"var(--git-ignored)",highlightOpen:!0},{title:"Worktree",defaultOpen:!1,icon:Zo,accentColor:"var(--git-ignored)",highlightOpen:!0},{title:"Repositories",defaultOpen:!1,icon:Cc,accentColor:"var(--git-ignored)",highlightOpen:!0},{title:"Search & Compare",defaultOpen:!1,icon:rg,accentColor:"var(--git-ignored)",highlightOpen:!0}];for(let w of x){let E=new Se(w);E.setContent("Em constru\xE7\xE3o..."),r.appendChild(E.element)}return this.cleanups.push(h.onCommit(()=>{var w;l.reload(),m.reload(),_.reload(),(w=this.onCommitHook)==null||w.call(this)})),r}teardownReady(){var e,r;for(let n of this.cleanups)try{n()}catch(i){console.warn("[Sidebar] erro em cleanup:",i)}this.cleanups=[],(e=this.activeFileWatcher)==null||e.destroy(),this.activeFileWatcher=null,(r=this.headWatcher)==null||r.destroy(),this.headWatcher=null,this.changesHandle=null,this.activeRepo=null}setVisible(e){var r,n;this.isVisible=e,e?(r=this.headWatcher)==null||r.start():(n=this.headWatcher)==null||n.stop()}getActiveRepo(){return this.activeRepo}refreshHeadNow(){var e,r;(e=this.headWatcher)==null||e.tick(),(r=this.changesHandle)==null||r.reload()}destroy(){this.teardownReady(),this.unsubscribeRepo(),this.repoWatcher.destroy()}};var yE=/^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/,Ig=new Map,Rg=()=>!0;function _r(t,e,r=40){let n=document.createElement("span");return n.className="gl-avatar",n.style.width=`${r}px`,n.style.height=`${r}px`,n.style.backgroundColor=`hsl(${kE(e||t)} 45% 40%)`,n.textContent=EE(t),n.title=t,Rg()&&bE(e,r).then(i=>{i&&(n.style.backgroundImage=`url("${i}")`,n.textContent="")}),n}function Og(t){Rg=t}function aa(...t){let e=document.createElement("div");e.className="gl-sheet-head";let r=document.createElement("div");return r.className="gl-sheet-text",r.append(...t),e.append(r),e}function bE(t,e){let r=`${t.trim().toLowerCase()}|${e}`,n=Ig.get(r);return n||(n=vE(t,e).catch(()=>null),Ig.set(r,n)),n}async function vE(t,e){let r=await xE(t,e*2);return r?new Promise(n=>{let i=new Image;i.onload=()=>n(r),i.onerror=()=>n(null),i.src=r}):null}async function xE(t,e){var o;let r=t.trim().toLowerCase();if(!r)return null;let n=(o=yE.exec(r))==null?void 0:o[1];return n?`https://github.com/${n}.png?size=${e}`:`https://www.gravatar.com/avatar/${await _E(r)}?s=${e}&d=404`}async function _E(t){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(e),r=>r.toString(16).padStart(2,"0")).join("")}function EE(t){return t.trim().split(/[\s._-]+/).filter(Boolean).slice(0,2).map(r=>r.charAt(0).toUpperCase()).join("")||"?"}function kE(t){let e=0;for(let r of t)e=(e*31+r.charCodeAt(0))%360;return e}function Bg(t){if(t==="")return[];let e=t.split(`
`);return e[e.length-1]===""&&e.pop(),e}function Pg(t,e){let r=Bg(t),n=Bg(e),i=0;for(;i<r.length&&i<n.length&&r[i]===n[i];)i++;let o=0;for(;o<r.length-i&&o<n.length-i&&r[r.length-1-o]===n[n.length-1-o];)o++;let a=r.slice(i,r.length-o),s=n.slice(i,n.length-o),d=s.length+1;if((a.length+1)*d>2e6)return null;let l=new Uint32Array((a.length+1)*d);for(let p=a.length-1;p>=0;p--)for(let m=s.length-1;m>=0;m--)l[p*d+m]=a[p]===s[m]?l[(p+1)*d+m+1]+1:Math.max(l[(p+1)*d+m],l[p*d+m+1]);let c=p=>({type:" ",text:p}),u=r.slice(0,i).map(c),f=0,h=0;for(;f<a.length||h<s.length;)f<a.length&&h<s.length&&a[f]===s[h]?(u.push(c(a[f])),f++,h++):f<a.length&&(h===s.length||l[(f+1)*d+h]>=l[f*d+h+1])?u.push({type:"-",text:a[f++]}):u.push({type:"+",text:s[h++]});return u.concat(r.slice(r.length-o).map(c))}function Ng(t,e=3){let r=new Array(t.length).fill(!1);t.forEach((i,o)=>{if(i.type!==" ")for(let a=Math.max(0,o-e);a<=Math.min(t.length-1,o+e);a++)r[a]=!0});let n=[];return t.forEach((i,o)=>{var a;r[o]?n.push(i):((a=n[n.length-1])==null?void 0:a.type)!=="gap"&&n.push({type:"gap",text:"\u22EF"})}),n}function Fg(t){let e=new Map;for(let o of t)e.set(o.oid,o);let r=new Map;for(let o of e.values())for(let a of new Set(o.parent??[]))e.has(a)&&r.set(a,(r.get(a)??0)+1);let n=[...e.values()].filter(o=>!r.has(o.oid)),i=[];for(;n.length>0;){let o=0;for(let s=1;s<n.length;s++)n[s].author.timestamp>n[o].author.timestamp&&(o=s);let[a]=n.splice(o,1);i.push(a);for(let s of new Set(a.parent??[])){let d=e.get(s);if(!d)continue;let l=(r.get(s)??0)-1;r.set(s,l),l===0&&n.push(d)}}return i}function $g(t){let e=t.indexOf(null);return e===-1?t.length:e}function Mg(t){let e=[],r=0;return t.map(n=>{let i=[],o=e.findIndex(l=>(l==null?void 0:l.oid)===n.oid),a=o===-1?$g(e):o,s=o===-1?r++:e[a].color,d=a+1;for(e.forEach((l,c)=>{if(!l)return;let u=l.oid===n.oid?a:c;i.push({half:"top",from:c,to:u,color:l.color}),d=Math.max(d,c+1)}),e.forEach((l,c)=>{(l==null?void 0:l.oid)===n.oid&&(e[c]=null)}),e.forEach((l,c)=>{l&&i.push({half:"bottom",from:c,to:c,color:l.color})}),[...new Set(n.parent??[])].forEach((l,c)=>{let u=a;c>0?(u=e.findIndex(f=>(f==null?void 0:f.oid)===l),u===-1&&(u=$g(e),e[u]={oid:l,color:r++})):e[a]={oid:l,color:s},i.push({half:"bottom",from:a,to:u,color:e[u].color}),d=Math.max(d,u+1)});e.length>0&&!e[e.length-1];)e.pop();return{commit:n,lane:a,color:s,segments:i,width:d}})}var Oc=50,ca=44,dn=14,CE=24,TE=28,Lg=["#4a9eff","#f06c8a","#3ccb7f","#e2b93d","#b07cff","#ff8c42"],Bc="http://www.w3.org/2000/svg",la=t=>Lg[t%Lg.length];async function SE(t,e){var l;let n=["HEAD",...await t.listBranches()],[i,o,a]=await Promise.all([Promise.all(n.map(c=>t.log({ref:c,depth:e}).catch(()=>[]))),Dg(()=>{var c;return(c=t.currentBranch)==null?void 0:c.call(t)},null),Dg(()=>{var c;return(c=t.listTagTargets)==null?void 0:c.call(t)},[])]),s=new Map;n.forEach((c,u)=>{let f=i[u][0];u===0||!f||s.set(f.oid,[...s.get(f.oid)??[],c])});let d=new Map;for(let c of a)d.set(c.oid,[...d.get(c.oid)??[],c.name]);return{rows:Mg(Fg(i.flat())),refs:s,tags:d,current:o,headOid:((l=i[0][0])==null?void 0:l.oid)??null,hasMore:i.some(c=>c.length===e)}}async function Dg(t,e){try{return await t()??e}catch{return e}}function ee(t,e,r){let n=document.createElement(t);return n.style.cssText=e,r!==void 0&&(n.textContent=r),n}function AE(t,e){let r=document.createElementNS(Bc,"svg");r.setAttribute("width",String(e*dn)),r.setAttribute("height",String(ca)),r.style.flexShrink="0",r.style.overflow="visible";let n=a=>a*dn+dn/2,i=ca/2;for(let a of t.segments){let[s,d]=a.half==="top"?[0,i]:[i,ca],l=(s+d)/2,c=document.createElementNS(Bc,"path");c.setAttribute("d",`M ${n(a.from)} ${s} C ${n(a.from)} ${l} ${n(a.to)} ${l} ${n(a.to)} ${d}`),c.setAttribute("stroke",la(a.color)),c.setAttribute("stroke-width","2"),c.setAttribute("fill","none"),c.setAttribute("stroke-linecap","square"),r.appendChild(c)}let o=document.createElementNS(Bc,"circle");return o.setAttribute("cx",String(n(t.lane))),o.setAttribute("cy",String(i)),o.setAttribute("r","4"),o.setAttribute("fill",la(t.color)),r.appendChild(o),r}function sa(t,e,r=""){return ee("span",`border:1px solid ${e};border-radius:8px;padding:0 6px;font-size:10px;${r}`,t)}function IE(t,e,r){let{commit:n}=t,i=la(t.color),o=`background:${i};color:#fff;font-weight:bold;`,a=ee("div",`display:flex;align-items:center;gap:6px;height:${ca}px;padding:0 8px;`);a.appendChild(AE(t,e)),a.appendChild(_r(n.author.name,n.author.email,CE));let s=ee("div","flex:1;min-width:0;"),d=ee("div","display:flex;gap:4px;align-items:center;white-space:nowrap;font-size:13px;");r.detachedHead&&d.appendChild(sa("HEAD",i,o));for(let u of r.branches)d.appendChild(u===r.current?sa(`\u25CF ${u}`,i,o):sa(u,i));for(let u of r.tags)d.appendChild(sa(`\u{1F3F7} ${u}`,i,"border-style:dashed;"));d.appendChild(ee("span","overflow:hidden;text-overflow:ellipsis;",n.message.split(`
`)[0]));let l=new Date(n.author.timestamp*1e3).toLocaleDateString(),c=ee("div","font-size:11px;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",`${n.oid.slice(0,7)} \xB7 ${n.author.name} \xB7 ${l}`);return s.append(d,c),a.appendChild(s),a}var RE={added:["A","#3ccb7f"],modified:["M","#e2b93d"],deleted:["D","#f06c8a"]},Pc=20,OE=2e5,Nc=500,BE={"+":"background:rgba(60,203,127,0.18);","-":"background:rgba(240,108,138,0.18);"," ":"",gap:"opacity:0.5;text-align:center;"};async function PE(t,e,r,n){n.textContent="Loading diff...";try{let{before:i,after:o}=await t.fileVersions(e,r),a=[i,o].filter(c=>c!==null);if(a.some(c=>c.length>OE)){n.textContent="File too large to show diff.";return}if(a.some(c=>c.includes(0))){n.textContent="Binary file.";return}let s=c=>c?new TextDecoder().decode(c):"",d=Pg(s(i),s(o));if(!d){n.textContent="Change too large to show diff.";return}if(!d.some(c=>c.type!==" ")){n.textContent="No text changes.";return}let l=Ng(d);n.replaceChildren();for(let c of l.slice(0,Nc)){let u=c.type==="gap"?"":`${c.type} `;n.appendChild(ee("div",BE[c.type],u+c.text))}l.length>Nc&&n.appendChild(ee("div","opacity:0.6;",`Diff truncated at ${Nc} lines.`))}catch(i){console.error("[CommitGraph] diff failed:",i),n.textContent="Could not load diff."}}function Hg(t,e,r){let[n,i]=RE[r.status],o=ee("div",""),a=ee("div","display:flex;gap:6px;padding:5px 0;");a.append(ee("b",`color:${i};`,n),ee("span","min-width:0;",r.path)),o.appendChild(a);let s=null;return a.addEventListener("click",()=>{if(s){s.remove(),s=null;return}s=ee("div","font-family:monospace;font-size:11px;white-space:pre-wrap;border:1px solid rgba(128,128,128,0.4);border-radius:4px;padding:4px;"),o.appendChild(s),PE(t,e,r.path,s)}),o}function NE(t,e,r,n){let{commit:i}=t,o=ee("div","display:flex;gap:6px;padding:0 8px;"),a=ee("div",`position:relative;flex-shrink:0;width:${e*dn}px;`);for(let p of t.segments){if(p.half!=="bottom")continue;let m=p.to*dn+dn/2-1;a.appendChild(ee("span",`position:absolute;top:0;bottom:0;width:2px;left:${m}px;background:${la(p.color)};`))}let s=ee("div","flex:1;min-width:0;font-size:12px;padding:4px 0 12px;overflow-wrap:anywhere;user-select:text;"),d=new Date(i.author.timestamp*1e3).toLocaleString(),l=i.message.trim(),c=l.split(`
`).slice(1).join(`
`).trim(),u=n?l:c;u&&s.appendChild(ee("div","white-space:pre-wrap;font-size:13px;margin-bottom:8px;",u));let f=ee("div","display:flex;align-items:center;gap:8px;opacity:0.6;");f.append(_r(i.author.name,i.author.email,TE),ee("span","",`${i.author.name} <${i.author.email}>`)),s.append(f,ee("div","opacity:0.6;",d),ee("div","opacity:0.6;",i.oid));let h=ee("div","margin-top:8px;","Loading files...");return s.appendChild(h),r.changedFiles(i.oid).then(p=>{var y;let m=(((y=i.parent)==null?void 0:y.length)??0)>1?" (relative to first parent)":"";h.replaceChildren(ee("div","font-weight:bold;",`${p.length} file(s) changed${m}`));for(let g of p.slice(0,Pc))h.appendChild(Hg(r,i.oid,g));if(p.length>Pc){let g=ee("button","display:block;margin:8px 0;padding:6px 12px;",`Show all (${p.length})`);g.addEventListener("click",()=>{g.remove();for(let v of p.slice(Pc))h.appendChild(Hg(r,i.oid,v))}),h.appendChild(g)}},p=>{console.error("[CommitGraph] failed to list files:",p),h.textContent="Could not list files."}),o.append(a,s),o}function Ug(t){let e=0;async function r(n,i=Oc){let o=++e,a=s=>t.replaceChildren(ee("p","padding:16px;text-align:center;",s));if(!n){a("No active repository. Open the Git Lens tab and try again.");return}i===Oc&&a("Loading histories...");try{let{rows:s,refs:d,tags:l,current:c,headOid:u,hasMore:f}=await SE(n,i);if(o!==e)return;if(s.length===0){a("No commits yet.");return}let h=Math.max(...s.map(m=>m.width)),p=document.createDocumentFragment();for(let m of s){let y=ee("div",""),g=m.commit.oid,v={branches:d.get(g)??[],tags:l.get(g)??[],current:c,detachedHead:c===null&&g===u},_=IE(m,h,v),T=null;_.addEventListener("click",()=>{var k,A;if(T)T.remove(),T=null;else{let b=(A=(k=_.lastElementChild)==null?void 0:k.firstElementChild)==null?void 0:A.lastElementChild,x=!!b&&b.scrollWidth>b.clientWidth;T=NE(m,h,n,x),y.appendChild(T)}}),y.appendChild(_),p.appendChild(y)}if(f){let m=ee("button","display:block;margin:12px auto;padding:8px 16px;","Load more");m.addEventListener("click",()=>{r(n,i+Oc)}),p.appendChild(m)}t.replaceChildren(p)}catch(s){if(o!==e)return;console.error("[CommitGraph] failed to load:",s),a("Could not load history.")}}return{load:r}}var Gg="gitlens-page";function zg(t){let e=acode.require("page"),r=acode.require("actionStack"),n=!1,i,o=tag("span",{className:"icon  arrow_back",dataset:{action:"back-btn"},onclick:()=>l()});i=e("GitLens",{lead:o});let a=tag("div",{className:"gitlens-page__body scroll"});a.style.cssText="height:100%;overflow-y:auto;",i.appendBody(a);let s=Ug(a);function d(){n||(n=!0,r.push({id:Gg,action:l}),app.append(i),s.load(t()).catch(c=>console.error("[GitLens] load:",c)))}function l(){n&&(n=!1,r.remove(Gg),i.hide())}return{page:i,open:d,close:l}}var $c=[{key:"userName",label:"Nome (git config)",type:"text"},{key:"userEmail",label:"Email (git config)",type:"email"},{key:"defaultRemote",label:"Remote padr\xE3o",type:"text"},{key:"defaultBranch",label:"Branch padr\xE3o",type:"text"},{key:"gitlabHost",label:"Host do GitLab",type:"text"},{key:"autoFetchInterval",label:"Intervalo de fetch (ms)",type:"number"},{key:"diffTool",label:"Ferramenta de diff",type:"text"},{key:"excludeGlobs",label:"Pastas fora do scan",type:"text"},{key:"blameEnabled",label:"Blame no editor",type:"boolean"},{key:"changeMarks",label:"Marcas de mudan\xE7a no editor",type:"boolean"},{key:"showBlameInline",label:"Blame no fim da linha",type:"boolean"},{key:"blameGutterPosition",label:"Barras do blame na margem",type:"select",options:[["left","Borda esquerda"],["inner","Junto ao c\xF3digo"],["off","Ocultas"]]},{key:"showAvatarPhotos",label:"Author photos (Gravatar / GitHub)",type:"boolean"},{key:"enableStatusBar",label:"Status bar",type:"boolean"},{key:"enableNotifications",label:"Notifica\xE7\xF5es",type:"boolean"},{key:"githubToken",label:"Token do GitHub",type:"password"},{key:"gitlabToken",label:"Token do GitLab",type:"password"}];var da=acode.require("settings"),Fc={githubToken:"",gitlabToken:"",gitlabHost:"https://gitlab.com",defaultRemote:"origin",defaultBranch:"main",userName:"",userEmail:"",autoFetchInterval:3e3,blameEnabled:!0,showBlameInline:!0,blameGutterPosition:"left",changeMarks:!0,showAvatarPhotos:!0,enableStatusBar:!0,enableNotifications:!0,diffTool:"native",excludeGlobs:"node_modules,dist,.git"},ua="gitlens.config",Ze={getAll(){let t=da.get(ua);return{...Fc,...t??{}}},get(t){return this.getAll()[t]},set(t,e){let r={...this.getAll(),[t]:e};da.update({[ua]:r})},setMany(t){let e={...this.getAll(),...t};da.update({[ua]:e})},reset(){da.update({[ua]:Fc})},defaults:Fc};async function $E(){let t=navigator.userAgent+"gitlens-acode",e=new TextEncoder,r=await crypto.subtle.importKey("raw",e.encode(t),{name:"PBKDF2"},!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:e.encode("gitlens-salt"),iterations:1e5,hash:"SHA-256"},r,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}function jg(t){return btoa(String.fromCharCode(...new Uint8Array(t)))}async function Wg(t,e){if(!e){Ze.set(t,"");return}let r=await $E(),n=crypto.getRandomValues(new Uint8Array(12)),i=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},r,new TextEncoder().encode(e)),o=`${jg(n.buffer)}:${jg(i)}`;Ze.set(t,o)}var t0=it(pn());var Hc=it(pn());var Mc=class extends Error{constructor(...e){super(...e)}};function Ue(t,e="Unknown Error"){return class extends Mc{constructor(...r){super(...r),this.code=t,this.name=t,this.message?this.message=t+": "+this.message:this.message=t+": "+FE(this.code,e)}}}var qg=Ue("EEXIST","File or directory already exists."),yi=Ue("ENOENT","No such file or directory."),Zg=Ue("ENOTDIR","Expected a directory but found a file."),JT=Ue("ENOTEMPTY","Directory is not empty."),QT=Ue("ETIMEDOUT","Operation timed out."),eS=Ue("EACCES","Permission denied."),tS=Ue("EISDIR","Expected a file but found a directory."),rS=Ue("REPO_ERROR"),nS=Ue("NO_FOLDER_SELECTED","No folder is currently selected."),iS=Ue("MULTIPLE_FOLDER_SELECTED","Multiple folders are selected."),oS=Ue("REPO_NOT_FOUND","Git repository not found."),aS=Ue("REPO_NOT_INITIALIZED","Git repository not initialized."),sS=Ue("REPO_HAS_INITIALIZED","The selected folder is already a Git repository. Please refresh.");function FE(t,e="Unknown error"){switch(t){case"REPO_ERROR":return"Repository Error";case"NO_FOLDER_SELECTED":return"No folder is currently selected.";case"MULTIPLE_FOLDER_SELECTED":return"Multiple folders are selected.";case"REPO_NOT_FOUND":return"Git repository not found.";case"REPO_NOT_INITIALIZED":return"Git repository not initialized.";case"REPO_HAS_INITIALIZED":return"The selected folder is already a Git repository. Please refresh.";case"EEXIST":return"File or directory already exists.";case"ENOENT":return"No such file or directory.";case"ENOTDIR":return"Expected a directory but found a file.";case"ENOTEMPTY":return"Directory is not empty.";case"ETIMEDOUT":return"Operation timed out.";case"EACCES":return"Permission denied.";case"EISDIR":return"Expected a file but found a directory.";default:return e}}var ME=acode.require("fsOperation");function Qg(){try{return localStorage.getItem("GitLensAcode_DebugFs")==="1"}catch{return!1}}function te(...t){Qg()&&console.log(...t)}function Vg(...t){Qg()&&console.warn(...t)}var Lc=15e3;function Kg(t){return(t==null?void 0:t.code)==="ETIMEDOUT"}function Rt(t){let e=ME(t);return new Proxy(e,{get(r,n){let i=r[n];return typeof i!="function"?i:(...o)=>{let a=`${String(n)}() em uri="${t}"`,s,d=new Promise((l,c)=>{s=setTimeout(()=>{console.error(`[fileSystem TIMEOUT] ${a} n\xE3o respondeu em ${Lc/1e3}s \u2014 prov\xE1vel IPC nativa presa (SAF).`);let u=new Error(`Tempo esgotado: ${a} (${Lc/1e3}s)`);u.code="ETIMEDOUT",c(u)},Lc)});return Promise.race([new Promise(l=>l(i.apply(r,o))),d]).finally(()=>clearTimeout(s))}}})}function Er(t,e,...r){return t=Y.normalize(t),(typeof e>"u"||typeof e=="function")&&(e={}),typeof e=="string"&&(e={encoding:e}),[t,e,...r]}function Xg(t,e,r,...n){return t=Y.normalize(t),(typeof r>"u"||typeof r=="function")&&(r={}),typeof r=="string"&&(r={encoding:r}),[t,e,r,...n]}function Yg(t,e,...r){return[Y.normalize(t),Y.normalize(e),...r]}var Dc=0;function LE(t){let e=t,r=e.size??e.length??0,n=Number(e.modifiedDate||e.lastModified||0);return n>0||(Dc=Math.max(Dc+1e3,Date.now()),n=Dc),{type:t.isDirectory?"dir":"file",mode:438,size:r,ino:0,mtimeMs:n,ctimeMs:n,uid:1,gid:1,dev:1,isFile:()=>t.isFile,isDirectory:()=>t.isDirectory,isSymbolicLink:()=>!1}}function DE(t){return new Uint8Array(Hc.Buffer.from(t,"utf8"))}function Jg(t){let e=t instanceof Uint8Array?t:new Uint8Array(t);return Hc.Buffer.from(e).toString("utf8")}var fa=class{constructor(){this.readFile=this._wrap(this.readFile,Xg),this.writeFile=this._wrap(this.writeFile,Xg),this.unlink=this._wrap(this.unlink,Er),this.readdir=this._wrap(this.readdir,Er),this.mkdir=this._wrap(this.mkdir,Er),this.rmdir=this._wrap(this.rmdir,Er),this.rename=this._wrap(this.rename,Yg),this.stat=this._wrap(this.stat,Er),this.lstat=this._wrap(this.lstat,Er),this.readlink=this._wrap(this.readlink,Er),this.symlink=this._wrap(this.symlink,Yg)}_wrap(e,r){return async(...n)=>{let i=n;n=r(...n);try{return await e.apply(this,n)}catch(o){throw o}}}async readFile(e,r){let n=typeof r=="string"?r:r==null?void 0:r.encoding;if(n&&n!=="utf8")throw new Error('Only "utf8" encoding is supported in readFile');let i,o=null;te(`[PromiseFs.readFile] path="${e}" encoding="${n}"`);try{if(o=await this._stat(e),!o.exists)throw te(`[PromiseFs.readFile] path="${e}" n\xE3o existe (via _stat) \u2014 ENOENT direto, sem chamar o nativo`),new yi(e);let a=Y.pathToUri(e);te("[PromiseFs.readFile] stat=",o,`uri="${a}"`);let s=await Rt(a).readFile();i=new Uint8Array(s),te(`[PromiseFs.readFile] sucesso, ${i.byteLength} bytes lidos`)}catch(a){throw typeof a=="string"&&a.includes("EISDIR")?new yi(e):a}return n==="utf8"?Jg(i):(i.toString=()=>Jg(i),i)}async writeFile(e,r,n){typeof r=="string"&&(r=DE(r)),te(`[PromiseFs.writeFile] path="${e}" bytes=${r.byteLength}`);let i=Y.pathToUri(e);try{let o=await Rt(i).exists();te(`[PromiseFs.writeFile] uri="${i}" exists=${o}`),o||(te("[PromiseFs.writeFile] arquivo n\xE3o existe, criando via createFile()"),await this.createFile(e));let a=r,s=a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer:a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength);await Rt(i).writeFile(s),te("[PromiseFs.writeFile] sucesso")}catch(o){throw console.error(`[PromiseFs.writeFile] falhou para uri="${i}":`,o),o}}async unlink(e,r){te(`[PromiseFs.unlink] path="${e}"`);try{let n=await this._stat(e);if(te("[PromiseFs.unlink] stat=",n),n.exists){let i=Y.pathToUri(e);te(`[PromiseFs.unlink] deletando uri="${i}"`),await Rt(i).delete(),te("[PromiseFs.unlink] sucesso")}else te("[PromiseFs.unlink] path n\xE3o existe, nada a fazer")}catch(n){let i=n instanceof Error?n:new Error(String(n));throw i.message=`[PromiseFs.unlink()] ${i.message}`,console.error("[PromiseFs.unlink] erro:",i),i}}async readdir(e,r){te(`[PromiseFs.readdir] path="${e}"`);let n=await this._stat(e);if(te("[PromiseFs.readdir] stat=",n),!n.isDirectory)throw new Zg;let i=Y.pathToUri(e);try{let a=(await Rt(i).lsDir()).map(s=>s.name);return te(`[PromiseFs.readdir] uri="${i}" -> ${a.length} itens:`,a),a}catch(o){throw console.error(`[PromiseFs.readdir] falhou para uri="${i}":`,o),o}}async mkdir(e,r){te(`[PromiseFs.mkdir] path="${e}"`);let n=await this._stat(e);if(te("[PromiseFs.mkdir] stat=",n),n.exists)throw new qg;let i=Y.dirname(e),o=Y.basename(e),a=Y.pathToUri(i);te(`[PromiseFs.mkdir] dirnamePath="${i}" dirnameUri="${a}" basename="${o}"`);try{let s=await Rt(a).createDirectory(o);return te("[PromiseFs.mkdir] sucesso, result=",s),s}catch(s){throw console.error(`[PromiseFs.mkdir] falhou em dirnameUri="${a}" basename="${o}":`,s),typeof s=="string"&&s.includes("java.io.FileNotFoundException")?new yi:s}}async rmdir(e,r){return te(`[PromiseFs.rmdir] path="${e}" (delegando para unlink)`),await this.unlink(e,r)}async rename(e,r){te(`[PromiseFs.rename] oldPath="${e}" newPath="${r}"`);let n=Y.basename(r),i=await this._stat(e);te("[PromiseFs.rename] entry=",i,`basename="${n}"`);try{await Rt(i.url).renameTo(n),te("[PromiseFs.rename] sucesso")}catch(o){throw console.error("[PromiseFs.rename] falhou:",o),o}}async _stat(e){let r;try{r=Y.pathToUri(e)}catch(a){return Vg(`[PromiseFs._stat] path n\xE3o resolv\xEDvel ("${e}"), tratando como inexistente:`,(a==null?void 0:a.message)??a),{name:Y.basename(e),url:"",isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}te(`[PromiseFs._stat] path="${e}" uri="${r}"`);let n=Rt(r),i;try{let s=await n.stat();if(s.exists!==!1&&(s.isFile||s.isDirectory))return{...s,exists:!0}}catch(a){if(Kg(a))throw a;i=a}let o=!1;try{o=await n.exists()}catch(a){if(Kg(a))throw a;Vg(`[PromiseFs._stat] exists() falhou (tratando como inexistente) para uri="${r}":`,a)}if(o){if(i)throw i;return{...await n.stat(),exists:!0}}return{name:Y.basename(e),url:r,isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}async stat(e,r){te(`[PromiseFs.stat] path="${e}"`);let n=await this._stat(e);if(!n.exists)throw new yi;return LE(n)}async lstat(e,r){return await this.stat(e)}symlink(e,r){throw new Error("symlink not supported.")}readlink(e,r){throw new Error("readlink not supported")}async createFile(e){let r=Y.dirname(e),n=Y.basename(e),i=Y.pathToUri(r);te(`[PromiseFs.createFile] path="${e}" dirnamePath="${r}" dirnameUri="${i}" filename="${n}"`);try{let o=await Rt(i).createFile(n,"");return te("[PromiseFs.createFile] sucesso, result=",o),o}catch(o){throw console.error(`[PromiseFs.createFile] falhou em dirnameUri="${i}" filename="${n}":`,o),o}}};var e0=HE;function HE(t){var e,r;if(typeof t!="function")throw new Error("expected a function but got "+t);return function(){return e||(e=!0,r=t.apply(this,arguments),t=void 0),r}}function Ot(t,e=void 0){typeof t=="function"&&(e=t);let r=e;return e=e0((i,...o)=>(i&&console.error("[FileSystem.wrapCallback] callback recebeu erro:",i),r==null?void 0:r(i,...o))),[(...i)=>e(null,...i),e]}var ha=class{constructor(){this.promises=new fa,this.readFile=this.readFile.bind(this),this.writeFile=this.writeFile.bind(this),this.unlink=this.unlink.bind(this),this.readdir=this.readdir.bind(this),this.mkdir=this.mkdir.bind(this),this.rmdir=this.rmdir.bind(this),this.rename=this.rename.bind(this),this.stat=this.stat.bind(this),this.lstat=this.lstat.bind(this),this.symlink=this.symlink.bind(this),this.readlink=this.readlink.bind(this)}writeFile(e,r,n,i){let[o,a]=Ot(n,i);this.promises.writeFile(e,r,n).then(o).catch(a)}readFile(e,r,n){let[i,o]=Ot(r,n);this.promises.readFile(e,r).then(i).catch(o)}unlink(e,r){let[n,i]=Ot(void 0,r);this.promises.unlink(e).then(n).catch(i)}readdir(e,r,n){let[i,o]=Ot(r,n);this.promises.readdir(e,r).then(i).catch(o)}mkdir(e,r,n){let[i,o]=Ot(r,n);this.promises.mkdir(e,r).then(i).catch(o)}rmdir(e,r,n){let[i,o]=Ot(r,n);this.promises.rmdir(e,r).then(i).catch(o)}rename(e,r,n){let[i,o]=Ot(n);this.promises.rename(e,r).then(i).catch(o)}stat(e,r,n){let[i,o]=Ot(r,n);this.promises.stat(e,r).then(i).catch(o)}lstat(e,r,n){let[i,o]=Ot(r,n);this.promises.lstat(e,r).then(i).catch(o)}symlink(e,r,n){throw new Error("symlink not supported.")}readlink(e,r,n){throw new Error("readlink not supported.")}};function r0(){if(window.Buffer||(window.Buffer=t0.Buffer),!window.fs)try{let t=new ha;window.fs=t,window.pfs=t.promises,console.log("\u2705 Git environment configured successfully")}catch(t){console.error("\u274C Failed to setup Git environment:",t),window.fs={promises:{readFile:async()=>{throw new Error("FS not available")},writeFile:async()=>{throw new Error("FS not available")}}}}}function n0(t){let e=acode.require("commands"),r=acode.require("palette"),n=()=>((async()=>{var o,a;let i;try{i=await Promise.resolve(t.getItems())}catch(s){console.error(`[${t.name}] failed to load items:`,s),(o=window.toast)==null||o.call(window,"Error loading list",2500);return}if(i.length===0){(a=window.toast)==null||a.call(window,t.placeholder??"No items found",2500);return}r(()=>i,s=>{t.onSelect(s)},t.placeholder??"Select...")})(),!0);return e.addCommand({name:t.name,description:t.description,bindKey:t.bindKey,exec:n}),()=>{e.removeCommand(t.name)}}function bi(t,e,r={}){let n=new Map,i=p=>{let m=r.ignoreWhitespace?p.replace(/\s+/g,""):p,y=n.get(m);return y===void 0&&(y=n.size,n.set(m,y)),y},o=Int32Array.from(t,p=>i(p)),a=Int32Array.from(e,p=>i(p)),s=new Int32Array(a.length).fill(-1),d=Math.min(o.length,a.length),l=0;for(;l<d&&o[l]===a[l];)s[l]=l,l++;let c=0;for(;c<d-l&&o[o.length-1-c]===a[a.length-1-c];)s[a.length-1-c]=o.length-1-c,c++;let u=o.length-l-c,f=a.length-l-c;if(u===0||f===0)return s;let h=UE(o,l,u,a,l,f,r.maxEditDistance??1e3);for(let p=0;p<f;p++){let m=h[p];m>=0&&(s[l+p]=l+m)}return s}function UE(t,e,r,n,i,o,a){let s=new Int32Array(o).fill(-1),d=Math.min(r+o,a),l=d+1,c=new Int32Array(2*d+3),u=[],f=-1;for(let m=0;m<=d&&f<0;m++){u.push(c.slice(l-m,l+m+2));for(let y=-m;y<=m;y+=2){let g=y===-m||y!==m&&c[l+y-1]<c[l+y+1]?c[l+y+1]:c[l+y-1]+1,v=g-y;for(;g<r&&v<o&&t[e+g]===n[i+v];)g++,v++;if(c[l+y]=g,g>=r&&v>=o){f=m;break}}}if(f<0)return s;let h=r,p=o;for(let m=f;m>0;m--){let y=u[m],g=h-p,_=g===-m||g!==m&&y[g-1+m]<y[g+1+m]?g+1:g-1,T=y[_+m],k=T-_;for(;h>T&&p>k;)h--,p--,s[p]=h;h=T,p=k}for(;h>0&&p>0;)h--,p--,s[p]=h;return s}var Ve=class extends Error{constructor(e,r){super(r),this.name="BlameError",this.code=e}};var i0=new TextDecoder("utf-8"),zc=t=>{if(t.length===0)return[];let e=t.split(/\r\n|\n|\r/);return e.length>0&&e[e.length-1]===""&&e.pop(),e},Uc=()=>typeof performance<"u"?performance.now():Date.now(),GE=()=>new Promise(t=>setTimeout(t,0));function Gc(t){if(t!=null&&t.aborted)throw new Ve("ABORTED","blame cancelled")}function o0(t){let e=[],r=0;for(let n=1;n<=t.length;n++)(n===t.length||t[n]!==t[r])&&(e.push({start:r,end:n,oid:t[r]}),r=n);return e}function zE(t){let e=t.commit.message.replace(/\s+$/,"");return{oid:t.oid,shortOid:t.oid.slice(0,7),authorName:t.commit.author.name,authorEmail:t.commit.author.email,timestamp:t.commit.author.timestamp,summary:e.split(`
`,1)[0].trim(),message:e}}async function a0(t,e,r={}){let n=r.maxDepth??200,i=!!r.ignoreWhitespace,{signal:o}=r,a=await t.resolveHead();Gc(o);let s=await t.log(e,n+1);if(Gc(o),s.length===0)throw new Ve("NO_HISTORY","file with no history (never committed)");let d=s.length>n||s[s.length-1].boundary===!0;s.length>n&&(s.length=n);let l=await t.readFileAt(s[0].oid,e);if(!l)throw new Ve("NO_HISTORY","file does not exist in the latest version");let c=zc(i0.decode(l)),u=c.length,f=new Array(u).fill(null),h=Int32Array.from({length:u},(_,T)=>T),p=u,m=c,y=Uc();for(let _=0;_<s.length&&p>0;_++){let T=s[_],k=s[_+1];if(!k){for(let w=0;w<u;w++)h[w]>=0&&(f[w]=T.oid,h[w]=-1);p=0;break}let A=await t.readFileAt(k.oid,e);Gc(o);let b=A?zc(i0.decode(A)):[],x=bi(b,m,{ignoreWhitespace:i});for(let w=0;w<u;w++){let E=h[w];if(E<0)continue;let C=x[E];C<0?(f[w]=T.oid,h[w]=-1,p--):h[w]=C}m=b,Uc()-y>12&&(await GE(),y=Uc())}let g=new Set;for(let _ of f)_&&g.add(_);let v={};for(let _ of s)g.has(_.oid)&&(v[_.oid]=zE(_));return{filepath:e,headOid:a,lines:c,lineOids:f,blocks:o0(f),commits:v,truncated:d,hasWorkingChanges:!1}}function s0(t,e,r={}){let n=zc(e),i=bi(t.lines,n,{ignoreWhitespace:r.ignoreWhitespace}),o=new Array(n.length),a=!1;for(let s=0;s<n.length;s++){let d=i[s];if(d>=0){let l=t.lineOids[d];o[s]=l,(s>=t.lineOids.length||l!==t.lineOids[s])&&(a=!0)}else o[s]=null,a=!0}return n.length!==t.lines.length&&(a=!0),a?{...t,lines:n,lineOids:o,blocks:o0(o),hasWorkingChanges:!0}:t}function jE(t,e){return e?new Promise((r,n)=>{let i=()=>n(new Ve("ABORTED","blame cancelado"));if(e.aborted){i();return}e.addEventListener("abort",i,{once:!0}),t.then(r,n).finally(()=>e.removeEventListener("abort",i))}):t}var pa=class{constructor(e,r={}){this.cache=new Map;this.inFlight=new Map;this.noHistory=new Set;this.source=e,this.maxDepth=r.maxDepth??200,this.ignoreWhitespace=!!r.ignoreWhitespace,this.cacheSize=r.cacheSize??8}async get(e,r={}){let i=`${await this.source.resolveHead()}|${this.ignoreWhitespace?1:0}|${e}`;if(this.noHistory.has(i))throw new Ve("NO_HISTORY","file with no history");let o=this.cache.get(i);if(o)this.cache.delete(i),this.cache.set(i,o);else{let a=this.inFlight.get(i);a||(a=a0(this.source,e,{maxDepth:this.maxDepth,ignoreWhitespace:this.ignoreWhitespace}).then(s=>(this.store(i,s),s)).catch(s=>{throw s instanceof Ve&&s.code==="NO_HISTORY"&&this.noHistory.add(i),s}).finally(()=>{this.inFlight.delete(i)}),this.inFlight.set(i,a)),o=await jE(a,r.signal)}return r.workingText===void 0?o:s0(o,r.workingText,{ignoreWhitespace:this.ignoreWhitespace})}headOid(){return this.source.resolveHead()}invalidate(e){let r=e?`|${e}`:null,n=i=>!r||i.endsWith(r);for(let i of Array.from(this.cache.keys()))n(i)&&this.cache.delete(i);for(let i of Array.from(this.noHistory))n(i)&&this.noHistory.delete(i)}clear(){this.cache.clear(),this.noHistory.clear()}store(e,r){for(this.cache.set(e,r);this.cache.size>this.cacheSize;){let n=this.cache.keys().next().value;if(n===void 0)break;this.cache.delete(n)}}};function jc(t){let e=t;return(e==null?void 0:e.code)==="NotFoundError"||(e==null?void 0:e.name)==="NotFoundError"}function c0(t){let{git:e,fs:r,dir:n,onRead:i}=t,o=t.ref??"HEAD",a={},s=new Map,d=new Map,l=new Map;function c(m,y,g){let v=m.get(y);return v||(v=g().catch(_=>{throw m.delete(y),_}),m.set(y,v)),v}let u=m=>c(s,m,async()=>{i==null||i("commit");let y=await e.readCommit({fs:r,dir:n,oid:m,cache:a});return{oid:y.oid,commit:y.commit}}),f=m=>c(d,m,async()=>(i==null||i("tree"),(await e.readTree({fs:r,dir:n,oid:m,cache:a})).tree)),h=m=>c(l,m,async()=>{i==null||i("blob");let y=await e.readBlob({fs:r,dir:n,oid:m,cache:a});for(;l.size>=128;){let g=l.keys().next().value;if(g===void 0)break;l.delete(g)}return y.blob});async function p(m,y){let g;try{g=(await u(m)).commit.tree}catch(_){if(jc(_))return null;throw _}let v=y.split("/");for(let _=0;_<v.length;_++){let k=(await f(g)).find(A=>A.path===v[_]);if(!k)return null;if(_===v.length-1)return k.type==="blob"?k.oid:null;if(k.type!=="tree")return null;g=k.oid}return null}return{resolveHead:()=>e.resolveRef({fs:r,dir:n,ref:o}),log:async(m,y)=>{var A;let g;try{g=await e.resolveRef({fs:r,dir:n,ref:o})}catch(b){if(jc(b))return[];throw b}let v=g,_=await p(g,m);if(_===null)return[];let T=[],k="limit";for(let b=0;b<5e3;b++){let x=await u(v),w=x.commit.parent[0],E=w?await p(w,m):null;if(E!==_&&(T.push(x),T.length>=y)){k="depth";break}if(!w||E===null){k="end";break}v=w,_=E}if(k==="limit"&&((A=T[T.length-1])==null?void 0:A.oid)!==v){let b=await u(v);T.push({...b,boundary:!0})}return T},readFileAt:async(m,y)=>{try{let g=await p(m,y);return g?await h(g):null}catch(g){if(jc(g))return null;throw g}}}}function l0(t,e=Date.now()/1e3,r=365){let n=Math.max(0,e-t)/86400;return Math.min(1,n/r)}function d0(t){return`hsl(${Math.round(40+175*Math.min(1,Math.max(0,t)))} 70% 55%)`}var u0="hsl(40 95% 55%)";function ma(t,e,r){return`${t} ${t===1?e:r}`}function Wc(t,e=Date.now()/1e3){let r=Math.max(0,e-t);if(r<60)return"agora";let n=Math.floor(r/60);if(n<60)return`h\xE1 ${n} min`;let i=Math.floor(n/60);if(i<24)return`h\xE1 ${i} h`;let o=Math.floor(i/24);return o<7?`h\xE1 ${ma(o,"dia","dias")}`:o<30?`h\xE1 ${ma(Math.floor(o/7),"semana","semanas")}`:o<365?`h\xE1 ${ma(Math.floor(o/30),"m\xEAs","meses")}`:`h\xE1 ${ma(Math.floor(o/365),"ano","anos")}`}function ga(t,e){let r=0,n=t.length-1;for(;r<=n;){let i=r+n>>1,o=t[i];if(e<o.start)n=i-1;else if(e>=o.end)r=i+1;else return i}return-1}function f0(t,e){let r=ga(t,e);return r<0?null:t[r]}function h0(t,e,r){let n=ga(t,e);return n<0?null:t[n+r]??null}function vi(t,e,r){if(!t||!e)return null;let n;if(t.startsWith("content://")||t.startsWith("file://"))try{n=Y.uriToPath(t)}catch{return null}else n=t;let i=Y.join(n,e),o=r.endsWith("/")?r:r+"/";if(!i.startsWith(o))return null;let a=i.slice(o.length);return a?a.replace(/^\/+|\/+$/g,""):null}function p0(t){let e=t.gap??24,r=t.rightSafe??28,n=t.minWidth??60,i=t.documentTop+t.block.top,o=t.documentTop+t.block.bottom,a=1,s=t.coords!==null&&t.coords.top>=i-a&&t.coords.bottom<=o+a,d,l,c;if(s&&t.coords)d=t.coords.right,l=t.coords.top,c=t.coords.bottom-t.coords.top;else if(t.lineEmpty)d=t.contentLeft,c=Math.min(t.lineHeight,Math.max(1,o-i)),l=Math.max(i,o-c);else return null;let u=d-t.hostLeft+e,f=t.hostWidth-u-r;return f<n?null:{left:u,top:l-t.hostTop,height:c,maxWidth:f}}var WE=250,qE=350,ZE=12,wa=class{constructor(e){this.enabled=!1;this.timer=null;this.debounce=null;this.rafId=0;this.token=0;this.view=null;this.gutterEl=null;this.pillEl=null;this.sheetEl=null;this.service=null;this.serviceDir=null;this.result=null;this.resultPath=null;this.lastDoc=null;this.lastPath=null;this.lastCursorLine=-1;this.lastHeadOid=null;this.headCheckInFlight=!1;this.ticksSinceHeadCheck=0;this.lastError="";this.errorLogged=!1;this.onScroll=()=>this.scheduleRender();this.onGutterClick=e=>{var o,a;let r=(a=(o=e.target).closest)==null?void 0:a.call(o,".gl-blame-bar");if(!r||!this.result)return;let n=Number(r.dataset.start),i=this.result.blocks.find(s=>s.start===n);i&&this.openSheet(i.start)};this.getRepo=e.getRepo,this.ignoreWhitespace=!!e.ignoreWhitespace,this.getAppearance=e.getAppearance??(()=>({gutter:"left",inline:!0}))}get isEnabled(){return this.enabled}start(){this.enabled||(this.enabled=!0,this.timer=setInterval(()=>this.tick(),WE),this.tick())}stop(){this.enabled=!1,this.timer&&clearInterval(this.timer),this.debounce&&clearTimeout(this.debounce),this.timer=null,this.debounce=null,this.token++,this.result=null,this.resultPath=null,this.lastPath=null,this.lastHeadOid=null,this.ticksSinceHeadCheck=0,this.lastDoc=null,this.detach()}toggle(){return this.enabled?this.stop():this.start(),this.enabled}refresh(){this.lastDoc=null,this.lastError=""}redraw(){this.scheduleRender()}jumpBlock(e){var s;let r=this.view,n=this.result;if(!r||!n)return;let i=r.state.doc;if(i.lines!==n.lines.length)return;let o=i.lineAt(r.state.selection.main.head).number-1,a=h0(n.blocks,o,e);if(!a){(s=window.toast)==null||s.call(window,e===1?"\xDAltimo bloco":"Primeiro bloco",1200);return}r.dispatch({selection:{anchor:i.line(a.start+1).from},scrollIntoView:!0})}diagnose(){let e,r;try{e=editorManager==null?void 0:editorManager.editor,r=editorManager==null?void 0:editorManager.activeFile}catch{}let n=this.getRepo(),i=n?vi((r==null?void 0:r.location)??null,(r==null?void 0:r.filename)??null,n.dir):null;return[`ligado: ${this.enabled?"sim":"n\xE3o"}`,`editor: ${e?"ok":"n\xE3o"}`,`repo: ${n?n.dir:"n\xE3o detectado"}`,`arquivo: ${i??"fora do repo / nenhum"}`,`blame: ${this.result?this.result.blocks.length+" blocos":"sem resultado"}`,this.lastError?`erro: ${this.lastError}`:""].filter(Boolean).join(" | ")}tick(){try{this.tickInner()}catch(e){this.lastError=e instanceof Error?e.message:String(e),this.errorLogged||(this.errorLogged=!0,console.error("[Blame] erro no ciclo:",e))}}tickInner(){var s;if(!this.enabled)return;let e=editorManager==null?void 0:editorManager.editor,r=this.getRepo();if(!((e==null?void 0:e.dom)instanceof Element)||!r){this.detach();return}(e!==this.view||!((s=e.dom)!=null&&s.isConnected))&&this.attach(e);let n=editorManager.activeFile,i=vi((n==null?void 0:n.location)??null,(n==null?void 0:n.filename)??null,r.dir);if(!i){this.result&&(this.result=null,this.resultPath=null,this.scheduleRender()),this.lastPath=null;return}let o=e.state.doc;(i!==this.lastPath||o!==this.lastDoc||r.dir!==this.serviceDir)&&(this.lastPath=i,this.lastDoc=o,this.scheduleBlame(r,i)),++this.ticksSinceHeadCheck>=ZE&&(this.ticksSinceHeadCheck=0,this.checkHead(r));let a=o.lineAt(e.state.selection.main.head).number;a!==this.lastCursorLine&&(this.lastCursorLine=a,this.scheduleRender())}async checkHead(e){if(!(this.headCheckInFlight||document.hidden)){this.headCheckInFlight=!0;try{let r=await this.getService(e).headOid();if(!this.enabled)return;let n=this.lastHeadOid!==null&&r!==this.lastHeadOid;this.lastHeadOid=r,n&&this.refresh()}catch{}finally{this.headCheckInFlight=!1}}}scheduleBlame(e,r){this.resultPath!==r&&(this.result=null,this.resultPath=r,this.scheduleRender()),this.debounce&&clearTimeout(this.debounce),this.debounce=setTimeout(()=>{this.runBlame(e,r)},qE)}getService(e){return(!this.service||this.serviceDir!==e.dir)&&(this.service=new pa(c0({git:cn,fs:window.fs,dir:e.dir}),{ignoreWhitespace:this.ignoreWhitespace}),this.serviceDir=e.dir),this.service}async runBlame(e,r){let n=this.view;if(!n||!this.enabled)return;let i=++this.token;try{let o=n.state.doc.toString(),a=await this.getService(e).get(r,{workingText:o});if(i!==this.token)return;this.result=a,this.resultPath=r}catch(o){if(i!==this.token)return;o instanceof Ve||console.warn("[Blame]",o),this.lastError=o instanceof Error?o.message:String(o),this.result=null}this.scheduleRender()}attach(e){this.detach(),this.view=e;let r=e.dom;getComputedStyle(r).position==="static"&&(r.style.position="relative");let n=document.createElement("div");n.className="gl-blame-gutter",n.addEventListener("click",this.onGutterClick);let i=document.createElement("div");i.className="gl-blame-pill",r.append(n,i),e.scrollDOM.addEventListener("scroll",this.onScroll,{passive:!0}),this.gutterEl=n,this.pillEl=i,this.lastDoc=null,this.lastCursorLine=-1}detach(){var e,r,n,i,o;this.closeSheet(),this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0;try{(r=(e=this.view)==null?void 0:e.scrollDOM)==null||r.removeEventListener("scroll",this.onScroll)}catch{}(n=this.gutterEl)==null||n.removeEventListener("click",this.onGutterClick),(i=this.gutterEl)==null||i.remove(),(o=this.pillEl)==null||o.remove(),this.gutterEl=null,this.pillEl=null,this.view=null}scheduleRender(){this.rafId||(this.rafId=requestAnimationFrame(()=>this.render()))}render(){this.rafId=0;let e=this.view,r=this.gutterEl,n=this.pillEl;if(!e||!r||!n)return;let i=this.result,o=e.state.doc;r.replaceChildren(),n.style.display="none";let a=this.getAppearance(),s=a.gutter!=="off";if(!i||o.lines!==i.lines.length)return;let d=e.dom.getBoundingClientRect(),l=e.documentTop-d.top,c=e.dom.querySelector(".cm-gutters"),u=c==null?void 0:c.getBoundingClientRect(),f=u?u.left-d.left:0,h=u?u.width:0;r.style.left=(a.gutter==="inner"?f+h+2:f)+"px";let p=o.lineAt(e.viewport.from).number-1,m=o.lineAt(e.viewport.to).number-1,y=o.lineAt(e.state.selection.main.head).number-1,g=f0(i.blocks,y),v=document.createDocumentFragment(),_=s?Math.max(0,ga(i.blocks,p)):i.blocks.length;for(;_<i.blocks.length;_++){let w=i.blocks[_];if(w.start>m)break;let E=e.lineBlockAt(o.line(w.start+1).from).top+l,C=e.lineBlockAt(o.line(w.end).from).bottom+l,I=w.oid?i.commits[w.oid]:null,B=document.createElement("div");B.className="gl-blame-bar",B.style.top=E+"px",B.style.height=Math.max(2,C-E)+"px",B.style.setProperty("--gl-c",I?d0(l0(I.timestamp)):u0),g&&w.oid&&g.oid===w.oid&&B.classList.add("is-active"),B.dataset.start=String(w.start),v.appendChild(B)}if(r.appendChild(v),!g||!a.inline)return;let T=g.oid?i.commits[g.oid]:null;n.textContent=T?`${T.authorName} \u2022 ${Wc(T.timestamp)} \u2022 ${T.summary}`:"N\xE3o commitado";let k=o.line(y+1),A=e.contentDOM,b=A?A.getBoundingClientRect().left+(parseFloat(getComputedStyle(A).paddingLeft)||0):d.left,x=p0({block:e.lineBlockAt(k.from),documentTop:e.documentTop,hostLeft:d.left,hostTop:d.top,hostWidth:d.width,coords:e.coordsAtPos(k.to,-1)??null,contentLeft:b,lineEmpty:k.length===0,lineHeight:e.defaultLineHeight||20});x&&(n.style.left=x.left+"px",n.style.top=x.top+"px",n.style.maxWidth=x.maxWidth+"px",n.style.height=x.height+"px",n.style.display="block")}openSheet(e){let r=this.view,n=this.result;if(!r||!n)return;let i=n.blocks.find(h=>h.start===e);if(!i)return;this.closeSheet();let o=i.oid?n.commits[i.oid]:null,a=document.createElement("div");a.className="gl-blame-sheet";let s=document.createElement("h4"),d=document.createElement("p"),l=document.createElement("p");if(o){s.textContent=o.summary||"(no message)",d.textContent=`${o.authorName} \u2022 ${o.shortOid} \u2022 ${Wc(o.timestamp)} (${new Date(o.timestamp*1e3).toLocaleString("pt-BR")})`;let h=o.message.split(`
`).slice(1).join(`
`).trim();l.textContent=h,l.hidden=!h}else s.textContent="Lines not yet committed",d.textContent=`Linhas ${i.start+1}\u2013${i.end}`,l.hidden=!0;let c=aa(s,d);if(o&&c.prepend(_r(o.authorName,o.authorEmail)),a.append(c,l),n.truncated){let h=document.createElement("p");h.textContent="Limited history: the age may be greater than what is shown.",a.appendChild(h)}let u=document.createElement("div");u.className="gl-row";let f=(h,p)=>{let m=document.createElement("button");return m.type="button",m.textContent=h,m.addEventListener("click",p),m};u.append(f("\u2039 Previous",()=>{this.closeSheet(),this.jumpBlock(-1)}),f("Next \u203A",()=>{this.closeSheet(),this.jumpBlock(1)}),f("Close",()=>this.closeSheet())),a.appendChild(u),r.dom.appendChild(a),this.sheetEl=a}closeSheet(){var e;(e=this.sheetEl)==null||e.remove(),this.sheetEl=null}};var ya=t=>t.split(/\r\n|\n|\r/);function m0(t,e,r={}){let n=e.length,i=bi(t,e,r),o=[],a=0,s=0;for(;s<n;){if(i[s]>=0){i[s]>a&&o.push({kind:"removed",start:s,end:s,oldStart:a,oldEnd:i[s]}),a=i[s]+1,s++;continue}let d=s;for(;d<n&&i[d]<0;)d++;let l=d<n?i[d]:t.length,c=l>a;o.push({kind:c?"modified":"added",start:s,end:d,oldStart:a,oldEnd:c?l:a}),c&&(a=l),s=d}return a<t.length&&o.push({kind:"removed",start:n,end:n,oldStart:a,oldEnd:t.length}),o}function g0(t,e){for(let r of t)if(r.kind==="removed"?e===r.start:e>=r.start&&e<r.end)return r;return null}function w0(t,e){let r=g0(t,e),n=r?Math.max(r.start,r.end-1):e;return t.find(i=>i.start>n)??null}function y0(t,e){let r=g0(t,e);if(r&&e>r.start)return r;let n=r?r.start:e;for(let i=t.length-1;i>=0;i--)if(t[i].start<n)return t[i];return null}function b0(t,e,r){let n=t.length,i=s=>{let d=0;for(let l=0;l<s;l++)d+=t[l].length+1;return d},o=i(n)-1,a=e.slice(r.oldStart,r.oldEnd).join(`
`);return r.kind==="removed"?r.start<n?{from:i(r.start),to:i(r.start),insert:a+`
`}:{from:o,to:o,insert:`
`+a}:r.kind==="modified"?{from:i(r.start),to:i(r.end-1)+t[r.end-1].length,insert:a}:r.end<n?{from:i(r.start),to:i(r.end),insert:""}:r.start>0?{from:i(r.start)-1,to:o,insert:""}:{from:0,to:o,insert:""}}function v0(t){let e=Math.min(t.length,8e3);for(let r=0;r<e;r++)if(t[r]===0)return!0;return!1}function VE(t){let e=t;return(e==null?void 0:e.code)==="NotFoundError"||(e==null?void 0:e.name)==="NotFoundError"}async function x0(t){let{git:e,fs:r,dir:n,filepath:i}=t,o=async a=>{let s=a?[e.TREE({ref:"HEAD"}),e.STAGE()]:[e.STAGE()],d=async c=>c&&await c.type()==="blob"?await c.oid():null;return(await e.walk({fs:r,dir:n,trees:s,map:async(c,u)=>{if(c!=="."){if(c===i){let f=a?u[0]:null,h=a?u[1]:u[0];return{head:await d(f),index:await d(h)}}return i.startsWith(c+"/")?void 0:null}}}))[0]??{head:null,index:null}};try{return await o(!0)}catch(a){if(VE(a))return o(!1);throw a}}async function qc(t){let{git:e,fs:r,dir:n}=t,i="-";try{i=await e.resolveRef({fs:r,dir:n,ref:"HEAD"})}catch{}let o="noindex";try{let a=await r.promises.stat(`${n}/.git/index`);o=`${a.size}:${a.mtimeMs}`}catch{}return`${i}|${o}`}function _0(t,e=64){let{git:r,fs:n,dir:i}=t,o=new Map;return a=>{let s=o.get(a);if(!s){for(;o.size>=e;){let d=o.keys().next().value;if(d===void 0)break;o.delete(d)}s=r.readBlob({fs:n,dir:i,oid:a}).then(d=>d.blob).catch(d=>{throw o.delete(a),d}),o.set(a,s)}return s}}var KE=250,XE=250,YE=12,JE=2e4,QE=40,e2=new TextDecoder("utf-8"),xi=(t,e=1800)=>{var r;(r=window.toast)==null||r.call(window,t,e)},ba=class{constructor(e){this.enabled=!1;this.timer=null;this.debounce=null;this.rafId=0;this.token=0;this.view=null;this.gutterEl=null;this.sheetEl=null;this.ctx=null;this.readBlob=null;this.baseCache=null;this.baseChoice=new Map;this.marks=null;this.lastDoc=null;this.lastPath=null;this.pendingJump=null;this.ticksSinceFp=0;this.fpInFlight=!1;this.lastError="";this.errorLogged=!1;this.onScroll=()=>this.scheduleRender();this.onGutterClick=e=>{var i,o;let r=(o=(i=e.target).closest)==null?void 0:o.call(i,".gl-chg-bar");if(!r||!this.marks)return;let n=this.marks.hunks[Number(r.dataset.i)];n&&this.openSheet(n)};this.getRepo=e.getRepo,this.getInnerShift=e.getInnerShift??(()=>0)}get isEnabled(){return this.enabled}start(){this.enabled||(this.enabled=!0,this.timer=setInterval(()=>this.tick(),KE),this.tick())}stop(){this.enabled=!1,this.timer&&clearInterval(this.timer),this.debounce&&clearTimeout(this.debounce),this.timer=null,this.debounce=null,this.token++,this.marks=null,this.baseCache=null,this.lastPath=null,this.lastDoc=null,this.pendingJump=null,this.detach()}toggle(){return this.enabled?this.stop():this.start(),this.enabled}redraw(){this.scheduleRender()}setBase(e,r){this.baseChoice.set(e,r),this.recomputeNow()}toggleBase(){let e=this.lastPath;if(!e)return;let r=(this.baseChoice.get(e)??"index")==="index"?"head":"index";this.baseChoice.set(e,r),xi(r==="index"?"Comparing against the index (what still needs to be staged)":"Comparando com o HEAD (tudo n\xE3o commitado)",2200),this.recomputeNow()}jump(e){let r=this.view,n=this.marks;if(!r||!n||n.docLines!==r.state.doc.lines)return;if(n.hunks.length===0){xi("No changes to this file",1500);return}let i=r.state.doc.lineAt(r.state.selection.main.head).number-1,o=e===1?w0(n.hunks,i):y0(n.hunks,i);if(!o){xi(e===1?"Last change":"First change",1200);return}this.goTo(o),this.sheetEl&&this.openSheet(o)}diagnose(){let e=this.marks;return[`marcas: ${this.enabled?"on":"off"}`,`arquivo: ${this.lastPath??"outside the repository / none"}`,e?`base: ${e.base} | trechos: ${e.hunks.length}`:"no results",this.lastError?`erro: ${this.lastError}`:""].filter(Boolean).join(" | ")}tick(){try{this.tickInner()}catch(e){this.lastError=e instanceof Error?e.message:String(e),this.errorLogged||(this.errorLogged=!0,console.error("[ChangeMarks] error in the cycle:",e))}}tickInner(){var s,d;if(!this.enabled)return;let e=editorManager==null?void 0:editorManager.editor,r=this.getRepo();if(!((e==null?void 0:e.dom)instanceof Element)||!r){this.detach();return}(e!==this.view||!e.dom.isConnected)&&this.attach(e);let n=editorManager.activeFile,i=vi((n==null?void 0:n.location)??null,(n==null?void 0:n.filename)??null,r.dir);if(!i){this.marks&&(this.marks=null,this.scheduleRender()),this.lastPath=null;return}let o=mg(i);o&&(this.baseChoice.set(i,o),this.pendingJump=i,this.lastDoc=null);let a=e.state.doc;(i!==this.lastPath||a!==this.lastDoc||r.dir!==((s=this.ctx)==null?void 0:s.dir))&&(i!==this.lastPath&&((d=this.marks)==null?void 0:d.path)!==i&&(this.marks=null,this.closeSheet(),this.scheduleRender()),this.lastPath=i,this.lastDoc=a,this.scheduleCompute(r,i)),++this.ticksSinceFp>=YE&&(this.ticksSinceFp=0,this.checkFingerprint(r,i))}scheduleCompute(e,r){this.debounce&&clearTimeout(this.debounce),this.debounce=setTimeout(()=>{this.runCompute(e,r)},XE)}recomputeNow(){let e=this.getRepo(),r=this.lastPath;!e||!r||(this.debounce&&clearTimeout(this.debounce),this.runCompute(e,r))}getCtx(e){return(!this.ctx||this.ctx.dir!==e.dir)&&(this.ctx={git:cn,fs:window.fs,dir:e.dir},this.readBlob=_0(this.ctx),this.baseCache=null),this.ctx}async checkFingerprint(e,r){if(this.fpInFlight||document.hidden)return;let n=this.baseCache;if(!(!n||n.path!==r)){this.fpInFlight=!0;try{let i=await qc(this.getCtx(e));if(!this.enabled||this.baseCache!==n)return;i!==n.fp&&(this.baseCache=null,this.runCompute(e,r))}catch{}finally{this.fpInFlight=!1}}}async runCompute(e,r){let n=this.view;if(!n||!this.enabled)return;let i=++this.token;try{let o=this.getCtx(e),a=this.baseCache;if(!a||a.path!==r||a.dir!==e.dir){let[u,f]=await Promise.all([x0({...o,filepath:r}),qc(o)]);if(i!==this.token)return;a={dir:e.dir,path:r,oids:u,fp:f},this.baseCache=a}let s=this.baseChoice.get(r)??"index",d=s==="index"?a.oids.index:a.oids.head,l=null;if(d&&this.readBlob){let u=await this.readBlob(d);if(i!==this.token)return;v0(u)||(l=ya(e2.decode(u)))}let c=n.state.doc;if(!l||c.lines>JE)this.marks={path:r,base:s,hunks:[],baseLines:[],docLines:c.lines};else{let u=ya(c.toString());this.marks={path:r,base:s,hunks:m0(l,u),baseLines:l,docLines:u.length}}if(this.pendingJump===r){this.pendingJump=null;let u=this.marks.hunks[0];u&&this.goTo(u)}}catch(o){if(i!==this.token)return;this.lastError=o instanceof Error?o.message:String(o),console.warn("[ChangeMarks]",o),this.marks=null}this.scheduleRender()}goTo(e){let r=this.view;if(!r)return;let n=r.state.doc,i=Math.min(Math.max(e.start,0),n.lines-1)+1,o=n.line(i).from,a={selection:{anchor:o}};try{a.effects=r.constructor.scrollIntoView(o,{y:"center"})}catch{a.scrollIntoView=!0}r.dispatch(a)}attach(e){this.detach(),this.view=e;let r=e.dom;getComputedStyle(r).position==="static"&&(r.style.position="relative");let n=document.createElement("div");n.className="gl-chg-gutter",n.addEventListener("click",this.onGutterClick),r.appendChild(n),e.scrollDOM.addEventListener("scroll",this.onScroll,{passive:!0}),this.gutterEl=n,this.lastDoc=null}detach(){var e,r,n,i;this.closeSheet(),this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0;try{(r=(e=this.view)==null?void 0:e.scrollDOM)==null||r.removeEventListener("scroll",this.onScroll)}catch{}(n=this.gutterEl)==null||n.removeEventListener("click",this.onGutterClick),(i=this.gutterEl)==null||i.remove(),this.gutterEl=null,this.view=null}scheduleRender(){this.rafId||(this.rafId=requestAnimationFrame(()=>this.render()))}render(){this.rafId=0;let e=this.view,r=this.gutterEl;if(!e||!r)return;r.replaceChildren();let n=this.marks,i=e.state.doc;if(!n||n.path!==this.lastPath||i.lines!==n.docLines||n.hunks.length===0)return;let o=e.dom.getBoundingClientRect(),a=e.documentTop-o.top,s=e.dom.querySelector(".cm-gutters"),d=s==null?void 0:s.getBoundingClientRect(),l=d?d.left-o.left:0,c=d?d.width:0;r.style.left=l+c+2+this.getInnerShift()+"px";let u=i.lines,f=i.lineAt(e.viewport.from).number-1,h=i.lineAt(e.viewport.to).number-1,p=document.createDocumentFragment();n.hunks.forEach((m,y)=>{let g=m.kind==="removed";if(g?m.start<f-1||m.start>h+1:m.end-1<f||m.start>h)return;let v,_;if(g)v=(m.start<u?e.lineBlockAt(i.line(m.start+1).from).top:e.lineBlockAt(i.line(u).from).bottom)+a-7,_=14;else{let k=e.lineBlockAt(i.line(m.start+1).from).top,A=e.lineBlockAt(i.line(m.end).from).bottom;v=k+a,_=Math.max(2,A-k)}let T=document.createElement("div");T.className=`gl-chg-bar is-${m.kind}`,T.style.top=v+"px",T.style.height=_+"px",T.dataset.i=String(y),p.appendChild(T)}),r.appendChild(p)}describe(e){let r=e.start+1,n=e.end,i=r===n?`Linha ${r}`:`Linhas ${r}\u2013${n}`;if(e.kind==="added")return`${i} adicionada${r===n?"":"s"}`;if(e.kind==="modified")return`${i} modificada${r===n?"":"s"}`;let o=e.oldEnd-e.oldStart,a=this.marks&&e.start>=this.marks.docLines?"no fim do arquivo":`antes da linha ${r}`;return`${o} linha${o===1?"":"s"} removida${o===1?"":"s"} ${a}`}openSheet(e){let r=this.view,n=this.marks;if(!r||!n)return;this.closeSheet();let i=document.createElement("div");i.className="gl-blame-sheet gl-chg-sheet";let o=document.createElement("h4");o.textContent=this.describe(e);let a=document.createElement("p");a.textContent=`Comparando com ${n.base==="index"?"o index (falta dar stage)":"o HEAD (n\xE3o commitado)"}`;let s=aa(o,a);if(i.append(s),this.showAuthor(s),e.oldEnd>e.oldStart){let u=n.baseLines.slice(e.oldStart,e.oldEnd),f=u.slice(0,QE);u.length>f.length&&f.push(`\u2026 +${u.length-f.length} linhas`);let h=document.createElement("pre");h.className="gl-chg-old",h.textContent=f.join(`
`),i.appendChild(h)}let d=(u,f,h="")=>{let p=document.createElement("button");return p.type="button",p.textContent=u,h&&(p.className=h),p.addEventListener("click",f),p},l=document.createElement("div");l.className="gl-row",l.append(d("\u2039 Anterior",()=>this.jump(-1)),d("Pr\xF3ximo \u203A",()=>this.jump(1)));let c=document.createElement("div");c.className="gl-row",c.append(d("Descartar trecho",()=>this.discard(e),"gl-chg-danger"),d(n.base==="index"?"Base: HEAD":"Base: index",()=>{this.closeSheet(),this.toggleBase()}),d("Fechar",()=>this.closeSheet())),i.append(l,c),r.dom.appendChild(i),this.sheetEl=i}closeSheet(){var e;(e=this.sheetEl)==null||e.remove(),this.sheetEl=null}async showAuthor(e){let r=this.getRepo();if(r)try{let n=await new It(r.dir).getAuthor();n&&e.isConnected&&e.prepend(_r(n.name,n.email))}catch{}}discard(e){let r=this.view,n=this.marks;if(!r||!n)return;let i=r.state.doc;if(i.lines!==n.docLines){xi("Aguarde a atualiza\xE7\xE3o das marcas",1500);return}let o=ya(i.toString()),a=b0(o,n.baseLines,e);this.closeSheet(),r.dispatch({changes:{from:a.from,to:a.to,insert:a.insert}}),xi("Trecho descartado (desfazer volta atr\xE1s)",2200)}};var t2=100,r2=20,va=200;function xa(t){return JSON.stringify(t,null,2)}function n2(t,e,r){let n=Number(t);return!Number.isFinite(n)||n<1?e:Math.min(Math.floor(n),r)}function E0(t){var a,s;let e=null;try{e=((s=(a=window.acode)==null?void 0:a.require)==null?void 0:s.call(a,"mcp"))??null}catch{e=null}if(!e||typeof e.registerTool!="function")return()=>{};let r=e,n=d=>async l=>{let c=t();if(!c)return xa({error:"Nenhum reposit\xF3rio Git ativo"});try{let u=new It(c);return await u.isRepo()?xa(await d(u,l)):xa({error:"A pasta ativa n\xE3o \xE9 um reposit\xF3rio Git"})}catch(u){return xa({error:u instanceof Error?u.message:String(u)})}},i=[{name:"gitlens_status",description:"Git Lens: current branch and pending changes (staged/unstaged files) of the active repository. Read-only.",inputSchema:{type:"object",properties:{}},handler:n(async d=>{let[l,c]=await Promise.all([d.currentBranch(),d.status()]),u=c.filter(f=>!f.isIgnored).map(f=>({path:f.filepath,staged:f.staged,unstaged:f.unstaged,key:f.key}));return{dir:d.dir,branch:l,detached:l===null,changedCount:u.length,truncated:u.length>va,files:u.slice(0,va)}})},{name:"gitlens_list_branches",description:"Git Lens: lists local branches and the current one. Read-only.",inputSchema:{type:"object",properties:{}},handler:n(async d=>{let[l,c]=await Promise.all([d.currentBranch(),d.listBranches()]);return{current:l,branches:c}})},{name:"gitlens_log",description:"Git Lens: recent commits (newest first). Optional filters: limit (default 20, max 100), branch, filepath. Read-only.",inputSchema:{type:"object",properties:{limit:{type:"number",description:"Max commits (1-100)"},branch:{type:"string",description:"Branch or tag to start from"},filepath:{type:"string",description:"Only commits that touched this path (relative to repo root)"}}},handler:n(async(d,l)=>(await d.log({depth:n2(l.limit,r2,t2),ref:typeof l.branch=="string"&&l.branch?l.branch:void 0,filepath:typeof l.filepath=="string"&&l.filepath?l.filepath:void 0})).map(u=>{var f;return{oid:u.oid,short:u.oid.slice(0,7),message:u.message.split(`
`)[0],author:u.author.name,date:new Date(u.author.timestamp*1e3).toISOString(),merge:(((f=u.parent)==null?void 0:f.length)??0)>1}}))},{name:"gitlens_changed_files",description:"Git Lens: files added/modified/deleted by a commit (compared to its first parent). Requires the commit oid. Read-only.",inputSchema:{type:"object",properties:{oid:{type:"string",description:"Full commit oid"}},required:["oid"]},handler:n(async(d,l)=>{let c=typeof l.oid=="string"?l.oid:"";if(!c)throw new Error("Par\xE2metro 'oid' \xE9 obrigat\xF3rio");let u=await d.changedFiles(c);return{oid:c,count:u.length,truncated:u.length>va,files:u.slice(0,va)}})}],o=[];for(let d of i)try{let l=r.registerTool(d);typeof l=="function"?o.push(l):typeof r.unregisterTool=="function"&&o.push(()=>{var c;return(c=r.unregisterTool)==null?void 0:c.call(r,d.name)})}catch(l){console.warn(`[GitLens] falha ao registrar a tool ${d.name}:`,l)}return()=>{for(let d of o)try{d()}catch{}}}var i2=`@charset "UTF-8";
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
  --toolbar-btn-color: var(--accent-color);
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
  border-color: var(--border-strong);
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
  letter-spacing: 0.04em;
  text-transform: uppercase;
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
  background: var(--bg-elevated);
  color: var(--text-primary);
  border-color: var(--border-color);
}
@media (hover: hover) {
  .gl-btn--secondary:not(:disabled):hover {
    background: var(--bg-active);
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
}
.gl-tags-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0 10px;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 4px;
  width: 100%;
}
.gl-tags-toolbar__count {
  flex: 1;
  font-size: 12px;
  color: var(--text-secondary);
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
  background: var(--toolbar-btn-bg);
  color: var(--toolbar-btn-color);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.gl-tags-toolbar__btn svg {
  width: 16px;
  height: 16px;
}
.gl-tags-toolbar__btn:hover {
  background: var(--color-primary);
  color: #ffffff;
}
.gl-tags-toolbar__btn:active {
  background: var(--color-primary-hover);
}
.gl-tags-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 0 16px;
  border-bottom: 1px solid var(--border-color);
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
  border: 1px solid var(--border-color) !important;
  border-radius: 6px !important;
  background: var(--bg-secondary) !important;
  color: var(--text-primary) !important;
  font-size: 14px !important;
  outline: none !important;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.gl-tags-form__name::placeholder {
  color: var(--text-muted) !important;
}
.gl-tags-form__name:focus {
  border-color: var(--accent-color) !important;
  box-shadow: 0 0 0 3px rgba(88, 166, 255, 0.25) !important;
}
.gl-tags-form__checkbox {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
  font-size: 13px !important;
  color: var(--text-secondary) !important;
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
  border: 1.5px solid var(--border-strong) !important;
  border-radius: 4px !important;
  background: var(--bg-secondary) !important;
  cursor: pointer !important;
  position: relative !important;
  margin: 0 !important;
  padding: 0 !important;
  transition: background 0.15s ease, border-color 0.15s ease !important;
}
.gl-tags-form__checkbox input[type=checkbox]:checked {
  background: var(--color-primary) !important;
  border-color: var(--color-primary) !important;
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
  border: 1px solid var(--border-color) !important;
  border-radius: 6px !important;
  background: var(--bg-secondary) !important;
  color: var(--text-primary) !important;
  font-size: 13px !important;
  resize: vertical;
  min-height: 56px;
  outline: none !important;
  font-family: inherit !important;
  line-height: 1.45 !important;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.gl-tags-form__message::placeholder {
  color: var(--text-muted) !important;
}
.gl-tags-form__message[hidden] {
  display: none;
}
.gl-tags-form__message:focus {
  border-color: var(--accent-color) !important;
  box-shadow: 0 0 0 3px rgba(88, 166, 255, 0.25) !important;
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
  border: 1px solid var(--border-secondary);
  border-radius: var(--tile-radius);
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
  color: var(--color-primary);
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
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100% !important;
}
.gl-tags-item__meta {
  font-size: 12px;
  color: var(--text-secondary);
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
  color: var(--text-secondary);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.gl-tags-item__action svg {
  width: 16px;
  height: 16px;
}
.gl-tags-item__action:hover:not(:disabled) {
  background: var(--danger-bg);
  color: var(--danger-color);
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
  background: var(--bg-hover);
  border-color: var(--border-color);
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
}`;document.head.appendChild(document.createElement("style")).appendChild(document.createTextNode(i2));var k0="gitlens.openPage",o2=new Set(["githubToken","gitlabToken"]);function a2(t){return o2.has(t)}var Zc=class{constructor(){this.baseUrl="";this.sidebarAppId=_i.id;this.iconClass="Gitlens_Acode";this.sidebar=null;this.visibilityObserver=null;this.gitlensPage=null;this.blameRepoWatcher=null;this.blameAppearance={gutter:"left",inline:!0};this.blame=new wa({getRepo:()=>this.getBlameRepo(),getAppearance:()=>this.blameAppearance});this.changeMarks=new ba({getRepo:()=>this.getBlameRepo(),getInnerShift:()=>this.blame.isEnabled&&this.blameAppearance.gutter==="inner"?14:0});this.sidebarApps=null;this.cleanupCheckoutCommand=null;this.cleanupMcpTools=null}async init(e,r,n){await r0(),this.sidebarApps=acode.require("sidebarApps"),acode.addIcon(this.iconClass,`${this.baseUrl}assets/icon.svg`),this.addSidebarApp(),this.registerCommands(),this.blameRepoWatcher=new Cr,Vm(()=>Ze.get("excludeGlobs")),Og(()=>Ze.get("showAvatarPhotos")),this.applyBlameSettings(),this.applyChangeSettings(),this.cleanupMcpTools=E0(()=>{var i;return((i=this.getBlameRepo())==null?void 0:i.dir)??null})}registerCommands(){this.gitlensPage=zg(()=>this.getActiveRepo());let e=acode.require("commands");e.addCommand({name:k0,description:"GitLens: Open Commits Graph",bindKey:{win:"Ctrl-Alt-G",mac:"Command-Alt-G"},exec:()=>{var r;return(r=this.gitlensPage)==null||r.open(),!0}}),e.addCommand({name:"gitlens.toggleBlame",description:"GitLens: Toggle Blame",bindKey:{win:"Ctrl-Alt-B"},exec:()=>{var n;let r=this.blame.toggle();return Ze.set("blameEnabled",r),(n=window.toast)==null||n.call(window,r?"Blame Actived":"Blame desativado",1500),!0}}),e.addCommand({name:"gitlens.blameNext",description:"GitLens: Next Blame Block",exec:()=>(this.blame.jumpBlock(1),!0)}),e.addCommand({name:"gitlens.blameDiagnose",description:"GitLens: Blame Diagnose",exec:()=>{var r;return(r=window.toast)==null||r.call(window,this.blame.diagnose(),6e3),!0}}),e.addCommand({name:"gitlens.blamePrev",description:"GitLens: Previous Blame Block",bindKey:{win:"Ctrl-Alt-K"},exec:()=>(this.blame.jumpBlock(-1),!0)}),e.addCommand({name:"gitlens.toggleChangeMarks",description:"GitLens: Toggle Change Marks",exec:()=>{var n;let r=this.changeMarks.toggle();return Ze.set("changeMarks",r),(n=window.toast)==null||n.call(window,r?"Marcas de mudan\xE7a ativadas":"Marcas de mudan\xE7a desativadas",1500),!0}}),e.addCommand({name:"gitlens.changeNext",description:"GitLens: Next Change",bindKey:{win:"Ctrl-Alt-N"},exec:()=>(this.changeMarks.jump(1),!0)}),e.addCommand({name:"gitlens.changePrev",description:"GitLens: Previous Change",bindKey:{win:"Ctrl-Alt-P"},exec:()=>(this.changeMarks.jump(-1),!0)}),e.addCommand({name:"gitlens.changeToggleBase",description:"GitLens: Change Marks \u2014 compare with index / HEAD",exec:()=>(this.changeMarks.toggleBase(),!0)}),this.cleanupCheckoutCommand=n0({name:"gitlens.checkoutBranch",description:"GitLens: Switch branches",placeholder:"Select the branch...",getItems:async()=>{var n;let r=this.getActiveRepo();return r?r.listBranches():((n=window.toast)==null||n.call(window,"No active Git",2500),[])},onSelect:async r=>{var i;let n=this.getActiveRepo();if(n)try{await n.checkoutBranch(r),(i=window.toast)==null||i.call(window,`Branch: ${r}`,2e3)}catch(o){ae(o)}}})}applyChangeSettings(){let e=Ze.getAll().changeMarks;e&&!this.changeMarks.isEnabled?this.changeMarks.start():!e&&this.changeMarks.isEnabled&&this.changeMarks.stop()}applyBlameSettings(){let e=Ze.getAll();this.blameAppearance={gutter:e.blameGutterPosition,inline:e.showBlameInline},e.blameEnabled&&!this.blame.isEnabled?this.blame.start():!e.blameEnabled&&this.blame.isEnabled?this.blame.stop():this.blame.redraw(),this.changeMarks.redraw()}getBlameRepo(){var n;let e=this.getActiveRepo();if(e)return e;let r=(n=this.blameRepoWatcher)==null?void 0:n.get();return(r==null?void 0:r.status)==="ready"?{dir:r.dir}:null}getActiveRepo(){var e,r;return((r=(e=this.sidebar)==null?void 0:e.getActiveRepo)==null?void 0:r.call(e))??null}addSidebarApp(){this.sidebarApps&&this.sidebarApps.add(this.iconClass,this.sidebarAppId,"Git Lens Acode",e=>{e.className="container-sidebar-lens";let r=document.createElement("div");r.className="container-sidebar-lens__body",r.addEventListener("touchstart",n=>n.stopPropagation(),{passive:!0}),r.addEventListener("touchmove",n=>n.stopPropagation(),{passive:!0}),r.innerHTML="",this.sidebar=new oa(r,{onCommit:()=>{this.blame.refresh()}}),e.appendChild(r),this.visibilityObserver=new IntersectionObserver(([n])=>{var i;(i=this.sidebar)==null||i.setVisible(n.isIntersecting)}),this.visibilityObserver.observe(e)},!1,()=>{var e;(e=this.sidebar)==null||e.refreshHeadNow()})}get setting(){let e=Ze.getAll();return{list:$c.map(n=>{if(n.type==="boolean")return{key:n.key,text:n.label,checkbox:!!e[n.key]};if(n.type==="select"){let i=n.options??[];return{key:n.key,text:n.label,select:i,value:e[n.key],valueText:o=>{var a;return((a=i.find(([s])=>s===o))==null?void 0:a[1])??String(o)}}}if(n.type==="password"){let i=!!e[n.key];return{key:n.key,text:n.label,prompt:n.label,promptType:"password",value:"",valueText:()=>i?"\u2022".repeat(8):"N\xE3o definido"}}return{key:n.key,text:n.label,prompt:n.label,promptType:n.type,value:e[n.key]}}),cb:(n,i)=>{if(a2(n)){Wg(n,String(i??""));return}let o=$c.find(s=>s.key===n),a=(o==null?void 0:o.type)==="number"?Number(i):i;Ze.set(n,a),(n==="blameEnabled"||n==="showBlameInline"||n==="blameGutterPosition")&&this.applyBlameSettings(),n==="changeMarks"&&this.applyChangeSettings()}}}async destroy(){var r,n,i,o,a,s;(r=this.visibilityObserver)==null||r.disconnect(),this.visibilityObserver=null,this.sidebarApps&&this.sidebarApps.remove(this.sidebarAppId),(n=this.sidebar)==null||n.destroy();let e=acode.require("commands");e.removeCommand(k0);for(let d of["gitlens.toggleBlame","gitlens.blameNext","gitlens.blamePrev","gitlens.blameDiagnose","gitlens.toggleChangeMarks","gitlens.changeNext","gitlens.changePrev","gitlens.changeToggleBase"])try{e.removeCommand(d)}catch{}this.blame.stop(),this.changeMarks.stop(),(i=this.blameRepoWatcher)==null||i.destroy(),this.blameRepoWatcher=null,(o=this.cleanupCheckoutCommand)==null||o.call(this),this.cleanupCheckoutCommand=null,(a=this.cleanupMcpTools)==null||a.call(this),this.cleanupMcpTools=null,(s=this.gitlensPage)==null||s.close(),this.gitlensPage=null,console.log("Plugin destru\xEDdo")}};if(window.acode){let t=new Zc;acode.setPluginInit(_i.id,async(e,r,{cacheFileUrl:n,cacheFile:i})=>{t.baseUrl=e.endsWith("/")?e:`${e}/`,await t.init(r,i,n)},t.setting),acode.setPluginUnmount(_i.id,()=>{t.destroy()})}})();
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
