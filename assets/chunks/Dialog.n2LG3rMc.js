import{i as kt,z as T,a as Nt,A as X,b as L}from"./property-DWxJJOKy.CE5BF6tB.js";import"./CloseButton.BRmg7mEo.js";function Tt(t,e,o){if(!e)return!1;const a=e.querySelector(o);return a?!t.composedPath().includes(a):!1}function At(t,e,o){return!t||!e?!1:!!(e.contains(t)||o&&o.contains(t))}var dt=["input:not([inert]):not([inert] *)","select:not([inert]):not([inert] *)","textarea:not([inert]):not([inert] *)","a[href]:not([inert]):not([inert] *)","area[href]:not([inert]):not([inert] *)","button:not([inert]):not([inert] *)","[tabindex]:not(slot):not([inert]):not([inert] *)","audio[controls]:not([inert]):not([inert] *)","video[controls]:not([inert]):not([inert] *)",'[contenteditable]:not([contenteditable="false"]):not([inert]):not([inert] *)',"details>summary:first-of-type:not([inert]):not([inert] *)","details:not([inert]):not([inert] *)"],z=dt.join(","),ft=typeof Element>"u",D=ft?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,pt=!ft&&Element.prototype.getRootNode?function(t){return t==null||t.getRootNode==null?void 0:t.getRootNode()}:function(t){return t==null?void 0:t.ownerDocument},$=function(t,e){e===void 0&&(e=!0);var o=t==null||t.getAttribute==null?void 0:t.getAttribute("inert"),a=o===""||o==="true",s=a||e&&t&&(typeof t.closest=="function"?t.closest("[inert]"):$(t.parentNode));return s},Ot=function(t){var e,o=t==null||t.getAttribute==null||(e=t.getAttribute("contenteditable"))==null?void 0:e.toLowerCase();return o===""||o==="true"||o==="plaintext-only"},bt=function(t,e,o){if($(t))return[];var a=Array.prototype.slice.apply(t.querySelectorAll(z));return e&&D.call(t,z)&&a.unshift(t),a=a.filter(o),a},K=function(t,e,o){for(var a=[],s=Array.from(t);s.length;){var n=s.shift();if(!$(n,!1))if(n.tagName==="SLOT"){var c=n.assignedElements(),h=c.length?c:n.children,g=K(h,!0,o);o.flatten?a.push.apply(a,g):a.push({scopeParent:n,candidates:g})}else{var E=D.call(n,z);E&&o.filter(n)&&(e||!t.includes(n))&&a.push(n);var m=n.shadowRoot||typeof o.getShadowRoot=="function"&&o.getShadowRoot(n),k=!$(m,!1)&&(!o.shadowRootFilter||o.shadowRootFilter(n));if(m&&k){var x=K(m===!0?n.children:m.children,!0,o);o.flatten?a.push.apply(a,x):a.push({scopeParent:n,candidates:x})}else s.unshift.apply(s,n.children)}}return a},vt=function(t){return!isNaN(parseInt(t.getAttribute("tabindex"),10))},R=function(t){if(!t)throw new Error("No node provided");return t.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(t.tagName)||Ot(t))&&!vt(t)?0:t.tabIndex},Ct=function(t,e){var o=R(t);return o<0&&e&&!vt(t)?0:o},Pt=function(t,e){return t.tabIndex===e.tabIndex?t.documentOrder-e.documentOrder:t.tabIndex-e.tabIndex},ht=function(t){return t.tagName==="INPUT"},Rt=function(t){return ht(t)&&t.type==="hidden"},Dt=function(t){var e=t.tagName==="DETAILS"&&Array.prototype.slice.apply(t.children).some(function(o){return o.tagName==="SUMMARY"});return e},xt=function(t,e){for(var o=0;o<t.length;o++)if(t[o].checked&&t[o].form===e)return t[o]},Ft=function(t){if(!t.name)return!0;var e=t.form||pt(t),o=function(n){return e.querySelectorAll('input[type="radio"][name="'+n+'"]')},a;if(typeof window<"u"&&typeof window.CSS<"u"&&typeof window.CSS.escape=="function")a=o(window.CSS.escape(t.name));else try{a=o(t.name)}catch(n){return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s",n.message),!1}var s=xt(a,t.form);return!s||s===t},It=function(t){return ht(t)&&t.type==="radio"},_t=function(t){return It(t)&&!Ft(t)},it=function(t){var e=t.getBoundingClientRect(),o=e.width,a=e.height;return o===0&&a===0},Bt=function(t,e){var o=e.displayCheck,a=e.getShadowRoot;if(o==="full-native"&&"checkVisibility"in t){var s=t.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});return!s}var n=getComputedStyle(t),c=n.visibility;if(c==="hidden"||c==="collapse")return!0;var h=D.call(t,"details>summary:first-of-type"),g=h?t.parentElement:t;if(D.call(g,"details:not([open]) *"))return!0;if(!o||o==="full"||o==="full-native"||o==="legacy-full"){if(typeof a=="function"){for(var E=t;t;){var m=t.parentElement,k=pt(t);if(m&&!m.shadowRoot&&a(m)===!0)return it(t);t.assignedSlot?t=t.assignedSlot:!m&&k!==t.ownerDocument?t=k.host:t=m}t=E}if(t.isConnected)return!t.getClientRects().length;if(o!=="legacy-full")return!0}else if(o==="non-zero-area")return it(t);return!1},Gt=function(t){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(t.tagName))for(var e=t.parentElement;e;){if(e.tagName==="FIELDSET"&&e.disabled){for(var o=0;o<e.children.length;o++){var a=e.children.item(o);if(a.tagName==="LEGEND")return D.call(e,"fieldset[disabled] *")?!0:!a.contains(t)}return!0}e=e.parentElement}return!1},M=function(t,e){return!(e.disabled||Rt(e)||Bt(e,t)||Dt(e)||Gt(e))},J=function(t,e){return!(_t(e)||R(e)<0||!M(t,e))},Lt=function(t){var e=parseInt(t.getAttribute("tabindex"),10);return!!(isNaN(e)||e>=0)},gt=function(t){var e=[],o=[];return t.forEach(function(a,s){var n=!!a.scopeParent,c=n?a.scopeParent:a,h=Ct(c,n),g=n?gt(a.candidates):c;h===0?n?e.push.apply(e,g):e.push(c):o.push({documentOrder:s,tabIndex:h,item:a,isScope:n,content:g})}),o.sort(Pt).reduce(function(a,s){return s.isScope?a.push.apply(a,s.content):a.push(s.content),a},[]).concat(e)},jt=function(t,e){e=e||{};var o;return e.getShadowRoot?o=K([t],e.includeContainer,{filter:J.bind(null,e),flatten:!1,getShadowRoot:e.getShadowRoot,shadowRootFilter:Lt}):o=bt(t,e.includeContainer,J.bind(null,e)),gt(o)},zt=function(t,e){e=e||{};var o;return e.getShadowRoot?o=K([t],e.includeContainer,{filter:M.bind(null,e),flatten:!0,getShadowRoot:e.getShadowRoot}):o=bt(t,e.includeContainer,M.bind(null,e)),o},F=function(t,e){if(e=e||{},!t)throw new Error("No node provided");return D.call(t,z)===!1?!1:J(e,t)},$t=dt.concat("iframe:not([inert]):not([inert] *)").join(","),H=function(t,e){if(e=e||{},!t)throw new Error("No node provided");return D.call(t,$t)===!1?!1:M(e,t)};function Q(t,e){(e==null||e>t.length)&&(e=t.length);for(var o=0,a=Array(e);o<e;o++)a[o]=t[o];return a}function Kt(t){if(Array.isArray(t))return Q(t)}function st(t,e){var o=typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(!o){if(Array.isArray(t)||(o=mt(t))||e){o&&(t=o);var a=0,s=function(){};return{s,n:function(){return a>=t.length?{done:!0}:{done:!1,value:t[a++]}},e:function(g){throw g},f:s}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var n,c=!0,h=!1;return{s:function(){o=o.call(t)},n:function(){var g=o.next();return c=g.done,g},e:function(g){h=!0,n=g},f:function(){try{c||o.return==null||o.return()}finally{if(h)throw n}}}}function Mt(t,e,o){return(e=Xt(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function Ut(t){if(typeof Symbol<"u"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)}function Yt(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function lt(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(t);e&&(a=a.filter(function(s){return Object.getOwnPropertyDescriptor(t,s).enumerable})),o.push.apply(o,a)}return o}function ut(t){for(var e=1;e<arguments.length;e++){var o=arguments[e]!=null?arguments[e]:{};e%2?lt(Object(o),!0).forEach(function(a){Mt(t,a,o[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):lt(Object(o)).forEach(function(a){Object.defineProperty(t,a,Object.getOwnPropertyDescriptor(o,a))})}return t}function qt(t){return Kt(t)||Ut(t)||mt(t)||Yt()}function Vt(t,e){if(typeof t!="object"||!t)return t;var o=t[Symbol.toPrimitive];if(o!==void 0){var a=o.call(t,e);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Xt(t){var e=Vt(t,"string");return typeof e=="symbol"?e:e+""}function mt(t,e){if(t){if(typeof t=="string")return Q(t,e);var o={}.toString.call(t).slice(8,-1);return o==="Object"&&t.constructor&&(o=t.constructor.name),o==="Map"||o==="Set"?Array.from(t):o==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?Q(t,e):void 0}}var O={getActiveTrap:function(t){return(t==null?void 0:t.length)>0?t[t.length-1]:null},activateTrap:function(t,e){var o=O.getActiveTrap(t);e!==o&&O.pauseTrap(t);var a=t.indexOf(e);a===-1||t.splice(a,1),t.push(e)},deactivateTrap:function(t,e){var o=t.indexOf(e);o!==-1&&t.splice(o,1),O.unpauseTrap(t)},pauseTrap:function(t){var e=O.getActiveTrap(t);e==null||e._setPausedState(!0)},unpauseTrap:function(t){var e=O.getActiveTrap(t);e&&!e._isManuallyPaused()&&e._setPausedState(!1)}},Ht=function(t){return t.tagName&&t.tagName.toLowerCase()==="input"&&typeof t.select=="function"},Jt=function(t){return(t==null?void 0:t.key)==="Escape"||(t==null?void 0:t.key)==="Esc"||(t==null?void 0:t.keyCode)===27},B=function(t){return(t==null?void 0:t.key)==="Tab"||(t==null?void 0:t.keyCode)===9},Qt=function(t){return B(t)&&!t.shiftKey},Zt=function(t){return B(t)&&t.shiftKey},ct=function(t){return setTimeout(t,0)},_=function(t){for(var e=arguments.length,o=new Array(e>1?e-1:0),a=1;a<e;a++)o[a-1]=arguments[a];return typeof t=="function"?t.apply(void 0,o):t},j=function(t){return t.target.shadowRoot&&typeof t.composedPath=="function"?t.composedPath()[0]:t.target},Wt=[],te=function(t,e){var o=(e==null?void 0:e.document)||document,a=(e==null?void 0:e.trapStack)||Wt,s=ut({returnFocusOnDeactivate:!0,escapeDeactivates:!0,delayInitialFocus:!0,isolateSubtrees:!1,isKeyForward:Qt,isKeyBackward:Zt},e),n={containers:[],containerGroups:[],tabbableGroups:[],adjacentElements:new Set,alreadySilent:new Set,nodeFocusedBeforeActivation:null,mostRecentlyFocusedNode:null,active:!1,paused:!1,manuallyPaused:!1,delayInitialFocusTimer:void 0,recentNavEvent:void 0},c,h=function(r,i,l){return r&&r[i]!==void 0?r[i]:s[l||i]},g=function(r,i){var l=typeof(i==null?void 0:i.composedPath)=="function"?i.composedPath():void 0;return n.containerGroups.findIndex(function(f){var d=f.container,b=f.tabbableNodes;return d.contains(r)||(l==null?void 0:l.includes(d))||b.find(function(u){return u===r})})},E=function(r){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=i.hasFallback,f=l===void 0?!1:l,d=i.params,b=d===void 0?[]:d,u=s[r];if(typeof u=="function"&&(u=u.apply(void 0,qt(b))),u===!0&&(u=void 0),!u){if(u===void 0||u===!1)return u;throw new Error("`".concat(r,"` was specified but was not a node, or did not return a node"))}var v=u;if(typeof u=="string"){try{v=o.querySelector(u)}catch(p){throw new Error("`".concat(r,'` appears to be an invalid selector; error="').concat(p.message,'"'))}if(!v&&!f)throw new Error("`".concat(r,"` as selector refers to no known node"))}return v},m=function(){var r=E("initialFocus",{hasFallback:!0});if(r===!1)return!1;if(r===void 0||r&&!H(r,s.tabbableOptions))if(g(o.activeElement)>=0)r=o.activeElement;else{var i=n.tabbableGroups[0],l=i&&i.firstTabbableNode;r=l||E("fallbackFocus")}else r===null&&(r=E("fallbackFocus"));if(!r)throw new Error("Your focus-trap needs to have at least one focusable element");return r},k=function(){if(n.containerGroups=n.containers.map(function(r){var i=jt(r,s.tabbableOptions),l=zt(r,s.tabbableOptions),f=i.length>0?i[0]:void 0,d=i.length>0?i[i.length-1]:void 0,b=l.find(function(p){return F(p)}),u=l.slice().reverse().find(function(p){return F(p)}),v=!!i.find(function(p){return R(p)>0});return{container:r,tabbableNodes:i,focusableNodes:l,posTabIndexesFound:v,firstTabbableNode:f,lastTabbableNode:d,firstDomTabbableNode:b,lastDomTabbableNode:u,nextTabbableNode:function(p){var y=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0,N=i.indexOf(p);return N<0?y?l.slice(l.indexOf(p)+1).find(function(w){return F(w)}):l.slice(0,l.indexOf(p)).reverse().find(function(w){return F(w)}):i[N+(y?1:-1)]}}}),n.tabbableGroups=n.containerGroups.filter(function(r){return r.tabbableNodes.length>0}),n.tabbableGroups.length<=0&&!E("fallbackFocus"))throw new Error("Your focus-trap must have at least one container with at least one tabbable node in it at all times");if(n.containerGroups.find(function(r){return r.posTabIndexesFound})&&n.containerGroups.length>1)throw new Error("At least one node with a positive tabindex was found in one of your focus-trap's multiple containers. Positive tabindexes are only supported in single-container focus-traps.")},x=function(r){var i=r.activeElement;if(i)return i.shadowRoot&&i.shadowRoot.activeElement!==null?x(i.shadowRoot):i},P=function(r){if(r!==!1&&r!==x(document)){if(!r||!r.focus){P(m());return}r.focus({preventScroll:!!s.preventScroll}),n.mostRecentlyFocusedNode=r,Ht(r)&&r.select()}},Z=function(r){var i=E("setReturnFocus",{params:[r]});return i||(i===!1?!1:r)},W=function(r){var i=r.target,l=r.event,f=r.isBackward,d=f===void 0?!1:f;i=i||j(l),k();var b=null;if(n.tabbableGroups.length>0){var u=g(i,l),v=u>=0?n.containerGroups[u]:void 0;if(u<0)d?b=n.tabbableGroups[n.tabbableGroups.length-1].lastTabbableNode:b=n.tabbableGroups[0].firstTabbableNode;else if(d){var p=n.tabbableGroups.findIndex(function(q){var V=q.firstTabbableNode;return i===V});if(p<0&&(v.container===i||H(i,s.tabbableOptions)&&!F(i,s.tabbableOptions)&&!v.nextTabbableNode(i,!1))&&(p=u),p>=0){var y=p===0?n.tabbableGroups.length-1:p-1,N=n.tabbableGroups[y];b=R(i)>=0?N.lastTabbableNode:N.lastDomTabbableNode}else B(l)||(b=v.nextTabbableNode(i,!1))}else{var w=n.tabbableGroups.findIndex(function(q){var V=q.lastTabbableNode;return i===V});if(w<0&&(v.container===i||H(i,s.tabbableOptions)&&!F(i,s.tabbableOptions)&&!v.nextTabbableNode(i))&&(w=u),w>=0){var Y=w===n.tabbableGroups.length-1?0:w+1,C=n.tabbableGroups[Y];b=R(i)>=0?C.firstTabbableNode:C.firstDomTabbableNode}else B(l)||(b=v.nextTabbableNode(i))}}else b=E("fallbackFocus");return b},G=function(r){var i=j(r);if(!(g(i,r)>=0)){if(_(s.clickOutsideDeactivates,r)){c.deactivate({returnFocus:s.returnFocusOnDeactivate});return}_(s.allowOutsideClick,r)||r.preventDefault()}},tt=function(r){var i=j(r),l=g(i,r)>=0;if(l||i instanceof Document)l&&(n.mostRecentlyFocusedNode=i);else{r.stopImmediatePropagation();var f,d=!0;if(n.mostRecentlyFocusedNode)if(R(n.mostRecentlyFocusedNode)>0){var b=g(n.mostRecentlyFocusedNode),u=n.containerGroups[b].tabbableNodes;if(u.length>0){var v=u.findIndex(function(p){return p===n.mostRecentlyFocusedNode});v>=0&&(s.isKeyForward(n.recentNavEvent)?v+1<u.length&&(f=u[v+1],d=!1):v-1>=0&&(f=u[v-1],d=!1))}}else n.containerGroups.some(function(p){return p.tabbableNodes.some(function(y){return R(y)>0})})||(d=!1);else d=!1;d&&(f=W({target:n.mostRecentlyFocusedNode,isBackward:s.isKeyBackward(n.recentNavEvent)})),P(f||n.mostRecentlyFocusedNode||m())}n.recentNavEvent=void 0},wt=function(r){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;n.recentNavEvent=r;var l=W({event:r,isBackward:i});l&&(B(r)&&r.preventDefault(),P(l))},et=function(r){(s.isKeyForward(r)||s.isKeyBackward(r))&&wt(r,s.isKeyBackward(r))},ot=function(r){Jt(r)&&_(s.escapeDeactivates,r)!==!1&&(r.preventDefault(),c.deactivate())},nt=function(r){var i=j(r);g(i,r)>=0||_(s.clickOutsideDeactivates,r)||_(s.allowOutsideClick,r)||(r.preventDefault(),r.stopImmediatePropagation())},rt=function(){if(n.active)return O.activateTrap(a,c),n.delayInitialFocusTimer=s.delayInitialFocus?ct(function(){P(m())}):P(m()),o.addEventListener("focusin",tt,!0),o.addEventListener("mousedown",G,{capture:!0,passive:!1}),o.addEventListener("touchstart",G,{capture:!0,passive:!1}),o.addEventListener("click",nt,{capture:!0,passive:!1}),o.addEventListener("keydown",et,{capture:!0,passive:!1}),o.addEventListener("keydown",ot),c},St=function(r){n.active&&!n.paused&&c._setSubtreeIsolation(!1),n.adjacentElements.clear(),n.alreadySilent.clear();var i=new Set,l=new Set,f=st(r),d;try{for(f.s();!(d=f.n()).done;){var b=d.value;i.add(b);for(var u=typeof ShadowRoot<"u"&&b.getRootNode()instanceof ShadowRoot,v=b;v;){i.add(v);var p=v.parentElement,y=[];p?y=p.children:!p&&u&&(y=v.getRootNode().children,p=v.getRootNode().host,u=typeof ShadowRoot<"u"&&p.getRootNode()instanceof ShadowRoot);var N=st(y),w;try{for(N.s();!(w=N.n()).done;){var Y=w.value;l.add(Y)}}catch(C){N.e(C)}finally{N.f()}v=p}}}catch(C){f.e(C)}finally{f.f()}i.forEach(function(C){l.delete(C)}),n.adjacentElements=l},at=function(){if(n.active)return o.removeEventListener("focusin",tt,!0),o.removeEventListener("mousedown",G,!0),o.removeEventListener("touchstart",G,!0),o.removeEventListener("click",nt,!0),o.removeEventListener("keydown",et,!0),o.removeEventListener("keydown",ot),c},Et=function(r){var i=r.some(function(l){var f=Array.from(l.removedNodes);return f.some(function(d){return d===n.mostRecentlyFocusedNode})});i&&P(m())},U=typeof window<"u"&&"MutationObserver"in window?new MutationObserver(Et):void 0,I=function(){U&&(U.disconnect(),n.active&&!n.paused&&n.containers.map(function(r){U.observe(r,{subtree:!0,childList:!0})}))};return c={get active(){return n.active},get paused(){return n.paused},activate:function(r){if(n.active)return this;var i=h(r,"onActivate"),l=h(r,"onPostActivate"),f=h(r,"checkCanFocusTrap"),d=O.getActiveTrap(a),b=!1;if(d&&!d.paused){var u;(u=d._setSubtreeIsolation)===null||u===void 0||u.call(d,!1),b=!0}try{f||k(),n.active=!0,n.paused=!1,n.nodeFocusedBeforeActivation=x(o),i==null||i();var v=function(){f&&k(),rt(),I(),s.isolateSubtrees&&c._setSubtreeIsolation(!0),l==null||l()};if(f)return f(n.containers.concat()).then(v,v),this;v()}catch(y){if(d===O.getActiveTrap(a)&&b){var p;(p=d._setSubtreeIsolation)===null||p===void 0||p.call(d,!0)}throw y}return this},deactivate:function(r){if(!n.active)return this;var i=ut({onDeactivate:s.onDeactivate,onPostDeactivate:s.onPostDeactivate,checkCanReturnFocus:s.checkCanReturnFocus},r);clearTimeout(n.delayInitialFocusTimer),n.delayInitialFocusTimer=void 0,n.paused||c._setSubtreeIsolation(!1),n.alreadySilent.clear(),at(),n.active=!1,n.paused=!1,I(),O.deactivateTrap(a,c);var l=h(i,"onDeactivate"),f=h(i,"onPostDeactivate"),d=h(i,"checkCanReturnFocus"),b=h(i,"returnFocus","returnFocusOnDeactivate");l==null||l();var u=function(){ct(function(){b&&P(Z(n.nodeFocusedBeforeActivation)),f==null||f()})};return b&&d?(d(Z(n.nodeFocusedBeforeActivation)).then(u,u),this):(u(),this)},pause:function(r){return n.active?(n.manuallyPaused=!0,this._setPausedState(!0,r)):this},unpause:function(r){return n.active?(n.manuallyPaused=!1,a[a.length-1]!==this?this:this._setPausedState(!1,r)):this},updateContainerElements:function(r){var i=[].concat(r).filter(Boolean);return n.containers=i.map(function(l){return typeof l=="string"?o.querySelector(l):l}),s.isolateSubtrees&&St(n.containers),n.active&&(k(),s.isolateSubtrees&&!n.paused&&c._setSubtreeIsolation(!0)),I(),this}},Object.defineProperties(c,{_isManuallyPaused:{value:function(){return n.manuallyPaused}},_setPausedState:{value:function(r,i){if(n.paused===r)return this;if(n.paused=r,r){var l=h(i,"onPause"),f=h(i,"onPostPause");l==null||l(),at(),I(),c._setSubtreeIsolation(!1),f==null||f()}else{var d=h(i,"onUnpause"),b=h(i,"onPostUnpause");d==null||d(),c._setSubtreeIsolation(!0),k(),rt(),I(),b==null||b()}return this}},_setSubtreeIsolation:{value:function(r){s.isolateSubtrees&&n.adjacentElements.forEach(function(i){var l;r?s.isolateSubtrees==="aria-hidden"?((i.ariaHidden==="true"||((l=i.getAttribute("aria-hidden"))===null||l===void 0?void 0:l.toLowerCase())==="true")&&n.alreadySilent.add(i),i.setAttribute("aria-hidden","true")):((i.inert||i.hasAttribute("inert"))&&n.alreadySilent.add(i),i.setAttribute("inert",!0)):n.alreadySilent.has(i)||(s.isolateSubtrees==="aria-hidden"?i.removeAttribute("aria-hidden"):i.removeAttribute("inert"))})}}}),c.updateContainerElements(t),c},ee=Object.defineProperty,A=(t,e,o,a)=>{for(var s=void 0,n=t.length-1,c;n>=0;n--)(c=t[n])&&(s=c(e,o,s)||s);return s&&ee(e,o,s),s};const yt=class extends Nt{constructor(){super(),this._focusTrap=null,this._handleKeydown=e=>{var o;if(e.key==="Escape"&&!this.noCloseOnEscape){e.preventDefault();const a=new CustomEvent("dialog-cancel",{bubbles:!0,composed:!0});this.dispatchEvent(a),(o=this.onDialogCancel)==null||o.call(this,a),this.open=!1;return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)){const a=document.activeElement;if(a&&At(a,this.shadowRoot,this)){if(a.tagName==="INPUT"&&a.type==="radio")return;e.stopPropagation()}}},this._handleBackdropClick=e=>{var o;if(!(this.noCloseOnBackdrop||!this.open)&&Tt(e,this.shadowRoot,".dialog-container")){const a=new CustomEvent("dialog-cancel",{bubbles:!0,composed:!0});this.dispatchEvent(a),(o=this.onDialogCancel)==null||o.call(this,a),this.open=!1}},this._handleCloseButtonClick=e=>{var a;e.stopPropagation();const o=new CustomEvent("dialog-close",{bubbles:!0,composed:!0});this.dispatchEvent(o),(a=this.onDialogClose)==null||a.call(this,o),this.open=!1},this.open=!1,this.heading="",this.description="",this.noCloseOnEscape=!1,this.noCloseOnBackdrop=!1,this.showCloseButton=!1,this.drawerPosition=void 0}connectedCallback(){super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback(),this.open&&(document.removeEventListener("keydown",this._handleKeydown),this._restoreBackgroundScroll()),this._focusTrap&&(this._focusTrap.deactivate(),this._focusTrap=null)}willUpdate(e){var o,a;if(e.has("open")){const s=e.get("open");if(this.open&&!s){document.addEventListener("keydown",this._handleKeydown),this._preventBackgroundScroll();const n=new CustomEvent("dialog-open",{bubbles:!0,composed:!0});this.dispatchEvent(n),(o=this.onDialogOpen)==null||o.call(this,n)}else if(!this.open&&s){document.removeEventListener("keydown",this._handleKeydown);const n=new CustomEvent("dialog-close",{bubbles:!0,composed:!0});this.dispatchEvent(n),(a=this.onDialogClose)==null||a.call(this,n),this._restoreBackgroundScroll(),this._focusTrap&&(this._focusTrap.deactivate(),this._focusTrap=null)}}}_preventBackgroundScroll(){const e=parseInt(document.body.getAttribute("data-dialog-count")||"0",10);if(e===0){const o=document.documentElement;document.body.setAttribute("data-dialog-original-overflow",document.body.style.overflow||""),document.body.setAttribute("data-dialog-original-scrollbar-gutter",document.body.style.scrollbarGutter||""),document.body.setAttribute("data-dialog-original-html-scrollbar-gutter",o.style.scrollbarGutter||""),document.body.style.overflow="hidden",document.body.style.scrollbarGutter="stable",o.style.scrollbarGutter="stable",document.body.setAttribute("data-dialog-scroll-locked","")}document.body.setAttribute("data-dialog-count",(e+1).toString())}_restoreBackgroundScroll(){const e=parseInt(document.body.getAttribute("data-dialog-count")||"0",10),o=Math.max(0,e-1);if(document.body.setAttribute("data-dialog-count",o.toString()),o===0){const a=document.documentElement,s=document.body.getAttribute("data-dialog-original-overflow"),n=document.body.getAttribute("data-dialog-original-scrollbar-gutter"),c=document.body.getAttribute("data-dialog-original-html-scrollbar-gutter");document.body.style.overflow=s||"",document.body.style.scrollbarGutter=n||"",a.style.scrollbarGutter=c||"",document.body.removeAttribute("data-dialog-original-overflow"),document.body.removeAttribute("data-dialog-original-scrollbar-gutter"),document.body.removeAttribute("data-dialog-original-html-scrollbar-gutter"),document.body.removeAttribute("data-dialog-scroll-locked"),document.body.removeAttribute("data-dialog-count")}}updated(e){var o;if(e.has("open")&&this.open){const a=(o=this.shadowRoot)==null?void 0:o.querySelector(".dialog-container"),s=()=>{if(!a)return;const n=this.getRootNode().host||this;this._focusTrap=te([a,n],{escapeDeactivates:!1,clickOutsideDeactivates:!1,returnFocusOnDeactivate:!0,allowOutsideClick:!0,fallbackFocus:a,tabbableOptions:{getShadowRoot:!0}}),this._focusTrap.activate()};if(a){const n=getComputedStyle(a),c=parseFloat(n.transitionDuration),h=n.transitionProperty;c>0&&h!=="none"?a.addEventListener("transitionend",s,{once:!0}):setTimeout(s,0)}else setTimeout(s,0)}}render(){return L`
      <div
        class="dialog-backdrop"
        part="ag-dialog-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby=${this.heading?"dialog-heading":X}
        aria-label=${this.heading?X:"Dialog"}
        aria-describedby=${this.description?"dialog-description":X}
        @click=${this._handleBackdropClick}
      >
        <div class="dialog-container" part="ag-dialog-container">
          <div class="dialog-header" part="ag-dialog-header">
            <slot name="header">
              ${this.heading?L`<h2 id="dialog-heading" part="ag-dialog-heading">${this.heading}</h2>`:""}
            </slot>
            ${this.showCloseButton?L`
              <ag-close-button
                position="top-end"
                label="Close dialog"
                @close-button-click=${this._handleCloseButtonClick}
              ></ag-close-button>
            `:""}
          </div>
          <div class="dialog-content" part="ag-dialog-content">
            ${this.description?L`<p id="dialog-description">${this.description}</p>`:""}
            <slot></slot>
          </div>
          <div class="dialog-footer" part="ag-dialog-footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    `}};yt.styles=kt`
    :host {
      display: block;
      visibility: hidden;
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: var(--ag-z-index-modal);
    }

    :host([open]) {
      visibility: visible;
    }

    .dialog-backdrop {
      position: absolute;
      top: 0;
      inset-inline-start: 0;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: rgb(50 50 50 / 60%);
      opacity: 0;
      transition: opacity var(--ag-motion-fast) ease;
    }

    :host([open]) .dialog-backdrop {
      opacity: 1;
    }

    .dialog-container {
      overflow-y: auto;
      max-inline-size: 90vw;
      max-block-size: 90vh;
      position: relative;
      background: var(--ag-background-primary);
      border: 1px solid var(--ag-border);
      border-radius: var(--ag-radius-lg);
      padding: var(--ag-space-6);
      margin: var(--ag-space-4);
      opacity: 0;
      transform: translateY(10%);
      transition: opacity var(--ag-motion-fast) ease, transform var(--ag-motion-slow) ease var(--ag-motion-fast);
    }

    :host([open]) .dialog-container {
      opacity: 1;
      transform: translateY(0);
    }

    /* Drawer positioning styles */
    :host([drawer-position]) {
      /* Host sizing for edge positions */
    }

    :host([drawer-position="start"]),
    :host([drawer-position="end"]) {
      height: 100%;
    }

    :host([drawer-position="top"]),
    :host([drawer-position="bottom"]) {
      width: 100%;
    }

    /* Base drawer container setup */
    :host([drawer-position]) .dialog-container {
      box-sizing: border-box;
      position: fixed;
      margin: initial;
      border-radius: 0;
    }

    /* Vertical edge positions (start/end) sizing */
    :host([drawer-position="start"]) .dialog-container,
    :host([drawer-position="end"]) .dialog-container {
      height: 100%;
      width: var(--ag-drawer-width);
      max-block-size: initial;
    }

    /* Horizontal edge positions (top/bottom) sizing */
    :host([drawer-position="top"]) .dialog-container,
    :host([drawer-position="bottom"]) .dialog-container {
      height: var(--ag-sheet-height);
      width: 100%;
      max-inline-size: initial;
    }

    /* Top position - closed state */
    :host([drawer-position="top"]) .dialog-container {
      top: 0;
      transform: translateY(-100%);
    }

    /* Bottom position - closed state */
    :host([drawer-position="bottom"]) .dialog-container {
      bottom: 0;
      transform: translateY(100%);
    }

    /* Start position - closed state */
    :host([drawer-position="start"]) .dialog-container {
      inset-inline-start: 0;
      transform: translateX(-100%);
    }

    /* End position - closed state */
    :host([drawer-position="end"]) .dialog-container {
      inset-inline-end: 0;
      transform: translateX(100%);
    }

    /* RTL Support - flip transform directions for start/end drawers */
    :host-context([dir="rtl"]):host([drawer-position="start"]) .dialog-container {
      transform: translateX(100%);
    }

    :host-context([dir="rtl"]):host([drawer-position="end"]) .dialog-container {
      transform: translateX(-100%);
    }

    /* Open state - remove transforms to slide into view */
    :host([drawer-position="top"][open]) .dialog-container,
    :host([drawer-position="bottom"][open]) .dialog-container,
    :host([drawer-position="start"][open]) .dialog-container,
    :host([drawer-position="end"][open]) .dialog-container {
      transform: none;
    }

    .dialog-header {
      margin-block-end: var(--ag-space-4);
    }

    .dialog-header h2 {
      margin: 0;
      font-size: var(--ag-font-size-lg);
      font-weight: var(--ag-font-weight-semibold);
      color: var(--ag-text-primary);
    }

    .dialog-content {
      margin-block-end: var(--ag-space-4);
    }

    .dialog-content:last-child {
      margin-block-end: 0;
    }

    .dialog-content p {
      margin: 0 0 var(--ag-space-4) 0;
      color: var(--ag-text-secondary);
    }

    .dialog-footer {
      margin-block-start: var(--ag-space-4);
    }

    .dialog-footer:empty {
      margin-block-start: 0;
    }

    @media (prefers-reduced-motion: reduce) {
      .dialog-backdrop,
      .dialog-container {
        transition: none;
      }
    }
  `;let S=yt;A([T({type:Boolean,reflect:!0})],S.prototype,"open");A([T({type:String})],S.prototype,"heading");A([T({type:String})],S.prototype,"description");A([T({type:Boolean})],S.prototype,"noCloseOnEscape");A([T({type:Boolean})],S.prototype,"noCloseOnBackdrop");A([T({type:Boolean})],S.prototype,"showCloseButton");A([T({type:String,reflect:!0,attribute:"drawer-position"})],S.prototype,"drawerPosition");A([T({attribute:!1})],S.prototype,"onDialogOpen");A([T({attribute:!1})],S.prototype,"onDialogClose");A([T({attribute:!1})],S.prototype,"onDialogCancel");customElements.get("ag-dialog")||customElements.define("ag-dialog",S);
