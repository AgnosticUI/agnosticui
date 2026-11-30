import{A as b}from"./chunks/AlphaWarning.CGLV1OT6.js";import{i as f,z as h,a as w,b as C}from"./chunks/property-DWxJJOKy.CE5BF6tB.js";import{s as S}from"./chunks/plugin-vue_export-helper-CHgC5LLL.lGy7RumW.js";import{o as k,c as g,r as L,K as A,d as x,v as q,P as D,s as E,p as R,_ as B,C as V,j as a,E as i,F as P,B as N,a as u,w as m,k as c,ag as T}from"./chunks/framework.Bi7GqjPr.js";import{i as I,x as v,F as _}from"./chunks/lit-element.CDSrJs6x.js";import"./chunks/createLucideIcon.C_el06Ah.js";import"./chunks/state-BoEG-B2e.CvE6gQ8K.js";import"./chunks/sdk.m.BVbBkLib.js";import"./chunks/Button.-aiLhT2S.js";import"./chunks/Icon.CkXn3lZO.js";import"./chunks/zap.B7Ur8l63.js";var U=Object.defineProperty,p=(s,e,n,l)=>{for(var r=void 0,o=s.length-1,t;o>=0;o--)(t=s[o])&&(r=t(e,n,r)||r);return r&&U(e,n,r),r};const F=class extends w{constructor(){super(),this.variant="text",this.effect="pulse",this.intensity="light"}connectedCallback(){super.connectedCallback(),this.hasAttribute("aria-hidden")||this.setAttribute("aria-hidden","true")}updated(e){super.updated(e),(e.has("width")||e.has("height")||e.has("variant"))&&this._updateDimensions()}_updateDimensions(){this.variant==="circular"?this.width&&!this.height?(this.style.height=this.width,this.style.width=this.width):this.height&&!this.width?(this.style.width=this.height,this.style.height=this.height):this.width&&this.height&&(this.style.width=this.width,this.style.height=this.height):(this.width&&(this.style.width=this.width),this.height&&(this.style.height=this.height))}render(){return C`<div class="skeleton-wrapper" part="ag-skeleton-wrapper"></div>`}};F.styles=f`
    :host {
      display: block;
      background-color: var(--ag-background-secondary);
      position: relative;
      overflow: hidden;
      width: 100%;
      height: 1em;
    }

    /* Intensity variants */
    :host([intensity='light']) {
      background-color: var(--ag-background-secondary);
    }

    :host([intensity='medium']) {
      background-color: var(--ag-background-tertiary);
    }

    /* Variants */
    :host([variant='text']) {
      border-radius: var(--ag-radius-sm);
    }

    :host([variant='circular']) {
      border-radius: 50%;
    }

    :host([variant='rectangular']) {
      border-radius: 0;
    }

    :host([variant='rounded']) {
      border-radius: var(--ag-radius-md);
    }

    /* Effects */
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
    }

    :host([effect='pulse']) {
      animation: pulse 1.5s infinite ease-in-out;
    }

    :host([effect='sheen'])::after {
      content: "";
      position: absolute;
      inset: 0;
      transform: translateX(-100%);
      background-image: linear-gradient(
        90deg,
        transparent 0%,
        var(--ag-background-primary) 20%,
        var(--ag-background-primary) 60%,
        transparent 100%
      );
      opacity: 0.3;
      animation: sheen 1.5s infinite;
    }

    @keyframes sheen {
      100% {
        transform: translateX(100%);
      }
    }

    :host([effect='none']) {
      animation: none;
    }

    /* Respect prefers-reduced-motion */
    @media (prefers-reduced-motion: reduce) {
      :host([effect='pulse']),
      :host([effect='sheen'])::after {
        animation: none;
      }
    }
  `;let d=F;p([h({type:String,reflect:!0})],d.prototype,"variant");p([h({type:String,reflect:!0})],d.prototype,"effect");p([h({type:String,reflect:!0})],d.prototype,"intensity");p([h({type:String,reflect:!0})],d.prototype,"width");p([h({type:String,reflect:!0})],d.prototype,"height");customElements.get("ag-skeleton-loader")||customElements.define("ag-skeleton-loader",d);const z=x({name:"VueSkeletonLoader",props:{variant:{type:String,default:"text"},effect:{type:String,default:"pulse"},intensity:{type:String,default:"light"},width:{type:String,default:void 0},height:{type:String,default:void 0}},setup(s){const e=R(null),n=()=>{const l=e.value;l&&(l.variant=s.variant,l.effect=s.effect,l.intensity=s.intensity,l.width=s.width,l.height=s.height)};return q(async()=>{await customElements.whenDefined("ag-skeleton-loader"),await D(),n()}),E(()=>{e.value&&n()}),{agComponent:e}}}),M=["variant","effect","intensity","width","height"];function W(s,e,n,l,r,o){return k(),g("ag-skeleton-loader",A({ref:"agComponent",variant:s.variant,effect:s.effect,intensity:s.intensity,width:s.width,height:s.height},s.$attrs),[L(s.$slots,"default")],16,M)}const $=S(z,[["render",W]]),O=x({name:"SkeletonLoaderExamples",components:{VueSkeletonLoader:$}}),j={class:"mbe4"},K={style:{width:"300px"}},X={class:"mbe4"},G={class:"flex items-center",style:{gap:"16px"}},J={class:"mbe4"},H={class:"mbe4"},Q={class:"mbe4"},Y={class:"flex",style:{gap:"24px","flex-wrap":"wrap"}},Z={class:"mbe4"},ee={class:"flex",style:{gap:"24px","flex-wrap":"wrap"}},ae={class:"mbe4"},te={class:"flex",style:{gap:"16px",padding:"20px",border:"1px solid var(--ag-border)","border-radius":"var(--ag-radius-md)","max-width":"400px"}},ie={style:{flex:"1"}},se={class:"mbe4"},ne={style:{border:"1px solid var(--ag-border)","border-radius":"var(--ag-radius-md)",overflow:"hidden","max-width":"350px"}},le={style:{padding:"16px"}},re={class:"mbe4"},de={style:{"max-width":"500px"}},oe={style:{flex:"1"}},he={class:"mbe4"};function pe(s,e,n,l,r,o){const t=V("VueSkeletonLoader");return k(),g("section",null,[a("div",j,[e[0]||(e[0]=a("h2",null,"Text Skeleton",-1)),e[1]||(e[1]=a("p",{class:"mbs2 mbe3"}," Default text skeleton with subtle border radius, perfect for text placeholders. ",-1)),a("div",K,[i(t),i(t,{style:{"margin-top":"8px"}}),i(t,{style:{"margin-top":"8px",width:"60%"}})])]),a("div",X,[e[2]||(e[2]=a("h2",null,"Circular Skeleton",-1)),e[3]||(e[3]=a("p",{class:"mbs2 mbe3"}," Circular variant, ideal for avatar placeholders. ",-1)),a("div",G,[i(t,{variant:"circular",width:"40px",height:"40px"}),i(t,{variant:"circular",width:"60px",height:"60px"}),i(t,{variant:"circular",width:"80px",height:"80px"})])]),a("div",J,[e[4]||(e[4]=a("h2",null,"Rectangular Skeleton",-1)),e[5]||(e[5]=a("p",{class:"mbs2 mbe3"}," Rectangular variant with no border radius, perfect for images. ",-1)),i(t,{variant:"rectangular",width:"300px",height:"200px"})]),a("div",H,[e[6]||(e[6]=a("h2",null,"Rounded Skeleton",-1)),e[7]||(e[7]=a("p",{class:"mbs2 mbe3"}," Rounded variant with medium border radius, ideal for cards. ",-1)),i(t,{variant:"rounded",width:"300px",height:"200px"})]),a("div",Q,[e[11]||(e[11]=a("h2",null,"Effects",-1)),e[12]||(e[12]=a("p",{class:"mbs2 mbe3"}," Different animation effects: pulse (default), sheen, and none. ",-1)),a("div",Y,[a("div",null,[e[8]||(e[8]=a("h3",{class:"mbe2"},"Pulse",-1)),i(t,{effect:"pulse",width:"200px",height:"100px",variant:"rounded"})]),a("div",null,[e[9]||(e[9]=a("h3",{class:"mbe2"},"Sheen",-1)),i(t,{effect:"sheen",width:"200px",height:"100px",variant:"rounded"})]),a("div",null,[e[10]||(e[10]=a("h3",{class:"mbe2"},"None",-1)),i(t,{effect:"none",width:"200px",height:"100px",variant:"rounded"})])])]),a("div",Z,[e[15]||(e[15]=a("h2",null,"Intensity",-1)),e[16]||(e[16]=a("p",{class:"mbs2 mbe3"}," Light (default) uses --ag-background-secondary, medium uses --ag-background-tertiary. ",-1)),a("div",ee,[a("div",null,[e[13]||(e[13]=a("h3",{class:"mbe2"},"Light",-1)),i(t,{intensity:"light",width:"200px",height:"100px",variant:"rounded"})]),a("div",null,[e[14]||(e[14]=a("h3",{class:"mbe2"},"Medium",-1)),i(t,{intensity:"medium",width:"200px",height:"100px",variant:"rounded"})])])]),a("div",ae,[e[17]||(e[17]=a("h2",null,"User Profile Card Loading",-1)),e[18]||(e[18]=a("p",{class:"mbs2 mbe3"}," Real-world example showing a loading profile card. ",-1)),a("div",te,[i(t,{variant:"circular",width:"60px",height:"60px"}),a("div",ie,[i(t,{width:"40%",height:"16px"}),i(t,{width:"60%",height:"14px",style:{"margin-top":"8px"}}),i(t,{width:"80%",height:"14px",style:{"margin-top":"8px"}})])])]),a("div",se,[e[19]||(e[19]=a("h2",null,"Article Card Loading",-1)),e[20]||(e[20]=a("p",{class:"mbs2 mbe3"}," Real-world example showing a loading article card. ",-1)),a("div",ne,[i(t,{variant:"rectangular",width:"100%",height:"200px"}),a("div",le,[i(t,{width:"60%",height:"20px"}),i(t,{width:"100%",height:"14px",style:{"margin-top":"12px"}}),i(t,{width:"100%",height:"14px",style:{"margin-top":"8px"}}),i(t,{width:"40%",height:"14px",style:{"margin-top":"8px"}})])])]),a("div",re,[e[21]||(e[21]=a("h2",null,"List Loading",-1)),e[22]||(e[22]=a("p",{class:"mbs2 mbe3"}," Real-world example showing a loading list. ",-1)),a("div",de,[(k(),g(P,null,N(3,y=>a("div",{key:y,class:"flex items-center",style:{gap:"12px","margin-bottom":"16px"}},[i(t,{variant:"circular",width:"40px",height:"40px"}),a("div",oe,[i(t,{width:"60%",height:"16px"}),i(t,{width:"40%",height:"14px",style:{"margin-top":"8px"}})])])),64))])]),a("div",he,[e[23]||(e[23]=a("h2",null,"CSS Shadow Parts Customization",-1)),e[24]||(e[24]=a("p",{class:"mbs2 mbe3"}," Use CSS Shadow Parts to customize the skeleton's appearance. ",-1)),i(t,{class:"custom-skeleton",width:"300px",height:"100px",variant:"rounded"})])])}const ke=B(O,[["render",pe]]);class ge extends I{createRenderRoot(){return this}render(){return v`
      <section>
        <div class="mbe4">
          <h2>Text Skeleton</h2>
          <p class="mbs2 mbe3">
            Default text skeleton with subtle border radius, perfect for text placeholders.
          </p>
          <div style="width: 300px">
            <ag-skeleton-loader></ag-skeleton-loader>
            <ag-skeleton-loader style="margin-top: 8px"></ag-skeleton-loader>
            <ag-skeleton-loader style="margin-top: 8px; width: 60%"></ag-skeleton-loader>
          </div>
        </div>

        <div class="mbe4">
          <h2>Circular Skeleton</h2>
          <p class="mbs2 mbe3">
            Circular variant, ideal for avatar placeholders.
          </p>
          <div
            class="flex items-center"
            style="gap: 16px"
          >
            <ag-skeleton-loader
              variant="circular"
              width="40px"
              height="40px"
            ></ag-skeleton-loader>
            <ag-skeleton-loader
              variant="circular"
              width="60px"
              height="60px"
            ></ag-skeleton-loader>
            <ag-skeleton-loader
              variant="circular"
              width="80px"
              height="80px"
            ></ag-skeleton-loader>
          </div>
        </div>

        <div class="mbe4">
          <h2>Rectangular Skeleton</h2>
          <p class="mbs2 mbe3">
            Rectangular variant with no border radius, perfect for images.
          </p>
          <ag-skeleton-loader
            variant="rectangular"
            width="300px"
            height="200px"
          ></ag-skeleton-loader>
        </div>

        <div class="mbe4">
          <h2>Rounded Skeleton</h2>
          <p class="mbs2 mbe3">
            Rounded variant with medium border radius, ideal for cards.
          </p>
          <ag-skeleton-loader
            variant="rounded"
            width="300px"
            height="200px"
          ></ag-skeleton-loader>
        </div>

        <div class="mbe4">
          <h2>Effects</h2>
          <p class="mbs2 mbe3">
            Different animation effects: pulse (default), sheen, and none.
          </p>
          <div
            class="flex"
            style="gap: 24px; flex-wrap: wrap"
          >
            <div>
              <h3 class="mbe2">Pulse</h3>
              <ag-skeleton-loader
                effect="pulse"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
            <div>
              <h3 class="mbe2">Sheen</h3>
              <ag-skeleton-loader
                effect="sheen"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
            <div>
              <h3 class="mbe2">None</h3>
              <ag-skeleton-loader
                effect="none"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
          </div>
        </div>

        <div class="mbe4">
          <h2>Intensity</h2>
          <p class="mbs2 mbe3">
            Light (default) uses --ag-background-secondary, medium uses --ag-background-tertiary.
          </p>
          <div
            class="flex"
            style="gap: 24px; flex-wrap: wrap"
          >
            <div>
              <h3 class="mbe2">Light</h3>
              <ag-skeleton-loader
                intensity="light"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
            <div>
              <h3 class="mbe2">Medium</h3>
              <ag-skeleton-loader
                intensity="medium"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
          </div>
        </div>

        <div class="mbe4">
          <h2>User Profile Card Loading</h2>
          <p class="mbs2 mbe3">
            Real-world example showing a loading profile card.
          </p>
          <div
            class="flex"
            style="gap: 16px; padding: 20px; border: 1px solid var(--ag-border); border-radius: var(--ag-radius-md); max-width: 400px"
          >
            <ag-skeleton-loader
              variant="circular"
              width="60px"
              height="60px"
            ></ag-skeleton-loader>
            <div style="flex: 1">
              <ag-skeleton-loader
                width="40%"
                height="16px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="60%"
                height="14px"
                style="margin-top: 8px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="80%"
                height="14px"
                style="margin-top: 8px"
              ></ag-skeleton-loader>
            </div>
          </div>
        </div>

        <div class="mbe4">
          <h2>Article Card Loading</h2>
          <p class="mbs2 mbe3">
            Real-world example showing a loading article card.
          </p>
          <div style="border: 1px solid var(--ag-border); border-radius: var(--ag-radius-md); overflow: hidden; max-width: 350px">
            <ag-skeleton-loader
              variant="rectangular"
              width="100%"
              height="200px"
            ></ag-skeleton-loader>
            <div style="padding: 16px">
              <ag-skeleton-loader
                width="60%"
                height="20px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="100%"
                height="14px"
                style="margin-top: 12px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="100%"
                height="14px"
                style="margin-top: 8px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="40%"
                height="14px"
                style="margin-top: 8px"
              ></ag-skeleton-loader>
            </div>
          </div>
        </div>

        <div class="mbe4">
          <h2>List Loading</h2>
          <p class="mbs2 mbe3">
            Real-world example showing a loading list.
          </p>
          <div style="max-width: 500px">
            ${[1,2,3].map(()=>v`
              <div
                class="flex items-center"
                style="gap: 12px; margin-bottom: 16px"
              >
                <ag-skeleton-loader
                  variant="circular"
                  width="40px"
                  height="40px"
                ></ag-skeleton-loader>
                <div style="flex: 1">
                  <ag-skeleton-loader
                    width="60%"
                    height="16px"
                  ></ag-skeleton-loader>
                  <ag-skeleton-loader
                    width="40%"
                    height="14px"
                    style="margin-top: 8px"
                  ></ag-skeleton-loader>
                </div>
              </div>
            `)}
          </div>
        </div>

        <div class="mbe4">
          <h2>CSS Shadow Parts Customization</h2>
          <p class="mbs2 mbe3">
            Use CSS Shadow Parts to customize the skeleton's appearance.
          </p>
          <ag-skeleton-loader
            class="custom-skeleton"
            width="300px"
            height="100px"
            variant="rounded"
          ></ag-skeleton-loader>
        </div>
      </section>
    `}}customElements.define("skeleton-loader-lit-examples",ge);const ce=`<template>
  <section>
    <div class="mbe4">
      <h2>Text Skeleton</h2>
      <p class="mbs2 mbe3">
        Default text skeleton with subtle border radius, perfect for text placeholders.
      </p>
      <div style="width: 300px">
        <VueSkeletonLoader />
        <VueSkeletonLoader style="margin-top: 8px" />
        <VueSkeletonLoader style="margin-top: 8px; width: 60%" />
      </div>
    </div>

    <div class="mbe4">
      <h2>Circular Skeleton</h2>
      <p class="mbs2 mbe3">
        Circular variant, ideal for avatar placeholders.
      </p>
      <div
        class="flex items-center"
        style="gap: 16px"
      >
        <VueSkeletonLoader
          variant="circular"
          width="40px"
          height="40px"
        />
        <VueSkeletonLoader
          variant="circular"
          width="60px"
          height="60px"
        />
        <VueSkeletonLoader
          variant="circular"
          width="80px"
          height="80px"
        />
      </div>
    </div>

    <div class="mbe4">
      <h2>Rectangular Skeleton</h2>
      <p class="mbs2 mbe3">
        Rectangular variant with no border radius, perfect for images.
      </p>
      <VueSkeletonLoader
        variant="rectangular"
        width="300px"
        height="200px"
      />
    </div>

    <div class="mbe4">
      <h2>Rounded Skeleton</h2>
      <p class="mbs2 mbe3">
        Rounded variant with medium border radius, ideal for cards.
      </p>
      <VueSkeletonLoader
        variant="rounded"
        width="300px"
        height="200px"
      />
    </div>

    <div class="mbe4">
      <h2>Effects</h2>
      <p class="mbs2 mbe3">
        Different animation effects: pulse (default), sheen, and none.
      </p>
      <div
        class="flex"
        style="gap: 24px; flex-wrap: wrap"
      >
        <div>
          <h3 class="mbe2">Pulse</h3>
          <VueSkeletonLoader
            effect="pulse"
            width="200px"
            height="100px"
            variant="rounded"
          />
        </div>
        <div>
          <h3 class="mbe2">Sheen</h3>
          <VueSkeletonLoader
            effect="sheen"
            width="200px"
            height="100px"
            variant="rounded"
          />
        </div>
        <div>
          <h3 class="mbe2">None</h3>
          <VueSkeletonLoader
            effect="none"
            width="200px"
            height="100px"
            variant="rounded"
          />
        </div>
      </div>
    </div>

    <div class="mbe4">
      <h2>Intensity</h2>
      <p class="mbs2 mbe3">
        Light (default) uses --ag-background-secondary, medium uses --ag-background-tertiary.
      </p>
      <div
        class="flex"
        style="gap: 24px; flex-wrap: wrap"
      >
        <div>
          <h3 class="mbe2">Light</h3>
          <VueSkeletonLoader
            intensity="light"
            width="200px"
            height="100px"
            variant="rounded"
          />
        </div>
        <div>
          <h3 class="mbe2">Medium</h3>
          <VueSkeletonLoader
            intensity="medium"
            width="200px"
            height="100px"
            variant="rounded"
          />
        </div>
      </div>
    </div>

    <div class="mbe4">
      <h2>User Profile Card Loading</h2>
      <p class="mbs2 mbe3">
        Real-world example showing a loading profile card.
      </p>
      <div
        class="flex"
        style="gap: 16px; padding: 20px; border: 1px solid var(--ag-border); border-radius: var(--ag-radius-md); max-width: 400px"
      >
        <VueSkeletonLoader
          variant="circular"
          width="60px"
          height="60px"
        />
        <div style="flex: 1">
          <VueSkeletonLoader
            width="40%"
            height="16px"
          />
          <VueSkeletonLoader
            width="60%"
            height="14px"
            style="margin-top: 8px"
          />
          <VueSkeletonLoader
            width="80%"
            height="14px"
            style="margin-top: 8px"
          />
        </div>
      </div>
    </div>

    <div class="mbe4">
      <h2>Article Card Loading</h2>
      <p class="mbs2 mbe3">
        Real-world example showing a loading article card.
      </p>
      <div style="border: 1px solid var(--ag-border); border-radius: var(--ag-radius-md); overflow: hidden; max-width: 350px">
        <VueSkeletonLoader
          variant="rectangular"
          width="100%"
          height="200px"
        />
        <div style="padding: 16px">
          <VueSkeletonLoader
            width="60%"
            height="20px"
          />
          <VueSkeletonLoader
            width="100%"
            height="14px"
            style="margin-top: 12px"
          />
          <VueSkeletonLoader
            width="100%"
            height="14px"
            style="margin-top: 8px"
          />
          <VueSkeletonLoader
            width="40%"
            height="14px"
            style="margin-top: 8px"
          />
        </div>
      </div>
    </div>

    <div class="mbe4">
      <h2>List Loading</h2>
      <p class="mbs2 mbe3">
        Real-world example showing a loading list.
      </p>
      <div style="max-width: 500px">
        <div
          v-for="i in 3"
          :key="i"
          class="flex items-center"
          style="gap: 12px; margin-bottom: 16px"
        >
          <VueSkeletonLoader
            variant="circular"
            width="40px"
            height="40px"
          />
          <div style="flex: 1">
            <VueSkeletonLoader
              width="60%"
              height="16px"
            />
            <VueSkeletonLoader
              width="40%"
              height="14px"
              style="margin-top: 8px"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="mbe4">
      <h2>CSS Shadow Parts Customization</h2>
      <p class="mbs2 mbe3">
        Use CSS Shadow Parts to customize the skeleton's appearance.
      </p>
      <VueSkeletonLoader
        class="custom-skeleton"
        width="300px"
        height="100px"
        variant="rounded"
      />
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { VueSkeletonLoader } from "agnosticui-core/skeleton/vue";

export default defineComponent({
  name: "SkeletonLoaderExamples",
  components: {
    VueSkeletonLoader,
  },
});
<\/script>

<style>
.custom-skeleton::part(ag-skeleton-wrapper) {
  background: linear-gradient(
    90deg,
    var(--ag-primary-light) 0%,
    var(--ag-primary) 50%,
    var(--ag-primary-light) 100%
  );
  background-size: 200% 100%;
  animation: custom-shimmer 2s infinite;
}

@keyframes custom-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
`,ue=`import { LitElement, html } from 'lit';
import 'agnosticui-core/skeleton';

export class SkeletonLoaderLitExamples extends LitElement {
  // CRITICAL: Must include createRenderRoot() to use light DOM
  // Without this, global CSS utility classes won't work!
  createRenderRoot() {
    return this;
  }

  render() {
    return html\`
      <section>
        <div class="mbe4">
          <h2>Text Skeleton</h2>
          <p class="mbs2 mbe3">
            Default text skeleton with subtle border radius, perfect for text placeholders.
          </p>
          <div style="width: 300px">
            <ag-skeleton-loader></ag-skeleton-loader>
            <ag-skeleton-loader style="margin-top: 8px"></ag-skeleton-loader>
            <ag-skeleton-loader style="margin-top: 8px; width: 60%"></ag-skeleton-loader>
          </div>
        </div>

        <div class="mbe4">
          <h2>Circular Skeleton</h2>
          <p class="mbs2 mbe3">
            Circular variant, ideal for avatar placeholders.
          </p>
          <div
            class="flex items-center"
            style="gap: 16px"
          >
            <ag-skeleton-loader
              variant="circular"
              width="40px"
              height="40px"
            ></ag-skeleton-loader>
            <ag-skeleton-loader
              variant="circular"
              width="60px"
              height="60px"
            ></ag-skeleton-loader>
            <ag-skeleton-loader
              variant="circular"
              width="80px"
              height="80px"
            ></ag-skeleton-loader>
          </div>
        </div>

        <div class="mbe4">
          <h2>Rectangular Skeleton</h2>
          <p class="mbs2 mbe3">
            Rectangular variant with no border radius, perfect for images.
          </p>
          <ag-skeleton-loader
            variant="rectangular"
            width="300px"
            height="200px"
          ></ag-skeleton-loader>
        </div>

        <div class="mbe4">
          <h2>Rounded Skeleton</h2>
          <p class="mbs2 mbe3">
            Rounded variant with medium border radius, ideal for cards.
          </p>
          <ag-skeleton-loader
            variant="rounded"
            width="300px"
            height="200px"
          ></ag-skeleton-loader>
        </div>

        <div class="mbe4">
          <h2>Effects</h2>
          <p class="mbs2 mbe3">
            Different animation effects: pulse (default), sheen, and none.
          </p>
          <div
            class="flex"
            style="gap: 24px; flex-wrap: wrap"
          >
            <div>
              <h3 class="mbe2">Pulse</h3>
              <ag-skeleton-loader
                effect="pulse"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
            <div>
              <h3 class="mbe2">Sheen</h3>
              <ag-skeleton-loader
                effect="sheen"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
            <div>
              <h3 class="mbe2">None</h3>
              <ag-skeleton-loader
                effect="none"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
          </div>
        </div>

        <div class="mbe4">
          <h2>Intensity</h2>
          <p class="mbs2 mbe3">
            Light (default) uses --ag-background-secondary, medium uses --ag-background-tertiary.
          </p>
          <div
            class="flex"
            style="gap: 24px; flex-wrap: wrap"
          >
            <div>
              <h3 class="mbe2">Light</h3>
              <ag-skeleton-loader
                intensity="light"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
            <div>
              <h3 class="mbe2">Medium</h3>
              <ag-skeleton-loader
                intensity="medium"
                width="200px"
                height="100px"
                variant="rounded"
              ></ag-skeleton-loader>
            </div>
          </div>
        </div>

        <div class="mbe4">
          <h2>User Profile Card Loading</h2>
          <p class="mbs2 mbe3">
            Real-world example showing a loading profile card.
          </p>
          <div
            class="flex"
            style="gap: 16px; padding: 20px; border: 1px solid var(--ag-border); border-radius: var(--ag-radius-md); max-width: 400px"
          >
            <ag-skeleton-loader
              variant="circular"
              width="60px"
              height="60px"
            ></ag-skeleton-loader>
            <div style="flex: 1">
              <ag-skeleton-loader
                width="40%"
                height="16px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="60%"
                height="14px"
                style="margin-top: 8px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="80%"
                height="14px"
                style="margin-top: 8px"
              ></ag-skeleton-loader>
            </div>
          </div>
        </div>

        <div class="mbe4">
          <h2>Article Card Loading</h2>
          <p class="mbs2 mbe3">
            Real-world example showing a loading article card.
          </p>
          <div style="border: 1px solid var(--ag-border); border-radius: var(--ag-radius-md); overflow: hidden; max-width: 350px">
            <ag-skeleton-loader
              variant="rectangular"
              width="100%"
              height="200px"
            ></ag-skeleton-loader>
            <div style="padding: 16px">
              <ag-skeleton-loader
                width="60%"
                height="20px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="100%"
                height="14px"
                style="margin-top: 12px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="100%"
                height="14px"
                style="margin-top: 8px"
              ></ag-skeleton-loader>
              <ag-skeleton-loader
                width="40%"
                height="14px"
                style="margin-top: 8px"
              ></ag-skeleton-loader>
            </div>
          </div>
        </div>

        <div class="mbe4">
          <h2>List Loading</h2>
          <p class="mbs2 mbe3">
            Real-world example showing a loading list.
          </p>
          <div style="max-width: 500px">
            \${[1, 2, 3].map(() => html\`
              <div
                class="flex items-center"
                style="gap: 12px; margin-bottom: 16px"
              >
                <ag-skeleton-loader
                  variant="circular"
                  width="40px"
                  height="40px"
                ></ag-skeleton-loader>
                <div style="flex: 1">
                  <ag-skeleton-loader
                    width="60%"
                    height="16px"
                  ></ag-skeleton-loader>
                  <ag-skeleton-loader
                    width="40%"
                    height="14px"
                    style="margin-top: 8px"
                  ></ag-skeleton-loader>
                </div>
              </div>
            \`)}
          </div>
        </div>

        <div class="mbe4">
          <h2>CSS Shadow Parts Customization</h2>
          <p class="mbs2 mbe3">
            Use CSS Shadow Parts to customize the skeleton's appearance.
          </p>
          <ag-skeleton-loader
            class="custom-skeleton"
            width="300px"
            height="100px"
            variant="rounded"
          ></ag-skeleton-loader>
        </div>
      </section>
    \`;
  }
}

// Register the custom element (at the bottom, NOT with decorator)
customElements.define('skeleton-loader-lit-examples', SkeletonLoaderLitExamples);
`,me=`import { ReactSkeletonLoader } from "agnosticui-core/skeleton/react";

export default function SkeletonLoaderReactExamples() {
  return (
    <section>
      <div className="mbe4">
        <h2>Text Skeleton</h2>
        <p className="mbs2 mbe3">
          Default text skeleton with subtle border radius, perfect for text placeholders.
        </p>
        <div style={{ width: '300px' }}>
          <ReactSkeletonLoader />
          <ReactSkeletonLoader style={{ marginTop: '8px' }} />
          <ReactSkeletonLoader style={{ marginTop: '8px', width: '60%' }} />
        </div>
      </div>

      <div className="mbe4">
        <h2>Circular Skeleton</h2>
        <p className="mbs2 mbe3">
          Circular variant, ideal for avatar placeholders.
        </p>
        <div
          className="flex items-center"
          style={{ gap: '16px' }}
        >
          <ReactSkeletonLoader
            variant="circular"
            width="40px"
            height="40px"
          />
          <ReactSkeletonLoader
            variant="circular"
            width="60px"
            height="60px"
          />
          <ReactSkeletonLoader
            variant="circular"
            width="80px"
            height="80px"
          />
        </div>
      </div>

      <div className="mbe4">
        <h2>Rectangular Skeleton</h2>
        <p className="mbs2 mbe3">
          Rectangular variant with no border radius, perfect for images.
        </p>
        <ReactSkeletonLoader
          variant="rectangular"
          width="300px"
          height="200px"
        />
      </div>

      <div className="mbe4">
        <h2>Rounded Skeleton</h2>
        <p className="mbs2 mbe3">
          Rounded variant with medium border radius, ideal for cards.
        </p>
        <ReactSkeletonLoader
          variant="rounded"
          width="300px"
          height="200px"
        />
      </div>

      <div className="mbe4">
        <h2>Effects</h2>
        <p className="mbs2 mbe3">
          Different animation effects: pulse (default), sheen, and none.
        </p>
        <div
          className="flex"
          style={{ gap: '24px', flexWrap: 'wrap' }}
        >
          <div>
            <h3 className="mbe2">Pulse</h3>
            <ReactSkeletonLoader
              effect="pulse"
              width="200px"
              height="100px"
              variant="rounded"
            />
          </div>
          <div>
            <h3 className="mbe2">Sheen</h3>
            <ReactSkeletonLoader
              effect="sheen"
              width="200px"
              height="100px"
              variant="rounded"
            />
          </div>
          <div>
            <h3 className="mbe2">None</h3>
            <ReactSkeletonLoader
              effect="none"
              width="200px"
              height="100px"
              variant="rounded"
            />
          </div>
        </div>
      </div>

      <div className="mbe4">
        <h2>Intensity</h2>
        <p className="mbs2 mbe3">
          Light (default) uses --ag-background-secondary, medium uses --ag-background-tertiary.
        </p>
        <div
          className="flex"
          style={{ gap: '24px', flexWrap: 'wrap' }}
        >
          <div>
            <h3 className="mbe2">Light</h3>
            <ReactSkeletonLoader
              intensity="light"
              width="200px"
              height="100px"
              variant="rounded"
            />
          </div>
          <div>
            <h3 className="mbe2">Medium</h3>
            <ReactSkeletonLoader
              intensity="medium"
              width="200px"
              height="100px"
              variant="rounded"
            />
          </div>
        </div>
      </div>

      <div className="mbe4">
        <h2>User Profile Card Loading</h2>
        <p className="mbs2 mbe3">
          Real-world example showing a loading profile card.
        </p>
        <div
          className="flex"
          style={{ gap: '16px', padding: '20px', border: '1px solid var(--ag-border)', borderRadius: 'var(--ag-radius-md)', maxWidth: '400px' }}
        >
          <ReactSkeletonLoader
            variant="circular"
            width="60px"
            height="60px"
          />
          <div style={{ flex: 1 }}>
            <ReactSkeletonLoader
              width="40%"
              height="16px"
            />
            <ReactSkeletonLoader
              width="60%"
              height="14px"
              style={{ marginTop: '8px' }}
            />
            <ReactSkeletonLoader
              width="80%"
              height="14px"
              style={{ marginTop: '8px' }}
            />
          </div>
        </div>
      </div>

      <div className="mbe4">
        <h2>Article Card Loading</h2>
        <p className="mbs2 mbe3">
          Real-world example showing a loading article card.
        </p>
        <div style={{ border: '1px solid var(--ag-border)', borderRadius: 'var(--ag-radius-md)', overflow: 'hidden', maxWidth: '350px' }}>
          <ReactSkeletonLoader
            variant="rectangular"
            width="100%"
            height="200px"
          />
          <div style={{ padding: '16px' }}>
            <ReactSkeletonLoader
              width="60%"
              height="20px"
            />
            <ReactSkeletonLoader
              width="100%"
              height="14px"
              style={{ marginTop: '12px' }}
            />
            <ReactSkeletonLoader
              width="100%"
              height="14px"
              style={{ marginTop: '8px' }}
            />
            <ReactSkeletonLoader
              width="40%"
              height="14px"
              style={{ marginTop: '8px' }}
            />
          </div>
        </div>
      </div>

      <div className="mbe4">
        <h2>List Loading</h2>
        <p className="mbs2 mbe3">
          Real-world example showing a loading list.
        </p>
        <div style={{ maxWidth: '500px' }}>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center"
              style={{ gap: '12px', marginBottom: '16px' }}
            >
              <ReactSkeletonLoader
                variant="circular"
                width="40px"
                height="40px"
              />
              <div style={{ flex: 1 }}>
                <ReactSkeletonLoader
                  width="60%"
                  height="16px"
                />
                <ReactSkeletonLoader
                  width="40%"
                  height="14px"
                  style={{ marginTop: '8px' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mbe4">
        <h2>CSS Shadow Parts Customization</h2>
        <p className="mbs2 mbe3">
          Use CSS Shadow Parts to customize the skeleton's appearance.
        </p>
        <ReactSkeletonLoader
          className="custom-skeleton"
          width="300px"
          height="100px"
          variant="rounded"
        />
      </div>
    </section>
  );
}
`,Ee=JSON.parse('{"title":"Skeleton Loader","description":"","frontmatter":{"head":[["link",{"rel":"canonical","href":"https://www.agnosticui.com/components/skeleton-loader"}]]},"headers":[],"relativePath":"components/skeleton-loader.md","filePath":"components/skeleton-loader.md"}'),ve={name:"components/skeleton-loader.md"},Re=Object.assign(ve,{setup(s){return(e,n)=>(k(),g("div",null,[n[1]||(n[1]=a("h1",{id:"skeleton-loader",tabindex:"-1"},[u("Skeleton Loader "),a("a",{class:"header-anchor",href:"#skeleton-loader","aria-label":'Permalink to "Skeleton Loader"'},"​")],-1)),i(b),n[2]||(n[2]=a("p",null,"Skeleton loader provides a visual placeholders while content is loading, improving perceived performance and user experience. It represents the approximate shape and size of the content that will appear.",-1)),n[3]||(n[3]=a("h2",{id:"examples",tabindex:"-1"},[u("Examples "),a("a",{class:"header-anchor",href:"#examples","aria-label":'Permalink to "Examples"'},"​")],-1)),i(_,{component:"skeleton","vue-code":c(ce),"lit-code":c(ue),"react-code":c(me)},{vue:m(()=>[i(ke)]),lit:m(()=>[...n[0]||(n[0]=[a("skeleton-loader-lit-examples",null,null,-1)])]),_:1},8,["vue-code","lit-code","react-code"]),n[4]||(n[4]=T(`<h2 id="usage" tabindex="-1">Usage <a class="header-anchor" href="#usage" aria-label="Permalink to &quot;Usage&quot;">​</a></h2><div class="tip custom-block"><p class="custom-block-title">TIP</p><p>The framework examples below <code>import</code> AgnosticUI as an <code>npm</code> package. Alternatively, you can use the <strong>CLI for complete control, AI/LLM visibility, and full code ownership</strong>:</p><div class="language-bash vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">bash</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">npx</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> ag</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> init</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> --framework</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> FRAMEWORK</span><span style="--shiki-light:#66707B;--shiki-dark:#BDC4CC;"> # react, vue, lit, svelte, etc.</span></span>
<span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">npx</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> ag</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> add</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> SkeletonLoader</span></span></code></pre></div><p>The CLI copies source code directly into your project, giving you full visibility and control. After running <code>npx ag add</code>, you&#39;ll receive exact import instructions.</p></div><details class="details custom-block"><summary>Vue</summary><div class="language-vue vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">vue</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">template</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueSkeletonLoader</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;text&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> /&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueSkeletonLoader</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;circular&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> width</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;60px&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> height</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;60px&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> /&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">VueSkeletonLoader</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;rectangular&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> width</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;300px&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> height</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;200px&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> /&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">template</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">script</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> lang</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;ts&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> { defineComponent } </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> &quot;vue&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> { VueSkeletonLoader } </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> &quot;agnosticui-core/skeleton/vue&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">export</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;"> default</span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF;"> defineComponent</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">({</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  components: { VueSkeletonLoader }</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">,</span></span>
<span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">})</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">script</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div></details><details class="details custom-block"><summary>React</summary><div class="language-tsx vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">tsx</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">import</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> { ReactSkeletonLoader } </span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">from</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> &quot;agnosticui-core/skeleton/react&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">export</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;"> default</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;"> function</span><span style="--shiki-light:#622CBC;--shiki-dark:#DBB7FF;"> Example</span><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">() </span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">{</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">  return</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> (</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactSkeletonLoader</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;text&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> effect</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;pulse&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> intensity</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;light&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> /&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactSkeletonLoader</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">        variant</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;circular&quot;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">        width</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;60px&quot;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">        height</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;60px&quot;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">        effect</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;pulse&quot;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">        intensity</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;light&quot;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      /&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      &lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ReactSkeletonLoader</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">        effect</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;sheen&quot;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">        variant</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;rectangular&quot;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">        width</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;300px&quot;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">        height</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;200px&quot;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">      /&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">    &lt;/&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">  );</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">}</span></span></code></pre></div></details><details class="details custom-block"><summary>Lit (Web Components)</summary><div class="language-html vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">html</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">script</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> type</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;module&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">  import</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> &quot;agnosticui-core/skeleton&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">script</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-skeleton-loader</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;text&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-skeleton-loader</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-skeleton-loader</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;circular&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> width</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;60px&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> height</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;60px&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-skeleton-loader</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&lt;</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-skeleton-loader</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> variant</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;rectangular&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> width</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;300px&quot;</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> height</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">=</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;">&quot;200px&quot;</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;&lt;/</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-skeleton-loader</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">&gt;</span></span></code></pre></div></details><h2 id="props" tabindex="-1">Props <a class="header-anchor" href="#props" aria-label="Permalink to &quot;Props&quot;">​</a></h2><table class="ag-table ag-table--striped"><thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead><tbody><tr><td><code>variant</code></td><td><code>text</code> | <code>circular</code> | <code>rectangular</code> | <code>rounded</code></td><td><code>text</code></td><td>The shape variant of the skeleton.</td></tr><tr><td><code>effect</code></td><td><code>pulse</code> | <code>sheen</code> | <code>none</code></td><td><code>pulse</code></td><td>The animation effect applied to the skeleton.</td></tr><tr><td><code>intensity</code></td><td><code>light</code> | <code>medium</code></td><td><code>light</code></td><td>The background intensity using design tokens.</td></tr><tr><td><code>width</code></td><td><code>string</code></td><td><code>100%</code></td><td>The width of the skeleton (any CSS value).</td></tr><tr><td><code>height</code></td><td><code>string</code></td><td><code>1em</code></td><td>The height of the skeleton (any CSS value).</td></tr></tbody></table><h2 id="variants" tabindex="-1">Variants <a class="header-anchor" href="#variants" aria-label="Permalink to &quot;Variants&quot;">​</a></h2><h3 id="shape-variants" tabindex="-1">Shape Variants <a class="header-anchor" href="#shape-variants" aria-label="Permalink to &quot;Shape Variants&quot;">​</a></h3><ul><li><strong>text</strong>: Default variant with small border radius, ideal for text placeholders</li><li><strong>circular</strong>: Perfect circle shape, ideal for avatar placeholders</li><li><strong>rectangular</strong>: No border radius, ideal for image placeholders</li><li><strong>rounded</strong>: Medium border radius, ideal for card/button placeholders</li></ul><h3 id="effect-variants" tabindex="-1">Effect Variants <a class="header-anchor" href="#effect-variants" aria-label="Permalink to &quot;Effect Variants&quot;">​</a></h3><ul><li><strong>pulse</strong>: Gentle opacity animation (default)</li><li><strong>sheen</strong>: Shimmer effect that sweeps across the skeleton</li><li><strong>none</strong>: No animation, static placeholder</li></ul><h3 id="intensity-variants" tabindex="-1">Intensity Variants <a class="header-anchor" href="#intensity-variants" aria-label="Permalink to &quot;Intensity Variants&quot;">​</a></h3><ul><li><strong>light</strong>: Uses <code>--ag-background-secondary</code> (default, lighter background)</li><li><strong>medium</strong>: Uses <code>--ag-background-tertiary</code> (darker background for more contrast)</li></ul><h2 id="css-shadow-parts" tabindex="-1">CSS Shadow Parts <a class="header-anchor" href="#css-shadow-parts" aria-label="Permalink to &quot;CSS Shadow Parts&quot;">​</a></h2><table class="ag-table ag-table--striped"><thead><tr><th>Part</th><th>Description</th></tr></thead><tbody><tr><td><code>ag-skeleton-wrapper</code></td><td>The main skeleton wrapper element.</td></tr></tbody></table><h2 id="events" tabindex="-1">Events <a class="header-anchor" href="#events" aria-label="Permalink to &quot;Events&quot;">​</a></h2><table class="ag-table ag-table--striped"><thead><tr><th>Event</th><th>Payload</th><th>Description</th></tr></thead><tbody><tr><td></td><td></td><td>No custom events.</td></tr></tbody></table><h2 id="accessibility" tabindex="-1">Accessibility <a class="header-anchor" href="#accessibility" aria-label="Permalink to &quot;Accessibility&quot;">​</a></h2><h3 id="screen-readers" tabindex="-1">Screen Readers <a class="header-anchor" href="#screen-readers" aria-label="Permalink to &quot;Screen Readers&quot;">​</a></h3><p>The skeleton loader automatically sets <code>aria-hidden=&quot;true&quot;</code> to hide the placeholder content from screen readers. When implementing loading states:</p><ul><li>Wrap skeletons in a container with <code>role=&quot;status&quot;</code> and <code>aria-live=&quot;polite&quot;</code> to announce loading</li><li>Add <code>aria-busy=&quot;true&quot;</code> to the container to tell screen readers to wait for actual content</li><li>When content loads, remove the skeleton and update <code>aria-busy=&quot;false&quot;</code></li></ul><h3 id="motion-preferences" tabindex="-1">Motion Preferences <a class="header-anchor" href="#motion-preferences" aria-label="Permalink to &quot;Motion Preferences&quot;">​</a></h3><p>The component respects the <code>prefers-reduced-motion</code> media query. When users enable reduced motion in their OS settings, all animations (pulse and sheen effects) are automatically disabled.</p><h3 id="color-contrast" tabindex="-1">Color Contrast <a class="header-anchor" href="#color-contrast" aria-label="Permalink to &quot;Color Contrast&quot;">​</a></h3><p>Skeleton loaders use semantic design tokens (<code>--ag-background-secondary</code> and <code>--ag-background-tertiary</code>) that maintain appropriate contrast in both light and dark modes. The contrast requirements are more lenient for loading placeholders due to their temporary nature and large size.</p>`,26))]))}});export{Ee as __pageData,Re as default};
