import{a as q,i as K,z as g,b as X}from"./property-DWxJJOKy.CE5BF6tB.js";const x=globalThis,O=n=>n,N=x.trustedTypes,R=N?N.createPolicy("lit-html",{createHTML:n=>n}):void 0,G="$lit$",f=`lit$${Math.random().toFixed(9).slice(2)}$`,V="?"+f,Y=`<${V}>`,A=document,T=()=>A.createComment(""),w=n=>n===null||typeof n!="object"&&typeof n!="function",L=Array.isArray,Q=n=>L(n)||typeof(n==null?void 0:n[Symbol.iterator])=="function",E=`[ 	
\f\r]`,k=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,P=/-->/g,W=/>/g,y=RegExp(`>|${E}(?:([^\\s"'>=/]+)(${E}*=${E}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,U=/"/g,Z=/^(?:script|style|textarea|title)$/i,H=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),D=new WeakMap,$=A.createTreeWalker(A,129);function J(n,t){if(!L(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return R!==void 0?R.createHTML(t):t}const tt=(n,t)=>{const e=n.length-1,o=[];let r,s=t===2?"<svg>":t===3?"<math>":"",a=k;for(let b=0;b<e;b++){const i=n[b];let c,p,d=-1,v=0;for(;v<i.length&&(a.lastIndex=v,p=a.exec(i),p!==null);)v=a.lastIndex,a===k?p[1]==="!--"?a=P:p[1]!==void 0?a=W:p[2]!==void 0?(Z.test(p[2])&&(r=RegExp("</"+p[2],"g")),a=y):p[3]!==void 0&&(a=y):a===y?p[0]===">"?(a=r??k,d=-1):p[1]===void 0?d=-2:(d=a.lastIndex-p[2].length,c=p[1],a=p[3]===void 0?y:p[3]==='"'?U:j):a===U||a===j?a=y:a===P||a===W?a=k:(a=y,r=void 0);const m=a===y&&n[b+1].startsWith("/>")?" ":"";s+=a===k?i+Y:d>=0?(o.push(c),i.slice(0,d)+G+i.slice(d)+f+m):i+f+(d===-2?b:m)}return[J(n,s+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]};class S{constructor({strings:t,_$litType$:e},o){let r;this.parts=[];let s=0,a=0;const b=t.length-1,i=this.parts,[c,p]=tt(t,e);if(this.el=S.createElement(c,o),$.currentNode=this.el.content,e===2||e===3){const d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=$.nextNode())!==null&&i.length<b;){if(r.nodeType===1){if(r.hasAttributes())for(const d of r.getAttributeNames())if(d.endsWith(G)){const v=p[a++],m=r.getAttribute(d).split(f),B=/([.?@])?(.*)/.exec(v);i.push({type:1,index:s,name:B[2],strings:m,ctor:B[1]==="."?rt:B[1]==="?"?ot:B[1]==="@"?at:C}),r.removeAttribute(d)}else d.startsWith(f)&&(i.push({type:6,index:s}),r.removeAttribute(d));if(Z.test(r.tagName)){const d=r.textContent.split(f),v=d.length-1;if(v>0){r.textContent=N?N.emptyScript:"";for(let m=0;m<v;m++)r.append(d[m],T()),$.nextNode(),i.push({type:2,index:++s});r.append(d[v],T())}}}else if(r.nodeType===8)if(r.data===V)i.push({type:2,index:s});else{let d=-1;for(;(d=r.data.indexOf(f,d+1))!==-1;)i.push({type:7,index:s}),d+=f.length-1}s++}}static createElement(t,e){const o=A.createElement("template");return o.innerHTML=t,o}}function _(n,t,e=n,o){var a,b;if(t===H)return t;let r=o!==void 0?(a=e._$Co)==null?void 0:a[o]:e._$Cl;const s=w(t)?void 0:t._$litDirective$;return(r==null?void 0:r.constructor)!==s&&((b=r==null?void 0:r._$AO)==null||b.call(r,!1),s===void 0?r=void 0:(r=new s(n),r._$AT(n,e,o)),o!==void 0?(e._$Co??(e._$Co=[]))[o]=r:e._$Cl=r),r!==void 0&&(t=_(n,r._$AS(n,t.values),r,o)),t}class et{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:o}=this._$AD,r=((t==null?void 0:t.creationScope)??A).importNode(e,!0);$.currentNode=r;let s=$.nextNode(),a=0,b=0,i=o[0];for(;i!==void 0;){if(a===i.index){let c;i.type===2?c=new z(s,s.nextSibling,this,t):i.type===1?c=new i.ctor(s,i.name,i.strings,this,t):i.type===6&&(c=new nt(s,this,t)),this._$AV.push(c),i=o[++b]}a!==(i==null?void 0:i.index)&&(s=$.nextNode(),a++)}return $.currentNode=A,r}p(t){let e=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}}class z{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,e,o,r){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=r,this._$Cv=(r==null?void 0:r.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=_(this,t,e),w(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==H&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Q(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&w(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){var s;const{values:e,_$litType$:o}=t,r=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=S.createElement(J(o.h,o.h[0]),this.options)),o);if(((s=this._$AH)==null?void 0:s._$AD)===r)this._$AH.p(e);else{const a=new et(r,this),b=a.u(this.options);a.p(e),this.T(b),this._$AH=a}}_$AC(t){let e=D.get(t.strings);return e===void 0&&D.set(t.strings,e=new S(t)),e}k(t){L(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let o,r=0;for(const s of t)r===e.length?e.push(o=new z(this.O(T()),this.O(T()),this,this.options)):o=e[r],o._$AI(s),r++;r<e.length&&(this._$AR(o&&o._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,e);t!==this._$AB;){const r=O(t).nextSibling;O(t).remove(),t=r}}setConnected(t){var e;this._$AM===void 0&&(this._$Cv=t,(e=this._$AP)==null||e.call(this,t))}}class C{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,r,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=s,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=h}_$AI(t,e=this,o,r){const s=this.strings;let a=!1;if(s===void 0)t=_(this,t,e,0),a=!w(t)||t!==this._$AH&&t!==H,a&&(this._$AH=t);else{const b=t;let i,c;for(t=s[0],i=0;i<s.length-1;i++)c=_(this,b[o+i],e,i),c===H&&(c=this._$AH[i]),a||(a=!w(c)||c!==this._$AH[i]),c===h?t=h:t!==h&&(t+=(c??"")+s[i+1]),this._$AH[i]=c}a&&!r&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class rt extends C{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}}class ot extends C{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}}class at extends C{constructor(t,e,o,r,s){super(t,e,o,r,s),this.type=5}_$AI(t,e=this){if((t=_(this,t,e,0)??h)===H)return;const o=this._$AH,r=t===h&&o!==h||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,s=t!==h&&(o===h||r);r&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e;typeof this._$AH=="function"?this._$AH.call(((e=this.options)==null?void 0:e.host)??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){_(this,t)}}const M=x.litHtmlPolyfillSupport;M==null||M(S,z),(x.litHtmlVersions??(x.litHtmlVersions=[])).push("3.3.3");const I=n=>n??h;var st=Object.defineProperty,u=(n,t,e,o)=>{for(var r=void 0,s=n.length-1,a;s>=0;s--)(a=n[s])&&(r=a(t,e,r)||r);return r&&st(t,e,r),r};const F=class extends q{constructor(){super(),this.disabled=!1,this.loading=!1,this.toggle=!1,this.pressed=!1,this.bordered=!1,this.ghost=!1,this.link=!1,this.grouped=!1,this.fullWidth=!1,this.type="button",this.ariaLabel="",this.variant="",this.size="md",this.shape=""}_handleClick(t){if(this.onClick&&this.onClick(t),!this.disabled&&!this.loading&&!t.defaultPrevented){if(this.type==="submit"){const e=this.closest("form");e&&e.requestSubmit()}else if(this.type==="reset"){const e=this.closest("form");e&&e.reset()}}if(this.toggle&&!this.disabled&&!this.loading&&!t.defaultPrevented){this.pressed=!this.pressed;const e=new CustomEvent("toggle",{detail:{pressed:this.pressed},bubbles:!0,composed:!0});this.dispatchEvent(e),this.onToggle&&this.onToggle(e)}}_handleFocus(t){this.onFocus&&this.onFocus(t);const e=new FocusEvent("focus",{bubbles:!0,composed:!0});this.dispatchEvent(e)}_handleBlur(t){this.onBlur&&this.onBlur(t);const e=new FocusEvent("blur",{bubbles:!0,composed:!0});this.dispatchEvent(e)}render(){const t=this.disabled||this.loading;return X`
      <button
        type=${this.type}
        part="ag-button"
        ?disabled=${t}
        aria-disabled=${t?"true":"false"}
        aria-busy=${I(this.loading?"true":void 0)}
        aria-pressed=${I(this.toggle?String(this.pressed):void 0)}
        aria-label=${I(this.ariaLabel||void 0)}
        @click=${this._handleClick}
        @focus=${this._handleFocus}
        @blur=${this._handleBlur}
      >
        <slot></slot>
      </button>
    `}};F.shadowRootOptions={...q.shadowRootOptions,delegatesFocus:!0},F.styles=K`
    /* MINIMALIST & THEMEABLE - Styling via --ag-* design tokens */
    :host {
      /* Inline-flex for perfect centering while maintaining inline behavior */
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    /* Full-width variant */
    :host([full-width]) {
      display: block;
      width: 100%;
    }

    :host([full-width]) button {
      width: 100%;
    }

    button {
      /* Reset browser defaults */
      margin: 0;
      border: 1px solid transparent;
      background: var(--ag-background-tertiary);

      /* Inherit font styling from parent */
      font: inherit;
      color: inherit;

      /* Ensure nested <ag-kbd> inherits button foreground & border contrast */
      --ag-kbd-color: currentColor;
      --ag-kbd-border-color: color-mix(in srgb, currentColor 45%, transparent);

      /* Explicit line-height to prevent extra vertical spacing */
      line-height: 1;

      /* Basic interaction styling */
      cursor: pointer;

      /* Flex layout for perfect content alignment */
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--ag-space-1); /* Small gap for icon + text scenarios */

      /* Smooth transitions */
      transition-property: all;
      transition-duration: var(--ag-motion-medium);
    }

        /* Secondary inherits font color */
    :host([variant="secondary"]) button {
      background: var(--ag-neutral-400);
      /* We lock the text color at neutral-900 for both light/dark modes */
      color: var(--ag-neutral-900);
    }
    :host([variant="secondary"]) button:hover {
      background: var(--ag-neutral-500);
    }

    /* Primary, success, warning, and danger use variant-specific foreground
      tokens (--ag-{variant}-fg) and get darker on hover */
    :host([variant="primary"]) button {
      background: var(--ag-primary);
      color: var(--ag-primary-fg);
    }
    :host([variant="primary"]) button:hover {
      background: var(--ag-primary-dark);
    }
    :host([variant="success"]) button {
      background: var(--ag-success);
      color: var(--ag-success-fg);
    }
    :host([variant="success"]) button:hover {
      background: var(--ag-success-dark);
    }
    :host([variant="warning"]) button {
      background: var(--ag-warning);
      color: var(--ag-warning-fg);
    }
    :host([variant="warning"]) button:hover {
      background: var(--ag-warning-dark);
    }
    :host([variant="danger"]) button {
      background: var(--ag-danger);
      color: var(--ag-danger-fg);
    }
    :host([variant="danger"]) button:hover {
      background: var(--ag-danger-dark);
    }

    /* Monochrome variant - adapts to light/dark themes */
    :host([variant="monochrome"]) button {
      background: var(--ag-background-primary-inverted);
      color: var(--ag-text-primary-inverted);
    }
    :host([variant="monochrome"]) button:hover {
      background: var(--ag-background-secondary-inverted);
    }

    /* Size variants */
    :host([size="x-sm"]) button {
      height: var(--ag-space-8);
      min-height: var(--ag-space-8);
      font-size: calc(var(--ag-font-size-base) - 0.375rem);
      padding-inline: var(--ag-space-2);
      padding-block: 0;
    }

    :host([size="sm"]) button {
      height: var(--ag-space-9);
      min-height: var(--ag-space-9);
      font-size: var(--ag-font-size-xs);
      padding-inline: var(--ag-space-3);
      padding-block: 0;
    }

    /* Default size (md) - applies when no size attribute or size="md" */
    button,
    :host([size="md"]) button {
      height: var(--ag-space-10);
      min-height: var(--ag-space-10);
      font-size: var(--ag-font-size-sm);
      padding-inline: var(--ag-space-4);
      padding-block: 0;
    }

    :host([size="lg"]) button {
      height: var(--ag-space-12);
      min-height: var(--ag-space-12);
      font-size: var(--ag-font-size-base);
      padding-inline: var(--ag-space-5);
      padding-block: 0;
    }

    :host([size="xl"]) button {
      height: var(--ag-space-14);
      min-height: var(--ag-space-14);
      font-size: var(--ag-font-size-md);
      padding-inline: var(--ag-space-6);
      padding-block: 0;
    }

    /* Shape variants */
    :host([shape="capsule"]) button {
      border-radius: var(--ag-radius-full);
      padding-inline-start: var(--ag-space-5);
      padding-inline-end: var(--ag-space-5);
    }

    :host([shape="rounded"]) button {
      border-radius: var(--ag-radius-md);
    }

    /* Circle and Square shapes are only intended for single character or icon */
    :host([shape="circle"]) button {
      border-radius: 50%;
      width: var(--ag-space-10);
      height: var(--ag-space-10);
      padding: 0;
      min-height: unset;
    }

    :host([shape="square"]) button {
      border-radius: 0;
      width: var(--ag-space-10);
      height: var(--ag-space-10);
      padding: 0;
      min-height: unset;
    }

    :host([shape="rounded-square"]) button {
      border-radius: var(--ag-radius-md);
      width: var(--ag-space-10);
      height: var(--ag-space-10);
      padding: 0;
      min-height: unset;
    }
    /* Ghost and Link - minimal/invisible button styles */
    :host([ghost]) button,
    :host([link]) button {
      background: transparent;
      border-color: transparent;
      box-shadow: none;
    }

    /* Ghost-specific - minimal padding, respects variant colors */
    :host([ghost]) button {
      padding-inline-start: var(--ag-space-2);
      padding-inline-end: var(--ag-space-2);
    }

    :host([ghost][variant="primary"]) button {
      color: var(--ag-primary);
    }

    :host([ghost][variant="success"]) button {
      color: var(--ag-success);
    }

    :host([ghost][variant="warning"]) button {
      color: var(--ag-warning);
    }

    :host([ghost][variant="danger"]) button {
      color: var(--ag-danger);
    }


    :host([link][variant="danger"]) button:hover,
    :host([link][variant="warning"]) button:hover,
    :host([link][variant="success"]) button:hover,
    :host([link][variant="primary"]) button:hover {
      background: transparent;
    }

    /* Only for ghosted buttons with text that of:
          - "red" danger
          - "yellow" warning
          - "green" success
          - "blue" primary
      do we use an almost white nuetral 100 on hover.
      The default and secondary are not changed here!
    */
    :host([ghost][variant="danger"]) button:hover,
    :host([ghost][variant="warning"]) button:hover,
    :host([ghost][variant="success"]) button:hover,
    :host([ghost][variant="primary"]) button:hover {
      background: var(--ag-neutral-100);
    }

    /* Link-specific - inline style with smooth underline transition */
    :host([link]) button {
      color: var(--ag-primary-text);
      text-decoration: none;
      border-bottom: 1px solid transparent;
      padding: 0;
      min-height: unset;
    }

    :host([link]) button:hover {
      border-bottom-color: var(--ag-primary);
    }

    /* Grouped buttons - for use in button groups */
    :host([grouped]) button {
      border-radius: var(--ag-radius-md);
    }

    :host([grouped]:not(:last-child)) button {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
      margin-inline-end: -1px;
    }

    :host([grouped]:not(:first-child)) button {
      border-start-start-radius: 0;
      border-end-start-radius: 0;
    }

    /* Bordered variant - outline style */
    :host([bordered]) button {
      background: transparent;
      border-color: var(--ag-neutral-500);
    }

    :host([bordered][variant="primary"]) button {
      color: var(--ag-primary-text);
      border-color: var(--ag-primary-text);
    }

    /* Bordered Buttons on Hover have a filled background with variant-specific
      foreground text.  The Default Bordered is an exception to this rule. */
    :host([bordered][variant="primary"]) button:hover {
      background: var(--ag-primary);
      color: var(--ag-primary-fg);
    }

    :host([bordered][variant="secondary"]) button,
    :host([bordered][variant="secondary"]) button:hover {
      color: var(--ag-text-secondary);
      border-color: var(--ag-text-secondary);
    }

    :host([bordered][variant="success"]) button {
      color: var(--ag-success-text);
      border-color: var(--ag-success-text);
    }

    :host([bordered][variant="success"]) button:hover {
      color: var(--ag-success-fg);
      background: var(--ag-success);
    }

    :host([bordered][variant="warning"]) button {
      color: var(--ag-warning-text);
      border-color: var(--ag-warning-text);
    }

    :host([bordered][variant="warning"]) button:hover {
      background: var(--ag-warning);
      color: var(--ag-warning-fg);
    }

    :host([bordered][variant="danger"]) button {
      color: var(--ag-danger-text);
      border-color: var(--ag-danger-text);
    }

    :host([bordered][variant="danger"]) button:hover {
      background: var(--ag-danger);
      color: var(--ag-danger-fg);
    }

    :host([bordered][variant="monochrome"]) button {
      color: var(--ag-text-primary);
      border-color: var(--ag-text-primary);
    }

    :host([bordered][variant="monochrome"]) button:hover {
      background: var(--ag-background-primary-inverted);
      color: var(--ag-text-primary-inverted);
    }
    :host([ghost][variant="monochrome"]) button {
      color: var(--ag-text-primary);
    }

    :host([ghost][variant="monochrome"]) button:hover {
      background: var(--ag-background-secondary);
    }

    /* Disabled states - per-variant to maintain tonal identity */

    /* Filled buttons - use lighter background tokens */
    :host([variant="primary"]) button:disabled {
      background: var(--ag-primary-background);
      color: var(--ag-primary-text);
    }

    :host([variant="success"]) button:disabled {
      background: var(--ag-success-background);
      color: var(--ag-success-text);
    }

    :host([variant="warning"]) button:disabled {
      background: var(--ag-warning-background);
      color: var(--ag-warning-text);
    }

    :host([variant="danger"]) button:disabled {
      background: var(--ag-danger-background);
      color: var(--ag-danger-text);
    }

    :host([variant="secondary"]) button:disabled,
    button:disabled {
      background: var(--ag-background-disabled);
      color: var(--ag-text-disabled);
    }

    :host([variant="monochrome"]) button:disabled {
      background: var(--ag-monochrome-background);
      color: var(--ag-monochrome-text);
    }

    /* Bordered buttons - soften border while keeping accessible text contrast */
    :host([bordered]) button:disabled {
      background: transparent;
      border-color: var(--ag-border-subtle);
      color: var(--ag-text-disabled);
    }

    :host([bordered][variant="primary"]) button:disabled {
      background: transparent;
      border-color: var(--ag-primary-border);
      color: var(--ag-primary-text);
    }

    :host([bordered][variant="secondary"]) button:disabled {
      background: transparent;
      border-color: var(--ag-border-subtle);
      color: var(--ag-text-disabled);
    }

    :host([bordered][variant="success"]) button:disabled {
      background: transparent;
      border-color: var(--ag-border-subtle);
      color: var(--ag-success-text);
    }

    :host([bordered][variant="warning"]) button:disabled {
      background: transparent;
      border-color: var(--ag-border-subtle);
      color: var(--ag-warning-text);
    }

    :host([bordered][variant="danger"]) button:disabled {
      background: transparent;
      border-color: var(--ag-border-subtle);
      color: var(--ag-danger-text);
    }

    :host([bordered][variant="monochrome"]) button:disabled {
      background: transparent;
      border-color: var(--ag-border-subtle);
      color: var(--ag-monochrome-text);
    }

    /* Ghost and link buttons - dim with opacity */
    :host([ghost]) button:disabled,
    :host([link]) button:disabled {
      opacity: 60%;
      background: transparent;
    }

    /* All disabled buttons get not-allowed cursor */
    button:disabled {
      cursor: not-allowed;
    }

    button:focus-visible,
    button:focus:not(:hover) {
      /* Softer focus ring using alpha channel */
      outline: var(--ag-focus-width) solid rgba(var(--ag-focus), 0.5);
      outline-offset: var(--ag-focus-offset);
      transition: outline var(--ag-motion-medium) ease;
    }
  `;let l=F;u([g({type:String,reflect:!0})],l.prototype,"variant");u([g({type:String,reflect:!0})],l.prototype,"size");u([g({type:String,reflect:!0})],l.prototype,"shape");u([g({type:Boolean,reflect:!0})],l.prototype,"bordered");u([g({type:Boolean,reflect:!0})],l.prototype,"ghost");u([g({type:Boolean,reflect:!0})],l.prototype,"link");u([g({type:Boolean,reflect:!0})],l.prototype,"grouped");u([g({type:Boolean,reflect:!0,attribute:"full-width"})],l.prototype,"fullWidth");u([g({type:String})],l.prototype,"type");u([g({type:Boolean})],l.prototype,"disabled");u([g({type:Boolean})],l.prototype,"loading");u([g({type:Boolean})],l.prototype,"toggle");u([g({type:Boolean})],l.prototype,"pressed");u([g({type:String,reflect:!0,attribute:"aria-label"})],l.prototype,"ariaLabel");u([g({attribute:!1})],l.prototype,"onClick");u([g({attribute:!1})],l.prototype,"onFocus");u([g({attribute:!1})],l.prototype,"onBlur");u([g({attribute:!1})],l.prototype,"onToggle");customElements.get("ag-button")||customElements.define("ag-button",l);export{I as X,l as t};
