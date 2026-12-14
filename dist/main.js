"use strict";(()=>{var pm=Object.create;var Gs=Object.defineProperty;var mm=Object.getOwnPropertyDescriptor;var gm=Object.getOwnPropertyNames;var wm=Object.getPrototypeOf,ym=Object.prototype.hasOwnProperty;var $=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var bm=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of gm(e))!ym.call(t,i)&&i!==r&&Gs(t,i,{get:()=>e[i],enumerable:!(n=mm(e,i))||n.enumerable});return t};var lt=(t,e,r)=>(r=t!=null?pm(wm(t)):{},bm(e||!t||!t.__esModule?Gs(r,"default",{value:t,enumerable:!0}):r,t));var js=$((Px,pa)=>{typeof Object.create=="function"?pa.exports=function(e,r){r&&(e.super_=r,e.prototype=Object.create(r.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:pa.exports=function(e,r){if(r){e.super_=r;var n=function(){};n.prototype=r.prototype,e.prototype=new n,e.prototype.constructor=e}}});var Zs=$(Bn=>{"use strict";Bn.byteLength=Rm;Bn.toByteArray=Pm;Bn.fromByteArray=$m;var Ye=[],Be=[],Im=typeof Uint8Array<"u"?Uint8Array:Array,ma="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(Pt=0,qs=ma.length;Pt<qs;++Pt)Ye[Pt]=ma[Pt],Be[ma.charCodeAt(Pt)]=Pt;var Pt,qs;Be[45]=62;Be[95]=63;function Ws(t){var e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var r=t.indexOf("=");r===-1&&(r=e);var n=r===e?0:4-r%4;return[r,n]}function Rm(t){var e=Ws(t),r=e[0],n=e[1];return(r+n)*3/4-n}function Om(t,e,r){return(e+r)*3/4-r}function Pm(t){var e,r=Ws(t),n=r[0],i=r[1],a=new Im(Om(t,n,i)),o=0,s=i>0?n-4:n,l;for(l=0;l<s;l+=4)e=Be[t.charCodeAt(l)]<<18|Be[t.charCodeAt(l+1)]<<12|Be[t.charCodeAt(l+2)]<<6|Be[t.charCodeAt(l+3)],a[o++]=e>>16&255,a[o++]=e>>8&255,a[o++]=e&255;return i===2&&(e=Be[t.charCodeAt(l)]<<2|Be[t.charCodeAt(l+1)]>>4,a[o++]=e&255),i===1&&(e=Be[t.charCodeAt(l)]<<10|Be[t.charCodeAt(l+1)]<<4|Be[t.charCodeAt(l+2)]>>2,a[o++]=e>>8&255,a[o++]=e&255),a}function Nm(t){return Ye[t>>18&63]+Ye[t>>12&63]+Ye[t>>6&63]+Ye[t&63]}function Bm(t,e,r){for(var n,i=[],a=e;a<r;a+=3)n=(t[a]<<16&16711680)+(t[a+1]<<8&65280)+(t[a+2]&255),i.push(Nm(n));return i.join("")}function $m(t){for(var e,r=t.length,n=r%3,i=[],a=16383,o=0,s=r-n;o<s;o+=a)i.push(Bm(t,o,o+a>s?s:o+a));return n===1?(e=t[r-1],i.push(Ye[e>>2]+Ye[e<<4&63]+"==")):n===2&&(e=(t[r-2]<<8)+t[r-1],i.push(Ye[e>>10]+Ye[e>>4&63]+Ye[e<<2&63]+"=")),i.join("")}});var Vs=$(ga=>{ga.read=function(t,e,r,n,i){var a,o,s=i*8-n-1,l=(1<<s)-1,c=l>>1,d=-7,u=r?i-1:0,f=r?-1:1,h=t[e+u];for(u+=f,a=h&(1<<-d)-1,h>>=-d,d+=s;d>0;a=a*256+t[e+u],u+=f,d-=8);for(o=a&(1<<-d)-1,a>>=-d,d+=n;d>0;o=o*256+t[e+u],u+=f,d-=8);if(a===0)a=1-c;else{if(a===l)return o?NaN:(h?-1:1)*(1/0);o=o+Math.pow(2,n),a=a-c}return(h?-1:1)*o*Math.pow(2,a-n)};ga.write=function(t,e,r,n,i,a){var o,s,l,c=a*8-i-1,d=(1<<c)-1,u=d>>1,f=i===23?Math.pow(2,-24)-Math.pow(2,-77):0,h=n?0:a-1,p=n?1:-1,m=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(s=isNaN(e)?1:0,o=d):(o=Math.floor(Math.log(e)/Math.LN2),e*(l=Math.pow(2,-o))<1&&(o--,l*=2),o+u>=1?e+=f/l:e+=f*Math.pow(2,1-u),e*l>=2&&(o++,l/=2),o+u>=d?(s=0,o=d):o+u>=1?(s=(e*l-1)*Math.pow(2,i),o=o+u):(s=e*Math.pow(2,u-1)*Math.pow(2,i),o=0));i>=8;t[r+h]=s&255,h+=p,s/=256,i-=8);for(o=o<<i|s,c+=i;c>0;t[r+h]=o&255,h+=p,o/=256,c-=8);t[r+h-p]|=m*128}});var Mn=$(sr=>{"use strict";var wa=Zs(),ar=Vs(),Ks=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;sr.Buffer=R;sr.SlowBuffer=Um;sr.INSPECT_MAX_BYTES=50;var $n=2147483647;sr.kMaxLength=$n;R.TYPED_ARRAY_SUPPORT=Fm();!R.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function Fm(){try{let t=new Uint8Array(1),e={foo:function(){return 42}};return Object.setPrototypeOf(e,Uint8Array.prototype),Object.setPrototypeOf(t,e),t.foo()===42}catch{return!1}}Object.defineProperty(R.prototype,"parent",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.buffer}});Object.defineProperty(R.prototype,"offset",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.byteOffset}});function dt(t){if(t>$n)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,R.prototype),e}function R(t,e,r){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return xa(t)}return Qs(t,e,r)}R.poolSize=8192;function Qs(t,e,r){if(typeof t=="string")return Lm(t,e);if(ArrayBuffer.isView(t))return Dm(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(Xe(t,ArrayBuffer)||t&&Xe(t.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(Xe(t,SharedArrayBuffer)||t&&Xe(t.buffer,SharedArrayBuffer)))return ba(t,e,r);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let n=t.valueOf&&t.valueOf();if(n!=null&&n!==t)return R.from(n,e,r);let i=Hm(t);if(i)return i;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return R.from(t[Symbol.toPrimitive]("string"),e,r);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}R.from=function(t,e,r){return Qs(t,e,r)};Object.setPrototypeOf(R.prototype,Uint8Array.prototype);Object.setPrototypeOf(R,Uint8Array);function ec(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Mm(t,e,r){return ec(t),t<=0?dt(t):e!==void 0?typeof r=="string"?dt(t).fill(e,r):dt(t).fill(e):dt(t)}R.alloc=function(t,e,r){return Mm(t,e,r)};function xa(t){return ec(t),dt(t<0?0:_a(t)|0)}R.allocUnsafe=function(t){return xa(t)};R.allocUnsafeSlow=function(t){return xa(t)};function Lm(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!R.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let r=tc(t,e)|0,n=dt(r),i=n.write(t,e);return i!==r&&(n=n.slice(0,i)),n}function ya(t){let e=t.length<0?0:_a(t.length)|0,r=dt(e);for(let n=0;n<e;n+=1)r[n]=t[n]&255;return r}function Dm(t){if(Xe(t,Uint8Array)){let e=new Uint8Array(t);return ba(e.buffer,e.byteOffset,e.byteLength)}return ya(t)}function ba(t,e,r){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(r||0))throw new RangeError('"length" is outside of buffer bounds');let n;return e===void 0&&r===void 0?n=new Uint8Array(t):r===void 0?n=new Uint8Array(t,e):n=new Uint8Array(t,e,r),Object.setPrototypeOf(n,R.prototype),n}function Hm(t){if(R.isBuffer(t)){let e=_a(t.length)|0,r=dt(e);return r.length===0||t.copy(r,0,0,e),r}if(t.length!==void 0)return typeof t.length!="number"||ka(t.length)?dt(0):ya(t);if(t.type==="Buffer"&&Array.isArray(t.data))return ya(t.data)}function _a(t){if(t>=$n)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+$n.toString(16)+" bytes");return t|0}function Um(t){return+t!=t&&(t=0),R.alloc(+t)}R.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==R.prototype};R.compare=function(e,r){if(Xe(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),Xe(r,Uint8Array)&&(r=R.from(r,r.offset,r.byteLength)),!R.isBuffer(e)||!R.isBuffer(r))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===r)return 0;let n=e.length,i=r.length;for(let a=0,o=Math.min(n,i);a<o;++a)if(e[a]!==r[a]){n=e[a],i=r[a];break}return n<i?-1:i<n?1:0};R.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};R.concat=function(e,r){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return R.alloc(0);let n;if(r===void 0)for(r=0,n=0;n<e.length;++n)r+=e[n].length;let i=R.allocUnsafe(r),a=0;for(n=0;n<e.length;++n){let o=e[n];if(Xe(o,Uint8Array))a+o.length>i.length?(R.isBuffer(o)||(o=R.from(o)),o.copy(i,a)):Uint8Array.prototype.set.call(i,o,a);else if(R.isBuffer(o))o.copy(i,a);else throw new TypeError('"list" argument must be an Array of Buffers');a+=o.length}return i};function tc(t,e){if(R.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||Xe(t,ArrayBuffer))return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let r=t.length,n=arguments.length>2&&arguments[2]===!0;if(!n&&r===0)return 0;let i=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return r;case"utf8":case"utf-8":return va(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return r*2;case"hex":return r>>>1;case"base64":return dc(t).length;default:if(i)return n?-1:va(t).length;e=(""+e).toLowerCase(),i=!0}}R.byteLength=tc;function Gm(t,e,r){let n=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((r===void 0||r>this.length)&&(r=this.length),r<=0)||(r>>>=0,e>>>=0,r<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Jm(this,e,r);case"utf8":case"utf-8":return nc(this,e,r);case"ascii":return Ym(this,e,r);case"latin1":case"binary":return Xm(this,e,r);case"base64":return Vm(this,e,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Qm(this,e,r);default:if(n)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),n=!0}}R.prototype._isBuffer=!0;function Nt(t,e,r){let n=t[e];t[e]=t[r],t[r]=n}R.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let r=0;r<e;r+=2)Nt(this,r,r+1);return this};R.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let r=0;r<e;r+=4)Nt(this,r,r+3),Nt(this,r+1,r+2);return this};R.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let r=0;r<e;r+=8)Nt(this,r,r+7),Nt(this,r+1,r+6),Nt(this,r+2,r+5),Nt(this,r+3,r+4);return this};R.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?nc(this,0,e):Gm.apply(this,arguments)};R.prototype.toLocaleString=R.prototype.toString;R.prototype.equals=function(e){if(!R.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:R.compare(this,e)===0};R.prototype.inspect=function(){let e="",r=sr.INSPECT_MAX_BYTES;return e=this.toString("hex",0,r).replace(/(.{2})/g,"$1 ").trim(),this.length>r&&(e+=" ... "),"<Buffer "+e+">"};Ks&&(R.prototype[Ks]=R.prototype.inspect);R.prototype.compare=function(e,r,n,i,a){if(Xe(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),!R.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(r===void 0&&(r=0),n===void 0&&(n=e?e.length:0),i===void 0&&(i=0),a===void 0&&(a=this.length),r<0||n>e.length||i<0||a>this.length)throw new RangeError("out of range index");if(i>=a&&r>=n)return 0;if(i>=a)return-1;if(r>=n)return 1;if(r>>>=0,n>>>=0,i>>>=0,a>>>=0,this===e)return 0;let o=a-i,s=n-r,l=Math.min(o,s),c=this.slice(i,a),d=e.slice(r,n);for(let u=0;u<l;++u)if(c[u]!==d[u]){o=c[u],s=d[u];break}return o<s?-1:s<o?1:0};function rc(t,e,r,n,i){if(t.length===0)return-1;if(typeof r=="string"?(n=r,r=0):r>2147483647?r=2147483647:r<-2147483648&&(r=-2147483648),r=+r,ka(r)&&(r=i?0:t.length-1),r<0&&(r=t.length+r),r>=t.length){if(i)return-1;r=t.length-1}else if(r<0)if(i)r=0;else return-1;if(typeof e=="string"&&(e=R.from(e,n)),R.isBuffer(e))return e.length===0?-1:Ys(t,e,r,n,i);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?i?Uint8Array.prototype.indexOf.call(t,e,r):Uint8Array.prototype.lastIndexOf.call(t,e,r):Ys(t,[e],r,n,i);throw new TypeError("val must be string, number or Buffer")}function Ys(t,e,r,n,i){let a=1,o=t.length,s=e.length;if(n!==void 0&&(n=String(n).toLowerCase(),n==="ucs2"||n==="ucs-2"||n==="utf16le"||n==="utf-16le")){if(t.length<2||e.length<2)return-1;a=2,o/=2,s/=2,r/=2}function l(d,u){return a===1?d[u]:d.readUInt16BE(u*a)}let c;if(i){let d=-1;for(c=r;c<o;c++)if(l(t,c)===l(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===s)return d*a}else d!==-1&&(c-=c-d),d=-1}else for(r+s>o&&(r=o-s),c=r;c>=0;c--){let d=!0;for(let u=0;u<s;u++)if(l(t,c+u)!==l(e,u)){d=!1;break}if(d)return c}return-1}R.prototype.includes=function(e,r,n){return this.indexOf(e,r,n)!==-1};R.prototype.indexOf=function(e,r,n){return rc(this,e,r,n,!0)};R.prototype.lastIndexOf=function(e,r,n){return rc(this,e,r,n,!1)};function zm(t,e,r,n){r=Number(r)||0;let i=t.length-r;n?(n=Number(n),n>i&&(n=i)):n=i;let a=e.length;n>a/2&&(n=a/2);let o;for(o=0;o<n;++o){let s=parseInt(e.substr(o*2,2),16);if(ka(s))return o;t[r+o]=s}return o}function jm(t,e,r,n){return Fn(va(e,t.length-r),t,r,n)}function qm(t,e,r,n){return Fn(ng(e),t,r,n)}function Wm(t,e,r,n){return Fn(dc(e),t,r,n)}function Zm(t,e,r,n){return Fn(ig(e,t.length-r),t,r,n)}R.prototype.write=function(e,r,n,i){if(r===void 0)i="utf8",n=this.length,r=0;else if(n===void 0&&typeof r=="string")i=r,n=this.length,r=0;else if(isFinite(r))r=r>>>0,isFinite(n)?(n=n>>>0,i===void 0&&(i="utf8")):(i=n,n=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let a=this.length-r;if((n===void 0||n>a)&&(n=a),e.length>0&&(n<0||r<0)||r>this.length)throw new RangeError("Attempt to write outside buffer bounds");i||(i="utf8");let o=!1;for(;;)switch(i){case"hex":return zm(this,e,r,n);case"utf8":case"utf-8":return jm(this,e,r,n);case"ascii":case"latin1":case"binary":return qm(this,e,r,n);case"base64":return Wm(this,e,r,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Zm(this,e,r,n);default:if(o)throw new TypeError("Unknown encoding: "+i);i=(""+i).toLowerCase(),o=!0}};R.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Vm(t,e,r){return e===0&&r===t.length?wa.fromByteArray(t):wa.fromByteArray(t.slice(e,r))}function nc(t,e,r){r=Math.min(t.length,r);let n=[],i=e;for(;i<r;){let a=t[i],o=null,s=a>239?4:a>223?3:a>191?2:1;if(i+s<=r){let l,c,d,u;switch(s){case 1:a<128&&(o=a);break;case 2:l=t[i+1],(l&192)===128&&(u=(a&31)<<6|l&63,u>127&&(o=u));break;case 3:l=t[i+1],c=t[i+2],(l&192)===128&&(c&192)===128&&(u=(a&15)<<12|(l&63)<<6|c&63,u>2047&&(u<55296||u>57343)&&(o=u));break;case 4:l=t[i+1],c=t[i+2],d=t[i+3],(l&192)===128&&(c&192)===128&&(d&192)===128&&(u=(a&15)<<18|(l&63)<<12|(c&63)<<6|d&63,u>65535&&u<1114112&&(o=u))}}o===null?(o=65533,s=1):o>65535&&(o-=65536,n.push(o>>>10&1023|55296),o=56320|o&1023),n.push(o),i+=s}return Km(n)}var Xs=4096;function Km(t){let e=t.length;if(e<=Xs)return String.fromCharCode.apply(String,t);let r="",n=0;for(;n<e;)r+=String.fromCharCode.apply(String,t.slice(n,n+=Xs));return r}function Ym(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]&127);return n}function Xm(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]);return n}function Jm(t,e,r){let n=t.length;(!e||e<0)&&(e=0),(!r||r<0||r>n)&&(r=n);let i="";for(let a=e;a<r;++a)i+=ag[t[a]];return i}function Qm(t,e,r){let n=t.slice(e,r),i="";for(let a=0;a<n.length-1;a+=2)i+=String.fromCharCode(n[a]+n[a+1]*256);return i}R.prototype.slice=function(e,r){let n=this.length;e=~~e,r=r===void 0?n:~~r,e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),r<0?(r+=n,r<0&&(r=0)):r>n&&(r=n),r<e&&(r=e);let i=this.subarray(e,r);return Object.setPrototypeOf(i,R.prototype),i};function fe(t,e,r){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>r)throw new RangeError("Trying to access beyond buffer length")}R.prototype.readUintLE=R.prototype.readUIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||fe(e,r,this.length);let i=this[e],a=1,o=0;for(;++o<r&&(a*=256);)i+=this[e+o]*a;return i};R.prototype.readUintBE=R.prototype.readUIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||fe(e,r,this.length);let i=this[e+--r],a=1;for(;r>0&&(a*=256);)i+=this[e+--r]*a;return i};R.prototype.readUint8=R.prototype.readUInt8=function(e,r){return e=e>>>0,r||fe(e,1,this.length),this[e]};R.prototype.readUint16LE=R.prototype.readUInt16LE=function(e,r){return e=e>>>0,r||fe(e,2,this.length),this[e]|this[e+1]<<8};R.prototype.readUint16BE=R.prototype.readUInt16BE=function(e,r){return e=e>>>0,r||fe(e,2,this.length),this[e]<<8|this[e+1]};R.prototype.readUint32LE=R.prototype.readUInt32LE=function(e,r){return e=e>>>0,r||fe(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};R.prototype.readUint32BE=R.prototype.readUInt32BE=function(e,r){return e=e>>>0,r||fe(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};R.prototype.readBigUInt64LE=vt(function(e){e=e>>>0,or(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&Hr(e,this.length-8);let i=r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,a=this[++e]+this[++e]*2**8+this[++e]*2**16+n*2**24;return BigInt(i)+(BigInt(a)<<BigInt(32))});R.prototype.readBigUInt64BE=vt(function(e){e=e>>>0,or(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&Hr(e,this.length-8);let i=r*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],a=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n;return(BigInt(i)<<BigInt(32))+BigInt(a)});R.prototype.readIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||fe(e,r,this.length);let i=this[e],a=1,o=0;for(;++o<r&&(a*=256);)i+=this[e+o]*a;return a*=128,i>=a&&(i-=Math.pow(2,8*r)),i};R.prototype.readIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||fe(e,r,this.length);let i=r,a=1,o=this[e+--i];for(;i>0&&(a*=256);)o+=this[e+--i]*a;return a*=128,o>=a&&(o-=Math.pow(2,8*r)),o};R.prototype.readInt8=function(e,r){return e=e>>>0,r||fe(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};R.prototype.readInt16LE=function(e,r){e=e>>>0,r||fe(e,2,this.length);let n=this[e]|this[e+1]<<8;return n&32768?n|4294901760:n};R.prototype.readInt16BE=function(e,r){e=e>>>0,r||fe(e,2,this.length);let n=this[e+1]|this[e]<<8;return n&32768?n|4294901760:n};R.prototype.readInt32LE=function(e,r){return e=e>>>0,r||fe(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};R.prototype.readInt32BE=function(e,r){return e=e>>>0,r||fe(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};R.prototype.readBigInt64LE=vt(function(e){e=e>>>0,or(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&Hr(e,this.length-8);let i=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(n<<24);return(BigInt(i)<<BigInt(32))+BigInt(r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)});R.prototype.readBigInt64BE=vt(function(e){e=e>>>0,or(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&Hr(e,this.length-8);let i=(r<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(i)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n)});R.prototype.readFloatLE=function(e,r){return e=e>>>0,r||fe(e,4,this.length),ar.read(this,e,!0,23,4)};R.prototype.readFloatBE=function(e,r){return e=e>>>0,r||fe(e,4,this.length),ar.read(this,e,!1,23,4)};R.prototype.readDoubleLE=function(e,r){return e=e>>>0,r||fe(e,8,this.length),ar.read(this,e,!0,52,8)};R.prototype.readDoubleBE=function(e,r){return e=e>>>0,r||fe(e,8,this.length),ar.read(this,e,!1,52,8)};function Ce(t,e,r,n,i,a){if(!R.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>i||e<a)throw new RangeError('"value" argument is out of bounds');if(r+n>t.length)throw new RangeError("Index out of range")}R.prototype.writeUintLE=R.prototype.writeUIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Ce(this,e,r,n,s,0)}let a=1,o=0;for(this[r]=e&255;++o<n&&(a*=256);)this[r+o]=e/a&255;return r+n};R.prototype.writeUintBE=R.prototype.writeUIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Ce(this,e,r,n,s,0)}let a=n-1,o=1;for(this[r+a]=e&255;--a>=0&&(o*=256);)this[r+a]=e/o&255;return r+n};R.prototype.writeUint8=R.prototype.writeUInt8=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,1,255,0),this[r]=e&255,r+1};R.prototype.writeUint16LE=R.prototype.writeUInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,2,65535,0),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeUint16BE=R.prototype.writeUInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,2,65535,0),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeUint32LE=R.prototype.writeUInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,4,4294967295,0),this[r+3]=e>>>24,this[r+2]=e>>>16,this[r+1]=e>>>8,this[r]=e&255,r+4};R.prototype.writeUint32BE=R.prototype.writeUInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,4,4294967295,0),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};function ic(t,e,r,n,i){lc(e,n,i,t,r,7);let a=Number(e&BigInt(4294967295));t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a;let o=Number(e>>BigInt(32)&BigInt(4294967295));return t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o,r}function ac(t,e,r,n,i){lc(e,n,i,t,r,7);let a=Number(e&BigInt(4294967295));t[r+7]=a,a=a>>8,t[r+6]=a,a=a>>8,t[r+5]=a,a=a>>8,t[r+4]=a;let o=Number(e>>BigInt(32)&BigInt(4294967295));return t[r+3]=o,o=o>>8,t[r+2]=o,o=o>>8,t[r+1]=o,o=o>>8,t[r]=o,r+8}R.prototype.writeBigUInt64LE=vt(function(e,r=0){return ic(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeBigUInt64BE=vt(function(e,r=0){return ac(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let l=Math.pow(2,8*n-1);Ce(this,e,r,n,l-1,-l)}let a=0,o=1,s=0;for(this[r]=e&255;++a<n&&(o*=256);)e<0&&s===0&&this[r+a-1]!==0&&(s=1),this[r+a]=(e/o>>0)-s&255;return r+n};R.prototype.writeIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let l=Math.pow(2,8*n-1);Ce(this,e,r,n,l-1,-l)}let a=n-1,o=1,s=0;for(this[r+a]=e&255;--a>=0&&(o*=256);)e<0&&s===0&&this[r+a+1]!==0&&(s=1),this[r+a]=(e/o>>0)-s&255;return r+n};R.prototype.writeInt8=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,1,127,-128),e<0&&(e=255+e+1),this[r]=e&255,r+1};R.prototype.writeInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,2,32767,-32768),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,2,32767,-32768),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,4,2147483647,-2147483648),this[r]=e&255,this[r+1]=e>>>8,this[r+2]=e>>>16,this[r+3]=e>>>24,r+4};R.prototype.writeInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Ce(this,e,r,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};R.prototype.writeBigInt64LE=vt(function(e,r=0){return ic(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});R.prototype.writeBigInt64BE=vt(function(e,r=0){return ac(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function oc(t,e,r,n,i,a){if(r+n>t.length)throw new RangeError("Index out of range");if(r<0)throw new RangeError("Index out of range")}function sc(t,e,r,n,i){return e=+e,r=r>>>0,i||oc(t,e,r,4,34028234663852886e22,-34028234663852886e22),ar.write(t,e,r,n,23,4),r+4}R.prototype.writeFloatLE=function(e,r,n){return sc(this,e,r,!0,n)};R.prototype.writeFloatBE=function(e,r,n){return sc(this,e,r,!1,n)};function cc(t,e,r,n,i){return e=+e,r=r>>>0,i||oc(t,e,r,8,17976931348623157e292,-17976931348623157e292),ar.write(t,e,r,n,52,8),r+8}R.prototype.writeDoubleLE=function(e,r,n){return cc(this,e,r,!0,n)};R.prototype.writeDoubleBE=function(e,r,n){return cc(this,e,r,!1,n)};R.prototype.copy=function(e,r,n,i){if(!R.isBuffer(e))throw new TypeError("argument should be a Buffer");if(n||(n=0),!i&&i!==0&&(i=this.length),r>=e.length&&(r=e.length),r||(r=0),i>0&&i<n&&(i=n),i===n||e.length===0||this.length===0)return 0;if(r<0)throw new RangeError("targetStart out of bounds");if(n<0||n>=this.length)throw new RangeError("Index out of range");if(i<0)throw new RangeError("sourceEnd out of bounds");i>this.length&&(i=this.length),e.length-r<i-n&&(i=e.length-r+n);let a=i-n;return this===e&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(r,n,i):Uint8Array.prototype.set.call(e,this.subarray(n,i),r),a};R.prototype.fill=function(e,r,n,i){if(typeof e=="string"){if(typeof r=="string"?(i=r,r=0,n=this.length):typeof n=="string"&&(i=n,n=this.length),i!==void 0&&typeof i!="string")throw new TypeError("encoding must be a string");if(typeof i=="string"&&!R.isEncoding(i))throw new TypeError("Unknown encoding: "+i);if(e.length===1){let o=e.charCodeAt(0);(i==="utf8"&&o<128||i==="latin1")&&(e=o)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(r<0||this.length<r||this.length<n)throw new RangeError("Out of range index");if(n<=r)return this;r=r>>>0,n=n===void 0?this.length:n>>>0,e||(e=0);let a;if(typeof e=="number")for(a=r;a<n;++a)this[a]=e;else{let o=R.isBuffer(e)?e:R.from(e,i),s=o.length;if(s===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(a=0;a<n-r;++a)this[a+r]=o[a%s]}return this};var ir={};function Ea(t,e,r){ir[t]=class extends r{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(i){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:i,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Ea("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Ea("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Ea("ERR_OUT_OF_RANGE",function(t,e,r){let n=`The value of "${t}" is out of range.`,i=r;return Number.isInteger(r)&&Math.abs(r)>2**32?i=Js(String(r)):typeof r=="bigint"&&(i=String(r),(r>BigInt(2)**BigInt(32)||r<-(BigInt(2)**BigInt(32)))&&(i=Js(i)),i+="n"),n+=` It must be ${e}. Received ${i}`,n},RangeError);function Js(t){let e="",r=t.length,n=t[0]==="-"?1:0;for(;r>=n+4;r-=3)e=`_${t.slice(r-3,r)}${e}`;return`${t.slice(0,r)}${e}`}function eg(t,e,r){or(e,"offset"),(t[e]===void 0||t[e+r]===void 0)&&Hr(e,t.length-(r+1))}function lc(t,e,r,n,i,a){if(t>r||t<e){let o=typeof e=="bigint"?"n":"",s;throw a>3?e===0||e===BigInt(0)?s=`>= 0${o} and < 2${o} ** ${(a+1)*8}${o}`:s=`>= -(2${o} ** ${(a+1)*8-1}${o}) and < 2 ** ${(a+1)*8-1}${o}`:s=`>= ${e}${o} and <= ${r}${o}`,new ir.ERR_OUT_OF_RANGE("value",s,t)}eg(n,i,a)}function or(t,e){if(typeof t!="number")throw new ir.ERR_INVALID_ARG_TYPE(e,"number",t)}function Hr(t,e,r){throw Math.floor(t)!==t?(or(t,r),new ir.ERR_OUT_OF_RANGE(r||"offset","an integer",t)):e<0?new ir.ERR_BUFFER_OUT_OF_BOUNDS:new ir.ERR_OUT_OF_RANGE(r||"offset",`>= ${r?1:0} and <= ${e}`,t)}var tg=/[^+/0-9A-Za-z-_]/g;function rg(t){if(t=t.split("=")[0],t=t.trim().replace(tg,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function va(t,e){e=e||1/0;let r,n=t.length,i=null,a=[];for(let o=0;o<n;++o){if(r=t.charCodeAt(o),r>55295&&r<57344){if(!i){if(r>56319){(e-=3)>-1&&a.push(239,191,189);continue}else if(o+1===n){(e-=3)>-1&&a.push(239,191,189);continue}i=r;continue}if(r<56320){(e-=3)>-1&&a.push(239,191,189),i=r;continue}r=(i-55296<<10|r-56320)+65536}else i&&(e-=3)>-1&&a.push(239,191,189);if(i=null,r<128){if((e-=1)<0)break;a.push(r)}else if(r<2048){if((e-=2)<0)break;a.push(r>>6|192,r&63|128)}else if(r<65536){if((e-=3)<0)break;a.push(r>>12|224,r>>6&63|128,r&63|128)}else if(r<1114112){if((e-=4)<0)break;a.push(r>>18|240,r>>12&63|128,r>>6&63|128,r&63|128)}else throw new Error("Invalid code point")}return a}function ng(t){let e=[];for(let r=0;r<t.length;++r)e.push(t.charCodeAt(r)&255);return e}function ig(t,e){let r,n,i,a=[];for(let o=0;o<t.length&&!((e-=2)<0);++o)r=t.charCodeAt(o),n=r>>8,i=r%256,a.push(i),a.push(n);return a}function dc(t){return wa.toByteArray(rg(t))}function Fn(t,e,r,n){let i;for(i=0;i<n&&!(i+r>=e.length||i>=t.length);++i)e[i+r]=t[i];return i}function Xe(t,e){return t instanceof e||t!=null&&t.constructor!=null&&t.constructor.name!=null&&t.constructor.name===e.name}function ka(t){return t!==t}var ag=(function(){let t="0123456789abcdef",e=new Array(256);for(let r=0;r<16;++r){let n=r*16;for(let i=0;i<16;++i)e[n+i]=t[r]+t[i]}return e})();function vt(t){return typeof BigInt>"u"?og:t}function og(){throw new Error("BigInt not supported")}});var Ca=$((Ta,fc)=>{var Ln=Mn(),Je=Ln.Buffer;function uc(t,e){for(var r in t)e[r]=t[r]}Je.from&&Je.alloc&&Je.allocUnsafe&&Je.allocUnsafeSlow?fc.exports=Ln:(uc(Ln,Ta),Ta.Buffer=Bt);function Bt(t,e,r){return Je(t,e,r)}Bt.prototype=Object.create(Je.prototype);uc(Je,Bt);Bt.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return Je(t,e,r)};Bt.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=Je(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};Bt.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Je(t)};Bt.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Ln.SlowBuffer(t)}});var mc=$((Sa,pc)=>{var Dn=Mn(),Qe=Dn.Buffer;function hc(t,e){for(var r in t)e[r]=t[r]}Qe.from&&Qe.alloc&&Qe.allocUnsafe&&Qe.allocUnsafeSlow?pc.exports=Dn:(hc(Dn,Sa),Sa.Buffer=$t);function $t(t,e,r){return Qe(t,e,r)}$t.prototype=Object.create(Qe.prototype);hc(Qe,$t);$t.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return Qe(t,e,r)};$t.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=Qe(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};$t.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Qe(t)};$t.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Dn.SlowBuffer(t)}});var wc=$((Mx,gc)=>{var sg={}.toString;gc.exports=Array.isArray||function(t){return sg.call(t)=="[object Array]"}});var cr=$((Lx,yc)=>{"use strict";yc.exports=TypeError});var Aa=$((Dx,bc)=>{"use strict";bc.exports=Object});var xc=$((Hx,vc)=>{"use strict";vc.exports=Error});var Ec=$((Ux,_c)=>{"use strict";_c.exports=EvalError});var Tc=$((Gx,kc)=>{"use strict";kc.exports=RangeError});var Sc=$((zx,Cc)=>{"use strict";Cc.exports=ReferenceError});var Ia=$((jx,Ac)=>{"use strict";Ac.exports=SyntaxError});var Rc=$((qx,Ic)=>{"use strict";Ic.exports=URIError});var Pc=$((Wx,Oc)=>{"use strict";Oc.exports=Math.abs});var Bc=$((Zx,Nc)=>{"use strict";Nc.exports=Math.floor});var Fc=$((Vx,$c)=>{"use strict";$c.exports=Math.max});var Lc=$((Kx,Mc)=>{"use strict";Mc.exports=Math.min});var Hc=$((Yx,Dc)=>{"use strict";Dc.exports=Math.pow});var Gc=$((Xx,Uc)=>{"use strict";Uc.exports=Math.round});var jc=$((Jx,zc)=>{"use strict";zc.exports=Number.isNaN||function(e){return e!==e}});var Wc=$((Qx,qc)=>{"use strict";var cg=jc();qc.exports=function(e){return cg(e)||e===0?e:e<0?-1:1}});var Vc=$((e_,Zc)=>{"use strict";Zc.exports=Object.getOwnPropertyDescriptor});var lr=$((t_,Kc)=>{"use strict";var Hn=Vc();if(Hn)try{Hn([],"length")}catch{Hn=null}Kc.exports=Hn});var Ur=$((r_,Yc)=>{"use strict";var Un=Object.defineProperty||!1;if(Un)try{Un({},"a",{value:1})}catch{Un=!1}Yc.exports=Un});var Ra=$((n_,Xc)=>{"use strict";Xc.exports=function(){if(typeof Symbol!="function"||typeof Object.getOwnPropertySymbols!="function")return!1;if(typeof Symbol.iterator=="symbol")return!0;var e={},r=Symbol("test"),n=Object(r);if(typeof r=="string"||Object.prototype.toString.call(r)!=="[object Symbol]"||Object.prototype.toString.call(n)!=="[object Symbol]")return!1;var i=42;e[r]=i;for(var a in e)return!1;if(typeof Object.keys=="function"&&Object.keys(e).length!==0||typeof Object.getOwnPropertyNames=="function"&&Object.getOwnPropertyNames(e).length!==0)return!1;var o=Object.getOwnPropertySymbols(e);if(o.length!==1||o[0]!==r||!Object.prototype.propertyIsEnumerable.call(e,r))return!1;if(typeof Object.getOwnPropertyDescriptor=="function"){var s=Object.getOwnPropertyDescriptor(e,r);if(s.value!==i||s.enumerable!==!0)return!1}return!0}});var el=$((i_,Qc)=>{"use strict";var Jc=typeof Symbol<"u"&&Symbol,lg=Ra();Qc.exports=function(){return typeof Jc!="function"||typeof Symbol!="function"||typeof Jc("foo")!="symbol"||typeof Symbol("bar")!="symbol"?!1:lg()}});var Oa=$((a_,tl)=>{"use strict";tl.exports=typeof Reflect<"u"&&Reflect.getPrototypeOf||null});var Pa=$((o_,rl)=>{"use strict";var dg=Aa();rl.exports=dg.getPrototypeOf||null});var al=$((s_,il)=>{"use strict";var ug="Function.prototype.bind called on incompatible ",fg=Object.prototype.toString,hg=Math.max,pg="[object Function]",nl=function(e,r){for(var n=[],i=0;i<e.length;i+=1)n[i]=e[i];for(var a=0;a<r.length;a+=1)n[a+e.length]=r[a];return n},mg=function(e,r){for(var n=[],i=r||0,a=0;i<e.length;i+=1,a+=1)n[a]=e[i];return n},gg=function(t,e){for(var r="",n=0;n<t.length;n+=1)r+=t[n],n+1<t.length&&(r+=e);return r};il.exports=function(e){var r=this;if(typeof r!="function"||fg.apply(r)!==pg)throw new TypeError(ug+r);for(var n=mg(arguments,1),i,a=function(){if(this instanceof i){var d=r.apply(this,nl(n,arguments));return Object(d)===d?d:this}return r.apply(e,nl(n,arguments))},o=hg(0,r.length-n.length),s=[],l=0;l<o;l++)s[l]="$"+l;if(i=Function("binder","return function ("+gg(s,",")+"){ return binder.apply(this,arguments); }")(a),r.prototype){var c=function(){};c.prototype=r.prototype,i.prototype=new c,c.prototype=null}return i}});var dr=$((c_,ol)=>{"use strict";var wg=al();ol.exports=Function.prototype.bind||wg});var Gn=$((l_,sl)=>{"use strict";sl.exports=Function.prototype.call});var zn=$((d_,cl)=>{"use strict";cl.exports=Function.prototype.apply});var dl=$((u_,ll)=>{"use strict";ll.exports=typeof Reflect<"u"&&Reflect&&Reflect.apply});var Na=$((f_,ul)=>{"use strict";var yg=dr(),bg=zn(),vg=Gn(),xg=dl();ul.exports=xg||yg.call(vg,bg)});var jn=$((h_,fl)=>{"use strict";var _g=dr(),Eg=cr(),kg=Gn(),Tg=Na();fl.exports=function(e){if(e.length<1||typeof e[0]!="function")throw new Eg("a function is required");return Tg(_g,kg,e)}});var yl=$((p_,wl)=>{"use strict";var Cg=jn(),hl=lr(),ml;try{ml=[].__proto__===Array.prototype}catch(t){if(!t||typeof t!="object"||!("code"in t)||t.code!=="ERR_PROTO_ACCESS")throw t}var Ba=!!ml&&hl&&hl(Object.prototype,"__proto__"),gl=Object,pl=gl.getPrototypeOf;wl.exports=Ba&&typeof Ba.get=="function"?Cg([Ba.get]):typeof pl=="function"?function(e){return pl(e==null?e:gl(e))}:!1});var $a=$((m_,_l)=>{"use strict";var bl=Oa(),vl=Pa(),xl=yl();_l.exports=bl?function(e){return bl(e)}:vl?function(e){if(!e||typeof e!="object"&&typeof e!="function")throw new TypeError("getProto: not an object");return vl(e)}:xl?function(e){return xl(e)}:null});var kl=$((g_,El)=>{"use strict";var Sg=Function.prototype.call,Ag=Object.prototype.hasOwnProperty,Ig=dr();El.exports=Ig.call(Sg,Ag)});var La=$((w_,Rl)=>{"use strict";var G,Rg=Aa(),Og=xc(),Pg=Ec(),Ng=Tc(),Bg=Sc(),pr=Ia(),hr=cr(),$g=Rc(),Fg=Pc(),Mg=Bc(),Lg=Fc(),Dg=Lc(),Hg=Hc(),Ug=Gc(),Gg=Wc(),Al=Function,Fa=function(t){try{return Al('"use strict"; return ('+t+").constructor;")()}catch{}},Gr=lr(),zg=Ur(),Ma=function(){throw new hr},jg=Gr?(function(){try{return arguments.callee,Ma}catch{try{return Gr(arguments,"callee").get}catch{return Ma}}})():Ma,ur=el()(),he=$a(),qg=Pa(),Wg=Oa(),Il=zn(),zr=Gn(),fr={},Zg=typeof Uint8Array>"u"||!he?G:he(Uint8Array),Ft={__proto__:null,"%AggregateError%":typeof AggregateError>"u"?G:AggregateError,"%Array%":Array,"%ArrayBuffer%":typeof ArrayBuffer>"u"?G:ArrayBuffer,"%ArrayIteratorPrototype%":ur&&he?he([][Symbol.iterator]()):G,"%AsyncFromSyncIteratorPrototype%":G,"%AsyncFunction%":fr,"%AsyncGenerator%":fr,"%AsyncGeneratorFunction%":fr,"%AsyncIteratorPrototype%":fr,"%Atomics%":typeof Atomics>"u"?G:Atomics,"%BigInt%":typeof BigInt>"u"?G:BigInt,"%BigInt64Array%":typeof BigInt64Array>"u"?G:BigInt64Array,"%BigUint64Array%":typeof BigUint64Array>"u"?G:BigUint64Array,"%Boolean%":Boolean,"%DataView%":typeof DataView>"u"?G:DataView,"%Date%":Date,"%decodeURI%":decodeURI,"%decodeURIComponent%":decodeURIComponent,"%encodeURI%":encodeURI,"%encodeURIComponent%":encodeURIComponent,"%Error%":Og,"%eval%":eval,"%EvalError%":Pg,"%Float16Array%":typeof Float16Array>"u"?G:Float16Array,"%Float32Array%":typeof Float32Array>"u"?G:Float32Array,"%Float64Array%":typeof Float64Array>"u"?G:Float64Array,"%FinalizationRegistry%":typeof FinalizationRegistry>"u"?G:FinalizationRegistry,"%Function%":Al,"%GeneratorFunction%":fr,"%Int8Array%":typeof Int8Array>"u"?G:Int8Array,"%Int16Array%":typeof Int16Array>"u"?G:Int16Array,"%Int32Array%":typeof Int32Array>"u"?G:Int32Array,"%isFinite%":isFinite,"%isNaN%":isNaN,"%IteratorPrototype%":ur&&he?he(he([][Symbol.iterator]())):G,"%JSON%":typeof JSON=="object"?JSON:G,"%Map%":typeof Map>"u"?G:Map,"%MapIteratorPrototype%":typeof Map>"u"||!ur||!he?G:he(new Map()[Symbol.iterator]()),"%Math%":Math,"%Number%":Number,"%Object%":Rg,"%Object.getOwnPropertyDescriptor%":Gr,"%parseFloat%":parseFloat,"%parseInt%":parseInt,"%Promise%":typeof Promise>"u"?G:Promise,"%Proxy%":typeof Proxy>"u"?G:Proxy,"%RangeError%":Ng,"%ReferenceError%":Bg,"%Reflect%":typeof Reflect>"u"?G:Reflect,"%RegExp%":RegExp,"%Set%":typeof Set>"u"?G:Set,"%SetIteratorPrototype%":typeof Set>"u"||!ur||!he?G:he(new Set()[Symbol.iterator]()),"%SharedArrayBuffer%":typeof SharedArrayBuffer>"u"?G:SharedArrayBuffer,"%String%":String,"%StringIteratorPrototype%":ur&&he?he(""[Symbol.iterator]()):G,"%Symbol%":ur?Symbol:G,"%SyntaxError%":pr,"%ThrowTypeError%":jg,"%TypedArray%":Zg,"%TypeError%":hr,"%Uint8Array%":typeof Uint8Array>"u"?G:Uint8Array,"%Uint8ClampedArray%":typeof Uint8ClampedArray>"u"?G:Uint8ClampedArray,"%Uint16Array%":typeof Uint16Array>"u"?G:Uint16Array,"%Uint32Array%":typeof Uint32Array>"u"?G:Uint32Array,"%URIError%":$g,"%WeakMap%":typeof WeakMap>"u"?G:WeakMap,"%WeakRef%":typeof WeakRef>"u"?G:WeakRef,"%WeakSet%":typeof WeakSet>"u"?G:WeakSet,"%Function.prototype.call%":zr,"%Function.prototype.apply%":Il,"%Object.defineProperty%":zg,"%Object.getPrototypeOf%":qg,"%Math.abs%":Fg,"%Math.floor%":Mg,"%Math.max%":Lg,"%Math.min%":Dg,"%Math.pow%":Hg,"%Math.round%":Ug,"%Math.sign%":Gg,"%Reflect.getPrototypeOf%":Wg};if(he)try{null.error}catch(t){Tl=he(he(t)),Ft["%Error.prototype%"]=Tl}var Tl,Vg=function t(e){var r;if(e==="%AsyncFunction%")r=Fa("async function () {}");else if(e==="%GeneratorFunction%")r=Fa("function* () {}");else if(e==="%AsyncGeneratorFunction%")r=Fa("async function* () {}");else if(e==="%AsyncGenerator%"){var n=t("%AsyncGeneratorFunction%");n&&(r=n.prototype)}else if(e==="%AsyncIteratorPrototype%"){var i=t("%AsyncGenerator%");i&&he&&(r=he(i.prototype))}return Ft[e]=r,r},Cl={__proto__:null,"%ArrayBufferPrototype%":["ArrayBuffer","prototype"],"%ArrayPrototype%":["Array","prototype"],"%ArrayProto_entries%":["Array","prototype","entries"],"%ArrayProto_forEach%":["Array","prototype","forEach"],"%ArrayProto_keys%":["Array","prototype","keys"],"%ArrayProto_values%":["Array","prototype","values"],"%AsyncFunctionPrototype%":["AsyncFunction","prototype"],"%AsyncGenerator%":["AsyncGeneratorFunction","prototype"],"%AsyncGeneratorPrototype%":["AsyncGeneratorFunction","prototype","prototype"],"%BooleanPrototype%":["Boolean","prototype"],"%DataViewPrototype%":["DataView","prototype"],"%DatePrototype%":["Date","prototype"],"%ErrorPrototype%":["Error","prototype"],"%EvalErrorPrototype%":["EvalError","prototype"],"%Float32ArrayPrototype%":["Float32Array","prototype"],"%Float64ArrayPrototype%":["Float64Array","prototype"],"%FunctionPrototype%":["Function","prototype"],"%Generator%":["GeneratorFunction","prototype"],"%GeneratorPrototype%":["GeneratorFunction","prototype","prototype"],"%Int8ArrayPrototype%":["Int8Array","prototype"],"%Int16ArrayPrototype%":["Int16Array","prototype"],"%Int32ArrayPrototype%":["Int32Array","prototype"],"%JSONParse%":["JSON","parse"],"%JSONStringify%":["JSON","stringify"],"%MapPrototype%":["Map","prototype"],"%NumberPrototype%":["Number","prototype"],"%ObjectPrototype%":["Object","prototype"],"%ObjProto_toString%":["Object","prototype","toString"],"%ObjProto_valueOf%":["Object","prototype","valueOf"],"%PromisePrototype%":["Promise","prototype"],"%PromiseProto_then%":["Promise","prototype","then"],"%Promise_all%":["Promise","all"],"%Promise_reject%":["Promise","reject"],"%Promise_resolve%":["Promise","resolve"],"%RangeErrorPrototype%":["RangeError","prototype"],"%ReferenceErrorPrototype%":["ReferenceError","prototype"],"%RegExpPrototype%":["RegExp","prototype"],"%SetPrototype%":["Set","prototype"],"%SharedArrayBufferPrototype%":["SharedArrayBuffer","prototype"],"%StringPrototype%":["String","prototype"],"%SymbolPrototype%":["Symbol","prototype"],"%SyntaxErrorPrototype%":["SyntaxError","prototype"],"%TypedArrayPrototype%":["TypedArray","prototype"],"%TypeErrorPrototype%":["TypeError","prototype"],"%Uint8ArrayPrototype%":["Uint8Array","prototype"],"%Uint8ClampedArrayPrototype%":["Uint8ClampedArray","prototype"],"%Uint16ArrayPrototype%":["Uint16Array","prototype"],"%Uint32ArrayPrototype%":["Uint32Array","prototype"],"%URIErrorPrototype%":["URIError","prototype"],"%WeakMapPrototype%":["WeakMap","prototype"],"%WeakSetPrototype%":["WeakSet","prototype"]},jr=dr(),qn=kl(),Kg=jr.call(zr,Array.prototype.concat),Yg=jr.call(Il,Array.prototype.splice),Sl=jr.call(zr,String.prototype.replace),Wn=jr.call(zr,String.prototype.slice),Xg=jr.call(zr,RegExp.prototype.exec),Jg=/[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,Qg=/\\(\\)?/g,e0=function(e){var r=Wn(e,0,1),n=Wn(e,-1);if(r==="%"&&n!=="%")throw new pr("invalid intrinsic syntax, expected closing `%`");if(n==="%"&&r!=="%")throw new pr("invalid intrinsic syntax, expected opening `%`");var i=[];return Sl(e,Jg,function(a,o,s,l){i[i.length]=s?Sl(l,Qg,"$1"):o||a}),i},t0=function(e,r){var n=e,i;if(qn(Cl,n)&&(i=Cl[n],n="%"+i[0]+"%"),qn(Ft,n)){var a=Ft[n];if(a===fr&&(a=Vg(n)),typeof a>"u"&&!r)throw new hr("intrinsic "+e+" exists, but is not available. Please file an issue!");return{alias:i,name:n,value:a}}throw new pr("intrinsic "+e+" does not exist!")};Rl.exports=function(e,r){if(typeof e!="string"||e.length===0)throw new hr("intrinsic name must be a non-empty string");if(arguments.length>1&&typeof r!="boolean")throw new hr('"allowMissing" argument must be a boolean');if(Xg(/^%?[^%]*%?$/,e)===null)throw new pr("`%` may not be present anywhere but at the beginning and end of the intrinsic name");var n=e0(e),i=n.length>0?n[0]:"",a=t0("%"+i+"%",r),o=a.name,s=a.value,l=!1,c=a.alias;c&&(i=c[0],Yg(n,Kg([0,1],c)));for(var d=1,u=!0;d<n.length;d+=1){var f=n[d],h=Wn(f,0,1),p=Wn(f,-1);if((h==='"'||h==="'"||h==="`"||p==='"'||p==="'"||p==="`")&&h!==p)throw new pr("property names with quotes must have matching quotes");if((f==="constructor"||!u)&&(l=!0),i+="."+f,o="%"+i+"%",qn(Ft,o))s=Ft[o];else if(s!=null){if(!(f in s)){if(!r)throw new hr("base intrinsic for "+e+" exists, but the property is not available.");return}if(Gr&&d+1>=n.length){var m=Gr(s,f);u=!!m,u&&"get"in m&&!("originalValue"in m.get)?s=m.get:s=s[f]}else u=qn(s,f),s=s[f];u&&!l&&(Ft[o]=s)}}return s}});var Da=$((y_,Nl)=>{"use strict";var Ol=La(),Pl=jn(),r0=Pl([Ol("%String.prototype.indexOf%")]);Nl.exports=function(e,r){var n=Ol(e,!!r);return typeof n=="function"&&r0(e,".prototype.")>-1?Pl([n]):n}});var Ml=$((b_,Fl)=>{"use strict";var $l=Function.prototype.toString,mr=typeof Reflect=="object"&&Reflect!==null&&Reflect.apply,Ua,Zn;if(typeof mr=="function"&&typeof Object.defineProperty=="function")try{Ua=Object.defineProperty({},"length",{get:function(){throw Zn}}),Zn={},mr(function(){throw 42},null,Ua)}catch(t){t!==Zn&&(mr=null)}else mr=null;var n0=/^\s*class\b/,Ga=function(e){try{var r=$l.call(e);return n0.test(r)}catch{return!1}},Ha=function(e){try{return Ga(e)?!1:($l.call(e),!0)}catch{return!1}},Vn=Object.prototype.toString,i0="[object Object]",a0="[object Function]",o0="[object GeneratorFunction]",s0="[object HTMLAllCollection]",c0="[object HTML document.all class]",l0="[object HTMLCollection]",d0=typeof Symbol=="function"&&!!Symbol.toStringTag,u0=!(0 in[,]),za=function(){return!1};typeof document=="object"&&(Bl=document.all,Vn.call(Bl)===Vn.call(document.all)&&(za=function(e){if((u0||!e)&&(typeof e>"u"||typeof e=="object"))try{var r=Vn.call(e);return(r===s0||r===c0||r===l0||r===i0)&&e("")==null}catch{}return!1}));var Bl;Fl.exports=mr?function(e){if(za(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;try{mr(e,null,Ua)}catch(r){if(r!==Zn)return!1}return!Ga(e)&&Ha(e)}:function(e){if(za(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;if(d0)return Ha(e);if(Ga(e))return!1;var r=Vn.call(e);return r!==a0&&r!==o0&&!/^\[object HTML/.test(r)?!1:Ha(e)}});var Hl=$((v_,Dl)=>{"use strict";var f0=Ml(),h0=Object.prototype.toString,Ll=Object.prototype.hasOwnProperty,p0=function(e,r,n){for(var i=0,a=e.length;i<a;i++)Ll.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))},m0=function(e,r,n){for(var i=0,a=e.length;i<a;i++)n==null?r(e.charAt(i),i,e):r.call(n,e.charAt(i),i,e)},g0=function(e,r,n){for(var i in e)Ll.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))};function w0(t){return h0.call(t)==="[object Array]"}Dl.exports=function(e,r,n){if(!f0(r))throw new TypeError("iterator must be a function");var i;arguments.length>=3&&(i=n),w0(e)?p0(e,r,i):typeof e=="string"?m0(e,r,i):g0(e,r,i)}});var Gl=$((x_,Ul)=>{"use strict";Ul.exports=["Float16Array","Float32Array","Float64Array","Int8Array","Int16Array","Int32Array","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array"]});var jl=$((__,zl)=>{"use strict";var ja=Gl(),y0=typeof globalThis>"u"?global:globalThis;zl.exports=function(){for(var e=[],r=0;r<ja.length;r++)typeof y0[ja[r]]=="function"&&(e[e.length]=ja[r]);return e}});var Vl=$((E_,Zl)=>{"use strict";var ql=Ur(),b0=Ia(),gr=cr(),Wl=lr();Zl.exports=function(e,r,n){if(!e||typeof e!="object"&&typeof e!="function")throw new gr("`obj` must be an object or a function`");if(typeof r!="string"&&typeof r!="symbol")throw new gr("`property` must be a string or a symbol`");if(arguments.length>3&&typeof arguments[3]!="boolean"&&arguments[3]!==null)throw new gr("`nonEnumerable`, if provided, must be a boolean or null");if(arguments.length>4&&typeof arguments[4]!="boolean"&&arguments[4]!==null)throw new gr("`nonWritable`, if provided, must be a boolean or null");if(arguments.length>5&&typeof arguments[5]!="boolean"&&arguments[5]!==null)throw new gr("`nonConfigurable`, if provided, must be a boolean or null");if(arguments.length>6&&typeof arguments[6]!="boolean")throw new gr("`loose`, if provided, must be a boolean");var i=arguments.length>3?arguments[3]:null,a=arguments.length>4?arguments[4]:null,o=arguments.length>5?arguments[5]:null,s=arguments.length>6?arguments[6]:!1,l=!!Wl&&Wl(e,r);if(ql)ql(e,r,{configurable:o===null&&l?l.configurable:!o,enumerable:i===null&&l?l.enumerable:!i,value:n,writable:a===null&&l?l.writable:!a});else if(s||!i&&!a&&!o)e[r]=n;else throw new b0("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.")}});var Xl=$((k_,Yl)=>{"use strict";var qa=Ur(),Kl=function(){return!!qa};Kl.hasArrayLengthDefineBug=function(){if(!qa)return null;try{return qa([],"length",{value:1}).length!==1}catch{return!0}};Yl.exports=Kl});var rd=$((T_,td)=>{"use strict";var v0=La(),Jl=Vl(),x0=Xl()(),Ql=lr(),ed=cr(),_0=v0("%Math.floor%");td.exports=function(e,r){if(typeof e!="function")throw new ed("`fn` is not a function");if(typeof r!="number"||r<0||r>4294967295||_0(r)!==r)throw new ed("`length` must be a positive 32-bit integer");var n=arguments.length>2&&!!arguments[2],i=!0,a=!0;if("length"in e&&Ql){var o=Ql(e,"length");o&&!o.configurable&&(i=!1),o&&!o.writable&&(a=!1)}return(i||a||!n)&&(x0?Jl(e,"length",r,!0,!0):Jl(e,"length",r)),e}});var id=$((C_,nd)=>{"use strict";var E0=dr(),k0=zn(),T0=Na();nd.exports=function(){return T0(E0,k0,arguments)}});var sd=$((S_,Kn)=>{"use strict";var C0=rd(),ad=Ur(),S0=jn(),od=id();Kn.exports=function(e){var r=S0(arguments),n=1+e.length-(arguments.length-1);return C0(r,n>0?n:0,!0)};ad?ad(Kn.exports,"apply",{value:od}):Kn.exports.apply=od});var ld=$((A_,cd)=>{"use strict";var A0=Ra();cd.exports=function(){return A0()&&!!Symbol.toStringTag}});var pd=$((I_,hd)=>{"use strict";var Jn=Hl(),I0=jl(),dd=sd(),Za=Da(),Xn=lr(),Yn=$a(),R0=Za("Object.prototype.toString"),fd=ld()(),ud=typeof globalThis>"u"?global:globalThis,Wa=I0(),Va=Za("String.prototype.slice"),O0=Za("Array.prototype.indexOf",!0)||function(e,r){for(var n=0;n<e.length;n+=1)if(e[n]===r)return n;return-1},Qn={__proto__:null};fd&&Xn&&Yn?Jn(Wa,function(t){var e=new ud[t];if(Symbol.toStringTag in e&&Yn){var r=Yn(e),n=Xn(r,Symbol.toStringTag);if(!n&&r){var i=Yn(r);n=Xn(i,Symbol.toStringTag)}if(n&&n.get){var a=dd(n.get);Qn["$"+t]=a}}}):Jn(Wa,function(t){var e=new ud[t],r=e.slice||e.set;if(r){var n=dd(r);Qn["$"+t]=n}});function P0(t){var e=!1;return Jn(Qn,function(r,n){if(!e)try{"$"+r(t)===n&&(e=Va(n,1))}catch{}}),e}function N0(t){var e=!1;return Jn(Qn,function(r,n){if(!e)try{r(t),e=Va(n,1)}catch{}}),e}function B0(t){return O0(Wa,t)>-1}hd.exports=function(e){if(!e||typeof e!="object")return!1;if(!fd){var r=Va(R0(e),8,-1);return B0(r)?r:r!=="Object"?!1:N0(e)}return Xn?P0(e):null}});var gd=$((R_,md)=>{"use strict";var $0=pd();md.exports=function(e){return!!$0(e)}});var yd=$((O_,wd)=>{"use strict";var F0=cr(),M0=Da(),L0=M0("TypedArray.prototype.buffer",!0),D0=gd();wd.exports=L0||function(e){if(!D0(e))throw new F0("Not a Typed Array");return e.buffer}});var xd=$((P_,vd)=>{"use strict";var Ue=mc().Buffer,H0=wc(),U0=yd(),G0=ArrayBuffer.isView||function(e){try{return U0(e),!0}catch{return!1}},z0=typeof Uint8Array<"u",bd=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",j0=bd&&(Ue.prototype instanceof Uint8Array||Ue.TYPED_ARRAY_SUPPORT);vd.exports=function(e,r){if(Ue.isBuffer(e))return e.constructor&&!("isBuffer"in e)?Ue.from(e):e;if(typeof e=="string")return Ue.from(e,r);if(bd&&G0(e)){if(e.byteLength===0)return Ue.alloc(0);if(j0){var n=Ue.from(e.buffer,e.byteOffset,e.byteLength);if(n.byteLength===e.byteLength)return n}var i=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),a=Ue.from(i);if(a.length===e.byteLength)return a}if(z0&&e instanceof Uint8Array)return Ue.from(e);var o=H0(e);if(o)for(var s=0;s<e.length;s+=1){var l=e[s];if(typeof l!="number"||l<0||l>255||~~l!==l)throw new RangeError("Array items must be numbers in the range 0-255.")}if(o||Ue.isBuffer(e)&&e.constructor&&typeof e.constructor.isBuffer=="function"&&e.constructor.isBuffer(e))return Ue.from(e);throw new TypeError('The "data" argument must be a string, an Array, a Buffer, a Uint8Array, or a DataView.')}});var Ed=$((N_,_d)=>{"use strict";var q0=Ca().Buffer,W0=xd();function ei(t,e){this._block=q0.alloc(t),this._finalSize=e,this._blockSize=t,this._len=0}ei.prototype.update=function(t,e){t=W0(t,e||"utf8");for(var r=this._block,n=this._blockSize,i=t.length,a=this._len,o=0;o<i;){for(var s=a%n,l=Math.min(i-o,n-s),c=0;c<l;c++)r[s+c]=t[o+c];a+=l,o+=l,a%n===0&&this._update(r)}return this._len+=i,this};ei.prototype.digest=function(t){var e=this._len%this._blockSize;this._block[e]=128,this._block.fill(0,e+1),e>=this._finalSize&&(this._update(this._block),this._block.fill(0));var r=this._len*8;if(r<=4294967295)this._block.writeUInt32BE(r,this._blockSize-4);else{var n=(r&4294967295)>>>0,i=(r-n)/4294967296;this._block.writeUInt32BE(i,this._blockSize-8),this._block.writeUInt32BE(n,this._blockSize-4)}this._update(this._block);var a=this._hash();return t?a.toString(t):a};ei.prototype._update=function(){throw new Error("_update must be implemented by subclass")};_d.exports=ei});var Cd=$((B_,Td)=>{"use strict";var Z0=js(),kd=Ed(),V0=Ca().Buffer,K0=[1518500249,1859775393,-1894007588,-899497514],Y0=new Array(80);function qr(){this.init(),this._w=Y0,kd.call(this,64,56)}Z0(qr,kd);qr.prototype.init=function(){return this._a=1732584193,this._b=4023233417,this._c=2562383102,this._d=271733878,this._e=3285377520,this};function X0(t){return t<<1|t>>>31}function J0(t){return t<<5|t>>>27}function Q0(t){return t<<30|t>>>2}function ew(t,e,r,n){return t===0?e&r|~e&n:t===2?e&r|e&n|r&n:e^r^n}qr.prototype._update=function(t){for(var e=this._w,r=this._a|0,n=this._b|0,i=this._c|0,a=this._d|0,o=this._e|0,s=0;s<16;++s)e[s]=t.readInt32BE(s*4);for(;s<80;++s)e[s]=X0(e[s-3]^e[s-8]^e[s-14]^e[s-16]);for(var l=0;l<80;++l){var c=~~(l/20),d=J0(r)+ew(c,n,i,a)+o+e[l]+K0[c]|0;o=a,a=i,i=Q0(n),n=r,r=d}this._a=r+this._a|0,this._b=n+this._b|0,this._c=i+this._c|0,this._d=a+this._d|0,this._e=o+this._e|0};qr.prototype._hash=function(){var t=V0.allocUnsafe(20);return t.writeInt32BE(this._a|0,0),t.writeInt32BE(this._b|0,4),t.writeInt32BE(this._c|0,8),t.writeInt32BE(this._d|0,12),t.writeInt32BE(this._e|0,16),t};Td.exports=qr});var Ad=$(($_,Sd)=>{"use strict";var Ie=function(t){if(t=t||{},this.Promise=t.Promise||Promise,this.queues=Object.create(null),this.domainReentrant=t.domainReentrant||!1,this.domainReentrant){if(typeof process>"u"||typeof process.domain>"u")throw new Error("Domain-reentrant locks require `process.domain` to exist. Please flip `opts.domainReentrant = false`, use a NodeJS version that still implements Domain, or install a browser polyfill.");this.domains=Object.create(null)}this.timeout=t.timeout||Ie.DEFAULT_TIMEOUT,this.maxOccupationTime=t.maxOccupationTime||Ie.DEFAULT_MAX_OCCUPATION_TIME,this.maxExecutionTime=t.maxExecutionTime||Ie.DEFAULT_MAX_EXECUTION_TIME,t.maxPending===1/0||Number.isInteger(t.maxPending)&&t.maxPending>=0?this.maxPending=t.maxPending:this.maxPending=Ie.DEFAULT_MAX_PENDING};Ie.DEFAULT_TIMEOUT=0;Ie.DEFAULT_MAX_OCCUPATION_TIME=0;Ie.DEFAULT_MAX_EXECUTION_TIME=0;Ie.DEFAULT_MAX_PENDING=1e3;Ie.prototype.acquire=function(t,e,r,n){if(Array.isArray(t))return this._acquireBatch(t,e,r,n);if(typeof e!="function")throw new Error("You must pass a function to execute");var i=null,a=null,o=null;typeof r!="function"&&(n=r,r=null,o=new this.Promise(function(_,S){i=_,a=S})),n=n||{};var s=!1,l=null,c=null,d=null,u=this,f=function(_,S,k){c&&(clearTimeout(c),c=null),d&&(clearTimeout(d),d=null),_&&(u.queues[t]&&u.queues[t].length===0&&delete u.queues[t],u.domainReentrant&&delete u.domains[t]),s||(o?S?a(S):i(k):typeof r=="function"&&r(S,k),s=!0),_&&u.queues[t]&&u.queues[t].length>0&&u.queues[t].shift()()},h=function(_){if(s)return f(_);l&&(clearTimeout(l),l=null),u.domainReentrant&&_&&(u.domains[t]=process.domain);var S=n.maxExecutionTime||u.maxExecutionTime;if(S&&(d=setTimeout(function(){u.queues[t]&&f(_,new Error("Maximum execution time is exceeded "+t))},S)),e.length===1){var k=!1;try{e(function(E,I){k||(k=!0,f(_,E,I))})}catch(E){k||(k=!0,f(_,E))}}else u._promiseTry(function(){return e()}).then(function(E){f(_,void 0,E)},function(E){f(_,E)})};u.domainReentrant&&process.domain&&(h=process.domain.bind(h));var p=n.maxPending||u.maxPending;if(!u.queues[t])u.queues[t]=[],h(!0);else if(u.domainReentrant&&process.domain&&process.domain===u.domains[t])h(!1);else if(u.queues[t].length>=p)f(!1,new Error("Too many pending tasks in queue "+t));else{var m=function(){h(!0)};n.skipQueue?u.queues[t].unshift(m):u.queues[t].push(m);var x=n.timeout||u.timeout;x&&(l=setTimeout(function(){l=null,f(!1,new Error("async-lock timed out in queue "+t))},x))}var w=n.maxOccupationTime||u.maxOccupationTime;if(w&&(c=setTimeout(function(){u.queues[t]&&f(!1,new Error("Maximum occupation time is exceeded in queue "+t))},w)),o)return o};Ie.prototype._acquireBatch=function(t,e,r,n){typeof r!="function"&&(n=r,r=null);var i=this,a=function(s,l){return function(c){i.acquire(s,l,c,n)}},o=t.reduceRight(function(s,l){return a(l,s)},e);if(typeof r=="function")o(r);else return new this.Promise(function(s,l){o.length===1?o(function(c,d){c?l(c):s(d)}):s(o())})};Ie.prototype.isBusy=function(t){return t?!!this.queues[t]:Object.keys(this.queues).length>0};Ie.prototype._promiseTry=function(t){try{return this.Promise.resolve(t())}catch(e){return this.Promise.reject(e)}};Sd.exports=Ie});var Rd=$((F_,Id)=>{"use strict";Id.exports=Ad()});var Pd=$((M_,Od)=>{"use strict";function tw(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function et(t,e,r){return e=e instanceof RegExp?e:new RegExp(tw(e),"g"),t.replace(e,r)}var rw={clean:function(e){if(typeof e!="string")throw new Error("Expected a string, received: "+e);return e=et(e,"./","/"),e=et(e,"..","."),e=et(e," ","-"),e=et(e,/^[~^:?*\\\-]/g,""),e=et(e,/[~^:?*\\]/g,"-"),e=et(e,/[~^:?*\\\-]$/g,""),e=et(e,"@{","-"),e=et(e,/\.$/g,""),e=et(e,/\/$/g,""),e=et(e,/\.lock$/g,""),e}};Od.exports=rw});var Bd=$(Ka=>{var Nd;(function(t){typeof DO_NOT_EXPORT_CRC>"u"?typeof Ka=="object"?t(Ka):typeof define=="function"&&define.amd?define(function(){var e={};return t(e),e}):t(Nd={}):t(Nd={})})(function(t){t.version="1.2.2";function e(){for(var g=0,y=new Array(256),v=0;v!=256;++v)g=v,g=g&1?-306674912^g>>>1:g>>>1,g=g&1?-306674912^g>>>1:g>>>1,g=g&1?-306674912^g>>>1:g>>>1,g=g&1?-306674912^g>>>1:g>>>1,g=g&1?-306674912^g>>>1:g>>>1,g=g&1?-306674912^g>>>1:g>>>1,g=g&1?-306674912^g>>>1:g>>>1,g=g&1?-306674912^g>>>1:g>>>1,y[v]=g;return typeof Int32Array<"u"?new Int32Array(y):y}var r=e();function n(g){var y=0,v=0,b=0,T=typeof Int32Array<"u"?new Int32Array(4096):new Array(4096);for(b=0;b!=256;++b)T[b]=g[b];for(b=0;b!=256;++b)for(v=g[b],y=256+b;y<4096;y+=256)v=T[y]=v>>>8^g[v&255];var C=[];for(b=1;b!=16;++b)C[b-1]=typeof Int32Array<"u"?T.subarray(b*256,b*256+256):T.slice(b*256,b*256+256);return C}var i=n(r),a=i[0],o=i[1],s=i[2],l=i[3],c=i[4],d=i[5],u=i[6],f=i[7],h=i[8],p=i[9],m=i[10],x=i[11],w=i[12],_=i[13],S=i[14];function k(g,y){for(var v=y^-1,b=0,T=g.length;b<T;)v=v>>>8^r[(v^g.charCodeAt(b++))&255];return~v}function E(g,y){for(var v=y^-1,b=g.length-15,T=0;T<b;)v=S[g[T++]^v&255]^_[g[T++]^v>>8&255]^w[g[T++]^v>>16&255]^x[g[T++]^v>>>24]^m[g[T++]]^p[g[T++]]^h[g[T++]]^f[g[T++]]^u[g[T++]]^d[g[T++]]^c[g[T++]]^l[g[T++]]^s[g[T++]]^o[g[T++]]^a[g[T++]]^r[g[T++]];for(b+=15;T<b;)v=v>>>8^r[(v^g[T++])&255];return~v}function I(g,y){for(var v=y^-1,b=0,T=g.length,C=0,P=0;b<T;)C=g.charCodeAt(b++),C<128?v=v>>>8^r[(v^C)&255]:C<2048?(v=v>>>8^r[(v^(192|C>>6&31))&255],v=v>>>8^r[(v^(128|C&63))&255]):C>=55296&&C<57344?(C=(C&1023)+64,P=g.charCodeAt(b++)&1023,v=v>>>8^r[(v^(240|C>>8&7))&255],v=v>>>8^r[(v^(128|C>>2&63))&255],v=v>>>8^r[(v^(128|P>>6&15|(C&3)<<4))&255],v=v>>>8^r[(v^(128|P&63))&255]):(v=v>>>8^r[(v^(224|C>>12&15))&255],v=v>>>8^r[(v^(128|C>>6&63))&255],v=v>>>8^r[(v^(128|C&63))&255]);return~v}t.table=r,t.bstr=k,t.buf=E,t.str=I})});var ut=$(xe=>{"use strict";var nw=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";function iw(t,e){return Object.prototype.hasOwnProperty.call(t,e)}xe.assign=function(t){for(var e=Array.prototype.slice.call(arguments,1);e.length;){var r=e.shift();if(r){if(typeof r!="object")throw new TypeError(r+"must be non-object");for(var n in r)iw(r,n)&&(t[n]=r[n])}}return t};xe.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var aw={arraySet:function(t,e,r,n,i){if(e.subarray&&t.subarray){t.set(e.subarray(r,r+n),i);return}for(var a=0;a<n;a++)t[i+a]=e[r+a]},flattenChunks:function(t){var e,r,n,i,a,o;for(n=0,e=0,r=t.length;e<r;e++)n+=t[e].length;for(o=new Uint8Array(n),i=0,e=0,r=t.length;e<r;e++)a=t[e],o.set(a,i),i+=a.length;return o}},ow={arraySet:function(t,e,r,n,i){for(var a=0;a<n;a++)t[i+a]=e[r+a]},flattenChunks:function(t){return[].concat.apply([],t)}};xe.setTyped=function(t){t?(xe.Buf8=Uint8Array,xe.Buf16=Uint16Array,xe.Buf32=Int32Array,xe.assign(xe,aw)):(xe.Buf8=Array,xe.Buf16=Array,xe.Buf32=Array,xe.assign(xe,ow))};xe.setTyped(nw)});var nu=$(br=>{"use strict";var sw=ut(),cw=4,$d=0,Fd=1,lw=2;function yr(t){for(var e=t.length;--e>=0;)t[e]=0}var dw=0,Gd=1,uw=2,fw=3,hw=258,ro=29,Xr=256,Zr=Xr+1+ro,wr=30,no=19,zd=2*Zr+1,Mt=15,Ya=16,pw=7,io=256,jd=16,qd=17,Wd=18,eo=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],ti=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],mw=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],Zd=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],gw=512,ft=new Array((Zr+2)*2);yr(ft);var Wr=new Array(wr*2);yr(Wr);var Vr=new Array(gw);yr(Vr);var Kr=new Array(hw-fw+1);yr(Kr);var ao=new Array(ro);yr(ao);var ri=new Array(wr);yr(ri);function Xa(t,e,r,n,i){this.static_tree=t,this.extra_bits=e,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=t&&t.length}var Vd,Kd,Yd;function Ja(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function Xd(t){return t<256?Vr[t]:Vr[256+(t>>>7)]}function Yr(t,e){t.pending_buf[t.pending++]=e&255,t.pending_buf[t.pending++]=e>>>8&255}function Se(t,e,r){t.bi_valid>Ya-r?(t.bi_buf|=e<<t.bi_valid&65535,Yr(t,t.bi_buf),t.bi_buf=e>>Ya-t.bi_valid,t.bi_valid+=r-Ya):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=r)}function tt(t,e,r){Se(t,r[e*2],r[e*2+1])}function Jd(t,e){var r=0;do r|=t&1,t>>>=1,r<<=1;while(--e>0);return r>>>1}function ww(t){t.bi_valid===16?(Yr(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=t.bi_buf&255,t.bi_buf>>=8,t.bi_valid-=8)}function yw(t,e){var r=e.dyn_tree,n=e.max_code,i=e.stat_desc.static_tree,a=e.stat_desc.has_stree,o=e.stat_desc.extra_bits,s=e.stat_desc.extra_base,l=e.stat_desc.max_length,c,d,u,f,h,p,m=0;for(f=0;f<=Mt;f++)t.bl_count[f]=0;for(r[t.heap[t.heap_max]*2+1]=0,c=t.heap_max+1;c<zd;c++)d=t.heap[c],f=r[r[d*2+1]*2+1]+1,f>l&&(f=l,m++),r[d*2+1]=f,!(d>n)&&(t.bl_count[f]++,h=0,d>=s&&(h=o[d-s]),p=r[d*2],t.opt_len+=p*(f+h),a&&(t.static_len+=p*(i[d*2+1]+h)));if(m!==0){do{for(f=l-1;t.bl_count[f]===0;)f--;t.bl_count[f]--,t.bl_count[f+1]+=2,t.bl_count[l]--,m-=2}while(m>0);for(f=l;f!==0;f--)for(d=t.bl_count[f];d!==0;)u=t.heap[--c],!(u>n)&&(r[u*2+1]!==f&&(t.opt_len+=(f-r[u*2+1])*r[u*2],r[u*2+1]=f),d--)}}function Qd(t,e,r){var n=new Array(Mt+1),i=0,a,o;for(a=1;a<=Mt;a++)n[a]=i=i+r[a-1]<<1;for(o=0;o<=e;o++){var s=t[o*2+1];s!==0&&(t[o*2]=Jd(n[s]++,s))}}function bw(){var t,e,r,n,i,a=new Array(Mt+1);for(r=0,n=0;n<ro-1;n++)for(ao[n]=r,t=0;t<1<<eo[n];t++)Kr[r++]=n;for(Kr[r-1]=n,i=0,n=0;n<16;n++)for(ri[n]=i,t=0;t<1<<ti[n];t++)Vr[i++]=n;for(i>>=7;n<wr;n++)for(ri[n]=i<<7,t=0;t<1<<ti[n]-7;t++)Vr[256+i++]=n;for(e=0;e<=Mt;e++)a[e]=0;for(t=0;t<=143;)ft[t*2+1]=8,t++,a[8]++;for(;t<=255;)ft[t*2+1]=9,t++,a[9]++;for(;t<=279;)ft[t*2+1]=7,t++,a[7]++;for(;t<=287;)ft[t*2+1]=8,t++,a[8]++;for(Qd(ft,Zr+1,a),t=0;t<wr;t++)Wr[t*2+1]=5,Wr[t*2]=Jd(t,5);Vd=new Xa(ft,eo,Xr+1,Zr,Mt),Kd=new Xa(Wr,ti,0,wr,Mt),Yd=new Xa(new Array(0),mw,0,no,pw)}function eu(t){var e;for(e=0;e<Zr;e++)t.dyn_ltree[e*2]=0;for(e=0;e<wr;e++)t.dyn_dtree[e*2]=0;for(e=0;e<no;e++)t.bl_tree[e*2]=0;t.dyn_ltree[io*2]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function tu(t){t.bi_valid>8?Yr(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function vw(t,e,r,n){tu(t),n&&(Yr(t,r),Yr(t,~r)),sw.arraySet(t.pending_buf,t.window,e,r,t.pending),t.pending+=r}function Md(t,e,r,n){var i=e*2,a=r*2;return t[i]<t[a]||t[i]===t[a]&&n[e]<=n[r]}function Qa(t,e,r){for(var n=t.heap[r],i=r<<1;i<=t.heap_len&&(i<t.heap_len&&Md(e,t.heap[i+1],t.heap[i],t.depth)&&i++,!Md(e,n,t.heap[i],t.depth));)t.heap[r]=t.heap[i],r=i,i<<=1;t.heap[r]=n}function Ld(t,e,r){var n,i,a=0,o,s;if(t.last_lit!==0)do n=t.pending_buf[t.d_buf+a*2]<<8|t.pending_buf[t.d_buf+a*2+1],i=t.pending_buf[t.l_buf+a],a++,n===0?tt(t,i,e):(o=Kr[i],tt(t,o+Xr+1,e),s=eo[o],s!==0&&(i-=ao[o],Se(t,i,s)),n--,o=Xd(n),tt(t,o,r),s=ti[o],s!==0&&(n-=ri[o],Se(t,n,s)));while(a<t.last_lit);tt(t,io,e)}function to(t,e){var r=e.dyn_tree,n=e.stat_desc.static_tree,i=e.stat_desc.has_stree,a=e.stat_desc.elems,o,s,l=-1,c;for(t.heap_len=0,t.heap_max=zd,o=0;o<a;o++)r[o*2]!==0?(t.heap[++t.heap_len]=l=o,t.depth[o]=0):r[o*2+1]=0;for(;t.heap_len<2;)c=t.heap[++t.heap_len]=l<2?++l:0,r[c*2]=1,t.depth[c]=0,t.opt_len--,i&&(t.static_len-=n[c*2+1]);for(e.max_code=l,o=t.heap_len>>1;o>=1;o--)Qa(t,r,o);c=a;do o=t.heap[1],t.heap[1]=t.heap[t.heap_len--],Qa(t,r,1),s=t.heap[1],t.heap[--t.heap_max]=o,t.heap[--t.heap_max]=s,r[c*2]=r[o*2]+r[s*2],t.depth[c]=(t.depth[o]>=t.depth[s]?t.depth[o]:t.depth[s])+1,r[o*2+1]=r[s*2+1]=c,t.heap[1]=c++,Qa(t,r,1);while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],yw(t,e),Qd(r,l,t.bl_count)}function Dd(t,e,r){var n,i=-1,a,o=e[1],s=0,l=7,c=4;for(o===0&&(l=138,c=3),e[(r+1)*2+1]=65535,n=0;n<=r;n++)a=o,o=e[(n+1)*2+1],!(++s<l&&a===o)&&(s<c?t.bl_tree[a*2]+=s:a!==0?(a!==i&&t.bl_tree[a*2]++,t.bl_tree[jd*2]++):s<=10?t.bl_tree[qd*2]++:t.bl_tree[Wd*2]++,s=0,i=a,o===0?(l=138,c=3):a===o?(l=6,c=3):(l=7,c=4))}function Hd(t,e,r){var n,i=-1,a,o=e[1],s=0,l=7,c=4;for(o===0&&(l=138,c=3),n=0;n<=r;n++)if(a=o,o=e[(n+1)*2+1],!(++s<l&&a===o)){if(s<c)do tt(t,a,t.bl_tree);while(--s!==0);else a!==0?(a!==i&&(tt(t,a,t.bl_tree),s--),tt(t,jd,t.bl_tree),Se(t,s-3,2)):s<=10?(tt(t,qd,t.bl_tree),Se(t,s-3,3)):(tt(t,Wd,t.bl_tree),Se(t,s-11,7));s=0,i=a,o===0?(l=138,c=3):a===o?(l=6,c=3):(l=7,c=4)}}function xw(t){var e;for(Dd(t,t.dyn_ltree,t.l_desc.max_code),Dd(t,t.dyn_dtree,t.d_desc.max_code),to(t,t.bl_desc),e=no-1;e>=3&&t.bl_tree[Zd[e]*2+1]===0;e--);return t.opt_len+=3*(e+1)+5+5+4,e}function _w(t,e,r,n){var i;for(Se(t,e-257,5),Se(t,r-1,5),Se(t,n-4,4),i=0;i<n;i++)Se(t,t.bl_tree[Zd[i]*2+1],3);Hd(t,t.dyn_ltree,e-1),Hd(t,t.dyn_dtree,r-1)}function Ew(t){var e=4093624447,r;for(r=0;r<=31;r++,e>>>=1)if(e&1&&t.dyn_ltree[r*2]!==0)return $d;if(t.dyn_ltree[18]!==0||t.dyn_ltree[20]!==0||t.dyn_ltree[26]!==0)return Fd;for(r=32;r<Xr;r++)if(t.dyn_ltree[r*2]!==0)return Fd;return $d}var Ud=!1;function kw(t){Ud||(bw(),Ud=!0),t.l_desc=new Ja(t.dyn_ltree,Vd),t.d_desc=new Ja(t.dyn_dtree,Kd),t.bl_desc=new Ja(t.bl_tree,Yd),t.bi_buf=0,t.bi_valid=0,eu(t)}function ru(t,e,r,n){Se(t,(dw<<1)+(n?1:0),3),vw(t,e,r,!0)}function Tw(t){Se(t,Gd<<1,3),tt(t,io,ft),ww(t)}function Cw(t,e,r,n){var i,a,o=0;t.level>0?(t.strm.data_type===lw&&(t.strm.data_type=Ew(t)),to(t,t.l_desc),to(t,t.d_desc),o=xw(t),i=t.opt_len+3+7>>>3,a=t.static_len+3+7>>>3,a<=i&&(i=a)):i=a=r+5,r+4<=i&&e!==-1?ru(t,e,r,n):t.strategy===cw||a===i?(Se(t,(Gd<<1)+(n?1:0),3),Ld(t,ft,Wr)):(Se(t,(uw<<1)+(n?1:0),3),_w(t,t.l_desc.max_code+1,t.d_desc.max_code+1,o+1),Ld(t,t.dyn_ltree,t.dyn_dtree)),eu(t),n&&tu(t)}function Sw(t,e,r){return t.pending_buf[t.d_buf+t.last_lit*2]=e>>>8&255,t.pending_buf[t.d_buf+t.last_lit*2+1]=e&255,t.pending_buf[t.l_buf+t.last_lit]=r&255,t.last_lit++,e===0?t.dyn_ltree[r*2]++:(t.matches++,e--,t.dyn_ltree[(Kr[r]+Xr+1)*2]++,t.dyn_dtree[Xd(e)*2]++),t.last_lit===t.lit_bufsize-1}br._tr_init=kw;br._tr_stored_block=ru;br._tr_flush_block=Cw;br._tr_tally=Sw;br._tr_align=Tw});var oo=$((U_,iu)=>{"use strict";function Aw(t,e,r,n){for(var i=t&65535|0,a=t>>>16&65535|0,o=0;r!==0;){o=r>2e3?2e3:r,r-=o;do i=i+e[n++]|0,a=a+i|0;while(--o);i%=65521,a%=65521}return i|a<<16|0}iu.exports=Aw});var so=$((G_,au)=>{"use strict";function Iw(){for(var t,e=[],r=0;r<256;r++){t=r;for(var n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;e[r]=t}return e}var Rw=Iw();function Ow(t,e,r,n){var i=Rw,a=n+r;t^=-1;for(var o=n;o<a;o++)t=t>>>8^i[(t^e[o])&255];return t^-1}au.exports=Ow});var ni=$((z_,ou)=>{"use strict";ou.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}});var mu=$(it=>{"use strict";var _e=ut(),$e=nu(),du=oo(),xt=so(),Pw=ni(),Ut=0,Nw=1,Bw=3,Ct=4,su=5,nt=0,cu=1,Fe=-2,$w=-3,co=-5,Fw=-1,Mw=1,ii=2,Lw=3,Dw=4,Hw=0,Uw=2,ci=8,Gw=9,zw=15,jw=8,qw=29,Ww=256,uo=Ww+1+qw,Zw=30,Vw=19,Kw=2*uo+1,Yw=15,j=3,kt=258,Ge=kt+j+1,Xw=32,li=42,fo=69,ai=73,oi=91,si=103,Lt=113,Qr=666,oe=1,en=2,Dt=3,_r=4,Jw=3;function Tt(t,e){return t.msg=Pw[e],e}function lu(t){return(t<<1)-(t>4?9:0)}function Et(t){for(var e=t.length;--e>=0;)t[e]=0}function _t(t){var e=t.state,r=e.pending;r>t.avail_out&&(r=t.avail_out),r!==0&&(_e.arraySet(t.output,e.pending_buf,e.pending_out,r,t.next_out),t.next_out+=r,e.pending_out+=r,t.total_out+=r,t.avail_out-=r,e.pending-=r,e.pending===0&&(e.pending_out=0))}function ye(t,e){$e._tr_flush_block(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,_t(t.strm)}function q(t,e){t.pending_buf[t.pending++]=e}function Jr(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=e&255}function Qw(t,e,r,n){var i=t.avail_in;return i>n&&(i=n),i===0?0:(t.avail_in-=i,_e.arraySet(e,t.input,t.next_in,i,r),t.state.wrap===1?t.adler=du(t.adler,e,i,r):t.state.wrap===2&&(t.adler=xt(t.adler,e,i,r)),t.next_in+=i,t.total_in+=i,i)}function uu(t,e){var r=t.max_chain_length,n=t.strstart,i,a,o=t.prev_length,s=t.nice_match,l=t.strstart>t.w_size-Ge?t.strstart-(t.w_size-Ge):0,c=t.window,d=t.w_mask,u=t.prev,f=t.strstart+kt,h=c[n+o-1],p=c[n+o];t.prev_length>=t.good_match&&(r>>=2),s>t.lookahead&&(s=t.lookahead);do if(i=e,!(c[i+o]!==p||c[i+o-1]!==h||c[i]!==c[n]||c[++i]!==c[n+1])){n+=2,i++;do;while(c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&c[++n]===c[++i]&&n<f);if(a=kt-(f-n),n=f-kt,a>o){if(t.match_start=e,o=a,a>=s)break;h=c[n+o-1],p=c[n+o]}}while((e=u[e&d])>l&&--r!==0);return o<=t.lookahead?o:t.lookahead}function Ht(t){var e=t.w_size,r,n,i,a,o;do{if(a=t.window_size-t.lookahead-t.strstart,t.strstart>=e+(e-Ge)){_e.arraySet(t.window,t.window,e,e,0),t.match_start-=e,t.strstart-=e,t.block_start-=e,n=t.hash_size,r=n;do i=t.head[--r],t.head[r]=i>=e?i-e:0;while(--n);n=e,r=n;do i=t.prev[--r],t.prev[r]=i>=e?i-e:0;while(--n);a+=e}if(t.strm.avail_in===0)break;if(n=Qw(t.strm,t.window,t.strstart+t.lookahead,a),t.lookahead+=n,t.lookahead+t.insert>=j)for(o=t.strstart-t.insert,t.ins_h=t.window[o],t.ins_h=(t.ins_h<<t.hash_shift^t.window[o+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[o+j-1])&t.hash_mask,t.prev[o&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=o,o++,t.insert--,!(t.lookahead+t.insert<j)););}while(t.lookahead<Ge&&t.strm.avail_in!==0)}function ey(t,e){var r=65535;for(r>t.pending_buf_size-5&&(r=t.pending_buf_size-5);;){if(t.lookahead<=1){if(Ht(t),t.lookahead===0&&e===Ut)return oe;if(t.lookahead===0)break}t.strstart+=t.lookahead,t.lookahead=0;var n=t.block_start+r;if((t.strstart===0||t.strstart>=n)&&(t.lookahead=t.strstart-n,t.strstart=n,ye(t,!1),t.strm.avail_out===0)||t.strstart-t.block_start>=t.w_size-Ge&&(ye(t,!1),t.strm.avail_out===0))return oe}return t.insert=0,e===Ct?(ye(t,!0),t.strm.avail_out===0?Dt:_r):(t.strstart>t.block_start&&(ye(t,!1),t.strm.avail_out===0),oe)}function lo(t,e){for(var r,n;;){if(t.lookahead<Ge){if(Ht(t),t.lookahead<Ge&&e===Ut)return oe;if(t.lookahead===0)break}if(r=0,t.lookahead>=j&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+j-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),r!==0&&t.strstart-r<=t.w_size-Ge&&(t.match_length=uu(t,r)),t.match_length>=j)if(n=$e._tr_tally(t,t.strstart-t.match_start,t.match_length-j),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=j){t.match_length--;do t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+j-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart;while(--t.match_length!==0);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else n=$e._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(n&&(ye(t,!1),t.strm.avail_out===0))return oe}return t.insert=t.strstart<j-1?t.strstart:j-1,e===Ct?(ye(t,!0),t.strm.avail_out===0?Dt:_r):t.last_lit&&(ye(t,!1),t.strm.avail_out===0)?oe:en}function vr(t,e){for(var r,n,i;;){if(t.lookahead<Ge){if(Ht(t),t.lookahead<Ge&&e===Ut)return oe;if(t.lookahead===0)break}if(r=0,t.lookahead>=j&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+j-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=j-1,r!==0&&t.prev_length<t.max_lazy_match&&t.strstart-r<=t.w_size-Ge&&(t.match_length=uu(t,r),t.match_length<=5&&(t.strategy===Mw||t.match_length===j&&t.strstart-t.match_start>4096)&&(t.match_length=j-1)),t.prev_length>=j&&t.match_length<=t.prev_length){i=t.strstart+t.lookahead-j,n=$e._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-j),t.lookahead-=t.prev_length-1,t.prev_length-=2;do++t.strstart<=i&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+j-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart);while(--t.prev_length!==0);if(t.match_available=0,t.match_length=j-1,t.strstart++,n&&(ye(t,!1),t.strm.avail_out===0))return oe}else if(t.match_available){if(n=$e._tr_tally(t,0,t.window[t.strstart-1]),n&&ye(t,!1),t.strstart++,t.lookahead--,t.strm.avail_out===0)return oe}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(n=$e._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<j-1?t.strstart:j-1,e===Ct?(ye(t,!0),t.strm.avail_out===0?Dt:_r):t.last_lit&&(ye(t,!1),t.strm.avail_out===0)?oe:en}function ty(t,e){for(var r,n,i,a,o=t.window;;){if(t.lookahead<=kt){if(Ht(t),t.lookahead<=kt&&e===Ut)return oe;if(t.lookahead===0)break}if(t.match_length=0,t.lookahead>=j&&t.strstart>0&&(i=t.strstart-1,n=o[i],n===o[++i]&&n===o[++i]&&n===o[++i])){a=t.strstart+kt;do;while(n===o[++i]&&n===o[++i]&&n===o[++i]&&n===o[++i]&&n===o[++i]&&n===o[++i]&&n===o[++i]&&n===o[++i]&&i<a);t.match_length=kt-(a-i),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=j?(r=$e._tr_tally(t,1,t.match_length-j),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(r=$e._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),r&&(ye(t,!1),t.strm.avail_out===0))return oe}return t.insert=0,e===Ct?(ye(t,!0),t.strm.avail_out===0?Dt:_r):t.last_lit&&(ye(t,!1),t.strm.avail_out===0)?oe:en}function ry(t,e){for(var r;;){if(t.lookahead===0&&(Ht(t),t.lookahead===0)){if(e===Ut)return oe;break}if(t.match_length=0,r=$e._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,r&&(ye(t,!1),t.strm.avail_out===0))return oe}return t.insert=0,e===Ct?(ye(t,!0),t.strm.avail_out===0?Dt:_r):t.last_lit&&(ye(t,!1),t.strm.avail_out===0)?oe:en}function rt(t,e,r,n,i){this.good_length=t,this.max_lazy=e,this.nice_length=r,this.max_chain=n,this.func=i}var xr;xr=[new rt(0,0,0,0,ey),new rt(4,4,8,4,lo),new rt(4,5,16,8,lo),new rt(4,6,32,32,lo),new rt(4,4,16,16,vr),new rt(8,16,32,32,vr),new rt(8,16,128,128,vr),new rt(8,32,128,256,vr),new rt(32,128,258,1024,vr),new rt(32,258,258,4096,vr)];function ny(t){t.window_size=2*t.w_size,Et(t.head),t.max_lazy_match=xr[t.level].max_lazy,t.good_match=xr[t.level].good_length,t.nice_match=xr[t.level].nice_length,t.max_chain_length=xr[t.level].max_chain,t.strstart=0,t.block_start=0,t.lookahead=0,t.insert=0,t.match_length=t.prev_length=j-1,t.match_available=0,t.ins_h=0}function iy(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=ci,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new _e.Buf16(Kw*2),this.dyn_dtree=new _e.Buf16((2*Zw+1)*2),this.bl_tree=new _e.Buf16((2*Vw+1)*2),Et(this.dyn_ltree),Et(this.dyn_dtree),Et(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new _e.Buf16(Yw+1),this.heap=new _e.Buf16(2*uo+1),Et(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new _e.Buf16(2*uo+1),Et(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function fu(t){var e;return!t||!t.state?Tt(t,Fe):(t.total_in=t.total_out=0,t.data_type=Uw,e=t.state,e.pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?li:Lt,t.adler=e.wrap===2?0:1,e.last_flush=Ut,$e._tr_init(e),nt)}function hu(t){var e=fu(t);return e===nt&&ny(t.state),e}function ay(t,e){return!t||!t.state||t.state.wrap!==2?Fe:(t.state.gzhead=e,nt)}function pu(t,e,r,n,i,a){if(!t)return Fe;var o=1;if(e===Fw&&(e=6),n<0?(o=0,n=-n):n>15&&(o=2,n-=16),i<1||i>Gw||r!==ci||n<8||n>15||e<0||e>9||a<0||a>Dw)return Tt(t,Fe);n===8&&(n=9);var s=new iy;return t.state=s,s.strm=t,s.wrap=o,s.gzhead=null,s.w_bits=n,s.w_size=1<<s.w_bits,s.w_mask=s.w_size-1,s.hash_bits=i+7,s.hash_size=1<<s.hash_bits,s.hash_mask=s.hash_size-1,s.hash_shift=~~((s.hash_bits+j-1)/j),s.window=new _e.Buf8(s.w_size*2),s.head=new _e.Buf16(s.hash_size),s.prev=new _e.Buf16(s.w_size),s.lit_bufsize=1<<i+6,s.pending_buf_size=s.lit_bufsize*4,s.pending_buf=new _e.Buf8(s.pending_buf_size),s.d_buf=1*s.lit_bufsize,s.l_buf=3*s.lit_bufsize,s.level=e,s.strategy=a,s.method=r,hu(t)}function oy(t,e){return pu(t,e,ci,zw,jw,Hw)}function sy(t,e){var r,n,i,a;if(!t||!t.state||e>su||e<0)return t?Tt(t,Fe):Fe;if(n=t.state,!t.output||!t.input&&t.avail_in!==0||n.status===Qr&&e!==Ct)return Tt(t,t.avail_out===0?co:Fe);if(n.strm=t,r=n.last_flush,n.last_flush=e,n.status===li)if(n.wrap===2)t.adler=0,q(n,31),q(n,139),q(n,8),n.gzhead?(q(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),q(n,n.gzhead.time&255),q(n,n.gzhead.time>>8&255),q(n,n.gzhead.time>>16&255),q(n,n.gzhead.time>>24&255),q(n,n.level===9?2:n.strategy>=ii||n.level<2?4:0),q(n,n.gzhead.os&255),n.gzhead.extra&&n.gzhead.extra.length&&(q(n,n.gzhead.extra.length&255),q(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(t.adler=xt(t.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=fo):(q(n,0),q(n,0),q(n,0),q(n,0),q(n,0),q(n,n.level===9?2:n.strategy>=ii||n.level<2?4:0),q(n,Jw),n.status=Lt);else{var o=ci+(n.w_bits-8<<4)<<8,s=-1;n.strategy>=ii||n.level<2?s=0:n.level<6?s=1:n.level===6?s=2:s=3,o|=s<<6,n.strstart!==0&&(o|=Xw),o+=31-o%31,n.status=Lt,Jr(n,o),n.strstart!==0&&(Jr(n,t.adler>>>16),Jr(n,t.adler&65535)),t.adler=1}if(n.status===fo)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(n.gzhead.extra.length&65535)&&!(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=xt(t.adler,n.pending_buf,n.pending-i,i)),_t(t),i=n.pending,n.pending===n.pending_buf_size));)q(n,n.gzhead.extra[n.gzindex]&255),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(t.adler=xt(t.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=ai)}else n.status=ai;if(n.status===ai)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=xt(t.adler,n.pending_buf,n.pending-i,i)),_t(t),i=n.pending,n.pending===n.pending_buf_size)){a=1;break}n.gzindex<n.gzhead.name.length?a=n.gzhead.name.charCodeAt(n.gzindex++)&255:a=0,q(n,a)}while(a!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=xt(t.adler,n.pending_buf,n.pending-i,i)),a===0&&(n.gzindex=0,n.status=oi)}else n.status=oi;if(n.status===oi)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=xt(t.adler,n.pending_buf,n.pending-i,i)),_t(t),i=n.pending,n.pending===n.pending_buf_size)){a=1;break}n.gzindex<n.gzhead.comment.length?a=n.gzhead.comment.charCodeAt(n.gzindex++)&255:a=0,q(n,a)}while(a!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=xt(t.adler,n.pending_buf,n.pending-i,i)),a===0&&(n.status=si)}else n.status=si;if(n.status===si&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&_t(t),n.pending+2<=n.pending_buf_size&&(q(n,t.adler&255),q(n,t.adler>>8&255),t.adler=0,n.status=Lt)):n.status=Lt),n.pending!==0){if(_t(t),t.avail_out===0)return n.last_flush=-1,nt}else if(t.avail_in===0&&lu(e)<=lu(r)&&e!==Ct)return Tt(t,co);if(n.status===Qr&&t.avail_in!==0)return Tt(t,co);if(t.avail_in!==0||n.lookahead!==0||e!==Ut&&n.status!==Qr){var l=n.strategy===ii?ry(n,e):n.strategy===Lw?ty(n,e):xr[n.level].func(n,e);if((l===Dt||l===_r)&&(n.status=Qr),l===oe||l===Dt)return t.avail_out===0&&(n.last_flush=-1),nt;if(l===en&&(e===Nw?$e._tr_align(n):e!==su&&($e._tr_stored_block(n,0,0,!1),e===Bw&&(Et(n.head),n.lookahead===0&&(n.strstart=0,n.block_start=0,n.insert=0))),_t(t),t.avail_out===0))return n.last_flush=-1,nt}return e!==Ct?nt:n.wrap<=0?cu:(n.wrap===2?(q(n,t.adler&255),q(n,t.adler>>8&255),q(n,t.adler>>16&255),q(n,t.adler>>24&255),q(n,t.total_in&255),q(n,t.total_in>>8&255),q(n,t.total_in>>16&255),q(n,t.total_in>>24&255)):(Jr(n,t.adler>>>16),Jr(n,t.adler&65535)),_t(t),n.wrap>0&&(n.wrap=-n.wrap),n.pending!==0?nt:cu)}function cy(t){var e;return!t||!t.state?Fe:(e=t.state.status,e!==li&&e!==fo&&e!==ai&&e!==oi&&e!==si&&e!==Lt&&e!==Qr?Tt(t,Fe):(t.state=null,e===Lt?Tt(t,$w):nt))}function ly(t,e){var r=e.length,n,i,a,o,s,l,c,d;if(!t||!t.state||(n=t.state,o=n.wrap,o===2||o===1&&n.status!==li||n.lookahead))return Fe;for(o===1&&(t.adler=du(t.adler,e,r,0)),n.wrap=0,r>=n.w_size&&(o===0&&(Et(n.head),n.strstart=0,n.block_start=0,n.insert=0),d=new _e.Buf8(n.w_size),_e.arraySet(d,e,r-n.w_size,n.w_size,0),e=d,r=n.w_size),s=t.avail_in,l=t.next_in,c=t.input,t.avail_in=r,t.next_in=0,t.input=e,Ht(n);n.lookahead>=j;){i=n.strstart,a=n.lookahead-(j-1);do n.ins_h=(n.ins_h<<n.hash_shift^n.window[i+j-1])&n.hash_mask,n.prev[i&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=i,i++;while(--a);n.strstart=i,n.lookahead=j-1,Ht(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=j-1,n.match_available=0,t.next_in=l,t.input=c,t.avail_in=s,n.wrap=o,nt}it.deflateInit=oy;it.deflateInit2=pu;it.deflateReset=hu;it.deflateResetKeep=fu;it.deflateSetHeader=ay;it.deflate=sy;it.deflateEnd=cy;it.deflateSetDictionary=ly;it.deflateInfo="pako deflate (from Nodeca project)"});var ho=$(Er=>{"use strict";var di=ut(),gu=!0,wu=!0;try{String.fromCharCode.apply(null,[0])}catch{gu=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{wu=!1}var tn=new di.Buf8(256);for(ht=0;ht<256;ht++)tn[ht]=ht>=252?6:ht>=248?5:ht>=240?4:ht>=224?3:ht>=192?2:1;var ht;tn[254]=tn[254]=1;Er.string2buf=function(t){var e,r,n,i,a,o=t.length,s=0;for(i=0;i<o;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<o&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),s+=r<128?1:r<2048?2:r<65536?3:4;for(e=new di.Buf8(s),a=0,i=0;a<s;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<o&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),r<128?e[a++]=r:r<2048?(e[a++]=192|r>>>6,e[a++]=128|r&63):r<65536?(e[a++]=224|r>>>12,e[a++]=128|r>>>6&63,e[a++]=128|r&63):(e[a++]=240|r>>>18,e[a++]=128|r>>>12&63,e[a++]=128|r>>>6&63,e[a++]=128|r&63);return e};function yu(t,e){if(e<65534&&(t.subarray&&wu||!t.subarray&&gu))return String.fromCharCode.apply(null,di.shrinkBuf(t,e));for(var r="",n=0;n<e;n++)r+=String.fromCharCode(t[n]);return r}Er.buf2binstring=function(t){return yu(t,t.length)};Er.binstring2buf=function(t){for(var e=new di.Buf8(t.length),r=0,n=e.length;r<n;r++)e[r]=t.charCodeAt(r);return e};Er.buf2string=function(t,e){var r,n,i,a,o=e||t.length,s=new Array(o*2);for(n=0,r=0;r<o;){if(i=t[r++],i<128){s[n++]=i;continue}if(a=tn[i],a>4){s[n++]=65533,r+=a-1;continue}for(i&=a===2?31:a===3?15:7;a>1&&r<o;)i=i<<6|t[r++]&63,a--;if(a>1){s[n++]=65533;continue}i<65536?s[n++]=i:(i-=65536,s[n++]=55296|i>>10&1023,s[n++]=56320|i&1023)}return yu(s,n)};Er.utf8border=function(t,e){var r;for(e=e||t.length,e>t.length&&(e=t.length),r=e-1;r>=0&&(t[r]&192)===128;)r--;return r<0||r===0?e:r+tn[t[r]]>e?r:e}});var po=$((W_,bu)=>{"use strict";function dy(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}bu.exports=dy});var Eu=$(an=>{"use strict";var rn=mu(),nn=ut(),go=ho(),wo=ni(),uy=po(),_u=Object.prototype.toString,fy=0,mo=4,kr=0,vu=1,xu=2,hy=-1,py=0,my=8;function Gt(t){if(!(this instanceof Gt))return new Gt(t);this.options=nn.assign({level:hy,method:my,chunkSize:16384,windowBits:15,memLevel:8,strategy:py,to:""},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new uy,this.strm.avail_out=0;var r=rn.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(r!==kr)throw new Error(wo[r]);if(e.header&&rn.deflateSetHeader(this.strm,e.header),e.dictionary){var n;if(typeof e.dictionary=="string"?n=go.string2buf(e.dictionary):_u.call(e.dictionary)==="[object ArrayBuffer]"?n=new Uint8Array(e.dictionary):n=e.dictionary,r=rn.deflateSetDictionary(this.strm,n),r!==kr)throw new Error(wo[r]);this._dict_set=!0}}Gt.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i,a;if(this.ended)return!1;a=e===~~e?e:e===!0?mo:fy,typeof t=="string"?r.input=go.string2buf(t):_u.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new nn.Buf8(n),r.next_out=0,r.avail_out=n),i=rn.deflate(r,a),i!==vu&&i!==kr)return this.onEnd(i),this.ended=!0,!1;(r.avail_out===0||r.avail_in===0&&(a===mo||a===xu))&&(this.options.to==="string"?this.onData(go.buf2binstring(nn.shrinkBuf(r.output,r.next_out))):this.onData(nn.shrinkBuf(r.output,r.next_out)))}while((r.avail_in>0||r.avail_out===0)&&i!==vu);return a===mo?(i=rn.deflateEnd(this.strm),this.onEnd(i),this.ended=!0,i===kr):(a===xu&&(this.onEnd(kr),r.avail_out=0),!0)};Gt.prototype.onData=function(t){this.chunks.push(t)};Gt.prototype.onEnd=function(t){t===kr&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=nn.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function yo(t,e){var r=new Gt(e);if(r.push(t,!0),r.err)throw r.msg||wo[r.err];return r.result}function gy(t,e){return e=e||{},e.raw=!0,yo(t,e)}function wy(t,e){return e=e||{},e.gzip=!0,yo(t,e)}an.Deflate=Gt;an.deflate=yo;an.deflateRaw=gy;an.gzip=wy});var Tu=$((V_,ku)=>{"use strict";var ui=30,yy=12;ku.exports=function(e,r){var n,i,a,o,s,l,c,d,u,f,h,p,m,x,w,_,S,k,E,I,g,y,v,b,T;n=e.state,i=e.next_in,b=e.input,a=i+(e.avail_in-5),o=e.next_out,T=e.output,s=o-(r-e.avail_out),l=o+(e.avail_out-257),c=n.dmax,d=n.wsize,u=n.whave,f=n.wnext,h=n.window,p=n.hold,m=n.bits,x=n.lencode,w=n.distcode,_=(1<<n.lenbits)-1,S=(1<<n.distbits)-1;e:do{m<15&&(p+=b[i++]<<m,m+=8,p+=b[i++]<<m,m+=8),k=x[p&_];t:for(;;){if(E=k>>>24,p>>>=E,m-=E,E=k>>>16&255,E===0)T[o++]=k&65535;else if(E&16){I=k&65535,E&=15,E&&(m<E&&(p+=b[i++]<<m,m+=8),I+=p&(1<<E)-1,p>>>=E,m-=E),m<15&&(p+=b[i++]<<m,m+=8,p+=b[i++]<<m,m+=8),k=w[p&S];r:for(;;){if(E=k>>>24,p>>>=E,m-=E,E=k>>>16&255,E&16){if(g=k&65535,E&=15,m<E&&(p+=b[i++]<<m,m+=8,m<E&&(p+=b[i++]<<m,m+=8)),g+=p&(1<<E)-1,g>c){e.msg="invalid distance too far back",n.mode=ui;break e}if(p>>>=E,m-=E,E=o-s,g>E){if(E=g-E,E>u&&n.sane){e.msg="invalid distance too far back",n.mode=ui;break e}if(y=0,v=h,f===0){if(y+=d-E,E<I){I-=E;do T[o++]=h[y++];while(--E);y=o-g,v=T}}else if(f<E){if(y+=d+f-E,E-=f,E<I){I-=E;do T[o++]=h[y++];while(--E);if(y=0,f<I){E=f,I-=E;do T[o++]=h[y++];while(--E);y=o-g,v=T}}}else if(y+=f-E,E<I){I-=E;do T[o++]=h[y++];while(--E);y=o-g,v=T}for(;I>2;)T[o++]=v[y++],T[o++]=v[y++],T[o++]=v[y++],I-=3;I&&(T[o++]=v[y++],I>1&&(T[o++]=v[y++]))}else{y=o-g;do T[o++]=T[y++],T[o++]=T[y++],T[o++]=T[y++],I-=3;while(I>2);I&&(T[o++]=T[y++],I>1&&(T[o++]=T[y++]))}}else if((E&64)===0){k=w[(k&65535)+(p&(1<<E)-1)];continue r}else{e.msg="invalid distance code",n.mode=ui;break e}break}}else if((E&64)===0){k=x[(k&65535)+(p&(1<<E)-1)];continue t}else if(E&32){n.mode=yy;break e}else{e.msg="invalid literal/length code",n.mode=ui;break e}break}}while(i<a&&o<l);I=m>>3,i-=I,m-=I<<3,p&=(1<<m)-1,e.next_in=i,e.next_out=o,e.avail_in=i<a?5+(a-i):5-(i-a),e.avail_out=o<l?257+(l-o):257-(o-l),n.hold=p,n.bits=m}});var Pu=$((K_,Ou)=>{"use strict";var Cu=ut(),Tr=15,Su=852,Au=592,Iu=0,bo=1,Ru=2,by=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],vy=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],xy=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],_y=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];Ou.exports=function(e,r,n,i,a,o,s,l){var c=l.bits,d=0,u=0,f=0,h=0,p=0,m=0,x=0,w=0,_=0,S=0,k,E,I,g,y,v=null,b=0,T,C=new Cu.Buf16(Tr+1),P=new Cu.Buf16(Tr+1),A=null,O=0,F,N,H;for(d=0;d<=Tr;d++)C[d]=0;for(u=0;u<i;u++)C[r[n+u]]++;for(p=c,h=Tr;h>=1&&C[h]===0;h--);if(p>h&&(p=h),h===0)return a[o++]=1<<24|64<<16|0,a[o++]=1<<24|64<<16|0,l.bits=1,0;for(f=1;f<h&&C[f]===0;f++);for(p<f&&(p=f),w=1,d=1;d<=Tr;d++)if(w<<=1,w-=C[d],w<0)return-1;if(w>0&&(e===Iu||h!==1))return-1;for(P[1]=0,d=1;d<Tr;d++)P[d+1]=P[d]+C[d];for(u=0;u<i;u++)r[n+u]!==0&&(s[P[r[n+u]]++]=u);if(e===Iu?(v=A=s,T=19):e===bo?(v=by,b-=257,A=vy,O-=257,T=256):(v=xy,A=_y,T=-1),S=0,u=0,d=f,y=o,m=p,x=0,I=-1,_=1<<p,g=_-1,e===bo&&_>Su||e===Ru&&_>Au)return 1;for(;;){F=d-x,s[u]<T?(N=0,H=s[u]):s[u]>T?(N=A[O+s[u]],H=v[b+s[u]]):(N=96,H=0),k=1<<d-x,E=1<<m,f=E;do E-=k,a[y+(S>>x)+E]=F<<24|N<<16|H|0;while(E!==0);for(k=1<<d-1;S&k;)k>>=1;if(k!==0?(S&=k-1,S+=k):S=0,u++,--C[d]===0){if(d===h)break;d=r[n+s[u]]}if(d>p&&(S&g)!==I){for(x===0&&(x=p),y+=f,m=d-x,w=1<<m;m+x<h&&(w-=C[m+x],!(w<=0));)m++,w<<=1;if(_+=1<<m,e===bo&&_>Su||e===Ru&&_>Au)return 1;I=S&g,a[I]=p<<24|m<<16|y-o|0}}return S!==0&&(a[y+S]=d-x<<24|64<<16|0),l.bits=p,0}});var pf=$(ze=>{"use strict";var Re=ut(),To=oo(),at=so(),Ey=Tu(),on=Pu(),ky=0,af=1,of=2,Nu=4,Ty=5,fi=6,zt=0,Cy=1,Sy=2,Me=-2,sf=-3,Co=-4,Ay=-5,Bu=8,cf=1,$u=2,Fu=3,Mu=4,Lu=5,Du=6,Hu=7,Uu=8,Gu=9,zu=10,mi=11,pt=12,vo=13,ju=14,xo=15,qu=16,Wu=17,Zu=18,Vu=19,hi=20,pi=21,Ku=22,Yu=23,Xu=24,Ju=25,Qu=26,_o=27,ef=28,tf=29,te=30,So=31,Iy=32,Ry=852,Oy=592,Py=15,Ny=Py;function rf(t){return(t>>>24&255)+(t>>>8&65280)+((t&65280)<<8)+((t&255)<<24)}function By(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Re.Buf16(320),this.work=new Re.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function lf(t){var e;return!t||!t.state?Me:(e=t.state,t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=e.wrap&1),e.mode=cf,e.last=0,e.havedict=0,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new Re.Buf32(Ry),e.distcode=e.distdyn=new Re.Buf32(Oy),e.sane=1,e.back=-1,zt)}function df(t){var e;return!t||!t.state?Me:(e=t.state,e.wsize=0,e.whave=0,e.wnext=0,lf(t))}function uf(t,e){var r,n;return!t||!t.state||(n=t.state,e<0?(r=0,e=-e):(r=(e>>4)+1,e<48&&(e&=15)),e&&(e<8||e>15))?Me:(n.window!==null&&n.wbits!==e&&(n.window=null),n.wrap=r,n.wbits=e,df(t))}function ff(t,e){var r,n;return t?(n=new By,t.state=n,n.window=null,r=uf(t,e),r!==zt&&(t.state=null),r):Me}function $y(t){return ff(t,Ny)}var nf=!0,Eo,ko;function Fy(t){if(nf){var e;for(Eo=new Re.Buf32(512),ko=new Re.Buf32(32),e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(on(af,t.lens,0,288,Eo,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;on(of,t.lens,0,32,ko,0,t.work,{bits:5}),nf=!1}t.lencode=Eo,t.lenbits=9,t.distcode=ko,t.distbits=5}function hf(t,e,r,n){var i,a=t.state;return a.window===null&&(a.wsize=1<<a.wbits,a.wnext=0,a.whave=0,a.window=new Re.Buf8(a.wsize)),n>=a.wsize?(Re.arraySet(a.window,e,r-a.wsize,a.wsize,0),a.wnext=0,a.whave=a.wsize):(i=a.wsize-a.wnext,i>n&&(i=n),Re.arraySet(a.window,e,r-n,i,a.wnext),n-=i,n?(Re.arraySet(a.window,e,r-n,n,0),a.wnext=n,a.whave=a.wsize):(a.wnext+=i,a.wnext===a.wsize&&(a.wnext=0),a.whave<a.wsize&&(a.whave+=i))),0}function My(t,e){var r,n,i,a,o,s,l,c,d,u,f,h,p,m,x=0,w,_,S,k,E,I,g,y,v=new Re.Buf8(4),b,T,C=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!t||!t.state||!t.output||!t.input&&t.avail_in!==0)return Me;r=t.state,r.mode===pt&&(r.mode=vo),o=t.next_out,i=t.output,l=t.avail_out,a=t.next_in,n=t.input,s=t.avail_in,c=r.hold,d=r.bits,u=s,f=l,y=zt;e:for(;;)switch(r.mode){case cf:if(r.wrap===0){r.mode=vo;break}for(;d<16;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if(r.wrap&2&&c===35615){r.check=0,v[0]=c&255,v[1]=c>>>8&255,r.check=at(r.check,v,2,0),c=0,d=0,r.mode=$u;break}if(r.flags=0,r.head&&(r.head.done=!1),!(r.wrap&1)||(((c&255)<<8)+(c>>8))%31){t.msg="incorrect header check",r.mode=te;break}if((c&15)!==Bu){t.msg="unknown compression method",r.mode=te;break}if(c>>>=4,d-=4,g=(c&15)+8,r.wbits===0)r.wbits=g;else if(g>r.wbits){t.msg="invalid window size",r.mode=te;break}r.dmax=1<<g,t.adler=r.check=1,r.mode=c&512?zu:pt,c=0,d=0;break;case $u:for(;d<16;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if(r.flags=c,(r.flags&255)!==Bu){t.msg="unknown compression method",r.mode=te;break}if(r.flags&57344){t.msg="unknown header flags set",r.mode=te;break}r.head&&(r.head.text=c>>8&1),r.flags&512&&(v[0]=c&255,v[1]=c>>>8&255,r.check=at(r.check,v,2,0)),c=0,d=0,r.mode=Fu;case Fu:for(;d<32;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}r.head&&(r.head.time=c),r.flags&512&&(v[0]=c&255,v[1]=c>>>8&255,v[2]=c>>>16&255,v[3]=c>>>24&255,r.check=at(r.check,v,4,0)),c=0,d=0,r.mode=Mu;case Mu:for(;d<16;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}r.head&&(r.head.xflags=c&255,r.head.os=c>>8),r.flags&512&&(v[0]=c&255,v[1]=c>>>8&255,r.check=at(r.check,v,2,0)),c=0,d=0,r.mode=Lu;case Lu:if(r.flags&1024){for(;d<16;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}r.length=c,r.head&&(r.head.extra_len=c),r.flags&512&&(v[0]=c&255,v[1]=c>>>8&255,r.check=at(r.check,v,2,0)),c=0,d=0}else r.head&&(r.head.extra=null);r.mode=Du;case Du:if(r.flags&1024&&(h=r.length,h>s&&(h=s),h&&(r.head&&(g=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),Re.arraySet(r.head.extra,n,a,h,g)),r.flags&512&&(r.check=at(r.check,n,h,a)),s-=h,a+=h,r.length-=h),r.length))break e;r.length=0,r.mode=Hu;case Hu:if(r.flags&2048){if(s===0)break e;h=0;do g=n[a+h++],r.head&&g&&r.length<65536&&(r.head.name+=String.fromCharCode(g));while(g&&h<s);if(r.flags&512&&(r.check=at(r.check,n,h,a)),s-=h,a+=h,g)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=Uu;case Uu:if(r.flags&4096){if(s===0)break e;h=0;do g=n[a+h++],r.head&&g&&r.length<65536&&(r.head.comment+=String.fromCharCode(g));while(g&&h<s);if(r.flags&512&&(r.check=at(r.check,n,h,a)),s-=h,a+=h,g)break e}else r.head&&(r.head.comment=null);r.mode=Gu;case Gu:if(r.flags&512){for(;d<16;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if(c!==(r.check&65535)){t.msg="header crc mismatch",r.mode=te;break}c=0,d=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),t.adler=r.check=0,r.mode=pt;break;case zu:for(;d<32;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}t.adler=r.check=rf(c),c=0,d=0,r.mode=mi;case mi:if(r.havedict===0)return t.next_out=o,t.avail_out=l,t.next_in=a,t.avail_in=s,r.hold=c,r.bits=d,Sy;t.adler=r.check=1,r.mode=pt;case pt:if(e===Ty||e===fi)break e;case vo:if(r.last){c>>>=d&7,d-=d&7,r.mode=_o;break}for(;d<3;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}switch(r.last=c&1,c>>>=1,d-=1,c&3){case 0:r.mode=ju;break;case 1:if(Fy(r),r.mode=hi,e===fi){c>>>=2,d-=2;break e}break;case 2:r.mode=Wu;break;case 3:t.msg="invalid block type",r.mode=te}c>>>=2,d-=2;break;case ju:for(c>>>=d&7,d-=d&7;d<32;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if((c&65535)!==(c>>>16^65535)){t.msg="invalid stored block lengths",r.mode=te;break}if(r.length=c&65535,c=0,d=0,r.mode=xo,e===fi)break e;case xo:r.mode=qu;case qu:if(h=r.length,h){if(h>s&&(h=s),h>l&&(h=l),h===0)break e;Re.arraySet(i,n,a,h,o),s-=h,a+=h,l-=h,o+=h,r.length-=h;break}r.mode=pt;break;case Wu:for(;d<14;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if(r.nlen=(c&31)+257,c>>>=5,d-=5,r.ndist=(c&31)+1,c>>>=5,d-=5,r.ncode=(c&15)+4,c>>>=4,d-=4,r.nlen>286||r.ndist>30){t.msg="too many length or distance symbols",r.mode=te;break}r.have=0,r.mode=Zu;case Zu:for(;r.have<r.ncode;){for(;d<3;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}r.lens[C[r.have++]]=c&7,c>>>=3,d-=3}for(;r.have<19;)r.lens[C[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,b={bits:r.lenbits},y=on(ky,r.lens,0,19,r.lencode,0,r.work,b),r.lenbits=b.bits,y){t.msg="invalid code lengths set",r.mode=te;break}r.have=0,r.mode=Vu;case Vu:for(;r.have<r.nlen+r.ndist;){for(;x=r.lencode[c&(1<<r.lenbits)-1],w=x>>>24,_=x>>>16&255,S=x&65535,!(w<=d);){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if(S<16)c>>>=w,d-=w,r.lens[r.have++]=S;else{if(S===16){for(T=w+2;d<T;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if(c>>>=w,d-=w,r.have===0){t.msg="invalid bit length repeat",r.mode=te;break}g=r.lens[r.have-1],h=3+(c&3),c>>>=2,d-=2}else if(S===17){for(T=w+3;d<T;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}c>>>=w,d-=w,g=0,h=3+(c&7),c>>>=3,d-=3}else{for(T=w+7;d<T;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}c>>>=w,d-=w,g=0,h=11+(c&127),c>>>=7,d-=7}if(r.have+h>r.nlen+r.ndist){t.msg="invalid bit length repeat",r.mode=te;break}for(;h--;)r.lens[r.have++]=g}}if(r.mode===te)break;if(r.lens[256]===0){t.msg="invalid code -- missing end-of-block",r.mode=te;break}if(r.lenbits=9,b={bits:r.lenbits},y=on(af,r.lens,0,r.nlen,r.lencode,0,r.work,b),r.lenbits=b.bits,y){t.msg="invalid literal/lengths set",r.mode=te;break}if(r.distbits=6,r.distcode=r.distdyn,b={bits:r.distbits},y=on(of,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,b),r.distbits=b.bits,y){t.msg="invalid distances set",r.mode=te;break}if(r.mode=hi,e===fi)break e;case hi:r.mode=pi;case pi:if(s>=6&&l>=258){t.next_out=o,t.avail_out=l,t.next_in=a,t.avail_in=s,r.hold=c,r.bits=d,Ey(t,f),o=t.next_out,i=t.output,l=t.avail_out,a=t.next_in,n=t.input,s=t.avail_in,c=r.hold,d=r.bits,r.mode===pt&&(r.back=-1);break}for(r.back=0;x=r.lencode[c&(1<<r.lenbits)-1],w=x>>>24,_=x>>>16&255,S=x&65535,!(w<=d);){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if(_&&(_&240)===0){for(k=w,E=_,I=S;x=r.lencode[I+((c&(1<<k+E)-1)>>k)],w=x>>>24,_=x>>>16&255,S=x&65535,!(k+w<=d);){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}c>>>=k,d-=k,r.back+=k}if(c>>>=w,d-=w,r.back+=w,r.length=S,_===0){r.mode=Qu;break}if(_&32){r.back=-1,r.mode=pt;break}if(_&64){t.msg="invalid literal/length code",r.mode=te;break}r.extra=_&15,r.mode=Ku;case Ku:if(r.extra){for(T=r.extra;d<T;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}r.length+=c&(1<<r.extra)-1,c>>>=r.extra,d-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=Yu;case Yu:for(;x=r.distcode[c&(1<<r.distbits)-1],w=x>>>24,_=x>>>16&255,S=x&65535,!(w<=d);){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if((_&240)===0){for(k=w,E=_,I=S;x=r.distcode[I+((c&(1<<k+E)-1)>>k)],w=x>>>24,_=x>>>16&255,S=x&65535,!(k+w<=d);){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}c>>>=k,d-=k,r.back+=k}if(c>>>=w,d-=w,r.back+=w,_&64){t.msg="invalid distance code",r.mode=te;break}r.offset=S,r.extra=_&15,r.mode=Xu;case Xu:if(r.extra){for(T=r.extra;d<T;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}r.offset+=c&(1<<r.extra)-1,c>>>=r.extra,d-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){t.msg="invalid distance too far back",r.mode=te;break}r.mode=Ju;case Ju:if(l===0)break e;if(h=f-l,r.offset>h){if(h=r.offset-h,h>r.whave&&r.sane){t.msg="invalid distance too far back",r.mode=te;break}h>r.wnext?(h-=r.wnext,p=r.wsize-h):p=r.wnext-h,h>r.length&&(h=r.length),m=r.window}else m=i,p=o-r.offset,h=r.length;h>l&&(h=l),l-=h,r.length-=h;do i[o++]=m[p++];while(--h);r.length===0&&(r.mode=pi);break;case Qu:if(l===0)break e;i[o++]=r.length,l--,r.mode=pi;break;case _o:if(r.wrap){for(;d<32;){if(s===0)break e;s--,c|=n[a++]<<d,d+=8}if(f-=l,t.total_out+=f,r.total+=f,f&&(t.adler=r.check=r.flags?at(r.check,i,f,o-f):To(r.check,i,f,o-f)),f=l,(r.flags?c:rf(c))!==r.check){t.msg="incorrect data check",r.mode=te;break}c=0,d=0}r.mode=ef;case ef:if(r.wrap&&r.flags){for(;d<32;){if(s===0)break e;s--,c+=n[a++]<<d,d+=8}if(c!==(r.total&4294967295)){t.msg="incorrect length check",r.mode=te;break}c=0,d=0}r.mode=tf;case tf:y=Cy;break e;case te:y=sf;break e;case So:return Co;case Iy:default:return Me}return t.next_out=o,t.avail_out=l,t.next_in=a,t.avail_in=s,r.hold=c,r.bits=d,(r.wsize||f!==t.avail_out&&r.mode<te&&(r.mode<_o||e!==Nu))&&hf(t,t.output,t.next_out,f-t.avail_out)?(r.mode=So,Co):(u-=t.avail_in,f-=t.avail_out,t.total_in+=u,t.total_out+=f,r.total+=f,r.wrap&&f&&(t.adler=r.check=r.flags?at(r.check,i,f,t.next_out-f):To(r.check,i,f,t.next_out-f)),t.data_type=r.bits+(r.last?64:0)+(r.mode===pt?128:0)+(r.mode===hi||r.mode===xo?256:0),(u===0&&f===0||e===Nu)&&y===zt&&(y=Ay),y)}function Ly(t){if(!t||!t.state)return Me;var e=t.state;return e.window&&(e.window=null),t.state=null,zt}function Dy(t,e){var r;return!t||!t.state||(r=t.state,(r.wrap&2)===0)?Me:(r.head=e,e.done=!1,zt)}function Hy(t,e){var r=e.length,n,i,a;return!t||!t.state||(n=t.state,n.wrap!==0&&n.mode!==mi)?Me:n.mode===mi&&(i=1,i=To(i,e,r,0),i!==n.check)?sf:(a=hf(t,e,r,r),a?(n.mode=So,Co):(n.havedict=1,zt))}ze.inflateReset=df;ze.inflateReset2=uf;ze.inflateResetKeep=lf;ze.inflateInit=$y;ze.inflateInit2=ff;ze.inflate=My;ze.inflateEnd=Ly;ze.inflateGetHeader=Dy;ze.inflateSetDictionary=Hy;ze.inflateInfo="pako inflate (from Nodeca project)"});var Ao=$((X_,mf)=>{"use strict";mf.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var wf=$((J_,gf)=>{"use strict";function Uy(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}gf.exports=Uy});var bf=$(cn=>{"use strict";var Cr=pf(),sn=ut(),gi=ho(),ie=Ao(),Io=ni(),Gy=po(),zy=wf(),yf=Object.prototype.toString;function jt(t){if(!(this instanceof jt))return new jt(t);this.options=sn.assign({chunkSize:16384,windowBits:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,e.windowBits===0&&(e.windowBits=-15)),e.windowBits>=0&&e.windowBits<16&&!(t&&t.windowBits)&&(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&(e.windowBits&15)===0&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Gy,this.strm.avail_out=0;var r=Cr.inflateInit2(this.strm,e.windowBits);if(r!==ie.Z_OK)throw new Error(Io[r]);if(this.header=new zy,Cr.inflateGetHeader(this.strm,this.header),e.dictionary&&(typeof e.dictionary=="string"?e.dictionary=gi.string2buf(e.dictionary):yf.call(e.dictionary)==="[object ArrayBuffer]"&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(r=Cr.inflateSetDictionary(this.strm,e.dictionary),r!==ie.Z_OK)))throw new Error(Io[r])}jt.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i=this.options.dictionary,a,o,s,l,c,d=!1;if(this.ended)return!1;o=e===~~e?e:e===!0?ie.Z_FINISH:ie.Z_NO_FLUSH,typeof t=="string"?r.input=gi.binstring2buf(t):yf.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new sn.Buf8(n),r.next_out=0,r.avail_out=n),a=Cr.inflate(r,ie.Z_NO_FLUSH),a===ie.Z_NEED_DICT&&i&&(a=Cr.inflateSetDictionary(this.strm,i)),a===ie.Z_BUF_ERROR&&d===!0&&(a=ie.Z_OK,d=!1),a!==ie.Z_STREAM_END&&a!==ie.Z_OK)return this.onEnd(a),this.ended=!0,!1;r.next_out&&(r.avail_out===0||a===ie.Z_STREAM_END||r.avail_in===0&&(o===ie.Z_FINISH||o===ie.Z_SYNC_FLUSH))&&(this.options.to==="string"?(s=gi.utf8border(r.output,r.next_out),l=r.next_out-s,c=gi.buf2string(r.output,s),r.next_out=l,r.avail_out=n-l,l&&sn.arraySet(r.output,r.output,s,l,0),this.onData(c)):this.onData(sn.shrinkBuf(r.output,r.next_out))),r.avail_in===0&&r.avail_out===0&&(d=!0)}while((r.avail_in>0||r.avail_out===0)&&a!==ie.Z_STREAM_END);return a===ie.Z_STREAM_END&&(o=ie.Z_FINISH),o===ie.Z_FINISH?(a=Cr.inflateEnd(this.strm),this.onEnd(a),this.ended=!0,a===ie.Z_OK):(o===ie.Z_SYNC_FLUSH&&(this.onEnd(ie.Z_OK),r.avail_out=0),!0)};jt.prototype.onData=function(t){this.chunks.push(t)};jt.prototype.onEnd=function(t){t===ie.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=sn.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function Ro(t,e){var r=new jt(e);if(r.push(t,!0),r.err)throw r.msg||Io[r.err];return r.result}function jy(t,e){return e=e||{},e.raw=!0,Ro(t,e)}cn.Inflate=jt;cn.inflate=Ro;cn.inflateRaw=jy;cn.ungzip=Ro});var _f=$((eE,xf)=>{"use strict";var qy=ut().assign,Wy=Eu(),Zy=bf(),Vy=Ao(),vf={};qy(vf,Wy,Zy,Vy);xf.exports=vf});var Tf=$((tE,kf)=>{"use strict";var Ef=(t,e)=>function(...r){let n=e.promiseModule;return new n((i,a)=>{e.multiArgs?r.push((...o)=>{e.errorFirst?o[0]?a(o):(o.shift(),i(o)):i(o)}):e.errorFirst?r.push((o,s)=>{o?a(o):i(s)}):r.push(i),t.apply(this,r)})};kf.exports=(t,e)=>{e=Object.assign({exclude:[/.+(Sync|Stream)$/],errorFirst:!0,promiseModule:Promise},e);let r=typeof t;if(!(t!==null&&(r==="object"||r==="function")))throw new TypeError(`Expected \`input\` to be a \`Function\` or \`Object\`, got \`${t===null?"null":r}\``);let n=a=>{let o=s=>typeof s=="string"?a===s:s.test(a);return e.include?e.include.some(o):!e.exclude.some(o)},i;r==="function"?i=function(...a){return e.excludeMain?t(...a):Ef(t,e).apply(this,a)}:i=Object.create(Object.getPrototypeOf(t));for(let a in t){let o=t[a];i[a]=typeof o=="function"&&n(a)?Ef(o,e):o}return i}});var Bf=$((rE,Nf)=>{function Cf(t){return Array.isArray(t)?t:[t]}var No="",Sf=" ",Oo="\\",Ky=/^\s+$/,Yy=/(?:[^\\]|^)\\$/,Xy=/^\\!/,Jy=/^\\#/,Qy=/\r?\n/g,eb=/^\.*\/|^\.+$/,Po="/",Rf="node-ignore";typeof Symbol<"u"&&(Rf=Symbol.for("node-ignore"));var Af=Rf,tb=(t,e,r)=>Object.defineProperty(t,e,{value:r}),rb=/([0-z])-([0-z])/g,Of=()=>!1,nb=t=>t.replace(rb,(e,r,n)=>r.charCodeAt(0)<=n.charCodeAt(0)?e:No),ib=t=>{let{length:e}=t;return t.slice(0,e-e%2)},ab=[[/^\uFEFF/,()=>No],[/((?:\\\\)*?)(\\?\s+)$/,(t,e,r)=>e+(r.indexOf("\\")===0?Sf:No)],[/(\\+?)\s/g,(t,e)=>{let{length:r}=e;return e.slice(0,r-r%2)+Sf}],[/[\\$.|*+(){^]/g,t=>`\\${t}`],[/(?!\\)\?/g,()=>"[^/]"],[/^\//,()=>"^"],[/\//g,()=>"\\/"],[/^\^*\\\*\\\*\\\//,()=>"^(?:.*\\/)?"],[/^(?=[^^])/,function(){return/\/(?!$)/.test(this)?"^":"(?:^|\\/)"}],[/\\\/\\\*\\\*(?=\\\/|$)/g,(t,e,r)=>e+6<r.length?"(?:\\/[^\\/]+)*":"\\/.+"],[/(^|[^\\]+)(\\\*)+(?=.+)/g,(t,e,r)=>{let n=r.replace(/\\\*/g,"[^\\/]*");return e+n}],[/\\\\\\(?=[$.|*+(){^])/g,()=>Oo],[/\\\\/g,()=>Oo],[/(\\)?\[([^\]/]*?)(\\*)($|\])/g,(t,e,r,n,i)=>e===Oo?`\\[${r}${ib(n)}${i}`:i==="]"&&n.length%2===0?`[${nb(r)}${n}]`:"[]"],[/(?:[^*])$/,t=>/\/$/.test(t)?`${t}$`:`${t}(?=$|\\/$)`],[/(\^|\\\/)?\\\*$/,(t,e)=>`${e?`${e}[^/]+`:"[^/]*"}(?=$|\\/$)`]],If=Object.create(null),ob=(t,e)=>{let r=If[t];return r||(r=ab.reduce((n,[i,a])=>n.replace(i,a.bind(t)),t),If[t]=r),e?new RegExp(r,"i"):new RegExp(r)},Fo=t=>typeof t=="string",sb=t=>t&&Fo(t)&&!Ky.test(t)&&!Yy.test(t)&&t.indexOf("#")!==0,cb=t=>t.split(Qy),Bo=class{constructor(e,r,n,i){this.origin=e,this.pattern=r,this.negative=n,this.regex=i}},lb=(t,e)=>{let r=t,n=!1;t.indexOf("!")===0&&(n=!0,t=t.substr(1)),t=t.replace(Xy,"!").replace(Jy,"#");let i=ob(t,e);return new Bo(r,t,n,i)},db=(t,e)=>{throw new e(t)},mt=(t,e,r)=>Fo(t)?t?mt.isNotRelative(t)?r(`path should be a \`path.relative()\`d string, but got "${e}"`,RangeError):!0:r("path must not be empty",TypeError):r(`path must be a string, but got \`${e}\``,TypeError),Pf=t=>eb.test(t);mt.isNotRelative=Pf;mt.convert=t=>t;var $o=class{constructor({ignorecase:e=!0,ignoreCase:r=e,allowRelativePaths:n=!1}={}){tb(this,Af,!0),this._rules=[],this._ignoreCase=r,this._allowRelativePaths=n,this._initCache()}_initCache(){this._ignoreCache=Object.create(null),this._testCache=Object.create(null)}_addPattern(e){if(e&&e[Af]){this._rules=this._rules.concat(e._rules),this._added=!0;return}if(sb(e)){let r=lb(e,this._ignoreCase);this._added=!0,this._rules.push(r)}}add(e){return this._added=!1,Cf(Fo(e)?cb(e):e).forEach(this._addPattern,this),this._added&&this._initCache(),this}addPattern(e){return this.add(e)}_testOne(e,r){let n=!1,i=!1;return this._rules.forEach(a=>{let{negative:o}=a;if(i===o&&n!==i||o&&!n&&!i&&!r)return;a.regex.test(e)&&(n=!o,i=o)}),{ignored:n,unignored:i}}_test(e,r,n,i){let a=e&&mt.convert(e);return mt(a,e,this._allowRelativePaths?Of:db),this._t(a,r,n,i)}_t(e,r,n,i){if(e in r)return r[e];if(i||(i=e.split(Po)),i.pop(),!i.length)return r[e]=this._testOne(e,n);let a=this._t(i.join(Po)+Po,r,n,i);return r[e]=a.ignored?a:this._testOne(e,n)}ignores(e){return this._test(e,this._ignoreCache,!1).ignored}createFilter(){return e=>!this.ignores(e)}filter(e){return Cf(e).filter(this.createFilter())}test(e){return this._test(e,this._testCache,!0)}},wi=t=>new $o(t),ub=t=>mt(t&&mt.convert(t),t,Of);wi.isPathValid=ub;wi.default=wi;Nf.exports=wi;if(typeof process<"u"&&(process.env&&process.env.IGNORE_TEST_WIN32||process.platform==="win32")){let t=r=>/^\\\\\?\\/.test(r)||/["<>|\u0000-\u001F]+/u.test(r)?r:r.replace(/\\/g,"/");mt.convert=t;let e=/^[a-z]:\//i;mt.isNotRelative=r=>e.test(r)||Pf(r)}});var Ff=$((nE,$f)=>{$f.exports=function(t,e){var r=t,n=e,i=r.length,a=n.length,o=!1,s=null,l=i+1,c=[],d=[],u=[],f="",h=-1,p=0,m=1,x,w,_=function(){i>=a&&(x=r,w=i,r=n,n=x,i=a,a=w,o=!0,l=i+1)},S=function(g,y,v){return{x:g,y,k:v}},k=function(g,y){return{elem:g,t:y}},E=function(g,y,v){var b,T,C;for(y>v?b=c[g-1+l]:b=c[g+1+l],C=Math.max(y,v),T=C-g;T<i&&C<a&&r[T]===n[C];)++T,++C;return c[g+l]=d.length,d[d.length]=new S(T,C,b),C},I=function(g){var y,v,b,T,C;for(y=v=1,b=T=0,C=g.length-1;C>=0;--C)for(;b<g[C].x||T<g[C].y;)g[C].y-g[C].x>T-b?(o?u[u.length]=new k(n[T],h):u[u.length]=new k(n[T],m),++v,++T):g[C].y-g[C].x<T-b?(o?u[u.length]=new k(r[b],m):u[u.length]=new k(r[b],h),++y,++b):(u[u.length]=new k(r[b],p),f+=r[b],++y,++v,++b,++T)};return _(),{SES_DELETE:-1,SES_COMMON:0,SES_ADD:1,editdistance:function(){return s},getlcs:function(){return f},getses:function(){return u},compose:function(){var g,y,v,b,T,C,P,A;for(g=a-i,y=i+a+3,v={},P=0;P<y;++P)v[P]=-1,c[P]=-1;b=-1;do{for(++b,A=-b;A<=g-1;++A)v[A+l]=E(A,v[A-1+l]+1,v[A+1+l]);for(A=g+b;A>=g+1;--A)v[A+l]=E(A,v[A-1+l]+1,v[A+1+l]);v[g+l]=E(g,v[g-1+l]+1,v[g+1+l])}while(v[g+l]!==a);for(s=g+2*b,T=c[g+l],C=[];T!==-1;)C[C.length]=new S(d[T].x,d[T].y,null),T=d[T].k;I(C)}}}});var Df=$((iE,Lf)=>{var fb=Ff();function hb(t,e){var r=new fb(t,e);r.compose();for(var n=r.getses(),i,a,o=t.length-1,s=e.length-1,l=n.length-1;l>=0;--l)n[l].t===r.SES_COMMON?(a?(a.chain={file1index:o,file2index:s,chain:null},a=a.chain):(i={file1index:o,file2index:s,chain:null},a=i),o--,s--):n[l].t===r.SES_DELETE?o--:n[l].t===r.SES_ADD&&s--;var c={file1index:-1,file2index:-1,chain:null};return a?(a.chain=c,i):c}function Mf(t,e){for(var r=[],n=t.length,i=e.length,a=hb(t,e);a!==null;a=a.chain){var o=n-a.file1index-1,s=i-a.file2index-1;n=a.file1index,i=a.file2index,(o||s)&&r.push({file1:[n+1,o],file2:[i+1,s]})}return r.reverse(),r}function pb(t,e,r){var n,i=Mf(e,t),a=Mf(e,r),o=[];function s(P,A){o.push([P.file1[0],A,P.file1[1],P.file2[0],P.file2[1]])}for(n=0;n<i.length;n++)s(i[n],0);for(n=0;n<a.length;n++)s(a[n],2);o.sort(function(P,A){return P[0]-A[0]});var l=[],c=0;function d(P){P>c&&(l.push([1,c,P-c]),c=P)}for(var u=0;u<o.length;u++){for(var f=u,h=o[u],p=h[0],m=p+h[2];u<o.length-1;){var x=o[u+1],w=x[0];if(w>m)break;m=Math.max(m,w+x[2]),u++}if(d(p),f==u)h[4]>0&&l.push([h[1],h[3],h[4]]);else{var _={0:[t.length,-1,e.length,-1],2:[r.length,-1,e.length,-1]};for(n=f;n<=u;n++){h=o[n];var S=h[1],k=_[S],E=h[0],I=E+h[2],g=h[3],y=g+h[4];k[0]=Math.min(g,k[0]),k[1]=Math.max(y,k[1]),k[2]=Math.min(E,k[2]),k[3]=Math.max(I,k[3])}var v=_[0][0]+(p-_[0][2]),b=_[0][1]+(m-_[0][3]),T=_[2][0]+(p-_[2][2]),C=_[2][1]+(m-_[2][3]);l.push([-1,v,b-v,p,m-p,T,C-T])}c=m}return d(e.length),l}function mb(t,e,r){var n=[],i=[t,e,r],a=pb(t,e,r),o=[];function s(){o.length&&n.push({ok:o}),o=[]}function l(h){for(var p=0;p<h.length;p++)o.push(h[p])}function c(h){if(h[2]!=h[6])return!0;for(var p=h[1],m=h[5],x=0;x<h[2];x++)if(t[x+p]!=r[x+m])return!0;return!1}for(var d=0;d<a.length;d++){var u=a[d],f=u[0];f==-1?c(u)?(s(),n.push({conflict:{a:t.slice(u[1],u[1]+u[2]),aIndex:u[1],o:e.slice(u[3],u[3]+u[4]),oIndex:u[3],b:r.slice(u[5],u[5]+u[6]),bIndex:u[5]}})):l(i[0].slice(u[1],u[1]+u[2])):l(i[f].slice(u[1],u[1]+u[2]))}return s(),n}Lf.exports=mb});var Rn={$schema:"https://acode.app/schema/plugin/v0.1.0.json",id:"com.rsj_ronilson.gitlens.acode",name:"Git Lens Acode",main:"main.js",version:"1.0.0",readme:"readme.md",changelogs:"changelogs.md",repository:"https://github.com/ronilson-users/gitlens-acode-cm.git",icon:"icon.png",files:["assets/icon.svg"],minVersionCode:952,license:"MIT",keywords:["lens","acode","git","repo"],price:0,permissions:[],author:{name:"ronilson,RSJ",email:"ronilson.stos@gmail.com",github:"https://github.com/ronilson-users/gitlens-acode-cm"}};var Ke=class{constructor(e){this.listeners=new Set;this.value=e}get(){return this.value}set(e){Object.is(this.value,e)||(this.value=e,this.notify())}update(e){this.set(e(this.value))}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e(this.value)}};function xm(t){if(!t.includes("/"))throw new Error(`Invalid path: "${t}"`);return t.replace(/\/[^/]*$/,"")||"/"}function _m(t){if(t==="/")throw new Error(`Cannot get basename of "${t}"`);let e=t.lastIndexOf("/");return e===-1?t:t.slice(e+1)}function fa(t){if(!t)return".";let e=[];for(let n of t.split("/"))n==="."||!n||(n===".."?e.length===0||e[e.length-1]===".."?e.push(".."):e[e.length-1]!=="/"&&e.pop():e.push(n));let r=e.join("/");return t.startsWith("/")?"/"+r:r||"."}function zs(...t){if(t.length===0)return"";let e=t.join("/");return e=e.replace(/\/{2,}/g,"/"),e}function Em(t){if(t.length===0)return[];let e=t.split("/");return e[e.length-1]===""&&e.pop(),t[0]==="/"?e[0]="/":e[0]==="."&&e.shift(),e}function km(...t){let e="";for(let r of t)if(r){if(!e){e=r;continue}r.startsWith("/")?e=r:e=fa(zs(e,r))}return e}function Tm(t){var e;if(t.startsWith("content://com.android.externalstorage.documents/tree/primary")){if(t.indexOf("::")===-1){let n=decodeURIComponent(t).split("primary:")[1];return n.startsWith("/")||(n="/"+n),n}let r=t.split("::primary:")[1];return r.startsWith("/")||(r="/"+r),r}else if(t.startsWith("content://com.termux.documents/tree")){if(t.indexOf("::")===-1){let n=(e=decodeURIComponent(t).split("//")[2])==null?void 0:e.replace("data/data/com.termux/files/home","/$HOME");return n?`${n.startsWith("/")?n:"/"+n}`:"/$HOME"}return t.split("::")[1].replace("/data/data/com.termux/files/home","/$HOME")}else if(t.startsWith("file:///storage/emulated/0/"))return t.replace("file:///storage/emulated/0/","");throw new Error("Unsupported URI")}function Cm(t){var o;if(!t||t==="."||t===".."||t==="./"||t==="../")throw new Error(`Cannot convert relative path "${t}" to URI. Paths must be absolute (starting with "/" or "/$HOME"). This usually happens when isomorphic-git tries to read the current directory.`);let e=fa(t);if(e.startsWith("/$HOME")){let s=e.replace(/\/\$HOME(_BASEDIR)?/g,"");return s.startsWith("/")||(s="/"+s),"content://com.termux.documents/tree/%2Fdata%2Fdata%2Fcom.termux%2Ffiles%2Fhome::/data/data/com.termux/files/home"+s}let r=e.split("/"),n=localStorage.getItem("Path_ProjectRoot"),i,a;return n&&e.startsWith(n+"/")?(i=n.slice(1).replace(/\//g,"%2F"),a=e.slice(n.length+1)):n&&e===n?(i=n.slice(1).replace(/\//g,"%2F"),a=""):(i=((o=n==null?void 0:n.slice(1))==null?void 0:o.replace(/\//g,"%2F"))||r[1],a=r.slice(1).join("/")),`content://com.android.externalstorage.documents/tree/primary:${i}::primary:${a}`}var Sm={dirname:xm,basename:_m,join:zs,split:Em,resolve:km,normalize:fa,uriToPath:Tm,pathToUri:Cm},Z=Sm;function Am(t,e){return t.status!==e.status?!1:"dir"in t&&"dir"in e?t.dir===e.dir:!0}var nr=class nr{constructor(){this.onFolderChange=()=>{this.refresh()};this.editorManagerWired=!1;this.destroyed=!1;this.wireAttempts=0;this.refreshToken=0;this.store=new Ke({status:"loading"}),this.refresh(),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("add-folder",this.onFolderChange),editorManager.on("remove-folder",this.onFolderChange),editorManager.on("update-folder",this.onFolderChange),this.editorManagerWired=!0}catch(e){if(this.wireAttempts++,this.wireAttempts>=nr.MAX_WIRE_ATTEMPTS){console.error(`[RepoWatcher] desistindo de wirar editorManager ap\xF3s ${this.wireAttempts} tentativas:`,e);return}let r=Math.min(10*2**(this.wireAttempts-1),nr.MAX_WIRE_DELAY_MS);console.error(`[RepoWatcher] editorManager indispon\xEDvel no construtor, tentando de novo em ${r}ms:`,e),setTimeout(()=>this.wireEditorManagerEvents(),r)}}setIfChanged(e){Am(this.store.get(),e)||this.store.set(e)}async refresh(){let e=++this.refreshToken,r=this.store.get(),n=window.addedFolder;if(!n||n.length===0){this.setIfChanged({status:"no-folder"});return}if(n.length>1){this.setIfChanged({status:"multiple-folders"});return}let i=n[0].url;if(!i||i.length===0||i.length>200){console.warn("Invalid directory path:",i),this.setIfChanged({status:"no-folder"});return}let a;try{a=Z.uriToPath(i)}catch(o){console.error("[RepoWatcher] falha ao converter folderUrl em path:",i,o),this.setIfChanged({status:"no-folder"});return}if(!(r.status==="ready"&&r.dir===a)){try{localStorage.setItem("Path_ProjectRoot",a);let o=localStorage.getItem("Path_ProjectRoot");if(o!==a){console.error(`[RepoWatcher] Path_ProjectRoot N\xC3O foi persistido corretamente! Tentei salvar "${a}" mas localStorage.getItem() devolveu "${o}". localStorage pode estar bloqueado/indispon\xEDvel neste WebView. Abortando refresh pra evitar SecurityException no pr\xF3ximo git call.`),this.setIfChanged({status:"not-a-repo",dir:a});return}else console.log(`[RepoWatcher] folderUrl="${i}" -> dir="${a}" (Path_ProjectRoot salvo e confirmado)`)}catch(o){console.error(`[RepoWatcher] localStorage.setItem('Path_ProjectRoot', "${a}") lan\xE7ou erro:`,o),this.setIfChanged({status:"not-a-repo",dir:a});return}try{let o=await this.checkIsGitRepo(i);if(e!==this.refreshToken)return;this.setIfChanged(o?{status:"ready",dir:a}:{status:"not-a-repo",dir:a})}catch(o){if(console.error("Error checking repo status:",o),e!==this.refreshToken)return;this.setIfChanged({status:"no-folder"})}}}async checkIsGitRepo(e){try{let n=await acode.require("fs")(e);return(await Promise.race([n.lsDir(),new Promise((a,o)=>setTimeout(()=>o(new Error(`Tempo esgotado ao listar "${e}" (15s)`)),15e3))])).some(a=>a.name===".git"&&a.isDirectory)}catch(r){return typeof r=="string"&&(r.includes("Permission Denial")||r.includes("SecurityException"))?(console.warn("Permission denied accessing:",e),!1):(console.error("Error checking .git folder:",r),!1)}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}refreshNow(){return this.refresh()}destroy(){if(this.destroyed=!0,!!this.editorManagerWired)try{editorManager.off("add-folder",this.onFolderChange),editorManager.off("remove-folder",this.onFolderChange),editorManager.off("update-folder",this.onFolderChange)}catch(e){console.warn("[RepoWatcher] erro ao desregistrar editorManager:",e)}}};nr.MAX_WIRE_ATTEMPTS=10,nr.MAX_WIRE_DELAY_MS=2e3;var On=nr;var Pn=class{constructor(e,r=2500){this.repo=e;this.intervalMs=r;this.timer=null;this.lastRaw=null;this.inFlight=!1;this.store=new Ke(null)}start(){this.timer||(this.tick(),this.timer=setInterval(()=>{this.tick()},this.intervalMs))}stop(){this.timer&&(clearInterval(this.timer),this.timer=null)}async tick(){if(!this.inFlight){this.inFlight=!0;try{let e=await this.repo.readHeadRaw();e!==this.lastRaw&&(this.lastRaw=e,this.store.set(e))}finally{this.inFlight=!1}}}destroy(){this.stop()}};function ha(){let t=editorManager.activeFile;return t?{uri:t.uri,filename:t.filename,location:t.location}:null}var Nn=class{constructor(){this.onSwitchFile=()=>{this.store.set(ha())};this.editorManagerWired=!1;this.destroyed=!1;let e=null;try{e=ha()}catch(r){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor:",r)}this.store=new Ke(e),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("switch-file",this.onSwitchFile),editorManager.on("remove-file",this.onSwitchFile),this.editorManagerWired=!0,this.store.set(ha())}catch(e){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor, tentando de novo:",e),setTimeout(()=>this.wireEditorManagerEvents(),0)}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}destroy(){this.destroyed=!0,this.editorManagerWired&&(editorManager.off("switch-file",this.onSwitchFile),editorManager.off("remove-file",this.onSwitchFile))}};var hs=lt(Cd(),1),uh=lt(Rd(),1),_n=lt(Pd(),1),fh=lt(Bd(),1),ji=lt(_f(),1),un=lt(Tf(),1),hh=lt(Bf(),1),ph=lt(Df(),1),z=class t extends Error{constructor(e){super(e),this.caller=""}toJSON(){return{code:this.code,data:this.data,caller:this.caller,message:this.message,stack:this.stack}}fromJSON(e){let r=new t(e.message);return r.code=e.code,r.data=e.data,r.caller=e.caller,r.stack=e.stack,r}get isIsomorphicGitError(){return!0}},bi=class t extends z{constructor(e){super(`Modifying the index is not possible because you have unmerged files: ${e.toString}. Fix them up in the work tree, and then use 'git add/rm as appropriate to mark resolution and make a commit.`),this.code=this.name=t.code,this.data={filepaths:e}}};bi.code="UnmergedPathsError";var U=class t extends z{constructor(e){super(`An internal error caused this command to fail.

If you're using an application that depends on isomorphic-git, please report this error to that application's developers.

If you're a developer and you believe this is a bug in isomorphic-git, please file an issue at https://github.com/isomorphic-git/isomorphic-git/issues with a minimal reproduction, version and environment details, and this error message: ${e}`),this.code=this.name=t.code,this.data={message:e}}};U.code="InternalError";var Ar=class t extends z{constructor(e){super(`The filepath "${e}" contains unsafe character sequences`),this.code=this.name=t.code,this.data={filepath:e}}};Ar.code="UnsafeFilepathError";var je=class{constructor(e){this.buffer=e,this._start=0}eof(){return this._start>=this.buffer.length}tell(){return this._start}seek(e){this._start=e}slice(e){let r=this.buffer.slice(this._start,this._start+e);return this._start+=e,r}toString(e,r){let n=this.buffer.toString(e,this._start,this._start+r);return this._start+=r,n}write(e,r,n){let i=this.buffer.write(e,this._start,r,n);return this._start+=r,i}copy(e,r,n){let i=e.copy(this.buffer,this._start,r,n);return this._start+=i,i}readUInt8(){let e=this.buffer.readUInt8(this._start);return this._start+=1,e}writeUInt8(e){let r=this.buffer.writeUInt8(e,this._start);return this._start+=1,r}readUInt16BE(){let e=this.buffer.readUInt16BE(this._start);return this._start+=2,e}writeUInt16BE(e){let r=this.buffer.writeUInt16BE(e,this._start);return this._start+=2,r}readUInt32BE(){let e=this.buffer.readUInt32BE(this._start);return this._start+=4,e}writeUInt32BE(e){let r=this.buffer.writeUInt32BE(e,this._start);return this._start+=4,r}};function qi(t,e){return-(t<e)||+(t>e)}function mh(t,e){return qi(t.path,e.path)}function gh(t){let e=t>0?t>>12:0;e!==4&&e!==8&&e!==10&&e!==14&&(e=8);let r=t&511;return r&73?r=493:r=420,e!==8&&(r=0),(e<<12)+r}var ot=2**32;function Hf(t,e,r,n){if(t!==void 0&&e!==void 0)return[t,e];r===void 0&&(r=n.valueOf());let i=Math.floor(r/1e3),a=(r-i*1e3)*1e6;return[i,a]}function Ir(t){let[e,r]=Hf(t.ctimeSeconds,t.ctimeNanoseconds,t.ctimeMs,t.ctime),[n,i]=Hf(t.mtimeSeconds,t.mtimeNanoseconds,t.mtimeMs,t.mtime);return{ctimeSeconds:e%ot,ctimeNanoseconds:r%ot,mtimeSeconds:n%ot,mtimeNanoseconds:i%ot,dev:t.dev%ot,ino:t.ino%ot,mode:gh(t.mode%ot),uid:t.uid%ot,gid:t.gid%ot,size:t.size>-1?t.size%ot:0}}function gb(t){let e="";for(let r of new Uint8Array(t))r<16&&(e+="0"),e+=r.toString(16);return e}var Mo=null;async function wt(t){return Mo===null&&(Mo=await yb()),Mo?wh(t):wb(t)}function wb(t){return new hs.default().update(t).digest("hex")}async function wh(t){let e=await crypto.subtle.digest("SHA-1",t);return gb(e)}async function yb(){try{return await wh(new Uint8Array([]))==="da39a3ee5e6b4b0d3255bfef95601890afd80709"}catch{}return!1}function bb(t){return{assumeValid:!!(t&32768),extended:!!(t&16384),stage:(t&12288)>>12,nameLength:t&4095}}function vb(t){let e=t.flags;return e.extended=!1,e.nameLength=Math.min(Buffer.from(t.path).length,4095),(e.assumeValid?32768:0)+(e.extended?16384:0)+((e.stage&3)<<12)+(e.nameLength&4095)}var Zo=class t{constructor(e,r){this._dirty=!1,this._unmergedPaths=r||new Set,this._entries=e||new Map}_addEntry(e){if(e.flags.stage===0)e.stages=[e],this._entries.set(e.path,e),this._unmergedPaths.delete(e.path);else{let r=this._entries.get(e.path);r||(this._entries.set(e.path,e),r=e),r.stages[e.flags.stage]=e,this._unmergedPaths.add(e.path)}}static async from(e){if(Buffer.isBuffer(e))return t.fromBuffer(e);if(e===null)return new t(null);throw new U("invalid type passed to GitIndex.from")}static async fromBuffer(e){if(e.length===0)throw new U("Index file is empty (.git/index)");let r=new t,n=new je(e),i=n.toString("utf8",4);if(i!=="DIRC")throw new U(`Invalid dircache magic file number: ${i}`);let a=await wt(e.slice(0,-20)),o=e.slice(-20).toString("hex");if(o!==a)throw new U(`Invalid checksum in GitIndex buffer: expected ${o} but saw ${a}`);let s=n.readUInt32BE();if(s!==2)throw new U(`Unsupported dircache version: ${s}`);let l=n.readUInt32BE(),c=0;for(;!n.eof()&&c<l;){let d={};d.ctimeSeconds=n.readUInt32BE(),d.ctimeNanoseconds=n.readUInt32BE(),d.mtimeSeconds=n.readUInt32BE(),d.mtimeNanoseconds=n.readUInt32BE(),d.dev=n.readUInt32BE(),d.ino=n.readUInt32BE(),d.mode=n.readUInt32BE(),d.uid=n.readUInt32BE(),d.gid=n.readUInt32BE(),d.size=n.readUInt32BE(),d.oid=n.slice(20).toString("hex");let u=n.readUInt16BE();d.flags=bb(u);let f=e.indexOf(0,n.tell()+1)-n.tell();if(f<1)throw new U(`Got a path length of: ${f}`);if(d.path=n.toString("utf8",f),d.path.includes("..\\")||d.path.includes("../"))throw new Ar(d.path);let h=8-(n.tell()-12)%8;for(h===0&&(h=8);h--;){let p=n.readUInt8();if(p!==0)throw new U(`Expected 1-8 null characters but got '${p}' after ${d.path}`);if(n.eof())throw new U("Unexpected end of file")}d.stages=[],r._addEntry(d),c++}return r}get unmergedPaths(){return[...this._unmergedPaths]}get entries(){return[...this._entries.values()].sort(mh)}get entriesMap(){return this._entries}get entriesFlat(){return[...this.entries].flatMap(e=>e.stages.length>1?e.stages.filter(r=>r):e)}*[Symbol.iterator](){for(let e of this.entries)yield e}insert({filepath:e,stats:r,oid:n,stage:i=0}){r||(r={ctimeSeconds:0,ctimeNanoseconds:0,mtimeSeconds:0,mtimeNanoseconds:0,dev:0,ino:0,mode:0,uid:0,gid:0,size:0}),r=Ir(r);let a=Buffer.from(e),o={ctimeSeconds:r.ctimeSeconds,ctimeNanoseconds:r.ctimeNanoseconds,mtimeSeconds:r.mtimeSeconds,mtimeNanoseconds:r.mtimeNanoseconds,dev:r.dev,ino:r.ino,mode:r.mode||33188,uid:r.uid,gid:r.gid,size:r.size,path:e,oid:n,flags:{assumeValid:!1,extended:!1,stage:i,nameLength:a.length<4095?a.length:4095},stages:[]};this._addEntry(o),this._dirty=!0}delete({filepath:e}){if(this._entries.has(e))this._entries.delete(e);else for(let r of this._entries.keys())r.startsWith(e+"/")&&this._entries.delete(r);this._unmergedPaths.has(e)&&this._unmergedPaths.delete(e),this._dirty=!0}clear(){this._entries.clear(),this._dirty=!0}has({filepath:e}){return this._entries.has(e)}render(){return this.entries.map(e=>`${e.mode.toString(8)} ${e.oid}    ${e.path}`).join(`
`)}static async _entryToBuffer(e){let r=Buffer.from(e.path),n=Math.ceil((62+r.length+1)/8)*8,i=Buffer.alloc(n),a=new je(i),o=Ir(e);return a.writeUInt32BE(o.ctimeSeconds),a.writeUInt32BE(o.ctimeNanoseconds),a.writeUInt32BE(o.mtimeSeconds),a.writeUInt32BE(o.mtimeNanoseconds),a.writeUInt32BE(o.dev),a.writeUInt32BE(o.ino),a.writeUInt32BE(o.mode),a.writeUInt32BE(o.uid),a.writeUInt32BE(o.gid),a.writeUInt32BE(o.size),a.write(e.oid,20,"hex"),a.writeUInt16BE(vb(e)),a.write(e.path,r.length,"utf8"),i}async toObject(){let e=Buffer.alloc(12),r=new je(e);r.write("DIRC",4,"utf8"),r.writeUInt32BE(2),r.writeUInt32BE(this.entriesFlat.length);let n=[];for(let s of this.entries)if(n.push(t._entryToBuffer(s)),s.stages.length>1)for(let l of s.stages)l&&l!==s&&n.push(t._entryToBuffer(l));n=await Promise.all(n);let i=Buffer.concat(n),a=Buffer.concat([e,i]),o=await wt(a);return Buffer.concat([a,Buffer.from(o,"hex")])}};function Vo(t,e,r=!0,n=!0){let i=Ir(t),a=Ir(e);return r&&i.mode!==a.mode||i.mtimeSeconds!==a.mtimeSeconds||i.ctimeSeconds!==a.ctimeSeconds||i.uid!==a.uid||i.gid!==a.gid||n&&i.ino!==a.ino||i.size!==a.size}var Lo;function xb(){return Lo===void 0&&(Lo=new uh.default({maxPending:1/0})),Lo}function pe(t,e){return xb().acquire(t,e)}var Do=Symbol("IndexCache");function _b(){return{map:new Map,stats:new Map}}async function Eb(t,e,r){let[n,i]=await Promise.all([t.lstat(e),t.read(e)]),a=await Zo.from(i);r.map.set(e,a),r.stats.set(e,n)}async function kb(t,e,r){let n=r.stats.get(e);if(n===void 0)return!0;if(n===null)return!1;let i=await t.lstat(e);return i===null?!1:Vo(n,i)}var Ae=class{static async acquire({fs:e,gitdir:r,cache:n,allowUnmerged:i=!0},a){n[Do]||(n[Do]=_b());let o=`${r}/index`,s,l=[];return await pe(o,async()=>{let c=n[Do];await kb(e,o,c)&&await Eb(e,o,c);let d=c.map.get(o);if(l=d.unmergedPaths,l.length&&!i)throw new bi(l);if(s=await a(d),d._dirty){let u=await d.toObject();await e.write(o,u),c.stats.set(o,await e.lstat(o)),d._dirty=!1}}),s}};function vi(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e>-1&&(t=t.slice(e+1)),t}function Rr(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e===-1?".":e===0?"/":t.slice(0,e)}function yh(t){let e=new Map,r=function(i){if(!e.has(i)){let a={type:"tree",fullpath:i,basename:vi(i),metadata:{},children:[]};e.set(i,a),a.parent=r(Rr(i)),a.parent&&a.parent!==a&&a.parent.children.push(a)}return e.get(i)},n=function(i,a){if(!e.has(i)){let o={type:"blob",fullpath:i,basename:vi(i),metadata:a,parent:r(Rr(i)),children:[]};o.parent&&o.parent.children.push(o),e.set(i,o)}return e.get(i)};r(".");for(let i of t)n(i.path,i);return e}function Tb(t){switch(t){case 16384:return"tree";case 33188:return"blob";case 33261:return"blob";case 40960:return"blob";case 57344:return"commit"}throw new U(`Unexpected GitTree entry mode: ${t.toString(8)}`)}var Ko=class{constructor({fs:e,gitdir:r,cache:n}){this.treePromise=Ae.acquire({fs:e,gitdir:r,cache:n},async function(a){return yh(a.entries)});let i=this;this.ConstructEntry=class{constructor(o){this._fullpath=o,this._type=!1,this._mode=!1,this._stat=!1,this._oid=!1}async type(){return i.type(this)}async mode(){return i.mode(this)}async stat(){return i.stat(this)}async content(){return i.content(this)}async oid(){return i.oid(this)}}}async readdir(e){let r=e._fullpath,i=(await this.treePromise).get(r);if(!i||i.type==="blob")return null;if(i.type!=="tree")throw new Error(`ENOTDIR: not a directory, scandir '${r}'`);let a=i.children.map(o=>o.fullpath);return a.sort(qi),a}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let n=(await this.treePromise).get(e._fullpath);if(!n)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let i=n.type==="tree"?{}:Ir(n.metadata);e._type=n.type==="tree"?"tree":Tb(i.mode),e._mode=i.mode,n.type==="tree"?e._stat=void 0:e._stat=i}return e._stat}async content(e){}async oid(e){if(e._oid===!1){let n=(await this.treePromise).get(e._fullpath);e._oid=n.metadata.oid}return e._oid}},Wi=Symbol("GitWalkSymbol");function fn(){let t=Object.create(null);return Object.defineProperty(t,Wi,{value:function({fs:e,gitdir:r,cache:n}){return new Ko({fs:e,gitdir:r,cache:n})}}),Object.freeze(t),t}var se=class t extends z{constructor(e){super(`Could not find ${e}.`),this.code=this.name=t.code,this.data={what:e}}};se.code="NotFoundError";var qe=class t extends z{constructor(e,r,n,i){super(`Object ${e} ${i?`at ${i}`:""}was anticipated to be a ${n} but it is a ${r}.`),this.code=this.name=t.code,this.data={oid:e,actual:r,expected:n,filepath:i}}};qe.code="ObjectTypeError";var Vt=class t extends z{constructor(e){super(`Expected a 40-char hex object id but saw "${e}".`),this.code=this.name=t.code,this.data={value:e}}};Vt.code="InvalidOidError";var st=class t extends z{constructor(e,r){super(`"${e}" would be an invalid git reference. (Hint: a valid alternative would be "${r}".)`),this.code=this.name=t.code,this.data={ref:e,suggestion:r}}};st.code="InvalidRefNameError";var xi=class t extends z{constructor(e){super(`Could not find a fetch refspec for remote "${e}". Make sure the config file has an entry like the following:
[remote "${e}"]
	fetch = +refs/heads/*:refs/remotes/origin/*
`),this.code=this.name=t.code,this.data={remote:e}}};xi.code="NoRefspecError";var _i=class t{constructor(e){if(this.refs=new Map,this.parsedConfig=[],e){let r=null;this.parsedConfig=e.trim().split(`
`).map(n=>{if(/^\s*#/.test(n))return{line:n,comment:!0};let i=n.indexOf(" ");if(n.startsWith("^")){let a=n.slice(1);return this.refs.set(r+"^{}",a),{line:n,ref:r,peeled:a}}else{let a=n.slice(0,i);return r=n.slice(i+1),this.refs.set(r,a),{line:n,ref:r,oid:a}}})}return this}static from(e){return new t(e)}delete(e){this.parsedConfig=this.parsedConfig.filter(r=>r.ref!==e),this.refs.delete(e)}toString(){return this.parsedConfig.map(({line:e})=>e).join(`
`)+`
`}},Ei=class t{constructor({remotePath:e,localPath:r,force:n,matchPrefix:i}){Object.assign(this,{remotePath:e,localPath:r,force:n,matchPrefix:i})}static from(e){let[r,n,i,a,o]=e.match(/^(\+?)(.*?)(\*?):(.*?)(\*?)$/).slice(1),s=r==="+",l=i==="*";if(l!==(o==="*"))throw new U("Invalid refspec");return new t({remotePath:n,localPath:a,force:s,matchPrefix:l})}translate(e){if(this.matchPrefix){if(e.startsWith(this.remotePath))return this.localPath+e.replace(this.remotePath,"")}else if(e===this.remotePath)return this.localPath;return null}reverseTranslate(e){if(this.matchPrefix){if(e.startsWith(this.localPath))return this.remotePath+e.replace(this.localPath,"")}else if(e===this.localPath)return this.remotePath;return null}},Yo=class t{constructor(e=[]){this.rules=e}static from(e){let r=[];for(let n of e)r.push(Ei.from(n));return new t(r)}add(e){let r=Ei.from(e);this.rules.push(r)}translate(e){let r=[];for(let n of this.rules)for(let i of e){let a=n.translate(i);a&&r.push([i,a])}return r}translateOne(e){let r=null;for(let n of this.rules){let i=n.translate(e);i&&(r=i)}return r}localNamespaces(){return this.rules.filter(e=>e.matchPrefix).map(e=>e.localPath.replace(/\/$/,""))}};function Cb(t,e){let r=t.replace(/\^\{\}$/,""),n=e.replace(/\^\{\}$/,""),i=-(r<n)||+(r>n);return i===0?t.endsWith("^{}")?1:-1:i}var Sb=/(^|[/.])([/.]|$)|^@$|@{|[\x00-\x20\x7f~^:?*[\\]|\.lock(\/|$)/;function Zi(t,e){if(typeof t!="string")throw new TypeError("Reference name must be a string");return!Sb.test(t)&&(!!e||t.includes("/"))}function Ab(t,e){let r="",n=0,i=-1,a=0,o="\0";for(let s=0;s<=t.length;++s){if(s<t.length)o=t[s];else{if(o==="/")break;o="/"}if(o==="/"){if(!(i===s-1||a===1))if(a===2){if(r.length<2||n!==2||r.at(-1)!=="."||r.at(-2)!=="."){if(r.length>2){let l=r.lastIndexOf("/");l===-1?(r="",n=0):(r=r.slice(0,l),n=r.length-1-r.lastIndexOf("/")),i=s,a=0;continue}else if(r.length!==0){r="",n=0,i=s,a=0;continue}}e&&(r+=r.length>0?"/..":"..",n=2)}else r.length>0?r+="/"+t.slice(i+1,s):r=t.slice(i+1,s),n=s-i-1;i=s,a=0}else o==="."&&a!==-1?++a:a=-1}return r}function Ib(t){return t.length>=2&&/^[a-zA-Z]:/.test(t)?t.slice(0,2):null}function Rb(t){if(!t.length)return".";t=t.replace(/\\/g,"/");let e=Ib(t),r=t[0]==="/"||e!==null&&t[2]==="/",n=t.at(-1)==="/",i=e?t.slice(2):t,a=Ab(i,!r);if(!a.length){let o=e?r?e+"/":e:r?"/":".";return n&&!r?o+"/":o}return n&&(a+="/"),e?r?`${e}/${a}`:`${e}${a}`:r?`/${a}`:a}function M(...t){if(t.length===0)return".";let e;for(let r=0;r<t.length;++r){let n=t[r].replace(/\\/g,"/");n.length!==0&&(/^[a-zA-Z]:\//.test(n)||e===void 0?e=n:e+="/"+n)}return e===void 0?".":Rb(e)}var Ob=t=>{if(typeof t=="number")return t;t=t.toLowerCase();let e=parseInt(t);return t.endsWith("k")&&(e*=1024),t.endsWith("m")&&(e*=1024*1024),t.endsWith("g")&&(e*=1024*1024*1024),e},ln=t=>{if(typeof t=="boolean")return t;if(t=t.trim().toLowerCase(),t==="true"||t==="yes"||t==="on")return!0;if(t==="false"||t==="no"||t==="off")return!1;throw Error(`Expected 'true', 'false', 'yes', 'no', 'on', or 'off', but got ${t}`)},Uf={core:{filemode:ln,bare:ln,logallrefupdates:ln,symlinks:ln,ignorecase:ln,bigFileThreshold:Ob}},Pb=/^\[([A-Za-z0-9-.]+)(?: "(.*)")?\]$/,Nb=/^[A-Za-z0-9-.]+$/,Bb=/^([A-Za-z][A-Za-z-]*)(?: *= *(.*))?$/,$b=/^[A-Za-z][A-Za-z-]*$/,Fb=/^(.*?)( *[#;].*)$/,Mb=t=>{let e=Pb.exec(t);if(e!=null){let[r,n]=e.slice(1);return[r,n]}return null},Lb=t=>{let e=Bb.exec(t);if(e!=null){let[r,n="true"]=e.slice(1),i=Db(n),a=Hb(i);return[r,a]}return null},Db=t=>{let e=Fb.exec(t);if(e==null)return t;let[r,n]=e.slice(1);return Gf(r)&&Gf(n)?`${r}${n}`:r},Gf=t=>(t.match(/(?:^|[^\\])"/g)||[]).length%2!==0,Hb=t=>t.split("").reduce((e,r,n,i)=>{let a=r==='"'&&i[n-1]!=="\\",o=r==="\\"&&i[n+1]==='"';return a||o?e:e+r},""),zf=t=>t!=null?t.toLowerCase():null,Xo=(t,e,r)=>[zf(t),e,zf(r)].filter(n=>n!=null).join("."),jf=t=>{let e=t.split("."),r=e.shift(),n=e.pop(),i=e.length?e.join("."):void 0;return{section:r,subsection:i,name:n,path:Xo(r,i,n),sectionPath:Xo(r,i,null),isSection:!!r}},Ub=(t,e)=>t.reduce((r,n,i)=>e(n)?i:r,-1),Jo=class t{constructor(e){let r=null,n=null;this.parsedConfig=e?e.split(`
`).map(i=>{let a=null,o=null,s=i.trim(),l=Mb(s),c=l!=null;if(c)[r,n]=l;else{let u=Lb(s);u!=null&&([a,o]=u)}let d=Xo(r,n,a);return{line:i,isSection:c,section:r,subsection:n,name:a,value:o,path:d}}):[]}static from(e){return new t(e)}async get(e,r=!1){let n=jf(e).path,i=this.parsedConfig.filter(a=>a.path===n).map(({section:a,name:o,value:s})=>{let l=Uf[a]&&Uf[a][o];return l?l(s):s});return r?i:i.pop()}async getall(e){return this.get(e,!0)}async getSubsections(e){return this.parsedConfig.filter(r=>r.isSection&&r.section===e).map(r=>r.subsection)}async deleteSection(e,r){this.parsedConfig=this.parsedConfig.filter(n=>!(n.section===e&&n.subsection===r))}async append(e,r){return this.set(e,r,!0)}async set(e,r,n=!1){let{section:i,subsection:a,name:o,path:s,sectionPath:l,isSection:c}=jf(e),d=Ub(this.parsedConfig,u=>u.path===s);if(r==null)d!==-1&&this.parsedConfig.splice(d,1);else if(d!==-1){let u=this.parsedConfig[d],f=Object.assign({},u,{name:o,value:r,modified:!0});n?this.parsedConfig.splice(d+1,0,f):this.parsedConfig[d]=f}else{let u=this.parsedConfig.findIndex(h=>h.path===l),f={section:i,subsection:a,name:o,value:r,modified:!0,path:s};if(Nb.test(i)&&$b.test(o))if(u>=0)this.parsedConfig.splice(u+1,0,f);else{let h={isSection:c,section:i,subsection:a,modified:!0,path:l};this.parsedConfig.push(h,f)}}}toString(){return this.parsedConfig.map(({line:e,section:r,subsection:n,name:i,value:a,modified:o=!1})=>o?i!=null&&a!=null?typeof a=="string"&&/[#;]/.test(a)?`	${i} = "${a}"`:`	${i} = ${a}`:n!=null?`[${r} "${n}"]`:`[${r}]`:e).join(`
`)}},ce=class{static async get({fs:e,gitdir:r}){let n=await e.read(`${r}/config`,{encoding:"utf8"});return Jo.from(n)}static async save({fs:e,gitdir:r,config:n}){await e.write(`${r}/config`,n.toString(),{encoding:"utf8"})}},dn=t=>[`${t}`,`refs/${t}`,`refs/tags/${t}`,`refs/heads/${t}`,`refs/remotes/${t}`,`refs/remotes/${t}/HEAD`],Qo=["config","description","index","shallow","commondir"];function qt(t){if(Qo.includes(t))throw new st(t,`refs/heads/${t}`);if(!Zi(t,!0))throw new st(t,_n.default.clean(t))}var L=class t{static async updateRemoteRefs({fs:e,gitdir:r,remote:n,refs:i,symrefs:a,tags:o,refspecs:s=void 0,prune:l=!1,pruneTags:c=!1}){for(let w of i.values())if(!w.match(/[0-9a-f]{40}/))throw new Vt(w);let d=await ce.get({fs:e,gitdir:r});if(!s){if(s=await d.getall(`remote.${n}.fetch`),s.length===0)throw new xi(n);s.unshift(`+HEAD:refs/remotes/${n}/HEAD`)}let u=Yo.from(s),f=new Map,h=u.translate([...i.keys()]),p=[];for(let[w,_]of u.translate([...a.keys()])){let S=u.translateOne(a.get(w));S&&(qt(S),p.push([_,`ref: ${S}`]))}let m=o?[...i.keys()].filter(w=>w.startsWith("refs/tags")&&!w.endsWith("^{}")):[];for(let[,w]of h)qt(w);for(let[w]of p)qt(w);if(m.forEach(qt),c){let w=await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"});await t.deleteRefs({fs:e,gitdir:r,refs:w.map(_=>`refs/tags/${_}`)})}for(let w of m)if(!await t.exists({fs:e,gitdir:r,ref:w})){let _=i.get(w);f.set(w,_)}for(let[w,_]of h){let S=i.get(w);f.set(_,S)}for(let[w,_]of p)f.set(w,_);let x=[];if(l){for(let w of u.localNamespaces()){let _=(await t.listRefs({fs:e,gitdir:r,filepath:w})).map(S=>`${w}/${S}`);for(let S of _)f.has(S)||x.push(S)}x.length>0&&await t.deleteRefs({fs:e,gitdir:r,refs:x})}for(let[w,_]of f)await pe(w,async()=>e.write(M(r,w),`${_.trim()}
`,"utf8"));return{pruned:x}}static async writeRef({fs:e,gitdir:r,ref:n,value:i}){if(qt(n),!i.match(/[0-9a-f]{40}/))throw new Vt(i);await pe(n,async()=>e.write(M(r,n),`${i.trim()}
`,"utf8"))}static async writeSymbolicRef({fs:e,gitdir:r,ref:n,value:i}){qt(n),await pe(n,async()=>e.write(M(r,n),`ref: ${i.trim()}
`,"utf8"))}static async deleteRef({fs:e,gitdir:r,ref:n}){return t.deleteRefs({fs:e,gitdir:r,refs:[n]})}static async deleteRefs({fs:e,gitdir:r,refs:n}){n.forEach(qt),await Promise.all(n.map(s=>e.rm(M(r,s))));let i=await pe("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"})),a=_i.from(i),o=a.refs.size;for(let s of n)a.refs.has(s)&&a.delete(s);a.refs.size<o&&(i=a.toString(),await pe("packed-refs",async()=>e.write(`${r}/packed-refs`,i,{encoding:"utf8"})))}static async resolve({fs:e,gitdir:r,ref:n,depth:i=void 0,visited:a=new Set}){if(i!==void 0&&(i--,i===-1))return n;if(n.startsWith("ref: "))return n=n.slice(5),t.resolve({fs:e,gitdir:r,ref:n,depth:i,visited:a});if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let o=await t.packedRefs({fs:e,gitdir:r}),s=dn(n).filter(l=>!Qo.includes(l));for(let l of s){let c=await pe(l,async()=>await e.read(`${r}/${l}`,{encoding:"utf8"})||o.get(l));if(c){if(a.has(l))throw new U(`Circular reference detected while resolving ref "${l}"`);return a.add(l),t.resolve({fs:e,gitdir:r,ref:c.trim(),depth:i,visited:a})}}throw new se(n)}static async isUnbornBranch({fs:e,gitdir:r,ref:n}){let i;try{i=await t.resolve({fs:e,gitdir:r,ref:"HEAD",depth:2})}catch{return!1}return i.startsWith("refs/heads/")?n==="HEAD"||dn(n).includes(i):!1}static async exists({fs:e,gitdir:r,ref:n}){try{return await t.expand({fs:e,gitdir:r,ref:n}),!0}catch{return!1}}static async expand({fs:e,gitdir:r,ref:n}){if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let i=await t.packedRefs({fs:e,gitdir:r}),a=dn(n).filter(o=>!Qo.includes(o));for(let o of a)if(await pe(o,async()=>e.exists(`${r}/${o}`))||i.has(o))return o;throw new se(n)}static async expandAgainstMap({ref:e,map:r}){let n=dn(e);for(let i of n)if(await r.has(i))return i;throw new se(e)}static resolveAgainstMap({ref:e,fullref:r=e,depth:n=void 0,map:i}){if(n!==void 0&&(n--,n===-1))return{fullref:r,oid:e};if(e.startsWith("ref: "))return e=e.slice(5),t.resolveAgainstMap({ref:e,fullref:r,depth:n,map:i});if(e.length===40&&/[0-9a-f]{40}/.test(e))return{fullref:r,oid:e};let a=dn(e);for(let o of a){let s=i.get(o);if(s)return t.resolveAgainstMap({ref:s.trim(),fullref:o,depth:n,map:i})}throw new se(e)}static async packedRefs({fs:e,gitdir:r}){let n=await pe("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"}));return _i.from(n).refs}static async listRefs({fs:e,gitdir:r,filepath:n}){let i=t.packedRefs({fs:e,gitdir:r}),a=null;try{a=await e.readdirDeep(`${r}/${n}`),a=a.map(o=>o.replace(`${r}/${n}/`,""))}catch{a=[]}for(let o of(await i).keys())o.startsWith(n)&&(o=o.replace(n+"/",""),a.includes(o)||a.push(o));return a.sort(Cb),a}static async listBranches({fs:e,gitdir:r,remote:n}){return n?t.listRefs({fs:e,gitdir:r,filepath:`refs/remotes/${n}`}):t.listRefs({fs:e,gitdir:r,filepath:"refs/heads"})}static async listTags({fs:e,gitdir:r}){return(await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"})).filter(i=>!i.endsWith("^{}"))}};function Gb(t,e){return qi(qf(t),qf(e))}function qf(t){return t.mode==="040000"?t.path+"/":t.path}function bh(t){switch(t){case"040000":return"tree";case"100644":return"blob";case"100755":return"blob";case"120000":return"blob";case"160000":return"commit"}throw new U(`Unexpected GitTree entry mode: ${t}`)}function zb(t){let e=[],r=0;for(;r<t.length;){let n=t.indexOf(32,r);if(n===-1)throw new U(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next space character.`);let i=t.indexOf(0,r);if(i===-1)throw new U(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next null character.`);let a=t.slice(r,n).toString("utf8");a==="40000"&&(a="040000");let o=bh(a),s=t.slice(n+1,i).toString("utf8"),l=s.replace(/[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/g,""),d=l.split(":")[0].toLowerCase().replace(/[. ]+$/,"");if(s.includes("\\")||s.includes("/")||l==="."||l===".."||d===".git"||/^\.?git~[1-9]$/.test(d))throw new Ar(s);let u=t.slice(i+1,i+21).toString("hex");r=i+21,e.push({mode:a,path:s,oid:u,type:o})}return e}function jb(t){if(typeof t=="number"&&(t=t.toString(8)),t.match(/^0?4.*/))return"040000";if(t.match(/^1006.*/))return"100644";if(t.match(/^1007.*/))return"100755";if(t.match(/^120.*/))return"120000";if(t.match(/^160.*/))return"160000";throw new U(`Could not understand file mode: ${t}`)}function qb(t){return!t.oid&&t.sha&&(t.oid=t.sha),t.mode=jb(t.mode),t.type||(t.type=bh(t.mode)),t}var We=class t{constructor(e){if(Buffer.isBuffer(e))this._entries=zb(e);else if(Array.isArray(e))this._entries=e.map(qb);else throw new U("invalid type passed to GitTree constructor");this._entries.sort(mh)}static from(e){return new t(e)}render(){return this._entries.map(e=>`${e.mode} ${e.type} ${e.oid}    ${e.path}`).join(`
`)}toObject(){let e=[...this._entries];return e.sort(Gb),Buffer.concat(e.map(r=>{let n=Buffer.from(r.mode.replace(/^0/,"")),i=Buffer.from(" "),a=Buffer.from(r.path,"utf8"),o=Buffer.from([0]),s=Buffer.from(r.oid,"hex");return Buffer.concat([n,i,a,o,s])}))}entries(){return this._entries}*[Symbol.iterator](){for(let e of this._entries)yield e}},Kt=class{static wrap({type:e,object:r}){let n=`${e} ${r.length}\0`,i=n.length,a=i+r.length,o=new Uint8Array(a);for(let s=0;s<i;s++)o[s]=n.charCodeAt(s);return o.set(r,i),o}static unwrap(e){let r=e.indexOf(32),n=e.indexOf(0),i=e.slice(0,r).toString("utf8"),a=e.slice(r+1,n).toString("utf8"),o=e.length-(n+1);if(parseInt(a)!==o)throw new U(`Length mismatch: expected ${a} bytes but got ${o} instead.`);return{type:i,object:Buffer.from(e.slice(n+1))}}};async function vh({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`,i=await t.read(`${e}/${n}`);return i?{object:i,format:"deflated",source:n}:null}function Wb(t,e){let r=new je(t),n=Wf(r);if(n!==e.byteLength)throw new U(`applyDelta expected source buffer to be ${n} bytes but the provided buffer was ${e.length} bytes`);let i=Wf(r),a,o=Vf(r,e);if(o.byteLength===i)a=o;else{let s=[o],l=o.byteLength;for(;!r.eof();){let c=Vf(r,e);s.push(c),l+=c.byteLength}if(i!==l)throw new U(`applyDelta expected target buffer to be ${i} bytes but the resulting buffer was ${l} bytes`);a=Buffer.concat(s,i)}return a}function Wf(t){let e=0,r=0,n=null;do n=t.readUInt8(),e|=(n&127)<<r,r+=7;while(n&128);return e}function Zf(t,e,r){let n=0,i=0;for(;r--;)e&1&&(n|=t.readUInt8()<<i),e>>=1,i+=8;return n}function Vf(t,e){let r=t.readUInt8(),n=128,i=15,a=112;if(r&n){let o=Zf(t,r&i,4),s=Zf(t,(r&a)>>4,3);return s===0&&(s=65536),e.slice(o,o+s)}else return t.slice(r)}function Zb(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function xh(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:Zb(t)}var ki=class{constructor(e){if(typeof Buffer>"u")throw new Error("Missing Buffer dependency");this.stream=xh(e),this.buffer=null,this.cursor=0,this.undoCursor=0,this.started=!1,this._ended=!1,this._discardedBytes=0}eof(){return this._ended&&this.cursor===this.buffer.length}tell(){return this._discardedBytes+this.cursor}async byte(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(1),this.buffer[this.undoCursor]}async chunk(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(this.buffer.length),this.buffer.slice(this.undoCursor,this.cursor)}async read(e){if(!this.eof())return this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e),this.buffer.slice(this.undoCursor,this.cursor)}async skip(e){this.eof()||(this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e))}async undo(){this.cursor=this.undoCursor}async _next(){this.started=!0;let{done:e,value:r}=await this.stream.next();return e&&(this._ended=!0,!r)?Buffer.alloc(0):(r&&(r=Buffer.from(r)),r)}_trim(){this.buffer=this.buffer.slice(this.undoCursor),this.cursor-=this.undoCursor,this._discardedBytes+=this.undoCursor,this.undoCursor=0}_moveCursor(e){this.undoCursor=this.cursor,this.cursor+=e,this.cursor>this.buffer.length&&(this.cursor=this.buffer.length)}async _accumulate(e){if(this._ended)return;let r=[this.buffer];for(;this.cursor+e>Vb(r);){let n=await this._next();if(this._ended)break;r.push(n)}this.buffer=Buffer.concat(r)}async _loadnext(){this._discardedBytes+=this.buffer.length,this.undoCursor=0,this.cursor=0,this.buffer=await this._next()}async _init(){this.buffer=await this._next()}};function Vb(t){return t.reduce((e,r)=>e+r.length,0)}async function Kb(t,e){let r=new ki(t),n=await r.read(4);if(n=n.toString("utf8"),n!=="PACK")throw new U(`Invalid PACK header '${n}'`);let i=await r.read(4);if(i=i.readUInt32BE(0),i!==2)throw new U(`Invalid packfile version: ${i}`);let a=await r.read(4);if(a=a.readUInt32BE(0),!(a<1))for(;!r.eof()&&a--;){let o=r.tell(),{type:s,length:l,ofs:c,reference:d}=await Yb(r),u=new ji.default.Inflate;for(;!u.result;){let f=await r.chunk();if(!f)break;if(u.push(f,!1),u.err)throw new U(`Pako error: ${u.msg}`);if(u.result){if(u.result.length!==l)throw new U("Inflated object size is different from that stated in packfile.");await r.undo(),await r.read(f.length-u.strm.avail_in);let h=r.tell();await e({data:u.result,type:s,num:a,offset:o,end:h,reference:d,ofs:c})}}}}async function Yb(t){let e=await t.byte(),r=e>>4&7,n=e&15;if(e&128){let o=4;do e=await t.byte(),n|=(e&127)<<o,o+=7;while(e&128)}let i,a;if(r===6){let o=0;i=0;let s=[];do e=await t.byte(),i|=(e&127)<<o,o+=7,s.push(e);while(e&128);a=Buffer.from(s)}return r===7&&(a=await t.read(20)),{type:r,length:n,ofs:i,reference:a}}var Ho=!1;async function _h(t){return Ho===null&&(Ho=Jb()),Ho?Xb(t):ji.default.inflate(t)}async function Xb(t){let e=new DecompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function Jb(){try{if(new DecompressionStream("deflate"))return!0}catch{}return!1}function Qb(t){let e=[],r=0,n=0;do{r=t.readUInt8();let i=r&127;e.push(i),n=r&128}while(n);return e.reduce((i,a)=>i+1<<7|a,-1)}function ev(t,e){let r=e,n=4,i=null;do i=t.readUInt8(),r|=(i&127)<<n,n+=7;while(i&128);return r}var Ti=class t{constructor(e){Object.assign(this,e),this.offsetCache={}}static async fromIdx({idx:e,getExternalRefDelta:r}){let n=new je(e);if(n.slice(4).toString("hex")!=="ff744f63")return;let a=n.readUInt32BE();if(a!==2)throw new U(`Unable to read version ${a} packfile IDX. (Only version 2 supported)`);if(e.byteLength>2048*1024*1024)throw new U("To keep implementation simple, I haven't implemented the layer 5 feature needed to support packfiles > 2GB in size.");n.seek(n.tell()+1020);let o=n.readUInt32BE(),s=[];for(let d=0;d<o;d++){let u=n.slice(20).toString("hex");s[d]=u}n.seek(n.tell()+4*o);let l=new Map;for(let d=0;d<o;d++)l.set(s[d],n.readUInt32BE());let c=n.slice(20).toString("hex");return new t({hashes:s,crcs:{},offsets:l,packfileSha:c,getExternalRefDelta:r})}static async fromPack({pack:e,getExternalRefDelta:r,onProgress:n}){let i={1:"commit",2:"tree",3:"blob",4:"tag",6:"ofs-delta",7:"ref-delta"},a={},o=e.slice(-20).toString("hex"),s=[],l={},c=new Map,d=null,u=null;await Kb([e],async({data:x,type:w,reference:_,offset:S,num:k})=>{d===null&&(d=k);let E=Math.floor((d-k)*100/d);E!==u&&n&&await n({phase:"Receiving objects",loaded:d-k,total:d}),u=E,w=i[w],["commit","tree","blob","tag"].includes(w)?a[S]={type:w,offset:S}:w==="ofs-delta"?a[S]={type:w,offset:S}:w==="ref-delta"&&(a[S]={type:w,offset:S})});let f=Object.keys(a).map(Number);for(let[x,w]of f.entries()){let _=x+1===f.length?e.byteLength-20:f[x+1],S=a[w],k=fh.default.buf(e.slice(w,_))>>>0;S.end=_,S.crc=k}let h=new t({pack:Promise.resolve(e),packfileSha:o,crcs:l,hashes:s,offsets:c,getExternalRefDelta:r});u=null;let p=0,m=[0,0,0,0,0,0,0,0,0,0,0,0];for(let x in a){x=Number(x);let w=Math.floor(p*100/d);w!==u&&n&&await n({phase:"Resolving deltas",loaded:p,total:d}),p++,u=w;let _=a[x];if(!_.oid)try{h.readDepth=0,h.externalReadDepth=0;let{type:S,object:k}=await h.readSlice({start:x});m[h.readDepth]+=1;let E=await wt(Kt.wrap({type:S,object:k}));_.oid=E,s.push(E),c.set(E,x),l[E]=_.crc}catch{continue}}return s.sort(),h}async toBuffer(){let e=[],r=(c,d)=>{e.push(Buffer.from(c,d))};r("ff744f63","hex"),r("00000002","hex");let n=new je(Buffer.alloc(256*4));for(let c=0;c<256;c++){let d=0;for(let u of this.hashes)parseInt(u.slice(0,2),16)<=c&&d++;n.writeUInt32BE(d)}e.push(n.buffer);for(let c of this.hashes)r(c,"hex");let i=new je(Buffer.alloc(this.hashes.length*4));for(let c of this.hashes)i.writeUInt32BE(this.crcs[c]);e.push(i.buffer);let a=new je(Buffer.alloc(this.hashes.length*4));for(let c of this.hashes)a.writeUInt32BE(this.offsets.get(c));e.push(a.buffer),r(this.packfileSha,"hex");let o=Buffer.concat(e),s=await wt(o),l=Buffer.alloc(20);return l.write(s,"hex"),Buffer.concat([o,l])}async load({pack:e}){this.pack=e}async unload(){this.pack=null}async read({oid:e}){if(!this.offsets.get(e)){if(this.getExternalRefDelta)return this.externalReadDepth++,this.getExternalRefDelta(e);throw new U(`Could not read object ${e} from packfile`)}let r=this.offsets.get(e);return this.readSlice({start:r})}async readSlice({start:e}){if(this.offsetCache[e])return Object.assign({},this.offsetCache[e]);this.readDepth++;let r={16:"commit",32:"tree",48:"blob",64:"tag",96:"ofs_delta",112:"ref_delta"},n=await this.pack;if(!n)throw new U("Could not read packfile data. The packfile may be missing, corrupted, or too large to read into memory.");let i=n.slice(e),a=new je(i),o=a.readUInt8(),s=o&112,l=r[s];if(l===void 0)throw new U("Unrecognized type: 0b"+s.toString(2));let c=o&15,d=c;o&128&&(d=ev(a,c));let f=null,h=null;if(l==="ofs_delta"){let m=Qb(a),x=e-m;({object:f,type:l}=await this.readSlice({start:x}))}if(l==="ref_delta"){let m=a.slice(20).toString("hex");({object:f,type:l}=await this.read({oid:m}))}let p=i.slice(a.tell());if(h=Buffer.from(await _h(p)),h.byteLength!==d)throw new U(`Packfile told us object would have length ${d} but it had length ${h.byteLength}`);return f&&(h=Buffer.from(Wb(h,f))),this.readDepth>3&&(this.offsetCache[e]={type:l,object:h}),{type:l,format:"content",object:h}}},yi=Symbol("PackfileCache");async function tv({fs:t,filename:e,getExternalRefDelta:r,emitter:n,emitterPrefix:i}){let a=await t.read(e);return Ti.fromIdx({idx:a,getExternalRefDelta:r})}function Eh({fs:t,cache:e,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:a}){e[yi]||(e[yi]=new Map);let o=e[yi].get(r);return o||(o=tv({fs:t,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:a}),e[yi].set(r,o)),o}async function rv(t,{start:e=0,end:r=t.length}={}){return wt(t.subarray(e,r))}async function nv({fs:t,cache:e,gitdir:r,oid:n,format:i="content",getExternalRefDelta:a}){let o=await t.readdir(M(r,"objects/pack"));o=o.filter(s=>s.endsWith(".idx"));for(let s of o){let l=`${r}/objects/pack/${s}`,c=await Eh({fs:t,cache:e,filename:l,getExternalRefDelta:a});if(c.error)throw new U(c.error);if(c.offsets.has(n)){let d=l.replace(/idx$/,"pack");c.pack||(c.pack=t.read(d));let u=await c.pack;if(!u)throw c.pack=null,new U(`Could not read packfile at ${d}. The file may be missing, corrupted, or too large to read into memory.`);if(!c._checksumVerified){let h=c.packfileSha,p=u.subarray(-20),m=Array.from(p).map(w=>w.toString(16).padStart(2,"0")).join("");if(m!==h)throw new U(`Packfile trailer mismatch: expected ${h}, got ${m}. The packfile may be corrupted.`);let x=await rv(u,{start:0,end:u.length-20});if(x!==h)throw new U(`Packfile payload corrupted: calculated ${x} but expected ${h}. The packfile may have been tampered with.`);c._checksumVerified=!0}let f=await c.read({oid:n,getExternalRefDelta:a});return f.format="content",f.source=`objects/pack/${s.replace(/idx$/,"pack")}`,f}}return null}async function le({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){if(!["deflated","wrapped","content"].includes(i))throw new U(`invalid requested format "${i}"`);let a=d=>le({fs:t,cache:e,gitdir:r,oid:d}),o;if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904"&&(o={format:"wrapped",object:Buffer.from("tree 0\0")}),o||(o=await vh({fs:t,gitdir:r,oid:n})),!o){if(o=await nv({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:a}),!o)throw new se(n);return o}if(i==="deflated"||(o.format==="deflated"&&(o.object=Buffer.from(await _h(o.object)),o.format="wrapped"),i==="wrapped"))return o;let s=await wt(o.object);if(s!==n)throw new U(`SHA check failed! Expected ${n}, computed ${s}`);let{object:l,type:c}=Kt.unwrap(o.object);return o.type=c,o.object=l,o.format="content",o}var Yt=class t extends z{constructor(e,r,n=!0){super(`Failed to create ${e} at ${r} because it already exists.${n?` (Hint: use 'force: true' parameter to overwrite existing ${e}.)`:""}`),this.code=this.name=t.code,this.data={noun:e,where:r,canForce:n}}};Yt.code="AlreadyExistsError";var es=class t extends z{constructor(e,r,n){super(`Found multiple ${e} matching "${r}" (${n.join(", ")}). Use a longer abbreviation length to disambiguate them.`),this.code=this.name=t.code,this.data={nouns:e,short:r,matches:n}}};es.code="AmbiguousError";var Ci=class t extends z{constructor(e){super(`Your local changes to the following files would be overwritten by checkout: ${e.join(", ")}`),this.code=this.name=t.code,this.data={filepaths:e}}};Ci.code="CheckoutConflictError";var ts=class t extends z{constructor(e,r){super(`Cannot cherry-pick merge commit ${e}. Merge commits have ${r} parents and require specifying which parent to use as the base.`),this.code=this.name=t.code,this.data={oid:e,parentCount:r}}};ts.code="CherryPickMergeCommitError";var rs=class t extends z{constructor(e){super(`Cannot cherry-pick root commit ${e}. Root commits have no parents.`),this.code=this.name=t.code,this.data={oid:e}}};rs.code="CherryPickRootCommitError";var Si=class t extends z{constructor(e,r){super(`Failed to checkout "${e}" because commit ${r} is not available locally. Do a git fetch to make the branch available locally.`),this.code=this.name=t.code,this.data={ref:e,oid:r}}};Si.code="CommitNotFetchedError";var Ai=class t extends z{constructor(){super("Cannot create an empty commit when disallowEmpty is true."),this.code=this.name=t.code,this.data={}}};Ai.code="EmptyCommitError";var Ii=class t extends z{constructor(){super("Empty response from git server."),this.code=this.name=t.code,this.data={}}};Ii.code="EmptyServerResponseError";var Ri=class t extends z{constructor(){super("A simple fast-forward merge was not possible."),this.code=this.name=t.code,this.data={}}};Ri.code="FastForwardError";var Oi=class t extends z{constructor(e,r){super(`One or more branches were not updated: ${e}`),this.code=this.name=t.code,this.data={prettyDetails:e,result:r}}};Oi.code="GitPushError";var hn=class t extends z{constructor(e,r,n){super(`HTTP Error: ${e} ${r}`),this.code=this.name=t.code,this.data={statusCode:e,statusMessage:r,response:n}}};hn.code="HttpError";var pn=class t extends z{constructor(e){let r="invalid filepath";e==="leading-slash"||e==="trailing-slash"?r='"filepath" parameter should not include leading or trailing directory separators because these can cause problems on some platforms.':e==="directory"&&(r='"filepath" should not be a directory.'),super(r),this.code=this.name=t.code,this.data={reason:e}}};pn.code="InvalidFilepathError";var Pi=class t extends z{constructor(e){super(`Maximum search depth of ${e} exceeded.`),this.code=this.name=t.code,this.data={depth:e}}};Pi.code="MaxDepthError";var mn=class t extends z{constructor(){super("Merges with conflicts are not supported yet."),this.code=this.name=t.code,this.data={}}};mn.code="MergeNotSupportedError";var gn=class t extends z{constructor(e,r,n,i){super(`Automatic merge failed with one or more merge conflicts in the following files: ${e.toString()}. Fix conflicts then commit the result.`),this.code=this.name=t.code,this.data={filepaths:e,bothModified:r,deleteByUs:n,deleteByTheirs:i}}};gn.code="MergeConflictError";var St=class t extends z{constructor(e){super(`No name was provided for ${e} in the argument or in the .git/config file.`),this.code=this.name=t.code,this.data={role:e}}};St.code="MissingNameError";var Oe=class t extends z{constructor(e){super(`The function requires a "${e}" parameter but none was provided.`),this.code=this.name=t.code,this.data={parameter:e}}};Oe.code="MissingParameterError";var Or=class t extends z{constructor(e){super('There are multiple errors that were thrown by the method. Please refer to the "errors" property to see more'),this.code=this.name=t.code,this.data={errors:e},this.errors=e}};Or.code="MultipleGitError";var Pr=class t extends z{constructor(e,r){super(`Expected "${e}" but received "${r}".`),this.code=this.name=t.code,this.data={expected:e,actual:r}}};Pr.code="ParseError";var wn=class t extends z{constructor(e){let r="";e==="not-fast-forward"?r=" because it was not a simple fast-forward":e==="tag-exists"&&(r=" because tag already exists"),super(`Push rejected${r}. Use "force: true" to override.`),this.code=this.name=t.code,this.data={reason:e}}};wn.code="PushRejectedError";var Wt=class t extends z{constructor(e,r){super(`Remote does not support the "${e}" so the "${r}" parameter cannot be used.`),this.code=this.name=t.code,this.data={capability:e,parameter:r}}};Wt.code="RemoteCapabilityError";var Ni=class t extends z{constructor(e,r){super(`Remote did not reply using the "smart" HTTP protocol. Expected "001e# service=git-upload-pack" but received: ${e}`),this.code=this.name=t.code,this.data={preview:e,response:r}}};Ni.code="SmartHttpError";var Bi=class t extends z{constructor(e,r,n){super(`Git remote "${e}" uses an unrecognized transport protocol: "${r}"`),this.code=this.name=t.code,this.data={url:e,transport:r,suggestion:n}}};Bi.code="UnknownTransportError";var $i=class t extends z{constructor(e){super(`Cannot parse remote URL: "${e}"`),this.code=this.name=t.code,this.data={url:e}}};$i.code="UrlParseError";var yn=class t extends z{constructor(){super("The operation was canceled."),this.code=this.name=t.code,this.data={}}};yn.code="UserCanceledError";var ns=class t extends z{constructor(e){super(`Could not merge index: Entry for '${e}' is not up to date. Either reset the index entry to HEAD, or stage your unstaged changes.`),this.code=this.name=t.code,this.data={filepath:e}}};ns.code="IndexResetError";var Fi=class t extends z{constructor(e){super(`"${e}" does not point to any commit. You're maybe working on a repository with no commits yet. `),this.code=this.name=t.code,this.data={ref:e}}};Fi.code="NoCommitError";function is({name:t,email:e,timestamp:r,timezoneOffset:n}){return n=iv(n),`${t} <${e}> ${r} ${n}`}function iv(t){let e=av(ov(t));t=Math.abs(t);let r=Math.floor(t/60);t-=r*60;let n=String(r),i=String(t);return n.length<2&&(n="0"+n),i.length<2&&(i="0"+i),(e===-1?"-":"+")+n+i}function av(t){return Math.sign(t)||(Object.is(t,-0)?-1:1)}function ov(t){return t===0?t:-t}function gt(t){return t=t.replace(/\r/g,""),t=t.replace(/^\n+/,""),t=t.replace(/\n+$/,"")+`
`,t}function Mi(t){let[,e,r,n,i]=t.match(/^(.*) <(.*)> (.*) (.*)$/);return{name:e,email:r,timestamp:Number(n),timezoneOffset:sv(i)}}function sv(t){let[,e,r,n]=t.match(/(\+|-)(\d\d)(\d\d)/);return n=(e==="+"?1:-1)*(Number(r)*60+Number(n)),cv(n)}function cv(t){return t===0?t:-t}var Xt=class t{constructor(e){if(typeof e=="string")this._tag=e;else if(Buffer.isBuffer(e))this._tag=e.toString("utf8");else if(typeof e=="object")this._tag=t.render(e);else throw new U("invalid type passed to GitAnnotatedTag constructor")}static from(e){return new t(e)}static render(e){return`object ${e.object}
type ${e.type}
tag ${e.tag}
tagger ${is(e.tagger)}

${e.message}
${e.gpgsig?e.gpgsig:""}`}justHeaders(){return this._tag.slice(0,this._tag.indexOf(`

`))}message(){let e=this.withoutSignature();return e.slice(e.indexOf(`

`)+2)}parse(){return Object.assign(this.headers(),{message:this.message(),gpgsig:this.gpgsig()})}render(){return this._tag}headers(){let e=this.justHeaders().split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={};for(let i of r){let a=i.slice(0,i.indexOf(" ")),o=i.slice(i.indexOf(" ")+1);Array.isArray(n[a])?n[a].push(o):n[a]=o}return n.tagger&&(n.tagger=Mi(n.tagger)),n.committer&&(n.committer=Mi(n.committer)),n}withoutSignature(){let e=gt(this._tag);return e.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1?e:e.slice(0,e.lastIndexOf(`
-----BEGIN PGP SIGNATURE-----`))}gpgsig(){if(this._tag.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1)return;let e=this._tag.slice(this._tag.indexOf("-----BEGIN PGP SIGNATURE-----"),this._tag.indexOf("-----END PGP SIGNATURE-----")+27);return gt(e)}payload(){return this.withoutSignature()+`
`}toObject(){return Buffer.from(this._tag,"utf8")}static async sign(e,r,n){let i=e.payload(),{signature:a}=await r({payload:i,secretKey:n});a=gt(a);let o=i+a;return t.from(o)}};function Uo(t){return t.trim().split(`
`).map(e=>" "+e).join(`
`)+`
`}function lv(t){return t.split(`
`).map(e=>e.replace(/^ /,"")).join(`
`)}var De=class t{constructor(e){if(typeof e=="string")this._commit=e;else if(Buffer.isBuffer(e))this._commit=e.toString("utf8");else if(typeof e=="object")this._commit=t.render(e);else throw new U("invalid type passed to GitCommit constructor")}static fromPayloadSignature({payload:e,signature:r}){let n=t.justHeaders(e),i=t.justMessage(e),a=gt(n+`
gpgsig`+Uo(r)+`
`+i);return new t(a)}static from(e){return new t(e)}toObject(){return Buffer.from(this._commit,"utf8")}headers(){return this.parseHeaders()}message(){return t.justMessage(this._commit)}parse(){return Object.assign({message:this.message()},this.headers())}static justMessage(e){return gt(e.slice(e.indexOf(`

`)+2))}static justHeaders(e){return e.slice(0,e.indexOf(`

`))}parseHeaders(){let e=t.justHeaders(this._commit).split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={parent:[]};for(let i of r){let a=i.slice(0,i.indexOf(" ")),o=i.slice(i.indexOf(" ")+1);Array.isArray(n[a])?n[a].push(o):n[a]=o}return n.author&&(n.author=Mi(n.author)),n.committer&&(n.committer=Mi(n.committer)),n}static renderHeaders(e){let r="";if(e.tree?r+=`tree ${e.tree}
`:r+=`tree 4b825dc642cb6eb9a060e54bf8d69288fbee4904
`,e.parent){if(e.parent.length===void 0)throw new U("commit 'parent' property should be an array");for(let a of e.parent)r+=`parent ${a}
`}let n=e.author;r+=`author ${is(n)}
`;let i=e.committer||e.author;return r+=`committer ${is(i)}
`,e.gpgsig&&(r+="gpgsig"+Uo(e.gpgsig)),r}static render(e){return t.renderHeaders(e)+`
`+gt(e.message)}render(){return this._commit}withoutSignature(){let e=gt(this._commit);if(e.indexOf(`
gpgsig`)===-1)return e;let r=e.slice(0,e.indexOf(`
gpgsig`)),n=e.slice(e.indexOf(`-----END PGP SIGNATURE-----
`)+28);return gt(r+`
`+n)}isolateSignature(){let e=this._commit.slice(this._commit.indexOf("-----BEGIN PGP SIGNATURE-----"),this._commit.indexOf("-----END PGP SIGNATURE-----")+27);return lv(e)}static async sign(e,r,n){let i=e.withoutSignature(),a=t.justMessage(e._commit),{signature:o}=await r({payload:i,secretKey:n});o=gt(o);let l=t.justHeaders(e._commit)+`
gpgsig`+Uo(o)+`
`+a;return t.from(l)}};async function bn({fs:t,cache:e,gitdir:r,oid:n}){if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904")return{tree:We.from([]),oid:n};let{type:i,object:a}=await le({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=Xt.from(a).parse().object,bn({fs:t,cache:e,gitdir:r,oid:n});if(i==="commit")return n=De.from(a).parse().tree,bn({fs:t,cache:e,gitdir:r,oid:n});if(i!=="tree")throw new qe(n,i,"tree");return{tree:We.from(a),oid:n}}var as=class{constructor({fs:e,gitdir:r,ref:n,cache:i}){this.fs=e,this.cache=i,this.gitdir=r,this.mapPromise=(async()=>{let o=new Map,s;try{s=await L.resolve({fs:e,gitdir:r,ref:n})}catch(c){if(c instanceof se&&await L.isUnbornBranch({fs:e,gitdir:r,ref:n}))s="4b825dc642cb6eb9a060e54bf8d69288fbee4904";else throw c}let l=await bn({fs:e,cache:this.cache,gitdir:r,oid:s});return l.type="tree",l.mode="40000",o.set(".",l),o})();let a=this;this.ConstructEntry=class{constructor(s){this._fullpath=s,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return a.type(this)}async mode(){return a.mode(this)}async stat(){return a.stat(this)}async content(){return a.content(this)}async oid(){return a.oid(this)}}}async readdir(e){let r=e._fullpath,{fs:n,cache:i,gitdir:a}=this,o=await this.mapPromise,s=o.get(r);if(!s)throw new Error(`No obj for ${r}`);let l=s.oid;if(!l)throw new Error(`No oid for obj ${JSON.stringify(s)}`);if(s.type!=="tree")return null;let{type:c,object:d}=await le({fs:n,cache:i,gitdir:a,oid:l});if(c!==s.type)throw new qe(l,c,s.type);let u=We.from(d);for(let f of u)o.set(M(r,f.path),f);return u.entries().map(f=>M(r,f.path))}async type(e){if(e._type===!1){let r=await this.mapPromise,{type:n}=r.get(e._fullpath);e._type=n}return e._type}async mode(e){if(e._mode===!1){let r=await this.mapPromise,{mode:n}=r.get(e._fullpath);e._mode=gh(parseInt(n,8))}return e._mode}async stat(e){}async content(e){if(e._content===!1){let r=await this.mapPromise,{fs:n,cache:i,gitdir:a}=this,s=r.get(e._fullpath).oid,{type:l,object:c}=await le({fs:n,cache:i,gitdir:a,oid:s});l!=="blob"?e._content=void 0:e._content=new Uint8Array(c)}return e._content}async oid(e){if(e._oid===!1){let n=(await this.mapPromise).get(e._fullpath);e._oid=n.oid}return e._oid}};function Le({ref:t="HEAD"}={}){let e=Object.create(null);return Object.defineProperty(e,Wi,{value:function({fs:r,gitdir:n,cache:i}){return new as({fs:r,gitdir:n,ref:t,cache:i})}}),Object.freeze(e),e}var os=class{constructor({fs:e,dir:r,gitdir:n,cache:i,refresh:a=!0}){this.fs=e,this.cache=i,this.dir=r,this.gitdir=n,this.refresh=a,this.config=null;let o=this;this.ConstructEntry=class{constructor(l){this._fullpath=l,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return o.type(this)}async mode(){return o.mode(this)}async stat(){return o.stat(this)}async content(){return o.content(this)}async oid(){return o.oid(this)}}}async readdir(e){if(await e.type()!=="tree")return null;let r=e._fullpath,{fs:n,dir:i}=this,a=await n.readdir(M(i,r));return a===null?null:a.map(o=>M(r,o))}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let{fs:r,dir:n}=this,i=await r.lstat(`${n}/${e._fullpath}`);if(!i)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let a=i.isDirectory()?"tree":"blob";a==="blob"&&!i.isFile()&&!i.isSymbolicLink()&&(a="special"),e._type=a,i=Ir(i),e._mode=i.mode,i.size===-1&&e._actualSize&&(i.size=e._actualSize),e._stat=i}return e._stat}async content(e){if(e._content===!1){let{fs:r,dir:n,gitdir:i}=this;if(await e.type()==="tree")e._content=void 0;else{let a;if(await e.mode()>>12===10)a=await r.readlink(`${n}/${e._fullpath}`);else{let s=await(await this._getGitConfig(r,i)).get("core.autocrlf");a=await r.read(`${n}/${e._fullpath}`,{autocrlf:s})}e._actualSize=a.length,e._stat&&e._stat.size===-1&&(e._stat.size=e._actualSize),e._content=new Uint8Array(a)}}return e._content}async oid(e){if(e._oid===!1){let r=this,{fs:n,gitdir:i,cache:a}=this,o;await Ae.acquire({fs:n,gitdir:i,cache:a},async function(s){let l=s.entriesMap.get(e._fullpath),c=await e.stat(),u=await(await r._getGitConfig(n,i)).get("core.filemode"),f=typeof process<"u"?process.platform!=="win32":!0;if(!l||Vo(c,l,u,f)){let h=await e.content();h===void 0?o=void 0:(o=await wt(Kt.wrap({type:"blob",object:h})),r.refresh&&l&&o===l.oid&&(!u||c.mode===l.mode)&&Vo(c,l,u,f)&&s.insert({filepath:e._fullpath,stats:c,oid:o}))}else o=l.oid}),e._oid=o}return e._oid}async _getGitConfig(e,r){return this.config?this.config:(this.config=await ce.get({fs:e,gitdir:r}),this.config)}};function ps({refresh:t=!0}={}){let e=Object.create(null);return Object.defineProperty(e,Wi,{value:function({fs:r,dir:n,gitdir:i,cache:a}){return new os({fs:r,dir:n,gitdir:i,cache:a,refresh:t})}}),Object.freeze(e),e}function dv(t,e){let r=e-t;return Array.from({length:r},(n,i)=>t+i)}var kh=typeof Array.prototype.flat>"u"?t=>t.reduce((e,r)=>e.concat(r),[]):t=>t.flat(),ss=class{constructor(){this.value=null}consider(e){e!=null&&(this.value===null?this.value=e:e<this.value&&(this.value=e))}reset(){this.value=null}};function*uv(t){let e=new ss,r,n=[],i=t.length;for(let a=0;a<i;a++)n[a]=t[a].next().value,n[a]!==void 0&&e.consider(n[a]);if(e.value!==null)for(;;){let a=[];r=e.value,e.reset();for(let o=0;o<i;o++)n[o]!==void 0&&n[o]===r?(a[o]=n[o],n[o]=t[o].next().value):a[o]=null,n[o]!==void 0&&e.consider(n[o]);if(yield a,e.value===null)return}}async function Jt({fs:t,cache:e,dir:r,gitdir:n,trees:i,map:a=async(l,c)=>c,reduce:o=async(l,c)=>{let d=kh(c);return l!==void 0&&d.unshift(l),d},iterate:s=(l,c)=>Promise.all([...c].map(l))}){let l=i.map(h=>h[Wi]({fs:t,dir:r,gitdir:n,cache:e})),c=new Array(l.length).fill("."),d=dv(0,l.length),u=async h=>{d.forEach(x=>{let w=h[x];h[x]=w&&new l[x].ConstructEntry(w)});let m=(await Promise.all(d.map(x=>{let w=h[x];return w?l[x].readdir(w):[]}))).map(x=>(x===null?[]:x)[Symbol.iterator]());return{entries:h,children:uv(m)}},f=async h=>{let{entries:p,children:m}=await u(h),x=p.find(_=>_&&_._fullpath)._fullpath,w=await a(x,p);if(w!==null){let _=await s(f,m);return _=_.filter(S=>S!==void 0),o(w,_)}};return f(c)}async function Th(t,e,r=10){try{await t(e)}catch(n){if(n===null||n.code==="EEXIST")return;if(n.code!=="ENOENT")throw n;let i=Rr(e);if(i==="."||i==="/"||i===e)throw n;await Th(t,i,r);for(let a=0;;a++)try{await t(e);return}catch(o){if(o===null||o.code==="EEXIST")return;if(o.code==="ENOENT"&&a<r){await new Promise(s=>setTimeout(s,0));continue}throw o}}}async function cs(t,e){let r=await t.readdir(e);r==null?await t.rm(e):r.length?await Promise.all(r.map(n=>{let i=M(e,n);return t.lstat(i).then(a=>{if(a)return a.isDirectory()?cs(t,i):t.rm(i)})})).then(()=>t.rmdir(e)):await t.rmdir(e)}function fv(t){return hv(t)&&Kf(t.then)&&Kf(t.catch)}function hv(t){return t&&typeof t=="object"}function Kf(t){return typeof t=="function"}function Yf(t){return fv((r=>{try{return r.readFile().catch(n=>n)}catch(n){return n}})(t))}var Xf=["readFile","writeFile","mkdir","rmdir","unlink","stat","lstat","readdir","readlink","symlink"];function Jf(t,e){if(Yf(e))for(let r of Xf)t[`_${r}`]=e[r].bind(e);else for(let r of Xf)t[`_${r}`]=(0,un.default)(e[r].bind(e));Yf(e)?(e.cp&&(t._cp=e.cp.bind(e)),e.rm?t._rm=e.rm.bind(e):e.rmdir.length>1?t._rm=e.rmdir.bind(e):t._rm=cs.bind(null,t)):(e.cp&&(t._cp=(0,un.default)(e.cp.bind(e))),e.rm?t._rm=(0,un.default)(e.rm.bind(e)):e.rmdir.length>2?t._rm=(0,un.default)(e.rmdir.bind(e)):t._rm=cs.bind(null,t))}var V=class{constructor(e){if(typeof e._original_unwrapped_fs<"u")return e;let r=Object.getOwnPropertyDescriptor(e,"promises");r&&r.enumerable?Jf(this,e.promises):Jf(this,e),this._original_unwrapped_fs=e}async exists(e,r={}){try{return await this._stat(e),!0}catch(n){if(n.code==="ENOENT"||n.code==="ENOTDIR"||(n.code||"").includes("ENS"))return!1;throw console.log('Unhandled error in "FileSystem.exists()" function',n),n}}async read(e,r={}){try{let n=await this._readFile(e,r);if(r.autocrlf==="true")try{n=new TextDecoder("utf8",{fatal:!0}).decode(n),n=n.replace(/\r\n/g,`
`),n=new TextEncoder().encode(n)}catch{}return typeof n!="string"&&(n=Buffer.from(n)),n}catch{return null}}async write(e,r,n={}){try{await this._writeFile(e,r,n)}catch{await this.mkdir(Rr(e)),await this._writeFile(e,r,n)}}async mkdir(e){await Th(this._mkdir,e)}async rm(e){try{await this._unlink(e)}catch(r){if(r.code!=="ENOENT")throw r}}async rmdir(e,r){try{r&&r.recursive?await this._rm(e,r):await this._rmdir(e)}catch(n){if(n.code!=="ENOENT")throw n}}async readdir(e){try{let r=await this._readdir(e);return r.sort(qi),r}catch(r){return r.code==="ENOTDIR"?null:[]}}async readdirDeep(e){let r=await this._readdir(e);return(await Promise.all(r.map(async i=>{let a=e+"/"+i;return(await this._stat(a)).isDirectory()?this.readdirDeep(a):a}))).reduce((i,a)=>i.concat(a),[])}async lstat(e){try{return await this._lstat(e)}catch(r){if(r.code==="ENOENT"||(r.code||"").includes("ENS"))return null;throw r}}async readlink(e,r={encoding:"buffer"}){try{let n=await this._readlink(e,r);return Buffer.isBuffer(n)?n:Buffer.from(n)}catch(n){if(n.code==="ENOENT"||(n.code||"").includes("ENS"))return null;throw n}}async writelink(e,r){return this._symlink(r.toString("utf8"),e)}};function B(t,e){if(e===void 0)throw new Oe(t)}function pv(t){return t.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(t)}async function X({fsp:t,dotgit:e}){B("fsp",t),B("dotgit",e);let r=await t._stat(e).catch(()=>({isFile:()=>!1,isDirectory:()=>!1}));return r.isDirectory()?e:r.isFile()?t._readFile(e,"utf8").then(n=>n.trimRight().substr(8)).then(n=>pv(n)?n:M(Rr(e),n)):e}async function Qf(t,e){return!t&&!e?!1:t&&!e||!t&&e?!0:!(await t.type()==="tree"&&await e.type()==="tree"||await t.type()===await e.type()&&await t.mode()===await e.mode()&&await t.oid()===await e.oid())}var Qt=class{static async isIgnored({fs:e,dir:r,gitdir:n=M(r,".git"),filepath:i}){if(vi(i)===".git")return!0;if(i===".")return!1;let a="",o=M(n,"info","exclude");await e.exists(o)&&(a=await e.read(o,"utf8"));let s=[{gitignore:M(r,".gitignore"),filepath:i}],l=i.split("/").filter(Boolean);for(let d=1;d<l.length;d++){let u=l.slice(0,d).join("/"),f=l.slice(d).join("/");s.push({gitignore:M(r,u,".gitignore"),filepath:f})}let c=!1;for(let d of s){let u;try{u=await e.read(d.gitignore,"utf8")}catch(p){if(p.code==="NOENT")continue}let f=(0,hh.default)().add(a);f.add(u);let h=Rr(d.filepath);if(h!=="."&&f.ignores(h))return!0;c?c=!f.test(d.filepath).unignored:c=f.test(d.filepath).ignored}return c}};async function mv({fs:t,gitdir:e,object:r,format:n,oid:i}){if(n!=="deflated")throw new U("GitObjectStoreLoose expects objects to write to be in deflated format");let a=`objects/${i.slice(0,2)}/${i.slice(2)}`,o=`${e}/${a}`;await t.exists(o)||await t.write(o,r)}var Go=null;async function Ch(t){return Go===null&&(Go=wv()),Go?gv(t):ji.default.deflate(t)}async function gv(t){let e=new CompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function wv(){try{return new CompressionStream("deflate").writable.close(),new Blob([]).stream().cancel(),!0}catch{return!1}}async function It({fs:t,gitdir:e,type:r,object:n,format:i="content",oid:a=void 0,dryRun:o=!1}){return i!=="deflated"&&(i!=="wrapped"&&(n=Kt.wrap({type:r,object:n})),a=await wt(n),n=Buffer.from(await Ch(n))),o||await mv({fs:t,gitdir:e,object:n,format:"deflated",oid:a}),a}function Sh(t){let e;for(;~(e=t.indexOf(92));)t[e]=47;return t}async function ms({fs:t,dir:e,gitdir:r=M(e,".git"),filepath:n,cache:i={},force:a=!1,parallel:o=!0}){try{B("fs",t),B("dir",e),B("gitdir",r),B("filepath",n);let s=new V(t),l=await X({fsp:s,dotgit:r});await Ae.acquire({fs:s,gitdir:l,cache:i},async c=>{let u=await(await ce.get({fs:s,gitdir:l})).get("core.autocrlf");return ls({dir:e,gitdir:l,fs:s,filepath:n,index:c,force:a,parallel:o,autocrlf:u})})}catch(s){throw s.caller="git.add",s}}function yv(t,e){if(t.has({filepath:e}))return!0;let r=`${e}/`;for(let n of t.entriesMap.keys())if(n.startsWith(r))return!0;return!1}async function ls({dir:t,gitdir:e,fs:r,filepath:n,index:i,force:a,parallel:o,autocrlf:s}){n=Array.isArray(n)?n:[n];let l=n.map(async f=>{if(!a&&!yv(i,f)&&await Qt.isIgnored({fs:r,dir:t,gitdir:e,filepath:f}))return;let h=await r.lstat(M(t,f));if(!h)throw new se(f);if(h.isDirectory()){let p=await r.readdir(M(t,f));if(o){let m=p.map(x=>ls({dir:t,gitdir:e,fs:r,filepath:[M(f,x)],index:i,force:a,parallel:o,autocrlf:s}));await Promise.all(m)}else for(let m of p)await ls({dir:t,gitdir:e,fs:r,filepath:[M(f,m)],index:i,force:a,parallel:o,autocrlf:s})}else{let p=h.isSymbolicLink()?await r.readlink(M(t,f)).then(Sh):await r.read(M(t,f),{autocrlf:s});if(p===null)throw new se(f);let m=await It({fs:r,gitdir:e,type:"blob",object:p});i.insert({filepath:f,stats:h,oid:m})}}),c=await Promise.allSettled(l),d=c.filter(f=>f.status==="rejected").map(f=>f.reason);if(d.length>1)throw new Or(d);if(d.length===1)throw d[0];return c.filter(f=>f.status==="fulfilled"&&f.value).map(f=>f.value)}async function vn({fs:t,gitdir:e,path:r}){return(await ce.get({fs:t,gitdir:e})).get(r)}function Ah(t,...e){for(let r of e)if(r)for(let n of Object.keys(r)){let i=r[n];i!==void 0&&(t[n]=i)}return t}async function Li({fs:t,gitdir:e,author:r,commit:n}){let i=Math.floor(Date.now()/1e3),a={name:await vn({fs:t,gitdir:e,path:"user.name"}),email:await vn({fs:t,gitdir:e,path:"user.email"})||"",timestamp:i,timezoneOffset:new Date(i*1e3).getTimezoneOffset()},o=Ah({},a,n?n.author:void 0,r);if(o.name!==void 0)return o}async function ds({fs:t,gitdir:e,author:r,committer:n,commit:i}){let a=Math.floor(Date.now()/1e3),o={name:await vn({fs:t,gitdir:e,path:"user.name"}),email:await vn({fs:t,gitdir:e,path:"user.email"})||"",timestamp:a,timezoneOffset:new Date(a*1e3).getTimezoneOffset()},s=Ah({},o,i?i.committer:void 0,r,n);if(s.name!==void 0)return s}async function Ih({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:a}=await le({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=Xt.from(a).parse().object,Ih({fs:t,cache:e,gitdir:r,oid:n});if(i!=="commit")throw new qe(n,i,"commit");return{commit:De.from(a),oid:n}}async function Nr({fs:t,cache:e,gitdir:r,oid:n}){let{commit:i,oid:a}=await Ih({fs:t,cache:e,gitdir:r,oid:n});return{oid:a,commit:i.parse(),payload:i.withoutSignature()}}var bv="4b825dc642cb6eb9a060e54bf8d69288fbee4904";async function Rh({fs:t,cache:e,onSign:r,gitdir:n,message:i,author:a,committer:o,signingKey:s,amend:l=!1,dryRun:c=!1,noUpdateBranch:d=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p}){let m=!1,x=!1;f||(x=!(await t.read(`${n}/HEAD`,{encoding:"utf8"})).startsWith("ref:"),f=await L.resolve({fs:t,gitdir:n,ref:"HEAD",depth:2}));let w,_;try{w=await L.resolve({fs:t,gitdir:n,ref:f}),_=await Nr({fs:t,gitdir:n,oid:w,cache:{}})}catch{m=!0}if(l&&m)throw new Fi(f);let S=l?await Li({fs:t,gitdir:n,author:a,commit:_.commit}):await Li({fs:t,gitdir:n,author:a});if(!S)throw new St("author");let k=l?await ds({fs:t,gitdir:n,author:S,committer:o,commit:_.commit}):await ds({fs:t,gitdir:n,author:S,committer:o});if(!k)throw new St("committer");return Ae.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async function(E){let g=yh(E.entries).get(".");if(p||(p=await Oh({fs:t,gitdir:n,inode:g,dryRun:c})),h?h=await Promise.all(h.map(b=>L.resolve({fs:t,gitdir:n,ref:b}))):l?h=_.commit.parent:h=w?[w]:[],u&&!l&&(m&&p===bv||!m&&p===_.commit.tree))throw new Ai;if(!i)if(l)i=_.commit.message;else throw new Oe("message");let y=De.from({tree:p,parent:h,author:S,committer:k,message:i});s&&(y=await De.sign(y,r,s));let v=await It({fs:t,gitdir:n,type:"commit",object:y.toObject(),dryRun:c});return!d&&!c&&await L.writeRef({fs:t,gitdir:n,ref:x?"HEAD":f,value:v}),v})}async function Oh({fs:t,gitdir:e,inode:r,dryRun:n}){let i=r.children;for(let l of i)l.type==="tree"&&(l.metadata.mode="040000",l.metadata.oid=await Oh({fs:t,gitdir:e,inode:l,dryRun:n}));let a=i.map(l=>({mode:l.metadata.mode,path:l.basename,oid:l.metadata.oid,type:l.type})),o=We.from(a);return await It({fs:t,gitdir:e,type:"tree",object:o.toObject(),dryRun:n})}async function Ph({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){return(await Nh({fs:t,cache:e,gitdir:r,oid:n,filepath:i})).oid}async function Nh({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){if(i.startsWith("/"))throw new pn("leading-slash");if(i.endsWith("/"))throw new pn("trailing-slash");let a=n,o=await bn({fs:t,cache:e,gitdir:r,oid:n}),s=o.tree;if(i==="")return{mode:"040000",oid:o.oid,path:"",type:"tree"};{let l=i.split("/");return Bh({fs:t,cache:e,gitdir:r,tree:s,pathArray:l,oid:a,filepath:i})}}async function Bh({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:a,filepath:o}){let s=i.shift();for(let l of n)if(l.path===s){if(i.length===0)return l;{let{type:c,object:d}=await le({fs:t,cache:e,gitdir:r,oid:l.oid});if(c!=="tree")throw new qe(a,c,"tree",o);return n=We.from(d),Bh({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:a,filepath:o})}}throw new se(`file or directory found at "${a}:${o}"`)}async function $h({fs:t,gitdir:e,tree:r}){let n=We.from(r).toObject();return await It({fs:t,gitdir:e,type:"tree",object:n,format:"content"})}async function vv({fs:t,gitdir:e,remote:r,url:n,force:i}){if(!Zi(r,!0))throw new st(r,_n.default.clean(r));let a=await ce.get({fs:t,gitdir:e});if(!i&&(await a.getSubsections("remote")).includes(r)&&n!==await a.get(`remote.${r}.url`))throw new Yt("remote",r);await a.set(`remote.${r}.url`,n),await a.set(`remote.${r}.fetch`,`+refs/heads/*:refs/remotes/${r}/*`),await ce.save({fs:t,gitdir:e,config:a})}async function Fh({fs:t,dir:e,gitdir:r=M(e,".git"),remote:n,url:i,force:a=!1}){try{B("fs",t),B("gitdir",r),B("remote",n),B("url",i);let o=new V(t),s=await X({fsp:o,dotgit:r});return await vv({fs:o,gitdir:s,remote:n,url:i,force:a})}catch(o){throw o.caller="git.addRemote",o}}async function xv({fs:t,gitdir:e,ref:r,object:n,checkout:i=!1,force:a=!1}){if(!Zi(r,!0))throw new st(r,_n.default.clean(r));let o=`refs/heads/${r}`;if(!a&&await L.exists({fs:t,gitdir:e,ref:o}))throw new Yt("branch",r,!1);let s;try{s=await L.resolve({fs:t,gitdir:e,ref:n||"HEAD"})}catch{}s&&await L.writeRef({fs:t,gitdir:e,ref:o,value:s}),i&&await L.writeSymbolicRef({fs:t,gitdir:e,ref:"HEAD",value:o})}async function gs({fs:t,dir:e,gitdir:r=M(e,".git"),ref:n,object:i,checkout:a=!1,force:o=!1}){try{B("fs",t),B("gitdir",r),B("ref",n);let s=new V(t),l=await X({fsp:s,dotgit:r});return await xv({fs:s,gitdir:l,ref:n,object:i,checkout:a,force:o})}catch(s){throw s.caller="git.branch",s}}async function xn(t,e,r){let n=r.split("/");n.pop();let i=e;for(let a of n){if(a===""||a===".")continue;i=`${i}/${a}`;let o=await t.lstat(i);if(o&&o.isSymbolicLink())throw new Ar(r)}}var Mh=(t,e)=>{if(t==="."||e==null||e.length===0||e===".")return!0;let r=e.endsWith("/")?e.slice(0,-1):e;return r==="."?!0:r.length>=t.length?r===t||r.startsWith(`${t}/`):t.startsWith(`${r}/`)};async function Lh({fs:t,cache:e,onProgress:r,onPostCheckout:n,dir:i,gitdir:a,remote:o,ref:s,filepaths:l,noCheckout:c,noUpdateHead:d,dryRun:u,force:f,track:h=!0,restoreFromIndex:p=!1,nonBlocking:m=!1,batchSize:x=100}){let w;if(n)try{w=await L.resolve({fs:t,gitdir:a,ref:"HEAD"})}catch{w="0000000000000000000000000000000000000000"}let _;try{_=await L.resolve({fs:t,gitdir:a,ref:s})}catch(S){if(s==="HEAD")throw S;let k=`${o}/${s}`;if(_=await L.resolve({fs:t,gitdir:a,ref:k}),h){let E=await ce.get({fs:t,gitdir:a});await E.set(`branch.${s}.remote`,o),await E.set(`branch.${s}.merge`,`refs/heads/${s}`),await ce.save({fs:t,gitdir:a,config:E})}await L.writeRef({fs:t,gitdir:a,ref:`refs/heads/${s}`,value:_})}if(!c){let S;try{S=await _v({fs:t,cache:e,onProgress:r,dir:i,gitdir:a,ref:s,force:f,filepaths:l,restoreFromIndex:p})}catch(y){throw y instanceof se&&y.data.what===_?new Si(s,_):y}let k=S.filter(([y])=>y==="conflict").map(([y,v])=>v);if(k.length>0)throw new Ci(k);let E=S.filter(([y])=>y==="error").map(([y,v])=>v);if(E.length>0)throw new U(E.join(", "));if(u){n&&await n({previousHead:w,newHead:_,type:l!=null&&l.length>0?"file":"branch"});return}let I=0,g=S.length;if(await Ae.acquire({fs:t,gitdir:a,cache:e},async function(y){await Promise.all(S.filter(([v])=>v==="delete"||v==="delete-index").map(async function([v,b]){let T=`${i}/${b}`;v==="delete"&&await t.rm(T),y.delete({filepath:b}),r&&await r({phase:"Updating workdir",loaded:++I,total:g})}))}),await Ae.acquire({fs:t,gitdir:a,cache:e},async function(y){for(let[v,b]of S)if(v==="rmdir"||v==="rmdir-index"){let T=`${i}/${b}`;try{v==="rmdir"&&await t.rmdir(T),y.delete({filepath:b}),r&&await r({phase:"Updating workdir",loaded:++I,total:g})}catch(C){if(C.code==="ENOTEMPTY")console.log(`Did not delete ${b} because directory is not empty`);else throw C}}}),await Promise.all(S.filter(([y])=>y==="mkdir"||y==="mkdir-index").map(async function([y,v]){let b=`${i}/${v}`;await xn(t,i,v),await t.mkdir(b),r&&await r({phase:"Updating workdir",loaded:++I,total:g})})),m){let y=S.filter(([b])=>b==="create"||b==="create-index"||b==="update"||b==="mkdir-index"),v=await eh("Update Working Dir",y.map(([b,T,C,P,A])=>()=>kv({fs:t,cache:e,gitdir:a,dir:i},[b,T,C,P,A])),r,x);await Ae.acquire({fs:t,gitdir:a,cache:e,allowUnmerged:!0},async function(b){await eh("Update Index",v.map(([T,C,P])=>()=>Ev({index:b,fullpath:T,oid:C,stats:P})),r,x)})}else await Ae.acquire({fs:t,gitdir:a,cache:e,allowUnmerged:!0},async function(y){var T;let v=await Promise.allSettled(S.filter(([C])=>C==="create"||C==="create-index"||C==="update"||C==="mkdir-index").map(async function([C,P,A,O,F]){let N=`${i}/${P}`;if(C!=="create-index"&&C!=="mkdir-index"){await xn(t,i,P);let{object:D}=await le({fs:t,cache:e,gitdir:a,oid:A});if(F&&await t.rm(N),O===33188)await t.write(N,D);else if(O===33261)await t.write(N,D,{mode:511});else if(O===40960)await t.writelink(N,D);else throw new U(`Invalid mode 0o${O.toString(8)} detected in blob ${A}`)}let H=await t.lstat(N);O===33261&&(H.mode=493),C==="mkdir-index"&&(H.mode=57344),y.insert({filepath:P,stats:H,oid:A}),r&&await r({phase:"Updating workdir",loaded:++I,total:g})})),b=[];for(let C of v)C.status==="rejected"&&(b.push(C.reason),console.error("[isomorphic-git checkout] task rejected:",((T=C.reason)==null?void 0:T.stack)??C.reason));if(b.length>0)throw new Or(b)});n&&await n({previousHead:w,newHead:_,type:l!=null&&l.length>0?"file":"branch"})}if(!d){let S=await L.expand({fs:t,gitdir:a,ref:s});S.startsWith("refs/heads")?await L.writeSymbolicRef({fs:t,gitdir:a,ref:"HEAD",value:S}):await L.writeRef({fs:t,gitdir:a,ref:"HEAD",value:_})}}async function _v({fs:t,cache:e,onProgress:r,dir:n,gitdir:i,ref:a,force:o,filepaths:s,restoreFromIndex:l}){let c=0;return Jt({fs:t,cache:e,dir:n,gitdir:i,trees:[l?fn():Le({ref:a}),ps(),fn()],map:async function(d,[u,f,h]){if(d===".")return;if(s&&!s.some(m=>Mh(d,m)))return null;switch(r&&await r({phase:"Analyzing workdir",loaded:++c}),[!!h,!!u,!!f].map(Number).join("")){case"000":return;case"001":return!l&&o&&s&&s.includes(d)?["delete",d]:void 0;case"010":switch(await u.type()){case"tree":return["mkdir",d];case"blob":return["create",d,await u.oid(),await u.mode()];case"commit":return["mkdir-index",d,await u.oid(),await u.mode()];default:return["error",`new entry Unhandled type ${await u.type()}`]}case"011":switch(`${await u.type()}-${await f.type()}`){case"tree-tree":return;case"tree-blob":case"blob-tree":return["conflict",d];case"blob-blob":return await u.oid()!==await f.oid()?o?["update",d,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",d]:await u.mode()!==await f.mode()?o?["update",d,await u.oid(),await u.mode(),!0]:["conflict",d]:["create-index",d,await u.oid(),await u.mode()];case"commit-tree":return;case"commit-blob":return["conflict",d];default:return["error",`new entry Unhandled type ${u.type}`]}case"100":return["delete-index",d];case"101":switch(await h.type()){case"tree":return["rmdir-index",d];case"blob":return await h.oid()!==await f.oid()?o?["delete",d]:["conflict",d]:["delete",d];case"commit":return["rmdir-index",d];default:return["error",`delete entry Unhandled type ${await h.type()}`]}case"110":case"111":switch(`${await h.type()}-${await u.type()}`){case"tree-tree":return;case"blob-blob":{if(await h.oid()===await u.oid()&&await h.mode()===await u.mode()&&!o)return;if(f){if(await f.oid()!==await h.oid()&&await f.oid()!==await u.oid())return o?["update",d,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",d]}else if(o)return["update",d,await u.oid(),await u.mode(),await u.mode()!==await h.mode()];return await u.mode()!==await h.mode()?["update",d,await u.oid(),await u.mode(),!0]:await u.oid()!==await h.oid()?["update",d,await u.oid(),await u.mode(),!1]:void 0}case"tree-blob":return["update-dir-to-blob",d,await u.oid()];case"blob-tree":return["update-blob-to-tree",d];case"commit-commit":return["mkdir-index",d,await u.oid(),await u.mode()];default:return["error",`update entry Unhandled type ${await h.type()}-${await u.type()}`]}}},reduce:async function(d,u){return u=kh(u),d?d&&d[0]==="rmdir"?(u.push(d),u):(u.unshift(d),u):u}})}async function Ev({index:t,fullpath:e,stats:r,oid:n}){try{t.insert({filepath:e,stats:r,oid:n})}catch(i){console.warn(`Error inserting ${e} into index:`,i)}}async function kv({fs:t,cache:e,gitdir:r,dir:n},[i,a,o,s,l]){let c=`${n}/${a}`;if(i!=="create-index"&&i!=="mkdir-index"){await xn(t,n,a);let{object:u}=await le({fs:t,cache:e,gitdir:r,oid:o});if(l&&await t.rm(c),s===33188)await t.write(c,u);else if(s===33261)await t.write(c,u,{mode:511});else if(s===40960)await t.writelink(c,u);else throw new U(`Invalid mode 0o${s.toString(8)} detected in blob ${o}`)}let d=await t.lstat(c);return s===33261&&(d.mode=493),i==="mkdir-index"&&(d.mode=57344),[a,o,d]}async function eh(t,e,r,n){let i=[],a=[];for(let o=0;o<e.length;o+=n){let s=e.slice(o,o+n).map(c=>c());(await Promise.allSettled(s)).forEach(c=>{var d;c.status==="fulfilled"?i.push(c.value):(a.push(c.reason),console.error(`[isomorphic-git ${t}] task rejected:`,((d=c.reason)==null?void 0:d.stack)??c.reason))}),r&&await r({phase:"Updating workdir",loaded:o+s.length,total:e.length})}if(a.length>0)throw new Or(a);return i}async function Br({fs:t,onProgress:e,onPostCheckout:r,dir:n,gitdir:i=M(n,".git"),remote:a="origin",ref:o,filepaths:s,noCheckout:l=!1,noUpdateHead:c=o===void 0,dryRun:d=!1,force:u=!1,track:f=!0,cache:h={},nonBlocking:p=!1,batchSize:m=100}){try{B("fs",t),B("dir",n),B("gitdir",i);let x=o||"HEAD",w=o===void 0&&s!=null&&s.length>0,_=new V(t),S=await X({fsp:_,dotgit:i});return await Lh({fs:_,cache:h,onProgress:e,onPostCheckout:r,dir:n,gitdir:S,remote:a,ref:x,filepaths:s,noCheckout:l,noUpdateHead:c,dryRun:d,force:u,track:f,restoreFromIndex:w,nonBlocking:p,batchSize:m})}catch(x){throw x.caller="git.checkout",x}}var zo=/^.*(\r?\n|$)/gm;function Tv({branches:t,contents:e}){let r=t[1],n=t[2],i=e[0],a=e[1],o=e[2],s=a.match(zo),l=i.match(zo),c=o.match(zo),d=(0,ph.default)(s,l,c),u=7,f="",h=!0;for(let p of d)p.ok&&(f+=p.ok.join("")),p.conflict&&(h=!1,f+=`${"<".repeat(u)} ${r}
`,f+=p.conflict.a.join(""),f+=`${"=".repeat(u)}
`,f+=p.conflict.b.join(""),f+=`${">".repeat(u)} ${n}
`);return{cleanMerge:h,mergedText:f}}async function Cv({fs:t,cache:e,dir:r,gitdir:n=M(r,".git"),index:i,ourOid:a,baseOid:o,theirOid:s,ourName:l="ours",baseName:c="base",theirName:d="theirs",dryRun:u=!1,abortOnConflict:f=!0,mergeDriver:h}){let p=Le({ref:a}),m=Le({ref:o}),x=Le({ref:s}),w=[],_=[],S=[],k=[],E=await Jt({fs:t,cache:e,dir:r,gitdir:n,trees:[p,m,x],map:async function(I,[g,y,v]){let b=vi(I),T=await Qf(g,y),C=await Qf(v,y);switch(`${T}-${C}`){case"false-false":return{mode:await y.mode(),path:b,oid:await y.oid(),type:await y.type()};case"false-true":return!v&&await g.type()==="tree"?{mode:await g.mode(),path:b,oid:await g.oid(),type:await g.type()}:v?{mode:await v.mode(),path:b,oid:await v.oid(),type:await v.type()}:void 0;case"true-false":return!g&&await v.type()==="tree"?{mode:await v.mode(),path:b,oid:await v.oid(),type:await v.type()}:g?{mode:await g.mode(),path:b,oid:await g.oid(),type:await g.type()}:void 0;case"true-true":{if(g&&v&&await g.type()==="tree"&&await v.type()==="tree")return{mode:await g.mode(),path:b,oid:await g.oid(),type:"tree"};if(g&&v&&await g.type()==="blob"&&await v.type()==="blob")return Sv({fs:t,gitdir:n,path:b,ours:g,base:y,theirs:v,ourName:l,baseName:c,theirName:d,mergeDriver:h}).then(async P=>{if(P.cleanMerge)f||i.insert({filepath:I,oid:P.mergeResult.oid,stage:0});else if(w.push(I),_.push(I),!f){let A="";y&&await y.type()==="blob"&&(A=await y.oid());let O=await g.oid(),F=await v.oid();i.delete({filepath:I}),A&&i.insert({filepath:I,oid:A,stage:1}),i.insert({filepath:I,oid:O,stage:2}),i.insert({filepath:I,oid:F,stage:3})}return P.mergeResult});if(y&&!g&&v&&await y.type()==="blob"&&await v.type()==="blob"){if(w.push(I),S.push(I),!f){let P=await y.oid(),A=await v.oid();i.delete({filepath:I}),i.insert({filepath:I,oid:P,stage:1}),i.insert({filepath:I,oid:A,stage:3})}return{mode:await v.mode(),oid:await v.oid(),type:"blob",path:b}}if(y&&g&&!v&&await y.type()==="blob"&&await g.type()==="blob"){if(w.push(I),k.push(I),!f){let P=await y.oid(),A=await g.oid();i.delete({filepath:I}),i.insert({filepath:I,oid:P,stage:1}),i.insert({filepath:I,oid:A,stage:2})}return{mode:await g.mode(),oid:await g.oid(),type:"blob",path:b}}if(y&&!g&&!v&&(await y.type()==="blob"||await y.type()==="tree"))return;throw new mn}}},reduce:w.length!==0&&(!r||f)?void 0:async(I,g)=>{let y=g.filter(Boolean);if(I&&!(I&&I.type==="tree"&&y.length===0&&I.path!==".")){if(y.length>0||I.path==="."&&y.length===0){let b=new We(y).toObject(),T=await It({fs:t,gitdir:n,type:"tree",object:b,dryRun:u});I.oid=T}return I}}});return w.length!==0?(r&&!f&&await Jt({fs:t,cache:e,dir:r,gitdir:n,trees:[Le({ref:E.oid})],map:async function(I,[g]){let y=`${r}/${I}`;if(await g.type()==="blob"){let v=await g.mode(),b=await g.content();await t.write(y,b,{mode:v})}return!0}}),new gn(w,_,S,k)):E.oid}async function Sv({fs:t,gitdir:e,path:r,ours:n,base:i,theirs:a,ourName:o,theirName:s,baseName:l,dryRun:c,mergeDriver:d=Tv}){let u="blob",f="100755",h="",p="";i&&await i.type()==="blob"&&(f=await i.mode(),h=await i.oid(),p=Buffer.from(await i.content()).toString("utf8"));let m=f===await n.mode()?await a.mode():await n.mode();if(await n.oid()===await a.oid())return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};if(await n.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await a.oid(),type:u}};if(await a.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};let x=Buffer.from(await n.content()).toString("utf8"),w=Buffer.from(await a.content()).toString("utf8"),{mergedText:_,cleanMerge:S}=await d({branches:[l,o,s],contents:[p,x,w],path:r}),k=await It({fs:t,gitdir:e,type:"blob",object:Buffer.from(_,"utf8"),dryRun:c});return{cleanMerge:S,mergeResult:{mode:m,path:r,oid:k,type:u}}}var Av={stage:fn,workdir:ps};async function Iv(t,e,r,n,i=null){let a=M(r,n),o=await t.lstat(a);if(!o)throw new se(a);if(o.isDirectory())throw new U(`${a}: file expected, but found directory`);let s=i?await vh({fs:t,gitdir:e,oid:i}):void 0,l=s?i:void 0;return s||await pe(a,async()=>{let c=o.isSymbolicLink()?await t.readlink(a).then(Sh):await t.read(a);if(c===null)throw new se(a);l=await It({fs:t,gitdir:e,type:"blob",object:c})}),l}async function Rv({fs:t,dir:e,gitdir:r,entries:n}){async function i(a){if(a.type==="tree"){if(!a.oid){let o=await Promise.all(a.children.map(i));a.oid=await $h({fs:t,gitdir:r,tree:o}),a.mode=16384}}else a.type==="blob"&&(a.oid=await Iv(t,r,e,a.path,a.oid),a.mode=33188);return a.path=a.path.split("/").pop(),a}return Promise.all(n.map(i))}async function th({fs:t,dir:e,gitdir:r,treePair:n}){let i=n[1]==="stage",a=n.map(h=>typeof h=="string"?Av[h]():h),o=[],d=await Jt({fs:t,cache:{},dir:e,gitdir:r,trees:a,map:async(h,[p,m])=>{if(!(h==="."||await Qt.isIgnored({fs:t,dir:e,gitdir:r,filepath:h}))&&m)return(!p||await p.oid()!==await m.oid()&&await m.oid()!==void 0)&&o.push([p,m]),{mode:await m.mode(),path:h,oid:await m.oid(),type:await m.type()}},reduce:async(h,p)=>(p=p.filter(Boolean),h?(h.children=p,h):p.length>0?p:void 0),iterate:async(h,p)=>{let m=[];for(let x of p){let[w,_]=x;i?_&&(await t.exists(`${e}/${_.toString()}`)?m.push(x):o.push([null,_])):w&&(_?m.push(x):o.push([w,null]))}return m.length?Promise.all(m.map(h)):[]}});if(o.length===0||d.length===0)return null;let f=(await Rv({fs:t,dir:e,gitdir:r,entries:d})).filter(Boolean).map(h=>({mode:h.mode,path:h.path,oid:h.oid,type:h.type}));return $h({fs:t,gitdir:r,tree:f})}async function Ov({fs:t,dir:e,gitdir:r,stashCommit:n,parentCommit:i,wasStaged:a}){let o=[],s=[],l=await Jt({fs:t,cache:{},dir:e,gitdir:r,trees:[Le({ref:i}),Le({ref:n})],map:async(c,[d,u])=>{if(c==="."||await Qt.isIgnored({fs:t,dir:e,gitdir:r,filepath:c}))return;let f=u?await u.type():await d.type();if(f!=="tree"&&f!=="blob")return;if(!u&&d){let p=f==="tree"?"rmdir":"rm";return f==="tree"&&o.push(c),f==="blob"&&a&&s.push({filepath:c,oid:await d.oid()}),{method:p,filepath:c}}let h=await u.oid();if(!d||await d.oid()!==h)return f==="tree"?{method:"mkdir",filepath:c}:(a&&s.push({filepath:c,oid:h,stats:await t.lstat(M(e,c))}),{method:"write",filepath:c,oid:h})}});await pe(r,async()=>{for(let c of l){let d=M(e,c.filepath);switch(c.method){case"rmdir":await t.rmdir(d);break;case"mkdir":await xn(t,e,c.filepath),await t.mkdir(d);break;case"rm":await t.rm(d);break;case"write":if(!o.some(u=>d.startsWith(u))){await xn(t,e,c.filepath);let{object:u}=await le({fs:t,cache:{},gitdir:r,oid:c.oid});await t.exists(d)&&await t.rm(d),await t.write(d,u)}break}}}),await Ae.acquire({fs:t,gitdir:r,cache:{}},async c=>{s.forEach(({filepath:d,stats:u,oid:f})=>{c.insert({filepath:d,stats:u,oid:f})})})}var Pv=/^refs\/(heads\/|tags\/|remotes\/)?(.*)/;function Zt(t){let e=Pv.exec(t);return e?e[1]==="remotes/"&&t.endsWith("/HEAD")?e[2].slice(0,-5):e[2]:t}async function tr({fs:t,gitdir:e,fullname:r=!1,test:n=!1}){let i=await L.resolve({fs:t,gitdir:e,ref:"HEAD",depth:2});if(n)try{await L.resolve({fs:t,gitdir:e,ref:i})}catch{return}if(i.startsWith("refs/"))return r?i:Zt(i)}function Nv(t){return t=t.replace(/^[^/@:]+@([^/@:]+):/,"https://$1/"),t=t.replace(/^ssh:\/\//,"https://"),t}function Dh({username:t="",password:e=""}){return`Basic ${Buffer.from(`${t}:${e}`).toString("base64")}`}async function En(t,e){let r=xh(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function us(t){let e=0,r=[];await En(t,a=>{r.push(a),e+=a.byteLength});let n=new Uint8Array(e),i=0;for(let a of r)n.set(a,i),i+=a.byteLength;return n}var rh=/^(https?:\/\/)([^/?#]+)@/i;function nh(t){let e=t.match(rh);return e==null?{url:t,auth:{}}:{url:t.replace(rh,"$1"),auth:Bv(t,e[2])}}function Bv(t,e){let r=$v(t),n=e.indexOf(":")!==-1;if(r!==null)return{username:ih(r.username),password:n?ih(r.password):void 0};let i=e.indexOf(":");return{username:n?e.slice(0,i):e,password:n?e.slice(i+1):void 0}}function $v(t){if(typeof URL!="function")return null;try{return new URL(t)}catch{return null}}function ih(t){try{return decodeURIComponent(t)}catch{return t}}function fs(t,e){let r=e.toString(16);return"0".repeat(t-r.length)+r}var Ee=class{static flush(){return Buffer.from("0000","utf8")}static delim(){return Buffer.from("0001","utf8")}static encode(e){typeof e=="string"&&(e=Buffer.from(e));let r=e.length+4,n=fs(4,r);return Buffer.concat([Buffer.from(n,"utf8"),e])}static streamReader(e){let r=new ki(e);return async function(){try{let i=await r.read(4);if(i==null)return!0;if(i=parseInt(i.toString("utf8"),16),i===0||i===1)return null;let a=await r.read(i-4);return a??!0}catch(i){return e.error=i,!0}}}};async function ah(t){let e={},r;for(;r=await t(),r!==!0;){if(r===null)continue;r=r.toString("utf8").replace(/\n$/,"");let n=r.indexOf("=");if(n>-1){let i=r.slice(0,n),a=r.slice(n+1);e[i]=a}else e[r]=!0}return{protocolVersion:2,capabilities2:e}}async function oh(t,{service:e}){let r=new Set,n=new Map,i=new Map,a=Ee.streamReader(t),o=await a();for(;o===null;)o=await a();if(o===!0)throw new Ii;if(o.includes("version 2"))return ah(a);if(o.toString("utf8").replace(/\n$/,"")!==`# service=${e}`)throw new Pr(`# service=${e}\\n`,o.toString("utf8"));let s=await a();for(;s===null;)s=await a();if(s===!0)return{capabilities:r,refs:n,symrefs:i};if(s=s.toString("utf8"),s.includes("version 2"))return ah(a);let[l,c]=jo(s,"\0","\\x00");if(c.split(" ").map(d=>r.add(d)),l!=="0000000000000000000000000000000000000000 capabilities^{}"){let[d,u]=jo(l," "," ");for(n.set(u,d);;){let f=await a();if(f===!0)break;if(f!==null){let[h,p]=jo(f.toString("utf8")," "," ");n.set(p,h)}}}for(let d of r)if(d.startsWith("symref=")){let u=d.match(/symref=([^:]+):(.*)/);u.length===3&&i.set(u[1],u[2])}return{protocolVersion:1,capabilities:r,refs:n,symrefs:i}}function jo(t,e,r){let n=t.trim().split(e);if(n.length!==2)throw new Pr(`Two strings separated by '${r}'`,t.toString("utf8"));return n}var sh=(t,e)=>t.endsWith("?")?`${t}${e}`:`${t}/${e.replace(/^https?:\/\//,"")}`,ch=(t,e)=>{(e.username||e.password)&&(t.Authorization=Dh(e)),e.headers&&Object.assign(t,e.headers)},qo=async t=>{try{let e=Buffer.from(await us(t.body)),r=e.toString("utf8");return{preview:r.length<256?r:r.slice(0,256)+"...",response:r,data:e}}catch{return{}}},Di=class{static async capabilities(){return["discover","connect"]}static async discover({http:e,onProgress:r,onAuth:n,onAuthSuccess:i,onAuthFailure:a,corsProxy:o,service:s,url:l,headers:c,signal:d,protocolVersion:u}){let{url:f,auth:h}=nh(l),p=o?sh(o,f):f;(h.username||h.password)&&(c.Authorization=Dh(h)),u===2&&(c["Git-Protocol"]="version=2");let m,x,w=!1;do if(m=await e.request({onProgress:r,method:"GET",url:`${p}/info/refs?service=${s}`,headers:c,signal:d}),x=!1,m.statusCode===401||m.statusCode===203){let _=w?a:n;if(_){if(h=await _(f,{...h,headers:{...c}}),h&&h.cancel)throw new yn;h&&(ch(c,h),w=!0,x=!0)}}else m.statusCode===200&&w&&i&&await i(f,h);while(x);if(m.statusCode!==200){let{response:_}=await qo(m);throw new hn(m.statusCode,m.statusMessage,_)}if(m.headers["content-type"]===`application/x-${s}-advertisement`){let _=await oh(m.body,{service:s});return _.auth=h,_}else{let{preview:_,response:S,data:k}=await qo(m);try{let E=await oh([k],{service:s});return E.auth=h,E}catch{throw new Ni(_,S)}}}static async connect({http:e,onProgress:r,corsProxy:n,service:i,url:a,auth:o,body:s,headers:l,signal:c}){let d=nh(a);d&&(a=d.url),n&&(a=sh(n,a)),l["content-type"]=`application/x-${i}-request`,l.accept=`application/x-${i}-result`,ch(l,o);let u=await e.request({onProgress:r,method:"POST",url:`${a}/${i}`,body:s,headers:l,signal:c});if(u.statusCode!==200){let{response:f}=qo(u);throw new hn(u.statusCode,u.statusMessage,f)}return u}},Hi=class{static getRemoteHelperFor({url:e}){let r=new Map;r.set("http",Di),r.set("https",Di);let n=Mv({url:e});if(!n)throw new $i(e);if(r.has(n.transport))return r.get(n.transport);throw new Bi(e,n.transport,n.transport==="ssh"?Nv(e):void 0)}},Fv=/^[^/@:]+@[^/@:]+:/;function Mv({url:t}){if(Fv.test(t))return{transport:"ssh",address:t};let e=t.match(/(\w+)(:\/\/|::)(.*)/);if(e!==null){if(e[2]==="://")return{transport:e[1],address:e[0]};if(e[2]==="::")return{transport:e[1],address:e[3]}}}var At=class{static async read({fs:e,gitdir:r}){let n=M(r,"shallow"),i=new Set;return await pe(n,async function(){let a=await e.read(n,{encoding:"utf8"});if(a===null||a.trim()==="")return i;a.trim().split(`
`).map(o=>i.add(o))}),i}static async write({fs:e,gitdir:r,oids:n}){let i=M(r,"shallow");if(n.size>0){let a=[...n].join(`
`)+`
`;await pe(i,async function(){await e.write(i,a,{encoding:"utf8"})})}else await pe(i,async function(){await e.rm(i)})}};async function Lv({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`;return t.exists(`${e}/${n}`)}async function Dv({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i}){let a=await t.readdir(M(r,"objects/pack"));a=a.filter(o=>o.endsWith(".idx"));for(let o of a){let s=`${r}/objects/pack/${o}`,l=await Eh({fs:t,cache:e,filename:s,getExternalRefDelta:i});if(l.error)throw new U(l.error);if(l.offsets.has(n))return!0}return!1}async function lh({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){let a=s=>le({fs:t,cache:e,gitdir:r,oid:s}),o=await Lv({fs:t,gitdir:r,oid:n});return o||(o=await Dv({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:a})),o}function Ui({config:t,onAuth:e}){return e&&(async(r,n)=>{let i=n.username||await t.get(`credential.${r}.username`);return e(r,i?{...n,username:i}:n)})}function Hv(t){let i="5041434b"+"00000002"+"00000000";return t.slice(0,12).toString("hex")===i}function Hh(t,e){let r=t.map(n=>n.split("=",1)[0]);return e.filter(n=>{let i=n.split("=",1)[0];return r.includes(i)})}var Uh={name:"isomorphic-git",version:"1.42.2",agent:"git/isomorphic-git@1.42.2"},Sr=class{constructor(){this._queue=[]}write(e){if(this._ended)throw Error("You cannot write to a FIFO that has already been ended!");if(this._waiting){let r=this._waiting;this._waiting=null,r({value:e})}else this._queue.push(e)}end(){if(this._ended=!0,this._waiting){let e=this._waiting;this._waiting=null,e({done:!0})}}destroy(e){this.error=e,this.end()}async next(){if(this._queue.length>0)return{value:this._queue.shift()};if(this._ended)return{done:!0};if(this._waiting)throw Error("You cannot call read until the previous call to read has returned!");return new Promise(e=>{this._waiting=e})}};function Uv(t){let e=t.indexOf("\r"),r=t.indexOf(`
`);return e===-1&&r===-1?-1:e===-1?r+1:r===-1?e+1:r===e+1?r+1:Math.min(e,r)+1}function Gh(t){let e=new Sr,r="";return(async()=>(await En(t,n=>{for(n=n.toString("utf8"),r+=n;;){let i=Uv(r);if(i===-1||i===r.length&&r[i-1]==="\r")break;e.write(r.slice(0,i)),r=r.slice(i)}}),r.length>0&&e.write(r),e.end()))(),e}var Gi=class{static demux(e){let r=Ee.streamReader(e),n=new Sr,i=new Sr,a=new Sr,o=async function(){let s=await r();if(s===null)return o();if(s===!0){n.end(),a.end(),e.error?i.destroy(e.error):i.end();return}switch(s[0]){case 1:{i.write(s.slice(1));break}case 2:{a.write(s.slice(1));break}case 3:{let l=s.slice(1);a.write(l),n.end(),a.end(),i.destroy(new Error(l.toString("utf8")));return}default:n.write(s)}o()};return o(),{packetlines:n,packfile:i,progress:a}}};async function Gv(t){let{packetlines:e,packfile:r,progress:n}=Gi.demux(t),i=[],a=[],o=[],s=!1,l=!1;return new Promise((c,d)=>{En(e,u=>{let f=u.toString("utf8").trim();if(f.startsWith("shallow")){let h=f.slice(-41).trim();h.length!==40&&d(new Vt(h)),i.push(h)}else if(f.startsWith("unshallow")){let h=f.slice(-41).trim();h.length!==40&&d(new Vt(h)),a.push(h)}else if(f.startsWith("ACK")){let[,h,p]=f.split(" ");o.push({oid:h,status:p}),p||(l=!0)}else f.startsWith("NAK")?(s=!0,l=!0):(l=!0,s=!0);l&&(t.error?d(t.error):c({shallows:i,unshallows:a,acks:o,nak:s,packfile:r,progress:n}))}).finally(()=>{l||(t.error?d(t.error):c({shallows:i,unshallows:a,acks:o,nak:s,packfile:r,progress:n}))})})}function zv({capabilities:t=[],wants:e=[],haves:r=[],shallows:n=[],depth:i=null,since:a=null,exclude:o=[]}){let s=[];e=[...new Set(e)];let l=` ${t.join(" ")}`;for(let c of e)s.push(Ee.encode(`want ${c}${l}
`)),l="";for(let c of n)s.push(Ee.encode(`shallow ${c}
`));i!==null&&s.push(Ee.encode(`deepen ${i}
`)),a!==null&&s.push(Ee.encode(`deepen-since ${Math.floor(a.valueOf()/1e3)}
`));for(let c of o)s.push(Ee.encode(`deepen-not ${c}
`));s.push(Ee.flush());for(let c of r)s.push(Ee.encode(`have ${c}
`));return s.push(Ee.encode(`done
`)),s}async function jv({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:a,onAuthSuccess:o,onAuthFailure:s,gitdir:l,ref:c,remoteRef:d,remote:u,url:f,corsProxy:h,depth:p=null,since:m=null,exclude:x=[],relative:w=!1,tags:_=!1,singleBranch:S=!1,headers:k={},prune:E=!1,pruneTags:I=!1}){let g=c||await tr({fs:t,gitdir:l,test:!0}),y=await ce.get({fs:t,gitdir:l}),v=u||g&&await y.get(`branch.${g}.remote`)||"origin",b=f||await y.get(`remote.${v}.url`);if(typeof b>"u")throw new Oe("remote OR url");let T=d||g&&await y.get(`branch.${g}.merge`)||c||"HEAD";h===void 0&&(h=await y.get("http.corsProxy"));let C=Hi.getRemoteHelperFor({url:b}),P=await C.discover({http:r,onAuth:Ui({config:y,onAuth:a}),onAuthSuccess:o,onAuthFailure:Ui({config:y,onAuth:s}),corsProxy:h,service:"git-upload-pack",url:b,headers:k,protocolVersion:1}),A=P.auth,O=P.refs;if(O.size===0)return{defaultBranch:null,fetchHead:null,fetchHeadDescription:null};if(p!==null&&!P.capabilities.has("shallow"))throw new Wt("shallow","depth");if(m!==null&&!P.capabilities.has("deepen-since"))throw new Wt("deepen-since","since");if(x.length>0&&!P.capabilities.has("deepen-not"))throw new Wt("deepen-not","exclude");if(w===!0&&!P.capabilities.has("deepen-relative"))throw new Wt("deepen-relative","relative");let{oid:F,fullref:N}=L.resolveAgainstMap({ref:T,map:O});for(let Y of O.keys())Y===N||Y==="HEAD"||Y.startsWith("refs/heads/")||_&&Y.startsWith("refs/tags/")||O.delete(Y);let H=Hh([...P.capabilities],["multi_ack_detailed","no-done","side-band-64k","ofs-delta",`agent=${Uh.agent}`]);w&&H.push("deepen-relative");let D=S?[F]:O.values(),me=S?[g]:await L.listRefs({fs:t,gitdir:l,filepath:"refs"}),J=[];for(let Y of me)try{Y=await L.expand({fs:t,gitdir:l,ref:Y});let we=await L.resolve({fs:t,gitdir:l,ref:Y});await lh({fs:t,cache:e,gitdir:l,oid:we})&&J.push(we)}catch{}J=[...new Set(J)];let ue=await At.read({fs:t,gitdir:l}),ne=P.capabilities.has("shallow")?[...ue]:[],ge=zv({capabilities:H,wants:D,haves:J,shallows:ne,depth:p,since:m,exclude:x}),ee=Buffer.from(await us(ge)),Te=await C.connect({http:r,onProgress:n,corsProxy:h,service:"git-upload-pack",url:b,auth:A,body:[ee],headers:k}),Q=await Gv(Te.body);Te.headers&&(Q.headers=Te.headers);for(let Y of Q.shallows)if(!ue.has(Y))try{let{object:we}=await le({fs:t,cache:e,gitdir:l,oid:Y}),Ne=new De(we),Ve=await Promise.all(Ne.headers().parent.map(Dr=>lh({fs:t,cache:e,gitdir:l,oid:Dr})));Ve.length===0||Ve.every(Dr=>Dr)||ue.add(Y)}catch{ue.add(Y)}for(let Y of Q.unshallows)ue.delete(Y);if(await At.write({fs:t,gitdir:l,oids:ue}),S){let Y=new Map([[N,F]]),we=new Map,Ne=10,Ve=N;for(;Ne--;){let ua=P.symrefs.get(Ve);if(ua===void 0)break;we.set(Ve,ua),Ve=ua}let da=O.get(Ve);da&&Y.set(Ve,da);let{pruned:Dr}=await L.updateRemoteRefs({fs:t,gitdir:l,remote:v,refs:Y,symrefs:we,tags:_,prune:E});E&&(Q.pruned=Dr)}else{let{pruned:Y}=await L.updateRemoteRefs({fs:t,gitdir:l,remote:v,refs:O,symrefs:P.symrefs,tags:_,prune:E,pruneTags:I});E&&(Q.pruned=Y)}if(Q.HEAD=P.symrefs.get("HEAD"),Q.HEAD===void 0){let{oid:Y}=L.resolveAgainstMap({ref:"HEAD",map:O});for(let[we,Ne]of O.entries())if(we!=="HEAD"&&Ne===Y){Q.HEAD=we;break}}let He=N.startsWith("refs/tags")?"tag":"branch";if(Q.FETCH_HEAD={oid:F,description:`${He} '${Zt(N)}' of ${b}`},n||i){let Y=Gh(Q.progress);En(Y,async we=>{if(i&&await i(we),n){let Ne=we.match(/([^:]*).*\((\d+?)\/(\d+?)\)/);Ne&&await n({phase:Ne[1].trim(),loaded:parseInt(Ne[2],10),total:parseInt(Ne[3],10)})}})}let In=Buffer.from(await us(Q.packfile));if(Te.body.error)throw Te.body.error;let Us=In.slice(-20).toString("hex"),Lr={defaultBranch:Q.HEAD,fetchHead:Q.FETCH_HEAD.oid,fetchHeadDescription:Q.FETCH_HEAD.description};if(Q.headers&&(Lr.headers=Q.headers),E&&(Lr.pruned=Q.pruned),Us!==""&&!Hv(In)){Lr.packfile=`objects/pack/pack-${Us}.pack`;let Y=M(l,Lr.packfile);await t.write(Y,In);let we=Ve=>le({fs:t,cache:e,gitdir:l,oid:Ve}),Ne=await Ti.fromPack({pack:In,getExternalRefDelta:we,onProgress:n});await t.write(Y.replace(/\.pack$/,".idx"),await Ne.toBuffer())}return Lr}async function qv({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:M(r,".git"),defaultBranch:i="master"}){if(await t.exists(n+"/config"))return;let a=["hooks","info","objects/info","objects/pack","refs/heads","refs/tags"];a=a.map(o=>n+"/"+o);for(let o of a)await t.mkdir(o);await t.write(n+"/config",`[core]
	repositoryformatversion = 0
	filemode = false
	bare = ${e}
`+(e?"":`	logallrefupdates = true
`)+`	symlinks = false
	ignorecase = true
`),await t.write(n+"/HEAD",`ref: refs/heads/${i}
`)}async function ws({fs:t,onSign:e,dir:r,gitdir:n=M(r,".git"),message:i,author:a,committer:o,signingKey:s,amend:l=!1,dryRun:c=!1,noUpdateBranch:d=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p,cache:m={}}){try{B("fs",t),l||B("message",i),s&&B("onSign",e);let x=new V(t),w=await X({fsp:x,dotgit:n});return await Rh({fs:x,cache:m,onSign:e,gitdir:w,message:i,author:a,committer:o,signingKey:s,amend:l,dryRun:c,noUpdateBranch:d,disallowEmpty:u,ref:f,parent:h,tree:p})}catch(x){throw x.caller="git.commit",x}}async function zh({fs:t,dir:e,gitdir:r=M(e,".git"),fullname:n=!1,test:i=!1}){try{B("fs",t),B("gitdir",r);let a=new V(t),o=await X({fsp:a,dotgit:r});return await tr({fs:a,gitdir:o,fullname:n,test:i})}catch(a){throw a.caller="git.currentBranch",a}}async function Wv({fs:t,gitdir:e,ref:r}){if(r=r.startsWith("refs/heads/")?r:`refs/heads/${r}`,!await L.exists({fs:t,gitdir:e,ref:r}))throw new se(r);let i=await L.expand({fs:t,gitdir:e,ref:r}),a=await tr({fs:t,gitdir:e,fullname:!0});if(i===a){let l=await L.resolve({fs:t,gitdir:e,ref:i});await L.writeRef({fs:t,gitdir:e,ref:"HEAD",value:l})}await L.deleteRef({fs:t,gitdir:e,ref:i});let o=Zt(r),s=await ce.get({fs:t,gitdir:e});await s.deleteSection("branch",o),await ce.save({fs:t,gitdir:e,config:s})}async function ys({fs:t,dir:e,gitdir:r=M(e,".git"),ref:n}){try{B("fs",t),B("ref",n);let i=new V(t),a=await X({fsp:i,dotgit:r});return await Wv({fs:i,gitdir:a,ref:n})}catch(i){throw i.caller="git.deleteBranch",i}}async function jh({fs:t,dir:e,gitdir:r=M(e,".git"),ref:n}){try{B("fs",t),B("ref",n);let i=new V(t),a=await X({fsp:i,dotgit:r});await L.deleteRef({fs:i,gitdir:a,ref:n})}catch(i){throw i.caller="git.deleteRef",i}}async function Zv({fs:t,gitdir:e,remote:r}){let n=await ce.get({fs:t,gitdir:e});await n.deleteSection("remote",r),await ce.save({fs:t,gitdir:e,config:n})}async function qh({fs:t,dir:e,gitdir:r=M(e,".git"),remote:n}){try{B("fs",t),B("remote",n);let i=new V(t),a=await X({fsp:i,dotgit:r});return await Zv({fs:i,gitdir:a,remote:n})}catch(i){throw i.caller="git.deleteRemote",i}}async function Wh({fs:t,cache:e,gitdir:r,oids:n}){let i={},a=n.length,o=new Set,s=new Map,l=await At.read({fs:t,gitdir:r}),c=async f=>{if(s.has(f))return s.get(f);let{object:h,type:p}=await le({fs:t,cache:e,gitdir:r,oid:f});if(p!=="commit")throw new qe(f,p,"commit");let m=De.from(h),{parent:x}=m.parseHeaders(),w=l.has(f)?[]:x;return s.set(f,w),w},d=n.map((f,h)=>({index:h,oid:f}));for(;d.length;){for(let{oid:h,index:p}of d)await c(h),i[h]||(i[h]=new Set),i[h].add(p),i[h].size===a&&o.add(h);let f=new Map;for(let{oid:h,index:p}of d)if(!o.has(h))for(let m of await c(h))(!i[m]||!i[m].has(p))&&f.set(m+":"+p,{oid:m,index:p});d=Array.from(f.values())}if(o.size<2)return[...o];let u=new Set;for(let f of o){let h=[...await c(f)],p=new Set;for(;h.length;){let m=h.pop();p.has(m)||(p.add(m),o.has(m)?u.add(m):h.push(...await c(m)))}}return[...o].filter(f=>!u.has(f))}async function Vv({fs:t,cache:e,dir:r,gitdir:n,ours:i,theirs:a,fastForward:o=!0,fastForwardOnly:s=!1,dryRun:l=!1,noUpdateBranch:c=!1,abortOnConflict:d=!0,message:u,author:f,committer:h,signingKey:p,onSign:m,mergeDriver:x,allowUnrelatedHistories:w=!1}){i===void 0&&(i=await tr({fs:t,gitdir:n,fullname:!0})),i=await L.expand({fs:t,gitdir:n,ref:i}),a=await L.expand({fs:t,gitdir:n,ref:a});let _=await L.resolve({fs:t,gitdir:n,ref:i}),S=await L.resolve({fs:t,gitdir:n,ref:a}),k=await Wh({fs:t,cache:e,gitdir:n,oids:[_,S]});if(k.length!==1)if(k.length===0&&w)k.push("4b825dc642cb6eb9a060e54bf8d69288fbee4904");else throw new mn;let E=k[0];if(E===S)return{oid:_,alreadyMerged:!0};if(o&&E===_)return!l&&!c&&await L.writeRef({fs:t,gitdir:n,ref:i,value:S}),{oid:S,fastForward:!0};{if(s)throw new Ri;let I=await Ae.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async y=>Cv({fs:t,cache:e,dir:r,gitdir:n,index:y,ourOid:_,theirOid:S,baseOid:E,ourName:Zt(i),baseName:"base",theirName:Zt(a),dryRun:l,abortOnConflict:d,mergeDriver:x}));if(I instanceof gn)throw I;return u||(u=`Merge branch '${Zt(a)}' into ${Zt(i)}`),{oid:await Rh({fs:t,cache:e,gitdir:n,message:u,ref:i,tree:I,parent:[_,S],author:f,committer:h,signingKey:p,onSign:m,dryRun:l,noUpdateBranch:c}),tree:I,mergeCommit:!0}}}async function Kv({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:a,onAuthSuccess:o,onAuthFailure:s,dir:l,gitdir:c,ref:d,url:u,remote:f,remoteRef:h,prune:p,pruneTags:m,fastForward:x,fastForwardOnly:w,corsProxy:_,singleBranch:S,headers:k,author:E,committer:I,signingKey:g}){try{if(!d){let b=await tr({fs:t,gitdir:c});if(!b)throw new Oe("ref");d=b}let{fetchHead:y,fetchHeadDescription:v}=await jv({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:a,onAuthSuccess:o,onAuthFailure:s,gitdir:c,corsProxy:_,ref:d,url:u,remote:f,remoteRef:h,singleBranch:S,headers:k,prune:p,pruneTags:m});await Vv({fs:t,cache:e,gitdir:c,ours:d,theirs:y,fastForward:x,fastForwardOnly:w,message:`Merge ${v}`,author:E,committer:I,signingKey:g,dryRun:!1,noUpdateBranch:!1}),await Lh({fs:t,cache:e,onProgress:n,dir:l,gitdir:c,ref:d,remote:f,noCheckout:!1})}catch(y){throw y.caller="git.pull",y}}async function bs({fs:t,dir:e,gitdir:r=M(e,".git"),path:n}){try{B("fs",t),B("gitdir",r),B("path",n);let i=new V(t),a=await X({fsp:i,dotgit:r});return await vn({fs:i,gitdir:a,path:n})}catch(i){throw i.caller="git.getConfig",i}}async function Zh({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:M(r,".git"),defaultBranch:i="master"}){try{B("fs",t),B("gitdir",n),e||B("dir",r);let a=new V(t),o=await X({fsp:a,dotgit:n});return await qv({fs:a,bare:e,dir:r,gitdir:o,defaultBranch:i})}catch(a){throw a.caller="git.init",a}}async function Yv({fs:t,cache:e,gitdir:r,oid:n,ancestor:i,depth:a}){let o=await At.read({fs:t,gitdir:r});if(!n)throw new Oe("oid");if(!i)throw new Oe("ancestor");if(n===i)return!1;let s=[n],l=new Set,c=0;for(;s.length;){if(c++===a)throw new Pi(a);let d=s.shift(),{type:u,object:f}=await le({fs:t,cache:e,gitdir:r,oid:d});if(u!=="commit")throw new qe(d,u,"commit");let h=De.from(f).parse();for(let p of h.parent)if(p===i)return!0;if(!o.has(d))for(let p of h.parent)l.has(p)||(s.push(p),l.add(p))}return!1}async function Vh({fs:t,dir:e,gitdir:r=M(e,".git"),filepath:n}){try{B("fs",t),B("dir",e),B("gitdir",r),B("filepath",n);let i=new V(t),a=await X({fsp:i,dotgit:r});return Qt.isIgnored({fs:i,dir:e,gitdir:a,filepath:n})}catch(i){throw i.caller="git.isIgnored",i}}async function vs({fs:t,dir:e,gitdir:r=M(e,".git"),remote:n}){try{B("fs",t),B("gitdir",r);let i=new V(t),a=await X({fsp:i,dotgit:r});return L.listBranches({fs:i,gitdir:a,remote:n})}catch(i){throw i.caller="git.listBranches",i}}async function Xv({fs:t,gitdir:e}){let r=await ce.get({fs:t,gitdir:e}),n=await r.getSubsections("remote");return Promise.all(n.map(async a=>{let o=await r.get(`remote.${a}.url`);return{remote:a,url:o}}))}async function Kh({fs:t,dir:e,gitdir:r=M(e,".git")}){try{B("fs",t),B("gitdir",r);let n=new V(t),i=await X({fsp:n,dotgit:r});return await Xv({fs:n,gitdir:i})}catch(n){throw n.caller="git.listRemotes",n}}async function Yh({fs:t,dir:e,gitdir:r=M(e,".git")}){try{B("fs",t),B("gitdir",r);let n=new V(t),i=await X({fsp:n,dotgit:r});return L.listTags({fs:n,gitdir:i})}catch(n){throw n.caller="git.listTags",n}}function Jv(t,e){return t.committer.timestamp-e.committer.timestamp}var Qv="e69de29bb2d1d6434b8b29ae775ad8c2e48c5391";async function dh({fs:t,cache:e,gitdir:r,oid:n,fileId:i}){if(i===Qv)return;let a=n,o,s=await bn({fs:t,cache:e,gitdir:r,oid:n}),l=s.tree;return i===s.oid?o=s.path:(o=await Xh({fs:t,cache:e,gitdir:r,tree:l,fileId:i,oid:a}),Array.isArray(o)&&(o.length===0?o=void 0:o.length===1&&(o=o[0]))),o}async function Xh({fs:t,cache:e,gitdir:r,tree:n,fileId:i,oid:a,filepaths:o=[],parentPath:s=""}){let l=n.entries().map(function(c){let d;return c.oid===i?(d=M(s,c.path),o.push(d)):c.type==="tree"&&(d=le({fs:t,cache:e,gitdir:r,oid:c.oid}).then(function({object:u}){return Xh({fs:t,cache:e,gitdir:r,tree:We.from(u),fileId:i,oid:a,filepaths:o,parentPath:M(s,c.path)})})),d});return await Promise.all(l),o}async function e1({fs:t,cache:e,gitdir:r,filepath:n,ref:i,depth:a,since:o,force:s,follow:l,includeChanges:c}){let d=typeof o>"u"?void 0:Math.floor(o.valueOf()/1e3),u=[],f=await At.read({fs:t,gitdir:r}),h=await L.resolve({fs:t,gitdir:r,ref:i}),p=[await Nr({fs:t,cache:e,gitdir:r,oid:h})],m,x,w,_;function S(k){_&&n&&u.push(k)}for(;p.length>0;){let k=p.pop();if(d!==void 0&&k.commit.committer.timestamp<=d)break;if(n){let E;try{E=await Nh({fs:t,cache:e,gitdir:r,oid:k.commit.tree,filepath:n}),w&&(m!==E.oid||x!==E.mode)&&u.push(w),m=E.oid,x=E.mode,w=k,_=!0}catch(I){if(I instanceof se){let g=l&&m;if(g&&(g=await dh({fs:t,cache:e,gitdir:r,oid:k.commit.tree,fileId:m}),g))if(Array.isArray(g)){if(w){let y=await dh({fs:t,cache:e,gitdir:r,oid:w.commit.tree,fileId:m});if(Array.isArray(y))if(g=g.filter(v=>y.indexOf(v)===-1),g.length===1)g=g[0],n=g,w&&u.push(w);else{g=!1,w&&u.push(w);break}}}else n=g,w&&u.push(w);if(!g){if(_&&m&&(u.push(w),!s))break;if(!s&&!l)throw I}w=k,_=!1}else throw I}}else u.push(k);if(a!==void 0&&u.length===a){S(k);break}if(!f.has(k.oid))for(let E of k.commit.parent){let I=await Nr({fs:t,cache:e,gitdir:r,oid:E});p.map(g=>g.oid).includes(I.oid)||p.push(I)}p.length===0&&S(k),p.sort((E,I)=>Jv(E.commit,I.commit))}if(c)for(let k of u)k.commit.changes=await t1({fs:t,cache:e,gitdir:r,commit:k,shallow:f.has(k.oid)});return u}async function t1({fs:t,cache:e,gitdir:r,commit:n,shallow:i}){let a=i||!n.commit.parent[0]?"4b825dc642cb6eb9a060e54bf8d69288fbee4904":n.commit.parent[0];return Jt({fs:t,cache:e,gitdir:r,trees:[Le({ref:n.oid}),Le({ref:a})],map:async(o,[s,l])=>{let[c,d]=await Promise.all([s&&s.type(),l&&l.type()]);if(c==="tree")return d&&d!=="tree"?[null,await l.oid(),o]:void 0;if(d==="tree")return c?[await s.oid(),null,o]:void 0;let[u,f]=await Promise.all([s?s.oid():null,l?l.oid():null]);if(u!==f)return[u,f,o]}})}async function Jh({fs:t,dir:e,gitdir:r=M(e,".git"),filepath:n,ref:i="HEAD",depth:a,since:o,force:s,follow:l,includeChanges:c=!1,cache:d={}}){try{B("fs",t),B("gitdir",r),B("ref",i);let u=new V(t),f=await X({fsp:u,dotgit:r});return await e1({fs:u,cache:d,gitdir:f,filepath:n,ref:i,depth:a,since:o,force:s,follow:l,includeChanges:c})}catch(u){throw u.caller="git.log",u}}var r1={commit:16,tree:32,blob:48,tag:64,ofs_delta:96,ref_delta:112};async function n1({fs:t,cache:e,dir:r,gitdir:n=M(r,".git"),oids:i}){let a=new hs.default,o=[];function s(d,u){let f=Buffer.from(d,u);o.push(f),a.update(f)}async function l({stype:d,object:u}){let f=r1[d],h=u.length,p=h>15?128:0,m=h&15;h=h>>>4;let x=(p|f|m).toString(16);for(s(x,"hex");p;)p=h>127?128:0,x=p|h&127,s(fs(2,x),"hex"),h=h>>>7;s(Buffer.from(await Ch(u)))}s("PACK"),s("00000002","hex"),s(fs(8,i.length),"hex");for(let d of i){let{type:u,object:f}=await le({fs:t,cache:e,gitdir:n,oid:d});await l({write:s,object:f,stype:u})}let c=a.digest();return o.push(c),o}async function Qh({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:a,onAuthFailure:o,dir:s,gitdir:l=M(s,".git"),ref:c,url:d,remote:u,remoteRef:f,prune:h=!1,pruneTags:p=!1,fastForward:m=!0,fastForwardOnly:x=!1,corsProxy:w,singleBranch:_,headers:S={},author:k,committer:E,signingKey:I,cache:g={}}){try{B("fs",t),B("gitdir",l);let y=new V(t),v=await X({fsp:y,dotgit:l}),b=await Li({fs:y,gitdir:v,author:k});if(!b)throw new St("author");let T=await ds({fs:y,gitdir:v,author:b,committer:E});if(!T)throw new St("committer");return await Kv({fs:y,cache:g,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:a,onAuthFailure:o,dir:s,gitdir:v,ref:c,url:d,remote:u,remoteRef:f,fastForward:m,fastForwardOnly:x,corsProxy:w,singleBranch:_,headers:S,author:b,committer:T,signingKey:I,prune:h,pruneTags:p})}catch(y){throw y.caller="git.pull",y}}async function i1({fs:t,cache:e,dir:r,gitdir:n=M(r,".git"),start:i,finish:a}){let o=await At.read({fs:t,gitdir:n}),s=new Set,l=new Set;for(let u of i)s.add(await L.resolve({fs:t,gitdir:n,ref:u}));for(let u of a)try{let f=await L.resolve({fs:t,gitdir:n,ref:u});l.add(f)}catch{}let c=new Set;async function d(u){c.add(u);let{type:f,object:h}=await le({fs:t,cache:e,gitdir:n,oid:u});if(f==="tag"){let m=Xt.from(h).headers().object;return d(m)}if(f!=="commit")throw new qe(u,f,"commit");if(!o.has(u)){let m=De.from(h).headers().parent;for(u of m)!l.has(u)&&!c.has(u)&&await d(u)}}for(let u of s)await d(u);return c}async function Wo({fs:t,cache:e,dir:r,gitdir:n=M(r,".git"),oids:i}){let a=new Set;async function o(s){if(a.has(s))return;a.add(s);let{type:l,object:c}=await le({fs:t,cache:e,gitdir:n,oid:s});if(l==="tag"){let u=Xt.from(c).headers().object;await o(u)}else if(l==="commit"){let u=De.from(c).headers().tree;await o(u)}else if(l==="tree"){let d=We.from(c);for(let u of d)u.type==="blob"&&a.add(u.oid),u.type==="tree"&&await o(u.oid)}}for(let s of i)await o(s);return a}async function a1(t){let e={},r="",n=Ee.streamReader(t),i=await n();for(;i!==!0;)i!==null&&(r+=i.toString("utf8")+`
`),i=await n();let a=r.toString("utf8").split(`
`);if(i=a.shift(),!i.startsWith("unpack "))throw new Pr('unpack ok" or "unpack [error message]',i);e.ok=i==="unpack ok",e.ok||(e.error=i.slice(7)),e.refs={};for(let o of a){if(o.trim()==="")continue;let s=o.slice(0,2),l=o.slice(3),c=l.indexOf(" ");c===-1&&(c=l.length);let d=l.slice(0,c),u=l.slice(c+1);e.refs[d]={ok:s==="ok",error:u}}return e}async function o1({capabilities:t=[],triplets:e=[]}){let r=[],n=`\0 ${t.join(" ")}`;for(let i of e)r.push(Ee.encode(`${i.oldoid} ${i.oid} ${i.fullRef}${n}
`)),n="";return r.push(Ee.flush()),r}async function s1({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:a,onAuthSuccess:o,onAuthFailure:s,onPrePush:l,gitdir:c,ref:d,remoteRef:u,remote:f,url:h,force:p=!1,delete:m=!1,corsProxy:x,headers:w={},signal:_}){let S=d||await tr({fs:t,gitdir:c});if(typeof S>"u")throw new Oe("ref");let k=await ce.get({fs:t,gitdir:c});f=f||await k.get(`branch.${S}.pushRemote`)||await k.get("remote.pushDefault")||await k.get(`branch.${S}.remote`)||"origin";let E=h||await k.get(`remote.${f}.pushurl`)||await k.get(`remote.${f}.url`);if(typeof E>"u")throw new Oe("remote OR url");let I=u||await k.get(`branch.${S}.merge`);if(typeof E>"u")throw new Oe("remoteRef");x===void 0&&(x=await k.get("http.corsProxy"));let g=await L.expand({fs:t,gitdir:c,ref:S}),y=m?"0000000000000000000000000000000000000000":await L.resolve({fs:t,gitdir:c,ref:g}),v=Hi.getRemoteHelperFor({url:E}),b=await v.discover({http:r,onAuth:Ui({config:k,onAuth:a}),onAuthSuccess:o,onAuthFailure:Ui({config:k,onAuth:s}),corsProxy:x,service:"git-receive-pack",url:E,headers:w,protocolVersion:1,signal:_}),T=b.auth,C;if(!I)C=g;else try{C=await L.expandAgainstMap({ref:I,map:b.refs})}catch(ne){if(ne instanceof se)C=I.startsWith("refs/")?I:`refs/heads/${I}`;else throw ne}let P=b.refs.get(C)||"0000000000000000000000000000000000000000";if(l&&!await l({remote:f,url:E,localRef:{ref:m?"(delete)":g,oid:y},remoteRef:{ref:C,oid:P}}))throw new yn;let A=!b.capabilities.has("no-thin"),O=new Set;if(!m){let ne=[...b.refs.values()],ge=new Set;if(P!=="0000000000000000000000000000000000000000"){let ee=[];try{ee=await Wh({fs:t,cache:e,gitdir:c,oids:[y,P]})}catch{ee=[]}for(let Te of ee)ne.push(Te);A&&(ge=await Wo({fs:t,cache:e,gitdir:c,oids:ee}))}if(!ne.includes(y)){let ee=await i1({fs:t,cache:e,gitdir:c,start:[y],finish:ne});O=await Wo({fs:t,cache:e,gitdir:c,oids:ee})}if(A){try{let ee=await L.resolve({fs:t,gitdir:c,ref:`refs/remotes/${f}/HEAD`,depth:2}),{oid:Te}=await L.resolveAgainstMap({ref:ee.replace(`refs/remotes/${f}/`,""),fullref:ee,map:b.refs}),Q=[Te];for(let He of await Wo({fs:t,cache:e,gitdir:c,oids:Q}))ge.add(He)}catch{}for(let ee of ge)O.delete(ee)}if(y===P&&(p=!0),!p){if(g.startsWith("refs/tags")&&P!=="0000000000000000000000000000000000000000")throw new wn("tag-exists");if(y!=="0000000000000000000000000000000000000000"&&P!=="0000000000000000000000000000000000000000"&&!await Yv({fs:t,cache:e,gitdir:c,oid:y,ancestor:P,depth:-1}))throw new wn("not-fast-forward")}}let F=Hh([...b.capabilities],["report-status","side-band-64k",`agent=${Uh.agent}`]),N=await o1({capabilities:F,triplets:[{oldoid:P,oid:y,fullRef:C}]}),H=m?[]:await n1({fs:t,cache:e,gitdir:c,oids:[...O]}),D=await v.connect({http:r,onProgress:n,corsProxy:x,service:"git-receive-pack",url:E,auth:T,headers:w,body:[...N,...H],signal:_}),{packfile:me,progress:J}=await Gi.demux(D.body);if(i){let ne=Gh(J);En(ne,async ge=>{await i(ge)})}let ue=await a1(me);if(D.headers&&(ue.headers=D.headers),f&&ue.ok&&ue.refs[C].ok&&!g.startsWith("refs/tags")){let ne=`refs/remotes/${f}/${C.replace("refs/heads/","")}`;m?await L.deleteRef({fs:t,gitdir:c,ref:ne}):await L.writeRef({fs:t,gitdir:c,ref:ne,value:y})}if(ue.ok&&Object.values(ue.refs).every(ne=>ne.ok))return ue;{let ne=Object.entries(ue.refs).filter(([ge,ee])=>!ee.ok).map(([ge,ee])=>`
  - ${ge}: ${ee.error}`).join("");throw new Oi(ne,ue)}}async function ep({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:a,onAuthFailure:o,onPrePush:s,dir:l,gitdir:c=M(l,".git"),ref:d,remoteRef:u,remote:f="origin",url:h,force:p=!1,delete:m=!1,corsProxy:x,headers:w={},cache:_={},signal:S}){try{B("fs",t),B("http",e),B("gitdir",c);let k=new V(t),E=await X({fsp:k,dotgit:c});return await s1({fs:k,cache:_,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:a,onAuthFailure:o,onPrePush:s,gitdir:E,ref:d,remoteRef:u,remote:f,url:h,force:p,delete:m,corsProxy:x,headers:w,signal:S})}catch(k){throw k.caller="git.push",k}}async function tp({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:a}=await le({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=Xt.from(a).parse().object,tp({fs:t,cache:e,gitdir:r,oid:n});if(i!=="blob")throw new qe(n,i,"blob");return{oid:n,blob:new Uint8Array(a)}}async function c1({fs:t,cache:e,gitdir:r,oid:n,filepath:i=void 0}){return i!==void 0&&(n=await Ph({fs:t,cache:e,gitdir:r,oid:n,filepath:i})),await tp({fs:t,cache:e,gitdir:r,oid:n})}async function rp({fs:t,dir:e,gitdir:r=M(e,".git"),oid:n,filepath:i,cache:a={}}){try{B("fs",t),B("gitdir",r),B("oid",n);let o=new V(t),s=await X({fsp:o,dotgit:r});return await c1({fs:o,cache:a,gitdir:s,oid:n,filepath:i})}catch(o){throw o.caller="git.readBlob",o}}async function xs({fs:t,dir:e,gitdir:r=M(e,".git"),oid:n,cache:i={}}){try{B("fs",t),B("gitdir",r),B("oid",n);let a=new V(t),o=await X({fsp:a,dotgit:r});return await Nr({fs:a,cache:i,gitdir:o,oid:n})}catch(a){throw a.caller="git.readCommit",a}}async function np({fs:t,dir:e,gitdir:r=M(e,".git"),filepath:n,cache:i={}}){try{B("fs",t),B("gitdir",r),B("filepath",n);let a=new V(t),o=await X({fsp:a,dotgit:r});await Ae.acquire({fs:a,gitdir:o,cache:i},async function(s){s.delete({filepath:n})})}catch(a){throw a.caller="git.remove",a}}async function l1({gitdir:t,type:e,object:r}){return wt(Kt.wrap({type:e,object:r}))}async function ip({fs:t,dir:e,gitdir:r=M(e,".git"),filepath:n,ref:i,cache:a={}}){try{B("fs",t),B("gitdir",r),B("filepath",n);let o=new V(t),s=await X({fsp:o,dotgit:r}),l,c;try{l=await L.resolve({fs:o,gitdir:s,ref:i||"HEAD"})}catch(f){if(i)throw f}if(l)try{l=await Ph({fs:o,cache:a,gitdir:s,oid:l,filepath:n})}catch{l=null}let d={ctime:new Date(0),mtime:new Date(0),dev:0,ino:0,mode:0,uid:0,gid:0,size:0},u=e&&await o.read(M(e,n));u&&(c=await l1({gitdir:s,type:"blob",object:u}),l===c&&(d=await o.lstat(M(e,n)))),await Ae.acquire({fs:o,gitdir:s,cache:a},async function(f){f.delete({filepath:n}),l&&f.insert({filepath:n,stats:d,oid:l})})}catch(o){throw o.caller="git.reset",o}}async function kn({fs:t,dir:e,gitdir:r=M(e,".git"),ref:n,depth:i}){try{B("fs",t),B("gitdir",r),B("ref",n);let a=new V(t),o=await X({fsp:a,dotgit:r});return await L.resolve({fs:a,gitdir:o,ref:n,depth:i})}catch(a){throw a.caller="git.resolveRef",a}}async function _s({fs:t,dir:e,gitdir:r=M(e,".git"),path:n,value:i,append:a=!1}){try{B("fs",t),B("gitdir",r),B("path",n);let o=new V(t),s=await X({fsp:o,dotgit:r}),l=await ce.get({fs:o,gitdir:s});a?await l.append(n,i):await l.set(n,i),await ce.save({fs:o,gitdir:s,config:l})}catch(o){throw o.caller="git.setConfig",o}}async function d1({fs:t,gitdir:e,commit:r}){let n=De.from(r).toObject();return await It({fs:t,gitdir:e,type:"commit",object:n,format:"content"})}var zi=class t{static get timezoneOffsetForRefLogEntry(){let e=new Date().getTimezoneOffset(),r=Math.abs(Math.floor(e/60)),n=Math.abs(e%60).toString().padStart(2,"0");return`${e>0?"-":"+"}${r.toString().padStart(2,"0")}${n}`}static createStashReflogEntry(e,r,n){let i=e.name.replace(/\s/g,""),a="0000000000000000000000000000000000000000",o=Math.floor(Date.now()/1e3),s=t.timezoneOffsetForRefLogEntry;return`${a} ${r} ${i} ${e.email} ${o} ${s}	${n}
`}static getStashReflogEntry(e,r=!1){return e.split(`
`).filter(a=>a).reverse().map((a,o)=>r?`stash@{${o}}: ${a.split("	")[1]}`:a)}},er=class t{constructor({fs:e,dir:r,gitdir:n=M(r,".git")}){Object.assign(this,{fs:e,dir:r,gitdir:n,_author:null})}static get refStash(){return"refs/stash"}static get refLogsStash(){return"logs/refs/stash"}get refStashPath(){return M(this.gitdir,t.refStash)}get refLogsStashPath(){return M(this.gitdir,t.refLogsStash)}async getAuthor(){if(!this._author&&(this._author=await Li({fs:this.fs,gitdir:this.gitdir,author:{}}),!this._author))throw new St("author");return this._author}async getStashSHA(e,r){return await this.fs.exists(this.refStashPath)?(r||await this.readStashReflogs({parsed:!1}))[e].split(" ")[1]:null}async writeStashCommit({message:e,tree:r,parent:n}){return d1({fs:this.fs,gitdir:this.gitdir,commit:{message:e,tree:r,parent:n,author:await this.getAuthor(),committer:await this.getAuthor()}})}async readStashCommit(e){let r=await this.readStashReflogs({parsed:!1});if(e!==0&&(e<0||e>r.length-1))throw new st(`stash@${e}`,"number that is in range of [0, num of stash pushed]");let n=await this.getStashSHA(e,r);return n?Nr({fs:this.fs,cache:{},gitdir:this.gitdir,oid:n}):{}}async writeStashRef(e){return L.writeRef({fs:this.fs,gitdir:this.gitdir,ref:t.refStash,value:e})}async writeStashReflogEntry({stashCommit:e,message:r}){let n=await this.getAuthor(),i=zi.createStashReflogEntry(n,e,r),a=this.refLogsStashPath;await pe(a,async()=>{let o=await this.fs.exists(a)?await this.fs.read(a,"utf8"):"";await this.fs.write(a,o+i,"utf8")})}async readStashReflogs({parsed:e=!1}){if(!await this.fs.exists(this.refLogsStashPath))return[];let r=await this.fs.read(this.refLogsStashPath,"utf8");return zi.getStashReflogEntry(r,e)}};async function ap({fs:t,dir:e,gitdir:r,message:n=""}){let i=new er({fs:t,dir:e,gitdir:r});await i.getAuthor();let a=await tr({fs:t,gitdir:r,fullname:!1}),o=await L.resolve({fs:t,gitdir:r,ref:"HEAD"}),l=(await xs({fs:t,dir:e,gitdir:r,oid:o})).commit.message,c=[o],d=null,u=Le({ref:"HEAD"}),f=await th({fs:t,dir:e,gitdir:r,treePair:[Le({ref:"HEAD"}),"stage"]});if(f){let x=await i.writeStashCommit({message:`stash-Index: WIP on ${a} - ${new Date().toISOString()}`,tree:f,parent:c});c.push(x),d=f,u=fn()}let h=await th({fs:t,dir:e,gitdir:r,treePair:[u,"workdir"]});if(h){let x=await i.writeStashCommit({message:`stash-WorkDir: WIP on ${a} - ${new Date().toISOString()}`,tree:h,parent:[c[c.length-1]]});c.push(x),d=h}if(!d||!f&&!h)throw new se("changes, nothing to stash");let p=(n.trim()||`WIP on ${a}`)+`: ${o.substring(0,7)} ${l}`;return{stashCommit:await i.writeStashCommit({message:p,tree:d,parent:c}),stashMsg:p,branch:a,stashMgr:i}}async function u1({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i,stashMsg:a,branch:o,stashMgr:s}=await ap({fs:t,dir:e,gitdir:r,message:n});return await s.writeStashRef(i),await s.writeStashReflogEntry({stashCommit:i,message:a}),await Br({fs:t,dir:e,gitdir:r,ref:o,track:!1,force:!0}),i}async function f1({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i}=await ap({fs:t,dir:e,gitdir:r,message:n});return i}async function op({fs:t,dir:e,gitdir:r,refIdx:n=0}){let a=await new er({fs:t,dir:e,gitdir:r}).readStashCommit(n),{parent:o=null}=a.commit?a.commit:{};if(!(!o||!Array.isArray(o)))for(let s=0;s<o.length-1;s++){let c=(await Nr({fs:t,cache:{},gitdir:r,oid:o[s+1]})).commit.message.startsWith("stash-Index");await Ov({fs:t,dir:e,gitdir:r,stashCommit:o[s+1],parentCommit:o[s],wasStaged:c})}}async function sp({fs:t,dir:e,gitdir:r,refIdx:n=0}){let i=new er({fs:t,dir:e,gitdir:r});if(!(await i.readStashCommit(n)).commit)return;let o=i.refStashPath;await pe(o,async()=>{await t.exists(o)&&await t.rm(o)});let s=await i.readStashReflogs({parsed:!1});if(!s.length)return;s.splice(n,1);let l=i.refLogsStashPath;await pe(l,async()=>{if(s.length){await t.write(l,s.reverse().join(`
`)+`
`,"utf8");let c=s[s.length-1].split(" ")[1];await i.writeStashRef(c)}else await t.rm(l)})}async function h1({fs:t,dir:e,gitdir:r}){return new er({fs:t,dir:e,gitdir:r}).readStashReflogs({parsed:!0})}async function p1({fs:t,dir:e,gitdir:r}){let n=new er({fs:t,dir:e,gitdir:r}),i=[n.refStashPath,n.refLogsStashPath];await pe(i,async()=>{await Promise.all(i.map(async a=>{if(await t.exists(a))return t.rm(a)}))})}async function m1({fs:t,dir:e,gitdir:r,refIdx:n=0}){await op({fs:t,dir:e,gitdir:r,refIdx:n}),await sp({fs:t,dir:e,gitdir:r,refIdx:n})}async function $r({fs:t,dir:e,gitdir:r=M(e,".git"),op:n="push",message:i="",refIdx:a=0}){B("fs",t),B("dir",e),B("gitdir",r),B("op",n);let o={push:u1,apply:op,drop:sp,list:h1,clear:p1,pop:m1,create:f1},s=["apply","drop","pop"];try{let l=new V(t),c=await X({fsp:l,dotgit:r});["refs","logs","logs/refs"].map(f=>M(c,f)).forEach(async f=>{await l.exists(f)||await l.mkdir(f)});let u=o[n];if(u){if(s.includes(n)&&a<0)throw new st(`stash@${a}`,"number that is in range of [0, num of stash pushed]");return await u({fs:l,dir:e,gitdir:c,message:i,refIdx:a})}throw new Error(`To be implemented: ${n}`)}catch(l){throw l.caller="git.stash",l}}async function Es({fs:t,dir:e,gitdir:r=M(e,".git"),ref:n="HEAD",filepaths:i=["."],filter:a,cache:o={},ignored:s=!1,refresh:l=!0}){try{B("fs",t),B("gitdir",r),B("ref",n);let c=new V(t),d=await X({fsp:c,dotgit:r});return await Jt({fs:c,cache:o,dir:e,gitdir:d,trees:[Le({ref:n}),ps({refresh:l}),fn()],map:async function(u,[f,h,p]){if(!f&&!p&&h&&!s&&await Qt.isIgnored({fs:c,dir:e,filepath:u})||!i.some(y=>Mh(u,y)))return null;if(a&&!a(u))return;let[m,x,w]=await Promise.all([f&&f.type(),h&&h.type(),p&&p.type()]),_=[m,x,w].includes("blob");if((m==="tree"||m==="special")&&!_)return;if(m==="commit")return null;if((x==="tree"||x==="special")&&!_)return;if(w==="commit")return null;if((w==="tree"||w==="special")&&!_)return;let S=m==="blob"?await f.oid():void 0,k=w==="blob"?await p.oid():void 0,E;m!=="blob"&&x==="blob"&&w!=="blob"?E="42":x==="blob"&&(E=await h.oid());let I=[void 0,S,E,k],g=I.map(y=>I.indexOf(y));return g.shift(),[u,...g]}})}catch(c){throw c.caller="git.statusMatrix",c}}async function cp({fs:t,dir:e,gitdir:r=M(e,".git"),ref:n,object:i,force:a=!1}){try{B("fs",t),B("gitdir",r),B("ref",n);let o=new V(t);if(n===void 0)throw new Oe("ref");n=n.startsWith("refs/tags/")?n:`refs/tags/${n}`;let s=await X({fsp:o,dotgit:r}),l=await L.resolve({fs:o,gitdir:s,ref:i||"HEAD"});if(!a&&await L.exists({fs:o,gitdir:s,ref:n}))throw new Yt("tag",n);await L.writeRef({fs:o,gitdir:s,ref:n,value:l})}catch(o){throw o.caller="git.tag",o}}async function lp({fs:t,dir:e,gitdir:r=M(e,".git"),ref:n,value:i,force:a=!1,symbolic:o=!1}){try{B("fs",t),B("gitdir",r),B("ref",n),B("value",i);let s=new V(t);if(!Zi(n,!0))throw new st(n,_n.default.clean(n));let l=await X({fsp:s,dotgit:r});if(!a&&await L.exists({fs:s,gitdir:l,ref:n}))throw new Yt("ref",n);o?await L.writeSymbolicRef({fs:s,gitdir:l,ref:n,value:i}):(i=await L.resolve({fs:s,gitdir:l,ref:i}),await L.writeRef({fs:s,gitdir:l,ref:n,value:i}))}catch(s){throw s.caller="git.writeRef",s}}function w1(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function y1(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:w1(t)}async function b1(t,e){let r=y1(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function v1(t){let e=0,r=[];await b1(t,a=>{r.push(a),e+=a.byteLength});let n=new Uint8Array(e),i=0;for(let a of r)n.set(a,i),i+=a.byteLength;return n}function x1(t){if(t[Symbol.asyncIterator])return t;let e=t.getReader();return{next(){return e.read()},return(){return e.releaseLock(),{}},[Symbol.asyncIterator](){return this}}}async function _1({onProgress:t,url:e,method:r="GET",headers:n={},fetchOptions:i={},body:a,signal:o}){a&&(a=await v1(a));let s=await fetch(e,{...i,method:r,headers:n,body:a,signal:o??i.signal}),l=s.body&&s.body.getReader?x1(s.body):[new Uint8Array(await s.arrayBuffer())];n={};for(let[c,d]of s.headers.entries())n[c]=d;return{url:s.url,method:s.method,statusCode:s.status,statusMessage:s.statusText,body:l,headers:n}}var E1={request:_1},ks=E1;var Vi="main";function k1(t,e,r){return{staged:r!==0?r!==t:t!==0,unstaged:r===3||r!==2&&e===2||r===t&&e===0}}var Tn=class{constructor(e,r){this.warnedAboutMissingProxy=!1;this.blameCache=new Map;this.dir=e,this.corsProxy=r==null?void 0:r.corsProxy}get fs(){if(!window.fs)throw new Error("window.fs is not defined \u2014 setupGitEnv() must run before any Git operation.");return window.fs}async initRepository(e=Vi){await Zh({fs:this.fs,dir:this.dir,defaultBranch:e});let r=await vs({fs:this.fs,dir:this.dir});if(r.includes(e)){await Br({fs:this.fs,dir:this.dir,ref:e});return}if(r.length===0){await this.createInitialCommit(e);return}r.includes("master")&&(await gs({fs:this.fs,dir:this.dir,ref:e,checkout:!1,force:!0}),await Br({fs:this.fs,dir:this.dir,ref:e}),await ys({fs:this.fs,dir:this.dir,ref:"master"}))}async createInitialCommit(e=Vi){let r=`${this.dir}/.gitkeep`;await this.fs.promises.writeFile(r,""),await ms({fs:this.fs,dir:this.dir,filepath:".gitkeep"}),await ws({fs:this.fs,dir:this.dir,message:" \u{1F680} Initial commit",author:{name:"Git lens Plugin",email:"plugin@acode.app"}})}async isRepo(){try{return await kn({fs:this.fs,dir:this.dir,ref:"HEAD"}),!0}catch{return!1}}async currentBranch(){return await zh({fs:this.fs,dir:this.dir,fullname:!1})??null}async hasUncommittedChanges(){return(await this.status()).some(r=>!r.isIgnored&&(r.staged||r.unstaged))}async readHeadRaw(){try{let e=await this.fs.promises.readFile(`${this.dir}/.git/HEAD`,{encoding:"utf8"});return typeof e=="string"?e.trim():new TextDecoder().decode(e).trim()}catch{return null}}async listBranches(){return vs({fs:this.fs,dir:this.dir})}async checkoutBranch(e,r){await Br({fs:this.fs,dir:this.dir,ref:e,onProgress:r})}async createBranch(e,r=!0){await gs({fs:this.fs,dir:this.dir,ref:e,checkout:r})}async classifyRow(e,r,n,i){if(r===1&&n===1&&i===1)return null;let{staged:a,unstaged:o}=k1(r,n,i),s=await Vh({fs:this.fs,dir:this.dir,filepath:e});return{filepath:e,head:r,workdir:n,stage:i,key:`${r}-${n}-${i}`,staged:s?!1:a,unstaged:s?!1:o,isIgnored:s}}async status(){let e=await Es({fs:this.fs,dir:this.dir}),r=[];for(let[n,i,a,o]of e){let s=await this.classifyRow(n,i,a,o);s&&r.push(s)}return r}async statusOne(e){let n=(await Es({fs:this.fs,dir:this.dir,filepaths:[e]}))[0];if(!n)return null;let[,i,a,o]=n;return this.classifyRow(e,i,a,o)}async add(e){await ms({fs:this.fs,dir:this.dir,filepath:e})}async addAll(e){for(let r of e)await this.add(r)}async unstage(e){await ip({fs:this.fs,dir:this.dir,filepath:e})}async remove(e){await np({fs:this.fs,dir:this.dir,filepath:e})}async discardChanges(e,r){r?await this.fs.promises.unlink(`${this.dir}/${e}`):await Br({fs:this.fs,dir:this.dir,ref:"HEAD",filepaths:[e],force:!0})}async commit(e,r){return ws({fs:this.fs,dir:this.dir,message:e,author:r})}async log(e){return(await Jh({fs:this.fs,dir:this.dir,filepath:e==null?void 0:e.filepath,depth:e==null?void 0:e.depth,ref:e==null?void 0:e.ref})).map(n=>({oid:n.oid,message:n.commit.message,author:{name:n.commit.author.name,email:n.commit.author.email,timestamp:n.commit.author.timestamp},parent:n.commit.parent}))}async lastCommitFor(e){let[r]=await this.log({filepath:e,depth:1});return r??null}async getCommit(e){try{let{commit:r}=await xs({fs:this.fs,dir:this.dir,oid:e});return{oid:e,message:r.message,author:{name:r.author.name,email:r.author.email,timestamp:r.author.timestamp},parent:r.parent,tree:r.tree}}catch(r){return console.error(`[GitRepo] getCommit("${e}") failed:`,r),null}}async currentHeadOid(){try{return await kn({fs:this.fs,dir:this.dir,ref:"HEAD"})}catch{return null}}async readBlobAt(e,r){let{blob:n}=await rp({fs:this.fs,dir:this.dir,oid:e,filepath:r});return n}clearBlameCache(){this.blameCache.clear()}async blameLine(e,r,n,i=30,a=()=>!1){if(!e||e.startsWith("/")||e.endsWith("/")||e.startsWith("content://")||e.startsWith("file://")||e.includes("://"))return console.error(`[GitRepo] blameLine received invalid filepath (expected repo-relative): "${e}"`),null;if(a())return null;let o=await this.currentHeadOid();if(!o||a())return null;let s=`${o}::${e}::${r||`#${n}`}`;if(this.blameCache.has(s))return this.blameCache.get(s)??null;let l=null;try{let c=await this.log({filepath:e,depth:i});if(a())return null;if(c.length===0)return this.blameCache.set(s,null),null;let d=r.trim()==="",u=p=>d?p[n-1]==="":p.includes(r),f=null,h=null;for(let p=0;p<c.length;p++){let m=c[p];if(a())return null;let x=null;try{let _=await this.readBlobAt(m.oid,e);x=new TextDecoder().decode(_).split(`
`)}catch{x=null}let w=x!==null&&u(x);if(p===0&&!w)return this.blameCache.set(s,"uncommitted"),"uncommitted";if(!w){f=h??m;break}h=m}f===null&&(f=c[c.length-1]),l=f}catch(c){console.error(`[GitRepo] blameLine("${e}") failed:`,c),l=null}return this.blameCache.set(s,l),l}async listTags(){let e=await Yh({fs:this.fs,dir:this.dir});return e.length===0?[]:(await Promise.all(e.map(async n=>{try{let i=await kn({fs:this.fs,dir:this.dir,ref:`refs/tags/${n}`});return{name:n,oid:i}}catch(i){return console.warn(`[GitRepo] failed to resolve tag "${n}":`,i),null}}))).filter(n=>n!==null)}async createTag(e){let r=e.ref??"HEAD";if(e.annotated){if(!e.message)throw new Error("Annotated tag requires a message.");await cp({fs:this.fs,dir:this.dir,ref:e.name,object:r,message:e.message,tagger:e.tagger});return}let n=await kn({fs:this.fs,dir:this.dir,ref:r});await lp({fs:this.fs,dir:this.dir,ref:`refs/tags/${e.name}`,value:n,force:!1})}async deleteTag(e){await jh({fs:this.fs,dir:this.dir,ref:`refs/tags/${e}`})}warnIfNoProxy(e){this.corsProxy||this.warnedAboutMissingProxy||(this.warnedAboutMissingProxy=!0,console.warn(`[GitRepo] ${e}() called without corsProxy configured. Against GitHub/GitLab this usually fails with an opaque CORS error. Configure options.corsProxy in the GitRepo constructor (e.g. via settings).`))}async push(e){this.warnIfNoProxy("push"),await ep({fs:this.fs,http:ks,dir:this.dir,remote:e.remote??"origin",ref:e.ref,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async pull(e){this.warnIfNoProxy("pull"),await Qh({fs:this.fs,http:ks,dir:this.dir,remote:e.remote??"origin",ref:e.ref,author:e.author,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async getAuthor(){let e=await bs({fs:this.fs,dir:this.dir,path:"user.name"}),r=await bs({fs:this.fs,dir:this.dir,path:"user.email"});return!e||!r?null:{name:e,email:r}}async setAuthor(e){await _s({fs:this.fs,dir:this.dir,path:"user.name",value:e.name}),await _s({fs:this.fs,dir:this.dir,path:"user.email",value:e.email})}async deleteBranch(e){await ys({fs:this.fs,dir:this.dir,ref:e})}async listRemotes(){return Kh({fs:this.fs,dir:this.dir})}async addRemote(e,r){await Fh({fs:this.fs,dir:this.dir,remote:e,url:r})}async deleteRemote(e){await qh({fs:this.fs,dir:this.dir,remote:e})}async listStashes(){let e=await $r({fs:this.fs,dir:this.dir,op:"list"});return(Array.isArray(e)?e:typeof e=="string"?e.split(`
`).filter(n=>n.trim().length>0):[]).map((n,i)=>({index:i,label:n}))}async stashShowFiles(e){return[]}async stashPush(e){await $r({fs:this.fs,dir:this.dir,op:"push",message:e})}async stashApply(e){await $r({fs:this.fs,dir:this.dir,op:"apply",refIdx:e})}async stashPop(e){await $r({fs:this.fs,dir:this.dir,op:"pop",refIdx:e})}async stashDrop(e){await $r({fs:this.fs,dir:this.dir,op:"drop",refIdx:e})}};var W=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`,dp=W(`
  <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/>
  <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>
`),up=W(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <path d="M6 9v6"/>
  <path d="M18 9a9 9 0 0 1-9 9"/>
  <circle cx="18" cy="6" r="3"/>
`),fp=W(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="2" y1="12" x2="8" y2="12"/>
  <line x1="16" y1="12" x2="22" y2="12"/>
`),hp=W(`
  <circle cx="12" cy="12" r="10"/>
  <polyline points="12 6 12 12 16 14"/>
`),pp=W(`
  <rect x="2" y="4" width="20" height="6" rx="2"/>
  <rect x="2" y="14" width="20" height="6" rx="2"/>
  <line x1="6" y1="7" x2="6.01" y2="7"/>
  <line x1="6" y1="17" x2="6.01" y2="17"/>
`),uE=W(`
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
`),mp=W(`
  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
  <circle cx="12" cy="7" r="4"/>
`),Ki=W(`
  <path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.24H4a1 1 0 0 0-1 1v5.59a2 2 0 0 0 .59 1.41l9.58 9.59a2 2 0 0 0 2.82 0l4.59-4.59a2 2 0 0 0 .01-2.83Z"/>
  <circle cx="7.5" cy="7.5" r="1.5"/>
`),gp=W(`
  <rect x="3" y="4" width="18" height="4" rx="1"/>
  <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/>
  <line x1="10" y1="12" x2="14" y2="12"/>
`),fE=W(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M6 9v12"/>
  <path d="M18 15V9a9 9 0 0 0-9-9"/>
`),hE=W(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M13 6h3a2 2 0 0 1 2 2v7"/>
  <line x1="6" y1="9" x2="6" y2="21"/>
`),wp=W(`
  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
`),yp=W(`
  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
  <polyline points="9 12 11 14 15 10"/>
`),pE=W(`
  <line x1="12" y1="19" x2="12" y2="5"/>
  <polyline points="5 12 12 5 19 12"/>
`),mE=W(`
  <line x1="12" y1="5" x2="12" y2="19"/>
  <polyline points="19 12 12 19 5 12"/>
`),Yi=W(`
  <path d="M21.5 2v6h-6"/>
  <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
`),gE=W(`
  <circle cx="11" cy="11" r="8"/>
  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
`),wE=W(`
  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
`),yE=W(`
  <circle cx="12" cy="12" r="3"/>
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
`),Rt=W(`
  <polyline points="3 6 5 6 21 6"/>
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
`),bp='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',vp='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',Cn='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',xp='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',bE=W(`
  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
  <polyline points="13 2 13 9 20 9"/>
`),vE=W(`
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
  <polyline points="14 2 14 8 20 8"/>
  <line x1="12" y1="18" x2="12" y2="12"/>
  <line x1="9" y1="15" x2="15" y2="15"/>
`),_p=W(`
  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
`),Ep=W(`
  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
`),Ts=W(`
  <polyline points="9 6 15 12 9 18"/>
`),Cs=W(`
  <polyline points="6 9 12 15 18 9"/>
`);var kp=W(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <circle cx="18" cy="12" r="3"/>
  <path d="M6 9v6"/>
  <path d="M6 12h9"/>
`),Tp=W(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="12" y1="2" x2="12" y2="8"/>
  <line x1="12" y1="16" x2="12" y2="22"/>
`),Cp=W(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="18" cy="18" r="3"/>
  <path d="M6 9v9"/>
  <path d="M6 12h6a3 3 0 0 1 3 3v3"/>
`),xE=W(`
  <circle cx="12" cy="12" r="10"/>
  <circle cx="12" cy="12" r="6"/>
  <circle cx="12" cy="12" r="2"/>
`),Sp=W(`
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
  <path d="M3 3v5h5"/>
  <path d="M12 7v5l4 2"/>
`);var be=class{constructor(e){this.badgeEl=null;this.isOpen=e.defaultOpen??!0,this.onToggle=e.onToggle,this.highlightOpen=e.highlightOpen??!0,this.element=document.createElement("div"),this.element.className="gl-tile",this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl=document.createElement("button"),this.headerEl.type="button",this.headerEl.className="gl-tile__header",this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.headerEl.setAttribute("aria-controls",`gl-tile-body-${Math.random().toString(36).slice(2,9)}`),this.chevronEl=document.createElement("span"),this.chevronEl.className="gl-tile__chevron",this.chevronEl.innerHTML=this.isOpen?Cs:Ts,this.iconEl=document.createElement("span"),this.iconEl.className="gl-tile__icon",e.icon?this.iconEl.innerHTML=e.icon:this.iconEl.style.display="none",e.accentColor&&(this.iconEl.style.color=e.accentColor),this.titleEl=document.createElement("span"),this.titleEl.className="gl-tile__title",this.titleEl.textContent=e.title,this.headerEl.append(this.chevronEl,this.iconEl,this.titleEl),e.badge&&this.setBadge(e.badge),this.headerEl.addEventListener("click",()=>this.toggle()),this.bodyEl=document.createElement("div"),this.bodyEl.className="gl-tile__body",this.bodyEl.id=this.headerEl.getAttribute("aria-controls")||void 0,this.bodyEl.style.display=this.isOpen?"":"none",this.element.append(this.headerEl,this.bodyEl)}setIcon(e){e?(this.iconEl.innerHTML=e,this.iconEl.style.display=""):(this.iconEl.innerHTML="",this.iconEl.style.display="none")}setAccentColor(e){this.iconEl.style.color=e??""}setBadge(e,r="default"){var n;e?(this.badgeEl||(this.badgeEl=document.createElement("span"),this.badgeEl.className="gl-tile__badge",this.headerEl.appendChild(this.badgeEl)),this.badgeEl.textContent=e,this.badgeEl.classList.toggle("gl-tile__badge--red",r==="red")):((n=this.badgeEl)==null||n.remove(),this.badgeEl=null)}toggle(e=!this.isOpen){var r;this.isOpen=e,this.render(),(r=this.onToggle)==null||r.call(this,this.isOpen)}setTitle(e){this.titleEl.textContent=e}setContent(e){if(this.bodyEl.innerHTML="",typeof e=="string"){this.bodyEl.textContent=e;return}let r=Array.isArray(e)?e:[e];for(let n of r)this.bodyEl.appendChild(n)}render(){this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.bodyEl.style.display=this.isOpen?"":"none",this.chevronEl.innerHTML=this.isOpen?Cs:Ts}};function ae(t="Carregando..."){let e=document.createElement("div");e.className="gl-loading";let r=document.createElement("span");r.className="gl-loading__spinner",r.setAttribute("aria-hidden","true"),e.appendChild(r);let n=document.createElement("p");return n.className="gl-loading__text",n.textContent=t,e.appendChild(n),e}var Ap={info:"var(--primary-text-color, #ccc)",warning:"var(--git-modified, #e2b93d)",error:"var(--error-text-color, #f44)",success:"var(--git-added, #3c3)",accent:"#fafafa"};function Ip(){let t=document.createElement("div");t.className="gl-statusbar",t.setAttribute("role","status"),t.setAttribute("aria-live","polite");let e=document.createElement("span");e.className="gl-statusbar__text",t.appendChild(e);function r(n,i="info"){e.textContent=n,e.style.color=Ap[i]??Ap.info}return{element:t,setStatus:r}}function T1(t){if(t&&typeof t=="object"&&"code"in t){let e=t.code;return typeof e=="string"?e:null}return null}function C1(t){return t instanceof Error?t.message:String(t)}var Rp={CheckoutConflictError:()=>({code:"CheckoutConflictError",title:"Mudan\xE7as n\xE3o commitadas",message:"Essa troca de branch sobrescreveria mudan\xE7as que voc\xEA ainda n\xE3o commitou. Fa\xE7a commit ou descarte essas mudan\xE7as antes de trocar."}),NotFoundError:t=>({code:"NotFoundError",title:"N\xE3o encontrado",message:`O Git n\xE3o encontrou algo que precisava (branch, commit ou objeto). ${t}`}),AlreadyExistsError:()=>({code:"AlreadyExistsError",title:"J\xE1 existe",message:"J\xE1 existe uma tag (ou branch) com esse nome. Escolha outro nome ou apague a existente antes de criar de novo."})};function Xi(t){let e=C1(t),r=T1(t);return r&&r in Rp?Rp[r](e):{code:r,title:"Erro do Git",message:e}}var S1={success:2500,info:3e3,warning:3500,error:4500},A1={success:bp,info:vp,warning:Cn,error:xp},I1=3,ct=null;function R1(){return ct!=null&&ct.isConnected?(document.body.lastElementChild!==ct&&document.body.appendChild(ct),ct):(ct=document.createElement("div"),ct.className="gl-toast-stack",document.body.appendChild(ct),ct)}function Ji(t,e){let r=e.trim()||"Opera\xE7\xE3o conclu\xEDda",n=R1();for(;n.children.length>=I1;){let d=n.firstElementChild;d!=null&&d._dismissTimer&&clearTimeout(d._dismissTimer),d==null||d.remove()}let i=document.createElement("div");i.className=`gl-toast gl-toast--${t}`,i.setAttribute("role",t==="error"?"alert":"status");let a=document.createElement("span");a.className="gl-toast__icon",a.innerHTML=A1[t],a.setAttribute("aria-hidden","true");let o=document.createElement("span");o.className="gl-toast__text",o.textContent=r,i.append(a,o),n.appendChild(i);let s=S1[t],l=!1,c=()=>{if(l)return;l=!0,i.classList.add("gl-toast--leaving");let d=()=>{i.remove(),n.children.length||n.remove()},u=setTimeout(d,400);i.addEventListener("animationend",()=>{clearTimeout(u),d()},{once:!0})};i._dismissTimer=setTimeout(c,s),i.addEventListener("click",()=>{i._dismissTimer&&clearTimeout(i._dismissTimer),c()},{once:!0})}function ke(t){Ji("success",t)}function Op(t){Ji("info",t)}function ve(t){Ji("warning",t)}function Ze(t){Ji("error",t)}function re(t,e){let r=Xi(t);console.error(`[git] code=${r.code??"desconhecido"}`,{originalError:t,parsedInfo:r});let n=r.title!=="Erro do Git";Ze(n||!e?r.message:e)}var O1=1e5;function P1(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s). A opera\xE7\xE3o pode ter ficado presa numa chamada de arquivo \u2014 tente novamente.`)),e))])}function Pp(t,e,r){let n=0,i={busy:!1},a=()=>{Qi(t,e,r,i,()=>n)};if(a(),!r)return()=>{n++};let o=r.store.subscribe(()=>{a()});return()=>{n++,o()}}async function Qi(t,e,r,n,i){let a=i();t.setContent(ae("Loading branches..."));let o,s;try{[o,s]=await Promise.all([e.listBranches(),e.currentBranch()])}catch(l){if(a!==i())return;console.error("[BranchTile] falha ao carregar branches:",l),t.setContent(M1(l,()=>Qi(t,e,r,n,i)));return}a===i()&&t.setContent(N1(t,e,o,s,r,n,i))}function N1(t,e,r,n,i,a,o){let s=document.createElement("div");if(s.className="gl-branch-tile",s.appendChild(B1(t,e,i,a,o)),r.length===0){let l=document.createElement("p");return l.className="gl-message",l.textContent="No Branch found.",s.appendChild(l),s}return s.appendChild($1(t,e,r,n,i,a,o)),s}function B1(t,e,r,n,i){let a=document.createElement("div");a.className="gl-branch-create";let o=document.createElement("button");o.type="button",o.className="gl-btn gl-btn--secondary gl-branch-create__toggle",o.textContent="New branch";let s=document.createElement("form");s.className="gl-branch-create__form",s.hidden=!0;let l=document.createElement("input");l.type="text",l.className="gl-branch-create__input",l.placeholder="branch-name",l.autocomplete="off",l.spellcheck=!1;let c=document.createElement("div");c.className="gl-branch-create__actions";let d=document.createElement("button");d.type="submit",d.className="gl-btn gl-btn--primary",d.textContent="Create";let u=document.createElement("button");u.type="button",u.className="gl-btn gl-btn--secondary",u.textContent="Cancel",c.append(d,u),s.append(l,c),a.append(o,s);let f=()=>{o.hidden=!0,s.hidden=!1,l.value="",l.focus()},h=()=>{s.hidden=!0,o.hidden=!1};o.addEventListener("click",f),u.addEventListener("click",h),s.addEventListener("submit",m=>{m.preventDefault();let x=l.value.trim();x&&p(x)});async function p(m){if(n.busy)return;n.busy=!0,l.disabled=!0,d.disabled=!0,u.disabled=!0;let x=d.textContent;d.textContent="Creating...";try{await e.createBranch(m,!0),await(r==null?void 0:r.tick()),r||await Qi(t,e,r,n,i)}catch(w){l.disabled=!1,d.disabled=!1,u.disabled=!1,d.textContent=x,re(w,`N\xE3o foi poss\xEDvel criar a branch "${m}"`)}finally{n.busy=!1}}return a}function $1(t,e,r,n,i,a,o){let s=document.createElement("ul");s.className="gl-branch-list";for(let l of r){let c=l===n,d=document.createElement("li");d.className="gl-branch-item"+(c?" gl-branch-item--current":""),d.setAttribute("role",c?"presentation":"button"),d.tabIndex=c?-1:0;let u=document.createElement("span");u.className="gl-branch-item__dot",u.setAttribute("aria-hidden","true"),d.appendChild(u);let f=document.createElement("span");if(f.className="gl-branch-item__label",f.textContent=l,d.appendChild(f),c){let h=document.createElement("span");h.className="gl-branch-item__badge",h.textContent="current",d.appendChild(h)}else{let h=()=>{F1(t,e,l,d,s,i,a,o)};d.addEventListener("click",h),d.addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),h())})}s.appendChild(d)}return s}async function F1(t,e,r,n,i,a,o,s){if(o.busy)return;o.busy=!0,i.classList.add("gl-branch-list--busy");let l=n.querySelector(".gl-branch-item__label"),c=(l==null?void 0:l.textContent)??r;l&&(l.textContent=`Trocando para ${r}...`);let d=!1;try{await P1(e.checkoutBranch(r,u=>{if(d||!l)return;let f=u.total&&u.total>0?` (${u.loaded}/${u.total})`:"";l.textContent=`Switching to ${r}...${f}`}),O1,`switch to "${r}"`),await(a==null?void 0:a.tick()),a||await Qi(t,e,a,o,s)}catch(u){d=!0,n.isConnected&&(i.classList.remove("gl-branch-list--busy"),l!=null&&l.isConnected&&(l.textContent=c)),a==null||a.tick(),re(u)}finally{o.busy=!1}}function M1(t,e){let r=document.createElement("div");r.className="gl-branch-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Error loading branches: ${i}`,r.appendChild(n);let a=document.createElement("button");return a.type="button",a.className="gl-btn gl-btn--secondary",a.textContent="Try again",a.addEventListener("click",e),r.appendChild(a),r}var Np=new Map([["0-2-0",{symbol:"U",color:"var(--git-untracked)",desc:"Untracked"}],["0-2-2",{symbol:"A",color:"var(--git-added)",desc:"Added"}],["0-2-3",{symbol:"A",color:"var(--git-added)",desc:"Added, with unstaged changes"}],["0-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Added, then deleted from disk"}],["1-2-1",{symbol:"M",color:"var(--git-modified)",desc:"Modified (unstaged)"}],["1-2-2",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged)"}],["1-2-3",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged) with unstaged"}],["1-1-3",{symbol:"M",color:"var(--git-modified)",desc:"Staged change reverted on disk"}],["1-0-1",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (unstaged)"}],["1-0-0",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (staged)"}],["1-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Modified (staged), then deleted from disk"}],["1-1-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file kept on disk)"}],["1-2-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file modified on disk)"}],["default",{symbol:"??",color:"var(--git-ignored)",desc:"Unknown"}]]);function Bp(t){return Np.get(t)??Np.get("default")}function L1(t){var e;try{let r=acode.require("helpers");return((e=r==null?void 0:r.getIconForFile)==null?void 0:e.call(r,t))||"icon-file"}catch{return"icon-file"}}function Fp(t){let e=t.lastIndexOf("/");return e===-1?{dir:"",base:t}:{dir:t.slice(0,e+1),base:t.slice(e+1)}}async function D1(t,e){var i;if(e.workdir===0){(i=window.toast)==null||i.call(window,"Arquivo removido do working dir \u2014 nada para abrir.",3e3);return}let r;try{r=Z.pathToUri(`${t.dir}/${e.filepath}`)}catch(a){console.error("[ChangesTile] falha ao montar URI:",e.filepath,a),re(a);return}let n=editorManager.getFile(r,"uri");if(n){editorManager.switchFile(n.id);return}try{let a=await acode.fsOperation(r).readFile("utf8"),{base:o}=Fp(e.filepath);acode.newEditorFile(o,{uri:r,text:a,render:!0})}catch(a){console.error("[ChangesTile] falha ao abrir arquivo:",e.filepath,a),re(a)}}function Mp(t,e,r,n){let i=new Ke([]),a=[],o=0,s={unstaged:l("unstaged","Nenhuma mudan\xE7a no working dir."),staged:l("staged","Nenhum arquivo staged.")};function l(A,O){let F=document.createElement("div");F.className="gl-changes";let N=document.createElement("div");N.className="gl-changes-toolbar";let H=document.createElement("button");H.type="button",H.className="gl-changes-toolbar__btn",H.innerHTML=Yi,H.setAttribute("aria-label","Atualizar"),H.title="Atualizar",H.addEventListener("click",()=>{x()}),N.appendChild(H);let D=null;A==="unstaged"&&(D=document.createElement("button"),D.type="button",D.className="gl-btn gl-btn--secondary gl-changes-toolbar__stage-all",D.textContent="Adicionar tudo",D.hidden=!0,D.addEventListener("click",()=>{P(D)}),N.appendChild(D));let me=document.createElement("p");me.className="gl-message",me.textContent=O,me.hidden=!0,me.style.display="none";let J=document.createElement("ul");return J.className="gl-changes-list",J.hidden=!0,J.style.display="none",F.append(N,me,J),{wrapper:F,listEl:J,emptyEl:me,stageAllBtn:D,items:new Map}}function c(A){let O=s[A],F=A==="unstaged"?t:e,N=O.items.size;O.listEl.hidden=N===0,O.listEl.style.display=N===0?"none":"",O.emptyEl.hidden=N!==0,O.emptyEl.style.display=N!==0?"none":"",O.stageAllBtn&&(O.stageAllBtn.hidden=N===0),F.setBadge(N?String(N):null)}function d(A,O){if(!O)return;let F=s[A],N=F.items.get(O.filepath),H=A==="unstaged"?O.unstaged:O.staged;if(N&&(N.remove(),F.items.delete(O.filepath)),H){let D=y(O,A);F.items.set(O.filepath,D),F.listEl.appendChild(D)}c(A)}function u(A,O){let F=s[A],N=F.items.get(O);N&&(N.remove(),F.items.delete(O),c(A))}function f(A){a=A;for(let O of["unstaged","staged"]){let F=s[O];F.listEl.innerHTML="",F.items.clear();for(let N of A){if(!(O==="unstaged"?N.unstaged:N.staged))continue;let D=y(N,O);F.items.set(N.filepath,D),F.listEl.appendChild(D)}c(O)}t.setContent(s.unstaged.wrapper),e.setContent(s.staged.wrapper),i.set(a.filter(O=>O.staged))}function h(A,O){let F=a.findIndex(N=>N.filepath===A);O?F===-1?a.push(O):a[F]=O:F!==-1&&a.splice(F,1),O?(d("unstaged",O),d("staged",O)):(u("unstaged",A),u("staged",A)),i.set(a.filter(N=>N.staged))}let p=!1,m=!1,x=async()=>{if(p){m=!0;return}p=!0;let A=++o;t.setContent(ae("Loading Changes...")),e.setContent(ae("Loading Staged..."));try{let O=await r.status();if(A!==o)return;f(O)}catch(O){if(A!==o)return;console.error("[ChangesTile] falha ao carregar status:",O);let F=()=>{x()};t.setContent($p(O,F)),e.setContent($p(O,F)),t.setBadge(null),e.setBadge(null),i.set([])}finally{p=!1,m&&(m=!1,x())}},w=async A=>{let O=o;try{let F=await r.statusOne(A);if(O!==o)return;h(A,F)}catch(F){if(O!==o)return;console.error("[ChangesTile] falha ao atualizar status de",A,F),re(F)}};x();let _=[];n&&_.push(n.store.subscribe(()=>{x()}));let S=null,k=null,E=A=>{if(!(A!=null&&A.uri))return;let O;try{let F=Z.uriToPath(A.uri),N=r.dir.endsWith("/")?r.dir:`${r.dir}/`;if(!F.startsWith(N))return;O=F.slice(N.length)}catch{return}S&&k===O&&clearTimeout(S),k=O,S=setTimeout(()=>{w(O)},900)},I=()=>{try{editorManager.on("save-file",E),_.push(()=>editorManager.off("save-file",E))}catch(A){console.error("[ChangesTile] editorManager indispon\xEDvel ao montar 'save-file', tentando de novo:",A),setTimeout(I,0)}};I();let g=()=>{S&&clearTimeout(S),m=!1,o++,p=!1;for(let A of _)A()};function y(A,O){let{symbol:F,color:N,desc:H}=Bp(A.key),{dir:D,base:me}=Fp(A.filepath),J=document.createElement("li");J.className="gl-changes-item",J.setAttribute("role","button"),J.tabIndex=0;let ue=()=>{D1(r,A)};J.addEventListener("click",ue),J.addEventListener("keydown",He=>{(He.key==="Enter"||He.key===" ")&&(He.preventDefault(),ue())});let ne=document.createElement("span");ne.className=`file-icon gl-changes-item__file-icon ${L1(me)}`,ne.setAttribute("aria-hidden","true"),J.appendChild(ne);let ge=document.createElement("span");ge.className="gl-changes-item__status",ge.style.color=N,ge.textContent=F,ge.title=H,ge.setAttribute("aria-hidden","true"),J.appendChild(ge);let ee=document.createElement("span");ee.className="gl-changes-item__path gl-changes-item__path--stacked",ee.title=A.filepath;let Te=document.createElement("span");if(Te.className="gl-changes-item__base",Te.textContent=me,ee.appendChild(Te),D){let He=document.createElement("span");He.className="gl-changes-item__dir",He.textContent=D.replace(/\/$/,""),ee.appendChild(He)}J.appendChild(ee);let Q=document.createElement("span");return Q.className="gl-changes-item__actions",O==="unstaged"?(Q.appendChild(v("+","Add to stage","gl-changes-item__action--stage",()=>{b(A,J)})),Q.appendChild(v(Rt,"Discard changes","gl-changes-item__action--discard",()=>{C(A,J)},!0))):Q.appendChild(v("\u2013","Remove to stage","gl-changes-item__action--unstage",()=>{T(A,J)})),J.appendChild(Q),J}function v(A,O,F,N,H=!1){let D=document.createElement("button");return D.type="button",D.className=`gl-changes-item__action ${F}`,H?D.innerHTML=A:D.textContent=A,D.setAttribute("aria-label",O),D.title=O,D.addEventListener("click",me=>{me.stopPropagation(),N()}),D}async function b(A,O){O.classList.add("gl-changes-item--busy");try{A.workdir===0?await r.remove(A.filepath):await r.add(A.filepath),await w(A.filepath)}catch(F){O.classList.remove("gl-changes-item--busy"),re(F)}}async function T(A,O){O.classList.add("gl-changes-item--busy");try{await r.unstage(A.filepath),await w(A.filepath)}catch(F){O.classList.remove("gl-changes-item--busy"),re(F)}}async function C(A,O){if(confirm(`Descartar as mudan\xE7as em "${A.filepath}"?

Isso n\xE3o pode ser desfeito.`)){O.classList.add("gl-changes-item--busy");try{await r.discardChanges(A.filepath,A.head===0),await w(A.filepath)}catch(N){O.classList.remove("gl-changes-item--busy"),re(N)}}}async function P(A){let O=a.filter(N=>N.unstaged);A.disabled=!0;let F=A.textContent;A.textContent="Adding...";try{for(let N of O)N.workdir===0?await r.remove(N.filepath):await r.add(N.filepath);await x(),A.disabled=!1,A.textContent=F}catch(N){A.disabled=!1,A.textContent=F,re(N)}}return{unsubscribe:g,stagedStore:i,reload:x}}function $p(t,e){let r=document.createElement("div");r.className="gl-changes-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Try again: ${i}`,r.appendChild(n);let a=document.createElement("button");return a.type="button",a.className="gl-btn gl-btn--secondary",a.textContent="Try again",a.addEventListener("click",e),r.appendChild(a),r}function Lp(t,e){let r=document.createElement("div");r.className="gl-author-form";let n=document.createElement("input");n.type="text",n.placeholder="Nome (user.name)",n.className="gl-input gl-author-form__input",n.autocomplete="name";let i=document.createElement("input");i.type="email",i.placeholder="Email (user.email)",i.className="gl-input gl-author-form__input",i.autocomplete="email";let a=document.createElement("button");a.type="button",a.className="gl-btn gl-author-form__save",a.textContent="Salvar",r.append(n,i,a),t.setContent(r);let o=!1,s=!1;function l(u){s=u,a.disabled=u,a.textContent=u?"Salvando...":"Salvar"}async function c(){try{let u=await e.getAuthor();if(!u){o=!1,t.setBadge("!","red");return}n.value=u.name,i.value=u.email,o=!0,t.setBadge(null)}catch(u){console.warn("[AuthorTile] getAuthor falhou:",u),o=!1,t.setBadge("!","red")}}async function d(){if(s)return;let u=n.value.trim(),f=i.value.trim();if(!u||!f){ve("Preencha nome e email.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f)){ve("Email inv\xE1lido.");return}n.value=u,i.value=f,l(!0);try{await e.setAuthor({name:u,email:f}),o=!0,t.setBadge(null),ke("Autor salvo.")}catch(h){console.error("[AuthorTile] setAuthor falhou:",h),Ze("N\xE3o foi poss\xEDvel salvar o autor.")}finally{l(!1)}}return a.addEventListener("click",()=>{d()}),c(),{unsubscribe:()=>{},isConfigured:()=>o}}function Dp(t,e,r,n){let i=document.createElement("div");i.className="gl-commit-form";let a=document.createElement("textarea");a.className="gl-commit-message",a.placeholder="Mensagem do commit...",a.rows=3,a.setAttribute("aria-label","Mensagem do commit");let o=document.createElement("button");o.type="button",o.className="gl-btn",i.append(a,o),t.setContent(i);let s=!1,l=r.get().length,c=new Set;function d(){let h=a.value.trim().length>0,p=!s&&l>0&&h;o.disabled=!p,o.textContent=l===0?"Nada staged":`Commit (${l})`,t.setBadge(l>0?String(l):null)}async function u(){if(s)return;let h=a.value.trim();if(!h){ve("Escreva uma mensagem de commit.");return}if(l===0){ve("Nenhum arquivo staged.");return}if(!n()){ve("Configure o autor (nome + email) antes de commitar.");return}let p=await e.getAuthor();if(!p){ve("Configure o autor (nome + email) antes de commitar.");return}s=!0,d();try{await e.commit(h,p),a.value="",ke("Commit criado.");for(let m of c)m()}catch(m){re(m)}finally{s=!1,d()}}a.addEventListener("input",d),a.addEventListener("keydown",h=>{(h.ctrlKey||h.metaKey)&&h.key==="Enter"&&(h.preventDefault(),u())}),o.addEventListener("click",()=>{u()});let f=r.subscribe(h=>{l=h.length,d()});return d(),{unsubscribe:f,onCommit:h=>(c.add(h),()=>{c.delete(h)})}}function Fr(t,e={}){var l;let r=document.createElement("li");r.className="gl-commit-item";let n=document.createElement("span");n.className="gl-commit-item__hash",n.textContent=t.oid.slice(0,7),n.title=`Copiar hash completo (${t.oid})`,n.setAttribute("role","button"),n.setAttribute("tabindex","0");let i=()=>{var c;H1(t.oid).then(d=>{d&&Op(`Hash copiado: ${t.oid.slice(0,7)}`)}),(c=e.onClickHash)==null||c.call(e,t)};n.addEventListener("click",i),n.addEventListener("keydown",c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),i())});let a=document.createElement("span");a.className="gl-commit-item__message",a.textContent=t.message.split(`
`)[0],a.title=t.message;let o=document.createElement("span");o.className="gl-commit-item__meta",o.textContent=`${t.author.name} \xB7 ${Ss(t.author.timestamp)}`,r.append(n,a,o);let s=((l=e.tags)==null?void 0:l.filter(c=>c.oid===t.oid))??[];if(s.length>0){let c=document.createElement("span");c.className="gl-commit-item__tag";let d=s.slice(0,2).map(f=>f.name).join(", "),u=s.length>2?` +${s.length-2}`:"";c.textContent=`\u{1F3F7} ${d}${u}`,c.title=s.map(f=>f.name).join(`
`),o.appendChild(document.createTextNode(" \xB7 ")),o.appendChild(c)}return r}function de(t){let e=document.createElement("li");return e.className="gl-commit-empty",e.textContent=t,e}async function H1(t){var e,r;try{let n=(r=(e=window.acode)==null?void 0:e.require)==null?void 0:r.call(e,"clipboard");if(n!=null&&n.copy)return await n.copy(t),!0}catch{}try{return await navigator.clipboard.writeText(t),!0}catch(n){return console.warn("[commitItem] clipboard indispon\xEDvel:",n),!1}}function Ss(t){let r=Math.floor(Date.now()/1e3)-t;return r<60?"agora":r<3600?`${Math.floor(r/60)} min`:r<86400?`${Math.floor(r/3600)} h`:r<604800?`${Math.floor(r/86400)} d`:new Date(t*1e3).toLocaleDateString("pt-BR",{day:"2-digit",month:"short"})}var U1=30;function Hp(t,e){let r=document.createElement("ul");r.className="gl-commit-list",t.setContent(r);let n=0;async function i(){let o=++n;r.innerHTML="",r.appendChild(ae("Loading history..."));try{let[s,l]=await Promise.all([e.log({depth:U1}),e.listTags().catch(()=>[])]);if(o!==n)return;a(s,l)}catch(s){if(o!==n)return;console.error("[CommitsTile] log falhou:",s),r.innerHTML="",r.appendChild(de("Unable to load history.")),t.setBadge(null)}}function a(o,s){if(r.innerHTML="",t.setBadge(o.length?String(o.length):null),o.length===0){r.appendChild(de("No commits yet."));return}for(let l of o)r.appendChild(Fr(l,{tags:s}))}return i(),{unsubscribe:()=>{n++},reload:i}}function G1(t,e){let r;try{r=Z.uriToPath(t.uri)}catch(a){return console.warn("[FileHistoryTile] uriToPath falhou pra file.uri:",t.uri,a),null}let n=e.endsWith("/")?e:`${e}/`;return r.startsWith(n)&&r.slice(n.length)||null}var z1=30;function Up(t,e,r){let n=document.createElement("ul");n.className="gl-commit-list",t.setContent(n);let i=0;async function a(c){let d=++i;if(!c){t.setBadge(null),s("No file open.");return}let u=G1(c,e.dir);if(!u){t.setBadge(null),s("This file is not within the current repository.");return}n.innerHTML="",n.appendChild(ae("Carregando hist\xF3rico..."));try{let f=await e.log({filepath:u,depth:z1});if(d!==i)return;o(f)}catch(f){if(d!==i)return;if(Xi(f).code==="NotFoundError"){t.setBadge(null),s("No commit has touched this file yet.");return}console.error("[FileHistoryTile] log falhou:",f,{filepath:u}),t.setBadge(null),s("Unable to load the history for this file.")}}function o(c){if(n.innerHTML="",t.setBadge(c.length?String(c.length):null),c.length===0){s("No commit has touched this file yet.");return}for(let d of c)n.appendChild(Fr(d))}function s(c){n.innerHTML="",n.appendChild(de(c))}a(r.get());let l=r.subscribe(c=>{a(c)});return{unsubscribe:()=>{i++,l()}}}function Gp(t,e){let r=document.createElement("div");r.className="gl-tags";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let a=document.createElement("button");a.type="button",a.className="gl-tags-toolbar__btn",a.title="Recarregar tags",a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>',a.addEventListener("click",()=>{y()});let o=document.createElement("button");o.type="button",o.className="gl-tags-toolbar__btn",o.title="Nova tag",o.setAttribute("aria-label","Nova tag"),o.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',o.setAttribute("aria-expanded","false"),o.addEventListener("click",()=>_()),n.append(i,o,a);let s=document.createElement("div");s.className="gl-tags-form",s.hidden=!0;let l=document.createElement("input");l.type="text",l.className="gl-tags-form__name",l.placeholder="Nome da tag (ex.: v1.0.0)",l.setAttribute("aria-label","Nome da tag");let c=document.createElement("label");c.className="gl-tags-form__checkbox";let d=document.createElement("input");d.type="checkbox";let u=document.createElement("span");u.textContent="Anotada (com mensagem)",c.append(d,u);let f=document.createElement("textarea");f.className="gl-tags-form__message",f.placeholder="Mensagem da tag...",f.rows=3,f.hidden=!0,f.setAttribute("aria-label","Mensagem da tag"),d.addEventListener("change",()=>{f.hidden=!d.checked,d.checked&&f.focus()});let h=document.createElement("div");h.className="gl-tags-form__actions";let p=document.createElement("button");p.type="button",p.className="gl-btn gl-btn--secondary",p.textContent="Cancelar",p.addEventListener("click",()=>w());let m=document.createElement("button");m.type="button",m.className="gl-btn",m.textContent="Criar tag",m.addEventListener("click",()=>{E()}),h.append(p,m),s.append(l,c,f,h);function x(){s.hidden=!1,o.setAttribute("aria-expanded","true"),l.focus()}function w(){s.hidden=!0,o.setAttribute("aria-expanded","false"),l.value="",f.value="",d.checked=!1,f.hidden=!0,o.focus()}function _(){s.hidden?x():w()}function S(C){if(!C)return"Escreva um nome pra tag.";if(C==="@")return"Nome de tag inv\xE1lido.";if(C.startsWith("-"))return'Nome de tag n\xE3o pode come\xE7ar com "-".';if(C.startsWith("/")||C.endsWith("/"))return'Nome de tag n\xE3o pode come\xE7ar nem terminar com "/".';if(C.endsWith("."))return'Nome de tag n\xE3o pode terminar com ".".';if(C.includes(".."))return'Nome de tag n\xE3o pode conter "..".';if(C.includes("@{"))return'Nome de tag n\xE3o pode conter "@{".';if(/\s/.test(C))return"Nome de tag n\xE3o pode conter espa\xE7os.";if(/[~^:?*\\[\]]/.test(C))return"Nome de tag inv\xE1lido: sem ~ ^ : ? * [ ] \\ .";for(let P of C.split("/"))if(P.endsWith(".lock"))return'Componente de nome n\xE3o pode terminar com ".lock".';return null}let k=!1;async function E(){if(k)return;let C=l.value.trim(),P=S(C);if(P){ve(P);return}let A=d.checked,O=f.value.trim();if(A&&!O){ve("Tag anotada precisa de uma mensagem.");return}let F=null;if(A&&(F=await e.getAuthor(),!F)){ve("Configure o autor (nome + email) antes de criar uma tag anotada.");return}k=!0,m.disabled=!0,m.textContent="Criando...";try{await e.createTag({name:C,annotated:A,message:A?O:void 0,tagger:F??void 0}),ke(`Tag "${C}" criada.`),w(),await y()}catch(N){console.error("[TagsTile] createTag falhou:",N),re(N,`N\xE3o foi poss\xEDvel criar a tag "${C}".`)}finally{k=!1,m.disabled=!1,m.textContent="Criar tag"}}let I=document.createElement("ul");I.className="gl-tags-list",r.append(n,s,I),t.setContent(r);let g=0;async function y(){let C=++g;I.innerHTML="",I.appendChild(ae("Carregando tags..."));try{let P=await e.listTags();if(C!==g)return;let A=await q1(e,P);if(C!==g)return;v(P,A)}catch(P){if(C!==g)return;console.error("[TagsTile] listTags falhou:",P),t.setBadge(null),i.textContent="erro",I.innerHTML="",I.appendChild(de("N\xE3o foi poss\xEDvel carregar as tags."))}}function v(C,P){if(I.innerHTML="",i.textContent=C.length===0?"nenhuma":`${C.length} tag${C.length>1?"s":""}`,t.setBadge(C.length?String(C.length):null),C.length===0){I.appendChild(de("Nenhuma tag neste reposit\xF3rio."));return}let A=[...C].sort((O,F)=>{let N=P.get(O.oid),H=P.get(F.oid);return N&&H?H.author.timestamp-N.author.timestamp:N?-1:H?1:O.name.localeCompare(F.name)});for(let O of A)I.appendChild(b(O,P.get(O.oid)))}function b(C,P){let A=document.createElement("li");A.className="gl-tags-item";let O=document.createElement("span");O.className="gl-tags-item__icon",O.innerHTML=Ki,O.setAttribute("aria-hidden","true");let F=document.createElement("div");F.className="gl-tags-item__body";let N=document.createElement("div");N.className="gl-tags-item__name",N.textContent=C.name;let H=document.createElement("div");if(H.className="gl-tags-item__meta",P){let me=P.message.split(`
`)[0];H.textContent=`${C.oid.slice(0,7)} \xB7 ${me} \xB7 ${Ss(P.author.timestamp)}`,H.title=`${P.author.name} <${P.author.email}>
${P.message}`}else H.textContent=C.oid.slice(0,7),H.title="Commit alvo n\xE3o p\xF4de ser carregado";F.append(N,H);let D=document.createElement("button");return D.type="button",D.className="gl-tags-item__action gl-tags-item__action--delete",D.title=`Deletar tag "${C.name}"`,D.setAttribute("aria-label",`Deletar tag ${C.name}`),D.innerHTML=Rt,D.addEventListener("click",()=>{T(C,A,D)}),A.append(O,F,D),A}async function T(C,P,A){if(window.confirm(`Deletar a tag "${C.name}"?`)){P.classList.add("gl-tags-item--busy"),A.disabled=!0;try{await e.deleteTag(C.name),ke(`Tag "${C.name}" deletada.`),await y()}catch(F){P.classList.remove("gl-tags-item--busy"),A.disabled=!1,console.error("[TagsTile] deleteTag falhou:",F),re(F,`N\xE3o foi poss\xEDvel deletar "${C.name}".`)}}}return y(),{unsubscribe:()=>{g++},reload:y}}var j1=4;async function q1(t,e){let r=new Map,n=[...new Set(e.map(o=>o.oid))],i=0;async function a(){for(;i<n.length;){let o=i++,s=n[o];try{let[l]=await t.log({ref:s,depth:1});l&&r.set(s,l)}catch(l){console.warn(`[TagsTile] falha ao ler commit ${s}:`,l)}}}return await Promise.all(Array.from({length:Math.min(j1,n.length)},()=>a())),r}var W1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h.79a4.5 4.5 0 1 1 0 9Z"/></svg>',Z1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>',V1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>';function zp(t,e){let r=document.createElement("div");r.className="gl-remote";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let a=document.createElement("button");a.type="button",a.className="gl-changes-toolbar__btn",a.title="Recarregar remotes",a.innerHTML=Z1,a.addEventListener("click",()=>{k()});let o=document.createElement("button");o.type="button",o.className="gl-changes-toolbar__btn",o.title="Novo remote",o.setAttribute("aria-label","Novo remote"),o.setAttribute("aria-expanded","false"),o.innerHTML=V1,o.addEventListener("click",()=>m()),n.append(i,o,a);let s=document.createElement("div");s.className="gl-tags-form",s.hidden=!0;let l=document.createElement("input");l.type="text",l.className="gl-tags-form__name",l.placeholder="Nome (ex.: origin)",l.setAttribute("aria-label","Nome do remote");let c=document.createElement("input");c.type="text",c.className="gl-tags-form__name",c.placeholder="URL (ex.: https://github.com/usuario/repo.git)",c.setAttribute("aria-label","URL do remote");let d=document.createElement("div");d.className="gl-tags-form__actions";let u=document.createElement("button");u.type="button",u.className="gl-btn gl-btn--secondary",u.textContent="Cancelar",u.addEventListener("click",()=>p());let f=document.createElement("button");f.type="button",f.className="gl-btn",f.textContent="Adicionar",f.addEventListener("click",()=>{w()}),d.append(u,f),s.append(l,c,d);function h(){s.hidden=!1,o.setAttribute("aria-expanded","true"),l.focus()}function p(){s.hidden=!0,o.setAttribute("aria-expanded","false"),l.value="",c.value=""}function m(){s.hidden?h():p()}let x=!1;async function w(){if(x)return;let y=l.value.trim(),v=c.value.trim();if(!y){ve("Escreva um nome pro remote.");return}if(/[\s~^:?*\\[\]]/.test(y)){ve("Nome de remote inv\xE1lido: sem espa\xE7os nem ~ ^ : ? * [ ] \\ .");return}if(!v){ve("Escreva a URL do remote.");return}x=!0,f.disabled=!0,f.textContent="Adicionando...";try{await e.addRemote(y,v),ke(`Remote "${y}" adicionado.`),p(),await k()}catch(b){console.error("[RemoteTile] addRemote falhou:",b),re(b)}finally{x=!1,f.disabled=!1,f.textContent="Adicionar"}}let _=document.createElement("ul");_.className="gl-tags-list",r.append(n,s,_),t.setContent(r);let S=0;async function k(){let y=++S;try{let v=await e.listRemotes();if(y!==S)return;E(v)}catch(v){if(y!==S)return;console.error("[RemoteTile] listRemotes falhou:",v),t.setBadge(null),i.textContent="erro",_.innerHTML="",_.appendChild(de("N\xE3o foi poss\xEDvel carregar os remotes."))}}function E(y){if(_.innerHTML="",i.textContent=y.length===0?"nenhum":`${y.length} remote${y.length>1?"s":""}`,t.setBadge(y.length?String(y.length):null),y.length===0){_.appendChild(de('Nenhum remote configurado. Toque em "+" pra adicionar um.'));return}for(let v of y)_.appendChild(I(v))}function I(y){let v=document.createElement("li");v.className="gl-tags-item";let b=document.createElement("span");b.className="gl-tags-item__icon",b.innerHTML=W1,b.setAttribute("aria-hidden","true");let T=document.createElement("div");T.className="gl-tags-item__body";let C=document.createElement("div");C.className="gl-tags-item__name",C.textContent=y.remote;let P=document.createElement("div");P.className="gl-tags-item__meta",P.textContent=y.url,P.title=y.url,T.append(C,P);let A=document.createElement("button");return A.type="button",A.className="gl-tags-item__action gl-tags-item__action--delete",A.title=`Remover "${y.remote}"`,A.setAttribute("aria-label",`Remover remote ${y.remote}`),A.innerHTML=Rt,A.addEventListener("click",()=>{g(y,v,A)}),v.append(b,T,A),v}async function g(y,v,b){if(window.confirm(`Remover o remote "${y.remote}" (${y.url})?

Isso s\xF3 tira a refer\xEAncia local \u2014 n\xE3o apaga nada no servidor.`)){v.classList.add("gl-tags-item--busy"),b.disabled=!0;try{await e.deleteRemote(y.remote),ke(`Remote "${y.remote}" removido.`),await k()}catch(C){v.classList.remove("gl-tags-item--busy"),b.disabled=!1,console.error("[RemoteTile] deleteRemote falhou:",C),Ze(`N\xE3o foi poss\xEDvel remover "${y.remote}".`)}}}return k(),{unsubscribe:()=>{S++},reload:k}}var ea=3e4;function ta(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s).`)),e))])}var K1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2"/><path d="M10 12h4"/></svg>',Y1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',X1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6"/><path d="M21.34 15.57a10 10 0 1 1-.57-8.38"/></svg>',J1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>';function jp(t,e){let r=document.createElement("div");r.className="gl-stashes";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let a=document.createElement("button");a.type="button",a.className="gl-changes-toolbar__btn",a.title="Recarregar stashes",a.innerHTML=X1,a.addEventListener("click",()=>{S()});let o=document.createElement("button");o.type="button",o.className="gl-changes-toolbar__btn",o.title="Guardar mudan\xE7as (stash)",o.setAttribute("aria-label","Guardar mudan\xE7as"),o.setAttribute("aria-expanded","false"),o.innerHTML=J1,o.addEventListener("click",()=>p()),n.append(i,o,a);let s=document.createElement("div");s.className="gl-tags-form",s.hidden=!0;let l=document.createElement("input");l.type="text",l.className="gl-tags-form__name",l.placeholder="Mensagem do stash (opcional)",l.setAttribute("aria-label","Mensagem do stash");let c=document.createElement("div");c.className="gl-tags-form__actions";let d=document.createElement("button");d.type="button",d.className="gl-btn gl-btn--secondary",d.textContent="Cancelar",d.addEventListener("click",()=>h());let u=document.createElement("button");u.type="button",u.className="gl-btn",u.textContent="Guardar mudan\xE7as",u.addEventListener("click",()=>{x()}),c.append(d,u),s.append(l,c);function f(){s.hidden=!1,o.setAttribute("aria-expanded","true"),l.focus()}function h(){s.hidden=!0,o.setAttribute("aria-expanded","false"),l.value=""}function p(){s.hidden?f():h()}let m=!1;async function x(){if(!m){m=!0,u.disabled=!0,u.textContent="Guardando...";try{let b=l.value.trim();await ta(e.stashPush(b||void 0),ea,"guardar mudan\xE7as no stash"),ke("Mudan\xE7as guardadas no stash."),h(),await S()}catch(b){console.error("[StashesTile] stashPush falhou:",b),re(b)}finally{m=!1,u.disabled=!1,u.textContent="Guardar mudan\xE7as"}}}let w=document.createElement("ul");w.className="gl-tags-list",r.append(n,s,w),t.setContent(r);let _=0;async function S(){let b=++_;try{let T=await e.listStashes();if(b!==_)return;k(T)}catch(T){if(b!==_)return;console.error("[StashesTile] listStashes falhou:",T),t.setBadge(null),i.textContent="erro",w.innerHTML="",w.appendChild(de("N\xE3o foi poss\xEDvel carregar os stashes."))}}function k(b){if(w.innerHTML="",i.textContent=b.length===0?"nenhum":`(${b.length} stash${b.length>1?"es":""})`,t.setBadge(b.length?String(b.length):null),b.length===0){w.appendChild(de("Nenhum stash guardado."));return}for(let T of b)w.appendChild(I(T))}function E(b){let T=b.replace(/^stash@\{\d+\}:\s*/,"").trim();if(!T)return"Sem mensagem";let C=T.match(/^(?:WIP on|On)\s+[^:]+:\s*(.+)$/i);return C&&C[1].trim()?C[1].trim():T}function I(b){let T=document.createElement("li");T.className="gl-tags-item gl-stash-item";let C=document.createElement("span");C.className="gl-tags-item__icon",C.innerHTML=K1,C.setAttribute("aria-hidden","true");let P=document.createElement("div");P.className="gl-tags-item__body";let A=document.createElement("div");A.className="gl-tags-item__name",A.textContent=`stash@{${b.index}}`;let O=document.createElement("div");O.className="gl-tags-item__meta",O.textContent=E(b.label),O.title=b.label,P.append(A,O);let F=document.createElement("div");F.className="gl-changes-item__actions gl-stash-actions";let N=document.createElement("button");N.type="button",N.className="gl-tags-item__action gl-stash-action--primary",N.title="Aplicar e remover da lista (pop)",N.setAttribute("aria-label",`Aplicar e remover stash@{${b.index}}`),N.innerHTML=Y1,N.addEventListener("click",()=>{g(b,T,N)});let H=document.createElement("button");H.type="button",H.className="gl-tags-item__action",H.title="Aplicar sem remover da lista",H.setAttribute("aria-label",`Aplicar stash@{${b.index}} (manter na lista)`),H.textContent="A",H.addEventListener("click",()=>{y(b,T,H)});let D=document.createElement("button");return D.type="button",D.className="gl-tags-item__action gl-tags-item__action--delete",D.title="Descartar sem aplicar",D.setAttribute("aria-label",`Descartar stash@{${b.index}}`),D.innerHTML=Rt,D.addEventListener("click",()=>{v(b,T,D)}),F.append(N,H,D),T.append(C,P,F),T}async function g(b,T,C){if(window.confirm(`Aplicar stash@{${b.index}} e remover da lista?

Isso sobrescreve o working dir. Se der conflito, o isomorphic-git n\xE3o aborta sozinho \u2014 voc\xEA resolve na m\xE3o depois.`)){T.classList.add("gl-tags-item--busy"),C.disabled=!0;try{await ta(e.stashPop(b.index),ea,`aplicar e remover stash@{${b.index}}`),ke("Stash aplicado e removido."),await S()}catch(A){T.classList.remove("gl-tags-item--busy"),C.disabled=!1,console.error("[StashesTile] stashPop falhou:",A),re(A)}}}async function y(b,T,C){if(window.confirm(`Aplicar stash@{${b.index}} sem remover da lista?

Isso sobrescreve o working dir. Se der conflito, o isomorphic-git n\xE3o aborta sozinho \u2014 voc\xEA resolve na m\xE3o depois.`)){T.classList.add("gl-tags-item--busy"),C.disabled=!0;try{await ta(e.stashApply(b.index),ea,`aplicar stash@{${b.index}}`),ke("Stash aplicado (ainda est\xE1 na lista)."),await S()}catch(A){T.classList.remove("gl-tags-item--busy"),C.disabled=!1,console.error("[StashesTile] stashApply falhou:",A),re(A)}}}async function v(b,T,C){if(window.confirm(`Descartar stash@{${b.index}} sem aplicar?

Isso n\xE3o pode ser desfeito.`)){T.classList.add("gl-tags-item--busy"),C.disabled=!0;try{await ta(e.stashDrop(b.index),ea,`descartar stash@{${b.index}}`),ke("Stash descartado."),await S()}catch(A){T.classList.remove("gl-tags-item--busy"),C.disabled=!1,console.error("[StashesTile] stashDrop falhou:",A),Ze(`N\xE3o foi poss\xEDvel descartar stash@{${b.index}}.`)}}}return S(),{unsubscribe:()=>{_++},reload:S}}var Q1=200,ex=800,As=30,Is=100;function tx(t,e,r){if(!t||!e)return null;let n;if(t.startsWith("content://")||t.startsWith("file://"))try{n=Z.uriToPath(t)}catch{return null}else n=t;let i=Z.join(n,e),a=r.endsWith("/")?r:r+"/";if(!i.startsWith(a))return null;let o=i.slice(a.length);return o?o.replace(/^\/+|\/+$/g,""):null}function rx(t){try{let e=editorManager.editor;if(!e)return{filepath:null,lineNumber:null,lineContent:null};let r=editorManager.activeFile,n=tx((r==null?void 0:r.location)??null,(r==null?void 0:r.filename)??null,t),i=e.state.selection.main,a=e.state.doc.lineAt(i.head);return{filepath:n,lineNumber:a.number,lineContent:a.text}}catch{return{filepath:null,lineNumber:null,lineContent:null}}}function nx(t,e){return t.filepath===e.filepath&&t.lineNumber===e.lineNumber&&t.lineContent===e.lineContent}function qp(t,e,r){let n=document.createElement("div");n.className="gl-line-history";let i=document.createElement("div");i.className="gl-line-history__context",i.hidden=!0;let a=document.createElement("div");a.className="gl-line-history__preview",a.hidden=!0;let o=document.createElement("ul");o.className="gl-commit-list",n.append(i,a,o),t.setContent(n);let s={filepath:null,lineNumber:null,lineContent:null},l=null,c=null,d=0,u=As,f=typeof IntersectionObserver>"u",h=null;typeof IntersectionObserver<"u"&&(h=new IntersectionObserver(k=>{var I;let E=((I=k[k.length-1])==null?void 0:I.isIntersecting)??!1;E!==f&&(f=E,f?p():(c&&(clearTimeout(c),c=null),d++))}),h.observe(n));function p(){if(!f)return;let k=rx(e.dir);nx(k,s)||(s=k,u=As,d++,c&&clearTimeout(c),c=setTimeout(()=>{m()},ex))}async function m(){let k=++d,E=s;if(!E.filepath||E.lineNumber===null||E.lineContent===null){x();return}i.hidden=!1,i.textContent=`L${E.lineNumber}`,a.hidden=!1;let I=E.lineContent.trim()||"(blank line)";a.textContent=I.length>80?I.slice(0,77)+"...":I,a.title=E.lineContent,o.innerHTML="",o.appendChild(ae("Finding commit..."));let g=null;try{g=await e.blameLine(E.filepath,E.lineContent,E.lineNumber,u,()=>k!==d)}catch(y){if(k!==d)return;console.error("[LineHistoryTile] blameLine failed:",y),o.innerHTML="",o.appendChild(de("Unable to find line history."));return}if(k===d){if(o.innerHTML="",g==="uncommitted"){o.appendChild(de("Not committed yet.")),t.setBadge(null);return}if(!g){w();return}o.appendChild(Fr(g)),t.setBadge(null)}}function x(){i.hidden=!0,a.hidden=!0,o.innerHTML="",o.appendChild(de("No active file.")),t.setBadge(null)}function w(){if(o.innerHTML="",o.appendChild(de("No history for this line.")),t.setBadge(null),u<Is){let k=document.createElement("button");k.type="button",k.className="gl-btn gl-btn--secondary gl-line-history__deeper",k.textContent=`Search deeper (${Is})`,k.addEventListener("click",()=>{u=Is,m()});let E=document.createElement("li");E.className="gl-line-history__actions",E.appendChild(k),o.appendChild(E)}}let _=r==null?void 0:r.store.subscribe(()=>{p()});l=setInterval(p,Q1),p();function S(){l&&(clearInterval(l),l=null),c&&(clearTimeout(c),c=null),d++,h==null||h.disconnect(),_==null||_()}return{unsubscribe:S,reload:async()=>{e.clearBlameCache(),u=As,await m()}}}var ra=`# Segredos \u2014 nunca versione
.env
.env.*
!.env.example
*.pem
*.key

# Logs
*.log

# Sistema / editores
.DS_Store
Thumbs.db
.idea/
.vscode/
*.swp
`,Rs=[{id:"node",label:"Node / JS / TS",content:`# Depend\xEAncias
node_modules/

# Build (gerado \u2014 n\xE3o versione)
dist/
build/
out/
.parcel-cache/

# Testes / cache
coverage/
.eslintcache
.cache/

${ra}`},{id:"acode-plugin",label:"Plugin Acode",content:`# Depend\xEAncias
node_modules/
dist

# plugin.zip \xE9 gerado pelo pack \u2014 n\xE3o versione.
# dist/ fica versionado de prop\xF3sito: o Acode carrega o plugin dele.
plugin.zip

${ra}`},{id:"python",label:"Python",content:`__pycache__/
*.py[cod]
.venv/
venv/
*.egg-info/
.pytest_cache/
dist/
build/

${ra}`},{id:"basic",label:"B\xE1sico (qualquer projeto)",content:ra}],ix=`# Normaliza fim de linha (Termux, Windows e plugin)
* text=auto eol=lf

# Bin\xE1rios: sem diff/merge de texto
*.png binary
*.jpg binary
*.jpeg binary
*.gif binary
*.webp binary
*.pdf binary
*.zip binary
*.mp4 binary
`;function ax(t){return`# ${((t.split(/[\\/]/).filter(Boolean).pop()??"projeto").replace(/\.git$/,"")||"projeto").replace(/[`#*_[\]<>]/g,"")||"projeto"}

Descri\xE7\xE3o curta do projeto.

## Como rodar


## Como contribuir

`}var ox=[{title:"Commits pequenos e frequentes",text:"Um commit por ideia. Mensagem curta no imperativo, de prefer\xEAncia com prefixo: feat:, fix:, docs:, chore:."},{title:"Uma branch por tarefa",text:"Mantenha a main sempre funcionando e trabalhe em branches como feat/nome ou fix/nome."},{title:"Segredos nunca entram",text:"Tokens e .env ficam no .gitignore. Se um segredo j\xE1 foi commitado, revogue-o: apagar depois n\xE3o limpa o hist\xF3rico."},{title:".gitignore depois do fato",text:"Ele n\xE3o afeta arquivos que j\xE1 est\xE3o rastreados. Para parar de rastrear sem apagar do disco, use git rm --cached <arquivo> no Termux."},{title:"Revise antes de commitar",text:"Confira o Changes, fa\xE7a stage s\xF3 do que pertence ao commit e leia o resumo antes de confirmar."},{title:"Bin\xE1rios grandes",text:"Evite versionar imagens e v\xEDdeos pesados: o reposit\xF3rio s\xF3 cresce. Para isso existe Git LFS (dispon\xEDvel s\xF3 no Termux)."},{title:"Termux e plugin juntos",text:"Se o Termux mostrar 'mode change' em tudo, o modo dos arquivos divergiu. Use git config core.fileMode false ou normalize com update-index --chmod."},{title:"Pull antes do push",text:"Traga as mudan\xE7as do remoto antes de enviar as suas, para evitar conflito na hora errada."}];async function na(t){try{return await window.fs.promises.stat(t),!0}catch(e){if((e==null?void 0:e.code)==="ENOENT")return!1;let n=e instanceof Error?e:new Error(String(e));throw Object.assign(n,{path:t})}}async function Sn(t,e){try{return await e()}catch(r){return console.warn(`[StartGuide] verifica\xE7\xE3o falhou (${t}):`,r),null}}async function Os(t,e){try{await window.fs.promises.writeFile(t,e,{flag:"wx"});return}catch(r){let n=r==null?void 0:r.code;if(n==="EEXIST")return;if(n!=="EINVAL"&&n!=="ENOTSUP")throw r}await na(t)||await window.fs.promises.writeFile(t,e)}async function sx(t){let e=t.dir,r=await Sn(".gitignore",()=>na(`${e}/.gitignore`)),n=await Sn(".gitattributes",()=>na(`${e}/.gitattributes`)),i=await Sn("readme.md",()=>na(`${e}/readme.md`)),a=await Sn("author",async()=>await t.getAuthor()!==null),o=await Sn("remote",async()=>(await t.listRemotes()).length>0);return{gitignore:r,gitattributes:n,readme:i,author:a,remote:o}}function Wp(t,e,r={}){let n=document.createElement("div");n.className="gl-guide",t.setContent(n);let i=!1,a=!1,o=0,s=Rs[0].id;function l(p,m){let x=document.createElement("button");return x.type="button",x.className="gl-btn gl-btn--secondary gl-guide__btn",x.textContent=p,x.addEventListener("click",m),x}function c(p){var k;let m=document.createElement("div");m.className="gl-guide__item";let x=document.createElement("span");x.className="gl-guide__mark",p.state===!0?(x.textContent="\u2713",x.classList.add("is-done")):p.state===null?(x.textContent="?",x.classList.add("is-unknown")):x.textContent="\u25CB";let w=document.createElement("div");w.className="gl-guide__body";let _=document.createElement("div");_.className="gl-guide__title",_.textContent=p.title;let S=document.createElement("div");if(S.className="gl-guide__hint",S.textContent=p.state===null?"N\xE3o consegui verificar agora. Toque em atualizar.":p.state?p.doneHint:p.todoHint,w.append(_,S),p.state===!1&&((k=p.actions)!=null&&k.length)){let E=document.createElement("div");E.className="gl-guide__actions",E.append(...p.actions),w.appendChild(E)}return m.append(x,w),m}async function d(p,m){var x;try{await m(),(x=r.onFilesChanged)==null||x.call(r)}catch(w){let _=w instanceof Error?w.message:String(w);Ze(`${p}: ${_}`)}finally{i||f()}}function u(p){n.innerHTML="";let m=Object.values(p),x=m.filter(b=>b===!1).length,w=m.filter(b=>b===null).length;t.setBadge(x>0?String(x):w>0?"?":null);let _=document.createElement("div");_.className="gl-guide__header";let S=m.filter(b=>b===!0).length,k=document.createElement("span");k.className="gl-guide__progress",k.textContent=`${S}/${m.length} conclu\xEDdos`;let E=document.createElement("button");E.type="button",E.className="gl-btn gl-guide__refresh",E.setAttribute("aria-label","Atualizar"),E.innerHTML=Yi,E.addEventListener("click",()=>{f()}),_.append(k,E),n.appendChild(_);let I=document.createElement("select");I.className="gl-guide__select",I.setAttribute("aria-label","Modelo de .gitignore");for(let b of Rs){let T=document.createElement("option");T.value=b.id,T.textContent=b.label,T.selected=b.id===s,I.appendChild(T)}if(I.addEventListener("change",()=>{s=I.value}),n.appendChild(c({state:p.gitignore,title:".gitignore",doneHint:"Existe. Confira se cobre depend\xEAncias, builds e segredos.",todoHint:"Define o que o Git ignora: depend\xEAncias, builds e segredos.",actions:[I,l("Criar .gitignore",()=>{d("Erro ao criar .gitignore",async()=>{let b=Rs.find(T=>T.id===s);await Os(`${e.dir}/.gitignore`,b.content)})})]})),n.appendChild(c({state:p.gitattributes,title:".gitattributes",doneHint:"Existe.",todoHint:"Normaliza fim de linha e marca imagens/bin\xE1rios.",actions:[l("Criar .gitattributes",()=>{d("Erro ao criar .gitattributes",()=>Os(`${e.dir}/.gitattributes`,ix))})]})),p.gitattributes===!1){let b=document.createElement("div");b.className="gl-guide__hint gl-guide__note",b.textContent="O .gitattributes vale para o git do Termux; o plugin o ignora.",n.appendChild(b)}n.appendChild(c({state:p.readme,title:"readme.md",doneHint:"Existe.",todoHint:"Explica o que o projeto faz e como rodar.",actions:[l("Criar readme.md",()=>{d("Erro ao criar readme.md",()=>Os(`${e.dir}/readme.md`,ax(e.dir)))})]})),n.appendChild(c({state:p.author,title:"Autor (nome e e-mail)",doneHint:"Configurado.",todoHint:"Vai em todos os seus commits. Defina no tile Author."})),n.appendChild(c({state:p.remote,title:"Remoto (backup)",doneHint:"H\xE1 um remoto configurado.",todoHint:"C\xF3pia fora do celular. Adicione no tile Remote."}));let g=document.createElement("details");g.className="gl-guide__tips";let y=document.createElement("summary");y.textContent="Dicas de boas pr\xE1ticas",g.appendChild(y);let v=document.createElement("ul");for(let b of ox){let T=document.createElement("li"),C=document.createElement("strong");C.textContent=b.title,T.append(C,document.createTextNode(` \u2014 ${b.text}`)),v.appendChild(T)}g.appendChild(v),n.appendChild(g)}async function f(){if(i)return;let p=++o;n.innerHTML="",n.appendChild(ae("Verificando reposit\xF3rio..."));let m=await sx(e);i||p!==o||u(m)}let h=null;return typeof IntersectionObserver>"u"?(a=!0,f()):(h=new IntersectionObserver(p=>{var x;(((x=p[p.length-1])==null?void 0:x.isIntersecting)??!1)&&!a&&(a=!0,f())}),h.observe(n)),{unsubscribe:()=>{i=!0,o++,h==null||h.disconnect()},reload:f}}var ia=class{constructor(e){this.headWatcher=null;this.activeFileWatcher=null;this.changesHandle=null;this.cleanups=[];this.isVisible=!1;this.renderedReadyDir=null;this.statusBarHandle=null;this.contentEl=null;this.activeRepo=null;this.container=e,this.repoWatcher=new On,this.unsubscribeRepo=this.repoWatcher.subscribe(r=>this.render(r)),this.render(this.repoWatcher.get())}render(e){if(!(e.status==="ready"&&this.renderedReadyDir===e.dir))switch(this.teardownReady(),this.container.innerHTML="",this.renderedReadyDir=e.status==="ready"?e.dir:null,this.container.classList.add("gl-sidebar"),this.container.style.display="flex",this.container.style.flexDirection="column",this.container.style.height="100%",this.container.style.overflow="hidden",this.contentEl=document.createElement("div"),this.contentEl.className="gl-sidebar__content scroll",this.contentEl.style.flex="1",this.contentEl.style.overflowY="auto",this.contentEl.style.minHeight="0",this.statusBarHandle=Ip(),this.container.appendChild(this.contentEl),this.container.appendChild(this.statusBarHandle.element),e.status){case"loading":this.contentEl.appendChild(ae("Verificando reposit\xF3rio...")),this.statusBarHandle.setStatus("Verificando reposit\xF3rio...","info");break;case"no-folder":this.contentEl.appendChild(this.renderMessage("Nenhum diret\xF3rio aberto. Abra um projeto.","info",_p)),this.statusBarHandle.setStatus("Sem pasta aberta","info");break;case"multiple-folders":this.contentEl.appendChild(this.renderMessage("V\xE1rios diret\xF3rios abertos. Selecione apenas um.","warning",Cn)),this.statusBarHandle.setStatus("V\xE1rias pastas abertas","warning");break;case"not-a-repo":this.contentEl.appendChild(this.renderNotARepo(e.dir)),this.statusBarHandle.setStatus("N\xE3o \xE9 um reposit\xF3rio Git","warning");break;case"ready":this.contentEl.appendChild(this.renderReady(e.dir)),this.statusBarHandle.setStatus("Graph \xB7 Commits","accent");break}}renderMessage(e,r="info",n){let i=document.createElement("div");if(i.className=`gl-message gl-message--${r}`,n){let o=document.createElement("span");o.className="gl-message__icon",o.innerHTML=n,o.setAttribute("aria-hidden","true"),i.appendChild(o)}let a=document.createElement("span");return a.className="gl-message__text",a.textContent=e,i.appendChild(a),i}renderNotARepo(e){let r=document.createElement("div");r.className="gl-not-a-repo",r.appendChild(this.renderMessage("Diret\xF3rio atual n\xE3o \xE9 um reposit\xF3rio Git.","warning",Cn));let n=document.createElement("button");return n.type="button",n.className="gl-btn gl-btn--secondary",n.textContent="Iniciar reposit\xF3rio Git",n.addEventListener("click",()=>this.handleInit(e,n)),r.appendChild(n),r}async handleInit(e,r){r.disabled=!0,r.textContent="Iniciando...";try{await new Tn(e).initRepository(Vi),await this.repoWatcher.refreshNow()}catch(n){let i=n instanceof Error?n.message:String(n);Ze(`Erro ao iniciar reposit\xF3rio: ${i}`)}finally{r.isConnected&&(r.disabled=!1,r.textContent="Iniciar reposit\xF3rio Git")}}renderReady(e){let r=document.createElement("div");r.className="gl-ready";let n=new Tn(e);this.activeRepo=n,this.headWatcher=new Pn(n),this.isVisible&&this.headWatcher.start(),this.activeFileWatcher=new Nn;let i=new be({title:"Start Guide",defaultOpen:!1,icon:dp,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(i.element);let a=Wp(i,n,{onFilesChanged:()=>c.reload()});this.cleanups.push(a.unsubscribe);let o=new be({title:"Branch",defaultOpen:!1,icon:up,accentColor:"var(--accent-color)",highlightOpen:!0});o.setContent(ae("Carregando branches...")),r.appendChild(o.element),this.cleanups.push(Pp(o,n,this.headWatcher));let s=new be({title:"Changes",defaultOpen:!1,icon:wp,accentColor:"var(--accent-color)",highlightOpen:!0});s.setContent(ae("Carregando mudan\xE7as...")),r.appendChild(s.element);let l=new be({title:"Staged Files",defaultOpen:!1,icon:yp,accentColor:"var(--accent-color)",highlightOpen:!0});l.setContent(ae("Carregando staged...")),r.appendChild(l.element);let c=Mp(s,l,n,this.headWatcher);this.changesHandle=c,this.cleanups.push(c.unsubscribe);let d=new be({title:"Author",defaultOpen:!1,icon:mp,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(d.element);let u=Lp(d,n);this.cleanups.push(u.unsubscribe);let f=new be({title:"Commit",defaultOpen:!1,icon:fp,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(f.element);let h=Dp(f,n,c.stagedStore,u.isConfigured);this.cleanups.push(h.unsubscribe);let p=new be({title:"Commits Recentes",defaultOpen:!1,icon:hp,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(p.element);let m=Hp(p,n);this.cleanups.push(m.unsubscribe),this.cleanups.push(h.onCommit(()=>{c.reload(),m.reload()}));let x=new be({title:"File History",defaultOpen:!1,icon:Sp,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(x.element);let w=Up(x,n,this.activeFileWatcher);this.cleanups.push(w.unsubscribe);let _=new be({title:"Line History",defaultOpen:!1,icon:Ep,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(_.element);let S=qp(_,n,this.activeFileWatcher);this.cleanups.push(S.unsubscribe);let k=new be({title:"Tags",defaultOpen:!1,icon:Ki,accentColor:"var(--accent-color)",highlightOpen:!0});k.setContent(ae("Carregando tags...")),r.appendChild(k.element);let E=Gp(k,n);this.cleanups.push(E.unsubscribe),this.cleanups.push(h.onCommit(()=>{E.reload()}));let I=new be({title:"Remote",defaultOpen:!1,icon:pp,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(I.element);let g=zp(I,n);this.cleanups.push(g.unsubscribe);let y=new be({title:"Stashes",defaultOpen:!1,icon:gp,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(y.element);let v=jp(y,n);this.cleanups.push(v.unsubscribe);let b=[{title:"Graphs",defaultOpen:!1,icon:kp,accentColor:"var(--git-ignored)",highlightOpen:!0},{title:"Details Commits",defaultOpen:!1,icon:Tp,accentColor:"var(--git-ignored)",highlightOpen:!0},{title:"Commits Graphs",defaultOpen:!1,icon:Cp,accentColor:"var(--git-ignored)",highlightOpen:!0}];for(let T of b){let C=new be(T);C.setContent("Em constru\xE7\xE3o..."),r.appendChild(C.element)}return this.cleanups.push(h.onCommit(()=>{c.reload(),m.reload(),E.reload(),S.reload()})),r}teardownReady(){var e,r;for(let n of this.cleanups)try{n()}catch(i){console.warn("[Sidebar] erro em cleanup:",i)}this.cleanups=[],(e=this.activeFileWatcher)==null||e.destroy(),this.activeFileWatcher=null,(r=this.headWatcher)==null||r.destroy(),this.headWatcher=null,this.changesHandle=null,this.activeRepo=null}setVisible(e){var r,n;this.isVisible=e,e?(r=this.headWatcher)==null||r.start():(n=this.headWatcher)==null||n.stop()}getActiveRepo(){return this.activeRepo}refreshHeadNow(){var e,r;(e=this.headWatcher)==null||e.tick(),(r=this.changesHandle)==null||r.reload()}destroy(){this.teardownReady(),this.unsubscribeRepo(),this.repoWatcher.destroy()}};function Vp(t){let e=new Map;for(let a of t)e.set(a.oid,a);let r=new Map;for(let a of e.values())for(let o of new Set(a.parent??[]))e.has(o)&&r.set(o,(r.get(o)??0)+1);let n=[...e.values()].filter(a=>!r.has(a.oid)),i=[];for(;n.length>0;){let a=0;for(let s=1;s<n.length;s++)n[s].author.timestamp>n[a].author.timestamp&&(a=s);let[o]=n.splice(a,1);i.push(o);for(let s of new Set(o.parent??[])){let l=e.get(s);if(!l)continue;let c=(r.get(s)??0)-1;r.set(s,c),c===0&&n.push(l)}}return i}function Zp(t){let e=t.indexOf(null);return e===-1?t.length:e}function Kp(t){let e=[],r=0;return t.map(n=>{let i=[],a=e.findIndex(c=>(c==null?void 0:c.oid)===n.oid),o=a===-1?Zp(e):a,s=a===-1?r++:e[o].color,l=o+1;for(e.forEach((c,d)=>{if(!c)return;let u=c.oid===n.oid?o:d;i.push({half:"top",from:d,to:u,color:c.color}),l=Math.max(l,d+1)}),e.forEach((c,d)=>{(c==null?void 0:c.oid)===n.oid&&(e[d]=null)}),e.forEach((c,d)=>{c&&i.push({half:"bottom",from:d,to:d,color:c.color})}),[...new Set(n.parent??[])].forEach((c,d)=>{let u=o;d>0?(u=e.findIndex(f=>(f==null?void 0:f.oid)===c),u===-1&&(u=Zp(e),e[u]={oid:c,color:r++})):e[o]={oid:c,color:s},i.push({half:"bottom",from:o,to:u,color:e[u].color}),l=Math.max(l,u+1)});e.length>0&&!e[e.length-1];)e.pop();return{commit:n,lane:o,color:s,segments:i,width:l}})}var Ps=50,aa=44,Ns=14,Yp=["#4a9eff","#f06c8a","#3ccb7f","#e2b93d","#b07cff","#ff8c42"],Bs="http://www.w3.org/2000/svg",$s=t=>Yp[t%Yp.length];async function cx(t,e){let n=["HEAD",...await t.listBranches()],i=await Promise.all(n.map(o=>t.log({ref:o,depth:e}).catch(()=>[]))),a=new Map;return n.forEach((o,s)=>{let l=i[s][0];s===0||!l||a.set(l.oid,[...a.get(l.oid)??[],o])}),{rows:Kp(Vp(i.flat())),refs:a,hasMore:i.some(o=>o.length===e)}}function Ot(t,e,r){let n=document.createElement(t);return n.style.cssText=e,r!==void 0&&(n.textContent=r),n}function lx(t,e){let r=document.createElementNS(Bs,"svg");r.setAttribute("width",String(e*Ns)),r.setAttribute("height",String(aa)),r.style.flexShrink="0";let n=o=>o*Ns+Ns/2,i=aa/2;for(let o of t.segments){let[s,l]=o.half==="top"?[0,i]:[i,aa],c=(s+l)/2,d=document.createElementNS(Bs,"path");d.setAttribute("d",`M ${n(o.from)} ${s} C ${n(o.from)} ${c} ${n(o.to)} ${c} ${n(o.to)} ${l}`),d.setAttribute("stroke",$s(o.color)),d.setAttribute("stroke-width","2"),d.setAttribute("fill","none"),r.appendChild(d)}let a=document.createElementNS(Bs,"circle");return a.setAttribute("cx",String(n(t.lane))),a.setAttribute("cy",String(i)),a.setAttribute("r","4"),a.setAttribute("fill",$s(t.color)),r.appendChild(a),r}function dx(t,e,r){let{commit:n}=t,i=Ot("div",`display:flex;align-items:center;gap:6px;height:${aa}px;padding:0 8px;`);i.appendChild(lx(t,e));let a=Ot("div","flex:1;min-width:0;"),o=Ot("div","display:flex;gap:4px;align-items:center;white-space:nowrap;font-size:13px;");for(let c of r)o.appendChild(Ot("span",`border:1px solid ${$s(t.color)};border-radius:8px;padding:0 6px;font-size:10px;`,c));o.appendChild(Ot("span","overflow:hidden;text-overflow:ellipsis;",n.message.split(`
`)[0]));let s=new Date(n.author.timestamp*1e3).toLocaleDateString(),l=Ot("div","font-size:11px;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",`${n.oid.slice(0,7)} \xB7 ${n.author.name} \xB7 ${s}`);return a.append(o,l),i.appendChild(a),i}function Xp(t){let e=0;async function r(n,i=Ps){let a=++e,o=s=>t.replaceChildren(Ot("p","padding:16px;text-align:center;",s));if(!n){o("Nenhum reposit\xF3rio ativo. Abra a aba Git Lens e tente de novo.");return}i===Ps&&o("Carregando hist\xF3rico...");try{let{rows:s,refs:l,hasMore:c}=await cx(n,i);if(a!==e)return;if(s.length===0){o("Nenhum commit ainda.");return}let d=Math.max(...s.map(f=>f.width)),u=document.createDocumentFragment();for(let f of s)u.appendChild(dx(f,d,l.get(f.commit.oid)??[]));if(c){let f=Ot("button","display:block;margin:12px auto;padding:8px 16px;","Carregar mais");f.addEventListener("click",()=>{r(n,i+Ps)}),u.appendChild(f)}t.replaceChildren(u)}catch(s){if(a!==e)return;console.error("[CommitGraph] falha ao carregar:",s),o("N\xE3o foi poss\xEDvel carregar o hist\xF3rico.")}}return{load:r}}var Jp="gitlens-page";function Qp(t){let e=acode.require("page"),r=acode.require("actionStack"),n=tag("span",{className:"icon back",onclick:()=>l()}),i=e("GitLens",{lead:n}),a=tag("div",{className:"gitlens-page__body scroll"});a.style.cssText="height:100%;overflow-y:auto;",i.appendBody(a);let o=Xp(a);function s(){r.push({id:Jp,action:l}),app.append(i),o.load(t())}function l(){r.remove(Jp),i.hide()}return i.show=s,{page:i,open:s,close:l}}var Fs=[{key:"userName",label:"Nome (git config)",type:"text"},{key:"userEmail",label:"Email (git config)",type:"email"},{key:"defaultRemote",label:"Remote padr\xE3o",type:"text"},{key:"defaultBranch",label:"Branch padr\xE3o",type:"text"},{key:"gitlabHost",label:"Host do GitLab",type:"text"},{key:"autoFetchInterval",label:"Intervalo de fetch (ms)",type:"number"},{key:"diffTool",label:"Ferramenta de diff",type:"text"},{key:"excludeGlobs",label:"Globs ignorados",type:"text"},{key:"showBlameInline",label:"Blame inline",type:"boolean"},{key:"enableStatusBar",label:"Status bar",type:"boolean"},{key:"enableNotifications",label:"Notifica\xE7\xF5es",type:"boolean"},{key:"githubToken",label:"Token do GitHub",type:"password"},{key:"gitlabToken",label:"Token do GitLab",type:"password"}];var oa=acode.require("settings"),Ms={githubToken:"",gitlabToken:"",gitlabHost:"https://gitlab.com",defaultRemote:"origin",defaultBranch:"main",userName:"",userEmail:"",autoFetchInterval:3e3,showBlameInline:!0,enableStatusBar:!0,enableNotifications:!0,diffTool:"native",excludeGlobs:"node_modules,dist,.git"},sa="gitlens.config",Mr={getAll(){let t=oa.get(sa);return{...Ms,...t??{}}},get(t){return this.getAll()[t]},set(t,e){let r={...this.getAll(),[t]:e};oa.update({[sa]:r})},setMany(t){let e={...this.getAll(),...t};oa.update({[sa]:e})},reset(){oa.update({[sa]:Ms})},defaults:Ms};async function ux(){let t=navigator.userAgent+"gitlens-acode",e=new TextEncoder,r=await crypto.subtle.importKey("raw",e.encode(t),{name:"PBKDF2"},!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:e.encode("gitlens-salt"),iterations:1e5,hash:"SHA-256"},r,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}function em(t){return btoa(String.fromCharCode(...new Uint8Array(t)))}async function tm(t,e){if(!e){Mr.set(t,"");return}let r=await ux(),n=crypto.getRandomValues(new Uint8Array(12)),i=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},r,new TextEncoder().encode(e)),a=`${em(n.buffer)}:${em(i)}`;Mr.set(t,a)}var dm=lt(Mn());var Ls=class extends Error{constructor(...e){super(...e)}};function Pe(t,e="Unknown Error"){return class extends Ls{constructor(...r){super(...r),this.code=t,this.name=t,this.message?this.message=t+": "+this.message:this.message=t+": "+fx(this.code,e)}}}var rm=Pe("EEXIST","File or directory already exists."),An=Pe("ENOENT","No such file or directory."),nm=Pe("ENOTDIR","Expected a directory but found a file."),ak=Pe("ENOTEMPTY","Directory is not empty."),ok=Pe("ETIMEDOUT","Operation timed out."),sk=Pe("EACCES","Permission denied."),ck=Pe("EISDIR","Expected a file but found a directory."),lk=Pe("REPO_ERROR"),dk=Pe("NO_FOLDER_SELECTED","No folder is currently selected."),uk=Pe("MULTIPLE_FOLDER_SELECTED","Multiple folders are selected."),fk=Pe("REPO_NOT_FOUND","Git repository not found."),hk=Pe("REPO_NOT_INITIALIZED","Git repository not initialized."),pk=Pe("REPO_HAS_INITIALIZED","The selected folder is already a Git repository. Please refresh.");function fx(t,e="Unknown error"){switch(t){case"REPO_ERROR":return"Repository Error";case"NO_FOLDER_SELECTED":return"No folder is currently selected.";case"MULTIPLE_FOLDER_SELECTED":return"Multiple folders are selected.";case"REPO_NOT_FOUND":return"Git repository not found.";case"REPO_NOT_INITIALIZED":return"Git repository not initialized.";case"REPO_HAS_INITIALIZED":return"The selected folder is already a Git repository. Please refresh.";case"EEXIST":return"File or directory already exists.";case"ENOENT":return"No such file or directory.";case"ENOTDIR":return"Expected a directory but found a file.";case"ENOTEMPTY":return"Directory is not empty.";case"ETIMEDOUT":return"Operation timed out.";case"EACCES":return"Permission denied.";case"EISDIR":return"Expected a file but found a directory.";default:return e}}var hx=acode.require("fsOperation");function cm(){try{return localStorage.getItem("GitLensAcode_DebugFs")==="1"}catch{return!1}}function K(...t){cm()&&console.log(...t)}function im(...t){cm()&&console.warn(...t)}var Ds=15e3;function px(t){return(t==null?void 0:t.code)==="ETIMEDOUT"}function yt(t){let e=hx(t);return new Proxy(e,{get(r,n){let i=r[n];return typeof i!="function"?i:(...a)=>{let o=`${String(n)}() em uri="${t}"`,s,l=new Promise((c,d)=>{s=setTimeout(()=>{console.error(`[fileSystem TIMEOUT] ${o} n\xE3o respondeu em ${Ds/1e3}s \u2014 prov\xE1vel IPC nativa presa (SAF).`);let u=new Error(`Tempo esgotado: ${o} (${Ds/1e3}s)`);u.code="ETIMEDOUT",d(u)},Ds)});return Promise.race([new Promise(c=>c(i.apply(r,a))),l]).finally(()=>clearTimeout(s))}}})}function rr(t,e,...r){return t=Z.normalize(t),(typeof e>"u"||typeof e=="function")&&(e={}),typeof e=="string"&&(e={encoding:e}),[t,e,...r]}function am(t,e,r,...n){return t=Z.normalize(t),(typeof r>"u"||typeof r=="function")&&(r={}),typeof r=="string"&&(r={encoding:r}),[t,e,r,...n]}function om(t,e,...r){return[Z.normalize(t),Z.normalize(e),...r]}function mx(t){let e=t.modifiedDate??0;return{type:t.isDirectory?"dir":"file",mode:438,size:t.size,ino:0,mtimeMs:e,ctimeMs:e,uid:1,gid:1,dev:1,isFile:()=>t.isFile,isDirectory:()=>t.isDirectory,isSymbolicLink:()=>!1}}function gx(t){return new Uint8Array(Buffer.from(t,"utf8"))}function sm(t){return Buffer.from(t).toString("utf8")}var ca=class{constructor(){this.readFile=this._wrap(this.readFile,am),this.writeFile=this._wrap(this.writeFile,am),this.unlink=this._wrap(this.unlink,rr),this.readdir=this._wrap(this.readdir,rr),this.mkdir=this._wrap(this.mkdir,rr),this.rmdir=this._wrap(this.rmdir,rr),this.rename=this._wrap(this.rename,om),this.stat=this._wrap(this.stat,rr),this.lstat=this._wrap(this.lstat,rr),this.readlink=this._wrap(this.readlink,rr),this.symlink=this._wrap(this.symlink,om)}_wrap(e,r){return async(...n)=>{let i=n;n=r(...n);try{return await e.apply(this,n)}catch(a){throw a}}}async readFile(e,r){let n=typeof r=="string"?r:r==null?void 0:r.encoding;if(n&&n!="utf8")throw new Error('Only "utf8" encoding is supported in readFile');let i,a=null;K(`[PromiseFs.readFile] path="${e}" encoding="${n}"`);try{if(a=await this._stat(e),!a.exists)throw K(`[PromiseFs.readFile] path="${e}" n\xE3o existe (via _stat) \u2014 ENOENT direto, sem chamar o nativo`),new An(e);let o=Z.pathToUri(e);K("[PromiseFs.readFile] stat=",a,`uri="${o}"`);let s=await yt(o).readFile();i=new Uint8Array(s),K(`[PromiseFs.readFile] sucesso, ${i.byteLength} bytes lidos`)}catch(o){throw typeof o=="string"&&o.includes("EISDIR")?new An(e):o}return n==="utf8"?sm(i):(i.toString=()=>sm(i),i)}async writeFile(e,r,n){typeof r=="string"&&(r=gx(r)),K(`[PromiseFs.writeFile] path="${e}" bytes=${r.byteLength}`);let i=Z.pathToUri(e);try{let a=await yt(i).exists();K(`[PromiseFs.writeFile] uri="${i}" exists=${a}`),a||(K("[PromiseFs.writeFile] arquivo n\xE3o existe, criando via createFile()"),await this.createFile(e));let o=r,s=o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer:o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength);await yt(i).writeFile(s),K("[PromiseFs.writeFile] sucesso")}catch(a){throw console.error(`[PromiseFs.writeFile] falhou para uri="${i}":`,a),a}}async unlink(e,r){K(`[PromiseFs.unlink] path="${e}"`);try{let n=await this._stat(e);if(K("[PromiseFs.unlink] stat=",n),n.exists){let i=Z.pathToUri(e);K(`[PromiseFs.unlink] deletando uri="${i}"`),await yt(i).delete(),K("[PromiseFs.unlink] sucesso")}else K("[PromiseFs.unlink] path n\xE3o existe, nada a fazer")}catch(n){let i=n instanceof Error?n:new Error(String(n));throw i.message=`[PromiseFs.unlink()] ${i.message}`,console.error("[PromiseFs.unlink] erro:",i),i}}async readdir(e,r){K(`[PromiseFs.readdir] path="${e}"`);let n=await this._stat(e);if(K("[PromiseFs.readdir] stat=",n),!n.isDirectory)throw new nm;let i=Z.pathToUri(e);try{let o=(await yt(i).lsDir()).map(s=>s.name);return K(`[PromiseFs.readdir] uri="${i}" -> ${o.length} itens:`,o),o}catch(a){throw console.error(`[PromiseFs.readdir] falhou para uri="${i}":`,a),a}}async mkdir(e,r){K(`[PromiseFs.mkdir] path="${e}"`);let n=await this._stat(e);if(K("[PromiseFs.mkdir] stat=",n),n.exists)throw new rm;let i=Z.dirname(e),a=Z.basename(e),o=Z.pathToUri(i);K(`[PromiseFs.mkdir] dirnamePath="${i}" dirnameUri="${o}" basename="${a}"`);try{let s=await yt(o).createDirectory(a);return K("[PromiseFs.mkdir] sucesso, result=",s),s}catch(s){throw console.error(`[PromiseFs.mkdir] falhou em dirnameUri="${o}" basename="${a}":`,s),typeof s=="string"&&s.includes("java.io.FileNotFoundException")?new An:s}}async rmdir(e,r){return K(`[PromiseFs.rmdir] path="${e}" (delegando para unlink)`),await this.unlink(e,r)}async rename(e,r){K(`[PromiseFs.rename] oldPath="${e}" newPath="${r}"`);let n=Z.basename(r),i=await this._stat(e);K("[PromiseFs.rename] entry=",i,`basename="${n}"`);try{await yt(i.url).renameTo(n),K("[PromiseFs.rename] sucesso")}catch(a){throw console.error("[PromiseFs.rename] falhou:",a),a}}async _stat(e){let r;try{r=Z.pathToUri(e)}catch(o){return im(`[PromiseFs._stat] path n\xE3o resolv\xEDvel ("${e}"), tratando como inexistente:`,(o==null?void 0:o.message)??o),{name:Z.basename(e),url:"",isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}K(`[PromiseFs._stat] path="${e}" uri="${r}"`);let n=yt(r),i;try{i=await n.exists(),K(`[PromiseFs._stat] exists()="${i}" para uri="${r}"`)}catch(o){if(px(o))throw o;return im(`[PromiseFs._stat] fsObj.exists() falhou (tratando como inexistente) para uri="${r}":`,o),{name:Z.basename(e),url:r,isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}if(!i)return{name:Z.basename(e),url:r,isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1};let a;try{a=await n.stat(),K(`[PromiseFs._stat] stat() ok para uri="${r}":`,a)}catch(o){throw o}return{...a,exists:!0}}async stat(e,r){K(`[PromiseFs.stat] path="${e}"`);let n=await this._stat(e);if(!n.exists)throw new An;return mx(n)}async lstat(e,r){return await this.stat(e)}symlink(e,r){throw new Error("symlink not supported.")}readlink(e,r){throw new Error("readlink not supported")}async createFile(e){let r=Z.dirname(e),n=Z.basename(e),i=Z.pathToUri(r);K(`[PromiseFs.createFile] path="${e}" dirnamePath="${r}" dirnameUri="${i}" filename="${n}"`);try{let a=await yt(i).createFile(n,"");return K("[PromiseFs.createFile] sucesso, result=",a),a}catch(a){throw console.error(`[PromiseFs.createFile] falhou em dirnameUri="${i}" filename="${n}":`,a),a}}};var lm=wx;function wx(t){var e,r;if(typeof t!="function")throw new Error("expected a function but got "+t);return function(){return e||(e=!0,r=t.apply(this,arguments),t=void 0),r}}function bt(t,e=void 0){typeof t=="function"&&(e=t);let r=e;return e=lm((i,...a)=>(i&&console.error("[FileSystem.wrapCallback] callback recebeu erro:",i),r==null?void 0:r(i,...a))),[(...i)=>e(null,...i),e]}var la=class{constructor(){this.promises=new ca,this.readFile=this.readFile.bind(this),this.writeFile=this.writeFile.bind(this),this.unlink=this.unlink.bind(this),this.readdir=this.readdir.bind(this),this.mkdir=this.mkdir.bind(this),this.rmdir=this.rmdir.bind(this),this.rename=this.rename.bind(this),this.stat=this.stat.bind(this),this.lstat=this.lstat.bind(this),this.symlink=this.symlink.bind(this),this.readlink=this.readlink.bind(this)}writeFile(e,r,n,i){let[a,o]=bt(n,i);this.promises.writeFile(e,r,n).then(a).catch(o)}readFile(e,r,n){let[i,a]=bt(r,n);this.promises.readFile(e,r).then(i).catch(a)}unlink(e,r){let[n,i]=bt(void 0,r);this.promises.unlink(e).then(n).catch(i)}readdir(e,r,n){let[i,a]=bt(r,n);this.promises.readdir(e,r).then(i).catch(a)}mkdir(e,r,n){let[i,a]=bt(r,n);this.promises.mkdir(e,r).then(i).catch(a)}rmdir(e,r,n){let[i,a]=bt(r,n);this.promises.rmdir(e,r).then(i).catch(a)}rename(e,r,n){let[i,a]=bt(n);this.promises.rename(e,r).then(i).catch(a)}stat(e,r,n){let[i,a]=bt(r,n);this.promises.stat(e,r).then(i).catch(a)}lstat(e,r,n){let[i,a]=bt(r,n);this.promises.lstat(e,r).then(i).catch(a)}symlink(e,r,n){throw new Error("symlink not supported.")}readlink(e,r,n){throw new Error("readlink not supported.")}};function um(){if(window.Buffer||(window.Buffer=dm.Buffer),!window.fs)try{let t=new la;window.fs=t,window.pfs=t.promises,console.log("\u2705 Git environment configured successfully")}catch(t){console.error("\u274C Failed to setup Git environment:",t),window.fs={promises:{readFile:async()=>{throw new Error("FS not available")},writeFile:async()=>{throw new Error("FS not available")}}}}}function fm(t){let e=acode.require("commands"),r=acode.require("palette"),n=()=>((async()=>{var a,o;let i;try{i=await Promise.resolve(t.getItems())}catch(s){console.error(`[${t.name}] falha ao carregar itens:`,s),(a=window.toast)==null||a.call(window,"Erro ao carregar lista",2500);return}if(i.length===0){(o=window.toast)==null||o.call(window,t.placeholder??"Nenhum item encontrado",2500);return}r(()=>i,s=>{t.onSelect(s)},t.placeholder??"Selecione...")})(),!0);return e.addCommand({name:t.name,description:t.description,bindKey:t.bindKey,exec:n}),()=>{e.removeCommand(t.name)}}var yx=`@charset "UTF-8";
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

/* ============================================================
   MENSAGENS & ESTADOS
   ============================================================ */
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
}`;document.head.appendChild(document.createElement("style")).appendChild(document.createTextNode(yx));var hm="gitlens.openPage",bx=new Set(["githubToken","gitlabToken"]);function vx(t){return bx.has(t)}var Hs=class{constructor(){this.baseUrl="";this.sidebarAppId=Rn.id;this.iconClass="Gitlens_Acode";this.sidebar=null;this.visibilityObserver=null;this.gitlensPage=null;this.sidebarApps=null;this.cleanupCheckoutCommand=null}async init(e,r,n){await um(),this.sidebarApps=acode.require("sidebarApps"),acode.addIcon(this.iconClass,`${this.baseUrl}assets/icon.svg`),this.addSidebarApp(),this.registerCommands()}registerCommands(){this.gitlensPage=Qp(()=>this.getActiveRepo()),acode.require("commands").addCommand({name:hm,description:"GitLens: Open Commits Graph",bindKey:{win:"Ctrl-Alt-G",mac:"Command-Alt-G"},exec:()=>{var r;return(r=this.gitlensPage)==null||r.open(),!0}}),this.cleanupCheckoutCommand=fm({name:"gitlens.checkoutBranch",description:"GitLens: Switch branches",placeholder:"Select the branch...",getItems:async()=>{var n;let r=this.getActiveRepo();return r?r.listBranches():((n=window.toast)==null||n.call(window,"Nenhum reposit\xF3rio Git ativo",2500),[])},onSelect:async r=>{var i;let n=this.getActiveRepo();if(n)try{await n.checkoutBranch(r),(i=window.toast)==null||i.call(window,`Branch: ${r}`,2e3)}catch(a){re(a)}}})}getActiveRepo(){var e,r;return((r=(e=this.sidebar)==null?void 0:e.getActiveRepo)==null?void 0:r.call(e))??null}addSidebarApp(){this.sidebarApps&&this.sidebarApps.add(this.iconClass,this.sidebarAppId,"Git Lens Acode",e=>{e.className="container-sidebar-lens";let r=document.createElement("div");r.className="container-sidebar-lens__body",r.addEventListener("touchstart",n=>n.stopPropagation(),{passive:!0}),r.addEventListener("touchmove",n=>n.stopPropagation(),{passive:!0}),r.innerHTML="",this.sidebar=new ia(r),e.appendChild(r),this.visibilityObserver=new IntersectionObserver(([n])=>{var i;(i=this.sidebar)==null||i.setVisible(n.isIntersecting)}),this.visibilityObserver.observe(e)},!1,()=>{var e;(e=this.sidebar)==null||e.refreshHeadNow()})}get setting(){let e=Mr.getAll();return{list:Fs.map(n=>{if(n.type==="boolean")return{key:n.key,text:n.label,checkbox:!!e[n.key]};if(n.type==="password"){let i=!!e[n.key];return{key:n.key,text:n.label,prompt:!0,promptType:"password",value:"",valueText:()=>i?"\u2022".repeat(8):"N\xE3o definido"}}return{key:n.key,text:n.label,prompt:!0,promptType:n.type,value:e[n.key]}}),cb:(n,i)=>{if(vx(n)){tm(n,String(i??""));return}let a=Fs.find(s=>s.key===n),o=(a==null?void 0:a.type)==="number"?Number(i):i;Mr.set(n,o)}}}async destroy(){var r,n,i,a;(r=this.visibilityObserver)==null||r.disconnect(),this.visibilityObserver=null,this.sidebarApps&&this.sidebarApps.remove(this.sidebarAppId),(n=this.sidebar)==null||n.destroy(),acode.require("commands").removeCommand(hm),(i=this.cleanupCheckoutCommand)==null||i.call(this),this.cleanupCheckoutCommand=null,(a=this.gitlensPage)==null||a.close(),this.gitlensPage=null,console.log("Plugin destru\xEDdo")}};if(window.acode){let t=new Hs;acode.setPluginInit(Rn.id,async(e,r,{cacheFileUrl:n,cacheFile:i})=>{t.baseUrl=e.endsWith("/")?e:`${e}/`,await t.init(r,i,n)},t.setting),acode.setPluginUnmount(Rn.id,()=>{t.destroy()})}})();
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
