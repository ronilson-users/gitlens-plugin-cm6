"use strict";(()=>{var aw=Object.create;var Ha=Object.defineProperty;var sw=Object.getOwnPropertyDescriptor;var cw=Object.getOwnPropertyNames;var lw=Object.getPrototypeOf,dw=Object.prototype.hasOwnProperty;var N=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),uw=(t,e)=>{for(var r in e)Ha(t,r,{get:e[r],enumerable:!0})},fw=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of cw(e))!dw.call(t,i)&&i!==r&&Ha(t,i,{get:()=>e[i],enumerable:!(n=sw(e,i))||n.enumerable});return t};var at=(t,e,r)=>(r=t!=null?aw(lw(t)):{},fw(e||!t||!t.__esModule?Ha(r,"default",{value:t,enumerable:!0}):r,t));var bl=N((p2,Ga)=>{typeof Object.create=="function"?Ga.exports=function(e,r){r&&(e.super_=r,e.prototype=Object.create(r.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:Ga.exports=function(e,r){if(r){e.super_=r;var n=function(){};n.prototype=r.prototype,e.prototype=new n,e.prototype.constructor=e}}});var _l=N(Bi=>{"use strict";Bi.byteLength=Ew;Bi.toByteArray=Cw;Bi.fromByteArray=Aw;var st=[],We=[],_w=typeof Uint8Array<"u"?Uint8Array:Array,za="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(ir=0,vl=za.length;ir<vl;++ir)st[ir]=za[ir],We[za.charCodeAt(ir)]=ir;var ir,vl;We[45]=62;We[95]=63;function xl(t){var e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var r=t.indexOf("=");r===-1&&(r=e);var n=r===e?0:4-r%4;return[r,n]}function Ew(t){var e=xl(t),r=e[0],n=e[1];return(r+n)*3/4-n}function kw(t,e,r){return(e+r)*3/4-r}function Cw(t){var e,r=xl(t),n=r[0],i=r[1],o=new _w(kw(t,n,i)),a=0,s=i>0?n-4:n,c;for(c=0;c<s;c+=4)e=We[t.charCodeAt(c)]<<18|We[t.charCodeAt(c+1)]<<12|We[t.charCodeAt(c+2)]<<6|We[t.charCodeAt(c+3)],o[a++]=e>>16&255,o[a++]=e>>8&255,o[a++]=e&255;return i===2&&(e=We[t.charCodeAt(c)]<<2|We[t.charCodeAt(c+1)]>>4,o[a++]=e&255),i===1&&(e=We[t.charCodeAt(c)]<<10|We[t.charCodeAt(c+1)]<<4|We[t.charCodeAt(c+2)]>>2,o[a++]=e>>8&255,o[a++]=e&255),o}function Sw(t){return st[t>>18&63]+st[t>>12&63]+st[t>>6&63]+st[t&63]}function Tw(t,e,r){for(var n,i=[],o=e;o<r;o+=3)n=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255),i.push(Sw(n));return i.join("")}function Aw(t){for(var e,r=t.length,n=r%3,i=[],o=16383,a=0,s=r-n;a<s;a+=o)i.push(Tw(t,a,a+o>s?s:a+o));return n===1?(e=t[r-1],i.push(st[e>>2]+st[e<<4&63]+"==")):n===2&&(e=(t[r-2]<<8)+t[r-1],i.push(st[e>>10]+st[e>>4&63]+st[e<<2&63]+"=")),i.join("")}});var El=N(ja=>{ja.read=function(t,e,r,n,i){var o,a,s=i*8-n-1,c=(1<<s)-1,l=c>>1,d=-7,u=r?i-1:0,f=r?-1:1,h=t[e+u];for(u+=f,o=h&(1<<-d)-1,h>>=-d,d+=s;d>0;o=o*256+t[e+u],u+=f,d-=8);for(a=o&(1<<-d)-1,o>>=-d,d+=n;d>0;a=a*256+t[e+u],u+=f,d-=8);if(o===0)o=1-l;else{if(o===c)return a?NaN:(h?-1:1)*(1/0);a=a+Math.pow(2,n),o=o-l}return(h?-1:1)*a*Math.pow(2,o-n)};ja.write=function(t,e,r,n,i,o){var a,s,c,l=o*8-i-1,d=(1<<l)-1,u=d>>1,f=i===23?Math.pow(2,-24)-Math.pow(2,-77):0,h=n?0:o-1,p=n?1:-1,m=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(s=isNaN(e)?1:0,a=d):(a=Math.floor(Math.log(e)/Math.LN2),e*(c=Math.pow(2,-a))<1&&(a--,c*=2),a+u>=1?e+=f/c:e+=f*Math.pow(2,1-u),e*c>=2&&(a++,c/=2),a+u>=d?(s=0,a=d):a+u>=1?(s=(e*c-1)*Math.pow(2,i),a=a+u):(s=e*Math.pow(2,u-1)*Math.pow(2,i),a=0));i>=8;t[r+h]=s&255,h+=p,s/=256,i-=8);for(a=a<<i|s,l+=i;l>0;t[r+h]=a&255,h+=p,a/=256,l-=8);t[r+h-p]|=m*128}});var vn=N($r=>{"use strict";var Wa=_l(),Or=El(),kl=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;$r.Buffer=R;$r.SlowBuffer=$w;$r.INSPECT_MAX_BYTES=50;var $i=2147483647;$r.kMaxLength=$i;R.TYPED_ARRAY_SUPPORT=Iw();!R.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function Iw(){try{let t=new Uint8Array(1),e={foo:function(){return 42}};return Object.setPrototypeOf(e,Uint8Array.prototype),Object.setPrototypeOf(t,e),t.foo()===42}catch{return!1}}Object.defineProperty(R.prototype,"parent",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.buffer}});Object.defineProperty(R.prototype,"offset",{enumerable:!0,get:function(){if(R.isBuffer(this))return this.byteOffset}});function Ct(t){if(t>$i)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,R.prototype),e}function R(t,e,r){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return Ka(t)}return Al(t,e,r)}R.poolSize=8192;function Al(t,e,r){if(typeof t=="string")return Pw(t,e);if(ArrayBuffer.isView(t))return Ow(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(ct(t,ArrayBuffer)||t&&ct(t.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(ct(t,SharedArrayBuffer)||t&&ct(t.buffer,SharedArrayBuffer)))return Va(t,e,r);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let n=t.valueOf&&t.valueOf();if(n!=null&&n!==t)return R.from(n,e,r);let i=Bw(t);if(i)return i;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return R.from(t[Symbol.toPrimitive]("string"),e,r);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}R.from=function(t,e,r){return Al(t,e,r)};Object.setPrototypeOf(R.prototype,Uint8Array.prototype);Object.setPrototypeOf(R,Uint8Array);function Il(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Rw(t,e,r){return Il(t),t<=0?Ct(t):e!==void 0?typeof r=="string"?Ct(t).fill(e,r):Ct(t).fill(e):Ct(t)}R.alloc=function(t,e,r){return Rw(t,e,r)};function Ka(t){return Il(t),Ct(t<0?0:Xa(t)|0)}R.allocUnsafe=function(t){return Ka(t)};R.allocUnsafeSlow=function(t){return Ka(t)};function Pw(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!R.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let r=Rl(t,e)|0,n=Ct(r),i=n.write(t,e);return i!==r&&(n=n.slice(0,i)),n}function qa(t){let e=t.length<0?0:Xa(t.length)|0,r=Ct(e);for(let n=0;n<e;n+=1)r[n]=t[n]&255;return r}function Ow(t){if(ct(t,Uint8Array)){let e=new Uint8Array(t);return Va(e.buffer,e.byteOffset,e.byteLength)}return qa(t)}function Va(t,e,r){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(r||0))throw new RangeError('"length" is outside of buffer bounds');let n;return e===void 0&&r===void 0?n=new Uint8Array(t):r===void 0?n=new Uint8Array(t,e):n=new Uint8Array(t,e,r),Object.setPrototypeOf(n,R.prototype),n}function Bw(t){if(R.isBuffer(t)){let e=Xa(t.length)|0,r=Ct(e);return r.length===0||t.copy(r,0,0,e),r}if(t.length!==void 0)return typeof t.length!="number"||Ja(t.length)?Ct(0):qa(t);if(t.type==="Buffer"&&Array.isArray(t.data))return qa(t.data)}function Xa(t){if(t>=$i)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+$i.toString(16)+" bytes");return t|0}function $w(t){return+t!=t&&(t=0),R.alloc(+t)}R.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==R.prototype};R.compare=function(e,r){if(ct(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),ct(r,Uint8Array)&&(r=R.from(r,r.offset,r.byteLength)),!R.isBuffer(e)||!R.isBuffer(r))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===r)return 0;let n=e.length,i=r.length;for(let o=0,a=Math.min(n,i);o<a;++o)if(e[o]!==r[o]){n=e[o],i=r[o];break}return n<i?-1:i<n?1:0};R.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};R.concat=function(e,r){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return R.alloc(0);let n;if(r===void 0)for(r=0,n=0;n<e.length;++n)r+=e[n].length;let i=R.allocUnsafe(r),o=0;for(n=0;n<e.length;++n){let a=e[n];if(ct(a,Uint8Array))o+a.length>i.length?(R.isBuffer(a)||(a=R.from(a)),a.copy(i,o)):Uint8Array.prototype.set.call(i,a,o);else if(R.isBuffer(a))a.copy(i,o);else throw new TypeError('"list" argument must be an Array of Buffers');o+=a.length}return i};function Rl(t,e){if(R.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||ct(t,ArrayBuffer))return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let r=t.length,n=arguments.length>2&&arguments[2]===!0;if(!n&&r===0)return 0;let i=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return r;case"utf8":case"utf-8":return Za(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return r*2;case"hex":return r>>>1;case"base64":return Hl(t).length;default:if(i)return n?-1:Za(t).length;e=(""+e).toLowerCase(),i=!0}}R.byteLength=Rl;function Nw(t,e,r){let n=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((r===void 0||r>this.length)&&(r=this.length),r<=0)||(r>>>=0,e>>>=0,r<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Ww(this,e,r);case"utf8":case"utf-8":return Ol(this,e,r);case"ascii":return zw(this,e,r);case"latin1":case"binary":return jw(this,e,r);case"base64":return Uw(this,e,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return qw(this,e,r);default:if(n)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),n=!0}}R.prototype._isBuffer=!0;function or(t,e,r){let n=t[e];t[e]=t[r],t[r]=n}R.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let r=0;r<e;r+=2)or(this,r,r+1);return this};R.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let r=0;r<e;r+=4)or(this,r,r+3),or(this,r+1,r+2);return this};R.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let r=0;r<e;r+=8)or(this,r,r+7),or(this,r+1,r+6),or(this,r+2,r+5),or(this,r+3,r+4);return this};R.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Ol(this,0,e):Nw.apply(this,arguments)};R.prototype.toLocaleString=R.prototype.toString;R.prototype.equals=function(e){if(!R.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:R.compare(this,e)===0};R.prototype.inspect=function(){let e="",r=$r.INSPECT_MAX_BYTES;return e=this.toString("hex",0,r).replace(/(.{2})/g,"$1 ").trim(),this.length>r&&(e+=" ... "),"<Buffer "+e+">"};kl&&(R.prototype[kl]=R.prototype.inspect);R.prototype.compare=function(e,r,n,i,o){if(ct(e,Uint8Array)&&(e=R.from(e,e.offset,e.byteLength)),!R.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(r===void 0&&(r=0),n===void 0&&(n=e?e.length:0),i===void 0&&(i=0),o===void 0&&(o=this.length),r<0||n>e.length||i<0||o>this.length)throw new RangeError("out of range index");if(i>=o&&r>=n)return 0;if(i>=o)return-1;if(r>=n)return 1;if(r>>>=0,n>>>=0,i>>>=0,o>>>=0,this===e)return 0;let a=o-i,s=n-r,c=Math.min(a,s),l=this.slice(i,o),d=e.slice(r,n);for(let u=0;u<c;++u)if(l[u]!==d[u]){a=l[u],s=d[u];break}return a<s?-1:s<a?1:0};function Pl(t,e,r,n,i){if(t.length===0)return-1;if(typeof r=="string"?(n=r,r=0):r>2147483647?r=2147483647:r<-2147483648&&(r=-2147483648),r=+r,Ja(r)&&(r=i?0:t.length-1),r<0&&(r=t.length+r),r>=t.length){if(i)return-1;r=t.length-1}else if(r<0)if(i)r=0;else return-1;if(typeof e=="string"&&(e=R.from(e,n)),R.isBuffer(e))return e.length===0?-1:Cl(t,e,r,n,i);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?i?Uint8Array.prototype.indexOf.call(t,e,r):Uint8Array.prototype.lastIndexOf.call(t,e,r):Cl(t,[e],r,n,i);throw new TypeError("val must be string, number or Buffer")}function Cl(t,e,r,n,i){let o=1,a=t.length,s=e.length;if(n!==void 0&&(n=String(n).toLowerCase(),n==="ucs2"||n==="ucs-2"||n==="utf16le"||n==="utf-16le")){if(t.length<2||e.length<2)return-1;o=2,a/=2,s/=2,r/=2}function c(d,u){return o===1?d[u]:d.readUInt16BE(u*o)}let l;if(i){let d=-1;for(l=r;l<a;l++)if(c(t,l)===c(e,d===-1?0:l-d)){if(d===-1&&(d=l),l-d+1===s)return d*o}else d!==-1&&(l-=l-d),d=-1}else for(r+s>a&&(r=a-s),l=r;l>=0;l--){let d=!0;for(let u=0;u<s;u++)if(c(t,l+u)!==c(e,u)){d=!1;break}if(d)return l}return-1}R.prototype.includes=function(e,r,n){return this.indexOf(e,r,n)!==-1};R.prototype.indexOf=function(e,r,n){return Pl(this,e,r,n,!0)};R.prototype.lastIndexOf=function(e,r,n){return Pl(this,e,r,n,!1)};function Mw(t,e,r,n){r=Number(r)||0;let i=t.length-r;n?(n=Number(n),n>i&&(n=i)):n=i;let o=e.length;n>o/2&&(n=o/2);let a;for(a=0;a<n;++a){let s=parseInt(e.substr(a*2,2),16);if(Ja(s))return a;t[r+a]=s}return a}function Fw(t,e,r,n){return Ni(Za(e,t.length-r),t,r,n)}function Lw(t,e,r,n){return Ni(Xw(e),t,r,n)}function Hw(t,e,r,n){return Ni(Hl(e),t,r,n)}function Dw(t,e,r,n){return Ni(Yw(e,t.length-r),t,r,n)}R.prototype.write=function(e,r,n,i){if(r===void 0)i="utf8",n=this.length,r=0;else if(n===void 0&&typeof r=="string")i=r,n=this.length,r=0;else if(isFinite(r))r=r>>>0,isFinite(n)?(n=n>>>0,i===void 0&&(i="utf8")):(i=n,n=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let o=this.length-r;if((n===void 0||n>o)&&(n=o),e.length>0&&(n<0||r<0)||r>this.length)throw new RangeError("Attempt to write outside buffer bounds");i||(i="utf8");let a=!1;for(;;)switch(i){case"hex":return Mw(this,e,r,n);case"utf8":case"utf-8":return Fw(this,e,r,n);case"ascii":case"latin1":case"binary":return Lw(this,e,r,n);case"base64":return Hw(this,e,r,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Dw(this,e,r,n);default:if(a)throw new TypeError("Unknown encoding: "+i);i=(""+i).toLowerCase(),a=!0}};R.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Uw(t,e,r){return e===0&&r===t.length?Wa.fromByteArray(t):Wa.fromByteArray(t.slice(e,r))}function Ol(t,e,r){r=Math.min(t.length,r);let n=[],i=e;for(;i<r;){let o=t[i],a=null,s=o>239?4:o>223?3:o>191?2:1;if(i+s<=r){let c,l,d,u;switch(s){case 1:o<128&&(a=o);break;case 2:c=t[i+1],(c&192)===128&&(u=(o&31)<<6|c&63,u>127&&(a=u));break;case 3:c=t[i+1],l=t[i+2],(c&192)===128&&(l&192)===128&&(u=(o&15)<<12|(c&63)<<6|l&63,u>2047&&(u<55296||u>57343)&&(a=u));break;case 4:c=t[i+1],l=t[i+2],d=t[i+3],(c&192)===128&&(l&192)===128&&(d&192)===128&&(u=(o&15)<<18|(c&63)<<12|(l&63)<<6|d&63,u>65535&&u<1114112&&(a=u))}}a===null?(a=65533,s=1):a>65535&&(a-=65536,n.push(a>>>10&1023|55296),a=56320|a&1023),n.push(a),i+=s}return Gw(n)}var Sl=4096;function Gw(t){let e=t.length;if(e<=Sl)return String.fromCharCode.apply(String,t);let r="",n=0;for(;n<e;)r+=String.fromCharCode.apply(String,t.slice(n,n+=Sl));return r}function zw(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]&127);return n}function jw(t,e,r){let n="";r=Math.min(t.length,r);for(let i=e;i<r;++i)n+=String.fromCharCode(t[i]);return n}function Ww(t,e,r){let n=t.length;(!e||e<0)&&(e=0),(!r||r<0||r>n)&&(r=n);let i="";for(let o=e;o<r;++o)i+=Jw[t[o]];return i}function qw(t,e,r){let n=t.slice(e,r),i="";for(let o=0;o<n.length-1;o+=2)i+=String.fromCharCode(n[o]+n[o+1]*256);return i}R.prototype.slice=function(e,r){let n=this.length;e=~~e,r=r===void 0?n:~~r,e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),r<0?(r+=n,r<0&&(r=0)):r>n&&(r=n),r<e&&(r=e);let i=this.subarray(e,r);return Object.setPrototypeOf(i,R.prototype),i};function we(t,e,r){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>r)throw new RangeError("Trying to access beyond buffer length")}R.prototype.readUintLE=R.prototype.readUIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||we(e,r,this.length);let i=this[e],o=1,a=0;for(;++a<r&&(o*=256);)i+=this[e+a]*o;return i};R.prototype.readUintBE=R.prototype.readUIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||we(e,r,this.length);let i=this[e+--r],o=1;for(;r>0&&(o*=256);)i+=this[e+--r]*o;return i};R.prototype.readUint8=R.prototype.readUInt8=function(e,r){return e=e>>>0,r||we(e,1,this.length),this[e]};R.prototype.readUint16LE=R.prototype.readUInt16LE=function(e,r){return e=e>>>0,r||we(e,2,this.length),this[e]|this[e+1]<<8};R.prototype.readUint16BE=R.prototype.readUInt16BE=function(e,r){return e=e>>>0,r||we(e,2,this.length),this[e]<<8|this[e+1]};R.prototype.readUint32LE=R.prototype.readUInt32LE=function(e,r){return e=e>>>0,r||we(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};R.prototype.readUint32BE=R.prototype.readUInt32BE=function(e,r){return e=e>>>0,r||we(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};R.prototype.readBigUInt64LE=Dt(function(e){e=e>>>0,Br(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&bn(e,this.length-8);let i=r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,o=this[++e]+this[++e]*2**8+this[++e]*2**16+n*2**24;return BigInt(i)+(BigInt(o)<<BigInt(32))});R.prototype.readBigUInt64BE=Dt(function(e){e=e>>>0,Br(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&bn(e,this.length-8);let i=r*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],o=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n;return(BigInt(i)<<BigInt(32))+BigInt(o)});R.prototype.readIntLE=function(e,r,n){e=e>>>0,r=r>>>0,n||we(e,r,this.length);let i=this[e],o=1,a=0;for(;++a<r&&(o*=256);)i+=this[e+a]*o;return o*=128,i>=o&&(i-=Math.pow(2,8*r)),i};R.prototype.readIntBE=function(e,r,n){e=e>>>0,r=r>>>0,n||we(e,r,this.length);let i=r,o=1,a=this[e+--i];for(;i>0&&(o*=256);)a+=this[e+--i]*o;return o*=128,a>=o&&(a-=Math.pow(2,8*r)),a};R.prototype.readInt8=function(e,r){return e=e>>>0,r||we(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};R.prototype.readInt16LE=function(e,r){e=e>>>0,r||we(e,2,this.length);let n=this[e]|this[e+1]<<8;return n&32768?n|4294901760:n};R.prototype.readInt16BE=function(e,r){e=e>>>0,r||we(e,2,this.length);let n=this[e+1]|this[e]<<8;return n&32768?n|4294901760:n};R.prototype.readInt32LE=function(e,r){return e=e>>>0,r||we(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};R.prototype.readInt32BE=function(e,r){return e=e>>>0,r||we(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};R.prototype.readBigInt64LE=Dt(function(e){e=e>>>0,Br(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&bn(e,this.length-8);let i=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(n<<24);return(BigInt(i)<<BigInt(32))+BigInt(r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)});R.prototype.readBigInt64BE=Dt(function(e){e=e>>>0,Br(e,"offset");let r=this[e],n=this[e+7];(r===void 0||n===void 0)&&bn(e,this.length-8);let i=(r<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(i)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n)});R.prototype.readFloatLE=function(e,r){return e=e>>>0,r||we(e,4,this.length),Or.read(this,e,!0,23,4)};R.prototype.readFloatBE=function(e,r){return e=e>>>0,r||we(e,4,this.length),Or.read(this,e,!1,23,4)};R.prototype.readDoubleLE=function(e,r){return e=e>>>0,r||we(e,8,this.length),Or.read(this,e,!0,52,8)};R.prototype.readDoubleBE=function(e,r){return e=e>>>0,r||we(e,8,this.length),Or.read(this,e,!1,52,8)};function Pe(t,e,r,n,i,o){if(!R.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>i||e<o)throw new RangeError('"value" argument is out of bounds');if(r+n>t.length)throw new RangeError("Index out of range")}R.prototype.writeUintLE=R.prototype.writeUIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Pe(this,e,r,n,s,0)}let o=1,a=0;for(this[r]=e&255;++a<n&&(o*=256);)this[r+a]=e/o&255;return r+n};R.prototype.writeUintBE=R.prototype.writeUIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,n=n>>>0,!i){let s=Math.pow(2,8*n)-1;Pe(this,e,r,n,s,0)}let o=n-1,a=1;for(this[r+o]=e&255;--o>=0&&(a*=256);)this[r+o]=e/a&255;return r+n};R.prototype.writeUint8=R.prototype.writeUInt8=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,1,255,0),this[r]=e&255,r+1};R.prototype.writeUint16LE=R.prototype.writeUInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,2,65535,0),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeUint16BE=R.prototype.writeUInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,2,65535,0),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeUint32LE=R.prototype.writeUInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,4,4294967295,0),this[r+3]=e>>>24,this[r+2]=e>>>16,this[r+1]=e>>>8,this[r]=e&255,r+4};R.prototype.writeUint32BE=R.prototype.writeUInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,4,4294967295,0),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};function Bl(t,e,r,n,i){Ll(e,n,i,t,r,7);let o=Number(e&BigInt(4294967295));t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o,o=o>>8,t[r++]=o;let a=Number(e>>BigInt(32)&BigInt(4294967295));return t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a,a=a>>8,t[r++]=a,r}function $l(t,e,r,n,i){Ll(e,n,i,t,r,7);let o=Number(e&BigInt(4294967295));t[r+7]=o,o=o>>8,t[r+6]=o,o=o>>8,t[r+5]=o,o=o>>8,t[r+4]=o;let a=Number(e>>BigInt(32)&BigInt(4294967295));return t[r+3]=a,a=a>>8,t[r+2]=a,a=a>>8,t[r+1]=a,a=a>>8,t[r]=a,r+8}R.prototype.writeBigUInt64LE=Dt(function(e,r=0){return Bl(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeBigUInt64BE=Dt(function(e,r=0){return $l(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))});R.prototype.writeIntLE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let c=Math.pow(2,8*n-1);Pe(this,e,r,n,c-1,-c)}let o=0,a=1,s=0;for(this[r]=e&255;++o<n&&(a*=256);)e<0&&s===0&&this[r+o-1]!==0&&(s=1),this[r+o]=(e/a>>0)-s&255;return r+n};R.prototype.writeIntBE=function(e,r,n,i){if(e=+e,r=r>>>0,!i){let c=Math.pow(2,8*n-1);Pe(this,e,r,n,c-1,-c)}let o=n-1,a=1,s=0;for(this[r+o]=e&255;--o>=0&&(a*=256);)e<0&&s===0&&this[r+o+1]!==0&&(s=1),this[r+o]=(e/a>>0)-s&255;return r+n};R.prototype.writeInt8=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,1,127,-128),e<0&&(e=255+e+1),this[r]=e&255,r+1};R.prototype.writeInt16LE=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,2,32767,-32768),this[r]=e&255,this[r+1]=e>>>8,r+2};R.prototype.writeInt16BE=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,2,32767,-32768),this[r]=e>>>8,this[r+1]=e&255,r+2};R.prototype.writeInt32LE=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,4,2147483647,-2147483648),this[r]=e&255,this[r+1]=e>>>8,this[r+2]=e>>>16,this[r+3]=e>>>24,r+4};R.prototype.writeInt32BE=function(e,r,n){return e=+e,r=r>>>0,n||Pe(this,e,r,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4};R.prototype.writeBigInt64LE=Dt(function(e,r=0){return Bl(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});R.prototype.writeBigInt64BE=Dt(function(e,r=0){return $l(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function Nl(t,e,r,n,i,o){if(r+n>t.length)throw new RangeError("Index out of range");if(r<0)throw new RangeError("Index out of range")}function Ml(t,e,r,n,i){return e=+e,r=r>>>0,i||Nl(t,e,r,4,34028234663852886e22,-34028234663852886e22),Or.write(t,e,r,n,23,4),r+4}R.prototype.writeFloatLE=function(e,r,n){return Ml(this,e,r,!0,n)};R.prototype.writeFloatBE=function(e,r,n){return Ml(this,e,r,!1,n)};function Fl(t,e,r,n,i){return e=+e,r=r>>>0,i||Nl(t,e,r,8,17976931348623157e292,-17976931348623157e292),Or.write(t,e,r,n,52,8),r+8}R.prototype.writeDoubleLE=function(e,r,n){return Fl(this,e,r,!0,n)};R.prototype.writeDoubleBE=function(e,r,n){return Fl(this,e,r,!1,n)};R.prototype.copy=function(e,r,n,i){if(!R.isBuffer(e))throw new TypeError("argument should be a Buffer");if(n||(n=0),!i&&i!==0&&(i=this.length),r>=e.length&&(r=e.length),r||(r=0),i>0&&i<n&&(i=n),i===n||e.length===0||this.length===0)return 0;if(r<0)throw new RangeError("targetStart out of bounds");if(n<0||n>=this.length)throw new RangeError("Index out of range");if(i<0)throw new RangeError("sourceEnd out of bounds");i>this.length&&(i=this.length),e.length-r<i-n&&(i=e.length-r+n);let o=i-n;return this===e&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(r,n,i):Uint8Array.prototype.set.call(e,this.subarray(n,i),r),o};R.prototype.fill=function(e,r,n,i){if(typeof e=="string"){if(typeof r=="string"?(i=r,r=0,n=this.length):typeof n=="string"&&(i=n,n=this.length),i!==void 0&&typeof i!="string")throw new TypeError("encoding must be a string");if(typeof i=="string"&&!R.isEncoding(i))throw new TypeError("Unknown encoding: "+i);if(e.length===1){let a=e.charCodeAt(0);(i==="utf8"&&a<128||i==="latin1")&&(e=a)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(r<0||this.length<r||this.length<n)throw new RangeError("Out of range index");if(n<=r)return this;r=r>>>0,n=n===void 0?this.length:n>>>0,e||(e=0);let o;if(typeof e=="number")for(o=r;o<n;++o)this[o]=e;else{let a=R.isBuffer(e)?e:R.from(e,i),s=a.length;if(s===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(o=0;o<n-r;++o)this[o+r]=a[o%s]}return this};var Pr={};function Ya(t,e,r){Pr[t]=class extends r{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(i){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:i,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Ya("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Ya("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Ya("ERR_OUT_OF_RANGE",function(t,e,r){let n=`The value of "${t}" is out of range.`,i=r;return Number.isInteger(r)&&Math.abs(r)>2**32?i=Tl(String(r)):typeof r=="bigint"&&(i=String(r),(r>BigInt(2)**BigInt(32)||r<-(BigInt(2)**BigInt(32)))&&(i=Tl(i)),i+="n"),n+=` It must be ${e}. Received ${i}`,n},RangeError);function Tl(t){let e="",r=t.length,n=t[0]==="-"?1:0;for(;r>=n+4;r-=3)e=`_${t.slice(r-3,r)}${e}`;return`${t.slice(0,r)}${e}`}function Vw(t,e,r){Br(e,"offset"),(t[e]===void 0||t[e+r]===void 0)&&bn(e,t.length-(r+1))}function Ll(t,e,r,n,i,o){if(t>r||t<e){let a=typeof e=="bigint"?"n":"",s;throw o>3?e===0||e===BigInt(0)?s=`>= 0${a} and < 2${a} ** ${(o+1)*8}${a}`:s=`>= -(2${a} ** ${(o+1)*8-1}${a}) and < 2 ** ${(o+1)*8-1}${a}`:s=`>= ${e}${a} and <= ${r}${a}`,new Pr.ERR_OUT_OF_RANGE("value",s,t)}Vw(n,i,o)}function Br(t,e){if(typeof t!="number")throw new Pr.ERR_INVALID_ARG_TYPE(e,"number",t)}function bn(t,e,r){throw Math.floor(t)!==t?(Br(t,r),new Pr.ERR_OUT_OF_RANGE(r||"offset","an integer",t)):e<0?new Pr.ERR_BUFFER_OUT_OF_BOUNDS:new Pr.ERR_OUT_OF_RANGE(r||"offset",`>= ${r?1:0} and <= ${e}`,t)}var Zw=/[^+/0-9A-Za-z-_]/g;function Kw(t){if(t=t.split("=")[0],t=t.trim().replace(Zw,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Za(t,e){e=e||1/0;let r,n=t.length,i=null,o=[];for(let a=0;a<n;++a){if(r=t.charCodeAt(a),r>55295&&r<57344){if(!i){if(r>56319){(e-=3)>-1&&o.push(239,191,189);continue}else if(a+1===n){(e-=3)>-1&&o.push(239,191,189);continue}i=r;continue}if(r<56320){(e-=3)>-1&&o.push(239,191,189),i=r;continue}r=(i-55296<<10|r-56320)+65536}else i&&(e-=3)>-1&&o.push(239,191,189);if(i=null,r<128){if((e-=1)<0)break;o.push(r)}else if(r<2048){if((e-=2)<0)break;o.push(r>>6|192,r&63|128)}else if(r<65536){if((e-=3)<0)break;o.push(r>>12|224,r>>6&63|128,r&63|128)}else if(r<1114112){if((e-=4)<0)break;o.push(r>>18|240,r>>12&63|128,r>>6&63|128,r&63|128)}else throw new Error("Invalid code point")}return o}function Xw(t){let e=[];for(let r=0;r<t.length;++r)e.push(t.charCodeAt(r)&255);return e}function Yw(t,e){let r,n,i,o=[];for(let a=0;a<t.length&&!((e-=2)<0);++a)r=t.charCodeAt(a),n=r>>8,i=r%256,o.push(i),o.push(n);return o}function Hl(t){return Wa.toByteArray(Kw(t))}function Ni(t,e,r,n){let i;for(i=0;i<n&&!(i+r>=e.length||i>=t.length);++i)e[i+r]=t[i];return i}function ct(t,e){return t instanceof e||t!=null&&t.constructor!=null&&t.constructor.name!=null&&t.constructor.name===e.name}function Ja(t){return t!==t}var Jw=(function(){let t="0123456789abcdef",e=new Array(256);for(let r=0;r<16;++r){let n=r*16;for(let i=0;i<16;++i)e[n+i]=t[r]+t[i]}return e})();function Dt(t){return typeof BigInt>"u"?Qw:t}function Qw(){throw new Error("BigInt not supported")}});var es=N((Qa,Ul)=>{var Mi=vn(),lt=Mi.Buffer;function Dl(t,e){for(var r in t)e[r]=t[r]}lt.from&&lt.alloc&&lt.allocUnsafe&&lt.allocUnsafeSlow?Ul.exports=Mi:(Dl(Mi,Qa),Qa.Buffer=ar);function ar(t,e,r){return lt(t,e,r)}ar.prototype=Object.create(lt.prototype);Dl(lt,ar);ar.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return lt(t,e,r)};ar.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=lt(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};ar.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return lt(t)};ar.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Mi.SlowBuffer(t)}});var jl=N((ts,zl)=>{var Fi=vn(),dt=Fi.Buffer;function Gl(t,e){for(var r in t)e[r]=t[r]}dt.from&&dt.alloc&&dt.allocUnsafe&&dt.allocUnsafeSlow?zl.exports=Fi:(Gl(Fi,ts),ts.Buffer=sr);function sr(t,e,r){return dt(t,e,r)}sr.prototype=Object.create(dt.prototype);Gl(dt,sr);sr.from=function(t,e,r){if(typeof t=="number")throw new TypeError("Argument must not be a number");return dt(t,e,r)};sr.alloc=function(t,e,r){if(typeof t!="number")throw new TypeError("Argument must be a number");var n=dt(t);return e!==void 0?typeof r=="string"?n.fill(e,r):n.fill(e):n.fill(0),n};sr.allocUnsafe=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return dt(t)};sr.allocUnsafeSlow=function(t){if(typeof t!="number")throw new TypeError("Argument must be a number");return Fi.SlowBuffer(t)}});var ql=N((b2,Wl)=>{var ey={}.toString;Wl.exports=Array.isArray||function(t){return ey.call(t)=="[object Array]"}});var Nr=N((v2,Vl)=>{"use strict";Vl.exports=TypeError});var rs=N((x2,Zl)=>{"use strict";Zl.exports=Object});var Xl=N((_2,Kl)=>{"use strict";Kl.exports=Error});var Jl=N((E2,Yl)=>{"use strict";Yl.exports=EvalError});var ed=N((k2,Ql)=>{"use strict";Ql.exports=RangeError});var rd=N((C2,td)=>{"use strict";td.exports=ReferenceError});var ns=N((S2,nd)=>{"use strict";nd.exports=SyntaxError});var od=N((T2,id)=>{"use strict";id.exports=URIError});var sd=N((A2,ad)=>{"use strict";ad.exports=Math.abs});var ld=N((I2,cd)=>{"use strict";cd.exports=Math.floor});var ud=N((R2,dd)=>{"use strict";dd.exports=Math.max});var hd=N((P2,fd)=>{"use strict";fd.exports=Math.min});var md=N((O2,pd)=>{"use strict";pd.exports=Math.pow});var wd=N((B2,gd)=>{"use strict";gd.exports=Math.round});var bd=N(($2,yd)=>{"use strict";yd.exports=Number.isNaN||function(e){return e!==e}});var xd=N((N2,vd)=>{"use strict";var ty=bd();vd.exports=function(e){return ty(e)||e===0?e:e<0?-1:1}});var Ed=N((M2,_d)=>{"use strict";_d.exports=Object.getOwnPropertyDescriptor});var Mr=N((F2,kd)=>{"use strict";var Li=Ed();if(Li)try{Li([],"length")}catch{Li=null}kd.exports=Li});var xn=N((L2,Cd)=>{"use strict";var Hi=Object.defineProperty||!1;if(Hi)try{Hi({},"a",{value:1})}catch{Hi=!1}Cd.exports=Hi});var is=N((H2,Sd)=>{"use strict";Sd.exports=function(){if(typeof Symbol!="function"||typeof Object.getOwnPropertySymbols!="function")return!1;if(typeof Symbol.iterator=="symbol")return!0;var e={},r=Symbol("test"),n=Object(r);if(typeof r=="string"||Object.prototype.toString.call(r)!=="[object Symbol]"||Object.prototype.toString.call(n)!=="[object Symbol]")return!1;var i=42;e[r]=i;for(var o in e)return!1;if(typeof Object.keys=="function"&&Object.keys(e).length!==0||typeof Object.getOwnPropertyNames=="function"&&Object.getOwnPropertyNames(e).length!==0)return!1;var a=Object.getOwnPropertySymbols(e);if(a.length!==1||a[0]!==r||!Object.prototype.propertyIsEnumerable.call(e,r))return!1;if(typeof Object.getOwnPropertyDescriptor=="function"){var s=Object.getOwnPropertyDescriptor(e,r);if(s.value!==i||s.enumerable!==!0)return!1}return!0}});var Id=N((D2,Ad)=>{"use strict";var Td=typeof Symbol<"u"&&Symbol,ry=is();Ad.exports=function(){return typeof Td!="function"||typeof Symbol!="function"||typeof Td("foo")!="symbol"||typeof Symbol("bar")!="symbol"?!1:ry()}});var os=N((U2,Rd)=>{"use strict";Rd.exports=typeof Reflect<"u"&&Reflect.getPrototypeOf||null});var as=N((G2,Pd)=>{"use strict";var ny=rs();Pd.exports=ny.getPrototypeOf||null});var $d=N((z2,Bd)=>{"use strict";var iy="Function.prototype.bind called on incompatible ",oy=Object.prototype.toString,ay=Math.max,sy="[object Function]",Od=function(e,r){for(var n=[],i=0;i<e.length;i+=1)n[i]=e[i];for(var o=0;o<r.length;o+=1)n[o+e.length]=r[o];return n},cy=function(e,r){for(var n=[],i=r||0,o=0;i<e.length;i+=1,o+=1)n[o]=e[i];return n},ly=function(t,e){for(var r="",n=0;n<t.length;n+=1)r+=t[n],n+1<t.length&&(r+=e);return r};Bd.exports=function(e){var r=this;if(typeof r!="function"||oy.apply(r)!==sy)throw new TypeError(iy+r);for(var n=cy(arguments,1),i,o=function(){if(this instanceof i){var d=r.apply(this,Od(n,arguments));return Object(d)===d?d:this}return r.apply(e,Od(n,arguments))},a=ay(0,r.length-n.length),s=[],c=0;c<a;c++)s[c]="$"+c;if(i=Function("binder","return function ("+ly(s,",")+"){ return binder.apply(this,arguments); }")(o),r.prototype){var l=function(){};l.prototype=r.prototype,i.prototype=new l,l.prototype=null}return i}});var Fr=N((j2,Nd)=>{"use strict";var dy=$d();Nd.exports=Function.prototype.bind||dy});var Di=N((W2,Md)=>{"use strict";Md.exports=Function.prototype.call});var Ui=N((q2,Fd)=>{"use strict";Fd.exports=Function.prototype.apply});var Hd=N((V2,Ld)=>{"use strict";Ld.exports=typeof Reflect<"u"&&Reflect&&Reflect.apply});var ss=N((Z2,Dd)=>{"use strict";var uy=Fr(),fy=Ui(),hy=Di(),py=Hd();Dd.exports=py||uy.call(hy,fy)});var Gi=N((K2,Ud)=>{"use strict";var my=Fr(),gy=Nr(),wy=Di(),yy=ss();Ud.exports=function(e){if(e.length<1||typeof e[0]!="function")throw new gy("a function is required");return yy(my,wy,e)}});var Vd=N((X2,qd)=>{"use strict";var by=Gi(),Gd=Mr(),jd;try{jd=[].__proto__===Array.prototype}catch(t){if(!t||typeof t!="object"||!("code"in t)||t.code!=="ERR_PROTO_ACCESS")throw t}var cs=!!jd&&Gd&&Gd(Object.prototype,"__proto__"),Wd=Object,zd=Wd.getPrototypeOf;qd.exports=cs&&typeof cs.get=="function"?by([cs.get]):typeof zd=="function"?function(e){return zd(e==null?e:Wd(e))}:!1});var ls=N((Y2,Yd)=>{"use strict";var Zd=os(),Kd=as(),Xd=Vd();Yd.exports=Zd?function(e){return Zd(e)}:Kd?function(e){if(!e||typeof e!="object"&&typeof e!="function")throw new TypeError("getProto: not an object");return Kd(e)}:Xd?function(e){return Xd(e)}:null});var Qd=N((J2,Jd)=>{"use strict";var vy=Function.prototype.call,xy=Object.prototype.hasOwnProperty,_y=Fr();Jd.exports=_y.call(vy,xy)});var fs=N((Q2,ou)=>{"use strict";var Z,Ey=rs(),ky=Xl(),Cy=Jl(),Sy=ed(),Ty=rd(),Ur=ns(),Dr=Nr(),Ay=od(),Iy=sd(),Ry=ld(),Py=ud(),Oy=hd(),By=md(),$y=wd(),Ny=xd(),nu=Function,ds=function(t){try{return nu('"use strict"; return ('+t+").constructor;")()}catch{}},_n=Mr(),My=xn(),us=function(){throw new Dr},Fy=_n?(function(){try{return arguments.callee,us}catch{try{return _n(arguments,"callee").get}catch{return us}}})():us,Lr=Id()(),ye=ls(),Ly=as(),Hy=os(),iu=Ui(),En=Di(),Hr={},Dy=typeof Uint8Array>"u"||!ye?Z:ye(Uint8Array),cr={__proto__:null,"%AggregateError%":typeof AggregateError>"u"?Z:AggregateError,"%Array%":Array,"%ArrayBuffer%":typeof ArrayBuffer>"u"?Z:ArrayBuffer,"%ArrayIteratorPrototype%":Lr&&ye?ye([][Symbol.iterator]()):Z,"%AsyncFromSyncIteratorPrototype%":Z,"%AsyncFunction%":Hr,"%AsyncGenerator%":Hr,"%AsyncGeneratorFunction%":Hr,"%AsyncIteratorPrototype%":Hr,"%Atomics%":typeof Atomics>"u"?Z:Atomics,"%BigInt%":typeof BigInt>"u"?Z:BigInt,"%BigInt64Array%":typeof BigInt64Array>"u"?Z:BigInt64Array,"%BigUint64Array%":typeof BigUint64Array>"u"?Z:BigUint64Array,"%Boolean%":Boolean,"%DataView%":typeof DataView>"u"?Z:DataView,"%Date%":Date,"%decodeURI%":decodeURI,"%decodeURIComponent%":decodeURIComponent,"%encodeURI%":encodeURI,"%encodeURIComponent%":encodeURIComponent,"%Error%":ky,"%eval%":eval,"%EvalError%":Cy,"%Float16Array%":typeof Float16Array>"u"?Z:Float16Array,"%Float32Array%":typeof Float32Array>"u"?Z:Float32Array,"%Float64Array%":typeof Float64Array>"u"?Z:Float64Array,"%FinalizationRegistry%":typeof FinalizationRegistry>"u"?Z:FinalizationRegistry,"%Function%":nu,"%GeneratorFunction%":Hr,"%Int8Array%":typeof Int8Array>"u"?Z:Int8Array,"%Int16Array%":typeof Int16Array>"u"?Z:Int16Array,"%Int32Array%":typeof Int32Array>"u"?Z:Int32Array,"%isFinite%":isFinite,"%isNaN%":isNaN,"%IteratorPrototype%":Lr&&ye?ye(ye([][Symbol.iterator]())):Z,"%JSON%":typeof JSON=="object"?JSON:Z,"%Map%":typeof Map>"u"?Z:Map,"%MapIteratorPrototype%":typeof Map>"u"||!Lr||!ye?Z:ye(new Map()[Symbol.iterator]()),"%Math%":Math,"%Number%":Number,"%Object%":Ey,"%Object.getOwnPropertyDescriptor%":_n,"%parseFloat%":parseFloat,"%parseInt%":parseInt,"%Promise%":typeof Promise>"u"?Z:Promise,"%Proxy%":typeof Proxy>"u"?Z:Proxy,"%RangeError%":Sy,"%ReferenceError%":Ty,"%Reflect%":typeof Reflect>"u"?Z:Reflect,"%RegExp%":RegExp,"%Set%":typeof Set>"u"?Z:Set,"%SetIteratorPrototype%":typeof Set>"u"||!Lr||!ye?Z:ye(new Set()[Symbol.iterator]()),"%SharedArrayBuffer%":typeof SharedArrayBuffer>"u"?Z:SharedArrayBuffer,"%String%":String,"%StringIteratorPrototype%":Lr&&ye?ye(""[Symbol.iterator]()):Z,"%Symbol%":Lr?Symbol:Z,"%SyntaxError%":Ur,"%ThrowTypeError%":Fy,"%TypedArray%":Dy,"%TypeError%":Dr,"%Uint8Array%":typeof Uint8Array>"u"?Z:Uint8Array,"%Uint8ClampedArray%":typeof Uint8ClampedArray>"u"?Z:Uint8ClampedArray,"%Uint16Array%":typeof Uint16Array>"u"?Z:Uint16Array,"%Uint32Array%":typeof Uint32Array>"u"?Z:Uint32Array,"%URIError%":Ay,"%WeakMap%":typeof WeakMap>"u"?Z:WeakMap,"%WeakRef%":typeof WeakRef>"u"?Z:WeakRef,"%WeakSet%":typeof WeakSet>"u"?Z:WeakSet,"%Function.prototype.call%":En,"%Function.prototype.apply%":iu,"%Object.defineProperty%":My,"%Object.getPrototypeOf%":Ly,"%Math.abs%":Iy,"%Math.floor%":Ry,"%Math.max%":Py,"%Math.min%":Oy,"%Math.pow%":By,"%Math.round%":$y,"%Math.sign%":Ny,"%Reflect.getPrototypeOf%":Hy};if(ye)try{null.error}catch(t){eu=ye(ye(t)),cr["%Error.prototype%"]=eu}var eu,Uy=function t(e){var r;if(e==="%AsyncFunction%")r=ds("async function () {}");else if(e==="%GeneratorFunction%")r=ds("function* () {}");else if(e==="%AsyncGeneratorFunction%")r=ds("async function* () {}");else if(e==="%AsyncGenerator%"){var n=t("%AsyncGeneratorFunction%");n&&(r=n.prototype)}else if(e==="%AsyncIteratorPrototype%"){var i=t("%AsyncGenerator%");i&&ye&&(r=ye(i.prototype))}return cr[e]=r,r},tu={__proto__:null,"%ArrayBufferPrototype%":["ArrayBuffer","prototype"],"%ArrayPrototype%":["Array","prototype"],"%ArrayProto_entries%":["Array","prototype","entries"],"%ArrayProto_forEach%":["Array","prototype","forEach"],"%ArrayProto_keys%":["Array","prototype","keys"],"%ArrayProto_values%":["Array","prototype","values"],"%AsyncFunctionPrototype%":["AsyncFunction","prototype"],"%AsyncGenerator%":["AsyncGeneratorFunction","prototype"],"%AsyncGeneratorPrototype%":["AsyncGeneratorFunction","prototype","prototype"],"%BooleanPrototype%":["Boolean","prototype"],"%DataViewPrototype%":["DataView","prototype"],"%DatePrototype%":["Date","prototype"],"%ErrorPrototype%":["Error","prototype"],"%EvalErrorPrototype%":["EvalError","prototype"],"%Float32ArrayPrototype%":["Float32Array","prototype"],"%Float64ArrayPrototype%":["Float64Array","prototype"],"%FunctionPrototype%":["Function","prototype"],"%Generator%":["GeneratorFunction","prototype"],"%GeneratorPrototype%":["GeneratorFunction","prototype","prototype"],"%Int8ArrayPrototype%":["Int8Array","prototype"],"%Int16ArrayPrototype%":["Int16Array","prototype"],"%Int32ArrayPrototype%":["Int32Array","prototype"],"%JSONParse%":["JSON","parse"],"%JSONStringify%":["JSON","stringify"],"%MapPrototype%":["Map","prototype"],"%NumberPrototype%":["Number","prototype"],"%ObjectPrototype%":["Object","prototype"],"%ObjProto_toString%":["Object","prototype","toString"],"%ObjProto_valueOf%":["Object","prototype","valueOf"],"%PromisePrototype%":["Promise","prototype"],"%PromiseProto_then%":["Promise","prototype","then"],"%Promise_all%":["Promise","all"],"%Promise_reject%":["Promise","reject"],"%Promise_resolve%":["Promise","resolve"],"%RangeErrorPrototype%":["RangeError","prototype"],"%ReferenceErrorPrototype%":["ReferenceError","prototype"],"%RegExpPrototype%":["RegExp","prototype"],"%SetPrototype%":["Set","prototype"],"%SharedArrayBufferPrototype%":["SharedArrayBuffer","prototype"],"%StringPrototype%":["String","prototype"],"%SymbolPrototype%":["Symbol","prototype"],"%SyntaxErrorPrototype%":["SyntaxError","prototype"],"%TypedArrayPrototype%":["TypedArray","prototype"],"%TypeErrorPrototype%":["TypeError","prototype"],"%Uint8ArrayPrototype%":["Uint8Array","prototype"],"%Uint8ClampedArrayPrototype%":["Uint8ClampedArray","prototype"],"%Uint16ArrayPrototype%":["Uint16Array","prototype"],"%Uint32ArrayPrototype%":["Uint32Array","prototype"],"%URIErrorPrototype%":["URIError","prototype"],"%WeakMapPrototype%":["WeakMap","prototype"],"%WeakSetPrototype%":["WeakSet","prototype"]},kn=Fr(),zi=Qd(),Gy=kn.call(En,Array.prototype.concat),zy=kn.call(iu,Array.prototype.splice),ru=kn.call(En,String.prototype.replace),ji=kn.call(En,String.prototype.slice),jy=kn.call(En,RegExp.prototype.exec),Wy=/[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,qy=/\\(\\)?/g,Vy=function(e){var r=ji(e,0,1),n=ji(e,-1);if(r==="%"&&n!=="%")throw new Ur("invalid intrinsic syntax, expected closing `%`");if(n==="%"&&r!=="%")throw new Ur("invalid intrinsic syntax, expected opening `%`");var i=[];return ru(e,Wy,function(o,a,s,c){i[i.length]=s?ru(c,qy,"$1"):a||o}),i},Zy=function(e,r){var n=e,i;if(zi(tu,n)&&(i=tu[n],n="%"+i[0]+"%"),zi(cr,n)){var o=cr[n];if(o===Hr&&(o=Uy(n)),typeof o>"u"&&!r)throw new Dr("intrinsic "+e+" exists, but is not available. Please file an issue!");return{alias:i,name:n,value:o}}throw new Ur("intrinsic "+e+" does not exist!")};ou.exports=function(e,r){if(typeof e!="string"||e.length===0)throw new Dr("intrinsic name must be a non-empty string");if(arguments.length>1&&typeof r!="boolean")throw new Dr('"allowMissing" argument must be a boolean');if(jy(/^%?[^%]*%?$/,e)===null)throw new Ur("`%` may not be present anywhere but at the beginning and end of the intrinsic name");var n=Vy(e),i=n.length>0?n[0]:"",o=Zy("%"+i+"%",r),a=o.name,s=o.value,c=!1,l=o.alias;l&&(i=l[0],zy(n,Gy([0,1],l)));for(var d=1,u=!0;d<n.length;d+=1){var f=n[d],h=ji(f,0,1),p=ji(f,-1);if((h==='"'||h==="'"||h==="`"||p==='"'||p==="'"||p==="`")&&h!==p)throw new Ur("property names with quotes must have matching quotes");if((f==="constructor"||!u)&&(c=!0),i+="."+f,a="%"+i+"%",zi(cr,a))s=cr[a];else if(s!=null){if(!(f in s)){if(!r)throw new Dr("base intrinsic for "+e+" exists, but the property is not available.");return}if(_n&&d+1>=n.length){var m=_n(s,f);u=!!m,u&&"get"in m&&!("originalValue"in m.get)?s=m.get:s=s[f]}else u=zi(s,f),s=s[f];u&&!c&&(cr[a]=s)}}return s}});var hs=N((eC,cu)=>{"use strict";var au=fs(),su=Gi(),Ky=su([au("%String.prototype.indexOf%")]);cu.exports=function(e,r){var n=au(e,!!r);return typeof n=="function"&&Ky(e,".prototype.")>-1?su([n]):n}});var fu=N((tC,uu)=>{"use strict";var du=Function.prototype.toString,Gr=typeof Reflect=="object"&&Reflect!==null&&Reflect.apply,ms,Wi;if(typeof Gr=="function"&&typeof Object.defineProperty=="function")try{ms=Object.defineProperty({},"length",{get:function(){throw Wi}}),Wi={},Gr(function(){throw 42},null,ms)}catch(t){t!==Wi&&(Gr=null)}else Gr=null;var Xy=/^\s*class\b/,gs=function(e){try{var r=du.call(e);return Xy.test(r)}catch{return!1}},ps=function(e){try{return gs(e)?!1:(du.call(e),!0)}catch{return!1}},qi=Object.prototype.toString,Yy="[object Object]",Jy="[object Function]",Qy="[object GeneratorFunction]",eb="[object HTMLAllCollection]",tb="[object HTML document.all class]",rb="[object HTMLCollection]",nb=typeof Symbol=="function"&&!!Symbol.toStringTag,ib=!(0 in[,]),ws=function(){return!1};typeof document=="object"&&(lu=document.all,qi.call(lu)===qi.call(document.all)&&(ws=function(e){if((ib||!e)&&(typeof e>"u"||typeof e=="object"))try{var r=qi.call(e);return(r===eb||r===tb||r===rb||r===Yy)&&e("")==null}catch{}return!1}));var lu;uu.exports=Gr?function(e){if(ws(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;try{Gr(e,null,ms)}catch(r){if(r!==Wi)return!1}return!gs(e)&&ps(e)}:function(e){if(ws(e))return!0;if(!e||typeof e!="function"&&typeof e!="object")return!1;if(nb)return ps(e);if(gs(e))return!1;var r=qi.call(e);return r!==Jy&&r!==Qy&&!/^\[object HTML/.test(r)?!1:ps(e)}});var mu=N((rC,pu)=>{"use strict";var ob=fu(),ab=Object.prototype.toString,hu=Object.prototype.hasOwnProperty,sb=function(e,r,n){for(var i=0,o=e.length;i<o;i++)hu.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))},cb=function(e,r,n){for(var i=0,o=e.length;i<o;i++)n==null?r(e.charAt(i),i,e):r.call(n,e.charAt(i),i,e)},lb=function(e,r,n){for(var i in e)hu.call(e,i)&&(n==null?r(e[i],i,e):r.call(n,e[i],i,e))};function db(t){return ab.call(t)==="[object Array]"}pu.exports=function(e,r,n){if(!ob(r))throw new TypeError("iterator must be a function");var i;arguments.length>=3&&(i=n),db(e)?sb(e,r,i):typeof e=="string"?cb(e,r,i):lb(e,r,i)}});var wu=N((nC,gu)=>{"use strict";gu.exports=["Float16Array","Float32Array","Float64Array","Int8Array","Int16Array","Int32Array","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array"]});var bu=N((iC,yu)=>{"use strict";var ys=wu(),ub=typeof globalThis>"u"?global:globalThis;yu.exports=function(){for(var e=[],r=0;r<ys.length;r++)typeof ub[ys[r]]=="function"&&(e[e.length]=ys[r]);return e}});var Eu=N((oC,_u)=>{"use strict";var vu=xn(),fb=ns(),zr=Nr(),xu=Mr();_u.exports=function(e,r,n){if(!e||typeof e!="object"&&typeof e!="function")throw new zr("`obj` must be an object or a function`");if(typeof r!="string"&&typeof r!="symbol")throw new zr("`property` must be a string or a symbol`");if(arguments.length>3&&typeof arguments[3]!="boolean"&&arguments[3]!==null)throw new zr("`nonEnumerable`, if provided, must be a boolean or null");if(arguments.length>4&&typeof arguments[4]!="boolean"&&arguments[4]!==null)throw new zr("`nonWritable`, if provided, must be a boolean or null");if(arguments.length>5&&typeof arguments[5]!="boolean"&&arguments[5]!==null)throw new zr("`nonConfigurable`, if provided, must be a boolean or null");if(arguments.length>6&&typeof arguments[6]!="boolean")throw new zr("`loose`, if provided, must be a boolean");var i=arguments.length>3?arguments[3]:null,o=arguments.length>4?arguments[4]:null,a=arguments.length>5?arguments[5]:null,s=arguments.length>6?arguments[6]:!1,c=!!xu&&xu(e,r);if(vu)vu(e,r,{configurable:a===null&&c?c.configurable:!a,enumerable:i===null&&c?c.enumerable:!i,value:n,writable:o===null&&c?c.writable:!o});else if(s||!i&&!o&&!a)e[r]=n;else throw new fb("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.")}});var Su=N((aC,Cu)=>{"use strict";var bs=xn(),ku=function(){return!!bs};ku.hasArrayLengthDefineBug=function(){if(!bs)return null;try{return bs([],"length",{value:1}).length!==1}catch{return!0}};Cu.exports=ku});var Pu=N((sC,Ru)=>{"use strict";var hb=fs(),Tu=Eu(),pb=Su()(),Au=Mr(),Iu=Nr(),mb=hb("%Math.floor%");Ru.exports=function(e,r){if(typeof e!="function")throw new Iu("`fn` is not a function");if(typeof r!="number"||r<0||r>4294967295||mb(r)!==r)throw new Iu("`length` must be a positive 32-bit integer");var n=arguments.length>2&&!!arguments[2],i=!0,o=!0;if("length"in e&&Au){var a=Au(e,"length");a&&!a.configurable&&(i=!1),a&&!a.writable&&(o=!1)}return(i||o||!n)&&(pb?Tu(e,"length",r,!0,!0):Tu(e,"length",r)),e}});var Bu=N((cC,Ou)=>{"use strict";var gb=Fr(),wb=Ui(),yb=ss();Ou.exports=function(){return yb(gb,wb,arguments)}});var Mu=N((lC,Vi)=>{"use strict";var bb=Pu(),$u=xn(),vb=Gi(),Nu=Bu();Vi.exports=function(e){var r=vb(arguments),n=1+e.length-(arguments.length-1);return bb(r,n>0?n:0,!0)};$u?$u(Vi.exports,"apply",{value:Nu}):Vi.exports.apply=Nu});var Lu=N((dC,Fu)=>{"use strict";var xb=is();Fu.exports=function(){return xb()&&!!Symbol.toStringTag}});var zu=N((uC,Gu)=>{"use strict";var Xi=mu(),_b=bu(),Hu=Mu(),xs=hs(),Ki=Mr(),Zi=ls(),Eb=xs("Object.prototype.toString"),Uu=Lu()(),Du=typeof globalThis>"u"?global:globalThis,vs=_b(),_s=xs("String.prototype.slice"),kb=xs("Array.prototype.indexOf",!0)||function(e,r){for(var n=0;n<e.length;n+=1)if(e[n]===r)return n;return-1},Yi={__proto__:null};Uu&&Ki&&Zi?Xi(vs,function(t){var e=new Du[t];if(Symbol.toStringTag in e&&Zi){var r=Zi(e),n=Ki(r,Symbol.toStringTag);if(!n&&r){var i=Zi(r);n=Ki(i,Symbol.toStringTag)}if(n&&n.get){var o=Hu(n.get);Yi["$"+t]=o}}}):Xi(vs,function(t){var e=new Du[t],r=e.slice||e.set;if(r){var n=Hu(r);Yi["$"+t]=n}});function Cb(t){var e=!1;return Xi(Yi,function(r,n){if(!e)try{"$"+r(t)===n&&(e=_s(n,1))}catch{}}),e}function Sb(t){var e=!1;return Xi(Yi,function(r,n){if(!e)try{r(t),e=_s(n,1)}catch{}}),e}function Tb(t){return kb(vs,t)>-1}Gu.exports=function(e){if(!e||typeof e!="object")return!1;if(!Uu){var r=_s(Eb(e),8,-1);return Tb(r)?r:r!=="Object"?!1:Sb(e)}return Ki?Cb(e):null}});var Wu=N((fC,ju)=>{"use strict";var Ab=zu();ju.exports=function(e){return!!Ab(e)}});var Vu=N((hC,qu)=>{"use strict";var Ib=Nr(),Rb=hs(),Pb=Rb("TypedArray.prototype.buffer",!0),Ob=Wu();qu.exports=Pb||function(e){if(!Ob(e))throw new Ib("Not a Typed Array");return e.buffer}});var Xu=N((pC,Ku)=>{"use strict";var et=jl().Buffer,Bb=ql(),$b=Vu(),Nb=ArrayBuffer.isView||function(e){try{return $b(e),!0}catch{return!1}},Mb=typeof Uint8Array<"u",Zu=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",Fb=Zu&&(et.prototype instanceof Uint8Array||et.TYPED_ARRAY_SUPPORT);Ku.exports=function(e,r){if(et.isBuffer(e))return e.constructor&&!("isBuffer"in e)?et.from(e):e;if(typeof e=="string")return et.from(e,r);if(Zu&&Nb(e)){if(e.byteLength===0)return et.alloc(0);if(Fb){var n=et.from(e.buffer,e.byteOffset,e.byteLength);if(n.byteLength===e.byteLength)return n}var i=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),o=et.from(i);if(o.length===e.byteLength)return o}if(Mb&&e instanceof Uint8Array)return et.from(e);var a=Bb(e);if(a)for(var s=0;s<e.length;s+=1){var c=e[s];if(typeof c!="number"||c<0||c>255||~~c!==c)throw new RangeError("Array items must be numbers in the range 0-255.")}if(a||et.isBuffer(e)&&e.constructor&&typeof e.constructor.isBuffer=="function"&&e.constructor.isBuffer(e))return et.from(e);throw new TypeError('The "data" argument must be a string, an Array, a Buffer, a Uint8Array, or a DataView.')}});var Ju=N((mC,Yu)=>{"use strict";var Lb=es().Buffer,Hb=Xu();function Ji(t,e){this._block=Lb.alloc(t),this._finalSize=e,this._blockSize=t,this._len=0}Ji.prototype.update=function(t,e){t=Hb(t,e||"utf8");for(var r=this._block,n=this._blockSize,i=t.length,o=this._len,a=0;a<i;){for(var s=o%n,c=Math.min(i-a,n-s),l=0;l<c;l++)r[s+l]=t[a+l];o+=c,a+=c,o%n===0&&this._update(r)}return this._len+=i,this};Ji.prototype.digest=function(t){var e=this._len%this._blockSize;this._block[e]=128,this._block.fill(0,e+1),e>=this._finalSize&&(this._update(this._block),this._block.fill(0));var r=this._len*8;if(r<=4294967295)this._block.writeUInt32BE(r,this._blockSize-4);else{var n=(r&4294967295)>>>0,i=(r-n)/4294967296;this._block.writeUInt32BE(i,this._blockSize-8),this._block.writeUInt32BE(n,this._blockSize-4)}this._update(this._block);var o=this._hash();return t?o.toString(t):o};Ji.prototype._update=function(){throw new Error("_update must be implemented by subclass")};Yu.exports=Ji});var tf=N((gC,ef)=>{"use strict";var Db=bl(),Qu=Ju(),Ub=es().Buffer,Gb=[1518500249,1859775393,-1894007588,-899497514],zb=new Array(80);function Cn(){this.init(),this._w=zb,Qu.call(this,64,56)}Db(Cn,Qu);Cn.prototype.init=function(){return this._a=1732584193,this._b=4023233417,this._c=2562383102,this._d=271733878,this._e=3285377520,this};function jb(t){return t<<1|t>>>31}function Wb(t){return t<<5|t>>>27}function qb(t){return t<<30|t>>>2}function Vb(t,e,r,n){return t===0?e&r|~e&n:t===2?e&r|e&n|r&n:e^r^n}Cn.prototype._update=function(t){for(var e=this._w,r=this._a|0,n=this._b|0,i=this._c|0,o=this._d|0,a=this._e|0,s=0;s<16;++s)e[s]=t.readInt32BE(s*4);for(;s<80;++s)e[s]=jb(e[s-3]^e[s-8]^e[s-14]^e[s-16]);for(var c=0;c<80;++c){var l=~~(c/20),d=Wb(r)+Vb(l,n,i,o)+a+e[c]+Gb[l]|0;a=o,o=i,i=qb(n),n=r,r=d}this._a=r+this._a|0,this._b=n+this._b|0,this._c=i+this._c|0,this._d=o+this._d|0,this._e=a+this._e|0};Cn.prototype._hash=function(){var t=Ub.allocUnsafe(20);return t.writeInt32BE(this._a|0,0),t.writeInt32BE(this._b|0,4),t.writeInt32BE(this._c|0,8),t.writeInt32BE(this._d|0,12),t.writeInt32BE(this._e|0,16),t};ef.exports=Cn});var nf=N((wC,rf)=>{"use strict";var De=function(t){if(t=t||{},this.Promise=t.Promise||Promise,this.queues=Object.create(null),this.domainReentrant=t.domainReentrant||!1,this.domainReentrant){if(typeof process>"u"||typeof process.domain>"u")throw new Error("Domain-reentrant locks require `process.domain` to exist. Please flip `opts.domainReentrant = false`, use a NodeJS version that still implements Domain, or install a browser polyfill.");this.domains=Object.create(null)}this.timeout=t.timeout||De.DEFAULT_TIMEOUT,this.maxOccupationTime=t.maxOccupationTime||De.DEFAULT_MAX_OCCUPATION_TIME,this.maxExecutionTime=t.maxExecutionTime||De.DEFAULT_MAX_EXECUTION_TIME,t.maxPending===1/0||Number.isInteger(t.maxPending)&&t.maxPending>=0?this.maxPending=t.maxPending:this.maxPending=De.DEFAULT_MAX_PENDING};De.DEFAULT_TIMEOUT=0;De.DEFAULT_MAX_OCCUPATION_TIME=0;De.DEFAULT_MAX_EXECUTION_TIME=0;De.DEFAULT_MAX_PENDING=1e3;De.prototype.acquire=function(t,e,r,n){if(Array.isArray(t))return this._acquireBatch(t,e,r,n);if(typeof e!="function")throw new Error("You must pass a function to execute");var i=null,o=null,a=null;typeof r!="function"&&(n=r,r=null,a=new this.Promise(function(v,x){i=v,o=x})),n=n||{};var s=!1,c=null,l=null,d=null,u=this,f=function(v,x,S){l&&(clearTimeout(l),l=null),d&&(clearTimeout(d),d=null),v&&(u.queues[t]&&u.queues[t].length===0&&delete u.queues[t],u.domainReentrant&&delete u.domains[t]),s||(a?x?o(x):i(S):typeof r=="function"&&r(x,S),s=!0),v&&u.queues[t]&&u.queues[t].length>0&&u.queues[t].shift()()},h=function(v){if(s)return f(v);c&&(clearTimeout(c),c=null),u.domainReentrant&&v&&(u.domains[t]=process.domain);var x=n.maxExecutionTime||u.maxExecutionTime;if(x&&(d=setTimeout(function(){u.queues[t]&&f(v,new Error("Maximum execution time is exceeded "+t))},x)),e.length===1){var S=!1;try{e(function(k,I){S||(S=!0,f(v,k,I))})}catch(k){S||(S=!0,f(v,k))}}else u._promiseTry(function(){return e()}).then(function(k){f(v,void 0,k)},function(k){f(v,k)})};u.domainReentrant&&process.domain&&(h=process.domain.bind(h));var p=n.maxPending||u.maxPending;if(!u.queues[t])u.queues[t]=[],h(!0);else if(u.domainReentrant&&process.domain&&process.domain===u.domains[t])h(!1);else if(u.queues[t].length>=p)f(!1,new Error("Too many pending tasks in queue "+t));else{var m=function(){h(!0)};n.skipQueue?u.queues[t].unshift(m):u.queues[t].push(m);var w=n.timeout||u.timeout;w&&(c=setTimeout(function(){c=null,f(!1,new Error("async-lock timed out in queue "+t))},w))}var g=n.maxOccupationTime||u.maxOccupationTime;if(g&&(l=setTimeout(function(){u.queues[t]&&f(!1,new Error("Maximum occupation time is exceeded in queue "+t))},g)),a)return a};De.prototype._acquireBatch=function(t,e,r,n){typeof r!="function"&&(n=r,r=null);var i=this,o=function(s,c){return function(l){i.acquire(s,c,l,n)}},a=t.reduceRight(function(s,c){return o(c,s)},e);if(typeof r=="function")a(r);else return new this.Promise(function(s,c){a.length===1?a(function(l,d){l?c(l):s(d)}):s(a())})};De.prototype.isBusy=function(t){return t?!!this.queues[t]:Object.keys(this.queues).length>0};De.prototype._promiseTry=function(t){try{return this.Promise.resolve(t())}catch(e){return this.Promise.reject(e)}};rf.exports=De});var af=N((yC,of)=>{"use strict";of.exports=nf()});var cf=N((bC,sf)=>{"use strict";function Zb(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ut(t,e,r){return e=e instanceof RegExp?e:new RegExp(Zb(e),"g"),t.replace(e,r)}var Kb={clean:function(e){if(typeof e!="string")throw new Error("Expected a string, received: "+e);return e=ut(e,"./","/"),e=ut(e,"..","."),e=ut(e," ","-"),e=ut(e,/^[~^:?*\\\-]/g,""),e=ut(e,/[~^:?*\\]/g,"-"),e=ut(e,/[~^:?*\\\-]$/g,""),e=ut(e,"@{","-"),e=ut(e,/\.$/g,""),e=ut(e,/\/$/g,""),e=ut(e,/\.lock$/g,""),e}};sf.exports=Kb});var df=N(Es=>{var lf;(function(t){typeof DO_NOT_EXPORT_CRC>"u"?typeof Es=="object"?t(Es):typeof define=="function"&&define.amd?define(function(){var e={};return t(e),e}):t(lf={}):t(lf={})})(function(t){t.version="1.2.2";function e(){for(var b=0,E=new Array(256),y=0;y!=256;++y)b=y,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,b=b&1?-306674912^b>>>1:b>>>1,E[y]=b;return typeof Int32Array<"u"?new Int32Array(E):E}var r=e();function n(b){var E=0,y=0,_=0,C=typeof Int32Array<"u"?new Int32Array(4096):new Array(4096);for(_=0;_!=256;++_)C[_]=b[_];for(_=0;_!=256;++_)for(y=b[_],E=256+_;E<4096;E+=256)y=C[E]=y>>>8^b[y&255];var A=[];for(_=1;_!=16;++_)A[_-1]=typeof Int32Array<"u"?C.subarray(_*256,_*256+256):C.slice(_*256,_*256+256);return A}var i=n(r),o=i[0],a=i[1],s=i[2],c=i[3],l=i[4],d=i[5],u=i[6],f=i[7],h=i[8],p=i[9],m=i[10],w=i[11],g=i[12],v=i[13],x=i[14];function S(b,E){for(var y=E^-1,_=0,C=b.length;_<C;)y=y>>>8^r[(y^b.charCodeAt(_++))&255];return~y}function k(b,E){for(var y=E^-1,_=b.length-15,C=0;C<_;)y=x[b[C++]^y&255]^v[b[C++]^y>>8&255]^g[b[C++]^y>>16&255]^w[b[C++]^y>>>24]^m[b[C++]]^p[b[C++]]^h[b[C++]]^f[b[C++]]^u[b[C++]]^d[b[C++]]^l[b[C++]]^c[b[C++]]^s[b[C++]]^a[b[C++]]^o[b[C++]]^r[b[C++]];for(_+=15;C<_;)y=y>>>8^r[(y^b[C++])&255];return~y}function I(b,E){for(var y=E^-1,_=0,C=b.length,A=0,P=0;_<C;)A=b.charCodeAt(_++),A<128?y=y>>>8^r[(y^A)&255]:A<2048?(y=y>>>8^r[(y^(192|A>>6&31))&255],y=y>>>8^r[(y^(128|A&63))&255]):A>=55296&&A<57344?(A=(A&1023)+64,P=b.charCodeAt(_++)&1023,y=y>>>8^r[(y^(240|A>>8&7))&255],y=y>>>8^r[(y^(128|A>>2&63))&255],y=y>>>8^r[(y^(128|P>>6&15|(A&3)<<4))&255],y=y>>>8^r[(y^(128|P&63))&255]):(y=y>>>8^r[(y^(224|A>>12&15))&255],y=y>>>8^r[(y^(128|A>>6&63))&255],y=y>>>8^r[(y^(128|A&63))&255]);return~y}t.table=r,t.bstr=S,t.buf=k,t.str=I})});var St=N(Ie=>{"use strict";var Xb=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";function Yb(t,e){return Object.prototype.hasOwnProperty.call(t,e)}Ie.assign=function(t){for(var e=Array.prototype.slice.call(arguments,1);e.length;){var r=e.shift();if(r){if(typeof r!="object")throw new TypeError(r+"must be non-object");for(var n in r)Yb(r,n)&&(t[n]=r[n])}}return t};Ie.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var Jb={arraySet:function(t,e,r,n,i){if(e.subarray&&t.subarray){t.set(e.subarray(r,r+n),i);return}for(var o=0;o<n;o++)t[i+o]=e[r+o]},flattenChunks:function(t){var e,r,n,i,o,a;for(n=0,e=0,r=t.length;e<r;e++)n+=t[e].length;for(a=new Uint8Array(n),i=0,e=0,r=t.length;e<r;e++)o=t[e],a.set(o,i),i+=o.length;return a}},Qb={arraySet:function(t,e,r,n,i){for(var o=0;o<n;o++)t[i+o]=e[r+o]},flattenChunks:function(t){return[].concat.apply([],t)}};Ie.setTyped=function(t){t?(Ie.Buf8=Uint8Array,Ie.Buf16=Uint16Array,Ie.Buf32=Int32Array,Ie.assign(Ie,Jb)):(Ie.Buf8=Array,Ie.Buf16=Array,Ie.Buf32=Array,Ie.assign(Ie,Qb))};Ie.setTyped(Xb)});var Bf=N(qr=>{"use strict";var ev=St(),tv=4,uf=0,ff=1,rv=2;function Wr(t){for(var e=t.length;--e>=0;)t[e]=0}var nv=0,yf=1,iv=2,ov=3,av=258,Rs=29,Pn=256,Tn=Pn+1+Rs,jr=30,Ps=19,bf=2*Tn+1,lr=15,ks=16,sv=7,Os=256,vf=16,xf=17,_f=18,As=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],Qi=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],cv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],Ef=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],lv=512,Tt=new Array((Tn+2)*2);Wr(Tt);var Sn=new Array(jr*2);Wr(Sn);var An=new Array(lv);Wr(An);var In=new Array(av-ov+1);Wr(In);var Bs=new Array(Rs);Wr(Bs);var eo=new Array(jr);Wr(eo);function Cs(t,e,r,n,i){this.static_tree=t,this.extra_bits=e,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=t&&t.length}var kf,Cf,Sf;function Ss(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function Tf(t){return t<256?An[t]:An[256+(t>>>7)]}function Rn(t,e){t.pending_buf[t.pending++]=e&255,t.pending_buf[t.pending++]=e>>>8&255}function Oe(t,e,r){t.bi_valid>ks-r?(t.bi_buf|=e<<t.bi_valid&65535,Rn(t,t.bi_buf),t.bi_buf=e>>ks-t.bi_valid,t.bi_valid+=r-ks):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=r)}function ft(t,e,r){Oe(t,r[e*2],r[e*2+1])}function Af(t,e){var r=0;do r|=t&1,t>>>=1,r<<=1;while(--e>0);return r>>>1}function dv(t){t.bi_valid===16?(Rn(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=t.bi_buf&255,t.bi_buf>>=8,t.bi_valid-=8)}function uv(t,e){var r=e.dyn_tree,n=e.max_code,i=e.stat_desc.static_tree,o=e.stat_desc.has_stree,a=e.stat_desc.extra_bits,s=e.stat_desc.extra_base,c=e.stat_desc.max_length,l,d,u,f,h,p,m=0;for(f=0;f<=lr;f++)t.bl_count[f]=0;for(r[t.heap[t.heap_max]*2+1]=0,l=t.heap_max+1;l<bf;l++)d=t.heap[l],f=r[r[d*2+1]*2+1]+1,f>c&&(f=c,m++),r[d*2+1]=f,!(d>n)&&(t.bl_count[f]++,h=0,d>=s&&(h=a[d-s]),p=r[d*2],t.opt_len+=p*(f+h),o&&(t.static_len+=p*(i[d*2+1]+h)));if(m!==0){do{for(f=c-1;t.bl_count[f]===0;)f--;t.bl_count[f]--,t.bl_count[f+1]+=2,t.bl_count[c]--,m-=2}while(m>0);for(f=c;f!==0;f--)for(d=t.bl_count[f];d!==0;)u=t.heap[--l],!(u>n)&&(r[u*2+1]!==f&&(t.opt_len+=(f-r[u*2+1])*r[u*2],r[u*2+1]=f),d--)}}function If(t,e,r){var n=new Array(lr+1),i=0,o,a;for(o=1;o<=lr;o++)n[o]=i=i+r[o-1]<<1;for(a=0;a<=e;a++){var s=t[a*2+1];s!==0&&(t[a*2]=Af(n[s]++,s))}}function fv(){var t,e,r,n,i,o=new Array(lr+1);for(r=0,n=0;n<Rs-1;n++)for(Bs[n]=r,t=0;t<1<<As[n];t++)In[r++]=n;for(In[r-1]=n,i=0,n=0;n<16;n++)for(eo[n]=i,t=0;t<1<<Qi[n];t++)An[i++]=n;for(i>>=7;n<jr;n++)for(eo[n]=i<<7,t=0;t<1<<Qi[n]-7;t++)An[256+i++]=n;for(e=0;e<=lr;e++)o[e]=0;for(t=0;t<=143;)Tt[t*2+1]=8,t++,o[8]++;for(;t<=255;)Tt[t*2+1]=9,t++,o[9]++;for(;t<=279;)Tt[t*2+1]=7,t++,o[7]++;for(;t<=287;)Tt[t*2+1]=8,t++,o[8]++;for(If(Tt,Tn+1,o),t=0;t<jr;t++)Sn[t*2+1]=5,Sn[t*2]=Af(t,5);kf=new Cs(Tt,As,Pn+1,Tn,lr),Cf=new Cs(Sn,Qi,0,jr,lr),Sf=new Cs(new Array(0),cv,0,Ps,sv)}function Rf(t){var e;for(e=0;e<Tn;e++)t.dyn_ltree[e*2]=0;for(e=0;e<jr;e++)t.dyn_dtree[e*2]=0;for(e=0;e<Ps;e++)t.bl_tree[e*2]=0;t.dyn_ltree[Os*2]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function Pf(t){t.bi_valid>8?Rn(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function hv(t,e,r,n){Pf(t),n&&(Rn(t,r),Rn(t,~r)),ev.arraySet(t.pending_buf,t.window,e,r,t.pending),t.pending+=r}function hf(t,e,r,n){var i=e*2,o=r*2;return t[i]<t[o]||t[i]===t[o]&&n[e]<=n[r]}function Ts(t,e,r){for(var n=t.heap[r],i=r<<1;i<=t.heap_len&&(i<t.heap_len&&hf(e,t.heap[i+1],t.heap[i],t.depth)&&i++,!hf(e,n,t.heap[i],t.depth));)t.heap[r]=t.heap[i],r=i,i<<=1;t.heap[r]=n}function pf(t,e,r){var n,i,o=0,a,s;if(t.last_lit!==0)do n=t.pending_buf[t.d_buf+o*2]<<8|t.pending_buf[t.d_buf+o*2+1],i=t.pending_buf[t.l_buf+o],o++,n===0?ft(t,i,e):(a=In[i],ft(t,a+Pn+1,e),s=As[a],s!==0&&(i-=Bs[a],Oe(t,i,s)),n--,a=Tf(n),ft(t,a,r),s=Qi[a],s!==0&&(n-=eo[a],Oe(t,n,s)));while(o<t.last_lit);ft(t,Os,e)}function Is(t,e){var r=e.dyn_tree,n=e.stat_desc.static_tree,i=e.stat_desc.has_stree,o=e.stat_desc.elems,a,s,c=-1,l;for(t.heap_len=0,t.heap_max=bf,a=0;a<o;a++)r[a*2]!==0?(t.heap[++t.heap_len]=c=a,t.depth[a]=0):r[a*2+1]=0;for(;t.heap_len<2;)l=t.heap[++t.heap_len]=c<2?++c:0,r[l*2]=1,t.depth[l]=0,t.opt_len--,i&&(t.static_len-=n[l*2+1]);for(e.max_code=c,a=t.heap_len>>1;a>=1;a--)Ts(t,r,a);l=o;do a=t.heap[1],t.heap[1]=t.heap[t.heap_len--],Ts(t,r,1),s=t.heap[1],t.heap[--t.heap_max]=a,t.heap[--t.heap_max]=s,r[l*2]=r[a*2]+r[s*2],t.depth[l]=(t.depth[a]>=t.depth[s]?t.depth[a]:t.depth[s])+1,r[a*2+1]=r[s*2+1]=l,t.heap[1]=l++,Ts(t,r,1);while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],uv(t,e),If(r,c,t.bl_count)}function mf(t,e,r){var n,i=-1,o,a=e[1],s=0,c=7,l=4;for(a===0&&(c=138,l=3),e[(r+1)*2+1]=65535,n=0;n<=r;n++)o=a,a=e[(n+1)*2+1],!(++s<c&&o===a)&&(s<l?t.bl_tree[o*2]+=s:o!==0?(o!==i&&t.bl_tree[o*2]++,t.bl_tree[vf*2]++):s<=10?t.bl_tree[xf*2]++:t.bl_tree[_f*2]++,s=0,i=o,a===0?(c=138,l=3):o===a?(c=6,l=3):(c=7,l=4))}function gf(t,e,r){var n,i=-1,o,a=e[1],s=0,c=7,l=4;for(a===0&&(c=138,l=3),n=0;n<=r;n++)if(o=a,a=e[(n+1)*2+1],!(++s<c&&o===a)){if(s<l)do ft(t,o,t.bl_tree);while(--s!==0);else o!==0?(o!==i&&(ft(t,o,t.bl_tree),s--),ft(t,vf,t.bl_tree),Oe(t,s-3,2)):s<=10?(ft(t,xf,t.bl_tree),Oe(t,s-3,3)):(ft(t,_f,t.bl_tree),Oe(t,s-11,7));s=0,i=o,a===0?(c=138,l=3):o===a?(c=6,l=3):(c=7,l=4)}}function pv(t){var e;for(mf(t,t.dyn_ltree,t.l_desc.max_code),mf(t,t.dyn_dtree,t.d_desc.max_code),Is(t,t.bl_desc),e=Ps-1;e>=3&&t.bl_tree[Ef[e]*2+1]===0;e--);return t.opt_len+=3*(e+1)+5+5+4,e}function mv(t,e,r,n){var i;for(Oe(t,e-257,5),Oe(t,r-1,5),Oe(t,n-4,4),i=0;i<n;i++)Oe(t,t.bl_tree[Ef[i]*2+1],3);gf(t,t.dyn_ltree,e-1),gf(t,t.dyn_dtree,r-1)}function gv(t){var e=4093624447,r;for(r=0;r<=31;r++,e>>>=1)if(e&1&&t.dyn_ltree[r*2]!==0)return uf;if(t.dyn_ltree[18]!==0||t.dyn_ltree[20]!==0||t.dyn_ltree[26]!==0)return ff;for(r=32;r<Pn;r++)if(t.dyn_ltree[r*2]!==0)return ff;return uf}var wf=!1;function wv(t){wf||(fv(),wf=!0),t.l_desc=new Ss(t.dyn_ltree,kf),t.d_desc=new Ss(t.dyn_dtree,Cf),t.bl_desc=new Ss(t.bl_tree,Sf),t.bi_buf=0,t.bi_valid=0,Rf(t)}function Of(t,e,r,n){Oe(t,(nv<<1)+(n?1:0),3),hv(t,e,r,!0)}function yv(t){Oe(t,yf<<1,3),ft(t,Os,Tt),dv(t)}function bv(t,e,r,n){var i,o,a=0;t.level>0?(t.strm.data_type===rv&&(t.strm.data_type=gv(t)),Is(t,t.l_desc),Is(t,t.d_desc),a=pv(t),i=t.opt_len+3+7>>>3,o=t.static_len+3+7>>>3,o<=i&&(i=o)):i=o=r+5,r+4<=i&&e!==-1?Of(t,e,r,n):t.strategy===tv||o===i?(Oe(t,(yf<<1)+(n?1:0),3),pf(t,Tt,Sn)):(Oe(t,(iv<<1)+(n?1:0),3),mv(t,t.l_desc.max_code+1,t.d_desc.max_code+1,a+1),pf(t,t.dyn_ltree,t.dyn_dtree)),Rf(t),n&&Pf(t)}function vv(t,e,r){return t.pending_buf[t.d_buf+t.last_lit*2]=e>>>8&255,t.pending_buf[t.d_buf+t.last_lit*2+1]=e&255,t.pending_buf[t.l_buf+t.last_lit]=r&255,t.last_lit++,e===0?t.dyn_ltree[r*2]++:(t.matches++,e--,t.dyn_ltree[(In[r]+Pn+1)*2]++,t.dyn_dtree[Tf(e)*2]++),t.last_lit===t.lit_bufsize-1}qr._tr_init=wv;qr._tr_stored_block=Of;qr._tr_flush_block=bv;qr._tr_tally=vv;qr._tr_align=yv});var $s=N((EC,$f)=>{"use strict";function xv(t,e,r,n){for(var i=t&65535|0,o=t>>>16&65535|0,a=0;r!==0;){a=r>2e3?2e3:r,r-=a;do i=i+e[n++]|0,o=o+i|0;while(--a);i%=65521,o%=65521}return i|o<<16|0}$f.exports=xv});var Ns=N((kC,Nf)=>{"use strict";function _v(){for(var t,e=[],r=0;r<256;r++){t=r;for(var n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;e[r]=t}return e}var Ev=_v();function kv(t,e,r,n){var i=Ev,o=n+r;t^=-1;for(var a=n;a<o;a++)t=t>>>8^i[(t^e[a])&255];return t^-1}Nf.exports=kv});var to=N((CC,Mf)=>{"use strict";Mf.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}});var Wf=N(mt=>{"use strict";var Re=St(),qe=Bf(),Df=$s(),Ut=Ns(),Cv=to(),hr=0,Sv=1,Tv=3,qt=4,Ff=5,pt=0,Lf=1,Ve=-2,Av=-3,Ms=-5,Iv=-1,Rv=1,ro=2,Pv=3,Ov=4,Bv=0,$v=2,ao=8,Nv=9,Mv=15,Fv=8,Lv=29,Hv=256,Ls=Hv+1+Lv,Dv=30,Uv=19,Gv=2*Ls+1,zv=15,Y=3,jt=258,tt=jt+Y+1,jv=32,so=42,Hs=69,no=73,io=91,oo=103,dr=113,Bn=666,me=1,$n=2,ur=3,Kr=4,Wv=3;function Wt(t,e){return t.msg=Cv[e],e}function Hf(t){return(t<<1)-(t>4?9:0)}function zt(t){for(var e=t.length;--e>=0;)t[e]=0}function Gt(t){var e=t.state,r=e.pending;r>t.avail_out&&(r=t.avail_out),r!==0&&(Re.arraySet(t.output,e.pending_buf,e.pending_out,r,t.next_out),t.next_out+=r,e.pending_out+=r,t.total_out+=r,t.avail_out-=r,e.pending-=r,e.pending===0&&(e.pending_out=0))}function Ee(t,e){qe._tr_flush_block(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,Gt(t.strm)}function Q(t,e){t.pending_buf[t.pending++]=e}function On(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=e&255}function qv(t,e,r,n){var i=t.avail_in;return i>n&&(i=n),i===0?0:(t.avail_in-=i,Re.arraySet(e,t.input,t.next_in,i,r),t.state.wrap===1?t.adler=Df(t.adler,e,i,r):t.state.wrap===2&&(t.adler=Ut(t.adler,e,i,r)),t.next_in+=i,t.total_in+=i,i)}function Uf(t,e){var r=t.max_chain_length,n=t.strstart,i,o,a=t.prev_length,s=t.nice_match,c=t.strstart>t.w_size-tt?t.strstart-(t.w_size-tt):0,l=t.window,d=t.w_mask,u=t.prev,f=t.strstart+jt,h=l[n+a-1],p=l[n+a];t.prev_length>=t.good_match&&(r>>=2),s>t.lookahead&&(s=t.lookahead);do if(i=e,!(l[i+a]!==p||l[i+a-1]!==h||l[i]!==l[n]||l[++i]!==l[n+1])){n+=2,i++;do;while(l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&l[++n]===l[++i]&&n<f);if(o=jt-(f-n),n=f-jt,o>a){if(t.match_start=e,a=o,o>=s)break;h=l[n+a-1],p=l[n+a]}}while((e=u[e&d])>c&&--r!==0);return a<=t.lookahead?a:t.lookahead}function fr(t){var e=t.w_size,r,n,i,o,a;do{if(o=t.window_size-t.lookahead-t.strstart,t.strstart>=e+(e-tt)){Re.arraySet(t.window,t.window,e,e,0),t.match_start-=e,t.strstart-=e,t.block_start-=e,n=t.hash_size,r=n;do i=t.head[--r],t.head[r]=i>=e?i-e:0;while(--n);n=e,r=n;do i=t.prev[--r],t.prev[r]=i>=e?i-e:0;while(--n);o+=e}if(t.strm.avail_in===0)break;if(n=qv(t.strm,t.window,t.strstart+t.lookahead,o),t.lookahead+=n,t.lookahead+t.insert>=Y)for(a=t.strstart-t.insert,t.ins_h=t.window[a],t.ins_h=(t.ins_h<<t.hash_shift^t.window[a+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[a+Y-1])&t.hash_mask,t.prev[a&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=a,a++,t.insert--,!(t.lookahead+t.insert<Y)););}while(t.lookahead<tt&&t.strm.avail_in!==0)}function Vv(t,e){var r=65535;for(r>t.pending_buf_size-5&&(r=t.pending_buf_size-5);;){if(t.lookahead<=1){if(fr(t),t.lookahead===0&&e===hr)return me;if(t.lookahead===0)break}t.strstart+=t.lookahead,t.lookahead=0;var n=t.block_start+r;if((t.strstart===0||t.strstart>=n)&&(t.lookahead=t.strstart-n,t.strstart=n,Ee(t,!1),t.strm.avail_out===0)||t.strstart-t.block_start>=t.w_size-tt&&(Ee(t,!1),t.strm.avail_out===0))return me}return t.insert=0,e===qt?(Ee(t,!0),t.strm.avail_out===0?ur:Kr):(t.strstart>t.block_start&&(Ee(t,!1),t.strm.avail_out===0),me)}function Fs(t,e){for(var r,n;;){if(t.lookahead<tt){if(fr(t),t.lookahead<tt&&e===hr)return me;if(t.lookahead===0)break}if(r=0,t.lookahead>=Y&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+Y-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),r!==0&&t.strstart-r<=t.w_size-tt&&(t.match_length=Uf(t,r)),t.match_length>=Y)if(n=qe._tr_tally(t,t.strstart-t.match_start,t.match_length-Y),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=Y){t.match_length--;do t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+Y-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart;while(--t.match_length!==0);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else n=qe._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(n&&(Ee(t,!1),t.strm.avail_out===0))return me}return t.insert=t.strstart<Y-1?t.strstart:Y-1,e===qt?(Ee(t,!0),t.strm.avail_out===0?ur:Kr):t.last_lit&&(Ee(t,!1),t.strm.avail_out===0)?me:$n}function Vr(t,e){for(var r,n,i;;){if(t.lookahead<tt){if(fr(t),t.lookahead<tt&&e===hr)return me;if(t.lookahead===0)break}if(r=0,t.lookahead>=Y&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+Y-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=Y-1,r!==0&&t.prev_length<t.max_lazy_match&&t.strstart-r<=t.w_size-tt&&(t.match_length=Uf(t,r),t.match_length<=5&&(t.strategy===Rv||t.match_length===Y&&t.strstart-t.match_start>4096)&&(t.match_length=Y-1)),t.prev_length>=Y&&t.match_length<=t.prev_length){i=t.strstart+t.lookahead-Y,n=qe._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-Y),t.lookahead-=t.prev_length-1,t.prev_length-=2;do++t.strstart<=i&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+Y-1])&t.hash_mask,r=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart);while(--t.prev_length!==0);if(t.match_available=0,t.match_length=Y-1,t.strstart++,n&&(Ee(t,!1),t.strm.avail_out===0))return me}else if(t.match_available){if(n=qe._tr_tally(t,0,t.window[t.strstart-1]),n&&Ee(t,!1),t.strstart++,t.lookahead--,t.strm.avail_out===0)return me}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(n=qe._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<Y-1?t.strstart:Y-1,e===qt?(Ee(t,!0),t.strm.avail_out===0?ur:Kr):t.last_lit&&(Ee(t,!1),t.strm.avail_out===0)?me:$n}function Zv(t,e){for(var r,n,i,o,a=t.window;;){if(t.lookahead<=jt){if(fr(t),t.lookahead<=jt&&e===hr)return me;if(t.lookahead===0)break}if(t.match_length=0,t.lookahead>=Y&&t.strstart>0&&(i=t.strstart-1,n=a[i],n===a[++i]&&n===a[++i]&&n===a[++i])){o=t.strstart+jt;do;while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<o);t.match_length=jt-(o-i),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=Y?(r=qe._tr_tally(t,1,t.match_length-Y),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(r=qe._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),r&&(Ee(t,!1),t.strm.avail_out===0))return me}return t.insert=0,e===qt?(Ee(t,!0),t.strm.avail_out===0?ur:Kr):t.last_lit&&(Ee(t,!1),t.strm.avail_out===0)?me:$n}function Kv(t,e){for(var r;;){if(t.lookahead===0&&(fr(t),t.lookahead===0)){if(e===hr)return me;break}if(t.match_length=0,r=qe._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,r&&(Ee(t,!1),t.strm.avail_out===0))return me}return t.insert=0,e===qt?(Ee(t,!0),t.strm.avail_out===0?ur:Kr):t.last_lit&&(Ee(t,!1),t.strm.avail_out===0)?me:$n}function ht(t,e,r,n,i){this.good_length=t,this.max_lazy=e,this.nice_length=r,this.max_chain=n,this.func=i}var Zr;Zr=[new ht(0,0,0,0,Vv),new ht(4,4,8,4,Fs),new ht(4,5,16,8,Fs),new ht(4,6,32,32,Fs),new ht(4,4,16,16,Vr),new ht(8,16,32,32,Vr),new ht(8,16,128,128,Vr),new ht(8,32,128,256,Vr),new ht(32,128,258,1024,Vr),new ht(32,258,258,4096,Vr)];function Xv(t){t.window_size=2*t.w_size,zt(t.head),t.max_lazy_match=Zr[t.level].max_lazy,t.good_match=Zr[t.level].good_length,t.nice_match=Zr[t.level].nice_length,t.max_chain_length=Zr[t.level].max_chain,t.strstart=0,t.block_start=0,t.lookahead=0,t.insert=0,t.match_length=t.prev_length=Y-1,t.match_available=0,t.ins_h=0}function Yv(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=ao,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new Re.Buf16(Gv*2),this.dyn_dtree=new Re.Buf16((2*Dv+1)*2),this.bl_tree=new Re.Buf16((2*Uv+1)*2),zt(this.dyn_ltree),zt(this.dyn_dtree),zt(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new Re.Buf16(zv+1),this.heap=new Re.Buf16(2*Ls+1),zt(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new Re.Buf16(2*Ls+1),zt(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Gf(t){var e;return!t||!t.state?Wt(t,Ve):(t.total_in=t.total_out=0,t.data_type=$v,e=t.state,e.pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?so:dr,t.adler=e.wrap===2?0:1,e.last_flush=hr,qe._tr_init(e),pt)}function zf(t){var e=Gf(t);return e===pt&&Xv(t.state),e}function Jv(t,e){return!t||!t.state||t.state.wrap!==2?Ve:(t.state.gzhead=e,pt)}function jf(t,e,r,n,i,o){if(!t)return Ve;var a=1;if(e===Iv&&(e=6),n<0?(a=0,n=-n):n>15&&(a=2,n-=16),i<1||i>Nv||r!==ao||n<8||n>15||e<0||e>9||o<0||o>Ov)return Wt(t,Ve);n===8&&(n=9);var s=new Yv;return t.state=s,s.strm=t,s.wrap=a,s.gzhead=null,s.w_bits=n,s.w_size=1<<s.w_bits,s.w_mask=s.w_size-1,s.hash_bits=i+7,s.hash_size=1<<s.hash_bits,s.hash_mask=s.hash_size-1,s.hash_shift=~~((s.hash_bits+Y-1)/Y),s.window=new Re.Buf8(s.w_size*2),s.head=new Re.Buf16(s.hash_size),s.prev=new Re.Buf16(s.w_size),s.lit_bufsize=1<<i+6,s.pending_buf_size=s.lit_bufsize*4,s.pending_buf=new Re.Buf8(s.pending_buf_size),s.d_buf=1*s.lit_bufsize,s.l_buf=3*s.lit_bufsize,s.level=e,s.strategy=o,s.method=r,zf(t)}function Qv(t,e){return jf(t,e,ao,Mv,Fv,Bv)}function ex(t,e){var r,n,i,o;if(!t||!t.state||e>Ff||e<0)return t?Wt(t,Ve):Ve;if(n=t.state,!t.output||!t.input&&t.avail_in!==0||n.status===Bn&&e!==qt)return Wt(t,t.avail_out===0?Ms:Ve);if(n.strm=t,r=n.last_flush,n.last_flush=e,n.status===so)if(n.wrap===2)t.adler=0,Q(n,31),Q(n,139),Q(n,8),n.gzhead?(Q(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),Q(n,n.gzhead.time&255),Q(n,n.gzhead.time>>8&255),Q(n,n.gzhead.time>>16&255),Q(n,n.gzhead.time>>24&255),Q(n,n.level===9?2:n.strategy>=ro||n.level<2?4:0),Q(n,n.gzhead.os&255),n.gzhead.extra&&n.gzhead.extra.length&&(Q(n,n.gzhead.extra.length&255),Q(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(t.adler=Ut(t.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=Hs):(Q(n,0),Q(n,0),Q(n,0),Q(n,0),Q(n,0),Q(n,n.level===9?2:n.strategy>=ro||n.level<2?4:0),Q(n,Wv),n.status=dr);else{var a=ao+(n.w_bits-8<<4)<<8,s=-1;n.strategy>=ro||n.level<2?s=0:n.level<6?s=1:n.level===6?s=2:s=3,a|=s<<6,n.strstart!==0&&(a|=jv),a+=31-a%31,n.status=dr,On(n,a),n.strstart!==0&&(On(n,t.adler>>>16),On(n,t.adler&65535)),t.adler=1}if(n.status===Hs)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(n.gzhead.extra.length&65535)&&!(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Ut(t.adler,n.pending_buf,n.pending-i,i)),Gt(t),i=n.pending,n.pending===n.pending_buf_size));)Q(n,n.gzhead.extra[n.gzindex]&255),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(t.adler=Ut(t.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=no)}else n.status=no;if(n.status===no)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Ut(t.adler,n.pending_buf,n.pending-i,i)),Gt(t),i=n.pending,n.pending===n.pending_buf_size)){o=1;break}n.gzindex<n.gzhead.name.length?o=n.gzhead.name.charCodeAt(n.gzindex++)&255:o=0,Q(n,o)}while(o!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=Ut(t.adler,n.pending_buf,n.pending-i,i)),o===0&&(n.gzindex=0,n.status=io)}else n.status=io;if(n.status===io)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(t.adler=Ut(t.adler,n.pending_buf,n.pending-i,i)),Gt(t),i=n.pending,n.pending===n.pending_buf_size)){o=1;break}n.gzindex<n.gzhead.comment.length?o=n.gzhead.comment.charCodeAt(n.gzindex++)&255:o=0,Q(n,o)}while(o!==0);n.gzhead.hcrc&&n.pending>i&&(t.adler=Ut(t.adler,n.pending_buf,n.pending-i,i)),o===0&&(n.status=oo)}else n.status=oo;if(n.status===oo&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&Gt(t),n.pending+2<=n.pending_buf_size&&(Q(n,t.adler&255),Q(n,t.adler>>8&255),t.adler=0,n.status=dr)):n.status=dr),n.pending!==0){if(Gt(t),t.avail_out===0)return n.last_flush=-1,pt}else if(t.avail_in===0&&Hf(e)<=Hf(r)&&e!==qt)return Wt(t,Ms);if(n.status===Bn&&t.avail_in!==0)return Wt(t,Ms);if(t.avail_in!==0||n.lookahead!==0||e!==hr&&n.status!==Bn){var c=n.strategy===ro?Kv(n,e):n.strategy===Pv?Zv(n,e):Zr[n.level].func(n,e);if((c===ur||c===Kr)&&(n.status=Bn),c===me||c===ur)return t.avail_out===0&&(n.last_flush=-1),pt;if(c===$n&&(e===Sv?qe._tr_align(n):e!==Ff&&(qe._tr_stored_block(n,0,0,!1),e===Tv&&(zt(n.head),n.lookahead===0&&(n.strstart=0,n.block_start=0,n.insert=0))),Gt(t),t.avail_out===0))return n.last_flush=-1,pt}return e!==qt?pt:n.wrap<=0?Lf:(n.wrap===2?(Q(n,t.adler&255),Q(n,t.adler>>8&255),Q(n,t.adler>>16&255),Q(n,t.adler>>24&255),Q(n,t.total_in&255),Q(n,t.total_in>>8&255),Q(n,t.total_in>>16&255),Q(n,t.total_in>>24&255)):(On(n,t.adler>>>16),On(n,t.adler&65535)),Gt(t),n.wrap>0&&(n.wrap=-n.wrap),n.pending!==0?pt:Lf)}function tx(t){var e;return!t||!t.state?Ve:(e=t.state.status,e!==so&&e!==Hs&&e!==no&&e!==io&&e!==oo&&e!==dr&&e!==Bn?Wt(t,Ve):(t.state=null,e===dr?Wt(t,Av):pt))}function rx(t,e){var r=e.length,n,i,o,a,s,c,l,d;if(!t||!t.state||(n=t.state,a=n.wrap,a===2||a===1&&n.status!==so||n.lookahead))return Ve;for(a===1&&(t.adler=Df(t.adler,e,r,0)),n.wrap=0,r>=n.w_size&&(a===0&&(zt(n.head),n.strstart=0,n.block_start=0,n.insert=0),d=new Re.Buf8(n.w_size),Re.arraySet(d,e,r-n.w_size,n.w_size,0),e=d,r=n.w_size),s=t.avail_in,c=t.next_in,l=t.input,t.avail_in=r,t.next_in=0,t.input=e,fr(n);n.lookahead>=Y;){i=n.strstart,o=n.lookahead-(Y-1);do n.ins_h=(n.ins_h<<n.hash_shift^n.window[i+Y-1])&n.hash_mask,n.prev[i&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=i,i++;while(--o);n.strstart=i,n.lookahead=Y-1,fr(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=Y-1,n.match_available=0,t.next_in=c,t.input=l,t.avail_in=s,n.wrap=a,pt}mt.deflateInit=Qv;mt.deflateInit2=jf;mt.deflateReset=zf;mt.deflateResetKeep=Gf;mt.deflateSetHeader=Jv;mt.deflate=ex;mt.deflateEnd=tx;mt.deflateSetDictionary=rx;mt.deflateInfo="pako deflate (from Nodeca project)"});var Ds=N(Xr=>{"use strict";var co=St(),qf=!0,Vf=!0;try{String.fromCharCode.apply(null,[0])}catch{qf=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{Vf=!1}var Nn=new co.Buf8(256);for(At=0;At<256;At++)Nn[At]=At>=252?6:At>=248?5:At>=240?4:At>=224?3:At>=192?2:1;var At;Nn[254]=Nn[254]=1;Xr.string2buf=function(t){var e,r,n,i,o,a=t.length,s=0;for(i=0;i<a;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<a&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),s+=r<128?1:r<2048?2:r<65536?3:4;for(e=new co.Buf8(s),o=0,i=0;o<s;i++)r=t.charCodeAt(i),(r&64512)===55296&&i+1<a&&(n=t.charCodeAt(i+1),(n&64512)===56320&&(r=65536+(r-55296<<10)+(n-56320),i++)),r<128?e[o++]=r:r<2048?(e[o++]=192|r>>>6,e[o++]=128|r&63):r<65536?(e[o++]=224|r>>>12,e[o++]=128|r>>>6&63,e[o++]=128|r&63):(e[o++]=240|r>>>18,e[o++]=128|r>>>12&63,e[o++]=128|r>>>6&63,e[o++]=128|r&63);return e};function Zf(t,e){if(e<65534&&(t.subarray&&Vf||!t.subarray&&qf))return String.fromCharCode.apply(null,co.shrinkBuf(t,e));for(var r="",n=0;n<e;n++)r+=String.fromCharCode(t[n]);return r}Xr.buf2binstring=function(t){return Zf(t,t.length)};Xr.binstring2buf=function(t){for(var e=new co.Buf8(t.length),r=0,n=e.length;r<n;r++)e[r]=t.charCodeAt(r);return e};Xr.buf2string=function(t,e){var r,n,i,o,a=e||t.length,s=new Array(a*2);for(n=0,r=0;r<a;){if(i=t[r++],i<128){s[n++]=i;continue}if(o=Nn[i],o>4){s[n++]=65533,r+=o-1;continue}for(i&=o===2?31:o===3?15:7;o>1&&r<a;)i=i<<6|t[r++]&63,o--;if(o>1){s[n++]=65533;continue}i<65536?s[n++]=i:(i-=65536,s[n++]=55296|i>>10&1023,s[n++]=56320|i&1023)}return Zf(s,n)};Xr.utf8border=function(t,e){var r;for(e=e||t.length,e>t.length&&(e=t.length),r=e-1;r>=0&&(t[r]&192)===128;)r--;return r<0||r===0?e:r+Nn[t[r]]>e?r:e}});var Us=N((AC,Kf)=>{"use strict";function nx(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}Kf.exports=nx});var Qf=N(Ln=>{"use strict";var Mn=Wf(),Fn=St(),zs=Ds(),js=to(),ix=Us(),Jf=Object.prototype.toString,ox=0,Gs=4,Yr=0,Xf=1,Yf=2,ax=-1,sx=0,cx=8;function pr(t){if(!(this instanceof pr))return new pr(t);this.options=Fn.assign({level:ax,method:cx,chunkSize:16384,windowBits:15,memLevel:8,strategy:sx,to:""},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new ix,this.strm.avail_out=0;var r=Mn.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(r!==Yr)throw new Error(js[r]);if(e.header&&Mn.deflateSetHeader(this.strm,e.header),e.dictionary){var n;if(typeof e.dictionary=="string"?n=zs.string2buf(e.dictionary):Jf.call(e.dictionary)==="[object ArrayBuffer]"?n=new Uint8Array(e.dictionary):n=e.dictionary,r=Mn.deflateSetDictionary(this.strm,n),r!==Yr)throw new Error(js[r]);this._dict_set=!0}}pr.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i,o;if(this.ended)return!1;o=e===~~e?e:e===!0?Gs:ox,typeof t=="string"?r.input=zs.string2buf(t):Jf.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new Fn.Buf8(n),r.next_out=0,r.avail_out=n),i=Mn.deflate(r,o),i!==Xf&&i!==Yr)return this.onEnd(i),this.ended=!0,!1;(r.avail_out===0||r.avail_in===0&&(o===Gs||o===Yf))&&(this.options.to==="string"?this.onData(zs.buf2binstring(Fn.shrinkBuf(r.output,r.next_out))):this.onData(Fn.shrinkBuf(r.output,r.next_out)))}while((r.avail_in>0||r.avail_out===0)&&i!==Xf);return o===Gs?(i=Mn.deflateEnd(this.strm),this.onEnd(i),this.ended=!0,i===Yr):(o===Yf&&(this.onEnd(Yr),r.avail_out=0),!0)};pr.prototype.onData=function(t){this.chunks.push(t)};pr.prototype.onEnd=function(t){t===Yr&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=Fn.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function Ws(t,e){var r=new pr(e);if(r.push(t,!0),r.err)throw r.msg||js[r.err];return r.result}function lx(t,e){return e=e||{},e.raw=!0,Ws(t,e)}function dx(t,e){return e=e||{},e.gzip=!0,Ws(t,e)}Ln.Deflate=pr;Ln.deflate=Ws;Ln.deflateRaw=lx;Ln.gzip=dx});var th=N((RC,eh)=>{"use strict";var lo=30,ux=12;eh.exports=function(e,r){var n,i,o,a,s,c,l,d,u,f,h,p,m,w,g,v,x,S,k,I,b,E,y,_,C;n=e.state,i=e.next_in,_=e.input,o=i+(e.avail_in-5),a=e.next_out,C=e.output,s=a-(r-e.avail_out),c=a+(e.avail_out-257),l=n.dmax,d=n.wsize,u=n.whave,f=n.wnext,h=n.window,p=n.hold,m=n.bits,w=n.lencode,g=n.distcode,v=(1<<n.lenbits)-1,x=(1<<n.distbits)-1;e:do{m<15&&(p+=_[i++]<<m,m+=8,p+=_[i++]<<m,m+=8),S=w[p&v];t:for(;;){if(k=S>>>24,p>>>=k,m-=k,k=S>>>16&255,k===0)C[a++]=S&65535;else if(k&16){I=S&65535,k&=15,k&&(m<k&&(p+=_[i++]<<m,m+=8),I+=p&(1<<k)-1,p>>>=k,m-=k),m<15&&(p+=_[i++]<<m,m+=8,p+=_[i++]<<m,m+=8),S=g[p&x];r:for(;;){if(k=S>>>24,p>>>=k,m-=k,k=S>>>16&255,k&16){if(b=S&65535,k&=15,m<k&&(p+=_[i++]<<m,m+=8,m<k&&(p+=_[i++]<<m,m+=8)),b+=p&(1<<k)-1,b>l){e.msg="invalid distance too far back",n.mode=lo;break e}if(p>>>=k,m-=k,k=a-s,b>k){if(k=b-k,k>u&&n.sane){e.msg="invalid distance too far back",n.mode=lo;break e}if(E=0,y=h,f===0){if(E+=d-k,k<I){I-=k;do C[a++]=h[E++];while(--k);E=a-b,y=C}}else if(f<k){if(E+=d+f-k,k-=f,k<I){I-=k;do C[a++]=h[E++];while(--k);if(E=0,f<I){k=f,I-=k;do C[a++]=h[E++];while(--k);E=a-b,y=C}}}else if(E+=f-k,k<I){I-=k;do C[a++]=h[E++];while(--k);E=a-b,y=C}for(;I>2;)C[a++]=y[E++],C[a++]=y[E++],C[a++]=y[E++],I-=3;I&&(C[a++]=y[E++],I>1&&(C[a++]=y[E++]))}else{E=a-b;do C[a++]=C[E++],C[a++]=C[E++],C[a++]=C[E++],I-=3;while(I>2);I&&(C[a++]=C[E++],I>1&&(C[a++]=C[E++]))}}else if((k&64)===0){S=g[(S&65535)+(p&(1<<k)-1)];continue r}else{e.msg="invalid distance code",n.mode=lo;break e}break}}else if((k&64)===0){S=w[(S&65535)+(p&(1<<k)-1)];continue t}else if(k&32){n.mode=ux;break e}else{e.msg="invalid literal/length code",n.mode=lo;break e}break}}while(i<o&&a<c);I=m>>3,i-=I,m-=I<<3,p&=(1<<m)-1,e.next_in=i,e.next_out=a,e.avail_in=i<o?5+(o-i):5-(i-o),e.avail_out=a<c?257+(c-a):257-(a-c),n.hold=p,n.bits=m}});var ch=N((PC,sh)=>{"use strict";var rh=St(),Jr=15,nh=852,ih=592,oh=0,qs=1,ah=2,fx=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],hx=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],px=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],mx=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];sh.exports=function(e,r,n,i,o,a,s,c){var l=c.bits,d=0,u=0,f=0,h=0,p=0,m=0,w=0,g=0,v=0,x=0,S,k,I,b,E,y=null,_=0,C,A=new rh.Buf16(Jr+1),P=new rh.Buf16(Jr+1),B=null,F=0,q,z,j;for(d=0;d<=Jr;d++)A[d]=0;for(u=0;u<i;u++)A[r[n+u]]++;for(p=l,h=Jr;h>=1&&A[h]===0;h--);if(p>h&&(p=h),h===0)return o[a++]=1<<24|64<<16|0,o[a++]=1<<24|64<<16|0,c.bits=1,0;for(f=1;f<h&&A[f]===0;f++);for(p<f&&(p=f),g=1,d=1;d<=Jr;d++)if(g<<=1,g-=A[d],g<0)return-1;if(g>0&&(e===oh||h!==1))return-1;for(P[1]=0,d=1;d<Jr;d++)P[d+1]=P[d]+A[d];for(u=0;u<i;u++)r[n+u]!==0&&(s[P[r[n+u]]++]=u);if(e===oh?(y=B=s,C=19):e===qs?(y=fx,_-=257,B=hx,F-=257,C=256):(y=px,B=mx,C=-1),x=0,u=0,d=f,E=a,m=p,w=0,I=-1,v=1<<p,b=v-1,e===qs&&v>nh||e===ah&&v>ih)return 1;for(;;){q=d-w,s[u]<C?(z=0,j=s[u]):s[u]>C?(z=B[F+s[u]],j=y[_+s[u]]):(z=96,j=0),S=1<<d-w,k=1<<m,f=k;do k-=S,o[E+(x>>w)+k]=q<<24|z<<16|j|0;while(k!==0);for(S=1<<d-1;x&S;)S>>=1;if(S!==0?(x&=S-1,x+=S):x=0,u++,--A[d]===0){if(d===h)break;d=r[n+s[u]]}if(d>p&&(x&b)!==I){for(w===0&&(w=p),E+=f,m=d-w,g=1<<m;m+w<h&&(g-=A[m+w],!(g<=0));)m++,g<<=1;if(v+=1<<m,e===qs&&v>nh||e===ah&&v>ih)return 1;I=x&b,o[I]=p<<24|m<<16|E-a|0}}return x!==0&&(o[E+x]=d-w<<24|64<<16|0),c.bits=p,0}});var zh=N(rt=>{"use strict";var Ue=St(),Js=$s(),gt=Ns(),gx=th(),Hn=ch(),wx=0,$h=1,Nh=2,lh=4,yx=5,uo=6,mr=0,bx=1,vx=2,Ze=-2,Mh=-3,Qs=-4,xx=-5,dh=8,Fh=1,uh=2,fh=3,hh=4,ph=5,mh=6,gh=7,wh=8,yh=9,bh=10,po=11,It=12,Vs=13,vh=14,Zs=15,xh=16,_h=17,Eh=18,kh=19,fo=20,ho=21,Ch=22,Sh=23,Th=24,Ah=25,Ih=26,Ks=27,Rh=28,Ph=29,se=30,ec=31,_x=32,Ex=852,kx=592,Cx=15,Sx=Cx;function Oh(t){return(t>>>24&255)+(t>>>8&65280)+((t&65280)<<8)+((t&255)<<24)}function Tx(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Ue.Buf16(320),this.work=new Ue.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function Lh(t){var e;return!t||!t.state?Ze:(e=t.state,t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=e.wrap&1),e.mode=Fh,e.last=0,e.havedict=0,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new Ue.Buf32(Ex),e.distcode=e.distdyn=new Ue.Buf32(kx),e.sane=1,e.back=-1,mr)}function Hh(t){var e;return!t||!t.state?Ze:(e=t.state,e.wsize=0,e.whave=0,e.wnext=0,Lh(t))}function Dh(t,e){var r,n;return!t||!t.state||(n=t.state,e<0?(r=0,e=-e):(r=(e>>4)+1,e<48&&(e&=15)),e&&(e<8||e>15))?Ze:(n.window!==null&&n.wbits!==e&&(n.window=null),n.wrap=r,n.wbits=e,Hh(t))}function Uh(t,e){var r,n;return t?(n=new Tx,t.state=n,n.window=null,r=Dh(t,e),r!==mr&&(t.state=null),r):Ze}function Ax(t){return Uh(t,Sx)}var Bh=!0,Xs,Ys;function Ix(t){if(Bh){var e;for(Xs=new Ue.Buf32(512),Ys=new Ue.Buf32(32),e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(Hn($h,t.lens,0,288,Xs,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;Hn(Nh,t.lens,0,32,Ys,0,t.work,{bits:5}),Bh=!1}t.lencode=Xs,t.lenbits=9,t.distcode=Ys,t.distbits=5}function Gh(t,e,r,n){var i,o=t.state;return o.window===null&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new Ue.Buf8(o.wsize)),n>=o.wsize?(Ue.arraySet(o.window,e,r-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):(i=o.wsize-o.wnext,i>n&&(i=n),Ue.arraySet(o.window,e,r-n,i,o.wnext),n-=i,n?(Ue.arraySet(o.window,e,r-n,n,0),o.wnext=n,o.whave=o.wsize):(o.wnext+=i,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=i))),0}function Rx(t,e){var r,n,i,o,a,s,c,l,d,u,f,h,p,m,w=0,g,v,x,S,k,I,b,E,y=new Ue.Buf8(4),_,C,A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!t||!t.state||!t.output||!t.input&&t.avail_in!==0)return Ze;r=t.state,r.mode===It&&(r.mode=Vs),a=t.next_out,i=t.output,c=t.avail_out,o=t.next_in,n=t.input,s=t.avail_in,l=r.hold,d=r.bits,u=s,f=c,E=mr;e:for(;;)switch(r.mode){case Fh:if(r.wrap===0){r.mode=Vs;break}for(;d<16;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if(r.wrap&2&&l===35615){r.check=0,y[0]=l&255,y[1]=l>>>8&255,r.check=gt(r.check,y,2,0),l=0,d=0,r.mode=uh;break}if(r.flags=0,r.head&&(r.head.done=!1),!(r.wrap&1)||(((l&255)<<8)+(l>>8))%31){t.msg="incorrect header check",r.mode=se;break}if((l&15)!==dh){t.msg="unknown compression method",r.mode=se;break}if(l>>>=4,d-=4,b=(l&15)+8,r.wbits===0)r.wbits=b;else if(b>r.wbits){t.msg="invalid window size",r.mode=se;break}r.dmax=1<<b,t.adler=r.check=1,r.mode=l&512?bh:It,l=0,d=0;break;case uh:for(;d<16;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if(r.flags=l,(r.flags&255)!==dh){t.msg="unknown compression method",r.mode=se;break}if(r.flags&57344){t.msg="unknown header flags set",r.mode=se;break}r.head&&(r.head.text=l>>8&1),r.flags&512&&(y[0]=l&255,y[1]=l>>>8&255,r.check=gt(r.check,y,2,0)),l=0,d=0,r.mode=fh;case fh:for(;d<32;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}r.head&&(r.head.time=l),r.flags&512&&(y[0]=l&255,y[1]=l>>>8&255,y[2]=l>>>16&255,y[3]=l>>>24&255,r.check=gt(r.check,y,4,0)),l=0,d=0,r.mode=hh;case hh:for(;d<16;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}r.head&&(r.head.xflags=l&255,r.head.os=l>>8),r.flags&512&&(y[0]=l&255,y[1]=l>>>8&255,r.check=gt(r.check,y,2,0)),l=0,d=0,r.mode=ph;case ph:if(r.flags&1024){for(;d<16;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}r.length=l,r.head&&(r.head.extra_len=l),r.flags&512&&(y[0]=l&255,y[1]=l>>>8&255,r.check=gt(r.check,y,2,0)),l=0,d=0}else r.head&&(r.head.extra=null);r.mode=mh;case mh:if(r.flags&1024&&(h=r.length,h>s&&(h=s),h&&(r.head&&(b=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),Ue.arraySet(r.head.extra,n,o,h,b)),r.flags&512&&(r.check=gt(r.check,n,h,o)),s-=h,o+=h,r.length-=h),r.length))break e;r.length=0,r.mode=gh;case gh:if(r.flags&2048){if(s===0)break e;h=0;do b=n[o+h++],r.head&&b&&r.length<65536&&(r.head.name+=String.fromCharCode(b));while(b&&h<s);if(r.flags&512&&(r.check=gt(r.check,n,h,o)),s-=h,o+=h,b)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=wh;case wh:if(r.flags&4096){if(s===0)break e;h=0;do b=n[o+h++],r.head&&b&&r.length<65536&&(r.head.comment+=String.fromCharCode(b));while(b&&h<s);if(r.flags&512&&(r.check=gt(r.check,n,h,o)),s-=h,o+=h,b)break e}else r.head&&(r.head.comment=null);r.mode=yh;case yh:if(r.flags&512){for(;d<16;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if(l!==(r.check&65535)){t.msg="header crc mismatch",r.mode=se;break}l=0,d=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),t.adler=r.check=0,r.mode=It;break;case bh:for(;d<32;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}t.adler=r.check=Oh(l),l=0,d=0,r.mode=po;case po:if(r.havedict===0)return t.next_out=a,t.avail_out=c,t.next_in=o,t.avail_in=s,r.hold=l,r.bits=d,vx;t.adler=r.check=1,r.mode=It;case It:if(e===yx||e===uo)break e;case Vs:if(r.last){l>>>=d&7,d-=d&7,r.mode=Ks;break}for(;d<3;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}switch(r.last=l&1,l>>>=1,d-=1,l&3){case 0:r.mode=vh;break;case 1:if(Ix(r),r.mode=fo,e===uo){l>>>=2,d-=2;break e}break;case 2:r.mode=_h;break;case 3:t.msg="invalid block type",r.mode=se}l>>>=2,d-=2;break;case vh:for(l>>>=d&7,d-=d&7;d<32;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if((l&65535)!==(l>>>16^65535)){t.msg="invalid stored block lengths",r.mode=se;break}if(r.length=l&65535,l=0,d=0,r.mode=Zs,e===uo)break e;case Zs:r.mode=xh;case xh:if(h=r.length,h){if(h>s&&(h=s),h>c&&(h=c),h===0)break e;Ue.arraySet(i,n,o,h,a),s-=h,o+=h,c-=h,a+=h,r.length-=h;break}r.mode=It;break;case _h:for(;d<14;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if(r.nlen=(l&31)+257,l>>>=5,d-=5,r.ndist=(l&31)+1,l>>>=5,d-=5,r.ncode=(l&15)+4,l>>>=4,d-=4,r.nlen>286||r.ndist>30){t.msg="too many length or distance symbols",r.mode=se;break}r.have=0,r.mode=Eh;case Eh:for(;r.have<r.ncode;){for(;d<3;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}r.lens[A[r.have++]]=l&7,l>>>=3,d-=3}for(;r.have<19;)r.lens[A[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,_={bits:r.lenbits},E=Hn(wx,r.lens,0,19,r.lencode,0,r.work,_),r.lenbits=_.bits,E){t.msg="invalid code lengths set",r.mode=se;break}r.have=0,r.mode=kh;case kh:for(;r.have<r.nlen+r.ndist;){for(;w=r.lencode[l&(1<<r.lenbits)-1],g=w>>>24,v=w>>>16&255,x=w&65535,!(g<=d);){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if(x<16)l>>>=g,d-=g,r.lens[r.have++]=x;else{if(x===16){for(C=g+2;d<C;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if(l>>>=g,d-=g,r.have===0){t.msg="invalid bit length repeat",r.mode=se;break}b=r.lens[r.have-1],h=3+(l&3),l>>>=2,d-=2}else if(x===17){for(C=g+3;d<C;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}l>>>=g,d-=g,b=0,h=3+(l&7),l>>>=3,d-=3}else{for(C=g+7;d<C;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}l>>>=g,d-=g,b=0,h=11+(l&127),l>>>=7,d-=7}if(r.have+h>r.nlen+r.ndist){t.msg="invalid bit length repeat",r.mode=se;break}for(;h--;)r.lens[r.have++]=b}}if(r.mode===se)break;if(r.lens[256]===0){t.msg="invalid code -- missing end-of-block",r.mode=se;break}if(r.lenbits=9,_={bits:r.lenbits},E=Hn($h,r.lens,0,r.nlen,r.lencode,0,r.work,_),r.lenbits=_.bits,E){t.msg="invalid literal/lengths set",r.mode=se;break}if(r.distbits=6,r.distcode=r.distdyn,_={bits:r.distbits},E=Hn(Nh,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,_),r.distbits=_.bits,E){t.msg="invalid distances set",r.mode=se;break}if(r.mode=fo,e===uo)break e;case fo:r.mode=ho;case ho:if(s>=6&&c>=258){t.next_out=a,t.avail_out=c,t.next_in=o,t.avail_in=s,r.hold=l,r.bits=d,gx(t,f),a=t.next_out,i=t.output,c=t.avail_out,o=t.next_in,n=t.input,s=t.avail_in,l=r.hold,d=r.bits,r.mode===It&&(r.back=-1);break}for(r.back=0;w=r.lencode[l&(1<<r.lenbits)-1],g=w>>>24,v=w>>>16&255,x=w&65535,!(g<=d);){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if(v&&(v&240)===0){for(S=g,k=v,I=x;w=r.lencode[I+((l&(1<<S+k)-1)>>S)],g=w>>>24,v=w>>>16&255,x=w&65535,!(S+g<=d);){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}l>>>=S,d-=S,r.back+=S}if(l>>>=g,d-=g,r.back+=g,r.length=x,v===0){r.mode=Ih;break}if(v&32){r.back=-1,r.mode=It;break}if(v&64){t.msg="invalid literal/length code",r.mode=se;break}r.extra=v&15,r.mode=Ch;case Ch:if(r.extra){for(C=r.extra;d<C;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}r.length+=l&(1<<r.extra)-1,l>>>=r.extra,d-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=Sh;case Sh:for(;w=r.distcode[l&(1<<r.distbits)-1],g=w>>>24,v=w>>>16&255,x=w&65535,!(g<=d);){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if((v&240)===0){for(S=g,k=v,I=x;w=r.distcode[I+((l&(1<<S+k)-1)>>S)],g=w>>>24,v=w>>>16&255,x=w&65535,!(S+g<=d);){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}l>>>=S,d-=S,r.back+=S}if(l>>>=g,d-=g,r.back+=g,v&64){t.msg="invalid distance code",r.mode=se;break}r.offset=x,r.extra=v&15,r.mode=Th;case Th:if(r.extra){for(C=r.extra;d<C;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}r.offset+=l&(1<<r.extra)-1,l>>>=r.extra,d-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){t.msg="invalid distance too far back",r.mode=se;break}r.mode=Ah;case Ah:if(c===0)break e;if(h=f-c,r.offset>h){if(h=r.offset-h,h>r.whave&&r.sane){t.msg="invalid distance too far back",r.mode=se;break}h>r.wnext?(h-=r.wnext,p=r.wsize-h):p=r.wnext-h,h>r.length&&(h=r.length),m=r.window}else m=i,p=a-r.offset,h=r.length;h>c&&(h=c),c-=h,r.length-=h;do i[a++]=m[p++];while(--h);r.length===0&&(r.mode=ho);break;case Ih:if(c===0)break e;i[a++]=r.length,c--,r.mode=ho;break;case Ks:if(r.wrap){for(;d<32;){if(s===0)break e;s--,l|=n[o++]<<d,d+=8}if(f-=c,t.total_out+=f,r.total+=f,f&&(t.adler=r.check=r.flags?gt(r.check,i,f,a-f):Js(r.check,i,f,a-f)),f=c,(r.flags?l:Oh(l))!==r.check){t.msg="incorrect data check",r.mode=se;break}l=0,d=0}r.mode=Rh;case Rh:if(r.wrap&&r.flags){for(;d<32;){if(s===0)break e;s--,l+=n[o++]<<d,d+=8}if(l!==(r.total&4294967295)){t.msg="incorrect length check",r.mode=se;break}l=0,d=0}r.mode=Ph;case Ph:E=bx;break e;case se:E=Mh;break e;case ec:return Qs;case _x:default:return Ze}return t.next_out=a,t.avail_out=c,t.next_in=o,t.avail_in=s,r.hold=l,r.bits=d,(r.wsize||f!==t.avail_out&&r.mode<se&&(r.mode<Ks||e!==lh))&&Gh(t,t.output,t.next_out,f-t.avail_out)?(r.mode=ec,Qs):(u-=t.avail_in,f-=t.avail_out,t.total_in+=u,t.total_out+=f,r.total+=f,r.wrap&&f&&(t.adler=r.check=r.flags?gt(r.check,i,f,t.next_out-f):Js(r.check,i,f,t.next_out-f)),t.data_type=r.bits+(r.last?64:0)+(r.mode===It?128:0)+(r.mode===fo||r.mode===Zs?256:0),(u===0&&f===0||e===lh)&&E===mr&&(E=xx),E)}function Px(t){if(!t||!t.state)return Ze;var e=t.state;return e.window&&(e.window=null),t.state=null,mr}function Ox(t,e){var r;return!t||!t.state||(r=t.state,(r.wrap&2)===0)?Ze:(r.head=e,e.done=!1,mr)}function Bx(t,e){var r=e.length,n,i,o;return!t||!t.state||(n=t.state,n.wrap!==0&&n.mode!==po)?Ze:n.mode===po&&(i=1,i=Js(i,e,r,0),i!==n.check)?Mh:(o=Gh(t,e,r,r),o?(n.mode=ec,Qs):(n.havedict=1,mr))}rt.inflateReset=Hh;rt.inflateReset2=Dh;rt.inflateResetKeep=Lh;rt.inflateInit=Ax;rt.inflateInit2=Uh;rt.inflate=Rx;rt.inflateEnd=Px;rt.inflateGetHeader=Ox;rt.inflateSetDictionary=Bx;rt.inflateInfo="pako inflate (from Nodeca project)"});var tc=N((BC,jh)=>{"use strict";jh.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var qh=N(($C,Wh)=>{"use strict";function $x(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}Wh.exports=$x});var Zh=N(Un=>{"use strict";var Qr=zh(),Dn=St(),mo=Ds(),pe=tc(),rc=to(),Nx=Us(),Mx=qh(),Vh=Object.prototype.toString;function gr(t){if(!(this instanceof gr))return new gr(t);this.options=Dn.assign({chunkSize:16384,windowBits:0,to:""},t||{});var e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,e.windowBits===0&&(e.windowBits=-15)),e.windowBits>=0&&e.windowBits<16&&!(t&&t.windowBits)&&(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&(e.windowBits&15)===0&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Nx,this.strm.avail_out=0;var r=Qr.inflateInit2(this.strm,e.windowBits);if(r!==pe.Z_OK)throw new Error(rc[r]);if(this.header=new Mx,Qr.inflateGetHeader(this.strm,this.header),e.dictionary&&(typeof e.dictionary=="string"?e.dictionary=mo.string2buf(e.dictionary):Vh.call(e.dictionary)==="[object ArrayBuffer]"&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(r=Qr.inflateSetDictionary(this.strm,e.dictionary),r!==pe.Z_OK)))throw new Error(rc[r])}gr.prototype.push=function(t,e){var r=this.strm,n=this.options.chunkSize,i=this.options.dictionary,o,a,s,c,l,d=!1;if(this.ended)return!1;a=e===~~e?e:e===!0?pe.Z_FINISH:pe.Z_NO_FLUSH,typeof t=="string"?r.input=mo.binstring2buf(t):Vh.call(t)==="[object ArrayBuffer]"?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(r.avail_out===0&&(r.output=new Dn.Buf8(n),r.next_out=0,r.avail_out=n),o=Qr.inflate(r,pe.Z_NO_FLUSH),o===pe.Z_NEED_DICT&&i&&(o=Qr.inflateSetDictionary(this.strm,i)),o===pe.Z_BUF_ERROR&&d===!0&&(o=pe.Z_OK,d=!1),o!==pe.Z_STREAM_END&&o!==pe.Z_OK)return this.onEnd(o),this.ended=!0,!1;r.next_out&&(r.avail_out===0||o===pe.Z_STREAM_END||r.avail_in===0&&(a===pe.Z_FINISH||a===pe.Z_SYNC_FLUSH))&&(this.options.to==="string"?(s=mo.utf8border(r.output,r.next_out),c=r.next_out-s,l=mo.buf2string(r.output,s),r.next_out=c,r.avail_out=n-c,c&&Dn.arraySet(r.output,r.output,s,c,0),this.onData(l)):this.onData(Dn.shrinkBuf(r.output,r.next_out))),r.avail_in===0&&r.avail_out===0&&(d=!0)}while((r.avail_in>0||r.avail_out===0)&&o!==pe.Z_STREAM_END);return o===pe.Z_STREAM_END&&(a=pe.Z_FINISH),a===pe.Z_FINISH?(o=Qr.inflateEnd(this.strm),this.onEnd(o),this.ended=!0,o===pe.Z_OK):(a===pe.Z_SYNC_FLUSH&&(this.onEnd(pe.Z_OK),r.avail_out=0),!0)};gr.prototype.onData=function(t){this.chunks.push(t)};gr.prototype.onEnd=function(t){t===pe.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=Dn.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function nc(t,e){var r=new gr(e);if(r.push(t,!0),r.err)throw r.msg||rc[r.err];return r.result}function Fx(t,e){return e=e||{},e.raw=!0,nc(t,e)}Un.Inflate=gr;Un.inflate=nc;Un.inflateRaw=Fx;Un.ungzip=nc});var Yh=N((MC,Xh)=>{"use strict";var Lx=St().assign,Hx=Qf(),Dx=Zh(),Ux=tc(),Kh={};Lx(Kh,Hx,Dx,Ux);Xh.exports=Kh});var ep=N((FC,Qh)=>{"use strict";var Jh=(t,e)=>function(...r){let n=e.promiseModule;return new n((i,o)=>{e.multiArgs?r.push((...a)=>{e.errorFirst?a[0]?o(a):(a.shift(),i(a)):i(a)}):e.errorFirst?r.push((a,s)=>{a?o(a):i(s)}):r.push(i),t.apply(this,r)})};Qh.exports=(t,e)=>{e=Object.assign({exclude:[/.+(Sync|Stream)$/],errorFirst:!0,promiseModule:Promise},e);let r=typeof t;if(!(t!==null&&(r==="object"||r==="function")))throw new TypeError(`Expected \`input\` to be a \`Function\` or \`Object\`, got \`${t===null?"null":r}\``);let n=o=>{let a=s=>typeof s=="string"?o===s:s.test(o);return e.include?e.include.some(a):!e.exclude.some(a)},i;r==="function"?i=function(...o){return e.excludeMain?t(...o):Jh(t,e).apply(this,o)}:i=Object.create(Object.getPrototypeOf(t));for(let o in t){let a=t[o];i[o]=typeof a=="function"&&n(o)?Jh(a,e):a}return i}});var lp=N((LC,cp)=>{function tp(t){return Array.isArray(t)?t:[t]}var ac="",rp=" ",ic="\\",Gx=/^\s+$/,zx=/(?:[^\\]|^)\\$/,jx=/^\\!/,Wx=/^\\#/,qx=/\r?\n/g,Vx=/^\.*\/|^\.+$/,oc="/",op="node-ignore";typeof Symbol<"u"&&(op=Symbol.for("node-ignore"));var np=op,Zx=(t,e,r)=>Object.defineProperty(t,e,{value:r}),Kx=/([0-z])-([0-z])/g,ap=()=>!1,Xx=t=>t.replace(Kx,(e,r,n)=>r.charCodeAt(0)<=n.charCodeAt(0)?e:ac),Yx=t=>{let{length:e}=t;return t.slice(0,e-e%2)},Jx=[[/^\uFEFF/,()=>ac],[/((?:\\\\)*?)(\\?\s+)$/,(t,e,r)=>e+(r.indexOf("\\")===0?rp:ac)],[/(\\+?)\s/g,(t,e)=>{let{length:r}=e;return e.slice(0,r-r%2)+rp}],[/[\\$.|*+(){^]/g,t=>`\\${t}`],[/(?!\\)\?/g,()=>"[^/]"],[/^\//,()=>"^"],[/\//g,()=>"\\/"],[/^\^*\\\*\\\*\\\//,()=>"^(?:.*\\/)?"],[/^(?=[^^])/,function(){return/\/(?!$)/.test(this)?"^":"(?:^|\\/)"}],[/\\\/\\\*\\\*(?=\\\/|$)/g,(t,e,r)=>e+6<r.length?"(?:\\/[^\\/]+)*":"\\/.+"],[/(^|[^\\]+)(\\\*)+(?=.+)/g,(t,e,r)=>{let n=r.replace(/\\\*/g,"[^\\/]*");return e+n}],[/\\\\\\(?=[$.|*+(){^])/g,()=>ic],[/\\\\/g,()=>ic],[/(\\)?\[([^\]/]*?)(\\*)($|\])/g,(t,e,r,n,i)=>e===ic?`\\[${r}${Yx(n)}${i}`:i==="]"&&n.length%2===0?`[${Xx(r)}${n}]`:"[]"],[/(?:[^*])$/,t=>/\/$/.test(t)?`${t}$`:`${t}(?=$|\\/$)`],[/(\^|\\\/)?\\\*$/,(t,e)=>`${e?`${e}[^/]+`:"[^/]*"}(?=$|\\/$)`]],ip=Object.create(null),Qx=(t,e)=>{let r=ip[t];return r||(r=Jx.reduce((n,[i,o])=>n.replace(i,o.bind(t)),t),ip[t]=r),e?new RegExp(r,"i"):new RegExp(r)},lc=t=>typeof t=="string",e1=t=>t&&lc(t)&&!Gx.test(t)&&!zx.test(t)&&t.indexOf("#")!==0,t1=t=>t.split(qx),sc=class{constructor(e,r,n,i){this.origin=e,this.pattern=r,this.negative=n,this.regex=i}},r1=(t,e)=>{let r=t,n=!1;t.indexOf("!")===0&&(n=!0,t=t.substr(1)),t=t.replace(jx,"!").replace(Wx,"#");let i=Qx(t,e);return new sc(r,t,n,i)},n1=(t,e)=>{throw new e(t)},Rt=(t,e,r)=>lc(t)?t?Rt.isNotRelative(t)?r(`path should be a \`path.relative()\`d string, but got "${e}"`,RangeError):!0:r("path must not be empty",TypeError):r(`path must be a string, but got \`${e}\``,TypeError),sp=t=>Vx.test(t);Rt.isNotRelative=sp;Rt.convert=t=>t;var cc=class{constructor({ignorecase:e=!0,ignoreCase:r=e,allowRelativePaths:n=!1}={}){Zx(this,np,!0),this._rules=[],this._ignoreCase=r,this._allowRelativePaths=n,this._initCache()}_initCache(){this._ignoreCache=Object.create(null),this._testCache=Object.create(null)}_addPattern(e){if(e&&e[np]){this._rules=this._rules.concat(e._rules),this._added=!0;return}if(e1(e)){let r=r1(e,this._ignoreCase);this._added=!0,this._rules.push(r)}}add(e){return this._added=!1,tp(lc(e)?t1(e):e).forEach(this._addPattern,this),this._added&&this._initCache(),this}addPattern(e){return this.add(e)}_testOne(e,r){let n=!1,i=!1;return this._rules.forEach(o=>{let{negative:a}=o;if(i===a&&n!==i||a&&!n&&!i&&!r)return;o.regex.test(e)&&(n=!a,i=a)}),{ignored:n,unignored:i}}_test(e,r,n,i){let o=e&&Rt.convert(e);return Rt(o,e,this._allowRelativePaths?ap:n1),this._t(o,r,n,i)}_t(e,r,n,i){if(e in r)return r[e];if(i||(i=e.split(oc)),i.pop(),!i.length)return r[e]=this._testOne(e,n);let o=this._t(i.join(oc)+oc,r,n,i);return r[e]=o.ignored?o:this._testOne(e,n)}ignores(e){return this._test(e,this._ignoreCache,!1).ignored}createFilter(){return e=>!this.ignores(e)}filter(e){return tp(e).filter(this.createFilter())}test(e){return this._test(e,this._testCache,!0)}},go=t=>new cc(t),i1=t=>Rt(t&&Rt.convert(t),t,ap);go.isPathValid=i1;go.default=go;cp.exports=go;if(typeof process<"u"&&(process.env&&process.env.IGNORE_TEST_WIN32||process.platform==="win32")){let t=r=>/^\\\\\?\\/.test(r)||/["<>|\u0000-\u001F]+/u.test(r)?r:r.replace(/\\/g,"/");Rt.convert=t;let e=/^[a-z]:\//i;Rt.isNotRelative=r=>e.test(r)||sp(r)}});var up=N((HC,dp)=>{dp.exports=function(t,e){var r=t,n=e,i=r.length,o=n.length,a=!1,s=null,c=i+1,l=[],d=[],u=[],f="",h=-1,p=0,m=1,w,g,v=function(){i>=o&&(w=r,g=i,r=n,n=w,i=o,o=g,a=!0,c=i+1)},x=function(b,E,y){return{x:b,y:E,k:y}},S=function(b,E){return{elem:b,t:E}},k=function(b,E,y){var _,C,A;for(E>y?_=l[b-1+c]:_=l[b+1+c],A=Math.max(E,y),C=A-b;C<i&&A<o&&r[C]===n[A];)++C,++A;return l[b+c]=d.length,d[d.length]=new x(C,A,_),A},I=function(b){var E,y,_,C,A;for(E=y=1,_=C=0,A=b.length-1;A>=0;--A)for(;_<b[A].x||C<b[A].y;)b[A].y-b[A].x>C-_?(a?u[u.length]=new S(n[C],h):u[u.length]=new S(n[C],m),++y,++C):b[A].y-b[A].x<C-_?(a?u[u.length]=new S(r[_],m):u[u.length]=new S(r[_],h),++E,++_):(u[u.length]=new S(r[_],p),f+=r[_],++E,++y,++_,++C)};return v(),{SES_DELETE:-1,SES_COMMON:0,SES_ADD:1,editdistance:function(){return s},getlcs:function(){return f},getses:function(){return u},compose:function(){var b,E,y,_,C,A,P,B;for(b=o-i,E=i+o+3,y={},P=0;P<E;++P)y[P]=-1,l[P]=-1;_=-1;do{for(++_,B=-_;B<=b-1;++B)y[B+c]=k(B,y[B-1+c]+1,y[B+1+c]);for(B=b+_;B>=b+1;--B)y[B+c]=k(B,y[B-1+c]+1,y[B+1+c]);y[b+c]=k(b,y[b-1+c]+1,y[b+1+c])}while(y[b+c]!==o);for(s=b+2*_,C=l[b+c],A=[];C!==-1;)A[A.length]=new x(d[C].x,d[C].y,null),C=d[C].k;I(A)}}}});var pp=N((DC,hp)=>{var o1=up();function a1(t,e){var r=new o1(t,e);r.compose();for(var n=r.getses(),i,o,a=t.length-1,s=e.length-1,c=n.length-1;c>=0;--c)n[c].t===r.SES_COMMON?(o?(o.chain={file1index:a,file2index:s,chain:null},o=o.chain):(i={file1index:a,file2index:s,chain:null},o=i),a--,s--):n[c].t===r.SES_DELETE?a--:n[c].t===r.SES_ADD&&s--;var l={file1index:-1,file2index:-1,chain:null};return o?(o.chain=l,i):l}function fp(t,e){for(var r=[],n=t.length,i=e.length,o=a1(t,e);o!==null;o=o.chain){var a=n-o.file1index-1,s=i-o.file2index-1;n=o.file1index,i=o.file2index,(a||s)&&r.push({file1:[n+1,a],file2:[i+1,s]})}return r.reverse(),r}function s1(t,e,r){var n,i=fp(e,t),o=fp(e,r),a=[];function s(P,B){a.push([P.file1[0],B,P.file1[1],P.file2[0],P.file2[1]])}for(n=0;n<i.length;n++)s(i[n],0);for(n=0;n<o.length;n++)s(o[n],2);a.sort(function(P,B){return P[0]-B[0]});var c=[],l=0;function d(P){P>l&&(c.push([1,l,P-l]),l=P)}for(var u=0;u<a.length;u++){for(var f=u,h=a[u],p=h[0],m=p+h[2];u<a.length-1;){var w=a[u+1],g=w[0];if(g>m)break;m=Math.max(m,g+w[2]),u++}if(d(p),f==u)h[4]>0&&c.push([h[1],h[3],h[4]]);else{var v={0:[t.length,-1,e.length,-1],2:[r.length,-1,e.length,-1]};for(n=f;n<=u;n++){h=a[n];var x=h[1],S=v[x],k=h[0],I=k+h[2],b=h[3],E=b+h[4];S[0]=Math.min(b,S[0]),S[1]=Math.max(E,S[1]),S[2]=Math.min(k,S[2]),S[3]=Math.max(I,S[3])}var y=v[0][0]+(p-v[0][2]),_=v[0][1]+(m-v[0][3]),C=v[2][0]+(p-v[2][2]),A=v[2][1]+(m-v[2][3]);c.push([-1,y,_-y,p,m-p,C,A-C])}l=m}return d(e.length),c}function c1(t,e,r){var n=[],i=[t,e,r],o=s1(t,e,r),a=[];function s(){a.length&&n.push({ok:a}),a=[]}function c(h){for(var p=0;p<h.length;p++)a.push(h[p])}function l(h){if(h[2]!=h[6])return!0;for(var p=h[1],m=h[5],w=0;w<h[2];w++)if(t[w+p]!=r[w+m])return!0;return!1}for(var d=0;d<o.length;d++){var u=o[d],f=u[0];f==-1?l(u)?(s(),n.push({conflict:{a:t.slice(u[1],u[1]+u[2]),aIndex:u[1],o:e.slice(u[3],u[3]+u[4]),oIndex:u[3],b:r.slice(u[5],u[5]+u[6]),bIndex:u[5]}})):c(i[0].slice(u[1],u[1]+u[2])):c(i[f].slice(u[1],u[1]+u[2]))}return s(),n}hp.exports=c1});var Ri={$schema:"https://acode.app/schema/plugin/v0.1.0.json",id:"rsjronilson.gitscopelens",name:"Git Scope Lens",main:"main.js",version:"1.0.0",readme:"readme.md",changelogs:"changelogs.md",repository:"https://github.com/ronilson-users/gitlens-acode-cm.git",icon:"icon.png",files:["assets/icon.svg"],minVersionCode:1e3,license:"MIT",keywords:["lens","acode","git","repo","graph"],price:0,permissions:[],author:{name:"RjsRoni",email:"ronilson.stos@gmail.com",github:"https://github.com/ronilson-users/gitlens-acode-cm"}};var Qe=class{constructor(e){this.listeners=new Set;this.value=e}get(){return this.value}set(e){Object.is(this.value,e)||(this.value=e,this.notify())}update(e){this.set(e(this.value))}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e(this.value)}};function pw(t){if(!t.includes("/"))throw new Error(`Invalid path: "${t}"`);return t.replace(/\/[^/]*$/,"")||"/"}function mw(t){if(t==="/")throw new Error(`Cannot get basename of "${t}"`);let e=t.lastIndexOf("/");return e===-1?t:t.slice(e+1)}function Da(t){if(!t)return".";let e=[];for(let n of t.split("/"))n==="."||!n||(n===".."?e.length===0||e[e.length-1]===".."?e.push(".."):e[e.length-1]!=="/"&&e.pop():e.push(n));let r=e.join("/");return t.startsWith("/")?"/"+r:r||"."}function yl(...t){if(t.length===0)return"";let e=t.join("/");return e=e.replace(/\/{2,}/g,"/"),e}function gw(t){if(t.length===0)return[];let e=t.split("/");return e[e.length-1]===""&&e.pop(),t[0]==="/"?e[0]="/":e[0]==="."&&e.shift(),e}function ww(...t){let e="";for(let r of t)if(r){if(!e){e=r;continue}r.startsWith("/")?e=r:e=Da(yl(e,r))}return e}function yw(t){var e;if(t.startsWith("content://com.android.externalstorage.documents/tree/primary")){if(t.indexOf("::")===-1){let n=decodeURIComponent(t).split("primary:")[1];return n.startsWith("/")||(n="/"+n),n}let r=t.split("::primary:")[1];return r.startsWith("/")||(r="/"+r),r}else if(t.startsWith("content://com.termux.documents/tree")){if(t.indexOf("::")===-1){let n=(e=decodeURIComponent(t).split("//")[2])==null?void 0:e.replace("data/data/com.termux/files/home","/$HOME");return n?`${n.startsWith("/")?n:"/"+n}`:"/$HOME"}return t.split("::")[1].replace("/data/data/com.termux/files/home","/$HOME")}else if(t.startsWith("file:///storage/emulated/0/"))return t.replace("file:///storage/emulated/0/","");throw new Error("Unsupported URI")}function bw(t){var a;if(!t||t==="."||t===".."||t==="./"||t==="../")throw new Error(`Cannot convert relative path "${t}" to URI. Paths must be absolute (starting with "/" or "/$HOME"). This usually happens when isomorphic-git tries to read the current directory.`);let e=Da(t);if(e.startsWith("/$HOME")){let s=e.replace(/\/\$HOME(_BASEDIR)?/g,"");return s.startsWith("/")||(s="/"+s),"content://com.termux.documents/tree/%2Fdata%2Fdata%2Fcom.termux%2Ffiles%2Fhome::/data/data/com.termux/files/home"+s}let r=e.split("/"),n=localStorage.getItem("Path_ProjectRoot"),i,o;return n&&e.startsWith(n+"/")?(i=n.slice(1).replace(/\//g,"%2F"),o=e.slice(n.length+1)):n&&e===n?(i=n.slice(1).replace(/\//g,"%2F"),o=""):(i=((a=n==null?void 0:n.slice(1))==null?void 0:a.replace(/\//g,"%2F"))||r[1],o=r.slice(1).join("/")),`content://com.android.externalstorage.documents/tree/primary:${i}::primary:${o}`}var vw={dirname:pw,basename:mw,join:yl,split:gw,resolve:ww,normalize:Da,uriToPath:yw,pathToUri:bw},ne=vw;function xw(t,e){return t.status!==e.status?!1:"dir"in t&&"dir"in e?t.dir===e.dir:!0}var Ir=class Ir{constructor(){this.onFolderChange=()=>{this.refresh()};this.editorManagerWired=!1;this.destroyed=!1;this.wireAttempts=0;this.refreshToken=0;this.store=new Qe({status:"loading"}),this.refresh(),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("add-folder",this.onFolderChange),editorManager.on("remove-folder",this.onFolderChange),editorManager.on("update-folder",this.onFolderChange),this.editorManagerWired=!0}catch(e){if(this.wireAttempts++,this.wireAttempts>=Ir.MAX_WIRE_ATTEMPTS){console.error(`[RepoWatcher] desistindo de wirar editorManager ap\xF3s ${this.wireAttempts} tentativas:`,e);return}let r=Math.min(10*2**(this.wireAttempts-1),Ir.MAX_WIRE_DELAY_MS);console.error(`[RepoWatcher] editorManager indispon\xEDvel no construtor, tentando de novo em ${r}ms:`,e),setTimeout(()=>this.wireEditorManagerEvents(),r)}}setIfChanged(e){xw(this.store.get(),e)||this.store.set(e)}async refresh(){let e=++this.refreshToken,r=this.store.get(),n=window.addedFolder;if(!n||n.length===0){this.setIfChanged({status:"no-folder"});return}if(n.length>1){this.setIfChanged({status:"multiple-folders"});return}let i=n[0].url;if(!i||i.length===0||i.length>200){console.warn("Invalid directory path:",i),this.setIfChanged({status:"no-folder"});return}let o;try{o=ne.uriToPath(i)}catch(a){console.error("[RepoWatcher] falha ao converter folderUrl em path:",i,a),this.setIfChanged({status:"no-folder"});return}if(!(r.status==="ready"&&r.dir===o)){try{localStorage.setItem("Path_ProjectRoot",o);let a=localStorage.getItem("Path_ProjectRoot");if(a!==o){console.error(`[RepoWatcher] Path_ProjectRoot N\xC3O foi persistido corretamente! Tentei salvar "${o}" mas localStorage.getItem() devolveu "${a}". localStorage pode estar bloqueado/indispon\xEDvel neste WebView. Abortando refresh pra evitar SecurityException no pr\xF3ximo git call.`),this.setIfChanged({status:"not-a-repo",dir:o});return}else console.log(`[RepoWatcher] folderUrl="${i}" -> dir="${o}" (Path_ProjectRoot salvo e confirmado)`)}catch(a){console.error(`[RepoWatcher] localStorage.setItem('Path_ProjectRoot', "${o}") lan\xE7ou erro:`,a),this.setIfChanged({status:"not-a-repo",dir:o});return}try{let a=await this.checkGitEntry(i);if(e!==this.refreshToken)return;let s=a==="repo"?"ready":a==="linked"?"linked-worktree":"not-a-repo";this.setIfChanged({status:s,dir:o})}catch(a){if(console.error("Error checking repo status:",a),e!==this.refreshToken)return;this.setIfChanged({status:"no-folder"})}}}async checkGitEntry(e){try{let n=await acode.require("fs")(e),o=(await Promise.race([n.lsDir(),new Promise((a,s)=>setTimeout(()=>s(new Error(`Tempo esgotado ao listar "${e}" (15s)`)),15e3))])).find(a=>a.name===".git");return o?o.isDirectory?"repo":"linked":"none"}catch(r){return typeof r=="string"&&(r.includes("Permission Denial")||r.includes("SecurityException"))?(console.warn("Permission denied accessing:",e),"none"):(console.error("Error checking .git folder:",r),"none")}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}refreshNow(){return this.refresh()}destroy(){if(this.destroyed=!0,!!this.editorManagerWired)try{editorManager.off("add-folder",this.onFolderChange),editorManager.off("remove-folder",this.onFolderChange),editorManager.off("update-folder",this.onFolderChange)}catch(e){console.warn("[RepoWatcher] erro ao desregistrar editorManager:",e)}}};Ir.MAX_WIRE_ATTEMPTS=10,Ir.MAX_WIRE_DELAY_MS=2e3;var Rr=Ir;var Pi=class{constructor(e,r=2500){this.repo=e;this.intervalMs=r;this.timer=null;this.lastRef=null;this.lastIndex=null;this.inFlight=!1;this.store=new Qe(null)}start(){this.timer||(this.tick(),this.timer=setInterval(()=>{this.tick()},this.intervalMs))}stop(){this.timer&&(clearInterval(this.timer),this.timer=null)}async tick(){if(!this.inFlight){this.inFlight=!0;try{let e=await this.repo.readHeadRaw(),r=await this.repo.readHeadOid(),n=await this.repo.readIndexSignature(),i=`${e}|${r}`;(i!==this.lastRef||n!==this.lastIndex)&&(this.lastRef=i,this.lastIndex=n,this.store.set(`${i}|${n}`))}finally{this.inFlight=!1}}}async resyncIndex(){this.lastIndex=await this.repo.readIndexSignature()}destroy(){this.stop()}};function Ua(){let t=editorManager.activeFile;return t?{uri:t.uri,filename:t.filename,location:t.location}:null}var Oi=class{constructor(){this.onSwitchFile=()=>{this.store.set(Ua())};this.editorManagerWired=!1;this.destroyed=!1;let e=null;try{e=Ua()}catch(r){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor:",r)}this.store=new Qe(e),this.wireEditorManagerEvents()}wireEditorManagerEvents(){if(!this.destroyed)try{editorManager.on("switch-file",this.onSwitchFile),editorManager.on("remove-file",this.onSwitchFile),this.editorManagerWired=!0,this.store.set(Ua())}catch(e){console.error("[ActiveFileWatcher] editorManager indispon\xEDvel no construtor, tentando de novo:",e),setTimeout(()=>this.wireEditorManagerEvents(),0)}}get(){return this.store.get()}subscribe(e){return this.store.subscribe(e)}destroy(){this.destroyed=!0,this.editorManagerWired&&(editorManager.off("switch-file",this.onSwitchFile),editorManager.off("remove-file",this.onSwitchFile))}};var Bt={};uw(Bt,{Errors:()=>Qp,STAGE:()=>Zt,TREE:()=>ve,WORKDIR:()=>un,abortMerge:()=>rm,add:()=>ui,addNote:()=>dm,addRemote:()=>Bo,annotatedTag:()=>$o,branch:()=>pi,checkout:()=>vt,cherryPick:()=>mm,clone:()=>vm,commit:()=>gi,currentBranch:()=>Mo,default:()=>bE,deleteBranch:()=>wi,deleteRef:()=>Fo,deleteRemote:()=>Lo,deleteTag:()=>xm,expandOid:()=>_m,expandRef:()=>Em,fastForward:()=>Sm,fetch:()=>Ho,findMergeBase:()=>Tm,findRoot:()=>Im,getConfig:()=>Ke,getConfigAll:()=>Rm,getRemoteInfo:()=>Pm,getRemoteInfo2:()=>Bm,hashBlob:()=>$m,indexPack:()=>Nm,init:()=>Do,isDescendent:()=>Fm,isIgnored:()=>Uo,listBranches:()=>yi,listFiles:()=>Go,listNotes:()=>Hm,listRefs:()=>Dm,listRemotes:()=>zo,listServerRefs:()=>Um,listTags:()=>jo,log:()=>Wo,merge:()=>zm,packObjects:()=>Wm,pull:()=>qo,push:()=>hn,readBlob:()=>Vo,readCommit:()=>xt,readNote:()=>Zm,readObject:()=>Km,readTag:()=>Zo,readTree:()=>Ko,remove:()=>Xo,removeNote:()=>Xm,renameBranch:()=>Ym,resetIndex:()=>Yo,resolveRef:()=>_t,setConfig:()=>rr,stash:()=>nr,status:()=>ng,statusMatrix:()=>bi,tag:()=>og,updateIndex:()=>ag,version:()=>sg,walk:()=>Jo,writeBlob:()=>cg,writeCommit:()=>lg,writeObject:()=>dg,writeRef:()=>vi,writeTag:()=>ug,writeTree:()=>fg});var Bc=at(tf(),1),Up=at(af(),1),br=at(cf(),1),Gp=at(df(),1),Io=at(Yh(),1),jn=at(ep(),1),zp=at(lp(),1),jp=at(pp(),1),K=class t extends Error{constructor(e){super(e),this.caller=""}toJSON(){return{code:this.code,data:this.data,caller:this.caller,message:this.message,stack:this.stack}}fromJSON(e){let r=new t(e.message);return r.code=e.code,r.data=e.data,r.caller=e.caller,r.stack=e.stack,r}get isIsomorphicGitError(){return!0}},Wn=class t extends K{constructor(e){super(`Modifying the index is not possible because you have unmerged files: ${e.toString}. Fix them up in the work tree, and then use 'git add/rm as appropriate to mark resolution and make a commit.`),this.code=this.name=t.code,this.data={filepaths:e}}};Wn.code="UnmergedPathsError";var W=class t extends K{constructor(e){super(`An internal error caused this command to fail.

If you're using an application that depends on isomorphic-git, please report this error to that application's developers.

If you're a developer and you believe this is a bug in isomorphic-git, please file an issue at https://github.com/isomorphic-git/isomorphic-git/issues with a minimal reproduction, version and environment details, and this error message: ${e}`),this.code=this.name=t.code,this.data={message:e}}};W.code="InternalError";var vr=class t extends K{constructor(e){super(`The filepath "${e}" contains unsafe character sequences`),this.code=this.name=t.code,this.data={filepath:e}}};vr.code="UnsafeFilepathError";var nt=class{constructor(e){this.buffer=e,this._start=0}eof(){return this._start>=this.buffer.length}tell(){return this._start}seek(e){this._start=e}slice(e){let r=this.buffer.slice(this._start,this._start+e);return this._start+=e,r}toString(e,r){let n=this.buffer.toString(e,this._start,this._start+r);return this._start+=r,n}write(e,r,n){let i=this.buffer.write(e,this._start,r,n);return this._start+=r,i}copy(e,r,n){let i=e.copy(this.buffer,this._start,r,n);return this._start+=i,i}readUInt8(){let e=this.buffer.readUInt8(this._start);return this._start+=1,e}writeUInt8(e){let r=this.buffer.writeUInt8(e,this._start);return this._start+=1,r}readUInt16BE(){let e=this.buffer.readUInt16BE(this._start);return this._start+=2,e}writeUInt16BE(e){let r=this.buffer.writeUInt16BE(e,this._start);return this._start+=2,r}readUInt32BE(){let e=this.buffer.readUInt32BE(this._start);return this._start+=4,e}writeUInt32BE(e){let r=this.buffer.writeUInt32BE(e,this._start);return this._start+=4,r}};function Ro(t,e){return-(t<e)||+(t>e)}function Wp(t,e){return Ro(t.path,e.path)}function qp(t){let e=t>0?t>>12:0;e!==4&&e!==8&&e!==10&&e!==14&&(e=8);let r=t&511;return r&73?r=493:r=420,e!==8&&(r=0),(e<<12)+r}var wt=2**32;function mp(t,e,r,n){if(t!==void 0&&e!==void 0)return[t,e];r===void 0&&(r=n.valueOf());let i=Math.floor(r/1e3),o=(r-i*1e3)*1e6;return[i,o]}function tn(t){let[e,r]=mp(t.ctimeSeconds,t.ctimeNanoseconds,t.ctimeMs,t.ctime),[n,i]=mp(t.mtimeSeconds,t.mtimeNanoseconds,t.mtimeMs,t.mtime);return{ctimeSeconds:e%wt,ctimeNanoseconds:r%wt,mtimeSeconds:n%wt,mtimeNanoseconds:i%wt,dev:t.dev%wt,ino:t.ino%wt,mode:qp(t.mode%wt),uid:t.uid%wt,gid:t.gid%wt,size:t.size>-1?t.size%wt:0}}function l1(t){let e="";for(let r of new Uint8Array(t))r<16&&(e+="0"),e+=r.toString(16);return e}var dc=null;async function bt(t){return dc===null&&(dc=await u1()),dc?Vp(t):d1(t)}function d1(t){return new Bc.default().update(t).digest("hex")}async function Vp(t){let e=await crypto.subtle.digest("SHA-1",t);return l1(e)}async function u1(){try{return await Vp(new Uint8Array([]))==="da39a3ee5e6b4b0d3255bfef95601890afd80709"}catch{}return!1}function f1(t){return{assumeValid:!!(t&32768),extended:!!(t&16384),stage:(t&12288)>>12,nameLength:t&4095}}function h1(t){let e=t.flags;return e.extended=!1,e.nameLength=Math.min(Buffer.from(t.path).length,4095),(e.assumeValid?32768:0)+(e.extended?16384:0)+((e.stage&3)<<12)+(e.nameLength&4095)}var vc=class t{constructor(e,r){this._dirty=!1,this._unmergedPaths=r||new Set,this._entries=e||new Map}_addEntry(e){if(e.flags.stage===0)e.stages=[e],this._entries.set(e.path,e),this._unmergedPaths.delete(e.path);else{let r=this._entries.get(e.path);r||(this._entries.set(e.path,e),r=e),r.stages[e.flags.stage]=e,this._unmergedPaths.add(e.path)}}static async from(e){if(Buffer.isBuffer(e))return t.fromBuffer(e);if(e===null)return new t(null);throw new W("invalid type passed to GitIndex.from")}static async fromBuffer(e){if(e.length===0)throw new W("Index file is empty (.git/index)");let r=new t,n=new nt(e),i=n.toString("utf8",4);if(i!=="DIRC")throw new W(`Invalid dircache magic file number: ${i}`);let o=await bt(e.slice(0,-20)),a=e.slice(-20).toString("hex");if(a!==o)throw new W(`Invalid checksum in GitIndex buffer: expected ${a} but saw ${o}`);let s=n.readUInt32BE();if(s!==2)throw new W(`Unsupported dircache version: ${s}`);let c=n.readUInt32BE(),l=0;for(;!n.eof()&&l<c;){let d={};d.ctimeSeconds=n.readUInt32BE(),d.ctimeNanoseconds=n.readUInt32BE(),d.mtimeSeconds=n.readUInt32BE(),d.mtimeNanoseconds=n.readUInt32BE(),d.dev=n.readUInt32BE(),d.ino=n.readUInt32BE(),d.mode=n.readUInt32BE(),d.uid=n.readUInt32BE(),d.gid=n.readUInt32BE(),d.size=n.readUInt32BE(),d.oid=n.slice(20).toString("hex");let u=n.readUInt16BE();d.flags=f1(u);let f=e.indexOf(0,n.tell()+1)-n.tell();if(f<1)throw new W(`Got a path length of: ${f}`);if(d.path=n.toString("utf8",f),d.path.includes("..\\")||d.path.includes("../"))throw new vr(d.path);let h=8-(n.tell()-12)%8;for(h===0&&(h=8);h--;){let p=n.readUInt8();if(p!==0)throw new W(`Expected 1-8 null characters but got '${p}' after ${d.path}`);if(n.eof())throw new W("Unexpected end of file")}d.stages=[],r._addEntry(d),l++}return r}get unmergedPaths(){return[...this._unmergedPaths]}get entries(){return[...this._entries.values()].sort(Wp)}get entriesMap(){return this._entries}get entriesFlat(){return[...this.entries].flatMap(e=>e.stages.length>1?e.stages.filter(r=>r):e)}*[Symbol.iterator](){for(let e of this.entries)yield e}insert({filepath:e,stats:r,oid:n,stage:i=0}){r||(r={ctimeSeconds:0,ctimeNanoseconds:0,mtimeSeconds:0,mtimeNanoseconds:0,dev:0,ino:0,mode:0,uid:0,gid:0,size:0}),r=tn(r);let o=Buffer.from(e),a={ctimeSeconds:r.ctimeSeconds,ctimeNanoseconds:r.ctimeNanoseconds,mtimeSeconds:r.mtimeSeconds,mtimeNanoseconds:r.mtimeNanoseconds,dev:r.dev,ino:r.ino,mode:r.mode||33188,uid:r.uid,gid:r.gid,size:r.size,path:e,oid:n,flags:{assumeValid:!1,extended:!1,stage:i,nameLength:o.length<4095?o.length:4095},stages:[]};this._addEntry(a),this._dirty=!0}delete({filepath:e}){if(this._entries.has(e))this._entries.delete(e);else for(let r of this._entries.keys())r.startsWith(e+"/")&&this._entries.delete(r);this._unmergedPaths.has(e)&&this._unmergedPaths.delete(e),this._dirty=!0}clear(){this._entries.clear(),this._dirty=!0}has({filepath:e}){return this._entries.has(e)}render(){return this.entries.map(e=>`${e.mode.toString(8)} ${e.oid}    ${e.path}`).join(`
`)}static async _entryToBuffer(e){let r=Buffer.from(e.path),n=Math.ceil((62+r.length+1)/8)*8,i=Buffer.alloc(n),o=new nt(i),a=tn(e);return o.writeUInt32BE(a.ctimeSeconds),o.writeUInt32BE(a.ctimeNanoseconds),o.writeUInt32BE(a.mtimeSeconds),o.writeUInt32BE(a.mtimeNanoseconds),o.writeUInt32BE(a.dev),o.writeUInt32BE(a.ino),o.writeUInt32BE(a.mode),o.writeUInt32BE(a.uid),o.writeUInt32BE(a.gid),o.writeUInt32BE(a.size),o.write(e.oid,20,"hex"),o.writeUInt16BE(h1(e)),o.write(e.path,r.length,"utf8"),i}async toObject(){let e=Buffer.alloc(12),r=new nt(e);r.write("DIRC",4,"utf8"),r.writeUInt32BE(2),r.writeUInt32BE(this.entriesFlat.length);let n=[];for(let s of this.entries)if(n.push(t._entryToBuffer(s)),s.stages.length>1)for(let c of s.stages)c&&c!==s&&n.push(t._entryToBuffer(c));n=await Promise.all(n);let i=Buffer.concat(n),o=Buffer.concat([e,i]),a=await bt(o);return Buffer.concat([o,Buffer.from(a,"hex")])}};function yo(t,e,r=!0,n=!0){let i=tn(t),o=tn(e);return r&&i.mode!==o.mode||i.mtimeSeconds!==o.mtimeSeconds||i.ctimeSeconds!==o.ctimeSeconds||i.uid!==o.uid||i.gid!==o.gid||n&&i.ino!==o.ino||i.size!==o.size}var uc;function p1(){return uc===void 0&&(uc=new Up.default({maxPending:1/0})),uc}function be(t,e){return p1().acquire(t,e)}var fc=Symbol("IndexCache");function m1(){return{map:new Map,stats:new Map}}async function g1(t,e,r){let[n,i]=await Promise.all([t.lstat(e),t.read(e)]),o=await vc.from(i);r.map.set(e,o),r.stats.set(e,n)}async function w1(t,e,r){let n=r.stats.get(e);if(n===void 0)return!0;if(n===null)return!1;let i=await t.lstat(e);return i===null?!1:yo(n,i)}var fe=class{static async acquire({fs:e,gitdir:r,cache:n,allowUnmerged:i=!0},o){n[fc]||(n[fc]=m1());let a=`${r}/index`,s,c=[];return await be(a,async()=>{let l=n[fc];await w1(e,a,l)&&await g1(e,a,l);let d=l.map.get(a);if(c=d.unmergedPaths,c.length&&!i)throw new Wn(c);if(s=await o(d),d._dirty){let u=await d.toObject();await e.write(a,u),l.stats.set(a,await e.lstat(a)),d._dirty=!1}}),s}};function bo(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e>-1&&(t=t.slice(e+1)),t}function xr(t){let e=Math.max(t.lastIndexOf("/"),t.lastIndexOf("\\"));return e===-1?".":e===0?"/":t.slice(0,e)}function Zp(t){let e=new Map,r=function(i){if(!e.has(i)){let o={type:"tree",fullpath:i,basename:bo(i),metadata:{},children:[]};e.set(i,o),o.parent=r(xr(i)),o.parent&&o.parent!==o&&o.parent.children.push(o)}return e.get(i)},n=function(i,o){if(!e.has(i)){let a={type:"blob",fullpath:i,basename:bo(i),metadata:o,parent:r(xr(i)),children:[]};a.parent&&a.parent.children.push(a),e.set(i,a)}return e.get(i)};r(".");for(let i of t)n(i.path,i);return e}function y1(t){switch(t){case 16384:return"tree";case 33188:return"blob";case 33261:return"blob";case 40960:return"blob";case 57344:return"commit"}throw new W(`Unexpected GitTree entry mode: ${t.toString(8)}`)}var xc=class{constructor({fs:e,gitdir:r,cache:n}){this.treePromise=fe.acquire({fs:e,gitdir:r,cache:n},async function(o){return Zp(o.entries)});let i=this;this.ConstructEntry=class{constructor(a){this._fullpath=a,this._type=!1,this._mode=!1,this._stat=!1,this._oid=!1}async type(){return i.type(this)}async mode(){return i.mode(this)}async stat(){return i.stat(this)}async content(){return i.content(this)}async oid(){return i.oid(this)}}}async readdir(e){let r=e._fullpath,i=(await this.treePromise).get(r);if(!i||i.type==="blob")return null;if(i.type!=="tree")throw new Error(`ENOTDIR: not a directory, scandir '${r}'`);let o=i.children.map(a=>a.fullpath);return o.sort(Ro),o}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let n=(await this.treePromise).get(e._fullpath);if(!n)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let i=n.type==="tree"?{}:tn(n.metadata);e._type=n.type==="tree"?"tree":y1(i.mode),e._mode=i.mode,n.type==="tree"?e._stat=void 0:e._stat=i}return e._stat}async content(e){}async oid(e){if(e._oid===!1){let n=(await this.treePromise).get(e._fullpath);e._oid=n.metadata.oid}return e._oid}},Po=Symbol("GitWalkSymbol");function Zt(){let t=Object.create(null);return Object.defineProperty(t,Po,{value:function({fs:e,gitdir:r,cache:n}){return new xc({fs:e,gitdir:r,cache:n})}}),Object.freeze(t),t}var ie=class t extends K{constructor(e){super(`Could not find ${e}.`),this.code=this.name=t.code,this.data={what:e}}};ie.code="NotFoundError";var Te=class t extends K{constructor(e,r,n,i){super(`Object ${e} ${i?`at ${i}`:""}was anticipated to be a ${n} but it is a ${r}.`),this.code=this.name=t.code,this.data={oid:e,actual:r,expected:n,filepath:i}}};Te.code="ObjectTypeError";var Kt=class t extends K{constructor(e){super(`Expected a 40-char hex object id but saw "${e}".`),this.code=this.name=t.code,this.data={value:e}}};Kt.code="InvalidOidError";var Ge=class t extends K{constructor(e,r){super(`"${e}" would be an invalid git reference. (Hint: a valid alternative would be "${r}".)`),this.code=this.name=t.code,this.data={ref:e,suggestion:r}}};Ge.code="InvalidRefNameError";var qn=class t extends K{constructor(e){super(`Could not find a fetch refspec for remote "${e}". Make sure the config file has an entry like the following:
[remote "${e}"]
	fetch = +refs/heads/*:refs/remotes/origin/*
`),this.code=this.name=t.code,this.data={remote:e}}};qn.code="NoRefspecError";var vo=class t{constructor(e){if(this.refs=new Map,this.parsedConfig=[],e){let r=null;this.parsedConfig=e.trim().split(`
`).map(n=>{if(/^\s*#/.test(n))return{line:n,comment:!0};let i=n.indexOf(" ");if(n.startsWith("^")){let o=n.slice(1);return this.refs.set(r+"^{}",o),{line:n,ref:r,peeled:o}}else{let o=n.slice(0,i);return r=n.slice(i+1),this.refs.set(r,o),{line:n,ref:r,oid:o}}})}return this}static from(e){return new t(e)}delete(e){this.parsedConfig=this.parsedConfig.filter(r=>r.ref!==e),this.refs.delete(e)}toString(){return this.parsedConfig.map(({line:e})=>e).join(`
`)+`
`}},xo=class t{constructor({remotePath:e,localPath:r,force:n,matchPrefix:i}){Object.assign(this,{remotePath:e,localPath:r,force:n,matchPrefix:i})}static from(e){let[r,n,i,o,a]=e.match(/^(\+?)(.*?)(\*?):(.*?)(\*?)$/).slice(1),s=r==="+",c=i==="*";if(c!==(a==="*"))throw new W("Invalid refspec");return new t({remotePath:n,localPath:o,force:s,matchPrefix:c})}translate(e){if(this.matchPrefix){if(e.startsWith(this.remotePath))return this.localPath+e.replace(this.remotePath,"")}else if(e===this.remotePath)return this.localPath;return null}reverseTranslate(e){if(this.matchPrefix){if(e.startsWith(this.localPath))return this.remotePath+e.replace(this.localPath,"")}else if(e===this.localPath)return this.remotePath;return null}},_c=class t{constructor(e=[]){this.rules=e}static from(e){let r=[];for(let n of e)r.push(xo.from(n));return new t(r)}add(e){let r=xo.from(e);this.rules.push(r)}translate(e){let r=[];for(let n of this.rules)for(let i of e){let o=n.translate(i);o&&r.push([i,o])}return r}translateOne(e){let r=null;for(let n of this.rules){let i=n.translate(e);i&&(r=i)}return r}localNamespaces(){return this.rules.filter(e=>e.matchPrefix).map(e=>e.localPath.replace(/\/$/,""))}};function b1(t,e){let r=t.replace(/\^\{\}$/,""),n=e.replace(/\^\{\}$/,""),i=-(r<n)||+(r>n);return i===0?t.endsWith("^{}")?1:-1:i}var v1=/(^|[/.])([/.]|$)|^@$|@{|[\x00-\x20\x7f~^:?*[\\]|\.lock(\/|$)/;function rn(t,e){if(typeof t!="string")throw new TypeError("Reference name must be a string");return!v1.test(t)&&(!!e||t.includes("/"))}function x1(t,e){let r="",n=0,i=-1,o=0,a="\0";for(let s=0;s<=t.length;++s){if(s<t.length)a=t[s];else{if(a==="/")break;a="/"}if(a==="/"){if(!(i===s-1||o===1))if(o===2){if(r.length<2||n!==2||r.at(-1)!=="."||r.at(-2)!=="."){if(r.length>2){let c=r.lastIndexOf("/");c===-1?(r="",n=0):(r=r.slice(0,c),n=r.length-1-r.lastIndexOf("/")),i=s,o=0;continue}else if(r.length!==0){r="",n=0,i=s,o=0;continue}}e&&(r+=r.length>0?"/..":"..",n=2)}else r.length>0?r+="/"+t.slice(i+1,s):r=t.slice(i+1,s),n=s-i-1;i=s,o=0}else a==="."&&o!==-1?++o:o=-1}return r}function _1(t){return t.length>=2&&/^[a-zA-Z]:/.test(t)?t.slice(0,2):null}function E1(t){if(!t.length)return".";t=t.replace(/\\/g,"/");let e=_1(t),r=t[0]==="/"||e!==null&&t[2]==="/",n=t.at(-1)==="/",i=e?t.slice(2):t,o=x1(i,!r);if(!o.length){let a=e?r?e+"/":e:r?"/":".";return n&&!r?a+"/":a}return n&&(o+="/"),e?r?`${e}/${o}`:`${e}${o}`:r?`/${o}`:o}function O(...t){if(t.length===0)return".";let e;for(let r=0;r<t.length;++r){let n=t[r].replace(/\\/g,"/");n.length!==0&&(/^[a-zA-Z]:\//.test(n)||e===void 0?e=n:e+="/"+n)}return e===void 0?".":E1(e)}var k1=t=>{if(typeof t=="number")return t;t=t.toLowerCase();let e=parseInt(t);return t.endsWith("k")&&(e*=1024),t.endsWith("m")&&(e*=1024*1024),t.endsWith("g")&&(e*=1024*1024*1024),e},Gn=t=>{if(typeof t=="boolean")return t;if(t=t.trim().toLowerCase(),t==="true"||t==="yes"||t==="on")return!0;if(t==="false"||t==="no"||t==="off")return!1;throw Error(`Expected 'true', 'false', 'yes', 'no', 'on', or 'off', but got ${t}`)},gp={core:{filemode:Gn,bare:Gn,logallrefupdates:Gn,symlinks:Gn,ignorecase:Gn,bigFileThreshold:k1}},C1=/^\[([A-Za-z0-9-.]+)(?: "(.*)")?\]$/,S1=/^[A-Za-z0-9-.]+$/,T1=/^([A-Za-z][A-Za-z-]*)(?: *= *(.*))?$/,A1=/^[A-Za-z][A-Za-z-]*$/,I1=/^(.*?)( *[#;].*)$/,R1=t=>{let e=C1.exec(t);if(e!=null){let[r,n]=e.slice(1);return[r,n]}return null},P1=t=>{let e=T1.exec(t);if(e!=null){let[r,n="true"]=e.slice(1),i=O1(n),o=B1(i);return[r,o]}return null},O1=t=>{let e=I1.exec(t);if(e==null)return t;let[r,n]=e.slice(1);return wp(r)&&wp(n)?`${r}${n}`:r},wp=t=>(t.match(/(?:^|[^\\])"/g)||[]).length%2!==0,B1=t=>t.split("").reduce((e,r,n,i)=>{let o=r==='"'&&i[n-1]!=="\\",a=r==="\\"&&i[n+1]==='"';return o||a?e:e+r},""),yp=t=>t!=null?t.toLowerCase():null,Ec=(t,e,r)=>[yp(t),e,yp(r)].filter(n=>n!=null).join("."),bp=t=>{let e=t.split("."),r=e.shift(),n=e.pop(),i=e.length?e.join("."):void 0;return{section:r,subsection:i,name:n,path:Ec(r,i,n),sectionPath:Ec(r,i,null),isSection:!!r}},$1=(t,e)=>t.reduce((r,n,i)=>e(n)?i:r,-1),kc=class t{constructor(e){let r=null,n=null;this.parsedConfig=e?e.split(`
`).map(i=>{let o=null,a=null,s=i.trim(),c=R1(s),l=c!=null;if(l)[r,n]=c;else{let u=P1(s);u!=null&&([o,a]=u)}let d=Ec(r,n,o);return{line:i,isSection:l,section:r,subsection:n,name:o,value:a,path:d}}):[]}static from(e){return new t(e)}async get(e,r=!1){let n=bp(e).path,i=this.parsedConfig.filter(o=>o.path===n).map(({section:o,name:a,value:s})=>{let c=gp[o]&&gp[o][a];return c?c(s):s});return r?i:i.pop()}async getall(e){return this.get(e,!0)}async getSubsections(e){return this.parsedConfig.filter(r=>r.isSection&&r.section===e).map(r=>r.subsection)}async deleteSection(e,r){this.parsedConfig=this.parsedConfig.filter(n=>!(n.section===e&&n.subsection===r))}async append(e,r){return this.set(e,r,!0)}async set(e,r,n=!1){let{section:i,subsection:o,name:a,path:s,sectionPath:c,isSection:l}=bp(e),d=$1(this.parsedConfig,u=>u.path===s);if(r==null)d!==-1&&this.parsedConfig.splice(d,1);else if(d!==-1){let u=this.parsedConfig[d],f=Object.assign({},u,{name:a,value:r,modified:!0});n?this.parsedConfig.splice(d+1,0,f):this.parsedConfig[d]=f}else{let u=this.parsedConfig.findIndex(h=>h.path===c),f={section:i,subsection:o,name:a,value:r,modified:!0,path:s};if(S1.test(i)&&A1.test(a))if(u>=0)this.parsedConfig.splice(u+1,0,f);else{let h={isSection:l,section:i,subsection:o,modified:!0,path:c};this.parsedConfig.push(h,f)}}}toString(){return this.parsedConfig.map(({line:e,section:r,subsection:n,name:i,value:o,modified:a=!1})=>a?i!=null&&o!=null?typeof o=="string"&&/[#;]/.test(o)?`	${i} = "${o}"`:`	${i} = ${o}`:n!=null?`[${r} "${n}"]`:`[${r}]`:e).join(`
`)}},de=class{static async get({fs:e,gitdir:r}){let n=await e.read(`${r}/config`,{encoding:"utf8"});return kc.from(n)}static async save({fs:e,gitdir:r,config:n}){await e.write(`${r}/config`,n.toString(),{encoding:"utf8"})}},zn=t=>[`${t}`,`refs/${t}`,`refs/tags/${t}`,`refs/heads/${t}`,`refs/remotes/${t}`,`refs/remotes/${t}/HEAD`],Cc=["config","description","index","shallow","commondir"];function wr(t){if(Cc.includes(t))throw new Ge(t,`refs/heads/${t}`);if(!rn(t,!0))throw new Ge(t,br.default.clean(t))}var M=class t{static async updateRemoteRefs({fs:e,gitdir:r,remote:n,refs:i,symrefs:o,tags:a,refspecs:s=void 0,prune:c=!1,pruneTags:l=!1}){for(let g of i.values())if(!g.match(/[0-9a-f]{40}/))throw new Kt(g);let d=await de.get({fs:e,gitdir:r});if(!s){if(s=await d.getall(`remote.${n}.fetch`),s.length===0)throw new qn(n);s.unshift(`+HEAD:refs/remotes/${n}/HEAD`)}let u=_c.from(s),f=new Map,h=u.translate([...i.keys()]),p=[];for(let[g,v]of u.translate([...o.keys()])){let x=u.translateOne(o.get(g));x&&(wr(x),p.push([v,`ref: ${x}`]))}let m=a?[...i.keys()].filter(g=>g.startsWith("refs/tags")&&!g.endsWith("^{}")):[];for(let[,g]of h)wr(g);for(let[g]of p)wr(g);if(m.forEach(wr),l){let g=await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"});await t.deleteRefs({fs:e,gitdir:r,refs:g.map(v=>`refs/tags/${v}`)})}for(let g of m)if(!await t.exists({fs:e,gitdir:r,ref:g})){let v=i.get(g);f.set(g,v)}for(let[g,v]of h){let x=i.get(g);f.set(v,x)}for(let[g,v]of p)f.set(g,v);let w=[];if(c){for(let g of u.localNamespaces()){let v=(await t.listRefs({fs:e,gitdir:r,filepath:g})).map(x=>`${g}/${x}`);for(let x of v)f.has(x)||w.push(x)}w.length>0&&await t.deleteRefs({fs:e,gitdir:r,refs:w})}for(let[g,v]of f)await be(g,async()=>e.write(O(r,g),`${v.trim()}
`,"utf8"));return{pruned:w}}static async writeRef({fs:e,gitdir:r,ref:n,value:i}){if(wr(n),!i.match(/[0-9a-f]{40}/))throw new Kt(i);await be(n,async()=>e.write(O(r,n),`${i.trim()}
`,"utf8"))}static async writeSymbolicRef({fs:e,gitdir:r,ref:n,value:i}){wr(n),await be(n,async()=>e.write(O(r,n),`ref: ${i.trim()}
`,"utf8"))}static async deleteRef({fs:e,gitdir:r,ref:n}){return t.deleteRefs({fs:e,gitdir:r,refs:[n]})}static async deleteRefs({fs:e,gitdir:r,refs:n}){n.forEach(wr),await Promise.all(n.map(s=>e.rm(O(r,s))));let i=await be("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"})),o=vo.from(i),a=o.refs.size;for(let s of n)o.refs.has(s)&&o.delete(s);o.refs.size<a&&(i=o.toString(),await be("packed-refs",async()=>e.write(`${r}/packed-refs`,i,{encoding:"utf8"})))}static async resolve({fs:e,gitdir:r,ref:n,depth:i=void 0,visited:o=new Set}){if(i!==void 0&&(i--,i===-1))return n;if(n.startsWith("ref: "))return n=n.slice(5),t.resolve({fs:e,gitdir:r,ref:n,depth:i,visited:o});if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let a=await t.packedRefs({fs:e,gitdir:r}),s=zn(n).filter(c=>!Cc.includes(c));for(let c of s){let l=await be(c,async()=>await e.read(`${r}/${c}`,{encoding:"utf8"})||a.get(c));if(l){if(o.has(c))throw new W(`Circular reference detected while resolving ref "${c}"`);return o.add(c),t.resolve({fs:e,gitdir:r,ref:l.trim(),depth:i,visited:o})}}throw new ie(n)}static async isUnbornBranch({fs:e,gitdir:r,ref:n}){let i;try{i=await t.resolve({fs:e,gitdir:r,ref:"HEAD",depth:2})}catch{return!1}return i.startsWith("refs/heads/")?n==="HEAD"||zn(n).includes(i):!1}static async exists({fs:e,gitdir:r,ref:n}){try{return await t.expand({fs:e,gitdir:r,ref:n}),!0}catch{return!1}}static async expand({fs:e,gitdir:r,ref:n}){if(n.length===40&&/[0-9a-f]{40}/.test(n))return n;let i=await t.packedRefs({fs:e,gitdir:r}),o=zn(n).filter(a=>!Cc.includes(a));for(let a of o)if(await be(a,async()=>e.exists(`${r}/${a}`))||i.has(a))return a;throw new ie(n)}static async expandAgainstMap({ref:e,map:r}){let n=zn(e);for(let i of n)if(await r.has(i))return i;throw new ie(e)}static resolveAgainstMap({ref:e,fullref:r=e,depth:n=void 0,map:i}){if(n!==void 0&&(n--,n===-1))return{fullref:r,oid:e};if(e.startsWith("ref: "))return e=e.slice(5),t.resolveAgainstMap({ref:e,fullref:r,depth:n,map:i});if(e.length===40&&/[0-9a-f]{40}/.test(e))return{fullref:r,oid:e};let o=zn(e);for(let a of o){let s=i.get(a);if(s)return t.resolveAgainstMap({ref:s.trim(),fullref:a,depth:n,map:i})}throw new ie(e)}static async packedRefs({fs:e,gitdir:r}){let n=await be("packed-refs",async()=>e.read(`${r}/packed-refs`,{encoding:"utf8"}));return vo.from(n).refs}static async listRefs({fs:e,gitdir:r,filepath:n}){let i=t.packedRefs({fs:e,gitdir:r}),o=null;try{o=await e.readdirDeep(`${r}/${n}`),o=o.map(a=>a.replace(`${r}/${n}/`,""))}catch{o=[]}for(let a of(await i).keys())a.startsWith(n)&&(a=a.replace(n+"/",""),o.includes(a)||o.push(a));return o.sort(b1),o}static async listBranches({fs:e,gitdir:r,remote:n}){return n?t.listRefs({fs:e,gitdir:r,filepath:`refs/remotes/${n}`}):t.listRefs({fs:e,gitdir:r,filepath:"refs/heads"})}static async listTags({fs:e,gitdir:r}){return(await t.listRefs({fs:e,gitdir:r,filepath:"refs/tags"})).filter(i=>!i.endsWith("^{}"))}};function N1(t,e){return Ro(vp(t),vp(e))}function vp(t){return t.mode==="040000"?t.path+"/":t.path}function Kp(t){switch(t){case"040000":return"tree";case"100644":return"blob";case"100755":return"blob";case"120000":return"blob";case"160000":return"commit"}throw new W(`Unexpected GitTree entry mode: ${t}`)}function M1(t){let e=[],r=0;for(;r<t.length;){let n=t.indexOf(32,r);if(n===-1)throw new W(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next space character.`);let i=t.indexOf(0,r);if(i===-1)throw new W(`GitTree: Error parsing buffer at byte location ${r}: Could not find the next null character.`);let o=t.slice(r,n).toString("utf8");o==="40000"&&(o="040000");let a=Kp(o),s=t.slice(n+1,i).toString("utf8"),c=s.replace(/[\u200C-\u200F\u202A-\u202E\u206A-\u206F\uFEFF]/g,""),d=c.split(":")[0].toLowerCase().replace(/[. ]+$/,"");if(s.includes("\\")||s.includes("/")||c==="."||c===".."||d===".git"||/^\.?git~[1-9]$/.test(d))throw new vr(s);let u=t.slice(i+1,i+21).toString("hex");r=i+21,e.push({mode:o,path:s,oid:u,type:a})}return e}function F1(t){if(typeof t=="number"&&(t=t.toString(8)),t.match(/^0?4.*/))return"040000";if(t.match(/^1006.*/))return"100644";if(t.match(/^1007.*/))return"100755";if(t.match(/^120.*/))return"120000";if(t.match(/^160.*/))return"160000";throw new W(`Could not understand file mode: ${t}`)}function L1(t){return!t.oid&&t.sha&&(t.oid=t.sha),t.mode=F1(t.mode),t.type||(t.type=Kp(t.mode)),t}var $e=class t{constructor(e){if(Buffer.isBuffer(e))this._entries=M1(e);else if(Array.isArray(e))this._entries=e.map(L1);else throw new W("invalid type passed to GitTree constructor");this._entries.sort(Wp)}static from(e){return new t(e)}render(){return this._entries.map(e=>`${e.mode} ${e.type} ${e.oid}    ${e.path}`).join(`
`)}toObject(){let e=[...this._entries];return e.sort(N1),Buffer.concat(e.map(r=>{let n=Buffer.from(r.mode.replace(/^0/,"")),i=Buffer.from(" "),o=Buffer.from(r.path,"utf8"),a=Buffer.from([0]),s=Buffer.from(r.oid,"hex");return Buffer.concat([n,i,o,a,s])}))}entries(){return this._entries}*[Symbol.iterator](){for(let e of this._entries)yield e}},Xt=class{static wrap({type:e,object:r}){let n=`${e} ${r.length}\0`,i=n.length,o=i+r.length,a=new Uint8Array(o);for(let s=0;s<i;s++)a[s]=n.charCodeAt(s);return a.set(r,i),a}static unwrap(e){let r=e.indexOf(32),n=e.indexOf(0),i=e.slice(0,r).toString("utf8"),o=e.slice(r+1,n).toString("utf8"),a=e.length-(n+1);if(parseInt(o)!==a)throw new W(`Length mismatch: expected ${o} bytes but got ${a} instead.`);return{type:i,object:Buffer.from(e.slice(n+1))}}};async function Xp({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`,i=await t.read(`${e}/${n}`);return i?{object:i,format:"deflated",source:n}:null}function H1(t,e){let r=new nt(t),n=xp(r);if(n!==e.byteLength)throw new W(`applyDelta expected source buffer to be ${n} bytes but the provided buffer was ${e.length} bytes`);let i=xp(r),o,a=Ep(r,e);if(a.byteLength===i)o=a;else{let s=[a],c=a.byteLength;for(;!r.eof();){let l=Ep(r,e);s.push(l),c+=l.byteLength}if(i!==c)throw new W(`applyDelta expected target buffer to be ${i} bytes but the resulting buffer was ${c} bytes`);o=Buffer.concat(s,i)}return o}function xp(t){let e=0,r=0,n=null;do n=t.readUInt8(),e|=(n&127)<<r,r+=7;while(n&128);return e}function _p(t,e,r){let n=0,i=0;for(;r--;)e&1&&(n|=t.readUInt8()<<i),e>>=1,i+=8;return n}function Ep(t,e){let r=t.readUInt8(),n=128,i=15,o=112;if(r&n){let a=_p(t,r&i,4),s=_p(t,(r&o)>>4,3);return s===0&&(s=65536),e.slice(a,a+s)}else return t.slice(r)}function D1(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function Yp(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:D1(t)}var _o=class{constructor(e){if(typeof Buffer>"u")throw new Error("Missing Buffer dependency");this.stream=Yp(e),this.buffer=null,this.cursor=0,this.undoCursor=0,this.started=!1,this._ended=!1,this._discardedBytes=0}eof(){return this._ended&&this.cursor===this.buffer.length}tell(){return this._discardedBytes+this.cursor}async byte(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(1),this.buffer[this.undoCursor]}async chunk(){if(!this.eof()&&(this.started||await this._init(),!(this.cursor===this.buffer.length&&(await this._loadnext(),this._ended))))return this._moveCursor(this.buffer.length),this.buffer.slice(this.undoCursor,this.cursor)}async read(e){if(!this.eof())return this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e),this.buffer.slice(this.undoCursor,this.cursor)}async skip(e){this.eof()||(this.started||await this._init(),this.cursor+e>this.buffer.length&&(this._trim(),await this._accumulate(e)),this._moveCursor(e))}async undo(){this.cursor=this.undoCursor}async _next(){this.started=!0;let{done:e,value:r}=await this.stream.next();return e&&(this._ended=!0,!r)?Buffer.alloc(0):(r&&(r=Buffer.from(r)),r)}_trim(){this.buffer=this.buffer.slice(this.undoCursor),this.cursor-=this.undoCursor,this._discardedBytes+=this.undoCursor,this.undoCursor=0}_moveCursor(e){this.undoCursor=this.cursor,this.cursor+=e,this.cursor>this.buffer.length&&(this.cursor=this.buffer.length)}async _accumulate(e){if(this._ended)return;let r=[this.buffer];for(;this.cursor+e>U1(r);){let n=await this._next();if(this._ended)break;r.push(n)}this.buffer=Buffer.concat(r)}async _loadnext(){this._discardedBytes+=this.buffer.length,this.undoCursor=0,this.cursor=0,this.buffer=await this._next()}async _init(){this.buffer=await this._next()}};function U1(t){return t.reduce((e,r)=>e+r.length,0)}async function G1(t,e){let r=new _o(t),n=await r.read(4);if(n=n.toString("utf8"),n!=="PACK")throw new W(`Invalid PACK header '${n}'`);let i=await r.read(4);if(i=i.readUInt32BE(0),i!==2)throw new W(`Invalid packfile version: ${i}`);let o=await r.read(4);if(o=o.readUInt32BE(0),!(o<1))for(;!r.eof()&&o--;){let a=r.tell(),{type:s,length:c,ofs:l,reference:d}=await z1(r),u=new Io.default.Inflate;for(;!u.result;){let f=await r.chunk();if(!f)break;if(u.push(f,!1),u.err)throw new W(`Pako error: ${u.msg}`);if(u.result){if(u.result.length!==c)throw new W("Inflated object size is different from that stated in packfile.");await r.undo(),await r.read(f.length-u.strm.avail_in);let h=r.tell();await e({data:u.result,type:s,num:o,offset:a,end:h,reference:d,ofs:l})}}}}async function z1(t){let e=await t.byte(),r=e>>4&7,n=e&15;if(e&128){let a=4;do e=await t.byte(),n|=(e&127)<<a,a+=7;while(e&128)}let i,o;if(r===6){let a=0;i=0;let s=[];do e=await t.byte(),i|=(e&127)<<a,a+=7,s.push(e);while(e&128);o=Buffer.from(s)}return r===7&&(o=await t.read(20)),{type:r,length:n,ofs:i,reference:o}}var hc=!1;async function Jp(t){return hc===null&&(hc=W1()),hc?j1(t):Io.default.inflate(t)}async function j1(t){let e=new DecompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function W1(){try{if(new DecompressionStream("deflate"))return!0}catch{}return!1}function q1(t){let e=[],r=0,n=0;do{r=t.readUInt8();let i=r&127;e.push(i),n=r&128}while(n);return e.reduce((i,o)=>i+1<<7|o,-1)}function V1(t,e){let r=e,n=4,i=null;do i=t.readUInt8(),r|=(i&127)<<n,n+=7;while(i&128);return r}var Vn=class t{constructor(e){Object.assign(this,e),this.offsetCache={}}static async fromIdx({idx:e,getExternalRefDelta:r}){let n=new nt(e);if(n.slice(4).toString("hex")!=="ff744f63")return;let o=n.readUInt32BE();if(o!==2)throw new W(`Unable to read version ${o} packfile IDX. (Only version 2 supported)`);if(e.byteLength>2048*1024*1024)throw new W("To keep implementation simple, I haven't implemented the layer 5 feature needed to support packfiles > 2GB in size.");n.seek(n.tell()+1020);let a=n.readUInt32BE(),s=[];for(let d=0;d<a;d++){let u=n.slice(20).toString("hex");s[d]=u}n.seek(n.tell()+4*a);let c=new Map;for(let d=0;d<a;d++)c.set(s[d],n.readUInt32BE());let l=n.slice(20).toString("hex");return new t({hashes:s,crcs:{},offsets:c,packfileSha:l,getExternalRefDelta:r})}static async fromPack({pack:e,getExternalRefDelta:r,onProgress:n}){let i={1:"commit",2:"tree",3:"blob",4:"tag",6:"ofs-delta",7:"ref-delta"},o={},a=e.slice(-20).toString("hex"),s=[],c={},l=new Map,d=null,u=null;await G1([e],async({data:w,type:g,reference:v,offset:x,num:S})=>{d===null&&(d=S);let k=Math.floor((d-S)*100/d);k!==u&&n&&await n({phase:"Receiving objects",loaded:d-S,total:d}),u=k,g=i[g],["commit","tree","blob","tag"].includes(g)?o[x]={type:g,offset:x}:g==="ofs-delta"?o[x]={type:g,offset:x}:g==="ref-delta"&&(o[x]={type:g,offset:x})});let f=Object.keys(o).map(Number);for(let[w,g]of f.entries()){let v=w+1===f.length?e.byteLength-20:f[w+1],x=o[g],S=Gp.default.buf(e.slice(g,v))>>>0;x.end=v,x.crc=S}let h=new t({pack:Promise.resolve(e),packfileSha:a,crcs:c,hashes:s,offsets:l,getExternalRefDelta:r});u=null;let p=0,m=[0,0,0,0,0,0,0,0,0,0,0,0];for(let w in o){w=Number(w);let g=Math.floor(p*100/d);g!==u&&n&&await n({phase:"Resolving deltas",loaded:p,total:d}),p++,u=g;let v=o[w];if(!v.oid)try{h.readDepth=0,h.externalReadDepth=0;let{type:x,object:S}=await h.readSlice({start:w});m[h.readDepth]+=1;let k=await bt(Xt.wrap({type:x,object:S}));v.oid=k,s.push(k),l.set(k,w),c[k]=v.crc}catch{continue}}return s.sort(),h}async toBuffer(){let e=[],r=(l,d)=>{e.push(Buffer.from(l,d))};r("ff744f63","hex"),r("00000002","hex");let n=new nt(Buffer.alloc(256*4));for(let l=0;l<256;l++){let d=0;for(let u of this.hashes)parseInt(u.slice(0,2),16)<=l&&d++;n.writeUInt32BE(d)}e.push(n.buffer);for(let l of this.hashes)r(l,"hex");let i=new nt(Buffer.alloc(this.hashes.length*4));for(let l of this.hashes)i.writeUInt32BE(this.crcs[l]);e.push(i.buffer);let o=new nt(Buffer.alloc(this.hashes.length*4));for(let l of this.hashes)o.writeUInt32BE(this.offsets.get(l));e.push(o.buffer),r(this.packfileSha,"hex");let a=Buffer.concat(e),s=await bt(a),c=Buffer.alloc(20);return c.write(s,"hex"),Buffer.concat([a,c])}async load({pack:e}){this.pack=e}async unload(){this.pack=null}async read({oid:e}){if(!this.offsets.get(e)){if(this.getExternalRefDelta)return this.externalReadDepth++,this.getExternalRefDelta(e);throw new W(`Could not read object ${e} from packfile`)}let r=this.offsets.get(e);return this.readSlice({start:r})}async readSlice({start:e}){if(this.offsetCache[e])return Object.assign({},this.offsetCache[e]);this.readDepth++;let r={16:"commit",32:"tree",48:"blob",64:"tag",96:"ofs_delta",112:"ref_delta"},n=await this.pack;if(!n)throw new W("Could not read packfile data. The packfile may be missing, corrupted, or too large to read into memory.");let i=n.slice(e),o=new nt(i),a=o.readUInt8(),s=a&112,c=r[s];if(c===void 0)throw new W("Unrecognized type: 0b"+s.toString(2));let l=a&15,d=l;a&128&&(d=V1(o,l));let f=null,h=null;if(c==="ofs_delta"){let m=q1(o),w=e-m;({object:f,type:c}=await this.readSlice({start:w}))}if(c==="ref_delta"){let m=o.slice(20).toString("hex");({object:f,type:c}=await this.read({oid:m}))}let p=i.slice(o.tell());if(h=Buffer.from(await Jp(p)),h.byteLength!==d)throw new W(`Packfile told us object would have length ${d} but it had length ${h.byteLength}`);return f&&(h=Buffer.from(H1(h,f))),this.readDepth>3&&(this.offsetCache[e]={type:c,object:h}),{type:c,format:"content",object:h}}},wo=Symbol("PackfileCache");async function Z1({fs:t,filename:e,getExternalRefDelta:r,emitter:n,emitterPrefix:i}){let o=await t.read(e);return Vn.fromIdx({idx:o,getExternalRefDelta:r})}function $c({fs:t,cache:e,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:o}){e[wo]||(e[wo]=new Map);let a=e[wo].get(r);return a||(a=Z1({fs:t,filename:r,getExternalRefDelta:n,emitter:i,emitterPrefix:o}),e[wo].set(r,a)),a}async function K1(t,{start:e=0,end:r=t.length}={}){return bt(t.subarray(e,r))}async function X1({fs:t,cache:e,gitdir:r,oid:n,format:i="content",getExternalRefDelta:o}){let a=await t.readdir(O(r,"objects/pack"));a=a.filter(s=>s.endsWith(".idx"));for(let s of a){let c=`${r}/objects/pack/${s}`,l=await $c({fs:t,cache:e,filename:c,getExternalRefDelta:o});if(l.error)throw new W(l.error);if(l.offsets.has(n)){let d=c.replace(/idx$/,"pack");l.pack||(l.pack=t.read(d));let u=await l.pack;if(!u)throw l.pack=null,new W(`Could not read packfile at ${d}. The file may be missing, corrupted, or too large to read into memory.`);if(!l._checksumVerified){let h=l.packfileSha,p=u.subarray(-20),m=Array.from(p).map(g=>g.toString(16).padStart(2,"0")).join("");if(m!==h)throw new W(`Packfile trailer mismatch: expected ${h}, got ${m}. The packfile may be corrupted.`);let w=await K1(u,{start:0,end:u.length-20});if(w!==h)throw new W(`Packfile payload corrupted: calculated ${w} but expected ${h}. The packfile may have been tampered with.`);l._checksumVerified=!0}let f=await l.read({oid:n,getExternalRefDelta:o});return f.format="content",f.source=`objects/pack/${s.replace(/idx$/,"pack")}`,f}}return null}async function ae({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){if(!["deflated","wrapped","content"].includes(i))throw new W(`invalid requested format "${i}"`);let o=d=>ae({fs:t,cache:e,gitdir:r,oid:d}),a;if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904"&&(a={format:"wrapped",object:Buffer.from("tree 0\0")}),a||(a=await Xp({fs:t,gitdir:r,oid:n})),!a){if(a=await X1({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:o}),!a)throw new ie(n);return a}if(i==="deflated"||(a.format==="deflated"&&(a.object=Buffer.from(await Jp(a.object)),a.format="wrapped"),i==="wrapped"))return a;let s=await bt(a.object);if(s!==n)throw new W(`SHA check failed! Expected ${n}, computed ${s}`);let{object:c,type:l}=Xt.unwrap(a.object);return a.type=l,a.object=c,a.format="content",a}var it=class t extends K{constructor(e,r,n=!0){super(`Failed to create ${e} at ${r} because it already exists.${n?` (Hint: use 'force: true' parameter to overwrite existing ${e}.)`:""}`),this.code=this.name=t.code,this.data={noun:e,where:r,canForce:n}}};it.code="AlreadyExistsError";var Zn=class t extends K{constructor(e,r,n){super(`Found multiple ${e} matching "${r}" (${n.join(", ")}). Use a longer abbreviation length to disambiguate them.`),this.code=this.name=t.code,this.data={nouns:e,short:r,matches:n}}};Zn.code="AmbiguousError";var Kn=class t extends K{constructor(e){super(`Your local changes to the following files would be overwritten by checkout: ${e.join(", ")}`),this.code=this.name=t.code,this.data={filepaths:e}}};Kn.code="CheckoutConflictError";var Xn=class t extends K{constructor(e,r){super(`Cannot cherry-pick merge commit ${e}. Merge commits have ${r} parents and require specifying which parent to use as the base.`),this.code=this.name=t.code,this.data={oid:e,parentCount:r}}};Xn.code="CherryPickMergeCommitError";var Yn=class t extends K{constructor(e){super(`Cannot cherry-pick root commit ${e}. Root commits have no parents.`),this.code=this.name=t.code,this.data={oid:e}}};Yn.code="CherryPickRootCommitError";var Jn=class t extends K{constructor(e,r){super(`Failed to checkout "${e}" because commit ${r} is not available locally. Do a git fetch to make the branch available locally.`),this.code=this.name=t.code,this.data={ref:e,oid:r}}};Jn.code="CommitNotFetchedError";var Qn=class t extends K{constructor(){super("Cannot create an empty commit when disallowEmpty is true."),this.code=this.name=t.code,this.data={}}};Qn.code="EmptyCommitError";var ei=class t extends K{constructor(){super("Empty response from git server."),this.code=this.name=t.code,this.data={}}};ei.code="EmptyServerResponseError";var ti=class t extends K{constructor(){super("A simple fast-forward merge was not possible."),this.code=this.name=t.code,this.data={}}};ti.code="FastForwardError";var ri=class t extends K{constructor(e,r){super(`One or more branches were not updated: ${e}`),this.code=this.name=t.code,this.data={prettyDetails:e,result:r}}};ri.code="GitPushError";var nn=class t extends K{constructor(e,r,n){super(`HTTP Error: ${e} ${r}`),this.code=this.name=t.code,this.data={statusCode:e,statusMessage:r,response:n}}};nn.code="HttpError";var Yt=class t extends K{constructor(e){let r="invalid filepath";e==="leading-slash"||e==="trailing-slash"?r='"filepath" parameter should not include leading or trailing directory separators because these can cause problems on some platforms.':e==="directory"&&(r='"filepath" should not be a directory.'),super(r),this.code=this.name=t.code,this.data={reason:e}}};Yt.code="InvalidFilepathError";var ni=class t extends K{constructor(e){super(`Maximum search depth of ${e} exceeded.`),this.code=this.name=t.code,this.data={depth:e}}};ni.code="MaxDepthError";var on=class t extends K{constructor(){super("Merges with conflicts are not supported yet."),this.code=this.name=t.code,this.data={}}};on.code="MergeNotSupportedError";var _r=class t extends K{constructor(e,r,n,i){super(`Automatic merge failed with one or more merge conflicts in the following files: ${e.toString()}. Fix conflicts then commit the result.`),this.code=this.name=t.code,this.data={filepaths:e,bothModified:r,deleteByUs:n,deleteByTheirs:i}}};_r.code="MergeConflictError";var ke=class t extends K{constructor(e){super(`No name was provided for ${e} in the argument or in the .git/config file.`),this.code=this.name=t.code,this.data={role:e}}};ke.code="MissingNameError";var Be=class t extends K{constructor(e){super(`The function requires a "${e}" parameter but none was provided.`),this.code=this.name=t.code,this.data={parameter:e}}};Be.code="MissingParameterError";var Er=class t extends K{constructor(e){super('There are multiple errors that were thrown by the method. Please refer to the "errors" property to see more'),this.code=this.name=t.code,this.data={errors:e},this.errors=e}};Er.code="MultipleGitError";var kr=class t extends K{constructor(e,r){super(`Expected "${e}" but received "${r}".`),this.code=this.name=t.code,this.data={expected:e,actual:r}}};kr.code="ParseError";var an=class t extends K{constructor(e){let r="";e==="not-fast-forward"?r=" because it was not a simple fast-forward":e==="tag-exists"&&(r=" because tag already exists"),super(`Push rejected${r}. Use "force: true" to override.`),this.code=this.name=t.code,this.data={reason:e}}};an.code="PushRejectedError";var Vt=class t extends K{constructor(e,r){super(`Remote does not support the "${e}" so the "${r}" parameter cannot be used.`),this.code=this.name=t.code,this.data={capability:e,parameter:r}}};Vt.code="RemoteCapabilityError";var ii=class t extends K{constructor(e,r){super(`Remote did not reply using the "smart" HTTP protocol. Expected "001e# service=git-upload-pack" but received: ${e}`),this.code=this.name=t.code,this.data={preview:e,response:r}}};ii.code="SmartHttpError";var oi=class t extends K{constructor(e,r,n){super(`Git remote "${e}" uses an unrecognized transport protocol: "${r}"`),this.code=this.name=t.code,this.data={url:e,transport:r,suggestion:n}}};oi.code="UnknownTransportError";var ai=class t extends K{constructor(e){super(`Cannot parse remote URL: "${e}"`),this.code=this.name=t.code,this.data={url:e}}};ai.code="UrlParseError";var sn=class t extends K{constructor(){super("The operation was canceled."),this.code=this.name=t.code,this.data={}}};sn.code="UserCanceledError";var si=class t extends K{constructor(e){super(`Could not merge index: Entry for '${e}' is not up to date. Either reset the index entry to HEAD, or stage your unstaged changes.`),this.code=this.name=t.code,this.data={filepath:e}}};si.code="IndexResetError";var ci=class t extends K{constructor(e){super(`"${e}" does not point to any commit. You're maybe working on a repository with no commits yet. `),this.code=this.name=t.code,this.data={ref:e}}};ci.code="NoCommitError";var Qp=Object.freeze({__proto__:null,AlreadyExistsError:it,AmbiguousError:Zn,CheckoutConflictError:Kn,CherryPickMergeCommitError:Xn,CherryPickRootCommitError:Yn,CommitNotFetchedError:Jn,EmptyCommitError:Qn,EmptyServerResponseError:ei,FastForwardError:ti,GitPushError:ri,HttpError:nn,InternalError:W,InvalidFilepathError:Yt,InvalidOidError:Kt,InvalidRefNameError:Ge,MaxDepthError:ni,MergeNotSupportedError:on,MergeConflictError:_r,MissingNameError:ke,MissingParameterError:Be,MultipleGitError:Er,NoRefspecError:qn,NotFoundError:ie,ObjectTypeError:Te,ParseError:kr,PushRejectedError:an,RemoteCapabilityError:Vt,SmartHttpError:ii,UnknownTransportError:oi,UnsafeFilepathError:vr,UrlParseError:ai,UserCanceledError:sn,UnmergedPathsError:Wn,IndexResetError:si,NoCommitError:ci});function Sc({name:t,email:e,timestamp:r,timezoneOffset:n}){return n=Y1(n),`${t} <${e}> ${r} ${n}`}function Y1(t){let e=J1(Q1(t));t=Math.abs(t);let r=Math.floor(t/60);t-=r*60;let n=String(r),i=String(t);return n.length<2&&(n="0"+n),i.length<2&&(i="0"+i),(e===-1?"-":"+")+n+i}function J1(t){return Math.sign(t)||(Object.is(t,-0)?-1:1)}function Q1(t){return t===0?t:-t}function Pt(t){return t=t.replace(/\r/g,""),t=t.replace(/^\n+/,""),t=t.replace(/\n+$/,"")+`
`,t}function Eo(t){let[,e,r,n,i]=t.match(/^(.*) <(.*)> (.*) (.*)$/);return{name:e,email:r,timestamp:Number(n),timezoneOffset:e_(i)}}function e_(t){let[,e,r,n]=t.match(/(\+|-)(\d\d)(\d\d)/);return n=(e==="+"?1:-1)*(Number(r)*60+Number(n)),t_(n)}function t_(t){return t===0?t:-t}var ze=class t{constructor(e){if(typeof e=="string")this._tag=e;else if(Buffer.isBuffer(e))this._tag=e.toString("utf8");else if(typeof e=="object")this._tag=t.render(e);else throw new W("invalid type passed to GitAnnotatedTag constructor")}static from(e){return new t(e)}static render(e){return`object ${e.object}
type ${e.type}
tag ${e.tag}
tagger ${Sc(e.tagger)}

${e.message}
${e.gpgsig?e.gpgsig:""}`}justHeaders(){return this._tag.slice(0,this._tag.indexOf(`

`))}message(){let e=this.withoutSignature();return e.slice(e.indexOf(`

`)+2)}parse(){return Object.assign(this.headers(),{message:this.message(),gpgsig:this.gpgsig()})}render(){return this._tag}headers(){let e=this.justHeaders().split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={};for(let i of r){let o=i.slice(0,i.indexOf(" ")),a=i.slice(i.indexOf(" ")+1);Array.isArray(n[o])?n[o].push(a):n[o]=a}return n.tagger&&(n.tagger=Eo(n.tagger)),n.committer&&(n.committer=Eo(n.committer)),n}withoutSignature(){let e=Pt(this._tag);return e.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1?e:e.slice(0,e.lastIndexOf(`
-----BEGIN PGP SIGNATURE-----`))}gpgsig(){if(this._tag.indexOf(`
-----BEGIN PGP SIGNATURE-----`)===-1)return;let e=this._tag.slice(this._tag.indexOf("-----BEGIN PGP SIGNATURE-----"),this._tag.indexOf("-----END PGP SIGNATURE-----")+27);return Pt(e)}payload(){return this.withoutSignature()+`
`}toObject(){return Buffer.from(this._tag,"utf8")}static async sign(e,r,n){let i=e.payload(),{signature:o}=await r({payload:i,secretKey:n});o=Pt(o);let a=i+o;return t.from(a)}};function pc(t){return t.trim().split(`
`).map(e=>" "+e).join(`
`)+`
`}function r_(t){return t.split(`
`).map(e=>e.replace(/^ /,"")).join(`
`)}var Ne=class t{constructor(e){if(typeof e=="string")this._commit=e;else if(Buffer.isBuffer(e))this._commit=e.toString("utf8");else if(typeof e=="object")this._commit=t.render(e);else throw new W("invalid type passed to GitCommit constructor")}static fromPayloadSignature({payload:e,signature:r}){let n=t.justHeaders(e),i=t.justMessage(e),o=Pt(n+`
gpgsig`+pc(r)+`
`+i);return new t(o)}static from(e){return new t(e)}toObject(){return Buffer.from(this._commit,"utf8")}headers(){return this.parseHeaders()}message(){return t.justMessage(this._commit)}parse(){return Object.assign({message:this.message()},this.headers())}static justMessage(e){return Pt(e.slice(e.indexOf(`

`)+2))}static justHeaders(e){return e.slice(0,e.indexOf(`

`))}parseHeaders(){let e=t.justHeaders(this._commit).split(`
`),r=[];for(let i of e)i[0]===" "?r[r.length-1]+=`
`+i.slice(1):r.push(i);let n={parent:[]};for(let i of r){let o=i.slice(0,i.indexOf(" ")),a=i.slice(i.indexOf(" ")+1);Array.isArray(n[o])?n[o].push(a):n[o]=a}return n.author&&(n.author=Eo(n.author)),n.committer&&(n.committer=Eo(n.committer)),n}static renderHeaders(e){let r="";if(e.tree?r+=`tree ${e.tree}
`:r+=`tree 4b825dc642cb6eb9a060e54bf8d69288fbee4904
`,e.parent){if(e.parent.length===void 0)throw new W("commit 'parent' property should be an array");for(let o of e.parent)r+=`parent ${o}
`}let n=e.author;r+=`author ${Sc(n)}
`;let i=e.committer||e.author;return r+=`committer ${Sc(i)}
`,e.gpgsig&&(r+="gpgsig"+pc(e.gpgsig)),r}static render(e){return t.renderHeaders(e)+`
`+Pt(e.message)}render(){return this._commit}withoutSignature(){let e=Pt(this._commit);if(e.indexOf(`
gpgsig`)===-1)return e;let r=e.slice(0,e.indexOf(`
gpgsig`)),n=e.slice(e.indexOf(`-----END PGP SIGNATURE-----
`)+28);return Pt(r+`
`+n)}isolateSignature(){let e=this._commit.slice(this._commit.indexOf("-----BEGIN PGP SIGNATURE-----"),this._commit.indexOf("-----END PGP SIGNATURE-----")+27);return r_(e)}static async sign(e,r,n){let i=e.withoutSignature(),o=t.justMessage(e._commit),{signature:a}=await r({payload:i,secretKey:n});a=Pt(a);let c=t.justHeaders(e._commit)+`
gpgsig`+pc(a)+`
`+o;return t.from(c)}};async function cn({fs:t,cache:e,gitdir:r,oid:n}){if(n==="4b825dc642cb6eb9a060e54bf8d69288fbee4904")return{tree:$e.from([]),oid:n};let{type:i,object:o}=await ae({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=ze.from(o).parse().object,cn({fs:t,cache:e,gitdir:r,oid:n});if(i==="commit")return n=Ne.from(o).parse().tree,cn({fs:t,cache:e,gitdir:r,oid:n});if(i!=="tree")throw new Te(n,i,"tree");return{tree:$e.from(o),oid:n}}var Tc=class{constructor({fs:e,gitdir:r,ref:n,cache:i}){this.fs=e,this.cache=i,this.gitdir=r,this.mapPromise=(async()=>{let a=new Map,s;try{s=await M.resolve({fs:e,gitdir:r,ref:n})}catch(l){if(l instanceof ie&&await M.isUnbornBranch({fs:e,gitdir:r,ref:n}))s="4b825dc642cb6eb9a060e54bf8d69288fbee4904";else throw l}let c=await cn({fs:e,cache:this.cache,gitdir:r,oid:s});return c.type="tree",c.mode="40000",a.set(".",c),a})();let o=this;this.ConstructEntry=class{constructor(s){this._fullpath=s,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return o.type(this)}async mode(){return o.mode(this)}async stat(){return o.stat(this)}async content(){return o.content(this)}async oid(){return o.oid(this)}}}async readdir(e){let r=e._fullpath,{fs:n,cache:i,gitdir:o}=this,a=await this.mapPromise,s=a.get(r);if(!s)throw new Error(`No obj for ${r}`);let c=s.oid;if(!c)throw new Error(`No oid for obj ${JSON.stringify(s)}`);if(s.type!=="tree")return null;let{type:l,object:d}=await ae({fs:n,cache:i,gitdir:o,oid:c});if(l!==s.type)throw new Te(c,l,s.type);let u=$e.from(d);for(let f of u)a.set(O(r,f.path),f);return u.entries().map(f=>O(r,f.path))}async type(e){if(e._type===!1){let r=await this.mapPromise,{type:n}=r.get(e._fullpath);e._type=n}return e._type}async mode(e){if(e._mode===!1){let r=await this.mapPromise,{mode:n}=r.get(e._fullpath);e._mode=qp(parseInt(n,8))}return e._mode}async stat(e){}async content(e){if(e._content===!1){let r=await this.mapPromise,{fs:n,cache:i,gitdir:o}=this,s=r.get(e._fullpath).oid,{type:c,object:l}=await ae({fs:n,cache:i,gitdir:o,oid:s});c!=="blob"?e._content=void 0:e._content=new Uint8Array(l)}return e._content}async oid(e){if(e._oid===!1){let n=(await this.mapPromise).get(e._fullpath);e._oid=n.oid}return e._oid}};function ve({ref:t="HEAD"}={}){let e=Object.create(null);return Object.defineProperty(e,Po,{value:function({fs:r,gitdir:n,cache:i}){return new Tc({fs:r,gitdir:n,ref:t,cache:i})}}),Object.freeze(e),e}var Ac=class{constructor({fs:e,dir:r,gitdir:n,cache:i,refresh:o=!0}){this.fs=e,this.cache=i,this.dir=r,this.gitdir=n,this.refresh=o,this.config=null;let a=this;this.ConstructEntry=class{constructor(c){this._fullpath=c,this._type=!1,this._mode=!1,this._stat=!1,this._content=!1,this._oid=!1}async type(){return a.type(this)}async mode(){return a.mode(this)}async stat(){return a.stat(this)}async content(){return a.content(this)}async oid(){return a.oid(this)}}}async readdir(e){if(await e.type()!=="tree")return null;let r=e._fullpath,{fs:n,dir:i}=this,o=await n.readdir(O(i,r));return o===null?null:o.map(a=>O(r,a))}async type(e){return e._type===!1&&await e.stat(),e._type}async mode(e){return e._mode===!1&&await e.stat(),e._mode}async stat(e){if(e._stat===!1){let{fs:r,dir:n}=this,i=await r.lstat(`${n}/${e._fullpath}`);if(!i)throw new Error(`ENOENT: no such file or directory, lstat '${e._fullpath}'`);let o=i.isDirectory()?"tree":"blob";o==="blob"&&!i.isFile()&&!i.isSymbolicLink()&&(o="special"),e._type=o,i=tn(i),e._mode=i.mode,i.size===-1&&e._actualSize&&(i.size=e._actualSize),e._stat=i}return e._stat}async content(e){if(e._content===!1){let{fs:r,dir:n,gitdir:i}=this;if(await e.type()==="tree")e._content=void 0;else{let o;if(await e.mode()>>12===10)o=await r.readlink(`${n}/${e._fullpath}`);else{let s=await(await this._getGitConfig(r,i)).get("core.autocrlf");o=await r.read(`${n}/${e._fullpath}`,{autocrlf:s})}e._actualSize=o.length,e._stat&&e._stat.size===-1&&(e._stat.size=e._actualSize),e._content=new Uint8Array(o)}}return e._content}async oid(e){if(e._oid===!1){let r=this,{fs:n,gitdir:i,cache:o}=this,a;await fe.acquire({fs:n,gitdir:i,cache:o},async function(s){let c=s.entriesMap.get(e._fullpath),l=await e.stat(),u=await(await r._getGitConfig(n,i)).get("core.filemode"),f=typeof process<"u"?process.platform!=="win32":!0;if(!c||yo(l,c,u,f)){let h=await e.content();h===void 0?a=void 0:(a=await bt(Xt.wrap({type:"blob",object:h})),r.refresh&&c&&a===c.oid&&(!u||l.mode===c.mode)&&yo(l,c,u,f)&&s.insert({filepath:e._fullpath,stats:l,oid:a}))}else a=c.oid}),e._oid=a}return e._oid}async _getGitConfig(e,r){return this.config?this.config:(this.config=await de.get({fs:e,gitdir:r}),this.config)}};function un({refresh:t=!0}={}){let e=Object.create(null);return Object.defineProperty(e,Po,{value:function({fs:r,dir:n,gitdir:i,cache:o}){return new Ac({fs:r,dir:n,gitdir:i,cache:o,refresh:t})}}),Object.freeze(e),e}function n_(t,e){let r=e-t;return Array.from({length:r},(n,i)=>t+i)}var em=typeof Array.prototype.flat>"u"?t=>t.reduce((e,r)=>e.concat(r),[]):t=>t.flat(),Ic=class{constructor(){this.value=null}consider(e){e!=null&&(this.value===null?this.value=e:e<this.value&&(this.value=e))}reset(){this.value=null}};function*i_(t){let e=new Ic,r,n=[],i=t.length;for(let o=0;o<i;o++)n[o]=t[o].next().value,n[o]!==void 0&&e.consider(n[o]);if(e.value!==null)for(;;){let o=[];r=e.value,e.reset();for(let a=0;a<i;a++)n[a]!==void 0&&n[a]===r?(o[a]=n[a],n[a]=t[a].next().value):o[a]=null,n[a]!==void 0&&e.consider(n[a]);if(yield o,e.value===null)return}}async function Ot({fs:t,cache:e,dir:r,gitdir:n,trees:i,map:o=async(c,l)=>l,reduce:a=async(c,l)=>{let d=em(l);return c!==void 0&&d.unshift(c),d},iterate:s=(c,l)=>Promise.all([...l].map(c))}){let c=i.map(h=>h[Po]({fs:t,dir:r,gitdir:n,cache:e})),l=new Array(c.length).fill("."),d=n_(0,c.length),u=async h=>{d.forEach(w=>{let g=h[w];h[w]=g&&new c[w].ConstructEntry(g)});let m=(await Promise.all(d.map(w=>{let g=h[w];return g?c[w].readdir(g):[]}))).map(w=>(w===null?[]:w)[Symbol.iterator]());return{entries:h,children:i_(m)}},f=async h=>{let{entries:p,children:m}=await u(h),w=p.find(v=>v&&v._fullpath)._fullpath,g=await o(w,p);if(g!==null){let v=await s(f,m);return v=v.filter(x=>x!==void 0),a(g,v)}};return f(l)}async function tm(t,e,r=10){try{await t(e)}catch(n){if(n===null||n.code==="EEXIST")return;if(n.code!=="ENOENT")throw n;let i=xr(e);if(i==="."||i==="/"||i===e)throw n;await tm(t,i,r);for(let o=0;;o++)try{await t(e);return}catch(a){if(a===null||a.code==="EEXIST")return;if(a.code==="ENOENT"&&o<r){await new Promise(s=>setTimeout(s,0));continue}throw a}}}async function Rc(t,e){let r=await t.readdir(e);r==null?await t.rm(e):r.length?await Promise.all(r.map(n=>{let i=O(e,n);return t.lstat(i).then(o=>{if(o)return o.isDirectory()?Rc(t,i):t.rm(i)})})).then(()=>t.rmdir(e)):await t.rmdir(e)}function o_(t){return a_(t)&&kp(t.then)&&kp(t.catch)}function a_(t){return t&&typeof t=="object"}function kp(t){return typeof t=="function"}function Cp(t){return o_((r=>{try{return r.readFile().catch(n=>n)}catch(n){return n}})(t))}var Sp=["readFile","writeFile","mkdir","rmdir","unlink","stat","lstat","readdir","readlink","symlink"];function Tp(t,e){if(Cp(e))for(let r of Sp)t[`_${r}`]=e[r].bind(e);else for(let r of Sp)t[`_${r}`]=(0,jn.default)(e[r].bind(e));Cp(e)?(e.cp&&(t._cp=e.cp.bind(e)),e.rm?t._rm=e.rm.bind(e):e.rmdir.length>1?t._rm=e.rmdir.bind(e):t._rm=Rc.bind(null,t)):(e.cp&&(t._cp=(0,jn.default)(e.cp.bind(e))),e.rm?t._rm=(0,jn.default)(e.rm.bind(e)):e.rmdir.length>2?t._rm=(0,jn.default)(e.rmdir.bind(e)):t._rm=Rc.bind(null,t))}var D=class{constructor(e){if(typeof e._original_unwrapped_fs<"u")return e;let r=Object.getOwnPropertyDescriptor(e,"promises");r&&r.enumerable?Tp(this,e.promises):Tp(this,e),this._original_unwrapped_fs=e}async exists(e,r={}){try{return await this._stat(e),!0}catch(n){if(n.code==="ENOENT"||n.code==="ENOTDIR"||(n.code||"").includes("ENS"))return!1;throw console.log('Unhandled error in "FileSystem.exists()" function',n),n}}async read(e,r={}){try{let n=await this._readFile(e,r);if(r.autocrlf==="true")try{n=new TextDecoder("utf8",{fatal:!0}).decode(n),n=n.replace(/\r\n/g,`
`),n=new TextEncoder().encode(n)}catch{}return typeof n!="string"&&(n=Buffer.from(n)),n}catch{return null}}async write(e,r,n={}){try{await this._writeFile(e,r,n)}catch{await this.mkdir(xr(e)),await this._writeFile(e,r,n)}}async mkdir(e){await tm(this._mkdir,e)}async rm(e){try{await this._unlink(e)}catch(r){if(r.code!=="ENOENT")throw r}}async rmdir(e,r){try{r&&r.recursive?await this._rm(e,r):await this._rmdir(e)}catch(n){if(n.code!=="ENOENT")throw n}}async readdir(e){try{let r=await this._readdir(e);return r.sort(Ro),r}catch(r){return r.code==="ENOTDIR"?null:[]}}async readdirDeep(e){let r=await this._readdir(e);return(await Promise.all(r.map(async i=>{let o=e+"/"+i;return(await this._stat(o)).isDirectory()?this.readdirDeep(o):o}))).reduce((i,o)=>i.concat(o),[])}async lstat(e){try{return await this._lstat(e)}catch(r){if(r.code==="ENOENT"||(r.code||"").includes("ENS"))return null;throw r}}async readlink(e,r={encoding:"buffer"}){try{let n=await this._readlink(e,r);return Buffer.isBuffer(n)?n:Buffer.from(n)}catch(n){if(n.code==="ENOENT"||(n.code||"").includes("ENS"))return null;throw n}}async writelink(e,r){return this._symlink(r.toString("utf8"),e)}};function T(t,e){if(e===void 0)throw new Be(t)}function s_(t){return t.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(t)}async function G({fsp:t,dotgit:e}){T("fsp",t),T("dotgit",e);let r=await t._stat(e).catch(()=>({isFile:()=>!1,isDirectory:()=>!1}));return r.isDirectory()?e:r.isFile()?t._readFile(e,"utf8").then(n=>n.trimRight().substr(8)).then(n=>s_(n)?n:O(xr(e),n)):e}async function ko(t,e){return!t&&!e?!1:t&&!e||!t&&e?!0:!(await t.type()==="tree"&&await e.type()==="tree"||await t.type()===await e.type()&&await t.mode()===await e.mode()&&await t.oid()===await e.oid())}async function rm({fs:t,dir:e,gitdir:r=O(e,".git"),commit:n="HEAD",cache:i={}}){try{T("fs",t),T("dir",e),T("gitdir",r);let o=new D(t),a=[ve({ref:n}),un(),Zt()],s=[],c=await G({fsp:o,dotgit:r});await fe.acquire({fs:o,gitdir:c,cache:i},async function(d){s=d.unmergedPaths});let l=await Ot({fs:o,cache:i,dir:e,gitdir:c,trees:a,map:async function(d,[u,f,h]){let p=!await ko(f,h),m=s.includes(d),w=!await ko(h,u);if(p||m)return u?{path:d,mode:await u.mode(),oid:await u.oid(),type:await u.type(),content:await u.content()}:void 0;if(w)return!1;throw new si(d)}});await fe.acquire({fs:o,gitdir:c,cache:i},async function(d){for(let u of l)if(u!==!1){if(!u){await o.rmdir(`${e}/${u.path}`,{recursive:!0}),d.delete({filepath:u.path});continue}if(u.type==="blob"){let f=new TextDecoder().decode(u.content);await o.write(`${e}/${u.path}`,f,{mode:u.mode}),d.insert({filepath:u.path,oid:u.oid,stage:0})}}})}catch(o){throw o.caller="git.abortMerge",o}}var Jt=class{static async isIgnored({fs:e,dir:r,gitdir:n=O(r,".git"),filepath:i}){if(bo(i)===".git")return!0;if(i===".")return!1;let o="",a=O(n,"info","exclude");await e.exists(a)&&(o=await e.read(a,"utf8"));let s=[{gitignore:O(r,".gitignore"),filepath:i}],c=i.split("/").filter(Boolean);for(let d=1;d<c.length;d++){let u=c.slice(0,d).join("/"),f=c.slice(d).join("/");s.push({gitignore:O(r,u,".gitignore"),filepath:f})}let l=!1;for(let d of s){let u;try{u=await e.read(d.gitignore,"utf8")}catch(p){if(p.code==="NOENT")continue}let f=(0,zp.default)().add(o);f.add(u);let h=xr(d.filepath);if(h!=="."&&f.ignores(h))return!0;l?l=!f.test(d.filepath).unignored:l=f.test(d.filepath).ignored}return l}};async function c_({fs:t,gitdir:e,object:r,format:n,oid:i}){if(n!=="deflated")throw new W("GitObjectStoreLoose expects objects to write to be in deflated format");let o=`objects/${i.slice(0,2)}/${i.slice(2)}`,a=`${e}/${o}`;await t.exists(a)||await t.write(a,r)}var mc=null;async function nm(t){return mc===null&&(mc=d_()),mc?l_(t):Io.default.deflate(t)}async function l_(t){let e=new CompressionStream("deflate"),r=new Blob([t]).stream().pipeThrough(e);return new Uint8Array(await new Response(r).arrayBuffer())}function d_(){try{return new CompressionStream("deflate").writable.close(),new Blob([]).stream().cancel(),!0}catch{return!1}}async function Me({fs:t,gitdir:e,type:r,object:n,format:i="content",oid:o=void 0,dryRun:a=!1}){return i!=="deflated"&&(i!=="wrapped"&&(n=Xt.wrap({type:r,object:n})),o=await bt(n),n=Buffer.from(await nm(n))),a||await c_({fs:t,gitdir:e,object:n,format:"deflated",oid:o}),o}function im(t){let e;for(;~(e=t.indexOf(92));)t[e]=47;return t}async function ui({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,cache:i={},force:o=!1,parallel:a=!0}){try{T("fs",t),T("dir",e),T("gitdir",r),T("filepath",n);let s=new D(t),c=await G({fsp:s,dotgit:r});await fe.acquire({fs:s,gitdir:c,cache:i},async l=>{let u=await(await de.get({fs:s,gitdir:c})).get("core.autocrlf");return Pc({dir:e,gitdir:c,fs:s,filepath:n,index:l,force:o,parallel:a,autocrlf:u})})}catch(s){throw s.caller="git.add",s}}function u_(t,e){if(t.has({filepath:e}))return!0;let r=`${e}/`;for(let n of t.entriesMap.keys())if(n.startsWith(r))return!0;return!1}async function Pc({dir:t,gitdir:e,fs:r,filepath:n,index:i,force:o,parallel:a,autocrlf:s}){n=Array.isArray(n)?n:[n];let c=n.map(async f=>{if(!o&&!u_(i,f)&&await Jt.isIgnored({fs:r,dir:t,gitdir:e,filepath:f}))return;let h=await r.lstat(O(t,f));if(!h)throw new ie(f);if(h.isDirectory()){let p=await r.readdir(O(t,f));if(a){let m=p.map(w=>Pc({dir:t,gitdir:e,fs:r,filepath:[O(f,w)],index:i,force:o,parallel:a,autocrlf:s}));await Promise.all(m)}else for(let m of p)await Pc({dir:t,gitdir:e,fs:r,filepath:[O(f,m)],index:i,force:o,parallel:a,autocrlf:s})}else{let p=h.isSymbolicLink()?await r.readlink(O(t,f)).then(im):await r.read(O(t,f),{autocrlf:s});if(p===null)throw new ie(f);let m=await Me({fs:r,gitdir:e,type:"blob",object:p});i.insert({filepath:f,stats:h,oid:m})}}),l=await Promise.allSettled(c),d=l.filter(f=>f.status==="rejected").map(f=>f.reason);if(d.length>1)throw new Er(d);if(d.length===1)throw d[0];return l.filter(f=>f.status==="fulfilled"&&f.value).map(f=>f.value)}async function li({fs:t,gitdir:e,path:r}){return(await de.get({fs:t,gitdir:e})).get(r)}function om(t,...e){for(let r of e)if(r)for(let n of Object.keys(r)){let i=r[n];i!==void 0&&(t[n]=i)}return t}async function Qt({fs:t,gitdir:e,author:r,commit:n}){let i=Math.floor(Date.now()/1e3),o={name:await li({fs:t,gitdir:e,path:"user.name"}),email:await li({fs:t,gitdir:e,path:"user.email"})||"",timestamp:i,timezoneOffset:new Date(i*1e3).getTimezoneOffset()},a=om({},o,n?n.author:void 0,r);if(a.name!==void 0)return a}async function Cr({fs:t,gitdir:e,author:r,committer:n,commit:i}){let o=Math.floor(Date.now()/1e3),a={name:await li({fs:t,gitdir:e,path:"user.name"}),email:await li({fs:t,gitdir:e,path:"user.email"})||"",timestamp:o,timezoneOffset:new Date(o*1e3).getTimezoneOffset()},s=om({},a,i?i.committer:void 0,r,n);if(s.name!==void 0)return s}async function am({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ae({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=ze.from(o).parse().object,am({fs:t,cache:e,gitdir:r,oid:n});if(i!=="commit")throw new Te(n,i,"commit");return{commit:Ne.from(o),oid:n}}async function yt({fs:t,cache:e,gitdir:r,oid:n}){let{commit:i,oid:o}=await am({fs:t,cache:e,gitdir:r,oid:n});return{oid:o,commit:i.parse(),payload:i.withoutSignature()}}var f_="4b825dc642cb6eb9a060e54bf8d69288fbee4904";async function fi({fs:t,cache:e,onSign:r,gitdir:n,message:i,author:o,committer:a,signingKey:s,amend:c=!1,dryRun:l=!1,noUpdateBranch:d=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p}){let m=!1,w=!1;f||(w=!(await t.read(`${n}/HEAD`,{encoding:"utf8"})).startsWith("ref:"),f=await M.resolve({fs:t,gitdir:n,ref:"HEAD",depth:2}));let g,v;try{g=await M.resolve({fs:t,gitdir:n,ref:f}),v=await yt({fs:t,gitdir:n,oid:g,cache:{}})}catch{m=!0}if(c&&m)throw new ci(f);let x=c?await Qt({fs:t,gitdir:n,author:o,commit:v.commit}):await Qt({fs:t,gitdir:n,author:o});if(!x)throw new ke("author");let S=c?await Cr({fs:t,gitdir:n,author:x,committer:a,commit:v.commit}):await Cr({fs:t,gitdir:n,author:x,committer:a});if(!S)throw new ke("committer");return fe.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async function(k){let b=Zp(k.entries).get(".");if(p||(p=await sm({fs:t,gitdir:n,inode:b,dryRun:l})),h?h=await Promise.all(h.map(_=>M.resolve({fs:t,gitdir:n,ref:_}))):c?h=v.commit.parent:h=g?[g]:[],u&&!c&&(m&&p===f_||!m&&p===v.commit.tree))throw new Qn;if(!i)if(c)i=v.commit.message;else throw new Be("message");let E=Ne.from({tree:p,parent:h,author:x,committer:S,message:i});s&&(E=await Ne.sign(E,r,s));let y=await Me({fs:t,gitdir:n,type:"commit",object:E.toObject(),dryRun:l});return!d&&!l&&await M.writeRef({fs:t,gitdir:n,ref:w?"HEAD":f,value:y}),y})}async function sm({fs:t,gitdir:e,inode:r,dryRun:n}){let i=r.children;for(let c of i)c.type==="tree"&&(c.metadata.mode="040000",c.metadata.oid=await sm({fs:t,gitdir:e,inode:c,dryRun:n}));let o=i.map(c=>({mode:c.metadata.mode,path:c.basename,oid:c.metadata.oid,type:c.type})),a=$e.from(o);return await Me({fs:t,gitdir:e,type:"tree",object:a.toObject(),dryRun:n})}async function Oo({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){return(await cm({fs:t,cache:e,gitdir:r,oid:n,filepath:i})).oid}async function cm({fs:t,cache:e,gitdir:r,oid:n,filepath:i}){if(i.startsWith("/"))throw new Yt("leading-slash");if(i.endsWith("/"))throw new Yt("trailing-slash");let o=n,a=await cn({fs:t,cache:e,gitdir:r,oid:n}),s=a.tree;if(i==="")return{mode:"040000",oid:a.oid,path:"",type:"tree"};{let c=i.split("/");return lm({fs:t,cache:e,gitdir:r,tree:s,pathArray:c,oid:o,filepath:i})}}async function lm({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:o,filepath:a}){let s=i.shift();for(let c of n)if(c.path===s){if(i.length===0)return c;{let{type:l,object:d}=await ae({fs:t,cache:e,gitdir:r,oid:c.oid});if(l!=="tree")throw new Te(o,l,"tree",a);return n=$e.from(d),lm({fs:t,cache:e,gitdir:r,tree:n,pathArray:i,oid:o,filepath:a})}}throw new ie(`file or directory found at "${o}:${a}"`)}async function fn({fs:t,cache:e,gitdir:r,oid:n,filepath:i=void 0}){i!==void 0&&(n=await Oo({fs:t,cache:e,gitdir:r,oid:n,filepath:i}));let{tree:o,oid:a}=await cn({fs:t,cache:e,gitdir:r,oid:n});return{oid:a,tree:o.entries()}}async function hi({fs:t,gitdir:e,tree:r}){let n=$e.from(r).toObject();return await Me({fs:t,gitdir:e,type:"tree",object:n,format:"content"})}async function h_({fs:t,cache:e,onSign:r,gitdir:n,ref:i,oid:o,note:a,force:s,author:c,committer:l,signingKey:d}){let u;try{u=await M.resolve({gitdir:n,fs:t,ref:i})}catch(g){if(!(g instanceof ie))throw g}let h=(await fn({fs:t,cache:e,gitdir:n,oid:u||"4b825dc642cb6eb9a060e54bf8d69288fbee4904"})).tree;if(s)h=h.filter(g=>g.path!==o);else for(let g of h)if(g.path===o)throw new it("note",o);typeof a=="string"&&(a=Buffer.from(a,"utf8"));let p=await Me({fs:t,gitdir:n,type:"blob",object:a,format:"content"});h.push({mode:"100644",path:o,oid:p,type:"blob"});let m=await hi({fs:t,gitdir:n,tree:h});return await fi({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tree:m,parent:u&&[u],message:`Note added by 'isomorphic-git addNote'
`,author:c,committer:l,signingKey:d})}async function dm({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),ref:i="refs/notes/commits",oid:o,note:a,force:s,author:c,committer:l,signingKey:d,cache:u={}}){try{T("fs",t),T("gitdir",n),T("oid",o),T("note",a),d&&T("onSign",e);let f=new D(t),h=await Qt({fs:f,gitdir:n,author:c});if(!h)throw new ke("author");let p=await Cr({fs:f,gitdir:n,author:h,committer:l});if(!p)throw new ke("committer");let m=await G({fsp:f,dotgit:n});return await h_({fs:f,cache:u,onSign:e,gitdir:m,ref:i,oid:o,note:a,force:s,author:h,committer:p,signingKey:d})}catch(f){throw f.caller="git.addNote",f}}async function um({fs:t,gitdir:e,remote:r,url:n,force:i}){if(!rn(r,!0))throw new Ge(r,br.default.clean(r));let o=await de.get({fs:t,gitdir:e});if(!i&&(await o.getSubsections("remote")).includes(r)&&n!==await o.get(`remote.${r}.url`))throw new it("remote",r);await o.set(`remote.${r}.url`,n),await o.set(`remote.${r}.fetch`,`+refs/heads/*:refs/remotes/${r}/*`),await de.save({fs:t,gitdir:e,config:o})}async function Bo({fs:t,dir:e,gitdir:r=O(e,".git"),remote:n,url:i,force:o=!1}){try{T("fs",t),T("gitdir",r),T("remote",n),T("url",i);let a=new D(t),s=await G({fsp:a,dotgit:r});return await um({fs:a,gitdir:s,remote:n,url:i,force:o})}catch(a){throw a.caller="git.addRemote",a}}async function p_({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tagger:o,message:a=i,gpgsig:s,object:c,signingKey:l,force:d=!1}){if(i=i.startsWith("refs/tags/")?i:`refs/tags/${i}`,!d&&await M.exists({fs:t,gitdir:n,ref:i}))throw new it("tag",i);let u=await M.resolve({fs:t,gitdir:n,ref:c||"HEAD"}),{type:f}=await ae({fs:t,cache:e,gitdir:n,oid:u}),h=ze.from({object:u,type:f,tag:i.replace("refs/tags/",""),tagger:o,message:a,gpgsig:s});l&&(h=await ze.sign(h,r,l));let p=await Me({fs:t,gitdir:n,type:"tag",object:h.toObject()});await M.writeRef({fs:t,gitdir:n,ref:i,value:p})}async function $o({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),ref:i,tagger:o,message:a=i,gpgsig:s,object:c,signingKey:l,force:d=!1,cache:u={}}){try{T("fs",t),T("gitdir",n),T("ref",i),l&&T("onSign",e);let f=new D(t),h=await G({fsp:f,dotgit:n}),p=await Qt({fs:f,gitdir:h,author:o});if(!p)throw new ke("tagger");return await p_({fs:f,cache:u,onSign:e,gitdir:h,ref:i,tagger:p,message:a,gpgsig:s,object:c,signingKey:l,force:d})}catch(f){throw f.caller="git.annotatedTag",f}}async function m_({fs:t,gitdir:e,ref:r,object:n,checkout:i=!1,force:o=!1}){if(!rn(r,!0))throw new Ge(r,br.default.clean(r));let a=`refs/heads/${r}`;if(!o&&await M.exists({fs:t,gitdir:e,ref:a}))throw new it("branch",r,!1);let s;try{s=await M.resolve({fs:t,gitdir:e,ref:n||"HEAD"})}catch{}s&&await M.writeRef({fs:t,gitdir:e,ref:a,value:s}),i&&await M.writeSymbolicRef({fs:t,gitdir:e,ref:"HEAD",value:a})}async function pi({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,object:i,checkout:o=!1,force:a=!1}){try{T("fs",t),T("gitdir",r),T("ref",n);let s=new D(t),c=await G({fsp:s,dotgit:r});return await m_({fs:s,gitdir:c,ref:n,object:i,checkout:o,force:a})}catch(s){throw s.caller="git.branch",s}}async function di(t,e,r){let n=r.split("/");n.pop();let i=e;for(let o of n){if(o===""||o===".")continue;i=`${i}/${o}`;let a=await t.lstat(i);if(a&&a.isSymbolicLink())throw new vr(r)}}var fm=(t,e)=>{if(t==="."||e==null||e.length===0||e===".")return!0;let r=e.endsWith("/")?e.slice(0,-1):e;return r==="."?!0:r.length>=t.length?r===t||r.startsWith(`${t}/`):t.startsWith(`${r}/`)};async function Nc({fs:t,cache:e,onProgress:r,onPostCheckout:n,dir:i,gitdir:o,remote:a,ref:s,filepaths:c,noCheckout:l,noUpdateHead:d,dryRun:u,force:f,track:h=!0,restoreFromIndex:p=!1,nonBlocking:m=!1,batchSize:w=100}){let g;if(n)try{g=await M.resolve({fs:t,gitdir:o,ref:"HEAD"})}catch{g="0000000000000000000000000000000000000000"}let v;try{v=await M.resolve({fs:t,gitdir:o,ref:s})}catch(x){if(s==="HEAD")throw x;let S=`${a}/${s}`;if(v=await M.resolve({fs:t,gitdir:o,ref:S}),h){let k=await de.get({fs:t,gitdir:o});await k.set(`branch.${s}.remote`,a),await k.set(`branch.${s}.merge`,`refs/heads/${s}`),await de.save({fs:t,gitdir:o,config:k})}await M.writeRef({fs:t,gitdir:o,ref:`refs/heads/${s}`,value:v})}if(!l){let x;try{x=await g_({fs:t,cache:e,onProgress:r,dir:i,gitdir:o,ref:s,force:f,filepaths:c,restoreFromIndex:p})}catch(E){throw E instanceof ie&&E.data.what===v?new Jn(s,v):E}let S=x.filter(([E])=>E==="conflict").map(([E,y])=>y);if(S.length>0)throw new Kn(S);let k=x.filter(([E])=>E==="error").map(([E,y])=>y);if(k.length>0)throw new W(k.join(", "));if(u){n&&await n({previousHead:g,newHead:v,type:c!=null&&c.length>0?"file":"branch"});return}let I=0,b=x.length;if(await fe.acquire({fs:t,gitdir:o,cache:e},async function(E){await Promise.all(x.filter(([y])=>y==="delete"||y==="delete-index").map(async function([y,_]){let C=`${i}/${_}`;y==="delete"&&await t.rm(C),E.delete({filepath:_}),r&&await r({phase:"Updating workdir",loaded:++I,total:b})}))}),await fe.acquire({fs:t,gitdir:o,cache:e},async function(E){for(let[y,_]of x)if(y==="rmdir"||y==="rmdir-index"){let C=`${i}/${_}`;try{y==="rmdir"&&await t.rmdir(C),E.delete({filepath:_}),r&&await r({phase:"Updating workdir",loaded:++I,total:b})}catch(A){if(A.code==="ENOTEMPTY")console.log(`Did not delete ${_} because directory is not empty`);else throw A}}}),await Promise.all(x.filter(([E])=>E==="mkdir"||E==="mkdir-index").map(async function([E,y]){let _=`${i}/${y}`;await di(t,i,y),await t.mkdir(_),r&&await r({phase:"Updating workdir",loaded:++I,total:b})})),m){let E=x.filter(([_])=>_==="create"||_==="create-index"||_==="update"||_==="mkdir-index"),y=await Ap("Update Working Dir",E.map(([_,C,A,P,B])=>()=>y_({fs:t,cache:e,gitdir:o,dir:i},[_,C,A,P,B])),r,w);await fe.acquire({fs:t,gitdir:o,cache:e,allowUnmerged:!0},async function(_){await Ap("Update Index",y.map(([C,A,P])=>()=>w_({index:_,fullpath:C,oid:A,stats:P})),r,w)})}else await fe.acquire({fs:t,gitdir:o,cache:e,allowUnmerged:!0},async function(E){var C;let y=await Promise.allSettled(x.filter(([A])=>A==="create"||A==="create-index"||A==="update"||A==="mkdir-index").map(async function([A,P,B,F,q]){let z=`${i}/${P}`;if(A!=="create-index"&&A!=="mkdir-index"){await di(t,i,P);let{object:Se}=await ae({fs:t,cache:e,gitdir:o,oid:B});if(q&&await t.rm(z),F===33188)await t.write(z,Se);else if(F===33261)await t.write(z,Se,{mode:511});else if(F===40960)await t.writelink(z,Se);else throw new W(`Invalid mode 0o${F.toString(8)} detected in blob ${B}`)}let j=await t.lstat(z);F===33261&&(j.mode=493),A==="mkdir-index"&&(j.mode=57344),E.insert({filepath:P,stats:j,oid:B}),r&&await r({phase:"Updating workdir",loaded:++I,total:b})})),_=[];for(let A of y)A.status==="rejected"&&(_.push(A.reason),console.error("[isomorphic-git checkout] task rejected:",((C=A.reason)==null?void 0:C.stack)??A.reason));if(_.length>0)throw new Er(_)});n&&await n({previousHead:g,newHead:v,type:c!=null&&c.length>0?"file":"branch"})}if(!d){let x=await M.expand({fs:t,gitdir:o,ref:s});x.startsWith("refs/heads")?await M.writeSymbolicRef({fs:t,gitdir:o,ref:"HEAD",value:x}):await M.writeRef({fs:t,gitdir:o,ref:"HEAD",value:v})}}async function g_({fs:t,cache:e,onProgress:r,dir:n,gitdir:i,ref:o,force:a,filepaths:s,restoreFromIndex:c}){let l=0;return Ot({fs:t,cache:e,dir:n,gitdir:i,trees:[c?Zt():ve({ref:o}),un(),Zt()],map:async function(d,[u,f,h]){if(d===".")return;if(s&&!s.some(m=>fm(d,m)))return null;switch(r&&await r({phase:"Analyzing workdir",loaded:++l}),[!!h,!!u,!!f].map(Number).join("")){case"000":return;case"001":return!c&&a&&s&&s.includes(d)?["delete",d]:void 0;case"010":switch(await u.type()){case"tree":return["mkdir",d];case"blob":return["create",d,await u.oid(),await u.mode()];case"commit":return["mkdir-index",d,await u.oid(),await u.mode()];default:return["error",`new entry Unhandled type ${await u.type()}`]}case"011":switch(`${await u.type()}-${await f.type()}`){case"tree-tree":return;case"tree-blob":case"blob-tree":return["conflict",d];case"blob-blob":return await u.oid()!==await f.oid()?a?["update",d,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",d]:await u.mode()!==await f.mode()?a?["update",d,await u.oid(),await u.mode(),!0]:["conflict",d]:["create-index",d,await u.oid(),await u.mode()];case"commit-tree":return;case"commit-blob":return["conflict",d];default:return["error",`new entry Unhandled type ${u.type}`]}case"100":return["delete-index",d];case"101":switch(await h.type()){case"tree":return["rmdir-index",d];case"blob":return await h.oid()!==await f.oid()?a?["delete",d]:["conflict",d]:["delete",d];case"commit":return["rmdir-index",d];default:return["error",`delete entry Unhandled type ${await h.type()}`]}case"110":case"111":switch(`${await h.type()}-${await u.type()}`){case"tree-tree":return;case"blob-blob":{if(await h.oid()===await u.oid()&&await h.mode()===await u.mode()&&!a)return;if(f){if(await f.oid()!==await h.oid()&&await f.oid()!==await u.oid())return a?["update",d,await u.oid(),await u.mode(),await u.mode()!==await f.mode()]:["conflict",d]}else if(a)return["update",d,await u.oid(),await u.mode(),await u.mode()!==await h.mode()];return await u.mode()!==await h.mode()?["update",d,await u.oid(),await u.mode(),!0]:await u.oid()!==await h.oid()?["update",d,await u.oid(),await u.mode(),!1]:void 0}case"tree-blob":return["update-dir-to-blob",d,await u.oid()];case"blob-tree":return["update-blob-to-tree",d];case"commit-commit":return["mkdir-index",d,await u.oid(),await u.mode()];default:return["error",`update entry Unhandled type ${await h.type()}-${await u.type()}`]}}},reduce:async function(d,u){return u=em(u),d?d&&d[0]==="rmdir"?(u.push(d),u):(u.unshift(d),u):u}})}async function w_({index:t,fullpath:e,stats:r,oid:n}){try{t.insert({filepath:e,stats:r,oid:n})}catch(i){console.warn(`Error inserting ${e} into index:`,i)}}async function y_({fs:t,cache:e,gitdir:r,dir:n},[i,o,a,s,c]){let l=`${n}/${o}`;if(i!=="create-index"&&i!=="mkdir-index"){await di(t,n,o);let{object:u}=await ae({fs:t,cache:e,gitdir:r,oid:a});if(c&&await t.rm(l),s===33188)await t.write(l,u);else if(s===33261)await t.write(l,u,{mode:511});else if(s===40960)await t.writelink(l,u);else throw new W(`Invalid mode 0o${s.toString(8)} detected in blob ${a}`)}let d=await t.lstat(l);return s===33261&&(d.mode=493),i==="mkdir-index"&&(d.mode=57344),[o,a,d]}async function Ap(t,e,r,n){let i=[],o=[];for(let a=0;a<e.length;a+=n){let s=e.slice(a,a+n).map(l=>l());(await Promise.allSettled(s)).forEach(l=>{var d;l.status==="fulfilled"?i.push(l.value):(o.push(l.reason),console.error(`[isomorphic-git ${t}] task rejected:`,((d=l.reason)==null?void 0:d.stack)??l.reason))}),r&&await r({phase:"Updating workdir",loaded:a+s.length,total:e.length})}if(o.length>0)throw new Er(o);return i}async function vt({fs:t,onProgress:e,onPostCheckout:r,dir:n,gitdir:i=O(n,".git"),remote:o="origin",ref:a,filepaths:s,noCheckout:c=!1,noUpdateHead:l=a===void 0,dryRun:d=!1,force:u=!1,track:f=!0,cache:h={},nonBlocking:p=!1,batchSize:m=100}){try{T("fs",t),T("dir",n),T("gitdir",i);let w=a||"HEAD",g=a===void 0&&s!=null&&s.length>0,v=new D(t),x=await G({fsp:v,dotgit:i});return await Nc({fs:v,cache:h,onProgress:e,onPostCheckout:r,dir:n,gitdir:x,remote:o,ref:w,filepaths:s,noCheckout:c,noUpdateHead:l,dryRun:d,force:u,track:f,restoreFromIndex:g,nonBlocking:p,batchSize:m})}catch(w){throw w.caller="git.checkout",w}}var gc=/^.*(\r?\n|$)/gm;function b_({branches:t,contents:e}){let r=t[1],n=t[2],i=e[0],o=e[1],a=e[2],s=o.match(gc),c=i.match(gc),l=a.match(gc),d=(0,jp.default)(s,c,l),u=7,f="",h=!0;for(let p of d)p.ok&&(f+=p.ok.join("")),p.conflict&&(h=!1,f+=`${"<".repeat(u)} ${r}
`,f+=p.conflict.a.join(""),f+=`${"=".repeat(u)}
`,f+=p.conflict.b.join(""),f+=`${">".repeat(u)} ${n}
`);return{cleanMerge:h,mergedText:f}}async function hm({fs:t,cache:e,dir:r,gitdir:n=O(r,".git"),index:i,ourOid:o,baseOid:a,theirOid:s,ourName:c="ours",baseName:l="base",theirName:d="theirs",dryRun:u=!1,abortOnConflict:f=!0,mergeDriver:h}){let p=ve({ref:o}),m=ve({ref:a}),w=ve({ref:s}),g=[],v=[],x=[],S=[],k=await Ot({fs:t,cache:e,dir:r,gitdir:n,trees:[p,m,w],map:async function(I,[b,E,y]){let _=bo(I),C=await ko(b,E),A=await ko(y,E);switch(`${C}-${A}`){case"false-false":return{mode:await E.mode(),path:_,oid:await E.oid(),type:await E.type()};case"false-true":return!y&&await b.type()==="tree"?{mode:await b.mode(),path:_,oid:await b.oid(),type:await b.type()}:y?{mode:await y.mode(),path:_,oid:await y.oid(),type:await y.type()}:void 0;case"true-false":return!b&&await y.type()==="tree"?{mode:await y.mode(),path:_,oid:await y.oid(),type:await y.type()}:b?{mode:await b.mode(),path:_,oid:await b.oid(),type:await b.type()}:void 0;case"true-true":{if(b&&y&&await b.type()==="tree"&&await y.type()==="tree")return{mode:await b.mode(),path:_,oid:await b.oid(),type:"tree"};if(b&&y&&await b.type()==="blob"&&await y.type()==="blob")return v_({fs:t,gitdir:n,path:_,ours:b,base:E,theirs:y,ourName:c,baseName:l,theirName:d,mergeDriver:h}).then(async P=>{if(P.cleanMerge)f||i.insert({filepath:I,oid:P.mergeResult.oid,stage:0});else if(g.push(I),v.push(I),!f){let B="";E&&await E.type()==="blob"&&(B=await E.oid());let F=await b.oid(),q=await y.oid();i.delete({filepath:I}),B&&i.insert({filepath:I,oid:B,stage:1}),i.insert({filepath:I,oid:F,stage:2}),i.insert({filepath:I,oid:q,stage:3})}return P.mergeResult});if(E&&!b&&y&&await E.type()==="blob"&&await y.type()==="blob"){if(g.push(I),x.push(I),!f){let P=await E.oid(),B=await y.oid();i.delete({filepath:I}),i.insert({filepath:I,oid:P,stage:1}),i.insert({filepath:I,oid:B,stage:3})}return{mode:await y.mode(),oid:await y.oid(),type:"blob",path:_}}if(E&&b&&!y&&await E.type()==="blob"&&await b.type()==="blob"){if(g.push(I),S.push(I),!f){let P=await E.oid(),B=await b.oid();i.delete({filepath:I}),i.insert({filepath:I,oid:P,stage:1}),i.insert({filepath:I,oid:B,stage:2})}return{mode:await b.mode(),oid:await b.oid(),type:"blob",path:_}}if(E&&!b&&!y&&(await E.type()==="blob"||await E.type()==="tree"))return;throw new on}}},reduce:g.length!==0&&(!r||f)?void 0:async(I,b)=>{let E=b.filter(Boolean);if(I&&!(I&&I.type==="tree"&&E.length===0&&I.path!==".")){if(E.length>0||I.path==="."&&E.length===0){let _=new $e(E).toObject(),C=await Me({fs:t,gitdir:n,type:"tree",object:_,dryRun:u});I.oid=C}return I}}});return g.length!==0?(r&&!f&&await Ot({fs:t,cache:e,dir:r,gitdir:n,trees:[ve({ref:k.oid})],map:async function(I,[b]){let E=`${r}/${I}`;if(await b.type()==="blob"){let y=await b.mode(),_=await b.content();await t.write(E,_,{mode:y})}return!0}}),new _r(g,v,x,S)):k.oid}async function v_({fs:t,gitdir:e,path:r,ours:n,base:i,theirs:o,ourName:a,theirName:s,baseName:c,dryRun:l,mergeDriver:d=b_}){let u="blob",f="100755",h="",p="";i&&await i.type()==="blob"&&(f=await i.mode(),h=await i.oid(),p=Buffer.from(await i.content()).toString("utf8"));let m=f===await n.mode()?await o.mode():await n.mode();if(await n.oid()===await o.oid())return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};if(await n.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await o.oid(),type:u}};if(await o.oid()===h)return{cleanMerge:!0,mergeResult:{mode:m,path:r,oid:await n.oid(),type:u}};let w=Buffer.from(await n.content()).toString("utf8"),g=Buffer.from(await o.content()).toString("utf8"),{mergedText:v,cleanMerge:x}=await d({branches:[c,a,s],contents:[p,w,g],path:r}),S=await Me({fs:t,gitdir:e,type:"blob",object:Buffer.from(v,"utf8"),dryRun:l});return{cleanMerge:x,mergeResult:{mode:m,path:r,oid:S,type:u}}}var x_={stage:Zt,workdir:un};async function __(t,e,r,n,i=null){let o=O(r,n),a=await t.lstat(o);if(!a)throw new ie(o);if(a.isDirectory())throw new W(`${o}: file expected, but found directory`);let s=i?await Xp({fs:t,gitdir:e,oid:i}):void 0,c=s?i:void 0;return s||await be(o,async()=>{let l=a.isSymbolicLink()?await t.readlink(o).then(im):await t.read(o);if(l===null)throw new ie(o);c=await Me({fs:t,gitdir:e,type:"blob",object:l})}),c}async function E_({fs:t,dir:e,gitdir:r,entries:n}){async function i(o){if(o.type==="tree"){if(!o.oid){let a=await Promise.all(o.children.map(i));o.oid=await hi({fs:t,gitdir:r,tree:a}),o.mode=16384}}else o.type==="blob"&&(o.oid=await __(t,r,e,o.path,o.oid),o.mode=33188);return o.path=o.path.split("/").pop(),o}return Promise.all(n.map(i))}async function Ip({fs:t,dir:e,gitdir:r,treePair:n}){let i=n[1]==="stage",o=n.map(h=>typeof h=="string"?x_[h]():h),a=[],d=await Ot({fs:t,cache:{},dir:e,gitdir:r,trees:o,map:async(h,[p,m])=>{if(!(h==="."||await Jt.isIgnored({fs:t,dir:e,gitdir:r,filepath:h}))&&m)return(!p||await p.oid()!==await m.oid()&&await m.oid()!==void 0)&&a.push([p,m]),{mode:await m.mode(),path:h,oid:await m.oid(),type:await m.type()}},reduce:async(h,p)=>(p=p.filter(Boolean),h?(h.children=p,h):p.length>0?p:void 0),iterate:async(h,p)=>{let m=[];for(let w of p){let[g,v]=w;i?v&&(await t.exists(`${e}/${v.toString()}`)?m.push(w):a.push([null,v])):g&&(v?m.push(w):a.push([g,null]))}return m.length?Promise.all(m.map(h)):[]}});if(a.length===0||d.length===0)return null;let f=(await E_({fs:t,dir:e,gitdir:r,entries:d})).filter(Boolean).map(h=>({mode:h.mode,path:h.path,oid:h.oid,type:h.type}));return hi({fs:t,gitdir:r,tree:f})}async function pm({fs:t,dir:e,gitdir:r,stashCommit:n,parentCommit:i,wasStaged:o}){let a=[],s=[],c=await Ot({fs:t,cache:{},dir:e,gitdir:r,trees:[ve({ref:i}),ve({ref:n})],map:async(l,[d,u])=>{if(l==="."||await Jt.isIgnored({fs:t,dir:e,gitdir:r,filepath:l}))return;let f=u?await u.type():await d.type();if(f!=="tree"&&f!=="blob")return;if(!u&&d){let p=f==="tree"?"rmdir":"rm";return f==="tree"&&a.push(l),f==="blob"&&o&&s.push({filepath:l,oid:await d.oid()}),{method:p,filepath:l}}let h=await u.oid();if(!d||await d.oid()!==h)return f==="tree"?{method:"mkdir",filepath:l}:(o&&s.push({filepath:l,oid:h,stats:await t.lstat(O(e,l))}),{method:"write",filepath:l,oid:h})}});await be(r,async()=>{for(let l of c){let d=O(e,l.filepath);switch(l.method){case"rmdir":await t.rmdir(d);break;case"mkdir":await di(t,e,l.filepath),await t.mkdir(d);break;case"rm":await t.rm(d);break;case"write":if(!a.some(u=>d.startsWith(u))){await di(t,e,l.filepath);let{object:u}=await ae({fs:t,cache:{},gitdir:r,oid:l.oid});await t.exists(d)&&await t.rm(d),await t.write(d,u)}break}}}),await fe.acquire({fs:t,gitdir:r,cache:{}},async l=>{s.forEach(({filepath:d,stats:u,oid:f})=>{l.insert({filepath:d,stats:u,oid:f})})})}async function Rp({fs:t,cache:e,dir:r,gitdir:n,oid:i,dryRun:o=!1,noUpdateBranch:a=!1,abortOnConflict:s=!0,committer:c,mergeDriver:l}){let{commit:d,oid:u}=await yt({fs:t,cache:e,gitdir:n,oid:i});if(d.parent.length>1)throw new Xn(u,d.parent.length);if(d.parent.length===0)throw new Yn(u);let f=await M.resolve({fs:t,gitdir:n,ref:"HEAD"}),{commit:h}=await yt({fs:t,cache:e,gitdir:n,oid:f}),p=d.parent[0],{commit:m}=await yt({fs:t,cache:e,gitdir:n,oid:p}),w=await fe.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async v=>hm({fs:t,cache:e,dir:r,gitdir:n,index:v,ourOid:h.tree,baseOid:m.tree,theirOid:d.tree,ourName:"HEAD",baseName:`parent of ${u.slice(0,7)}`,theirName:u.slice(0,7),dryRun:o,abortOnConflict:s,mergeDriver:l}));if(w instanceof _r)throw w;let g=await fi({fs:t,cache:e,gitdir:n,message:d.message,tree:w,parent:[f],author:d.author,committer:c,dryRun:o,noUpdateBranch:a});return r&&!o&&!a&&await pm({fs:t,dir:r,gitdir:n,stashCommit:g,parentCommit:f,wasStaged:!0}),g}async function mm({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,cache:i={},committer:o,dryRun:a=!1,noUpdateBranch:s=!1,abortOnConflict:c=!0,mergeDriver:l}){try{T("fs",t),T("gitdir",r),T("oid",n);let d=new D(t),u=await G({fsp:d,dotgit:r}),{commit:f}=await yt({fs:d,cache:i,gitdir:u,oid:n});if(f.parent&&f.parent.length>1)return await Rp({fs:d,cache:i,dir:e,gitdir:u,oid:n,dryRun:a,noUpdateBranch:s,abortOnConflict:c,committer:void 0,mergeDriver:l});let h=await Cr({fs:d,gitdir:u,committer:o});if(!h)throw new ke("committer");return await Rp({fs:d,cache:i,dir:e,gitdir:u,oid:n,dryRun:a,noUpdateBranch:s,abortOnConflict:c,committer:h,mergeDriver:l})}catch(d){throw d.caller="git.cherryPick",d}}var k_=/^refs\/(heads\/|tags\/|remotes\/)?(.*)/;function yr(t){let e=k_.exec(t);return e?e[1]==="remotes/"&&t.endsWith("/HEAD")?e[2].slice(0,-5):e[2]:t}async function tr({fs:t,gitdir:e,fullname:r=!1,test:n=!1}){let i=await M.resolve({fs:t,gitdir:e,ref:"HEAD",depth:2});if(n)try{await M.resolve({fs:t,gitdir:e,ref:i})}catch{return}if(i.startsWith("refs/"))return r?i:yr(i)}function C_(t){return t=t.replace(/^[^/@:]+@([^/@:]+):/,"https://$1/"),t=t.replace(/^ssh:\/\//,"https://"),t}function gm({username:t="",password:e=""}){return`Basic ${Buffer.from(`${t}:${e}`).toString("base64")}`}async function mi(t,e){let r=Yp(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function Co(t){let e=0,r=[];await mi(t,o=>{r.push(o),e+=o.byteLength});let n=new Uint8Array(e),i=0;for(let o of r)n.set(o,i),i+=o.byteLength;return n}var Pp=/^(https?:\/\/)([^/?#]+)@/i;function Op(t){let e=t.match(Pp);return e==null?{url:t,auth:{}}:{url:t.replace(Pp,"$1"),auth:S_(t,e[2])}}function S_(t,e){let r=T_(t),n=e.indexOf(":")!==-1;if(r!==null)return{username:Bp(r.username),password:n?Bp(r.password):void 0};let i=e.indexOf(":");return{username:n?e.slice(0,i):e,password:n?e.slice(i+1):void 0}}function T_(t){if(typeof URL!="function")return null;try{return new URL(t)}catch{return null}}function Bp(t){try{return decodeURIComponent(t)}catch{return t}}function Oc(t,e){let r=e.toString(16);return"0".repeat(t-r.length)+r}var le=class{static flush(){return Buffer.from("0000","utf8")}static delim(){return Buffer.from("0001","utf8")}static encode(e){typeof e=="string"&&(e=Buffer.from(e));let r=e.length+4,n=Oc(4,r);return Buffer.concat([Buffer.from(n,"utf8"),e])}static streamReader(e){let r=new _o(e);return async function(){try{let i=await r.read(4);if(i==null)return!0;if(i=parseInt(i.toString("utf8"),16),i===0||i===1)return null;let o=await r.read(i-4);return o??!0}catch(i){return e.error=i,!0}}}};async function $p(t){let e={},r;for(;r=await t(),r!==!0;){if(r===null)continue;r=r.toString("utf8").replace(/\n$/,"");let n=r.indexOf("=");if(n>-1){let i=r.slice(0,n),o=r.slice(n+1);e[i]=o}else e[r]=!0}return{protocolVersion:2,capabilities2:e}}async function Np(t,{service:e}){let r=new Set,n=new Map,i=new Map,o=le.streamReader(t),a=await o();for(;a===null;)a=await o();if(a===!0)throw new ei;if(a.includes("version 2"))return $p(o);if(a.toString("utf8").replace(/\n$/,"")!==`# service=${e}`)throw new kr(`# service=${e}\\n`,a.toString("utf8"));let s=await o();for(;s===null;)s=await o();if(s===!0)return{capabilities:r,refs:n,symrefs:i};if(s=s.toString("utf8"),s.includes("version 2"))return $p(o);let[c,l]=wc(s,"\0","\\x00");if(l.split(" ").map(d=>r.add(d)),c!=="0000000000000000000000000000000000000000 capabilities^{}"){let[d,u]=wc(c," "," ");for(n.set(u,d);;){let f=await o();if(f===!0)break;if(f!==null){let[h,p]=wc(f.toString("utf8")," "," ");n.set(p,h)}}}for(let d of r)if(d.startsWith("symref=")){let u=d.match(/symref=([^:]+):(.*)/);u.length===3&&i.set(u[1],u[2])}return{protocolVersion:1,capabilities:r,refs:n,symrefs:i}}function wc(t,e,r){let n=t.trim().split(e);if(n.length!==2)throw new kr(`Two strings separated by '${r}'`,t.toString("utf8"));return n}var Mp=(t,e)=>t.endsWith("?")?`${t}${e}`:`${t}/${e.replace(/^https?:\/\//,"")}`,Fp=(t,e)=>{(e.username||e.password)&&(t.Authorization=gm(e)),e.headers&&Object.assign(t,e.headers)},yc=async t=>{try{let e=Buffer.from(await Co(t.body)),r=e.toString("utf8");return{preview:r.length<256?r:r.slice(0,256)+"...",response:r,data:e}}catch{return{}}},ln=class{static async capabilities(){return["discover","connect"]}static async discover({http:e,onProgress:r,onAuth:n,onAuthSuccess:i,onAuthFailure:o,corsProxy:a,service:s,url:c,headers:l,signal:d,protocolVersion:u}){let{url:f,auth:h}=Op(c),p=a?Mp(a,f):f;(h.username||h.password)&&(l.Authorization=gm(h)),u===2&&(l["Git-Protocol"]="version=2");let m,w,g=!1;do if(m=await e.request({onProgress:r,method:"GET",url:`${p}/info/refs?service=${s}`,headers:l,signal:d}),w=!1,m.statusCode===401||m.statusCode===203){let v=g?o:n;if(v){if(h=await v(f,{...h,headers:{...l}}),h&&h.cancel)throw new sn;h&&(Fp(l,h),g=!0,w=!0)}}else m.statusCode===200&&g&&i&&await i(f,h);while(w);if(m.statusCode!==200){let{response:v}=await yc(m);throw new nn(m.statusCode,m.statusMessage,v)}if(m.headers["content-type"]===`application/x-${s}-advertisement`){let v=await Np(m.body,{service:s});return v.auth=h,v}else{let{preview:v,response:x,data:S}=await yc(m);try{let k=await Np([S],{service:s});return k.auth=h,k}catch{throw new ii(v,x)}}}static async connect({http:e,onProgress:r,corsProxy:n,service:i,url:o,auth:a,body:s,headers:c,signal:l}){let d=Op(o);d&&(o=d.url),n&&(o=Mp(n,o)),c["content-type"]=`application/x-${i}-request`,c.accept=`application/x-${i}-result`,Fp(c,a);let u=await e.request({onProgress:r,method:"POST",url:`${o}/${i}`,body:s,headers:c,signal:l});if(u.statusCode!==200){let{response:f}=yc(u);throw new nn(u.statusCode,u.statusMessage,f)}return u}},dn=class{static getRemoteHelperFor({url:e}){let r=new Map;r.set("http",ln),r.set("https",ln);let n=I_({url:e});if(!n)throw new ai(e);if(r.has(n.transport))return r.get(n.transport);throw new oi(e,n.transport,n.transport==="ssh"?C_(e):void 0)}},A_=/^[^/@:]+@[^/@:]+:/;function I_({url:t}){if(A_.test(t))return{transport:"ssh",address:t};let e=t.match(/(\w+)(:\/\/|::)(.*)/);if(e!==null){if(e[2]==="://")return{transport:e[1],address:e[0]};if(e[2]==="::")return{transport:e[1],address:e[3]}}}var er=class{static async read({fs:e,gitdir:r}){let n=O(r,"shallow"),i=new Set;return await be(n,async function(){let o=await e.read(n,{encoding:"utf8"});if(o===null||o.trim()==="")return i;o.trim().split(`
`).map(a=>i.add(a))}),i}static async write({fs:e,gitdir:r,oids:n}){let i=O(r,"shallow");if(n.size>0){let o=[...n].join(`
`)+`
`;await be(i,async function(){await e.write(i,o,{encoding:"utf8"})})}else await be(i,async function(){await e.rm(i)})}};async function R_({fs:t,gitdir:e,oid:r}){let n=`objects/${r.slice(0,2)}/${r.slice(2)}`;return t.exists(`${e}/${n}`)}async function P_({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i}){let o=await t.readdir(O(r,"objects/pack"));o=o.filter(a=>a.endsWith(".idx"));for(let a of o){let s=`${r}/objects/pack/${a}`,c=await $c({fs:t,cache:e,filename:s,getExternalRefDelta:i});if(c.error)throw new W(c.error);if(c.offsets.has(n))return!0}return!1}async function Lp({fs:t,cache:e,gitdir:r,oid:n,format:i="content"}){let o=s=>ae({fs:t,cache:e,gitdir:r,oid:s}),a=await R_({fs:t,gitdir:r,oid:n});return a||(a=await P_({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:o})),a}function So({config:t,onAuth:e}){return e&&(async(r,n)=>{let i=n.username||await t.get(`credential.${r}.username`);return e(r,i?{...n,username:i}:n)})}function O_(t){let i="5041434b"+"00000002"+"00000000";return t.slice(0,12).toString("hex")===i}function wm(t,e){let r=t.map(n=>n.split("=",1)[0]);return e.filter(n=>{let i=n.split("=",1)[0];return r.includes(i)})}var No={name:"isomorphic-git",version:"1.42.2",agent:"git/isomorphic-git@1.42.2"},en=class{constructor(){this._queue=[]}write(e){if(this._ended)throw Error("You cannot write to a FIFO that has already been ended!");if(this._waiting){let r=this._waiting;this._waiting=null,r({value:e})}else this._queue.push(e)}end(){if(this._ended=!0,this._waiting){let e=this._waiting;this._waiting=null,e({done:!0})}}destroy(e){this.error=e,this.end()}async next(){if(this._queue.length>0)return{value:this._queue.shift()};if(this._ended)return{done:!0};if(this._waiting)throw Error("You cannot call read until the previous call to read has returned!");return new Promise(e=>{this._waiting=e})}};function B_(t){let e=t.indexOf("\r"),r=t.indexOf(`
`);return e===-1&&r===-1?-1:e===-1?r+1:r===-1?e+1:r===e+1?r+1:Math.min(e,r)+1}function ym(t){let e=new en,r="";return(async()=>(await mi(t,n=>{for(n=n.toString("utf8"),r+=n;;){let i=B_(r);if(i===-1||i===r.length&&r[i-1]==="\r")break;e.write(r.slice(0,i)),r=r.slice(i)}}),r.length>0&&e.write(r),e.end()))(),e}var To=class{static demux(e){let r=le.streamReader(e),n=new en,i=new en,o=new en,a=async function(){let s=await r();if(s===null)return a();if(s===!0){n.end(),o.end(),e.error?i.destroy(e.error):i.end();return}switch(s[0]){case 1:{i.write(s.slice(1));break}case 2:{o.write(s.slice(1));break}case 3:{let c=s.slice(1);o.write(c),n.end(),o.end(),i.destroy(new Error(c.toString("utf8")));return}default:n.write(s)}a()};return a(),{packetlines:n,packfile:i,progress:o}}};async function $_(t){let{packetlines:e,packfile:r,progress:n}=To.demux(t),i=[],o=[],a=[],s=!1,c=!1;return new Promise((l,d)=>{mi(e,u=>{let f=u.toString("utf8").trim();if(f.startsWith("shallow")){let h=f.slice(-41).trim();h.length!==40&&d(new Kt(h)),i.push(h)}else if(f.startsWith("unshallow")){let h=f.slice(-41).trim();h.length!==40&&d(new Kt(h)),o.push(h)}else if(f.startsWith("ACK")){let[,h,p]=f.split(" ");a.push({oid:h,status:p}),p||(c=!0)}else f.startsWith("NAK")?(s=!0,c=!0):(c=!0,s=!0);c&&(t.error?d(t.error):l({shallows:i,unshallows:o,acks:a,nak:s,packfile:r,progress:n}))}).finally(()=>{c||(t.error?d(t.error):l({shallows:i,unshallows:o,acks:a,nak:s,packfile:r,progress:n}))})})}function N_({capabilities:t=[],wants:e=[],haves:r=[],shallows:n=[],depth:i=null,since:o=null,exclude:a=[]}){let s=[];e=[...new Set(e)];let c=` ${t.join(" ")}`;for(let l of e)s.push(le.encode(`want ${l}${c}
`)),c="";for(let l of n)s.push(le.encode(`shallow ${l}
`));i!==null&&s.push(le.encode(`deepen ${i}
`)),o!==null&&s.push(le.encode(`deepen-since ${Math.floor(o.valueOf()/1e3)}
`));for(let l of a)s.push(le.encode(`deepen-not ${l}
`));s.push(le.flush());for(let l of r)s.push(le.encode(`have ${l}
`));return s.push(le.encode(`done
`)),s}async function Mc({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:c,ref:l,remoteRef:d,remote:u,url:f,corsProxy:h,depth:p=null,since:m=null,exclude:w=[],relative:g=!1,tags:v=!1,singleBranch:x=!1,headers:S={},prune:k=!1,pruneTags:I=!1}){let b=l||await tr({fs:t,gitdir:c,test:!0}),E=await de.get({fs:t,gitdir:c}),y=u||b&&await E.get(`branch.${b}.remote`)||"origin",_=f||await E.get(`remote.${y}.url`);if(typeof _>"u")throw new Be("remote OR url");let C=d||b&&await E.get(`branch.${b}.merge`)||l||"HEAD";h===void 0&&(h=await E.get("http.corsProxy"));let A=dn.getRemoteHelperFor({url:_}),P=await A.discover({http:r,onAuth:So({config:E,onAuth:o}),onAuthSuccess:a,onAuthFailure:So({config:E,onAuth:s}),corsProxy:h,service:"git-upload-pack",url:_,headers:S,protocolVersion:1}),B=P.auth,F=P.refs;if(F.size===0)return{defaultBranch:null,fetchHead:null,fetchHeadDescription:null};if(p!==null&&!P.capabilities.has("shallow"))throw new Vt("shallow","depth");if(m!==null&&!P.capabilities.has("deepen-since"))throw new Vt("deepen-since","since");if(w.length>0&&!P.capabilities.has("deepen-not"))throw new Vt("deepen-not","exclude");if(g===!0&&!P.capabilities.has("deepen-relative"))throw new Vt("deepen-relative","relative");let{oid:q,fullref:z}=M.resolveAgainstMap({ref:C,map:F});for(let J of F.keys())J===z||J==="HEAD"||J.startsWith("refs/heads/")||v&&J.startsWith("refs/tags/")||F.delete(J);let j=wm([...P.capabilities],["multi_ack_detailed","no-done","side-band-64k","ofs-delta",`agent=${No.agent}`]);g&&j.push("deepen-relative");let Se=x?[q]:F.values(),L=x?[b]:await M.listRefs({fs:t,gitdir:c,filepath:"refs"}),$=[];for(let J of L)try{J=await M.expand({fs:t,gitdir:c,ref:J});let he=await M.resolve({fs:t,gitdir:c,ref:J});await Lp({fs:t,cache:e,gitdir:c,oid:he})&&$.push(he)}catch{}$=[...new Set($)];let H=await er.read({fs:t,gitdir:c}),U=P.capabilities.has("shallow")?[...H]:[],V=N_({capabilities:j,wants:Se,haves:$,shallows:U,depth:p,since:m,exclude:w}),te=Buffer.from(await Co(V)),He=await A.connect({http:r,onProgress:n,corsProxy:h,service:"git-upload-pack",url:_,auth:B,body:[te],headers:S}),re=await $_(He.body);He.headers&&(re.headers=He.headers);for(let J of re.shallows)if(!H.has(J))try{let{object:he}=await ae({fs:t,cache:e,gitdir:c,oid:J}),Ae=new Ne(he),ge=await Promise.all(Ae.headers().parent.map(yn=>Lp({fs:t,cache:e,gitdir:c,oid:yn})));ge.length===0||ge.every(yn=>yn)||H.add(J)}catch{H.add(J)}for(let J of re.unshallows)H.delete(J);if(await er.write({fs:t,gitdir:c,oids:H}),x){let J=new Map([[z,q]]),he=new Map,Ae=10,ge=z;for(;Ae--;){let La=P.symrefs.get(ge);if(La===void 0)break;he.set(ge,La),ge=La}let Fa=F.get(ge);Fa&&J.set(ge,Fa);let{pruned:yn}=await M.updateRemoteRefs({fs:t,gitdir:c,remote:y,refs:J,symrefs:he,tags:v,prune:k});k&&(re.pruned=yn)}else{let{pruned:J}=await M.updateRemoteRefs({fs:t,gitdir:c,remote:y,refs:F,symrefs:P.symrefs,tags:v,prune:k,pruneTags:I});k&&(re.pruned=J)}if(re.HEAD=P.symrefs.get("HEAD"),re.HEAD===void 0){let{oid:J}=M.resolveAgainstMap({ref:"HEAD",map:F});for(let[he,Ae]of F.entries())if(he!=="HEAD"&&Ae===J){re.HEAD=he;break}}let Ar=z.startsWith("refs/tags")?"tag":"branch";if(re.FETCH_HEAD={oid:q,description:`${Ar} '${yr(z)}' of ${_}`},n||i){let J=ym(re.progress);mi(J,async he=>{if(i&&await i(he),n){let Ae=he.match(/([^:]*).*\((\d+?)\/(\d+?)\)/);Ae&&await n({phase:Ae[1].trim(),loaded:parseInt(Ae[2],10),total:parseInt(Ae[3],10)})}})}let Ht=Buffer.from(await Co(re.packfile));if(He.body.error)throw He.body.error;let kt=Ht.slice(-20).toString("hex"),Je={defaultBranch:re.HEAD,fetchHead:re.FETCH_HEAD.oid,fetchHeadDescription:re.FETCH_HEAD.description};if(re.headers&&(Je.headers=re.headers),k&&(Je.pruned=re.pruned),kt!==""&&!O_(Ht)){Je.packfile=`objects/pack/pack-${kt}.pack`;let J=O(c,Je.packfile);await t.write(J,Ht);let he=ge=>ae({fs:t,cache:e,gitdir:c,oid:ge}),Ae=await Vn.fromPack({pack:Ht,getExternalRefDelta:he,onProgress:n});await t.write(J.replace(/\.pack$/,".idx"),await Ae.toBuffer())}return Je}async function bm({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:O(r,".git"),defaultBranch:i="master"}){if(await t.exists(n+"/config"))return;let o=["hooks","info","objects/info","objects/pack","refs/heads","refs/tags"];o=o.map(a=>n+"/"+a);for(let a of o)await t.mkdir(a);await t.write(n+"/config",`[core]
	repositoryformatversion = 0
	filemode = false
	bare = ${e}
`+(e?"":`	logallrefupdates = true
`)+`	symlinks = false
	ignorecase = true
`),await t.write(n+"/HEAD",`ref: refs/heads/${i}
`)}async function M_({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,onPostCheckout:c,dir:l,gitdir:d,url:u,corsProxy:f,ref:h,remote:p,depth:m,since:w,exclude:g,relative:v,singleBranch:x,noCheckout:S,noTags:k,headers:I,nonBlocking:b,batchSize:E=100}){try{if(await bm({fs:t,gitdir:d}),await um({fs:t,gitdir:d,remote:p,url:u,force:!1}),f){let C=await de.get({fs:t,gitdir:d});await C.set("http.corsProxy",f),await de.save({fs:t,gitdir:d,config:C})}let{defaultBranch:y,fetchHead:_}=await Mc({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:d,ref:h,remote:p,corsProxy:f,depth:m,since:w,exclude:g,relative:v,singleBranch:x,headers:I,tags:!k});if(_===null)return;h=h||y,h=h.replace("refs/heads/",""),await Nc({fs:t,cache:e,onProgress:n,onPostCheckout:c,dir:l,gitdir:d,ref:h,remote:p,noCheckout:S,nonBlocking:b,batchSize:E})}catch(y){throw await t.rmdir(d,{recursive:!0,maxRetries:10}).catch(()=>{}),y}}async function vm({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPostCheckout:s,dir:c,gitdir:l=O(c,".git"),url:d,corsProxy:u=void 0,ref:f=void 0,remote:h="origin",depth:p=void 0,since:m=void 0,exclude:w=[],relative:g=!1,singleBranch:v=!1,noCheckout:x=!1,noTags:S=!1,headers:k={},cache:I={},nonBlocking:b=!1,batchSize:E=100}){try{T("fs",t),T("http",e),T("gitdir",l),x||T("dir",c),T("url",d);let y=new D(t),_=await G({fsp:y,dotgit:l});return await M_({fs:y,cache:I,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPostCheckout:s,dir:c,gitdir:_,url:d,corsProxy:u,ref:f,remote:h,depth:p,since:m,exclude:w,relative:g,singleBranch:v,noCheckout:x,noTags:S,headers:k,nonBlocking:b,batchSize:E})}catch(y){throw y.caller="git.clone",y}}async function gi({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),message:i,author:o,committer:a,signingKey:s,amend:c=!1,dryRun:l=!1,noUpdateBranch:d=!1,disallowEmpty:u=!1,ref:f,parent:h,tree:p,cache:m={}}){try{T("fs",t),c||T("message",i),s&&T("onSign",e);let w=new D(t),g=await G({fsp:w,dotgit:n});return await fi({fs:w,cache:m,onSign:e,gitdir:g,message:i,author:o,committer:a,signingKey:s,amend:c,dryRun:l,noUpdateBranch:d,disallowEmpty:u,ref:f,parent:h,tree:p})}catch(w){throw w.caller="git.commit",w}}async function Mo({fs:t,dir:e,gitdir:r=O(e,".git"),fullname:n=!1,test:i=!1}){try{T("fs",t),T("gitdir",r);let o=new D(t),a=await G({fsp:o,dotgit:r});return await tr({fs:o,gitdir:a,fullname:n,test:i})}catch(o){throw o.caller="git.currentBranch",o}}async function F_({fs:t,gitdir:e,ref:r}){if(r=r.startsWith("refs/heads/")?r:`refs/heads/${r}`,!await M.exists({fs:t,gitdir:e,ref:r}))throw new ie(r);let i=await M.expand({fs:t,gitdir:e,ref:r}),o=await tr({fs:t,gitdir:e,fullname:!0});if(i===o){let c=await M.resolve({fs:t,gitdir:e,ref:i});await M.writeRef({fs:t,gitdir:e,ref:"HEAD",value:c})}await M.deleteRef({fs:t,gitdir:e,ref:i});let a=yr(r),s=await de.get({fs:t,gitdir:e});await s.deleteSection("branch",a),await de.save({fs:t,gitdir:e,config:s})}async function wi({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n}){try{T("fs",t),T("ref",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await F_({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteBranch",i}}async function Fo({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n}){try{T("fs",t),T("ref",n);let i=new D(t),o=await G({fsp:i,dotgit:r});await M.deleteRef({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteRef",i}}async function L_({fs:t,gitdir:e,remote:r}){let n=await de.get({fs:t,gitdir:e});await n.deleteSection("remote",r),await de.save({fs:t,gitdir:e,config:n})}async function Lo({fs:t,dir:e,gitdir:r=O(e,".git"),remote:n}){try{T("fs",t),T("remote",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await L_({fs:i,gitdir:o,remote:n})}catch(i){throw i.caller="git.deleteRemote",i}}async function H_({fs:t,gitdir:e,ref:r}){r=r.startsWith("refs/tags/")?r:`refs/tags/${r}`,await M.deleteRef({fs:t,gitdir:e,ref:r})}async function xm({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n}){try{T("fs",t),T("ref",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await H_({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.deleteTag",i}}async function D_({fs:t,gitdir:e,oid:r}){let n=r.slice(0,2);return(await t.readdir(`${e}/objects/${n}`)).map(o=>`${n}${o}`).filter(o=>o.startsWith(r))}async function U_({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i}){let o=[],a=await t.readdir(O(r,"objects/pack"));a=a.filter(s=>s.endsWith(".idx"));for(let s of a){let c=`${r}/objects/pack/${s}`,l=await $c({fs:t,cache:e,filename:c,getExternalRefDelta:i});if(l.error)throw new W(l.error);for(let d of l.offsets.keys())d.startsWith(n)&&o.push(d)}return o}async function G_({fs:t,cache:e,gitdir:r,oid:n}){let i=s=>ae({fs:t,cache:e,gitdir:r,oid:s}),o=await D_({fs:t,gitdir:r,oid:n}),a=await U_({fs:t,cache:e,gitdir:r,oid:n,getExternalRefDelta:i});for(let s of a)o.indexOf(s)===-1&&o.push(s);if(o.length===1)return o[0];throw o.length>1?new Zn("oids",n,o):new ie(`an object matching "${n}"`)}async function _m({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,cache:i={}}){try{T("fs",t),T("gitdir",r),T("oid",n);let o=new D(t),a=await G({fsp:o,dotgit:r});return await G_({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.expandOid",o}}async function Em({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n}){try{T("fs",t),T("gitdir",r),T("ref",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await M.expand({fs:i,gitdir:o,ref:n})}catch(i){throw i.caller="git.expandRef",i}}async function Fc({fs:t,cache:e,gitdir:r,oids:n}){let i={},o=n.length,a=new Set,s=new Map,c=await er.read({fs:t,gitdir:r}),l=async f=>{if(s.has(f))return s.get(f);let{object:h,type:p}=await ae({fs:t,cache:e,gitdir:r,oid:f});if(p!=="commit")throw new Te(f,p,"commit");let m=Ne.from(h),{parent:w}=m.parseHeaders(),g=c.has(f)?[]:w;return s.set(f,g),g},d=n.map((f,h)=>({index:h,oid:f}));for(;d.length;){for(let{oid:h,index:p}of d)await l(h),i[h]||(i[h]=new Set),i[h].add(p),i[h].size===o&&a.add(h);let f=new Map;for(let{oid:h,index:p}of d)if(!a.has(h))for(let m of await l(h))(!i[m]||!i[m].has(p))&&f.set(m+":"+p,{oid:m,index:p});d=Array.from(f.values())}if(a.size<2)return[...a];let u=new Set;for(let f of a){let h=[...await l(f)],p=new Set;for(;h.length;){let m=h.pop();p.has(m)||(p.add(m),a.has(m)?u.add(m):h.push(...await l(m)))}}return[...a].filter(f=>!u.has(f))}async function km({fs:t,cache:e,dir:r,gitdir:n,ours:i,theirs:o,fastForward:a=!0,fastForwardOnly:s=!1,dryRun:c=!1,noUpdateBranch:l=!1,abortOnConflict:d=!0,message:u,author:f,committer:h,signingKey:p,onSign:m,mergeDriver:w,allowUnrelatedHistories:g=!1}){i===void 0&&(i=await tr({fs:t,gitdir:n,fullname:!0})),i=await M.expand({fs:t,gitdir:n,ref:i}),o=await M.expand({fs:t,gitdir:n,ref:o});let v=await M.resolve({fs:t,gitdir:n,ref:i}),x=await M.resolve({fs:t,gitdir:n,ref:o}),S=await Fc({fs:t,cache:e,gitdir:n,oids:[v,x]});if(S.length!==1)if(S.length===0&&g)S.push("4b825dc642cb6eb9a060e54bf8d69288fbee4904");else throw new on;let k=S[0];if(k===x)return{oid:v,alreadyMerged:!0};if(a&&k===v)return!c&&!l&&await M.writeRef({fs:t,gitdir:n,ref:i,value:x}),{oid:x,fastForward:!0};{if(s)throw new ti;let I=await fe.acquire({fs:t,gitdir:n,cache:e,allowUnmerged:!1},async E=>hm({fs:t,cache:e,dir:r,gitdir:n,index:E,ourOid:v,theirOid:x,baseOid:k,ourName:yr(i),baseName:"base",theirName:yr(o),dryRun:c,abortOnConflict:d,mergeDriver:w}));if(I instanceof _r)throw I;return u||(u=`Merge branch '${yr(o)}' into ${yr(i)}`),{oid:await fi({fs:t,cache:e,gitdir:n,message:u,ref:i,tree:I,parent:[v,x],author:f,committer:h,signingKey:p,onSign:m,dryRun:c,noUpdateBranch:l}),tree:I,mergeCommit:!0}}}async function Cm({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,dir:c,gitdir:l,ref:d,url:u,remote:f,remoteRef:h,prune:p,pruneTags:m,fastForward:w,fastForwardOnly:g,corsProxy:v,singleBranch:x,headers:S,author:k,committer:I,signingKey:b}){try{if(!d){let _=await tr({fs:t,gitdir:l});if(!_)throw new Be("ref");d=_}let{fetchHead:E,fetchHeadDescription:y}=await Mc({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,gitdir:l,corsProxy:v,ref:d,url:u,remote:f,remoteRef:h,singleBranch:x,headers:S,prune:p,pruneTags:m});await km({fs:t,cache:e,gitdir:l,ours:d,theirs:E,fastForward:w,fastForwardOnly:g,message:`Merge ${y}`,author:k,committer:I,signingKey:b,dryRun:!1,noUpdateBranch:!1}),await Nc({fs:t,cache:e,onProgress:n,dir:c,gitdir:l,ref:d,remote:f,noCheckout:!1})}catch(E){throw E.caller="git.pull",E}}async function Sm({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:c=O(s,".git"),ref:l,url:d,remote:u,remoteRef:f,corsProxy:h,singleBranch:p,headers:m={},cache:w={}}){try{T("fs",t),T("http",e),T("gitdir",c);let g={name:"",email:"",timestamp:Date.now(),timezoneOffset:0},v=new D(t),x=await G({fsp:v,dotgit:c});return await Cm({fs:v,cache:w,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:x,ref:l,url:d,remote:u,remoteRef:f,fastForwardOnly:!0,corsProxy:h,singleBranch:p,headers:m,author:g,committer:g})}catch(g){throw g.caller="git.fastForward",g}}async function Ho({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:c=O(s,".git"),ref:l,remote:d,remoteRef:u,url:f,corsProxy:h,depth:p=null,since:m=null,exclude:w=[],relative:g=!1,tags:v=!1,singleBranch:x=!1,headers:S={},prune:k=!1,pruneTags:I=!1,cache:b={}}){try{T("fs",t),T("http",e),T("gitdir",c);let E=new D(t),y=await G({fsp:E,dotgit:c});return await Mc({fs:E,cache:b,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,gitdir:y,ref:l,remote:d,remoteRef:u,url:f,corsProxy:h,depth:p,since:m,exclude:w,relative:g,tags:v,singleBranch:x,headers:S,prune:k,pruneTags:I})}catch(E){throw E.caller="git.fetch",E}}async function Tm({fs:t,dir:e,gitdir:r=O(e,".git"),oids:n,cache:i={}}){try{T("fs",t),T("gitdir",r),T("oids",n);let o=new D(t),a=await G({fsp:o,dotgit:r});return await Fc({fs:o,cache:i,gitdir:a,oids:n})}catch(o){throw o.caller="git.findMergeBase",o}}async function Am({fs:t,filepath:e}){if(await t.exists(O(e,".git")))return e;{let r=xr(e);if(r===e)throw new ie(`git root for ${e}`);return Am({fs:t,filepath:r})}}async function Im({fs:t,filepath:e}){try{return T("fs",t),T("filepath",e),await Am({fs:new D(t),filepath:e})}catch(r){throw r.caller="git.findRoot",r}}async function Ke({fs:t,dir:e,gitdir:r=O(e,".git"),path:n}){try{T("fs",t),T("gitdir",r),T("path",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await li({fs:i,gitdir:o,path:n})}catch(i){throw i.caller="git.getConfig",i}}async function z_({fs:t,gitdir:e,path:r}){return(await de.get({fs:t,gitdir:e})).getall(r)}async function Rm({fs:t,dir:e,gitdir:r=O(e,".git"),path:n}){try{T("fs",t),T("gitdir",r),T("path",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await z_({fs:i,gitdir:o,path:n})}catch(i){throw i.caller="git.getConfigAll",i}}function Hp(t,e,r){let n=e.split("/"),i=n.pop();if(i==="__proto__"||n.includes("__proto__"))return;let o=t;for(let a of n)Object.prototype.hasOwnProperty.call(o,a)||(o[a]={}),o=o[a];o[i]=r}async function Pm({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1}){try{T("http",t),T("url",o);let l=await dn.getRemoteHelperFor({url:o}).discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:1}),d={capabilities:[...l.capabilities]};for(let[u,f]of l.refs)Hp(d,u,f);for(let[u,f]of l.symrefs)Hp(d,u,f);return d}catch(c){throw c.caller="git.getRemoteInfo",c}}function Om(t,e,r,n){let i=[];for(let[o,a]of t.refs){if(e&&!o.startsWith(e))continue;if(o.endsWith("^{}")){if(n){let c=o.replace("^{}",""),l=i[i.length-1],d=(l==null?void 0:l.ref)===c?l:i.find(u=>u.ref===c);d!==void 0&&(d.peeled=a)}continue}let s={ref:o,oid:a};r&&t.symrefs.has(o)&&(s.target=t.symrefs.get(o)),i.push(s)}return i}async function Bm({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1,protocolVersion:c=2}){try{T("http",t),T("url",o);let d=await dn.getRemoteHelperFor({url:o}).discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:c});if(d.protocolVersion===2)return{protocolVersion:d.protocolVersion,capabilities:d.capabilities2};let u={};for(let f of d.capabilities){let[h,p]=f.split("=");p?u[h]=p:u[h]=!0}return{protocolVersion:1,capabilities:u,refs:Om(d,void 0,!0,!0)}}catch(l){throw l.caller="git.getRemoteInfo2",l}}async function j_({type:t,object:e,format:r="content",oid:n=void 0}){return r!=="deflated"&&(r!=="wrapped"&&(e=Xt.wrap({type:t,object:e})),n=await bt(e)),{oid:n,object:e}}async function $m({object:t}){try{T("object",t),typeof t=="string"?t=Buffer.from(t,"utf8"):t instanceof Uint8Array||(t=new Uint8Array(t));let e="blob",{oid:r,object:n}=await j_({type:e,format:"content",object:t});return{oid:r,type:e,object:n,format:"wrapped"}}catch(e){throw e.caller="git.hashBlob",e}}async function W_({fs:t,cache:e,onProgress:r,dir:n,gitdir:i,filepath:o}){try{o=O(n,o);let a=await t.read(o),s=l=>ae({fs:t,cache:e,gitdir:i,oid:l}),c=await Vn.fromPack({pack:a,getExternalRefDelta:s,onProgress:r});return await t.write(o.replace(/\.pack$/,".idx"),await c.toBuffer()),{oids:[...c.hashes]}}catch(a){throw a.caller="git.indexPack",a}}async function Nm({fs:t,onProgress:e,dir:r,gitdir:n=O(r,".git"),filepath:i,cache:o={}}){try{T("fs",t),T("dir",r),T("gitdir",r),T("filepath",i);let a=new D(t),s=await G({fsp:a,dotgit:n});return await W_({fs:a,cache:o,onProgress:e,dir:r,gitdir:s,filepath:i})}catch(a){throw a.caller="git.indexPack",a}}async function Do({fs:t,bare:e=!1,dir:r,gitdir:n=e?r:O(r,".git"),defaultBranch:i="master"}){try{T("fs",t),T("gitdir",n),e||T("dir",r);let o=new D(t),a=await G({fsp:o,dotgit:n});return await bm({fs:o,bare:e,dir:r,gitdir:a,defaultBranch:i})}catch(o){throw o.caller="git.init",o}}async function Mm({fs:t,cache:e,gitdir:r,oid:n,ancestor:i,depth:o}){let a=await er.read({fs:t,gitdir:r});if(!n)throw new Be("oid");if(!i)throw new Be("ancestor");if(n===i)return!1;let s=[n],c=new Set,l=0;for(;s.length;){if(l++===o)throw new ni(o);let d=s.shift(),{type:u,object:f}=await ae({fs:t,cache:e,gitdir:r,oid:d});if(u!=="commit")throw new Te(d,u,"commit");let h=Ne.from(f).parse();for(let p of h.parent)if(p===i)return!0;if(!a.has(d))for(let p of h.parent)c.has(p)||(s.push(p),c.add(p))}return!1}async function Fm({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,ancestor:i,depth:o=-1,cache:a={}}){try{T("fs",t),T("gitdir",r),T("oid",n),T("ancestor",i);let s=new D(t),c=await G({fsp:s,dotgit:r});return await Mm({fs:s,cache:a,gitdir:c,oid:n,ancestor:i,depth:o})}catch(s){throw s.caller="git.isDescendent",s}}async function Uo({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n}){try{T("fs",t),T("dir",e),T("gitdir",r),T("filepath",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return Jt.isIgnored({fs:i,dir:e,gitdir:o,filepath:n})}catch(i){throw i.caller="git.isIgnored",i}}async function yi({fs:t,dir:e,gitdir:r=O(e,".git"),remote:n}){try{T("fs",t),T("gitdir",r);let i=new D(t),o=await G({fsp:i,dotgit:r});return M.listBranches({fs:i,gitdir:o,remote:n})}catch(i){throw i.caller="git.listBranches",i}}async function q_({fs:t,gitdir:e,ref:r,cache:n}){if(r){let i=await M.resolve({gitdir:e,fs:t,ref:r}),o=[];return await Lm({fs:t,cache:n,gitdir:e,oid:i,filenames:o,prefix:""}),o}else return fe.acquire({fs:t,gitdir:e,cache:n},async function(i){return i.entries.map(o=>o.path)})}async function Lm({fs:t,cache:e,gitdir:r,oid:n,filenames:i,prefix:o}){let{tree:a}=await fn({fs:t,cache:e,gitdir:r,oid:n});for(let s of a)s.type==="tree"?await Lm({fs:t,cache:e,gitdir:r,oid:s.oid,filenames:i,prefix:O(o,s.path)}):i.push(O(o,s.path))}async function Go({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,cache:i={}}){try{T("fs",t),T("gitdir",r);let o=new D(t),a=await G({fsp:o,dotgit:r});return await q_({fs:o,cache:i,gitdir:a,ref:n})}catch(o){throw o.caller="git.listFiles",o}}async function V_({fs:t,cache:e,gitdir:r,ref:n}){let i;try{i=await M.resolve({gitdir:r,fs:t,ref:n})}catch(s){if(s instanceof ie)return[]}return(await fn({fs:t,cache:e,gitdir:r,oid:i})).tree.map(s=>({target:s.path,note:s.oid}))}async function Hm({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n="refs/notes/commits",cache:i={}}){try{T("fs",t),T("gitdir",r),T("ref",n);let o=new D(t),a=await G({fsp:o,dotgit:r});return await V_({fs:o,cache:i,gitdir:a,ref:n})}catch(o){throw o.caller="git.listNotes",o}}async function Dm({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n}){try{T("fs",t),T("gitdir",r);let i=new D(t),o=await G({fsp:i,dotgit:r});return M.listRefs({fs:i,gitdir:o,filepath:n})}catch(i){throw i.caller="git.listRefs",i}}async function Z_({fs:t,gitdir:e}){let r=await de.get({fs:t,gitdir:e}),n=await r.getSubsections("remote");return Promise.all(n.map(async o=>{let a=await r.get(`remote.${o}.url`);return{remote:o,url:a}}))}async function zo({fs:t,dir:e,gitdir:r=O(e,".git")}){try{T("fs",t),T("gitdir",r);let n=new D(t),i=await G({fsp:n,dotgit:r});return await Z_({fs:n,gitdir:i})}catch(n){throw n.caller="git.listRemotes",n}}async function K_(t){let e=le.streamReader(t),r=[],n;for(;n=await e(),n!==!0;){if(n===null)continue;n=n.toString("utf8").replace(/\n$/,"");let[i,o,...a]=n.split(" "),s={ref:o,oid:i};for(let c of a){let[l,d]=c.split(":");l==="symref-target"?s.target=d:l==="peeled"&&(s.peeled=d)}r.push(s)}return r}async function X_({prefix:t,symrefs:e,peelTags:r}){let n=[];return n.push(le.encode(`command=ls-refs
`)),n.push(le.encode(`agent=${No.agent}
`)),(r||e||t)&&n.push(le.delim()),r&&n.push(le.encode("peel")),e&&n.push(le.encode("symrefs")),t&&n.push(le.encode(`ref-prefix ${t}`)),n.push(le.flush()),n}async function Um({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,url:o,headers:a={},forPush:s=!1,protocolVersion:c=2,prefix:l,symrefs:d,peelTags:u}){try{T("http",t),T("url",o);let f=await ln.discover({http:t,onAuth:e,onAuthSuccess:r,onAuthFailure:n,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,headers:a,protocolVersion:c});if(f.protocolVersion===1)return Om(f,l,d,u);let h=await X_({prefix:l,symrefs:d,peelTags:u}),p=await ln.connect({http:t,auth:f.auth,headers:a,corsProxy:i,service:s?"git-receive-pack":"git-upload-pack",url:o,body:h});return K_(p.body)}catch(f){throw f.caller="git.listServerRefs",f}}async function jo({fs:t,dir:e,gitdir:r=O(e,".git")}){try{T("fs",t),T("gitdir",r);let n=new D(t),i=await G({fsp:n,dotgit:r});return M.listTags({fs:n,gitdir:i})}catch(n){throw n.caller="git.listTags",n}}function Y_(t,e){return t.committer.timestamp-e.committer.timestamp}var J_="e69de29bb2d1d6434b8b29ae775ad8c2e48c5391";async function Dp({fs:t,cache:e,gitdir:r,oid:n,fileId:i}){if(i===J_)return;let o=n,a,s=await cn({fs:t,cache:e,gitdir:r,oid:n}),c=s.tree;return i===s.oid?a=s.path:(a=await Gm({fs:t,cache:e,gitdir:r,tree:c,fileId:i,oid:o}),Array.isArray(a)&&(a.length===0?a=void 0:a.length===1&&(a=a[0]))),a}async function Gm({fs:t,cache:e,gitdir:r,tree:n,fileId:i,oid:o,filepaths:a=[],parentPath:s=""}){let c=n.entries().map(function(l){let d;return l.oid===i?(d=O(s,l.path),a.push(d)):l.type==="tree"&&(d=ae({fs:t,cache:e,gitdir:r,oid:l.oid}).then(function({object:u}){return Gm({fs:t,cache:e,gitdir:r,tree:$e.from(u),fileId:i,oid:o,filepaths:a,parentPath:O(s,l.path)})})),d});return await Promise.all(c),a}async function Q_({fs:t,cache:e,gitdir:r,filepath:n,ref:i,depth:o,since:a,force:s,follow:c,includeChanges:l}){let d=typeof a>"u"?void 0:Math.floor(a.valueOf()/1e3),u=[],f=await er.read({fs:t,gitdir:r}),h=await M.resolve({fs:t,gitdir:r,ref:i}),p=[await yt({fs:t,cache:e,gitdir:r,oid:h})],m,w,g,v;function x(S){v&&n&&u.push(S)}for(;p.length>0;){let S=p.pop();if(d!==void 0&&S.commit.committer.timestamp<=d)break;if(n){let k;try{k=await cm({fs:t,cache:e,gitdir:r,oid:S.commit.tree,filepath:n}),g&&(m!==k.oid||w!==k.mode)&&u.push(g),m=k.oid,w=k.mode,g=S,v=!0}catch(I){if(I instanceof ie){let b=c&&m;if(b&&(b=await Dp({fs:t,cache:e,gitdir:r,oid:S.commit.tree,fileId:m}),b))if(Array.isArray(b)){if(g){let E=await Dp({fs:t,cache:e,gitdir:r,oid:g.commit.tree,fileId:m});if(Array.isArray(E))if(b=b.filter(y=>E.indexOf(y)===-1),b.length===1)b=b[0],n=b,g&&u.push(g);else{b=!1,g&&u.push(g);break}}}else n=b,g&&u.push(g);if(!b){if(v&&m&&(u.push(g),!s))break;if(!s&&!c)throw I}g=S,v=!1}else throw I}}else u.push(S);if(o!==void 0&&u.length===o){x(S);break}if(!f.has(S.oid))for(let k of S.commit.parent){let I=await yt({fs:t,cache:e,gitdir:r,oid:k});p.map(b=>b.oid).includes(I.oid)||p.push(I)}p.length===0&&x(S),p.sort((k,I)=>Y_(k.commit,I.commit))}if(l)for(let S of u)S.commit.changes=await eE({fs:t,cache:e,gitdir:r,commit:S,shallow:f.has(S.oid)});return u}async function eE({fs:t,cache:e,gitdir:r,commit:n,shallow:i}){let o=i||!n.commit.parent[0]?"4b825dc642cb6eb9a060e54bf8d69288fbee4904":n.commit.parent[0];return Ot({fs:t,cache:e,gitdir:r,trees:[ve({ref:n.oid}),ve({ref:o})],map:async(a,[s,c])=>{let[l,d]=await Promise.all([s&&s.type(),c&&c.type()]);if(l==="tree")return d&&d!=="tree"?[null,await c.oid(),a]:void 0;if(d==="tree")return l?[await s.oid(),null,a]:void 0;let[u,f]=await Promise.all([s?s.oid():null,c?c.oid():null]);if(u!==f)return[u,f,a]}})}async function Wo({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,ref:i="HEAD",depth:o,since:a,force:s,follow:c,includeChanges:l=!1,cache:d={}}){try{T("fs",t),T("gitdir",r),T("ref",i);let u=new D(t),f=await G({fsp:u,dotgit:r});return await Q_({fs:u,cache:d,gitdir:f,filepath:n,ref:i,depth:o,since:a,force:s,follow:c,includeChanges:l})}catch(u){throw u.caller="git.log",u}}async function zm({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),ours:i,theirs:o,fastForward:a=!0,fastForwardOnly:s=!1,dryRun:c=!1,noUpdateBranch:l=!1,abortOnConflict:d=!0,message:u,author:f,committer:h,signingKey:p,cache:m={},mergeDriver:w,allowUnrelatedHistories:g=!1}){try{T("fs",t),p&&T("onSign",e);let v=new D(t),x=await G({fsp:v,dotgit:n}),S=await Qt({fs:v,gitdir:x,author:f});if(!S&&(!s||!a))throw new ke("author");let k=await Cr({fs:v,gitdir:x,author:S,committer:h});if(!k&&(!s||!a))throw new ke("committer");return await km({fs:v,cache:m,dir:r,gitdir:x,ours:i,theirs:o,fastForward:a,fastForwardOnly:s,dryRun:c,noUpdateBranch:l,abortOnConflict:d,message:u,author:S,committer:k,signingKey:p,onSign:e,mergeDriver:w,allowUnrelatedHistories:g})}catch(v){throw v.caller="git.merge",v}}var tE={commit:16,tree:32,blob:48,tag:64,ofs_delta:96,ref_delta:112};async function jm({fs:t,cache:e,dir:r,gitdir:n=O(r,".git"),oids:i}){let o=new Bc.default,a=[];function s(d,u){let f=Buffer.from(d,u);a.push(f),o.update(f)}async function c({stype:d,object:u}){let f=tE[d],h=u.length,p=h>15?128:0,m=h&15;h=h>>>4;let w=(p|f|m).toString(16);for(s(w,"hex");p;)p=h>127?128:0,w=p|h&127,s(Oc(2,w),"hex"),h=h>>>7;s(Buffer.from(await nm(u)))}s("PACK"),s("00000002","hex"),s(Oc(8,i.length),"hex");for(let d of i){let{type:u,object:f}=await ae({fs:t,cache:e,gitdir:n,oid:d});await c({write:s,object:f,stype:u})}let l=o.digest();return a.push(l),a}async function rE({fs:t,cache:e,gitdir:r,oids:n,write:i}){let o=await jm({fs:t,cache:e,gitdir:r,oids:n}),a=Buffer.from(await Co(o)),c=`pack-${a.slice(-20).toString("hex")}.pack`;return i?(await t.write(O(r,`objects/pack/${c}`),a),{filename:c}):{filename:c,packfile:new Uint8Array(a)}}async function Wm({fs:t,dir:e,gitdir:r=O(e,".git"),oids:n,write:i=!1,cache:o={}}){try{T("fs",t),T("gitdir",r),T("oids",n);let a=new D(t),s=await G({fsp:a,dotgit:r});return await rE({fs:a,cache:o,gitdir:s,oids:n,write:i})}catch(a){throw a.caller="git.packObjects",a}}async function qo({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:c=O(s,".git"),ref:l,url:d,remote:u,remoteRef:f,prune:h=!1,pruneTags:p=!1,fastForward:m=!0,fastForwardOnly:w=!1,corsProxy:g,singleBranch:v,headers:x={},author:S,committer:k,signingKey:I,cache:b={}}){try{T("fs",t),T("gitdir",c);let E=new D(t),y=await G({fsp:E,dotgit:c}),_=await Qt({fs:E,gitdir:y,author:S});if(!_)throw new ke("author");let C=await Cr({fs:E,gitdir:y,author:_,committer:k});if(!C)throw new ke("committer");return await Cm({fs:E,cache:b,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,dir:s,gitdir:y,ref:l,url:d,remote:u,remoteRef:f,fastForward:m,fastForwardOnly:w,corsProxy:g,singleBranch:v,headers:x,author:_,committer:C,signingKey:I,prune:h,pruneTags:p})}catch(E){throw E.caller="git.pull",E}}async function nE({fs:t,cache:e,dir:r,gitdir:n=O(r,".git"),start:i,finish:o}){let a=await er.read({fs:t,gitdir:n}),s=new Set,c=new Set;for(let u of i)s.add(await M.resolve({fs:t,gitdir:n,ref:u}));for(let u of o)try{let f=await M.resolve({fs:t,gitdir:n,ref:u});c.add(f)}catch{}let l=new Set;async function d(u){l.add(u);let{type:f,object:h}=await ae({fs:t,cache:e,gitdir:n,oid:u});if(f==="tag"){let m=ze.from(h).headers().object;return d(m)}if(f!=="commit")throw new Te(u,f,"commit");if(!a.has(u)){let m=Ne.from(h).headers().parent;for(u of m)!c.has(u)&&!l.has(u)&&await d(u)}}for(let u of s)await d(u);return l}async function bc({fs:t,cache:e,dir:r,gitdir:n=O(r,".git"),oids:i}){let o=new Set;async function a(s){if(o.has(s))return;o.add(s);let{type:c,object:l}=await ae({fs:t,cache:e,gitdir:n,oid:s});if(c==="tag"){let u=ze.from(l).headers().object;await a(u)}else if(c==="commit"){let u=Ne.from(l).headers().tree;await a(u)}else if(c==="tree"){let d=$e.from(l);for(let u of d)u.type==="blob"&&o.add(u.oid),u.type==="tree"&&await a(u.oid)}}for(let s of i)await a(s);return o}async function iE(t){let e={},r="",n=le.streamReader(t),i=await n();for(;i!==!0;)i!==null&&(r+=i.toString("utf8")+`
`),i=await n();let o=r.toString("utf8").split(`
`);if(i=o.shift(),!i.startsWith("unpack "))throw new kr('unpack ok" or "unpack [error message]',i);e.ok=i==="unpack ok",e.ok||(e.error=i.slice(7)),e.refs={};for(let a of o){if(a.trim()==="")continue;let s=a.slice(0,2),c=a.slice(3),l=c.indexOf(" ");l===-1&&(l=c.length);let d=c.slice(0,l),u=c.slice(l+1);e.refs[d]={ok:s==="ok",error:u}}return e}async function oE({capabilities:t=[],triplets:e=[]}){let r=[],n=`\0 ${t.join(" ")}`;for(let i of e)r.push(le.encode(`${i.oldoid} ${i.oid} ${i.fullRef}${n}
`)),n="";return r.push(le.flush()),r}async function aE({fs:t,cache:e,http:r,onProgress:n,onMessage:i,onAuth:o,onAuthSuccess:a,onAuthFailure:s,onPrePush:c,gitdir:l,ref:d,remoteRef:u,remote:f,url:h,force:p=!1,delete:m=!1,corsProxy:w,headers:g={},signal:v}){let x=d||await tr({fs:t,gitdir:l});if(typeof x>"u")throw new Be("ref");let S=await de.get({fs:t,gitdir:l});f=f||await S.get(`branch.${x}.pushRemote`)||await S.get("remote.pushDefault")||await S.get(`branch.${x}.remote`)||"origin";let k=h||await S.get(`remote.${f}.pushurl`)||await S.get(`remote.${f}.url`);if(typeof k>"u")throw new Be("remote OR url");let I=u||await S.get(`branch.${x}.merge`);if(typeof k>"u")throw new Be("remoteRef");w===void 0&&(w=await S.get("http.corsProxy"));let b=await M.expand({fs:t,gitdir:l,ref:x}),E=m?"0000000000000000000000000000000000000000":await M.resolve({fs:t,gitdir:l,ref:b}),y=dn.getRemoteHelperFor({url:k}),_=await y.discover({http:r,onAuth:So({config:S,onAuth:o}),onAuthSuccess:a,onAuthFailure:So({config:S,onAuth:s}),corsProxy:w,service:"git-receive-pack",url:k,headers:g,protocolVersion:1,signal:v}),C=_.auth,A;if(!I)A=b;else try{A=await M.expandAgainstMap({ref:I,map:_.refs})}catch(U){if(U instanceof ie)A=I.startsWith("refs/")?I:`refs/heads/${I}`;else throw U}let P=_.refs.get(A)||"0000000000000000000000000000000000000000";if(c&&!await c({remote:f,url:k,localRef:{ref:m?"(delete)":b,oid:E},remoteRef:{ref:A,oid:P}}))throw new sn;let B=!_.capabilities.has("no-thin"),F=new Set;if(!m){let U=[..._.refs.values()],V=new Set;if(P!=="0000000000000000000000000000000000000000"){let te=[];try{te=await Fc({fs:t,cache:e,gitdir:l,oids:[E,P]})}catch{te=[]}for(let He of te)U.push(He);B&&(V=await bc({fs:t,cache:e,gitdir:l,oids:te}))}if(!U.includes(E)){let te=await nE({fs:t,cache:e,gitdir:l,start:[E],finish:U});F=await bc({fs:t,cache:e,gitdir:l,oids:te})}if(B){try{let te=await M.resolve({fs:t,gitdir:l,ref:`refs/remotes/${f}/HEAD`,depth:2}),{oid:He}=await M.resolveAgainstMap({ref:te.replace(`refs/remotes/${f}/`,""),fullref:te,map:_.refs}),re=[He];for(let Ar of await bc({fs:t,cache:e,gitdir:l,oids:re}))V.add(Ar)}catch{}for(let te of V)F.delete(te)}if(E===P&&(p=!0),!p){if(b.startsWith("refs/tags")&&P!=="0000000000000000000000000000000000000000")throw new an("tag-exists");if(E!=="0000000000000000000000000000000000000000"&&P!=="0000000000000000000000000000000000000000"&&!await Mm({fs:t,cache:e,gitdir:l,oid:E,ancestor:P,depth:-1}))throw new an("not-fast-forward")}}let q=wm([..._.capabilities],["report-status","side-band-64k",`agent=${No.agent}`]),z=await oE({capabilities:q,triplets:[{oldoid:P,oid:E,fullRef:A}]}),j=m?[]:await jm({fs:t,cache:e,gitdir:l,oids:[...F]}),Se=await y.connect({http:r,onProgress:n,corsProxy:w,service:"git-receive-pack",url:k,auth:C,headers:g,body:[...z,...j],signal:v}),{packfile:L,progress:$}=await To.demux(Se.body);if(i){let U=ym($);mi(U,async V=>{await i(V)})}let H=await iE(L);if(Se.headers&&(H.headers=Se.headers),f&&H.ok&&H.refs[A].ok&&!b.startsWith("refs/tags")){let U=`refs/remotes/${f}/${A.replace("refs/heads/","")}`;m?await M.deleteRef({fs:t,gitdir:l,ref:U}):await M.writeRef({fs:t,gitdir:l,ref:U,value:E})}if(H.ok&&Object.values(H.refs).every(U=>U.ok))return H;{let U=Object.entries(H.refs).filter(([V,te])=>!te.ok).map(([V,te])=>`
  - ${V}: ${te.error}`).join("");throw new ri(U,H)}}async function hn({fs:t,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPrePush:s,dir:c,gitdir:l=O(c,".git"),ref:d,remoteRef:u,remote:f="origin",url:h,force:p=!1,delete:m=!1,corsProxy:w,headers:g={},cache:v={},signal:x}){try{T("fs",t),T("http",e),T("gitdir",l);let S=new D(t),k=await G({fsp:S,dotgit:l});return await aE({fs:S,cache:v,http:e,onProgress:r,onMessage:n,onAuth:i,onAuthSuccess:o,onAuthFailure:a,onPrePush:s,gitdir:k,ref:d,remoteRef:u,remote:f,url:h,force:p,delete:m,corsProxy:w,headers:g,signal:x})}catch(S){throw S.caller="git.push",S}}async function qm({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ae({fs:t,cache:e,gitdir:r,oid:n});if(i==="tag")return n=ze.from(o).parse().object,qm({fs:t,cache:e,gitdir:r,oid:n});if(i!=="blob")throw new Te(n,i,"blob");return{oid:n,blob:new Uint8Array(o)}}async function Vm({fs:t,cache:e,gitdir:r,oid:n,filepath:i=void 0}){return i!==void 0&&(n=await Oo({fs:t,cache:e,gitdir:r,oid:n,filepath:i})),await qm({fs:t,cache:e,gitdir:r,oid:n})}async function Vo({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,filepath:i,cache:o={}}){try{T("fs",t),T("gitdir",r),T("oid",n);let a=new D(t),s=await G({fsp:a,dotgit:r});return await Vm({fs:a,cache:o,gitdir:s,oid:n,filepath:i})}catch(a){throw a.caller="git.readBlob",a}}async function xt({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,cache:i={}}){try{T("fs",t),T("gitdir",r),T("oid",n);let o=new D(t),a=await G({fsp:o,dotgit:r});return await yt({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.readCommit",o}}async function sE({fs:t,cache:e,gitdir:r,ref:n="refs/notes/commits",oid:i}){let o=await M.resolve({gitdir:r,fs:t,ref:n}),{blob:a}=await Vm({fs:t,cache:e,gitdir:r,oid:o,filepath:i});return a}async function Zm({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n="refs/notes/commits",oid:i,cache:o={}}){try{T("fs",t),T("gitdir",r),T("ref",n),T("oid",i);let a=new D(t),s=await G({fsp:a,dotgit:r});return await sE({fs:a,cache:o,gitdir:s,ref:n,oid:i})}catch(a){throw a.caller="git.readNote",a}}async function Km({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,format:i="parsed",filepath:o=void 0,encoding:a=void 0,cache:s={}}){try{T("fs",t),T("gitdir",r),T("oid",n);let c=new D(t),l=await G({fsp:c,dotgit:r});o!==void 0&&(n=await Oo({fs:c,cache:s,gitdir:l,oid:n,filepath:o}));let u=await ae({fs:c,cache:s,gitdir:l,oid:n,format:i==="parsed"?"content":i});if(u.oid=n,i==="parsed")switch(u.format="parsed",u.type){case"commit":u.object=Ne.from(u.object).parse();break;case"tree":u.object=$e.from(u.object).entries();break;case"blob":a?u.object=u.object.toString(a):(u.object=new Uint8Array(u.object),u.format="content");break;case"tag":u.object=ze.from(u.object).parse();break;default:throw new Te(u.oid,u.type,"blob|commit|tag|tree")}else(u.format==="deflated"||u.format==="wrapped")&&(u.type=u.format);return u}catch(c){throw c.caller="git.readObject",c}}async function cE({fs:t,cache:e,gitdir:r,oid:n}){let{type:i,object:o}=await ae({fs:t,cache:e,gitdir:r,oid:n,format:"content"});if(i!=="tag")throw new Te(n,i,"tag");let a=ze.from(o);return{oid:n,tag:a.parse(),payload:a.payload()}}async function Zo({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,cache:i={}}){try{T("fs",t),T("gitdir",r),T("oid",n);let o=new D(t),a=await G({fsp:o,dotgit:r});return await cE({fs:o,cache:i,gitdir:a,oid:n})}catch(o){throw o.caller="git.readTag",o}}async function Ko({fs:t,dir:e,gitdir:r=O(e,".git"),oid:n,filepath:i=void 0,cache:o={}}){try{T("fs",t),T("gitdir",r),T("oid",n);let a=new D(t),s=await G({fsp:a,dotgit:r});return await fn({fs:a,cache:o,gitdir:s,oid:n,filepath:i})}catch(a){throw a.caller="git.readTree",a}}async function Xo({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,cache:i={}}){try{T("fs",t),T("gitdir",r),T("filepath",n);let o=new D(t),a=await G({fsp:o,dotgit:r});await fe.acquire({fs:o,gitdir:a,cache:i},async function(s){s.delete({filepath:n})})}catch(o){throw o.caller="git.remove",o}}async function lE({fs:t,cache:e,onSign:r,gitdir:n,ref:i="refs/notes/commits",oid:o,author:a,committer:s,signingKey:c}){let l;try{l=await M.resolve({gitdir:n,fs:t,ref:i})}catch(p){if(!(p instanceof ie))throw p}let u=(await fn({fs:t,cache:e,gitdir:n,oid:l||"4b825dc642cb6eb9a060e54bf8d69288fbee4904"})).tree;u=u.filter(p=>p.path!==o);let f=await hi({fs:t,gitdir:n,tree:u});return await fi({fs:t,cache:e,onSign:r,gitdir:n,ref:i,tree:f,parent:l&&[l],message:`Note removed by 'isomorphic-git removeNote'
`,author:a,committer:s,signingKey:c})}async function Xm({fs:t,onSign:e,dir:r,gitdir:n=O(r,".git"),ref:i="refs/notes/commits",oid:o,author:a,committer:s,signingKey:c,cache:l={}}){try{T("fs",t),T("gitdir",n),T("oid",o);let d=new D(t),u=await G({fsp:d,dotgit:n}),f=await Qt({fs:d,gitdir:u,author:a});if(!f)throw new ke("author");let h=await Cr({fs:d,gitdir:u,author:f,committer:s});if(!h)throw new ke("committer");return await lE({fs:d,cache:l,onSign:e,gitdir:u,ref:i,oid:o,author:f,committer:h,signingKey:c})}catch(d){throw d.caller="git.removeNote",d}}async function dE({fs:t,gitdir:e,oldref:r,ref:n,checkout:i=!1}){if(!rn(n,!0))throw new Ge(n,br.default.clean(n));if(!rn(r,!0))throw new Ge(r,br.default.clean(r));let o=`refs/heads/${r}`,a=`refs/heads/${n}`;if(await M.exists({fs:t,gitdir:e,ref:a}))throw new it("branch",n,!1);let c=await M.resolve({fs:t,gitdir:e,ref:o,depth:1});await M.writeRef({fs:t,gitdir:e,ref:a,value:c}),await M.deleteRef({fs:t,gitdir:e,ref:o});let d=await tr({fs:t,gitdir:e,fullname:!0})===o;(i||d)&&await M.writeSymbolicRef({fs:t,gitdir:e,ref:"HEAD",value:a})}async function Ym({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,oldref:i,checkout:o=!1}){try{T("fs",t),T("gitdir",r),T("ref",n),T("oldref",i);let a=new D(t),s=await G({fsp:a,dotgit:r});return await dE({fs:a,gitdir:s,ref:n,oldref:i,checkout:o})}catch(a){throw a.caller="git.renameBranch",a}}async function Jm({gitdir:t,type:e,object:r}){return bt(Xt.wrap({type:e,object:r}))}async function Yo({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,ref:i,cache:o={}}){try{T("fs",t),T("gitdir",r),T("filepath",n);let a=new D(t),s=await G({fsp:a,dotgit:r}),c,l;try{c=await M.resolve({fs:a,gitdir:s,ref:i||"HEAD"})}catch(f){if(i)throw f}if(c)try{c=await Oo({fs:a,cache:o,gitdir:s,oid:c,filepath:n})}catch{c=null}let d={ctime:new Date(0),mtime:new Date(0),dev:0,ino:0,mode:0,uid:0,gid:0,size:0},u=e&&await a.read(O(e,n));u&&(l=await Jm({gitdir:s,type:"blob",object:u}),c===l&&(d=await a.lstat(O(e,n)))),await fe.acquire({fs:a,gitdir:s,cache:o},async function(f){f.delete({filepath:n}),c&&f.insert({filepath:n,stats:d,oid:c})})}catch(a){throw a.caller="git.reset",a}}async function _t({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,depth:i}){try{T("fs",t),T("gitdir",r),T("ref",n);let o=new D(t),a=await G({fsp:o,dotgit:r});return await M.resolve({fs:o,gitdir:a,ref:n,depth:i})}catch(o){throw o.caller="git.resolveRef",o}}async function rr({fs:t,dir:e,gitdir:r=O(e,".git"),path:n,value:i,append:o=!1}){try{T("fs",t),T("gitdir",r),T("path",n);let a=new D(t),s=await G({fsp:a,dotgit:r}),c=await de.get({fs:a,gitdir:s});o?await c.append(n,i):await c.set(n,i),await de.save({fs:a,gitdir:s,config:c})}catch(a){throw a.caller="git.setConfig",a}}async function Qm({fs:t,gitdir:e,commit:r}){let n=Ne.from(r).toObject();return await Me({fs:t,gitdir:e,type:"commit",object:n,format:"content"})}var Ao=class t{static get timezoneOffsetForRefLogEntry(){let e=new Date().getTimezoneOffset(),r=Math.abs(Math.floor(e/60)),n=Math.abs(e%60).toString().padStart(2,"0");return`${e>0?"-":"+"}${r.toString().padStart(2,"0")}${n}`}static createStashReflogEntry(e,r,n){let i=e.name.replace(/\s/g,""),o="0000000000000000000000000000000000000000",a=Math.floor(Date.now()/1e3),s=t.timezoneOffsetForRefLogEntry;return`${o} ${r} ${i} ${e.email} ${a} ${s}	${n}
`}static getStashReflogEntry(e,r=!1){return e.split(`
`).filter(o=>o).reverse().map((o,a)=>r?`stash@{${a}}: ${o.split("	")[1]}`:o)}},Sr=class t{constructor({fs:e,dir:r,gitdir:n=O(r,".git")}){Object.assign(this,{fs:e,dir:r,gitdir:n,_author:null})}static get refStash(){return"refs/stash"}static get refLogsStash(){return"logs/refs/stash"}get refStashPath(){return O(this.gitdir,t.refStash)}get refLogsStashPath(){return O(this.gitdir,t.refLogsStash)}async getAuthor(){if(!this._author&&(this._author=await Qt({fs:this.fs,gitdir:this.gitdir,author:{}}),!this._author))throw new ke("author");return this._author}async getStashSHA(e,r){return await this.fs.exists(this.refStashPath)?(r||await this.readStashReflogs({parsed:!1}))[e].split(" ")[1]:null}async writeStashCommit({message:e,tree:r,parent:n}){return Qm({fs:this.fs,gitdir:this.gitdir,commit:{message:e,tree:r,parent:n,author:await this.getAuthor(),committer:await this.getAuthor()}})}async readStashCommit(e){let r=await this.readStashReflogs({parsed:!1});if(e!==0&&(e<0||e>r.length-1))throw new Ge(`stash@${e}`,"number that is in range of [0, num of stash pushed]");let n=await this.getStashSHA(e,r);return n?yt({fs:this.fs,cache:{},gitdir:this.gitdir,oid:n}):{}}async writeStashRef(e){return M.writeRef({fs:this.fs,gitdir:this.gitdir,ref:t.refStash,value:e})}async writeStashReflogEntry({stashCommit:e,message:r}){let n=await this.getAuthor(),i=Ao.createStashReflogEntry(n,e,r),o=this.refLogsStashPath;await be(o,async()=>{let a=await this.fs.exists(o)?await this.fs.read(o,"utf8"):"";await this.fs.write(o,a+i,"utf8")})}async readStashReflogs({parsed:e=!1}){if(!await this.fs.exists(this.refLogsStashPath))return[];let r=await this.fs.read(this.refLogsStashPath,"utf8");return Ao.getStashReflogEntry(r,e)}};async function eg({fs:t,dir:e,gitdir:r,message:n=""}){let i=new Sr({fs:t,dir:e,gitdir:r});await i.getAuthor();let o=await tr({fs:t,gitdir:r,fullname:!1}),a=await M.resolve({fs:t,gitdir:r,ref:"HEAD"}),c=(await xt({fs:t,dir:e,gitdir:r,oid:a})).commit.message,l=[a],d=null,u=ve({ref:"HEAD"}),f=await Ip({fs:t,dir:e,gitdir:r,treePair:[ve({ref:"HEAD"}),"stage"]});if(f){let w=await i.writeStashCommit({message:`stash-Index: WIP on ${o} - ${new Date().toISOString()}`,tree:f,parent:l});l.push(w),d=f,u=Zt()}let h=await Ip({fs:t,dir:e,gitdir:r,treePair:[u,"workdir"]});if(h){let w=await i.writeStashCommit({message:`stash-WorkDir: WIP on ${o} - ${new Date().toISOString()}`,tree:h,parent:[l[l.length-1]]});l.push(w),d=h}if(!d||!f&&!h)throw new ie("changes, nothing to stash");let p=(n.trim()||`WIP on ${o}`)+`: ${a.substring(0,7)} ${c}`;return{stashCommit:await i.writeStashCommit({message:p,tree:d,parent:l}),stashMsg:p,branch:o,stashMgr:i}}async function uE({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i,stashMsg:o,branch:a,stashMgr:s}=await eg({fs:t,dir:e,gitdir:r,message:n});return await s.writeStashRef(i),await s.writeStashReflogEntry({stashCommit:i,message:o}),await vt({fs:t,dir:e,gitdir:r,ref:a,track:!1,force:!0}),i}async function fE({fs:t,dir:e,gitdir:r,message:n=""}){let{stashCommit:i}=await eg({fs:t,dir:e,gitdir:r,message:n});return i}async function tg({fs:t,dir:e,gitdir:r,refIdx:n=0}){let o=await new Sr({fs:t,dir:e,gitdir:r}).readStashCommit(n),{parent:a=null}=o.commit?o.commit:{};if(!(!a||!Array.isArray(a)))for(let s=0;s<a.length-1;s++){let l=(await yt({fs:t,cache:{},gitdir:r,oid:a[s+1]})).commit.message.startsWith("stash-Index");await pm({fs:t,dir:e,gitdir:r,stashCommit:a[s+1],parentCommit:a[s],wasStaged:l})}}async function rg({fs:t,dir:e,gitdir:r,refIdx:n=0}){let i=new Sr({fs:t,dir:e,gitdir:r});if(!(await i.readStashCommit(n)).commit)return;let a=i.refStashPath;await be(a,async()=>{await t.exists(a)&&await t.rm(a)});let s=await i.readStashReflogs({parsed:!1});if(!s.length)return;s.splice(n,1);let c=i.refLogsStashPath;await be(c,async()=>{if(s.length){await t.write(c,s.reverse().join(`
`)+`
`,"utf8");let l=s[s.length-1].split(" ")[1];await i.writeStashRef(l)}else await t.rm(c)})}async function hE({fs:t,dir:e,gitdir:r}){return new Sr({fs:t,dir:e,gitdir:r}).readStashReflogs({parsed:!0})}async function pE({fs:t,dir:e,gitdir:r}){let n=new Sr({fs:t,dir:e,gitdir:r}),i=[n.refStashPath,n.refLogsStashPath];await be(i,async()=>{await Promise.all(i.map(async o=>{if(await t.exists(o))return t.rm(o)}))})}async function mE({fs:t,dir:e,gitdir:r,refIdx:n=0}){await tg({fs:t,dir:e,gitdir:r,refIdx:n}),await rg({fs:t,dir:e,gitdir:r,refIdx:n})}async function nr({fs:t,dir:e,gitdir:r=O(e,".git"),op:n="push",message:i="",refIdx:o=0}){T("fs",t),T("dir",e),T("gitdir",r),T("op",n);let a={push:uE,apply:tg,drop:rg,list:hE,clear:pE,pop:mE,create:fE},s=["apply","drop","pop"];try{let c=new D(t),l=await G({fsp:c,dotgit:r});["refs","logs","logs/refs"].map(f=>O(l,f)).forEach(async f=>{await c.exists(f)||await c.mkdir(f)});let u=a[n];if(u){if(s.includes(n)&&o<0)throw new Ge(`stash@${o}`,"number that is in range of [0, num of stash pushed]");return await u({fs:c,dir:e,gitdir:l,message:i,refIdx:o})}throw new Error(`To be implemented: ${n}`)}catch(c){throw c.caller="git.stash",c}}async function ng({fs:t,dir:e,gitdir:r=O(e,".git"),filepath:n,cache:i={},refresh:o=!0}){try{T("fs",t),T("gitdir",r),T("filepath",n);let a=new D(t),s=await G({fsp:a,dotgit:r}),c=await gE({fs:a,cache:i,gitdir:s}),l=await ig({fs:a,cache:i,gitdir:s,tree:c,path:n}),d=await fe.acquire({fs:a,gitdir:s,cache:i},async function(w){for(let g of w)if(g.path===n)return g;return null});if(l===null&&d===null&&await Jt.isIgnored({fs:a,gitdir:s,dir:e,filepath:n}))return"ignored";let u=await a.lstat(O(e,n)),f=l!==null,h=d!==null,p=u!==null,m=async()=>{if(h&&!yo(d,u))return d.oid;{let g=await(await de.get({fs:a,gitdir:s})).get("core.autocrlf"),v=await a.read(O(e,n),{autocrlf:g}),x=await Jm({gitdir:s,type:"blob",object:v});return o&&h&&d.oid===x&&u.size!==-1&&fe.acquire({fs:a,gitdir:s,cache:i},async function(S){S.insert({filepath:n,stats:u,oid:x})}),x}};if(!f&&!p&&!h)return"absent";if(!f&&!p&&h)return"*absent";if(!f&&p&&!h)return"*added";if(!f&&p&&h)return await m()===d.oid?"added":"*added";if(f&&!p&&!h)return"deleted";if(f&&!p&&h)return l===d.oid,"*deleted";if(f&&p&&!h)return await m()===l?"*undeleted":"*undeletemodified";if(f&&p&&h){let w=await m();return w===l?w===d.oid?"unmodified":"*unmodified":w===d.oid?"modified":"*modified"}}catch(a){throw a.caller="git.status",a}}async function ig({fs:t,cache:e,gitdir:r,tree:n,path:i}){typeof i=="string"&&(i=i.split("/"));let o=i.shift();for(let a of n)if(a.path===o){if(i.length===0)return a.oid;let{type:s,object:c}=await ae({fs:t,cache:e,gitdir:r,oid:a.oid});if(s==="tree"){let l=$e.from(c);return ig({fs:t,cache:e,gitdir:r,tree:l,path:i})}if(s==="blob")throw new Te(a.oid,s,"blob",i.join("/"))}return null}async function gE({fs:t,cache:e,gitdir:r}){let n;try{n=await M.resolve({fs:t,gitdir:r,ref:"HEAD"})}catch(o){if(o instanceof ie)return[]}let{tree:i}=await fn({fs:t,cache:e,gitdir:r,oid:n});return i}async function bi({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n="HEAD",filepaths:i=["."],filter:o,cache:a={},ignored:s=!1,refresh:c=!0}){try{T("fs",t),T("gitdir",r),T("ref",n);let l=new D(t),d=await G({fsp:l,dotgit:r});return await Ot({fs:l,cache:a,dir:e,gitdir:d,trees:[ve({ref:n}),un({refresh:c}),Zt()],map:async function(u,[f,h,p]){if(!f&&!p&&h&&!s&&await Jt.isIgnored({fs:l,dir:e,filepath:u})||!i.some(E=>fm(u,E)))return null;if(o&&!o(u))return;let[m,w,g]=await Promise.all([f&&f.type(),h&&h.type(),p&&p.type()]),v=[m,w,g].includes("blob");if((m==="tree"||m==="special")&&!v)return;if(m==="commit")return null;if((w==="tree"||w==="special")&&!v)return;if(g==="commit")return null;if((g==="tree"||g==="special")&&!v)return;let x=m==="blob"?await f.oid():void 0,S=g==="blob"?await p.oid():void 0,k;m!=="blob"&&w==="blob"&&g!=="blob"?k="42":w==="blob"&&(k=await h.oid());let I=[void 0,x,k,S],b=I.map(E=>I.indexOf(E));return b.shift(),[u,...b]}})}catch(l){throw l.caller="git.statusMatrix",l}}async function og({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,object:i,force:o=!1}){try{T("fs",t),T("gitdir",r),T("ref",n);let a=new D(t);if(n===void 0)throw new Be("ref");n=n.startsWith("refs/tags/")?n:`refs/tags/${n}`;let s=await G({fsp:a,dotgit:r}),c=await M.resolve({fs:a,gitdir:s,ref:i||"HEAD"});if(!o&&await M.exists({fs:a,gitdir:s,ref:n}))throw new it("tag",n);await M.writeRef({fs:a,gitdir:s,ref:n,value:c})}catch(a){throw a.caller="git.tag",a}}async function ag({fs:t,dir:e,gitdir:r=O(e,".git"),cache:n={},filepath:i,oid:o,mode:a,add:s,remove:c,force:l}){try{T("fs",t),T("gitdir",r),T("filepath",i);let d=new D(t),u=await G({fsp:d,dotgit:r});if(c)return await fe.acquire({fs:d,gitdir:u,cache:n},async function(h){if(!l){let p=await d.lstat(O(e,i));if(p){if(p.isDirectory())throw new Yt("directory");return}}h.has({filepath:i})&&h.delete({filepath:i})});let f;if(!o){if(f=await d.lstat(O(e,i)),!f)throw new ie(`file at "${i}" on disk and "remove" not set`);if(f.isDirectory())throw new Yt("directory")}return await fe.acquire({fs:d,gitdir:u,cache:n},async function(h){if(!s&&!h.has({filepath:i}))throw new ie(`file at "${i}" in index and "add" not set`);let p;if(o)p={ctime:new Date(0),mtime:new Date(0),dev:0,ino:0,mode:a,uid:0,gid:0,size:0};else{p=f;let m=p.isSymbolicLink()?await d.readlink(O(e,i)):await d.read(O(e,i));o=await Me({fs:d,gitdir:u,type:"blob",format:"content",object:m})}return h.insert({filepath:i,oid:o,stats:p}),o})}catch(d){throw d.caller="git.updateIndex",d}}function sg(){try{return No.version}catch(t){throw t.caller="git.version",t}}async function Jo({fs:t,dir:e,gitdir:r=O(e,".git"),trees:n,map:i,reduce:o,iterate:a,cache:s={}}){try{T("fs",t),T("gitdir",r),T("trees",n);let c=new D(t),l=await G({fsp:c,dotgit:r});return await Ot({fs:c,cache:s,dir:e,gitdir:l,trees:n,map:i,reduce:o,iterate:a})}catch(c){throw c.caller="git.walk",c}}async function cg({fs:t,dir:e,gitdir:r=O(e,".git"),blob:n}){try{T("fs",t),T("gitdir",r),T("blob",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await Me({fs:i,gitdir:o,type:"blob",object:n,format:"content"})}catch(i){throw i.caller="git.writeBlob",i}}async function lg({fs:t,dir:e,gitdir:r=O(e,".git"),commit:n}){try{T("fs",t),T("gitdir",r),T("commit",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await Qm({fs:i,gitdir:o,commit:n})}catch(i){throw i.caller="git.writeCommit",i}}async function dg({fs:t,dir:e,gitdir:r=O(e,".git"),type:n,object:i,format:o="parsed",oid:a,encoding:s=void 0}){try{let c=new D(t),l=await G({fsp:c,dotgit:r});if(o==="parsed"){switch(n){case"commit":i=Ne.from(i).toObject();break;case"tree":i=$e.from(i).toObject();break;case"blob":i=Buffer.from(i,s);break;case"tag":i=ze.from(i).toObject();break;default:throw new Te(a||"",n,"blob|commit|tag|tree")}o="content"}return a=await Me({fs:c,gitdir:l,type:n,object:i,oid:a,format:o}),a}catch(c){throw c.caller="git.writeObject",c}}async function vi({fs:t,dir:e,gitdir:r=O(e,".git"),ref:n,value:i,force:o=!1,symbolic:a=!1}){try{T("fs",t),T("gitdir",r),T("ref",n),T("value",i);let s=new D(t);if(!rn(n,!0))throw new Ge(n,br.default.clean(n));let c=await G({fsp:s,dotgit:r});if(!o&&await M.exists({fs:s,gitdir:c,ref:n}))throw new it("ref",n);a?await M.writeSymbolicRef({fs:s,gitdir:c,ref:n,value:i}):(i=await M.resolve({fs:s,gitdir:c,ref:i}),await M.writeRef({fs:s,gitdir:c,ref:n,value:i}))}catch(s){throw s.caller="git.writeRef",s}}async function wE({fs:t,gitdir:e,tag:r}){let n=ze.from(r).toObject();return await Me({fs:t,gitdir:e,type:"tag",object:n,format:"content"})}async function ug({fs:t,dir:e,gitdir:r=O(e,".git"),tag:n}){try{T("fs",t),T("gitdir",r),T("tag",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await wE({fs:i,gitdir:o,tag:n})}catch(i){throw i.caller="git.writeTag",i}}async function fg({fs:t,dir:e,gitdir:r=O(e,".git"),tree:n}){try{T("fs",t),T("gitdir",r),T("tree",n);let i=new D(t),o=await G({fsp:i,dotgit:r});return await hi({fs:i,gitdir:o,tree:n})}catch(i){throw i.caller="git.writeTree",i}}var yE={Errors:Qp,STAGE:Zt,TREE:ve,WORKDIR:un,add:ui,abortMerge:rm,addNote:dm,addRemote:Bo,annotatedTag:$o,branch:pi,cherryPick:mm,checkout:vt,clone:vm,commit:gi,getConfig:Ke,getConfigAll:Rm,setConfig:rr,currentBranch:Mo,deleteBranch:wi,deleteRef:Fo,deleteRemote:Lo,deleteTag:xm,expandOid:_m,expandRef:Em,fastForward:Sm,fetch:Ho,findMergeBase:Tm,findRoot:Im,getRemoteInfo:Pm,getRemoteInfo2:Bm,hashBlob:$m,indexPack:Nm,init:Do,isDescendent:Fm,isIgnored:Uo,listBranches:yi,listFiles:Go,listNotes:Hm,listRefs:Dm,listRemotes:zo,listServerRefs:Um,listTags:jo,log:Wo,merge:zm,packObjects:Wm,pull:qo,push:hn,readBlob:Vo,readCommit:xt,readNote:Zm,readObject:Km,readTag:Zo,readTree:Ko,remove:Xo,removeNote:Xm,renameBranch:Ym,resetIndex:Yo,updateIndex:ag,resolveRef:_t,status:ng,statusMatrix:bi,tag:og,version:sg,walk:Jo,writeBlob:cg,writeCommit:lg,writeObject:dg,writeRef:vi,writeTag:ug,writeTree:fg,stash:nr},bE=yE;function vE(t){let e=[t];return{next(){return Promise.resolve({done:e.length===0,value:e.pop()})},return(){return e=[],{}},[Symbol.asyncIterator](){return this}}}function xE(t){return t[Symbol.asyncIterator]?t[Symbol.asyncIterator]():t[Symbol.iterator]?t[Symbol.iterator]():t.next?t:vE(t)}async function _E(t,e){let r=xE(t);for(;;){let{value:n,done:i}=await r.next();if(n&&await e(n),i)break}r.return&&r.return()}async function EE(t){let e=0,r=[];await _E(t,o=>{r.push(o),e+=o.byteLength});let n=new Uint8Array(e),i=0;for(let o of r)n.set(o,i),i+=o.byteLength;return n}function kE(t){if(t[Symbol.asyncIterator])return t;let e=t.getReader();return{next(){return e.read()},return(){return e.releaseLock(),{}},[Symbol.asyncIterator](){return this}}}async function CE({onProgress:t,url:e,method:r="GET",headers:n={},fetchOptions:i={},body:o,signal:a}){o&&(o=await EE(o));let s=await fetch(e,{...i,method:r,headers:n,body:o,signal:a??i.signal}),c=s.body&&s.body.getReader?kE(s.body):[new Uint8Array(await s.arrayBuffer())];n={};for(let[l,d]of s.headers.entries())n[l]=d;return{url:s.url,method:s.method,statusCode:s.status,statusMessage:s.statusText,body:c,headers:n}}var SE={request:CE},Lc=SE;function Qo(t){let e=()=>{if(!window.fs)throw new Error("window.fs is not defined");return{fs:window.fs,dir:t.dir}};return{currentBranch:()=>t.currentBranch(),headOid:()=>t.readHeadOid(),getConfig:r=>Ke({...e(),path:r}),resolveRef:r=>_t({...e(),ref:r}),readCommit:async r=>{let{commit:n}=await xt({...e(),oid:r});return{parents:n.parent,timestamp:n.committer.timestamp}}}}async function Hc(t,e){let r=await t(`branch.${e}.remote`),n=await t(`branch.${e}.merge`);if(!r||!n)return null;let i=n.replace(/^refs\/heads\//,"");return r==="."?{name:i,ref:n}:{name:`${r}/${i}`,ref:`refs/remotes/${r}/${i}`}}async function ea(t){let e=await t.currentBranch(),r=await t.headOid();if(e===null)return{label:r.slice(0,7),detached:!0,sync:{kind:"none"}};let n={label:e,detached:!1};if(!r)return{...n,sync:{kind:"none"}};try{return{...n,sync:await TE(t,e,r)}}catch(i){return console.warn("[GitLens] syncState:",i),{...n,sync:null}}}async function TE(t,e,r){let n=await Hc(i=>t.getConfig(i),e);if(!n)return{kind:"publish"};try{let i=await t.resolveRef(n.ref);return await AE(t,r,i)}catch(i){return console.warn("[GitLens] syncState: upstream ileg\xEDvel:",i),{kind:"unknown"}}}async function AE(t,e,r){if(e===r)return{kind:"tracking",ahead:0,behind:0,aheadOids:[],behindOids:[]};let n=new Map,i=new Map,o=new Set;async function a(u,f){let h=n.get(u)??0,p=h|f;p!==h&&(n.set(u,p),i.has(u)||i.set(u,await t.readCommit(u)),o.add(u))}for(await a(e,1),await a(r,2);[...o].some(u=>n.get(u)!==3);){if(i.size>600)return{kind:"unknown"};let u="";for(let f of o)(!u||i.get(f).timestamp>i.get(u).timestamp)&&(u=f);o.delete(u);for(let f of i.get(u).parents)await a(f,n.get(u))}let s=[],c=[];for(let[u,f]of n)f===1?s.push(u):f===2&&c.push(u);let l=s.length,d=c.length;return l>200||d>200?{kind:"unknown"}:{kind:"tracking",ahead:l,behind:d,aheadOids:s,behindOids:c}}function hg(t){let e=new Set;for(let r of String(t??"").split(/[,;\n]/)){let n=r.trim().replace(/^\.\//,"").replace(/\/+$/,"");!n||n===".git"||/[\/\\*?\[\]]/.test(n)||e.add(n)}return[...e]}function pg(t){let e=new Set;for(let r of t){let n=r.split("/")[0];n&&e.add(n)}return[...e]}function mg(t){let e=new Set([...t.indexTop,...t.headTop]),r=new Set(t.excluded),n=t.rootEntries.filter(o=>r.has(o)&&!e.has(o));if(n.length===0)return;let i=new Set([...t.rootEntries,...e]);for(let o of n)i.delete(o);return i.delete(".git"),[...i]}var gg=()=>"";function wg(t){gg=t}var ta="main";function IE(t,e,r){return{staged:r!==0?r!==t:t!==0,unstaged:r===3||r!==2&&e===2||r===t&&e===0}}var $t=class{constructor(e,r){this.warnedAboutMissingProxy=!1;this.dir=e,this.corsProxy=r==null?void 0:r.corsProxy}get fs(){if(!window.fs)throw new Error("window.fs is not defined \u2014 setupGitEnv() must run before any Git operation.");return window.fs}async initRepository(e=ta){await Do({fs:this.fs,dir:this.dir,defaultBranch:e});let r=await yi({fs:this.fs,dir:this.dir});if(r.includes(e)){await vt({fs:this.fs,dir:this.dir,ref:e});return}if(r.length===0){await this.createInitialCommit(e);return}r.includes("master")&&(await pi({fs:this.fs,dir:this.dir,ref:e,checkout:!1,force:!0}),await vt({fs:this.fs,dir:this.dir,ref:e}),await wi({fs:this.fs,dir:this.dir,ref:"master"}))}async createInitialCommit(e=ta){let r=`${this.dir}/.gitkeep`;await this.fs.promises.writeFile(r,""),await ui({fs:this.fs,dir:this.dir,filepath:".gitkeep"}),await gi({fs:this.fs,dir:this.dir,message:" \u{1F680} Initial commit",author:{name:"Git lens Plugin",email:"plugin@acode.app"}})}async isRepo(){try{return await _t({fs:this.fs,dir:this.dir,ref:"HEAD"}),!0}catch{return!1}}async currentBranch(){return await Mo({fs:this.fs,dir:this.dir,fullname:!1})??null}async upstream(){let e=await this.currentBranch();return e===null?null:Hc(r=>Ke({fs:this.fs,dir:this.dir,path:r}),e)}async syncState(){return ea(Qo(this))}async hasUncommittedChanges(){return(await this.status()).some(r=>!r.isIgnored&&(r.staged||r.unstaged))}async readHeadRaw(){try{let e=await this.fs.promises.readFile(`${this.dir}/.git/HEAD`,{encoding:"utf8"});return typeof e=="string"?e.trim():new TextDecoder().decode(e).trim()}catch{return null}}async readHeadOid(){try{return await _t({fs:this.fs,dir:this.dir,ref:"HEAD"})}catch{return""}}async readIndexSignature(){try{let e=await this.fs.promises.readFile(`${this.dir}/.git/index`);return Array.from(e.slice(-20)).join(",")}catch{return""}}async listBranches(){return yi({fs:this.fs,dir:this.dir})}async checkoutBranch(e,r){let n={fs:this.fs,dir:this.dir,ref:e,onProgress:r},i;try{i=await this.diffTrees(e,"HEAD")}catch(a){if(a.code!=="NotFoundError")throw a;await vt(n);return}let o=i.map(a=>a.path);await vt(o.length>0?{...n,filepaths:o}:{...n,noCheckout:!0}),await this.removeEmptyDirs(i.filter(a=>a.status==="deleted").map(a=>a.path))}async fastForward(e){let r=await this.currentBranch();if(r===null)throw new Error("HEAD solto: troque para uma branch.");let n=await this.diffTrees(e,"HEAD");n.length>0&&(await vt({fs:this.fs,dir:this.dir,ref:e,filepaths:n.map(i=>i.path),noUpdateHead:!0}),await this.removeEmptyDirs(n.filter(i=>i.status==="deleted").map(i=>i.path))),await vi({fs:this.fs,dir:this.dir,ref:`refs/heads/${r}`,value:e,force:!0})}async removeEmptyDirs(e){for(let r of e){let n=r.split("/").slice(0,-1);for(;n.length>0;){let i=`${this.dir}/${n.join("/")}`;try{if((await this.fs.promises.readdir(i)).length>0)break;await this.fs.promises.rmdir(i)}catch{}n.pop()}}}async createBranch(e,r=!0){await pi({fs:this.fs,dir:this.dir,ref:e,checkout:r})}async classifyRow(e,r,n,i){if(r===1&&n===1&&i===1)return null;let{staged:o,unstaged:a}=IE(r,n,i),s=await Uo({fs:this.fs,dir:this.dir,filepath:e});return{filepath:e,head:r,workdir:n,stage:i,key:`${r}-${n}-${i}`,staged:s?!1:o,unstaged:s?!1:a,isIgnored:s}}async status(){let e=await this.scanPaths(),r=await bi({fs:this.fs,dir:this.dir,...e?{filepaths:e}:{}}),n=[];for(let[i,o,a,s]of r){let c=await this.classifyRow(i,o,a,s);c&&n.push(c)}return n}async scanPaths(){try{let e=hg(gg());if(e.length===0)return;let r=(await this.fs.promises.readdir(this.dir)).filter(o=>o!==".git");if(!r.some(o=>e.includes(o)))return;let n=pg(await Go({fs:this.fs,dir:this.dir})),i=[];try{let o=await _t({fs:this.fs,dir:this.dir,ref:"HEAD"}),{commit:a}=await xt({fs:this.fs,dir:this.dir,oid:o}),{tree:s}=await Ko({fs:this.fs,dir:this.dir,oid:a.tree});i=s.map(c=>c.path)}catch{}return mg({rootEntries:r,indexTop:n,headTop:i,excluded:e})}catch(e){console.warn("[GitRepo] scanPaths falhou; usando scan completo",e);return}}async statusOne(e){let n=(await bi({fs:this.fs,dir:this.dir,filepaths:[e]}))[0];if(!n)return null;let[,i,o,a]=n;return this.classifyRow(e,i,o,a)}async add(e){await ui({fs:this.fs,dir:this.dir,filepath:e})}async addAll(e){for(let r of e)await this.add(r)}async unstage(e){await Yo({fs:this.fs,dir:this.dir,filepath:e})}async remove(e){await Xo({fs:this.fs,dir:this.dir,filepath:e})}async discardChanges(e,r){r?await this.fs.promises.unlink(`${this.dir}/${e}`):await vt({fs:this.fs,dir:this.dir,ref:"HEAD",filepaths:[e],force:!0})}async commit(e,r){return gi({fs:this.fs,dir:this.dir,message:e,author:r})}async log(e){return(await Wo({fs:this.fs,dir:this.dir,filepath:e==null?void 0:e.filepath,depth:e==null?void 0:e.depth,ref:e==null?void 0:e.ref})).map(n=>({oid:n.oid,message:n.commit.message,author:{name:n.commit.author.name,email:n.commit.author.email,timestamp:n.commit.author.timestamp},parent:n.commit.parent}))}async lastCommitFor(e){let[r]=await this.log({filepath:e,depth:1});return r??null}async getCommit(e){try{let{commit:r}=await xt({fs:this.fs,dir:this.dir,oid:e});return{oid:e,message:r.message,author:{name:r.author.name,email:r.author.email,timestamp:r.author.timestamp},parent:r.parent,tree:r.tree}}catch(r){return console.error(`[GitRepo] getCommit("${e}") failed:`,r),null}}async changedFiles(e){let{commit:r}=await xt({fs:this.fs,dir:this.dir,oid:e});return this.diffTrees(e,r.parent[0])}async diffTrees(e,r){let n=[ve({ref:e})];r&&n.push(ve({ref:r}));let i=[];return await Jo({fs:this.fs,dir:this.dir,trees:n,map:async(o,[a,s])=>{let[c,l]=await Promise.all([a==null?void 0:a.oid(),s==null?void 0:s.oid()]);if(c===l)return null;let[d,u]=await Promise.all([a==null?void 0:a.type(),s==null?void 0:s.type()]),f=d==="blob",h=u==="blob";return o!=="."&&(f||h)&&i.push({path:o,status:h?f?"modified":"deleted":"added"}),!0}}),i.sort((o,a)=>o.path.localeCompare(a.path))}async fileVersions(e,r){let{commit:n}=await xt({fs:this.fs,dir:this.dir,oid:e}),i=async o=>{if(!o)return null;try{return await this.readBlobAt(o,r)}catch(a){if(a.code==="NotFoundError")return null;throw a}};return{before:await i(n.parent[0]),after:await i(e)}}async readBlobAt(e,r){let{blob:n}=await Vo({fs:this.fs,dir:this.dir,oid:e,filepath:r});return n}async listTags(){let e=await jo({fs:this.fs,dir:this.dir});return e.length===0?[]:(await Promise.all(e.map(async n=>{try{let i=await _t({fs:this.fs,dir:this.dir,ref:`refs/tags/${n}`});return{name:n,oid:i}}catch(i){return console.warn(`[GitRepo] failed to resolve tag "${n}":`,i),null}}))).filter(n=>n!==null)}async listTagTargets(){let e=await this.listTags();return Promise.all(e.map(async r=>({name:r.name,oid:await this.peelTag(r.oid)})))}async peelTag(e){try{let{tag:r}=await Zo({fs:this.fs,dir:this.dir,oid:e});return this.peelTag(r.object)}catch{return e}}async createTag(e){let r=e.ref??"HEAD";if(e.annotated){if(!e.message)throw new Error("Annotated tag requires a message.");await $o({fs:this.fs,dir:this.dir,ref:e.name,object:r,message:e.message,tagger:e.tagger});return}let n=await _t({fs:this.fs,dir:this.dir,ref:r});await vi({fs:this.fs,dir:this.dir,ref:`refs/tags/${e.name}`,value:n,force:!1})}async deleteTag(e){await Fo({fs:this.fs,dir:this.dir,ref:`refs/tags/${e}`})}warnIfNoProxy(e){this.corsProxy||this.warnedAboutMissingProxy||(this.warnedAboutMissingProxy=!0,console.warn(`[GitRepo] ${e}() called without corsProxy configured. Against GitHub/GitLab this usually fails with an opaque CORS error. Configure options.corsProxy in the GitRepo constructor (e.g. via settings).`))}async push(e){this.warnIfNoProxy("push"),await hn({fs:this.fs,http:Lc,dir:this.dir,remote:e.remote??"origin",ref:e.ref,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async pull(e){this.warnIfNoProxy("pull"),await qo({fs:this.fs,http:Lc,dir:this.dir,remote:e.remote??"origin",ref:e.ref,author:e.author,corsProxy:this.corsProxy,onAuth:e.credentials?()=>e.credentials:void 0})}async getAuthor(){let e=await Ke({fs:this.fs,dir:this.dir,path:"user.name"}),r=await Ke({fs:this.fs,dir:this.dir,path:"user.email"});return!e||!r?null:{name:e,email:r}}async setAuthor(e){await rr({fs:this.fs,dir:this.dir,path:"user.name",value:e.name}),await rr({fs:this.fs,dir:this.dir,path:"user.email",value:e.email})}async deleteBranch(e){await wi({fs:this.fs,dir:this.dir,ref:e})}async listRemotes(){return zo({fs:this.fs,dir:this.dir})}async addRemote(e,r){await Bo({fs:this.fs,dir:this.dir,remote:e,url:r})}async deleteRemote(e){await Lo({fs:this.fs,dir:this.dir,remote:e})}async listStashes(){let e=await nr({fs:this.fs,dir:this.dir,op:"list"});return(Array.isArray(e)?e:typeof e=="string"?e.split(`
`).filter(n=>n.trim().length>0):[]).map((n,i)=>({index:i,label:n}))}async stashShowFiles(e){return[]}async stashPush(e){await nr({fs:this.fs,dir:this.dir,op:"push",message:e})}async stashApply(e){await nr({fs:this.fs,dir:this.dir,op:"apply",refIdx:e})}async stashPop(e){await nr({fs:this.fs,dir:this.dir,op:"pop",refIdx:e})}async stashDrop(e){await nr({fs:this.fs,dir:this.dir,op:"drop",refIdx:e})}};var ee=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`,yg=ee(`
  <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/>
  <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>
`),pn=ee(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <path d="M6 9v6"/>
  <path d="M18 9a9 9 0 0 1-9 9"/>
  <circle cx="18" cy="6" r="3"/>
`),bg=ee(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="2" y1="12" x2="8" y2="12"/>
  <line x1="16" y1="12" x2="22" y2="12"/>
`),vg=ee(`
  <circle cx="12" cy="12" r="10"/>
  <polyline points="12 6 12 12 16 14"/>
`),xg=ee(`
  <rect x="2" y="4" width="20" height="6" rx="2"/>
  <rect x="2" y="14" width="20" height="6" rx="2"/>
  <line x1="6" y1="7" x2="6.01" y2="7"/>
  <line x1="6" y1="17" x2="6.01" y2="17"/>
`),_g=ee(`
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
`),Dc=ee(`
  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
  <circle cx="12" cy="7" r="4"/>
`),ra=ee(`
  <path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.24H4a1 1 0 0 0-1 1v5.59a2 2 0 0 0 .59 1.41l9.58 9.59a2 2 0 0 0 2.82 0l4.59-4.59a2 2 0 0 0 .01-2.83Z"/>
  <circle cx="7.5" cy="7.5" r="1.5"/>
`),na=ee(`
  <rect x="3" y="4" width="18" height="4" rx="1"/>
  <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/>
  <line x1="10" y1="12" x2="14" y2="12"/>
`),QC=ee(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M6 9v12"/>
  <path d="M18 15V9a9 9 0 0 0-9-9"/>
`),eS=ee(`
  <circle cx="18" cy="18" r="3"/>
  <circle cx="6" cy="6" r="3"/>
  <path d="M13 6h3a2 2 0 0 1 2 2v7"/>
  <line x1="6" y1="9" x2="6" y2="21"/>
`),ia=ee(`
  <path d="M12 5v14M5 12h14"/>
`),Eg=ee(`
  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
`),kg=ee(`
  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
  <polyline points="9 12 11 14 15 10"/>
`),tS=ee(`
  <line x1="12" y1="19" x2="12" y2="5"/>
  <polyline points="5 12 12 5 19 12"/>
`),rS=ee(`
  <line x1="12" y1="5" x2="12" y2="19"/>
  <polyline points="19 12 12 19 5 12"/>
`),nS=ee(`
  <path d="M21.5 2v6h-6"/>
  <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
`),Cg=ee(`
  <circle cx="11" cy="11" r="8"/>
  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
`),iS=ee(`
  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
`),oS=ee(`
  <circle cx="12" cy="12" r="3"/>
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
`),oa=ee(`
  <polyline points="3 6 5 6 21 6"/>
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
`),Sg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',Tg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',xi='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',Ag='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',aS=ee(`
  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
  <polyline points="13 2 13 9 20 9"/>
`),sS=ee(`
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
  <polyline points="14 2 14 8 20 8"/>
  <line x1="12" y1="18" x2="12" y2="12"/>
  <line x1="9" y1="15" x2="15" y2="15"/>
`),Uc=ee(`
  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
`),cS=ee(`
  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
`),_i=ee(`
  <polyline points="9 6 15 12 9 18"/>
`),Gc=ee(`
  <polyline points="6 9 12 15 18 9"/>
`);var lS=ee(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="6" cy="18" r="3"/>
  <circle cx="18" cy="12" r="3"/>
  <path d="M6 9v6"/>
  <path d="M6 12h9"/>
`),dS=ee(`
  <circle cx="12" cy="12" r="4"/>
  <line x1="12" y1="2" x2="12" y2="8"/>
  <line x1="12" y1="16" x2="12" y2="22"/>
`),uS=ee(`
  <circle cx="6" cy="6" r="3"/>
  <circle cx="18" cy="18" r="3"/>
  <path d="M6 9v9"/>
  <path d="M6 12h6a3 3 0 0 1 3 3v3"/>
`),fS=ee(`
  <circle cx="12" cy="12" r="10"/>
  <circle cx="12" cy="12" r="6"/>
  <circle cx="12" cy="12" r="2"/>
`),Ig=ee(`
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
  <path d="M3 3v5h5"/>
  <path d="M12 7v5l4 2"/>
`);var Ei=null;function aa(){Ei==null||Ei.hide(),Ei=null}function mn(t,e){aa();let r=acode.require("contextmenu"),n=t.getBoundingClientRect(),i=e.length*48,o=s=>`${Math.max(0,s)}px`,a=r("",{top:o(Math.min(n.bottom,window.innerHeight-i)),left:o(Math.min(n.left,window.innerWidth-220)),items:e.map((s,c)=>[s.label,String(c)]),onselect(s){var c;aa(),(c=e[Number(s)])==null||c.run()}});Ei=a,a.show()}var Ce=class{constructor(e){this.badgeEl=null;this.menuEl=null;this.isOpen=e.defaultOpen??!0,this.onToggle=e.onToggle,this.highlightOpen=e.highlightOpen??!0,this.element=document.createElement("div"),this.element.className="gl-tile",this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl=document.createElement("button"),this.headerEl.type="button",this.headerEl.className="gl-tile__header",this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.headerEl.setAttribute("aria-controls",`gl-tile-body-${Math.random().toString(36).slice(2,9)}`),this.chevronEl=document.createElement("span"),this.chevronEl.className="gl-tile__chevron",this.chevronEl.innerHTML=this.isOpen?Gc:_i,this.iconEl=document.createElement("span"),this.iconEl.className="gl-tile__icon",e.icon?this.iconEl.innerHTML=e.icon:this.iconEl.style.display="none",e.accentColor&&(this.iconEl.style.color=e.accentColor),this.titleEl=document.createElement("span"),this.titleEl.className="gl-tile__title",this.titleEl.textContent=e.title,this.headerEl.append(this.chevronEl,this.iconEl,this.titleEl),e.badge&&this.setBadge(e.badge),this.headerEl.addEventListener("click",()=>this.toggle()),this.bodyEl=document.createElement("div"),this.bodyEl.className="gl-tile__body",this.bodyEl.id=this.headerEl.getAttribute("aria-controls")??"",this.bodyEl.style.display=this.isOpen?"":"none",this.element.append(this.headerEl,this.bodyEl)}setIcon(e){e?(this.iconEl.innerHTML=e,this.iconEl.style.display=""):(this.iconEl.innerHTML="",this.iconEl.style.display="none")}setAccentColor(e){this.iconEl.style.color=e??""}setBadge(e,r="default"){var n;e?(this.badgeEl||(this.badgeEl=document.createElement("span"),this.badgeEl.className="gl-tile__badge",this.headerEl.appendChild(this.badgeEl)),this.badgeEl.textContent=e,this.badgeEl.classList.toggle("gl-tile__badge--red",r==="red")):((n=this.badgeEl)==null||n.remove(),this.badgeEl=null)}setMenu(e){var n;if((n=this.menuEl)==null||n.remove(),this.menuEl=null,this.headerEl.style.paddingRight=e?"36px":"",!e)return;let r=document.createElement("button");r.type="button",r.textContent="\u22EE",r.title="Mais a\xE7\xF5es",r.setAttribute("aria-label","Mais a\xE7\xF5es"),r.style.cssText="position:absolute;top:0;right:0;width:36px;height:36px;padding:0;border:none;background:transparent;color:var(--text-primary);font-size:18px;",r.addEventListener("click",()=>mn(r,e())),this.element.style.position="relative",this.element.appendChild(r),this.menuEl=r}toggle(e=!this.isOpen){var r;this.isOpen=e,this.render(),(r=this.onToggle)==null||r.call(this,this.isOpen)}setTitle(e){this.titleEl.textContent=e}setContent(e){if(this.bodyEl.innerHTML="",typeof e=="string"){this.bodyEl.textContent=e;return}let r=Array.isArray(e)?e:[e];for(let n of r)this.bodyEl.appendChild(n)}render(){this.element.classList.toggle("gl-tile--open",this.isOpen),this.headerEl.setAttribute("aria-expanded",String(this.isOpen)),this.bodyEl.style.display=this.isOpen?"":"none",this.chevronEl.innerHTML=this.isOpen?Gc:_i}};function ue(t="Carregando..."){let e=document.createElement("div");e.className="gl-loading";let r=document.createElement("span");r.className="gl-loading__spinner",r.setAttribute("aria-hidden","true"),e.appendChild(r);let n=document.createElement("p");return n.className="gl-loading__text",n.textContent=t,e.appendChild(n),e}var zc={info:"var(--primary-text-color, #ccc)",warning:"var(--git-modified, #e2b93d)",error:"var(--error-text-color, #f44)",success:"var(--git-added, #3c3)",accent:"#fafafa"},RE='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a5 5 0 0 1-1-9.9A6 6 0 0 1 17.7 9 4.5 4.5 0 0 1 17 18"/><path d="M12 20v-8m-3 3 3-3 3 3"/></svg>';function sa(t,e,r){let n=document.createElement("span");if(n.className="gl-statusbar__item",e){let i=document.createElement("span");i.className="gl-statusbar__icon",i.innerHTML=e,n.appendChild(i)}return t&&n.appendChild(document.createTextNode(t)),r&&(n.title=r,n.setAttribute("aria-label",r)),n}function PE(t){if(!t||t.kind==="none")return null;if(t.kind==="publish")return sa("",RE,"Branch n\xE3o publicada");if(t.kind==="unknown")return sa("\u2195",void 0,"N\xE3o foi poss\xEDvel comparar com o upstream");let e=[];return t.ahead&&e.push(`\u2191${t.ahead}`),t.behind&&e.push(`\u2193${t.behind}`),e.length?sa(e.join(" ")):null}function Rg(){let t=document.createElement("div");t.className="gl-statusbar",t.setAttribute("role","status"),t.setAttribute("aria-live","polite");let e=document.createElement("span");e.className="gl-statusbar__text",t.appendChild(e);let r=null,n=!1;function i(){if(!r)return;e.style.color=zc.info,e.replaceChildren(sa(`${r.label}${n?"*":""}`,pn));let c=PE(r.sync);c&&e.appendChild(c)}function o(c,l="info"){r=null,e.textContent=c,e.style.color=zc[l]??zc.info}function a(c){r=c,i()}function s(c){n=c,i()}return{element:t,setStatus:o,showSync:a,setDirty:s}}function OE(t){if(t&&typeof t=="object"&&"code"in t){let e=t.code;return typeof e=="string"?e:null}return null}function BE(t){return t instanceof Error?t.message:String(t)}var Pg={CheckoutConflictError:()=>({code:"CheckoutConflictError",title:"Uncommitted changes",message:"Switching branches would overwrite changes you haven't committed yet. Commit or discard those changes before switching."}),NotFoundError:t=>({code:"NotFoundError",title:"Not found",message:`Git couldn't find something it needed (branch, commit, or object). ${t}`}),AlreadyExistsError:()=>({code:"AlreadyExistsError",title:"Already exists",message:"A tag (or branch) with that name already exists. Choose another name or delete the existing one before creating it again."})};function ca(t){let e=BE(t),r=OE(t);return r&&r in Pg?Pg[r](e):{code:r,title:"Git error",message:e}}var $E={success:2500,info:3e3,warning:3500,error:4500},NE={success:Sg,info:Tg,warning:xi,error:Ag},ME=3,Et=null;function FE(){return Et!=null&&Et.isConnected?(document.body.lastElementChild!==Et&&document.body.appendChild(Et),Et):(Et=document.createElement("div"),Et.className="gl-toast-stack",document.body.appendChild(Et),Et)}function la(t,e){let r=e.trim()||"Opera\xE7\xE3o conclu\xEDda",n=FE();for(;n.children.length>=ME;){let d=n.firstElementChild;d!=null&&d._dismissTimer&&clearTimeout(d._dismissTimer),d==null||d.remove()}let i=document.createElement("div");i.className=`gl-toast gl-toast--${t}`,i.setAttribute("role",t==="error"?"alert":"status");let o=document.createElement("span");o.className="gl-toast__icon",o.innerHTML=NE[t],o.setAttribute("aria-hidden","true");let a=document.createElement("span");a.className="gl-toast__text",a.textContent=r,i.append(o,a),n.appendChild(i);let s=$E[t],c=!1,l=()=>{if(c)return;c=!0,i.classList.add("gl-toast--leaving");let d=()=>{i.remove(),n.children.length||n.remove()},u=setTimeout(d,400);i.addEventListener("animationend",()=>{clearTimeout(u),d()},{once:!0})};i._dismissTimer=setTimeout(l,s),i.addEventListener("click",()=>{i._dismissTimer&&clearTimeout(i._dismissTimer),l()},{once:!0})}function xe(t){la("success",t)}function Og(t){la("info",t)}function _e(t){la("warning",t)}function Xe(t){la("error",t)}function ce(t,e){let r=ca(t);console.error(`[git] code=${r.code??"desconhecido"}`,{originalError:t,parsedInfo:r});let n=r.title!=="Erro do Git";Xe(n||!e?r.message:e)}var LE=1e5;function HE(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s). A opera\xE7\xE3o pode ter ficado presa numa chamada de arquivo \u2014 tente novamente.`)),e))])}function Bg(t,e,r){let n=0,i={busy:!1},o=()=>{da(t,e,r,i,()=>n)};if(o(),!r)return()=>{n++};let a=r.store.subscribe(()=>{o()});return()=>{n++,a()}}async function da(t,e,r,n,i){let o=i();t.setContent(ue("Loading branches..."));let a,s;try{[a,s]=await Promise.all([e.listBranches(),e.currentBranch()])}catch(c){if(o!==i())return;console.error("[BranchTile] falha ao carregar branches:",c),t.setContent(jE(c,()=>da(t,e,r,n,i)));return}o===i()&&t.setContent(DE(t,e,a,s,r,n,i))}function DE(t,e,r,n,i,o,a){let s=document.createElement("div");if(s.className="gl-branch-tile",s.appendChild(UE(t,e,i,o,a)),r.length===0){let c=document.createElement("p");return c.className="gl-message",c.textContent="No Branch found.",s.appendChild(c),s}return s.appendChild(GE(t,e,r,n,i,o,a)),s}function UE(t,e,r,n,i){let o=document.createElement("div");o.className="gl-branch-create";let a=document.createElement("button");a.type="button",a.className="gl-btn gl-btn--secondary gl-branch-create__toggle",a.textContent="New branch";let s=document.createElement("form");s.className="gl-branch-create__form",s.hidden=!0;let c=document.createElement("input");c.type="text",c.className="gl-branch-create__input",c.placeholder="branch-name",c.autocomplete="off",c.spellcheck=!1;let l=document.createElement("div");l.className="gl-branch-create__actions";let d=document.createElement("button");d.type="submit",d.className="gl-btn gl-btn--primary",d.textContent="Create";let u=document.createElement("button");u.type="button",u.className="gl-btn gl-btn--secondary",u.textContent="Cancel",l.append(d,u),s.append(c,l),o.append(a,s);let f=()=>{a.hidden=!0,s.hidden=!1,c.value="",c.focus()},h=()=>{s.hidden=!0,a.hidden=!1};a.addEventListener("click",f),u.addEventListener("click",h),s.addEventListener("submit",m=>{m.preventDefault();let w=c.value.trim();w&&p(w)});async function p(m){if(n.busy)return;n.busy=!0,c.disabled=!0,d.disabled=!0,u.disabled=!0;let w=d.textContent;d.textContent="Creating...";try{await e.createBranch(m,!0),await(r==null?void 0:r.tick()),r||await da(t,e,r,n,i)}catch(g){c.disabled=!1,d.disabled=!1,u.disabled=!1,d.textContent=w,ce(g,`N\xE3o foi poss\xEDvel criar a branch "${m}"`)}finally{n.busy=!1}}return o}function GE(t,e,r,n,i,o,a){let s=document.createElement("ul");s.className="gl-branch-list";for(let c of r){let l=c===n,d=document.createElement("li");d.className="gl-branch-item"+(l?" gl-branch-item--current":""),d.setAttribute("role",l?"presentation":"button"),d.tabIndex=l?-1:0;let u=document.createElement("span");u.className="gl-branch-item__dot",u.setAttribute("aria-hidden","true"),d.appendChild(u);let f=document.createElement("span");if(f.className="gl-branch-item__label",f.textContent=c,d.appendChild(f),l){let h=document.createElement("span");h.className="gl-branch-item__badge",h.textContent="current",d.appendChild(h)}else{let h=()=>{zE(t,e,c,d,s,i,o,a)};d.addEventListener("click",h),d.addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),h())})}s.appendChild(d)}return s}async function zE(t,e,r,n,i,o,a,s){if(a.busy)return;a.busy=!0,i.classList.add("gl-branch-list--busy");let c=n.querySelector(".gl-branch-item__label"),l=(c==null?void 0:c.textContent)??r;c&&(c.textContent=`Trocando para ${r}...`);let d=!1;try{await HE(e.checkoutBranch(r,u=>{if(d||!c)return;let f=u.total&&u.total>0?` (${u.loaded}/${u.total})`:"";c.textContent=`Switching to ${r}...${f}`}),LE,`switch to "${r}"`),await(o==null?void 0:o.tick()),o||await da(t,e,o,a,s)}catch(u){d=!0,n.isConnected&&(i.classList.remove("gl-branch-list--busy"),c!=null&&c.isConnected&&(c.textContent=l)),o==null||o.tick(),ce(u)}finally{a.busy=!1}}function jE(t,e){let r=document.createElement("div");r.className="gl-branch-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Error loading branches: ${i}`,r.appendChild(n);let o=document.createElement("button");return o.type="button",o.className="gl-btn gl-btn--secondary",o.textContent="Try again",o.addEventListener("click",e),r.appendChild(o),r}var $g=new Map([["0-2-0",{symbol:"U",color:"var(--git-untracked)",desc:"Untracked"}],["0-2-2",{symbol:"A",color:"var(--git-added)",desc:"Added"}],["0-2-3",{symbol:"A",color:"var(--git-added)",desc:"Added, with unstaged changes"}],["0-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Added, then deleted from disk"}],["1-2-1",{symbol:"M",color:"var(--git-modified)",desc:"Modified (unstaged)"}],["1-2-2",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged)"}],["1-2-3",{symbol:"M",color:"var(--git-modified)",desc:"Modified (staged) with unstaged"}],["1-1-3",{symbol:"M",color:"var(--git-modified)",desc:"Staged change reverted on disk"}],["1-0-1",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (unstaged)"}],["1-0-0",{symbol:"D",color:"var(--git-deleted)",desc:"Deleted (staged)"}],["1-0-3",{symbol:"D",color:"var(--git-deleted)",desc:"Modified (staged), then deleted from disk"}],["1-1-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file kept on disk)"}],["1-2-0",{symbol:"D",color:"var(--git-deleted)",desc:"Removed from index (file modified on disk)"}],["default",{symbol:"??",color:"var(--git-ignored)",desc:"Unknown"}]]);function Ng(t){return $g.get(t)??$g.get("default")}function ot(t,e){let r=e.replace(/</g,"\u2039").replace(/>/g,"\u203A");return acode.require("confirm")(t,r)}var jc=new Map;function Mg(t,e){jc.set(t,{base:e,at:Date.now()})}function Fg(t,e=Date.now()){let r=jc.get(t);return r?(jc.delete(t),e-r.at<=15e3?r.base:null):null}function WE(t){var e;try{let r=acode.require("helpers");return((e=r==null?void 0:r.getIconForFile)==null?void 0:e.call(r,t))||"icon-file"}catch{return"icon-file"}}function Dg(t){let e=t.lastIndexOf("/");return e===-1?{dir:"",base:t}:{dir:t.slice(0,e+1),base:t.slice(e+1)}}async function Lg(t,e,r){var o;if(e.workdir===0){(o=window.toast)==null||o.call(window,"File removed from the working directory, nothing to open.",3e3);return}let n;try{n=ne.pathToUri(`${t.dir}/${e.filepath}`)}catch(a){console.error("[ChangesTile] falha ao montar URI:",e.filepath,a),ce(a);return}Mg(e.filepath,r==="staged"?"head":"index");let i=editorManager.getFile(n,"uri");if(i){editorManager.switchFile(i.id);return}try{let a=await acode.fsOperation(n).readFile("utf-8"),{base:s}=Dg(e.filepath);acode.newEditorFile(s,{uri:n,text:a,render:!0})}catch(a){console.error("[ChangesTile] falha ao abrir arquivo:",e.filepath,a),ce(a)}}function Ug(t,e,r,n){let i=new Qe([]),o=new Qe(!1),a=[],s=0,c={unstaged:l("unstaged","No changes in the working directory."),staged:l("staged","No staged files.")};function l(L,$){let H=document.createElement("div");H.className="gl-changes";let U=document.createElement("p");U.className="gl-message",U.textContent=$,U.hidden=!0,U.style.display="none";let V=document.createElement("ul");return V.className="gl-changes-list",V.hidden=!0,V.style.display="none",H.append(U,V),{wrapper:H,listEl:V,emptyEl:U,items:new Map}}function d(L){let $=c[L],H=L==="unstaged"?t:e,U=$.items.size;$.listEl.hidden=U===0,$.listEl.style.display=U===0?"none":"",$.emptyEl.hidden=U!==0,$.emptyEl.style.display=U!==0?"none":"",H.setMenu(U===0?null:()=>[L==="unstaged"?{label:"Stage all",run:()=>{Se("unstaged")}}:{label:"Unstage all",run:()=>{Se("staged")}}]),H.setBadge(U?String(U):null)}function u(L,$){if(!$)return;let H=c[L],U=H.items.get($.filepath),V=L==="unstaged"?$.unstaged:$.staged;if(U&&(U.remove(),H.items.delete($.filepath)),V){let te=C($,L);H.items.set($.filepath,te),H.listEl.appendChild(te)}d(L)}function f(L,$){let H=c[L],U=H.items.get($);U&&(U.remove(),H.items.delete($),d(L))}function h(L){a=L;for(let $ of["unstaged","staged"]){let H=c[$];H.listEl.innerHTML="",H.items.clear();for(let U of L){if(!($==="unstaged"?U.unstaged:U.staged))continue;let te=C(U,$);H.items.set(U.filepath,te),H.listEl.appendChild(te)}d($)}t.setContent(c.unstaged.wrapper),e.setContent(c.staged.wrapper),i.set(a.filter($=>$.staged)),o.set(a.length>0)}function p(L,$){let H=a.findIndex(U=>U.filepath===L);$?H===-1?a.push($):a[H]=$:H!==-1&&a.splice(H,1),$?(u("unstaged",$),u("staged",$)):(f("unstaged",L),f("staged",L)),i.set(a.filter(U=>U.staged)),o.set(a.length>0),n==null||n.resyncIndex()}let m=!1,w=!1,g=!1,v=L=>{for(let $ of[c.unstaged,c.staged])$.wrapper.style.opacity=L?"0.5":""},x=async()=>{if(m){w=!0;return}m=!0;let L=++s;g?v(!0):(t.setContent(ue("Loading changes...")),e.setContent(ue("Loading staged...")));try{let $=await r.status();if(L!==s)return;h($),g=!0,await(n==null?void 0:n.resyncIndex())}catch($){if(L!==s)return;console.error("[ChangesTile] failed to load status:",$),g=!1;let H=()=>{x()};t.setContent(Hg($,H)),e.setContent(Hg($,H)),t.setBadge(null),e.setBadge(null),t.setMenu(null),e.setMenu(null),i.set([])}finally{m=!1,v(!1),w&&(w=!1,x())}},S=async L=>{let $=s;try{let H=await r.statusOne(L);if($!==s)return;p(L,H)}catch(H){if($!==s)return;console.error("[ChangesTile] failed to update status of",L,H),ce(H)}};x();let k=[];n&&k.push(n.store.subscribe(()=>{x()}));let I=null,b=null,E=L=>{if(!(L!=null&&L.uri))return;let $;try{let H=ne.uriToPath(L.uri),U=r.dir.endsWith("/")?r.dir:`${r.dir}/`;if(!H.startsWith(U))return;$=H.slice(U.length)}catch{return}I&&b===$&&clearTimeout(I),b=$,I=setTimeout(()=>{S($)},900)},y=()=>{try{editorManager.on("save-file",E),k.push(()=>editorManager.off("save-file",E))}catch(L){console.error("[ChangesTile] editorManager indispon\xEDvel ao montar 'save-file', tentando de novo:",L),setTimeout(y,0)}};y();let _=()=>{I&&clearTimeout(I),aa(),w=!1,s++,m=!1;for(let L of k)L()};function C(L,$){let{symbol:H,color:U,desc:V}=Ng(L.key),{dir:te,base:He}=Dg(L.filepath),re=document.createElement("li");re.className="gl-changes-item",re.setAttribute("role","button"),re.tabIndex=0;let Ar=()=>{Lg(r,L,$)};re.addEventListener("click",Ar),re.addEventListener("keydown",ge=>{(ge.key==="Enter"||ge.key===" ")&&(ge.preventDefault(),Ar())});let Ht=document.createElement("span");Ht.className=`file-icon gl-changes-item__file-icon ${WE(He)}`,Ht.setAttribute("aria-hidden","true"),re.appendChild(Ht);let kt=document.createElement("span");kt.className="gl-changes-item__status",kt.style.color=U,kt.textContent=H,kt.title=V,kt.setAttribute("aria-hidden","true"),re.appendChild(kt);let Je=document.createElement("span");Je.className="gl-changes-item__path gl-changes-item__path--stacked",Je.title=L.filepath;let J=document.createElement("span");if(J.className="gl-changes-item__base",J.textContent=He,Je.appendChild(J),te){let ge=document.createElement("span");ge.className="gl-changes-item__dir",ge.textContent=te.replace(/\/$/,""),Je.appendChild(ge)}re.appendChild(Je);let he=document.createElement("span");he.className="gl-changes-item__actions";let Ae=B("\u22EE","More actions","gl-changes-item__action--menu",()=>mn(Ae,A(L,$,re)));return he.appendChild(Ae),re.appendChild(he),re}function A(L,$,H){let U={label:"Open",run:()=>{Lg(r,L,$)}},V={label:"Copy path",run:()=>{P(L.filepath)}};return $==="staged"?[U,{label:"Unstage",run:()=>{q(L,H)}},V]:[U,{label:"Stage",run:()=>{F(L,H)}},V,{label:"Discard changes",run:()=>{z(L,H)}}]}async function P(L){var $,H;try{await navigator.clipboard.writeText(L),($=window.toast)==null||$.call(window,"Path copied.",2e3)}catch{(H=window.toast)==null||H.call(window,"Could not copy the path.",3e3)}}function B(L,$,H,U){let V=document.createElement("button");return V.type="button",V.className=`gl-changes-item__action ${H}`,V.textContent=L,V.style.color="var(--text-primary)",V.style.marginRight="-8px",V.setAttribute("aria-label",$),V.title=$,V.addEventListener("click",te=>{te.stopPropagation(),U()}),V}async function F(L,$){$.classList.add("gl-changes-item--busy");try{L.workdir===0?await r.remove(L.filepath):await r.add(L.filepath),await S(L.filepath)}catch(H){$.classList.remove("gl-changes-item--busy"),ce(H)}}async function q(L,$){$.classList.add("gl-changes-item--busy");try{await r.unstage(L.filepath),await S(L.filepath)}catch(H){$.classList.remove("gl-changes-item--busy"),ce(H)}}async function z(L,$){if(await ot("Discard changes",`Discard changes in "${L.filepath}"? This cannot be undone.`)){$.classList.add("gl-changes-item--busy");try{await r.discardChanges(L.filepath,L.head===0),await S(L.filepath)}catch(U){$.classList.remove("gl-changes-item--busy"),ce(U)}}}let j=!1;async function Se(L){if(!j){j=!0,v(!0);try{for(let $ of a.filter(H=>H[L]))L==="staged"?await r.unstage($.filepath):$.workdir===0?await r.remove($.filepath):await r.add($.filepath)}catch($){ce($)}finally{j=!1,await x()}}}return{unsubscribe:_,stagedStore:i,dirtyStore:o,reload:x}}function Hg(t,e){let r=document.createElement("div");r.className="gl-changes-error";let n=document.createElement("p");n.className="gl-message gl-message--error";let i=t instanceof Error?t.message:String(t);n.textContent=`\u26A0\uFE0F Error: ${i}`,r.appendChild(n);let o=document.createElement("button");return o.type="button",o.className="gl-btn gl-btn--secondary",o.textContent="Try again",o.addEventListener("click",e),r.appendChild(o),r}function Gg(t,e){let r=document.createElement("div");r.className="gl-author-form";let n=document.createElement("input");n.type="text",n.placeholder="Nome (user.name)",n.className="gl-input gl-author-form__input",n.autocomplete="name";let i=document.createElement("input");i.type="email",i.placeholder="Email (user.email)",i.className="gl-input gl-author-form__input",i.autocomplete="email";let o=document.createElement("button");o.type="button",o.className="gl-btn gl-author-form__save",o.textContent="Salvar",r.append(n,i,o),t.setContent(r);let a=!1,s=!1;function c(u){s=u,o.disabled=u,o.textContent=u?"Salvando...":"Salvar"}async function l(){try{let u=await e.getAuthor();if(!u){a=!1,t.setBadge("!","red");return}n.value=u.name,i.value=u.email,a=!0,t.setBadge(null)}catch(u){console.warn("[AuthorTile] getAuthor falhou:",u),a=!1,t.setBadge("!","red")}}async function d(){if(s)return;let u=n.value.trim(),f=i.value.trim();if(!u||!f){_e("Preencha nome e email.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f)){_e("Email inv\xE1lido.");return}n.value=u,i.value=f,c(!0);try{await e.setAuthor({name:u,email:f}),a=!0,t.setBadge(null),xe("Autor salvo.")}catch(h){console.error("[AuthorTile] setAuthor falhou:",h),Xe("N\xE3o foi poss\xEDvel salvar o autor.")}finally{c(!1)}}return o.addEventListener("click",()=>{d()}),l(),{unsubscribe:()=>{},isConfigured:()=>a}}function zg(t,e,r,n){let i=document.createElement("div");i.className="gl-commit-form";let o=document.createElement("textarea");o.className="gl-commit-message",o.placeholder="Menssage do commit...",o.rows=3,o.setAttribute("aria-label","Mensagem do commit");let a=document.createElement("button");a.type="button",a.className="gl-btn",i.append(o,a),t.setContent(i);let s=!1,c=r.get().length,l=new Set;function d(){let h=o.value.trim().length>0,p=!s&&c>0&&h;a.disabled=!p,a.textContent=c===0?"Nada staged":`Commit (${c})`,t.setBadge(c>0?String(c):null)}async function u(){if(s)return;let h=o.value.trim();if(!h){_e("Escreva uma mensagem de commit.");return}if(c===0){_e("Nenhum arquivo staged.");return}if(!n()){_e("Configure o autor (nome + email) antes de commitar.");return}let p=await e.getAuthor();if(!p){_e("Configure o autor (nome + email) antes de commitar.");return}s=!0,d();try{await e.commit(h,p),o.value="",xe("Commit criado.");for(let m of l)m()}catch(m){ce(m)}finally{s=!1,d()}}o.addEventListener("input",d),o.addEventListener("keydown",h=>{(h.ctrlKey||h.metaKey)&&h.key==="Enter"&&(h.preventDefault(),u())}),a.addEventListener("click",()=>{u()});let f=r.subscribe(h=>{c=h.length,d()});return d(),{unsubscribe:f,onCommit:h=>(l.add(h),()=>{l.delete(h)})}}function ua(t,e={}){var c;let r=document.createElement("li");r.className="gl-commit-item";let n=document.createElement("span");n.className="gl-commit-item__hash",n.textContent=t.oid.slice(0,7),n.title=`Copy full hash (${t.oid})`,n.setAttribute("role","button"),n.setAttribute("tabindex","0");let i=()=>{var l;qE(t.oid).then(d=>{d&&Og(`Hash copied: ${t.oid.slice(0,7)}`)}),(l=e.onClickHash)==null||l.call(e,t)};n.addEventListener("click",i),n.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),i())});let o=document.createElement("span");o.className="gl-commit-item__message",o.textContent=t.message.split(`
`)[0],o.title=t.message;let a=document.createElement("span");a.className="gl-commit-item__meta",a.textContent=`${t.author.name} \xB7 ${ki(t.author.timestamp)}`,r.append(n,o,a);let s=((c=e.tags)==null?void 0:c.filter(l=>l.oid===t.oid))??[];if(s.length>0){let l=document.createElement("span");l.className="gl-commit-item__tag";let d=s.slice(0,2).map(f=>f.name).join(", "),u=s.length>2?` +${s.length-2}`:"";l.textContent=`\u{1F3F7} ${d}${u}`,l.title=s.map(f=>f.name).join(`
`),a.appendChild(document.createTextNode(" \xB7 ")),a.appendChild(l)}return r}function Fe(t){let e=document.createElement("li");return e.className="gl-commit-empty",e.textContent=t,e}async function qE(t){var e,r;try{let n=(r=(e=window.acode)==null?void 0:e.require)==null?void 0:r.call(e,"clipboard");if(n!=null&&n.copy)return await n.copy(t),!0}catch{}try{return await navigator.clipboard.writeText(t),!0}catch(n){return console.warn("[commitItem] clipboard indispon\xEDvel:",n),!1}}function ki(t){let r=Math.floor(Date.now()/1e3)-t;return r<60?"now":r<3600?`${Math.floor(r/60)} min`:r<86400?`${Math.floor(r/3600)} h`:r<604800?`${Math.floor(r/86400)} d`:new Date(t*1e3).toLocaleDateString("en-US",{day:"2-digit",month:"short"})}var VE=30;function jg(t,e){let r=document.createElement("ul");r.className="gl-commit-list",t.setContent(r);let n=0;async function i(){let a=++n;r.innerHTML="",r.appendChild(ue("Loading history..."));try{let[s,c]=await Promise.all([e.log({depth:VE}),e.listTags().catch(()=>[])]);if(a!==n)return;o(s,c)}catch(s){if(a!==n)return;console.error("[CommitsTile] log falhou:",s),r.innerHTML="",r.appendChild(Fe("Unable to load history.")),t.setBadge(null)}}function o(a,s){if(r.innerHTML="",t.setBadge(a.length?String(a.length):null),a.length===0){r.appendChild(Fe("No commits yet."));return}for(let c of a)r.appendChild(ua(c,{tags:s}))}return i(),{unsubscribe:()=>{n++},reload:i}}function ZE(t,e){if(!t.uri)return null;let r;try{r=ne.uriToPath(t.uri)}catch(o){return console.warn("[FileHistoryTile] uriToPath falhou pra file.uri:",t.uri,o),null}let n=e.endsWith("/")?e:`${e}/`;return r.startsWith(n)&&r.slice(n.length)||null}var KE=30;function Wg(t,e,r){let n=document.createElement("ul");n.className="gl-commit-list",t.setContent(n);let i=0;async function o(l){let d=++i;if(!l){t.setBadge(null),s("No file open.");return}let u=ZE(l,e.dir);if(!u){t.setBadge(null),s("This file is not within the current repository.");return}n.innerHTML="",n.appendChild(ue("Carregando hist\xF3rico..."));try{let f=await e.log({filepath:u,depth:KE});if(d!==i)return;a(f)}catch(f){if(d!==i)return;if(ca(f).code==="NotFoundError"){t.setBadge(null),s("No commit has touched this file yet.");return}console.error("[FileHistoryTile] log falhou:",f,{filepath:u}),t.setBadge(null),s("Unable to load the history for this file.")}}function a(l){if(n.innerHTML="",t.setBadge(l.length?String(l.length):null),l.length===0){s("No commit has touched this file yet.");return}for(let d of l)n.appendChild(ua(d))}function s(l){n.innerHTML="",n.appendChild(Fe(l))}o(r.get());let c=r.subscribe(l=>{o(l)});return{unsubscribe:()=>{i++,c()}}}function qg(t,e){let r=document.createElement("div");r.className="gl-tags";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-tags-toolbar__btn",o.title="Nova tag",o.setAttribute("aria-label","Nova tag"),o.innerHTML=ia,o.setAttribute("aria-expanded","false"),o.addEventListener("click",()=>g()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Nome da tag (ex.: v1.0.0)",s.setAttribute("aria-label","Nome da tag");let c=document.createElement("label");c.className="gl-tags-form__checkbox";let l=document.createElement("input");l.type="checkbox";let d=document.createElement("span");d.textContent="Anotada (com mensagem)",c.append(l,d);let u=document.createElement("textarea");u.className="gl-tags-form__message",u.placeholder="Mensagem da tag...",u.rows=3,u.hidden=!0,u.setAttribute("aria-label","Mensagem da tag"),l.addEventListener("change",()=>{u.hidden=!l.checked,l.checked&&u.focus()});let f=document.createElement("div");f.className="gl-tags-form__actions";let h=document.createElement("button");h.type="button",h.className="gl-btn gl-btn--secondary",h.textContent="Cancelar",h.addEventListener("click",()=>w());let p=document.createElement("button");p.type="button",p.className="gl-btn gl-btn--primary",p.textContent="Criar tag",p.addEventListener("click",()=>{S()}),f.append(h,p),a.append(s,c,u,f);function m(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function w(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value="",u.value="",l.checked=!1,u.hidden=!0,o.focus()}function g(){a.hidden?m():w()}function v(C){if(!C)return"Escreva um nome pra tag.";if(C==="@")return"Nome de tag inv\xE1lido.";if(C.startsWith("-"))return'Nome de tag n\xE3o pode come\xE7ar com "-".';if(C.startsWith("/")||C.endsWith("/"))return'Nome de tag n\xE3o pode come\xE7ar nem terminar com "/".';if(C.endsWith("."))return'Nome de tag n\xE3o pode terminar com ".".';if(C.includes(".."))return'Nome de tag n\xE3o pode conter "..".';if(C.includes("@{"))return'Nome de tag n\xE3o pode conter "@{".';if(/\s/.test(C))return"Nome de tag n\xE3o pode conter espa\xE7os.";if(/[~^:?*\\[\]]/.test(C))return"Nome de tag inv\xE1lido: sem ~ ^ : ? * [ ] \\ .";for(let A of C.split("/"))if(A.endsWith(".lock"))return'Componente de nome n\xE3o pode terminar com ".lock".';return null}let x=!1;async function S(){if(x)return;let C=s.value.trim(),A=v(C);if(A){_e(A);return}let P=l.checked,B=u.value.trim();if(P&&!B){_e("Tag anotada precisa de uma mensagem.");return}let F=null;if(P&&(F=await e.getAuthor(),!F)){_e("Configure o autor (nome + email) antes de criar uma tag anotada.");return}x=!0,p.disabled=!0,p.textContent="Criando...";try{await e.createTag({name:C,annotated:P,message:P?B:void 0,tagger:F??void 0}),xe(`Tag "${C}" criada.`),w(),await b()}catch(q){console.error("[TagsTile] createTag falhou:",q),ce(q,`N\xE3o foi poss\xEDvel criar a tag "${C}".`)}finally{x=!1,p.disabled=!1,p.textContent="Criar tag"}}let k=document.createElement("ul");k.className="gl-tags-list",r.append(n,a,k),t.setContent(r);let I=0;async function b(){let C=++I;k.innerHTML="",k.appendChild(ue("Carregando tags..."));try{let A=await e.listTagTargets();if(C!==I)return;let P=await YE(e,A);if(C!==I)return;E(A,P)}catch(A){if(C!==I)return;console.error("[TagsTile] listTags falhou:",A),t.setBadge(null),i.textContent="erro",k.innerHTML="",k.appendChild(Fe("N\xE3o foi poss\xEDvel carregar as tags."))}}function E(C,A){if(k.innerHTML="",i.textContent=C.length===0?"nenhuma":`${C.length} tag${C.length>1?"s":""}`,t.setBadge(C.length?String(C.length):null),C.length===0){k.appendChild(Fe("Nenhuma tag neste reposit\xF3rio."));return}let P=[...C].sort((B,F)=>{let q=A.get(B.oid),z=A.get(F.oid);return q&&z?z.author.timestamp-q.author.timestamp:q?-1:z?1:B.name.localeCompare(F.name)});for(let B of P)k.appendChild(y(B,A.get(B.oid)))}function y(C,A){let P=document.createElement("li");P.className="gl-tags-item";let B=document.createElement("span");B.className="gl-tags-item__icon",B.innerHTML=ra,B.setAttribute("aria-hidden","true");let F=document.createElement("div");F.className="gl-tags-item__body";let q=document.createElement("div");q.className="gl-tags-item__name",q.textContent=C.name;let z=document.createElement("div");if(z.className="gl-tags-item__meta",A){let Se=A.message.split(`
`)[0];z.textContent=`${C.oid.slice(0,7)} \xB7 ${Se} \xB7 ${ki(A.author.timestamp)}`,z.title=`${A.author.name} <${A.author.email}>
${A.message}`}else z.textContent=C.oid.slice(0,7),z.title="Commit alvo n\xE3o p\xF4de ser carregado";F.append(q,z);let j=document.createElement("button");return j.type="button",j.className="gl-tags-item__action gl-tags-item__action--delete",j.title=`Deletar tag "${C.name}"`,j.setAttribute("aria-label",`Deletar tag ${C.name}`),j.innerHTML=oa,j.addEventListener("click",()=>{_(C,P,j)}),P.append(B,F,j),P}async function _(C,A,P){if(await ot("Delete tag",`Delete tag "${C.name}"?`)){A.classList.add("gl-tags-item--busy"),P.disabled=!0;try{await e.deleteTag(C.name),xe(`Tag "${C.name}" deleted.`),await b()}catch(F){A.classList.remove("gl-tags-item--busy"),P.disabled=!1,console.error("[TagsTile] deleteTag falhou:",F),ce(F,`Could not delete "${C.name}".`)}}}return b(),{unsubscribe:()=>{I++},reload:b}}var XE=4;async function YE(t,e){let r=new Map,n=[...new Set(e.map(a=>a.oid))],i=0;async function o(){for(;i<n.length;){let a=i++,s=n[a];try{let[c]=await t.log({ref:s,depth:1});c&&r.set(s,c)}catch(c){console.warn(`[TagsTile] falha ao ler commit ${s}:`,c)}}}return await Promise.all(Array.from({length:Math.min(XE,n.length)},()=>o())),r}var fa=acode.require("settings"),Wc={githubToken:"",gitlabToken:"",gitlabHost:"https://gitlab.com",defaultRemote:"origin",defaultBranch:"main",userName:"",userEmail:"",autoFetchInterval:3e3,blameEnabled:!0,showBlameInline:!0,blameGutterPosition:"left",changeMarks:!0,showAvatarPhotos:!0,enableStatusBar:!0,enableNotifications:!0,diffTool:"native",excludeGlobs:"node_modules,dist,.git"},ha="gitlens.config",Le={getAll(){let t=fa.get(ha);return{...Wc,...t??{}}},get(t){return this.getAll()[t]},set(t,e){let r={...this.getAll(),[t]:e};fa.update({[ha]:r})},setMany(t){let e={...this.getAll(),...t};fa.update({[ha]:e})},reset(){fa.update({[ha]:Wc})},defaults:Wc};var qc="saved",JE=["githubToken","gitlabToken"],Nt=null;function Vg(t){Nt=t??null}async function Vc(t,e){try{return e?Nt?(await Nt.setSecret(t,e),Le.set(t,qc),!0):!1:(await(Nt==null?void 0:Nt.deleteSecret(t)),Le.set(t,""),!0)}catch{return console.warn(`[GitLens] tokenStore: falha ao gravar ${t}`),!1}}async function Zg(t){let e=Le.get(t);if(e&&e!==qc)return Xg(e);if(!Nt)return"";try{return await Nt.getSecret(t,"")}catch{return console.warn(`[GitLens] tokenStore: falha ao ler ${t}`),""}}async function Kg(){if(Nt)for(let t of JE){let e=Le.get(t);if(!e||e===qc)continue;let r=await Xg(e);r&&await Vc(t,r)}}async function Xg(t){if(!t.includes(":"))return t;try{let[e,r]=t.split(":").map(ek),n=await crypto.subtle.decrypt({name:"AES-GCM",iv:e},await QE(),r);return new TextDecoder().decode(n)}catch{return""}}async function QE(){let t=new TextEncoder,e=await crypto.subtle.importKey("raw",t.encode(navigator.userAgent+"gitlens-acode"),{name:"PBKDF2"},!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:t.encode("gitlens-salt"),iterations:1e5,hash:"SHA-256"},e,{name:"AES-GCM",length:256},!1,["decrypt"])}function ek(t){return Uint8Array.from(atob(t),e=>e.charCodeAt(0))}function tk(){var t,e;return(e=(t=globalThis.cordova)==null?void 0:t.plugin)==null?void 0:e.http}async function rk(t){let e=[],r=0;for await(let o of t)e.push(o),r+=o.length;let n=new Uint8Array(r),i=0;for(let o of e)n.set(o,i),i+=o.length;return n}async function*nk(t){yield t}function Yg(t=tk()){return{async request({url:e,method:r="GET",headers:n={},body:i}){if(!t)throw new Error("Plugin HTTP nativo indispon\xEDvel neste Acode.");let o={method:r.toLowerCase(),headers:n,responseType:"arraybuffer",timeout:120};Object.keys(n).some(c=>c.toLowerCase()==="authorization")&&(o.followRedirect=!1),i&&(o.serializer="raw",o.data=await rk(i));let a=await new Promise((c,l)=>{t.sendRequest(e,o,c,d=>{d.status>=100?c(d):l(new Error(`Falha de rede (c\xF3digo ${d.status}).`))})}),s=a.data?new Uint8Array(a.data):new TextEncoder().encode(a.error??"");return{url:a.url??e,method:r,statusCode:a.status,statusMessage:String(a.status),headers:a.headers??{},body:nk(s)}}}}var ik={"github.com":{key:"githubToken",username:()=>"x-access-token",password:t=>t},"gitlab.com":{key:"gitlabToken",username:()=>"oauth2",password:t=>t}};function Zc(t){try{let e=new URL(t);return e.protocol==="https:"?e.host:null}catch{return null}}function Jg(t){return{async onAuth(e){let r=Zc(e),n=r?ik[r]:void 0;if(!n)return{cancel:!0};let i=await t(n.key);return i?{username:n.username(i),password:n.password(i)}:{cancel:!0}},onAuthFailure:()=>({cancel:!0})}}var Kc=!1;async function Xc(t){if(Kc)throw new Error("A network operation is already running.");Kc=!0;try{return await t()}finally{Kc=!1}}async function Yc(t){var a;if(!window.fs)throw new Error("window.fs is not defined");let e={fs:window.fs,dir:t.dir},r=await t.currentBranch();if(r===null)throw new Error("Detached HEAD: switch to a branch.");let n=await Ke({...e,path:`branch.${r}.remote`}),i=n&&n!=="."?n:"origin",o=(a=(await t.listRemotes()).find(s=>s.remote===i))==null?void 0:a.url;if(!o)throw new Error(`Remote "${i}" is not configured.`);if(!Zc(o))throw new Error("Only HTTPS remotes are supported.");return{base:e,branch:r,remote:i,configured:n,network:{http:Yg(),...Jg(Zg)}}}async function pa(t){await Xc(async()=>{let{base:e,branch:r,remote:n,configured:i,network:o}=await Yc(t),a=i===n;try{await Ho({...e,...o,remote:n,...a?{ref:r,singleBranch:!0}:{},tags:!1})}catch(s){throw Jc(s,"Fetch failed.")}})}function Jc(t,e){var i;let r=t,n=(i=r.data)==null?void 0:i.statusCode;return r.code==="UserCanceledError"||n===401?new Error("Token missing or rejected. Check it in Settings."):n===403?new Error("The token does not have permission for this."):n===404?new Error("Repository not found on the server."):n&&n>=300&&n<400?new Error("The server redirected. Update the remote URL."):r.code==="PushRejectedError"?new Error("Push rejected: the remote has new commits. Pull first."):new Error(r.message??e)}async function Qg(t){if(await t.hasUncommittedChanges())throw new Error("There are uncommitted changes. Commit or stash them first.");await pa(t);let{sync:e}=await t.syncState();if((e==null?void 0:e.kind)==="publish")throw new Error("Branch not published.");if((e==null?void 0:e.kind)!=="tracking")throw new Error("Could not compare. Use the terminal.");if(e.behind===0)return 0;if(e.ahead>0)throw new Error("The branches have diverged. Resolve the merge in the terminal.");let r=await t.upstream(),[n]=await t.log({ref:r.ref,depth:1});return await t.fastForward(n.oid),e.behind}async function e0(t,e){return Xc(async()=>{let{base:r,branch:n,remote:i,configured:o,network:a}=await Yc(t);if(o===".")throw new Error("The upstream is a local branch.");let{sync:s}=await t.syncState(),c;if((s==null?void 0:s.kind)==="publish")c=`Publish branch "${n}" to ${i}?`;else if((s==null?void 0:s.kind)==="tracking"){if(s.behind>0)throw new Error("There are commits to receive. Pull first.");if(s.ahead===0)throw new Error("Nothing to push.");c=`Push ${s.ahead} commit(s) from "${n}" to ${i}?`}else if((s==null?void 0:s.kind)==="unknown")c=`Push branch "${n}" to ${i}?`;else throw new Error("Nothing to push.");if(!await e(c))return!1;let l=await Ke({...r,path:`branch.${n}.merge`}),d=l??`refs/heads/${n}`;try{await hn({...r,...a,remote:i,ref:n,remoteRef:d})}catch(u){throw Jc(u,"Push failed.")}return(!o||!l)&&(await rr({...r,path:`branch.${n}.remote`,value:i}),await rr({...r,path:`branch.${n}.merge`,value:d})),!0})}var t0=1;function r0(t,e,r){let n=document.createElement("div");n.className="gl-remote";let i=document.createElement("div");i.className="gl-tags-toolbar";let o=document.createElement("span");o.className="gl-tags-toolbar__count",o.textContent="\u2014";let a=!1;async function s(A,P){if(a){_e("Wait for the current operation to finish.");return}a=!0;let B=o.textContent;o.textContent=A;try{await P()}catch(F){Xe(F.message)}finally{a=!1,o.textContent=B}}let c=()=>s("Fetching...",async()=>{await pa(e),xe("Fetch completed."),r==null||r()}),l=()=>s("Pulling...",async()=>{try{let A=await Qg(e);xe(A?`Pull completed: ${A} commit(s).`:"Already up to date.")}finally{r==null||r()}}),d=()=>s("Pushing...",async()=>{await e0(e,A=>ot("Push",A))&&(xe("Push completed."),r==null||r())});i.append(o);let u=document.createElement("div");u.className="gl-tags-form",u.hidden=!0;let f=document.createElement("input");f.type="text",f.className="gl-tags-form__name",f.placeholder="Name (e.g. origin)",f.setAttribute("aria-label","Remote name");let h=document.createElement("input");h.type="text",h.className="gl-tags-form__name",h.placeholder="URL (e.g. https://github.com/user/repo.git)",h.setAttribute("aria-label","Remote URL");let p=document.createElement("div");p.className="gl-tags-form__actions";let m=document.createElement("button");m.type="button",m.className="gl-btn gl-btn--secondary",m.textContent="Cancel",m.addEventListener("click",()=>v());let w=document.createElement("button");w.type="button",w.className="gl-btn gl-btn--primary",w.textContent="Add",w.addEventListener("click",()=>{k()}),p.append(m,w),u.append(f,h,p);function g(){t.toggle(!0),u.hidden=!1,f.focus()}function v(){u.hidden=!0,f.value="",h.value=""}let x=!1,S=0;async function k(){if(x)return;if(S>=t0){_e("This repository already has a remote. Remove it to change the URL.");return}let A=f.value.trim(),P=h.value.trim();if(!A){_e("Enter a name for the remote.");return}if(/[\s~^:?*\\[\]]/.test(A)){_e("Invalid remote name: no spaces or ~ ^ : ? * [ ] \\ .");return}if(!P){_e("Enter the remote URL.");return}x=!0,w.disabled=!0,w.textContent="Adding...";try{await e.addRemote(A,P),xe(`Remote "${A}" added.`),v(),await E()}catch(B){console.error("[RemoteTile] addRemote falhou:",B),ce(B)}finally{x=!1,w.disabled=!1,w.textContent="Add"}}let I=document.createElement("ul");I.className="gl-tags-list",n.append(i,u,I),t.setContent(n);let b=0;async function E(){let A=++b;try{let P=await e.listRemotes();if(A!==b)return;y(P)}catch(P){if(A!==b)return;console.error("[RemoteTile] listRemotes falhou:",P),t.setBadge(null),t.setMenu(null),o.textContent="error",I.innerHTML="",I.appendChild(Fe("Could not load remotes."))}}function y(A){if(I.innerHTML="",o.textContent=A.length===0?"none":`${A.length} remote${A.length>1?"s":""}`,t.setBadge(A.length?String(A.length):null),S=A.length,S>=t0&&v(),t.setMenu(()=>A.length===0?[{label:"New remote",run:g}]:[{label:"Fetch",run:()=>{c()}},{label:"Pull",run:()=>{l()}},{label:"Push",run:()=>{d()}}]),A.length===0){I.appendChild(Fe('No remote configured. Tap "\u22EE" to add one.'));return}for(let B of A)I.appendChild(_(B))}function _(A){let P=document.createElement("li");P.className="gl-tags-item";let B=document.createElement("span");B.className="gl-tags-item__icon",B.innerHTML=_g,B.setAttribute("aria-hidden","true");let F=document.createElement("div");F.className="gl-tags-item__body";let q=document.createElement("div");q.className="gl-tags-item__name",q.textContent=A.remote;let z=document.createElement("div");z.className="gl-tags-item__meta",z.textContent=A.url,z.title=A.url,F.append(q,z);let j=document.createElement("button");return j.type="button",j.className="gl-tags-item__action",j.textContent="\u22EE",j.title="More actions",j.setAttribute("aria-label",`Actions for remote ${A.remote}`),j.style.color="var(--text-primary)",j.addEventListener("click",()=>mn(j,[{label:"Remove remote",run:()=>{C(A,P,j)}}])),P.append(B,F,j),P}async function C(A,P,B){if(await ot("Remove remote",`Remove "${A.remote}" (${A.url})? This only removes the local reference, nothing is deleted on the server.`)){P.classList.add("gl-tags-item--busy"),B.disabled=!0;try{await e.deleteRemote(A.remote),xe(`Remote "${A.remote}" removed.`),await E()}catch(q){P.classList.remove("gl-tags-item--busy"),B.disabled=!1,console.error("[RemoteTile] deleteRemote falhou:",q),Xe(`Could not remove "${A.remote}".`)}}}return E(),{unsubscribe:()=>{b++},reload:E}}var ma=3e4,n0="Save changes";function ga(t,e,r){return Promise.race([t,new Promise((n,i)=>setTimeout(()=>i(new Error(`Tempo esgotado ao ${r} (${(e/1e3).toFixed(0)}s).`)),e))])}function i0(t,e){let r=document.createElement("div");r.className="gl-stashes";let n=document.createElement("div");n.className="gl-tags-toolbar";let i=document.createElement("span");i.className="gl-tags-toolbar__count",i.textContent="\u2014";let o=document.createElement("button");o.type="button",o.className="gl-changes-toolbar__btn",o.title="Guardar mudan\xE7as (stash)",o.setAttribute("aria-label","Guardar mudan\xE7as"),o.setAttribute("aria-expanded","false"),o.innerHTML=ia,o.addEventListener("click",()=>h()),n.append(i,o);let a=document.createElement("div");a.className="gl-tags-form",a.hidden=!0;let s=document.createElement("input");s.type="text",s.className="gl-tags-form__name",s.placeholder="Mensagem do stash (opcional)",s.setAttribute("aria-label","Mensagem do stash");let c=document.createElement("div");c.className="gl-tags-form__actions";let l=document.createElement("button");l.type="button",l.className="gl-btn gl-btn--secondary",l.textContent="Cancelar",l.addEventListener("click",()=>f());let d=document.createElement("button");d.type="button",d.className="gl-btn gl-btn--primary",d.textContent=n0,d.addEventListener("click",()=>{m()}),c.append(l,d),a.append(s,c);function u(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.focus()}function f(){a.hidden=!0,o.setAttribute("aria-expanded","false"),s.value=""}function h(){a.hidden?u():f()}let p=!1;async function m(){if(!p){p=!0,d.disabled=!0,d.textContent="Saving...";try{let y=s.value.trim();await ga(e.stashPush(y||void 0),ma,"save changes to the stash"),xe("Changes saved in the stash."),f(),await v()}catch(y){console.error("[StashesTile] stashPush failed:",y),ce(y)}finally{p=!1,d.disabled=!1,d.textContent=n0}}}let w=document.createElement("ul");w.className="gl-tags-list",r.append(n,a,w),t.setContent(r);let g=0;async function v(){let y=++g;try{let _=await e.listStashes();if(y!==g)return;x(_)}catch(_){if(y!==g)return;console.error("[StashesTile] listStashes failed:",_),t.setBadge(null),i.textContent="erro",w.innerHTML="",w.appendChild(Fe("Unable to load the stashes."))}}function x(y){if(w.innerHTML="",i.textContent=y.length===0?"none":`(${y.length} stash${y.length>1?"es":""})`,t.setBadge(y.length?String(y.length):null),y.length===0){w.appendChild(Fe("No saved stash."));return}for(let _ of y)w.appendChild(k(_))}function S(y){let _=y.replace(/^stash@\{\d+\}:\s*/,"").trim();if(!_)return"No message";let C=_.match(/^(?:WIP on|On)\s+[^:]+:\s*(.+)$/i);return C&&C[1].trim()?C[1].trim():_}function k(y){let _=document.createElement("li");_.className="gl-tags-item gl-stash-item";let C=document.createElement("span");C.className="gl-tags-item__icon",C.innerHTML=na,C.setAttribute("aria-hidden","true");let A=document.createElement("div");A.className="gl-tags-item__body";let P=document.createElement("div");P.className="gl-tags-item__name",P.textContent=`stash@{${y.index}}`;let B=document.createElement("div");B.className="gl-tags-item__meta",B.textContent=S(y.label),B.title=y.label,A.append(P,B);let F=document.createElement("div");F.className="gl-changes-item__actions gl-stash-actions";let q=document.createElement("button");q.type="button",q.className="gl-tags-item__action gl-stash-action--primary",q.title="Aplicar e remover da lista (pop)",q.setAttribute("aria-label",`Aplicar e remover stash@{${y.index}}`),q.innerHTML=_i,q.addEventListener("click",()=>{I(y,_,q)});let z=document.createElement("button");z.type="button",z.className="gl-tags-item__action",z.title="Aplicar sem remover da lista",z.setAttribute("aria-label",`Aplicar stash@{${y.index}} (manter na lista)`),z.textContent="A",z.addEventListener("click",()=>{b(y,_,z)});let j=document.createElement("button");return j.type="button",j.className="gl-tags-item__action gl-tags-item__action--delete",j.title="Descartar sem aplicar",j.setAttribute("aria-label",`Descartar stash@{${y.index}}`),j.innerHTML=oa,j.addEventListener("click",()=>{E(y,_,j)}),F.append(q,z,j),_.append(C,A,F),_}async function I(y,_,C){if(await ot("Pop stash",`Apply stash@{${y.index}} and remove it from the list?

This overwrites the working directory. If a conflict occurs, isomorphic-git does not abort automatically \u2014 you resolve it manually afterward.`)){_.classList.add("gl-tags-item--busy"),C.disabled=!0;try{await ga(e.stashPop(y.index),ma,`pop stash@{${y.index}}`),xe("Stash applied and removed"),await v()}catch(P){_.classList.remove("gl-tags-item--busy"),C.disabled=!1,console.error("[StashesTile] stashPop falhou:",P),ce(P)}}}async function b(y,_,C){if(await ot("Apply stash",`Apply stash@{${y.index}} and keep it in the list?

This overwrites the working directory. If a conflict occurs, isomorphic-git does not abort automatically \u2014 you resolve it manually afterward.`)){_.classList.add("gl-tags-item--busy"),C.disabled=!0;try{await ga(e.stashApply(y.index),ma,`apply stash@{${y.index}}`),xe("Stash applied (still in the list)."),await v()}catch(P){_.classList.remove("gl-tags-item--busy"),C.disabled=!1,console.error("[StashesTile] stashApply falhou:",P),ce(P)}}}async function E(y,_,C){if(await ot("Drop stash",`Drop stash@{${y.index}} without applying it?

This cannot be undone.`)){_.classList.add("gl-tags-item--busy"),C.disabled=!0;try{await ga(e.stashDrop(y.index),ma,`drop stash@{${y.index}}`),xe("Stash discarded."),await v()}catch(P){_.classList.remove("gl-tags-item--busy"),C.disabled=!1,console.error("[StashesTile] stashDrop failed:",P),Xe(`N\xE3o foi poss\xEDvel descartar stash@{${y.index}}.`)}}}return v(),{unsubscribe:()=>{g++},reload:v}}var wa=`# Secrets \u2014 never commit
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
`,Qc=[{id:"node",label:"Node / JS / TS",content:`# Dependencies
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

${wa}`},{id:"acode-plugin",label:"Acode Plugin",content:`# Dependencies
node_modules/
dist

# plugin.zip is generated by pack \u2014 do not commit.
# dist/ is intentionally committed: Acode loads the plugin from it.
plugin.zip

${wa}`},{id:"python",label:"Python",content:`__pycache__/
*.py[cod]
.venv/
venv/
*.egg-info/
.pytest_cache/
dist/
build/

${wa}`},{id:"basic",label:"Basic (any project)",content:wa}],ok=`# Normalize line endings (Termux, Windows and plugin)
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
`;function ak(t){return`# ${((t.split(/[\\/]/).filter(Boolean).pop()??"project").replace(/\.git$/,"")||"project").replace(/[`#*_[\]<>]/g,"")||"project"}

Short project description.

## How to run


## How to contribute

`}var sk=[{title:"Small, frequent commits",text:"One commit per idea. Short imperative message, preferably with a prefix: feat:, fix:, docs:, chore:."},{title:"One branch per task",text:"Keep main always working and work on branches like feat/name or fix/name."},{title:"Secrets never go in",text:"Tokens and .env live in .gitignore. If a secret was already committed, revoke it: deleting afterwards doesn't clean the history."},{title:".gitignore after the fact",text:"It doesn't affect files that are already tracked. To stop tracking without deleting from disk, use git rm --cached <file> in Termux."},{title:"Review before committing",text:"Check the Changes list, stage only what belongs to the commit and read the summary before confirming."},{title:"Large binaries",text:"Avoid committing heavy images and videos: the repository only grows. For that there's Git LFS (available only in Termux)."},{title:"Termux and plugin together",text:"If Termux shows 'mode change' on everything, file modes diverged. Use git config core.fileMode false or normalize with update-index --chmod."},{title:"Pull before push",text:"Bring remote changes in before sending yours, to avoid conflicts at the worst moment."}];async function ya(t){try{return await window.fs.promises.stat(t),!0}catch(e){if((e==null?void 0:e.code)==="ENOENT")return!1;let n=e instanceof Error?e:new Error(String(e));throw Object.assign(n,{path:t})}}async function Ci(t,e){try{return await e()}catch(r){return console.warn(`[StartGuide] check failed (${t}):`,r),null}}async function el(t,e){try{await window.fs.promises.writeFile(t,e,{flag:"wx"});return}catch(r){let n=r==null?void 0:r.code;if(n==="EEXIST")return;if(n!=="EINVAL"&&n!=="ENOTSUP")throw r}await ya(t)||await window.fs.promises.writeFile(t,e)}async function ck(t){let e=t.dir,r=await Ci(".gitignore",()=>ya(`${e}/.gitignore`)),n=await Ci(".gitattributes",()=>ya(`${e}/.gitattributes`)),i=await Ci("readme.md",()=>ya(`${e}/readme.md`)),o=await Ci("author",async()=>await t.getAuthor()!==null),a=await Ci("remote",async()=>(await t.listRemotes()).length>0);return{gitignore:r,gitattributes:n,readme:i,author:o,remote:a}}function o0(t,e,r={}){let n=document.createElement("div");n.className="gl-guide",t.setContent(n);let i=!1,o=!1,a=!1,s=0,c=Qc[0].id;function l(m,w){let g=document.createElement("button");return g.type="button",g.className="gl-btn gl-btn--secondary gl-guide__btn",g.textContent=m,g.addEventListener("click",w),g}function d(m){var k;let w=document.createElement("div");w.className="gl-guide__item";let g=document.createElement("span");g.className="gl-guide__mark",m.state===!0?(g.textContent="\u2713",g.classList.add("is-done")):m.state===null?(g.textContent="?",g.classList.add("is-unknown")):g.textContent="\u25CB";let v=document.createElement("div");v.className="gl-guide__body";let x=document.createElement("div");x.className="gl-guide__title",x.textContent=m.title;let S=document.createElement("div");if(S.className="gl-guide__hint",S.textContent=m.state===null?"Couldn't verify right now. Will retry when this tile is reopened.":m.state?m.doneHint:m.todoHint,v.append(x,S),m.state===!1&&((k=m.actions)!=null&&k.length)){let I=document.createElement("div");I.className="gl-guide__actions",I.append(...m.actions),v.appendChild(I)}return w.append(g,v),w}async function u(m,w){var g;try{await w(),(g=r.onFilesChanged)==null||g.call(r)}catch(v){let x=v instanceof Error?v.message:String(v);Xe(`${m}: ${x}`)}finally{i||h()}}function f(m){n.innerHTML="";let w=Object.values(m),g=w.filter(_=>_===!1).length,v=w.filter(_=>_===null).length;a=v>0,t.setBadge(g>0?String(g):v>0?"?":null);let x=document.createElement("div");x.className="gl-guide__header";let S=w.filter(_=>_===!0).length,k=document.createElement("span");k.className="gl-guide__progress",k.textContent=`${S}/${w.length} completed`,x.append(k),n.appendChild(x);let I=document.createElement("select");I.className="gl-guide__select",I.setAttribute("aria-label",".gitignore template");for(let _ of Qc){let C=document.createElement("option");C.value=_.id,C.textContent=_.label,C.selected=_.id===c,I.appendChild(C)}if(I.addEventListener("change",()=>{c=I.value}),n.appendChild(d({state:m.gitignore,title:".gitignore",doneHint:"Exists. Check that it covers dependencies, builds and secrets.",todoHint:"Defines what Git ignores: dependencies, builds and secrets.",actions:[I,l("Create .gitignore",()=>{u("Error creating .gitignore",async()=>{let _=Qc.find(C=>C.id===c);await el(`${e.dir}/.gitignore`,_.content)})})]})),n.appendChild(d({state:m.gitattributes,title:".gitattributes",doneHint:"Exists.",todoHint:"Normalizes line endings and marks images/binaries.",actions:[l("Create .gitattributes",()=>{u("Error creating .gitattributes",()=>el(`${e.dir}/.gitattributes`,ok))})]})),m.gitattributes===!1){let _=document.createElement("div");_.className="gl-guide__hint gl-guide__note",_.textContent=".gitattributes applies to Termux's git; the plugin ignores it.",n.appendChild(_)}n.appendChild(d({state:m.readme,title:"readme.md",doneHint:"Exists.",todoHint:"Explains what the project does and how to run it.",actions:[l("Create readme.md",()=>{u("Error creating readme.md",()=>el(`${e.dir}/readme.md`,ak(e.dir)))})]})),n.appendChild(d({state:m.author,title:"Author (name and email)",doneHint:"Configured.",todoHint:"Goes into every commit. Set it in the Author tile."})),n.appendChild(d({state:m.remote,title:"Remote (backup)",doneHint:"A remote is configured.",todoHint:"A copy outside the phone. Add one in the Remote tile."}));let b=document.createElement("details");b.className="gl-guide__tips";let E=document.createElement("summary");E.textContent="Best-practice tips",b.appendChild(E);let y=document.createElement("ul");for(let _ of sk){let C=document.createElement("li"),A=document.createElement("strong");A.textContent=_.title,C.append(A,document.createTextNode(` \u2014 ${_.text}`)),y.appendChild(C)}b.appendChild(y),n.appendChild(b)}async function h(){if(i)return;let m=++s;n.innerHTML="",n.appendChild(ue("Checking repository..."));let w=await ck(e);i||m!==s||f(w)}let p=null;return typeof IntersectionObserver>"u"?(o=!0,h()):(p=new IntersectionObserver(m=>{var g;(((g=m[m.length-1])==null?void 0:g.isIntersecting)??!1)&&(!o||a)&&(o=!0,h())}),p.observe(n)),{unsubscribe:()=>{i=!0,s++,p==null||p.disconnect()},reload:h}}async function tl(t,e){let r=await t.readFile(e,{encoding:"utf8"});return String(r).trim()}function a0(t){return t.split("/").filter(Boolean).pop()??t}function s0(t){let e=/^ref:\s*(?:refs\/heads\/)?(.+)$/.exec(t);if(e)return{ref:e[1],detached:!1};if(!/^[0-9a-f]{40}$/.test(t))throw new Error("HEAD inv\xE1lido");return{ref:t.slice(0,7),detached:!0}}async function lk(t,e){try{await t.stat(e)}catch(r){if((r==null?void 0:r.code)==="ENOENT")return[];throw r}return t.readdir(e)}async function c0(t,e){let r=`${e}/.git`,n=[{name:a0(e),path:e,...s0(await tl(t,`${r}/HEAD`)),isMain:!0,broken:!1}],i=`${r}/worktrees`,o=await lk(t,i);for(let a of[...o].sort())try{let c=(await tl(t,`${i}/${a}/gitdir`)).replace(/\/\.git\/?$/,""),l=s0(await tl(t,`${i}/${a}/HEAD`));n.push({name:a0(c),path:c,...l,isMain:!1,broken:!1})}catch(s){console.warn(`[GitLens] worktree ileg\xEDvel (${a}):`,s),n.push({name:a,path:"",ref:"",detached:!1,isMain:!1,broken:!0})}return n}function gn(t,e){let r=document.createElement("div");return r.className=t,r.textContent=e,r}function dk(t){let e=document.createElement("li");e.className="gl-worktree__item";let r=gn("gl-worktree__name",t.name);if(t.isMain){let n=document.createElement("span");n.className="gl-worktree__current",n.textContent="atual",r.appendChild(n)}return e.appendChild(r),t.broken?(e.appendChild(gn("gl-worktree__meta","N\xE3o foi poss\xEDvel ler.")),e):(e.append(gn("gl-worktree__meta",t.detached?`HEAD solto em ${t.ref}`:t.ref),gn("gl-worktree__meta",t.path)),e)}function l0(t,e){let r=document.createElement("div");r.className="gl-worktree",t.setContent(r);let n=!1,i=0;async function o(){let s=++i;r.replaceChildren(ue("Carregando worktrees..."));try{let c=await c0(window.fs.promises,e.dir);if(n||s!==i)return;let l=document.createElement("ul");l.className="gl-worktree__list",l.append(...c.map(dk)),r.replaceChildren(l),c.length===1&&r.appendChild(gn("gl-worktree__hint","Nenhuma worktree ligada. No Termux: git worktree add ../pasta -b branch"))}catch(c){if(n||s!==i)return;console.warn("[GitLens] worktrees:",c);let l=c instanceof Error?c.message:String(c);r.replaceChildren(gn("gl-worktree__hint",`Erro ao ler as worktrees: ${l}`))}}let a=null;if(typeof IntersectionObserver>"u")o();else{let s=!1;a=new IntersectionObserver(c=>{var d;let l=((d=c[c.length-1])==null?void 0:d.isIntersecting)??!1;l&&!s&&o(),s=l}),a.observe(r)}return{unsubscribe:()=>{n=!0,a==null||a.disconnect()}}}function ba(t){let e=new Map;for(let{commit:r}of t){let{name:n,email:i,timestamp:o}=r.author,a=i.trim().toLowerCase(),s=a||`nome:${n}`,c=e.get(s);if(!c){e.set(s,{name:n,email:a,commits:1,lastTimestamp:o});continue}c.commits+=1,o>c.lastTimestamp&&(c.lastTimestamp=o,c.name=n)}return[...e.values()].sort((r,n)=>n.commits-r.commits||n.lastTimestamp-r.lastTimestamp)}var uk=/^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/,d0=new Map,u0=()=>!0;function Mt(t,e,r=40){let n=document.createElement("span");return n.className="gl-avatar",n.style.width=`${r}px`,n.style.height=`${r}px`,n.style.backgroundColor=`hsl(${wk(e||t)} 45% 40%)`,n.textContent=gk(t),n.title=t,u0()&&fk(e,r).then(i=>{i&&(n.style.backgroundImage=`url("${i}")`,n.textContent="")}),n}function f0(t){u0=t}function va(...t){let e=document.createElement("div");e.className="gl-sheet-head";let r=document.createElement("div");return r.className="gl-sheet-text",r.append(...t),e.append(r),e}function fk(t,e){let r=`${t.trim().toLowerCase()}|${e}`,n=d0.get(r);return n||(n=hk(t,e).catch(()=>null),d0.set(r,n)),n}async function hk(t,e){let r=await pk(t,e*2);return r?new Promise(n=>{let i=new Image;i.onload=()=>n(r),i.onerror=()=>n(null),i.src=r}):null}async function pk(t,e){var o;let r=t.trim().toLowerCase();if(!r)return null;let n=(o=uk.exec(r))==null?void 0:o[1];return n?`https://github.com/${n}.png?size=${e}`:`https://www.gravatar.com/avatar/${await mk(r)}?s=${e}&d=404`}async function mk(t){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(e),r=>r.toString(16).padStart(2,"0")).join("")}function gk(t){return t.trim().split(/[\s._-]+/).filter(Boolean).slice(0,2).map(r=>r.charAt(0).toUpperCase()).join("")||"?"}function wk(t){let e=0;for(let r of t)e=(e*31+r.charCodeAt(0))%360;return e}var yk=200;function xa(t,e){let r=document.createElement("div");return r.className=t,r.textContent=e,r}function bk(t){return t===1?"1 commit":`${t} commits`}function vk(t){let e=document.createElement("li");e.className="gl-contributors__item";let r=document.createElement("div");return r.className="gl-contributors__text",r.append(xa("gl-contributors__name",t.name),xa("gl-contributors__meta",`${bk(t.commits)} \xB7 last: ${ki(t.lastTimestamp)}`)),e.append(Mt(t.name,t.email,32),r),e}function h0(t,e){let r=document.createElement("div");r.className="gl-contributors",t.setContent(r);let n=!1,i=0,o=c=>{r.replaceChildren(xa("gl-contributors__hint",c))};async function a(){let c=++i;r.replaceChildren(ue("Loading contributors..."));try{let l=await e.log({depth:yk});if(n||c!==i)return;if(l.length===0){o("No commits yet.");return}let d=ba(l.map(({author:h})=>({commit:{author:h}}))),u=document.createElement("ul");u.className="gl-contributors__list",u.append(...d.map(vk));let f=l.length===1?"in the last commit":`in the last ${l.length} commits`;r.replaceChildren(xa("gl-contributors__hint",f),u)}catch(l){let d=l.code==="NotFoundError"&&await e.readHeadOid()==="";if(n||c!==i)return;if(d){o("No commits yet.");return}console.warn("[GitLens] contributors:",l);let u=l instanceof Error?l.message:String(l);o(`Could not read the history: ${u}`)}}let s=null;if(typeof IntersectionObserver>"u")a();else{let c=!1;s=new IntersectionObserver(l=>{var u;let d=((u=l[l.length-1])==null?void 0:u.isIntersecting)??!1;d&&!c&&a(),c=d}),s.observe(r)}return{unsubscribe:()=>{n=!0,s==null||s.disconnect()}}}var _a=class{constructor(e,r={}){this.headWatcher=null;this.activeFileWatcher=null;this.changesHandle=null;this.cleanups=[];this.isVisible=!1;this.renderedReadyDir=null;this.statusBarHandle=null;this.reloadSync=null;this.contentEl=null;this.activeRepo=null;this.container=e,this.onCommitHook=r.onCommit,this.repoWatcher=new Rr,this.unsubscribeRepo=this.repoWatcher.subscribe(n=>this.render(n)),this.render(this.repoWatcher.get())}render(e){if(!(e.status==="ready"&&this.renderedReadyDir===e.dir))switch(this.teardownReady(),this.container.innerHTML="",this.renderedReadyDir=e.status==="ready"?e.dir:null,this.container.classList.add("gl-sidebar"),this.container.style.display="flex",this.container.style.flexDirection="column",this.container.style.height="100%",this.container.style.overflow="hidden",this.contentEl=document.createElement("div"),this.contentEl.className="gl-sidebar__content scroll",this.contentEl.style.flex="1",this.contentEl.style.overflowY="auto",this.contentEl.style.minHeight="0",this.statusBarHandle=Rg(),this.container.appendChild(this.contentEl),this.container.appendChild(this.statusBarHandle.element),e.status){case"loading":this.contentEl.appendChild(ue("Checking repository...")),this.statusBarHandle.setStatus("Checking repository...","info");break;case"no-folder":this.contentEl.appendChild(this.renderMessage("No directory open. Open a project.","info",Uc)),this.statusBarHandle.setStatus("No folder open","info");break;case"multiple-folders":this.contentEl.appendChild(this.renderMessage("Multiple directories open. Select only one.","warning",xi)),this.statusBarHandle.setStatus("Multiple folders open","warning");break;case"not-a-repo":this.contentEl.appendChild(this.renderNotARepo(e.dir)),this.statusBarHandle.setStatus("Not a Git repository","warning");break;case"linked-worktree":this.contentEl.appendChild(this.renderMessage("Linked worktrees are not supported yet. Open the main repository.","warning",xi)),this.statusBarHandle.setStatus("Linked worktree","warning");break;case"ready":this.contentEl.appendChild(this.renderReady(e.dir));break}}renderMessage(e,r="info",n){let i=document.createElement("div");if(i.className=`gl-message gl-message--${r}`,n){let a=document.createElement("span");a.className="gl-message__icon",a.innerHTML=n,a.setAttribute("aria-hidden","true"),i.appendChild(a)}let o=document.createElement("span");return o.className="gl-message__text",o.textContent=e,i.appendChild(o),i}renderNotARepo(e){let r=document.createElement("div");r.className="gl-not-a-repo",r.textContent="The folder currently open doesn't have a Git repository.";let n=document.createElement("div");n.className="gl-not-a-repo__icon",n.innerHTML=pn,r.appendChild(n);let i=document.createElement("button");return i.type="button",i.className="gl-btn gl-btn--secondary",i.textContent="Inicializar reposit\xF3rio",i.addEventListener("click",()=>this.handleInit(e,i)),r.appendChild(i),r}async handleInit(e,r){r.disabled=!0,r.textContent="Starting...";try{await new $t(e).initRepository(ta),await this.repoWatcher.refreshNow()}catch(n){let i=n instanceof Error?n.message:String(n);Xe(`Error while starting: ${i}`)}finally{r.isConnected&&(r.disabled=!1,r.textContent="Initialize repository")}}bindStatusBar(e,r){let n=this.statusBarHandle,i=Qo(e),o=!1,a=0,s=async()=>{let l=++a;try{let d=await ea(i);!o&&l===a&&(n==null||n.showSync(d))}catch(d){console.warn("[GitLens] statusbar:",d)}},c=r.store.subscribe(()=>{s()});return this.reloadSync=()=>{s()},s(),()=>{o=!0,this.reloadSync=null,c()}}renderReady(e){var P;let r=document.createElement("div");r.className="gl-ready";let n=new $t(e);this.activeRepo=n,this.headWatcher=new Pi(n),this.isVisible&&this.headWatcher.start(),this.cleanups.push(this.bindStatusBar(n,this.headWatcher)),this.activeFileWatcher=new Oi;let i=new Ce({title:"Start Guide",defaultOpen:!1,icon:yg,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(i.element);let o=o0(i,n,{onFilesChanged:()=>l.reload()});this.cleanups.push(o.unsubscribe);let a=new Ce({title:"Branch",defaultOpen:!1,icon:pn,accentColor:"var(--accent-color)",highlightOpen:!0});a.setContent(ue("Loading branches...")),r.appendChild(a.element),this.cleanups.push(Bg(a,n,this.headWatcher));let s=new Ce({title:"Changes",defaultOpen:!1,icon:Eg,accentColor:"var(--accent-color)",highlightOpen:!0});s.setContent(ue("Loading changes...")),r.appendChild(s.element);let c=new Ce({title:"Staged Files",defaultOpen:!1,icon:kg,accentColor:"var(--accent-color)",highlightOpen:!0});c.setContent(ue("Loading staged...")),r.appendChild(c.element);let l=Ug(s,c,n,this.headWatcher);this.changesHandle=l,this.cleanups.push(l.unsubscribe);let d=(P=this.statusBarHandle)==null?void 0:P.element;d&&(d.style.cursor="pointer",d.onclick=()=>{s.toggle(!0),s.element.scrollIntoView({block:"nearest"})},this.cleanups.push(()=>{d.style.cursor="",d.onclick=null}));let u=this.statusBarHandle;u==null||u.setDirty(l.dirtyStore.get()),this.cleanups.push(l.dirtyStore.subscribe(B=>u==null?void 0:u.setDirty(B)));let f=new Ce({title:"Author",defaultOpen:!1,icon:Dc,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(f.element);let h=Gg(f,n);this.cleanups.push(h.unsubscribe);let p=new Ce({title:"Commit",defaultOpen:!1,icon:bg,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(p.element);let m=zg(p,n,l.stagedStore,h.isConfigured);this.cleanups.push(m.unsubscribe);let w=new Ce({title:"Commits Recentes",defaultOpen:!1,icon:vg,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(w.element);let g=jg(w,n);this.cleanups.push(g.unsubscribe),this.cleanups.push(m.onCommit(()=>{l.reload(),g.reload()}));let v=new Ce({title:"File History",defaultOpen:!1,icon:Ig,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(v.element);let x=Wg(v,n,this.activeFileWatcher);this.cleanups.push(x.unsubscribe);let S=new Ce({title:"Tags",defaultOpen:!1,icon:ra,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(S.element),S.setContent(ue("Loading tags..."));let k=qg(S,n);this.cleanups.push(k.unsubscribe),this.cleanups.push(m.onCommit(()=>{k.reload()}));let I=new Ce({title:"Remote",defaultOpen:!1,icon:xg,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(I.element);let b=r0(I,n,()=>{var B;return(B=this.reloadSync)==null?void 0:B.call(this)});this.cleanups.push(b.unsubscribe);let E=new Ce({title:"Stashes",defaultOpen:!1,icon:na,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(E.element);let y=i0(E,n);this.cleanups.push(y.unsubscribe);let _=new Ce({title:"Worktree",defaultOpen:!1,icon:pn,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(_.element),this.cleanups.push(l0(_,n).unsubscribe);let C=new Ce({title:"Contributors",defaultOpen:!1,icon:Dc,accentColor:"var(--accent-color)",highlightOpen:!0});r.appendChild(C.element),this.cleanups.push(h0(C,n).unsubscribe);let A=[{title:"Repositories",defaultOpen:!1,icon:Uc,accentColor:"var(--git-ignored)",highlightOpen:!0},{title:"Search & Compare",defaultOpen:!1,icon:Cg,accentColor:"var(--git-ignored)",highlightOpen:!0}];for(let B of A){let F=new Ce(B);F.setContent("Em constru\xE7\xE3o..."),r.appendChild(F.element)}return this.cleanups.push(m.onCommit(()=>{var B;l.reload(),g.reload(),k.reload(),(B=this.onCommitHook)==null||B.call(this)})),r}teardownReady(){var e,r;for(let n of this.cleanups)try{n()}catch(i){console.warn("[Sidebar] erro em cleanup:",i)}this.cleanups=[],(e=this.activeFileWatcher)==null||e.destroy(),this.activeFileWatcher=null,(r=this.headWatcher)==null||r.destroy(),this.headWatcher=null,this.changesHandle=null,this.activeRepo=null}setVisible(e){var r,n;this.isVisible=e,e?(r=this.headWatcher)==null||r.start():(n=this.headWatcher)==null||n.stop()}getActiveRepo(){return this.activeRepo}refreshHeadNow(){var e,r,n;(e=this.headWatcher)==null||e.tick(),(r=this.changesHandle)==null||r.reload(),(n=this.reloadSync)==null||n.call(this)}destroy(){this.teardownReady(),this.unsubscribeRepo(),this.repoWatcher.destroy()}};function p0(t){if(t==="")return[];let e=t.split(`
`);return e[e.length-1]===""&&e.pop(),e}function m0(t,e){let r=p0(t),n=p0(e),i=0;for(;i<r.length&&i<n.length&&r[i]===n[i];)i++;let o=0;for(;o<r.length-i&&o<n.length-i&&r[r.length-1-o]===n[n.length-1-o];)o++;let a=r.slice(i,r.length-o),s=n.slice(i,n.length-o),c=s.length+1;if((a.length+1)*c>2e6)return null;let l=new Uint32Array((a.length+1)*c);for(let p=a.length-1;p>=0;p--)for(let m=s.length-1;m>=0;m--)l[p*c+m]=a[p]===s[m]?l[(p+1)*c+m+1]+1:Math.max(l[(p+1)*c+m],l[p*c+m+1]);let d=p=>({type:" ",text:p}),u=r.slice(0,i).map(d),f=0,h=0;for(;f<a.length||h<s.length;)f<a.length&&h<s.length&&a[f]===s[h]?(u.push(d(a[f])),f++,h++):f<a.length&&(h===s.length||l[(f+1)*c+h]>=l[f*c+h+1])?u.push({type:"-",text:a[f++]}):u.push({type:"+",text:s[h++]});return u.concat(r.slice(r.length-o).map(d))}function g0(t,e=3){let r=new Array(t.length).fill(!1);t.forEach((i,o)=>{if(i.type!==" ")for(let a=Math.max(0,o-e);a<=Math.min(t.length-1,o+e);a++)r[a]=!0});let n=[];return t.forEach((i,o)=>{var a;r[o]?n.push(i):((a=n[n.length-1])==null?void 0:a.type)!=="gap"&&n.push({type:"gap",text:"\u22EF"})}),n}function w0(t){return t.query.trim()!==""||t.author!==""}function y0(t,e,{refs:r,tags:n}){let i=t.author.email.trim().toLowerCase();if(e.author&&i!==e.author)return!1;let o=e.query.trim().toLowerCase();return!o||t.oid.startsWith(o)?!0:[t.message,t.author.name,i,...r.get(t.oid)??[],...n.get(t.oid)??[]].some(a=>a.toLowerCase().includes(o))}function v0(t){let e=new Map;for(let o of t)e.set(o.oid,o);let r=new Map;for(let o of e.values())for(let a of new Set(o.parent??[]))e.has(a)&&r.set(a,(r.get(a)??0)+1);let n=[...e.values()].filter(o=>!r.has(o.oid)),i=[];for(;n.length>0;){let o=0;for(let s=1;s<n.length;s++)n[s].author.timestamp>n[o].author.timestamp&&(o=s);let[a]=n.splice(o,1);i.push(a);for(let s of new Set(a.parent??[])){let c=e.get(s);if(!c)continue;let l=(r.get(s)??0)-1;r.set(s,l),l===0&&n.push(c)}}return i}function b0(t){let e=t.indexOf(null);return e===-1?t.length:e}function x0(t){let e=[],r=0;return t.map(n=>{let i=[],o=e.findIndex(l=>(l==null?void 0:l.oid)===n.oid),a=o===-1?b0(e):o,s=o===-1?r++:e[a].color,c=a+1;for(e.forEach((l,d)=>{if(!l)return;let u=l.oid===n.oid?a:d;i.push({half:"top",from:d,to:u,color:l.color}),c=Math.max(c,d+1)}),e.forEach((l,d)=>{(l==null?void 0:l.oid)===n.oid&&(e[d]=null)}),e.forEach((l,d)=>{l&&i.push({half:"bottom",from:d,to:d,color:l.color})}),[...new Set(n.parent??[])].forEach((l,d)=>{let u=a;d>0?(u=e.findIndex(f=>(f==null?void 0:f.oid)===l),u===-1&&(u=b0(e),e[u]={oid:l,color:r++})):e[a]={oid:l,color:s},i.push({half:"bottom",from:a,to:u,color:e[u].color}),c=Math.max(c,u+1)});e.length>0&&!e[e.length-1];)e.pop();return{commit:n,lane:a,color:s,segments:i,width:c}})}var rl=50,Ca=44,wn=14,xk=24,_k=28,_0=["#4a9eff","#f06c8a","#3ccb7f","#e2b93d","#b07cff","#ff8c42"],nl="http://www.w3.org/2000/svg",Sa=t=>_0[t%_0.length];async function Ek(t,e){var u;let n=["HEAD",...await t.listBranches()].map(f=>({name:f,ref:f})),i=await Ea(()=>{var f;return(f=t.upstream)==null?void 0:f.call(t)},null);i!=null&&i.ref.startsWith("refs/remotes/")&&n.push(i);let[o,a,s,c]=await Promise.all([Promise.all(n.map(({ref:f})=>t.log({ref:f,depth:e}).catch(()=>[]))),Ea(()=>{var f;return(f=t.currentBranch)==null?void 0:f.call(t)},null),Ea(()=>{var f;return(f=t.listTagTargets)==null?void 0:f.call(t)},[]),Ea(()=>{var f;return(f=t.syncState)==null?void 0:f.call(t)},null)]),l=new Map;n.forEach(({name:f},h)=>{let p=o[h][0];h===0||!p||l.set(p.oid,[...l.get(p.oid)??[],f])});let d=new Map;for(let f of s)d.set(f.oid,[...d.get(f.oid)??[],f.name]);return{rows:x0(v0(o.flat())),refs:l,tags:d,current:a,sync:c,headOid:((u=o[0][0])==null?void 0:u.oid)??null,hasMore:o.some(f=>f.length===e)}}async function Ea(t,e){try{return await t()??e}catch{return e}}function kk(t){if(!t)return"";let{sync:e}=t;return(e==null?void 0:e.kind)==="none"?"":(e==null?void 0:e.kind)==="publish"?"Branch not published":(e==null?void 0:e.kind)!=="tracking"?"Could not calculate pending commits.":`\u2191${e.ahead} to push \xB7 \u2193${e.behind} to pull (since last fetch)`}function X(t,e,r){let n=document.createElement(t);return n.style.cssText=e,r!==void 0&&(n.textContent=r),n}function Ck(t,e){let r=document.createElementNS(nl,"svg");r.setAttribute("width",String(e*wn)),r.setAttribute("height",String(Ca)),r.style.flexShrink="0",r.style.overflow="visible";let n=a=>a*wn+wn/2,i=Ca/2;for(let a of t.segments){let[s,c]=a.half==="top"?[0,i]:[i,Ca],l=(s+c)/2,d=document.createElementNS(nl,"path");d.setAttribute("d",`M ${n(a.from)} ${s} C ${n(a.from)} ${l} ${n(a.to)} ${l} ${n(a.to)} ${c}`),d.setAttribute("stroke",Sa(a.color)),d.setAttribute("stroke-width","2"),d.setAttribute("fill","none"),d.setAttribute("stroke-linecap","square"),r.appendChild(d)}let o=document.createElementNS(nl,"circle");return o.setAttribute("cx",String(n(t.lane))),o.setAttribute("cy",String(i)),o.setAttribute("r","4"),o.setAttribute("fill",Sa(t.color)),r.appendChild(o),r}function ka(t,e,r=""){return X("span",`border:1px solid ${e};border-radius:8px;padding:0 6px;font-size:10px;${r}`,t)}function Sk(t,e,r){let{commit:n}=t,i=Sa(t.color),o=`background:${i};color:#fff;font-weight:bold;`,a=X("div",`display:flex;align-items:center;gap:6px;height:${Ca}px;padding:0 8px;`);a.appendChild(Ck(t,e)),a.appendChild(Mt(n.author.name,n.author.email,xk));let s=X("div","flex:1;min-width:0;"),c=X("div","display:flex;gap:4px;align-items:center;white-space:nowrap;font-size:13px;");r.detachedHead&&c.appendChild(ka("HEAD",i,o));for(let u of r.branches)c.appendChild(u===r.current?ka(`\u25CF ${u}`,i,o):ka(u,i));for(let u of r.tags)c.appendChild(ka(`\u{1F3F7} ${u}`,i,"border-style:dashed;"));if(r.mark){let u=X("b",`color:${i};`,r.mark);u.title=r.mark==="\u2191"?"To push":"To pull",c.appendChild(u)}c.appendChild(X("span","overflow:hidden;text-overflow:ellipsis;",n.message.split(`
`)[0]));let l=new Date(n.author.timestamp*1e3).toLocaleDateString(),d=X("div","font-size:11px;opacity:0.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",`${n.oid.slice(0,7)} \xB7 ${n.author.name} \xB7 ${l}`);return s.append(c,d),a.appendChild(s),a}var Tk={added:["A","#3ccb7f"],modified:["M","#e2b93d"],deleted:["D","#f06c8a"]},il=20,Ak=2e5,ol=500,Ik={"+":"background:rgba(60,203,127,0.18);","-":"background:rgba(240,108,138,0.18);"," ":"",gap:"opacity:0.5;text-align:center;"};async function Rk(t,e,r,n){n.textContent="Loading diff...";try{let{before:i,after:o}=await t.fileVersions(e,r),a=[i,o].filter(d=>d!==null);if(a.some(d=>d.length>Ak)){n.textContent="File too large to show diff.";return}if(a.some(d=>d.includes(0))){n.textContent="Binary file.";return}let s=d=>d?new TextDecoder().decode(d):"",c=m0(s(i),s(o));if(!c){n.textContent="Change too large to show diff.";return}if(!c.some(d=>d.type!==" ")){n.textContent="No text changes.";return}let l=g0(c);n.replaceChildren();for(let d of l.slice(0,ol)){let u=d.type==="gap"?"":`${d.type} `;n.appendChild(X("div",Ik[d.type],u+d.text))}l.length>ol&&n.appendChild(X("div","opacity:0.6;",`Diff truncated at ${ol} lines.`))}catch(i){console.error("[CommitGraph] diff failed:",i),n.textContent="Could not load diff."}}function E0(t,e,r){let[n,i]=Tk[r.status],o=X("div",""),a=X("div","display:flex;gap:6px;padding:5px 0;");a.append(X("b",`color:${i};`,n),X("span","min-width:0;",r.path)),o.appendChild(a);let s=null;return a.addEventListener("click",()=>{if(s){s.remove(),s=null;return}s=X("div","font-family:monospace;font-size:11px;white-space:pre-wrap;border:1px solid rgba(128,128,128,0.4);border-radius:4px;padding:4px;"),o.appendChild(s),Rk(t,e,r.path,s)}),o}function Pk(t,e,r,n){let{commit:i}=t,o=X("div","display:flex;gap:6px;padding:0 8px;"),a=X("div",`position:relative;flex-shrink:0;width:${e*wn}px;`);for(let p of t.segments){if(p.half!=="bottom")continue;let m=p.to*wn+wn/2-1;a.appendChild(X("span",`position:absolute;top:0;bottom:0;width:2px;left:${m}px;background:${Sa(p.color)};`))}let s=X("div","flex:1;min-width:0;font-size:12px;padding:4px 0 12px;overflow-wrap:anywhere;user-select:text;"),c=new Date(i.author.timestamp*1e3).toLocaleString(),l=i.message.trim(),d=l.split(`
`).slice(1).join(`
`).trim(),u=n?l:d;u&&s.appendChild(X("div","white-space:pre-wrap;font-size:13px;margin-bottom:8px;",u));let f=X("div","display:flex;align-items:center;gap:8px;opacity:0.6;");f.append(Mt(i.author.name,i.author.email,_k),X("span","",`${i.author.name} <${i.author.email}>`)),s.append(f,X("div","opacity:0.6;",c),X("div","opacity:0.6;",i.oid));let h=X("div","margin-top:8px;","Loading files...");return s.appendChild(h),r.changedFiles(i.oid).then(p=>{var w;let m=(((w=i.parent)==null?void 0:w.length)??0)>1?" (relative to first parent)":"";h.replaceChildren(X("div","font-weight:bold;",`${p.length} file(s) changed${m}`));for(let g of p.slice(0,il))h.appendChild(E0(r,i.oid,g));if(p.length>il){let g=X("button","display:block;margin:8px 0;padding:6px 12px;",`Show all (${p.length})`);g.addEventListener("click",()=>{g.remove();for(let v of p.slice(il))h.appendChild(E0(r,i.oid,v))}),h.appendChild(g)}},p=>{console.error("[CommitGraph] failed to list files:",p),h.textContent="Could not list files."}),o.append(a,s),o}function k0(t){let e=0,r={query:"",author:""};async function n(i,o=rl){var c;let a=++e,s=l=>t.replaceChildren(X("p","padding:16px;text-align:center;",l));if(!i){s("No active repository. Open the Git Lens tab and try again.");return}o===rl&&s("Loading histories...");try{let{rows:l,refs:d,tags:u,current:f,sync:h,headOid:p,hasMore:m}=await Ek(i,o);if(a!==e)return;if(l.length===0){s("No commits yet.");return}let w=Math.max(...l.map(F=>F.width)),g=X("div",""),v=((c=h==null?void 0:h.sync)==null?void 0:c.kind)==="tracking"?h.sync:null,x=new Set(v==null?void 0:v.aheadOids),S=new Set(v==null?void 0:v.behindOids),k=(F,q)=>{let z=X("div",""),j=F.commit.oid,Se={branches:d.get(j)??[],tags:u.get(j)??[],current:f,detachedHead:f===null&&j===p,mark:x.has(j)?"\u2191":S.has(j)?"\u2193":null},L=Sk(F,q,Se),$=null;return L.addEventListener("click",()=>{var H,U;if($)$.remove(),$=null;else{let V=(U=(H=L.lastElementChild)==null?void 0:H.firstElementChild)==null?void 0:U.lastElementChild,te=!!V&&V.scrollWidth>V.clientWidth;$=Pk(F,q,i,te),z.appendChild($)}}),z.appendChild(L),z},I=X("div","font-size:13px;opacity:0.6;"),b=()=>{let F=w0(r),q=F?l.filter(z=>y0(z.commit,r,{refs:d,tags:u})):l;g.replaceChildren(...q.map(z=>F?k({...z,lane:0,width:1,segments:[]},1):k(z,w))),I.textContent=F?`${q.length} of ${l.length} commits`:`${l.length} commits`,F&&q.length===0&&g.appendChild(X("p","padding:16px;text-align:center;",`No matches in ${l.length} loaded commits.`))},E="width:100%;box-sizing:border-box;padding:8px;margin-bottom:6px;border-radius:6px;border:1px solid var(--border-color);background:var(--primary-color);color:var(--primary-text-color);",y=X("div","position:sticky;top:0;z-index:1;padding:8px;background:var(--secondary-color);"),_=X("input",E);_.type="search",_.placeholder="Search message, author, hash, branch or tag",_.value=r.query,_.addEventListener("input",()=>{r.query=_.value,b()});let C=ba(l.map(F=>({commit:F.commit}))),A=X("select",E);A.appendChild(new Option("All authors",""));for(let F of C)F.email&&A.appendChild(new Option(`${F.name} (${F.commits})`,F.email));C.some(F=>F.email===r.author)||(r.author=""),A.value=r.author,A.addEventListener("change",()=>{r.author=A.value,b()}),y.append(_,A,I);let P=kk(h);P&&y.appendChild(X("div","font-size:13px;opacity:0.6;",P)),b();let B=[y,g];if(m){let F=X("button","display:block;margin:12px auto;padding:8px 16px;","Load more");F.addEventListener("click",()=>{n(i,o+rl)}),B.push(F)}t.replaceChildren(...B)}catch(l){if(a!==e)return;console.error("[CommitGraph] failed to load:",l),s("Could not load history.")}}return{load:n}}var C0="commits-graph-page";function S0(t){let e=acode.require("page"),r=acode.require("actionStack"),n=!1,i,o=tag("span",{className:"icon  arrow_back",dataset:{action:"back-btn"},onclick:()=>l()});i=e("Commits Graph",{lead:o});let a=tag("div",{className:"commits-graph-page__body scroll"});a.style.cssText="height:100%;overflow-y:auto;",i.appendBody(a);let s=k0(a);function c(){n||(n=!0,r.push({id:C0,action:l}),app.append(i),s.load(t()).catch(d=>console.error("[GitLens] load:",d)))}function l(){n&&(n=!1,r.remove(C0),i.hide())}return{page:i,open:c,close:l}}var al=[{key:"userName",label:"Nome (git config)",type:"text"},{key:"userEmail",label:"Email (git config)",type:"email"},{key:"defaultRemote",label:"Remote padr\xE3o",type:"text"},{key:"defaultBranch",label:"Branch padr\xE3o",type:"text"},{key:"gitlabHost",label:"Host do GitLab",type:"text"},{key:"autoFetchInterval",label:"Intervalo de fetch (ms)",type:"number"},{key:"diffTool",label:"Ferramenta de diff",type:"text"},{key:"excludeGlobs",label:"Pastas fora do scan",type:"text"},{key:"blameEnabled",label:"Blame no editor",type:"boolean"},{key:"changeMarks",label:"Marcas de mudan\xE7a no editor",type:"boolean"},{key:"showBlameInline",label:"Blame no fim da linha",type:"boolean"},{key:"blameGutterPosition",label:"Barras do blame na margem",type:"select",options:[["left","Borda esquerda"],["inner","Junto ao c\xF3digo"],["off","Ocultas"]]},{key:"showAvatarPhotos",label:"Author photos (Gravatar / GitHub)",type:"boolean"},{key:"enableStatusBar",label:"Status bar",type:"boolean"},{key:"enableNotifications",label:"Notifica\xE7\xF5es",type:"boolean"},{key:"githubToken",label:"Token do GitHub",type:"password"},{key:"gitlabToken",label:"Token do GitLab",type:"password"}];var M0=at(vn());var dl=at(vn());var sl=class extends Error{constructor(...e){super(...e)}};function je(t,e="Unknown Error"){return class extends sl{constructor(...r){super(...r),this.code=t,this.name=t,this.message?this.message=t+": "+this.message:this.message=t+": "+Ok(this.code,e)}}}var T0=je("EEXIST","File or directory already exists."),Si=je("ENOENT","No such file or directory."),A0=je("ENOTDIR","Expected a directory but found a file."),FA=je("ENOTEMPTY","Directory is not empty."),LA=je("ETIMEDOUT","Operation timed out."),HA=je("EACCES","Permission denied."),DA=je("EISDIR","Expected a file but found a directory."),UA=je("REPO_ERROR"),GA=je("NO_FOLDER_SELECTED","No folder is currently selected."),zA=je("MULTIPLE_FOLDER_SELECTED","Multiple folders are selected."),jA=je("REPO_NOT_FOUND","Git repository not found."),WA=je("REPO_NOT_INITIALIZED","Git repository not initialized."),qA=je("REPO_HAS_INITIALIZED","The selected folder is already a Git repository. Please refresh.");function Ok(t,e="Unknown error"){switch(t){case"REPO_ERROR":return"Repository Error";case"NO_FOLDER_SELECTED":return"No folder is currently selected.";case"MULTIPLE_FOLDER_SELECTED":return"Multiple folders are selected.";case"REPO_NOT_FOUND":return"Git repository not found.";case"REPO_NOT_INITIALIZED":return"Git repository not initialized.";case"REPO_HAS_INITIALIZED":return"The selected folder is already a Git repository. Please refresh.";case"EEXIST":return"File or directory already exists.";case"ENOENT":return"No such file or directory.";case"ENOTDIR":return"Expected a directory but found a file.";case"ENOTEMPTY":return"Directory is not empty.";case"ETIMEDOUT":return"Operation timed out.";case"EACCES":return"Permission denied.";case"EISDIR":return"Expected a file but found a directory.";default:return e}}var Bk=acode.require("fsOperation");function $0(){try{return localStorage.getItem("GitLensAcode_DebugFs")==="1"}catch{return!1}}function oe(...t){$0()&&console.log(...t)}function I0(...t){$0()&&console.warn(...t)}var cl=15e3;function R0(t){return(t==null?void 0:t.code)==="ETIMEDOUT"}function Ft(t){let e=Bk(t);return new Proxy(e,{get(r,n){let i=r[n];return typeof i!="function"?i:(...o)=>{let a=`${String(n)}() em uri="${t}"`,s,c=new Promise((l,d)=>{s=setTimeout(()=>{console.error(`[fileSystem TIMEOUT] ${a} n\xE3o respondeu em ${cl/1e3}s \u2014 prov\xE1vel IPC nativa presa (SAF).`);let u=new Error(`Tempo esgotado: ${a} (${cl/1e3}s)`);u.code="ETIMEDOUT",d(u)},cl)});return Promise.race([new Promise(l=>l(i.apply(r,o))),c]).finally(()=>clearTimeout(s))}}})}function Tr(t,e,...r){return t=ne.normalize(t),(typeof e>"u"||typeof e=="function")&&(e={}),typeof e=="string"&&(e={encoding:e}),[t,e,...r]}function P0(t,e,r,...n){return t=ne.normalize(t),(typeof r>"u"||typeof r=="function")&&(r={}),typeof r=="string"&&(r={encoding:r}),[t,e,r,...n]}function O0(t,e,...r){return[ne.normalize(t),ne.normalize(e),...r]}var ll=0;function $k(t){let e=t,r=e.size??e.length??0,n=Number(e.modifiedDate||e.lastModified||0);return n>0||(ll=Math.max(ll+1e3,Date.now()),n=ll),{type:t.isDirectory?"dir":"file",mode:438,size:r,ino:0,mtimeMs:n,ctimeMs:n,uid:1,gid:1,dev:1,isFile:()=>t.isFile,isDirectory:()=>t.isDirectory,isSymbolicLink:()=>!1}}function Nk(t){return new Uint8Array(dl.Buffer.from(t,"utf8"))}function B0(t){let e=t instanceof Uint8Array?t:new Uint8Array(t);return dl.Buffer.from(e).toString("utf8")}var Ta=class{constructor(){this.readFile=this._wrap(this.readFile,P0),this.writeFile=this._wrap(this.writeFile,P0),this.unlink=this._wrap(this.unlink,Tr),this.readdir=this._wrap(this.readdir,Tr),this.mkdir=this._wrap(this.mkdir,Tr),this.rmdir=this._wrap(this.rmdir,Tr),this.rename=this._wrap(this.rename,O0),this.stat=this._wrap(this.stat,Tr),this.lstat=this._wrap(this.lstat,Tr),this.readlink=this._wrap(this.readlink,Tr),this.symlink=this._wrap(this.symlink,O0)}_wrap(e,r){return async(...n)=>{let i=n;n=r(...n);try{return await e.apply(this,n)}catch(o){throw o}}}async readFile(e,r){let n=typeof r=="string"?r:r==null?void 0:r.encoding;if(n&&n!=="utf8")throw new Error('Only "utf8" encoding is supported in readFile');let i,o=null;oe(`[PromiseFs.readFile] path="${e}" encoding="${n}"`);try{if(o=await this._stat(e),!o.exists)throw oe(`[PromiseFs.readFile] path="${e}" n\xE3o existe (via _stat) \u2014 ENOENT direto, sem chamar o nativo`),new Si(e);let a=ne.pathToUri(e);oe("[PromiseFs.readFile] stat=",o,`uri="${a}"`);let s=await Ft(a).readFile();i=new Uint8Array(s),oe(`[PromiseFs.readFile] sucesso, ${i.byteLength} bytes lidos`)}catch(a){throw typeof a=="string"&&a.includes("EISDIR")?new Si(e):a}return n==="utf8"?B0(i):(i.toString=()=>B0(i),i)}async writeFile(e,r,n){typeof r=="string"&&(r=Nk(r)),oe(`[PromiseFs.writeFile] path="${e}" bytes=${r.byteLength}`);let i=ne.pathToUri(e);try{let o=await Ft(i).exists();oe(`[PromiseFs.writeFile] uri="${i}" exists=${o}`),o||(oe("[PromiseFs.writeFile] arquivo n\xE3o existe, criando via createFile()"),await this.createFile(e));let a=r,s=a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer:a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength);await Ft(i).writeFile(s),oe("[PromiseFs.writeFile] sucesso")}catch(o){throw console.error(`[PromiseFs.writeFile] falhou para uri="${i}":`,o),o}}async unlink(e,r){oe(`[PromiseFs.unlink] path="${e}"`);try{let n=await this._stat(e);if(oe("[PromiseFs.unlink] stat=",n),n.exists){let i=ne.pathToUri(e);oe(`[PromiseFs.unlink] deletando uri="${i}"`),await Ft(i).delete(),oe("[PromiseFs.unlink] sucesso")}else oe("[PromiseFs.unlink] path n\xE3o existe, nada a fazer")}catch(n){let i=n instanceof Error?n:new Error(String(n));throw i.message=`[PromiseFs.unlink()] ${i.message}`,console.error("[PromiseFs.unlink] erro:",i),i}}async readdir(e,r){oe(`[PromiseFs.readdir] path="${e}"`);let n=await this._stat(e);if(oe("[PromiseFs.readdir] stat=",n),!n.isDirectory)throw new A0;let i=ne.pathToUri(e);try{let a=(await Ft(i).lsDir()).map(s=>s.name);return oe(`[PromiseFs.readdir] uri="${i}" -> ${a.length} itens:`,a),a}catch(o){throw console.error(`[PromiseFs.readdir] falhou para uri="${i}":`,o),o}}async mkdir(e,r){oe(`[PromiseFs.mkdir] path="${e}"`);let n=await this._stat(e);if(oe("[PromiseFs.mkdir] stat=",n),n.exists)throw new T0;let i=ne.dirname(e),o=ne.basename(e),a=ne.pathToUri(i);oe(`[PromiseFs.mkdir] dirnamePath="${i}" dirnameUri="${a}" basename="${o}"`);try{let s=await Ft(a).createDirectory(o);return oe("[PromiseFs.mkdir] sucesso, result=",s),s}catch(s){throw console.error(`[PromiseFs.mkdir] falhou em dirnameUri="${a}" basename="${o}":`,s),typeof s=="string"&&s.includes("java.io.FileNotFoundException")?new Si:s}}async rmdir(e,r){return oe(`[PromiseFs.rmdir] path="${e}" (delegando para unlink)`),await this.unlink(e,r)}async rename(e,r){oe(`[PromiseFs.rename] oldPath="${e}" newPath="${r}"`);let n=ne.basename(r),i=await this._stat(e);oe("[PromiseFs.rename] entry=",i,`basename="${n}"`);try{await Ft(i.url).renameTo(n),oe("[PromiseFs.rename] sucesso")}catch(o){throw console.error("[PromiseFs.rename] falhou:",o),o}}async _stat(e){let r;try{r=ne.pathToUri(e)}catch(a){return I0(`[PromiseFs._stat] path n\xE3o resolv\xEDvel ("${e}"), tratando como inexistente:`,(a==null?void 0:a.message)??a),{name:ne.basename(e),url:"",isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}oe(`[PromiseFs._stat] path="${e}" uri="${r}"`);let n=Ft(r),i;try{let s=await n.stat();if(s.exists!==!1&&(s.isFile||s.isDirectory))return{...s,exists:!0}}catch(a){if(R0(a))throw a;i=a}let o=!1;try{o=await n.exists()}catch(a){if(R0(a))throw a;I0(`[PromiseFs._stat] exists() falhou (tratando como inexistente) para uri="${r}":`,a)}if(o){if(i)throw i;return{...await n.stat(),exists:!0}}return{name:ne.basename(e),url:r,isFile:!1,isDirectory:!1,isLink:!1,size:0,modifiedDate:0,canRead:!1,canWrite:!1,exists:!1}}async stat(e,r){oe(`[PromiseFs.stat] path="${e}"`);let n=await this._stat(e);if(!n.exists)throw new Si;return $k(n)}async lstat(e,r){return await this.stat(e)}symlink(e,r){throw new Error("symlink not supported.")}readlink(e,r){throw new Error("readlink not supported")}async createFile(e){let r=ne.dirname(e),n=ne.basename(e),i=ne.pathToUri(r);oe(`[PromiseFs.createFile] path="${e}" dirnamePath="${r}" dirnameUri="${i}" filename="${n}"`);try{let o=await Ft(i).createFile(n,"");return oe("[PromiseFs.createFile] sucesso, result=",o),o}catch(o){throw console.error(`[PromiseFs.createFile] falhou em dirnameUri="${i}" filename="${n}":`,o),o}}};var N0=Mk;function Mk(t){var e,r;if(typeof t!="function")throw new Error("expected a function but got "+t);return function(){return e||(e=!0,r=t.apply(this,arguments),t=void 0),r}}function Lt(t,e=void 0){typeof t=="function"&&(e=t);let r=e;return e=N0((i,...o)=>(i&&console.error("[FileSystem.wrapCallback] callback recebeu erro:",i),r==null?void 0:r(i,...o))),[(...i)=>e(null,...i),e]}var Aa=class{constructor(){this.promises=new Ta,this.readFile=this.readFile.bind(this),this.writeFile=this.writeFile.bind(this),this.unlink=this.unlink.bind(this),this.readdir=this.readdir.bind(this),this.mkdir=this.mkdir.bind(this),this.rmdir=this.rmdir.bind(this),this.rename=this.rename.bind(this),this.stat=this.stat.bind(this),this.lstat=this.lstat.bind(this),this.symlink=this.symlink.bind(this),this.readlink=this.readlink.bind(this)}writeFile(e,r,n,i){let[o,a]=Lt(n,i);this.promises.writeFile(e,r,n).then(o).catch(a)}readFile(e,r,n){let[i,o]=Lt(r,n);this.promises.readFile(e,r).then(i).catch(o)}unlink(e,r){let[n,i]=Lt(void 0,r);this.promises.unlink(e).then(n).catch(i)}readdir(e,r,n){let[i,o]=Lt(r,n);this.promises.readdir(e,r).then(i).catch(o)}mkdir(e,r,n){let[i,o]=Lt(r,n);this.promises.mkdir(e,r).then(i).catch(o)}rmdir(e,r,n){let[i,o]=Lt(r,n);this.promises.rmdir(e,r).then(i).catch(o)}rename(e,r,n){let[i,o]=Lt(n);this.promises.rename(e,r).then(i).catch(o)}stat(e,r,n){let[i,o]=Lt(r,n);this.promises.stat(e,r).then(i).catch(o)}lstat(e,r,n){let[i,o]=Lt(r,n);this.promises.lstat(e,r).then(i).catch(o)}symlink(e,r,n){throw new Error("symlink not supported.")}readlink(e,r,n){throw new Error("readlink not supported.")}};function F0(){if(window.Buffer||(window.Buffer=M0.Buffer),!window.fs)try{let t=new Aa;window.fs=t,window.pfs=t.promises,console.log("\u2705 Git environment configured successfully")}catch(t){console.error("\u274C Failed to setup Git environment:",t),window.fs={promises:{readFile:async()=>{throw new Error("FS not available")},writeFile:async()=>{throw new Error("FS not available")}}}}}function L0(t){let e=acode.require("commands"),r=acode.require("palette"),n=()=>((async()=>{var o,a;let i;try{i=await Promise.resolve(t.getItems())}catch(s){console.error(`[${t.name}] failed to load items:`,s),(o=window.toast)==null||o.call(window,"Error loading list",2500);return}if(i.length===0){(a=window.toast)==null||a.call(window,t.placeholder??"No items found",2500);return}r(()=>i,s=>{t.onSelect(s)},t.placeholder??"Select...")})(),!0);return e.addCommand({name:t.name,description:t.description,bindKey:t.bindKey,exec:n}),()=>{e.removeCommand(t.name)}}function Ti(t,e,r={}){let n=new Map,i=p=>{let m=r.ignoreWhitespace?p.replace(/\s+/g,""):p,w=n.get(m);return w===void 0&&(w=n.size,n.set(m,w)),w},o=Int32Array.from(t,p=>i(p)),a=Int32Array.from(e,p=>i(p)),s=new Int32Array(a.length).fill(-1),c=Math.min(o.length,a.length),l=0;for(;l<c&&o[l]===a[l];)s[l]=l,l++;let d=0;for(;d<c-l&&o[o.length-1-d]===a[a.length-1-d];)s[a.length-1-d]=o.length-1-d,d++;let u=o.length-l-d,f=a.length-l-d;if(u===0||f===0)return s;let h=Fk(o,l,u,a,l,f,r.maxEditDistance??1e3);for(let p=0;p<f;p++){let m=h[p];m>=0&&(s[l+p]=l+m)}return s}function Fk(t,e,r,n,i,o,a){let s=new Int32Array(o).fill(-1),c=Math.min(r+o,a),l=c+1,d=new Int32Array(2*c+3),u=[],f=-1;for(let m=0;m<=c&&f<0;m++){u.push(d.slice(l-m,l+m+2));for(let w=-m;w<=m;w+=2){let g=w===-m||w!==m&&d[l+w-1]<d[l+w+1]?d[l+w+1]:d[l+w-1]+1,v=g-w;for(;g<r&&v<o&&t[e+g]===n[i+v];)g++,v++;if(d[l+w]=g,g>=r&&v>=o){f=m;break}}}if(f<0)return s;let h=r,p=o;for(let m=f;m>0;m--){let w=u[m],g=h-p,x=g===-m||g!==m&&w[g-1+m]<w[g+1+m]?g+1:g-1,S=w[x+m],k=S-x;for(;h>S&&p>k;)h--,p--,s[p]=h;h=S,p=k}for(;h>0&&p>0;)h--,p--,s[p]=h;return s}var Ye=class extends Error{constructor(e,r){super(r),this.name="BlameError",this.code=e}};var H0=new TextDecoder("utf-8"),hl=t=>{if(t.length===0)return[];let e=t.split(/\r\n|\n|\r/);return e.length>0&&e[e.length-1]===""&&e.pop(),e},ul=()=>typeof performance<"u"?performance.now():Date.now(),Lk=()=>new Promise(t=>setTimeout(t,0));function fl(t){if(t!=null&&t.aborted)throw new Ye("ABORTED","blame cancelled")}function D0(t){let e=[],r=0;for(let n=1;n<=t.length;n++)(n===t.length||t[n]!==t[r])&&(e.push({start:r,end:n,oid:t[r]}),r=n);return e}function Hk(t){let e=t.commit.message.replace(/\s+$/,"");return{oid:t.oid,shortOid:t.oid.slice(0,7),authorName:t.commit.author.name,authorEmail:t.commit.author.email,timestamp:t.commit.author.timestamp,summary:e.split(`
`,1)[0].trim(),message:e}}async function U0(t,e,r={}){let n=r.maxDepth??200,i=!!r.ignoreWhitespace,{signal:o}=r,a=await t.resolveHead();fl(o);let s=await t.log(e,n+1);if(fl(o),s.length===0)throw new Ye("NO_HISTORY","file with no history (never committed)");let c=s.length>n||s[s.length-1].boundary===!0;s.length>n&&(s.length=n);let l=await t.readFileAt(s[0].oid,e);if(!l)throw new Ye("NO_HISTORY","file does not exist in the latest version");let d=hl(H0.decode(l)),u=d.length,f=new Array(u).fill(null),h=Int32Array.from({length:u},(x,S)=>S),p=u,m=d,w=ul();for(let x=0;x<s.length&&p>0;x++){let S=s[x],k=s[x+1];if(!k){for(let y=0;y<u;y++)h[y]>=0&&(f[y]=S.oid,h[y]=-1);p=0;break}let I=await t.readFileAt(k.oid,e);fl(o);let b=I?hl(H0.decode(I)):[],E=Ti(b,m,{ignoreWhitespace:i});for(let y=0;y<u;y++){let _=h[y];if(_<0)continue;let C=E[_];C<0?(f[y]=S.oid,h[y]=-1,p--):h[y]=C}m=b,ul()-w>12&&(await Lk(),w=ul())}let g=new Set;for(let x of f)x&&g.add(x);let v={};for(let x of s)g.has(x.oid)&&(v[x.oid]=Hk(x));return{filepath:e,headOid:a,lines:d,lineOids:f,blocks:D0(f),commits:v,truncated:c,hasWorkingChanges:!1}}function G0(t,e,r={}){let n=hl(e),i=Ti(t.lines,n,{ignoreWhitespace:r.ignoreWhitespace}),o=new Array(n.length),a=!1;for(let s=0;s<n.length;s++){let c=i[s];if(c>=0){let l=t.lineOids[c];o[s]=l,(s>=t.lineOids.length||l!==t.lineOids[s])&&(a=!0)}else o[s]=null,a=!0}return n.length!==t.lines.length&&(a=!0),a?{...t,lines:n,lineOids:o,blocks:D0(o),hasWorkingChanges:!0}:t}function Dk(t,e){return e?new Promise((r,n)=>{let i=()=>n(new Ye("ABORTED","blame cancelado"));if(e.aborted){i();return}e.addEventListener("abort",i,{once:!0}),t.then(r,n).finally(()=>e.removeEventListener("abort",i))}):t}var Ia=class{constructor(e,r={}){this.cache=new Map;this.inFlight=new Map;this.noHistory=new Set;this.source=e,this.maxDepth=r.maxDepth??200,this.ignoreWhitespace=!!r.ignoreWhitespace,this.cacheSize=r.cacheSize??8}async get(e,r={}){let i=`${await this.source.resolveHead()}|${this.ignoreWhitespace?1:0}|${e}`;if(this.noHistory.has(i))throw new Ye("NO_HISTORY","file with no history");let o=this.cache.get(i);if(o)this.cache.delete(i),this.cache.set(i,o);else{let a=this.inFlight.get(i);a||(a=U0(this.source,e,{maxDepth:this.maxDepth,ignoreWhitespace:this.ignoreWhitespace}).then(s=>(this.store(i,s),s)).catch(s=>{throw s instanceof Ye&&s.code==="NO_HISTORY"&&this.noHistory.add(i),s}).finally(()=>{this.inFlight.delete(i)}),this.inFlight.set(i,a)),o=await Dk(a,r.signal)}return r.workingText===void 0?o:G0(o,r.workingText,{ignoreWhitespace:this.ignoreWhitespace})}headOid(){return this.source.resolveHead()}invalidate(e){let r=e?`|${e}`:null,n=i=>!r||i.endsWith(r);for(let i of Array.from(this.cache.keys()))n(i)&&this.cache.delete(i);for(let i of Array.from(this.noHistory))n(i)&&this.noHistory.delete(i)}clear(){this.cache.clear(),this.noHistory.clear()}store(e,r){for(this.cache.set(e,r);this.cache.size>this.cacheSize;){let n=this.cache.keys().next().value;if(n===void 0)break;this.cache.delete(n)}}};function pl(t){let e=t;return(e==null?void 0:e.code)==="NotFoundError"||(e==null?void 0:e.name)==="NotFoundError"}function z0(t){let{git:e,fs:r,dir:n,onRead:i}=t,o=t.ref??"HEAD",a={},s=new Map,c=new Map,l=new Map;function d(m,w,g){let v=m.get(w);return v||(v=g().catch(x=>{throw m.delete(w),x}),m.set(w,v)),v}let u=m=>d(s,m,async()=>{i==null||i("commit");let w=await e.readCommit({fs:r,dir:n,oid:m,cache:a});return{oid:w.oid,commit:w.commit}}),f=m=>d(c,m,async()=>(i==null||i("tree"),(await e.readTree({fs:r,dir:n,oid:m,cache:a})).tree)),h=m=>d(l,m,async()=>{i==null||i("blob");let w=await e.readBlob({fs:r,dir:n,oid:m,cache:a});for(;l.size>=128;){let g=l.keys().next().value;if(g===void 0)break;l.delete(g)}return w.blob});async function p(m,w){let g;try{g=(await u(m)).commit.tree}catch(x){if(pl(x))return null;throw x}let v=w.split("/");for(let x=0;x<v.length;x++){let k=(await f(g)).find(I=>I.path===v[x]);if(!k)return null;if(x===v.length-1)return k.type==="blob"?k.oid:null;if(k.type!=="tree")return null;g=k.oid}return null}return{resolveHead:()=>e.resolveRef({fs:r,dir:n,ref:o}),log:async(m,w)=>{var I;let g;try{g=await e.resolveRef({fs:r,dir:n,ref:o})}catch(b){if(pl(b))return[];throw b}let v=g,x=await p(g,m);if(x===null)return[];let S=[],k="limit";for(let b=0;b<5e3;b++){let E=await u(v),y=E.commit.parent[0],_=y?await p(y,m):null;if(_!==x&&(S.push(E),S.length>=w)){k="depth";break}if(!y||_===null){k="end";break}v=y,x=_}if(k==="limit"&&((I=S[S.length-1])==null?void 0:I.oid)!==v){let b=await u(v);S.push({...b,boundary:!0})}return S},readFileAt:async(m,w)=>{try{let g=await p(m,w);return g?await h(g):null}catch(g){if(pl(g))return null;throw g}}}}function j0(t,e=Date.now()/1e3,r=365){let n=Math.max(0,e-t)/86400;return Math.min(1,n/r)}function W0(t){return`hsl(${Math.round(40+175*Math.min(1,Math.max(0,t)))} 70% 55%)`}var q0="hsl(40 95% 55%)";function Ra(t,e,r){return`${t} ${t===1?e:r}`}function ml(t,e=Date.now()/1e3){let r=Math.max(0,e-t);if(r<60)return"agora";let n=Math.floor(r/60);if(n<60)return`h\xE1 ${n} min`;let i=Math.floor(n/60);if(i<24)return`h\xE1 ${i} h`;let o=Math.floor(i/24);return o<7?`h\xE1 ${Ra(o,"dia","dias")}`:o<30?`h\xE1 ${Ra(Math.floor(o/7),"semana","semanas")}`:o<365?`h\xE1 ${Ra(Math.floor(o/30),"m\xEAs","meses")}`:`h\xE1 ${Ra(Math.floor(o/365),"ano","anos")}`}function Pa(t,e){let r=0,n=t.length-1;for(;r<=n;){let i=r+n>>1,o=t[i];if(e<o.start)n=i-1;else if(e>=o.end)r=i+1;else return i}return-1}function V0(t,e){let r=Pa(t,e);return r<0?null:t[r]}function Z0(t,e,r){let n=Pa(t,e);return n<0?null:t[n+r]??null}function Ai(t,e,r){if(!t||!e)return null;let n;if(t.startsWith("content://")||t.startsWith("file://"))try{n=ne.uriToPath(t)}catch{return null}else n=t;let i=ne.join(n,e),o=r.endsWith("/")?r:r+"/";if(!i.startsWith(o))return null;let a=i.slice(o.length);return a?a.replace(/^\/+|\/+$/g,""):null}function K0(t){let e=t.gap??24,r=t.rightSafe??28,n=t.minWidth??60,i=t.documentTop+t.block.top,o=t.documentTop+t.block.bottom,a=1,s=t.coords!==null&&t.coords.top>=i-a&&t.coords.bottom<=o+a,c,l,d;if(s&&t.coords)c=t.coords.right,l=t.coords.top,d=t.coords.bottom-t.coords.top;else if(t.lineEmpty)c=t.contentLeft,d=Math.min(t.lineHeight,Math.max(1,o-i)),l=Math.max(i,o-d);else return null;let u=c-t.hostLeft+e,f=t.hostWidth-u-r;return f<n?null:{left:u,top:l-t.hostTop,height:d,maxWidth:f}}var Uk=250,Gk=350,zk=12,Oa=class{constructor(e){this.enabled=!1;this.timer=null;this.debounce=null;this.rafId=0;this.token=0;this.view=null;this.gutterEl=null;this.pillEl=null;this.sheetEl=null;this.service=null;this.serviceDir=null;this.result=null;this.resultPath=null;this.lastDoc=null;this.lastPath=null;this.lastCursorLine=-1;this.lastHeadOid=null;this.headCheckInFlight=!1;this.ticksSinceHeadCheck=0;this.lastError="";this.errorLogged=!1;this.onScroll=()=>this.scheduleRender();this.onGutterClick=e=>{var o,a;let r=(a=(o=e.target).closest)==null?void 0:a.call(o,".gl-blame-bar");if(!r||!this.result)return;let n=Number(r.dataset.start),i=this.result.blocks.find(s=>s.start===n);i&&this.openSheet(i.start)};this.getRepo=e.getRepo,this.ignoreWhitespace=!!e.ignoreWhitespace,this.getAppearance=e.getAppearance??(()=>({gutter:"left",inline:!0}))}get isEnabled(){return this.enabled}start(){this.enabled||(this.enabled=!0,this.timer=setInterval(()=>this.tick(),Uk),this.tick())}stop(){this.enabled=!1,this.timer&&clearInterval(this.timer),this.debounce&&clearTimeout(this.debounce),this.timer=null,this.debounce=null,this.token++,this.result=null,this.resultPath=null,this.lastPath=null,this.lastHeadOid=null,this.ticksSinceHeadCheck=0,this.lastDoc=null,this.detach()}toggle(){return this.enabled?this.stop():this.start(),this.enabled}refresh(){this.lastDoc=null,this.lastError=""}redraw(){this.scheduleRender()}jumpBlock(e){var s;let r=this.view,n=this.result;if(!r||!n)return;let i=r.state.doc;if(i.lines!==n.lines.length)return;let o=i.lineAt(r.state.selection.main.head).number-1,a=Z0(n.blocks,o,e);if(!a){(s=window.toast)==null||s.call(window,e===1?"\xDAltimo bloco":"Primeiro bloco",1200);return}r.dispatch({selection:{anchor:i.line(a.start+1).from},scrollIntoView:!0})}diagnose(){let e,r;try{e=editorManager==null?void 0:editorManager.editor,r=editorManager==null?void 0:editorManager.activeFile}catch{}let n=this.getRepo(),i=n?Ai((r==null?void 0:r.location)??null,(r==null?void 0:r.filename)??null,n.dir):null;return[`ligado: ${this.enabled?"sim":"n\xE3o"}`,`editor: ${e?"ok":"n\xE3o"}`,`repo: ${n?n.dir:"n\xE3o detectado"}`,`arquivo: ${i??"fora do repo / nenhum"}`,`blame: ${this.result?this.result.blocks.length+" blocos":"sem resultado"}`,this.lastError?`erro: ${this.lastError}`:""].filter(Boolean).join(" | ")}tick(){try{this.tickInner()}catch(e){this.lastError=e instanceof Error?e.message:String(e),this.errorLogged||(this.errorLogged=!0,console.error("[Blame] erro no ciclo:",e))}}tickInner(){var s;if(!this.enabled)return;let e=editorManager==null?void 0:editorManager.editor,r=this.getRepo();if(!((e==null?void 0:e.dom)instanceof Element)||!r){this.detach();return}(e!==this.view||!((s=e.dom)!=null&&s.isConnected))&&this.attach(e);let n=editorManager.activeFile,i=Ai((n==null?void 0:n.location)??null,(n==null?void 0:n.filename)??null,r.dir);if(!i){this.result&&(this.result=null,this.resultPath=null,this.scheduleRender()),this.lastPath=null;return}let o=e.state.doc;(i!==this.lastPath||o!==this.lastDoc||r.dir!==this.serviceDir)&&(this.lastPath=i,this.lastDoc=o,this.scheduleBlame(r,i)),++this.ticksSinceHeadCheck>=zk&&(this.ticksSinceHeadCheck=0,this.checkHead(r));let a=o.lineAt(e.state.selection.main.head).number;a!==this.lastCursorLine&&(this.lastCursorLine=a,this.scheduleRender())}async checkHead(e){if(!(this.headCheckInFlight||document.hidden)){this.headCheckInFlight=!0;try{let r=await this.getService(e).headOid();if(!this.enabled)return;let n=this.lastHeadOid!==null&&r!==this.lastHeadOid;this.lastHeadOid=r,n&&this.refresh()}catch{}finally{this.headCheckInFlight=!1}}}scheduleBlame(e,r){this.resultPath!==r&&(this.result=null,this.resultPath=r,this.scheduleRender()),this.debounce&&clearTimeout(this.debounce),this.debounce=setTimeout(()=>{this.runBlame(e,r)},Gk)}getService(e){return(!this.service||this.serviceDir!==e.dir)&&(this.service=new Ia(z0({git:Bt,fs:window.fs,dir:e.dir}),{ignoreWhitespace:this.ignoreWhitespace}),this.serviceDir=e.dir),this.service}async runBlame(e,r){let n=this.view;if(!n||!this.enabled)return;let i=++this.token;try{let o=n.state.doc.toString(),a=await this.getService(e).get(r,{workingText:o});if(i!==this.token)return;this.result=a,this.resultPath=r}catch(o){if(i!==this.token)return;o instanceof Ye||console.warn("[Blame]",o),this.lastError=o instanceof Error?o.message:String(o),this.result=null}this.scheduleRender()}attach(e){this.detach(),this.view=e;let r=e.dom;getComputedStyle(r).position==="static"&&(r.style.position="relative");let n=document.createElement("div");n.className="gl-blame-gutter",n.addEventListener("click",this.onGutterClick);let i=document.createElement("div");i.className="gl-blame-pill",r.append(n,i),e.scrollDOM.addEventListener("scroll",this.onScroll,{passive:!0}),this.gutterEl=n,this.pillEl=i,this.lastDoc=null,this.lastCursorLine=-1}detach(){var e,r,n,i,o;this.closeSheet(),this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0;try{(r=(e=this.view)==null?void 0:e.scrollDOM)==null||r.removeEventListener("scroll",this.onScroll)}catch{}(n=this.gutterEl)==null||n.removeEventListener("click",this.onGutterClick),(i=this.gutterEl)==null||i.remove(),(o=this.pillEl)==null||o.remove(),this.gutterEl=null,this.pillEl=null,this.view=null}scheduleRender(){this.rafId||(this.rafId=requestAnimationFrame(()=>this.render()))}render(){this.rafId=0;let e=this.view,r=this.gutterEl,n=this.pillEl;if(!e||!r||!n)return;let i=this.result,o=e.state.doc;r.replaceChildren(),n.style.display="none";let a=this.getAppearance(),s=a.gutter!=="off";if(!i||o.lines!==i.lines.length)return;let c=e.dom.getBoundingClientRect(),l=e.documentTop-c.top,d=e.dom.querySelector(".cm-gutters"),u=d==null?void 0:d.getBoundingClientRect(),f=u?u.left-c.left:0,h=u?u.width:0;r.style.left=(a.gutter==="inner"?f+h+2:f)+"px";let p=o.lineAt(e.viewport.from).number-1,m=o.lineAt(e.viewport.to).number-1,w=o.lineAt(e.state.selection.main.head).number-1,g=V0(i.blocks,w),v=document.createDocumentFragment(),x=s?Math.max(0,Pa(i.blocks,p)):i.blocks.length;for(;x<i.blocks.length;x++){let y=i.blocks[x];if(y.start>m)break;let _=e.lineBlockAt(o.line(y.start+1).from).top+l,C=e.lineBlockAt(o.line(y.end).from).bottom+l,A=y.oid?i.commits[y.oid]:null,P=document.createElement("div");P.className="gl-blame-bar",P.style.top=_+"px",P.style.height=Math.max(2,C-_)+"px",P.style.setProperty("--gl-c",A?W0(j0(A.timestamp)):q0),g&&y.oid&&g.oid===y.oid&&P.classList.add("is-active"),P.dataset.start=String(y.start),v.appendChild(P)}if(r.appendChild(v),!g||!a.inline)return;let S=g.oid?i.commits[g.oid]:null;n.textContent=S?`${S.authorName} \u2022 ${ml(S.timestamp)} \u2022 ${S.summary}`:"N\xE3o commitado";let k=o.line(w+1),I=e.contentDOM,b=I?I.getBoundingClientRect().left+(parseFloat(getComputedStyle(I).paddingLeft)||0):c.left,E=K0({block:e.lineBlockAt(k.from),documentTop:e.documentTop,hostLeft:c.left,hostTop:c.top,hostWidth:c.width,coords:e.coordsAtPos(k.to,-1)??null,contentLeft:b,lineEmpty:k.length===0,lineHeight:e.defaultLineHeight||20});E&&(n.style.left=E.left+"px",n.style.top=E.top+"px",n.style.maxWidth=E.maxWidth+"px",n.style.height=E.height+"px",n.style.display="block")}openSheet(e){let r=this.view,n=this.result;if(!r||!n)return;let i=n.blocks.find(h=>h.start===e);if(!i)return;this.closeSheet();let o=i.oid?n.commits[i.oid]:null,a=document.createElement("div");a.className="gl-blame-sheet";let s=document.createElement("h4"),c=document.createElement("p"),l=document.createElement("p");if(o){s.textContent=o.summary||"(no message)",c.textContent=`${o.authorName} \u2022 ${o.shortOid} \u2022 ${ml(o.timestamp)} (${new Date(o.timestamp*1e3).toLocaleString("pt-BR")})`;let h=o.message.split(`
`).slice(1).join(`
`).trim();l.textContent=h,l.hidden=!h}else s.textContent="Lines not yet committed",c.textContent=`Linhas ${i.start+1}\u2013${i.end}`,l.hidden=!0;let d=va(s,c);if(o&&d.prepend(Mt(o.authorName,o.authorEmail)),a.append(d,l),n.truncated){let h=document.createElement("p");h.textContent="Limited history: the age may be greater than what is shown.",a.appendChild(h)}let u=document.createElement("div");u.className="gl-row";let f=(h,p)=>{let m=document.createElement("button");return m.type="button",m.textContent=h,m.addEventListener("click",p),m};u.append(f("\u2039 Previous",()=>{this.closeSheet(),this.jumpBlock(-1)}),f("Next \u203A",()=>{this.closeSheet(),this.jumpBlock(1)}),f("Close",()=>this.closeSheet())),a.appendChild(u),r.dom.appendChild(a),this.sheetEl=a}closeSheet(){var e;(e=this.sheetEl)==null||e.remove(),this.sheetEl=null}};var Ba=t=>t.split(/\r\n|\n|\r/);function X0(t,e,r={}){let n=e.length,i=Ti(t,e,r),o=[],a=0,s=0;for(;s<n;){if(i[s]>=0){i[s]>a&&o.push({kind:"removed",start:s,end:s,oldStart:a,oldEnd:i[s]}),a=i[s]+1,s++;continue}let c=s;for(;c<n&&i[c]<0;)c++;let l=c<n?i[c]:t.length,d=l>a;o.push({kind:d?"modified":"added",start:s,end:c,oldStart:a,oldEnd:d?l:a}),d&&(a=l),s=c}return a<t.length&&o.push({kind:"removed",start:n,end:n,oldStart:a,oldEnd:t.length}),o}function Y0(t,e){for(let r of t)if(r.kind==="removed"?e===r.start:e>=r.start&&e<r.end)return r;return null}function J0(t,e){let r=Y0(t,e),n=r?Math.max(r.start,r.end-1):e;return t.find(i=>i.start>n)??null}function Q0(t,e){let r=Y0(t,e);if(r&&e>r.start)return r;let n=r?r.start:e;for(let i=t.length-1;i>=0;i--)if(t[i].start<n)return t[i];return null}function ew(t,e,r){let n=t.length,i=s=>{let c=0;for(let l=0;l<s;l++)c+=t[l].length+1;return c},o=i(n)-1,a=e.slice(r.oldStart,r.oldEnd).join(`
`);return r.kind==="removed"?r.start<n?{from:i(r.start),to:i(r.start),insert:a+`
`}:{from:o,to:o,insert:`
`+a}:r.kind==="modified"?{from:i(r.start),to:i(r.end-1)+t[r.end-1].length,insert:a}:r.end<n?{from:i(r.start),to:i(r.end),insert:""}:r.start>0?{from:i(r.start)-1,to:o,insert:""}:{from:0,to:o,insert:""}}function tw(t){let e=Math.min(t.length,8e3);for(let r=0;r<e;r++)if(t[r]===0)return!0;return!1}function jk(t){let e=t;return(e==null?void 0:e.code)==="NotFoundError"||(e==null?void 0:e.name)==="NotFoundError"}async function rw(t){let{git:e,fs:r,dir:n,filepath:i}=t,o=async a=>{let s=a?[e.TREE({ref:"HEAD"}),e.STAGE()]:[e.STAGE()],c=async d=>d&&await d.type()==="blob"?await d.oid():null;return(await e.walk({fs:r,dir:n,trees:s,map:async(d,u)=>{if(d!=="."){if(d===i){let f=a?u[0]:null,h=a?u[1]:u[0];return{head:await c(f),index:await c(h)}}return i.startsWith(d+"/")?void 0:null}}}))[0]??{head:null,index:null}};try{return await o(!0)}catch(a){if(jk(a))return o(!1);throw a}}async function gl(t){let{git:e,fs:r,dir:n}=t,i="-";try{i=await e.resolveRef({fs:r,dir:n,ref:"HEAD"})}catch{}let o="noindex";try{let a=await r.promises.stat(`${n}/.git/index`);o=`${a.size}:${a.mtimeMs}`}catch{}return`${i}|${o}`}function nw(t,e=64){let{git:r,fs:n,dir:i}=t,o=new Map;return a=>{let s=o.get(a);if(!s){for(;o.size>=e;){let c=o.keys().next().value;if(c===void 0)break;o.delete(c)}s=r.readBlob({fs:n,dir:i,oid:a}).then(c=>c.blob).catch(c=>{throw o.delete(a),c}),o.set(a,s)}return s}}var Wk=250,qk=250,Vk=12,Zk=2e4,Kk=40,Xk=new TextDecoder("utf-8"),Ii=(t,e=1800)=>{var r;(r=window.toast)==null||r.call(window,t,e)},$a=class{constructor(e){this.enabled=!1;this.timer=null;this.debounce=null;this.rafId=0;this.token=0;this.view=null;this.gutterEl=null;this.sheetEl=null;this.ctx=null;this.readBlob=null;this.baseCache=null;this.baseChoice=new Map;this.marks=null;this.lastDoc=null;this.lastPath=null;this.pendingJump=null;this.ticksSinceFp=0;this.fpInFlight=!1;this.lastError="";this.errorLogged=!1;this.onScroll=()=>this.scheduleRender();this.onGutterClick=e=>{var i,o;let r=(o=(i=e.target).closest)==null?void 0:o.call(i,".gl-chg-bar");if(!r||!this.marks)return;let n=this.marks.hunks[Number(r.dataset.i)];n&&this.openSheet(n)};this.getRepo=e.getRepo,this.getInnerShift=e.getInnerShift??(()=>0)}get isEnabled(){return this.enabled}start(){this.enabled||(this.enabled=!0,this.timer=setInterval(()=>this.tick(),Wk),this.tick())}stop(){this.enabled=!1,this.timer&&clearInterval(this.timer),this.debounce&&clearTimeout(this.debounce),this.timer=null,this.debounce=null,this.token++,this.marks=null,this.baseCache=null,this.lastPath=null,this.lastDoc=null,this.pendingJump=null,this.detach()}toggle(){return this.enabled?this.stop():this.start(),this.enabled}redraw(){this.scheduleRender()}setBase(e,r){this.baseChoice.set(e,r),this.recomputeNow()}toggleBase(){let e=this.lastPath;if(!e)return;let r=(this.baseChoice.get(e)??"index")==="index"?"head":"index";this.baseChoice.set(e,r),Ii(r==="index"?"Comparing against the index (what still needs to be staged)":"Comparando com o HEAD (tudo n\xE3o commitado)",2200),this.recomputeNow()}jump(e){let r=this.view,n=this.marks;if(!r||!n||n.docLines!==r.state.doc.lines)return;if(n.hunks.length===0){Ii("No changes to this file",1500);return}let i=r.state.doc.lineAt(r.state.selection.main.head).number-1,o=e===1?J0(n.hunks,i):Q0(n.hunks,i);if(!o){Ii(e===1?"Last change":"First change",1200);return}this.goTo(o),this.sheetEl&&this.openSheet(o)}diagnose(){let e=this.marks;return[`marcas: ${this.enabled?"on":"off"}`,`arquivo: ${this.lastPath??"outside the repository / none"}`,e?`base: ${e.base} | trechos: ${e.hunks.length}`:"no results",this.lastError?`erro: ${this.lastError}`:""].filter(Boolean).join(" | ")}tick(){try{this.tickInner()}catch(e){this.lastError=e instanceof Error?e.message:String(e),this.errorLogged||(this.errorLogged=!0,console.error("[ChangeMarks] error in the cycle:",e))}}tickInner(){var s,c;if(!this.enabled)return;let e=editorManager==null?void 0:editorManager.editor,r=this.getRepo();if(!((e==null?void 0:e.dom)instanceof Element)||!r){this.detach();return}(e!==this.view||!e.dom.isConnected)&&this.attach(e);let n=editorManager.activeFile,i=Ai((n==null?void 0:n.location)??null,(n==null?void 0:n.filename)??null,r.dir);if(!i){this.marks&&(this.marks=null,this.scheduleRender()),this.lastPath=null;return}let o=Fg(i);o&&(this.baseChoice.set(i,o),this.pendingJump=i,this.lastDoc=null);let a=e.state.doc;(i!==this.lastPath||a!==this.lastDoc||r.dir!==((s=this.ctx)==null?void 0:s.dir))&&(i!==this.lastPath&&((c=this.marks)==null?void 0:c.path)!==i&&(this.marks=null,this.closeSheet(),this.scheduleRender()),this.lastPath=i,this.lastDoc=a,this.scheduleCompute(r,i)),++this.ticksSinceFp>=Vk&&(this.ticksSinceFp=0,this.checkFingerprint(r,i))}scheduleCompute(e,r){this.debounce&&clearTimeout(this.debounce),this.debounce=setTimeout(()=>{this.runCompute(e,r)},qk)}recomputeNow(){let e=this.getRepo(),r=this.lastPath;!e||!r||(this.debounce&&clearTimeout(this.debounce),this.runCompute(e,r))}getCtx(e){return(!this.ctx||this.ctx.dir!==e.dir)&&(this.ctx={git:Bt,fs:window.fs,dir:e.dir},this.readBlob=nw(this.ctx),this.baseCache=null),this.ctx}async checkFingerprint(e,r){if(this.fpInFlight||document.hidden)return;let n=this.baseCache;if(!(!n||n.path!==r)){this.fpInFlight=!0;try{let i=await gl(this.getCtx(e));if(!this.enabled||this.baseCache!==n)return;i!==n.fp&&(this.baseCache=null,this.runCompute(e,r))}catch{}finally{this.fpInFlight=!1}}}async runCompute(e,r){let n=this.view;if(!n||!this.enabled)return;let i=++this.token;try{let o=this.getCtx(e),a=this.baseCache;if(!a||a.path!==r||a.dir!==e.dir){let[u,f]=await Promise.all([rw({...o,filepath:r}),gl(o)]);if(i!==this.token)return;a={dir:e.dir,path:r,oids:u,fp:f},this.baseCache=a}let s=this.baseChoice.get(r)??"index",c=s==="index"?a.oids.index:a.oids.head,l=null;if(c&&this.readBlob){let u=await this.readBlob(c);if(i!==this.token)return;tw(u)||(l=Ba(Xk.decode(u)))}let d=n.state.doc;if(!l||d.lines>Zk)this.marks={path:r,base:s,hunks:[],baseLines:[],docLines:d.lines};else{let u=Ba(d.toString());this.marks={path:r,base:s,hunks:X0(l,u),baseLines:l,docLines:u.length}}if(this.pendingJump===r){this.pendingJump=null;let u=this.marks.hunks[0];u&&this.goTo(u)}}catch(o){if(i!==this.token)return;this.lastError=o instanceof Error?o.message:String(o),console.warn("[ChangeMarks]",o),this.marks=null}this.scheduleRender()}goTo(e){let r=this.view;if(!r)return;let n=r.state.doc,i=Math.min(Math.max(e.start,0),n.lines-1)+1,o=n.line(i).from,a={selection:{anchor:o}};try{a.effects=r.constructor.scrollIntoView(o,{y:"center"})}catch{a.scrollIntoView=!0}r.dispatch(a)}attach(e){this.detach(),this.view=e;let r=e.dom;getComputedStyle(r).position==="static"&&(r.style.position="relative");let n=document.createElement("div");n.className="gl-chg-gutter",n.addEventListener("click",this.onGutterClick),r.appendChild(n),e.scrollDOM.addEventListener("scroll",this.onScroll,{passive:!0}),this.gutterEl=n,this.lastDoc=null}detach(){var e,r,n,i;this.closeSheet(),this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0;try{(r=(e=this.view)==null?void 0:e.scrollDOM)==null||r.removeEventListener("scroll",this.onScroll)}catch{}(n=this.gutterEl)==null||n.removeEventListener("click",this.onGutterClick),(i=this.gutterEl)==null||i.remove(),this.gutterEl=null,this.view=null}scheduleRender(){this.rafId||(this.rafId=requestAnimationFrame(()=>this.render()))}render(){this.rafId=0;let e=this.view,r=this.gutterEl;if(!e||!r)return;r.replaceChildren();let n=this.marks,i=e.state.doc;if(!n||n.path!==this.lastPath||i.lines!==n.docLines||n.hunks.length===0)return;let o=e.dom.getBoundingClientRect(),a=e.documentTop-o.top,s=e.dom.querySelector(".cm-gutters"),c=s==null?void 0:s.getBoundingClientRect(),l=c?c.left-o.left:0,d=c?c.width:0;r.style.left=l+d+2+this.getInnerShift()+"px";let u=i.lines,f=i.lineAt(e.viewport.from).number-1,h=i.lineAt(e.viewport.to).number-1,p=document.createDocumentFragment();n.hunks.forEach((m,w)=>{let g=m.kind==="removed";if(g?m.start<f-1||m.start>h+1:m.end-1<f||m.start>h)return;let v,x;if(g)v=(m.start<u?e.lineBlockAt(i.line(m.start+1).from).top:e.lineBlockAt(i.line(u).from).bottom)+a-7,x=14;else{let k=e.lineBlockAt(i.line(m.start+1).from).top,I=e.lineBlockAt(i.line(m.end).from).bottom;v=k+a,x=Math.max(2,I-k)}let S=document.createElement("div");S.className=`gl-chg-bar is-${m.kind}`,S.style.top=v+"px",S.style.height=x+"px",S.dataset.i=String(w),p.appendChild(S)}),r.appendChild(p)}describe(e){let r=e.start+1,n=e.end,i=r===n?`Linha ${r}`:`Linhas ${r}\u2013${n}`;if(e.kind==="added")return`${i} adicionada${r===n?"":"s"}`;if(e.kind==="modified")return`${i} modificada${r===n?"":"s"}`;let o=e.oldEnd-e.oldStart,a=this.marks&&e.start>=this.marks.docLines?"no fim do arquivo":`antes da linha ${r}`;return`${o} linha${o===1?"":"s"} removida${o===1?"":"s"} ${a}`}openSheet(e){let r=this.view,n=this.marks;if(!r||!n)return;this.closeSheet();let i=document.createElement("div");i.className="gl-blame-sheet gl-chg-sheet";let o=document.createElement("h4");o.textContent=this.describe(e);let a=document.createElement("p");a.textContent=`Comparando com ${n.base==="index"?"o index (falta dar stage)":"o HEAD (n\xE3o commitado)"}`;let s=va(o,a);if(i.append(s),this.showAuthor(s),e.oldEnd>e.oldStart){let u=n.baseLines.slice(e.oldStart,e.oldEnd),f=u.slice(0,Kk);u.length>f.length&&f.push(`\u2026 +${u.length-f.length} linhas`);let h=document.createElement("pre");h.className="gl-chg-old",h.textContent=f.join(`
`),i.appendChild(h)}let c=(u,f,h="")=>{let p=document.createElement("button");return p.type="button",p.textContent=u,h&&(p.className=h),p.addEventListener("click",f),p},l=document.createElement("div");l.className="gl-row",l.append(c("\u2039 Anterior",()=>this.jump(-1)),c("Pr\xF3ximo \u203A",()=>this.jump(1)));let d=document.createElement("div");d.className="gl-row",d.append(c("Descartar trecho",()=>this.discard(e),"gl-chg-danger"),c(n.base==="index"?"Base: HEAD":"Base: index",()=>{this.closeSheet(),this.toggleBase()}),c("Fechar",()=>this.closeSheet())),i.append(l,d),r.dom.appendChild(i),this.sheetEl=i}closeSheet(){var e;(e=this.sheetEl)==null||e.remove(),this.sheetEl=null}async showAuthor(e){let r=this.getRepo();if(r)try{let n=await new $t(r.dir).getAuthor();n&&e.isConnected&&e.prepend(Mt(n.name,n.email))}catch{}}discard(e){let r=this.view,n=this.marks;if(!r||!n)return;let i=r.state.doc;if(i.lines!==n.docLines){Ii("Aguarde a atualiza\xE7\xE3o das marcas",1500);return}let o=Ba(i.toString()),a=ew(o,n.baseLines,e);this.closeSheet(),r.dispatch({changes:{from:a.from,to:a.to,insert:a.insert}}),Ii("Trecho descartado (desfazer volta atr\xE1s)",2200)}};var Yk=100,Jk=20,Na=200;function Ma(t){return JSON.stringify(t,null,2)}function Qk(t,e,r){let n=Number(t);return!Number.isFinite(n)||n<1?e:Math.min(Math.floor(n),r)}function iw(t){var a,s;let e=null;try{e=((s=(a=window.acode)==null?void 0:a.require)==null?void 0:s.call(a,"mcp"))??null}catch{e=null}if(!e||typeof e.registerTool!="function")return()=>{};let r=e,n=c=>async l=>{let d=t();if(!d)return Ma({error:"Nenhum reposit\xF3rio Git ativo"});try{let u=new $t(d);return await u.isRepo()?Ma(await c(u,l)):Ma({error:"A pasta ativa n\xE3o \xE9 um reposit\xF3rio Git"})}catch(u){return Ma({error:u instanceof Error?u.message:String(u)})}},i=[{name:"gitlens_status",description:"Git Lens: current branch and pending changes (staged/unstaged files) of the active repository. Read-only.",inputSchema:{type:"object",properties:{}},handler:n(async c=>{let[l,d]=await Promise.all([c.currentBranch(),c.status()]),u=d.filter(f=>!f.isIgnored).map(f=>({path:f.filepath,staged:f.staged,unstaged:f.unstaged,key:f.key}));return{dir:c.dir,branch:l,detached:l===null,changedCount:u.length,truncated:u.length>Na,files:u.slice(0,Na)}})},{name:"gitlens_list_branches",description:"Git Lens: lists local branches and the current one. Read-only.",inputSchema:{type:"object",properties:{}},handler:n(async c=>{let[l,d]=await Promise.all([c.currentBranch(),c.listBranches()]);return{current:l,branches:d}})},{name:"gitlens_log",description:"Git Lens: recent commits (newest first). Optional filters: limit (default 20, max 100), branch, filepath. Read-only.",inputSchema:{type:"object",properties:{limit:{type:"number",description:"Max commits (1-100)"},branch:{type:"string",description:"Branch or tag to start from"},filepath:{type:"string",description:"Only commits that touched this path (relative to repo root)"}}},handler:n(async(c,l)=>(await c.log({depth:Qk(l.limit,Jk,Yk),ref:typeof l.branch=="string"&&l.branch?l.branch:void 0,filepath:typeof l.filepath=="string"&&l.filepath?l.filepath:void 0})).map(u=>{var f;return{oid:u.oid,short:u.oid.slice(0,7),message:u.message.split(`
`)[0],author:u.author.name,date:new Date(u.author.timestamp*1e3).toISOString(),merge:(((f=u.parent)==null?void 0:f.length)??0)>1}}))},{name:"gitlens_changed_files",description:"Git Lens: files added/modified/deleted by a commit (compared to its first parent). Requires the commit oid. Read-only.",inputSchema:{type:"object",properties:{oid:{type:"string",description:"Full commit oid"}},required:["oid"]},handler:n(async(c,l)=>{let d=typeof l.oid=="string"?l.oid:"";if(!d)throw new Error("Par\xE2metro 'oid' \xE9 obrigat\xF3rio");let u=await c.changedFiles(d);return{oid:d,count:u.length,truncated:u.length>Na,files:u.slice(0,Na)}})}],o=[];for(let c of i)try{let l=r.registerTool(c);typeof l=="function"?o.push(l):typeof r.unregisterTool=="function"&&o.push(()=>{var d;return(d=r.unregisterTool)==null?void 0:d.call(r,c.name)})}catch(l){console.warn(`[GitLens] falha ao registrar a tool ${c.name}:`,l)}return()=>{for(let c of o)try{c()}catch{}}}var e2=`@charset "UTF-8";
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
  --bg-primary: #2f3134; /* Fundo principal */
  --bg-secondary: #292c32; /* Mais profundo / se\xE7\xF5es */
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
  font-size: var(--font-size-sm) !important;
}
.gl-tile:hover {
  border-color: var(--border-strong);
}
.gl-tile.gl-tile--open {
  border-color: var(--color-primary-hover);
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
  font-size: var(--font-size-sm) !important;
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
  font-size: var(--font-size-sm);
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

/* ============================================================
   WORKTREE \u2014 lista somente leitura
   ============================================================ */
.gl-worktree__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.gl-worktree__item {
  padding: 6px 2px;
  border-bottom: 1px solid var(--border-color);
}

.gl-worktree__name {
  color: var(--text-primary);
  font-weight: var(--font-weight-semibold);
}

.gl-worktree__current {
  margin-left: 6px;
  color: var(--accent-color);
  font-weight: var(--font-weight-normal);
}

.gl-worktree__meta,
.gl-worktree__hint {
  color: var(--text-secondary);
  overflow-wrap: anywhere;
}

.gl-worktree__hint {
  padding: 6px 2px;
}

/* ============================================================
   CONTRIBUTORS \u2014 lista somente leitura
   ============================================================ */
.gl-contributors__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.gl-contributors__item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 2px;
  border-bottom: 1px solid var(--border-color);
}
.gl-contributors__item .gl-avatar {
  flex-shrink: 0;
}

.gl-contributors__text {
  min-width: 0;
}

.gl-contributors__name {
  color: var(--text-primary);
  font-weight: var(--font-weight-semibold);
  overflow-wrap: anywhere;
}

.gl-contributors__meta,
.gl-contributors__hint {
  color: var(--text-secondary);
}

.gl-contributors__hint {
  padding: 6px 2px;
  overflow-wrap: anywhere;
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
  white-space: nowrap;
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

.gl-remote .gl-tags-toolbar {
  flex-wrap: wrap;
  gap: 6px;
}
.gl-remote .gl-tags-toolbar .gl-tags-toolbar__count {
  flex: 1 0 100%;
}
.gl-remote .gl-tags-toolbar .gl-btn {
  flex: 1 1 auto;
  width: auto !important;
  white-space: nowrap;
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

.gl-statusbar__item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: 10px;
  vertical-align: middle;
}

.gl-statusbar__icon {
  display: inline-flex;
}
.gl-statusbar__icon svg {
  width: 14px;
  height: 14px;
}

.gl-statusbar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  background: #147cfb;
  font-size: 12px;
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
}`;document.head.appendChild(document.createElement("style")).appendChild(document.createTextNode(e2));var ow="gitlens.openPage",t2=new Set(["githubToken","gitlabToken"]);function r2(t){return t2.has(t)}var wl=class{constructor(){this.baseUrl="";this.sidebarAppId=Ri.id;this.iconClass="Gitlens_Acode";this.sidebar=null;this.visibilityObserver=null;this.commitsGraphPage=null;this.blameRepoWatcher=null;this.blameAppearance={gutter:"left",inline:!0};this.blame=new Oa({getRepo:()=>this.getBlameRepo(),getAppearance:()=>this.blameAppearance});this.changeMarks=new $a({getRepo:()=>this.getBlameRepo(),getInnerShift:()=>this.blame.isEnabled&&this.blameAppearance.gutter==="inner"?14:0});this.sidebarApps=null;this.cleanupCheckoutCommand=null;this.cleanupMcpTools=null}async init(e,r,n){await F0(),this.sidebarApps=acode.require("sidebarApps"),acode.addIcon(this.iconClass,`${this.baseUrl}assets/icon.svg`),this.addSidebarApp(),this.registerCommands(),this.blameRepoWatcher=new Rr,wg(()=>Le.get("excludeGlobs")),f0(()=>Le.get("showAvatarPhotos")),this.applyBlameSettings(),this.applyChangeSettings(),this.cleanupMcpTools=iw(()=>{var i;return((i=this.getBlameRepo())==null?void 0:i.dir)??null})}registerCommands(){this.commitsGraphPage=S0(()=>this.getActiveRepo());let e=acode.require("commands");e.addCommand({name:ow,description:"GitLens: Open Commits Graph",bindKey:{win:"Ctrl-Alt-G",mac:"Command-Alt-G"},exec:()=>{var r;return(r=this.commitsGraphPage)==null||r.open(),!0}}),e.addCommand({name:"gitlens.toggleBlame",description:"GitLens: Toggle Blame",bindKey:{win:"Ctrl-Alt-B"},exec:()=>{var n;let r=this.blame.toggle();return Le.set("blameEnabled",r),(n=window.toast)==null||n.call(window,r?"Blame Actived":"Blame desativado",1500),!0}}),e.addCommand({name:"gitlens.blameNext",description:"GitLens: Next Blame Block",exec:()=>(this.blame.jumpBlock(1),!0)}),e.addCommand({name:"gitlens.blameDiagnose",description:"GitLens: Blame Diagnose",exec:()=>{var r;return(r=window.toast)==null||r.call(window,this.blame.diagnose(),6e3),!0}}),e.addCommand({name:"gitlens.blamePrev",description:"GitLens: Previous Blame Block",bindKey:{win:"Ctrl-Alt-K"},exec:()=>(this.blame.jumpBlock(-1),!0)}),e.addCommand({name:"gitlens.toggleChangeMarks",description:"GitLens: Toggle Change Marks",exec:()=>{var n;let r=this.changeMarks.toggle();return Le.set("changeMarks",r),(n=window.toast)==null||n.call(window,r?"Marcas de mudan\xE7a ativadas":"Marcas de mudan\xE7a desativadas",1500),!0}}),e.addCommand({name:"gitlens.changeNext",description:"GitLens: Next Change",bindKey:{win:"Ctrl-Alt-N"},exec:()=>(this.changeMarks.jump(1),!0)}),e.addCommand({name:"gitlens.changePrev",description:"GitLens: Previous Change",bindKey:{win:"Ctrl-Alt-P"},exec:()=>(this.changeMarks.jump(-1),!0)}),e.addCommand({name:"gitlens.changeToggleBase",description:"GitLens: Change Marks \u2014 compare with index / HEAD",exec:()=>(this.changeMarks.toggleBase(),!0)}),this.cleanupCheckoutCommand=L0({name:"gitlens.checkoutBranch",description:"GitLens: Switch branches",placeholder:"Select the branch...",getItems:async()=>{var n;let r=this.getActiveRepo();return r?r.listBranches():((n=window.toast)==null||n.call(window,"No active Git",2500),[])},onSelect:async r=>{var i;let n=this.getActiveRepo();if(n)try{await n.checkoutBranch(r),(i=window.toast)==null||i.call(window,`Branch: ${r}`,2e3)}catch(o){ce(o)}}})}applyChangeSettings(){let e=Le.getAll().changeMarks;e&&!this.changeMarks.isEnabled?this.changeMarks.start():!e&&this.changeMarks.isEnabled&&this.changeMarks.stop()}applyBlameSettings(){let e=Le.getAll();this.blameAppearance={gutter:e.blameGutterPosition,inline:e.showBlameInline},e.blameEnabled&&!this.blame.isEnabled?this.blame.start():!e.blameEnabled&&this.blame.isEnabled?this.blame.stop():this.blame.redraw(),this.changeMarks.redraw()}getBlameRepo(){var n;let e=this.getActiveRepo();if(e)return e;let r=(n=this.blameRepoWatcher)==null?void 0:n.get();return(r==null?void 0:r.status)==="ready"?{dir:r.dir}:null}getActiveRepo(){var e,r;return((r=(e=this.sidebar)==null?void 0:e.getActiveRepo)==null?void 0:r.call(e))??null}addSidebarApp(){this.sidebarApps&&this.sidebarApps.add(this.iconClass,this.sidebarAppId,"Git Lens Acode",e=>{e.className="container-sidebar-lens";let r=document.createElement("div");r.className="container-sidebar-lens__body",r.addEventListener("touchstart",n=>n.stopPropagation(),{passive:!0}),r.addEventListener("touchmove",n=>n.stopPropagation(),{passive:!0}),r.innerHTML="",this.sidebar=new _a(r,{onCommit:()=>{this.blame.refresh()}}),e.appendChild(r),this.visibilityObserver=new IntersectionObserver(([n])=>{var i;(i=this.sidebar)==null||i.setVisible(n.isIntersecting)}),this.visibilityObserver.observe(e)},!1,()=>{var e;(e=this.sidebar)==null||e.refreshHeadNow()})}get setting(){let e=Le.getAll();return{list:al.map(n=>{if(n.type==="boolean")return{key:n.key,text:n.label,checkbox:!!e[n.key]};if(n.type==="select"){let i=n.options??[];return{key:n.key,text:n.label,select:i,value:e[n.key],valueText:o=>{var a;return((a=i.find(([s])=>s===o))==null?void 0:a[1])??String(o)}}}if(n.type==="password"){let i=!!e[n.key];return{key:n.key,text:n.label,prompt:n.label,promptType:"password",value:"",valueText:()=>i?"\u2022".repeat(8):"N\xE3o definido"}}return{key:n.key,text:n.label,prompt:n.label,promptType:n.type,value:e[n.key]}}),cb:(n,i)=>{r2(n)&&Vc(n,String(i??"")).then(s=>{var c;s||(c=window.toast)==null||c.call(window,"N\xE3o foi poss\xEDvel salvar o token com seguran\xE7a.",3e3)});let o=al.find(s=>s.key===n),a=(o==null?void 0:o.type)==="number"?Number(i):i;Le.set(n,a),(n==="blameEnabled"||n==="showBlameInline"||n==="blameGutterPosition")&&this.applyBlameSettings(),n==="changeMarks"&&this.applyChangeSettings()}}}async destroy(){var r,n,i,o,a,s;(r=this.visibilityObserver)==null||r.disconnect(),this.visibilityObserver=null,this.sidebarApps&&this.sidebarApps.remove(this.sidebarAppId),(n=this.sidebar)==null||n.destroy();let e=acode.require("commands");e.removeCommand(ow);for(let c of["gitlens.toggleBlame","gitlens.blameNext","gitlens.blamePrev","gitlens.blameDiagnose","gitlens.toggleChangeMarks","gitlens.changeNext","gitlens.changePrev","gitlens.changeToggleBase"])try{e.removeCommand(c)}catch{}this.blame.stop(),this.changeMarks.stop(),(i=this.blameRepoWatcher)==null||i.destroy(),this.blameRepoWatcher=null,(o=this.cleanupCheckoutCommand)==null||o.call(this),this.cleanupCheckoutCommand=null,(a=this.cleanupMcpTools)==null||a.call(this),this.cleanupMcpTools=null,(s=this.commitsGraphPage)==null||s.close(),this.commitsGraphPage=null,console.log("Plugin destru\xEDdo")}};if(window.acode){let t=new wl;acode.setPluginInit(Ri.id,async(e,r,n)=>{let{cacheFileUrl:i,cacheFile:o,ctx:a}=n;Vg(a),Kg(),t.baseUrl=e.endsWith("/")?e:`${e}/`,await t.init(r,o,i)},t.setting),acode.setPluginUnmount(Ri.id,()=>{t.destroy()})}})();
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
