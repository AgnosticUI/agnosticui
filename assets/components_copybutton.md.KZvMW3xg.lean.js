import{A as v}from"./chunks/AlphaWarning.CGLV1OT6.js";import{i as D,z as o,a as A,b as y,A as x}from"./chunks/property-DWxJJOKy.CE5BF6tB.js";import{n as m}from"./chunks/state-BoEG-B2e.CvE6gQ8K.js";import"./chunks/IconButton.C0OEOG-L.js";import{d as q,o as F,c as r,r as c,e as u,K as w,p as f,_ as V,C as I,j as a,E as n,w as g,aj as z,ak as _,a as b,k as C,ag as P}from"./chunks/framework.Bi7GqjPr.js";import{C as L}from"./chunks/check.CxYgGltu.js";import{c as S}from"./chunks/createLucideIcon.C_el06Ah.js";import{i as R,x as j,F as M}from"./chunks/lit-element.CDSrJs6x.js";import"./chunks/IconButton.Dg2dna-c.js";import"./chunks/Button.-aiLhT2S.js";import"./chunks/sdk.m.BVbBkLib.js";import"./chunks/Icon.CkXn3lZO.js";import"./chunks/zap.B7Ur8l63.js";/**
 * @license lucide-vue-next v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=S("clipboard",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}]]);var T=Object.defineProperty,p=(l,s,i,k)=>{for(var h=void 0,d=l.length-1,t;d>=0;d--)(t=l[d])&&(h=t(s,i,h)||h);return h&&T(s,i,h),h};const B=class extends A{constructor(){super(),this._isCopied=!1,this._hasError=!1,this._announcement="",this.text="",this.label="Copy to clipboard",this.successLabel="Copied!",this.errorLabel="Copy failed",this.timeout=1e3,this.size="md",this.variant="ghost"}disconnectedCallback(){super.disconnectedCallback(),this._timeoutId&&clearTimeout(this._timeoutId)}firstUpdated(){this._validateSlots()}_validateSlots(){const s=this.querySelector('[slot="icon-copy"]'),i=this.querySelector('[slot="icon-copied"]'),k=!!s;if(k!==!!i)throw new Error(`AgCopyButton: Both "icon-copy" and "icon-copied" slots must be provided together. Currently provided: ${k?"icon-copy":"icon-copied"} only.`)}async _copyWithFallback(s){if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(s);return}const i=document.createElement("textarea");i.value=s,i.style.position="fixed",i.style.left="-999999px",i.style.top="-999999px",document.body.appendChild(i),i.focus(),i.select();try{if(!document.execCommand("copy"))throw new Error("execCommand copy failed")}finally{document.body.removeChild(i)}}_handleCopy(){const s=this.text;s&&(this._timeoutId&&clearTimeout(this._timeoutId),this._hasError=!1,this._copyWithFallback(s).then(()=>{this._isCopied=!0,this._announcement=this.successLabel,this.dispatchEvent(new CustomEvent("copy",{detail:{text:s},bubbles:!0,composed:!0})),this._timeoutId=window.setTimeout(()=>{this._isCopied=!1,this._announcement=""},this.timeout)}).catch(i=>{this._hasError=!0,this._announcement=this.errorLabel,this.dispatchEvent(new CustomEvent("copy-error",{detail:{error:i},bubbles:!0,composed:!0})),this._timeoutId=window.setTimeout(()=>{this._hasError=!1,this._announcement=""},this.timeout)}))}_renderIcon(){return y`
      <span class="ag-icon-stack" part="icon-stack">
        <slot name="icon-error" part="icon icon-error" class="ag-icon-slot ${this._hasError?"visible":""}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
            <path d="M0 0h24v24H0z" fill="none"/>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
        </slot>

        <slot name="icon-copied" part="icon icon-copied" class="ag-icon-slot ${this._isCopied&&!this._hasError?"visible":""}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
            <path d="M0 0h24v24H0z" fill="none"/>
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        </slot>

        <slot name="icon-copy" part="icon icon-copy" class="ag-icon-slot ${!this._isCopied&&!this._hasError?"visible":""}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
            <path d="M0 0h24v24H0z" fill="none"/>
            <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
          </svg>
        </slot>
      </span>
    `}render(){const s=this._hasError?this.errorLabel:this._isCopied?this.successLabel:this.label;return y`
      <ag-icon-button
        part="button"
        .size="${this.size}"
        .variant="${this.variant}"
        .label="${s}"
        @click="${this._handleCopy}"
      >
        ${this._renderIcon()}
      </ag-icon-button>
      
      ${this._announcement?y`<span class="sr-only" role="status" aria-live="polite" aria-atomic="true">
            ${this._announcement}
          </span>`:x}
    `}};B.styles=D`
    :host {
      display: inline-block;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border-width: 0;
    }

    /* Stacked icon slots for smooth cross-fade between states */
    .ag-icon-stack {
      position: relative;
      /* Make this a block-level box so the parent IconButton's flex centering
         can reliably center the stacked slots. Inline alignment can interfere
         with flex layout in some browsers, causing the "pushed down" effect. */
      display: block;
      width: 1em;
      height: 1em;
    }

    /* Each slot occupies the full stack and is centered */
    .ag-icon-slot {
      position: absolute;
      inset: 0;
      /* Use grid centering to avoid baseline/line-height shifts during transitions */
      display: grid;
      place-items: center;
      opacity: 0;
      visibility: hidden;
      transition:
        opacity var(--ag-motion-fast, 150ms) ease-in-out,
        visibility var(--ag-motion-fast, 150ms) ease-in-out;
      will-change: opacity;
      pointer-events: none;
    }

    .ag-icon-slot.visible {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }

    /* Ensure slotted SVGs and fallback svgs size consistently to the IconButton's em-based icon box
       Use 1em so icons scale with the IconButton font-size and avoid layout shifts during cross-fade */
    .ag-icon-slot::slotted(svg),
    .ag-icon-slot svg {
      width: 1em;
      height: 1em;
      max-inline-size: 100%;
      max-block-size: 100%;
      display: block;
    }
  `;let e=B;p([o({type:String})],e.prototype,"text");p([o({type:String})],e.prototype,"label");p([o({type:String,attribute:"success-label"})],e.prototype,"successLabel");p([o({type:String,attribute:"error-label"})],e.prototype,"errorLabel");p([o({type:Number})],e.prototype,"timeout");p([o({type:String})],e.prototype,"size");p([o({type:String})],e.prototype,"variant");p([m()],e.prototype,"_isCopied");p([m()],e.prototype,"_hasError");p([m()],e.prototype,"_announcement");customElements.get("ag-copy-button")||customElements.define("ag-copy-button",e);const H=["text","label","success-label","error-label","timeout","size","variant"],U={key:0,slot:"icon-copy"},N={key:1,slot:"icon-copied"},W={key:2,slot:"icon-error"},G=q({__name:"VueCopyButton",props:{text:{default:""},label:{default:"Copy to clipboard"},successLabel:{default:"Copied!"},errorLabel:{default:"Copy failed"},timeout:{default:1e3},size:{default:"md"},variant:{default:"ghost"}},emits:["copy","copy-error"],setup(l){const s=f(null);return(i,k)=>(F(),r("ag-copy-button",w({ref_key:"agComponent",ref:s,text:l.text,label:l.label,"success-label":l.successLabel,"error-label":l.errorLabel,timeout:l.timeout,size:l.size,variant:l.variant},i.$attrs,{onCopy:k[0]||(k[0]=h=>i.$emit("copy",h)),onCopyError:k[1]||(k[1]=h=>i.$emit("copy-error",h))}),[i.$slots["icon-copy"]?(F(),r("span",U,[c(i.$slots,"icon-copy")])):u("",!0),i.$slots["icon-copied"]?(F(),r("span",N,[c(i.$slots,"icon-copied")])):u("",!0),i.$slots["icon-error"]?(F(),r("span",W,[c(i.$slots,"icon-error")])):u("",!0)],16,H))}}),O={name:"CopyButtonExamples",components:{VueCopyButton:G,Clipboard:$,Check:L},data(){return{inputValue:"https://agnosticui.com/components/copybutton"}}},K={class:"stacked-mobile mbe4"},Z={class:"stacked-mobile mbe4"},Y={class:"stacked-mobile mbe4"},J={class:"stacked-mobile mbe4"},Q={class:"code-example mbe4"},X={class:"stacked-mobile mbe4"},ss={style:{display:"flex",gap:"12px","align-items":"center",flex:"1"}};function is(l,s,i,k,h,d){const t=I("VueCopyButton");return F(),r("section",null,[s[4]||(s[4]=a("div",{class:"mbe4"},[a("h2",null,"Basic Copy Button")],-1)),a("div",K,[n(t,{text:"https://agnosticui.com",label:"Copy URL"})]),s[5]||(s[5]=a("div",{class:"mbe4"},[a("h2",null,"Projected Icons")],-1)),a("div",Z,[n(t,{text:"Projected Icons Example",label:"Projected Icons"},{"icon-copy":g(()=>[...s[1]||(s[1]=[a("svg",{width:"100%",height:"100%",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg"},[a("path",{d:"M7.5 3H14.6C16.8402 3 17.9603 3 18.816 3.43597C19.5686 3.81947 20.1805 4.43139 20.564 5.18404C21 6.03969 21 7.15979 21 9.4V16.5M6.2 21H14.3C15.4201 21 15.9802 21 16.408 20.782C16.7843 20.5903 17.0903 20.2843 17.282 19.908C17.5 19.4802 17.5 18.9201 17.5 17.8V9.7C17.5 8.57989 17.5 8.01984 17.282 7.59202C17.0903 7.21569 16.7843 6.90973 16.408 6.71799C15.9802 6.5 15.4201 6.5 14.3 6.5H6.2C5.0799 6.5 4.51984 6.5 4.09202 6.71799C3.71569 6.90973 3.40973 7.21569 3.21799 7.59202C3 8.01984 3 8.57989 3 9.7V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.0799 21 6.2 21Z",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])]),"icon-copied":g(()=>[...s[2]||(s[2]=[a("svg",{width:"100%",height:"100%",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg"},[a("path",{d:"M20 6L9 17L4 12",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])]),_:1})]),s[6]||(s[6]=a("div",{class:"mbe4"},[a("h2",null,"Sizes & Variants")],-1)),a("div",Y,[n(t,{text:"Copy this",size:"xs"}),n(t,{text:"Copy this",size:"sm"}),n(t,{text:"Copy this",size:"md"}),n(t,{text:"Copy this",size:"lg"}),n(t,{text:"Copy this",size:"xl"})]),a("div",J,[n(t,{text:"Copy primary",variant:"primary"}),n(t,{text:"Copy success",variant:"success"}),n(t,{text:"Copy warning",variant:"warning"}),n(t,{text:"Copy danger",variant:"danger"}),n(t,{text:"Copy ghost",variant:"ghost"})]),s[7]||(s[7]=a("div",{class:"mbe4"},[a("h2",null,"Inline Code Example")],-1)),a("div",Q,[s[3]||(s[3]=a("pre",null,[a("code",null,"npm install agnosticui-core")],-1)),n(t,{class:"code-copy",text:"npm install agnosticui-core",label:"Copy install command",size:"sm",variant:"ghost"})]),s[8]||(s[8]=a("div",{class:"mbe4"},[a("h2",null,"Copy From Input"),a("p",{class:"mbe2",style:{color:"var(--ag-text-secondary)","font-size":"0.875rem"}},"Copy the value from the input using reactive binding.")],-1)),a("div",X,[a("div",ss,[z(a("input",{"onUpdate:modelValue":s[0]||(s[0]=E=>h.inputValue=E),"aria-label":"Copy input",style:{padding:"8px",flex:"1","border-radius":"6px",border:"1px solid var(--ag-border)"}},null,512),[[_,h.inputValue]]),n(t,{text:h.inputValue,label:"Copy input"},null,8,["text"])])])])}const as=V(O,[["render",is],["__scopeId","data-v-d16a3eaf"]]);class ts extends R{createRenderRoot(){return this}constructor(){super(),this.inputValue="https://agnosticui.com/components/copybutton"}handleInputChange(s){this.inputValue=s.target.value,this.requestUpdate()}render(){return j`
      <section>
        <!-- Basic Copy Button -->
        <div class="mbe4">
          <h2>Basic Copy Button</h2>
        </div>

        <div class="stacked-mobile mbe4">
          <ag-copy-button
            text="https://agnosticui.com"
            label="Copy URL"
          ></ag-copy-button>
        </div>

        <!-- Projected Icons -->
        <div class="mbe4">
          <h2>Projected Icons</h2>
        </div>

        <div class="stacked-mobile mbe4">
          <ag-copy-button
            text="Projected Icons Example"
            label="Projected Icons"
          >
            <svg
              slot="icon-copy"
              width="100%"
              height="100%"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 3H14.6C16.8402 3 17.9603 3 18.816 3.43597C19.5686 3.81947 20.1805 4.43139 20.564 5.18404C21 6.03969 21 7.15979 21 9.4V16.5M6.2 21H14.3C15.4201 21 15.9802 21 16.408 20.782C16.7843 20.5903 17.0903 20.2843 17.282 19.908C17.5 19.4802 17.5 18.9201 17.5 17.8V9.7C17.5 8.57989 17.5 8.01984 17.282 7.59202C17.0903 7.21569 16.7843 6.90973 16.408 6.71799C15.9802 6.5 15.4201 6.5 14.3 6.5H6.2C5.0799 6.5 4.51984 6.5 4.09202 6.71799C3.71569 6.90973 3.40973 7.21569 3.21799 7.59202C3 8.01984 3 8.57989 3 9.7V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.0799 21 6.2 21Z"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg
              slot="icon-copied"
              width="100%"
              height="100%"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 6L9 17L4 12"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </ag-copy-button>
        </div>

        <!-- Sizes & Variants -->
        <div class="mbe4">
          <h2>Sizes & Variants</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-copy-button text="Copy this" size="xs"></ag-copy-button>
          <ag-copy-button text="Copy this" size="sm"></ag-copy-button>
          <ag-copy-button text="Copy this" size="md"></ag-copy-button>
          <ag-copy-button text="Copy this" size="lg"></ag-copy-button>
          <ag-copy-button text="Copy this" size="xl"></ag-copy-button>
        </div>

        <div class="stacked-mobile mbe4">
          <ag-copy-button text="Copy primary" variant="primary"></ag-copy-button>
          <ag-copy-button text="Copy success" variant="success"></ag-copy-button>
          <ag-copy-button text="Copy warning" variant="warning"></ag-copy-button>
          <ag-copy-button text="Copy danger" variant="danger"></ag-copy-button>
          <ag-copy-button text="Copy ghost" variant="ghost"></ag-copy-button>
        </div>

        <!-- Inline Code Example -->
        <div class="mbe4">
          <h2>Inline Code Example</h2>
        </div>
        <div class="code-example mbe4">
          <pre><code>npm install agnosticui-core</code></pre>
          <ag-copy-button
            class="code-copy"
            text="npm install agnosticui-core"
            label="Copy install command"
            size="sm"
            variant="ghost"
          ></ag-copy-button>
        </div>

        <!-- Copy From Input -->
        <div class="mbe4">
          <h2>Copy From Input</h2>
          <p class="mbe2" style="color: var(--ag-text-secondary); font-size: 0.875rem;">
            Copy the value from the input using reactive binding.
          </p>
        </div>
        <div class="stacked-mobile mbe4">
          <div style="display:flex;gap:12px;align-items:center;flex:1;">
            <input
              .value=${this.inputValue}
              @input=${this.handleInputChange}
              aria-label="Copy input"
              style="padding:8px;flex:1;border-radius:6px;border:1px solid var(--ag-border)"
            />
            <ag-copy-button
              text=${this.inputValue}
              label="Copy input"
            ></ag-copy-button>
          </div>
        </div>
      </section>
    `}}customElements.define("copybutton-lit-examples",ts);const ns=`\`\`\`vue
<template>
  <section>
    <div class="mbe4">
      <h2>Basic Copy Button</h2>
    </div>

    <div class="stacked-mobile mbe4">
      <VueCopyButton
        text="https://agnosticui.com"
        label="Copy URL"
      />
    </div>

    <div class="mbe4">
      <h2>Projected Icons</h2>
    </div>

    <div class="stacked-mobile mbe4">
      <VueCopyButton
        text="Projected Icons Example"
        label="Projected Icons"
      >
        <template #icon-copy>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.5 3H14.6C16.8402 3 17.9603 3 18.816 3.43597C19.5686 3.81947 20.1805 4.43139 20.564 5.18404C21 6.03969 21 7.15979 21 9.4V16.5M6.2 21H14.3C15.4201 21 15.9802 21 16.408 20.782C16.7843 20.5903 17.0903 20.2843 17.282 19.908C17.5 19.4802 17.5 18.9201 17.5 17.8V9.7C17.5 8.57989 17.5 8.01984 17.282 7.59202C17.0903 7.21569 16.7843 6.90973 16.408 6.71799C15.9802 6.5 15.4201 6.5 14.3 6.5H6.2C5.0799 6.5 4.51984 6.5 4.09202 6.71799C3.71569 6.90973 3.40973 7.21569 3.21799 7.59202C3 8.01984 3 8.57989 3 9.7V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.0799 21 6.2 21Z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </template>
        <template #icon-copied>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 6L9 17L4 12"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </template>
      </VueCopyButton>
    </div>

    <div class="mbe4">
      <h2>Sizes & Variants</h2>
    </div>
    <div class="stacked-mobile mbe4">
      <VueCopyButton
        text="Copy this"
        size="xs"
      />
      <VueCopyButton
        text="Copy this"
        size="sm"
      />
      <VueCopyButton
        text="Copy this"
        size="md"
      />
      <VueCopyButton
        text="Copy this"
        size="lg"
      />
      <VueCopyButton
        text="Copy this"
        size="xl"
      />
    </div>

    <div class="stacked-mobile mbe4">
      <VueCopyButton
        text="Copy primary"
        variant="primary"
      />
      <VueCopyButton
        text="Copy success"
        variant="success"
      />
      <VueCopyButton
        text="Copy warning"
        variant="warning"
      />
      <VueCopyButton
        text="Copy danger"
        variant="danger"
      />
      <VueCopyButton
        text="Copy ghost"
        variant="ghost"
      />
    </div>

    <div class="mbe4">
      <h2>Inline Code Example</h2>
    </div>
    <div class="code-example mbe4">
      <pre><code>npm install agnosticui-core</code></pre>
      <VueCopyButton
        class="code-copy"
        text="npm install agnosticui-core"
        label="Copy install command"
        size="sm"
        variant="ghost"
      ></VueCopyButton>
    </div>

    <div class="mbe4">
      <h2>Copy From Input</h2>
      <p
        class="mbe2"
        style="color: var(--ag-text-secondary); font-size: 0.875rem;"
      >Copy the value from the input using reactive binding.</p>
    </div>
    <div class="stacked-mobile mbe4">
      <div style="display:flex;gap:12px;align-items:center;flex:1;">
        <input
          v-model="inputValue"
          aria-label="Copy input"
          style="padding:8px;flex:1;border-radius:6px;border:1px solid var(--ag-border)"
        />
        <VueCopyButton
          :text="inputValue"
          label="Copy input"
        />
      </div>
    </div>

  </section>
</template>

<script>
import { VueCopyButton } from "agnosticui-core/copy-button/vue";
import { Clipboard, Check } from "lucide-vue-next";

export default {
  name: "CopyButtonExamples",
  components: {
    VueCopyButton,
    Clipboard,
    Check,
  },
  data() {
    return {
      inputValue: "https://agnosticui.com/components/copybutton",
    };
  },
};
<\/script>

<style scoped>
.stacked-mobile {
  align-items: center;
}

.code-example {
  position: relative;
  background: var(--ag-background-secondary);
  padding: var(--ag-space-4);
  border-radius: var(--ag-radius-md);
}

.code-copy {
  position: absolute;
  top: var(--ag-space-2);
  right: var(--ag-space-2);
}
</style>
`,ls=`import { LitElement, html } from 'lit';
import 'agnosticui-core/copy-button';

export class CopyButtonLitExamples extends LitElement {
  // Render in light DOM to access global utility classes
  createRenderRoot() {
    return this;
  }

  constructor() {
    super();
    this.inputValue = 'https://agnosticui.com/components/copybutton';
  }

  handleInputChange(e) {
    this.inputValue = e.target.value;
    this.requestUpdate();
  }

  render() {
    return html\`
      <section>
        <!-- Basic Copy Button -->
        <div class="mbe4">
          <h2>Basic Copy Button</h2>
        </div>

        <div class="stacked-mobile mbe4">
          <ag-copy-button
            text="https://agnosticui.com"
            label="Copy URL"
          ></ag-copy-button>
        </div>

        <!-- Projected Icons -->
        <div class="mbe4">
          <h2>Projected Icons</h2>
        </div>

        <div class="stacked-mobile mbe4">
          <ag-copy-button
            text="Projected Icons Example"
            label="Projected Icons"
          >
            <svg
              slot="icon-copy"
              width="100%"
              height="100%"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 3H14.6C16.8402 3 17.9603 3 18.816 3.43597C19.5686 3.81947 20.1805 4.43139 20.564 5.18404C21 6.03969 21 7.15979 21 9.4V16.5M6.2 21H14.3C15.4201 21 15.9802 21 16.408 20.782C16.7843 20.5903 17.0903 20.2843 17.282 19.908C17.5 19.4802 17.5 18.9201 17.5 17.8V9.7C17.5 8.57989 17.5 8.01984 17.282 7.59202C17.0903 7.21569 16.7843 6.90973 16.408 6.71799C15.9802 6.5 15.4201 6.5 14.3 6.5H6.2C5.0799 6.5 4.51984 6.5 4.09202 6.71799C3.71569 6.90973 3.40973 7.21569 3.21799 7.59202C3 8.01984 3 8.57989 3 9.7V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.0799 21 6.2 21Z"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg
              slot="icon-copied"
              width="100%"
              height="100%"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 6L9 17L4 12"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </ag-copy-button>
        </div>

        <!-- Sizes & Variants -->
        <div class="mbe4">
          <h2>Sizes & Variants</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-copy-button text="Copy this" size="xs"></ag-copy-button>
          <ag-copy-button text="Copy this" size="sm"></ag-copy-button>
          <ag-copy-button text="Copy this" size="md"></ag-copy-button>
          <ag-copy-button text="Copy this" size="lg"></ag-copy-button>
          <ag-copy-button text="Copy this" size="xl"></ag-copy-button>
        </div>

        <div class="stacked-mobile mbe4">
          <ag-copy-button text="Copy primary" variant="primary"></ag-copy-button>
          <ag-copy-button text="Copy success" variant="success"></ag-copy-button>
          <ag-copy-button text="Copy warning" variant="warning"></ag-copy-button>
          <ag-copy-button text="Copy danger" variant="danger"></ag-copy-button>
          <ag-copy-button text="Copy ghost" variant="ghost"></ag-copy-button>
        </div>

        <!-- Inline Code Example -->
        <div class="mbe4">
          <h2>Inline Code Example</h2>
        </div>
        <div class="code-example mbe4">
          <pre><code>npm install agnosticui-core</code></pre>
          <ag-copy-button
            class="code-copy"
            text="npm install agnosticui-core"
            label="Copy install command"
            size="sm"
            variant="ghost"
          ></ag-copy-button>
        </div>

        <!-- Copy From Input -->
        <div class="mbe4">
          <h2>Copy From Input</h2>
          <p class="mbe2" style="color: var(--ag-text-secondary); font-size: 0.875rem;">
            Copy the value from the input using reactive binding.
          </p>
        </div>
        <div class="stacked-mobile mbe4">
          <div style="display:flex;gap:12px;align-items:center;flex:1;">
            <input
              .value=\${this.inputValue}
              @input=\${this.handleInputChange}
              aria-label="Copy input"
              style="padding:8px;flex:1;border-radius:6px;border:1px solid var(--ag-border)"
            />
            <ag-copy-button
              text=\${this.inputValue}
              label="Copy input"
            ></ag-copy-button>
          </div>
        </div>
      </section>
    \`;
  }
}

// Register the custom element
customElements.define('copybutton-lit-examples', CopyButtonLitExamples);
`,hs=`import { useState } from "react";
import { ReactCopyButton } from "agnosticui-core/copy-button/react";

export default function CopyButtonReactExamples() {
  const [inputValue, setInputValue] = useState("https://agnosticui.com/components/copybutton");

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <section>
      {/* Basic Copy Button */}
      <div className="mbe4">
        <h2>Basic Copy Button</h2>
      </div>

      <div className="stacked-mobile mbe4">
        <ReactCopyButton
          text="https://agnosticui.com"
          label="Copy URL"
        />
      </div>

      {/* Projected Icons */}
      <div className="mbe4">
        <h2>Projected Icons</h2>
      </div>

      <div className="stacked-mobile mbe4">
        <ReactCopyButton
          text="Projected Icons Example"
          label="Projected Icons"
          iconCopy={
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 3H14.6C16.8402 3 17.9603 3 18.816 3.43597C19.5686 3.81947 20.1805 4.43139 20.564 5.18404C21 6.03969 21 7.15979 21 9.4V16.5M6.2 21H14.3C15.4201 21 15.9802 21 16.408 20.782C16.7843 20.5903 17.0903 20.2843 17.282 19.908C17.5 19.4802 17.5 18.9201 17.5 17.8V9.7C17.5 8.57989 17.5 8.01984 17.282 7.59202C17.0903 7.21569 16.7843 6.90973 16.408 6.71799C15.9802 6.5 15.4201 6.5 14.3 6.5H6.2C5.0799 6.5 4.51984 6.5 4.09202 6.71799C3.71569 6.90973 3.40973 7.21569 3.21799 7.59202C3 8.01984 3 8.57989 3 9.7V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.0799 21 6.2 21Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          iconCopied={
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 6L9 17L4 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />
      </div>

      {/* Sizes & Variants */}
      <div className="mbe4">
        <h2>Sizes & Variants</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactCopyButton text="Copy this" size="xs" />
        <ReactCopyButton text="Copy this" size="sm" />
        <ReactCopyButton text="Copy this" size="md" />
        <ReactCopyButton text="Copy this" size="lg" />
        <ReactCopyButton text="Copy this" size="xl" />
      </div>

      <div className="stacked-mobile mbe4">
        <ReactCopyButton text="Copy primary" variant="primary" />
        <ReactCopyButton text="Copy success" variant="success" />
        <ReactCopyButton text="Copy warning" variant="warning" />
        <ReactCopyButton text="Copy danger" variant="danger" />
        <ReactCopyButton text="Copy ghost" variant="ghost" />
      </div>

      {/* Inline Code Example */}
      <div className="mbe4">
        <h2>Inline Code Example</h2>
      </div>
      <div className="code-example mbe4">
        <pre><code>npm install agnosticui-core</code></pre>
        <ReactCopyButton
          className="code-copy"
          text="npm install agnosticui-core"
          label="Copy install command"
          size="sm"
          variant="ghost"
        />
      </div>

      {/* Copy From Input */}
      <div className="mbe4">
        <h2>Copy From Input</h2>
        <p className="mbe2" style={{ color: "var(--ag-text-secondary)", fontSize: "0.875rem" }}>
          Copy the value from the input using reactive binding.
        </p>
      </div>
      <div className="stacked-mobile mbe4">
        <div style={{ display: "flex", gap: "12px", alignItems: "center", flex: 1 }}>
          <input
            value={inputValue}
            onChange={handleInputChange}
            aria-label="Copy input"
            style={{
              padding: "8px",
              flex: 1,
              borderRadius: "6px",
              border: "1px solid var(--ag-border)"
            }}
          />
          <ReactCopyButton
            text={inputValue}
            label="Copy input"
          />
        </div>
      </div>
    </section>
  );
}
`,Es=JSON.parse('{"title":"Copy Button","description":"","frontmatter":{"head":[["link",{"rel":"canonical","href":"https://www.agnosticui.com/components/copybutton"}]]},"headers":[],"relativePath":"components/copybutton.md","filePath":"components/copybutton.md"}'),es={name:"components/copybutton.md"},vs=Object.assign(es,{setup(l){return(s,i)=>(F(),r("div",null,[i[1]||(i[1]=a("h1",{id:"copy-button",tabindex:"-1"},[b("Copy Button "),a("a",{class:"header-anchor",href:"#copy-button","aria-label":'Permalink to "Copy Button"'},"​")],-1)),n(v),i[2]||(i[2]=a("p",null,"An accessible button component that copies text to the clipboard with visual feedback. The CopyButton automatically toggles between copy and checkmark icons and provides customizable success messaging.",-1)),i[3]||(i[3]=a("h2",{id:"examples",tabindex:"-1"},[b("Examples "),a("a",{class:"header-anchor",href:"#examples","aria-label":'Permalink to "Examples"'},"​")],-1)),n(M,{component:"copy-button","vue-code":C(ns),"lit-code":C(ls),"react-code":C(hs)},{vue:g(()=>[n(as)]),lit:g(()=>[...i[0]||(i[0]=[a("copybutton-lit-examples",null,null,-1)])]),_:1},8,["vue-code","lit-code","react-code"]),i[4]||(i[4]=P("",50))]))}});export{Es as __pageData,vs as default};
