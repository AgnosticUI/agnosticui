import{a as x,b as d,A as g,i as B,z as n}from"./property-DWxJJOKy.CE5BF6tB.js";import{n as k}from"./state-BoEG-B2e.CvE6gQ8K.js";import{f as S}from"./query-h1h36oxg.BZVZ0KAY.js";import{X as p}from"./Button.-aiLhT2S.js";import{o as _}from"./slot.CsrcmCtp.js";import{i as z,u as L,t as v,a as E}from"./form-control-utils.gX_srFbu.js";import{c as C,_ as q}from"./face-mixin.D30woNGH.js";import{d as I,o as c,c as b,r as m,e as $,K as A}from"./framework.Bi7GqjPr.js";var T=Object.defineProperty,a=(i,e,r,s)=>{for(var o=void 0,u=i.length-1,h;u>=0;u--)(h=i[u])&&(o=h(e,r,o)||o);return o&&T(e,r,o),o};const f=class extends C(x){constructor(){super(),this._ids=z("ag-input"),this._hasLeftAddon=!1,this._hasRightAddon=!1,this.label="",this.labelHidden=!1,this.labelPosition="top",this.noLabel=!1,this.ariaLabel="",this.type="text",this.value="",this.placeholder="",this.rows=4,this.cols=50,this.size="default",this.capsule=!1,this.rounded=!1,this.underlined=!1,this.underlinedWithBackground=!1,this.inline=!1,this.min="",this.max="",this.required=!1,this.disabled=!1,this.readonly=!1,this.invalid=!1,this.errorMessage="",this.helpText=""}get controlElement(){return this._inputElement}getValue(){var e;return((e=this._inputElement)==null?void 0:e.value)??""}setValue(e){this._inputElement&&(this._inputElement.value=e,this.value=e)}select(){var e;(e=this._inputElement)==null||e.select()}formResetCallback(){this.value="",this._internals.setFormValue(""),this._internals.setValidity({}),this._syncStates()}formStateRestoreCallback(e,r){this.value=typeof e=="string"?e:"",this._internals.setFormValue(this.value),this._syncValidity(),this._syncStates()}_syncStates(){this._setState("disabled",this.disabled),this._setState("readonly",this.readonly),this._setState("required",this.required),this._setState("invalid",!this._internals.validity.valid)}_syncValidity(){q(this._internals,this._inputElement)}_handleSlotChange(e){const r=e.target,s=r.name;s==="addon-left"?this._hasLeftAddon=_(r):s==="addon-right"&&(this._hasRightAddon=_(r)),this.requestUpdate()}_handleInput(e){const r=e.target;this.value=r.value,this._internals.setFormValue(this.value),this._syncValidity(),this.onInput&&this.onInput(e)}_handleChange(e){const r=e.target;this.value=r.value,this._internals.setFormValue(this.value),this._syncValidity(),this.onChange&&this.onChange(e),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}_handleFocus(e){this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0,relatedTarget:e.relatedTarget})),this.onFocus&&this.onFocus(e)}_handleBlur(e){this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0,relatedTarget:e.relatedTarget})),this.onBlur&&this.onBlur(e)}_handleClick(e){this.onClick&&this.onClick(e)}_getAriaDescribedBy(){return L({helperId:this._ids.helperId,errorId:this._ids.errorId,hasHelper:!!this.helpText,hasError:this.invalid&&!!this.errorMessage})}_supportsMinMax(){return["date","datetime-local","month","time","week","number","range"].includes(this.type)}_renderInputElement(){const e=this.type==="textarea",r=this._getAriaDescribedBy(),s=[];return r&&s.push(r),e?d`
        <textarea
          id="${this._ids.inputId}"
          part="ag-textarea"
          class="ag-input__textarea"
          .value="${this.value}"
          placeholder="${p(this.placeholder||void 0)}"
          rows="${this.rows}"
          cols="${this.cols}"
          ?required="${this.required}"
          ?disabled="${this.disabled}"
          ?readonly="${this.readonly}"
          aria-required="${this.required?"true":"false"}"
          aria-invalid="${this.invalid?"true":"false"}"
          aria-label="${p(this.ariaLabel||void 0)}"
          aria-describedby="${s.length>0?s.join(" "):p(void 0)}"
          @click=${this._handleClick}
          @input=${this._handleInput}
          @change=${this._handleChange}
          @focus=${this._handleFocus}
          @blur=${this._handleBlur}
        ></textarea>
      `:d`
      <input
        type="${this.type}"
        id="${this._ids.inputId}"
        part="ag-input"
        class="ag-input__input"
        .value="${this.value}"
        placeholder="${p(this.placeholder||void 0)}"
        min="${p(this._supportsMinMax()&&this.min?this.min:void 0)}"
        max="${p(this._supportsMinMax()&&this.max?this.max:void 0)}"
        ?required="${this.required}"
        ?disabled="${this.disabled}"
        ?readonly="${this.readonly}"
        aria-required="${this.required?"true":"false"}"
        aria-invalid="${this.invalid?"true":"false"}"
        aria-label="${p(this.ariaLabel||void 0)}"
        aria-describedby="${s.length>0?s.join(" "):p(void 0)}"
        @click=${this._handleClick}
        @input=${this._handleInput}
        @change=${this._handleChange}
        @focus=${this._handleFocus}
        @blur=${this._handleBlur}
      />
    `}updated(e){super.updated(e);const r=e.has("value")||e.has("required")||e.has("type")||e.has("min")||e.has("max");e.has("value")&&this._internals.setFormValue(this.value??""),r&&this._syncValidity(),(r||e.has("disabled")||e.has("readonly")||e.has("invalid"))&&this._syncStates()}firstUpdated(){this._internals.setFormValue(this.value??""),this._syncValidity(),this._syncStates(),setTimeout(()=>{var u,h;const e=(u=this.shadowRoot)==null?void 0:u.querySelector('slot[name="addon-left"]'),r=(h=this.shadowRoot)==null?void 0:h.querySelector('slot[name="addon-right"]'),s=this._hasLeftAddon,o=this._hasRightAddon;this._hasLeftAddon=_(e),this._hasRightAddon=_(r),(s!==this._hasLeftAddon||o!==this._hasRightAddon)&&this.requestUpdate()},0)}_renderLabel(){if(!this.label||this.noLabel)return g;const e=[];return v(this.labelPosition)?(e.push("ag-form-control__label--horizontal"),e.push(`ag-form-control__label--${this.labelPosition}`),e.push("ag-input__label--horizontal"),e.push(`ag-input__label--${this.labelPosition}`)):this.labelPosition==="bottom"&&(e.push(`ag-form-control__label--${this.labelPosition}`),e.push(`ag-input__label--${this.labelPosition}`)),d`
      <label
        id="${this._ids.labelId}"
        for="${this._ids.inputId}"
        class="ag-form-control__label ag-input__label ${this.labelHidden?"ag-form-control__label--hidden ag-input__label--hidden":""} ${e.join(" ")}"
        part="ag-input-label"
      >
        ${this.label}
        ${this.required?d`
              <span class="ag-form-control__required ag-input__required" part="ag-input-required" aria-hidden="true">*</span>
            `:g}
      </label>
    `}_renderHelper(){return this.helpText?d`
      <div
        id="${this._ids.helperId}"
        class="ag-form-control__helper ag-input__help"
        part="ag-input-help"
      >
        ${this.helpText}
      </div>
    `:g}_renderError(){return d`
      <div
        id="${this._ids.errorId}"
        class="ag-form-control__error ag-input__error"
        part="ag-input-error"
        role="alert"
        aria-atomic="true"
        ?hidden="${!this.invalid||!this.errorMessage}"
      >
        ${this.errorMessage||""}
      </div>
    `}render(){const e=this._hasLeftAddon||this._hasRightAddon,r=v(this.labelPosition),s=["ag-input"];this.size==="small"&&s.push("ag-input--small"),this.size==="large"&&s.push("ag-input--large"),this.rounded&&s.push("ag-input--rounded"),this.underlined&&s.push("ag-input--underlined"),this.underlinedWithBackground&&s.push("ag-input--underlined-with-background");const o=e?d`
          <div class="ag-input__field" part="ag-input-field-wrapper">
            ${this._hasLeftAddon?d`
                  <div class="ag-input__addon ag-input__addon--left" part="ag-input-addon-left">
                    <slot name="addon-left" @slotchange=${this._handleSlotChange}></slot>
                  </div>
                `:d`
                  <slot name="addon-left" @slotchange=${this._handleSlotChange} style="display: none;"></slot>
                `}

            ${this._renderInputElement()}

            ${this._hasRightAddon?d`
                  <div class="ag-input__addon ag-input__addon--right" part="ag-input-addon-right">
                    <slot name="addon-right" @slotchange=${this._handleSlotChange}></slot>
                  </div>
                `:d`
                  <slot name="addon-right" @slotchange=${this._handleSlotChange} style="display: none;"></slot>
                `}
          </div>
        `:d`
          ${this._renderInputElement()}
          <slot name="addon-left" @slotchange=${this._handleSlotChange} style="display: none;"></slot>
          <slot name="addon-right" @slotchange=${this._handleSlotChange} style="display: none;"></slot>
        `;return r?d`
        <div class="${s.join(" ")}" part="ag-input-wrapper">
          <div class="ag-form-control--horizontal">
            ${this._renderLabel()}
            ${o}
          </div>
          ${this.helpText?this._renderHelper():g}
          ${this._renderError()}
        </div>
      `:this.labelPosition==="bottom"?d`
        <div class="${s.join(" ")}" part="ag-input-wrapper">
          ${o}
          ${this.helpText?this._renderHelper():g}
          ${this._renderError()}
          ${this._renderLabel()}
        </div>
      `:d`
      <div class="${s.join(" ")}" part="ag-input-wrapper">
        ${this._renderLabel()}
        ${this.helpText?this._renderHelper():g}
        ${this._renderError()}
        ${o}
      </div>
    `}};f.shadowRootOptions={...x.shadowRootOptions,delegatesFocus:!0},f.styles=[E,B`
      :host {
        display: block;
      }

      :host([inline]) {
        display: inline-block;
      }

      /* Wrapper with size classes */
      .ag-input {
        display: block;
      }

      .ag-input--small {
        /* Size-specific wrapper styling if needed */
      }

      .ag-input--large {
        /* Size-specific wrapper styling if needed */
      }

      .ag-input--rounded {
        /* Rounded variant wrapper styling if needed */
      }

      .ag-input--underlined {
        /* Underlined variant wrapper styling if needed */
      }

      .ag-input--underlined-with-background {
        /* Underlined with background wrapper styling if needed */
      }

      /* Input & Textarea Base Styles */
      .ag-input__input,
      .ag-input__textarea {
        box-sizing: border-box;
        width: 100%;
        padding: var(--ag-space-2) var(--ag-space-3);
        font-size: var(--ag-font-size-sm);
        line-height: var(--ag-line-height-base);
        color: var(--ag-text-primary);
        background-color: var(--ag-background-primary);
        border: 1px solid var(--ag-border-subtle);
        border-radius: 0;
        transition: all var(--ag-motion-medium);
      }

      .ag-input__input::placeholder,
      .ag-input__textarea::placeholder {
        font-size: var(--ag-font-size-sm);
        color: var(--ag-text-muted);
        opacity: 1;
      }

      .ag-input__input:focus-visible,
      .ag-input__textarea:focus-visible {
        outline: var(--ag-focus-width) solid rgba(var(--ag-focus), 0.5);
        outline-offset: var(--ag-focus-offset);
        border-color: rgba(var(--ag-focus), 0.6);
      }

      .ag-input__textarea {
        resize: vertical;
        font-family: inherit; /* Ensure textarea uses same font as input */
      }

      /* Sizes */
      :host([size="small"]) .ag-input__input,
      :host([size="small"]) .ag-input__textarea {
        padding: var(--ag-space-1) var(--ag-space-2);
        font-size: var(--ag-font-size-sm);
      }

      :host([size="large"]) .ag-input__input,
      :host([size="large"]) .ag-input__textarea {
        padding: var(--ag-space-3) var(--ag-space-4);
        font-size: var(--ag-font-size-lg);
      }

      /* Variants */
      :host([capsule]) .ag-input__input,
      :host([capsule]) .ag-input__textarea {
        border-radius: var(--ag-radius-full);
      }

      :host([rounded]) .ag-input__input,
      :host([rounded]) .ag-input__textarea {
        border-radius: var(--ag-radius-md);
      }

      :host([underlined]) .ag-input__input,
      :host([underlined]) .ag-input__textarea {
        border-radius: 0;
        border-width: 0 0 1px 0;
      }

      :host([underlined-with-background]) .ag-input__input,
      :host([underlined-with-background]) .ag-input__textarea {
        border-radius: 0;
        border-width: 0 0 1px 0;
        background-color: var(--ag-background-secondary);
      }

      /* States */
      :host([disabled]) .ag-input__input,
      :host([disabled]) .ag-input__textarea {
        background-color: var(--ag-background-disabled);
        color: var(--ag-text-muted);
        cursor: not-allowed;
      }

      :host([invalid]) .ag-input__input,
      :host([invalid]) .ag-input__textarea {
        border-color: var(--ag-error-text);
      }

      :host([invalid]) .ag-input__input:focus-visible,
      :host([invalid]) .ag-input__textarea:focus-visible {
        border-color: rgba(var(--ag-danger-rgb), 0.6);
        outline-color: rgba(var(--ag-danger-rgb), 0.5);
      }

      /* Addons */
      .ag-input__field {
        display: flex;
        align-items: stretch;
      }

      .ag-input__addon {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--ag-space-2) var(--ag-space-3);
        font-size: var(--ag-font-size-base);
        line-height: var(--ag-line-height-base);
        color: var(--ag-text-primary);
        border: 1px solid var(--ag-border-subtle);
      }

      /* Ensure nested content (icons, svgs) is also centered */
      .ag-input__addon ::slotted(*) {
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ag-input__addon--left {
        border-inline-end: 0;
        border-radius: var(--ag-radius-md) 0 0 var(--ag-radius-md);
      }

      .ag-input__addon--right {
        border-inline-start: 0;
        border-radius: 0 var(--ag-radius-md) var(--ag-radius-md) 0;
      }

      /* When left addon is present */
      .ag-input__field:has(.ag-input__addon--left) .ag-input__input,
      .ag-input__field:has(.ag-input__addon--left) .ag-input__textarea {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
      }

      /* When right addon is present */
      .ag-input__field:has(.ag-input__addon--right) .ag-input__input,
      .ag-input__field:has(.ag-input__addon--right) .ag-input__textarea {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
      }

      .ag-input__field .ag-input__input,
      .ag-input__field .ag-input__textarea {
        flex: 1;
      }

      /* Capsule variant with addons */
      :host([capsule]) .ag-input__addon--left {
        border-radius: var(--ag-radius-full) 0 0 var(--ag-radius-full);
        padding: var(--ag-space-2) var(--ag-space-4);
      }

      :host([capsule]) .ag-input__addon--right {
        border-radius: 0 var(--ag-radius-full) var(--ag-radius-full) 0;
        padding: var(--ag-space-2) var(--ag-space-4);
      }

      /* Remove border on INPUT where it meets the addon for capsule */
      :host([capsule]) .ag-input__field:has(.ag-input__addon--left) .ag-input__input,
      :host([capsule]) .ag-input__field:has(.ag-input__addon--left) .ag-input__textarea {
        border-inline-start: 0;
      }

      :host([capsule]) .ag-input__field:has(.ag-input__addon--right) .ag-input__input,
      :host([capsule]) .ag-input__field:has(.ag-input__addon--right) .ag-input__textarea {
        border-inline-end: 0;
      }

      /* Underlined variant with addons */
      :host([underlined]) .ag-input__addon,
      :host([underlined-with-background]) .ag-input__addon {
        border-top: 0;
        border-radius: 0;
        background: transparent;
      }

      :host([underlined]) .ag-input__addon--left,
      :host([underlined-with-background]) .ag-input__addon--left {
        border-inline-start: 0;
        border-inline-end: 0;
      }

      :host([underlined]) .ag-input__addon--right,
      :host([underlined-with-background]) .ag-input__addon--right {
        border-inline-end: 0;
        border-inline-start: 0;
      }

      /* Remove border on INPUT where it meets the addon for underlined */
      :host([underlined]) .ag-input__field:has(.ag-input__addon--left) .ag-input__input,
      :host([underlined]) .ag-input__field:has(.ag-input__addon--left) .ag-input__textarea,
      :host([underlined-with-background]) .ag-input__field:has(.ag-input__addon--left) .ag-input__input,
      :host([underlined-with-background]) .ag-input__field:has(.ag-input__addon--left) .ag-input__textarea {
        border-inline-start: 0;
      }

      :host([underlined]) .ag-input__field:has(.ag-input__addon--right) .ag-input__input,
      :host([underlined]) .ag-input__field:has(.ag-input__addon--right) .ag-input__textarea,
      :host([underlined-with-background]) .ag-input__field:has(.ag-input__addon--right) .ag-input__input,
      :host([underlined-with-background]) .ag-input__field:has(.ag-input__addon--right) .ag-input__textarea {
        border-inline-end: 0;
      }

      /* Underlined with background variant - add background to addon */
      :host([underlined-with-background]) .ag-input__addon {
        background-color: var(--ag-background-secondary);
      }
    `];let t=f;a([S("input, textarea")],t.prototype,"_inputElement");a([n({type:String})],t.prototype,"label");a([n({type:Boolean,attribute:"label-hidden"})],t.prototype,"labelHidden");a([n({type:String,attribute:"label-position"})],t.prototype,"labelPosition");a([n({type:Boolean,attribute:"no-label"})],t.prototype,"noLabel");a([n({type:String,attribute:"aria-label"})],t.prototype,"ariaLabel");a([n({type:String})],t.prototype,"type");a([n({type:String,reflect:!0})],t.prototype,"value");a([n({type:String})],t.prototype,"placeholder");a([n({type:Number})],t.prototype,"rows");a([n({type:Number})],t.prototype,"cols");a([n({type:String,reflect:!0})],t.prototype,"size");a([n({type:Boolean,reflect:!0})],t.prototype,"capsule");a([n({type:Boolean,reflect:!0})],t.prototype,"rounded");a([n({type:Boolean,reflect:!0})],t.prototype,"underlined");a([n({type:Boolean,reflect:!0,attribute:"underlined-with-background"})],t.prototype,"underlinedWithBackground");a([n({type:Boolean,reflect:!0})],t.prototype,"inline");a([n({type:String})],t.prototype,"min");a([n({type:String})],t.prototype,"max");a([n({type:Boolean,reflect:!0})],t.prototype,"required");a([n({type:Boolean,reflect:!0})],t.prototype,"disabled");a([n({type:Boolean,reflect:!0})],t.prototype,"readonly");a([n({type:Boolean,reflect:!0})],t.prototype,"invalid");a([n({type:String,attribute:"error-message"})],t.prototype,"errorMessage");a([n({type:String,attribute:"help-text"})],t.prototype,"helpText");a([n({attribute:!1})],t.prototype,"onClick");a([n({attribute:!1})],t.prototype,"onInput");a([n({attribute:!1})],t.prototype,"onChange");a([n({attribute:!1})],t.prototype,"onFocus");a([n({attribute:!1})],t.prototype,"onBlur");a([k()],t.prototype,"_hasLeftAddon");a([k()],t.prototype,"_hasRightAddon");customElements.get("ag-input")||customElements.define("ag-input",t);const P=["name",".value",".labelHidden",".noLabel",".capsule",".rounded",".underlined",".underlinedWithBackground",".inline",".required",".disabled",".readonly",".invalid","type","placeholder","label","labelPosition","ariaLabel","helpText","errorMessage","size","rows","cols","min","max"],V={key:0,slot:"addon-left"},R={key:1,slot:"addon-right"},K=I({__name:"VueInput",props:{label:{default:""},labelHidden:{type:Boolean,default:!1},labelPosition:{},noLabel:{type:Boolean,default:!1},ariaLabel:{default:""},name:{},type:{default:"text"},value:{default:""},placeholder:{default:""},rows:{default:4},cols:{default:50},size:{default:"default"},capsule:{type:Boolean,default:!1},rounded:{type:Boolean,default:!1},underlined:{type:Boolean,default:!1},underlinedWithBackground:{type:Boolean,default:!1},inline:{type:Boolean,default:!1},min:{},max:{},required:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},invalid:{type:Boolean,default:!1},errorMessage:{default:""},helpText:{default:""}},emits:["click","input","change","focus","blur","update:value"],setup(i,{emit:e}){const r=e,s=l=>{r("click",l)},o=l=>{r("input",l);const y=l.target;r("update:value",y.value)},u=l=>{r("change",l)},h=l=>{r("focus",l)},w=l=>{r("blur",l)};return(l,y)=>(c(),b("ag-input",A({name:i.name,".value":i.value,".labelHidden":i.labelHidden,".noLabel":i.noLabel,".capsule":i.capsule,".rounded":i.rounded,".underlined":i.underlined,".underlinedWithBackground":i.underlinedWithBackground,".inline":i.inline,".required":i.required,".disabled":i.disabled,".readonly":i.readonly,".invalid":i.invalid,type:i.type,placeholder:i.placeholder,label:i.label,labelPosition:i.labelPosition,ariaLabel:i.ariaLabel,helpText:i.helpText,errorMessage:i.errorMessage,size:i.size,rows:i.rows,cols:i.cols,min:i.min,max:i.max,onClick:s,onInput:o,onChange:u,onFocus:h,onBlur:w},l.$attrs),[l.$slots["addon-left"]?(c(),b("span",V,[m(l.$slots,"addon-left")])):$("",!0),l.$slots["addon-right"]?(c(),b("span",R,[m(l.$slots,"addon-right")])):$("",!0)],48,P))}});export{K as L};
