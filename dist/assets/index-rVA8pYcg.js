var xM=Object.defineProperty;var SM=(o,e,i)=>e in o?xM(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var zn=(o,e,i)=>SM(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var sd={exports:{}},ul={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qv;function yM(){if(Qv)return ul;Qv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return ul.Fragment=e,ul.jsx=i,ul.jsxs=i,ul}var Jv;function MM(){return Jv||(Jv=1,sd.exports=yM()),sd.exports}var ht=MM(),od={exports:{}},he={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $v;function EM(){if($v)return he;$v=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(C){return C===null||typeof C!="object"?null:(C=M&&C[M]||C["@@iterator"],typeof C=="function"?C:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function z(C,W,gt){this.props=C,this.context=W,this.refs=S,this.updater=gt||w}z.prototype.isReactComponent={},z.prototype.setState=function(C,W){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,W,"setState")},z.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function L(){}L.prototype=z.prototype;function U(C,W,gt){this.props=C,this.context=W,this.refs=S,this.updater=gt||w}var Y=U.prototype=new L;Y.constructor=U,y(Y,z.prototype),Y.isPureReactComponent=!0;var G=Array.isArray;function P(){}var V={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function R(C,W,gt){var ut=gt.ref;return{$$typeof:o,type:C,key:W,ref:ut!==void 0?ut:null,props:gt}}function B(C,W){return R(C.type,W,C.props)}function ct(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function st(C){var W={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(gt){return W[gt]})}var ot=/\/+/g;function lt(C,W){return typeof C=="object"&&C!==null&&C.key!=null?st(""+C.key):W.toString(36)}function q(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(P,P):(C.status="pending",C.then(function(W){C.status==="pending"&&(C.status="fulfilled",C.value=W)},function(W){C.status==="pending"&&(C.status="rejected",C.reason=W)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function it(C,W,gt,ut,wt){var St=typeof C;(St==="undefined"||St==="boolean")&&(C=null);var Et=!1;if(C===null)Et=!0;else switch(St){case"bigint":case"string":case"number":Et=!0;break;case"object":switch(C.$$typeof){case o:case e:Et=!0;break;case _:return Et=C._init,it(Et(C._payload),W,gt,ut,wt)}}if(Et)return wt=wt(C),Et=ut===""?"."+lt(C,0):ut,G(wt)?(gt="",Et!=null&&(gt=Et.replace(ot,"$&/")+"/"),it(wt,W,gt,"",function(jt){return jt})):wt!=null&&(ct(wt)&&(wt=B(wt,gt+(wt.key==null||C&&C.key===wt.key?"":(""+wt.key).replace(ot,"$&/")+"/")+Et)),W.push(wt)),1;Et=0;var Tt=ut===""?".":ut+":";if(G(C))for(var Ct=0;Ct<C.length;Ct++)ut=C[Ct],St=Tt+lt(ut,Ct),Et+=it(ut,W,gt,St,wt);else if(Ct=b(C),typeof Ct=="function")for(C=Ct.call(C),Ct=0;!(ut=C.next()).done;)ut=ut.value,St=Tt+lt(ut,Ct++),Et+=it(ut,W,gt,St,wt);else if(St==="object"){if(typeof C.then=="function")return it(q(C),W,gt,ut,wt);throw W=String(C),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Et}function k(C,W,gt){if(C==null)return C;var ut=[],wt=0;return it(C,ut,"","",function(St){return W.call(gt,St,wt++)}),ut}function _t(C){if(C._status===-1){var W=C._result,gt=W();gt.then(function(ut){(C._status===0||C._status===-1)&&(C._status=1,C._result=ut,gt.status===void 0&&(gt.status="fulfilled",gt.value=ut))},function(ut){(C._status===0||C._status===-1)&&(C._status=2,C._result=ut,gt.status===void 0&&(gt.status="rejected",gt.reason=ut))}),C._status===-1&&(C._status=0,C._result=gt)}if(C._status===1)return C._result.default;throw C._result}var yt=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function It(C){var W=V.T,gt={};gt.types=W!==null?W.types:null,V.T=gt;try{var ut=C(),wt=V.S;wt!==null&&wt(gt,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(P,yt)}catch(St){yt(St)}finally{W!==null&&gt.types!==null&&(W.types=gt.types),V.T=W}}function Jt(C){var W=V.T;if(W!==null){var gt=W.types;gt===null?W.types=[C]:gt.indexOf(C)===-1&&gt.push(C)}else It(Jt.bind(null,C))}var ge={map:k,forEach:function(C,W,gt){k(C,function(){W.apply(this,arguments)},gt)},count:function(C){var W=0;return k(C,function(){W++}),W},toArray:function(C){return k(C,function(W){return W})||[]},only:function(C){if(!ct(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return he.Activity=g,he.Children=ge,he.Component=z,he.Fragment=i,he.Profiler=u,he.PureComponent=U,he.StrictMode=s,he.Suspense=p,he.ViewTransition=x,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,he.__COMPILER_RUNTIME={__proto__:null,c:function(C){return V.H.useMemoCache(C)}},he.addTransitionType=Jt,he.cache=function(C){return function(){return C.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(C,W,gt){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var ut=y({},C.props),wt=C.key;if(W!=null)for(St in W.key!==void 0&&(wt=""+W.key),W)!D.call(W,St)||St==="key"||St==="__self"||St==="__source"||St==="ref"&&W.ref===void 0||(ut[St]=W[St]);var St=arguments.length-2;if(St===1)ut.children=gt;else if(1<St){for(var Et=Array(St),Tt=0;Tt<St;Tt++)Et[Tt]=arguments[Tt+2];ut.children=Et}return R(C.type,wt,ut)},he.createContext=function(C){return C={$$typeof:h,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},he.createElement=function(C,W,gt){var ut,wt={},St=null;if(W!=null)for(ut in W.key!==void 0&&(St=""+W.key),W)D.call(W,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(wt[ut]=W[ut]);var Et=arguments.length-2;if(Et===1)wt.children=gt;else if(1<Et){for(var Tt=Array(Et),Ct=0;Ct<Et;Ct++)Tt[Ct]=arguments[Ct+2];wt.children=Tt}if(C&&C.defaultProps)for(ut in Et=C.defaultProps,Et)wt[ut]===void 0&&(wt[ut]=Et[ut]);return R(C,St,wt)},he.createRef=function(){return{current:null}},he.forwardRef=function(C){return{$$typeof:d,render:C}},he.isValidElement=ct,he.lazy=function(C){return{$$typeof:_,_payload:{_status:-1,_result:C},_init:_t}},he.memo=function(C,W){return{$$typeof:m,type:C,compare:W===void 0?null:W}},he.startTransition=It,he.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},he.use=function(C){return V.H.use(C)},he.useActionState=function(C,W,gt){return V.H.useActionState(C,W,gt)},he.useCallback=function(C,W){return V.H.useCallback(C,W)},he.useContext=function(C){return V.H.useContext(C)},he.useDebugValue=function(){},he.useDeferredValue=function(C,W){return V.H.useDeferredValue(C,W)},he.useEffect=function(C,W){return V.H.useEffect(C,W)},he.useEffectEvent=function(C){return V.H.useEffectEvent(C)},he.useId=function(){return V.H.useId()},he.useImperativeHandle=function(C,W,gt){return V.H.useImperativeHandle(C,W,gt)},he.useInsertionEffect=function(C,W){return V.H.useInsertionEffect(C,W)},he.useLayoutEffect=function(C,W){return V.H.useLayoutEffect(C,W)},he.useMemo=function(C,W){return V.H.useMemo(C,W)},he.useOptimistic=function(C,W){return V.H.useOptimistic(C,W)},he.useReducer=function(C,W,gt){return V.H.useReducer(C,W,gt)},he.useRef=function(C){return V.H.useRef(C)},he.useState=function(C){return V.H.useState(C)},he.useSyncExternalStore=function(C,W,gt){return V.H.useSyncExternalStore(C,W,gt)},he.useTransition=function(){return V.H.useTransition()},he.version="19.3.1",he}var t_;function Np(){return t_||(t_=1,od.exports=EM()),od.exports}var se=Np(),ld={exports:{}},cl={},ud={exports:{}},cd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e_;function TM(){return e_||(e_=1,(function(o){function e(q,it){var k=q.length;q.push(it);t:for(;0<k;){var _t=k-1>>>1,yt=q[_t];if(0<u(yt,it))q[_t]=it,q[k]=yt,k=_t;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var it=q[0],k=q.pop();if(k!==it){q[0]=k;t:for(var _t=0,yt=q.length,It=yt>>>1;_t<It;){var Jt=2*(_t+1)-1,ge=q[Jt],C=Jt+1,W=q[C];if(0>u(ge,k))C<yt&&0>u(W,ge)?(q[_t]=W,q[C]=k,_t=C):(q[_t]=ge,q[Jt]=k,_t=Jt);else if(C<yt&&0>u(W,k))q[_t]=W,q[C]=k,_t=C;else break t}}return it}function u(q,it){var k=q.sortIndex-it.sortIndex;return k!==0?k:q.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],_=1,g=null,x=3,M=!1,b=!1,w=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function U(q){for(var it=i(m);it!==null;){if(it.callback===null)s(m);else if(it.startTime<=q)s(m),it.sortIndex=it.expirationTime,e(p,it);else break;it=i(m)}}function Y(q){if(w=!1,U(q),!b)if(i(p)!==null)b=!0,G||(G=!0,ct());else{var it=i(m);it!==null&&lt(Y,it.startTime-q)}}var G=!1,P=-1,V=5,D=-1;function R(){return y?!0:!(o.unstable_now()-D<V)}function B(){if(y=!1,G){var q=o.unstable_now();D=q;var it=!0;try{t:{b=!1,w&&(w=!1,z(P),P=-1),M=!0;var k=x;try{e:{for(U(q),g=i(p);g!==null&&!(g.expirationTime>q&&R());){var _t=g.callback;if(typeof _t=="function"){g.callback=null,x=g.priorityLevel;var yt=_t(g.expirationTime<=q);if(q=o.unstable_now(),typeof yt=="function"){g.callback=yt,U(q),it=!0;break e}g===i(p)&&s(p),U(q)}else s(p);g=i(p)}if(g!==null)it=!0;else{var It=i(m);It!==null&&lt(Y,It.startTime-q),it=!1}}break t}finally{g=null,x=k,M=!1}it=void 0}}finally{it?ct():G=!1}}}var ct;if(typeof L=="function")ct=function(){L(B)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,ot=st.port2;st.port1.onmessage=B,ct=function(){ot.postMessage(null)}}else ct=function(){S(B,0)};function lt(q,it){P=S(function(){q(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(q){switch(x){case 1:case 2:case 3:var it=3;break;default:it=x}var k=x;x=it;try{return q()}finally{x=k}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(q,it){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var k=x;x=q;try{return it()}finally{x=k}},o.unstable_scheduleCallback=function(q,it,k){var _t=o.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?_t+k:_t):k=_t,q){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=k+yt,q={id:_++,callback:it,priorityLevel:q,startTime:k,expirationTime:yt,sortIndex:-1},k>_t?(q.sortIndex=k,e(m,q),i(p)===null&&q===i(m)&&(w?(z(P),P=-1):w=!0,lt(Y,k-_t))):(q.sortIndex=yt,e(p,q),b||M||(b=!0,G||(G=!0,ct()))),q},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(q){var it=x;return function(){var k=x;x=it;try{return q.apply(this,arguments)}finally{x=k}}}})(cd)),cd}var n_;function bM(){return n_||(n_=1,ud.exports=TM()),ud.exports}var fd={exports:{}},In={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i_;function AM(){if(i_)return In;i_=1;var o=Np();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:_,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return In.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,In.browser=function(_){return{$$typeof:f,_reason:_}},In.createPortal=function(_,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,x)},In.flushSync=function(_){var g=p.T,x=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=g,s.p=x,s.d.f()}},In.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},In.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},In.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var x=g.as,M=m(x,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,w=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:w}):x==="script"&&s.d.X(_,{crossOrigin:M,integrity:b,fetchPriority:w,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},In.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},In.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,M=m(x,g.crossOrigin);s.d.L(_,x,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},In.preloadModule=function(_,g){if(typeof _=="string")if(g){var x=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},In.requestFormReset=function(_){s.d.r(_)},In.unstable_batchedUpdates=function(_,g){return _(g)},In.useFormState=function(_,g,x){return p.H.useFormState(_,g,x)},In.useFormStatus=function(){return p.H.useHostTransitionStatus()},In.version="19.3.1",In}var a_;function RM(){if(a_)return fd.exports;a_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),fd.exports=AM(),fd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r_;function wM(){if(r_)return cl;r_=1;var o=bM(),e=Np(),i=RM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return p(l),t;if(c===r)return p(l),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=c;else{for(var v=!1,E=l.child;E;){if(E===a){v=!0,a=l,r=c;break}if(E===r){v=!0,r=l,a=c;break}E=E.sibling}if(!v){for(E=c.child;E;){if(E===a){v=!0,a=c,r=l;break}if(E===r){v=!0,r=c,a=l;break}E=E.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=x(t);return a===null||w(n,t,a.child,{foundSelf:!1}),n}function w(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,z=null;function L(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function U(t,n,a){return t===a?(z=t,!1):t===n?(z!==null&&(S=t),!0):!1}function Y(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var c=n;c;c=a(c))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,V=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),ct=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),ot=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),k=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),It=Symbol.for("react.activity"),Jt=Symbol.for("react.legacy_hidden"),ge=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),gt=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var wt=Symbol.for("react.client.reference");function St(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===wt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case st:return"Profiler";case ct:return"StrictMode";case it:return"Suspense";case k:return"SuspenseList";case It:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case lt:return t.displayName||"Context";case ot:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:St(t.type)||"Memo";case yt:n=t._payload,t=t._init;try{return St(t(n))}catch{}}return null}var Et=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ct=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,jt={pending:!1,data:null,method:null,action:null},I=[],Ie=-1;function ue(t){return{current:t}}function oe(t){0>Ie||(t.current=I[Ie],I[Ie]=null,Ie--)}function Dt(t,n){Ie++,I[Ie]=t.current,t.current=n}var fe=ue(null),Kt=ue(null),ie=ue(null),Ye=ue(null);function N(t,n){switch(Dt(ie,n),Dt(Kt,t),Dt(fe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?sv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=sv(n),t=ov(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}oe(fe),Dt(fe,t)}function T(){oe(fe),oe(Kt),oe(ie)}function et(t){var n=t.memoizedState;n!==null&&(Gs._currentValue=n.memoizedState,Dt(Ye,t)),n=fe.current;var a=ov(n,t.type);n!==a&&(Dt(Kt,t),Dt(fe,a))}function pt(t){Kt.current===t&&(oe(fe),oe(Kt)),Ye.current===t&&(oe(Ye),Gs._currentValue=jt)}var xt,ft;function Vt(t){if(xt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);xt=n&&n[1]||"",ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xt+t+ft}var Lt=!1;function Xt(t,n){if(!t||Lt)return"";Lt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(zt){var X=zt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(zt){X=zt}mt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(zt){X=zt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(zt){if(zt&&X&&typeof zt.stack=="string")return[zt.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),v=c[0],E=c[1];if(v&&E){var O=v.split(`
`),Z=E.split(`
`);for(l=r=0;r<O.length&&!O[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(r===O.length||l===Z.length)for(r=O.length-1,l=Z.length-1;1<=r&&0<=l&&O[r]!==Z[l];)l--;for(;1<=r&&0<=l;r--,l--)if(O[r]!==Z[l]){if(r!==1||l!==1)do if(r--,l--,0>l||O[r]!==Z[l]){var nt=`
`+O[r].replace(" at new "," at ");return t.displayName&&nt.includes("<anonymous>")&&(nt=nt.replace("<anonymous>",t.displayName)),nt}while(1<=r&&0<=l);break}}}finally{Lt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Vt(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==n&&n!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Xt(t.type,!1);case 11:return Xt(t.type.render,!1);case 1:return Xt(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function Mt(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ht=Object.prototype.hasOwnProperty,$t=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,Ot=o.unstable_shouldYield,ae=o.unstable_requestPaint,F=o.unstable_now,Bt=o.unstable_getCurrentPriorityLevel,bt=o.unstable_ImmediatePriority,Gt=o.unstable_UserBlockingPriority,At=o.unstable_NormalPriority,vt=o.unstable_LowPriority,qt=o.unstable_IdlePriority,ce=o.log,Be=o.unstable_setDisableYieldValue,de=null,He=null;function cn(t){if(typeof ce=="function"&&Be(t),He&&typeof He.setStrictMode=="function")try{He.setStrictMode(de,t)}catch{}}var tn=Math.clz32?Math.clz32:Ia,za=Math.log,ri=Math.LN2;function Ia(t){return t>>>=0,t===0?32:31-(za(t)/ri|0)|0}var Yi=256,Me=262144,Ue=4194304;function ye(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Bn(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=ye(r):(v&=E,v!==0?l=ye(v):a||(a=E&~t,a!==0&&(l=ye(a))))):(E=r&~c,E!==0?l=ye(E):v!==0?l=ye(v):a||(a=r&~t,a!==0&&(l=ye(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Xn(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Kn(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-tn(a),l=1<<r;n|=t[r],a&=~l}return n}function _i(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function oa(){var t=Ue;return Ue<<=1,(Ue&62914560)===0&&(Ue=4194304),t}function Ba(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Di(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Er(t,n,a,r,l,c){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,O=t.expirationTimes,Z=t.hiddenUpdates;for(a=v&~a;0<a;){var nt=31-tn(a),mt=1<<nt;E[nt]=0,O[nt]=-1;var X=Z[nt];if(X!==null)for(Z[nt]=null,nt=0;nt<X.length;nt++){var tt=X[nt];tt!==null&&(tt.lane&=-536870913)}a&=~mt}r!==0&&as(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(v&~n))}function as(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-tn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function A(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-tn(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function K(t,n){var a=n&-n;return a=(a&42)!==0?1:$(a),(a&(t.suspendedLanes|n))!==0?0:a}function $(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function rt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Q(){var t=Ct.p;return t!==0?t:(t=window.event,t===void 0?32:kv(t.type))}function Rt(t,n){var a=Ct.p;try{return Ct.p=t,n()}finally{Ct.p=a}}var Ut=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Ut,Pt="__reactProps$"+Ut,ne="__reactContainer$"+Ut,le="__reactEvents$"+Ut,ee="__reactListeners$"+Ut,Ee="__reactHandles$"+Ut,Le="__reactResources$"+Ut,Ve="__reactMarker$"+Ut,Ze="__reactLoad$"+Ut;function Te(t){delete t[Nt],delete t[Pt],delete t[ee],delete t[Ee]}function Qt(t){var n;if(n=t[Nt])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Nt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Tv(t);t!==null;){if(a=t[Nt])return a;t=Tv(t)}return n}t=a,a=t.parentNode}return null}function an(t){if(t=t[Nt]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Re(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Tn(t){var n=t[Le];return n||(n=t[Le]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function en(t){t[Ve]=!0}function Fn(t){t[Ze]=void 0}var Fa=new Set,Ke={};function hn(t,n){xn(t,n),xn(t+"Capture",n)}function xn(t,n){for(Ke[t]=n,t=0;t<n.length;t++)Fa.add(n[t])}var Cn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Dn={},rs={};function la(t){return Ht.call(rs,t)?!0:Ht.call(Dn,t)?!1:Cn.test(t)?rs[t]=!0:(Dn[t]=!0,!1)}var Oe=!1;function Yp(){var t=Oe;return Oe=!1,t}function Dl(t,n,a){if(la(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ul(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ua(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function si(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Wp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Fx(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(v){a=""+v,c.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Pc(t){if(!t._valueTracker){var n=Wp(t)?"checked":"value";t._valueTracker=Fx(t,n,""+t[n])}}function jp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Wp(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Hx=/[\n"\\]/g;function xi(t){return t.replace(Hx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function zc(t,n,a,r,l,c,v,E){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+si(n)):t.value!==""+si(n)&&(t.value=""+si(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?Ic(t,si(t.value)):Ic(t,si(n)):a!=null?Ic(t,si(a)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+si(E):t.removeAttribute("name")}function Zp(t,n,a,r,l,c,v,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Pc(t);return}a=a!=null?""+si(a):"",n=n!=null?""+si(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Pc(t)}function Ic(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ss(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+si(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Kp(t,n,a){if(n!=null&&(n=""+si(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+si(a):""}function Qp(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Et(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=si(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Pc(t)}function os(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Vx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Jp(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Vx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function $p(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Oe=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(Jp(t,l,r),Oe=!0)}else for(var c in n)n.hasOwnProperty(c)&&Jp(t,c,n[c])}function Bc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Xx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nl(t){return Xx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Wi(){}var Fc=null;function Hc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ls=null,us=null;function tm(t){var n=an(t);if(n&&(t=n.stateNode)){var a=t[Pt]||null;t:switch(t=n.stateNode,n.type){case"input":if(zc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[Pt]||null;if(!l)throw Error(s(90));zc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&jp(r)}break t;case"textarea":Kp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ss(t,!!a.multiple,n,!1)}}}var Vc=!1;function em(t,n,a){if(Vc)return t(n,a);Vc=!0;try{var r=t(n);return r}finally{if(Vc=!1,(ls!==null||us!==null)&&(Nu(),ls&&(n=ls,t=us,us=ls=null,tm(n),t)))for(n=0;n<t.length;n++)tm(t[n])}}function yo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Pt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ca=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gc=!1;if(ca)try{var Mo={};Object.defineProperty(Mo,"passive",{get:function(){Gc=!0}}),window.addEventListener("test",Mo,Mo),window.removeEventListener("test",Mo,Mo)}catch{Gc=!1}var Ha=null,Xc=null,Ll=null;function nm(){if(Ll)return Ll;var t,n=Xc,a=n.length,r,l="value"in Ha?Ha.value:Ha.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===l[c-r];r++);return Ll=l.slice(t,1<r?1-r:void 0)}function Ol(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Pl(){return!0}function im(){return!1}function kn(t){function n(a,r,l,c,v){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=v,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Pl:im,this.isPropagationStopped=im,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),n}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zl=kn(Va),Eo=P({},Va,{view:0,detail:0}),kx=kn(Eo),kc,qc,To,Il=P({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(kc=t.screenX-To.screenX,qc=t.screenY-To.screenY):qc=kc=0,To=t),kc)},movementY:function(t){return"movementY"in t?t.movementY:qc}}),am=kn(Il),qx=P({},Il,{dataTransfer:0}),Yx=kn(qx),Wx=P({},Eo,{relatedTarget:0}),Yc=kn(Wx),jx=P({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),Zx=kn(jx),Kx=P({},Va,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Qx=kn(Kx),Jx=P({},Va,{data:0}),rm=kn(Jx),$x={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},eS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function nS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=eS[t])?!!n[t]:!1}function Wc(){return nS}var iS=P({},Eo,{key:function(t){if(t.key){var n=$x[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ol(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?tS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wc,charCode:function(t){return t.type==="keypress"?Ol(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ol(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),aS=kn(iS),rS=P({},Il,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sm=kn(rS),sS=P({},Va,{submitter:0}),oS=kn(sS),lS=P({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wc}),uS=kn(lS),cS=P({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),fS=kn(cS),hS=P({},Il,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),dS=kn(hS),pS=P({},Va,{newState:0,oldState:0,source:0}),mS=kn(pS),gS=[9,13,27,32],jc=ca&&"CompositionEvent"in window,bo=null;ca&&"documentMode"in document&&(bo=document.documentMode);var vS=ca&&"TextEvent"in window&&!bo,om=ca&&(!jc||bo&&8<bo&&11>=bo),lm=" ",um=!1;function cm(t,n){switch(t){case"keyup":return gS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var cs=!1;function _S(t,n){switch(t){case"compositionend":return fm(n);case"keypress":return n.which!==32?null:(um=!0,lm);case"textInput":return t=n.data,t===lm&&um?null:t;default:return null}}function xS(t,n){if(cs)return t==="compositionend"||!jc&&cm(t,n)?(t=nm(),Ll=Xc=Ha=null,cs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return om&&n.locale!=="ko"?null:n.data;default:return null}}var SS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!SS[t.type]:n==="textarea"}function dm(t,n,a,r){ls?us?us.push(r):us=[r]:ls=r,n=Bu(n,"onChange"),0<n.length&&(a=new zl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ao=null,Ro=null;function yS(t){tv(t,0)}function Bl(t){var n=Re(t);if(jp(n))return t}function pm(t,n){if(t==="change")return n}var mm=!1;if(ca){var Zc;if(ca){var Kc="oninput"in document;if(!Kc){var gm=document.createElement("div");gm.setAttribute("oninput","return;"),Kc=typeof gm.oninput=="function"}Zc=Kc}else Zc=!1;mm=Zc&&(!document.documentMode||9<document.documentMode)}function vm(){Ao&&(Ao.detachEvent("onpropertychange",_m),Ro=Ao=null)}function _m(t){if(t.propertyName==="value"&&Bl(Ro)){var n=[];dm(n,Ro,t,Hc(t)),em(yS,n)}}function MS(t,n,a){t==="focusin"?(vm(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",_m)):t==="focusout"&&vm()}function ES(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Bl(Ro)}function TS(t,n){if(t==="click")return Bl(n)}function bS(t,n){if(t==="input"||t==="change")return Bl(n)}function AS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var oi=typeof Object.is=="function"?Object.is:AS;function wo(t,n){if(oi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!Ht.call(n,l)||!oi(t[l],n[l]))return!1}return!0}function Qc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function xm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Sm(t,n){var a=xm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=xm(a)}}function ym(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ym(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Mm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Qc(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Qc(t.document)}return n}function Jc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var RS=ca&&"documentMode"in document&&11>=document.documentMode,fs=null,$c=null,Co=null,tf=!1;function Em(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;tf||fs==null||fs!==Qc(r)||(r=fs,"selectionStart"in r&&Jc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Co&&wo(Co,r)||(Co=r,r=Bu($c,"onSelect"),0<r.length&&(n=new zl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=fs)))}function Tr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var hs={animationend:Tr("Animation","AnimationEnd"),animationiteration:Tr("Animation","AnimationIteration"),animationstart:Tr("Animation","AnimationStart"),transitionrun:Tr("Transition","TransitionRun"),transitionstart:Tr("Transition","TransitionStart"),transitioncancel:Tr("Transition","TransitionCancel"),transitionend:Tr("Transition","TransitionEnd")},ef={},Tm={};ca&&(Tm=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function br(t){if(ef[t])return ef[t];if(!hs[t])return t;var n=hs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Tm)return ef[t]=n[a];return t}var bm=br("animationend"),Am=br("animationiteration"),Rm=br("animationstart"),wS=br("transitionrun"),CS=br("transitionstart"),DS=br("transitioncancel"),wm=br("transitionend"),Cm=new Map,nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nf.push("scrollEnd");function Ui(t,n){Cm.set(t,n),hn(n,[t])}var US=0;function fa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Pi.identifierPrefix;var a=US++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Dm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ns;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ha(t,n){return t=Dm(t),n=Dm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Fl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Si=[],ds=0,af=0;function Hl(){for(var t=ds,n=af=ds=0;n<t;){var a=Si[n];Si[n++]=null;var r=Si[n];Si[n++]=null;var l=Si[n];Si[n++]=null;var c=Si[n];if(Si[n++]=null,r!==null&&l!==null){var v=r.pending;v===null?l.next=l:(l.next=v.next,v.next=l),r.pending=l}c!==0&&Um(a,l,c)}}function Vl(t,n,a,r){Si[ds++]=t,Si[ds++]=n,Si[ds++]=a,Si[ds++]=r,af|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function rf(t,n,a,r){return Vl(t,n,a,r),Gl(t)}function Ar(t,n){return Vl(t,null,null,n),Gl(t)}function Um(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-tn(a),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),c):null}function Gl(t){if(50<Qo)throw Qo=0,Uu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ps={};function NS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,n,a,r){return new NS(t,n,a,r)}function sf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function da(t,n){var a=t.alternate;return a===null?(a=Qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Nm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Xl(t,n,a,r,l,c){var v=0;if(r=t,typeof r=="function")sf(r)&&(v=1);else if(typeof r=="string")v=sM(t,a,fe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case It:return t=Qn(31,a,n,l),t.elementType=It,t.lanes=c,t;case B:return Rr(a.children,l,c,n);case ct:v=8,l|=24;break;case st:return t=Qn(12,a,n,l|2),t.elementType=st,t.lanes=c,t;case it:return t=Qn(13,a,n,l),t.elementType=it,t.lanes=c,t;case k:return t=Qn(19,a,n,l),t.elementType=k,t.lanes=c,t;case Jt:case C:return t=l|32,t=Qn(30,a,n,t),t.elementType=C,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case lt:v=10;break t;case ot:v=9;break t;case q:v=11;break t;case _t:v=14;break t;case yt:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Qn(v,a,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function Rr(t,n,a,r){return t=Qn(7,t,r,n),t.lanes=a,t}function of(t,n,a){return t=Qn(6,t,null,n),t.lanes=a,t}function Lm(t){var n=Qn(18,null,null,0);return n.stateNode=t,n}function lf(t,n,a){return n=Qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Om=new WeakMap;function yi(t,n){if(typeof t=="object"&&t!==null){var a=Om.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Mt(n)},Om.set(t,n),n)}return{value:t,source:n,stack:Mt(n)}}var ms=[],gs=0,kl=null,Do=0,Mi=[],Ei=0,Ga=null,ji=1,Zi="";function pa(t,n){ms[gs++]=Do,ms[gs++]=kl,kl=t,Do=n}function Pm(t,n,a){Mi[Ei++]=ji,Mi[Ei++]=Zi,Mi[Ei++]=Ga,Ga=t;var r=ji;t=Zi;var l=32-tn(r)-1;r&=~(1<<l),a+=1;var c=32-tn(n)+l;if(30<c){var v=l-l%5;c=(r&(1<<v)-1).toString(32),r>>=v,l-=v,ji=1<<32-tn(n)+l|a<<l|r,Zi=c+t}else ji=1<<c|a<<l|r,Zi=t}function ql(t){t.return!==null&&(pa(t,1),Pm(t,1,0))}function uf(t){for(;t===kl;)kl=ms[--gs],ms[gs]=null,Do=ms[--gs],ms[gs]=null;for(;t===Ga;)Ga=Mi[--Ei],Mi[Ei]=null,Zi=Mi[--Ei],Mi[Ei]=null,ji=Mi[--Ei],Mi[Ei]=null}function zm(t,n){Mi[Ei++]=ji,Mi[Ei++]=Zi,Mi[Ei++]=Ga,ji=n.id,Zi=n.overflow,Ga=t}var bn=null,Je=null,Se=!1,Xa=null,Ti=!1,cf=Error(s(519));function ka(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(yi(n,t)),cf}function Im(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Nt]=t,n[Pt]=r,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)Ae($o[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),Zp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),Qp(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||av(n.textContent,a)?(r.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),r.onScroll!=null&&Ae("scroll",n),r.onScrollEnd!=null&&Ae("scrollend",n),r.onClick!=null&&(n.onclick=Wi),n=!0):n=!1,n||ka(t,!0)}function Yl(t){for(bn=t.return;bn;)switch(bn.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:bn=bn.return}}function vs(t){if(t!==bn)return!1;if(!Se)return Yl(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Hh(t.type,t.memoizedProps)),a=!a),a&&Je&&ka(t),Yl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Je=Ev(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Je=Ev(t)}else n===27?(n=Je,sr(t.type)?(t=Zh,Zh=null,Je=t):Je=n):Je=bn?Ai(t.stateNode.nextSibling):null;return!0}function wr(){Je=bn=null,Se=!1}function ff(){var t=Xa;return t!==null&&(ti===null?ti=t:ti.push.apply(ti,t),Xa=null),t}function Uo(t){Xa===null?Xa=[t]:Xa.push(t)}var hf=ue(null),Cr=null,ma=null;function qa(t,n,a){Dt(hf,n._currentValue),n._currentValue=a}function ga(t){t._currentValue=hf.current,oe(hf)}function Wl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function df(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var v=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var O=0;O<n.length;O++)if(E.context===n[O]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),Wl(c.return,a,t),r||(v=null);break t}c=E.next}}else if(l.tag===18){if(v=l.return,v===null)throw Error(s(341));v.lanes|=a,c=v.alternate,c!==null&&(c.lanes|=a),Wl(v,a,t),v=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,v=l.alternate,v!==null&&(v.lanes|=a),Wl(l.return,a,t),v=l.child,v=v!==null?v.sibling:null):v=l.child;if(v!==null)v.return=l;else for(v=l;v!==null;){if(v===t){v=null;break}if(l=v.sibling,l!==null){l.return=v.return,v=l;break}v=v.return}l=v}}function Dr(t,n,a,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var v=l.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var E=l.type;oi(l.pendingProps.value,v.value)||(t!==null?t.push(E):t=[E])}}else if(l===Ye.current){if(v=l.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Gs):t=[Gs])}l=l.return}return t!==null&&df(n,t,a,r),n.flags|=262144,t!==null}function jl(t){for(t=t.firstContext;t!==null;){if(!oi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ur(t){Cr=t,ma=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return Bm(Cr,t)}function Zl(t,n){return Cr===null&&Ur(t),Bm(t,n)}function Bm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ma===null){if(t===null)throw Error(s(308));ma=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ma=ma.next=n;return a}var LS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},OS=o.unstable_scheduleCallback,PS=o.unstable_NormalPriority,dn={$$typeof:lt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pf(){return{controller:new LS,data:new Map,refCount:0}}function No(t){t.refCount--,t.refCount===0&&OS(PS,function(){t.controller.abort()})}function Fm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Lo=null;function zS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oo=null,mf=0,Nr=0,_s=null;function IS(t,n){if(Oo===null){var a=Oo=[];mf=0,Nr=Uh(),_s={status:"pending",value:void 0,then:function(r){a.push(r)}}}return mf++,n.then(Hm,Hm),n}function Hm(){if(--mf===0&&(Lo=null,Oo!==null)){_s!==null&&(_s.status="fulfilled");var t=Oo;Oo=null,Nr=0,_s=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function BS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var Vm=Tt.S;Tt.S=function(t,n){if(L0=F(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&IS(t,n),Lo!==null)for(var a=zs;a!==null;)Fm(a,Lo),a=a.next;if(a=t.types,a!==null){for(var r=zs;r!==null;)Fm(r,a),r=r.next;if(Nr!==0){r=Lo,r===null&&(r=Lo=[]);for(var l=0;l<a.length;l++){var c=a[l];r.indexOf(c)===-1&&r.push(c)}}}Vm!==null&&Vm(t,n)};var Lr=ue(null);function gf(){var t=Lr.current;return t!==null?t:Qe.pooledCache}function Kl(t,n){n===null?Dt(Lr,Lr.current):Dt(Lr,n.pool)}function Gm(){var t=gf();return t===null?null:{parent:dn._currentValue,pool:t}}var xs=Error(s(460)),vf=Error(s(474)),Ql=Error(s(542)),Jl={then:function(){}};function Xm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function km(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Wi,Wi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ym(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Wi,Wi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ym(t),t}throw Pr=n,xs}}function Or(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Pr=a,xs):a}}var Pr=null;function qm(){if(Pr===null)throw Error(s(459));var t=Pr;return Pr=null,t}function Ym(t){if(t===xs||t===Ql)throw Error(s(483))}var Ss=null,Po=0;function $l(t){var n=Po;return Po+=1,Ss===null&&(Ss=[]),km(Ss,t,n)}function Ya(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function tu(t,n){throw n.$$typeof===V?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Wm(t){function n(j,H){if(t){var J=j.deletions;J===null?(j.deletions=[H],j.flags|=16):J.push(H)}}function a(j,H){if(!t)return null;for(;H!==null;)n(j,H),H=H.sibling;return null}function r(j){for(var H=new Map;j!==null;)j.key===null?H.set(j.index,j):H.set(j.key,j),j=j.sibling;return H}function l(j,H){return j=da(j,H),j.index=0,j.sibling=null,j}function c(j,H,J){return j.index=J,t?(J=j.alternate,J!==null?(J=J.index,J<H?(j.flags|=2,H):J):(j.flags|=134217730,H)):(j.flags|=1048576,H)}function v(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function E(j,H,J,dt){return H===null||H.tag!==6?(H=of(J,j.mode,dt),H.return=j,H):(H=l(H,J),H.return=j,H)}function O(j,H,J,dt){var kt=J.type;return kt===B?(j=nt(j,H,J.props.children,dt,J.key),Ya(j,J),j):H!==null&&(H.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===yt&&Or(kt)===H.type)?(H=l(H,J.props),Ya(H,J),H.return=j,H):(H=Xl(J.type,J.key,J.props,null,j.mode,dt),Ya(H,J),H.return=j,H)}function Z(j,H,J,dt){return H===null||H.tag!==4||H.stateNode.containerInfo!==J.containerInfo||H.stateNode.implementation!==J.implementation?(H=lf(J,j.mode,dt),H.return=j,H):(H=l(H,J.children||[]),H.return=j,H)}function nt(j,H,J,dt,kt){return H===null||H.tag!==7?(H=Rr(J,j.mode,dt,kt),H.return=j,H):(H=l(H,J),H.return=j,H)}function mt(j,H,J){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=of(""+H,j.mode,J),H.return=j,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case D:return J=Xl(H.type,H.key,H.props,null,j.mode,J),Ya(J,H),J.return=j,J;case R:return H=lf(H,j.mode,J),H.return=j,H;case yt:return H=Or(H),mt(j,H,J)}if(Et(H)||ut(H))return H=Rr(H,j.mode,J,null),H.return=j,H;if(typeof H.then=="function")return mt(j,$l(H),J);if(H.$$typeof===lt)return mt(j,Zl(j,H),J);tu(j,H)}return null}function X(j,H,J,dt){var kt=H!==null?H.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return kt!==null?null:E(j,H,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===kt?O(j,H,J,dt):null;case R:return J.key===kt?Z(j,H,J,dt):null;case yt:return J=Or(J),X(j,H,J,dt)}if(Et(J)||ut(J))return kt!==null?null:nt(j,H,J,dt,null);if(typeof J.then=="function")return X(j,H,$l(J),dt);if(J.$$typeof===lt)return X(j,H,Zl(j,J),dt);tu(j,J)}return null}function tt(j,H,J,dt,kt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return j=j.get(J)||null,E(H,j,""+dt,kt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case D:return j=j.get(dt.key===null?J:dt.key)||null,O(H,j,dt,kt);case R:return j=j.get(dt.key===null?J:dt.key)||null,Z(H,j,dt,kt);case yt:return dt=Or(dt),tt(j,H,J,dt,kt)}if(Et(dt)||ut(dt))return j=j.get(J)||null,nt(H,j,dt,kt,null);if(typeof dt.then=="function")return tt(j,H,J,$l(dt),kt);if(dt.$$typeof===lt)return tt(j,H,J,Zl(H,dt),kt);tu(H,dt)}return null}function zt(j,H,J,dt){for(var kt=null,Ce=null,te=H,re=H=0,gn=null;te!==null&&re<J.length;re++){te.index>re?(gn=te,te=null):gn=te.sibling;var Ne=X(j,te,J[re],dt);if(Ne===null){te===null&&(te=gn);break}t&&te&&Ne.alternate===null&&n(j,te),H=c(Ne,H,re),Ce===null?kt=Ne:Ce.sibling=Ne,Ce=Ne,te=gn}if(re===J.length)return a(j,te),Se&&pa(j,re),kt;if(te===null){for(;re<J.length;re++)te=mt(j,J[re],dt),te!==null&&(H=c(te,H,re),Ce===null?kt=te:Ce.sibling=te,Ce=te);return Se&&pa(j,re),kt}for(te=r(te);re<J.length;re++)gn=tt(te,j,re,J[re],dt),gn!==null&&(t&&(Ne=gn.alternate,Ne!==null&&te.delete(Ne.key===null?re:Ne.key)),H=c(gn,H,re),Ce===null?kt=gn:Ce.sibling=gn,Ce=gn);return t&&te.forEach(function(fr){return n(j,fr)}),Se&&pa(j,re),kt}function Yt(j,H,J,dt){if(J==null)throw Error(s(151));for(var kt=null,Ce=null,te=H,re=H=0,gn=null,Ne=J.next();te!==null&&!Ne.done;re++,Ne=J.next()){te.index>re?(gn=te,te=null):gn=te.sibling;var fr=X(j,te,Ne.value,dt);if(fr===null){te===null&&(te=gn);break}t&&te&&fr.alternate===null&&n(j,te),H=c(fr,H,re),Ce===null?kt=fr:Ce.sibling=fr,Ce=fr,te=gn}if(Ne.done)return a(j,te),Se&&pa(j,re),kt;if(te===null){for(;!Ne.done;re++,Ne=J.next())Ne=mt(j,Ne.value,dt),Ne!==null&&(H=c(Ne,H,re),Ce===null?kt=Ne:Ce.sibling=Ne,Ce=Ne);return Se&&pa(j,re),kt}for(te=r(te);!Ne.done;re++,Ne=J.next())Ne=tt(te,j,re,Ne.value,dt),Ne!==null&&(t&&(gn=Ne.alternate,gn!==null&&te.delete(gn.key===null?re:gn.key)),H=c(Ne,H,re),Ce===null?kt=Ne:Ce.sibling=Ne,Ce=Ne);return t&&te.forEach(function(_M){return n(j,_M)}),Se&&pa(j,re),kt}function me(j,H,J,dt){if(typeof J=="object"&&J!==null&&J.type===B&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var kt=J.key;H!==null;){if(H.key===kt){if(kt=J.type,kt===B){if(H.tag===7){a(j,H.sibling),dt=l(H,J.props.children),Ya(dt,J),dt.return=j,j=dt;break t}}else if(H.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===yt&&Or(kt)===H.type){a(j,H.sibling),dt=l(H,J.props),Ya(dt,J),dt.return=j,j=dt;break t}a(j,H);break}else n(j,H);H=H.sibling}J.type===B?(dt=Rr(J.props.children,j.mode,dt,J.key),Ya(dt,J),dt.return=j,j=dt):(dt=Xl(J.type,J.key,J.props,null,j.mode,dt),Ya(dt,J),dt.return=j,j=dt)}return v(j);case R:t:{for(kt=J.key;H!==null;){if(H.key===kt)if(H.tag===4&&H.stateNode.containerInfo===J.containerInfo&&H.stateNode.implementation===J.implementation){a(j,H.sibling),dt=l(H,J.children||[]),dt.return=j,j=dt;break t}else{a(j,H);break}else n(j,H);H=H.sibling}dt=lf(J,j.mode,dt),dt.return=j,j=dt}return v(j);case yt:return J=Or(J),me(j,H,J,dt)}if(Et(J))return zt(j,H,J,dt);if(ut(J)){if(kt=ut(J),typeof kt!="function")throw Error(s(150));return J=kt.call(J),Yt(j,H,J,dt)}if(typeof J.then=="function")return me(j,H,$l(J),dt);if(J.$$typeof===lt)return me(j,H,Zl(j,J),dt);tu(j,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,H!==null&&H.tag===6?(a(j,H.sibling),dt=l(H,J),dt.return=j,j=dt):(a(j,H),dt=of(J,j.mode,dt),dt.return=j,j=dt),v(j)):a(j,H)}return function(j,H,J,dt){try{Po=0;var kt=me(j,H,J,dt);return Ss=null,kt}catch(te){if(te===xs||te===Ql)throw te;var Ce=Qn(29,te,null,j.mode);return Ce.lanes=dt,Ce.return=j,Ce}finally{}}}var zr=Wm(!0),jm=Wm(!1),Wa=!1;function _f(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ja(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(ze&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Gl(t),Um(t,null,a),n}return Vl(t,r,n,a),Gl(t)}function zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,A(t,a)}}function Sf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=v:c=c.next=v,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var yf=!1;function Io(){if(yf){var t=_s;if(t!==null)throw t}}function Bo(t,n,a,r){yf=!1;var l=t.updateQueue;Wa=!1;var c=l.firstBaseUpdate,v=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var O=E,Z=O.next;O.next=null,v===null?c=Z:v.next=Z,v=O;var nt=t.alternate;nt!==null&&(nt=nt.updateQueue,E=nt.lastBaseUpdate,E!==v&&(E===null?nt.firstBaseUpdate=Z:E.next=Z,nt.lastBaseUpdate=O))}if(c!==null){var mt=l.baseState;v=0,nt=Z=O=null,E=c;do{var X=E.lane&-536870913,tt=X!==E.lane;if(tt?(we&X)===X:(r&X)===X){X!==0&&X===Nr&&(yf=!0),nt!==null&&(nt=nt.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var zt=t,Yt=E;X=n;var me=a;switch(Yt.tag){case 1:if(zt=Yt.payload,typeof zt=="function"){mt=zt.call(me,mt,X);break t}mt=zt;break t;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=Yt.payload,X=typeof zt=="function"?zt.call(me,mt,X):zt,X==null)break t;mt=P({},mt,X);break t;case 2:Wa=!0}}X=E.callback,X!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=l.callbacks,tt===null?l.callbacks=[X]:tt.push(X))}else tt={lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},nt===null?(Z=nt=tt,O=mt):nt=nt.next=tt,v|=X;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;tt=E,E=tt.next,tt.next=null,l.lastBaseUpdate=tt,l.shared.pending=null}}while(!0);nt===null&&(O=mt),l.baseState=O,l.firstBaseUpdate=Z,l.lastBaseUpdate=nt,c===null&&(l.shared.lanes=0),nr|=v,t.lanes=v,t.memoizedState=mt}}function Zm(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Km(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Zm(a[t],n)}var Ka=ue(null),eu=ue(0);function Qm(t,n){t=ya,Dt(eu,t),Dt(Ka,n),ya=t|n.baseLanes}function Mf(){Dt(eu,ya),Dt(Ka,Ka.current)}function Ef(){ya=eu.current,oe(Ka),oe(eu)}var Nn=ue(null),Hn=null;function Qa(t){var n=t.alternate;Dt(Ln,Ln.current&1),Dt(Nn,t),Hn===null&&(n===null||Ka.current!==null||n.memoizedState!==null)&&(Hn=t)}function Tf(t){Dt(Ln,Ln.current),Dt(Nn,t),Hn===null&&(Hn=t)}function Jm(t){t.tag===22?(Dt(Ln,Ln.current),Dt(Nn,t),Hn===null&&(Hn=t)):Ja()}function Ja(){Dt(Ln,Ln.current),Dt(Nn,Nn.current)}function li(t){oe(Nn),Hn===t&&(Hn=null),oe(Ln)}var Ln=ue(0);function Fo(t,n){Dt(Nn,Nn.current),Dt(Ln,n)}function bf(t){oe(Ln),oe(Nn),Hn===t&&(Hn=null)}function nu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Wh(a)||jh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var va=0,pe=null,We=null,pn=null,iu=!1,ys=!1,Ir=!1,au=0,Ho=0,Ms=null,FS=0;function on(){throw Error(s(321))}function Af(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!oi(t[a],n[a]))return!1;return!0}function Rf(t,n,a,r,l,c){return va=c,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?Pg:zg,Ir=!1,c=a(r,l),Ir=!1,ys&&(c=tg(n,a,r,l)),$m(t),c}function $m(t){Tt.H=fu;var n=We!==null&&We.next!==null;if(va=0,pn=We=pe=null,iu=!1,Ho=0,Ms=null,n)throw Error(s(300));t===null||mn||(t=t.dependencies,t!==null&&jl(t)&&(mn=!0))}function tg(t,n,a,r){pe=t;var l=0;do{if(ys&&(Ms=null),Ho=0,ys=!1,25<=l)throw Error(s(301));if(l+=1,pn=We=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Tt.H=WS,c=n(a,r)}while(ys);return c}function HS(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?Vo(n):n,t=t.useState()[0],(We!==null?We.memoizedState:null)!==t&&(pe.flags|=1024),n}function wf(){var t=au!==0;return au=0,t}function Cf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Df(t){if(iu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}iu=!1}va=0,pn=We=pe=null,ys=!1,Ho=au=0,Ms=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?pe.memoizedState=pn=t:pn=pn.next=t,pn}function fn(){if(We===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=We.next;var n=pn===null?pe.memoizedState:pn.next;if(n!==null)pn=n,We=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));We=t,t={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},pn===null?pe.memoizedState=pn=t:pn=pn.next=t}return pn}function ru(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var n=Ho;return Ho+=1,Ms===null&&(Ms=[]),t=km(Ms,t,n),n=pe,(pn===null?n.memoizedState:pn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?Pg:zg),t}function su(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===W)return;if(t.$$typeof===lt)return Un(t)}throw Error(s(438,String(t)))}function Uf(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ru(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ge;return n.index++,a}function _a(t,n){return typeof n=="function"?n(t):n}function ou(t){var n=fn();return Nf(n,We,t)}function Nf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var v=l.next;l.next=c.next,c.next=v}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var E=v=null,O=null,Z=n,nt=!1;do{var mt=Z.lane&-536870913;if(mt!==Z.lane?(we&mt)===mt:(va&mt)===mt){var X=Z.revertLane;if(X===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),mt===Nr&&(nt=!0);else if((va&X)===X){Z=Z.next,X===Nr&&(nt=!0);continue}else mt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},O===null?(E=O=mt,v=c):O=O.next=mt,pe.lanes|=X,nr|=X;mt=Z.action,Ir&&a(c,mt),c=Z.hasEagerState?Z.eagerState:a(c,mt)}else X={lane:mt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},O===null?(E=O=X,v=c):O=O.next=X,pe.lanes|=mt,nr|=mt;Z=Z.next}while(Z!==null&&Z!==n);if(O===null?v=c:O.next=E,!oi(c,t.memoizedState)&&(mn=!0,nt&&(a=_s,a!==null)))throw a;t.memoizedState=c,t.baseState=v,t.baseQueue=O,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Lf(t){var n=fn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var v=l=l.next;do c=t(c,v.action),v=v.next;while(v!==l);oi(c,n.memoizedState)||(mn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function eg(t,n,a){var r=pe,l=fn(),c=Se;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!oi((We||l).memoizedState,a);if(v&&(l.memoizedState=a,mn=!0),l=l.queue,zf(ag.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||v||pn!==null&&(pn.memoizedState.tag&1)!==0,Es(t?9:8,{destroy:void 0},ig.bind(null,r,l,a,n),null),t){if(r.flags|=2048,Qe===null)throw Error(s(349));c||(va&127)!==0||ng(r,n,a)}return a}function ng(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=ru(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function ig(t,n,a,r){n.value=a,n.getSnapshot=r,rg(n)&&sg(t)}function ag(t,n,a){return a(function(){rg(n)&&sg(t)})}function rg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!oi(t,a)}catch{return!0}}function sg(t){var n=Ar(t,2);n!==null&&ei(n,t,2)}function Of(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Ir){cn(!0);try{a()}finally{cn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},n}function og(t,n,a,r){return t.baseState=a,Nf(t,We,typeof r=="function"?r:_a)}function VS(t,n,a,r,l){if(cu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){c.listeners.push(v)}};Tt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,lg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function lg(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=Tt.T,v={};v.types=c!==null?c.types:null,Tt.T=v;try{var E=a(l,r),O=Tt.S;O!==null&&O(v,E),ug(t,n,E)}catch(Z){Pf(t,n,Z)}finally{c!==null&&v.types!==null&&(c.types=v.types),Tt.T=c}}else try{c=a(l,r),ug(t,n,c)}catch(Z){Pf(t,n,Z)}}function ug(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){cg(t,n,r)},function(r){return Pf(t,n,r)}):cg(t,n,a)}function cg(t,n,a){n.status="fulfilled",n.value=a,fg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,lg(t,a)))}function Pf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,fg(n),n=n.next;while(n!==r)}t.action=null}function fg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function hg(t,n){return n}function dg(t,n){if(Se){var a=Qe.formState;if(a!==null){t:{var r=pe;if(Se){if(Je){e:{for(var l=Je,c=Ti;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ai(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Je=Ai(l.nextSibling),r=l.data==="F!";break t}}ka(r)}r=!1}r&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hg,lastRenderedState:n},a.queue=r,a=Ng.bind(null,pe,r),r.dispatch=a,r=Of(!1),c=Vf.bind(null,pe,!1,r.queue),r=qn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=VS.bind(null,pe,l,c,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function pg(t){var n=fn();return mg(n,We,t)}function mg(t,n,a){if(n=Nf(t,n,hg)[0],t=ou(_a)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Vo(n)}catch(v){throw v===xs?Ql:v}else r=n;n=fn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,Es(9,{destroy:void 0},GS.bind(null,l,a),null)),[r,c,t]}function GS(t,n){t.action=n}function gg(t){var n=fn(),a=We;if(a!==null)return mg(n,a,t);fn(),n=n.memoizedState,a=fn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Es(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=ru(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function vg(){return fn().memoizedState}function lu(t,n,a,r){var l=qn();pe.flags|=t,l.memoizedState=Es(1|n,{destroy:void 0},a,r===void 0?null:r)}function uu(t,n,a,r){var l=fn();r=r===void 0?null:r;var c=l.memoizedState.inst;We!==null&&r!==null&&Af(r,We.memoizedState.deps)?l.memoizedState=Es(n,c,a,r):(pe.flags|=t,l.memoizedState=Es(1|n,c,a,r))}function _g(t,n){lu(8390656,8,t,n)}function zf(t,n){uu(2048,8,t,n)}function XS(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=ru(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function xg(t){var n=fn().memoizedState;return XS({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Sg(t,n){return uu(4,2,t,n)}function yg(t,n){return uu(4,4,t,n)}function Mg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Eg(t,n,a){a=a!=null?a.concat([t]):null,uu(4,4,Mg.bind(null,n,t),a)}function If(){}function Tg(t,n){var a=fn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Af(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function bg(t,n){var a=fn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Af(n,r[1]))return r[0];if(r=t(),Ir){cn(!0);try{t()}finally{cn(!1)}}return a.memoizedState=[r,n],r}function Bf(t,n,a){return a===void 0||(va&1073741824)!==0&&(we&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=P0(),pe.lanes|=t,nr|=t,a)}function Ag(t,n,a,r){return oi(a,n)?a:Ka.current!==null?(t=Bf(t,a,r),oi(t,n)||(mn=!0),t):(va&106)===0||(va&1073741824)!==0&&(we&261930)===0?(mn=!0,t.memoizedState=a):(t=P0(),pe.lanes|=t,nr|=t,n)}function Rg(t,n,a,r,l){var c=Ct.p;Ct.p=c!==0&&8>c?c:8;var v=Tt.T,E={};E.types=v!==null?v.types:null,Tt.T=E,Vf(t,!1,n,a);try{var O=l(),Z=Tt.S;if(Z!==null&&Z(E,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var nt=BS(O,r);Go(t,n,nt,hi(t))}else Go(t,n,r,hi(t))}catch(mt){Go(t,n,{then:function(){},status:"rejected",reason:mt},hi())}finally{Ct.p=c,v!==null&&E.types!==null&&(v.types=E.types),Tt.T=v}}function kS(){}function Ff(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=wg(t).queue;Rg(t,l,n,jt,a===null?kS:function(){return Cg(t),a(r)})}function wg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:jt,baseState:jt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:jt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Cg(t){var n=wg(t);n.next===null&&(n=t.alternate.memoizedState),Go(t,n.next.queue,{},hi())}function Hf(){return Un(Gs)}function Dg(){return fn().memoizedState}function Ug(){return fn().memoizedState}function qS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=hi();t=ja(a);var r=Za(n,t,a);r!==null&&(ei(r,n,a),zo(r,n,a)),n={cache:pf()},t.payload=n;return}n=n.return}}function YS(t,n,a){var r=hi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},cu(t)?Lg(n,a):(a=rf(t,n,a,r),a!==null&&(ei(a,t,r),Og(a,n,r)))}function Ng(t,n,a){var r=hi();Go(t,n,a,r)}function Go(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(cu(t))Lg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var v=n.lastRenderedState,E=c(v,a);if(l.hasEagerState=!0,l.eagerState=E,oi(E,v))return Vl(t,n,l,0),Qe===null&&Hl(),!1}catch{}finally{}if(a=rf(t,n,l,r),a!==null)return ei(a,t,r),Og(a,n,r),!0}return!1}function Vf(t,n,a,r){if(r={lane:2,revertLane:Uh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},cu(t)){if(n)throw Error(s(479))}else n=rf(t,a,r,2),n!==null&&ei(n,t,2)}function cu(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function Lg(t,n){ys=iu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Og(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,A(t,a)}}var fu={readContext:Un,use:su,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useLayoutEffect:on,useInsertionEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useSyncExternalStore:on,useId:on,useHostTransitionStatus:on,useFormState:on,useActionState:on,useOptimistic:on,useMemoCache:on,useCacheRefresh:on,useEffectEvent:on},Pg={readContext:Un,use:su,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:Un,useEffect:_g,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,lu(4194308,4,Mg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return lu(4194308,4,t,n)},useInsertionEffect:function(t,n){lu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var r=t();if(Ir){cn(!0);try{t()}finally{cn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=qn();if(a!==void 0){var l=a(n);if(Ir){cn(!0);try{a(n)}finally{cn(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=YS.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=Of(t);var n=t.queue,a=Ng.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:If,useDeferredValue:function(t,n){var a=qn();return Bf(a,t,n)},useTransition:function(){var t=Of(!1);return t=Rg.bind(null,pe,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=pe,l=qn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Qe===null)throw Error(s(349));(we&127)!==0||ng(r,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,_g(ag.bind(null,r,c,t),[t]),r.flags|=2048,Es(9,{destroy:void 0},ig.bind(null,r,c,a,n),null),a},useId:function(){var t=qn(),n=Qe.identifierPrefix;if(Se){var a=Zi,r=ji;a=(r&~(1<<32-tn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=au++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=FS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Hf,useFormState:dg,useActionState:dg,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Vf.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Uf,useCacheRefresh:function(){return qn().memoizedState=qS.bind(null,pe)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},zg={readContext:Un,use:su,useCallback:Tg,useContext:Un,useEffect:zf,useImperativeHandle:Eg,useInsertionEffect:Sg,useLayoutEffect:yg,useMemo:bg,useReducer:ou,useRef:vg,useState:function(){return ou(_a)},useDebugValue:If,useDeferredValue:function(t,n){var a=fn();return Ag(a,We.memoizedState,t,n)},useTransition:function(){var t=ou(_a)[0],n=fn().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:eg,useId:Dg,useHostTransitionStatus:Hf,useFormState:pg,useActionState:pg,useOptimistic:function(t,n){var a=fn();return og(a,We,t,n)},useMemoCache:Uf,useCacheRefresh:Ug,useEffectEvent:xg},WS={readContext:Un,use:su,useCallback:Tg,useContext:Un,useEffect:zf,useImperativeHandle:Eg,useInsertionEffect:Sg,useLayoutEffect:yg,useMemo:bg,useReducer:Lf,useRef:vg,useState:function(){return Lf(_a)},useDebugValue:If,useDeferredValue:function(t,n){var a=fn();return We===null?Bf(a,t,n):Ag(a,We.memoizedState,t,n)},useTransition:function(){var t=Lf(_a)[0],n=fn().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:eg,useId:Dg,useHostTransitionStatus:Hf,useFormState:gg,useActionState:gg,useOptimistic:function(t,n){var a=fn();return We!==null?og(a,We,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Uf,useCacheRefresh:Ug,useEffectEvent:xg};function Gf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Xf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=hi(),l=ja(r);l.payload=n,a!=null&&(l.callback=a),n=Za(t,l,r),n!==null&&(ei(n,t,r),zo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=hi(),l=ja(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Za(t,l,r),n!==null&&(ei(n,t,r),zo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=hi(),r=ja(a);r.tag=2,n!=null&&(r.callback=n),n=Za(t,r,a),n!==null&&(ei(n,t,a),zo(n,t,a))}};function Ig(t,n,a,r,l,c,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,v):n.prototype&&n.prototype.isPureReactComponent?!wo(a,r)||!wo(l,c):!0}function Bg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Xf.enqueueReplaceState(n,n.state,null)}function Br(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Fg(t){Fl(t)}function Hg(t){console.error(t)}function Vg(t){Fl(t)}function hu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Gg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function kf(t,n,a){return a=ja(a),a.tag=3,a.payload={element:null},a.callback=function(){hu(t,n)},a}function Xg(t){return t=ja(t),t.tag=3,t}function kg(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Gg(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){Gg(n,a,r),typeof l!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function jS(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Dr(n,a,l,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Hn===null?Lu():a.alternate===null&&ln===0&&(ln=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),wh(t,r,l)),!1;case 22:return a.flags|=65536,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),wh(t,r,l)),!1}throw Error(s(435,a.tag))}return wh(t,r,l),Lu(),!1}if(Se)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==cf&&(t=Error(s(422),{cause:r}),Uo(yi(t,a)))):(r!==cf&&(n=Error(s(423),{cause:r}),Uo(yi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=yi(r,a),l=kf(t.stateNode,r,l),Sf(t,l),ln!==4&&(ln=2)),!1;var c=Error(s(520),{cause:r});if(c=yi(c,a),Ko===null?Ko=[c]:Ko.push(c),ln!==4&&(ln=2),n===null)return!0;r=yi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=kf(a.stateNode,r,t),Sf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ir===null||!ir.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Xg(l),kg(l,t,a,r),Sf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var qf=Error(s(461)),mn=!1;function Sn(t,n,a,r){n.child=t===null?jm(n,null,a,r):zr(n,t.child,a,r)}function qg(t,n,a,r,l){a=a.render;var c=n.ref;if("ref"in r){var v={};for(var E in r)E!=="ref"&&(v[E]=r[E])}else v=r;return Ur(n),r=Rf(t,n,a,v,c,l),E=wf(),t!==null&&!mn?(Cf(t,n,l),xa(t,n,l)):(Se&&E&&ql(n),n.flags|=1,Sn(t,n,r,l),n.child)}function Yg(t,n,a,r,l){if(t===null){var c=a.type;return typeof c=="function"&&!sf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Wg(t,n,c,r,l)):(t=Xl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!$f(t,l)){var v=c.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(v,r)&&t.ref===n.ref)return xa(t,n,l)}return n.flags|=1,t=da(c,r),t.ref=n.ref,t.return=n,n.child=t}function Wg(t,n,a,r,l){if(t!==null){var c=t.memoizedProps;if(wo(c,r)&&t.ref===n.ref)if(mn=!1,n.pendingProps=r=c,$f(t,l))(t.flags&131072)!==0&&(mn=!0);else return n.lanes=t.lanes,xa(t,n,l)}return Yf(t,n,a,r,l)}function jg(t,n,a,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return Zg(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Kl(n,c!==null?c.cachePool:null),c!==null?Qm(n,c):Mf(),Jm(n);else return r=n.lanes=536870912,Zg(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(Kl(n,c.cachePool),Qm(n,c),Ja(),n.memoizedState=null):(t!==null&&Kl(n,null),Mf(),Ja());return Sn(t,n,l,a),n.child}function Xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Zg(t,n,a,r,l){var c=gf();return c=c===null?null:{parent:dn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Kl(n,null),Mf(),Jm(n),t!==null&&Dr(t,n,r,!0),n.childLanes=l,null}function du(t,n){return n=pu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Kg(t,n,a){return zr(n,t.child,null,a),t=du(n,n.pendingProps),t.flags|=2,li(n),n.memoizedState=null,t}function ZS(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=du(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Xo(null,t);if(Tf(n),(t=Je)?(t=Mv(t,Ti),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:ji,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=Lm(t),a.return=n,n.child=a,bn=n,Je=null)):t=null,t===null)throw ka(n);return n.lanes=536870912,null}return du(n,r)}var c=t.memoizedState;if(c!==null){var v=c.dehydrated;if(Tf(n),l)if(n.flags&256)n.flags&=-257,n=Kg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(mn||Dr(t,n,a,!1),l=(a&t.childLanes)!==0,mn||l){if(Ka.current===null){if(r=Qe,r!==null&&(v=K(r,a),v!==0&&v!==c.retryLane))throw c.retryLane=v,Ar(t,v),ei(r,t,v),qf;Lu()}n=Kg(t,n,a)}else t=c.treeContext,Je=Ai(v.nextSibling),bn=n,Se=!0,Xa=null,Ti=!1,t!==null&&zm(n,t),n=du(n,r),n.flags|=134221824;return n}return t=da(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ts(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Yf(t,n,a,r,l){return Ur(n),a=Rf(t,n,a,r,void 0,l),r=wf(),t!==null&&!mn?(Cf(t,n,l),xa(t,n,l)):(Se&&r&&ql(n),n.flags|=1,Sn(t,n,a,l),n.child)}function Qg(t,n,a,r,l,c){return Ur(n),n.updateQueue=null,a=tg(n,r,a,l),$m(t),r=wf(),t!==null&&!mn?(Cf(t,n,c),xa(t,n,c)):(Se&&r&&ql(n),n.flags|=1,Sn(t,n,a,c),n.child)}function Jg(t,n,a,r,l){if(Ur(n),n.stateNode===null){var c=ps,v=a.contextType;typeof v=="object"&&v!==null&&(c=Un(v)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Xf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},_f(n),v=a.contextType,c.context=typeof v=="object"&&v!==null?Un(v):ps,c.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Gf(n,a,v,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(v=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),v!==c.state&&Xf.enqueueReplaceState(c,c.state,null),Bo(n,r,c,l),Io(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,O=Br(a,E);c.props=O;var Z=c.context,nt=a.contextType;v=ps,typeof nt=="object"&&nt!==null&&(v=Un(nt));var mt=a.getDerivedStateFromProps;nt=typeof mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,nt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||Z!==v)&&Bg(n,c,r,v),Wa=!1;var X=n.memoizedState;c.state=X,Bo(n,r,c,l),Io(),Z=n.memoizedState,E||X!==Z||Wa?(typeof mt=="function"&&(Gf(n,a,mt,r),Z=n.memoizedState),(O=Wa||Ig(n,a,O,r,X,Z,v))?(nt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),c.props=r,c.state=Z,c.context=v,r=O):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,xf(t,n),v=n.memoizedProps,nt=Br(a,v),c.props=nt,mt=n.pendingProps,X=c.context,Z=a.contextType,O=ps,typeof Z=="object"&&Z!==null&&(O=Un(Z)),E=a.getDerivedStateFromProps,(Z=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(v!==mt||X!==O)&&Bg(n,c,r,O),Wa=!1,X=n.memoizedState,c.state=X,Bo(n,r,c,l),Io();var tt=n.memoizedState;v!==mt||X!==tt||Wa||t!==null&&t.dependencies!==null&&jl(t.dependencies)?(typeof E=="function"&&(Gf(n,a,E,r),tt=n.memoizedState),(nt=Wa||Ig(n,a,nt,r,X,tt,O)||t!==null&&t.dependencies!==null&&jl(t.dependencies))?(Z||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,tt,O),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,tt,O)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=tt),c.props=r,c.state=tt,c.context=O,r=nt):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Ts(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=zr(n,t.child,null,l),n.child=zr(n,null,a,l)):Sn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=xa(t,n,l),t}function $g(t,n,a,r){return wr(),n.flags|=256,Sn(t,n,a,r),n.child}var Wf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function jf(t){return{baseLanes:t,cachePool:Gm()}}function Zf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=fi),t}function t0(t,n,a){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,v;if((v=c)||(v=t!==null&&t.memoizedState===null?!1:(Ln.current&2)!==0),v&&(l=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(l?Qa(n):Ja(),(t=Je)?(t=Mv(t,Ti),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:ji,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=Lm(t),a.return=n,n.child=a,bn=n,Je=null)):t=null,t===null)throw ka(n);return jh(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ja(),l=n.mode,c=pu({mode:"hidden",children:c},l),r=Rr(r,l,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=jf(a),r.childLanes=Zf(t,v,a),n.memoizedState=Wf,Xo(null,r)):(Qa(n),Kf(n,c))}var E=t.memoizedState;if(E!==null){var O=E.dehydrated;if(O!==null)return KS(t,n,c,v,r,O,E,a)}return l?(Ja(),l=r.fallback,c=n.mode,E=t.child,O=E.sibling,r=da(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,O!==null?l=da(O,l):(l=Rr(l,c,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Xo(null,r),r=n.child,l=t.child.memoizedState,l===null?l=jf(a):(c=l.cachePool,c!==null?(E=dn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Gm(),l={baseLanes:l.baseLanes|a,cachePool:c}),r.memoizedState=l,r.childLanes=Zf(t,v,a),n.memoizedState=Wf,Xo(t.child,r)):(Qa(n),a=t.child,t=a.sibling,a=da(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function Kf(t,n){return n=pu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function pu(t,n){return t=Qn(22,t,null,n),t.lanes=0,t}function mu(t,n,a){return zr(n,t.child,null,a),t=Kf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function KS(t,n,a,r,l,c,v,E){if(a)return n.flags&256?(Qa(n),n.flags&=-257,mu(t,n,E)):n.memoizedState!==null?(Ja(),n.child=t.child,n.flags|=128,null):(Ja(),c=l.fallback,v=n.mode,l=pu({mode:"visible",children:l.children},v),c=Rr(c,v,E,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,zr(n,t.child,null,E),l=n.child,l.memoizedState=jf(E),l.childLanes=Zf(t,r,E),n.memoizedState=Wf,Xo(null,l));if(Qa(n),jh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var O=r.dgst;return r=O,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Uo({value:l,source:null,stack:null})),mu(t,n,E)}if(mn||Dr(t,n,E,!1),r=(E&t.childLanes)!==0,mn||r){if(Ka.current!==null)return mu(t,n,E);if(r=Qe,r!==null&&(l=K(r,E),l!==0&&l!==v.retryLane))throw v.retryLane=l,Ar(t,l),ei(r,t,l),qf;return Wh(c)||Lu(),mu(t,n,E)}return Wh(c)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Je=Ai(c.nextSibling),bn=n,Se=!0,Xa=null,Ti=!1,t!==null&&zm(n,t),n=Kf(n,l.children),n.flags|=134221824,n)}function e0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Wl(t.return,n,a)}function n0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&nu(a)===null&&(n=t),t=t.sibling}return n}function gu(t,n,a,r,l,c){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:c}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=l,v.treeForkCount=c)}function Qf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Jf(t,n,a){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var v=Ln.current;if(n.flags&128)return Fo(n,v),null;var E=(v&2)!==0;if(E?(v=v&1|2,n.flags|=128):v&=1,Fo(n,v),l==="backwards"&&t!==null?(Qf(t),Sn(t,n,r,a),Qf(t)):Sn(t,n,r,a),r=Se?Do:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&e0(t,a,n);else if(t.tag===19)e0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=n0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Qf(n)),gu(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&nu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}gu(n,!0,a,null,c,r);break;case"together":gu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=n0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),gu(n,!1,l,a,c,r)}return n.child}function i0(t,n,a){var r=n.pendingProps;return qa(n,n.type,r.value),Sn(t,n,r.children,a),n.child}function xa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),nr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Dr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=da(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=da(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function $f(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&jl(t)))}function QS(t,n,a){switch(n.tag){case 3:N(n,n.stateNode.containerInfo),qa(n,dn,t.memoizedState.cache),wr();break;case 27:case 5:et(n);break;case 4:N(n,n.stateNode.containerInfo);break;case 10:qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Tf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Qa(n),n.flags|=128,null;r=Dr(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?t0(t,n,a):(Qa(n),t=xa(t,n,a),t!==null?t.sibling:null)}Qa(n);break;case 19:if(n.flags&128)return Jf(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Dr(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return Jf(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Fo(n,Ln.current),r)break;return null;case 22:return n.lanes=0,jg(t,n,a,n.pendingProps);case 24:qa(n,dn,t.memoizedState.cache)}return xa(t,n,a)}function a0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)mn=!0;else{if(!$f(t,a)&&(n.flags&128)===0)return mn=!1,QS(t,n,a);mn=(t.flags&131072)!==0}else mn=!1,Se&&(n.flags&1048576)!==0&&Pm(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Or(n.elementType),n.type=t,typeof t=="function")sf(t)?(r=Br(t,r),n.tag=1,n=Jg(null,n,t,r,a)):(n.tag=0,n=Yf(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===q){n.tag=11,n=qg(null,n,t,r,a);break t}else if(l===_t){n.tag=14,n=Yg(null,n,t,r,a);break t}else if(l===lt){n.tag=10,n.type=t,n=i0(null,n,a);break t}}throw n=St(t)||t,Error(s(306,n,""))}}return n;case 0:return Yf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=Br(r,n.pendingProps),Jg(t,n,r,l,a);case 3:t:{if(N(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,xf(t,n),Bo(n,r,null,a);var v=n.memoizedState;if(r=v.cache,qa(n,dn,r),r!==c.cache&&df(n,[dn],a,!0),Io(),r=v.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=$g(t,n,r,a);break t}else if(r!==l){l=yi(Error(s(424)),n),Uo(l),n=$g(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Je=Ai(t.firstChild),bn=n,Se=!0,Xa=null,Ti=!0,a=jm(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(wr(),r===l){n=xa(t,n,a);break t}Sn(t,n,r,a)}n=n.child}return n;case 26:return Ts(t,n),t===null?(a=Cv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=lv(n.type,n.pendingProps,ie.current,n)):n.memoizedState=Cv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&Se&&(r=n.stateNode=bv(n.type,n.pendingProps,ie.current),bn=n,Ti=!0,l=Je,sr(n.type)?(Zh=l,Je=Ai(r.firstChild)):Je=l),Sn(t,n,n.pendingProps.children,a),Ts(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((l=r=Je)&&(r=qy(r,n.type,n.pendingProps,Ti),r!==null?(n.stateNode=r,bn=n,Je=Ai(r.firstChild),Ti=!1,l=!0):l=!1),l||ka(n)),et(n),l=n.type,c=n.pendingProps,v=t!==null?t.memoizedProps:null,r=c.children,Hh(l,c)?r=null:v!==null&&Hh(l,v)&&(n.flags|=32),n.memoizedState!==null&&(l=Rf(t,n,HS,null,null,a),Gs._currentValue=l),Ts(t,n),Sn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=Je)&&(a=Yy(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,bn=n,Je=null,t=!0):t=!1),t||ka(n)),null;case 13:return t0(t,n,a);case 4:return N(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=zr(n,null,r,a):Sn(t,n,r,a),n.child;case 11:return qg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Ts(t,n),Sn(t,n,r,a),n.child;case 8:return Sn(t,n,n.pendingProps.children,a),n.child;case 12:return Sn(t,n,n.pendingProps.children,a),n.child;case 10:return i0(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,Ur(n),l=Un(l),r=r(l),n.flags|=1,Sn(t,n,r,a),n.child;case 14:return Yg(t,n,n.type,n.pendingProps,a);case 15:return Wg(t,n,n.type,n.pendingProps,a);case 19:return Jf(t,n,a);case 31:return ZS(t,n,a);case 22:return jg(t,n,a,n.pendingProps);case 24:return Ur(n),r=Un(dn),t===null?(l=gf(),l===null&&(l=Qe,c=pf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:r,cache:l},_f(n),qa(n,dn,l)):((t.lanes&a)!==0&&(xf(t,n),Bo(n,null,null,a),Io()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),qa(n,dn,r)):(r=c.cache,qa(n,dn,r),r!==l.cache&&df(n,[dn],a,!0))),Sn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Ts(t,n),Sn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Sa(t){t.flags|=4}function th(t,n,a,r,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Lv(n,r):Lv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(F0())t.flags|=8192;else throw Pr=Jl,vf}else t.flags&=-16777217}function r0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Ov(n))if(F0())t.flags|=8192;else throw Pr=Jl,vf}function vu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?oa():536870912,t.lanes|=n,Cs|=n)}function ko(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function JS(t,n,a){var r=n.pendingProps;switch(uf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ga(dn),T(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(vs(n)?Sa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ff())),$e(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Sa(n),c!==null?($e(n),r0(n,c)):($e(n),th(n,l,null,r,a))):c?c!==t.memoizedState?(Sa(n),$e(n),r0(n,c)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Sa(n),$e(n),th(n,l,t,r,a)),null;case 27:if(pt(n),a=ie.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Sa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return $e(n),n.subtreeFlags&=-33554433,null}t=fe.current,vs(n)?Im(n):(t=bv(l,r,a),n.stateNode=t,Sa(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Sa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return $e(n),n.subtreeFlags&=-33554433,null}if(c=fe.current,vs(n))Im(n);else{var v=el(ie.current);switch(c){case 1:c=v.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=v.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=v.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=v.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=v.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?v.createElement(l,{is:r.is}):v.createElement(l)}}c[Nt]=n,c[Pt]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)c.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=c;t:switch(Pn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Sa(n)}}return $e(n),n.subtreeFlags&=-33554433,th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Sa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=ie.current,vs(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=bn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||av(t.nodeValue,a)),t||ka(n,!0)}else t=el(t).createTextNode(r),t[Nt]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=vs(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Nt]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(li(n),n):(li(n),null);if((n.flags&128)!==0)throw Error(s(558))}return $e(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=vs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Nt]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),l=!1}else l=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(li(n),n):(li(n),null)}return li(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),vu(n,n.updateQueue),$e(n),null);case 4:return T(),t===null&&Ph(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return ga(n.type),$e(n),null;case 19:if(bf(n),r=n.memoizedState,r===null)return $e(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)ko(r,!1);else{if(ln!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=nu(t),c!==null){for(n.flags|=128,ko(r,!1),t=c.updateQueue,n.updateQueue=t,vu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Nm(a,t),a=a.sibling;return Fo(n,Ln.current&1|2),Se&&pa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&F()>Cu&&(n.flags|=128,l=!0,ko(r,!1),n.lanes=4194304)}else{if(!l)if(t=nu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,vu(n,t),ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Se)return $e(n),null}else 2*F()-r.renderingStartTime>Cu&&a!==536870912&&(n.flags|=128,l=!0,ko(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=F(),t.sibling=null,c=Ln.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Fo(n,c):(a=c,Dt(Nn,n),Dt(Ln,a),Hn===null&&(Hn=n)),Se&&pa(n,r.treeForkCount),t}return $e(n),null;case 22:case 23:return li(n),Ef(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&vu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&oe(Lr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ga(dn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(s(156,n.tag))}function $S(t,n){switch(uf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ga(dn),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(li(n),n.alternate===null)throw Error(s(340));wr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(li(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));wr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return bf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return ga(n.type),null;case 22:case 23:return li(n),Ef(),t!==null&&oe(Lr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ga(dn),null;case 25:return null;default:return null}}function s0(t,n){switch(uf(n),n.tag){case 3:ga(dn),T();break;case 26:case 27:case 5:pt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&li(n);break;case 13:li(n);break;case 19:bf(n);break;case 10:ga(n.type);break;case 22:case 23:li(n),Ef(),t!==null&&oe(Lr);break;case 24:ga(dn)}}function qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var c=a.create,v=a.inst;r=c(),v.destroy=r}a=a.next}while(a!==l)}}catch(E){Xe(n,n.return,E)}}function $a(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var v=r.inst,E=v.destroy;if(E!==void 0){v.destroy=void 0,l=n;var O=a,Z=E;try{Z()}catch(nt){Xe(l,O,nt)}}}r=r.next}while(r!==c)}}catch(nt){Xe(n,n.return,nt)}}function o0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Km(n,a)}catch(r){Xe(t,t.return,r)}}}function l0(t,n,a){a.props=Br(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Xe(t,n,r)}}function Ki(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=fa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=mv(c)),r=l.ref;break;case 7:if(t.stateNode===null){var v=new di(t);g(t.child,!1,Xy,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){Xe(t,n,E)}}function On(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){Xe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Xe(t,n,l)}else a.current=null}function _u(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)yv(t.stateNode,n[a])}function u0(t){for(var n=t.return;n!==null&&(nh(n)&&yv(t.stateNode,n.stateNode),!eh(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(nh(n)&&ky(t.stateNode,n.stateNode),!eh(n));)n=n.return}function eh(t){return t.tag===5||t.tag===3||t.tag===27}function nh(t){return t&&t.tag===7&&t.stateNode!==null}function ih(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){Xe(t,t.return,l)}}function ah(t,n,a){try{var r=t.stateNode;by(r,t.type,a,n),r[Pt]=n}catch(l){Xe(t,t.return,l)}}function c0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&sr(t.type)||t.tag===4}function rh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||c0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&sr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sh(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Wi)),_u(t,r),Oe=!0;else if(l!==4&&(l===27&&(_u(t,r),r=null,sr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(sh(t,n,a,r),t=t.sibling;t!==null;)sh(t,n,a,r),t=t.sibling}function xu(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),_u(t,r),Oe=!0;else if(l!==4&&(l===27&&(_u(t,r),r=null,sr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(xu(t,n,a,r),t=t.sibling;t!==null;)xu(t,n,a,r),t=t.sibling}function f0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Pn(n,r,a),n[Nt]=t,n[Pt]=a}catch(c){Xe(t,t.return,c)}}var Su=!1,ui=null;function h0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Su=!0)}var Qi=null;function d0(){var t=Qi;return Qi=null,t}var Jn=0;function bs(t,n,a,r,l){return Jn=0,p0(t.child,n,a,r,l)}function p0(t,n,a,r,l){for(var c=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var E=Xh(v);r.push(E),E.view&&(c=!0)}else c||Xh(v).view&&(c=!0);Su=!0,dv(v,Jn===0?n:n+"_"+Jn,a),Jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||p0(t.child,n,a,r,l)&&(c=!0));t=t.sibling}return c}function Ji(t,n){for(;t!==null;)t.tag===5?pv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Ji(t.child,n)),t=t.sibling}function yu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(yu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ha(n.default,n.share),n!=="none"&&(bs(t,a,n,null,!1)||Ji(t.child,!1))}t=t.sibling}}function oh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=fa(r,a),c=ha(r.default,a.paired?r.share:r.enter);c!=="none"?bs(t,l,c,null,!1)?(yu(t),a.paired||n||Ls(t,r.onEnter)):Ji(t.child,!1):yu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)oh(t,n),t=t.sibling;else yu(t)}function lh(t){if(ui!==null&&ui.size!==0){var n=ui;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=ha(a.default,a.share);if(c!=="none"&&(bs(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Ls(t,a.onShare)):Ji(t.child,!1)),n.delete(r),n.size===0)break}}}lh(t)}t=t.sibling}}}function uh(t){if(t.tag===30){var n=t.memoizedProps,a=fa(n,t.stateNode),r=ui!==null?ui.get(a):void 0,l=ha(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(bs(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ui.delete(a),Ls(t,n.onShare)):Ls(t,n.onExit):Ji(t.child,!1)),ui!==null&&lh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)uh(t),t=t.sibling;else ui!==null&&lh(t)}function m0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=fa(n,t.stateNode);n=ha(n.default,n.update),t.flags&=-5,n!=="none"&&bs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&m0(t);t=t.sibling}}function ch(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Ji(t.child,!1))}ch(t)}t=t.sibling}}function Mu(t){if(t.tag===30)t.stateNode.paired=null,Ji(t.child,!1),ch(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mu(t),t=t.sibling;else ch(t)}function g0(t){for(t=t.child;t!==null;)t.tag===30?Ji(t.child,!1):(t.subtreeFlags&33554432)!==0&&g0(t),t=t.sibling}function fh(t,n,a,r,l,c,v){for(var E=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(c!==null&&Jn<c.length){var Z=c[Jn],nt=Xh(O);(Z.view||nt.view)&&(E=!0);var mt;if(mt=(t.flags&4)===0)if(nt.clip)mt=!0;else{mt=Z.rect;var X=nt.rect;mt=mt.y!==X.y||mt.x!==X.x||mt.height!==X.height||mt.width!==X.width}mt&&(t.flags|=4),nt.abs?nt=!Z.abs:(Z=Z.rect,nt=nt.rect,nt=Z.height!==nt.height||Z.width!==nt.width),nt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&dv(O,Jn===0?a:a+"_"+Jn,l),E&&(t.flags&4)!==0||(Qi===null&&(Qi=[]),Qi.push(O,Jn===0?r:r+"_"+Jn,n.memoizedProps)),Jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:fh(t,n.child,a,r,l,c,v)&&(E=!0));n=n.sibling}return E}function v0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=fa(a,r),c=ha(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Jn=0,l=fh(r,E,l,l,c,v,!1),(t.flags&4)!==0&&l&&Ls(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&v0(t);t=t.sibling}}var An=!1,Fe=!1,$i=!1,hh=!1,_0=typeof WeakSet=="function"?WeakSet:Set,Rn=null,ta=!1,Wo=!1,Eu=!1,dh=!1;function ty(t,n,a){if(t=t.containerInfo,Bh=Xs,t=Mm(t),Jc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,v=l.focusNode;l=l.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var E=0,O=-1,Z=-1,nt=0,mt=0,X=t,tt=null;e:for(;;){for(var zt;X!==r||c!==0&&X.nodeType!==3||(O=E+c),X!==v||l!==0&&X.nodeType!==3||(Z=E+l),X.nodeType===3&&(E+=X.nodeValue.length),(zt=X.firstChild)!==null;)tt=X,X=zt;for(;;){if(X===t)break e;if(tt===r&&++nt===c&&(O=E),tt===v&&++mt===l&&(Z=E),(zt=X.nextSibling)!==null)break;X=tt,tt=X.parentNode}X=zt}r=O===-1||Z===-1?null:{start:O,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Fh={focusedElem:t,selectionRange:r},Xs=!1,a=(a&335544064)===a,Rn=n,n=a?9270:1024;Rn!==null;){if(t=Rn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&uh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&h0(t),Tu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&uh(r),Tu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&h0(t),Tu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Rn=r):(a&&m0(t),Tu(a))}}ui=null}function Tu(t){for(;Rn!==null;){var n=Rn,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var v=Br(n.type,l);a=c.getSnapshotBeforeUpdate(v,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){Xe(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Yh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Yh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=fa(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=ha(l.default,l.update),l!=="none"&&bs(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Rn=r;break}Rn=n.return}}function x0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ea(t,a),r&4&&qo(5,a);break;case 1:if(ea(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Xe(a,a.return,v)}else{var l=Br(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Xe(a,a.return,v)}}r&64&&o0(a),r&512&&Ki(a,a.return);break;case 3:if(ea(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Km(t,n)}catch(v){Xe(a,a.return,v)}}break;case 27:n===null&&r&4&&f0(a);case 26:case 5:ea(t,a),n===null&&r&4&&ih(a),r&512&&Ki(a,a.return);break;case 12:ea(t,a);break;case 31:ea(t,a),r&4&&E0(t,a);break;case 13:ea(t,a),r&4&&T0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=hy.bind(null,a),Wy(t,a))));break;case 22:if(r=a.memoizedState!==null||An,!r){var c=n!==null&&n.memoizedState!==null||Fe;n=An,l=Fe,An=r,(Fe=c)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Oi(t,a,r)):ea(t,a),An=n,Fe=l}break;case 30:ea(t,a),r&512&&Ki(a,a.return);break;case 7:r&512&&Ki(a,a.return);default:ea(t,a)}}function ph(t,n){for(t=t.child;t!==null;)S0(t,n),t=t.sibling}function S0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,v=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(O){Xe(t,t.return,O)}mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Oe=!0}catch(O){Xe(t,t.return,O)}break;case 18:try{var E=t.stateNode;n?hv(E,!0):hv(t.stateNode,!1)}catch(O){Xe(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&ph(t,n);break;default:ph(t,n)}}function mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:S0(a,r);break t;case 22:a.memoizedState===null&&mh(a,r);break t;default:mh(a,r)}}t=t.sibling}}function y0(t){var n=t.alternate;n!==null&&(t.alternate=null,y0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Te(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var rn=null,$n=!1;function Ni(t,n,a){for(a=a.child;a!==null;)M0(t,n,a),a=a.sibling}function M0(t,n,a){if(He&&typeof He.onCommitFiberUnmount=="function")try{He.onCommitFiberUnmount(de,a)}catch{}switch(a.tag){case 26:Fe||On(a,n),Ni(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||On(a,n),Yo(a);var r=rn,l=$n;sr(a.type)&&(rn=a.stateNode,$n=!1),Ni(t,n,a),Av(a.stateNode,a.type,a.memoizedProps),rn=r,$n=l;break;case 5:Fe||On(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),r=rn,l=$n,rn=null,Ni(t,n,a),rn=r,$n=l,rn!==null)if($n)try{(rn.nodeType===9?rn.body:rn.nodeName==="HTML"?rn.ownerDocument.body:rn).removeChild(a.stateNode),Oe=!0}catch(c){Xe(a,n,c)}else try{rn.removeChild(a.stateNode),Oe=!0}catch(c){Xe(a,n,c)}break;case 18:rn!==null&&($n?(t=rn,fv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),ks(t)):fv(rn,a.stateNode));break;case 4:r=rn,l=$n,rn=a.stateNode.containerInfo,$n=!0,Ni(t,n,a),rn=r,$n=l;break;case 0:case 11:case 14:case 15:$a(2,a,n),Fe||$a(4,a,n),Ni(t,n,a);break;case 1:Fe||(On(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&l0(a,n,r)),Ni(t,n,a);break;case 21:Ni(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Ni(t,n,a),Fe=r;break;case 30:On(a,n),Ni(t,n,a);break;case 7:Fe||On(a,n),Ni(t,n,a);break;default:Ni(t,n,a)}}function E0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ks(t)}catch(a){Xe(n,n.return,a)}}}function T0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ks(t)}catch(a){Xe(n,n.return,a)}}function ey(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new _0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new _0),n;default:throw Error(s(435,t.tag))}}function bu(t,n){var a=ey(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=dy.bind(null,t,r);r.then(l,l)}})}function Yn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],v=t,E=n,O=E;t:for(;O!==null;){switch(O.tag){case 27:if(sr(O.type)){rn=O.stateNode,$n=!1;break t}break;case 5:rn=O.stateNode,$n=!1;break t;case 3:case 4:rn=O.stateNode.containerInfo,$n=!0;break t}O=O.return}if(rn===null)throw Error(s(160));M0(v,E,c),rn=null,$n=!1,v=c.alternate,v!==null&&(v.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)b0(n,t,a),n=n.sibling}var Li=null;function b0(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var v=r[c];v.ref.impl=v.nextImpl}Yn(n,t,a),Wn(t),l&4&&($a(3,t,t.return),qo(3,t),$a(5,t,t.return));break;case 1:Yn(n,t,a),Wn(t),l&512&&(Fe||r===null||On(r,r.return)),l&64&&An&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Li,Yn(n,t,a),Wn(t),l&512&&(Fe||r===null||On(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(An)t.stateNode=lv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ve]||r[Nt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Pn(r,n,a),r[Nt]=t,en(r),n=r;break t;case"link":if(c=Nv("link","href",l).get(n+(a.href||""))){for(v=0;v<c.length;v++)if(r=c[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(v,1);break e}}r=l.createElement(n),Pn(r,n,a),l.head.appendChild(r);break;case"meta":if(c=Nv("meta","content",l).get(n+(a.content||""))){for(v=0;v<c.length;v++)if(r=c[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(v,1);break e}}r=l.createElement(n),Pn(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Nt]=t,en(r),n=r}t.stateNode=n}else An||$h(c,t.type,t.stateNode);else t.stateNode=Uv(c,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):l.count--,a===null?An||$h(c,t.type,t.stateNode):Uv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ah(t,t.memoizedProps,r.memoizedProps);break;case 27:Yn(n,t,a),Wn(t),l&512&&(Fe||r===null||On(r,r.return)),r!==null&&l&4&&ah(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=$i,$i=!1,Yn(n,t,a),$i=c,Wn(t),l&512&&(Fe||r===null||On(r,r.return)),t.flags&32){n=t.stateNode;try{os(n,""),Oe=!0}catch(nt){Xe(t,t.return,nt)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,ah(t,n,r!==null?r.memoizedProps:n)),l&1024&&(hh=!0);break;case 6:if(Yn(n,t,a),Wn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Oe=!0}catch(nt){Xe(t,t.return,nt)}}break;case 3:if(Oe=!1,Hu=null,c=Li,Li=nl(n.containerInfo),Yn(n,t,a),Li=c,Wn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{ks(n.containerInfo)}catch(nt){Xe(t,t.return,nt)}hh&&(hh=!1,A0(t)),Oe=!1;break;case 4:l=$i,$i=An,r=Yp(),c=Li,Li=nl(t.stateNode.containerInfo),Yn(n,t,a),Wn(t),Li=c,Oe&&Wo&&(Eu=!0),Oe=r,$i=l;break;case 12:Yn(n,t,a),Wn(t);break;case 31:Yn(n,t,a),Wn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 13:Yn(n,t,a),Wn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(wu=F()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 22:c=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var E=An,O=Fe,Z=$i;An=E||c,$i=Z||c,Fe=O||v,Yn(n,t,a),Fe=O,$i=Z,An=E,Wn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||v||An||Fe||(n=v||Fe,a=An,r=Fe,An=c||An,Fe=n,tr(t,2),An=a,Fe=r),!c&&$i||ph(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bu(t,a))));break;case 19:Yn(n,t,a),Wn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 30:l&512&&(Fe||r===null||On(r,r.return)),l=Yp(),c=Wo,v=(a&335544064)===a,E=t.memoizedProps,Wo=v&&ha(E.default,E.update)!=="none",Yn(n,t,a),Wn(t),v&&r!==null&&Oe&&(t.flags|=4),Wo=c,Oe=l;break;case 21:break;case 7:l&512&&(Fe||r===null||On(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Yn(n,t,a),Wn(t)}}function Wn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(c0(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(nh(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(eh(l))break;l=l.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,O=rh(t);xu(t,O,E,v);break;case 5:var Z=a.stateNode;a.flags&32&&(os(Z,""),a.flags&=-33);var nt=rh(t);xu(t,nt,Z,v);break;case 3:case 4:var mt=a.stateNode.containerInfo,X=rh(t);sh(t,X,mt,v);break;default:throw Error(s(161))}}catch(tt){Xe(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function A0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;A0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Xs=!0,n.reset(),Xs=!1),t=t.sibling}}function As(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)R0(n,t),n=n.sibling;else v0(n)}function R0(t,n){var a=t.alternate;if(a===null)oh(t,!1);else switch(t.tag){case 3:if(dh=ta=!1,d0(),As(n,t),!ta&&!Eu){if(t=Qi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];pv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),dh=!0}Qi=null;break;case 5:As(n,t);break;case 4:r=ta,ta=!1,As(n,t),ta&&(Eu=!0),ta=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?oh(t,!1):As(n,t));break;case 30:r=ta,l=d0(),ta=!1,As(n,t),ta&&(t.flags|=4);var c=t.memoizedProps,v=t.stateNode;n=fa(c,v),v=fa(a.memoizedProps,v);var E=ha(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Jn=0,n=fh(t,a,n,v,E,c,!0),Jn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ls(t,t.memoizedProps.onUpdate),Qi=l):l!==null&&(l.push.apply(l,Qi),Qi=l),ta=(t.flags&32)!==0?!0:r;break;default:As(n,t)}}function ea(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)x0(t,n.alternate,n),n=n.sibling}function tr(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:$a(4,a,a.return),tr(a,r);break;case 1:On(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&l0(a,a.return,l),tr(a,r);break;case 27:(r&2)!==0&&Av(a.stateNode,a.type,a.memoizedProps);case 5:On(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),tr(a,r);break;case 6:Yo(a);break;case 26:On(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Fe||l.parentNode.removeChild(l),tr(a,r);break;case 22:a.memoizedState===null&&tr(a,r);break;case 30:On(a,a.return),tr(a,r);break;case 7:On(a,a.return);default:tr(a,r)}t=t.sibling}}function Oi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,v=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Oi(l,c,a),qo(4,c);break;case 1:if(Oi(l,c,a),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(nt){Xe(r,r.return,nt)}if(r=c,l=r.updateQueue,l!==null){var O=r.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)Zm(Z[l],O)}catch(nt){Xe(r,r.return,nt)}}E&&v&64&&o0(c),Ki(c,c.return);break;case 27:(a&2)!==0&&f0(c);case 5:c.tag!==5&&c.tag!==27||u0(c),Oi(l,c,a),E&&r===null&&v&4&&ih(c),Ki(c,c.return);break;case 6:u0(c);break;case 26:O=c.stateNode,c.memoizedState!==null||O===null||An||$h(nl(O.ownerDocument),c.type,O),Oi(l,c,a),E&&r===null&&v&4&&ih(c),Ki(c,c.return);break;case 12:Oi(l,c,a);break;case 31:Oi(l,c,a),E&&v&4&&E0(l,c);break;case 13:Oi(l,c,a),E&&v&4&&T0(l,c);break;case 22:c.memoizedState===null&&Oi(l,c,a),Ki(c,c.return);break;case 30:Oi(l,c,a),Ki(c,c.return);break;case 7:Ki(c,c.return);default:Oi(l,c,a)}n=n.sibling}}function gh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&No(a))}function vh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&No(t))}function bi(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)w0(t,n,a,r),n=n.sibling;else l&&g0(n)}function w0(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Mu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:bi(t,n,a,r),c&2048&&qo(9,n);break;case 1:bi(t,n,a,r);break;case 3:bi(t,n,a,r),l&&dh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&No(c)));break;case 12:if(c&2048){bi(t,n,a,r),c=n.stateNode;try{var v=n.memoizedProps,E=v.id,O=v.onPostCommit;typeof O=="function"&&O(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Z){Xe(n,n.return,Z)}}else bi(t,n,a,r);break;case 31:bi(t,n,a,r);break;case 13:bi(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Mu(E),v._visibility&2?bi(t,n,a,r):jo(t,n)):(l&&E!==null&&E.memoizedState!==null&&Mu(n),v._visibility&2?bi(t,n,a,r):(v._visibility|=2,Rs(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&gh(E,n);break;case 24:bi(t,n,a,r),c&2048&&vh(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Ji(c.child,!0),Ji(n.child,!0))),bi(t,n,a,r);break;default:bi(t,n,a,r)}}function Rs(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,v=n,E=a,O=r,Z=v.flags;switch(v.tag){case 0:case 11:case 15:Rs(c,v,E,O,l),qo(8,v);break;case 23:break;case 22:var nt=v.stateNode;v.memoizedState!==null?nt._visibility&2?Rs(c,v,E,O,l):jo(c,v):(nt._visibility|=2,Rs(c,v,E,O,l)),l&&Z&2048&&gh(v.alternate,v);break;case 24:Rs(c,v,E,O,l),l&&Z&2048&&vh(v.alternate,v);break;default:Rs(c,v,E,O,l)}n=n.sibling}}function jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:jo(a,r),l&2048&&gh(r.alternate,r);break;case 24:jo(a,r),l&2048&&vh(r.alternate,r);break;default:jo(a,r)}n=n.sibling}}var Fr=8192;function Hr(t,n,a){if(t.subtreeFlags&Fr)for(t=t.child;t!==null;)C0(t,n,a),t=t.sibling}function C0(t,n,a){switch(t.tag){case 26:Hr(t,n,a),t.flags&Fr&&(t.memoizedState!==null?oM(a,Li,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&zv(a,t)));break;case 5:Hr(t,n,a),t.flags&Fr&&(t=t.stateNode,(n&335544128)===n&&zv(a,t));break;case 3:case 4:var r=Li;Li=nl(t.stateNode.containerInfo),Hr(t,n,a),Li=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Fr,Fr=16777216,Hr(t,n,a),Fr=r):Hr(t,n,a));break;case 30:if((t.flags&Fr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ui===null&&(ui=new Map),ui.set(r,l)}Hr(t,n,a);break;default:Hr(t,n,a)}}function D0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Zo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Rn=r,N0(r,t)}D0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)U0(t),t=t.sibling}function U0(t){switch(t.tag){case 0:case 11:case 15:Zo(t),t.flags&2048&&$a(9,t,t.return);break;case 3:Zo(t);break;case 12:Zo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Au(t)):Zo(t);break;default:Zo(t)}}function Au(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Rn=r,N0(r,t)}D0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:$a(8,n,n.return),Au(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Au(n));break;default:Au(n)}t=t.sibling}}function N0(t,n){for(;Rn!==null;){var a=Rn;switch(a.tag){case 0:case 11:case 15:$a(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:No(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Rn=r;else t:for(a=t;Rn!==null;){r=Rn;var l=r.sibling,c=r.return;if(y0(r),r===a){Rn=null;break t}if(l!==null){l.return=c,Rn=l;break t}Rn=c}}}var ny={getCacheForType:function(t){var n=Un(dn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Un(dn).controller.signal}},iy=typeof WeakMap=="function"?WeakMap:Map,ze=0,Qe=null,be=null,we=0,Ge=0,ci=null,er=!1,ws=!1,_h=!1,ya=0,ln=0,nr=0,Vr=0,Ru=0,fi=0,Cs=0,Ko=null,ti=null,xh=!1,wu=0,L0=0,Cu=1/0,Du=null,ir=null,sn=0,Pi=null,Gr=null,na=0,Sh=0,yh=null,O0=null,Ds=null,Us=null,Ns=null,Qo=0,Uu=null;function hi(){return(ze&2)!==0&&we!==0?we&-we:Tt.T!==null?Uh():Q()}function P0(){if(fi===0)if((we&536870912)===0||Se){var t=Me;Me<<=1,(Me&3932160)===0&&(Me=262144),fi=t}else fi=536870912;return t=Nn.current,t!==null&&(t.flags|=32),fi}function Ls(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=mv(fa(t.memoizedProps,a))),Us===null&&(Us=[]),Us.push(n.bind(null,r))}}function ei(t,n,a){(t===Qe&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Os(t,0),ar(t,we,fi,!1)),Di(t,a),((ze&2)===0||t!==Qe)&&(t===Qe&&((ze&2)===0&&(Vr|=a),ln===4&&ar(t,we,fi,!1)),ia(t))}function z0(t,n,a){if((ze&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Xn(t,n),l=r?sy(t,n):Eh(t,n,!0),c=r;do{if(l===0){ws&&!r&&ar(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!ay(a)){l=Eh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var E=t;l=Ko;var O=E.current.memoizedState.isDehydrated;if(O&&(Os(E,v).flags|=256),v=Eh(E,v,!1),v!==2&&v!==6){if(_h&&!O){E.errorRecoveryDisabledLanes|=c,Vr|=c,l=4;break t}c=ti,ti=l,c!==null&&(ti===null?ti=c:ti.push.apply(ti,c))}l=v}if(c=!1,l!==2)continue}}if(l===1){Os(t,0),ar(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ar(r,n,fi,!er);break t;case 2:ti=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=wu+300-F(),10<l)){if(ar(r,n,fi,!er),Bn(r,0,!0)!==0)break t;na=n,r.timeoutHandle=Gh(I0.bind(null,r,a,ti,Du,xh,n,fi,Vr,Cs,er,c,"Throttled",-0,0),l);break t}I0(r,a,ti,Du,xh,n,fi,Vr,Cs,er,c,null,-0,0)}}break}while(!0);ia(t)}function I0(t,n,a,r,l,c,v,E,O,Z,nt,mt,X,tt){t.timeoutHandle=-1;var zt=n.subtreeFlags,Yt=(c&335544064)===c;if(mt=null,(Yt||zt&8192||(zt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Wi},ui=null,C0(n,c,mt),Yt&&(zt=mt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(zt.count++,zt.waitingForViewTransition=!0,zt=rl.bind(zt),Yt.finished.then(zt,zt))),zt=(c&62914560)===c?wu-F():(c&4194048)===c?L0-F():0,zt=lM(mt,zt),zt!==null)){na=c,t.cancelPendingCommit=zt(q0.bind(null,t,n,c,a,r,l,v,E,O,Z,nt,mt,null,X,tt)),ar(t,c,v,!Z);return}q0(t,n,c,a,r,l,v,E,O,Z,nt,mt)}function ay(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],c=l.getSnapshot;l=l.value;try{if(!oi(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ar(t,n,a,r){n=Kn(t,n),n&=~Ru,n&=~Vr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-tn(l),v=1<<c;r[c]=-1,l&=~v}a!==0&&as(t,a,n)}function Nu(){return(ze&6)===0?(Jo(0),!1):!0}function Mh(){if(be!==null){if(Ge===0)var t=be.return;else t=be,ma=Cr=null,Df(t),Ss=null,Po=0,t=be;for(;t!==null;)s0(t.alternate,t),t=t.return;be=null}}function Os(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,wy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),na=0,Mh(),Qe=t,be=a=da(t.current,null),we=n,Ge=0,ci=null,er=!1,ws=Xn(t,n),_h=!1,Cs=fi=Ru=Vr=nr=ln=0,ti=Ko=null,xh=!1,ya=Kn(t,n),Hl(),a}function B0(t,n){pe=null,Tt.H=fu,n===xs||n===Ql?(n=qm(),Ge=3):n===vf?(n=qm(),Ge=4):Ge=n===qf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ci=n,be===null&&(ln=1,hu(t,yi(n,t.current)))}function F0(){var t=Nn.current;return t===null?!0:(we&4194048)===we?Hn===null:(we&62914560)===we||(we&536870912)!==0?t===Hn:!1}function H0(){var t=Tt.H;return Tt.H=fu,t===null?fu:t}function V0(){var t=Tt.A;return Tt.A=ny,t}function Lu(){ln=4,er||(we&4194048)!==we&&Nn.current!==null||(ws=!0),(nr&134217727)===0&&(Vr&134217727)===0||Qe===null||ar(Qe,we,fi,!1)}function Eh(t,n,a){var r=ze;ze|=2;var l=H0(),c=V0();(Qe!==t||we!==n)&&(Du=null,Os(t,n)),n=!1;var v=ln;t:do try{if(Ge!==0&&be!==null){var E=be,O=ci;switch(Ge){case 8:Mh(),v=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var Z=Ge;if(Ge=0,ci=null,Ps(t,E,O,Z),a&&ws){v=0;break t}break;default:Z=Ge,Ge=0,ci=null,Ps(t,E,O,Z)}}ry(),v=ln;break}catch(nt){B0(t,nt)}while(!0);return n&&t.shellSuspendCounter++,ma=Cr=null,ze=r,Tt.H=l,Tt.A=c,be===null&&(Qe=null,we=0,Hl()),v}function ry(){for(;be!==null;)G0(be)}function sy(t,n){var a=ze;ze|=2;var r=H0(),l=V0();Qe!==t||we!==n?(Du=null,Cu=F()+500,Os(t,n)):ws=Xn(t,n);t:do try{if(Ge!==0&&be!==null){n=be;var c=ci;e:switch(Ge){case 1:Ge=0,ci=null,Ps(t,n,c,1);break;case 2:case 9:if(Xm(c)){Ge=0,ci=null,X0(n);break}n=function(){Ge!==2&&Ge!==9||Qe!==t||(Ge=7),ia(t)},c.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:Xm(c)?(Ge=0,ci=null,X0(n)):(Ge=0,ci=null,Ps(t,n,c,7));break;case 5:var v=null;switch(be.tag){case 26:v=be.memoizedState;case 5:case 27:var E=be;if(v?Ov(v):E.stateNode.complete){Ge=0,ci=null;var O=E.sibling;if(O!==null)be=O;else{var Z=E.return;Z!==null?(be=Z,Ou(Z)):be=null}break e}}Ge=0,ci=null,Ps(t,n,c,5);break;case 6:Ge=0,ci=null,Ps(t,n,c,6);break;case 8:Mh(),ln=6;break t;default:throw Error(s(462))}}oy();break}catch(nt){B0(t,nt)}while(!0);return ma=Cr=null,Tt.H=r,Tt.A=l,ze=a,be!==null?0:(Qe=null,we=0,Hl(),ln)}function oy(){for(;be!==null&&!Ot();)G0(be)}function G0(t){var n=a0(t.alternate,t,ya);t.memoizedProps=t.pendingProps,n===null?Ou(t):be=n}function X0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Qg(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=Qg(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:Df(n);var r=n;r===bn&&(Se?(Yl(r),r.tag===5&&r.stateNode!=null&&(Je=r.stateNode)):(Yl(r),Se=!0));default:s0(a,n),n=be=Nm(n,ya),n=a0(a,n,ya)}t.memoizedProps=t.pendingProps,n===null?Ou(t):be=n}function Ps(t,n,a,r){ma=Cr=null,Df(n),Ss=null,Po=0;var l=n.return;try{if(jS(t,l,n,a,we)){ln=1,hu(t,yi(a,t.current)),be=null;return}}catch(c){if(l!==null)throw be=l,c;ln=1,hu(t,yi(a,t.current)),be=null;return}n.flags&32768?(Se||r===1?t=!0:ws||(we&536870912)!==0?t=!1:(er=t=!0,(r===2||r===9||r===3||r===6)&&(r=Nn.current,r!==null&&r.tag===13&&(r.flags|=16384))),k0(n,t)):Ou(n)}function Ou(t){var n=t;do{if((n.flags&32768)!==0){k0(n,er);return}t=n.return;var a=JS(n.alternate,n,ya);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);ln===0&&(ln=5)}function k0(t,n){do{var a=$S(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);ln=6,be=null}function q0(t,n,a,r,l,c,v,E,O,Z,nt,mt){t.cancelPendingCommit=null;do Pu();while(sn!==0);if((ze&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Qe&&(be=Qe=null,we=0),Gr=n,Pi=t,na=a,yh=l,O0=r,ly(t,n,a,v,E,O,mt)}}function ly(t,n,a,r,l,c,v){var E=n.lanes|n.childLanes;if(Sh=E,E|=af,Er(t,a,E,r,l,c),Us=null,(a&335544064)===a?(Ns=zS(t),r=10262):(Ns=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,py(At,function(){return Rh(),null})):(t.callbackNode=null,t.callbackPriority=0),Su=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null,l=Ct.p,Ct.p=2,c=ze,ze|=4;try{ty(t,n,a)}finally{ze=c,Ct.p=l,Tt.T=r}}sn=1,Su?Ds=Oy(v,t.containerInfo,Ns,Th,bh,cy,Ah,Rh,uy):(Th(),bh(),Ah())}function uy(t){if(sn!==0){var n=Pi.onRecoverableError;n(t,{componentStack:null})}}function cy(){sn===3&&(sn=0,R0(Gr,Pi),sn=4)}function Th(){if(sn===1){sn=0;var t=Pi,n=Gr,a=na,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null;var l=Ct.p;Ct.p=2;var c=ze;ze|=4;try{Wo=Eu=!1,b0(n,t,a),a=Fh;var v=Mm(t.containerInfo),E=a.focusedElem,O=a.selectionRange;if(v!==E&&E&&E.ownerDocument&&ym(E.ownerDocument.documentElement,E)){if(O!==null&&Jc(E)){var Z=O.start,nt=O.end;if(nt===void 0&&(nt=Z),"selectionStart"in E)E.selectionStart=Z,E.selectionEnd=Math.min(nt,E.value.length);else{var mt=E.ownerDocument||document,X=mt&&mt.defaultView||window;if(X.getSelection){var tt=X.getSelection(),zt=E.textContent.length,Yt=Math.min(O.start,zt),me=O.end===void 0?Yt:Math.min(O.end,zt);!tt.extend&&Yt>me&&(v=me,me=Yt,Yt=v);var j=Sm(E,Yt),H=Sm(E,me);if(j&&H&&(tt.rangeCount!==1||tt.anchorNode!==j.node||tt.anchorOffset!==j.offset||tt.focusNode!==H.node||tt.focusOffset!==H.offset)){var J=mt.createRange();J.setStart(j.node,j.offset),tt.removeAllRanges(),Yt>me?(tt.addRange(J),tt.extend(H.node,H.offset)):(J.setEnd(H.node,H.offset),tt.addRange(J))}}}}for(mt=[],tt=E;tt=tt.parentNode;)tt.nodeType===1&&mt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<mt.length;E++){var dt=mt[E];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Xs=!!Bh,Fh=Bh=null}finally{ze=c,Ct.p=l,Tt.T=r}}t.current=n,sn=2}}function bh(){if(sn===2){sn=0;var t=Pi,n=Gr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var r=Ct.p;Ct.p=2;var l=ze;ze|=4;try{x0(t,n.alternate,n)}finally{ze=l,Ct.p=r,Tt.T=a}}sn=3}}function Ah(){if(sn===4||sn===3){sn=0;var t=Ds;Ds=null,ae();var n=Pi,a=Gr,r=na,l=O0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?sn=5:(sn=0,Gr=Pi=null,Y0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ir=null),rt(r),a=a.stateNode,He&&typeof He.onCommitFiberRoot=="function")try{He.onCommitFiberRoot(de,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Tt.T,c=Ct.p,Ct.p=2,Tt.T=null;try{for(var v=n.onRecoverableError,E=0;E<l.length;E++){var O=l[E];v(O.value,{componentStack:O.stack})}}finally{Tt.T=a,Ct.p=c}}if(l=Us,v=Ns,Ns=null,l!==null&&(Us=null,v===null&&(v=[]),t!==null))for(O=0;O<l.length;O++)a=(0,l[O])(v),a!==void 0&&t.finished.finally(a);(na&3)!==0&&Pu(),ia(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Uu?Qo++:(Qo=0,Uu=n):(Qo=0,Uu=null),Jo(0)}}function Y0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,No(n)))}function Pu(){return Ds!==null&&(Ds.skipTransition(),Ds=null),Th(),bh(),Ah(),Rh()}function Rh(){if(sn!==5)return!1;var t=Pi,n=Sh;Sh=0;var a=rt(na),r=Tt.T,l=Ct.p;try{Ct.p=32>a?32:a,Tt.T=null,a=yh,yh=null;var c=Pi,v=na;if(sn=0,Gr=Pi=null,na=0,(ze&6)!==0)throw Error(s(331));var E=ze;if(ze|=4,U0(c.current),w0(c,c.current,v,a),ze=E,Jo(0,!1),He&&typeof He.onPostCommitFiberRoot=="function")try{He.onPostCommitFiberRoot(de,c)}catch{}return!0}finally{Ct.p=l,Tt.T=r,Y0(t,n)}}function W0(t,n,a){n=yi(a,n),n=kf(t.stateNode,n,2),t=Za(t,n,2),t!==null&&(Di(t,2),ia(t))}function Xe(t,n,a){if(t.tag===3)W0(t,t,a);else for(;n!==null;){if(n.tag===3){W0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ir===null||!ir.has(r))){t=yi(a,t),a=Xg(2),r=Za(n,a,2),r!==null&&(kg(a,r,n,t),Di(r,2),ia(r));break}}n=n.return}}function wh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new iy;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(_h=!0,l.add(a),t=fy.bind(null,t,n,a),n.then(t,t))}function fy(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(we&a)===a&&((ln===4||ln===3&&(we&62914560)===we&&300>F()-wu)&&(ze&2)===0?Os(t,0):Ru|=a,Cs===we&&(Cs=0)),ia(t)}function j0(t,n){n===0&&(n=oa()),t=Ar(t,n),t!==null&&(Di(t,n),ia(t))}function hy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),j0(t,a)}function dy(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),j0(t,a)}function py(t,n){return $t(t,n)}var zs=null,Is=null,Ch=!1,zu=!1,Dh=!1,rr=0;function ia(t){t!==Is&&t.next===null&&(Is===null?zs=Is=t:Is=Is.next=t),zu=!0,Ch||(Ch=!0,gy())}function Jo(t,n){if(!Dh&&zu){Dh=!0;do for(var a=!1,r=zs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var v=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-tn(42|t)+1)-1,c&=l&~(v&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,J0(r,c))}else c=we,c=Bn(r,r===Qe?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Xn(r,c)||(a=!0,J0(r,c));r=r.next}while(a);Dh=!1}}function my(){Z0()}function Z0(){zu=Ch=!1;var t=0;rr!==0&&Ry()&&(t=rr);for(var n=F(),a=null,r=zs;r!==null;){var l=r.next,c=K0(r,n);c===0?(r.next=null,a===null?zs=l:a.next=l,l===null&&(Is=a)):(a=r,(t!==0||(c&3)!==0)&&(zu=!0)),r=l}sn!==0&&sn!==5||Jo(t),rr!==0&&(rr=0)}function K0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var v=31-tn(c),E=1<<v,O=l[v];O===-1?((E&a)===0||(E&r)!==0)&&(l[v]=_i(E,n)):O<=n&&(t.expiredLanes|=E),c&=~E}if(n=Qe,a=we,a=Bn(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Zt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Xn(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Zt(r),rt(a)){case 2:case 8:a=Gt;break;case 32:a=At;break;case 268435456:a=qt;break;default:a=At}return r=Q0.bind(null,t),a=$t(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Zt(r),t.callbackPriority=2,t.callbackNode=null,2}function Q0(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Pu()&&t.callbackNode!==a)return null;var r=we;return r=Bn(t,t===Qe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(z0(t,r,n),K0(t,F()),t.callbackNode!=null&&t.callbackNode===a?Q0.bind(null,t):null)}function J0(t,n){if(Pu())return null;z0(t,n,!0)}function gy(){Cy(function(){(ze&6)!==0?$t(bt,my):Z0()})}function Uh(){if(rr===0){var t=Nr;t===0&&(t=Yi,Yi<<=1,(Yi&261888)===0&&(Yi=256)),rr=t}return rr}function $0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Nl(t)}function vy(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var c=$0((l[Pt]||null).action),v=r.submitter;v&&(n=(n=v[Pt]||null)?$0(n.formAction):v.getAttribute("formAction"),n!==null&&(c=n,v=null));var E=new zl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(rr!==0){var O=new FormData(l,v);Ff(a,{pending:!0,data:O,method:l.method,action:c},null,O)}}else typeof c=="function"&&(E.preventDefault(),O=new FormData(l,v),Ff(a,{pending:!0,data:O,method:l.method,action:c},c,O))},currentTarget:l}]})}}for(var Nh=0;Nh<nf.length;Nh++){var Lh=nf[Nh],_y=Lh.toLowerCase(),xy=Lh[0].toUpperCase()+Lh.slice(1);Ui(_y,"on"+xy)}Ui(bm,"onAnimationEnd"),Ui(Am,"onAnimationIteration"),Ui(Rm,"onAnimationStart"),Ui("dblclick","onDoubleClick"),Ui("focusin","onFocus"),Ui("focusout","onBlur"),Ui(wS,"onTransitionRun"),Ui(CS,"onTransitionStart"),Ui(DS,"onTransitionCancel"),Ui(wm,"onTransitionEnd"),xn("onMouseEnter",["mouseout","mouseover"]),xn("onMouseLeave",["mouseout","mouseover"]),xn("onPointerEnter",["pointerout","pointerover"]),xn("onPointerLeave",["pointerout","pointerover"]),hn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),hn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),hn("onBeforeInput",["compositionend","keypress","textInput","paste"]),hn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),hn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),hn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function tv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var v=r.length-1;0<=v;v--){var E=r[v],O=E.instance,Z=E.currentTarget;if(E=E.listener,O!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(nt){Fl(nt)}l.currentTarget=null,c=O}else for(v=0;v<r.length;v++){if(E=r[v],O=E.instance,Z=E.currentTarget,E=E.listener,O!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(nt){Fl(nt)}l.currentTarget=null,c=O}}}}function Ae(t,n){var a=n[le];a===void 0&&(a=n[le]=new Set);var r=t+"__bubble";a.has(r)||(ev(n,t,2,!1),a.add(r))}function Oh(t,n,a){var r=0;n&&(r|=4),ev(a,t,r,n)}var Iu="_reactListening"+Math.random().toString(36).slice(2);function Ph(t){if(!t[Iu]){t[Iu]=!0,Fa.forEach(function(a){a!=="selectionchange"&&(Sy.has(a)||Oh(a,!1,t),Oh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Iu]||(n[Iu]=!0,Oh("selectionchange",!1,n))}}function ev(t,n,a,r){switch(kv(n)){case 2:var l=hM;break;case 8:l=dM;break;default:l=ed}a=l.bind(null,n,a,t),l=void 0,!Gc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function zh(t,n,a,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var E=r.stateNode.containerInfo;if(E===l)break;if(v===4)for(v=r.return;v!==null;){var O=v.tag;if((O===3||O===4)&&v.stateNode.containerInfo===l)return;v=v.return}for(;E!==null;){if(v=Qt(E),v===null)return;if(O=v.tag,O===5||O===6||O===26||O===27){r=c=v;continue t}E=E.parentNode}}r=r.return}em(function(){var Z=c,nt=Hc(a),mt=[];t:{var X=Cm.get(t);if(X!==void 0){var tt=zl,zt=t;switch(t){case"keypress":if(Ol(a)===0)break t;case"keydown":case"keyup":tt=aS;break;case"focusin":zt="focus",tt=Yc;break;case"focusout":zt="blur",tt=Yc;break;case"beforeblur":case"afterblur":tt=Yc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=Yx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=uS;break;case bm:case Am:case Rm:tt=Zx;break;case wm:tt=fS;break;case"scroll":case"scrollend":tt=kx;break;case"wheel":tt=dS;break;case"copy":case"cut":case"paste":tt=Qx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=sm;break;case"submit":tt=oS;break;case"toggle":case"beforetoggle":tt=mS}var Yt=(n&4)!==0,me=!Yt&&(t==="scroll"||t==="scrollend"),j=Yt?X!==null?X+"Capture":null:X;Yt=[];for(var H=Z,J;H!==null;){var dt=H;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||j===null||(dt=yo(H,j),dt!=null&&Yt.push(tl(H,dt,J))),me)break;H=H.return}0<Yt.length&&(X=new tt(X,zt,null,a,nt),mt.push({event:X,listeners:Yt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",tt&&a!==Fc&&(zt=a.relatedTarget||a.fromElement)&&(Qt(zt)||zt[ne]))break t;(X||tt)&&(zt=nt.window===nt?nt:(tt=nt.ownerDocument)?tt.defaultView||tt.parentWindow:window,X?(tt=a.relatedTarget||a.toElement,X=Z,tt=tt?Qt(tt):null,tt!==null&&(me=f(tt),Yt=tt.tag,tt!==me||Yt!==5&&Yt!==27&&Yt!==6)&&(tt=null)):(X=null,tt=Z),X!==tt&&(Yt=am,dt="onMouseLeave",j="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=sm,dt="onPointerLeave",j="onPointerEnter",H="pointer"),me=X==null?zt:Re(X),J=tt==null?zt:Re(tt),zt=new Yt(dt,H+"leave",X,a,nt),zt.target=me,zt.relatedTarget=J,dt=null,Qt(nt)===Z&&(Yt=new Yt(j,H+"enter",tt,a,nt),Yt.target=J,Yt.relatedTarget=me,dt=Yt),me=dt,Yt=X&&tt?G(X,tt,yy):null,X!==null&&nv(mt,zt,X,Yt,!1),tt!==null&&me!==null&&nv(mt,me,tt,Yt,!0)))}t:{if(X=Z?Re(Z):window,tt=X.nodeName&&X.nodeName.toLowerCase(),tt==="select"||tt==="input"&&X.type==="file")var kt=pm;else if(hm(X))if(mm)kt=bS;else{kt=ES;var Ce=MS}else tt=X.nodeName,!tt||tt.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?Z&&Bc(Z.elementType)&&(kt=pm):kt=TS;if(kt&&(kt=kt(t,Z))){dm(mt,kt,a,nt);break t}Ce&&Ce(t,X,Z)}switch(Ce=Z?Re(Z):window,t){case"focusin":(hm(Ce)||Ce.contentEditable==="true")&&(fs=Ce,$c=Z,Co=null);break;case"focusout":Co=$c=fs=null;break;case"mousedown":tf=!0;break;case"contextmenu":case"mouseup":case"dragend":tf=!1,Em(mt,a,nt);break;case"selectionchange":if(RS)break;case"keydown":case"keyup":Em(mt,a,nt)}var te;if(jc)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else cs?cm(t,a)&&(re="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(om&&a.locale!=="ko"&&(cs||re!=="onCompositionStart"?re==="onCompositionEnd"&&cs&&(te=nm()):(Ha=nt,Xc="value"in Ha?Ha.value:Ha.textContent,cs=!0)),Ce=Bu(Z,re),0<Ce.length&&(re=new rm(re,t,null,a,nt),mt.push({event:re,listeners:Ce}),te?re.data=te:(te=fm(a),te!==null&&(re.data=te)))),(te=vS?_S(t,a):xS(t,a))&&(re=Bu(Z,"onBeforeInput"),0<re.length&&(Ce=new rm("onBeforeInput","beforeinput",null,a,nt),mt.push({event:Ce,listeners:re}),Ce.data=te)),vy(mt,t,Z,a,nt)}tv(mt,n)})}function tl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Bu(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=yo(t,a),l!=null&&r.unshift(tl(t,l,c)),l=yo(t,n),l!=null&&r.push(tl(t,l,c))),t.tag===3)return r;t=t.return}return[]}function yy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function nv(t,n,a,r,l){for(var c=n._reactName,v=[];a!==null&&a!==r;){var E=a,O=E.alternate,Z=E.stateNode;if(E=E.tag,O!==null&&O===r)break;E!==5&&E!==26&&E!==27||Z===null||(O=Z,l?(Z=yo(a,c),Z!=null&&v.unshift(tl(a,Z,O))):l||(Z=yo(a,c),Z!=null&&v.push(tl(a,Z,O)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var My=/\r\n?/g,Ey=/\u0000|\uFFFD/g;function iv(t){return(typeof t=="string"?t:""+t).replace(My,`
`).replace(Ey,"")}function av(t,n){return n=iv(n),iv(t)===n}function ke(t,n,a,r,l,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||os(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&os(t,""+r);else return;break;case"className":Ul(t,"class",r);break;case"tabIndex":Ul(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ul(t,a,r);break;case"style":$p(t,r,c);return;case"data":if(n!=="object"){Ul(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Nl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",l.name,l,null),ke(t,n,"formEncType",l.formEncType,l,null),ke(t,n,"formMethod",l.formMethod,l,null),ke(t,n,"formTarget",l.formTarget,l,null)):(ke(t,n,"encType",l.encType,l,null),ke(t,n,"method",l.method,l,null),ke(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Nl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Wi);return;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Nl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),Dl(t,"popover",r);break;case"xlinkActuate":ua(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ua(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ua(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ua(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ua(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ua(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ua(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ua(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ua(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Dl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Gx.get(a)||a,Dl(t,a,r);else return}Oe=!0}function Ih(t,n,a,r,l,c){switch(a){case"style":$p(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")os(t,r);else if(typeof r=="number"||typeof r=="bigint")os(t,""+r);else return;break;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Wi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ke.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Pt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,l);break t}Oe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Dl(t,a,r)}return}Oe=!0}function Pn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var r=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var v=a[c];if(v!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,c,v,a,null)}}l&&ke(t,n,"srcSet",a.srcSet,a,null),r&&ke(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var E=c=v=l=null,O=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var nt=a[r];if(nt!=null)switch(r){case"name":l=nt;break;case"type":v=nt;break;case"checked":O=nt;break;case"defaultChecked":Z=nt;break;case"value":c=nt;break;case"defaultValue":E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:ke(t,n,r,nt,a,null)}}Zp(t,c,E,O,Z,v,l,!1);return;case"select":Ae("invalid",t),r=v=c=null;for(l in a)if(a.hasOwnProperty(l)&&(E=a[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":v=E;break;case"multiple":r=E;default:ke(t,n,l,E,a,null)}n=c,a=v,t.multiple=!!r,n!=null?ss(t,!!r,n,!1):a!=null&&ss(t,!!r,a,!0);return;case"textarea":Ae("invalid",t),c=l=r=null;for(v in a)if(a.hasOwnProperty(v)&&(E=a[v],E!=null))switch(v){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:ke(t,n,v,E,a,null)}Qp(t,r,l,c);return;case"option":for(O in a)if(a.hasOwnProperty(O)&&(r=a[O],r!=null))switch(O){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:ke(t,n,O,r,a,null)}return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(r=0;r<$o.length;r++)Ae($o[r],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(t,n,Z,r,a,null)}return;default:if(Bc(n)){for(nt in a)a.hasOwnProperty(nt)&&(r=a[nt],r!==void 0&&Ih(t,n,nt,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&ke(t,n,E,r,a,null))}var Ty={};function by(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,v=null,E=null,O=null,Z=null,nt=null;for(tt in a){var mt=a[tt];if(a.hasOwnProperty(tt)&&mt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":O=mt;default:r.hasOwnProperty(tt)||ke(t,n,tt,null,r,mt)}}for(var X in r){var tt=r[X];if(mt=a[X],r.hasOwnProperty(X)&&(tt!=null||mt!=null))switch(X){case"type":tt!==mt&&(Oe=!0),c=tt;break;case"name":tt!==mt&&(Oe=!0),l=tt;break;case"checked":tt!==mt&&(Oe=!0),Z=tt;break;case"defaultChecked":tt!==mt&&(Oe=!0),nt=tt;break;case"value":tt!==mt&&(Oe=!0),v=tt;break;case"defaultValue":tt!==mt&&(Oe=!0),E=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:tt!==mt&&ke(t,n,X,tt,r,mt)}}zc(t,v,E,O,Z,nt,c,l);return;case"select":tt=v=E=X=null;for(c in a)if(O=a[c],a.hasOwnProperty(c)&&O!=null)switch(c){case"value":break;case"multiple":tt=O;default:r.hasOwnProperty(c)||ke(t,n,c,null,r,O)}for(l in r)if(c=r[l],O=a[l],r.hasOwnProperty(l)&&(c!=null||O!=null))switch(l){case"value":c!==O&&(Oe=!0),X=c;break;case"defaultValue":c!==O&&(Oe=!0),E=c;break;case"multiple":c!==O&&(Oe=!0),v=c;default:c!==O&&ke(t,n,l,c,r,O)}n=E,a=v,r=tt,X!=null?ss(t,!!a,X,!1):!!r!=!!a&&(n!=null?ss(t,!!a,n,!0):ss(t,!!a,a?[]:"",!1));return;case"textarea":tt=X=null;for(E in a)if(l=a[E],a.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:ke(t,n,E,null,r,l)}for(v in r)if(l=r[v],c=a[v],r.hasOwnProperty(v)&&(l!=null||c!=null))switch(v){case"value":l!==c&&(Oe=!0),X=l;break;case"defaultValue":l!==c&&(Oe=!0),tt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&ke(t,n,v,l,r,c)}Kp(t,X,tt);return;case"option":for(var zt in a)if(X=a[zt],a.hasOwnProperty(zt)&&X!=null&&!r.hasOwnProperty(zt))switch(zt){case"selected":t.selected=!1;break;default:ke(t,n,zt,null,r,X)}for(O in r)if(X=r[O],tt=a[O],r.hasOwnProperty(O)&&X!==tt&&(X!=null||tt!=null))switch(O){case"selected":X!==tt&&(Oe=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:ke(t,n,O,X,r,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)X=a[Yt],a.hasOwnProperty(Yt)&&X!=null&&!r.hasOwnProperty(Yt)&&ke(t,n,Yt,null,r,X);for(Z in r)if(X=r[Z],tt=a[Z],r.hasOwnProperty(Z)&&X!==tt&&(X!=null||tt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,n));break;default:ke(t,n,Z,X,r,tt)}return;default:if(Bc(n)){for(var me in a)X=a[me],a.hasOwnProperty(me)&&X!==void 0&&!r.hasOwnProperty(me)&&Ih(t,n,me,void 0,r,X);for(nt in r)X=r[nt],tt=a[nt],!r.hasOwnProperty(nt)||X===tt||X===void 0&&tt===void 0||Ih(t,n,nt,X,r,tt);return}}for(var j in a)X=a[j],a.hasOwnProperty(j)&&X!=null&&!r.hasOwnProperty(j)&&ke(t,n,j,null,r,X);for(mt in r)X=r[mt],tt=a[mt],!r.hasOwnProperty(mt)||X===tt||X==null&&tt==null||ke(t,n,mt,X,r,tt)}function rv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ay(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],c=l.transferSize,v=l.initiatorType,E=l.duration;if(c&&E&&rv(v)){for(v=0,E=l.responseEnd,r+=1;r<a.length;r++){var O=a[r],Z=O.startTime;if(Z>E)break;var nt=O.transferSize,mt=O.initiatorType;nt&&rv(mt)&&(O=O.responseEnd,v+=nt*(O<E?1:(E-Z)/(O-Z)))}if(--r,n+=8*(c+v)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Bh=null,Fh=null;function el(t){return t.nodeType===9?t:t.ownerDocument}function sv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ov(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function lv(t,n,a,r){return a=el(a).createElement(t),a[Nt]=r,a[Pt]=n,Pn(a,t,n),en(a),a}function Hh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Vh=null;function Ry(){var t=window.event;return t&&t.type==="popstate"?t===Vh?!1:(Vh=t,!0):(Vh=null,!1)}var Gh=typeof setTimeout=="function"?setTimeout:void 0,wy=typeof clearTimeout=="function"?clearTimeout:void 0,uv=typeof Promise=="function"?Promise:void 0,cv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gh,Cy=typeof queueMicrotask=="function"?queueMicrotask:typeof uv<"u"?function(t){return uv.resolve(null).then(t).catch(Dy)}:Gh;function Dy(t){setTimeout(function(){throw t})}function sr(t){return t==="head"}function fv(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),ks(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Kh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Kh(a);for(var c=a.firstChild;c;){var v=c.nextSibling,E=c.nodeName;c[Ve]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=v}}else a==="body"&&Kh(t.ownerDocument.body);a=l}while(a);ks(n)}function hv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function dv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function pv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Uy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Xh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Uy(n,a,t)}function Ny(t){return t.documentElement.clientHeight}function Ly(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Oy(t,n,a,r,l,c,v,E,O){var Z=n.nodeType===9?n:n.ownerDocument;try{var nt=Z.startViewTransition({update:function(){var X=Z.defaultView,tt=X.navigation&&X.navigation.transition,zt=Z.fonts.status;r();var Yt=[];if(zt==="loaded"&&(Ny(Z),Z.fonts.status==="loading"&&Yt.push(Z.fonts.ready)),zt=Yt.length,t!==null)for(var me=t.suspenseyImages,j=0,H=0;H<me.length;H++){var J=me[H];if(!J.complete){var dt=J.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<X.innerHeight&&dt.left<X.innerWidth){if(j+=Pv(J),j>Vu){Yt.length=zt;break}J=new Promise(Ly.bind(J)),Yt.push(J)}}}if(0<Yt.length)return X=Promise.race([Promise.all(Yt),new Promise(function(kt){return setTimeout(kt,500)})]).then(l,l),(tt?Promise.allSettled([tt.finished,X]):X).then(c,c);if(l(),tt)return tt.finished.then(c,c);c()},types:a});Z.__reactViewTransition=nt;var mt=[];return nt.ready.then(function(){for(var X=Z.documentElement.getAnimations({subtree:!0}),tt=0;tt<X.length;tt++){var zt=X[tt],Yt=zt.effect,me=Yt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){mt.push(zt),zt=Yt.getKeyframes();for(var j=me=void 0,H=!0,J=0;J<zt.length;J++){var dt=zt[J],kt=dt.width;if(me===void 0)me=kt;else if(me!==kt){H=!1;break}if(kt=dt.height,j===void 0)j=kt;else if(j!==kt){H=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}H&&me!==void 0&&j!==void 0&&(Yt.setKeyframes(zt),H=getComputedStyle(Yt.target,Yt.pseudoElement),H.width!==me||H.height!==j)&&(H=zt[0],H.width=me,H.height=j,H=zt[zt.length-1],H.width=me,H.height=j,Yt.setKeyframes(zt))}}v()},function(X){Z.__reactViewTransition===nt&&(Z.__reactViewTransition=null);try{if(typeof X=="object"&&X!==null)switch(X.name){case"InvalidStateError":(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null)}X!==null&&O(X)}finally{r(),l(),v()}}),nt.finished.finally(function(){for(var X=0;X<mt.length;X++)mt[X].cancel();Z.__reactViewTransition===nt&&(Z.__reactViewTransition=null),E()}),nt}catch{return r(),l(),v(),null}}function Xr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Xr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Xr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[l])}return r},Xr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function mv(t){return{name:t,group:new Xr("group",t),imagePair:new Xr("image-pair",t),old:new Xr("old",t),new:new Xr("new",t)}}function di(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}di.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(vv(c,t,n,a)===-1){var v=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(O){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),r!==null&&(l=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Bs(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:l}),g(this._fragmentFiber.child,!1,Py,t,E,r)}this._eventListeners=c}};function Py(t,n,a,r){return y(t).addEventListener(n,a,r),!1}di.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=vv(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var c=l.cleanup;l=Bs(l.optionsOrUseCapture),g(this._fragmentFiber.child,!1,zy,t,a,l),r.splice(n,1),c!==null&&c()}};function zy(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function Bs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function gv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function vv(t,n,a,r){if(t.length===0)return-1;r=gv(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&gv(c.optionsOrUseCapture)===r)return l}return-1}di.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];r.addEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],r.removeEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},di.prototype.focus=function(t){g(this._fragmentFiber.child,!0,_v,t,void 0,void 0)};function _v(t,n){return t.tag===6?!1:(t=y(t),jy(t,n))}di.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,kh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!_v(n[a],t);a--);};function kh(t,n){return n.push(t),!1}di.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=el(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,Iy,t,void 0,void 0))};function Iy(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}di.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,By,t,void 0,void 0)};function By(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}di.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,Fy,t,void 0,void 0);for(var a=n=0;a<zi.length;a++){var r=zi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):zi[n++]=r}zi.length=n}};function Fy(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var zi=[],qh=!1;function Hy(t,n,a){zi.push({fragmentInstance:t,observer:n,instance:a}),qh||(qh=!0,Zy(function(){qh=!1;var r=zi;zi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}di.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,Vy,t,void 0,void 0),t};function Vy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}di.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},di.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,kh,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),O=v&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&v&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||O||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Gy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Gy(t,n,a,r,l){var c=Qt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=G(a,c,Y),n===null?n=!1:(g(n,!0,L,c,a),c=S,S=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=G(r,c,Y),n===null?n=!1:(g(n,!0,U,c,r),c=S,z=S=null,n=c!==null)),n):!1}function xv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}di.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,kh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),xv(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=y(l),xv(l,a)):y(l).scrollIntoView(t),r+=a?-1:1}};function Xy(t,n){return t=y(t),Sv(t,n),!1}function Sv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function yv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,Bs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var v=0,E=0;E<zi.length;E++){var O=zi[E];(O.fragmentInstance!==n||O.observer!==c||O.instance!==t)&&(zi[v++]=O)}zi.length=v,c.observe(t)}),Sv(t,n))}function ky(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,Bs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?Hy(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Yh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Yh(a),Te(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function qy(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ve])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ai(t.nextSibling),t===null)break}return null}function Yy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ai(t.nextSibling),t===null))return null;return t}function Mv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ai(t.nextSibling),t===null))return null;return t}function Wh(t){return t.data==="$?"||t.data==="$~"}function jh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Wy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ai(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Zh=null;function Ev(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ai(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Tv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function jy(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function Zy(t){cv(function(){cv(function(n){return t(n)})})}function bv(t,n,a){switch(n=el(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Av(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&ke(t,n,r,null,Ty,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Wi&&(t.onclick=null),Te(t)}function Kh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Te(t)}var Ri=new Map,Rv=new Set;function nl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ma=Ct.d;Ct.d={f:Ky,r:Qy,D:Jy,C:$y,L:tM,m:eM,X:iM,S:nM,M:aM};function Ky(){var t=Ma.f(),n=Nu();return t||n}function Qy(t){var n=an(t);n!==null&&n.tag===5&&n.type==="form"?Cg(n):Ma.r(t)}var Fs=typeof document>"u"?null:document;function wv(t,n,a){var r=Fs;if(r&&typeof n=="string"&&n){var l=xi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Rv.has(l)||(Rv.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Pn(n,"link",t),en(n),r.head.appendChild(n)))}}function Jy(t){Ma.D(t),wv("dns-prefetch",t,null)}function $y(t,n){Ma.C(t,n),wv("preconnect",t,n)}function tM(t,n,a){Ma.L(t,n,a);var r=Fs;if(r&&t&&n){var l='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+xi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+xi(a.imageSizes)+'"]')):l+='[href="'+xi(t)+'"]';var c=l;switch(n){case"style":c=Hs(t);break;case"script":c=Vs(t)}if(!(Ri.has(c)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ri.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(il(c))||n==="script"&&r.querySelector(al(c))))){var v=r.createElement("link");Pn(v,"link",t),n==="style"&&(v[Ze]=!0,v.onload=v.onerror=function(){Fn(v)}),en(v),r.head.appendChild(v)}}}function eM(t,n){Ma.m(t,n);var a=Fs;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+xi(r)+'"][href="'+xi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Vs(t)}if(!Ri.has(c)&&(t=P({rel:"modulepreload",href:t},n),Ri.set(c,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(c)))return}r=a.createElement("link"),Pn(r,"link",t),en(r),a.head.appendChild(r)}}}function nM(t,n,a){Ma.S(t,n,a);var r=Fs;if(r&&t){var l=Tn(r).hoistableStyles,c=Hs(t);n=n||"default";var v=l.get(c);if(!v){var E={loading:0,preload:null};if(v=r.querySelector(il(c)))E.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ri.get(c))&&Qh(t,a);var O=v=r.createElement("link");en(O),Pn(O,"link",t),O._p=new Promise(function(Z,nt){O.onload=Z,O.onerror=nt}),O.addEventListener("load",function(){E.loading|=1}),O.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Fu(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:E},l.set(c,v)}}}function iM(t,n){Ma.X(t,n);var a=Fs;if(a&&t){var r=Tn(a).hoistableScripts,l=Vs(t),c=r.get(l);c||(c=a.querySelector(al(l)),c||(t=P({src:t,async:!0},n),(n=Ri.get(l))&&Jh(t,n),c=a.createElement("script"),en(c),Pn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function aM(t,n){Ma.M(t,n);var a=Fs;if(a&&t){var r=Tn(a).hoistableScripts,l=Vs(t),c=r.get(l);c||(c=a.querySelector(al(l)),c||(t=P({src:t,async:!0,type:"module"},n),(n=Ri.get(l))&&Jh(t,n),c=a.createElement("script"),en(c),Pn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Cv(t,n,a,r){var l=(l=ie.current)?nl(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Hs(a.href),n=Tn(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Hs(a.href);var c=Tn(l).hoistableStyles,v=c.get(t);if(v||(l=l.ownerDocument||l,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,v),(c=l.querySelector(il(t)))?c._p||(v.instance=c,v.state.loading=5):(c=Ri.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ri.set(t,c)),rM(l,t,c,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Vs(a),n=Tn(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Hs(t){return'href="'+xi(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function Dv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function rM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ze]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ze]=!0,n.onload=n.onerror=Fn.bind(null,n),Pn(n,"link",a),en(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Vs(t){return'[src="'+xi(t)+'"]'}function al(t){return"script[async]"+t}function Uv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+xi(a.href)+'"]');if(r)return n.instance=r,en(r),r;var l=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),en(r),Pn(r,"style",l),Fu(r,a.precedence,t),n.instance=r;case"stylesheet":l=Hs(a.href);var c=t.querySelector(il(l));if(c)return n.state.loading|=4,n.instance=c,en(c),c;r=Dv(a),(l=Ri.get(l))&&Qh(r,l),c=(t.ownerDocument||t).createElement("link"),en(c);var v=c;return v._p=new Promise(function(E,O){v.onload=E,v.onerror=O}),Pn(c,"link",r),n.state.loading|=4,Fu(c,a.precedence,t),n.instance=c;case"script":return c=Vs(a.src),(l=t.querySelector(al(c)))?(n.instance=l,en(l),l):(r=a,(l=Ri.get(c))&&(r=P({},a),Jh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),en(l),Pn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Fu(r,a.precedence,t));return n.instance}function Fu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,v=0;v<r.length;v++){var E=r[v];if(E.dataset.precedence===n)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Qh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Jh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Hu=null;function Nv(t,n,a){if(Hu===null){var r=new Map,l=Hu=new Map;l.set(a,r)}else l=Hu,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ve]||c[Nt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var v=c.getAttribute(n)||"";v=t+v;var E=r.get(v);E?E.push(c):r.set(v,[c])}}return r}function $h(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function sM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Lv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Ov(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Pv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function zv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Pv(n),t.suspenseyImages.push(n)),t=uM.bind(t),n.decode().then(t,t))}function oM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Hs(r.href),c=n.querySelector(il(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=rl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,en(c);return}c=n.ownerDocument||n,r=Dv(r),(l=Ri.get(l))&&Qh(r,l),c=c.createElement("link"),en(c);var v=c;v._p=new Promise(function(E,O){v.onload=E,v.onerror=O}),Pn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=rl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Vu=0;function lM(t,n){return t.stylesheets&&t.count===0&&Xu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Xu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Vu===0&&(Vu=62500*Ay());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Xu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Vu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Iv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Xu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function rl(){this.count--,Iv(this)}function uM(){this.imgCount--,Iv(this)}var Gu=null;function Xu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gu=new Map,n.forEach(cM,t),Gu=null,rl.call(t))}function cM(t,n){if(!(n.state.loading&4)){var a=Gu.get(t);if(a)var r=a.get(null);else{a=new Map,Gu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var v=l[c];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}l=n.instance,v=l.getAttribute("data-precedence"),c=a.get(v)||r,c===r&&a.set(null,l),a.set(v,l),this.count++,r=rl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Gs={$$typeof:lt,Provider:null,Consumer:null,_currentValue:jt,_currentValue2:jt,_threadCount:0};function fM(t,n,a,r,l,c,v,E,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ba(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ba(0),this.hiddenUpdates=Ba(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function Bv(t,n,a,r,l,c,v,E,O,Z,nt,mt){return t=new fM(t,n,a,v,O,Z,nt,mt,E),n=1,c===!0&&(n|=24),c=Qn(3,null,null,n),t.current=c,c.stateNode=t,n=pf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},_f(c),t}function Fv(t){return t?(t=ps,t):ps}function Hv(t,n,a,r,l,c){l=Fv(l),r.context===null?r.context=l:r.pendingContext=l,r=ja(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Za(t,r,n),a!==null&&(ei(a,t,n),zo(a,t,n))}function Vv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function td(t,n){Vv(t,n),(t=t.alternate)&&Vv(t,n)}function Gv(t){if(t.tag===13||t.tag===31){var n=Ar(t,67108864);n!==null&&ei(n,t,67108864),td(t,67108864)}}function Xv(t){if(t.tag===13||t.tag===31){var n=hi();n=$(n);var a=Ar(t,n);a!==null&&ei(a,t,n),td(t,n)}}var Xs=!0;function hM(t,n,a,r){var l=Tt.T;Tt.T=null;var c=Ct.p;try{Ct.p=2,ed(t,n,a,r)}finally{Ct.p=c,Tt.T=l}}function dM(t,n,a,r){var l=Tt.T;Tt.T=null;var c=Ct.p;try{Ct.p=8,ed(t,n,a,r)}finally{Ct.p=c,Tt.T=l}}function ed(t,n,a,r){if(Xs){var l=nd(r);if(l===null)zh(t,n,r,ku,a),qv(t,r);else if(mM(l,t,n,a,r))r.stopPropagation();else if(qv(t,r),n&4&&-1<pM.indexOf(t)){for(;l!==null;){var c=an(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var v=ye(c.pendingLanes);if(v!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;v;){var O=1<<31-tn(v);E.entanglements[1]|=O,v&=~O}ia(c),(ze&6)===0&&(Cu=F()+500,Jo(0))}}break;case 31:case 13:E=Ar(c,2),E!==null&&ei(E,c,2),Nu(),td(c,2)}if(c=nd(r),c===null&&zh(t,n,r,ku,a),c===l)break;l=c}l!==null&&r.stopPropagation()}else zh(t,n,r,null,a)}}function nd(t){return t=Hc(t),id(t)}var ku=null;function id(t){if(ku=null,t=Qt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ku=t,null}function kv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Bt()){case bt:return 2;case Gt:return 8;case At:case vt:return 32;case qt:return 268435456;default:return 32}default:return 32}}var ad=!1,or=null,lr=null,ur=null,sl=new Map,ol=new Map,cr=[],pM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function qv(t,n){switch(t){case"focusin":case"focusout":or=null;break;case"dragenter":case"dragleave":lr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":sl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(t,n,a,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=an(n),n!==null&&Gv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function mM(t,n,a,r,l){switch(n){case"focusin":return or=ll(or,t,n,a,r,l),!0;case"dragenter":return lr=ll(lr,t,n,a,r,l),!0;case"mouseover":return ur=ll(ur,t,n,a,r,l),!0;case"pointerover":var c=l.pointerId;return sl.set(c,ll(sl.get(c)||null,t,n,a,r,l)),!0;case"gotpointercapture":return c=l.pointerId,ol.set(c,ll(ol.get(c)||null,t,n,a,r,l)),!0}return!1}function Yv(t){var n=Qt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Rt(t.priority,function(){Xv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Rt(t.priority,function(){Xv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=nd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Fc=r,a.target.dispatchEvent(r),Fc=null}else return n=an(a),n!==null&&Gv(n),t.blockedOn=a,!1;n.shift()}return!0}function Wv(t,n,a){qu(t)&&a.delete(n)}function gM(){ad=!1,or!==null&&qu(or)&&(or=null),lr!==null&&qu(lr)&&(lr=null),ur!==null&&qu(ur)&&(ur=null),sl.forEach(Wv),ol.forEach(Wv)}function Yu(t,n){t.blockedOn===n&&(t.blockedOn=null,ad||(ad=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,gM)))}var Wu=null;function jv(t){Wu!==t&&(Wu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Wu===t&&(Wu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(id(r||a)===null)continue;break}var c=an(a);c!==null&&(t.splice(n,3),n-=3,Ff(c,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function ks(t){function n(O){return Yu(O,t)}or!==null&&Yu(or,t),lr!==null&&Yu(lr,t),ur!==null&&Yu(ur,t),sl.forEach(n),ol.forEach(n);for(var a=0;a<cr.length;a++){var r=cr[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<cr.length&&(a=cr[0],a.blockedOn===null);)Yv(a),a.blockedOn===null&&cr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],c=a[r+1],v=l[Pt]||null;if(typeof c=="function")v||jv(a);else if(v){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,v=c[Pt]||null)E=v.formAction;else if(id(l)!==null)continue}else E=v.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),jv(a)}}}function Zv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(v){return l=v})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function rd(t){this._internalRoot=t}ju.prototype.render=rd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=hi();Hv(a,r,t,n,null,null)},ju.prototype.unmount=rd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Hv(t.current,2,null,t,null,null),Nu(),n[ne]=null}};function ju(t){this._internalRoot=t}ju.prototype.unstable_scheduleHydration=function(t){if(t){var n=Q();t={blockedOn:null,target:t,priority:n};for(var a=0;a<cr.length&&n!==0&&n<cr[a].priority;a++);cr.splice(a,0,t),a===0&&Yv(t)}};var Kv=e.version;if(Kv!=="19.3.1")throw Error(s(527,Kv,"19.3.1"));Ct.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var vM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zu.isDisabled&&Zu.supportsFiber)try{de=Zu.inject(vM),He=Zu}catch{}}return cl.createRoot=function(t,n){if(!u(t))throw Error(s(299));var a=!1,r="",l=Fg,c=Hg,v=Vg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Bv(t,1,!1,null,null,a,r,null,l,c,v,Zv),t[ne]=n.current,Ph(t),new rd(n)},cl.hydrateRoot=function(t,n,a){if(!u(t))throw Error(s(299));var r=!1,l="",c=Fg,v=Hg,E=Vg,O=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=Bv(t,1,!0,n,a??null,r,l,O,c,v,E,Zv),n.context=Fv(null),a=n.current,r=hi(),r=$(r),l=ja(r),l.callback=null,Za(a,l,r),a=r,n.current.lanes=a,Di(n,a),ia(n),t[ne]=n.current,Ph(t),new ju(n)},cl.version="19.3.1",cl}var s_;function CM(){if(s_)return ld.exports;s_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ld.exports=wM(),ld.exports}var DM=CM();const o_="gCWaRhNUvfc",UM=65;let qs=null;function NM(){var o;return typeof window>"u"?Promise.reject(new Error("Window is not available")):(o=window.YT)!=null&&o.Player?Promise.resolve(window.YT):qs||(qs=new Promise((e,i)=>{const s=window.onYouTubeIframeAPIReady;if(window.onYouTubeIframeAPIReady=()=>{var f;typeof s=="function"&&s(),(f=window.YT)!=null&&f.Player?e(window.YT):(qs=null,i(new Error("YouTube IFrame API failed to initialize")))},!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){const f=document.createElement("script");f.src="https://www.youtube.com/iframe_api",f.async=!0,f.onerror=()=>{qs=null,i(new Error("Failed to load YouTube IFrame API script"))},document.head.appendChild(f)}}),qs)}class LM{constructor(){zn(this,"ctx",null);zn(this,"isEnabled",!1);zn(this,"disposed",!1);zn(this,"ytContainer",null);zn(this,"ytHost",null);zn(this,"ytPlayer",null);zn(this,"ytReady",!1);zn(this,"ytInitStarted",!1);zn(this,"ytVolumeCurrent",0);zn(this,"targetMusicVolume",UM);zn(this,"fadeFrameId",null);zn(this,"micStream",null);zn(this,"micAnalyser",null);zn(this,"micSource",null);zn(this,"micData",null);zn(this,"micActive",!1)}ensureContext(){if(typeof window>"u"||this.disposed)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx}ensureYouTubePlayer(){if(typeof document>"u"||this.disposed||this.ytInitStarted)return;this.ytInitStarted=!0;const e=document.createElement("div");e.setAttribute("aria-hidden","true"),e.style.position="fixed",e.style.width="1px",e.style.height="1px",e.style.opacity="0",e.style.pointerEvents="none",e.style.left="-9999px",e.style.top="-9999px",e.style.overflow="hidden";const i=document.createElement("div");e.appendChild(i),document.body.appendChild(e),this.ytContainer=e,this.ytHost=i,NM().then(s=>{this.disposed||!this.ytHost||(this.ytPlayer=new s.Player(this.ytHost,{width:1,height:1,videoId:o_,playerVars:{autoplay:0,controls:0,disablekb:1,fs:0,loop:1,playlist:o_,start:0,modestbranding:1,playsinline:1,rel:0,origin:window.location.origin},events:{onReady:u=>{this.disposed||(this.ytReady=!0,u.target.setVolume(0),this.ytVolumeCurrent=0,this.isEnabled&&(u.target.unMute(),u.target.seekTo(0,!0),u.target.playVideo(),this.fadeYouTubeVolume(this.targetMusicVolume,650)))},onStateChange:u=>{this.disposed||u.data===s.PlayerState.ENDED&&this.isEnabled&&(u.target.seekTo(0,!0),u.target.playVideo())}}}))}).catch(()=>{this.ytInitStarted=!1})}cancelFade(){this.fadeFrameId!==null&&(cancelAnimationFrame(this.fadeFrameId),this.fadeFrameId=null)}fadeYouTubeVolume(e,i,s){this.cancelFade();const u=Math.max(0,Math.min(100,e));if(!this.ytReady||!this.ytPlayer){this.ytVolumeCurrent=u,s==null||s();return}const f=this.ytVolumeCurrent,h=performance.now(),d=p=>{if(this.disposed||!this.ytPlayer){this.fadeFrameId=null;return}const m=Math.min(1,(p-h)/Math.max(1,i)),_=m*m*(3-2*m),g=f+(u-f)*_;this.ytVolumeCurrent=g,this.ytPlayer.setVolume(Math.round(g)),m<1?this.fadeFrameId=requestAnimationFrame(d):(this.fadeFrameId=null,s==null||s())};this.fadeFrameId=requestAnimationFrame(d)}setMusicVolume(e){const i=Math.max(0,Math.min(100,e));this.targetMusicVolume=i,this.isEnabled&&this.ytReady&&this.ytPlayer&&(this.cancelFade(),this.ytVolumeCurrent=i,this.ytPlayer.setVolume(Math.round(i)))}async setEnabled(e){return this.disposed?!1:(this.isEnabled=e,e?(this.ensureYouTubePlayer(),this.ytReady&&this.ytPlayer&&(this.ytPlayer.unMute(),this.ytPlayer.playVideo(),this.fadeYouTubeVolume(this.targetMusicVolume,650)),!0):(this.ytReady&&this.ytPlayer&&this.fadeYouTubeVolume(0,480,()=>{!this.isEnabled&&this.ytPlayer&&this.ytPlayer.pauseVideo()}),!1))}playChapterChime(e){}playShockwavePulse(e=.7){}async setMicReactive(e){var s;if(!e)return this.stopMic(),!1;const i=this.ensureContext();if(!i||!((s=navigator.mediaDevices)!=null&&s.getUserMedia))return!1;try{i.state==="suspended"&&await i.resume();const u=await navigator.mediaDevices.getUserMedia({audio:!0});return this.disposed?(u.getTracks().forEach(f=>f.stop()),!1):(this.micStream=u,this.micSource=i.createMediaStreamSource(u),this.micAnalyser=i.createAnalyser(),this.micAnalyser.fftSize=256,this.micAnalyser.smoothingTimeConstant=.82,this.micSource.connect(this.micAnalyser),this.micData=new Uint8Array(new ArrayBuffer(this.micAnalyser.frequencyBinCount)),this.micActive=!0,!0)}catch{return this.stopMic(),!1}}getAudioLevel(){if(!this.micActive||!this.micAnalyser||!this.micData)return 0;this.micAnalyser.getByteFrequencyData(this.micData);let e=0;const i=Math.min(48,this.micData.length);for(let s=0;s<i;s++)e+=this.micData[s];return Math.min(1,e/(i*165))}stopMic(){this.micActive=!1,this.micSource&&(this.micSource.disconnect(),this.micSource=null),this.micStream&&(this.micStream.getTracks().forEach(e=>e.stop()),this.micStream=null),this.micAnalyser=null,this.micData=null}dispose(){if(this.disposed=!0,this.isEnabled=!1,this.cancelFade(),this.stopMic(),this.ytPlayer){try{this.ytPlayer.destroy()}catch{}this.ytPlayer=null}this.ytReady=!1,this.ytInitStarted=!1,this.ytContainer&&this.ytContainer.parentNode&&this.ytContainer.parentNode.removeChild(this.ytContainer),this.ytContainer=null,this.ytHost=null,this.ctx&&(this.ctx.close(),this.ctx=null)}}/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),PM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),l_=o=>{const e=PM(o);return e.charAt(0).toUpperCase()+e.slice(1)},lx=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),zM=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var IM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=se.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:u="",children:f,iconNode:h,...d},p)=>se.createElement("svg",{ref:p,...IM,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:lx("lucide",u),...!f&&!zM(d)&&{"aria-hidden":"true"},...d},[...h.map(([m,_])=>se.createElement(m,_)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sa=(o,e)=>{const i=se.forwardRef(({className:s,...u},f)=>se.createElement(BM,{ref:f,iconNode:e,className:lx(`lucide-${OM(l_(o))}`,`lucide-${o}`,s),...u}));return i.displayName=l_(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}],["path",{d:"M18.89 13.23A7.12 7.12 0 0 0 19 12v-2",key:"80xlxr"}],["path",{d:"M5 10v2a7 7 0 0 0 12 5",key:"p2k8kg"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33",key:"1gzdoj"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12",key:"r2i35w"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]],HM=sa("mic-off",FM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",key:"131961"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]],GM=sa("mic",VM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],kM=sa("pause",XM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],YM=sa("play",qM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],ux=sa("rotate-ccw",WM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],ZM=sa("sliders-horizontal",jM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],QM=sa("sparkles",KM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],$M=sa("volume-2",JM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],eE=sa("volume-x",tE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],iE=sa("x",nE),Xd=[{id:"chrome",name:"Quicksilver Chrome",coreHex:"#ffffff",midHex:"#c6cdd8",edgeHex:"#636d7c",duneHex:"#8d96a5",swatch:"linear-gradient(135deg, #ffffff 0%, #aeb7c4 52%, #4e5664 100%)"},{id:"platinum",name:"Liquid Platinum",coreHex:"#faf9f5",midHex:"#d5d2ca",edgeHex:"#7d7a72",duneHex:"#9a968e",swatch:"linear-gradient(135deg, #faf9f5 0%, #c8c4b9 52%, #66635c 100%)"},{id:"sapphire",name:"Cold Sapphire",coreHex:"#f4f8ff",midHex:"#b8cbe6",edgeHex:"#5b7191",duneHex:"#7d92b0",swatch:"linear-gradient(135deg, #f4f8ff 0%, #9ab4d6 52%, #475a78 100%)"},{id:"mercury",name:"Warm Mercury",coreHex:"#fff9f2",midHex:"#d8ccc0",edgeHex:"#827366",duneHex:"#9d8f82",swatch:"linear-gradient(135deg, #fff9f2 0%, #cabcae 52%, #66594e 100%)"}],yn=[{index:0,code:"00",label:"BEGIN",headline:"Before form,",headlineItalic:"tension.",sublabel:"00 / AWAKENING — LIQUID SILVER KNOT",caption:"18,000 suspended nodes suspended in a quiet gravitational well.",camera:{yaw:.25,pitch:.16,distance:10.4,targetY:.1},noteFreq:220},{index:1,code:"01",label:"SPIRAL",headline:"Centrifugal",headlineItalic:"memory.",sublabel:"01 / SPIRAL — LOGARITHMIC ARMS",caption:"Angular momentum fans the core into five sweeping Fibonacci streams.",camera:{yaw:.65,pitch:.56,distance:11.4,targetY:0},noteFreq:261.63},{index:2,code:"02",label:"HELIX",headline:"Two currents,",headlineItalic:"one axis.",sublabel:"02 / HELIX — INTERTWINED LATTICE",caption:"Paired silver filaments braid upward, bound by resonant harmonic rungs.",camera:{yaw:-.55,pitch:.08,distance:10.8,targetY:.15},noteFreq:293.66},{index:3,code:"03",label:"DRIFT",headline:"Weightless",headlineItalic:"currents.",sublabel:"03 / DRIFT — NEBULA RIBBON",caption:"Matter shears along a laminar wind curve, fading into specular dust.",camera:{yaw:-.18,pitch:.24,distance:11.8,targetY:.1},noteFreq:329.63},{index:4,code:"04",label:"SAND",headline:"Measured in",headlineItalic:"quiet waves.",sublabel:"04 / SAND — STRATIFIED DUNES",caption:"Time settles into layered ridges suspended above a breathing horizon.",camera:{yaw:.38,pitch:.32,distance:11.2,targetY:-.1},noteFreq:392},{index:5,code:"05",label:"LOOP",headline:"Endings fold",headlineItalic:"into start.",sublabel:"05 / LOOP — CONTINUOUS MÖBIUS",caption:"A single edge twisted through space, returning seamlessly to zero.",camera:{yaw:0,pitch:.22,distance:10.2,targetY:.1},noteFreq:440}],Hi=18e3,Sc=140,yc=80,aE=Sc*yc,ml=3500,rE=Hi+aE+ml,sE=[{id:"repel",label:"Repel"},{id:"attract",label:"Attract"},{id:"vortex",label:"Vortex"},{id:"ripple",label:"Ripple"}];function oE({open:o,chapter:e,telemetry:i,interactionMode:s,wheelMode:u,palette:f,turbulence:h,duneHeight:d,morphSpeed:p,pointGlow:m,spinSpeed:_,musicVolume:g,autoPlay:x,exploded:M,micReactive:b,onClose:w,onSelectChapter:y,onChangeInteractionMode:S,onChangeWheelMode:z,onChangePalette:L,onChangeTurbulence:U,onChangeDuneHeight:Y,onChangeMorphSpeed:G,onChangePointGlow:P,onChangeSpinSpeed:V,onChangeMusicVolume:D,onToggleAutoPlay:R,onToggleExplode:B,onResetOrbit:ct,onToggleMic:st}){return ht.jsx("aside",{"aria-label":"Lab Controls","aria-hidden":!o,className:`fixed top-0 right-0 z-30 h-full w-[min(320px,92vw)] border-l border-white/12 bg-[#06060a]/78 backdrop-blur-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${o?"translate-x-0":"translate-x-full pointer-events-none"}`,children:ht.jsxs("div",{className:"flex h-full flex-col",children:[ht.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 px-5 py-4",children:[ht.jsxs("div",{className:"flex items-center gap-2.5",children:[ht.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-white/85 shadow-[0_0_8px_rgba(255,255,255,0.9)]"}),ht.jsx("span",{className:"font-mono-tech text-[10px] font-medium tracking-[0.26em] text-white/90",children:"QUICKSILVER LAB"})]}),ht.jsx("button",{type:"button",onClick:w,className:"rounded-full p-1 text-white/55 hover:bg-white/10 hover:text-white transition-colors cursor-pointer","aria-label":"Close Lab drawer",children:ht.jsx(iE,{className:"h-3.5 w-3.5"})})]}),ht.jsxs("div",{className:"qs-scroll flex-1 overflow-y-auto px-5 py-5 space-y-6",children:[ht.jsxs("section",{children:[ht.jsx("div",{className:"mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42",children:"TELEMETRY"}),ht.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[ht.jsxs("div",{className:"rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2",children:[ht.jsx("div",{className:"font-mono-tech text-[8px] tracking-[0.2em] text-white/40",children:"FPS"}),ht.jsx("div",{className:"mt-0.5 font-mono-tech text-[13px] font-medium text-white/92 tabular-nums",children:i.fps})]}),ht.jsxs("div",{className:"rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2",children:[ht.jsx("div",{className:"font-mono-tech text-[8px] tracking-[0.2em] text-white/40",children:"NODES"}),ht.jsx("div",{className:"mt-0.5 font-mono-tech text-[13px] font-medium text-white/92 tabular-nums",children:rE.toLocaleString()})]}),ht.jsxs("div",{className:"rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2",children:[ht.jsx("div",{className:"font-mono-tech text-[8px] tracking-[0.2em] text-white/40",children:"MORPH"}),ht.jsxs("div",{className:"mt-0.5 font-mono-tech text-[13px] font-medium text-white/92 tabular-nums",children:[i.morphPercent,"%"]})]})]})]}),ht.jsxs("section",{children:[ht.jsx("div",{className:"mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42",children:"POINTER FIELD"}),ht.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:sE.map(ot=>{const lt=s===ot.id;return ht.jsx("button",{type:"button",onClick:()=>S(ot.id),className:`rounded-md border px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] transition-all cursor-pointer ${lt?"border-white/45 bg-white/16 text-white":"border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white/90"}`,children:ot.label},ot.id)})})]}),ht.jsxs("section",{children:[ht.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[ht.jsx("span",{className:"font-mono-tech text-[9px] tracking-[0.24em] text-white/42",children:"CHAPTER"}),ht.jsxs("span",{className:"font-mono-tech text-[10px] tracking-[0.16em] text-white/85",children:[yn[e].code," · ",yn[e].label]})]}),ht.jsx("input",{type:"range",min:0,max:5,step:1,value:e,onChange:ot=>y(Number(ot.target.value)),className:"qs-slider","aria-label":"Chapter scrubber"}),ht.jsx("div",{className:"mt-1 flex justify-between font-mono-tech text-[8px] text-white/35",children:yn.map(ot=>ht.jsx("button",{type:"button",onClick:()=>y(ot.index),className:`cursor-pointer transition-colors ${e===ot.index?"text-white":"hover:text-white/75"}`,children:ot.code},ot.code))})]}),ht.jsxs("section",{className:"space-y-3.5",children:[ht.jsx("div",{className:"font-mono-tech text-[9px] tracking-[0.24em] text-white/42",children:"PARAMETERS"}),ht.jsx(Ys,{label:"Turbulence",value:h,min:0,max:1,step:.01,display:`${Math.round(h*100)}%`,onChange:U}),ht.jsx(Ys,{label:"Dune Height",value:d,min:0,max:1.4,step:.01,display:d.toFixed(2),onChange:Y}),ht.jsx(Ys,{label:"Morph Speed",value:p,min:.1,max:1.6,step:.02,display:`${p.toFixed(2)}x`,onChange:G}),ht.jsx(Ys,{label:"Point Glow",value:m,min:.1,max:1.2,step:.01,display:m.toFixed(2),onChange:P}),ht.jsx(Ys,{label:"Spin Speed",value:_,min:0,max:1.5,step:.01,display:`${_.toFixed(2)}x`,onChange:V}),ht.jsx(Ys,{label:"Music Volume",value:g,min:0,max:100,step:1,display:`${Math.round(g)}%`,onChange:D})]}),ht.jsxs("section",{className:"space-y-2",children:[ht.jsx("div",{className:"mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42",children:"ACTIONS"}),ht.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[ht.jsxs("button",{type:"button",onClick:R,className:`flex items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 font-mono-tech text-[9.5px] tracking-[0.16em] transition-all cursor-pointer ${x?"border-white/45 bg-white/16 text-white":"border-white/12 bg-white/[0.02] text-white/65 hover:border-white/30 hover:text-white"}`,children:[x?ht.jsx(kM,{className:"h-3 w-3"}):ht.jsx(YM,{className:"h-3 w-3"}),ht.jsx("span",{children:"AUTO-PLAY"})]}),ht.jsxs("button",{type:"button",onClick:B,className:`flex items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 font-mono-tech text-[9.5px] tracking-[0.16em] transition-all cursor-pointer ${M?"border-white/45 bg-white/16 text-white":"border-white/12 bg-white/[0.02] text-white/65 hover:border-white/30 hover:text-white"}`,children:[ht.jsx(QM,{className:"h-3 w-3"}),ht.jsx("span",{children:M?"REFORM":"EXPLODE"})]})]}),ht.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[ht.jsxs("button",{type:"button",onClick:st,className:`flex items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 font-mono-tech text-[9.5px] tracking-[0.16em] transition-all cursor-pointer ${b?"border-white/45 bg-white/16 text-white":"border-white/12 bg-white/[0.02] text-white/65 hover:border-white/30 hover:text-white"}`,children:[b?ht.jsx(GM,{className:"h-3 w-3"}):ht.jsx(HM,{className:"h-3 w-3"}),ht.jsx("span",{children:"MIC"})]}),ht.jsxs("button",{type:"button",onClick:ct,className:"flex items-center justify-center gap-1.5 rounded-md border border-white/12 bg-white/[0.02] px-2.5 py-2 font-mono-tech text-[9.5px] tracking-[0.16em] text-white/65 transition-all hover:border-white/30 hover:text-white cursor-pointer",children:[ht.jsx(ux,{className:"h-3 w-3"}),ht.jsx("span",{children:"RESET"})]})]})]}),ht.jsxs("section",{children:[ht.jsx("div",{className:"mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42",children:"SCROLL WHEEL"}),ht.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:["chapters","zoom"].map(ot=>{const lt=u===ot;return ht.jsx("button",{type:"button",onClick:()=>z(ot),className:`rounded-md border px-2.5 py-1.5 font-mono-tech text-[9.5px] uppercase tracking-[0.18em] transition-all cursor-pointer ${lt?"border-white/45 bg-white/16 text-white":"border-white/10 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white"}`,children:ot},ot)})})]}),ht.jsxs("section",{children:[ht.jsx("div",{className:"mb-2.5 font-mono-tech text-[9px] tracking-[0.24em] text-white/42",children:"PALETTE"}),ht.jsx("div",{className:"space-y-1.5",children:Xd.map(ot=>{const lt=f===ot.id;return ht.jsxs("button",{type:"button",onClick:()=>L(ot.id),className:`flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left transition-all cursor-pointer ${lt?"border-white/45 bg-white/12 text-white":"border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25 hover:text-white/90"}`,children:[ht.jsx("span",{className:"h-3.5 w-3.5 shrink-0 rounded-full border border-white/25",style:{background:ot.swatch}}),ht.jsx("span",{className:"font-mono-tech text-[10px] tracking-[0.12em]",children:ot.name})]},ot.id)})})]})]}),ht.jsx("div",{className:"border-t border-white/10 px-5 py-3 font-mono-tech text-[8.5px] tracking-[0.16em] text-white/38",children:"0–5 JUMP · ARROWS STEP · SPACE PLAY · E EXPLODE · R RESET · S SOUND · L LAB"})]})})}function Ys({label:o,value:e,min:i,max:s,step:u,display:f,onChange:h}){return ht.jsxs("div",{children:[ht.jsxs("div",{className:"flex items-center justify-between font-mono-tech text-[9.5px] tracking-[0.14em]",children:[ht.jsx("span",{className:"text-white/62",children:o}),ht.jsx("span",{className:"text-white/88 tabular-nums",children:f})]}),ht.jsx("input",{type:"range",min:i,max:s,step:u,value:e,onChange:d=>h(Number(d.target.value)),className:"qs-slider","aria-label":o})]})}function lE({chapter:o,soundOn:e,labOpen:i,onSelectChapter:s,onToggleSound:u,onToggleLab:f,onReplayLoop:h}){const d=yn[o]??yn[0],p=o===yn.length-1;return ht.jsxs("div",{className:"pointer-events-none fixed inset-0 z-10 flex flex-col justify-between p-5 sm:p-8",children:[ht.jsxs("header",{className:"flex items-center justify-between gap-4",children:[ht.jsxs("button",{type:"button",onClick:()=>s(0),className:"pointer-events-auto group flex items-center gap-3 text-left focus:outline-none","aria-label":"Quicksilver home",children:[ht.jsxs("svg",{width:"28",height:"14",viewBox:"0 0 28 14",fill:"none",className:"text-white/90 transition-transform duration-500 group-hover:scale-105","aria-hidden":"true",children:[ht.jsx("path",{d:"M7 11.2C4.24 11.2 2 9.32 2 7C2 4.68 4.24 2.8 7 2.8C10.5 2.8 12.6 5.6 14 7C15.4 8.4 17.5 11.2 21 11.2C23.76 11.2 26 9.32 26 7C26 4.68 23.76 2.8 21 2.8C17.5 2.8 15.4 5.6 14 7",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round"}),ht.jsx("path",{d:"M14 7C12.6 8.4 10.5 11.2 7 11.2",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeOpacity:"0.45"})]}),ht.jsx("span",{className:"font-mono-tech text-[11px] font-medium tracking-[0.28em] text-white/90 group-hover:text-white transition-colors",children:"QUICKSILVER"})]}),ht.jsxs("div",{className:"pointer-events-auto flex items-center gap-2",children:[ht.jsxs("button",{type:"button",onClick:u,className:`flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] backdrop-blur-md transition-all duration-300 cursor-pointer ${e?"border-white/40 bg-white/14 text-white shadow-[0_0_20px_rgba(255,255,255,0.12)]":"border-white/14 bg-black/30 text-white/70 hover:border-white/30 hover:text-white"}`,"aria-pressed":e,title:"Toggle sound (S)",children:[e?ht.jsx($M,{className:"h-3 w-3"}):ht.jsx(eE,{className:"h-3 w-3"}),ht.jsx("span",{className:"hidden sm:inline",children:"SOUND"})]}),ht.jsxs("button",{type:"button",onClick:f,className:`flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] backdrop-blur-md transition-all duration-300 cursor-pointer ${i?"border-white/45 bg-white/16 text-white shadow-[0_0_22px_rgba(255,255,255,0.15)]":"border-white/14 bg-black/30 text-white/75 hover:border-white/30 hover:text-white"}`,"aria-expanded":i,title:"Toggle Lab Drawer (L)",children:[ht.jsx(ZM,{className:"h-3 w-3"}),ht.jsx("span",{children:"LAB"})]})]})]}),ht.jsx("nav",{"aria-label":"Chapters",className:"pointer-events-auto fixed right-5 sm:right-8 top-1/2 -translate-y-1/2 z-10 hidden sm:flex flex-col items-end gap-3",children:yn.map(m=>{const _=m.index===o;return ht.jsxs("button",{type:"button",onClick:()=>s(m.index),className:"group flex items-center gap-3 py-0.5 cursor-pointer focus:outline-none","aria-current":_?"step":void 0,title:`${m.code} ${m.label}`,children:[ht.jsx("span",{className:`font-mono-tech text-[9px] tracking-[0.22em] transition-all duration-300 ${_?"text-white opacity-100 translate-x-0":"text-white/40 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"}`,children:m.label}),ht.jsx("span",{className:`font-mono-tech text-[9px] tracking-[0.14em] transition-colors duration-300 ${_?"text-white":"text-white/35 group-hover:text-white/75"}`,children:m.code}),ht.jsx("span",{className:`block h-px transition-all duration-500 ease-out ${_?"w-8 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]":"w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60"}`})]},m.code)})}),ht.jsx("div",{className:"pointer-events-none fixed inset-x-0 bottom-[13vh] sm:bottom-[14vh] flex flex-col items-center text-center px-6",children:ht.jsxs("div",{className:"max-w-2xl",children:[ht.jsx("p",{className:"animate-rack-focus-sub font-mono-tech text-[10px] sm:text-[10.5px] font-light tracking-[0.28em] text-white/58 uppercase mb-3",children:d.sublabel}),ht.jsxs("h1",{className:"animate-rack-focus font-serif-editorial text-[clamp(2.85rem,7.2vw,5.4rem)] leading-[0.94] tracking-[-0.015em] text-white/95 drop-shadow-[0_4px_28px_rgba(0,0,0,0.65)]",children:[d.headline," ",ht.jsx("span",{className:"italic text-white/88",children:d.headlineItalic})]}),ht.jsx("p",{className:"animate-rack-focus-sub mx-auto mt-3.5 max-w-md font-mono-tech text-[10.5px] font-light leading-relaxed tracking-[0.06em] text-white/52",children:d.caption}),p&&ht.jsx("div",{className:"animate-rack-focus-sub pointer-events-auto mt-6 flex justify-center",children:ht.jsxs("button",{type:"button",onClick:h,className:"group flex items-center gap-2.5 rounded-full border border-white/28 bg-black/35 px-5 py-2 font-mono-tech text-[10px] tracking-[0.26em] text-white/90 backdrop-blur-md transition-all duration-300 hover:border-white/65 hover:bg-white/12 hover:text-white cursor-pointer",children:[ht.jsx(ux,{className:"h-3 w-3 transition-transform duration-500 group-hover:-rotate-180"}),ht.jsx("span",{children:"REPLAY THE LOOP"})]})})]},d.code)}),ht.jsxs("footer",{className:"flex items-end justify-between",children:[ht.jsxs("div",{className:"flex items-baseline gap-2 font-mono-tech text-[11px] tracking-[0.2em]",children:[ht.jsx("span",{className:"text-white/95 font-medium",children:d.code}),ht.jsx("span",{className:"text-white/28",children:"/"}),ht.jsx("span",{className:"text-white/42",children:"05"}),ht.jsx("span",{className:"ml-2 hidden sm:inline text-[9px] tracking-[0.24em] text-white/38",children:d.label})]}),ht.jsxs("div",{className:"hidden md:flex flex-col items-center gap-2 text-white/42",children:[ht.jsx("span",{className:"font-mono-tech text-[9px] tracking-[0.24em]",children:o===0?"SCROLL · DRAG · CLICK":"ARROWS · SPACE · E · R"}),o===0&&ht.jsx("span",{className:"animate-scroll-cue block h-5 w-px bg-gradient-to-b from-white/70 to-transparent"})]}),ht.jsx("div",{className:"pointer-events-auto flex sm:hidden items-center gap-1.5",children:yn.map(m=>{const _=m.index===o;return ht.jsx("button",{type:"button",onClick:()=>s(m.index),className:`h-1 rounded-full transition-all duration-300 cursor-pointer ${_?"w-5 bg-white":"w-1.5 bg-white/30"}`,"aria-label":`Chapter ${m.code} ${m.label}`},m.code)})}),ht.jsx("div",{className:"hidden sm:block text-right font-mono-tech text-[9px] tracking-[0.22em] text-white/32",children:"32,700 NODES"})]})]})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lp="177",uE=0,u_=1,cE=2,cx=1,fE=2,wa=3,Mr=0,ni=1,Ca=2,Sr=0,uo=1,vl=2,c_=3,f_=4,hE=5,Qr=100,dE=101,pE=102,mE=103,gE=104,vE=200,_E=201,xE=202,SE=203,kd=204,qd=205,yE=206,ME=207,EE=208,TE=209,bE=210,AE=211,RE=212,wE=213,CE=214,Yd=0,Wd=1,jd=2,ho=3,Zd=4,Kd=5,Qd=6,Jd=7,fx=0,DE=1,UE=2,yr=0,NE=1,LE=2,OE=3,PE=4,zE=5,IE=6,BE=7,hx=300,po=301,mo=302,$d=303,tp=304,Uc=306,ep=1e3,$r=1001,np=1002,Xi=1003,FE=1004,Ku=1005,ra=1006,hd=1007,ts=1008,Oa=1009,dx=1010,px=1011,Sl=1012,Op=1013,ns=1014,Da=1015,bl=1016,Pp=1017,zp=1018,yl=1020,mx=35902,gx=1021,vx=1022,Gi=1023,Ml=1026,El=1027,_x=1028,Ip=1029,xx=1030,Bp=1031,Fp=1033,Mc=33776,Ec=33777,Tc=33778,bc=33779,ip=35840,ap=35841,rp=35842,sp=35843,op=36196,lp=37492,up=37496,cp=37808,fp=37809,hp=37810,dp=37811,pp=37812,mp=37813,gp=37814,vp=37815,_p=37816,xp=37817,Sp=37818,yp=37819,Mp=37820,Ep=37821,Ac=36492,Tp=36494,bp=36495,Sx=36283,Ap=36284,Rp=36285,wp=36286,HE=3200,VE=3201,GE=0,XE=1,xr="",vi="srgb",go="srgb-linear",wc="linear",je="srgb",Ws=7680,h_=519,kE=512,qE=513,YE=514,yx=515,WE=516,jE=517,ZE=518,KE=519,d_=35044,p_="300 es",Ua=2e3,Cc=2001;class _o{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const u=s[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let m_=1234567;const _l=Math.PI/180,Tl=180/Math.PI;function xo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]).toLowerCase()}function De(o,e,i){return Math.max(e,Math.min(i,o))}function Hp(o,e){return(o%e+e)%e}function QE(o,e,i,s,u){return s+(o-e)*(u-s)/(i-e)}function JE(o,e,i){return o!==e?(i-o)/(e-o):0}function xl(o,e,i){return(1-i)*o+i*e}function $E(o,e,i,s){return xl(o,e,1-Math.exp(-i*s))}function tT(o,e=1){return e-Math.abs(Hp(o,e*2)-e)}function eT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function nT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function iT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function aT(o,e){return o+Math.random()*(e-o)}function rT(o){return o*(.5-Math.random())}function sT(o){o!==void 0&&(m_=o);let e=m_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function oT(o){return o*_l}function lT(o){return o*Tl}function uT(o){return(o&o-1)===0&&o!==0}function cT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function fT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function hT(o,e,i,s,u){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),m=f((e+s)/2),_=h((e+s)/2),g=f((e-s)/2),x=h((e-s)/2),M=f((s-e)/2),b=h((s-e)/2);switch(u){case"XYX":o.set(d*_,p*g,p*x,d*m);break;case"YZY":o.set(p*x,d*_,p*g,d*m);break;case"ZXZ":o.set(p*g,p*x,d*_,d*m);break;case"XZX":o.set(d*_,p*b,p*M,d*m);break;case"YXY":o.set(p*M,d*_,p*b,d*m);break;case"ZYZ":o.set(p*b,p*M,d*_,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function oo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const pi={DEG2RAD:_l,RAD2DEG:Tl,generateUUID:xo,clamp:De,euclideanModulo:Hp,mapLinear:QE,inverseLerp:JE,lerp:xl,damp:$E,pingpong:tT,smoothstep:eT,smootherstep:nT,randInt:iT,randFloat:aT,randFloatSpread:rT,seededRandom:sT,degToRad:oT,radToDeg:lT,isPowerOfTwo:uT,ceilPowerOfTwo:cT,floorPowerOfTwo:fT,setQuaternionFromProperEuler:hT,normalize:jn,denormalize:oo};class qe{constructor(e=0,i=0){qe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6],this.y=u[1]*i+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(De(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(De(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*u+e.x,this.y=f*u+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Al{constructor(e=0,i=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=u}static slerpFlat(e,i,s,u,f,h,d){let p=s[u+0],m=s[u+1],_=s[u+2],g=s[u+3];const x=f[h+0],M=f[h+1],b=f[h+2],w=f[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=_,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=b,e[i+3]=w;return}if(g!==w||p!==x||m!==M||_!==b){let y=1-d;const S=p*x+m*M+_*b+g*w,z=S>=0?1:-1,L=1-S*S;if(L>Number.EPSILON){const Y=Math.sqrt(L),G=Math.atan2(Y,S*z);y=Math.sin(y*G)/Y,d=Math.sin(d*G)/Y}const U=d*z;if(p=p*y+x*U,m=m*y+M*U,_=_*y+b*U,g=g*y+w*U,y===1-d){const Y=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=Y,m*=Y,_*=Y,g*=Y}}e[i]=p,e[i+1]=m,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,u,f,h){const d=s[u],p=s[u+1],m=s[u+2],_=s[u+3],g=f[h],x=f[h+1],M=f[h+2],b=f[h+3];return e[i]=d*b+_*g+p*M-m*x,e[i+1]=p*b+_*x+m*g-d*M,e[i+2]=m*b+_*M+d*x-p*g,e[i+3]=_*b-d*g-p*x-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,u){return this._x=e,this._y=i,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(u/2),g=d(f/2),x=p(s/2),M=p(u/2),b=p(f/2);switch(h){case"XYZ":this._x=x*_*g+m*M*b,this._y=m*M*g-x*_*b,this._z=m*_*b+x*M*g,this._w=m*_*g-x*M*b;break;case"YXZ":this._x=x*_*g+m*M*b,this._y=m*M*g-x*_*b,this._z=m*_*b-x*M*g,this._w=m*_*g+x*M*b;break;case"ZXY":this._x=x*_*g-m*M*b,this._y=m*M*g+x*_*b,this._z=m*_*b+x*M*g,this._w=m*_*g-x*M*b;break;case"ZYX":this._x=x*_*g-m*M*b,this._y=m*M*g+x*_*b,this._z=m*_*b-x*M*g,this._w=m*_*g+x*M*b;break;case"YZX":this._x=x*_*g+m*M*b,this._y=m*M*g+x*_*b,this._z=m*_*b-x*M*g,this._w=m*_*g-x*M*b;break;case"XZY":this._x=x*_*g-m*M*b,this._y=m*M*g-x*_*b,this._z=m*_*b+x*M*g,this._w=m*_*g+x*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],u=i[4],f=i[8],h=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],x=s+d+g;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(_-p)*M,this._y=(f-m)*M,this._z=(h-u)*M}else if(s>d&&s>g){const M=2*Math.sqrt(1+s-d-g);this._w=(_-p)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+m)/M}else if(d>g){const M=2*Math.sqrt(1+d-s-g);this._w=(f-m)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(p+_)/M}else{const M=2*Math.sqrt(1+g-s-d);this._w=(h-u)/M,this._x=(f+m)/M,this._y=(p+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(De(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,i/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,u=e._y,f=e._z,h=e._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+h*d+u*m-f*p,this._y=u*_+h*p+f*d-s*m,this._z=f*_+h*m+s*p-u*d,this._w=h*_-s*d-u*p-f*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*u+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,d),g=Math.sin((1-i)*_)/m,x=Math.sin(i*_)/m;return this._w=h*g+this._w*x,this._x=s*g+this._x*x,this._y=u*g+this._y*x,this._z=f*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,s=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(g_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(g_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*u,this.y=f[1]*i+f[4]*s+f[7]*u,this.z=f[2]*i+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,u=this.z,f=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*u-d*s),_=2*(d*i-f*u),g=2*(f*s-h*i);return this.x=i+p*m+h*g-d*_,this.y=s+p*_+d*m-f*g,this.z=u+p*g+f*_-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*u,this.y=f[1]*i+f[5]*s+f[9]*u,this.z=f[2]*i+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(De(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,u=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=u*p-f*d,this.y=f*h-s*p,this.z=s*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(De(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return i*i+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const u=Math.sin(i)*e;return this.x=u*Math.sin(s),this.y=Math.cos(i)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dd=new at,g_=new Al;class ve{constructor(e,i,s,u,f,h,d,p,m){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,h,d,p,m)}set(e,i,s,u,f,h,d,p,m){const _=this.elements;return _[0]=e,_[1]=u,_[2]=d,_[3]=i,_[4]=f,_[5]=p,_[6]=s,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],_=s[4],g=s[7],x=s[2],M=s[5],b=s[8],w=u[0],y=u[3],S=u[6],z=u[1],L=u[4],U=u[7],Y=u[2],G=u[5],P=u[8];return f[0]=h*w+d*z+p*Y,f[3]=h*y+d*L+p*G,f[6]=h*S+d*U+p*P,f[1]=m*w+_*z+g*Y,f[4]=m*y+_*L+g*G,f[7]=m*S+_*U+g*P,f[2]=x*w+M*z+b*Y,f[5]=x*y+M*L+b*G,f[8]=x*S+M*U+b*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8];return i*h*_-i*d*m-s*f*_+s*d*p+u*f*m-u*h*p}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=_*h-d*m,x=d*p-_*f,M=m*f-h*p,b=i*g+s*x+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=g*w,e[1]=(u*m-_*s)*w,e[2]=(d*s-u*h)*w,e[3]=x*w,e[4]=(_*i-u*p)*w,e[5]=(u*f-d*i)*w,e[6]=M*w,e[7]=(s*p-m*i)*w,e[8]=(h*i-s*f)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,u,f,h,d){const p=Math.cos(f),m=Math.sin(f);return this.set(s*p,s*m,-s*(p*h+m*d)+h+e,-u*m,u*p,-u*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(pd.makeScale(e,i)),this}rotate(e){return this.premultiply(pd.makeRotation(-e)),this}translate(e,i){return this.premultiply(pd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<9;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pd=new ve;function Mx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Dc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function dT(){const o=Dc("canvas");return o.style.display="block",o}const v_={};function co(o){o in v_||(v_[o]=!0,console.warn(o))}function pT(o,e,i){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function mT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const __=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),x_=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vT(){const o={enabled:!0,workingColorSpace:go,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===je&&(u.r=La(u.r),u.g=La(u.g),u.b=La(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===je&&(u.r=fo(u.r),u.g=fo(u.g),u.b=fo(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===xr?wc:this.spaces[u].transfer},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[go]:{primaries:e,whitePoint:s,transfer:wc,toXYZ:__,fromXYZ:x_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:s,transfer:je,toXYZ:__,fromXYZ:x_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),o}const Pe=vT();function La(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function fo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let js;class _T{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{js===void 0&&(js=Dc("canvas")),js.width=e.width,js.height=e.height;const u=js.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),s=js}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Dc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=La(f[h]/255)*255;return s.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(La(i[s]/255)*255):i[s]=La(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xT=0;class Vp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(md(u[h].image)):f.push(md(u[h]))}else f=md(u);s.url=f}return i||(e.images[this.uuid]=s),s}}function md(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?_T.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ST=0;const gd=new at;class ii extends _o{constructor(e=ii.DEFAULT_IMAGE,i=ii.DEFAULT_MAPPING,s=$r,u=$r,f=ra,h=ts,d=Gi,p=Oa,m=ii.DEFAULT_ANISOTROPY,_=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=xo(),this.name="",this.source=new Vp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ep:e.x=e.x-Math.floor(e.x);break;case $r:e.x=e.x<0?0:1;break;case np:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ep:e.y=e.y-Math.floor(e.y);break;case $r:e.y=e.y<0?0:1;break;case np:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=hx;ii.DEFAULT_ANISOTROPY=1;class nn{constructor(e=0,i=0,s=0,u=1){nn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,u){return this.x=e,this.y=i,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,u,f;const p=e.elements,m=p[0],_=p[4],g=p[8],x=p[1],M=p[5],b=p[9],w=p[2],y=p[6],S=p[10];if(Math.abs(_-x)<.01&&Math.abs(g-w)<.01&&Math.abs(b-y)<.01){if(Math.abs(_+x)<.1&&Math.abs(g+w)<.1&&Math.abs(b+y)<.1&&Math.abs(m+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,U=(M+1)/2,Y=(S+1)/2,G=(_+x)/4,P=(g+w)/4,V=(b+y)/4;return L>U&&L>Y?L<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(L),u=G/s,f=P/s):U>Y?U<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),s=G/u,f=V/u):Y<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(Y),s=P/f,u=V/f),this.set(s,u,f,i),this}let z=Math.sqrt((y-b)*(y-b)+(g-w)*(g-w)+(x-_)*(x-_));return Math.abs(z)<.001&&(z=1),this.x=(y-b)/z,this.y=(g-w)/z,this.z=(x-_)/z,this.w=Math.acos((m+M+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this.w=De(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this.w=De(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(De(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yT extends _o{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ra,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new nn(0,0,e,i),this.scissorTest=!1,this.viewport=new nn(0,0,e,i);const u={width:e,height:i,depth:s.depth},f=new ii(u);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:ra,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new Vp(u)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class is extends yT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Ex extends ii{constructor(e=null,i=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class MT extends ii{constructor(e=null,i=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ii.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ii.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ii.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ii):Ii.fromBufferAttribute(f,h),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Qu.copy(s.boundingBox)),Qu.applyMatrix4(e.matrixWorld),this.union(Qu)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fl),Ju.subVectors(this.max,fl),Zs.subVectors(e.a,fl),Ks.subVectors(e.b,fl),Qs.subVectors(e.c,fl),hr.subVectors(Ks,Zs),dr.subVectors(Qs,Ks),kr.subVectors(Zs,Qs);let i=[0,-hr.z,hr.y,0,-dr.z,dr.y,0,-kr.z,kr.y,hr.z,0,-hr.x,dr.z,0,-dr.x,kr.z,0,-kr.x,-hr.y,hr.x,0,-dr.y,dr.x,0,-kr.y,kr.x,0];return!vd(i,Zs,Ks,Qs,Ju)||(i=[1,0,0,0,1,0,0,0,1],!vd(i,Zs,Ks,Qs,Ju))?!1:($u.crossVectors(hr,dr),i=[$u.x,$u.y,$u.z],vd(i,Zs,Ks,Qs,Ju))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ea),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ea=[new at,new at,new at,new at,new at,new at,new at,new at],Ii=new at,Qu=new Rl,Zs=new at,Ks=new at,Qs=new at,hr=new at,dr=new at,kr=new at,fl=new at,Ju=new at,$u=new at,qr=new at;function vd(o,e,i,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){qr.fromArray(o,f);const d=u.x*Math.abs(qr.x)+u.y*Math.abs(qr.y)+u.z*Math.abs(qr.z),p=e.dot(qr),m=i.dot(qr),_=s.dot(qr);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const ET=new Rl,hl=new at,_d=new at;class Nc{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):ET.setFromPoints(e).getCenter(s);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),u=(s-this.radius)*.5;this.center.addScaledVector(hl,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_d.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(_d)),this.expandByPoint(hl.copy(e.center).sub(_d))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ta=new at,xd=new at,tc=new at,pr=new at,Sd=new at,ec=new at,yd=new at;class Gp{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ta)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ta.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ta.copy(this.origin).addScaledVector(this.direction,i),Ta.distanceToSquared(e))}distanceSqToSegment(e,i,s,u){xd.copy(e).add(i).multiplyScalar(.5),tc.copy(i).sub(e).normalize(),pr.copy(this.origin).sub(xd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(tc),d=pr.dot(this.direction),p=-pr.dot(tc),m=pr.lengthSq(),_=Math.abs(1-h*h);let g,x,M,b;if(_>0)if(g=h*p-d,x=h*d-p,b=f*_,g>=0)if(x>=-b)if(x<=b){const w=1/_;g*=w,x*=w,M=g*(g+h*x+2*d)+x*(h*g+x+2*p)+m}else x=f,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+m;else x=-f,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+m;else x<=-b?(g=Math.max(0,-(-h*f+d)),x=g>0?-f:Math.min(Math.max(-f,-p),f),M=-g*g+x*(x+2*p)+m):x<=b?(g=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+m):(g=Math.max(0,-(h*f+d)),x=g>0?f:Math.min(Math.max(-f,-p),f),M=-g*g+x*(x+2*p)+m);else x=h>0?-f:f,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),u&&u.copy(xd).addScaledVector(tc,x),M}intersectSphere(e,i){Ta.subVectors(e.center,this.origin);const s=Ta.dot(this.direction),u=Ta.dot(Ta)-s*s,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,u,f,h,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,x=this.origin;return m>=0?(s=(e.min.x-x.x)*m,u=(e.max.x-x.x)*m):(s=(e.max.x-x.x)*m,u=(e.min.x-x.x)*m),_>=0?(f=(e.min.y-x.y)*_,h=(e.max.y-x.y)*_):(f=(e.max.y-x.y)*_,h=(e.min.y-x.y)*_),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),g>=0?(d=(e.min.z-x.z)*g,p=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,p=(e.min.z-x.z)*g),s>p||d>u)||((d>s||s!==s)&&(s=d),(p<u||u!==u)&&(u=p),u<0)?null:this.at(s>=0?s:u,i)}intersectsBox(e){return this.intersectBox(e,Ta)!==null}intersectTriangle(e,i,s,u,f){Sd.subVectors(i,e),ec.subVectors(s,e),yd.crossVectors(Sd,ec);let h=this.direction.dot(yd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;pr.subVectors(this.origin,e);const p=d*this.direction.dot(ec.crossVectors(pr,ec));if(p<0)return null;const m=d*this.direction.dot(Sd.cross(pr));if(m<0||p+m>h)return null;const _=-d*pr.dot(yd);return _<0?null:this.at(_/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class un{constructor(e,i,s,u,f,h,d,p,m,_,g,x,M,b,w,y){un.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,h,d,p,m,_,g,x,M,b,w,y)}set(e,i,s,u,f,h,d,p,m,_,g,x,M,b,w,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=u,S[1]=f,S[5]=h,S[9]=d,S[13]=p,S[2]=m,S[6]=_,S[10]=g,S[14]=x,S[3]=M,S[7]=b,S[11]=w,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new un().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,u=1/Js.setFromMatrixColumn(e,0).length(),f=1/Js.setFromMatrixColumn(e,1).length(),h=1/Js.setFromMatrixColumn(e,2).length();return i[0]=s[0]*u,i[1]=s[1]*u,i[2]=s[2]*u,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,u=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(u),m=Math.sin(u),_=Math.cos(f),g=Math.sin(f);if(e.order==="XYZ"){const x=h*_,M=h*g,b=d*_,w=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=M+b*m,i[5]=x-w*m,i[9]=-d*p,i[2]=w-x*m,i[6]=b+M*m,i[10]=h*p}else if(e.order==="YXZ"){const x=p*_,M=p*g,b=m*_,w=m*g;i[0]=x+w*d,i[4]=b*d-M,i[8]=h*m,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=M*d-b,i[6]=w+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*_,M=p*g,b=m*_,w=m*g;i[0]=x-w*d,i[4]=-h*g,i[8]=b+M*d,i[1]=M+b*d,i[5]=h*_,i[9]=w-x*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*_,M=h*g,b=d*_,w=d*g;i[0]=p*_,i[4]=b*m-M,i[8]=x*m+w,i[1]=p*g,i[5]=w*m+x,i[9]=M*m-b,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*m,b=d*p,w=d*m;i[0]=p*_,i[4]=w-x*g,i[8]=b*g+M,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=M*g+b,i[10]=x-w*g}else if(e.order==="XZY"){const x=h*p,M=h*m,b=d*p,w=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=x*g+w,i[5]=h*_,i[9]=M*g-b,i[2]=b*g-M,i[6]=d*_,i[10]=w*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(TT,e,bT)}lookAt(e,i,s){const u=this.elements;return mi.subVectors(e,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),mr.crossVectors(s,mi),mr.lengthSq()===0&&(Math.abs(s.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),mr.crossVectors(s,mi)),mr.normalize(),nc.crossVectors(mi,mr),u[0]=mr.x,u[4]=nc.x,u[8]=mi.x,u[1]=mr.y,u[5]=nc.y,u[9]=mi.y,u[2]=mr.z,u[6]=nc.z,u[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],_=s[1],g=s[5],x=s[9],M=s[13],b=s[2],w=s[6],y=s[10],S=s[14],z=s[3],L=s[7],U=s[11],Y=s[15],G=u[0],P=u[4],V=u[8],D=u[12],R=u[1],B=u[5],ct=u[9],st=u[13],ot=u[2],lt=u[6],q=u[10],it=u[14],k=u[3],_t=u[7],yt=u[11],It=u[15];return f[0]=h*G+d*R+p*ot+m*k,f[4]=h*P+d*B+p*lt+m*_t,f[8]=h*V+d*ct+p*q+m*yt,f[12]=h*D+d*st+p*it+m*It,f[1]=_*G+g*R+x*ot+M*k,f[5]=_*P+g*B+x*lt+M*_t,f[9]=_*V+g*ct+x*q+M*yt,f[13]=_*D+g*st+x*it+M*It,f[2]=b*G+w*R+y*ot+S*k,f[6]=b*P+w*B+y*lt+S*_t,f[10]=b*V+w*ct+y*q+S*yt,f[14]=b*D+w*st+y*it+S*It,f[3]=z*G+L*R+U*ot+Y*k,f[7]=z*P+L*B+U*lt+Y*_t,f[11]=z*V+L*ct+U*q+Y*yt,f[15]=z*D+L*st+U*it+Y*It,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[12],h=e[1],d=e[5],p=e[9],m=e[13],_=e[2],g=e[6],x=e[10],M=e[14],b=e[3],w=e[7],y=e[11],S=e[15];return b*(+f*p*g-u*m*g-f*d*x+s*m*x+u*d*M-s*p*M)+w*(+i*p*M-i*m*x+f*h*x-u*h*M+u*m*_-f*p*_)+y*(+i*m*g-i*d*M-f*h*g+s*h*M+f*d*_-s*m*_)+S*(-u*d*_-i*p*g+i*d*x+u*h*g-s*h*x+s*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=e[9],x=e[10],M=e[11],b=e[12],w=e[13],y=e[14],S=e[15],z=g*y*m-w*x*m+w*p*M-d*y*M-g*p*S+d*x*S,L=b*x*m-_*y*m-b*p*M+h*y*M+_*p*S-h*x*S,U=_*w*m-b*g*m+b*d*M-h*w*M-_*d*S+h*g*S,Y=b*g*p-_*w*p-b*d*x+h*w*x+_*d*y-h*g*y,G=i*z+s*L+u*U+f*Y;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/G;return e[0]=z*P,e[1]=(w*x*f-g*y*f-w*u*M+s*y*M+g*u*S-s*x*S)*P,e[2]=(d*y*f-w*p*f+w*u*m-s*y*m-d*u*S+s*p*S)*P,e[3]=(g*p*f-d*x*f-g*u*m+s*x*m+d*u*M-s*p*M)*P,e[4]=L*P,e[5]=(_*y*f-b*x*f+b*u*M-i*y*M-_*u*S+i*x*S)*P,e[6]=(b*p*f-h*y*f-b*u*m+i*y*m+h*u*S-i*p*S)*P,e[7]=(h*x*f-_*p*f+_*u*m-i*x*m-h*u*M+i*p*M)*P,e[8]=U*P,e[9]=(b*g*f-_*w*f-b*s*M+i*w*M+_*s*S-i*g*S)*P,e[10]=(h*w*f-b*d*f+b*s*m-i*w*m-h*s*S+i*d*S)*P,e[11]=(_*d*f-h*g*f-_*s*m+i*g*m+h*s*M-i*d*M)*P,e[12]=Y*P,e[13]=(_*w*u-b*g*u+b*s*x-i*w*x-_*s*y+i*g*y)*P,e[14]=(b*d*u-h*w*u-b*s*p+i*w*p+h*s*y-i*d*y)*P,e[15]=(h*g*u-_*d*u+_*s*p-i*g*p-h*s*x+i*d*x)*P,this}scale(e){const i=this.elements,s=e.x,u=e.y,f=e.z;return i[0]*=s,i[4]*=u,i[8]*=f,i[1]*=s,i[5]*=u,i[9]*=f,i[2]*=s,i[6]*=u,i[10]*=f,i[3]*=s,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,u))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),u=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,m=f*h,_=f*d;return this.set(m*h+s,m*d-u*p,m*p+u*d,0,m*d+u*p,_*d+s,_*p-u*h,0,m*p-u*d,_*p+u*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,u,f,h){return this.set(1,s,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,s){const u=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,m=f+f,_=h+h,g=d+d,x=f*m,M=f*_,b=f*g,w=h*_,y=h*g,S=d*g,z=p*m,L=p*_,U=p*g,Y=s.x,G=s.y,P=s.z;return u[0]=(1-(w+S))*Y,u[1]=(M+U)*Y,u[2]=(b-L)*Y,u[3]=0,u[4]=(M-U)*G,u[5]=(1-(x+S))*G,u[6]=(y+z)*G,u[7]=0,u[8]=(b+L)*P,u[9]=(y-z)*P,u[10]=(1-(x+w))*P,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,s){const u=this.elements;let f=Js.set(u[0],u[1],u[2]).length();const h=Js.set(u[4],u[5],u[6]).length(),d=Js.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Bi.copy(this);const m=1/f,_=1/h,g=1/d;return Bi.elements[0]*=m,Bi.elements[1]*=m,Bi.elements[2]*=m,Bi.elements[4]*=_,Bi.elements[5]*=_,Bi.elements[6]*=_,Bi.elements[8]*=g,Bi.elements[9]*=g,Bi.elements[10]*=g,i.setFromRotationMatrix(Bi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,u,f,h,d=Ua){const p=this.elements,m=2*f/(i-e),_=2*f/(s-u),g=(i+e)/(i-e),x=(s+u)/(s-u);let M,b;if(d===Ua)M=-(h+f)/(h-f),b=-2*h*f/(h-f);else if(d===Cc)M=-h/(h-f),b=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=_,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,u,f,h,d=Ua){const p=this.elements,m=1/(i-e),_=1/(s-u),g=1/(h-f),x=(i+e)*m,M=(s+u)*_;let b,w;if(d===Ua)b=(h+f)*g,w=-2*g;else if(d===Cc)b=f*g,w=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=w,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<16;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Js=new at,Bi=new un,TT=new at(0,0,0),bT=new at(1,1,1),mr=new at,nc=new at,mi=new at,S_=new un,y_=new Al;class Pa{constructor(e=0,i=0,s=0,u=Pa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,u=this._order){return this._x=e,this._y=i,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],p=u[1],m=u[5],_=u[9],g=u[2],x=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-De(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(De(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-De(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(De(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return S_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return y_.setFromEuler(this),this.setFromQuaternion(y_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pa.DEFAULT_ORDER="XYZ";class Xp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let AT=0;const M_=new at,$s=new Al,ba=new un,ic=new at,dl=new at,RT=new at,wT=new Al,E_=new at(1,0,0),T_=new at(0,1,0),b_=new at(0,0,1),A_={type:"added"},CT={type:"removed"},to={type:"childadded",child:null},Md={type:"childremoved",child:null};class ai extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:AT++}),this.uuid=xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ai.DEFAULT_UP.clone();const e=new at,i=new Pa,s=new Al,u=new at(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new un},normalMatrix:{value:new ve}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=ai.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return $s.setFromAxisAngle(e,i),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,i){return $s.setFromAxisAngle(e,i),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(E_,e)}rotateY(e){return this.rotateOnAxis(T_,e)}rotateZ(e){return this.rotateOnAxis(b_,e)}translateOnAxis(e,i){return M_.copy(e).applyQuaternion(this.quaternion),this.position.add(M_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(E_,e)}translateY(e){return this.translateOnAxis(T_,e)}translateZ(e){return this.translateOnAxis(b_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ba.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?ic.copy(e):ic.set(e,i,s);const u=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ba.lookAt(dl,ic,this.up):ba.lookAt(ic,dl,this.up),this.quaternion.setFromRotationMatrix(ba),u&&(ba.extractRotation(u.matrixWorld),$s.setFromRotationMatrix(ba),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(A_),to.child=e,this.dispatchEvent(to),to.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(CT),Md.child=e,this.dispatchEvent(Md),Md.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ba.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ba.multiply(e.parent.matrixWorld)),e.applyMatrix4(ba),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(A_),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,e,RT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,wT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];f(e.shapes,g)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(f(e.materials,this.material[p]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];u.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),_=h(e.images),g=h(e.shapes),x=h(e.skeletons),M=h(e.animations),b=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=u,s;function h(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}}ai.DEFAULT_UP=new at(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fi=new at,Aa=new at,Ed=new at,Ra=new at,eo=new at,no=new at,R_=new at,Td=new at,bd=new at,Ad=new at,Rd=new nn,wd=new nn,Cd=new nn;class Vi{constructor(e=new at,i=new at,s=new at){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,u){u.subVectors(s,i),Fi.subVectors(e,i),u.cross(Fi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,s,u,f){Fi.subVectors(u,i),Aa.subVectors(s,i),Ed.subVectors(e,i);const h=Fi.dot(Fi),d=Fi.dot(Aa),p=Fi.dot(Ed),m=Aa.dot(Aa),_=Aa.dot(Ed),g=h*m-d*d;if(g===0)return f.set(0,0,0),null;const x=1/g,M=(m*p-d*_)*x,b=(h*_-d*p)*x;return f.set(1-M-b,b,M)}static containsPoint(e,i,s,u){return this.getBarycoord(e,i,s,u,Ra)===null?!1:Ra.x>=0&&Ra.y>=0&&Ra.x+Ra.y<=1}static getInterpolation(e,i,s,u,f,h,d,p){return this.getBarycoord(e,i,s,u,Ra)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ra.x),p.addScaledVector(h,Ra.y),p.addScaledVector(d,Ra.z),p)}static getInterpolatedAttribute(e,i,s,u,f,h){return Rd.setScalar(0),wd.setScalar(0),Cd.setScalar(0),Rd.fromBufferAttribute(e,i),wd.fromBufferAttribute(e,s),Cd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(Rd,f.x),h.addScaledVector(wd,f.y),h.addScaledVector(Cd,f.z),h}static isFrontFacing(e,i,s,u){return Fi.subVectors(s,i),Aa.subVectors(e,i),Fi.cross(Aa).dot(u)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,u){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,s,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),Aa.subVectors(this.a,this.b),Fi.cross(Aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Vi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,u,f){return Vi.getInterpolation(e,this.a,this.b,this.c,i,s,u,f)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,u=this.b,f=this.c;let h,d;eo.subVectors(u,s),no.subVectors(f,s),Td.subVectors(e,s);const p=eo.dot(Td),m=no.dot(Td);if(p<=0&&m<=0)return i.copy(s);bd.subVectors(e,u);const _=eo.dot(bd),g=no.dot(bd);if(_>=0&&g<=_)return i.copy(u);const x=p*g-_*m;if(x<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(s).addScaledVector(eo,h);Ad.subVectors(e,f);const M=eo.dot(Ad),b=no.dot(Ad);if(b>=0&&M<=b)return i.copy(f);const w=M*m-p*b;if(w<=0&&m>=0&&b<=0)return d=m/(m-b),i.copy(s).addScaledVector(no,d);const y=_*b-M*g;if(y<=0&&g-_>=0&&M-b>=0)return R_.subVectors(f,u),d=(g-_)/(g-_+(M-b)),i.copy(u).addScaledVector(R_,d);const S=1/(y+w+x);return h=w*S,d=x*S,i.copy(s).addScaledVector(eo,h).addScaledVector(no,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},ac={h:0,s:0,l:0};function Dd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class xe{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,u=Pe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Pe.colorSpaceToWorking(this,u),this}setHSL(e,i,s,u=Pe.workingColorSpace){if(e=Hp(e,1),i=De(i,0,1),s=De(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=Dd(h,f,e+1/3),this.g=Dd(h,f,e),this.b=Dd(h,f,e-1/3)}return Pe.colorSpaceToWorking(this,u),this}setStyle(e,i=vi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=vi){const s=Tx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Pe.workingToColorSpace(Gn.copy(this),e),Math.round(De(Gn.r*255,0,255))*65536+Math.round(De(Gn.g*255,0,255))*256+Math.round(De(Gn.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pe.workingColorSpace){Pe.workingToColorSpace(Gn.copy(this),i);const s=Gn.r,u=Gn.g,f=Gn.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let p,m;const _=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=_<=.5?g/(h+d):g/(2-h-d),h){case s:p=(u-f)/g+(u<f?6:0);break;case u:p=(f-s)/g+2;break;case f:p=(s-u)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=_,e}getRGB(e,i=Pe.workingColorSpace){return Pe.workingToColorSpace(Gn.copy(this),i),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=vi){Pe.workingToColorSpace(Gn.copy(this),e);const i=Gn.r,s=Gn.g,u=Gn.b;return e!==vi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,i,s){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+i,gr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(gr),e.getHSL(ac);const s=xl(gr.h,ac.h,i),u=xl(gr.s,ac.s,i),f=xl(gr.l,ac.l,i);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*u,this.g=f[1]*i+f[4]*s+f[7]*u,this.b=f[2]*i+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new xe;xe.NAMES=Tx;let DT=0;class wl extends _o{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:DT++}),this.uuid=xo(),this.name="",this.type="Material",this.blending=uo,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=qd,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(s.blending=this.blending),this.side!==Mr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==kd&&(s.blendSrc=this.blendSrc),this.blendDst!==qd&&(s.blendDst=this.blendDst),this.blendEquation!==Qr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==h_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const u=i.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class bx extends wl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pa,this.combine=fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vn=new at,rc=new qe;let UT=0;class _n{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:UT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=d_,this.updateRanges=[],this.gpuType=Da,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)rc.fromBufferAttribute(this,i),rc.applyMatrix3(e),this.setXY(i,rc.x,rc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=oo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=jn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=oo(i,this.array)),i}setX(e,i){return this.normalized&&(i=jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=oo(i,this.array)),i}setY(e,i){return this.normalized&&(i=jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=oo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=oo(i,this.array)),i}setW(e,i){return this.normalized&&(i=jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=jn(i,this.array),s=jn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,u){return e*=this.itemSize,this.normalized&&(i=jn(i,this.array),s=jn(s,this.array),u=jn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e*=this.itemSize,this.normalized&&(i=jn(i,this.array),s=jn(s,this.array),u=jn(u,this.array),f=jn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==d_&&(e.usage=this.usage),e}}class Ax extends _n{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Rx extends _n{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class es extends _n{constructor(e,i,s){super(new Float32Array(e),i,s)}}let NT=0;const wi=new un,Ud=new ai,io=new at,gi=new Rl,pl=new Rl,wn=new at;class ki extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mx(e)?Rx:Ax)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ve().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,i,s){return wi.makeTranslation(e,i,s),this.applyMatrix4(wi),this}scale(e,i,s){return wi.makeScale(e,i,s),this.applyMatrix4(wi),this}lookAt(e){return Ud.lookAt(e),Ud.updateMatrix(),this.applyMatrix4(Ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new es(s,3))}else{const s=Math.min(e.length,i.count);for(let u=0;u<s;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,u=i.length;s<u;s++){const f=i[s];gi.setFromBufferAttribute(f),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const s=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];pl.setFromBufferAttribute(d),this.morphTargetsRelative?(wn.addVectors(gi.min,pl.min),gi.expandByPoint(wn),wn.addVectors(gi.max,pl.max),gi.expandByPoint(wn)):(gi.expandByPoint(pl.min),gi.expandByPoint(pl.max))}gi.getCenter(s);let u=0;for(let f=0,h=e.count;f<h;f++)wn.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(wn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)wn.fromBufferAttribute(d,m),p&&(io.fromBufferAttribute(e,m),wn.add(io)),u=Math.max(u,s.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let V=0;V<s.count;V++)d[V]=new at,p[V]=new at;const m=new at,_=new at,g=new at,x=new qe,M=new qe,b=new qe,w=new at,y=new at;function S(V,D,R){m.fromBufferAttribute(s,V),_.fromBufferAttribute(s,D),g.fromBufferAttribute(s,R),x.fromBufferAttribute(f,V),M.fromBufferAttribute(f,D),b.fromBufferAttribute(f,R),_.sub(m),g.sub(m),M.sub(x),b.sub(x);const B=1/(M.x*b.y-b.x*M.y);isFinite(B)&&(w.copy(_).multiplyScalar(b.y).addScaledVector(g,-M.y).multiplyScalar(B),y.copy(g).multiplyScalar(M.x).addScaledVector(_,-b.x).multiplyScalar(B),d[V].add(w),d[D].add(w),d[R].add(w),p[V].add(y),p[D].add(y),p[R].add(y))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let V=0,D=z.length;V<D;++V){const R=z[V],B=R.start,ct=R.count;for(let st=B,ot=B+ct;st<ot;st+=3)S(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const L=new at,U=new at,Y=new at,G=new at;function P(V){Y.fromBufferAttribute(u,V),G.copy(Y);const D=d[V];L.copy(D),L.sub(Y.multiplyScalar(Y.dot(D))).normalize(),U.crossVectors(G,D);const B=U.dot(p[V])<0?-1:1;h.setXYZW(V,L.x,L.y,L.z,B)}for(let V=0,D=z.length;V<D;++V){const R=z[V],B=R.start,ct=R.count;for(let st=B,ot=B+ct;st<ot;st+=3)P(e.getX(st+0)),P(e.getX(st+1)),P(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new _n(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new at,f=new at,h=new at,d=new at,p=new at,m=new at,_=new at,g=new at;if(e)for(let x=0,M=e.count;x<M;x+=3){const b=e.getX(x+0),w=e.getX(x+1),y=e.getX(x+2);u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),_.subVectors(h,f),g.subVectors(u,f),_.cross(g),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,y),d.add(_),p.add(_),m.add(_),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let x=0,M=i.count;x<M;x+=3)u.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,f),g.subVectors(u,f),_.cross(g),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)wn.fromBufferAttribute(e,i),wn.normalize(),e.setXYZ(i,wn.x,wn.y,wn.z)}toNonIndexed(){function e(d,p){const m=d.array,_=d.itemSize,g=d.normalized,x=new m.constructor(p.length*_);let M=0,b=0;for(let w=0,y=p.length;w<y;w++){d.isInterleavedBufferAttribute?M=p[w]*d.data.stride+d.offset:M=p[w]*_;for(let S=0;S<_;S++)x[b++]=m[M++]}return new _n(x,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ki,s=this.index.array,u=this.attributes;for(const d in u){const p=u[d],m=e(p,s);i.setAttribute(d,m)}const f=this.morphAttributes;for(const d in f){const p=[],m=f[d];for(let _=0,g=m.length;_<g;_++){const x=m[_],M=e(x,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const u={};let f=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,x=m.length;g<x;g++){const M=m[g];_.push(M.toJSON(e.data))}_.length>0&&(u[p]=_,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const u=e.attributes;for(const m in u){const _=u[m];this.setAttribute(m,_.clone(i))}const f=e.morphAttributes;for(const m in f){const _=[],g=f[m];for(let x=0,M=g.length;x<M;x++)_.push(g[x].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,_=h.length;m<_;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const w_=new un,Yr=new Gp,sc=new Nc,C_=new at,oc=new at,lc=new at,uc=new at,Nd=new at,cc=new at,D_=new at,fc=new at;class Na extends ai{constructor(e=new ki,i=new bx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){cc.set(0,0,0);for(let p=0,m=f.length;p<m;p++){const _=d[p],g=f[p];_!==0&&(Nd.fromBufferAttribute(g,e),h?cc.addScaledVector(Nd,_):cc.addScaledVector(Nd.sub(i),_))}i.add(cc)}return i}raycast(e,i){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(f),Yr.copy(e.ray).recast(e.near),!(sc.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(sc,C_)===null||Yr.origin.distanceToSquared(C_)>(e.far-e.near)**2))&&(w_.copy(f).invert(),Yr.copy(e.ray).applyMatrix4(w_),!(s.boundingBox!==null&&Yr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Yr)))}_computeIntersections(e,i,s){let u;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,g=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,w=x.length;b<w;b++){const y=x[b],S=h[y.materialIndex],z=Math.max(y.start,M.start),L=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let U=z,Y=L;U<Y;U+=3){const G=d.getX(U),P=d.getX(U+1),V=d.getX(U+2);u=hc(this,S,e,s,m,_,g,G,P,V),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),w=Math.min(d.count,M.start+M.count);for(let y=b,S=w;y<S;y+=3){const z=d.getX(y),L=d.getX(y+1),U=d.getX(y+2);u=hc(this,h,e,s,m,_,g,z,L,U),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,w=x.length;b<w;b++){const y=x[b],S=h[y.materialIndex],z=Math.max(y.start,M.start),L=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let U=z,Y=L;U<Y;U+=3){const G=U,P=U+1,V=U+2;u=hc(this,S,e,s,m,_,g,G,P,V),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),w=Math.min(p.count,M.start+M.count);for(let y=b,S=w;y<S;y+=3){const z=y,L=y+1,U=y+2;u=hc(this,h,e,s,m,_,g,z,L,U),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function LT(o,e,i,s,u,f,h,d){let p;if(e.side===ni?p=s.intersectTriangle(h,f,u,!0,d):p=s.intersectTriangle(u,f,h,e.side===Mr,d),p===null)return null;fc.copy(d),fc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(fc);return m<i.near||m>i.far?null:{distance:m,point:fc.clone(),object:o}}function hc(o,e,i,s,u,f,h,d,p,m){o.getVertexPosition(d,oc),o.getVertexPosition(p,lc),o.getVertexPosition(m,uc);const _=LT(o,e,i,s,oc,lc,uc,D_);if(_){const g=new at;Vi.getBarycoord(D_,oc,lc,uc,g),u&&(_.uv=Vi.getInterpolatedAttribute(u,d,p,m,g,new qe)),f&&(_.uv1=Vi.getInterpolatedAttribute(f,d,p,m,g,new qe)),h&&(_.normal=Vi.getInterpolatedAttribute(h,d,p,m,g,new at),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new at,materialIndex:0};Vi.getNormal(oc,lc,uc,x.normal),_.face=x,_.barycoord=g}return _}class Cl extends ki{constructor(e=1,i=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const p=[],m=[],_=[],g=[];let x=0,M=0;b("z","y","x",-1,-1,s,i,e,h,f,0),b("z","y","x",1,-1,s,i,-e,h,f,1),b("x","z","y",1,1,e,s,i,u,h,2),b("x","z","y",1,-1,e,s,-i,u,h,3),b("x","y","z",1,-1,e,i,s,u,f,4),b("x","y","z",-1,-1,e,i,-s,u,f,5),this.setIndex(p),this.setAttribute("position",new es(m,3)),this.setAttribute("normal",new es(_,3)),this.setAttribute("uv",new es(g,2));function b(w,y,S,z,L,U,Y,G,P,V,D){const R=U/P,B=Y/V,ct=U/2,st=Y/2,ot=G/2,lt=P+1,q=V+1;let it=0,k=0;const _t=new at;for(let yt=0;yt<q;yt++){const It=yt*B-st;for(let Jt=0;Jt<lt;Jt++){const ge=Jt*R-ct;_t[w]=ge*z,_t[y]=It*L,_t[S]=ot,m.push(_t.x,_t.y,_t.z),_t[w]=0,_t[y]=0,_t[S]=G>0?1:-1,_.push(_t.x,_t.y,_t.z),g.push(Jt/P),g.push(1-yt/V),it+=1}}for(let yt=0;yt<V;yt++)for(let It=0;It<P;It++){const Jt=x+It+lt*yt,ge=x+It+lt*(yt+1),C=x+(It+1)+lt*(yt+1),W=x+(It+1)+lt*yt;p.push(Jt,ge,W),p.push(ge,C,W),k+=6}d.addGroup(M,k,D),M+=k,x+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const u=o[i][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=u.clone():Array.isArray(u)?e[i][s]=u.slice():e[i][s]=u}}return e}function Zn(o){const e={};for(let i=0;i<o.length;i++){const s=vo(o[i]);for(const u in s)e[u]=s[u]}return e}function OT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function wx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pe.workingColorSpace}const PT={clone:vo,merge:Zn};var zT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends wl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zT,this.fragmentShader=IT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=OT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Cx extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Ua}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vr=new at,U_=new qe,N_=new qe;class Ci extends Cx{constructor(e=50,i=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Tl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,i){return this.getViewBounds(e,U_,N_),i.subVectors(N_,U_)}setViewOffset(e,i,s,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(_l*.5*this.fov)/this.zoom,s=2*i,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;f+=h.offsetX*u/p,i-=h.offsetY*s/m,u*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ao=-90,ro=1;class BT extends ai{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ci(ao,ro,e,i);u.layers=this.layers,this.add(u);const f=new Ci(ao,ro,e,i);f.layers=this.layers,this.add(f);const h=new Ci(ao,ro,e,i);h.layers=this.layers,this.add(h);const d=new Ci(ao,ro,e,i);d.layers=this.layers,this.add(d);const p=new Ci(ao,ro,e,i);p.layers=this.layers,this.add(p);const m=new Ci(ao,ro,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,u,f,h,d,p]=i;for(const m of i)this.remove(m);if(e===Ua)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Cc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,m,_]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,u),e.render(i,f),e.setRenderTarget(s,1,u),e.render(i,h),e.setRenderTarget(s,2,u),e.render(i,d),e.setRenderTarget(s,3,u),e.render(i,p),e.setRenderTarget(s,4,u),e.render(i,m),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,u),e.render(i,_),e.setRenderTarget(g,x,M),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Dx extends ii{constructor(e=[],i=po,s,u,f,h,d,p,m,_){super(e,i,s,u,f,h,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class FT extends is{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new Dx(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Cl(5,5,5),f=new qi({name:"CubemapFromEquirect",uniforms:vo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ni,blending:Sr});f.uniforms.tEquirect.value=i;const h=new Na(u,f),d=i.minFilter;return i.minFilter===ts&&(i.minFilter=ra),new BT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,u=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,u);e.setRenderTarget(f)}}class dc extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}}const HT={type:"move"};class Ld{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let u=null,f=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const w of e.hand.values()){const y=i.getJointPose(w,s),S=this._getHandJoint(m,w);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],x=_.position.distanceTo(g.position),M=.02,b=.005;m.inputState.pinching&&x>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(HT)))}return d!==null&&(d.visible=u!==null),p!==null&&(p.visible=f!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new dc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class kp{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=i}clone(){return new kp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class VT extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pa,this.environmentIntensity=1,this.environmentRotation=new Pa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Od=new at,GT=new at,XT=new ve;class _r{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,u){return this.normal.set(e,i,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const u=Od.subVectors(s,i).cross(GT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Od),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||XT.getNormalMatrix(e),u=this.coplanarPoint(Od).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wr=new Nc,pc=new at;class Ux{constructor(e=new _r,i=new _r,s=new _r,u=new _r,f=new _r,h=new _r){this.planes=[e,i,s,u,f,h]}set(e,i,s,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ua){const s=this.planes,u=e.elements,f=u[0],h=u[1],d=u[2],p=u[3],m=u[4],_=u[5],g=u[6],x=u[7],M=u[8],b=u[9],w=u[10],y=u[11],S=u[12],z=u[13],L=u[14],U=u[15];if(s[0].setComponents(p-f,x-m,y-M,U-S).normalize(),s[1].setComponents(p+f,x+m,y+M,U+S).normalize(),s[2].setComponents(p+h,x+_,y+b,U+z).normalize(),s[3].setComponents(p-h,x-_,y-b,U-z).normalize(),s[4].setComponents(p-d,x-g,y-w,U-L).normalize(),i===Ua)s[5].setComponents(p+d,x+g,y+w,U+L).normalize();else if(i===Cc)s[5].setComponents(d,g,w,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){const i=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const u=i[s];if(pc.x=u.normal.x>0?e.max.x:e.min.x,pc.y=u.normal.y>0?e.max.y:e.min.y,pc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(pc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kT extends wl{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const L_=new un,Cp=new Gp,mc=new Nc,gc=new at;class Pd extends ai{constructor(e=new ki,i=new kT){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,u=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),mc.copy(s.boundingSphere),mc.applyMatrix4(u),mc.radius+=f,e.ray.intersectsSphere(mc)===!1)return;L_.copy(u).invert(),Cp.copy(e.ray).applyMatrix4(L_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const x=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let b=x,w=M;b<w;b++){const y=m.getX(b);gc.fromBufferAttribute(g,y),O_(gc,y,p,u,e,i,this)}}else{const x=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let b=x,w=M;b<w;b++)gc.fromBufferAttribute(g,b),O_(gc,b,p,u,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function O_(o,e,i,s,u,f,h){const d=Cp.distanceSqToPoint(o);if(d<i){const p=new at;Cp.closestPointToPoint(o,p),p.applyMatrix4(s);const m=u.ray.origin.distanceTo(p);if(m<u.near||m>u.far)return;f.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class Nx extends ii{constructor(e,i,s=ns,u,f,h,d=Xi,p=Xi,m,_=Ml,g=1){if(_!==Ml&&_!==El)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:g};super(x,u,f,h,d,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Lc extends ki{constructor(e=1,i=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(u),m=d+1,_=p+1,g=e/d,x=i/p,M=[],b=[],w=[],y=[];for(let S=0;S<_;S++){const z=S*x-h;for(let L=0;L<m;L++){const U=L*g-f;b.push(U,-z,0),w.push(0,0,1),y.push(L/d),y.push(1-S/p)}}for(let S=0;S<p;S++)for(let z=0;z<d;z++){const L=z+m*S,U=z+m*(S+1),Y=z+1+m*(S+1),G=z+1+m*S;M.push(L,U,G),M.push(U,Y,G)}this.setIndex(M),this.setAttribute("position",new es(b,3)),this.setAttribute("normal",new es(w,3)),this.setAttribute("uv",new es(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lc(e.width,e.height,e.widthSegments,e.heightSegments)}}class qT extends wl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=HE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class YT extends wl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class WT extends Cx{constructor(e=-1,i=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=u+i,p=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,h=f+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class jT extends Ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const P_=new un;class ZT{constructor(e,i,s=0,u=1/0){this.ray=new Gp(e,i),this.near=s,this.far=u,this.camera=null,this.layers=new Xp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return P_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(P_),this}intersectObject(e,i=!0,s=[]){return Dp(e,this,s,i),s.sort(z_),s}intersectObjects(e,i=!0,s=[]){for(let u=0,f=e.length;u<f;u++)Dp(e[u],this,s,i);return s.sort(z_),s}}function z_(o,e){return o.distance-e.distance}function Dp(o,e,i,s){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)Dp(f[h],e,i,!0)}}function I_(o,e,i,s){const u=KT(s);switch(i){case gx:return o*e;case _x:return o*e/u.components*u.byteLength;case Ip:return o*e/u.components*u.byteLength;case xx:return o*e*2/u.components*u.byteLength;case Bp:return o*e*2/u.components*u.byteLength;case vx:return o*e*3/u.components*u.byteLength;case Gi:return o*e*4/u.components*u.byteLength;case Fp:return o*e*4/u.components*u.byteLength;case Mc:case Ec:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tc:case bc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ap:case sp:return Math.max(o,16)*Math.max(e,8)/4;case ip:case rp:return Math.max(o,8)*Math.max(e,8)/2;case op:case lp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case up:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case cp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case hp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case dp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case pp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case mp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case gp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case vp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case _p:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case xp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Sp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case yp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Mp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Ep:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Tp:case bp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Sx:case Ap:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Rp:case wp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function KT(o){switch(o){case Oa:case dx:return{byteLength:1,components:1};case Sl:case px:case bl:return{byteLength:2,components:1};case Pp:case zp:return{byteLength:2,components:4};case ns:case Op:case Da:return{byteLength:4,components:1};case mx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lx(){let o=null,e=!1,i=null,s=null;function u(f,h){i(f,h),s=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function QT(o){const e=new WeakMap;function i(d,p){const m=d.array,_=d.usage,g=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,_),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const _=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,_);else{g.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<g.length;M++){const b=g[x],w=g[M];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++x,g[x]=w)}g.length=x+1;for(let M=0,b=g.length;M<b;M++){const w=g[M];o.bufferSubData(m,w.start*_.BYTES_PER_ELEMENT,_,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:u,remove:f,update:h}}var JT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$T=`#ifdef USE_ALPHAHASH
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
#endif`,t1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a1=`#ifdef USE_AOMAP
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
#endif`,r1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y1=`#define PI 3.141592653589793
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
} // validated`,M1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E1=`vec3 transformedNormal = objectNormal;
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
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",C1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F1=`#ifdef USE_GRADIENTMAP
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
}`,H1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X1=`uniform bool receiveShadow;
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
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z1=`PhysicalMaterial material;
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
#endif`,K1=`struct PhysicalMaterial {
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
}`,Q1=`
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ib=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ab=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ob=`#if defined( USE_POINTS_UV )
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
#endif`,lb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ub=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`#ifdef USE_MORPHTARGETS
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
#endif`,pb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sb=`#ifdef USE_NORMALMAP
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
#endif`,yb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ab=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Db=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ub=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zb=`float getShadowMask() {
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
}`,Ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bb=`#ifdef USE_SKINNING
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
#endif`,Fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hb=`#ifdef USE_SKINNING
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
#endif`,Vb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qb=`#ifdef USE_TRANSMISSION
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
#endif`,Yb=`#ifdef USE_TRANSMISSION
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
#endif`,Wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jb=`uniform sampler2D t2D;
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
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iA=`#include <common>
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
}`,aA=`#if DEPTH_PACKING == 3200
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
}`,rA=`#define DISTANCE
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
}`,sA=`#define DISTANCE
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
}`,oA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uA=`uniform float scale;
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
}`,cA=`uniform vec3 diffuse;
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
}`,fA=`#include <common>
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
}`,hA=`uniform vec3 diffuse;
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
}`,dA=`#define LAMBERT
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
}`,pA=`#define LAMBERT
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
}`,mA=`#define MATCAP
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
}`,gA=`#define MATCAP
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
}`,vA=`#define NORMAL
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
}`,_A=`#define NORMAL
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
}`,xA=`#define PHONG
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
}`,SA=`#define PHONG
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
}`,yA=`#define STANDARD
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
}`,MA=`#define STANDARD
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
}`,EA=`#define TOON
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
}`,TA=`#define TOON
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
}`,bA=`uniform float size;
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
}`,AA=`uniform vec3 diffuse;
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
}`,RA=`#include <common>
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
}`,wA=`uniform vec3 color;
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
}`,CA=`uniform float rotation;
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
}`,DA=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:JT,alphahash_pars_fragment:$T,alphamap_fragment:t1,alphamap_pars_fragment:e1,alphatest_fragment:n1,alphatest_pars_fragment:i1,aomap_fragment:a1,aomap_pars_fragment:r1,batching_pars_vertex:s1,batching_vertex:o1,begin_vertex:l1,beginnormal_vertex:u1,bsdfs:c1,iridescence_fragment:f1,bumpmap_pars_fragment:h1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:p1,clipping_planes_pars_vertex:m1,clipping_planes_vertex:g1,color_fragment:v1,color_pars_fragment:_1,color_pars_vertex:x1,color_vertex:S1,common:y1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:E1,displacementmap_pars_vertex:T1,displacementmap_vertex:b1,emissivemap_fragment:A1,emissivemap_pars_fragment:R1,colorspace_fragment:w1,colorspace_pars_fragment:C1,envmap_fragment:D1,envmap_common_pars_fragment:U1,envmap_pars_fragment:N1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:k1,envmap_vertex:O1,fog_vertex:P1,fog_pars_vertex:z1,fog_fragment:I1,fog_pars_fragment:B1,gradientmap_pars_fragment:F1,lightmap_pars_fragment:H1,lights_lambert_fragment:V1,lights_lambert_pars_fragment:G1,lights_pars_begin:X1,lights_toon_fragment:q1,lights_toon_pars_fragment:Y1,lights_phong_fragment:W1,lights_phong_pars_fragment:j1,lights_physical_fragment:Z1,lights_physical_pars_fragment:K1,lights_fragment_begin:Q1,lights_fragment_maps:J1,lights_fragment_end:$1,logdepthbuf_fragment:tb,logdepthbuf_pars_fragment:eb,logdepthbuf_pars_vertex:nb,logdepthbuf_vertex:ib,map_fragment:ab,map_pars_fragment:rb,map_particle_fragment:sb,map_particle_pars_fragment:ob,metalnessmap_fragment:lb,metalnessmap_pars_fragment:ub,morphinstance_vertex:cb,morphcolor_vertex:fb,morphnormal_vertex:hb,morphtarget_pars_vertex:db,morphtarget_vertex:pb,normal_fragment_begin:mb,normal_fragment_maps:gb,normal_pars_fragment:vb,normal_pars_vertex:_b,normal_vertex:xb,normalmap_pars_fragment:Sb,clearcoat_normal_fragment_begin:yb,clearcoat_normal_fragment_maps:Mb,clearcoat_pars_fragment:Eb,iridescence_pars_fragment:Tb,opaque_fragment:bb,packing:Ab,premultiplied_alpha_fragment:Rb,project_vertex:wb,dithering_fragment:Cb,dithering_pars_fragment:Db,roughnessmap_fragment:Ub,roughnessmap_pars_fragment:Nb,shadowmap_pars_fragment:Lb,shadowmap_pars_vertex:Ob,shadowmap_vertex:Pb,shadowmask_pars_fragment:zb,skinbase_vertex:Ib,skinning_pars_vertex:Bb,skinning_vertex:Fb,skinnormal_vertex:Hb,specularmap_fragment:Vb,specularmap_pars_fragment:Gb,tonemapping_fragment:Xb,tonemapping_pars_fragment:kb,transmission_fragment:qb,transmission_pars_fragment:Yb,uv_pars_fragment:Wb,uv_pars_vertex:jb,uv_vertex:Zb,worldpos_vertex:Kb,background_vert:Qb,background_frag:Jb,backgroundCube_vert:$b,backgroundCube_frag:tA,cube_vert:eA,cube_frag:nA,depth_vert:iA,depth_frag:aA,distanceRGBA_vert:rA,distanceRGBA_frag:sA,equirect_vert:oA,equirect_frag:lA,linedashed_vert:uA,linedashed_frag:cA,meshbasic_vert:fA,meshbasic_frag:hA,meshlambert_vert:dA,meshlambert_frag:pA,meshmatcap_vert:mA,meshmatcap_frag:gA,meshnormal_vert:vA,meshnormal_frag:_A,meshphong_vert:xA,meshphong_frag:SA,meshphysical_vert:yA,meshphysical_frag:MA,meshtoon_vert:EA,meshtoon_frag:TA,points_vert:bA,points_frag:AA,shadow_vert:RA,shadow_frag:wA,sprite_vert:CA,sprite_frag:DA},Ft={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},aa={basic:{uniforms:Zn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Zn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Zn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Zn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Zn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Zn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Zn([Ft.points,Ft.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Zn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Zn([Ft.common,Ft.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Zn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Zn([Ft.sprite,Ft.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Zn([Ft.common,Ft.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Zn([Ft.lights,Ft.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};aa.physical={uniforms:Zn([aa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const vc={r:0,b:0,g:0},jr=new Pa,UA=new un;function NA(o,e,i,s,u,f,h){const d=new xe(0);let p=f===!0?0:1,m,_,g=null,x=0,M=null;function b(L){let U=L.isScene===!0?L.background:null;return U&&U.isTexture&&(U=(L.backgroundBlurriness>0?i:e).get(U)),U}function w(L){let U=!1;const Y=b(L);Y===null?S(d,p):Y&&Y.isColor&&(S(Y,1),U=!0);const G=o.xr.getEnvironmentBlendMode();G==="additive"?s.buffers.color.setClear(0,0,0,1,h):G==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(L,U){const Y=b(U);Y&&(Y.isCubeTexture||Y.mapping===Uc)?(_===void 0&&(_=new Na(new Cl(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:vo(aa.backgroundCube.uniforms),vertexShader:aa.backgroundCube.vertexShader,fragmentShader:aa.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(G,P,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),jr.copy(U.backgroundRotation),jr.x*=-1,jr.y*=-1,jr.z*=-1,Y.isCubeTexture&&Y.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),_.material.uniforms.envMap.value=Y,_.material.uniforms.flipEnvMap.value=Y.isCubeTexture&&Y.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(UA.makeRotationFromEuler(jr)),_.material.toneMapped=Pe.getTransfer(Y.colorSpace)!==je,(g!==Y||x!==Y.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,g=Y,x=Y.version,M=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):Y&&Y.isTexture&&(m===void 0&&(m=new Na(new Lc(2,2),new qi({name:"BackgroundMaterial",uniforms:vo(aa.background.uniforms),vertexShader:aa.background.vertexShader,fragmentShader:aa.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=Y,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=Pe.getTransfer(Y.colorSpace)!==je,Y.matrixAutoUpdate===!0&&Y.updateMatrix(),m.material.uniforms.uvTransform.value.copy(Y.matrix),(g!==Y||x!==Y.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,g=Y,x=Y.version,M=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function S(L,U){L.getRGB(vc,wx(o)),s.buffers.color.setClear(vc.r,vc.g,vc.b,U,h)}function z(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,U=1){d.set(L),p=U,S(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,S(d,p)},render:w,addToRenderList:y,dispose:z}}function LA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,h=!1;function d(R,B,ct,st,ot){let lt=!1;const q=g(st,ct,B);f!==q&&(f=q,m(f.object)),lt=M(R,st,ct,ot),lt&&b(R,st,ct,ot),ot!==null&&e.update(ot,o.ELEMENT_ARRAY_BUFFER),(lt||h)&&(h=!1,U(R,B,ct,st),ot!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ot).buffer))}function p(){return o.createVertexArray()}function m(R){return o.bindVertexArray(R)}function _(R){return o.deleteVertexArray(R)}function g(R,B,ct){const st=ct.wireframe===!0;let ot=s[R.id];ot===void 0&&(ot={},s[R.id]=ot);let lt=ot[B.id];lt===void 0&&(lt={},ot[B.id]=lt);let q=lt[st];return q===void 0&&(q=x(p()),lt[st]=q),q}function x(R){const B=[],ct=[],st=[];for(let ot=0;ot<i;ot++)B[ot]=0,ct[ot]=0,st[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:ct,attributeDivisors:st,object:R,attributes:{},index:null}}function M(R,B,ct,st){const ot=f.attributes,lt=B.attributes;let q=0;const it=ct.getAttributes();for(const k in it)if(it[k].location>=0){const yt=ot[k];let It=lt[k];if(It===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(It=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(It=R.instanceColor)),yt===void 0||yt.attribute!==It||It&&yt.data!==It.data)return!0;q++}return f.attributesNum!==q||f.index!==st}function b(R,B,ct,st){const ot={},lt=B.attributes;let q=0;const it=ct.getAttributes();for(const k in it)if(it[k].location>=0){let yt=lt[k];yt===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor));const It={};It.attribute=yt,yt&&yt.data&&(It.data=yt.data),ot[k]=It,q++}f.attributes=ot,f.attributesNum=q,f.index=st}function w(){const R=f.newAttributes;for(let B=0,ct=R.length;B<ct;B++)R[B]=0}function y(R){S(R,0)}function S(R,B){const ct=f.newAttributes,st=f.enabledAttributes,ot=f.attributeDivisors;ct[R]=1,st[R]===0&&(o.enableVertexAttribArray(R),st[R]=1),ot[R]!==B&&(o.vertexAttribDivisor(R,B),ot[R]=B)}function z(){const R=f.newAttributes,B=f.enabledAttributes;for(let ct=0,st=B.length;ct<st;ct++)B[ct]!==R[ct]&&(o.disableVertexAttribArray(ct),B[ct]=0)}function L(R,B,ct,st,ot,lt,q){q===!0?o.vertexAttribIPointer(R,B,ct,ot,lt):o.vertexAttribPointer(R,B,ct,st,ot,lt)}function U(R,B,ct,st){w();const ot=st.attributes,lt=ct.getAttributes(),q=B.defaultAttributeValues;for(const it in lt){const k=lt[it];if(k.location>=0){let _t=ot[it];if(_t===void 0&&(it==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),it==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor)),_t!==void 0){const yt=_t.normalized,It=_t.itemSize,Jt=e.get(_t);if(Jt===void 0)continue;const ge=Jt.buffer,C=Jt.type,W=Jt.bytesPerElement,gt=C===o.INT||C===o.UNSIGNED_INT||_t.gpuType===Op;if(_t.isInterleavedBufferAttribute){const ut=_t.data,wt=ut.stride,St=_t.offset;if(ut.isInstancedInterleavedBuffer){for(let Et=0;Et<k.locationSize;Et++)S(k.location+Et,ut.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Et=0;Et<k.locationSize;Et++)y(k.location+Et);o.bindBuffer(o.ARRAY_BUFFER,ge);for(let Et=0;Et<k.locationSize;Et++)L(k.location+Et,It/k.locationSize,C,yt,wt*W,(St+It/k.locationSize*Et)*W,gt)}else{if(_t.isInstancedBufferAttribute){for(let ut=0;ut<k.locationSize;ut++)S(k.location+ut,_t.meshPerAttribute);R.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ut=0;ut<k.locationSize;ut++)y(k.location+ut);o.bindBuffer(o.ARRAY_BUFFER,ge);for(let ut=0;ut<k.locationSize;ut++)L(k.location+ut,It/k.locationSize,C,yt,It*W,It/k.locationSize*ut*W,gt)}}else if(q!==void 0){const yt=q[it];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(k.location,yt);break;case 3:o.vertexAttrib3fv(k.location,yt);break;case 4:o.vertexAttrib4fv(k.location,yt);break;default:o.vertexAttrib1fv(k.location,yt)}}}}z()}function Y(){V();for(const R in s){const B=s[R];for(const ct in B){const st=B[ct];for(const ot in st)_(st[ot].object),delete st[ot];delete B[ct]}delete s[R]}}function G(R){if(s[R.id]===void 0)return;const B=s[R.id];for(const ct in B){const st=B[ct];for(const ot in st)_(st[ot].object),delete st[ot];delete B[ct]}delete s[R.id]}function P(R){for(const B in s){const ct=s[B];if(ct[R.id]===void 0)continue;const st=ct[R.id];for(const ot in st)_(st[ot].object),delete st[ot];delete ct[R.id]}}function V(){D(),h=!0,f!==u&&(f=u,m(f.object))}function D(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:V,resetDefaultState:D,dispose:Y,releaseStatesOfGeometry:G,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:y,disableUnusedAttributes:z}}function OA(o,e,i){let s;function u(m){s=m}function f(m,_){o.drawArrays(s,m,_),i.update(_,s,1)}function h(m,_,g){g!==0&&(o.drawArraysInstanced(s,m,_,g),i.update(_,s,g))}function d(m,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,g);let M=0;for(let b=0;b<g;b++)M+=_[b];i.update(M,s,1)}function p(m,_,g,x){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<m.length;b++)h(m[b],_[b],x[b]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,_,0,x,0,g);let b=0;for(let w=0;w<g;w++)b+=_[w]*x[w];i.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function PA(o,e,i,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(P){return!(P!==Gi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const V=P===bl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Oa&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Da&&!V)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Y=b>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:z,maxVaryings:L,maxFragmentUniforms:U,vertexTextures:Y,maxSamples:G}}function zA(o){const e=this;let i=null,s=0,u=!1,f=!1;const h=new _r,d=new ve,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const M=g.length!==0||x||s!==0||u;return u=x,s=g.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,x){i=_(g,x,0)},this.setState=function(g,x,M){const b=g.clippingPlanes,w=g.clipIntersection,y=g.clipShadows,S=o.get(g);if(!u||b===null||b.length===0||f&&!y)f?_(null):m();else{const z=f?0:s,L=z*4;let U=S.clippingState||null;p.value=U,U=_(b,x,L,M);for(let Y=0;Y!==L;++Y)U[Y]=i[Y];S.clippingState=U,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=z}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(g,x,M,b){const w=g!==null?g.length:0;let y=null;if(w!==0){if(y=p.value,b!==!0||y===null){const S=M+w*4,z=x.matrixWorldInverse;d.getNormalMatrix(z),(y===null||y.length<S)&&(y=new Float32Array(S));for(let L=0,U=M;L!==w;++L,U+=4)h.copy(g[L]).applyMatrix4(z,d),h.normal.toArray(y,U),y[U+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}function IA(o){let e=new WeakMap;function i(h,d){return d===$d?h.mapping=po:d===tp&&(h.mapping=mo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===$d||d===tp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new FT(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",u),i(m.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const lo=4,B_=[.125,.215,.35,.446,.526,.582],Jr=20,zd=new WT,F_=new xe;let Id=null,Bd=0,Fd=0,Hd=!1;const Kr=(1+Math.sqrt(5))/2,so=1/Kr,H_=[new at(-Kr,so,0),new at(Kr,so,0),new at(-so,0,Kr),new at(so,0,Kr),new at(0,Kr,-so),new at(0,Kr,so),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],BA=new at;class V_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,u=100,f={}){const{size:h=256,position:d=BA}=f;Id=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,u,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=X_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Id,Bd,Fd),this._renderer.xr.enabled=Hd,e.scissorTest=!1,_c(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===po||e.mapping===mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Id=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ra,minFilter:ra,generateMipmaps:!1,type:bl,format:Gi,colorSpace:go,depthBuffer:!1},u=G_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G_(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=FA(f)),this._blurMaterial=HA(f,e,i)}return u}_compileMaterial(e){const i=new Na(this._lodPlanes[0],e);this._renderer.compile(i,zd)}_sceneToCubeUV(e,i,s,u,f){const p=new Ci(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,M=g.toneMapping;g.getClearColor(F_),g.toneMapping=yr,g.autoClear=!1;const b=new bx({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),w=new Na(new Cl,b);let y=!1;const S=e.background;S?S.isColor&&(b.color.copy(S),e.background=null,y=!0):(b.color.copy(F_),y=!0);for(let z=0;z<6;z++){const L=z%3;L===0?(p.up.set(0,m[z],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+_[z],f.y,f.z)):L===1?(p.up.set(0,0,m[z]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+_[z],f.z)):(p.up.set(0,m[z],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+_[z]));const U=this._cubeSize;_c(u,L*U,z>2?U:0,U,U),g.setRenderTarget(u),y&&g.render(w,p),g.render(e,p)}w.geometry.dispose(),w.material.dispose(),g.toneMapping=M,g.autoClear=x,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,u=e.mapping===po||e.mapping===mo;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=k_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=X_());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new Na(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;_c(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,zd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=H_[(u-f-1)%H_.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,u,"latitudinal",f),this._halfBlur(h,e,s,s,u,"longitudinal",f)}_halfBlur(e,i,s,u,f,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new Na(this._lodPlanes[u],m),x=m.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Jr-1),w=f/b,y=isFinite(f)?1+Math.floor(_*w):Jr;y>Jr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Jr}`);const S=[];let z=0;for(let P=0;P<Jr;++P){const V=P/w,D=Math.exp(-V*V/2);S.push(D),P===0?z+=D:P<y&&(z+=2*D)}for(let P=0;P<S.length;P++)S[P]=S[P]/z;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=b,x.mipInt.value=L-s;const U=this._sizeLods[u],Y=3*U*(u>L-lo?u-L+lo:0),G=4*(this._cubeSize-U);_c(i,Y,G,3*U,2*U),p.setRenderTarget(i),p.render(g,zd)}}function FA(o){const e=[],i=[],s=[];let u=o;const f=o-lo+1+B_.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);i.push(d);let p=1/d;h>o-lo?p=B_[h-o+lo-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),_=-m,g=1+m,x=[_,_,g,_,g,g,_,_,g,g,_,g],M=6,b=6,w=3,y=2,S=1,z=new Float32Array(w*b*M),L=new Float32Array(y*b*M),U=new Float32Array(S*b*M);for(let G=0;G<M;G++){const P=G%3*2/3-1,V=G>2?0:-1,D=[P,V,0,P+2/3,V,0,P+2/3,V+1,0,P,V,0,P+2/3,V+1,0,P,V+1,0];z.set(D,w*b*G),L.set(x,y*b*G);const R=[G,G,G,G,G,G];U.set(R,S*b*G)}const Y=new ki;Y.setAttribute("position",new _n(z,w)),Y.setAttribute("uv",new _n(L,y)),Y.setAttribute("faceIndex",new _n(U,S)),e.push(Y),u>lo&&u--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function G_(o,e,i){const s=new is(o,e,i);return s.texture.mapping=Uc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function _c(o,e,i,s,u){o.viewport.set(e,i,s,u),o.scissor.set(e,i,s,u)}function HA(o,e,i){const s=new Float32Array(Jr),u=new at(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:qp(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function X_(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qp(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function k_(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function qp(){return`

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
	`}function VA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===$d||p===tp,_=p===po||p===mo;if(m||_){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new V_(o)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return m&&M&&M.height>0||_&&M&&u(M)?(i===null&&(i=new V_(o)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function u(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function f(d){const p=d.target;p.removeEventListener("dispose",f);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function GA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return e[s]=u,u}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const u=i(s);return u===null&&co("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function XA(o,e,i,s){const u={},f=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const b in x.attributes)e.remove(x.attributes[b]);x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,i.memory.geometries++),x}function p(g){const x=g.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function m(g){const x=[],M=g.index,b=g.attributes.position;let w=0;if(M!==null){const z=M.array;w=M.version;for(let L=0,U=z.length;L<U;L+=3){const Y=z[L+0],G=z[L+1],P=z[L+2];x.push(Y,G,G,P,P,Y)}}else if(b!==void 0){const z=b.array;w=b.version;for(let L=0,U=z.length/3-1;L<U;L+=3){const Y=L+0,G=L+1,P=L+2;x.push(Y,G,G,P,P,Y)}}else return;const y=new(Mx(x)?Rx:Ax)(x,1);y.version=w;const S=f.get(g);S&&e.remove(S),f.set(g,y)}function _(g){const x=f.get(g);if(x){const M=g.index;M!==null&&x.version<M.version&&m(g)}else m(g);return f.get(g)}return{get:d,update:p,getWireframeAttribute:_}}function kA(o,e,i){let s;function u(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(s,M,f,x*h),i.update(M,s,1)}function m(x,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,x*h,b),i.update(M,s,b))}function _(x,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,b);let y=0;for(let S=0;S<b;S++)y+=M[S];i.update(y,s,1)}function g(x,M,b,w){if(b===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)m(x[S]/h,M[S],w[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,w,0,b);let S=0;for(let z=0;z<b;z++)S+=M[z]*w[z];i.update(S,s,1)}}this.setMode=u,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function qA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:s}}function YA(o,e,i){const s=new WeakMap,u=new nn;function f(h,d,p){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let R=function(){V.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var M=R;x!==void 0&&x.texture.dispose();const b=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],z=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let U=0;b===!0&&(U=1),w===!0&&(U=2),y===!0&&(U=3);let Y=d.attributes.position.count*U,G=1;Y>e.maxTextureSize&&(G=Math.ceil(Y/e.maxTextureSize),Y=e.maxTextureSize);const P=new Float32Array(Y*G*4*g),V=new Ex(P,Y,G,g);V.type=Da,V.needsUpdate=!0;const D=U*4;for(let B=0;B<g;B++){const ct=S[B],st=z[B],ot=L[B],lt=Y*G*4*B;for(let q=0;q<ct.count;q++){const it=q*D;b===!0&&(u.fromBufferAttribute(ct,q),P[lt+it+0]=u.x,P[lt+it+1]=u.y,P[lt+it+2]=u.z,P[lt+it+3]=0),w===!0&&(u.fromBufferAttribute(st,q),P[lt+it+4]=u.x,P[lt+it+5]=u.y,P[lt+it+6]=u.z,P[lt+it+7]=0),y===!0&&(u.fromBufferAttribute(ot,q),P[lt+it+8]=u.x,P[lt+it+9]=u.y,P[lt+it+10]=u.z,P[lt+it+11]=ot.itemSize===4?u.w:1)}}x={count:g,texture:V,size:new qe(Y,G)},s.set(d,x),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let y=0;y<m.length;y++)b+=m[y];const w=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",w),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function WA(o,e,i,s){let u=new WeakMap;function f(p){const m=s.render.frame,_=p.geometry,g=e.get(p,_);if(u.get(g)!==m&&(e.update(g),u.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),u.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;u.get(x)!==m&&(x.update(),u.set(x,m))}return g}function h(){u=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:h}}const Ox=new ii,q_=new Nx(1,1),Px=new Ex,zx=new MT,Ix=new Dx,Y_=[],W_=[],j_=new Float32Array(16),Z_=new Float32Array(9),K_=new Float32Array(4);function So(o,e,i){const s=o[0];if(s<=0||s>0)return o;const u=e*i;let f=Y_[u];if(f===void 0&&(f=new Float32Array(u),Y_[u]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function Mn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function En(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Oc(o,e){let i=W_[e];i===void 0&&(i=new Int32Array(e),W_[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function jA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function ZA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2fv(this.addr,e),En(i,e)}}function KA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Mn(i,e))return;o.uniform3fv(this.addr,e),En(i,e)}}function QA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4fv(this.addr,e),En(i,e)}}function JA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,s))return;K_.set(s),o.uniformMatrix2fv(this.addr,!1,K_),En(i,s)}}function $A(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,s))return;Z_.set(s),o.uniformMatrix3fv(this.addr,!1,Z_),En(i,s)}}function t2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,s))return;j_.set(s),o.uniformMatrix4fv(this.addr,!1,j_),En(i,s)}}function e2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function n2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2iv(this.addr,e),En(i,e)}}function i2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3iv(this.addr,e),En(i,e)}}function a2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4iv(this.addr,e),En(i,e)}}function r2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function s2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2uiv(this.addr,e),En(i,e)}}function o2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3uiv(this.addr,e),En(i,e)}}function l2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4uiv(this.addr,e),En(i,e)}}function u2(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(q_.compareFunction=yx,f=q_):f=Ox,i.setTexture2D(e||f,u)}function c2(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture3D(e||zx,u)}function f2(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTextureCube(e||Ix,u)}function h2(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture2DArray(e||Px,u)}function d2(o){switch(o){case 5126:return jA;case 35664:return ZA;case 35665:return KA;case 35666:return QA;case 35674:return JA;case 35675:return $A;case 35676:return t2;case 5124:case 35670:return e2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return a2;case 5125:return r2;case 36294:return s2;case 36295:return o2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return h2}}function p2(o,e){o.uniform1fv(this.addr,e)}function m2(o,e){const i=So(e,this.size,2);o.uniform2fv(this.addr,i)}function g2(o,e){const i=So(e,this.size,3);o.uniform3fv(this.addr,i)}function v2(o,e){const i=So(e,this.size,4);o.uniform4fv(this.addr,i)}function _2(o,e){const i=So(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function x2(o,e){const i=So(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function S2(o,e){const i=So(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function y2(o,e){o.uniform1iv(this.addr,e)}function M2(o,e){o.uniform2iv(this.addr,e)}function E2(o,e){o.uniform3iv(this.addr,e)}function T2(o,e){o.uniform4iv(this.addr,e)}function b2(o,e){o.uniform1uiv(this.addr,e)}function A2(o,e){o.uniform2uiv(this.addr,e)}function R2(o,e){o.uniform3uiv(this.addr,e)}function w2(o,e){o.uniform4uiv(this.addr,e)}function C2(o,e,i){const s=this.cache,u=e.length,f=Oc(i,u);Mn(s,f)||(o.uniform1iv(this.addr,f),En(s,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||Ox,f[h])}function D2(o,e,i){const s=this.cache,u=e.length,f=Oc(i,u);Mn(s,f)||(o.uniform1iv(this.addr,f),En(s,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||zx,f[h])}function U2(o,e,i){const s=this.cache,u=e.length,f=Oc(i,u);Mn(s,f)||(o.uniform1iv(this.addr,f),En(s,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||Ix,f[h])}function N2(o,e,i){const s=this.cache,u=e.length,f=Oc(i,u);Mn(s,f)||(o.uniform1iv(this.addr,f),En(s,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||Px,f[h])}function L2(o){switch(o){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return v2;case 35674:return _2;case 35675:return x2;case 35676:return S2;case 5124:case 35670:return y2;case 35667:case 35671:return M2;case 35668:case 35672:return E2;case 35669:case 35673:return T2;case 5125:return b2;case 36294:return A2;case 36295:return R2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return N2}}class O2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=d2(i.type)}}class P2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=L2(i.type)}}class z2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],s)}}}const Vd=/(\w+)(\])?(\[|\.)?/g;function Q_(o,e){o.seq.push(e),o.map[e.id]=e}function I2(o,e,i){const s=o.name,u=s.length;for(Vd.lastIndex=0;;){const f=Vd.exec(s),h=Vd.lastIndex;let d=f[1];const p=f[2]==="]",m=f[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===u){Q_(i,m===void 0?new O2(d,o,e):new P2(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new z2(d),Q_(i,g)),i=g}}}class Rc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);I2(f,h,this)}}setValue(e,i,s,u){const f=this.map[i];f!==void 0&&f.setValue(e,s,u)}setOptional(e,i,s){const u=i[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,i,s,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,u)}}static seqWithValue(e,i){const s=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&s.push(h)}return s}}function J_(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const B2=37297;let F2=0;function H2(o,e){const i=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const $_=new ve;function V2(o){Pe._getMatrix($_,Pe.workingColorSpace,o);const e=`mat3( ${$_.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(o)){case wc:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function tx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=o.getShaderInfoLog(e).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+u+`

`+H2(o.getShaderSource(e),h)}else return u}function G2(o,e){const i=V2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function X2(o,e){let i;switch(e){case NE:i="Linear";break;case LE:i="Reinhard";break;case OE:i="Cineon";break;case PE:i="ACESFilmic";break;case IE:i="AgX";break;case BE:i="Neutral";break;case zE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xc=new at;function k2(){Pe.getLuminanceCoefficients(xc);const o=xc.x.toFixed(4),e=xc.y.toFixed(4),i=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function Y2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function W2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function gl(o){return o!==""}function ex(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Up(o){return o.replace(j2,K2)}const Z2=new Map;function K2(o,e){let i=_e[e];if(i===void 0){const s=Z2.get(e);if(s!==void 0)i=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Up(i)}const Q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ix(o){return o.replace(Q2,J2)}function J2(o,e,i,s){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function ax(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function $2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===cx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===fE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===wa&&(e="SHADOWMAP_TYPE_VSM"),e}function tR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case po:case mo:e="ENVMAP_TYPE_CUBE";break;case Uc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function eR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case mo:e="ENVMAP_MODE_REFRACTION";break}return e}function nR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case fx:e="ENVMAP_BLENDING_MULTIPLY";break;case DE:e="ENVMAP_BLENDING_MIX";break;case UE:e="ENVMAP_BLENDING_ADD";break}return e}function iR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function aR(o,e,i,s){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=$2(i),m=tR(i),_=eR(i),g=nR(i),x=iR(i),M=q2(i),b=Y2(f),w=u.createProgram();let y,S,z=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(gl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(gl).join(`
`),S.length>0&&(S+=`
`)):(y=[ax(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),S=[ax(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==yr?"#define TONE_MAPPING":"",i.toneMapping!==yr?_e.tonemapping_pars_fragment:"",i.toneMapping!==yr?X2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,G2("linearToOutputTexel",i.outputColorSpace),k2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(gl).join(`
`)),h=Up(h),h=ex(h,i),h=nx(h,i),d=Up(d),d=ex(d,i),d=nx(d,i),h=ix(h),d=ix(d),i.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===p_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===p_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=z+y+h,U=z+S+d,Y=J_(u,u.VERTEX_SHADER,L),G=J_(u,u.FRAGMENT_SHADER,U);u.attachShader(w,Y),u.attachShader(w,G),i.index0AttributeName!==void 0?u.bindAttribLocation(w,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(w,0,"position"),u.linkProgram(w);function P(B){if(o.debug.checkShaderErrors){const ct=u.getProgramInfoLog(w).trim(),st=u.getShaderInfoLog(Y).trim(),ot=u.getShaderInfoLog(G).trim();let lt=!0,q=!0;if(u.getProgramParameter(w,u.LINK_STATUS)===!1)if(lt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,w,Y,G);else{const it=tx(u,Y,"vertex"),k=tx(u,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(w,u.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ct+`
`+it+`
`+k)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(st===""||ot==="")&&(q=!1);q&&(B.diagnostics={runnable:lt,programLog:ct,vertexShader:{log:st,prefix:y},fragmentShader:{log:ot,prefix:S}})}u.deleteShader(Y),u.deleteShader(G),V=new Rc(u,w),D=W2(u,w)}let V;this.getUniforms=function(){return V===void 0&&P(this),V};let D;this.getAttributes=function(){return D===void 0&&P(this),D};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(w,B2)),R},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=F2++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=Y,this.fragmentShader=G,this}let rR=0;class sR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new oR(e),i.set(e,s)),s}}class oR{constructor(e){this.id=rR++,this.code=e,this.usedTimes=0}}function lR(o,e,i,s,u,f,h){const d=new Xp,p=new sR,m=new Set,_=[],g=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(D){return m.add(D),D===0?"uv":`uv${D}`}function y(D,R,B,ct,st){const ot=ct.fog,lt=st.geometry,q=D.isMeshStandardMaterial?ct.environment:null,it=(D.isMeshStandardMaterial?i:e).get(D.envMap||q),k=it&&it.mapping===Uc?it.image.height:null,_t=b[D.type];D.precision!==null&&(M=u.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const yt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,It=yt!==void 0?yt.length:0;let Jt=0;lt.morphAttributes.position!==void 0&&(Jt=1),lt.morphAttributes.normal!==void 0&&(Jt=2),lt.morphAttributes.color!==void 0&&(Jt=3);let ge,C,W,gt;if(_t){const de=aa[_t];ge=de.vertexShader,C=de.fragmentShader}else ge=D.vertexShader,C=D.fragmentShader,p.update(D),W=p.getVertexShaderID(D),gt=p.getFragmentShaderID(D);const ut=o.getRenderTarget(),wt=o.state.buffers.depth.getReversed(),St=st.isInstancedMesh===!0,Et=st.isBatchedMesh===!0,Tt=!!D.map,Ct=!!D.matcap,jt=!!it,I=!!D.aoMap,Ie=!!D.lightMap,ue=!!D.bumpMap,oe=!!D.normalMap,Dt=!!D.displacementMap,fe=!!D.emissiveMap,Kt=!!D.metalnessMap,ie=!!D.roughnessMap,Ye=D.anisotropy>0,N=D.clearcoat>0,T=D.dispersion>0,et=D.iridescence>0,pt=D.sheen>0,xt=D.transmission>0,ft=Ye&&!!D.anisotropyMap,Vt=N&&!!D.clearcoatMap,Lt=N&&!!D.clearcoatNormalMap,Xt=N&&!!D.clearcoatRoughnessMap,Wt=et&&!!D.iridescenceMap,Mt=et&&!!D.iridescenceThicknessMap,Ht=pt&&!!D.sheenColorMap,$t=pt&&!!D.sheenRoughnessMap,Zt=!!D.specularMap,Ot=!!D.specularColorMap,ae=!!D.specularIntensityMap,F=xt&&!!D.transmissionMap,Bt=xt&&!!D.thicknessMap,bt=!!D.gradientMap,Gt=!!D.alphaMap,At=D.alphaTest>0,vt=!!D.alphaHash,qt=!!D.extensions;let ce=yr;D.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ce=o.toneMapping);const Be={shaderID:_t,shaderType:D.type,shaderName:D.name,vertexShader:ge,fragmentShader:C,defines:D.defines,customVertexShaderID:W,customFragmentShaderID:gt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Et,batchingColor:Et&&st._colorsTexture!==null,instancing:St,instancingColor:St&&st.instanceColor!==null,instancingMorph:St&&st.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ut===null?o.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:go,alphaToCoverage:!!D.alphaToCoverage,map:Tt,matcap:Ct,envMap:jt,envMapMode:jt&&it.mapping,envMapCubeUVHeight:k,aoMap:I,lightMap:Ie,bumpMap:ue,normalMap:oe,displacementMap:x&&Dt,emissiveMap:fe,normalMapObjectSpace:oe&&D.normalMapType===XE,normalMapTangentSpace:oe&&D.normalMapType===GE,metalnessMap:Kt,roughnessMap:ie,anisotropy:Ye,anisotropyMap:ft,clearcoat:N,clearcoatMap:Vt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Xt,dispersion:T,iridescence:et,iridescenceMap:Wt,iridescenceThicknessMap:Mt,sheen:pt,sheenColorMap:Ht,sheenRoughnessMap:$t,specularMap:Zt,specularColorMap:Ot,specularIntensityMap:ae,transmission:xt,transmissionMap:F,thicknessMap:Bt,gradientMap:bt,opaque:D.transparent===!1&&D.blending===uo&&D.alphaToCoverage===!1,alphaMap:Gt,alphaTest:At,alphaHash:vt,combine:D.combine,mapUv:Tt&&w(D.map.channel),aoMapUv:I&&w(D.aoMap.channel),lightMapUv:Ie&&w(D.lightMap.channel),bumpMapUv:ue&&w(D.bumpMap.channel),normalMapUv:oe&&w(D.normalMap.channel),displacementMapUv:Dt&&w(D.displacementMap.channel),emissiveMapUv:fe&&w(D.emissiveMap.channel),metalnessMapUv:Kt&&w(D.metalnessMap.channel),roughnessMapUv:ie&&w(D.roughnessMap.channel),anisotropyMapUv:ft&&w(D.anisotropyMap.channel),clearcoatMapUv:Vt&&w(D.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&w(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&w(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&w(D.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&w(D.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&w(D.sheenColorMap.channel),sheenRoughnessMapUv:$t&&w(D.sheenRoughnessMap.channel),specularMapUv:Zt&&w(D.specularMap.channel),specularColorMapUv:Ot&&w(D.specularColorMap.channel),specularIntensityMapUv:ae&&w(D.specularIntensityMap.channel),transmissionMapUv:F&&w(D.transmissionMap.channel),thicknessMapUv:Bt&&w(D.thicknessMap.channel),alphaMapUv:Gt&&w(D.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(oe||Ye),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!lt.attributes.uv&&(Tt||Gt),fog:!!ot,useFog:D.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:wt,skinning:st.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Jt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:ce,decodeVideoTexture:Tt&&D.map.isVideoTexture===!0&&Pe.getTransfer(D.map.colorSpace)===je,decodeVideoTextureEmissive:fe&&D.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(D.emissiveMap.colorSpace)===je,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ca,flipSided:D.side===ni,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:qt&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&D.extensions.multiDraw===!0||Et)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Be.vertexUv1s=m.has(1),Be.vertexUv2s=m.has(2),Be.vertexUv3s=m.has(3),m.clear(),Be}function S(D){const R=[];if(D.shaderID?R.push(D.shaderID):(R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID)),D.defines!==void 0)for(const B in D.defines)R.push(B),R.push(D.defines[B]);return D.isRawShaderMaterial===!1&&(z(R,D),L(R,D),R.push(o.outputColorSpace)),R.push(D.customProgramCacheKey),R.join()}function z(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapCubeUVHeight),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.morphAttributeCount),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbes),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function L(D,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const R=b[D.type];let B;if(R){const ct=aa[R];B=PT.clone(ct.uniforms)}else B=D.uniforms;return B}function Y(D,R){let B;for(let ct=0,st=_.length;ct<st;ct++){const ot=_[ct];if(ot.cacheKey===R){B=ot,++B.usedTimes;break}}return B===void 0&&(B=new aR(o,R,D,f),_.push(B)),B}function G(D){if(--D.usedTimes===0){const R=_.indexOf(D);_[R]=_[_.length-1],_.pop(),D.destroy()}}function P(D){p.remove(D)}function V(){p.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:U,acquireProgram:Y,releaseProgram:G,releaseShaderCache:P,programs:_,dispose:V}}function uR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:u,dispose:f}}function cR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function rx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function sx(){const o=[];let e=0;const i=[],s=[],u=[];function f(){e=0,i.length=0,s.length=0,u.length=0}function h(g,x,M,b,w,y){let S=o[e];return S===void 0?(S={id:g.id,object:g,geometry:x,material:M,groupOrder:b,renderOrder:g.renderOrder,z:w,group:y},o[e]=S):(S.id=g.id,S.object=g,S.geometry=x,S.material=M,S.groupOrder=b,S.renderOrder=g.renderOrder,S.z=w,S.group=y),e++,S}function d(g,x,M,b,w,y){const S=h(g,x,M,b,w,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):i.push(S)}function p(g,x,M,b,w,y){const S=h(g,x,M,b,w,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):i.unshift(S)}function m(g,x){i.length>1&&i.sort(g||cR),s.length>1&&s.sort(x||rx),u.length>1&&u.sort(x||rx)}function _(){for(let g=e,x=o.length;g<x;g++){const M=o[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:u,init:f,push:d,unshift:p,finish:_,sort:m}}function fR(){let o=new WeakMap;function e(s,u){const f=o.get(s);let h;return f===void 0?(h=new sx,o.set(s,[h])):u>=f.length?(h=new sx,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function hR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new xe};break;case"SpotLight":i={position:new at,direction:new at,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":i={color:new xe,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function dR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let pR=0;function mR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function gR(o){const e=new hR,i=dR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new at);const u=new at,f=new un,h=new un;function d(m){let _=0,g=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,b=0,w=0,y=0,S=0,z=0,L=0,U=0,Y=0,G=0,P=0;m.sort(mR);for(let D=0,R=m.length;D<R;D++){const B=m[D],ct=B.color,st=B.intensity,ot=B.distance,lt=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)_+=ct.r*st,g+=ct.g*st,x+=ct.b*st;else if(B.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(B.sh.coefficients[q],st);P++}else if(B.isDirectionalLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const it=B.shadow,k=i.get(B);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize=it.mapSize,s.directionalShadow[M]=k,s.directionalShadowMap[M]=lt,s.directionalShadowMatrix[M]=B.shadow.matrix,z++}s.directional[M]=q,M++}else if(B.isSpotLight){const q=e.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(ct).multiplyScalar(st),q.distance=ot,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,s.spot[w]=q;const it=B.shadow;if(B.map&&(s.spotLightMap[Y]=B.map,Y++,it.updateMatrices(B),B.castShadow&&G++),s.spotLightMatrix[w]=it.matrix,B.castShadow){const k=i.get(B);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize=it.mapSize,s.spotShadow[w]=k,s.spotShadowMap[w]=lt,U++}w++}else if(B.isRectAreaLight){const q=e.get(B);q.color.copy(ct).multiplyScalar(st),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),s.rectArea[y]=q,y++}else if(B.isPointLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),q.distance=B.distance,q.decay=B.decay,B.castShadow){const it=B.shadow,k=i.get(B);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize=it.mapSize,k.shadowCameraNear=it.camera.near,k.shadowCameraFar=it.camera.far,s.pointShadow[b]=k,s.pointShadowMap[b]=lt,s.pointShadowMatrix[b]=B.shadow.matrix,L++}s.point[b]=q,b++}else if(B.isHemisphereLight){const q=e.get(B);q.skyColor.copy(B.color).multiplyScalar(st),q.groundColor.copy(B.groundColor).multiplyScalar(st),s.hemi[S]=q,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=x;const V=s.hash;(V.directionalLength!==M||V.pointLength!==b||V.spotLength!==w||V.rectAreaLength!==y||V.hemiLength!==S||V.numDirectionalShadows!==z||V.numPointShadows!==L||V.numSpotShadows!==U||V.numSpotMaps!==Y||V.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=w,s.rectArea.length=y,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=U+Y-G,s.spotLightMap.length=Y,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=P,V.directionalLength=M,V.pointLength=b,V.spotLength=w,V.rectAreaLength=y,V.hemiLength=S,V.numDirectionalShadows=z,V.numPointShadows=L,V.numSpotShadows=U,V.numSpotMaps=Y,V.numLightProbes=P,s.version=pR++)}function p(m,_){let g=0,x=0,M=0,b=0,w=0;const y=_.matrixWorldInverse;for(let S=0,z=m.length;S<z;S++){const L=m[S];if(L.isDirectionalLight){const U=s.directional[g];U.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),g++}else if(L.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const U=s.rectArea[b];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(y),h.identity(),f.copy(L.matrixWorld),f.premultiply(y),h.extractRotation(f),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),b++}else if(L.isPointLight){const U=s.point[x];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(y),x++}else if(L.isHemisphereLight){const U=s.hemi[w];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(y),w++}}}return{setup:d,setupView:p,state:s}}function ox(o){const e=new gR(o),i=[],s=[];function u(_){m.camera=_,i.length=0,s.length=0}function f(_){i.push(_)}function h(_){s.push(_)}function d(){e.setup(i)}function p(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function vR(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new ox(o),e.set(u,[d])):f>=h.length?(d=new ox(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const _R=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xR=`uniform sampler2D shadow_pass;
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
}`;function SR(o,e,i){let s=new Ux;const u=new qe,f=new qe,h=new nn,d=new qT({depthPacking:VE}),p=new YT,m={},_=i.maxTextureSize,g={[Mr]:ni,[ni]:Mr,[Ca]:Ca},x=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:_R,fragmentShader:xR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new ki;b.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Na(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cx;let S=this.type;this.render=function(G,P,V){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||G.length===0)return;const D=o.getRenderTarget(),R=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),ct=o.state;ct.setBlending(Sr),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const st=S!==wa&&this.type===wa,ot=S===wa&&this.type!==wa;for(let lt=0,q=G.length;lt<q;lt++){const it=G[lt],k=it.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;u.copy(k.mapSize);const _t=k.getFrameExtents();if(u.multiply(_t),f.copy(k.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/_t.x),u.x=f.x*_t.x,k.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/_t.y),u.y=f.y*_t.y,k.mapSize.y=f.y)),k.map===null||st===!0||ot===!0){const It=this.type!==wa?{minFilter:Xi,magFilter:Xi}:{};k.map!==null&&k.map.dispose(),k.map=new is(u.x,u.y,It),k.map.texture.name=it.name+".shadowMap",k.camera.updateProjectionMatrix()}o.setRenderTarget(k.map),o.clear();const yt=k.getViewportCount();for(let It=0;It<yt;It++){const Jt=k.getViewport(It);h.set(f.x*Jt.x,f.y*Jt.y,f.x*Jt.z,f.y*Jt.w),ct.viewport(h),k.updateMatrices(it,It),s=k.getFrustum(),U(P,V,k.camera,it,this.type)}k.isPointLightShadow!==!0&&this.type===wa&&z(k,V),k.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(D,R,B)};function z(G,P){const V=e.update(w);x.defines.VSM_SAMPLES!==G.blurSamples&&(x.defines.VSM_SAMPLES=G.blurSamples,M.defines.VSM_SAMPLES=G.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new is(u.x,u.y)),x.uniforms.shadow_pass.value=G.map.texture,x.uniforms.resolution.value=G.mapSize,x.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(P,null,V,x,w,null),M.uniforms.shadow_pass.value=G.mapPass.texture,M.uniforms.resolution.value=G.mapSize,M.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(P,null,V,M,w,null)}function L(G,P,V,D){let R=null;const B=V.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(B!==void 0)R=B;else if(R=V.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const ct=R.uuid,st=P.uuid;let ot=m[ct];ot===void 0&&(ot={},m[ct]=ot);let lt=ot[st];lt===void 0&&(lt=R.clone(),ot[st]=lt,P.addEventListener("dispose",Y)),R=lt}if(R.visible=P.visible,R.wireframe=P.wireframe,D===wa?R.side=P.shadowSide!==null?P.shadowSide:P.side:R.side=P.shadowSide!==null?P.shadowSide:g[P.side],R.alphaMap=P.alphaMap,R.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,R.map=P.map,R.clipShadows=P.clipShadows,R.clippingPlanes=P.clippingPlanes,R.clipIntersection=P.clipIntersection,R.displacementMap=P.displacementMap,R.displacementScale=P.displacementScale,R.displacementBias=P.displacementBias,R.wireframeLinewidth=P.wireframeLinewidth,R.linewidth=P.linewidth,V.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ct=o.properties.get(R);ct.light=V}return R}function U(G,P,V,D,R){if(G.visible===!1)return;if(G.layers.test(P.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&R===wa)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,G.matrixWorld);const st=e.update(G),ot=G.material;if(Array.isArray(ot)){const lt=st.groups;for(let q=0,it=lt.length;q<it;q++){const k=lt[q],_t=ot[k.materialIndex];if(_t&&_t.visible){const yt=L(G,_t,D,R);G.onBeforeShadow(o,G,P,V,st,yt,k),o.renderBufferDirect(V,null,st,yt,G,k),G.onAfterShadow(o,G,P,V,st,yt,k)}}}else if(ot.visible){const lt=L(G,ot,D,R);G.onBeforeShadow(o,G,P,V,st,lt,null),o.renderBufferDirect(V,null,st,lt,G,null),G.onAfterShadow(o,G,P,V,st,lt,null)}}const ct=G.children;for(let st=0,ot=ct.length;st<ot;st++)U(ct[st],P,V,D,R)}function Y(G){G.target.removeEventListener("dispose",Y);for(const V in m){const D=m[V],R=G.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}const yR={[Yd]:Wd,[jd]:Qd,[Zd]:Jd,[ho]:Kd,[Wd]:Yd,[Qd]:jd,[Jd]:Zd,[Kd]:ho};function MR(o,e){function i(){let F=!1;const Bt=new nn;let bt=null;const Gt=new nn(0,0,0,0);return{setMask:function(At){bt!==At&&!F&&(o.colorMask(At,At,At,At),bt=At)},setLocked:function(At){F=At},setClear:function(At,vt,qt,ce,Be){Be===!0&&(At*=ce,vt*=ce,qt*=ce),Bt.set(At,vt,qt,ce),Gt.equals(Bt)===!1&&(o.clearColor(At,vt,qt,ce),Gt.copy(Bt))},reset:function(){F=!1,bt=null,Gt.set(-1,0,0,0)}}}function s(){let F=!1,Bt=!1,bt=null,Gt=null,At=null;return{setReversed:function(vt){if(Bt!==vt){const qt=e.get("EXT_clip_control");vt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Bt=vt;const ce=At;At=null,this.setClear(ce)}},getReversed:function(){return Bt},setTest:function(vt){vt?ut(o.DEPTH_TEST):wt(o.DEPTH_TEST)},setMask:function(vt){bt!==vt&&!F&&(o.depthMask(vt),bt=vt)},setFunc:function(vt){if(Bt&&(vt=yR[vt]),Gt!==vt){switch(vt){case Yd:o.depthFunc(o.NEVER);break;case Wd:o.depthFunc(o.ALWAYS);break;case jd:o.depthFunc(o.LESS);break;case ho:o.depthFunc(o.LEQUAL);break;case Zd:o.depthFunc(o.EQUAL);break;case Kd:o.depthFunc(o.GEQUAL);break;case Qd:o.depthFunc(o.GREATER);break;case Jd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Gt=vt}},setLocked:function(vt){F=vt},setClear:function(vt){At!==vt&&(Bt&&(vt=1-vt),o.clearDepth(vt),At=vt)},reset:function(){F=!1,bt=null,Gt=null,At=null,Bt=!1}}}function u(){let F=!1,Bt=null,bt=null,Gt=null,At=null,vt=null,qt=null,ce=null,Be=null;return{setTest:function(de){F||(de?ut(o.STENCIL_TEST):wt(o.STENCIL_TEST))},setMask:function(de){Bt!==de&&!F&&(o.stencilMask(de),Bt=de)},setFunc:function(de,He,cn){(bt!==de||Gt!==He||At!==cn)&&(o.stencilFunc(de,He,cn),bt=de,Gt=He,At=cn)},setOp:function(de,He,cn){(vt!==de||qt!==He||ce!==cn)&&(o.stencilOp(de,He,cn),vt=de,qt=He,ce=cn)},setLocked:function(de){F=de},setClear:function(de){Be!==de&&(o.clearStencil(de),Be=de)},reset:function(){F=!1,Bt=null,bt=null,Gt=null,At=null,vt=null,qt=null,ce=null,Be=null}}}const f=new i,h=new s,d=new u,p=new WeakMap,m=new WeakMap;let _={},g={},x=new WeakMap,M=[],b=null,w=!1,y=null,S=null,z=null,L=null,U=null,Y=null,G=null,P=new xe(0,0,0),V=0,D=!1,R=null,B=null,ct=null,st=null,ot=null;const lt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,it=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(k)[1]),q=it>=1):k.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),q=it>=2);let _t=null,yt={};const It=o.getParameter(o.SCISSOR_BOX),Jt=o.getParameter(o.VIEWPORT),ge=new nn().fromArray(It),C=new nn().fromArray(Jt);function W(F,Bt,bt,Gt){const At=new Uint8Array(4),vt=o.createTexture();o.bindTexture(F,vt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let qt=0;qt<bt;qt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(Bt,0,o.RGBA,1,1,Gt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(Bt+qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return vt}const gt={};gt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ut(o.DEPTH_TEST),h.setFunc(ho),ue(!1),oe(u_),ut(o.CULL_FACE),I(Sr);function ut(F){_[F]!==!0&&(o.enable(F),_[F]=!0)}function wt(F){_[F]!==!1&&(o.disable(F),_[F]=!1)}function St(F,Bt){return g[F]!==Bt?(o.bindFramebuffer(F,Bt),g[F]=Bt,F===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Bt),F===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Bt),!0):!1}function Et(F,Bt){let bt=M,Gt=!1;if(F){bt=x.get(Bt),bt===void 0&&(bt=[],x.set(Bt,bt));const At=F.textures;if(bt.length!==At.length||bt[0]!==o.COLOR_ATTACHMENT0){for(let vt=0,qt=At.length;vt<qt;vt++)bt[vt]=o.COLOR_ATTACHMENT0+vt;bt.length=At.length,Gt=!0}}else bt[0]!==o.BACK&&(bt[0]=o.BACK,Gt=!0);Gt&&o.drawBuffers(bt)}function Tt(F){return b!==F?(o.useProgram(F),b=F,!0):!1}const Ct={[Qr]:o.FUNC_ADD,[dE]:o.FUNC_SUBTRACT,[pE]:o.FUNC_REVERSE_SUBTRACT};Ct[mE]=o.MIN,Ct[gE]=o.MAX;const jt={[vE]:o.ZERO,[_E]:o.ONE,[xE]:o.SRC_COLOR,[kd]:o.SRC_ALPHA,[bE]:o.SRC_ALPHA_SATURATE,[EE]:o.DST_COLOR,[yE]:o.DST_ALPHA,[SE]:o.ONE_MINUS_SRC_COLOR,[qd]:o.ONE_MINUS_SRC_ALPHA,[TE]:o.ONE_MINUS_DST_COLOR,[ME]:o.ONE_MINUS_DST_ALPHA,[AE]:o.CONSTANT_COLOR,[RE]:o.ONE_MINUS_CONSTANT_COLOR,[wE]:o.CONSTANT_ALPHA,[CE]:o.ONE_MINUS_CONSTANT_ALPHA};function I(F,Bt,bt,Gt,At,vt,qt,ce,Be,de){if(F===Sr){w===!0&&(wt(o.BLEND),w=!1);return}if(w===!1&&(ut(o.BLEND),w=!0),F!==hE){if(F!==y||de!==D){if((S!==Qr||U!==Qr)&&(o.blendEquation(o.FUNC_ADD),S=Qr,U=Qr),de)switch(F){case uo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vl:o.blendFunc(o.ONE,o.ONE);break;case c_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case f_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case uo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vl:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case c_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case f_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}z=null,L=null,Y=null,G=null,P.set(0,0,0),V=0,y=F,D=de}return}At=At||Bt,vt=vt||bt,qt=qt||Gt,(Bt!==S||At!==U)&&(o.blendEquationSeparate(Ct[Bt],Ct[At]),S=Bt,U=At),(bt!==z||Gt!==L||vt!==Y||qt!==G)&&(o.blendFuncSeparate(jt[bt],jt[Gt],jt[vt],jt[qt]),z=bt,L=Gt,Y=vt,G=qt),(ce.equals(P)===!1||Be!==V)&&(o.blendColor(ce.r,ce.g,ce.b,Be),P.copy(ce),V=Be),y=F,D=!1}function Ie(F,Bt){F.side===Ca?wt(o.CULL_FACE):ut(o.CULL_FACE);let bt=F.side===ni;Bt&&(bt=!bt),ue(bt),F.blending===uo&&F.transparent===!1?I(Sr):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),f.setMask(F.colorWrite);const Gt=F.stencilWrite;d.setTest(Gt),Gt&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(o.SAMPLE_ALPHA_TO_COVERAGE):wt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ue(F){R!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),R=F)}function oe(F){F!==uE?(ut(o.CULL_FACE),F!==B&&(F===u_?o.cullFace(o.BACK):F===cE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):wt(o.CULL_FACE),B=F}function Dt(F){F!==ct&&(q&&o.lineWidth(F),ct=F)}function fe(F,Bt,bt){F?(ut(o.POLYGON_OFFSET_FILL),(st!==Bt||ot!==bt)&&(o.polygonOffset(Bt,bt),st=Bt,ot=bt)):wt(o.POLYGON_OFFSET_FILL)}function Kt(F){F?ut(o.SCISSOR_TEST):wt(o.SCISSOR_TEST)}function ie(F){F===void 0&&(F=o.TEXTURE0+lt-1),_t!==F&&(o.activeTexture(F),_t=F)}function Ye(F,Bt,bt){bt===void 0&&(_t===null?bt=o.TEXTURE0+lt-1:bt=_t);let Gt=yt[bt];Gt===void 0&&(Gt={type:void 0,texture:void 0},yt[bt]=Gt),(Gt.type!==F||Gt.texture!==Bt)&&(_t!==bt&&(o.activeTexture(bt),_t=bt),o.bindTexture(F,Bt||gt[F]),Gt.type=F,Gt.texture=Bt)}function N(){const F=yt[_t];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{o.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{o.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{o.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{o.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{o.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(){try{o.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Wt(){try{o.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{o.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(F){ge.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),ge.copy(F))}function $t(F){C.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),C.copy(F))}function Zt(F,Bt){let bt=m.get(Bt);bt===void 0&&(bt=new WeakMap,m.set(Bt,bt));let Gt=bt.get(F);Gt===void 0&&(Gt=o.getUniformBlockIndex(Bt,F.name),bt.set(F,Gt))}function Ot(F,Bt){const Gt=m.get(Bt).get(F);p.get(Bt)!==Gt&&(o.uniformBlockBinding(Bt,Gt,F.__bindingPointIndex),p.set(Bt,Gt))}function ae(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},_t=null,yt={},g={},x=new WeakMap,M=[],b=null,w=!1,y=null,S=null,z=null,L=null,U=null,Y=null,G=null,P=new xe(0,0,0),V=0,D=!1,R=null,B=null,ct=null,st=null,ot=null,ge.set(0,0,o.canvas.width,o.canvas.height),C.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ut,disable:wt,bindFramebuffer:St,drawBuffers:Et,useProgram:Tt,setBlending:I,setMaterial:Ie,setFlipSided:ue,setCullFace:oe,setLineWidth:Dt,setPolygonOffset:fe,setScissorTest:Kt,activeTexture:ie,bindTexture:Ye,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:et,texImage2D:Wt,texImage3D:Mt,updateUBOMapping:Zt,uniformBlockBinding:Ot,texStorage2D:Lt,texStorage3D:Xt,texSubImage2D:pt,texSubImage3D:xt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Vt,scissor:Ht,viewport:$t,reset:ae}}function ER(o,e,i,s,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new qe,_=new WeakMap;let g;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,T){return M?new OffscreenCanvas(N,T):Dc("canvas")}function w(N,T,et){let pt=1;const xt=Ye(N);if((xt.width>et||xt.height>et)&&(pt=et/Math.max(xt.width,xt.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ft=Math.floor(pt*xt.width),Vt=Math.floor(pt*xt.height);g===void 0&&(g=b(ft,Vt));const Lt=T?b(ft,Vt):g;return Lt.width=ft,Lt.height=Vt,Lt.getContext("2d").drawImage(N,0,0,ft,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ft+"x"+Vt+")."),Lt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),N;return N}function y(N){return N.generateMipmaps}function S(N){o.generateMipmap(N)}function z(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(N,T,et,pt,xt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ft=T;if(T===o.RED&&(et===o.FLOAT&&(ft=o.R32F),et===o.HALF_FLOAT&&(ft=o.R16F),et===o.UNSIGNED_BYTE&&(ft=o.R8)),T===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.R8UI),et===o.UNSIGNED_SHORT&&(ft=o.R16UI),et===o.UNSIGNED_INT&&(ft=o.R32UI),et===o.BYTE&&(ft=o.R8I),et===o.SHORT&&(ft=o.R16I),et===o.INT&&(ft=o.R32I)),T===o.RG&&(et===o.FLOAT&&(ft=o.RG32F),et===o.HALF_FLOAT&&(ft=o.RG16F),et===o.UNSIGNED_BYTE&&(ft=o.RG8)),T===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RG8UI),et===o.UNSIGNED_SHORT&&(ft=o.RG16UI),et===o.UNSIGNED_INT&&(ft=o.RG32UI),et===o.BYTE&&(ft=o.RG8I),et===o.SHORT&&(ft=o.RG16I),et===o.INT&&(ft=o.RG32I)),T===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),et===o.UNSIGNED_INT&&(ft=o.RGB32UI),et===o.BYTE&&(ft=o.RGB8I),et===o.SHORT&&(ft=o.RGB16I),et===o.INT&&(ft=o.RGB32I)),T===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),et===o.UNSIGNED_INT&&(ft=o.RGBA32UI),et===o.BYTE&&(ft=o.RGBA8I),et===o.SHORT&&(ft=o.RGBA16I),et===o.INT&&(ft=o.RGBA32I)),T===o.RGB&&et===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),T===o.RGBA){const Vt=xt?wc:Pe.getTransfer(pt);et===o.FLOAT&&(ft=o.RGBA32F),et===o.HALF_FLOAT&&(ft=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ft=Vt===je?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ft}function U(N,T){let et;return N?T===null||T===ns||T===yl?et=o.DEPTH24_STENCIL8:T===Da?et=o.DEPTH32F_STENCIL8:T===Sl&&(et=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ns||T===yl?et=o.DEPTH_COMPONENT24:T===Da?et=o.DEPTH_COMPONENT32F:T===Sl&&(et=o.DEPTH_COMPONENT16),et}function Y(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Xi&&N.minFilter!==ra?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function G(N){const T=N.target;T.removeEventListener("dispose",G),V(T),T.isVideoTexture&&_.delete(T)}function P(N){const T=N.target;T.removeEventListener("dispose",P),R(T)}function V(N){const T=s.get(N);if(T.__webglInit===void 0)return;const et=N.source,pt=x.get(et);if(pt){const xt=pt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&D(N),Object.keys(pt).length===0&&x.delete(et)}s.remove(N)}function D(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const et=N.source,pt=x.get(et);delete pt[T.__cacheKey],h.memory.textures--}function R(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(T.__webglFramebuffer[pt]))for(let xt=0;xt<T.__webglFramebuffer[pt].length;xt++)o.deleteFramebuffer(T.__webglFramebuffer[pt][xt]);else o.deleteFramebuffer(T.__webglFramebuffer[pt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let pt=0;pt<T.__webglFramebuffer.length;pt++)o.deleteFramebuffer(T.__webglFramebuffer[pt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pt=0;pt<T.__webglColorRenderbuffer.length;pt++)T.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[pt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const et=N.textures;for(let pt=0,xt=et.length;pt<xt;pt++){const ft=s.get(et[pt]);ft.__webglTexture&&(o.deleteTexture(ft.__webglTexture),h.memory.textures--),s.remove(et[pt])}s.remove(N)}let B=0;function ct(){B=0}function st(){const N=B;return N>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),B+=1,N}function ot(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function lt(N,T){const et=s.get(N);if(N.isVideoTexture&&Kt(N),N.isRenderTargetTexture===!1&&N.version>0&&et.__version!==N.version){const pt=N.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gt(et,N,T);return}}i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+T)}function q(N,T){const et=s.get(N);if(N.version>0&&et.__version!==N.version){gt(et,N,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+T)}function it(N,T){const et=s.get(N);if(N.version>0&&et.__version!==N.version){gt(et,N,T);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+T)}function k(N,T){const et=s.get(N);if(N.version>0&&et.__version!==N.version){ut(et,N,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+T)}const _t={[ep]:o.REPEAT,[$r]:o.CLAMP_TO_EDGE,[np]:o.MIRRORED_REPEAT},yt={[Xi]:o.NEAREST,[FE]:o.NEAREST_MIPMAP_NEAREST,[Ku]:o.NEAREST_MIPMAP_LINEAR,[ra]:o.LINEAR,[hd]:o.LINEAR_MIPMAP_NEAREST,[ts]:o.LINEAR_MIPMAP_LINEAR},It={[kE]:o.NEVER,[KE]:o.ALWAYS,[qE]:o.LESS,[yx]:o.LEQUAL,[YE]:o.EQUAL,[ZE]:o.GEQUAL,[WE]:o.GREATER,[jE]:o.NOTEQUAL};function Jt(N,T){if(T.type===Da&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ra||T.magFilter===hd||T.magFilter===Ku||T.magFilter===ts||T.minFilter===ra||T.minFilter===hd||T.minFilter===Ku||T.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,_t[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,_t[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,_t[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,yt[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Xi||T.minFilter!==Ku&&T.minFilter!==ts||T.type===Da&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ge(N,T){let et=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",G));const pt=T.source;let xt=x.get(pt);xt===void 0&&(xt={},x.set(pt,xt));const ft=ot(T);if(ft!==N.__cacheKey){xt[ft]===void 0&&(xt[ft]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),xt[ft].usedTimes++;const Vt=xt[N.__cacheKey];Vt!==void 0&&(xt[N.__cacheKey].usedTimes--,Vt.usedTimes===0&&D(T)),N.__cacheKey=ft,N.__webglTexture=xt[ft].texture}return et}function C(N,T,et){return Math.floor(Math.floor(N/et)/T)}function W(N,T,et,pt){const ft=N.updateRanges;if(ft.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,et,pt,T.data);else{ft.sort((Mt,Ht)=>Mt.start-Ht.start);let Vt=0;for(let Mt=1;Mt<ft.length;Mt++){const Ht=ft[Vt],$t=ft[Mt],Zt=Ht.start+Ht.count,Ot=C($t.start,T.width,4),ae=C(Ht.start,T.width,4);$t.start<=Zt+1&&Ot===ae&&C($t.start+$t.count-1,T.width,4)===Ot?Ht.count=Math.max(Ht.count,$t.start+$t.count-Ht.start):(++Vt,ft[Vt]=$t)}ft.length=Vt+1;const Lt=o.getParameter(o.UNPACK_ROW_LENGTH),Xt=o.getParameter(o.UNPACK_SKIP_PIXELS),Wt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Mt=0,Ht=ft.length;Mt<Ht;Mt++){const $t=ft[Mt],Zt=Math.floor($t.start/4),Ot=Math.ceil($t.count/4),ae=Zt%T.width,F=Math.floor(Zt/T.width),Bt=Ot,bt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ae),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),i.texSubImage2D(o.TEXTURE_2D,0,ae,F,Bt,bt,et,pt,T.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Lt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Xt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Wt)}}function gt(N,T,et){let pt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=o.TEXTURE_3D);const xt=ge(N,T),ft=T.source;i.bindTexture(pt,N.__webglTexture,o.TEXTURE0+et);const Vt=s.get(ft);if(ft.version!==Vt.__version||xt===!0){i.activeTexture(o.TEXTURE0+et);const Lt=Pe.getPrimaries(Pe.workingColorSpace),Xt=T.colorSpace===xr?null:Pe.getPrimaries(T.colorSpace),Wt=T.colorSpace===xr||Lt===Xt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Mt=w(T.image,!1,u.maxTextureSize);Mt=ie(T,Mt);const Ht=f.convert(T.format,T.colorSpace),$t=f.convert(T.type);let Zt=L(T.internalFormat,Ht,$t,T.colorSpace,T.isVideoTexture);Jt(pt,T);let Ot;const ae=T.mipmaps,F=T.isVideoTexture!==!0,Bt=Vt.__version===void 0||xt===!0,bt=ft.dataReady,Gt=Y(T,Mt);if(T.isDepthTexture)Zt=U(T.format===El,T.type),Bt&&(F?i.texStorage2D(o.TEXTURE_2D,1,Zt,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,Zt,Mt.width,Mt.height,0,Ht,$t,null));else if(T.isDataTexture)if(ae.length>0){F&&Bt&&i.texStorage2D(o.TEXTURE_2D,Gt,Zt,ae[0].width,ae[0].height);for(let At=0,vt=ae.length;At<vt;At++)Ot=ae[At],F?bt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,Ot.width,Ot.height,Ht,$t,Ot.data):i.texImage2D(o.TEXTURE_2D,At,Zt,Ot.width,Ot.height,0,Ht,$t,Ot.data);T.generateMipmaps=!1}else F?(Bt&&i.texStorage2D(o.TEXTURE_2D,Gt,Zt,Mt.width,Mt.height),bt&&W(T,Mt,Ht,$t)):i.texImage2D(o.TEXTURE_2D,0,Zt,Mt.width,Mt.height,0,Ht,$t,Mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&Bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Zt,ae[0].width,ae[0].height,Mt.depth);for(let At=0,vt=ae.length;At<vt;At++)if(Ot=ae[At],T.format!==Gi)if(Ht!==null)if(F){if(bt)if(T.layerUpdates.size>0){const qt=I_(Ot.width,Ot.height,T.format,T.type);for(const ce of T.layerUpdates){const Be=Ot.data.subarray(ce*qt/Ot.data.BYTES_PER_ELEMENT,(ce+1)*qt/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,ce,Ot.width,Ot.height,1,Ht,Be)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,Ot.width,Ot.height,Mt.depth,Ht,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,At,Zt,Ot.width,Ot.height,Mt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?bt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,Ot.width,Ot.height,Mt.depth,Ht,$t,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,At,Zt,Ot.width,Ot.height,Mt.depth,0,Ht,$t,Ot.data)}else{F&&Bt&&i.texStorage2D(o.TEXTURE_2D,Gt,Zt,ae[0].width,ae[0].height);for(let At=0,vt=ae.length;At<vt;At++)Ot=ae[At],T.format!==Gi?Ht!==null?F?bt&&i.compressedTexSubImage2D(o.TEXTURE_2D,At,0,0,Ot.width,Ot.height,Ht,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,At,Zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?bt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,Ot.width,Ot.height,Ht,$t,Ot.data):i.texImage2D(o.TEXTURE_2D,At,Zt,Ot.width,Ot.height,0,Ht,$t,Ot.data)}else if(T.isDataArrayTexture)if(F){if(Bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Zt,Mt.width,Mt.height,Mt.depth),bt)if(T.layerUpdates.size>0){const At=I_(Mt.width,Mt.height,T.format,T.type);for(const vt of T.layerUpdates){const qt=Mt.data.subarray(vt*At/Mt.data.BYTES_PER_ELEMENT,(vt+1)*At/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Mt.width,Mt.height,1,Ht,$t,qt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ht,$t,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,Mt.width,Mt.height,Mt.depth,0,Ht,$t,Mt.data);else if(T.isData3DTexture)F?(Bt&&i.texStorage3D(o.TEXTURE_3D,Gt,Zt,Mt.width,Mt.height,Mt.depth),bt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ht,$t,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,Zt,Mt.width,Mt.height,Mt.depth,0,Ht,$t,Mt.data);else if(T.isFramebufferTexture){if(Bt)if(F)i.texStorage2D(o.TEXTURE_2D,Gt,Zt,Mt.width,Mt.height);else{let At=Mt.width,vt=Mt.height;for(let qt=0;qt<Gt;qt++)i.texImage2D(o.TEXTURE_2D,qt,Zt,At,vt,0,Ht,$t,null),At>>=1,vt>>=1}}else if(ae.length>0){if(F&&Bt){const At=Ye(ae[0]);i.texStorage2D(o.TEXTURE_2D,Gt,Zt,At.width,At.height)}for(let At=0,vt=ae.length;At<vt;At++)Ot=ae[At],F?bt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,Ht,$t,Ot):i.texImage2D(o.TEXTURE_2D,At,Zt,Ht,$t,Ot);T.generateMipmaps=!1}else if(F){if(Bt){const At=Ye(Mt);i.texStorage2D(o.TEXTURE_2D,Gt,Zt,At.width,At.height)}bt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ht,$t,Mt)}else i.texImage2D(o.TEXTURE_2D,0,Zt,Ht,$t,Mt);y(T)&&S(pt),Vt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ut(N,T,et){if(T.image.length!==6)return;const pt=ge(N,T),xt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+et);const ft=s.get(xt);if(xt.version!==ft.__version||pt===!0){i.activeTexture(o.TEXTURE0+et);const Vt=Pe.getPrimaries(Pe.workingColorSpace),Lt=T.colorSpace===xr?null:Pe.getPrimaries(T.colorSpace),Xt=T.colorSpace===xr||Vt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);const Wt=T.isCompressedTexture||T.image[0].isCompressedTexture,Mt=T.image[0]&&T.image[0].isDataTexture,Ht=[];for(let vt=0;vt<6;vt++)!Wt&&!Mt?Ht[vt]=w(T.image[vt],!0,u.maxCubemapSize):Ht[vt]=Mt?T.image[vt].image:T.image[vt],Ht[vt]=ie(T,Ht[vt]);const $t=Ht[0],Zt=f.convert(T.format,T.colorSpace),Ot=f.convert(T.type),ae=L(T.internalFormat,Zt,Ot,T.colorSpace),F=T.isVideoTexture!==!0,Bt=ft.__version===void 0||pt===!0,bt=xt.dataReady;let Gt=Y(T,$t);Jt(o.TEXTURE_CUBE_MAP,T);let At;if(Wt){F&&Bt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ae,$t.width,$t.height);for(let vt=0;vt<6;vt++){At=Ht[vt].mipmaps;for(let qt=0;qt<At.length;qt++){const ce=At[qt];T.format!==Gi?Zt!==null?F?bt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,0,0,ce.width,ce.height,Zt,ce.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,ae,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,0,0,ce.width,ce.height,Zt,Ot,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,ae,ce.width,ce.height,0,Zt,Ot,ce.data)}}}else{if(At=T.mipmaps,F&&Bt){At.length>0&&Gt++;const vt=Ye(Ht[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ae,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){F?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Ht[vt].width,Ht[vt].height,Zt,Ot,Ht[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ae,Ht[vt].width,Ht[vt].height,0,Zt,Ot,Ht[vt].data);for(let qt=0;qt<At.length;qt++){const Be=At[qt].image[vt].image;F?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,0,0,Be.width,Be.height,Zt,Ot,Be.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,ae,Be.width,Be.height,0,Zt,Ot,Be.data)}}else{F?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Zt,Ot,Ht[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ae,Zt,Ot,Ht[vt]);for(let qt=0;qt<At.length;qt++){const ce=At[qt];F?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,0,0,Zt,Ot,ce.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,ae,Zt,Ot,ce.image[vt])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),ft.__version=xt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function wt(N,T,et,pt,xt,ft){const Vt=f.convert(et.format,et.colorSpace),Lt=f.convert(et.type),Xt=L(et.internalFormat,Vt,Lt,et.colorSpace),Wt=s.get(T),Mt=s.get(et);if(Mt.__renderTarget=T,!Wt.__hasExternalTextures){const Ht=Math.max(1,T.width>>ft),$t=Math.max(1,T.height>>ft);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,ft,Xt,Ht,$t,T.depth,0,Vt,Lt,null):i.texImage2D(xt,ft,Xt,Ht,$t,0,Vt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),fe(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,xt,Mt.__webglTexture,0,Dt(T)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,xt,Mt.__webglTexture,ft),i.bindFramebuffer(o.FRAMEBUFFER,null)}function St(N,T,et){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const pt=T.depthTexture,xt=pt&&pt.isDepthTexture?pt.type:null,ft=U(T.stencilBuffer,xt),Vt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=Dt(T);fe(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,ft,T.width,T.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,ft,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ft,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Vt,o.RENDERBUFFER,N)}else{const pt=T.textures;for(let xt=0;xt<pt.length;xt++){const ft=pt[xt],Vt=f.convert(ft.format,ft.colorSpace),Lt=f.convert(ft.type),Xt=L(ft.internalFormat,Vt,Lt,ft.colorSpace),Wt=Dt(T);et&&fe(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt,Xt,T.width,T.height):fe(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Wt,Xt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Xt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Et(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=s.get(T.depthTexture);pt.__renderTarget=T,(!pt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),lt(T.depthTexture,0);const xt=pt.__webglTexture,ft=Dt(T);if(T.depthTexture.format===Ml)fe(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(T.depthTexture.format===El)fe(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Tt(N){const T=s.get(N),et=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const pt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){const xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",xt)};pt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=pt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const pt=N.texture.mipmaps;pt&&pt.length>0?Et(T.__webglFramebuffer[0],N):Et(T.__webglFramebuffer,N)}else if(et){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=o.createRenderbuffer(),St(T.__webglDepthbuffer[pt],N,!1);else{const xt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,ft)}}else{const pt=N.texture.mipmaps;if(pt&&pt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),St(T.__webglDepthbuffer,N,!1);else{const xt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,ft)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(N,T,et){const pt=s.get(N);T!==void 0&&wt(pt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&Tt(N)}function jt(N){const T=N.texture,et=s.get(N),pt=s.get(T);N.addEventListener("dispose",P);const xt=N.textures,ft=N.isWebGLCubeRenderTarget===!0,Vt=xt.length>1;if(Vt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=T.version,h.memory.textures++),ft){et.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer[Lt]=[];for(let Xt=0;Xt<T.mipmaps.length;Xt++)et.__webglFramebuffer[Lt][Xt]=o.createFramebuffer()}else et.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer=[];for(let Lt=0;Lt<T.mipmaps.length;Lt++)et.__webglFramebuffer[Lt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Vt)for(let Lt=0,Xt=xt.length;Lt<Xt;Lt++){const Wt=s.get(xt[Lt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&fe(N)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Lt=0;Lt<xt.length;Lt++){const Xt=xt[Lt];et.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[Lt]);const Wt=f.convert(Xt.format,Xt.colorSpace),Mt=f.convert(Xt.type),Ht=L(Xt.internalFormat,Wt,Mt,Xt.colorSpace,N.isXRRenderTarget===!0),$t=Dt(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Ht,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,et.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),St(et.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ft){i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),Jt(o.TEXTURE_CUBE_MAP,T);for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Xt=0;Xt<T.mipmaps.length;Xt++)wt(et.__webglFramebuffer[Lt][Xt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Xt);else wt(et.__webglFramebuffer[Lt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);y(T)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Vt){for(let Lt=0,Xt=xt.length;Lt<Xt;Lt++){const Wt=xt[Lt],Mt=s.get(Wt);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),Jt(o.TEXTURE_2D,Wt),wt(et.__webglFramebuffer,N,Wt,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),y(Wt)&&S(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Lt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,pt.__webglTexture),Jt(Lt,T),T.mipmaps&&T.mipmaps.length>0)for(let Xt=0;Xt<T.mipmaps.length;Xt++)wt(et.__webglFramebuffer[Xt],N,T,o.COLOR_ATTACHMENT0,Lt,Xt);else wt(et.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Lt,0);y(T)&&S(Lt),i.unbindTexture()}N.depthBuffer&&Tt(N)}function I(N){const T=N.textures;for(let et=0,pt=T.length;et<pt;et++){const xt=T[et];if(y(xt)){const ft=z(N),Vt=s.get(xt).__webglTexture;i.bindTexture(ft,Vt),S(ft),i.unbindTexture()}}}const Ie=[],ue=[];function oe(N){if(N.samples>0){if(fe(N)===!1){const T=N.textures,et=N.width,pt=N.height;let xt=o.COLOR_BUFFER_BIT;const ft=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Vt=s.get(N),Lt=T.length>1;if(Lt)for(let Wt=0;Wt<T.length;Wt++)i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const Xt=N.texture.mipmaps;Xt&&Xt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Wt=0;Wt<T.length;Wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);const Mt=s.get(T[Wt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Mt,0)}o.blitFramebuffer(0,0,et,pt,0,0,et,pt,xt,o.NEAREST),p===!0&&(Ie.length=0,ue.length=0,Ie.push(o.COLOR_ATTACHMENT0+Wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ie.push(ft),ue.push(ft),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ue)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ie))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let Wt=0;Wt<T.length;Wt++){i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);const Mt=s.get(T[Wt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,Mt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Dt(N){return Math.min(u.maxSamples,N.samples)}function fe(N){const T=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Kt(N){const T=h.render.frame;_.get(N)!==T&&(_.set(N,T),N.update())}function ie(N,T){const et=N.colorSpace,pt=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||et!==go&&et!==xr&&(Pe.getTransfer(et)===je?(pt!==Gi||xt!==Oa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),T}function Ye(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=st,this.resetTextureUnits=ct,this.setTexture2D=lt,this.setTexture2DArray=q,this.setTexture3D=it,this.setTextureCube=k,this.rebindTextures=Ct,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=fe}function TR(o,e){function i(s,u=xr){let f;const h=Pe.getTransfer(u);if(s===Oa)return o.UNSIGNED_BYTE;if(s===Pp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===zp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===mx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===dx)return o.BYTE;if(s===px)return o.SHORT;if(s===Sl)return o.UNSIGNED_SHORT;if(s===Op)return o.INT;if(s===ns)return o.UNSIGNED_INT;if(s===Da)return o.FLOAT;if(s===bl)return o.HALF_FLOAT;if(s===gx)return o.ALPHA;if(s===vx)return o.RGB;if(s===Gi)return o.RGBA;if(s===Ml)return o.DEPTH_COMPONENT;if(s===El)return o.DEPTH_STENCIL;if(s===_x)return o.RED;if(s===Ip)return o.RED_INTEGER;if(s===xx)return o.RG;if(s===Bp)return o.RG_INTEGER;if(s===Fp)return o.RGBA_INTEGER;if(s===Mc||s===Ec||s===Tc||s===bc)if(h===je)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Mc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ec)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Mc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ec)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===bc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ip||s===ap||s===rp||s===sp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===ip)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ap)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===rp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===sp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===op||s===lp||s===up)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===op||s===lp)return h===je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===up)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===cp||s===fp||s===hp||s===dp||s===pp||s===mp||s===gp||s===vp||s===_p||s===xp||s===Sp||s===yp||s===Mp||s===Ep)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===cp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===fp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===hp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===dp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===pp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===mp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===gp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===vp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===_p)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===xp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Sp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===yp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Mp)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ep)return h===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ac||s===Tp||s===bp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Ac)return h===je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Tp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===bp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Sx||s===Ap||s===Rp||s===wp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Ac)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Ap)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Rp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===wp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===yl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const bR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AR=`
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

}`;class RR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const u=new ii,f=e.properties.get(u);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=u}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new qi({vertexShader:bR,fragmentShader:AR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Na(new Lc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wR extends _o{constructor(e,i){super();const s=this;let u=null,f=1,h=null,d="local-floor",p=1,m=null,_=null,g=null,x=null,M=null,b=null;const w=new RR,y=i.getContextAttributes();let S=null,z=null;const L=[],U=[],Y=new qe;let G=null;const P=new Ci;P.viewport=new nn;const V=new Ci;V.viewport=new nn;const D=[P,V],R=new jT;let B=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let W=L[C];return W===void 0&&(W=new Ld,L[C]=W),W.getTargetRaySpace()},this.getControllerGrip=function(C){let W=L[C];return W===void 0&&(W=new Ld,L[C]=W),W.getGripSpace()},this.getHand=function(C){let W=L[C];return W===void 0&&(W=new Ld,L[C]=W),W.getHandSpace()};function st(C){const W=U.indexOf(C.inputSource);if(W===-1)return;const gt=L[W];gt!==void 0&&(gt.update(C.inputSource,C.frame,m||h),gt.dispatchEvent({type:C.type,data:C.inputSource}))}function ot(){u.removeEventListener("select",st),u.removeEventListener("selectstart",st),u.removeEventListener("selectend",st),u.removeEventListener("squeeze",st),u.removeEventListener("squeezestart",st),u.removeEventListener("squeezeend",st),u.removeEventListener("end",ot),u.removeEventListener("inputsourceschange",lt);for(let C=0;C<L.length;C++){const W=U[C];W!==null&&(U[C]=null,L[C].disconnect(W))}B=null,ct=null,w.reset(),e.setRenderTarget(S),M=null,x=null,g=null,u=null,z=null,ge.stop(),s.isPresenting=!1,e.setPixelRatio(G),e.setSize(Y.width,Y.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){d=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(C){m=C},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return g},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(C){if(u=C,u!==null){if(S=e.getRenderTarget(),u.addEventListener("select",st),u.addEventListener("selectstart",st),u.addEventListener("selectend",st),u.addEventListener("squeeze",st),u.addEventListener("squeezestart",st),u.addEventListener("squeezeend",st),u.addEventListener("end",ot),u.addEventListener("inputsourceschange",lt),y.xrCompatible!==!0&&await i.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(Y),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,ut=null,wt=null;y.depth&&(wt=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,gt=y.stencil?El:Ml,ut=y.stencil?yl:ns);const St={colorFormat:i.RGBA8,depthFormat:wt,scaleFactor:f};g=new XRWebGLBinding(u,i),x=g.createProjectionLayer(St),u.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),z=new is(x.textureWidth,x.textureHeight,{format:Gi,type:Oa,depthTexture:new Nx(x.textureWidth,x.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,gt),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),z=new is(M.framebufferWidth,M.framebufferHeight,{format:Gi,type:Oa,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await u.requestReferenceSpace(d),ge.setContext(u),ge.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function lt(C){for(let W=0;W<C.removed.length;W++){const gt=C.removed[W],ut=U.indexOf(gt);ut>=0&&(U[ut]=null,L[ut].disconnect(gt))}for(let W=0;W<C.added.length;W++){const gt=C.added[W];let ut=U.indexOf(gt);if(ut===-1){for(let St=0;St<L.length;St++)if(St>=U.length){U.push(gt),ut=St;break}else if(U[St]===null){U[St]=gt,ut=St;break}if(ut===-1)break}const wt=L[ut];wt&&wt.connect(gt)}}const q=new at,it=new at;function k(C,W,gt){q.setFromMatrixPosition(W.matrixWorld),it.setFromMatrixPosition(gt.matrixWorld);const ut=q.distanceTo(it),wt=W.projectionMatrix.elements,St=gt.projectionMatrix.elements,Et=wt[14]/(wt[10]-1),Tt=wt[14]/(wt[10]+1),Ct=(wt[9]+1)/wt[5],jt=(wt[9]-1)/wt[5],I=(wt[8]-1)/wt[0],Ie=(St[8]+1)/St[0],ue=Et*I,oe=Et*Ie,Dt=ut/(-I+Ie),fe=Dt*-I;if(W.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(fe),C.translateZ(Dt),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),wt[10]===-1)C.projectionMatrix.copy(W.projectionMatrix),C.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Kt=Et+Dt,ie=Tt+Dt,Ye=ue-fe,N=oe+(ut-fe),T=Ct*Tt/ie*Kt,et=jt*Tt/ie*Kt;C.projectionMatrix.makePerspective(Ye,N,T,et,Kt,ie),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function _t(C,W){W===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(W.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(u===null)return;let W=C.near,gt=C.far;w.texture!==null&&(w.depthNear>0&&(W=w.depthNear),w.depthFar>0&&(gt=w.depthFar)),R.near=V.near=P.near=W,R.far=V.far=P.far=gt,(B!==R.near||ct!==R.far)&&(u.updateRenderState({depthNear:R.near,depthFar:R.far}),B=R.near,ct=R.far),P.layers.mask=C.layers.mask|2,V.layers.mask=C.layers.mask|4,R.layers.mask=P.layers.mask|V.layers.mask;const ut=C.parent,wt=R.cameras;_t(R,ut);for(let St=0;St<wt.length;St++)_t(wt[St],ut);wt.length===2?k(R,P,V):R.projectionMatrix.copy(P.projectionMatrix),yt(C,R,ut)};function yt(C,W,gt){gt===null?C.matrix.copy(W.matrixWorld):(C.matrix.copy(gt.matrixWorld),C.matrix.invert(),C.matrix.multiply(W.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(W.projectionMatrix),C.projectionMatrixInverse.copy(W.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Tl*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(C){p=C,x!==null&&(x.fixedFoveation=C),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=C)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(R)};let It=null;function Jt(C,W){if(_=W.getViewerPose(m||h),b=W,_!==null){const gt=_.views;M!==null&&(e.setRenderTargetFramebuffer(z,M.framebuffer),e.setRenderTarget(z));let ut=!1;gt.length!==R.cameras.length&&(R.cameras.length=0,ut=!0);for(let Et=0;Et<gt.length;Et++){const Tt=gt[Et];let Ct=null;if(M!==null)Ct=M.getViewport(Tt);else{const I=g.getViewSubImage(x,Tt);Ct=I.viewport,Et===0&&(e.setRenderTargetTextures(z,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(z))}let jt=D[Et];jt===void 0&&(jt=new Ci,jt.layers.enable(Et),jt.viewport=new nn,D[Et]=jt),jt.matrix.fromArray(Tt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Tt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Et===0&&(R.matrix.copy(jt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ut===!0&&R.cameras.push(jt)}const wt=u.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&g){const Et=g.getDepthInformation(gt[0]);Et&&Et.isValid&&Et.texture&&w.init(e,Et,u.renderState)}}for(let gt=0;gt<L.length;gt++){const ut=U[gt],wt=L[gt];ut!==null&&wt!==void 0&&wt.update(ut,W,m||h)}It&&It(C,W),W.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:W}),b=null}const ge=new Lx;ge.setAnimationLoop(Jt),this.setAnimationLoop=function(C){It=C},this.dispose=function(){}}}const Zr=new Pa,CR=new un;function DR(o,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,wx(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,z,L,U){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),g(y,S)):S.isMeshPhongMaterial?(f(y,S),_(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,U)):S.isMeshMatcapMaterial?(f(y,S),b(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),w(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(h(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?p(y,S,z,L):S.isSpriteMaterial?m(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===ni&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===ni&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const z=e.get(S),L=z.envMap,U=z.envMapRotation;L&&(y.envMap.value=L,Zr.copy(U),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),y.envMapRotation.value.setFromMatrix4(CR.makeRotationFromEuler(Zr)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,z,L){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*z,y.scale.value=L*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function g(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,z){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ni&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=z.texture,y.transmissionSamplerSize.value.set(z.width,z.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function w(y,S){const z=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(z.matrixWorld),y.nearDistance.value=z.shadow.camera.near,y.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function UR(o,e,i,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(z,L){const U=L.program;s.uniformBlockBinding(z,U)}function m(z,L){let U=u[z.id];U===void 0&&(b(z),U=_(z),u[z.id]=U,z.addEventListener("dispose",y));const Y=L.program;s.updateUBOMapping(z,Y);const G=e.render.frame;f[z.id]!==G&&(x(z),f[z.id]=G)}function _(z){const L=g();z.__bindingPointIndex=L;const U=o.createBuffer(),Y=z.__size,G=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,Y,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,U),U}function g(){for(let z=0;z<d;z++)if(h.indexOf(z)===-1)return h.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(z){const L=u[z.id],U=z.uniforms,Y=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let G=0,P=U.length;G<P;G++){const V=Array.isArray(U[G])?U[G]:[U[G]];for(let D=0,R=V.length;D<R;D++){const B=V[D];if(M(B,G,D,Y)===!0){const ct=B.__offset,st=Array.isArray(B.value)?B.value:[B.value];let ot=0;for(let lt=0;lt<st.length;lt++){const q=st[lt],it=w(q);typeof q=="number"||typeof q=="boolean"?(B.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,ct+ot,B.__data)):q.isMatrix3?(B.__data[0]=q.elements[0],B.__data[1]=q.elements[1],B.__data[2]=q.elements[2],B.__data[3]=0,B.__data[4]=q.elements[3],B.__data[5]=q.elements[4],B.__data[6]=q.elements[5],B.__data[7]=0,B.__data[8]=q.elements[6],B.__data[9]=q.elements[7],B.__data[10]=q.elements[8],B.__data[11]=0):(q.toArray(B.__data,ot),ot+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ct,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(z,L,U,Y){const G=z.value,P=L+"_"+U;if(Y[P]===void 0)return typeof G=="number"||typeof G=="boolean"?Y[P]=G:Y[P]=G.clone(),!0;{const V=Y[P];if(typeof G=="number"||typeof G=="boolean"){if(V!==G)return Y[P]=G,!0}else if(V.equals(G)===!1)return V.copy(G),!0}return!1}function b(z){const L=z.uniforms;let U=0;const Y=16;for(let P=0,V=L.length;P<V;P++){const D=Array.isArray(L[P])?L[P]:[L[P]];for(let R=0,B=D.length;R<B;R++){const ct=D[R],st=Array.isArray(ct.value)?ct.value:[ct.value];for(let ot=0,lt=st.length;ot<lt;ot++){const q=st[ot],it=w(q),k=U%Y,_t=k%it.boundary,yt=k+_t;U+=_t,yt!==0&&Y-yt<it.storage&&(U+=Y-yt),ct.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=U,U+=it.storage}}}const G=U%Y;return G>0&&(U+=Y-G),z.__size=U,z.__cache={},this}function w(z){const L={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(L.boundary=4,L.storage=4):z.isVector2?(L.boundary=8,L.storage=8):z.isVector3||z.isColor?(L.boundary=16,L.storage=12):z.isVector4?(L.boundary=16,L.storage=16):z.isMatrix3?(L.boundary=48,L.storage=48):z.isMatrix4?(L.boundary=64,L.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),L}function y(z){const L=z.target;L.removeEventListener("dispose",y);const U=h.indexOf(L.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(u[L.id]),delete u[L.id],delete f[L.id]}function S(){for(const z in u)o.deleteBuffer(u[z]);h=[],u={},f={}}return{bind:p,update:m,dispose:S}}class NR{constructor(e={}){const{canvas:i=dT(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),w=new Int32Array(4);let y=null,S=null;const z=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let Y=!1;this._outputColorSpace=vi;let G=0,P=0,V=null,D=-1,R=null;const B=new nn,ct=new nn;let st=null;const ot=new xe(0);let lt=0,q=i.width,it=i.height,k=1,_t=null,yt=null;const It=new nn(0,0,q,it),Jt=new nn(0,0,q,it);let ge=!1;const C=new Ux;let W=!1,gt=!1;const ut=new un,wt=new un,St=new at,Et=new nn,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function jt(){return V===null?k:1}let I=s;function Ie(A,K){return i.getContext(A,K)}try{const A={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Lp}`),i.addEventListener("webglcontextlost",Gt,!1),i.addEventListener("webglcontextrestored",At,!1),i.addEventListener("webglcontextcreationerror",vt,!1),I===null){const K="webgl2";if(I=Ie(K,A),I===null)throw Ie(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ue,oe,Dt,fe,Kt,ie,Ye,N,T,et,pt,xt,ft,Vt,Lt,Xt,Wt,Mt,Ht,$t,Zt,Ot,ae,F;function Bt(){ue=new GA(I),ue.init(),Ot=new TR(I,ue),oe=new PA(I,ue,e,Ot),Dt=new MR(I,ue),oe.reverseDepthBuffer&&x&&Dt.buffers.depth.setReversed(!0),fe=new qA(I),Kt=new uR,ie=new ER(I,ue,Dt,Kt,oe,Ot,fe),Ye=new IA(U),N=new VA(U),T=new QT(I),ae=new LA(I,T),et=new XA(I,T,fe,ae),pt=new WA(I,et,T,fe),Ht=new YA(I,oe,ie),Xt=new zA(Kt),xt=new lR(U,Ye,N,ue,oe,ae,Xt),ft=new DR(U,Kt),Vt=new fR,Lt=new vR(ue),Mt=new NA(U,Ye,N,Dt,pt,M,p),Wt=new SR(U,pt,oe),F=new UR(I,fe,oe,Dt),$t=new OA(I,ue,fe),Zt=new kA(I,ue,fe),fe.programs=xt.programs,U.capabilities=oe,U.extensions=ue,U.properties=Kt,U.renderLists=Vt,U.shadowMap=Wt,U.state=Dt,U.info=fe}Bt();const bt=new wR(U,I);this.xr=bt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(q,it,!1))},this.getSize=function(A){return A.set(q,it)},this.setSize=function(A,K,$=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,it=K,i.width=Math.floor(A*k),i.height=Math.floor(K*k),$===!0&&(i.style.width=A+"px",i.style.height=K+"px"),this.setViewport(0,0,A,K)},this.getDrawingBufferSize=function(A){return A.set(q*k,it*k).floor()},this.setDrawingBufferSize=function(A,K,$){q=A,it=K,k=$,i.width=Math.floor(A*$),i.height=Math.floor(K*$),this.setViewport(0,0,A,K)},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(It)},this.setViewport=function(A,K,$,rt){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,K,$,rt),Dt.viewport(B.copy(It).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(Jt)},this.setScissor=function(A,K,$,rt){A.isVector4?Jt.set(A.x,A.y,A.z,A.w):Jt.set(A,K,$,rt),Dt.scissor(ct.copy(Jt).multiplyScalar(k).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(A){Dt.setScissorTest(ge=A)},this.setOpaqueSort=function(A){_t=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(A=!0,K=!0,$=!0){let rt=0;if(A){let Q=!1;if(V!==null){const Rt=V.texture.format;Q=Rt===Fp||Rt===Bp||Rt===Ip}if(Q){const Rt=V.texture.type,Ut=Rt===Oa||Rt===ns||Rt===Sl||Rt===yl||Rt===Pp||Rt===zp,Nt=Mt.getClearColor(),Pt=Mt.getClearAlpha(),ne=Nt.r,le=Nt.g,ee=Nt.b;Ut?(b[0]=ne,b[1]=le,b[2]=ee,b[3]=Pt,I.clearBufferuiv(I.COLOR,0,b)):(w[0]=ne,w[1]=le,w[2]=ee,w[3]=Pt,I.clearBufferiv(I.COLOR,0,w))}else rt|=I.COLOR_BUFFER_BIT}K&&(rt|=I.DEPTH_BUFFER_BIT),$&&(rt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Gt,!1),i.removeEventListener("webglcontextrestored",At,!1),i.removeEventListener("webglcontextcreationerror",vt,!1),Mt.dispose(),Vt.dispose(),Lt.dispose(),Kt.dispose(),Ye.dispose(),N.dispose(),pt.dispose(),ae.dispose(),F.dispose(),xt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",tn),bt.removeEventListener("sessionend",za),ri.stop()};function Gt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Y=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),Y=!1;const A=fe.autoReset,K=Wt.enabled,$=Wt.autoUpdate,rt=Wt.needsUpdate,Q=Wt.type;Bt(),fe.autoReset=A,Wt.enabled=K,Wt.autoUpdate=$,Wt.needsUpdate=rt,Wt.type=Q}function vt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qt(A){const K=A.target;K.removeEventListener("dispose",qt),ce(K)}function ce(A){Be(A),Kt.remove(A)}function Be(A){const K=Kt.get(A).programs;K!==void 0&&(K.forEach(function($){xt.releaseProgram($)}),A.isShaderMaterial&&xt.releaseShaderCache(A))}this.renderBufferDirect=function(A,K,$,rt,Q,Rt){K===null&&(K=Tt);const Ut=Q.isMesh&&Q.matrixWorld.determinant()<0,Nt=_i(A,K,$,rt,Q);Dt.setMaterial(rt,Ut);let Pt=$.index,ne=1;if(rt.wireframe===!0){if(Pt=et.getWireframeAttribute($),Pt===void 0)return;ne=2}const le=$.drawRange,ee=$.attributes.position;let Ee=le.start*ne,Le=(le.start+le.count)*ne;Rt!==null&&(Ee=Math.max(Ee,Rt.start*ne),Le=Math.min(Le,(Rt.start+Rt.count)*ne)),Pt!==null?(Ee=Math.max(Ee,0),Le=Math.min(Le,Pt.count)):ee!=null&&(Ee=Math.max(Ee,0),Le=Math.min(Le,ee.count));const Ve=Le-Ee;if(Ve<0||Ve===1/0)return;ae.setup(Q,rt,Nt,$,Pt);let Ze,Te=$t;if(Pt!==null&&(Ze=T.get(Pt),Te=Zt,Te.setIndex(Ze)),Q.isMesh)rt.wireframe===!0?(Dt.setLineWidth(rt.wireframeLinewidth*jt()),Te.setMode(I.LINES)):Te.setMode(I.TRIANGLES);else if(Q.isLine){let Qt=rt.linewidth;Qt===void 0&&(Qt=1),Dt.setLineWidth(Qt*jt()),Q.isLineSegments?Te.setMode(I.LINES):Q.isLineLoop?Te.setMode(I.LINE_LOOP):Te.setMode(I.LINE_STRIP)}else Q.isPoints?Te.setMode(I.POINTS):Q.isSprite&&Te.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))Te.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Qt=Q._multiDrawStarts,an=Q._multiDrawCounts,Re=Q._multiDrawCount,Tn=Pt?T.get(Pt).bytesPerElement:1,en=Kt.get(rt).currentProgram.getUniforms();for(let Fn=0;Fn<Re;Fn++)en.setValue(I,"_gl_DrawID",Fn),Te.render(Qt[Fn]/Tn,an[Fn])}else if(Q.isInstancedMesh)Te.renderInstances(Ee,Ve,Q.count);else if($.isInstancedBufferGeometry){const Qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,an=Math.min($.instanceCount,Qt);Te.renderInstances(Ee,Ve,an)}else Te.render(Ee,Ve)};function de(A,K,$){A.transparent===!0&&A.side===Ca&&A.forceSinglePass===!1?(A.side=ni,A.needsUpdate=!0,Bn(A,K,$),A.side=Mr,A.needsUpdate=!0,Bn(A,K,$),A.side=Ca):Bn(A,K,$)}this.compile=function(A,K,$=null){$===null&&($=A),S=Lt.get($),S.init(K),L.push(S),$.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),A!==$&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights();const rt=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Rt=Q.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){const Nt=Rt[Ut];de(Nt,$,Q),rt.add(Nt)}else de(Rt,$,Q),rt.add(Rt)}),S=L.pop(),rt},this.compileAsync=function(A,K,$=null){const rt=this.compile(A,K,$);return new Promise(Q=>{function Rt(){if(rt.forEach(function(Ut){Kt.get(Ut).currentProgram.isReady()&&rt.delete(Ut)}),rt.size===0){Q(A);return}setTimeout(Rt,10)}ue.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let He=null;function cn(A){He&&He(A)}function tn(){ri.stop()}function za(){ri.start()}const ri=new Lx;ri.setAnimationLoop(cn),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(A){He=A,bt.setAnimationLoop(A),A===null?ri.stop():ri.start()},bt.addEventListener("sessionstart",tn),bt.addEventListener("sessionend",za),this.render=function(A,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(K),K=bt.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,K,V),S=Lt.get(A,L.length),S.init(K),L.push(S),wt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),C.setFromProjectionMatrix(wt),gt=this.localClippingEnabled,W=Xt.init(this.clippingPlanes,gt),y=Vt.get(A,z.length),y.init(),z.push(y),bt.enabled===!0&&bt.isPresenting===!0){const Rt=U.xr.getDepthSensingMesh();Rt!==null&&Ia(Rt,K,-1/0,U.sortObjects)}Ia(A,K,0,U.sortObjects),y.finish(),U.sortObjects===!0&&y.sort(_t,yt),Ct=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Ct&&Mt.addToRenderList(y,A),this.info.render.frame++,W===!0&&Xt.beginShadows();const $=S.state.shadowsArray;Wt.render($,A,K),W===!0&&Xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=y.opaque,Q=y.transmissive;if(S.setupLights(),K.isArrayCamera){const Rt=K.cameras;if(Q.length>0)for(let Ut=0,Nt=Rt.length;Ut<Nt;Ut++){const Pt=Rt[Ut];Me(rt,Q,A,Pt)}Ct&&Mt.render(A);for(let Ut=0,Nt=Rt.length;Ut<Nt;Ut++){const Pt=Rt[Ut];Yi(y,A,Pt,Pt.viewport)}}else Q.length>0&&Me(rt,Q,A,K),Ct&&Mt.render(A),Yi(y,A,K);V!==null&&P===0&&(ie.updateMultisampleRenderTarget(V),ie.updateRenderTargetMipmap(V)),A.isScene===!0&&A.onAfterRender(U,A,K),ae.resetDefaultState(),D=-1,R=null,L.pop(),L.length>0?(S=L[L.length-1],W===!0&&Xt.setGlobalState(U.clippingPlanes,S.state.camera)):S=null,z.pop(),z.length>0?y=z[z.length-1]:y=null};function Ia(A,K,$,rt){if(A.visible===!1)return;if(A.layers.test(K.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(K);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||C.intersectsSprite(A)){rt&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);const Ut=pt.update(A),Nt=A.material;Nt.visible&&y.push(A,Ut,Nt,$,Et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||C.intersectsObject(A))){const Ut=pt.update(A),Nt=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Et.copy(Ut.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(Nt)){const Pt=Ut.groups;for(let ne=0,le=Pt.length;ne<le;ne++){const ee=Pt[ne],Ee=Nt[ee.materialIndex];Ee&&Ee.visible&&y.push(A,Ut,Ee,$,Et.z,ee)}}else Nt.visible&&y.push(A,Ut,Nt,$,Et.z,null)}}const Rt=A.children;for(let Ut=0,Nt=Rt.length;Ut<Nt;Ut++)Ia(Rt[Ut],K,$,rt)}function Yi(A,K,$,rt){const Q=A.opaque,Rt=A.transmissive,Ut=A.transparent;S.setupLightsView($),W===!0&&Xt.setGlobalState(U.clippingPlanes,$),rt&&Dt.viewport(B.copy(rt)),Q.length>0&&Ue(Q,K,$),Rt.length>0&&Ue(Rt,K,$),Ut.length>0&&Ue(Ut,K,$),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Me(A,K,$,rt){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[rt.id]===void 0&&(S.state.transmissionRenderTarget[rt.id]=new is(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?bl:Oa,minFilter:ts,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const Rt=S.state.transmissionRenderTarget[rt.id],Ut=rt.viewport||B;Rt.setSize(Ut.z*U.transmissionResolutionScale,Ut.w*U.transmissionResolutionScale);const Nt=U.getRenderTarget();U.setRenderTarget(Rt),U.getClearColor(ot),lt=U.getClearAlpha(),lt<1&&U.setClearColor(16777215,.5),U.clear(),Ct&&Mt.render($);const Pt=U.toneMapping;U.toneMapping=yr;const ne=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),S.setupLightsView(rt),W===!0&&Xt.setGlobalState(U.clippingPlanes,rt),Ue(A,$,rt),ie.updateMultisampleRenderTarget(Rt),ie.updateRenderTargetMipmap(Rt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ee=0,Ee=K.length;ee<Ee;ee++){const Le=K[ee],Ve=Le.object,Ze=Le.geometry,Te=Le.material,Qt=Le.group;if(Te.side===Ca&&Ve.layers.test(rt.layers)){const an=Te.side;Te.side=ni,Te.needsUpdate=!0,ye(Ve,$,rt,Ze,Te,Qt),Te.side=an,Te.needsUpdate=!0,le=!0}}le===!0&&(ie.updateMultisampleRenderTarget(Rt),ie.updateRenderTargetMipmap(Rt))}U.setRenderTarget(Nt),U.setClearColor(ot,lt),ne!==void 0&&(rt.viewport=ne),U.toneMapping=Pt}function Ue(A,K,$){const rt=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Rt=A.length;Q<Rt;Q++){const Ut=A[Q],Nt=Ut.object,Pt=Ut.geometry,ne=Ut.group;let le=Ut.material;le.allowOverride===!0&&rt!==null&&(le=rt),Nt.layers.test($.layers)&&ye(Nt,K,$,Pt,le,ne)}}function ye(A,K,$,rt,Q,Rt){A.onBeforeRender(U,K,$,rt,Q,Rt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(U,K,$,rt,A,Rt),Q.transparent===!0&&Q.side===Ca&&Q.forceSinglePass===!1?(Q.side=ni,Q.needsUpdate=!0,U.renderBufferDirect($,K,rt,Q,A,Rt),Q.side=Mr,Q.needsUpdate=!0,U.renderBufferDirect($,K,rt,Q,A,Rt),Q.side=Ca):U.renderBufferDirect($,K,rt,Q,A,Rt),A.onAfterRender(U,K,$,rt,Q,Rt)}function Bn(A,K,$){K.isScene!==!0&&(K=Tt);const rt=Kt.get(A),Q=S.state.lights,Rt=S.state.shadowsArray,Ut=Q.state.version,Nt=xt.getParameters(A,Q.state,Rt,K,$),Pt=xt.getProgramCacheKey(Nt);let ne=rt.programs;rt.environment=A.isMeshStandardMaterial?K.environment:null,rt.fog=K.fog,rt.envMap=(A.isMeshStandardMaterial?N:Ye).get(A.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&A.envMap===null?K.environmentRotation:A.envMapRotation,ne===void 0&&(A.addEventListener("dispose",qt),ne=new Map,rt.programs=ne);let le=ne.get(Pt);if(le!==void 0){if(rt.currentProgram===le&&rt.lightsStateVersion===Ut)return Kn(A,Nt),le}else Nt.uniforms=xt.getUniforms(A),A.onBeforeCompile(Nt,U),le=xt.acquireProgram(Nt,Pt),ne.set(Pt,le),rt.uniforms=Nt.uniforms;const ee=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ee.clippingPlanes=Xt.uniform),Kn(A,Nt),rt.needsLights=Ba(A),rt.lightsStateVersion=Ut,rt.needsLights&&(ee.ambientLightColor.value=Q.state.ambient,ee.lightProbe.value=Q.state.probe,ee.directionalLights.value=Q.state.directional,ee.directionalLightShadows.value=Q.state.directionalShadow,ee.spotLights.value=Q.state.spot,ee.spotLightShadows.value=Q.state.spotShadow,ee.rectAreaLights.value=Q.state.rectArea,ee.ltc_1.value=Q.state.rectAreaLTC1,ee.ltc_2.value=Q.state.rectAreaLTC2,ee.pointLights.value=Q.state.point,ee.pointLightShadows.value=Q.state.pointShadow,ee.hemisphereLights.value=Q.state.hemi,ee.directionalShadowMap.value=Q.state.directionalShadowMap,ee.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ee.spotShadowMap.value=Q.state.spotShadowMap,ee.spotLightMatrix.value=Q.state.spotLightMatrix,ee.spotLightMap.value=Q.state.spotLightMap,ee.pointShadowMap.value=Q.state.pointShadowMap,ee.pointShadowMatrix.value=Q.state.pointShadowMatrix),rt.currentProgram=le,rt.uniformsList=null,le}function Xn(A){if(A.uniformsList===null){const K=A.currentProgram.getUniforms();A.uniformsList=Rc.seqWithValue(K.seq,A.uniforms)}return A.uniformsList}function Kn(A,K){const $=Kt.get(A);$.outputColorSpace=K.outputColorSpace,$.batching=K.batching,$.batchingColor=K.batchingColor,$.instancing=K.instancing,$.instancingColor=K.instancingColor,$.instancingMorph=K.instancingMorph,$.skinning=K.skinning,$.morphTargets=K.morphTargets,$.morphNormals=K.morphNormals,$.morphColors=K.morphColors,$.morphTargetsCount=K.morphTargetsCount,$.numClippingPlanes=K.numClippingPlanes,$.numIntersection=K.numClipIntersection,$.vertexAlphas=K.vertexAlphas,$.vertexTangents=K.vertexTangents,$.toneMapping=K.toneMapping}function _i(A,K,$,rt,Q){K.isScene!==!0&&(K=Tt),ie.resetTextureUnits();const Rt=K.fog,Ut=rt.isMeshStandardMaterial?K.environment:null,Nt=V===null?U.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:go,Pt=(rt.isMeshStandardMaterial?N:Ye).get(rt.envMap||Ut),ne=rt.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,le=!!$.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ee=!!$.morphAttributes.position,Ee=!!$.morphAttributes.normal,Le=!!$.morphAttributes.color;let Ve=yr;rt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ve=U.toneMapping);const Ze=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Te=Ze!==void 0?Ze.length:0,Qt=Kt.get(rt),an=S.state.lights;if(W===!0&&(gt===!0||A!==R)){const Cn=A===R&&rt.id===D;Xt.setState(rt,A,Cn)}let Re=!1;rt.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==an.state.version||Qt.outputColorSpace!==Nt||Q.isBatchedMesh&&Qt.batching===!1||!Q.isBatchedMesh&&Qt.batching===!0||Q.isBatchedMesh&&Qt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Qt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Qt.instancing===!1||!Q.isInstancedMesh&&Qt.instancing===!0||Q.isSkinnedMesh&&Qt.skinning===!1||!Q.isSkinnedMesh&&Qt.skinning===!0||Q.isInstancedMesh&&Qt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Qt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Qt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Qt.instancingMorph===!1&&Q.morphTexture!==null||Qt.envMap!==Pt||rt.fog===!0&&Qt.fog!==Rt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Xt.numPlanes||Qt.numIntersection!==Xt.numIntersection)||Qt.vertexAlphas!==ne||Qt.vertexTangents!==le||Qt.morphTargets!==ee||Qt.morphNormals!==Ee||Qt.morphColors!==Le||Qt.toneMapping!==Ve||Qt.morphTargetsCount!==Te)&&(Re=!0):(Re=!0,Qt.__version=rt.version);let Tn=Qt.currentProgram;Re===!0&&(Tn=Bn(rt,K,Q));let en=!1,Fn=!1,Fa=!1;const Ke=Tn.getUniforms(),hn=Qt.uniforms;if(Dt.useProgram(Tn.program)&&(en=!0,Fn=!0,Fa=!0),rt.id!==D&&(D=rt.id,Fn=!0),en||R!==A){Dt.buffers.depth.getReversed()?(ut.copy(A.projectionMatrix),mT(ut),gT(ut),Ke.setValue(I,"projectionMatrix",ut)):Ke.setValue(I,"projectionMatrix",A.projectionMatrix),Ke.setValue(I,"viewMatrix",A.matrixWorldInverse);const Dn=Ke.map.cameraPosition;Dn!==void 0&&Dn.setValue(I,St.setFromMatrixPosition(A.matrixWorld)),oe.logarithmicDepthBuffer&&Ke.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ke.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),R!==A&&(R=A,Fn=!0,Fa=!0)}if(Q.isSkinnedMesh){Ke.setOptional(I,Q,"bindMatrix"),Ke.setOptional(I,Q,"bindMatrixInverse");const Cn=Q.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Ke.setValue(I,"boneTexture",Cn.boneTexture,ie))}Q.isBatchedMesh&&(Ke.setOptional(I,Q,"batchingTexture"),Ke.setValue(I,"batchingTexture",Q._matricesTexture,ie),Ke.setOptional(I,Q,"batchingIdTexture"),Ke.setValue(I,"batchingIdTexture",Q._indirectTexture,ie),Ke.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ke.setValue(I,"batchingColorTexture",Q._colorsTexture,ie));const xn=$.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Ht.update(Q,$,Tn),(Fn||Qt.receiveShadow!==Q.receiveShadow)&&(Qt.receiveShadow=Q.receiveShadow,Ke.setValue(I,"receiveShadow",Q.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(hn.envMap.value=Pt,hn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&K.environment!==null&&(hn.envMapIntensity.value=K.environmentIntensity),Fn&&(Ke.setValue(I,"toneMappingExposure",U.toneMappingExposure),Qt.needsLights&&oa(hn,Fa),Rt&&rt.fog===!0&&ft.refreshFogUniforms(hn,Rt),ft.refreshMaterialUniforms(hn,rt,k,it,S.state.transmissionRenderTarget[A.id]),Rc.upload(I,Xn(Qt),hn,ie)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Rc.upload(I,Xn(Qt),hn,ie),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ke.setValue(I,"center",Q.center),Ke.setValue(I,"modelViewMatrix",Q.modelViewMatrix),Ke.setValue(I,"normalMatrix",Q.normalMatrix),Ke.setValue(I,"modelMatrix",Q.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Cn=rt.uniformsGroups;for(let Dn=0,rs=Cn.length;Dn<rs;Dn++){const la=Cn[Dn];F.update(la,Tn),F.bind(la,Tn)}}return Tn}function oa(A,K){A.ambientLightColor.needsUpdate=K,A.lightProbe.needsUpdate=K,A.directionalLights.needsUpdate=K,A.directionalLightShadows.needsUpdate=K,A.pointLights.needsUpdate=K,A.pointLightShadows.needsUpdate=K,A.spotLights.needsUpdate=K,A.spotLightShadows.needsUpdate=K,A.rectAreaLights.needsUpdate=K,A.hemisphereLights.needsUpdate=K}function Ba(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,K,$){const rt=Kt.get(A);rt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Kt.get(A.texture).__webglTexture=K,Kt.get(A.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:$,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,K){const $=Kt.get(A);$.__webglFramebuffer=K,$.__useDefaultFramebuffer=K===void 0};const Di=I.createFramebuffer();this.setRenderTarget=function(A,K=0,$=0){V=A,G=K,P=$;let rt=!0,Q=null,Rt=!1,Ut=!1;if(A){const Pt=Kt.get(A);if(Pt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(I.FRAMEBUFFER,null),rt=!1;else if(Pt.__webglFramebuffer===void 0)ie.setupRenderTarget(A);else if(Pt.__hasExternalTextures)ie.rebindTextures(A,Kt.get(A.texture).__webglTexture,Kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ee=A.depthTexture;if(Pt.__boundDepthTexture!==ee){if(ee!==null&&Kt.has(ee)&&(A.width!==ee.image.width||A.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(A)}}const ne=A.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ut=!0);const le=Kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(le[K])?Q=le[K][$]:Q=le[K],Rt=!0):A.samples>0&&ie.useMultisampledRTT(A)===!1?Q=Kt.get(A).__webglMultisampledFramebuffer:Array.isArray(le)?Q=le[$]:Q=le,B.copy(A.viewport),ct.copy(A.scissor),st=A.scissorTest}else B.copy(It).multiplyScalar(k).floor(),ct.copy(Jt).multiplyScalar(k).floor(),st=ge;if($!==0&&(Q=Di),Dt.bindFramebuffer(I.FRAMEBUFFER,Q)&&rt&&Dt.drawBuffers(A,Q),Dt.viewport(B),Dt.scissor(ct),Dt.setScissorTest(st),Rt){const Pt=Kt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt.__webglTexture,$)}else if(Ut){const Pt=Kt.get(A.texture),ne=K;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.__webglTexture,$,ne)}else if(A!==null&&$!==0){const Pt=Kt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pt.__webglTexture,$)}D=-1},this.readRenderTargetPixels=function(A,K,$,rt,Q,Rt,Ut,Nt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Pt){Dt.bindFramebuffer(I.FRAMEBUFFER,Pt);try{const ne=A.textures[Nt],le=ne.format,ee=ne.type;if(!oe.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=A.width-rt&&$>=0&&$<=A.height-Q&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Nt),I.readPixels(K,$,rt,Q,Ot.convert(le),Ot.convert(ee),Rt))}finally{const ne=V!==null?Kt.get(V).__webglFramebuffer:null;Dt.bindFramebuffer(I.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(A,K,$,rt,Q,Rt,Ut,Nt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Pt)if(K>=0&&K<=A.width-rt&&$>=0&&$<=A.height-Q){Dt.bindFramebuffer(I.FRAMEBUFFER,Pt);const ne=A.textures[Nt],le=ne.format,ee=ne.type;if(!oe.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ee),I.bufferData(I.PIXEL_PACK_BUFFER,Rt.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Nt),I.readPixels(K,$,rt,Q,Ot.convert(le),Ot.convert(ee),0);const Le=V!==null?Kt.get(V).__webglFramebuffer:null;Dt.bindFramebuffer(I.FRAMEBUFFER,Le);const Ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pT(I,Ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ee),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Rt),I.deleteBuffer(Ee),I.deleteSync(Ve),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,K=null,$=0){const rt=Math.pow(2,-$),Q=Math.floor(A.image.width*rt),Rt=Math.floor(A.image.height*rt),Ut=K!==null?K.x:0,Nt=K!==null?K.y:0;ie.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,Ut,Nt,Q,Rt),Dt.unbindTexture()};const Er=I.createFramebuffer(),as=I.createFramebuffer();this.copyTextureToTexture=function(A,K,$=null,rt=null,Q=0,Rt=null){Rt===null&&(Q!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=Q,Q=0):Rt=0);let Ut,Nt,Pt,ne,le,ee,Ee,Le,Ve;const Ze=A.isCompressedTexture?A.mipmaps[Rt]:A.image;if($!==null)Ut=$.max.x-$.min.x,Nt=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,ne=$.min.x,le=$.min.y,ee=$.isBox3?$.min.z:0;else{const xn=Math.pow(2,-Q);Ut=Math.floor(Ze.width*xn),Nt=Math.floor(Ze.height*xn),A.isDataArrayTexture?Pt=Ze.depth:A.isData3DTexture?Pt=Math.floor(Ze.depth*xn):Pt=1,ne=0,le=0,ee=0}rt!==null?(Ee=rt.x,Le=rt.y,Ve=rt.z):(Ee=0,Le=0,Ve=0);const Te=Ot.convert(K.format),Qt=Ot.convert(K.type);let an;K.isData3DTexture?(ie.setTexture3D(K,0),an=I.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ie.setTexture2DArray(K,0),an=I.TEXTURE_2D_ARRAY):(ie.setTexture2D(K,0),an=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,K.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,K.unpackAlignment);const Re=I.getParameter(I.UNPACK_ROW_LENGTH),Tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),en=I.getParameter(I.UNPACK_SKIP_PIXELS),Fn=I.getParameter(I.UNPACK_SKIP_ROWS),Fa=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ze.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ze.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ne),I.pixelStorei(I.UNPACK_SKIP_ROWS,le),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);const Ke=A.isDataArrayTexture||A.isData3DTexture,hn=K.isDataArrayTexture||K.isData3DTexture;if(A.isDepthTexture){const xn=Kt.get(A),Cn=Kt.get(K),Dn=Kt.get(xn.__renderTarget),rs=Kt.get(Cn.__renderTarget);Dt.bindFramebuffer(I.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let la=0;la<Pt;la++)Ke&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Kt.get(A).__webglTexture,Q,ee+la),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Kt.get(K).__webglTexture,Rt,Ve+la)),I.blitFramebuffer(ne,le,Ut,Nt,Ee,Le,Ut,Nt,I.DEPTH_BUFFER_BIT,I.NEAREST);Dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||Kt.has(A)){const xn=Kt.get(A),Cn=Kt.get(K);Dt.bindFramebuffer(I.READ_FRAMEBUFFER,Er),Dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,as);for(let Dn=0;Dn<Pt;Dn++)Ke?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xn.__webglTexture,Q,ee+Dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xn.__webglTexture,Q),hn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Cn.__webglTexture,Rt,Ve+Dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Cn.__webglTexture,Rt),Q!==0?I.blitFramebuffer(ne,le,Ut,Nt,Ee,Le,Ut,Nt,I.COLOR_BUFFER_BIT,I.NEAREST):hn?I.copyTexSubImage3D(an,Rt,Ee,Le,Ve+Dn,ne,le,Ut,Nt):I.copyTexSubImage2D(an,Rt,Ee,Le,ne,le,Ut,Nt);Dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else hn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(an,Rt,Ee,Le,Ve,Ut,Nt,Pt,Te,Qt,Ze.data):K.isCompressedArrayTexture?I.compressedTexSubImage3D(an,Rt,Ee,Le,Ve,Ut,Nt,Pt,Te,Ze.data):I.texSubImage3D(an,Rt,Ee,Le,Ve,Ut,Nt,Pt,Te,Qt,Ze):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Rt,Ee,Le,Ut,Nt,Te,Qt,Ze.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Rt,Ee,Le,Ze.width,Ze.height,Te,Ze.data):I.texSubImage2D(I.TEXTURE_2D,Rt,Ee,Le,Ut,Nt,Te,Qt,Ze);I.pixelStorei(I.UNPACK_ROW_LENGTH,Re),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,en),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fa),Rt===0&&K.generateMipmaps&&I.generateMipmap(an),Dt.unbindTexture()},this.copyTextureToTexture3D=function(A,K,$=null,rt=null,Q=0){return co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,K,$,rt,Q)},this.initRenderTarget=function(A){Kt.get(A).__webglFramebuffer===void 0&&ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ie.setTextureCube(A,0):A.isData3DTexture?ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ie.setTexture2DArray(A,0):ie.setTexture2D(A,0),Dt.unbindTexture()},this.resetState=function(){G=0,P=0,V=null,Dt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pe._getUnpackColorSpace()}}function Bx(o){let e=o>>>0;return()=>{e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function LR(o,e){const i=new Float32Array(o*3),s=Math.floor(o*.68);for(let u=0;u<o;u++){const f=u*3;if(u<s){const h=u/s*Math.PI*2+(e()-.5)*.012,d=3,p=5,m=1.68+.64*Math.cos(p*h),_=m*Math.cos(d*h),g=m*Math.sin(d*h)*.88,x=.86*Math.sin(p*h),M=e()*Math.PI*2,b=.12+.34*Math.pow(e(),.72),w=Math.cos(d*h),y=Math.sin(d*h),S=-Math.sin(d*h),z=Math.cos(d*h),L=(w*Math.cos(M)+S*.25*Math.sin(M))*b,U=(y*Math.cos(M)+z*.25*Math.sin(M))*b,Y=Math.sin(M)*b*1.15;i[f]=_+L,i[f+1]=g+U+.28,i[f+2]=x+Y}else{const h=u-s,d=o-s,p=Math.acos(1-2*(h+.5)/d),m=Math.PI*(1+Math.sqrt(5))*h,g=1.18+(.09*Math.sin(p*6)*Math.cos(m*4)+.06*Math.cos(p*9+m*3))+(e()-.5)*.08;i[f]=g*Math.sin(p)*Math.cos(m),i[f+1]=g*Math.cos(p)+.28,i[f+2]=g*Math.sin(p)*Math.sin(m)}}return i}function OR(o,e){const i=new Float32Array(o*3),s=5,u=5.4;for(let f=0;f<o;f++){const h=f*3,d=e();if(d<.16){const p=Math.acos(1-2*e()),m=e()*Math.PI*2,_=Math.pow(e(),1.8)*1.35;i[h]=_*Math.sin(p)*Math.cos(m),i[h+1]=_*Math.cos(p)*.45+.2,i[h+2]=_*Math.sin(p)*Math.sin(m)}else if(d<.9){const p=f%s,m=Math.pow(e(),.78),_=.28+m*u,g=_*1.35,x=p/s*Math.PI*2,M=(.14+m*.52)*(e()-.5)*2,b=(.28*(1-m*.55)+.08)*(e()-.5)*2,w=x+g+M*.22,y=Math.cos(w)*_+(e()-.5)*M*.55,S=Math.sin(w)*_+(e()-.5)*M*.55,z=b+Math.sin(w*2+_*.7)*.22*m+.2,L=.34,U=Math.cos(L),Y=Math.sin(L);i[h]=y,i[h+1]=z*U-S*Y,i[h+2]=z*Y+S*U}else{const p=f,m=Math.PI*(3-Math.sqrt(5)),_=e(),g=(_*2-1)*1.9,x=Math.sqrt(Math.max(0,1-Math.pow(_*2-1,2)))*(4.2+e()*1.6),M=m*p;i[h]=Math.cos(M)*x,i[h+1]=g+.2,i[h+2]=Math.sin(M)*x}}return i}function PR(o,e){const i=new Float32Array(o*3),s=Math.floor(o*.72),u=26,f=7.4,h=1.85,d=2.6;for(let p=0;p<o;p++){const m=p*3;if(p<s){const _=p%2===0?0:Math.PI,g=e(),x=(g-.5)*f+.15,M=g*Math.PI*2*d+_,b=(e()-.5)*.55,w=(e()-.5)*.16,y=h+w+Math.sin(g*Math.PI*4)*.12,S=Math.cos(M)*y,z=Math.sin(M)*y,L=.22;i[m]=S*Math.cos(L)-x*Math.sin(L),i[m+1]=S*Math.sin(L)+x*Math.cos(L)+b*.55,i[m+2]=z+b*.22}else{const x=((p-s)%u+.5)/u,M=(x-.5)*f+.15,b=x*Math.PI*2*d,w=e(),y=h+Math.sin(x*Math.PI*4)*.12,S=Math.cos(b)*y,z=Math.sin(b)*y,L=Math.cos(b+Math.PI)*y,U=Math.sin(b+Math.PI)*y,Y=S+(L-S)*w+(e()-.5)*.06,G=z+(U-z)*w+(e()-.5)*.06,P=M+(e()-.5)*.07,V=.22;i[m]=Y*Math.cos(V)-P*Math.sin(V),i[m+1]=Y*Math.sin(V)+P*Math.cos(V),i[m+2]=G}}return i}function zR(o,e){const i=new Float32Array(o*3),s=4;for(let u=0;u<o;u++){const f=u*3,h=u%s,d=e()*2-1,p=(e()-.5)*2,m=h*1.18,_=d*6.4,g=Math.sin(d*2.2+m*.55)*1.35+Math.cos(d*3.8-m*.35)*.38+.25,x=Math.cos(d*1.9+m*.7)*1.65+Math.sin(d*3.1+m*.4)*.42,M=d*2.4+m,b=(.48+.36*(1-d*d*.55))*p,w=(e()-.5)*(.14+.2*Math.abs(d)),y=Math.pow(e(),2.2)*(e()<.5?-1:1)*.42;i[f]=_+y*.5,i[f+1]=g+Math.cos(M)*b+w,i[f+2]=x+Math.sin(M)*b*1.2+w*.8}return i}function IR(o,e){const i=new Float32Array(o*3),s=Math.floor(o*.58);for(let u=0;u<o;u++){const f=u*3;if(u<s){const d=u%7,p=(e()-.5)*2,m=(e()-.5)*2,_=p*5.8,g=m*3.8,x=Math.sin(_*.68+d*.45)*.82,M=Math.cos(g*.92-_*.32+d*.28)*.54,b=Math.sin(_*1.6+g*1.2)*.16,w=(d-6*.5)*.24,y=Math.max(.15,1-(p*p*.28+m*m*.24));i[f]=_,i[f+1]=(x+M+b)*y+w+.05,i[f+2]=g}else{const h=(e()-.5)*2,d=e()*Math.PI*2,m=.26+Math.pow(Math.abs(h),1.45)*2.15+(e()-.5)*.12;i[f]=Math.cos(d)*m,i[f+1]=h*2.55+.45,i[f+2]=Math.sin(d)*m}}return i}function BR(o,e){const i=new Float32Array(o*3);for(let s=0;s<o;s++){const u=s*3,f=s/o*Math.PI*2+(e()-.5)*.01,h=e()*2-1,d=Math.sign(h)*Math.pow(Math.abs(h),.72)*.88,p=1+Math.sin(f)*Math.sin(f)*.85,m=4.35,_=m*Math.cos(f)/p,g=m*.62*Math.sin(f)*Math.cos(f)/p,x=Math.sin(f)*1.15,M=f*.5,b=Math.cos(M)*d*.62,w=Math.sin(M)*d*.78,y=Math.sin(f+M)*d*.48,S=(e()-.5)*.06;i[u]=_+b+S,i[u+1]=x+w+S+.2,i[u+2]=g+y+S}return i}function FR(){const o=Bx(20260530),e=[LR(Hi,o),OR(Hi,o),PR(Hi,o),zR(Hi,o),IR(Hi,o),BR(Hi,o)],i=new Float32Array(Hi*3),s=new Float32Array(Hi),u=new Float32Array(Hi);for(let f=0;f<Hi;f++){const h=f*3;i[h]=o(),i[h+1]=o(),i[h+2]=o();const d=o()>.92;s[f]=d?1.55+o()*.95:.65+o()*.85,u[f]=d?.88+o()*.12:.36+o()*.62}return{positions:e,seeds:i,sizes:s,shades:u}}function HR(){const o=Sc*yc,e=new Float32Array(o*3),i=new Float32Array(o*2),s=46,u=30;let f=0;for(let h=0;h<yc;h++){const d=h/(yc-1),p=(d-.5)*u+1.5;for(let m=0;m<Sc;m++){const _=m/(Sc-1),g=(_-.5)*s,x=f*3,M=f*2;e[x]=g,e[x+1]=-3.35,e[x+2]=p,i[M]=_,i[M+1]=d,f++}}return{positions:e,uvs:i}}function VR(){const o=Bx(991177),e=new Float32Array(ml*3),i=new Float32Array(ml),s=new Float32Array(ml);for(let u=0;u<ml;u++){const f=u*3,h=Math.acos(1-2*o()),d=o()*Math.PI*2,p=16+o()*34;e[f]=p*Math.sin(h)*Math.cos(d),e[f+1]=p*Math.cos(h)*.72+1,e[f+2]=p*Math.sin(h)*Math.sin(d),i[u]=.45+Math.pow(o(),2.4)*1.9,s[u]=o()*Math.PI*2}return{positions:e,sizes:i,phases:s}}const GR=`
  uniform float uTime;
  uniform float uMorph;
  uniform float uTurbulence;
  uniform float uPointGlow;
  uniform float uExplode;
  uniform float uPixelRatio;
  uniform float uAudioLevel;
  uniform vec3 uPointer;
  uniform float uPointerActive;
  uniform int uInteractionMode; // 0: repel, 1: attract, 2: vortex, 3: ripple
  uniform vec4 uShockwaves[4]; // xyz = world origin, w = age (seconds, <0 inactive)

  attribute vec3 aTarget;
  attribute vec3 aSeed;
  attribute float aSize;
  attribute float aShade;

  varying float vShade;
  varying float vHighlight;
  varying float vDepth;
  varying float vBurst;

  vec3 hashDrift(vec3 p, float t) {
    float s1 = sin(p.y * 1.15 + t * 0.9 + p.z * 0.65);
    float s2 = cos(p.z * 1.10 - t * 0.8 + p.x * 0.70);
    float s3 = sin(p.x * 1.20 + t * 0.7 - p.y * 0.60);
    return vec3(s1, s2, s3);
  }

  void main() {
    // Smooth eased morph
    float m = smoothstep(0.0, 1.0, clamp(uMorph, 0.0, 1.0));
    vec3 pos = mix(position, aTarget, m);

    // Mid-transition nebula dispersion burst
    float burst = sin(m * 3.14159265);
    vec3 randDir = normalize(aSeed * 2.0 - 1.0 + vec3(0.0001));
    float swirlAngle = burst * (1.2 + aSeed.x * 1.8) * (aSeed.y > 0.5 ? 1.0 : -1.0);
    float cs = cos(swirlAngle);
    float sn = sin(swirlAngle);
    vec2 spunXZ = mat2(cs, -sn, sn, cs) * pos.xz;
    pos.xz = spunXZ;
    pos += randDir * burst * (0.65 + aSeed.z * 1.55);

    // Gentle curl-like ambient turbulence
    float turbAmp = (0.04 + uTurbulence * 0.42 + uAudioLevel * 0.35);
    vec3 flow = hashDrift(pos * 0.72 + aSeed * 1.8, uTime * (0.65 + aSeed.x * 0.35));
    pos += flow * turbAmp;

    // Explode / Reform radial dispersion
    float explodeEase = smoothstep(0.0, 1.0, uExplode);
    vec3 explodeDir = normalize(pos + randDir * 0.75 + vec3(0.0, 0.15, 0.0));
    pos += explodeDir * explodeEase * (3.2 + aSeed.y * 5.2);

    // Pointer force field (Repel / Attract / Vortex / Ripple)
    float highlight = 0.0;
    if (uPointerActive > 0.001) {
      vec3 toParticle = pos - uPointer;
      float dist = length(toParticle);
      float radius = 3.2;
      if (dist < radius && dist > 0.001) {
        float falloff = pow(1.0 - dist / radius, 1.8) * uPointerActive;
        vec3 dir = toParticle / dist;
        if (uInteractionMode == 0) {
          // Repel
          pos += dir * falloff * 1.35;
        } else if (uInteractionMode == 1) {
          // Attract
          pos -= dir * falloff * 1.1;
        } else if (uInteractionMode == 2) {
          // Vortex
          vec3 tangent = normalize(cross(vec3(0.0, 1.0, 0.0), dir) + vec3(0.0001));
          pos += tangent * falloff * 1.55;
          pos += dir * falloff * 0.18;
        } else {
          // Ripple
          float wave = sin(dist * 7.5 - uTime * 9.0) * 0.55;
          pos += dir * wave * falloff;
          pos.y += cos(dist * 6.0 - uTime * 7.5) * 0.35 * falloff;
        }
        highlight += falloff * 0.9;
      }
    }

    // Up to 4 simultaneous 3D click shockwaves
    for (int i = 0; i < 4; i++) {
      float age = uShockwaves[i].w;
      if (age >= 0.0 && age < 2.8) {
        vec3 origin = uShockwaves[i].xyz;
        vec3 dVec = pos - origin;
        float d = length(dVec);
        float waveRadius = age * 4.8;
        float ringWidth = 0.85 + age * 0.35;
        float ring = exp(-pow((d - waveRadius) / ringWidth, 2.0));
        float decay = 1.0 - age / 2.8;
        float impulse = ring * decay;
        vec3 pushDir = d > 0.001 ? dVec / d : vec3(0.0, 1.0, 0.0);
        pos += pushDir * impulse * 1.15;
        highlight += impulse * 1.25;
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = max(1.2, -mvPosition.z);
    float baseSize = aSize * (16.0 + uPointGlow * 22.0 + highlight * 12.0 + uAudioLevel * 10.0);
    gl_PointSize = clamp((baseSize * uPixelRatio) / depth, 1.2, 42.0);

    // Subtle specular twinkle
    float twinkle = 0.86 + 0.14 * sin(uTime * 2.2 + aSeed.x * 40.0 + aSeed.y * 17.0);
    vShade = aShade * twinkle;
    vHighlight = clamp(highlight + burst * 0.35 + uAudioLevel * 0.4, 0.0, 1.5);
    vDepth = smoothstep(26.0, 4.0, depth);
    vBurst = burst;
  }
`,XR=`
  uniform vec3 uColorCore;
  uniform vec3 uColorMid;
  uniform vec3 uColorEdge;
  uniform float uPointGlow;

  varying float vShade;
  varying float vHighlight;
  varying float vDepth;
  varying float vBurst;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp bokeh center + soft additive halo
    float core = smoothstep(0.24, 0.0, d);
    float halo = pow(max(0.0, 1.0 - d * 2.0), 2.4);
    float alpha = (core * 0.82 + halo * (0.34 + uPointGlow * 0.24));

    vec3 baseCol = mix(uColorEdge, uColorMid, vShade);
    baseCol = mix(baseCol, uColorCore, clamp(core * 0.85 + vHighlight * 0.55 + vBurst * 0.2, 0.0, 1.0));

    float intensity = alpha * (0.35 + vDepth * 0.65) * (0.52 + vShade * 0.48 + vHighlight * 0.42);
    gl_FragColor = vec4(baseCol * (1.0 + vHighlight * 0.22), clamp(intensity, 0.0, 1.0));
  }
`,kR=`
  uniform float uTime;
  uniform float uDuneHeight;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  uniform float uPointerActive;
  uniform int uInteractionMode;
  uniform vec4 uShockwaves[4];

  attribute vec2 aUv;

  varying float vFade;
  varying float vCrest;
  varying float vHighlight;

  void main() {
    vec3 pos = position;

    // Rolling topographic wave landscape
    float w1 = sin(pos.x * 0.21 + uTime * 0.38) * cos(pos.z * 0.18 - uTime * 0.24);
    float w2 = sin((pos.x * 0.14 - pos.z * 0.26) + uTime * 0.31) * 0.65;
    float w3 = cos(length(pos.xz * 0.12) - uTime * 0.42) * 0.4;
    float elevation = (w1 + w2 + w3) * (0.18 + uDuneHeight * 1.15);
    pos.y += elevation;

    float highlight = 0.0;

    // Pointer interaction on dune surface
    if (uPointerActive > 0.001) {
      float dx = pos.x - uPointer.x;
      float dz = pos.z - uPointer.z;
      float dist = sqrt(dx * dx + dz * dz);
      float radius = 5.5;
      if (dist < radius) {
        float falloff = pow(1.0 - dist / radius, 2.0) * uPointerActive;
        if (uInteractionMode == 0) {
          pos.y -= falloff * 1.05;
        } else if (uInteractionMode == 1) {
          pos.y += falloff * 1.1;
        } else if (uInteractionMode == 2) {
          pos.y += sin(dist * 2.2 - uTime * 4.5) * falloff * 0.75;
        } else {
          pos.y += sin(dist * 3.8 - uTime * 8.0) * falloff * 0.85;
        }
        highlight += falloff * 0.85;
      }
    }

    // Shockwave ripples across terrain
    for (int i = 0; i < 4; i++) {
      float age = uShockwaves[i].w;
      if (age >= 0.0 && age < 2.8) {
        float dx = pos.x - uShockwaves[i].x;
        float dz = pos.z - uShockwaves[i].z;
        float d = sqrt(dx * dx + dz * dz);
        float waveRadius = age * 5.8;
        float ring = exp(-pow((d - waveRadius) / 1.15, 2.0));
        float decay = 1.0 - age / 2.8;
        pos.y += ring * decay * 1.25;
        highlight += ring * decay * 1.1;
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = max(2.0, -mvPosition.z);
    gl_PointSize = clamp(((11.0 + highlight * 10.0) * uPixelRatio) / depth, 1.0, 10.0);

    // Soft elliptical radial horizon fade
    vec2 centered = (aUv - 0.5) * 2.0;
    float edge = 1.0 - smoothstep(0.45, 1.0, length(centered * vec2(0.92, 1.02)));
    vFade = edge;
    vCrest = smoothstep(-0.8, 1.2, elevation);
    vHighlight = clamp(highlight, 0.0, 1.0);
  }
`,qR=`
  uniform vec3 uDuneColor;
  uniform vec3 uColorCore;

  varying float vFade;
  varying float vCrest;
  varying float vHighlight;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.1, d);
    vec3 col = mix(uDuneColor * 0.58, uColorCore, vCrest * 0.35 + vHighlight * 0.72);
    float alpha = soft * vFade * (0.14 + vCrest * 0.24 + vHighlight * 0.55);
    gl_FragColor = vec4(col, alpha);
  }
`,YR=`
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aSize;
  attribute float aPhase;

  varying float vTwinkle;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = max(4.0, -mvPosition.z);
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.1 + aPhase * 3.0);
    gl_PointSize = clamp((aSize * (16.0 + twinkle * 10.0) * uPixelRatio) / depth, 0.9, 4.5);
    vTwinkle = 0.32 + 0.68 * twinkle;
  }
`,WR=`
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.05, d) * vTwinkle * 0.58;
    gl_FragColor = vec4(vec3(0.92, 0.95, 1.0), alpha);
  }
`,Gd={repel:0,attract:1,vortex:2,ripple:3};function jR({params:o,resetSignal:e,getAudioLevel:i,onShockwave:s,onTelemetry:u,onWheelChapter:f}){const h=se.useRef(null),d=se.useRef(o),p=se.useRef(i),m=se.useRef(s),_=se.useRef(u),g=se.useRef(f);se.useEffect(()=>{d.current=o},[o]),se.useEffect(()=>{p.current=i,m.current=s,_.current=u,g.current=f},[i,s,u,f]);const x=se.useRef(()=>{});return se.useEffect(()=>{e>0&&x.current()},[e]),se.useEffect(()=>{const M=h.current;if(!M)return;const b=M.clientWidth||window.innerWidth,w=M.clientHeight||window.innerHeight,y=Math.min(window.devicePixelRatio||1,2),S=new VT;S.background=new xe("#030305"),S.fog=new kp("#030305",.022);const z=new Ci(46,b/w,.1,140),L=new NR({antialias:!1,powerPreference:"high-performance",alpha:!1});L.setPixelRatio(y),L.setSize(b,w),L.outputColorSpace=vi,M.appendChild(L.domElement);const U=FR(),Y=HR(),G=VR(),P=Me=>Xd.find(Ue=>Ue.id===Me)??Xd[0],V=P(d.current.palette),D=[new nn(0,0,0,-1),new nn(0,0,0,-1),new nn(0,0,0,-1),new nn(0,0,0,-1)];let R=0;const B=new ki,ct=d.current.chapter,st=new _n(new Float32Array(U.positions[ct]),3),ot=new _n(new Float32Array(U.positions[ct]),3);B.setAttribute("position",st),B.setAttribute("aTarget",ot),B.setAttribute("aSeed",new _n(U.seeds,3)),B.setAttribute("aSize",new _n(U.sizes,1)),B.setAttribute("aShade",new _n(U.shades,1));const lt={uTime:{value:0},uMorph:{value:1},uTurbulence:{value:d.current.turbulence},uPointGlow:{value:d.current.pointGlow},uExplode:{value:d.current.exploded?1:0},uPixelRatio:{value:y},uAudioLevel:{value:0},uPointer:{value:new at(0,0,0)},uPointerActive:{value:0},uInteractionMode:{value:Gd[d.current.interactionMode]},uShockwaves:{value:D},uColorCore:{value:new xe(V.coreHex)},uColorMid:{value:new xe(V.midHex)},uColorEdge:{value:new xe(V.edgeHex)}},q=new qi({vertexShader:GR,fragmentShader:XR,uniforms:lt,transparent:!0,depthWrite:!1,blending:vl}),it=new Pd(B,q);S.add(it);const k=new ki;k.setAttribute("position",new _n(Y.positions,3)),k.setAttribute("aUv",new _n(Y.uvs,2));const _t={uTime:{value:0},uDuneHeight:{value:d.current.duneHeight},uPixelRatio:{value:y},uPointer:{value:new at(0,-3.2,0)},uPointerActive:{value:0},uInteractionMode:{value:Gd[d.current.interactionMode]},uShockwaves:{value:D},uDuneColor:{value:new xe(V.duneHex)},uColorCore:{value:new xe(V.coreHex)}},yt=new qi({vertexShader:kR,fragmentShader:qR,uniforms:_t,transparent:!0,depthWrite:!1,blending:vl}),It=new Pd(k,yt);S.add(It);const Jt=new ki;Jt.setAttribute("position",new _n(G.positions,3)),Jt.setAttribute("aSize",new _n(G.sizes,1)),Jt.setAttribute("aPhase",new _n(G.phases,1));const ge={uTime:{value:0},uPixelRatio:{value:y}},C=new qi({vertexShader:YR,fragmentShader:WR,uniforms:ge,transparent:!0,depthWrite:!1,blending:vl}),W=new Pd(Jt,C);S.add(W);let gt=ct,ut=1,wt=d.current.exploded?1:0;const St=new xe(V.coreHex),Et=new xe(V.midHex),Tt=new xe(V.edgeHex),Ct=new xe(V.duneHex),jt=yn[ct].camera;let I=jt.yaw,Ie=jt.pitch,ue=jt.distance,oe=jt.targetY,Dt=jt.yaw,fe=jt.pitch,Kt=jt.distance,ie=jt.targetY,Ye=0,N=0,T=0,et=0,pt=0,xt=0;x.current=()=>{et=0,pt=0,xt=0};const ft=new ZT,Vt=new qe(99,99),Lt=new _r(new at(0,0,1),0),Xt=new at,Wt=new at,Mt=new at;let Ht=!1,$t=0,Zt=!1,Ot=!1,ae=0,F=0;const Bt=(Me,Ue)=>{const ye=L.domElement.getBoundingClientRect(),Bn=(Me-ye.left)/ye.width*2-1,Xn=-((Ue-ye.top)/ye.height)*2+1;ft.setFromCamera(new qe(Bn,Xn),z),z.getWorldDirection(Xt),Lt.setFromNormalAndCoplanarPoint(Xt,new at(0,.2,0));const Kn=new at;if(ft.ray.intersectPlane(Lt,Kn)){const _i=it.worldToLocal(Kn.clone());D[R].set(_i.x,_i.y,_i.z,0),R=(R+1)%4,m.current(.85)}},bt=Me=>{Zt=!0,Ot=!1,ae=Me.clientX,F=Me.clientY},Gt=Me=>{const Ue=L.domElement.getBoundingClientRect();if(Vt.x=(Me.clientX-Ue.left)/Ue.width*2-1,Vt.y=-((Me.clientY-Ue.top)/Ue.height)*2+1,Ht=!0,Zt){const ye=Me.clientX-ae,Bn=Me.clientY-F;(Math.abs(ye)>2||Math.abs(Bn)>2)&&(Ot=!0),et-=ye*.0052,pt=pi.clamp(pt+Bn*.0042,-.65,.78),ae=Me.clientX,F=Me.clientY}},At=Me=>{Zt&&!Ot&&Bt(Me.clientX,Me.clientY),Zt=!1},vt=()=>{Ht=!1,Zt=!1};let qt=0;const ce=Me=>{if(Me.preventDefault(),d.current.wheelMode==="zoom")xt=pi.clamp(xt+Me.deltaY*.0045,-4.2,7.5);else{const ye=performance.now();if(ye-qt<560)return;Math.abs(Me.deltaY)>18&&(qt=ye,g.current(Me.deltaY>0?1:-1))}},Be=()=>{const Me=M.clientWidth||window.innerWidth,Ue=M.clientHeight||window.innerHeight,ye=Math.min(window.devicePixelRatio||1,2);z.aspect=Me/Ue,z.updateProjectionMatrix(),L.setPixelRatio(ye),L.setSize(Me,Ue),lt.uPixelRatio.value=ye,_t.uPixelRatio.value=ye,ge.uPixelRatio.value=ye},de=L.domElement;de.addEventListener("pointerdown",bt),window.addEventListener("pointermove",Gt),window.addEventListener("pointerup",At),de.addEventListener("pointerleave",vt),de.addEventListener("wheel",ce,{passive:!1}),window.addEventListener("resize",Be);let He=0,cn=performance.now(),tn=0,za=0,ri=0,Ia=0;const Yi=Me=>{He=requestAnimationFrame(Yi);const Ue=Math.min(.05,Math.max(.001,(Me-cn)/1e3));cn=Me,tn+=Ue;const ye=d.current;if(ye.chapter!==gt){const $=st.array,rt=ot.array,Q=ut*ut*(3-2*ut);for(let Nt=0;Nt<$.length;Nt++)$[Nt]=$[Nt]+(rt[Nt]-$[Nt])*Q;st.needsUpdate=!0;const Rt=U.positions[ye.chapter];rt.set(Rt),ot.needsUpdate=!0,gt=ye.chapter,ut=0;const Ut=yn[gt].camera;Dt=Ut.yaw,fe=Ut.pitch,Kt=Ut.distance,ie=Ut.targetY}if(ut<1){const $=.35+ye.morphSpeed*.95;ut=Math.min(1,ut+Ue*$)}const Bn=ye.exploded?1:0;wt=pi.lerp(wt,Bn,1-Math.exp(-Ue*3.8));const Xn=P(ye.palette);St.set(Xn.coreHex),Et.set(Xn.midHex),Tt.set(Xn.edgeHex),Ct.set(Xn.duneHex);const Kn=1-Math.exp(-Ue*4.2);lt.uColorCore.value.lerp(St,Kn),lt.uColorMid.value.lerp(Et,Kn),lt.uColorEdge.value.lerp(Tt,Kn),_t.uDuneColor.value.lerp(Ct,Kn),_t.uColorCore.value.lerp(St,Kn);for(let $=0;$<4;$++)D[$].w>=0&&(D[$].w+=Ue,D[$].w>2.9&&(D[$].w=-1));it.rotation.y+=Ue*(.06+ye.spinSpeed*.34),W.rotation.y=tn*.012,W.rotation.x=Math.sin(tn*.08)*.03;const _i=1-Math.exp(-Ue*3.2);I=pi.lerp(I,Dt,_i),Ie=pi.lerp(Ie,fe,_i),ue=pi.lerp(ue,Kt,_i),oe=pi.lerp(oe,ie,_i);const oa=1-Math.exp(-Ue*6.5);Ye=pi.lerp(Ye,et,oa),N=pi.lerp(N,pt,oa),T=pi.lerp(T,xt,oa);const Ba=I+Ye+Math.sin(tn*.17)*.04,Di=pi.clamp(Ie+N+Math.cos(tn*.13)*.02,-.38,1.05),Er=pi.clamp(ue+T,4.8,19.5);z.position.set(Math.sin(Ba)*Math.cos(Di)*Er,Math.sin(Di)*Er+oe+.15,Math.cos(Ba)*Math.cos(Di)*Er),z.lookAt(0,oe,0);const as=Ht&&!Zt?1:0;$t=pi.lerp($t,as,1-Math.exp(-Ue*8)),Ht&&(ft.setFromCamera(Vt,z),z.getWorldDirection(Xt),Lt.setFromNormalAndCoplanarPoint(Xt,new at(0,.2,0)),ft.ray.intersectPlane(Lt,Wt)&&(Mt.copy(Wt),it.worldToLocal(Mt),lt.uPointer.value.lerp(Mt,1-Math.exp(-Ue*12)),_t.uPointer.value.lerp(Wt,1-Math.exp(-Ue*12))));const A=p.current(),K=Gd[ye.interactionMode];if(lt.uTime.value=tn,lt.uMorph.value=ut,lt.uTurbulence.value=ye.turbulence,lt.uPointGlow.value=ye.pointGlow,lt.uExplode.value=wt,lt.uAudioLevel.value=A,lt.uPointerActive.value=$t,lt.uInteractionMode.value=K,_t.uTime.value=tn,_t.uDuneHeight.value=ye.duneHeight,_t.uPointerActive.value=$t,_t.uInteractionMode.value=K,ge.uTime.value=tn,L.render(S,z),za+=Ue,ri+=1,Me-Ia>260){const $=Math.round(ri/Math.max(.001,za));za=0,ri=0,Ia=Me,_.current({fps:Math.min(120,Math.max(1,$)),morphPercent:Math.round(ut*100)})}};return He=requestAnimationFrame(Yi),()=>{cancelAnimationFrame(He),de.removeEventListener("pointerdown",bt),window.removeEventListener("pointermove",Gt),window.removeEventListener("pointerup",At),de.removeEventListener("pointerleave",vt),de.removeEventListener("wheel",ce),window.removeEventListener("resize",Be),B.dispose(),q.dispose(),k.dispose(),yt.dispose(),Jt.dispose(),C.dispose(),L.dispose(),de.parentNode===M&&M.removeChild(de)}},[]),ht.jsx("div",{ref:h,className:"fixed inset-0 w-full h-full cursor-grab active:cursor-grabbing select-none touch-none","aria-label":"Quicksilver interactive 3D particle canvas"})}function ZR(){const[o,e]=se.useState(0),[i,s]=se.useState(!1),[u,f]=se.useState(!1),[h,d]=se.useState(!1),[p,m]=se.useState(!1),[_,g]=se.useState(!1),[x,M]=se.useState(0),[b,w]=se.useState("repel"),[y,S]=se.useState("chapters"),[z,L]=se.useState("chrome"),[U,Y]=se.useState(.24),[G,P]=se.useState(.58),[V,D]=se.useState(.68),[R,B]=se.useState(.56),[ct,st]=se.useState(.32),[ot,lt]=se.useState(65),[q,it]=se.useState({fps:60,morphPercent:100}),k=se.useRef(null),_t=se.useRef(ot);_t.current=ot,se.useEffect(()=>{const St=new LM;return St.setMusicVolume(_t.current),k.current=St,()=>{St.dispose(),k.current===St&&(k.current=null)}},[]),se.useEffect(()=>{var St;(St=k.current)==null||St.setMusicVolume(ot)},[ot]);const yt=se.useCallback(St=>{const Et=(St%yn.length+yn.length)%yn.length;e(Tt=>{var Ct;return Tt!==Et&&((Ct=k.current)==null||Ct.playChapterChime(yn[Et].noteFreq)),Et})},[]),It=se.useCallback(St=>{e(Et=>{var Ct;const Tt=((Et+St)%yn.length+yn.length)%yn.length;return(Ct=k.current)==null||Ct.playChapterChime(yn[Tt].noteFreq),Tt})},[]),Jt=se.useCallback(async()=>{const St=k.current;if(!St)return;const Et=!u,Tt=await St.setEnabled(Et);f(Tt),Tt&&St.playChapterChime(yn[o].noteFreq)},[u,o]),ge=se.useCallback(async()=>{const St=k.current;if(!St)return;const Et=await St.setMicReactive(!h);d(Et)},[h]),C=se.useCallback(St=>{var Et;(Et=k.current)==null||Et.playShockwavePulse(St)},[]),W=se.useCallback(()=>{var St;return((St=k.current)==null?void 0:St.getAudioLevel())??0},[]),gt=se.useCallback(()=>{g(!1),yt(0),M(St=>St+1)},[yt]),ut=se.useCallback(()=>{M(St=>St+1)},[]);se.useEffect(()=>{if(!p)return;const St=window.setInterval(()=>{It(1)},5200);return()=>window.clearInterval(St)},[p,It]),se.useEffect(()=>{let St=0,Et=0,Tt=!1;const Ct=I=>{I.touches.length===1&&(St=I.touches[0].clientY,Et=I.touches[0].clientX,Tt=!1)},jt=I=>{if(Tt||y!=="chapters"||I.changedTouches.length!==1)return;const Ie=St-I.changedTouches[0].clientY,ue=Et-I.changedTouches[0].clientX;Math.abs(Ie)>58&&Math.abs(Ie)>Math.abs(ue)*1.4&&(Tt=!0,It(Ie>0?1:-1))};return window.addEventListener("touchstart",Ct,{passive:!0}),window.addEventListener("touchend",jt,{passive:!0}),()=>{window.removeEventListener("touchstart",Ct),window.removeEventListener("touchend",jt)}},[y,It]),se.useEffect(()=>{const St=Et=>{const Tt=Et.target;if(Tt&&(Tt.tagName==="INPUT"||Tt.tagName==="TEXTAREA"||Tt.isContentEditable))return;const Ct=Et.key;if(Ct>="0"&&Ct<="5"){yt(Number(Ct));return}switch(Ct){case"ArrowDown":case"ArrowRight":Et.preventDefault(),It(1);break;case"ArrowUp":case"ArrowLeft":Et.preventDefault(),It(-1);break;case" ":Et.preventDefault(),m(jt=>!jt);break;case"e":case"E":g(jt=>!jt);break;case"r":case"R":M(jt=>jt+1);break;case"l":case"L":s(jt=>!jt);break;case"s":case"S":Jt();break;case"Escape":s(!1);break}};return window.addEventListener("keydown",St),()=>window.removeEventListener("keydown",St)},[yt,It,Jt]);const wt=se.useMemo(()=>({chapter:o,interactionMode:b,wheelMode:y,palette:z,turbulence:U,duneHeight:G,morphSpeed:V,pointGlow:R,spinSpeed:ct,exploded:_}),[o,b,y,z,U,G,V,R,ct,_]);return ht.jsxs("main",{className:"relative h-screen w-screen overflow-hidden bg-[#030305] text-[#f2f4f8]",children:[ht.jsx(jR,{params:wt,resetSignal:x,getAudioLevel:W,onShockwave:C,onTelemetry:it,onWheelChapter:It}),ht.jsx("div",{className:"qs-vignette fixed inset-0 z-[2]","aria-hidden":"true"}),ht.jsx("div",{className:"qs-grain fixed inset-0 z-[3]","aria-hidden":"true"}),ht.jsx(lE,{chapter:o,soundOn:u,labOpen:i,onSelectChapter:yt,onToggleSound:()=>void Jt(),onToggleLab:()=>s(St=>!St),onReplayLoop:gt}),ht.jsx(oE,{open:i,chapter:o,telemetry:q,interactionMode:b,wheelMode:y,palette:z,turbulence:U,duneHeight:G,morphSpeed:V,pointGlow:R,spinSpeed:ct,musicVolume:ot,autoPlay:p,exploded:_,micReactive:h,onClose:()=>s(!1),onSelectChapter:yt,onChangeInteractionMode:w,onChangeWheelMode:S,onChangePalette:L,onChangeTurbulence:Y,onChangeDuneHeight:P,onChangeMorphSpeed:D,onChangePointGlow:B,onChangeSpinSpeed:st,onChangeMusicVolume:lt,onToggleAutoPlay:()=>m(St=>!St),onToggleExplode:()=>g(St=>!St),onResetOrbit:ut,onToggleMic:()=>void ge()})]})}DM.createRoot(document.getElementById("root")).render(ht.jsx(se.StrictMode,{children:ht.jsx(ZR,{})}));
