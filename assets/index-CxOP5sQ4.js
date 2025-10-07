(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ti(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const ne={},ln=[],at=()=>{},Ja=()=>!1,es=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Ri=t=>t.startsWith("onUpdate:"),ye=Object.assign,Ci=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Lu=Object.prototype.hasOwnProperty,X=(t,e)=>Lu.call(t,e),$=Array.isArray,un=t=>ts(t)==="[object Map]",Ya=t=>ts(t)==="[object Set]",j=t=>typeof t=="function",le=t=>typeof t=="string",$t=t=>typeof t=="symbol",oe=t=>t!==null&&typeof t=="object",Xa=t=>(oe(t)||j(t))&&j(t.then)&&j(t.catch),Qa=Object.prototype.toString,ts=t=>Qa.call(t),Mu=t=>ts(t).slice(8,-1),Za=t=>ts(t)==="[object Object]",Ai=t=>le(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,Fn=Ti(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ns=t=>{const e=Object.create(null);return(n=>e[n]||(e[n]=t(n)))},Uu=/-\w/g,$e=ns(t=>t.replace(Uu,e=>e.slice(1).toUpperCase())),Fu=/\B([A-Z])/g,tn=ns(t=>t.replace(Fu,"-$1").toLowerCase()),rs=ns(t=>t.charAt(0).toUpperCase()+t.slice(1)),Ts=ns(t=>t?`on${rs(t)}`:""),Lt=(t,e)=>!Object.is(t,e),Ir=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},ec=(t,e,n,r=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:r,value:n})},Js=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let ao;const ss=()=>ao||(ao=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Pi(t){if($(t)){const e={};for(let n=0;n<t.length;n++){const r=t[n],s=le(r)?ju(r):Pi(r);if(s)for(const i in s)e[i]=s[i]}return e}else if(le(t)||oe(t))return t}const Bu=/;(?![^(]*\))/g,Hu=/:([^]+)/,$u=/\/\*[^]*?\*\//g;function ju(t){const e={};return t.replace($u,"").split(Bu).forEach(n=>{if(n){const r=n.split(Hu);r.length>1&&(e[r[0].trim()]=r[1].trim())}}),e}function Oi(t){let e="";if(le(t))e=t;else if($(t))for(let n=0;n<t.length;n++){const r=Oi(t[n]);r&&(e+=r+" ")}else if(oe(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Vu="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Wu=Ti(Vu);function tc(t){return!!t||t===""}const nc=t=>!!(t&&t.__v_isRef===!0),Tr=t=>le(t)?t:t==null?"":$(t)||oe(t)&&(t.toString===Qa||!j(t.toString))?nc(t)?Tr(t.value):JSON.stringify(t,rc,2):String(t),rc=(t,e)=>nc(e)?rc(t,e.value):un(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[r,s],i)=>(n[Rs(r,i)+" =>"]=s,n),{})}:Ya(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>Rs(n))}:$t(e)?Rs(e):oe(e)&&!$(e)&&!Za(e)?String(e):e,Rs=(t,e="")=>{var n;return $t(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Te;class qu{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Te,!e&&Te&&(this.index=(Te.scopes||(Te.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){const n=Te;try{return Te=this,e()}finally{Te=n}}}on(){++this._on===1&&(this.prevScope=Te,Te=this)}off(){this._on>0&&--this._on===0&&(Te=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,r=this.scopes.length;n<r;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function zu(){return Te}let se;const Cs=new WeakSet;class sc{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Te&&Te.active&&Te.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Cs.has(this)&&(Cs.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||oc(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,co(this),ac(this);const e=se,n=ze;se=this,ze=!0;try{return this.fn()}finally{cc(this),se=e,ze=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)xi(e);this.deps=this.depsTail=void 0,co(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Cs.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ys(this)&&this.run()}get dirty(){return Ys(this)}}let ic=0,Bn,Hn;function oc(t,e=!1){if(t.flags|=8,e){t.next=Hn,Hn=t;return}t.next=Bn,Bn=t}function ki(){ic++}function Ni(){if(--ic>0)return;if(Hn){let e=Hn;for(Hn=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;Bn;){let e=Bn;for(Bn=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(r){t||(t=r)}e=n}}if(t)throw t}function ac(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function cc(t){let e,n=t.depsTail,r=n;for(;r;){const s=r.prevDep;r.version===-1?(r===n&&(n=s),xi(r),Ku(r)):e=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=s}t.deps=e,t.depsTail=n}function Ys(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(lc(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function lc(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Jn)||(t.globalVersion=Jn,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!Ys(t))))return;t.flags|=2;const e=t.dep,n=se,r=ze;se=t,ze=!0;try{ac(t);const s=t.fn(t._value);(e.version===0||Lt(s,t._value))&&(t.flags|=128,t._value=s,e.version++)}catch(s){throw e.version++,s}finally{se=n,ze=r,cc(t),t.flags&=-3}}function xi(t,e=!1){const{dep:n,prevSub:r,nextSub:s}=t;if(r&&(r.nextSub=s,t.prevSub=void 0),s&&(s.prevSub=r,t.nextSub=void 0),n.subs===t&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)xi(i,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Ku(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let ze=!0;const uc=[];function wt(){uc.push(ze),ze=!1}function Et(){const t=uc.pop();ze=t===void 0?!0:t}function co(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=se;se=void 0;try{e()}finally{se=n}}}let Jn=0;class Gu{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Di{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!se||!ze||se===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==se)n=this.activeLink=new Gu(se,this),se.deps?(n.prevDep=se.depsTail,se.depsTail.nextDep=n,se.depsTail=n):se.deps=se.depsTail=n,fc(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=se.depsTail,n.nextDep=void 0,se.depsTail.nextDep=n,se.depsTail=n,se.deps===n&&(se.deps=r)}return n}trigger(e){this.version++,Jn++,this.notify(e)}notify(e){ki();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Ni()}}}function fc(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let r=e.deps;r;r=r.nextDep)fc(r)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Xs=new WeakMap,Xt=Symbol(""),Qs=Symbol(""),Yn=Symbol("");function pe(t,e,n){if(ze&&se){let r=Xs.get(t);r||Xs.set(t,r=new Map);let s=r.get(n);s||(r.set(n,s=new Di),s.map=r,s.key=n),s.track()}}function gt(t,e,n,r,s,i){const o=Xs.get(t);if(!o){Jn++;return}const a=c=>{c&&c.trigger()};if(ki(),e==="clear")o.forEach(a);else{const c=$(t),l=c&&Ai(n);if(c&&n==="length"){const u=Number(r);o.forEach((f,h)=>{(h==="length"||h===Yn||!$t(h)&&h>=u)&&a(f)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),l&&a(o.get(Yn)),e){case"add":c?l&&a(o.get("length")):(a(o.get(Xt)),un(t)&&a(o.get(Qs)));break;case"delete":c||(a(o.get(Xt)),un(t)&&a(o.get(Qs)));break;case"set":un(t)&&a(o.get(Xt));break}}Ni()}function rn(t){const e=Y(t);return e===t?e:(pe(e,"iterate",Yn),He(t)?e:e.map(de))}function is(t){return pe(t=Y(t),"iterate",Yn),t}const Ju={__proto__:null,[Symbol.iterator](){return As(this,Symbol.iterator,de)},concat(...t){return rn(this).concat(...t.map(e=>$(e)?rn(e):e))},entries(){return As(this,"entries",t=>(t[1]=de(t[1]),t))},every(t,e){return ht(this,"every",t,e,void 0,arguments)},filter(t,e){return ht(this,"filter",t,e,n=>n.map(de),arguments)},find(t,e){return ht(this,"find",t,e,de,arguments)},findIndex(t,e){return ht(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return ht(this,"findLast",t,e,de,arguments)},findLastIndex(t,e){return ht(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return ht(this,"forEach",t,e,void 0,arguments)},includes(...t){return Ps(this,"includes",t)},indexOf(...t){return Ps(this,"indexOf",t)},join(t){return rn(this).join(t)},lastIndexOf(...t){return Ps(this,"lastIndexOf",t)},map(t,e){return ht(this,"map",t,e,void 0,arguments)},pop(){return kn(this,"pop")},push(...t){return kn(this,"push",t)},reduce(t,...e){return lo(this,"reduce",t,e)},reduceRight(t,...e){return lo(this,"reduceRight",t,e)},shift(){return kn(this,"shift")},some(t,e){return ht(this,"some",t,e,void 0,arguments)},splice(...t){return kn(this,"splice",t)},toReversed(){return rn(this).toReversed()},toSorted(t){return rn(this).toSorted(t)},toSpliced(...t){return rn(this).toSpliced(...t)},unshift(...t){return kn(this,"unshift",t)},values(){return As(this,"values",de)}};function As(t,e,n){const r=is(t),s=r[e]();return r!==t&&!He(t)&&(s._next=s.next,s.next=()=>{const i=s._next();return i.done||(i.value=n(i.value)),i}),s}const Yu=Array.prototype;function ht(t,e,n,r,s,i){const o=is(t),a=o!==t&&!He(t),c=o[e];if(c!==Yu[e]){const f=c.apply(t,i);return a?de(f):f}let l=n;o!==t&&(a?l=function(f,h){return n.call(this,de(f),h,t)}:n.length>2&&(l=function(f,h){return n.call(this,f,h,t)}));const u=c.call(o,l,r);return a&&s?s(u):u}function lo(t,e,n,r){const s=is(t);let i=n;return s!==t&&(He(t)?n.length>3&&(i=function(o,a,c){return n.call(this,o,a,c,t)}):i=function(o,a,c){return n.call(this,o,de(a),c,t)}),s[e](i,...r)}function Ps(t,e,n){const r=Y(t);pe(r,"iterate",Yn);const s=r[e](...n);return(s===-1||s===!1)&&Ui(n[0])?(n[0]=Y(n[0]),r[e](...n)):s}function kn(t,e,n=[]){wt(),ki();const r=Y(t)[e].apply(t,n);return Ni(),Et(),r}const Xu=Ti("__proto__,__v_isRef,__isVue"),dc=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter($t));function Qu(t){$t(t)||(t=String(t));const e=Y(this);return pe(e,"has",t),e.hasOwnProperty(t)}class hc{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,r){if(n==="__v_skip")return e.__v_skip;const s=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return i;if(n==="__v_raw")return r===(s?i?lf:_c:i?gc:mc).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(r)?e:void 0;const o=$(e);if(!s){let c;if(o&&(c=Ju[n]))return c;if(n==="hasOwnProperty")return Qu}const a=Reflect.get(e,n,_e(e)?e:r);if(($t(n)?dc.has(n):Xu(n))||(s||pe(e,"get",n),i))return a;if(_e(a)){const c=o&&Ai(n)?a:a.value;return s&&oe(c)?ei(c):c}return oe(a)?s?ei(a):os(a):a}}class pc extends hc{constructor(e=!1){super(!1,e)}set(e,n,r,s){let i=e[n];if(!this._isShallow){const c=Bt(i);if(!He(r)&&!Bt(r)&&(i=Y(i),r=Y(r)),!$(e)&&_e(i)&&!_e(r))return c||(i.value=r),!0}const o=$(e)&&Ai(n)?Number(n)<e.length:X(e,n),a=Reflect.set(e,n,r,_e(e)?e:s);return e===Y(s)&&(o?Lt(r,i)&&gt(e,"set",n,r):gt(e,"add",n,r)),a}deleteProperty(e,n){const r=X(e,n);e[n];const s=Reflect.deleteProperty(e,n);return s&&r&&gt(e,"delete",n,void 0),s}has(e,n){const r=Reflect.has(e,n);return(!$t(n)||!dc.has(n))&&pe(e,"has",n),r}ownKeys(e){return pe(e,"iterate",$(e)?"length":Xt),Reflect.ownKeys(e)}}class Zu extends hc{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const ef=new pc,tf=new Zu,nf=new pc(!0);const Zs=t=>t,br=t=>Reflect.getPrototypeOf(t);function rf(t,e,n){return function(...r){const s=this.__v_raw,i=Y(s),o=un(i),a=t==="entries"||t===Symbol.iterator&&o,c=t==="keys"&&o,l=s[t](...r),u=n?Zs:e?Ur:de;return!e&&pe(i,"iterate",c?Qs:Xt),{next(){const{value:f,done:h}=l.next();return h?{value:f,done:h}:{value:a?[u(f[0]),u(f[1])]:u(f),done:h}},[Symbol.iterator](){return this}}}}function wr(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function sf(t,e){const n={get(s){const i=this.__v_raw,o=Y(i),a=Y(s);t||(Lt(s,a)&&pe(o,"get",s),pe(o,"get",a));const{has:c}=br(o),l=e?Zs:t?Ur:de;if(c.call(o,s))return l(i.get(s));if(c.call(o,a))return l(i.get(a));i!==o&&i.get(s)},get size(){const s=this.__v_raw;return!t&&pe(Y(s),"iterate",Xt),s.size},has(s){const i=this.__v_raw,o=Y(i),a=Y(s);return t||(Lt(s,a)&&pe(o,"has",s),pe(o,"has",a)),s===a?i.has(s):i.has(s)||i.has(a)},forEach(s,i){const o=this,a=o.__v_raw,c=Y(a),l=e?Zs:t?Ur:de;return!t&&pe(c,"iterate",Xt),a.forEach((u,f)=>s.call(i,l(u),l(f),o))}};return ye(n,t?{add:wr("add"),set:wr("set"),delete:wr("delete"),clear:wr("clear")}:{add(s){!e&&!He(s)&&!Bt(s)&&(s=Y(s));const i=Y(this);return br(i).has.call(i,s)||(i.add(s),gt(i,"add",s,s)),this},set(s,i){!e&&!He(i)&&!Bt(i)&&(i=Y(i));const o=Y(this),{has:a,get:c}=br(o);let l=a.call(o,s);l||(s=Y(s),l=a.call(o,s));const u=c.call(o,s);return o.set(s,i),l?Lt(i,u)&&gt(o,"set",s,i):gt(o,"add",s,i),this},delete(s){const i=Y(this),{has:o,get:a}=br(i);let c=o.call(i,s);c||(s=Y(s),c=o.call(i,s)),a&&a.call(i,s);const l=i.delete(s);return c&&gt(i,"delete",s,void 0),l},clear(){const s=Y(this),i=s.size!==0,o=s.clear();return i&&gt(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=rf(s,t,e)}),n}function Li(t,e){const n=sf(t,e);return(r,s,i)=>s==="__v_isReactive"?!t:s==="__v_isReadonly"?t:s==="__v_raw"?r:Reflect.get(X(n,s)&&s in r?n:r,s,i)}const of={get:Li(!1,!1)},af={get:Li(!1,!0)},cf={get:Li(!0,!1)};const mc=new WeakMap,gc=new WeakMap,_c=new WeakMap,lf=new WeakMap;function uf(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ff(t){return t.__v_skip||!Object.isExtensible(t)?0:uf(Mu(t))}function os(t){return Bt(t)?t:Mi(t,!1,ef,of,mc)}function yc(t){return Mi(t,!1,nf,af,gc)}function ei(t){return Mi(t,!0,tf,cf,_c)}function Mi(t,e,n,r,s){if(!oe(t)||t.__v_raw&&!(e&&t.__v_isReactive))return t;const i=ff(t);if(i===0)return t;const o=s.get(t);if(o)return o;const a=new Proxy(t,i===2?r:n);return s.set(t,a),a}function fn(t){return Bt(t)?fn(t.__v_raw):!!(t&&t.__v_isReactive)}function Bt(t){return!!(t&&t.__v_isReadonly)}function He(t){return!!(t&&t.__v_isShallow)}function Ui(t){return t?!!t.__v_raw:!1}function Y(t){const e=t&&t.__v_raw;return e?Y(e):t}function df(t){return!X(t,"__v_skip")&&Object.isExtensible(t)&&ec(t,"__v_skip",!0),t}const de=t=>oe(t)?os(t):t,Ur=t=>oe(t)?ei(t):t;function _e(t){return t?t.__v_isRef===!0:!1}function Xn(t){return bc(t,!1)}function hf(t){return bc(t,!0)}function bc(t,e){return _e(t)?t:new pf(t,e)}class pf{constructor(e,n){this.dep=new Di,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:Y(e),this._value=n?e:de(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,r=this.__v_isShallow||He(e)||Bt(e);e=r?e:Y(e),Lt(e,n)&&(this._rawValue=e,this._value=r?e:de(e),this.dep.trigger())}}function dn(t){return _e(t)?t.value:t}const mf={get:(t,e,n)=>e==="__v_raw"?t:dn(Reflect.get(t,e,n)),set:(t,e,n,r)=>{const s=t[e];return _e(s)&&!_e(n)?(s.value=n,!0):Reflect.set(t,e,n,r)}};function wc(t){return fn(t)?t:new Proxy(t,mf)}class gf{constructor(e,n,r){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Di(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Jn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&se!==this)return oc(this,!0),!0}get value(){const e=this.dep.track();return lc(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function _f(t,e,n=!1){let r,s;return j(t)?r=t:(r=t.get,s=t.set),new gf(r,s,n)}const Er={},Fr=new WeakMap;let Gt;function yf(t,e=!1,n=Gt){if(n){let r=Fr.get(n);r||Fr.set(n,r=[]),r.push(t)}}function bf(t,e,n=ne){const{immediate:r,deep:s,once:i,scheduler:o,augmentJob:a,call:c}=n,l=O=>s?O:He(O)||s===!1||s===0?_t(O,1):_t(O);let u,f,h,m,_=!1,b=!1;if(_e(t)?(f=()=>t.value,_=He(t)):fn(t)?(f=()=>l(t),_=!0):$(t)?(b=!0,_=t.some(O=>fn(O)||He(O)),f=()=>t.map(O=>{if(_e(O))return O.value;if(fn(O))return l(O);if(j(O))return c?c(O,2):O()})):j(t)?e?f=c?()=>c(t,2):t:f=()=>{if(h){wt();try{h()}finally{Et()}}const O=Gt;Gt=u;try{return c?c(t,3,[m]):t(m)}finally{Gt=O}}:f=at,e&&s){const O=f,W=s===!0?1/0:s;f=()=>_t(O(),W)}const I=zu(),R=()=>{u.stop(),I&&I.active&&Ci(I.effects,u)};if(i&&e){const O=e;e=(...W)=>{O(...W),R()}}let A=b?new Array(t.length).fill(Er):Er;const k=O=>{if(!(!(u.flags&1)||!u.dirty&&!O))if(e){const W=u.run();if(s||_||(b?W.some((ie,z)=>Lt(ie,A[z])):Lt(W,A))){h&&h();const ie=Gt;Gt=u;try{const z=[W,A===Er?void 0:b&&A[0]===Er?[]:A,m];A=W,c?c(e,3,z):e(...z)}finally{Gt=ie}}}else u.run()};return a&&a(k),u=new sc(f),u.scheduler=o?()=>o(k,!1):k,m=O=>yf(O,!1,u),h=u.onStop=()=>{const O=Fr.get(u);if(O){if(c)c(O,4);else for(const W of O)W();Fr.delete(u)}},e?r?k(!0):A=u.run():o?o(k.bind(null,!0),!0):u.run(),R.pause=u.pause.bind(u),R.resume=u.resume.bind(u),R.stop=R,R}function _t(t,e=1/0,n){if(e<=0||!oe(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,_e(t))_t(t.value,e,n);else if($(t))for(let r=0;r<t.length;r++)_t(t[r],e,n);else if(Ya(t)||un(t))t.forEach(r=>{_t(r,e,n)});else if(Za(t)){for(const r in t)_t(t[r],e,n);for(const r of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,r)&&_t(t[r],e,n)}return t}/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ar(t,e,n,r){try{return r?t(...r):t()}catch(s){as(s,e,n)}}function ft(t,e,n,r){if(j(t)){const s=ar(t,e,n,r);return s&&Xa(s)&&s.catch(i=>{as(i,e,n)}),s}if($(t)){const s=[];for(let i=0;i<t.length;i++)s.push(ft(t[i],e,n,r));return s}}function as(t,e,n,r=!0){const s=e?e.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||ne;if(e){let a=e.parent;const c=e.proxy,l=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){const u=a.ec;if(u){for(let f=0;f<u.length;f++)if(u[f](t,c,l)===!1)return}a=a.parent}if(i){wt(),ar(i,null,10,[t,c,l]),Et();return}}wf(t,n,s,r,o)}function wf(t,e,n,r=!0,s=!1){if(s)throw t;console.error(t)}const we=[];let rt=-1;const hn=[];let Ct=null,sn=0;const Ec=Promise.resolve();let Br=null;function vc(t){const e=Br||Ec;return t?e.then(this?t.bind(this):t):e}function Ef(t){let e=rt+1,n=we.length;for(;e<n;){const r=e+n>>>1,s=we[r],i=Qn(s);i<t||i===t&&s.flags&2?e=r+1:n=r}return e}function Fi(t){if(!(t.flags&1)){const e=Qn(t),n=we[we.length-1];!n||!(t.flags&2)&&e>=Qn(n)?we.push(t):we.splice(Ef(e),0,t),t.flags|=1,Sc()}}function Sc(){Br||(Br=Ec.then(Tc))}function vf(t){$(t)?hn.push(...t):Ct&&t.id===-1?Ct.splice(sn+1,0,t):t.flags&1||(hn.push(t),t.flags|=1),Sc()}function uo(t,e,n=rt+1){for(;n<we.length;n++){const r=we[n];if(r&&r.flags&2){if(t&&r.id!==t.uid)continue;we.splice(n,1),n--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function Ic(t){if(hn.length){const e=[...new Set(hn)].sort((n,r)=>Qn(n)-Qn(r));if(hn.length=0,Ct){Ct.push(...e);return}for(Ct=e,sn=0;sn<Ct.length;sn++){const n=Ct[sn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Ct=null,sn=0}}const Qn=t=>t.id==null?t.flags&2?-1:1/0:t.id;function Tc(t){try{for(rt=0;rt<we.length;rt++){const e=we[rt];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ar(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;rt<we.length;rt++){const e=we[rt];e&&(e.flags&=-2)}rt=-1,we.length=0,Ic(),Br=null,(we.length||hn.length)&&Tc()}}let Le=null,Rc=null;function Hr(t){const e=Le;return Le=t,Rc=t&&t.type.__scopeId||null,e}function Sf(t,e=Le,n){if(!e||t._n)return t;const r=(...s)=>{r._d&&Vr(-1);const i=Hr(e);let o;try{o=t(...s)}finally{Hr(i),r._d&&Vr(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function ti(t,e){if(Le===null)return t;const n=fs(Le),r=t.dirs||(t.dirs=[]);for(let s=0;s<e.length;s++){let[i,o,a,c=ne]=e[s];i&&(j(i)&&(i={mounted:i,updated:i}),i.deep&&_t(o),r.push({dir:i,instance:n,value:o,oldValue:void 0,arg:a,modifiers:c}))}return t}function zt(t,e,n,r){const s=t.dirs,i=e&&e.dirs;for(let o=0;o<s.length;o++){const a=s[o];i&&(a.oldValue=i[o].value);let c=a.dir[r];c&&(wt(),ft(c,n,8,[t.el,a,t,e]),Et())}}const If=Symbol("_vte"),Tf=t=>t.__isTeleport,Rf=Symbol("_leaveCb");function Bi(t,e){t.shapeFlag&6&&t.component?(t.transition=e,Bi(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function Cc(t,e){return j(t)?ye({name:t.name},e,{setup:t}):t}function Ac(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}const $r=new WeakMap;function $n(t,e,n,r,s=!1){if($(t)){t.forEach((_,b)=>$n(_,e&&($(e)?e[b]:e),n,r,s));return}if(jn(r)&&!s){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&$n(t,e,n,r.component.subTree);return}const i=r.shapeFlag&4?fs(r.component):r.el,o=s?null:i,{i:a,r:c}=t,l=e&&e.r,u=a.refs===ne?a.refs={}:a.refs,f=a.setupState,h=Y(f),m=f===ne?Ja:_=>X(h,_);if(l!=null&&l!==c){if(fo(e),le(l))u[l]=null,m(l)&&(f[l]=null);else if(_e(l)){l.value=null;const _=e;_.k&&(u[_.k]=null)}}if(j(c))ar(c,a,12,[o,u]);else{const _=le(c),b=_e(c);if(_||b){const I=()=>{if(t.f){const R=_?m(c)?f[c]:u[c]:c.value;if(s)$(R)&&Ci(R,i);else if($(R))R.includes(i)||R.push(i);else if(_)u[c]=[i],m(c)&&(f[c]=u[c]);else{const A=[i];c.value=A,t.k&&(u[t.k]=A)}}else _?(u[c]=o,m(c)&&(f[c]=o)):b&&(c.value=o,t.k&&(u[t.k]=o))};if(o){const R=()=>{I(),$r.delete(t)};R.id=-1,$r.set(t,R),De(R,n)}else fo(t),I()}}}function fo(t){const e=$r.get(t);e&&(e.flags|=8,$r.delete(t))}ss().requestIdleCallback;ss().cancelIdleCallback;const jn=t=>!!t.type.__asyncLoader,Pc=t=>t.type.__isKeepAlive;function Cf(t,e){Oc(t,"a",e)}function Af(t,e){Oc(t,"da",e)}function Oc(t,e,n=me){const r=t.__wdc||(t.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return t()});if(cs(e,r,n),n){let s=n.parent;for(;s&&s.parent;)Pc(s.parent.vnode)&&Pf(r,e,n,s),s=s.parent}}function Pf(t,e,n,r){const s=cs(e,t,r,!0);Nc(()=>{Ci(r[e],s)},n)}function cs(t,e,n=me,r=!1){if(n){const s=n[t]||(n[t]=[]),i=e.__weh||(e.__weh=(...o)=>{wt();const a=cr(n),c=ft(e,n,t,o);return a(),Et(),c});return r?s.unshift(i):s.push(i),i}}const It=t=>(e,n=me)=>{(!er||t==="sp")&&cs(t,(...r)=>e(...r),n)},Of=It("bm"),kc=It("m"),kf=It("bu"),Nf=It("u"),xf=It("bum"),Nc=It("um"),Df=It("sp"),Lf=It("rtg"),Mf=It("rtc");function Uf(t,e=me){cs("ec",t,e)}const Ff="components";function xc(t,e){return Hf(Ff,t,!0,e)||t}const Bf=Symbol.for("v-ndc");function Hf(t,e,n=!0,r=!1){const s=Le||me;if(s){const i=s.type;{const a=Od(i,!1);if(a&&(a===e||a===$e(e)||a===rs($e(e))))return i}const o=ho(s[t]||i[t],e)||ho(s.appContext[t],e);return!o&&r?i:o}}function ho(t,e){return t&&(t[e]||t[$e(e)]||t[rs($e(e))])}function po(t,e,n,r){let s;const i=n,o=$(t);if(o||le(t)){const a=o&&fn(t);let c=!1,l=!1;a&&(c=!He(t),l=Bt(t),t=is(t)),s=new Array(t.length);for(let u=0,f=t.length;u<f;u++)s[u]=e(c?l?Ur(de(t[u])):de(t[u]):t[u],u,void 0,i)}else if(typeof t=="number"){s=new Array(t);for(let a=0;a<t;a++)s[a]=e(a+1,a,void 0,i)}else if(oe(t))if(t[Symbol.iterator])s=Array.from(t,(a,c)=>e(a,c,void 0,i));else{const a=Object.keys(t);s=new Array(a.length);for(let c=0,l=a.length;c<l;c++){const u=a[c];s[c]=e(t[u],u,c,i)}}else s=[];return s}const ni=t=>t?el(t)?fs(t):ni(t.parent):null,Vn=ye(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>ni(t.parent),$root:t=>ni(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Lc(t),$forceUpdate:t=>t.f||(t.f=()=>{Fi(t.update)}),$nextTick:t=>t.n||(t.n=vc.bind(t.proxy)),$watch:t=>ad.bind(t)}),Os=(t,e)=>t!==ne&&!t.__isScriptSetup&&X(t,e),$f={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:r,data:s,props:i,accessCache:o,type:a,appContext:c}=t;let l;if(e[0]!=="$"){const m=o[e];if(m!==void 0)switch(m){case 1:return r[e];case 2:return s[e];case 4:return n[e];case 3:return i[e]}else{if(Os(r,e))return o[e]=1,r[e];if(s!==ne&&X(s,e))return o[e]=2,s[e];if((l=t.propsOptions[0])&&X(l,e))return o[e]=3,i[e];if(n!==ne&&X(n,e))return o[e]=4,n[e];ri&&(o[e]=0)}}const u=Vn[e];let f,h;if(u)return e==="$attrs"&&pe(t.attrs,"get",""),u(t);if((f=a.__cssModules)&&(f=f[e]))return f;if(n!==ne&&X(n,e))return o[e]=4,n[e];if(h=c.config.globalProperties,X(h,e))return h[e]},set({_:t},e,n){const{data:r,setupState:s,ctx:i}=t;return Os(s,e)?(s[e]=n,!0):r!==ne&&X(r,e)?(r[e]=n,!0):X(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(i[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:r,appContext:s,propsOptions:i,type:o}},a){let c,l;return!!(n[a]||t!==ne&&a[0]!=="$"&&X(t,a)||Os(e,a)||(c=i[0])&&X(c,a)||X(r,a)||X(Vn,a)||X(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:X(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function mo(t){return $(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let ri=!0;function jf(t){const e=Lc(t),n=t.proxy,r=t.ctx;ri=!1,e.beforeCreate&&go(e.beforeCreate,t,"bc");const{data:s,computed:i,methods:o,watch:a,provide:c,inject:l,created:u,beforeMount:f,mounted:h,beforeUpdate:m,updated:_,activated:b,deactivated:I,beforeDestroy:R,beforeUnmount:A,destroyed:k,unmounted:O,render:W,renderTracked:ie,renderTriggered:z,errorCaptured:ve,serverPrefetch:Oe,expose:ke,inheritAttrs:je,components:Ue,directives:he,filters:Ne}=e;if(l&&Vf(l,r,null),o)for(const G in o){const q=o[G];j(q)&&(r[G]=q.bind(n))}if(s){const G=s.call(n,n);oe(G)&&(t.data=os(G))}if(ri=!0,i)for(const G in i){const q=i[G],Fe=j(q)?q.bind(n,n):j(q.get)?q.get.bind(n,n):at,Ye=!j(q)&&j(q.set)?q.set.bind(n):at,ue=Re({get:Fe,set:Ye});Object.defineProperty(r,G,{enumerable:!0,configurable:!0,get:()=>ue.value,set:ae=>ue.value=ae})}if(a)for(const G in a)Dc(a[G],r,n,G);if(c){const G=j(c)?c.call(n):c;Reflect.ownKeys(G).forEach(q=>{Rr(q,G[q])})}u&&go(u,t,"c");function Q(G,q){$(q)?q.forEach(Fe=>G(Fe.bind(n))):q&&G(q.bind(n))}if(Q(Of,f),Q(kc,h),Q(kf,m),Q(Nf,_),Q(Cf,b),Q(Af,I),Q(Uf,ve),Q(Mf,ie),Q(Lf,z),Q(xf,A),Q(Nc,O),Q(Df,Oe),$(ke))if(ke.length){const G=t.exposed||(t.exposed={});ke.forEach(q=>{Object.defineProperty(G,q,{get:()=>n[q],set:Fe=>n[q]=Fe,enumerable:!0})})}else t.exposed||(t.exposed={});W&&t.render===at&&(t.render=W),je!=null&&(t.inheritAttrs=je),Ue&&(t.components=Ue),he&&(t.directives=he),Oe&&Ac(t)}function Vf(t,e,n=at){$(t)&&(t=si(t));for(const r in t){const s=t[r];let i;oe(s)?"default"in s?i=ct(s.from||r,s.default,!0):i=ct(s.from||r):i=ct(s),_e(i)?Object.defineProperty(e,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):e[r]=i}}function go(t,e,n){ft($(t)?t.map(r=>r.bind(e.proxy)):t.bind(e.proxy),e,n)}function Dc(t,e,n,r){let s=r.includes(".")?Gc(n,r):()=>n[r];if(le(t)){const i=e[t];j(i)&&Cr(s,i)}else if(j(t))Cr(s,t.bind(n));else if(oe(t))if($(t))t.forEach(i=>Dc(i,e,n,r));else{const i=j(t.handler)?t.handler.bind(n):e[t.handler];j(i)&&Cr(s,i,t)}}function Lc(t){const e=t.type,{mixins:n,extends:r}=e,{mixins:s,optionsCache:i,config:{optionMergeStrategies:o}}=t.appContext,a=i.get(e);let c;return a?c=a:!s.length&&!n&&!r?c=e:(c={},s.length&&s.forEach(l=>jr(c,l,o,!0)),jr(c,e,o)),oe(e)&&i.set(e,c),c}function jr(t,e,n,r=!1){const{mixins:s,extends:i}=e;i&&jr(t,i,n,!0),s&&s.forEach(o=>jr(t,o,n,!0));for(const o in e)if(!(r&&o==="expose")){const a=Wf[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const Wf={data:_o,props:yo,emits:yo,methods:Ln,computed:Ln,beforeCreate:be,created:be,beforeMount:be,mounted:be,beforeUpdate:be,updated:be,beforeDestroy:be,beforeUnmount:be,destroyed:be,unmounted:be,activated:be,deactivated:be,errorCaptured:be,serverPrefetch:be,components:Ln,directives:Ln,watch:zf,provide:_o,inject:qf};function _o(t,e){return e?t?function(){return ye(j(t)?t.call(this,this):t,j(e)?e.call(this,this):e)}:e:t}function qf(t,e){return Ln(si(t),si(e))}function si(t){if($(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function be(t,e){return t?[...new Set([].concat(t,e))]:e}function Ln(t,e){return t?ye(Object.create(null),t,e):e}function yo(t,e){return t?$(t)&&$(e)?[...new Set([...t,...e])]:ye(Object.create(null),mo(t),mo(e??{})):e}function zf(t,e){if(!t)return e;if(!e)return t;const n=ye(Object.create(null),t);for(const r in e)n[r]=be(t[r],e[r]);return n}function Mc(){return{app:null,config:{isNativeTag:Ja,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Kf=0;function Gf(t,e){return function(r,s=null){j(r)||(r=ye({},r)),s!=null&&!oe(s)&&(s=null);const i=Mc(),o=new WeakSet,a=[];let c=!1;const l=i.app={_uid:Kf++,_component:r,_props:s,_container:null,_context:i,_instance:null,version:Nd,get config(){return i.config},set config(u){},use(u,...f){return o.has(u)||(u&&j(u.install)?(o.add(u),u.install(l,...f)):j(u)&&(o.add(u),u(l,...f))),l},mixin(u){return i.mixins.includes(u)||i.mixins.push(u),l},component(u,f){return f?(i.components[u]=f,l):i.components[u]},directive(u,f){return f?(i.directives[u]=f,l):i.directives[u]},mount(u,f,h){if(!c){const m=l._ceVNode||Ce(r,s);return m.appContext=i,h===!0?h="svg":h===!1&&(h=void 0),t(m,u,h),c=!0,l._container=u,u.__vue_app__=l,fs(m.component)}},onUnmount(u){a.push(u)},unmount(){c&&(ft(a,l._instance,16),t(null,l._container),delete l._container.__vue_app__)},provide(u,f){return i.provides[u]=f,l},runWithContext(u){const f=pn;pn=l;try{return u()}finally{pn=f}}};return l}}let pn=null;function Rr(t,e){if(me){let n=me.provides;const r=me.parent&&me.parent.provides;r===n&&(n=me.provides=Object.create(r)),n[t]=e}}function ct(t,e,n=!1){const r=Td();if(r||pn){let s=pn?pn._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(s&&t in s)return s[t];if(arguments.length>1)return n&&j(e)?e.call(r&&r.proxy):e}}const Uc={},Fc=()=>Object.create(Uc),Bc=t=>Object.getPrototypeOf(t)===Uc;function Jf(t,e,n,r=!1){const s={},i=Fc();t.propsDefaults=Object.create(null),Hc(t,e,s,i);for(const o in t.propsOptions[0])o in s||(s[o]=void 0);n?t.props=r?s:yc(s):t.type.props?t.props=s:t.props=i,t.attrs=i}function Yf(t,e,n,r){const{props:s,attrs:i,vnode:{patchFlag:o}}=t,a=Y(s),[c]=t.propsOptions;let l=!1;if((r||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let f=0;f<u.length;f++){let h=u[f];if(ls(t.emitsOptions,h))continue;const m=e[h];if(c)if(X(i,h))m!==i[h]&&(i[h]=m,l=!0);else{const _=$e(h);s[_]=ii(c,a,_,m,t,!1)}else m!==i[h]&&(i[h]=m,l=!0)}}}else{Hc(t,e,s,i)&&(l=!0);let u;for(const f in a)(!e||!X(e,f)&&((u=tn(f))===f||!X(e,u)))&&(c?n&&(n[f]!==void 0||n[u]!==void 0)&&(s[f]=ii(c,a,f,void 0,t,!0)):delete s[f]);if(i!==a)for(const f in i)(!e||!X(e,f))&&(delete i[f],l=!0)}l&&gt(t.attrs,"set","")}function Hc(t,e,n,r){const[s,i]=t.propsOptions;let o=!1,a;if(e)for(let c in e){if(Fn(c))continue;const l=e[c];let u;s&&X(s,u=$e(c))?!i||!i.includes(u)?n[u]=l:(a||(a={}))[u]=l:ls(t.emitsOptions,c)||(!(c in r)||l!==r[c])&&(r[c]=l,o=!0)}if(i){const c=Y(n),l=a||ne;for(let u=0;u<i.length;u++){const f=i[u];n[f]=ii(s,c,f,l[f],t,!X(l,f))}}return o}function ii(t,e,n,r,s,i){const o=t[n];if(o!=null){const a=X(o,"default");if(a&&r===void 0){const c=o.default;if(o.type!==Function&&!o.skipFactory&&j(c)){const{propsDefaults:l}=s;if(n in l)r=l[n];else{const u=cr(s);r=l[n]=c.call(null,e),u()}}else r=c;s.ce&&s.ce._setProp(n,r)}o[0]&&(i&&!a?r=!1:o[1]&&(r===""||r===tn(n))&&(r=!0))}return r}const Xf=new WeakMap;function $c(t,e,n=!1){const r=n?Xf:e.propsCache,s=r.get(t);if(s)return s;const i=t.props,o={},a=[];let c=!1;if(!j(t)){const u=f=>{c=!0;const[h,m]=$c(f,e,!0);ye(o,h),m&&a.push(...m)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!i&&!c)return oe(t)&&r.set(t,ln),ln;if($(i))for(let u=0;u<i.length;u++){const f=$e(i[u]);bo(f)&&(o[f]=ne)}else if(i)for(const u in i){const f=$e(u);if(bo(f)){const h=i[u],m=o[f]=$(h)||j(h)?{type:h}:ye({},h),_=m.type;let b=!1,I=!0;if($(_))for(let R=0;R<_.length;++R){const A=_[R],k=j(A)&&A.name;if(k==="Boolean"){b=!0;break}else k==="String"&&(I=!1)}else b=j(_)&&_.name==="Boolean";m[0]=b,m[1]=I,(b||X(m,"default"))&&a.push(f)}}const l=[o,a];return oe(t)&&r.set(t,l),l}function bo(t){return t[0]!=="$"&&!Fn(t)}const Hi=t=>t==="_"||t==="_ctx"||t==="$stable",$i=t=>$(t)?t.map(it):[it(t)],Qf=(t,e,n)=>{if(e._n)return e;const r=Sf((...s)=>$i(e(...s)),n);return r._c=!1,r},jc=(t,e,n)=>{const r=t._ctx;for(const s in t){if(Hi(s))continue;const i=t[s];if(j(i))e[s]=Qf(s,i,r);else if(i!=null){const o=$i(i);e[s]=()=>o}}},Vc=(t,e)=>{const n=$i(e);t.slots.default=()=>n},Wc=(t,e,n)=>{for(const r in e)(n||!Hi(r))&&(t[r]=e[r])},Zf=(t,e,n)=>{const r=t.slots=Fc();if(t.vnode.shapeFlag&32){const s=e._;s?(Wc(r,e,n),n&&ec(r,"_",s,!0)):jc(e,r)}else e&&Vc(t,e)},ed=(t,e,n)=>{const{vnode:r,slots:s}=t;let i=!0,o=ne;if(r.shapeFlag&32){const a=e._;a?n&&a===1?i=!1:Wc(s,e,n):(i=!e.$stable,jc(e,s)),o=e}else e&&(Vc(t,e),o={default:1});if(i)for(const a in s)!Hi(a)&&o[a]==null&&delete s[a]},De=md;function td(t){return nd(t)}function nd(t,e){const n=ss();n.__VUE__=!0;const{insert:r,remove:s,patchProp:i,createElement:o,createText:a,createComment:c,setText:l,setElementText:u,parentNode:f,nextSibling:h,setScopeId:m=at,insertStaticContent:_}=t,b=(d,p,g,E=null,S=null,w=null,N=void 0,P=null,C=!!p.dynamicChildren)=>{if(d===p)return;d&&!Nn(d,p)&&(E=v(d),ae(d,S,w,!0),d=null),p.patchFlag===-2&&(C=!1,p.dynamicChildren=null);const{type:T,ref:F,shapeFlag:D}=p;switch(T){case us:I(d,p,g,E);break;case Ht:R(d,p,g,E);break;case Ns:d==null&&A(p,g,E,N);break;case We:Ue(d,p,g,E,S,w,N,P,C);break;default:D&1?W(d,p,g,E,S,w,N,P,C):D&6?he(d,p,g,E,S,w,N,P,C):(D&64||D&128)&&T.process(d,p,g,E,S,w,N,P,C,M)}F!=null&&S?$n(F,d&&d.ref,w,p||d,!p):F==null&&d&&d.ref!=null&&$n(d.ref,null,w,d,!0)},I=(d,p,g,E)=>{if(d==null)r(p.el=a(p.children),g,E);else{const S=p.el=d.el;p.children!==d.children&&l(S,p.children)}},R=(d,p,g,E)=>{d==null?r(p.el=c(p.children||""),g,E):p.el=d.el},A=(d,p,g,E)=>{[d.el,d.anchor]=_(d.children,p,g,E,d.el,d.anchor)},k=({el:d,anchor:p},g,E)=>{let S;for(;d&&d!==p;)S=h(d),r(d,g,E),d=S;r(p,g,E)},O=({el:d,anchor:p})=>{let g;for(;d&&d!==p;)g=h(d),s(d),d=g;s(p)},W=(d,p,g,E,S,w,N,P,C)=>{p.type==="svg"?N="svg":p.type==="math"&&(N="mathml"),d==null?ie(p,g,E,S,w,N,P,C):Oe(d,p,S,w,N,P,C)},ie=(d,p,g,E,S,w,N,P)=>{let C,T;const{props:F,shapeFlag:D,transition:U,dirs:H}=d;if(C=d.el=o(d.type,w,F&&F.is,F),D&8?u(C,d.children):D&16&&ve(d.children,C,null,E,S,ks(d,w),N,P),H&&zt(d,null,E,"created"),z(C,d,d.scopeId,N,E),F){for(const re in F)re!=="value"&&!Fn(re)&&i(C,re,null,F[re],w,E);"value"in F&&i(C,"value",null,F.value,w),(T=F.onVnodeBeforeMount)&&tt(T,E,d)}H&&zt(d,null,E,"beforeMount");const K=rd(S,U);K&&U.beforeEnter(C),r(C,p,g),((T=F&&F.onVnodeMounted)||K||H)&&De(()=>{T&&tt(T,E,d),K&&U.enter(C),H&&zt(d,null,E,"mounted")},S)},z=(d,p,g,E,S)=>{if(g&&m(d,g),E)for(let w=0;w<E.length;w++)m(d,E[w]);if(S){let w=S.subTree;if(p===w||Yc(w.type)&&(w.ssContent===p||w.ssFallback===p)){const N=S.vnode;z(d,N,N.scopeId,N.slotScopeIds,S.parent)}}},ve=(d,p,g,E,S,w,N,P,C=0)=>{for(let T=C;T<d.length;T++){const F=d[T]=P?Pt(d[T]):it(d[T]);b(null,F,p,g,E,S,w,N,P)}},Oe=(d,p,g,E,S,w,N)=>{const P=p.el=d.el;let{patchFlag:C,dynamicChildren:T,dirs:F}=p;C|=d.patchFlag&16;const D=d.props||ne,U=p.props||ne;let H;if(g&&Kt(g,!1),(H=U.onVnodeBeforeUpdate)&&tt(H,g,p,d),F&&zt(p,d,g,"beforeUpdate"),g&&Kt(g,!0),(D.innerHTML&&U.innerHTML==null||D.textContent&&U.textContent==null)&&u(P,""),T?ke(d.dynamicChildren,T,P,g,E,ks(p,S),w):N||q(d,p,P,null,g,E,ks(p,S),w,!1),C>0){if(C&16)je(P,D,U,g,S);else if(C&2&&D.class!==U.class&&i(P,"class",null,U.class,S),C&4&&i(P,"style",D.style,U.style,S),C&8){const K=p.dynamicProps;for(let re=0;re<K.length;re++){const Z=K[re],Se=D[Z],Ie=U[Z];(Ie!==Se||Z==="value")&&i(P,Z,Se,Ie,S,g)}}C&1&&d.children!==p.children&&u(P,p.children)}else!N&&T==null&&je(P,D,U,g,S);((H=U.onVnodeUpdated)||F)&&De(()=>{H&&tt(H,g,p,d),F&&zt(p,d,g,"updated")},E)},ke=(d,p,g,E,S,w,N)=>{for(let P=0;P<p.length;P++){const C=d[P],T=p[P],F=C.el&&(C.type===We||!Nn(C,T)||C.shapeFlag&198)?f(C.el):g;b(C,T,F,null,E,S,w,N,!0)}},je=(d,p,g,E,S)=>{if(p!==g){if(p!==ne)for(const w in p)!Fn(w)&&!(w in g)&&i(d,w,p[w],null,S,E);for(const w in g){if(Fn(w))continue;const N=g[w],P=p[w];N!==P&&w!=="value"&&i(d,w,P,N,S,E)}"value"in g&&i(d,"value",p.value,g.value,S)}},Ue=(d,p,g,E,S,w,N,P,C)=>{const T=p.el=d?d.el:a(""),F=p.anchor=d?d.anchor:a("");let{patchFlag:D,dynamicChildren:U,slotScopeIds:H}=p;H&&(P=P?P.concat(H):H),d==null?(r(T,g,E),r(F,g,E),ve(p.children||[],g,F,S,w,N,P,C)):D>0&&D&64&&U&&d.dynamicChildren?(ke(d.dynamicChildren,U,g,S,w,N,P),(p.key!=null||S&&p===S.subTree)&&qc(d,p,!0)):q(d,p,g,F,S,w,N,P,C)},he=(d,p,g,E,S,w,N,P,C)=>{p.slotScopeIds=P,d==null?p.shapeFlag&512?S.ctx.activate(p,g,E,N,C):Ne(p,g,E,S,w,N,C):dt(d,p,C)},Ne=(d,p,g,E,S,w,N)=>{const P=d.component=Id(d,E,S);if(Pc(d)&&(P.ctx.renderer=M),Rd(P,!1,N),P.asyncDep){if(S&&S.registerDep(P,Q,N),!d.el){const C=P.subTree=Ce(Ht);R(null,C,p,g),d.placeholder=C.el}}else Q(P,d,p,g,S,w,N)},dt=(d,p,g)=>{const E=p.component=d.component;if(hd(d,p,g))if(E.asyncDep&&!E.asyncResolved){G(E,p,g);return}else E.next=p,E.update();else p.el=d.el,E.vnode=p},Q=(d,p,g,E,S,w,N)=>{const P=()=>{if(d.isMounted){let{next:D,bu:U,u:H,parent:K,vnode:re}=d;{const Ze=zc(d);if(Ze){D&&(D.el=re.el,G(d,D,N)),Ze.asyncDep.then(()=>{d.isUnmounted||P()});return}}let Z=D,Se;Kt(d,!1),D?(D.el=re.el,G(d,D,N)):D=re,U&&Ir(U),(Se=D.props&&D.props.onVnodeBeforeUpdate)&&tt(Se,K,D,re),Kt(d,!0);const Ie=Eo(d),Qe=d.subTree;d.subTree=Ie,b(Qe,Ie,f(Qe.el),v(Qe),d,S,w),D.el=Ie.el,Z===null&&pd(d,Ie.el),H&&De(H,S),(Se=D.props&&D.props.onVnodeUpdated)&&De(()=>tt(Se,K,D,re),S)}else{let D;const{el:U,props:H}=p,{bm:K,m:re,parent:Z,root:Se,type:Ie}=d,Qe=jn(p);Kt(d,!1),K&&Ir(K),!Qe&&(D=H&&H.onVnodeBeforeMount)&&tt(D,Z,p),Kt(d,!0);{Se.ce&&Se.ce._def.shadowRoot!==!1&&Se.ce._injectChildStyle(Ie);const Ze=d.subTree=Eo(d);b(null,Ze,g,E,d,S,w),p.el=Ze.el}if(re&&De(re,S),!Qe&&(D=H&&H.onVnodeMounted)){const Ze=p;De(()=>tt(D,Z,Ze),S)}(p.shapeFlag&256||Z&&jn(Z.vnode)&&Z.vnode.shapeFlag&256)&&d.a&&De(d.a,S),d.isMounted=!0,p=g=E=null}};d.scope.on();const C=d.effect=new sc(P);d.scope.off();const T=d.update=C.run.bind(C),F=d.job=C.runIfDirty.bind(C);F.i=d,F.id=d.uid,C.scheduler=()=>Fi(F),Kt(d,!0),T()},G=(d,p,g)=>{p.component=d;const E=d.vnode.props;d.vnode=p,d.next=null,Yf(d,p.props,E,g),ed(d,p.children,g),wt(),uo(d),Et()},q=(d,p,g,E,S,w,N,P,C=!1)=>{const T=d&&d.children,F=d?d.shapeFlag:0,D=p.children,{patchFlag:U,shapeFlag:H}=p;if(U>0){if(U&128){Ye(T,D,g,E,S,w,N,P,C);return}else if(U&256){Fe(T,D,g,E,S,w,N,P,C);return}}H&8?(F&16&&Be(T,S,w),D!==T&&u(g,D)):F&16?H&16?Ye(T,D,g,E,S,w,N,P,C):Be(T,S,w,!0):(F&8&&u(g,""),H&16&&ve(D,g,E,S,w,N,P,C))},Fe=(d,p,g,E,S,w,N,P,C)=>{d=d||ln,p=p||ln;const T=d.length,F=p.length,D=Math.min(T,F);let U;for(U=0;U<D;U++){const H=p[U]=C?Pt(p[U]):it(p[U]);b(d[U],H,g,null,S,w,N,P,C)}T>F?Be(d,S,w,!0,!1,D):ve(p,g,E,S,w,N,P,C,D)},Ye=(d,p,g,E,S,w,N,P,C)=>{let T=0;const F=p.length;let D=d.length-1,U=F-1;for(;T<=D&&T<=U;){const H=d[T],K=p[T]=C?Pt(p[T]):it(p[T]);if(Nn(H,K))b(H,K,g,null,S,w,N,P,C);else break;T++}for(;T<=D&&T<=U;){const H=d[D],K=p[U]=C?Pt(p[U]):it(p[U]);if(Nn(H,K))b(H,K,g,null,S,w,N,P,C);else break;D--,U--}if(T>D){if(T<=U){const H=U+1,K=H<F?p[H].el:E;for(;T<=U;)b(null,p[T]=C?Pt(p[T]):it(p[T]),g,K,S,w,N,P,C),T++}}else if(T>U)for(;T<=D;)ae(d[T],S,w,!0),T++;else{const H=T,K=T,re=new Map;for(T=K;T<=U;T++){const xe=p[T]=C?Pt(p[T]):it(p[T]);xe.key!=null&&re.set(xe.key,T)}let Z,Se=0;const Ie=U-K+1;let Qe=!1,Ze=0;const On=new Array(Ie);for(T=0;T<Ie;T++)On[T]=0;for(T=H;T<=D;T++){const xe=d[T];if(Se>=Ie){ae(xe,S,w,!0);continue}let et;if(xe.key!=null)et=re.get(xe.key);else for(Z=K;Z<=U;Z++)if(On[Z-K]===0&&Nn(xe,p[Z])){et=Z;break}et===void 0?ae(xe,S,w,!0):(On[et-K]=T+1,et>=Ze?Ze=et:Qe=!0,b(xe,p[et],g,null,S,w,N,P,C),Se++)}const so=Qe?sd(On):ln;for(Z=so.length-1,T=Ie-1;T>=0;T--){const xe=K+T,et=p[xe],io=p[xe+1],oo=xe+1<F?io.el||io.placeholder:E;On[T]===0?b(null,et,g,oo,S,w,N,P,C):Qe&&(Z<0||T!==so[Z]?ue(et,g,oo,2):Z--)}}},ue=(d,p,g,E,S=null)=>{const{el:w,type:N,transition:P,children:C,shapeFlag:T}=d;if(T&6){ue(d.component.subTree,p,g,E);return}if(T&128){d.suspense.move(p,g,E);return}if(T&64){N.move(d,p,g,M);return}if(N===We){r(w,p,g);for(let D=0;D<C.length;D++)ue(C[D],p,g,E);r(d.anchor,p,g);return}if(N===Ns){k(d,p,g);return}if(E!==2&&T&1&&P)if(E===0)P.beforeEnter(w),r(w,p,g),De(()=>P.enter(w),S);else{const{leave:D,delayLeave:U,afterLeave:H}=P,K=()=>{d.ctx.isUnmounted?s(w):r(w,p,g)},re=()=>{w._isLeaving&&w[Rf](!0),D(w,()=>{K(),H&&H()})};U?U(w,K,re):re()}else r(w,p,g)},ae=(d,p,g,E=!1,S=!1)=>{const{type:w,props:N,ref:P,children:C,dynamicChildren:T,shapeFlag:F,patchFlag:D,dirs:U,cacheIndex:H}=d;if(D===-2&&(S=!1),P!=null&&(wt(),$n(P,null,g,d,!0),Et()),H!=null&&(p.renderCache[H]=void 0),F&256){p.ctx.deactivate(d);return}const K=F&1&&U,re=!jn(d);let Z;if(re&&(Z=N&&N.onVnodeBeforeUnmount)&&tt(Z,p,d),F&6)qt(d.component,g,E);else{if(F&128){d.suspense.unmount(g,E);return}K&&zt(d,null,p,"beforeUnmount"),F&64?d.type.remove(d,p,g,M,E):T&&!T.hasOnce&&(w!==We||D>0&&D&64)?Be(T,p,g,!1,!0):(w===We&&D&384||!S&&F&16)&&Be(C,p,g),E&&Xe(d)}(re&&(Z=N&&N.onVnodeUnmounted)||K)&&De(()=>{Z&&tt(Z,p,d),K&&zt(d,null,p,"unmounted")},g)},Xe=d=>{const{type:p,el:g,anchor:E,transition:S}=d;if(p===We){Ve(g,E);return}if(p===Ns){O(d);return}const w=()=>{s(g),S&&!S.persisted&&S.afterLeave&&S.afterLeave()};if(d.shapeFlag&1&&S&&!S.persisted){const{leave:N,delayLeave:P}=S,C=()=>N(g,w);P?P(d.el,w,C):C()}else w()},Ve=(d,p)=>{let g;for(;d!==p;)g=h(d),s(d),d=g;s(p)},qt=(d,p,g)=>{const{bum:E,scope:S,job:w,subTree:N,um:P,m:C,a:T}=d;wo(C),wo(T),E&&Ir(E),S.stop(),w&&(w.flags|=8,ae(N,d,p,g)),P&&De(P,p),De(()=>{d.isUnmounted=!0},p)},Be=(d,p,g,E=!1,S=!1,w=0)=>{for(let N=w;N<d.length;N++)ae(d[N],p,g,E,S)},v=d=>{if(d.shapeFlag&6)return v(d.component.subTree);if(d.shapeFlag&128)return d.suspense.next();const p=h(d.anchor||d.el),g=p&&p[If];return g?h(g):p};let L=!1;const x=(d,p,g)=>{d==null?p._vnode&&ae(p._vnode,null,null,!0):b(p._vnode||null,d,p,null,null,null,g),p._vnode=d,L||(L=!0,uo(),Ic(),L=!1)},M={p:b,um:ae,m:ue,r:Xe,mt:Ne,mc:ve,pc:q,pbc:ke,n:v,o:t};return{render:x,hydrate:void 0,createApp:Gf(x)}}function ks({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Kt({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function rd(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function qc(t,e,n=!1){const r=t.children,s=e.children;if($(r)&&$(s))for(let i=0;i<r.length;i++){const o=r[i];let a=s[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[i]=Pt(s[i]),a.el=o.el),!n&&a.patchFlag!==-2&&qc(o,a)),a.type===us&&a.patchFlag!==-1&&(a.el=o.el),a.type===Ht&&!a.el&&(a.el=o.el)}}function sd(t){const e=t.slice(),n=[0];let r,s,i,o,a;const c=t.length;for(r=0;r<c;r++){const l=t[r];if(l!==0){if(s=n[n.length-1],t[s]<l){e[r]=s,n.push(r);continue}for(i=0,o=n.length-1;i<o;)a=i+o>>1,t[n[a]]<l?i=a+1:o=a;l<t[n[i]]&&(i>0&&(e[r]=n[i-1]),n[i]=r)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=e[o];return n}function zc(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:zc(e)}function wo(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}const id=Symbol.for("v-scx"),od=()=>ct(id);function Cr(t,e,n){return Kc(t,e,n)}function Kc(t,e,n=ne){const{immediate:r,deep:s,flush:i,once:o}=n,a=ye({},n),c=e&&r||!e&&i!=="post";let l;if(er){if(i==="sync"){const m=od();l=m.__watcherHandles||(m.__watcherHandles=[])}else if(!c){const m=()=>{};return m.stop=at,m.resume=at,m.pause=at,m}}const u=me;a.call=(m,_,b)=>ft(m,u,_,b);let f=!1;i==="post"?a.scheduler=m=>{De(m,u&&u.suspense)}:i!=="sync"&&(f=!0,a.scheduler=(m,_)=>{_?m():Fi(m)}),a.augmentJob=m=>{e&&(m.flags|=4),f&&(m.flags|=2,u&&(m.id=u.uid,m.i=u))};const h=bf(t,e,a);return er&&(l?l.push(h):c&&h()),h}function ad(t,e,n){const r=this.proxy,s=le(t)?t.includes(".")?Gc(r,t):()=>r[t]:t.bind(r,r);let i;j(e)?i=e:(i=e.handler,n=e);const o=cr(this),a=Kc(s,i.bind(r),n);return o(),a}function Gc(t,e){const n=e.split(".");return()=>{let r=t;for(let s=0;s<n.length&&r;s++)r=r[n[s]];return r}}const cd=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${$e(e)}Modifiers`]||t[`${tn(e)}Modifiers`];function ld(t,e,...n){if(t.isUnmounted)return;const r=t.vnode.props||ne;let s=n;const i=e.startsWith("update:"),o=i&&cd(r,e.slice(7));o&&(o.trim&&(s=n.map(u=>le(u)?u.trim():u)),o.number&&(s=n.map(Js)));let a,c=r[a=Ts(e)]||r[a=Ts($e(e))];!c&&i&&(c=r[a=Ts(tn(e))]),c&&ft(c,t,6,s);const l=r[a+"Once"];if(l){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,ft(l,t,6,s)}}const ud=new WeakMap;function Jc(t,e,n=!1){const r=n?ud:e.emitsCache,s=r.get(t);if(s!==void 0)return s;const i=t.emits;let o={},a=!1;if(!j(t)){const c=l=>{const u=Jc(l,e,!0);u&&(a=!0,ye(o,u))};!n&&e.mixins.length&&e.mixins.forEach(c),t.extends&&c(t.extends),t.mixins&&t.mixins.forEach(c)}return!i&&!a?(oe(t)&&r.set(t,null),null):($(i)?i.forEach(c=>o[c]=null):ye(o,i),oe(t)&&r.set(t,o),o)}function ls(t,e){return!t||!es(e)?!1:(e=e.slice(2).replace(/Once$/,""),X(t,e[0].toLowerCase()+e.slice(1))||X(t,tn(e))||X(t,e))}function Eo(t){const{type:e,vnode:n,proxy:r,withProxy:s,propsOptions:[i],slots:o,attrs:a,emit:c,render:l,renderCache:u,props:f,data:h,setupState:m,ctx:_,inheritAttrs:b}=t,I=Hr(t);let R,A;try{if(n.shapeFlag&4){const O=s||r,W=O;R=it(l.call(W,O,u,f,m,h,_)),A=a}else{const O=e;R=it(O.length>1?O(f,{attrs:a,slots:o,emit:c}):O(f,null)),A=e.props?a:fd(a)}}catch(O){Wn.length=0,as(O,t,1),R=Ce(Ht)}let k=R;if(A&&b!==!1){const O=Object.keys(A),{shapeFlag:W}=k;O.length&&W&7&&(i&&O.some(Ri)&&(A=dd(A,i)),k=bn(k,A,!1,!0))}return n.dirs&&(k=bn(k,null,!1,!0),k.dirs=k.dirs?k.dirs.concat(n.dirs):n.dirs),n.transition&&Bi(k,n.transition),R=k,Hr(I),R}const fd=t=>{let e;for(const n in t)(n==="class"||n==="style"||es(n))&&((e||(e={}))[n]=t[n]);return e},dd=(t,e)=>{const n={};for(const r in t)(!Ri(r)||!(r.slice(9)in e))&&(n[r]=t[r]);return n};function hd(t,e,n){const{props:r,children:s,component:i}=t,{props:o,children:a,patchFlag:c}=e,l=i.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?vo(r,o,l):!!o;if(c&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const h=u[f];if(o[h]!==r[h]&&!ls(l,h))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:r===o?!1:r?o?vo(r,o,l):!0:!!o;return!1}function vo(t,e,n){const r=Object.keys(e);if(r.length!==Object.keys(t).length)return!0;for(let s=0;s<r.length;s++){const i=r[s];if(e[i]!==t[i]&&!ls(n,i))return!0}return!1}function pd({vnode:t,parent:e},n){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===t&&(r.el=t.el),r===t)(t=e.vnode).el=n,e=e.parent;else break}}const Yc=t=>t.__isSuspense;function md(t,e){e&&e.pendingBranch?$(t)?e.effects.push(...t):e.effects.push(t):vf(t)}const We=Symbol.for("v-fgt"),us=Symbol.for("v-txt"),Ht=Symbol.for("v-cmt"),Ns=Symbol.for("v-stc"),Wn=[];let Me=null;function st(t=!1){Wn.push(Me=t?null:[])}function gd(){Wn.pop(),Me=Wn[Wn.length-1]||null}let Zn=1;function Vr(t,e=!1){Zn+=t,t<0&&Me&&e&&(Me.hasOnce=!0)}function Xc(t){return t.dynamicChildren=Zn>0?Me||ln:null,gd(),Zn>0&&Me&&Me.push(t),t}function At(t,e,n,r,s,i){return Xc(fe(t,e,n,r,s,i,!0))}function Qc(t,e,n,r,s){return Xc(Ce(t,e,n,r,s,!0))}function Wr(t){return t?t.__v_isVNode===!0:!1}function Nn(t,e){return t.type===e.type&&t.key===e.key}const Zc=({key:t})=>t??null,Ar=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?le(t)||_e(t)||j(t)?{i:Le,r:t,k:e,f:!!n}:t:null);function fe(t,e=null,n=null,r=0,s=null,i=t===We?0:1,o=!1,a=!1){const c={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&Zc(e),ref:e&&Ar(e),scopeId:Rc,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Le};return a?(ji(c,n),i&128&&t.normalize(c)):n&&(c.shapeFlag|=le(n)?8:16),Zn>0&&!o&&Me&&(c.patchFlag>0||i&6)&&c.patchFlag!==32&&Me.push(c),c}const Ce=_d;function _d(t,e=null,n=null,r=0,s=null,i=!1){if((!t||t===Bf)&&(t=Ht),Wr(t)){const a=bn(t,e,!0);return n&&ji(a,n),Zn>0&&!i&&Me&&(a.shapeFlag&6?Me[Me.indexOf(t)]=a:Me.push(a)),a.patchFlag=-2,a}if(kd(t)&&(t=t.__vccOpts),e){e=yd(e);let{class:a,style:c}=e;a&&!le(a)&&(e.class=Oi(a)),oe(c)&&(Ui(c)&&!$(c)&&(c=ye({},c)),e.style=Pi(c))}const o=le(t)?1:Yc(t)?128:Tf(t)?64:oe(t)?4:j(t)?2:0;return fe(t,e,n,r,s,o,i,!0)}function yd(t){return t?Ui(t)||Bc(t)?ye({},t):t:null}function bn(t,e,n=!1,r=!1){const{props:s,ref:i,patchFlag:o,children:a,transition:c}=t,l=e?Ed(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:l,key:l&&Zc(l),ref:e&&e.ref?n&&i?$(i)?i.concat(Ar(e)):[i,Ar(e)]:Ar(e):i,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==We?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:c,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&bn(t.ssContent),ssFallback:t.ssFallback&&bn(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return c&&r&&Bi(u,c.clone(u)),u}function bd(t=" ",e=0){return Ce(us,null,t,e)}function wd(t="",e=!1){return e?(st(),Qc(Ht,null,t)):Ce(Ht,null,t)}function it(t){return t==null||typeof t=="boolean"?Ce(Ht):$(t)?Ce(We,null,t.slice()):Wr(t)?Pt(t):Ce(us,null,String(t))}function Pt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:bn(t)}function ji(t,e){let n=0;const{shapeFlag:r}=t;if(e==null)e=null;else if($(e))n=16;else if(typeof e=="object")if(r&65){const s=e.default;s&&(s._c&&(s._d=!1),ji(t,s()),s._c&&(s._d=!0));return}else{n=32;const s=e._;!s&&!Bc(e)?e._ctx=Le:s===3&&Le&&(Le.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else j(e)?(e={default:e,_ctx:Le},n=32):(e=String(e),r&64?(n=16,e=[bd(e)]):n=8);t.children=e,t.shapeFlag|=n}function Ed(...t){const e={};for(let n=0;n<t.length;n++){const r=t[n];for(const s in r)if(s==="class")e.class!==r.class&&(e.class=Oi([e.class,r.class]));else if(s==="style")e.style=Pi([e.style,r.style]);else if(es(s)){const i=e[s],o=r[s];o&&i!==o&&!($(i)&&i.includes(o))&&(e[s]=i?[].concat(i,o):o)}else s!==""&&(e[s]=r[s])}return e}function tt(t,e,n,r=null){ft(t,e,7,[n,r])}const vd=Mc();let Sd=0;function Id(t,e,n){const r=t.type,s=(e?e.appContext:t.appContext)||vd,i={uid:Sd++,vnode:t,type:r,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new qu(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:$c(r,s),emitsOptions:Jc(r,s),emit:null,emitted:null,propsDefaults:ne,inheritAttrs:r.inheritAttrs,ctx:ne,data:ne,props:ne,attrs:ne,slots:ne,refs:ne,setupState:ne,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=e?e.root:i,i.emit=ld.bind(null,i),t.ce&&t.ce(i),i}let me=null;const Td=()=>me||Le;let qr,oi;{const t=ss(),e=(n,r)=>{let s;return(s=t[n])||(s=t[n]=[]),s.push(r),i=>{s.length>1?s.forEach(o=>o(i)):s[0](i)}};qr=e("__VUE_INSTANCE_SETTERS__",n=>me=n),oi=e("__VUE_SSR_SETTERS__",n=>er=n)}const cr=t=>{const e=me;return qr(t),t.scope.on(),()=>{t.scope.off(),qr(e)}},So=()=>{me&&me.scope.off(),qr(null)};function el(t){return t.vnode.shapeFlag&4}let er=!1;function Rd(t,e=!1,n=!1){e&&oi(e);const{props:r,children:s}=t.vnode,i=el(t);Jf(t,r,i,e),Zf(t,s,n||e);const o=i?Cd(t,e):void 0;return e&&oi(!1),o}function Cd(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,$f);const{setup:r}=n;if(r){wt();const s=t.setupContext=r.length>1?Pd(t):null,i=cr(t),o=ar(r,t,0,[t.props,s]),a=Xa(o);if(Et(),i(),(a||t.sp)&&!jn(t)&&Ac(t),a){if(o.then(So,So),e)return o.then(c=>{Io(t,c)}).catch(c=>{as(c,t,0)});t.asyncDep=o}else Io(t,o)}else tl(t)}function Io(t,e,n){j(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:oe(e)&&(t.setupState=wc(e)),tl(t)}function tl(t,e,n){const r=t.type;t.render||(t.render=r.render||at);{const s=cr(t);wt();try{jf(t)}finally{Et(),s()}}}const Ad={get(t,e){return pe(t,"get",""),t[e]}};function Pd(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,Ad),slots:t.slots,emit:t.emit,expose:e}}function fs(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(wc(df(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in Vn)return Vn[n](t)},has(e,n){return n in e||n in Vn}})):t.proxy}function Od(t,e=!0){return j(t)?t.displayName||t.name:t.name||e&&t.__name}function kd(t){return j(t)&&"__vccOpts"in t}const Re=(t,e)=>_f(t,e,er);function nl(t,e,n){try{Vr(-1);const r=arguments.length;return r===2?oe(e)&&!$(e)?Wr(e)?Ce(t,null,[e]):Ce(t,e):Ce(t,null,e):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Wr(n)&&(n=[n]),Ce(t,e,n))}finally{Vr(1)}}const Nd="3.5.22";/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ai;const To=typeof window<"u"&&window.trustedTypes;if(To)try{ai=To.createPolicy("vue",{createHTML:t=>t})}catch{}const rl=ai?t=>ai.createHTML(t):t=>t,xd="http://www.w3.org/2000/svg",Dd="http://www.w3.org/1998/Math/MathML",mt=typeof document<"u"?document:null,Ro=mt&&mt.createElement("template"),Ld={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,r)=>{const s=e==="svg"?mt.createElementNS(xd,t):e==="mathml"?mt.createElementNS(Dd,t):n?mt.createElement(t,{is:n}):mt.createElement(t);return t==="select"&&r&&r.multiple!=null&&s.setAttribute("multiple",r.multiple),s},createText:t=>mt.createTextNode(t),createComment:t=>mt.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>mt.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,r,s,i){const o=n?n.previousSibling:e.lastChild;if(s&&(s===i||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),n),!(s===i||!(s=s.nextSibling)););else{Ro.innerHTML=rl(r==="svg"?`<svg>${t}</svg>`:r==="mathml"?`<math>${t}</math>`:t);const a=Ro.content;if(r==="svg"||r==="mathml"){const c=a.firstChild;for(;c.firstChild;)a.appendChild(c.firstChild);a.removeChild(c)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},Md=Symbol("_vtc");function Ud(t,e,n){const r=t[Md];r&&(e=(e?[e,...r]:[...r]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const Co=Symbol("_vod"),Fd=Symbol("_vsh"),Bd=Symbol(""),Hd=/(?:^|;)\s*display\s*:/;function $d(t,e,n){const r=t.style,s=le(n);let i=!1;if(n&&!s){if(e)if(le(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&Pr(r,a,"")}else for(const o in e)n[o]==null&&Pr(r,o,"");for(const o in n)o==="display"&&(i=!0),Pr(r,o,n[o])}else if(s){if(e!==n){const o=r[Bd];o&&(n+=";"+o),r.cssText=n,i=Hd.test(n)}}else e&&t.removeAttribute("style");Co in t&&(t[Co]=i?r.display:"",t[Fd]&&(r.display="none"))}const Ao=/\s*!important$/;function Pr(t,e,n){if($(n))n.forEach(r=>Pr(t,e,r));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const r=jd(t,e);Ao.test(n)?t.setProperty(tn(r),n.replace(Ao,""),"important"):t[r]=n}}const Po=["Webkit","Moz","ms"],xs={};function jd(t,e){const n=xs[e];if(n)return n;let r=$e(e);if(r!=="filter"&&r in t)return xs[e]=r;r=rs(r);for(let s=0;s<Po.length;s++){const i=Po[s]+r;if(i in t)return xs[e]=i}return e}const Oo="http://www.w3.org/1999/xlink";function ko(t,e,n,r,s,i=Wu(e)){r&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Oo,e.slice(6,e.length)):t.setAttributeNS(Oo,e,n):n==null||i&&!tc(n)?t.removeAttribute(e):t.setAttribute(e,i?"":$t(n)?String(n):n)}function No(t,e,n,r,s){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?rl(n):n);return}const i=t.tagName;if(e==="value"&&i!=="PROGRESS"&&!i.includes("-")){const a=i==="OPTION"?t.getAttribute("value")||"":t.value,c=n==null?t.type==="checkbox"?"on":"":String(n);(a!==c||!("_value"in t))&&(t.value=c),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=tc(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(s||e)}function on(t,e,n,r){t.addEventListener(e,n,r)}function Vd(t,e,n,r){t.removeEventListener(e,n,r)}const xo=Symbol("_vei");function Wd(t,e,n,r,s=null){const i=t[xo]||(t[xo]={}),o=i[e];if(r&&o)o.value=r;else{const[a,c]=qd(e);if(r){const l=i[e]=Gd(r,s);on(t,a,l,c)}else o&&(Vd(t,a,o,c),i[e]=void 0)}}const Do=/(?:Once|Passive|Capture)$/;function qd(t){let e;if(Do.test(t)){e={};let r;for(;r=t.match(Do);)t=t.slice(0,t.length-r[0].length),e[r[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):tn(t.slice(2)),e]}let Ds=0;const zd=Promise.resolve(),Kd=()=>Ds||(zd.then(()=>Ds=0),Ds=Date.now());function Gd(t,e){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;ft(Jd(r,n.value),e,5,[r])};return n.value=t,n.attached=Kd(),n}function Jd(t,e){if($(e)){const n=t.stopImmediatePropagation;return t.stopImmediatePropagation=()=>{n.call(t),t._stopped=!0},e.map(r=>s=>!s._stopped&&r&&r(s))}else return e}const Lo=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,Yd=(t,e,n,r,s,i)=>{const o=s==="svg";e==="class"?Ud(t,r,o):e==="style"?$d(t,n,r):es(e)?Ri(e)||Wd(t,e,n,r,i):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Xd(t,e,r,o))?(No(t,e,r),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&ko(t,e,r,o,i,e!=="value")):t._isVueCE&&(/[A-Z]/.test(e)||!le(r))?No(t,$e(e),r,i,e):(e==="true-value"?t._trueValue=r:e==="false-value"&&(t._falseValue=r),ko(t,e,r,o))};function Xd(t,e,n,r){if(r)return!!(e==="innerHTML"||e==="textContent"||e in t&&Lo(e)&&j(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=t.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Lo(e)&&le(n)?!1:e in t}const Mo=t=>{const e=t.props["onUpdate:modelValue"]||!1;return $(e)?n=>Ir(e,n):e};function Qd(t){t.target.composing=!0}function Uo(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Ls=Symbol("_assign"),ci={created(t,{modifiers:{lazy:e,trim:n,number:r}},s){t[Ls]=Mo(s);const i=r||s.props&&s.props.type==="number";on(t,e?"change":"input",o=>{if(o.target.composing)return;let a=t.value;n&&(a=a.trim()),i&&(a=Js(a)),t[Ls](a)}),n&&on(t,"change",()=>{t.value=t.value.trim()}),e||(on(t,"compositionstart",Qd),on(t,"compositionend",Uo),on(t,"change",Uo))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:r,trim:s,number:i}},o){if(t[Ls]=Mo(o),t.composing)return;const a=(i||t.type==="number")&&!/^0\d/.test(t.value)?Js(t.value):t.value,c=e??"";a!==c&&(document.activeElement===t&&t.type!=="range"&&(r&&e===n||s&&t.value.trim()===c)||(t.value=c))}},Zd=ye({patchProp:Yd},Ld);let Fo;function eh(){return Fo||(Fo=td(Zd))}const th=((...t)=>{const e=eh().createApp(...t),{mount:n}=e;return e.mount=r=>{const s=rh(r);if(!s)return;const i=e._component;!j(i)&&!i.render&&!i.template&&(i.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=n(s,!1,nh(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e});function nh(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function rh(t){return le(t)?document.querySelector(t):t}const ds=(t,e)=>{const n=t.__vccOpts||t;for(const[r,s]of e)n[r]=s;return n},sh={name:"App"};function ih(t,e,n,r,s,i){const o=xc("router-view");return st(),Qc(o)}const oh=ds(sh,[["render",ih]]);/*!
  * vue-router v4.5.1
  * (c) 2025 Eduardo San Martin Morote
  * @license MIT
  */const an=typeof document<"u";function sl(t){return typeof t=="object"||"displayName"in t||"props"in t||"__vccOpts"in t}function ah(t){return t.__esModule||t[Symbol.toStringTag]==="Module"||t.default&&sl(t.default)}const J=Object.assign;function Ms(t,e){const n={};for(const r in e){const s=e[r];n[r]=Ke(s)?s.map(t):t(s)}return n}const qn=()=>{},Ke=Array.isArray,il=/#/g,ch=/&/g,lh=/\//g,uh=/=/g,fh=/\?/g,ol=/\+/g,dh=/%5B/g,hh=/%5D/g,al=/%5E/g,ph=/%60/g,cl=/%7B/g,mh=/%7C/g,ll=/%7D/g,gh=/%20/g;function Vi(t){return encodeURI(""+t).replace(mh,"|").replace(dh,"[").replace(hh,"]")}function _h(t){return Vi(t).replace(cl,"{").replace(ll,"}").replace(al,"^")}function li(t){return Vi(t).replace(ol,"%2B").replace(gh,"+").replace(il,"%23").replace(ch,"%26").replace(ph,"`").replace(cl,"{").replace(ll,"}").replace(al,"^")}function yh(t){return li(t).replace(uh,"%3D")}function bh(t){return Vi(t).replace(il,"%23").replace(fh,"%3F")}function wh(t){return t==null?"":bh(t).replace(lh,"%2F")}function tr(t){try{return decodeURIComponent(""+t)}catch{}return""+t}const Eh=/\/$/,vh=t=>t.replace(Eh,"");function Us(t,e,n="/"){let r,s={},i="",o="";const a=e.indexOf("#");let c=e.indexOf("?");return a<c&&a>=0&&(c=-1),c>-1&&(r=e.slice(0,c),i=e.slice(c+1,a>-1?a:e.length),s=t(i)),a>-1&&(r=r||e.slice(0,a),o=e.slice(a,e.length)),r=Rh(r??e,n),{fullPath:r+(i&&"?")+i+o,path:r,query:s,hash:tr(o)}}function Sh(t,e){const n=e.query?t(e.query):"";return e.path+(n&&"?")+n+(e.hash||"")}function Bo(t,e){return!e||!t.toLowerCase().startsWith(e.toLowerCase())?t:t.slice(e.length)||"/"}function Ih(t,e,n){const r=e.matched.length-1,s=n.matched.length-1;return r>-1&&r===s&&wn(e.matched[r],n.matched[s])&&ul(e.params,n.params)&&t(e.query)===t(n.query)&&e.hash===n.hash}function wn(t,e){return(t.aliasOf||t)===(e.aliasOf||e)}function ul(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(const n in t)if(!Th(t[n],e[n]))return!1;return!0}function Th(t,e){return Ke(t)?Ho(t,e):Ke(e)?Ho(e,t):t===e}function Ho(t,e){return Ke(e)?t.length===e.length&&t.every((n,r)=>n===e[r]):t.length===1&&t[0]===e}function Rh(t,e){if(t.startsWith("/"))return t;if(!t)return e;const n=e.split("/"),r=t.split("/"),s=r[r.length-1];(s===".."||s===".")&&r.push("");let i=n.length-1,o,a;for(o=0;o<r.length;o++)if(a=r[o],a!==".")if(a==="..")i>1&&i--;else break;return n.slice(0,i).join("/")+"/"+r.slice(o).join("/")}const Tt={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};var nr;(function(t){t.pop="pop",t.push="push"})(nr||(nr={}));var zn;(function(t){t.back="back",t.forward="forward",t.unknown=""})(zn||(zn={}));function Ch(t){if(!t)if(an){const e=document.querySelector("base");t=e&&e.getAttribute("href")||"/",t=t.replace(/^\w+:\/\/[^\/]+/,"")}else t="/";return t[0]!=="/"&&t[0]!=="#"&&(t="/"+t),vh(t)}const Ah=/^[^#]+#/;function Ph(t,e){return t.replace(Ah,"#")+e}function Oh(t,e){const n=document.documentElement.getBoundingClientRect(),r=t.getBoundingClientRect();return{behavior:e.behavior,left:r.left-n.left-(e.left||0),top:r.top-n.top-(e.top||0)}}const hs=()=>({left:window.scrollX,top:window.scrollY});function kh(t){let e;if("el"in t){const n=t.el,r=typeof n=="string"&&n.startsWith("#"),s=typeof n=="string"?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!s)return;e=Oh(s,t)}else e=t;"scrollBehavior"in document.documentElement.style?window.scrollTo(e):window.scrollTo(e.left!=null?e.left:window.scrollX,e.top!=null?e.top:window.scrollY)}function $o(t,e){return(history.state?history.state.position-e:-1)+t}const ui=new Map;function Nh(t,e){ui.set(t,e)}function xh(t){const e=ui.get(t);return ui.delete(t),e}let Dh=()=>location.protocol+"//"+location.host;function fl(t,e){const{pathname:n,search:r,hash:s}=e,i=t.indexOf("#");if(i>-1){let a=s.includes(t.slice(i))?t.slice(i).length:1,c=s.slice(a);return c[0]!=="/"&&(c="/"+c),Bo(c,"")}return Bo(n,t)+r+s}function Lh(t,e,n,r){let s=[],i=[],o=null;const a=({state:h})=>{const m=fl(t,location),_=n.value,b=e.value;let I=0;if(h){if(n.value=m,e.value=h,o&&o===_){o=null;return}I=b?h.position-b.position:0}else r(m);s.forEach(R=>{R(n.value,_,{delta:I,type:nr.pop,direction:I?I>0?zn.forward:zn.back:zn.unknown})})};function c(){o=n.value}function l(h){s.push(h);const m=()=>{const _=s.indexOf(h);_>-1&&s.splice(_,1)};return i.push(m),m}function u(){const{history:h}=window;h.state&&h.replaceState(J({},h.state,{scroll:hs()}),"")}function f(){for(const h of i)h();i=[],window.removeEventListener("popstate",a),window.removeEventListener("beforeunload",u)}return window.addEventListener("popstate",a),window.addEventListener("beforeunload",u,{passive:!0}),{pauseListeners:c,listen:l,destroy:f}}function jo(t,e,n,r=!1,s=!1){return{back:t,current:e,forward:n,replaced:r,position:window.history.length,scroll:s?hs():null}}function Mh(t){const{history:e,location:n}=window,r={value:fl(t,n)},s={value:e.state};s.value||i(r.value,{back:null,current:r.value,forward:null,position:e.length-1,replaced:!0,scroll:null},!0);function i(c,l,u){const f=t.indexOf("#"),h=f>-1?(n.host&&document.querySelector("base")?t:t.slice(f))+c:Dh()+t+c;try{e[u?"replaceState":"pushState"](l,"",h),s.value=l}catch(m){console.error(m),n[u?"replace":"assign"](h)}}function o(c,l){const u=J({},e.state,jo(s.value.back,c,s.value.forward,!0),l,{position:s.value.position});i(c,u,!0),r.value=c}function a(c,l){const u=J({},s.value,e.state,{forward:c,scroll:hs()});i(u.current,u,!0);const f=J({},jo(r.value,c,null),{position:u.position+1},l);i(c,f,!1),r.value=c}return{location:r,state:s,push:a,replace:o}}function Uh(t){t=Ch(t);const e=Mh(t),n=Lh(t,e.state,e.location,e.replace);function r(i,o=!0){o||n.pauseListeners(),history.go(i)}const s=J({location:"",base:t,go:r,createHref:Ph.bind(null,t)},e,n);return Object.defineProperty(s,"location",{enumerable:!0,get:()=>e.location.value}),Object.defineProperty(s,"state",{enumerable:!0,get:()=>e.state.value}),s}function Fh(t){return typeof t=="string"||t&&typeof t=="object"}function dl(t){return typeof t=="string"||typeof t=="symbol"}const hl=Symbol("");var Vo;(function(t){t[t.aborted=4]="aborted",t[t.cancelled=8]="cancelled",t[t.duplicated=16]="duplicated"})(Vo||(Vo={}));function En(t,e){return J(new Error,{type:t,[hl]:!0},e)}function pt(t,e){return t instanceof Error&&hl in t&&(e==null||!!(t.type&e))}const Wo="[^/]+?",Bh={sensitive:!1,strict:!1,start:!0,end:!0},Hh=/[.+*?^${}()[\]/\\]/g;function $h(t,e){const n=J({},Bh,e),r=[];let s=n.start?"^":"";const i=[];for(const l of t){const u=l.length?[]:[90];n.strict&&!l.length&&(s+="/");for(let f=0;f<l.length;f++){const h=l[f];let m=40+(n.sensitive?.25:0);if(h.type===0)f||(s+="/"),s+=h.value.replace(Hh,"\\$&"),m+=40;else if(h.type===1){const{value:_,repeatable:b,optional:I,regexp:R}=h;i.push({name:_,repeatable:b,optional:I});const A=R||Wo;if(A!==Wo){m+=10;try{new RegExp(`(${A})`)}catch(O){throw new Error(`Invalid custom RegExp for param "${_}" (${A}): `+O.message)}}let k=b?`((?:${A})(?:/(?:${A}))*)`:`(${A})`;f||(k=I&&l.length<2?`(?:/${k})`:"/"+k),I&&(k+="?"),s+=k,m+=20,I&&(m+=-8),b&&(m+=-20),A===".*"&&(m+=-50)}u.push(m)}r.push(u)}if(n.strict&&n.end){const l=r.length-1;r[l][r[l].length-1]+=.7000000000000001}n.strict||(s+="/?"),n.end?s+="$":n.strict&&!s.endsWith("/")&&(s+="(?:/|$)");const o=new RegExp(s,n.sensitive?"":"i");function a(l){const u=l.match(o),f={};if(!u)return null;for(let h=1;h<u.length;h++){const m=u[h]||"",_=i[h-1];f[_.name]=m&&_.repeatable?m.split("/"):m}return f}function c(l){let u="",f=!1;for(const h of t){(!f||!u.endsWith("/"))&&(u+="/"),f=!1;for(const m of h)if(m.type===0)u+=m.value;else if(m.type===1){const{value:_,repeatable:b,optional:I}=m,R=_ in l?l[_]:"";if(Ke(R)&&!b)throw new Error(`Provided param "${_}" is an array but it is not repeatable (* or + modifiers)`);const A=Ke(R)?R.join("/"):R;if(!A)if(I)h.length<2&&(u.endsWith("/")?u=u.slice(0,-1):f=!0);else throw new Error(`Missing required param "${_}"`);u+=A}}return u||"/"}return{re:o,score:r,keys:i,parse:a,stringify:c}}function jh(t,e){let n=0;for(;n<t.length&&n<e.length;){const r=e[n]-t[n];if(r)return r;n++}return t.length<e.length?t.length===1&&t[0]===80?-1:1:t.length>e.length?e.length===1&&e[0]===80?1:-1:0}function pl(t,e){let n=0;const r=t.score,s=e.score;for(;n<r.length&&n<s.length;){const i=jh(r[n],s[n]);if(i)return i;n++}if(Math.abs(s.length-r.length)===1){if(qo(r))return 1;if(qo(s))return-1}return s.length-r.length}function qo(t){const e=t[t.length-1];return t.length>0&&e[e.length-1]<0}const Vh={type:0,value:""},Wh=/[a-zA-Z0-9_]/;function qh(t){if(!t)return[[]];if(t==="/")return[[Vh]];if(!t.startsWith("/"))throw new Error(`Invalid path "${t}"`);function e(m){throw new Error(`ERR (${n})/"${l}": ${m}`)}let n=0,r=n;const s=[];let i;function o(){i&&s.push(i),i=[]}let a=0,c,l="",u="";function f(){l&&(n===0?i.push({type:0,value:l}):n===1||n===2||n===3?(i.length>1&&(c==="*"||c==="+")&&e(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),i.push({type:1,value:l,regexp:u,repeatable:c==="*"||c==="+",optional:c==="*"||c==="?"})):e("Invalid state to consume buffer"),l="")}function h(){l+=c}for(;a<t.length;){if(c=t[a++],c==="\\"&&n!==2){r=n,n=4;continue}switch(n){case 0:c==="/"?(l&&f(),o()):c===":"?(f(),n=1):h();break;case 4:h(),n=r;break;case 1:c==="("?n=2:Wh.test(c)?h():(f(),n=0,c!=="*"&&c!=="?"&&c!=="+"&&a--);break;case 2:c===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+c:n=3:u+=c;break;case 3:f(),n=0,c!=="*"&&c!=="?"&&c!=="+"&&a--,u="";break;default:e("Unknown state");break}}return n===2&&e(`Unfinished custom RegExp for param "${l}"`),f(),o(),s}function zh(t,e,n){const r=$h(qh(t.path),n),s=J(r,{record:t,parent:e,children:[],alias:[]});return e&&!s.record.aliasOf==!e.record.aliasOf&&e.children.push(s),s}function Kh(t,e){const n=[],r=new Map;e=Jo({strict:!1,end:!0,sensitive:!1},e);function s(f){return r.get(f)}function i(f,h,m){const _=!m,b=Ko(f);b.aliasOf=m&&m.record;const I=Jo(e,f),R=[b];if("alias"in f){const O=typeof f.alias=="string"?[f.alias]:f.alias;for(const W of O)R.push(Ko(J({},b,{components:m?m.record.components:b.components,path:W,aliasOf:m?m.record:b})))}let A,k;for(const O of R){const{path:W}=O;if(h&&W[0]!=="/"){const ie=h.record.path,z=ie[ie.length-1]==="/"?"":"/";O.path=h.record.path+(W&&z+W)}if(A=zh(O,h,I),m?m.alias.push(A):(k=k||A,k!==A&&k.alias.push(A),_&&f.name&&!Go(A)&&o(f.name)),ml(A)&&c(A),b.children){const ie=b.children;for(let z=0;z<ie.length;z++)i(ie[z],A,m&&m.children[z])}m=m||A}return k?()=>{o(k)}:qn}function o(f){if(dl(f)){const h=r.get(f);h&&(r.delete(f),n.splice(n.indexOf(h),1),h.children.forEach(o),h.alias.forEach(o))}else{const h=n.indexOf(f);h>-1&&(n.splice(h,1),f.record.name&&r.delete(f.record.name),f.children.forEach(o),f.alias.forEach(o))}}function a(){return n}function c(f){const h=Yh(f,n);n.splice(h,0,f),f.record.name&&!Go(f)&&r.set(f.record.name,f)}function l(f,h){let m,_={},b,I;if("name"in f&&f.name){if(m=r.get(f.name),!m)throw En(1,{location:f});I=m.record.name,_=J(zo(h.params,m.keys.filter(k=>!k.optional).concat(m.parent?m.parent.keys.filter(k=>k.optional):[]).map(k=>k.name)),f.params&&zo(f.params,m.keys.map(k=>k.name))),b=m.stringify(_)}else if(f.path!=null)b=f.path,m=n.find(k=>k.re.test(b)),m&&(_=m.parse(b),I=m.record.name);else{if(m=h.name?r.get(h.name):n.find(k=>k.re.test(h.path)),!m)throw En(1,{location:f,currentLocation:h});I=m.record.name,_=J({},h.params,f.params),b=m.stringify(_)}const R=[];let A=m;for(;A;)R.unshift(A.record),A=A.parent;return{name:I,path:b,params:_,matched:R,meta:Jh(R)}}t.forEach(f=>i(f));function u(){n.length=0,r.clear()}return{addRoute:i,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:a,getRecordMatcher:s}}function zo(t,e){const n={};for(const r of e)r in t&&(n[r]=t[r]);return n}function Ko(t){const e={path:t.path,redirect:t.redirect,name:t.name,meta:t.meta||{},aliasOf:t.aliasOf,beforeEnter:t.beforeEnter,props:Gh(t),children:t.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in t?t.components||null:t.component&&{default:t.component}};return Object.defineProperty(e,"mods",{value:{}}),e}function Gh(t){const e={},n=t.props||!1;if("component"in t)e.default=n;else for(const r in t.components)e[r]=typeof n=="object"?n[r]:n;return e}function Go(t){for(;t;){if(t.record.aliasOf)return!0;t=t.parent}return!1}function Jh(t){return t.reduce((e,n)=>J(e,n.meta),{})}function Jo(t,e){const n={};for(const r in t)n[r]=r in e?e[r]:t[r];return n}function Yh(t,e){let n=0,r=e.length;for(;n!==r;){const i=n+r>>1;pl(t,e[i])<0?r=i:n=i+1}const s=Xh(t);return s&&(r=e.lastIndexOf(s,r-1)),r}function Xh(t){let e=t;for(;e=e.parent;)if(ml(e)&&pl(t,e)===0)return e}function ml({record:t}){return!!(t.name||t.components&&Object.keys(t.components).length||t.redirect)}function Qh(t){const e={};if(t===""||t==="?")return e;const r=(t[0]==="?"?t.slice(1):t).split("&");for(let s=0;s<r.length;++s){const i=r[s].replace(ol," "),o=i.indexOf("="),a=tr(o<0?i:i.slice(0,o)),c=o<0?null:tr(i.slice(o+1));if(a in e){let l=e[a];Ke(l)||(l=e[a]=[l]),l.push(c)}else e[a]=c}return e}function Yo(t){let e="";for(let n in t){const r=t[n];if(n=yh(n),r==null){r!==void 0&&(e+=(e.length?"&":"")+n);continue}(Ke(r)?r.map(i=>i&&li(i)):[r&&li(r)]).forEach(i=>{i!==void 0&&(e+=(e.length?"&":"")+n,i!=null&&(e+="="+i))})}return e}function Zh(t){const e={};for(const n in t){const r=t[n];r!==void 0&&(e[n]=Ke(r)?r.map(s=>s==null?null:""+s):r==null?r:""+r)}return e}const ep=Symbol(""),Xo=Symbol(""),ps=Symbol(""),gl=Symbol(""),fi=Symbol("");function xn(){let t=[];function e(r){return t.push(r),()=>{const s=t.indexOf(r);s>-1&&t.splice(s,1)}}function n(){t=[]}return{add:e,list:()=>t.slice(),reset:n}}function Ot(t,e,n,r,s,i=o=>o()){const o=r&&(r.enterCallbacks[s]=r.enterCallbacks[s]||[]);return()=>new Promise((a,c)=>{const l=h=>{h===!1?c(En(4,{from:n,to:e})):h instanceof Error?c(h):Fh(h)?c(En(2,{from:e,to:h})):(o&&r.enterCallbacks[s]===o&&typeof h=="function"&&o.push(h),a())},u=i(()=>t.call(r&&r.instances[s],e,n,l));let f=Promise.resolve(u);t.length<3&&(f=f.then(l)),f.catch(h=>c(h))})}function Fs(t,e,n,r,s=i=>i()){const i=[];for(const o of t)for(const a in o.components){let c=o.components[a];if(!(e!=="beforeRouteEnter"&&!o.instances[a]))if(sl(c)){const u=(c.__vccOpts||c)[e];u&&i.push(Ot(u,n,r,o,a,s))}else{let l=c();i.push(()=>l.then(u=>{if(!u)throw new Error(`Couldn't resolve component "${a}" at "${o.path}"`);const f=ah(u)?u.default:u;o.mods[a]=u,o.components[a]=f;const m=(f.__vccOpts||f)[e];return m&&Ot(m,n,r,o,a,s)()}))}}return i}function Qo(t){const e=ct(ps),n=ct(gl),r=Re(()=>{const c=dn(t.to);return e.resolve(c)}),s=Re(()=>{const{matched:c}=r.value,{length:l}=c,u=c[l-1],f=n.matched;if(!u||!f.length)return-1;const h=f.findIndex(wn.bind(null,u));if(h>-1)return h;const m=Zo(c[l-2]);return l>1&&Zo(u)===m&&f[f.length-1].path!==m?f.findIndex(wn.bind(null,c[l-2])):h}),i=Re(()=>s.value>-1&&ip(n.params,r.value.params)),o=Re(()=>s.value>-1&&s.value===n.matched.length-1&&ul(n.params,r.value.params));function a(c={}){if(sp(c)){const l=e[dn(t.replace)?"replace":"push"](dn(t.to)).catch(qn);return t.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>l),l}return Promise.resolve()}return{route:r,href:Re(()=>r.value.href),isActive:i,isExactActive:o,navigate:a}}function tp(t){return t.length===1?t[0]:t}const np=Cc({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Qo,setup(t,{slots:e}){const n=os(Qo(t)),{options:r}=ct(ps),s=Re(()=>({[ea(t.activeClass,r.linkActiveClass,"router-link-active")]:n.isActive,[ea(t.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const i=e.default&&tp(e.default(n));return t.custom?i:nl("a",{"aria-current":n.isExactActive?t.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:s.value},i)}}}),rp=np;function sp(t){if(!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)&&!t.defaultPrevented&&!(t.button!==void 0&&t.button!==0)){if(t.currentTarget&&t.currentTarget.getAttribute){const e=t.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(e))return}return t.preventDefault&&t.preventDefault(),!0}}function ip(t,e){for(const n in e){const r=e[n],s=t[n];if(typeof r=="string"){if(r!==s)return!1}else if(!Ke(s)||s.length!==r.length||r.some((i,o)=>i!==s[o]))return!1}return!0}function Zo(t){return t?t.aliasOf?t.aliasOf.path:t.path:""}const ea=(t,e,n)=>t??e??n,op=Cc({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(t,{attrs:e,slots:n}){const r=ct(fi),s=Re(()=>t.route||r.value),i=ct(Xo,0),o=Re(()=>{let l=dn(i);const{matched:u}=s.value;let f;for(;(f=u[l])&&!f.components;)l++;return l}),a=Re(()=>s.value.matched[o.value]);Rr(Xo,Re(()=>o.value+1)),Rr(ep,a),Rr(fi,s);const c=Xn();return Cr(()=>[c.value,a.value,t.name],([l,u,f],[h,m,_])=>{u&&(u.instances[f]=l,m&&m!==u&&l&&l===h&&(u.leaveGuards.size||(u.leaveGuards=m.leaveGuards),u.updateGuards.size||(u.updateGuards=m.updateGuards))),l&&u&&(!m||!wn(u,m)||!h)&&(u.enterCallbacks[f]||[]).forEach(b=>b(l))},{flush:"post"}),()=>{const l=s.value,u=t.name,f=a.value,h=f&&f.components[u];if(!h)return ta(n.default,{Component:h,route:l});const m=f.props[u],_=m?m===!0?l.params:typeof m=="function"?m(l):m:null,I=nl(h,J({},_,e,{onVnodeUnmounted:R=>{R.component.isUnmounted&&(f.instances[u]=null)},ref:c}));return ta(n.default,{Component:I,route:l})||I}}});function ta(t,e){if(!t)return null;const n=t(e);return n.length===1?n[0]:n}const ap=op;function cp(t){const e=Kh(t.routes,t),n=t.parseQuery||Qh,r=t.stringifyQuery||Yo,s=t.history,i=xn(),o=xn(),a=xn(),c=hf(Tt);let l=Tt;an&&t.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=Ms.bind(null,v=>""+v),f=Ms.bind(null,wh),h=Ms.bind(null,tr);function m(v,L){let x,M;return dl(v)?(x=e.getRecordMatcher(v),M=L):M=v,e.addRoute(M,x)}function _(v){const L=e.getRecordMatcher(v);L&&e.removeRoute(L)}function b(){return e.getRoutes().map(v=>v.record)}function I(v){return!!e.getRecordMatcher(v)}function R(v,L){if(L=J({},L||c.value),typeof v=="string"){const g=Us(n,v,L.path),E=e.resolve({path:g.path},L),S=s.createHref(g.fullPath);return J(g,E,{params:h(E.params),hash:tr(g.hash),redirectedFrom:void 0,href:S})}let x;if(v.path!=null)x=J({},v,{path:Us(n,v.path,L.path).path});else{const g=J({},v.params);for(const E in g)g[E]==null&&delete g[E];x=J({},v,{params:f(g)}),L.params=f(L.params)}const M=e.resolve(x,L),ee=v.hash||"";M.params=u(h(M.params));const d=Sh(r,J({},v,{hash:_h(ee),path:M.path})),p=s.createHref(d);return J({fullPath:d,hash:ee,query:r===Yo?Zh(v.query):v.query||{}},M,{redirectedFrom:void 0,href:p})}function A(v){return typeof v=="string"?Us(n,v,c.value.path):J({},v)}function k(v,L){if(l!==v)return En(8,{from:L,to:v})}function O(v){return z(v)}function W(v){return O(J(A(v),{replace:!0}))}function ie(v){const L=v.matched[v.matched.length-1];if(L&&L.redirect){const{redirect:x}=L;let M=typeof x=="function"?x(v):x;return typeof M=="string"&&(M=M.includes("?")||M.includes("#")?M=A(M):{path:M},M.params={}),J({query:v.query,hash:v.hash,params:M.path!=null?{}:v.params},M)}}function z(v,L){const x=l=R(v),M=c.value,ee=v.state,d=v.force,p=v.replace===!0,g=ie(x);if(g)return z(J(A(g),{state:typeof g=="object"?J({},ee,g.state):ee,force:d,replace:p}),L||x);const E=x;E.redirectedFrom=L;let S;return!d&&Ih(r,M,x)&&(S=En(16,{to:E,from:M}),ue(M,M,!0,!1)),(S?Promise.resolve(S):ke(E,M)).catch(w=>pt(w)?pt(w,2)?w:Ye(w):q(w,E,M)).then(w=>{if(w){if(pt(w,2))return z(J({replace:p},A(w.to),{state:typeof w.to=="object"?J({},ee,w.to.state):ee,force:d}),L||E)}else w=Ue(E,M,!0,p,ee);return je(E,M,w),w})}function ve(v,L){const x=k(v,L);return x?Promise.reject(x):Promise.resolve()}function Oe(v){const L=Ve.values().next().value;return L&&typeof L.runWithContext=="function"?L.runWithContext(v):v()}function ke(v,L){let x;const[M,ee,d]=lp(v,L);x=Fs(M.reverse(),"beforeRouteLeave",v,L);for(const g of M)g.leaveGuards.forEach(E=>{x.push(Ot(E,v,L))});const p=ve.bind(null,v,L);return x.push(p),Be(x).then(()=>{x=[];for(const g of i.list())x.push(Ot(g,v,L));return x.push(p),Be(x)}).then(()=>{x=Fs(ee,"beforeRouteUpdate",v,L);for(const g of ee)g.updateGuards.forEach(E=>{x.push(Ot(E,v,L))});return x.push(p),Be(x)}).then(()=>{x=[];for(const g of d)if(g.beforeEnter)if(Ke(g.beforeEnter))for(const E of g.beforeEnter)x.push(Ot(E,v,L));else x.push(Ot(g.beforeEnter,v,L));return x.push(p),Be(x)}).then(()=>(v.matched.forEach(g=>g.enterCallbacks={}),x=Fs(d,"beforeRouteEnter",v,L,Oe),x.push(p),Be(x))).then(()=>{x=[];for(const g of o.list())x.push(Ot(g,v,L));return x.push(p),Be(x)}).catch(g=>pt(g,8)?g:Promise.reject(g))}function je(v,L,x){a.list().forEach(M=>Oe(()=>M(v,L,x)))}function Ue(v,L,x,M,ee){const d=k(v,L);if(d)return d;const p=L===Tt,g=an?history.state:{};x&&(M||p?s.replace(v.fullPath,J({scroll:p&&g&&g.scroll},ee)):s.push(v.fullPath,ee)),c.value=v,ue(v,L,x,p),Ye()}let he;function Ne(){he||(he=s.listen((v,L,x)=>{if(!qt.listening)return;const M=R(v),ee=ie(M);if(ee){z(J(ee,{replace:!0,force:!0}),M).catch(qn);return}l=M;const d=c.value;an&&Nh($o(d.fullPath,x.delta),hs()),ke(M,d).catch(p=>pt(p,12)?p:pt(p,2)?(z(J(A(p.to),{force:!0}),M).then(g=>{pt(g,20)&&!x.delta&&x.type===nr.pop&&s.go(-1,!1)}).catch(qn),Promise.reject()):(x.delta&&s.go(-x.delta,!1),q(p,M,d))).then(p=>{p=p||Ue(M,d,!1),p&&(x.delta&&!pt(p,8)?s.go(-x.delta,!1):x.type===nr.pop&&pt(p,20)&&s.go(-1,!1)),je(M,d,p)}).catch(qn)}))}let dt=xn(),Q=xn(),G;function q(v,L,x){Ye(v);const M=Q.list();return M.length?M.forEach(ee=>ee(v,L,x)):console.error(v),Promise.reject(v)}function Fe(){return G&&c.value!==Tt?Promise.resolve():new Promise((v,L)=>{dt.add([v,L])})}function Ye(v){return G||(G=!v,Ne(),dt.list().forEach(([L,x])=>v?x(v):L()),dt.reset()),v}function ue(v,L,x,M){const{scrollBehavior:ee}=t;if(!an||!ee)return Promise.resolve();const d=!x&&xh($o(v.fullPath,0))||(M||!x)&&history.state&&history.state.scroll||null;return vc().then(()=>ee(v,L,d)).then(p=>p&&kh(p)).catch(p=>q(p,v,L))}const ae=v=>s.go(v);let Xe;const Ve=new Set,qt={currentRoute:c,listening:!0,addRoute:m,removeRoute:_,clearRoutes:e.clearRoutes,hasRoute:I,getRoutes:b,resolve:R,options:t,push:O,replace:W,go:ae,back:()=>ae(-1),forward:()=>ae(1),beforeEach:i.add,beforeResolve:o.add,afterEach:a.add,onError:Q.add,isReady:Fe,install(v){const L=this;v.component("RouterLink",rp),v.component("RouterView",ap),v.config.globalProperties.$router=L,Object.defineProperty(v.config.globalProperties,"$route",{enumerable:!0,get:()=>dn(c)}),an&&!Xe&&c.value===Tt&&(Xe=!0,O(s.location).catch(ee=>{}));const x={};for(const ee in Tt)Object.defineProperty(x,ee,{get:()=>c.value[ee],enumerable:!0});v.provide(ps,L),v.provide(gl,yc(x)),v.provide(fi,c);const M=v.unmount;Ve.add(v),v.unmount=function(){Ve.delete(v),Ve.size<1&&(l=Tt,he&&he(),he=null,c.value=Tt,Xe=!1,G=!1),M()}}};function Be(v){return v.reduce((L,x)=>L.then(()=>Oe(x)),Promise.resolve())}return qt}function lp(t,e){const n=[],r=[],s=[],i=Math.max(e.matched.length,t.matched.length);for(let o=0;o<i;o++){const a=e.matched[o];a&&(t.matched.find(l=>wn(l,a))?r.push(a):n.push(a));const c=t.matched[o];c&&(e.matched.find(l=>wn(l,c))||s.push(c))}return[n,r,s]}function _l(){return ct(ps)}const up=()=>{};var na={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yl=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},fp=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},bl={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,c=s+2<t.length,l=c?t[s+2]:0,u=i>>2,f=(i&3)<<4|a>>4;let h=(a&15)<<2|l>>6,m=l&63;c||(m=64,o||(h=64)),r.push(n[u],n[f],n[h],n[m])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(yl(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):fp(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const l=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||l==null||f==null)throw new dp;const h=i<<2|a>>4;if(r.push(h),l!==64){const m=a<<4&240|l>>2;if(r.push(m),f!==64){const _=l<<6&192|f;r.push(_)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class dp extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const hp=function(t){const e=yl(t);return bl.encodeByteArray(e,!0)},wl=function(t){return hp(t).replace(/\./g,"")},El=function(t){try{return bl.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pp(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mp=()=>pp().__FIREBASE_DEFAULTS__,gp=()=>{if(typeof process>"u"||typeof na>"u")return;const t=na.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},_p=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&El(t[1]);return e&&JSON.parse(e)},Wi=()=>{try{return up()||mp()||gp()||_p()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},yp=t=>Wi()?.emulatorHosts?.[t],vl=()=>Wi()?.config,Sl=t=>Wi()?.[`_${t}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bp{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ms(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function wp(t){return(await fetch(t,{credentials:"include"})).ok}const Kn={};function Ep(){const t={prod:[],emulator:[]};for(const e of Object.keys(Kn))Kn[e]?t.emulator.push(e):t.prod.push(e);return t}function vp(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let ra=!1;function Sp(t,e){if(typeof window>"u"||typeof document>"u"||!ms(window.location.host)||Kn[t]===e||Kn[t]||ra)return;Kn[t]=e;function n(h){return`__firebase__banner__${h}`}const r="__firebase__banner",i=Ep().prod.length>0;function o(){const h=document.getElementById(r);h&&h.remove()}function a(h){h.style.display="flex",h.style.background="#7faaf0",h.style.position="fixed",h.style.bottom="5px",h.style.left="5px",h.style.padding=".5em",h.style.borderRadius="5px",h.style.alignItems="center"}function c(h,m){h.setAttribute("width","24"),h.setAttribute("id",m),h.setAttribute("height","24"),h.setAttribute("viewBox","0 0 24 24"),h.setAttribute("fill","none"),h.style.marginLeft="-6px"}function l(){const h=document.createElement("span");return h.style.cursor="pointer",h.style.marginLeft="16px",h.style.fontSize="24px",h.innerHTML=" &times;",h.onclick=()=>{ra=!0,o()},h}function u(h,m){h.setAttribute("id",m),h.innerText="Learn more",h.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",h.setAttribute("target","__blank"),h.style.paddingLeft="5px",h.style.textDecoration="underline"}function f(){const h=vp(r),m=n("text"),_=document.getElementById(m)||document.createElement("span"),b=n("learnmore"),I=document.getElementById(b)||document.createElement("a"),R=n("preprendIcon"),A=document.getElementById(R)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(h.created){const k=h.element;a(k),u(I,b);const O=l();c(A,R),k.append(A,_,I,O),document.body.appendChild(k)}i?(_.innerText="Preview backend disconnected.",A.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(A.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,_.innerText="Preview backend running in this workspace."),_.setAttribute("id",m)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ee(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ip(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ee())}function Tp(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Rp(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Cp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ap(){const t=Ee();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Pp(){try{return typeof indexedDB=="object"}catch{return!1}}function Op(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kp="FirebaseError";class jt extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=kp,Object.setPrototypeOf(this,jt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,lr.prototype.create)}}class lr{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Np(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new jt(s,a,r)}}function Np(t,e){return t.replace(xp,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const xp=/\{\$([^}]+)}/g;function Dp(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function vn(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(sa(i)&&sa(o)){if(!vn(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function sa(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ur(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Mn(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Un(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function Lp(t,e){const n=new Mp(t,e);return n.subscribe.bind(n)}class Mp{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");Up(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=Bs),s.error===void 0&&(s.error=Bs),s.complete===void 0&&(s.complete=Bs);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Up(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Bs(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vt(t){return t&&t._delegate?t._delegate:t}class Sn{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jt="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fp{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new bp;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Hp(e))try{this.getOrInitializeService({instanceIdentifier:Jt})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Jt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Jt){return this.instances.has(e)}getOptions(e=Jt){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Bp(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Jt){return this.component?this.component.multipleInstances?e:Jt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Bp(t){return t===Jt?void 0:t}function Hp(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $p{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new Fp(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var te;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(te||(te={}));const jp={debug:te.DEBUG,verbose:te.VERBOSE,info:te.INFO,warn:te.WARN,error:te.ERROR,silent:te.SILENT},Vp=te.INFO,Wp={[te.DEBUG]:"log",[te.VERBOSE]:"log",[te.INFO]:"info",[te.WARN]:"warn",[te.ERROR]:"error"},qp=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=Wp[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Il{constructor(e){this.name=e,this._logLevel=Vp,this._logHandler=qp,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in te))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?jp[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,te.DEBUG,...e),this._logHandler(this,te.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,te.VERBOSE,...e),this._logHandler(this,te.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,te.INFO,...e),this._logHandler(this,te.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,te.WARN,...e),this._logHandler(this,te.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,te.ERROR,...e),this._logHandler(this,te.ERROR,...e)}}const zp=(t,e)=>e.some(n=>t instanceof n);let ia,oa;function Kp(){return ia||(ia=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Gp(){return oa||(oa=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Tl=new WeakMap,di=new WeakMap,Rl=new WeakMap,Hs=new WeakMap,qi=new WeakMap;function Jp(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(Mt(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Tl.set(n,t)}).catch(()=>{}),qi.set(e,t),e}function Yp(t){if(di.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});di.set(t,e)}let hi={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return di.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Rl.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Mt(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Xp(t){hi=t(hi)}function Qp(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call($s(this),e,...n);return Rl.set(r,e.sort?e.sort():[e]),Mt(r)}:Gp().includes(t)?function(...e){return t.apply($s(this),e),Mt(Tl.get(this))}:function(...e){return Mt(t.apply($s(this),e))}}function Zp(t){return typeof t=="function"?Qp(t):(t instanceof IDBTransaction&&Yp(t),zp(t,Kp())?new Proxy(t,hi):t)}function Mt(t){if(t instanceof IDBRequest)return Jp(t);if(Hs.has(t))return Hs.get(t);const e=Zp(t);return e!==t&&(Hs.set(t,e),qi.set(e,t)),e}const $s=t=>qi.get(t);function em(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=Mt(o);return r&&o.addEventListener("upgradeneeded",c=>{r(Mt(o.result),c.oldVersion,c.newVersion,Mt(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}const tm=["get","getKey","getAll","getAllKeys","count"],nm=["put","add","delete","clear"],js=new Map;function aa(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(js.get(e))return js.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=nm.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||tm.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,s?"readwrite":"readonly");let l=c.store;return r&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),s&&c.done]))[0]};return js.set(e,i),i}Xp(t=>({...t,get:(e,n,r)=>aa(e,n)||t.get(e,n,r),has:(e,n)=>!!aa(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rm{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(sm(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function sm(t){return t.getComponent()?.type==="VERSION"}const pi="@firebase/app",ca="0.14.3";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vt=new Il("@firebase/app"),im="@firebase/app-compat",om="@firebase/analytics-compat",am="@firebase/analytics",cm="@firebase/app-check-compat",lm="@firebase/app-check",um="@firebase/auth",fm="@firebase/auth-compat",dm="@firebase/database",hm="@firebase/data-connect",pm="@firebase/database-compat",mm="@firebase/functions",gm="@firebase/functions-compat",_m="@firebase/installations",ym="@firebase/installations-compat",bm="@firebase/messaging",wm="@firebase/messaging-compat",Em="@firebase/performance",vm="@firebase/performance-compat",Sm="@firebase/remote-config",Im="@firebase/remote-config-compat",Tm="@firebase/storage",Rm="@firebase/storage-compat",Cm="@firebase/firestore",Am="@firebase/ai",Pm="@firebase/firestore-compat",Om="firebase",km="12.3.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mi="[DEFAULT]",Nm={[pi]:"fire-core",[im]:"fire-core-compat",[am]:"fire-analytics",[om]:"fire-analytics-compat",[lm]:"fire-app-check",[cm]:"fire-app-check-compat",[um]:"fire-auth",[fm]:"fire-auth-compat",[dm]:"fire-rtdb",[hm]:"fire-data-connect",[pm]:"fire-rtdb-compat",[mm]:"fire-fn",[gm]:"fire-fn-compat",[_m]:"fire-iid",[ym]:"fire-iid-compat",[bm]:"fire-fcm",[wm]:"fire-fcm-compat",[Em]:"fire-perf",[vm]:"fire-perf-compat",[Sm]:"fire-rc",[Im]:"fire-rc-compat",[Tm]:"fire-gcs",[Rm]:"fire-gcs-compat",[Cm]:"fire-fst",[Pm]:"fire-fst-compat",[Am]:"fire-vertex","fire-js":"fire-js",[Om]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zr=new Map,xm=new Map,gi=new Map;function la(t,e){try{t.container.addComponent(e)}catch(n){vt.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function rr(t){const e=t.name;if(gi.has(e))return vt.debug(`There were multiple attempts to register component ${e}.`),!1;gi.set(e,t);for(const n of zr.values())la(n,t);for(const n of xm.values())la(n,t);return!0}function Cl(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function ot(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dm={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ut=new lr("app","Firebase",Dm);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lm{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Sn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ut.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fr=km;function Al(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:mi,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw Ut.create("bad-app-name",{appName:String(s)});if(n||(n=vl()),!n)throw Ut.create("no-options");const i=zr.get(s);if(i){if(vn(n,i.options)&&vn(r,i.config))return i;throw Ut.create("duplicate-app",{appName:s})}const o=new $p(s);for(const c of gi.values())o.addComponent(c);const a=new Lm(n,r,o);return zr.set(s,a),a}function Mm(t=mi){const e=zr.get(t);if(!e&&t===mi&&vl())return Al();if(!e)throw Ut.create("no-app",{appName:t});return e}function mn(t,e,n){let r=Nm[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),vt.warn(o.join(" "));return}rr(new Sn(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Um="firebase-heartbeat-database",Fm=1,sr="firebase-heartbeat-store";let Vs=null;function Pl(){return Vs||(Vs=em(Um,Fm,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(sr)}catch(n){console.warn(n)}}}}).catch(t=>{throw Ut.create("idb-open",{originalErrorMessage:t.message})})),Vs}async function Bm(t){try{const n=(await Pl()).transaction(sr),r=await n.objectStore(sr).get(Ol(t));return await n.done,r}catch(e){if(e instanceof jt)vt.warn(e.message);else{const n=Ut.create("idb-get",{originalErrorMessage:e?.message});vt.warn(n.message)}}}async function ua(t,e){try{const r=(await Pl()).transaction(sr,"readwrite");await r.objectStore(sr).put(e,Ol(t)),await r.done}catch(n){if(n instanceof jt)vt.warn(n.message);else{const r=Ut.create("idb-set",{originalErrorMessage:n?.message});vt.warn(r.message)}}}function Ol(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hm=1024,$m=30;class jm{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Wm(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=fa();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(s=>s.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:n}),this._heartbeatsCache.heartbeats.length>$m){const s=qm(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){vt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=fa(),{heartbeatsToSend:n,unsentEntries:r}=Vm(this._heartbeatsCache.heartbeats),s=wl(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return vt.warn(e),""}}}function fa(){return new Date().toISOString().substring(0,10)}function Vm(t,e=Hm){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),da(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),da(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class Wm{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Pp()?Op().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Bm(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return ua(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return ua(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function da(t){return wl(JSON.stringify({version:2,heartbeats:t})).length}function qm(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zm(t){rr(new Sn("platform-logger",e=>new rm(e),"PRIVATE")),rr(new Sn("heartbeat",e=>new jm(e),"PRIVATE")),mn(pi,ca,t),mn(pi,ca,"esm2020"),mn("fire-js","")}zm("");var Km="firebase",Gm="12.3.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */mn(Km,Gm,"app");function kl(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Jm=kl,Nl=new lr("auth","Firebase",kl());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kr=new Il("@firebase/auth");function Ym(t,...e){Kr.logLevel<=te.WARN&&Kr.warn(`Auth (${fr}): ${t}`,...e)}function Or(t,...e){Kr.logLevel<=te.ERROR&&Kr.error(`Auth (${fr}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ge(t,...e){throw zi(t,...e)}function lt(t,...e){return zi(t,...e)}function xl(t,e,n){const r={...Jm(),[e]:n};return new lr("auth","Firebase",r).create(e,{appName:t.name})}function Ft(t){return xl(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function zi(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return Nl.create(t,...e)}function B(t,e,...n){if(!t)throw zi(e,...n)}function yt(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Or(e),new Error(e)}function St(t,e){t||yt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _i(){return typeof self<"u"&&self.location?.href||""}function Xm(){return ha()==="http:"||ha()==="https:"}function ha(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qm(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Xm()||Rp()||"connection"in navigator)?navigator.onLine:!0}function Zm(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dr{constructor(e,n){this.shortDelay=e,this.longDelay=n,St(n>e,"Short delay should be less than long delay!"),this.isMobile=Ip()||Cp()}get(){return Qm()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ki(t,e){St(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dl{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;yt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;yt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;yt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eg={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tg=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],ng=new dr(3e4,6e4);function nn(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Wt(t,e,n,r,s={}){return Ll(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=ur({key:t.config.apiKey,...o}).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const l={method:e,headers:c,...i};return Tp()||(l.referrerPolicy="no-referrer"),t.emulatorConfig&&ms(t.emulatorConfig.host)&&(l.credentials="include"),Dl.fetch()(await Ml(t,t.config.apiHost,n,a),l)})}async function Ll(t,e,n){t._canInitEmulator=!1;const r={...eg,...e};try{const s=new sg(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw vr(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw vr(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw vr(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw vr(t,"user-disabled",o);const u=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw xl(t,u,l);Ge(t,u)}}catch(s){if(s instanceof jt)throw s;Ge(t,"network-request-failed",{message:String(s)})}}async function gs(t,e,n,r,s={}){const i=await Wt(t,e,n,r,s);return"mfaPendingCredential"in i&&Ge(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function Ml(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?Ki(t.config,s):`${t.config.apiScheme}://${s}`;return tg.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function rg(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class sg{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(lt(this.auth,"network-request-failed")),ng.get())})}}function vr(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=lt(t,e,r);return s.customData._tokenResponse=n,s}function pa(t){return t!==void 0&&t.enterprise!==void 0}class ig{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return rg(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function og(t,e){return Wt(t,"GET","/v2/recaptchaConfig",nn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ag(t,e){return Wt(t,"POST","/v1/accounts:delete",e)}async function Gr(t,e){return Wt(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gn(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function cg(t,e=!1){const n=Vt(t),r=await n.getIdToken(e),s=Gi(r);B(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:r,authTime:Gn(Ws(s.auth_time)),issuedAtTime:Gn(Ws(s.iat)),expirationTime:Gn(Ws(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Ws(t){return Number(t)*1e3}function Gi(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Or("JWT malformed, contained fewer than 3 sections"),null;try{const s=El(n);return s?JSON.parse(s):(Or("Failed to decode base64 JWT payload"),null)}catch(s){return Or("Caught error parsing JWT payload as JSON",s?.toString()),null}}function ma(t){const e=Gi(t);return B(e,"internal-error"),B(typeof e.exp<"u","internal-error"),B(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ir(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof jt&&lg(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function lg({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ug{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yi{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Gn(this.lastLoginAt),this.creationTime=Gn(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Jr(t){const e=t.auth,n=await t.getIdToken(),r=await ir(t,Gr(e,{idToken:n}));B(r?.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=s.providerUserInfo?.length?Ul(s.providerUserInfo):[],o=dg(t.providerData,i),a=t.isAnonymous,c=!(t.email&&s.passwordHash)&&!o?.length,l=a?c:!1,u={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new yi(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(t,u)}async function fg(t){const e=Vt(t);await Jr(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function dg(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Ul(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hg(t,e){const n=await Ll(t,{},async()=>{const r=ur({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await Ml(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:a,body:r};return t.emulatorConfig&&ms(t.emulatorConfig.host)&&(c.credentials="include"),Dl.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function pg(t,e){return Wt(t,"POST","/v2/accounts:revokeToken",nn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gn{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){B(e.idToken,"internal-error"),B(typeof e.idToken<"u","internal-error"),B(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):ma(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){B(e.length!==0,"internal-error");const n=ma(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(B(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await hg(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new gn;return r&&(B(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(B(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(B(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new gn,this.toJSON())}_performRefresh(){return yt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rt(t,e){B(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class qe{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new ug(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new yi(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await ir(this,this.stsTokenManager.getToken(this.auth,e));return B(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return cg(this,e)}reload(){return fg(this)}_assign(e){this!==e&&(B(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new qe({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){B(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Jr(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(ot(this.auth.app))return Promise.reject(Ft(this.auth));const e=await this.getIdToken();return await ir(this,ag(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,c=n._redirectEventId??void 0,l=n.createdAt??void 0,u=n.lastLoginAt??void 0,{uid:f,emailVerified:h,isAnonymous:m,providerData:_,stsTokenManager:b}=n;B(f&&b,e,"internal-error");const I=gn.fromJSON(this.name,b);B(typeof f=="string",e,"internal-error"),Rt(r,e.name),Rt(s,e.name),B(typeof h=="boolean",e,"internal-error"),B(typeof m=="boolean",e,"internal-error"),Rt(i,e.name),Rt(o,e.name),Rt(a,e.name),Rt(c,e.name),Rt(l,e.name),Rt(u,e.name);const R=new qe({uid:f,auth:e,email:s,emailVerified:h,displayName:r,isAnonymous:m,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:I,createdAt:l,lastLoginAt:u});return _&&Array.isArray(_)&&(R.providerData=_.map(A=>({...A}))),c&&(R._redirectEventId=c),R}static async _fromIdTokenResponse(e,n,r=!1){const s=new gn;s.updateFromServerResponse(n);const i=new qe({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Jr(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];B(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Ul(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,a=new gn;a.updateFromIdToken(r);const c=new qe({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new yi(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ga=new Map;function bt(t){St(t instanceof Function,"Expected a class definition");let e=ga.get(t);return e?(St(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,ga.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fl{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Fl.type="NONE";const _a=Fl;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kr(t,e,n){return`firebase:${t}:${e}:${n}`}class _n{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=kr(this.userKey,s.apiKey,i),this.fullPersistenceKey=kr("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Gr(this.auth,{idToken:e}).catch(()=>{});return n?qe._fromGetAccountInfoResponse(this.auth,n,e):null}return qe._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new _n(bt(_a),e,r);const s=(await Promise.all(n.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l);let i=s[0]||bt(_a);const o=kr(r,e.config.apiKey,e.name);let a=null;for(const l of n)try{const u=await l._get(o);if(u){let f;if(typeof u=="string"){const h=await Gr(e,{idToken:u}).catch(()=>{});if(!h)break;f=await qe._fromGetAccountInfoResponse(e,h,u)}else f=qe._fromJSON(e,u);l!==i&&(a=f),i=l;break}}catch{}const c=s.filter(l=>l._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new _n(i,e,r):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async l=>{if(l!==i)try{await l._remove(o)}catch{}})),new _n(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ya(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(jl(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Bl(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Wl(e))return"Blackberry";if(ql(e))return"Webos";if(Hl(e))return"Safari";if((e.includes("chrome/")||$l(e))&&!e.includes("edge/"))return"Chrome";if(Vl(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if(r?.length===2)return r[1]}return"Other"}function Bl(t=Ee()){return/firefox\//i.test(t)}function Hl(t=Ee()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function $l(t=Ee()){return/crios\//i.test(t)}function jl(t=Ee()){return/iemobile/i.test(t)}function Vl(t=Ee()){return/android/i.test(t)}function Wl(t=Ee()){return/blackberry/i.test(t)}function ql(t=Ee()){return/webos/i.test(t)}function Ji(t=Ee()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function mg(t=Ee()){return Ji(t)&&!!window.navigator?.standalone}function gg(){return Ap()&&document.documentMode===10}function zl(t=Ee()){return Ji(t)||Vl(t)||ql(t)||Wl(t)||/windows phone/i.test(t)||jl(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kl(t,e=[]){let n;switch(t){case"Browser":n=ya(Ee());break;case"Worker":n=`${ya(Ee())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${fr}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _g{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const c=e(i);o(c)}catch(c){a(c)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yg(t,e={}){return Wt(t,"GET","/v2/passwordPolicy",nn(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bg=6;class wg{constructor(e){const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??bg,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eg{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ba(this),this.idTokenSubscription=new ba(this),this.beforeStateQueue=new _g(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Nl,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=bt(n)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await _n.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Gr(this,{idToken:e}),r=await qe._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(ot(this.app)){const i=this.app.settings.authIdToken;return i?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(i).then(o,o))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const i=this.redirectUser?._redirectEventId,o=r?._redirectEventId,a=await this.tryRedirectSignIn(e);(!i||i===o)&&a?.user&&(r=a.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(i){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(i))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return B(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Jr(e)}catch(n){if(n?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Zm()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(ot(this.app))return Promise.reject(Ft(this));const n=e?Vt(e):null;return n&&B(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&B(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return ot(this.app)?Promise.reject(Ft(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return ot(this.app)?Promise.reject(Ft(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(bt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await yg(this),n=new wg(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new lr("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await pg(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&bt(e)||this._popupRedirectResolver;B(n,this,"argument-error"),this.redirectPersistenceManager=await _n.create(this,[bt(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(B(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return B(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Kl(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(ot(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Ym(`Error while retrieving App Check token: ${e.error}`),e?.token}}function Rn(t){return Vt(t)}class ba{constructor(e){this.auth=e,this.observer=null,this.addObserver=Lp(n=>this.observer=n)}get next(){return B(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let _s={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function vg(t){_s=t}function Gl(t){return _s.loadJS(t)}function Sg(){return _s.recaptchaEnterpriseScript}function Ig(){return _s.gapiScript}function Tg(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class Rg{constructor(){this.enterprise=new Cg}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class Cg{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const Ag="recaptcha-enterprise",Jl="NO_RECAPTCHA";class Pg{constructor(e){this.type=Ag,this.auth=Rn(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{og(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const l=new ig(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(c=>{a(c)})})}function s(i,o,a){const c=window.grecaptcha;pa(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{o(l)}).catch(()=>{o(Jl)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Rg().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&pa(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=Sg();c.length!==0&&(c+=a),Gl(c).then(()=>{s(a,i,o)}).catch(l=>{o(l)})}}).catch(a=>{o(a)})})}}async function wa(t,e,n,r=!1,s=!1){const i=new Pg(t);let o;if(s)o=Jl;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const c=a.phoneEnrollmentInfo.phoneNumber,l=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function Ea(t,e,n,r,s){if(t._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await wa(t,e,n,n==="getOobCode");return r(t,i)}else return r(t,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await wa(t,e,n,n==="getOobCode");return r(t,o)}else return Promise.reject(i)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Og(t,e){const n=Cl(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(vn(i,e??{}))return s;Ge(s,"already-initialized")}return n.initialize({options:e})}function kg(t,e){const n=e?.persistence||[],r=(Array.isArray(n)?n:[n]).map(bt);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e?.popupRedirectResolver)}function Ng(t,e,n){const r=Rn(t);B(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=Yl(e),{host:o,port:a}=xg(e),c=a===null?"":`:${a}`,l={url:`${i}//${o}${c}/`},u=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){B(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),B(vn(l,r.config.emulator)&&vn(u,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=l,r.emulatorConfig=u,r.settings.appVerificationDisabledForTesting=!0,ms(o)?(wp(`${i}//${o}${c}`),Sp("Auth",!0)):Dg()}function Yl(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function xg(t){const e=Yl(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:va(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:va(o)}}}function va(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function Dg(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yi{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return yt("not implemented")}_getIdTokenResponse(e){return yt("not implemented")}_linkToIdToken(e,n){return yt("not implemented")}_getReauthenticationResolver(e){return yt("not implemented")}}async function Lg(t,e){return Wt(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mg(t,e){return gs(t,"POST","/v1/accounts:signInWithPassword",nn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ug(t,e){return gs(t,"POST","/v1/accounts:signInWithEmailLink",nn(t,e))}async function Fg(t,e){return gs(t,"POST","/v1/accounts:signInWithEmailLink",nn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class or extends Yi{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new or(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new or(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n?.email&&n?.password){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ea(e,n,"signInWithPassword",Mg);case"emailLink":return Ug(e,{email:this._email,oobCode:this._password});default:Ge(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ea(e,r,"signUpPassword",Lg);case"emailLink":return Fg(e,{idToken:n,email:this._email,oobCode:this._password});default:Ge(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yn(t,e){return gs(t,"POST","/v1/accounts:signInWithIdp",nn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bg="http://localhost";class Zt extends Yi{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Zt(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Ge("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new Zt(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return yn(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,yn(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,yn(e,n)}buildRequest(){const e={requestUri:Bg,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=ur(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hg(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function $g(t){const e=Mn(Un(t)).link,n=e?Mn(Un(e)).deep_link_id:null,r=Mn(Un(t)).deep_link_id;return(r?Mn(Un(r)).link:null)||r||n||e||t}class Xi{constructor(e){const n=Mn(Un(e)),r=n.apiKey??null,s=n.oobCode??null,i=Hg(n.mode??null);B(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=$g(e);try{return new Xi(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cn{constructor(){this.providerId=Cn.PROVIDER_ID}static credential(e,n){return or._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=Xi.parseLink(n);return B(r,"argument-error"),or._fromEmailAndCode(e,r.code,r.tenantId)}}Cn.PROVIDER_ID="password";Cn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Cn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xl{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hr extends Xl{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kt extends hr{constructor(){super("facebook.com")}static credential(e){return Zt._fromParams({providerId:kt.PROVIDER_ID,signInMethod:kt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return kt.credentialFromTaggedObject(e)}static credentialFromError(e){return kt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return kt.credential(e.oauthAccessToken)}catch{return null}}}kt.FACEBOOK_SIGN_IN_METHOD="facebook.com";kt.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nt extends hr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Zt._fromParams({providerId:Nt.PROVIDER_ID,signInMethod:Nt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Nt.credentialFromTaggedObject(e)}static credentialFromError(e){return Nt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Nt.credential(n,r)}catch{return null}}}Nt.GOOGLE_SIGN_IN_METHOD="google.com";Nt.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xt extends hr{constructor(){super("github.com")}static credential(e){return Zt._fromParams({providerId:xt.PROVIDER_ID,signInMethod:xt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return xt.credentialFromTaggedObject(e)}static credentialFromError(e){return xt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return xt.credential(e.oauthAccessToken)}catch{return null}}}xt.GITHUB_SIGN_IN_METHOD="github.com";xt.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dt extends hr{constructor(){super("twitter.com")}static credential(e,n){return Zt._fromParams({providerId:Dt.PROVIDER_ID,signInMethod:Dt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Dt.credentialFromTaggedObject(e)}static credentialFromError(e){return Dt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Dt.credential(n,r)}catch{return null}}}Dt.TWITTER_SIGN_IN_METHOD="twitter.com";Dt.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class In{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await qe._fromIdTokenResponse(e,r,s),o=Sa(r);return new In({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=Sa(r);return new In({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function Sa(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yr extends jt{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Yr.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new Yr(e,n,r,s)}}function Ql(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Yr._fromErrorAndOperation(t,i,e,r):i})}async function jg(t,e,n=!1){const r=await ir(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return In._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Vg(t,e,n=!1){const{auth:r}=t;if(ot(r.app))return Promise.reject(Ft(r));const s="reauthenticate";try{const i=await ir(t,Ql(r,s,e,t),n);B(i.idToken,r,"internal-error");const o=Gi(i.idToken);B(o,r,"internal-error");const{sub:a}=o;return B(t.uid===a,r,"user-mismatch"),In._forOperation(t,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&Ge(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zl(t,e,n=!1){if(ot(t.app))return Promise.reject(Ft(t));const r="signIn",s=await Ql(t,r,e),i=await In._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function Wg(t,e){return Zl(Rn(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qg(t){const e=Rn(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function zg(t,e,n){return ot(t.app)?Promise.reject(Ft(t)):Wg(Vt(t),Cn.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&qg(t),r})}function Kg(t,e,n,r){return Vt(t).onIdTokenChanged(e,n,r)}function Gg(t,e,n){return Vt(t).beforeAuthStateChanged(e,n)}function Jg(t){return Vt(t).signOut()}const Xr="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eu{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Xr,"1"),this.storage.removeItem(Xr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yg=1e3,Xg=10;class tu extends eu{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=zl(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);gg()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,Xg):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},Yg)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}tu.type="LOCAL";const Qg=tu;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nu extends eu{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}nu.type="SESSION";const ru=nu;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zg(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ys{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new ys(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!o?.size)return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async l=>l(n.origin,i)),c=await Zg(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ys.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qi(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class e_{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const l=Qi("",20);s.port1.start();const u=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const h=f;if(h.data.eventId===l)switch(h.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(h.data.response);break;default:clearTimeout(u),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ut(){return window}function t_(t){ut().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function su(){return typeof ut().WorkerGlobalScope<"u"&&typeof ut().importScripts=="function"}async function n_(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function r_(){return navigator?.serviceWorker?.controller||null}function s_(){return su()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iu="firebaseLocalStorageDb",i_=1,Qr="firebaseLocalStorage",ou="fbase_key";class pr{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function bs(t,e){return t.transaction([Qr],e?"readwrite":"readonly").objectStore(Qr)}function o_(){const t=indexedDB.deleteDatabase(iu);return new pr(t).toPromise()}function bi(){const t=indexedDB.open(iu,i_);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Qr,{keyPath:ou})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Qr)?e(r):(r.close(),await o_(),e(await bi()))})})}async function Ia(t,e,n){const r=bs(t,!0).put({[ou]:e,value:n});return new pr(r).toPromise()}async function a_(t,e){const n=bs(t,!1).get(e),r=await new pr(n).toPromise();return r===void 0?null:r.value}function Ta(t,e){const n=bs(t,!0).delete(e);return new pr(n).toPromise()}const c_=800,l_=3;class au{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await bi(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>l_)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return su()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ys._getInstance(s_()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await n_(),!this.activeServiceWorker)return;this.sender=new e_(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||r_()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await bi();return await Ia(e,Xr,"1"),await Ta(e,Xr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>Ia(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>a_(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Ta(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=bs(s,!1).getAll();return new pr(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),c_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}au.type="LOCAL";const u_=au;new dr(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function f_(t,e){return e?bt(e):(B(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zi extends Yi{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return yn(e,this._buildIdpRequest())}_linkToIdToken(e,n){return yn(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return yn(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function d_(t){return Zl(t.auth,new Zi(t),t.bypassAuthState)}function h_(t){const{auth:e,user:n}=t;return B(n,e,"internal-error"),Vg(n,new Zi(t),t.bypassAuthState)}async function p_(t){const{auth:e,user:n}=t;return B(n,e,"internal-error"),jg(n,new Zi(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cu{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return d_;case"linkViaPopup":case"linkViaRedirect":return p_;case"reauthViaPopup":case"reauthViaRedirect":return h_;default:Ge(this.auth,"internal-error")}}resolve(e){St(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){St(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const m_=new dr(2e3,1e4);class cn extends cu{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,cn.currentPopupAction&&cn.currentPopupAction.cancel(),cn.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return B(e,this.auth,"internal-error"),e}async onExecution(){St(this.filter.length===1,"Popup operations only handle one event");const e=Qi();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(lt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(lt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,cn.currentPopupAction=null}pollUserCancellation(){const e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(lt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,m_.get())};e()}}cn.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g_="pendingRedirect",Nr=new Map;class __ extends cu{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Nr.get(this.auth._key());if(!e){try{const r=await y_(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Nr.set(this.auth._key(),e)}return this.bypassAuthState||Nr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function y_(t,e){const n=E_(e),r=w_(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function b_(t,e){Nr.set(t._key(),e)}function w_(t){return bt(t._redirectPersistence)}function E_(t){return kr(g_,t.config.apiKey,t.name)}async function v_(t,e,n=!1){if(ot(t.app))return Promise.reject(Ft(t));const r=Rn(t),s=f_(r,e),o=await new __(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const S_=600*1e3;class I_{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!T_(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){if(e.error&&!lu(e)){const r=e.error.code?.split("auth/")[1]||"internal-error";n.onError(lt(this.auth,r))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=S_&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ra(e))}saveEventToCache(e){this.cachedEventUids.add(Ra(e)),this.lastProcessedEventTime=Date.now()}}function Ra(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function lu({type:t,error:e}){return t==="unknown"&&e?.code==="auth/no-auth-event"}function T_(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return lu(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function R_(t,e={}){return Wt(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C_=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,A_=/^https?/;async function P_(t){if(t.config.emulator)return;const{authorizedDomains:e}=await R_(t);for(const n of e)try{if(O_(n))return}catch{}Ge(t,"unauthorized-domain")}function O_(t){const e=_i(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!A_.test(n))return!1;if(C_.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const k_=new dr(3e4,6e4);function Ca(){const t=ut().___jsl;if(t?.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function N_(t){return new Promise((e,n)=>{function r(){Ca(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ca(),n(lt(t,"network-request-failed"))},timeout:k_.get()})}if(ut().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(ut().gapi?.load)r();else{const s=Tg("iframefcb");return ut()[s]=()=>{gapi.load?r():n(lt(t,"network-request-failed"))},Gl(`${Ig()}?onload=${s}`).catch(i=>n(i))}}).catch(e=>{throw xr=null,e})}let xr=null;function x_(t){return xr=xr||N_(t),xr}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D_=new dr(5e3,15e3),L_="__/auth/iframe",M_="emulator/auth/iframe",U_={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},F_=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function B_(t){const e=t.config;B(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Ki(e,M_):`https://${t.config.authDomain}/${L_}`,r={apiKey:e.apiKey,appName:t.name,v:fr},s=F_.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${ur(r).slice(1)}`}async function H_(t){const e=await x_(t),n=ut().gapi;return B(n,t,"internal-error"),e.open({where:document.body,url:B_(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:U_,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=lt(t,"network-request-failed"),a=ut().setTimeout(()=>{i(o)},D_.get());function c(){ut().clearTimeout(a),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $_={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},j_=500,V_=600,W_="_blank",q_="http://localhost";class Aa{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function z_(t,e,n,r=j_,s=V_){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const c={...$_,width:r.toString(),height:s.toString(),top:i,left:o},l=Ee().toLowerCase();n&&(a=$l(l)?W_:n),Bl(l)&&(e=e||q_,c.scrollbars="yes");const u=Object.entries(c).reduce((h,[m,_])=>`${h}${m}=${_},`,"");if(mg(l)&&a!=="_self")return K_(e||"",a),new Aa(null);const f=window.open(e||"",a,u);B(f,t,"popup-blocked");try{f.focus()}catch{}return new Aa(f)}function K_(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G_="__/auth/handler",J_="emulator/auth/handler",Y_=encodeURIComponent("fac");async function Pa(t,e,n,r,s,i){B(t.config.authDomain,t,"auth-domain-config-required"),B(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:fr,eventId:s};if(e instanceof Xl){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",Dp(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,f]of Object.entries({}))o[u]=f}if(e instanceof hr){const u=e.getScopes().filter(f=>f!=="");u.length>0&&(o.scopes=u.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const u of Object.keys(a))a[u]===void 0&&delete a[u];const c=await t._getAppCheckToken(),l=c?`#${Y_}=${encodeURIComponent(c)}`:"";return`${X_(t)}?${ur(a).slice(1)}${l}`}function X_({config:t}){return t.emulator?Ki(t,J_):`https://${t.authDomain}/${G_}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qs="webStorageSupport";class Q_{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ru,this._completeRedirectFn=v_,this._overrideRedirectResult=b_}async _openPopup(e,n,r,s){St(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");const i=await Pa(e,n,r,_i(),s);return z_(e,i,Qi())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await Pa(e,n,r,_i(),s);return t_(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(St(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await H_(e),r=new I_(e);return n.register("authEvent",s=>(B(s?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(qs,{type:qs},s=>{const i=s?.[0]?.[qs];i!==void 0&&n(!!i),Ge(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=P_(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return zl()||Hl()||Ji()}}const Z_=Q_;var Oa="@firebase/auth",ka="1.11.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ey{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){B(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ty(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function ny(t){rr(new Sn("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;B(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Kl(t)},l=new Eg(r,s,i,c);return kg(l,n),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),rr(new Sn("auth-internal",e=>{const n=Rn(e.getProvider("auth").getImmediate());return(r=>new ey(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),mn(Oa,ka,ty(t)),mn(Oa,ka,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ry=300,sy=Sl("authIdTokenMaxAge")||ry;let Na=null;const iy=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>sy)return;const s=n?.token;Na!==s&&(Na=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function oy(t=Mm()){const e=Cl(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Og(t,{popupRedirectResolver:Z_,persistence:[u_,Qg,ru]}),r=Sl("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=iy(i.toString());Gg(n,o,()=>o(n.currentUser)),Kg(n,a=>o(a))}}const s=yp("auth");return s&&Ng(n,`http://${s}`),n}function ay(){return document.getElementsByTagName("head")?.[0]??document}vg({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=lt("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",ay().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});ny("Browser");const cy={apiKey:"AIzaSyCFCSAhmG9TH85_BqRfZcawBbW-9T8lxoU",authDomain:"pokeguiacvmi.firebaseapp.com",projectId:"pokeguiacvmi",storageBucket:"pokeguiacvmi.firebasestorage.app",messagingSenderId:"498099221853",appId:"1:498099221853:web:15e3cc267dacb702dae4b4"},ly=Al(cy),eo=oy(ly),uy={setup(){const t=Xn(""),e=Xn(""),n=_l();return{email:t,password:e,login:async()=>{try{await zg(eo,t.value,e.value),n.push("/home")}catch{alert("Credenciales incorrectas")}}}}},fy={class:"login"};function dy(t,e,n,r,s,i){return st(),At("div",fy,[e[3]||(e[3]=fe("h2",null,"Bienvenido a la Pokeguía",-1)),ti(fe("input",{"onUpdate:modelValue":e[0]||(e[0]=o=>r.email=o),placeholder:"Correo"},null,512),[[ci,r.email]]),ti(fe("input",{"onUpdate:modelValue":e[1]||(e[1]=o=>r.password=o),type:"password",placeholder:"Contraseña"},null,512),[[ci,r.password]]),fe("button",{onClick:e[2]||(e[2]=(...o)=>r.login&&r.login(...o))},"Acceder")])}const hy=ds(uy,[["render",dy],["__scopeId","data-v-86603e08"]]);function uu(t,e){return function(){return t.apply(e,arguments)}}const{toString:py}=Object.prototype,{getPrototypeOf:to}=Object,{iterator:ws,toStringTag:fu}=Symbol,Es=(t=>e=>{const n=py.call(e);return t[n]||(t[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),Je=t=>(t=t.toLowerCase(),e=>Es(e)===t),vs=t=>e=>typeof e===t,{isArray:An}=Array,Tn=vs("undefined");function mr(t){return t!==null&&!Tn(t)&&t.constructor!==null&&!Tn(t.constructor)&&Ae(t.constructor.isBuffer)&&t.constructor.isBuffer(t)}const du=Je("ArrayBuffer");function my(t){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(t):e=t&&t.buffer&&du(t.buffer),e}const gy=vs("string"),Ae=vs("function"),hu=vs("number"),gr=t=>t!==null&&typeof t=="object",_y=t=>t===!0||t===!1,Dr=t=>{if(Es(t)!=="object")return!1;const e=to(t);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(fu in t)&&!(ws in t)},yy=t=>{if(!gr(t)||mr(t))return!1;try{return Object.keys(t).length===0&&Object.getPrototypeOf(t)===Object.prototype}catch{return!1}},by=Je("Date"),wy=Je("File"),Ey=Je("Blob"),vy=Je("FileList"),Sy=t=>gr(t)&&Ae(t.pipe),Iy=t=>{let e;return t&&(typeof FormData=="function"&&t instanceof FormData||Ae(t.append)&&((e=Es(t))==="formdata"||e==="object"&&Ae(t.toString)&&t.toString()==="[object FormData]"))},Ty=Je("URLSearchParams"),[Ry,Cy,Ay,Py]=["ReadableStream","Request","Response","Headers"].map(Je),Oy=t=>t.trim?t.trim():t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function _r(t,e,{allOwnKeys:n=!1}={}){if(t===null||typeof t>"u")return;let r,s;if(typeof t!="object"&&(t=[t]),An(t))for(r=0,s=t.length;r<s;r++)e.call(null,t[r],r,t);else{if(mr(t))return;const i=n?Object.getOwnPropertyNames(t):Object.keys(t),o=i.length;let a;for(r=0;r<o;r++)a=i[r],e.call(null,t[a],a,t)}}function pu(t,e){if(mr(t))return null;e=e.toLowerCase();const n=Object.keys(t);let r=n.length,s;for(;r-- >0;)if(s=n[r],e===s.toLowerCase())return s;return null}const Yt=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,mu=t=>!Tn(t)&&t!==Yt;function wi(){const{caseless:t,skipUndefined:e}=mu(this)&&this||{},n={},r=(s,i)=>{const o=t&&pu(n,i)||i;Dr(n[o])&&Dr(s)?n[o]=wi(n[o],s):Dr(s)?n[o]=wi({},s):An(s)?n[o]=s.slice():(!e||!Tn(s))&&(n[o]=s)};for(let s=0,i=arguments.length;s<i;s++)arguments[s]&&_r(arguments[s],r);return n}const ky=(t,e,n,{allOwnKeys:r}={})=>(_r(e,(s,i)=>{n&&Ae(s)?t[i]=uu(s,n):t[i]=s},{allOwnKeys:r}),t),Ny=t=>(t.charCodeAt(0)===65279&&(t=t.slice(1)),t),xy=(t,e,n,r)=>{t.prototype=Object.create(e.prototype,r),t.prototype.constructor=t,Object.defineProperty(t,"super",{value:e.prototype}),n&&Object.assign(t.prototype,n)},Dy=(t,e,n,r)=>{let s,i,o;const a={};if(e=e||{},t==null)return e;do{for(s=Object.getOwnPropertyNames(t),i=s.length;i-- >0;)o=s[i],(!r||r(o,t,e))&&!a[o]&&(e[o]=t[o],a[o]=!0);t=n!==!1&&to(t)}while(t&&(!n||n(t,e))&&t!==Object.prototype);return e},Ly=(t,e,n)=>{t=String(t),(n===void 0||n>t.length)&&(n=t.length),n-=e.length;const r=t.indexOf(e,n);return r!==-1&&r===n},My=t=>{if(!t)return null;if(An(t))return t;let e=t.length;if(!hu(e))return null;const n=new Array(e);for(;e-- >0;)n[e]=t[e];return n},Uy=(t=>e=>t&&e instanceof t)(typeof Uint8Array<"u"&&to(Uint8Array)),Fy=(t,e)=>{const r=(t&&t[ws]).call(t);let s;for(;(s=r.next())&&!s.done;){const i=s.value;e.call(t,i[0],i[1])}},By=(t,e)=>{let n;const r=[];for(;(n=t.exec(e))!==null;)r.push(n);return r},Hy=Je("HTMLFormElement"),$y=t=>t.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(n,r,s){return r.toUpperCase()+s}),xa=(({hasOwnProperty:t})=>(e,n)=>t.call(e,n))(Object.prototype),jy=Je("RegExp"),gu=(t,e)=>{const n=Object.getOwnPropertyDescriptors(t),r={};_r(n,(s,i)=>{let o;(o=e(s,i,t))!==!1&&(r[i]=o||s)}),Object.defineProperties(t,r)},Vy=t=>{gu(t,(e,n)=>{if(Ae(t)&&["arguments","caller","callee"].indexOf(n)!==-1)return!1;const r=t[n];if(Ae(r)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")})}})},Wy=(t,e)=>{const n={},r=s=>{s.forEach(i=>{n[i]=!0})};return An(t)?r(t):r(String(t).split(e)),n},qy=()=>{},zy=(t,e)=>t!=null&&Number.isFinite(t=+t)?t:e;function Ky(t){return!!(t&&Ae(t.append)&&t[fu]==="FormData"&&t[ws])}const Gy=t=>{const e=new Array(10),n=(r,s)=>{if(gr(r)){if(e.indexOf(r)>=0)return;if(mr(r))return r;if(!("toJSON"in r)){e[s]=r;const i=An(r)?[]:{};return _r(r,(o,a)=>{const c=n(o,s+1);!Tn(c)&&(i[a]=c)}),e[s]=void 0,i}}return r};return n(t,0)},Jy=Je("AsyncFunction"),Yy=t=>t&&(gr(t)||Ae(t))&&Ae(t.then)&&Ae(t.catch),_u=((t,e)=>t?setImmediate:e?((n,r)=>(Yt.addEventListener("message",({source:s,data:i})=>{s===Yt&&i===n&&r.length&&r.shift()()},!1),s=>{r.push(s),Yt.postMessage(n,"*")}))(`axios@${Math.random()}`,[]):n=>setTimeout(n))(typeof setImmediate=="function",Ae(Yt.postMessage)),Xy=typeof queueMicrotask<"u"?queueMicrotask.bind(Yt):typeof process<"u"&&process.nextTick||_u,Qy=t=>t!=null&&Ae(t[ws]),y={isArray:An,isArrayBuffer:du,isBuffer:mr,isFormData:Iy,isArrayBufferView:my,isString:gy,isNumber:hu,isBoolean:_y,isObject:gr,isPlainObject:Dr,isEmptyObject:yy,isReadableStream:Ry,isRequest:Cy,isResponse:Ay,isHeaders:Py,isUndefined:Tn,isDate:by,isFile:wy,isBlob:Ey,isRegExp:jy,isFunction:Ae,isStream:Sy,isURLSearchParams:Ty,isTypedArray:Uy,isFileList:vy,forEach:_r,merge:wi,extend:ky,trim:Oy,stripBOM:Ny,inherits:xy,toFlatObject:Dy,kindOf:Es,kindOfTest:Je,endsWith:Ly,toArray:My,forEachEntry:Fy,matchAll:By,isHTMLForm:Hy,hasOwnProperty:xa,hasOwnProp:xa,reduceDescriptors:gu,freezeMethods:Vy,toObjectSet:Wy,toCamelCase:$y,noop:qy,toFiniteNumber:zy,findKey:pu,global:Yt,isContextDefined:mu,isSpecCompliantForm:Ky,toJSONObject:Gy,isAsyncFn:Jy,isThenable:Yy,setImmediate:_u,asap:Xy,isIterable:Qy};function V(t,e,n,r,s){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=t,this.name="AxiosError",e&&(this.code=e),n&&(this.config=n),r&&(this.request=r),s&&(this.response=s,this.status=s.status?s.status:null)}y.inherits(V,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:y.toJSONObject(this.config),code:this.code,status:this.status}}});const yu=V.prototype,bu={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(t=>{bu[t]={value:t}});Object.defineProperties(V,bu);Object.defineProperty(yu,"isAxiosError",{value:!0});V.from=(t,e,n,r,s,i)=>{const o=Object.create(yu);y.toFlatObject(t,o,function(u){return u!==Error.prototype},l=>l!=="isAxiosError");const a=t&&t.message?t.message:"Error",c=e==null&&t?t.code:e;return V.call(o,a,c,n,r,s),t&&o.cause==null&&Object.defineProperty(o,"cause",{value:t,configurable:!0}),o.name=t&&t.name||"Error",i&&Object.assign(o,i),o};const Zy=null;function Ei(t){return y.isPlainObject(t)||y.isArray(t)}function wu(t){return y.endsWith(t,"[]")?t.slice(0,-2):t}function Da(t,e,n){return t?t.concat(e).map(function(s,i){return s=wu(s),!n&&i?"["+s+"]":s}).join(n?".":""):e}function eb(t){return y.isArray(t)&&!t.some(Ei)}const tb=y.toFlatObject(y,{},null,function(e){return/^is[A-Z]/.test(e)});function Ss(t,e,n){if(!y.isObject(t))throw new TypeError("target must be an object");e=e||new FormData,n=y.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,function(b,I){return!y.isUndefined(I[b])});const r=n.metaTokens,s=n.visitor||u,i=n.dots,o=n.indexes,c=(n.Blob||typeof Blob<"u"&&Blob)&&y.isSpecCompliantForm(e);if(!y.isFunction(s))throw new TypeError("visitor must be a function");function l(_){if(_===null)return"";if(y.isDate(_))return _.toISOString();if(y.isBoolean(_))return _.toString();if(!c&&y.isBlob(_))throw new V("Blob is not supported. Use a Buffer instead.");return y.isArrayBuffer(_)||y.isTypedArray(_)?c&&typeof Blob=="function"?new Blob([_]):Buffer.from(_):_}function u(_,b,I){let R=_;if(_&&!I&&typeof _=="object"){if(y.endsWith(b,"{}"))b=r?b:b.slice(0,-2),_=JSON.stringify(_);else if(y.isArray(_)&&eb(_)||(y.isFileList(_)||y.endsWith(b,"[]"))&&(R=y.toArray(_)))return b=wu(b),R.forEach(function(k,O){!(y.isUndefined(k)||k===null)&&e.append(o===!0?Da([b],O,i):o===null?b:b+"[]",l(k))}),!1}return Ei(_)?!0:(e.append(Da(I,b,i),l(_)),!1)}const f=[],h=Object.assign(tb,{defaultVisitor:u,convertValue:l,isVisitable:Ei});function m(_,b){if(!y.isUndefined(_)){if(f.indexOf(_)!==-1)throw Error("Circular reference detected in "+b.join("."));f.push(_),y.forEach(_,function(R,A){(!(y.isUndefined(R)||R===null)&&s.call(e,R,y.isString(A)?A.trim():A,b,h))===!0&&m(R,b?b.concat(A):[A])}),f.pop()}}if(!y.isObject(t))throw new TypeError("data must be an object");return m(t),e}function La(t){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(t).replace(/[!'()~]|%20|%00/g,function(r){return e[r]})}function no(t,e){this._pairs=[],t&&Ss(t,this,e)}const Eu=no.prototype;Eu.append=function(e,n){this._pairs.push([e,n])};Eu.toString=function(e){const n=e?function(r){return e.call(this,r,La)}:La;return this._pairs.map(function(s){return n(s[0])+"="+n(s[1])},"").join("&")};function nb(t){return encodeURIComponent(t).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function vu(t,e,n){if(!e)return t;const r=n&&n.encode||nb;y.isFunction(n)&&(n={serialize:n});const s=n&&n.serialize;let i;if(s?i=s(e,n):i=y.isURLSearchParams(e)?e.toString():new no(e,n).toString(r),i){const o=t.indexOf("#");o!==-1&&(t=t.slice(0,o)),t+=(t.indexOf("?")===-1?"?":"&")+i}return t}class Ma{constructor(){this.handlers=[]}use(e,n,r){return this.handlers.push({fulfilled:e,rejected:n,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){y.forEach(this.handlers,function(r){r!==null&&e(r)})}}const Su={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},rb=typeof URLSearchParams<"u"?URLSearchParams:no,sb=typeof FormData<"u"?FormData:null,ib=typeof Blob<"u"?Blob:null,ob={isBrowser:!0,classes:{URLSearchParams:rb,FormData:sb,Blob:ib},protocols:["http","https","file","blob","url","data"]},ro=typeof window<"u"&&typeof document<"u",vi=typeof navigator=="object"&&navigator||void 0,ab=ro&&(!vi||["ReactNative","NativeScript","NS"].indexOf(vi.product)<0),cb=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",lb=ro&&window.location.href||"http://localhost",ub=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:ro,hasStandardBrowserEnv:ab,hasStandardBrowserWebWorkerEnv:cb,navigator:vi,origin:lb},Symbol.toStringTag,{value:"Module"})),ge={...ub,...ob};function fb(t,e){return Ss(t,new ge.classes.URLSearchParams,{visitor:function(n,r,s,i){return ge.isNode&&y.isBuffer(n)?(this.append(r,n.toString("base64")),!1):i.defaultVisitor.apply(this,arguments)},...e})}function db(t){return y.matchAll(/\w+|\[(\w*)]/g,t).map(e=>e[0]==="[]"?"":e[1]||e[0])}function hb(t){const e={},n=Object.keys(t);let r;const s=n.length;let i;for(r=0;r<s;r++)i=n[r],e[i]=t[i];return e}function Iu(t){function e(n,r,s,i){let o=n[i++];if(o==="__proto__")return!0;const a=Number.isFinite(+o),c=i>=n.length;return o=!o&&y.isArray(s)?s.length:o,c?(y.hasOwnProp(s,o)?s[o]=[s[o],r]:s[o]=r,!a):((!s[o]||!y.isObject(s[o]))&&(s[o]=[]),e(n,r,s[o],i)&&y.isArray(s[o])&&(s[o]=hb(s[o])),!a)}if(y.isFormData(t)&&y.isFunction(t.entries)){const n={};return y.forEachEntry(t,(r,s)=>{e(db(r),s,n,0)}),n}return null}function pb(t,e,n){if(y.isString(t))try{return(e||JSON.parse)(t),y.trim(t)}catch(r){if(r.name!=="SyntaxError")throw r}return(n||JSON.stringify)(t)}const yr={transitional:Su,adapter:["xhr","http","fetch"],transformRequest:[function(e,n){const r=n.getContentType()||"",s=r.indexOf("application/json")>-1,i=y.isObject(e);if(i&&y.isHTMLForm(e)&&(e=new FormData(e)),y.isFormData(e))return s?JSON.stringify(Iu(e)):e;if(y.isArrayBuffer(e)||y.isBuffer(e)||y.isStream(e)||y.isFile(e)||y.isBlob(e)||y.isReadableStream(e))return e;if(y.isArrayBufferView(e))return e.buffer;if(y.isURLSearchParams(e))return n.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let a;if(i){if(r.indexOf("application/x-www-form-urlencoded")>-1)return fb(e,this.formSerializer).toString();if((a=y.isFileList(e))||r.indexOf("multipart/form-data")>-1){const c=this.env&&this.env.FormData;return Ss(a?{"files[]":e}:e,c&&new c,this.formSerializer)}}return i||s?(n.setContentType("application/json",!1),pb(e)):e}],transformResponse:[function(e){const n=this.transitional||yr.transitional,r=n&&n.forcedJSONParsing,s=this.responseType==="json";if(y.isResponse(e)||y.isReadableStream(e))return e;if(e&&y.isString(e)&&(r&&!this.responseType||s)){const o=!(n&&n.silentJSONParsing)&&s;try{return JSON.parse(e,this.parseReviver)}catch(a){if(o)throw a.name==="SyntaxError"?V.from(a,V.ERR_BAD_RESPONSE,this,null,this.response):a}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:ge.classes.FormData,Blob:ge.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};y.forEach(["delete","get","head","post","put","patch"],t=>{yr.headers[t]={}});const mb=y.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),gb=t=>{const e={};let n,r,s;return t&&t.split(`
`).forEach(function(o){s=o.indexOf(":"),n=o.substring(0,s).trim().toLowerCase(),r=o.substring(s+1).trim(),!(!n||e[n]&&mb[n])&&(n==="set-cookie"?e[n]?e[n].push(r):e[n]=[r]:e[n]=e[n]?e[n]+", "+r:r)}),e},Ua=Symbol("internals");function Dn(t){return t&&String(t).trim().toLowerCase()}function Lr(t){return t===!1||t==null?t:y.isArray(t)?t.map(Lr):String(t)}function _b(t){const e=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=n.exec(t);)e[r[1]]=r[2];return e}const yb=t=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(t.trim());function zs(t,e,n,r,s){if(y.isFunction(r))return r.call(this,e,n);if(s&&(e=n),!!y.isString(e)){if(y.isString(r))return e.indexOf(r)!==-1;if(y.isRegExp(r))return r.test(e)}}function bb(t){return t.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,n,r)=>n.toUpperCase()+r)}function wb(t,e){const n=y.toCamelCase(" "+e);["get","set","has"].forEach(r=>{Object.defineProperty(t,r+n,{value:function(s,i,o){return this[r].call(this,e,s,i,o)},configurable:!0})})}let Pe=class{constructor(e){e&&this.set(e)}set(e,n,r){const s=this;function i(a,c,l){const u=Dn(c);if(!u)throw new Error("header name must be a non-empty string");const f=y.findKey(s,u);(!f||s[f]===void 0||l===!0||l===void 0&&s[f]!==!1)&&(s[f||c]=Lr(a))}const o=(a,c)=>y.forEach(a,(l,u)=>i(l,u,c));if(y.isPlainObject(e)||e instanceof this.constructor)o(e,n);else if(y.isString(e)&&(e=e.trim())&&!yb(e))o(gb(e),n);else if(y.isObject(e)&&y.isIterable(e)){let a={},c,l;for(const u of e){if(!y.isArray(u))throw TypeError("Object iterator must return a key-value pair");a[l=u[0]]=(c=a[l])?y.isArray(c)?[...c,u[1]]:[c,u[1]]:u[1]}o(a,n)}else e!=null&&i(n,e,r);return this}get(e,n){if(e=Dn(e),e){const r=y.findKey(this,e);if(r){const s=this[r];if(!n)return s;if(n===!0)return _b(s);if(y.isFunction(n))return n.call(this,s,r);if(y.isRegExp(n))return n.exec(s);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,n){if(e=Dn(e),e){const r=y.findKey(this,e);return!!(r&&this[r]!==void 0&&(!n||zs(this,this[r],r,n)))}return!1}delete(e,n){const r=this;let s=!1;function i(o){if(o=Dn(o),o){const a=y.findKey(r,o);a&&(!n||zs(r,r[a],a,n))&&(delete r[a],s=!0)}}return y.isArray(e)?e.forEach(i):i(e),s}clear(e){const n=Object.keys(this);let r=n.length,s=!1;for(;r--;){const i=n[r];(!e||zs(this,this[i],i,e,!0))&&(delete this[i],s=!0)}return s}normalize(e){const n=this,r={};return y.forEach(this,(s,i)=>{const o=y.findKey(r,i);if(o){n[o]=Lr(s),delete n[i];return}const a=e?bb(i):String(i).trim();a!==i&&delete n[i],n[a]=Lr(s),r[a]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const n=Object.create(null);return y.forEach(this,(r,s)=>{r!=null&&r!==!1&&(n[s]=e&&y.isArray(r)?r.join(", "):r)}),n}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,n])=>e+": "+n).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...n){const r=new this(e);return n.forEach(s=>r.set(s)),r}static accessor(e){const r=(this[Ua]=this[Ua]={accessors:{}}).accessors,s=this.prototype;function i(o){const a=Dn(o);r[a]||(wb(s,o),r[a]=!0)}return y.isArray(e)?e.forEach(i):i(e),this}};Pe.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);y.reduceDescriptors(Pe.prototype,({value:t},e)=>{let n=e[0].toUpperCase()+e.slice(1);return{get:()=>t,set(r){this[n]=r}}});y.freezeMethods(Pe);function Ks(t,e){const n=this||yr,r=e||n,s=Pe.from(r.headers);let i=r.data;return y.forEach(t,function(a){i=a.call(n,i,s.normalize(),e?e.status:void 0)}),s.normalize(),i}function Tu(t){return!!(t&&t.__CANCEL__)}function Pn(t,e,n){V.call(this,t??"canceled",V.ERR_CANCELED,e,n),this.name="CanceledError"}y.inherits(Pn,V,{__CANCEL__:!0});function Ru(t,e,n){const r=n.config.validateStatus;!n.status||!r||r(n.status)?t(n):e(new V("Request failed with status code "+n.status,[V.ERR_BAD_REQUEST,V.ERR_BAD_RESPONSE][Math.floor(n.status/100)-4],n.config,n.request,n))}function Eb(t){const e=/^([-+\w]{1,25})(:?\/\/|:)/.exec(t);return e&&e[1]||""}function vb(t,e){t=t||10;const n=new Array(t),r=new Array(t);let s=0,i=0,o;return e=e!==void 0?e:1e3,function(c){const l=Date.now(),u=r[i];o||(o=l),n[s]=c,r[s]=l;let f=i,h=0;for(;f!==s;)h+=n[f++],f=f%t;if(s=(s+1)%t,s===i&&(i=(i+1)%t),l-o<e)return;const m=u&&l-u;return m?Math.round(h*1e3/m):void 0}}function Sb(t,e){let n=0,r=1e3/e,s,i;const o=(l,u=Date.now())=>{n=u,s=null,i&&(clearTimeout(i),i=null),t(...l)};return[(...l)=>{const u=Date.now(),f=u-n;f>=r?o(l,u):(s=l,i||(i=setTimeout(()=>{i=null,o(s)},r-f)))},()=>s&&o(s)]}const Zr=(t,e,n=3)=>{let r=0;const s=vb(50,250);return Sb(i=>{const o=i.loaded,a=i.lengthComputable?i.total:void 0,c=o-r,l=s(c),u=o<=a;r=o;const f={loaded:o,total:a,progress:a?o/a:void 0,bytes:c,rate:l||void 0,estimated:l&&a&&u?(a-o)/l:void 0,event:i,lengthComputable:a!=null,[e?"download":"upload"]:!0};t(f)},n)},Fa=(t,e)=>{const n=t!=null;return[r=>e[0]({lengthComputable:n,total:t,loaded:r}),e[1]]},Ba=t=>(...e)=>y.asap(()=>t(...e)),Ib=ge.hasStandardBrowserEnv?((t,e)=>n=>(n=new URL(n,ge.origin),t.protocol===n.protocol&&t.host===n.host&&(e||t.port===n.port)))(new URL(ge.origin),ge.navigator&&/(msie|trident)/i.test(ge.navigator.userAgent)):()=>!0,Tb=ge.hasStandardBrowserEnv?{write(t,e,n,r,s,i){const o=[t+"="+encodeURIComponent(e)];y.isNumber(n)&&o.push("expires="+new Date(n).toGMTString()),y.isString(r)&&o.push("path="+r),y.isString(s)&&o.push("domain="+s),i===!0&&o.push("secure"),document.cookie=o.join("; ")},read(t){const e=document.cookie.match(new RegExp("(^|;\\s*)("+t+")=([^;]*)"));return e?decodeURIComponent(e[3]):null},remove(t){this.write(t,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function Rb(t){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(t)}function Cb(t,e){return e?t.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):t}function Cu(t,e,n){let r=!Rb(e);return t&&(r||n==!1)?Cb(t,e):e}const Ha=t=>t instanceof Pe?{...t}:t;function en(t,e){e=e||{};const n={};function r(l,u,f,h){return y.isPlainObject(l)&&y.isPlainObject(u)?y.merge.call({caseless:h},l,u):y.isPlainObject(u)?y.merge({},u):y.isArray(u)?u.slice():u}function s(l,u,f,h){if(y.isUndefined(u)){if(!y.isUndefined(l))return r(void 0,l,f,h)}else return r(l,u,f,h)}function i(l,u){if(!y.isUndefined(u))return r(void 0,u)}function o(l,u){if(y.isUndefined(u)){if(!y.isUndefined(l))return r(void 0,l)}else return r(void 0,u)}function a(l,u,f){if(f in e)return r(l,u);if(f in t)return r(void 0,l)}const c={url:i,method:i,data:i,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,responseEncoding:o,validateStatus:a,headers:(l,u,f)=>s(Ha(l),Ha(u),f,!0)};return y.forEach(Object.keys({...t,...e}),function(u){const f=c[u]||s,h=f(t[u],e[u],u);y.isUndefined(h)&&f!==a||(n[u]=h)}),n}const Au=t=>{const e=en({},t);let{data:n,withXSRFToken:r,xsrfHeaderName:s,xsrfCookieName:i,headers:o,auth:a}=e;if(e.headers=o=Pe.from(o),e.url=vu(Cu(e.baseURL,e.url,e.allowAbsoluteUrls),t.params,t.paramsSerializer),a&&o.set("Authorization","Basic "+btoa((a.username||"")+":"+(a.password?unescape(encodeURIComponent(a.password)):""))),y.isFormData(n)){if(ge.hasStandardBrowserEnv||ge.hasStandardBrowserWebWorkerEnv)o.setContentType(void 0);else if(y.isFunction(n.getHeaders)){const c=n.getHeaders(),l=["content-type","content-length"];Object.entries(c).forEach(([u,f])=>{l.includes(u.toLowerCase())&&o.set(u,f)})}}if(ge.hasStandardBrowserEnv&&(r&&y.isFunction(r)&&(r=r(e)),r||r!==!1&&Ib(e.url))){const c=s&&i&&Tb.read(i);c&&o.set(s,c)}return e},Ab=typeof XMLHttpRequest<"u",Pb=Ab&&function(t){return new Promise(function(n,r){const s=Au(t);let i=s.data;const o=Pe.from(s.headers).normalize();let{responseType:a,onUploadProgress:c,onDownloadProgress:l}=s,u,f,h,m,_;function b(){m&&m(),_&&_(),s.cancelToken&&s.cancelToken.unsubscribe(u),s.signal&&s.signal.removeEventListener("abort",u)}let I=new XMLHttpRequest;I.open(s.method.toUpperCase(),s.url,!0),I.timeout=s.timeout;function R(){if(!I)return;const k=Pe.from("getAllResponseHeaders"in I&&I.getAllResponseHeaders()),W={data:!a||a==="text"||a==="json"?I.responseText:I.response,status:I.status,statusText:I.statusText,headers:k,config:t,request:I};Ru(function(z){n(z),b()},function(z){r(z),b()},W),I=null}"onloadend"in I?I.onloadend=R:I.onreadystatechange=function(){!I||I.readyState!==4||I.status===0&&!(I.responseURL&&I.responseURL.indexOf("file:")===0)||setTimeout(R)},I.onabort=function(){I&&(r(new V("Request aborted",V.ECONNABORTED,t,I)),I=null)},I.onerror=function(O){const W=O&&O.message?O.message:"Network Error",ie=new V(W,V.ERR_NETWORK,t,I);ie.event=O||null,r(ie),I=null},I.ontimeout=function(){let O=s.timeout?"timeout of "+s.timeout+"ms exceeded":"timeout exceeded";const W=s.transitional||Su;s.timeoutErrorMessage&&(O=s.timeoutErrorMessage),r(new V(O,W.clarifyTimeoutError?V.ETIMEDOUT:V.ECONNABORTED,t,I)),I=null},i===void 0&&o.setContentType(null),"setRequestHeader"in I&&y.forEach(o.toJSON(),function(O,W){I.setRequestHeader(W,O)}),y.isUndefined(s.withCredentials)||(I.withCredentials=!!s.withCredentials),a&&a!=="json"&&(I.responseType=s.responseType),l&&([h,_]=Zr(l,!0),I.addEventListener("progress",h)),c&&I.upload&&([f,m]=Zr(c),I.upload.addEventListener("progress",f),I.upload.addEventListener("loadend",m)),(s.cancelToken||s.signal)&&(u=k=>{I&&(r(!k||k.type?new Pn(null,t,I):k),I.abort(),I=null)},s.cancelToken&&s.cancelToken.subscribe(u),s.signal&&(s.signal.aborted?u():s.signal.addEventListener("abort",u)));const A=Eb(s.url);if(A&&ge.protocols.indexOf(A)===-1){r(new V("Unsupported protocol "+A+":",V.ERR_BAD_REQUEST,t));return}I.send(i||null)})},Ob=(t,e)=>{const{length:n}=t=t?t.filter(Boolean):[];if(e||n){let r=new AbortController,s;const i=function(l){if(!s){s=!0,a();const u=l instanceof Error?l:this.reason;r.abort(u instanceof V?u:new Pn(u instanceof Error?u.message:u))}};let o=e&&setTimeout(()=>{o=null,i(new V(`timeout ${e} of ms exceeded`,V.ETIMEDOUT))},e);const a=()=>{t&&(o&&clearTimeout(o),o=null,t.forEach(l=>{l.unsubscribe?l.unsubscribe(i):l.removeEventListener("abort",i)}),t=null)};t.forEach(l=>l.addEventListener("abort",i));const{signal:c}=r;return c.unsubscribe=()=>y.asap(a),c}},kb=function*(t,e){let n=t.byteLength;if(n<e){yield t;return}let r=0,s;for(;r<n;)s=r+e,yield t.slice(r,s),r=s},Nb=async function*(t,e){for await(const n of xb(t))yield*kb(n,e)},xb=async function*(t){if(t[Symbol.asyncIterator]){yield*t;return}const e=t.getReader();try{for(;;){const{done:n,value:r}=await e.read();if(n)break;yield r}}finally{await e.cancel()}},$a=(t,e,n,r)=>{const s=Nb(t,e);let i=0,o,a=c=>{o||(o=!0,r&&r(c))};return new ReadableStream({async pull(c){try{const{done:l,value:u}=await s.next();if(l){a(),c.close();return}let f=u.byteLength;if(n){let h=i+=f;n(h)}c.enqueue(new Uint8Array(u))}catch(l){throw a(l),l}},cancel(c){return a(c),s.return()}},{highWaterMark:2})},ja=64*1024,{isFunction:Sr}=y,Db=(({Request:t,Response:e})=>({Request:t,Response:e}))(y.global),{ReadableStream:Va,TextEncoder:Wa}=y.global,qa=(t,...e)=>{try{return!!t(...e)}catch{return!1}},Lb=t=>{t=y.merge.call({skipUndefined:!0},Db,t);const{fetch:e,Request:n,Response:r}=t,s=e?Sr(e):typeof fetch=="function",i=Sr(n),o=Sr(r);if(!s)return!1;const a=s&&Sr(Va),c=s&&(typeof Wa=="function"?(_=>b=>_.encode(b))(new Wa):async _=>new Uint8Array(await new n(_).arrayBuffer())),l=i&&a&&qa(()=>{let _=!1;const b=new n(ge.origin,{body:new Va,method:"POST",get duplex(){return _=!0,"half"}}).headers.has("Content-Type");return _&&!b}),u=o&&a&&qa(()=>y.isReadableStream(new r("").body)),f={stream:u&&(_=>_.body)};s&&["text","arrayBuffer","blob","formData","stream"].forEach(_=>{!f[_]&&(f[_]=(b,I)=>{let R=b&&b[_];if(R)return R.call(b);throw new V(`Response type '${_}' is not supported`,V.ERR_NOT_SUPPORT,I)})});const h=async _=>{if(_==null)return 0;if(y.isBlob(_))return _.size;if(y.isSpecCompliantForm(_))return(await new n(ge.origin,{method:"POST",body:_}).arrayBuffer()).byteLength;if(y.isArrayBufferView(_)||y.isArrayBuffer(_))return _.byteLength;if(y.isURLSearchParams(_)&&(_=_+""),y.isString(_))return(await c(_)).byteLength},m=async(_,b)=>{const I=y.toFiniteNumber(_.getContentLength());return I??h(b)};return async _=>{let{url:b,method:I,data:R,signal:A,cancelToken:k,timeout:O,onDownloadProgress:W,onUploadProgress:ie,responseType:z,headers:ve,withCredentials:Oe="same-origin",fetchOptions:ke}=Au(_),je=e||fetch;z=z?(z+"").toLowerCase():"text";let Ue=Ob([A,k&&k.toAbortSignal()],O),he=null;const Ne=Ue&&Ue.unsubscribe&&(()=>{Ue.unsubscribe()});let dt;try{if(ie&&l&&I!=="get"&&I!=="head"&&(dt=await m(ve,R))!==0){let ue=new n(b,{method:"POST",body:R,duplex:"half"}),ae;if(y.isFormData(R)&&(ae=ue.headers.get("content-type"))&&ve.setContentType(ae),ue.body){const[Xe,Ve]=Fa(dt,Zr(Ba(ie)));R=$a(ue.body,ja,Xe,Ve)}}y.isString(Oe)||(Oe=Oe?"include":"omit");const Q=i&&"credentials"in n.prototype,G={...ke,signal:Ue,method:I.toUpperCase(),headers:ve.normalize().toJSON(),body:R,duplex:"half",credentials:Q?Oe:void 0};he=i&&new n(b,G);let q=await(i?je(he,ke):je(b,G));const Fe=u&&(z==="stream"||z==="response");if(u&&(W||Fe&&Ne)){const ue={};["status","statusText","headers"].forEach(qt=>{ue[qt]=q[qt]});const ae=y.toFiniteNumber(q.headers.get("content-length")),[Xe,Ve]=W&&Fa(ae,Zr(Ba(W),!0))||[];q=new r($a(q.body,ja,Xe,()=>{Ve&&Ve(),Ne&&Ne()}),ue)}z=z||"text";let Ye=await f[y.findKey(f,z)||"text"](q,_);return!Fe&&Ne&&Ne(),await new Promise((ue,ae)=>{Ru(ue,ae,{data:Ye,headers:Pe.from(q.headers),status:q.status,statusText:q.statusText,config:_,request:he})})}catch(Q){throw Ne&&Ne(),Q&&Q.name==="TypeError"&&/Load failed|fetch/i.test(Q.message)?Object.assign(new V("Network Error",V.ERR_NETWORK,_,he),{cause:Q.cause||Q}):V.from(Q,Q&&Q.code,_,he)}}},Mb=new Map,Pu=t=>{let e=t?t.env:{};const{fetch:n,Request:r,Response:s}=e,i=[r,s,n];let o=i.length,a=o,c,l,u=Mb;for(;a--;)c=i[a],l=u.get(c),l===void 0&&u.set(c,l=a?new Map:Lb(e)),u=l;return l};Pu();const Si={http:Zy,xhr:Pb,fetch:{get:Pu}};y.forEach(Si,(t,e)=>{if(t){try{Object.defineProperty(t,"name",{value:e})}catch{}Object.defineProperty(t,"adapterName",{value:e})}});const za=t=>`- ${t}`,Ub=t=>y.isFunction(t)||t===null||t===!1,Ou={getAdapter:(t,e)=>{t=y.isArray(t)?t:[t];const{length:n}=t;let r,s;const i={};for(let o=0;o<n;o++){r=t[o];let a;if(s=r,!Ub(r)&&(s=Si[(a=String(r)).toLowerCase()],s===void 0))throw new V(`Unknown adapter '${a}'`);if(s&&(y.isFunction(s)||(s=s.get(e))))break;i[a||"#"+o]=s}if(!s){const o=Object.entries(i).map(([c,l])=>`adapter ${c} `+(l===!1?"is not supported by the environment":"is not available in the build"));let a=n?o.length>1?`since :
`+o.map(za).join(`
`):" "+za(o[0]):"as no adapter specified";throw new V("There is no suitable adapter to dispatch the request "+a,"ERR_NOT_SUPPORT")}return s},adapters:Si};function Gs(t){if(t.cancelToken&&t.cancelToken.throwIfRequested(),t.signal&&t.signal.aborted)throw new Pn(null,t)}function Ka(t){return Gs(t),t.headers=Pe.from(t.headers),t.data=Ks.call(t,t.transformRequest),["post","put","patch"].indexOf(t.method)!==-1&&t.headers.setContentType("application/x-www-form-urlencoded",!1),Ou.getAdapter(t.adapter||yr.adapter,t)(t).then(function(r){return Gs(t),r.data=Ks.call(t,t.transformResponse,r),r.headers=Pe.from(r.headers),r},function(r){return Tu(r)||(Gs(t),r&&r.response&&(r.response.data=Ks.call(t,t.transformResponse,r.response),r.response.headers=Pe.from(r.response.headers))),Promise.reject(r)})}const ku="1.12.2",Is={};["object","boolean","number","function","string","symbol"].forEach((t,e)=>{Is[t]=function(r){return typeof r===t||"a"+(e<1?"n ":" ")+t}});const Ga={};Is.transitional=function(e,n,r){function s(i,o){return"[Axios v"+ku+"] Transitional option '"+i+"'"+o+(r?". "+r:"")}return(i,o,a)=>{if(e===!1)throw new V(s(o," has been removed"+(n?" in "+n:"")),V.ERR_DEPRECATED);return n&&!Ga[o]&&(Ga[o]=!0,console.warn(s(o," has been deprecated since v"+n+" and will be removed in the near future"))),e?e(i,o,a):!0}};Is.spelling=function(e){return(n,r)=>(console.warn(`${r} is likely a misspelling of ${e}`),!0)};function Fb(t,e,n){if(typeof t!="object")throw new V("options must be an object",V.ERR_BAD_OPTION_VALUE);const r=Object.keys(t);let s=r.length;for(;s-- >0;){const i=r[s],o=e[i];if(o){const a=t[i],c=a===void 0||o(a,i,t);if(c!==!0)throw new V("option "+i+" must be "+c,V.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new V("Unknown option "+i,V.ERR_BAD_OPTION)}}const Mr={assertOptions:Fb,validators:Is},nt=Mr.validators;let Qt=class{constructor(e){this.defaults=e||{},this.interceptors={request:new Ma,response:new Ma}}async request(e,n){try{return await this._request(e,n)}catch(r){if(r instanceof Error){let s={};Error.captureStackTrace?Error.captureStackTrace(s):s=new Error;const i=s.stack?s.stack.replace(/^.+\n/,""):"";try{r.stack?i&&!String(r.stack).endsWith(i.replace(/^.+\n.+\n/,""))&&(r.stack+=`
`+i):r.stack=i}catch{}}throw r}}_request(e,n){typeof e=="string"?(n=n||{},n.url=e):n=e||{},n=en(this.defaults,n);const{transitional:r,paramsSerializer:s,headers:i}=n;r!==void 0&&Mr.assertOptions(r,{silentJSONParsing:nt.transitional(nt.boolean),forcedJSONParsing:nt.transitional(nt.boolean),clarifyTimeoutError:nt.transitional(nt.boolean)},!1),s!=null&&(y.isFunction(s)?n.paramsSerializer={serialize:s}:Mr.assertOptions(s,{encode:nt.function,serialize:nt.function},!0)),n.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?n.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:n.allowAbsoluteUrls=!0),Mr.assertOptions(n,{baseUrl:nt.spelling("baseURL"),withXsrfToken:nt.spelling("withXSRFToken")},!0),n.method=(n.method||this.defaults.method||"get").toLowerCase();let o=i&&y.merge(i.common,i[n.method]);i&&y.forEach(["delete","get","head","post","put","patch","common"],_=>{delete i[_]}),n.headers=Pe.concat(o,i);const a=[];let c=!0;this.interceptors.request.forEach(function(b){typeof b.runWhen=="function"&&b.runWhen(n)===!1||(c=c&&b.synchronous,a.unshift(b.fulfilled,b.rejected))});const l=[];this.interceptors.response.forEach(function(b){l.push(b.fulfilled,b.rejected)});let u,f=0,h;if(!c){const _=[Ka.bind(this),void 0];for(_.unshift(...a),_.push(...l),h=_.length,u=Promise.resolve(n);f<h;)u=u.then(_[f++],_[f++]);return u}h=a.length;let m=n;for(;f<h;){const _=a[f++],b=a[f++];try{m=_(m)}catch(I){b.call(this,I);break}}try{u=Ka.call(this,m)}catch(_){return Promise.reject(_)}for(f=0,h=l.length;f<h;)u=u.then(l[f++],l[f++]);return u}getUri(e){e=en(this.defaults,e);const n=Cu(e.baseURL,e.url,e.allowAbsoluteUrls);return vu(n,e.params,e.paramsSerializer)}};y.forEach(["delete","get","head","options"],function(e){Qt.prototype[e]=function(n,r){return this.request(en(r||{},{method:e,url:n,data:(r||{}).data}))}});y.forEach(["post","put","patch"],function(e){function n(r){return function(i,o,a){return this.request(en(a||{},{method:e,headers:r?{"Content-Type":"multipart/form-data"}:{},url:i,data:o}))}}Qt.prototype[e]=n(),Qt.prototype[e+"Form"]=n(!0)});let Bb=class Nu{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let n;this.promise=new Promise(function(i){n=i});const r=this;this.promise.then(s=>{if(!r._listeners)return;let i=r._listeners.length;for(;i-- >0;)r._listeners[i](s);r._listeners=null}),this.promise.then=s=>{let i;const o=new Promise(a=>{r.subscribe(a),i=a}).then(s);return o.cancel=function(){r.unsubscribe(i)},o},e(function(i,o,a){r.reason||(r.reason=new Pn(i,o,a),n(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const n=this._listeners.indexOf(e);n!==-1&&this._listeners.splice(n,1)}toAbortSignal(){const e=new AbortController,n=r=>{e.abort(r)};return this.subscribe(n),e.signal.unsubscribe=()=>this.unsubscribe(n),e.signal}static source(){let e;return{token:new Nu(function(s){e=s}),cancel:e}}};function Hb(t){return function(n){return t.apply(null,n)}}function $b(t){return y.isObject(t)&&t.isAxiosError===!0}const Ii={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(Ii).forEach(([t,e])=>{Ii[e]=t});function xu(t){const e=new Qt(t),n=uu(Qt.prototype.request,e);return y.extend(n,Qt.prototype,e,{allOwnKeys:!0}),y.extend(n,e,null,{allOwnKeys:!0}),n.create=function(s){return xu(en(t,s))},n}const ce=xu(yr);ce.Axios=Qt;ce.CanceledError=Pn;ce.CancelToken=Bb;ce.isCancel=Tu;ce.VERSION=ku;ce.toFormData=Ss;ce.AxiosError=V;ce.Cancel=ce.CanceledError;ce.all=function(e){return Promise.all(e)};ce.spread=Hb;ce.isAxiosError=$b;ce.mergeConfig=en;ce.AxiosHeaders=Pe;ce.formToJSON=t=>Iu(y.isHTMLForm(t)?new FormData(t):t);ce.getAdapter=Ou.getAdapter;ce.HttpStatusCode=Ii;ce.default=ce;const{Axios:nw,AxiosError:rw,CanceledError:sw,isCancel:iw,CancelToken:ow,VERSION:aw,all:cw,Cancel:lw,isAxiosError:uw,spread:fw,toFormData:dw,AxiosHeaders:hw,HttpStatusCode:pw,formToJSON:mw,getAdapter:gw,mergeConfig:_w}=ce,jb={setup(){const t=Xn("pikachu"),e=Xn(null),n=async()=>{try{const o=await ce.get(`https://pokeapi.co/api/v2/pokemon/${t.value.toLowerCase()}`);e.value=o.data}catch{alert("Pokémon no encontrado")}};kc(n);const r=Re(()=>e.value?.sprites?.front_default||""),s=Re(()=>e.value?.moves?.map(o=>o.move.name)||[]),i=Re(()=>e.value?.abilities?.map(o=>o.ability.name)||[]);return{pokemonName:t,fetchPokemon:n,pokemonData:e,pokemonImage:r,pokemonMoves:s,pokemonAbilities:i}}},Vb={class:"pokeguia"},Wb={key:0},qb=["src"],zb={class:"info"};function Kb(t,e,n,r,s,i){return st(),At("div",Vb,[ti(fe("input",{"onUpdate:modelValue":e[0]||(e[0]=o=>r.pokemonName=o),placeholder:"Buscar Pokémon"},null,512),[[ci,r.pokemonName]]),fe("button",{onClick:e[1]||(e[1]=(...o)=>r.fetchPokemon&&r.fetchPokemon(...o))},"Buscar"),r.pokemonData?(st(),At("div",Wb,[fe("h3",null,Tr(r.pokemonData.name.toUpperCase()),1),fe("img",{src:r.pokemonImage,alt:"Foto del Pokémon"},null,8,qb),fe("div",zb,[fe("div",null,[e[2]||(e[2]=fe("h4",null,"Movimientos",-1)),fe("ul",null,[(st(!0),At(We,null,po(r.pokemonMoves,o=>(st(),At("li",{key:o},Tr(o),1))),128))])]),fe("div",null,[e[3]||(e[3]=fe("h4",null,"Habilidades",-1)),fe("ul",null,[(st(!0),At(We,null,po(r.pokemonAbilities,o=>(st(),At("li",{key:o},Tr(o),1))),128))])])])])):wd("",!0)])}const Gb=ds(jb,[["render",Kb],["__scopeId","data-v-669cb0cc"]]),Jb={components:{Pokeguia:Gb},setup(){const t=_l();return{logout:async()=>{await Jg(eo),t.push("/login")}}}},Yb={class:"home"};function Xb(t,e,n,r,s,i){const o=xc("Pokeguia");return st(),At("div",Yb,[e[1]||(e[1]=fe("h2",null,"Pokeguía by Cvmi",-1)),Ce(o),fe("button",{onClick:e[0]||(e[0]=(...a)=>r.logout&&r.logout(...a))},"Salir")])}const Qb=ds(Jb,[["render",Xb],["__scopeId","data-v-88c0a4df"]]),Zb=[{path:"/",redirect:"/login"},{path:"/login",component:hy},{path:"/home",component:Qb,meta:{requiresAuth:!0}},{path:"/:pathMatch(.*)*",redirect:"/login"}],Du=cp({history:Uh(),routes:Zb});Du.beforeEach((t,e,n)=>{const r=eo.currentUser;t.meta.requiresAuth&&!r?n("/login"):n()});th(oh).use(Du).mount("#app");
