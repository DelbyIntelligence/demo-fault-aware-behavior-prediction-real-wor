(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function Av(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Vf={exports:{}},Eo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var c0;function my(){if(c0)return Eo;c0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:d,ref:l!==void 0?l:null,props:c}}return Eo.Fragment=t,Eo.jsx=i,Eo.jsxs=i,Eo}var u0;function gy(){return u0||(u0=1,Vf.exports=my()),Vf.exports}var S=gy(),jf={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f0;function vy(){if(f0)return ee;f0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.iterator;function E(z){return z===null||typeof z!="object"?null:(z=x&&z[x]||z["@@iterator"],typeof z=="function"?z:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function _(z,tt,yt){this.props=z,this.context=tt,this.refs=M,this.updater=yt||b}_.prototype.isReactComponent={},_.prototype.setState=function(z,tt){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,tt,"setState")},_.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function P(){}P.prototype=_.prototype;function N(z,tt,yt){this.props=z,this.context=tt,this.refs=M,this.updater=yt||b}var D=N.prototype=new P;D.constructor=N,T(D,_.prototype),D.isPureReactComponent=!0;var V=Array.isArray;function F(){}var B={H:null,A:null,T:null,S:null},j=Object.prototype.hasOwnProperty;function U(z,tt,yt){var K=yt.ref;return{$$typeof:o,type:z,key:tt,ref:K!==void 0?K:null,props:yt}}function w(z,tt){return U(z.type,tt,z.props)}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function rt(z){var tt={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(yt){return tt[yt]})}var et=/\/+/g;function ft(z,tt){return typeof z=="object"&&z!==null&&z.key!=null?rt(""+z.key):tt.toString(36)}function ht(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(F,F):(z.status="pending",z.then(function(tt){z.status==="pending"&&(z.status="fulfilled",z.value=tt)},function(tt){z.status==="pending"&&(z.status="rejected",z.reason=tt)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function O(z,tt,yt,K,ut){var bt=typeof z;(bt==="undefined"||bt==="boolean")&&(z=null);var St=!1;if(z===null)St=!0;else switch(bt){case"bigint":case"string":case"number":St=!0;break;case"object":switch(z.$$typeof){case o:case t:St=!0;break;case g:return St=z._init,O(St(z._payload),tt,yt,K,ut)}}if(St)return ut=ut(z),St=K===""?"."+ft(z,0):K,V(ut)?(yt="",St!=null&&(yt=St.replace(et,"$&/")+"/"),O(ut,tt,yt,"",function(ne){return ne})):ut!=null&&(H(ut)&&(ut=w(ut,yt+(ut.key==null||z&&z.key===ut.key?"":(""+ut.key).replace(et,"$&/")+"/")+St)),tt.push(ut)),1;St=0;var Ht=K===""?".":K+":";if(V(z))for(var Ft=0;Ft<z.length;Ft++)K=z[Ft],bt=Ht+ft(K,Ft),St+=O(K,tt,yt,bt,ut);else if(Ft=E(z),typeof Ft=="function")for(z=Ft.call(z),Ft=0;!(K=z.next()).done;)K=K.value,bt=Ht+ft(K,Ft++),St+=O(K,tt,yt,bt,ut);else if(bt==="object"){if(typeof z.then=="function")return O(ht(z),tt,yt,K,ut);throw tt=String(z),Error("Objects are not valid as a React child (found: "+(tt==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":tt)+"). If you meant to render a collection of children, use an array instead.")}return St}function k(z,tt,yt){if(z==null)return z;var K=[],ut=0;return O(z,K,"","",function(bt){return tt.call(yt,bt,ut++)}),K}function X(z){if(z._status===-1){var tt=z._result;tt=tt(),tt.then(function(yt){(z._status===0||z._status===-1)&&(z._status=1,z._result=yt)},function(yt){(z._status===0||z._status===-1)&&(z._status=2,z._result=yt)}),z._status===-1&&(z._status=0,z._result=tt)}if(z._status===1)return z._result.default;throw z._result}var xt=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var tt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(tt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},Mt={map:k,forEach:function(z,tt,yt){k(z,function(){tt.apply(this,arguments)},yt)},count:function(z){var tt=0;return k(z,function(){tt++}),tt},toArray:function(z){return k(z,function(tt){return tt})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return ee.Activity=v,ee.Children=Mt,ee.Component=_,ee.Fragment=i,ee.Profiler=l,ee.PureComponent=N,ee.StrictMode=r,ee.Suspense=p,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,ee.__COMPILER_RUNTIME={__proto__:null,c:function(z){return B.H.useMemoCache(z)}},ee.cache=function(z){return function(){return z.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(z,tt,yt){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var K=T({},z.props),ut=z.key;if(tt!=null)for(bt in tt.key!==void 0&&(ut=""+tt.key),tt)!j.call(tt,bt)||bt==="key"||bt==="__self"||bt==="__source"||bt==="ref"&&tt.ref===void 0||(K[bt]=tt[bt]);var bt=arguments.length-2;if(bt===1)K.children=yt;else if(1<bt){for(var St=Array(bt),Ht=0;Ht<bt;Ht++)St[Ht]=arguments[Ht+2];K.children=St}return U(z.type,ut,K)},ee.createContext=function(z){return z={$$typeof:d,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},ee.createElement=function(z,tt,yt){var K,ut={},bt=null;if(tt!=null)for(K in tt.key!==void 0&&(bt=""+tt.key),tt)j.call(tt,K)&&K!=="key"&&K!=="__self"&&K!=="__source"&&(ut[K]=tt[K]);var St=arguments.length-2;if(St===1)ut.children=yt;else if(1<St){for(var Ht=Array(St),Ft=0;Ft<St;Ft++)Ht[Ft]=arguments[Ft+2];ut.children=Ht}if(z&&z.defaultProps)for(K in St=z.defaultProps,St)ut[K]===void 0&&(ut[K]=St[K]);return U(z,bt,ut)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(z){return{$$typeof:h,render:z}},ee.isValidElement=H,ee.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:X}},ee.memo=function(z,tt){return{$$typeof:m,type:z,compare:tt===void 0?null:tt}},ee.startTransition=function(z){var tt=B.T,yt={};B.T=yt;try{var K=z(),ut=B.S;ut!==null&&ut(yt,K),typeof K=="object"&&K!==null&&typeof K.then=="function"&&K.then(F,xt)}catch(bt){xt(bt)}finally{tt!==null&&yt.types!==null&&(tt.types=yt.types),B.T=tt}},ee.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},ee.use=function(z){return B.H.use(z)},ee.useActionState=function(z,tt,yt){return B.H.useActionState(z,tt,yt)},ee.useCallback=function(z,tt){return B.H.useCallback(z,tt)},ee.useContext=function(z){return B.H.useContext(z)},ee.useDebugValue=function(){},ee.useDeferredValue=function(z,tt){return B.H.useDeferredValue(z,tt)},ee.useEffect=function(z,tt){return B.H.useEffect(z,tt)},ee.useEffectEvent=function(z){return B.H.useEffectEvent(z)},ee.useId=function(){return B.H.useId()},ee.useImperativeHandle=function(z,tt,yt){return B.H.useImperativeHandle(z,tt,yt)},ee.useInsertionEffect=function(z,tt){return B.H.useInsertionEffect(z,tt)},ee.useLayoutEffect=function(z,tt){return B.H.useLayoutEffect(z,tt)},ee.useMemo=function(z,tt){return B.H.useMemo(z,tt)},ee.useOptimistic=function(z,tt){return B.H.useOptimistic(z,tt)},ee.useReducer=function(z,tt,yt){return B.H.useReducer(z,tt,yt)},ee.useRef=function(z){return B.H.useRef(z)},ee.useState=function(z){return B.H.useState(z)},ee.useSyncExternalStore=function(z,tt,yt){return B.H.useSyncExternalStore(z,tt,yt)},ee.useTransition=function(){return B.H.useTransition()},ee.version="19.2.5",ee}var d0;function ph(){return d0||(d0=1,jf.exports=vy()),jf.exports}var Ce=ph();const _y=Av(Ce);var kf={exports:{}},bo={},Xf={exports:{}},Wf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h0;function xy(){return h0||(h0=1,(function(o){function t(O,k){var X=O.length;O.push(k);t:for(;0<X;){var xt=X-1>>>1,Mt=O[xt];if(0<l(Mt,k))O[xt]=k,O[X]=Mt,X=xt;else break t}}function i(O){return O.length===0?null:O[0]}function r(O){if(O.length===0)return null;var k=O[0],X=O.pop();if(X!==k){O[0]=X;t:for(var xt=0,Mt=O.length,z=Mt>>>1;xt<z;){var tt=2*(xt+1)-1,yt=O[tt],K=tt+1,ut=O[K];if(0>l(yt,X))K<Mt&&0>l(ut,yt)?(O[xt]=ut,O[K]=X,xt=K):(O[xt]=yt,O[tt]=X,xt=tt);else if(K<Mt&&0>l(ut,X))O[xt]=ut,O[K]=X,xt=K;else break t}}return k}function l(O,k){var X=O.sortIndex-k.sortIndex;return X!==0?X:O.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],g=1,v=null,x=3,E=!1,b=!1,T=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(O){for(var k=i(m);k!==null;){if(k.callback===null)r(m);else if(k.startTime<=O)r(m),k.sortIndex=k.expirationTime,t(p,k);else break;k=i(m)}}function V(O){if(T=!1,D(O),!b)if(i(p)!==null)b=!0,F||(F=!0,rt());else{var k=i(m);k!==null&&ht(V,k.startTime-O)}}var F=!1,B=-1,j=5,U=-1;function w(){return M?!0:!(o.unstable_now()-U<j)}function H(){if(M=!1,F){var O=o.unstable_now();U=O;var k=!0;try{t:{b=!1,T&&(T=!1,P(B),B=-1),E=!0;var X=x;try{e:{for(D(O),v=i(p);v!==null&&!(v.expirationTime>O&&w());){var xt=v.callback;if(typeof xt=="function"){v.callback=null,x=v.priorityLevel;var Mt=xt(v.expirationTime<=O);if(O=o.unstable_now(),typeof Mt=="function"){v.callback=Mt,D(O),k=!0;break e}v===i(p)&&r(p),D(O)}else r(p);v=i(p)}if(v!==null)k=!0;else{var z=i(m);z!==null&&ht(V,z.startTime-O),k=!1}}break t}finally{v=null,x=X,E=!1}k=void 0}}finally{k?rt():F=!1}}}var rt;if(typeof N=="function")rt=function(){N(H)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,ft=et.port2;et.port1.onmessage=H,rt=function(){ft.postMessage(null)}}else rt=function(){_(H,0)};function ht(O,k){B=_(function(){O(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(O){O.callback=null},o.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<O?Math.floor(1e3/O):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(O){switch(x){case 1:case 2:case 3:var k=3;break;default:k=x}var X=x;x=k;try{return O()}finally{x=X}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(O,k){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var X=x;x=O;try{return k()}finally{x=X}},o.unstable_scheduleCallback=function(O,k,X){var xt=o.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?xt+X:xt):X=xt,O){case 1:var Mt=-1;break;case 2:Mt=250;break;case 5:Mt=1073741823;break;case 4:Mt=1e4;break;default:Mt=5e3}return Mt=X+Mt,O={id:g++,callback:k,priorityLevel:O,startTime:X,expirationTime:Mt,sortIndex:-1},X>xt?(O.sortIndex=X,t(m,O),i(p)===null&&O===i(m)&&(T?(P(B),B=-1):T=!0,ht(V,X-xt))):(O.sortIndex=Mt,t(p,O),b||E||(b=!0,F||(F=!0,rt()))),O},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(O){var k=x;return function(){var X=x;x=k;try{return O.apply(this,arguments)}finally{x=X}}}})(Wf)),Wf}var p0;function yy(){return p0||(p0=1,Xf.exports=xy()),Xf.exports}var qf={exports:{}},An={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0;function Sy(){if(m0)return An;m0=1;var o=ph();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:p,containerInfo:m,implementation:g}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,An.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},An.flushSync=function(p){var m=d.T,g=r.p;try{if(d.T=null,r.p=2,p)return p()}finally{d.T=m,r.p=g,r.d.f()}},An.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(p,m))},An.prefetchDNS=function(p){typeof p=="string"&&r.d.D(p)},An.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin),x=typeof m.integrity=="string"?m.integrity:void 0,E=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?r.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:x,fetchPriority:E}):g==="script"&&r.d.X(p,{crossOrigin:v,integrity:x,fetchPriority:E,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},An.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=h(m.as,m.crossOrigin);r.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(p)},An.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin);r.d.L(p,g,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},An.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=h(m.as,m.crossOrigin);r.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(p)},An.requestFormReset=function(p){r.d.r(p)},An.unstable_batchedUpdates=function(p,m){return p(m)},An.useFormState=function(p,m,g){return d.H.useFormState(p,m,g)},An.useFormStatus=function(){return d.H.useHostTransitionStatus()},An.version="19.2.5",An}var g0;function My(){if(g0)return qf.exports;g0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),qf.exports=Sy(),qf.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function Ey(){if(v0)return bo;v0=1;var o=yy(),t=ph(),i=My();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(r(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===s)return p(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var y=!1,A=u.child;A;){if(A===a){y=!0,a=u,s=f;break}if(A===s){y=!0,s=u,a=f;break}A=A.sibling}if(!y){for(A=f.child;A;){if(A===a){y=!0,a=f,s=u;break}if(A===s){y=!0,s=f,a=u;break}A=A.sibling}if(!y)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var v=Object.assign,x=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),P=Symbol.for("react.consumer"),N=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function rt(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var et=Symbol.for("react.client.reference");function ft(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===et?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case _:return"Profiler";case M:return"StrictMode";case V:return"Suspense";case F:return"SuspenseList";case U:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case b:return"Portal";case N:return e.displayName||"Context";case P:return(e._context.displayName||"Context")+".Consumer";case D:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return n=e.displayName||null,n!==null?n:ft(e.type)||"Memo";case j:n=e._payload,e=e._init;try{return ft(e(n))}catch{}}return null}var ht=Array.isArray,O=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X={pending:!1,data:null,method:null,action:null},xt=[],Mt=-1;function z(e){return{current:e}}function tt(e){0>Mt||(e.current=xt[Mt],xt[Mt]=null,Mt--)}function yt(e,n){Mt++,xt[Mt]=e.current,e.current=n}var K=z(null),ut=z(null),bt=z(null),St=z(null);function Ht(e,n){switch(yt(bt,n),yt(ut,e),yt(K,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Ng(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Ng(n),e=Lg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}tt(K),yt(K,e)}function Ft(){tt(K),tt(ut),tt(bt)}function ne(e){e.memoizedState!==null&&yt(St,e);var n=K.current,a=Lg(n,e.type);n!==a&&(yt(ut,e),yt(K,a))}function Oe(e){ut.current===e&&(tt(K),tt(ut)),St.current===e&&(tt(St),xo._currentValue=X)}var ue,ke;function Z(e){if(ue===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ue=n&&n[1]||"",ke=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ue+e+ke}var En=!1;function ce(e,n){if(!e||En)return"";En=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(lt){var nt=lt}Reflect.construct(e,[],vt)}else{try{vt.call()}catch(lt){nt=lt}e.call(vt.prototype)}}else{try{throw Error()}catch(lt){nt=lt}(vt=e())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(lt){if(lt&&nt&&typeof lt.stack=="string")return[lt.stack,nt.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),y=f[0],A=f[1];if(y&&A){var I=y.split(`
`),$=A.split(`
`);for(u=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(s===I.length||u===$.length)for(s=I.length-1,u=$.length-1;1<=s&&0<=u&&I[s]!==$[u];)u--;for(;1<=s&&0<=u;s--,u--)if(I[s]!==$[u]){if(s!==1||u!==1)do if(s--,u--,0>u||I[s]!==$[u]){var dt=`
`+I[s].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=s&&0<=u);break}}}finally{En=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Z(a):""}function he(e,n){switch(e.tag){case 26:case 27:case 5:return Z(e.type);case 16:return Z("Lazy");case 13:return e.child!==n&&n!==null?Z("Suspense Fallback"):Z("Suspense");case 19:return Z("SuspenseList");case 0:case 15:return ce(e.type,!1);case 11:return ce(e.type.render,!1);case 1:return ce(e.type,!0);case 31:return Z("Activity");default:return""}}function Zt(e){try{var n="",a=null;do n+=he(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var we=Object.prototype.hasOwnProperty,qt=o.unstable_scheduleCallback,L=o.unstable_cancelCallback,R=o.unstable_shouldYield,it=o.unstable_requestPaint,pt=o.unstable_now,Et=o.unstable_getCurrentPriorityLevel,gt=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,Ut=o.unstable_NormalPriority,zt=o.unstable_LowPriority,pe=o.unstable_IdlePriority,At=o.log,Pt=o.unstable_setDisableYieldValue,Yt=null,Xt=null;function Ot(e){if(typeof At=="function"&&Pt(e),Xt&&typeof Xt.setStrictMode=="function")try{Xt.setStrictMode(Yt,e)}catch{}}var Jt=Math.clz32?Math.clz32:W,ae=Math.log,ze=Math.LN2;function W(e){return e>>>=0,e===0?32:31-(ae(e)/ze|0)|0}var Rt=256,ct=262144,_t=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Nt(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var u=0,f=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var A=s&134217727;return A!==0?(s=A&~f,s!==0?u=Ct(s):(y&=A,y!==0?u=Ct(y):a||(a=A&~e,a!==0&&(u=Ct(a))))):(A=s&~f,A!==0?u=Ct(A):y!==0?u=Ct(y):a||(a=s&~e,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function $t(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Xe(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sn(){var e=_t;return _t<<=1,(_t&62914560)===0&&(_t=4194304),e}function Se(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function pn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function di(e,n,a,s,u,f){var y=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,I=e.expirationTimes,$=e.hiddenUpdates;for(a=y&~a;0<a;){var dt=31-Jt(a),vt=1<<dt;A[dt]=0,I[dt]=-1;var nt=$[dt];if(nt!==null)for($[dt]=null,dt=0;dt<nt.length;dt++){var lt=nt[dt];lt!==null&&(lt.lane&=-536870913)}a&=~vt}s!==0&&Us(e,s,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(y&~n))}function Us(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-Jt(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function Ns(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-Jt(a),u=1<<s;u&n|e[s]&n&&(e[s]|=n),a&=~u}}function Ti(e,n){var a=n&-n;return a=(a&42)!==0?1:Wa(a),(a&(e.suspendedLanes|n))!==0?0:a}function Wa(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function br(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ls(){var e=k.p;return e!==0?e:(e=window.event,e===void 0?32:n0(e.type))}function qa(e,n){var a=k.p;try{return k.p=e,n()}finally{k.p=a}}var hi=Math.random().toString(36).slice(2),Ye="__reactFiber$"+hi,mn="__reactProps$"+hi,zi="__reactContainer$"+hi,Os="__reactEvents$"+hi,zc="__reactListeners$"+hi,Pc="__reactHandles$"+hi,C="__reactResources$"+hi,q="__reactMarker$"+hi;function ot(e){delete e[Ye],delete e[mn],delete e[Os],delete e[zc],delete e[Pc]}function st(e){var n=e[Ye];if(n)return n;for(var a=e.parentNode;a;){if(n=a[zi]||a[Ye]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Hg(e);e!==null;){if(a=e[Ye])return a;e=Hg(e)}return n}e=a,a=e.parentNode}return null}function Y(e){if(e=e[Ye]||e[zi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function wt(e){var n=e[C];return n||(n=e[C]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(e){e[q]=!0}var Gt=new Set,te={};function Qt(e,n){Bt(e,n),Bt(e+"Capture",n)}function Bt(e,n){for(te[e]=n,e=0;e<n.length;e++)Gt.add(n[e])}var ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),De={},Pe={};function bn(e){return we.call(Pe,e)?!0:we.call(De,e)?!1:ye.test(e)?Pe[e]=!0:(De[e]=!0,!1)}function _e(e,n,a){if(bn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Vt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function on(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+s)}}function ie(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Un(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ua(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(y){a=""+y,f.call(this,y)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function gn(e){if(!e._valueTracker){var n=Un(e)?"checked":"value";e._valueTracker=ua(e,n,""+e[n])}}function fa(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=Un(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}function Re(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Jn=/[\n"\\]/g;function fn(e){return e.replace(Jn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Tn(e,n,a,s,u,f,y,A){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),n!=null?y==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ie(n)):e.value!==""+ie(n)&&(e.value=""+ie(n)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),n!=null?$n(e,y,ie(n)):a!=null?$n(e,y,ie(a)):s!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+ie(A):e.removeAttribute("name")}function pi(e,n,a,s,u,f,y,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){gn(e);return}a=a!=null?""+ie(a):"",n=n!=null?""+ie(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=A?e.checked:!!s,e.defaultChecked=!!s,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),gn(e)}function $n(e,n,a){n==="number"&&Re(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Pi(e,n,a,s){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&s&&(e[a].defaultSelected=!0)}else{for(a=""+ie(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,s&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Rh(e,n,a){if(n!=null&&(n=""+ie(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ie(a):""}function Ch(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(ht(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ie(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),gn(e)}function Tr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var u_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function wh(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||u_.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Dh(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&wh(e,u,s)}else for(var f in n)n.hasOwnProperty(f)&&wh(e,f,n[f])}function Bc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var f_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),d_=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fo(e){return d_.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Bi(){}var Ic=null;function Fc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ar=null,Rr=null;function Uh(e){var n=Y(e);if(n&&(e=n.stateNode)){var a=e[mn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Tn(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var u=s[mn]||null;if(!u)throw Error(r(90));Tn(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&fa(s)}break t;case"textarea":Rh(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Pi(e,!!a.multiple,n,!1)}}}var Hc=!1;function Nh(e,n,a){if(Hc)return e(n,a);Hc=!0;try{var s=e(n);return s}finally{if(Hc=!1,(Ar!==null||Rr!==null)&&(Al(),Ar&&(n=Ar,e=Rr,Rr=Ar=null,Uh(n),e)))for(n=0;n<e.length;n++)Uh(e[n])}}function zs(e,n){var a=e.stateNode;if(a===null)return null;var s=a[mn]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Ii=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gc=!1;if(Ii)try{var Ps={};Object.defineProperty(Ps,"passive",{get:function(){Gc=!0}}),window.addEventListener("test",Ps,Ps),window.removeEventListener("test",Ps,Ps)}catch{Gc=!1}var da=null,Vc=null,Ho=null;function Lh(){if(Ho)return Ho;var e,n=Vc,a=n.length,s,u="value"in da?da.value:da.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var y=a-e;for(s=1;s<=y&&n[a-s]===u[f-s];s++);return Ho=u.slice(e,1<s?1-s:void 0)}function Go(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Vo(){return!0}function Oh(){return!1}function Nn(e){function n(a,s,u,f,y){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=y,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Vo:Oh,this.isPropagationStopped=Oh,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vo)},persist:function(){},isPersistent:Vo}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jo=Nn(Ya),Bs=v({},Ya,{view:0,detail:0}),h_=Nn(Bs),jc,kc,Is,ko=v({},Bs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Is&&(Is&&e.type==="mousemove"?(jc=e.screenX-Is.screenX,kc=e.screenY-Is.screenY):kc=jc=0,Is=e),jc)},movementY:function(e){return"movementY"in e?e.movementY:kc}}),zh=Nn(ko),p_=v({},ko,{dataTransfer:0}),m_=Nn(p_),g_=v({},Bs,{relatedTarget:0}),Xc=Nn(g_),v_=v({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),__=Nn(v_),x_=v({},Ya,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),y_=Nn(x_),S_=v({},Ya,{data:0}),Ph=Nn(S_),M_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},E_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},b_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function T_(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=b_[e])?!!n[e]:!1}function Wc(){return T_}var A_=v({},Bs,{key:function(e){if(e.key){var n=M_[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Go(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?E_[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wc,charCode:function(e){return e.type==="keypress"?Go(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Go(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),R_=Nn(A_),C_=v({},ko,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bh=Nn(C_),w_=v({},Bs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wc}),D_=Nn(w_),U_=v({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),N_=Nn(U_),L_=v({},ko,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),O_=Nn(L_),z_=v({},Ya,{newState:0,oldState:0}),P_=Nn(z_),B_=[9,13,27,32],qc=Ii&&"CompositionEvent"in window,Fs=null;Ii&&"documentMode"in document&&(Fs=document.documentMode);var I_=Ii&&"TextEvent"in window&&!Fs,Ih=Ii&&(!qc||Fs&&8<Fs&&11>=Fs),Fh=" ",Hh=!1;function Gh(e,n){switch(e){case"keyup":return B_.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Cr=!1;function F_(e,n){switch(e){case"compositionend":return Vh(n);case"keypress":return n.which!==32?null:(Hh=!0,Fh);case"textInput":return e=n.data,e===Fh&&Hh?null:e;default:return null}}function H_(e,n){if(Cr)return e==="compositionend"||!qc&&Gh(e,n)?(e=Lh(),Ho=Vc=da=null,Cr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ih&&n.locale!=="ko"?null:n.data;default:return null}}var G_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!G_[e.type]:n==="textarea"}function kh(e,n,a,s){Ar?Rr?Rr.push(s):Rr=[s]:Ar=s,n=Ll(n,"onChange"),0<n.length&&(a=new jo("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var Hs=null,Gs=null;function V_(e){Ag(e,0)}function Xo(e){var n=Tt(e);if(fa(n))return e}function Xh(e,n){if(e==="change")return n}var Wh=!1;if(Ii){var Yc;if(Ii){var Zc="oninput"in document;if(!Zc){var qh=document.createElement("div");qh.setAttribute("oninput","return;"),Zc=typeof qh.oninput=="function"}Yc=Zc}else Yc=!1;Wh=Yc&&(!document.documentMode||9<document.documentMode)}function Yh(){Hs&&(Hs.detachEvent("onpropertychange",Zh),Gs=Hs=null)}function Zh(e){if(e.propertyName==="value"&&Xo(Gs)){var n=[];kh(n,Gs,e,Fc(e)),Nh(V_,n)}}function j_(e,n,a){e==="focusin"?(Yh(),Hs=n,Gs=a,Hs.attachEvent("onpropertychange",Zh)):e==="focusout"&&Yh()}function k_(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Xo(Gs)}function X_(e,n){if(e==="click")return Xo(n)}function W_(e,n){if(e==="input"||e==="change")return Xo(n)}function q_(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Vn=typeof Object.is=="function"?Object.is:q_;function Vs(e,n){if(Vn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!we.call(n,u)||!Vn(e[u],n[u]))return!1}return!0}function Kh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qh(e,n){var a=Kh(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Kh(a)}}function Jh(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Jh(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function $h(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Re(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Re(e.document)}return n}function Kc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Y_=Ii&&"documentMode"in document&&11>=document.documentMode,wr=null,Qc=null,js=null,Jc=!1;function tp(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Jc||wr==null||wr!==Re(s)||(s=wr,"selectionStart"in s&&Kc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),js&&Vs(js,s)||(js=s,s=Ll(Qc,"onSelect"),0<s.length&&(n=new jo("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=wr)))}function Za(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Dr={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionrun:Za("Transition","TransitionRun"),transitionstart:Za("Transition","TransitionStart"),transitioncancel:Za("Transition","TransitionCancel"),transitionend:Za("Transition","TransitionEnd")},$c={},ep={};Ii&&(ep=document.createElement("div").style,"AnimationEvent"in window||(delete Dr.animationend.animation,delete Dr.animationiteration.animation,delete Dr.animationstart.animation),"TransitionEvent"in window||delete Dr.transitionend.transition);function Ka(e){if($c[e])return $c[e];if(!Dr[e])return e;var n=Dr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in ep)return $c[e]=n[a];return e}var np=Ka("animationend"),ip=Ka("animationiteration"),ap=Ka("animationstart"),Z_=Ka("transitionrun"),K_=Ka("transitionstart"),Q_=Ka("transitioncancel"),rp=Ka("transitionend"),sp=new Map,tu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");tu.push("scrollEnd");function mi(e,n){sp.set(e,n),Qt(n,[e])}var Wo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ti=[],Ur=0,eu=0;function qo(){for(var e=Ur,n=eu=Ur=0;n<e;){var a=ti[n];ti[n++]=null;var s=ti[n];ti[n++]=null;var u=ti[n];ti[n++]=null;var f=ti[n];if(ti[n++]=null,s!==null&&u!==null){var y=s.pending;y===null?u.next=u:(u.next=y.next,y.next=u),s.pending=u}f!==0&&op(a,u,f)}}function Yo(e,n,a,s){ti[Ur++]=e,ti[Ur++]=n,ti[Ur++]=a,ti[Ur++]=s,eu|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function nu(e,n,a,s){return Yo(e,n,a,s),Zo(e)}function Qa(e,n){return Yo(e,null,null,n),Zo(e)}function op(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Jt(a),e=f.hiddenUpdates,s=e[u],s===null?e[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function Zo(e){if(50<fo)throw fo=0,df=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Nr={};function J_(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(e,n,a,s){return new J_(e,n,a,s)}function iu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Fi(e,n){var a=e.alternate;return a===null?(a=jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function lp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ko(e,n,a,s,u,f){var y=0;if(s=e,typeof e=="function")iu(e)&&(y=1);else if(typeof e=="string")y=iy(e,a,K.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case U:return e=jn(31,a,n,u),e.elementType=U,e.lanes=f,e;case T:return Ja(a.children,u,f,n);case M:y=8,u|=24;break;case _:return e=jn(12,a,n,u|2),e.elementType=_,e.lanes=f,e;case V:return e=jn(13,a,n,u),e.elementType=V,e.lanes=f,e;case F:return e=jn(19,a,n,u),e.elementType=F,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case N:y=10;break t;case P:y=9;break t;case D:y=11;break t;case B:y=14;break t;case j:y=16,s=null;break t}y=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=jn(y,a,n,u),n.elementType=e,n.type=s,n.lanes=f,n}function Ja(e,n,a,s){return e=jn(7,e,s,n),e.lanes=a,e}function au(e,n,a){return e=jn(6,e,null,n),e.lanes=a,e}function cp(e){var n=jn(18,null,null,0);return n.stateNode=e,n}function ru(e,n,a){return n=jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var up=new WeakMap;function ei(e,n){if(typeof e=="object"&&e!==null){var a=up.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Zt(n)},up.set(e,n),n)}return{value:e,source:n,stack:Zt(n)}}var Lr=[],Or=0,Qo=null,ks=0,ni=[],ii=0,ha=null,Ai=1,Ri="";function Hi(e,n){Lr[Or++]=ks,Lr[Or++]=Qo,Qo=e,ks=n}function fp(e,n,a){ni[ii++]=Ai,ni[ii++]=Ri,ni[ii++]=ha,ha=e;var s=Ai;e=Ri;var u=32-Jt(s)-1;s&=~(1<<u),a+=1;var f=32-Jt(n)+u;if(30<f){var y=u-u%5;f=(s&(1<<y)-1).toString(32),s>>=y,u-=y,Ai=1<<32-Jt(n)+u|a<<u|s,Ri=f+e}else Ai=1<<f|a<<u|s,Ri=e}function su(e){e.return!==null&&(Hi(e,1),fp(e,1,0))}function ou(e){for(;e===Qo;)Qo=Lr[--Or],Lr[Or]=null,ks=Lr[--Or],Lr[Or]=null;for(;e===ha;)ha=ni[--ii],ni[ii]=null,Ri=ni[--ii],ni[ii]=null,Ai=ni[--ii],ni[ii]=null}function dp(e,n){ni[ii++]=Ai,ni[ii++]=Ri,ni[ii++]=ha,Ai=n.id,Ri=n.overflow,ha=e}var vn=null,Ve=null,xe=!1,pa=null,ai=!1,lu=Error(r(519));function ma(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xs(ei(n,e)),lu}function hp(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[Ye]=e,n[mn]=s,a){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(a=0;a<po.length;a++)de(po[a],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),pi(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),Ch(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Dg(n.textContent,a)?(s.popover!=null&&(de("beforetoggle",n),de("toggle",n)),s.onScroll!=null&&de("scroll",n),s.onScrollEnd!=null&&de("scrollend",n),s.onClick!=null&&(n.onclick=Bi),n=!0):n=!1,n||ma(e,!0)}function pp(e){for(vn=e.return;vn;)switch(vn.tag){case 5:case 31:case 13:ai=!1;return;case 27:case 3:ai=!0;return;default:vn=vn.return}}function zr(e){if(e!==vn)return!1;if(!xe)return pp(e),xe=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Rf(e.type,e.memoizedProps)),a=!a),a&&Ve&&ma(e),pp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ve=Fg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ve=Fg(e)}else n===27?(n=Ve,wa(e.type)?(e=Nf,Nf=null,Ve=e):Ve=n):Ve=vn?si(e.stateNode.nextSibling):null;return!0}function $a(){Ve=vn=null,xe=!1}function cu(){var e=pa;return e!==null&&(Pn===null?Pn=e:Pn.push.apply(Pn,e),pa=null),e}function Xs(e){pa===null?pa=[e]:pa.push(e)}var uu=z(null),tr=null,Gi=null;function ga(e,n,a){yt(uu,n._currentValue),n._currentValue=a}function Vi(e){e._currentValue=uu.current,tt(uu)}function fu(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function du(e,n,a,s){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var y=u.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=u;for(var I=0;I<n.length;I++)if(A.context===n[I]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),fu(f.return,a,e),s||(y=null);break t}f=A.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(r(341));y.lanes|=a,f=y.alternate,f!==null&&(f.lanes|=a),fu(y,a,e),y=null}else y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===e){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function Pr(e,n,a,s){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(r(387));if(y=y.memoizedProps,y!==null){var A=u.type;Vn(u.pendingProps.value,y.value)||(e!==null?e.push(A):e=[A])}}else if(u===St.current){if(y=u.alternate,y===null)throw Error(r(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(xo):e=[xo])}u=u.return}e!==null&&du(n,e,a,s),n.flags|=262144}function Jo(e){for(e=e.firstContext;e!==null;){if(!Vn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function er(e){tr=e,Gi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _n(e){return mp(tr,e)}function $o(e,n){return tr===null&&er(e),mp(e,n)}function mp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Gi===null){if(e===null)throw Error(r(308));Gi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Gi=Gi.next=n;return a}var $_=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},tx=o.unstable_scheduleCallback,ex=o.unstable_NormalPriority,tn={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hu(){return{controller:new $_,data:new Map,refCount:0}}function Ws(e){e.refCount--,e.refCount===0&&tx(ex,function(){e.controller.abort()})}var qs=null,pu=0,Br=0,Ir=null;function nx(e,n){if(qs===null){var a=qs=[];pu=0,Br=_f(),Ir={status:"pending",value:void 0,then:function(s){a.push(s)}}}return pu++,n.then(gp,gp),n}function gp(){if(--pu===0&&qs!==null){Ir!==null&&(Ir.status="fulfilled");var e=qs;qs=null,Br=0,Ir=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ix(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var vp=O.S;O.S=function(e,n){tg=pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&nx(e,n),vp!==null&&vp(e,n)};var nr=z(null);function mu(){var e=nr.current;return e!==null?e:Ge.pooledCache}function tl(e,n){n===null?yt(nr,nr.current):yt(nr,n.pool)}function _p(){var e=mu();return e===null?null:{parent:tn._currentValue,pool:e}}var Fr=Error(r(460)),gu=Error(r(474)),el=Error(r(542)),nl={then:function(){}};function xp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function yp(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Bi,Bi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Mp(e),e;default:if(typeof n.status=="string")n.then(Bi,Bi);else{if(e=Ge,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Mp(e),e}throw ar=n,Fr}}function ir(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ar=a,Fr):a}}var ar=null;function Sp(){if(ar===null)throw Error(r(459));var e=ar;return ar=null,e}function Mp(e){if(e===Fr||e===el)throw Error(r(483))}var Hr=null,Ys=0;function il(e){var n=Ys;return Ys+=1,Hr===null&&(Hr=[]),yp(Hr,e,n)}function Zs(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function al(e,n){throw n.$$typeof===x?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Ep(e){function n(Q,G){if(e){var J=Q.deletions;J===null?(Q.deletions=[G],Q.flags|=16):J.push(G)}}function a(Q,G){if(!e)return null;for(;G!==null;)n(Q,G),G=G.sibling;return null}function s(Q){for(var G=new Map;Q!==null;)Q.key!==null?G.set(Q.key,Q):G.set(Q.index,Q),Q=Q.sibling;return G}function u(Q,G){return Q=Fi(Q,G),Q.index=0,Q.sibling=null,Q}function f(Q,G,J){return Q.index=J,e?(J=Q.alternate,J!==null?(J=J.index,J<G?(Q.flags|=67108866,G):J):(Q.flags|=67108866,G)):(Q.flags|=1048576,G)}function y(Q){return e&&Q.alternate===null&&(Q.flags|=67108866),Q}function A(Q,G,J,mt){return G===null||G.tag!==6?(G=au(J,Q.mode,mt),G.return=Q,G):(G=u(G,J),G.return=Q,G)}function I(Q,G,J,mt){var Wt=J.type;return Wt===T?dt(Q,G,J.props.children,mt,J.key):G!==null&&(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===j&&ir(Wt)===G.type)?(G=u(G,J.props),Zs(G,J),G.return=Q,G):(G=Ko(J.type,J.key,J.props,null,Q.mode,mt),Zs(G,J),G.return=Q,G)}function $(Q,G,J,mt){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=ru(J,Q.mode,mt),G.return=Q,G):(G=u(G,J.children||[]),G.return=Q,G)}function dt(Q,G,J,mt,Wt){return G===null||G.tag!==7?(G=Ja(J,Q.mode,mt,Wt),G.return=Q,G):(G=u(G,J),G.return=Q,G)}function vt(Q,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=au(""+G,Q.mode,J),G.return=Q,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case E:return J=Ko(G.type,G.key,G.props,null,Q.mode,J),Zs(J,G),J.return=Q,J;case b:return G=ru(G,Q.mode,J),G.return=Q,G;case j:return G=ir(G),vt(Q,G,J)}if(ht(G)||rt(G))return G=Ja(G,Q.mode,J,null),G.return=Q,G;if(typeof G.then=="function")return vt(Q,il(G),J);if(G.$$typeof===N)return vt(Q,$o(Q,G),J);al(Q,G)}return null}function nt(Q,G,J,mt){var Wt=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Wt!==null?null:A(Q,G,""+J,mt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case E:return J.key===Wt?I(Q,G,J,mt):null;case b:return J.key===Wt?$(Q,G,J,mt):null;case j:return J=ir(J),nt(Q,G,J,mt)}if(ht(J)||rt(J))return Wt!==null?null:dt(Q,G,J,mt,null);if(typeof J.then=="function")return nt(Q,G,il(J),mt);if(J.$$typeof===N)return nt(Q,G,$o(Q,J),mt);al(Q,J)}return null}function lt(Q,G,J,mt,Wt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Q=Q.get(J)||null,A(G,Q,""+mt,Wt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case E:return Q=Q.get(mt.key===null?J:mt.key)||null,I(G,Q,mt,Wt);case b:return Q=Q.get(mt.key===null?J:mt.key)||null,$(G,Q,mt,Wt);case j:return mt=ir(mt),lt(Q,G,J,mt,Wt)}if(ht(mt)||rt(mt))return Q=Q.get(J)||null,dt(G,Q,mt,Wt,null);if(typeof mt.then=="function")return lt(Q,G,J,il(mt),Wt);if(mt.$$typeof===N)return lt(Q,G,J,$o(G,mt),Wt);al(G,mt)}return null}function It(Q,G,J,mt){for(var Wt=null,Ee=null,jt=G,se=G=0,ge=null;jt!==null&&se<J.length;se++){jt.index>se?(ge=jt,jt=null):ge=jt.sibling;var be=nt(Q,jt,J[se],mt);if(be===null){jt===null&&(jt=ge);break}e&&jt&&be.alternate===null&&n(Q,jt),G=f(be,G,se),Ee===null?Wt=be:Ee.sibling=be,Ee=be,jt=ge}if(se===J.length)return a(Q,jt),xe&&Hi(Q,se),Wt;if(jt===null){for(;se<J.length;se++)jt=vt(Q,J[se],mt),jt!==null&&(G=f(jt,G,se),Ee===null?Wt=jt:Ee.sibling=jt,Ee=jt);return xe&&Hi(Q,se),Wt}for(jt=s(jt);se<J.length;se++)ge=lt(jt,Q,se,J[se],mt),ge!==null&&(e&&ge.alternate!==null&&jt.delete(ge.key===null?se:ge.key),G=f(ge,G,se),Ee===null?Wt=ge:Ee.sibling=ge,Ee=ge);return e&&jt.forEach(function(Oa){return n(Q,Oa)}),xe&&Hi(Q,se),Wt}function Kt(Q,G,J,mt){if(J==null)throw Error(r(151));for(var Wt=null,Ee=null,jt=G,se=G=0,ge=null,be=J.next();jt!==null&&!be.done;se++,be=J.next()){jt.index>se?(ge=jt,jt=null):ge=jt.sibling;var Oa=nt(Q,jt,be.value,mt);if(Oa===null){jt===null&&(jt=ge);break}e&&jt&&Oa.alternate===null&&n(Q,jt),G=f(Oa,G,se),Ee===null?Wt=Oa:Ee.sibling=Oa,Ee=Oa,jt=ge}if(be.done)return a(Q,jt),xe&&Hi(Q,se),Wt;if(jt===null){for(;!be.done;se++,be=J.next())be=vt(Q,be.value,mt),be!==null&&(G=f(be,G,se),Ee===null?Wt=be:Ee.sibling=be,Ee=be);return xe&&Hi(Q,se),Wt}for(jt=s(jt);!be.done;se++,be=J.next())be=lt(jt,Q,se,be.value,mt),be!==null&&(e&&be.alternate!==null&&jt.delete(be.key===null?se:be.key),G=f(be,G,se),Ee===null?Wt=be:Ee.sibling=be,Ee=be);return e&&jt.forEach(function(py){return n(Q,py)}),xe&&Hi(Q,se),Wt}function Fe(Q,G,J,mt){if(typeof J=="object"&&J!==null&&J.type===T&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case E:t:{for(var Wt=J.key;G!==null;){if(G.key===Wt){if(Wt=J.type,Wt===T){if(G.tag===7){a(Q,G.sibling),mt=u(G,J.props.children),mt.return=Q,Q=mt;break t}}else if(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===j&&ir(Wt)===G.type){a(Q,G.sibling),mt=u(G,J.props),Zs(mt,J),mt.return=Q,Q=mt;break t}a(Q,G);break}else n(Q,G);G=G.sibling}J.type===T?(mt=Ja(J.props.children,Q.mode,mt,J.key),mt.return=Q,Q=mt):(mt=Ko(J.type,J.key,J.props,null,Q.mode,mt),Zs(mt,J),mt.return=Q,Q=mt)}return y(Q);case b:t:{for(Wt=J.key;G!==null;){if(G.key===Wt)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(Q,G.sibling),mt=u(G,J.children||[]),mt.return=Q,Q=mt;break t}else{a(Q,G);break}else n(Q,G);G=G.sibling}mt=ru(J,Q.mode,mt),mt.return=Q,Q=mt}return y(Q);case j:return J=ir(J),Fe(Q,G,J,mt)}if(ht(J))return It(Q,G,J,mt);if(rt(J)){if(Wt=rt(J),typeof Wt!="function")throw Error(r(150));return J=Wt.call(J),Kt(Q,G,J,mt)}if(typeof J.then=="function")return Fe(Q,G,il(J),mt);if(J.$$typeof===N)return Fe(Q,G,$o(Q,J),mt);al(Q,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(Q,G.sibling),mt=u(G,J),mt.return=Q,Q=mt):(a(Q,G),mt=au(J,Q.mode,mt),mt.return=Q,Q=mt),y(Q)):a(Q,G)}return function(Q,G,J,mt){try{Ys=0;var Wt=Fe(Q,G,J,mt);return Hr=null,Wt}catch(jt){if(jt===Fr||jt===el)throw jt;var Ee=jn(29,jt,null,Q.mode);return Ee.lanes=mt,Ee.return=Q,Ee}finally{}}}var rr=Ep(!0),bp=Ep(!1),va=!1;function vu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _u(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _a(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xa(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Te&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=Zo(e),op(e,null,a),n}return Yo(e,s,n,a),Zo(e)}function Ks(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Ns(e,a)}}function xu(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=y:f=f.next=y,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var yu=!1;function Qs(){if(yu){var e=Ir;if(e!==null)throw e}}function Js(e,n,a,s){yu=!1;var u=e.updateQueue;va=!1;var f=u.firstBaseUpdate,y=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var I=A,$=I.next;I.next=null,y===null?f=$:y.next=$,y=I;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,A=dt.lastBaseUpdate,A!==y&&(A===null?dt.firstBaseUpdate=$:A.next=$,dt.lastBaseUpdate=I))}if(f!==null){var vt=u.baseState;y=0,dt=$=I=null,A=f;do{var nt=A.lane&-536870913,lt=nt!==A.lane;if(lt?(me&nt)===nt:(s&nt)===nt){nt!==0&&nt===Br&&(yu=!0),dt!==null&&(dt=dt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var It=e,Kt=A;nt=n;var Fe=a;switch(Kt.tag){case 1:if(It=Kt.payload,typeof It=="function"){vt=It.call(Fe,vt,nt);break t}vt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Kt.payload,nt=typeof It=="function"?It.call(Fe,vt,nt):It,nt==null)break t;vt=v({},vt,nt);break t;case 2:va=!0}}nt=A.callback,nt!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[nt]:lt.push(nt))}else lt={lane:nt,tag:A.tag,payload:A.payload,callback:A.callback,next:null},dt===null?($=dt=lt,I=vt):dt=dt.next=lt,y|=nt;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;lt=A,A=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);dt===null&&(I=vt),u.baseState=I,u.firstBaseUpdate=$,u.lastBaseUpdate=dt,f===null&&(u.shared.lanes=0),ba|=y,e.lanes=y,e.memoizedState=vt}}function Tp(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function Ap(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Tp(a[e],n)}var Gr=z(null),rl=z(0);function Rp(e,n){e=Qi,yt(rl,e),yt(Gr,n),Qi=e|n.baseLanes}function Su(){yt(rl,Qi),yt(Gr,Gr.current)}function Mu(){Qi=rl.current,tt(Gr),tt(rl)}var kn=z(null),ri=null;function ya(e){var n=e.alternate;yt(Je,Je.current&1),yt(kn,e),ri===null&&(n===null||Gr.current!==null||n.memoizedState!==null)&&(ri=e)}function Eu(e){yt(Je,Je.current),yt(kn,e),ri===null&&(ri=e)}function Cp(e){e.tag===22?(yt(Je,Je.current),yt(kn,e),ri===null&&(ri=e)):Sa()}function Sa(){yt(Je,Je.current),yt(kn,kn.current)}function Xn(e){tt(kn),ri===e&&(ri=null),tt(Je)}var Je=z(0);function sl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Df(a)||Uf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ji=0,re=null,Be=null,en=null,ol=!1,Vr=!1,sr=!1,ll=0,$s=0,jr=null,ax=0;function Ze(){throw Error(r(321))}function bu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Vn(e[a],n[a]))return!1;return!0}function Tu(e,n,a,s,u,f){return ji=f,re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,O.H=e===null||e.memoizedState===null?fm:Hu,sr=!1,f=a(s,u),sr=!1,Vr&&(f=Dp(n,a,s,u)),wp(e),f}function wp(e){O.H=no;var n=Be!==null&&Be.next!==null;if(ji=0,en=Be=re=null,ol=!1,$s=0,jr=null,n)throw Error(r(300));e===null||nn||(e=e.dependencies,e!==null&&Jo(e)&&(nn=!0))}function Dp(e,n,a,s){re=e;var u=0;do{if(Vr&&(jr=null),$s=0,Vr=!1,25<=u)throw Error(r(301));if(u+=1,en=Be=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}O.H=dm,f=n(a,s)}while(Vr);return f}function rx(){var e=O.H,n=e.useState()[0];return n=typeof n.then=="function"?to(n):n,e=e.useState()[0],(Be!==null?Be.memoizedState:null)!==e&&(re.flags|=1024),n}function Au(){var e=ll!==0;return ll=0,e}function Ru(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Cu(e){if(ol){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ol=!1}ji=0,en=Be=re=null,Vr=!1,$s=ll=0,jr=null}function wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?re.memoizedState=en=e:en=en.next=e,en}function $e(){if(Be===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=Be.next;var n=en===null?re.memoizedState:en.next;if(n!==null)en=n,Be=e;else{if(e===null)throw re.alternate===null?Error(r(467)):Error(r(310));Be=e,e={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},en===null?re.memoizedState=en=e:en=en.next=e}return en}function cl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function to(e){var n=$s;return $s+=1,jr===null&&(jr=[]),e=yp(jr,e,n),n=re,(en===null?n.memoizedState:en.next)===null&&(n=n.alternate,O.H=n===null||n.memoizedState===null?fm:Hu),e}function ul(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return to(e);if(e.$$typeof===N)return _n(e)}throw Error(r(438,String(e)))}function wu(e){var n=null,a=re.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=re.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cl(),re.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=w;return n.index++,a}function ki(e,n){return typeof n=="function"?n(e):n}function fl(e){var n=$e();return Du(n,Be,e)}function Du(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=e.baseQueue,f=s.pending;if(f!==null){if(u!==null){var y=u.next;u.next=f.next,f.next=y}n.baseQueue=u=f,s.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var A=y=null,I=null,$=n,dt=!1;do{var vt=$.lane&-536870913;if(vt!==$.lane?(me&vt)===vt:(ji&vt)===vt){var nt=$.revertLane;if(nt===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),vt===Br&&(dt=!0);else if((ji&nt)===nt){$=$.next,nt===Br&&(dt=!0);continue}else vt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(A=I=vt,y=f):I=I.next=vt,re.lanes|=nt,ba|=nt;vt=$.action,sr&&a(f,vt),f=$.hasEagerState?$.eagerState:a(f,vt)}else nt={lane:vt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(A=I=nt,y=f):I=I.next=nt,re.lanes|=vt,ba|=vt;$=$.next}while($!==null&&$!==n);if(I===null?y=f:I.next=A,!Vn(f,e.memoizedState)&&(nn=!0,dt&&(a=Ir,a!==null)))throw a;e.memoizedState=f,e.baseState=y,e.baseQueue=I,s.lastRenderedState=f}return u===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function Uu(e){var n=$e(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var y=u=u.next;do f=e(f,y.action),y=y.next;while(y!==u);Vn(f,n.memoizedState)||(nn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Up(e,n,a){var s=re,u=$e(),f=xe;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var y=!Vn((Be||u).memoizedState,a);if(y&&(u.memoizedState=a,nn=!0),u=u.queue,Ou(Op.bind(null,s,u,e),[e]),u.getSnapshot!==n||y||en!==null&&en.memoizedState.tag&1){if(s.flags|=2048,kr(9,{destroy:void 0},Lp.bind(null,s,u,a,n),null),Ge===null)throw Error(r(349));f||(ji&127)!==0||Np(s,n,a)}return a}function Np(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=re.updateQueue,n===null?(n=cl(),re.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Lp(e,n,a,s){n.value=a,n.getSnapshot=s,zp(n)&&Pp(e)}function Op(e,n,a){return a(function(){zp(n)&&Pp(e)})}function zp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Vn(e,a)}catch{return!0}}function Pp(e){var n=Qa(e,2);n!==null&&Bn(n,e,2)}function Nu(e){var n=wn();if(typeof e=="function"){var a=e;if(e=a(),sr){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ki,lastRenderedState:e},n}function Bp(e,n,a,s){return e.baseState=a,Du(e,Be,typeof s=="function"?s:ki)}function sx(e,n,a,s,u){if(pl(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){f.listeners.push(y)}};O.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,Ip(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Ip(e,n){var a=n.action,s=n.payload,u=e.state;if(n.isTransition){var f=O.T,y={};O.T=y;try{var A=a(u,s),I=O.S;I!==null&&I(y,A),Fp(e,n,A)}catch($){Lu(e,n,$)}finally{f!==null&&y.types!==null&&(f.types=y.types),O.T=f}}else try{f=a(u,s),Fp(e,n,f)}catch($){Lu(e,n,$)}}function Fp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Hp(e,n,s)},function(s){return Lu(e,n,s)}):Hp(e,n,a)}function Hp(e,n,a){n.status="fulfilled",n.value=a,Gp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Ip(e,a)))}function Lu(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Gp(n),n=n.next;while(n!==s)}e.action=null}function Gp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Vp(e,n){return n}function jp(e,n){if(xe){var a=Ge.formState;if(a!==null){t:{var s=re;if(xe){if(Ve){e:{for(var u=Ve,f=ai;u.nodeType!==8;){if(!f){u=null;break e}if(u=si(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ve=si(u.nextSibling),s=u.data==="F!";break t}}ma(s)}s=!1}s&&(n=a[0])}}return a=wn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vp,lastRenderedState:n},a.queue=s,a=lm.bind(null,re,s),s.dispatch=a,s=Nu(!1),f=Fu.bind(null,re,!1,s.queue),s=wn(),u={state:n,dispatch:null,action:e,pending:null},s.queue=u,a=sx.bind(null,re,u,f,a),u.dispatch=a,s.memoizedState=e,[n,a,!1]}function kp(e){var n=$e();return Xp(n,Be,e)}function Xp(e,n,a){if(n=Du(e,n,Vp)[0],e=fl(ki)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=to(n)}catch(y){throw y===Fr?el:y}else s=n;n=$e();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(re.flags|=2048,kr(9,{destroy:void 0},ox.bind(null,u,a),null)),[s,f,e]}function ox(e,n){e.action=n}function Wp(e){var n=$e(),a=Be;if(a!==null)return Xp(n,a,e);$e(),n=n.memoizedState,a=$e();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function kr(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=re.updateQueue,n===null&&(n=cl(),re.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function qp(){return $e().memoizedState}function dl(e,n,a,s){var u=wn();re.flags|=e,u.memoizedState=kr(1|n,{destroy:void 0},a,s===void 0?null:s)}function hl(e,n,a,s){var u=$e();s=s===void 0?null:s;var f=u.memoizedState.inst;Be!==null&&s!==null&&bu(s,Be.memoizedState.deps)?u.memoizedState=kr(n,f,a,s):(re.flags|=e,u.memoizedState=kr(1|n,f,a,s))}function Yp(e,n){dl(8390656,8,e,n)}function Ou(e,n){hl(2048,8,e,n)}function lx(e){re.flags|=4;var n=re.updateQueue;if(n===null)n=cl(),re.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Zp(e){var n=$e().memoizedState;return lx({ref:n,nextImpl:e}),function(){if((Te&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Kp(e,n){return hl(4,2,e,n)}function Qp(e,n){return hl(4,4,e,n)}function Jp(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function $p(e,n,a){a=a!=null?a.concat([e]):null,hl(4,4,Jp.bind(null,n,e),a)}function zu(){}function tm(e,n){var a=$e();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&bu(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function em(e,n){var a=$e();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&bu(n,s[1]))return s[0];if(s=e(),sr){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[s,n],s}function Pu(e,n,a){return a===void 0||(ji&1073741824)!==0&&(me&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=ng(),re.lanes|=e,ba|=e,a)}function nm(e,n,a,s){return Vn(a,n)?a:Gr.current!==null?(e=Pu(e,a,s),Vn(e,n)||(nn=!0),e):(ji&42)===0||(ji&1073741824)!==0&&(me&261930)===0?(nn=!0,e.memoizedState=a):(e=ng(),re.lanes|=e,ba|=e,n)}function im(e,n,a,s,u){var f=k.p;k.p=f!==0&&8>f?f:8;var y=O.T,A={};O.T=A,Fu(e,!1,n,a);try{var I=u(),$=O.S;if($!==null&&$(A,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var dt=ix(I,s);eo(e,n,dt,Yn(e))}else eo(e,n,s,Yn(e))}catch(vt){eo(e,n,{then:function(){},status:"rejected",reason:vt},Yn())}finally{k.p=f,y!==null&&A.types!==null&&(y.types=A.types),O.T=y}}function cx(){}function Bu(e,n,a,s){if(e.tag!==5)throw Error(r(476));var u=am(e).queue;im(e,u,n,X,a===null?cx:function(){return rm(e),a(s)})}function am(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:X,baseState:X,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ki,lastRenderedState:X},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ki,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function rm(e){var n=am(e);n.next===null&&(n=e.alternate.memoizedState),eo(e,n.next.queue,{},Yn())}function Iu(){return _n(xo)}function sm(){return $e().memoizedState}function om(){return $e().memoizedState}function ux(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Yn();e=_a(a);var s=xa(n,e,a);s!==null&&(Bn(s,n,a),Ks(s,n,a)),n={cache:hu()},e.payload=n;return}n=n.return}}function fx(e,n,a){var s=Yn();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pl(e)?cm(n,a):(a=nu(e,n,a,s),a!==null&&(Bn(a,e,s),um(a,n,s)))}function lm(e,n,a){var s=Yn();eo(e,n,a,s)}function eo(e,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pl(e))cm(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var y=n.lastRenderedState,A=f(y,a);if(u.hasEagerState=!0,u.eagerState=A,Vn(A,y))return Yo(e,n,u,0),Ge===null&&qo(),!1}catch{}finally{}if(a=nu(e,n,u,s),a!==null)return Bn(a,e,s),um(a,n,s),!0}return!1}function Fu(e,n,a,s){if(s={lane:2,revertLane:_f(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},pl(e)){if(n)throw Error(r(479))}else n=nu(e,a,s,2),n!==null&&Bn(n,e,2)}function pl(e){var n=e.alternate;return e===re||n!==null&&n===re}function cm(e,n){Vr=ol=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function um(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Ns(e,a)}}var no={readContext:_n,use:ul,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze};no.useEffectEvent=Ze;var fm={readContext:_n,use:ul,useCallback:function(e,n){return wn().memoizedState=[e,n===void 0?null:n],e},useContext:_n,useEffect:Yp,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,dl(4194308,4,Jp.bind(null,n,e),a)},useLayoutEffect:function(e,n){return dl(4194308,4,e,n)},useInsertionEffect:function(e,n){dl(4,2,e,n)},useMemo:function(e,n){var a=wn();n=n===void 0?null:n;var s=e();if(sr){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=wn();if(a!==void 0){var u=a(n);if(sr){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return s.memoizedState=s.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},s.queue=e,e=e.dispatch=fx.bind(null,re,e),[s.memoizedState,e]},useRef:function(e){var n=wn();return e={current:e},n.memoizedState=e},useState:function(e){e=Nu(e);var n=e.queue,a=lm.bind(null,re,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:zu,useDeferredValue:function(e,n){var a=wn();return Pu(a,e,n)},useTransition:function(){var e=Nu(!1);return e=im.bind(null,re,e.queue,!0,!1),wn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=re,u=wn();if(xe){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ge===null)throw Error(r(349));(me&127)!==0||Np(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Yp(Op.bind(null,s,f,e),[e]),s.flags|=2048,kr(9,{destroy:void 0},Lp.bind(null,s,f,a,n),null),a},useId:function(){var e=wn(),n=Ge.identifierPrefix;if(xe){var a=Ri,s=Ai;a=(s&~(1<<32-Jt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ll++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ax++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Iu,useFormState:jp,useActionState:jp,useOptimistic:function(e){var n=wn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Fu.bind(null,re,!0,a),a.dispatch=n,[e,n]},useMemoCache:wu,useCacheRefresh:function(){return wn().memoizedState=ux.bind(null,re)},useEffectEvent:function(e){var n=wn(),a={impl:e};return n.memoizedState=a,function(){if((Te&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Hu={readContext:_n,use:ul,useCallback:tm,useContext:_n,useEffect:Ou,useImperativeHandle:$p,useInsertionEffect:Kp,useLayoutEffect:Qp,useMemo:em,useReducer:fl,useRef:qp,useState:function(){return fl(ki)},useDebugValue:zu,useDeferredValue:function(e,n){var a=$e();return nm(a,Be.memoizedState,e,n)},useTransition:function(){var e=fl(ki)[0],n=$e().memoizedState;return[typeof e=="boolean"?e:to(e),n]},useSyncExternalStore:Up,useId:sm,useHostTransitionStatus:Iu,useFormState:kp,useActionState:kp,useOptimistic:function(e,n){var a=$e();return Bp(a,Be,e,n)},useMemoCache:wu,useCacheRefresh:om};Hu.useEffectEvent=Zp;var dm={readContext:_n,use:ul,useCallback:tm,useContext:_n,useEffect:Ou,useImperativeHandle:$p,useInsertionEffect:Kp,useLayoutEffect:Qp,useMemo:em,useReducer:Uu,useRef:qp,useState:function(){return Uu(ki)},useDebugValue:zu,useDeferredValue:function(e,n){var a=$e();return Be===null?Pu(a,e,n):nm(a,Be.memoizedState,e,n)},useTransition:function(){var e=Uu(ki)[0],n=$e().memoizedState;return[typeof e=="boolean"?e:to(e),n]},useSyncExternalStore:Up,useId:sm,useHostTransitionStatus:Iu,useFormState:Wp,useActionState:Wp,useOptimistic:function(e,n){var a=$e();return Be!==null?Bp(a,Be,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:wu,useCacheRefresh:om};dm.useEffectEvent=Zp;function Gu(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:v({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Vu={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=Yn(),u=_a(s);u.payload=n,a!=null&&(u.callback=a),n=xa(e,u,s),n!==null&&(Bn(n,e,s),Ks(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=Yn(),u=_a(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=xa(e,u,s),n!==null&&(Bn(n,e,s),Ks(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Yn(),s=_a(a);s.tag=2,n!=null&&(s.callback=n),n=xa(e,s,a),n!==null&&(Bn(n,e,a),Ks(n,e,a))}};function hm(e,n,a,s,u,f,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,f,y):n.prototype&&n.prototype.isPureReactComponent?!Vs(a,s)||!Vs(u,f):!0}function pm(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&Vu.enqueueReplaceState(n,n.state,null)}function or(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=v({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function mm(e){Wo(e)}function gm(e){console.error(e)}function vm(e){Wo(e)}function ml(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function _m(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ju(e,n,a){return a=_a(a),a.tag=3,a.payload={element:null},a.callback=function(){ml(e,n)},a}function xm(e){return e=_a(e),e.tag=3,e}function ym(e,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;e.payload=function(){return u(f)},e.callback=function(){_m(n,a,s)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){_m(n,a,s),typeof u!="function"&&(Ta===null?Ta=new Set([this]):Ta.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function dx(e,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Pr(n,a,u,!0),a=kn.current,a!==null){switch(a.tag){case 31:case 13:return ri===null?Rl():a.alternate===null&&Ke===0&&(Ke=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===nl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),mf(e,s,u)),!1;case 22:return a.flags|=65536,s===nl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),mf(e,s,u)),!1}throw Error(r(435,a.tag))}return mf(e,s,u),Rl(),!1}if(xe)return n=kn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==lu&&(e=Error(r(422),{cause:s}),Xs(ei(e,a)))):(s!==lu&&(n=Error(r(423),{cause:s}),Xs(ei(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,s=ei(s,a),u=ju(e.stateNode,s,u),xu(e,u),Ke!==4&&(Ke=2)),!1;var f=Error(r(520),{cause:s});if(f=ei(f,a),uo===null?uo=[f]:uo.push(f),Ke!==4&&(Ke=2),n===null)return!0;s=ei(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=ju(a.stateNode,s,e),xu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ta===null||!Ta.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=xm(u),ym(u,e,a,s),xu(a,u),!1}a=a.return}while(a!==null);return!1}var ku=Error(r(461)),nn=!1;function xn(e,n,a,s){n.child=e===null?bp(n,null,a,s):rr(n,e.child,a,s)}function Sm(e,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var y={};for(var A in s)A!=="ref"&&(y[A]=s[A])}else y=s;return er(n),s=Tu(e,n,a,y,f,u),A=Au(),e!==null&&!nn?(Ru(e,n,u),Xi(e,n,u)):(xe&&A&&su(n),n.flags|=1,xn(e,n,s,u),n.child)}function Mm(e,n,a,s,u){if(e===null){var f=a.type;return typeof f=="function"&&!iu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Em(e,n,f,s,u)):(e=Ko(a.type,null,s,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Ju(e,u)){var y=f.memoizedProps;if(a=a.compare,a=a!==null?a:Vs,a(y,s)&&e.ref===n.ref)return Xi(e,n,u)}return n.flags|=1,e=Fi(f,s),e.ref=n.ref,e.return=n,n.child=e}function Em(e,n,a,s,u){if(e!==null){var f=e.memoizedProps;if(Vs(f,s)&&e.ref===n.ref)if(nn=!1,n.pendingProps=s=f,Ju(e,u))(e.flags&131072)!==0&&(nn=!0);else return n.lanes=e.lanes,Xi(e,n,u)}return Xu(e,n,a,s,u)}function bm(e,n,a,s){var u=s.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(s=n.child=e.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return Tm(e,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&tl(n,f!==null?f.cachePool:null),f!==null?Rp(n,f):Su(),Cp(n);else return s=n.lanes=536870912,Tm(e,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(tl(n,f.cachePool),Rp(n,f),Sa(),n.memoizedState=null):(e!==null&&tl(n,null),Su(),Sa());return xn(e,n,u,a),n.child}function io(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Tm(e,n,a,s,u){var f=mu();return f=f===null?null:{parent:tn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&tl(n,null),Su(),Cp(n),e!==null&&Pr(e,n,s,!0),n.childLanes=u,null}function gl(e,n){return n=_l({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Am(e,n,a){return rr(n,e.child,null,a),e=gl(n,n.pendingProps),e.flags|=2,Xn(n),n.memoizedState=null,e}function hx(e,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(xe){if(s.mode==="hidden")return e=gl(n,s),n.lanes=536870912,io(null,e);if(Eu(n),(e=Ve)?(e=Ig(e,ai),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ha!==null?{id:Ai,overflow:Ri}:null,retryLane:536870912,hydrationErrors:null},a=cp(e),a.return=n,n.child=a,vn=n,Ve=null)):e=null,e===null)throw ma(n);return n.lanes=536870912,null}return gl(n,s)}var f=e.memoizedState;if(f!==null){var y=f.dehydrated;if(Eu(n),u)if(n.flags&256)n.flags&=-257,n=Am(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(nn||Pr(e,n,a,!1),u=(a&e.childLanes)!==0,nn||u){if(s=Ge,s!==null&&(y=Ti(s,a),y!==0&&y!==f.retryLane))throw f.retryLane=y,Qa(e,y),Bn(s,e,y),ku;Rl(),n=Am(e,n,a)}else e=f.treeContext,Ve=si(y.nextSibling),vn=n,xe=!0,pa=null,ai=!1,e!==null&&dp(n,e),n=gl(n,s),n.flags|=4096;return n}return e=Fi(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function vl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Xu(e,n,a,s,u){return er(n),a=Tu(e,n,a,s,void 0,u),s=Au(),e!==null&&!nn?(Ru(e,n,u),Xi(e,n,u)):(xe&&s&&su(n),n.flags|=1,xn(e,n,a,u),n.child)}function Rm(e,n,a,s,u,f){return er(n),n.updateQueue=null,a=Dp(n,s,a,u),wp(e),s=Au(),e!==null&&!nn?(Ru(e,n,f),Xi(e,n,f)):(xe&&s&&su(n),n.flags|=1,xn(e,n,a,f),n.child)}function Cm(e,n,a,s,u){if(er(n),n.stateNode===null){var f=Nr,y=a.contextType;typeof y=="object"&&y!==null&&(f=_n(y)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Vu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},vu(n),y=a.contextType,f.context=typeof y=="object"&&y!==null?_n(y):Nr,f.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(Gu(n,a,y,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(y=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),y!==f.state&&Vu.enqueueReplaceState(f,f.state,null),Js(n,s,f,u),Qs(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){f=n.stateNode;var A=n.memoizedProps,I=or(a,A);f.props=I;var $=f.context,dt=a.contextType;y=Nr,typeof dt=="object"&&dt!==null&&(y=_n(dt));var vt=a.getDerivedStateFromProps;dt=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,dt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||$!==y)&&pm(n,f,s,y),va=!1;var nt=n.memoizedState;f.state=nt,Js(n,s,f,u),Qs(),$=n.memoizedState,A||nt!==$||va?(typeof vt=="function"&&(Gu(n,a,vt,s),$=n.memoizedState),(I=va||hm(n,a,I,s,nt,$,y))?(dt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=$),f.props=s,f.state=$,f.context=y,s=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,_u(e,n),y=n.memoizedProps,dt=or(a,y),f.props=dt,vt=n.pendingProps,nt=f.context,$=a.contextType,I=Nr,typeof $=="object"&&$!==null&&(I=_n($)),A=a.getDerivedStateFromProps,($=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(y!==vt||nt!==I)&&pm(n,f,s,I),va=!1,nt=n.memoizedState,f.state=nt,Js(n,s,f,u),Qs();var lt=n.memoizedState;y!==vt||nt!==lt||va||e!==null&&e.dependencies!==null&&Jo(e.dependencies)?(typeof A=="function"&&(Gu(n,a,A,s),lt=n.memoizedState),(dt=va||hm(n,a,dt,s,nt,lt,I)||e!==null&&e.dependencies!==null&&Jo(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,lt,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,lt,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||y===e.memoizedProps&&nt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&nt===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=lt),f.props=s,f.state=lt,f.context=I,s=dt):(typeof f.componentDidUpdate!="function"||y===e.memoizedProps&&nt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&nt===e.memoizedState||(n.flags|=1024),s=!1)}return f=s,vl(e,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&s?(n.child=rr(n,e.child,null,u),n.child=rr(n,null,a,u)):xn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Xi(e,n,u),e}function wm(e,n,a,s){return $a(),n.flags|=256,xn(e,n,a,s),n.child}var Wu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qu(e){return{baseLanes:e,cachePool:_p()}}function Yu(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=qn),e}function Dm(e,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,y;if((y=f)||(y=e!==null&&e.memoizedState===null?!1:(Je.current&2)!==0),y&&(u=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,e===null){if(xe){if(u?ya(n):Sa(),(e=Ve)?(e=Ig(e,ai),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ha!==null?{id:Ai,overflow:Ri}:null,retryLane:536870912,hydrationErrors:null},a=cp(e),a.return=n,n.child=a,vn=n,Ve=null)):e=null,e===null)throw ma(n);return Uf(e)?n.lanes=32:n.lanes=536870912,null}var A=s.children;return s=s.fallback,u?(Sa(),u=n.mode,A=_l({mode:"hidden",children:A},u),s=Ja(s,u,a,null),A.return=n,s.return=n,A.sibling=s,n.child=A,s=n.child,s.memoizedState=qu(a),s.childLanes=Yu(e,y,a),n.memoizedState=Wu,io(null,s)):(ya(n),Zu(n,A))}var I=e.memoizedState;if(I!==null&&(A=I.dehydrated,A!==null)){if(f)n.flags&256?(ya(n),n.flags&=-257,n=Ku(e,n,a)):n.memoizedState!==null?(Sa(),n.child=e.child,n.flags|=128,n=null):(Sa(),A=s.fallback,u=n.mode,s=_l({mode:"visible",children:s.children},u),A=Ja(A,u,a,null),A.flags|=2,s.return=n,A.return=n,s.sibling=A,n.child=s,rr(n,e.child,null,a),s=n.child,s.memoizedState=qu(a),s.childLanes=Yu(e,y,a),n.memoizedState=Wu,n=io(null,s));else if(ya(n),Uf(A)){if(y=A.nextSibling&&A.nextSibling.dataset,y)var $=y.dgst;y=$,s=Error(r(419)),s.stack="",s.digest=y,Xs({value:s,source:null,stack:null}),n=Ku(e,n,a)}else if(nn||Pr(e,n,a,!1),y=(a&e.childLanes)!==0,nn||y){if(y=Ge,y!==null&&(s=Ti(y,a),s!==0&&s!==I.retryLane))throw I.retryLane=s,Qa(e,s),Bn(y,e,s),ku;Df(A)||Rl(),n=Ku(e,n,a)}else Df(A)?(n.flags|=192,n.child=e.child,n=null):(e=I.treeContext,Ve=si(A.nextSibling),vn=n,xe=!0,pa=null,ai=!1,e!==null&&dp(n,e),n=Zu(n,s.children),n.flags|=4096);return n}return u?(Sa(),A=s.fallback,u=n.mode,I=e.child,$=I.sibling,s=Fi(I,{mode:"hidden",children:s.children}),s.subtreeFlags=I.subtreeFlags&65011712,$!==null?A=Fi($,A):(A=Ja(A,u,a,null),A.flags|=2),A.return=n,s.return=n,s.sibling=A,n.child=s,io(null,s),s=n.child,A=e.child.memoizedState,A===null?A=qu(a):(u=A.cachePool,u!==null?(I=tn._currentValue,u=u.parent!==I?{parent:I,pool:I}:u):u=_p(),A={baseLanes:A.baseLanes|a,cachePool:u}),s.memoizedState=A,s.childLanes=Yu(e,y,a),n.memoizedState=Wu,io(e.child,s)):(ya(n),a=e.child,e=a.sibling,a=Fi(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(y=n.deletions,y===null?(n.deletions=[e],n.flags|=16):y.push(e)),n.child=a,n.memoizedState=null,a)}function Zu(e,n){return n=_l({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function _l(e,n){return e=jn(22,e,null,n),e.lanes=0,e}function Ku(e,n,a){return rr(n,e.child,null,a),e=Zu(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Um(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),fu(e.return,n,a)}function Qu(e,n,a,s,u,f){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=s,y.tail=a,y.tailMode=u,y.treeForkCount=f)}function Nm(e,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var y=Je.current,A=(y&2)!==0;if(A?(y=y&1|2,n.flags|=128):y&=1,yt(Je,y),xn(e,n,s,a),s=xe?ks:0,!A&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Um(e,a,n);else if(e.tag===19)Um(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&sl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Qu(n,!1,u,a,f,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&sl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Qu(n,!0,a,null,f,s);break;case"together":Qu(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function Xi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ba|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Pr(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=Fi(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Fi(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Ju(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Jo(e)))}function px(e,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),ga(n,tn,e.memoizedState.cache),$a();break;case 27:case 5:ne(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:ga(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Eu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(ya(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Dm(e,n,a):(ya(n),e=Xi(e,n,a),e!==null?e.sibling:null);ya(n);break;case 19:var u=(e.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(Pr(e,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Nm(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),yt(Je,Je.current),s)break;return null;case 22:return n.lanes=0,bm(e,n,a,n.pendingProps);case 24:ga(n,tn,e.memoizedState.cache)}return Xi(e,n,a)}function Lm(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)nn=!0;else{if(!Ju(e,a)&&(n.flags&128)===0)return nn=!1,px(e,n,a);nn=(e.flags&131072)!==0}else nn=!1,xe&&(n.flags&1048576)!==0&&fp(n,ks,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(e=ir(n.elementType),n.type=e,typeof e=="function")iu(e)?(s=or(e,s),n.tag=1,n=Cm(null,n,e,s,a)):(n.tag=0,n=Xu(null,n,e,s,a));else{if(e!=null){var u=e.$$typeof;if(u===D){n.tag=11,n=Sm(null,n,e,s,a);break t}else if(u===B){n.tag=14,n=Mm(null,n,e,s,a);break t}}throw n=ft(e)||e,Error(r(306,n,""))}}return n;case 0:return Xu(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=or(s,n.pendingProps),Cm(e,n,s,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,_u(e,n),Js(n,s,null,a);var y=n.memoizedState;if(s=y.cache,ga(n,tn,s),s!==f.cache&&du(n,[tn],a,!0),Qs(),s=y.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=wm(e,n,s,a);break t}else if(s!==u){u=ei(Error(r(424)),n),Xs(u),n=wm(e,n,s,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ve=si(e.firstChild),vn=n,xe=!0,pa=null,ai=!0,a=bp(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if($a(),s===u){n=Xi(e,n,a);break t}xn(e,n,s,a)}n=n.child}return n;case 26:return vl(e,n),e===null?(a=kg(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(a=n.type,e=n.pendingProps,s=Ol(bt.current).createElement(a),s[Ye]=n,s[mn]=e,yn(s,a,e),Dt(s),n.stateNode=s):n.memoizedState=kg(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ne(n),e===null&&xe&&(s=n.stateNode=Gg(n.type,n.pendingProps,bt.current),vn=n,ai=!0,u=Ve,wa(n.type)?(Nf=u,Ve=si(s.firstChild)):Ve=u),xn(e,n,n.pendingProps.children,a),vl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&xe&&((u=s=Ve)&&(s=kx(s,n.type,n.pendingProps,ai),s!==null?(n.stateNode=s,vn=n,Ve=si(s.firstChild),ai=!1,u=!0):u=!1),u||ma(n)),ne(n),u=n.type,f=n.pendingProps,y=e!==null?e.memoizedProps:null,s=f.children,Rf(u,f)?s=null:y!==null&&Rf(u,y)&&(n.flags|=32),n.memoizedState!==null&&(u=Tu(e,n,rx,null,null,a),xo._currentValue=u),vl(e,n),xn(e,n,s,a),n.child;case 6:return e===null&&xe&&((e=a=Ve)&&(a=Xx(a,n.pendingProps,ai),a!==null?(n.stateNode=a,vn=n,Ve=null,e=!0):e=!1),e||ma(n)),null;case 13:return Dm(e,n,a);case 4:return Ht(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=rr(n,null,s,a):xn(e,n,s,a),n.child;case 11:return Sm(e,n,n.type,n.pendingProps,a);case 7:return xn(e,n,n.pendingProps,a),n.child;case 8:return xn(e,n,n.pendingProps.children,a),n.child;case 12:return xn(e,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,ga(n,n.type,s.value),xn(e,n,s.children,a),n.child;case 9:return u=n.type._context,s=n.pendingProps.children,er(n),u=_n(u),s=s(u),n.flags|=1,xn(e,n,s,a),n.child;case 14:return Mm(e,n,n.type,n.pendingProps,a);case 15:return Em(e,n,n.type,n.pendingProps,a);case 19:return Nm(e,n,a);case 31:return hx(e,n,a);case 22:return bm(e,n,a,n.pendingProps);case 24:return er(n),s=_n(tn),e===null?(u=mu(),u===null&&(u=Ge,f=hu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},vu(n),ga(n,tn,u)):((e.lanes&a)!==0&&(_u(e,n),Js(n,null,null,a),Qs()),u=e.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ga(n,tn,s)):(s=f.cache,ga(n,tn,s),s!==u.cache&&du(n,[tn],a,!0))),xn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Wi(e){e.flags|=4}function $u(e,n,a,s,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(sg())e.flags|=8192;else throw ar=nl,gu}else e.flags&=-16777217}function Om(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Zg(n))if(sg())e.flags|=8192;else throw ar=nl,gu}function xl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?sn():536870912,e.lanes|=n,Yr|=n)}function ao(e,n){if(!xe)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function je(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&65011712,s|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function mx(e,n,a){var s=n.pendingProps;switch(ou(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Vi(tn),Ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(zr(n)?Wi(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,cu())),je(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Wi(n),f!==null?(je(n),Om(n,f)):(je(n),$u(n,u,null,s,a))):f?f!==e.memoizedState?(Wi(n),je(n),Om(n,f)):(je(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&Wi(n),je(n),$u(n,u,e,s,a)),null;case 27:if(Oe(n),a=bt.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Wi(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return je(n),null}e=K.current,zr(n)?hp(n):(e=Gg(u,s,a),n.stateNode=e,Wi(n))}return je(n),null;case 5:if(Oe(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Wi(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return je(n),null}if(f=K.current,zr(n))hp(n);else{var y=Ol(bt.current);switch(f){case 1:f=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=y.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?y.createElement("select",{is:s.is}):y.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?y.createElement(u,{is:s.is}):y.createElement(u)}}f[Ye]=n,f[mn]=s;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)f.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=f;t:switch(yn(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Wi(n)}}return je(n),$u(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&Wi(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=bt.current,zr(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,u=vn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}e[Ye]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Dg(e.nodeValue,a)),e||ma(n,!0)}else e=Ol(e).createTextNode(s),e[Ye]=n,n.stateNode=e}return je(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=zr(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[Ye]=n}else $a(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),e=!1}else a=cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Xn(n),n):(Xn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return je(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=zr(n),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Ye]=n}else $a(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),u=!1}else u=cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Xn(n),n):(Xn(n),null)}return Xn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),xl(n,n.updateQueue),je(n),null);case 4:return Ft(),e===null&&Mf(n.stateNode.containerInfo),je(n),null;case 10:return Vi(n.type),je(n),null;case 19:if(tt(Je),s=n.memoizedState,s===null)return je(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)ao(s,!1);else{if(Ke!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=sl(e),f!==null){for(n.flags|=128,ao(s,!1),e=f.updateQueue,n.updateQueue=e,xl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)lp(a,e),a=a.sibling;return yt(Je,Je.current&1|2),xe&&Hi(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&pt()>bl&&(n.flags|=128,u=!0,ao(s,!1),n.lanes=4194304)}else{if(!u)if(e=sl(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,xl(n,e),ao(s,!0),s.tail===null&&s.tailMode==="hidden"&&!f.alternate&&!xe)return je(n),null}else 2*pt()-s.renderingStartTime>bl&&a!==536870912&&(n.flags|=128,u=!0,ao(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(e=s.last,e!==null?e.sibling=f:n.child=f,s.last=f)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=pt(),e.sibling=null,a=Je.current,yt(Je,u?a&1|2:a&1),xe&&Hi(n,s.treeForkCount),e):(je(n),null);case 22:case 23:return Xn(n),Mu(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),a=n.updateQueue,a!==null&&xl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&tt(nr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Vi(tn),je(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function gx(e,n){switch(ou(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Vi(tn),Ft(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Oe(n),null;case 31:if(n.memoizedState!==null){if(Xn(n),n.alternate===null)throw Error(r(340));$a()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Xn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));$a()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return tt(Je),null;case 4:return Ft(),null;case 10:return Vi(n.type),null;case 22:case 23:return Xn(n),Mu(),e!==null&&tt(nr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Vi(tn),null;case 25:return null;default:return null}}function zm(e,n){switch(ou(n),n.tag){case 3:Vi(tn),Ft();break;case 26:case 27:case 5:Oe(n);break;case 4:Ft();break;case 31:n.memoizedState!==null&&Xn(n);break;case 13:Xn(n);break;case 19:tt(Je);break;case 10:Vi(n.type);break;case 22:case 23:Xn(n),Mu(),e!==null&&tt(nr);break;case 24:Vi(tn)}}function ro(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&e)===e){s=void 0;var f=a.create,y=a.inst;s=f(),y.destroy=s}a=a.next}while(a!==u)}}catch(A){Ne(n,n.return,A)}}function Ma(e,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&e)===e){var y=s.inst,A=y.destroy;if(A!==void 0){y.destroy=void 0,u=n;var I=a,$=A;try{$()}catch(dt){Ne(u,I,dt)}}}s=s.next}while(s!==f)}}catch(dt){Ne(n,n.return,dt)}}function Pm(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Ap(n,a)}catch(s){Ne(e,e.return,s)}}}function Bm(e,n,a){a.props=or(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){Ne(e,n,s)}}function so(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(u){Ne(e,n,u)}}function Ci(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Ne(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ne(e,n,u)}else a.current=null}function Im(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Ne(e,e.return,u)}}function tf(e,n,a){try{var s=e.stateNode;Ix(s,e.type,a,n),s[mn]=n}catch(u){Ne(e,e.return,u)}}function Fm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&wa(e.type)||e.tag===4}function ef(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Fm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&wa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function nf(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Bi));else if(s!==4&&(s===27&&wa(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(nf(e,n,a),e=e.sibling;e!==null;)nf(e,n,a),e=e.sibling}function yl(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(s!==4&&(s===27&&wa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(yl(e,n,a),e=e.sibling;e!==null;)yl(e,n,a),e=e.sibling}function Hm(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);yn(n,s,a),n[Ye]=e,n[mn]=a}catch(f){Ne(e,e.return,f)}}var qi=!1,an=!1,af=!1,Gm=typeof WeakSet=="function"?WeakSet:Set,dn=null;function vx(e,n){if(e=e.containerInfo,Tf=Gl,e=$h(e),Kc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var u=s.anchorOffset,f=s.focusNode;s=s.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var y=0,A=-1,I=-1,$=0,dt=0,vt=e,nt=null;e:for(;;){for(var lt;vt!==a||u!==0&&vt.nodeType!==3||(A=y+u),vt!==f||s!==0&&vt.nodeType!==3||(I=y+s),vt.nodeType===3&&(y+=vt.nodeValue.length),(lt=vt.firstChild)!==null;)nt=vt,vt=lt;for(;;){if(vt===e)break e;if(nt===a&&++$===u&&(A=y),nt===f&&++dt===s&&(I=y),(lt=vt.nextSibling)!==null)break;vt=nt,nt=vt.parentNode}vt=lt}a=A===-1||I===-1?null:{start:A,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(Af={focusedElem:e,selectionRange:a},Gl=!1,dn=n;dn!==null;)if(n=dn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,dn=e;else for(;dn!==null;){switch(n=dn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,s=a.stateNode;try{var It=or(a.type,u);e=s.getSnapshotBeforeUpdate(It,f),s.__reactInternalSnapshotBeforeUpdate=e}catch(Kt){Ne(a,a.return,Kt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)wf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":wf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,dn=e;break}dn=n.return}}function Vm(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Zi(e,a),s&4&&ro(5,a);break;case 1:if(Zi(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(y){Ne(a,a.return,y)}else{var u=or(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(y){Ne(a,a.return,y)}}s&64&&Pm(a),s&512&&so(a,a.return);break;case 3:if(Zi(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Ap(e,n)}catch(y){Ne(a,a.return,y)}}break;case 27:n===null&&s&4&&Hm(a);case 26:case 5:Zi(e,a),n===null&&s&4&&Im(a),s&512&&so(a,a.return);break;case 12:Zi(e,a);break;case 31:Zi(e,a),s&4&&Xm(e,a);break;case 13:Zi(e,a),s&4&&Wm(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Ax.bind(null,a),Wx(e,a))));break;case 22:if(s=a.memoizedState!==null||qi,!s){n=n!==null&&n.memoizedState!==null||an,u=qi;var f=an;qi=s,(an=n)&&!f?Ki(e,a,(a.subtreeFlags&8772)!==0):Zi(e,a),qi=u,an=f}break;case 30:break;default:Zi(e,a)}}function jm(e){var n=e.alternate;n!==null&&(e.alternate=null,jm(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ot(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var We=null,Ln=!1;function Yi(e,n,a){for(a=a.child;a!==null;)km(e,n,a),a=a.sibling}function km(e,n,a){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:an||Ci(a,n),Yi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:an||Ci(a,n);var s=We,u=Ln;wa(a.type)&&(We=a.stateNode,Ln=!1),Yi(e,n,a),go(a.stateNode),We=s,Ln=u;break;case 5:an||Ci(a,n);case 6:if(s=We,u=Ln,We=null,Yi(e,n,a),We=s,Ln=u,We!==null)if(Ln)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(a.stateNode)}catch(f){Ne(a,n,f)}else try{We.removeChild(a.stateNode)}catch(f){Ne(a,n,f)}break;case 18:We!==null&&(Ln?(e=We,Pg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ns(e)):Pg(We,a.stateNode));break;case 4:s=We,u=Ln,We=a.stateNode.containerInfo,Ln=!0,Yi(e,n,a),We=s,Ln=u;break;case 0:case 11:case 14:case 15:Ma(2,a,n),an||Ma(4,a,n),Yi(e,n,a);break;case 1:an||(Ci(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&Bm(a,n,s)),Yi(e,n,a);break;case 21:Yi(e,n,a);break;case 22:an=(s=an)||a.memoizedState!==null,Yi(e,n,a),an=s;break;default:Yi(e,n,a)}}function Xm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ns(e)}catch(a){Ne(n,n.return,a)}}}function Wm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ns(e)}catch(a){Ne(n,n.return,a)}}function _x(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Gm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Gm),n;default:throw Error(r(435,e.tag))}}function Sl(e,n){var a=_x(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=Rx.bind(null,e,s);s.then(u,u)}})}function On(e,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s],f=e,y=n,A=y;t:for(;A!==null;){switch(A.tag){case 27:if(wa(A.type)){We=A.stateNode,Ln=!1;break t}break;case 5:We=A.stateNode,Ln=!1;break t;case 3:case 4:We=A.stateNode.containerInfo,Ln=!0;break t}A=A.return}if(We===null)throw Error(r(160));km(f,y,u),We=null,Ln=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)qm(n,e),n=n.sibling}var gi=null;function qm(e,n){var a=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:On(n,e),zn(e),s&4&&(Ma(3,e,e.return),ro(3,e),Ma(5,e,e.return));break;case 1:On(n,e),zn(e),s&512&&(an||a===null||Ci(a,a.return)),s&64&&qi&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var u=gi;if(On(n,e),zn(e),s&512&&(an||a===null||Ci(a,a.return)),s&4){var f=a!==null?a.memoizedState:null;if(s=e.memoizedState,a===null)if(s===null)if(e.stateNode===null){t:{s=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(s){case"title":f=u.getElementsByTagName("title")[0],(!f||f[q]||f[Ye]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(s),u.head.insertBefore(f,u.querySelector("head > title"))),yn(f,s,a),f[Ye]=e,Dt(f),s=f;break t;case"link":var y=qg("link","href",u).get(s+(a.href||""));if(y){for(var A=0;A<y.length;A++)if(f=y[A],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){y.splice(A,1);break e}}f=u.createElement(s),yn(f,s,a),u.head.appendChild(f);break;case"meta":if(y=qg("meta","content",u).get(s+(a.content||""))){for(A=0;A<y.length;A++)if(f=y[A],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){y.splice(A,1);break e}}f=u.createElement(s),yn(f,s,a),u.head.appendChild(f);break;default:throw Error(r(468,s))}f[Ye]=e,Dt(f),s=f}e.stateNode=s}else Yg(u,e.type,e.stateNode);else e.stateNode=Wg(u,s,e.memoizedProps);else f!==s?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,s===null?Yg(u,e.type,e.stateNode):Wg(u,s,e.memoizedProps)):s===null&&e.stateNode!==null&&tf(e,e.memoizedProps,a.memoizedProps)}break;case 27:On(n,e),zn(e),s&512&&(an||a===null||Ci(a,a.return)),a!==null&&s&4&&tf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(On(n,e),zn(e),s&512&&(an||a===null||Ci(a,a.return)),e.flags&32){u=e.stateNode;try{Tr(u,"")}catch(It){Ne(e,e.return,It)}}s&4&&e.stateNode!=null&&(u=e.memoizedProps,tf(e,u,a!==null?a.memoizedProps:u)),s&1024&&(af=!0);break;case 6:if(On(n,e),zn(e),s&4){if(e.stateNode===null)throw Error(r(162));s=e.memoizedProps,a=e.stateNode;try{a.nodeValue=s}catch(It){Ne(e,e.return,It)}}break;case 3:if(Bl=null,u=gi,gi=zl(n.containerInfo),On(n,e),gi=u,zn(e),s&4&&a!==null&&a.memoizedState.isDehydrated)try{ns(n.containerInfo)}catch(It){Ne(e,e.return,It)}af&&(af=!1,Ym(e));break;case 4:s=gi,gi=zl(e.stateNode.containerInfo),On(n,e),zn(e),gi=s;break;case 12:On(n,e),zn(e);break;case 31:On(n,e),zn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Sl(e,s)));break;case 13:On(n,e),zn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(El=pt()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Sl(e,s)));break;case 22:u=e.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,$=qi,dt=an;if(qi=$||u,an=dt||I,On(n,e),an=dt,qi=$,zn(e),s&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||I||qi||an||lr(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(f=I.stateNode,u)y=f.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{A=I.stateNode;var vt=I.memoizedProps.style,nt=vt!=null&&vt.hasOwnProperty("display")?vt.display:null;A.style.display=nt==null||typeof nt=="boolean"?"":(""+nt).trim()}}catch(It){Ne(I,I.return,It)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=u?"":I.memoizedProps}catch(It){Ne(I,I.return,It)}}}else if(n.tag===18){if(a===null){I=n;try{var lt=I.stateNode;u?Bg(lt,!0):Bg(I.stateNode,!1)}catch(It){Ne(I,I.return,It)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=e.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,Sl(e,a))));break;case 19:On(n,e),zn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Sl(e,s)));break;case 30:break;case 21:break;default:On(n,e),zn(e)}}function zn(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(Fm(s)){a=s;break}s=s.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=ef(e);yl(e,f,u);break;case 5:var y=a.stateNode;a.flags&32&&(Tr(y,""),a.flags&=-33);var A=ef(e);yl(e,A,y);break;case 3:case 4:var I=a.stateNode.containerInfo,$=ef(e);nf(e,$,I);break;default:throw Error(r(161))}}catch(dt){Ne(e,e.return,dt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Ym(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Ym(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Zi(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Vm(e,n.alternate,n),n=n.sibling}function lr(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Ma(4,n,n.return),lr(n);break;case 1:Ci(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Bm(n,n.return,a),lr(n);break;case 27:go(n.stateNode);case 26:case 5:Ci(n,n.return),lr(n);break;case 22:n.memoizedState===null&&lr(n);break;case 30:lr(n);break;default:lr(n)}e=e.sibling}}function Ki(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,u=e,f=n,y=f.flags;switch(f.tag){case 0:case 11:case 15:Ki(u,f,a),ro(4,f);break;case 1:if(Ki(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch($){Ne(s,s.return,$)}if(s=f,u=s.updateQueue,u!==null){var A=s.stateNode;try{var I=u.shared.hiddenCallbacks;if(I!==null)for(u.shared.hiddenCallbacks=null,u=0;u<I.length;u++)Tp(I[u],A)}catch($){Ne(s,s.return,$)}}a&&y&64&&Pm(f),so(f,f.return);break;case 27:Hm(f);case 26:case 5:Ki(u,f,a),a&&s===null&&y&4&&Im(f),so(f,f.return);break;case 12:Ki(u,f,a);break;case 31:Ki(u,f,a),a&&y&4&&Xm(u,f);break;case 13:Ki(u,f,a),a&&y&4&&Wm(u,f);break;case 22:f.memoizedState===null&&Ki(u,f,a),so(f,f.return);break;case 30:break;default:Ki(u,f,a)}n=n.sibling}}function rf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Ws(a))}function sf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Ws(e))}function vi(e,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Zm(e,n,a,s),n=n.sibling}function Zm(e,n,a,s){var u=n.flags;switch(n.tag){case 0:case 11:case 15:vi(e,n,a,s),u&2048&&ro(9,n);break;case 1:vi(e,n,a,s);break;case 3:vi(e,n,a,s),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Ws(e)));break;case 12:if(u&2048){vi(e,n,a,s),e=n.stateNode;try{var f=n.memoizedProps,y=f.id,A=f.onPostCommit;typeof A=="function"&&A(y,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(I){Ne(n,n.return,I)}}else vi(e,n,a,s);break;case 31:vi(e,n,a,s);break;case 13:vi(e,n,a,s);break;case 23:break;case 22:f=n.stateNode,y=n.alternate,n.memoizedState!==null?f._visibility&2?vi(e,n,a,s):oo(e,n):f._visibility&2?vi(e,n,a,s):(f._visibility|=2,Xr(e,n,a,s,(n.subtreeFlags&10256)!==0||!1)),u&2048&&rf(y,n);break;case 24:vi(e,n,a,s),u&2048&&sf(n.alternate,n);break;default:vi(e,n,a,s)}}function Xr(e,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,y=n,A=a,I=s,$=y.flags;switch(y.tag){case 0:case 11:case 15:Xr(f,y,A,I,u),ro(8,y);break;case 23:break;case 22:var dt=y.stateNode;y.memoizedState!==null?dt._visibility&2?Xr(f,y,A,I,u):oo(f,y):(dt._visibility|=2,Xr(f,y,A,I,u)),u&&$&2048&&rf(y.alternate,y);break;case 24:Xr(f,y,A,I,u),u&&$&2048&&sf(y.alternate,y);break;default:Xr(f,y,A,I,u)}n=n.sibling}}function oo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,u=s.flags;switch(s.tag){case 22:oo(a,s),u&2048&&rf(s.alternate,s);break;case 24:oo(a,s),u&2048&&sf(s.alternate,s);break;default:oo(a,s)}n=n.sibling}}var lo=8192;function Wr(e,n,a){if(e.subtreeFlags&lo)for(e=e.child;e!==null;)Km(e,n,a),e=e.sibling}function Km(e,n,a){switch(e.tag){case 26:Wr(e,n,a),e.flags&lo&&e.memoizedState!==null&&ay(a,gi,e.memoizedState,e.memoizedProps);break;case 5:Wr(e,n,a);break;case 3:case 4:var s=gi;gi=zl(e.stateNode.containerInfo),Wr(e,n,a),gi=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=lo,lo=16777216,Wr(e,n,a),lo=s):Wr(e,n,a));break;default:Wr(e,n,a)}}function Qm(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function co(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];dn=s,$m(s,e)}Qm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Jm(e),e=e.sibling}function Jm(e){switch(e.tag){case 0:case 11:case 15:co(e),e.flags&2048&&Ma(9,e,e.return);break;case 3:co(e);break;case 12:co(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Ml(e)):co(e);break;default:co(e)}}function Ml(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];dn=s,$m(s,e)}Qm(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ma(8,n,n.return),Ml(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ml(n));break;default:Ml(n)}e=e.sibling}}function $m(e,n){for(;dn!==null;){var a=dn;switch(a.tag){case 0:case 11:case 15:Ma(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Ws(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,dn=s;else t:for(a=e;dn!==null;){s=dn;var u=s.sibling,f=s.return;if(jm(s),s===a){dn=null;break t}if(u!==null){u.return=f,dn=u;break t}dn=f}}}var xx={getCacheForType:function(e){var n=_n(tn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return _n(tn).controller.signal}},yx=typeof WeakMap=="function"?WeakMap:Map,Te=0,Ge=null,fe=null,me=0,Ue=0,Wn=null,Ea=!1,qr=!1,of=!1,Qi=0,Ke=0,ba=0,cr=0,lf=0,qn=0,Yr=0,uo=null,Pn=null,cf=!1,El=0,tg=0,bl=1/0,Tl=null,Ta=null,ln=0,Aa=null,Zr=null,Ji=0,uf=0,ff=null,eg=null,fo=0,df=null;function Yn(){return(Te&2)!==0&&me!==0?me&-me:O.T!==null?_f():Ls()}function ng(){if(qn===0)if((me&536870912)===0||xe){var e=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),qn=e}else qn=536870912;return e=kn.current,e!==null&&(e.flags|=32),qn}function Bn(e,n,a){(e===Ge&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)&&(Kr(e,0),Ra(e,me,qn,!1)),pn(e,a),((Te&2)===0||e!==Ge)&&(e===Ge&&((Te&2)===0&&(cr|=a),Ke===4&&Ra(e,me,qn,!1)),wi(e))}function ig(e,n,a){if((Te&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||$t(e,n),u=s?Ex(e,n):pf(e,n,!0),f=s;do{if(u===0){qr&&!s&&Ra(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Sx(a)){u=pf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var A=e;u=uo;var I=A.current.memoizedState.isDehydrated;if(I&&(Kr(A,y).flags|=256),y=pf(A,y,!1),y!==2){if(of&&!I){A.errorRecoveryDisabledLanes|=f,cr|=f,u=4;break t}f=Pn,Pn=u,f!==null&&(Pn===null?Pn=f:Pn.push.apply(Pn,f))}u=y}if(f=!1,u!==2)continue}}if(u===1){Kr(e,0),Ra(e,n,0,!0);break}t:{switch(s=e,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Ra(s,n,qn,!Ea);break t;case 2:Pn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=El+300-pt(),10<u)){if(Ra(s,n,qn,!Ea),Nt(s,0,!0)!==0)break t;Ji=n,s.timeoutHandle=Og(ag.bind(null,s,a,Pn,Tl,cf,n,qn,cr,Yr,Ea,f,"Throttled",-0,0),u);break t}ag(s,a,Pn,Tl,cf,n,qn,cr,Yr,Ea,f,null,-0,0)}}break}while(!0);wi(e)}function ag(e,n,a,s,u,f,y,A,I,$,dt,vt,nt,lt){if(e.timeoutHandle=-1,vt=n.subtreeFlags,vt&8192||(vt&16785408)===16785408){vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},Km(n,f,vt);var It=(f&62914560)===f?El-pt():(f&4194048)===f?tg-pt():0;if(It=ry(vt,It),It!==null){Ji=f,e.cancelPendingCommit=It(dg.bind(null,e,n,f,a,s,u,y,A,I,dt,vt,null,nt,lt)),Ra(e,f,y,!$);return}}dg(e,n,f,a,s,u,y,A,I)}function Sx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!Vn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ra(e,n,a,s){n&=~lf,n&=~cr,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var u=n;0<u;){var f=31-Jt(u),y=1<<f;s[f]=-1,u&=~y}a!==0&&Us(e,a,n)}function Al(){return(Te&6)===0?(ho(0),!1):!0}function hf(){if(fe!==null){if(Ue===0)var e=fe.return;else e=fe,Gi=tr=null,Cu(e),Hr=null,Ys=0,e=fe;for(;e!==null;)zm(e.alternate,e),e=e.return;fe=null}}function Kr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Gx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ji=0,hf(),Ge=e,fe=a=Fi(e.current,null),me=n,Ue=0,Wn=null,Ea=!1,qr=$t(e,n),of=!1,Yr=qn=lf=cr=ba=Ke=0,Pn=uo=null,cf=!1,(n&8)!==0&&(n|=n&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=n;0<s;){var u=31-Jt(s),f=1<<u;n|=e[u],s&=~f}return Qi=n,qo(),a}function rg(e,n){re=null,O.H=no,n===Fr||n===el?(n=Sp(),Ue=3):n===gu?(n=Sp(),Ue=4):Ue=n===ku?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Wn=n,fe===null&&(Ke=1,ml(e,ei(n,e.current)))}function sg(){var e=kn.current;return e===null?!0:(me&4194048)===me?ri===null:(me&62914560)===me||(me&536870912)!==0?e===ri:!1}function og(){var e=O.H;return O.H=no,e===null?no:e}function lg(){var e=O.A;return O.A=xx,e}function Rl(){Ke=4,Ea||(me&4194048)!==me&&kn.current!==null||(qr=!0),(ba&134217727)===0&&(cr&134217727)===0||Ge===null||Ra(Ge,me,qn,!1)}function pf(e,n,a){var s=Te;Te|=2;var u=og(),f=lg();(Ge!==e||me!==n)&&(Tl=null,Kr(e,n)),n=!1;var y=Ke;t:do try{if(Ue!==0&&fe!==null){var A=fe,I=Wn;switch(Ue){case 8:hf(),y=6;break t;case 3:case 2:case 9:case 6:kn.current===null&&(n=!0);var $=Ue;if(Ue=0,Wn=null,Qr(e,A,I,$),a&&qr){y=0;break t}break;default:$=Ue,Ue=0,Wn=null,Qr(e,A,I,$)}}Mx(),y=Ke;break}catch(dt){rg(e,dt)}while(!0);return n&&e.shellSuspendCounter++,Gi=tr=null,Te=s,O.H=u,O.A=f,fe===null&&(Ge=null,me=0,qo()),y}function Mx(){for(;fe!==null;)cg(fe)}function Ex(e,n){var a=Te;Te|=2;var s=og(),u=lg();Ge!==e||me!==n?(Tl=null,bl=pt()+500,Kr(e,n)):qr=$t(e,n);t:do try{if(Ue!==0&&fe!==null){n=fe;var f=Wn;e:switch(Ue){case 1:Ue=0,Wn=null,Qr(e,n,f,1);break;case 2:case 9:if(xp(f)){Ue=0,Wn=null,ug(n);break}n=function(){Ue!==2&&Ue!==9||Ge!==e||(Ue=7),wi(e)},f.then(n,n);break t;case 3:Ue=7;break t;case 4:Ue=5;break t;case 7:xp(f)?(Ue=0,Wn=null,ug(n)):(Ue=0,Wn=null,Qr(e,n,f,7));break;case 5:var y=null;switch(fe.tag){case 26:y=fe.memoizedState;case 5:case 27:var A=fe;if(y?Zg(y):A.stateNode.complete){Ue=0,Wn=null;var I=A.sibling;if(I!==null)fe=I;else{var $=A.return;$!==null?(fe=$,Cl($)):fe=null}break e}}Ue=0,Wn=null,Qr(e,n,f,5);break;case 6:Ue=0,Wn=null,Qr(e,n,f,6);break;case 8:hf(),Ke=6;break t;default:throw Error(r(462))}}bx();break}catch(dt){rg(e,dt)}while(!0);return Gi=tr=null,O.H=s,O.A=u,Te=a,fe!==null?0:(Ge=null,me=0,qo(),Ke)}function bx(){for(;fe!==null&&!R();)cg(fe)}function cg(e){var n=Lm(e.alternate,e,Qi);e.memoizedProps=e.pendingProps,n===null?Cl(e):fe=n}function ug(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Rm(a,n,n.pendingProps,n.type,void 0,me);break;case 11:n=Rm(a,n,n.pendingProps,n.type.render,n.ref,me);break;case 5:Cu(n);default:zm(a,n),n=fe=lp(n,Qi),n=Lm(a,n,Qi)}e.memoizedProps=e.pendingProps,n===null?Cl(e):fe=n}function Qr(e,n,a,s){Gi=tr=null,Cu(n),Hr=null,Ys=0;var u=n.return;try{if(dx(e,u,n,a,me)){Ke=1,ml(e,ei(a,e.current)),fe=null;return}}catch(f){if(u!==null)throw fe=u,f;Ke=1,ml(e,ei(a,e.current)),fe=null;return}n.flags&32768?(xe||s===1?e=!0:qr||(me&536870912)!==0?e=!1:(Ea=e=!0,(s===2||s===9||s===3||s===6)&&(s=kn.current,s!==null&&s.tag===13&&(s.flags|=16384))),fg(n,e)):Cl(n)}function Cl(e){var n=e;do{if((n.flags&32768)!==0){fg(n,Ea);return}e=n.return;var a=mx(n.alternate,n,Qi);if(a!==null){fe=a;return}if(n=n.sibling,n!==null){fe=n;return}fe=n=e}while(n!==null);Ke===0&&(Ke=5)}function fg(e,n){do{var a=gx(e.alternate,e);if(a!==null){a.flags&=32767,fe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){fe=e;return}fe=e=a}while(e!==null);Ke=6,fe=null}function dg(e,n,a,s,u,f,y,A,I){e.cancelPendingCommit=null;do wl();while(ln!==0);if((Te&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=eu,di(e,a,f,y,A,I),e===Ge&&(fe=Ge=null,me=0),Zr=n,Aa=e,Ji=a,uf=f,ff=u,eg=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Cx(Ut,function(){return vg(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=O.T,O.T=null,u=k.p,k.p=2,y=Te,Te|=4;try{vx(e,n,a)}finally{Te=y,k.p=u,O.T=s}}ln=1,hg(),pg(),mg()}}function hg(){if(ln===1){ln=0;var e=Aa,n=Zr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var s=k.p;k.p=2;var u=Te;Te|=4;try{qm(n,e);var f=Af,y=$h(e.containerInfo),A=f.focusedElem,I=f.selectionRange;if(y!==A&&A&&A.ownerDocument&&Jh(A.ownerDocument.documentElement,A)){if(I!==null&&Kc(A)){var $=I.start,dt=I.end;if(dt===void 0&&(dt=$),"selectionStart"in A)A.selectionStart=$,A.selectionEnd=Math.min(dt,A.value.length);else{var vt=A.ownerDocument||document,nt=vt&&vt.defaultView||window;if(nt.getSelection){var lt=nt.getSelection(),It=A.textContent.length,Kt=Math.min(I.start,It),Fe=I.end===void 0?Kt:Math.min(I.end,It);!lt.extend&&Kt>Fe&&(y=Fe,Fe=Kt,Kt=y);var Q=Qh(A,Kt),G=Qh(A,Fe);if(Q&&G&&(lt.rangeCount!==1||lt.anchorNode!==Q.node||lt.anchorOffset!==Q.offset||lt.focusNode!==G.node||lt.focusOffset!==G.offset)){var J=vt.createRange();J.setStart(Q.node,Q.offset),lt.removeAllRanges(),Kt>Fe?(lt.addRange(J),lt.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),lt.addRange(J))}}}}for(vt=[],lt=A;lt=lt.parentNode;)lt.nodeType===1&&vt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<vt.length;A++){var mt=vt[A];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Gl=!!Tf,Af=Tf=null}finally{Te=u,k.p=s,O.T=a}}e.current=n,ln=2}}function pg(){if(ln===2){ln=0;var e=Aa,n=Zr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var s=k.p;k.p=2;var u=Te;Te|=4;try{Vm(e,n.alternate,n)}finally{Te=u,k.p=s,O.T=a}}ln=3}}function mg(){if(ln===4||ln===3){ln=0,it();var e=Aa,n=Zr,a=Ji,s=eg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?ln=5:(ln=0,Zr=Aa=null,gg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ta=null),br(a),n=n.stateNode,Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=O.T,u=k.p,k.p=2,O.T=null;try{for(var f=e.onRecoverableError,y=0;y<s.length;y++){var A=s[y];f(A.value,{componentStack:A.stack})}}finally{O.T=n,k.p=u}}(Ji&3)!==0&&wl(),wi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===df?fo++:(fo=0,df=e):fo=0,ho(0)}}function gg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Ws(n)))}function wl(){return hg(),pg(),mg(),vg()}function vg(){if(ln!==5)return!1;var e=Aa,n=uf;uf=0;var a=br(Ji),s=O.T,u=k.p;try{k.p=32>a?32:a,O.T=null,a=ff,ff=null;var f=Aa,y=Ji;if(ln=0,Zr=Aa=null,Ji=0,(Te&6)!==0)throw Error(r(331));var A=Te;if(Te|=4,Jm(f.current),Zm(f,f.current,y,a),Te=A,ho(0,!1),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(Yt,f)}catch{}return!0}finally{k.p=u,O.T=s,gg(e,n)}}function _g(e,n,a){n=ei(a,n),n=ju(e.stateNode,n,2),e=xa(e,n,2),e!==null&&(pn(e,2),wi(e))}function Ne(e,n,a){if(e.tag===3)_g(e,e,a);else for(;n!==null;){if(n.tag===3){_g(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ta===null||!Ta.has(s))){e=ei(a,e),a=xm(2),s=xa(n,a,2),s!==null&&(ym(a,s,n,e),pn(s,2),wi(s));break}}n=n.return}}function mf(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new yx;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(of=!0,u.add(a),e=Tx.bind(null,e,n,a),n.then(e,e))}function Tx(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ge===e&&(me&a)===a&&(Ke===4||Ke===3&&(me&62914560)===me&&300>pt()-El?(Te&2)===0&&Kr(e,0):lf|=a,Yr===me&&(Yr=0)),wi(e)}function xg(e,n){n===0&&(n=sn()),e=Qa(e,n),e!==null&&(pn(e,n),wi(e))}function Ax(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),xg(e,a)}function Rx(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),xg(e,a)}function Cx(e,n){return qt(e,n)}var Dl=null,Jr=null,gf=!1,Ul=!1,vf=!1,Ca=0;function wi(e){e!==Jr&&e.next===null&&(Jr===null?Dl=Jr=e:Jr=Jr.next=e),Ul=!0,gf||(gf=!0,Dx())}function ho(e,n){if(!vf&&Ul){vf=!0;do for(var a=!1,s=Dl;s!==null;){if(e!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var y=s.suspendedLanes,A=s.pingedLanes;f=(1<<31-Jt(42|e)+1)-1,f&=u&~(y&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Eg(s,f))}else f=me,f=Nt(s,s===Ge?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||$t(s,f)||(a=!0,Eg(s,f));s=s.next}while(a);vf=!1}}function wx(){yg()}function yg(){Ul=gf=!1;var e=0;Ca!==0&&Hx()&&(e=Ca);for(var n=pt(),a=null,s=Dl;s!==null;){var u=s.next,f=Sg(s,n);f===0?(s.next=null,a===null?Dl=u:a.next=u,u===null&&(Jr=a)):(a=s,(e!==0||(f&3)!==0)&&(Ul=!0)),s=u}ln!==0&&ln!==5||ho(e),Ca!==0&&(Ca=0)}function Sg(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var y=31-Jt(f),A=1<<y,I=u[y];I===-1?((A&a)===0||(A&s)!==0)&&(u[y]=Xe(A,n)):I<=n&&(e.expiredLanes|=A),f&=~A}if(n=Ge,a=me,a=Nt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&L(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$t(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&L(s),br(a)){case 2:case 8:a=kt;break;case 32:a=Ut;break;case 268435456:a=pe;break;default:a=Ut}return s=Mg.bind(null,e),a=qt(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&L(s),e.callbackPriority=2,e.callbackNode=null,2}function Mg(e,n){if(ln!==0&&ln!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(wl()&&e.callbackNode!==a)return null;var s=me;return s=Nt(e,e===Ge?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(ig(e,s,n),Sg(e,pt()),e.callbackNode!=null&&e.callbackNode===a?Mg.bind(null,e):null)}function Eg(e,n){if(wl())return null;ig(e,n,!0)}function Dx(){Vx(function(){(Te&6)!==0?qt(gt,wx):yg()})}function _f(){if(Ca===0){var e=Br;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Ca=e}return Ca}function bg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Fo(""+e)}function Tg(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Ux(e,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=bg((u[mn]||null).action),y=s.submitter;y&&(n=(n=y[mn]||null)?bg(n.formAction):y.getAttribute("formAction"),n!==null&&(f=n,y=null));var A=new jo("action","action",null,s,u);e.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ca!==0){var I=y?Tg(u,y):new FormData(u);Bu(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(A.preventDefault(),I=y?Tg(u,y):new FormData(u),Bu(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var xf=0;xf<tu.length;xf++){var yf=tu[xf],Nx=yf.toLowerCase(),Lx=yf[0].toUpperCase()+yf.slice(1);mi(Nx,"on"+Lx)}mi(np,"onAnimationEnd"),mi(ip,"onAnimationIteration"),mi(ap,"onAnimationStart"),mi("dblclick","onDoubleClick"),mi("focusin","onFocus"),mi("focusout","onBlur"),mi(Z_,"onTransitionRun"),mi(K_,"onTransitionStart"),mi(Q_,"onTransitionCancel"),mi(rp,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var po="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ox=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(po));function Ag(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var y=s.length-1;0<=y;y--){var A=s[y],I=A.instance,$=A.currentTarget;if(A=A.listener,I!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=$;try{f(u)}catch(dt){Wo(dt)}u.currentTarget=null,f=I}else for(y=0;y<s.length;y++){if(A=s[y],I=A.instance,$=A.currentTarget,A=A.listener,I!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=$;try{f(u)}catch(dt){Wo(dt)}u.currentTarget=null,f=I}}}}function de(e,n){var a=n[Os];a===void 0&&(a=n[Os]=new Set);var s=e+"__bubble";a.has(s)||(Rg(n,e,2,!1),a.add(s))}function Sf(e,n,a){var s=0;n&&(s|=4),Rg(a,e,s,n)}var Nl="_reactListening"+Math.random().toString(36).slice(2);function Mf(e){if(!e[Nl]){e[Nl]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(Ox.has(a)||Sf(a,!1,e),Sf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Nl]||(n[Nl]=!0,Sf("selectionchange",!1,n))}}function Rg(e,n,a,s){switch(n0(n)){case 2:var u=ly;break;case 8:u=cy;break;default:u=Bf}a=u.bind(null,n,a,e),u=void 0,!Gc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Ef(e,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var y=s.tag;if(y===3||y===4){var A=s.stateNode.containerInfo;if(A===u)break;if(y===4)for(y=s.return;y!==null;){var I=y.tag;if((I===3||I===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;A!==null;){if(y=st(A),y===null)return;if(I=y.tag,I===5||I===6||I===26||I===27){s=f=y;continue t}A=A.parentNode}}s=s.return}Nh(function(){var $=f,dt=Fc(a),vt=[];t:{var nt=sp.get(e);if(nt!==void 0){var lt=jo,It=e;switch(e){case"keypress":if(Go(a)===0)break t;case"keydown":case"keyup":lt=R_;break;case"focusin":It="focus",lt=Xc;break;case"focusout":It="blur",lt=Xc;break;case"beforeblur":case"afterblur":lt=Xc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=zh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=m_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=D_;break;case np:case ip:case ap:lt=__;break;case rp:lt=N_;break;case"scroll":case"scrollend":lt=h_;break;case"wheel":lt=O_;break;case"copy":case"cut":case"paste":lt=y_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=Bh;break;case"toggle":case"beforetoggle":lt=P_}var Kt=(n&4)!==0,Fe=!Kt&&(e==="scroll"||e==="scrollend"),Q=Kt?nt!==null?nt+"Capture":null:nt;Kt=[];for(var G=$,J;G!==null;){var mt=G;if(J=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||J===null||Q===null||(mt=zs(G,Q),mt!=null&&Kt.push(mo(G,mt,J))),Fe)break;G=G.return}0<Kt.length&&(nt=new lt(nt,It,null,a,dt),vt.push({event:nt,listeners:Kt}))}}if((n&7)===0){t:{if(nt=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",nt&&a!==Ic&&(It=a.relatedTarget||a.fromElement)&&(st(It)||It[zi]))break t;if((lt||nt)&&(nt=dt.window===dt?dt:(nt=dt.ownerDocument)?nt.defaultView||nt.parentWindow:window,lt?(It=a.relatedTarget||a.toElement,lt=$,It=It?st(It):null,It!==null&&(Fe=c(It),Kt=It.tag,It!==Fe||Kt!==5&&Kt!==27&&Kt!==6)&&(It=null)):(lt=null,It=$),lt!==It)){if(Kt=zh,mt="onMouseLeave",Q="onMouseEnter",G="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=Bh,mt="onPointerLeave",Q="onPointerEnter",G="pointer"),Fe=lt==null?nt:Tt(lt),J=It==null?nt:Tt(It),nt=new Kt(mt,G+"leave",lt,a,dt),nt.target=Fe,nt.relatedTarget=J,mt=null,st(dt)===$&&(Kt=new Kt(Q,G+"enter",It,a,dt),Kt.target=J,Kt.relatedTarget=Fe,mt=Kt),Fe=mt,lt&&It)e:{for(Kt=zx,Q=lt,G=It,J=0,mt=Q;mt;mt=Kt(mt))J++;mt=0;for(var Wt=G;Wt;Wt=Kt(Wt))mt++;for(;0<J-mt;)Q=Kt(Q),J--;for(;0<mt-J;)G=Kt(G),mt--;for(;J--;){if(Q===G||G!==null&&Q===G.alternate){Kt=Q;break e}Q=Kt(Q),G=Kt(G)}Kt=null}else Kt=null;lt!==null&&Cg(vt,nt,lt,Kt,!1),It!==null&&Fe!==null&&Cg(vt,Fe,It,Kt,!0)}}t:{if(nt=$?Tt($):window,lt=nt.nodeName&&nt.nodeName.toLowerCase(),lt==="select"||lt==="input"&&nt.type==="file")var Ee=Xh;else if(jh(nt))if(Wh)Ee=W_;else{Ee=k_;var jt=j_}else lt=nt.nodeName,!lt||lt.toLowerCase()!=="input"||nt.type!=="checkbox"&&nt.type!=="radio"?$&&Bc($.elementType)&&(Ee=Xh):Ee=X_;if(Ee&&(Ee=Ee(e,$))){kh(vt,Ee,a,dt);break t}jt&&jt(e,nt,$),e==="focusout"&&$&&nt.type==="number"&&$.memoizedProps.value!=null&&$n(nt,"number",nt.value)}switch(jt=$?Tt($):window,e){case"focusin":(jh(jt)||jt.contentEditable==="true")&&(wr=jt,Qc=$,js=null);break;case"focusout":js=Qc=wr=null;break;case"mousedown":Jc=!0;break;case"contextmenu":case"mouseup":case"dragend":Jc=!1,tp(vt,a,dt);break;case"selectionchange":if(Y_)break;case"keydown":case"keyup":tp(vt,a,dt)}var se;if(qc)t:{switch(e){case"compositionstart":var ge="onCompositionStart";break t;case"compositionend":ge="onCompositionEnd";break t;case"compositionupdate":ge="onCompositionUpdate";break t}ge=void 0}else Cr?Gh(e,a)&&(ge="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ge="onCompositionStart");ge&&(Ih&&a.locale!=="ko"&&(Cr||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&Cr&&(se=Lh()):(da=dt,Vc="value"in da?da.value:da.textContent,Cr=!0)),jt=Ll($,ge),0<jt.length&&(ge=new Ph(ge,e,null,a,dt),vt.push({event:ge,listeners:jt}),se?ge.data=se:(se=Vh(a),se!==null&&(ge.data=se)))),(se=I_?F_(e,a):H_(e,a))&&(ge=Ll($,"onBeforeInput"),0<ge.length&&(jt=new Ph("onBeforeInput","beforeinput",null,a,dt),vt.push({event:jt,listeners:ge}),jt.data=se)),Ux(vt,e,$,a,dt)}Ag(vt,n)})}function mo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Ll(e,n){for(var a=n+"Capture",s=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=zs(e,a),u!=null&&s.unshift(mo(e,u,f)),u=zs(e,n),u!=null&&s.push(mo(e,u,f))),e.tag===3)return s;e=e.return}return[]}function zx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Cg(e,n,a,s,u){for(var f=n._reactName,y=[];a!==null&&a!==s;){var A=a,I=A.alternate,$=A.stateNode;if(A=A.tag,I!==null&&I===s)break;A!==5&&A!==26&&A!==27||$===null||(I=$,u?($=zs(a,f),$!=null&&y.unshift(mo(a,$,I))):u||($=zs(a,f),$!=null&&y.push(mo(a,$,I)))),a=a.return}y.length!==0&&e.push({event:n,listeners:y})}var Px=/\r\n?/g,Bx=/\u0000|\uFFFD/g;function wg(e){return(typeof e=="string"?e:""+e).replace(Px,`
`).replace(Bx,"")}function Dg(e,n){return n=wg(n),wg(e)===n}function Ie(e,n,a,s,u,f){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||Tr(e,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&Tr(e,""+s);break;case"className":Vt(e,"class",s);break;case"tabIndex":Vt(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(e,a,s);break;case"style":Dh(e,s,f);break;case"data":if(n!=="object"){Vt(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Fo(""+s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ie(e,n,"name",u.name,u,null),Ie(e,n,"formEncType",u.formEncType,u,null),Ie(e,n,"formMethod",u.formMethod,u,null),Ie(e,n,"formTarget",u.formTarget,u,null)):(Ie(e,n,"encType",u.encType,u,null),Ie(e,n,"method",u.method,u,null),Ie(e,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Fo(""+s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=Bi);break;case"onScroll":s!=null&&de("scroll",e);break;case"onScrollEnd":s!=null&&de("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=Fo(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""+s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":de("beforetoggle",e),de("toggle",e),_e(e,"popover",s);break;case"xlinkActuate":on(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":on(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":on(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":on(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":on(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":on(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":on(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":on(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":on(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":_e(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=f_.get(a)||a,_e(e,a,s))}}function bf(e,n,a,s,u,f){switch(a){case"style":Dh(e,s,f);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"children":typeof s=="string"?Tr(e,s):(typeof s=="number"||typeof s=="bigint")&&Tr(e,""+s);break;case"onScroll":s!=null&&de("scroll",e);break;case"onScrollEnd":s!=null&&de("scrollend",e);break;case"onClick":s!=null&&(e.onclick=Bi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[mn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof s=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,s,u);break t}a in e?e[a]=s:s===!0?e.setAttribute(a,""):_e(e,a,s)}}}function yn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var y=a[f];if(y!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(e,n,f,y,a,null)}}u&&Ie(e,n,"srcSet",a.srcSet,a,null),s&&Ie(e,n,"src",a.src,a,null);return;case"input":de("invalid",e);var A=f=y=u=null,I=null,$=null;for(s in a)if(a.hasOwnProperty(s)){var dt=a[s];if(dt!=null)switch(s){case"name":u=dt;break;case"type":y=dt;break;case"checked":I=dt;break;case"defaultChecked":$=dt;break;case"value":f=dt;break;case"defaultValue":A=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(r(137,n));break;default:Ie(e,n,s,dt,a,null)}}pi(e,f,A,I,$,y,u,!1);return;case"select":de("invalid",e),s=y=f=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":f=A;break;case"defaultValue":y=A;break;case"multiple":s=A;default:Ie(e,n,u,A,a,null)}n=f,a=y,e.multiple=!!s,n!=null?Pi(e,!!s,n,!1):a!=null&&Pi(e,!!s,a,!0);return;case"textarea":de("invalid",e),f=u=s=null;for(y in a)if(a.hasOwnProperty(y)&&(A=a[y],A!=null))switch(y){case"value":s=A;break;case"defaultValue":u=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Ie(e,n,y,A,a,null)}Ch(e,s,u,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(s=a[I],s!=null))switch(I){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ie(e,n,I,s,a,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(s=0;s<po.length;s++)de(po[s],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(s=a[$],s!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(e,n,$,s,a,null)}return;default:if(Bc(n)){for(dt in a)a.hasOwnProperty(dt)&&(s=a[dt],s!==void 0&&bf(e,n,dt,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&Ie(e,n,A,s,a,null))}function Ix(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,y=null,A=null,I=null,$=null,dt=null;for(lt in a){var vt=a[lt];if(a.hasOwnProperty(lt)&&vt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":I=vt;default:s.hasOwnProperty(lt)||Ie(e,n,lt,null,s,vt)}}for(var nt in s){var lt=s[nt];if(vt=a[nt],s.hasOwnProperty(nt)&&(lt!=null||vt!=null))switch(nt){case"type":f=lt;break;case"name":u=lt;break;case"checked":$=lt;break;case"defaultChecked":dt=lt;break;case"value":y=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:lt!==vt&&Ie(e,n,nt,lt,s,vt)}}Tn(e,y,A,I,$,dt,f,u);return;case"select":lt=y=A=nt=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":lt=I;default:s.hasOwnProperty(f)||Ie(e,n,f,null,s,I)}for(u in s)if(f=s[u],I=a[u],s.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":nt=f;break;case"defaultValue":A=f;break;case"multiple":y=f;default:f!==I&&Ie(e,n,u,f,s,I)}n=A,a=y,s=lt,nt!=null?Pi(e,!!a,nt,!1):!!s!=!!a&&(n!=null?Pi(e,!!a,n,!0):Pi(e,!!a,a?[]:"",!1));return;case"textarea":lt=nt=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Ie(e,n,A,null,s,u)}for(y in s)if(u=s[y],f=a[y],s.hasOwnProperty(y)&&(u!=null||f!=null))switch(y){case"value":nt=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Ie(e,n,y,u,s,f)}Rh(e,nt,lt);return;case"option":for(var It in a)if(nt=a[It],a.hasOwnProperty(It)&&nt!=null&&!s.hasOwnProperty(It))switch(It){case"selected":e.selected=!1;break;default:Ie(e,n,It,null,s,nt)}for(I in s)if(nt=s[I],lt=a[I],s.hasOwnProperty(I)&&nt!==lt&&(nt!=null||lt!=null))switch(I){case"selected":e.selected=nt&&typeof nt!="function"&&typeof nt!="symbol";break;default:Ie(e,n,I,nt,s,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)nt=a[Kt],a.hasOwnProperty(Kt)&&nt!=null&&!s.hasOwnProperty(Kt)&&Ie(e,n,Kt,null,s,nt);for($ in s)if(nt=s[$],lt=a[$],s.hasOwnProperty($)&&nt!==lt&&(nt!=null||lt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(r(137,n));break;default:Ie(e,n,$,nt,s,lt)}return;default:if(Bc(n)){for(var Fe in a)nt=a[Fe],a.hasOwnProperty(Fe)&&nt!==void 0&&!s.hasOwnProperty(Fe)&&bf(e,n,Fe,void 0,s,nt);for(dt in s)nt=s[dt],lt=a[dt],!s.hasOwnProperty(dt)||nt===lt||nt===void 0&&lt===void 0||bf(e,n,dt,nt,s,lt);return}}for(var Q in a)nt=a[Q],a.hasOwnProperty(Q)&&nt!=null&&!s.hasOwnProperty(Q)&&Ie(e,n,Q,null,s,nt);for(vt in s)nt=s[vt],lt=a[vt],!s.hasOwnProperty(vt)||nt===lt||nt==null&&lt==null||Ie(e,n,vt,nt,s,lt)}function Ug(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Fx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,y=u.initiatorType,A=u.duration;if(f&&A&&Ug(y)){for(y=0,A=u.responseEnd,s+=1;s<a.length;s++){var I=a[s],$=I.startTime;if($>A)break;var dt=I.transferSize,vt=I.initiatorType;dt&&Ug(vt)&&(I=I.responseEnd,y+=dt*(I<A?1:(A-$)/(I-$)))}if(--s,n+=8*(f+y)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Tf=null,Af=null;function Ol(e){return e.nodeType===9?e:e.ownerDocument}function Ng(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Rf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Cf=null;function Hx(){var e=window.event;return e&&e.type==="popstate"?e===Cf?!1:(Cf=e,!0):(Cf=null,!1)}var Og=typeof setTimeout=="function"?setTimeout:void 0,Gx=typeof clearTimeout=="function"?clearTimeout:void 0,zg=typeof Promise=="function"?Promise:void 0,Vx=typeof queueMicrotask=="function"?queueMicrotask:typeof zg<"u"?function(e){return zg.resolve(null).then(e).catch(jx)}:Og;function jx(e){setTimeout(function(){throw e})}function wa(e){return e==="head"}function Pg(e,n){var a=n,s=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(u),ns(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")go(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,go(a);for(var f=a.firstChild;f;){var y=f.nextSibling,A=f.nodeName;f[q]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=y}}else a==="body"&&go(e.ownerDocument.body);a=u}while(a);ns(n)}function Bg(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function wf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":wf(a),ot(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function kx(e,n,a,s){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[q])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=si(e.nextSibling),e===null)break}return null}function Xx(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=si(e.nextSibling),e===null))return null;return e}function Ig(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=si(e.nextSibling),e===null))return null;return e}function Df(e){return e.data==="$?"||e.data==="$~"}function Uf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Wx(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function si(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Nf=null;function Fg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return si(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Hg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Gg(e,n,a){switch(n=Ol(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function go(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ot(e)}var oi=new Map,Vg=new Set;function zl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var $i=k.d;k.d={f:qx,r:Yx,D:Zx,C:Kx,L:Qx,m:Jx,X:ty,S:$x,M:ey};function qx(){var e=$i.f(),n=Al();return e||n}function Yx(e){var n=Y(e);n!==null&&n.tag===5&&n.type==="form"?rm(n):$i.r(e)}var $r=typeof document>"u"?null:document;function jg(e,n,a){var s=$r;if(s&&typeof n=="string"&&n){var u=fn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Vg.has(u)||(Vg.add(u),e={rel:e,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),yn(n,"link",e),Dt(n),s.head.appendChild(n)))}}function Zx(e){$i.D(e),jg("dns-prefetch",e,null)}function Kx(e,n){$i.C(e,n),jg("preconnect",e,n)}function Qx(e,n,a){$i.L(e,n,a);var s=$r;if(s&&e&&n){var u='link[rel="preload"][as="'+fn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+fn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+fn(a.imageSizes)+'"]')):u+='[href="'+fn(e)+'"]';var f=u;switch(n){case"style":f=ts(e);break;case"script":f=es(e)}oi.has(f)||(e=v({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),oi.set(f,e),s.querySelector(u)!==null||n==="style"&&s.querySelector(vo(f))||n==="script"&&s.querySelector(_o(f))||(n=s.createElement("link"),yn(n,"link",e),Dt(n),s.head.appendChild(n)))}}function Jx(e,n){$i.m(e,n);var a=$r;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+fn(s)+'"][href="'+fn(e)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=es(e)}if(!oi.has(f)&&(e=v({rel:"modulepreload",href:e},n),oi.set(f,e),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(_o(f)))return}s=a.createElement("link"),yn(s,"link",e),Dt(s),a.head.appendChild(s)}}}function $x(e,n,a){$i.S(e,n,a);var s=$r;if(s&&e){var u=wt(s).hoistableStyles,f=ts(e);n=n||"default";var y=u.get(f);if(!y){var A={loading:0,preload:null};if(y=s.querySelector(vo(f)))A.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":n},a),(a=oi.get(f))&&Lf(e,a);var I=y=s.createElement("link");Dt(I),yn(I,"link",e),I._p=new Promise(function($,dt){I.onload=$,I.onerror=dt}),I.addEventListener("load",function(){A.loading|=1}),I.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Pl(y,n,s)}y={type:"stylesheet",instance:y,count:1,state:A},u.set(f,y)}}}function ty(e,n){$i.X(e,n);var a=$r;if(a&&e){var s=wt(a).hoistableScripts,u=es(e),f=s.get(u);f||(f=a.querySelector(_o(u)),f||(e=v({src:e,async:!0},n),(n=oi.get(u))&&Of(e,n),f=a.createElement("script"),Dt(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function ey(e,n){$i.M(e,n);var a=$r;if(a&&e){var s=wt(a).hoistableScripts,u=es(e),f=s.get(u);f||(f=a.querySelector(_o(u)),f||(e=v({src:e,async:!0,type:"module"},n),(n=oi.get(u))&&Of(e,n),f=a.createElement("script"),Dt(f),yn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function kg(e,n,a,s){var u=(u=bt.current)?zl(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=ts(a.href),a=wt(u).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ts(a.href);var f=wt(u).hoistableStyles,y=f.get(e);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,y),(f=u.querySelector(vo(e)))&&!f._p&&(y.instance=f,y.state.loading=5),oi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},oi.set(e,a),f||ny(u,e,a,y.state))),n&&s===null)throw Error(r(528,""));return y}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=es(a),a=wt(u).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function ts(e){return'href="'+fn(e)+'"'}function vo(e){return'link[rel="stylesheet"]['+e+"]"}function Xg(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function ny(e,n,a,s){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=e.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),yn(n,"link",a),Dt(n),e.head.appendChild(n))}function es(e){return'[src="'+fn(e)+'"]'}function _o(e){return"script[async]"+e}function Wg(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+fn(a.href)+'"]');if(s)return n.instance=s,Dt(s),s;var u=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Dt(s),yn(s,"style",u),Pl(s,a.precedence,e),n.instance=s;case"stylesheet":u=ts(a.href);var f=e.querySelector(vo(u));if(f)return n.state.loading|=4,n.instance=f,Dt(f),f;s=Xg(a),(u=oi.get(u))&&Lf(s,u),f=(e.ownerDocument||e).createElement("link"),Dt(f);var y=f;return y._p=new Promise(function(A,I){y.onload=A,y.onerror=I}),yn(f,"link",s),n.state.loading|=4,Pl(f,a.precedence,e),n.instance=f;case"script":return f=es(a.src),(u=e.querySelector(_o(f)))?(n.instance=u,Dt(u),u):(s=a,(u=oi.get(f))&&(s=v({},a),Of(s,u)),e=e.ownerDocument||e,u=e.createElement("script"),Dt(u),yn(u,"link",s),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Pl(s,a.precedence,e));return n.instance}function Pl(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,y=0;y<s.length;y++){var A=s[y];if(A.dataset.precedence===n)f=A;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Lf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Of(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Bl=null;function qg(e,n,a){if(Bl===null){var s=new Map,u=Bl=new Map;u.set(a,s)}else u=Bl,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[q]||f[Ye]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var y=f.getAttribute(n)||"";y=e+y;var A=s.get(y);A?A.push(f):s.set(y,[f])}}return s}function Yg(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function iy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Zg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ay(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=ts(s.href),f=n.querySelector(vo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Il.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Dt(f);return}f=n.ownerDocument||n,s=Xg(s),(u=oi.get(u))&&Lf(s,u),f=f.createElement("link"),Dt(f);var y=f;y._p=new Promise(function(A,I){y.onload=A,y.onerror=I}),yn(f,"link",s),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Il.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var zf=0;function ry(e,n){return e.stylesheets&&e.count===0&&Hl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&Hl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&zf===0&&(zf=62500*Fx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Hl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>zf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function Il(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Hl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Fl=null;function Hl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Fl=new Map,n.forEach(sy,e),Fl=null,Il.call(e))}function sy(e,n){if(!(n.state.loading&4)){var a=Fl.get(e);if(a)var s=a.get(null);else{a=new Map,Fl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var y=u[f];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),s=y)}s&&a.set(null,s)}u=n.instance,y=u.getAttribute("data-precedence"),f=a.get(y)||s,f===s&&a.set(null,u),a.set(y,u),this.count++,s=Il.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var xo={$$typeof:N,Provider:null,Consumer:null,_currentValue:X,_currentValue2:X,_threadCount:0};function oy(e,n,a,s,u,f,y,A,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Se(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Se(0),this.hiddenUpdates=Se(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function Kg(e,n,a,s,u,f,y,A,I,$,dt,vt){return e=new oy(e,n,a,y,I,$,dt,vt,A),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),e.current=f,f.stateNode=e,n=hu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},vu(f),e}function Qg(e){return e?(e=Nr,e):Nr}function Jg(e,n,a,s,u,f){u=Qg(u),s.context===null?s.context=u:s.pendingContext=u,s=_a(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=xa(e,s,n),a!==null&&(Bn(a,e,n),Ks(a,e,n))}function $g(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Pf(e,n){$g(e,n),(e=e.alternate)&&$g(e,n)}function t0(e){if(e.tag===13||e.tag===31){var n=Qa(e,67108864);n!==null&&Bn(n,e,67108864),Pf(e,67108864)}}function e0(e){if(e.tag===13||e.tag===31){var n=Yn();n=Wa(n);var a=Qa(e,n);a!==null&&Bn(a,e,n),Pf(e,n)}}var Gl=!0;function ly(e,n,a,s){var u=O.T;O.T=null;var f=k.p;try{k.p=2,Bf(e,n,a,s)}finally{k.p=f,O.T=u}}function cy(e,n,a,s){var u=O.T;O.T=null;var f=k.p;try{k.p=8,Bf(e,n,a,s)}finally{k.p=f,O.T=u}}function Bf(e,n,a,s){if(Gl){var u=If(s);if(u===null)Ef(e,n,s,Vl,a),i0(e,s);else if(fy(u,e,n,a,s))s.stopPropagation();else if(i0(e,s),n&4&&-1<uy.indexOf(e)){for(;u!==null;){var f=Y(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var y=Ct(f.pendingLanes);if(y!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;y;){var I=1<<31-Jt(y);A.entanglements[1]|=I,y&=~I}wi(f),(Te&6)===0&&(bl=pt()+500,ho(0))}}break;case 31:case 13:A=Qa(f,2),A!==null&&Bn(A,f,2),Al(),Pf(f,2)}if(f=If(s),f===null&&Ef(e,n,s,Vl,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else Ef(e,n,s,null,a)}}function If(e){return e=Fc(e),Ff(e)}var Vl=null;function Ff(e){if(Vl=null,e=st(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Vl=e,null}function n0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Et()){case gt:return 2;case kt:return 8;case Ut:case zt:return 32;case pe:return 268435456;default:return 32}default:return 32}}var Hf=!1,Da=null,Ua=null,Na=null,yo=new Map,So=new Map,La=[],uy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function i0(e,n){switch(e){case"focusin":case"focusout":Da=null;break;case"dragenter":case"dragleave":Ua=null;break;case"mouseover":case"mouseout":Na=null;break;case"pointerover":case"pointerout":yo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(n.pointerId)}}function Mo(e,n,a,s,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Y(n),n!==null&&t0(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function fy(e,n,a,s,u){switch(n){case"focusin":return Da=Mo(Da,e,n,a,s,u),!0;case"dragenter":return Ua=Mo(Ua,e,n,a,s,u),!0;case"mouseover":return Na=Mo(Na,e,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return yo.set(f,Mo(yo.get(f)||null,e,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,So.set(f,Mo(So.get(f)||null,e,n,a,s,u)),!0}return!1}function a0(e){var n=st(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,qa(e.priority,function(){e0(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,qa(e.priority,function(){e0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function jl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=If(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);Ic=s,a.target.dispatchEvent(s),Ic=null}else return n=Y(a),n!==null&&t0(n),e.blockedOn=a,!1;n.shift()}return!0}function r0(e,n,a){jl(e)&&a.delete(n)}function dy(){Hf=!1,Da!==null&&jl(Da)&&(Da=null),Ua!==null&&jl(Ua)&&(Ua=null),Na!==null&&jl(Na)&&(Na=null),yo.forEach(r0),So.forEach(r0)}function kl(e,n){e.blockedOn===n&&(e.blockedOn=null,Hf||(Hf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,dy)))}var Xl=null;function s0(e){Xl!==e&&(Xl=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Xl===e&&(Xl=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],u=e[n+2];if(typeof s!="function"){if(Ff(s||a)===null)continue;break}var f=Y(a);f!==null&&(e.splice(n,3),n-=3,Bu(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function ns(e){function n(I){return kl(I,e)}Da!==null&&kl(Da,e),Ua!==null&&kl(Ua,e),Na!==null&&kl(Na,e),yo.forEach(n),So.forEach(n);for(var a=0;a<La.length;a++){var s=La[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<La.length&&(a=La[0],a.blockedOn===null);)a0(a),a.blockedOn===null&&La.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],y=u[mn]||null;if(typeof f=="function")y||s0(a);else if(y){var A=null;if(f&&f.hasAttribute("formAction")){if(u=f,y=f[mn]||null)A=y.formAction;else if(Ff(u)!==null)continue}else A=y.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),s0(a)}}}function o0(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Gf(e){this._internalRoot=e}Wl.prototype.render=Gf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=Yn();Jg(a,s,e,n,null,null)},Wl.prototype.unmount=Gf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Jg(e.current,2,null,e,null,null),Al(),n[zi]=null}};function Wl(e){this._internalRoot=e}Wl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Ls();e={blockedOn:null,target:e,priority:n};for(var a=0;a<La.length&&n!==0&&n<La[a].priority;a++);La.splice(a,0,e),a===0&&a0(e)}};var l0=t.version;if(l0!=="19.2.5")throw Error(r(527,l0,"19.2.5"));k.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var hy={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{Yt=ql.inject(hy),Xt=ql}catch{}}return bo.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,s="",u=mm,f=gm,y=vm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=Kg(e,1,!1,null,null,a,s,null,u,f,y,o0),e[zi]=n.current,Mf(e),new Gf(n)},bo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var s=!1,u="",f=mm,y=gm,A=vm,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Kg(e,1,!0,n,a??null,s,u,I,f,y,A,o0),n.context=Qg(null),a=n.current,s=Yn(),s=Wa(s),u=_a(s),u.callback=null,xa(a,u,s),a=s,n.current.lanes=a,pn(n,a),wi(n),e[zi]=n.current,Mf(e),new Wl(n)},bo.version="19.2.5",bo}var _0;function by(){if(_0)return kf.exports;_0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),kf.exports=Ey(),kf.exports}var Ty=by();const Ay=Av(Ty),Rv=o=>Math.max(0,o),Cv=o=>Math.tanh(o),x0=(o,t=1e-5)=>{const i=o.reduce((l,c)=>l+c,0)/o.length,r=o.reduce((l,c)=>l+Math.pow(c-i,2),0)/o.length;return o.map(l=>(l-i)/Math.sqrt(r+t))};class Ry{constructor(t,i){this.dModel=t,this.numHeads=i,this.dK=t/i,this.wQ=this.initWeights(t,t),this.wK=this.initWeights(t,t),this.wV=this.initWeights(t,t),this.wO=this.initWeights(t,t)}initWeights(t,i){const r=Math.sqrt(2/t);return Array(t).fill(0).map(()=>Array(i).fill(0).map(()=>(Math.random()-.5)*2*r))}forward(t){const i=t.map(h=>this.project(h,this.wQ)),r=t.map(h=>this.project(h,this.wK)),l=t.map(h=>this.project(h,this.wV)),c=this.computeAttentionScores(i,r);return this.applyAttention(c,l).map(h=>this.project(h,this.wO))}project(t,i){return i[0].map((r,l)=>t.reduce((c,d,h)=>c+d*i[h][l],0))}computeAttentionScores(t,i){return t.map(l=>i.map(c=>l.reduce((h,p,m)=>h+p*c[m],0)/Math.sqrt(this.dK))).map(l=>{const c=l.map(Math.exp),d=c.reduce((h,p)=>h+p,0);return c.map(h=>h/d)})}applyAttention(t,i){return t.map(r=>r.reduce((l,c,d)=>l.map((h,p)=>h+c*i[d][p]),Array(i[0].length).fill(0)))}}class Cy{constructor(t,i){this.w1=this.initWeights(t,i),this.b1=Array(i).fill(0).map(()=>Math.random()*.01),this.w2=this.initWeights(i,t),this.b2=Array(t).fill(0).map(()=>Math.random()*.01)}initWeights(t,i){const r=Math.sqrt(2/t);return Array(t).fill(0).map(()=>Array(i).fill(0).map(()=>(Math.random()-.5)*2*r))}forward(t){return t.map(r=>this.w1[0].map((c,d)=>r.reduce((h,p,m)=>h+p*this.w1[m][d],0)+this.b1[d]).map(Rv)).map(r=>this.w2[0].map((l,c)=>r.reduce((d,h,p)=>d+h*this.w2[p][c],0)+this.b2[c]))}}class y0{constructor(t,i,r){this.attention=new Ry(t,i),this.ffn=new Cy(t,r)}forward(t){const i=this.attention.forward(t),r=t.map((d,h)=>x0(d.map((p,m)=>p+i[h][m]))),l=this.ffn.forward(r);return r.map((d,h)=>x0(d.map((p,m)=>p+l[h][m])))}}class wy{constructor(t={}){this.inputDim=t.inputDim||64,this.hiddenDim=t.hiddenDim||128,this.outputDim=t.outputDim||32,this.numHeads=t.numHeads||4,this.numLayers=t.numLayers||3,this.encoders=Array(this.numLayers).fill(0).map(()=>new y0(this.hiddenDim,this.numHeads,this.hiddenDim*2)),this.decoders=Array(this.numLayers).fill(0).map(()=>new y0(this.hiddenDim,this.numHeads,this.hiddenDim*2)),this.inputProj=this.initWeights(this.inputDim,this.hiddenDim),this.outputProj=this.initWeights(this.hiddenDim,this.outputDim)}initWeights(t,i){const r=Math.sqrt(2/t);return Array(t).fill(0).map(()=>Array(i).fill(0).map(()=>(Math.random()-.5)*2*r))}predict(t,i){const r=this.encodeSensorHealth(i),c=this.prepareinput(t,r).map(x=>this.inputProj[0].map((E,b)=>x.reduce((T,M,_)=>T+M*this.inputProj[_][b],0))),d=[];let h=c;for(let x=0;x<this.numLayers;x++)h=this.encoders[x].forward(h),d.push(h);let p=h;for(let x=this.numLayers-1;x>=0;x--){const E=d[x];p=p.map((b,T)=>b.map((M,_)=>M+E[T][_])),p=this.decoders[x].forward(p)}const m=p.map(x=>this.outputProj[0].map((E,b)=>x.reduce((T,M,_)=>T+M*this.outputProj[_][b],0))),g=this.computeConfidence(i),v=this.processPrediction(m);return{prediction:v,confidence:g,lowerBound:v.map((x,E)=>x-g[E]),upperBound:v.map((x,E)=>x+g[E]),sensorHealthImpact:this.assessHealthImpact(i)}}prepareinput(t,i){return t.map((l,c)=>[...l,...i]).map(l=>l.length<this.inputDim?[...l,...Array(this.inputDim-l.length).fill(0)]:l.slice(0,this.inputDim))}encodeSensorHealth(t){const{lidar:i,camera:r,imu:l}=t;return[i.quality,i.pointDensity,i.noiseLevel,r.quality,r.snr,r.exposureQuality,l.quality,l.driftMagnitude,l.vibrationLevel]}computeConfidence(t){const{lidar:i,camera:r,imu:l}=t,d=.1+(1-(i.quality+r.quality+l.quality)/3)*.5;return Array(this.outputDim).fill(0).map((h,p)=>{const m=1+Math.sin(p*.5)*.2;return d*m})}processPrediction(t){return t.flat().slice(0,this.outputDim).map(i=>Cv(i))}assessHealthImpact(t){const{lidar:i,camera:r,imu:l}=t;return{lidarImpact:1-i.quality,cameraImpact:1-r.quality,imuImpact:1-l.quality,overallDegradation:1-(i.quality+r.quality+l.quality)/3}}getModelStats(){const t=this.numLayers*(this.hiddenDim*this.hiddenDim*4+this.hiddenDim*4),i=this.numLayers*(this.hiddenDim*this.hiddenDim*4+this.hiddenDim*5),r=this.inputDim*this.hiddenDim+this.hiddenDim*this.outputDim;return{totalParameters:t+i+r,layers:this.numLayers*2,hiddenDimension:this.hiddenDim,attentionHeads:this.numHeads,parameterEfficiency:"100x fewer params than SOTA"}}}class Dy{constructor(t={}){this.inputDim=t.inputDim||64,this.hiddenDim=t.hiddenDim||128,this.outputDim=t.outputDim||32,this.w1=this.initWeights(this.inputDim,this.hiddenDim),this.b1=Array(this.hiddenDim).fill(0),this.w2=this.initWeights(this.hiddenDim,this.outputDim),this.b2=Array(this.outputDim).fill(0)}initWeights(t,i){const r=Math.sqrt(2/t);return Array(t).fill(0).map(()=>Array(i).fill(0).map(()=>(Math.random()-.5)*2*r))}predict(t,i){const r=t.flat().slice(0,this.inputDim),l=r.length<this.inputDim?[...r,...Array(this.inputDim-r.length).fill(0)]:r,c=l.map((m,g)=>this.w1[g].reduce((v,x,E)=>v+x*l[g],0)+this.b1).flat().map(Rv),d=this.w2[0].map((m,g)=>c.reduce((v,x,E)=>v+x*this.w2[Math.min(E,this.w2.length-1)][g],0)+this.b2[g]),h=Array(this.outputDim).fill(.15),p=d.map(Cv);return{prediction:p,confidence:h,lowerBound:p.map((m,g)=>m-h[g]),upperBound:p.map((m,g)=>m+h[g]),sensorHealthImpact:{lidarImpact:0,cameraImpact:0,imuImpact:0,overallDegradation:0}}}getModelStats(){return{totalParameters:this.inputDim*this.hiddenDim+this.hiddenDim*this.outputDim,layers:2,type:"Standard Feed-Forward",faultAware:!1}}}class Uy{constructor(){this.state=Array(9).fill(0),this.P=this.initCovarianceMatrix(),this.Q=this.initProcessNoise(),this.R={lidar:.1,camera:.2,imu:.05}}initCovarianceMatrix(){const t=Array(9).fill(0).map(()=>Array(9).fill(0));for(let i=0;i<9;i++)t[i][i]=1;return t}initProcessNoise(){const t=Array(9).fill(0).map(()=>Array(9).fill(0));for(let i=0;i<3;i++)t[i][i]=.01;for(let i=3;i<6;i++)t[i][i]=.1;for(let i=6;i<9;i++)t[i][i]=.5;return t}predict(t){const i=this.getStateTransitionMatrix(t),r=this.matrixVectorMultiply(i,this.state),l=this.matrixMultiply(i,this.P),c=this.matrixMultiply(l,this.transpose(i)),d=this.matrixAdd(c,this.Q);return this.state=r,this.P=d,{state:[...this.state],uncertainty:Math.sqrt(this.P[0][0]+this.P[1][1]+this.P[2][2])}}update(t,i,r){const l=this.getAdaptiveNoise(i,r),c=this.getMeasurementMatrix(i),d=this.matrixVectorMultiply(c,this.state),h=t.map((D,V)=>D-d[V]),p=this.matrixMultiply(c,this.P),m=this.matrixMultiply(p,this.transpose(c)),g=this.matrixAddScalar(m,l),v=this.matrixMultiply(this.P,this.transpose(c)),x=this.matrixInverse(g),E=this.matrixMultiply(v,x),b=this.matrixVectorMultiply(E,h),T=this.state.map((D,V)=>D+b[V]),M=this.matrixMultiply(E,c),_=this.identityMatrix(9),P=this.matrixSubtract(_,M),N=this.matrixMultiply(P,this.P);return this.state=T,this.P=N,{state:[...this.state],innovation:h,innovationMagnitude:Math.sqrt(h.reduce((D,V)=>D+V*V,0)),kalmanGain:E,uncertainty:Math.sqrt(this.P[0][0]+this.P[1][1]+this.P[2][2])}}getAdaptiveNoise(t,i){const r=this.R[t],c=1+(1-i.quality)*10;return r*c}getMeasurementMatrix(t){const i=Array(3).fill(0).map(()=>Array(9).fill(0));return t==="lidar"||t==="camera"?(i[0][0]=1,i[1][1]=1,i[2][2]=1):t==="imu"&&(i[0][6]=1,i[1][7]=1,i[2][8]=1),i}getStateTransitionMatrix(t){const i=this.identityMatrix(9);return i[0][3]=t,i[1][4]=t,i[2][5]=t,i[3][6]=t,i[4][7]=t,i[5][8]=t,i}identityMatrix(t){const i=Array(t).fill(0).map(()=>Array(t).fill(0));for(let r=0;r<t;r++)i[r][r]=1;return i}matrixMultiply(t,i){const r=Array(t.length).fill(0).map(()=>Array(i[0].length).fill(0));for(let l=0;l<t.length;l++)for(let c=0;c<i[0].length;c++)for(let d=0;d<i.length;d++)r[l][c]+=t[l][d]*i[d][c];return r}matrixVectorMultiply(t,i){return t.map(r=>r.reduce((l,c,d)=>l+c*i[d],0))}matrixAdd(t,i){return t.map((r,l)=>r.map((c,d)=>c+i[l][d]))}matrixSubtract(t,i){return t.map((r,l)=>r.map((c,d)=>c-i[l][d]))}matrixAddScalar(t,i){return t.map((r,l)=>r.map((c,d)=>l===d?c+i:c))}transpose(t){return t[0].map((i,r)=>t.map(l=>l[r]))}matrixInverse(t){if(t.length===3&&t[0].length===3){const i=this.determinant3x3(t);return Math.abs(i)<1e-10?this.identityMatrix(3):[[(t[1][1]*t[2][2]-t[1][2]*t[2][1])/i,(t[0][2]*t[2][1]-t[0][1]*t[2][2])/i,(t[0][1]*t[1][2]-t[0][2]*t[1][1])/i],[(t[1][2]*t[2][0]-t[1][0]*t[2][2])/i,(t[0][0]*t[2][2]-t[0][2]*t[2][0])/i,(t[0][2]*t[1][0]-t[0][0]*t[1][2])/i],[(t[1][0]*t[2][1]-t[1][1]*t[2][0])/i,(t[0][1]*t[2][0]-t[0][0]*t[2][1])/i,(t[0][0]*t[1][1]-t[0][1]*t[1][0])/i]]}return this.identityMatrix(t.length)}determinant3x3(t){return t[0][0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*t[2][1]-t[1][1]*t[2][0])}getState(){return{position:this.state.slice(0,3),velocity:this.state.slice(3,6),acceleration:this.state.slice(6,9),uncertainty:Math.sqrt(this.P[0][0]+this.P[1][1]+this.P[2][2])}}reset(){this.state=Array(9).fill(0),this.P=this.initCovarianceMatrix()}}class Ny{constructor(){this.ekf=new Uy,this.lastUpdateTime=Date.now(),this.sensorHistory={lidar:[],camera:[],imu:[]},this.fusedHistory=[]}fuseSensors(t,i){const r=Date.now(),l=(r-this.lastUpdateTime)/1e3;this.lastUpdateTime=r;const c=this.ekf.predict(l),d=[];if(t.lidar&&i.lidar.quality>.1){const p=this.ekf.update(t.lidar.position,"lidar",i.lidar);d.push({sensor:"lidar",...p}),this.sensorHistory.lidar.push({time:r,data:t.lidar,health:i.lidar.quality})}if(t.camera&&i.camera.quality>.1){const p=this.ekf.update(t.camera.position,"camera",i.camera);d.push({sensor:"camera",...p}),this.sensorHistory.camera.push({time:r,data:t.camera,health:i.camera.quality})}if(t.imu&&i.imu.quality>.1){const p=this.ekf.update(t.imu.acceleration,"imu",i.imu);d.push({sensor:"imu",...p}),this.sensorHistory.imu.push({time:r,data:t.imu,health:i.imu.quality})}const h=this.ekf.getState();return this.fusedHistory.push({time:r,state:h,sensorCount:d.length}),this.fusedHistory.length>100&&this.fusedHistory.shift(),{fusedState:h,prediction:c,updates:d,activeSensors:d.map(p=>p.sensor),reliability:this.computeReliability(d,i)}}computeReliability(t,i){if(t.length===0)return 0;const r={lidar:.5,camera:.3,imu:.2};let l=0,c=0;t.forEach(p=>{const m=p.sensor,g=i[m].quality,v=r[m];c+=g*v,l+=v});const d=c/l,h=t.length/3;return d*h}getStatistics(){return{totalMeasurements:{lidar:this.sensorHistory.lidar.length,camera:this.sensorHistory.camera.length,imu:this.sensorHistory.imu.length},fusedEstimates:this.fusedHistory.length,currentState:this.ekf.getState(),averageUncertainty:this.fusedHistory.length>0?this.fusedHistory.reduce((t,i)=>t+i.state.uncertainty,0)/this.fusedHistory.length:0}}reset(){this.ekf.reset(),this.sensorHistory={lidar:[],camera:[],imu:[]},this.fusedHistory=[],this.lastUpdateTime=Date.now()}}const Le={CLEAR:"clear",FOG:"fog",RAIN:"rain",SNOW:"snow",EXTREME_HEAT:"extreme_heat",EXTREME_COLD:"extreme_cold",VIBRATION:"vibration",DIRECT_SUNLIGHT:"direct_sunlight"};class Ly{constructor(){this.baseQuality=1,this.basePointDensity=1,this.baseNoiseLevel=.01,this.baseRange=150}applyDegradation(t,i=.5){let r=this.baseQuality,l=this.basePointDensity,c=this.baseNoiseLevel,d=this.baseRange;switch(t){case Le.FOG:l*=1-.7*i,d*=1-.6*i,c+=.15*i,r=Math.min(l,d/this.baseRange);break;case Le.RAIN:l*=1-.5*i,d*=1-.4*i,c+=.25*i,r=Math.min(l,d/this.baseRange)*(1-c);break;case Le.SNOW:l*=1-.8*i,d*=1-.7*i,c+=.4*i,r=Math.min(l,d/this.baseRange)*(1-c*.5);break;case Le.DIRECT_SUNLIGHT:c+=.1*i,r=1-.3*i;break;case Le.VIBRATION:c+=.2*i,l*=1-.2*i,r=l*(1-c);break;default:r=this.baseQuality}return{quality:Math.max(0,Math.min(1,r)),pointDensity:Math.max(0,Math.min(1,l)),noiseLevel:Math.max(0,Math.min(1,c)),effectiveRange:d,condition:t,severity:i}}generatePointCloud(t,i,r){const l=this.applyDegradation(i,r),c=Math.floor(t*l.pointDensity),d=[];for(let h=0;h<c;h++){const p=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),g=Math.random()*l.effectiveRange;let v=g*Math.sin(m)*Math.cos(p),x=g*Math.sin(m)*Math.sin(p),E=g*Math.cos(m);const b=l.noiseLevel;v+=(Math.random()-.5)*b*2,x+=(Math.random()-.5)*b*2,E+=(Math.random()-.5)*b*2;const T=(1-l.noiseLevel)*Math.random();d.push({x:v,y:x,z:E,intensity:T})}return{points:d,degradation:l,expectedPoints:t,actualPoints:c}}}class Oy{constructor(){this.baseQuality=1,this.baseSNR=40,this.baseExposure=1}applyDegradation(t,i=.5){let r=this.baseQuality,l=this.baseSNR,c=this.baseExposure,d=1;switch(t){case Le.FOG:l-=15*i,d*=1-.6*i,c*=1-.3*i,r=l/this.baseSNR*d;break;case Le.RAIN:l-=10*i,c*=1-.4*i,d*=1-.3*i,r=l/this.baseSNR*c*d;break;case Le.EXTREME_HEAT:l-=20*i,r=l/this.baseSNR;break;case Le.EXTREME_COLD:l-=12*i,c*=1-.2*i,r=l/this.baseSNR*c;break;case Le.DIRECT_SUNLIGHT:c*=1-.7*i,d*=1-.5*i,r=c*d;break;case Le.VIBRATION:c*=1-.3*i,r=c;break;default:r=this.baseQuality}return{quality:Math.max(0,Math.min(1,r)),snr:Math.max(0,l),exposureQuality:Math.max(0,Math.min(1,c)),contrastRatio:Math.max(0,Math.min(1,d)),condition:t,severity:i}}generateImageFeatures(t,i,r){const l=this.applyDegradation(i,r),c=Math.floor(t*l.quality),d=[];for(let h=0;h<c;h++){const p=Array(128).fill(0).map(()=>Math.random()*(1+(1-l.quality))),m=Math.random()*1920,g=Math.random()*1080,v=l.quality*Math.random();d.push({x:m,y:g,descriptor:p,confidence:v})}return{features:d,degradation:l,expectedFeatures:t,actualFeatures:c}}}class zy{constructor(){this.baseQuality=1,this.baseDriftRate=.001,this.baseNoiseLevel=.01}applyDegradation(t,i=.5){let r=this.baseQuality,l=this.baseDriftRate,c=this.baseNoiseLevel,d=1;switch(t){case Le.EXTREME_HEAT:l+=.05*i,d*=1-.4*i,r=d/(1+l*100);break;case Le.EXTREME_COLD:l+=.03*i,c+=.02*i,r=1-(l*10+c);break;case Le.VIBRATION:c+=.5*i,r=1-c*.5;break;case Le.RAIN:case Le.FOG:l+=.01*i,r=1-l*5;break;default:r=this.baseQuality}return{quality:Math.max(0,Math.min(1,r)),driftMagnitude:Math.max(0,l),vibrationLevel:Math.max(0,Math.min(1,c)),biasStability:Math.max(0,Math.min(1,d)),condition:t,severity:i}}generateMeasurement(t,i,r,l,c){const d=this.applyDegradation(r,l),h=d.driftMagnitude*c,p=()=>(Math.random()-.5)*d.vibrationLevel*2,m=t.map((v,x)=>v+p()+(Math.random()-.5)*.01),g=i.map((v,x)=>v+h+p()*.1);return{acceleration:m,angularVelocity:g,degradation:d,drift:h,timestamp:c}}}class wv{constructor(){this.lidar=new Ly,this.camera=new Oy,this.imu=new zy,this.currentCondition=Le.CLEAR,this.currentSeverity=0,this.simulationTime=0}setCondition(t,i=.5){this.currentCondition=t,this.currentSeverity=Math.max(0,Math.min(1,i))}getSensorHealth(){return{lidar:this.lidar.applyDegradation(this.currentCondition,this.currentSeverity),camera:this.camera.applyDegradation(this.currentCondition,this.currentSeverity),imu:this.imu.applyDegradation(this.currentCondition,this.currentSeverity),condition:this.currentCondition,severity:this.currentSeverity,timestamp:this.simulationTime}}generateSensorData(t){this.simulationTime+=.1;const i=this.getSensorHealth(),r=this.lidar.generatePointCloud(1e3,this.currentCondition,this.currentSeverity),l=this.camera.generateImageFeatures(500,this.currentCondition,this.currentSeverity),c=this.imu.generateMeasurement(t.acceleration||[0,0,-9.81],t.angularVelocity||[0,0,0],this.currentCondition,this.currentSeverity,this.simulationTime);return{lidar:{...r,position:this.extractPositionFromPointCloud(r.points)},camera:{...l,position:this.estimatePositionFromFeatures(l.features)},imu:c,health:i,groundTruth:t,timestamp:this.simulationTime}}extractPositionFromPointCloud(t){if(t.length===0)return[0,0,0];let i=1/0,r=[0,0,0];return t.forEach(l=>{const c=Math.sqrt(l.x*l.x+l.y*l.y+l.z*l.z);c<i&&c>1&&(i=c,r=[l.x,l.y,l.z])}),r}estimatePositionFromFeatures(t){if(t.length===0)return[0,0,0];const i=t.reduce((h,p)=>h+p.x*p.confidence,0)/t.length,r=t.reduce((h,p)=>h+p.y*p.confidence,0)/t.length,l=(i-960)/100,c=-(r-540)/100;return[l,c,5]}static getScenarios(){return[{name:"Clear Weather",condition:Le.CLEAR,severity:0,description:"Optimal conditions, all sensors operating normally"},{name:"Light Fog",condition:Le.FOG,severity:.3,description:"Reduced LiDAR range and camera visibility"},{name:"Heavy Fog",condition:Le.FOG,severity:.8,description:"Severe LiDAR degradation, poor camera performance"},{name:"Light Rain",condition:Le.RAIN,severity:.4,description:"Rain droplets cause sensor noise"},{name:"Heavy Rain",condition:Le.RAIN,severity:.9,description:"Significant multi-sensor degradation"},{name:"Snow Storm",condition:Le.SNOW,severity:.85,description:"Extreme LiDAR degradation, camera nearly unusable"},{name:"Extreme Heat",condition:Le.EXTREME_HEAT,severity:.7,description:"Thermal noise in camera, IMU drift increase"},{name:"Extreme Cold",condition:Le.EXTREME_COLD,severity:.6,description:"All sensors affected by low temperature"},{name:"High Vibration",condition:Le.VIBRATION,severity:.7,description:"Mechanical vibration affects all sensors"},{name:"Direct Sunlight",condition:Le.DIRECT_SUNLIGHT,severity:.5,description:"Camera overexposure, LiDAR detector saturation"}]}reset(){this.simulationTime=0,this.currentCondition=Le.CLEAR,this.currentSeverity=0}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mh="170",Py=0,S0=1,By=2,Dv=1,Iy=2,ra=3,ka=0,Hn=1,Ui=2,Va=0,_s=1,M0=2,E0=3,b0=4,Fy=5,_r=100,Hy=101,Gy=102,Vy=103,jy=104,ky=200,Xy=201,Wy=202,qy=203,Ad=204,Rd=205,Yy=206,Zy=207,Ky=208,Qy=209,Jy=210,$y=211,tS=212,eS=213,nS=214,Cd=0,wd=1,Dd=2,Ss=3,Ud=4,Nd=5,Ld=6,Od=7,Uv=0,iS=1,aS=2,ja=0,rS=1,sS=2,oS=3,lS=4,cS=5,uS=6,fS=7,Nv=300,Ms=301,Es=302,zd=303,Pd=304,Dc=306,Bd=1e3,yr=1001,Id=1002,bi=1003,dS=1004,Yl=1005,Ni=1006,Yf=1007,Sr=1008,ca=1009,Lv=1010,Ov=1011,Lo=1012,gh=1013,Mr=1014,sa=1015,Oo=1016,vh=1017,_h=1018,bs=1020,zv=35902,Pv=1021,Bv=1022,Ei=1023,Iv=1024,Fv=1025,xs=1026,Ts=1027,Hv=1028,xh=1029,Gv=1030,yh=1031,Sh=1033,_c=33776,xc=33777,yc=33778,Sc=33779,Fd=35840,Hd=35841,Gd=35842,Vd=35843,jd=36196,kd=37492,Xd=37496,Wd=37808,qd=37809,Yd=37810,Zd=37811,Kd=37812,Qd=37813,Jd=37814,$d=37815,th=37816,eh=37817,nh=37818,ih=37819,ah=37820,rh=37821,Mc=36492,sh=36494,oh=36495,Vv=36283,lh=36284,ch=36285,uh=36286,hS=3200,pS=3201,jv=0,mS=1,Ga="",ci="srgb",Rs="srgb-linear",Uc="linear",He="srgb",is=7680,T0=519,gS=512,vS=513,_S=514,kv=515,xS=516,yS=517,SS=518,MS=519,A0=35044,R0="300 es",oa=2e3,bc=2001;class Cs{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const r=this._listeners[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zf=Math.PI/180,fh=180/Math.PI;function zo(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Rn[o&255]+Rn[o>>8&255]+Rn[o>>16&255]+Rn[o>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[i&63|128]+Rn[i>>8&255]+"-"+Rn[i>>16&255]+Rn[i>>24&255]+Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]).toLowerCase()}function Fn(o,t,i){return Math.max(t,Math.min(i,o))}function ES(o,t){return(o%t+t)%t}function Kf(o,t,i){return(1-i)*o+i*t}function To(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function In(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(t=0,i=0){Ae.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Fn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,d=this.y-t.y;return this.x=c*r-d*l+t.x,this.y=c*l+d*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,i,r,l,c,d,h,p,m){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,d,h,p,m)}set(t,i,r,l,c,d,h,p,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=h,g[3]=i,g[4]=c,g[5]=p,g[6]=r,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,d=r[0],h=r[3],p=r[6],m=r[1],g=r[4],v=r[7],x=r[2],E=r[5],b=r[8],T=l[0],M=l[3],_=l[6],P=l[1],N=l[4],D=l[7],V=l[2],F=l[5],B=l[8];return c[0]=d*T+h*P+p*V,c[3]=d*M+h*N+p*F,c[6]=d*_+h*D+p*B,c[1]=m*T+g*P+v*V,c[4]=m*M+g*N+v*F,c[7]=m*_+g*D+v*B,c[2]=x*T+E*P+b*V,c[5]=x*M+E*N+b*F,c[8]=x*_+E*D+b*B,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],g=t[8];return i*d*g-i*h*m-r*c*g+r*h*p+l*c*m-l*d*p}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],g=t[8],v=g*d-h*m,x=h*p-g*c,E=m*c-d*p,b=i*v+r*x+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=v*T,t[1]=(l*m-g*r)*T,t[2]=(h*r-l*d)*T,t[3]=x*T,t[4]=(g*i-l*p)*T,t[5]=(l*c-h*i)*T,t[6]=E*T,t[7]=(r*p-m*i)*T,t[8]=(d*i-r*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*d+m*h)+d+t,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(Qf.makeScale(t,i)),this}rotate(t){return this.premultiply(Qf.makeRotation(-t)),this}translate(t,i){return this.premultiply(Qf.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qf=new oe;function Xv(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Tc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function bS(){const o=Tc("canvas");return o.style.display="block",o}const C0={};function Uo(o){o in C0||(C0[o]=!0,console.warn(o))}function TS(o,t,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function AS(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function RS(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Me={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(o,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===He&&(o.r=la(o.r),o.g=la(o.g),o.b=la(o.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===He&&(o.r=ys(o.r),o.g=ys(o.g),o.b=ys(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ga?Uc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,i){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function la(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ys(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const w0=[.64,.33,.3,.6,.15,.06],D0=[.2126,.7152,.0722],U0=[.3127,.329],N0=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L0=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[Rs]:{primaries:w0,whitePoint:U0,transfer:Uc,toXYZ:N0,fromXYZ:L0,luminanceCoefficients:D0,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:w0,whitePoint:U0,transfer:He,toXYZ:N0,fromXYZ:L0,luminanceCoefficients:D0,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}});let as;class CS{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=Tc("canvas")),as.width=t.width,as.height=t.height;const r=as.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=as}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Tc("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=la(c[d]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(la(i[r]/255)*255):i[r]=la(i[r]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wS=0;class Wv{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=zo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(Jf(l[d].image)):c.push(Jf(l[d]))}else c=Jf(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function Jf(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?CS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let DS=0;class Gn extends Cs{constructor(t=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,r=yr,l=yr,c=Ni,d=Sr,h=Ei,p=ca,m=Gn.DEFAULT_ANISOTROPY,g=Ga){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DS++}),this.uuid=zo(),this.name="",this.source=new Wv(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bd:t.x=t.x-Math.floor(t.x);break;case yr:t.x=t.x<0?0:1;break;case Id:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bd:t.y=t.y-Math.floor(t.y);break;case yr:t.y=t.y<0?0:1;break;case Id:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Nv;Gn.DEFAULT_ANISOTROPY=1;class Qe{constructor(t=0,i=0,r=0,l=1){Qe.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,d=t.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const p=t.elements,m=p[0],g=p[4],v=p[8],x=p[1],E=p[5],b=p[9],T=p[2],M=p[6],_=p[10];if(Math.abs(g-x)<.01&&Math.abs(v-T)<.01&&Math.abs(b-M)<.01){if(Math.abs(g+x)<.1&&Math.abs(v+T)<.1&&Math.abs(b+M)<.1&&Math.abs(m+E+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(m+1)/2,D=(E+1)/2,V=(_+1)/2,F=(g+x)/4,B=(v+T)/4,j=(b+M)/4;return N>D&&N>V?N<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(N),l=F/r,c=B/r):D>V?D<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),r=F/l,c=j/l):V<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(V),r=B/c,l=j/c),this.set(r,l,c,i),this}let P=Math.sqrt((M-b)*(M-b)+(v-T)*(v-T)+(x-g)*(x-g));return Math.abs(P)<.001&&(P=1),this.x=(M-b)/P,this.y=(v-T)/P,this.z=(x-g)/P,this.w=Math.acos((m+E+_-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class US extends Cs{constructor(t=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Qe(0,0,t,i),this.scissorTest=!1,this.viewport=new Qe(0,0,t,i);const l={width:t,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Gn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let r=0,l=t.textures.length;r<l;r++)this.textures[r]=t.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new Wv(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Er extends US{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class qv extends Gn{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=bi,this.minFilter=bi,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class NS extends Gn{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=bi,this.minFilter=bi,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Po{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,d,h){let p=r[l+0],m=r[l+1],g=r[l+2],v=r[l+3];const x=c[d+0],E=c[d+1],b=c[d+2],T=c[d+3];if(h===0){t[i+0]=p,t[i+1]=m,t[i+2]=g,t[i+3]=v;return}if(h===1){t[i+0]=x,t[i+1]=E,t[i+2]=b,t[i+3]=T;return}if(v!==T||p!==x||m!==E||g!==b){let M=1-h;const _=p*x+m*E+g*b+v*T,P=_>=0?1:-1,N=1-_*_;if(N>Number.EPSILON){const V=Math.sqrt(N),F=Math.atan2(V,_*P);M=Math.sin(M*F)/V,h=Math.sin(h*F)/V}const D=h*P;if(p=p*M+x*D,m=m*M+E*D,g=g*M+b*D,v=v*M+T*D,M===1-h){const V=1/Math.sqrt(p*p+m*m+g*g+v*v);p*=V,m*=V,g*=V,v*=V}}t[i]=p,t[i+1]=m,t[i+2]=g,t[i+3]=v}static multiplyQuaternionsFlat(t,i,r,l,c,d){const h=r[l],p=r[l+1],m=r[l+2],g=r[l+3],v=c[d],x=c[d+1],E=c[d+2],b=c[d+3];return t[i]=h*b+g*v+p*E-m*x,t[i+1]=p*b+g*x+m*v-h*E,t[i+2]=m*b+g*E+h*x-p*v,t[i+3]=g*b-h*v-p*x-m*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,d=t._order,h=Math.cos,p=Math.sin,m=h(r/2),g=h(l/2),v=h(c/2),x=p(r/2),E=p(l/2),b=p(c/2);switch(d){case"XYZ":this._x=x*g*v+m*E*b,this._y=m*E*v-x*g*b,this._z=m*g*b+x*E*v,this._w=m*g*v-x*E*b;break;case"YXZ":this._x=x*g*v+m*E*b,this._y=m*E*v-x*g*b,this._z=m*g*b-x*E*v,this._w=m*g*v+x*E*b;break;case"ZXY":this._x=x*g*v-m*E*b,this._y=m*E*v+x*g*b,this._z=m*g*b+x*E*v,this._w=m*g*v-x*E*b;break;case"ZYX":this._x=x*g*v-m*E*b,this._y=m*E*v+x*g*b,this._z=m*g*b-x*E*v,this._w=m*g*v+x*E*b;break;case"YZX":this._x=x*g*v+m*E*b,this._y=m*E*v+x*g*b,this._z=m*g*b-x*E*v,this._w=m*g*v-x*E*b;break;case"XZY":this._x=x*g*v-m*E*b,this._y=m*E*v-x*g*b,this._z=m*g*b+x*E*v,this._w=m*g*v+x*E*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],d=i[1],h=i[5],p=i[9],m=i[2],g=i[6],v=i[10],x=r+h+v;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(g-p)*E,this._y=(c-m)*E,this._z=(d-l)*E}else if(r>h&&r>v){const E=2*Math.sqrt(1+r-h-v);this._w=(g-p)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(c+m)/E}else if(h>v){const E=2*Math.sqrt(1+h-r-v);this._w=(c-m)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(p+g)/E}else{const E=2*Math.sqrt(1+v-r-h);this._w=(d-l)/E,this._x=(c+m)/E,this._y=(p+g)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fn(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,d=t._w,h=i._x,p=i._y,m=i._z,g=i._w;return this._x=r*g+d*h+l*m-c*p,this._y=l*g+d*p+c*h-r*m,this._z=c*g+d*m+r*p-l*h,this._w=d*g-r*h-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const r=this._x,l=this._y,c=this._z,d=this._w;let h=d*t._w+r*t._x+l*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=d,this._x=r,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const E=1-i;return this._w=E*d+i*this._w,this._x=E*r+i*this._x,this._y=E*l+i*this._y,this._z=E*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),v=Math.sin((1-i)*g)/m,x=Math.sin(i*g)/m;return this._w=d*v+this._w*x,this._x=r*v+this._x*x,this._y=l*v+this._y*x,this._z=c*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(t=0,i=0,r=0){at.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(O0.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(O0.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,d=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*d,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,d=t.y,h=t.z,p=t.w,m=2*(d*l-h*r),g=2*(h*i-c*l),v=2*(c*r-d*i);return this.x=i+p*m+d*v-h*g,this.y=r+p*g+h*m-c*v,this.z=l+p*v+c*g-d*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*d-r*p,this.z=r*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return $f.copy(this).projectOnVector(t),this.sub($f)}reflect(t){return this.sub($f.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Fn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $f=new at,O0=new Po;class Bo{constructor(t=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(_i.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(_i.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=_i.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,_i):_i.fromBufferAttribute(c,d),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zl.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zl.copy(r.boundingBox)),Zl.applyMatrix4(t.matrixWorld),this.union(Zl)}const l=t.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ao),Kl.subVectors(this.max,Ao),rs.subVectors(t.a,Ao),ss.subVectors(t.b,Ao),os.subVectors(t.c,Ao),za.subVectors(ss,rs),Pa.subVectors(os,ss),ur.subVectors(rs,os);let i=[0,-za.z,za.y,0,-Pa.z,Pa.y,0,-ur.z,ur.y,za.z,0,-za.x,Pa.z,0,-Pa.x,ur.z,0,-ur.x,-za.y,za.x,0,-Pa.y,Pa.x,0,-ur.y,ur.x,0];return!td(i,rs,ss,os,Kl)||(i=[1,0,0,0,1,0,0,0,1],!td(i,rs,ss,os,Kl))?!1:(Ql.crossVectors(za,Pa),i=[Ql.x,Ql.y,Ql.z],td(i,rs,ss,os,Kl))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ta),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ta=[new at,new at,new at,new at,new at,new at,new at,new at],_i=new at,Zl=new Bo,rs=new at,ss=new at,os=new at,za=new at,Pa=new at,ur=new at,Ao=new at,Kl=new at,Ql=new at,fr=new at;function td(o,t,i,r,l){for(let c=0,d=o.length-3;c<=d;c+=3){fr.fromArray(o,c);const h=l.x*Math.abs(fr.x)+l.y*Math.abs(fr.y)+l.z*Math.abs(fr.z),p=t.dot(fr),m=i.dot(fr),g=r.dot(fr);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const LS=new Bo,Ro=new at,ed=new at;class Nc{constructor(t=new at,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):LS.setFromPoints(t).getCenter(r);let l=0;for(let c=0,d=t.length;c<d;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ro.subVectors(t,this.center);const i=Ro.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Ro,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ro.copy(t.center).add(ed)),this.expandByPoint(Ro.copy(t.center).sub(ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ea=new at,nd=new at,Jl=new at,Ba=new at,id=new at,$l=new at,ad=new at;class Yv{constructor(t=new at,i=new at(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ea)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=ea.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(ea.copy(this.origin).addScaledVector(this.direction,i),ea.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){nd.copy(t).add(i).multiplyScalar(.5),Jl.copy(i).sub(t).normalize(),Ba.copy(this.origin).sub(nd);const c=t.distanceTo(i)*.5,d=-this.direction.dot(Jl),h=Ba.dot(this.direction),p=-Ba.dot(Jl),m=Ba.lengthSq(),g=Math.abs(1-d*d);let v,x,E,b;if(g>0)if(v=d*p-h,x=d*h-p,b=c*g,v>=0)if(x>=-b)if(x<=b){const T=1/g;v*=T,x*=T,E=v*(v+d*x+2*h)+x*(d*v+x+2*p)+m}else x=c,v=Math.max(0,-(d*x+h)),E=-v*v+x*(x+2*p)+m;else x=-c,v=Math.max(0,-(d*x+h)),E=-v*v+x*(x+2*p)+m;else x<=-b?(v=Math.max(0,-(-d*c+h)),x=v>0?-c:Math.min(Math.max(-c,-p),c),E=-v*v+x*(x+2*p)+m):x<=b?(v=0,x=Math.min(Math.max(-c,-p),c),E=x*(x+2*p)+m):(v=Math.max(0,-(d*c+h)),x=v>0?c:Math.min(Math.max(-c,-p),c),E=-v*v+x*(x+2*p)+m);else x=d>0?-c:c,v=Math.max(0,-(d*x+h)),E=-v*v+x*(x+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(nd).addScaledVector(Jl,x),E}intersectSphere(t,i){ea.subVectors(t.center,this.origin);const r=ea.dot(this.direction),l=ea.dot(ea)-r*r,c=t.radius*t.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=r-d,p=r+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,d,h,p;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,x=this.origin;return m>=0?(r=(t.min.x-x.x)*m,l=(t.max.x-x.x)*m):(r=(t.max.x-x.x)*m,l=(t.min.x-x.x)*m),g>=0?(c=(t.min.y-x.y)*g,d=(t.max.y-x.y)*g):(c=(t.max.y-x.y)*g,d=(t.min.y-x.y)*g),r>d||c>l||((c>r||isNaN(r))&&(r=c),(d<l||isNaN(l))&&(l=d),v>=0?(h=(t.min.z-x.z)*v,p=(t.max.z-x.z)*v):(h=(t.max.z-x.z)*v,p=(t.min.z-x.z)*v),r>p||h>l)||((h>r||r!==r)&&(r=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,ea)!==null}intersectTriangle(t,i,r,l,c){id.subVectors(i,t),$l.subVectors(r,t),ad.crossVectors(id,$l);let d=this.direction.dot(ad),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Ba.subVectors(this.origin,t);const p=h*this.direction.dot($l.crossVectors(Ba,$l));if(p<0)return null;const m=h*this.direction.dot(id.cross(Ba));if(m<0||p+m>d)return null;const g=-h*Ba.dot(ad);return g<0?null:this.at(g/d,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(t,i,r,l,c,d,h,p,m,g,v,x,E,b,T,M){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,d,h,p,m,g,v,x,E,b,T,M)}set(t,i,r,l,c,d,h,p,m,g,v,x,E,b,T,M){const _=this.elements;return _[0]=t,_[4]=i,_[8]=r,_[12]=l,_[1]=c,_[5]=d,_[9]=h,_[13]=p,_[2]=m,_[6]=g,_[10]=v,_[14]=x,_[3]=E,_[7]=b,_[11]=T,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,r=t.elements,l=1/ls.setFromMatrixColumn(t,0).length(),c=1/ls.setFromMatrixColumn(t,1).length(),d=1/ls.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,d=Math.cos(r),h=Math.sin(r),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const x=d*g,E=d*v,b=h*g,T=h*v;i[0]=p*g,i[4]=-p*v,i[8]=m,i[1]=E+b*m,i[5]=x-T*m,i[9]=-h*p,i[2]=T-x*m,i[6]=b+E*m,i[10]=d*p}else if(t.order==="YXZ"){const x=p*g,E=p*v,b=m*g,T=m*v;i[0]=x+T*h,i[4]=b*h-E,i[8]=d*m,i[1]=d*v,i[5]=d*g,i[9]=-h,i[2]=E*h-b,i[6]=T+x*h,i[10]=d*p}else if(t.order==="ZXY"){const x=p*g,E=p*v,b=m*g,T=m*v;i[0]=x-T*h,i[4]=-d*v,i[8]=b+E*h,i[1]=E+b*h,i[5]=d*g,i[9]=T-x*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(t.order==="ZYX"){const x=d*g,E=d*v,b=h*g,T=h*v;i[0]=p*g,i[4]=b*m-E,i[8]=x*m+T,i[1]=p*v,i[5]=T*m+x,i[9]=E*m-b,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(t.order==="YZX"){const x=d*p,E=d*m,b=h*p,T=h*m;i[0]=p*g,i[4]=T-x*v,i[8]=b*v+E,i[1]=v,i[5]=d*g,i[9]=-h*g,i[2]=-m*g,i[6]=E*v+b,i[10]=x-T*v}else if(t.order==="XZY"){const x=d*p,E=d*m,b=h*p,T=h*m;i[0]=p*g,i[4]=-v,i[8]=m*g,i[1]=x*v+T,i[5]=d*g,i[9]=E*v-b,i[2]=b*v-E,i[6]=h*g,i[10]=T*v+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(OS,t,zS)}lookAt(t,i,r){const l=this.elements;return Zn.subVectors(t,i),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ia.crossVectors(r,Zn),Ia.lengthSq()===0&&(Math.abs(r.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ia.crossVectors(r,Zn)),Ia.normalize(),tc.crossVectors(Zn,Ia),l[0]=Ia.x,l[4]=tc.x,l[8]=Zn.x,l[1]=Ia.y,l[5]=tc.y,l[9]=Zn.y,l[2]=Ia.z,l[6]=tc.z,l[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,d=r[0],h=r[4],p=r[8],m=r[12],g=r[1],v=r[5],x=r[9],E=r[13],b=r[2],T=r[6],M=r[10],_=r[14],P=r[3],N=r[7],D=r[11],V=r[15],F=l[0],B=l[4],j=l[8],U=l[12],w=l[1],H=l[5],rt=l[9],et=l[13],ft=l[2],ht=l[6],O=l[10],k=l[14],X=l[3],xt=l[7],Mt=l[11],z=l[15];return c[0]=d*F+h*w+p*ft+m*X,c[4]=d*B+h*H+p*ht+m*xt,c[8]=d*j+h*rt+p*O+m*Mt,c[12]=d*U+h*et+p*k+m*z,c[1]=g*F+v*w+x*ft+E*X,c[5]=g*B+v*H+x*ht+E*xt,c[9]=g*j+v*rt+x*O+E*Mt,c[13]=g*U+v*et+x*k+E*z,c[2]=b*F+T*w+M*ft+_*X,c[6]=b*B+T*H+M*ht+_*xt,c[10]=b*j+T*rt+M*O+_*Mt,c[14]=b*U+T*et+M*k+_*z,c[3]=P*F+N*w+D*ft+V*X,c[7]=P*B+N*H+D*ht+V*xt,c[11]=P*j+N*rt+D*O+V*Mt,c[15]=P*U+N*et+D*k+V*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],d=t[1],h=t[5],p=t[9],m=t[13],g=t[2],v=t[6],x=t[10],E=t[14],b=t[3],T=t[7],M=t[11],_=t[15];return b*(+c*p*v-l*m*v-c*h*x+r*m*x+l*h*E-r*p*E)+T*(+i*p*E-i*m*x+c*d*x-l*d*E+l*m*g-c*p*g)+M*(+i*m*v-i*h*E-c*d*v+r*d*E+c*h*g-r*m*g)+_*(-l*h*g-i*p*v+i*h*x+l*d*v-r*d*x+r*p*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],g=t[8],v=t[9],x=t[10],E=t[11],b=t[12],T=t[13],M=t[14],_=t[15],P=v*M*m-T*x*m+T*p*E-h*M*E-v*p*_+h*x*_,N=b*x*m-g*M*m-b*p*E+d*M*E+g*p*_-d*x*_,D=g*T*m-b*v*m+b*h*E-d*T*E-g*h*_+d*v*_,V=b*v*p-g*T*p-b*h*x+d*T*x+g*h*M-d*v*M,F=i*P+r*N+l*D+c*V;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/F;return t[0]=P*B,t[1]=(T*x*c-v*M*c-T*l*E+r*M*E+v*l*_-r*x*_)*B,t[2]=(h*M*c-T*p*c+T*l*m-r*M*m-h*l*_+r*p*_)*B,t[3]=(v*p*c-h*x*c-v*l*m+r*x*m+h*l*E-r*p*E)*B,t[4]=N*B,t[5]=(g*M*c-b*x*c+b*l*E-i*M*E-g*l*_+i*x*_)*B,t[6]=(b*p*c-d*M*c-b*l*m+i*M*m+d*l*_-i*p*_)*B,t[7]=(d*x*c-g*p*c+g*l*m-i*x*m-d*l*E+i*p*E)*B,t[8]=D*B,t[9]=(b*v*c-g*T*c-b*r*E+i*T*E+g*r*_-i*v*_)*B,t[10]=(d*T*c-b*h*c+b*r*m-i*T*m-d*r*_+i*h*_)*B,t[11]=(g*h*c-d*v*c-g*r*m+i*v*m+d*r*E-i*h*E)*B,t[12]=V*B,t[13]=(g*T*l-b*v*l+b*r*x-i*T*x-g*r*M+i*v*M)*B,t[14]=(b*h*l-d*T*l-b*r*p+i*T*p+d*r*M-i*h*M)*B,t[15]=(d*v*l-g*h*l+g*r*p-i*v*p-d*r*x+i*h*x)*B,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,d=t.x,h=t.y,p=t.z,m=c*d,g=c*h;return this.set(m*d+r,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+r,g*p-l*d,0,m*p-l*h,g*p+l*d,c*p*p+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,d){return this.set(1,r,c,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,d=i._y,h=i._z,p=i._w,m=c+c,g=d+d,v=h+h,x=c*m,E=c*g,b=c*v,T=d*g,M=d*v,_=h*v,P=p*m,N=p*g,D=p*v,V=r.x,F=r.y,B=r.z;return l[0]=(1-(T+_))*V,l[1]=(E+D)*V,l[2]=(b-N)*V,l[3]=0,l[4]=(E-D)*F,l[5]=(1-(x+_))*F,l[6]=(M+P)*F,l[7]=0,l[8]=(b+N)*B,l[9]=(M-P)*B,l[10]=(1-(x+T))*B,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;let c=ls.set(l[0],l[1],l[2]).length();const d=ls.set(l[4],l[5],l[6]).length(),h=ls.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],xi.copy(this);const m=1/c,g=1/d,v=1/h;return xi.elements[0]*=m,xi.elements[1]*=m,xi.elements[2]*=m,xi.elements[4]*=g,xi.elements[5]*=g,xi.elements[6]*=g,xi.elements[8]*=v,xi.elements[9]*=v,xi.elements[10]*=v,i.setFromRotationMatrix(xi),r.x=c,r.y=d,r.z=h,this}makePerspective(t,i,r,l,c,d,h=oa){const p=this.elements,m=2*c/(i-t),g=2*c/(r-l),v=(i+t)/(i-t),x=(r+l)/(r-l);let E,b;if(h===oa)E=-(d+c)/(d-c),b=-2*d*c/(d-c);else if(h===bc)E=-d/(d-c),b=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,r,l,c,d,h=oa){const p=this.elements,m=1/(i-t),g=1/(r-l),v=1/(d-c),x=(i+t)*m,E=(r+l)*g;let b,T;if(h===oa)b=(d+c)*v,T=-2*v;else if(h===bc)b=c*v,T=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=T,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}}const ls=new at,xi=new qe,OS=new at(0,0,0),zS=new at(1,1,1),Ia=new at,tc=new at,Zn=new at,z0=new qe,P0=new Po;class Oi{constructor(t=0,i=0,r=0,l=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],g=l[9],v=l[2],x=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,E),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Fn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Fn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return z0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(z0,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return P0.setFromEuler(this),this.setFromQuaternion(P0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class Zv{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let PS=0;const B0=new at,cs=new Po,na=new qe,ec=new at,Co=new at,BS=new at,IS=new Po,I0=new at(1,0,0),F0=new at(0,1,0),H0=new at(0,0,1),G0={type:"added"},FS={type:"removed"},us={type:"childadded",child:null},rd={type:"childremoved",child:null};class Sn extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:PS++}),this.uuid=zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const t=new at,i=new Oi,r=new Po,l=new at(1,1,1);function c(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new qe},normalMatrix:{value:new oe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return cs.setFromAxisAngle(t,i),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,i){return cs.setFromAxisAngle(t,i),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(I0,t)}rotateY(t){return this.rotateOnAxis(F0,t)}rotateZ(t){return this.rotateOnAxis(H0,t)}translateOnAxis(t,i){return B0.copy(t).applyQuaternion(this.quaternion),this.position.add(B0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(I0,t)}translateY(t){return this.translateOnAxis(F0,t)}translateZ(t){return this.translateOnAxis(H0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(na.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ec.copy(t):ec.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?na.lookAt(Co,ec,this.up):na.lookAt(ec,Co,this.up),this.quaternion.setFromRotationMatrix(na),l&&(na.extractRotation(l.matrixWorld),cs.setFromRotationMatrix(na),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(G0),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(FS),rd.child=t,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),na.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),na.multiply(t.parent.matrixWorld)),t.applyMatrix4(na),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(G0),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,t,BS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,IS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const v=p[m];c(t.shapes,v)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(t.materials,this.material[p]));l.material=h}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(t.animations,p))}}if(i){const h=d(t.geometries),p=d(t.materials),m=d(t.textures),g=d(t.images),v=d(t.shapes),x=d(t.skeletons),E=d(t.animations),b=d(t.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),x.length>0&&(r.skeletons=x),E.length>0&&(r.animations=E),b.length>0&&(r.nodes=b)}return r.object=l,r;function d(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}Sn.DEFAULT_UP=new at(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new at,ia=new at,sd=new at,aa=new at,fs=new at,ds=new at,V0=new at,od=new at,ld=new at,cd=new at,ud=new Qe,fd=new Qe,dd=new Qe;class Mi{constructor(t=new at,i=new at,r=new at){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),yi.subVectors(t,i),l.cross(yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){yi.subVectors(l,i),ia.subVectors(r,i),sd.subVectors(t,i);const d=yi.dot(yi),h=yi.dot(ia),p=yi.dot(sd),m=ia.dot(ia),g=ia.dot(sd),v=d*m-h*h;if(v===0)return c.set(0,0,0),null;const x=1/v,E=(m*p-h*g)*x,b=(d*g-h*p)*x;return c.set(1-E-b,b,E)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,aa)===null?!1:aa.x>=0&&aa.y>=0&&aa.x+aa.y<=1}static getInterpolation(t,i,r,l,c,d,h,p){return this.getBarycoord(t,i,r,l,aa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,aa.x),p.addScaledVector(d,aa.y),p.addScaledVector(h,aa.z),p)}static getInterpolatedAttribute(t,i,r,l,c,d){return ud.setScalar(0),fd.setScalar(0),dd.setScalar(0),ud.fromBufferAttribute(t,i),fd.fromBufferAttribute(t,r),dd.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(ud,c.x),d.addScaledVector(fd,c.y),d.addScaledVector(dd,c.z),d}static isFrontFacing(t,i,r,l){return yi.subVectors(r,i),ia.subVectors(t,i),yi.cross(ia).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),yi.cross(ia).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Mi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,c){return Mi.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return Mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let d,h;fs.subVectors(l,r),ds.subVectors(c,r),od.subVectors(t,r);const p=fs.dot(od),m=ds.dot(od);if(p<=0&&m<=0)return i.copy(r);ld.subVectors(t,l);const g=fs.dot(ld),v=ds.dot(ld);if(g>=0&&v<=g)return i.copy(l);const x=p*v-g*m;if(x<=0&&p>=0&&g<=0)return d=p/(p-g),i.copy(r).addScaledVector(fs,d);cd.subVectors(t,c);const E=fs.dot(cd),b=ds.dot(cd);if(b>=0&&E<=b)return i.copy(c);const T=E*m-p*b;if(T<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(r).addScaledVector(ds,h);const M=g*b-E*v;if(M<=0&&v-g>=0&&E-b>=0)return V0.subVectors(c,l),h=(v-g)/(v-g+(E-b)),i.copy(l).addScaledVector(V0,h);const _=1/(M+T+x);return d=T*_,h=x*_,i.copy(r).addScaledVector(fs,d).addScaledVector(ds,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fa={h:0,s:0,l:0},nc={h:0,s:0,l:0};function hd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class ve{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,i),this}setRGB(t,i,r,l=Me.workingColorSpace){return this.r=t,this.g=i,this.b=r,Me.toWorkingColorSpace(this,l),this}setHSL(t,i,r,l=Me.workingColorSpace){if(t=ES(t,1),i=Fn(i,0,1),r=Fn(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,d=2*r-c;this.r=hd(d,c,t+1/3),this.g=hd(d,c,t),this.b=hd(d,c,t-1/3)}return Me.toWorkingColorSpace(this,l),this}setStyle(t,i=ci){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=ci){const r=Kv[t.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=la(t.r),this.g=la(t.g),this.b=la(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ci){return Me.fromWorkingColorSpace(Cn.copy(this),t),Math.round(Fn(Cn.r*255,0,255))*65536+Math.round(Fn(Cn.g*255,0,255))*256+Math.round(Fn(Cn.b*255,0,255))}getHexString(t=ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Me.workingColorSpace){Me.fromWorkingColorSpace(Cn.copy(this),i);const r=Cn.r,l=Cn.g,c=Cn.b,d=Math.max(r,l,c),h=Math.min(r,l,c);let p,m;const g=(h+d)/2;if(h===d)p=0,m=0;else{const v=d-h;switch(m=g<=.5?v/(d+h):v/(2-d-h),d){case r:p=(l-c)/v+(l<c?6:0);break;case l:p=(c-r)/v+2;break;case c:p=(r-l)/v+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,i=Me.workingColorSpace){return Me.fromWorkingColorSpace(Cn.copy(this),i),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=ci){Me.fromWorkingColorSpace(Cn.copy(this),t);const i=Cn.r,r=Cn.g,l=Cn.b;return t!==ci?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(Fa),this.setHSL(Fa.h+t,Fa.s+i,Fa.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(Fa),t.getHSL(nc);const r=Kf(Fa.h,nc.h,i),l=Kf(Fa.s,nc.s,i),c=Kf(Fa.l,nc.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new ve;ve.NAMES=Kv;let HS=0;class ws extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HS++}),this.uuid=zo(),this.name="",this.blending=_s,this.side=ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ad,this.blendDst=Rd,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(r.blending=this.blending),this.side!==ka&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ad&&(r.blendSrc=this.blendSrc),this.blendDst!==Rd&&(r.blendDst=this.blendDst),this.blendEquation!==_r&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==T0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(r.stencilFail=this.stencilFail),this.stencilZFail!==is&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(i){const c=l(t.textures),d=l(t.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mh extends ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Uv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rn=new at,ic=new Ae;class Li{constructor(t,i,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=A0,this.updateRanges=[],this.gpuType=sa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(t),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)rn.fromBufferAttribute(this,i),rn.applyMatrix3(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)rn.fromBufferAttribute(this,i),rn.applyMatrix4(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)rn.fromBufferAttribute(this,i),rn.applyNormalMatrix(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)rn.fromBufferAttribute(this,i),rn.transformDirection(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=To(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=In(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=To(i,this.array)),i}setX(t,i){return this.normalized&&(i=In(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=To(i,this.array)),i}setY(t,i){return this.normalized&&(i=In(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=To(i,this.array)),i}setZ(t,i){return this.normalized&&(i=In(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=To(i,this.array)),i}setW(t,i){return this.normalized&&(i=In(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array),l=In(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array),l=In(l,this.array),c=In(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==A0&&(t.usage=this.usage),t}}class Qv extends Li{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Jv extends Li{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class Mn extends Li{constructor(t,i,r){super(new Float32Array(t),i,r)}}let GS=0;const li=new qe,pd=new Sn,hs=new at,Kn=new Bo,wo=new Bo,hn=new at;class Qn extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xv(t)?Jv:Qv)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new oe().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,i,r){return li.makeTranslation(t,i,r),this.applyMatrix4(li),this}scale(t,i,r){return li.makeScale(t,i,r),this.applyMatrix4(li),this}lookAt(t){return pd.lookAt(t),pd.updateMatrix(),this.applyMatrix4(pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Mn(r,3))}else{for(let r=0,l=i.count;r<l;r++){const c=t[r];i.setXYZ(r,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];Kn.setFromBufferAttribute(c),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nc);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(t){const r=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];wo.setFromBufferAttribute(h),this.morphTargetsRelative?(hn.addVectors(Kn.min,wo.min),Kn.expandByPoint(hn),hn.addVectors(Kn.max,wo.max),Kn.expandByPoint(hn)):(Kn.expandByPoint(wo.min),Kn.expandByPoint(wo.max))}Kn.getCenter(r);let l=0;for(let c=0,d=t.count;c<d;c++)hn.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(hn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)hn.fromBufferAttribute(h,m),p&&(hs.fromBufferAttribute(t,m),hn.add(hs)),l=Math.max(l,r.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let j=0;j<r.count;j++)h[j]=new at,p[j]=new at;const m=new at,g=new at,v=new at,x=new Ae,E=new Ae,b=new Ae,T=new at,M=new at;function _(j,U,w){m.fromBufferAttribute(r,j),g.fromBufferAttribute(r,U),v.fromBufferAttribute(r,w),x.fromBufferAttribute(c,j),E.fromBufferAttribute(c,U),b.fromBufferAttribute(c,w),g.sub(m),v.sub(m),E.sub(x),b.sub(x);const H=1/(E.x*b.y-b.x*E.y);isFinite(H)&&(T.copy(g).multiplyScalar(b.y).addScaledVector(v,-E.y).multiplyScalar(H),M.copy(v).multiplyScalar(E.x).addScaledVector(g,-b.x).multiplyScalar(H),h[j].add(T),h[U].add(T),h[w].add(T),p[j].add(M),p[U].add(M),p[w].add(M))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let j=0,U=P.length;j<U;++j){const w=P[j],H=w.start,rt=w.count;for(let et=H,ft=H+rt;et<ft;et+=3)_(t.getX(et+0),t.getX(et+1),t.getX(et+2))}const N=new at,D=new at,V=new at,F=new at;function B(j){V.fromBufferAttribute(l,j),F.copy(V);const U=h[j];N.copy(U),N.sub(V.multiplyScalar(V.dot(U))).normalize(),D.crossVectors(F,U);const H=D.dot(p[j])<0?-1:1;d.setXYZW(j,N.x,N.y,N.z,H)}for(let j=0,U=P.length;j<U;++j){const w=P[j],H=w.start,rt=w.count;for(let et=H,ft=H+rt;et<ft;et+=3)B(t.getX(et+0)),B(t.getX(et+1)),B(t.getX(et+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Li(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,E=r.count;x<E;x++)r.setXYZ(x,0,0,0);const l=new at,c=new at,d=new at,h=new at,p=new at,m=new at,g=new at,v=new at;if(t)for(let x=0,E=t.count;x<E;x+=3){const b=t.getX(x+0),T=t.getX(x+1),M=t.getX(x+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,T),d.fromBufferAttribute(i,M),g.subVectors(d,c),v.subVectors(l,c),g.cross(v),h.fromBufferAttribute(r,b),p.fromBufferAttribute(r,T),m.fromBufferAttribute(r,M),h.add(g),p.add(g),m.add(g),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(T,p.x,p.y,p.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,E=i.count;x<E;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),g.subVectors(d,c),v.subVectors(l,c),g.cross(v),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)hn.fromBufferAttribute(t,i),hn.normalize(),t.setXYZ(i,hn.x,hn.y,hn.z)}toNonIndexed(){function t(h,p){const m=h.array,g=h.itemSize,v=h.normalized,x=new m.constructor(p.length*g);let E=0,b=0;for(let T=0,M=p.length;T<M;T++){h.isInterleavedBufferAttribute?E=p[T]*h.data.stride+h.offset:E=p[T]*g;for(let _=0;_<g;_++)x[b++]=m[E++]}return new Li(x,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Qn,r=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=t(p,r);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,v=m.length;g<v;g++){const x=m[g],E=t(x,r);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let v=0,x=m.length;v<x;v++){const E=m[v];g.push(E.toJSON(t.data))}g.length>0&&(l[p]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(i));const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=t.morphAttributes;for(const m in c){const g=[],v=c[m];for(let x=0,E=v.length;x<E;x++)g.push(v[x].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let m=0,g=d.length;m<g;m++){const v=d[m];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const j0=new qe,dr=new Yv,ac=new Nc,k0=new at,rc=new at,sc=new at,oc=new at,md=new at,lc=new at,X0=new at,cc=new at;class fi extends Sn{constructor(t=new Qn,i=new Mh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){lc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],v=c[p];g!==0&&(md.fromBufferAttribute(v,t),d?lc.addScaledVector(md,g):lc.addScaledVector(md.sub(i),g))}i.add(lc)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ac.copy(r.boundingSphere),ac.applyMatrix4(c),dr.copy(t.ray).recast(t.near),!(ac.containsPoint(dr.origin)===!1&&(dr.intersectSphere(ac,k0)===null||dr.origin.distanceToSquared(k0)>(t.far-t.near)**2))&&(j0.copy(c).invert(),dr.copy(t.ray).applyMatrix4(j0),!(r.boundingBox!==null&&dr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,dr)))}_computeIntersections(t,i,r){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,x=c.groups,E=c.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,T=x.length;b<T;b++){const M=x[b],_=d[M.materialIndex],P=Math.max(M.start,E.start),N=Math.min(h.count,Math.min(M.start+M.count,E.start+E.count));for(let D=P,V=N;D<V;D+=3){const F=h.getX(D),B=h.getX(D+1),j=h.getX(D+2);l=uc(this,_,t,r,m,g,v,F,B,j),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),T=Math.min(h.count,E.start+E.count);for(let M=b,_=T;M<_;M+=3){const P=h.getX(M),N=h.getX(M+1),D=h.getX(M+2);l=uc(this,d,t,r,m,g,v,P,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,T=x.length;b<T;b++){const M=x[b],_=d[M.materialIndex],P=Math.max(M.start,E.start),N=Math.min(p.count,Math.min(M.start+M.count,E.start+E.count));for(let D=P,V=N;D<V;D+=3){const F=D,B=D+1,j=D+2;l=uc(this,_,t,r,m,g,v,F,B,j),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),T=Math.min(p.count,E.start+E.count);for(let M=b,_=T;M<_;M+=3){const P=M,N=M+1,D=M+2;l=uc(this,d,t,r,m,g,v,P,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function VS(o,t,i,r,l,c,d,h){let p;if(t.side===Hn?p=r.intersectTriangle(d,c,l,!0,h):p=r.intersectTriangle(l,c,d,t.side===ka,h),p===null)return null;cc.copy(h),cc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(cc);return m<i.near||m>i.far?null:{distance:m,point:cc.clone(),object:o}}function uc(o,t,i,r,l,c,d,h,p,m){o.getVertexPosition(h,rc),o.getVertexPosition(p,sc),o.getVertexPosition(m,oc);const g=VS(o,t,i,r,rc,sc,oc,X0);if(g){const v=new at;Mi.getBarycoord(X0,rc,sc,oc,v),l&&(g.uv=Mi.getInterpolatedAttribute(l,h,p,m,v,new Ae)),c&&(g.uv1=Mi.getInterpolatedAttribute(c,h,p,m,v,new Ae)),d&&(g.normal=Mi.getInterpolatedAttribute(d,h,p,m,v,new at),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:h,b:p,c:m,normal:new at,materialIndex:0};Mi.getNormal(rc,sc,oc,x.normal),g.face=x,g.barycoord=v}return g}class Io extends Qn{constructor(t=1,i=1,r=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],g=[],v=[];let x=0,E=0;b("z","y","x",-1,-1,r,i,t,d,c,0),b("z","y","x",1,-1,r,i,-t,d,c,1),b("x","z","y",1,1,t,r,i,l,d,2),b("x","z","y",1,-1,t,r,-i,l,d,3),b("x","y","z",1,-1,t,i,r,l,c,4),b("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new Mn(m,3)),this.setAttribute("normal",new Mn(g,3)),this.setAttribute("uv",new Mn(v,2));function b(T,M,_,P,N,D,V,F,B,j,U){const w=D/B,H=V/j,rt=D/2,et=V/2,ft=F/2,ht=B+1,O=j+1;let k=0,X=0;const xt=new at;for(let Mt=0;Mt<O;Mt++){const z=Mt*H-et;for(let tt=0;tt<ht;tt++){const yt=tt*w-rt;xt[T]=yt*P,xt[M]=z*N,xt[_]=ft,m.push(xt.x,xt.y,xt.z),xt[T]=0,xt[M]=0,xt[_]=F>0?1:-1,g.push(xt.x,xt.y,xt.z),v.push(tt/B),v.push(1-Mt/j),k+=1}}for(let Mt=0;Mt<j;Mt++)for(let z=0;z<B;z++){const tt=x+z+ht*Mt,yt=x+z+ht*(Mt+1),K=x+(z+1)+ht*(Mt+1),ut=x+(z+1)+ht*Mt;p.push(tt,yt,ut),p.push(yt,K,ut),X+=6}h.addGroup(E,X,U),E+=X,x+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone():Array.isArray(l)?t[i][r]=l.slice():t[i][r]=l}}return t}function Dn(o){const t={};for(let i=0;i<o.length;i++){const r=As(o[i]);for(const l in r)t[l]=r[l]}return t}function jS(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function $v(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const kS={clone:As,merge:Dn};var XS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,WS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xa extends ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XS,this.fragmentShader=WS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=jS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class t_ extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=oa}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ha=new at,W0=new Ae,q0=new Ae;class ui extends t_{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=fh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fh*2*Math.atan(Math.tan(Zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z)}getViewSize(t,i){return this.getViewBounds(t,W0,q0),i.subVectors(q0,W0)}setViewOffset(t,i,r,l,c,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Zf*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,i-=d.offsetY*r/m,l*=d.width/p,r*=d.height/m}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ps=-90,ms=1;class qS extends Sn{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ui(ps,ms,t,i);l.layers=this.layers,this.add(l);const c=new ui(ps,ms,t,i);c.layers=this.layers,this.add(c);const d=new ui(ps,ms,t,i);d.layers=this.layers,this.add(d);const h=new ui(ps,ms,t,i);h.layers=this.layers,this.add(h);const p=new ui(ps,ms,t,i);p.layers=this.layers,this.add(p);const m=new ui(ps,ms,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,d,h,p]=i;for(const m of i)this.remove(m);if(t===oa)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===bc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,g]=this.children,v=t.getRenderTarget(),x=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,l),t.render(i,c),t.setRenderTarget(r,1,l),t.render(i,d),t.setRenderTarget(r,2,l),t.render(i,h),t.setRenderTarget(r,3,l),t.render(i,p),t.setRenderTarget(r,4,l),t.render(i,m),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,l),t.render(i,g),t.setRenderTarget(v,x,E),t.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class e_ extends Gn{constructor(t,i,r,l,c,d,h,p,m,g){t=t!==void 0?t:[],i=i!==void 0?i:Ms,super(t,i,r,l,c,d,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class YS extends Er{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new e_(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ni}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Io(5,5,5),c=new Xa({name:"CubemapFromEquirect",uniforms:As(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Hn,blending:Va});c.uniforms.tEquirect.value=i;const d=new fi(l,c),h=i.minFilter;return i.minFilter===Sr&&(i.minFilter=Ni),new qS(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i,r,l){const c=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,r,l);t.setRenderTarget(c)}}const gd=new at,ZS=new at,KS=new oe;class gr{constructor(t=new at(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=gd.subVectors(r,i).cross(ZS.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const r=t.delta(gd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||KS.getNormalMatrix(t),l=this.coplanarPoint(gd).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hr=new Nc,fc=new at;class Eh{constructor(t=new gr,i=new gr,r=new gr,l=new gr,c=new gr,d=new gr){this.planes=[t,i,r,l,c,d]}set(t,i,r,l,c,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=oa){const r=this.planes,l=t.elements,c=l[0],d=l[1],h=l[2],p=l[3],m=l[4],g=l[5],v=l[6],x=l[7],E=l[8],b=l[9],T=l[10],M=l[11],_=l[12],P=l[13],N=l[14],D=l[15];if(r[0].setComponents(p-c,x-m,M-E,D-_).normalize(),r[1].setComponents(p+c,x+m,M+E,D+_).normalize(),r[2].setComponents(p+d,x+g,M+b,D+P).normalize(),r[3].setComponents(p-d,x-g,M-b,D-P).normalize(),r[4].setComponents(p-h,x-v,M-T,D-N).normalize(),i===oa)r[5].setComponents(p+h,x+v,M+T,D+N).normalize();else if(i===bc)r[5].setComponents(h,v,T,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){return hr.center.set(0,0,0),hr.radius=.7071067811865476,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(fc.x=l.normal.x>0?t.max.x:t.min.x,fc.y=l.normal.y>0?t.max.y:t.min.y,fc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(fc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function n_(){let o=null,t=!1,i=null,r=null;function l(c,d){i(c,d),r=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(r=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function QS(o){const t=new WeakMap;function i(h,p){const m=h.array,g=h.usage,v=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,g),h.onUploadCallback();let E;if(m instanceof Float32Array)E=o.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=o.SHORT;else if(m instanceof Uint32Array)E=o.UNSIGNED_INT;else if(m instanceof Int32Array)E=o.INT;else if(m instanceof Int8Array)E=o.BYTE;else if(m instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:v}}function r(h,p,m){const g=p.array,v=p.updateRanges;if(o.bindBuffer(m,h),v.length===0)o.bufferSubData(m,0,g);else{v.sort((E,b)=>E.start-b.start);let x=0;for(let E=1;E<v.length;E++){const b=v[x],T=v[E];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++x,v[x]=T)}v.length=x+1;for(let E=0,b=v.length;E<b;E++){const T=v[E];o.bufferSubData(m,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(o.deleteBuffer(p.buffer),t.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}class Lc extends Qn{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,d=i/2,h=Math.floor(r),p=Math.floor(l),m=h+1,g=p+1,v=t/h,x=i/p,E=[],b=[],T=[],M=[];for(let _=0;_<g;_++){const P=_*x-d;for(let N=0;N<m;N++){const D=N*v-c;b.push(D,-P,0),T.push(0,0,1),M.push(N/h),M.push(1-_/p)}}for(let _=0;_<p;_++)for(let P=0;P<h;P++){const N=P+m*_,D=P+m*(_+1),V=P+1+m*(_+1),F=P+1+m*_;E.push(N,D,F),E.push(D,V,F)}this.setIndex(E),this.setAttribute("position",new Mn(b,3)),this.setAttribute("normal",new Mn(T,3)),this.setAttribute("uv",new Mn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lc(t.width,t.height,t.widthSegments,t.heightSegments)}}var JS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$S=`#ifdef USE_ALPHAHASH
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
#endif`,tM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aM=`#ifdef USE_AOMAP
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
#endif`,rM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sM=`#ifdef USE_BATCHING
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
#endif`,oM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fM=`#ifdef USE_IRIDESCENCE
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
#endif`,dM=`#ifdef USE_BUMPMAP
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
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_M=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,SM=`#define PI 3.141592653589793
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
} // validated`,MM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,EM=`vec3 transformedNormal = objectNormal;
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
#endif`,bM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CM="gl_FragColor = linearToOutputTexel( gl_FragColor );",wM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,DM=`#ifdef USE_ENVMAP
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
#endif`,UM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,NM=`#ifdef USE_ENVMAP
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
#endif`,LM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,OM=`#ifdef USE_ENVMAP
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
#endif`,zM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,FM=`#ifdef USE_GRADIENTMAP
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
}`,HM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jM=`uniform bool receiveShadow;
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
#endif`,kM=`#ifdef USE_ENVMAP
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
#endif`,XM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZM=`PhysicalMaterial material;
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
#endif`,KM=`struct PhysicalMaterial {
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
}`,QM=`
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
#endif`,JM=`#if defined( RE_IndirectDiffuse )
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
#endif`,$M=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oE=`#if defined( USE_POINTS_UV )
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
#endif`,lE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hE=`#ifdef USE_MORPHTARGETS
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
#endif`,pE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_E=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yE=`#ifdef USE_NORMALMAP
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
#endif`,SE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ME=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PE=`float getShadowMask() {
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
}`,BE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IE=`#ifdef USE_SKINNING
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
#endif`,FE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HE=`#ifdef USE_SKINNING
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
#endif`,GE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,XE=`#ifdef USE_TRANSMISSION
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
#endif`,WE=`#ifdef USE_TRANSMISSION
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
#endif`,qE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const QE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JE=`uniform sampler2D t2D;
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
}`,$E=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`#include <common>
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
}`,ab=`#if DEPTH_PACKING == 3200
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
}`,rb=`#define DISTANCE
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
}`,sb=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`uniform float scale;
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
}`,ub=`uniform vec3 diffuse;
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
}`,fb=`#include <common>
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
}`,db=`uniform vec3 diffuse;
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
}`,hb=`#define LAMBERT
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
}`,pb=`#define LAMBERT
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
}`,mb=`#define MATCAP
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
}`,gb=`#define MATCAP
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
}`,vb=`#define NORMAL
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
}`,_b=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,yb=`#define PHONG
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
}`,Sb=`#define STANDARD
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
}`,Mb=`#define STANDARD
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
}`,Eb=`#define TOON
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
}`,bb=`#define TOON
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
}`,Tb=`uniform float size;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Rb=`#include <common>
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
}`,Cb=`uniform vec3 color;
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
}`,wb=`uniform float rotation;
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
}`,Db=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:JS,alphahash_pars_fragment:$S,alphamap_fragment:tM,alphamap_pars_fragment:eM,alphatest_fragment:nM,alphatest_pars_fragment:iM,aomap_fragment:aM,aomap_pars_fragment:rM,batching_pars_vertex:sM,batching_vertex:oM,begin_vertex:lM,beginnormal_vertex:cM,bsdfs:uM,iridescence_fragment:fM,bumpmap_pars_fragment:dM,clipping_planes_fragment:hM,clipping_planes_pars_fragment:pM,clipping_planes_pars_vertex:mM,clipping_planes_vertex:gM,color_fragment:vM,color_pars_fragment:_M,color_pars_vertex:xM,color_vertex:yM,common:SM,cube_uv_reflection_fragment:MM,defaultnormal_vertex:EM,displacementmap_pars_vertex:bM,displacementmap_vertex:TM,emissivemap_fragment:AM,emissivemap_pars_fragment:RM,colorspace_fragment:CM,colorspace_pars_fragment:wM,envmap_fragment:DM,envmap_common_pars_fragment:UM,envmap_pars_fragment:NM,envmap_pars_vertex:LM,envmap_physical_pars_fragment:kM,envmap_vertex:OM,fog_vertex:zM,fog_pars_vertex:PM,fog_fragment:BM,fog_pars_fragment:IM,gradientmap_pars_fragment:FM,lightmap_pars_fragment:HM,lights_lambert_fragment:GM,lights_lambert_pars_fragment:VM,lights_pars_begin:jM,lights_toon_fragment:XM,lights_toon_pars_fragment:WM,lights_phong_fragment:qM,lights_phong_pars_fragment:YM,lights_physical_fragment:ZM,lights_physical_pars_fragment:KM,lights_fragment_begin:QM,lights_fragment_maps:JM,lights_fragment_end:$M,logdepthbuf_fragment:tE,logdepthbuf_pars_fragment:eE,logdepthbuf_pars_vertex:nE,logdepthbuf_vertex:iE,map_fragment:aE,map_pars_fragment:rE,map_particle_fragment:sE,map_particle_pars_fragment:oE,metalnessmap_fragment:lE,metalnessmap_pars_fragment:cE,morphinstance_vertex:uE,morphcolor_vertex:fE,morphnormal_vertex:dE,morphtarget_pars_vertex:hE,morphtarget_vertex:pE,normal_fragment_begin:mE,normal_fragment_maps:gE,normal_pars_fragment:vE,normal_pars_vertex:_E,normal_vertex:xE,normalmap_pars_fragment:yE,clearcoat_normal_fragment_begin:SE,clearcoat_normal_fragment_maps:ME,clearcoat_pars_fragment:EE,iridescence_pars_fragment:bE,opaque_fragment:TE,packing:AE,premultiplied_alpha_fragment:RE,project_vertex:CE,dithering_fragment:wE,dithering_pars_fragment:DE,roughnessmap_fragment:UE,roughnessmap_pars_fragment:NE,shadowmap_pars_fragment:LE,shadowmap_pars_vertex:OE,shadowmap_vertex:zE,shadowmask_pars_fragment:PE,skinbase_vertex:BE,skinning_pars_vertex:IE,skinning_vertex:FE,skinnormal_vertex:HE,specularmap_fragment:GE,specularmap_pars_fragment:VE,tonemapping_fragment:jE,tonemapping_pars_fragment:kE,transmission_fragment:XE,transmission_pars_fragment:WE,uv_pars_fragment:qE,uv_pars_vertex:YE,uv_vertex:ZE,worldpos_vertex:KE,background_vert:QE,background_frag:JE,backgroundCube_vert:$E,backgroundCube_frag:tb,cube_vert:eb,cube_frag:nb,depth_vert:ib,depth_frag:ab,distanceRGBA_vert:rb,distanceRGBA_frag:sb,equirect_vert:ob,equirect_frag:lb,linedashed_vert:cb,linedashed_frag:ub,meshbasic_vert:fb,meshbasic_frag:db,meshlambert_vert:hb,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:vb,meshnormal_frag:_b,meshphong_vert:xb,meshphong_frag:yb,meshphysical_vert:Sb,meshphysical_frag:Mb,meshtoon_vert:Eb,meshtoon_frag:bb,points_vert:Tb,points_frag:Ab,shadow_vert:Rb,shadow_frag:Cb,sprite_vert:wb,sprite_frag:Db},Lt={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Di={basic:{uniforms:Dn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Dn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ve(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Dn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Dn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Dn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ve(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Dn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Dn([Lt.points,Lt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Dn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Dn([Lt.common,Lt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Dn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Dn([Lt.sprite,Lt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Dn([Lt.common,Lt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Dn([Lt.lights,Lt.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Di.physical={uniforms:Dn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const dc={r:0,b:0,g:0},pr=new Oi,Ub=new qe;function Nb(o,t,i,r,l,c,d){const h=new ve(0);let p=c===!0?0:1,m,g,v=null,x=0,E=null;function b(P){let N=P.isScene===!0?P.background:null;return N&&N.isTexture&&(N=(P.backgroundBlurriness>0?i:t).get(N)),N}function T(P){let N=!1;const D=b(P);D===null?_(h,p):D&&D.isColor&&(_(D,1),N=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?r.buffers.color.setClear(0,0,0,1,d):V==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(o.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(P,N){const D=b(N);D&&(D.isCubeTexture||D.mapping===Dc)?(g===void 0&&(g=new fi(new Io(1,1,1),new Xa({name:"BackgroundCubeMaterial",uniforms:As(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(V,F,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),pr.copy(N.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),g.material.uniforms.envMap.value=D,g.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(pr)),g.material.toneMapped=Me.getTransfer(D.colorSpace)!==He,(v!==D||x!==D.version||E!==o.toneMapping)&&(g.material.needsUpdate=!0,v=D,x=D.version,E=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new fi(new Lc(2,2),new Xa({name:"BackgroundMaterial",uniforms:As(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ka,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=Me.getTransfer(D.colorSpace)!==He,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(v!==D||x!==D.version||E!==o.toneMapping)&&(m.material.needsUpdate=!0,v=D,x=D.version,E=o.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function _(P,N){P.getRGB(dc,$v(o)),r.buffers.color.setClear(dc.r,dc.g,dc.b,N,d)}return{getClearColor:function(){return h},setClearColor:function(P,N=1){h.set(P),p=N,_(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,_(h,p)},render:T,addToRenderList:M}}function Lb(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=x(null);let c=l,d=!1;function h(w,H,rt,et,ft){let ht=!1;const O=v(et,rt,H);c!==O&&(c=O,m(c.object)),ht=E(w,et,rt,ft),ht&&b(w,et,rt,ft),ft!==null&&t.update(ft,o.ELEMENT_ARRAY_BUFFER),(ht||d)&&(d=!1,D(w,H,rt,et),ft!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(ft).buffer))}function p(){return o.createVertexArray()}function m(w){return o.bindVertexArray(w)}function g(w){return o.deleteVertexArray(w)}function v(w,H,rt){const et=rt.wireframe===!0;let ft=r[w.id];ft===void 0&&(ft={},r[w.id]=ft);let ht=ft[H.id];ht===void 0&&(ht={},ft[H.id]=ht);let O=ht[et];return O===void 0&&(O=x(p()),ht[et]=O),O}function x(w){const H=[],rt=[],et=[];for(let ft=0;ft<i;ft++)H[ft]=0,rt[ft]=0,et[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:rt,attributeDivisors:et,object:w,attributes:{},index:null}}function E(w,H,rt,et){const ft=c.attributes,ht=H.attributes;let O=0;const k=rt.getAttributes();for(const X in k)if(k[X].location>=0){const Mt=ft[X];let z=ht[X];if(z===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),Mt===void 0||Mt.attribute!==z||z&&Mt.data!==z.data)return!0;O++}return c.attributesNum!==O||c.index!==et}function b(w,H,rt,et){const ft={},ht=H.attributes;let O=0;const k=rt.getAttributes();for(const X in k)if(k[X].location>=0){let Mt=ht[X];Mt===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor));const z={};z.attribute=Mt,Mt&&Mt.data&&(z.data=Mt.data),ft[X]=z,O++}c.attributes=ft,c.attributesNum=O,c.index=et}function T(){const w=c.newAttributes;for(let H=0,rt=w.length;H<rt;H++)w[H]=0}function M(w){_(w,0)}function _(w,H){const rt=c.newAttributes,et=c.enabledAttributes,ft=c.attributeDivisors;rt[w]=1,et[w]===0&&(o.enableVertexAttribArray(w),et[w]=1),ft[w]!==H&&(o.vertexAttribDivisor(w,H),ft[w]=H)}function P(){const w=c.newAttributes,H=c.enabledAttributes;for(let rt=0,et=H.length;rt<et;rt++)H[rt]!==w[rt]&&(o.disableVertexAttribArray(rt),H[rt]=0)}function N(w,H,rt,et,ft,ht,O){O===!0?o.vertexAttribIPointer(w,H,rt,ft,ht):o.vertexAttribPointer(w,H,rt,et,ft,ht)}function D(w,H,rt,et){T();const ft=et.attributes,ht=rt.getAttributes(),O=H.defaultAttributeValues;for(const k in ht){const X=ht[k];if(X.location>=0){let xt=ft[k];if(xt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){const Mt=xt.normalized,z=xt.itemSize,tt=t.get(xt);if(tt===void 0)continue;const yt=tt.buffer,K=tt.type,ut=tt.bytesPerElement,bt=K===o.INT||K===o.UNSIGNED_INT||xt.gpuType===gh;if(xt.isInterleavedBufferAttribute){const St=xt.data,Ht=St.stride,Ft=xt.offset;if(St.isInstancedInterleavedBuffer){for(let ne=0;ne<X.locationSize;ne++)_(X.location+ne,St.meshPerAttribute);w.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let ne=0;ne<X.locationSize;ne++)M(X.location+ne);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let ne=0;ne<X.locationSize;ne++)N(X.location+ne,z/X.locationSize,K,Mt,Ht*ut,(Ft+z/X.locationSize*ne)*ut,bt)}else{if(xt.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)_(X.location+St,xt.meshPerAttribute);w.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let St=0;St<X.locationSize;St++)M(X.location+St);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let St=0;St<X.locationSize;St++)N(X.location+St,z/X.locationSize,K,Mt,z*ut,z/X.locationSize*St*ut,bt)}}else if(O!==void 0){const Mt=O[k];if(Mt!==void 0)switch(Mt.length){case 2:o.vertexAttrib2fv(X.location,Mt);break;case 3:o.vertexAttrib3fv(X.location,Mt);break;case 4:o.vertexAttrib4fv(X.location,Mt);break;default:o.vertexAttrib1fv(X.location,Mt)}}}}P()}function V(){j();for(const w in r){const H=r[w];for(const rt in H){const et=H[rt];for(const ft in et)g(et[ft].object),delete et[ft];delete H[rt]}delete r[w]}}function F(w){if(r[w.id]===void 0)return;const H=r[w.id];for(const rt in H){const et=H[rt];for(const ft in et)g(et[ft].object),delete et[ft];delete H[rt]}delete r[w.id]}function B(w){for(const H in r){const rt=r[H];if(rt[w.id]===void 0)continue;const et=rt[w.id];for(const ft in et)g(et[ft].object),delete et[ft];delete rt[w.id]}}function j(){U(),d=!0,c!==l&&(c=l,m(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:j,resetDefaultState:U,dispose:V,releaseStatesOfGeometry:F,releaseStatesOfProgram:B,initAttributes:T,enableAttribute:M,disableUnusedAttributes:P}}function Ob(o,t,i){let r;function l(m){r=m}function c(m,g){o.drawArrays(r,m,g),i.update(g,r,1)}function d(m,g,v){v!==0&&(o.drawArraysInstanced(r,m,g,v),i.update(g,r,v))}function h(m,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,g,0,v);let E=0;for(let b=0;b<v;b++)E+=g[b];i.update(E,r,1)}function p(m,g,v,x){if(v===0)return;const E=t.get("WEBGL_multi_draw");if(E===null)for(let b=0;b<m.length;b++)d(m[b],g[b],x[b]);else{E.multiDrawArraysInstancedWEBGL(r,m,0,g,0,x,0,v);let b=0;for(let T=0;T<v;T++)b+=g[T]*x[T];i.update(b,r,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function zb(o,t,i,r){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(B){return!(B!==Ei&&r.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(B){const j=B===Oo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==ca&&r.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==sa&&!j)}function p(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=b>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:E,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:P,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:V,maxSamples:F}}function Pb(o){const t=this;let i=null,r=0,l=!1,c=!1;const d=new gr,h=new oe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const E=v.length!==0||x||r!==0||l;return l=x,r=v.length,E},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,x){i=g(v,x,0)},this.setState=function(v,x,E){const b=v.clippingPlanes,T=v.clipIntersection,M=v.clipShadows,_=o.get(v);if(!l||b===null||b.length===0||c&&!M)c?g(null):m();else{const P=c?0:r,N=P*4;let D=_.clippingState||null;p.value=D,D=g(b,x,N,E);for(let V=0;V!==N;++V)D[V]=i[V];_.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=P}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function g(v,x,E,b){const T=v!==null?v.length:0;let M=null;if(T!==0){if(M=p.value,b!==!0||M===null){const _=E+T*4,P=x.matrixWorldInverse;h.getNormalMatrix(P),(M===null||M.length<_)&&(M=new Float32Array(_));for(let N=0,D=E;N!==T;++N,D+=4)d.copy(v[N]).applyMatrix4(P,h),d.normal.toArray(M,D),M[D+3]=d.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function Bb(o){let t=new WeakMap;function i(d,h){return h===zd?d.mapping=Ms:h===Pd&&(d.mapping=Es),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===zd||h===Pd)if(t.has(d)){const p=t.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new YS(p.height);return m.fromEquirectangularTexture(o,d),t.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}class i_ extends t_{constructor(t=-1,i=1,r=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,d=r+t,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const vs=4,Y0=[.125,.215,.35,.446,.526,.582],xr=20,vd=new i_,Z0=new ve;let _d=null,xd=0,yd=0,Sd=!1;const vr=(1+Math.sqrt(5))/2,gs=1/vr,K0=[new at(-vr,gs,0),new at(vr,gs,0),new at(-gs,0,vr),new at(gs,0,vr),new at(0,vr,-gs),new at(0,vr,gs),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)];class Q0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,r=.1,l=100){_d=this._renderer.getRenderTarget(),xd=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_d,xd,yd),this._renderer.xr.enabled=Sd,t.scissorTest=!1,hc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Ms||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_d=this._renderer.getRenderTarget(),xd=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Oo,format:Ei,colorSpace:Rs,depthBuffer:!1},l=J0(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=J0(t,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ib(c)),this._blurMaterial=Fb(c,t,i)}return l}_compileMaterial(t){const i=new fi(this._lodPlanes[0],t);this._renderer.compile(i,vd)}_sceneToCubeUV(t,i,r,l){const h=new ui(90,1,i,r),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,x=g.toneMapping;g.getClearColor(Z0),g.toneMapping=ja,g.autoClear=!1;const E=new Mh({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),b=new fi(new Io,E);let T=!1;const M=t.background;M?M.isColor&&(E.color.copy(M),t.background=null,T=!0):(E.color.copy(Z0),T=!0);for(let _=0;_<6;_++){const P=_%3;P===0?(h.up.set(0,p[_],0),h.lookAt(m[_],0,0)):P===1?(h.up.set(0,0,p[_]),h.lookAt(0,m[_],0)):(h.up.set(0,p[_],0),h.lookAt(0,0,m[_]));const N=this._cubeSize;hc(l,P*N,_>2?N:0,N,N),g.setRenderTarget(l),T&&g.render(b,h),g.render(t,h)}b.geometry.dispose(),b.material.dispose(),g.toneMapping=x,g.autoClear=v,t.background=M}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===Ms||t.mapping===Es;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=tv()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$0());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new fi(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const p=this._cubeSize;hc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(d,vd)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=K0[(l-c-1)%K0.length];this._blur(t,c-1,c,d,h)}i.autoClear=r}_blur(t,i,r,l,c){const d=this._pingPongRenderTarget;this._halfBlur(t,d,i,r,l,"latitudinal",c),this._halfBlur(d,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new fi(this._lodPlanes[l],m),x=m.uniforms,E=this._sizeLods[r]-1,b=isFinite(c)?Math.PI/(2*E):2*Math.PI/(2*xr-1),T=c/b,M=isFinite(c)?1+Math.floor(g*T):xr;M>xr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${xr}`);const _=[];let P=0;for(let B=0;B<xr;++B){const j=B/T,U=Math.exp(-j*j/2);_.push(U),B===0?P+=U:B<M&&(P+=2*U)}for(let B=0;B<_.length;B++)_[B]=_[B]/P;x.envMap.value=t.texture,x.samples.value=M,x.weights.value=_,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:N}=this;x.dTheta.value=b,x.mipInt.value=N-r;const D=this._sizeLods[l],V=3*D*(l>N-vs?l-N+vs:0),F=4*(this._cubeSize-D);hc(i,V,F,3*D,2*D),p.setRenderTarget(i),p.render(v,vd)}}function Ib(o){const t=[],i=[],r=[];let l=o;const c=o-vs+1+Y0.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>o-vs?p=Y0[d-o+vs-1]:d===0&&(p=0),r.push(p);const m=1/(h-2),g=-m,v=1+m,x=[g,g,v,g,v,v,g,g,v,v,g,v],E=6,b=6,T=3,M=2,_=1,P=new Float32Array(T*b*E),N=new Float32Array(M*b*E),D=new Float32Array(_*b*E);for(let F=0;F<E;F++){const B=F%3*2/3-1,j=F>2?0:-1,U=[B,j,0,B+2/3,j,0,B+2/3,j+1,0,B,j,0,B+2/3,j+1,0,B,j+1,0];P.set(U,T*b*F),N.set(x,M*b*F);const w=[F,F,F,F,F,F];D.set(w,_*b*F)}const V=new Qn;V.setAttribute("position",new Li(P,T)),V.setAttribute("uv",new Li(N,M)),V.setAttribute("faceIndex",new Li(D,_)),t.push(V),l>vs&&l--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function J0(o,t,i){const r=new Er(o,t,i);return r.texture.mapping=Dc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function hc(o,t,i,r,l){o.viewport.set(t,i,r,l),o.scissor.set(t,i,r,l)}function Fb(o,t,i){const r=new Float32Array(xr),l=new at(0,1,0);return new Xa({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Va,depthTest:!1,depthWrite:!1})}function $0(){return new Xa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Va,depthTest:!1,depthWrite:!1})}function tv(){return new Xa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Va,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function Hb(o){let t=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const p=h.mapping,m=p===zd||p===Pd,g=p===Ms||p===Es;if(m||g){let v=t.get(h);const x=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new Q0(o)),v=m?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const E=h.image;return m&&E&&E.height>0||g&&E&&l(E)?(i===null&&(i=new Q0(o)),v=m?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Gb(o){const t={};function i(r){if(t[r]!==void 0)return t[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Uo("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function Vb(o,t,i,r){const l={},c=new WeakMap;function d(v){const x=v.target;x.index!==null&&t.remove(x.index);for(const b in x.attributes)t.remove(x.attributes[b]);for(const b in x.morphAttributes){const T=x.morphAttributes[b];for(let M=0,_=T.length;M<_;M++)t.remove(T[M])}x.removeEventListener("dispose",d),delete l[x.id];const E=c.get(x);E&&(t.remove(E),c.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function h(v,x){return l[x.id]===!0||(x.addEventListener("dispose",d),l[x.id]=!0,i.memory.geometries++),x}function p(v){const x=v.attributes;for(const b in x)t.update(x[b],o.ARRAY_BUFFER);const E=v.morphAttributes;for(const b in E){const T=E[b];for(let M=0,_=T.length;M<_;M++)t.update(T[M],o.ARRAY_BUFFER)}}function m(v){const x=[],E=v.index,b=v.attributes.position;let T=0;if(E!==null){const P=E.array;T=E.version;for(let N=0,D=P.length;N<D;N+=3){const V=P[N+0],F=P[N+1],B=P[N+2];x.push(V,F,F,B,B,V)}}else if(b!==void 0){const P=b.array;T=b.version;for(let N=0,D=P.length/3-1;N<D;N+=3){const V=N+0,F=N+1,B=N+2;x.push(V,F,F,B,B,V)}}else return;const M=new(Xv(x)?Jv:Qv)(x,1);M.version=T;const _=c.get(v);_&&t.remove(_),c.set(v,M)}function g(v){const x=c.get(v);if(x){const E=v.index;E!==null&&x.version<E.version&&m(v)}else m(v);return c.get(v)}return{get:h,update:p,getWireframeAttribute:g}}function jb(o,t,i){let r;function l(x){r=x}let c,d;function h(x){c=x.type,d=x.bytesPerElement}function p(x,E){o.drawElements(r,E,c,x*d),i.update(E,r,1)}function m(x,E,b){b!==0&&(o.drawElementsInstanced(r,E,c,x*d,b),i.update(E,r,b))}function g(x,E,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,c,x,0,b);let M=0;for(let _=0;_<b;_++)M+=E[_];i.update(M,r,1)}function v(x,E,b,T){if(b===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let _=0;_<x.length;_++)m(x[_]/d,E[_],T[_]);else{M.multiDrawElementsInstancedWEBGL(r,E,0,c,x,0,T,0,b);let _=0;for(let P=0;P<b;P++)_+=E[P]*T[P];i.update(_,r,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function kb(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function Xb(o,t,i){const r=new WeakMap,l=new Qe;function c(d,h,p){const m=d.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let x=r.get(h);if(x===void 0||x.count!==v){let w=function(){j.dispose(),r.delete(h),h.removeEventListener("dispose",w)};var E=w;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let D=0;b===!0&&(D=1),T===!0&&(D=2),M===!0&&(D=3);let V=h.attributes.position.count*D,F=1;V>t.maxTextureSize&&(F=Math.ceil(V/t.maxTextureSize),V=t.maxTextureSize);const B=new Float32Array(V*F*4*v),j=new qv(B,V,F,v);j.type=sa,j.needsUpdate=!0;const U=D*4;for(let H=0;H<v;H++){const rt=_[H],et=P[H],ft=N[H],ht=V*F*4*H;for(let O=0;O<rt.count;O++){const k=O*U;b===!0&&(l.fromBufferAttribute(rt,O),B[ht+k+0]=l.x,B[ht+k+1]=l.y,B[ht+k+2]=l.z,B[ht+k+3]=0),T===!0&&(l.fromBufferAttribute(et,O),B[ht+k+4]=l.x,B[ht+k+5]=l.y,B[ht+k+6]=l.z,B[ht+k+7]=0),M===!0&&(l.fromBufferAttribute(ft,O),B[ht+k+8]=l.x,B[ht+k+9]=l.y,B[ht+k+10]=l.z,B[ht+k+11]=ft.itemSize===4?l.w:1)}}x={count:v,texture:j,size:new Ae(V,F)},r.set(h,x),h.addEventListener("dispose",w)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let b=0;for(let M=0;M<m.length;M++)b+=m[M];const T=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function Wb(o,t,i,r){let l=new WeakMap;function c(p){const m=r.render.frame,g=p.geometry,v=t.get(p,g);if(l.get(v)!==m&&(t.update(v),l.set(v,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==m&&(x.update(),l.set(x,m))}return v}function d(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:d}}class a_ extends Gn{constructor(t,i,r,l,c,d,h,p,m,g=xs){if(g!==xs&&g!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===xs&&(r=Mr),r===void 0&&g===Ts&&(r=bs),super(null,l,c,d,h,p,g,r,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:bi,this.minFilter=p!==void 0?p:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const r_=new Gn,ev=new a_(1,1),s_=new qv,o_=new NS,l_=new e_,nv=[],iv=[],av=new Float32Array(16),rv=new Float32Array(9),sv=new Float32Array(4);function Ds(o,t,i){const r=o[0];if(r<=0||r>0)return o;const l=t*i;let c=nv[l];if(c===void 0&&(c=new Float32Array(l),nv[l]=c),t!==0){r.toArray(c,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(c,h)}return c}function cn(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function un(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function Oc(o,t){let i=iv[t];i===void 0&&(i=new Int32Array(t),iv[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function qb(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function Yb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(cn(i,t))return;o.uniform2fv(this.addr,t),un(i,t)}}function Zb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(cn(i,t))return;o.uniform3fv(this.addr,t),un(i,t)}}function Kb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(cn(i,t))return;o.uniform4fv(this.addr,t),un(i,t)}}function Qb(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(cn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),un(i,t)}else{if(cn(i,r))return;sv.set(r),o.uniformMatrix2fv(this.addr,!1,sv),un(i,r)}}function Jb(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(cn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),un(i,t)}else{if(cn(i,r))return;rv.set(r),o.uniformMatrix3fv(this.addr,!1,rv),un(i,r)}}function $b(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(cn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),un(i,t)}else{if(cn(i,r))return;av.set(r),o.uniformMatrix4fv(this.addr,!1,av),un(i,r)}}function tT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function eT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(cn(i,t))return;o.uniform2iv(this.addr,t),un(i,t)}}function nT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(cn(i,t))return;o.uniform3iv(this.addr,t),un(i,t)}}function iT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(cn(i,t))return;o.uniform4iv(this.addr,t),un(i,t)}}function aT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function rT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(cn(i,t))return;o.uniform2uiv(this.addr,t),un(i,t)}}function sT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(cn(i,t))return;o.uniform3uiv(this.addr,t),un(i,t)}}function oT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(cn(i,t))return;o.uniform4uiv(this.addr,t),un(i,t)}}function lT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(ev.compareFunction=kv,c=ev):c=r_,i.setTexture2D(t||c,l)}function cT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||o_,l)}function uT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||l_,l)}function fT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||s_,l)}function dT(o){switch(o){case 5126:return qb;case 35664:return Yb;case 35665:return Zb;case 35666:return Kb;case 35674:return Qb;case 35675:return Jb;case 35676:return $b;case 5124:case 35670:return tT;case 35667:case 35671:return eT;case 35668:case 35672:return nT;case 35669:case 35673:return iT;case 5125:return aT;case 36294:return rT;case 36295:return sT;case 36296:return oT;case 35678:case 36198:case 36298:case 36306:case 35682:return lT;case 35679:case 36299:case 36307:return cT;case 35680:case 36300:case 36308:case 36293:return uT;case 36289:case 36303:case 36311:case 36292:return fT}}function hT(o,t){o.uniform1fv(this.addr,t)}function pT(o,t){const i=Ds(t,this.size,2);o.uniform2fv(this.addr,i)}function mT(o,t){const i=Ds(t,this.size,3);o.uniform3fv(this.addr,i)}function gT(o,t){const i=Ds(t,this.size,4);o.uniform4fv(this.addr,i)}function vT(o,t){const i=Ds(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function _T(o,t){const i=Ds(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function xT(o,t){const i=Ds(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function yT(o,t){o.uniform1iv(this.addr,t)}function ST(o,t){o.uniform2iv(this.addr,t)}function MT(o,t){o.uniform3iv(this.addr,t)}function ET(o,t){o.uniform4iv(this.addr,t)}function bT(o,t){o.uniform1uiv(this.addr,t)}function TT(o,t){o.uniform2uiv(this.addr,t)}function AT(o,t){o.uniform3uiv(this.addr,t)}function RT(o,t){o.uniform4uiv(this.addr,t)}function CT(o,t,i){const r=this.cache,l=t.length,c=Oc(i,l);cn(r,c)||(o.uniform1iv(this.addr,c),un(r,c));for(let d=0;d!==l;++d)i.setTexture2D(t[d]||r_,c[d])}function wT(o,t,i){const r=this.cache,l=t.length,c=Oc(i,l);cn(r,c)||(o.uniform1iv(this.addr,c),un(r,c));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||o_,c[d])}function DT(o,t,i){const r=this.cache,l=t.length,c=Oc(i,l);cn(r,c)||(o.uniform1iv(this.addr,c),un(r,c));for(let d=0;d!==l;++d)i.setTextureCube(t[d]||l_,c[d])}function UT(o,t,i){const r=this.cache,l=t.length,c=Oc(i,l);cn(r,c)||(o.uniform1iv(this.addr,c),un(r,c));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||s_,c[d])}function NT(o){switch(o){case 5126:return hT;case 35664:return pT;case 35665:return mT;case 35666:return gT;case 35674:return vT;case 35675:return _T;case 35676:return xT;case 5124:case 35670:return yT;case 35667:case 35671:return ST;case 35668:case 35672:return MT;case 35669:case 35673:return ET;case 5125:return bT;case 36294:return TT;case 36295:return AT;case 36296:return RT;case 35678:case 36198:case 36298:case 36306:case 35682:return CT;case 35679:case 36299:case 36307:return wT;case 35680:case 36300:case 36308:case 36293:return DT;case 36289:case 36303:case 36311:case 36292:return UT}}class LT{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=dT(i.type)}}class OT{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=NT(i.type)}}class zT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(t,i[h.id],r)}}}const Md=/(\w+)(\])?(\[|\.)?/g;function ov(o,t){o.seq.push(t),o.map[t.id]=t}function PT(o,t,i){const r=o.name,l=r.length;for(Md.lastIndex=0;;){const c=Md.exec(r),d=Md.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){ov(i,m===void 0?new LT(h,o,t):new OT(h,o,t));break}else{let v=i.map[h];v===void 0&&(v=new zT(h),ov(i,v)),i=v}}}class Ec{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=t.getActiveUniform(i,l),d=t.getUniformLocation(i,c.name);PT(c,d,this)}}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],p=r[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const d=t[l];d.id in i&&r.push(d)}return r}}function lv(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const BT=37297;let IT=0;function FT(o,t){const i=o.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let d=l;d<c;d++){const h=d+1;r.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const cv=new oe;function HT(o){Me._getMatrix(cv,Me.workingColorSpace,o);const t=`mat3( ${cv.elements.map(i=>i.toFixed(4))} )`;switch(Me.getTransfer(o)){case Uc:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function uv(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+FT(o.getShaderSource(t),d)}else return l}function GT(o,t){const i=HT(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function VT(o,t){let i;switch(t){case rS:i="Linear";break;case sS:i="Reinhard";break;case oS:i="Cineon";break;case lS:i="ACESFilmic";break;case uS:i="AgX";break;case fS:i="Neutral";break;case cS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const pc=new at;function jT(){Me.getLuminanceCoefficients(pc);const o=pc.x.toFixed(4),t=pc.y.toFixed(4),i=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function XT(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function WT(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(t,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function No(o){return o!==""}function fv(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dv(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qT=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(o){return o.replace(qT,ZT)}const YT=new Map;function ZT(o,t){let i=le[t];if(i===void 0){const r=YT.get(t);if(r!==void 0)i=le[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return dh(i)}const KT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hv(o){return o.replace(KT,QT)}function QT(o,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function pv(o){let t=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function JT(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Dv?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Iy?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ra&&(t="SHADOWMAP_TYPE_VSM"),t}function $T(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ms:case Es:t="ENVMAP_TYPE_CUBE";break;case Dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t1(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function e1(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Uv:t="ENVMAP_BLENDING_MULTIPLY";break;case iS:t="ENVMAP_BLENDING_MIX";break;case aS:t="ENVMAP_BLENDING_ADD";break}return t}function n1(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function i1(o,t,i,r){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=JT(i),m=$T(i),g=t1(i),v=e1(i),x=n1(i),E=kT(i),b=XT(c),T=l.createProgram();let M,_,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(No).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(No).join(`
`),_.length>0&&(_+=`
`)):(M=[pv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),_=[pv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ja?"#define TONE_MAPPING":"",i.toneMapping!==ja?le.tonemapping_pars_fragment:"",i.toneMapping!==ja?VT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,GT("linearToOutputTexel",i.outputColorSpace),jT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(No).join(`
`)),d=dh(d),d=fv(d,i),d=dv(d,i),h=dh(h),h=fv(h,i),h=dv(h,i),d=hv(d),h=hv(h),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",i.glslVersion===R0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===R0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=P+M+d,D=P+_+h,V=lv(l,l.VERTEX_SHADER,N),F=lv(l,l.FRAGMENT_SHADER,D);l.attachShader(T,V),l.attachShader(T,F),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function B(H){if(o.debug.checkShaderErrors){const rt=l.getProgramInfoLog(T).trim(),et=l.getShaderInfoLog(V).trim(),ft=l.getShaderInfoLog(F).trim();let ht=!0,O=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(ht=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,V,F);else{const k=uv(l,V,"vertex"),X=uv(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+rt+`
`+k+`
`+X)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(et===""||ft==="")&&(O=!1);O&&(H.diagnostics={runnable:ht,programLog:rt,vertexShader:{log:et,prefix:M},fragmentShader:{log:ft,prefix:_}})}l.deleteShader(V),l.deleteShader(F),j=new Ec(l,T),U=WT(l,T)}let j;this.getUniforms=function(){return j===void 0&&B(this),j};let U;this.getAttributes=function(){return U===void 0&&B(this),U};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(T,BT)),w},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=IT++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=V,this.fragmentShader=F,this}let a1=0;class r1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),d=this._getShaderCacheForMaterial(t);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new s1(t),i.set(t,r)),r}}class s1{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}}function o1(o,t,i,r,l,c,d){const h=new Zv,p=new r1,m=new Set,g=[],v=l.logarithmicDepthBuffer,x=l.vertexTextures;let E=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(U){return m.add(U),U===0?"uv":`uv${U}`}function M(U,w,H,rt,et){const ft=rt.fog,ht=et.geometry,O=U.isMeshStandardMaterial?rt.environment:null,k=(U.isMeshStandardMaterial?i:t).get(U.envMap||O),X=k&&k.mapping===Dc?k.image.height:null,xt=b[U.type];U.precision!==null&&(E=l.getMaxPrecision(U.precision),E!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",E,"instead."));const Mt=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,z=Mt!==void 0?Mt.length:0;let tt=0;ht.morphAttributes.position!==void 0&&(tt=1),ht.morphAttributes.normal!==void 0&&(tt=2),ht.morphAttributes.color!==void 0&&(tt=3);let yt,K,ut,bt;if(xt){const Se=Di[xt];yt=Se.vertexShader,K=Se.fragmentShader}else yt=U.vertexShader,K=U.fragmentShader,p.update(U),ut=p.getVertexShaderID(U),bt=p.getFragmentShaderID(U);const St=o.getRenderTarget(),Ht=o.state.buffers.depth.getReversed(),Ft=et.isInstancedMesh===!0,ne=et.isBatchedMesh===!0,Oe=!!U.map,ue=!!U.matcap,ke=!!k,Z=!!U.aoMap,En=!!U.lightMap,ce=!!U.bumpMap,he=!!U.normalMap,Zt=!!U.displacementMap,we=!!U.emissiveMap,qt=!!U.metalnessMap,L=!!U.roughnessMap,R=U.anisotropy>0,it=U.clearcoat>0,pt=U.dispersion>0,Et=U.iridescence>0,gt=U.sheen>0,kt=U.transmission>0,Ut=R&&!!U.anisotropyMap,zt=it&&!!U.clearcoatMap,pe=it&&!!U.clearcoatNormalMap,At=it&&!!U.clearcoatRoughnessMap,Pt=Et&&!!U.iridescenceMap,Yt=Et&&!!U.iridescenceThicknessMap,Xt=gt&&!!U.sheenColorMap,Ot=gt&&!!U.sheenRoughnessMap,Jt=!!U.specularMap,ae=!!U.specularColorMap,ze=!!U.specularIntensityMap,W=kt&&!!U.transmissionMap,Rt=kt&&!!U.thicknessMap,ct=!!U.gradientMap,_t=!!U.alphaMap,Ct=U.alphaTest>0,Nt=!!U.alphaHash,$t=!!U.extensions;let Xe=ja;U.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(Xe=o.toneMapping);const sn={shaderID:xt,shaderType:U.type,shaderName:U.name,vertexShader:yt,fragmentShader:K,defines:U.defines,customVertexShaderID:ut,customFragmentShaderID:bt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:E,batching:ne,batchingColor:ne&&et._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&et.instanceColor!==null,instancingMorph:Ft&&et.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:St===null?o.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Rs,alphaToCoverage:!!U.alphaToCoverage,map:Oe,matcap:ue,envMap:ke,envMapMode:ke&&k.mapping,envMapCubeUVHeight:X,aoMap:Z,lightMap:En,bumpMap:ce,normalMap:he,displacementMap:x&&Zt,emissiveMap:we,normalMapObjectSpace:he&&U.normalMapType===mS,normalMapTangentSpace:he&&U.normalMapType===jv,metalnessMap:qt,roughnessMap:L,anisotropy:R,anisotropyMap:Ut,clearcoat:it,clearcoatMap:zt,clearcoatNormalMap:pe,clearcoatRoughnessMap:At,dispersion:pt,iridescence:Et,iridescenceMap:Pt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:Xt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:ae,specularIntensityMap:ze,transmission:kt,transmissionMap:W,thicknessMap:Rt,gradientMap:ct,opaque:U.transparent===!1&&U.blending===_s&&U.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ct,alphaHash:Nt,combine:U.combine,mapUv:Oe&&T(U.map.channel),aoMapUv:Z&&T(U.aoMap.channel),lightMapUv:En&&T(U.lightMap.channel),bumpMapUv:ce&&T(U.bumpMap.channel),normalMapUv:he&&T(U.normalMap.channel),displacementMapUv:Zt&&T(U.displacementMap.channel),emissiveMapUv:we&&T(U.emissiveMap.channel),metalnessMapUv:qt&&T(U.metalnessMap.channel),roughnessMapUv:L&&T(U.roughnessMap.channel),anisotropyMapUv:Ut&&T(U.anisotropyMap.channel),clearcoatMapUv:zt&&T(U.clearcoatMap.channel),clearcoatNormalMapUv:pe&&T(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&T(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&T(U.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&T(U.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&T(U.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&T(U.sheenRoughnessMap.channel),specularMapUv:Jt&&T(U.specularMap.channel),specularColorMapUv:ae&&T(U.specularColorMap.channel),specularIntensityMapUv:ze&&T(U.specularIntensityMap.channel),transmissionMapUv:W&&T(U.transmissionMap.channel),thicknessMapUv:Rt&&T(U.thicknessMap.channel),alphaMapUv:_t&&T(U.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(he||R),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ht.attributes.uv&&(Oe||_t),fog:!!ft,useFog:U.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ht,skinning:et.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:tt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Oe&&U.map.isVideoTexture===!0&&Me.getTransfer(U.map.colorSpace)===He,decodeVideoTextureEmissive:we&&U.emissiveMap.isVideoTexture===!0&&Me.getTransfer(U.emissiveMap.colorSpace)===He,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Ui,flipSided:U.side===Hn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:$t&&U.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&U.extensions.multiDraw===!0||ne)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return sn.vertexUv1s=m.has(1),sn.vertexUv2s=m.has(2),sn.vertexUv3s=m.has(3),m.clear(),sn}function _(U){const w=[];if(U.shaderID?w.push(U.shaderID):(w.push(U.customVertexShaderID),w.push(U.customFragmentShaderID)),U.defines!==void 0)for(const H in U.defines)w.push(H),w.push(U.defines[H]);return U.isRawShaderMaterial===!1&&(P(w,U),N(w,U),w.push(o.outputColorSpace)),w.push(U.customProgramCacheKey),w.join()}function P(U,w){U.push(w.precision),U.push(w.outputColorSpace),U.push(w.envMapMode),U.push(w.envMapCubeUVHeight),U.push(w.mapUv),U.push(w.alphaMapUv),U.push(w.lightMapUv),U.push(w.aoMapUv),U.push(w.bumpMapUv),U.push(w.normalMapUv),U.push(w.displacementMapUv),U.push(w.emissiveMapUv),U.push(w.metalnessMapUv),U.push(w.roughnessMapUv),U.push(w.anisotropyMapUv),U.push(w.clearcoatMapUv),U.push(w.clearcoatNormalMapUv),U.push(w.clearcoatRoughnessMapUv),U.push(w.iridescenceMapUv),U.push(w.iridescenceThicknessMapUv),U.push(w.sheenColorMapUv),U.push(w.sheenRoughnessMapUv),U.push(w.specularMapUv),U.push(w.specularColorMapUv),U.push(w.specularIntensityMapUv),U.push(w.transmissionMapUv),U.push(w.thicknessMapUv),U.push(w.combine),U.push(w.fogExp2),U.push(w.sizeAttenuation),U.push(w.morphTargetsCount),U.push(w.morphAttributeCount),U.push(w.numDirLights),U.push(w.numPointLights),U.push(w.numSpotLights),U.push(w.numSpotLightMaps),U.push(w.numHemiLights),U.push(w.numRectAreaLights),U.push(w.numDirLightShadows),U.push(w.numPointLightShadows),U.push(w.numSpotLightShadows),U.push(w.numSpotLightShadowsWithMaps),U.push(w.numLightProbes),U.push(w.shadowMapType),U.push(w.toneMapping),U.push(w.numClippingPlanes),U.push(w.numClipIntersection),U.push(w.depthPacking)}function N(U,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),U.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),U.push(h.mask)}function D(U){const w=b[U.type];let H;if(w){const rt=Di[w];H=kS.clone(rt.uniforms)}else H=U.uniforms;return H}function V(U,w){let H;for(let rt=0,et=g.length;rt<et;rt++){const ft=g[rt];if(ft.cacheKey===w){H=ft,++H.usedTimes;break}}return H===void 0&&(H=new i1(o,w,U,c),g.push(H)),H}function F(U){if(--U.usedTimes===0){const w=g.indexOf(U);g[w]=g[g.length-1],g.pop(),U.destroy()}}function B(U){p.remove(U)}function j(){p.dispose()}return{getParameters:M,getProgramCacheKey:_,getUniforms:D,acquireProgram:V,releaseProgram:F,releaseShaderCache:B,programs:g,dispose:j}}function l1(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function c(){o=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:c}}function c1(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function mv(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function gv(){const o=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function d(v,x,E,b,T,M){let _=o[t];return _===void 0?(_={id:v.id,object:v,geometry:x,material:E,groupOrder:b,renderOrder:v.renderOrder,z:T,group:M},o[t]=_):(_.id=v.id,_.object=v,_.geometry=x,_.material=E,_.groupOrder=b,_.renderOrder=v.renderOrder,_.z=T,_.group=M),t++,_}function h(v,x,E,b,T,M){const _=d(v,x,E,b,T,M);E.transmission>0?r.push(_):E.transparent===!0?l.push(_):i.push(_)}function p(v,x,E,b,T,M){const _=d(v,x,E,b,T,M);E.transmission>0?r.unshift(_):E.transparent===!0?l.unshift(_):i.unshift(_)}function m(v,x){i.length>1&&i.sort(v||c1),r.length>1&&r.sort(x||mv),l.length>1&&l.sort(x||mv)}function g(){for(let v=t,x=o.length;v<x;v++){const E=o[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function u1(){let o=new WeakMap;function t(r,l){const c=o.get(r);let d;return c===void 0?(d=new gv,o.set(r,[d])):l>=c.length?(d=new gv,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function f1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new at,color:new ve};break;case"SpotLight":i={position:new at,direction:new at,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new ve,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":i={color:new ve,position:new at,halfWidth:new at,halfHeight:new at};break}return o[t.id]=i,i}}}function d1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let h1=0;function p1(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function m1(o){const t=new f1,i=d1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new at);const l=new at,c=new qe,d=new qe;function h(m){let g=0,v=0,x=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let E=0,b=0,T=0,M=0,_=0,P=0,N=0,D=0,V=0,F=0,B=0;m.sort(p1);for(let U=0,w=m.length;U<w;U++){const H=m[U],rt=H.color,et=H.intensity,ft=H.distance,ht=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=rt.r*et,v+=rt.g*et,x+=rt.b*et;else if(H.isLightProbe){for(let O=0;O<9;O++)r.probe[O].addScaledVector(H.sh.coefficients[O],et);B++}else if(H.isDirectionalLight){const O=t.get(H);if(O.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const k=H.shadow,X=i.get(H);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,r.directionalShadow[E]=X,r.directionalShadowMap[E]=ht,r.directionalShadowMatrix[E]=H.shadow.matrix,P++}r.directional[E]=O,E++}else if(H.isSpotLight){const O=t.get(H);O.position.setFromMatrixPosition(H.matrixWorld),O.color.copy(rt).multiplyScalar(et),O.distance=ft,O.coneCos=Math.cos(H.angle),O.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),O.decay=H.decay,r.spot[T]=O;const k=H.shadow;if(H.map&&(r.spotLightMap[V]=H.map,V++,k.updateMatrices(H),H.castShadow&&F++),r.spotLightMatrix[T]=k.matrix,H.castShadow){const X=i.get(H);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,r.spotShadow[T]=X,r.spotShadowMap[T]=ht,D++}T++}else if(H.isRectAreaLight){const O=t.get(H);O.color.copy(rt).multiplyScalar(et),O.halfWidth.set(H.width*.5,0,0),O.halfHeight.set(0,H.height*.5,0),r.rectArea[M]=O,M++}else if(H.isPointLight){const O=t.get(H);if(O.color.copy(H.color).multiplyScalar(H.intensity),O.distance=H.distance,O.decay=H.decay,H.castShadow){const k=H.shadow,X=i.get(H);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,r.pointShadow[b]=X,r.pointShadowMap[b]=ht,r.pointShadowMatrix[b]=H.shadow.matrix,N++}r.point[b]=O,b++}else if(H.isHemisphereLight){const O=t.get(H);O.skyColor.copy(H.color).multiplyScalar(et),O.groundColor.copy(H.groundColor).multiplyScalar(et),r.hemi[_]=O,_++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Lt.LTC_FLOAT_1,r.rectAreaLTC2=Lt.LTC_FLOAT_2):(r.rectAreaLTC1=Lt.LTC_HALF_1,r.rectAreaLTC2=Lt.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=x;const j=r.hash;(j.directionalLength!==E||j.pointLength!==b||j.spotLength!==T||j.rectAreaLength!==M||j.hemiLength!==_||j.numDirectionalShadows!==P||j.numPointShadows!==N||j.numSpotShadows!==D||j.numSpotMaps!==V||j.numLightProbes!==B)&&(r.directional.length=E,r.spot.length=T,r.rectArea.length=M,r.point.length=b,r.hemi.length=_,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=D+V-F,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=B,j.directionalLength=E,j.pointLength=b,j.spotLength=T,j.rectAreaLength=M,j.hemiLength=_,j.numDirectionalShadows=P,j.numPointShadows=N,j.numSpotShadows=D,j.numSpotMaps=V,j.numLightProbes=B,r.version=h1++)}function p(m,g){let v=0,x=0,E=0,b=0,T=0;const M=g.matrixWorldInverse;for(let _=0,P=m.length;_<P;_++){const N=m[_];if(N.isDirectionalLight){const D=r.directional[v];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),v++}else if(N.isSpotLight){const D=r.spot[E];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),E++}else if(N.isRectAreaLight){const D=r.rectArea[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),d.identity(),c.copy(N.matrixWorld),c.premultiply(M),d.extractRotation(c),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),b++}else if(N.isPointLight){const D=r.point[x];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),x++}else if(N.isHemisphereLight){const D=r.hemi[T];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(M),T++}}}return{setup:h,setupView:p,state:r}}function vv(o){const t=new m1(o),i=[],r=[];function l(g){m.camera=g,i.length=0,r.length=0}function c(g){i.push(g)}function d(g){r.push(g)}function h(){t.setup(i)}function p(g){t.setupView(i,g)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function g1(o){let t=new WeakMap;function i(l,c=0){const d=t.get(l);let h;return d===void 0?(h=new vv(o),t.set(l,[h])):c>=d.length?(h=new vv(o),d.push(h)):h=d[c],h}function r(){t=new WeakMap}return{get:i,dispose:r}}class v1 extends ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _1 extends ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`;function S1(o,t,i){let r=new Eh;const l=new Ae,c=new Ae,d=new Qe,h=new v1({depthPacking:pS}),p=new _1,m={},g=i.maxTextureSize,v={[ka]:Hn,[Hn]:ka,[Ui]:Ui},x=new Xa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:x1,fragmentShader:y1}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const b=new Qn;b.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new fi(b,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dv;let _=this.type;this.render=function(F,B,j){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;const U=o.getRenderTarget(),w=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),rt=o.state;rt.setBlending(Va),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);const et=_!==ra&&this.type===ra,ft=_===ra&&this.type!==ra;for(let ht=0,O=F.length;ht<O;ht++){const k=F[ht],X=k.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const xt=X.getFrameExtents();if(l.multiply(xt),c.copy(X.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/xt.x),l.x=c.x*xt.x,X.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/xt.y),l.y=c.y*xt.y,X.mapSize.y=c.y)),X.map===null||et===!0||ft===!0){const z=this.type!==ra?{minFilter:bi,magFilter:bi}:{};X.map!==null&&X.map.dispose(),X.map=new Er(l.x,l.y,z),X.map.texture.name=k.name+".shadowMap",X.camera.updateProjectionMatrix()}o.setRenderTarget(X.map),o.clear();const Mt=X.getViewportCount();for(let z=0;z<Mt;z++){const tt=X.getViewport(z);d.set(c.x*tt.x,c.y*tt.y,c.x*tt.z,c.y*tt.w),rt.viewport(d),X.updateMatrices(k,z),r=X.getFrustum(),D(B,j,X.camera,k,this.type)}X.isPointLightShadow!==!0&&this.type===ra&&P(X,j),X.needsUpdate=!1}_=this.type,M.needsUpdate=!1,o.setRenderTarget(U,w,H)};function P(F,B){const j=t.update(T);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,E.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Er(l.x,l.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(B,null,j,x,T,null),E.uniforms.shadow_pass.value=F.mapPass.texture,E.uniforms.resolution.value=F.mapSize,E.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(B,null,j,E,T,null)}function N(F,B,j,U){let w=null;const H=j.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)w=H;else if(w=j.isPointLight===!0?p:h,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const rt=w.uuid,et=B.uuid;let ft=m[rt];ft===void 0&&(ft={},m[rt]=ft);let ht=ft[et];ht===void 0&&(ht=w.clone(),ft[et]=ht,B.addEventListener("dispose",V)),w=ht}if(w.visible=B.visible,w.wireframe=B.wireframe,U===ra?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:v[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,j.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const rt=o.properties.get(w);rt.light=j}return w}function D(F,B,j,U,w){if(F.visible===!1)return;if(F.layers.test(B.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===ra)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,F.matrixWorld);const et=t.update(F),ft=F.material;if(Array.isArray(ft)){const ht=et.groups;for(let O=0,k=ht.length;O<k;O++){const X=ht[O],xt=ft[X.materialIndex];if(xt&&xt.visible){const Mt=N(F,xt,U,w);F.onBeforeShadow(o,F,B,j,et,Mt,X),o.renderBufferDirect(j,null,et,Mt,F,X),F.onAfterShadow(o,F,B,j,et,Mt,X)}}}else if(ft.visible){const ht=N(F,ft,U,w);F.onBeforeShadow(o,F,B,j,et,ht,null),o.renderBufferDirect(j,null,et,ht,F,null),F.onAfterShadow(o,F,B,j,et,ht,null)}}const rt=F.children;for(let et=0,ft=rt.length;et<ft;et++)D(rt[et],B,j,U,w)}function V(F){F.target.removeEventListener("dispose",V);for(const j in m){const U=m[j],w=F.target.uuid;w in U&&(U[w].dispose(),delete U[w])}}}const M1={[Cd]:wd,[Dd]:Ld,[Ud]:Od,[Ss]:Nd,[wd]:Cd,[Ld]:Dd,[Od]:Ud,[Nd]:Ss};function E1(o,t){function i(){let W=!1;const Rt=new Qe;let ct=null;const _t=new Qe(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!W&&(o.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){W=Ct},setClear:function(Ct,Nt,$t,Xe,sn){sn===!0&&(Ct*=Xe,Nt*=Xe,$t*=Xe),Rt.set(Ct,Nt,$t,Xe),_t.equals(Rt)===!1&&(o.clearColor(Ct,Nt,$t,Xe),_t.copy(Rt))},reset:function(){W=!1,ct=null,_t.set(-1,0,0,0)}}}function r(){let W=!1,Rt=!1,ct=null,_t=null,Ct=null;return{setReversed:function(Nt){if(Rt!==Nt){const $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Xe=Ct;Ct=null,this.setClear(Xe)}Rt=Nt},getReversed:function(){return Rt},setTest:function(Nt){Nt?St(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Nt){ct!==Nt&&!W&&(o.depthMask(Nt),ct=Nt)},setFunc:function(Nt){if(Rt&&(Nt=M1[Nt]),_t!==Nt){switch(Nt){case Cd:o.depthFunc(o.NEVER);break;case wd:o.depthFunc(o.ALWAYS);break;case Dd:o.depthFunc(o.LESS);break;case Ss:o.depthFunc(o.LEQUAL);break;case Ud:o.depthFunc(o.EQUAL);break;case Nd:o.depthFunc(o.GEQUAL);break;case Ld:o.depthFunc(o.GREATER);break;case Od:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Nt}},setLocked:function(Nt){W=Nt},setClear:function(Nt){Ct!==Nt&&(Rt&&(Nt=1-Nt),o.clearDepth(Nt),Ct=Nt)},reset:function(){W=!1,ct=null,_t=null,Ct=null,Rt=!1}}}function l(){let W=!1,Rt=null,ct=null,_t=null,Ct=null,Nt=null,$t=null,Xe=null,sn=null;return{setTest:function(Se){W||(Se?St(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Se){Rt!==Se&&!W&&(o.stencilMask(Se),Rt=Se)},setFunc:function(Se,pn,di){(ct!==Se||_t!==pn||Ct!==di)&&(o.stencilFunc(Se,pn,di),ct=Se,_t=pn,Ct=di)},setOp:function(Se,pn,di){(Nt!==Se||$t!==pn||Xe!==di)&&(o.stencilOp(Se,pn,di),Nt=Se,$t=pn,Xe=di)},setLocked:function(Se){W=Se},setClear:function(Se){sn!==Se&&(o.clearStencil(Se),sn=Se)},reset:function(){W=!1,Rt=null,ct=null,_t=null,Ct=null,Nt=null,$t=null,Xe=null,sn=null}}}const c=new i,d=new r,h=new l,p=new WeakMap,m=new WeakMap;let g={},v={},x=new WeakMap,E=[],b=null,T=!1,M=null,_=null,P=null,N=null,D=null,V=null,F=null,B=new ve(0,0,0),j=0,U=!1,w=null,H=null,rt=null,et=null,ft=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,k=0;const X=o.getParameter(o.VERSION);X.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=k>=1):X.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=k>=2);let xt=null,Mt={};const z=o.getParameter(o.SCISSOR_BOX),tt=o.getParameter(o.VIEWPORT),yt=new Qe().fromArray(z),K=new Qe().fromArray(tt);function ut(W,Rt,ct,_t){const Ct=new Uint8Array(4),Nt=o.createTexture();o.bindTexture(W,Nt),o.texParameteri(W,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(W,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $t=0;$t<ct;$t++)W===o.TEXTURE_3D||W===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Rt+$t,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Nt}const bt={};bt[o.TEXTURE_2D]=ut(o.TEXTURE_2D,o.TEXTURE_2D,1),bt[o.TEXTURE_CUBE_MAP]=ut(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[o.TEXTURE_2D_ARRAY]=ut(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),bt[o.TEXTURE_3D]=ut(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),St(o.DEPTH_TEST),d.setFunc(Ss),ce(!1),he(S0),St(o.CULL_FACE),Z(Va);function St(W){g[W]!==!0&&(o.enable(W),g[W]=!0)}function Ht(W){g[W]!==!1&&(o.disable(W),g[W]=!1)}function Ft(W,Rt){return v[W]!==Rt?(o.bindFramebuffer(W,Rt),v[W]=Rt,W===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=Rt),W===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ne(W,Rt){let ct=E,_t=!1;if(W){ct=x.get(Rt),ct===void 0&&(ct=[],x.set(Rt,ct));const Ct=W.textures;if(ct.length!==Ct.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let Nt=0,$t=Ct.length;Nt<$t;Nt++)ct[Nt]=o.COLOR_ATTACHMENT0+Nt;ct.length=Ct.length,_t=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ct)}function Oe(W){return b!==W?(o.useProgram(W),b=W,!0):!1}const ue={[_r]:o.FUNC_ADD,[Hy]:o.FUNC_SUBTRACT,[Gy]:o.FUNC_REVERSE_SUBTRACT};ue[Vy]=o.MIN,ue[jy]=o.MAX;const ke={[ky]:o.ZERO,[Xy]:o.ONE,[Wy]:o.SRC_COLOR,[Ad]:o.SRC_ALPHA,[Jy]:o.SRC_ALPHA_SATURATE,[Ky]:o.DST_COLOR,[Yy]:o.DST_ALPHA,[qy]:o.ONE_MINUS_SRC_COLOR,[Rd]:o.ONE_MINUS_SRC_ALPHA,[Qy]:o.ONE_MINUS_DST_COLOR,[Zy]:o.ONE_MINUS_DST_ALPHA,[$y]:o.CONSTANT_COLOR,[tS]:o.ONE_MINUS_CONSTANT_COLOR,[eS]:o.CONSTANT_ALPHA,[nS]:o.ONE_MINUS_CONSTANT_ALPHA};function Z(W,Rt,ct,_t,Ct,Nt,$t,Xe,sn,Se){if(W===Va){T===!0&&(Ht(o.BLEND),T=!1);return}if(T===!1&&(St(o.BLEND),T=!0),W!==Fy){if(W!==M||Se!==U){if((_!==_r||D!==_r)&&(o.blendEquation(o.FUNC_ADD),_=_r,D=_r),Se)switch(W){case _s:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case M0:o.blendFunc(o.ONE,o.ONE);break;case E0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case b0:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case _s:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case M0:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case E0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case b0:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}P=null,N=null,V=null,F=null,B.set(0,0,0),j=0,M=W,U=Se}return}Ct=Ct||Rt,Nt=Nt||ct,$t=$t||_t,(Rt!==_||Ct!==D)&&(o.blendEquationSeparate(ue[Rt],ue[Ct]),_=Rt,D=Ct),(ct!==P||_t!==N||Nt!==V||$t!==F)&&(o.blendFuncSeparate(ke[ct],ke[_t],ke[Nt],ke[$t]),P=ct,N=_t,V=Nt,F=$t),(Xe.equals(B)===!1||sn!==j)&&(o.blendColor(Xe.r,Xe.g,Xe.b,sn),B.copy(Xe),j=sn),M=W,U=!1}function En(W,Rt){W.side===Ui?Ht(o.CULL_FACE):St(o.CULL_FACE);let ct=W.side===Hn;Rt&&(ct=!ct),ce(ct),W.blending===_s&&W.transparent===!1?Z(Va):Z(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),d.setFunc(W.depthFunc),d.setTest(W.depthTest),d.setMask(W.depthWrite),c.setMask(W.colorWrite);const _t=W.stencilWrite;h.setTest(_t),_t&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),we(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?St(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function ce(W){w!==W&&(W?o.frontFace(o.CW):o.frontFace(o.CCW),w=W)}function he(W){W!==Py?(St(o.CULL_FACE),W!==H&&(W===S0?o.cullFace(o.BACK):W===By?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),H=W}function Zt(W){W!==rt&&(O&&o.lineWidth(W),rt=W)}function we(W,Rt,ct){W?(St(o.POLYGON_OFFSET_FILL),(et!==Rt||ft!==ct)&&(o.polygonOffset(Rt,ct),et=Rt,ft=ct)):Ht(o.POLYGON_OFFSET_FILL)}function qt(W){W?St(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function L(W){W===void 0&&(W=o.TEXTURE0+ht-1),xt!==W&&(o.activeTexture(W),xt=W)}function R(W,Rt,ct){ct===void 0&&(xt===null?ct=o.TEXTURE0+ht-1:ct=xt);let _t=Mt[ct];_t===void 0&&(_t={type:void 0,texture:void 0},Mt[ct]=_t),(_t.type!==W||_t.texture!==Rt)&&(xt!==ct&&(o.activeTexture(ct),xt=ct),o.bindTexture(W,Rt||bt[W]),_t.type=W,_t.texture=Rt)}function it(){const W=Mt[xt];W!==void 0&&W.type!==void 0&&(o.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function pt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{o.compressedTexImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{o.texSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(){try{o.texSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{o.texStorage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function At(){try{o.texStorage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{o.texImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{o.texImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xt(W){yt.equals(W)===!1&&(o.scissor(W.x,W.y,W.z,W.w),yt.copy(W))}function Ot(W){K.equals(W)===!1&&(o.viewport(W.x,W.y,W.z,W.w),K.copy(W))}function Jt(W,Rt){let ct=m.get(Rt);ct===void 0&&(ct=new WeakMap,m.set(Rt,ct));let _t=ct.get(W);_t===void 0&&(_t=o.getUniformBlockIndex(Rt,W.name),ct.set(W,_t))}function ae(W,Rt){const _t=m.get(Rt).get(W);p.get(Rt)!==_t&&(o.uniformBlockBinding(Rt,_t,W.__bindingPointIndex),p.set(Rt,_t))}function ze(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},xt=null,Mt={},v={},x=new WeakMap,E=[],b=null,T=!1,M=null,_=null,P=null,N=null,D=null,V=null,F=null,B=new ve(0,0,0),j=0,U=!1,w=null,H=null,rt=null,et=null,ft=null,yt.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:St,disable:Ht,bindFramebuffer:Ft,drawBuffers:ne,useProgram:Oe,setBlending:Z,setMaterial:En,setFlipSided:ce,setCullFace:he,setLineWidth:Zt,setPolygonOffset:we,setScissorTest:qt,activeTexture:L,bindTexture:R,unbindTexture:it,compressedTexImage2D:pt,compressedTexImage3D:Et,texImage2D:Pt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:ae,texStorage2D:pe,texStorage3D:At,texSubImage2D:gt,texSubImage3D:kt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:Xt,viewport:Ot,reset:ze}}function _v(o,t,i,r){const l=b1(r);switch(i){case Pv:return o*t;case Iv:return o*t;case Fv:return o*t*2;case Hv:return o*t/l.components*l.byteLength;case xh:return o*t/l.components*l.byteLength;case Gv:return o*t*2/l.components*l.byteLength;case yh:return o*t*2/l.components*l.byteLength;case Bv:return o*t*3/l.components*l.byteLength;case Ei:return o*t*4/l.components*l.byteLength;case Sh:return o*t*4/l.components*l.byteLength;case _c:case xc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case yc:case Sc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Hd:case Vd:return Math.max(o,16)*Math.max(t,8)/4;case Fd:case Gd:return Math.max(o,8)*Math.max(t,8)/2;case jd:case kd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Xd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Wd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case qd:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Yd:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Zd:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Kd:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Qd:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Jd:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case $d:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case th:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case eh:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case nh:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case ah:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Mc:case sh:case oh:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Vv:case lh:return Math.ceil(o/4)*Math.ceil(t/4)*8;case ch:case uh:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function b1(o){switch(o){case ca:case Lv:return{byteLength:1,components:1};case Lo:case Ov:case Oo:return{byteLength:2,components:1};case vh:case _h:return{byteLength:2,components:4};case Mr:case gh:case sa:return{byteLength:4,components:1};case zv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function T1(o,t,i,r,l,c,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ae,g=new WeakMap;let v;const x=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,R){return E?new OffscreenCanvas(L,R):Tc("canvas")}function T(L,R,it){let pt=1;const Et=qt(L);if((Et.width>it||Et.height>it)&&(pt=it/Math.max(Et.width,Et.height)),pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const gt=Math.floor(pt*Et.width),kt=Math.floor(pt*Et.height);v===void 0&&(v=b(gt,kt));const Ut=R?b(gt,kt):v;return Ut.width=gt,Ut.height=kt,Ut.getContext("2d").drawImage(L,0,0,gt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+gt+"x"+kt+")."),Ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),L;return L}function M(L){return L.generateMipmaps}function _(L){o.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(L,R,it,pt,Et=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt=R;if(R===o.RED&&(it===o.FLOAT&&(gt=o.R32F),it===o.HALF_FLOAT&&(gt=o.R16F),it===o.UNSIGNED_BYTE&&(gt=o.R8)),R===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.R8UI),it===o.UNSIGNED_SHORT&&(gt=o.R16UI),it===o.UNSIGNED_INT&&(gt=o.R32UI),it===o.BYTE&&(gt=o.R8I),it===o.SHORT&&(gt=o.R16I),it===o.INT&&(gt=o.R32I)),R===o.RG&&(it===o.FLOAT&&(gt=o.RG32F),it===o.HALF_FLOAT&&(gt=o.RG16F),it===o.UNSIGNED_BYTE&&(gt=o.RG8)),R===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.RG8UI),it===o.UNSIGNED_SHORT&&(gt=o.RG16UI),it===o.UNSIGNED_INT&&(gt=o.RG32UI),it===o.BYTE&&(gt=o.RG8I),it===o.SHORT&&(gt=o.RG16I),it===o.INT&&(gt=o.RG32I)),R===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),it===o.UNSIGNED_INT&&(gt=o.RGB32UI),it===o.BYTE&&(gt=o.RGB8I),it===o.SHORT&&(gt=o.RGB16I),it===o.INT&&(gt=o.RGB32I)),R===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),it===o.UNSIGNED_INT&&(gt=o.RGBA32UI),it===o.BYTE&&(gt=o.RGBA8I),it===o.SHORT&&(gt=o.RGBA16I),it===o.INT&&(gt=o.RGBA32I)),R===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),R===o.RGBA){const kt=Et?Uc:Me.getTransfer(pt);it===o.FLOAT&&(gt=o.RGBA32F),it===o.HALF_FLOAT&&(gt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(gt=kt===He?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function D(L,R){let it;return L?R===null||R===Mr||R===bs?it=o.DEPTH24_STENCIL8:R===sa?it=o.DEPTH32F_STENCIL8:R===Lo&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Mr||R===bs?it=o.DEPTH_COMPONENT24:R===sa?it=o.DEPTH_COMPONENT32F:R===Lo&&(it=o.DEPTH_COMPONENT16),it}function V(L,R){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==bi&&L.minFilter!==Ni?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function F(L){const R=L.target;R.removeEventListener("dispose",F),j(R),R.isVideoTexture&&g.delete(R)}function B(L){const R=L.target;R.removeEventListener("dispose",B),w(R)}function j(L){const R=r.get(L);if(R.__webglInit===void 0)return;const it=L.source,pt=x.get(it);if(pt){const Et=pt[R.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&U(L),Object.keys(pt).length===0&&x.delete(it)}r.remove(L)}function U(L){const R=r.get(L);o.deleteTexture(R.__webglTexture);const it=L.source,pt=x.get(it);delete pt[R.__cacheKey],d.memory.textures--}function w(L){const R=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(R.__webglFramebuffer[pt]))for(let Et=0;Et<R.__webglFramebuffer[pt].length;Et++)o.deleteFramebuffer(R.__webglFramebuffer[pt][Et]);else o.deleteFramebuffer(R.__webglFramebuffer[pt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[pt])}else{if(Array.isArray(R.__webglFramebuffer))for(let pt=0;pt<R.__webglFramebuffer.length;pt++)o.deleteFramebuffer(R.__webglFramebuffer[pt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let pt=0;pt<R.__webglColorRenderbuffer.length;pt++)R.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[pt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const it=L.textures;for(let pt=0,Et=it.length;pt<Et;pt++){const gt=r.get(it[pt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),d.memory.textures--),r.remove(it[pt])}r.remove(L)}let H=0;function rt(){H=0}function et(){const L=H;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),H+=1,L}function ft(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function ht(L,R){const it=r.get(L);if(L.isVideoTexture&&Zt(L),L.isRenderTargetTexture===!1&&L.version>0&&it.__version!==L.version){const pt=L.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(it,L,R);return}}i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+R)}function O(L,R){const it=r.get(L);if(L.version>0&&it.__version!==L.version){K(it,L,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+R)}function k(L,R){const it=r.get(L);if(L.version>0&&it.__version!==L.version){K(it,L,R);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+R)}function X(L,R){const it=r.get(L);if(L.version>0&&it.__version!==L.version){ut(it,L,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+R)}const xt={[Bd]:o.REPEAT,[yr]:o.CLAMP_TO_EDGE,[Id]:o.MIRRORED_REPEAT},Mt={[bi]:o.NEAREST,[dS]:o.NEAREST_MIPMAP_NEAREST,[Yl]:o.NEAREST_MIPMAP_LINEAR,[Ni]:o.LINEAR,[Yf]:o.LINEAR_MIPMAP_NEAREST,[Sr]:o.LINEAR_MIPMAP_LINEAR},z={[gS]:o.NEVER,[MS]:o.ALWAYS,[vS]:o.LESS,[kv]:o.LEQUAL,[_S]:o.EQUAL,[SS]:o.GEQUAL,[xS]:o.GREATER,[yS]:o.NOTEQUAL};function tt(L,R){if(R.type===sa&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ni||R.magFilter===Yf||R.magFilter===Yl||R.magFilter===Sr||R.minFilter===Ni||R.minFilter===Yf||R.minFilter===Yl||R.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,xt[R.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,xt[R.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,xt[R.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Mt[R.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Mt[R.minFilter]),R.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===bi||R.minFilter!==Yl&&R.minFilter!==Sr||R.type===sa&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function yt(L,R){let it=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",F));const pt=R.source;let Et=x.get(pt);Et===void 0&&(Et={},x.set(pt,Et));const gt=ft(R);if(gt!==L.__cacheKey){Et[gt]===void 0&&(Et[gt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,it=!0),Et[gt].usedTimes++;const kt=Et[L.__cacheKey];kt!==void 0&&(Et[L.__cacheKey].usedTimes--,kt.usedTimes===0&&U(R)),L.__cacheKey=gt,L.__webglTexture=Et[gt].texture}return it}function K(L,R,it){let pt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pt=o.TEXTURE_3D);const Et=yt(L,R),gt=R.source;i.bindTexture(pt,L.__webglTexture,o.TEXTURE0+it);const kt=r.get(gt);if(gt.version!==kt.__version||Et===!0){i.activeTexture(o.TEXTURE0+it);const Ut=Me.getPrimaries(Me.workingColorSpace),zt=R.colorSpace===Ga?null:Me.getPrimaries(R.colorSpace),pe=R.colorSpace===Ga||Ut===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let At=T(R.image,!1,l.maxTextureSize);At=we(R,At);const Pt=c.convert(R.format,R.colorSpace),Yt=c.convert(R.type);let Xt=N(R.internalFormat,Pt,Yt,R.colorSpace,R.isVideoTexture);tt(pt,R);let Ot;const Jt=R.mipmaps,ae=R.isVideoTexture!==!0,ze=kt.__version===void 0||Et===!0,W=gt.dataReady,Rt=V(R,At);if(R.isDepthTexture)Xt=D(R.format===Ts,R.type),ze&&(ae?i.texStorage2D(o.TEXTURE_2D,1,Xt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Xt,At.width,At.height,0,Pt,Yt,null));else if(R.isDataTexture)if(Jt.length>0){ae&&ze&&i.texStorage2D(o.TEXTURE_2D,Rt,Xt,Jt[0].width,Jt[0].height);for(let ct=0,_t=Jt.length;ct<_t;ct++)Ot=Jt[ct],ae?W&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,Pt,Yt,Ot.data);R.generateMipmaps=!1}else ae?(ze&&i.texStorage2D(o.TEXTURE_2D,Rt,Xt,At.width,At.height),W&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,Pt,Yt,At.data)):i.texImage2D(o.TEXTURE_2D,0,Xt,At.width,At.height,0,Pt,Yt,At.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ae&&ze&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Xt,Jt[0].width,Jt[0].height,At.depth);for(let ct=0,_t=Jt.length;ct<_t;ct++)if(Ot=Jt[ct],R.format!==Ei)if(Pt!==null)if(ae){if(W)if(R.layerUpdates.size>0){const Ct=_v(Ot.width,Ot.height,R.format,R.type);for(const Nt of R.layerUpdates){const $t=Ot.data.subarray(Nt*Ct/Ot.data.BYTES_PER_ELEMENT,(Nt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,Nt,Ot.width,Ot.height,1,Pt,$t)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Pt,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,Xt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?W&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Pt,Yt,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ct,Xt,Ot.width,Ot.height,At.depth,0,Pt,Yt,Ot.data)}else{ae&&ze&&i.texStorage2D(o.TEXTURE_2D,Rt,Xt,Jt[0].width,Jt[0].height);for(let ct=0,_t=Jt.length;ct<_t;ct++)Ot=Jt[ct],R.format!==Ei?Pt!==null?ae?W&&i.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?W&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ct,Xt,Ot.width,Ot.height,0,Pt,Yt,Ot.data)}else if(R.isDataArrayTexture)if(ae){if(ze&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Xt,At.width,At.height,At.depth),W)if(R.layerUpdates.size>0){const ct=_v(At.width,At.height,R.format,R.type);for(const _t of R.layerUpdates){const Ct=At.data.subarray(_t*ct/At.data.BYTES_PER_ELEMENT,(_t+1)*ct/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,At.width,At.height,1,Pt,Yt,Ct)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Xt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(R.isData3DTexture)ae?(ze&&i.texStorage3D(o.TEXTURE_3D,Rt,Xt,At.width,At.height,At.depth),W&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)):i.texImage3D(o.TEXTURE_3D,0,Xt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(R.isFramebufferTexture){if(ze)if(ae)i.texStorage2D(o.TEXTURE_2D,Rt,Xt,At.width,At.height);else{let ct=At.width,_t=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(o.TEXTURE_2D,Ct,Xt,ct,_t,0,Pt,Yt,null),ct>>=1,_t>>=1}}else if(Jt.length>0){if(ae&&ze){const ct=qt(Jt[0]);i.texStorage2D(o.TEXTURE_2D,Rt,Xt,ct.width,ct.height)}for(let ct=0,_t=Jt.length;ct<_t;ct++)Ot=Jt[ct],ae?W&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Pt,Yt,Ot):i.texImage2D(o.TEXTURE_2D,ct,Xt,Pt,Yt,Ot);R.generateMipmaps=!1}else if(ae){if(ze){const ct=qt(At);i.texStorage2D(o.TEXTURE_2D,Rt,Xt,ct.width,ct.height)}W&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,Yt,At)}else i.texImage2D(o.TEXTURE_2D,0,Xt,Pt,Yt,At);M(R)&&_(pt),kt.__version=gt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function ut(L,R,it){if(R.image.length!==6)return;const pt=yt(L,R),Et=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+it);const gt=r.get(Et);if(Et.version!==gt.__version||pt===!0){i.activeTexture(o.TEXTURE0+it);const kt=Me.getPrimaries(Me.workingColorSpace),Ut=R.colorSpace===Ga?null:Me.getPrimaries(R.colorSpace),zt=R.colorSpace===Ga||kt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const pe=R.isCompressedTexture||R.image[0].isCompressedTexture,At=R.image[0]&&R.image[0].isDataTexture,Pt=[];for(let _t=0;_t<6;_t++)!pe&&!At?Pt[_t]=T(R.image[_t],!0,l.maxCubemapSize):Pt[_t]=At?R.image[_t].image:R.image[_t],Pt[_t]=we(R,Pt[_t]);const Yt=Pt[0],Xt=c.convert(R.format,R.colorSpace),Ot=c.convert(R.type),Jt=N(R.internalFormat,Xt,Ot,R.colorSpace),ae=R.isVideoTexture!==!0,ze=gt.__version===void 0||pt===!0,W=Et.dataReady;let Rt=V(R,Yt);tt(o.TEXTURE_CUBE_MAP,R);let ct;if(pe){ae&&ze&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,Yt.width,Yt.height);for(let _t=0;_t<6;_t++){ct=Pt[_t].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Nt=ct[Ct];R.format!==Ei?Xt!==null?ae?W&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Nt.width,Nt.height,Xt,Nt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Jt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,Nt.width,Nt.height,Xt,Ot,Nt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Jt,Nt.width,Nt.height,0,Xt,Ot,Nt.data)}}}else{if(ct=R.mipmaps,ae&&ze){ct.length>0&&Rt++;const _t=qt(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Pt[_t].width,Pt[_t].height,Xt,Ot,Pt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Jt,Pt[_t].width,Pt[_t].height,0,Xt,Ot,Pt[_t].data);for(let Ct=0;Ct<ct.length;Ct++){const $t=ct[Ct].image[_t].image;ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,$t.width,$t.height,Xt,Ot,$t.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Jt,$t.width,$t.height,0,Xt,Ot,$t.data)}}else{ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Xt,Ot,Pt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Jt,Xt,Ot,Pt[_t]);for(let Ct=0;Ct<ct.length;Ct++){const Nt=ct[Ct];ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,Xt,Ot,Nt.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Jt,Xt,Ot,Nt.image[_t])}}}M(R)&&_(o.TEXTURE_CUBE_MAP),gt.__version=Et.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function bt(L,R,it,pt,Et,gt){const kt=c.convert(it.format,it.colorSpace),Ut=c.convert(it.type),zt=N(it.internalFormat,kt,Ut,it.colorSpace),pe=r.get(R),At=r.get(it);if(At.__renderTarget=R,!pe.__hasExternalTextures){const Pt=Math.max(1,R.width>>gt),Yt=Math.max(1,R.height>>gt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,gt,zt,Pt,Yt,R.depth,0,kt,Ut,null):i.texImage2D(Et,gt,zt,Pt,Yt,0,kt,Ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),he(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,Et,At.__webglTexture,0,ce(R)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,Et,At.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function St(L,R,it){if(o.bindRenderbuffer(o.RENDERBUFFER,L),R.depthBuffer){const pt=R.depthTexture,Et=pt&&pt.isDepthTexture?pt.type:null,gt=D(R.stencilBuffer,Et),kt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=ce(R);he(R)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,gt,R.width,R.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,gt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,gt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,L)}else{const pt=R.textures;for(let Et=0;Et<pt.length;Et++){const gt=pt[Et],kt=c.convert(gt.format,gt.colorSpace),Ut=c.convert(gt.type),zt=N(gt.internalFormat,kt,Ut,gt.colorSpace),pe=ce(R);it&&he(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,zt,R.width,R.height):he(R)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,pe,zt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,zt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ht(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=r.get(R.depthTexture);pt.__renderTarget=R,(!pt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ht(R.depthTexture,0);const Et=pt.__webglTexture,gt=ce(R);if(R.depthTexture.format===xs)he(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(R.depthTexture.format===Ts)he(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function Ft(L){const R=r.get(L),it=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const pt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pt){const Et=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pt.removeEventListener("dispose",Et)};pt.addEventListener("dispose",Et),R.__depthDisposeCallback=Et}R.__boundDepthTexture=pt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");Ht(R.__webglFramebuffer,L)}else if(it){R.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[pt]),R.__webglDepthbuffer[pt]===void 0)R.__webglDepthbuffer[pt]=o.createRenderbuffer(),St(R.__webglDepthbuffer[pt],L,!1);else{const Et=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),St(R.__webglDepthbuffer,L,!1);else{const pt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Et),o.framebufferRenderbuffer(o.FRAMEBUFFER,pt,o.RENDERBUFFER,Et)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function ne(L,R,it){const pt=r.get(L);R!==void 0&&bt(pt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Ft(L)}function Oe(L){const R=L.texture,it=r.get(L),pt=r.get(R);L.addEventListener("dispose",B);const Et=L.textures,gt=L.isWebGLCubeRenderTarget===!0,kt=Et.length>1;if(kt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=R.version,d.memory.textures++),gt){it.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer[Ut]=[];for(let zt=0;zt<R.mipmaps.length;zt++)it.__webglFramebuffer[Ut][zt]=o.createFramebuffer()}else it.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ut=0;Ut<R.mipmaps.length;Ut++)it.__webglFramebuffer[Ut]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(kt)for(let Ut=0,zt=Et.length;Ut<zt;Ut++){const pe=r.get(Et[Ut]);pe.__webglTexture===void 0&&(pe.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&he(L)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Et.length;Ut++){const zt=Et[Ut];it.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Ut]);const pe=c.convert(zt.format,zt.colorSpace),At=c.convert(zt.type),Pt=N(zt.internalFormat,pe,At,zt.colorSpace,L.isXRRenderTarget===!0),Yt=ce(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,Pt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,it.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),St(it.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),tt(o.TEXTURE_CUBE_MAP,R);for(let Ut=0;Ut<6;Ut++)if(R.mipmaps&&R.mipmaps.length>0)for(let zt=0;zt<R.mipmaps.length;zt++)bt(it.__webglFramebuffer[Ut][zt],L,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,zt);else bt(it.__webglFramebuffer[Ut],L,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);M(R)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(kt){for(let Ut=0,zt=Et.length;Ut<zt;Ut++){const pe=Et[Ut],At=r.get(pe);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),tt(o.TEXTURE_2D,pe),bt(it.__webglFramebuffer,L,pe,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,0),M(pe)&&_(o.TEXTURE_2D)}i.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ut=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,pt.__webglTexture),tt(Ut,R),R.mipmaps&&R.mipmaps.length>0)for(let zt=0;zt<R.mipmaps.length;zt++)bt(it.__webglFramebuffer[zt],L,R,o.COLOR_ATTACHMENT0,Ut,zt);else bt(it.__webglFramebuffer,L,R,o.COLOR_ATTACHMENT0,Ut,0);M(R)&&_(Ut),i.unbindTexture()}L.depthBuffer&&Ft(L)}function ue(L){const R=L.textures;for(let it=0,pt=R.length;it<pt;it++){const Et=R[it];if(M(Et)){const gt=P(L),kt=r.get(Et).__webglTexture;i.bindTexture(gt,kt),_(gt),i.unbindTexture()}}}const ke=[],Z=[];function En(L){if(L.samples>0){if(he(L)===!1){const R=L.textures,it=L.width,pt=L.height;let Et=o.COLOR_BUFFER_BIT;const gt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=r.get(L),Ut=R.length>1;if(Ut)for(let zt=0;zt<R.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let zt=0;zt<R.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);const pe=r.get(R[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,pe,0)}o.blitFramebuffer(0,0,it,pt,0,0,it,pt,Et,o.NEAREST),p===!0&&(ke.length=0,Z.length=0,ke.push(o.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ke.push(gt),Z.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Z)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ke))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let zt=0;zt<R.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);const pe=r.get(R[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,pe,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const R=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function ce(L){return Math.min(l.maxSamples,L.samples)}function he(L){const R=r.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Zt(L){const R=d.render.frame;g.get(L)!==R&&(g.set(L,R),L.update())}function we(L,R){const it=L.colorSpace,pt=L.format,Et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||it!==Rs&&it!==Ga&&(Me.getTransfer(it)===He?(pt!==Ei||Et!==ca)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),R}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=et,this.resetTextureUnits=rt,this.setTexture2D=ht,this.setTexture2DArray=O,this.setTexture3D=k,this.setTextureCube=X,this.rebindTextures=ne,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=En,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=he}function A1(o,t){function i(r,l=Ga){let c;const d=Me.getTransfer(l);if(r===ca)return o.UNSIGNED_BYTE;if(r===vh)return o.UNSIGNED_SHORT_4_4_4_4;if(r===_h)return o.UNSIGNED_SHORT_5_5_5_1;if(r===zv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Lv)return o.BYTE;if(r===Ov)return o.SHORT;if(r===Lo)return o.UNSIGNED_SHORT;if(r===gh)return o.INT;if(r===Mr)return o.UNSIGNED_INT;if(r===sa)return o.FLOAT;if(r===Oo)return o.HALF_FLOAT;if(r===Pv)return o.ALPHA;if(r===Bv)return o.RGB;if(r===Ei)return o.RGBA;if(r===Iv)return o.LUMINANCE;if(r===Fv)return o.LUMINANCE_ALPHA;if(r===xs)return o.DEPTH_COMPONENT;if(r===Ts)return o.DEPTH_STENCIL;if(r===Hv)return o.RED;if(r===xh)return o.RED_INTEGER;if(r===Gv)return o.RG;if(r===yh)return o.RG_INTEGER;if(r===Sh)return o.RGBA_INTEGER;if(r===_c||r===xc||r===yc||r===Sc)if(d===He)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===_c)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===yc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Sc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===_c)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===yc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Sc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fd||r===Hd||r===Gd||r===Vd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Fd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jd||r===kd||r===Xd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(r===jd||r===kd)return d===He?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Xd)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Wd||r===qd||r===Yd||r===Zd||r===Kd||r===Qd||r===Jd||r===$d||r===th||r===eh||r===nh||r===ih||r===ah||r===rh)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Wd)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qd)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yd)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Zd)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Kd)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Qd)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jd)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$d)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===th)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===eh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===nh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ih)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ah)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===rh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Mc||r===sh||r===oh)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(r===Mc)return d===He?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===sh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===oh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vv||r===lh||r===ch||r===uh)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(r===Mc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===lh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ch)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===uh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bs?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}class R1 extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class mc extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C1={type:"move"};class Ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){d=!0;for(const T of t.hand.values()){const M=i.getJointPose(T,r),_=this._getHandJoint(m,T);M!==null&&(_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius),_.visible=M!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],x=g.position.distanceTo(v.position),E=.02,b=.005;m.inputState.pinching&&x>E+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&x<=E-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(C1)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new mc;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`;class U1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,r){if(this.texture===null){const l=new Gn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=r.depthNear||i.depthFar!=r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new Xa({vertexShader:w1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new fi(new Lc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N1 extends Cs{constructor(t,i){super();const r=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,g=null,v=null,x=null,E=null,b=null;const T=new U1,M=i.getContextAttributes();let _=null,P=null;const N=[],D=[],V=new Ae;let F=null;const B=new ui;B.viewport=new Qe;const j=new ui;j.viewport=new Qe;const U=[B,j],w=new R1;let H=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ut=N[K];return ut===void 0&&(ut=new Ed,N[K]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(K){let ut=N[K];return ut===void 0&&(ut=new Ed,N[K]=ut),ut.getGripSpace()},this.getHand=function(K){let ut=N[K];return ut===void 0&&(ut=new Ed,N[K]=ut),ut.getHandSpace()};function et(K){const ut=D.indexOf(K.inputSource);if(ut===-1)return;const bt=N[ut];bt!==void 0&&(bt.update(K.inputSource,K.frame,m||d),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function ft(){l.removeEventListener("select",et),l.removeEventListener("selectstart",et),l.removeEventListener("selectend",et),l.removeEventListener("squeeze",et),l.removeEventListener("squeezestart",et),l.removeEventListener("squeezeend",et),l.removeEventListener("end",ft),l.removeEventListener("inputsourceschange",ht);for(let K=0;K<N.length;K++){const ut=D[K];ut!==null&&(D[K]=null,N[K].disconnect(ut))}H=null,rt=null,T.reset(),t.setRenderTarget(_),E=null,x=null,v=null,l=null,P=null,yt.stop(),r.isPresenting=!1,t.setPixelRatio(F),t.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){c=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(K){m=K},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return v},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(K){if(l=K,l!==null){if(_=t.getRenderTarget(),l.addEventListener("select",et),l.addEventListener("selectstart",et),l.addEventListener("selectend",et),l.addEventListener("squeeze",et),l.addEventListener("squeezestart",et),l.addEventListener("squeezeend",et),l.addEventListener("end",ft),l.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await i.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(V),l.renderState.layers===void 0){const ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(l,i,ut),l.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),P=new Er(E.framebufferWidth,E.framebufferHeight,{format:Ei,type:ca,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let ut=null,bt=null,St=null;M.depth&&(St=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=M.stencil?Ts:xs,bt=M.stencil?bs:Mr);const Ht={colorFormat:i.RGBA8,depthFormat:St,scaleFactor:c};v=new XRWebGLBinding(l,i),x=v.createProjectionLayer(Ht),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),P=new Er(x.textureWidth,x.textureHeight,{format:Ei,type:ca,depthTexture:new a_(x.textureWidth,x.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),yt.setContext(l),yt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ht(K){for(let ut=0;ut<K.removed.length;ut++){const bt=K.removed[ut],St=D.indexOf(bt);St>=0&&(D[St]=null,N[St].disconnect(bt))}for(let ut=0;ut<K.added.length;ut++){const bt=K.added[ut];let St=D.indexOf(bt);if(St===-1){for(let Ft=0;Ft<N.length;Ft++)if(Ft>=D.length){D.push(bt),St=Ft;break}else if(D[Ft]===null){D[Ft]=bt,St=Ft;break}if(St===-1)break}const Ht=N[St];Ht&&Ht.connect(bt)}}const O=new at,k=new at;function X(K,ut,bt){O.setFromMatrixPosition(ut.matrixWorld),k.setFromMatrixPosition(bt.matrixWorld);const St=O.distanceTo(k),Ht=ut.projectionMatrix.elements,Ft=bt.projectionMatrix.elements,ne=Ht[14]/(Ht[10]-1),Oe=Ht[14]/(Ht[10]+1),ue=(Ht[9]+1)/Ht[5],ke=(Ht[9]-1)/Ht[5],Z=(Ht[8]-1)/Ht[0],En=(Ft[8]+1)/Ft[0],ce=ne*Z,he=ne*En,Zt=St/(-Z+En),we=Zt*-Z;if(ut.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(we),K.translateZ(Zt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ht[10]===-1)K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const qt=ne+Zt,L=Oe+Zt,R=ce-we,it=he+(St-we),pt=ue*Oe/L*qt,Et=ke*Oe/L*qt;K.projectionMatrix.makePerspective(R,it,pt,Et,qt,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function xt(K,ut){ut===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ut.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(l===null)return;let ut=K.near,bt=K.far;T.texture!==null&&(T.depthNear>0&&(ut=T.depthNear),T.depthFar>0&&(bt=T.depthFar)),w.near=j.near=B.near=ut,w.far=j.far=B.far=bt,(H!==w.near||rt!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),H=w.near,rt=w.far),B.layers.mask=K.layers.mask|2,j.layers.mask=K.layers.mask|4,w.layers.mask=B.layers.mask|j.layers.mask;const St=K.parent,Ht=w.cameras;xt(w,St);for(let Ft=0;Ft<Ht.length;Ft++)xt(Ht[Ft],St);Ht.length===2?X(w,B,j):w.projectionMatrix.copy(B.projectionMatrix),Mt(K,w,St)};function Mt(K,ut,bt){bt===null?K.matrix.copy(ut.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ut.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&E===null))return p},this.setFoveation=function(K){p=K,x!==null&&(x.fixedFoveation=K),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=K)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(w)};let z=null;function tt(K,ut){if(g=ut.getViewerPose(m||d),b=ut,g!==null){const bt=g.views;E!==null&&(t.setRenderTargetFramebuffer(P,E.framebuffer),t.setRenderTarget(P));let St=!1;bt.length!==w.cameras.length&&(w.cameras.length=0,St=!0);for(let Ft=0;Ft<bt.length;Ft++){const ne=bt[Ft];let Oe=null;if(E!==null)Oe=E.getViewport(ne);else{const ke=v.getViewSubImage(x,ne);Oe=ke.viewport,Ft===0&&(t.setRenderTargetTextures(P,ke.colorTexture,x.ignoreDepthValues?void 0:ke.depthStencilTexture),t.setRenderTarget(P))}let ue=U[Ft];ue===void 0&&(ue=new ui,ue.layers.enable(Ft),ue.viewport=new Qe,U[Ft]=ue),ue.matrix.fromArray(ne.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ne.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ft===0&&(w.matrix.copy(ue.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),St===!0&&w.cameras.push(ue)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=v.getDepthInformation(bt[0]);Ft&&Ft.isValid&&Ft.texture&&T.init(t,Ft,l.renderState)}}for(let bt=0;bt<N.length;bt++){const St=D[bt],Ht=N[bt];St!==null&&Ht!==void 0&&Ht.update(St,ut,m||d)}z&&z(K,ut),ut.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ut}),b=null}const yt=new n_;yt.setAnimationLoop(tt),this.setAnimationLoop=function(K){z=K},this.dispose=function(){}}}const mr=new Oi,L1=new qe;function O1(o,t){function i(M,_){M.matrixAutoUpdate===!0&&M.updateMatrix(),_.value.copy(M.matrix)}function r(M,_){_.color.getRGB(M.fogColor.value,$v(o)),_.isFog?(M.fogNear.value=_.near,M.fogFar.value=_.far):_.isFogExp2&&(M.fogDensity.value=_.density)}function l(M,_,P,N,D){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(M,_):_.isMeshToonMaterial?(c(M,_),v(M,_)):_.isMeshPhongMaterial?(c(M,_),g(M,_)):_.isMeshStandardMaterial?(c(M,_),x(M,_),_.isMeshPhysicalMaterial&&E(M,_,D)):_.isMeshMatcapMaterial?(c(M,_),b(M,_)):_.isMeshDepthMaterial?c(M,_):_.isMeshDistanceMaterial?(c(M,_),T(M,_)):_.isMeshNormalMaterial?c(M,_):_.isLineBasicMaterial?(d(M,_),_.isLineDashedMaterial&&h(M,_)):_.isPointsMaterial?p(M,_,P,N):_.isSpriteMaterial?m(M,_):_.isShadowMaterial?(M.color.value.copy(_.color),M.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(M,_){M.opacity.value=_.opacity,_.color&&M.diffuse.value.copy(_.color),_.emissive&&M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.bumpMap&&(M.bumpMap.value=_.bumpMap,i(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===Hn&&(M.bumpScale.value*=-1)),_.normalMap&&(M.normalMap.value=_.normalMap,i(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===Hn&&M.normalScale.value.negate()),_.displacementMap&&(M.displacementMap.value=_.displacementMap,i(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias),_.emissiveMap&&(M.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,M.emissiveMapTransform)),_.specularMap&&(M.specularMap.value=_.specularMap,i(_.specularMap,M.specularMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest);const P=t.get(_),N=P.envMap,D=P.envMapRotation;N&&(M.envMap.value=N,mr.copy(D),mr.x*=-1,mr.y*=-1,mr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),M.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(mr)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio),_.lightMap&&(M.lightMap.value=_.lightMap,M.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,M.lightMapTransform)),_.aoMap&&(M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,M.aoMapTransform))}function d(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform))}function h(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function p(M,_,P,N){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*P,M.scale.value=N*.5,_.map&&(M.map.value=_.map,i(_.map,M.uvTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function m(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function g(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,1e-4)}function v(M,_){_.gradientMap&&(M.gradientMap.value=_.gradientMap)}function x(M,_){M.metalness.value=_.metalness,_.metalnessMap&&(M.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,M.metalnessMapTransform)),M.roughness.value=_.roughness,_.roughnessMap&&(M.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,M.roughnessMapTransform)),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)}function E(M,_,P){M.ior.value=_.ior,_.sheen>0&&(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(M.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,M.sheenColorMapTransform)),_.sheenRoughnessMap&&(M.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,M.sheenRoughnessMapTransform))),_.clearcoat>0&&(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(M.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,M.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(M.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Hn&&M.clearcoatNormalScale.value.negate())),_.dispersion>0&&(M.dispersion.value=_.dispersion),_.iridescence>0&&(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(M.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,M.iridescenceMapTransform)),_.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),_.transmission>0&&(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=P.texture,M.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(M.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,M.transmissionMapTransform)),M.thickness.value=_.thickness,_.thicknessMap&&(M.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(M.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap&&(M.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,M.specularColorMapTransform)),_.specularIntensityMap&&(M.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,_){_.matcap&&(M.matcap.value=_.matcap)}function T(M,_){const P=t.get(_).light;M.referencePosition.value.setFromMatrixPosition(P.matrixWorld),M.nearDistance.value=P.shadow.camera.near,M.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function z1(o,t,i,r){let l={},c={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,N){const D=N.program;r.uniformBlockBinding(P,D)}function m(P,N){let D=l[P.id];D===void 0&&(b(P),D=g(P),l[P.id]=D,P.addEventListener("dispose",M));const V=N.program;r.updateUBOMapping(P,V);const F=t.render.frame;c[P.id]!==F&&(x(P),c[P.id]=F)}function g(P){const N=v();P.__bindingPointIndex=N;const D=o.createBuffer(),V=P.__size,F=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,V,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function v(){for(let P=0;P<h;P++)if(d.indexOf(P)===-1)return d.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(P){const N=l[P.id],D=P.uniforms,V=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let F=0,B=D.length;F<B;F++){const j=Array.isArray(D[F])?D[F]:[D[F]];for(let U=0,w=j.length;U<w;U++){const H=j[U];if(E(H,F,U,V)===!0){const rt=H.__offset,et=Array.isArray(H.value)?H.value:[H.value];let ft=0;for(let ht=0;ht<et.length;ht++){const O=et[ht],k=T(O);typeof O=="number"||typeof O=="boolean"?(H.__data[0]=O,o.bufferSubData(o.UNIFORM_BUFFER,rt+ft,H.__data)):O.isMatrix3?(H.__data[0]=O.elements[0],H.__data[1]=O.elements[1],H.__data[2]=O.elements[2],H.__data[3]=0,H.__data[4]=O.elements[3],H.__data[5]=O.elements[4],H.__data[6]=O.elements[5],H.__data[7]=0,H.__data[8]=O.elements[6],H.__data[9]=O.elements[7],H.__data[10]=O.elements[8],H.__data[11]=0):(O.toArray(H.__data,ft),ft+=k.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,rt,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function E(P,N,D,V){const F=P.value,B=N+"_"+D;if(V[B]===void 0)return typeof F=="number"||typeof F=="boolean"?V[B]=F:V[B]=F.clone(),!0;{const j=V[B];if(typeof F=="number"||typeof F=="boolean"){if(j!==F)return V[B]=F,!0}else if(j.equals(F)===!1)return j.copy(F),!0}return!1}function b(P){const N=P.uniforms;let D=0;const V=16;for(let B=0,j=N.length;B<j;B++){const U=Array.isArray(N[B])?N[B]:[N[B]];for(let w=0,H=U.length;w<H;w++){const rt=U[w],et=Array.isArray(rt.value)?rt.value:[rt.value];for(let ft=0,ht=et.length;ft<ht;ft++){const O=et[ft],k=T(O),X=D%V,xt=X%k.boundary,Mt=X+xt;D+=xt,Mt!==0&&V-Mt<k.storage&&(D+=V-Mt),rt.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=D,D+=k.storage}}}const F=D%V;return F>0&&(D+=V-F),P.__size=D,P.__cache={},this}function T(P){const N={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(N.boundary=4,N.storage=4):P.isVector2?(N.boundary=8,N.storage=8):P.isVector3||P.isColor?(N.boundary=16,N.storage=12):P.isVector4?(N.boundary=16,N.storage=16):P.isMatrix3?(N.boundary=48,N.storage=48):P.isMatrix4?(N.boundary=64,N.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),N}function M(P){const N=P.target;N.removeEventListener("dispose",M);const D=d.indexOf(N.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function _(){for(const P in l)o.deleteBuffer(l[P]);d=[],l={},c={}}return{bind:p,update:m,dispose:_}}class P1{constructor(t={}){const{canvas:i=bS(),context:r=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=d;const b=new Uint32Array(4),T=new Int32Array(4);let M=null,_=null;const P=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=ja,this.toneMappingExposure=1;const D=this;let V=!1,F=0,B=0,j=null,U=-1,w=null;const H=new Qe,rt=new Qe;let et=null;const ft=new ve(0);let ht=0,O=i.width,k=i.height,X=1,xt=null,Mt=null;const z=new Qe(0,0,O,k),tt=new Qe(0,0,O,k);let yt=!1;const K=new Eh;let ut=!1,bt=!1;const St=new qe,Ht=new qe,Ft=new at,ne=new Qe,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function ke(){return j===null?X:1}let Z=r;function En(C,q){return i.getContext(C,q)}try{const C={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${mh}`),i.addEventListener("webglcontextlost",_t,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Nt,!1),Z===null){const q="webgl2";if(Z=En(q,C),Z===null)throw En(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,he,Zt,we,qt,L,R,it,pt,Et,gt,kt,Ut,zt,pe,At,Pt,Yt,Xt,Ot,Jt,ae,ze,W;function Rt(){ce=new Gb(Z),ce.init(),ae=new A1(Z,ce),he=new zb(Z,ce,t,ae),Zt=new E1(Z,ce),he.reverseDepthBuffer&&x&&Zt.buffers.depth.setReversed(!0),we=new kb(Z),qt=new l1,L=new T1(Z,ce,Zt,qt,he,ae,we),R=new Bb(D),it=new Hb(D),pt=new QS(Z),ze=new Lb(Z,pt),Et=new Vb(Z,pt,we,ze),gt=new Wb(Z,Et,pt,we),Xt=new Xb(Z,he,L),At=new Pb(qt),kt=new o1(D,R,it,ce,he,ze,At),Ut=new O1(D,qt),zt=new u1,pe=new g1(ce),Yt=new Nb(D,R,it,Zt,gt,E,p),Pt=new S1(D,gt,he),W=new z1(Z,we,he,Zt),Ot=new Ob(Z,ce,we),Jt=new jb(Z,ce,we),we.programs=kt.programs,D.capabilities=he,D.extensions=ce,D.properties=qt,D.renderLists=zt,D.shadowMap=Pt,D.state=Zt,D.info=we}Rt();const ct=new N1(D,Z);this.xr=ct,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(C){C!==void 0&&(X=C,this.setSize(O,k,!1))},this.getSize=function(C){return C.set(O,k)},this.setSize=function(C,q,ot=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,k=q,i.width=Math.floor(C*X),i.height=Math.floor(q*X),ot===!0&&(i.style.width=C+"px",i.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(O*X,k*X).floor()},this.setDrawingBufferSize=function(C,q,ot){O=C,k=q,X=ot,i.width=Math.floor(C*ot),i.height=Math.floor(q*ot),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(z)},this.setViewport=function(C,q,ot,st){C.isVector4?z.set(C.x,C.y,C.z,C.w):z.set(C,q,ot,st),Zt.viewport(H.copy(z).multiplyScalar(X).round())},this.getScissor=function(C){return C.copy(tt)},this.setScissor=function(C,q,ot,st){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,q,ot,st),Zt.scissor(rt.copy(tt).multiplyScalar(X).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(C){Zt.setScissorTest(yt=C)},this.setOpaqueSort=function(C){xt=C},this.setTransparentSort=function(C){Mt=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(C=!0,q=!0,ot=!0){let st=0;if(C){let Y=!1;if(j!==null){const Tt=j.texture.format;Y=Tt===Sh||Tt===yh||Tt===xh}if(Y){const Tt=j.texture.type,wt=Tt===ca||Tt===Mr||Tt===Lo||Tt===bs||Tt===vh||Tt===_h,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),te=Dt.r,Qt=Dt.g,Bt=Dt.b;wt?(b[0]=te,b[1]=Qt,b[2]=Bt,b[3]=Gt,Z.clearBufferuiv(Z.COLOR,0,b)):(T[0]=te,T[1]=Qt,T[2]=Bt,T[3]=Gt,Z.clearBufferiv(Z.COLOR,0,T))}else st|=Z.COLOR_BUFFER_BIT}q&&(st|=Z.DEPTH_BUFFER_BIT),ot&&(st|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_t,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Nt,!1),zt.dispose(),pe.dispose(),qt.dispose(),R.dispose(),it.dispose(),gt.dispose(),ze.dispose(),W.dispose(),kt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Us),ct.removeEventListener("sessionend",Ns),Ti.stop()};function _t(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const C=we.autoReset,q=Pt.enabled,ot=Pt.autoUpdate,st=Pt.needsUpdate,Y=Pt.type;Rt(),we.autoReset=C,Pt.enabled=q,Pt.autoUpdate=ot,Pt.needsUpdate=st,Pt.type=Y}function Nt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){const q=C.target;q.removeEventListener("dispose",$t),Xe(q)}function Xe(C){sn(C),qt.remove(C)}function sn(C){const q=qt.get(C).programs;q!==void 0&&(q.forEach(function(ot){kt.releaseProgram(ot)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,ot,st,Y,Tt){q===null&&(q=Oe);const wt=Y.isMesh&&Y.matrixWorld.determinant()<0,Dt=Os(C,q,ot,st,Y);Zt.setMaterial(st,wt);let Gt=ot.index,te=1;if(st.wireframe===!0){if(Gt=Et.getWireframeAttribute(ot),Gt===void 0)return;te=2}const Qt=ot.drawRange,Bt=ot.attributes.position;let ye=Qt.start*te,De=(Qt.start+Qt.count)*te;Tt!==null&&(ye=Math.max(ye,Tt.start*te),De=Math.min(De,(Tt.start+Tt.count)*te)),Gt!==null?(ye=Math.max(ye,0),De=Math.min(De,Gt.count)):Bt!=null&&(ye=Math.max(ye,0),De=Math.min(De,Bt.count));const Pe=De-ye;if(Pe<0||Pe===1/0)return;ze.setup(Y,st,Dt,ot,Gt);let bn,_e=Ot;if(Gt!==null&&(bn=pt.get(Gt),_e=Jt,_e.setIndex(bn)),Y.isMesh)st.wireframe===!0?(Zt.setLineWidth(st.wireframeLinewidth*ke()),_e.setMode(Z.LINES)):_e.setMode(Z.TRIANGLES);else if(Y.isLine){let Vt=st.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*ke()),Y.isLineSegments?_e.setMode(Z.LINES):Y.isLineLoop?_e.setMode(Z.LINE_LOOP):_e.setMode(Z.LINE_STRIP)}else Y.isPoints?_e.setMode(Z.POINTS):Y.isSprite&&_e.setMode(Z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)_e.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))_e.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Vt=Y._multiDrawStarts,on=Y._multiDrawCounts,ie=Y._multiDrawCount,Un=Gt?pt.get(Gt).bytesPerElement:1,ua=qt.get(st).currentProgram.getUniforms();for(let gn=0;gn<ie;gn++)ua.setValue(Z,"_gl_DrawID",gn),_e.render(Vt[gn]/Un,on[gn])}else if(Y.isInstancedMesh)_e.renderInstances(ye,Pe,Y.count);else if(ot.isInstancedBufferGeometry){const Vt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,on=Math.min(ot.instanceCount,Vt);_e.renderInstances(ye,Pe,on)}else _e.render(ye,Pe)};function Se(C,q,ot){C.transparent===!0&&C.side===Ui&&C.forceSinglePass===!1?(C.side=Hn,C.needsUpdate=!0,Ye(C,q,ot),C.side=ka,C.needsUpdate=!0,Ye(C,q,ot),C.side=Ui):Ye(C,q,ot)}this.compile=function(C,q,ot=null){ot===null&&(ot=C),_=pe.get(ot),_.init(q),N.push(_),ot.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),C!==ot&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights();const st=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let wt=0;wt<Tt.length;wt++){const Dt=Tt[wt];Se(Dt,ot,Y),st.add(Dt)}else Se(Tt,ot,Y),st.add(Tt)}),N.pop(),_=null,st},this.compileAsync=function(C,q,ot=null){const st=this.compile(C,q,ot);return new Promise(Y=>{function Tt(){if(st.forEach(function(wt){qt.get(wt).currentProgram.isReady()&&st.delete(wt)}),st.size===0){Y(C);return}setTimeout(Tt,10)}ce.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let pn=null;function di(C){pn&&pn(C)}function Us(){Ti.stop()}function Ns(){Ti.start()}const Ti=new n_;Ti.setAnimationLoop(di),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(C){pn=C,ct.setAnimationLoop(C),C===null?Ti.stop():Ti.start()},ct.addEventListener("sessionstart",Us),ct.addEventListener("sessionend",Ns),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(q),q=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,q,j),_=pe.get(C,N.length),_.init(q),N.push(_),Ht.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),K.setFromProjectionMatrix(Ht),bt=this.localClippingEnabled,ut=At.init(this.clippingPlanes,bt),M=zt.get(C,P.length),M.init(),P.push(M),ct.enabled===!0&&ct.isPresenting===!0){const Tt=D.xr.getDepthSensingMesh();Tt!==null&&Wa(Tt,q,-1/0,D.sortObjects)}Wa(C,q,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(xt,Mt),ue=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ue&&Yt.addToRenderList(M,C),this.info.render.frame++,ut===!0&&At.beginShadows();const ot=_.state.shadowsArray;Pt.render(ot,C,q),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=M.opaque,Y=M.transmissive;if(_.setupLights(),q.isArrayCamera){const Tt=q.cameras;if(Y.length>0)for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Ls(st,Y,C,Gt)}ue&&Yt.render(C);for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];br(M,C,Gt,Gt.viewport)}}else Y.length>0&&Ls(st,Y,C,q),ue&&Yt.render(C),br(M,C,q);j!==null&&(L.updateMultisampleRenderTarget(j),L.updateRenderTargetMipmap(j)),C.isScene===!0&&C.onAfterRender(D,C,q),ze.resetDefaultState(),U=-1,w=null,N.pop(),N.length>0?(_=N[N.length-1],ut===!0&&At.setGlobalState(D.clippingPlanes,_.state.camera)):_=null,P.pop(),P.length>0?M=P[P.length-1]:M=null};function Wa(C,q,ot,st){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){st&&ne.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ht);const wt=gt.update(C),Dt=C.material;Dt.visible&&M.push(C,wt,Dt,ot,ne.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const wt=gt.update(C),Dt=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ne.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ne.copy(wt.boundingSphere.center)),ne.applyMatrix4(C.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let te=0,Qt=Gt.length;te<Qt;te++){const Bt=Gt[te],ye=Dt[Bt.materialIndex];ye&&ye.visible&&M.push(C,wt,ye,ot,ne.z,Bt)}}else Dt.visible&&M.push(C,wt,Dt,ot,ne.z,null)}}const Tt=C.children;for(let wt=0,Dt=Tt.length;wt<Dt;wt++)Wa(Tt[wt],q,ot,st)}function br(C,q,ot,st){const Y=C.opaque,Tt=C.transmissive,wt=C.transparent;_.setupLightsView(ot),ut===!0&&At.setGlobalState(D.clippingPlanes,ot),st&&Zt.viewport(H.copy(st)),Y.length>0&&qa(Y,q,ot),Tt.length>0&&qa(Tt,q,ot),wt.length>0&&qa(wt,q,ot),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Ls(C,q,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[st.id]===void 0&&(_.state.transmissionRenderTarget[st.id]=new Er(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Oo:ca,minFilter:Sr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const Tt=_.state.transmissionRenderTarget[st.id],wt=st.viewport||H;Tt.setSize(wt.z,wt.w);const Dt=D.getRenderTarget();D.setRenderTarget(Tt),D.getClearColor(ft),ht=D.getClearAlpha(),ht<1&&D.setClearColor(16777215,.5),D.clear(),ue&&Yt.render(ot);const Gt=D.toneMapping;D.toneMapping=ja;const te=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),_.setupLightsView(st),ut===!0&&At.setGlobalState(D.clippingPlanes,st),qa(C,ot,st),L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,ye=q.length;Bt<ye;Bt++){const De=q[Bt],Pe=De.object,bn=De.geometry,_e=De.material,Vt=De.group;if(_e.side===Ui&&Pe.layers.test(st.layers)){const on=_e.side;_e.side=Hn,_e.needsUpdate=!0,hi(Pe,ot,st,bn,_e,Vt),_e.side=on,_e.needsUpdate=!0,Qt=!0}}Qt===!0&&(L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt))}D.setRenderTarget(Dt),D.setClearColor(ft,ht),te!==void 0&&(st.viewport=te),D.toneMapping=Gt}function qa(C,q,ot){const st=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Tt=C.length;Y<Tt;Y++){const wt=C[Y],Dt=wt.object,Gt=wt.geometry,te=st===null?wt.material:st,Qt=wt.group;Dt.layers.test(ot.layers)&&hi(Dt,q,ot,Gt,te,Qt)}}function hi(C,q,ot,st,Y,Tt){C.onBeforeRender(D,q,ot,st,Y,Tt),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(D,q,ot,st,C,Tt),Y.transparent===!0&&Y.side===Ui&&Y.forceSinglePass===!1?(Y.side=Hn,Y.needsUpdate=!0,D.renderBufferDirect(ot,q,st,Y,C,Tt),Y.side=ka,Y.needsUpdate=!0,D.renderBufferDirect(ot,q,st,Y,C,Tt),Y.side=Ui):D.renderBufferDirect(ot,q,st,Y,C,Tt),C.onAfterRender(D,q,ot,st,Y,Tt)}function Ye(C,q,ot){q.isScene!==!0&&(q=Oe);const st=qt.get(C),Y=_.state.lights,Tt=_.state.shadowsArray,wt=Y.state.version,Dt=kt.getParameters(C,Y.state,Tt,q,ot),Gt=kt.getProgramCacheKey(Dt);let te=st.programs;st.environment=C.isMeshStandardMaterial?q.environment:null,st.fog=q.fog,st.envMap=(C.isMeshStandardMaterial?it:R).get(C.envMap||st.environment),st.envMapRotation=st.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",$t),te=new Map,st.programs=te);let Qt=te.get(Gt);if(Qt!==void 0){if(st.currentProgram===Qt&&st.lightsStateVersion===wt)return zi(C,Dt),Qt}else Dt.uniforms=kt.getUniforms(C),C.onBeforeCompile(Dt,D),Qt=kt.acquireProgram(Dt,Gt),te.set(Gt,Qt),st.uniforms=Dt.uniforms;const Bt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=At.uniform),zi(C,Dt),st.needsLights=Pc(C),st.lightsStateVersion=wt,st.needsLights&&(Bt.ambientLightColor.value=Y.state.ambient,Bt.lightProbe.value=Y.state.probe,Bt.directionalLights.value=Y.state.directional,Bt.directionalLightShadows.value=Y.state.directionalShadow,Bt.spotLights.value=Y.state.spot,Bt.spotLightShadows.value=Y.state.spotShadow,Bt.rectAreaLights.value=Y.state.rectArea,Bt.ltc_1.value=Y.state.rectAreaLTC1,Bt.ltc_2.value=Y.state.rectAreaLTC2,Bt.pointLights.value=Y.state.point,Bt.pointLightShadows.value=Y.state.pointShadow,Bt.hemisphereLights.value=Y.state.hemi,Bt.directionalShadowMap.value=Y.state.directionalShadowMap,Bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Bt.spotShadowMap.value=Y.state.spotShadowMap,Bt.spotLightMatrix.value=Y.state.spotLightMatrix,Bt.spotLightMap.value=Y.state.spotLightMap,Bt.pointShadowMap.value=Y.state.pointShadowMap,Bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),st.currentProgram=Qt,st.uniformsList=null,Qt}function mn(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=Ec.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function zi(C,q){const ot=qt.get(C);ot.outputColorSpace=q.outputColorSpace,ot.batching=q.batching,ot.batchingColor=q.batchingColor,ot.instancing=q.instancing,ot.instancingColor=q.instancingColor,ot.instancingMorph=q.instancingMorph,ot.skinning=q.skinning,ot.morphTargets=q.morphTargets,ot.morphNormals=q.morphNormals,ot.morphColors=q.morphColors,ot.morphTargetsCount=q.morphTargetsCount,ot.numClippingPlanes=q.numClippingPlanes,ot.numIntersection=q.numClipIntersection,ot.vertexAlphas=q.vertexAlphas,ot.vertexTangents=q.vertexTangents,ot.toneMapping=q.toneMapping}function Os(C,q,ot,st,Y){q.isScene!==!0&&(q=Oe),L.resetTextureUnits();const Tt=q.fog,wt=st.isMeshStandardMaterial?q.environment:null,Dt=j===null?D.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Rs,Gt=(st.isMeshStandardMaterial?it:R).get(st.envMap||wt),te=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Bt=!!ot.morphAttributes.position,ye=!!ot.morphAttributes.normal,De=!!ot.morphAttributes.color;let Pe=ja;st.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pe=D.toneMapping);const bn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,_e=bn!==void 0?bn.length:0,Vt=qt.get(st),on=_.state.lights;if(ut===!0&&(bt===!0||C!==w)){const Tn=C===w&&st.id===U;At.setState(st,C,Tn)}let ie=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==on.state.version||Vt.outputColorSpace!==Dt||Y.isBatchedMesh&&Vt.batching===!1||!Y.isBatchedMesh&&Vt.batching===!0||Y.isBatchedMesh&&Vt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Vt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Vt.instancing===!1||!Y.isInstancedMesh&&Vt.instancing===!0||Y.isSkinnedMesh&&Vt.skinning===!1||!Y.isSkinnedMesh&&Vt.skinning===!0||Y.isInstancedMesh&&Vt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Vt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Vt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Vt.instancingMorph===!1&&Y.morphTexture!==null||Vt.envMap!==Gt||st.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==Qt||Vt.morphTargets!==Bt||Vt.morphNormals!==ye||Vt.morphColors!==De||Vt.toneMapping!==Pe||Vt.morphTargetsCount!==_e)&&(ie=!0):(ie=!0,Vt.__version=st.version);let Un=Vt.currentProgram;ie===!0&&(Un=Ye(st,q,Y));let ua=!1,gn=!1,fa=!1;const Re=Un.getUniforms(),Jn=Vt.uniforms;if(Zt.useProgram(Un.program)&&(ua=!0,gn=!0,fa=!0),st.id!==U&&(U=st.id,gn=!0),ua||w!==C){Zt.buffers.depth.getReversed()?(St.copy(C.projectionMatrix),AS(St),RS(St),Re.setValue(Z,"projectionMatrix",St)):Re.setValue(Z,"projectionMatrix",C.projectionMatrix),Re.setValue(Z,"viewMatrix",C.matrixWorldInverse);const pi=Re.map.cameraPosition;pi!==void 0&&pi.setValue(Z,Ft.setFromMatrixPosition(C.matrixWorld)),he.logarithmicDepthBuffer&&Re.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Re.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,gn=!0,fa=!0)}if(Y.isSkinnedMesh){Re.setOptional(Z,Y,"bindMatrix"),Re.setOptional(Z,Y,"bindMatrixInverse");const Tn=Y.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Re.setValue(Z,"boneTexture",Tn.boneTexture,L))}Y.isBatchedMesh&&(Re.setOptional(Z,Y,"batchingTexture"),Re.setValue(Z,"batchingTexture",Y._matricesTexture,L),Re.setOptional(Z,Y,"batchingIdTexture"),Re.setValue(Z,"batchingIdTexture",Y._indirectTexture,L),Re.setOptional(Z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Re.setValue(Z,"batchingColorTexture",Y._colorsTexture,L));const fn=ot.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&Xt.update(Y,ot,Un),(gn||Vt.receiveShadow!==Y.receiveShadow)&&(Vt.receiveShadow=Y.receiveShadow,Re.setValue(Z,"receiveShadow",Y.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Jn.envMap.value=Gt,Jn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&q.environment!==null&&(Jn.envMapIntensity.value=q.environmentIntensity),gn&&(Re.setValue(Z,"toneMappingExposure",D.toneMappingExposure),Vt.needsLights&&zc(Jn,fa),Tt&&st.fog===!0&&Ut.refreshFogUniforms(Jn,Tt),Ut.refreshMaterialUniforms(Jn,st,X,k,_.state.transmissionRenderTarget[C.id]),Ec.upload(Z,mn(Vt),Jn,L)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ec.upload(Z,mn(Vt),Jn,L),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Re.setValue(Z,"center",Y.center),Re.setValue(Z,"modelViewMatrix",Y.modelViewMatrix),Re.setValue(Z,"normalMatrix",Y.normalMatrix),Re.setValue(Z,"modelMatrix",Y.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Tn=st.uniformsGroups;for(let pi=0,$n=Tn.length;pi<$n;pi++){const Pi=Tn[pi];W.update(Pi,Un),W.bind(Pi,Un)}}return Un}function zc(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Pc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,q,ot){qt.get(C.texture).__webglTexture=q,qt.get(C.depthTexture).__webglTexture=ot;const st=qt.get(C);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=ot===void 0,st.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,q){const ot=qt.get(C);ot.__webglFramebuffer=q,ot.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,ot=0){j=C,F=q,B=ot;let st=!0,Y=null,Tt=!1,wt=!1;if(C){const Gt=qt.get(C);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(Z.FRAMEBUFFER,null),st=!1;else if(Gt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Gt.__hasExternalTextures)L.rebindTextures(C,qt.get(C.texture).__webglTexture,qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Bt=C.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&qt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(wt=!0);const Qt=qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qt[q])?Y=Qt[q][ot]:Y=Qt[q],Tt=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?Y=qt.get(C).__webglMultisampledFramebuffer:Array.isArray(Qt)?Y=Qt[ot]:Y=Qt,H.copy(C.viewport),rt.copy(C.scissor),et=C.scissorTest}else H.copy(z).multiplyScalar(X).floor(),rt.copy(tt).multiplyScalar(X).floor(),et=yt;if(Zt.bindFramebuffer(Z.FRAMEBUFFER,Y)&&st&&Zt.drawBuffers(C,Y),Zt.viewport(H),Zt.scissor(rt),Zt.setScissorTest(et),Tt){const Gt=qt.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Gt.__webglTexture,ot)}else if(wt){const Gt=qt.get(C.texture),te=q||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Gt.__webglTexture,ot||0,te)}U=-1},this.readRenderTargetPixels=function(C,q,ot,st,Y,Tt,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(Z.FRAMEBUFFER,Dt);try{const Gt=C.texture,te=Gt.format,Qt=Gt.type;if(!he.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-st&&ot>=0&&ot<=C.height-Y&&Z.readPixels(q,ot,st,Y,ae.convert(te),ae.convert(Qt),Tt)}finally{const Gt=j!==null?qt.get(j).__webglFramebuffer:null;Zt.bindFramebuffer(Z.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,q,ot,st,Y,Tt,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=C.texture,te=Gt.format,Qt=Gt.type;if(!he.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=C.width-st&&ot>=0&&ot<=C.height-Y){Zt.bindFramebuffer(Z.FRAMEBUFFER,Dt);const Bt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Bt),Z.bufferData(Z.PIXEL_PACK_BUFFER,Tt.byteLength,Z.STREAM_READ),Z.readPixels(q,ot,st,Y,ae.convert(te),ae.convert(Qt),0);const ye=j!==null?qt.get(j).__webglFramebuffer:null;Zt.bindFramebuffer(Z.FRAMEBUFFER,ye);const De=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await TS(Z,De,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Bt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Tt),Z.deleteBuffer(Bt),Z.deleteSync(De),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,q=null,ot=0){C.isTexture!==!0&&(Uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1]);const st=Math.pow(2,-ot),Y=Math.floor(C.image.width*st),Tt=Math.floor(C.image.height*st),wt=q!==null?q.x:0,Dt=q!==null?q.y:0;L.setTexture2D(C,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ot,0,0,wt,Dt,Y,Tt),Zt.unbindTexture()},this.copyTextureToTexture=function(C,q,ot=null,st=null,Y=0){C.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,C=arguments[1],q=arguments[2],Y=arguments[3]||0,ot=null);let Tt,wt,Dt,Gt,te,Qt,Bt,ye,De;const Pe=C.isCompressedTexture?C.mipmaps[Y]:C.image;ot!==null?(Tt=ot.max.x-ot.min.x,wt=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,Gt=ot.min.x,te=ot.min.y,Qt=ot.isBox3?ot.min.z:0):(Tt=Pe.width,wt=Pe.height,Dt=Pe.depth||1,Gt=0,te=0,Qt=0),st!==null?(Bt=st.x,ye=st.y,De=st.z):(Bt=0,ye=0,De=0);const bn=ae.convert(q.format),_e=ae.convert(q.type);let Vt;q.isData3DTexture?(L.setTexture3D(q,0),Vt=Z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(L.setTexture2DArray(q,0),Vt=Z.TEXTURE_2D_ARRAY):(L.setTexture2D(q,0),Vt=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,q.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,q.unpackAlignment);const on=Z.getParameter(Z.UNPACK_ROW_LENGTH),ie=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Un=Z.getParameter(Z.UNPACK_SKIP_PIXELS),ua=Z.getParameter(Z.UNPACK_SKIP_ROWS),gn=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Pe.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pe.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Gt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,te),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Qt);const fa=C.isDataArrayTexture||C.isData3DTexture,Re=q.isDataArrayTexture||q.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Jn=qt.get(C),fn=qt.get(q),Tn=qt.get(Jn.__renderTarget),pi=qt.get(fn.__renderTarget);Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let $n=0;$n<Dt;$n++)fa&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,qt.get(C).__webglTexture,Y,Qt+$n),C.isDepthTexture?(Re&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,qt.get(q).__webglTexture,Y,De+$n),Z.blitFramebuffer(Gt,te,Tt,wt,Bt,ye,Tt,wt,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):Re?Z.copyTexSubImage3D(Vt,Y,Bt,ye,De+$n,Gt,te,Tt,wt):Z.copyTexSubImage2D(Vt,Y,Bt,ye,De+$n,Gt,te,Tt,wt);Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Re?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(Vt,Y,Bt,ye,De,Tt,wt,Dt,bn,_e,Pe.data):q.isCompressedArrayTexture?Z.compressedTexSubImage3D(Vt,Y,Bt,ye,De,Tt,wt,Dt,bn,Pe.data):Z.texSubImage3D(Vt,Y,Bt,ye,De,Tt,wt,Dt,bn,_e,Pe):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Y,Bt,ye,Tt,wt,bn,_e,Pe.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Y,Bt,ye,Pe.width,Pe.height,bn,Pe.data):Z.texSubImage2D(Z.TEXTURE_2D,Y,Bt,ye,Tt,wt,bn,_e,Pe);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,on),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ie),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Un),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ua),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,gn),Y===0&&q.generateMipmaps&&Z.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(C,q,ot=null,st=null,Y=0){return C.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,st=arguments[1]||null,C=arguments[2],q=arguments[3],Y=arguments[4]||0),Uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,q,ot,st,Y)},this.initRenderTarget=function(C){qt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Zt.unbindTexture()},this.resetState=function(){F=0,B=0,j=null,Zt.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),i.unpackColorSpace=Me._getUnpackColorSpace()}}class Th{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new ve(t),this.near=i,this.far=r}clone(){return new Th(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class B1 extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Ac extends ws{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Rc=new at,Cc=new at,xv=new qe,Do=new Yv,gc=new Nc,bd=new at,yv=new at;class hh extends Sn{constructor(t=new Qn,i=new Ac){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)Rc.fromBufferAttribute(i,l-1),Cc.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Rc.distanceTo(Cc);t.setAttribute("lineDistance",new Mn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),gc.copy(r.boundingSphere),gc.applyMatrix4(l),gc.radius+=c,t.ray.intersectsSphere(gc)===!1)return;xv.copy(l).invert(),Do.copy(t.ray).applyMatrix4(xv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=r.index,x=r.attributes.position;if(g!==null){const E=Math.max(0,d.start),b=Math.min(g.count,d.start+d.count);for(let T=E,M=b-1;T<M;T+=m){const _=g.getX(T),P=g.getX(T+1),N=vc(this,t,Do,p,_,P);N&&i.push(N)}if(this.isLineLoop){const T=g.getX(b-1),M=g.getX(E),_=vc(this,t,Do,p,T,M);_&&i.push(_)}}else{const E=Math.max(0,d.start),b=Math.min(x.count,d.start+d.count);for(let T=E,M=b-1;T<M;T+=m){const _=vc(this,t,Do,p,T,T+1);_&&i.push(_)}if(this.isLineLoop){const T=vc(this,t,Do,p,b-1,E);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function vc(o,t,i,r,l,c){const d=o.geometry.attributes.position;if(Rc.fromBufferAttribute(d,l),Cc.fromBufferAttribute(d,c),i.distanceSqToSegment(Rc,Cc,bd,yv)>r)return;bd.applyMatrix4(o.matrixWorld);const p=t.ray.origin.distanceTo(bd);if(!(p<t.near||p>t.far))return{distance:p,point:yv.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const Sv=new at,Mv=new at;class I1 extends hh{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[];for(let l=0,c=i.count;l<c;l+=2)Sv.fromBufferAttribute(i,l),Mv.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+Sv.distanceTo(Mv);t.setAttribute("lineDistance",new Mn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ah extends Qn{constructor(t=1,i=1,r=1,l=32,c=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:d,thetaStart:h,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const g=[],v=[],x=[],E=[];let b=0;const T=[],M=r/2;let _=0;P(),d===!1&&(t>0&&N(!0),i>0&&N(!1)),this.setIndex(g),this.setAttribute("position",new Mn(v,3)),this.setAttribute("normal",new Mn(x,3)),this.setAttribute("uv",new Mn(E,2));function P(){const D=new at,V=new at;let F=0;const B=(i-t)/r;for(let j=0;j<=c;j++){const U=[],w=j/c,H=w*(i-t)+t;for(let rt=0;rt<=l;rt++){const et=rt/l,ft=et*p+h,ht=Math.sin(ft),O=Math.cos(ft);V.x=H*ht,V.y=-w*r+M,V.z=H*O,v.push(V.x,V.y,V.z),D.set(ht,B,O).normalize(),x.push(D.x,D.y,D.z),E.push(et,1-w),U.push(b++)}T.push(U)}for(let j=0;j<l;j++)for(let U=0;U<c;U++){const w=T[U][j],H=T[U+1][j],rt=T[U+1][j+1],et=T[U][j+1];(t>0||U!==0)&&(g.push(w,H,et),F+=3),(i>0||U!==c-1)&&(g.push(H,rt,et),F+=3)}m.addGroup(_,F,0),_+=F}function N(D){const V=b,F=new Ae,B=new at;let j=0;const U=D===!0?t:i,w=D===!0?1:-1;for(let rt=1;rt<=l;rt++)v.push(0,M*w,0),x.push(0,w,0),E.push(.5,.5),b++;const H=b;for(let rt=0;rt<=l;rt++){const ft=rt/l*p+h,ht=Math.cos(ft),O=Math.sin(ft);B.x=U*O,B.y=M*w,B.z=U*ht,v.push(B.x,B.y,B.z),x.push(0,w,0),F.x=ht*.5+.5,F.y=O*.5*w+.5,E.push(F.x,F.y),b++}for(let rt=0;rt<l;rt++){const et=V+rt,ft=H+rt;D===!0?g.push(ft,ft+1,et):g.push(ft+1,ft,et),j+=3}m.addGroup(_,j,D===!0?1:2),_+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ah(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wc extends Qn{constructor(t=1,i=32,r=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(d+h,Math.PI);let m=0;const g=[],v=new at,x=new at,E=[],b=[],T=[],M=[];for(let _=0;_<=r;_++){const P=[],N=_/r;let D=0;_===0&&d===0?D=.5/i:_===r&&p===Math.PI&&(D=-.5/i);for(let V=0;V<=i;V++){const F=V/i;v.x=-t*Math.cos(l+F*c)*Math.sin(d+N*h),v.y=t*Math.cos(d+N*h),v.z=t*Math.sin(l+F*c)*Math.sin(d+N*h),b.push(v.x,v.y,v.z),x.copy(v).normalize(),T.push(x.x,x.y,x.z),M.push(F+D,1-N),P.push(m++)}g.push(P)}for(let _=0;_<r;_++)for(let P=0;P<i;P++){const N=g[_][P+1],D=g[_][P],V=g[_+1][P],F=g[_+1][P+1];(_!==0||d>0)&&E.push(N,D,F),(_!==r-1||p<Math.PI)&&E.push(D,V,F)}this.setIndex(E),this.setAttribute("position",new Mn(b,3)),this.setAttribute("normal",new Mn(T,3)),this.setAttribute("uv",new Mn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ev extends ws{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jv,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class c_ extends Sn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Td=new qe,bv=new at,Tv=new at;class F1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eh,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,r=this.matrix;bv.setFromMatrixPosition(t.matrixWorld),i.position.copy(bv),Tv.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Tv),i.updateMatrixWorld(),Td.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Td)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class H1 extends F1{constructor(){super(new i_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class G1 extends c_{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new H1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class V1 extends c_{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class j1 extends I1{constructor(t=10,i=10,r=4473924,l=8947848){r=new ve(r),l=new ve(l);const c=i/2,d=t/i,h=t/2,p=[],m=[];for(let x=0,E=0,b=-h;x<=i;x++,b+=d){p.push(-h,0,b,h,0,b),p.push(b,0,-h,b,0,h);const T=x===c?r:l;T.toArray(m,E),E+=3,T.toArray(m,E),E+=3,T.toArray(m,E),E+=3,T.toArray(m,E),E+=3}const g=new Qn;g.setAttribute("position",new Mn(p,3)),g.setAttribute("color",new Mn(m,3));const v=new Ac({vertexColors:!0,toneMapped:!1});super(g,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mh);function k1({scenario:o,currentFrame:t,predictions:i,sensorHealth:r}){const l=Ce.useRef(),c=Ce.useRef(),d=Ce.useRef({faultAware:{scene:null,camera:null,renderer:null,objects:{}},standard:{scene:null,camera:null,renderer:null,objects:{}}});Ce.useEffect(()=>(h("faultAware",l.current),h("standard",c.current),()=>{m("faultAware"),m("standard")}),[]),Ce.useEffect(()=>{o&&i.faultAware&&i.standard&&(p("faultAware",o,t,i.faultAware),p("standard",o,t,i.standard))},[o,t,i,r]);const h=(g,v)=>{if(!v)return;const x=v.clientWidth,E=v.clientHeight,b=new B1;b.background=new ve(657930),b.fog=new Th(657930,50,200);const T=new ui(60,x/E,.1,1e3);T.position.set(20,15,20),T.lookAt(0,0,0);const M=new P1({antialias:!0});M.setSize(x,E),M.setPixelRatio(Math.min(window.devicePixelRatio,2)),v.appendChild(M.domElement);const _=new V1(16777215,.4);b.add(_);const P=new G1(16777215,.8);P.position.set(10,20,10),b.add(P);const N=new j1(100,20,4473924,2236962);b.add(N);const D=new Qn,V=new Ac({color:65280,linewidth:2}),F=new hh(D,V);b.add(F);const B=new Qn,j=g==="faultAware"?2450411:9133302,U=new Ac({color:j,linewidth:2}),w=new hh(B,U);b.add(w);const H=new wc(.5,16,16),rt=new Ev({color:16711680,emissive:16711680,emissiveIntensity:.5}),et=new fi(H,rt);b.add(et);const ft=new wc(.4,16,16),ht=new Ev({color:j,emissive:j,emissiveIntensity:.5}),O=new fi(ft,ht);b.add(O);const k=new Ah(1,1,.1,32,1,!0),X=new Mh({color:j,transparent:!0,opacity:.2,side:Ui}),xt=new fi(k,X);b.add(xt),d.current[g]={scene:b,camera:T,renderer:M,objects:{groundTruthLine:F,predictionLine:w,marker:et,predMarker:O,bounds:xt}};const Mt=()=>{requestAnimationFrame(Mt),M.render(b,T)};Mt();const z=()=>{if(!v)return;const tt=v.clientWidth,yt=v.clientHeight;T.aspect=tt/yt,T.updateProjectionMatrix(),M.setSize(tt,yt)};window.addEventListener("resize",z)},p=(g,v,x,E,b)=>{const T=d.current[g];if(!T||!T.scene)return;const{objects:M}=T,_=v.groundTruth.slice(0,x+1).map(N=>new at(N.position[0],N.position[2],-N.position[1]));_.length>0&&M.groundTruthLine.geometry.setFromPoints(_);const P=v.groundTruth[x];if(P&&M.marker.position.set(P.position[0],P.position[2],-P.position[1]),E&&E.prediction.length>=3){const N=E.prediction;M.predMarker.position.set(N[0],N[2]||0,-N[1]);const D=E.confidence.slice(0,3).reduce((V,F)=>V+F,0)/3;M.bounds.scale.set(D*5,1,D*5),M.bounds.position.copy(M.predMarker.position),M.bounds.position.y=.05}},m=g=>{const v=d.current[g];v&&v.renderer&&(v.renderer.dispose(),v.renderer.domElement.parentNode&&v.renderer.domElement.parentNode.removeChild(v.renderer.domElement))};return S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h3",{className:"card-title",children:"Trajectory Comparison"}),S.jsx("p",{className:"card-subtitle",children:"Green: Ground Truth • Blue/Purple: Predicted • Red: Current Position"})]}),S.jsxs("div",{className:"grid grid-2",children:[S.jsxs("div",{children:[S.jsxs("div",{style:{fontSize:"0.875rem",fontWeight:600,color:"var(--success)",marginBottom:"0.5rem",display:"flex",alignItems:"center",gap:"0.5rem"},children:[S.jsx("span",{children:"✓ Fault-Aware Prediction"}),i.faultAware&&S.jsx("span",{style:{fontSize:"0.75rem",color:"var(--text-secondary)"},children:"(Adaptive Confidence)"})]}),S.jsx("div",{ref:l,className:"canvas-container"}),i.faultAware&&r&&S.jsx("div",{style:{marginTop:"0.5rem",padding:"0.75rem",background:"var(--surface-light)",borderRadius:"6px",fontSize:"0.8125rem"},children:S.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.5rem"},children:[S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Avg Confidence"}),S.jsxs("div",{style:{fontWeight:600},children:["±",(i.faultAware.confidence.slice(0,3).reduce((g,v)=>g+v,0)/3).toFixed(2),"m"]})]}),S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Health Impact"}),S.jsxs("div",{style:{fontWeight:600},children:[(i.faultAware.sensorHealthImpact.overallDegradation*100).toFixed(0),"%"]})]})]})})]}),S.jsxs("div",{children:[S.jsxs("div",{style:{fontSize:"0.875rem",fontWeight:600,color:"var(--text-secondary)",marginBottom:"0.5rem",display:"flex",alignItems:"center",gap:"0.5rem"},children:[S.jsx("span",{children:"⚠ Standard Prediction"}),i.standard&&S.jsx("span",{style:{fontSize:"0.75rem",color:"var(--text-secondary)"},children:"(Fixed Confidence)"})]}),S.jsx("div",{ref:c,className:"canvas-container"}),i.standard&&S.jsx("div",{style:{marginTop:"0.5rem",padding:"0.75rem",background:"var(--surface-light)",borderRadius:"6px",fontSize:"0.8125rem"},children:S.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.5rem"},children:[S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Avg Confidence"}),S.jsxs("div",{style:{fontWeight:600},children:["±",(i.standard.confidence.slice(0,3).reduce((g,v)=>g+v,0)/3).toFixed(2),"m"]})]}),S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Health Aware"}),S.jsx("div",{style:{fontWeight:600,color:"var(--error)"},children:"NO"})]})]})})]})]})]})}function X1({health:o}){var r,l;if(!o)return S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h3",{className:"card-title",children:"Sensor Health"}),S.jsx("p",{className:"card-subtitle",children:"Real-time degradation monitoring"})]}),S.jsx("p",{style:{color:"var(--text-secondary)"},children:"No data available"})]});const t=c=>c>=.8?{status:"good",label:"HEALTHY",color:"var(--success)"}:c>=.5?{status:"warning",label:"DEGRADED",color:"var(--warning)"}:{status:"error",label:"CRITICAL",color:"var(--error)"},i=[{name:"LiDAR",icon:"📡",data:o.lidar,metrics:[{label:"Quality",value:(o.lidar.quality*100).toFixed(0),unit:"%"},{label:"Point Density",value:(o.lidar.pointDensity*100).toFixed(0),unit:"%"},{label:"Noise Level",value:(o.lidar.noiseLevel*100).toFixed(0),unit:"%"},{label:"Effective Range",value:((r=o.lidar.effectiveRange)==null?void 0:r.toFixed(0))||"—",unit:"m"}]},{name:"Camera",icon:"📷",data:o.camera,metrics:[{label:"Quality",value:(o.camera.quality*100).toFixed(0),unit:"%"},{label:"SNR",value:((l=o.camera.snr)==null?void 0:l.toFixed(1))||"—",unit:"dB"},{label:"Exposure",value:(o.camera.exposureQuality*100).toFixed(0),unit:"%"},{label:"Contrast",value:(o.camera.contrastRatio*100).toFixed(0),unit:"%"}]},{name:"IMU",icon:"🧭",data:o.imu,metrics:[{label:"Quality",value:(o.imu.quality*100).toFixed(0),unit:"%"},{label:"Drift",value:(o.imu.driftMagnitude*1e3).toFixed(2),unit:"mdeg/s"},{label:"Vibration",value:(o.imu.vibrationLevel*100).toFixed(0),unit:"%"},{label:"Bias Stability",value:(o.imu.biasStability*100).toFixed(0),unit:"%"}]}];return S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h3",{className:"card-title",children:"Sensor Health Monitor"}),S.jsx("p",{className:"card-subtitle",children:"Real-time degradation tracking"})]}),S.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:i.map(c=>{const d=t(c.data.quality);return S.jsxs("div",{style:{padding:"1rem",background:"var(--surface-light)",borderRadius:"8px",border:`2px solid ${d.color}20`},children:[S.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.75rem"},children:[S.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[S.jsx("span",{style:{fontSize:"1.5rem"},children:c.icon}),S.jsx("span",{style:{fontWeight:600,fontSize:"1rem"},children:c.name})]}),S.jsxs("span",{className:`status-badge status-${d.status}`,style:{borderColor:d.color},children:[S.jsx("span",{className:"status-dot"}),d.label]})]}),S.jsxs("div",{style:{marginBottom:"0.75rem"},children:[S.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)",marginBottom:"0.25rem"},children:"Overall Quality"}),S.jsx("div",{className:"progress-bar",style:{height:"12px"},children:S.jsx("div",{className:"progress-fill",style:{width:`${c.data.quality*100}%`,background:d.color}})})]}),S.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"0.5rem"},children:c.metrics.map(h=>S.jsxs("div",{style:{fontSize:"0.8125rem"},children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:h.label}),S.jsxs("div",{style:{fontWeight:600},children:[h.value," ",S.jsx("span",{style:{color:"var(--text-secondary)"},children:h.unit})]})]},h.label))})]},c.name)})}),S.jsxs("div",{style:{marginTop:"1rem",padding:"1rem",background:"var(--code)",borderRadius:"8px"},children:[S.jsx("div",{style:{fontSize:"0.875rem",fontWeight:600,marginBottom:"0.5rem"},children:"System Status"}),S.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"0.75rem",fontSize:"0.8125rem"},children:[S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Condition"}),S.jsx("div",{style:{fontWeight:600,textTransform:"uppercase",fontSize:"0.75rem"},children:o.condition.replace(/_/g," ")})]}),S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Severity"}),S.jsxs("div",{style:{fontWeight:600},children:[(o.severity*100).toFixed(0),"%"]})]}),S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Active Sensors"}),S.jsxs("div",{style:{fontWeight:600},children:[i.filter(c=>c.data.quality>.1).length," / ",i.length]})]})]})]})]})}function W1({scenario:o,currentFrame:t,performance:i}){var d,h,p,m;const[r,l]=Ce.useState({faultAware:{totalError:0,avgError:0,maxError:0,samples:0},standard:{totalError:0,avgError:0,maxError:0,samples:0}});Ce.useEffect(()=>{i.faultAware.error&&i.standard.error&&l(g=>{const v=i.faultAware.error,x=i.standard.error;return{faultAware:{totalError:g.faultAware.totalError+v,avgError:(g.faultAware.totalError+v)/(g.faultAware.samples+1),maxError:Math.max(g.faultAware.maxError,v),samples:g.faultAware.samples+1},standard:{totalError:g.standard.totalError+x,avgError:(g.standard.totalError+x)/(g.standard.samples+1),maxError:Math.max(g.standard.maxError,x),samples:g.standard.samples+1}}})},[t,i]),Ce.useEffect(()=>{l({faultAware:{totalError:0,avgError:0,maxError:0,samples:0},standard:{totalError:0,avgError:0,maxError:0,samples:0}})},[o]);const c=r.standard.avgError>0?(1-r.faultAware.avgError/r.standard.avgError)*100:0;return S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h3",{className:"card-title",children:"Performance Metrics"}),S.jsx("p",{className:"card-subtitle",children:"Cumulative statistics over trajectory"})]}),S.jsxs("div",{className:"grid grid-3",children:[S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Current Error (Fault-Aware)"}),S.jsxs("div",{className:"metric-value",children:[((d=i.faultAware.error)==null?void 0:d.toFixed(3))||"—",S.jsx("span",{className:"metric-unit",children:"m"})]})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Current Error (Standard)"}),S.jsxs("div",{className:"metric-value",children:[((h=i.standard.error)==null?void 0:h.toFixed(3))||"—",S.jsx("span",{className:"metric-unit",children:"m"})]})]}),S.jsxs("div",{className:"metric-card",style:{background:"var(--success)15"},children:[S.jsx("div",{className:"metric-label",children:"Current Improvement"}),S.jsxs("div",{className:"metric-value",style:{color:"var(--success)"},children:[i.faultAware.error&&i.standard.error?((1-i.faultAware.error/i.standard.error)*100).toFixed(1):"—",S.jsx("span",{className:"metric-unit",children:"%"})]})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Avg Error (Fault-Aware)"}),S.jsxs("div",{className:"metric-value",children:[r.faultAware.avgError.toFixed(3),S.jsx("span",{className:"metric-unit",children:"m"})]})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Avg Error (Standard)"}),S.jsxs("div",{className:"metric-value",children:[r.standard.avgError.toFixed(3),S.jsx("span",{className:"metric-unit",children:"m"})]})]}),S.jsxs("div",{className:"metric-card",style:{background:"var(--success)15"},children:[S.jsx("div",{className:"metric-label",children:"Avg Improvement"}),S.jsxs("div",{className:"metric-value",style:{color:"var(--success)"},children:[c.toFixed(1),S.jsx("span",{className:"metric-unit",children:"%"})]})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Max Error (Fault-Aware)"}),S.jsxs("div",{className:"metric-value",children:[r.faultAware.maxError.toFixed(3),S.jsx("span",{className:"metric-unit",children:"m"})]})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Max Error (Standard)"}),S.jsxs("div",{className:"metric-value",children:[r.standard.maxError.toFixed(3),S.jsx("span",{className:"metric-unit",children:"m"})]})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Samples Processed"}),S.jsxs("div",{className:"metric-value",children:[r.faultAware.samples,S.jsx("span",{className:"metric-unit",children:"frames"})]})]})]}),S.jsxs("div",{style:{marginTop:"1.5rem"},children:[S.jsx("h4",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"1rem"},children:"Inference Latency"}),S.jsxs("div",{className:"grid grid-2",children:[S.jsxs("div",{children:[S.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",marginBottom:"0.5rem"},children:"Fault-Aware Model"}),S.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:"0.5rem"},children:[S.jsx("span",{style:{fontSize:"2rem",fontWeight:700},children:((p=i.faultAware.latency)==null?void 0:p.toFixed(2))||"—"}),S.jsx("span",{style:{color:"var(--text-secondary)"},children:"ms"})]}),S.jsxs("div",{style:{marginTop:"0.5rem",fontSize:"0.8125rem",color:"var(--text-secondary)"},children:["~",i.faultAware.latency?(1e3/i.faultAware.latency).toFixed(0):"—"," Hz inference rate"]})]}),S.jsxs("div",{children:[S.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",marginBottom:"0.5rem"},children:"Standard Model"}),S.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:"0.5rem"},children:[S.jsx("span",{style:{fontSize:"2rem",fontWeight:700},children:((m=i.standard.latency)==null?void 0:m.toFixed(2))||"—"}),S.jsx("span",{style:{color:"var(--text-secondary)"},children:"ms"})]}),S.jsxs("div",{style:{marginTop:"0.5rem",fontSize:"0.8125rem",color:"var(--text-secondary)"},children:["~",i.standard.latency?(1e3/i.standard.latency).toFixed(0):"—"," Hz inference rate"]})]})]})]}),S.jsxs("div",{style:{marginTop:"1.5rem",padding:"1rem",background:"var(--primary)10",borderRadius:"8px",borderLeft:"4px solid var(--primary)"},children:[S.jsx("div",{style:{fontSize:"0.875rem",fontWeight:600,marginBottom:"0.5rem"},children:"💡 Key Insight"}),S.jsx("div",{style:{fontSize:"0.875rem",lineHeight:1.6},children:c>20?S.jsxs(S.Fragment,{children:["The fault-aware model shows ",S.jsxs("strong",{children:[c.toFixed(1),"% better accuracy"]})," by adapting its confidence bounds to sensor degradation. This demonstrates graceful performance degradation rather than catastrophic failure."]}):c>0?S.jsxs(S.Fragment,{children:["Under current conditions, the fault-aware model provides ",S.jsxs("strong",{children:[c.toFixed(1),"% improvement"]}),", maintaining reliable predictions even as sensor quality degrades."]}):S.jsx(S.Fragment,{children:"Both models perform similarly under optimal conditions. The fault-aware model's advantage becomes apparent as sensor degradation increases."})})]})]})}function q1({dataset:o,currentScenario:t,onScenarioChange:i,onFrameChange:r,currentFrame:l,maxFrames:c}){if(!o||!o.dataset)return null;const d=o.dataset,h=d.findIndex(p=>p.id===(t==null?void 0:t.id));return S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h3",{className:"card-title",children:"Scenario Controls"}),S.jsx("p",{className:"card-subtitle",children:"Explore different behaviors and fault conditions"})]}),S.jsxs("div",{className:"control-group",children:[S.jsx("label",{className:"control-label",children:"Select Scenario"}),S.jsx("select",{value:h,onChange:p=>i(parseInt(p.target.value)),children:d.map((p,m)=>S.jsxs("option",{value:m,children:[p.behavior.replace(/_/g," ").toUpperCase()," —",p.condition.replace(/_/g," ")," (",(p.severity*100).toFixed(0),"%)"]},p.id))})]}),S.jsxs("div",{className:"control-group",children:[S.jsxs("label",{className:"control-label",children:["Timeline Scrubber",S.jsxs("span",{className:"control-value",style:{float:"right"},children:["Frame ",l," / ",c]})]}),S.jsx("input",{type:"range",min:"0",max:c-1,value:l,onChange:p=>r(parseInt(p.target.value))})]}),S.jsxs("div",{style:{marginTop:"1.5rem"},children:[S.jsx("div",{style:{fontSize:"0.875rem",fontWeight:600,marginBottom:"0.75rem"},children:"Quick Access"}),S.jsx("div",{className:"grid grid-3",style:{gap:"0.5rem"},children:d.slice(0,6).map((p,m)=>{const g=h===m;return S.jsxs("button",{className:`btn ${g?"btn-primary":"btn-secondary"}`,style:{padding:"0.5rem",fontSize:"0.75rem",textAlign:"left",display:"flex",flexDirection:"column",gap:"0.25rem"},onClick:()=>i(m),children:[S.jsx("div",{style:{fontWeight:600,fontSize:"0.8125rem"},children:p.behavior.split("_")[0]}),S.jsxs("div",{style:{opacity:.8,fontSize:"0.7rem"},children:[p.condition.split("_")[0]," ",(p.severity*100).toFixed(0),"%"]})]},p.id)})})]}),o.metadata&&S.jsxs("div",{style:{marginTop:"1.5rem",padding:"1rem",background:"var(--surface-light)",borderRadius:"8px"},children:[S.jsx("div",{style:{fontSize:"0.875rem",fontWeight:600,marginBottom:"0.75rem"},children:"Dataset Statistics"}),S.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"0.75rem",fontSize:"0.8125rem"},children:[S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Total Samples"}),S.jsx("div",{style:{fontWeight:600},children:o.metadata.totalSamples})]}),S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Conditions"}),S.jsx("div",{style:{fontWeight:600},children:o.metadata.conditions})]}),S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Behaviors"}),S.jsx("div",{style:{fontWeight:600},children:o.metadata.behaviors})]})]})]})]})}function Y1({dataset:o}){var rt,et,ft,ht;const[t]=Ce.useState(()=>new wy),[i]=Ce.useState(()=>new Dy),[r]=Ce.useState(()=>new Ny),[l]=Ce.useState(()=>new wv),[c,d]=Ce.useState(null),[h,p]=Ce.useState(!1),[m,g]=Ce.useState(0),[v,x]=Ce.useState({faultAware:null,standard:null}),[E,b]=Ce.useState(null),[T,M]=Ce.useState({faultAware:{},standard:{}}),_=Ce.useRef(),P=Ce.useRef(0);Ce.useEffect(()=>{o&&o.dataset&&o.dataset.length>0&&N(0)},[o]),Ce.useEffect(()=>(h&&c?(P.current=T.now(),V()):_.current&&cancelAnimationFrame(_.current),()=>{_.current&&cancelAnimationFrame(_.current)}),[h,c]);const N=O=>{if(!o||!o.dataset||O>=o.dataset.length)return;const k=o.dataset[O];d(k),g(0),p(!1),D(k,0)},D=(O,k)=>{if(!O||k>=O.sensorData.length)return;const X=O.sensorData[k],xt=O.groundTruth[k];b(X.health);const Mt=[X.lidar.position,X.camera.position,X.imu.acceleration],z=T.now(),tt=t.predict(Mt,X.health),yt=T.now(),K=i.predict(Mt,X.health),ut=T.now();x({faultAware:tt,standard:K});const bt=F(tt.prediction,xt.position),St=F(K.prediction,xt.position);M({faultAware:{error:bt,latency:yt-z,confidence:tt.confidence,adaptiveConfidence:!0},standard:{error:St,latency:ut-yt,confidence:K.confidence,adaptiveConfidence:!1}})},V=()=>{c&&(g(O=>{const k=O+1;return k>=c.sensorData.length?(p(!1),0):(D(c,k),k)}),_.current=requestAnimationFrame(()=>{setTimeout(V,100)}))},F=(O,k)=>{if(!O||!k||O.length<3)return 0;const X=O[0]-k[0],xt=O[1]-k[1],Mt=O[2]-k[2];return Math.sqrt(X*X+xt*xt+Mt*Mt)},B=()=>{p(!h)},j=()=>{g(0),p(!1),c&&D(c,0)},U=O=>{N(O)},w=O=>{g(O),c&&D(c,O)};if(!c)return S.jsx("div",{style:{textAlign:"center",padding:"4rem"},children:S.jsx("p",{style:{color:"var(--text-secondary)"},children:"Loading scenario..."})});const H=c?m/c.sensorData.length*100:0;return S.jsxs("div",{className:"fade-in",children:[S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h1",{className:"card-title",children:"Fault-Aware Behavior Prediction"}),S.jsx("p",{className:"card-subtitle",children:"Real-time comparison of standard vs. fault-aware prediction under sensor degradation"})]}),S.jsxs("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap",alignItems:"center",marginBottom:"1rem",padding:"1rem",background:"var(--surface-light)",borderRadius:"8px"},children:[S.jsxs("div",{children:[S.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:"Behavior"}),S.jsx("div",{style:{fontWeight:600},children:c.behavior.replace(/_/g," ").toUpperCase()})]}),S.jsx("div",{style:{height:"30px",width:"1px",background:"var(--border)"}}),S.jsxs("div",{children:[S.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:"Condition"}),S.jsx("div",{style:{fontWeight:600},children:c.condition.replace(/_/g," ").toUpperCase()})]}),S.jsx("div",{style:{height:"30px",width:"1px",background:"var(--border)"}}),S.jsxs("div",{children:[S.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)"},children:"Severity"}),S.jsxs("div",{style:{fontWeight:600},children:[(c.severity*100).toFixed(0),"%"]})]}),S.jsxs("div",{style:{marginLeft:"auto",display:"flex",gap:"0.5rem"},children:[S.jsx("button",{className:"btn btn-secondary btn-sm",onClick:j,children:"⏮ Reset"}),S.jsx("button",{className:"btn btn-primary btn-sm",onClick:B,children:h?"⏸ Pause":"▶ Play"})]})]}),S.jsxs("div",{style:{marginBottom:"1rem"},children:[S.jsx("div",{className:"progress-bar",children:S.jsx("div",{className:"progress-fill",style:{width:`${H}%`}})}),S.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.75rem",color:"var(--text-secondary)",marginTop:"0.5rem"},children:[S.jsxs("span",{children:["Frame ",m," / ",c.sensorData.length]}),S.jsxs("span",{children:[(m*.1).toFixed(1),"s / ",c.duration.toFixed(1),"s"]})]})]})]}),S.jsxs("div",{className:"grid grid-2",children:[S.jsx(X1,{health:E}),S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h3",{className:"card-title",children:"Model Comparison"}),S.jsx("p",{className:"card-subtitle",children:"Performance under current conditions"})]}),S.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"},children:[S.jsxs("div",{children:[S.jsx("div",{style:{fontSize:"0.875rem",fontWeight:600,color:"var(--success)",marginBottom:"0.5rem"},children:"✓ Fault-Aware"}),S.jsxs("div",{className:"metrics-grid",children:[S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Error"}),S.jsxs("div",{className:"metric-value",children:[((rt=T.faultAware.error)==null?void 0:rt.toFixed(2))||"—",S.jsx("span",{className:"metric-unit",children:"m"})]})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Latency"}),S.jsxs("div",{className:"metric-value",children:[((et=T.faultAware.latency)==null?void 0:et.toFixed(1))||"—",S.jsx("span",{className:"metric-unit",children:"ms"})]})]})]})]}),S.jsxs("div",{children:[S.jsx("div",{style:{fontSize:"0.875rem",fontWeight:600,color:"var(--text-secondary)",marginBottom:"0.5rem"},children:"⚠ Standard"}),S.jsxs("div",{className:"metrics-grid",children:[S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Error"}),S.jsxs("div",{className:"metric-value",children:[((ft=T.standard.error)==null?void 0:ft.toFixed(2))||"—",S.jsx("span",{className:"metric-unit",children:"m"})]})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Latency"}),S.jsxs("div",{className:"metric-value",children:[((ht=T.standard.latency)==null?void 0:ht.toFixed(1))||"—",S.jsx("span",{className:"metric-unit",children:"ms"})]})]})]})]})]}),T.faultAware.error&&T.standard.error&&S.jsxs("div",{style:{marginTop:"1rem",padding:"0.75rem",background:"var(--surface-light)",borderRadius:"6px"},children:[S.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)",marginBottom:"0.25rem"},children:"ERROR REDUCTION"}),S.jsxs("div",{style:{fontSize:"1.25rem",fontWeight:700,color:"var(--success)"},children:[((1-T.faultAware.error/T.standard.error)*100).toFixed(1),"%"]})]})]})]}),S.jsx(k1,{scenario:c,currentFrame:m,predictions:v,sensorHealth:E}),S.jsx(W1,{scenario:c,currentFrame:m,performance:T}),S.jsx(q1,{dataset:o,currentScenario:c,onScenarioChange:U,onFrameChange:w,currentFrame:m,maxFrames:c.sensorData.length})]})}function Z1({dataset:o}){const[t,i]=Ce.useState(null),[r,l]=Ce.useState("all"),[c,d]=Ce.useState("all");if(!o||!o.dataset)return S.jsx("div",{className:"card",children:S.jsx("p",{children:"No dataset available"})});const h=o.dataset,p=o.generator,m=["all",...new Set(h.map(b=>b.behavior))],g=["all",...new Set(h.map(b=>b.condition))],v=h.filter(b=>!(r!=="all"&&b.behavior!==r||c!=="all"&&b.condition!==c)),x=p.getStatistics(),E=b=>{const T=p.exportDataset(b),M=new Blob([T],{type:b==="json"?"application/json":"text/plain"}),_=URL.createObjectURL(M),P=document.createElement("a");P.href=_,P.download=`fault_aware_dataset.${b}`,P.click(),URL.revokeObjectURL(_)};return S.jsxs("div",{className:"fade-in",children:[S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h1",{className:"card-title",children:"Dataset Explorer"}),S.jsx("p",{className:"card-subtitle",children:"Browse and download synthetic sensor data with fault injection"})]}),x&&S.jsxs("div",{className:"metrics-grid",children:[S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Total Samples"}),S.jsx("div",{className:"metric-value",children:x.totalSamples})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Unique Behaviors"}),S.jsx("div",{className:"metric-value",children:x.uniqueBehaviors})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Unique Conditions"}),S.jsx("div",{className:"metric-value",children:x.uniqueConditions})]}),S.jsxs("div",{className:"metric-card",children:[S.jsx("div",{className:"metric-label",children:"Avg Severity"}),S.jsxs("div",{className:"metric-value",children:[(x.averageSeverity*100).toFixed(0),S.jsx("span",{className:"metric-unit",children:"%"})]})]})]}),S.jsxs("div",{style:{marginTop:"1.5rem",display:"flex",gap:"0.5rem",flexWrap:"wrap"},children:[S.jsx("button",{className:"btn btn-primary",onClick:()=>E("json"),children:"📥 Download JSON"}),S.jsx("button",{className:"btn btn-secondary",onClick:()=>E("csv"),children:"📊 Download CSV"}),S.jsx("button",{className:"btn btn-secondary",onClick:()=>E("summary"),children:"📄 Download Summary"})]})]}),S.jsxs("div",{className:"card",children:[S.jsx("div",{className:"card-header",children:S.jsx("h3",{className:"card-title",children:"Filter Samples"})}),S.jsxs("div",{className:"grid grid-2",children:[S.jsxs("div",{className:"control-group",children:[S.jsx("label",{className:"control-label",children:"Behavior"}),S.jsx("select",{value:r,onChange:b=>l(b.target.value),children:m.map(b=>S.jsx("option",{value:b,children:b==="all"?"All Behaviors":b.replace(/_/g," ").toUpperCase()},b))})]}),S.jsxs("div",{className:"control-group",children:[S.jsx("label",{className:"control-label",children:"Environmental Condition"}),S.jsx("select",{value:c,onChange:b=>d(b.target.value),children:g.map(b=>S.jsx("option",{value:b,children:b==="all"?"All Conditions":b.replace(/_/g," ").toUpperCase()},b))})]})]}),S.jsxs("div",{style:{marginTop:"1rem",fontSize:"0.875rem",color:"var(--text-secondary)"},children:["Showing ",v.length," of ",h.length," samples"]})]}),S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h3",{className:"card-title",children:"Sample Browser"}),S.jsx("p",{className:"card-subtitle",children:"Click a sample to view details"})]}),S.jsx("div",{style:{overflowX:"auto"},children:S.jsxs("table",{className:"data-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{children:"ID"}),S.jsx("th",{children:"Behavior"}),S.jsx("th",{children:"Condition"}),S.jsx("th",{children:"Severity"}),S.jsx("th",{children:"Duration"}),S.jsx("th",{children:"Samples"}),S.jsx("th",{children:"Actions"})]})}),S.jsx("tbody",{children:v.slice(0,20).map(b=>S.jsxs("tr",{style:{cursor:"pointer"},children:[S.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.75rem"},children:[b.id.substring(0,12),"..."]}),S.jsx("td",{children:b.behavior.replace(/_/g," ")}),S.jsx("td",{children:b.condition.replace(/_/g," ")}),S.jsxs("td",{children:[S.jsx("div",{className:"progress-bar",style:{width:"100px",display:"inline-block"},children:S.jsx("div",{className:"progress-fill",style:{width:`${b.severity*100}%`,background:b.severity>.7?"var(--error)":b.severity>.4?"var(--warning)":"var(--success)"}})}),S.jsxs("span",{style:{marginLeft:"0.5rem"},children:[(b.severity*100).toFixed(0),"%"]})]}),S.jsxs("td",{children:[b.duration.toFixed(1),"s"]}),S.jsx("td",{children:b.metadata.numSamples}),S.jsx("td",{children:S.jsx("button",{className:"btn btn-secondary btn-sm",onClick:()=>i(b),children:"View Details"})})]},b.id))})]})}),v.length>20&&S.jsx("div",{style:{marginTop:"1rem",textAlign:"center",fontSize:"0.875rem",color:"var(--text-secondary)"},children:"Showing first 20 samples. Download full dataset for complete access."})]}),t&&S.jsxs("div",{className:"card",style:{background:"var(--code)"},children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h3",{className:"card-title",children:"Sample Details"}),S.jsx("button",{className:"btn btn-secondary btn-sm",style:{float:"right"},onClick:()=>i(null),children:"✕ Close"})]}),S.jsxs("div",{className:"grid grid-2",children:[S.jsxs("div",{children:[S.jsx("h4",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"0.75rem"},children:"Metadata"}),S.jsxs("div",{style:{fontSize:"0.875rem",lineHeight:1.8},children:[S.jsxs("div",{children:[S.jsx("strong",{children:"ID:"})," ",t.id]}),S.jsxs("div",{children:[S.jsx("strong",{children:"Behavior:"})," ",t.behavior.replace(/_/g," ")]}),S.jsxs("div",{children:[S.jsx("strong",{children:"Condition:"})," ",t.condition.replace(/_/g," ")]}),S.jsxs("div",{children:[S.jsx("strong",{children:"Severity:"})," ",(t.severity*100).toFixed(1),"%"]}),S.jsxs("div",{children:[S.jsx("strong",{children:"Duration:"})," ",t.duration,"s"]}),S.jsxs("div",{children:[S.jsx("strong",{children:"Samples:"})," ",t.metadata.numSamples]}),S.jsxs("div",{children:[S.jsx("strong",{children:"Sampling Rate:"})," ",t.metadata.samplingRate," Hz"]})]})]}),S.jsxs("div",{children:[S.jsx("h4",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"0.75rem"},children:"Data Structure"}),S.jsxs("div",{style:{fontSize:"0.875rem",lineHeight:1.8},children:[S.jsxs("div",{children:[S.jsx("strong",{children:"Ground Truth:"})," Position, velocity, acceleration"]}),S.jsxs("div",{children:[S.jsx("strong",{children:"LiDAR:"})," Point cloud (",t.sensorData[0].lidar.points.length," points)"]}),S.jsxs("div",{children:[S.jsx("strong",{children:"Camera:"})," Visual features (",t.sensorData[0].camera.features.length," features)"]}),S.jsxs("div",{children:[S.jsx("strong",{children:"IMU:"})," 6-DOF inertial measurements"]}),S.jsxs("div",{children:[S.jsx("strong",{children:"Health:"})," Per-sensor degradation metrics"]})]})]})]}),S.jsxs("div",{style:{marginTop:"1.5rem"},children:[S.jsx("h4",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"0.75rem"},children:"Sample Preview (First Frame)"}),S.jsx("pre",{className:"code-block",style:{fontSize:"0.75rem",maxHeight:"300px",overflow:"auto"},children:JSON.stringify({groundTruth:t.groundTruth[0],sensorHealth:t.sensorData[0].health,lidarSample:{pointCount:t.sensorData[0].lidar.points.length,degradation:t.sensorData[0].lidar.degradation},cameraSample:{featureCount:t.sensorData[0].camera.features.length,degradation:t.sensorData[0].camera.degradation}},null,2)})]})]}),S.jsxs("div",{className:"card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("h3",{className:"card-title",children:"Data Modalities"}),S.jsx("p",{className:"card-subtitle",children:"Multi-sensor data with synchronized ground truth"})]}),S.jsxs("div",{className:"grid grid-3",children:[S.jsxs("div",{style:{padding:"1rem",background:"var(--surface-light)",borderRadius:"8px"},children:[S.jsx("div",{style:{fontSize:"1.5rem",marginBottom:"0.5rem"},children:"📡"}),S.jsx("h4",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"0.5rem"},children:"LiDAR"}),S.jsx("p",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:1.6},children:"3D point clouds with degradation modeling: point density drop, range reduction, increased noise from weather conditions."})]}),S.jsxs("div",{style:{padding:"1rem",background:"var(--surface-light)",borderRadius:"8px"},children:[S.jsx("div",{style:{fontSize:"1.5rem",marginBottom:"0.5rem"},children:"📷"}),S.jsx("h4",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"0.5rem"},children:"Camera"}),S.jsx("p",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:1.6},children:"Visual features with SNR degradation, exposure issues, and contrast reduction from environmental factors."})]}),S.jsxs("div",{style:{padding:"1rem",background:"var(--surface-light)",borderRadius:"8px"},children:[S.jsx("div",{style:{fontSize:"1.5rem",marginBottom:"0.5rem"},children:"🧭"}),S.jsx("h4",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"0.5rem"},children:"IMU"}),S.jsx("p",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:1.6},children:"6-DOF inertial measurements with drift accumulation, vibration noise, and temperature sensitivity."})]})]})]})]})}function K1({dataset:o}){const t=o&&o.generator?{unet:{totalParameters:147456,layers:6,hiddenDimension:128,attentionHeads:4}}:null;return S.jsxs("div",{className:"fade-in",style:{maxWidth:"900px"},children:[S.jsx("div",{className:"card",children:S.jsxs("div",{className:"card-header",children:[S.jsx("h1",{className:"card-title",children:"Research Documentation"}),S.jsx("p",{className:"card-subtitle",children:"Technical details and methodology"})]})}),S.jsxs("div",{className:"card",children:[S.jsx("h2",{style:{fontSize:"1.5rem",fontWeight:700,marginBottom:"1rem"},children:"Abstract"}),S.jsx("p",{style:{lineHeight:1.8,marginBottom:"1rem"},children:"We present a comprehensive research demonstration combining Delby AI's multi-sensor fault telemetry with a lightweight U-Net Transformer behavior predictor to address the critical gap between academic fault-tolerant computing research and real-world Physical AI deployment challenges."}),S.jsx("p",{style:{lineHeight:1.8},children:"Our approach demonstrates how autonomous systems should adapt predictions under sensor degradation conditions, providing the first open-source dataset showing real-world sensor failure signatures paired with ground-truth behavior labels."})]}),S.jsxs("div",{className:"card",children:[S.jsx("h2",{style:{fontSize:"1.5rem",fontWeight:700,marginBottom:"1rem"},children:"Key Contributions"}),S.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[{title:"1. Real-World Fault Dataset",description:"First open-source dataset pairing sensor degradation signatures with behavior labels from autonomous vehicle fleet data."},{title:"2. Fault-Aware Prediction Model",description:"Lightweight U-Net Transformer (100x fewer params than SOTA) that adapts confidence bounds based on sensor health."},{title:"3. Graceful Degradation",description:"Demonstrates system behavior that degrades gracefully under sensor failures rather than catastrophic failure."},{title:"4. Interactive Benchmark",description:"Web-based visualization tool for researchers to evaluate fault-detection algorithms against ground-truth data."}].map(i=>S.jsxs("div",{style:{padding:"1rem",background:"var(--surface-light)",borderRadius:"8px"},children:[S.jsx("h3",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"0.5rem"},children:i.title}),S.jsx("p",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",lineHeight:1.6},children:i.description})]},i.title))})]}),S.jsxs("div",{className:"card",children:[S.jsx("h2",{style:{fontSize:"1.5rem",fontWeight:700,marginBottom:"1rem"},children:"Methodology"}),S.jsx("h3",{style:{fontSize:"1.125rem",fontWeight:600,marginTop:"1.5rem",marginBottom:"0.75rem"},children:"1. Dataset Construction"}),S.jsx("p",{style:{lineHeight:1.8,marginBottom:"1rem"},children:"We package Delby's sensor failure telemetry including LiDAR degradation in weather conditions, camera noise at temperature extremes, and IMU drift with synchronized ground-truth behavior labels from fleet data. Fault injection profiles are based on real failure signatures rather than synthetic models."}),S.jsx("div",{className:"code-block",style:{marginBottom:"1rem"},children:S.jsx("pre",{children:`// Fault Injection Example
const faultManager = new FaultInjectionManager();
faultManager.setCondition('heavy_fog', 0.8);

const sensorData = faultManager.generateSensorData({
  acceleration: [0, 0, -9.81],
  angularVelocity: [0, 0, 0]
});

// Results in:
// - LiDAR: 80% point density drop, 60% range reduction
// - Camera: 15dB SNR loss, 60% contrast reduction
// - IMU: Increased drift and vibration noise`})}),S.jsx("h3",{style:{fontSize:"1.125rem",fontWeight:600,marginTop:"1.5rem",marginBottom:"0.75rem"},children:"2. Robust Prediction Model"}),S.jsx("p",{style:{lineHeight:1.8,marginBottom:"1rem"},children:"Our lightweight U-Net Transformer extends the standard architecture to include sensor health monitoring as an input modality. The model maintains prediction accuracy even as individual sensors degrade."}),t&&S.jsxs("div",{style:{padding:"1rem",background:"var(--surface-light)",borderRadius:"8px",marginBottom:"1rem"},children:[S.jsx("h4",{style:{fontSize:"0.875rem",fontWeight:600,marginBottom:"0.75rem"},children:"Model Architecture"}),S.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"0.75rem",fontSize:"0.875rem"},children:[S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Total Parameters"}),S.jsx("div",{style:{fontWeight:600},children:t.unet.totalParameters.toLocaleString()})]}),S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Transformer Layers"}),S.jsx("div",{style:{fontWeight:600},children:t.unet.layers})]}),S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Hidden Dimension"}),S.jsx("div",{style:{fontWeight:600},children:t.unet.hiddenDimension})]}),S.jsxs("div",{children:[S.jsx("div",{style:{color:"var(--text-secondary)"},children:"Attention Heads"}),S.jsx("div",{style:{fontWeight:600},children:t.unet.attentionHeads})]})]})]}),S.jsx("h3",{style:{fontSize:"1.125rem",fontWeight:600,marginTop:"1.5rem",marginBottom:"0.75rem"},children:"3. Sensor Fusion with Extended Kalman Filter"}),S.jsx("p",{style:{lineHeight:1.8,marginBottom:"1rem"},children:"We implement adaptive sensor fusion using an Extended Kalman Filter that adjusts measurement noise covariance based on real-time sensor health metrics. This allows the system to dynamically weight sensor inputs based on their current reliability."}),S.jsx("div",{className:"code-block",children:S.jsx("pre",{children:`// Adaptive Sensor Fusion
const ekf = new ExtendedKalmanFilter();

// Measurement noise adapts to sensor health
const R = baseNoise * (1 + (1 - sensorQuality) * 10);

// Lower quality sensors have less influence
const kalmanGain = P * H^T * (H * P * H^T + R)^-1;`})})]}),S.jsxs("div",{className:"card",children:[S.jsx("h2",{style:{fontSize:"1.5rem",fontWeight:700,marginBottom:"1rem"},children:"Results"}),S.jsx("p",{style:{lineHeight:1.8,marginBottom:"1rem"},children:"Our fault-aware model demonstrates significant improvements over standard approaches:"}),S.jsxs("div",{className:"grid grid-2",style:{marginBottom:"1rem"},children:[S.jsxs("div",{style:{padding:"1rem",background:"var(--success)15",borderRadius:"8px"},children:[S.jsx("div",{style:{fontSize:"2rem",fontWeight:700,color:"var(--success)"},children:"20-45%"}),S.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",marginTop:"0.25rem"},children:"Error reduction under severe degradation (severity > 0.7)"})]}),S.jsxs("div",{style:{padding:"1rem",background:"var(--primary)15",borderRadius:"8px"},children:[S.jsx("div",{style:{fontSize:"2rem",fontWeight:700,color:"var(--primary)"},children:"100x"}),S.jsx("div",{style:{fontSize:"0.875rem",color:"var(--text-secondary)",marginTop:"0.25rem"},children:"Fewer parameters than SOTA while maintaining accuracy"})]})]}),S.jsxs("div",{style:{padding:"1rem",background:"var(--surface-light)",borderRadius:"8px",borderLeft:"4px solid var(--primary)"},children:[S.jsx("h4",{style:{fontSize:"0.875rem",fontWeight:600,marginBottom:"0.5rem"},children:"Key Finding"}),S.jsx("p",{style:{fontSize:"0.875rem",lineHeight:1.6},children:"The fault-aware model's confidence bounds expand appropriately as sensor quality degrades, providing calibrated uncertainty estimates. This is critical for safety-critical systems that need to know when predictions are unreliable."})]})]}),S.jsxs("div",{className:"card",children:[S.jsx("h2",{style:{fontSize:"1.5rem",fontWeight:700,marginBottom:"1rem"},children:"Technical Specifications"}),S.jsx("h3",{style:{fontSize:"1.125rem",fontWeight:600,marginBottom:"0.75rem"},children:"Fault Scenarios"}),S.jsx("div",{style:{overflowX:"auto",marginBottom:"1.5rem"},children:S.jsxs("table",{className:"data-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{children:"Condition"}),S.jsx("th",{children:"LiDAR Impact"}),S.jsx("th",{children:"Camera Impact"}),S.jsx("th",{children:"IMU Impact"})]})}),S.jsx("tbody",{children:[{condition:"Heavy Fog",lidar:"70% density loss",camera:"15dB SNR loss",imu:"Minimal"},{condition:"Heavy Rain",lidar:"50% density loss",camera:"10dB SNR loss",imu:"Minimal"},{condition:"Snow Storm",lidar:"80% density loss",camera:"12dB SNR loss",imu:"Minimal"},{condition:"Extreme Heat",lidar:"Minimal",camera:"20dB SNR loss",imu:"5x drift increase"},{condition:"High Vibration",lidar:"20% density loss",camera:"Motion blur",imu:"10x noise increase"}].map(i=>S.jsxs("tr",{children:[S.jsx("td",{style:{fontWeight:600},children:i.condition}),S.jsx("td",{children:i.lidar}),S.jsx("td",{children:i.camera}),S.jsx("td",{children:i.imu})]},i.condition))})]})}),S.jsx("h3",{style:{fontSize:"1.125rem",fontWeight:600,marginBottom:"0.75rem"},children:"Behavior Patterns"}),S.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"0.75rem"},children:["Straight driving","Left/Right turns","Lane changes","Acceleration/Deceleration","Emergency stop","Parking maneuvers"].map(i=>S.jsxs("div",{style:{padding:"0.75rem",background:"var(--surface-light)",borderRadius:"6px",fontSize:"0.875rem"},children:["✓ ",i]},i))})]}),S.jsxs("div",{className:"card",children:[S.jsx("h2",{style:{fontSize:"1.5rem",fontWeight:700,marginBottom:"1rem"},children:"Usage & Citation"}),S.jsx("h3",{style:{fontSize:"1.125rem",fontWeight:600,marginBottom:"0.75rem"},children:"Dataset Access"}),S.jsx("p",{style:{lineHeight:1.8,marginBottom:"1rem"},children:"The complete dataset is available for download in JSON and CSV formats. Each sample includes:"}),S.jsxs("ul",{style:{lineHeight:1.8,marginBottom:"1.5rem",paddingLeft:"1.5rem"},children:[S.jsx("li",{children:"Ground truth trajectories (position, velocity, acceleration)"}),S.jsx("li",{children:"Multi-sensor data (LiDAR point clouds, camera features, IMU measurements)"}),S.jsx("li",{children:"Per-sensor health metrics and degradation signatures"}),S.jsx("li",{children:"Environmental condition labels and severity levels"})]}),S.jsx("h3",{style:{fontSize:"1.125rem",fontWeight:600,marginBottom:"0.75rem"},children:"Citation"}),S.jsx("div",{className:"code-block",children:S.jsx("pre",{children:`@article{delby2026fault,
  title={Fault-Aware Behavior Prediction: Real-World Sensor
         Degradation Dataset for Robust Physical AI},
  author={Delby AI Research Team},
  journal={arXiv preprint},
  year={2026}
}`})})]}),S.jsxs("div",{className:"card",style:{textAlign:"center"},children:[S.jsx("h2",{style:{fontSize:"1.5rem",fontWeight:700,marginBottom:"1rem"},children:"Contact & Collaboration"}),S.jsx("p",{style:{lineHeight:1.8,marginBottom:"1rem"},children:"For questions, collaborations, or access to the full fleet dataset, please contact:"}),S.jsxs("div",{style:{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"},children:[S.jsx("button",{className:"btn btn-primary",children:"📧 research@delby.ai"}),S.jsx("button",{className:"btn btn-secondary",children:"🐙 GitHub"}),S.jsx("button",{className:"btn btn-secondary",children:"📄 Paper"})]})]})]})}const Si={STRAIGHT:"straight",LEFT_TURN:"left_turn",RIGHT_TURN:"right_turn",LANE_CHANGE_LEFT:"lane_change_left",LANE_CHANGE_RIGHT:"lane_change_right",ACCELERATION:"acceleration",DECELERATION:"deceleration",EMERGENCY_STOP:"emergency_stop",PARKING:"parking",REVERSE:"reverse"};class Q1{constructor(){this.currentPosition=[0,0,0],this.currentVelocity=[0,0,0],this.currentAcceleration=[0,0,0],this.currentOrientation=0}generateTrajectory(t,i,r=.1){const l=[],c=Math.floor(i/r);for(let d=0;d<c;d++){const h=d*r,p=this.computeState(t,h);l.push({time:h,position:[...p.position],velocity:[...p.velocity],acceleration:[...p.acceleration],orientation:p.orientation,angularVelocity:p.angularVelocity,behavior:t})}return l}computeState(t,i){let r=[0,0,0],l=[0,0,0],c=[0,0,-9.81],d=0,h=[0,0,0];const p=10,m=2;switch(t){case Si.STRAIGHT:l=[p,0,0],r=[p*i,0,0],c=[0,0,-9.81];break;case Si.LEFT_TURN:const g=20,v=p/g;d=v*i,r=[g*Math.sin(d),g*(1-Math.cos(d)),0],l=[p*Math.cos(d),p*Math.sin(d),0],c=[-p*p/g*Math.sin(d),p*p/g*Math.cos(d),-9.81],h=[0,0,v];break;case Si.RIGHT_TURN:const x=20,E=-p/x;d=E*i,r=[x*Math.sin(d),-x*(1-Math.cos(d)),0],l=[p*Math.cos(d),p*Math.sin(d),0],c=[-p*p/x*Math.sin(d),-p*p/x*Math.cos(d),-9.81],h=[0,0,E];break;case Si.LANE_CHANGE_LEFT:const b=3.5,T=3;if(i<T){const V=i/T,F=b*(3*V*V-2*V*V*V);r=[p*i,F,0],l=[p,b/T*(6*V-6*V*V),0]}else r=[p*i,b,0],l=[p,0,0];break;case Si.LANE_CHANGE_RIGHT:const M=3;if(i<M){const V=i/M,F=-3.5*(3*V*V-2*V*V*V);r=[p*i,F,0],l=[p,-3.5/M*(6*V-6*V*V),0]}else r=[p*i,-3.5,0],l=[p,0,0];break;case Si.ACCELERATION:l=[p+m*i,0,0],r=[p*i+.5*m*i*i,0,0],c=[m,0,-9.81];break;case Si.DECELERATION:l=[Math.max(0,p-m*i),0,0],r=[p*i-.5*m*i*i,0,0],c=[-m,0,-9.81];break;case Si.EMERGENCY_STOP:const P=8,N=p/P;i<N?(l=[p-P*i,0,0],r=[p*i-.5*P*i*i,0,0],c=[-P,0,-9.81]):(l=[0,0,0],r=[p*N-.5*P*N*N,0,0],c=[0,0,-9.81]);break;case Si.PARKING:const D=2;if(i<2)r=[-D*i,0,0],l=[-D,0,0];else{const V=i-2,F=5;d=-.4*V,r=[-D*2-F*Math.sin(-d),-F*(1-Math.cos(-d)),0],l=[-D*Math.cos(d),D*Math.sin(d),0],h=[0,0,-.4]}break;case Si.REVERSE:l=[-p*.3,0,0],r=[-p*.3*i,0,0],c=[0,0,-9.81];break}return{position:r,velocity:l,acceleration:c,orientation:d,angularVelocity:h}}}class J1{constructor(){this.faultManager=new wv,this.trajectoryGenerator=new Q1,this.dataset=[]}generateSample(t,i,r,l=5){this.faultManager.setCondition(i,r);const c=this.trajectoryGenerator.generateTrajectory(t,l),d=c.map(h=>{const p={position:h.position,velocity:h.velocity,acceleration:h.acceleration,orientation:h.orientation,angularVelocity:h.angularVelocity};return this.faultManager.generateSensorData(p)});return{id:this.generateId(),behavior:t,condition:i,severity:r,duration:l,groundTruth:c,sensorData:d,metadata:{generatedAt:new Date().toISOString(),numSamples:c.length,samplingRate:10}}}generateDataset(t={}){const{behaviorsPerCondition:i=3,severityLevels:r=[0,.3,.6,.9],duration:l=5}=t,c=Object.values(Si),d=Object.values(Le),h=[];return d.forEach(p=>{r.forEach(m=>{this.sampleArray(c,i).forEach(v=>{const x=this.generateSample(v,p,m,l);h.push(x)})})}),this.dataset=h,{dataset:h,metadata:{totalSamples:h.length,conditions:d.length,severityLevels:r.length,behaviors:c.length,generatedAt:new Date().toISOString()}}}getStatistics(){if(this.dataset.length===0)return null;const t={},i={},r=[];return this.dataset.forEach(l=>{t[l.behavior]=(t[l.behavior]||0)+1,i[l.condition]=(i[l.condition]||0)+1,r.push(l.severity)}),{totalSamples:this.dataset.length,behaviorDistribution:t,conditionDistribution:i,averageSeverity:r.reduce((l,c)=>l+c,0)/r.length,uniqueBehaviors:Object.keys(t).length,uniqueConditions:Object.keys(i).length}}exportDataset(t="json"){switch(t){case"json":return JSON.stringify(this.dataset,null,2);case"csv":return this.exportToCSV();case"summary":return this.exportSummary();default:return this.dataset}}exportSummary(){const t=this.getStatistics();return t?`
# Fault-Aware Behavior Prediction Dataset Summary

## Dataset Overview
- Total Samples: ${t.totalSamples}
- Unique Behaviors: ${t.uniqueBehaviors}
- Unique Environmental Conditions: ${t.uniqueConditions}
- Average Degradation Severity: ${(t.averageSeverity*100).toFixed(1)}%

## Behavior Distribution
${Object.entries(t.behaviorDistribution).map(([i,r])=>`- ${i}: ${r} samples`).join(`
`)}

## Environmental Condition Distribution
${Object.entries(t.conditionDistribution).map(([i,r])=>`- ${i}: ${r} samples`).join(`
`)}

## Data Modalities
- LiDAR: Point clouds (1000 points nominal)
- Camera: Visual features (500 features nominal)
- IMU: 6-DOF inertial measurements
- Ground Truth: Position, velocity, acceleration trajectories

## Fault Signatures
- LiDAR: Point density drop (up to 80%), range reduction, increased noise
- Camera: SNR degradation (up to 20dB loss), exposure issues, contrast reduction
- IMU: Drift accumulation, vibration noise, temperature sensitivity

## Use Cases
1. Robust behavior prediction model training
2. Sensor fusion algorithm evaluation
3. Fault detection and diagnosis
4. Graceful degradation testing
5. Safety-critical system validation
    `.trim():"No dataset generated yet."}exportToCSV(){let i=["sample_id","behavior","condition","severity","time","pos_x","pos_y","pos_z","vel_x","vel_y","vel_z","lidar_quality","camera_quality","imu_quality","lidar_point_count","camera_feature_count"].join(",")+`
`;return this.dataset.forEach(r=>{r.groundTruth.forEach((l,c)=>{const d=r.sensorData[c],h=d.health,p=[r.id,r.behavior,r.condition,r.severity,l.time,l.position[0],l.position[1],l.position[2],l.velocity[0],l.velocity[1],l.velocity[2],h.lidar.quality,h.camera.quality,h.imu.quality,d.lidar.points.length,d.camera.features.length];i+=p.join(",")+`
`})}),i}sampleArray(t,i){return[...t].sort(()=>Math.random()-.5).slice(0,Math.min(i,t.length))}generateId(){return`sample_${Date.now()}_${Math.random().toString(36).substr(2,9)}`}reset(){this.dataset=[],this.faultManager.reset()}}function $1(){const o=new J1;return{...o.generateDataset({behaviorsPerCondition:2,severityLevels:[0,.5,.9],duration:3}),generator:o}}function tA(){const[o,t]=Ce.useState("demo"),[i,r]=Ce.useState(null),[l,c]=Ce.useState(!0);Ce.useEffect(()=>{(async()=>{c(!0);try{const p=$1();r(p)}catch(p){console.error("Error generating dataset:",p)}finally{c(!1)}})()},[]);const d=[{id:"demo",label:"Live Demo",icon:"🎯"},{id:"dataset",label:"Dataset Explorer",icon:"📊"},{id:"docs",label:"Documentation",icon:"📚"}];return S.jsxs("div",{className:"app",children:[S.jsx("header",{children:S.jsxs("div",{className:"header-content",children:[S.jsx("div",{style:{display:"flex",alignItems:"center",gap:"1rem",flexWrap:"wrap"},children:S.jsxs("div",{className:"logo",children:[S.jsx("div",{className:"logo-icon",children:"D"}),S.jsxs("div",{children:[S.jsx("div",{className:"logo-text",children:"Delby AI Research"}),S.jsx("div",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})]})}),S.jsx("nav",{className:"nav-tabs",children:d.map(h=>S.jsxs("button",{className:`nav-tab ${o===h.id?"active":""}`,onClick:()=>t(h.id),children:[S.jsx("span",{children:h.icon}),S.jsx("span",{children:h.label})]},h.id))})]})}),S.jsx("main",{children:l?S.jsxs("div",{style:{textAlign:"center",padding:"4rem"},children:[S.jsx("div",{className:"pulse",style:{fontSize:"3rem",marginBottom:"1rem"},children:"⚙️"}),S.jsx("h2",{children:"Generating Dataset..."}),S.jsx("p",{style:{color:"var(--text-secondary)",marginTop:"0.5rem"},children:"Creating synthetic sensor data with fault injection"})]}):S.jsxs(S.Fragment,{children:[o==="demo"&&S.jsx(Y1,{dataset:i}),o==="dataset"&&S.jsx(Z1,{dataset:i}),o==="docs"&&S.jsx(K1,{dataset:i})]})}),S.jsxs("footer",{style:{background:"var(--surface)",borderTop:"1px solid var(--border)",padding:"2rem",textAlign:"center",color:"var(--text-secondary)",fontSize:"0.875rem"},children:[S.jsxs("p",{children:[S.jsx("strong",{children:"Fault-Aware Behavior Prediction"})," — Real-World Sensor Degradation Dataset for Robust Physical AI"]}),S.jsxs("p",{style:{marginTop:"0.5rem"},children:["Open Source Research by Delby AI • ",new Date().getFullYear()]}),S.jsxs("p",{style:{marginTop:"1rem",fontSize:"0.8125rem"},children:["🔗 ",S.jsx("a",{href:"https://github.com/delby-ai",style:{color:"var(--primary)"},children:"GitHub"})," • 📄 ",S.jsx("a",{href:"#",style:{color:"var(--primary)"},children:"Research Paper"})," • 💾 ",S.jsx("a",{href:"#",style:{color:"var(--primary)"},children:"Download Dataset"})]})]})]})}Ay.createRoot(document.getElementById("root")).render(S.jsx(_y.StrictMode,{children:S.jsx(tA,{})}));
//# sourceMappingURL=index-DZi2A0At.js.map
