var G=Object.defineProperty;var T=(r,t,e)=>t in r?G(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var E=(r,t,e)=>T(r,typeof t!="symbol"?t+"":t,e);import{A as J}from"./chunks/AlphaWarning.CGLV1OT6.js";import{i as U,z as v}from"./chunks/property-DWxJJOKy.CE5BF6tB.js";import{t as D}from"./chunks/IconButton.Dg2dna-c.js";import{t as O}from"./chunks/motion.styles.BXro7uwA.js";import{d as A,o as C,c as w,r as $,K as X,p as Z,_ as Q,C as h,j as n,a as o,E as s,w as a,ag as q,k as B}from"./chunks/framework.Bi7GqjPr.js";import{B as K}from"./chunks/VueAlert.vue_vue_type_script_setup_true_lang-C7RZX7eo.vLJt0ZXw.js";import{S as Y}from"./chunks/settings.YeMbhNBi.js";import{c as I}from"./chunks/createLucideIcon.C_el06Ah.js";import{P as ss}from"./chunks/plus.B3yF4PIU.js";import{C as ns}from"./chunks/check.CxYgGltu.js";import{S as is}from"./chunks/star.DXE7FlGz.js";import{S as as}from"./chunks/send.BDKxzBYO.js";import{M as ts}from"./chunks/message-circle.CPE2My0n.js";import{B as es,S as ls}from"./chunks/square-pen.D7dg_XLM.js";import{S as os}from"./chunks/search.CSHdj5Rw.js";import{H as rs}from"./chunks/house.DOtTdKod.js";import{M as hs}from"./chunks/menu.BpUj6Cej.js";import{T as ps}from"./chunks/trash-2.Bbf1SJpC.js";import{B as ks}from"./chunks/bell.DhFVOac1.js";import{D as ds}from"./chunks/download.D0io8pVV.js";import{H as cs}from"./chunks/heart.B_voZihm.js";import{i as us,a as Fs,x as gs,F as xs}from"./chunks/lit-element.CDSrJs6x.js";import"./chunks/Alert.CyL4EZyk.js";import"./chunks/Button.-aiLhT2S.js";import"./chunks/state-BoEG-B2e.CvE6gQ8K.js";import"./chunks/sdk.m.BVbBkLib.js";import"./chunks/Icon.CkXn3lZO.js";import"./chunks/zap.B7Ur8l63.js";import"./chunks/CloseButton.BRmg7mEo.js";/**
 * @license lucide-vue-next v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fs=I("minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);/**
 * @license lucide-vue-next v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ys=I("thumbs-up",[["path",{d:"M7 10v12",key:"1qc93n"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",key:"emmmcr"}]]);var vs=Object.defineProperty,b=(r,t,e,F)=>{for(var k=void 0,g=r.length-1,l;g>=0;g--)(l=r[g])&&(k=l(t,e,k)||k);return k&&vs(t,e,k),k};const L=class extends D{constructor(){super(),this.fxSpeed="md",this.fxEase="ease",this.fxDisabled=!1}firstUpdated(t){var e;(e=super.firstUpdated)==null||e.call(this,t),this._applyFxClasses(),this._applyFxCustomProperties()}updated(t){super.updated(t),(t.has("fx")||t.has("fxDisabled"))&&this._applyFxClasses(),(t.has("fxSpeed")||t.has("fxEase"))&&this._applyFxCustomProperties()}_applyFxClasses(){var e;const t=(e=this.shadowRoot)==null?void 0:e.querySelector("button");t&&(t.classList.forEach(F=>{F.startsWith("ag-fx-")&&t.classList.remove(F)}),this.fx&&t.classList.add(`ag-fx-${this.fx}`),this.fxDisabled&&t.classList.add("ag-fx-disabled"))}_applyFxCustomProperties(){this.style.setProperty("--ag-fx-duration",`var(--ag-fx-duration-${this.fxSpeed})`),this.style.setProperty("--ag-fx-ease",`var(--ag-fx-ease-${this.fxEase})`)}};L.styles=[D.styles,O,U`
      /* ========================================
         OVERRIDE PARENT HOVER BACKGROUNDS
         These compete with FX effects
         ======================================== */

      :host([variant="primary"]) button:hover {
        background: var(--ag-primary-dark);
      }

      :host([variant="secondary"]) button:hover {
        background: var(--ag-neutral-500);
      }

      :host([variant="success"]) button:hover {
        background: var(--ag-success-dark);
      }

      :host([variant="warning"]) button:hover {
        background: var(--ag-warning-dark);
      }

      :host([variant="danger"]) button:hover {
        background: var(--ag-danger-dark);
      }

      :host([variant="monochrome"]) button:hover {
        background: var(--ag-background-secondary-inverted);
      }

      /* ========================================
         FX EFFECT CLASSES
         Classes are applied directly to button element
         Note: Keyframes are imported from motionStyles
         ======================================== */

      /* Hover-triggered effects */
      button.ag-fx-bounce:hover {
        animation: ag-fx-bounce var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease);
      }

      button.ag-fx-pulse:hover {
        animation: ag-fx-pulse var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease);
      }

      button.ag-fx-jelly:hover {
        animation: ag-fx-jelly var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease);
      }

      /* Active/press-triggered effects */
      button.ag-fx-press-pop:active {
        animation: ag-fx-press-pop var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease);
      }

      /* Entrance effect - plays once on mount */
      button.ag-fx-slide-in {
        animation: ag-fx-slide-in var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease);
      }

      /* ========================================
         ADDITIONAL EFFECT CLASSES
         ======================================== */

      /* Grow */
      button.ag-fx-grow:hover {
        animation: ag-fx-grow var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease) forwards;
      }

      /* Shrink */
      button.ag-fx-shrink:hover {
        animation: ag-fx-shrink var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease) forwards;
      }

      /* Push */
      button.ag-fx-push:hover {
        animation: ag-fx-push var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease);
      }

      /* Shake */
      button.ag-fx-shake:hover {
        animation: ag-fx-shake var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease);
      }

      /* Wobble */
      button.ag-fx-wobble:hover {
        animation: ag-fx-wobble var(--ag-fx-duration, 200ms) var(--ag-fx-ease, ease);
      }

      /* Pulse-Wobble Sequential */
      button.ag-fx-pulse-wobble:hover {
        animation:
          ag-fx-grow 200ms var(--ag-fx-ease-spring-lg) 0ms,
          ag-fx-wobble 200ms var(--ag-fx-ease-spring-md) 200ms;
      }

      /* Disabled FX */
      button.ag-fx-disabled {
        animation: none !important;
      }

      button.ag-fx-disabled::after {
        animation: none !important;
      }

      /* Automatic reduced-motion support */
      @media (prefers-reduced-motion: reduce) {
        button.ag-fx-bounce,
        button.ag-fx-pulse,
        button.ag-fx-jelly,
        button.ag-fx-press-pop,
        button.ag-fx-slide-in,
        button.ag-fx-grow,
        button.ag-fx-shrink,
        button.ag-fx-push,
        button.ag-fx-shake,
        button.ag-fx-wobble,
        button.ag-fx-pulse-wobble {
          animation-duration: 0.01ms !important;
          transition-duration: 0.01ms !important;
        }
      }
    `];let y=L;b([v({type:String})],y.prototype,"fx");b([v({type:String,attribute:"fx-speed"})],y.prototype,"fxSpeed");b([v({type:String,attribute:"fx-ease"})],y.prototype,"fxEase");b([v({type:Boolean,reflect:!0,attribute:"fx-disabled"})],y.prototype,"fxDisabled");customElements.get("ag-icon-button-fx")||customElements.define("ag-icon-button-fx",y);const bs=[".disabled",".pressed",".loading",".label",".icon",".unicode",".fx",".fxDisabled","type","variant","size","fx-speed","fx-ease"],ms=A({__name:"VueIconButtonFx",props:{label:{default:""},icon:{default:""},unicode:{default:""},size:{default:"md"},variant:{default:"ghost"},type:{default:"button"},disabled:{type:Boolean,default:!1},pressed:{type:Boolean,default:!1},loading:{type:Boolean,default:!1},fx:{},fxSpeed:{default:"md"},fxEase:{default:"ease"},fxDisabled:{type:Boolean,default:!1}},emits:["click","icon-button-click","icon-button-activate"],setup(r,{emit:t}){const e=t,F=Z(),k=i=>{e("click",i)},g=i=>{e("icon-button-click",i.detail)},l=i=>{e("icon-button-activate",i.detail)};return(i,p)=>(C(),w("ag-icon-button-fx",X({ref_key:"iconButtonFxRef",ref:F,".disabled":r.disabled,".pressed":r.pressed,".loading":r.loading,".label":r.label,".icon":r.icon,".unicode":r.unicode,".fx":r.fx,".fxDisabled":r.fxDisabled,type:r.type,variant:r.variant,size:r.size,"fx-speed":r.fxSpeed,"fx-ease":r.fxEase,onClick:k,onIconButtonClick:g,onIconButtonActivate:l},i.$attrs),[$(i.$slots,"default")],48,bs))}}),Bs=A({name:"IconButtonFxExamples",components:{VueIconButtonFx:ms,VueAlert:K,Heart:cs,Download:ds,Bell:ks,Trash2:ps,Menu:hs,Home:rs,Search:os,Edit:ls,Bookmark:es,ThumbsUp:ys,MessageCircle:ts,Send:as,Star:is,Check:ns,Plus:ss,Minus:fs,Settings:Y}}),Cs={class:"examples-container"},ws={class:"example-section"},Es={class:"effect-group"},Ds={class:"stacked-mobile"},As={class:"effect-group"},qs={class:"stacked-mobile"},Is={class:"effect-group"},Ls={class:"stacked-mobile"},Ss={class:"effect-group"},Vs={class:"stacked-mobile"},Ms={class:"effect-group"},js={class:"stacked-mobile"},Ps={class:"effect-group"},Rs={class:"stacked-mobile"},Ws={class:"effect-group"},_s={class:"stacked-mobile"},Hs={class:"effect-group"},zs={class:"stacked-mobile"},Ns={class:"effect-group"},Gs={class:"stacked-mobile"},Ts={class:"example-section"},Js={class:"stacked-mobile"},Us={class:"example-section"},Os={class:"mbe4"},$s={class:"stacked",style:{width:"40%"}},Xs={class:"example-section"},Zs={class:"stacked-mobile"},Qs={class:"example-section"},Ks={class:"use-case-group"},Ys={class:"stacked-mobile"},sn={class:"use-case-group"},nn={class:"stacked-mobile"},an={class:"use-case-group"},tn={class:"stacked-mobile"},en={class:"use-case-group"},ln={class:"stacked-mobile"},on={class:"example-section"},rn={class:"stacked-mobile"};function hn(r,t,e,F,k,g){const l=h("Heart"),i=h("VueIconButtonFx"),p=h("Check"),u=h("Star"),d=h("Trash2"),V=h("Settings"),m=h("Download"),c=h("Bell"),x=h("Plus"),f=h("Minus"),M=h("VueAlert"),j=h("Menu"),P=h("Home"),R=h("Search"),W=h("Edit"),_=h("Bookmark"),H=h("ThumbsUp"),z=h("MessageCircle"),N=h("Send");return C(),w("div",Cs,[n("section",ws,[t[9]||(t[9]=n("div",{class:"mbe4"},[n("h2",null,"Basic Effects"),n("p",{class:"example-description"},"All available effects")],-1)),n("div",Es,[t[0]||(t[0]=n("h3",null,[o("Pulse "),n("span",{class:"effect-type"},"Scale grow (hover)")],-1)),n("div",Ds,[s(i,{fx:"pulse",variant:"primary",label:"Pulse Primary"},{default:a(()=>[s(l)]),_:1}),s(i,{fx:"pulse",variant:"success",label:"Pulse Success"},{default:a(()=>[s(p)]),_:1}),s(i,{fx:"pulse",variant:"warning",label:"Pulse Warning"},{default:a(()=>[s(u)]),_:1}),s(i,{fx:"pulse",variant:"danger",label:"Pulse Danger"},{default:a(()=>[s(d)]),_:1}),s(i,{fx:"pulse",variant:"ghost",label:"Pulse Ghost"},{default:a(()=>[s(V)]),_:1}),s(i,{fx:"pulse",variant:"primary",label:"Pulse Large"},{default:a(()=>[s(l)]),_:1})])]),n("div",As,[t[1]||(t[1]=n("h3",null,[o("Bounce "),n("span",{class:"effect-type"},"Vertical pop (hover)")],-1)),n("div",qs,[s(i,{fx:"bounce",variant:"primary",label:"Bounce Primary"},{default:a(()=>[s(m)]),_:1}),s(i,{fx:"bounce",variant:"success",label:"Bounce Success"},{default:a(()=>[s(p)]),_:1}),s(i,{fx:"bounce",variant:"warning",label:"Bounce Warning"},{default:a(()=>[s(c)]),_:1}),s(i,{fx:"bounce",variant:"danger",label:"Bounce Danger"},{default:a(()=>[s(d)]),_:1}),s(i,{fx:"bounce",variant:"ghost",label:"Bounce Ghost"},{default:a(()=>[s(m)]),_:1}),s(i,{fx:"bounce",variant:"success",label:"Bounce Large"},{default:a(()=>[s(m)]),_:1})])]),n("div",Is,[t[2]||(t[2]=n("h3",null,[o("Wobble "),n("span",{class:"effect-type"},"Rotate wobble (hover)")],-1)),n("div",Ls,[s(i,{fx:"wobble",variant:"primary",label:"Wobble Primary"},{default:a(()=>[s(c)]),_:1}),s(i,{fx:"wobble",variant:"success",label:"Wobble Success"},{default:a(()=>[s(p)]),_:1}),s(i,{fx:"wobble",variant:"warning",label:"Wobble Warning"},{default:a(()=>[s(c)]),_:1}),s(i,{fx:"wobble",variant:"danger",label:"Wobble Danger"},{default:a(()=>[s(c)]),_:1}),s(i,{fx:"wobble",variant:"ghost",label:"Wobble Ghost"},{default:a(()=>[s(c)]),_:1}),s(i,{fx:"wobble",variant:"warning",label:"Wobble Large"},{default:a(()=>[s(c)]),_:1})])]),n("div",Ss,[t[3]||(t[3]=n("h3",null,[o("Shake "),n("span",{class:"effect-type"},"Horizontal shake (hover)")],-1)),n("div",Vs,[s(i,{fx:"shake",variant:"primary",label:"Shake Primary"},{default:a(()=>[s(d)]),_:1}),s(i,{fx:"shake",variant:"success",label:"Shake Success"},{default:a(()=>[s(d)]),_:1}),s(i,{fx:"shake",variant:"warning",label:"Shake Warning"},{default:a(()=>[s(d)]),_:1}),s(i,{fx:"shake",variant:"danger",label:"Shake Danger"},{default:a(()=>[s(d)]),_:1}),s(i,{fx:"shake",variant:"ghost",label:"Shake Ghost"},{default:a(()=>[s(d)]),_:1}),s(i,{fx:"shake",variant:"danger",label:"Shake Large"},{default:a(()=>[s(d)]),_:1})])]),n("div",Ms,[t[4]||(t[4]=n("h3",null,[o("Pulse-Wobble "),n("span",{class:"effect-type"},"Sequential animation (hover)")],-1)),n("div",js,[s(i,{fx:"pulse-wobble","fx-speed":"xl",variant:"primary",label:"Pulse-Wobble Primary"},{default:a(()=>[s(l)]),_:1}),s(i,{fx:"pulse-wobble","fx-speed":"xl",variant:"success",label:"Pulse-Wobble Success"},{default:a(()=>[s(u)]),_:1}),s(i,{fx:"pulse-wobble","fx-speed":"xl",variant:"warning",label:"Pulse-Wobble Warning"},{default:a(()=>[s(c)]),_:1}),s(i,{fx:"pulse-wobble","fx-speed":"xl",variant:"danger",label:"Pulse-Wobble Danger"},{default:a(()=>[s(l)]),_:1}),s(i,{fx:"pulse-wobble","fx-speed":"xl",variant:"ghost",label:"Pulse-Wobble Ghost"},{default:a(()=>[s(l)]),_:1}),s(i,{fx:"pulse-wobble","fx-speed":"xl",variant:"primary",label:"Pulse-Wobble Large"},{default:a(()=>[s(l)]),_:1})])]),n("div",Ps,[t[5]||(t[5]=n("h3",null,[o("Jelly "),n("span",{class:"effect-type"},"Squash/stretch (hover)")],-1)),n("div",Rs,[s(i,{fx:"jelly",variant:"primary",label:"Jelly Primary"},{default:a(()=>[s(u)]),_:1}),s(i,{fx:"jelly",variant:"success",label:"Jelly Success"},{default:a(()=>[s(p)]),_:1}),s(i,{fx:"jelly",variant:"warning",label:"Jelly Warning"},{default:a(()=>[s(u)]),_:1}),s(i,{fx:"jelly",variant:"danger",label:"Jelly Danger"},{default:a(()=>[s(u)]),_:1}),s(i,{fx:"jelly",variant:"ghost",label:"Jelly Ghost"},{default:a(()=>[s(u)]),_:1}),s(i,{fx:"jelly",variant:"warning",label:"Jelly Large"},{default:a(()=>[s(u)]),_:1})])]),n("div",Ws,[t[6]||(t[6]=n("h3",null,[o("Press-Pop "),n("span",{class:"effect-type"},"Quick press (click)")],-1)),n("div",_s,[s(i,{fx:"press-pop",variant:"primary",label:"Press-Pop Primary"},{default:a(()=>[s(p)]),_:1}),s(i,{fx:"press-pop",variant:"success",label:"Press-Pop Success"},{default:a(()=>[s(p)]),_:1}),s(i,{fx:"press-pop",variant:"warning",label:"Press-Pop Warning"},{default:a(()=>[s(p)]),_:1}),s(i,{fx:"press-pop",variant:"danger",label:"Press-Pop Danger"},{default:a(()=>[s(p)]),_:1}),s(i,{fx:"press-pop",variant:"ghost",label:"Press-Pop Ghost"},{default:a(()=>[s(p)]),_:1}),s(i,{fx:"press-pop",variant:"success",label:"Press-Pop Large"},{default:a(()=>[s(p)]),_:1})])]),n("div",Hs,[t[7]||(t[7]=n("h3",null,[o("Grow "),n("span",{class:"effect-type"},"Scale up (hover)")],-1)),n("div",zs,[s(i,{fx:"grow",variant:"primary",label:"Grow Primary"},{default:a(()=>[s(x)]),_:1}),s(i,{fx:"grow",variant:"success",label:"Grow Success"},{default:a(()=>[s(x)]),_:1}),s(i,{fx:"grow",variant:"warning",label:"Grow Warning"},{default:a(()=>[s(x)]),_:1}),s(i,{fx:"grow",variant:"danger",label:"Grow Danger"},{default:a(()=>[s(x)]),_:1}),s(i,{fx:"grow",variant:"ghost",label:"Grow Ghost"},{default:a(()=>[s(x)]),_:1}),s(i,{fx:"grow",variant:"primary",label:"Grow Large"},{default:a(()=>[s(x)]),_:1})])]),n("div",Ns,[t[8]||(t[8]=n("h3",null,[o("Shrink "),n("span",{class:"effect-type"},"Scale down (hover)")],-1)),n("div",Gs,[s(i,{fx:"shrink",variant:"primary",label:"Shrink Primary"},{default:a(()=>[s(f)]),_:1}),s(i,{fx:"shrink",variant:"success",label:"Shrink Success"},{default:a(()=>[s(f)]),_:1}),s(i,{fx:"shrink",variant:"warning",label:"Shrink Warning"},{default:a(()=>[s(f)]),_:1}),s(i,{fx:"shrink",variant:"danger",label:"Shrink Danger"},{default:a(()=>[s(f)]),_:1}),s(i,{fx:"shrink",variant:"ghost",label:"Shrink Ghost"},{default:a(()=>[s(f)]),_:1}),s(i,{fx:"shrink",variant:"danger",label:"Shrink Large"},{default:a(()=>[s(f)]),_:1})])])]),n("section",Ts,[t[10]||(t[10]=n("div",{class:"mbe4"},[n("h2",null,"Speed Variations"),n("p",{class:"example-description"},[o("Control animation speed with the "),n("code",null,"fx-speed"),o(" prop")])],-1)),n("div",Js,[s(i,{fx:"pulse","fx-speed":"xs",variant:"primary",label:"Extra fast"},{default:a(()=>[s(l)]),_:1}),s(i,{fx:"pulse","fx-speed":"sm",variant:"primary",label:"Fast"},{default:a(()=>[s(l)]),_:1}),s(i,{fx:"pulse","fx-speed":"md",variant:"primary",label:"Medium"},{default:a(()=>[s(l)]),_:1}),s(i,{fx:"pulse","fx-speed":"lg",variant:"primary",label:"Slow"},{default:a(()=>[s(l)]),_:1}),s(i,{fx:"pulse","fx-speed":"xl",variant:"primary",label:"Extra slow"},{default:a(()=>[s(l)]),_:1})])]),n("section",Us,[n("div",Os,[t[12]||(t[12]=n("h2",null,"Easing Functions",-1)),t[13]||(t[13]=n("p",{class:"mbe2"},"Different easing functions create different animation feels",-1)),s(M,{"bordered-left":!0},{default:a(()=>[...t[11]||(t[11]=[o(" Examples use ",-1),n("code",null,'fx-speed="xl"',-1),o(" to make easing differences more visible. For production, prefer ",-1),n("code",null,'"sm"',-1),o(" or ",-1),n("code",null,'"md"',-1),o(" speeds. ",-1)])]),_:1})]),n("div",$s,[t[14]||(t[14]=n("span",null,[o("Ease "),n("code",null,"(ease)")],-1)),s(i,{fx:"bounce","fx-ease":"ease","fx-speed":"xl",variant:"primary",label:"Ease"},{default:a(()=>[s(l)]),_:1}),t[15]||(t[15]=n("span",null,[o("Ease In "),n("code",null,"(ease-in)")],-1)),s(i,{fx:"bounce","fx-ease":"ease-in","fx-speed":"xl",variant:"primary",label:"Ease-In"},{default:a(()=>[s(l)]),_:1}),t[16]||(t[16]=n("span",null,[o("Ease Out "),n("code",null,"(ease-out)")],-1)),s(i,{fx:"bounce","fx-ease":"ease-out","fx-speed":"xl",variant:"primary",label:"Ease-Out"},{default:a(()=>[s(l)]),_:1}),t[17]||(t[17]=n("span",null,[o("Bounce"),n("code",null,"(bounce)")],-1)),s(i,{fx:"bounce","fx-ease":"bounce","fx-speed":"xl",variant:"primary",label:"Bounce"},{default:a(()=>[s(l)]),_:1}),t[18]||(t[18]=n("span",null,[o("Spring Small "),n("code",null,"(spring-sm)")],-1)),s(i,{fx:"bounce","fx-ease":"spring-sm","fx-speed":"xl",variant:"primary",label:"Spring SM"},{default:a(()=>[s(l)]),_:1}),t[19]||(t[19]=n("span",null,[o("Spring Medium "),n("code",null,"(spring-md)")],-1)),s(i,{fx:"bounce","fx-ease":"spring-md","fx-speed":"xl",variant:"primary",label:"Spring MD"},{default:a(()=>[s(l)]),_:1}),t[20]||(t[20]=n("span",null,[o("Spring Large "),n("code",null,"(spring-lg)")],-1)),s(i,{fx:"bounce","fx-ease":"spring-lg","fx-speed":"xl",variant:"primary",label:"Spring LG"},{default:a(()=>[s(l)]),_:1})])]),n("section",Xs,[t[21]||(t[21]=q("",1)),n("div",Zs,[s(i,{fx:"pulse",size:"xs",variant:"primary",bordered:!0,label:"Extra small"},{default:a(()=>[s(l,{class:"full-w-h"})]),_:1}),s(i,{fx:"pulse",size:"sm",variant:"primary",label:"Small"},{default:a(()=>[s(l,{class:"full-w-h"})]),_:1}),s(i,{fx:"pulse",size:"md",variant:"primary",label:"Medium"},{default:a(()=>[s(l,{class:"full-w-h"})]),_:1}),s(i,{fx:"pulse",size:"lg",variant:"primary",label:"Large"},{default:a(()=>[s(l,{class:"full-w-h"})]),_:1}),s(i,{fx:"pulse",size:"xl",variant:"primary",label:"Extra large"},{default:a(()=>[s(l,{class:"full-w-h"})]),_:1})])]),n("section",Qs,[t[26]||(t[26]=n("div",{class:"mbe4"},[n("h2",null,"Common Use Cases")],-1)),n("div",Ks,[t[22]||(t[22]=n("h3",null,"Navigation",-1)),n("div",Ys,[s(i,{fx:"grow",variant:"ghost",label:"Menu"},{default:a(()=>[s(j)]),_:1}),s(i,{fx:"grow",variant:"ghost",label:"Home"},{default:a(()=>[s(P)]),_:1}),s(i,{fx:"grow",variant:"ghost",label:"Search"},{default:a(()=>[s(R)]),_:1})])]),n("div",sn,[t[23]||(t[23]=n("h3",null,"Actions",-1)),n("div",nn,[s(i,{fx:"pulse",variant:"primary",label:"Edit"},{default:a(()=>[s(W)]),_:1}),s(i,{fx:"shake",variant:"danger",label:"Delete"},{default:a(()=>[s(d)]),_:1}),s(i,{fx:"bounce",variant:"success",label:"Bookmark"},{default:a(()=>[s(_)]),_:1})])]),n("div",an,[t[24]||(t[24]=n("h3",null,"Notifications",-1)),n("div",tn,[s(i,{fx:"wobble",variant:"warning",label:"Notifications"},{default:a(()=>[s(c)]),_:1}),s(i,{fx:"pulse-wobble",variant:"danger",label:"Important notification"},{default:a(()=>[s(c)]),_:1})])]),n("div",en,[t[25]||(t[25]=n("h3",null,"Social",-1)),n("div",ln,[s(i,{fx:"pulse",variant:"ghost",label:"Like"},{default:a(()=>[s(H)]),_:1}),s(i,{fx:"bounce",variant:"ghost",label:"Comment"},{default:a(()=>[s(z)]),_:1}),s(i,{fx:"grow",variant:"ghost",label:"Send"},{default:a(()=>[s(N)]),_:1})])])]),n("section",on,[t[27]||(t[27]=n("div",{class:"mbe4"},[n("h2",null,"Disabling Effects"),n("p",{class:"example-description"},[o(" This button has "),n("code",null,'fx="pulse"'),o(" but "),n("code",null,':fx-disabled="true"'),o(" prevents the animation from playing while keeping the button clickable ")])],-1)),n("div",rn,[s(i,{fx:"pulse","fx-disabled":!0,variant:"primary",label:"No animation"},{default:a(()=>[s(l)]),_:1})])])])}const pn=Q(Bs,[["render",hn]]);class S extends us{createRenderRoot(){return this}render(){return gs`
      <div class="examples-container">
        <!-- Basic Effects -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Basic Effects</h2>
            <p class="example-description">All available effects</p>
          </div>

          <!-- Pulse Effect -->
          <div class="effect-group">
            <h3>Pulse <span class="effect-type">Scale grow (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="pulse" variant="primary" label="Pulse Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="success" label="Pulse Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="warning" label="Pulse Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="danger" label="Pulse Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="ghost" label="Pulse Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M12 1v6m0 6v6M5.6 5.6l4.2 4.2m4.2 4.2l4.2 4.2M1 12h6m6 0h6M5.6 18.4l4.2-4.2m4.2-4.2l4.2-4.2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="primary" label="Pulse Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Bounce Effect -->
          <div class="effect-group">
            <h3>Bounce <span class="effect-type">Vertical pop (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="bounce" variant="primary" label="Bounce Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="success" label="Bounce Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="warning" label="Bounce Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="danger" label="Bounce Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="ghost" label="Bounce Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="success" label="Bounce Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Wobble Effect -->
          <div class="effect-group">
            <h3>Wobble <span class="effect-type">Rotate wobble (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="wobble" variant="primary" label="Wobble Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="success" label="Wobble Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="warning" label="Wobble Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="danger" label="Wobble Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="ghost" label="Wobble Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="warning" label="Wobble Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Shake Effect -->
          <div class="effect-group">
            <h3>Shake <span class="effect-type">Horizontal shake (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="shake" variant="primary" label="Shake Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="success" label="Shake Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="warning" label="Shake Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="danger" label="Shake Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="ghost" label="Shake Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="danger" label="Shake Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Pulse-Wobble Effect -->
          <div class="effect-group">
            <h3>Pulse-Wobble <span class="effect-type">Sequential animation (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="primary" label="Pulse-Wobble Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="success" label="Pulse-Wobble Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="warning" label="Pulse-Wobble Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="danger" label="Pulse-Wobble Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="ghost" label="Pulse-Wobble Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="primary" label="Pulse-Wobble Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Jelly Effect -->
          <div class="effect-group">
            <h3>Jelly <span class="effect-type">Squash/stretch (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="jelly" variant="primary" label="Jelly Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="success" label="Jelly Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="warning" label="Jelly Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="danger" label="Jelly Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="ghost" label="Jelly Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="warning" label="Jelly Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Press-Pop Effect -->
          <div class="effect-group">
            <h3>Press-Pop <span class="effect-type">Quick press (click)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="press-pop" variant="primary" label="Press-Pop Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="success" label="Press-Pop Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="warning" label="Press-Pop Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="danger" label="Press-Pop Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="ghost" label="Press-Pop Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="success" label="Press-Pop Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Grow Effect -->
          <div class="effect-group">
            <h3>Grow <span class="effect-type">Scale up (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="grow" variant="primary" label="Grow Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="success" label="Grow Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="warning" label="Grow Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="danger" label="Grow Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="ghost" label="Grow Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="primary" label="Grow Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Shrink Effect -->
          <div class="effect-group">
            <h3>Shrink <span class="effect-type">Scale down (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="shrink" variant="primary" label="Shrink Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="success" label="Shrink Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="warning" label="Shrink Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="danger" label="Shrink Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="ghost" label="Shrink Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="danger" label="Shrink Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>
        </section>

        <!-- Speed Variations -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Speed Variations</h2>
            <p class="example-description">Control animation speed with the <code>fx-speed</code> attribute</p>
          </div>
          <div class="stacked-mobile">
            <ag-icon-button-fx fx="pulse" fx-speed="xs" variant="primary" label="Extra fast">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" fx-speed="sm" variant="primary" label="Fast">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" fx-speed="md" variant="primary" label="Medium">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" fx-speed="lg" variant="primary" label="Slow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" fx-speed="xl" variant="primary" label="Extra slow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
          </div>
        </section>

        <!-- Easing Functions -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Easing Functions</h2>
            <p class="mbe2">Different easing functions create different animation feels</p>
            <ag-alert bordered-left>
              Examples use <code>fx-speed="xl"</code> to make easing differences more visible.
              For production, prefer <code>"sm"</code> or <code>"md"</code> speeds.
            </ag-alert>
          </div>
          <div class="stacked" style="width: 40%;">
            <span>Ease <code>(ease)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="ease" fx-speed="xl" variant="primary" label="Ease">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Ease In <code>(ease-in)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="ease-in" fx-speed="xl" variant="primary" label="Ease-In">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Ease Out <code>(ease-out)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="ease-out" fx-speed="xl" variant="primary" label="Ease-Out">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>

            <span>Bounce<code>(bounce)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="bounce" fx-speed="xl" variant="primary" label="Bounce">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Spring Small <code>(spring-sm)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="spring-sm" fx-speed="xl" variant="primary" label="Spring SM">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Spring Medium <code>(spring-md)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="spring-md" fx-speed="xl" variant="primary" label="Spring MD">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Spring Large <code>(spring-lg)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="spring-lg" fx-speed="xl" variant="primary" label="Spring LG">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
          </div>
        </section>

        <!-- Size Variations -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Size Variations</h2>
            <p class="example-description">For <code>xs</code> and <code>sm</code> sizes, use an icon size <code>20px</code> or less, or, allow the icon to scale with: <code>width: 100%</code> and <code>height: 100%</code>.</p>
          </div>
          <div class="stacked-mobile">
            <ag-icon-button-fx fx="pulse" size="xs" variant="primary" bordered label="Extra small">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" size="sm" variant="primary" label="Small">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" size="md" variant="primary" label="Medium">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" size="lg" variant="primary" label="Large">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" size="xl" variant="primary" label="Extra large">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
          </div>
        </section>

        <!-- Common Use Cases -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Common Use Cases</h2>
          </div>

          <div class="use-case-group">
            <h3>Navigation</h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="grow" variant="ghost" label="Menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="ghost" label="Home">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="ghost" label="Search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <div class="use-case-group">
            <h3>Actions</h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="pulse" variant="primary" label="Edit">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="danger" label="Delete">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="success" label="Bookmark">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <div class="use-case-group">
            <h3>Notifications</h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="wobble" variant="warning" label="Notifications">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" variant="danger" label="Important notification">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <div class="use-case-group">
            <h3>Social</h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="pulse" variant="ghost" label="Like">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 10v12"></path>
                  <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="ghost" label="Comment">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="ghost" label="Send">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>
        </section>

        <!-- Disabled Effects -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Disabling Effects</h2>
            <p class="example-description">
              This button has <code>fx="pulse"</code> but <code>fx-disabled="true"</code>
              prevents the animation from playing while keeping the button clickable
            </p>
          </div>
          <div class="stacked-mobile">
            <ag-icon-button-fx fx="pulse" fx-disabled variant="primary" label="No animation">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
          </div>
        </section>
      </div>
    `}}E(S,"styles",Fs`
    .examples-container {
      width: 100%;
    }
    .example-section {
      margin-block-end: 3rem;
    }
    .effect-group {
      margin-block-end: 2rem;
    }
    .use-case-group {
      margin-block-end: 2rem;
    }
    .example-description {
      color: var(--ag-text-secondary, #666);
      margin-block-end: 1rem;
    }
    .effect-type {
      font-size: 0.875rem;
      color: var(--ag-text-secondary, #666);
      font-weight: normal;
    }
    .full-w-h {
      width: 100%;
      height: 100%;
    }
  `);customElements.define("icon-button-fx-lit-examples",S);const kn=`
<template>
  <div class="examples-container">
    <!-- Basic Effects -->
    <section class="example-section">
      <div class="mbe4">
        <h2>Basic Effects</h2>
        <p class="example-description">All available effects</p>
      </div>

      <!-- Pulse Effect -->
      <div class="effect-group">
        <h3>Pulse <span class="effect-type">Scale grow (hover)</span></h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="pulse"
            variant="primary"
            label="Pulse Primary"
          >
            <Heart />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse"
            variant="success"
            label="Pulse Success"
          >
            <Check />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse"
            variant="warning"
            label="Pulse Warning"
          >
            <Star />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse"
            variant="danger"
            label="Pulse Danger"
          >
            <Trash2 />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse"
            variant="ghost"
            label="Pulse Ghost"
          >
            <Settings />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse"
            variant="primary"
            label="Pulse Large"
          >
            <Heart />
          </VueIconButtonFx>
        </div>
      </div>

      <!-- Bounce Effect -->
      <div class="effect-group">
        <h3>Bounce <span class="effect-type">Vertical pop (hover)</span></h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="bounce"
            variant="primary"
            label="Bounce Primary"
          >
            <Download />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="bounce"
            variant="success"
            label="Bounce Success"
          >
            <Check />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="bounce"
            variant="warning"
            label="Bounce Warning"
          >
            <Bell />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="bounce"
            variant="danger"
            label="Bounce Danger"
          >
            <Trash2 />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="bounce"
            variant="ghost"
            label="Bounce Ghost"
          >
            <Download />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="bounce"
            variant="success"
            label="Bounce Large"
          >
            <Download />
          </VueIconButtonFx>
        </div>
      </div>

      <!-- Wobble Effect -->
      <div class="effect-group">
        <h3>Wobble <span class="effect-type">Rotate wobble (hover)</span></h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="wobble"
            variant="primary"
            label="Wobble Primary"
          >
            <Bell />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="wobble"
            variant="success"
            label="Wobble Success"
          >
            <Check />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="wobble"
            variant="warning"
            label="Wobble Warning"
          >
            <Bell />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="wobble"
            variant="danger"
            label="Wobble Danger"
          >
            <Bell />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="wobble"
            variant="ghost"
            label="Wobble Ghost"
          >
            <Bell />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="wobble"
            variant="warning"
            label="Wobble Large"
          >
            <Bell />
          </VueIconButtonFx>
        </div>
      </div>

      <!-- Shake Effect -->
      <div class="effect-group">
        <h3>Shake <span class="effect-type">Horizontal shake (hover)</span></h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="shake"
            variant="primary"
            label="Shake Primary"
          >
            <Trash2 />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shake"
            variant="success"
            label="Shake Success"
          >
            <Trash2 />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shake"
            variant="warning"
            label="Shake Warning"
          >
            <Trash2 />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shake"
            variant="danger"
            label="Shake Danger"
          >
            <Trash2 />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shake"
            variant="ghost"
            label="Shake Ghost"
          >
            <Trash2 />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shake"
            variant="danger"
            label="Shake Large"
          >
            <Trash2 />
          </VueIconButtonFx>
        </div>
      </div>

      <!-- Pulse-Wobble Effect -->
      <div class="effect-group">
        <h3>Pulse-Wobble <span class="effect-type">Sequential animation (hover)</span></h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="pulse-wobble"
            fx-speed="xl"
            variant="primary"
            label="Pulse-Wobble Primary"
          >
            <Heart />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse-wobble"
            fx-speed="xl"
            variant="success"
            label="Pulse-Wobble Success"
          >
            <Star />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse-wobble"
            fx-speed="xl"
            variant="warning"
            label="Pulse-Wobble Warning"
          >
            <Bell />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse-wobble"
            fx-speed="xl"
            variant="danger"
            label="Pulse-Wobble Danger"
          >
            <Heart />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse-wobble"
            fx-speed="xl"
            variant="ghost"
            label="Pulse-Wobble Ghost"
          >
            <Heart />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse-wobble"
            fx-speed="xl"
            variant="primary"
            label="Pulse-Wobble Large"
          >
            <Heart />
          </VueIconButtonFx>
        </div>
      </div>

      <!-- Jelly Effect -->
      <div class="effect-group">
        <h3>Jelly <span class="effect-type">Squash/stretch (hover)</span></h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="jelly"
            variant="primary"
            label="Jelly Primary"
          >
            <Star />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="jelly"
            variant="success"
            label="Jelly Success"
          >
            <Check />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="jelly"
            variant="warning"
            label="Jelly Warning"
          >
            <Star />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="jelly"
            variant="danger"
            label="Jelly Danger"
          >
            <Star />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="jelly"
            variant="ghost"
            label="Jelly Ghost"
          >
            <Star />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="jelly"
            variant="warning"
            label="Jelly Large"
          >
            <Star />
          </VueIconButtonFx>
        </div>
      </div>

      <!-- Press-Pop Effect -->
      <div class="effect-group">
        <h3>Press-Pop <span class="effect-type">Quick press (click)</span></h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="press-pop"
            variant="primary"
            label="Press-Pop Primary"
          >
            <Check />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="press-pop"
            variant="success"
            label="Press-Pop Success"
          >
            <Check />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="press-pop"
            variant="warning"
            label="Press-Pop Warning"
          >
            <Check />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="press-pop"
            variant="danger"
            label="Press-Pop Danger"
          >
            <Check />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="press-pop"
            variant="ghost"
            label="Press-Pop Ghost"
          >
            <Check />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="press-pop"
            variant="success"
            label="Press-Pop Large"
          >
            <Check />
          </VueIconButtonFx>
        </div>
      </div>

      <!-- Grow Effect -->
      <div class="effect-group">
        <h3>Grow <span class="effect-type">Scale up (hover)</span></h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="grow"
            variant="primary"
            label="Grow Primary"
          >
            <Plus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="grow"
            variant="success"
            label="Grow Success"
          >
            <Plus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="grow"
            variant="warning"
            label="Grow Warning"
          >
            <Plus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="grow"
            variant="danger"
            label="Grow Danger"
          >
            <Plus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="grow"
            variant="ghost"
            label="Grow Ghost"
          >
            <Plus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="grow"
            variant="primary"
            label="Grow Large"
          >
            <Plus />
          </VueIconButtonFx>
        </div>
      </div>

      <!-- Shrink Effect -->
      <div class="effect-group">
        <h3>Shrink <span class="effect-type">Scale down (hover)</span></h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="shrink"
            variant="primary"
            label="Shrink Primary"
          >
            <Minus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shrink"
            variant="success"
            label="Shrink Success"
          >
            <Minus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shrink"
            variant="warning"
            label="Shrink Warning"
          >
            <Minus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shrink"
            variant="danger"
            label="Shrink Danger"
          >
            <Minus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shrink"
            variant="ghost"
            label="Shrink Ghost"
          >
            <Minus />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shrink"
            variant="danger"
            label="Shrink Large"
          >
            <Minus />
          </VueIconButtonFx>
        </div>
      </div>
    </section>

    <!-- Speed Variations -->
    <section class="example-section">
      <div class="mbe4">
        <h2>Speed Variations</h2>
        <p class="example-description">Control animation speed with the <code>fx-speed</code> prop</p>
      </div>
      <div class="stacked-mobile">
        <VueIconButtonFx
          fx="pulse"
          fx-speed="xs"
          variant="primary"
          label="Extra fast"
        >
          <Heart />
        </VueIconButtonFx>
        <VueIconButtonFx
          fx="pulse"
          fx-speed="sm"
          variant="primary"
          label="Fast"
        >
          <Heart />
        </VueIconButtonFx>
        <VueIconButtonFx
          fx="pulse"
          fx-speed="md"
          variant="primary"
          label="Medium"
        >
          <Heart />
        </VueIconButtonFx>
        <VueIconButtonFx
          fx="pulse"
          fx-speed="lg"
          variant="primary"
          label="Slow"
        >
          <Heart />
        </VueIconButtonFx>
        <VueIconButtonFx
          fx="pulse"
          fx-speed="xl"
          variant="primary"
          label="Extra slow"
        >
          <Heart />
        </VueIconButtonFx>
      </div>
    </section>

    <!-- Easing Functions -->
    <section class="example-section">
      <div class="mbe4">
        <h2>Easing Functions</h2>
        <p class="mbe2">Different easing functions create different animation feels</p>
        <VueAlert :bordered-left="true">
          Examples use <code>fx-speed="xl"</code> to make easing differences more visible.
          For production, prefer <code>"sm"</code> or <code>"md"</code> speeds.
        </VueAlert>
      </div>
      <div
        class="stacked"
        style="width: 40%;"
      >
        <span>Ease <code>(ease)</code></span>
        <VueIconButtonFx
          fx="bounce"
          fx-ease="ease"
          fx-speed="xl"
          variant="primary"
          label="Ease"
        >
          <Heart />
        </VueIconButtonFx>
        <span>Ease In <code>(ease-in)</code></span>
        <VueIconButtonFx
          fx="bounce"
          fx-ease="ease-in"
          fx-speed="xl"
          variant="primary"
          label="Ease-In"
        >
          <Heart />
        </VueIconButtonFx>
        <span>Ease Out <code>(ease-out)</code></span>
        <VueIconButtonFx
          fx="bounce"
          fx-ease="ease-out"
          fx-speed="xl"
          variant="primary"
          label="Ease-Out"
        >
          <Heart />
        </VueIconButtonFx>

        <span>Bounce<code>(bounce)</code></span>
        <VueIconButtonFx
          fx="bounce"
          fx-ease="bounce"
          fx-speed="xl"
          variant="primary"
          label="Bounce"
        >
          <Heart />
        </VueIconButtonFx>
        <span>Spring Small <code>(spring-sm)</code></span>
        <VueIconButtonFx
          fx="bounce"
          fx-ease="spring-sm"
          fx-speed="xl"
          variant="primary"
          label="Spring SM"
        >
          <Heart />
        </VueIconButtonFx>
        <span>Spring Medium <code>(spring-md)</code></span>
        <VueIconButtonFx
          fx="bounce"
          fx-ease="spring-md"
          fx-speed="xl"
          variant="primary"
          label="Spring MD"
        >
          <Heart />
        </VueIconButtonFx>
        <span>Spring Large <code>(spring-lg)</code></span>
        <VueIconButtonFx
          fx="bounce"
          fx-ease="spring-lg"
          fx-speed="xl"
          variant="primary"
          label="Spring LG"
        >
          <Heart />
        </VueIconButtonFx>
      </div>
    </section>

    <!-- Size Variations -->
    <section class="example-section">
      <div class="mbe4">
        <h2>Size Variations</h2>
        <p class="example-description">For <code>xs</code> and <code>sm</code> sizes, use an icon size <code>20px</code> or less, or, allow the icon to scale with: <code>width: 100%</code> and <code>height: 100%</code>.</p>
      </div>
      <div class="stacked-mobile">
        <VueIconButtonFx
          fx="pulse"
          size="xs"
          variant="primary"
          :bordered="true"
          label="Extra small"
        >
          <Heart class="full-w-h" />
        </VueIconButtonFx>
        <VueIconButtonFx
          fx="pulse"
          size="sm"
          variant="primary"
          label="Small"
        >
          <Heart class="full-w-h" />
        </VueIconButtonFx>
        <VueIconButtonFx
          fx="pulse"
          size="md"
          variant="primary"
          label="Medium"
        >
          <Heart class="full-w-h" />
        </VueIconButtonFx>
        <VueIconButtonFx
          fx="pulse"
          size="lg"
          variant="primary"
          label="Large"
        >
          <Heart class="full-w-h" />
        </VueIconButtonFx>
        <VueIconButtonFx
          fx="pulse"
          size="xl"
          variant="primary"
          label="Extra large"
        >
          <Heart class="full-w-h" />
        </VueIconButtonFx>
      </div>
    </section>

    <!-- Common Use Cases -->
    <section class="example-section">
      <div class="mbe4">
        <h2>Common Use Cases</h2>
      </div>

      <div class="use-case-group">
        <h3>Navigation</h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="grow"
            variant="ghost"
            label="Menu"
          >
            <Menu />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="grow"
            variant="ghost"
            label="Home"
          >
            <Home />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="grow"
            variant="ghost"
            label="Search"
          >
            <Search />
          </VueIconButtonFx>
        </div>
      </div>

      <div class="use-case-group">
        <h3>Actions</h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="pulse"
            variant="primary"
            label="Edit"
          >
            <Edit />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="shake"
            variant="danger"
            label="Delete"
          >
            <Trash2 />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="bounce"
            variant="success"
            label="Bookmark"
          >
            <Bookmark />
          </VueIconButtonFx>
        </div>
      </div>

      <div class="use-case-group">
        <h3>Notifications</h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="wobble"
            variant="warning"
            label="Notifications"
          >
            <Bell />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="pulse-wobble"
            variant="danger"
            label="Important notification"
          >
            <Bell />
          </VueIconButtonFx>
        </div>
      </div>

      <div class="use-case-group">
        <h3>Social</h3>
        <div class="stacked-mobile">
          <VueIconButtonFx
            fx="pulse"
            variant="ghost"
            label="Like"
          >
            <ThumbsUp />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="bounce"
            variant="ghost"
            label="Comment"
          >
            <MessageCircle />
          </VueIconButtonFx>
          <VueIconButtonFx
            fx="grow"
            variant="ghost"
            label="Send"
          >
            <Send />
          </VueIconButtonFx>
        </div>
      </div>
    </section>

    <!-- Disabled Effects -->
    <section class="example-section">
      <div class="mbe4">
        <h2>Disabling Effects</h2>
        <p class="example-description">
          This button has <code>fx="pulse"</code> but <code>:fx-disabled="true"</code>
          prevents the animation from playing while keeping the button clickable
        </p>
      </div>
      <div class="stacked-mobile">
        <VueIconButtonFx
          fx="pulse"
          :fx-disabled="true"
          variant="primary"
          label="No animation"
        >
          <Heart />
        </VueIconButtonFx>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { VueIconButtonFx } from "agnosticui-core/icon-button-fx/vue";
import { VueAlert } from "agnosticui-core/alert/vue";
import {
  Heart,
  Download,
  Bell,
  Trash2,
  Menu,
  Home,
  Search,
  Edit,
  Bookmark,
  ThumbsUp,
  MessageCircle,
  Send,
  Star,
  Check,
  Plus,
  Minus,
  Settings,
} from "lucide-vue-next";

export default defineComponent({
  name: "IconButtonFxExamples",
  components: {
    VueIconButtonFx,
    VueAlert,
    Heart,
    Download,
    Bell,
    Trash2,
    Menu,
    Home,
    Search,
    Edit,
    Bookmark,
    ThumbsUp,
    MessageCircle,
    Send,
    Star,
    Check,
    Plus,
    Minus,
    Settings,
  },
});
<\/script>
`,dn=`import { LitElement, html, css } from 'lit';
import 'agnosticui-core/icon-button-fx';
import 'agnosticui-core/alert';

export class IconButtonFxLitExamples extends LitElement {
  static styles = css\`
    .examples-container {
      width: 100%;
    }
    .example-section {
      margin-block-end: 3rem;
    }
    .effect-group {
      margin-block-end: 2rem;
    }
    .use-case-group {
      margin-block-end: 2rem;
    }
    .example-description {
      color: var(--ag-text-secondary, #666);
      margin-block-end: 1rem;
    }
    .effect-type {
      font-size: 0.875rem;
      color: var(--ag-text-secondary, #666);
      font-weight: normal;
    }
    .full-w-h {
      width: 100%;
      height: 100%;
    }
  \`;

  // Render in light DOM to access global utility classes
  createRenderRoot() {
    return this;
  }

  render() {
    return html\`
      <div class="examples-container">
        <!-- Basic Effects -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Basic Effects</h2>
            <p class="example-description">All available effects</p>
          </div>

          <!-- Pulse Effect -->
          <div class="effect-group">
            <h3>Pulse <span class="effect-type">Scale grow (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="pulse" variant="primary" label="Pulse Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="success" label="Pulse Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="warning" label="Pulse Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="danger" label="Pulse Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="ghost" label="Pulse Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M12 1v6m0 6v6M5.6 5.6l4.2 4.2m4.2 4.2l4.2 4.2M1 12h6m6 0h6M5.6 18.4l4.2-4.2m4.2-4.2l4.2-4.2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse" variant="primary" label="Pulse Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Bounce Effect -->
          <div class="effect-group">
            <h3>Bounce <span class="effect-type">Vertical pop (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="bounce" variant="primary" label="Bounce Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="success" label="Bounce Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="warning" label="Bounce Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="danger" label="Bounce Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="ghost" label="Bounce Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="success" label="Bounce Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Wobble Effect -->
          <div class="effect-group">
            <h3>Wobble <span class="effect-type">Rotate wobble (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="wobble" variant="primary" label="Wobble Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="success" label="Wobble Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="warning" label="Wobble Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="danger" label="Wobble Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="ghost" label="Wobble Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="wobble" variant="warning" label="Wobble Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Shake Effect -->
          <div class="effect-group">
            <h3>Shake <span class="effect-type">Horizontal shake (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="shake" variant="primary" label="Shake Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="success" label="Shake Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="warning" label="Shake Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="danger" label="Shake Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="ghost" label="Shake Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="danger" label="Shake Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Pulse-Wobble Effect -->
          <div class="effect-group">
            <h3>Pulse-Wobble <span class="effect-type">Sequential animation (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="primary" label="Pulse-Wobble Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="success" label="Pulse-Wobble Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="warning" label="Pulse-Wobble Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="danger" label="Pulse-Wobble Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="ghost" label="Pulse-Wobble Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" fx-speed="xl" variant="primary" label="Pulse-Wobble Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Jelly Effect -->
          <div class="effect-group">
            <h3>Jelly <span class="effect-type">Squash/stretch (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="jelly" variant="primary" label="Jelly Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="success" label="Jelly Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="warning" label="Jelly Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="danger" label="Jelly Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="ghost" label="Jelly Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="jelly" variant="warning" label="Jelly Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Press-Pop Effect -->
          <div class="effect-group">
            <h3>Press-Pop <span class="effect-type">Quick press (click)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="press-pop" variant="primary" label="Press-Pop Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="success" label="Press-Pop Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="warning" label="Press-Pop Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="danger" label="Press-Pop Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="ghost" label="Press-Pop Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="press-pop" variant="success" label="Press-Pop Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Grow Effect -->
          <div class="effect-group">
            <h3>Grow <span class="effect-type">Scale up (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="grow" variant="primary" label="Grow Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="success" label="Grow Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="warning" label="Grow Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="danger" label="Grow Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="ghost" label="Grow Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="primary" label="Grow Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <!-- Shrink Effect -->
          <div class="effect-group">
            <h3>Shrink <span class="effect-type">Scale down (hover)</span></h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="shrink" variant="primary" label="Shrink Primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="success" label="Shrink Success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="warning" label="Shrink Warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="danger" label="Shrink Danger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="ghost" label="Shrink Ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shrink" variant="danger" label="Shrink Large">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>
        </section>

        <!-- Speed Variations -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Speed Variations</h2>
            <p class="example-description">Control animation speed with the <code>fx-speed</code> attribute</p>
          </div>
          <div class="stacked-mobile">
            <ag-icon-button-fx fx="pulse" fx-speed="xs" variant="primary" label="Extra fast">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" fx-speed="sm" variant="primary" label="Fast">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" fx-speed="md" variant="primary" label="Medium">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" fx-speed="lg" variant="primary" label="Slow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" fx-speed="xl" variant="primary" label="Extra slow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
          </div>
        </section>

        <!-- Easing Functions -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Easing Functions</h2>
            <p class="mbe2">Different easing functions create different animation feels</p>
            <ag-alert bordered-left>
              Examples use <code>fx-speed="xl"</code> to make easing differences more visible.
              For production, prefer <code>"sm"</code> or <code>"md"</code> speeds.
            </ag-alert>
          </div>
          <div class="stacked" style="width: 40%;">
            <span>Ease <code>(ease)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="ease" fx-speed="xl" variant="primary" label="Ease">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Ease In <code>(ease-in)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="ease-in" fx-speed="xl" variant="primary" label="Ease-In">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Ease Out <code>(ease-out)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="ease-out" fx-speed="xl" variant="primary" label="Ease-Out">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>

            <span>Bounce<code>(bounce)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="bounce" fx-speed="xl" variant="primary" label="Bounce">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Spring Small <code>(spring-sm)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="spring-sm" fx-speed="xl" variant="primary" label="Spring SM">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Spring Medium <code>(spring-md)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="spring-md" fx-speed="xl" variant="primary" label="Spring MD">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <span>Spring Large <code>(spring-lg)</code></span>
            <ag-icon-button-fx fx="bounce" fx-ease="spring-lg" fx-speed="xl" variant="primary" label="Spring LG">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
          </div>
        </section>

        <!-- Size Variations -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Size Variations</h2>
            <p class="example-description">For <code>xs</code> and <code>sm</code> sizes, use an icon size <code>20px</code> or less, or, allow the icon to scale with: <code>width: 100%</code> and <code>height: 100%</code>.</p>
          </div>
          <div class="stacked-mobile">
            <ag-icon-button-fx fx="pulse" size="xs" variant="primary" bordered label="Extra small">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" size="sm" variant="primary" label="Small">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" size="md" variant="primary" label="Medium">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" size="lg" variant="primary" label="Large">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
            <ag-icon-button-fx fx="pulse" size="xl" variant="primary" label="Extra large">
              <svg class="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
          </div>
        </section>

        <!-- Common Use Cases -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Common Use Cases</h2>
          </div>

          <div class="use-case-group">
            <h3>Navigation</h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="grow" variant="ghost" label="Menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="ghost" label="Home">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="ghost" label="Search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <div class="use-case-group">
            <h3>Actions</h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="pulse" variant="primary" label="Edit">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="shake" variant="danger" label="Delete">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="success" label="Bookmark">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <div class="use-case-group">
            <h3>Notifications</h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="wobble" variant="warning" label="Notifications">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="pulse-wobble" variant="danger" label="Important notification">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>

          <div class="use-case-group">
            <h3>Social</h3>
            <div class="stacked-mobile">
              <ag-icon-button-fx fx="pulse" variant="ghost" label="Like">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 10v12"></path>
                  <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="bounce" variant="ghost" label="Comment">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
                </svg>
              </ag-icon-button-fx>
              <ag-icon-button-fx fx="grow" variant="ghost" label="Send">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </ag-icon-button-fx>
            </div>
          </div>
        </section>

        <!-- Disabled Effects -->
        <section class="example-section">
          <div class="mbe4">
            <h2>Disabling Effects</h2>
            <p class="example-description">
              This button has <code>fx="pulse"</code> but <code>fx-disabled="true"</code>
              prevents the animation from playing while keeping the button clickable
            </p>
          </div>
          <div class="stacked-mobile">
            <ag-icon-button-fx fx="pulse" fx-disabled variant="primary" label="No animation">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ag-icon-button-fx>
          </div>
        </section>
      </div>
    \`;
  }
}

// Register the custom element
customElements.define('icon-button-fx-lit-examples', IconButtonFxLitExamples);
`,cn=`import { ReactIconButtonFx } from "agnosticui-core/icon-button-fx/react";
import { ReactAlert } from "agnosticui-core/alert/react";

export default function IconButtonFxReactExamples() {
  return (
    <div className="examples-container">
      <style>{\`
        .examples-container {
          width: 100%;
        }
        .example-section {
          margin-block-end: 3rem;
        }
        .effect-group {
          margin-block-end: 2rem;
        }
        .use-case-group {
          margin-block-end: 2rem;
        }
        .example-description {
          color: var(--ag-text-secondary, #666);
          margin-block-end: 1rem;
        }
        .effect-type {
          font-size: 0.875rem;
          color: var(--ag-text-secondary, #666);
          font-weight: normal;
        }
        .full-w-h {
          width: 100%;
          height: 100%;
        }
      \`}</style>

      {/* Basic Effects */}
      <section className="example-section">
        <div className="mbe4">
          <h2>Basic Effects</h2>
          <p className="example-description">All available effects</p>
        </div>

        {/* Pulse Effect */}
        <div className="effect-group">
          <h3>Pulse <span className="effect-type">Scale grow (hover)</span></h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="pulse" variant="primary" label="Pulse Primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse" variant="success" label="Pulse Success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse" variant="warning" label="Pulse Warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse" variant="danger" label="Pulse Danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse" variant="ghost" label="Pulse Ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M12 1v6m0 6v6M5.6 5.6l4.2 4.2m4.2 4.2l4.2 4.2M1 12h6m6 0h6M5.6 18.4l4.2-4.2m4.2-4.2l4.2-4.2"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse" variant="primary" label="Pulse Large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        {/* Bounce Effect */}
        <div className="effect-group">
          <h3>Bounce <span className="effect-type">Vertical pop (hover)</span></h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="bounce" variant="primary" label="Bounce Primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="bounce" variant="success" label="Bounce Success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="bounce" variant="warning" label="Bounce Warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="bounce" variant="danger" label="Bounce Danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="bounce" variant="ghost" label="Bounce Ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="bounce" variant="success" label="Bounce Large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        {/* Wobble Effect */}
        <div className="effect-group">
          <h3>Wobble <span className="effect-type">Rotate wobble (hover)</span></h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="wobble" variant="primary" label="Wobble Primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="wobble" variant="success" label="Wobble Success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="wobble" variant="warning" label="Wobble Warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="wobble" variant="danger" label="Wobble Danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="wobble" variant="ghost" label="Wobble Ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="wobble" variant="warning" label="Wobble Large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        {/* Shake Effect */}
        <div className="effect-group">
          <h3>Shake <span className="effect-type">Horizontal shake (hover)</span></h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="shake" variant="primary" label="Shake Primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shake" variant="success" label="Shake Success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shake" variant="warning" label="Shake Warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shake" variant="danger" label="Shake Danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shake" variant="ghost" label="Shake Ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shake" variant="danger" label="Shake Large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        {/* Pulse-Wobble Effect */}
        <div className="effect-group">
          <h3>Pulse-Wobble <span className="effect-type">Sequential animation (hover)</span></h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="pulse-wobble" fxSpeed="xl" variant="primary" label="Pulse-Wobble Primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse-wobble" fxSpeed="xl" variant="success" label="Pulse-Wobble Success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse-wobble" fxSpeed="xl" variant="warning" label="Pulse-Wobble Warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse-wobble" fxSpeed="xl" variant="danger" label="Pulse-Wobble Danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse-wobble" fxSpeed="xl" variant="ghost" label="Pulse-Wobble Ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse-wobble" fxSpeed="xl" variant="primary" label="Pulse-Wobble Large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        {/* Jelly Effect */}
        <div className="effect-group">
          <h3>Jelly <span className="effect-type">Squash/stretch (hover)</span></h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="jelly" variant="primary" label="Jelly Primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="jelly" variant="success" label="Jelly Success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="jelly" variant="warning" label="Jelly Warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="jelly" variant="danger" label="Jelly Danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="jelly" variant="ghost" label="Jelly Ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="jelly" variant="warning" label="Jelly Large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        {/* Press-Pop Effect */}
        <div className="effect-group">
          <h3>Press-Pop <span className="effect-type">Quick press (click)</span></h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="press-pop" variant="primary" label="Press-Pop Primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="press-pop" variant="success" label="Press-Pop Success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="press-pop" variant="warning" label="Press-Pop Warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="press-pop" variant="danger" label="Press-Pop Danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="press-pop" variant="ghost" label="Press-Pop Ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="press-pop" variant="success" label="Press-Pop Large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        {/* Grow Effect */}
        <div className="effect-group">
          <h3>Grow <span className="effect-type">Scale up (hover)</span></h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="grow" variant="primary" label="Grow Primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="grow" variant="success" label="Grow Success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="grow" variant="warning" label="Grow Warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="grow" variant="danger" label="Grow Danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="grow" variant="ghost" label="Grow Ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="grow" variant="primary" label="Grow Large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        {/* Shrink Effect */}
        <div className="effect-group">
          <h3>Shrink <span className="effect-type">Scale down (hover)</span></h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="shrink" variant="primary" label="Shrink Primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shrink" variant="success" label="Shrink Success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shrink" variant="warning" label="Shrink Warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shrink" variant="danger" label="Shrink Danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shrink" variant="ghost" label="Shrink Ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shrink" variant="danger" label="Shrink Large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>
      </section>

      {/* Speed Variations */}
      <section className="example-section">
        <div className="mbe4">
          <h2>Speed Variations</h2>
          <p className="example-description">Control animation speed with the <code>fxSpeed</code> prop</p>
        </div>
        <div className="stacked-mobile">
          <ReactIconButtonFx fx="pulse" fxSpeed="xs" variant="primary" label="Extra fast">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <ReactIconButtonFx fx="pulse" fxSpeed="sm" variant="primary" label="Fast">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <ReactIconButtonFx fx="pulse" fxSpeed="md" variant="primary" label="Medium">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <ReactIconButtonFx fx="pulse" fxSpeed="lg" variant="primary" label="Slow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <ReactIconButtonFx fx="pulse" fxSpeed="xl" variant="primary" label="Extra slow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
        </div>
      </section>

      {/* Easing Functions */}
      <section className="example-section">
        <div className="mbe4">
          <h2>Easing Functions</h2>
          <p className="mbe2">Different easing functions create different animation feels</p>
          <ReactAlert borderedLeft>
            Examples use <code>fxSpeed="xl"</code> to make easing differences more visible.
            For production, prefer <code>"sm"</code> or <code>"md"</code> speeds.
          </ReactAlert>
        </div>
        <div className="stacked" style={{ width: '40%' }}>
          <span>Ease <code>(ease)</code></span>
          <ReactIconButtonFx fx="bounce" fxEase="ease" fxSpeed="xl" variant="primary" label="Ease">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <span>Ease In <code>(ease-in)</code></span>
          <ReactIconButtonFx fx="bounce" fxEase="ease-in" fxSpeed="xl" variant="primary" label="Ease-In">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <span>Ease Out <code>(ease-out)</code></span>
          <ReactIconButtonFx fx="bounce" fxEase="ease-out" fxSpeed="xl" variant="primary" label="Ease-Out">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>

          <span>Bounce <code>(bounce)</code></span>
          <ReactIconButtonFx fx="bounce" fxEase="bounce" fxSpeed="xl" variant="primary" label="Bounce">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <span>Spring Small <code>(spring-sm)</code></span>
          <ReactIconButtonFx fx="bounce" fxEase="spring-sm" fxSpeed="xl" variant="primary" label="Spring SM">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <span>Spring Medium <code>(spring-md)</code></span>
          <ReactIconButtonFx fx="bounce" fxEase="spring-md" fxSpeed="xl" variant="primary" label="Spring MD">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <span>Spring Large <code>(spring-lg)</code></span>
          <ReactIconButtonFx fx="bounce" fxEase="spring-lg" fxSpeed="xl" variant="primary" label="Spring LG">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
        </div>
      </section>

      {/* Size Variations */}
      <section className="example-section">
        <div className="mbe4">
          <h2>Size Variations</h2>
          <p className="example-description">For <code>xs</code> and <code>sm</code> sizes, use an icon size <code>20px</code> or less, or, allow the icon to scale with: <code>width: 100%</code> and <code>height: 100%</code>.</p>
        </div>
        <div className="stacked-mobile">
          <ReactIconButtonFx fx="pulse" size="xs" variant="primary" bordered label="Extra small">
            <svg className="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <ReactIconButtonFx fx="pulse" size="sm" variant="primary" label="Small">
            <svg className="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <ReactIconButtonFx fx="pulse" size="md" variant="primary" label="Medium">
            <svg className="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <ReactIconButtonFx fx="pulse" size="lg" variant="primary" label="Large">
            <svg className="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
          <ReactIconButtonFx fx="pulse" size="xl" variant="primary" label="Extra large">
            <svg className="full-w-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
        </div>
      </section>

      {/* Common Use Cases */}
      <section className="example-section">
        <div className="mbe4">
          <h2>Common Use Cases</h2>
        </div>

        <div className="use-case-group">
          <h3>Navigation</h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="grow" variant="ghost" label="Menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="grow" variant="ghost" label="Home">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="grow" variant="ghost" label="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        <div className="use-case-group">
          <h3>Actions</h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="pulse" variant="primary" label="Edit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="shake" variant="danger" label="Delete">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="bounce" variant="success" label="Bookmark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        <div className="use-case-group">
          <h3>Notifications</h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="wobble" variant="warning" label="Notifications">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="pulse-wobble" variant="danger" label="Important notification">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>

        <div className="use-case-group">
          <h3>Social</h3>
          <div className="stacked-mobile">
            <ReactIconButtonFx fx="pulse" variant="ghost" label="Like">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 10v12"></path>
                <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="bounce" variant="ghost" label="Comment">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
              </svg>
            </ReactIconButtonFx>
            <ReactIconButtonFx fx="grow" variant="ghost" label="Send">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </ReactIconButtonFx>
          </div>
        </div>
      </section>

      {/* Disabled Effects */}
      <section className="example-section">
        <div className="mbe4">
          <h2>Disabling Effects</h2>
          <p className="example-description">
            This button has <code>fx="pulse"</code> but <code>fxDisabled={"{true}"}</code>
            prevents the animation from playing while keeping the button clickable
          </p>
        </div>
        <div className="stacked-mobile">
          <ReactIconButtonFx fx="pulse" fxDisabled={true} variant="primary" label="No animation">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </ReactIconButtonFx>
        </div>
      </section>
    </div>
  );
}
`,Un=JSON.parse('{"title":"IconButtonFx","description":"","frontmatter":{"head":[["link",{"rel":"canonical","href":"https://www.agnosticui.com/components/icon-button-fx"}]]},"headers":[],"relativePath":"components/icon-button-fx.md","filePath":"components/icon-button-fx.md"}'),un={name:"components/icon-button-fx.md"},On=Object.assign(un,{setup(r){return(t,e)=>(C(),w("div",null,[e[1]||(e[1]=n("h1",{id:"iconbuttonfx",tabindex:"-1"},[o("IconButtonFx "),n("a",{class:"header-anchor",href:"#iconbuttonfx","aria-label":'Permalink to "IconButtonFx"'},"​")],-1)),s(J),e[2]||(e[2]=n("p",null,"An icon button component with customizable animation effects that trigger on hover, click, or mount. IconButtonFx extends the base IconButton component with a rich set of visual effects to create engaging, interactive UI elements.",-1)),e[3]||(e[3]=n("div",{class:"info custom-block"},[n("p",{class:"custom-block-title"},"Opt-in Component"),n("p",null,"IconButtonFx adds a few hundred lines of CSS for animation effects. It's ideal for marketing sites, landing pages, or when visual polish is a priority.")],-1)),e[4]||(e[4]=n("h2",{id:"examples",tabindex:"-1"},[o("Examples "),n("a",{class:"header-anchor",href:"#examples","aria-label":'Permalink to "Examples"'},"​")],-1)),s(xs,{component:"icon-button-fx","vue-code":B(kn),"lit-code":B(dn),"react-code":B(cn)},{vue:a(()=>[s(pn)]),lit:a(()=>[...e[0]||(e[0]=[n("icon-button-fx-lit-examples",null,null,-1)])]),_:1},8,["vue-code","lit-code","react-code"]),e[5]||(e[5]=q("",55))]))}});export{Un as __pageData,On as default};
