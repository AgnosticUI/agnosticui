var R=Object.defineProperty;var N=(o,t,n)=>t in o?R(o,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):o[t]=n;var E=(o,t,n)=>N(o,typeof t!="symbol"?t+"":t,n);import{A as L}from"./chunks/AlphaWarning.CGLV1OT6.js";import{a as B,b as g,i as T,z as h}from"./chunks/property-DWxJJOKy.CE5BF6tB.js";import{f as z}from"./chunks/query-h1h36oxg.BZVZ0KAY.js";import{t as O,i as V,u as $,a as D}from"./chunks/form-control-utils.gX_srFbu.js";import{c as q,_ as M}from"./chunks/face-mixin.D30woNGH.js";import{s as _}from"./chunks/plugin-vue_export-helper-CHgC5LLL.lGy7RumW.js";import{o as v,c as m,r as U,K as G,d as P,p as f,_ as I,C as W,j as e,E as s,w as r,a as l,t as k,e as F,F as H,B as j,k as C,ag as K}from"./chunks/framework.Bi7GqjPr.js";import{i as Y,x as S,F as J}from"./chunks/lit-element.CDSrJs6x.js";import"./chunks/createLucideIcon.C_el06Ah.js";import"./chunks/state-BoEG-B2e.CvE6gQ8K.js";import"./chunks/sdk.m.BVbBkLib.js";import"./chunks/Button.-aiLhT2S.js";import"./chunks/Icon.CkXn3lZO.js";import"./chunks/zap.B7Ur8l63.js";var Q=Object.defineProperty,c=(o,t,n,p)=>{for(var i=void 0,u=o.length-1,a;u>=0;u--)(a=o[u])&&(i=a(t,n,i)||i);return i&&Q(t,n,i),i};const w=class extends q(B){constructor(){super(...arguments),this.size="",this.multiple=!1,this.disabled=!1,this.label="",this.labelPosition="top",this.labelHidden=!1,this.noLabel=!1,this.required=!1,this.invalid=!1,this.errorMessage="",this.helpText=""}formResetCallback(){this.selectElement&&Array.from(this.selectElement.options).forEach(t=>t.selected=t.defaultSelected),this._syncFormValue(),this._internals.setValidity({}),this._syncStates()}formStateRestoreCallback(t,n){this.updateComplete.then(()=>{if(this.selectElement){if(this.multiple&&t instanceof FormData){const p=new Set(Array.from(t.values()));Array.from(this.selectElement.options).forEach(i=>{i.selected=p.has(i.value)})}else typeof t=="string"&&Array.from(this.selectElement.options).forEach(p=>{p.selected=p.value===t});this._syncFormValue(),this._syncValidity(),this._syncStates()}})}_syncStates(){this._setState("disabled",this.disabled),this._setState("required",this.required),this._setState("invalid",!this._internals.validity.valid)}_syncFormValue(){if(this.selectElement)if(this.multiple){const t=new FormData;Array.from(this.selectElement.selectedOptions).forEach(n=>{t.append(this.name,n.value)}),this._internals.setFormValue(t)}else this._internals.setFormValue(this.selectElement.value||"")}_syncValidity(){M(this._internals,this.selectElement)}updated(t){super.updated(t),(t.has("disabled")||t.has("required")||t.has("invalid"))&&this._syncStates()}firstUpdated(){var n;this.handleSlotChange();const t=(n=this.shadowRoot)==null?void 0:n.querySelector("slot");t&&t.addEventListener("slotchange",()=>this.handleSlotChange()),this._syncFormValue(),this._syncValidity(),this._syncStates()}handleSlotChange(){var n;if(!this.selectElement)return;const t=(n=this.shadowRoot)==null?void 0:n.querySelector("slot");t&&t.assignedNodes().forEach(p=>{if(p.nodeType===Node.ELEMENT_NODE){const i=p;(i.tagName==="OPTION"||i.tagName==="OPTGROUP")&&this.selectElement.appendChild(p)}})}handleClick(t){this.onClick&&this.onClick(t)}handleFocus(t){this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0})),this.onFocus&&this.onFocus(t)}handleBlur(t){this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0})),this.onBlur&&this.onBlur(t)}handleChange(t){const n=t.target;let p;this.multiple?p=Array.from(n.selectedOptions).map(u=>u.value):p=n.value,this._syncFormValue(),this._syncValidity();const i=new CustomEvent("change",{detail:{value:p},bubbles:!0,composed:!0});this.dispatchEvent(i),this.onChange&&this.onChange(i)}renderLabel(t){if(!this.label||this.noLabel)return"";const n=[];return O(this.labelPosition)?(n.push("ag-form-control__label--horizontal"),n.push(`ag-form-control__label--${this.labelPosition}`)):this.labelPosition==="bottom"&&n.push(`ag-form-control__label--${this.labelPosition}`),g`
      <label
        for=${t.inputId}
        class="ag-form-control__label ${this.labelHidden?"ag-form-control__label--hidden":""} ${this.required?"ag-form-control__label--required":""} ${n.join(" ")}"
      >
        ${this.label}
      </label>
    `}render(){const t=V("select"),n=$({helperId:t.helperId,errorId:t.errorId,hasHelper:!!this.helpText&&!this.invalid,hasError:!!this.invalid&&!!this.errorMessage}),p=O(this.labelPosition),i=g`
      <select
        id=${t.inputId}
        class="select"
        part="ag-select"
        ?multiple=${this.multiple}
        ?disabled=${this.disabled}
        ?required=${this.required}
        .name=${this.name}
        .size=${this.multipleSize??(this.multiple?4:1)}
        @click=${this.handleClick}
        @focus=${this.handleFocus}
        @blur=${this.handleBlur}
        @change=${this.handleChange}
        aria-disabled=${this.disabled?"true":"false"}
        aria-invalid=${this.invalid?"true":"false"}
        aria-describedby=${n||void 0}
      ></select>
      <slot></slot>
    `,u=this.helpText&&!this.invalid?g`<div id=${t.helperId} class="ag-form-control__helper">
          ${this.helpText}
        </div>`:"",a=this.invalid&&this.errorMessage?g`<div id=${t.errorId} class="ag-form-control__error">
          ${this.errorMessage}
        </div>`:"";return p?g`
        <div class="ag-form-control--horizontal">
          ${this.renderLabel(t)}
          ${i}
        </div>
        ${u}
        ${a}
      `:this.labelPosition==="bottom"?g`
        ${i}
        ${u}
        ${a}
        ${this.renderLabel(t)}
      `:g`
      ${this.renderLabel(t)}
      ${i}
      ${u}
      ${a}
    `}};w.shadowRootOptions={...B.shadowRootOptions,delegatesFocus:!0},w.styles=[D,T`
      :host {
        display: block;
        width: 100%;
      }

      /* Hide the slot since options are moved into select */
      slot {
        display: none;
      }

      .select {
      display: block;
      width: 100%;
      /* Remove default browser styling */
      -webkit-appearance: none;
      -moz-appearance: none;
      appearance: none;

      /* Base styling */
      padding: var(--ag-space-2) var(--ag-space-8) var(--ag-space-2) var(--ag-space-3);
      -moz-padding-start: calc(var(--ag-space-3) - 3px);
      font-size: var(--ag-font-size-sm);
      font-weight: 400;
      line-height: 1.5;
      font-family: inherit;
      color: var(--ag-text-primary);
      border: var(--ag-border-width-1) solid var(--ag-border);
      border-radius: var(--ag-radius-md);
      background-color: var(--ag-background-primary);
      transition:
        border-color var(--ag-transition-fast) ease-in-out,
        box-shadow var(--ag-transition-fast) ease-in-out;
    }

    /* Custom dropdown arrow for single select */
    .select:not([multiple]) {
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23333330' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e");
      background-repeat: no-repeat;
      background-position: right var(--ag-space-3) center;
      background-size: var(--ag-font-size-base) var(--ag-space-3);
    }

    /* Focus state */
    .select:focus {
      border-color: var(--ag-focus-ring-color);
      box-shadow: 0 0 0 var(--ag-focus-ring-outline-width) var(--ag-focus-ring-color);
      /* Needed for High Contrast mode */
      outline:
        var(--ag-focus-ring-outline-width) var(--ag-focus-ring-outline-style)
        var(--ag-focus-ring-outline-color);
      transition: box-shadow var(--ag-transition-fast) ease-out;
    }

    /* Disabled state */
    .select:disabled {
      background-color: var(--ag-disabled-bg);
      cursor: not-allowed;
      opacity: 0.6;
    }

    /* Firefox focusring fix */
    .select:-moz-focusring {
      color: transparent;
      text-shadow: 0 0 0 var(--ag-text-primary);
    }

    /* Small size variant */
    :host([size="small"]) .select {
      padding-block-start: var(--ag-space-1);
      padding-block-end: var(--ag-space-1);
      padding-inline-start: var(--ag-space-2);
      font-size: var(--ag-font-size-sm);
    }

    /* Large size variant */
    :host([size="large"]) .select {
      padding-block-start: var(--ag-space-2);
      padding-block-end: var(--ag-space-2);
      padding-inline-start: var(--ag-space-4);
      font-size: var(--ag-font-size-large);
    }

    /* Reduced motion support */
    @media (prefers-reduced-motion), (update: slow) {
      .select,
      .select:focus {
        transition: none;
      }
    }
  `];let d=w;c([h({type:String,reflect:!0})],d.prototype,"size");c([h({type:Boolean,reflect:!0})],d.prototype,"multiple");c([h({type:Boolean,reflect:!0})],d.prototype,"disabled");c([h({type:Number,attribute:"multiple-size"})],d.prototype,"multipleSize");c([h({type:String})],d.prototype,"label");c([h({type:String,attribute:"label-position"})],d.prototype,"labelPosition");c([h({type:Boolean,attribute:"label-hidden"})],d.prototype,"labelHidden");c([h({type:Boolean,attribute:"no-label"})],d.prototype,"noLabel");c([h({type:Boolean})],d.prototype,"required");c([h({type:Boolean})],d.prototype,"invalid");c([h({type:String,attribute:"error-message"})],d.prototype,"errorMessage");c([h({type:String,attribute:"help-text"})],d.prototype,"helpText");c([h({attribute:!1})],d.prototype,"onClick");c([h({attribute:!1})],d.prototype,"onFocus");c([h({attribute:!1})],d.prototype,"onBlur");c([h({attribute:!1})],d.prototype,"onChange");c([z("select")],d.prototype,"selectElement");customElements.get("ag-select")||customElements.define("ag-select",d);customElements.get("ag-select")||customElements.define("ag-select",d);const X=P({name:"VueSelect",props:{size:{type:String,default:""},multiple:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},name:{type:String,default:""},multipleSize:{type:Number,default:void 0},value:{type:[String,Array],default:void 0},label:{type:String,default:""},labelPosition:{type:String,default:"top"},labelHidden:{type:Boolean,default:!1},noLabel:{type:Boolean,default:!1},required:{type:Boolean,default:!1},invalid:{type:Boolean,default:!1},errorMessage:{type:String,default:""},helpText:{type:String,default:""}},emits:{change:o=>!0,"update:value":o=>!0,focus:o=>!0,blur:o=>!0,click:o=>!0,keydown:o=>!0,keyup:o=>!0},setup(o,{emit:t}){return{agComponent:f(null),handleChange:n=>{t("change",n.detail),t("update:value",n.detail.value)},handleFocus:n=>{t("focus",n)},handleBlur:n=>{t("blur",n)},handleClick:n=>{t("click",n)},handleKeydown:n=>{t("keydown",n)},handleKeyup:n=>{t("keyup",n)}}}}),Z=[".size",".multiple",".disabled",".name",".multipleSize",".label",".labelPosition",".labelHidden",".noLabel",".required",".invalid",".errorMessage",".helpText"];function ee(o,t,n,p,i,u){return v(),m("ag-select",G({ref:"agComponent",".size":o.size,".multiple":o.multiple,".disabled":o.disabled,".name":o.name,".multipleSize":o.multipleSize,".label":o.label,".labelPosition":o.labelPosition,".labelHidden":o.labelHidden,".noLabel":o.noLabel,".required":o.required,".invalid":o.invalid,".errorMessage":o.errorMessage,".helpText":o.helpText,onChange:t[0]||(t[0]=(...a)=>o.handleChange&&o.handleChange(...a)),onFocus:t[1]||(t[1]=(...a)=>o.handleFocus&&o.handleFocus(...a)),onBlur:t[2]||(t[2]=(...a)=>o.handleBlur&&o.handleBlur(...a)),onClick:t[3]||(t[3]=(...a)=>o.handleClick&&o.handleClick(...a)),onKeydown:t[4]||(t[4]=(...a)=>o.handleKeydown&&o.handleKeydown(...a)),onKeyup:t[5]||(t[5]=(...a)=>o.handleKeyup&&o.handleKeyup(...a))},o.$attrs),[U(o.$slots,"default")],48,Z)}const te=_(X,[["render",ee]]),oe=P({name:"SelectExamples",components:{VueSelect:te},setup(){const o=f(""),t=y=>{o.value=y.value},n=f(""),p=f([]),i=f([]),u=y=>{i.value.unshift(y),i.value.length>8&&i.value.pop()};return{selectedFruit:o,handleChange:t,selectedColor:n,selectedSports:p,eventLog:i,handleEventChange:y=>{u(`@change - value: ${y.value}`)},handleFocus:()=>{u("@focus")},handleBlur:()=>{u("@blur")},handleClick:()=>{u("@click")}}}}),ne={class:"mbe4",style:{"max-width":"400px"}},ae={class:"mbe4",style:{"max-width":"400px"}},ie={class:"mbe3"},le={class:"mbe3"},se={class:"mbe3"},re={class:"mbe4",style:{"max-width":"400px"}},pe={class:"mbe4",style:{"max-width":"400px"}},de={class:"mbe4",style:{"max-width":"400px"}},ce={key:0,style:{"margin-top":"0.75rem",padding:"0.75rem",background:"var(--ag-background-secondary)","border-radius":"var(--ag-radius-md)"}},ue={class:"mbe4",style:{"max-width":"400px"}},he={key:0,style:{"margin-top":"0.75rem",padding:"0.75rem",background:"var(--ag-background-secondary)","border-radius":"var(--ag-radius-md)"}},ve={class:"mbe4",style:{"max-width":"400px"}},me={key:0,style:{"margin-top":"0.75rem",padding:"0.75rem",background:"var(--ag-background-secondary)","border-radius":"var(--ag-radius-md)"}},ge={class:"mbe4",style:{"max-width":"600px"}},be={key:0,style:{"margin-top":"0.75rem",padding:"0.75rem",background:"var(--ag-background-secondary)","border-radius":"var(--ag-radius-md)"}},ye={style:{"margin-top":"0.5rem","font-family":"monospace","font-size":"0.875rem","line-height":"1.6"}},ke={class:"mbe4",style:{"max-width":"400px"}},Se={class:"mbe3"},fe={class:"mbe3"},Fe={class:"mbe3"},Ce={class:"mbe3"},we={class:"mbe4",style:{"max-width":"600px"}},xe={class:"mbe3"},Ee={class:"mbe3"},Oe={class:"mbe3"},Be={class:"mbe3"},Pe={class:"mbe4",style:{"max-width":"400px"}};function Ae(o,t,n,p,i,u){const a=W("VueSelect");return v(),m("section",null,[t[25]||(t[25]=e("div",{class:"mbe4"},[e("h2",null,"Basic Select"),e("p",{class:"mbs2 mbe3"}," A standard select dropdown with custom styling. ")],-1)),e("div",ne,[s(a,{label:"Greatest Tennis Player",name:"tennis"},{default:r(()=>[...t[2]||(t[2]=[e("option",{value:""},"- Select a player -",-1),e("option",{value:"andre"},"Andre Agassi",-1),e("option",{value:"serena"},"Serena Williams",-1),e("option",{value:"roger"},"Roger Federer",-1),e("option",{value:"mac"},"John McEnroe",-1),e("option",{value:"martina"},"Martina Navratilova",-1),e("option",{value:"rafa"},"Rafael Nadal",-1),e("option",{value:"borg"},"Bjorn Borg",-1),e("option",{value:"althea"},"Althea Gibson",-1)])]),_:1})]),t[26]||(t[26]=e("div",{class:"mbe4"},[e("h2",null,"Size Variants"),e("p",{class:"mbs2 mbe3"}," The Select component comes in three sizes: small, default, and large. ")],-1)),e("div",ae,[e("div",ie,[s(a,{label:"Small Select",size:"small",name:"small"},{default:r(()=>[...t[3]||(t[3]=[e("option",{value:""},"Select an option",-1),e("option",{value:"1"},"Option 1",-1),e("option",{value:"2"},"Option 2",-1),e("option",{value:"3"},"Option 3",-1)])]),_:1})]),e("div",le,[s(a,{label:"Default Select",name:"default"},{default:r(()=>[...t[4]||(t[4]=[e("option",{value:""},"Select an option",-1),e("option",{value:"1"},"Option 1",-1),e("option",{value:"2"},"Option 2",-1),e("option",{value:"3"},"Option 3",-1)])]),_:1})]),e("div",se,[s(a,{label:"Large Select",size:"large",name:"large"},{default:r(()=>[...t[5]||(t[5]=[e("option",{value:""},"Select an option",-1),e("option",{value:"1"},"Option 1",-1),e("option",{value:"2"},"Option 2",-1),e("option",{value:"3"},"Option 3",-1)])]),_:1})])]),t[27]||(t[27]=e("div",{class:"mbe4"},[e("h2",null,"Disabled State"),e("p",{class:"mbs2 mbe3"}," Selects can be disabled to prevent user interaction. ")],-1)),e("div",re,[s(a,{label:"Disabled Select",disabled:!0,name:"disabled"},{default:r(()=>[...t[6]||(t[6]=[e("option",{value:""},"Cannot select",-1),e("option",{value:"1"},"Option 1",-1),e("option",{value:"2"},"Option 2",-1),e("option",{value:"3"},"Option 3",-1)])]),_:1})]),t[28]||(t[28]=e("div",{class:"mbe4"},[e("h2",null,"Multiple Selection"),e("p",{class:"mbs2 mbe3"},[l(" Enable multiple selection mode with the "),e("code",null,"multiple"),l(" prop. Use Ctrl/Cmd + Click to select multiple options. ")])],-1)),e("div",pe,[s(a,{label:"Favorite Tennis Players (Select Multiple)",multiple:!0,"multiple-size":6,name:"multiple"},{default:r(()=>[...t[7]||(t[7]=[e("option",{value:"andre"},"Andre Agassi",-1),e("option",{value:"serena"},"Serena Williams",-1),e("option",{value:"roger"},"Roger Federer",-1),e("option",{value:"mac"},"John McEnroe",-1),e("option",{value:"martina"},"Martina Navratilova",-1),e("option",{value:"rafa"},"Rafael Nadal",-1),e("option",{value:"borg"},"Bjorn Borg",-1),e("option",{value:"althea"},"Althea Gibson",-1)])]),_:1})]),t[29]||(t[29]=e("div",{class:"mbe4"},[e("h2",null,"With Change Handler"),e("p",{class:"mbs2 mbe3"},[l(" Listen to selection changes with the "),e("code",null,"@change"),l(" event. ")])],-1)),e("div",de,[s(a,{label:"Select a Fruit",name:"fruit",onChange:o.handleChange},{default:r(()=>[...t[8]||(t[8]=[e("option",{value:""},"Choose a fruit",-1),e("option",{value:"apple"},"Apple",-1),e("option",{value:"banana"},"Banana",-1),e("option",{value:"orange"},"Orange",-1),e("option",{value:"grape"},"Grape",-1)])]),_:1},8,["onChange"]),o.selectedFruit?(v(),m("p",ce,[t[9]||(t[9]=l(" You selected: ",-1)),e("strong",null,k(o.selectedFruit),1)])):F("",!0)]),t[30]||(t[30]=e("div",{class:"mbe4"},[e("h2",null,"With v-model"),e("p",{class:"mbs2 mbe3"},[l(" Use "),e("code",null,"v-model:value"),l(" for two-way data binding. ")])],-1)),e("div",ue,[s(a,{label:"Choose Your Favorite Color",name:"color",value:o.selectedColor,"onUpdate:value":t[0]||(t[0]=b=>o.selectedColor=b)},{default:r(()=>[...t[10]||(t[10]=[e("option",{value:""},"Choose a color",-1),e("option",{value:"red"},"Red",-1),e("option",{value:"blue"},"Blue",-1),e("option",{value:"green"},"Green",-1),e("option",{value:"purple"},"Purple",-1)])]),_:1},8,["value"]),o.selectedColor?(v(),m("p",he,[t[11]||(t[11]=l(" Your favorite color is: ",-1)),e("strong",null,k(o.selectedColor),1)])):F("",!0)]),t[31]||(t[31]=e("div",{class:"mbe4"},[e("h2",null,"Multiple Selection with v-model"),e("p",{class:"mbs2 mbe3"},[l(" Use "),e("code",null,"v-model:value"),l(" with "),e("code",null,"multiple"),l(" to manage an array of selected values. ")])],-1)),e("div",ve,[s(a,{label:"Select Your Favorite Sports (Ctrl/Cmd + Click)",name:"sports",value:o.selectedSports,"onUpdate:value":t[1]||(t[1]=b=>o.selectedSports=b),multiple:!0,"multiple-size":5},{default:r(()=>[...t[12]||(t[12]=[e("option",{value:"tennis"},"Tennis",-1),e("option",{value:"football"},"Football",-1),e("option",{value:"basketball"},"Basketball",-1),e("option",{value:"baseball"},"Baseball",-1),e("option",{value:"soccer"},"Soccer",-1)])]),_:1},8,["value"]),o.selectedSports.length>0?(v(),m("p",me,[t[13]||(t[13]=l(" You selected ",-1)),e("strong",null,k(o.selectedSports.length),1),l(" sport(s): "+k(o.selectedSports.join(", ")),1)])):F("",!0)]),t[32]||(t[32]=e("div",{class:"mbe4"},[e("h2",null,"Event Handling"),e("p",{class:"mbs2 mbe3"},[l(" The Select component fires multiple events: "),e("code",null,"@change"),l(", "),e("code",null,"@focus"),l(", "),e("code",null,"@blur"),l(", and "),e("code",null,"@click"),l(". ")])],-1)),e("div",ge,[s(a,{label:"Interact with this select to see events",name:"events",onChange:o.handleEventChange,onFocus:o.handleFocus,onBlur:o.handleBlur,onClick:o.handleClick},{default:r(()=>[...t[14]||(t[14]=[e("option",{value:""},"Select an option",-1),e("option",{value:"1"},"Option 1",-1),e("option",{value:"2"},"Option 2",-1),e("option",{value:"3"},"Option 3",-1)])]),_:1},8,["onChange","onFocus","onBlur","onClick"]),o.eventLog.length>0?(v(),m("div",be,[t[15]||(t[15]=e("strong",null,"Event Log (most recent first):",-1)),e("div",ye,[(v(!0),m(H,null,j(o.eventLog,(b,x)=>(v(),m("div",{key:x},k(b),1))),128))])])):F("",!0)]),t[33]||(t[33]=e("div",{class:"mbe4"},[e("h2",null,"External Label Support"),e("p",{class:"mbs2 mbe3"}," The Select component supports external labels with helper text, required fields, and validation states. ")],-1)),e("div",ke,[e("div",Se,[s(a,{label:"Favorite Framework",name:"framework"},{default:r(()=>[...t[16]||(t[16]=[e("option",{value:""},"Choose a framework",-1),e("option",{value:"react"},"React",-1),e("option",{value:"vue"},"Vue",-1),e("option",{value:"angular"},"Angular",-1),e("option",{value:"svelte"},"Svelte",-1)])]),_:1})]),e("div",fe,[s(a,{label:"Country","help-text":"Select your country of residence",name:"country"},{default:r(()=>[...t[17]||(t[17]=[e("option",{value:""},"Select a country",-1),e("option",{value:"us"},"United States",-1),e("option",{value:"uk"},"United Kingdom",-1),e("option",{value:"ca"},"Canada",-1),e("option",{value:"au"},"Australia",-1)])]),_:1})]),e("div",Fe,[s(a,{label:"Preferred Language",required:!0,"help-text":"This field is required",name:"language"},{default:r(()=>[...t[18]||(t[18]=[e("option",{value:""},"Select a language",-1),e("option",{value:"en"},"English",-1),e("option",{value:"es"},"Spanish",-1),e("option",{value:"fr"},"French",-1),e("option",{value:"de"},"German",-1)])]),_:1})]),e("div",Ce,[s(a,{label:"Payment Method",required:!0,invalid:!0,"error-message":"Please select a payment method to continue",name:"payment"},{default:r(()=>[...t[19]||(t[19]=[e("option",{value:""},"Select payment method",-1),e("option",{value:"credit"},"Credit Card",-1),e("option",{value:"debit"},"Debit Card",-1),e("option",{value:"paypal"},"PayPal",-1)])]),_:1})])]),t[34]||(t[34]=e("div",{class:"mbe4"},[e("h2",null,"Label Positioning"),e("p",{class:"mbs2 mbe3"},[l(" Control label position with "),e("code",null,"label-position"),l(": 'top' (default), 'start', 'end', or 'bottom'. "),e("strong",null,"Note:"),l(" 'bottom' is not recommended as the dropdown will cover the label. ")])],-1)),e("div",we,[e("div",xe,[s(a,{label:"Top Label (Default)","label-position":"top",name:"pos-top"},{default:r(()=>[...t[20]||(t[20]=[e("option",{value:""},"Select option",-1),e("option",{value:"1"},"Option 1",-1),e("option",{value:"2"},"Option 2",-1),e("option",{value:"3"},"Option 3",-1)])]),_:1})]),e("div",Ee,[s(a,{label:"Start Position","label-position":"start",name:"pos-start"},{default:r(()=>[...t[21]||(t[21]=[e("option",{value:""},"Select option",-1),e("option",{value:"1"},"Option 1",-1),e("option",{value:"2"},"Option 2",-1),e("option",{value:"3"},"Option 3",-1)])]),_:1})]),e("div",Oe,[s(a,{label:"End Position","label-position":"end",name:"pos-end"},{default:r(()=>[...t[22]||(t[22]=[e("option",{value:""},"Select option",-1),e("option",{value:"1"},"Option 1",-1),e("option",{value:"2"},"Option 2",-1),e("option",{value:"3"},"Option 3",-1)])]),_:1})]),e("div",Be,[s(a,{label:"Bottom Position (Not Recommended)","label-position":"bottom",name:"pos-bottom","help-text":"The dropdown will cover this label when opened"},{default:r(()=>[...t[23]||(t[23]=[e("option",{value:""},"Select option",-1),e("option",{value:"1"},"Option 1",-1),e("option",{value:"2"},"Option 2",-1),e("option",{value:"3"},"Option 3",-1)])]),_:1})])]),t[35]||(t[35]=e("div",{class:"mbe4"},[e("h2",null,"CSS Shadow Parts Customization"),e("p",{class:"mbs2 mbe3"}," Use CSS Shadow Parts to customize the select's appearance. ")],-1)),e("div",Pe,[s(a,{label:"Custom Styled Select",name:"custom",class:"custom-select"},{default:r(()=>[...t[24]||(t[24]=[e("option",{value:""},"Select a color",-1),e("option",{value:"red"},"Red",-1),e("option",{value:"blue"},"Blue",-1),e("option",{value:"green"},"Green",-1),e("option",{value:"purple"},"Purple",-1)])]),_:1})])])}const Re=I(oe,[["render",Ae],["__scopeId","data-v-4b32018a"]]);class A extends Y{constructor(){super(),this.selectedFruit="",this.selectedColor="",this.selectedSports=[],this.eventLog=[]}createRenderRoot(){return this}handleChange(t){this.selectedFruit=t.detail.value}handleColorChange(t){this.selectedColor=t.detail.value}handleSportsChange(t){this.selectedSports=Array.from(t.target.shadowRoot.querySelector("select").selectedOptions,n=>n.value)}logEvent(t){this.eventLog=[t,...this.eventLog].slice(0,8),this.requestUpdate()}handleEventChange(t){this.logEvent(`@change - value: ${t.detail.value}`)}render(){return S`
      <section>
        <div class="mbe4">
          <h2>Basic Select</h2>
          <p class="mbs2 mbe3">
            A standard select dropdown with custom styling.
          </p>
        </div>
        <div class="mbe4" style="max-width: 400px;">
          <ag-select
            label="Greatest Tennis Player"
            name="tennis"
          >
            <option value="">- Select a player -</option>
            <option value="andre">Andre Agassi</option>
            <option value="serena">Serena Williams</option>
            <option value="roger">Roger Federer</option>
            <option value="mac">John McEnroe</option>
            <option value="martina">Martina Navratilova</option>
            <option value="rafa">Rafael Nadal</option>
            <option value="borg">Bjorn Borg</option>
            <option value="althea">Althea Gibson</option>
          </ag-select>
        </div>

        <div class="mbe4">
          <h2>Size Variants</h2>
          <p class="mbs2 mbe3">
            The Select component comes in three sizes: small, default, and large.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <div class="mbe3">
            <ag-select
              label="Small Select"
              size="small"
              name="small"
            >
              <option value="">Select an option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Default Select"
              name="default"
            >
              <option value="">Select an option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Large Select"
              size="large"
              name="large"
            >
              <option value="">Select an option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>
        </div>

        <div class="mbe4">
          <h2>Disabled State</h2>
          <p class="mbs2 mbe3">
            Selects can be disabled to prevent user interaction.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <ag-select
            label="Disabled Select"
            disabled
            name="disabled"
          >
            <option value="">Cannot select</option>
            <option value="1">Option 1</option>
          </ag-select>
        </div>

        <div class="mbe4">
          <h2>Multiple Selection</h2>
          <p class="mbs2 mbe3">
            Enable multiple selection mode with the <code>multiple</code> prop. Use Ctrl/Cmd + Click to select multiple options.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <ag-select
            label="Favorite Tennis Players (Select Multiple)"
            multiple
            multiple-size="6"
            name="multiple"
            @change="${this.handleSportsChange}"
          >
            <option value="andre">Andre Agassi</option>
            <option value="serena">Serena Williams</option>
            <option value="roger">Roger Federer</option>
            <option value="mac">John McEnroe</option>
            <option value="martina">Martina Navratilova</option>
            <option value="rafa">Rafael Nadal</option>
            <option value="borg">Bjorn Borg</option>
            <option value="althea">Althea Gibson</option>
          </ag-select>
          ${this.selectedSports.length>0?S`
            <p
              style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
            >
              You selected <strong>${this.selectedSports.length}</strong> sport(s): ${this.selectedSports.join(", ")}
            </p>
          `:""}
        </div>

        <div class="mbe4">
          <h2>With Change Handler</h2>
          <p class="mbs2 mbe3">
            Listen to selection changes with the <code>@change</code> event.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <ag-select
            label="Select a Fruit"
            name="fruit"
            @change="${this.handleChange}"
          >
            <option value="">Choose a fruit</option>
            <option value="apple">Apple</option>
            <option value="banana">Banana</option>
            <option value="orange">Orange</option>
            <option value="grape">Grape</option>
          </ag-select>
          ${this.selectedFruit?S`
            <p
              style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
            >
              You selected: <strong>${this.selectedFruit}</strong>
            </p>
          `:""}
        </div>

        <div class="mbe4">
          <h2>Event Handling</h2>
          <p class="mbs2 mbe3">
            The Select component fires multiple events: <code>@change</code>, <code>@focus</code>, <code>@blur</code>, and <code>@click</code>.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 600px;"
        >
          <ag-select
            label="Interact with this select to see events"
            name="events"
            @change="${this.handleEventChange}"
            @focus="${()=>this.logEvent("@focus")}"
            @blur="${()=>this.logEvent("@blur")}"
            @click="${()=>this.logEvent("@click")}"
          >
            <option value="">Select an option</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ag-select>
          ${this.eventLog.length>0?S`
            <div
              style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
            >
              <strong>Event Log (most recent first):</strong>
              <div style="margin-top: 0.5rem; font-family: monospace; font-size: 0.875rem; line-height: 1.6;">
                ${this.eventLog.map(t=>S`<div>${t}</div>`)}
              </div>
            </div>
          `:""}
        </div>

        <div class="mbe4">
          <h2>External Label Support</h2>
          <p class="mbs2 mbe3">
            The Select component supports external labels with helper text, required fields, and validation states.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <div class="mbe3">
            <ag-select
              label="Favorite Framework"
              name="framework"
            >
              <option value="">Choose a framework</option>
              <option value="react">React</option>
              <option value="vue">Vue</option>
              <option value="angular">Angular</option>
              <option value="svelte">Svelte</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Country"
              help-text="Select your country of residence"
              name="country"
            >
              <option value="">Select a country</option>
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="ca">Canada</option>
              <option value="au">Australia</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Preferred Language"
              required
              help-text="This field is required"
              name="language"
            >
              <option value="">Select a language</option>
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Payment Method"
              required
              invalid
              error-message="Please select a payment method to continue"
              name="payment"
            >
              <option value="">Select payment method</option>
              <option value="credit">Credit Card</option>
              <option value="debit">Debit Card</option>
              <option value="paypal">PayPal</option>
            </ag-select>
          </div>
        </div>

        <div class="mbe4">
          <h2>Label Positioning</h2>
          <p class="mbs2 mbe3">
            Control label position with <code>label-position</code>: 'top' (default), 'start', 'end', or 'bottom'.
            <strong>Note:</strong> 'bottom' is not recommended as the dropdown will cover the label.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 600px;"
        >
          <div class="mbe3">
            <ag-select
              label="Top Label (Default)"
              label-position="top"
              name="pos-top"
            >
              <option value="">Select option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Start Position"
              label-position="start"
              name="pos-start"
            >
              <option value="">Select option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="End Position"
              label-position="end"
              name="pos-end"
            >
              <option value="">Select option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Bottom Position (Not Recommended)"
              label-position="bottom"
              name="pos-bottom"
              help-text="The dropdown will cover this label when opened"
            >
              <option value="">Select option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>
        </div>
      </section>
    `}}E(A,"properties",{selectedFruit:{type:String},selectedColor:{type:String},selectedSports:{type:Array},eventLog:{type:Array}});customElements.define("select-lit-examples",A);const Ne=`<template>
  <section>
    <div class="mbe4">
      <h2>Basic Select</h2>
      <p class="mbs2 mbe3">
        A standard select dropdown with custom styling.
      </p>
    </div>
    <div class="mbe4" style="max-width: 400px;">
      <VueSelect
        label="Greatest Tennis Player"
        name="tennis"
      >
        <option value="">- Select a player -</option>
        <option value="andre">Andre Agassi</option>
        <option value="serena">Serena Williams</option>
        <option value="roger">Roger Federer</option>
        <option value="mac">John McEnroe</option>
        <option value="martina">Martina Navratilova</option>
        <option value="rafa">Rafael Nadal</option>
        <option value="borg">Bjorn Borg</option>
        <option value="althea">Althea Gibson</option>
      </VueSelect>
    </div>

    <div class="mbe4">
      <h2>Size Variants</h2>
      <p class="mbs2 mbe3">
        The Select component comes in three sizes: small, default, and large.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 400px;"
    >
      <div class="mbe3">
        <VueSelect
          label="Small Select"
          size="small"
          name="small"
        >
          <option value="">Select an option</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </VueSelect>
      </div>

      <div class="mbe3">
        <VueSelect
          label="Default Select"
          name="default"
        >
          <option value="">Select an option</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </VueSelect>
      </div>

      <div class="mbe3">
        <VueSelect
          label="Large Select"
          size="large"
          name="large"
        >
          <option value="">Select an option</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </VueSelect>
      </div>
    </div>

    <div class="mbe4">
      <h2>Disabled State</h2>
      <p class="mbs2 mbe3">
        Selects can be disabled to prevent user interaction.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 400px;"
    >
      <VueSelect
        label="Disabled Select"
        :disabled="true"
        name="disabled"
      >
        <option value="">Cannot select</option>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
        <option value="3">Option 3</option>
      </VueSelect>
    </div>

    <div class="mbe4">
      <h2>Multiple Selection</h2>
      <p class="mbs2 mbe3">
        Enable multiple selection mode with the <code>multiple</code> prop. Use Ctrl/Cmd + Click to select multiple options.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 400px;"
    >
      <VueSelect
        label="Favorite Tennis Players (Select Multiple)"
        :multiple="true"
        :multiple-size="6"
        name="multiple"
      >
        <option value="andre">Andre Agassi</option>
        <option value="serena">Serena Williams</option>
        <option value="roger">Roger Federer</option>
        <option value="mac">John McEnroe</option>
        <option value="martina">Martina Navratilova</option>
        <option value="rafa">Rafael Nadal</option>
        <option value="borg">Bjorn Borg</option>
        <option value="althea">Althea Gibson</option>
      </VueSelect>
    </div>

    <div class="mbe4">
      <h2>With Change Handler</h2>
      <p class="mbs2 mbe3">
        Listen to selection changes with the <code>@change</code> event.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 400px;"
    >
      <VueSelect
        label="Select a Fruit"
        name="fruit"
        @change="handleChange"
      >
        <option value="">Choose a fruit</option>
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
        <option value="grape">Grape</option>
      </VueSelect>
      <p
        v-if="selectedFruit"
        style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
      >
        You selected: <strong>{{ selectedFruit }}</strong>
      </p>
    </div>

    <div class="mbe4">
      <h2>With v-model</h2>
      <p class="mbs2 mbe3">
        Use <code>v-model:value</code> for two-way data binding.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 400px;"
    >
      <VueSelect
        label="Choose Your Favorite Color"
        name="color"
        v-model:value="selectedColor"
      >
        <option value="">Choose a color</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="purple">Purple</option>
      </VueSelect>
      <p
        v-if="selectedColor"
        style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
      >
        Your favorite color is: <strong>{{ selectedColor }}</strong>
      </p>
    </div>

    <div class="mbe4">
      <h2>Multiple Selection with v-model</h2>
      <p class="mbs2 mbe3">
        Use <code>v-model:value</code> with <code>multiple</code> to manage an array of selected values.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 400px;"
    >
      <VueSelect
        label="Select Your Favorite Sports (Ctrl/Cmd + Click)"
        name="sports"
        v-model:value="selectedSports"
        :multiple="true"
        :multiple-size="5"
      >
        <option value="tennis">Tennis</option>
        <option value="football">Football</option>
        <option value="basketball">Basketball</option>
        <option value="baseball">Baseball</option>
        <option value="soccer">Soccer</option>
      </VueSelect>
      <p
        v-if="selectedSports.length > 0"
        style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
      >
        You selected <strong>{{ selectedSports.length }}</strong> sport(s): {{ selectedSports.join(', ') }}
      </p>
    </div>

    <div class="mbe4">
      <h2>Event Handling</h2>
      <p class="mbs2 mbe3">
        The Select component fires multiple events: <code>@change</code>, <code>@focus</code>, <code>@blur</code>, and <code>@click</code>.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 600px;"
    >
      <VueSelect
        label="Interact with this select to see events"
        name="events"
        @change="handleEventChange"
        @focus="handleFocus"
        @blur="handleBlur"
        @click="handleClick"
      >
        <option value="">Select an option</option>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
        <option value="3">Option 3</option>
      </VueSelect>
      <div
        v-if="eventLog.length > 0"
        style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
      >
        <strong>Event Log (most recent first):</strong>
        <div style="margin-top: 0.5rem; font-family: monospace; font-size: 0.875rem; line-height: 1.6;">
          <div
            v-for="(event, index) in eventLog"
            :key="index"
          >{{ event }}</div>
        </div>
      </div>
    </div>

    <div class="mbe4">
      <h2>External Label Support</h2>
      <p class="mbs2 mbe3">
        The Select component supports external labels with helper text, required fields, and validation states.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 400px;"
    >
      <div class="mbe3">
        <VueSelect
          label="Favorite Framework"
          name="framework"
        >
          <option value="">Choose a framework</option>
          <option value="react">React</option>
          <option value="vue">Vue</option>
          <option value="angular">Angular</option>
          <option value="svelte">Svelte</option>
        </VueSelect>
      </div>

      <div class="mbe3">
        <VueSelect
          label="Country"
          help-text="Select your country of residence"
          name="country"
        >
          <option value="">Select a country</option>
          <option value="us">United States</option>
          <option value="uk">United Kingdom</option>
          <option value="ca">Canada</option>
          <option value="au">Australia</option>
        </VueSelect>
      </div>

      <div class="mbe3">
        <VueSelect
          label="Preferred Language"
          :required="true"
          help-text="This field is required"
          name="language"
        >
          <option value="">Select a language</option>
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
        </VueSelect>
      </div>

      <div class="mbe3">
        <VueSelect
          label="Payment Method"
          :required="true"
          :invalid="true"
          error-message="Please select a payment method to continue"
          name="payment"
        >
          <option value="">Select payment method</option>
          <option value="credit">Credit Card</option>
          <option value="debit">Debit Card</option>
          <option value="paypal">PayPal</option>
        </VueSelect>
      </div>
    </div>

    <div class="mbe4">
      <h2>Label Positioning</h2>
      <p class="mbs2 mbe3">
        Control label position with <code>label-position</code>: 'top' (default), 'start', 'end', or 'bottom'.
        <strong>Note:</strong> 'bottom' is not recommended as the dropdown will cover the label.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 600px;"
    >
      <div class="mbe3">
        <VueSelect
          label="Top Label (Default)"
          label-position="top"
          name="pos-top"
        >
          <option value="">Select option</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </VueSelect>
      </div>

      <div class="mbe3">
        <VueSelect
          label="Start Position"
          label-position="start"
          name="pos-start"
        >
          <option value="">Select option</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </VueSelect>
      </div>

      <div class="mbe3">
        <VueSelect
          label="End Position"
          label-position="end"
          name="pos-end"
        >
          <option value="">Select option</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </VueSelect>
      </div>

      <div class="mbe3">
        <VueSelect
          label="Bottom Position (Not Recommended)"
          label-position="bottom"
          name="pos-bottom"
          help-text="The dropdown will cover this label when opened"
        >
          <option value="">Select option</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </VueSelect>
      </div>
    </div>

    <div class="mbe4">
      <h2>CSS Shadow Parts Customization</h2>
      <p class="mbs2 mbe3">
        Use CSS Shadow Parts to customize the select's appearance.
      </p>
    </div>
    <div
      class="mbe4"
      style="max-width: 400px;"
    >
      <VueSelect
        label="Custom Styled Select"
        name="custom"
        class="custom-select"
      >
        <option value="">Select a color</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="purple">Purple</option>
      </VueSelect>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { VueSelect } from "agnosticui-core/select/vue";

export default defineComponent({
  name: "SelectExamples",
  components: {
    VueSelect,
  },
  setup() {
    // Basic @change example
    const selectedFruit = ref("");

    // Vue wrapper emits detail payload directly, not full CustomEvent
    const handleChange = (detail: { value: string | string[] }) => {
      selectedFruit.value = detail.value as string;
    };

    // v-model examples
    const selectedColor = ref("");
    const selectedSports = ref<string[]>([]);

    // Event logging example
    const eventLog = ref<string[]>([]);

    const logEvent = (message: string) => {
      eventLog.value.unshift(message);
      if (eventLog.value.length > 8) eventLog.value.pop();
    };

    const handleEventChange = (detail: { value: string | string[] }) => {
      logEvent(\`@change - value: \${detail.value}\`);
    };

    const handleFocus = () => {
      logEvent("@focus");
    };

    const handleBlur = () => {
      logEvent("@blur");
    };

    const handleClick = () => {
      logEvent("@click");
    };

    return {
      selectedFruit,
      handleChange,
      selectedColor,
      selectedSports,
      eventLog,
      handleEventChange,
      handleFocus,
      handleBlur,
      handleClick,
    };
  },
});
<\/script>

<style scoped>
.custom-select::part(ag-select) {
  border: 2px solid var(--ag-primary);
  border-radius: var(--ag-radius-lg);
  font-weight: 500;
  background-color: var(--ag-background-secondary);
}

.custom-select::part(ag-select):focus {
  border-color: var(--ag-primary-dark);
  box-shadow: 0 0 0 3px var(--ag-blue-100);
}
</style>
`,Le=`
import { LitElement, html, css } from 'lit';
import 'agnosticui-core/select';

export class SelectLitExamples extends LitElement {
  static properties = {
    selectedFruit: { type: String },
    selectedColor: { type: String },
    selectedSports: { type: Array },
    eventLog: { type: Array }
  };

  constructor() {
    super();
    this.selectedFruit = '';
    this.selectedColor = '';
    this.selectedSports = [];
    this.eventLog = [];
  }

  createRenderRoot() {
    return this;
  }

  handleChange(e) {
    this.selectedFruit = e.detail.value;
  }

  handleColorChange(e) {
    this.selectedColor = e.detail.value;
  }

  handleSportsChange(e) {
    this.selectedSports = Array.from(e.target.shadowRoot.querySelector('select').selectedOptions, option => option.value);
  }

  logEvent(message) {
    this.eventLog = [message, ...this.eventLog].slice(0, 8);
    this.requestUpdate();
  }

  handleEventChange(e) {
    this.logEvent(\`@change - value: \${e.detail.value}\`);
  }

  render() {
    return html\`
      <section>
        <div class="mbe4">
          <h2>Basic Select</h2>
          <p class="mbs2 mbe3">
            A standard select dropdown with custom styling.
          </p>
        </div>
        <div class="mbe4" style="max-width: 400px;">
          <ag-select
            label="Greatest Tennis Player"
            name="tennis"
          >
            <option value="">- Select a player -</option>
            <option value="andre">Andre Agassi</option>
            <option value="serena">Serena Williams</option>
            <option value="roger">Roger Federer</option>
            <option value="mac">John McEnroe</option>
            <option value="martina">Martina Navratilova</option>
            <option value="rafa">Rafael Nadal</option>
            <option value="borg">Bjorn Borg</option>
            <option value="althea">Althea Gibson</option>
          </ag-select>
        </div>

        <div class="mbe4">
          <h2>Size Variants</h2>
          <p class="mbs2 mbe3">
            The Select component comes in three sizes: small, default, and large.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <div class="mbe3">
            <ag-select
              label="Small Select"
              size="small"
              name="small"
            >
              <option value="">Select an option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Default Select"
              name="default"
            >
              <option value="">Select an option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Large Select"
              size="large"
              name="large"
            >
              <option value="">Select an option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>
        </div>

        <div class="mbe4">
          <h2>Disabled State</h2>
          <p class="mbs2 mbe3">
            Selects can be disabled to prevent user interaction.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <ag-select
            label="Disabled Select"
            disabled
            name="disabled"
          >
            <option value="">Cannot select</option>
            <option value="1">Option 1</option>
          </ag-select>
        </div>

        <div class="mbe4">
          <h2>Multiple Selection</h2>
          <p class="mbs2 mbe3">
            Enable multiple selection mode with the <code>multiple</code> prop. Use Ctrl/Cmd + Click to select multiple options.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <ag-select
            label="Favorite Tennis Players (Select Multiple)"
            multiple
            multiple-size="6"
            name="multiple"
            @change="\${this.handleSportsChange}"
          >
            <option value="andre">Andre Agassi</option>
            <option value="serena">Serena Williams</option>
            <option value="roger">Roger Federer</option>
            <option value="mac">John McEnroe</option>
            <option value="martina">Martina Navratilova</option>
            <option value="rafa">Rafael Nadal</option>
            <option value="borg">Bjorn Borg</option>
            <option value="althea">Althea Gibson</option>
          </ag-select>
          \${this.selectedSports.length > 0 ? html\`
            <p
              style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
            >
              You selected <strong>\${this.selectedSports.length}</strong> sport(s): \${this.selectedSports.join(', ')}
            </p>
          \` : ''}
        </div>

        <div class="mbe4">
          <h2>With Change Handler</h2>
          <p class="mbs2 mbe3">
            Listen to selection changes with the <code>@change</code> event.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <ag-select
            label="Select a Fruit"
            name="fruit"
            @change="\${this.handleChange}"
          >
            <option value="">Choose a fruit</option>
            <option value="apple">Apple</option>
            <option value="banana">Banana</option>
            <option value="orange">Orange</option>
            <option value="grape">Grape</option>
          </ag-select>
          \${this.selectedFruit ? html\`
            <p
              style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
            >
              You selected: <strong>\${this.selectedFruit}</strong>
            </p>
          \` : ''}
        </div>

        <div class="mbe4">
          <h2>Event Handling</h2>
          <p class="mbs2 mbe3">
            The Select component fires multiple events: <code>@change</code>, <code>@focus</code>, <code>@blur</code>, and <code>@click</code>.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 600px;"
        >
          <ag-select
            label="Interact with this select to see events"
            name="events"
            @change="\${this.handleEventChange}"
            @focus="\${() => this.logEvent('@focus')}"
            @blur="\${() => this.logEvent('@blur')}"
            @click="\${() => this.logEvent('@click')}"
          >
            <option value="">Select an option</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ag-select>
          \${this.eventLog.length > 0 ? html\`
            <div
              style="margin-top: 0.75rem; padding: 0.75rem; background: var(--ag-background-secondary); border-radius: var(--ag-radius-md);"
            >
              <strong>Event Log (most recent first):</strong>
              <div style="margin-top: 0.5rem; font-family: monospace; font-size: 0.875rem; line-height: 1.6;">
                \${this.eventLog.map(event => html\`<div>\${event}</div>\`)}
              </div>
            </div>
          \` : ''}
        </div>

        <div class="mbe4">
          <h2>External Label Support</h2>
          <p class="mbs2 mbe3">
            The Select component supports external labels with helper text, required fields, and validation states.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 400px;"
        >
          <div class="mbe3">
            <ag-select
              label="Favorite Framework"
              name="framework"
            >
              <option value="">Choose a framework</option>
              <option value="react">React</option>
              <option value="vue">Vue</option>
              <option value="angular">Angular</option>
              <option value="svelte">Svelte</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Country"
              help-text="Select your country of residence"
              name="country"
            >
              <option value="">Select a country</option>
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="ca">Canada</option>
              <option value="au">Australia</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Preferred Language"
              required
              help-text="This field is required"
              name="language"
            >
              <option value="">Select a language</option>
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Payment Method"
              required
              invalid
              error-message="Please select a payment method to continue"
              name="payment"
            >
              <option value="">Select payment method</option>
              <option value="credit">Credit Card</option>
              <option value="debit">Debit Card</option>
              <option value="paypal">PayPal</option>
            </ag-select>
          </div>
        </div>

        <div class="mbe4">
          <h2>Label Positioning</h2>
          <p class="mbs2 mbe3">
            Control label position with <code>label-position</code>: 'top' (default), 'start', 'end', or 'bottom'.
            <strong>Note:</strong> 'bottom' is not recommended as the dropdown will cover the label.
          </p>
        </div>
        <div
          class="mbe4"
          style="max-width: 600px;"
        >
          <div class="mbe3">
            <ag-select
              label="Top Label (Default)"
              label-position="top"
              name="pos-top"
            >
              <option value="">Select option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Start Position"
              label-position="start"
              name="pos-start"
            >
              <option value="">Select option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="End Position"
              label-position="end"
              name="pos-end"
            >
              <option value="">Select option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>

          <div class="mbe3">
            <ag-select
              label="Bottom Position (Not Recommended)"
              label-position="bottom"
              name="pos-bottom"
              help-text="The dropdown will cover this label when opened"
            >
              <option value="">Select option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </ag-select>
          </div>
        </div>
      </section>
    \`;
  }
}

customElements.define('select-lit-examples', SelectLitExamples);
`,Te=`
import { ReactSelect } from "agnosticui-core/select/react";
import { useState } from "react";

export default function SelectReactExamples() {
  // Basic example
  const [selectedFruit, setSelectedFruit] = useState("");

  // Multiple example
  const [selectedSports, setSelectedSports] = useState([]);

  // Event logging
  const [eventLog, setEventLog] = useState([]);

  const logEvent = (message) => {
    setEventLog((prev) => [message, ...prev].slice(0, 8));
  };

  const handleEventChange = (e) => {
    logEvent(\`onChange - value: \${e.detail.value}\`);
  };

  const handleMultipleChange = (e) => {
    setSelectedSports(e.detail.value);
  };

  return (
    <section>
      <div className="mbe4">
        <h2>Basic Select</h2>
        <p className="mbs2 mbe3">
          A standard select dropdown with custom styling.
        </p>
      </div>
      <div className="mbe4" style={{ maxWidth: "400px" }}>
        <ReactSelect
          label="Greatest Tennis Player"
          name="tennis"
        >
          <option value="">- Select a player -</option>
          <option value="andre">Andre Agassi</option>
          <option value="serena">Serena Williams</option>
          <option value="roger">Roger Federer</option>
          <option value="mac">John McEnroe</option>
          <option value="martina">Martina Navratilova</option>
          <option value="rafa">Rafael Nadal</option>
          <option value="borg">Bjorn Borg</option>
          <option value="althea">Althea Gibson</option>
        </ReactSelect>
      </div>

      <div className="mbe4">
        <h2>Size Variants</h2>
        <p className="mbs2 mbe3">
          The Select component comes in three sizes: small, default, and large.
        </p>
      </div>
      <div className="mbe4" style={{ maxWidth: "400px" }}>
        <div className="mbe3">
          <ReactSelect
            label="Small Select"
            size="small"
            name="small"
          >
            <option value="">Select an option</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ReactSelect>
        </div>

        <div className="mbe3">
          <ReactSelect
            label="Default Select"
            name="default"
          >
            <option value="">Select an option</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ReactSelect>
        </div>

        <div className="mbe3">
          <ReactSelect
            label="Large Select"
            size="large"
            name="large"
          >
            <option value="">Select an option</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ReactSelect>
        </div>
      </div>

      <div className="mbe4">
        <h2>Disabled State</h2>
        <p className="mbs2 mbe3">
          Selects can be disabled to prevent user interaction.
        </p>
      </div>
      <div className="mbe4" style={{ maxWidth: "400px" }}>
        <ReactSelect
          label="Disabled Select"
          disabled
          name="disabled"
        >
          <option value="">Cannot select</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </ReactSelect>
      </div>

      <div className="mbe4">
        <h2>Multiple Selection</h2>
        <p className="mbs2 mbe3">
          Enable multiple selection mode with the <code>multiple</code> prop. Use Ctrl/Cmd + Click to select multiple options.
        </p>
      </div>
      <div className="mbe4" style={{ maxWidth: "400px" }}>
        <ReactSelect
          label="Favorite Tennis Players (Select Multiple)"
          multiple
          multipleSize={6}
          name="multiple"
          onChange={handleMultipleChange}
        >
          <option value="andre">Andre Agassi</option>
          <option value="serena">Serena Williams</option>
          <option value="roger">Roger Federer</option>
          <option value="mac">John McEnroe</option>
          <option value="martina">Martina Navratilova</option>
          <option value="rafa">Rafael Nadal</option>
          <option value="borg">Bjorn Borg</option>
          <option value="althea">Althea Gibson</option>
        </ReactSelect>
        {selectedSports.length > 0 && (
          <p style={{ marginTop: "0.75rem", padding: "0.75rem", background: "var(--ag-background-secondary)", borderRadius: "var(--ag-radius-md)" }}>
            You selected <strong>{selectedSports.length}</strong> sport(s): {selectedSports.join(', ')}
          </p>
        )}
      </div>

      <div className="mbe4">
        <h2>With Change Handler</h2>
        <p className="mbs2 mbe3">
          Listen to selection changes with the <code>onChange</code> event.
        </p>
      </div>
      <div className="mbe4" style={{ maxWidth: "400px" }}>
        <ReactSelect
          label="Select a Fruit"
          name="fruit"
          onChange={(e) => setSelectedFruit(e.detail.value)}
        >
          <option value="">Choose a fruit</option>
          <option value="apple">Apple</option>
          <option value="banana">Banana</option>
          <option value="orange">Orange</option>
          <option value="grape">Grape</option>
        </ReactSelect>
        {selectedFruit && (
          <p style={{ marginTop: "0.75rem", padding: "0.75rem", background: "var(--ag-background-secondary)", borderRadius: "var(--ag-radius-md)" }}>
            You selected: <strong>{selectedFruit}</strong>
          </p>
        )}
      </div>

      <div className="mbe4">
        <h2>Event Handling</h2>
        <p className="mbs2 mbe3">
          The Select component fires multiple events: <code>onChange</code>, <code>onFocus</code>, <code>onBlur</code>, and <code>onClick</code>.
        </p>
      </div>
      <div className="mbe4" style={{ maxWidth: "600px" }}>
        <ReactSelect
          label="Interact with this select to see events"
          name="events"
          onChange={handleEventChange}
          onFocus={() => logEvent("onFocus")}
          onBlur={() => logEvent("onBlur")}
          onClick={() => logEvent("onClick")}
        >
          <option value="">Select an option</option>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
          <option value="3">Option 3</option>
        </ReactSelect>
        {eventLog.length > 0 && (
          <div style={{ marginTop: "0.75rem", padding: "0.75rem", background: "var(--ag-background-secondary)", borderRadius: "var(--ag-radius-md)" }}>
            <strong>Event Log (most recent first):</strong>
            <div style={{ marginTop: "0.5rem", fontFamily: "monospace", fontSize: "0.875rem", lineHeight: "1.6" }}>
              {eventLog.map((event, index) => (
                <div key={index}>{event}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mbe4">
        <h2>External Label Support</h2>
        <p className="mbs2 mbe3">
          The Select component supports external labels with helper text, required fields, and validation states.
        </p>
      </div>
      <div className="mbe4" style={{ maxWidth: "400px" }}>
        <div className="mbe3">
          <ReactSelect
            label="Favorite Framework"
            name="framework"
          >
            <option value="">Choose a framework</option>
            <option value="react">React</option>
            <option value="vue">Vue</option>
            <option value="angular">Angular</option>
            <option value="svelte">Svelte</option>
          </ReactSelect>
        </div>

        <div className="mbe3">
          <ReactSelect
            label="Country"
            helpText="Select your country of residence"
            name="country"
          >
            <option value="">Select a country</option>
            <option value="us">United States</option>
            <option value="uk">United Kingdom</option>
            <option value="ca">Canada</option>
            <option value="au">Australia</option>
          </ReactSelect>
        </div>

        <div className="mbe3">
          <ReactSelect
            label="Preferred Language"
            required
            helpText="This field is required"
            name="language"
          >
            <option value="">Select a language</option>
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </ReactSelect>
        </div>

        <div className="mbe3">
          <ReactSelect
            label="Payment Method"
            required
            invalid
            errorMessage="Please select a payment method to continue"
            name="payment"
          >
            <option value="">Select payment method</option>
            <option value="credit">Credit Card</option>
            <option value="debit">Debit Card</option>
            <option value="paypal">PayPal</option>
          </ReactSelect>
        </div>
      </div>

      <div className="mbe4">
        <h2>Label Positioning</h2>
        <p className="mbs2 mbe3">
          Control label position with <code>labelPosition</code>: 'top' (default), 'start', 'end', or 'bottom'.
          <strong>Note:</strong> 'bottom' is not recommended as the dropdown will cover the label.
        </p>
      </div>
      <div className="mbe4" style={{ maxWidth: "600px" }}>
        <div className="mbe3">
          <ReactSelect
            label="Top Label (Default)"
            labelPosition="top"
            name="pos-top"
          >
            <option value="">Select option</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ReactSelect>
        </div>

        <div className="mbe3">
          <ReactSelect
            label="Start Position"
            labelPosition="start"
            name="pos-start"
          >
            <option value="">Select option</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ReactSelect>
        </div>

        <div className="mbe3">
          <ReactSelect
            label="End Position"
            labelPosition="end"
            name="pos-end"
          >
            <option value="">Select option</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ReactSelect>
        </div>

        <div className="mbe3">
          <ReactSelect
            label="Bottom Position (Not Recommended)"
            labelPosition="bottom"
            name="pos-bottom"
            helpText="The dropdown will cover this label when opened"
          >
            <option value="">Select option</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ReactSelect>
        </div>
      </div>

      <div className="mbe4">
        <h2>CSS Shadow Parts Customization</h2>
        <p className="mbs2 mbe3">
          Use CSS Shadow Parts to customize the select's appearance.
        </p>
      </div>
      <div className="mbe4" style={{ maxWidth: "400px" }}>
        <style dangerouslySetInnerHTML={{__html: \`
          .custom-select::part(ag-select) {
            border: 2px solid var(--ag-primary);
            border-radius: var(--ag-radius-lg);
            font-weight: 500;
            background-color: var(--ag-background-secondary);
          }
          .custom-select::part(ag-select):focus {
            border-color: var(--ag-primary-dark);
            box-shadow: 0 0 0 3px var(--ag-blue-100);
          }
        \`}} />
        <ReactSelect
          label="Custom Styled Select"
          name="custom"
          className="custom-select"
        >
          <option value="">Select a color</option>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="purple">Purple</option>
        </ReactSelect>
      </div>
    </section>
  );
}
`,Ze=JSON.parse('{"title":"Select","description":"","frontmatter":{"head":[["link",{"rel":"canonical","href":"https://www.agnosticui.com/components/select"}]]},"headers":[],"relativePath":"components/select.md","filePath":"components/select.md"}'),ze={name:"components/select.md"},et=Object.assign(ze,{setup(o){return(t,n)=>(v(),m("div",null,[n[1]||(n[1]=e("h1",{id:"select",tabindex:"-1"},[l("Select "),e("a",{class:"header-anchor",href:"#select","aria-label":'Permalink to "Select"'},"​")],-1)),s(L),n[2]||(n[2]=e("p",null,"The Select component is a lightly styled native HTML select element that provides consistent styling across browsers while maintaining native functionality and accessibility.",-1)),n[3]||(n[3]=e("h2",{id:"examples",tabindex:"-1"},[l("Examples "),e("a",{class:"header-anchor",href:"#examples","aria-label":'Permalink to "Examples"'},"​")],-1)),s(J,{component:"select","vue-code":C(Ne),"lit-code":C(Le),"react-code":C(Te)},{vue:r(()=>[s(Re)]),lit:r(()=>[...n[0]||(n[0]=[e("select-lit-examples",null,null,-1)])]),_:1},8,["vue-code","lit-code","react-code"]),n[4]||(n[4]=K(`<h2 id="usage" tabindex="-1">Usage <a class="header-anchor" href="#usage" aria-label="Permalink to &quot;Usage&quot;">​</a></h2><div class="tip custom-block"><p class="custom-block-title">TIP</p><p>The framework examples below <code>import</code> AgnosticUI as an <code>npm</code> package. Alternatively, you can use the <strong>CLI for complete control, AI/LLM visibility, and full code ownership</strong>:</p><div class="language-bash vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">bash</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">npx</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> ag</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> init</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> --framework</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> FRAMEWORK</span><span style="--shiki-light:#66707B;--shiki-dark:#BDC4CC;"> # react, vue, lit, svelte, etc.</span></span>
<span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">npx</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> ag</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> add</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> Select</span></span></code></pre></div><p>The CLI copies source code directly into your project, giving you full visibility and control. After running <code>npx ag add</code>, you&#39;ll receive exact import instructions.</p></div><h2 id="features" tabindex="-1">Features <a class="header-anchor" href="#features" aria-label="Permalink to &quot;Features&quot;">​</a></h2><ul><li><strong>Native select element</strong> - Uses browser&#39;s built-in <code>&lt;select&gt;</code> with custom styling</li><li><strong>Size variants</strong> - Small, default, and large sizes</li><li><strong>Multiple selection</strong> - Support for native multiple select with <code>size</code> attribute</li><li><strong>External label support</strong> - Built-in label, helper text, and error messages</li><li><strong>Validation states</strong> - Required and invalid states with accessible error messages</li><li><strong>Disabled state</strong> - Proper disabled styling and accessibility</li><li><strong>Custom dropdown arrow</strong> - SVG arrow icon for single select mode</li><li><strong>Accessibility</strong> - Maintains all native select accessibility features</li><li><strong>Responsive</strong> - 100% width by default, adapts to container</li></ul><h2 id="installation" tabindex="-1">Installation <a class="header-anchor" href="#installation" aria-label="Permalink to &quot;Installation&quot;">​</a></h2><div class="vp-code-group vp-adaptive-theme"><div class="tabs"><input type="radio" name="group-hGa5k" id="tab---wIFjU" checked><label data-title="npm" for="tab---wIFjU">npm</label><input type="radio" name="group-hGa5k" id="tab-_h3JiFa"><label data-title="yarn" for="tab-_h3JiFa">yarn</label><input type="radio" name="group-hGa5k" id="tab-dTEgeVu"><label data-title="pnpm" for="tab-dTEgeVu">pnpm</label><input type="radio" name="group-hGa5k" id="tab-6t4NvQT"><label data-title="bun" for="tab-6t4NvQT">bun</label></div><div class="blocks"><div class="language-sh vp-adaptive-theme active"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">npm</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> install</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> agnosticui-core</span></span></code></pre></div><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">yarn</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> add</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> agnosticui-core</span></span></code></pre></div><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">pnpm</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> add</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> agnosticui-core</span></span></code></pre></div><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#702C00;--shiki-dark:#FFB757;">bun</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> add</span><span style="--shiki-light:#032563;--shiki-dark:#ADDCFF;"> agnosticui-core</span></span></code></pre></div></div></div><h2 id="component-api" tabindex="-1">Component API <a class="header-anchor" href="#component-api" aria-label="Permalink to &quot;Component API&quot;">​</a></h2><h3 id="props" tabindex="-1">Props <a class="header-anchor" href="#props" aria-label="Permalink to &quot;Props&quot;">​</a></h3><table class="ag-table ag-table--striped"><thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code>&#39;small&#39; | &#39;large&#39; | &#39;&#39;</code></td><td><code>&#39;&#39;</code></td><td>Size variant of the select</td></tr><tr><td><code>multiple</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Enable multiple selection</td></tr><tr><td><code>disabled</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Disable the select</td></tr><tr><td><code>name</code></td><td><code>string</code></td><td><code>&#39;&#39;</code></td><td>Form name attribute</td></tr><tr><td><code>multipleSize</code></td><td><code>number</code></td><td><code>undefined</code></td><td>Number of visible options for multiple select</td></tr><tr><td><code>label</code></td><td><code>string</code></td><td><code>&#39;&#39;</code></td><td>External label text</td></tr><tr><td><code>labelPosition</code></td><td><code>&#39;top&#39; | &#39;start&#39; | &#39;end&#39; | &#39;bottom&#39;</code></td><td><code>&#39;top&#39;</code></td><td>Position of the label relative to select. <strong>Note:</strong> <code>&#39;bottom&#39;</code> is not recommended as the dropdown menu may cover the label</td></tr><tr><td><code>labelHidden</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Visually hides the label (still accessible to screen readers)</td></tr><tr><td><code>noLabel</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Removes the label element entirely</td></tr><tr><td><code>required</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Marks the select as required (adds asterisk to label)</td></tr><tr><td><code>invalid</code></td><td><code>boolean</code></td><td><code>false</code></td><td>Marks the select as invalid (shows error state)</td></tr><tr><td><code>errorMessage</code></td><td><code>string</code></td><td><code>&#39;&#39;</code></td><td>Error message displayed when <code>invalid</code> is true</td></tr><tr><td><code>helpText</code></td><td><code>string</code></td><td><code>&#39;&#39;</code></td><td>Helper text displayed below the select</td></tr></tbody></table><h3 id="events" tabindex="-1">Events <a class="header-anchor" href="#events" aria-label="Permalink to &quot;Events&quot;">​</a></h3><p>The Select component supports both custom and native events following the AgnosticUI v2 event conventions.</p><table class="ag-table ag-table--striped"><thead><tr><th>Event</th><th>Framework</th><th>Detail</th><th>Description</th></tr></thead><tbody><tr><td><code>change</code></td><td>Vue: <code>@change</code><br>React: <code>onChange</code><br>Lit: <code>@change</code></td><td><code>{ value: string | string[] }</code></td><td>Fired when the selected value changes. <strong>Custom event</strong> with detail payload.</td></tr><tr><td><code>focus</code></td><td>Vue: <code>@focus</code><br>React: <code>onFocus</code><br>Lit: <code>@focus</code></td><td><code>FocusEvent</code></td><td>Fired when select receives focus. <strong>Native event</strong>, re-dispatched from host.</td></tr><tr><td><code>blur</code></td><td>Vue: <code>@blur</code><br>React: <code>onBlur</code><br>Lit: <code>@blur</code></td><td><code>FocusEvent</code></td><td>Fired when select loses focus. <strong>Native event</strong>, re-dispatched from host.</td></tr><tr><td><code>click</code></td><td>Vue: <code>@click</code><br>React: <code>onClick</code><br>Lit: <code>@click</code></td><td><code>MouseEvent</code></td><td>Fired when select is clicked. <strong>Native event</strong>.</td></tr></tbody></table><h3 id="slots" tabindex="-1">Slots <a class="header-anchor" href="#slots" aria-label="Permalink to &quot;Slots&quot;">​</a></h3><table class="ag-table ag-table--striped"><thead><tr><th>Slot</th><th>Description</th></tr></thead><tbody><tr><td>default</td><td>Option elements</td></tr></tbody></table><h3 id="css-shadow-parts" tabindex="-1">CSS Shadow Parts <a class="header-anchor" href="#css-shadow-parts" aria-label="Permalink to &quot;CSS Shadow Parts&quot;">​</a></h3><table class="ag-table ag-table--striped"><thead><tr><th>Part</th><th>Description</th></tr></thead><tbody><tr><td><code>ag-select</code></td><td>The select element itself</td></tr></tbody></table><h2 id="accessibility" tabindex="-1">Accessibility <a class="header-anchor" href="#accessibility" aria-label="Permalink to &quot;Accessibility&quot;">​</a></h2><p>The Select component maintains all native select accessibility features:</p><ul><li><strong>Semantic HTML</strong> - Uses native <code>&lt;select&gt;</code> element</li><li><strong>Label association</strong> - Supports proper <code>id</code>/<code>for</code> label relationships (both external labels and manual labels)</li><li><strong>ARIA relationships</strong> - Automatically links helper text and error messages via <code>aria-describedby</code></li><li><strong>Required fields</strong> - Visual asterisk indicator and proper <code>required</code> attribute</li><li><strong>Error states</strong> - <code>aria-invalid</code> attribute and associated error messages</li><li><strong>Keyboard navigation</strong> - Full keyboard support (arrow keys, Enter, Space, Escape)</li><li><strong>Screen reader support</strong> - Native screen reader announcements with enhanced context from helper/error text</li><li><strong>Focus management</strong> - Clear focus indicator with high contrast mode support</li><li><strong>Disabled state</strong> - Proper <code>disabled</code> and <code>aria-disabled</code> attributes</li></ul><h2 id="customization" tabindex="-1">Customization <a class="header-anchor" href="#customization" aria-label="Permalink to &quot;Customization&quot;">​</a></h2><p>You can customize the Select component using CSS Shadow Parts:</p><div class="language-css vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">css</span><pre class="shiki shiki-themes github-light-high-contrast github-dark-high-contrast vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-select</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">::part(</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-select</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">) {</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  border</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">2</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">px</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> solid</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> blue</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  border-radius</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">8</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">px</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  font-size</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">1.2</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">rem</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-select</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">::part(</span><span style="--shiki-light:#024C1A;--shiki-dark:#72F088;">ag-select</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">)</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">:focus</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;"> {</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  border-color</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">darkblue</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">;</span></span>
<span class="line"><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">  box-shadow</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">: </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">0</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 0</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 0</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> 3</span><span style="--shiki-light:#A0111F;--shiki-dark:#FF9492;">px</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;"> rgba</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">(</span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">0</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">, </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">0</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">, </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">255</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">, </span><span style="--shiki-light:#023B95;--shiki-dark:#91CBFF;">0.3</span><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">);</span></span>
<span class="line"><span style="--shiki-light:#0E1116;--shiki-dark:#F0F3F6;">}</span></span></code></pre></div><h2 id="design-tokens" tabindex="-1">Design Tokens <a class="header-anchor" href="#design-tokens" aria-label="Permalink to &quot;Design Tokens&quot;">​</a></h2><p>The Select component uses the following design tokens:</p><ul><li><code>--ag-space-*</code> - Padding and spacing</li><li><code>--ag-font-size-*</code> - Font sizes for different sizes</li><li><code>--ag-text-primary</code> - Text color</li><li><code>--ag-border</code> - Border color</li><li><code>--ag-radius-md</code> - Border radius</li><li><code>--ag-focus-ring-color</code> - Focus ring color</li><li><code>--ag-disabled-bg</code> - Disabled background</li><li><code>--ag-transition-fast</code> - Transition timing</li></ul><h2 id="best-practices" tabindex="-1">Best Practices <a class="header-anchor" href="#best-practices" aria-label="Permalink to &quot;Best Practices&quot;">​</a></h2><ol><li><strong>Always provide a label</strong> - Use visible labels for better accessibility</li><li><strong>Include a default option</strong> - Provide a placeholder/prompt option with empty value</li><li><strong>Use meaningful option text</strong> - Clear, descriptive option labels</li><li><strong>Consider multiple select</strong> - For selecting multiple items, set <code>multiple</code> and <code>multipleSize</code></li><li><strong>Handle change events</strong> - Process selection changes appropriately</li><li><strong>Disable when needed</strong> - Use <code>disabled</code> for unavailable states</li><li><strong>Size appropriately</strong> - Use <code>size</code> prop for visual hierarchy</li></ol><h2 id="related-components" tabindex="-1">Related Components <a class="header-anchor" href="#related-components" aria-label="Permalink to &quot;Related Components&quot;">​</a></h2><ul><li><a href="/components/input">Input</a> - For text input</li><li><a href="/components/radio">Radio</a> - For single selection from visible options</li><li><a href="/components/checkbox">Checkbox</a> - For multiple selections with checkboxes</li></ul>`,29))]))}});export{Ze as __pageData,et as default};
