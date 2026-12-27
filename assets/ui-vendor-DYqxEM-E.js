function ft(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var ie={exports:{}},x={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var be;function yt(){if(be)return x;be=1;var r=Symbol.for("react.transitional.element"),i=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),t=Symbol.for("react.strict_mode"),e=Symbol.for("react.profiler"),n=Symbol.for("react.consumer"),s=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),c=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),R=Symbol.for("react.activity"),w=Symbol.for("react.view_transition"),y=Symbol.iterator;function q(o){return o===null||typeof o!="object"?null:(o=y&&o[y]||o["@@iterator"],typeof o=="function"?o:null)}var $={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},z=Object.assign,T={};function B(o,d,_){this.props=o,this.context=d,this.refs=T,this.updater=_||$}B.prototype.isReactComponent={},B.prototype.setState=function(o,d){if(typeof o!="object"&&typeof o!="function"&&o!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,o,d,"setState")},B.prototype.forceUpdate=function(o){this.updater.enqueueForceUpdate(this,o,"forceUpdate")};function b(){}b.prototype=B.prototype;function N(o,d,_){this.props=o,this.context=d,this.refs=T,this.updater=_||$}var H=N.prototype=new b;H.constructor=N,z(H,B.prototype),H.isPureReactComponent=!0;var m=Array.isArray;function M(){}var h={H:null,A:null,T:null,S:null},g=Object.prototype.hasOwnProperty;function A(o,d,_){var k=_.ref;return{$$typeof:r,type:o,key:d,ref:k!==void 0?k:null,props:_}}function v(o,d){return A(o.type,d,o.props)}function C(o){return typeof o=="object"&&o!==null&&o.$$typeof===r}function E(o){var d={"=":"=0",":":"=2"};return"$"+o.replace(/[=:]/g,function(_){return d[_]})}var S=/\/+/g;function D(o,d){return typeof o=="object"&&o!==null&&o.key!=null?E(""+o.key):d.toString(36)}function Y(o){switch(o.status){case"fulfilled":return o.value;case"rejected":throw o.reason;default:switch(typeof o.status=="string"?o.then(M,M):(o.status="pending",o.then(function(d){o.status==="pending"&&(o.status="fulfilled",o.value=d)},function(d){o.status==="pending"&&(o.status="rejected",o.reason=d)})),o.status){case"fulfilled":return o.value;case"rejected":throw o.reason}}throw o}function O(o,d,_,k,P){var I=typeof o;(I==="undefined"||I==="boolean")&&(o=null);var L=!1;if(o===null)L=!0;else switch(I){case"bigint":case"string":case"number":L=!0;break;case"object":switch(o.$$typeof){case r:case i:L=!0;break;case p:return L=o._init,O(L(o._payload),d,_,k,P)}}if(L)return P=P(o),L=k===""?"."+D(o,0):k,m(P)?(_="",L!=null&&(_=L.replace(S,"$&/")+"/"),O(P,d,_,"",function(ht){return ht})):P!=null&&(C(P)&&(P=v(P,_+(P.key==null||o&&o.key===P.key?"":(""+P.key).replace(S,"$&/")+"/")+L)),d.push(P)),1;L=0;var U=k===""?".":k+":";if(m(o))for(var j=0;j<o.length;j++)k=o[j],I=U+D(k,j),L+=O(k,d,_,I,P);else if(j=q(o),typeof j=="function")for(o=j.call(o),j=0;!(k=o.next()).done;)k=k.value,I=U+D(k,j++),L+=O(k,d,_,I,P);else if(I==="object"){if(typeof o.then=="function")return O(Y(o),d,_,k,P);throw d=String(o),Error("Objects are not valid as a React child (found: "+(d==="[object Object]"?"object with keys {"+Object.keys(o).join(", ")+"}":d)+"). If you meant to render a collection of children, use an array instead.")}return L}function K(o,d,_){if(o==null)return o;var k=[],P=0;return O(o,k,"","",function(I){return d.call(_,I,P++)}),k}function re(o){if(o._status===-1){var d=o._result,_=d();_.then(function(k){(o._status===0||o._status===-1)&&(o._status=1,o._result=k,_.status===void 0&&(_.status="fulfilled",_.value=k))},function(k){(o._status===0||o._status===-1)&&(o._status=2,o._result=k,_.status===void 0&&(_.status="rejected",_.reason=k))}),o._status===-1&&(o._status=0,o._result=_)}if(o._status===1)return o._result.default;throw o._result}var Z=typeof reportError=="function"?reportError:function(o){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var d=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof o=="object"&&o!==null&&typeof o.message=="string"?String(o.message):String(o),error:o});if(!window.dispatchEvent(d))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",o);return}console.error(o)};function J(o){var d=h.T,_={};_.types=d!==null?d.types:null,h.T=_;try{var k=o(),P=h.S;P!==null&&P(_,k),typeof k=="object"&&k!==null&&typeof k.then=="function"&&k.then(M,Z)}catch(I){Z(I)}finally{d!==null&&_.types!==null&&(d.types=_.types),h.T=d}}function ee(o){var d=h.T;if(d!==null){var _=d.types;_===null?d.types=[o]:_.indexOf(o)===-1&&_.push(o)}else J(ee.bind(null,o))}var te={map:K,forEach:function(o,d,_){K(o,function(){d.apply(this,arguments)},_)},count:function(o){var d=0;return K(o,function(){d++}),d},toArray:function(o){return K(o,function(d){return d})||[]},only:function(o){if(!C(o))throw Error("React.Children.only expected to receive a single React element child.");return o}};return x.Activity=R,x.Children=te,x.Component=B,x.Fragment=a,x.Profiler=e,x.PureComponent=N,x.StrictMode=t,x.Suspense=c,x.ViewTransition=w,x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=h,x.__COMPILER_RUNTIME={__proto__:null,c:function(o){return h.H.useMemoCache(o)}},x.addTransitionType=ee,x.cache=function(o){return function(){return o.apply(null,arguments)}},x.cacheSignal=function(){return null},x.cloneElement=function(o,d,_){if(o==null)throw Error("The argument must be a React element, but you passed "+o+".");var k=z({},o.props),P=o.key;if(d!=null)for(I in d.key!==void 0&&(P=""+d.key),d)!g.call(d,I)||I==="key"||I==="__self"||I==="__source"||I==="ref"&&d.ref===void 0||(k[I]=d[I]);var I=arguments.length-2;if(I===1)k.children=_;else if(1<I){for(var L=Array(I),U=0;U<I;U++)L[U]=arguments[U+2];k.children=L}return A(o.type,P,k)},x.createContext=function(o){return o={$$typeof:s,_currentValue:o,_currentValue2:o,_threadCount:0,Provider:null,Consumer:null},o.Provider=o,o.Consumer={$$typeof:n,_context:o},o},x.createElement=function(o,d,_){var k,P={},I=null;if(d!=null)for(k in d.key!==void 0&&(I=""+d.key),d)g.call(d,k)&&k!=="key"&&k!=="__self"&&k!=="__source"&&(P[k]=d[k]);var L=arguments.length-2;if(L===1)P.children=_;else if(1<L){for(var U=Array(L),j=0;j<L;j++)U[j]=arguments[j+2];P.children=U}if(o&&o.defaultProps)for(k in L=o.defaultProps,L)P[k]===void 0&&(P[k]=L[k]);return A(o,I,P)},x.createRef=function(){return{current:null}},x.forwardRef=function(o){return{$$typeof:u,render:o}},x.isValidElement=C,x.lazy=function(o){return{$$typeof:p,_payload:{_status:-1,_result:o},_init:re}},x.memo=function(o,d){return{$$typeof:f,type:o,compare:d===void 0?null:d}},x.startTransition=J,x.unstable_useCacheRefresh=function(){return h.H.useCacheRefresh()},x.use=function(o){return h.H.use(o)},x.useActionState=function(o,d,_){return h.H.useActionState(o,d,_)},x.useCallback=function(o,d){return h.H.useCallback(o,d)},x.useContext=function(o){return h.H.useContext(o)},x.useDebugValue=function(){},x.useDeferredValue=function(o,d){return h.H.useDeferredValue(o,d)},x.useEffect=function(o,d){return h.H.useEffect(o,d)},x.useEffectEvent=function(o){return h.H.useEffectEvent(o)},x.useId=function(){return h.H.useId()},x.useImperativeHandle=function(o,d,_){return h.H.useImperativeHandle(o,d,_)},x.useInsertionEffect=function(o,d){return h.H.useInsertionEffect(o,d)},x.useLayoutEffect=function(o,d){return h.H.useLayoutEffect(o,d)},x.useMemo=function(o,d){return h.H.useMemo(o,d)},x.useOptimistic=function(o,d){return h.H.useOptimistic(o,d)},x.useReducer=function(o,d,_){return h.H.useReducer(o,d,_)},x.useRef=function(o){return h.H.useRef(o)},x.useState=function(o){return h.H.useState(o)},x.useSyncExternalStore=function(o,d,_){return h.H.useSyncExternalStore(o,d,_)},x.useTransition=function(){return h.H.useTransition()},x.version="19.3.1",x}var Se;function pt(){return Se||(Se=1,ie.exports=yt()),ie.exports}var X=pt();const j1=ft(X);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),kt=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(i,a,t)=>t?t.toUpperCase():a.toLowerCase()),Be=r=>{const i=kt(r);return i.charAt(0).toUpperCase()+i.slice(1)},st=(...r)=>r.filter((i,a,t)=>!!i&&i.trim()!==""&&t.indexOf(i)===a).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=X.forwardRef(({color:r="currentColor",size:i=24,strokeWidth:a=2,absoluteStrokeWidth:t,className:e="",children:n,iconNode:s,...u},c)=>X.createElement("svg",{ref:c,...mt,width:i,height:i,stroke:r,strokeWidth:t?Number(a)*24/Number(i):a,className:st("lucide",e),...u},[...s.map(([f,p])=>X.createElement(f,p)),...Array.isArray(n)?n:[n]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=(r,i)=>{const a=X.forwardRef(({className:t,...e},n)=>X.createElement(_t,{ref:n,iconNode:i,className:st(`lucide-${gt(Be(r))}`,`lucide-${r}`,t),...e}));return a.displayName=Be(r),a};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wt=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],D1=l("activity",wt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=[["circle",{cx:"12",cy:"13",r:"8",key:"3y4lt7"}],["path",{d:"M12 9v4l2 2",key:"1c63tq"}],["path",{d:"M5 3 2 6",key:"18tl5t"}],["path",{d:"m22 6-3-3",key:"1opdir"}],["path",{d:"M6.38 18.7 4 21",key:"17xu3x"}],["path",{d:"M17.64 18.67 20 21",key:"kv2oe2"}]],U1=l("alarm-clock",Mt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]],V1=l("archive",vt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],O1=l("arrow-down",Ct);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],F1=l("arrow-left",Et);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nt=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m4.9 4.9 14.2 14.2",key:"1m5liu"}]],Y1=l("ban",Nt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],K1=l("bell",At);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17",key:"1q5490"}]],J1=l("bluetooth",Rt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xt=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],G1=l("bot",xt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tt=[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]],Q1=l("building-2",Tt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Z1=l("calendar",bt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const St=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],W1=l("chart-column",St);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]],X1=l("check-check",Bt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qt=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],eo=l("check",qt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pt=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],to=l("chevron-down",Pt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],no=l("chevron-left",$t);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],oo=l("chevron-right",It);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lt=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],ro=l("chevron-up",Lt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zt=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],io=l("circle-check",zt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ht=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"10",x2:"10",y1:"15",y2:"9",key:"c1nkhi"}],["line",{x1:"14",x2:"14",y1:"15",y2:"9",key:"h65svq"}]],ao=l("circle-pause",Ht);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jt=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]],so=l("circle-plus",jt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dt=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],co=l("circle-x",Dt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],uo=l("clipboard-check",Ut);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vt=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],lo=l("clock",Vt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=[["path",{d:"M12 13v8l-4-4",key:"1f5nwf"}],["path",{d:"m12 21 4-4",key:"1lfcce"}],["path",{d:"M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284",key:"ui1hmy"}]],ho=l("cloud-download",Ot);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ft=[["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193",key:"yfwify"}],["path",{d:"M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07",key:"jlfiyv"}]],fo=l("cloud-off",Ft);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]],yo=l("cloud-upload",Yt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kt=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]],po=l("cloud",Kt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jt=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],go=l("copy",Jt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gt=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],ko=l("cpu",Gt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],mo=l("credit-card",Qt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],_o=l("database",Zt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wt=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],wo=l("download",Wt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xt=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Mo=l("external-link",Xt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const en=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],vo=l("eye-off",en);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tn=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Co=l("eye",tn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nn=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]],Eo=l("file-spreadsheet",nn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const on=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],No=l("file-text",on);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rn=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Ao=l("globe",rn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const an=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],Ro=l("hard-drive",an);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sn=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],xo=l("history",sn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cn=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],To=l("info",cn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const un=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],bo=l("key-round",un);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ln=[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",key:"g0fldk"}],["path",{d:"m21 2-9.6 9.6",key:"1j0ho8"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5",key:"yqb3hr"}]],So=l("key",ln);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dn=[["path",{d:"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16",key:"tarvll"}]],Bo=l("laptop",dn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hn=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],qo=l("layers",hn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],Po=l("layout-dashboard",fn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yn=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],$o=l("loader-circle",yn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pn=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Io=l("lock",pn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]],Lo=l("log-out",gn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kn=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],zo=l("mail",kn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mn=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],Ho=l("maximize-2",mn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _n=[["path",{d:"m3 11 18-5v12L3 14v-3z",key:"n962bs"}],["path",{d:"M11.6 16.8a3 3 0 1 1-5.8-1.6",key:"1yl0tm"}]],jo=l("megaphone",_n);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wn=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],Do=l("message-circle",wn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mn=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]],Uo=l("message-square",Mn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vn=[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],Vo=l("minimize-2",vn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cn=[["path",{d:"M5 12h14",key:"1ays0h"}]],Oo=l("minus",Cn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const En=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],Fo=l("monitor",En);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nn=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],Yo=l("moon",Nn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const An=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],Ko=l("package",An);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rn=[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]],Jo=l("palette",Rn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xn=[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]],Go=l("pen-line",xn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tn=[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89",key:"znwnzq"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",key:"c9qhm2"}]],Qo=l("pin-off",Tn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bn=[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",key:"1nkz8b"}]],Zo=l("pin",bn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sn=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Wo=l("play",Sn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bn=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Xo=l("plus",Bn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qn=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],er=l("printer",qn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pn=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]],tr=l("qr-code",Pn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $n=[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",key:"q3az6g"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 17.5v-11",key:"1jc1ny"}]],nr=l("receipt",$n);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const In=[["path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"14sxne"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16",key:"1hlbsb"}],["path",{d:"M16 16h5v5",key:"ccwih5"}]],or=l("refresh-ccw",In);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ln=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],rr=l("refresh-cw",Ln);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zn=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],ir=l("rotate-ccw",zn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hn=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],ar=l("save",Hn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jn=[["path",{d:"m13 13.5 2-2.5-2-2.5",key:"1rvxrh"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}],["path",{d:"M9 8.5 7 11l2 2.5",key:"6ffwbx"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],sr=l("search-code",jn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dn=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],cr=l("search",Dn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Un=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],ur=l("send",Un);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vn=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],lr=l("server",Vn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const On=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],dr=l("settings",On);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],hr=l("shield-alert",Fn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yn=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],fr=l("shield-check",Yn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kn=[["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71",key:"1jlk70"}],["path",{d:"M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264",key:"18rp1v"}]],yr=l("shield-off",Kn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jn=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],pr=l("shield",Jn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gn=[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]],gr=l("shopping-bag",Gn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qn=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],kr=l("shopping-cart",Qn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]],mr=l("sliders-vertical",Zn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wn=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],_r=l("smartphone",Wn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xn=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],wr=l("sparkles",Xn);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],Mr=l("square",e1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["path",{d:"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",key:"ztvudi"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",key:"1b2hhj"}],["path",{d:"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4",key:"2ebpfo"}],["path",{d:"M2 7h20",key:"1fcdvo"}],["path",{d:"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",key:"6c3vgh"}]],vr=l("store",t1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Cr=l("sun",n1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],Er=l("trash-2",o1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=[["polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7",key:"1r2t7k"}],["polyline",{points:"16 17 22 17 22 11",key:"11uiuu"}]],Nr=l("trending-down",r1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]],Ar=l("trending-up",i1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Rr=l("triangle-alert",a1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]],xr=l("upload",s1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],Tr=l("user-check",c1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=[["circle",{cx:"18",cy:"15",r:"3",key:"gjjjvw"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M10 15H6a4 4 0 0 0-4 4v2",key:"1nfge6"}],["path",{d:"m21.7 16.4-.9-.3",key:"12j9ji"}],["path",{d:"m15.2 13.9-.9-.3",key:"1fdjdi"}],["path",{d:"m16.6 18.7.3-.9",key:"heedtr"}],["path",{d:"m19.1 12.2.3-.9",key:"1af3ki"}],["path",{d:"m19.6 18.7-.4-1",key:"1x9vze"}],["path",{d:"m16.8 12.3-.4-1",key:"vqeiwj"}],["path",{d:"m14.3 16.6 1-.4",key:"1qlj63"}],["path",{d:"m20.7 13.8 1-.4",key:"1v5t8k"}]],br=l("user-cog",u1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Sr=l("user",l1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],Br=l("users",d1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],qr=l("volume-2",h1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Pr=l("volume-x",f1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],$r=l("wallet",y1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Ir=l("wifi-off",p1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],Lr=l("wifi",g1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],zr=l("wrench",k1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Hr=l("x",m1);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],jr=l("zap",_1);var W={},ae,qe;function w1(){return qe||(qe=1,ae=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),ae}var se={},F={},Pe;function G(){if(Pe)return F;Pe=1;let r;const i=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return F.getSymbolSize=function(t){if(!t)throw new Error('"version" cannot be null or undefined');if(t<1||t>40)throw new Error('"version" should be in range from 1 to 40');return t*4+17},F.getSymbolTotalCodewords=function(t){return i[t]},F.getBCHDigit=function(a){let t=0;for(;a!==0;)t++,a>>>=1;return t},F.setToSJISFunction=function(t){if(typeof t!="function")throw new Error('"toSJISFunc" is not a valid function.');r=t},F.isKanjiModeEnabled=function(){return typeof r<"u"},F.toSJIS=function(t){return r(t)},F}var ce={},$e;function Te(){return $e||($e=1,(function(r){r.L={bit:1},r.M={bit:0},r.Q={bit:3},r.H={bit:2};function i(a){if(typeof a!="string")throw new Error("Param is not a string");switch(a.toLowerCase()){case"l":case"low":return r.L;case"m":case"medium":return r.M;case"q":case"quartile":return r.Q;case"h":case"high":return r.H;default:throw new Error("Unknown EC Level: "+a)}}r.isValid=function(t){return t&&typeof t.bit<"u"&&t.bit>=0&&t.bit<4},r.from=function(t,e){if(r.isValid(t))return t;try{return i(t)}catch{return e}}})(ce)),ce}var ue,Ie;function M1(){if(Ie)return ue;Ie=1;function r(){this.buffer=[],this.length=0}return r.prototype={get:function(i){const a=Math.floor(i/8);return(this.buffer[a]>>>7-i%8&1)===1},put:function(i,a){for(let t=0;t<a;t++)this.putBit((i>>>a-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(i){const a=Math.floor(this.length/8);this.buffer.length<=a&&this.buffer.push(0),i&&(this.buffer[a]|=128>>>this.length%8),this.length++}},ue=r,ue}var le,Le;function v1(){if(Le)return le;Le=1;function r(i){if(!i||i<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=i,this.data=new Uint8Array(i*i),this.reservedBit=new Uint8Array(i*i)}return r.prototype.set=function(i,a,t,e){const n=i*this.size+a;this.data[n]=t,e&&(this.reservedBit[n]=!0)},r.prototype.get=function(i,a){return this.data[i*this.size+a]},r.prototype.xor=function(i,a,t){this.data[i*this.size+a]^=t},r.prototype.isReserved=function(i,a){return this.reservedBit[i*this.size+a]},le=r,le}var de={},ze;function C1(){return ze||(ze=1,(function(r){const i=G().getSymbolSize;r.getRowColCoords=function(t){if(t===1)return[];const e=Math.floor(t/7)+2,n=i(t),s=n===145?26:Math.ceil((n-13)/(2*e-2))*2,u=[n-7];for(let c=1;c<e-1;c++)u[c]=u[c-1]-s;return u.push(6),u.reverse()},r.getPositions=function(t){const e=[],n=r.getRowColCoords(t),s=n.length;for(let u=0;u<s;u++)for(let c=0;c<s;c++)u===0&&c===0||u===0&&c===s-1||u===s-1&&c===0||e.push([n[u],n[c]]);return e}})(de)),de}var he={},He;function E1(){if(He)return he;He=1;const r=G().getSymbolSize,i=7;return he.getPositions=function(t){const e=r(t);return[[0,0],[e-i,0],[0,e-i]]},he}var fe={},je;function N1(){return je||(je=1,(function(r){r.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const i={N1:3,N2:3,N3:40,N4:10};r.isValid=function(e){return e!=null&&e!==""&&!isNaN(e)&&e>=0&&e<=7},r.from=function(e){return r.isValid(e)?parseInt(e,10):void 0},r.getPenaltyN1=function(e){const n=e.size;let s=0,u=0,c=0,f=null,p=null;for(let R=0;R<n;R++){u=c=0,f=p=null;for(let w=0;w<n;w++){let y=e.get(R,w);y===f?u++:(u>=5&&(s+=i.N1+(u-5)),f=y,u=1),y=e.get(w,R),y===p?c++:(c>=5&&(s+=i.N1+(c-5)),p=y,c=1)}u>=5&&(s+=i.N1+(u-5)),c>=5&&(s+=i.N1+(c-5))}return s},r.getPenaltyN2=function(e){const n=e.size;let s=0;for(let u=0;u<n-1;u++)for(let c=0;c<n-1;c++){const f=e.get(u,c)+e.get(u,c+1)+e.get(u+1,c)+e.get(u+1,c+1);(f===4||f===0)&&s++}return s*i.N2},r.getPenaltyN3=function(e){const n=e.size;let s=0,u=0,c=0;for(let f=0;f<n;f++){u=c=0;for(let p=0;p<n;p++)u=u<<1&2047|e.get(f,p),p>=10&&(u===1488||u===93)&&s++,c=c<<1&2047|e.get(p,f),p>=10&&(c===1488||c===93)&&s++}return s*i.N3},r.getPenaltyN4=function(e){let n=0;const s=e.data.length;for(let c=0;c<s;c++)n+=e.data[c];return Math.abs(Math.ceil(n*100/s/5)-10)*i.N4};function a(t,e,n){switch(t){case r.Patterns.PATTERN000:return(e+n)%2===0;case r.Patterns.PATTERN001:return e%2===0;case r.Patterns.PATTERN010:return n%3===0;case r.Patterns.PATTERN011:return(e+n)%3===0;case r.Patterns.PATTERN100:return(Math.floor(e/2)+Math.floor(n/3))%2===0;case r.Patterns.PATTERN101:return e*n%2+e*n%3===0;case r.Patterns.PATTERN110:return(e*n%2+e*n%3)%2===0;case r.Patterns.PATTERN111:return(e*n%3+(e+n)%2)%2===0;default:throw new Error("bad maskPattern:"+t)}}r.applyMask=function(e,n){const s=n.size;for(let u=0;u<s;u++)for(let c=0;c<s;c++)n.isReserved(c,u)||n.xor(c,u,a(e,c,u))},r.getBestMask=function(e,n){const s=Object.keys(r.Patterns).length;let u=0,c=1/0;for(let f=0;f<s;f++){n(f),r.applyMask(f,e);const p=r.getPenaltyN1(e)+r.getPenaltyN2(e)+r.getPenaltyN3(e)+r.getPenaltyN4(e);r.applyMask(f,e),p<c&&(c=p,u=f)}return u}})(fe)),fe}var oe={},De;function ct(){if(De)return oe;De=1;const r=Te(),i=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],a=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return oe.getBlocksCount=function(e,n){switch(n){case r.L:return i[(e-1)*4+0];case r.M:return i[(e-1)*4+1];case r.Q:return i[(e-1)*4+2];case r.H:return i[(e-1)*4+3];default:return}},oe.getTotalCodewordsCount=function(e,n){switch(n){case r.L:return a[(e-1)*4+0];case r.M:return a[(e-1)*4+1];case r.Q:return a[(e-1)*4+2];case r.H:return a[(e-1)*4+3];default:return}},oe}var ye={},ne={},Ue;function A1(){if(Ue)return ne;Ue=1;const r=new Uint8Array(512),i=new Uint8Array(256);return(function(){let t=1;for(let e=0;e<255;e++)r[e]=t,i[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)r[e]=r[e-255]})(),ne.log=function(t){if(t<1)throw new Error("log("+t+")");return i[t]},ne.exp=function(t){return r[t]},ne.mul=function(t,e){return t===0||e===0?0:r[i[t]+i[e]]},ne}var Ve;function R1(){return Ve||(Ve=1,(function(r){const i=A1();r.mul=function(t,e){const n=new Uint8Array(t.length+e.length-1);for(let s=0;s<t.length;s++)for(let u=0;u<e.length;u++)n[s+u]^=i.mul(t[s],e[u]);return n},r.mod=function(t,e){let n=new Uint8Array(t);for(;n.length-e.length>=0;){const s=n[0];for(let c=0;c<e.length;c++)n[c]^=i.mul(e[c],s);let u=0;for(;u<n.length&&n[u]===0;)u++;n=n.slice(u)}return n},r.generateECPolynomial=function(t){let e=new Uint8Array([1]);for(let n=0;n<t;n++)e=r.mul(e,new Uint8Array([1,i.exp(n)]));return e}})(ye)),ye}var pe,Oe;function x1(){if(Oe)return pe;Oe=1;const r=R1();function i(a){this.genPoly=void 0,this.degree=a,this.degree&&this.initialize(this.degree)}return i.prototype.initialize=function(t){this.degree=t,this.genPoly=r.generateECPolynomial(this.degree)},i.prototype.encode=function(t){if(!this.genPoly)throw new Error("Encoder not initialized");const e=new Uint8Array(t.length+this.degree);e.set(t);const n=r.mod(e,this.genPoly),s=this.degree-n.length;if(s>0){const u=new Uint8Array(this.degree);return u.set(n,s),u}return n},pe=i,pe}var ge={},ke={},me={},Fe;function ut(){return Fe||(Fe=1,me.isValid=function(i){return!isNaN(i)&&i>=1&&i<=40}),me}var V={},Ye;function lt(){if(Ye)return V;Ye=1;const r="[0-9]+",i="[A-Z $%*+\\-./:]+";let a="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";a=a.replace(/u/g,"\\u");const t="(?:(?![A-Z0-9 $%*+\\-./:]|"+a+`)(?:.|[\r
]))+`;V.KANJI=new RegExp(a,"g"),V.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),V.BYTE=new RegExp(t,"g"),V.NUMERIC=new RegExp(r,"g"),V.ALPHANUMERIC=new RegExp(i,"g");const e=new RegExp("^"+a+"$"),n=new RegExp("^"+r+"$"),s=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return V.testKanji=function(c){return e.test(c)},V.testNumeric=function(c){return n.test(c)},V.testAlphanumeric=function(c){return s.test(c)},V}var Ke;function Q(){return Ke||(Ke=1,(function(r){const i=ut(),a=lt();r.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},r.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},r.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},r.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},r.MIXED={bit:-1},r.getCharCountIndicator=function(n,s){if(!n.ccBits)throw new Error("Invalid mode: "+n);if(!i.isValid(s))throw new Error("Invalid version: "+s);return s>=1&&s<10?n.ccBits[0]:s<27?n.ccBits[1]:n.ccBits[2]},r.getBestModeForData=function(n){return a.testNumeric(n)?r.NUMERIC:a.testAlphanumeric(n)?r.ALPHANUMERIC:a.testKanji(n)?r.KANJI:r.BYTE},r.toString=function(n){if(n&&n.id)return n.id;throw new Error("Invalid mode")},r.isValid=function(n){return n&&n.bit&&n.ccBits};function t(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"numeric":return r.NUMERIC;case"alphanumeric":return r.ALPHANUMERIC;case"kanji":return r.KANJI;case"byte":return r.BYTE;default:throw new Error("Unknown mode: "+e)}}r.from=function(n,s){if(r.isValid(n))return n;try{return t(n)}catch{return s}}})(ke)),ke}var Je;function T1(){return Je||(Je=1,(function(r){const i=G(),a=ct(),t=Te(),e=Q(),n=ut(),s=7973,u=i.getBCHDigit(s);function c(w,y,q){for(let $=1;$<=40;$++)if(y<=r.getCapacity($,q,w))return $}function f(w,y){return e.getCharCountIndicator(w,y)+4}function p(w,y){let q=0;return w.forEach(function($){const z=f($.mode,y);q+=z+$.getBitsLength()}),q}function R(w,y){for(let q=1;q<=40;q++)if(p(w,q)<=r.getCapacity(q,y,e.MIXED))return q}r.from=function(y,q){return n.isValid(y)?parseInt(y,10):q},r.getCapacity=function(y,q,$){if(!n.isValid(y))throw new Error("Invalid QR Code version");typeof $>"u"&&($=e.BYTE);const z=i.getSymbolTotalCodewords(y),T=a.getTotalCodewordsCount(y,q),B=(z-T)*8;if($===e.MIXED)return B;const b=B-f($,y);switch($){case e.NUMERIC:return Math.floor(b/10*3);case e.ALPHANUMERIC:return Math.floor(b/11*2);case e.KANJI:return Math.floor(b/13);case e.BYTE:default:return Math.floor(b/8)}},r.getBestVersionForData=function(y,q){let $;const z=t.from(q,t.M);if(Array.isArray(y)){if(y.length>1)return R(y,z);if(y.length===0)return 1;$=y[0]}else $=y;return c($.mode,$.getLength(),z)},r.getEncodedBits=function(y){if(!n.isValid(y)||y<7)throw new Error("Invalid QR Code version");let q=y<<12;for(;i.getBCHDigit(q)-u>=0;)q^=s<<i.getBCHDigit(q)-u;return y<<12|q}})(ge)),ge}var _e={},Ge;function b1(){if(Ge)return _e;Ge=1;const r=G(),i=1335,a=21522,t=r.getBCHDigit(i);return _e.getEncodedBits=function(n,s){const u=n.bit<<3|s;let c=u<<10;for(;r.getBCHDigit(c)-t>=0;)c^=i<<r.getBCHDigit(c)-t;return(u<<10|c)^a},_e}var we={},Me,Qe;function S1(){if(Qe)return Me;Qe=1;const r=Q();function i(a){this.mode=r.NUMERIC,this.data=a.toString()}return i.getBitsLength=function(t){return 10*Math.floor(t/3)+(t%3?t%3*3+1:0)},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(t){let e,n,s;for(e=0;e+3<=this.data.length;e+=3)n=this.data.substr(e,3),s=parseInt(n,10),t.put(s,10);const u=this.data.length-e;u>0&&(n=this.data.substr(e),s=parseInt(n,10),t.put(s,u*3+1))},Me=i,Me}var ve,Ze;function B1(){if(Ze)return ve;Ze=1;const r=Q(),i=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function a(t){this.mode=r.ALPHANUMERIC,this.data=t}return a.getBitsLength=function(e){return 11*Math.floor(e/2)+6*(e%2)},a.prototype.getLength=function(){return this.data.length},a.prototype.getBitsLength=function(){return a.getBitsLength(this.data.length)},a.prototype.write=function(e){let n;for(n=0;n+2<=this.data.length;n+=2){let s=i.indexOf(this.data[n])*45;s+=i.indexOf(this.data[n+1]),e.put(s,11)}this.data.length%2&&e.put(i.indexOf(this.data[n]),6)},ve=a,ve}var Ce,We;function q1(){if(We)return Ce;We=1;const r=Q();function i(a){this.mode=r.BYTE,typeof a=="string"?this.data=new TextEncoder().encode(a):this.data=new Uint8Array(a)}return i.getBitsLength=function(t){return t*8},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(a){for(let t=0,e=this.data.length;t<e;t++)a.put(this.data[t],8)},Ce=i,Ce}var Ee,Xe;function P1(){if(Xe)return Ee;Xe=1;const r=Q(),i=G();function a(t){this.mode=r.KANJI,this.data=t}return a.getBitsLength=function(e){return e*13},a.prototype.getLength=function(){return this.data.length},a.prototype.getBitsLength=function(){return a.getBitsLength(this.data.length)},a.prototype.write=function(t){let e;for(e=0;e<this.data.length;e++){let n=i.toSJIS(this.data[e]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw new Error("Invalid SJIS character: "+this.data[e]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),t.put(n,13)}},Ee=a,Ee}var Ne={exports:{}},et;function $1(){return et||(et=1,(function(r){var i={single_source_shortest_paths:function(a,t,e){var n={},s={};s[t]=0;var u=i.PriorityQueue.make();u.push(t,0);for(var c,f,p,R,w,y,q,$,z;!u.empty();){c=u.pop(),f=c.value,R=c.cost,w=a[f]||{};for(p in w)w.hasOwnProperty(p)&&(y=w[p],q=R+y,$=s[p],z=typeof s[p]>"u",(z||$>q)&&(s[p]=q,u.push(p,q),n[p]=f))}if(typeof e<"u"&&typeof s[e]>"u"){var T=["Could not find a path from ",t," to ",e,"."].join("");throw new Error(T)}return n},extract_shortest_path_from_predecessor_list:function(a,t){for(var e=[],n=t;n;)e.push(n),a[n],n=a[n];return e.reverse(),e},find_path:function(a,t,e){var n=i.single_source_shortest_paths(a,t,e);return i.extract_shortest_path_from_predecessor_list(n,e)},PriorityQueue:{make:function(a){var t=i.PriorityQueue,e={},n;a=a||{};for(n in t)t.hasOwnProperty(n)&&(e[n]=t[n]);return e.queue=[],e.sorter=a.sorter||t.default_sorter,e},default_sorter:function(a,t){return a.cost-t.cost},push:function(a,t){var e={value:a,cost:t};this.queue.push(e),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};r.exports=i})(Ne)),Ne.exports}var tt;function I1(){return tt||(tt=1,(function(r){const i=Q(),a=S1(),t=B1(),e=q1(),n=P1(),s=lt(),u=G(),c=$1();function f(T){return unescape(encodeURIComponent(T)).length}function p(T,B,b){const N=[];let H;for(;(H=T.exec(b))!==null;)N.push({data:H[0],index:H.index,mode:B,length:H[0].length});return N}function R(T){const B=p(s.NUMERIC,i.NUMERIC,T),b=p(s.ALPHANUMERIC,i.ALPHANUMERIC,T);let N,H;return u.isKanjiModeEnabled()?(N=p(s.BYTE,i.BYTE,T),H=p(s.KANJI,i.KANJI,T)):(N=p(s.BYTE_KANJI,i.BYTE,T),H=[]),B.concat(b,N,H).sort(function(M,h){return M.index-h.index}).map(function(M){return{data:M.data,mode:M.mode,length:M.length}})}function w(T,B){switch(B){case i.NUMERIC:return a.getBitsLength(T);case i.ALPHANUMERIC:return t.getBitsLength(T);case i.KANJI:return n.getBitsLength(T);case i.BYTE:return e.getBitsLength(T)}}function y(T){return T.reduce(function(B,b){const N=B.length-1>=0?B[B.length-1]:null;return N&&N.mode===b.mode?(B[B.length-1].data+=b.data,B):(B.push(b),B)},[])}function q(T){const B=[];for(let b=0;b<T.length;b++){const N=T[b];switch(N.mode){case i.NUMERIC:B.push([N,{data:N.data,mode:i.ALPHANUMERIC,length:N.length},{data:N.data,mode:i.BYTE,length:N.length}]);break;case i.ALPHANUMERIC:B.push([N,{data:N.data,mode:i.BYTE,length:N.length}]);break;case i.KANJI:B.push([N,{data:N.data,mode:i.BYTE,length:f(N.data)}]);break;case i.BYTE:B.push([{data:N.data,mode:i.BYTE,length:f(N.data)}])}}return B}function $(T,B){const b={},N={start:{}};let H=["start"];for(let m=0;m<T.length;m++){const M=T[m],h=[];for(let g=0;g<M.length;g++){const A=M[g],v=""+m+g;h.push(v),b[v]={node:A,lastCount:0},N[v]={};for(let C=0;C<H.length;C++){const E=H[C];b[E]&&b[E].node.mode===A.mode?(N[E][v]=w(b[E].lastCount+A.length,A.mode)-w(b[E].lastCount,A.mode),b[E].lastCount+=A.length):(b[E]&&(b[E].lastCount=A.length),N[E][v]=w(A.length,A.mode)+4+i.getCharCountIndicator(A.mode,B))}}H=h}for(let m=0;m<H.length;m++)N[H[m]].end=0;return{map:N,table:b}}function z(T,B){let b;const N=i.getBestModeForData(T);if(b=i.from(B,N),b!==i.BYTE&&b.bit<N.bit)throw new Error('"'+T+'" cannot be encoded with mode '+i.toString(b)+`.
 Suggested mode is: `+i.toString(N));switch(b===i.KANJI&&!u.isKanjiModeEnabled()&&(b=i.BYTE),b){case i.NUMERIC:return new a(T);case i.ALPHANUMERIC:return new t(T);case i.KANJI:return new n(T);case i.BYTE:return new e(T)}}r.fromArray=function(B){return B.reduce(function(b,N){return typeof N=="string"?b.push(z(N,null)):N.data&&b.push(z(N.data,N.mode)),b},[])},r.fromString=function(B,b){const N=R(B,u.isKanjiModeEnabled()),H=q(N),m=$(H,b),M=c.find_path(m.map,"start","end"),h=[];for(let g=1;g<M.length-1;g++)h.push(m.table[M[g]].node);return r.fromArray(y(h))},r.rawSplit=function(B){return r.fromArray(R(B,u.isKanjiModeEnabled()))}})(we)),we}var nt;function L1(){if(nt)return se;nt=1;const r=G(),i=Te(),a=M1(),t=v1(),e=C1(),n=E1(),s=N1(),u=ct(),c=x1(),f=T1(),p=b1(),R=Q(),w=I1();function y(m,M){const h=m.size,g=n.getPositions(M);for(let A=0;A<g.length;A++){const v=g[A][0],C=g[A][1];for(let E=-1;E<=7;E++)if(!(v+E<=-1||h<=v+E))for(let S=-1;S<=7;S++)C+S<=-1||h<=C+S||(E>=0&&E<=6&&(S===0||S===6)||S>=0&&S<=6&&(E===0||E===6)||E>=2&&E<=4&&S>=2&&S<=4?m.set(v+E,C+S,!0,!0):m.set(v+E,C+S,!1,!0))}}function q(m){const M=m.size;for(let h=8;h<M-8;h++){const g=h%2===0;m.set(h,6,g,!0),m.set(6,h,g,!0)}}function $(m,M){const h=e.getPositions(M);for(let g=0;g<h.length;g++){const A=h[g][0],v=h[g][1];for(let C=-2;C<=2;C++)for(let E=-2;E<=2;E++)C===-2||C===2||E===-2||E===2||C===0&&E===0?m.set(A+C,v+E,!0,!0):m.set(A+C,v+E,!1,!0)}}function z(m,M){const h=m.size,g=f.getEncodedBits(M);let A,v,C;for(let E=0;E<18;E++)A=Math.floor(E/3),v=E%3+h-8-3,C=(g>>E&1)===1,m.set(A,v,C,!0),m.set(v,A,C,!0)}function T(m,M,h){const g=m.size,A=p.getEncodedBits(M,h);let v,C;for(v=0;v<15;v++)C=(A>>v&1)===1,v<6?m.set(v,8,C,!0):v<8?m.set(v+1,8,C,!0):m.set(g-15+v,8,C,!0),v<8?m.set(8,g-v-1,C,!0):v<9?m.set(8,15-v-1+1,C,!0):m.set(8,15-v-1,C,!0);m.set(g-8,8,1,!0)}function B(m,M){const h=m.size;let g=-1,A=h-1,v=7,C=0;for(let E=h-1;E>0;E-=2)for(E===6&&E--;;){for(let S=0;S<2;S++)if(!m.isReserved(A,E-S)){let D=!1;C<M.length&&(D=(M[C]>>>v&1)===1),m.set(A,E-S,D),v--,v===-1&&(C++,v=7)}if(A+=g,A<0||h<=A){A-=g,g=-g;break}}}function b(m,M,h){const g=new a;h.forEach(function(S){g.put(S.mode.bit,4),g.put(S.getLength(),R.getCharCountIndicator(S.mode,m)),S.write(g)});const A=r.getSymbolTotalCodewords(m),v=u.getTotalCodewordsCount(m,M),C=(A-v)*8;for(g.getLengthInBits()+4<=C&&g.put(0,4);g.getLengthInBits()%8!==0;)g.putBit(0);const E=(C-g.getLengthInBits())/8;for(let S=0;S<E;S++)g.put(S%2?17:236,8);return N(g,m,M)}function N(m,M,h){const g=r.getSymbolTotalCodewords(M),A=u.getTotalCodewordsCount(M,h),v=g-A,C=u.getBlocksCount(M,h),E=g%C,S=C-E,D=Math.floor(g/C),Y=Math.floor(v/C),O=Y+1,K=D-Y,re=new c(K);let Z=0;const J=new Array(C),ee=new Array(C);let te=0;const o=new Uint8Array(m.buffer);for(let I=0;I<C;I++){const L=I<S?Y:O;J[I]=o.slice(Z,Z+L),ee[I]=re.encode(J[I]),Z+=L,te=Math.max(te,L)}const d=new Uint8Array(g);let _=0,k,P;for(k=0;k<te;k++)for(P=0;P<C;P++)k<J[P].length&&(d[_++]=J[P][k]);for(k=0;k<K;k++)for(P=0;P<C;P++)d[_++]=ee[P][k];return d}function H(m,M,h,g){let A;if(Array.isArray(m))A=w.fromArray(m);else if(typeof m=="string"){let D=M;if(!D){const Y=w.rawSplit(m);D=f.getBestVersionForData(Y,h)}A=w.fromString(m,D||40)}else throw new Error("Invalid data");const v=f.getBestVersionForData(A,h);if(!v)throw new Error("The amount of data is too big to be stored in a QR Code");if(!M)M=v;else if(M<v)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+v+`.
`);const C=b(M,h,A),E=r.getSymbolSize(M),S=new t(E);return y(S,M),q(S),$(S,M),T(S,h,0),M>=7&&z(S,M),B(S,C),isNaN(g)&&(g=s.getBestMask(S,T.bind(null,S,h))),s.applyMask(g,S),T(S,h,g),{modules:S,version:M,errorCorrectionLevel:h,maskPattern:g,segments:A}}return se.create=function(M,h){if(typeof M>"u"||M==="")throw new Error("No input text");let g=i.M,A,v;return typeof h<"u"&&(g=i.from(h.errorCorrectionLevel,i.M),A=f.from(h.version),v=s.from(h.maskPattern),h.toSJISFunc&&r.setToSJISFunction(h.toSJISFunc)),H(M,A,g,v)},se}var Ae={},Re={},ot;function dt(){return ot||(ot=1,(function(r){function i(a){if(typeof a=="number"&&(a=a.toString()),typeof a!="string")throw new Error("Color should be defined as hex string");let t=a.slice().replace("#","").split("");if(t.length<3||t.length===5||t.length>8)throw new Error("Invalid hex color: "+a);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(n){return[n,n]}))),t.length===6&&t.push("F","F");const e=parseInt(t.join(""),16);return{r:e>>24&255,g:e>>16&255,b:e>>8&255,a:e&255,hex:"#"+t.slice(0,6).join("")}}r.getOptions=function(t){t||(t={}),t.color||(t.color={});const e=typeof t.margin>"u"||t.margin===null||t.margin<0?4:t.margin,n=t.width&&t.width>=21?t.width:void 0,s=t.scale||4;return{width:n,scale:n?4:s,margin:e,color:{dark:i(t.color.dark||"#000000ff"),light:i(t.color.light||"#ffffffff")},type:t.type,rendererOpts:t.rendererOpts||{}}},r.getScale=function(t,e){return e.width&&e.width>=t+e.margin*2?e.width/(t+e.margin*2):e.scale},r.getImageWidth=function(t,e){const n=r.getScale(t,e);return Math.floor((t+e.margin*2)*n)},r.qrToImageData=function(t,e,n){const s=e.modules.size,u=e.modules.data,c=r.getScale(s,n),f=Math.floor((s+n.margin*2)*c),p=n.margin*c,R=[n.color.light,n.color.dark];for(let w=0;w<f;w++)for(let y=0;y<f;y++){let q=(w*f+y)*4,$=n.color.light;if(w>=p&&y>=p&&w<f-p&&y<f-p){const z=Math.floor((w-p)/c),T=Math.floor((y-p)/c);$=R[u[z*s+T]?1:0]}t[q++]=$.r,t[q++]=$.g,t[q++]=$.b,t[q]=$.a}}})(Re)),Re}var rt;function z1(){return rt||(rt=1,(function(r){const i=dt();function a(e,n,s){e.clearRect(0,0,n.width,n.height),n.style||(n.style={}),n.height=s,n.width=s,n.style.height=s+"px",n.style.width=s+"px"}function t(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}r.render=function(n,s,u){let c=u,f=s;typeof c>"u"&&(!s||!s.getContext)&&(c=s,s=void 0),s||(f=t()),c=i.getOptions(c);const p=i.getImageWidth(n.modules.size,c),R=f.getContext("2d"),w=R.createImageData(p,p);return i.qrToImageData(w.data,n,c),a(R,f,p),R.putImageData(w,0,0),f},r.renderToDataURL=function(n,s,u){let c=u;typeof c>"u"&&(!s||!s.getContext)&&(c=s,s=void 0),c||(c={});const f=r.render(n,s,c),p=c.type||"image/png",R=c.rendererOpts||{};return f.toDataURL(p,R.quality)}})(Ae)),Ae}var xe={},it;function H1(){if(it)return xe;it=1;const r=dt();function i(e,n){const s=e.a/255,u=n+'="'+e.hex+'"';return s<1?u+" "+n+'-opacity="'+s.toFixed(2).slice(1)+'"':u}function a(e,n,s){let u=e+n;return typeof s<"u"&&(u+=" "+s),u}function t(e,n,s){let u="",c=0,f=!1,p=0;for(let R=0;R<e.length;R++){const w=Math.floor(R%n),y=Math.floor(R/n);!w&&!f&&(f=!0),e[R]?(p++,R>0&&w>0&&e[R-1]||(u+=f?a("M",w+s,.5+y+s):a("m",c,0),c=0,f=!1),w+1<n&&e[R+1]||(u+=a("h",p),p=0)):c++}return u}return xe.render=function(n,s,u){const c=r.getOptions(s),f=n.modules.size,p=n.modules.data,R=f+c.margin*2,w=c.color.light.a?"<path "+i(c.color.light,"fill")+' d="M0 0h'+R+"v"+R+'H0z"/>':"",y="<path "+i(c.color.dark,"stroke")+' d="'+t(p,f,c.margin)+'"/>',q='viewBox="0 0 '+R+" "+R+'"',z='<svg xmlns="http://www.w3.org/2000/svg" '+(c.width?'width="'+c.width+'" height="'+c.width+'" ':"")+q+' shape-rendering="crispEdges">'+w+y+`</svg>
`;return typeof u=="function"&&u(null,z),z},xe}var at;function Dr(){if(at)return W;at=1;const r=w1(),i=L1(),a=z1(),t=H1();function e(n,s,u,c,f){const p=[].slice.call(arguments,1),R=p.length,w=typeof p[R-1]=="function";if(!w&&!r())throw new Error("Callback required as last argument");if(w){if(R<2)throw new Error("Too few arguments provided");R===2?(f=u,u=s,s=c=void 0):R===3&&(s.getContext&&typeof f>"u"?(f=c,c=void 0):(f=c,c=u,u=s,s=void 0))}else{if(R<1)throw new Error("Too few arguments provided");return R===1?(u=s,s=c=void 0):R===2&&!s.getContext&&(c=u,u=s,s=void 0),new Promise(function(y,q){try{const $=i.create(u,c);y(n($,s,c))}catch($){q($)}})}try{const y=i.create(u,c);f(null,n(y,s,c))}catch(y){f(y)}}return W.create=i.create,W.toCanvas=e.bind(null,a.render),W.toDataURL=e.bind(null,a.renderToDataURL),W.toString=e.bind(null,function(n,s,u){return t.render(n,u)}),W}export{vr as $,cr as A,G1 as B,ao as C,wo as D,Mo as E,so as F,ro as G,to as H,U1 as I,kr as J,nr as K,Lo as L,Vo as M,zr as N,mo as O,er as P,tr as Q,rr as R,_r as S,Rr as T,V1 as U,K1 as V,Lr as W,Hr as X,Xo as Y,pr as Z,Sr as _,X as a,Oo as a0,Z1 as a1,F1 as a2,Br as a3,Ko as a4,X1 as a5,eo as a6,Go as a7,Tr as a8,ar as a9,Wo as aA,No as aB,jr as aC,j1 as aD,$r as aE,Eo as aF,no as aG,oo as aH,Ar as aI,Nr as aJ,or as aK,ho as aL,D1 as aM,So as aN,lr as aO,Ao as aP,O1 as aQ,Ro as aR,sr as aS,yo as aT,qo as aU,Y1 as aV,bo as aa,Q1 as ab,br as ac,Jo as ad,mr as ae,Fo as af,xr as ag,_o as ah,xo as ai,To as aj,ko as ak,po as al,uo as am,yr as an,Po as ao,gr as ap,W1 as aq,dr as ar,fo as as,Cr as at,Yo as au,qr as av,Pr as aw,Zo as ax,Qo as ay,Ho as az,Ir as b,Er as c,Uo as d,wr as e,$o as f,ft as g,io as h,jo as i,Mr as j,lo as k,co as l,ur as m,go as n,Do as o,Dr as p,ir as q,pt as r,J1 as s,fr as t,Bo as u,hr as v,zo as w,Io as x,vo as y,Co as z};
