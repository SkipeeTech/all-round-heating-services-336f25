function ye(t,o){for(var l=0;l<o.length;l++){const c=o[l];if(typeof c!="string"&&!Array.isArray(c)){for(const u in c)if(u!=="default"&&!(u in t)){const m=Object.getOwnPropertyDescriptor(c,u);m&&Object.defineProperty(t,u,m.get?m:{enumerable:!0,get:()=>c[u]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}function me(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var H={exports:{}},z={},U={exports:{}},i={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K;function fe(){if(K)return i;K=1;var t=Symbol.for("react.element"),o=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),m=Symbol.for("react.provider"),a=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),$=Symbol.for("react.memo"),f=Symbol.for("react.lazy"),S=Symbol.iterator;function d(e){return e===null||typeof e!="object"?null:(e=S&&e[S]||e["@@iterator"],typeof e=="function"?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,F={};function C(e,r,p){this.props=e,this.context=r,this.refs=F,this.updater=p||h}C.prototype.isReactComponent={},C.prototype.setState=function(e,r){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,r,"setState")},C.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function B(){}B.prototype=C.prototype;function E(e,r,p){this.props=e,this.context=r,this.refs=F,this.updater=p||h}var T=E.prototype=new B;T.constructor=E,R(T,C.prototype),T.isPureReactComponent=!0;var W=Array.isArray,X=Object.prototype.hasOwnProperty,A={current:null},G={key:!0,ref:!0,__self:!0,__source:!0};function J(e,r,p){var g,y={},k=null,_=null;if(r!=null)for(g in r.ref!==void 0&&(_=r.ref),r.key!==void 0&&(k=""+r.key),r)X.call(r,g)&&!G.hasOwnProperty(g)&&(y[g]=r[g]);var v=arguments.length-2;if(v===1)y.children=p;else if(1<v){for(var x=Array(v),N=0;N<v;N++)x[N]=arguments[N+2];y.children=x}if(e&&e.defaultProps)for(g in v=e.defaultProps,v)y[g]===void 0&&(y[g]=v[g]);return{$$typeof:t,type:e,key:k,ref:_,props:y,_owner:A.current}}function ue(e,r){return{$$typeof:t,type:e.type,key:r,ref:e.ref,props:e.props,_owner:e._owner}}function O(e){return typeof e=="object"&&e!==null&&e.$$typeof===t}function de(e){var r={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(p){return r[p]})}var Z=/\/+/g;function q(e,r){return typeof e=="object"&&e!==null&&e.key!=null?de(""+e.key):r.toString(36)}function P(e,r,p,g,y){var k=typeof e;(k==="undefined"||k==="boolean")&&(e=null);var _=!1;if(e===null)_=!0;else switch(k){case"string":case"number":_=!0;break;case"object":switch(e.$$typeof){case t:case o:_=!0}}if(_)return _=e,y=y(_),e=g===""?"."+q(_,0):g,W(y)?(p="",e!=null&&(p=e.replace(Z,"$&/")+"/"),P(y,r,p,"",function(N){return N})):y!=null&&(O(y)&&(y=ue(y,p+(!y.key||_&&_.key===y.key?"":(""+y.key).replace(Z,"$&/")+"/")+e)),r.push(y)),1;if(_=0,g=g===""?".":g+":",W(e))for(var v=0;v<e.length;v++){k=e[v];var x=g+q(k,v);_+=P(k,r,p,x,y)}else if(x=d(e),typeof x=="function")for(e=x.call(e),v=0;!(k=e.next()).done;)k=k.value,x=g+q(k,v++),_+=P(k,r,p,x,y);else if(k==="object")throw r=String(e),Error("Objects are not valid as a React child (found: "+(r==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":r)+"). If you meant to render a collection of children, use an array instead.");return _}function I(e,r,p){if(e==null)return e;var g=[],y=0;return P(e,g,"","",function(k){return r.call(p,k,y++)}),g}function pe(e){if(e._status===-1){var r=e._result;r=r(),r.then(function(p){(e._status===0||e._status===-1)&&(e._status=1,e._result=p)},function(p){(e._status===0||e._status===-1)&&(e._status=2,e._result=p)}),e._status===-1&&(e._status=0,e._result=r)}if(e._status===1)return e._result.default;throw e._result}var w={current:null},L={transition:null},he={ReactCurrentDispatcher:w,ReactCurrentBatchConfig:L,ReactCurrentOwner:A};function Y(){throw Error("act(...) is not supported in production builds of React.")}return i.Children={map:I,forEach:function(e,r,p){I(e,function(){r.apply(this,arguments)},p)},count:function(e){var r=0;return I(e,function(){r++}),r},toArray:function(e){return I(e,function(r){return r})||[]},only:function(e){if(!O(e))throw Error("React.Children.only expected to receive a single React element child.");return e}},i.Component=C,i.Fragment=l,i.Profiler=u,i.PureComponent=E,i.StrictMode=c,i.Suspense=b,i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=he,i.act=Y,i.cloneElement=function(e,r,p){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var g=R({},e.props),y=e.key,k=e.ref,_=e._owner;if(r!=null){if(r.ref!==void 0&&(k=r.ref,_=A.current),r.key!==void 0&&(y=""+r.key),e.type&&e.type.defaultProps)var v=e.type.defaultProps;for(x in r)X.call(r,x)&&!G.hasOwnProperty(x)&&(g[x]=r[x]===void 0&&v!==void 0?v[x]:r[x])}var x=arguments.length-2;if(x===1)g.children=p;else if(1<x){v=Array(x);for(var N=0;N<x;N++)v[N]=arguments[N+2];g.children=v}return{$$typeof:t,type:e.type,key:y,ref:k,props:g,_owner:_}},i.createContext=function(e){return e={$$typeof:a,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:m,_context:e},e.Consumer=e},i.createElement=J,i.createFactory=function(e){var r=J.bind(null,e);return r.type=e,r},i.createRef=function(){return{current:null}},i.forwardRef=function(e){return{$$typeof:j,render:e}},i.isValidElement=O,i.lazy=function(e){return{$$typeof:f,_payload:{_status:-1,_result:e},_init:pe}},i.memo=function(e,r){return{$$typeof:$,type:e,compare:r===void 0?null:r}},i.startTransition=function(e){var r=L.transition;L.transition={};try{e()}finally{L.transition=r}},i.unstable_act=Y,i.useCallback=function(e,r){return w.current.useCallback(e,r)},i.useContext=function(e){return w.current.useContext(e)},i.useDebugValue=function(){},i.useDeferredValue=function(e){return w.current.useDeferredValue(e)},i.useEffect=function(e,r){return w.current.useEffect(e,r)},i.useId=function(){return w.current.useId()},i.useImperativeHandle=function(e,r,p){return w.current.useImperativeHandle(e,r,p)},i.useInsertionEffect=function(e,r){return w.current.useInsertionEffect(e,r)},i.useLayoutEffect=function(e,r){return w.current.useLayoutEffect(e,r)},i.useMemo=function(e,r){return w.current.useMemo(e,r)},i.useReducer=function(e,r,p){return w.current.useReducer(e,r,p)},i.useRef=function(e){return w.current.useRef(e)},i.useState=function(e){return w.current.useState(e)},i.useSyncExternalStore=function(e,r,p){return w.current.useSyncExternalStore(e,r,p)},i.useTransition=function(){return w.current.useTransition()},i.version="18.3.1",i}var Q;function oe(){return Q||(Q=1,U.exports=fe()),U.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var D;function ge(){if(D)return z;D=1;var t=oe(),o=Symbol.for("react.element"),l=Symbol.for("react.fragment"),c=Object.prototype.hasOwnProperty,u=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function a(j,b,$){var f,S={},d=null,h=null;$!==void 0&&(d=""+$),b.key!==void 0&&(d=""+b.key),b.ref!==void 0&&(h=b.ref);for(f in b)c.call(b,f)&&!m.hasOwnProperty(f)&&(S[f]=b[f]);if(j&&j.defaultProps)for(f in b=j.defaultProps,b)S[f]===void 0&&(S[f]=b[f]);return{$$typeof:o,type:j,key:d,ref:h,props:S,_owner:u.current}}return z.Fragment=l,z.jsx=a,z.jsxs=a,z}var ee;function xe(){return ee||(ee=1,H.exports=ge()),H.exports}var n=xe(),M=oe();const ke=me(M),gt=ye({__proto__:null,default:ke},[M]);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),_e=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(o,l,c)=>c?c.toUpperCase():l.toLowerCase()),te=t=>{const o=_e(t);return o.charAt(0).toUpperCase()+o.slice(1)},ae=(...t)=>t.filter((o,l,c)=>!!o&&o.trim()!==""&&c.indexOf(o)===l).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var be={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const we=M.forwardRef(({color:t="currentColor",size:o=24,strokeWidth:l=2,absoluteStrokeWidth:c,className:u="",children:m,iconNode:a,...j},b)=>M.createElement("svg",{ref:b,...be,width:o,height:o,stroke:t,strokeWidth:c?Number(l)*24/Number(o):l,className:ae("lucide",u),...j},[...a.map(([$,f])=>M.createElement($,f)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s=(t,o)=>{const l=M.forwardRef(({className:c,...u},m)=>M.createElement(we,{ref:m,iconNode:o,className:ae(`lucide-${ve(te(t))}`,`lucide-${t}`,c),...u}));return l.displayName=te(t),l};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],xt=s("award",Se);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],kt=s("calculator",je);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]],vt=s("calendar-check",Ne);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Me=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],_t=s("calendar",Me);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],bt=s("car",$e);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ce=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],wt=s("check",Ce);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],St=s("chevron-down",Re);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ze=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],se=s("chevron-left",ze);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pe=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],ce=s("chevron-right",Pe);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],jt=s("circle-check",Ie);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],Nt=s("clipboard-list",Le);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Mt=s("clock",Ee);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Te=[["path",{d:"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",key:"1yo7s0"}],["path",{d:"m12 9 6 6",key:"anjzzh"}],["path",{d:"m18 9-6 6",key:"1fp51s"}]],$t=s("delete",Te);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ae=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",key:"c7niix"}]],Ct=s("droplet",Ae);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],Rt=s("facebook",Oe);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=[["path",{d:"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9",key:"eefl8a"}],["path",{d:"m18 15 4-4",key:"16gjal"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",key:"b7pghm"}]],zt=s("hammer",qe);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],Pt=s("house",He);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],It=s("instagram",Ue);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ve=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],Lt=s("linkedin",Ve);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Et=s("loader-circle",Fe);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],Tt=s("mail",Be);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],At=s("map-pin",We);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe=[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]],Ot=s("menu",Xe);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],qt=s("message-circle",Ge);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M13 8H7",key:"14i4kc"}],["path",{d:"M17 12H7",key:"16if0g"}]],Ht=s("message-square-text",Je);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],Ut=s("moon",Ze);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]],Vt=s("music-2",Ye);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],Ft=s("phone",Ke);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Bt=s("refresh-cw",Qe);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const De=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],Wt=s("search",De);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const et=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Xt=s("send",et);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Gt=s("shield",tt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Jt=s("sparkles",rt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Zt=s("star",nt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Yt=s("sun",ot);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],Kt=s("twitter",at);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]],Qt=s("upload",st);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],Dt=s("wrench",ct);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],er=s("x",it);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],tr=s("youtube",lt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],rr=s("zap",ut),re="images.unsplash.com";function dt(t,o){if(typeof t!="string"||!t.trim())return t;const l=t.trim();if(!l.includes(re))return t;try{const c=new URL(l.startsWith("http")?l:`https://${l}`);if(c.hostname!==re)return t;const u=parseInt(c.searchParams.get("w")||"",10),m=parseInt(c.searchParams.get("h")||"",10);if(Number.isFinite(u)&&u>0&&u<=64||Number.isFinite(m)&&m>0&&m<=64)return l;const a=new URL(c.origin+c.pathname);return o==="sliderAtf"?(a.searchParams.set("w","1400"),a.searchParams.set("q","65"),a.searchParams.set("fm","webp"),a.searchParams.set("fit","crop"),a.searchParams.set("auto","compress")):o==="atf"?(a.searchParams.set("w","1200"),a.searchParams.set("q","75"),a.searchParams.set("fm","webp"),a.searchParams.set("fit","crop"),a.searchParams.set("auto","compress")):(a.searchParams.set("w","800"),a.searchParams.set("q","70"),a.searchParams.set("fm","webp"),a.searchParams.set("fit","crop"),a.searchParams.set("auto","compress")),a.toString()}catch{return t}}const pt="px-8 sm:px-12 md:px-20 lg:px-40";function V(t){return typeof t=="string"?t:t!=null&&typeof t=="object"&&"url"in t&&typeof t.url=="string"?t.url:""}function ht(t){const o=(t.sliderImages||[]).map((u,m)=>({id:u.id||`slide-${m}`,imageUrl:dt(V(u.imageUrl??u.image_url),"sliderAtf"),caption:V(u.caption),link:V(u.link)})),l={h1:t.typographyH1||{size:"56px",weight:700,lineHeight:1.1,letterSpacing:"-0.02em"},h2:t.typographyH2||{size:"48px",weight:700,lineHeight:1.2,letterSpacing:"-0.01em"},h3:t.typographyH3||{size:"32px",weight:600,lineHeight:1.3,letterSpacing:"0em"},h4:t.typographyH4||{size:"24px",weight:600,lineHeight:1.4,letterSpacing:"0em"},body:t.typographyBody||{size:"16px",weight:400,lineHeight:1.6},bodyLarge:t.typographyBodyLarge||{size:"18px",weight:400,lineHeight:1.6},label:t.typographyLabel||{size:"13px",weight:600,letterSpacing:"0.05em",transform:"uppercase"}},c={xs:t.spacingXs||"6px",sm:t.spacingSm||"12px",md:t.spacingMd||"18px",lg:t.spacingLg||"24px",xl:t.spacingXl||"36px",xxl:t.spacingXxl||"60px"};return{sliderImages:o,sliderImagesSectionTitle:t.sliderImagesSectionTitle||"Gallery",sliderImagesSectionSubtitle:t.sliderImagesSectionSubtitle||"IMAGES",typography:l,spacing:c}}function ie(t){const o=t||{};return{"--bg":o.backgroundColor||void 0,"--text":o.textColor||void 0,"--font-family":o.fontFamily||void 0,"--font-weight":o.fontWeight!=null?String(o.fontWeight):void 0,"--accent":o.primaryColor||void 0,"--accent2":o.secondaryColor||void 0}}const le="typo-role-h1 font-[family-name:var(--font-family)] font-bold leading-[1.1] tracking-tight text-[var(--text)] lg:max-w-4xl",nr="font-[family-name:var(--font-family)] text-[1.125rem] font-semibold leading-[1.15] tracking-tight text-[var(--text)] md:text-[1.5rem] lg:text-[2rem]";function yt({siteData:t}){var S;const[o,l]=M.useState(0),{sliderImages:c,sliderImagesSectionTitle:u,sliderImagesSectionSubtitle:m}=ht(t),a=c.length;if(M.useEffect(()=>{if(a<=1)return;const d=setInterval(()=>{l(h=>(h+1)%a)},5e3);return()=>clearInterval(d)},[a]),c.length===0)return null;const j=ie((S=t.sectionTokens)==null?void 0:S.sliderImages),b=()=>l(d=>(d-1+a)%a),$=()=>l(d=>(d+1)%a),f=(d,h)=>{const R=h===0&&h===o;return n.jsx("div",{className:`h-full min-w-0 w-full ${h===o?"block relative":"absolute left-0 top-0 hidden"}`,children:typeof d.link=="string"&&d.link.trim()!==""?n.jsxs("a",{href:d.link,target:"_blank",rel:"noopener noreferrer",className:"block h-full w-full no-underline text-inherit",children:[n.jsx("img",{src:d.imageUrl,alt:d.caption||"Slide",width:1200,height:675,className:"block h-full w-full min-w-0 object-cover object-center",...R?{fetchPriority:"high",loading:"eager"}:{loading:"lazy"},decoding:"async"}),d.caption&&n.jsx("div",{className:"absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6 font-[family-name:var(--font-family)] text-lg text-white",children:d.caption})]}):n.jsxs(n.Fragment,{children:[n.jsx("img",{src:d.imageUrl,alt:d.caption||"Slide",width:1200,height:675,className:"block h-full w-full min-w-0 object-cover object-center",...R?{fetchPriority:"high",loading:"eager"}:{loading:"lazy"},decoding:"async"}),d.caption&&n.jsx("div",{className:"absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6 font-[family-name:var(--font-family)] text-lg text-white",children:d.caption})]})},d.id??h)};return n.jsx("section",{id:"slider-images",className:`w-full bg-[var(--bg)] py-8 md:py-10 mb-24 md:mb-32 lg:mb-40 ${pt}`,style:{...j,background:"var(--bg)"},children:n.jsxs("div",{className:"mx-auto w-full max-w-[1280px] lg:max-w-none",children:[n.jsxs("div",{className:"mx-auto mb-8 md:mb-10 max-w-3xl text-center",children:[n.jsx("p",{className:"font-[family-name:var(--font-family)] text-sm uppercase tracking-wider text-[var(--text)] opacity-80 mb-2 leading-snug",children:m}),n.jsx("h2",{className:`${le} m-0`,children:u})]}),n.jsxs("div",{className:"relative w-full overflow-hidden rounded-none bg-[var(--surface)]",children:[n.jsxs("div",{className:"relative w-full min-h-[12.5rem] max-h-[420px] aspect-video",children:[c.map((d,h)=>f(d,h)),a>1&&n.jsxs(n.Fragment,{children:[n.jsx("button",{type:"button",onClick:b,"aria-label":"Previous slide",className:"absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border-none bg-[var(--surface)] shadow-md hover:opacity-90",children:n.jsx(se,{className:"h-6 w-6 text-[var(--text)]"})}),n.jsx("button",{type:"button",onClick:$,"aria-label":"Next slide",className:"absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border-none bg-[var(--surface)] shadow-md hover:opacity-90",children:n.jsx(ce,{className:"h-6 w-6 text-[var(--text)]"})})]})]}),a>1&&n.jsx("div",{className:"flex justify-center gap-2 p-4",children:c.map((d,h)=>n.jsx("button",{type:"button","aria-label":`Go to slide ${h+1}`,onClick:()=>l(h),className:`h-2.5 w-2.5 shrink-0 cursor-pointer rounded-full border-none p-0 ${h===o?"bg-[var(--accent)]":"bg-[var(--stroke)]"}`},h))})]})]})})}function or({siteData:t}){return n.jsx(yt,{siteData:t})}function mt(t){const o=(t.testimonials||[]).map((u,m)=>({id:u.id||`st-${m}`,quote:u.quote||u.content||"",author:u.author||u.name||"",rating:u.rating??5,imageUrl:u.imageUrl||u.image_url||""})),l={h1:t.typographyH1||{size:"56px",weight:700,lineHeight:1.1,letterSpacing:"-0.02em"},h2:t.typographyH2||{size:"48px",weight:700,lineHeight:1.2,letterSpacing:"-0.01em"},h3:t.typographyH3||{size:"32px",weight:600,lineHeight:1.3,letterSpacing:"0em"},h4:t.typographyH4||{size:"24px",weight:600,lineHeight:1.4,letterSpacing:"0em"},body:t.typographyBody||{size:"16px",weight:400,lineHeight:1.6},bodyLarge:t.typographyBodyLarge||{size:"18px",weight:400,lineHeight:1.6},label:t.typographyLabel||{size:"13px",weight:600,letterSpacing:"0.05em",transform:"uppercase"}},c={xs:t.spacingXs||"6px",sm:t.spacingSm||"12px",md:t.spacingMd||"18px",lg:t.spacingLg||"24px",xl:t.spacingXl||"36px",xxl:t.spacingXxl||"60px"};return{testimonials:o,sliderTestimonialsSectionTitle:t.sliderTestimonialsSectionTitle||"What Our Clients Say",sliderTestimonialsSectionSubtitle:t.sliderTestimonialsSectionSubtitle||"TESTIMONIALS",typography:l,spacing:c}}function ft({siteData:t}){var S;const[o,l]=M.useState(0),{testimonials:c,sliderTestimonialsSectionTitle:u,sliderTestimonialsSectionSubtitle:m}=mt(t),a=c.length;if(M.useEffect(()=>{if(a<=1)return;const d=setInterval(()=>{l(h=>(h+1)%a)},6e3);return()=>clearInterval(d)},[a]),c.length===0)return null;const j=ie((S=t.sectionTokens)==null?void 0:S.sliderTestimonials),b=()=>l(d=>(d-1+a)%a),$=()=>l(d=>(d+1)%a),f=c[o];return n.jsx("section",{id:"slider-testimonials",className:"w-full bg-[var(--bg)] py-8 px-6 md:py-10 md:px-8 lg:px-10 mb-24 md:mb-32 lg:mb-40",style:{...j,background:"var(--bg)"},children:n.jsx("div",{className:"mx-auto w-full max-w-[900px] lg:max-w-none",children:n.jsxs("div",{children:[n.jsxs("div",{className:"mx-auto mb-8 max-w-4xl text-center md:mb-12",children:[n.jsx("p",{className:"mb-2 font-[family-name:var(--font-family)] text-sm uppercase leading-snug tracking-wider text-[var(--text)] opacity-80",children:m}),n.jsx("h2",{className:`${le} m-0 mx-auto text-center`,children:u})]}),n.jsxs("div",{className:"relative flex items-stretch gap-2 md:gap-4",children:[a>1&&n.jsx("button",{type:"button",onClick:b,"aria-label":"Previous testimonial",className:"flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-none hover:opacity-90 md:h-12 md:w-12",style:{background:"color-mix(in srgb, var(--text) 12%, var(--bg))"},children:n.jsx(se,{className:"h-[22px] w-[22px] text-[var(--text)] md:h-6 md:w-6"})}),n.jsx("div",{className:"min-w-0 flex-1 rounded-none p-6 shadow-md md:p-8",style:{background:"color-mix(in srgb, var(--text) 12%, var(--bg))"},children:n.jsxs("div",{className:"flex items-start gap-4",children:[f.imageUrl&&n.jsx("img",{src:f.imageUrl,alt:f.author||"Customer",className:"h-14 w-14 shrink-0 rounded-full object-cover",loading:"eager",decoding:"async"}),n.jsxs("div",{className:"min-w-0 flex-1",children:[f.rating!=null&&f.rating>0&&n.jsx("div",{className:"mb-2 text-sm text-[var(--accent)]",children:"★".repeat(Math.min(5,Math.round(f.rating)))}),n.jsxs("p",{className:"font-[family-name:var(--font-family)] text-lg italic text-[var(--text)] leading-relaxed mb-6 mt-0",children:['"',f.quote,'"']}),f.author&&n.jsxs("p",{className:"font-[family-name:var(--font-family)] text-sm font-semibold text-[var(--text)] opacity-90 m-0",children:["— ",f.author]})]})]})}),a>1&&n.jsx("button",{type:"button",onClick:$,"aria-label":"Next testimonial",className:"flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-none hover:opacity-90 md:h-12 md:w-12",style:{background:"color-mix(in srgb, var(--text) 12%, var(--bg))"},children:n.jsx(ce,{className:"h-[22px] w-[22px] text-[var(--text)] md:h-6 md:w-6"})})]}),a>1&&n.jsx("div",{className:"mt-6 flex justify-center gap-2",children:c.map((d,h)=>n.jsx("button",{type:"button","aria-label":`Go to testimonial ${h+1}`,onClick:()=>l(h),className:`h-2.5 w-2.5 shrink-0 cursor-pointer rounded-full border-none p-0 ${h===o?"bg-[var(--accent)]":"bg-[var(--stroke)]"}`},h))})]})})})}function ne({siteData:t}){return n.jsx(ft,{siteData:t})}const ar=Object.freeze(Object.defineProperty({__proto__:null,SliderTestimonials:ne,default:ne},Symbol.toStringTag,{value:"Module"}));export{xt as A,Ht as B,jt as C,Ct as D,kt as E,Wt as F,$t as G,Pt as H,_t as I,se as J,ce as K,Et as L,Ut as M,Rt as N,It as O,Ft as P,Lt as Q,gt as R,Gt as S,Kt as T,Qt as U,Vt as V,Dt as W,er as X,tr as Y,rr as Z,ar as _,M as a,Mt as b,Yt as c,Jt as d,zt as e,bt as f,Zt as g,St as h,Ot as i,n as j,pt as k,or as l,ke as m,Bt as n,dt as o,wt as p,nr as q,oe as r,ie as s,le as t,Tt as u,qt as v,At as w,Xt as x,Nt as y,vt as z};
