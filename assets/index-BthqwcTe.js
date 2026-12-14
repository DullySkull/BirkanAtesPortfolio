function Jf(l,c){for(var s=0;s<c.length;s++){const p=c[s];if(typeof p!="string"&&!Array.isArray(p)){for(const g in p)if(g!=="default"&&!(g in l)){const S=Object.getOwnPropertyDescriptor(p,g);S&&Object.defineProperty(l,g,S.get?S:{enumerable:!0,get:()=>p[g]})}}}return Object.freeze(Object.defineProperty(l,Symbol.toStringTag,{value:"Module"}))}(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const g of document.querySelectorAll('link[rel="modulepreload"]'))p(g);new MutationObserver(g=>{for(const S of g)if(S.type==="childList")for(const x of S.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&p(x)}).observe(document,{childList:!0,subtree:!0});function s(g){const S={};return g.integrity&&(S.integrity=g.integrity),g.referrerPolicy&&(S.referrerPolicy=g.referrerPolicy),g.crossOrigin==="use-credentials"?S.credentials="include":g.crossOrigin==="anonymous"?S.credentials="omit":S.credentials="same-origin",S}function p(g){if(g.ep)return;g.ep=!0;const S=s(g);fetch(g.href,S)}})();function Yf(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var _a={exports:{}},Ir={},Va={exports:{}},$={};var oc;function ep(){if(oc)return $;oc=1;var l=Symbol.for("react.element"),c=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),p=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),S=Symbol.for("react.provider"),x=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),I=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),M=Symbol.iterator;function O(m){return m===null||typeof m!="object"?null:(m=M&&m[M]||m["@@iterator"],typeof m=="function"?m:null)}var te={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},q=Object.assign,H={};function F(m,A,Q){this.props=m,this.context=A,this.refs=H,this.updater=Q||te}F.prototype.isReactComponent={},F.prototype.setState=function(m,A){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,A,"setState")},F.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function ie(){}ie.prototype=F.prototype;function ae(m,A,Q){this.props=m,this.context=A,this.refs=H,this.updater=Q||te}var ne=ae.prototype=new ie;ne.constructor=ae,q(ne,F.prototype),ne.isPureReactComponent=!0;var le=Array.isArray,Ae=Object.prototype.hasOwnProperty,ze={current:null},Be={key:!0,ref:!0,__self:!0,__source:!0};function Je(m,A,Q){var X,J={},Y=null,se=null;if(A!=null)for(X in A.ref!==void 0&&(se=A.ref),A.key!==void 0&&(Y=""+A.key),A)Ae.call(A,X)&&!Be.hasOwnProperty(X)&&(J[X]=A[X]);var re=arguments.length-2;if(re===1)J.children=Q;else if(1<re){for(var pe=Array(re),Qe=0;Qe<re;Qe++)pe[Qe]=arguments[Qe+2];J.children=pe}if(m&&m.defaultProps)for(X in re=m.defaultProps,re)J[X]===void 0&&(J[X]=re[X]);return{$$typeof:l,type:m,key:Y,ref:se,props:J,_owner:ze.current}}function Nt(m,A){return{$$typeof:l,type:m.type,key:A,ref:m.ref,props:m.props,_owner:m._owner}}function xt(m){return typeof m=="object"&&m!==null&&m.$$typeof===l}function en(m){var A={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(Q){return A[Q]})}var ht=/\/+/g;function Ke(m,A){return typeof m=="object"&&m!==null&&m.key!=null?en(""+m.key):A.toString(36)}function at(m,A,Q,X,J){var Y=typeof m;(Y==="undefined"||Y==="boolean")&&(m=null);var se=!1;if(m===null)se=!0;else switch(Y){case"string":case"number":se=!0;break;case"object":switch(m.$$typeof){case l:case c:se=!0}}if(se)return se=m,J=J(se),m=X===""?"."+Ke(se,0):X,le(J)?(Q="",m!=null&&(Q=m.replace(ht,"$&/")+"/"),at(J,A,Q,"",function(Qe){return Qe})):J!=null&&(xt(J)&&(J=Nt(J,Q+(!J.key||se&&se.key===J.key?"":(""+J.key).replace(ht,"$&/")+"/")+m)),A.push(J)),1;if(se=0,X=X===""?".":X+":",le(m))for(var re=0;re<m.length;re++){Y=m[re];var pe=X+Ke(Y,re);se+=at(Y,A,Q,pe,J)}else if(pe=O(m),typeof pe=="function")for(m=pe.call(m),re=0;!(Y=m.next()).done;)Y=Y.value,pe=X+Ke(Y,re++),se+=at(Y,A,Q,pe,J);else if(Y==="object")throw A=String(m),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.");return se}function mt(m,A,Q){if(m==null)return m;var X=[],J=0;return at(m,X,"","",function(Y){return A.call(Q,Y,J++)}),X}function Ue(m){if(m._status===-1){var A=m._result;A=A(),A.then(function(Q){(m._status===0||m._status===-1)&&(m._status=1,m._result=Q)},function(Q){(m._status===0||m._status===-1)&&(m._status=2,m._result=Q)}),m._status===-1&&(m._status=0,m._result=A)}if(m._status===1)return m._result.default;throw m._result}var ye={current:null},j={transition:null},W={ReactCurrentDispatcher:ye,ReactCurrentBatchConfig:j,ReactCurrentOwner:ze};function L(){throw Error("act(...) is not supported in production builds of React.")}return $.Children={map:mt,forEach:function(m,A,Q){mt(m,function(){A.apply(this,arguments)},Q)},count:function(m){var A=0;return mt(m,function(){A++}),A},toArray:function(m){return mt(m,function(A){return A})||[]},only:function(m){if(!xt(m))throw Error("React.Children.only expected to receive a single React element child.");return m}},$.Component=F,$.Fragment=s,$.Profiler=g,$.PureComponent=ae,$.StrictMode=p,$.Suspense=k,$.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W,$.act=L,$.cloneElement=function(m,A,Q){if(m==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+m+".");var X=q({},m.props),J=m.key,Y=m.ref,se=m._owner;if(A!=null){if(A.ref!==void 0&&(Y=A.ref,se=ze.current),A.key!==void 0&&(J=""+A.key),m.type&&m.type.defaultProps)var re=m.type.defaultProps;for(pe in A)Ae.call(A,pe)&&!Be.hasOwnProperty(pe)&&(X[pe]=A[pe]===void 0&&re!==void 0?re[pe]:A[pe])}var pe=arguments.length-2;if(pe===1)X.children=Q;else if(1<pe){re=Array(pe);for(var Qe=0;Qe<pe;Qe++)re[Qe]=arguments[Qe+2];X.children=re}return{$$typeof:l,type:m.type,key:J,ref:Y,props:X,_owner:se}},$.createContext=function(m){return m={$$typeof:x,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},m.Provider={$$typeof:S,_context:m},m.Consumer=m},$.createElement=Je,$.createFactory=function(m){var A=Je.bind(null,m);return A.type=m,A},$.createRef=function(){return{current:null}},$.forwardRef=function(m){return{$$typeof:C,render:m}},$.isValidElement=xt,$.lazy=function(m){return{$$typeof:z,_payload:{_status:-1,_result:m},_init:Ue}},$.memo=function(m,A){return{$$typeof:I,type:m,compare:A===void 0?null:A}},$.startTransition=function(m){var A=j.transition;j.transition={};try{m()}finally{j.transition=A}},$.unstable_act=L,$.useCallback=function(m,A){return ye.current.useCallback(m,A)},$.useContext=function(m){return ye.current.useContext(m)},$.useDebugValue=function(){},$.useDeferredValue=function(m){return ye.current.useDeferredValue(m)},$.useEffect=function(m,A){return ye.current.useEffect(m,A)},$.useId=function(){return ye.current.useId()},$.useImperativeHandle=function(m,A,Q){return ye.current.useImperativeHandle(m,A,Q)},$.useInsertionEffect=function(m,A){return ye.current.useInsertionEffect(m,A)},$.useLayoutEffect=function(m,A){return ye.current.useLayoutEffect(m,A)},$.useMemo=function(m,A){return ye.current.useMemo(m,A)},$.useReducer=function(m,A,Q){return ye.current.useReducer(m,A,Q)},$.useRef=function(m){return ye.current.useRef(m)},$.useState=function(m){return ye.current.useState(m)},$.useSyncExternalStore=function(m,A,Q){return ye.current.useSyncExternalStore(m,A,Q)},$.useTransition=function(){return ye.current.useTransition()},$.version="18.3.1",$}var ic;function ol(){return ic||(ic=1,Va.exports=ep()),Va.exports}var ac;function tp(){if(ac)return Ir;ac=1;var l=ol(),c=Symbol.for("react.element"),s=Symbol.for("react.fragment"),p=Object.prototype.hasOwnProperty,g=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,S={key:!0,ref:!0,__self:!0,__source:!0};function x(C,k,I){var z,M={},O=null,te=null;I!==void 0&&(O=""+I),k.key!==void 0&&(O=""+k.key),k.ref!==void 0&&(te=k.ref);for(z in k)p.call(k,z)&&!S.hasOwnProperty(z)&&(M[z]=k[z]);if(C&&C.defaultProps)for(z in k=C.defaultProps,k)M[z]===void 0&&(M[z]=k[z]);return{$$typeof:c,type:C,key:O,ref:te,props:M,_owner:g.current}}return Ir.Fragment=s,Ir.jsx=x,Ir.jsxs=x,Ir}var lc;function np(){return lc||(lc=1,_a.exports=tp()),_a.exports}var u=np(),N=ol();const rp=Yf(N),op=Jf({__proto__:null,default:rp},[N]);var Wo={},Ha={exports:{}},We={},Wa={exports:{}},Ka={};var sc;function ip(){return sc||(sc=1,(function(l){function c(j,W){var L=j.length;j.push(W);e:for(;0<L;){var m=L-1>>>1,A=j[m];if(0<g(A,W))j[m]=W,j[L]=A,L=m;else break e}}function s(j){return j.length===0?null:j[0]}function p(j){if(j.length===0)return null;var W=j[0],L=j.pop();if(L!==W){j[0]=L;e:for(var m=0,A=j.length,Q=A>>>1;m<Q;){var X=2*(m+1)-1,J=j[X],Y=X+1,se=j[Y];if(0>g(J,L))Y<A&&0>g(se,J)?(j[m]=se,j[Y]=L,m=Y):(j[m]=J,j[X]=L,m=X);else if(Y<A&&0>g(se,L))j[m]=se,j[Y]=L,m=Y;else break e}}return W}function g(j,W){var L=j.sortIndex-W.sortIndex;return L!==0?L:j.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var S=performance;l.unstable_now=function(){return S.now()}}else{var x=Date,C=x.now();l.unstable_now=function(){return x.now()-C}}var k=[],I=[],z=1,M=null,O=3,te=!1,q=!1,H=!1,F=typeof setTimeout=="function"?setTimeout:null,ie=typeof clearTimeout=="function"?clearTimeout:null,ae=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ne(j){for(var W=s(I);W!==null;){if(W.callback===null)p(I);else if(W.startTime<=j)p(I),W.sortIndex=W.expirationTime,c(k,W);else break;W=s(I)}}function le(j){if(H=!1,ne(j),!q)if(s(k)!==null)q=!0,Ue(Ae);else{var W=s(I);W!==null&&ye(le,W.startTime-j)}}function Ae(j,W){q=!1,H&&(H=!1,ie(Je),Je=-1),te=!0;var L=O;try{for(ne(W),M=s(k);M!==null&&(!(M.expirationTime>W)||j&&!en());){var m=M.callback;if(typeof m=="function"){M.callback=null,O=M.priorityLevel;var A=m(M.expirationTime<=W);W=l.unstable_now(),typeof A=="function"?M.callback=A:M===s(k)&&p(k),ne(W)}else p(k);M=s(k)}if(M!==null)var Q=!0;else{var X=s(I);X!==null&&ye(le,X.startTime-W),Q=!1}return Q}finally{M=null,O=L,te=!1}}var ze=!1,Be=null,Je=-1,Nt=5,xt=-1;function en(){return!(l.unstable_now()-xt<Nt)}function ht(){if(Be!==null){var j=l.unstable_now();xt=j;var W=!0;try{W=Be(!0,j)}finally{W?Ke():(ze=!1,Be=null)}}else ze=!1}var Ke;if(typeof ae=="function")Ke=function(){ae(ht)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,mt=at.port2;at.port1.onmessage=ht,Ke=function(){mt.postMessage(null)}}else Ke=function(){F(ht,0)};function Ue(j){Be=j,ze||(ze=!0,Ke())}function ye(j,W){Je=F(function(){j(l.unstable_now())},W)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(j){j.callback=null},l.unstable_continueExecution=function(){q||te||(q=!0,Ue(Ae))},l.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Nt=0<j?Math.floor(1e3/j):5},l.unstable_getCurrentPriorityLevel=function(){return O},l.unstable_getFirstCallbackNode=function(){return s(k)},l.unstable_next=function(j){switch(O){case 1:case 2:case 3:var W=3;break;default:W=O}var L=O;O=W;try{return j()}finally{O=L}},l.unstable_pauseExecution=function(){},l.unstable_requestPaint=function(){},l.unstable_runWithPriority=function(j,W){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var L=O;O=j;try{return W()}finally{O=L}},l.unstable_scheduleCallback=function(j,W,L){var m=l.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?m+L:m):L=m,j){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=L+A,j={id:z++,callback:W,priorityLevel:j,startTime:L,expirationTime:A,sortIndex:-1},L>m?(j.sortIndex=L,c(I,j),s(k)===null&&j===s(I)&&(H?(ie(Je),Je=-1):H=!0,ye(le,L-m))):(j.sortIndex=A,c(k,j),q||te||(q=!0,Ue(Ae))),j},l.unstable_shouldYield=en,l.unstable_wrapCallback=function(j){var W=O;return function(){var L=O;O=W;try{return j.apply(this,arguments)}finally{O=L}}}})(Ka)),Ka}var uc;function ap(){return uc||(uc=1,Wa.exports=ip()),Wa.exports}var cc;function lp(){if(cc)return We;cc=1;var l=ol(),c=ap();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var p=new Set,g={};function S(e,t){x(e,t),x(e+"Capture",t)}function x(e,t){for(g[e]=t,e=0;e<t.length;e++)p.add(t[e])}var C=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),k=Object.prototype.hasOwnProperty,I=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,z={},M={};function O(e){return k.call(M,e)?!0:k.call(z,e)?!1:I.test(e)?M[e]=!0:(z[e]=!0,!1)}function te(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function q(e,t,n,r){if(t===null||typeof t>"u"||te(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function H(e,t,n,r,o,i,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=a}var F={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){F[e]=new H(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];F[t]=new H(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){F[e]=new H(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){F[e]=new H(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){F[e]=new H(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){F[e]=new H(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){F[e]=new H(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){F[e]=new H(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){F[e]=new H(e,5,!1,e.toLowerCase(),null,!1,!1)});var ie=/[\-:]([a-z])/g;function ae(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ie,ae);F[t]=new H(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ie,ae);F[t]=new H(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ie,ae);F[t]=new H(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){F[e]=new H(e,1,!1,e.toLowerCase(),null,!1,!1)}),F.xlinkHref=new H("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){F[e]=new H(e,1,!1,e.toLowerCase(),null,!0,!0)});function ne(e,t,n,r){var o=F.hasOwnProperty(t)?F[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(q(t,n,o,r)&&(n=null),r||o===null?O(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var le=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ae=Symbol.for("react.element"),ze=Symbol.for("react.portal"),Be=Symbol.for("react.fragment"),Je=Symbol.for("react.strict_mode"),Nt=Symbol.for("react.profiler"),xt=Symbol.for("react.provider"),en=Symbol.for("react.context"),ht=Symbol.for("react.forward_ref"),Ke=Symbol.for("react.suspense"),at=Symbol.for("react.suspense_list"),mt=Symbol.for("react.memo"),Ue=Symbol.for("react.lazy"),ye=Symbol.for("react.offscreen"),j=Symbol.iterator;function W(e){return e===null||typeof e!="object"?null:(e=j&&e[j]||e["@@iterator"],typeof e=="function"?e:null)}var L=Object.assign,m;function A(e){if(m===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);m=t&&t[1]||""}return`
`+m+e}var Q=!1;function X(e,t){if(!e||Q)return"";Q=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(w){var r=w}Reflect.construct(e,[],t)}else{try{t.call()}catch(w){r=w}e.call(t.prototype)}else{try{throw Error()}catch(w){r=w}e()}}catch(w){if(w&&r&&typeof w.stack=="string"){for(var o=w.stack.split(`
`),i=r.stack.split(`
`),a=o.length-1,d=i.length-1;1<=a&&0<=d&&o[a]!==i[d];)d--;for(;1<=a&&0<=d;a--,d--)if(o[a]!==i[d]){if(a!==1||d!==1)do if(a--,d--,0>d||o[a]!==i[d]){var f=`
`+o[a].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=a&&0<=d);break}}}finally{Q=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?A(e):""}function J(e){switch(e.tag){case 5:return A(e.type);case 16:return A("Lazy");case 13:return A("Suspense");case 19:return A("SuspenseList");case 0:case 2:case 15:return e=X(e.type,!1),e;case 11:return e=X(e.type.render,!1),e;case 1:return e=X(e.type,!0),e;default:return""}}function Y(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Be:return"Fragment";case ze:return"Portal";case Nt:return"Profiler";case Je:return"StrictMode";case Ke:return"Suspense";case at:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case en:return(e.displayName||"Context")+".Consumer";case xt:return(e._context.displayName||"Context")+".Provider";case ht:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case mt:return t=e.displayName||null,t!==null?t:Y(e.type)||"Memo";case Ue:t=e._payload,e=e._init;try{return Y(e(t))}catch{}}return null}function se(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Y(t);case 8:return t===Je?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function re(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function pe(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qe(e){var t=pe(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(a){r=""+a,i.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Dr(e){e._valueTracker||(e._valueTracker=Qe(e))}function cl(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=pe(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function zr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xo(e,t){var n=t.checked;return L({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function dl(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=re(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function fl(e,t){t=t.checked,t!=null&&ne(e,"checked",t,!1)}function qo(e,t){fl(e,t);var n=re(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Zo(e,t.type,n):t.hasOwnProperty("defaultValue")&&Zo(e,t.type,re(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function pl(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Zo(e,t,n){(t!=="number"||zr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Wn=Array.isArray;function yn(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+re(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Jo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return L({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function hl(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(s(92));if(Wn(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:re(n)}}function ml(e,t){var n=re(t.value),r=re(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function gl(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function yl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Yo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?yl(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Rr,vl=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Rr=Rr||document.createElement("div"),Rr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Rr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Kn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Qn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},td=["Webkit","ms","Moz","O"];Object.keys(Qn).forEach(function(e){td.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Qn[t]=Qn[e]})});function wl(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Qn.hasOwnProperty(e)&&Qn[e]?(""+t).trim():t+"px"}function Sl(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=wl(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var nd=L({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ei(e,t){if(t){if(nd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function ti(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ni=null;function ri(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var oi=null,vn=null,wn=null;function xl(e){if(e=mr(e)){if(typeof oi!="function")throw Error(s(280));var t=e.stateNode;t&&(t=io(t),oi(e.stateNode,e.type,t))}}function kl(e){vn?wn?wn.push(e):wn=[e]:vn=e}function Cl(){if(vn){var e=vn,t=wn;if(wn=vn=null,xl(e),t)for(e=0;e<t.length;e++)xl(t[e])}}function Pl(e,t){return e(t)}function Al(){}var ii=!1;function bl(e,t,n){if(ii)return e(t,n);ii=!0;try{return Pl(e,t,n)}finally{ii=!1,(vn!==null||wn!==null)&&(Al(),Cl())}}function $n(e,t){var n=e.stateNode;if(n===null)return null;var r=io(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(s(231,t,typeof n));return n}var ai=!1;if(C)try{var Xn={};Object.defineProperty(Xn,"passive",{get:function(){ai=!0}}),window.addEventListener("test",Xn,Xn),window.removeEventListener("test",Xn,Xn)}catch{ai=!1}function rd(e,t,n,r,o,i,a,d,f){var w=Array.prototype.slice.call(arguments,3);try{t.apply(n,w)}catch(b){this.onError(b)}}var qn=!1,Lr=null,Br=!1,li=null,od={onError:function(e){qn=!0,Lr=e}};function id(e,t,n,r,o,i,a,d,f){qn=!1,Lr=null,rd.apply(od,arguments)}function ad(e,t,n,r,o,i,a,d,f){if(id.apply(this,arguments),qn){if(qn){var w=Lr;qn=!1,Lr=null}else throw Error(s(198));Br||(Br=!0,li=w)}}function tn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Tl(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function El(e){if(tn(e)!==e)throw Error(s(188))}function ld(e){var t=e.alternate;if(!t){if(t=tn(e),t===null)throw Error(s(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===n)return El(o),e;if(i===r)return El(o),t;i=i.sibling}throw Error(s(188))}if(n.return!==r.return)n=o,r=i;else{for(var a=!1,d=o.child;d;){if(d===n){a=!0,n=o,r=i;break}if(d===r){a=!0,r=o,n=i;break}d=d.sibling}if(!a){for(d=i.child;d;){if(d===n){a=!0,n=i,r=o;break}if(d===r){a=!0,r=i,n=o;break}d=d.sibling}if(!a)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function Ml(e){return e=ld(e),e!==null?Il(e):null}function Il(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Il(e);if(t!==null)return t;e=e.sibling}return null}var Nl=c.unstable_scheduleCallback,Fl=c.unstable_cancelCallback,sd=c.unstable_shouldYield,ud=c.unstable_requestPaint,we=c.unstable_now,cd=c.unstable_getCurrentPriorityLevel,si=c.unstable_ImmediatePriority,jl=c.unstable_UserBlockingPriority,Ur=c.unstable_NormalPriority,dd=c.unstable_LowPriority,Dl=c.unstable_IdlePriority,Gr=null,gt=null;function fd(e){if(gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(Gr,e,void 0,(e.current.flags&128)===128)}catch{}}var lt=Math.clz32?Math.clz32:md,pd=Math.log,hd=Math.LN2;function md(e){return e>>>=0,e===0?32:31-(pd(e)/hd|0)|0}var Or=64,_r=4194304;function Zn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Vr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,a=n&268435455;if(a!==0){var d=a&~o;d!==0?r=Zn(d):(i&=a,i!==0&&(r=Zn(i)))}else a=n&~o,a!==0?r=Zn(a):i!==0&&(r=Zn(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-lt(t),o=1<<n,r|=e[n],t&=~o;return r}function gd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var a=31-lt(i),d=1<<a,f=o[a];f===-1?((d&n)===0||(d&r)!==0)&&(o[a]=gd(d,t)):f<=t&&(e.expiredLanes|=d),i&=~d}}function ui(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function zl(){var e=Or;return Or<<=1,(Or&4194240)===0&&(Or=64),e}function ci(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Jn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-lt(t),e[t]=n}function vd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-lt(n),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~i}}function di(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-lt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var oe=0;function Rl(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Ll,fi,Bl,Ul,Gl,pi=!1,Hr=[],Ft=null,jt=null,Dt=null,Yn=new Map,er=new Map,zt=[],wd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ol(e,t){switch(e){case"focusin":case"focusout":Ft=null;break;case"dragenter":case"dragleave":jt=null;break;case"mouseover":case"mouseout":Dt=null;break;case"pointerover":case"pointerout":Yn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":er.delete(t.pointerId)}}function tr(e,t,n,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=mr(t),t!==null&&fi(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Sd(e,t,n,r,o){switch(t){case"focusin":return Ft=tr(Ft,e,t,n,r,o),!0;case"dragenter":return jt=tr(jt,e,t,n,r,o),!0;case"mouseover":return Dt=tr(Dt,e,t,n,r,o),!0;case"pointerover":var i=o.pointerId;return Yn.set(i,tr(Yn.get(i)||null,e,t,n,r,o)),!0;case"gotpointercapture":return i=o.pointerId,er.set(i,tr(er.get(i)||null,e,t,n,r,o)),!0}return!1}function _l(e){var t=nn(e.target);if(t!==null){var n=tn(t);if(n!==null){if(t=n.tag,t===13){if(t=Tl(n),t!==null){e.blockedOn=t,Gl(e.priority,function(){Bl(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Wr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=mi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ni=r,n.target.dispatchEvent(r),ni=null}else return t=mr(n),t!==null&&fi(t),e.blockedOn=n,!1;t.shift()}return!0}function Vl(e,t,n){Wr(e)&&n.delete(t)}function xd(){pi=!1,Ft!==null&&Wr(Ft)&&(Ft=null),jt!==null&&Wr(jt)&&(jt=null),Dt!==null&&Wr(Dt)&&(Dt=null),Yn.forEach(Vl),er.forEach(Vl)}function nr(e,t){e.blockedOn===t&&(e.blockedOn=null,pi||(pi=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,xd)))}function rr(e){function t(o){return nr(o,e)}if(0<Hr.length){nr(Hr[0],e);for(var n=1;n<Hr.length;n++){var r=Hr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ft!==null&&nr(Ft,e),jt!==null&&nr(jt,e),Dt!==null&&nr(Dt,e),Yn.forEach(t),er.forEach(t),n=0;n<zt.length;n++)r=zt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<zt.length&&(n=zt[0],n.blockedOn===null);)_l(n),n.blockedOn===null&&zt.shift()}var Sn=le.ReactCurrentBatchConfig,Kr=!0;function kd(e,t,n,r){var o=oe,i=Sn.transition;Sn.transition=null;try{oe=1,hi(e,t,n,r)}finally{oe=o,Sn.transition=i}}function Cd(e,t,n,r){var o=oe,i=Sn.transition;Sn.transition=null;try{oe=4,hi(e,t,n,r)}finally{oe=o,Sn.transition=i}}function hi(e,t,n,r){if(Kr){var o=mi(e,t,n,r);if(o===null)Fi(e,t,r,Qr,n),Ol(e,r);else if(Sd(o,e,t,n,r))r.stopPropagation();else if(Ol(e,r),t&4&&-1<wd.indexOf(e)){for(;o!==null;){var i=mr(o);if(i!==null&&Ll(i),i=mi(e,t,n,r),i===null&&Fi(e,t,r,Qr,n),i===o)break;o=i}o!==null&&r.stopPropagation()}else Fi(e,t,r,null,n)}}var Qr=null;function mi(e,t,n,r){if(Qr=null,e=ri(r),e=nn(e),e!==null)if(t=tn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Tl(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Qr=e,null}function Hl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(cd()){case si:return 1;case jl:return 4;case Ur:case dd:return 16;case Dl:return 536870912;default:return 16}default:return 16}}var Rt=null,gi=null,$r=null;function Wl(){if($r)return $r;var e,t=gi,n=t.length,r,o="value"in Rt?Rt.value:Rt.textContent,i=o.length;for(e=0;e<n&&t[e]===o[e];e++);var a=n-e;for(r=1;r<=a&&t[n-r]===o[i-r];r++);return $r=o.slice(e,1<r?1-r:void 0)}function Xr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function qr(){return!0}function Kl(){return!1}function $e(e){function t(n,r,o,i,a){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=a,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(n=e[d],this[d]=n?n(i):i[d]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?qr:Kl,this.isPropagationStopped=Kl,this}return L(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=qr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=qr)},persist:function(){},isPersistent:qr}),t}var xn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yi=$e(xn),or=L({},xn,{view:0,detail:0}),Pd=$e(or),vi,wi,ir,Zr=L({},or,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ir&&(ir&&e.type==="mousemove"?(vi=e.screenX-ir.screenX,wi=e.screenY-ir.screenY):wi=vi=0,ir=e),vi)},movementY:function(e){return"movementY"in e?e.movementY:wi}}),Ql=$e(Zr),Ad=L({},Zr,{dataTransfer:0}),bd=$e(Ad),Td=L({},or,{relatedTarget:0}),Si=$e(Td),Ed=L({},xn,{animationName:0,elapsedTime:0,pseudoElement:0}),Md=$e(Ed),Id=L({},xn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Nd=$e(Id),Fd=L({},xn,{data:0}),$l=$e(Fd),jd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=zd[e])?!!t[e]:!1}function xi(){return Rd}var Ld=L({},or,{key:function(e){if(e.key){var t=jd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Dd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xi,charCode:function(e){return e.type==="keypress"?Xr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Bd=$e(Ld),Ud=L({},Zr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xl=$e(Ud),Gd=L({},or,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xi}),Od=$e(Gd),_d=L({},xn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vd=$e(_d),Hd=L({},Zr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Wd=$e(Hd),Kd=[9,13,27,32],ki=C&&"CompositionEvent"in window,ar=null;C&&"documentMode"in document&&(ar=document.documentMode);var Qd=C&&"TextEvent"in window&&!ar,ql=C&&(!ki||ar&&8<ar&&11>=ar),Zl=" ",Jl=!1;function Yl(e,t){switch(e){case"keyup":return Kd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function es(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var kn=!1;function $d(e,t){switch(e){case"compositionend":return es(t);case"keypress":return t.which!==32?null:(Jl=!0,Zl);case"textInput":return e=t.data,e===Zl&&Jl?null:e;default:return null}}function Xd(e,t){if(kn)return e==="compositionend"||!ki&&Yl(e,t)?(e=Wl(),$r=gi=Rt=null,kn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ql&&t.locale!=="ko"?null:t.data;default:return null}}var qd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ts(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!qd[e.type]:t==="textarea"}function ns(e,t,n,r){kl(r),t=no(t,"onChange"),0<t.length&&(n=new yi("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var lr=null,sr=null;function Zd(e){Ss(e,0)}function Jr(e){var t=Tn(e);if(cl(t))return e}function Jd(e,t){if(e==="change")return t}var rs=!1;if(C){var Ci;if(C){var Pi="oninput"in document;if(!Pi){var os=document.createElement("div");os.setAttribute("oninput","return;"),Pi=typeof os.oninput=="function"}Ci=Pi}else Ci=!1;rs=Ci&&(!document.documentMode||9<document.documentMode)}function is(){lr&&(lr.detachEvent("onpropertychange",as),sr=lr=null)}function as(e){if(e.propertyName==="value"&&Jr(sr)){var t=[];ns(t,sr,e,ri(e)),bl(Zd,t)}}function Yd(e,t,n){e==="focusin"?(is(),lr=t,sr=n,lr.attachEvent("onpropertychange",as)):e==="focusout"&&is()}function ef(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Jr(sr)}function tf(e,t){if(e==="click")return Jr(t)}function nf(e,t){if(e==="input"||e==="change")return Jr(t)}function rf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var st=typeof Object.is=="function"?Object.is:rf;function ur(e,t){if(st(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!k.call(t,o)||!st(e[o],t[o]))return!1}return!0}function ls(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ss(e,t){var n=ls(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ls(n)}}function us(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?us(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function cs(){for(var e=window,t=zr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=zr(e.document)}return t}function Ai(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function of(e){var t=cs(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&us(n.ownerDocument.documentElement,n)){if(r!==null&&Ai(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=ss(n,i);var a=ss(n,r);o&&a&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var af=C&&"documentMode"in document&&11>=document.documentMode,Cn=null,bi=null,cr=null,Ti=!1;function ds(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ti||Cn==null||Cn!==zr(r)||(r=Cn,"selectionStart"in r&&Ai(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),cr&&ur(cr,r)||(cr=r,r=no(bi,"onSelect"),0<r.length&&(t=new yi("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Cn)))}function Yr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Pn={animationend:Yr("Animation","AnimationEnd"),animationiteration:Yr("Animation","AnimationIteration"),animationstart:Yr("Animation","AnimationStart"),transitionend:Yr("Transition","TransitionEnd")},Ei={},fs={};C&&(fs=document.createElement("div").style,"AnimationEvent"in window||(delete Pn.animationend.animation,delete Pn.animationiteration.animation,delete Pn.animationstart.animation),"TransitionEvent"in window||delete Pn.transitionend.transition);function eo(e){if(Ei[e])return Ei[e];if(!Pn[e])return e;var t=Pn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fs)return Ei[e]=t[n];return e}var ps=eo("animationend"),hs=eo("animationiteration"),ms=eo("animationstart"),gs=eo("transitionend"),ys=new Map,vs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Lt(e,t){ys.set(e,t),S(t,[e])}for(var Mi=0;Mi<vs.length;Mi++){var Ii=vs[Mi],lf=Ii.toLowerCase(),sf=Ii[0].toUpperCase()+Ii.slice(1);Lt(lf,"on"+sf)}Lt(ps,"onAnimationEnd"),Lt(hs,"onAnimationIteration"),Lt(ms,"onAnimationStart"),Lt("dblclick","onDoubleClick"),Lt("focusin","onFocus"),Lt("focusout","onBlur"),Lt(gs,"onTransitionEnd"),x("onMouseEnter",["mouseout","mouseover"]),x("onMouseLeave",["mouseout","mouseover"]),x("onPointerEnter",["pointerout","pointerover"]),x("onPointerLeave",["pointerout","pointerover"]),S("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),S("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),S("onBeforeInput",["compositionend","keypress","textInput","paste"]),S("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),S("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),S("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uf=new Set("cancel close invalid load scroll toggle".split(" ").concat(dr));function ws(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,ad(r,t,void 0,e),e.currentTarget=null}function Ss(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var a=r.length-1;0<=a;a--){var d=r[a],f=d.instance,w=d.currentTarget;if(d=d.listener,f!==i&&o.isPropagationStopped())break e;ws(o,d,w),i=f}else for(a=0;a<r.length;a++){if(d=r[a],f=d.instance,w=d.currentTarget,d=d.listener,f!==i&&o.isPropagationStopped())break e;ws(o,d,w),i=f}}}if(Br)throw e=li,Br=!1,li=null,e}function ce(e,t){var n=t[Bi];n===void 0&&(n=t[Bi]=new Set);var r=e+"__bubble";n.has(r)||(xs(t,e,2,!1),n.add(r))}function Ni(e,t,n){var r=0;t&&(r|=4),xs(n,e,r,t)}var to="_reactListening"+Math.random().toString(36).slice(2);function fr(e){if(!e[to]){e[to]=!0,p.forEach(function(n){n!=="selectionchange"&&(uf.has(n)||Ni(n,!1,e),Ni(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[to]||(t[to]=!0,Ni("selectionchange",!1,t))}}function xs(e,t,n,r){switch(Hl(t)){case 1:var o=kd;break;case 4:o=Cd;break;default:o=hi}n=o.bind(null,t,n,e),o=void 0,!ai||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Fi(e,t,n,r,o){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var d=r.stateNode.containerInfo;if(d===o||d.nodeType===8&&d.parentNode===o)break;if(a===4)for(a=r.return;a!==null;){var f=a.tag;if((f===3||f===4)&&(f=a.stateNode.containerInfo,f===o||f.nodeType===8&&f.parentNode===o))return;a=a.return}for(;d!==null;){if(a=nn(d),a===null)return;if(f=a.tag,f===5||f===6){r=i=a;continue e}d=d.parentNode}}r=r.return}bl(function(){var w=i,b=ri(n),T=[];e:{var P=ys.get(e);if(P!==void 0){var D=yi,B=e;switch(e){case"keypress":if(Xr(n)===0)break e;case"keydown":case"keyup":D=Bd;break;case"focusin":B="focus",D=Si;break;case"focusout":B="blur",D=Si;break;case"beforeblur":case"afterblur":D=Si;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=Ql;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=bd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=Od;break;case ps:case hs:case ms:D=Md;break;case gs:D=Vd;break;case"scroll":D=Pd;break;case"wheel":D=Wd;break;case"copy":case"cut":case"paste":D=Nd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=Xl}var U=(t&4)!==0,Se=!U&&e==="scroll",y=U?P!==null?P+"Capture":null:P;U=[];for(var h=w,v;h!==null;){v=h;var E=v.stateNode;if(v.tag===5&&E!==null&&(v=E,y!==null&&(E=$n(h,y),E!=null&&U.push(pr(h,E,v)))),Se)break;h=h.return}0<U.length&&(P=new D(P,B,null,n,b),T.push({event:P,listeners:U}))}}if((t&7)===0){e:{if(P=e==="mouseover"||e==="pointerover",D=e==="mouseout"||e==="pointerout",P&&n!==ni&&(B=n.relatedTarget||n.fromElement)&&(nn(B)||B[kt]))break e;if((D||P)&&(P=b.window===b?b:(P=b.ownerDocument)?P.defaultView||P.parentWindow:window,D?(B=n.relatedTarget||n.toElement,D=w,B=B?nn(B):null,B!==null&&(Se=tn(B),B!==Se||B.tag!==5&&B.tag!==6)&&(B=null)):(D=null,B=w),D!==B)){if(U=Ql,E="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(U=Xl,E="onPointerLeave",y="onPointerEnter",h="pointer"),Se=D==null?P:Tn(D),v=B==null?P:Tn(B),P=new U(E,h+"leave",D,n,b),P.target=Se,P.relatedTarget=v,E=null,nn(b)===w&&(U=new U(y,h+"enter",B,n,b),U.target=v,U.relatedTarget=Se,E=U),Se=E,D&&B)t:{for(U=D,y=B,h=0,v=U;v;v=An(v))h++;for(v=0,E=y;E;E=An(E))v++;for(;0<h-v;)U=An(U),h--;for(;0<v-h;)y=An(y),v--;for(;h--;){if(U===y||y!==null&&U===y.alternate)break t;U=An(U),y=An(y)}U=null}else U=null;D!==null&&ks(T,P,D,U,!1),B!==null&&Se!==null&&ks(T,Se,B,U,!0)}}e:{if(P=w?Tn(w):window,D=P.nodeName&&P.nodeName.toLowerCase(),D==="select"||D==="input"&&P.type==="file")var G=Jd;else if(ts(P))if(rs)G=nf;else{G=ef;var _=Yd}else(D=P.nodeName)&&D.toLowerCase()==="input"&&(P.type==="checkbox"||P.type==="radio")&&(G=tf);if(G&&(G=G(e,w))){ns(T,G,n,b);break e}_&&_(e,P,w),e==="focusout"&&(_=P._wrapperState)&&_.controlled&&P.type==="number"&&Zo(P,"number",P.value)}switch(_=w?Tn(w):window,e){case"focusin":(ts(_)||_.contentEditable==="true")&&(Cn=_,bi=w,cr=null);break;case"focusout":cr=bi=Cn=null;break;case"mousedown":Ti=!0;break;case"contextmenu":case"mouseup":case"dragend":Ti=!1,ds(T,n,b);break;case"selectionchange":if(af)break;case"keydown":case"keyup":ds(T,n,b)}var V;if(ki)e:{switch(e){case"compositionstart":var K="onCompositionStart";break e;case"compositionend":K="onCompositionEnd";break e;case"compositionupdate":K="onCompositionUpdate";break e}K=void 0}else kn?Yl(e,n)&&(K="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(K="onCompositionStart");K&&(ql&&n.locale!=="ko"&&(kn||K!=="onCompositionStart"?K==="onCompositionEnd"&&kn&&(V=Wl()):(Rt=b,gi="value"in Rt?Rt.value:Rt.textContent,kn=!0)),_=no(w,K),0<_.length&&(K=new $l(K,e,null,n,b),T.push({event:K,listeners:_}),V?K.data=V:(V=es(n),V!==null&&(K.data=V)))),(V=Qd?$d(e,n):Xd(e,n))&&(w=no(w,"onBeforeInput"),0<w.length&&(b=new $l("onBeforeInput","beforeinput",null,n,b),T.push({event:b,listeners:w}),b.data=V))}Ss(T,t)})}function pr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function no(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=$n(e,n),i!=null&&r.unshift(pr(e,i,o)),i=$n(e,t),i!=null&&r.push(pr(e,i,o))),e=e.return}return r}function An(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ks(e,t,n,r,o){for(var i=t._reactName,a=[];n!==null&&n!==r;){var d=n,f=d.alternate,w=d.stateNode;if(f!==null&&f===r)break;d.tag===5&&w!==null&&(d=w,o?(f=$n(n,i),f!=null&&a.unshift(pr(n,f,d))):o||(f=$n(n,i),f!=null&&a.push(pr(n,f,d)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var cf=/\r\n?/g,df=/\u0000|\uFFFD/g;function Cs(e){return(typeof e=="string"?e:""+e).replace(cf,`
`).replace(df,"")}function ro(e,t,n){if(t=Cs(t),Cs(e)!==t&&n)throw Error(s(425))}function oo(){}var ji=null,Di=null;function zi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ri=typeof setTimeout=="function"?setTimeout:void 0,ff=typeof clearTimeout=="function"?clearTimeout:void 0,Ps=typeof Promise=="function"?Promise:void 0,pf=typeof queueMicrotask=="function"?queueMicrotask:typeof Ps<"u"?function(e){return Ps.resolve(null).then(e).catch(hf)}:Ri;function hf(e){setTimeout(function(){throw e})}function Li(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),rr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);rr(t)}function Bt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function As(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var bn=Math.random().toString(36).slice(2),yt="__reactFiber$"+bn,hr="__reactProps$"+bn,kt="__reactContainer$"+bn,Bi="__reactEvents$"+bn,mf="__reactListeners$"+bn,gf="__reactHandles$"+bn;function nn(e){var t=e[yt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[kt]||n[yt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=As(e);e!==null;){if(n=e[yt])return n;e=As(e)}return t}e=n,n=e.parentNode}return null}function mr(e){return e=e[yt]||e[kt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Tn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function io(e){return e[hr]||null}var Ui=[],En=-1;function Ut(e){return{current:e}}function de(e){0>En||(e.current=Ui[En],Ui[En]=null,En--)}function ue(e,t){En++,Ui[En]=e.current,e.current=t}var Gt={},Ne=Ut(Gt),Ge=Ut(!1),rn=Gt;function Mn(e,t){var n=e.type.contextTypes;if(!n)return Gt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in n)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Oe(e){return e=e.childContextTypes,e!=null}function ao(){de(Ge),de(Ne)}function bs(e,t,n){if(Ne.current!==Gt)throw Error(s(168));ue(Ne,t),ue(Ge,n)}function Ts(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(s(108,se(e)||"Unknown",o));return L({},n,r)}function lo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Gt,rn=Ne.current,ue(Ne,e),ue(Ge,Ge.current),!0}function Es(e,t,n){var r=e.stateNode;if(!r)throw Error(s(169));n?(e=Ts(e,t,rn),r.__reactInternalMemoizedMergedChildContext=e,de(Ge),de(Ne),ue(Ne,e)):de(Ge),ue(Ge,n)}var Ct=null,so=!1,Gi=!1;function Ms(e){Ct===null?Ct=[e]:Ct.push(e)}function yf(e){so=!0,Ms(e)}function Ot(){if(!Gi&&Ct!==null){Gi=!0;var e=0,t=oe;try{var n=Ct;for(oe=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Ct=null,so=!1}catch(o){throw Ct!==null&&(Ct=Ct.slice(e+1)),Nl(si,Ot),o}finally{oe=t,Gi=!1}}return null}var In=[],Nn=0,uo=null,co=0,Ye=[],et=0,on=null,Pt=1,At="";function an(e,t){In[Nn++]=co,In[Nn++]=uo,uo=e,co=t}function Is(e,t,n){Ye[et++]=Pt,Ye[et++]=At,Ye[et++]=on,on=e;var r=Pt;e=At;var o=32-lt(r)-1;r&=~(1<<o),n+=1;var i=32-lt(t)+o;if(30<i){var a=o-o%5;i=(r&(1<<a)-1).toString(32),r>>=a,o-=a,Pt=1<<32-lt(t)+o|n<<o|r,At=i+e}else Pt=1<<i|n<<o|r,At=e}function Oi(e){e.return!==null&&(an(e,1),Is(e,1,0))}function _i(e){for(;e===uo;)uo=In[--Nn],In[Nn]=null,co=In[--Nn],In[Nn]=null;for(;e===on;)on=Ye[--et],Ye[et]=null,At=Ye[--et],Ye[et]=null,Pt=Ye[--et],Ye[et]=null}var Xe=null,qe=null,he=!1,ut=null;function Ns(e,t){var n=ot(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Fs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Xe=e,qe=Bt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Xe=e,qe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=on!==null?{id:Pt,overflow:At}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ot(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Xe=e,qe=null,!0):!1;default:return!1}}function Vi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Hi(e){if(he){var t=qe;if(t){var n=t;if(!Fs(e,t)){if(Vi(e))throw Error(s(418));t=Bt(n.nextSibling);var r=Xe;t&&Fs(e,t)?Ns(r,n):(e.flags=e.flags&-4097|2,he=!1,Xe=e)}}else{if(Vi(e))throw Error(s(418));e.flags=e.flags&-4097|2,he=!1,Xe=e}}}function js(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Xe=e}function fo(e){if(e!==Xe)return!1;if(!he)return js(e),he=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!zi(e.type,e.memoizedProps)),t&&(t=qe)){if(Vi(e))throw Ds(),Error(s(418));for(;t;)Ns(e,t),t=Bt(t.nextSibling)}if(js(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){qe=Bt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}qe=null}}else qe=Xe?Bt(e.stateNode.nextSibling):null;return!0}function Ds(){for(var e=qe;e;)e=Bt(e.nextSibling)}function Fn(){qe=Xe=null,he=!1}function Wi(e){ut===null?ut=[e]:ut.push(e)}var vf=le.ReactCurrentBatchConfig;function gr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(s(309));var r=n.stateNode}if(!r)throw Error(s(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(a){var d=o.refs;a===null?delete d[i]:d[i]=a},t._stringRef=i,t)}if(typeof e!="string")throw Error(s(284));if(!n._owner)throw Error(s(290,e))}return e}function po(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function zs(e){var t=e._init;return t(e._payload)}function Rs(e){function t(y,h){if(e){var v=y.deletions;v===null?(y.deletions=[h],y.flags|=16):v.push(h)}}function n(y,h){if(!e)return null;for(;h!==null;)t(y,h),h=h.sibling;return null}function r(y,h){for(y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function o(y,h){return y=Xt(y,h),y.index=0,y.sibling=null,y}function i(y,h,v){return y.index=v,e?(v=y.alternate,v!==null?(v=v.index,v<h?(y.flags|=2,h):v):(y.flags|=2,h)):(y.flags|=1048576,h)}function a(y){return e&&y.alternate===null&&(y.flags|=2),y}function d(y,h,v,E){return h===null||h.tag!==6?(h=Ra(v,y.mode,E),h.return=y,h):(h=o(h,v),h.return=y,h)}function f(y,h,v,E){var G=v.type;return G===Be?b(y,h,v.props.children,E,v.key):h!==null&&(h.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===Ue&&zs(G)===h.type)?(E=o(h,v.props),E.ref=gr(y,h,v),E.return=y,E):(E=Lo(v.type,v.key,v.props,null,y.mode,E),E.ref=gr(y,h,v),E.return=y,E)}function w(y,h,v,E){return h===null||h.tag!==4||h.stateNode.containerInfo!==v.containerInfo||h.stateNode.implementation!==v.implementation?(h=La(v,y.mode,E),h.return=y,h):(h=o(h,v.children||[]),h.return=y,h)}function b(y,h,v,E,G){return h===null||h.tag!==7?(h=hn(v,y.mode,E,G),h.return=y,h):(h=o(h,v),h.return=y,h)}function T(y,h,v){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Ra(""+h,y.mode,v),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Ae:return v=Lo(h.type,h.key,h.props,null,y.mode,v),v.ref=gr(y,null,h),v.return=y,v;case ze:return h=La(h,y.mode,v),h.return=y,h;case Ue:var E=h._init;return T(y,E(h._payload),v)}if(Wn(h)||W(h))return h=hn(h,y.mode,v,null),h.return=y,h;po(y,h)}return null}function P(y,h,v,E){var G=h!==null?h.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return G!==null?null:d(y,h,""+v,E);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Ae:return v.key===G?f(y,h,v,E):null;case ze:return v.key===G?w(y,h,v,E):null;case Ue:return G=v._init,P(y,h,G(v._payload),E)}if(Wn(v)||W(v))return G!==null?null:b(y,h,v,E,null);po(y,v)}return null}function D(y,h,v,E,G){if(typeof E=="string"&&E!==""||typeof E=="number")return y=y.get(v)||null,d(h,y,""+E,G);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Ae:return y=y.get(E.key===null?v:E.key)||null,f(h,y,E,G);case ze:return y=y.get(E.key===null?v:E.key)||null,w(h,y,E,G);case Ue:var _=E._init;return D(y,h,v,_(E._payload),G)}if(Wn(E)||W(E))return y=y.get(v)||null,b(h,y,E,G,null);po(h,E)}return null}function B(y,h,v,E){for(var G=null,_=null,V=h,K=h=0,Ee=null;V!==null&&K<v.length;K++){V.index>K?(Ee=V,V=null):Ee=V.sibling;var ee=P(y,V,v[K],E);if(ee===null){V===null&&(V=Ee);break}e&&V&&ee.alternate===null&&t(y,V),h=i(ee,h,K),_===null?G=ee:_.sibling=ee,_=ee,V=Ee}if(K===v.length)return n(y,V),he&&an(y,K),G;if(V===null){for(;K<v.length;K++)V=T(y,v[K],E),V!==null&&(h=i(V,h,K),_===null?G=V:_.sibling=V,_=V);return he&&an(y,K),G}for(V=r(y,V);K<v.length;K++)Ee=D(V,y,K,v[K],E),Ee!==null&&(e&&Ee.alternate!==null&&V.delete(Ee.key===null?K:Ee.key),h=i(Ee,h,K),_===null?G=Ee:_.sibling=Ee,_=Ee);return e&&V.forEach(function(qt){return t(y,qt)}),he&&an(y,K),G}function U(y,h,v,E){var G=W(v);if(typeof G!="function")throw Error(s(150));if(v=G.call(v),v==null)throw Error(s(151));for(var _=G=null,V=h,K=h=0,Ee=null,ee=v.next();V!==null&&!ee.done;K++,ee=v.next()){V.index>K?(Ee=V,V=null):Ee=V.sibling;var qt=P(y,V,ee.value,E);if(qt===null){V===null&&(V=Ee);break}e&&V&&qt.alternate===null&&t(y,V),h=i(qt,h,K),_===null?G=qt:_.sibling=qt,_=qt,V=Ee}if(ee.done)return n(y,V),he&&an(y,K),G;if(V===null){for(;!ee.done;K++,ee=v.next())ee=T(y,ee.value,E),ee!==null&&(h=i(ee,h,K),_===null?G=ee:_.sibling=ee,_=ee);return he&&an(y,K),G}for(V=r(y,V);!ee.done;K++,ee=v.next())ee=D(V,y,K,ee.value,E),ee!==null&&(e&&ee.alternate!==null&&V.delete(ee.key===null?K:ee.key),h=i(ee,h,K),_===null?G=ee:_.sibling=ee,_=ee);return e&&V.forEach(function(Zf){return t(y,Zf)}),he&&an(y,K),G}function Se(y,h,v,E){if(typeof v=="object"&&v!==null&&v.type===Be&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Ae:e:{for(var G=v.key,_=h;_!==null;){if(_.key===G){if(G=v.type,G===Be){if(_.tag===7){n(y,_.sibling),h=o(_,v.props.children),h.return=y,y=h;break e}}else if(_.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===Ue&&zs(G)===_.type){n(y,_.sibling),h=o(_,v.props),h.ref=gr(y,_,v),h.return=y,y=h;break e}n(y,_);break}else t(y,_);_=_.sibling}v.type===Be?(h=hn(v.props.children,y.mode,E,v.key),h.return=y,y=h):(E=Lo(v.type,v.key,v.props,null,y.mode,E),E.ref=gr(y,h,v),E.return=y,y=E)}return a(y);case ze:e:{for(_=v.key;h!==null;){if(h.key===_)if(h.tag===4&&h.stateNode.containerInfo===v.containerInfo&&h.stateNode.implementation===v.implementation){n(y,h.sibling),h=o(h,v.children||[]),h.return=y,y=h;break e}else{n(y,h);break}else t(y,h);h=h.sibling}h=La(v,y.mode,E),h.return=y,y=h}return a(y);case Ue:return _=v._init,Se(y,h,_(v._payload),E)}if(Wn(v))return B(y,h,v,E);if(W(v))return U(y,h,v,E);po(y,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,h!==null&&h.tag===6?(n(y,h.sibling),h=o(h,v),h.return=y,y=h):(n(y,h),h=Ra(v,y.mode,E),h.return=y,y=h),a(y)):n(y,h)}return Se}var jn=Rs(!0),Ls=Rs(!1),ho=Ut(null),mo=null,Dn=null,Ki=null;function Qi(){Ki=Dn=mo=null}function $i(e){var t=ho.current;de(ho),e._currentValue=t}function Xi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function zn(e,t){mo=e,Ki=Dn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(_e=!0),e.firstContext=null)}function tt(e){var t=e._currentValue;if(Ki!==e)if(e={context:e,memoizedValue:t,next:null},Dn===null){if(mo===null)throw Error(s(308));Dn=e,mo.dependencies={lanes:0,firstContext:e}}else Dn=Dn.next=e;return t}var ln=null;function qi(e){ln===null?ln=[e]:ln.push(e)}function Bs(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,qi(t)):(n.next=o.next,o.next=n),t.interleaved=n,bt(e,r)}function bt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var _t=!1;function Zi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Us(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Tt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Vt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Z&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,bt(e,n)}return o=r.interleaved,o===null?(t.next=t,qi(r)):(t.next=o.next,o.next=t),r.interleaved=t,bt(e,n)}function go(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,di(e,n)}}function Gs(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?o=i=a:i=i.next=a,n=n.next}while(n!==null);i===null?o=i=t:i=i.next=t}else o=i=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function yo(e,t,n,r){var o=e.updateQueue;_t=!1;var i=o.firstBaseUpdate,a=o.lastBaseUpdate,d=o.shared.pending;if(d!==null){o.shared.pending=null;var f=d,w=f.next;f.next=null,a===null?i=w:a.next=w,a=f;var b=e.alternate;b!==null&&(b=b.updateQueue,d=b.lastBaseUpdate,d!==a&&(d===null?b.firstBaseUpdate=w:d.next=w,b.lastBaseUpdate=f))}if(i!==null){var T=o.baseState;a=0,b=w=f=null,d=i;do{var P=d.lane,D=d.eventTime;if((r&P)===P){b!==null&&(b=b.next={eventTime:D,lane:0,tag:d.tag,payload:d.payload,callback:d.callback,next:null});e:{var B=e,U=d;switch(P=t,D=n,U.tag){case 1:if(B=U.payload,typeof B=="function"){T=B.call(D,T,P);break e}T=B;break e;case 3:B.flags=B.flags&-65537|128;case 0:if(B=U.payload,P=typeof B=="function"?B.call(D,T,P):B,P==null)break e;T=L({},T,P);break e;case 2:_t=!0}}d.callback!==null&&d.lane!==0&&(e.flags|=64,P=o.effects,P===null?o.effects=[d]:P.push(d))}else D={eventTime:D,lane:P,tag:d.tag,payload:d.payload,callback:d.callback,next:null},b===null?(w=b=D,f=T):b=b.next=D,a|=P;if(d=d.next,d===null){if(d=o.shared.pending,d===null)break;P=d,d=P.next,P.next=null,o.lastBaseUpdate=P,o.shared.pending=null}}while(!0);if(b===null&&(f=T),o.baseState=f,o.firstBaseUpdate=w,o.lastBaseUpdate=b,t=o.shared.interleaved,t!==null){o=t;do a|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);cn|=a,e.lanes=a,e.memoizedState=T}}function Os(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(s(191,o));o.call(r)}}}var yr={},vt=Ut(yr),vr=Ut(yr),wr=Ut(yr);function sn(e){if(e===yr)throw Error(s(174));return e}function Ji(e,t){switch(ue(wr,t),ue(vr,e),ue(vt,yr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Yo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Yo(t,e)}de(vt),ue(vt,t)}function Rn(){de(vt),de(vr),de(wr)}function _s(e){sn(wr.current);var t=sn(vt.current),n=Yo(t,e.type);t!==n&&(ue(vr,e),ue(vt,n))}function Yi(e){vr.current===e&&(de(vt),de(vr))}var me=Ut(0);function vo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ea=[];function ta(){for(var e=0;e<ea.length;e++)ea[e]._workInProgressVersionPrimary=null;ea.length=0}var wo=le.ReactCurrentDispatcher,na=le.ReactCurrentBatchConfig,un=0,ge=null,Ce=null,be=null,So=!1,Sr=!1,xr=0,wf=0;function Fe(){throw Error(s(321))}function ra(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!st(e[n],t[n]))return!1;return!0}function oa(e,t,n,r,o,i){if(un=i,ge=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,wo.current=e===null||e.memoizedState===null?Cf:Pf,e=n(r,o),Sr){i=0;do{if(Sr=!1,xr=0,25<=i)throw Error(s(301));i+=1,be=Ce=null,t.updateQueue=null,wo.current=Af,e=n(r,o)}while(Sr)}if(wo.current=Co,t=Ce!==null&&Ce.next!==null,un=0,be=Ce=ge=null,So=!1,t)throw Error(s(300));return e}function ia(){var e=xr!==0;return xr=0,e}function wt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return be===null?ge.memoizedState=be=e:be=be.next=e,be}function nt(){if(Ce===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=Ce.next;var t=be===null?ge.memoizedState:be.next;if(t!==null)be=t,Ce=e;else{if(e===null)throw Error(s(310));Ce=e,e={memoizedState:Ce.memoizedState,baseState:Ce.baseState,baseQueue:Ce.baseQueue,queue:Ce.queue,next:null},be===null?ge.memoizedState=be=e:be=be.next=e}return be}function kr(e,t){return typeof t=="function"?t(e):t}function aa(e){var t=nt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=Ce,o=r.baseQueue,i=n.pending;if(i!==null){if(o!==null){var a=o.next;o.next=i.next,i.next=a}r.baseQueue=o=i,n.pending=null}if(o!==null){i=o.next,r=r.baseState;var d=a=null,f=null,w=i;do{var b=w.lane;if((un&b)===b)f!==null&&(f=f.next={lane:0,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),r=w.hasEagerState?w.eagerState:e(r,w.action);else{var T={lane:b,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null};f===null?(d=f=T,a=r):f=f.next=T,ge.lanes|=b,cn|=b}w=w.next}while(w!==null&&w!==i);f===null?a=r:f.next=d,st(r,t.memoizedState)||(_e=!0),t.memoizedState=r,t.baseState=a,t.baseQueue=f,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do i=o.lane,ge.lanes|=i,cn|=i,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function la(e){var t=nt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,i=t.memoizedState;if(o!==null){n.pending=null;var a=o=o.next;do i=e(i,a.action),a=a.next;while(a!==o);st(i,t.memoizedState)||(_e=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Vs(){}function Hs(e,t){var n=ge,r=nt(),o=t(),i=!st(r.memoizedState,o);if(i&&(r.memoizedState=o,_e=!0),r=r.queue,sa(Qs.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||be!==null&&be.memoizedState.tag&1){if(n.flags|=2048,Cr(9,Ks.bind(null,n,r,o,t),void 0,null),Te===null)throw Error(s(349));(un&30)!==0||Ws(n,t,o)}return o}function Ws(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ge.updateQueue,t===null?(t={lastEffect:null,stores:null},ge.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ks(e,t,n,r){t.value=n,t.getSnapshot=r,$s(t)&&Xs(e)}function Qs(e,t,n){return n(function(){$s(t)&&Xs(e)})}function $s(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!st(e,n)}catch{return!0}}function Xs(e){var t=bt(e,1);t!==null&&pt(t,e,1,-1)}function qs(e){var t=wt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:kr,lastRenderedState:e},t.queue=e,e=e.dispatch=kf.bind(null,ge,e),[t.memoizedState,e]}function Cr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ge.updateQueue,t===null?(t={lastEffect:null,stores:null},ge.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Zs(){return nt().memoizedState}function xo(e,t,n,r){var o=wt();ge.flags|=e,o.memoizedState=Cr(1|t,n,void 0,r===void 0?null:r)}function ko(e,t,n,r){var o=nt();r=r===void 0?null:r;var i=void 0;if(Ce!==null){var a=Ce.memoizedState;if(i=a.destroy,r!==null&&ra(r,a.deps)){o.memoizedState=Cr(t,n,i,r);return}}ge.flags|=e,o.memoizedState=Cr(1|t,n,i,r)}function Js(e,t){return xo(8390656,8,e,t)}function sa(e,t){return ko(2048,8,e,t)}function Ys(e,t){return ko(4,2,e,t)}function eu(e,t){return ko(4,4,e,t)}function tu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function nu(e,t,n){return n=n!=null?n.concat([e]):null,ko(4,4,tu.bind(null,t,e),n)}function ua(){}function ru(e,t){var n=nt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ra(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ou(e,t){var n=nt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ra(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function iu(e,t,n){return(un&21)===0?(e.baseState&&(e.baseState=!1,_e=!0),e.memoizedState=n):(st(n,t)||(n=zl(),ge.lanes|=n,cn|=n,e.baseState=!0),t)}function Sf(e,t){var n=oe;oe=n!==0&&4>n?n:4,e(!0);var r=na.transition;na.transition={};try{e(!1),t()}finally{oe=n,na.transition=r}}function au(){return nt().memoizedState}function xf(e,t,n){var r=Qt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},lu(e))su(t,n);else if(n=Bs(e,t,n,r),n!==null){var o=Le();pt(n,e,r,o),uu(n,t,r)}}function kf(e,t,n){var r=Qt(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(lu(e))su(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var a=t.lastRenderedState,d=i(a,n);if(o.hasEagerState=!0,o.eagerState=d,st(d,a)){var f=t.interleaved;f===null?(o.next=o,qi(t)):(o.next=f.next,f.next=o),t.interleaved=o;return}}catch{}n=Bs(e,t,o,r),n!==null&&(o=Le(),pt(n,e,r,o),uu(n,t,r))}}function lu(e){var t=e.alternate;return e===ge||t!==null&&t===ge}function su(e,t){Sr=So=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function uu(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,di(e,n)}}var Co={readContext:tt,useCallback:Fe,useContext:Fe,useEffect:Fe,useImperativeHandle:Fe,useInsertionEffect:Fe,useLayoutEffect:Fe,useMemo:Fe,useReducer:Fe,useRef:Fe,useState:Fe,useDebugValue:Fe,useDeferredValue:Fe,useTransition:Fe,useMutableSource:Fe,useSyncExternalStore:Fe,useId:Fe,unstable_isNewReconciler:!1},Cf={readContext:tt,useCallback:function(e,t){return wt().memoizedState=[e,t===void 0?null:t],e},useContext:tt,useEffect:Js,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,xo(4194308,4,tu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return xo(4194308,4,e,t)},useInsertionEffect:function(e,t){return xo(4,2,e,t)},useMemo:function(e,t){var n=wt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=wt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=xf.bind(null,ge,e),[r.memoizedState,e]},useRef:function(e){var t=wt();return e={current:e},t.memoizedState=e},useState:qs,useDebugValue:ua,useDeferredValue:function(e){return wt().memoizedState=e},useTransition:function(){var e=qs(!1),t=e[0];return e=Sf.bind(null,e[1]),wt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ge,o=wt();if(he){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),Te===null)throw Error(s(349));(un&30)!==0||Ws(r,t,n)}o.memoizedState=n;var i={value:n,getSnapshot:t};return o.queue=i,Js(Qs.bind(null,r,i,e),[e]),r.flags|=2048,Cr(9,Ks.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=wt(),t=Te.identifierPrefix;if(he){var n=At,r=Pt;n=(r&~(1<<32-lt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=xr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=wf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Pf={readContext:tt,useCallback:ru,useContext:tt,useEffect:sa,useImperativeHandle:nu,useInsertionEffect:Ys,useLayoutEffect:eu,useMemo:ou,useReducer:aa,useRef:Zs,useState:function(){return aa(kr)},useDebugValue:ua,useDeferredValue:function(e){var t=nt();return iu(t,Ce.memoizedState,e)},useTransition:function(){var e=aa(kr)[0],t=nt().memoizedState;return[e,t]},useMutableSource:Vs,useSyncExternalStore:Hs,useId:au,unstable_isNewReconciler:!1},Af={readContext:tt,useCallback:ru,useContext:tt,useEffect:sa,useImperativeHandle:nu,useInsertionEffect:Ys,useLayoutEffect:eu,useMemo:ou,useReducer:la,useRef:Zs,useState:function(){return la(kr)},useDebugValue:ua,useDeferredValue:function(e){var t=nt();return Ce===null?t.memoizedState=e:iu(t,Ce.memoizedState,e)},useTransition:function(){var e=la(kr)[0],t=nt().memoizedState;return[e,t]},useMutableSource:Vs,useSyncExternalStore:Hs,useId:au,unstable_isNewReconciler:!1};function ct(e,t){if(e&&e.defaultProps){t=L({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ca(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:L({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Po={isMounted:function(e){return(e=e._reactInternals)?tn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Le(),o=Qt(e),i=Tt(r,o);i.payload=t,n!=null&&(i.callback=n),t=Vt(e,i,o),t!==null&&(pt(t,e,o,r),go(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Le(),o=Qt(e),i=Tt(r,o);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Vt(e,i,o),t!==null&&(pt(t,e,o,r),go(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Le(),r=Qt(e),o=Tt(n,r);o.tag=2,t!=null&&(o.callback=t),t=Vt(e,o,r),t!==null&&(pt(t,e,r,n),go(t,e,r))}};function cu(e,t,n,r,o,i,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,a):t.prototype&&t.prototype.isPureReactComponent?!ur(n,r)||!ur(o,i):!0}function du(e,t,n){var r=!1,o=Gt,i=t.contextType;return typeof i=="object"&&i!==null?i=tt(i):(o=Oe(t)?rn:Ne.current,r=t.contextTypes,i=(r=r!=null)?Mn(e,o):Gt),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Po,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function fu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Po.enqueueReplaceState(t,t.state,null)}function da(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Zi(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=tt(i):(i=Oe(t)?rn:Ne.current,o.context=Mn(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(ca(e,t,i,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Po.enqueueReplaceState(o,o.state,null),yo(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Ln(e,t){try{var n="",r=t;do n+=J(r),r=r.return;while(r);var o=n}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function fa(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function pa(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var bf=typeof WeakMap=="function"?WeakMap:Map;function pu(e,t,n){n=Tt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){No||(No=!0,Ea=r),pa(e,t)},n}function hu(e,t,n){n=Tt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){pa(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){pa(e,t),typeof r!="function"&&(Wt===null?Wt=new Set([this]):Wt.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function mu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new bf;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Gf.bind(null,e,t,n),t.then(e,e))}function gu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function yu(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Tt(-1,1),t.tag=2,Vt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Tf=le.ReactCurrentOwner,_e=!1;function Re(e,t,n,r){t.child=e===null?Ls(t,null,n,r):jn(t,e.child,n,r)}function vu(e,t,n,r,o){n=n.render;var i=t.ref;return zn(t,o),r=oa(e,t,n,r,i,o),n=ia(),e!==null&&!_e?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Et(e,t,o)):(he&&n&&Oi(t),t.flags|=1,Re(e,t,r,o),t.child)}function wu(e,t,n,r,o){if(e===null){var i=n.type;return typeof i=="function"&&!za(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,Su(e,t,i,r,o)):(e=Lo(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&o)===0){var a=i.memoizedProps;if(n=n.compare,n=n!==null?n:ur,n(a,r)&&e.ref===t.ref)return Et(e,t,o)}return t.flags|=1,e=Xt(i,r),e.ref=t.ref,e.return=t,t.child=e}function Su(e,t,n,r,o){if(e!==null){var i=e.memoizedProps;if(ur(i,r)&&e.ref===t.ref)if(_e=!1,t.pendingProps=r=i,(e.lanes&o)!==0)(e.flags&131072)!==0&&(_e=!0);else return t.lanes=e.lanes,Et(e,t,o)}return ha(e,t,n,r,o)}function xu(e,t,n){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ue(Un,Ze),Ze|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ue(Un,Ze),Ze|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,ue(Un,Ze),Ze|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,ue(Un,Ze),Ze|=r;return Re(e,t,o,n),t.child}function ku(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ha(e,t,n,r,o){var i=Oe(n)?rn:Ne.current;return i=Mn(t,i),zn(t,o),n=oa(e,t,n,r,i,o),r=ia(),e!==null&&!_e?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Et(e,t,o)):(he&&r&&Oi(t),t.flags|=1,Re(e,t,n,o),t.child)}function Cu(e,t,n,r,o){if(Oe(n)){var i=!0;lo(t)}else i=!1;if(zn(t,o),t.stateNode===null)bo(e,t),du(t,n,r),da(t,n,r,o),r=!0;else if(e===null){var a=t.stateNode,d=t.memoizedProps;a.props=d;var f=a.context,w=n.contextType;typeof w=="object"&&w!==null?w=tt(w):(w=Oe(n)?rn:Ne.current,w=Mn(t,w));var b=n.getDerivedStateFromProps,T=typeof b=="function"||typeof a.getSnapshotBeforeUpdate=="function";T||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(d!==r||f!==w)&&fu(t,a,r,w),_t=!1;var P=t.memoizedState;a.state=P,yo(t,r,a,o),f=t.memoizedState,d!==r||P!==f||Ge.current||_t?(typeof b=="function"&&(ca(t,n,b,r),f=t.memoizedState),(d=_t||cu(t,n,d,r,P,f,w))?(T||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=f),a.props=r,a.state=f,a.context=w,r=d):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Us(e,t),d=t.memoizedProps,w=t.type===t.elementType?d:ct(t.type,d),a.props=w,T=t.pendingProps,P=a.context,f=n.contextType,typeof f=="object"&&f!==null?f=tt(f):(f=Oe(n)?rn:Ne.current,f=Mn(t,f));var D=n.getDerivedStateFromProps;(b=typeof D=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(d!==T||P!==f)&&fu(t,a,r,f),_t=!1,P=t.memoizedState,a.state=P,yo(t,r,a,o);var B=t.memoizedState;d!==T||P!==B||Ge.current||_t?(typeof D=="function"&&(ca(t,n,D,r),B=t.memoizedState),(w=_t||cu(t,n,w,r,P,B,f)||!1)?(b||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,B,f),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,B,f)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||d===e.memoizedProps&&P===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&P===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=B),a.props=r,a.state=B,a.context=f,r=w):(typeof a.componentDidUpdate!="function"||d===e.memoizedProps&&P===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&P===e.memoizedState||(t.flags|=1024),r=!1)}return ma(e,t,n,r,i,o)}function ma(e,t,n,r,o,i){ku(e,t);var a=(t.flags&128)!==0;if(!r&&!a)return o&&Es(t,n,!1),Et(e,t,i);r=t.stateNode,Tf.current=t;var d=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&a?(t.child=jn(t,e.child,null,i),t.child=jn(t,null,d,i)):Re(e,t,d,i),t.memoizedState=r.state,o&&Es(t,n,!0),t.child}function Pu(e){var t=e.stateNode;t.pendingContext?bs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&bs(e,t.context,!1),Ji(e,t.containerInfo)}function Au(e,t,n,r,o){return Fn(),Wi(o),t.flags|=256,Re(e,t,n,r),t.child}var ga={dehydrated:null,treeContext:null,retryLane:0};function ya(e){return{baseLanes:e,cachePool:null,transitions:null}}function bu(e,t,n){var r=t.pendingProps,o=me.current,i=!1,a=(t.flags&128)!==0,d;if((d=a)||(d=e!==null&&e.memoizedState===null?!1:(o&2)!==0),d?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),ue(me,o&1),e===null)return Hi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(a=r.children,e=r.fallback,i?(r=t.mode,i=t.child,a={mode:"hidden",children:a},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=a):i=Bo(a,r,0,null),e=hn(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=ya(n),t.memoizedState=ga,e):va(t,a));if(o=e.memoizedState,o!==null&&(d=o.dehydrated,d!==null))return Ef(e,t,a,r,d,o,n);if(i){i=r.fallback,a=t.mode,o=e.child,d=o.sibling;var f={mode:"hidden",children:r.children};return(a&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=f,t.deletions=null):(r=Xt(o,f),r.subtreeFlags=o.subtreeFlags&14680064),d!==null?i=Xt(d,i):(i=hn(i,a,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,a=e.child.memoizedState,a=a===null?ya(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},i.memoizedState=a,i.childLanes=e.childLanes&~n,t.memoizedState=ga,r}return i=e.child,e=i.sibling,r=Xt(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function va(e,t){return t=Bo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ao(e,t,n,r){return r!==null&&Wi(r),jn(t,e.child,null,n),e=va(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ef(e,t,n,r,o,i,a){if(n)return t.flags&256?(t.flags&=-257,r=fa(Error(s(422))),Ao(e,t,a,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=Bo({mode:"visible",children:r.children},o,0,null),i=hn(i,o,a,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&jn(t,e.child,null,a),t.child.memoizedState=ya(a),t.memoizedState=ga,i);if((t.mode&1)===0)return Ao(e,t,a,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var d=r.dgst;return r=d,i=Error(s(419)),r=fa(i,r,void 0),Ao(e,t,a,r)}if(d=(a&e.childLanes)!==0,_e||d){if(r=Te,r!==null){switch(a&-a){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|a))!==0?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,bt(e,o),pt(r,e,o,-1))}return Da(),r=fa(Error(s(421))),Ao(e,t,a,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Of.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,qe=Bt(o.nextSibling),Xe=t,he=!0,ut=null,e!==null&&(Ye[et++]=Pt,Ye[et++]=At,Ye[et++]=on,Pt=e.id,At=e.overflow,on=t),t=va(t,r.children),t.flags|=4096,t)}function Tu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Xi(e.return,t,n)}function wa(e,t,n,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=o)}function Eu(e,t,n){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(Re(e,t,r.children,n),r=me.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tu(e,n,t);else if(e.tag===19)Tu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ue(me,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&vo(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),wa(t,!1,o,n,i);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&vo(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}wa(t,!0,n,null,i);break;case"together":wa(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function bo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Et(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),cn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Xt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Xt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mf(e,t,n){switch(t.tag){case 3:Pu(t),Fn();break;case 5:_s(t);break;case 1:Oe(t.type)&&lo(t);break;case 4:Ji(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;ue(ho,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ue(me,me.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?bu(e,t,n):(ue(me,me.current&1),e=Et(e,t,n),e!==null?e.sibling:null);ue(me,me.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Eu(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),ue(me,me.current),r)break;return null;case 22:case 23:return t.lanes=0,xu(e,t,n)}return Et(e,t,n)}var Mu,Sa,Iu,Nu;Mu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Sa=function(){},Iu=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,sn(vt.current);var i=null;switch(n){case"input":o=Xo(e,o),r=Xo(e,r),i=[];break;case"select":o=L({},o,{value:void 0}),r=L({},r,{value:void 0}),i=[];break;case"textarea":o=Jo(e,o),r=Jo(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=oo)}ei(n,r);var a;n=null;for(w in o)if(!r.hasOwnProperty(w)&&o.hasOwnProperty(w)&&o[w]!=null)if(w==="style"){var d=o[w];for(a in d)d.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else w!=="dangerouslySetInnerHTML"&&w!=="children"&&w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&w!=="autoFocus"&&(g.hasOwnProperty(w)?i||(i=[]):(i=i||[]).push(w,null));for(w in r){var f=r[w];if(d=o?.[w],r.hasOwnProperty(w)&&f!==d&&(f!=null||d!=null))if(w==="style")if(d){for(a in d)!d.hasOwnProperty(a)||f&&f.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in f)f.hasOwnProperty(a)&&d[a]!==f[a]&&(n||(n={}),n[a]=f[a])}else n||(i||(i=[]),i.push(w,n)),n=f;else w==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,d=d?d.__html:void 0,f!=null&&d!==f&&(i=i||[]).push(w,f)):w==="children"?typeof f!="string"&&typeof f!="number"||(i=i||[]).push(w,""+f):w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&(g.hasOwnProperty(w)?(f!=null&&w==="onScroll"&&ce("scroll",e),i||d===f||(i=[])):(i=i||[]).push(w,f))}n&&(i=i||[]).push("style",n);var w=i;(t.updateQueue=w)&&(t.flags|=4)}},Nu=function(e,t,n,r){n!==r&&(t.flags|=4)};function Pr(e,t){if(!he)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function je(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function If(e,t,n){var r=t.pendingProps;switch(_i(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(t),null;case 1:return Oe(t.type)&&ao(),je(t),null;case 3:return r=t.stateNode,Rn(),de(Ge),de(Ne),ta(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(fo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ut!==null&&(Na(ut),ut=null))),Sa(e,t),je(t),null;case 5:Yi(t);var o=sn(wr.current);if(n=t.type,e!==null&&t.stateNode!=null)Iu(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(s(166));return je(t),null}if(e=sn(vt.current),fo(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[yt]=t,r[hr]=i,e=(t.mode&1)!==0,n){case"dialog":ce("cancel",r),ce("close",r);break;case"iframe":case"object":case"embed":ce("load",r);break;case"video":case"audio":for(o=0;o<dr.length;o++)ce(dr[o],r);break;case"source":ce("error",r);break;case"img":case"image":case"link":ce("error",r),ce("load",r);break;case"details":ce("toggle",r);break;case"input":dl(r,i),ce("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},ce("invalid",r);break;case"textarea":hl(r,i),ce("invalid",r)}ei(n,i),o=null;for(var a in i)if(i.hasOwnProperty(a)){var d=i[a];a==="children"?typeof d=="string"?r.textContent!==d&&(i.suppressHydrationWarning!==!0&&ro(r.textContent,d,e),o=["children",d]):typeof d=="number"&&r.textContent!==""+d&&(i.suppressHydrationWarning!==!0&&ro(r.textContent,d,e),o=["children",""+d]):g.hasOwnProperty(a)&&d!=null&&a==="onScroll"&&ce("scroll",r)}switch(n){case"input":Dr(r),pl(r,i,!0);break;case"textarea":Dr(r),gl(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=oo)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{a=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=yl(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(n,{is:r.is}):(e=a.createElement(n),n==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,n),e[yt]=t,e[hr]=r,Mu(e,t,!1,!1),t.stateNode=e;e:{switch(a=ti(n,r),n){case"dialog":ce("cancel",e),ce("close",e),o=r;break;case"iframe":case"object":case"embed":ce("load",e),o=r;break;case"video":case"audio":for(o=0;o<dr.length;o++)ce(dr[o],e);o=r;break;case"source":ce("error",e),o=r;break;case"img":case"image":case"link":ce("error",e),ce("load",e),o=r;break;case"details":ce("toggle",e),o=r;break;case"input":dl(e,r),o=Xo(e,r),ce("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=L({},r,{value:void 0}),ce("invalid",e);break;case"textarea":hl(e,r),o=Jo(e,r),ce("invalid",e);break;default:o=r}ei(n,o),d=o;for(i in d)if(d.hasOwnProperty(i)){var f=d[i];i==="style"?Sl(e,f):i==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,f!=null&&vl(e,f)):i==="children"?typeof f=="string"?(n!=="textarea"||f!=="")&&Kn(e,f):typeof f=="number"&&Kn(e,""+f):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(g.hasOwnProperty(i)?f!=null&&i==="onScroll"&&ce("scroll",e):f!=null&&ne(e,i,f,a))}switch(n){case"input":Dr(e),pl(e,r,!1);break;case"textarea":Dr(e),gl(e);break;case"option":r.value!=null&&e.setAttribute("value",""+re(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?yn(e,!!r.multiple,i,!1):r.defaultValue!=null&&yn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=oo)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return je(t),null;case 6:if(e&&t.stateNode!=null)Nu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(s(166));if(n=sn(wr.current),sn(vt.current),fo(t)){if(r=t.stateNode,n=t.memoizedProps,r[yt]=t,(i=r.nodeValue!==n)&&(e=Xe,e!==null))switch(e.tag){case 3:ro(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ro(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[yt]=t,t.stateNode=r}return je(t),null;case 13:if(de(me),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(he&&qe!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Ds(),Fn(),t.flags|=98560,i=!1;else if(i=fo(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[yt]=t}else Fn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;je(t),i=!1}else ut!==null&&(Na(ut),ut=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(me.current&1)!==0?Pe===0&&(Pe=3):Da())),t.updateQueue!==null&&(t.flags|=4),je(t),null);case 4:return Rn(),Sa(e,t),e===null&&fr(t.stateNode.containerInfo),je(t),null;case 10:return $i(t.type._context),je(t),null;case 17:return Oe(t.type)&&ao(),je(t),null;case 19:if(de(me),i=t.memoizedState,i===null)return je(t),null;if(r=(t.flags&128)!==0,a=i.rendering,a===null)if(r)Pr(i,!1);else{if(Pe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=vo(e),a!==null){for(t.flags|=128,Pr(i,!1),r=a.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,a=i.alternate,a===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=a.childLanes,i.lanes=a.lanes,i.child=a.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=a.memoizedProps,i.memoizedState=a.memoizedState,i.updateQueue=a.updateQueue,i.type=a.type,e=a.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ue(me,me.current&1|2),t.child}e=e.sibling}i.tail!==null&&we()>Gn&&(t.flags|=128,r=!0,Pr(i,!1),t.lanes=4194304)}else{if(!r)if(e=vo(a),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Pr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!he)return je(t),null}else 2*we()-i.renderingStartTime>Gn&&n!==1073741824&&(t.flags|=128,r=!0,Pr(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(n=i.last,n!==null?n.sibling=a:t.child=a,i.last=a)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=we(),t.sibling=null,n=me.current,ue(me,r?n&1|2:n&1),t):(je(t),null);case 22:case 23:return ja(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Ze&1073741824)!==0&&(je(t),t.subtreeFlags&6&&(t.flags|=8192)):je(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function Nf(e,t){switch(_i(t),t.tag){case 1:return Oe(t.type)&&ao(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Rn(),de(Ge),de(Ne),ta(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Yi(t),null;case 13:if(de(me),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Fn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return de(me),null;case 4:return Rn(),null;case 10:return $i(t.type._context),null;case 22:case 23:return ja(),null;case 24:return null;default:return null}}var To=!1,De=!1,Ff=typeof WeakSet=="function"?WeakSet:Set,R=null;function Bn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ve(e,t,r)}else n.current=null}function xa(e,t,n){try{n()}catch(r){ve(e,t,r)}}var Fu=!1;function jf(e,t){if(ji=Kr,e=cs(),Ai(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var a=0,d=-1,f=-1,w=0,b=0,T=e,P=null;t:for(;;){for(var D;T!==n||o!==0&&T.nodeType!==3||(d=a+o),T!==i||r!==0&&T.nodeType!==3||(f=a+r),T.nodeType===3&&(a+=T.nodeValue.length),(D=T.firstChild)!==null;)P=T,T=D;for(;;){if(T===e)break t;if(P===n&&++w===o&&(d=a),P===i&&++b===r&&(f=a),(D=T.nextSibling)!==null)break;T=P,P=T.parentNode}T=D}n=d===-1||f===-1?null:{start:d,end:f}}else n=null}n=n||{start:0,end:0}}else n=null;for(Di={focusedElem:e,selectionRange:n},Kr=!1,R=t;R!==null;)if(t=R,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,R=e;else for(;R!==null;){t=R;try{var B=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(B!==null){var U=B.memoizedProps,Se=B.memoizedState,y=t.stateNode,h=y.getSnapshotBeforeUpdate(t.elementType===t.type?U:ct(t.type,U),Se);y.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var v=t.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(E){ve(t,t.return,E)}if(e=t.sibling,e!==null){e.return=t.return,R=e;break}R=t.return}return B=Fu,Fu=!1,B}function Ar(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&xa(t,n,i)}o=o.next}while(o!==r)}}function Eo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ka(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function ju(e){var t=e.alternate;t!==null&&(e.alternate=null,ju(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[yt],delete t[hr],delete t[Bi],delete t[mf],delete t[gf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Du(e){return e.tag===5||e.tag===3||e.tag===4}function zu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Du(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ca(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=oo));else if(r!==4&&(e=e.child,e!==null))for(Ca(e,t,n),e=e.sibling;e!==null;)Ca(e,t,n),e=e.sibling}function Pa(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Pa(e,t,n),e=e.sibling;e!==null;)Pa(e,t,n),e=e.sibling}var Me=null,dt=!1;function Ht(e,t,n){for(n=n.child;n!==null;)Ru(e,t,n),n=n.sibling}function Ru(e,t,n){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(Gr,n)}catch{}switch(n.tag){case 5:De||Bn(n,t);case 6:var r=Me,o=dt;Me=null,Ht(e,t,n),Me=r,dt=o,Me!==null&&(dt?(e=Me,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Me.removeChild(n.stateNode));break;case 18:Me!==null&&(dt?(e=Me,n=n.stateNode,e.nodeType===8?Li(e.parentNode,n):e.nodeType===1&&Li(e,n),rr(e)):Li(Me,n.stateNode));break;case 4:r=Me,o=dt,Me=n.stateNode.containerInfo,dt=!0,Ht(e,t,n),Me=r,dt=o;break;case 0:case 11:case 14:case 15:if(!De&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,a=i.destroy;i=i.tag,a!==void 0&&((i&2)!==0||(i&4)!==0)&&xa(n,t,a),o=o.next}while(o!==r)}Ht(e,t,n);break;case 1:if(!De&&(Bn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(d){ve(n,t,d)}Ht(e,t,n);break;case 21:Ht(e,t,n);break;case 22:n.mode&1?(De=(r=De)||n.memoizedState!==null,Ht(e,t,n),De=r):Ht(e,t,n);break;default:Ht(e,t,n)}}function Lu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Ff),t.forEach(function(r){var o=_f.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function ft(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var i=e,a=t,d=a;e:for(;d!==null;){switch(d.tag){case 5:Me=d.stateNode,dt=!1;break e;case 3:Me=d.stateNode.containerInfo,dt=!0;break e;case 4:Me=d.stateNode.containerInfo,dt=!0;break e}d=d.return}if(Me===null)throw Error(s(160));Ru(i,a,o),Me=null,dt=!1;var f=o.alternate;f!==null&&(f.return=null),o.return=null}catch(w){ve(o,t,w)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Bu(t,e),t=t.sibling}function Bu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ft(t,e),St(e),r&4){try{Ar(3,e,e.return),Eo(3,e)}catch(U){ve(e,e.return,U)}try{Ar(5,e,e.return)}catch(U){ve(e,e.return,U)}}break;case 1:ft(t,e),St(e),r&512&&n!==null&&Bn(n,n.return);break;case 5:if(ft(t,e),St(e),r&512&&n!==null&&Bn(n,n.return),e.flags&32){var o=e.stateNode;try{Kn(o,"")}catch(U){ve(e,e.return,U)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,a=n!==null?n.memoizedProps:i,d=e.type,f=e.updateQueue;if(e.updateQueue=null,f!==null)try{d==="input"&&i.type==="radio"&&i.name!=null&&fl(o,i),ti(d,a);var w=ti(d,i);for(a=0;a<f.length;a+=2){var b=f[a],T=f[a+1];b==="style"?Sl(o,T):b==="dangerouslySetInnerHTML"?vl(o,T):b==="children"?Kn(o,T):ne(o,b,T,w)}switch(d){case"input":qo(o,i);break;case"textarea":ml(o,i);break;case"select":var P=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var D=i.value;D!=null?yn(o,!!i.multiple,D,!1):P!==!!i.multiple&&(i.defaultValue!=null?yn(o,!!i.multiple,i.defaultValue,!0):yn(o,!!i.multiple,i.multiple?[]:"",!1))}o[hr]=i}catch(U){ve(e,e.return,U)}}break;case 6:if(ft(t,e),St(e),r&4){if(e.stateNode===null)throw Error(s(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(U){ve(e,e.return,U)}}break;case 3:if(ft(t,e),St(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{rr(t.containerInfo)}catch(U){ve(e,e.return,U)}break;case 4:ft(t,e),St(e);break;case 13:ft(t,e),St(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(Ta=we())),r&4&&Lu(e);break;case 22:if(b=n!==null&&n.memoizedState!==null,e.mode&1?(De=(w=De)||b,ft(t,e),De=w):ft(t,e),St(e),r&8192){if(w=e.memoizedState!==null,(e.stateNode.isHidden=w)&&!b&&(e.mode&1)!==0)for(R=e,b=e.child;b!==null;){for(T=R=b;R!==null;){switch(P=R,D=P.child,P.tag){case 0:case 11:case 14:case 15:Ar(4,P,P.return);break;case 1:Bn(P,P.return);var B=P.stateNode;if(typeof B.componentWillUnmount=="function"){r=P,n=P.return;try{t=r,B.props=t.memoizedProps,B.state=t.memoizedState,B.componentWillUnmount()}catch(U){ve(r,n,U)}}break;case 5:Bn(P,P.return);break;case 22:if(P.memoizedState!==null){Ou(T);continue}}D!==null?(D.return=P,R=D):Ou(T)}b=b.sibling}e:for(b=null,T=e;;){if(T.tag===5){if(b===null){b=T;try{o=T.stateNode,w?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(d=T.stateNode,f=T.memoizedProps.style,a=f!=null&&f.hasOwnProperty("display")?f.display:null,d.style.display=wl("display",a))}catch(U){ve(e,e.return,U)}}}else if(T.tag===6){if(b===null)try{T.stateNode.nodeValue=w?"":T.memoizedProps}catch(U){ve(e,e.return,U)}}else if((T.tag!==22&&T.tag!==23||T.memoizedState===null||T===e)&&T.child!==null){T.child.return=T,T=T.child;continue}if(T===e)break e;for(;T.sibling===null;){if(T.return===null||T.return===e)break e;b===T&&(b=null),T=T.return}b===T&&(b=null),T.sibling.return=T.return,T=T.sibling}}break;case 19:ft(t,e),St(e),r&4&&Lu(e);break;case 21:break;default:ft(t,e),St(e)}}function St(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Du(n)){var r=n;break e}n=n.return}throw Error(s(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Kn(o,""),r.flags&=-33);var i=zu(e);Pa(e,i,o);break;case 3:case 4:var a=r.stateNode.containerInfo,d=zu(e);Ca(e,d,a);break;default:throw Error(s(161))}}catch(f){ve(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Df(e,t,n){R=e,Uu(e)}function Uu(e,t,n){for(var r=(e.mode&1)!==0;R!==null;){var o=R,i=o.child;if(o.tag===22&&r){var a=o.memoizedState!==null||To;if(!a){var d=o.alternate,f=d!==null&&d.memoizedState!==null||De;d=To;var w=De;if(To=a,(De=f)&&!w)for(R=o;R!==null;)a=R,f=a.child,a.tag===22&&a.memoizedState!==null?_u(o):f!==null?(f.return=a,R=f):_u(o);for(;i!==null;)R=i,Uu(i),i=i.sibling;R=o,To=d,De=w}Gu(e)}else(o.subtreeFlags&8772)!==0&&i!==null?(i.return=o,R=i):Gu(e)}}function Gu(e){for(;R!==null;){var t=R;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:De||Eo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!De)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:ct(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Os(t,i,r);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Os(t,a,n)}break;case 5:var d=t.stateNode;if(n===null&&t.flags&4){n=d;var f=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":f.autoFocus&&n.focus();break;case"img":f.src&&(n.src=f.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var w=t.alternate;if(w!==null){var b=w.memoizedState;if(b!==null){var T=b.dehydrated;T!==null&&rr(T)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}De||t.flags&512&&ka(t)}catch(P){ve(t,t.return,P)}}if(t===e){R=null;break}if(n=t.sibling,n!==null){n.return=t.return,R=n;break}R=t.return}}function Ou(e){for(;R!==null;){var t=R;if(t===e){R=null;break}var n=t.sibling;if(n!==null){n.return=t.return,R=n;break}R=t.return}}function _u(e){for(;R!==null;){var t=R;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Eo(4,t)}catch(f){ve(t,n,f)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(f){ve(t,o,f)}}var i=t.return;try{ka(t)}catch(f){ve(t,i,f)}break;case 5:var a=t.return;try{ka(t)}catch(f){ve(t,a,f)}}}catch(f){ve(t,t.return,f)}if(t===e){R=null;break}var d=t.sibling;if(d!==null){d.return=t.return,R=d;break}R=t.return}}var zf=Math.ceil,Mo=le.ReactCurrentDispatcher,Aa=le.ReactCurrentOwner,rt=le.ReactCurrentBatchConfig,Z=0,Te=null,ke=null,Ie=0,Ze=0,Un=Ut(0),Pe=0,br=null,cn=0,Io=0,ba=0,Tr=null,Ve=null,Ta=0,Gn=1/0,Mt=null,No=!1,Ea=null,Wt=null,Fo=!1,Kt=null,jo=0,Er=0,Ma=null,Do=-1,zo=0;function Le(){return(Z&6)!==0?we():Do!==-1?Do:Do=we()}function Qt(e){return(e.mode&1)===0?1:(Z&2)!==0&&Ie!==0?Ie&-Ie:vf.transition!==null?(zo===0&&(zo=zl()),zo):(e=oe,e!==0||(e=window.event,e=e===void 0?16:Hl(e.type)),e)}function pt(e,t,n,r){if(50<Er)throw Er=0,Ma=null,Error(s(185));Jn(e,n,r),((Z&2)===0||e!==Te)&&(e===Te&&((Z&2)===0&&(Io|=n),Pe===4&&$t(e,Ie)),He(e,r),n===1&&Z===0&&(t.mode&1)===0&&(Gn=we()+500,so&&Ot()))}function He(e,t){var n=e.callbackNode;yd(e,t);var r=Vr(e,e===Te?Ie:0);if(r===0)n!==null&&Fl(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Fl(n),t===1)e.tag===0?yf(Hu.bind(null,e)):Ms(Hu.bind(null,e)),pf(function(){(Z&6)===0&&Ot()}),n=null;else{switch(Rl(r)){case 1:n=si;break;case 4:n=jl;break;case 16:n=Ur;break;case 536870912:n=Dl;break;default:n=Ur}n=Ju(n,Vu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Vu(e,t){if(Do=-1,zo=0,(Z&6)!==0)throw Error(s(327));var n=e.callbackNode;if(On()&&e.callbackNode!==n)return null;var r=Vr(e,e===Te?Ie:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Ro(e,r);else{t=r;var o=Z;Z|=2;var i=Ku();(Te!==e||Ie!==t)&&(Mt=null,Gn=we()+500,fn(e,t));do try{Bf();break}catch(d){Wu(e,d)}while(!0);Qi(),Mo.current=i,Z=o,ke!==null?t=0:(Te=null,Ie=0,t=Pe)}if(t!==0){if(t===2&&(o=ui(e),o!==0&&(r=o,t=Ia(e,o))),t===1)throw n=br,fn(e,0),$t(e,r),He(e,we()),n;if(t===6)$t(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Rf(o)&&(t=Ro(e,r),t===2&&(i=ui(e),i!==0&&(r=i,t=Ia(e,i))),t===1))throw n=br,fn(e,0),$t(e,r),He(e,we()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(s(345));case 2:pn(e,Ve,Mt);break;case 3:if($t(e,r),(r&130023424)===r&&(t=Ta+500-we(),10<t)){if(Vr(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Le(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Ri(pn.bind(null,e,Ve,Mt),t);break}pn(e,Ve,Mt);break;case 4:if($t(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var a=31-lt(r);i=1<<a,a=t[a],a>o&&(o=a),r&=~i}if(r=o,r=we()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*zf(r/1960))-r,10<r){e.timeoutHandle=Ri(pn.bind(null,e,Ve,Mt),r);break}pn(e,Ve,Mt);break;case 5:pn(e,Ve,Mt);break;default:throw Error(s(329))}}}return He(e,we()),e.callbackNode===n?Vu.bind(null,e):null}function Ia(e,t){var n=Tr;return e.current.memoizedState.isDehydrated&&(fn(e,t).flags|=256),e=Ro(e,t),e!==2&&(t=Ve,Ve=n,t!==null&&Na(t)),e}function Na(e){Ve===null?Ve=e:Ve.push.apply(Ve,e)}function Rf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],i=o.getSnapshot;o=o.value;try{if(!st(i(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function $t(e,t){for(t&=~ba,t&=~Io,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-lt(t),r=1<<n;e[n]=-1,t&=~r}}function Hu(e){if((Z&6)!==0)throw Error(s(327));On();var t=Vr(e,0);if((t&1)===0)return He(e,we()),null;var n=Ro(e,t);if(e.tag!==0&&n===2){var r=ui(e);r!==0&&(t=r,n=Ia(e,r))}if(n===1)throw n=br,fn(e,0),$t(e,t),He(e,we()),n;if(n===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,pn(e,Ve,Mt),He(e,we()),null}function Fa(e,t){var n=Z;Z|=1;try{return e(t)}finally{Z=n,Z===0&&(Gn=we()+500,so&&Ot())}}function dn(e){Kt!==null&&Kt.tag===0&&(Z&6)===0&&On();var t=Z;Z|=1;var n=rt.transition,r=oe;try{if(rt.transition=null,oe=1,e)return e()}finally{oe=r,rt.transition=n,Z=t,(Z&6)===0&&Ot()}}function ja(){Ze=Un.current,de(Un)}function fn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,ff(n)),ke!==null)for(n=ke.return;n!==null;){var r=n;switch(_i(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ao();break;case 3:Rn(),de(Ge),de(Ne),ta();break;case 5:Yi(r);break;case 4:Rn();break;case 13:de(me);break;case 19:de(me);break;case 10:$i(r.type._context);break;case 22:case 23:ja()}n=n.return}if(Te=e,ke=e=Xt(e.current,null),Ie=Ze=t,Pe=0,br=null,ba=Io=cn=0,Ve=Tr=null,ln!==null){for(t=0;t<ln.length;t++)if(n=ln[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,i=n.pending;if(i!==null){var a=i.next;i.next=o,r.next=a}n.pending=r}ln=null}return e}function Wu(e,t){do{var n=ke;try{if(Qi(),wo.current=Co,So){for(var r=ge.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}So=!1}if(un=0,be=Ce=ge=null,Sr=!1,xr=0,Aa.current=null,n===null||n.return===null){Pe=1,br=t,ke=null;break}e:{var i=e,a=n.return,d=n,f=t;if(t=Ie,d.flags|=32768,f!==null&&typeof f=="object"&&typeof f.then=="function"){var w=f,b=d,T=b.tag;if((b.mode&1)===0&&(T===0||T===11||T===15)){var P=b.alternate;P?(b.updateQueue=P.updateQueue,b.memoizedState=P.memoizedState,b.lanes=P.lanes):(b.updateQueue=null,b.memoizedState=null)}var D=gu(a);if(D!==null){D.flags&=-257,yu(D,a,d,i,t),D.mode&1&&mu(i,w,t),t=D,f=w;var B=t.updateQueue;if(B===null){var U=new Set;U.add(f),t.updateQueue=U}else B.add(f);break e}else{if((t&1)===0){mu(i,w,t),Da();break e}f=Error(s(426))}}else if(he&&d.mode&1){var Se=gu(a);if(Se!==null){(Se.flags&65536)===0&&(Se.flags|=256),yu(Se,a,d,i,t),Wi(Ln(f,d));break e}}i=f=Ln(f,d),Pe!==4&&(Pe=2),Tr===null?Tr=[i]:Tr.push(i),i=a;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var y=pu(i,f,t);Gs(i,y);break e;case 1:d=f;var h=i.type,v=i.stateNode;if((i.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Wt===null||!Wt.has(v)))){i.flags|=65536,t&=-t,i.lanes|=t;var E=hu(i,d,t);Gs(i,E);break e}}i=i.return}while(i!==null)}$u(n)}catch(G){t=G,ke===n&&n!==null&&(ke=n=n.return);continue}break}while(!0)}function Ku(){var e=Mo.current;return Mo.current=Co,e===null?Co:e}function Da(){(Pe===0||Pe===3||Pe===2)&&(Pe=4),Te===null||(cn&268435455)===0&&(Io&268435455)===0||$t(Te,Ie)}function Ro(e,t){var n=Z;Z|=2;var r=Ku();(Te!==e||Ie!==t)&&(Mt=null,fn(e,t));do try{Lf();break}catch(o){Wu(e,o)}while(!0);if(Qi(),Z=n,Mo.current=r,ke!==null)throw Error(s(261));return Te=null,Ie=0,Pe}function Lf(){for(;ke!==null;)Qu(ke)}function Bf(){for(;ke!==null&&!sd();)Qu(ke)}function Qu(e){var t=Zu(e.alternate,e,Ze);e.memoizedProps=e.pendingProps,t===null?$u(e):ke=t,Aa.current=null}function $u(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=If(n,t,Ze),n!==null){ke=n;return}}else{if(n=Nf(n,t),n!==null){n.flags&=32767,ke=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Pe=6,ke=null;return}}if(t=t.sibling,t!==null){ke=t;return}ke=t=e}while(t!==null);Pe===0&&(Pe=5)}function pn(e,t,n){var r=oe,o=rt.transition;try{rt.transition=null,oe=1,Uf(e,t,n,r)}finally{rt.transition=o,oe=r}return null}function Uf(e,t,n,r){do On();while(Kt!==null);if((Z&6)!==0)throw Error(s(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(vd(e,i),e===Te&&(ke=Te=null,Ie=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Fo||(Fo=!0,Ju(Ur,function(){return On(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=rt.transition,rt.transition=null;var a=oe;oe=1;var d=Z;Z|=4,Aa.current=null,jf(e,n),Bu(n,e),of(Di),Kr=!!ji,Di=ji=null,e.current=n,Df(n),ud(),Z=d,oe=a,rt.transition=i}else e.current=n;if(Fo&&(Fo=!1,Kt=e,jo=o),i=e.pendingLanes,i===0&&(Wt=null),fd(n.stateNode),He(e,we()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(No)throw No=!1,e=Ea,Ea=null,e;return(jo&1)!==0&&e.tag!==0&&On(),i=e.pendingLanes,(i&1)!==0?e===Ma?Er++:(Er=0,Ma=e):Er=0,Ot(),null}function On(){if(Kt!==null){var e=Rl(jo),t=rt.transition,n=oe;try{if(rt.transition=null,oe=16>e?16:e,Kt===null)var r=!1;else{if(e=Kt,Kt=null,jo=0,(Z&6)!==0)throw Error(s(331));var o=Z;for(Z|=4,R=e.current;R!==null;){var i=R,a=i.child;if((R.flags&16)!==0){var d=i.deletions;if(d!==null){for(var f=0;f<d.length;f++){var w=d[f];for(R=w;R!==null;){var b=R;switch(b.tag){case 0:case 11:case 15:Ar(8,b,i)}var T=b.child;if(T!==null)T.return=b,R=T;else for(;R!==null;){b=R;var P=b.sibling,D=b.return;if(ju(b),b===w){R=null;break}if(P!==null){P.return=D,R=P;break}R=D}}}var B=i.alternate;if(B!==null){var U=B.child;if(U!==null){B.child=null;do{var Se=U.sibling;U.sibling=null,U=Se}while(U!==null)}}R=i}}if((i.subtreeFlags&2064)!==0&&a!==null)a.return=i,R=a;else e:for(;R!==null;){if(i=R,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Ar(9,i,i.return)}var y=i.sibling;if(y!==null){y.return=i.return,R=y;break e}R=i.return}}var h=e.current;for(R=h;R!==null;){a=R;var v=a.child;if((a.subtreeFlags&2064)!==0&&v!==null)v.return=a,R=v;else e:for(a=h;R!==null;){if(d=R,(d.flags&2048)!==0)try{switch(d.tag){case 0:case 11:case 15:Eo(9,d)}}catch(G){ve(d,d.return,G)}if(d===a){R=null;break e}var E=d.sibling;if(E!==null){E.return=d.return,R=E;break e}R=d.return}}if(Z=o,Ot(),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(Gr,e)}catch{}r=!0}return r}finally{oe=n,rt.transition=t}}return!1}function Xu(e,t,n){t=Ln(n,t),t=pu(e,t,1),e=Vt(e,t,1),t=Le(),e!==null&&(Jn(e,1,t),He(e,t))}function ve(e,t,n){if(e.tag===3)Xu(e,e,n);else for(;t!==null;){if(t.tag===3){Xu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Wt===null||!Wt.has(r))){e=Ln(n,e),e=hu(t,e,1),t=Vt(t,e,1),e=Le(),t!==null&&(Jn(t,1,e),He(t,e));break}}t=t.return}}function Gf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Le(),e.pingedLanes|=e.suspendedLanes&n,Te===e&&(Ie&n)===n&&(Pe===4||Pe===3&&(Ie&130023424)===Ie&&500>we()-Ta?fn(e,0):ba|=n),He(e,t)}function qu(e,t){t===0&&((e.mode&1)===0?t=1:(t=_r,_r<<=1,(_r&130023424)===0&&(_r=4194304)));var n=Le();e=bt(e,t),e!==null&&(Jn(e,t,n),He(e,n))}function Of(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function _f(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(s(314))}r!==null&&r.delete(t),qu(e,n)}var Zu;Zu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ge.current)_e=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return _e=!1,Mf(e,t,n);_e=(e.flags&131072)!==0}else _e=!1,he&&(t.flags&1048576)!==0&&Is(t,co,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;bo(e,t),e=t.pendingProps;var o=Mn(t,Ne.current);zn(t,n),o=oa(null,t,r,e,o,n);var i=ia();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Oe(r)?(i=!0,lo(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Zi(t),o.updater=Po,t.stateNode=o,o._reactInternals=t,da(t,r,e,n),t=ma(null,t,r,!0,i,n)):(t.tag=0,he&&i&&Oi(t),Re(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(bo(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Hf(r),e=ct(r,e),o){case 0:t=ha(null,t,r,e,n);break e;case 1:t=Cu(null,t,r,e,n);break e;case 11:t=vu(null,t,r,e,n);break e;case 14:t=wu(null,t,r,ct(r.type,e),n);break e}throw Error(s(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ct(r,o),ha(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ct(r,o),Cu(e,t,r,o,n);case 3:e:{if(Pu(t),e===null)throw Error(s(387));r=t.pendingProps,i=t.memoizedState,o=i.element,Us(e,t),yo(t,r,null,n);var a=t.memoizedState;if(r=a.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=Ln(Error(s(423)),t),t=Au(e,t,r,n,o);break e}else if(r!==o){o=Ln(Error(s(424)),t),t=Au(e,t,r,n,o);break e}else for(qe=Bt(t.stateNode.containerInfo.firstChild),Xe=t,he=!0,ut=null,n=Ls(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Fn(),r===o){t=Et(e,t,n);break e}Re(e,t,r,n)}t=t.child}return t;case 5:return _s(t),e===null&&Hi(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,zi(r,o)?a=null:i!==null&&zi(r,i)&&(t.flags|=32),ku(e,t),Re(e,t,a,n),t.child;case 6:return e===null&&Hi(t),null;case 13:return bu(e,t,n);case 4:return Ji(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=jn(t,null,r,n):Re(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ct(r,o),vu(e,t,r,o,n);case 7:return Re(e,t,t.pendingProps,n),t.child;case 8:return Re(e,t,t.pendingProps.children,n),t.child;case 12:return Re(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,a=o.value,ue(ho,r._currentValue),r._currentValue=a,i!==null)if(st(i.value,a)){if(i.children===o.children&&!Ge.current){t=Et(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var d=i.dependencies;if(d!==null){a=i.child;for(var f=d.firstContext;f!==null;){if(f.context===r){if(i.tag===1){f=Tt(-1,n&-n),f.tag=2;var w=i.updateQueue;if(w!==null){w=w.shared;var b=w.pending;b===null?f.next=f:(f.next=b.next,b.next=f),w.pending=f}}i.lanes|=n,f=i.alternate,f!==null&&(f.lanes|=n),Xi(i.return,n,t),d.lanes|=n;break}f=f.next}}else if(i.tag===10)a=i.type===t.type?null:i.child;else if(i.tag===18){if(a=i.return,a===null)throw Error(s(341));a.lanes|=n,d=a.alternate,d!==null&&(d.lanes|=n),Xi(a,n,t),a=i.sibling}else a=i.child;if(a!==null)a.return=i;else for(a=i;a!==null;){if(a===t){a=null;break}if(i=a.sibling,i!==null){i.return=a.return,a=i;break}a=a.return}i=a}Re(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,zn(t,n),o=tt(o),r=r(o),t.flags|=1,Re(e,t,r,n),t.child;case 14:return r=t.type,o=ct(r,t.pendingProps),o=ct(r.type,o),wu(e,t,r,o,n);case 15:return Su(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:ct(r,o),bo(e,t),t.tag=1,Oe(r)?(e=!0,lo(t)):e=!1,zn(t,n),du(t,r,o),da(t,r,o,n),ma(null,t,r,!0,e,n);case 19:return Eu(e,t,n);case 22:return xu(e,t,n)}throw Error(s(156,t.tag))};function Ju(e,t){return Nl(e,t)}function Vf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ot(e,t,n,r){return new Vf(e,t,n,r)}function za(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hf(e){if(typeof e=="function")return za(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ht)return 11;if(e===mt)return 14}return 2}function Xt(e,t){var n=e.alternate;return n===null?(n=ot(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Lo(e,t,n,r,o,i){var a=2;if(r=e,typeof e=="function")za(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case Be:return hn(n.children,o,i,t);case Je:a=8,o|=8;break;case Nt:return e=ot(12,n,t,o|2),e.elementType=Nt,e.lanes=i,e;case Ke:return e=ot(13,n,t,o),e.elementType=Ke,e.lanes=i,e;case at:return e=ot(19,n,t,o),e.elementType=at,e.lanes=i,e;case ye:return Bo(n,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case xt:a=10;break e;case en:a=9;break e;case ht:a=11;break e;case mt:a=14;break e;case Ue:a=16,r=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=ot(a,n,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function hn(e,t,n,r){return e=ot(7,e,r,t),e.lanes=n,e}function Bo(e,t,n,r){return e=ot(22,e,r,t),e.elementType=ye,e.lanes=n,e.stateNode={isHidden:!1},e}function Ra(e,t,n){return e=ot(6,e,null,t),e.lanes=n,e}function La(e,t,n){return t=ot(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Wf(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ci(0),this.expirationTimes=ci(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ci(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Ba(e,t,n,r,o,i,a,d,f){return e=new Wf(e,t,n,d,f),t===1?(t=1,i===!0&&(t|=8)):t=0,i=ot(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zi(i),e}function Kf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ze,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Yu(e){if(!e)return Gt;e=e._reactInternals;e:{if(tn(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Oe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var n=e.type;if(Oe(n))return Ts(e,n,t)}return t}function ec(e,t,n,r,o,i,a,d,f){return e=Ba(n,r,!0,e,o,i,a,d,f),e.context=Yu(null),n=e.current,r=Le(),o=Qt(n),i=Tt(r,o),i.callback=t??null,Vt(n,i,o),e.current.lanes=o,Jn(e,o,r),He(e,r),e}function Uo(e,t,n,r){var o=t.current,i=Le(),a=Qt(o);return n=Yu(n),t.context===null?t.context=n:t.pendingContext=n,t=Tt(i,a),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Vt(o,t,a),e!==null&&(pt(e,o,a,i),go(e,o,a)),a}function Go(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function tc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ua(e,t){tc(e,t),(e=e.alternate)&&tc(e,t)}function Qf(){return null}var nc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ga(e){this._internalRoot=e}Oo.prototype.render=Ga.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Uo(e,t,null,null)},Oo.prototype.unmount=Ga.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dn(function(){Uo(null,e,null,null)}),t[kt]=null}};function Oo(e){this._internalRoot=e}Oo.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ul();e={blockedOn:null,target:e,priority:t};for(var n=0;n<zt.length&&t!==0&&t<zt[n].priority;n++);zt.splice(n,0,e),n===0&&_l(e)}};function Oa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function rc(){}function $f(e,t,n,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var w=Go(a);i.call(w)}}var a=ec(t,r,e,0,null,!1,!1,"",rc);return e._reactRootContainer=a,e[kt]=a.current,fr(e.nodeType===8?e.parentNode:e),dn(),a}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var d=r;r=function(){var w=Go(f);d.call(w)}}var f=Ba(e,0,!1,null,null,!1,!1,"",rc);return e._reactRootContainer=f,e[kt]=f.current,fr(e.nodeType===8?e.parentNode:e),dn(function(){Uo(t,f,n,r)}),f}function Vo(e,t,n,r,o){var i=n._reactRootContainer;if(i){var a=i;if(typeof o=="function"){var d=o;o=function(){var f=Go(a);d.call(f)}}Uo(t,a,e,o)}else a=$f(n,t,e,o,r);return Go(a)}Ll=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Zn(t.pendingLanes);n!==0&&(di(t,n|1),He(t,we()),(Z&6)===0&&(Gn=we()+500,Ot()))}break;case 13:dn(function(){var r=bt(e,1);if(r!==null){var o=Le();pt(r,e,1,o)}}),Ua(e,1)}},fi=function(e){if(e.tag===13){var t=bt(e,134217728);if(t!==null){var n=Le();pt(t,e,134217728,n)}Ua(e,134217728)}},Bl=function(e){if(e.tag===13){var t=Qt(e),n=bt(e,t);if(n!==null){var r=Le();pt(n,e,t,r)}Ua(e,t)}},Ul=function(){return oe},Gl=function(e,t){var n=oe;try{return oe=e,t()}finally{oe=n}},oi=function(e,t,n){switch(t){case"input":if(qo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=io(r);if(!o)throw Error(s(90));cl(r),qo(r,o)}}}break;case"textarea":ml(e,n);break;case"select":t=n.value,t!=null&&yn(e,!!n.multiple,t,!1)}},Pl=Fa,Al=dn;var Xf={usingClientEntryPoint:!1,Events:[mr,Tn,io,kl,Cl,Fa]},Mr={findFiberByHostInstance:nn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},qf={bundleType:Mr.bundleType,version:Mr.version,rendererPackageName:Mr.rendererPackageName,rendererConfig:Mr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:le.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ml(e),e===null?null:e.stateNode},findFiberByHostInstance:Mr.findFiberByHostInstance||Qf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ho=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ho.isDisabled&&Ho.supportsFiber)try{Gr=Ho.inject(qf),gt=Ho}catch{}}return We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Xf,We.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Oa(t))throw Error(s(200));return Kf(e,t,null,n)},We.createRoot=function(e,t){if(!Oa(e))throw Error(s(299));var n=!1,r="",o=nc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Ba(e,1,!1,null,null,n,!1,r,o),e[kt]=t.current,fr(e.nodeType===8?e.parentNode:e),new Ga(t)},We.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Ml(t),e=e===null?null:e.stateNode,e},We.flushSync=function(e){return dn(e)},We.hydrate=function(e,t,n){if(!_o(t))throw Error(s(200));return Vo(null,e,t,!0,n)},We.hydrateRoot=function(e,t,n){if(!Oa(e))throw Error(s(405));var r=n!=null&&n.hydratedSources||null,o=!1,i="",a=nc;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=ec(t,null,e,1,n??null,o,!1,i,a),e[kt]=t.current,fr(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Oo(t)},We.render=function(e,t,n){if(!_o(t))throw Error(s(200));return Vo(null,e,t,!1,n)},We.unmountComponentAtNode=function(e){if(!_o(e))throw Error(s(40));return e._reactRootContainer?(dn(function(){Vo(null,null,e,!1,function(){e._reactRootContainer=null,e[kt]=null})}),!0):!1},We.unstable_batchedUpdates=Fa,We.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!_o(n))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Vo(e,t,n,!1,r)},We.version="18.3.1-next-f1338f8080-20240426",We}var dc;function Rc(){if(dc)return Ha.exports;dc=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(c){console.error(c)}}return l(),Ha.exports=lp(),Ha.exports}var fc;function sp(){if(fc)return Wo;fc=1;var l=Rc();return Wo.createRoot=l.createRoot,Wo.hydrateRoot=l.hydrateRoot,Wo}var up=sp();Rc();function Fr(){return Fr=Object.assign?Object.assign.bind():function(l){for(var c=1;c<arguments.length;c++){var s=arguments[c];for(var p in s)Object.prototype.hasOwnProperty.call(s,p)&&(l[p]=s[p])}return l},Fr.apply(this,arguments)}var Zt;(function(l){l.Pop="POP",l.Push="PUSH",l.Replace="REPLACE"})(Zt||(Zt={}));const pc="popstate";function cp(l){l===void 0&&(l={});function c(g,S){let{pathname:x="/",search:C="",hash:k=""}=mn(g.location.hash.substr(1));return!x.startsWith("/")&&!x.startsWith(".")&&(x="/"+x),Ya("",{pathname:x,search:C,hash:k},S.state&&S.state.usr||null,S.state&&S.state.key||"default")}function s(g,S){let x=g.document.querySelector("base"),C="";if(x&&x.getAttribute("href")){let k=g.location.href,I=k.indexOf("#");C=I===-1?k:k.slice(0,I)}return C+"#"+(typeof S=="string"?S:Ko(S))}function p(g,S){il(g.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(S)+")")}return fp(c,s,p,l)}function xe(l,c){if(l===!1||l===null||typeof l>"u")throw new Error(c)}function il(l,c){if(!l){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function dp(){return Math.random().toString(36).substr(2,8)}function hc(l,c){return{usr:l.state,key:l.key,idx:c}}function Ya(l,c,s,p){return s===void 0&&(s=null),Fr({pathname:typeof l=="string"?l:l.pathname,search:"",hash:""},typeof c=="string"?mn(c):c,{state:s,key:c&&c.key||p||dp()})}function Ko(l){let{pathname:c="/",search:s="",hash:p=""}=l;return s&&s!=="?"&&(c+=s.charAt(0)==="?"?s:"?"+s),p&&p!=="#"&&(c+=p.charAt(0)==="#"?p:"#"+p),c}function mn(l){let c={};if(l){let s=l.indexOf("#");s>=0&&(c.hash=l.substr(s),l=l.substr(0,s));let p=l.indexOf("?");p>=0&&(c.search=l.substr(p),l=l.substr(0,p)),l&&(c.pathname=l)}return c}function fp(l,c,s,p){p===void 0&&(p={});let{window:g=document.defaultView,v5Compat:S=!1}=p,x=g.history,C=Zt.Pop,k=null,I=z();I==null&&(I=0,x.replaceState(Fr({},x.state,{idx:I}),""));function z(){return(x.state||{idx:null}).idx}function M(){C=Zt.Pop;let F=z(),ie=F==null?null:F-I;I=F,k&&k({action:C,location:H.location,delta:ie})}function O(F,ie){C=Zt.Push;let ae=Ya(H.location,F,ie);s&&s(ae,F),I=z()+1;let ne=hc(ae,I),le=H.createHref(ae);try{x.pushState(ne,"",le)}catch(Ae){if(Ae instanceof DOMException&&Ae.name==="DataCloneError")throw Ae;g.location.assign(le)}S&&k&&k({action:C,location:H.location,delta:1})}function te(F,ie){C=Zt.Replace;let ae=Ya(H.location,F,ie);s&&s(ae,F),I=z();let ne=hc(ae,I),le=H.createHref(ae);x.replaceState(ne,"",le),S&&k&&k({action:C,location:H.location,delta:0})}function q(F){let ie=g.location.origin!=="null"?g.location.origin:g.location.href,ae=typeof F=="string"?F:Ko(F);return ae=ae.replace(/ $/,"%20"),xe(ie,"No window.location.(origin|href) available to create URL for href: "+ae),new URL(ae,ie)}let H={get action(){return C},get location(){return l(g,x)},listen(F){if(k)throw new Error("A history only accepts one active listener");return g.addEventListener(pc,M),k=F,()=>{g.removeEventListener(pc,M),k=null}},createHref(F){return c(g,F)},createURL:q,encodeLocation(F){let ie=q(F);return{pathname:ie.pathname,search:ie.search,hash:ie.hash}},push:O,replace:te,go(F){return x.go(F)}};return H}var mc;(function(l){l.data="data",l.deferred="deferred",l.redirect="redirect",l.error="error"})(mc||(mc={}));function pp(l,c,s){return s===void 0&&(s="/"),hp(l,c,s)}function hp(l,c,s,p){let g=typeof c=="string"?mn(c):c,S=al(g.pathname||"/",s);if(S==null)return null;let x=Lc(l);mp(x);let C=null;for(let k=0;C==null&&k<x.length;++k){let I=Tp(S);C=Pp(x[k],I)}return C}function Lc(l,c,s,p){c===void 0&&(c=[]),s===void 0&&(s=[]),p===void 0&&(p="");let g=(S,x,C)=>{let k={relativePath:C===void 0?S.path||"":C,caseSensitive:S.caseSensitive===!0,childrenIndex:x,route:S};k.relativePath.startsWith("/")&&(xe(k.relativePath.startsWith(p),'Absolute route path "'+k.relativePath+'" nested under path '+('"'+p+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),k.relativePath=k.relativePath.slice(p.length));let I=Jt([p,k.relativePath]),z=s.concat(k);S.children&&S.children.length>0&&(xe(S.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+I+'".')),Lc(S.children,c,z,I)),!(S.path==null&&!S.index)&&c.push({path:I,score:kp(I,S.index),routesMeta:z})};return l.forEach((S,x)=>{var C;if(S.path===""||!((C=S.path)!=null&&C.includes("?")))g(S,x);else for(let k of Bc(S.path))g(S,x,k)}),c}function Bc(l){let c=l.split("/");if(c.length===0)return[];let[s,...p]=c,g=s.endsWith("?"),S=s.replace(/\?$/,"");if(p.length===0)return g?[S,""]:[S];let x=Bc(p.join("/")),C=[];return C.push(...x.map(k=>k===""?S:[S,k].join("/"))),g&&C.push(...x),C.map(k=>l.startsWith("/")&&k===""?"/":k)}function mp(l){l.sort((c,s)=>c.score!==s.score?s.score-c.score:Cp(c.routesMeta.map(p=>p.childrenIndex),s.routesMeta.map(p=>p.childrenIndex)))}const gp=/^:[\w-]+$/,yp=3,vp=2,wp=1,Sp=10,xp=-2,gc=l=>l==="*";function kp(l,c){let s=l.split("/"),p=s.length;return s.some(gc)&&(p+=xp),c&&(p+=vp),s.filter(g=>!gc(g)).reduce((g,S)=>g+(gp.test(S)?yp:S===""?wp:Sp),p)}function Cp(l,c){return l.length===c.length&&l.slice(0,-1).every((p,g)=>p===c[g])?l[l.length-1]-c[c.length-1]:0}function Pp(l,c,s){let{routesMeta:p}=l,g={},S="/",x=[];for(let C=0;C<p.length;++C){let k=p[C],I=C===p.length-1,z=S==="/"?c:c.slice(S.length)||"/",M=Ap({path:k.relativePath,caseSensitive:k.caseSensitive,end:I},z),O=k.route;if(!M)return null;Object.assign(g,M.params),x.push({params:g,pathname:Jt([S,M.pathname]),pathnameBase:Np(Jt([S,M.pathnameBase])),route:O}),M.pathnameBase!=="/"&&(S=Jt([S,M.pathnameBase]))}return x}function Ap(l,c){typeof l=="string"&&(l={path:l,caseSensitive:!1,end:!0});let[s,p]=bp(l.path,l.caseSensitive,l.end),g=c.match(s);if(!g)return null;let S=g[0],x=S.replace(/(.)\/+$/,"$1"),C=g.slice(1);return{params:p.reduce((I,z,M)=>{let{paramName:O,isOptional:te}=z;if(O==="*"){let H=C[M]||"";x=S.slice(0,S.length-H.length).replace(/(.)\/+$/,"$1")}const q=C[M];return te&&!q?I[O]=void 0:I[O]=(q||"").replace(/%2F/g,"/"),I},{}),pathname:S,pathnameBase:x,pattern:l}}function bp(l,c,s){c===void 0&&(c=!1),s===void 0&&(s=!0),il(l==="*"||!l.endsWith("*")||l.endsWith("/*"),'Route path "'+l+'" will be treated as if it were '+('"'+l.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+l.replace(/\*$/,"/*")+'".'));let p=[],g="^"+l.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(x,C,k)=>(p.push({paramName:C,isOptional:k!=null}),k?"/?([^\\/]+)?":"/([^\\/]+)"));return l.endsWith("*")?(p.push({paramName:"*"}),g+=l==="*"||l==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?g+="\\/*$":l!==""&&l!=="/"&&(g+="(?:(?=\\/|$))"),[new RegExp(g,c?void 0:"i"),p]}function Tp(l){try{return l.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return il(!1,'The URL path "'+l+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+c+").")),l}}function al(l,c){if(c==="/")return l;if(!l.toLowerCase().startsWith(c.toLowerCase()))return null;let s=c.endsWith("/")?c.length-1:c.length,p=l.charAt(s);return p&&p!=="/"?null:l.slice(s)||"/"}function Ep(l,c){c===void 0&&(c="/");let{pathname:s,search:p="",hash:g=""}=typeof l=="string"?mn(l):l;return{pathname:s?s.startsWith("/")?s:Mp(s,c):c,search:Fp(p),hash:jp(g)}}function Mp(l,c){let s=c.replace(/\/+$/,"").split("/");return l.split("/").forEach(g=>{g===".."?s.length>1&&s.pop():g!=="."&&s.push(g)}),s.length>1?s.join("/"):"/"}function Qa(l,c,s,p){return"Cannot include a '"+l+"' character in a manually specified "+("`to."+c+"` field ["+JSON.stringify(p)+"].  Please separate it out to the ")+("`to."+s+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Ip(l){return l.filter((c,s)=>s===0||c.route.path&&c.route.path.length>0)}function ll(l,c){let s=Ip(l);return c?s.map((p,g)=>g===s.length-1?p.pathname:p.pathnameBase):s.map(p=>p.pathnameBase)}function sl(l,c,s,p){p===void 0&&(p=!1);let g;typeof l=="string"?g=mn(l):(g=Fr({},l),xe(!g.pathname||!g.pathname.includes("?"),Qa("?","pathname","search",g)),xe(!g.pathname||!g.pathname.includes("#"),Qa("#","pathname","hash",g)),xe(!g.search||!g.search.includes("#"),Qa("#","search","hash",g)));let S=l===""||g.pathname==="",x=S?"/":g.pathname,C;if(x==null)C=s;else{let M=c.length-1;if(!p&&x.startsWith("..")){let O=x.split("/");for(;O[0]==="..";)O.shift(),M-=1;g.pathname=O.join("/")}C=M>=0?c[M]:"/"}let k=Ep(g,C),I=x&&x!=="/"&&x.endsWith("/"),z=(S||x===".")&&s.endsWith("/");return!k.pathname.endsWith("/")&&(I||z)&&(k.pathname+="/"),k}const Jt=l=>l.join("/").replace(/\/\/+/g,"/"),Np=l=>l.replace(/\/+$/,"").replace(/^\/*/,"/"),Fp=l=>!l||l==="?"?"":l.startsWith("?")?l:"?"+l,jp=l=>!l||l==="#"?"":l.startsWith("#")?l:"#"+l;function Dp(l){return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.internal=="boolean"&&"data"in l}const Uc=["post","put","patch","delete"];new Set(Uc);const zp=["get",...Uc];new Set(zp);function jr(){return jr=Object.assign?Object.assign.bind():function(l){for(var c=1;c<arguments.length;c++){var s=arguments[c];for(var p in s)Object.prototype.hasOwnProperty.call(s,p)&&(l[p]=s[p])}return l},jr.apply(this,arguments)}const ul=N.createContext(null),Rp=N.createContext(null),Yt=N.createContext(null),Qo=N.createContext(null),It=N.createContext({outlet:null,matches:[],isDataRoute:!1}),Gc=N.createContext(null);function Lp(l,c){let{relative:s}=c===void 0?{}:c;Hn()||xe(!1);let{basename:p,navigator:g}=N.useContext(Yt),{hash:S,pathname:x,search:C}=Vc(l,{relative:s}),k=x;return p!=="/"&&(k=x==="/"?p:Jt([p,x])),g.createHref({pathname:k,search:C,hash:S})}function Hn(){return N.useContext(Qo)!=null}function gn(){return Hn()||xe(!1),N.useContext(Qo).location}function Oc(l){N.useContext(Yt).static||N.useLayoutEffect(l)}function _c(){let{isDataRoute:l}=N.useContext(It);return l?Zp():Bp()}function Bp(){Hn()||xe(!1);let l=N.useContext(ul),{basename:c,future:s,navigator:p}=N.useContext(Yt),{matches:g}=N.useContext(It),{pathname:S}=gn(),x=JSON.stringify(ll(g,s.v7_relativeSplatPath)),C=N.useRef(!1);return Oc(()=>{C.current=!0}),N.useCallback(function(I,z){if(z===void 0&&(z={}),!C.current)return;if(typeof I=="number"){p.go(I);return}let M=sl(I,JSON.parse(x),S,z.relative==="path");l==null&&c!=="/"&&(M.pathname=M.pathname==="/"?c:Jt([c,M.pathname])),(z.replace?p.replace:p.push)(M,z.state,z)},[c,p,x,S,l])}function Up(){let{matches:l}=N.useContext(It),c=l[l.length-1];return c?c.params:{}}function Vc(l,c){let{relative:s}=c===void 0?{}:c,{future:p}=N.useContext(Yt),{matches:g}=N.useContext(It),{pathname:S}=gn(),x=JSON.stringify(ll(g,p.v7_relativeSplatPath));return N.useMemo(()=>sl(l,JSON.parse(x),S,s==="path"),[l,x,S,s])}function Gp(l,c){return Op(l,c)}function Op(l,c,s,p){Hn()||xe(!1);let{navigator:g}=N.useContext(Yt),{matches:S}=N.useContext(It),x=S[S.length-1],C=x?x.params:{};x&&x.pathname;let k=x?x.pathnameBase:"/";x&&x.route;let I=gn(),z;if(c){var M;let F=typeof c=="string"?mn(c):c;k==="/"||(M=F.pathname)!=null&&M.startsWith(k)||xe(!1),z=F}else z=I;let O=z.pathname||"/",te=O;if(k!=="/"){let F=k.replace(/^\//,"").split("/");te="/"+O.replace(/^\//,"").split("/").slice(F.length).join("/")}let q=pp(l,{pathname:te}),H=Kp(q&&q.map(F=>Object.assign({},F,{params:Object.assign({},C,F.params),pathname:Jt([k,g.encodeLocation?g.encodeLocation(F.pathname).pathname:F.pathname]),pathnameBase:F.pathnameBase==="/"?k:Jt([k,g.encodeLocation?g.encodeLocation(F.pathnameBase).pathname:F.pathnameBase])})),S,s,p);return c&&H?N.createElement(Qo.Provider,{value:{location:jr({pathname:"/",search:"",hash:"",state:null,key:"default"},z),navigationType:Zt.Pop}},H):H}function _p(){let l=qp(),c=Dp(l)?l.status+" "+l.statusText:l instanceof Error?l.message:JSON.stringify(l),s=l instanceof Error?l.stack:null,g={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return N.createElement(N.Fragment,null,N.createElement("h2",null,"Unexpected Application Error!"),N.createElement("h3",{style:{fontStyle:"italic"}},c),s?N.createElement("pre",{style:g},s):null,null)}const Vp=N.createElement(_p,null);class Hp extends N.Component{constructor(c){super(c),this.state={location:c.location,revalidation:c.revalidation,error:c.error}}static getDerivedStateFromError(c){return{error:c}}static getDerivedStateFromProps(c,s){return s.location!==c.location||s.revalidation!=="idle"&&c.revalidation==="idle"?{error:c.error,location:c.location,revalidation:c.revalidation}:{error:c.error!==void 0?c.error:s.error,location:s.location,revalidation:c.revalidation||s.revalidation}}componentDidCatch(c,s){console.error("React Router caught the following error during render",c,s)}render(){return this.state.error!==void 0?N.createElement(It.Provider,{value:this.props.routeContext},N.createElement(Gc.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Wp(l){let{routeContext:c,match:s,children:p}=l,g=N.useContext(ul);return g&&g.static&&g.staticContext&&(s.route.errorElement||s.route.ErrorBoundary)&&(g.staticContext._deepestRenderedBoundaryId=s.route.id),N.createElement(It.Provider,{value:c},p)}function Kp(l,c,s,p){var g;if(c===void 0&&(c=[]),s===void 0&&(s=null),p===void 0&&(p=null),l==null){var S;if(!s)return null;if(s.errors)l=s.matches;else if((S=p)!=null&&S.v7_partialHydration&&c.length===0&&!s.initialized&&s.matches.length>0)l=s.matches;else return null}let x=l,C=(g=s)==null?void 0:g.errors;if(C!=null){let z=x.findIndex(M=>M.route.id&&C?.[M.route.id]!==void 0);z>=0||xe(!1),x=x.slice(0,Math.min(x.length,z+1))}let k=!1,I=-1;if(s&&p&&p.v7_partialHydration)for(let z=0;z<x.length;z++){let M=x[z];if((M.route.HydrateFallback||M.route.hydrateFallbackElement)&&(I=z),M.route.id){let{loaderData:O,errors:te}=s,q=M.route.loader&&O[M.route.id]===void 0&&(!te||te[M.route.id]===void 0);if(M.route.lazy||q){k=!0,I>=0?x=x.slice(0,I+1):x=[x[0]];break}}}return x.reduceRight((z,M,O)=>{let te,q=!1,H=null,F=null;s&&(te=C&&M.route.id?C[M.route.id]:void 0,H=M.route.errorElement||Vp,k&&(I<0&&O===0?(Jp("route-fallback"),q=!0,F=null):I===O&&(q=!0,F=M.route.hydrateFallbackElement||null)));let ie=c.concat(x.slice(0,O+1)),ae=()=>{let ne;return te?ne=H:q?ne=F:M.route.Component?ne=N.createElement(M.route.Component,null):M.route.element?ne=M.route.element:ne=z,N.createElement(Wp,{match:M,routeContext:{outlet:z,matches:ie,isDataRoute:s!=null},children:ne})};return s&&(M.route.ErrorBoundary||M.route.errorElement||O===0)?N.createElement(Hp,{location:s.location,revalidation:s.revalidation,component:H,error:te,children:ae(),routeContext:{outlet:null,matches:ie,isDataRoute:!0}}):ae()},null)}var Hc=(function(l){return l.UseBlocker="useBlocker",l.UseRevalidator="useRevalidator",l.UseNavigateStable="useNavigate",l})(Hc||{}),Wc=(function(l){return l.UseBlocker="useBlocker",l.UseLoaderData="useLoaderData",l.UseActionData="useActionData",l.UseRouteError="useRouteError",l.UseNavigation="useNavigation",l.UseRouteLoaderData="useRouteLoaderData",l.UseMatches="useMatches",l.UseRevalidator="useRevalidator",l.UseNavigateStable="useNavigate",l.UseRouteId="useRouteId",l})(Wc||{});function Qp(l){let c=N.useContext(ul);return c||xe(!1),c}function $p(l){let c=N.useContext(Rp);return c||xe(!1),c}function Xp(l){let c=N.useContext(It);return c||xe(!1),c}function Kc(l){let c=Xp(),s=c.matches[c.matches.length-1];return s.route.id||xe(!1),s.route.id}function qp(){var l;let c=N.useContext(Gc),s=$p(),p=Kc();return c!==void 0?c:(l=s.errors)==null?void 0:l[p]}function Zp(){let{router:l}=Qp(Hc.UseNavigateStable),c=Kc(Wc.UseNavigateStable),s=N.useRef(!1);return Oc(()=>{s.current=!0}),N.useCallback(function(g,S){S===void 0&&(S={}),s.current&&(typeof g=="number"?l.navigate(g):l.navigate(g,jr({fromRouteId:c},S)))},[l,c])}const yc={};function Jp(l,c,s){yc[l]||(yc[l]=!0)}function Yp(l,c){l?.v7_startTransition,l?.v7_relativeSplatPath}function eh(l){let{to:c,replace:s,state:p,relative:g}=l;Hn()||xe(!1);let{future:S,static:x}=N.useContext(Yt),{matches:C}=N.useContext(It),{pathname:k}=gn(),I=_c(),z=sl(c,ll(C,S.v7_relativeSplatPath),k,g==="path"),M=JSON.stringify(z);return N.useEffect(()=>I(JSON.parse(M),{replace:s,state:p,relative:g}),[I,M,g,s,p]),null}function Nr(l){xe(!1)}function th(l){let{basename:c="/",children:s=null,location:p,navigationType:g=Zt.Pop,navigator:S,static:x=!1,future:C}=l;Hn()&&xe(!1);let k=c.replace(/^\/*/,"/"),I=N.useMemo(()=>({basename:k,navigator:S,static:x,future:jr({v7_relativeSplatPath:!1},C)}),[k,C,S,x]);typeof p=="string"&&(p=mn(p));let{pathname:z="/",search:M="",hash:O="",state:te=null,key:q="default"}=p,H=N.useMemo(()=>{let F=al(z,k);return F==null?null:{location:{pathname:F,search:M,hash:O,state:te,key:q},navigationType:g}},[k,z,M,O,te,q,g]);return H==null?null:N.createElement(Yt.Provider,{value:I},N.createElement(Qo.Provider,{children:s,value:H}))}function nh(l){let{children:c,location:s}=l;return Gp(el(c),s)}new Promise(()=>{});function el(l,c){c===void 0&&(c=[]);let s=[];return N.Children.forEach(l,(p,g)=>{if(!N.isValidElement(p))return;let S=[...c,g];if(p.type===N.Fragment){s.push.apply(s,el(p.props.children,S));return}p.type!==Nr&&xe(!1),!p.props.index||!p.props.children||xe(!1);let x={id:p.props.id||S.join("-"),caseSensitive:p.props.caseSensitive,element:p.props.element,Component:p.props.Component,index:p.props.index,path:p.props.path,loader:p.props.loader,action:p.props.action,errorElement:p.props.errorElement,ErrorBoundary:p.props.ErrorBoundary,hasErrorBoundary:p.props.ErrorBoundary!=null||p.props.errorElement!=null,shouldRevalidate:p.props.shouldRevalidate,handle:p.props.handle,lazy:p.props.lazy};p.props.children&&(x.children=el(p.props.children,S)),s.push(x)}),s}function tl(){return tl=Object.assign?Object.assign.bind():function(l){for(var c=1;c<arguments.length;c++){var s=arguments[c];for(var p in s)Object.prototype.hasOwnProperty.call(s,p)&&(l[p]=s[p])}return l},tl.apply(this,arguments)}function rh(l,c){if(l==null)return{};var s={},p=Object.keys(l),g,S;for(S=0;S<p.length;S++)g=p[S],!(c.indexOf(g)>=0)&&(s[g]=l[g]);return s}function oh(l){return!!(l.metaKey||l.altKey||l.ctrlKey||l.shiftKey)}function ih(l,c){return l.button===0&&(!c||c==="_self")&&!oh(l)}const ah=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],lh="6";try{window.__reactRouterVersion=lh}catch{}const sh="startTransition",vc=op[sh];function uh(l){let{basename:c,children:s,future:p,window:g}=l,S=N.useRef();S.current==null&&(S.current=cp({window:g,v5Compat:!0}));let x=S.current,[C,k]=N.useState({action:x.action,location:x.location}),{v7_startTransition:I}=p||{},z=N.useCallback(M=>{I&&vc?vc(()=>k(M)):k(M)},[k,I]);return N.useLayoutEffect(()=>x.listen(z),[x,z]),N.useEffect(()=>Yp(p),[p]),N.createElement(th,{basename:c,children:s,location:C.location,navigationType:C.action,navigator:x,future:p})}const ch=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",dh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,it=N.forwardRef(function(c,s){let{onClick:p,relative:g,reloadDocument:S,replace:x,state:C,target:k,to:I,preventScrollReset:z,viewTransition:M}=c,O=rh(c,ah),{basename:te}=N.useContext(Yt),q,H=!1;if(typeof I=="string"&&dh.test(I)&&(q=I,ch))try{let ne=new URL(window.location.href),le=I.startsWith("//")?new URL(ne.protocol+I):new URL(I),Ae=al(le.pathname,te);le.origin===ne.origin&&Ae!=null?I=Ae+le.search+le.hash:H=!0}catch{}let F=Lp(I,{relative:g}),ie=fh(I,{replace:x,state:C,target:k,preventScrollReset:z,relative:g,viewTransition:M});function ae(ne){p&&p(ne),ne.defaultPrevented||ie(ne)}return N.createElement("a",tl({},O,{href:q||F,onClick:H||S?p:ae,ref:s,target:k}))});var wc;(function(l){l.UseScrollRestoration="useScrollRestoration",l.UseSubmit="useSubmit",l.UseSubmitFetcher="useSubmitFetcher",l.UseFetcher="useFetcher",l.useViewTransitionState="useViewTransitionState"})(wc||(wc={}));var Sc;(function(l){l.UseFetcher="useFetcher",l.UseFetchers="useFetchers",l.UseScrollRestoration="useScrollRestoration"})(Sc||(Sc={}));function fh(l,c){let{target:s,replace:p,state:g,preventScrollReset:S,relative:x,viewTransition:C}=c===void 0?{}:c,k=_c(),I=gn(),z=Vc(l,{relative:x});return N.useCallback(M=>{if(ih(M,s)){M.preventDefault();let O=p!==void 0?p:Ko(I)===Ko(z);k(l,{replace:O,state:g,preventScrollReset:S,relative:x,viewTransition:C})}},[I,k,z,p,g,s,l,S,x,C])}const ph=l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),hh=l=>l.replace(/^([A-Z])|[\s-_]+(\w)/g,(c,s,p)=>p?p.toUpperCase():s.toLowerCase()),xc=l=>{const c=hh(l);return c.charAt(0).toUpperCase()+c.slice(1)},Qc=(...l)=>l.filter((c,s,p)=>!!c&&c.trim()!==""&&p.indexOf(c)===s).join(" ").trim(),mh=l=>{for(const c in l)if(c.startsWith("aria-")||c==="role"||c==="title")return!0};var gh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const yh=N.forwardRef(({color:l="currentColor",size:c=24,strokeWidth:s=2,absoluteStrokeWidth:p,className:g="",children:S,iconNode:x,...C},k)=>N.createElement("svg",{ref:k,...gh,width:c,height:c,stroke:l,strokeWidth:p?Number(s)*24/Number(c):s,className:Qc("lucide",g),...!S&&!mh(C)&&{"aria-hidden":"true"},...C},[...x.map(([I,z])=>N.createElement(I,z)),...Array.isArray(S)?S:[S]]));const fe=(l,c)=>{const s=N.forwardRef(({className:p,...g},S)=>N.createElement(yh,{ref:S,iconNode:c,className:Qc(`lucide-${ph(xc(l))}`,`lucide-${l}`,p),...g}));return s.displayName=xc(l),s};const vh=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],wh=fe("arrow-left",vh);const Sh=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],xh=fe("arrow-right",Sh);const kh=[["path",{d:"M12 18V5",key:"adv99a"}],["path",{d:"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4",key:"1e3is1"}],["path",{d:"M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5",key:"1gqd8o"}],["path",{d:"M17.997 5.125a4 4 0 0 1 2.526 5.77",key:"iwvgf7"}],["path",{d:"M18 18a4 4 0 0 0 2-7.464",key:"efp6ie"}],["path",{d:"M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517",key:"1gq6am"}],["path",{d:"M6 18a4 4 0 0 1-2-7.464",key:"k1g0md"}],["path",{d:"M6.003 5.125a4 4 0 0 0-2.526 5.77",key:"q97ue3"}]],Ch=fe("brain",kh);const Ph=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],$c=fe("chevron-down",Ph);const Ah=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],bh=fe("chevron-left",Ah);const Th=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Eh=fe("chevron-right",Th);const Mh=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Ih=fe("chevron-up",Mh);const Nh=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Xc=fe("clock",Nh);const Fh=[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]],qc=fe("code",Fh);const jh=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]],Dh=fe("dices",jh);const zh=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],kc=fe("download",zh);const Rh=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Lh=fe("external-link",Rh);const Bh=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],$o=fe("gamepad-2",Bh);const Uh=[["line",{x1:"6",x2:"10",y1:"12",y2:"12",key:"161bw2"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"15",x2:"15.01",y1:"13",y2:"13",key:"dqpgro"}],["line",{x1:"18",x2:"18.01",y1:"11",y2:"11",key:"meh2c"}],["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],Gh=fe("gamepad",Uh);const Oh=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],Zc=fe("git-branch",Oh);const _h=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Jc=fe("github",_h);const Vh=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Hh=fe("layers",Vh);const Wh=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],Yc=fe("linkedin",Wh);const Kh=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],ed=fe("mail",Kh);const Qh=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],$h=fe("menu",Qh);const Xh=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],qh=fe("moon",Xh);const Zh=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],Jh=fe("pen-tool",Zh);const Yh=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],em=fe("phone",Yh);const tm=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],nm=fe("sun",tm);const rm=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],om=fe("x",rm),Cc=()=>{const[l,c]=N.useState(()=>typeof window<"u"?localStorage.getItem("theme")||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):"light");N.useEffect(()=>{const p=window.document.documentElement;l==="dark"?p.classList.add("dark"):p.classList.remove("dark"),localStorage.setItem("theme",l)},[l]);const s=()=>{c(p=>p==="light"?"dark":"light")};return u.jsx("button",{onClick:s,className:"p-2 rounded-full bg-parchment dark:bg-midnight-blue text-dark-brown dark:text-soft-white hover:bg-muted-gold dark:hover:bg-desaturated-purple transition-colors duration-300 border-2 border-dark-brown dark:border-soft-white","aria-label":"Toggle theme",children:l==="light"?u.jsx(nm,{size:20}):u.jsx(qh,{size:20})})},Pc=[{name:"DarkSwarm",path:"/projects/darkswarm"},{name:"Queens Rush",path:"/projects/queens-rush"},{name:"Whisper of Seasons",path:"/projects/whisper-of-seasons"},{name:"Tower Defence",path:"/projects/tower-defence"},{name:"City Generator",path:"/projects/city-builder"},{name:"Plora",path:"/projects/plora"},{name:"Daggerbound",path:"/projects/daggerbound"},{name:"The Acorn Crown",path:"/projects/acorn-crown"},{name:"Our Attic",path:"/projects/our-attic"},{name:"Rogue Card",path:"/projects/rogue-card"}],im=({children:l})=>{const[c,s]=N.useState(!1),[p,g]=N.useState(!1);gn();const S=()=>s(!c),x=()=>s(!1);return u.jsxs("div",{className:"min-h-screen flex flex-col bg-parchment dark:bg-midnight-blue text-dark-brown dark:text-soft-white transition-colors duration-300 font-sans",children:[u.jsxs("nav",{className:"sticky top-0 z-50 bg-parchment/90 dark:bg-midnight-blue/90 backdrop-blur-sm border-b-4 border-dark-brown dark:border-soft-white shadow-md",children:[u.jsxs("div",{className:"container mx-auto px-4 py-3 flex justify-between items-center",children:[u.jsx(it,{to:"/",className:"text-xl font-bold uppercase tracking-wider font-heading",onClick:x,children:"Birkan Ates"}),u.jsxs("div",{className:"hidden md:flex items-center space-x-8",children:[u.jsx(it,{to:"/",className:"hover:text-muted-gold dark:hover:text-desaturated-purple font-bold uppercase transition-colors",children:"Home"}),u.jsx(it,{to:"/about",className:"hover:text-muted-gold dark:hover:text-desaturated-purple font-bold uppercase transition-colors",children:"About"}),u.jsxs("div",{className:"relative group",onMouseLeave:()=>g(!1),onKeyDown:C=>C.key==="Escape"&&g(!1),children:[u.jsxs("button",{className:"flex items-center hover:text-muted-gold dark:hover:text-desaturated-purple font-bold uppercase transition-colors","aria-haspopup":"true","aria-expanded":p,onClick:()=>g(!p),children:["Projects ",u.jsx($c,{size:16,className:"ml-1"})]}),u.jsx("div",{className:`absolute left-0 pt-2 w-56 group-hover:block ${p?"block":"hidden"}`,children:u.jsx("div",{className:"bg-parchment dark:bg-midnight-blue border-2 border-dark-brown dark:border-soft-white shadow-xl rounded-sm overflow-hidden",children:Pc.map(C=>u.jsx(it,{to:C.path,onClick:()=>g(!1),className:"block px-4 py-2 hover:bg-muted-gold dark:hover:bg-desaturated-purple hover:text-white transition-colors text-sm font-bold uppercase",children:C.name},C.name))})})]}),u.jsx(it,{to:"/contact",className:"hover:text-muted-gold dark:hover:text-desaturated-purple font-bold uppercase transition-colors",children:"Contact"}),u.jsx(Cc,{})]}),u.jsxs("div",{className:"md:hidden flex items-center space-x-4",children:[u.jsx(Cc,{}),u.jsx("button",{onClick:S,className:"p-2","aria-label":c?"Close menu":"Open menu","aria-expanded":c,children:c?u.jsx(om,{size:24}):u.jsx($h,{size:24})})]})]}),c&&u.jsx("div",{className:"md:hidden bg-parchment dark:bg-midnight-blue border-t-2 border-dark-brown dark:border-soft-white",children:u.jsxs("div",{className:"flex flex-col p-4 space-y-4",children:[u.jsx(it,{to:"/",className:"font-bold uppercase",onClick:x,children:"Home"}),u.jsx(it,{to:"/about",className:"font-bold uppercase",onClick:x,children:"About"}),u.jsx("div",{className:"font-bold uppercase text-muted-gold dark:text-moonlight-blue",children:"Projects"}),u.jsx("div",{className:"pl-4 flex flex-col space-y-2 border-l-2 border-dark-brown dark:border-soft-white ml-2",children:Pc.map(C=>u.jsx(it,{to:C.path,className:"text-sm hover:text-muted-gold dark:hover:text-desaturated-purple",onClick:x,children:C.name},C.name))}),u.jsx(it,{to:"/contact",className:"font-bold uppercase",onClick:x,children:"Contact"})]})})]}),u.jsx("main",{className:"flex-grow",children:l}),u.jsxs("footer",{className:"bg-parchment dark:bg-midnight-blue border-t-4 border-dark-brown dark:border-soft-white py-8 mt-auto relative overflow-hidden",children:[u.jsxs("div",{className:"container mx-auto px-4 flex flex-col md:flex-row justify-between items-center",children:[u.jsxs("div",{className:"mb-4 md:mb-0",children:[u.jsx("h3",{className:"font-heading text-lg mb-2",children:"Birkan Ates"}),u.jsx("p",{className:"text-sm opacity-75",children:"Gameplay Programmer & Game Developer"})]}),u.jsxs("div",{className:"flex space-x-6",children:[u.jsx("a",{href:"https://www.linkedin.com/in/birkan-ates-b5a40b2ab/",target:"_blank",rel:"noopener noreferrer","aria-label":"LinkedIn",className:"p-2 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue rounded hover:bg-muted-gold dark:hover:bg-desaturated-purple transition-colors",children:u.jsx(Yc,{size:20})}),u.jsx("a",{href:"https://github.com/DullySkull",target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub",className:"p-2 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue rounded hover:bg-muted-gold dark:hover:bg-desaturated-purple transition-colors",children:u.jsx(Jc,{size:20})}),u.jsx("a",{href:"https://itch.io/profile/dullyskull",target:"_blank",rel:"noopener noreferrer","aria-label":"Itch.io",className:"p-2 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue rounded hover:bg-muted-gold dark:hover:bg-desaturated-purple transition-colors",children:u.jsx($o,{size:20})}),u.jsx("a",{href:"mailto:BillyAtes.Freelance@hotmail.com","aria-label":"Email",className:"p-2 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue rounded hover:bg-muted-gold dark:hover:bg-desaturated-purple transition-colors",children:u.jsx(ed,{size:20})})]})]}),u.jsxs("div",{className:"text-center mt-6 text-xs opacity-50",children:["© ",new Date().getFullYear()," Birkan Ates. All rights reserved."]})]})]})};function am(){const{pathname:l}=gn();return N.useEffect(()=>{window.scrollTo(0,0)},[l]),null}const Ac=({title:l,description:c,contributionSummary:s,image:p,link:g,time:S,engine:x,language:C,versionControl:k,imageFit:I="cover"})=>u.jsxs("div",{className:"group relative bg-parchment dark:bg-midnight-blue border-4 border-dark-brown dark:border-soft-white rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1",children:[u.jsxs("div",{className:"relative h-64 overflow-hidden border-b-4 border-dark-brown dark:border-soft-white bg-black/5 dark:bg-white/5",children:[u.jsx("img",{src:p,alt:l,className:`w-full h-full object-${I} transition-transform duration-500 group-hover:scale-110`}),u.jsx("div",{className:"absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"})]}),u.jsxs("div",{className:"p-6",children:[u.jsx("h3",{className:"text-2xl font-bold font-heading mb-2 uppercase text-dark-brown dark:text-soft-white",children:l}),u.jsx("p",{className:"text-sm mb-4 opacity-90 line-clamp-2",children:c}),s&&u.jsx("div",{className:"flex items-start gap-2 mb-4 text-sm font-bold text-dark-brown dark:text-soft-white bg-black/5 dark:bg-white/5 p-2 rounded-sm border-l-4 border-forest-green dark:border-moonlight-blue",children:u.jsx("span",{children:s})}),u.jsxs("div",{className:"flex flex-wrap gap-4 mb-6 text-xs font-bold uppercase tracking-wide opacity-80",children:[u.jsxs("div",{className:"flex items-center gap-1",children:[u.jsx(Xc,{size:14}),u.jsx("span",{children:S})]}),u.jsxs("div",{className:"flex items-center gap-1",children:[u.jsx($o,{size:14}),u.jsx("span",{children:x})]}),u.jsxs("div",{className:"flex items-center gap-1",children:[u.jsx(qc,{size:14}),u.jsx("span",{children:C})]}),u.jsxs("div",{className:"flex items-center gap-1",children:[u.jsx(Zc,{size:14}),u.jsx("span",{children:k})]})]}),u.jsxs(it,{to:g,className:"inline-flex items-center gap-2 px-6 py-2 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue font-bold uppercase hover:bg-muted-gold dark:hover:bg-desaturated-purple transition-colors rounded-sm",children:["Read More ",u.jsx(xh,{size:16})]})]})]}),lm="/BirkanAtesPortfolio/assets/queens-rush-new-2-BtahoDby.webp",sm="/BirkanAtesPortfolio/assets/queens-rush-home-8e-huZFm.webp",um="/BirkanAtesPortfolio/assets/whisper-header-KoysYX9L.webp",cm="/BirkanAtesPortfolio/assets/whisper-home-YXb6t_Ig.webp",dm="/BirkanAtesPortfolio/assets/plora-home-BzxyGAiU.webp",fm="/BirkanAtesPortfolio/assets/plora-header-3J6BqyMw.png",pm="/BirkanAtesPortfolio/assets/rogue-card-real-02KB1HGn.webp",hm="/BirkanAtesPortfolio/assets/td-main-menu-DGvSAqKR.webp",bc="/BirkanAtesPortfolio/assets/td-pcg-map-Dg7dTgdV.webp",Tc="/BirkanAtesPortfolio/assets/td-build-menu-s6nGRIfg.webp",mm="/BirkanAtesPortfolio/assets/td-placement-check-Di-LJcQ_.webp",gm="/BirkanAtesPortfolio/assets/td-resources-w0hDKir_.webp",$a="/BirkanAtesPortfolio/assets/td-base-soldiers-BTfHkS5Q.webp",Ec="/BirkanAtesPortfolio/assets/td-night-wave-Dr-CjVsr.webp",ym="/BirkanAtesPortfolio/assets/td-ai-combat-CIfl9KhP.webp",vm="/BirkanAtesPortfolio/assets/td-night-battle-DBXoZb_T.mp4",wm="/BirkanAtesPortfolio/assets/queens-rush-1-DHuu9McM.png",Sm="/BirkanAtesPortfolio/assets/queens-rush-2-DFPgauLO.png",xm="/BirkanAtesPortfolio/assets/queens-rush-3-DCEzsmFi.png",km="/BirkanAtesPortfolio/assets/queens-rush-4-BFU8YViQ.png",Cm="/BirkanAtesPortfolio/assets/queens-rush-5-BZNPIvFs.png",Pm="/BirkanAtesPortfolio/assets/whisper-gallery-1-3-Af1LG7.webp",Am="/BirkanAtesPortfolio/assets/whisper-gallery-2-BhFqp3H1.webp",bm="/BirkanAtesPortfolio/assets/whisper-gallery-3-BCYKuUNN.webp",Tm="/BirkanAtesPortfolio/assets/whisper-gallery-4-Dq02S0O_.webp",Em="/BirkanAtesPortfolio/assets/plora-gallery-1-Bg02jzs5.webp",Mm="/BirkanAtesPortfolio/assets/plora-gallery-2-CoXtbYfB.webp",Im="/BirkanAtesPortfolio/assets/plora-gallery-3-Buw3svRi.webp",Nm="/BirkanAtesPortfolio/assets/plora-gallery-4-BRL4zFcO.webp",Fm="/BirkanAtesPortfolio/assets/plora-gallery-5-aftAf0xW.webp",jm="/BirkanAtesPortfolio/assets/plora-gallery-6-3pV9utiM.webp",Dm="/BirkanAtesPortfolio/assets/plora-ui-1-DBHZLM-P.png",zm="/BirkanAtesPortfolio/assets/plora-ui-2-CSORiGz8.png",Rm="/BirkanAtesPortfolio/assets/plora-ui-3-D9R-UH_F.png",Lm="/BirkanAtesPortfolio/assets/plora-ui-4-D_8aPKDd.png",Bm="/BirkanAtesPortfolio/assets/plora-ui-showcase-BjZJdV-B.mp4",Um="/BirkanAtesPortfolio/assets/daggerbound-gallery-1-CsFSa-S3.webp",Gm="/BirkanAtesPortfolio/assets/daggerbound-gallery-2-A_o3do6Y.webp",Om="/BirkanAtesPortfolio/assets/daggerbound-gallery-3-BZXTrb5q.webp",_m="/BirkanAtesPortfolio/assets/daggerbound-gallery-4-DTa99LgI.webp",Vm="/BirkanAtesPortfolio/assets/daggerbound-header-DdCdM-kp.webp",Hm="/BirkanAtesPortfolio/assets/daggerbound-home-qZ32_iCd.webp",Xa="/BirkanAtesPortfolio/assets/cb-approach-BRU0VHtT.webp",qa="/BirkanAtesPortfolio/assets/cb-orbit-BingB5lC.webp",Mc="/BirkanAtesPortfolio/assets/cb-downtown-vAbs-zPm.webp",Ic="/BirkanAtesPortfolio/assets/cb-island-BnJGq9l6.webp",Wm="/BirkanAtesPortfolio/assets/cb-cinematic-BwP5CnSH.mp4",Km="/BirkanAtesPortfolio/assets/coop-hero-Bfe5Xh-C.webp",Za="/BirkanAtesPortfolio/assets/coop-header-CUbjde2w.webp",Nc="/BirkanAtesPortfolio/assets/coop-painted-CEgcLaAM.webp",Qm="/BirkanAtesPortfolio/assets/coop-showcase-BvG_vZQH.webp",$m="/BirkanAtesPortfolio/assets/coop-recipes-BqdwTfry.webp",Xm="/BirkanAtesPortfolio/assets/coop-settlement-B5TepBCz.webp",Fc="/BirkanAtesPortfolio/assets/coop-street-CwWQi7tJ.webp",jc="/BirkanAtesPortfolio/assets/oa-week-over-Dd2tQxJY.webp",Ja="/BirkanAtesPortfolio/assets/oa-attic-BAf9_7K0.webp",Dc="/BirkanAtesPortfolio/assets/oa-daily-box-B_8RhlCm.webp",nl="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2303200",_n=l=>`${nl}/${l}/ss_${l}.1920x1080.jpg`,rl=[{id:"darkswarm",title:"DarkSwarm",description:"DarkSwarm is a co-op multiplayer shooter by Bitfire Games. I worked on it as a gameplay programming intern while the game went through its closed alpha milestones.",contributionSummary:"Gameplay Programming Intern at Bitfire Games – Aiming, revive and respawn, extraction, enemy special attacks, Steam invites",image:`${nl}/library_hero.jpg`,homeImage:`${nl}/capsule_616x353.jpg`,gallery:[_n("e4100f040b63c803d377ada32f3bddbcda4d39f7"),_n("989f3027672a9ee2f0c83a79e5a74156e1d82060"),_n("a211e42b68645c22c08831ac25838cb4ded8aad6"),_n("408cfedd80a1c00de7d14f3db5f9bd09e46d137d"),_n("3939b913779f381b072efaeafa6b9ac9288faffe"),_n("022c67cb7a918d896199eae824d11cc25aacdec5")],time:"8 months",engine:"Unreal Engine 5",language:"C++ & Blueprint",versionControl:"Git (Fork)",externalLink:"https://store.steampowered.com/app/2303200/DarkSwarm/",internship:{company:"Bitfire Games",role:"Gameplay Programming Intern",period:"May 2026 – December 2026",note:"This was my internship. I worked in a team of around 20 developers on a commercial game. The source code and unreleased content belong to the studio, so this page describes my work without showing code. Images are the official DarkSwarm store images, © Bitfire Games."},contributions:["Aiming and aim assist","Death, bleed-out, revive and respawn","Extraction and dropship cinematics","Hero shot, result screen and skins","Enemy special attacks and stagger","Reactor Shield objective and level tools","Steam friend invites","Skill tree perks and player attributes (GAS)","Debug tools, console commands and editor tools"],techOverview:"Built in Unreal Engine 5 with C++ for gameplay systems and Blueprints for content. Almost everything I built had to work in multiplayer, on both the host and the clients, and had to hold up when players joined late or left in the middle of a mission. I started with small bug fixes and the player bleed-out system, and over eight months moved on to larger features that I carried from first version to playtested result. I used the Gameplay Ability System, StateTree for enemy AI, subsystems and events to connect systems, and data assets so designers could tune the game without a programmer.",deepDives:[{title:"Aiming and Aim Assist",content:`How the player character aims at the mouse cursor and at enemies. This was the system I changed most during the internship.

• Refactored the aiming component into a cleaner structure after code review, and moved tunable values into a settings asset.
• Added aim assist: snapping to a target inside a crowd, a smooth blend to the locked target, and no snapping when the player sweeps quickly across enemies.
• Fixed edge cases that made aiming feel wrong: a dead zone so the character does not spin when the cursor is on top of it, aiming next to walls, aiming up and down ramps, and keeping the last aim when the mouse leaves the game window.
• Made dual-wield (akimbo) weapons clamp their angles so they never cross each other, and pushed the weapon back with IK when the player stands against a wall.
• Added a free-aim mode for weapons that should not lock on, where the aim height comes from the ground under the cursor and the height of the enemy there.
• Used a gameplay tag from the dash and sprint abilities to make the character aim straight ahead during them, which stopped the weapons spinning.
• Built a debug panel and a data gatherer that draw trace lines and targets, which made the tuning possible.`},{title:"Death, Bleed-out, Revive and Respawn",content:`What happens when a player goes down, and every way they can come back.

• Set up bleed-out as health layers driven by data assets, with pause and resume, and connected player death to the Gameplay Ability System.
• Built respawning around a beacon, using a query to find valid spawn points, with a stand-up animation and health regeneration.
• Added spectating while dead, kill planes, and respawning on the best valid navmesh location.
• Handled the multiplayer rules: solo auto-revive, what happens when the last living player leaves, late joiners spawning in as dead players, and when the mission counts as failed.
• Made dead and evacuated players invisible to enemies so they stop being targeted.`},{title:"Extraction and Dropship Cinematics",content:`The start and the end of every mission: flying in, and getting out.

• Wrote the extraction component and moved extraction logic out of the game state into it, with events on the event subsystem for other systems to listen to.
• Built the dropship fly-in and fly-off sequences so they run correctly on the server and on every client, including blocking players from walking back into the ship.
• Fixed a long list of extraction bugs found in the closed alpha: falling through the floor, reviving inside the ship, dashing during evacuation, and the ship leaving at the wrong time.`},{title:"Hero Shot, Result Screen and Skins",content:`The squad line-up shown before a mission and on the result screen afterwards, with every player's character and weapon skins.

• Built the character line-up component that places each player and loads their class, loadout and cosmetics.
• Fixed characters appearing in a T-pose or without their skin: the line-up now loads the meshes, animation layers and skin presets in the background first, and the hero shot waits until that is finished.
• Made weapon skins show on every machine by replicating only the skin ID and letting each machine load and apply the skin itself.
• Moved the result screen characters to be spawned locally on each machine, with the host waiting until everyone has loaded.
• Added black-screen transitions so players never see a half-loaded level or result screen.`},{title:"Enemy Special Attacks and Stagger",content:`Three enemy types with their own signature attack (a tongue grab, a trap, and a charge that knocks players down), plus the stagger that lets players interrupt an enemy.

• Started with a grab component for one enemy, then reworked it into a single trap component that both trapping enemy types share.
• Moved the player side into the Gameplay Ability System as one "player trapped" ability, with a special attack component for the enemy side.
• Made the server decide who is trapped so only one player can be caught at a time, while the caught player sees it immediately through local prediction.
• Built the charge attack for the heavy enemy: a charge component, a knocked-down ability on the player, and the visual and sound effects.
• Built the stagger system: a montage per status effect, set up per enemy type in data, and a disabled state in the StateTree where the enemy holds still until the stagger ends.
• Gave each special attack its own StateTree with tasks and conditions, so the behaviour lives in the tree and not in C++ tick code.`},{title:"Reactor Shield Objective and Level Tools",content:`A mission objective, plus the tools level designers use to place it.

• Built the Reactor Shield objective: cables that break, radiation cores, a battery "chaos mode", world icons and a progress widget on the HUD.
• Wrote a reusable cable-snap component and spline tool so designers can lay cables and mark where they break.
• Built a lever-operated cannon with a charge and release step, and a projectile launcher with a visible trajectory.`},{title:"Steam Friend Invites",content:`Inviting friends and joining their game through Steam.

• Built the friend invite subsystem: sending and accepting invites, and an in-game popup for invites to a private game.
• Handled private lobbies with passwords, and launching the game from a Steam invite when it is not running yet.
• Tested and fixed it over several builds on Steam, since this cannot be tested fully inside the editor.`},{title:"Skill Tree Perks and Player Attributes",content:`The gameplay side of the skill tree: making the perks a player buys for their class actually change how the character plays.

• Merged the two player attribute sets into one and added a Gameplay Ability System attribute for every stat the skill tree can change.
• Extended the perk modifications component so each perk, defined as a data asset, either adds to a stat or multiplies it, and all of a player's perks are applied to the ability system as one gameplay effect.
• Connected the perks to the systems they affect: shield, ammo reserve, revive time and auto-revives, bleed-out time, stamina, hacking and repair speed, and damage taken from enemy projectiles.
• Added a debug panel that shows the live values and a console command that hands out perk points, so each perk could be tested quickly.`},{title:"Other Areas I Contributed To",content:`Systems owned by other programmers where I added features, fixed bugs or helped with integration.

• Enemy AI: StateTree tasks for ranged attacks and relocating, the alert and hearing component, and spawners that hatch enemies from pools and eggs.
• Procedural map generation: an add-on modifier system, end caps that reserve space, weighted sub-biomes, and logs that explain why a tile was rejected.
• Weapons, projectiles and damage: point-blank damage, tracers that stop where their pierce runs out, and server validation of client-reported hits.
• Environmental hazards: damage-over-time areas such as acid pools, decals and cracks.
• Loading screens and level travel: fades that stay in sync between server and clients.
• HUD and UI: revive and bleed-out UI, the extraction timer, objective widgets and world icons.
• Analytics and bug reporting: a heartbeat event, and player state and loadout attached to bug reports.
• Debug console and editor tools: commands to spawn enemies and respawn players, and a tool that syncs balancing data from Google Sheets into data assets.`},{title:"What I Learned",content:`• The Unreal Engine 5 pipeline: how C++ and Blueprints, the gameplay framework, data assets, level instances and animation Blueprints fit together, and testing packaged builds on Steam instead of only in the editor.
• Gameplay Ability System (GAS): abilities, attribute sets and gameplay tags for real features, and when a plain component is the simpler choice.
• Advanced C++ and code structure: one responsibility per class, components and interfaces instead of deep inheritance, and refactoring classes that grew too large. Code review taught me most of this.
• Subsystems and events used the right way: shared logic in the correct kind of subsystem, and systems connected through events so they do not depend on each other directly.
• Multiplayer and replication: what runs only on the server, what is replicated and what is predicted locally, with late joiners and disconnects in mind from the start.
• Asset loading and preloading: hard and soft references, loading assets in the background before they are needed, and sending only an ID over the network so each machine loads the asset itself.
• Data-driven design: tunable values in data assets and gameplay tags so designers can balance the game without a programmer.
• Game feel comes from iteration: aiming took dozens of small passes based on playtest feedback, and debug drawing made each pass quick.
• Working in a studio team: feature branches, pull requests, code review, a TeamCity build server, and building tools that save designers time.`}]},{id:"queens-rush",title:"Queens Rush",description:"Queens Rush is a third-person melee boss rush. You play as a fabulously buff drag queen invited to take part in the yearly Queens Rush Tournament. Fight themed bosses with mechanics inspired by Final Fantasy XIV, learn combo-based combat, and earn your place as the Ultimate Queen.",contributionSummary:"Gameplay Programmer – GameState, Cinematic tool, environment hazards, tutorial systems",image:lm,homeImage:sm,time:"7 weeks",engine:"Unreal Engine 5.4",language:"C++",versionControl:"Perforce",externalLink:"https://futuregames.itch.io/queens-rush",gallery:[wm,Sm,xm,km,Cm],video:"https://www.youtube.com/embed/gtPgqS8e6O4",contributions:["Game flow / state tracking: UGameStateManager","Cinematics pipeline: UCinematicManagerComponent","Tutorial system: UTutorialManagerComponent","Training dummy: ATrainingDummy","Environment switching: AEnvironmentManager","Boss hazards: Chess barrier activation + Bee honey puddles","Boss throwables: AThrowableSpawner"],techOverview:"Built in Unreal Engine 5.4, using C++ for core gameplay systems and Blueprint/UMG for designer-facing interaction. My work focused on game flow, cinematic transitions, tutorial structure, and boss-specific environment systems (hazards + throwables) to make each boss arena feel mechanically distinct.",deepDives:[{title:"Game Manager (GameStateManager)",content:"I implemented a lightweight UGameStateManager to track global game flow and provide a clean API for state transitions. It prevents duplicate transitions and logs state changes for debugging.",code:`void UGameStateManager::SetGameState(EGameState NewState)
{
    if (CurrentState != NewState)
    {
        CurrentState = NewState;
        UE_LOG(LogTemp, Log, TEXT("Game State changed to: %s"),
            *UEnum::GetValueAsString(NewState));
    }
}

EGameState UGameStateManager::GetCurrentState() const
{
    return CurrentState;
}`},{title:"CinematicManagerComponent",content:"I built UCinematicManagerComponent to handle boss intro cinematics, including skip support (keyboard + controller), disabling player input during playback, and cleanly handing off to environment + boss start.",code:`void UCinematicManagerComponent::SetupSkipInput()
{
    if (APlayerController* PC = UGameplayStatics::GetPlayerController(this, 0))
    {
        if (!PC->InputComponent)
        {
            PC->InputComponent = NewObject<UInputComponent>(PC, TEXT("CinematicSkipInputComp"));
            PC->InputComponent->RegisterComponent();
            PC->PushInputComponent(PC->InputComponent);
        }

        PC->InputComponent->BindKey(EKeys::Enter, IE_Pressed, this,
            &UCinematicManagerComponent::SkipCinematic);
        PC->InputComponent->BindKey(EKeys::Gamepad_FaceButton_Right, IE_Pressed, this,
            &UCinematicManagerComponent::SkipCinematic);
    }
}

void UCinematicManagerComponent::OnSequenceFinished()
{
    if (SequenceActor) { SequenceActor->Destroy(); SequenceActor = nullptr; }
    SequencePlayer = nullptr;

    if (APlayerController* PC = UGameplayStatics::GetPlayerController(GetWorld(), 0))
    {
        PC->SetCinematicMode(false, false, false, false, false);
        PC->SetInputMode(FInputModeGameOnly());
        PC->bShowMouseCursor = false;

        if (APawn* Pawn = PC->GetPawn()) { Pawn->EnableInput(PC); }
    }

    if (EnvironmentManager) { EnvironmentManager->ActivateEnvironmentForBoss(PendingBossIndex); }
    if (BossManager) { BossManager->StartBossByIndex(PendingBossIndex); }
}`},{title:"TutorialManagerComponent",content:"I built a step-based tutorial manager that drives UI instructions, tracks completion per step, and spawns throwables so the player can practice pickup/throw and combo interactions.",code:`void UTutorialManagerComponent::ShowNextInstruction()
{
    for (int32 i = 0; i < StepInstructions.Num(); ++i)
    {
        if (!bStepCompleted[i])
        {
            CurrentStep = static_cast<ETutorialStep>(i);
            if (TutorialWidget)
                TutorialWidget->SetInstructionText(StepInstructions[i]);
            return;
        }
    }

    CurrentStep = ETutorialStep::None;
    if (TutorialWidget)
    {
        TutorialWidget->SetInstructionText(FText::GetEmpty());
        TutorialWidget->EnableFinishButton();
    }
}

void UTutorialManagerComponent::OnThrowableDestroyed(AActor* DestroyedActor)
{
    ActiveThrowables.Remove(DestroyedActor);

    FTimerHandle TimerHandle;
    GetWorld()->GetTimerManager().SetTimer(
        TimerHandle, this,
        &UTutorialManagerComponent::SpawnOneThrowable,
        ThrowableRespawnDelay, false);
}`},{title:"Training Dummy (TrainingDummy)",content:"I created a training dummy that integrates with the tutorial system by detecting damage events and notifying the tutorial manager when the player completes the relevant combat step.",code:`void ATrainingDummy::OnTakeDamage(AActor* DamagedActor, float Damage,
    const UDamageType* DamageType, AController* InstigatedBy, AActor* DamageCauser)
{
    if (Damage <= 0.f || currentHealth <= 0.f) return;

    currentHealth -= Damage;

    if (TutorialManager)
    {
        const ETutorialStep Step = TutorialManager->GetCurrentStep();
        if (Step == ETutorialStep::Attack || Step == ETutorialStep::Throw)
        {
            TutorialManager->NotifyAttackDone();
        }
    }

    if (currentHealth <= 0.f)
    {
        HitCapsule->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        GetWorldTimerManager().SetTimer(TimerHandle_ResetHP, this,
            &ATrainingDummy::ResetHealth, 3.0f, false);
    }
}`},{title:"EnvironmentManager",content:"I implemented AEnvironmentManager to activate arena visuals and hazards per boss index. This keeps hazards decoupled from boss AI and ensures each arena resets cleanly when switching bosses.",code:`void AEnvironmentManager::ActivateEnvironmentForBoss(int32 BossIndex)
{
    DeactivateAllEnvironments();

    switch (BossIndex)
    {
    case 0: // Chess
        SetActorsVisibility(ChessEnvironmentActors, true);
        SetPostProcessVolumesActive(ChessPostProcessVolumes, true);
        if (IsValid(ChessQueenSpawner)) { ChessQueenSpawner->SpawnBarrier(); }
        break;

    case 1: // Bee
        SetActorsVisibility(BeeEnvironmentActors, true);
        SetPostProcessVolumesActive(BeePostProcessVolumes, true);
        for (UHoneyPuddleComponent* Comp : CachedHoneyPuddleComponents)
            if (IsValid(Comp)) { Comp->SpawnHoneyPuddles(); }
        break;
    }
}`},{title:"ThrowableSpawner",content:"I built AThrowableSpawner to spawn boss-specific throwable sets using a map keyed by boss index. It controls spawn timing, maximum concurrent items, and cleans up throwables when switching fights.",code:`void AThrowableSpawner::SetThrowableClassesForBoss(int32 BossIndex)
{
    ClearSpawnedThrowables();

    if (BossThrowableClasses.Contains(BossIndex))
    {
        CurrentThrowableClasses = BossThrowableClasses[BossIndex].Throwables;
        UE_LOG(LogTemp, Log, TEXT("ThrowableSpawner: Updated throwable classes for BossIndex %d"), BossIndex);
        ResetSpawnTimer();
    }
}

void AThrowableSpawner::SpawnThrowable()
{
    if (SpawnedThrowables.Num() >= MaxConcurrentThrowables)
    {
        ResetSpawnTimer();
        return;
    }

    const int32 RandomIndex = FMath::RandRange(0, CurrentThrowableClasses.Num() - 1);
    TSubclassOf<AActor> SelectedClass = CurrentThrowableClasses[RandomIndex];

    AActor* Spawned = GetWorld()->SpawnActor<AActor>(
        SelectedClass, GetRandomSpawnLocation(), FRotator::ZeroRotator);

    if (Spawned)
    {
        SpawnedThrowables.Add(Spawned);
        Spawned->OnDestroyed.AddDynamic(this, &AThrowableSpawner::OnThrowableDestroyed);
    }

    ResetSpawnTimer();
}`},{title:"Level Hazards (Honey Puddle)",content:"For the Bee Queen arena, I implemented honey puddles that slow the player on overlap. The system tracks original speeds per character and restores them safely on exit and on actor cleanup.",code:`void AHoneyPuddle::OnOverlapBegin(UPrimitiveComponent*, AActor* OtherActor,
    UPrimitiveComponent*, int32, bool, const FHitResult&)
{
    if (ACharacter* Char = Cast<ACharacter>(OtherActor))
    {
        if (UCharacterMovementComponent* MoveComp = Char->GetCharacterMovement())
        {
            if (!OverlappingCharacters.Contains(Char))
            {
                const float OriginalSpeed = MoveComp->MaxWalkSpeed;
                OverlappingCharacters.Add(Char, OriginalSpeed);
                MoveComp->MaxWalkSpeed = OriginalSpeed * SlowSpeedMultiplier;
            }
        }
    }
}

void AHoneyPuddle::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    for (auto& Elem : OverlappingCharacters)
    {
        if (ACharacter* Char = Elem.Key)
            if (auto* MoveComp = Char->GetCharacterMovement())
                MoveComp->MaxWalkSpeed = Elem.Value;
    }
    OverlappingCharacters.Empty();

    Super::EndPlay(EndPlayReason);
}`}]},{id:"whisper-of-seasons",title:"Whisper of Seasons",description:"Whisper of Seasons is a serene adventure game about harmony, connection, and the beauty of a world discovering its voice once more.",contributionSummary:"Gameplay & Systems Programmer – AI behaviours, gameplay tools, Puzzle",image:um,homeImage:cm,time:"4 weeks",engine:"Unreal Engine 5.4",language:"C++",versionControl:"Perforce",externalLink:"https://dullyskull.itch.io/whisper-of-seasons",gallery:[Pm,Am,bm,Tm],video:"https://www.youtube.com/embed/QwHXWaCSoDk",contributions:["Modular environmental puzzle system (Zen Garden)","Dynamic wildlife spawning & AI","Boids-based flocking simulation (Fish)","Companion AI system (Fox)","Procedural-content-aware design"],techOverview:"Built in Unreal Engine 5.4, using C++ for all core gameplay, AI, and simulation systems, with Blueprints used only for designer-facing configuration and iteration. My work focused on procedural gameplay systems, environmental puzzles, wildlife AI, boids-based flocking simulation, and companion AI, all designed to work reliably in a procedurally generated world.",deepDives:[{title:"Zen Garden Puzzle System",content:"I implemented a modular environmental puzzle system inspired by Zen garden mechanics. The puzzle is designed to function independently of level layout, making it safe to use in procedurally generated environments.",code:`// ZenGardenPuzzle.cpp
// The puzzle actor acts as the single source of truth.
// It auto-registers nearby stones and snap points so the puzzle
// can be placed safely in procedurally generated areas.

void AZenGardenPuzzle::GatherPartsIfNeeded()
{
    if (!bAutoRegisterInRadius) return;

    const FVector Center = GetActorLocation();
    const float RadiusSq = AutoRegisterRadius * AutoRegisterRadius;

    TArray<AActor*> FoundStones;
    TArray<AActor*> FoundSockets;

    UGameplayStatics::GetAllActorsOfClass(this, AZenStone::StaticClass(), FoundStones);
    UGameplayStatics::GetAllActorsOfClass(this, AZenSnapPoint::StaticClass(), FoundSockets);

    Stones.Empty();
    for (AActor* A : FoundStones)
        if (A && FVector::DistSquared(Center, A->GetActorLocation()) <= RadiusSq)
            Stones.Add(Cast<AZenStone>(A));

    SnapPoints.Empty();
    for (AActor* A : FoundSockets)
        if (A && FVector::DistSquared(Center, A->GetActorLocation()) <= RadiusSq)
            SnapPoints.Add(Cast<AZenSnapPoint>(A));
}

// ZenGardenPuzzle.cpp
// Puzzle completion is validated by checking the occupancy
// state of each snap point. No stone logic is handled here,
// keeping responsibilities clearly separated.

bool AZenGardenPuzzle::IsPuzzleComplete() const
{
    for (auto Sock : SnapPoints)
        if (!Sock.IsValid() || !Sock->IsOccupied())
            return false;

    return true;
}

// ZenSnapPoint.cpp
// Snap points are responsible for validating and tracking
// whether a stone is placed correctly. Once occupied, they
// notify the owning puzzle to re-check completion state.

void AZenSnapPoint::Occupy(AZenStone* Stone)
{
    Occupant = Stone;
    NotifyPuzzle();
}

// ZenStone.cpp
// When the player releases a stone, it evaluates all nearby
// snap points and chooses the closest valid one within range.
// The stone never decides puzzle completion — it only snaps.

void AZenStone::EndGrab(bool bForceDrop)
{
    if (!bIsHeld) return;

    AZenSnapPoint* Target = nullptr;
    TArray<AActor*> Overlaps;
    SnapProbe->GetOverlappingActors(Overlaps, AZenSnapPoint::StaticClass());

    float BestDistanceSq = TNumericLimits<float>::Max();
    for (AActor* A : Overlaps)
    {
        AZenSnapPoint* S = Cast<AZenSnapPoint>(A);
        if (S && S->CanAcceptStone(this))
        {
            float DistSq = FVector::DistSquared(GetActorLocation(), S->GetAnchorLocation());
            if (DistSq < BestDistanceSq)
            {
                BestDistanceSq = DistSq;
                Target = S;
            }
        }
    }

    if (Target)
        SnapToSocket(Target);

    bIsHeld = false;
    SetActorTickEnabled(false);
}`},{title:"Wildlife Spawning & Animal AI",content:"I implemented a dynamic wildlife system that populates the world without relying on hand-placed actors. It includes a WildLifeSpawner for population logic and specific AI controllers for different animals.",code:`// WILDLIFE SPAWNING & ANIMAL AI

// STREAMING: Only keep nearby cells active (scales to large worlds)
void AWildLifeSpawner::Tick(float DeltaSeconds)
{
	// Update at fixed intervals to avoid heavy work every frame.
	TimeSinceLastUpdate += DeltaSeconds;
	if (TimeSinceLastUpdate < UpdateInterval) return;
	TimeSinceLastUpdate = 0.f;

	UpdateStreaming();
}

void AWildLifeSpawner::UpdateStreaming()
{
	// Convert player position to a grid cell.
	const FCellCoord PlayerCell = WorldToCell(PlayerPawn->GetActorLocation());

	// Build the set of "wanted" cells in range of the player.
	TSet<FCellCoord> WantedCells;
	for (int32 dx = -ActiveRadiusCells; dx <= ActiveRadiusCells; ++dx)
	for (int32 dy = -ActiveRadiusCells; dy <= ActiveRadiusCells; ++dy)
	{
		const FCellCoord C(PlayerCell.X + dx, PlayerCell.Y + dy);
		if (IsWithinActiveRadius(PlayerCell, C))
			WantedCells.Add(C);
	}

	// Ensure wanted cells exist + have animals.
	for (const FCellCoord& C : WantedCells)
	{
		EnsureCellInitialized(C);
		SpawnMissingForCell(C);
	}

	// Despawn cells far away and save their state.
	DespawnFarCells(WantedCells, PlayerCell);
}

// DETERMINISTIC CELL GENERATION: Herds/groups are generated from Seed + Cell
void AWildLifeSpawner::EnsureCellInitialized(const FCellCoord& C)
{
	FWildlifeCellData& Cell = Cells.FindOrAdd(C);
	if (Cell.bInitialized) return;

	// Deterministic RNG per cell => stable PCG behavior.
	FRandomStream RNG;
	RNG.Initialize(HashCombine(BaseSeed, HashCombine(::GetTypeHash(C.X), ::GetTypeHash(C.Y))));

	GenerateCellWithHerds(C, Cell, RNG);

	// Save the initial snapshot so re-enter behavior is consistent.
	Cell.InitialAnimals = Cell.SavedAnimals;
	Cell.bInitialized = true;
}

void AWildLifeSpawner::GenerateCellWithHerds(const FCellCoord& C, FWildlifeCellData& Cell, FRandomStream& RNG)
{
	// Herd system:
	// - Season filtering
	// - Group count per cell
	// - Group center + members spread in radius
	int32 Remaining = MaxAnimalsPerCell;
	TArray<FWildlifeSavedAnimal> Generated;

	for (const FHerdDefinition& Herd : Herds)
	{
		if (!HerdAllowedInSeason(Herd) || Herd.Species.Num() == 0) continue;

		const int32 Groups = RNG.RandRange(Herd.MinGroupsPerCell, Herd.MaxGroupsPerCell);

		for (int32 g = 0; g < Groups && Remaining > 0; ++g)
		{
			FTransform GroupCenterXf;
			if (!FindValidSpawnTransform(CellToWorldCenter(C), RNG, GroupCenterXf))
				continue;

			const int32 Count = RNG.RandRange(Herd.MinGroupSize, Herd.MaxGroupSize);

			for (int32 i = 0; i < Count && Remaining > 0; ++i)
			{
				FTransform MemberXf;
				FindValidSpawnNear(GroupCenterXf.GetLocation(), Herd.GroupRadius, RNG, MemberXf);

				// Guarantee the member stays in the intended cell.
				if (!(WorldToCell(MemberXf.GetLocation()) == C)) continue;

				FWildlifeSavedAnimal A;
				A.Class = PickRandomFrom(Herd.Species, RNG);
				A.Transform = MemberXf;
				A.LocalId = Generated.Num();

				if (IsValid(A.Class))
				{
					Generated.Add(A);
					--Remaining;
				}
			}
		}
	}

	Cell.SavedAnimals = MoveTemp(Generated);
}

// PLACEMENT VALIDATION: Ground trace + slope limit + optional nav projection
bool AWildLifeSpawner::FindValidSpawnTransform(const FVector& CellCenter, FRandomStream& RNG, FTransform& OutXform) const
{
	// Tries multiple candidates inside the cell until we find valid ground.
	for (int32 i = 0; i < MaxLocationTries; ++i)
	{
		FVector Candidate(CellCenter.X + RNG.FRandRange(-CellSize * 0.5f, CellSize * 0.5f),
		                  CellCenter.Y + RNG.FRandRange(-CellSize * 0.5f, CellSize * 0.5f),
		                  CellCenter.Z + TraceHeight);

		FVector GroundLoc, GroundNormal;
		if (!ProjectToGround(Candidate, GroundLoc, GroundNormal)) continue;

		// Reject steep slopes.
		if (GroundNormal.Z < MinGroundNormalZ) continue;

		// Ensure reachable nav location (optional).
		FVector FinalLoc = GroundLoc;
		if (bRequireNavLocation && !NavProjectIfNeeded(FinalLoc, FinalLoc)) continue;

		OutXform = FTransform(FRotator::ZeroRotator, FinalLoc);
		return true;
	}
	return false;
}

// SPAWN + AI SAFETY: Ensure controller + movement mode after spawn
void AWildLifeSpawner::SpawnMissingForCell(const FCellCoord& C)
{
	FWildlifeCellData& Cell = Cells.FindOrAdd(C);

	for (FWildlifeSavedAnimal& S : Cell.SavedAnimals)
	{
		// Spawn until Live count matches saved data for the cell.
		if (Cell.LiveAnimals.Num() >= Cell.SavedAnimals.Num()) break;
		if (!IsValid(S.Class)) continue;

		FActorSpawnParameters Params;
		Params.SpawnCollisionHandlingOverride =
			ESpawnActorCollisionHandlingMethod::AdjustIfPossibleButAlwaysSpawn;

		APawn* NewAnimal = GetWorld()->SpawnActor<APawn>(S.Class, S.Transform, Params);
		if (!NewAnimal) continue;

		// Ensure the pawn is possessed and can move right away.
		if (bForceSpawnDefaultController && !NewAnimal->GetController())
			NewAnimal->SpawnDefaultController();

		if (bForceCharacterWalking)
			if (ACharacter* AsChar = Cast<ACharacter>(NewAnimal))
				if (UCharacterMovementComponent* Move = AsChar->GetCharacterMovement())
					if (Move->MovementMode == MOVE_None)
						Move->SetMovementMode(MOVE_Walking);

		// Track in live set; removed on destroy.
		NewAnimal->OnDestroyed.AddUniqueDynamic(this, &AWildLifeSpawner::OnAnimalDestroyed);
		Cell.LiveAnimals.Add(NewAnimal);
	}
}

// ANIMAL AI EXAMPLE A: Bunny “brain” state machine + threat reaction
void ABunnyAIController::Tick(float dt)
{
	// Bunny AI is a lightweight state machine:
	// Idle -> Explore -> Forage -> Sleep, with interrupt to Flee when threatened.
	UpdateStateFromThreat(dt);
	DriveState(dt);
}

void ABunnyAIController::OnPerceptionUpdated(AActor* Actor, FAIStimulus Stimulus)
{
	// Treat actors tagged "Predator" as threats.
	if (Actor && Actor->ActorHasTag(TEXT("Predator")) && Stimulus.WasSuccessfullySensed())
	{
		LastThreat = Actor;
		ThreatLevel = 1.f;
	}
}

void ABunnyAIController::MoveSmartTo(const FVector& Target, float dt)
{
	// Hybrid movement:
	// - NavMesh pathing when possible
	// - Fallback steering when off-nav (keeps behavior stable in uneven terrain/PCG)
	FNavLocation OnNav;
	const UNavigationSystemV1* Nav = UNavigationSystemV1::GetCurrent(GetWorld());

	if (Nav && Nav->ProjectPointToNavigation(Target, OnNav))
	{
		MoveToLocation(OnNav.Location, 50.f, true, true, true, false, 0);
	}
	else if (Bunny)
	{
		Bunny->SteeringFallbackTo(Target, dt);
	}
}

// ANIMAL AI EXAMPLE B: Doe perception flee + herd panic propagation
void ADoeAIController::OnTargetPerceptionUpdated(AActor* Actor, FAIStimulus Stimulus)
{
	// Doe flees from the player when sight senses the player successfully.
	if (!Stimulus.WasSuccessfullySensed()) return;
	if (!IsPlayerActor(Actor)) return;

	BeginFleeFrom(Actor->GetActorLocation());
}

void ADoeAIController::BeginFleeFrom(const FVector& ThreatLocation)
{
	// Run away + alert nearby does so they flee too.
	const FVector SelfLoc = ControlledPawn->GetActorLocation();
	const FVector AwayDir = (SelfLoc - ThreatLocation).GetSafeNormal2D();
	const FVector Desired = SelfLoc + AwayDir * FleeDistance;

	FVector Dest;
	if (!FindRandomReachablePosition(Desired, 400.f, Dest)) return;

	BroadcastPanic(ThreatLocation);
	MoveToLocation(Dest, AcceptanceRadius, true, true, true, false, nullptr, true);
}`},{title:"Boids & Flocking Simulation",content:"I implemented a boid-based flocking system for aquatic life, creating emergent behavior rather than scripted paths. It includes a FishFlockManager, FishBoidSettings, and WaterFlockVolume.",code:`// BOIDS & FLOCKING SIMULATION

// DATA MODEL: Each fish is a lightweight agent + HISM instance bookkeeping
USTRUCT()
struct FBoidAgent
{
	// Each fish has only what the simulation needs (position + velocity).
	// Rendering is done via instancing (InstanceIdx + MatIdx), not individual actors.
	FVector Pos = FVector::ZeroVector;
	FVector Vel = FVector::ZeroVector;

	int32 InstanceIdx = -1;
	int32 MatIdx = 0;
};

// PERFORMANCE: Spatial hash grid for neighbors (fast flocking at 500+ agents)
void AFishFlockManager::BuildGrid()
{
	// Grid maps cell coord -> list of agent indices.
	// CellSize ~= NeighborRadius so we only check local cells (27 offsets).
	Grid.Reset();

	for (int32 i = 0; i < Agents.Num(); ++i)
	{
		const FVector P = Agents[i].Pos;
		const FIntVector Cell(
			FMath::FloorToInt(P.X / CellSize),
			FMath::FloorToInt(P.Y / CellSize),
			FMath::FloorToInt(P.Z / CellSize)
		);

		Grid.FindOrAdd(Cell).Add(i);
	}
}

// BOID STEERING: Cohesion + Alignment + Separation (emergent movement)
FVector AFishFlockManager::BoidSteer_Grid(int32 Index) const
{
	const FBoidAgent& A = Agents[Index];

	// Accumulate neighbor info from nearby grid cells instead of scanning every fish.
	FVector CohesionSum = FVector::ZeroVector;
	FVector AlignmentSum = FVector::ZeroVector;
	FVector SeparationSum = FVector::ZeroVector;
	int32 NeighborCount = 0;

	const FIntVector MyCell(
		FMath::FloorToInt(A.Pos.X / CellSize),
		FMath::FloorToInt(A.Pos.Y / CellSize),
		FMath::FloorToInt(A.Pos.Z / CellSize)
	);

	for (const FIntVector& Off : NeighborCellOffsets) // 27 cells
	{
		const FIntVector C = MyCell + Off;
		const TArray<int32>* Indices = Grid.Find(C);
		if (!Indices) continue;

		for (int32 j : *Indices)
		{
			if (j == Index) continue;
			const FBoidAgent& B = Agents[j];

			const FVector To = B.Pos - A.Pos;
			const float DistSq = To.SizeSquared();
			if (DistSq > NeighborRadius * NeighborRadius) continue;

			// Cohesion: steer toward center of neighbors
			CohesionSum += B.Pos;

			// Alignment: steer toward average neighbor velocity
			AlignmentSum += B.Vel;

			// Separation: push away from very close neighbors
			if (DistSq < SeparationRadius * SeparationRadius && DistSq > 1.f)
				SeparationSum -= To / FMath::Sqrt(DistSq);

			NeighborCount++;
		}
	}

	if (NeighborCount <= 0)
	{
		// No neighbors nearby => wander/goal or bounds is what drives motion.
		return FVector::ZeroVector;
	}

	const FVector CohesionDir = ((CohesionSum / NeighborCount) - A.Pos).GetSafeNormal();
	const FVector AlignmentDir = (AlignmentSum / NeighborCount).GetSafeNormal();
	const FVector SeparationDir = SeparationSum.GetSafeNormal();

	// Combine weighted steering.
	FVector Steer =
		CohesionDir * CohesionWeight +
		AlignmentDir * AlignmentWeight +
		SeparationDir * SeparationWeight;

	return Steer;
}

// KINEMATICS: Clamp acceleration + speed to keep fish motion stable
FVector AFishFlockManager::LimitVector(const FVector& V, float MaxLen)
{
	// Utility used to clamp acceleration and velocity magnitudes.
	const float LenSq = V.SizeSquared();
	if (LenSq <= MaxLen * MaxLen) return V;
	return V.GetSafeNormal() * MaxLen;
}

// WORLD CONSTRAINTS: Water volume clamp (keeps fish inside playable water)
bool AWaterFlockVolume::ConstrainInside(FVector& InOutPoint) const
{
	// Keeps simulated fish inside a water box (expanded inward to avoid edge jitter).
	const FBox Box = Bounds->Bounds.GetBox().ExpandBy(FVector(-10.f));

	InOutPoint.X = FMath::Clamp(InOutPoint.X, Box.Min.X, Box.Max.X);
	InOutPoint.Y = FMath::Clamp(InOutPoint.Y, Box.Min.Y, Box.Max.Y);
	InOutPoint.Z = FMath::Clamp(InOutPoint.Z, Box.Min.Z, Box.Max.Z);

	return true;
}

float AWaterFlockVolume::GetSurfaceZ() const
{
	// Supports fixed water surface height (designer control).
	if (bUseFixedSurfaceZ) return SurfaceZ;
	return Bounds ? Bounds->GetComponentLocation().Z : 0.f;
}

// DESIGNER-FACING SETTINGS: Boid tuning as a DataAsset
UCLASS(BlueprintType)
class UFishBoidSettings : public UDataAsset
{
	// Settings object allows designers to tune flock feel without touching code.
	// Also supports performance limits (MaxAgentsUpdatedPerFrame) and LOD distances.
public:
	float CohesionWeight = 0.8f;
	float AlignmentWeight = 0.6f;
	float SeparationWeight = 1.2f;
	float NeighborRadius = 350.f;
	float MaxSpeed = 280.f;

	int32 MaxAgentsUpdatedPerFrame = 800;
};

// TOOLING: Editor marker generation along water edge spline
#if WITH_EDITOR
void AWaterEdgePath::BuildMarkers()
{
	// Generates evenly spaced marker points along a spline (with jitter + bank offset).
	// Used for debugging / placement / potential fish feeding or boundary logic.
	MarkerPoints.Reset();
	MarkerViz->ClearInstances();

	const float SplineLen = Spline->GetSplineLength();
	const int32 Steps = FMath::Max(1, FMath::FloorToInt(SplineLen / FMath::Max(PointSpacing, 5.f)));

	for (int32 i = 0; i <= Steps; i++)
	{
		const float Dist = (SplineLen * i) / Steps;
		const FVector Pos = Spline->GetLocationAtDistanceAlongSpline(Dist, ESplineCoordinateSpace::World);

		const FVector Tangent = Spline->GetTangentAtDistanceAlongSpline(Dist, ESplineCoordinateSpace::World).GetSafeNormal();
		const FVector Right = FVector(-Tangent.Y, Tangent.X, 0.f).GetSafeNormal();

		// BankOffset pushes points slightly into the water + jitter adds organic variation.
		const FVector J(FMath::FRandRange(-Jitter, Jitter), FMath::FRandRange(-Jitter, Jitter), 0.f);
		const FVector P = Pos + Right * BankOffset + J;

		MarkerPoints.Add(P);

		if (MarkerMesh)
			MarkerViz->AddInstance(FTransform(FRotator::ZeroRotator, P, FVector(0.25f)));
	}

	MarkerViz->MarkRenderStateDirty();
}
#endif`},{title:"Companion AI System (Fox)",content:"I implemented a companion AI system designed to feel alive and supportive without requiring direct player control. It features clear separation between character and AI logic, waypoint-based navigation, and predictable behavior.",code:`// COMPANION AI SYSTEM (FOX)

// FoxWaypoint: simple “interaction radius” marker used as world guidance points
AFoxWaypoint::AFoxWaypoint()
{
	PrimaryActorTick.bCanEverTick = false;

	// Visual-only sphere so designers can see the waypoint radius in editor.
	RadiusViz = CreateDefaultSubobject<USphereComponent>(TEXT("SphereComponent"));
	SetRootComponent(RadiusViz);

	RadiusViz->InitSphereRadius(InteractionRadius);
	RadiusViz->SetCollisionEnabled(ECollisionEnabled::NoCollision);
}

// FoxCharacter: character holds designer-set collectables list, AI auto-possesses
AFoxCharacter::AFoxCharacter()
{
	// Guarantees the FoxAIController possesses the fox when placed/spawned.
	AIControllerClass = AFoxAIController::StaticClass();
	AutoPossessAI = EAutoPossessAI::PlacedInWorldOrSpawned;

	// Movement tuned for AI-driven companion movement (smooth + non-snappy).
	bUseControllerRotationYaw = false;
	if (UCharacterMovementComponent* Move = GetCharacterMovement())
	{
		Move->bOrientRotationToMovement = true;
		Move->MaxWalkSpeed = 400.f;
	}
}

void AFoxCharacter::BeginPlay()
{
	Super::BeginPlay();

	// Enables local avoidance so the fox slides around obstacles/characters.
	if (UCharacterMovementComponent* Move = GetCharacterMovement())
	{
		Move->SetAvoidanceEnabled(true);
	}
}

// FoxAIController: main behavior loop via timers (cheap + predictable)
void AFoxAIController::BeginPlay()
{
	Super::BeginPlay();

	// Timer-driven updates keep behavior consistent and avoid heavy Tick logic.
	GetWorldTimerManager().SetTimer(LeadTimer,  this, &AFoxAIController::TickLead,             UpdateInterval, true, 0.2f);
	GetWorldTimerManager().SetTimer(WanderTimer,this, &AFoxAIController::PickNewWanderTarget,  WanderRefreshInterval, true, 0.1f);
	GetWorldTimerManager().SetTimer(StillCheckTimer,this,&AFoxAIController::TickCheckPlayerStill, StillCheckInterval, true, 0.2f);
	GetWorldTimerManager().SetTimer(StuckCheckTimer,this,&AFoxAIController::CheckIfStuckOrTooFar, StuckCheckInterval, true, 1.0f);

	// Cache original materials so teleport dissolve can temporarily override them.
	if (APawn* Fox = GetPawn())
	{
		if (USkeletalMeshComponent* Mesh = Fox->FindComponentByClass<USkeletalMeshComponent>())
		{
			for (int32 i = 0; i < Mesh->GetNumMaterials(); i++)
				OriginalFoxMaterials.Add(Mesh->GetMaterial(i));
		}
		LastStuckCheckPosition = Fox->GetActorLocation();
	}
}

// Lead Behavior: compute a destination in front of player toward waypoint + wander offset
void AFoxAIController::TickLead()
{
	APawn* Fox = GetPawn();
	if (!Fox) return;

	// When teleporting, we only drive dissolve + anim updates (no movement).
	if (bIsTeleporting)
	{
		TickTeleportDissolve();
		UpdateAnimBP();
		return;
	}

	// Rest flow overrides normal movement until we reach the rest spot.
	if (bMovingToRest)
	{
		const float Dist = FVector::Dist(Fox->GetActorLocation(), RestTargetLocation);
		if (Dist > 100.f) MoveToLocation(RestTargetLocation, 10.f, true);
		else ArriveAtRestTarget();

		UpdateAnimBP();
		return;
	}

	// Fully resting = freeze movement, keep animations updated.
	if (bIsResting)
	{
		if (UCharacterMovementComponent* Move = Fox->FindComponentByClass<UCharacterMovementComponent>())
		{
			Move->StopMovementImmediately();
			Move->SetMovementMode(MOVE_None);
		}
		UpdateAnimBP();
		return;
	}

	// Smooth wander offset so companion doesn’t jitter side-to-side.
	CurrentWander = FMath::Vector2DInterpTo(CurrentWander, TargetWander, UpdateInterval, WanderLerpSpeed);

	FVector Dest;
	if (!ComputeLeadPoint(Dest)) return;

	// MoveTo keeps navigation robust, AcceptableRadius prevents micro-corrections.
	MoveToLocation(Dest, AcceptableRadius, true);

	UpdateAnimBP();
}

bool AFoxAIController::ComputeLeadPoint(FVector& OutPoint)
{
	ACharacter* Player = UGameplayStatics::GetPlayerCharacter(GetWorld(), 0);
	APawn* Fox = GetPawn();
	if (!Player || !Fox) return false;

	const FVector PlayerLoc = Player->GetActorLocation();

	// Default lead direction = player forward.
	// If we have a waypoint, lead direction becomes "player -> waypoint".
	FVector DirToGoal = Player->GetActorForwardVector();
	if (TargetWaypoint)
	{
		const FVector ToWp = TargetWaypoint->GetActorLocation() - PlayerLoc;
		if (!ToWp.IsNearlyZero()) DirToGoal = ToWp.GetSafeNormal();
	}

	// Build a stable right vector on ground plane for lateral offsets.
	const FVector Up = FVector::UpVector;
	FVector Right = FVector::CrossProduct(Up, DirToGoal).GetSafeNormal();
	if (Right.IsNearlyZero()) Right = FVector::RightVector;

	FVector Desired;

	// Playful mode = orbit around player to add personality.
	if (bIsPlayful)
	{
		OrbitAngleDeg += OrbitAngularSpeedDeg * UpdateInterval;
		const float A = FMath::DegreesToRadians(OrbitAngleDeg);

		const FVector OrbitOffset =
			DirToGoal * FMath::Cos(A) * OrbitRadius +
			Right     * FMath::Sin(A) * OrbitRadius;

		Desired = PlayerLoc + OrbitOffset;
		TryPlayfulJump();
	}
	else
	{
		// Normal mode = stay in front of player, plus smoothed wander offsets.
		Desired = PlayerLoc + DirToGoal * LeadDistance;
		Desired += DirToGoal * CurrentWander.X;
		Desired += Right     * CurrentWander.Y;
	}

	// Leash keeps fox from drifting too far from player (avoids losing companion).
	{
		const FVector Offset = Desired - PlayerLoc;
		const float Dist = Offset.Size();
		if (Dist > MaxLeash && Dist > KINDA_SMALL_NUMBER)
			Desired = PlayerLoc + (Offset / Dist) * MaxLeash;
	}

	// Project to NavMesh so MoveTo always gets a valid reachable point.
	if (UNavigationSystemV1* Nav = UNavigationSystemV1::GetCurrent(GetWorld()))
	{
		FNavLocation Projected;
		if (Nav->ProjectPointToNavigation(Desired, Projected, NavQueryExtent))
		{
			Desired = Projected.Location;
		}
		else
		{
			// Fallback around the goal direction if projection fails.
			const FVector TryA = PlayerLoc + (DirToGoal + Right).GetSafeNormal() * FMath::Min(LeadDistance, MaxLeash);
			const FVector TryB = PlayerLoc + (DirToGoal - Right).GetSafeNormal() * FMath::Min(LeadDistance, MaxLeash);

			if (Nav->ProjectPointToNavigation(TryA, Projected, NavQueryExtent)) Desired = Projected.Location;
			else if (Nav->ProjectPointToNavigation(TryB, Projected, NavQueryExtent)) Desired = Projected.Location;
			else Desired = PlayerLoc; // stand by player as last resort
		}
	}

	OutPoint = Desired;
	return true;
}

// Player-idle personality: cycle into Rest or Playful if player stands still
void AFoxAIController::TickCheckPlayerStill()
{
	ACharacter* Player = UGameplayStatics::GetPlayerCharacter(GetWorld(), 0);
	if (!Player) return;

	const bool bStanding = Player->GetVelocity().Size2D() < PlayerStillSpeedThreshold;

	// When player is idle, we start a periodic “still cycle” (rest or playful).
	if (bStanding)
	{
		if (!GetWorldTimerManager().IsTimerActive(StillCycleTimer))
		{
			GetWorldTimerManager().SetTimer(
				StillCycleTimer, this, &AFoxAIController::OnStillCycle,
				StillCyclePeriod, true, StillCyclePeriod);
		}
	}
	else
	{
		// Player moved => stop idle behavior immediately.
		GetWorldTimerManager().ClearTimer(StillCycleTimer);
		if (bIsPlayful) EndPlayful();
		if (bIsResting || bMovingToRest) { bMovingToRest = false; WakeUpFromRest(); }
	}
}

void AFoxAIController::OnStillCycle()
{
	if (bIsPlayful || bIsResting) return;

	// Randomize between resting and playful burst for variety.
	if (FMath::FRand() < 0.5f)
	{
		StartResting();
	}
	else
	{
		bIsPlayful = true;
		OrbitAngleDeg = 0.f;
		GetWorldTimerManager().SetTimer(PlayfulTimer, this, &AFoxAIController::EndPlayful, PlayfulDuration, false);
	}
}

// Self-recovery: teleport if too far or stuck + dissolve FX for polish
void AFoxAIController::CheckIfStuckOrTooFar()
{
	APawn* Fox = GetPawn();
	ACharacter* Player = UGameplayStatics::GetPlayerCharacter(GetWorld(), 0);
	if (!Fox || !Player) return;

	const float DistToPlayer = FVector::Dist(Fox->GetActorLocation(), Player->GetActorLocation());

	// Hard fail-safe if companion falls behind or gets blocked.
	if (DistToPlayer > TeleportDistance)
	{
		TeleportToPlayer();
		return;
	}

	// Detect “stuck” when player moves but fox position barely changes.
	const float Moved = FVector::Dist(Fox->GetActorLocation(), LastStuckCheckPosition);
	const bool bPlayerMoving = Player->GetVelocity().Size2D() > PlayerStillSpeedThreshold;

	if (bPlayerMoving && Moved < StuckDistanceThreshold && DistToPlayer > AcceptableRadius * 2.0f)
	{
		TeleportToPlayer();
		return;
	}

	LastStuckCheckPosition = Fox->GetActorLocation();
}

void AFoxAIController::TeleportToPlayer()
{
	APawn* Fox = GetPawn();
	if (!Fox) return;

	FVector TeleportLoc;
	if (!FindTeleportLocation(TeleportLoc)) return;

	// Spawn VFX at old + new positions for readability.
	if (TeleportEffect)
		UNiagaraFunctionLibrary::SpawnSystemAtLocation(GetWorld(), TeleportEffect, Fox->GetActorLocation());

	Fox->SetActorLocation(TeleportLoc);

	if (TeleportEffect)
		UNiagaraFunctionLibrary::SpawnSystemAtLocation(GetWorld(), TeleportEffect, TeleportLoc);

	// Reset movement + cancel “cute states” so we re-sync cleanly post-teleport.
	if (UCharacterMovementComponent* Move = Fox->FindComponentByClass<UCharacterMovementComponent>())
		Move->StopMovementImmediately();

	if (bIsResting || bMovingToRest) { bMovingToRest = false; WakeUpFromRest(); }
	if (bIsPlayful) EndPlayful();

	StartTeleportDissolve();
}

void AFoxAIController::StartTeleportDissolve()
{
	APawn* Fox = GetPawn();
	if (!Fox || !DissolveMaterial) return;

	USkeletalMeshComponent* Mesh = Fox->FindComponentByClass<USkeletalMeshComponent>();
	if (!Mesh) return;

	// Swap to a dynamic dissolve material, then animate DissolveAmount back to visible.
	FoxDissolveMaterial = UMaterialInstanceDynamic::Create(DissolveMaterial, this);
	for (int32 i = 0; i < Mesh->GetNumMaterials(); i++)
		Mesh->SetMaterial(i, FoxDissolveMaterial);

	FoxDissolveMaterial->SetScalarParameterValue(FName("DissolveAmount"), 1.0f); // start invisible
	bIsTeleporting = true;
	TeleportDissolveTimer = 0.f;
}`}]},{id:"tower-defence",title:"Tower Defence Project",description:"A resource management RTS tower defence game. Build up your base by day on a procedurally generated map, then hold the castle against monster waves every night.",contributionSummary:"Gameplay Programmer – Perlin noise grid PCG, building and resource systems, day/night waves, enemy and soldier AI",image:bc,homeImage:$a,time:"8 weeks",engine:"Unreal Engine 5.7",language:"C++",versionControl:"GitHub",gallery:[hm,Tc,$a,Ec],video:vm,contributions:["PCG grid map with Perlin noise (water, mountains, forests)","Grid building system with placement rules and ghost preview","Resource economy with workers and production buildings","Day/night loop with scaling night waves","A* enemy pathfinding on the grid","Soldier AI with Behavior Tree tasks and target reservation"],techOverview:"Built in Unreal Engine 5.7 with C++. Every system runs on one 50×50 tile grid: the map is generated from Perlin noise, buildings snap to tiles and follow data-driven placement rules, enemies path across the same tiles with A*, and soldiers defend sectors around the castle. During the day you build and gather resources; at night a wave spawns from enemy camps and grows stronger each night.",deepDives:[{title:"PCG Grid Map with Perlin Noise",content:"The map is a 50×50 grid generated in passes: lakes, then mountains, then forests, each from its own Perlin noise layer with a scale and a threshold. Water and mountain tiles are blocked for movement, ground next to water is tagged as shore, and the castle and five enemy camps are placed with distance rules so camps spawn away from the castle and from each other. A seed drives the noise, so the same seed gives the same terrain. The generated tile data also feeds Unreal's PCG framework through a custom node that places the meshes.",images:[bc],code:`void AGridManager::BuildMountains()
{
	// Build mountains with perlin noise
	for (int32 y = 0; y < GridHeight; y++)
	{
		for (int32 x = 0; x < GridWidth; x++)
		{
			FGridTile& Tile = Tiles[Index(x, y)];
			if (Tile.Type == EGridBlockType::Water) continue;

			// Seed offset
			const float Nx = (x + Seed * 0.01f) * MountainNoiseScale;
			const float Ny = (y + Seed * 0.01f) * MountainNoiseScale;

			const float N = FMath::PerlinNoise2D(FVector2D(Nx, Ny));
			if (N >= MountainThreshold)
			{
				Tile.Type = EGridBlockType::Mountain;
				Tile.Cost = 9999;
			}
		}
	}
}`},{title:"Grid Building System",content:'Players pick a building from the build bar and a ghost preview follows the cursor, green when the tile is valid and red when it is not, with a hint explaining why. Each building is a data asset with its footprint, cost and placement rules, such as tile types it can sit on or "must be near water". Buildings can be rotated, and removing one refunds its cost.',images:[Tc,mm],code:`bool AGridManager::ValidatePlacement(int32 Ax, int32 Ay, const UBuildingDefAsset* Asset, int32 RotationSteps90,
                                     FIntPoint& OutSize, FString& OutReason) const
{
	OutReason = TEXT("");

	if (!Asset)
	{
		OutReason = TEXT("No Building Asset");
		return false;
	}

	if (Economy)
	{
		FResourceMissing Missing;
		if (!Economy->CanAfford(Asset->BuildCost, Missing))
		{
			OutReason = FString::Printf(TEXT("Missing: %s"), *Missing.ToString());
			return false;
		}
	}

	const int32 Steps = Asset->bAllowRotation ? RotationSteps90 : 0;
	OutSize = Asset->GetFootprintForRotation(Steps);

	// Occupancy/type checks
	if (!CanPlaceFootprint(Ax, Ay, OutSize)) return false;

	// Tile tag rules (Ground/Water/Mountain/Forest/Shore)
	if (!PassesTileRules(Ax, Ay, OutSize, Asset)) return false;

	// Proximity rules (near water, near forest, far from mountain, etc.)
	if (!PassesProximityRules(Ax, Ay, OutSize, Asset)) return false;

	return true;
}`},{title:"Resource Management",content:"The economy tracks wood, stone, food and steel, plus population. Production buildings need workers to run and add their output every second; a building without enough workers goes inactive. Build cards grey out when you cannot afford them, and the placement hint shows exactly how much of each resource is missing.",images:[gm],code:`void UEconomyComponent::ApplyProductionTick()
{
	RecalculateWorkerAndActivation();

	FResourceCost Total;

	for (auto& KV : PlacedResources)
	{
		const FPlacedResource& B = KV.Value;
		if (!B.bActive) continue;

		Total.Wood += B.ProductionPerSec.Wood;
		Total.Stone += B.ProductionPerSec.Stone;
		Total.Food += B.ProductionPerSec.Food;
		Total.Steel += B.ProductionPerSec.Steel;
	}

	if (Total.Wood != 0 || Total.Stone != 0 || Total.Food != 0 || Total.Steel != 0)
	{
		Add(Total);
	}
	
	BroadcastStockpileChanged();
}`},{title:"Day/Night Loop & Waves",content:"A day phase gives time to build, then night starts automatically and a wave spawns, spread round-robin across the enemy camps. Each night the wave grows and enemies get more health and damage. The night ends when every enemy is dead, you win after surviving five nights, and losing the castle ends the run. Music changes with the phase and unlocks new tiers as nights pass.",images:[Ec],code:`	int32 Spawned = 0;
	for (int32 i = 0; i < WaveSize; i++)
	{
		AEnemyBase* Base = SpawnBases[i % SpawnBases.Num()];
		if (!Base) continue;

		AEnemyUnit* Enemy = Base->SpawnEnemy(GetWorld(), TargetLoc);
		if (!Enemy) continue;

		if (DefenseManager)
		{
			DefenseManager->ReportEnemySpawned(Enemy);
		}

		// Scale stats by night
		const float HP = EnemyScaling.GetHealth(DNState->NightIndex);
		const float DMG = EnemyScaling.GetDamage(DNState->NightIndex);

		Enemy->InitScaledStats(HP, DMG, CastleActor, GridManager);
		Enemy->OnEnemyDied.AddDynamic(this, &ADayNightLoopManager::HandleEnemyDied);

		AliveEnemies.Add(Enemy);
		Spawned++;
	}`},{title:"Enemy & Soldier AI",content:"Enemies use my own A* on the grid, a 4-direction search with a Manhattan heuristic, aiming for the ring of tiles around the castle. If walls block every path, they attack the first wall or tower in their way instead. Soldiers come from barracks and use a Behavior Tree with tasks for getting an assignment, picking a target, moving and attacking. A defense manager splits the map into sectors around the castle and sends more soldiers where the threat is highest, and a reservation component caps how many soldiers can attack one enemy so they spread out instead of piling on.",images:[ym,$a],code:`bool UTargetReservationComponent::TryReserve(AActor* Attacker)
{
	if (!Attacker) return false;

	CleanupInvalid();

	// Already reserved?
	for (const auto& A : Attackers)
	{
		if (A.Get() == Attacker)
		{
			return true;
		}
	}

	if (Attackers.Num() >= MaxAttackers)
	{
		return false;
	}

	Attackers.Add(Attacker);
	return true;
}`}]},{id:"city-builder",title:"Procedural City Generator",description:"My graduation project at Futuregames: a one-click procedural city generator for Unreal Engine 5. From a single seed it builds a whole island city with curving streets, districts, buildings, parks, and lanes for AI traffic and crowds.",contributionSummary:"Solo graduation project – Voronoi city layout, street graph, lot subdivision, Mass AI traffic and crowd lanes, rendering performance",image:Xa,homeImage:qa,time:"10 weeks",engine:"Unreal Engine 5.7",language:"C++",versionControl:"GitHub",gallery:[qa,Mc,Ic,Xa],video:Wm,contributions:["Flow-field Voronoi street layout with a dense downtown","Street graph with road thinning that keeps the network connected","Curved roads and intersections with ZoneGraph lanes for Mass AI traffic and crowds","Recursive lot subdivision into modular buildings","Instancing, culling and Lumen proxies for performance"],techOverview:"My graduation project at Futuregames, an editor tool written in C++. I built it in Unreal Engine 5.7 and later upgraded it to 5.8, where I added the PCG and Mass AI updates and performance work. A level designer sets layout parameters such as flow direction, downtown density, road thinning and building styles, then presses Generate City. The generator builds the blocks, roads, sidewalks, buildings and parks, and emits ZoneGraph lanes so Mass AI cars and pedestrians can use the city. An earlier version used wave function collapse for the roads; I replaced it with this Voronoi approach because it gave more natural layouts. The building meshes come from Epic's sample content and asset packs; the layout, generation and AI integration are my code.",deepDives:[{title:"Flow-field Voronoi Layout",content:"Block centres are placed along the streamlines of a smooth, curving direction field, so blocks stretch along the flow and streets follow it, like a city shaped by a river or coastline. Extra points near the centre make a denser downtown. The points become Voronoi cells, optionally relaxed, and a noisy radial cut gives the city an organic outline.",images:[Xa],code:`// Tensor-field style: sites are dropped along streamlines of a smooth, curving direction field, so blocks stretch
// along the flow and streets follow it (like a city shaped by a river or coastline).
const double F1 = Rand.FRandRange(0.0f, UE_TWO_PI), F2 = Rand.FRandRange(0.0f, UE_TWO_PI), F3 = Rand.FRandRange(0.0f, UE_TWO_PI);
auto FlowAngle = [&](const FVector2d& P)
{
	const double L = FMath::Max(1000.0, (double)FlowScale);
	return FMath::DegreesToRadians(FlowDirection) + FlowCurl * FlowStrength *
		(FMath::Sin(P.X / L + F1) * FMath::Cos(P.Y / L * 0.8 + F2) + 0.5 * FMath::Sin((P.X - P.Y) / (0.6 * L) + F3));
};
auto TooClose = [&Sites](const FVector2d& P, double MinDistance)
{
	for (const FVector2d& S : Sites)
	{
		if (FVector2d::DistSquared(S, P) < MinDistance * MinDistance)
		{
			return true;
		}
	}
	return false;
};`},{title:"Street Graph & Road Thinning",content:"Cell corners are welded into a graph of streets. In the outskirts, streets are removed using noise so the blocks merge into larger plots. A random spanning tree is kept so the network always stays connected, and a degree check prevents dead ends.",images:[Ic],code:`const double N1 = Rand.FRandRange(0.0f, UE_TWO_PI), N2 = Rand.FRandRange(0.0f, UE_TWO_PI);
const double NoiseScale = BlockSize * 3.0;
for (const FIntPoint& Edge : EdgeList)
{
	if (SpanningTree.Contains(Edge) || Degree[Edge.X] <= 2 || Degree[Edge.Y] <= 2)
	{
		continue;
	}
	const FVector2d Mid = (Nodes[Edge.X] + Nodes[Edge.Y]) * 0.5;
	const double Outskirts = FMath::SmoothStep((double)ThinningInnerRadius, 1.0, Mid.Size() / CityRadius); // 0 downtown, 1 at the edge
	const double Noise = 0.5 + 0.5 * FMath::Sin(Mid.X / NoiseScale + N1) * FMath::Cos(Mid.Y / NoiseScale + N2);
	if (Rand.FRand() < RoadThinning * Outskirts * (0.4 + 1.2 * Noise))
	{
		Edges.Remove(Edge);
		--Degree[Edge.X];
		--Degree[Edge.Y];
	}
}`},{title:"Roads, Intersections & Mass AI",content:"Each street is a curved road tiled with a road mesh. For every street the generator adds one ZoneGraph lane for cars and two for pedestrians on the sidewalks. Intersections become ZoneGraph polygons, with traffic lights where three or more streets meet, and parks get looping walking paths with benches. Epic's Traffic plugin and Mass Crowd then drive the cars and people.",images:[Mc]},{title:"Lots & Buildings",content:"Blocks are inset from the roads, given raised sidewalks and rolled as buildings, park or parking. Building blocks are split recursively along their longest side into lots, and each lot gets a building made from a modular facade kit. Buildings get taller toward the city centre.",images:[qa],code:`	const FVector2d U = LongestEdgeDir(Poly);
	const FVector2d V(-U.Y, U.X);
	double UMin = DBL_MAX, UMax = -DBL_MAX, VMin = DBL_MAX, VMax = -DBL_MAX;
	for (const FVector2d& P : Poly)
	{
		UMin = FMath::Min(UMin, P.Dot(U)); UMax = FMath::Max(UMax, P.Dot(U));
		VMin = FMath::Min(VMin, P.Dot(V)); VMax = FMath::Max(VMax, P.Dot(V));
	}
	const double LenU = UMax - UMin;
	const double LenV = VMax - VMin;
	const double MaxLot = Rand.FRandRange(LotSize.X, FMath::Max(LotSize.X, LotSize.Y));
	if (Depth > 10 || (LenU <= MaxLot && LenV <= MaxLot))
	{
		Lots.Add(Poly);
		return;
	}
	const bool bCutU = LenU >= LenV;
	const FVector2d Axis = bCutU ? U : V;
	const double Cut = (bCutU ? UMin : VMin) + (bCutU ? LenU : LenV) * Rand.FRandRange(0.35f, 0.65f);
	Split(ClipHalfPlane(Poly, Axis * Cut, Axis), Depth + 1);
	Split(ClipHalfPlane(Poly, Axis * Cut, -Axis), Depth + 1);
};`},{title:"Rendering Performance",content:"Every mesh goes into hierarchical instanced meshes that are built once after generation. Small details like trims and pillars are distance-culled, tree shadows and wind settings are tuned, and facade pieces are left out of Lumen and the distance field, with one invisible proxy box per building standing in for them.",code:`const bool bIsDetail = BuildingStyles.ContainsByPredicate([Mesh](const FCityBuildingStyle& S) { return Mesh == S.TopTrimMesh || Mesh == S.CornerMesh; });
if (Mesh == TreeMesh)
{
	// Same cost settings as the PCG park trees: swaying leaves must not re-render the shadow cache every frame.
	Instances->ShadowCacheInvalidationBehavior = EShadowCacheInvalidationBehavior::Rigid;
	Instances->WorldPositionOffsetDisableDistance = 2500;
	Instances->bVisibleInRayTracing = false;
	Instances->bAffectDistanceFieldLighting = false;
	Instances->bAffectDynamicIndirectLighting = false;
}
if (DetailCullDistance > 0.0f && bIsDetail)
{
	Instances->SetCullDistances(DetailCullDistance * 0.8f, DetailCullDistance); // trims and pillars only, walls stay visible
}
const bool bIsFacade = BuildingStyles.ContainsByPredicate([Mesh](const FCityBuildingStyle& S)
{
	return Mesh == S.WallMesh || Mesh == S.GroundFloorMesh || Mesh == S.TopTrimMesh || Mesh == S.CornerMesh;
});
if (bIsFacade && bUseLumenBuildingProxies)
{
	// The per-building proxy boxes stand in for these pieces in Lumen's surface cache and the distance field.
	Instances->bAffectDynamicIndirectLighting = false;
	Instances->bAffectDistanceFieldLighting = false;
}`}]},{id:"plora",title:"Plora",description:"Plora is an endless-diver game where you pilot a repair drone to try to keep your spaceship-turned-submarine fueled and in good repair while you explore the depths of the ocean planet.",contributionSummary:"UI Programmer – Gameplay UI systems, HUD logic, menu flow and feedback",image:fm,homeImage:dm,time:"3 weeks",engine:"Unity",language:"C#",versionControl:"GitHub",externalLink:"https://futuregames.itch.io/plora",video:"https://www.youtube.com/embed/1oeAm2Fegz4",gallery:[Em,Mm,Im,Nm,Fm,jm],contributions:["UI Navigation & Interaction System","Dialogue System","Responsive and smooth UI interactions","Clear separation between UI logic and presentation","Player-friendly navigation across multiple UI categories","Dialogue systems designed for easy iteration and narrative expansion"],contributionsGif:Bm,techOverview:"Built in Unity using C# for all UI logic and dialogue flow systems, with Unity UI (UGUI) used for layout and visual presentation. My work focused exclusively on UI systems and dialogue mechanics, with a strong emphasis on responsive interactions and clear separation of concerns.",deepDives:[{title:"UI Navigation & Interaction System",content:"I designed and implemented the entire UI flow for the game, focusing on making all menus and screens feel responsive, readable, and smooth to navigate. The goal was to ensure that the player could move seamlessly between different UI categories without friction, confusion, or visual stutter. A central UI Manager controls which screens are active, while individual UI panels handle their own visuals and input states.",images:[Dm,zm,Rm,Lm],code:`// --- MainMenu.cs ---
using System;
using System.Collections.Generic;
using DG.Tweening;
using Lumina.Essentials.Modules;
using TMPro;
using UnityEngine;
using UnityEngine.SceneManagement;

public class MainMenu : MonoBehaviour
{
    HighScoreManager highScoreManager;

    [Header("UI Elements")]
    [SerializeField]
    GameObject mainMenuPanel;
    public GameObject MainMenuPanel => mainMenuPanel;

    [SerializeField]
    GameObject pausePanel;
    public GameObject PausePanel => pausePanel;

    [SerializeField]
    GameObject gameOverPanel;
    public TextMeshProUGUI GameOverReasonText => gameOverReasonText;

    [SerializeField]
    TextMeshProUGUI gameOverReasonText;
    public GameObject GameOverPanel => gameOverPanel;

    [SerializeField]
    GameObject skipTutorialButton;


    [SerializeField]
    GameObject gradient;
    public GameObject Gradient => gradient;

    [SerializeField]
    GameObject scoreUI;
    public GameObject ScoreUI => scoreUI;

    [Header("Pause UIs")]
    [SerializeField]
    List<GameObject> pauseUIs;
    public List<GameObject> PauseUIs => pauseUIs;


    public GameObject SkipTutorialButton => skipTutorialButton;

    public void SetGameOverReason(string reason = "Hull Destroyed")
    {
        if (gameOverReasonText != null)
        {
            gameOverReasonText.text = reason;
        }
        else
        {
            Debug.LogWarning("GameOverReasonText is not assigned in the MainMenu!");
        }
    }

    public void OnBackButtonPressed()
    {
        switch (GameManager.Instance.state)
        {
            case GameManager.GameState.Menu:
                Debug.Log("Back button pressed in Menu state");
                mainMenuPanel.SetActive(true);
                pausePanel.SetActive(false);
                break;

            case GameManager.GameState.Pause:
                Debug.Log("Back button pressed in Play state");
                pausePanel.SetActive(true);
                mainMenuPanel.SetActive(false);
                GameManager.Instance.GameStateChanger(GameManager.GameState.Pause);
                break;

            default:
                break;
        }
    }
}

// --- OptionsMenu.cs ---
using UnityEngine;
using UnityEngine.Audio;
using UnityEngine.UI;
using TMPro;
using System.Collections.Generic;

public class OptionsMenu : MonoBehaviour
{ 
    //Audio
    [Header("Audio")]
    public TMP_Text masterLabel, musicLabel, sfxLabel;
    public Slider masterSlider, musicSlider, sfxSlider;

    //Resolution
    public List<Resolution> resolutions;

    [Header("Resolution")]
    public TMP_Dropdown resolutionDropdown;
    public Toggle fullscreenToggle;
    public Toggle vsyncToggle;

    //Graphics
    [Header("Graphics")]
    public TMP_Dropdown graphicsDropdown;
    public Slider brightnessSlider;
    public Toggle shadowsToggle;

    // UI Contexts
    [Header("Settings UI Contexts")]
    [SerializeField] GameObject mainMenuSettingsUI;
    [SerializeField] GameObject pauseMenuSettingsUI;

    private GameObject currentSettingsUI;

    void Start()
    {
        InitializeSettings();
    }

    void InitializeSettings()
    {
        // Audio Settings
        // Master Volume
        masterSlider.value = PlayerPrefs.GetFloat("MasterVol");
        masterLabel.text = Mathf.RoundToInt(masterSlider.value * 100).ToString();
        SetMasterMixerVolume(masterSlider.value);

        // Music Volume
        musicSlider.value = PlayerPrefs.GetFloat("MusicVol");
        musicLabel.text = Mathf.RoundToInt(musicSlider.value * 100).ToString();
        SetMusicMixerVolume(musicSlider.value);

        // SFX Volume
        sfxSlider.value = PlayerPrefs.GetFloat("SFXVol");
        sfxLabel.text = Mathf.RoundToInt(sfxSlider.value * 100).ToString();
        SetSFXMixerVolume(sfxSlider.value);

        // Resolution Settings
        resolutions = new List<Resolution>(Screen.resolutions);
        resolutionDropdown.ClearOptions();

        List<string> options = new List<string>();
        int currentResolutionIndex = 0;

        for (int i = 0; i < resolutions.Count; i++)
        {
            string option = resolutions[i].width + " x " + resolutions[i].height;
            options.Add(option);

            if (resolutions[i].width == Screen.currentResolution.width &&
                resolutions[i].height == Screen.currentResolution.height)
            {
                currentResolutionIndex = i;
            }
        }

        resolutionDropdown.AddOptions(options);
        resolutionDropdown.value = PlayerPrefs.GetInt("ResolutionIndex", currentResolutionIndex);
        resolutionDropdown.RefreshShownValue();
    }
    // ... (rest of implementation)
}

// --- ButtonHoverEffect.cs ---
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;
using TMPro;
using Unity.VisualScripting;

public class ButtonHoverEffect : MonoBehaviour, IPointerEnterHandler, IPointerExitHandler, IPointerClickHandler
{
    public TextMeshProUGUI buttonText;
    public Image leftArrow;
    public Image rightArrow;
    public Color normalColor;
    public Color hoverColor;

    bool isHovering = false;

    void Start()
    {
        leftArrow.enabled = false;
        rightArrow.enabled = false;
    }

    public void OnPointerEnter(PointerEventData eventData)
    {
        isHovering = true;
        SetHoverState(true);
    }

    public void OnPointerExit(PointerEventData eventData)
    {
        isHovering = false;
        SetHoverState(false);
    }

    public void OnPointerClick(PointerEventData eventData)
    {
        isHovering = false;
        SetHoverState(false);
    }

    void SetHoverState(bool isHovered)
    {
        buttonText.color = isHovered ? hoverColor : normalColor;
        leftArrow.enabled = isHovered;
        rightArrow.enabled = isHovered;
    }
}`},{title:"Dialogue System",content:"I implemented the game’s dialogue system, responsible for presenting narrative content to the player in a clear, engaging, and readable way. The system was built to support smooth text progression, clean transitions, and future narrative expansion without rewriting core logic. Dialogue data is structured separately from UI logic, ensuring that narrative logic and presentation never overlap unnecessarily.",code:`// --- DialogueSO.cs ---
using UnityEngine;

[CreateAssetMenu(fileName = "NewDialogue", menuName = "Scriptable Objects/DialogueSO")]
public class Dialogue : ScriptableObject
{
    [Tooltip("Array of all dialogue lines for this dialogue sequence")]
    public DialogueLine[] dialogueLines;
}

[System.Serializable]
public class DialogueLine
{
    [Tooltip("Name of the speaker for this line of dialogue")]
    public string speakerName; // Name of the speaker

    [Tooltip("Profile picture of the speaker (optional)")]
    public Texture speakerProfilePicture; // Profile picture of the speaker (optional)

    [Tooltip("The text to display for this line of dialogue")]
    [TextArea(3, 10)]
    public string dialogueText; // The text for the dialogue line

    [Tooltip("Voice-over audio clip for this line (optional)")]
    public AudioClip voiceOverClip; // VO line file (AudioClip)

    [Tooltip("Time in seconds to display this line")]
    public float timing; // Time in seconds to display this line
}

// --- DialogueManager.cs ---
using System.Collections;
using System.Collections.Generic;
using TMPro;
using UnityEditor;
using UnityEngine;
using UnityEngine.UI;

public class DialogueManager : MonoBehaviour
{
    [Header("UI References")]
    [Tooltip("The entire UI panel for the dialogue system")]
    public GameObject dialogueUIPanel;

    [Tooltip("The text component where dialogue lines will be displayed")]
    public TMP_Text dialogueText;

    [Tooltip("The image component where the speaker's profile picture will be displayed")]
    public RawImage profileImage;

    [Tooltip("The audio source for playing voice-over clips")]
    public AudioSource dialogueAudioSource;

    [Tooltip("The image used to display static noise over the profile image")]
    public Image staticOverlayImage;

    [Tooltip("Static effect intensity")]
    [Range(0, 1)]
    public float staticIntensity = 0.5f;

    [Tooltip("Static effect duration in seconds")]
    public float staticEffectDuration = 0.2f;

    [Tooltip("The duration each glitch frame lasts")]
    public float glitchFrameDuration = 0.05f;

    [Tooltip("Typing duration modifier (0 = instant, 1 = full duration)")]
    [Range(0, 1)]
    public float typingDuration = 0.5f;

    private Queue<Dialogue> dialogueQueue = new Queue<Dialogue>();
    private Dialogue currentDialogue;
    private int currentLineIndex;
    private GameObject highlightedObject;

    [SerializeField]
    private Dialogue testDialogue;

    private void Start()
    {
        // Ensure the static overlay image is initially hidden
        if (staticOverlayImage != null)
        {
            Color initialOverlayColor = staticOverlayImage.color;
            initialOverlayColor.a = 0f;
            staticOverlayImage.color = initialOverlayColor;
            staticOverlayImage.gameObject.SetActive(true);
        }

        if (testDialogue != null)
        {
            StartDialogue(testDialogue);
        }
    }

    private void Update()
    {
        // Skip the current dialogue line when 'G' is pressed, but only in editor
        if (Application.isEditor && Input.GetKeyDown(KeyCode.G))
        {
            SkipDialogueLine();
        }
    }

    // Function to start dialogue
    public void StartDialogue(Dialogue dialogue, GameObject highlightTarget = null)
    {
        if (currentDialogue != null)
        {
            // If there's already a dialogue running, queue the new one
            dialogueQueue.Enqueue(dialogue);
        }
    }
}

// --- DialogueEvents.cs ---
using UnityEngine;

public class DialogueEvents : MonoBehaviour
{
    [SerializeField]
    private DialogueManager dialogueManager;

    // Dialogue SO for each sequence
    [SerializeField]
    private Dialogue introDialogue;

    [SerializeField]
    private Dialogue gameStartedDialogue;

    [SerializeField]
    private Dialogue firstPlayDialogue;

    [SerializeField]
    private Dialogue firstKelpDialogue;

    [SerializeField]
    private Dialogue firstRockDialogue;

    [SerializeField]
    private Dialogue rockHitsShipDialogue;

    [SerializeField]
    private Dialogue hullBreachPressureDialogue;

    [SerializeField]
    private Dialogue criticalHullDamageDialogue;

    [SerializeField]
    private Dialogue criticalFuelLevelDialogue;

    [SerializeField]
    private Dialogue criticalBatteryChargeLevelDialogue;

    [SerializeField]
    private Dialogue deathFromRunningOutOfFuelDialogue;

    [SerializeField]
    private Dialogue deathFromHullDestroyedDialogue;

    [SerializeField]
    private Dialogue lightsOutDialogue;

    [SerializeField]
    private Dialogue enterTheDeepDialogue;

    [SerializeField]
    private Dialogue hullRepairDialogue;

    [SerializeField]
    private Dialogue fuelRefillDialogue;

    [SerializeField]
    private Dialogue batteryChargeDialogue;

    [SerializeField]
    private Dialogue playerStunDialogue;

    [SerializeField]
    private Dialogue electricFishOnScreenDialogue;

    private void Awake()
    {
        if (dialogueManager == null)
        {
            dialogueManager = GetComponent<DialogueManager>();
        }
    }

    private void OnDestroy()
    {
        // Unsubscribe from GameManager events
        if (GameManager.Instance != null)
        {
            GameManager.Instance.OnIntro -= TriggerIntroDialogue;
            GameManager.Instance.OnPlay -= TriggerFirstPlayDialogue;
        }
    }
}`},{title:"Game Systems (Controls & Audio)",content:"I implemented robust systems for input management and audio control. The ControlManager handles key rebinding and persistence, while the AudioManager manages mixer groups and volume settings, ensuring a polished player experience.",code:`// --- ControlManager.cs ---
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class ControlManager : MonoBehaviour
{
    public TMP_Text downKeyText, upKeyText, rightKeyText, leftKeyText, dashKeyText, grabKeyText, repairKeyText;
    public Button downKeyButton, upKeyButton, rightKeyButton, leftKeyButton, dashKeyButton, grabKeyButton, repairKeyButton;

    Dictionary<string, KeyCode> keys = new Dictionary<string, KeyCode>();

    string keyRebind = null;

    Dictionary<string, KeyCode> defaultKeys = new Dictionary<string, KeyCode>
    {
        { "Up", KeyCode.W },
        { "Down", KeyCode.S },
        { "Left", KeyCode.A },
        { "Right", KeyCode.D },
        { "Dash", KeyCode.LeftShift },
        { "Grab", KeyCode.E },
        { "Repair", KeyCode.Space }
    };

    void Start()
    {
        // Load saved key bindings
        keys["Up"] = (KeyCode)System.Enum.Parse(typeof(KeyCode), PlayerPrefs.GetString("Up", KeyCode.W.ToString()));
        keys["Down"] = (KeyCode)System.Enum.Parse(typeof(KeyCode), PlayerPrefs.GetString("Down", KeyCode.S.ToString()));
        keys["Left"] = (KeyCode)System.Enum.Parse(typeof(KeyCode), PlayerPrefs.GetString("Left", KeyCode.A.ToString()));
        keys["Right"] = (KeyCode)System.Enum.Parse(typeof(KeyCode), PlayerPrefs.GetString("Right", KeyCode.D.ToString()));
        keys["Dash"] = (KeyCode)System.Enum.Parse(typeof(KeyCode), PlayerPrefs.GetString("Dash", KeyCode.LeftShift.ToString()));
        keys["Grab"] = (KeyCode)System.Enum.Parse(typeof(KeyCode), PlayerPrefs.GetString("Grab", KeyCode.E.ToString()));
        keys["Repair"] = (KeyCode)System.Enum.Parse(typeof(KeyCode), PlayerPrefs.GetString("Repair", KeyCode.Space.ToString()));

        downKeyButton.onClick.AddListener(() => RebindKey("Down"));
        upKeyButton.onClick.AddListener(() => RebindKey("Up"));
        leftKeyButton.onClick.AddListener(() => RebindKey("Left"));
        rightKeyButton.onClick.AddListener(() => RebindKey("Right"));
        dashKeyButton.onClick.AddListener(() => RebindKey("Dash"));
        grabKeyButton.onClick.AddListener(() => RebindKey("Grab"));
        repairKeyButton.onClick.AddListener(() => RebindKey("Repair"));

        UpdateUI();
    }

    void Update()
    {
        if (keyRebind != null && Input.anyKeyDown)
        {
            foreach (KeyCode key in System.Enum.GetValues(typeof(KeyCode)))
            {
                if (Input.GetKeyDown(key))
                {
                    keys[keyRebind] = key;
                    PlayerPrefs.SetString(keyRebind, key.ToString());
                    keyRebind = null;
                    UpdateUI();
                    break;
                }
            }
        }
    }

    void RebindKey(string action)
    {
        keyRebind = action;
    }

    void UpdateUI()
    {
        downKeyText.text = keys["Down"].ToString();
        upKeyText.text = keys["Up"].ToString();
        rightKeyText.text = keys["Right"].ToString();
        leftKeyText.text = keys["Left"].ToString();
        dashKeyText.text = keys["Dash"].ToString();
        grabKeyText.text = keys["Grab"].ToString();
        repairKeyText.text = keys["Repair"].ToString();
    }
}

// --- AudioManager.cs ---
using UnityEngine;
using UnityEngine.Audio;

public class AudioManager : MonoBehaviour
{
    public AudioMixer audioMixer;

    void Start()
    {
        if (PlayerPrefs.HasKey("MasterVol"))
        {
            audioMixer.SetFloat("MasterVol", PlayerPrefs.GetFloat("MasterVol"));
        }
        if (PlayerPrefs.HasKey("MusicVol"))
        {
            audioMixer.SetFloat("MusicVol", PlayerPrefs.GetFloat("MusicVol"));
        }
        if (PlayerPrefs.HasKey("SFXVol"))
        {
            audioMixer.SetFloat("SFXVol", PlayerPrefs.GetFloat("SFXVol"));
        }
    }
}`},{title:"Progression & Scoring",content:"I developed the scoring and high-score systems to track player progress across multiple metrics (depth, algae, repairs, etc.). The system uses PlayerPrefs for persistence and updates the UI in real-time.",code:`// --- ScoreManager.cs ---
using Lumina.Essentials.Modules;
using TMPro;
using UnityEngine;

public class ScoreManager : MonoBehaviour
{
    [Header("Current UI Elements")]
    [SerializeField] TextMeshProUGUI currentDepthScore;
    [SerializeField] TextMeshProUGUI currentAlgaeCollected;
    [SerializeField] TextMeshProUGUI currentHolesRepaired;
    [SerializeField] TextMeshProUGUI currentJellyfishCollected;
    [SerializeField] TextMeshProUGUI currentLifeformsScanned;

    [Header("Current Scores")]
    [SerializeField] int depthScore;
    public int DepthScore => depthScore;

    [SerializeField] int algaeCollected;
    public int AlgaeCollected => algaeCollected;

    [SerializeField] int holesRepaired;
    public int HolesRepaired => holesRepaired;

    [SerializeField] int jellyfishCollected;
    public int JellyfishCollected => jellyfishCollected;

    [SerializeField] int lifeformsScanned;
    public int LifeformsScanned => lifeformsScanned;

    public void Update()
    {
        currentDepthScore.text         = Train.Instance.DepthString;
        currentAlgaeCollected.text     = algaeCollected.ToString();
        currentHolesRepaired.text      = holesRepaired.ToString();
        currentJellyfishCollected.text = jellyfishCollected.ToString();
        currentLifeformsScanned.text   = lifeformsScanned.ToString();
    }

    public void AddDepthScore(int amount)
    {
        depthScore += amount;
    }

    public void AddAlgaeCollected(int amount)
    {
        algaeCollected += amount;
    }

    public void AddHolesRepaired(int amount)
    {
        holesRepaired += amount;
    }

    public void AddJellyfishCollected(int amount)
    {
        jellyfishCollected += amount;
    }

    public void AddLifeformsScanned(int amount)
    {
        lifeformsScanned += amount;
    }

    public void ResetGame()
    {
        depthScore = 0;
        algaeCollected = 0;
        holesRepaired = 0;
        jellyfishCollected = 0;
        lifeformsScanned = 0;
    }
}

// --- HighScoreManager.cs ---
using Lumina.Essentials.Modules;
using TMPro;
using UnityEngine;

public class HighScoreManager : MonoBehaviour
{
    ScoreManager scoreManager;

    [Header("High Score Text")]
    [SerializeField] TextMeshProUGUI highScoreDepthText;
    [SerializeField] TextMeshProUGUI highScoreAlgaeText;
    [SerializeField] TextMeshProUGUI highScoreRepairText;
    [SerializeField] TextMeshProUGUI highScoreJellyFishText;
    [SerializeField] TextMeshProUGUI highScoreLifeFormText;

    [Header("High Score Values")]
    [SerializeField] int highScoreDepth;

    [SerializeField] int highScoreAlgae;
    public int HighAlgaeCollected => highScoreAlgae;

    [SerializeField] int highScoreRepair;
    public int HighHolesRepaired => highScoreRepair;

    [SerializeField] int highScoreJellyFish;
    public int HighJellyfishCollected => highScoreJellyFish;

    [SerializeField] int highScoreLifeForm;
    public int HighLifeformsScanned => highScoreLifeForm;

    void Start()
    {
        scoreManager = GetComponent<ScoreManager>();
        LoadHighScores();
        highScoreDepthText.text     = highScoreDepthText.ToString();
        highScoreAlgaeText.text     = highScoreAlgae.ToString();
        highScoreRepairText.text    = highScoreRepair.ToString();
        highScoreJellyFishText.text = highScoreJellyFish.ToString();
        highScoreLifeFormText.text  = highScoreLifeForm.ToString();
    }

    public void SaveHighScores()
    {
        if (scoreManager.DepthScore > highScoreDepth) highScoreDepth = scoreManager.DepthScore;
        if (scoreManager.AlgaeCollected > highScoreAlgae) highScoreAlgae = scoreManager.AlgaeCollected;
        if (scoreManager.HolesRepaired > highScoreRepair) highScoreRepair = scoreManager.HolesRepaired;
        if (scoreManager.JellyfishCollected > highScoreJellyFish) highScoreJellyFish = scoreManager.JellyfishCollected;
        if (scoreManager.LifeformsScanned > highScoreLifeForm) highScoreLifeForm = scoreManager.LifeformsScanned;

        PlayerPrefs.SetInt("HighDepthScore", highScoreDepth);
        PlayerPrefs.SetInt("HighAlgaeCollected", highScoreAlgae);
        PlayerPrefs.SetInt("HighHolesRepaired", highScoreRepair);
        PlayerPrefs.SetInt("HighJellyfishCollected", highScoreJellyFish);
        PlayerPrefs.SetInt("HighLifeformsScanned", highScoreLifeForm);

        PlayerPrefs.Save();
    }
    private void LoadHighScores()
    {
        if (PlayerPrefs.HasKey("HighDepthScore")) { highScoreDepth = PlayerPrefs.GetInt("HighDepthScore", 0); }
        if (PlayerPrefs.HasKey("HighAlgaeCollected")) { highScoreAlgae = PlayerPrefs.GetInt("HighAlgaeCollected", 0); }
        if (PlayerPrefs.HasKey("HighHolesRepaired")) { highScoreRepair = PlayerPrefs.GetInt("HighHolesRepaired", 0); }
        if (PlayerPrefs.HasKey("HighJellyfishCollected")) { highScoreJellyFish = PlayerPrefs.GetInt("HighJellyfishCollected", 0); }
        if (PlayerPrefs.HasKey("HighLifeformsScanned")) { highScoreLifeForm = PlayerPrefs.GetInt("HighLifeformsScanned", 0); }
    }
}`}]},{id:"daggerbound",title:"Daggerbound",description:"Fast-paced rogue-like dungeon crawler.",contributionSummary:"Gameplay Programmer – Character movement systems and animation state integration",image:Vm,homeImage:Hm,time:"4 weeks",engine:"Unity",language:"C#",versionControl:"Perforce",externalLink:"https://shahmuradov.itch.io/daggerbound",video:"https://www.youtube.com/embed/j9DEZIbw0ys",gallery:[Um,Gm,Om,_m],contributions:["Modular architecture & Clear system ownership","Gameplay-driven animation logic","Scalable stat and progression systems","XP and leveling system implementation","Responsive player movement system","Animation system integration"],techOverview:`Built in Unity using C# for all core gameplay systems, with Unity’s Animator and Inspector used for designer-facing configuration and rapid iteration.

My work focused on player-centric gameplay systems, with a strong emphasis on:
• Modular architecture
• Clear system ownership
• Gameplay-driven animation logic
• Scalable stat and progression systems

This project was developed over 4 weeks, using an iterative team workflow with Perforce for version control.`,deepDives:[{title:"Player Experience & Progression System (XPManager, PlayerStats)",content:"I built a complete XP and leveling system to control player progression. It tracks XP from combat, handles level-ups, and scales stats like strength and health. The system is designed to be data-driven via the Inspector, making it easy for designers to tune the balance without touching code.",code:`public void AddXP(int amount)
{
    currentXP += amount;

    if (currentXP >= xpToNextLevel)
    {
        LevelUp();
    }
}

void LevelUp()
{
    level++;
    strength += strengthIncrease;
    maxHealth += healthIncrease;
}`},{title:"Player Movement System (PlayerMovement)",content:"I implemented a responsive movement system that prioritizes game feel. It reads input every frame and synchronizes directly with the Animator to ensure the character's visuals match their velocity, creating a smooth and grounded experience.",code:`Vector3 movement = new Vector3(inputX, 0, inputZ);
transform.Translate(movement * speed * Time.deltaTime);`},{title:"Animation System Integration (Animator Controller Setup)",content:"I set up the entire Animator Controller for players and enemies. This involved defining states, transitions, and parameters to ensure that every gameplay action—from attacking to taking damage—had clear, responsive visual feedback."},{title:"Combat System Prototyping (CombatManager – Early Prototype)",content:"I prototyped the early combat manager to test different initiation styles. I experimented with scene-based versus in-world combat triggers to help the team decide on the best direction for the game's flow. Although this system was later refined, the prototype was crucial for establishing our combat direction."},{title:"Camera Prototyping (Camera Controller)",content:"I created the initial camera controller to establish the game's top-down perspective. I iterated on angle and distance to find the sweet spot between visual clarity and atmosphere."}]},{id:"acorn-crown",title:"The Acorn Crown",description:"A cozy two-player co-op adventure without killing. A tiny knight and a big tree-heir need each other's abilities to cross the world and heal it from a spreading corruption.",contributionSummary:"Solo project – PCG biomes and road and settlement tools, stylized materials, co-op carry and launch, network-predicted movement",image:Km,homeImage:Za,time:"In Progress",engine:"Unreal Engine 5.8",language:"C++ & Blueprint",versionControl:"GitHub",gallery:[Za,Nc,Qm,Fc],contributions:["PCG biome regions with baked and runtime layers","PCG road and settlement tools","Stylized master materials","Co-op carry and Bark-Cannon launch","Network-predicted glide and rope swing","Co-op corruption cleansing that regenerates PCG"],techOverview:"A two-player co-op game in Unreal Engine 5.8 using PCG, the Gameplay Ability System, StateTree and World Partition. Pip, the small knight, glides, grapples, swings and shoots a fruit slingshot. Aldwyn, the big tree-heir, carries Pip, fires him from his Bark-Cannon arm and moves heavy objects. Players avoid corrupted creatures instead of fighting them, and cleanse corruption hearts together to heal the area. So far it is a playable mechanics prototype with a large set of world-building tools; the trees and rocks come from asset packs, while the materials, tools and gameplay code are mine.",deepDives:[{title:"PCG Biome Regions",content:"A biome region drives shared PCG graphs: a baked, partitioned layer for trees and rocks and runtime layers for grass, corruption and wildlife. Each biome is a data asset of parameter overrides. When a road or village is moved, only the forest cells it touches are regenerated, so trees grow back where it used to be.",images:[Za]},{title:"PCG Road & Settlement Tools",content:"Roads are splines that bend a road surface and place roadside props in noise-based clumps, with lamps and markers at a steady rhythm, while the forest keeps a clear corridor that scales with the road width. For settlements you draw street and boundary splines and PCG cuts the area into lots and builds modular houses. These tools are built with PCG graphs and Blueprints.",images:[Xm,Fc]},{title:"Stylized Materials",content:"Two master materials, one for surfaces and one for foliage, with one material function per feature, and a material parameter collection for global wind, distance fade and corruption spheres. Recipe instances keep the number of shader variants low. I also made hand-painted tiling textures and an animated painted sky with cloud shadows.",images:[Nc,$m]},{title:"Co-op Carry & Bark-Cannon",content:"Carrying is split into replicated carrier and rider components with shoulder and hand modes. The launcher component charges the cannon, slows Aldwyn while aiming, shows a predicted aim arc made of instanced beads and fires Pip with recoil. Gameplay Abilities in Blueprint drive it."},{title:"Glide, Swing & Cleansing",content:"Pip's movement component adds network-predicted gliding through a custom saved move, and a custom pendulum mode for swinging on a rope. Corruption hearts are replicated actors that both players cleanse together; when one flips between corrupted and cleansed, the runtime PCG cells around it regenerate so the area visibly heals."}]},{id:"our-attic",title:"Our Attic",description:"A cozy local split-screen co-op game where two people clear out an attic full of shared memories. Each secretly writes a memory for every object, then both are revealed side by side.",contributionSummary:"Solo project – write-blind and reveal turns, secret bin sorting, real-date daily boxes and weekly cycle, save/load",image:Ja,homeImage:Ja,time:"In Progress",engine:"Unreal Engine 5.8",language:"C++ & Blueprint",versionControl:"GitHub",gallery:[jc,Dc],contributions:["Write-blind and reveal turns in split screen","Secret bin picks with an agreement reveal","Real-date daily box and weekly cycle","End-of-week lanterns, gifts and notes","Save/load and memory book","Per-player focus outline"],techOverview:"An early prototype in Unreal Engine 5.8 that I started in December 2026. Boxes of everyday objects arrive once a week and one box moves to the middle of the attic each real day. For each item the players take turns writing a memory while the other half of the screen is covered, then both memories are revealed. Each player then secretly picks a bin (Keep, Let go, Repair, Pass on or Someday) and writes why. At the end of the week, let-go items become lanterns, passed-on items become gifts, and the pages go into a memory book. The core systems are C++, and box contents and tuning live in Data Tables and Blueprints. The art is still placeholder.",deepDives:[{title:"Write-blind & Reveal",content:`A world subsystem runs the turns as a small state machine: cover, writing, reveal. The covered player confirms that their eyes are closed before the writer's card unlocks, and each player's widget is only added to their own half of the split screen. An empty memory is saved as "skipped".`},{title:"Secret Bin Sorting",content:"Players take turns aiming at the bin wall and picking a crate, with a press-twice confirm, and full bins reject the pick. Then the game reveals whether they chose the same bin, and both write why.",images:[Ja]},{title:"Daily Box & Weekly Cycle",content:"The game uses the real date: one box slides out each day, and every player has to press ready before it opens. After seven days the week ends, never in the middle of a session. Bins are resolved, let-go items become lanterns to release, passed-on items become gifts, and the week's pages go into the memory book. Progress is stored in a SaveGame.",images:[Dc,jc]},{title:"Per-player Focus Outline",content:"Each player has a bit in the custom-depth stencil, so the outline material on each camera only highlights what that player is looking at, even when both look at the same object."}]},{id:"rogue-card",title:"Rogue Card Project",description:"A deck-building rogue-like with card-based combat.",contributionSummary:"Gameplay Programmer – PCG systems, data-driven cards, and AI behavior tree implementation",image:pm,time:"In Progress",engine:"Unreal Engine 5.6",language:"C++ & Blueprint",versionControl:"GitHub",contributions:["Player Deck Component","Enemy Deck Component","AI System","PCG Dungeon Build","Phase Manager"],techOverview:"Built in Unreal Engine 5.6 using a hybrid C++ and Blueprint approach. I am responsible for all core systems, focusing on the card mechanics, AI logic, and procedural generation.",deepDives:[{title:"Player Deck Component",content:"I am developing a flexible deck component that handles card drawing, shuffling, and discarding. It supports dynamic deck modification during runtime.",code:"// Code coming soon!"},{title:"Enemy Deck Component",content:"Similar to the player deck, this component manages enemy actions. It is designed to be predictable yet challenging, with specific patterns for different enemy types.",code:"// Code coming soon!"},{title:"AI System",content:"The AI system evaluates the current board state to make intelligent decisions. It considers player health, card availability, and future turns.",code:"// Code coming soon!"},{title:"PCG Dungeon Build",content:"I am implementing a Procedural Content Generation system to create unique dungeon layouts for every run, ensuring high replayability.",code:"// Code coming soon!"},{title:"Phase Manager",content:"The Phase Manager controls the flow of combat, handling turn transitions, effect resolution, and win/loss conditions.",code:"// Code coming soon!"}]}],qm="/BirkanAtesPortfolio/assets/bg-day-BGyOggL7.webp",Zm="/BirkanAtesPortfolio/assets/bg-night-BSlmTX78.webp",Jm="/BirkanAtesPortfolio/assets/profile-pic-M--jRy_J.jpg",zc="/BirkanAtesPortfolio/assets/Birkans_CV-CCnaPfCL.pdf",Ym=()=>{const l=rl.filter(s=>s.time!=="In Progress"),c=rl.filter(s=>s.time==="In Progress");return u.jsxs("div",{className:"flex flex-col",children:[u.jsxs("section",{className:"relative min-h-[600px] flex items-center justify-center overflow-hidden py-20",children:[u.jsxs("div",{className:"absolute inset-0 z-0",children:[u.jsx("img",{src:qm,alt:"",className:"w-full h-full object-cover dark:hidden"}),u.jsx("img",{src:Zm,alt:"",className:"w-full h-full object-cover hidden dark:block"}),u.jsx("div",{className:"absolute inset-0 bg-parchment/80 dark:bg-midnight-blue/80 backdrop-blur-[2px]"})]}),u.jsxs("div",{className:"relative z-10 container mx-auto px-4 flex flex-col-reverse md:flex-row items-center justify-center gap-12",children:[u.jsxs("div",{className:"md:w-1/2 text-center md:text-left",children:[u.jsx("h1",{className:"text-4xl md:text-6xl lg:text-7xl font-bold font-heading mb-4 text-dark-brown dark:text-soft-white drop-shadow-lg uppercase tracking-tight",children:"Birkan Ates"}),u.jsx("h2",{className:"text-xl md:text-2xl font-bold mb-8 text-forest-green dark:text-moonlight-blue uppercase tracking-widest",children:"Gameplay Programmer"}),u.jsxs("div",{className:"text-base md:text-lg mb-10 font-medium opacity-90 max-w-xl space-y-4",children:[u.jsx("p",{children:u.jsx("strong",{children:"Gameplay Programmer specializing in Unreal Engine (C++)"})}),u.jsxs("p",{children:["I focus on ",u.jsx("strong",{children:"AI behaviors, procedural systems, and gameplay mechanics."})]}),u.jsx("p",{children:"Futuregames graduate, now working freelance. I help studios and indie teams build gameplay systems in Unreal and C++."})]}),u.jsxs("div",{className:"flex flex-wrap justify-center md:justify-start gap-4",children:[u.jsxs("button",{onClick:()=>document.getElementById("projects")?.scrollIntoView({behavior:"smooth"}),className:"px-8 py-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue font-bold uppercase rounded-sm hover:bg-muted-gold dark:hover:bg-desaturated-purple transition-colors flex items-center gap-2 shadow-lg cursor-pointer",children:[u.jsx(Hh,{size:20})," See my projects"]}),u.jsxs("a",{href:zc,download:"Birkans_CV.pdf",className:"px-8 py-3 bg-transparent border-4 border-dark-brown dark:border-soft-white text-dark-brown dark:text-soft-white font-bold uppercase rounded-sm hover:bg-dark-brown hover:text-parchment dark:hover:bg-soft-white dark:hover:text-midnight-blue transition-colors flex items-center gap-2",children:[u.jsx(kc,{size:20})," Download CV"]})]})]}),u.jsx("div",{className:"md:w-1/3 flex justify-center",children:u.jsx("div",{className:"relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden border-4 border-dark-brown dark:border-soft-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500",children:u.jsx("img",{src:Jm,alt:"Birkan Ates",className:"w-full h-full object-cover"})})})]})]}),u.jsx("section",{id:"projects",className:"py-20 bg-parchment dark:bg-midnight-blue",children:u.jsxs("div",{className:"container mx-auto px-4",children:[u.jsx("h2",{className:"text-3xl md:text-4xl font-bold font-heading mb-12 text-center uppercase text-dark-brown dark:text-soft-white",children:"Featured Projects"}),u.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 mb-16",children:l.map(s=>u.jsx(Ac,{title:s.title,description:s.description,contributionSummary:s.contributionSummary,image:s.homeImage||s.image,link:`/projects/${s.id}`,time:s.time,engine:s.engine,language:s.language,versionControl:s.versionControl},s.id))}),u.jsx("h3",{className:"text-2xl font-bold font-heading mb-8 text-center uppercase text-muted-gold dark:text-moonlight-blue",children:"In Development"}),u.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto",children:c.map(s=>u.jsx(Ac,{title:s.title,description:s.description,contributionSummary:s.contributionSummary,image:s.homeImage||s.image,link:`/projects/${s.id}`,time:s.time,engine:s.engine,language:s.language,versionControl:s.versionControl,imageFit:"contain"},s.id))}),u.jsx("div",{className:"mt-16 text-center",children:u.jsxs("a",{href:zc,download:"Birkans_CV.pdf",className:"px-10 py-4 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue font-bold uppercase rounded-sm hover:bg-muted-gold dark:hover:bg-desaturated-purple transition-colors inline-flex items-center gap-2 shadow-xl text-lg",children:[u.jsx(kc,{size:24})," Download Full CV (PDF)"]})})]})})]})},Vn=({name:l,icon:c,imageSrc:s})=>u.jsxs("div",{className:"flex flex-col items-center justify-center gap-3 p-4 group",children:[u.jsx("div",{className:"w-20 h-20 flex items-center justify-center bg-parchment dark:bg-soft-white border-4 border-dark-brown dark:border-soft-white rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300 group-hover:border-muted-gold dark:group-hover:border-desaturated-purple",children:s?u.jsx("img",{src:s,alt:l,className:"w-12 h-12 object-contain"}):u.jsx("div",{className:"text-dark-brown dark:text-midnight-blue",children:c})}),u.jsx("span",{className:"font-bold uppercase text-sm tracking-wider",children:l})]}),eg="/BirkanAtesPortfolio/assets/profile-about-new-DYw2WlX5.webp",tg="/BirkanAtesPortfolio/assets/unity-logo-xfTt5dqp.png",ng="/BirkanAtesPortfolio/assets/unreal-logo-D8Si6UuG.png",rg="/BirkanAtesPortfolio/assets/cpp-logo-K58JSrZE.png",og="/BirkanAtesPortfolio/assets/csharp-logo-D-dI9gTc.png",ig="/BirkanAtesPortfolio/assets/github-logo-Dr8lduzb.png",ag="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUAAAAFACAMAAAD6TlWYAAACDVBMVEVHcEw/Pz9AQEA+Pj4/Pz8+Pj4/Pz9AQEA/Pz8/Pz89PT0/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9AQEA+Pj4/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9AQEA/Pz8/Pz8/Pz8/Pz8/Pz9AQEA/Pz8/Pz8/Pz8/Pz8/Pz8+Pj4/Pz8/Pz9AQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9AQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9AQEA/Pz8/Pz8/Pz9AQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8+Pj4/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9AQEBAQEA/Pz9AQEA/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz9AQEA/Pz8/Pz8/Pz9AQEA/Pz9AQEBAQEA/Pz8/Pz8/Pz8/Pz9AQEBAQEA/Pz8/Pz8/Pz9AQEB/8sWVAAAAr3RSTlMAAQIEBQMNDg8LAjh4sNTm7uvgwJBTGQKjopRxPkWrr61JTpt6RxBqxb1BBiRQpaadhmA0TGEJJlkdten8///+9c58IJqxr4jx8r8KloP2wrIU4vr9xHsq+I73+9a67NDYY/Tc2Z4claRE0aAbvV3H+ffS3XZnMhYumRdScxqqByMSExUih388CDAsbjWLOVL7Vd1sO3BIkeO2H+FGprslyFFm2GvoqECF1C9bKMrnPEZ1BAAACQlJREFUeAHszoMRA1EUAMCzFRv9V5lBzAKyO/h4DPhvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABhdBF+zImTZ/Fzl6fgB2mWPynKz2Or6nL7vVYcBr+UddN2/TCMxpPpbP4mf5G8+N21WV6t1ptt/i5nt28Pj9rjiTq7cGsjXfs4fg+2pJJMUhZ7s1vH3SX3bxo01LCwoQmwIakhL8XqOOwuVmHdpe5/4wnpOZCRJEzt6n4uRZ95vpF57isHSebQ3r3bP/z88JGjGaQlM0slO4c05Obl70kvKCwqLindvCShrLyClCoLQtY8kFZcVU0RZFTV1NoYr0nH7HX1pFDf0KjcZlMzReNACKnleNUJUklnKPFJkjnFCMWnW7X+UVwbVHgPqbRXHejoZAbATrHrC1dslan7TCIpHHUjFHt69iRTGCk5vd0M2PqMrce/NHsYcHr7K0gmvxMqIkXjA1r8Zzf5TZtLnD53npQuMBxtFwtCpQ2oAnr8Xw4GGTvcDLiHhjUDiq3/Hyq7xkoKhpFLowBLtk6bxAAkS2EtYEs3KAOOQTL9d83xiRYJcHbtJk2GSTODxcbLV64aKtqvjVw0ScDp6zco1E0PPF0XC2SO7CCgbSo5eTpguLIsySKBa4bVAXlmVpAjVcCsufmFoMWlsgYzwI3JGgH5qwq5WVJwFboh9e1Lyqw6VDXVkCVKACNgdEpQBTQPZCwEtVdbvz4rAV7Ngonpo8Cxwm+Wty5k5boD4NRZRcCJOVJuM3pA92fbt4LVGQ+4YVkdsIHUFAE/j6ct8QN2hpQUqxFwjSI7amTJX7xuoCDhk923LBKCTLdVASdCXy6VM05wazKpnEjygC0lFbJLyTey82QchbhzF8ZF0kURMCBjiOE79LYBA9b9gGjVH3DDhJaTlQJtE1xFx7CJZyqUAb8NDUiLbQznFCkJU91go5UUVvffmidFwJ6rbxuQ6gfBTctvH5C+s4GTdAcsM8Eykktyy5lmbHIMRA5Iu2uBSxmk8L0J8H9PKhWx9B4C0hTD5HoHAavPApc+0RlwtQdeK6kIIyIC+LoQOWDcDCBeUb6ADzAcG6TlvQS80gfPp+8gYOwBYKJaX8CKi9xhJQ0pezoR4K2OHJB+YIyWkdyPPvCFuA8X8EYPeO0dBKSfGD/P6QuY74NFMyAlNjIA98EoATc8sG0oxplzDIuLPlzAeTv4yLsIWMSw1OsKaPiF4fyONOWIAHgySsARJzrzSeZXPzhd+IABl34DT76DgAmtgH1eV8DffcDZetK03MQATkYJ+BXDcZtkyrrh+4w+YMAyN5wj7yDg7j5wQbyugBcYXCSQtn4ngKbYiAEzsgDvNMlMMnqSKbp3dA6k2HMMcV1rEonZkiJEDxgbqGErJz0BbwwCzhIKY8UMoHc5YsAqN7hol2qQb4yjCBSTSMw24U0CDvQB2QnqWbix4I9t111RA26IwOB5jYA/UDjWFshfgDKLRgB/Rgz4l53h+J3k0phP0k4DelpDt3nxkP6AlX8Dnf2kCijHmRoBZ0ICxm78BnRmkkbA7I1/tt05mEFb7kmAqZLCOLEPQGNshFHO1cvgtGV1wKQdB5TjA/F6Z+HbWQxuy1AH9Fjubztrz9EI2JsYlxs0O3/7gghwQYJGQEi2uyF8B2V3ANnBR262F8Bhkgc0rZIQlLJc/6CHgUEXKRwGn9txQKnWG7rPPbSTgJ1V8bObKha/v2ViwH6N1AH/zLuRvK09RSOgL7vml6BeuygBUls1aQbsHgshDsjOPXjoojAMXQAfUQR0/n3xtUfZFg/APVZSamb0Lu80oCkndJs3ZncUkP29QdnjDgmQWq9QkO67sIxkar5BWgH5z4MD2z6zGuh/hFQGfI8pjGkvMJqvCCjn+3yFVDIZ/l93GPDNjjGhnL89GaY3DOg0/9YR1ALwgWvxpB2wjsI5xwB/R2F87wA6/lIElMTXa/7WJwHGoydI7bEP3fnv9RwI0Tge9GVW4XeVKfSmAe2l9a+NOMBDcRQm4BcUzk8MYCaOtE0yuG1WEfBhWf1r348D4+dJw41x8Ln49xnQtrawGLSQoL2O3oN07hDD8aP+gIFEgGmFNGW0AlImKQJuH3wvd0L6mrScYZjWP+Ak8vYBqdQE/iVRd8BDowD4TAppKTsG+OeUAZ9uBczIZliukYbbZnBqxb8qoNDM6C7XHXDOggBzDmkZ7mW+ReEDUr4PfD1Oa9EGxul7/6qAlOcF7Of1BoybYQR0ad4zV+2YWI0UsOIRQxwgDS4vYDpISsJC4kcbkH6wQarTG5CqRhHAezXSX/kbo2sUKSB9Ywa3JWj+XxFsOSSQzGy//fjtjzbg1SzAsqo34EIXNkm9z0gu9lMvOM0QOWD8Twz3CGmIn/IBtZPzFGLp+jGgZvljDUhVp8EnY3UGpOensYn9D0LCkPDiJ4fGx9XKgOSaAF4mk4bcKRHozN7YSjj9wCgBDy8LioDG9xZwSNAX0NAIiDl6A54YYgR1vtyznpFCASkL1jMWCbaZaooWkI5IcO4hLfEbgWDs/vtJ/rVfq1dvnjF6AM/xHEE5iXiT31NA/FaX+SDUvbnIAWlABDcadAak+ksMQJIASXyZdmpysjjV3iKBzV9nUPSAw3bA7yJNeT/VMsCjZsuEeZQBW8//tatHudMXMh/I/P6uAoIhw0lRAsYdZriroo5ySlfsANdcfygB4CCAHQes8aQR0I2n8pdc/yj4pxTSFFvabHdIjAB2ivvWqrVmYTBD5iFF84vJW0pRrJleKZmmSKbK//MtgUJde/nbz09I4cjZiX6KaGUfj79IWTn1t2jjTc6W8Z9yKkiL6+XPexMpVEZhR0dNBoWz8P29r4pS0xqelFxJILV1r3qbrRTN4rXKWIrCsLryTG5l1UAyuUuVigsXhisr20lheXjJQJEtpVVRQLt17eSBmgMnpw4Op2z/ULlCsuJb85WV1QJFlBL25/F/rTxTmqb/tAcHAgAAAACC/K0HuQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4Cz2+4Nb1QlybAAAAABJRU5ErkJggg==",lg=()=>u.jsxs("div",{className:"py-20 container mx-auto px-4",children:[u.jsxs("div",{className:"max-w-6xl mx-auto mb-16",children:[u.jsx("h1",{className:"text-4xl md:text-5xl font-bold font-heading mb-12 uppercase text-dark-brown dark:text-soft-white text-center",children:"About Me"}),u.jsxs("div",{className:"flex flex-col md:flex-row gap-12 items-start",children:[u.jsxs("div",{className:"md:w-2/3 space-y-6 text-lg opacity-90 leading-relaxed",children:[u.jsx("p",{className:"font-bold text-xl",children:"Hi! I’m Birkan Ates, a game programmer and Futuregames graduate."}),u.jsxs("p",{children:["I work on ",u.jsx("strong",{children:"gameplay systems"}),", especially AI behaviours, procedural content generation and gameplay tools. I like building systems that designers can tune and extend without needing a programmer."]}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-xl font-bold uppercase mb-2 text-forest-green dark:text-moonlight-blue",children:"What I work with"}),u.jsxs("p",{className:"mb-2",children:["I mainly work in ",u.jsx("strong",{children:"Unreal Engine with C++"}),", where I build:"]}),u.jsxs("ul",{className:"list-disc list-inside space-y-1 ml-2",children:[u.jsxs("li",{children:[u.jsx("strong",{children:"AI behaviour systems"})," (StateTree, state machines, decision logic)"]}),u.jsxs("li",{children:[u.jsx("strong",{children:"Pathfinding and navigation"})," solutions"]}),u.jsxs("li",{children:[u.jsx("strong",{children:"Procedural generation"})," tools and systems"]}),u.jsxs("li",{children:[u.jsx("strong",{children:"Core gameplay mechanics"})," and supporting tools"]})]}),u.jsxs("p",{className:"mt-2",children:["I enjoy working ",u.jsx("strong",{children:"close to the engine layer"}),", designing systems that are ",u.jsx("strong",{children:"easy to extend, debug, and iterate on"})," throughout development."]})]}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-xl font-bold uppercase mb-2 text-forest-green dark:text-moonlight-blue",children:"How I approach programming"}),u.jsxs("p",{children:["I like breaking big gameplay problems into ",u.jsx("strong",{children:"small, clear systems"}),", whether that's AI decision-making, procedural environments or tools, and keeping that code ",u.jsx("strong",{children:"readable"})," as the project grows."]})]}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-xl font-bold uppercase mb-2 text-forest-green dark:text-moonlight-blue",children:"Background & flexibility"}),u.jsxs("p",{children:["I’ve been coding in ",u.jsx("strong",{children:"C# since 2018"}),", and later challenged myself by transitioning into ",u.jsx("strong",{children:"Unreal Engine and C++ at Futuregames"}),". This shift gave me a strong understanding of Unreal’s architecture and modern gameplay programming practices."]}),u.jsxs("p",{className:"mt-2",children:["Alongside Unreal, I also have experience working in ",u.jsx("strong",{children:"Unity (C#)"})," for rapid prototyping and smaller projects, giving me ",u.jsx("strong",{children:"flexibility across engines"})," and workflows."]})]}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-xl font-bold uppercase mb-2 text-forest-green dark:text-moonlight-blue",children:"Looking ahead"}),u.jsxs("p",{children:["I’m taking on ",u.jsx("strong",{children:"freelance work"})," and happy to help studios and indie teams with ",u.jsx("strong",{children:"AI, gameplay or tools programming"})," in Unreal and C++. Whether you need a new system built, an existing one fixed or an extra programmer for a milestone, ",u.jsx(it,{to:"/contact",className:"font-bold underline underline-offset-4 decoration-2 hover:text-muted-gold dark:hover:text-desaturated-purple",children:"get in touch"}),"."]})]})]}),u.jsx("div",{className:"md:w-1/3 flex justify-center md:justify-end",children:u.jsx("div",{className:"w-full max-w-sm rounded-lg border-4 border-dark-brown dark:border-soft-white overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-300",children:u.jsx("img",{src:eg,alt:"Birkan Ates",className:"w-full h-full object-cover"})})})]})]}),u.jsxs("div",{className:"mb-20",children:[u.jsx("h2",{className:"text-3xl font-bold font-heading mb-10 text-center uppercase text-forest-green dark:text-desaturated-purple",children:"Skills"}),u.jsxs("div",{className:"flex flex-wrap justify-center gap-8 mb-6",children:[u.jsx(Vn,{name:"Unity",imageSrc:tg}),u.jsx(Vn,{name:"Unreal Engine",imageSrc:ng}),u.jsx(Vn,{name:"C++",imageSrc:rg}),u.jsx(Vn,{name:"C#",imageSrc:og}),u.jsx(Vn,{name:"GitHub",imageSrc:ig}),u.jsx(Vn,{name:"Perforce",imageSrc:ag})]})]}),u.jsxs("div",{className:"bg-parchment/50 dark:bg-midnight-blue/50 border-4 border-dark-brown dark:border-soft-white p-8 md:p-12 rounded-sm max-w-5xl mx-auto",children:[u.jsx("h2",{className:"text-3xl font-bold font-heading mb-10 text-center uppercase text-dark-brown dark:text-soft-white",children:"What I Focus On"}),u.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8",children:[u.jsxs("div",{className:"flex gap-4",children:[u.jsx("div",{className:"p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue h-fit rounded-sm",children:u.jsx(Gh,{size:24})}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-xl font-bold uppercase mb-2",children:"Gameplay Systems"}),u.jsx("p",{className:"opacity-80",children:"Designing and implementing core gameplay loops, character mechanics, and interaction systems that feel responsive and satisfying."})]})]}),u.jsxs("div",{className:"flex gap-4",children:[u.jsx("div",{className:"p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue h-fit rounded-sm",children:u.jsx(Ch,{size:24})}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-xl font-bold uppercase mb-2",children:"AI Systems"}),u.jsx("p",{className:"opacity-80",children:"NPC and enemy behaviour built with StateTree, GOAP and state machines."})]})]}),u.jsxs("div",{className:"flex gap-4",children:[u.jsx("div",{className:"p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue h-fit rounded-sm",children:u.jsx(Dh,{size:24})}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-xl font-bold uppercase mb-2",children:"Procedural Content Generation"}),u.jsx("p",{className:"opacity-80",children:"Developing algorithms for generating levels, items, and events to ensure replayability and variety."})]})]}),u.jsxs("div",{className:"flex gap-4",children:[u.jsx("div",{className:"p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue h-fit rounded-sm",children:u.jsx(Jh,{size:24})}),u.jsxs("div",{children:[u.jsx("h3",{className:"text-xl font-bold uppercase mb-2",children:"Tools Programming"}),u.jsx("p",{className:"opacity-80",children:"Custom editors and workflow tools that let designers iterate without waiting on a programmer."})]})]})]})]})]}),sg=()=>u.jsxs("div",{className:"container mx-auto px-4 py-20 min-h-[80vh] flex flex-col items-center justify-center",children:[u.jsx("h1",{className:"text-4xl md:text-5xl font-bold font-heading mb-12 uppercase text-dark-brown dark:text-soft-white text-center",children:"Get In Touch"}),u.jsx("div",{className:"max-w-xl w-full",children:u.jsxs("div",{className:"bg-parchment dark:bg-midnight-blue border-4 border-dark-brown dark:border-soft-white p-8 rounded-sm shadow-lg flex flex-col justify-center space-y-8",children:[u.jsx("p",{className:"text-lg opacity-90",children:"I'm available for freelance work in gameplay, AI and tools programming. Tell me about your project. Email is the fastest way to reach me."}),u.jsxs("div",{className:"space-y-6",children:[u.jsxs("a",{href:"mailto:BillyAtes.Freelance@hotmail.com",className:"flex items-center gap-4 text-xl font-bold hover:text-muted-gold dark:hover:text-desaturated-purple transition-colors group",children:[u.jsx("div",{className:"p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue rounded-full group-hover:scale-110 transition-transform",children:u.jsx(ed,{size:24})}),u.jsx("span",{children:"BillyAtes.Freelance@hotmail.com"})]}),u.jsxs("a",{href:"https://www.linkedin.com/in/birkan-ates-b5a40b2ab/",target:"_blank",rel:"noopener noreferrer",className:"flex items-center gap-4 text-xl font-bold hover:text-muted-gold dark:hover:text-desaturated-purple transition-colors group",children:[u.jsx("div",{className:"p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue rounded-full group-hover:scale-110 transition-transform",children:u.jsx(Yc,{size:24})}),u.jsx("span",{children:"LinkedIn Profile"})]}),u.jsxs("a",{href:"https://github.com/DullySkull",target:"_blank",rel:"noopener noreferrer",className:"flex items-center gap-4 text-xl font-bold hover:text-muted-gold dark:hover:text-desaturated-purple transition-colors group",children:[u.jsx("div",{className:"p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue rounded-full group-hover:scale-110 transition-transform",children:u.jsx(Jc,{size:24})}),u.jsx("span",{children:"GitHub Profile"})]}),u.jsxs("a",{href:"https://itch.io/profile/dullyskull",target:"_blank",rel:"noopener noreferrer",className:"flex items-center gap-4 text-xl font-bold hover:text-muted-gold dark:hover:text-desaturated-purple transition-colors group",children:[u.jsx("div",{className:"p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue rounded-full group-hover:scale-110 transition-transform",children:u.jsx($o,{size:24})}),u.jsx("span",{children:"Itch.io Profile"})]}),u.jsxs("a",{href:"tel:+46761938665",className:"flex items-center gap-4 text-xl font-bold hover:text-muted-gold dark:hover:text-desaturated-purple transition-colors group",children:[u.jsx("div",{className:"p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue rounded-full group-hover:scale-110 transition-transform",children:u.jsx(em,{size:24})}),u.jsx("span",{children:"+46 76 193 86 65"})]})]})]})})]}),ug=({dive:l})=>{const[c,s]=N.useState(!1),[p,g]=N.useState(0),S=()=>{l.images&&g(C=>(C+1)%l.images.length)},x=()=>{l.images&&g(C=>(C-1+l.images.length)%l.images.length)};return u.jsxs("section",{className:"bg-white/50 dark:bg-black/20 p-6 rounded-sm border-l-4 border-forest-green dark:border-moonlight-blue mb-8",children:[u.jsx("h3",{className:"text-xl font-bold mb-3 uppercase text-forest-green dark:text-moonlight-blue",children:l.title}),u.jsx("p",{className:"mb-4 opacity-90 whitespace-pre-line",children:l.content}),l.images&&l.images.length>0&&u.jsx("div",{className:"mb-6 relative group",children:u.jsxs("div",{className:"relative aspect-video bg-black/50 rounded-sm overflow-hidden border-2 border-dark-brown/20 dark:border-soft-white/20",children:[u.jsx("img",{src:l.images[p],alt:`${l.title} screenshot ${p+1}`,className:"w-full h-full object-contain"}),l.images.length>1&&u.jsxs(u.Fragment,{children:[u.jsx("button",{onClick:x,className:"absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-forest-green transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100","aria-label":"Previous image",children:u.jsx(bh,{size:20})}),u.jsx("button",{onClick:S,className:"absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-forest-green transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100","aria-label":"Next image",children:u.jsx(Eh,{size:20})}),u.jsx("div",{className:"absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1","aria-hidden":"true",children:l.images.map((C,k)=>u.jsx("div",{className:`w-2 h-2 rounded-full transition-colors ${k===p?"bg-white":"bg-white/50"}`},k))})]})]})}),l.code&&u.jsxs("div",{className:"mt-4",children:[u.jsxs("button",{onClick:()=>s(!c),"aria-expanded":c,className:"flex items-center gap-2 text-sm font-bold uppercase text-dark-brown dark:text-soft-white hover:text-muted-gold dark:hover:text-desaturated-purple transition-colors",children:[c?u.jsx(Ih,{size:16}):u.jsx($c,{size:16}),c?"Hide Code":"View Code"]}),c&&u.jsx("pre",{className:"mt-4 bg-dark-brown text-parchment p-4 rounded-sm overflow-x-auto text-sm font-mono shadow-inner",children:u.jsx("code",{children:l.code})})]})]})},cg=()=>{const{id:l}=Up(),c=rl.find(s=>s.id===l);return c?u.jsxs("div",{className:"min-h-screen pb-20",children:[u.jsxs("div",{className:"relative h-[50vh] min-h-[400px]",children:[u.jsx("img",{src:c.image,alt:c.title,className:`w-full h-full object-cover ${c.id==="whisper-of-seasons"?"object-bottom":"object-center"}`}),u.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30"}),u.jsxs("div",{className:"absolute bottom-0 left-0 w-full p-8 container mx-auto",children:[u.jsxs(it,{to:"/",className:"inline-flex items-center gap-2 text-white mb-4 hover:text-muted-gold transition-colors font-bold uppercase text-sm bg-black/50 px-3 py-1 rounded-sm backdrop-blur-sm",children:[u.jsx(wh,{size:16})," Back to Home"]}),c.externalLink&&u.jsxs("a",{href:c.externalLink,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 text-white mb-4 ml-4 hover:text-muted-gold transition-colors font-bold uppercase text-sm bg-forest-green/80 px-3 py-1 rounded-sm backdrop-blur-sm",children:[u.jsx(Lh,{size:16})," ",c.externalLink.includes("steampowered")?"View on Steam":"Play on Itch.io"]}),u.jsx("h1",{className:"text-4xl md:text-6xl font-bold font-heading text-white drop-shadow-lg uppercase mb-2",children:c.title}),u.jsx("p",{className:"text-lg text-white/90 font-medium max-w-2xl drop-shadow-md",children:c.description})]})]}),u.jsxs("div",{className:"container mx-auto px-4 mt-12",children:[u.jsxs("div",{className:"flex flex-wrap gap-6 mb-12 p-6 bg-parchment dark:bg-midnight-blue border-4 border-dark-brown dark:border-soft-white rounded-sm shadow-md",children:[u.jsxs("div",{className:"flex items-center gap-2 font-bold uppercase text-sm",children:[u.jsx(Xc,{className:"text-muted-gold dark:text-desaturated-purple"}),u.jsx("span",{children:c.time})]}),u.jsxs("div",{className:"flex items-center gap-2 font-bold uppercase text-sm",children:[u.jsx($o,{className:"text-muted-gold dark:text-desaturated-purple"}),u.jsx("span",{children:c.engine})]}),u.jsxs("div",{className:"flex items-center gap-2 font-bold uppercase text-sm",children:[u.jsx(qc,{className:"text-muted-gold dark:text-desaturated-purple"}),u.jsx("span",{children:c.language})]}),u.jsxs("div",{className:"flex items-center gap-2 font-bold uppercase text-sm",children:[u.jsx(Zc,{className:"text-muted-gold dark:text-desaturated-purple"}),u.jsx("span",{children:c.versionControl})]})]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-12",children:[u.jsxs("div",{className:"lg:col-span-2 space-y-12",children:[c.gallery&&c.gallery.length>0&&u.jsxs("section",{children:[u.jsx("h2",{className:"text-2xl font-bold font-heading mb-6 uppercase text-dark-brown dark:text-soft-white border-b-4 border-muted-gold dark:border-desaturated-purple pb-2 inline-block",children:"Gallery"}),u.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:c.gallery.map((s,p)=>u.jsx("a",{href:s,target:"_blank",rel:"noopener noreferrer",className:"block rounded-sm overflow-hidden border-2 border-dark-brown dark:border-soft-white shadow-md hover:border-muted-gold dark:hover:border-desaturated-purple transition-colors","aria-label":`Open ${c.title} screenshot ${p+1} full size`,children:u.jsx("img",{src:s,alt:`${c.title} screenshot ${p+1}`,loading:"lazy",className:"w-full aspect-video object-cover bg-black/40"})},p))})]}),c.video&&u.jsxs("section",{children:[u.jsx("h2",{className:"text-2xl font-bold font-heading mb-6 uppercase text-dark-brown dark:text-soft-white border-b-4 border-muted-gold dark:border-desaturated-purple pb-2 inline-block",children:"Gameplay Video"}),u.jsx("div",{className:"aspect-video w-full rounded-sm overflow-hidden border-4 border-dark-brown dark:border-soft-white shadow-lg",children:c.video.endsWith(".mp4")?u.jsx("video",{src:c.video,"aria-label":`${c.title} Gameplay`,className:"w-full h-full object-cover bg-black",autoPlay:!0,loop:!0,muted:!0,playsInline:!0,controls:!0}):u.jsx("iframe",{src:c.video,title:`${c.title} Gameplay`,className:"w-full h-full",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})})]}),u.jsxs("section",{children:[u.jsx("h2",{className:"text-2xl font-bold font-heading mb-4 uppercase text-dark-brown dark:text-soft-white border-b-4 border-muted-gold dark:border-desaturated-purple pb-2 inline-block",children:"Code Overview"}),u.jsx("p",{className:"text-lg opacity-90 leading-relaxed",children:c.techOverview})]}),c.deepDives.map((s,p)=>u.jsx(ug,{dive:s},p))]}),u.jsx("div",{className:"lg:col-span-1",children:u.jsxs("div",{className:"bg-parchment dark:bg-midnight-blue border-4 border-dark-brown dark:border-soft-white p-6 rounded-sm sticky top-24",children:[c.internship&&u.jsxs("div",{className:"mb-8 p-4 bg-black/5 dark:bg-white/5 border-l-4 border-forest-green dark:border-moonlight-blue rounded-sm",children:[u.jsx("h3",{className:"text-xl font-bold font-heading mb-3 uppercase text-dark-brown dark:text-soft-white",children:"Internship"}),u.jsx("p",{className:"text-sm font-bold",children:c.internship.role}),u.jsx("p",{className:"text-sm font-bold text-forest-green dark:text-moonlight-blue",children:c.internship.company}),u.jsx("p",{className:"text-xs font-bold uppercase tracking-wide opacity-80 mt-1 mb-3",children:c.internship.period}),u.jsx("p",{className:"text-sm opacity-90",children:c.internship.note})]}),u.jsx("h3",{className:"text-xl font-bold font-heading mb-6 uppercase text-dark-brown dark:text-soft-white border-b-2 border-dark-brown/20 dark:border-soft-white/20 pb-2",children:"Key Contributions"}),u.jsx("ul",{className:"space-y-4",children:c.contributions.map((s,p)=>u.jsxs("li",{className:"flex items-start gap-3",children:[u.jsx("div",{className:"mt-1 text-forest-green dark:text-desaturated-purple",children:u.jsx("div",{className:"w-2 h-2 bg-current rounded-full"})}),u.jsx("span",{className:"text-sm font-medium opacity-90",children:s})]},p))}),c.contributionsGif&&u.jsx("div",{className:"mt-6 rounded-sm overflow-hidden border-2 border-dark-brown dark:border-soft-white shadow-md",children:u.jsx("video",{src:c.contributionsGif,"aria-label":`${c.title} Contributions Showcase`,className:"w-full h-auto object-cover",autoPlay:!0,loop:!0,muted:!0,playsInline:!0})})]})})]})]})]}):u.jsx(eh,{to:"/",replace:!0})};function dg(){return u.jsxs(uh,{children:[u.jsx(am,{}),u.jsx(im,{children:u.jsxs(nh,{children:[u.jsx(Nr,{path:"/",element:u.jsx(Ym,{})}),u.jsx(Nr,{path:"/about",element:u.jsx(lg,{})}),u.jsx(Nr,{path:"/contact",element:u.jsx(sg,{})}),u.jsx(Nr,{path:"/projects/:id",element:u.jsx(cg,{})})]})})]})}console.log("Application starting...");try{const l=document.getElementById("root");if(!l)throw new Error("Root element not found");up.createRoot(l).render(u.jsx(N.StrictMode,{children:u.jsx(dg,{})})),console.log("Application mounted successfully")}catch(l){console.error("Application failed to mount:",l)}
//# sourceMappingURL=index-BthqwcTe.js.map
