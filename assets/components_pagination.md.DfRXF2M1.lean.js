var T=Object.defineProperty;var H=(n,s,t)=>s in n?T(n,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[s]=t;var D=(n,s,t)=>H(n,typeof s!="symbol"?s+"":s,t);import{A as U}from"./chunks/AlphaWarning.CGLV1OT6.js";import{i as N,z as k,a as S,b as r}from"./chunks/property-DWxJJOKy.CE5BF6tB.js";import{d as L,o as g,c as d,r as P,K as $,p as M,am as G,e as m,h as W,_ as O,C as E,j as i,E as h,t as A,w as F,a as x,k as f,ag as q}from"./chunks/framework.Bi7GqjPr.js";import{c as z}from"./chunks/createLucideIcon.C_el06Ah.js";import{C as Y}from"./chunks/chevron-right.5IsW7cVX.js";import{i as R,x as b,F as w}from"./chunks/lit-element.CDSrJs6x.js";import"./chunks/state-BoEG-B2e.CvE6gQ8K.js";import"./chunks/sdk.m.BVbBkLib.js";import"./chunks/Button.-aiLhT2S.js";import"./chunks/Icon.CkXn3lZO.js";import"./chunks/zap.B7Ur8l63.js";/**
 * @license lucide-vue-next v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=z("chevron-left",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-vue-next v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=z("chevron-up",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);var Q=Object.defineProperty,y=(n,s,t,p)=>{for(var a=void 0,l=n.length-1,e;l>=0;l--)(e=n[l])&&(a=e(s,t,a)||a);return a&&Q(s,t,a),a};const _=class extends S{constructor(){super(),this.current=1,this.totalPages=1,this.offset=2,this.justify="",this.ariaLabel="pagination",this.bordered=!1,this.firstLastNavigation=!1,this.navigationLabels={first:"First",previous:"Previous",next:"Next",last:"Last"}}get _pages(){return this._generatePages()}_generatePages(){return this.totalPages<=1?[1]:this.offset===1?this._generatePagingPaddedByOne(this.current,this.totalPages):this._generatePagingPaddedByTwo(this.current,this.totalPages)}_getPaddedArray(s,t,p,a){return t&&s.unshift("..."),p&&s.push("..."),a<=1?[1]:[1,...s,a]}_generatePagingPaddedByOne(s,t){const p=[s-1,s,s+1].filter(e=>e>1&&e<t),a=s>3,l=s<t-2;return this._getPaddedArray(p,a,l,t)}_generatePagingPaddedByTwo(s,t){const p=[s-2,s-1,s,s+1,s+2].filter(o=>o>1&&o<t),a=s===5,l=s===t-4,e=s>5,C=s<t-4;return a&&p.unshift(2),l&&p.push(t-1),this._getPaddedArray(p,e,C,t)}_handlePageChange(s){if(s<1||s>this.totalPages||s===this.current)return;const t=this._pages;this.current=s;const p=new CustomEvent("page-change",{detail:{page:s,pages:t},bubbles:!0,composed:!0});this.dispatchEvent(p),this.onPageChange&&this.onPageChange(p),this.updateComplete.then(()=>{var l;const a=(l=this.shadowRoot)==null?void 0:l.querySelector(`button[data-page="${this.current}"]`);a&&a.focus()})}_getJustifyClass(){switch(this.justify){case"start":return"pagination-start";case"center":return"pagination-center";case"end":return"pagination-end";default:return""}}render(){const s=this._getJustifyClass(),t=this._pages.length>0?this._pages:[1],p=this.navigationLabels||{first:"First",previous:"Previous",next:"Next",last:"Last"};return r`
      <nav
        class="pagination-container ${s}"
        part="ag-pagination-container"
        aria-label=${this.ariaLabel}
      >
        <ul class="pagination" part="ag-pagination">
          ${this.firstLastNavigation?r`
                <li
                  class="pagination-item ${this.current===1?"pagination-item-disabled":""}"
                  part="ag-pagination-item"
                >
                  <button
                    class="pagination-button pagination-button-first"
                    part="ag-pagination-button"
                    type="button"
                    @click=${()=>this._handlePageChange(1)}
                    ?disabled=${this.current===1}
                    aria-disabled=${this.current===1?"true":"false"}
                    aria-label="Goto page 1"
                  >
                    ${"«"} ${p.first}
                  </button>
                </li>
              `:""}
          <li
            class="pagination-item ${this.current===1?"pagination-item-disabled":""}"
            part="ag-pagination-item"
          >
            <button
              class="pagination-button pagination-button-previous"
              part="ag-pagination-button"
              type="button"
              @click=${()=>this._handlePageChange(this.current-1)}
              ?disabled=${this.current===1}
              aria-disabled=${this.current===1?"true":"false"}
              aria-label="Goto previous page"
            >
              ${"‹"} ${p.previous}
            </button>
          </li>
          ${t.map(a=>a!=="..."?r`
                  <li
                    class="pagination-item ${this.current===a?"pagination-item-active":""}"
                    part="ag-pagination-item"
                  >
                    <button
                      data-page="${a}"
                      @click=${()=>this._handlePageChange(a)}
                      type="button"
                      class="pagination-button"
                      part="ag-pagination-button"
                      aria-current=${this.current===a?"page":"false"}
                      aria-label=${this.current===a?`Page ${a}, current page`:`Goto page ${a}`}
                    >
                      ${a}
                    </button>
                  </li>
                `:r`
                  <li
                    class="pagination-item pagination-item-gap"
                    part="ag-pagination-item"
                  >
                    <span>${a}</span>
                  </li>
                `)}
          <li
            class="pagination-item ${this.current===this.totalPages?"pagination-item-disabled":""}"
            part="ag-pagination-item"
          >
            <button
              class="pagination-button pagination-button-next"
              part="ag-pagination-button"
              type="button"
              @click=${()=>this._handlePageChange(this.current+1)}
              ?disabled=${this.current===this.totalPages}
              aria-disabled=${this.current===this.totalPages?"true":"false"}
              aria-label="Goto next page"
            >
              ${p.next} ${"›"}
            </button>
          </li>
          ${this.firstLastNavigation?r`
                <li
                  class="pagination-item pagination-item-last ${this.current===this.totalPages?"pagination-item-disabled":""}"
                  part="ag-pagination-item"
                >
                  <button
                    type="button"
                    class="pagination-button pagination-button-last"
                    part="ag-pagination-button"
                    @click=${()=>this._handlePageChange(this.totalPages)}
                    ?disabled=${this.current===this.totalPages}
                    aria-disabled=${this.current===this.totalPages?"true":"false"}
                    aria-label="Goto last page"
                  >
                    ${p.last} ${"»"}
                  </button>
                </li>
              `:""}
        </ul>
      </nav>
    `}};_.styles=N`
    :host {
      display: block;
    }

    .pagination-container {
      display: flex;
      font-size: var(--ag-font-size-sm);
    }
    
    :host([justify="start"]),
    :host([justify="center"]),
    :host([justify="end"]) {
      width: 100%;
    }

    .pagination-center {
      justify-content: center;
    }

    .pagination-start {
      justify-content: flex-start;
    }

    .pagination-end {
      justify-content: flex-end;
    }

    .pagination {
      display: flex;
      flex-wrap: wrap;
      row-gap: var(--ag-space-1);
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .pagination-item {
      margin-inline-start: 0.125rem;
      margin-inline-end: 0.125rem;
    }

    /* The first previous next last buttons are slightly tighter */
    .pagination-button-first,
    .pagination-button-previous,
    .pagination-button-next,
    .pagination-button-last {
      padding-inline-start: var(--ag-space-1);
      padding-inline-end: var(--ag-space-1);
    }

    .pagination-button {
      color: var(--ag-primary-text);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: var(--ag-space-6, 1.5rem);
      min-height: var(--ag-space-6, 1.5rem);
      box-sizing: border-box;
      line-height: var(--ag-line-height-4);
      padding-inline-start: var(--ag-space-2);
      padding-inline-end: var(--ag-space-2);
      border-radius: var(--ag-radius-md);
      border: var(--ag-border-width-1) solid transparent;
      background-color: transparent;
      cursor: pointer;
      font: inherit;
    }

    .pagination-button:focus-visible {
      outline: var(--ag-focus-width) solid rgba(var(--ag-focus), 0.5);
      outline-offset: var(--ag-focus-offset);
    }

    @media (prefers-reduced-motion), (update: slow) {
      .pagination-button:focus-visible {
        transition-duration: 0.001ms !important;
      }
    }

    .pagination-item-disabled {
      cursor: not-allowed;
    }

    .pagination-button:disabled,
    .pagination-item-disabled .pagination-button {
      color: var(--ag-text-disabled);
      opacity: 0.8;
      pointer-events: none;
    }

    .pagination-item-active .pagination-button {
      background-color: var(--ag-background-tertiary);
      color: var(--ag-primary-text);
    }

    :host([bordered]) .pagination-item-active .pagination-button {
      background-color: transparent;
      border: var(--ag-border-width-1) solid var(--ag-primary-text);
      color: var(--ag-primary-text);
    }

    .pagination-item:hover .pagination-button {
      text-decoration: none;
    }

    .pagination-item:not(.pagination-item-active):not(.pagination-item-disabled):hover
      .pagination-button {
      background-color: var(--ag-background-secondary);
    }

    .pagination-item-gap {
      display: flex;
      align-items: center;
      transform: translateY(var(--ag-space-1));
    }
  `;let c=_;y([k({type:Number})],c.prototype,"current");y([k({type:Number,attribute:"total-pages"})],c.prototype,"totalPages");y([k({type:Number})],c.prototype,"offset");y([k({type:String,reflect:!0})],c.prototype,"justify");y([k({type:String,attribute:"aria-label"})],c.prototype,"ariaLabel");y([k({type:Boolean,reflect:!0})],c.prototype,"bordered");y([k({type:Boolean,reflect:!0,attribute:"first-last-navigation"})],c.prototype,"firstLastNavigation");y([k({type:Object,attribute:!1})],c.prototype,"navigationLabels");y([k({attribute:!1})],c.prototype,"onPageChange");customElements.get("ag-pagination")||customElements.define("ag-pagination",c);const X=[".bordered",".firstLastNavigation",".navigationLabels","current","total-pages","offset","justify","aria-label"],Z=L({__name:"VuePagination",props:{current:{default:1},totalPages:{default:1},offset:{default:2},justify:{default:""},ariaLabel:{default:"pagination"},bordered:{type:Boolean,default:!1},firstLastNavigation:{type:Boolean,default:!1},navigationLabels:{default:()=>({first:"First",previous:"Previous",next:"Next",last:"Last"})}},emits:["page-change","update:current"],setup(n,{emit:s}){const t=s,p=M(),a=l=>{const e=l.detail;t("page-change",e),t("update:current",e.page)};return(l,e)=>(g(),d("ag-pagination",$({ref_key:"paginationRef",ref:p,".bordered":n.bordered,".firstLastNavigation":n.firstLastNavigation,".navigationLabels":n.navigationLabels,current:n.current,"total-pages":n.totalPages,offset:n.offset,justify:n.justify,"aria-label":n.ariaLabel,onPageChange:a},l.$attrs),[P(l.$slots,"default")],48,X))}});var ss=Object.defineProperty,v=(n,s,t,p)=>{for(var a=void 0,l=n.length-1,e;l>=0;l--)(e=n[l])&&(a=e(s,t,a)||a);return a&&ss(s,t,a),a};const I=class extends S{constructor(){super(),this._hasParentAndChild=!1,this.ariaLabel="content navigation",this.bordered=!1}willUpdate(s){(s.has("parent")||s.has("previous")||s.has("next"))&&(this._hasParentAndChild=!!this.parent&&(!!this.previous||!!this.next))}_renderChevronIcon(s=""){return r`<svg aria-hidden="true" fill="none" focusable="false" height="20" role="presentation" viewBox="0 0 24 24" width="20" class="${s} text-primary"><path d="M15.5 19l-7-7 7-7" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg>`}_handleNavigate(s,t,p){if(!t||t.href&&!this.onNavigate)return;this.onNavigate&&p.preventDefault();const a=new CustomEvent("navigate",{detail:{direction:s,title:t.title,href:t.href},bubbles:!0,composed:!0});this.dispatchEvent(a),this.onNavigate&&this.onNavigate(a)}render(){return r`
      <nav
        class="content-pagination-container"
        part="ag-content-pagination-container"
        aria-label=${this.ariaLabel}
      >
        ${this.parent?r`
              <div
                class="content-pagination-parent"
                part="ag-content-pagination-parent"
              >
                ${this.parent.href?r`
                      <a
                        href=${this.parent.href}
                        class="content-pagination-parent-link"
                        part="ag-content-pagination-link"
                        aria-label="Up to: ${this.parent.title}"
                        @click=${s=>this._handleNavigate("parent",this.parent,s)}
                      >
                        <span class="content-pagination-icon">
                          <slot name="parent-icon">${"↑"}</slot>
                        </span>
                        <span>${this.parent.title}</span>
                      </a>
                    `:r`
                      <button
                        type="button"
                        class="content-pagination-parent-link"
                        part="ag-content-pagination-link"
                        aria-label="Up to: ${this.parent.title}"
                        @click=${s=>this._handleNavigate("parent",this.parent,s)}
                      >
                        <span class="content-pagination-icon">
                          <slot name="parent-icon">${"↑"}</slot>
                        </span>
                        <span>${this.parent.title}</span>
                      </button>
                    `}
              </div>
            `:""}

        <div
          class="content-pagination-nav ${this._hasParentAndChild?"content-pagination-nav-with-parent":""}"
          part="ag-content-pagination-nav"
        >
          ${this.previous?r`
                <div class="content-pagination-item content-pagination-item-previous">
                  ${this.previous.href?r`
                        <a
                          href=${this.previous.href}
                          class="content-pagination-link"
                          part="ag-content-pagination-link"
                          aria-label="Previous: ${this.previous.title}"
                          @click=${s=>this._handleNavigate("previous",this.previous,s)}
                        >
                          <span class="content-pagination-icon">
                            <slot name="previous-icon">${this._renderChevronIcon()}</slot>
                          </span>
                          <span class="content-pagination-title">${this.previous.title}</span>
                        </a>
                      `:r`
                        <button
                          type="button"
                          class="content-pagination-link"
                          part="ag-content-pagination-link"
                          aria-label="Previous: ${this.previous.title}"
                          @click=${s=>this._handleNavigate("previous",this.previous,s)}
                        >
                          <span class="content-pagination-icon">
                            <slot name="previous-icon">${this._renderChevronIcon()}</slot>
                          </span>
                          <span class="content-pagination-title">${this.previous.title}</span>
                        </button>
                      `}
                </div>
              `:r`<div class="content-pagination-item"></div>`}

          ${this.next?r`
                <div class="content-pagination-item content-pagination-item-next">
                  ${this.next.href?r`
                        <a
                          href=${this.next.href}
                          class="content-pagination-link"
                          part="ag-content-pagination-link"
                          aria-label="Next: ${this.next.title}"
                          @click=${s=>this._handleNavigate("next",this.next,s)}
                        >
                          <span class="content-pagination-title">${this.next.title}</span>
                          <span class="content-pagination-icon">
                            <slot name="next-icon">${this._renderChevronIcon("rotate-180")}</slot>
                          </span>
                        </a>
                      `:r`
                        <button
                          type="button"
                          class="content-pagination-link"
                          part="ag-content-pagination-link"
                          aria-label="Next: ${this.next.title}"
                          @click=${s=>this._handleNavigate("next",this.next,s)}
                        >
                          <span class="content-pagination-title">${this.next.title}</span>
                          <span class="content-pagination-icon">
                            <slot name="next-icon">${this._renderChevronIcon("rotate-180")}</slot>
                          </span>
                        </button>
                      `}
                </div>
              `:r`<div class="content-pagination-item"></div>`}
        </div>
      </nav>
    `}};I.styles=N`
    :host {
      display: block;
      width: 100%;
    }

    .rotate-180 {
        transform: rotate(180deg);
    }

    .content-pagination-container {
      display: flex;
      flex-direction: column;
      gap: var(--ag-space-1);
    }

    .content-pagination-parent {
      display: flex;
      align-items: center;
      padding: var(--ag-space-2) var(--ag-space-5);
      border-radius: var(--ag-radius-md);
    }

    .content-pagination-parent-link {
      display: flex;
      align-items: center;
      gap: var(--ag-space-1);
      color: var(--ag-text-primary);
      text-decoration: none;
      font-size: var(--ag-font-size-sm);
      font-weight: 500;
      cursor: pointer;
      background: none;
      border: none;
      font-family: inherit;
    }

    .content-pagination-parent-link:hover {
      color: var(--ag-primary);
    }

    .content-pagination-parent-link:focus-visible {
      outline: var(--ag-focus-width) solid rgba(var(--ag-focus), 0.5);
      outline-offset: var(--ag-focus-offset);
      border-radius: var(--ag-radius-sm);
    }

    .content-pagination-nav {
      display: flex;
      justify-content: space-between;
      gap: var(--ag-space-4);
      padding-block-start: var(--ag-space-2);
      border-top: 0px solid transparent;
    }

    .content-pagination-nav-with-parent {
      border-top: 1px solid var(--ag-border);
    }

    .content-pagination-item {
      display: flex;
      flex: 0 1 auto;
      min-inline-size: 0;
      max-inline-size: 45%;
    }

    .content-pagination-item-previous {
      justify-content: flex-start;
    }

    .content-pagination-item-next {
      justify-content: flex-end;
      margin-inline-start: auto;
    }

    .content-pagination-link {
      display: flex;
      align-items: center;
      gap: var(--ag-space-2, 0.5rem);
      padding: var(--ag-space-3) var(--ag-space-4);
      border-radius: var(--ag-radius-md);
      background-color: var(--ag-background-primary);
      color: var(--ag-text-primary);
      text-decoration: none;
      font-size: var(--ag-font-size-base);
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s ease-in-out;
      font-family: inherit;
      min-width: 0;
    }

    :host([bordered]) .content-pagination-link {
      border: 1px solid var(--ag-border);
    }
    
    .content-pagination-link:hover {
      background-color: var(--ag-background-secondary);
      color: var(--ag-primary);
    }

    .content-pagination-link:focus-visible {
      outline: var(--ag-focus-width) solid rgba(var(--ag-focus), 0.5);
      outline-offset: var(--ag-focus-offset);
    }

    .content-pagination-link:active {
      transform: translateY(1px);
    }

    button.content-pagination-link {
      background-color: transparent;
      border: 0;
    }

    :host([bordered]) button.content-pagination-link {
      border: 1px solid var(--ag-border);
    }

    .content-pagination-title {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }

    .content-pagination-icon {
      flex-shrink: 0;
      font-size: 1.25em;
      line-height: 1;
    }

    /* Responsive: stack on very small screens */
    @media (max-width: 640px) {
      .content-pagination-nav {
        flex-direction: column;
        gap: var(--ag-space-3);
      }

      .content-pagination-item {
        max-inline-size: 100%;
      }

      .content-pagination-item-next {
        margin-inline-start: 0;
      }
    }

    @media (prefers-reduced-motion) {
      .content-pagination-link {
        transition: none;
      }

      .content-pagination-link:active {
        transform: none;
      }
    }
  `;let u=I;v([k({type:Object,attribute:!1})],u.prototype,"previous");v([k({type:Object,attribute:!1})],u.prototype,"next");v([k({type:Object,attribute:!1})],u.prototype,"parent");v([k({type:String,attribute:"aria-label"})],u.prototype,"ariaLabel");v([k({type:Boolean,reflect:!0})],u.prototype,"bordered");v([k({attribute:!1})],u.prototype,"onNavigate");v([k({type:Boolean,reflect:!0,attribute:"has-parent"})],u.prototype,"_hasParentAndChild");customElements.get("ag-content-pagination")||customElements.define("ag-content-pagination",u);const is=["aria-label",".bordered"],as={key:0,slot:"previous-icon"},ns={key:1,slot:"next-icon"},ts={key:2,slot:"parent-icon"},es=L({__name:"VueContentPagination",props:{previous:{},next:{},parent:{},bordered:{type:Boolean,default:!1},ariaLabel:{default:"content navigation"}},emits:["navigate"],setup(n,{emit:s}){const t=G(),p=W(()=>{const o={...t};return a.previous&&(o.previous=a.previous),a.next&&(o.next=a.next),a.parent&&(o.parent=a.parent),o}),a=n,l=s,e=M(),C=o=>{const B=o.detail;l("navigate",B)};return(o,B)=>(g(),d("ag-content-pagination",$({ref_key:"contentPaginationRef",ref:e,"aria-label":n.ariaLabel,".bordered":n.bordered,onNavigate:C},p.value),[o.$slots["previous-icon"]?(g(),d("span",as,[P(o.$slots,"previous-icon")])):m("",!0),o.$slots["next-icon"]?(g(),d("span",ns,[P(o.$slots,"next-icon")])):m("",!0),o.$slots["parent-icon"]?(g(),d("span",ts,[P(o.$slots,"parent-icon")])):m("",!0)],48,is))}}),ls={name:"PaginationExamples",components:{VuePagination:Z},data(){return{basicPageFirstLast:5,basicPage:5,basicPageMessage:null,basicPageMessageFirstLast:null,borderedPage:3,noFirstLastPage:5,offset2Page:25,offset1Page:25,spanishPage:1,smallPage:3,largePage:50,customPage:5,monochromeCustomPage:5,monochromeCustomPaginationStyles:`
        <style>
          .monochrome-custom-pagination::part(ag-pagination-container) {
            padding: 1rem;
            background: #000000;
            border-radius: 12px;
          }
          .monochrome-custom-pagination::part(ag-pagination) {
            gap: 0.25rem;
          }
          .monochrome-custom-pagination::part(ag-pagination-button) {
            min-width: 2.5rem;
            height: 2.5rem;
            background: transparent;
            color: #ffffff;
            border: 1px solid #404040;
            font-weight: 400;
            transition: all 0.2s ease;
          }
          .monochrome-custom-pagination::part(ag-pagination-button):hover:not(:disabled) {
            background: #1a1a1a;
            border-color: #ffffff;
            font-weight: 600;
            transform: translateY(-1px);
          }
          .monochrome-custom-pagination .pagination-item-active .pagination-button {
            background: #ffffff !important;
            color: #000000 !important;
            font-weight: 600;
            border-color: #ffffff;
          }
          .monochrome-custom-pagination::part(ag-pagination-button):disabled {
            background: transparent;
            color: #404040;
            border-color: #262626;
          }
        </style>
      `}},methods:{handleBasicPageChangeFirstLast(n){this.basicPageFirstLast=n.page,this.basicPageMessageFirstLast=`Current page: ${n.page} of 20`},handleBasicPageChange(n){this.basicPage=n.page,this.basicPageMessage=`Current page: ${n.page} of 20`},handleBorderedPageChange(n){this.borderedPage=n.page},handleNoFirstLastPageChange(n){this.noFirstLastPage=n.page},handleOffset2PageChange(n){this.offset2Page=n.page},handleOffset1PageChange(n){this.offset1Page=n.page},handleSpanishPageChange(n){this.spanishPage=n.page},handleSmallPageChange(n){this.smallPage=n.page},handleLargePageChange(n){this.largePage=n.page},handleCustomPageChange(n){this.customPage=n.page},handleMonochromeCustomPageChange(n){this.monochromeCustomPage=n.page}}},hs={class:"stacked-mobile mbe4"},ps={key:0,style:{margin:"0",padding:"0","font-size":"var(--ag-font-size-sm)",color:"var(--ag-text-secondary)"}},os={class:"stacked-mobile mbe4"},rs={key:0,style:{margin:"0",padding:"0","font-size":"var(--ag-font-size-sm)",color:"var(--ag-text-secondary)"}},ks={class:"stacked-mobile mbe4"},gs={class:"stacked-mobile mbe4"},ds={class:"stacked-mobile mbe4"},Fs={class:"stacked-mobile mbe4"},cs={class:"stacked-mobile mbe4"},ys={class:"stacked-mobile mbe4"},us={class:"stacked-mobile mbe4"},ms={class:"stacked-mobile mbe4"},vs={class:"stacked-mobile mbe4"},Cs={class:"stacked-mobile mbe4"},fs=["innerHTML"];function bs(n,s,t,p,a,l){const e=E("VuePagination");return g(),d("section",null,[s[0]||(s[0]=i("div",{class:"mbe4"},[i("h2",null,"Basic Pagination")],-1)),i("div",hs,[h(e,{current:a.basicPage,"total-pages":20,onPageChange:l.handleBasicPageChange},null,8,["current","onPageChange"]),a.basicPageMessage?(g(),d("p",ps,A(a.basicPageMessage),1)):m("",!0)]),s[1]||(s[1]=i("div",{class:"mbe4"},[i("h2",null,"First Last Navigation Opt-In")],-1)),i("div",os,[h(e,{current:a.basicPageFirstLast,"total-pages":20,"first-last-navigation":!0,onPageChange:l.handleBasicPageChangeFirstLast},null,8,["current","onPageChange"]),a.basicPageMessageFirstLast?(g(),d("p",rs,A(a.basicPageMessageFirstLast),1)):m("",!0)]),s[2]||(s[2]=i("div",{class:"mbe4"},[i("h2",null,"Bordered Style")],-1)),i("div",ks,[h(e,{current:a.borderedPage,"total-pages":15,bordered:"",onPageChange:l.handleBorderedPageChange},null,8,["current","onPageChange"])]),s[3]||(s[3]=i("div",{class:"mbe4"},[i("h2",null,"Offset Comparison")],-1)),s[4]||(s[4]=i("p",null," Offset 2 (default) - shows 2 buttons on each side: ",-1)),i("div",gs,[h(e,{current:a.offset2Page,"total-pages":50,offset:2,onPageChange:l.handleOffset2PageChange},null,8,["current","onPageChange"])]),s[5]||(s[5]=i("p",{style:{margin:"1rem 0 0.5rem","font-size":"0.875rem",color:"var(--ag-text-secondary)"}}," Offset 1 - shows 1 button on each side: ",-1)),i("div",ds,[h(e,{current:a.offset1Page,"total-pages":50,offset:1,onPageChange:l.handleOffset1PageChange},null,8,["current","onPageChange"])]),s[6]||(s[6]=i("div",{class:"mbe4"},[i("h2",null,"Alignment Options")],-1)),s[7]||(s[7]=i("p",null," Justify 'start', 'center', and 'end' respectively: ",-1)),i("div",Fs,[h(e,{current:1,"total-pages":10,justify:"start"})]),i("div",cs,[h(e,{current:1,"total-pages":10,justify:"center"})]),i("div",ys,[h(e,{current:1,"total-pages":10,justify:"end"})]),s[8]||(s[8]=i("div",{class:"mbe4"},[i("h2",null,"Custom Navigation Labels (Spanish)")],-1)),i("div",us,[h(e,{current:a.spanishPage,"total-pages":10,"first-last-navigation":!0,"navigation-labels":{first:"Primera",previous:"Anterior",next:"Siguiente",last:"Última"},onPageChange:l.handleSpanishPageChange},null,8,["current","onPageChange"])]),s[9]||(s[9]=i("div",{class:"mbe4"},[i("h2",null,"Small Page Count")],-1)),s[10]||(s[10]=i("p",null," When there are few pages, all page numbers are shown: ",-1)),i("div",ms,[h(e,{current:a.smallPage,"total-pages":5,onPageChange:l.handleSmallPageChange},null,8,["current","onPageChange"])]),s[11]||(s[11]=i("div",{class:"mbe4"},[i("h2",null,"Large Page Count")],-1)),s[12]||(s[12]=i("p",null," With many pages, ellipsis (...) indicates skipped pages: ",-1)),i("div",vs,[h(e,{current:a.largePage,"total-pages":100,onPageChange:l.handleLargePageChange},null,8,["current","onPageChange"])]),s[13]||(s[13]=i("div",{class:"mbe4"},[i("h2",null,"CSS Shadow Parts Customization (Monochrome)")],-1)),i("div",Cs,[i("div",{innerHTML:a.monochromeCustomPaginationStyles},null,8,fs),h(e,{class:"monochrome-custom-pagination",current:a.monochromeCustomPage,"total-pages":10,onPageChange:l.handleMonochromeCustomPageChange},null,8,["current","onPageChange"])])])}const Bs=O(ls,[["render",bs]]),Es={name:"ContentPaginationExamples",components:{VueContentPagination:es,ChevronLeft:J,ChevronRight:Y,ChevronUp:K},data(){return{navigationMessage:null,navigationMessageNoHref:null,monochromeCustomContentPaginationStyles:`
        <style>
          .monochrome-custom-content-pagination::part(ag-content-pagination-container) {
            padding: 1.5rem;
            background: #000000;
            border-radius: 12px;
          }
          .monochrome-custom-content-pagination::part(ag-content-pagination-parent) {
            border-radius: 8px;
            transition: all 0.2s ease;
            padding: 0;
          }
          .monochrome-custom-content-pagination::part(ag-content-pagination-parent):hover {
            font-weight: 700;
            text-decoration: underline;
            text-underline-offset: 3px;
            transform: translateY(-1px);
          }
          .monochrome-custom-content-pagination::part(ag-content-pagination-link) {
            padding: var(--ag-space-3) var(--ag-space-4);
            background: transparent;
            color: #ffffff;
            border-radius: 8px;
            transition: all 0.2s ease;
            font-weight: 400;
          }
          .monochrome-custom-content-pagination::part(ag-content-pagination-link):hover {
            background: #1a1a1a;
            font-weight: 600;
            text-decoration: underline;
            text-underline-offset: 3px;
            transform: translateY(-2px);
          }
        </style>
      `}},methods:{handleNavigate(n){this.navigationMessage=`Clicked ${n.type}: "${n.item.title}"${n.item.href?` → ${n.item.href}`:" (no href)"}`,console.log("Navigate:",n)},handleNavigateNoHref(n){this.navigationMessageNoHref=`Clicked ${n.type}: "${n.item.title}" (no href provided)`,console.log("Navigate (no href):",n)}}},Ps={class:"stacked-mobile mbe4"},As={key:0,style:{margin:"0",padding:"0","font-size":"var(--ag-font-size-sm)",color:"var(--ag-text-secondary)"}},Ds={class:"stacked-mobile mbe4"},xs={key:0,style:{margin:"0",padding:"0","font-size":"var(--ag-font-size-sm)",color:"var(--ag-text-secondary)"}},qs={class:"stacked-mobile mbe4"},ws={class:"stacked-mobile mbe4"},Ns={class:"stacked-mobile mbe4"},Ss={class:"stacked-mobile mbe4"},Ls={class:"stacked-mobile mbe4"},$s={class:"stacked-mobile mbe4"},Ms={class:"stacked-mobile mbe4"},Os=["innerHTML"];function zs(n,s,t,p,a,l){const e=E("VueContentPagination"),C=E("ChevronLeft"),o=E("ChevronRight"),B=E("ChevronUp");return g(),d("section",null,[s[0]||(s[0]=i("div",{class:"mbe4"},[i("h2",null,"Basic Content Pagination")],-1)),i("div",Ps,[h(e,{previous:{title:"Introduction",href:"#examples-1"},next:{title:"Getting Started",href:"#examples-1"},parent:{title:"Documentation",href:"#examples-1"},onNavigate:l.handleNavigate},null,8,["onNavigate"]),a.navigationMessage?(g(),d("p",As,A(a.navigationMessage),1)):m("",!0)]),s[1]||(s[1]=i("div",{class:"mbe4"},[i("h2",null,"Without hrefs (navigate event only)")],-1)),s[2]||(s[2]=i("p",null," Links without href still fire navigate events: ",-1)),i("div",Ds,[h(e,{previous:{title:"Introduction"},next:{title:"Getting Started"},parent:{title:"Documentation"},onNavigate:l.handleNavigateNoHref},null,8,["onNavigate"]),a.navigationMessageNoHref?(g(),d("p",xs,A(a.navigationMessageNoHref),1)):m("",!0)]),s[3]||(s[3]=i("div",{class:"mbe4"},[i("h2",null,"Previous and Next Only")],-1)),s[4]||(s[4]=i("p",null," Omit parent link for simpler sequential navigation: ",-1)),i("div",qs,[h(e,{previous:{title:"Chapter 1: Basics",href:"#examples-1"},next:{title:"Chapter 3: Advanced",href:"#examples-1"}})]),s[5]||(s[5]=i("div",{class:"mbe4"},[i("h2",null,"Parent Only")],-1)),s[6]||(s[6]=i("p",null," Show only the parent/overview link: ",-1)),i("div",ws,[h(e,{parent:{title:"Back to Documentation",href:"#examples-1"}})]),s[7]||(s[7]=i("div",{class:"mbe4"},[i("h2",null,"Bordered Style")],-1)),i("div",Ns,[h(e,{previous:{title:"Installation",href:"#examples-1"},next:{title:"Configuration",href:"#examples-1"},parent:{title:"Guides",href:"#examples-1"},bordered:""})]),s[8]||(s[8]=i("div",{class:"mbe4"},[i("h2",null,"Custom Icons")],-1)),s[9]||(s[9]=i("p",null," Override default icons using slots: ",-1)),i("div",Ss,[h(e,{previous:{title:"Prev Page",href:"#examples-1"},next:{title:"Next Page",href:"#examples-1"},parent:{title:"Overview",href:"#examples-1"}},{"previous-icon":F(()=>[h(C,{size:20})]),"next-icon":F(()=>[h(o,{size:20})]),"parent-icon":F(()=>[h(B,{size:20})]),_:1})]),s[10]||(s[10]=i("div",{class:"mbe4"},[i("h2",null,"Only Next")],-1)),s[11]||(s[11]=i("p",null," First page scenario - only show next link: ",-1)),i("div",Ls,[h(e,{next:{title:"Getting Started",href:"#examples-1"},parent:{title:"Documentation",href:"#examples-1"}})]),s[12]||(s[12]=i("div",{class:"mbe4"},[i("h2",null,"Only Previous")],-1)),s[13]||(s[13]=i("p",null," Last page scenario - only show previous link: ",-1)),i("div",$s,[h(e,{previous:{title:"Deployment",href:"#examples-1"},parent:{title:"Documentation",href:"#examples-1"}})]),s[14]||(s[14]=i("div",{class:"mbe4"},[i("h2",null,"CSS Shadow Parts Customization (Monochrome)")],-1)),i("div",Ms,[i("div",{innerHTML:a.monochromeCustomContentPaginationStyles},null,8,Os),h(e,{class:"monochrome-custom-content-pagination",previous:{title:"Introduction",href:"#examples-1"},next:{title:"Getting Started",href:"#examples-1"},parent:{title:"Documentation",href:"#examples-1"}},{"previous-icon":F(()=>[h(C,{size:20})]),"next-icon":F(()=>[h(o,{size:20})]),"parent-icon":F(()=>[h(B,{size:20})]),_:1})])])}const Rs=O(Es,[["render",zs]]);class V extends R{constructor(){super(),this.basicPageFirstLast=5,this.basicPage=5,this.basicPageMessage=null,this.basicPageMessageFirstLast=null,this.borderedPage=3,this.offset2Page=25,this.offset1Page=25,this.spanishPage=1,this.smallPage=3,this.largePage=50,this.monochromeCustomPage=5}createRenderRoot(){return this}handleBasicPageChangeFirstLast(s){this.basicPageFirstLast=s.detail.page,this.basicPageMessageFirstLast=`Current page: ${s.detail.page} of 20`}handleBasicPageChange(s){this.basicPage=s.detail.page,this.basicPageMessage=`Current page: ${s.detail.page} of 20`}handleBorderedPageChange(s){this.borderedPage=s.detail.page}handleOffset2PageChange(s){this.offset2Page=s.detail.page}handleOffset1PageChange(s){this.offset1Page=s.detail.page}handleSpanishPageChange(s){this.spanishPage=s.detail.page}handleSmallPageChange(s){this.smallPage=s.detail.page}handleLargePageChange(s){this.largePage=s.detail.page}handleMonochromeCustomPageChange(s){this.monochromeCustomPage=s.detail.page}render(){return b`
      <section>
        <div class="mbe4">
          <h2>Basic Pagination</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=${this.basicPage}
            total-pages="20"
            @page-change=${this.handleBasicPageChange}
          ></ag-pagination>
          ${this.basicPageMessage?b`
            <p style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);">
              ${this.basicPageMessage}
            </p>
          `:""}
        </div>

        <div class="mbe4">
          <h2>First Last Navigation Opt-In</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=${this.basicPageFirstLast}
            total-pages="20"
            first-last-navigation
            @page-change=${this.handleBasicPageChangeFirstLast}
          ></ag-pagination>
          ${this.basicPageMessageFirstLast?b`
            <p style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);">
              ${this.basicPageMessageFirstLast}
            </p>
          `:""}
        </div>

        <div class="mbe4">
          <h2>Bordered Style</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=${this.borderedPage}
            total-pages="15"
            bordered
            @page-change=${this.handleBorderedPageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Offset Comparison</h2>
        </div>
        <p>
          Offset 2 (default) - shows 2 buttons on each side:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=${this.offset2Page}
            total-pages="50"
            offset="2"
            @page-change=${this.handleOffset2PageChange}
          ></ag-pagination>
        </div>
        <p style="margin: 1rem 0 0.5rem; font-size: 0.875rem; color: var(--ag-text-secondary);">
          Offset 1 - shows 1 button on each side:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=${this.offset1Page}
            total-pages="50"
            offset="1"
            @page-change=${this.handleOffset1PageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Alignment Options</h2>
        </div>
        <p>
          Justify 'start', 'center', and 'end' respectively:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current="1"
            total-pages="10"
            justify="start"
          ></ag-pagination>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current="1"
            total-pages="10"
            justify="center"
          ></ag-pagination>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current="1"
            total-pages="10"
            justify="end"
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Custom Navigation Labels (Spanish)</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=${this.spanishPage}
            total-pages="10"
            first-last-navigation
            navigation-labels='{"first":"Primera","previous":"Anterior","next":"Siguiente","last":"Última"}'
            @page-change=${this.handleSpanishPageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Small Page Count</h2>
        </div>
        <p>
          When there are few pages, all page numbers are shown:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=${this.smallPage}
            total-pages="5"
            @page-change=${this.handleSmallPageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Large Page Count</h2>
        </div>
        <p>
          With many pages, ellipsis (...) indicates skipped pages:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=${this.largePage}
            total-pages="100"
            @page-change=${this.handleLargePageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>CSS Shadow Parts Customization (Monochrome)</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            class="monochrome-custom-pagination"
            current=${this.monochromeCustomPage}
            total-pages="10"
            @page-change=${this.handleMonochromeCustomPageChange}
          ></ag-pagination>
        </div>
      </section>

      <style>
        .monochrome-custom-pagination::part(ag-pagination-container) {
          padding: 1rem;
          background: #000000;
          border-radius: 12px;
        }
        .monochrome-custom-pagination::part(ag-pagination) {
          gap: 0.25rem;
        }
        .monochrome-custom-pagination::part(ag-pagination-button) {
          min-width: 2.5rem;
          height: 2.5rem;
          background: transparent;
          color: #ffffff;
          border: 1px solid #404040;
          font-weight: 400;
          transition: all 0.2s ease;
        }
        .monochrome-custom-pagination::part(ag-pagination-button):hover:not(:disabled) {
          background: #1a1a1a;
          border-color: #ffffff;
          font-weight: 600;
          transform: translateY(-1px);
        }
        .monochrome-custom-pagination .pagination-item-active .pagination-button {
          background: #ffffff !important;
          color: #000000 !important;
          font-weight: 600;
          border-color: #ffffff;
        }
        .monochrome-custom-pagination::part(ag-pagination-button):disabled {
          background: transparent;
          color: #404040;
          border-color: #262626;
        }
      </style>
    `}}D(V,"properties",{basicPageFirstLast:{type:Number},basicPage:{type:Number},basicPageMessage:{type:String},basicPageMessageFirstLast:{type:String},borderedPage:{type:Number},offset2Page:{type:Number},offset1Page:{type:Number},spanishPage:{type:Number},smallPage:{type:Number},largePage:{type:Number},monochromeCustomPage:{type:Number}});customElements.define("pagination-lit-examples",V);class j extends R{constructor(){super(),this.navigationMessage=null,this.navigationMessageNoHref=null}createRenderRoot(){return this}handleNavigate(s){this.navigationMessage=`Clicked ${s.detail.type}: "${s.detail.item.title}"${s.detail.item.href?` → ${s.detail.item.href}`:" (no href)"}`,console.log("Navigate:",s.detail)}handleNavigateNoHref(s){this.navigationMessageNoHref=`Clicked ${s.detail.type}: "${s.detail.item.title}" (no href provided)`,console.log("Navigate (no href):",s.detail)}render(){return b`
      <section>
        <div class="mbe4">
          <h2>Basic Content Pagination</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Introduction","href":"#examples-1"}'
            next='{"title":"Getting Started","href":"#examples-1"}'
            parent='{"title":"Documentation","href":"#examples-1"}'
            @navigate=${this.handleNavigate}
          ></ag-content-pagination>
          ${this.navigationMessage?b`
            <p style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);">
              ${this.navigationMessage}
            </p>
          `:""}
        </div>

        <div class="mbe4">
          <h2>Without hrefs (navigate event only)</h2>
        </div>
        <p>
          Links without href still fire navigate events:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Introduction"}'
            next='{"title":"Getting Started"}'
            parent='{"title":"Documentation"}'
            @navigate=${this.handleNavigateNoHref}
          ></ag-content-pagination>
          ${this.navigationMessageNoHref?b`
            <p style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);">
              ${this.navigationMessageNoHref}
            </p>
          `:""}
        </div>

        <div class="mbe4">
          <h2>Previous and Next Only</h2>
        </div>
        <p>
          Omit parent link for simpler sequential navigation:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Chapter 1: Basics","href":"#examples-1"}'
            next='{"title":"Chapter 3: Advanced","href":"#examples-1"}'
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Parent Only</h2>
        </div>
        <p>
          Show only the parent/overview link:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            parent='{"title":"Back to Documentation","href":"#examples-1"}'
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Bordered Style</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Installation","href":"#examples-1"}'
            next='{"title":"Configuration","href":"#examples-1"}'
            parent='{"title":"Guides","href":"#examples-1"}'
            bordered
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Custom Icons</h2>
        </div>
        <p>
          Override default icons using slots:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Prev Page","href":"#examples-1"}'
            next='{"title":"Next Page","href":"#examples-1"}'
            parent='{"title":"Overview","href":"#examples-1"}'
          >
            <span slot="previous-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </span>
            <span slot="next-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>
            <span slot="parent-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
            </span>
          </ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Only Next</h2>
        </div>
        <p>
          First page scenario - only show next link:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            next='{"title":"Getting Started","href":"#examples-1"}'
            parent='{"title":"Documentation","href":"#examples-1"}'
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Only Previous</h2>
        </div>
        <p>
          Last page scenario - only show previous link:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Deployment","href":"#examples-1"}'
            parent='{"title":"Documentation","href":"#examples-1"}'
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>CSS Shadow Parts Customization (Monochrome)</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            class="monochrome-custom-content-pagination"
            previous='{"title":"Introduction","href":"#examples-1"}'
            next='{"title":"Getting Started","href":"#examples-1"}'
            parent='{"title":"Documentation","href":"#examples-1"}'
          >
            <span slot="previous-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </span>
            <span slot="next-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>
            <span slot="parent-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
            </span>
          </ag-content-pagination>
        </div>
      </section>

      <style>
        .monochrome-custom-content-pagination::part(ag-content-pagination-container) {
          padding: 1.5rem;
          background: #000000;
          border-radius: 12px;
        }
        .monochrome-custom-content-pagination::part(ag-content-pagination-parent) {
          border-radius: 8px;
          transition: all 0.2s ease;
          padding: 0;
        }
        .monochrome-custom-content-pagination::part(ag-content-pagination-parent):hover {
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 3px;
          transform: translateY(-1px);
        }
        .monochrome-custom-content-pagination::part(ag-content-pagination-link) {
          padding: var(--ag-space-3) var(--ag-space-4);
          background: transparent;
          color: #ffffff;
          border-radius: 8px;
          transition: all 0.2s ease;
          font-weight: 400;
        }
        .monochrome-custom-content-pagination::part(ag-content-pagination-link):hover {
          background: #1a1a1a;
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 3px;
          transform: translateY(-2px);
        }
      </style>
    `}}D(j,"properties",{navigationMessage:{type:String},navigationMessageNoHref:{type:String}});customElements.define("content-pagination-lit-examples",j);const _s=`<template>
  <section>
    <div class="mbe4">
      <h2>Basic Pagination</h2>
    </div>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="basicPage"
        :total-pages="20"
        @page-change="handleBasicPageChange"
      />
      <p
        v-if="basicPageMessage"
        style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);"
      >
        {{ basicPageMessage }}
      </p>
    </div>

    <div class="mbe4">
      <h2>First Last Navigation Opt-In</h2>
    </div>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="basicPageFirstLast"
        :total-pages="20"
        :first-last-navigation="true"
        @page-change="handleBasicPageChangeFirstLast"
      />
      <p
        v-if="basicPageMessageFirstLast"
        style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);"
      >
        {{ basicPageMessageFirstLast }}
      </p>
    </div>

    <div class="mbe4">
      <h2>Bordered Style</h2>
    </div>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="borderedPage"
        :total-pages="15"
        bordered
        @page-change="handleBorderedPageChange"
      />
    </div>
    <div class="mbe4">
      <h2>Offset Comparison</h2>
    </div>
    <p>
      Offset 2 (default) - shows 2 buttons on each side:
    </p>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="offset2Page"
        :total-pages="50"
        :offset="2"
        @page-change="handleOffset2PageChange"
      />
    </div>
    <p style="margin: 1rem 0 0.5rem; font-size: 0.875rem; color: var(--ag-text-secondary);">
      Offset 1 - shows 1 button on each side:
    </p>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="offset1Page"
        :total-pages="50"
        :offset="1"
        @page-change="handleOffset1PageChange"
      />
    </div>

    <div class="mbe4">
      <h2>Alignment Options</h2>
    </div>
    <p>
      Justify 'start', 'center', and 'end' respectively:
    </p>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="1"
        :total-pages="10"
        justify="start"
      />
    </div>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="1"
        :total-pages="10"
        justify="center"
      />
    </div>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="1"
        :total-pages="10"
        justify="end"
      />
    </div>

    <div class="mbe4">
      <h2>Custom Navigation Labels (Spanish)</h2>
    </div>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="spanishPage"
        :total-pages="10"
        :first-last-navigation="true"
        :navigation-labels="{
          first: 'Primera',
          previous: 'Anterior',
          next: 'Siguiente',
          last: 'Última'
        }"
        @page-change="handleSpanishPageChange"
      />
    </div>

    <div class="mbe4">
      <h2>Small Page Count</h2>
    </div>
    <p>
      When there are few pages, all page numbers are shown:
    </p>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="smallPage"
        :total-pages="5"
        @page-change="handleSmallPageChange"
      />
    </div>

    <div class="mbe4">
      <h2>Large Page Count</h2>
    </div>
    <p>
      With many pages, ellipsis (...) indicates skipped pages:
    </p>
    <div class="stacked-mobile mbe4">
      <VuePagination
        :current="largePage"
        :total-pages="100"
        @page-change="handleLargePageChange"
      />
    </div>

    <div class="mbe4">
      <h2>CSS Shadow Parts Customization (Monochrome)</h2>
    </div>
    <div class="stacked-mobile mbe4">
      <div v-html="monochromeCustomPaginationStyles"></div>
      <VuePagination
        class="monochrome-custom-pagination"
        :current="monochromeCustomPage"
        :total-pages="10"
        @page-change="handleMonochromeCustomPageChange"
      />
    </div>
  </section>
</template>

<script>
import { VuePagination } from "agnosticui-core/pagination/vue";

export default {
  name: "PaginationExamples",
  components: {
    VuePagination,
  },
  data() {
    return {
      basicPageFirstLast: 5,
      basicPage: 5,
      basicPageMessage: null,
      basicPageMessageFirstLast: null,
      borderedPage: 3,
      noFirstLastPage: 5,
      offset2Page: 25,
      offset1Page: 25,
      spanishPage: 1,
      smallPage: 3,
      largePage: 50,
      customPage: 5,
      monochromeCustomPage: 5,
      monochromeCustomPaginationStyles: \`
        <style>
          .monochrome-custom-pagination::part(ag-pagination-container) {
            padding: 1rem;
            background: #000000;
            border-radius: 12px;
          }
          .monochrome-custom-pagination::part(ag-pagination) {
            gap: 0.25rem;
          }
          .monochrome-custom-pagination::part(ag-pagination-button) {
            min-width: 2.5rem;
            height: 2.5rem;
            background: transparent;
            color: #ffffff;
            border: 1px solid #404040;
            font-weight: 400;
            transition: all 0.2s ease;
          }
          .monochrome-custom-pagination::part(ag-pagination-button):hover:not(:disabled) {
            background: #1a1a1a;
            border-color: #ffffff;
            font-weight: 600;
            transform: translateY(-1px);
          }
          .monochrome-custom-pagination .pagination-item-active .pagination-button {
            background: #ffffff !important;
            color: #000000 !important;
            font-weight: 600;
            border-color: #ffffff;
          }
          .monochrome-custom-pagination::part(ag-pagination-button):disabled {
            background: transparent;
            color: #404040;
            border-color: #262626;
          }
        </style>
      \`,
    };
  },
  methods: {
    handleBasicPageChangeFirstLast(detail) {
      this.basicPageFirstLast = detail.page;
      this.basicPageMessageFirstLast = \`Current page: \${detail.page} of 20\`;
    },
    handleBasicPageChange(detail) {
      this.basicPage = detail.page;
      this.basicPageMessage = \`Current page: \${detail.page} of 20\`;
    },
    handleBorderedPageChange(detail) {
      this.borderedPage = detail.page;
    },
    handleNoFirstLastPageChange(detail) {
      this.noFirstLastPage = detail.page;
    },
    handleOffset2PageChange(detail) {
      this.offset2Page = detail.page;
    },
    handleOffset1PageChange(detail) {
      this.offset1Page = detail.page;
    },
    handleSpanishPageChange(detail) {
      this.spanishPage = detail.page;
    },
    handleSmallPageChange(detail) {
      this.smallPage = detail.page;
    },
    handleLargePageChange(detail) {
      this.largePage = detail.page;
    },
    handleCustomPageChange(detail) {
      this.customPage = detail.page;
    },
    handleMonochromeCustomPageChange(detail) {
      this.monochromeCustomPage = detail.page;
    },
  },
};
<\/script>
`,Is=`import { LitElement, html } from 'lit';
import 'agnosticui-core/pagination';

export class PaginationLitExamples extends LitElement {
  static properties = {
    basicPageFirstLast: { type: Number },
    basicPage: { type: Number },
    basicPageMessage: { type: String },
    basicPageMessageFirstLast: { type: String },
    borderedPage: { type: Number },
    offset2Page: { type: Number },
    offset1Page: { type: Number },
    spanishPage: { type: Number },
    smallPage: { type: Number },
    largePage: { type: Number },
    monochromeCustomPage: { type: Number }
  };

  constructor() {
    super();
    this.basicPageFirstLast = 5;
    this.basicPage = 5;
    this.basicPageMessage = null;
    this.basicPageMessageFirstLast = null;
    this.borderedPage = 3;
    this.offset2Page = 25;
    this.offset1Page = 25;
    this.spanishPage = 1;
    this.smallPage = 3;
    this.largePage = 50;
    this.monochromeCustomPage = 5;
  }

  // Render in light DOM to access global utility classes
  createRenderRoot() {
    return this;
  }

  handleBasicPageChangeFirstLast(e) {
    this.basicPageFirstLast = e.detail.page;
    this.basicPageMessageFirstLast = \`Current page: \${e.detail.page} of 20\`;
  }

  handleBasicPageChange(e) {
    this.basicPage = e.detail.page;
    this.basicPageMessage = \`Current page: \${e.detail.page} of 20\`;
  }

  handleBorderedPageChange(e) {
    this.borderedPage = e.detail.page;
  }

  handleOffset2PageChange(e) {
    this.offset2Page = e.detail.page;
  }

  handleOffset1PageChange(e) {
    this.offset1Page = e.detail.page;
  }

  handleSpanishPageChange(e) {
    this.spanishPage = e.detail.page;
  }

  handleSmallPageChange(e) {
    this.smallPage = e.detail.page;
  }

  handleLargePageChange(e) {
    this.largePage = e.detail.page;
  }

  handleMonochromeCustomPageChange(e) {
    this.monochromeCustomPage = e.detail.page;
  }

  render() {
    return html\`
      <section>
        <div class="mbe4">
          <h2>Basic Pagination</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=\${this.basicPage}
            total-pages="20"
            @page-change=\${this.handleBasicPageChange}
          ></ag-pagination>
          \${this.basicPageMessage ? html\`
            <p style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);">
              \${this.basicPageMessage}
            </p>
          \` : ''}
        </div>

        <div class="mbe4">
          <h2>First Last Navigation Opt-In</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=\${this.basicPageFirstLast}
            total-pages="20"
            first-last-navigation
            @page-change=\${this.handleBasicPageChangeFirstLast}
          ></ag-pagination>
          \${this.basicPageMessageFirstLast ? html\`
            <p style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);">
              \${this.basicPageMessageFirstLast}
            </p>
          \` : ''}
        </div>

        <div class="mbe4">
          <h2>Bordered Style</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=\${this.borderedPage}
            total-pages="15"
            bordered
            @page-change=\${this.handleBorderedPageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Offset Comparison</h2>
        </div>
        <p>
          Offset 2 (default) - shows 2 buttons on each side:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=\${this.offset2Page}
            total-pages="50"
            offset="2"
            @page-change=\${this.handleOffset2PageChange}
          ></ag-pagination>
        </div>
        <p style="margin: 1rem 0 0.5rem; font-size: 0.875rem; color: var(--ag-text-secondary);">
          Offset 1 - shows 1 button on each side:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=\${this.offset1Page}
            total-pages="50"
            offset="1"
            @page-change=\${this.handleOffset1PageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Alignment Options</h2>
        </div>
        <p>
          Justify 'start', 'center', and 'end' respectively:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current="1"
            total-pages="10"
            justify="start"
          ></ag-pagination>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current="1"
            total-pages="10"
            justify="center"
          ></ag-pagination>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current="1"
            total-pages="10"
            justify="end"
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Custom Navigation Labels (Spanish)</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=\${this.spanishPage}
            total-pages="10"
            first-last-navigation
            navigation-labels='{"first":"Primera","previous":"Anterior","next":"Siguiente","last":"Última"}'
            @page-change=\${this.handleSpanishPageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Small Page Count</h2>
        </div>
        <p>
          When there are few pages, all page numbers are shown:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=\${this.smallPage}
            total-pages="5"
            @page-change=\${this.handleSmallPageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>Large Page Count</h2>
        </div>
        <p>
          With many pages, ellipsis (...) indicates skipped pages:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            current=\${this.largePage}
            total-pages="100"
            @page-change=\${this.handleLargePageChange}
          ></ag-pagination>
        </div>

        <div class="mbe4">
          <h2>CSS Shadow Parts Customization (Monochrome)</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-pagination
            class="monochrome-custom-pagination"
            current=\${this.monochromeCustomPage}
            total-pages="10"
            @page-change=\${this.handleMonochromeCustomPageChange}
          ></ag-pagination>
        </div>
      </section>

      <style>
        .monochrome-custom-pagination::part(ag-pagination-container) {
          padding: 1rem;
          background: #000000;
          border-radius: 12px;
        }
        .monochrome-custom-pagination::part(ag-pagination) {
          gap: 0.25rem;
        }
        .monochrome-custom-pagination::part(ag-pagination-button) {
          min-width: 2.5rem;
          height: 2.5rem;
          background: transparent;
          color: #ffffff;
          border: 1px solid #404040;
          font-weight: 400;
          transition: all 0.2s ease;
        }
        .monochrome-custom-pagination::part(ag-pagination-button):hover:not(:disabled) {
          background: #1a1a1a;
          border-color: #ffffff;
          font-weight: 600;
          transform: translateY(-1px);
        }
        .monochrome-custom-pagination .pagination-item-active .pagination-button {
          background: #ffffff !important;
          color: #000000 !important;
          font-weight: 600;
          border-color: #ffffff;
        }
        .monochrome-custom-pagination::part(ag-pagination-button):disabled {
          background: transparent;
          color: #404040;
          border-color: #262626;
        }
      </style>
    \`;
  }
}

// Register the custom element
customElements.define('pagination-lit-examples', PaginationLitExamples);
`,Vs=`import { useState } from "react";
import { ReactPagination } from "agnosticui-core/pagination/react";

export default function PaginationReactExamples() {
  const [basicPageFirstLast, setBasicPageFirstLast] = useState(5);
  const [basicPage, setBasicPage] = useState(5);
  const [basicPageMessage, setBasicPageMessage] = useState(null);
  const [basicPageMessageFirstLast, setBasicPageMessageFirstLast] = useState(null);
  const [borderedPage, setBorderedPage] = useState(3);
  const [offset2Page, setOffset2Page] = useState(25);
  const [offset1Page, setOffset1Page] = useState(25);
  const [spanishPage, setSpanishPage] = useState(1);
  const [smallPage, setSmallPage] = useState(3);
  const [largePage, setLargePage] = useState(50);
  const [monochromeCustomPage, setMonochromeCustomPage] = useState(5);

  const handleBasicPageChangeFirstLast = (event) => {
    setBasicPageFirstLast(event.detail.page);
    setBasicPageMessageFirstLast(\`Current page: \${event.detail.page} of 20\`);
  };

  const handleBasicPageChange = (event) => {
    setBasicPage(event.detail.page);
    setBasicPageMessage(\`Current page: \${event.detail.page} of 20\`);
  };

  const handleBorderedPageChange = (event) => {
    setBorderedPage(event.detail.page);
  };

  const handleOffset2PageChange = (event) => {
    setOffset2Page(event.detail.page);
  };

  const handleOffset1PageChange = (event) => {
    setOffset1Page(event.detail.page);
  };

  const handleSpanishPageChange = (event) => {
    setSpanishPage(event.detail.page);
  };

  const handleSmallPageChange = (event) => {
    setSmallPage(event.detail.page);
  };

  const handleLargePageChange = (event) => {
    setLargePage(event.detail.page);
  };

  const handleMonochromeCustomPageChange = (event) => {
    setMonochromeCustomPage(event.detail.page);
  };

  return (
    <section>
      <div className="mbe4">
        <h2>Basic Pagination</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPagination
          current={basicPage}
          totalPages={20}
          onPageChange={handleBasicPageChange}
        />
        {basicPageMessage && (
          <p style={{ margin: 0, padding: 0, fontSize: "var(--ag-font-size-sm)", color: "var(--ag-text-secondary)" }}>
            {basicPageMessage}
          </p>
        )}
      </div>

      <div className="mbe4">
        <h2>First Last Navigation Opt-In</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPagination
          current={basicPageFirstLast}
          totalPages={20}
          firstLastNavigation={true}
          onPageChange={handleBasicPageChangeFirstLast}
        />
        {basicPageMessageFirstLast && (
          <p style={{ margin: 0, padding: 0, fontSize: "var(--ag-font-size-sm)", color: "var(--ag-text-secondary)" }}>
            {basicPageMessageFirstLast}
          </p>
        )}
      </div>

      <div className="mbe4">
        <h2>Bordered Style</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPagination
          current={borderedPage}
          totalPages={15}
          bordered
          onPageChange={handleBorderedPageChange}
        />
      </div>

      <div className="mbe4">
        <h2>Offset Comparison</h2>
      </div>
      <p>Offset 2 (default) - shows 2 buttons on each side:</p>
      <div className="stacked-mobile mbe4">
        <ReactPagination
          current={offset2Page}
          totalPages={50}
          offset={2}
          onPageChange={handleOffset2PageChange}
        />
      </div>
      <p style={{ margin: "1rem 0 0.5rem", fontSize: "0.875rem", color: "var(--ag-text-secondary)" }}>
        Offset 1 - shows 1 button on each side:
      </p>
      <div className="stacked-mobile mbe4">
        <ReactPagination
          current={offset1Page}
          totalPages={50}
          offset={1}
          onPageChange={handleOffset1PageChange}
        />
      </div>

      <div className="mbe4">
        <h2>Alignment Options</h2>
      </div>
      <p>Justify 'start', 'center', and 'end' respectively:</p>
      <div className="stacked-mobile mbe4">
        <ReactPagination current={1} totalPages={10} justify="start" />
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPagination current={1} totalPages={10} justify="center" />
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPagination current={1} totalPages={10} justify="end" />
      </div>

      <div className="mbe4">
        <h2>Custom Navigation Labels (Spanish)</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPagination
          current={spanishPage}
          totalPages={10}
          firstLastNavigation={true}
          navigationLabels={{
            first: "Primera",
            previous: "Anterior",
            next: "Siguiente",
            last: "Última",
          }}
          onPageChange={handleSpanishPageChange}
        />
      </div>

      <div className="mbe4">
        <h2>Small Page Count</h2>
      </div>
      <p>When there are few pages, all page numbers are shown:</p>
      <div className="stacked-mobile mbe4">
        <ReactPagination
          current={smallPage}
          totalPages={5}
          onPageChange={handleSmallPageChange}
        />
      </div>

      <div className="mbe4">
        <h2>Large Page Count</h2>
      </div>
      <p>With many pages, ellipsis (...) indicates skipped pages:</p>
      <div className="stacked-mobile mbe4">
        <ReactPagination
          current={largePage}
          totalPages={100}
          onPageChange={handleLargePageChange}
        />
      </div>

      <div className="mbe4">
        <h2>CSS Shadow Parts Customization (Monochrome)</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPagination
          className="monochrome-custom-pagination"
          current={monochromeCustomPage}
          totalPages={10}
          onPageChange={handleMonochromeCustomPageChange}
        />
      </div>
    </section>
  );
}
`,js=`<template>
  <section>
    <div class="mbe4">
      <h2>Basic Content Pagination</h2>
    </div>
    <div class="stacked-mobile mbe4">
      <VueContentPagination
        :previous="{ title: 'Introduction', href: '#examples-1' }"
        :next="{ title: 'Getting Started', href: '#examples-1' }"
        :parent="{ title: 'Documentation', href: '#examples-1' }"
        @navigate="handleNavigate"
      />
      <p
        v-if="navigationMessage"
        style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);"
      >
        {{ navigationMessage }}
      </p>
    </div>

    <div class="mbe4">
      <h2>Without hrefs (navigate event only)</h2>
    </div>
    <p>
      Links without href still fire navigate events:
    </p>
    <div class="stacked-mobile mbe4">
      <VueContentPagination
        :previous="{ title: 'Introduction' }"
        :next="{ title: 'Getting Started' }"
        :parent="{ title: 'Documentation' }"
        @navigate="handleNavigateNoHref"
      />
      <p
        v-if="navigationMessageNoHref"
        style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);"
      >
        {{ navigationMessageNoHref }}
      </p>
    </div>

    <div class="mbe4">
      <h2>Previous and Next Only</h2>
    </div>
    <p>
      Omit parent link for simpler sequential navigation:
    </p>
    <div class="stacked-mobile mbe4">
      <VueContentPagination
        :previous="{ title: 'Chapter 1: Basics', href: '#examples-1' }"
        :next="{ title: 'Chapter 3: Advanced', href: '#examples-1' }"
      />
    </div>

    <div class="mbe4">
      <h2>Parent Only</h2>
    </div>
    <p>
      Show only the parent/overview link:
    </p>
    <div class="stacked-mobile mbe4">
      <VueContentPagination :parent="{ title: 'Back to Documentation', href: '#examples-1' }" />
    </div>

    <div class="mbe4">
      <h2>Bordered Style</h2>
    </div>
    <div class="stacked-mobile mbe4">
      <VueContentPagination
        :previous="{ title: 'Installation', href: '#examples-1' }"
        :next="{ title: 'Configuration', href: '#examples-1' }"
        :parent="{ title: 'Guides', href: '#examples-1' }"
        bordered
      />
    </div>

    <div class="mbe4">
      <h2>Custom Icons</h2>
    </div>
    <p>
      Override default icons using slots:
    </p>
    <div class="stacked-mobile mbe4">
      <VueContentPagination
        :previous="{ title: 'Prev Page', href: '#examples-1' }"
        :next="{ title: 'Next Page', href: '#examples-1' }"
        :parent="{ title: 'Overview', href: '#examples-1' }"
      >
        <template #previous-icon>
          <ChevronLeft :size="20" />
        </template>
        <template #next-icon>
          <ChevronRight :size="20" />
        </template>
        <template #parent-icon>
          <ChevronUp :size="20" />
        </template>
      </VueContentPagination>
    </div>

    <div class="mbe4">
      <h2>Only Next</h2>
    </div>
    <p>
      First page scenario - only show next link:
    </p>
    <div class="stacked-mobile mbe4">
      <VueContentPagination
        :next="{ title: 'Getting Started', href: '#examples-1' }"
        :parent="{ title: 'Documentation', href: '#examples-1' }"
      />
    </div>

    <div class="mbe4">
      <h2>Only Previous</h2>
    </div>
    <p>
      Last page scenario - only show previous link:
    </p>
    <div class="stacked-mobile mbe4">
      <VueContentPagination
        :previous="{ title: 'Deployment', href: '#examples-1' }"
        :parent="{ title: 'Documentation', href: '#examples-1' }"
      />
    </div>

    <div class="mbe4">
      <h2>CSS Shadow Parts Customization (Monochrome)</h2>
    </div>
    <div class="stacked-mobile mbe4">
      <div v-html="monochromeCustomContentPaginationStyles"></div>
      <VueContentPagination
        class="monochrome-custom-content-pagination"
        :previous="{ title: 'Introduction', href: '#examples-1' }"
        :next="{ title: 'Getting Started', href: '#examples-1' }"
        :parent="{ title: 'Documentation', href: '#examples-1' }"
      >
        <template #previous-icon>
          <ChevronLeft :size="20" />
        </template>
        <template #next-icon>
          <ChevronRight :size="20" />
        </template>
        <template #parent-icon>
          <ChevronUp :size="20" />
        </template>
      </VueContentPagination>
    </div>
  </section>
</template>

<script>
import { VueContentPagination } from "agnosticui-core/content-pagination/vue";
import { ChevronLeft, ChevronRight, ChevronUp } from "lucide-vue-next";

export default {
  name: "ContentPaginationExamples",
  components: {
    VueContentPagination,
    ChevronLeft,
    ChevronRight,
    ChevronUp,
  },
  data() {
    return {
      navigationMessage: null,
      navigationMessageNoHref: null,
      monochromeCustomContentPaginationStyles: \`
        <style>
          .monochrome-custom-content-pagination::part(ag-content-pagination-container) {
            padding: 1.5rem;
            background: #000000;
            border-radius: 12px;
          }
          .monochrome-custom-content-pagination::part(ag-content-pagination-parent) {
            border-radius: 8px;
            transition: all 0.2s ease;
            padding: 0;
          }
          .monochrome-custom-content-pagination::part(ag-content-pagination-parent):hover {
            font-weight: 700;
            text-decoration: underline;
            text-underline-offset: 3px;
            transform: translateY(-1px);
          }
          .monochrome-custom-content-pagination::part(ag-content-pagination-link) {
            padding: var(--ag-space-3) var(--ag-space-4);
            background: transparent;
            color: #ffffff;
            border-radius: 8px;
            transition: all 0.2s ease;
            font-weight: 400;
          }
          .monochrome-custom-content-pagination::part(ag-content-pagination-link):hover {
            background: #1a1a1a;
            font-weight: 600;
            text-decoration: underline;
            text-underline-offset: 3px;
            transform: translateY(-2px);
          }
        </style>
      \`,
    };
  },
  methods: {
    handleNavigate(detail) {
      this.navigationMessage = \`Clicked \${detail.type}: "\${detail.item.title}"\${
        detail.item.href ? \` → \${detail.item.href}\` : " (no href)"
      }\`;
      // In a real app, you might do: this.$router.push(detail.item.href)
      console.log("Navigate:", detail);
    },
    handleNavigateNoHref(detail) {
      this.navigationMessageNoHref = \`Clicked \${detail.type}: "\${detail.item.title}" (no href provided)\`;
      // Custom navigation logic here
      console.log("Navigate (no href):", detail);
    },
  },
};
<\/script>
`,Ts=`import { LitElement, html } from 'lit';
import 'agnosticui-core/content-pagination';

export class ContentPaginationLitExamples extends LitElement {
  static properties = {
    navigationMessage: { type: String },
    navigationMessageNoHref: { type: String }
  };

  constructor() {
    super();
    this.navigationMessage = null;
    this.navigationMessageNoHref = null;
  }

  // Render in light DOM to access global utility classes
  createRenderRoot() {
    return this;
  }

  handleNavigate(e) {
    this.navigationMessage = \`Clicked \${e.detail.type}: "\${e.detail.item.title}"\${
      e.detail.item.href ? \` → \${e.detail.item.href}\` : " (no href)"
    }\`;
    console.log("Navigate:", e.detail);
  }

  handleNavigateNoHref(e) {
    this.navigationMessageNoHref = \`Clicked \${e.detail.type}: "\${e.detail.item.title}" (no href provided)\`;
    console.log("Navigate (no href):", e.detail);
  }

  render() {
    return html\`
      <section>
        <div class="mbe4">
          <h2>Basic Content Pagination</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Introduction","href":"#examples-1"}'
            next='{"title":"Getting Started","href":"#examples-1"}'
            parent='{"title":"Documentation","href":"#examples-1"}'
            @navigate=\${this.handleNavigate}
          ></ag-content-pagination>
          \${this.navigationMessage ? html\`
            <p style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);">
              \${this.navigationMessage}
            </p>
          \` : ''}
        </div>

        <div class="mbe4">
          <h2>Without hrefs (navigate event only)</h2>
        </div>
        <p>
          Links without href still fire navigate events:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Introduction"}'
            next='{"title":"Getting Started"}'
            parent='{"title":"Documentation"}'
            @navigate=\${this.handleNavigateNoHref}
          ></ag-content-pagination>
          \${this.navigationMessageNoHref ? html\`
            <p style="margin: 0; padding: 0; font-size: var(--ag-font-size-sm); color: var(--ag-text-secondary);">
              \${this.navigationMessageNoHref}
            </p>
          \` : ''}
        </div>

        <div class="mbe4">
          <h2>Previous and Next Only</h2>
        </div>
        <p>
          Omit parent link for simpler sequential navigation:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Chapter 1: Basics","href":"#examples-1"}'
            next='{"title":"Chapter 3: Advanced","href":"#examples-1"}'
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Parent Only</h2>
        </div>
        <p>
          Show only the parent/overview link:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            parent='{"title":"Back to Documentation","href":"#examples-1"}'
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Bordered Style</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Installation","href":"#examples-1"}'
            next='{"title":"Configuration","href":"#examples-1"}'
            parent='{"title":"Guides","href":"#examples-1"}'
            bordered
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Custom Icons</h2>
        </div>
        <p>
          Override default icons using slots:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Prev Page","href":"#examples-1"}'
            next='{"title":"Next Page","href":"#examples-1"}'
            parent='{"title":"Overview","href":"#examples-1"}'
          >
            <span slot="previous-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </span>
            <span slot="next-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>
            <span slot="parent-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
            </span>
          </ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Only Next</h2>
        </div>
        <p>
          First page scenario - only show next link:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            next='{"title":"Getting Started","href":"#examples-1"}'
            parent='{"title":"Documentation","href":"#examples-1"}'
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>Only Previous</h2>
        </div>
        <p>
          Last page scenario - only show previous link:
        </p>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            previous='{"title":"Deployment","href":"#examples-1"}'
            parent='{"title":"Documentation","href":"#examples-1"}'
          ></ag-content-pagination>
        </div>

        <div class="mbe4">
          <h2>CSS Shadow Parts Customization (Monochrome)</h2>
        </div>
        <div class="stacked-mobile mbe4">
          <ag-content-pagination
            class="monochrome-custom-content-pagination"
            previous='{"title":"Introduction","href":"#examples-1"}'
            next='{"title":"Getting Started","href":"#examples-1"}'
            parent='{"title":"Documentation","href":"#examples-1"}'
          >
            <span slot="previous-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </span>
            <span slot="next-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>
            <span slot="parent-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
            </span>
          </ag-content-pagination>
        </div>
      </section>

      <style>
        .monochrome-custom-content-pagination::part(ag-content-pagination-container) {
          padding: 1.5rem;
          background: #000000;
          border-radius: 12px;
        }
        .monochrome-custom-content-pagination::part(ag-content-pagination-parent) {
          border-radius: 8px;
          transition: all 0.2s ease;
          padding: 0;
        }
        .monochrome-custom-content-pagination::part(ag-content-pagination-parent):hover {
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 3px;
          transform: translateY(-1px);
        }
        .monochrome-custom-content-pagination::part(ag-content-pagination-link) {
          padding: var(--ag-space-3) var(--ag-space-4);
          background: transparent;
          color: #ffffff;
          border-radius: 8px;
          transition: all 0.2s ease;
          font-weight: 400;
        }
        .monochrome-custom-content-pagination::part(ag-content-pagination-link):hover {
          background: #1a1a1a;
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 3px;
          transform: translateY(-2px);
        }
      </style>
    \`;
  }
}

// Register the custom element
customElements.define('content-pagination-lit-examples', ContentPaginationLitExamples);
`,Hs=`import { useState } from "react";
import { ReactContentPagination } from "agnosticui-core/content-pagination/react";

// Simple SVG icon components
const ChevronLeft = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);

const ChevronRight = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const ChevronUp = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

export default function ContentPaginationReactExamples() {
  const [navigationMessage, setNavigationMessage] = useState(null);
  const [navigationMessageNoHref, setNavigationMessageNoHref] = useState(null);

  const handleNavigate = (event) => {
    setNavigationMessage(
      \`Clicked \${event.detail.type}: "\${event.detail.item.title}"\${
        event.detail.item.href ? \` → \${event.detail.item.href}\` : " (no href)"
      }\`
    );
    console.log("Navigate:", event.detail);
  };

  const handleNavigateNoHref = (event) => {
    setNavigationMessageNoHref(
      \`Clicked \${event.detail.type}: "\${event.detail.item.title}" (no href provided)\`
    );
    console.log("Navigate (no href):", event.detail);
  };

  return (
    <section>
      <div className="mbe4">
        <h2>Basic Content Pagination</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactContentPagination
          previous={{ title: "Introduction", href: "#examples-1" }}
          next={{ title: "Getting Started", href: "#examples-1" }}
          parent={{ title: "Documentation", href: "#examples-1" }}
          onNavigate={handleNavigate}
        />
        {navigationMessage && (
          <p style={{ margin: 0, padding: 0, fontSize: "var(--ag-font-size-sm)", color: "var(--ag-text-secondary)" }}>
            {navigationMessage}
          </p>
        )}
      </div>

      <div className="mbe4">
        <h2>Without hrefs (navigate event only)</h2>
      </div>
      <p>Links without href still fire navigate events:</p>
      <div className="stacked-mobile mbe4">
        <ReactContentPagination
          previous={{ title: "Introduction" }}
          next={{ title: "Getting Started" }}
          parent={{ title: "Documentation" }}
          onNavigate={handleNavigateNoHref}
        />
        {navigationMessageNoHref && (
          <p style={{ margin: 0, padding: 0, fontSize: "var(--ag-font-size-sm)", color: "var(--ag-text-secondary)" }}>
            {navigationMessageNoHref}
          </p>
        )}
      </div>

      <div className="mbe4">
        <h2>Previous and Next Only</h2>
      </div>
      <p>Omit parent link for simpler sequential navigation:</p>
      <div className="stacked-mobile mbe4">
        <ReactContentPagination
          previous={{ title: "Chapter 1: Basics", href: "#examples-1" }}
          next={{ title: "Chapter 3: Advanced", href: "#examples-1" }}
        />
      </div>

      <div className="mbe4">
        <h2>Parent Only</h2>
      </div>
      <p>Show only the parent/overview link:</p>
      <div className="stacked-mobile mbe4">
        <ReactContentPagination
          parent={{ title: "Back to Documentation", href: "#examples-1" }}
        />
      </div>

      <div className="mbe4">
        <h2>Bordered Style</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactContentPagination
          previous={{ title: "Installation", href: "#examples-1" }}
          next={{ title: "Configuration", href: "#examples-1" }}
          parent={{ title: "Guides", href: "#examples-1" }}
          bordered
        />
      </div>

      <div className="mbe4">
        <h2>Custom Icons</h2>
      </div>
      <p>Override default icons using slots:</p>
      <div className="stacked-mobile mbe4">
        <ReactContentPagination
          previous={{ title: "Prev Page", href: "#examples-1" }}
          next={{ title: "Next Page", href: "#examples-1" }}
          parent={{ title: "Overview", href: "#examples-1" }}
        >
          <ChevronLeft size={20} slot="previous-icon" />
          <ChevronRight size={20} slot="next-icon" />
          <ChevronUp size={20} slot="parent-icon" />
        </ReactContentPagination>
      </div>

      <div className="mbe4">
        <h2>Only Next</h2>
      </div>
      <p>First page scenario - only show next link:</p>
      <div className="stacked-mobile mbe4">
        <ReactContentPagination
          next={{ title: "Getting Started", href: "#examples-1" }}
          parent={{ title: "Documentation", href: "#examples-1" }}
        />
      </div>

      <div className="mbe4">
        <h2>Only Previous</h2>
      </div>
      <p>Last page scenario - only show previous link:</p>
      <div className="stacked-mobile mbe4">
        <ReactContentPagination
          previous={{ title: "Deployment", href: "#examples-1" }}
          parent={{ title: "Documentation", href: "#examples-1" }}
        />
      </div>

      <div className="mbe4">
        <h2>CSS Shadow Parts Customization (Monochrome)</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactContentPagination
          className="monochrome-custom-content-pagination"
          previous={{ title: "Introduction", href: "#examples-1" }}
          next={{ title: "Getting Started", href: "#examples-1" }}
          parent={{ title: "Documentation", href: "#examples-1" }}
        >
          <ChevronLeft size={20} slot="previous-icon" />
          <ChevronRight size={20} slot="next-icon" />
          <ChevronUp size={20} slot="parent-icon" />
        </ReactContentPagination>
      </div>
    </section>
  );
}
`,li=JSON.parse('{"title":"Pagination","description":"","frontmatter":{"head":[["link",{"rel":"canonical","href":"https://www.agnosticui.com/components/pagination"}]]},"headers":[],"relativePath":"components/pagination.md","filePath":"components/pagination.md"}'),Us={name:"components/pagination.md"},hi=Object.assign(Us,{setup(n){return(s,t)=>(g(),d("div",null,[t[2]||(t[2]=i("h1",{id:"pagination",tabindex:"-1"},[x("Pagination "),i("a",{class:"header-anchor",href:"#pagination","aria-label":'Permalink to "Pagination"'},"​")],-1)),h(U),t[3]||(t[3]=i("p",null,"Pagination allows users to navigate through pages of content. It displays page numbers and navigation controls, making it easy to move between large sets of data.",-1)),t[4]||(t[4]=i("h2",{id:"examples",tabindex:"-1"},[x("Examples "),i("a",{class:"header-anchor",href:"#examples","aria-label":'Permalink to "Examples"'},"​")],-1)),h(w,{component:"pagination","vue-code":f(_s),"lit-code":f(Is),"react-code":f(Vs)},{vue:F(()=>[h(Bs)]),lit:F(()=>[...t[0]||(t[0]=[i("pagination-lit-examples",null,null,-1)])]),_:1},8,["vue-code","lit-code","react-code"]),t[5]||(t[5]=q("",51)),h(w,{component:"content-pagination","vue-code":f(js),"lit-code":f(Ts),"react-code":f(Hs)},{vue:F(()=>[h(Rs)]),lit:F(()=>[...t[1]||(t[1]=[i("content-pagination-lit-examples",null,null,-1)])]),_:1},8,["vue-code","lit-code","react-code"]),t[6]||(t[6]=q("",32))]))}});export{li as __pageData,hi as default};
