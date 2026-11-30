import{A as C}from"./chunks/AlphaWarning.CGLV1OT6.js";import{i as f,z as F,a as E,b}from"./chunks/property-DWxJJOKy.CE5BF6tB.js";import{o as D}from"./chunks/slot.CsrcmCtp.js";import{s as A}from"./chunks/plugin-vue_export-helper-CHgC5LLL.lGy7RumW.js";import{o as v,c,r as B,K as x,d as u,v as S,P as y,s as z,p as q,_ as V,C as w,j as s,E as t,w as e,a as n,k as o,ag as R}from"./chunks/framework.Bi7GqjPr.js";import{i as P,x as L,F as N}from"./chunks/lit-element.CDSrJs6x.js";import"./chunks/createLucideIcon.C_el06Ah.js";import"./chunks/state-BoEG-B2e.CvE6gQ8K.js";import"./chunks/sdk.m.BVbBkLib.js";import"./chunks/Button.-aiLhT2S.js";import"./chunks/Icon.CkXn3lZO.js";import"./chunks/zap.B7Ur8l63.js";var j=Object.defineProperty,g=(h,i,l,d)=>{for(var r=void 0,p=h.length-1,a;p>=0;p--)(a=h[p])&&(r=a(i,l,r)||r);return r&&j(i,l,r),r};const m=class extends E{constructor(){super(),this.vertical=!1,this.justify="center",this.size="default",this.variant="default",this.hasContent=!1}handleSlotChange(i){this.hasContent=D(i.target)}getClasses(){const i=["divider"];return this.vertical&&i.push("divider-vertical"),this.justify!=="center"&&!this.vertical&&i.push(`divider-justify-${this.justify}`),this.size!=="default"&&i.push(`divider-${this.size}`),this.variant!=="default"&&i.push(`divider-${this.variant}`),i.join(" ")}render(){const i=this.vertical?"vertical":"horizontal",l=this.hasContent?"divider-content divider-has-content":"divider-content";return b`
      <div
        class="${this.getClasses()}"
        part="ag-divider"
        role="separator"
        aria-orientation="${i}"
      >
        <span class="${l}" part="ag-divider-content">
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
      </div>
    `}};m.styles=f`
    :host {
      display: block;
    }

    :host([is-vertical]) {
      align-self: stretch;
    }

    .divider {
      display: flex;
      justify-content: center;
      align-items: center;
      white-space: nowrap;
      width: 100%;
    }

    .divider::before,
    .divider::after {
      content: '';
      background-color: var(--ag-border);
      height: var(--ag-border-width-2);
      flex-grow: 1;
    }

    /* Sizes - Horizontal */
    .divider-small::before,
    .divider-small::after {
      height: var(--ag-border-width-1);
    }

    .divider-large::before,
    .divider-large::after {
      height: var(--ag-border-width-3);
    }

    .divider-xlarge::before,
    .divider-xlarge::after {
      height: 4px;
    }

    /* Justify */
    .divider-justify-end::after,
    .divider-justify-start::before {
      flex-grow: 0;
      flex-basis: 3%;
    }

    /* Content */
    .divider-has-content {
      padding-inline-start: var(--ag-space-4);
      padding-inline-end: var(--ag-space-4);
    }

    /* Vertical */
    .divider-vertical {
      height: 100%;
      margin: 0 var(--ag-space-4);
      width: var(--ag-space-4);
      flex-direction: column;
    }

    .divider-vertical::before,
    .divider-vertical::after {
      width: var(--ag-border-width-2);
      height: auto;  /* Override the fixed height for vertical growth */
    }

    /* Sizes - Vertical */
    .divider-vertical.divider-small::before,
    .divider-vertical.divider-small::after {
      width: var(--ag-border-width-1);
    }

    .divider-vertical.divider-large::before,
    .divider-vertical.divider-large::after {
      width: var(--ag-border-width-3);
    }

    .divider-vertical.divider-xlarge::before,
    .divider-vertical.divider-xlarge::after {
      width: 4px;
    }

    .divider-vertical .divider-has-content {
      padding-inline-start: var(--ag-space-2);
      padding-inline-end: var(--ag-space-2);
      padding-block-start: var(--ag-space-3);
      padding-block-end: var(--ag-space-3);
      white-space: normal;
      overflow-wrap: anywhere;
      text-align: center;
      max-width: 100%;
    }

    /* Variants */
    .divider-warning::before,
    .divider-warning::after {
      background-color: var(--ag-warning);
    }

    .divider-warning .divider-content {
      color: var(--ag-text-primary);
    }

    .divider-error::before,
    .divider-error::after {
      background-color: var(--ag-danger);
    }

    .divider-error .divider-content {
      color: var(--ag-text-primary);
    }

    .divider-success::before,
    .divider-success::after {
      background-color: var(--ag-success);
    }

    .divider-success .divider-content {
      color: var(--ag-text-primary);
    }

    .divider-info::before,
    .divider-info::after {
      background-color: var(--ag-info);
    }

    .divider-info .divider-content {
      color: var(--ag-text-primary);
    }

    .divider-monochrome::before,
    .divider-monochrome::after {
      background-color: var(--ag-text-primary);
    }

    .divider-monochrome .divider-content {
      color: var(--ag-text-primary);
    }
  `;let k=m;g([F({type:Boolean,attribute:"is-vertical",reflect:!0})],k.prototype,"vertical");g([F({type:String,reflect:!0})],k.prototype,"justify");g([F({type:String,reflect:!0})],k.prototype,"size");g([F({type:String,reflect:!0})],k.prototype,"variant");g([F({type:Boolean,state:!0})],k.prototype,"hasContent");customElements.get("ag-divider")||customElements.define("ag-divider",k);const H=u({name:"VueDivider",props:{vertical:{type:Boolean,default:!1},justify:{type:String,default:"center"},size:{type:String,default:"default"},variant:{type:String,default:"default"}},setup(h){const i=q(null),l=()=>{const d=i.value;d&&(d.vertical=h.vertical,d.justify=h.justify,d.size=h.size,d.variant=h.variant)};return S(async()=>{var r;await customElements.whenDefined("ag-divider"),await y(),l(),await y();const d=i.value;if(d){const p=(r=d.shadowRoot)==null?void 0:r.querySelector("slot");p&&p.dispatchEvent(new Event("slotchange"))}}),z(()=>{i.value&&l()}),{agComponent:i}}});function T(h,i,l,d,r,p){return v(),c("ag-divider",x({ref:"agComponent"},h.$attrs),[B(h.$slots,"default")],16)}const I=A(H,[["render",T]]),$=u({name:"DividerExamples",components:{VueDivider:I}}),J={class:"mbe4"},U={class:"mbe4"},M={class:"mbe4",style:{display:"flex","min-height":"200px"}},X={class:"mbe4"},W={class:"mbe4",style:{display:"flex",gap:"1rem","min-height":"150px"}},O={class:"mbe4"},Y={class:"mbe4"},G={style:{display:"flex","min-height":"150px"}};function K(h,i,l,d,r,p){const a=w("VueDivider");return v(),c("section",null,[i[44]||(i[44]=s("div",{class:"mbe4"},[s("h2",null,"Horizontal Dividers")],-1)),s("div",J,[i[0]||(i[0]=s("p",null,"Content above the divider",-1)),t(a),i[1]||(i[1]=s("p",null,"Content below the divider",-1))]),i[45]||(i[45]=s("div",{class:"mbe4"},[s("h2",null,"Horizontal with Content")],-1)),s("div",U,[t(a,null,{default:e(()=>[...i[2]||(i[2]=[n("Centered (default)",-1)])]),_:1}),i[5]||(i[5]=s("div",{class:"mbe2"},null,-1)),t(a,{justify:"start"},{default:e(()=>[...i[3]||(i[3]=[n("Justify Start",-1)])]),_:1}),i[6]||(i[6]=s("div",{class:"mbe2"},null,-1)),t(a,{justify:"end"},{default:e(()=>[...i[4]||(i[4]=[n("Justify End",-1)])]),_:1})]),i[46]||(i[46]=s("div",{class:"mbe4"},[s("h2",null,"Vertical Dividers")],-1)),s("div",M,[i[9]||(i[9]=s("p",{style:{flex:"1"}},"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",-1)),t(a,{vertical:""},{default:e(()=>[...i[7]||(i[7]=[n("Yes",-1)])]),_:1}),i[10]||(i[10]=s("p",{style:{flex:"1"}},"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",-1)),t(a,{vertical:""},{default:e(()=>[...i[8]||(i[8]=[n("Sir!",-1)])]),_:1}),i[11]||(i[11]=s("p",{style:{flex:"1"}},"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",-1))]),i[47]||(i[47]=s("div",{class:"mbe4"},[s("h2",null,"Sizes - Horizontal")],-1)),s("div",X,[t(a,{size:"small"},{default:e(()=>[...i[12]||(i[12]=[n("Small",-1)])]),_:1}),i[16]||(i[16]=s("div",{class:"mbe2"},null,-1)),t(a,{size:"default"},{default:e(()=>[...i[13]||(i[13]=[n("Default",-1)])]),_:1}),i[17]||(i[17]=s("div",{class:"mbe2"},null,-1)),t(a,{size:"large"},{default:e(()=>[...i[14]||(i[14]=[n("Large",-1)])]),_:1}),i[18]||(i[18]=s("div",{class:"mbe2"},null,-1)),t(a,{size:"xlarge"},{default:e(()=>[...i[15]||(i[15]=[n("XLarge",-1)])]),_:1})]),i[48]||(i[48]=s("div",{class:"mbe4"},[s("h2",null,"Sizes - Vertical")],-1)),s("div",W,[i[23]||(i[23]=s("p",{style:{flex:"1"}},"Content",-1)),t(a,{vertical:"",size:"small"},{default:e(()=>[...i[19]||(i[19]=[n("Sm",-1)])]),_:1}),i[24]||(i[24]=s("p",{style:{flex:"1"}},"Content",-1)),t(a,{vertical:"",size:"default"},{default:e(()=>[...i[20]||(i[20]=[n("Def",-1)])]),_:1}),i[25]||(i[25]=s("p",{style:{flex:"1"}},"Content",-1)),t(a,{vertical:"",size:"large"},{default:e(()=>[...i[21]||(i[21]=[n("Lg",-1)])]),_:1}),i[26]||(i[26]=s("p",{style:{flex:"1"}},"Content",-1)),t(a,{vertical:"",size:"xlarge"},{default:e(()=>[...i[22]||(i[22]=[n("XL",-1)])]),_:1}),i[27]||(i[27]=s("p",{style:{flex:"1"}},"Content",-1))]),i[49]||(i[49]=s("div",{class:"mbe4"},[s("h2",null,"Variants")],-1)),s("div",O,[t(a,{variant:"default"},{default:e(()=>[...i[28]||(i[28]=[n("Default",-1)])]),_:1}),i[34]||(i[34]=s("div",{class:"mbe2"},null,-1)),t(a,{variant:"success"},{default:e(()=>[...i[29]||(i[29]=[n("Success",-1)])]),_:1}),i[35]||(i[35]=s("div",{class:"mbe2"},null,-1)),t(a,{variant:"info"},{default:e(()=>[...i[30]||(i[30]=[n("Info",-1)])]),_:1}),i[36]||(i[36]=s("div",{class:"mbe2"},null,-1)),t(a,{variant:"warning"},{default:e(()=>[...i[31]||(i[31]=[n("Warning",-1)])]),_:1}),i[37]||(i[37]=s("div",{class:"mbe2"},null,-1)),t(a,{variant:"error"},{default:e(()=>[...i[32]||(i[32]=[n("Error",-1)])]),_:1}),i[38]||(i[38]=s("div",{class:"mbe2"},null,-1)),t(a,{variant:"monochrome"},{default:e(()=>[...i[33]||(i[33]=[n("Monochrome",-1)])]),_:1})]),i[50]||(i[50]=s("div",{class:"mbe4"},[s("h2",null,"CSS Shadow Parts Customization"),s("p",{class:"mbs2 mbe3"}," Use CSS Shadow Parts to customize the divider's appearance without affecting the component's internal styling. ")],-1)),s("div",Y,[t(a,{class:"custom-divider-dotted"},{default:e(()=>[...i[39]||(i[39]=[n("Dotted Pattern",-1)])]),_:1}),i[43]||(i[43]=s("div",{class:"mbe4"},null,-1)),s("div",G,[i[41]||(i[41]=s("p",{style:{flex:"1"}},"Custom vertical gradient divider on the right",-1)),t(a,{class:"custom-divider-vertical",vertical:""},{default:e(()=>[...i[40]||(i[40]=[n("Custom",-1)])]),_:1}),i[42]||(i[42]=s("p",{style:{flex:"1"}},"Styled with CSS Shadow Parts",-1))])])])}const Q=V($,[["render",K]]);class Z extends P{createRenderRoot(){return this}render(){return L`
      <style>
        .custom-divider-dotted::part(ag-divider)::before,
        .custom-divider-dotted::part(ag-divider)::after {
          background: repeating-linear-gradient(
            90deg,
            #10b981 0,
            #10b981 10px,
            transparent 10px,
            transparent 20px
          );
          height: 3px;
        }

        .custom-divider-vertical::part(ag-divider)::before,
        .custom-divider-vertical::part(ag-divider)::after {
          background: linear-gradient(180deg, #ef4444 0%, #fbbf24 100%);
          width: var(--ag-space-1);
        }

        .custom-divider-vertical::part(ag-divider-content) {
          font-family: "Courier New", monospace;
          letter-spacing: 2px;
          font-weight: 700;
        }
      </style>

      <section>
        <!-- Horizontal Dividers -->
        <div class="mbe4">
          <h2>Horizontal Dividers</h2>
        </div>
        <div class="mbe4">
          <p>Content above the divider</p>
          <ag-divider></ag-divider>
          <p>Content below the divider</p>
        </div>

        <!-- Horizontal with Content -->
        <div class="mbe4">
          <h2>Horizontal with Content</h2>
        </div>
        <div class="mbe4">
          <ag-divider>Centered (default)</ag-divider>
          <div class="mbe2"></div>
          <ag-divider justify="start">Justify Start</ag-divider>
          <div class="mbe2"></div>
          <ag-divider justify="end">Justify End</ag-divider>
        </div>

        <!-- Vertical Dividers -->
        <div class="mbe4">
          <h2>Vertical Dividers</h2>
        </div>
        <div class="mbe4" style="display: flex; min-height: 200px;">
          <p style="flex: 1;">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <ag-divider is-vertical>Yes</ag-divider>
          <p style="flex: 1;">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.</p>
          <ag-divider is-vertical>Sir!</ag-divider>
          <p style="flex: 1;">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>

        <!-- Sizes - Horizontal -->
        <div class="mbe4">
          <h2>Sizes - Horizontal</h2>
        </div>
        <div class="mbe4">
          <ag-divider size="small">Small</ag-divider>
          <div class="mbe2"></div>
          <ag-divider size="default">Default</ag-divider>
          <div class="mbe2"></div>
          <ag-divider size="large">Large</ag-divider>
          <div class="mbe2"></div>
          <ag-divider size="xlarge">XLarge</ag-divider>
        </div>

        <!-- Sizes - Vertical -->
        <div class="mbe4">
          <h2>Sizes - Vertical</h2>
        </div>
        <div class="mbe4" style="display: flex; gap: 1rem; min-height: 150px;">
          <p style="flex: 1;">Content</p>
          <ag-divider is-vertical size="small">Sm</ag-divider>
          <p style="flex: 1;">Content</p>
          <ag-divider is-vertical size="default">Def</ag-divider>
          <p style="flex: 1;">Content</p>
          <ag-divider is-vertical size="large">Lg</ag-divider>
          <p style="flex: 1;">Content</p>
          <ag-divider is-vertical size="xlarge">XL</ag-divider>
          <p style="flex: 1;">Content</p>
        </div>

        <!-- Variants -->
        <div class="mbe4">
          <h2>Variants</h2>
        </div>
        <div class="mbe4">
          <ag-divider variant="default">Default</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="success">Success</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="info">Info</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="warning">Warning</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="error">Error</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="monochrome">Monochrome</ag-divider>
        </div>

        <!-- CSS Shadow Parts Customization -->
        <div class="mbe4">
          <h2>CSS Shadow Parts Customization</h2>
          <p class="mbs2 mbe3">
            Use CSS Shadow Parts to customize the divider's appearance without affecting the component's internal styling.
          </p>
        </div>
        <div class="mbe4">
          <ag-divider class="custom-divider-dotted">Dotted Pattern</ag-divider>
          <div class="mbe4"></div>
          <div style="display: flex; min-height: 150px;">
            <p style="flex: 1;">Custom vertical gradient divider on the right</p>
            <ag-divider class="custom-divider-vertical" is-vertical>Custom</ag-divider>
            <p style="flex: 1;">Styled with CSS Shadow Parts</p>
          </div>
        </div>
      </section>
    `}}customElements.define("divider-lit-examples",Z);const _=`<template>
  <section>
    <div class="mbe4">
      <h2>Horizontal Dividers</h2>
    </div>
    <div class="mbe4">
      <p>Content above the divider</p>
      <VueDivider />
      <p>Content below the divider</p>
    </div>

    <div class="mbe4">
      <h2>Horizontal with Content</h2>
    </div>
    <div class="mbe4">
      <VueDivider>Centered (default)</VueDivider>
      <div class="mbe2"></div>
      <VueDivider justify="start">Justify Start</VueDivider>
      <div class="mbe2"></div>
      <VueDivider justify="end">Justify End</VueDivider>
    </div>

    <div class="mbe4">
      <h2>Vertical Dividers</h2>
    </div>
    <div
      class="mbe4"
      style="display: flex; min-height: 200px;"
    >
      <p style="flex: 1;">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      <VueDivider vertical>Yes</VueDivider>
      <p style="flex: 1;">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.</p>
      <VueDivider vertical>Sir!</VueDivider>
      <p style="flex: 1;">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    </div>

    <div class="mbe4">
      <h2>Sizes - Horizontal</h2>
    </div>
    <div class="mbe4">
      <VueDivider size="small">Small</VueDivider>
      <div class="mbe2"></div>
      <VueDivider size="default">Default</VueDivider>
      <div class="mbe2"></div>
      <VueDivider size="large">Large</VueDivider>
      <div class="mbe2"></div>
      <VueDivider size="xlarge">XLarge</VueDivider>
    </div>

    <div class="mbe4">
      <h2>Sizes - Vertical</h2>
    </div>
    <div
      class="mbe4"
      style="display: flex; gap: 1rem; min-height: 150px;"
    >
      <p style="flex: 1;">Content</p>
      <VueDivider
        vertical
        size="small"
      >Sm</VueDivider>
      <p style="flex: 1;">Content</p>
      <VueDivider
        vertical
        size="default"
      >Def</VueDivider>
      <p style="flex: 1;">Content</p>
      <VueDivider
        vertical
        size="large"
      >Lg</VueDivider>
      <p style="flex: 1;">Content</p>
      <VueDivider
        vertical
        size="xlarge"
      >XL</VueDivider>
      <p style="flex: 1;">Content</p>
    </div>

    <div class="mbe4">
      <h2>Variants</h2>
    </div>
    <div class="mbe4">
      <VueDivider variant="default">Default</VueDivider>
      <div class="mbe2"></div>
      <VueDivider variant="success">Success</VueDivider>
      <div class="mbe2"></div>
      <VueDivider variant="info">Info</VueDivider>
      <div class="mbe2"></div>
      <VueDivider variant="warning">Warning</VueDivider>
      <div class="mbe2"></div>
      <VueDivider variant="error">Error</VueDivider>
      <div class="mbe2"></div>
      <VueDivider variant="monochrome">Monochrome</VueDivider>
    </div>

    <div class="mbe4">
      <h2>CSS Shadow Parts Customization</h2>
      <p class="mbs2 mbe3">
        Use CSS Shadow Parts to customize the divider's appearance without affecting the component's internal styling.
      </p>
    </div>
    <div class="mbe4">
      <VueDivider class="custom-divider-dotted">Dotted Pattern</VueDivider>
      <div class="mbe4"></div>
      <div style="display: flex; min-height: 150px;">
        <p style="flex: 1;">Custom vertical gradient divider on the right</p>
        <VueDivider
          class="custom-divider-vertical"
          vertical
        >Custom</VueDivider>
        <p style="flex: 1;">Styled with CSS Shadow Parts</p>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { VueDivider } from "agnosticui-core/divider/vue";

export default defineComponent({
  name: "DividerExamples",
  components: {
    VueDivider,
  },
});
<\/script>

<style>
.custom-divider-dotted::part(ag-divider)::before,
.custom-divider-dotted::part(ag-divider)::after {
  background: repeating-linear-gradient(
    90deg,
    #10b981 0,
    #10b981 10px,
    transparent 10px,
    transparent 20px
  );
  height: 3px;
}

.custom-divider-vertical::part(ag-divider)::before,
.custom-divider-vertical::part(ag-divider)::after {
  background: linear-gradient(180deg, #ef4444 0%, #fbbf24 100%);
  width: var(--ag-space-1);
}

.custom-divider-vertical::part(ag-divider-content) {
  font-family: "Courier New", monospace;
  letter-spacing: 2px;
  font-weight: 700;
}
</style>
`,ii=`import { LitElement, html } from 'lit';
import 'agnosticui-core/divider';

export class DividerLitExamples extends LitElement {
  // Render in light DOM to access global utility classes
  createRenderRoot() {
    return this;
  }

  render() {
    return html\`
      <style>
        .custom-divider-dotted::part(ag-divider)::before,
        .custom-divider-dotted::part(ag-divider)::after {
          background: repeating-linear-gradient(
            90deg,
            #10b981 0,
            #10b981 10px,
            transparent 10px,
            transparent 20px
          );
          height: 3px;
        }

        .custom-divider-vertical::part(ag-divider)::before,
        .custom-divider-vertical::part(ag-divider)::after {
          background: linear-gradient(180deg, #ef4444 0%, #fbbf24 100%);
          width: var(--ag-space-1);
        }

        .custom-divider-vertical::part(ag-divider-content) {
          font-family: "Courier New", monospace;
          letter-spacing: 2px;
          font-weight: 700;
        }
      </style>

      <section>
        <!-- Horizontal Dividers -->
        <div class="mbe4">
          <h2>Horizontal Dividers</h2>
        </div>
        <div class="mbe4">
          <p>Content above the divider</p>
          <ag-divider></ag-divider>
          <p>Content below the divider</p>
        </div>

        <!-- Horizontal with Content -->
        <div class="mbe4">
          <h2>Horizontal with Content</h2>
        </div>
        <div class="mbe4">
          <ag-divider>Centered (default)</ag-divider>
          <div class="mbe2"></div>
          <ag-divider justify="start">Justify Start</ag-divider>
          <div class="mbe2"></div>
          <ag-divider justify="end">Justify End</ag-divider>
        </div>

        <!-- Vertical Dividers -->
        <div class="mbe4">
          <h2>Vertical Dividers</h2>
        </div>
        <div class="mbe4" style="display: flex; min-height: 200px;">
          <p style="flex: 1;">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <ag-divider is-vertical>Yes</ag-divider>
          <p style="flex: 1;">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.</p>
          <ag-divider is-vertical>Sir!</ag-divider>
          <p style="flex: 1;">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>

        <!-- Sizes - Horizontal -->
        <div class="mbe4">
          <h2>Sizes - Horizontal</h2>
        </div>
        <div class="mbe4">
          <ag-divider size="small">Small</ag-divider>
          <div class="mbe2"></div>
          <ag-divider size="default">Default</ag-divider>
          <div class="mbe2"></div>
          <ag-divider size="large">Large</ag-divider>
          <div class="mbe2"></div>
          <ag-divider size="xlarge">XLarge</ag-divider>
        </div>

        <!-- Sizes - Vertical -->
        <div class="mbe4">
          <h2>Sizes - Vertical</h2>
        </div>
        <div class="mbe4" style="display: flex; gap: 1rem; min-height: 150px;">
          <p style="flex: 1;">Content</p>
          <ag-divider is-vertical size="small">Sm</ag-divider>
          <p style="flex: 1;">Content</p>
          <ag-divider is-vertical size="default">Def</ag-divider>
          <p style="flex: 1;">Content</p>
          <ag-divider is-vertical size="large">Lg</ag-divider>
          <p style="flex: 1;">Content</p>
          <ag-divider is-vertical size="xlarge">XL</ag-divider>
          <p style="flex: 1;">Content</p>
        </div>

        <!-- Variants -->
        <div class="mbe4">
          <h2>Variants</h2>
        </div>
        <div class="mbe4">
          <ag-divider variant="default">Default</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="success">Success</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="info">Info</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="warning">Warning</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="error">Error</ag-divider>
          <div class="mbe2"></div>
          <ag-divider variant="monochrome">Monochrome</ag-divider>
        </div>

        <!-- CSS Shadow Parts Customization -->
        <div class="mbe4">
          <h2>CSS Shadow Parts Customization</h2>
          <p class="mbs2 mbe3">
            Use CSS Shadow Parts to customize the divider's appearance without affecting the component's internal styling.
          </p>
        </div>
        <div class="mbe4">
          <ag-divider class="custom-divider-dotted">Dotted Pattern</ag-divider>
          <div class="mbe4"></div>
          <div style="display: flex; min-height: 150px;">
            <p style="flex: 1;">Custom vertical gradient divider on the right</p>
            <ag-divider class="custom-divider-vertical" is-vertical>Custom</ag-divider>
            <p style="flex: 1;">Styled with CSS Shadow Parts</p>
          </div>
        </div>
      </section>
    \`;
  }
}

// Register the custom element
customElements.define('divider-lit-examples', DividerLitExamples);
`,si=`import { ReactDivider } from "agnosticui-core/divider/react";

export default function DividerReactExamples() {
  return (
    <section>
      {/* Horizontal Dividers */}
      <div className="mbe4">
        <h2>Horizontal Dividers</h2>
      </div>
      <div className="mbe4">
        <p>Content above the divider</p>
        <ReactDivider />
        <p>Content below the divider</p>
      </div>

      {/* Horizontal with Content */}
      <div className="mbe4">
        <h2>Horizontal with Content</h2>
      </div>
      <div className="mbe4">
        <ReactDivider>Centered (default)</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider justify="start">Justify Start</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider justify="end">Justify End</ReactDivider>
      </div>

      {/* Vertical Dividers */}
      <div className="mbe4">
        <h2>Vertical Dividers</h2>
      </div>
      <div className="mbe4" style={{ display: "flex", minHeight: "200px" }}>
        <p style={{ flex: 1 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <ReactDivider vertical>Yes</ReactDivider>
        <p style={{ flex: 1 }}>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium.
        </p>
        <ReactDivider vertical>Sir!</ReactDivider>
        <p style={{ flex: 1 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      {/* Sizes - Horizontal */}
      <div className="mbe4">
        <h2>Sizes - Horizontal</h2>
      </div>
      <div className="mbe4">
        <ReactDivider size="small">Small</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider size="default">Default</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider size="large">Large</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider size="xlarge">XLarge</ReactDivider>
      </div>

      {/* Sizes - Vertical */}
      <div className="mbe4">
        <h2>Sizes - Vertical</h2>
      </div>
      <div className="mbe4" style={{ display: "flex", gap: "1rem", minHeight: "150px" }}>
        <p style={{ flex: 1 }}>Content</p>
        <ReactDivider vertical size="small">
          Sm
        </ReactDivider>
        <p style={{ flex: 1 }}>Content</p>
        <ReactDivider vertical size="default">
          Def
        </ReactDivider>
        <p style={{ flex: 1 }}>Content</p>
        <ReactDivider vertical size="large">
          Lg
        </ReactDivider>
        <p style={{ flex: 1 }}>Content</p>
        <ReactDivider vertical size="xlarge">
          XL
        </ReactDivider>
        <p style={{ flex: 1 }}>Content</p>
      </div>

      {/* Variants */}
      <div className="mbe4">
        <h2>Variants</h2>
      </div>
      <div className="mbe4">
        <ReactDivider variant="default">Default</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider variant="success">Success</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider variant="info">Info</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider variant="warning">Warning</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider variant="error">Error</ReactDivider>
        <div className="mbe2"></div>
        <ReactDivider variant="monochrome">Monochrome</ReactDivider>
      </div>

      {/* CSS Shadow Parts Customization */}
      <div className="mbe4">
        <h2>CSS Shadow Parts Customization</h2>
        <p className="mbs2 mbe3">
          Use CSS Shadow Parts to customize the divider's appearance without
          affecting the component's internal styling.
        </p>
      </div>
      <div className="mbe4">
        <ReactDivider className="custom-divider-dotted">Dotted Pattern</ReactDivider>
        <div className="mbe4"></div>
        <div style={{ display: "flex", minHeight: "150px" }}>
          <p style={{ flex: 1 }}>Custom vertical gradient divider on the right</p>
          <ReactDivider className="custom-divider-vertical" vertical>
            Custom
          </ReactDivider>
          <p style={{ flex: 1 }}>Styled with CSS Shadow Parts</p>
        </div>
      </div>
    </section>
  );
}
`,ci=JSON.parse('{"title":"Divider","description":"","frontmatter":{"head":[["link",{"rel":"canonical","href":"https://www.agnosticui.com/components/divider"}]]},"headers":[],"relativePath":"components/divider.md","filePath":"components/divider.md"}'),ai={name:"components/divider.md"},yi=Object.assign(ai,{setup(h){return(i,l)=>(v(),c("div",null,[l[1]||(l[1]=s("h1",{id:"divider",tabindex:"-1"},[n("Divider "),s("a",{class:"header-anchor",href:"#divider","aria-label":'Permalink to "Divider"'},"​")],-1)),t(C),l[2]||(l[2]=s("p",null,"Divider components visually separate content in your application. They support both horizontal and vertical orientations, optional text or icon content, and can be customized with different sizes and color variants.",-1)),l[3]||(l[3]=s("h2",{id:"examples",tabindex:"-1"},[n("Examples "),s("a",{class:"header-anchor",href:"#examples","aria-label":'Permalink to "Examples"'},"​")],-1)),t(N,{component:"divider","vue-code":o(_),"lit-code":o(ii),"react-code":o(si)},{vue:e(()=>[t(Q)]),lit:e(()=>[...l[0]||(l[0]=[s("divider-lit-examples",null,null,-1)])]),_:1},8,["vue-code","lit-code","react-code"]),l[4]||(l[4]=R(`<h2 id="usage" tabindex="-1">Usage <a class="header-anchor" href="#usage" aria-label="Permalink to &quot;Usage&quot;">​</a></h2><div class="tip custom-block"><p class="custom-block-title">TIP</p><p>The framework examples below <code>import</code> AgnosticUI as an <code>npm</code> package. Alternatively, you can use the <strong>CLI for complete control, AI/LLM visibility, and full code ownership</strong>:</p><div class="language-bash vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">bash</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">npx</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> ag</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> init</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> --framework</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> FRAMEWORK</span><span style="--shiki-light:#66707B;--shiki-dark:#BDC4CC;"> # react, vue, lit, svelte, etc.</span></span>
<span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">npx</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> ag</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> add</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> Divider</span></span></code></pre></div><p>The CLI copies source code directly into your project, giving you full visibility and control. After running <code>npx ag add</code>, you&#39;ll receive exact import instructions.</p></div><details class="details custom-block"><summary>Vue</summary><div class="language-vue vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">vue</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">template</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> /&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Section Title&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> justify</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;start&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Left aligned&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> justify</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;end&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Right aligned&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> style</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;display: flex;&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Left content&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> /&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Right content&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> size</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;large&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;success&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Success&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">template</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">script</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> lang</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;ts&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> { defineComponent } </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> &#39;vue&#39;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> { VueDivider } </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> &#39;agnosticui-core/divider/vue&#39;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">export</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;"> default</span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF;"> defineComponent</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">({</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  components: { VueDivider }</span></span>
<span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">})</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">script</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div></details><details class="details custom-block"><summary>React</summary><div class="language-tsx vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">tsx</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> { ReactDivider } </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> &#39;agnosticui-core/divider/react&#39;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">export</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;"> default</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;"> function</span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF;"> Example</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">() </span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">{</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">  return</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> (</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> /&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Section Title&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> justify</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;start&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Left aligned&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> justify</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;end&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Right aligned&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> style</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">={</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">{ display: </span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&#39;flex&#39;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> }</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">}</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">        &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Left content&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">        &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> /&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">        &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Right content&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> size</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;large&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;success&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Success&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  );</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">}</span></span></code></pre></div></details><details class="details custom-block"><summary>Lit (Web Components)</summary><div class="language-html vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">html</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">script</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> type</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;module&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">  import</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> &#39;agnosticui-core/divider&#39;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">script</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Section Title&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> justify</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;start&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Left aligned&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> justify</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;end&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Right aligned&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> style</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;display: flex;&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Left content&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Right content&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">p</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> size</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;large&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;success&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Success&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div></details><h2 id="props" tabindex="-1">Props <a class="header-anchor" href="#props" aria-label="Permalink to &quot;Props&quot;">​</a></h2><table class="ag-table ag-table--striped"><thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead><tbody><tr><td><code>vertical</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Vertical orientation (divides content left/right instead of top/bottom)</td></tr><tr><td><code>justify</code></td><td><code>&#39;center&#39; | &#39;start&#39; | &#39;end&#39;</code></td><td><code>&#39;center&#39;</code></td><td>Content justification (horizontal only). Center places content in middle, start on left, end on right</td></tr><tr><td><code>size</code></td><td><code>&#39;default&#39; | &#39;small&#39; | &#39;large&#39; | &#39;xlarge&#39;</code></td><td><code>&#39;default&#39;</code></td><td>Thickness of the divider line</td></tr><tr><td><code>variant</code></td><td><code>&#39;default&#39; | &#39;success&#39; | &#39;info&#39; | &#39;warning&#39; | &#39;error&#39;</code></td><td><code>&#39;default&#39;</code></td><td>Color variant</td></tr></tbody></table><h2 id="events" tabindex="-1">Events <a class="header-anchor" href="#events" aria-label="Permalink to &quot;Events&quot;">​</a></h2><p>The Divider component does not emit any events. It is a presentational component.</p><h2 id="css-shadow-parts" tabindex="-1">CSS Shadow Parts <a class="header-anchor" href="#css-shadow-parts" aria-label="Permalink to &quot;CSS Shadow Parts&quot;">​</a></h2><table class="ag-table ag-table--striped"><thead><tr><th>Part</th><th>Description</th></tr></thead><tbody><tr><td><code>ag-divider</code></td><td>The main divider container element</td></tr><tr><td><code>ag-divider-content</code></td><td>The content container (when slotted content is provided)</td></tr></tbody></table><h3 id="customization-example" tabindex="-1">Customization Example <a class="header-anchor" href="#customization-example" aria-label="Permalink to &quot;Customization Example&quot;">​</a></h3><div class="language-css vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">css</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">.custom-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">::part(</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">)</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">::before</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">,</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">.custom-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">::part(</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">)</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">::after</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> {</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  background</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">linear-gradient</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">(</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">90</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">deg</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">, </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">#667eea</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 0</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">%</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">, </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">#764ba2</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 100</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">%</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">);</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  height</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">4</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">px</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">.custom-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">::part(</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider-content</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">) {</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  color</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">#667eea</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  font-weight</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">700</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  font-size</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">1.125</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">rem</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">.custom-dotted</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">::part(</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">)</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">::before</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">,</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">.custom-dotted</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">::part(</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">)</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">::after</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> {</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  background</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">repeating-linear-gradient</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">(</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">    90</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">deg</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">,</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">    #10b981</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 0</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">,</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">    #10b981</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 10</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">px</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">,</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">    transparent</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 10</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">px</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">,</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">    transparent</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 20</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">px</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  );</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  height</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">3</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">px</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">.custom-vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">::part(</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">)</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">::before</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">,</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">.custom-vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">::part(</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">)</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">::after</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> {</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  background</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">linear-gradient</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">(</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">180</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">deg</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">, </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">#ef4444</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 0</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">%</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">, </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">#fbbf24</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 100</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">%</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">);</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  width</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">6</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">px</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">}</span></span></code></pre></div><div class="language-html vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">html</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">VueDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> class</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;custom-divider&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Gradient Divider&lt;/</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">VueDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> class</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;custom-dotted&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Dotted Pattern&lt;/</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">VueDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> class</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;custom-vertical&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Vertical&lt;/</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">ReactDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> className</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;custom-divider&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Gradient Divider&lt;/</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">ReactDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">ReactDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> className</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;custom-dotted&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Dotted Pattern&lt;/</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">ReactDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">ReactDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> className</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;custom-vertical&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Vertical&lt;/</span><span style="--shiki-light:#6E011A;--shiki-light-font-style:italic;--shiki-dark:#FFB1AF;--shiki-dark-font-style:italic;">ReactDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> class</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;custom-divider&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Gradient Divider&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> class</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;custom-dotted&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Dotted Pattern&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> class</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;custom-vertical&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Vertical&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div><h2 id="accessibility" tabindex="-1">Accessibility <a class="header-anchor" href="#accessibility" aria-label="Permalink to &quot;Accessibility&quot;">​</a></h2><p>The Divider component is designed to be accessible by default:</p><ul><li><strong>Role</strong>: Uses <code>role=&quot;separator&quot;</code> to indicate its purpose as a visual divider</li><li><strong>Orientation</strong>: Automatically sets <code>aria-orientation</code> to: <ul><li><code>&quot;horizontal&quot;</code> for horizontal dividers (default)</li><li><code>&quot;vertical&quot;</code> for vertical dividers (when <code>vertical</code> is true)</li></ul></li><li><strong>Semantics</strong>: The separator role is non-interactive and properly indicates content divisions to assistive technologies</li></ul><h3 id="best-practices" tabindex="-1">Best Practices <a class="header-anchor" href="#best-practices" aria-label="Permalink to &quot;Best Practices&quot;">​</a></h3><ul><li><strong>Meaningful Separators</strong>: Use dividers to create clear visual hierarchy and group related content</li><li><strong>Text Content</strong>: When adding text to dividers, ensure it meaningfully describes the section it precedes or separates</li><li><strong>Don&#39;t Overuse</strong>: Too many dividers can create visual clutter. Use them strategically</li><li><strong>Vertical Dividers</strong>: Ensure vertical dividers have adequate height through their parent container&#39;s styling</li></ul><h3 id="examples-1" tabindex="-1">Examples <a class="header-anchor" href="#examples-1" aria-label="Permalink to &quot;Examples&quot;">​</a></h3><div class="language-html vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">html</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">section</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">h2</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;User Profile&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">h2</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">section</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">section</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">h2</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Settings&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">h2</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">section</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Account Information&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> style</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;display: flex; min-height: 200px;&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Left panel content&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Right panel content&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div><h2 id="common-patterns" tabindex="-1">Common Patterns <a class="header-anchor" href="#common-patterns" aria-label="Permalink to &quot;Common Patterns&quot;">​</a></h2><h3 id="section-headers" tabindex="-1">Section Headers <a class="header-anchor" href="#section-headers" aria-label="Permalink to &quot;Section Headers&quot;">​</a></h3><p>Use dividers with text to create section headers:</p><div class="language-html vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">html</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> size</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;large&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Personal Details&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">form</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">form</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div><h3 id="card-separators" tabindex="-1">Card Separators <a class="header-anchor" href="#card-separators" aria-label="Permalink to &quot;Card Separators&quot;">​</a></h3><p>Separate items within cards or lists:</p><div class="language-html vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">html</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> style</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;padding: 1rem; border: 1px solid #ccc;&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Item 1&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> size</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;small&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Item 2&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> size</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;small&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Item 3&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div><h3 id="sidebar-layouts" tabindex="-1">Sidebar Layouts <a class="header-anchor" href="#sidebar-layouts" aria-label="Permalink to &quot;Sidebar Layouts&quot;">​</a></h3><p>Use vertical dividers in sidebar layouts:</p><div class="language-html vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">html</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> style</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;display: flex; min-height: 100vh;&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">aside</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> style</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;width: 250px; padding: 1rem;&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">aside</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> vertical</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-divider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">main</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> style</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;flex: 1; padding: 1rem;&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">main</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div><h3 id="justified-content" tabindex="-1">Justified Content <a class="header-anchor" href="#justified-content" aria-label="Permalink to &quot;Justified Content&quot;">​</a></h3><p>Align divider text to create different visual effects:</p><div class="language-vue vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">vue</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">template</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> justify</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;start&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Beginning&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;Centered Section&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> justify</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;end&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;End&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueDivider</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">div</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">template</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div>`,34))]))}});export{ci as __pageData,yi as default};
