/*! WISER-CARD-VERSION wiser-schedule-card 2.1.11-beta.1-dev.7 */
function e(e,t,i,s){var a,o=arguments.length,r=o<3?t:null===s?s=Object.getOwnPropertyDescriptor(t,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,s);else for(var n=e.length-1;n>=0;n--)(a=e[n])&&(r=(o<3?a(r):o>3?a(t,i,r):a(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}function t(e){return t=>{customElements.get(e)||customElements.define(e,t)}}
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */"function"==typeof SuppressedError&&SuppressedError;const i=globalThis,s=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,a=Symbol(),o=new WeakMap;let r=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(s&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=o.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(t,e))}return e}toString(){return this.cssText}};const n=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,s)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[s+1],e[0]);return new r(i,e,a)},l=s?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new r("string"==typeof e?e:e+"",void 0,a))(t)})(e):e,{is:d,defineProperty:c,getOwnPropertyDescriptor:h,getOwnPropertyNames:u,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,g=globalThis,v=g.trustedTypes,_=v?v.emptyScript:"",y=g.reactiveElementPolyfillSupport,f=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?_:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},w=(e,t)=>!d(e,t),x={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:w};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let k=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=x){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(e,i,t);void 0!==s&&c(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){const{get:s,set:a}=h(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:s,set(t){const o=s?.call(this);a?.call(this,t),this.requestUpdate(e,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??x}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const e=m(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const e=this.properties,t=[...u(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(l(e))}else void 0!==e&&t.push(l(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,t)=>{if(s)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const s of t){const t=document.createElement("style"),a=i.litNonce;void 0!==a&&t.setAttribute("nonce",a),t.textContent=s.cssText,e.appendChild(t)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(t,i.type);this._$Em=e,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(e,t){const i=this.constructor,s=i._$Eh.get(e);if(void 0!==s&&this._$Em!==s){const e=i.getPropertyOptions(s),a="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=s;const o=a.fromAttribute(t,e.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(e,t,i,s=!1,a){if(void 0!==e){const o=this.constructor;if(!1===s&&(a=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??w)(a,t)||i.useDefault&&i.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:a},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),!0!==a||void 0!==o)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===s&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,s=this[t];!0!==e||this._$AL.has(t)||void 0===s||this.C(t,void 0,i,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};k.elementStyles=[],k.shadowRootOptions={mode:"open"},k[f("elementProperties")]=new Map,k[f("finalized")]=new Map,y?.({ReactiveElement:k}),(g.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const S=globalThis,$=e=>e,z=S.trustedTypes,C=z?z.createPolicy("lit-html",{createHTML:e=>e}):void 0,A="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+T,D=`<${E}>`,P=document,j=()=>P.createComment(""),M=e=>null===e||"object"!=typeof e&&"function"!=typeof e,N=Array.isArray,I="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,L=/>/g,R=RegExp(`>|${I}(?:([^\\s"'>=/]+)(${I}*=${I}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),V=/'/g,U=/"/g,W=/^(?:script|style|textarea|title)$/i,F=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),B=F(1),q=F(2),Z=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),G=new WeakMap,Y=P.createTreeWalker(P,129);function J(e,t){if(!N(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}const Q=(e,t)=>{const i=e.length-1,s=[];let a,o=2===t?"<svg>":3===t?"<math>":"",r=H;for(let t=0;t<i;t++){const i=e[t];let n,l,d=-1,c=0;for(;c<i.length&&(r.lastIndex=c,l=r.exec(i),null!==l);)c=r.lastIndex,r===H?"!--"===l[1]?r=O:void 0!==l[1]?r=L:void 0!==l[2]?(W.test(l[2])&&(a=RegExp("</"+l[2],"g")),r=R):void 0!==l[3]&&(r=R):r===R?">"===l[0]?(r=a??H,d=-1):void 0===l[1]?d=-2:(d=r.lastIndex-l[2].length,n=l[1],r=void 0===l[3]?R:'"'===l[3]?U:V):r===U||r===V?r=R:r===O||r===L?r=H:(r=R,a=void 0);const h=r===R&&e[t+1].startsWith("/>")?" ":"";o+=r===H?i+D:d>=0?(s.push(n),i.slice(0,d)+A+i.slice(d)+T+h):i+T+(-2===d?t:h)}return[J(e,o+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),s]};class X{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let a=0,o=0;const r=e.length-1,n=this.parts,[l,d]=Q(e,t);if(this.el=X.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(s=Y.nextNode())&&n.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const e of s.getAttributeNames())if(e.endsWith(A)){const t=d[o++],i=s.getAttribute(e).split(T),r=/([.?@])?(.*)/.exec(t);n.push({type:1,index:a,name:r[2],strings:i,ctor:"."===r[1]?ae:"?"===r[1]?oe:"@"===r[1]?re:se}),s.removeAttribute(e)}else e.startsWith(T)&&(n.push({type:6,index:a}),s.removeAttribute(e));if(W.test(s.tagName)){const e=s.textContent.split(T),t=e.length-1;if(t>0){s.textContent=z?z.emptyScript:"";for(let i=0;i<t;i++)s.append(e[i],j()),Y.nextNode(),n.push({type:2,index:++a});s.append(e[t],j())}}}else if(8===s.nodeType)if(s.data===E)n.push({type:2,index:a});else{let e=-1;for(;-1!==(e=s.data.indexOf(T,e+1));)n.push({type:7,index:a}),e+=T.length-1}a++}}static createElement(e,t){const i=P.createElement("template");return i.innerHTML=e,i}}function ee(e,t,i=e,s){if(t===Z)return t;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const o=M(t)?void 0:t._$litDirective$;return a?.constructor!==o&&(a?._$AO?.(!1),void 0===o?a=void 0:(a=new o(e),a._$AT(e,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(t=ee(e,a._$AS(e,t.values),a,s)),t}class te{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??P).importNode(t,!0);Y.currentNode=s;let a=Y.nextNode(),o=0,r=0,n=i[0];for(;void 0!==n;){if(o===n.index){let t;2===n.type?t=new ie(a,a.nextSibling,this,e):1===n.type?t=new n.ctor(a,n.name,n.strings,this,e):6===n.type&&(t=new ne(a,this,e)),this._$AV.push(t),n=i[++r]}o!==n?.index&&(a=Y.nextNode(),o++)}return Y.currentNode=P,s}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ie{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ee(this,e,t),M(e)?e===K||null==e||""===e?(this._$AH!==K&&this._$AR(),this._$AH=K):e!==this._$AH&&e!==Z&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>N(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==K&&M(this._$AH)?this._$AA.nextSibling.data=e:this.T(P.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,s="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=X.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{const e=new te(s,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new X(e)),t}k(e){N(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,s=0;for(const a of e)s===t.length?t.push(i=new ie(this.O(j()),this.O(j()),this,this.options)):i=t[s],i._$AI(a),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class se{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,a){this.type=1,this._$AH=K,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(e,t=this,i,s){const a=this.strings;let o=!1;if(void 0===a)e=ee(this,e,t,0),o=!M(e)||e!==this._$AH&&e!==Z,o&&(this._$AH=e);else{const s=e;let r,n;for(e=a[0],r=0;r<a.length-1;r++)n=ee(this,s[i+r],t,r),n===Z&&(n=this._$AH[r]),o||=!M(n)||n!==this._$AH[r],n===K?e=K:e!==K&&(e+=(n??"")+a[r+1]),this._$AH[r]=n}o&&!s&&this.j(e)}j(e){e===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ae extends se{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===K?void 0:e}}class oe extends se{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==K)}}class re extends se{constructor(e,t,i,s,a){super(e,t,i,s,a),this.type=5}_$AI(e,t=this){if((e=ee(this,e,t,0)??K)===Z)return;const i=this._$AH,s=e===K&&i!==K||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,a=e!==K&&(i===K||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ne{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){ee(this,e)}}const le=S.litHtmlPolyfillSupport;le?.(X,ie),(S.litHtmlVersions??=[]).push("3.3.3");const de=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ce extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const s=i?.renderBefore??t;let a=s._$litPart$;if(void 0===a){const e=i?.renderBefore??null;s._$litPart$=a=new ie(t.insertBefore(j(),e),e,void 0,i??{})}return a._$AI(e),a})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Z}}ce._$litElement$=!0,ce.finalized=!0,de.litElementHydrateSupport?.({LitElement:ce});const he=de.litElementPolyfillSupport;he?.({LitElement:ce}),(de.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ue={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:w},pe=(e=ue,t,i)=>{const{kind:s,metadata:a}=i;let o=globalThis.litPropertyMetadata.get(a);if(void 0===o&&globalThis.litPropertyMetadata.set(a,o=new Map),"setter"===s&&((e=Object.create(e)).wrapped=!0),o.set(i.name,e),"accessor"===s){const{name:s}=i;return{set(i){const a=t.get.call(this);t.set.call(this,i),this.requestUpdate(s,a,e,!0,i)},init(t){return void 0!==t&&this.C(s,void 0,e,t),t}}}if("setter"===s){const{name:s}=i;return function(i){const a=this[s];t.call(this,i),this.requestUpdate(s,a,e,!0,i)}}throw Error("Unsupported decorator location: "+s)};function me(e){return(t,i)=>"object"==typeof i?pe(e,t,i):((e,t,i)=>{const s=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),s?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ge(e){return me({...e,state:!0,attribute:!1})}var ve,_e;!function(e){e.language="language",e.system="system",e.comma_decimal="comma_decimal",e.decimal_comma="decimal_comma",e.space_comma="space_comma",e.none="none"}(ve||(ve={})),function(e){e.language="language",e.system="system",e.am_pm="12",e.twenty_four="24"}(_e||(_e={}));var ye=function(e,t,i,s){s=s||{},i=null==i?{}:i;var a=new Event(t,{bubbles:void 0===s.bubbles||s.bubbles,cancelable:Boolean(s.cancelable),composed:void 0===s.composed||s.composed});return a.detail=i,e.dispatchEvent(a),a};const fe="2.1.11-beta.1-dev.7",be=86400,we={frost_protection:"#557388",low:"#ebb900",high:"#eb4500",on:"#43a047",off:"#db4437",hot_water_on:"#ff0000",hot_water_off:"#8a8a8a",lighting_off:"#8a8a8a",lighting_on:"#ffcc00",shutter_closed:"#8a8a8a",shutter_open:"#ffcc00"};var xe,ke,Se;!function(e){e.Overview="OVERVIEW",e.Tariffs="TARIFFS",e.RoomSchedule="ROOM_SCHEDULE",e.ScheduleEdit="SCHEDULE_EDIT",e.ScheduleCopy="SCHEDULE_COPY",e.ScheduleAdd="SCHEDULE_ADD"}(xe||(xe={})),function(e){e.Heating="19",e.HotWater="45",e.OnOff="Off",e.Lighting="0",e.Shutters="100"}(ke||(ke={})),function(e){e.Heating="°C",e.HotWater="°C",e.OnOff="",e.Lighting="%",e.Shutters="%"}(Se||(Se={}));const $e=["Heating","HotWater","OnOff","Lighting","Shutters"],ze=["Lighting","Shutters"],Ce=["Weekdays","Weekend"],Ae=["Monday","Tuesday","Wednesday","Thursday","Friday"],Te=["Saturday","Sunday"],Ee=Ae.concat(Te),De=["Sunrise","Sunset"];var Pe;!function(e){e.Sunrise="3000",e.Sunset="4000"}(Pe||(Pe={}));var je={version:"Version",invalid_configuration:"Invalid configuration",no_schedules:"No Schedules Found",name_required:"Name is required",loading:"Loading schedules…",retry:"Try again",load_failed:"Unable to load schedules.",integration_unavailable:"The Wiser integration is not available."},Me={actions:{files:"Files",view:"View",add_schedule:"Add Schedule",export:"Export schedule",export_all:"Export all schedules",import:"Import schedule",duplicate_new:"Duplicate to new schedule",add_period:"Add period",delete_period:"Delete period",saving_schedule:"Saving schedule…",deleting_schedule:"Deleting schedule…"},labels:{setting:"Setting",assigns:"Assigns",to:"to",level:"Level",special_time:"Set special time",selected_period:"Selected period",time:"Time",fixed:"Fixed",preset:"Preset",custom_temperature:"Temperature",lower_temperature:"Lower temperature",upper_temperature:"Upper temperature",passive_schedule:"Schedule passive mode"},days:{weekdays:"Weekdays",weekend:"Weekend",all:"All"},headings:{schedule_actions:"Schedule Actions",schedule_type:"Schedule Type",schedule_id:"Schedule Id",schedule_name:"Schedule Name",schedule_assignment:"Room/Device Assignment",not_assigned:"(Not Assigned)",rename_schedule:"Rename Schedule",copy_schedule:"Copy Schedule",delete_schedule:"Delete Schedule",new_copy_name:"New schedule name"},helpers:{enter_new_name:"Enter the new name for the Schedule",select_copy_schedule:"Select the schedule to copy to",delete_schedule_confirm:"Are you sure you wish to delete the schedule",delete_schedule_failed:"Unable to delete the schedule.",save_schedule_failed:"Unable to save the schedule. Check the Home Assistant logs for details.",too_many_periods:"{day} has too many periods. Wiser allows a maximum of {max} per day.",select_a_schedule:"Select a schedule to view",add_schedule:"Select the schedule type and enter a name for the schedule to create",add_schedule_name:"Enter a name for the new schedule",no_supported_types:"No compatible schedule types are available for this device.",copy_target_missing:"Could not identify the new schedule. Check the schedules list before trying again."},rooms:{title:"Rooms",schedules:"Schedules",manage:"Manage schedules",missing:"This room or device is no longer available.",current:"Current schedule",unassigned:"No schedule assigned",choose:"Choose a schedule",no_schedules:"No compatible schedules available. Create one using + in the toolbar.",assigning:"Assigning…",assign:"Assign schedule",saved:"Schedule assigned.",view_schedule:"View / edit schedule",shared:"This schedule is shared. Editing its times affects every assigned room or device.",select:"Select a room to choose its schedule",empty:"No Wiser rooms found.",available:"Available schedule",none:"No schedule",removed:"Schedule unassigned."},moments:{title:"Moments",heating:"Room heating",description:"Preset actions for your home. Use Home Assistant automations to run them on a schedule.",loading:"Loading Moments…",failed:"Moments could not be loaded. Registry access may be restricted for this account.",empty:"No enabled Wiser Moments found for this hub. Create Moments in the Wiser app.",open:"Open controls"},home:{title:"Home",heating:"Heating",hotwater:"Hot water",devices:"Lighting & devices",empty:"No scheduled Wiser rooms or devices found.",screen:"Home screen",no_schedules:"No schedules yet. Use + to create one.",assignments:"assigned",assign_devices:"Assigned rooms / devices",apply_devices:"Apply assignments",no_devices:"No compatible devices available.",schedules:"Schedules",panel_subtitle:"Schedules stored on your Wiser hub",overview_hint:"Planned schedule changes for each device, shown in the Home Assistant timezone.",schedule_name:"Schedule name",schedule_id:"Schedule ID",schedule_type:"Schedule type",next_day:"Next day",next_change:"Next change",next_setting:"Next scheduled setting",no_next_change:"No upcoming timed change available.",overview_details:"Overview Details",device_details:"Schedule details",lighting:"Lighting",shutters:"Shutters",onoff:"On/Off",other:"Other"},editor:{hub:"Wiser hub",permissions:"Permissions",display_only:"Read-only mode",admin_only:"Only admins can manage schedules",theme_colors:"Use theme colors",temperature_colors:"Temperatures",frost_protection:"Frost protection",control_colors:"Controls",hot_water_colors:"Hot water",lighting_colors:"Lighting",shutter_colors:"Shutters",low_color:"Low",high_color:"High",on_color:"On",off_color:"Off",closed_color:"Closed",open_color:"Open",reset_color:"Reset to default",hide_card_borders:"Hide card borders",display_only_help:"Prevent schedule and heating changes, including for admins.",hide_card_background:"Hide card background"},panel:{title:"Wiser Schedules",menu:"Toggle sidebar",hubs:"Wiser hubs",settings:"Panel settings",settings_for_hub:"{hub} - Panel settings",edit_settings:"Edit schedule card settings",loading:"Loading Wiser schedules…",editor_error:"Unable to open the editor. Close this dialog and try again.",save_error:"Unable to save settings to Home Assistant. Please try again.",load_error:"Unable to load Wiser schedules. Please try again.",version_error:"Wiser Schedules needs its matching schedule card build. Update the card resource and refresh the browser."},heating:{status:"Schedule status",activity:"Activity",following:"Following schedule",manual:"Manual",override:"Temporary override",boost:"Boost active",away:"Away mode",comfort:"Comfort adjustment",eco:"EcoIQ adjustment",passive:"Passive mode",passive_strategy:"Passive strategy",strategy_modulating:"Modulating",strategy_temperature_limiter:"Temperature limiter",unavailable:"Status unavailable",unassigned:"No schedule assigned",resume:"Resume schedule",failed:"Unable to change heating mode."},tariffs:{title:"Tariffs",today:"Today",forecast:"Forecast",read_only:"Read-only",empty:"No tariff intervals available.",unavailable:"Tariff data unavailable.",current_price:"Current price",daily_average:"Daily average",price:"Price",current:"Current",no_currency:"Currency not configured",history:"History",date:"Date",recorded:"Recorded changes",hourly_averages:"Hourly averages",mixed_history:"Recorded changes; hourly averages only before Recorder history.",history_empty:"No tariff history is available for this range.",history_failed:"Unable to load tariff history.",history_sensor_missing:"The current-price sensor could not be identified for this hub.",statistics_failed:"Older hourly averages could not be loaded. Available Recorder history is shown.",source:"Source",daily_averages:"Daily averages",daily_averages_help:"Duration-weighted averages of available data. Partial days exclude missing hours and times outside the selected range.",coverage:"Coverage",partial:"Partial",unknown_unit:"Unit not recorded"}},Ne={common:je,wiser:Me},Ie=Object.freeze({__proto__:null,common:je,default:Ne,wiser:Me}),He={version:"Déclinaison",invalid_configuration:"Configuration Invalide",no_schedules:"Aucun Programme Trouvé",name_required:"Nom est obligatoire",loading:"Chargement des programmes…",retry:"Réessayer",load_failed:"Impossible de charger les programmes.",integration_unavailable:"L’intégration Wiser n’est pas disponible."},Oe={actions:{files:"Fichier",view:"Voir",add_schedule:"Ajouter un Programme",export:"Exporter le programme",export_all:"Exporter tous les programmes",import:"Importer un programme",duplicate_new:"Dupliquer dans un nouveau programme",add_period:"Ajouter une période",delete_period:"Supprimer la période",saving_schedule:"Enregistrement du programme…",deleting_schedule:"Suppression du programme…"},labels:{setting:"Paramètre",assigns:"Attribuers",to:"à",level:"Niveau",special_time:"Définir une heure spéciale",selected_period:"Période sélectionnée",time:"Heure",fixed:"Fixe",preset:"Préréglage",custom_temperature:"Température",lower_temperature:"Température inférieure",upper_temperature:"Température supérieure",passive_schedule:"Programmer le mode passif"},days:{weekdays:"Lun à Ven",weekend:"Sam et Dim",all:"Toute"},headings:{schedule_actions:"Programmer des Actions",schedule_type:"Type de Programme",schedule_id:"Numéro de Programme",schedule_name:"Nom de Programme",schedule_assignment:"Attribuer de Programme",not_assigned:"(Non Attribué)",rename_schedule:"Renommer le Programme",copy_schedule:"Copier le Programme",delete_schedule:"Supprimer le Programme",new_copy_name:"Nom du nouveau programme"},helpers:{enter_new_name:"Entrez un nom pour le Programme",select_copy_schedule:"Sélectionnez le calendrier ci-dessous pour le copier",delete_schedule_confirm:"Êtes-vous sûr de vouloir effacer ce programme",delete_schedule_failed:"Impossible de supprimer le programme.",save_schedule_failed:"Impossible d’enregistrer le programme. Consultez les journaux de Home Assistant pour plus de détails.",too_many_periods:"{day} contient trop de périodes. Wiser autorise un maximum de {max} par jour.",select_a_schedule:"Sélectionner un programme à afficher",add_schedule:"Sélectionnez le type de programme et entrez un nom pour la programme à créer",add_schedule_name:"Saisissez un nom pour le nouveau programme",no_supported_types:"Aucun type de programme compatible avec cet appareil.",copy_target_missing:"Impossible d’identifier le nouveau programme. Vérifiez la liste avant de réessayer."},rooms:{title:"Pièces",schedules:"Programmes",manage:"Gérer les programmes",missing:"Cette pièce ou cet appareil n’est plus disponible.",current:"Programme actuel",unassigned:"Aucun programme attribué",choose:"Choisir un programme",no_schedules:"Aucun programme compatible. Créez-en un avec +.",assigning:"Attribution…",assign:"Attribuer le programme",saved:"Programme attribué.",view_schedule:"Voir / modifier le programme",shared:"Ce programme est partagé : les modifications affectent toutes les pièces et appareils associés.",select:"Sélectionnez une pièce pour choisir son programme",empty:"Aucune pièce Wiser trouvée.",available:"Programme disponible",none:"Aucun programme",removed:"Programme désaffecté."},moments:{title:"Moments",heating:"Chauffage des pièces",description:"Actions prédéfinies pour votre maison. Utilisez les automatisations Home Assistant pour les programmer.",loading:"Chargement des Moments…",failed:"Impossible de charger les Moments. L’accès aux registres peut être limité pour ce compte.",empty:"Aucun Moment Wiser activé pour ce hub. Créez des Moments dans l’application Wiser.",open:"Ouvrir les commandes"},home:{title:"Maison",heating:"Chauffage",hotwater:"Eau chaude",devices:"Éclairage et appareils",empty:"Aucune pièce ni appareil Wiser programmable trouvé.",screen:"Écran d’accueil",no_schedules:"Aucun programme. Utilisez + pour en créer un.",assignments:"affectations",assign_devices:"Pièces / appareils affectés",apply_devices:"Appliquer les affectations",no_devices:"Aucun appareil compatible disponible.",schedules:"Plannings",panel_subtitle:"Plannings enregistrés sur votre hub Wiser",overview_hint:"Changements planifiés par appareil, dans le fuseau horaire de Home Assistant.",schedule_name:"Nom du planning",schedule_id:"ID du planning",schedule_type:"Type de planning",next_day:"Prochain jour",next_change:"Prochain changement",next_setting:"Prochaine consigne planifiée",no_next_change:"Aucun prochain changement horaire disponible.",overview_details:"Détails de la vue d’ensemble",device_details:"Détails du planning",lighting:"Éclairage",shutters:"Volets",onoff:"Marche/arrêt",other:"Autres"},editor:{hub:"Hub Wiser",permissions:"Autorisations",display_only:"Mode lecture seule",admin_only:"Seuls les administrateurs peuvent gérer les plannings",theme_colors:"Utiliser les couleurs du thème",temperature_colors:"Températures",frost_protection:"Protection antigel",control_colors:"Commandes",hot_water_colors:"Eau chaude",lighting_colors:"Éclairage",shutter_colors:"Volets",low_color:"Basse",high_color:"Haute",on_color:"Marche",off_color:"Arrêt",closed_color:"Fermé",open_color:"Ouvert",reset_color:"Rétablir la valeur par défaut",hide_card_borders:"Masquer les bordures de la carte",display_only_help:"Empêcher les modifications des plannings et du chauffage, même pour les administrateurs.",hide_card_background:"Masquer le fond de la carte"},panel:{title:"Programmes Wiser",menu:"Afficher ou masquer la barre latérale",hubs:"Hubs Wiser",settings:"Paramètres du panneau",settings_for_hub:"{hub} - Paramètres du panneau",edit_settings:"Modifier les paramètres de la carte des programmes",loading:"Chargement des programmes Wiser…",editor_error:"Impossible d’ouvrir l’éditeur. Fermez cette boîte de dialogue et réessayez.",save_error:"Impossible d’enregistrer les paramètres dans Home Assistant. Veuillez réessayer.",load_error:"Impossible de charger les programmes Wiser. Veuillez réessayer.",version_error:"La version correspondante de la carte des programmes Wiser est requise. Mettez à jour la ressource de la carte et actualisez le navigateur."},heating:{status:"État du planning",activity:"Activité",following:"Suit le planning",manual:"Manuel",override:"Dérogation temporaire",boost:"Boost actif",away:"Mode absence",comfort:"Ajustement Comfort",eco:"Ajustement EcoIQ",passive:"Mode passif",passive_strategy:"Stratégie passive",strategy_modulating:"Modulation",strategy_temperature_limiter:"Limiteur de température",unavailable:"État indisponible",unassigned:"Aucun planning attribué",resume:"Reprendre le planning",failed:"Impossible de changer le mode de chauffage."},tariffs:{title:"Tarifs",today:"Aujourd’hui",forecast:"Prévisions",read_only:"Lecture seule",empty:"Aucun intervalle tarifaire disponible.",unavailable:"Données tarifaires indisponibles.",current_price:"Prix actuel",daily_average:"Moyenne quotidienne",price:"Prix",current:"Actuel",no_currency:"Devise non configurée",history:"Historique",date:"Date",recorded:"Changements enregistrés",hourly_averages:"Moyennes horaires",mixed_history:"Changements enregistrés ; moyennes horaires uniquement avant l’historique détaillé.",history_empty:"Aucun historique tarifaire disponible pour cette période.",history_failed:"Impossible de charger l’historique tarifaire.",history_sensor_missing:"Le capteur de prix actuel de cette passerelle n’a pas pu être identifié.",statistics_failed:"Les moyennes horaires plus anciennes n’ont pas pu être chargées. L’historique détaillé disponible est affiché.",source:"Source",daily_averages:"Moyennes journalières",daily_averages_help:"Moyennes pondérées par la durée des données disponibles. Les journées partielles excluent les heures manquantes et les périodes hors de la plage sélectionnée.",coverage:"Couverture",partial:"Partielle",unknown_unit:"Unité non enregistrée"}},Le={common:He,wiser:Oe},Re=Object.freeze({__proto__:null,common:He,default:Le,wiser:Oe}),Ve={version:"Version",invalid_configuration:"Ungültige Konfiguration",no_schedules:"Keine Zeitpläne gefunden",name_required:"Ein Name ist erforderlich",loading:"Zeitpläne werden geladen…",retry:"Erneut versuchen",load_failed:"Zeitpläne konnten nicht geladen werden.",integration_unavailable:"Die Wiser-Integration ist nicht verfügbar."},Ue={actions:{files:"Dateien",view:"Anzeigen",add_schedule:"Zeitplan hinzufügen",export:"Zeitplan exportieren",export_all:"Alle Zeitpläne exportieren",import:"Zeitplan importieren",duplicate_new:"Als neuen Zeitplan duplizieren",add_period:"Zeitraum hinzufügen",delete_period:"Zeitraum löschen",saving_schedule:"Zeitplan wird gespeichert…",deleting_schedule:"Zeitplan wird gelöscht…"},labels:{setting:"Einstellung",assigns:"Zuordnungen",to:"bis",level:"Stufe",special_time:"Besondere Zeit festlegen",selected_period:"Ausgewählter Zeitraum",time:"Zeit",fixed:"Fest",preset:"Voreingestellt",custom_temperature:"Temperatur",lower_temperature:"Niedrigere Temperatur",upper_temperature:"Obere Temperatur",passive_schedule:"Passivmodus planen"},days:{weekdays:"Montag bis Freitag",weekend:"Wochenende",all:"Alle"},headings:{schedule_actions:"Zeitplanaktionen",schedule_type:"Zeitplantyp",schedule_id:"Zeitplan-ID",schedule_name:"Zeitplanname",schedule_assignment:"Raum-/Gerätezuordnung",not_assigned:"(Nicht zugeordnet)",rename_schedule:"Zeitplan umbenennen",copy_schedule:"Zeitplan kopieren",delete_schedule:"Zeitplan löschen",new_copy_name:"Name des neuen Zeitplans"},helpers:{enter_new_name:"Neuen Namen für den Zeitplan eingeben",select_copy_schedule:"Zielzeitplan zum Kopieren auswählen",delete_schedule_confirm:"Soll dieser Zeitplan wirklich gelöscht werden",delete_schedule_failed:"Der Zeitplan konnte nicht gelöscht werden.",save_schedule_failed:"Der Zeitplan konnte nicht gespeichert werden. Weitere Details stehen in den Home-Assistant-Protokollen.",too_many_periods:"{day} enthält zu viele Zeiträume. Wiser erlaubt maximal {max} pro Tag.",select_a_schedule:"Zeitplan zum Anzeigen auswählen",add_schedule:"Zeitplantyp auswählen und einen Namen für den neuen Zeitplan eingeben",add_schedule_name:"Namen für den neuen Zeitplan eingeben",no_supported_types:"Für dieses Gerät sind keine kompatiblen Zeitplantypen verfügbar.",copy_target_missing:"Der neue Zeitplan konnte nicht gefunden werden. Vor einem erneuten Versuch die Zeitplanliste prüfen."},rooms:{title:"Räume",schedules:"Zeitpläne",manage:"Zeitpläne verwalten",missing:"Dieser Raum oder dieses Gerät ist nicht mehr verfügbar.",current:"Aktueller Zeitplan",unassigned:"Kein Zeitplan zugeordnet",choose:"Zeitplan auswählen",no_schedules:"Keine kompatiblen Zeitpläne verfügbar. Über + in der Symbolleiste einen erstellen.",assigning:"Wird zugeordnet…",assign:"Zeitplan zuordnen",saved:"Zeitplan zugeordnet.",view_schedule:"Zeitplan anzeigen / bearbeiten",shared:"Dieser Zeitplan wird gemeinsam verwendet. Änderungen an den Zeiten wirken sich auf alle zugeordneten Räume und Geräte aus.",select:"Raum auswählen, um dessen Zeitplan festzulegen",empty:"Keine Wiser-Räume gefunden.",available:"Verfügbarer Zeitplan",none:"Kein Zeitplan",removed:"Zeitplanzuordnung aufgehoben."},moments:{title:"Momente",heating:"Raumheizung",description:"Voreingestellte Aktionen für das Zuhause. Mit Home Assistant-Automatisierungen lassen sie sich zeitgesteuert ausführen.",loading:"Momente werden geladen…",failed:"Momente konnten nicht geladen werden. Der Zugriff auf die Registrierungen ist für dieses Konto möglicherweise eingeschränkt.",empty:"Für diesen Hub wurden keine aktivierten Wiser-Momente gefunden. Momente lassen sich in der Wiser-App erstellen.",open:"Steuerung öffnen"},home:{title:"Startseite",heating:"Heizung",hotwater:"Warmwasser",devices:"Beleuchtung und Geräte",empty:"Keine Wiser-Räume oder -Geräte mit Zeitplan gefunden.",screen:"Startansicht",no_schedules:"Noch keine Zeitpläne vorhanden. Über + einen erstellen.",assignments:"zugeordnet",assign_devices:"Zugeordnete Räume / Geräte",apply_devices:"Zuordnungen übernehmen",no_devices:"Keine kompatiblen Geräte verfügbar.",schedules:"Zeitpläne",panel_subtitle:"Auf Ihrem Wiser Hub gespeicherte Zeitpläne",overview_hint:"Geplante Zeitplanänderungen für jedes Gerät, angezeigt in der Zeitzone von Home Assistant.",schedule_name:"Zeitplanname",schedule_id:"Zeitplan-ID",schedule_type:"Zeitplantyp",next_day:"Nächster Tag",next_change:"Nächste Änderung",next_setting:"Nächste geplante Einstellung",no_next_change:"Keine bevorstehende zeitgesteuerte Änderung verfügbar.",overview_details:"Details in der Übersicht",device_details:"Zeitplandetails",lighting:"Beleuchtung",shutters:"Rollläden",onoff:"Ein/Aus",other:"Sonstige"},editor:{hub:"Wiser-Hub",permissions:"Berechtigungen",display_only:"Nur-Lese-Modus",admin_only:"Nur Administratoren dürfen Zeitpläne verwalten",theme_colors:"Theme-Farben verwenden",temperature_colors:"Temperaturen",frost_protection:"Frostschutz",control_colors:"Steuerungen",hot_water_colors:"Warmwasser",lighting_colors:"Beleuchtung",shutter_colors:"Rollläden",low_color:"Niedrig",high_color:"Hoch",on_color:"Ein",off_color:"Aus",closed_color:"Geschlossen",open_color:"Offen",reset_color:"Auf Standard zurücksetzen",hide_card_borders:"Kartenrahmen ausblenden",display_only_help:"Änderungen an Zeitplänen und Heizung verhindern, auch für Administratoren.",hide_card_background:"Kartenhintergrund ausblenden"},panel:{title:"Wiser-Zeitpläne",menu:"Seitenleiste ein- oder ausblenden",hubs:"Wiser Hubs",settings:"Panel-Einstellungen",settings_for_hub:"{hub} - Panel-Einstellungen",edit_settings:"Einstellungen der Zeitplankarte bearbeiten",loading:"Wiser-Zeitpläne werden geladen…",editor_error:"Der Editor konnte nicht geöffnet werden. Schließen Sie diesen Dialog und versuchen Sie es erneut.",save_error:"Die Einstellungen konnten nicht in Home Assistant gespeichert werden. Bitte versuchen Sie es erneut.",load_error:"Die Wiser-Zeitpläne konnten nicht geladen werden. Bitte versuchen Sie es erneut.",version_error:"Für Wiser-Zeitpläne ist die passende Version der Zeitplankarte erforderlich. Aktualisieren Sie die Kartenressource und laden Sie den Browser neu."},heating:{status:"Zeitplanstatus",activity:"Aktivität",following:"Zeitplan wird befolgt",manual:"Manuell",override:"Vorübergehende Übersteuerung",boost:"Boost aktiv",away:"Abwesenheitsmodus",comfort:"Komfortanpassung",eco:"EcoIQ-Anpassung",passive:"Passiver Modus",passive_strategy:"Passivstrategie",strategy_modulating:"Modulierend",strategy_temperature_limiter:"Temperaturbegrenzer",unavailable:"Status nicht verfügbar",unassigned:"Kein Zeitplan zugeordnet",resume:"Zeitplan fortsetzen",failed:"Heizmodus konnte nicht geändert werden."},tariffs:{title:"Tarife",today:"Heute",forecast:"Prognose",read_only:"Schreibgeschützt",empty:"Keine Tarifintervalle verfügbar.",unavailable:"Tarifdaten nicht verfügbar.",current_price:"Aktueller Preis",daily_average:"Tagesdurchschnitt",price:"Preis",current:"Aktuell",no_currency:"Währung nicht konfiguriert",history:"Verlauf",date:"Datum",recorded:"Aufgezeichnete Änderungen",hourly_averages:"Stundenmittelwerte",mixed_history:"Aufgezeichnete Änderungen; Stundenmittelwerte nur vor dem detaillierten Verlauf.",history_empty:"Für diesen Zeitraum ist kein Tarifverlauf verfügbar.",history_failed:"Tarifverlauf konnte nicht geladen werden.",history_sensor_missing:"Der Sensor für den aktuellen Preis dieses Hubs konnte nicht ermittelt werden.",statistics_failed:"Ältere Stundenmittelwerte konnten nicht geladen werden. Der verfügbare detaillierte Verlauf wird angezeigt.",source:"Quelle",daily_averages:"Tagesdurchschnitte",daily_averages_help:"Zeitgewichtete Durchschnitte der verfügbaren Daten. Unvollständige Tage schließen fehlende Stunden und Zeiten außerhalb des gewählten Zeitraums aus.",coverage:"Abdeckung",partial:"Unvollständig",unknown_unit:"Einheit nicht aufgezeichnet"}},We={common:Ve,wiser:Ue},Fe=Object.freeze({__proto__:null,common:Ve,default:We,wiser:Ue}),Be={version:"Verzió",invalid_configuration:"Érvénytelen konfiguráció",no_schedules:"Nem találhatók időprogramok",name_required:"A név megadása kötelező",loading:"Időprogramok betöltése…",retry:"Próbálja újra",load_failed:"Nem sikerült betölteni az időprogramokat.",integration_unavailable:"A Wiser integráció nem érhető el."},qe={actions:{files:"Fájlok",view:"Megtekintés",add_schedule:"Időprogram hozzáadása",export:"Időprogram exportálása",export_all:"Összes időprogram exportálása",import:"Időprogram importálása",duplicate_new:"Másolás új időprogramként",add_period:"Időszak hozzáadása",delete_period:"Időszak törlése",saving_schedule:"Időprogram mentése…",deleting_schedule:"Időprogram törlése…"},labels:{setting:"Beállítás",assigns:"Hozzárendelések",to:"ide",level:"Szint",special_time:"Speciális időpont beállítása",selected_period:"Kiválasztott időszak",time:"Időpont",fixed:"Rögzített",preset:"Előre beállított",custom_temperature:"Hőmérséklet",lower_temperature:"Alacsonyabb hőmérséklet",upper_temperature:"Felső hőmérséklet",passive_schedule:"Passzív mód ütemezése"},days:{weekdays:"Hétköznapok",weekend:"Hétvége",all:"Összes"},headings:{schedule_actions:"Időprogram-műveletek",schedule_type:"Időprogram típusa",schedule_id:"Időprogram azonosítója",schedule_name:"Időprogram neve",schedule_assignment:"Helyiség/eszköz hozzárendelése",not_assigned:"(Nincs hozzárendelve)",rename_schedule:"Időprogram átnevezése",copy_schedule:"Időprogram másolása",delete_schedule:"Időprogram törlése",new_copy_name:"Új időprogram neve"},helpers:{enter_new_name:"Adja meg az időprogram új nevét",select_copy_schedule:"Válassza ki a célidőprogramot a másoláshoz",delete_schedule_confirm:"Biztosan törölni szeretné az időprogramot",delete_schedule_failed:"Nem sikerült törölni az időprogramot.",save_schedule_failed:"Nem sikerült menteni az időprogramot. További részletekért tekintse meg a Home Assistant naplóit.",too_many_periods:"{day} túl sok időszakot tartalmaz. A Wiser naponta legfeljebb {max} időszakot engedélyez.",select_a_schedule:"Válasszon egy időprogramot a megtekintéshez",add_schedule:"Válassza ki az időprogram típusát, és adja meg az új időprogram nevét",add_schedule_name:"Adja meg az új időprogram nevét",no_supported_types:"Ehhez az eszközhöz nem érhető el kompatibilis időprogramtípus.",copy_target_missing:"Nem sikerült azonosítani az új időprogramot. Ellenőrizze az időprogramok listáját, mielőtt újra próbálkozna."},rooms:{title:"Helyiségek",schedules:"Időprogramok",manage:"Időprogramok kezelése",missing:"Ez a helyiség vagy eszköz már nem érhető el.",current:"Aktuális időprogram",unassigned:"Nincs hozzárendelt időprogram",choose:"Válasszon időprogramot",no_schedules:"Nem érhető el kompatibilis időprogram. Hozzon létre egyet az eszköztár + gombjával.",assigning:"Hozzárendelés…",assign:"Időprogram hozzárendelése",saved:"Időprogram hozzárendelve.",view_schedule:"Időprogram megtekintése / szerkesztése",shared:"Ez az időprogram több helyiséghez vagy eszközhöz van hozzárendelve. Az időpontok módosítása mindegyiket érinti.",select:"Válasszon helyiséget az időprogram kiválasztásához",empty:"Nem találhatók Wiser-helyiségek.",available:"Elérhető időprogram",none:"Nincs időprogram",removed:"Időprogram hozzárendelése megszüntetve."},moments:{title:"Pillanatok",heating:"Helyiségfűtés",description:"Előre beállított otthoni műveletek. A Home Assistant automatizálásaival időzítve is futtathatók.",loading:"Pillanatok betöltése…",failed:"Nem sikerült betölteni a Pillanatokat. Lehetséges, hogy ennél a fióknál korlátozott a nyilvántartáshoz való hozzáférés.",empty:"Ehhez a központhoz nem találhatók engedélyezett Wiser Pillanatok. Hozzon létre Pillanatokat a Wiser alkalmazásban.",open:"Vezérlők megnyitása"},home:{title:"Otthon",heating:"Fűtés",hotwater:"Meleg víz",devices:"Világítás és eszközök",empty:"Nem találhatók időprogrammal rendelkező Wiser-helyiségek vagy eszközök.",screen:"Kezdőképernyő",no_schedules:"Még nincsenek időprogramok. Hozzon létre egyet a + gombbal.",assignments:"hozzárendelve",assign_devices:"Hozzárendelt helyiségek / eszközök",apply_devices:"Hozzárendelések alkalmazása",no_devices:"Nem érhetők el kompatibilis eszközök.",schedules:"Időprogramok",panel_subtitle:"A Wiser központon tárolt időprogramok",overview_hint:"Az egyes eszközök tervezett időprogram-változásai a Home Assistant időzónájában.",schedule_name:"Időprogram neve",schedule_id:"Időprogram azonosítója",schedule_type:"Időprogram típusa",next_day:"Következő nap",next_change:"Következő változás",next_setting:"Következő ütemezett beállítás",no_next_change:"Nincs közelgő időzített változás.",overview_details:"Áttekintés részletei",device_details:"Időprogram részletei",lighting:"Világítás",shutters:"Redőnyök",onoff:"Be/Ki",other:"Egyéb"},editor:{hub:"Wiser központ",permissions:"Jogosultságok",display_only:"Csak olvasható mód",admin_only:"Csak rendszergazdák kezelhetik az időprogramokat",theme_colors:"Téma színeinek használata",temperature_colors:"Hőmérsékletek",frost_protection:"Fagyvédelem",control_colors:"Vezérlők",hot_water_colors:"Meleg víz",lighting_colors:"Világítás",shutter_colors:"Redőnyök",low_color:"Alacsony",high_color:"Magas",on_color:"Be",off_color:"Ki",closed_color:"Zárt",open_color:"Nyitott",reset_color:"Alapérték visszaállítása",hide_card_borders:"Kártyaszegélyek elrejtése",display_only_help:"Az időprogramok és a fűtés módosításának megakadályozása, rendszergazdák számára is.",hide_card_background:"Kártyaháttér elrejtése"},panel:{title:"Wiser időprogramok",menu:"Oldalsáv ki-/bekapcsolása",hubs:"Wiser központok",settings:"Panel beállításai",settings_for_hub:"{hub} – Panel beállításai",edit_settings:"Időprogramkártya beállításainak szerkesztése",loading:"Wiser időprogramok betöltése…",editor_error:"Nem sikerült megnyitni a szerkesztőt. Zárja be ezt az ablakot, majd próbálja újra.",save_error:"Nem sikerült menteni a beállításokat a Home Assistantba. Próbálja újra.",load_error:"Nem sikerült betölteni a Wiser időprogramokat. Próbálja újra.",version_error:"A Wiser időprogramokhoz a megfelelő időprogramkártya-verzió szükséges. Frissítse a kártya erőforrását, majd frissítse a böngészőoldalt."},heating:{status:"Időprogram állapota",activity:"Tevékenység",following:"Időprogram követése",manual:"Kézi",override:"Ideiglenes felülbírálás",boost:"Gyorsfelfűtés aktív",away:"Távolléti mód",comfort:"Komfortkorrekció",eco:"EcoIQ-korrekció",passive:"Passzív mód",passive_strategy:"Passzív stratégia",strategy_modulating:"Moduláló",strategy_temperature_limiter:"Hőmérséklet-korlátozó",unavailable:"Az állapot nem érhető el",unassigned:"Nincs hozzárendelt időprogram",resume:"Visszatérés az időprogramhoz",failed:"Nem sikerült módosítani a fűtési módot."},tariffs:{title:"Tarifák",today:"Ma",forecast:"Előrejelzés",read_only:"Csak olvasható",empty:"Nincsenek elérhető tarifa-időszakok.",unavailable:"A tarifaadatok nem érhetők el.",current_price:"Aktuális ár",daily_average:"Napi átlag",price:"Ár",current:"Aktuális",no_currency:"A pénznem nincs beállítva",history:"Előzmények",date:"Dátum",recorded:"Rögzített változások",hourly_averages:"Óránkénti átlagok",mixed_history:"Rögzített változások; óránkénti átlagok csak a részletes előzmények előtti időszakra.",history_empty:"Ehhez az időszakhoz nincs elérhető tarifaelőzmény.",history_failed:"A tarifaelőzményeket nem sikerült betölteni.",history_sensor_missing:"A központ aktuális árérzékelője nem azonosítható.",statistics_failed:"A régebbi óránkénti átlagokat nem sikerült betölteni. Az elérhető részletes előzmények láthatók.",source:"Forrás",daily_averages:"Napi átlagok",daily_averages_help:"A rendelkezésre álló adatok időtartammal súlyozott átlagai. A részleges napok nem tartalmazzák a hiányzó órákat és a kiválasztott időszakon kívüli időket.",coverage:"Lefedettség",partial:"Részleges",unknown_unit:"A mértékegység nincs rögzítve"}},Ze={common:Be,wiser:qe},Ke=Object.freeze({__proto__:null,common:Be,default:Ze,wiser:qe}),Ge={editor:{theme_colors:"Use theme colours"}},Ye={wiser:Ge},Je=Object.freeze({__proto__:null,default:Ye,wiser:Ge}),Qe={version:"version",invalid_configuration:"Ugyldig konfiguration",no_schedules:"Ingen tidsplaner fundet",name_required:"Navn er påkrævet",loading:"Indlæser tidsplaner...",retry:"Prøv igen",load_failed:"Kan ikke indlæse tidsplaner.",integration_unavailable:"Wiser-integrationen er ikke tilgængelig."},Xe={actions:{files:"Filer",view:"Visning",add_schedule:"Tilføj tidsplan",export:"Eksport tidsplan",export_all:"Eksporter alle tidsplaner",import:"Import tidsplan",duplicate_new:"Dupliker til ny tidsplan",add_period:"Tilføj periode",delete_period:"Slet periode",saving_schedule:"Gemmer tidsplan...",deleting_schedule:"Sletter tidsplan..."},labels:{setting:"Indstilling",assigns:"Tildeler",to:"til",level:"Niveau",special_time:"Indstil speciel tid",selected_period:"Udvalgt periode",time:"Tid",fixed:"Fast",preset:"Forudindstillet",custom_temperature:"Temperatur",lower_temperature:"Lavere temperatur",upper_temperature:"Øvre temperatur",passive_schedule:"Planlæg passiv tilstand"},days:{weekdays:"Hverdage",weekend:"Weekend",all:"Alle"},headings:{schedule_actions:"Planlæg handlinger",schedule_type:"Skematype",schedule_id:"Tidsplan Id",schedule_name:"Skemanavn",schedule_assignment:"Tildeling af rum/enhed",not_assigned:"(Ikke tildelt)",rename_schedule:"Omdøb tidsplan",copy_schedule:"Kopier tidsplan",delete_schedule:"Slet tidsplan",new_copy_name:"Nyt skemanavn"},helpers:{enter_new_name:"Indtast det nye navn til skemaet",select_copy_schedule:"Vælg den tidsplan, du vil kopiere til",delete_schedule_confirm:"Er du sikker på, at du vil slette tidsplanen",delete_schedule_failed:"Kan ikke slette tidsplanen.",save_schedule_failed:"Kan ikke gemme tidsplanen. Tjek Home Assistant-logfilerne for detaljer.",too_many_periods:"{day} har for mange menstruationer. Wiser tillader maksimalt {max} pr. dag.",select_a_schedule:"Vælg en tidsplan for at se",add_schedule:"Vælg skematypen, og indtast et navn for skemaet, der skal oprettes",add_schedule_name:"Indtast et navn til den nye tidsplan",no_supported_types:"Ingen kompatible skematyper er tilgængelige for denne enhed.",copy_target_missing:"Kunne ikke identificere den nye tidsplan. Tjek skemalisten, før du prøver igen."},rooms:{title:"Værelser",schedules:"Tidsplaner",manage:"Administrer tidsplaner",missing:"Dette rum eller denne enhed er ikke længere tilgængelig.",current:"Nuværende tidsplan",unassigned:"Ingen tidsplan tildelt",choose:"Vælg en tidsplan",no_schedules:"Ingen kompatible tidsplaner tilgængelige. Opret en ved hjælp af + i værktøjslinjen.",assigning:"Tildeler...",assign:"Tildel tidsplan",saved:"Tidsplan tildelt.",view_schedule:"Se/rediger tidsplan",shared:"Denne tidsplan er delt. Redigering af tidspunkterne påvirker hvert tildelt rum eller enhed.",select:"Vælg et rum for at vælge dets tidsplan",empty:"Ingen Wiser-værelser fundet.",available:"Tilgængelig tidsplan",none:"Ingen tidsplan",removed:"Tidsplan ikke tildelt."},moments:{title:"Øjeblikke",heating:"Rum opvarmning",description:"Forudindstillede handlinger til dit hjem. Brug Home Assistant-automatiseringer til at køre dem efter en tidsplan.",loading:"Indlæser øjeblikke...",failed:"Øjeblikke kunne ikke indlæses. Adgang til registreringsdatabasen kan være begrænset for denne konto.",empty:"Der blev ikke fundet nogen aktiverede Wiser Moments for denne hub. Opret øjeblikke i Wiser-appen.",open:"Åbn kontroller"},home:{title:"Hjem",heating:"Opvarmning",hotwater:"Varmt vand",devices:"Belysning og enheder",empty:"Der blev ikke fundet nogen planlagte Wiser-rum eller -enheder.",screen:"Startskærm",no_schedules:"Ingen tidsplaner endnu. Brug + for at oprette en.",assignments:"tildelt",assign_devices:"Tildelte rum/enheder",apply_devices:"Anvend opgaver",no_devices:"Ingen kompatible enheder tilgængelige.",schedules:"Tidsplaner",panel_subtitle:"Tidsplaner gemt på din Wiser-hub",overview_hint:"Planlagte tidsplanændringer for hver enhed, vist i Home Assistant-tidszonen.",schedule_name:"Tidsplanens navn",schedule_id:"Tidsplan ID",schedule_type:"Skematype",next_day:"Næste dag",next_change:"Næste ændring",next_setting:"Næste planlagte indstilling",no_next_change:"Ingen kommende tidsbestemt ændring tilgængelig.",overview_details:"Oversigt Detaljer",device_details:"Tidsplan detaljer",lighting:"Belysning",shutters:"Skodder",onoff:"Til/Fra",other:"Andet"},editor:{hub:"Klogere hub",permissions:"Tilladelser",display_only:"Skrivebeskyttet tilstand",admin_only:"Kun administratorer kan administrere tidsplaner",theme_colors:"Brug temafarver",temperature_colors:"Temperaturer",frost_protection:"Frostbeskyttelse",control_colors:"Kontrolelementer",hot_water_colors:"Varmt vand",lighting_colors:"Belysning",shutter_colors:"Skodder",low_color:"Lav",high_color:"Høj",on_color:"På",off_color:"Fra",closed_color:"Lukket",open_color:"Åbn",reset_color:"Nulstil til standard",hide_card_borders:"Skjul kortkanter",display_only_help:"Forhindre tidsplan og varmeændringer, herunder for administratorer.",hide_card_background:"Skjul kortbaggrund"},panel:{title:"Klogere skemaer",menu:"Skift sidebjælke",hubs:"Klogere nav",settings:"Panelindstillinger",settings_for_hub:"{hub} - Panelindstillinger",edit_settings:"Rediger indstillinger for tidsplankort",loading:"Indlæser Wiser tidsplaner...",editor_error:"Kan ikke åbne editoren. Luk denne dialog, og prøv igen.",save_error:"Indstillingerne kunne ikke gemmes i Home Assistant. Prøv venligst igen.",load_error:"Kan ikke indlæse Wiser tidsplaner. Prøv venligst igen.",version_error:"Wiser Schedules har brug for dets matchende skemakort opbygning. Opdater kortressourcen, og opdater browseren."},heating:{status:"Tidsplan status",activity:"Aktivitet",following:"Efter tidsplan",manual:"Manual",override:"Midlertidig tilsidesættelse",boost:"Boost aktiv",away:"Væk tilstand",comfort:"Komfort justering",eco:"EcoIQ justering",passive:"Passiv tilstand",passive_strategy:"Passiv strategi",strategy_modulating:"Modulerende",strategy_temperature_limiter:"Temperaturbegrænser",unavailable:"Status er ikke tilgængelig",unassigned:"Ingen tidsplan tildelt",resume:"Genoptag tidsplan",failed:"Kan ikke ændre opvarmningstilstand."},tariffs:{title:"Tariffer",today:"I dag",forecast:"Prognose",read_only:"Skrivebeskyttet",empty:"Ingen tarifintervaller tilgængelige.",unavailable:"Tarifdata er ikke tilgængelige.",current_price:"Aktuel pris",daily_average:"Dagsgennemsnit",price:"Pris",current:"Aktuel",no_currency:"Valuta er ikke konfigureret",history:"Historik",date:"Dato",recorded:"Registrerede ændringer",hourly_averages:"Timegennemsnit",mixed_history:"Registrerede ændringer; timegennemsnit kun før den detaljerede historik.",history_empty:"Ingen tarifhistorik er tilgængelig for denne periode.",history_failed:"Tarifhistorikken kunne ikke indlæses.",history_sensor_missing:"Sensoren for den aktuelle pris kunne ikke identificeres for denne hub.",statistics_failed:"Ældre timegennemsnit kunne ikke indlæses. Den tilgængelige detaljerede historik vises.",source:"Kilde",daily_averages:"Daglige gennemsnit",daily_averages_help:"Varighedsvægtede gennemsnit af tilgængelige data. Delvise dage udelader manglende timer og tid uden for det valgte interval.",coverage:"Dækning",partial:"Delvis",unknown_unit:"Enhed ikke registreret"}},et={common:Qe,wiser:Xe},tt=Object.freeze({__proto__:null,common:Qe,default:et,wiser:Xe}),it={version:"Versión",invalid_configuration:"Configuración no válida",no_schedules:"No se encontraron horarios",name_required:"El nombre es obligatorio",loading:"Cargando horarios…",retry:"Inténtalo de nuevo",load_failed:"No se pueden cargar los horarios.",integration_unavailable:"La integración de Wiser no está disponible."},st={actions:{files:"Archivos",view:"Ver",add_schedule:"Agregar horario",export:"Calendario de exportación",export_all:"Exportar todos los horarios",import:"Calendario de importación",duplicate_new:"Duplicar al nuevo horario",add_period:"Agregar periodo",delete_period:"Eliminar periodo",saving_schedule:"Guardando horario…",deleting_schedule:"Eliminando horario…"},labels:{setting:"Configuración",assigns:"Asigna",to:"a",level:"Nivel",special_time:"Establecer hora especial",selected_period:"Periodo seleccionado",time:"tiempo",fixed:"Fijo",preset:"Preestablecido",custom_temperature:"Temperatura",lower_temperature:"Temperatura más baja",upper_temperature:"Temperatura superior",passive_schedule:"Programar modo pasivo"},days:{weekdays:"Días laborables",weekend:"fin de semana",all:"Todos"},headings:{schedule_actions:"Programar acciones",schedule_type:"Tipo de horario",schedule_id:"Identificación del horario",schedule_name:"Nombre del horario",schedule_assignment:"Asignación de habitación/dispositivo",not_assigned:"(No asignado)",rename_schedule:"Cambiar el nombre del programa",copy_schedule:"Copiar horario",delete_schedule:"Eliminar horario",new_copy_name:"Nuevo nombre del horario"},helpers:{enter_new_name:"Ingrese el nuevo nombre para el Horario",select_copy_schedule:"Seleccione el horario para copiar",delete_schedule_confirm:"¿Estás seguro de que deseas eliminar el horario?",delete_schedule_failed:"No se puede eliminar la programación.",save_schedule_failed:"No se puede guardar el horario. Consulte los registros de Home Assistant para obtener más detalles.",too_many_periods:"{day} tiene demasiados puntos. Wiser permite un máximo de {max} por día.",select_a_schedule:"Seleccione un horario para ver",add_schedule:"Seleccione el tipo de programación e ingrese un nombre para la programación que desea crear.",add_schedule_name:"Ingrese un nombre para el nuevo horario",no_supported_types:"No hay tipos de horarios compatibles disponibles para este dispositivo.",copy_target_missing:"No se pudo identificar el nuevo horario. Consulta la lista de horarios antes de volver a intentarlo."},rooms:{title:"Habitaciones",schedules:"Horarios",manage:"Gestionar horarios",missing:"Esta sala o dispositivo ya no está disponible.",current:"Horario actual",unassigned:"No hay horario asignado",choose:"Elige un horario",no_schedules:"No hay horarios compatibles disponibles. Crea uno usando + en la barra de herramientas.",assigning:"Asignando…",assign:"Asignar horario",saved:"Horario asignado.",view_schedule:"Ver/editar horario",shared:"Este horario es compartido. La edición de sus tiempos afecta a cada habitación o dispositivo asignado.",select:"Selecciona una habitación para elegir su horario",empty:"No se encontraron habitaciones Wiser.",available:"Horario disponible",none:"Sin horario",removed:"Horario no asignado."},moments:{title:"Momentos",heating:"Calefacción de habitaciones",description:"Acciones preestablecidas para tu hogar. Utilice las automatizaciones de Home Assistant para ejecutarlas según un cronograma.",loading:"Cargando momentos…",failed:"No se pudieron cargar los momentos. El acceso al registro puede estar restringido para esta cuenta.",empty:"No se encontraron Wiser Moments habilitados para este centro. Crea momentos en la aplicación Wiser.",open:"controles abiertos"},home:{title:"Inicio",heating:"Calefacción",hotwater:"agua caliente",devices:"Iluminación y dispositivos",empty:"No se encontraron salas ni dispositivos Wiser programados.",screen:"Pantalla de inicio",no_schedules:"Aún no hay horarios. Utilice + para crear uno.",assignments:"asignado",assign_devices:"Habitaciones/dispositivos asignados",apply_devices:"Aplicar tareas",no_devices:"No hay dispositivos compatibles disponibles.",schedules:"Horarios",panel_subtitle:"Programaciones guardadas en tu hub Wiser",overview_hint:"Cambios de programación planificados para cada dispositivo, que se muestran en la zona horaria de Home Assistant.",schedule_name:"Nombre del horario",schedule_id:"ID de horario",schedule_type:"Tipo de horario",next_day:"dia siguiente",next_change:"Próximo cambio",next_setting:"Próxima configuración programada",no_next_change:"No hay ningún cambio de horario próximo disponible.",overview_details:"Detalles generales",device_details:"Detalles del horario",lighting:"Iluminación",shutters:"Persianas",onoff:"Encendido/Apagado",other:"Otro"},editor:{hub:"Centro más sabio",permissions:"Permisos",display_only:"Modo de solo lectura",admin_only:"Solo los administradores pueden gestionar horarios",theme_colors:"Usa colores de tema",temperature_colors:"Temperaturas",frost_protection:"Protección contra heladas",control_colors:"Controles",hot_water_colors:"agua caliente",lighting_colors:"Iluminación",shutter_colors:"Persianas",low_color:"Bajo",high_color:"Alto",on_color:"encendido",off_color:"Apagado",closed_color:"Cerrado",open_color:"Abierto",reset_color:"Restablecer los valores predeterminados",hide_card_borders:"Ocultar bordes de tarjetas",display_only_help:"Evite cambios de horarios y calefacción, incluso para los administradores.",hide_card_background:"Ocultar fondo de tarjeta"},panel:{title:"Horarios más sabios",menu:"Alternar barra lateral",hubs:"Centros más sabios",settings:"Configuración del panel",settings_for_hub:"{hub} - Configuración del panel",edit_settings:"Editar la configuración de la tarjeta de programación",loading:"Cargando horarios de Wiser…",editor_error:"No se puede abrir el editor. Cierre este cuadro de diálogo e inténtelo de nuevo.",save_error:"No se pueden guardar las configuraciones en Home Assistant. Por favor inténtalo de nuevo.",load_error:"No se pueden cargar los horarios de Wiser. Por favor inténtalo de nuevo.",version_error:"Wiser Schedules necesita su tarjeta de programación correspondiente. Actualice el recurso de la tarjeta y actualice el navegador."},heating:{status:"Estado del horario",activity:"Actividad",following:"Siguiendo el horario",manual:"manuales",override:"Anulación temporal",boost:"Impulsar activo",away:"Modo ausente",comfort:"Ajuste de comodidad",eco:"Ajuste de EcoIQ",passive:"Modo pasivo",passive_strategy:"estrategia pasiva",strategy_modulating:"modulando",strategy_temperature_limiter:"Limitador de temperatura",unavailable:"Estado no disponible",unassigned:"No hay horario asignado",resume:"Reanudar cronograma",failed:"No se puede cambiar el modo de calefacción."},tariffs:{title:"Tarifas",today:"Hoy",forecast:"Previsión",read_only:"Solo lectura",empty:"No hay intervalos de tarifas disponibles.",unavailable:"Datos de tarifas no disponibles.",current_price:"Precio actual",daily_average:"Media diaria",price:"Precio",current:"Actual",no_currency:"Moneda sin configurar",history:"Historial",date:"Fecha",recorded:"Cambios registrados",hourly_averages:"Medias horarias",mixed_history:"Cambios registrados; medias horarias solo antes del historial detallado.",history_empty:"No hay historial de tarifas disponible para este período.",history_failed:"No se pudo cargar el historial de tarifas.",history_sensor_missing:"No se pudo identificar el sensor de precio actual de este hub.",statistics_failed:"No se pudieron cargar las medias horarias anteriores. Se muestra el historial detallado disponible.",source:"Fuente",daily_averages:"Promedios diarios",daily_averages_help:"Promedios ponderados por la duración de los datos disponibles. Los días parciales excluyen las horas sin datos y los períodos fuera del intervalo seleccionado.",coverage:"Cobertura",partial:"Parcial",unknown_unit:"Unidad no registrada"}},at={common:it,wiser:st},ot=Object.freeze({__proto__:null,common:it,default:at,wiser:st}),rt={version:"Versio",invalid_configuration:"Virheellinen määritys",no_schedules:"Aikatauluja ei löytynyt",name_required:"Nimi vaaditaan",loading:"Ladataan aikatauluja…",retry:"Yritä uudelleen",load_failed:"Aikatauluja ei voi ladata.",integration_unavailable:"Wiser-integraatio ei ole käytettävissä."},nt={actions:{files:"Tiedostot",view:"Näytä",add_schedule:"Lisää aikataulu",export:"Vientiaikataulu",export_all:"Vie kaikki aikataulut",import:"Tuontiaikataulu",duplicate_new:"Kopioi uuteen aikatauluun",add_period:"Lisää kausi",delete_period:"Poista ajanjakso",saving_schedule:"Tallennetaan aikataulua…",deleting_schedule:"Poistetaan aikataulua…"},labels:{setting:"Asetus",assigns:"Antaa",to:"to",level:"Taso",special_time:"Aseta erityinen aika",selected_period:"Valittu ajanjakso",time:"Aika",fixed:"Korjattu",preset:"Esiasetus",custom_temperature:"Lämpötila",lower_temperature:"Alempi lämpötila",upper_temperature:"Ylälämpötila",passive_schedule:"Ajoita passiivinen tila"},days:{weekdays:"arkipäivisin",weekend:"Viikonloppu",all:"Kaikki"},headings:{schedule_actions:"Aikataulu toiminnot",schedule_type:"Aikataulun tyyppi",schedule_id:"Aikataulun tunnus",schedule_name:"Aikataulun nimi",schedule_assignment:"Huone/laitemääritys",not_assigned:"(Ei määritetty)",rename_schedule:"Nimeä aikataulu uudelleen",copy_schedule:"Kopioi aikataulu",delete_schedule:"Poista aikataulu",new_copy_name:"Uusi aikataulun nimi"},helpers:{enter_new_name:"Anna aikataululle uusi nimi",select_copy_schedule:"Valitse aikataulu, johon haluat kopioida",delete_schedule_confirm:"Haluatko varmasti poistaa aikataulun",delete_schedule_failed:"Aikataulua ei voi poistaa.",save_schedule_failed:"Aikataulua ei voi tallentaa. Katso lisätietoja Home Assistantin lokeista.",too_many_periods:"{day}:ssä on liian monta jaksoa. Wiser sallii enintään {max}:n päivässä.",select_a_schedule:"Valitse tarkasteltava aikataulu",add_schedule:"Valitse aikataulutyyppi ja anna luotavalle aikataululle nimi",add_schedule_name:"Anna nimi uudelle aikataululle",no_supported_types:"Tälle laitteelle ei ole saatavilla yhteensopivia aikataulutyyppejä.",copy_target_missing:"Uutta aikataulua ei voitu tunnistaa. Tarkista aikataululuettelo ennen kuin yrität uudelleen."},rooms:{title:"Huoneet",schedules:"Aikataulut",manage:"Hallitse aikatauluja",missing:"Tämä huone tai laite ei ole enää käytettävissä.",current:"Nykyinen aikataulu",unassigned:"Aikataulua ei ole määritetty",choose:"Valitse aikataulu",no_schedules:"Yhteensopivia aikatauluja ei ole saatavilla. Luo sellainen painamalla + työkalupalkissa.",assigning:"Määritetään…",assign:"Määritä aikataulu",saved:"Aikataulu määritetty.",view_schedule:"Näytä/muokkaa aikataulua",shared:"Tämä aikataulu on jaettu. Sen aikojen muokkaaminen vaikuttaa jokaiseen huoneeseen tai laitteeseen.",select:"Valitse huone ja valitse sen aikataulu",empty:"Wiser-huoneita ei löytynyt.",available:"Käytettävissä oleva aikataulu",none:"Ei aikataulua",removed:"Aikataulu peruutettu."},moments:{title:"Hetkiä",heating:"Huoneen lämmitys",description:"Esiasetetut toimet kotiisi. Käytä Home Assistant -automaatioita ajaaksesi niitä aikataulussa.",loading:"Ladataan hetkiä…",failed:"Momentteja ei voitu ladata. Rekisterin käyttöoikeutta voidaan rajoittaa tälle tilille.",empty:"Tälle keskittimelle ei löytynyt käytössä olevia Wiser Moments -hetkiä. Luo hetkiä Wiser-sovelluksessa.",open:"Avaa säätimet"},home:{title:"Kotiin",heating:"Lämmitys",hotwater:"Kuuma vesi",devices:"Valaistus ja laitteet",empty:"Ajastettuja Wiser-huoneita tai -laitteita ei löytynyt.",screen:"Aloitusnäyttö",no_schedules:"Ei vielä aikatauluja. Käytä + luodaksesi sellaisen.",assignments:"määrätty",assign_devices:"Määrätyt huoneet/laitteet",apply_devices:"Käytä tehtäviä",no_devices:"Yhteensopivia laitteita ei ole saatavilla.",schedules:"Aikataulut",panel_subtitle:"Wiser-keskittimeesi tallennetut aikataulut",overview_hint:"Suunnitellut aikataulumuutokset jokaiselle laitteelle, näkyvät Home Assistantin aikavyöhykkeellä.",schedule_name:"Aikataulun nimi",schedule_id:"Aikataulun tunnus",schedule_type:"Aikataulun tyyppi",next_day:"Seuraavana päivänä",next_change:"Seuraava muutos",next_setting:"Seuraava ajoitettu asetus",no_next_change:"Tulevaa ajoitettua muutosta ei ole saatavilla.",overview_details:"Yleiskatsaus Tiedot",device_details:"Aikataulun tiedot",lighting:"Valaistus",shutters:"Ikkunaluukut",onoff:"Päälle/Pois",other:"muu"},editor:{hub:"Viisaampi keskus",permissions:"Käyttöoikeudet",display_only:"Vain luku -tila",admin_only:"Vain järjestelmänvalvojat voivat hallita aikatauluja",theme_colors:"Käytä teemavärejä",temperature_colors:"Lämpötilat",frost_protection:"Jäätymissuoja",control_colors:"Säätimet",hot_water_colors:"Kuuma vesi",lighting_colors:"Valaistus",shutter_colors:"Ikkunaluukut",low_color:"Matala",high_color:"Korkea",on_color:"Päällä",off_color:"Pois päältä",closed_color:"Suljettu",open_color:"Avaa",reset_color:"Palauta oletusarvo",hide_card_borders:"Piilota korttien reunat",display_only_help:"Estä aikataulu- ja lämmitysmuutokset, mukaan lukien ylläpitäjät.",hide_card_background:"Piilota kortin tausta"},panel:{title:"Viisaimpia aikatauluja",menu:"Vaihda sivupalkki",hubs:"Viisaimpia keskityksiä",settings:"Paneelin asetukset",settings_for_hub:"{hub} - Paneeliasetukset",edit_settings:"Muokkaa aikataulukortin asetuksia",loading:"Ladataan Wiser-aikatauluja…",editor_error:"Editoria ei voi avata. Sulje tämä valintaikkuna ja yritä uudelleen.",save_error:"Asetuksia ei voi tallentaa Home Assistantiin. Yritä uudelleen.",load_error:"Wiser-aikatauluja ei voi ladata. Yritä uudelleen.",version_error:"Wiser Schedules tarvitsee vastaavan aikataulukortin. Päivitä korttiresurssi ja päivitä selain."},heating:{status:"Aikataulun tila",activity:"Toiminta",following:"Aikataulun mukaan",manual:"Manuaalinen",override:"Väliaikainen ohitus",boost:"Tehostus aktiivinen",away:"Poissa tila",comfort:"Mukavuussäätö",eco:"EcoIQ-säätö",passive:"Passiivinen tila",passive_strategy:"Passiivinen strategia",strategy_modulating:"Moduloiva",strategy_temperature_limiter:"Lämpötilan rajoitin",unavailable:"Tila ei saatavilla",unassigned:"Aikataulua ei ole määritetty",resume:"Jatka aikataulua",failed:"Lämmitystilaa ei voi vaihtaa."},tariffs:{title:"Tariffit",today:"Tänään",forecast:"Ennuste",read_only:"Vain luku",empty:"Tariffijaksoja ei ole saatavilla.",unavailable:"Tariffitietoja ei ole saatavilla.",current_price:"Nykyinen hinta",daily_average:"Päivän keskiarvo",price:"Hinta",current:"Nykyinen",no_currency:"Valuuttaa ei ole määritetty",history:"Historia",date:"Päivämäärä",recorded:"Tallennetut muutokset",hourly_averages:"Tuntikeskiarvot",mixed_history:"Tallennetut muutokset; tuntikeskiarvot vain yksityiskohtaista historiaa vanhemmille ajoille.",history_empty:"Tälle aikavälille ei ole tariffihistoriaa.",history_failed:"Tariffihistoriaa ei voitu ladata.",history_sensor_missing:"Tämän keskittimen nykyisen hinnan anturia ei voitu tunnistaa.",statistics_failed:"Vanhempia tuntikeskiarvoja ei voitu ladata. Saatavilla oleva yksityiskohtainen historia näytetään.",source:"Lähde",daily_averages:"Päivittäiset keskiarvot",daily_averages_help:"Saatavilla olevien tietojen kestolla painotetut keskiarvot. Osittaisista päivistä puuttuvat tunnit ja valitun aikavälin ulkopuoliset ajat jätetään pois.",coverage:"Kattavuus",partial:"Osittainen",unknown_unit:"Yksikköä ei tallennettu"}},lt={common:rt,wiser:nt},dt=Object.freeze({__proto__:null,common:rt,default:lt,wiser:nt}),ct={version:"Versjon",invalid_configuration:"Ugyldig konfigurasjon",no_schedules:"Ingen tidsplaner funnet",name_required:"Navn er påkrevd",loading:"Laster tidsplaner …",retry:"Prøv igjen",load_failed:"Kan ikke laste inn tidsplaner.",integration_unavailable:"Wiser-integrasjonen er ikke tilgjengelig."},ht={actions:{files:"Filer",view:"Visning",add_schedule:"Legg til tidsplan",export:"Eksporter tidsplan",export_all:"Eksporter alle tidsplaner",import:"Import tidsplan",duplicate_new:"Duplikat til ny tidsplan",add_period:"Legg til periode",delete_period:"Slett periode",saving_schedule:"Lagrer tidsplanen …",deleting_schedule:"Sletter tidsplan …"},labels:{setting:"Innstilling",assigns:"Tildeler",to:"til",level:"Nivå",special_time:"Still inn spesiell tid",selected_period:"Valgt periode",time:"Tid",fixed:"Fikset",preset:"Forhåndsinnstilt",custom_temperature:"Temperatur",lower_temperature:"Lavere temperatur",upper_temperature:"Øvre temperatur",passive_schedule:"Planlegg passiv modus"},days:{weekdays:"Hverdager",weekend:"Helg",all:"Alle"},headings:{schedule_actions:"Planlegg handlinger",schedule_type:"Tidsplantype",schedule_id:"Tidsplan ID",schedule_name:"Tidsplanens navn",schedule_assignment:"Rom-/enhetstildeling",not_assigned:"(Ikke tildelt)",rename_schedule:"Gi nytt navn til tidsplan",copy_schedule:"Kopier tidsplan",delete_schedule:"Slett tidsplan",new_copy_name:"Nytt tidsplannavn"},helpers:{enter_new_name:"Skriv inn det nye navnet for timeplanen",select_copy_schedule:"Velg tidsplanen du vil kopiere til",delete_schedule_confirm:"Er du sikker på at du vil slette timeplanen",delete_schedule_failed:"Kan ikke slette tidsplanen.",save_schedule_failed:"Kan ikke lagre tidsplanen. Sjekk Home Assistant-loggene for detaljer.",too_many_periods:"{day} har for mange perioder. Wiser tillater maksimalt {max} per dag.",select_a_schedule:"Velg en tidsplan du vil se",add_schedule:"Velg tidsplantypen og skriv inn et navn for tidsplanen som skal opprettes",add_schedule_name:"Skriv inn et navn for den nye timeplanen",no_supported_types:"Ingen kompatible tidsplantyper er tilgjengelige for denne enheten.",copy_target_missing:"Kunne ikke identifisere den nye tidsplanen. Sjekk timeplanen før du prøver igjen."},rooms:{title:"Rom",schedules:"Tidsplaner",manage:"Administrer tidsplaner",missing:"Dette rommet eller enheten er ikke lenger tilgjengelig.",current:"Gjeldende tidsplan",unassigned:"Ingen tidsplan tildelt",choose:"Velg en tidsplan",no_schedules:"Ingen kompatible tidsplaner tilgjengelig. Lag en ved å bruke + i verktøylinjen.",assigning:"Tildeler …",assign:"Tildel tidsplan",saved:"Tidsplan tildelt.",view_schedule:"Se / rediger tidsplan",shared:"Denne timeplanen er delt. Redigering av tidspunktene påvirker alle tildelte rom eller enheter.",select:"Velg et rom for å velge tidsplanen",empty:"Ingen Wiser-rom funnet.",available:"Tilgjengelig timeplan",none:"Ingen tidsplan",removed:"Tidsplan er ikke tilordnet."},moments:{title:"Øyeblikk",heating:"Romoppvarming",description:"Forhåndsinnstilte handlinger for hjemmet ditt. Bruk Home Assistant-automatiseringer for å kjøre dem etter en tidsplan.",loading:"Laster inn øyeblikk …",failed:"Øyeblikk kunne ikke lastes. Registertilgang kan være begrenset for denne kontoen.",empty:"Ingen aktiverte Wiser Moments funnet for denne huben. Lag øyeblikk i Wiser-appen.",open:"Åpne kontroller"},home:{title:"Hjem",heating:"Oppvarming",hotwater:"Varmt vann",devices:"Belysning og enheter",empty:"Fant ingen planlagte Wiser-rom eller enheter.",screen:"Startskjerm",no_schedules:"Ingen tidsplaner ennå. Bruk + for å lage en.",assignments:"tildelt",assign_devices:"Tilordnede rom/enheter",apply_devices:"Påfør oppgaver",no_devices:"Ingen kompatible enheter tilgjengelig.",schedules:"Tidsplaner",panel_subtitle:"Tidsplaner lagret på Wiser-huben din",overview_hint:"Planlagte tidsplanendringer for hver enhet, vist i Home Assistant-tidssonen.",schedule_name:"Tidsplanens navn",schedule_id:"Tidsplan ID",schedule_type:"Tidsplantype",next_day:"Neste dag",next_change:"Neste endring",next_setting:"Neste planlagte innstilling",no_next_change:"Ingen kommende tidsbestemt endring tilgjengelig.",overview_details:"Oversikt Detaljer",device_details:"Tidsplandetaljer",lighting:"Belysning",shutters:"Skodder",onoff:"På/Av",other:"Annet"},editor:{hub:"Klokere nav",permissions:"Tillatelser",display_only:"Skrivebeskyttet modus",admin_only:"Bare administratorer kan administrere tidsplaner",theme_colors:"Bruk temafarger",temperature_colors:"Temperaturer",frost_protection:"Frostbeskyttelse",control_colors:"Kontroller",hot_water_colors:"Varmt vann",lighting_colors:"Belysning",shutter_colors:"Skodder",low_color:"Lavt",high_color:"Høy",on_color:"På",off_color:"Av",closed_color:"Stengt",open_color:"Åpne",reset_color:"Tilbakestill til standard",hide_card_borders:"Skjul kortkanter",display_only_help:"Forhindre endringer i tidsplan og varme, inkludert for administratorer.",hide_card_background:"Skjul kortbakgrunnen"},panel:{title:"Klokere tidsplaner",menu:"Bytt sidefelt",hubs:"Klokere nav",settings:"Panelinnstillinger",settings_for_hub:"{hub} - Panelinnstillinger",edit_settings:"Rediger innstillinger for tidsplankort",loading:"Laster inn Wiser-planer …",editor_error:"Kan ikke åpne redigeringsprogrammet. Lukk denne dialogboksen og prøv igjen.",save_error:"Kan ikke lagre innstillingene til Home Assistant. Vennligst prøv igjen.",load_error:"Kan ikke laste inn Wiser-planer. Vennligst prøv igjen.",version_error:"Wiser Schedules trenger sin matchende planleggingskortbygging. Oppdater kortressursen og oppdater nettleseren."},heating:{status:"Tidsplanstatus",activity:"Aktivitet",following:"Følger tidsplan",manual:"Manuell",override:"Midlertidig overstyring",boost:"Boost aktiv",away:"Bortemodus",comfort:"Komfortjustering",eco:"EcoIQ justering",passive:"Passiv modus",passive_strategy:"Passiv strategi",strategy_modulating:"Modulerende",strategy_temperature_limiter:"Temperaturbegrenser",unavailable:"Status utilgjengelig",unassigned:"Ingen tidsplan tildelt",resume:"Gjenoppta tidsplanen",failed:"Kan ikke endre varmemodus."},tariffs:{title:"Tariffer",today:"I dag",forecast:"Prognose",read_only:"Skrivebeskyttet",empty:"Ingen tariffintervaller tilgjengelig.",unavailable:"Tariffdata er ikke tilgjengelig.",current_price:"Gjeldende pris",daily_average:"Dagsgjennomsnitt",price:"Pris",current:"Gjeldende",no_currency:"Valuta er ikke konfigurert",history:"Historikk",date:"Dato",recorded:"Registrerte endringer",hourly_averages:"Timegjennomsnitt",mixed_history:"Registrerte endringer; timegjennomsnitt bare før den detaljerte historikken.",history_empty:"Ingen tariffhistorikk er tilgjengelig for denne perioden.",history_failed:"Kunne ikke laste tariffhistorikken.",history_sensor_missing:"Sensoren for gjeldende pris kunne ikke identifiseres for denne huben.",statistics_failed:"Eldre timegjennomsnitt kunne ikke lastes. Tilgjengelig detaljert historikk vises.",source:"Kilde",daily_averages:"Daglige gjennomsnitt",daily_averages_help:"Varighetsvektede gjennomsnitt av tilgjengelige data. Delvise dager utelater manglende timer og tid utenfor det valgte intervallet.",coverage:"Dekning",partial:"Delvis",unknown_unit:"Enhet ikke registrert"}},ut={common:ct,wiser:ht},pt=Object.freeze({__proto__:null,common:ct,default:ut,wiser:ht}),mt={version:"Versie",invalid_configuration:"Ongeldige configuratie",no_schedules:"Geen schema's gevonden",name_required:"Naam is vereist",loading:"Schema's laden…",retry:"Probeer het opnieuw",load_failed:"Kan schema's niet laden.",integration_unavailable:"De Wiser-integratie is niet beschikbaar."},gt={actions:{files:"Bestanden",view:"Bekijk",add_schedule:"Schema toevoegen",export:"Schema exporteren",export_all:"Exporteer alle schema's",import:"Schema importeren",duplicate_new:"Dupliceren naar nieuw schema",add_period:"Periode toevoegen",delete_period:"Periode verwijderen",saving_schedule:"Schema opslaan…",deleting_schedule:"Schema verwijderen…"},labels:{setting:"Instelling",assigns:"Toewijst",to:"aan",level:"Niveau",special_time:"Stel een speciale tijd in",selected_period:"Geselecteerde periode",time:"Tijd",fixed:"Vast",preset:"Voorinstelling",custom_temperature:"Temperatuur",lower_temperature:"Lagere temperatuur",upper_temperature:"Hogere temperatuur",passive_schedule:"Plan de passieve modus"},days:{weekdays:"Weekdagen",weekend:"Weekend",all:"Allemaal"},headings:{schedule_actions:"Plan acties",schedule_type:"Schematype",schedule_id:"Schema-ID",schedule_name:"Schemanaam",schedule_assignment:"Toewijzing van kamer/apparaat",not_assigned:"(Niet toegewezen)",rename_schedule:"Hernoem schema",copy_schedule:"Kopieer schema",delete_schedule:"Schema verwijderen",new_copy_name:"Nieuwe schemanaam"},helpers:{enter_new_name:"Voer de nieuwe naam voor het schema in",select_copy_schedule:"Selecteer het schema waarnaar u wilt kopiëren",delete_schedule_confirm:"Weet u zeker dat u het schema wilt verwijderen?",delete_schedule_failed:"Kan het schema niet verwijderen.",save_schedule_failed:"Kan het schema niet opslaan. Controleer de Home Assistant-logboeken voor meer informatie.",too_many_periods:"{day} heeft te veel punten. Wiser staat maximaal {max} per dag toe.",select_a_schedule:"Selecteer een schema om te bekijken",add_schedule:"Selecteer het schematype en voer een naam in voor het schema dat u wilt maken",add_schedule_name:"Voer een naam in voor het nieuwe schema",no_supported_types:"Er zijn geen compatibele schematypen beschikbaar voor dit apparaat.",copy_target_missing:"Kon het nieuwe schema niet identificeren. Controleer de schemalijst voordat u het opnieuw probeert."},rooms:{title:"Kamers",schedules:"Schema's",manage:"Beheer planningen",missing:"Deze kamer of dit apparaat is niet langer beschikbaar.",current:"Huidig schema",unassigned:"Geen schema toegewezen",choose:"Kies een schema",no_schedules:"Geen compatibele schema's beschikbaar. Maak er een met + in de werkbalk.",assigning:"Toewijzen…",assign:"Schema toewijzen",saved:"Schema toegewezen.",view_schedule:"Schema bekijken/bewerken",shared:"Dit schema wordt gedeeld. Het bewerken van de tijden heeft invloed op elke toegewezen kamer of apparaat.",select:"Selecteer een kamer om het schema ervan te kiezen",empty:"Geen Wiser-kamers gevonden.",available:"Beschikbaar schema",none:"Geen schema",removed:"Schema niet toegewezen."},moments:{title:"Momenten",heating:"Verwarming van de kamer",description:"Vooraf ingestelde acties voor uw huis. Gebruik Home Assistant-automatiseringen om ze volgens een schema uit te voeren.",loading:"Momenten laden...",failed:"Momenten konden niet worden geladen. De toegang tot het register kan voor dit account beperkt zijn.",empty:"Er zijn geen ingeschakelde Wiser Moments gevonden voor deze hub. Creëer momenten in de Wiser-app.",open:"Controles openen"},home:{title:"Thuis",heating:"Verwarming",hotwater:"Heet water",devices:"Verlichting & apparaten",empty:"Geen geplande Wiser-ruimtes of apparaten gevonden.",screen:"Startscherm",no_schedules:"Nog geen schema's. Gebruik + om er een te maken.",assignments:"toegewezen",assign_devices:"Toegewezen kamers/apparaten",apply_devices:"Opdrachten toepassen",no_devices:"Geen compatibele apparaten beschikbaar.",schedules:"Schema's",panel_subtitle:"Schema's opgeslagen op je Wiser-hub",overview_hint:"Geplande schemawijzigingen voor elk apparaat, weergegeven in de Home Assistant-tijdzone.",schedule_name:"Naam van schema",schedule_id:"Schema-ID",schedule_type:"Schematype",next_day:"Volgende dag",next_change:"Volgende wijziging",next_setting:"Volgende geplande instelling",no_next_change:"Er is geen komende tijdwijziging beschikbaar.",overview_details:"Overzichtsdetails",device_details:"Schemadetails",lighting:"Verlichting",shutters:"Luiken",onoff:"Aan/uit",other:"Anders"},editor:{hub:"Wijzer hub",permissions:"Machtigingen",display_only:"Alleen-lezen-modus",admin_only:"Alleen beheerders kunnen planningen beheren",theme_colors:"Gebruik themakleuren",temperature_colors:"Temperaturen",frost_protection:"Vorstbeveiliging",control_colors:"Controles",hot_water_colors:"Heet water",lighting_colors:"Verlichting",shutter_colors:"Luiken",low_color:"Laag",high_color:"Hoog",on_color:"Aan",off_color:"Uit",closed_color:"Gesloten",open_color:"Openen",reset_color:"Resetten naar standaard",hide_card_borders:"Kaartranden verbergen",display_only_help:"Voorkom schema- en verwarmingswijzigingen, ook voor beheerders.",hide_card_background:"Kaartachtergrond verbergen"},panel:{title:"Wijzer schema's",menu:"Zijbalk schakelen",hubs:"Wijzer hubs",settings:"Paneelinstellingen",settings_for_hub:"{hub} - Paneelinstellingen",edit_settings:"Schemakaartinstellingen bewerken",loading:"Wiser-schema's laden...",editor_error:"Kan de editor niet openen. Sluit dit dialoogvenster en probeer het opnieuw.",save_error:"Kan instellingen niet opslaan in Home Assistant. Probeer het opnieuw.",load_error:"Kan Wiser-schema's niet laden. Probeer het opnieuw.",version_error:"Wiser Schedules heeft een bijpassende planningskaart nodig. Update de kaartbron en vernieuw de browser."},heating:{status:"Schemastatus",activity:"Activiteit",following:"Volgend schema",manual:"Handmatig",override:"Tijdelijke overschrijving",boost:"Boost actief",away:"Afwezig-modus",comfort:"Comfortaanpassing",eco:"EcoIQ-aanpassing",passive:"Passieve modus",passive_strategy:"Passieve strategie",strategy_modulating:"Modulerend",strategy_temperature_limiter:"Temperatuurbegrenzer",unavailable:"Status niet beschikbaar",unassigned:"Geen schema toegewezen",resume:"Hervat schema",failed:"Kan de verwarmingsmodus niet wijzigen."},tariffs:{title:"Tarieven",today:"Vandaag",forecast:"Verwachting",read_only:"Alleen-lezen",empty:"Geen tariefintervallen beschikbaar.",unavailable:"Tariefgegevens niet beschikbaar.",current_price:"Huidige prijs",daily_average:"Daggemiddelde",price:"Prijs",current:"Huidig",no_currency:"Valuta niet ingesteld",history:"Geschiedenis",date:"Datum",recorded:"Vastgelegde wijzigingen",hourly_averages:"Uurgemiddelden",mixed_history:"Vastgelegde wijzigingen; uurgemiddelden alleen vóór de gedetailleerde geschiedenis.",history_empty:"Geen tariefgeschiedenis beschikbaar voor deze periode.",history_failed:"De tariefgeschiedenis kon niet worden geladen.",history_sensor_missing:"De sensor voor de huidige prijs kon voor deze hub niet worden gevonden.",statistics_failed:"Oudere uurgemiddelden konden niet worden geladen. De beschikbare gedetailleerde geschiedenis wordt getoond.",source:"Bron",daily_averages:"Dagelijkse gemiddelden",daily_averages_help:"Naar tijdsduur gewogen gemiddelden van beschikbare gegevens. Gedeeltelijke dagen sluiten ontbrekende uren en tijden buiten de geselecteerde periode uit.",coverage:"Dekking",partial:"Gedeeltelijk",unknown_unit:"Eenheid niet vastgelegd"}},vt={common:mt,wiser:gt},_t={version:"Versão",invalid_configuration:"Configuração inválida",no_schedules:"Nenhuma programação encontrada",name_required:"O nome é obrigatório",loading:"Carregando programações…",retry:"Tente novamente",load_failed:"Não foi possível carregar os agendamentos.",integration_unavailable:"A integração Wiser não está disponível."},yt={actions:{files:"Arquivos",view:"Ver",add_schedule:"Adicionar agendamento",export:"Cronograma de exportação",export_all:"Exportar todas as programações",import:"Cronograma de importação",duplicate_new:"Duplicar para nova programação",add_period:"Adicionar período",delete_period:"Excluir período",saving_schedule:"Salvando programação…",deleting_schedule:"Excluindo programação…"},labels:{setting:"Configuração",assigns:"Atribuir",to:"para",level:"Nível",special_time:"Defina um horário especial",selected_period:"Período selecionado",time:"Hora",fixed:"Corrigido",preset:"Predefinido",custom_temperature:"Temperatura",lower_temperature:"Temperatura mais baixa",upper_temperature:"Temperatura superior",passive_schedule:"Agendar modo passivo"},days:{weekdays:"Dias da semana",weekend:"Fim de semana",all:"Todos"},headings:{schedule_actions:"Agendar ações",schedule_type:"Tipo de agendamento",schedule_id:"ID da programação",schedule_name:"Nome do agendamento",schedule_assignment:"Atribuição de sala/dispositivo",not_assigned:"(Não atribuído)",rename_schedule:"Renomear agendamento",copy_schedule:"Copiar agendamento",delete_schedule:"Excluir agendamento",new_copy_name:"Novo nome do agendamento"},helpers:{enter_new_name:"Digite o novo nome para a programação",select_copy_schedule:"Selecione a programação para copiar",delete_schedule_confirm:"Tem certeza de que deseja excluir a programação",delete_schedule_failed:"Não foi possível excluir a programação.",save_schedule_failed:"Não foi possível salvar a programação. Verifique os registros do Home Assistant para obter detalhes.",too_many_periods:"{day} tem muitos períodos. O Wiser permite um máximo de {max} por dia.",select_a_schedule:"Selecione uma programação para visualizar",add_schedule:"Selecione o tipo de agendamento e insira um nome para o agendamento a ser criado",add_schedule_name:"Insira um nome para a nova programação",no_supported_types:"Nenhum tipo de programação compatível está disponível para este dispositivo.",copy_target_missing:"Não foi possível identificar o novo agendamento. Verifique a lista de horários antes de tentar novamente."},rooms:{title:"Quartos",schedules:"Horários",manage:"Gerenciar agendas",missing:"Esta sala ou dispositivo não está mais disponível.",current:"Cronograma atual",unassigned:"Nenhuma programação atribuída",choose:"Escolha um horário",no_schedules:"Não há horários compatíveis disponíveis. Crie um usando + na barra de ferramentas.",assigning:"Atribuindo…",assign:"Atribuir cronograma",saved:"Cronograma atribuído.",view_schedule:"Ver/editar programação",shared:"Esta programação é compartilhada. A edição de seus tempos afeta todas as salas ou dispositivos atribuídos.",select:"Selecione uma sala para escolher sua programação",empty:"Nenhum quarto Wiser encontrado.",available:"Horário disponível",none:"Sem programação",removed:"Agenda não atribuída."},moments:{title:"Momentos",heating:"Aquecimento ambiente",description:"Ações predefinidas para sua casa. Use as automações do Home Assistant para executá-las de acordo com uma programação.",loading:"Carregando momentos…",failed:"Não foi possível carregar os momentos. O acesso ao registro pode ser restrito para esta conta.",empty:"Nenhum Wiser Moments ativado foi encontrado para este hub. Crie momentos no aplicativo Wiser.",open:"Abrir controles"},home:{title:"Página inicial",heating:"Aquecimento",hotwater:"Água quente",devices:"Iluminação e dispositivos",empty:"Nenhuma sala ou dispositivo Wiser agendado foi encontrado.",screen:"Tela inicial",no_schedules:"Ainda não há horários. Use + para criar um.",assignments:"atribuído",assign_devices:"Salas/dispositivos atribuídos",apply_devices:"Aplicar tarefas",no_devices:"Nenhum dispositivo compatível disponível.",schedules:"Horários",panel_subtitle:"Programações guardadas no seu hub Wiser",overview_hint:"Mudanças de programação planejadas para cada dispositivo, mostradas no fuso horário do Home Assistant.",schedule_name:"Nome do agendamento",schedule_id:"ID do agendamento",schedule_type:"Tipo de agendamento",next_day:"Dia seguinte",next_change:"Próxima mudança",next_setting:"Próxima configuração agendada",no_next_change:"Nenhuma mudança programada futura disponível.",overview_details:"Detalhes da visão geral",device_details:"Detalhes da programação",lighting:"Iluminação",shutters:"Persianas",onoff:"Ligado/Desligado",other:"Outro"},editor:{hub:"Centro mais sábio",permissions:"Permissões",display_only:"Modo somente leitura",admin_only:"Somente administradores podem gerenciar agendas",theme_colors:"Use cores de tema",temperature_colors:"Temperaturas",frost_protection:"Proteção contra congelamento",control_colors:"Controles",hot_water_colors:"Água quente",lighting_colors:"Iluminação",shutter_colors:"Persianas",low_color:"Baixo",high_color:"Alto",on_color:"Ligado",off_color:"Desligado",closed_color:"Fechado",open_color:"Abrir",reset_color:"Redefinir para o padrão",hide_card_borders:"Ocultar bordas do cartão",display_only_help:"Evite alterações de programação e aquecimento, inclusive para administradores.",hide_card_background:"Ocultar fundo do cartão"},panel:{title:"Horários mais sábios",menu:"Alternar barra lateral",hubs:"Centros mais sábios",settings:"Configurações do painel",settings_for_hub:"{hub} - Configurações do painel",edit_settings:"Editar configurações do cartão de agendamento",loading:"Carregando programações do Wiser…",editor_error:"Não é possível abrir o editor. Feche esta caixa de diálogo e tente novamente.",save_error:"Não foi possível salvar as configurações no Home Assistant. Por favor, tente novamente.",load_error:"Não foi possível carregar as programações do Wiser. Por favor, tente novamente.",version_error:"O Wiser Schedules precisa da construção de um cartão de agendamento correspondente. Atualize o recurso do cartão e atualize o navegador."},heating:{status:"Status do agendamento",activity:"Atividade",following:"Seguindo cronograma",manual:"Manuais",override:"Substituição temporária",boost:"Impulso ativo",away:"Modo ausente",comfort:"Ajuste de conforto",eco:"Ajuste EcoIQ",passive:"Modo passivo",passive_strategy:"Estratégia passiva",strategy_modulating:"Modulação",strategy_temperature_limiter:"Limitador de temperatura",unavailable:"Status indisponível",unassigned:"Nenhuma programação atribuída",resume:"Retomar agendamento",failed:"Não é possível alterar o modo de aquecimento."},tariffs:{title:"Tarifas",today:"Hoje",forecast:"Previsão",read_only:"Só de leitura",empty:"Não existem intervalos de tarifas disponíveis.",unavailable:"Dados de tarifas indisponíveis.",current_price:"Preço atual",daily_average:"Média diária",price:"Preço",current:"Atual",no_currency:"Moeda não configurada",history:"Histórico",date:"Data",recorded:"Alterações registadas",hourly_averages:"Médias horárias",mixed_history:"Alterações registadas; médias horárias apenas antes do histórico detalhado.",history_empty:"Não existe histórico de tarifas disponível para este período.",history_failed:"Não foi possível carregar o histórico de tarifas.",history_sensor_missing:"Não foi possível identificar o sensor do preço atual deste hub.",statistics_failed:"Não foi possível carregar as médias horárias anteriores. É apresentado o histórico detalhado disponível.",source:"Origem",daily_averages:"Médias diárias",daily_averages_help:"Médias ponderadas pela duração dos dados disponíveis. Os dias parciais excluem as horas sem dados e os períodos fora do intervalo selecionado.",coverage:"Cobertura",partial:"Parcial",unknown_unit:"Unidade não registada"}},ft={common:_t,wiser:yt},bt={version:"Version",invalid_configuration:"Ogiltig konfiguration",no_schedules:"Inga scheman hittades",name_required:"Namn krävs",loading:"Laddar scheman...",retry:"Försök igen",load_failed:"Det gick inte att ladda scheman.",integration_unavailable:"Wiser-integrationen är inte tillgänglig."},wt={actions:{files:"Filer",view:"Visa",add_schedule:"Lägg till schema",export:"Exportschema",export_all:"Exportera alla scheman",import:"Importschema",duplicate_new:"Duplicera till nytt schema",add_period:"Lägg till period",delete_period:"Ta bort period",saving_schedule:"Sparar schema...",deleting_schedule:"Tar bort schema..."},labels:{setting:"Inställning",assigns:"Tilldelar",to:"till",level:"Nivå",special_time:"Ställ in speciell tid",selected_period:"Vald period",time:"Tid",fixed:"Fixat",preset:"Förinställd",custom_temperature:"Temperatur",lower_temperature:"Lägre temperatur",upper_temperature:"Övre temperatur",passive_schedule:"Schemalägg passivt läge"},days:{weekdays:"Vardagar",weekend:"Helgen",all:"Alla"},headings:{schedule_actions:"Schemalägg åtgärder",schedule_type:"Schematyp",schedule_id:"Schema-ID",schedule_name:"Schemanamn",schedule_assignment:"Tilldelning av rum/enhet",not_assigned:"(Inte tilldelat)",rename_schedule:"Byt namn på schema",copy_schedule:"Kopiera schema",delete_schedule:"Ta bort schema",new_copy_name:"Nytt schemanamn"},helpers:{enter_new_name:"Ange det nya namnet för schemat",select_copy_schedule:"Välj schemat att kopiera till",delete_schedule_confirm:"Är du säker på att du vill ta bort schemat",delete_schedule_failed:"Det gick inte att ta bort schemat.",save_schedule_failed:"Det gick inte att spara schemat. Kontrollera Home Assistant-loggarna för detaljer.",too_many_periods:"{day} har för många mens. Wiser tillåter maximalt {max} per dag.",select_a_schedule:"Välj ett schema att visa",add_schedule:"Välj schematyp och ange ett namn för schemat som ska skapas",add_schedule_name:"Ange ett namn för det nya schemat",no_supported_types:"Inga kompatibla schematyper är tillgängliga för den här enheten.",copy_target_missing:"Det gick inte att identifiera det nya schemat. Kontrollera schemalistan innan du försöker igen."},rooms:{title:"Rum",schedules:"Scheman",manage:"Hantera scheman",missing:"Det här rummet eller enheten är inte längre tillgänglig.",current:"Aktuellt schema",unassigned:"Inget schema tilldelat",choose:"Välj ett schema",no_schedules:"Inga kompatibla scheman tillgängliga. Skapa en med + i verktygsfältet.",assigning:"Tilldelar...",assign:"Tilldela schema",saved:"Schema tilldelat.",view_schedule:"Visa/redigera schema",shared:"Detta schema är delat. Att redigera dess tider påverkar alla tilldelade rum eller enheter.",select:"Välj ett rum för att välja dess schema",empty:"Inga Wiser-rum hittades.",available:"Tillgängligt schema",none:"Inget schema",removed:"Schema otilldelat."},moments:{title:"Ögonblick",heating:"Rumsuppvärmning",description:"Förinställda åtgärder för ditt hem. Använd Home Assistant-automatiseringar för att köra dem enligt ett schema.",loading:"Laddar ögonblick...",failed:"Moments kunde inte laddas. Registeråtkomst kan vara begränsad för detta konto.",empty:"Inga aktiverade Wiser Moments hittades för denna hubb. Skapa ögonblick i Wiser-appen.",open:"Öppna kontroller"},home:{title:"Hem",heating:"Uppvärmning",hotwater:"Varmvatten",devices:"Belysning och enheter",empty:"Inga schemalagda Wiser-rum eller enheter hittades.",screen:"Hemskärmen",no_schedules:"Inga scheman än. Använd + för att skapa en.",assignments:"tilldelas",assign_devices:"Tilldelade rum/enheter",apply_devices:"Tillämpa uppdrag",no_devices:"Inga kompatibla enheter tillgängliga.",schedules:"Scheman",panel_subtitle:"Scheman sparade på din Wiser-hubb",overview_hint:"Planerade schemaändringar för varje enhet, som visas i Home Assistants tidszon.",schedule_name:"Schemanamn",schedule_id:"Schema-ID",schedule_type:"Schematyp",next_day:"Nästa dag",next_change:"Nästa förändring",next_setting:"Nästa schemalagda inställning",no_next_change:"Ingen kommande tidsinställd ändring tillgänglig.",overview_details:"Översikt Detaljer",device_details:"Schemadetaljer",lighting:"Belysning",shutters:"Fönsterluckor",onoff:"På/Av",other:"Annat"},editor:{hub:"Klokare nav",permissions:"Behörigheter",display_only:"Skrivskyddat läge",admin_only:"Endast administratörer kan hantera scheman",theme_colors:"Använd temafärger",temperature_colors:"Temperaturer",frost_protection:"Frostskydd",control_colors:"Kontroller",hot_water_colors:"Varmvatten",lighting_colors:"Belysning",shutter_colors:"Fönsterluckor",low_color:"Låg",high_color:"Hög",on_color:"På",off_color:"Av",closed_color:"Stängt",open_color:"Öppna",reset_color:"Återställ till standard",hide_card_borders:"Dölj kortkanter",display_only_help:"Förhindra schema- och värmeförändringar, inklusive för administratörer.",hide_card_background:"Dölj kortbakgrund"},panel:{title:"Klokare scheman",menu:"Växla sidofältet",hubs:"Klokare nav",settings:"Panelinställningar",settings_for_hub:"{hub} - Panelinställningar",edit_settings:"Redigera inställningar för schemakort",loading:"Laddar Wiser-scheman...",editor_error:"Det går inte att öppna redigeraren. Stäng den här dialogrutan och försök igen.",save_error:"Det gick inte att spara inställningar i Home Assistant. Försök igen.",load_error:"Det gick inte att ladda Wiser-scheman. Försök igen.",version_error:"Wiser Schedules behöver sitt matchande schemakortbygge. Uppdatera kortresursen och uppdatera webbläsaren."},heating:{status:"Schemastatus",activity:"Aktivitet",following:"Följer schema",manual:"Manuell",override:"Tillfälligt åsidosättande",boost:"Boost aktiv",away:"Borta läge",comfort:"Komfortjustering",eco:"EcoIQ-justering",passive:"Passivt läge",passive_strategy:"Passiv strategi",strategy_modulating:"Modulerande",strategy_temperature_limiter:"Temperaturbegränsare",unavailable:"Status inte tillgänglig",unassigned:"Inget schema tilldelat",resume:"Återuppta schema",failed:"Det går inte att ändra värmeläge."},tariffs:{title:"Tariffer",today:"Idag",forecast:"Prognos",read_only:"Skrivskyddad",empty:"Inga tariffintervall tillgängliga.",unavailable:"Tariffdata är inte tillgängliga.",current_price:"Aktuellt pris",daily_average:"Dagsmedelvärde",price:"Pris",current:"Aktuell",no_currency:"Valuta är inte konfigurerad",history:"Historik",date:"Datum",recorded:"Registrerade ändringar",hourly_averages:"Timmedelvärden",mixed_history:"Registrerade ändringar; timmedelvärden endast före den detaljerade historiken.",history_empty:"Ingen tariffhistorik är tillgänglig för denna period.",history_failed:"Kunde inte läsa in tariffhistoriken.",history_sensor_missing:"Sensorn för aktuellt pris kunde inte identifieras för denna hubb.",statistics_failed:"Äldre timmedelvärden kunde inte läsas in. Tillgänglig detaljerad historik visas.",source:"Källa",daily_averages:"Dagliga medelvärden",daily_averages_help:"Tidsvägda medelvärden av tillgängliga data. Delvisa dagar utesluter saknade timmar och tider utanför det valda intervallet.",coverage:"Täckning",partial:"Delvis",unknown_unit:"Enhet inte registrerad"}},xt={common:bt,wiser:wt};const kt={da:tt,de:Fe,en:Ie,"en-gb":Je,es:ot,fi:dt,fr:Re,hu:Ke,nb:pt,no:pt,nl:Object.freeze({__proto__:null,common:mt,default:vt,wiser:gt}),pt:Object.freeze({__proto__:null,common:_t,default:ft,wiser:yt}),sv:Object.freeze({__proto__:null,common:bt,default:xt,wiser:wt})},St={"wiser.labels.state":"ui.dialogs.more_info_control.state","wiser.labels.sunrise":"ui.panel.config.automation.editor.triggers.type.sun.sunrise","wiser.labels.sunset":"ui.panel.config.automation.editor.triggers.type.sun.sunset","wiser.labels.on":"component.switch.entity_component._.state.on","wiser.labels.off":"component.switch.entity_component._.state.off","wiser.labels.open":"component.cover.entity_component._.state.open","wiser.labels.closed":"component.cover.entity_component._.state.closed","wiser.labels.name":"ui.common.name","wiser.labels.start":"ui.dialogs.helper_settings.schedule.start","wiser.labels.end":"ui.dialogs.helper_settings.schedule.end","wiser.labels.temperature":"ui.dialogs.more_info_control.climate.temperature","wiser.editor.appearance":"ui.panel.profile.user_preferences_header","wiser.moments.unavailable":"state.default.unavailable","wiser.heating.off":"component.climate.entity_component._.state.off","wiser.heating.heating":"component.climate.entity_component._.state_attributes.hvac_action.state.heating","wiser.heating.idle":"component.climate.entity_component._.state_attributes.hvac_action.state.idle","wiser.days.monday":"ui.weekdays.monday","wiser.days.short.monday":"ui.components.calendar.event.repeat.weekly.weekday.mo","wiser.days.tuesday":"ui.weekdays.tuesday","wiser.days.short.tuesday":"ui.components.calendar.event.repeat.weekly.weekday.tu","wiser.days.wednesday":"ui.weekdays.wednesday","wiser.days.short.wednesday":"ui.components.calendar.event.repeat.weekly.weekday.we","wiser.days.thursday":"ui.weekdays.thursday","wiser.days.short.thursday":"ui.components.calendar.event.repeat.weekly.weekday.th","wiser.days.friday":"ui.weekdays.friday","wiser.days.short.friday":"ui.components.calendar.event.repeat.weekly.weekday.fr","wiser.days.saturday":"ui.weekdays.saturday","wiser.days.short.saturday":"ui.components.calendar.event.repeat.weekly.weekday.sa","wiser.days.sunday":"ui.weekdays.sunday","wiser.days.short.sunday":"ui.components.calendar.event.repeat.weekly.weekday.su","wiser.heating.auto":"ui.common.auto","wiser.heating.unknown":"state.default.unknown","wiser.heating.mode":"ui.card.climate.mode","wiser.heating.strategy_modulating":"component.wiser.entity.select.passive_mode_strategy.state.modulating","wiser.heating.strategy_temperature_limiter":"component.wiser.entity.select.passive_mode_strategy.state.temperature_limiter","wiser.home.overview":"panel.states","wiser.home.show":"ui.common.show","wiser.home.hide":"ui.common.hide","wiser.actions.rename":"ui.common.rename","wiser.actions.copy":"ui.common.copy","wiser.actions.add":"ui.common.add","wiser.actions.undo":"ui.common.undo","wiser.actions.redo":"ui.common.redo","wiser.panel.cancel":"ui.common.cancel","wiser.panel.save":"ui.common.save","wiser.panel.retry":"ui.common.retry","wiser.rooms.back":"ui.common.back","wiser.rooms.edit":"ui.common.edit","wiser.rooms.delete":"ui.common.delete","wiser.rooms.cancel_edit":"ui.common.cancel","wiser.rooms.save_edit":"ui.common.save"};function $t(e,t){const i=t.split(".").reduce((e,t)=>e&&"object"==typeof e?e[t]:void 0,kt[e]);return"string"==typeof i?i:void 0}function zt(e,t="",i="",s){const a=(s||localStorage.getItem("selectedLanguage")||"en").replace(/['"]+/g,"").toLowerCase().replace(/_/g,"-"),o=$t(a,e)||$t(a.split("-")[0],e)||$t("en",e)||e;return t&&i?o.replace(t,i):o}function Ct(e,t,i="",s=""){var a;const o=St[t];if(o){const t=(null==e?void 0:e.localize(o))||"";return i&&s?t.replace(i,s):t}return zt(t,i,s,(null===(a=null==e?void 0:e.locale)||void 0===a?void 0:a.language)||(null==e?void 0:e.language))}const At=n`
  .tool {
    color: var(--secondary-text-color);
  }
  .tool[aria-pressed='true'],
  .tool:not(:disabled):hover {
    color: var(--primary-color);
  }
  .tool:disabled {
    color: var(--disabled-text-color);
    opacity: 1;
  }
`;let Tt=class extends ce{constructor(){super(...arguments),this.editable=!1,this.assigned=!1,this.busy=!1,this.error=""}text(e){return Ct(this.hass,"wiser.heating."+e)}get entity(){var e;return this.entityId?null===(e=this.hass)||void 0===e?void 0:e.states[this.entityId]:void 0}get available(){return this.entity&&!["unknown","unavailable"].includes(this.entity.state)}get canResume(){var e,t,i;const s=null===(e=this.entity)||void 0===e?void 0:e.attributes;return this.assigned&&"auto"===(null===(t=this.entity)||void 0===t?void 0:t.state)&&((null==s?void 0:s.is_boosted)||(null==s?void 0:s.is_override))&&(null===(i=null==s?void 0:s.preset_modes)||void 0===i?void 0:i.includes("Cancel Overrides"))}async change(e){var t,i,s;if(!this.hass||!this.entityId||!this.editable||this.busy||!this.available)return;if(!["auto","heat","off"].includes(e)||!(null===(t=this.entity.attributes.hvac_modes)||void 0===t?void 0:t.includes(e))||"auto"===e&&!this.assigned)return;const a=this.entityId;this.busy=!0,this.error="";try{this.entity.state!==e&&await this.hass.callService("climate","set_hvac_mode",{entity_id:a,hvac_mode:e}),"auto"===e&&(null===(s=null===(i=this.entity)||void 0===i?void 0:i.attributes.preset_modes)||void 0===s?void 0:s.includes("Cancel Overrides"))&&(this.entity.attributes.is_override||this.entity.attributes.is_boosted)&&await this.hass.callService("climate","set_preset_mode",{entity_id:a,preset_mode:"Cancel Overrides"})}catch(e){this.error=e.message||this.text("failed")}finally{this.busy=!1}}render(){var e;const t=this.entity;if(!this.hass)return B``;const i=null==t?void 0:t.attributes,s=this.passiveStrategyEntityId?null===(e=this.hass.states[this.passiveStrategyEntityId])||void 0===e?void 0:e.state:void 0,a=null==i?void 0:i.target_temperature_origin,o=this.available?this.assigned?"off"===t.state?"off":"heat"===t.state?"manual":(null==i?void 0:i.is_passive)?"passive":(null==i?void 0:i.is_boosted)?"boost":(null==i?void 0:i.is_override)?"override":{FromSchedule:"following",FromAwayMode:"away",FromComfortMode:"comfort",FromEcoIQ:"eco",FromManualOverrideDuringAway:"away",FromBoostDuringAway:"away"}[a]||"unknown":"unassigned":"unavailable",r=((null==t?void 0:t.attributes.hvac_modes)||[]).filter(e=>["auto","heat","off"].includes(e)&&("auto"!==e||this.assigned)),n=!0===(null==i?void 0:i.is_heating)||"heating"===(null==i?void 0:i.hvac_action)?this.text("heating"):!1===(null==i?void 0:i.is_heating)||"idle"===(null==i?void 0:i.hvac_action)?this.text("idle"):this.text("unknown");return B`<div class="details">
        <div class="detail" role="status">
          <span>${this.text("status")}:</span>
          <span>${this.text(o)}</span>
        </div>
        ${"passive"===o&&["modulating","temperature_limiter"].includes(s||"")?B`<div class="detail">
                <span>${this.text("passive_strategy")}:</span>
                <span>${this.text(`strategy_${s}`)}</span>
              </div>`:""}
        ${this.available?B`<div class="detail">
                <span>${this.text("activity")}:</span>
                <span>${n}</span>
              </div>`:""}
      </div>
      ${this.editable&&t?B`<ha-selector
                .hass=${this.hass}
                .label=${this.text("mode")}
                .selector=${{select:{mode:"dropdown",options:r.map(e=>({value:e,label:this.text("heat"===e?"manual":e)}))}}}
                .value=${t.state}
                .required=${!0}
                .disabled=${!this.available||this.busy}
                @value-changed=${e=>{e.stopPropagation(),this.change(e.detail.value)}}
              ></ha-selector>
              ${this.canResume?B`<ha-button .disabled=${this.busy} @click=${()=>this.change("auto")}>${this.text("resume")}</ha-button>`:""}`:""}
      ${this.error?B`<p role="alert">${this.error}</p>`:""}`}};Tt.styles=n`
    :host {
      display: block;
      border-top: 1px solid var(--divider-color);
      margin-top: 12px;
      padding-top: 12px;
    }
    .details {
      display: grid;
      gap: 8px;
    }
    .detail {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 16px;
      font-size: inherit;
      line-height: 1.5;
    }
    .detail > :first-child {
      color: var(--secondary-text-color);
    }
    .detail > :last-child {
      color: var(--primary-text-color);
      text-align: right;
    }
    p {
      margin: 8px 0;
      color: var(--secondary-text-color);
    }
    ha-selector {
      display: block;
      margin-top: 12px;
      max-width: 300px;
    }
  `,e([me({attribute:!1})],Tt.prototype,"hass",void 0),e([me()],Tt.prototype,"entityId",void 0),e([me()],Tt.prototype,"passiveStrategyEntityId",void 0),e([me({type:Boolean})],Tt.prototype,"editable",void 0),e([me({type:Boolean})],Tt.prototype,"assigned",void 0),e([ge()],Tt.prototype,"busy",void 0),e([ge()],Tt.prototype,"error",void 0),Tt=e([t("wiser-heating-status")],Tt);const Et=(e,t)=>e.callWS({type:"wiser/tariffs",hub:t}),Dt=e=>e.callWS({type:"wiser/hubs"}),Pt=(e,t)=>e.callWS({type:"wiser/suntimes",hub:t}),jt=(e,t,i="")=>e.callWS({type:"wiser/schedules",hub:t,schedule_type:i}),Mt=(e,t,i,s)=>e.callWS({type:"wiser/schedule/id",hub:t,schedule_type:i,schedule_id:s}),Nt=(e,t)=>e.callWS({type:"wiser/rooms",hub:t}),It=(e,t,i)=>e.callWS({type:"wiser/devices",device_type:i,hub:t}),Ht=(e,t,i,s,a,o=!1)=>e.callWS({type:"wiser/schedule/assign",hub:t,schedule_type:i,schedule_id:s,entity_id:a,remove:o}),Ot=(e,t,i,s)=>e.callWS({type:"wiser/schedule/create",hub:t,schedule_type:i,name:s}),Lt=(e,t,i,s,a)=>e.callWS({type:"wiser/schedule/copy",hub:t,schedule_type:i,schedule_id:s,to_schedule_id:a}),Rt=(e,t,i,s,a)=>e.callWS({type:"wiser/schedule/rename",hub:t,schedule_type:i,schedule_id:s,schedule_name:a});function Vt(e,t,i){ye(e,"show-dialog",{dialogTag:"wiser-dialog-error",dialogImport:()=>Promise.resolve().then(function(){return ms}),dialogParams:{title:t,error:i}})}async function Ut(e,t){const[i,s,a]=await Promise.all([e.callWS({type:"config/entity_registry/list"}),e.callWS({type:"config/device_registry/list"}),t?Promise.resolve([t]):Dt(e)]),o=new Set(s.filter(e=>e.identifiers.some(([e,i])=>"wiser"===e&&i===(t||a[0]))).map(e=>e.id)),r=new Set(s.filter(e=>e.via_device_id&&o.has(e.via_device_id)).map(e=>e.id)),n=i.filter(e=>"wiser"===e.platform&&!e.disabled_by&&e.device_id&&r.has(e.device_id));return{climates:n.filter(e=>e.entity_id.startsWith("climate.")),passiveStrategies:n.filter(e=>e.entity_id.startsWith("select.")&&"passive_mode_strategy"===e.translation_key)}}let Wt=class extends ce{constructor(){super(...arguments),this.tariffsAvailable=!1,this.active="schedules",this.canAdd=!1,this.canExport=!1}localize(e,t="",i=""){return Ct(this.hass,e,t,i)}render(){return B`${["schedules","overview","tariffs"].map(e=>B`<button
          class="tool"
          type="button"
          title=${this.localize("tariffs"===e?"wiser.tariffs.title":"wiser.home."+e)}
          aria-label=${this.localize("tariffs"===e?"wiser.tariffs.title":"wiser.home."+e)}
          aria-pressed=${this.active===e}
          ?disabled=${"tariffs"===e&&!this.tariffsAvailable}
          @click=${()=>this.dispatchEvent(new CustomEvent("home-view-changed",{detail:e,bubbles:!0,composed:!0}))}
        >
          <ha-icon
            .icon=${"tariffs"===e?"mdi:cash-clock":"schedules"===e?"mdi:calendar-clock":"mdi:view-dashboard-outline"}
          ></ha-icon>
        </button>`)}${"schedules"===this.active?B`<button
            class="tool"
            type="button"
            title=${this.localize("wiser.actions.export_all")}
            aria-label=${this.localize("wiser.actions.export_all")}
            ?disabled=${!this.canExport}
            @click=${()=>{this.canExport&&this.dispatchEvent(new CustomEvent("exportAllSchedulesClick",{bubbles:!0,composed:!0}))}}
          >
            <ha-icon .icon=${"mdi:archive-arrow-down-outline"}></ha-icon>
          </button>`:""}${"tariffs"===this.active?"":B`<button
            class="tool"
            type="button"
            title=${this.localize("wiser.actions.add_schedule")}
            aria-label=${this.localize("wiser.actions.add_schedule")}
            ?disabled=${!this.canAdd||"schedules"!==this.active}
            @click=${()=>{this.canAdd&&"schedules"===this.active&&this.dispatchEvent(new CustomEvent("addScheduleClick",{bubbles:!0,composed:!0}))}}
          >
            <ha-icon .icon=${"mdi:plus"}></ha-icon>
          </button>`}`}};Wt.styles=n`
    :host {
      display: inline-flex;
      gap: 6px;
    }
    button {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      border: 1px solid transparent;
      border-radius: 10px;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    button[aria-pressed='true'] {
      color: var(--primary-color);
      background: var(--secondary-background-color);
      border-color: var(--secondary-text-color);
    }
    button:disabled {
      color: var(--disabled-text-color);
      opacity: 1;
      cursor: default;
    }
    button:not(:disabled):hover {
      background: var(--secondary-background-color);
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    ${At}
  `,e([me({attribute:!1})],Wt.prototype,"hass",void 0),e([me({type:Boolean})],Wt.prototype,"tariffsAvailable",void 0),e([me()],Wt.prototype,"active",void 0),e([me({type:Boolean})],Wt.prototype,"canAdd",void 0),e([me({type:Boolean})],Wt.prototype,"canExport",void 0),Wt=e([t("wiser-home-navigation")],Wt);const Ft=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];let Bt=class extends ce{render(){var e,t,i;const s=null===(e=this.config)||void 0===e?void 0:e.name,a=(null===(t=this.config)||void 0===t?void 0:t.panel_mode)||!s||["Wiser Schedule","Wiser Schedules"].includes(s)?void 0:s;return B`<header class=${(null===(i=this.config)||void 0===i?void 0:i.panel_mode)?"panel":""}>
      ${a?B`<h2>${a}</h2>`:""}
      <div class="heading">
        <slot name="heading"></slot>
        <slot name="subtitle"></slot>
      </div>
      <div class="actions"><slot></slot></div>
    </header>`}};Bt.styles=n`
    :host {
      display: block;
      margin-bottom: 20px;
    }
    header {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      min-height: 44px;
    }
    h2 {
      margin: 0;
      min-width: 0;
      color: var(--primary-text-color);
      font-size: calc(15px + 1pt);
      font-weight: 500;
      line-height: 1.4;
      overflow-wrap: anywhere;
    }
    .heading {
      position: relative;
      min-width: 0;
    }
    ::slotted(.schedule-id) {
      position: absolute;
      inset-block-start: 100%;
      inset-inline-start: 0;
      white-space: nowrap;
    }
    ::slotted([slot='heading']) {
      margin: 0;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    ::slotted([slot='subtitle']) {
      margin: 0;
      color: var(--secondary-text-color);
      font-family: inherit;
      font-size: 14px;
      font-weight: 400;
      line-height: normal;
    }
    header.panel {
      align-items: flex-start;
    }
    header.panel ::slotted([slot='heading']) {
      margin: 0 0 6px;
      font-family: inherit;
      font-size: 28px;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: 0;
    }
    .actions {
      margin-inline-start: auto;
      min-width: 0;
      max-width: 100%;
    }
    @media (max-width: 600px) {
      header.panel ::slotted([slot='heading']) {
        font-size: 24px;
      }
      .actions {
        width: 100%;
        margin-inline-start: 0;
      }
    }
  `,e([me({attribute:!1})],Bt.prototype,"config",void 0),Bt=e([t("wiser-card-header")],Bt);let qt=class extends ce{constructor(){super(...arguments),this.hub="",this.entities=[],this.loading=!0,this.failed=!1,this.request=0}localize(e,t="",i=""){return Ct(this.hass,e,t,i)}updated(e){(e.has("hub")||e.has("hass")&&!e.get("hass"))&&this.load()}async load(){if(!this.hass)return;const e=++this.request;this.loading=!0,this.failed=!1;try{const[t,i,s]=await Promise.all([this.hass.callWS({type:"config/entity_registry/list"}),this.hass.callWS({type:"config/device_registry/list"}),this.hub?Promise.resolve([this.hub]):Dt(this.hass)]);if(e!==this.request)return;const a=this.hub||s[0],o=new Set(i.filter(e=>e.identifiers.some(([e,t])=>"wiser"===e&&t===a)).map(e=>e.id));this.entities=t.filter(e=>{var t;return"wiser"===e.platform&&e.entity_id.startsWith("button.")&&!e.disabled_by&&!e.hidden_by&&e.device_id&&o.has(e.device_id)&&("moment"===e.translation_key||(null===(t=e.original_name)||void 0===t?void 0:t.startsWith("Moments "))||e.unique_id.includes("-button-Moments "))})}catch(t){e===this.request&&(this.entities=[],this.failed=!0)}finally{e===this.request&&(this.loading=!1)}}renderMoment(e){const t=this.hass.states[e.entity_id],i=this.hass.formatEntityName,s=null==i?void 0:i.call(this.hass,t,void 0);return B`<button
      class="moment"
      @click=${()=>ye(this,"hass-more-info",{entityId:e.entity_id})}
    >
      <ha-icon .icon=${"mdi:play-circle-outline"} aria-hidden="true"></ha-icon>
      <span
        ><strong>${s||t.attributes.friendly_name||e.original_name||e.entity_id}</strong>
        <small
          >${this.localize("unavailable"===t.state?"wiser.moments.unavailable":"wiser.moments.open")}</small
        ></span
      >
      <span aria-hidden="true">›</span>
    </button>`}render(){const e=this.entities.filter(e=>{var t;return null===(t=this.hass)||void 0===t?void 0:t.states[e.entity_id]});if(!this.loading&&!this.failed&&!e.length)return B``;let t;return t=this.loading?B`<p role="status">${this.localize("wiser.moments.loading")}</p>`:this.failed?B`<p role="status">${this.localize("wiser.moments.failed")}</p>
        <button @click=${this.load}>${this.localize("common.retry")}</button>`:B`<div class="moments">${e.map(e=>this.renderMoment(e))}</div>`,B`<section>
      <h3>${this.localize("wiser.moments.title")}</h3>
      <p>${this.localize("wiser.moments.description")}</p>
      ${t}
    </section>`}};qt.styles=n`
    :host {
      display: block;
    }
    section {
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid var(--divider-color, #ddd);
    }
    h3 {
      font-size: calc(15px + 1pt);
      font-weight: 600;
      margin: 0 0 8px;
      color: var(--primary-text-color);
    }
    p {
      font-size: calc(14px + 1pt);
      line-height: 1.5;
      margin: 0 0 14px;
      color: var(--secondary-text-color);
    }
    .moments {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr));
      gap: 10px;
    }
    button {
      font: inherit;
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 12px;
      background: var(--card-background-color, white);
      padding: 14px;
      min-height: 44px;
      cursor: pointer;
    }
    .moment {
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: start;
    }
    .moment span:nth-child(2) {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    strong {
      display: block;
      font-size: calc(14px + 1pt);
      font-weight: 500;
    }
    small {
      display: block;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    ha-icon {
      color: var(--primary-color);
      flex-shrink: 0;
    }
    button:hover {
      border-color: var(--primary-color);
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 3px;
    }
  `,e([me({attribute:!1})],qt.prototype,"hass",void 0),e([me({attribute:!1})],qt.prototype,"hub",void 0),e([ge()],qt.prototype,"entities",void 0),e([ge()],qt.prototype,"loading",void 0),e([ge()],qt.prototype,"failed",void 0),qt=e([t("wiser-moments")],qt);const Zt={GB:"uk",IE:"uk",MT:"uk",CY:"uk",SG:"uk",MY:"uk",HK:"uk",US:"us",CA:"us",MX:"us",AU:"au",NZ:"au",CN:"au",AR:"au",JP:"jp",CH:"ch",LI:"ch",IT:"it",FR:"fr",BE:"fr",PL:"fr",CZ:"fr",SK:"fr",DE:"de",AT:"de",NL:"de",ES:"de",PT:"de",SE:"de",NO:"de",FI:"de",IS:"de",GR:"de"};function Kt(e){const t=Zt[(null==e?void 0:e.trim().toUpperCase())||""];return t?`mdi:power-socket-${t}`:"mdi:power-plug"}let Gt;function Yt(){return customElements.get("ha-selector")?Promise.resolve():(Gt||(Gt=(async()=>{var e;const t=window;if(!t.loadCardHelpers)throw new Error("Home Assistant controls are not available yet. Please retry.");const i=(await t.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor;if(await(null===(e=i.getConfigElement)||void 0===e?void 0:e.call(i)),!customElements.get("ha-selector"))throw new Error("Home Assistant controls could not be loaded. Please retry.")})().catch(e=>{throw Gt=void 0,e})),Gt)}const Jt="a-f\\d",Qt=`#?[${Jt}]{3}[${Jt}]?`,Xt=`#?[${Jt}]{6}([${Jt}]{2})?`,ei=new RegExp(`[^#${Jt}]`,"gi"),ti=new RegExp(`^${Qt}$|^${Xt}$`,"i");function ii(e,t={}){if("string"!=typeof e||ei.test(e)||!ti.test(e))throw new TypeError("Expected a valid hex string");let i=1;8===(e=e.replace(/^#/,"")).length&&(i=Number.parseInt(e.slice(6,8),16)/255,e=e.slice(0,6)),4===e.length&&(i=Number.parseInt(e.slice(3,4).repeat(2),16)/255,e=e.slice(0,3)),3===e.length&&(e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]);const s=Number.parseInt(e,16),a=s>>16,o=s>>8&255,r=255&s,n="number"==typeof t.alpha?t.alpha:i;if("array"===t.format)return[a,o,r,n];if("css"===t.format){return`rgb(${a} ${o} ${r}${1===n?"":` / ${Number((100*n).toFixed(2))}%`})`}return{red:a,green:o,blue:r,alpha:n}}const si=Math.trunc;function ai(e){return null!=e}function oi(e){return 6===(e=String(e).replace("#","")).length&&!isNaN(Number("0x"+e))}function ri(e){if(oi(e)){const t=ii(e);return String(t.red+","+t.green+","+t.blue+","+t.alpha)}return"100,100,100"}function ni(e,t,i){const s=ii(e),a=ii(t),o=Math.max(0,Math.min(1,i)),r=(e,t)=>Math.floor(e+(t-e)*o);return`${r(s.red,a.red)},${r(s.green,a.green)},${r(s.blue,a.blue)},1`}function li(e,t){return getComputedStyle(e).getPropertyValue(t).trim()}function di(e,t,i,s=!1,a={}){if("Unknown"==i)return"100,100,100";const o=t.toLowerCase();if("onoff"===o&&s)return"on"===i.trim().toLowerCase()?oi(a.hot_water_on_color||"")?ri(a.hot_water_on_color):ri(li(e,"--red-color")):oi(a.hot_water_off_color||"")?ri(a.hot_water_off_color):"138,138,138,1";if("onoff"===o)return"on"===i.trim().toLowerCase()?oi(a.on_color||"")?ri(a.on_color):ri(li(e,"--green-color")):oi(a.off_color||"")?ri(a.off_color):ri(li(e,"--red-color"));if(["lighting","shutters"].includes(o)){const e="lighting"===o?a.lighting_off_color:a.shutter_closed_color,t="lighting"===o?a.lighting_on_color:a.shutter_open_color;if(!oi(e||"")&&!oi(t||""))return(0==(r=parseInt(i))?"50,50,50":si(50+2.05*r)+","+si(50+1.54*r)+",0")+",1";const s="lighting"===o?we.lighting_off:we.shutter_closed,n="lighting"===o?we.lighting_on:we.shutter_open;return ni(oi(e||"")?e:s,oi(t||"")?t:n,parseInt(i)/100)}{if(-20==parseFloat(i))return"heating"!==o?"138,138,138,1":ri(oi(a.frost_protection_color||"")?a.frost_protection_color:we.frost_protection);const e="hotwater"===o?65:30,t="hotwater"===o?20:5;return ni(oi(a.low_color||"")?a.low_color:we.low,oi(a.high_color||"")?a.high_color:we.high,(parseFloat(i)-t)/(e-t))}var r}function ci(e,t){return!t.display_only&&!!(t.admin_only&&e.user.is_admin||!t.admin_only)}function hi(e,t){return 0==e.slots.length||e.slots.length-1==t?"23:59":e.slots[t+1].Time}function ui(e,t){const i=[...Ee.slice(Ee.indexOf(e.day)),...Ee.slice(0,Ee.indexOf(e.day))].reverse();let s;for(s of i){const e=t.ScheduleData.filter(e=>e.day==s)[0];if(e&&e.slots.length>0)return e.slots[e.slots.length-1]}}function pi(e,t,i){return-1==t?function(e,t){const i=ui(e,t);return i?i.Setpoint:"Unknown"}(e,i):e.slots[t].Setpoint}function mi(e){const[t,i]=e.split(":");return 3600*+t+60*+i}const gi=e=>e.locale||{language:e.selectedLanguage,number_format:ve.system,time_format:_e.system},vi=t=>{class i extends t{connectedCallback(){super.connectedCallback(),this.__checkSubscribed()}disconnectedCallback(){if(super.disconnectedCallback(),this.__unsubs){for(;this.__unsubs.length;){const e=this.__unsubs.pop();e instanceof Promise?e.then(e=>e()):ai(e)&&e()}this.__unsubs=void 0}}updated(e){super.updated(e),e.has("hass")&&this.__checkSubscribed()}hassSubscribe(){return[]}__checkSubscribed(){void 0===this.__unsubs&&this.isConnected&&void 0!==this.hass&&(this.__unsubs=this.hassSubscribe())}}return e([me({attribute:!1})],i.prototype,"hass",void 0),i};async function _i(e){await e.updateComplete,e.isConnected&&e.dispatchEvent(new CustomEvent("wiser-view-ready",{bubbles:!0,composed:!0}))}let yi=class extends(vi(ce)){constructor(){super(...arguments),this.roomControlEntities={climates:[],passiveStrategies:[]},this.now=new Date,this.expandedDevices={},this.target_type="heating",this.openCreatedEditor=!1,this.devices=[],this.rooms=[],this.schedules=[],this.tariffsAvailable=!1,this.loading=!0,this.loaded=!1,this.error="",this.saving=!1,this.selected="",this.saved=!1,this.editing=!1,this.editorSaving=!1,this.editorReady=!1,this.editorCanUndo=!1,this.editorCanRedo=!1,this.editorCanAddPeriod=!1,this.editorCanDeletePeriod=!1,this.editorName="",this.requestId=0}localize(e,t="",i=""){return Ct(this.hass,e,t,i)}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>{this.now=new Date},3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock)}hassSubscribe(){return[this.hass.connection.subscribeMessage(e=>{"wiser_updated"!==e.event||this.config.hub&&e.hub!==this.config.hub||this.saving||this.editing||this.loadData()},{type:"wiser_updated"})]}updated(e){super.updated(e),e.has("config")||e.has("hass")&&!e.get("hass")?(this.loaded=!1,this.selected="",this.saved=!1,this.loadData()):(e.has("room_id")||e.has("target_type"))&&(this.selected="",this.saved=!1,this.selectTargetSchedule())}selectTargetSchedule(){var e,t,i,s;const a=this.target;if(!a)return;const o=this.compatible(this.target_type);this.created_schedule&&o.some(e=>e.Id===this.created_schedule.Id&&e.Type===this.created_schedule.Type)?(this.selected=String(this.created_schedule.Id),this.openCreatedEditor=!0,this.dispatchEvent(new CustomEvent("createdScheduleOpened"))):"none"===this.selected||(o.length<=1?this.selected=String(null!==(t=null===(e=o[0])||void 0===e?void 0:e.Id)&&void 0!==t?t:""):o.some(e=>String(e.Id)===this.selected)||(this.selected=String(null!==(s=null===(i=this.currentSchedule(a))||void 0===i?void 0:i.Id)&&void 0!==s?s:"none")))}compatible(e){return this.schedules.filter(t=>"hotwater"===e?1e3===t.Id||"hotwater"===t.Type.toLowerCase():1e3!==t.Id&&("heating"===e?t.Type:t.SubType||t.Type).toLowerCase()===e)}get target(){return"heating"===this.target_type?this.rooms.find(e=>e.Id===this.room_id):this.devices.find(e=>e.Id===this.room_id&&e.kind===this.target_type)}currentSchedule(e,t=this.target_type){return"hotwater"===t?this.compatible(t).find(t=>t.Id===e.Id):this.compatible(t).find(t=>t.Assignments.some(t=>{var i,s;const a=t,o=null!==(i=a.id)&&void 0!==i?i:a.Id;return void 0!==o?String(o)===String(e.Id):(null!==(s=a.name)&&void 0!==s?s:a.Name)===e.Name}))}async loadData(){if(!this.hass||!this.config)return;const e=++this.requestId;this.loading=!0,this.error="";try{await Yt();const[t,i,s,a,o,...r]=await Promise.all([Nt(this.hass,this.config.hub),jt(this.hass,this.config.hub),Pt(this.hass,this.config.hub).catch(()=>{}),Ut(this.hass,this.config.hub).catch(()=>({climates:[],passiveStrategies:[]})),Et(this.hass,this.config.hub).catch(()=>{}),...["lighting","onoff","shutters"].map(e=>It(this.hass,this.config.hub,e))]),n=await Promise.all(i.map(e=>Mt(this.hass,this.config.hub,e.Type,e.Id)));if(e!==this.requestId)return;this.tariffsAvailable=!!(null==o?void 0:o.available),this.rooms=[...t].sort((e,t)=>e.Name.localeCompare(t.Name)),this.schedules=n,this.sun=s,this.roomControlEntities=a,this.devices=r.reduce((e,t,i)=>e.concat(t.map(e=>Object.assign(Object.assign({},e),{kind:["lighting","onoff","shutters"][i]}))),[]);const l=n.filter(e=>1e3===e.Id||"hotwater"===e.Type.toLowerCase());this.devices.unshift(...l.map(e=>({Id:e.Id,Name:l.length>1?e.Name:this.localize("wiser.home.hotwater"),kind:"hotwater"}))),this.loaded=!0,this.selectTargetSchedule()}catch(t){e===this.requestId&&(this.error=(null==t?void 0:t.message)||this.localize("common.load_failed"))}finally{e===this.requestId&&(this.loading=!1,await this.updateComplete,this.editor&&!this.editorReady||await _i(this))}}async assign(){const e=this.target,t="none"===this.selected,i=t&&e?this.currentSchedule(e):this.compatible(this.target_type).find(e=>String(e.Id)===this.selected);if("hotwater"!==this.target_type&&e&&i&&!this.saving&&ci(this.hass,this.config)){this.saving=!0,this.saved=!1,this.error="";try{await Ht(this.hass,this.config.hub,i.Type,i.Id,String(e.Id),t),await this.loadData(),this.saved=!this.error}catch(e){this.error=(null==e?void 0:e.message)||this.localize("common.load_failed")}finally{this.saving=!1,await _i(this)}}}get editor(){return this.renderRoot.querySelector("wiser-schedule-edit-card")}scheduleAction(e,t){this.dispatchEvent(new CustomEvent("scheduleAction",{detail:{schedule_type:e.Type,schedule_id:e.Id,action:t}}))}tool(e,t,i,s=!1){const a=this.localize(e);return B`<button
      class="tool"
      type="button"
      aria-label=${a}
      title=${a}
      ?disabled=${s}
      @click=${i}
    >
      <ha-icon .icon=${t} aria-hidden="true"></ha-icon>
    </button>`}render(){var e;if(!this.hass||!this.config)return B``;const t=this.target,i=void 0!==this.room_id?B`<button
            class="back"
            ?disabled=${this.saving}
            @click=${()=>this.dispatchEvent(new CustomEvent("roomsBack"))}
          >
            ← ${this.localize("wiser.rooms.back")}
          </button>`:"";if(this.loading&&!this.loaded)return B`${i}
        <div class="status" role="status">${this.localize("common.loading")}</div>`;if(this.error)return B`${i}
        <div class="status" role="alert">${this.error}</div>
        <button @click=${()=>this.loadData()}>${this.localize("common.retry")}</button>`;if(void 0!==this.room_id){if(!t)return B`${i}
          <div class="status">${this.localize("wiser.rooms.missing")}</div>`;const s=this.currentSchedule(t),a=this.compatible(this.target_type),o="hotwater"===this.target_type,r="none"===this.selected?void 0:a.find(e=>String(e.Id)===this.selected)||s,n=ci(this.hass,this.config),l=this.saving||this.editing||this.editorSaving;return B`
        <input
          class="import-file"
          type="file"
          accept=".json,application/json"
          hidden
          @change=${e=>{var t,i;const s=e.target,a=null===(t=s.files)||void 0===t?void 0:t[0];s.value="",a&&(null===(i=this.editor)||void 0===i||i.importSchedule(a))}}
        />
        <wiser-card-header .config=${this.config}>
          ${this.editing?B`<input
                  slot="heading"
                  class="editable-title"
                  type="text"
                  required
                  aria-label=${this.localize("wiser.headings.schedule_name")}
                  .value=${this.editorName}
                  ?disabled=${this.editorSaving}
                  @focus=${()=>{var e;return null===(e=this.editor)||void 0===e?void 0:e.beginNameEdit()}}
                  @input=${e=>{var t;this.editorName=e.target.value,null===(t=this.editor)||void 0===t||t.updateName(this.editorName)}}
                  @change=${()=>{var e;return null===(e=this.editor)||void 0===e?void 0:e.commitNameEdit()}}
                />`:B`<h3 slot="heading">${t.Name}</h3>`}
          ${this.editing&&r?B`<p slot="subtitle" class="schedule-id">
                  ${this.localize("wiser.home.schedule_id")}: ${r.Id}
                </p>`:""}
          <div class="tools" role="toolbar" aria-label=${this.localize("wiser.headings.schedule_actions")}>
            ${this.tool("wiser.rooms.back","mdi:arrow-left",()=>{var e;return this.editing?null===(e=this.editor)||void 0===e?void 0:e.cancelClick():this.dispatchEvent(new CustomEvent("roomsBack"))},this.saving||this.editorSaving)}
            ${n&&r?this.tool("wiser.actions.export","mdi:download",()=>{var e;return null===(e=this.editor)||void 0===e?void 0:e.exportSchedule()},l||!this.editorReady):""}
            ${n&&r?this.tool("wiser.actions.import","mdi:upload",()=>{var e;return null===(e=this.renderRoot.querySelector(".import-file"))||void 0===e?void 0:e.click()},l||!this.editorReady):""}
            ${n&&r?B`
                    ${this.tool("wiser.actions.undo","mdi:undo",()=>{var e;return null===(e=this.editor)||void 0===e?void 0:e.undoClick()},!this.editorCanUndo||this.editorSaving)}
                    ${this.tool("wiser.actions.redo","mdi:redo",()=>{var e;return null===(e=this.editor)||void 0===e?void 0:e.redoClick()},!this.editorCanRedo||this.editorSaving)}
                    ${this.tool("wiser.rooms.edit","mdi:pencil",()=>{var e;return null===(e=this.editor)||void 0===e?void 0:e.editClick()},l||!this.editorReady)}
                    ${this.tool("wiser.actions.copy","mdi:content-copy",()=>this.scheduleAction(r,"copy"),l||o)}
                    ${this.editing?this.tool("wiser.actions.delete_period","mdi:delete-outline",()=>{var e;return null===(e=this.editor)||void 0===e?void 0:e.deletePeriod()},!this.editorCanDeletePeriod||this.editorSaving):this.tool("wiser.rooms.delete","mdi:delete-outline",()=>{var e;null===(e=this.editor)||void 0===e||e.deleteClick()},l||!this.editorReady||o)}
                  `:""}
            ${n?B`
                    ${this.editing?this.tool("wiser.actions.add_period","mdi:plus",()=>{var e;return null===(e=this.editor)||void 0===e?void 0:e.addPeriod()},!this.editorCanAddPeriod||this.editorSaving):this.tool("wiser.actions.add_schedule","mdi:plus",()=>this.dispatchEvent(new CustomEvent("addScheduleClick")),l||o)}
                  `:""}
          </div>
        </wiser-card-header>
        <p class="secondary">
          ${this.localize("wiser.rooms.current")}:
          <strong>${null!==(e=null==s?void 0:s.Name)&&void 0!==e?e:this.localize("wiser.rooms.unassigned")}</strong>
        </p>
        ${n&&!o?B`
                ${a.length>0?B`<ha-selector
                        class="schedule-picker"
                        .hass=${this.hass}
                        .label=${this.localize("wiser.rooms.choose")}
                        .selector=${{select:{mode:"dropdown",options:a.map(e=>({value:String(e.Id),label:e.Name}))}}}
                        .value=${"none"===this.selected?void 0:this.selected||void 0}
                        .required=${!1}
                        .disabled=${l}
                        @value-changed=${e=>{e.stopPropagation(),l||null!=e.detail.value&&""!==e.detail.value&&!a.some(t=>String(t.Id)===e.detail.value)||(this.selected=e.detail.value||"none",this.saved=!1)}}
                      ></ha-selector>`:1!==a.length||s?"":B`<p class="secondary">
                          ${this.localize("wiser.rooms.available")}: <strong>${a[0].Name}</strong>
                        </p>`}
                ${a.length?"":B`<p class="secondary">${this.localize("wiser.rooms.no_schedules")}</p>`}
              `:""}
        ${r?B`
                <wiser-schedule-edit-card
                  .hass=${this.hass}
                  .config=${this.config}
                  .embedded=${!0}
                  .schedule_id=${r.Id}
                  .schedule_type=${r.Type}
                  @editor-state=${e=>{var t;this.editing=e.detail.editing,this.editorSaving=e.detail.saving,this.editorReady=e.detail.ready,this.editorCanUndo=e.detail.canUndo,this.editorCanRedo=e.detail.canRedo,this.editorCanAddPeriod=e.detail.canAddPeriod,this.editorCanDeletePeriod=e.detail.canDeletePeriod,this.editorName=e.detail.name,this.openCreatedEditor&&e.detail.ready&&!e.detail.editing&&(this.openCreatedEditor=!1,null===(t=this.editor)||void 0===t||t.editClick())}}
                  @scheduleDeleted=${()=>{this.selected="",this.loadData()}}
                >
                </wiser-schedule-edit-card>
              `:""}
        ${this.saved?B`<p role="status">${this.localize("none"===this.selected?"wiser.rooms.removed":"wiser.rooms.saved")}</p>`:""}
        ${r&&r.Assignments.length>1?B`<p class="secondary">${this.localize("wiser.rooms.shared")}</p>`:""}
        ${this.saving?B`<p role="status">${this.localize("wiser.rooms.assigning")}</p>`:""}
        ${!n||o||this.editing?"":B`<div class="save-actions">
                <ha-button
                  .disabled=${l||!this.selected||("none"===this.selected?!s:this.selected===String(null==s?void 0:s.Id))}
                  @click=${()=>this.assign()}
                  >${this.localize("wiser.rooms.save_edit")}</ha-button
                >
              </div>`}
      `}const s=[{title:"heating",items:this.rooms.map(e=>Object.assign(Object.assign({},e),{kind:"heating"}))},{title:"hotwater",items:this.devices.filter(e=>"hotwater"===e.kind)},...["lighting","shutters","onoff"].map(e=>({title:e,items:this.devices.filter(t=>t.kind===e)}))];return B`
      <wiser-card-header .config=${this.config}>
        <h2 slot="heading">${this.localize("wiser.home.overview")}</h2>
        ${this.config.panel_mode?B`<p slot="subtitle">${this.localize("wiser.home.panel_subtitle")}</p>`:B``}
        <wiser-home-navigation
          .hass=${this.hass}
          active="overview"
          .tariffsAvailable=${this.tariffsAvailable}
          @home-view-changed=${e=>{if("overview"!==e.detail)return;e.stopPropagation();const t=Array.from(this.renderRoot.querySelectorAll(".details-toggle:not(:disabled)")),i=t.some(e=>"true"!==e.getAttribute("aria-expanded"));this.expandedDevices=Object.assign(Object.assign({},this.expandedDevices),t.reduce((e,t)=>(e[t.dataset.key]=i,e),{})),_i(this)}}
        ></wiser-home-navigation
      ></wiser-card-header>
      ${"overview"!==this.config.home_screen||!1!==this.config.overview_details?B`<p class="secondary">${this.localize("wiser.home.overview_hint")}</p>`:""}
      ${s.filter(e=>e.items.length).map(e=>B` <section>
              <h3 class="section-heading">${this.localize("wiser.home."+e.title)}</h3>
              <div class="overview-grid">${e.items.map(e=>this.renderDeviceOverview(e))}</div>
            </section>`)}
      ${this.rooms.length||this.devices.length?"":B`<p class="secondary">${this.localize("wiser.home.empty")}</p>`}
      <wiser-moments .hass=${this.hass} .hub=${this.config.hub||""}></wiser-moments>
    `}renderDeviceOverview(e){var t,i,s,a;const o=this.currentSchedule(e,e.kind),r=o?function(e,t,i,s){var a;const o=new Intl.DateTimeFormat("en-GB",{timeZone:i,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}).formatToParts(t),r=e=>{var t;return Number(null===(t=o.find(t=>t.type===e))||void 0===t?void 0:t.value)},n=Date.UTC(r("year"),r("month")-1,r("day")),l=3600*r("hour")+60*r("minute")+r("second");for(let t=0;t<=7;t++){const i=new Date(n+864e5*t),o=Ft[i.getUTCDay()],r=((null===(a=e.ScheduleData.find(e=>e.day.toLowerCase()===o.toLowerCase()))||void 0===a?void 0:a.slots)||[]).map(e=>{var a;let r=e.Time;if("sunrise"===r.toLowerCase()||"sunset"===r.toLowerCase()){const e="sunrise"===r.toLowerCase()?null==s?void 0:s.Sunrises:null==s?void 0:s.Sunsets;r=(null===(a=null==e?void 0:e.find(e=>e.day.toLowerCase()===o.toLowerCase()))||void 0===a?void 0:a.time)||""}const n=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(r);if(!n)return;const[,d,c,h="0"]=n,u=3600*Number(d)+60*Number(c)+Number(h);return Number(d)>23||Number(c)>59||Number(h)>59||!t&&u<=l?void 0:{day:o,date:i.toISOString().slice(0,10),time:`${d.padStart(2,"0")}:${c}`,setpoint:e.Setpoint,seconds:u}}).filter(e=>Boolean(e)).sort((e,t)=>e.seconds-t.seconds);if(r.length)return r[0]}}(o,this.now,this.hass.config.time_zone||"UTC",this.sun):void 0,n=r?`${r.setpoint}${["heating","hotwater"].includes(e.kind)&&Number.isFinite(Number(r.setpoint))?"°C":["lighting","shutters"].includes(e.kind)?"%":""}`:"",l=`${e.kind}-${e.Id}`,d=null!==(t=this.expandedDevices[l])&&void 0!==t?t:"overview"!==this.config.home_screen||!1!==this.config.overview_details,c=(e,t)=>B`<div>
        <dt>${this.localize("wiser.home."+e)}</dt>
        <dd>${t}</dd>
      </div>`;return B`<article class="device-overview">
      <div class="device-heading">
        <button
          class="details-toggle"
          type="button"
          data-key=${l}
          aria-label=${this.localize("wiser.home.device_details")+": "+e.Name}
          title=${this.localize("wiser.home.device_details")}
          aria-expanded=${Boolean((o||"heating"===e.kind)&&d)}
          aria-controls=${"details-"+l}
          ?disabled=${!o&&"heating"!==e.kind}
          @click=${()=>{this.expandedDevices=Object.assign(Object.assign({},this.expandedDevices),{[l]:!d}),_i(this)}}
        >
          <ha-icon
            .icon=${{heating:"mdi:home-thermometer-outline",hotwater:"mdi:water-boiler",lighting:"mdi:lightbulb-outline",onoff:Kt(null===(s=null===(i=this.hass)||void 0===i?void 0:i.config)||void 0===s?void 0:s.country),shutters:"mdi:window-shutter"}[e.kind]}
          ></ha-icon>
        </button>
        <button
          class="overview-device"
          type="button"
          @click=${()=>this.dispatchEvent(new CustomEvent("roomClick",{detail:{id:e.Id,kind:e.kind}}))}
        >
          <span class="device-summary"
            ><strong>${e.Name}</strong
            ><span class="secondary">${(null==o?void 0:o.Name)||this.localize("wiser.rooms.unassigned")}</span></span
          ><span aria-hidden="true">›</span>
        </button>
      </div>
      ${o?B`<div class="device-details" id=${"details-"+l} ?hidden=${!d}>
              <dl>
                ${c("schedule_name",o.Name)}${c("schedule_id",o.Id)}
                ${c("schedule_type",o.SubType||o.Type)}
                ${r?B`${c("next_day",this.localize("wiser.days."+r.day.toLowerCase()))}${c("next_change",new Intl.DateTimeFormat((null===(a=this.hass.locale)||void 0===a?void 0:a.language)||"en",{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"}).format(new Date(r.date+"T00:00:00Z"))+" · "+r.time)}${c("next_setting",n)}`:B`<p class="secondary">${this.localize("wiser.home.no_next_change")}</p>`}
              </dl>
              ${"heating"===e.kind?this.renderHeating(e,!0):""}
            </div>`:"heating"===e.kind?B`<div class="device-details" id=${"details-"+l} ?hidden=${!d}>
                ${this.renderHeating(e,!1)}
              </div>`:""}
    </article>`}renderHeating(e,t){const i=function(e,t,i){const s=t.climates.filter(t=>{var s;return(null===(s=e.states[t.entity_id])||void 0===s?void 0:s.attributes.name)===i});if(1!==s.length)return{};const a=s[0],o=t.passiveStrategies.filter(e=>e.device_id===a.device_id);return{climate:a.entity_id,passiveStrategy:1===o.length?o[0].entity_id:void 0}}(this.hass,this.roomControlEntities,e.Name);return B`<wiser-heating-status
      .hass=${this.hass}
      .entityId=${i.climate}
      .passiveStrategyEntityId=${i.passiveStrategy}
      .editable=${ci(this.hass,this.config)}
      .assigned=${t}
    ></wiser-heating-status>`}};function fi(e,t=""){const i=e.replace(/[^a-z0-9_-]/gi,"_")||"schedule",s=t.replace(/[^a-z0-9_-]/gi,"_");return`${s?`${s}-`:""}${i}.json`}function bi(e){const t=!0===e.PassiveRange,i=!0===e.PassiveControl,s=t||i,a=e.ScheduleData.map(e=>({day:e.day,slots:e.slots.map(e=>{const t=De.includes(e.SpecialTime)?e.SpecialTime:De.includes(e.Time)?e.Time:"";return Object.assign(Object.assign(Object.assign({Time:t||e.Time,Setpoint:e.Setpoint},s?{UpperSetpoint:e.UpperSetpoint}:{}),i?{PassiveScheduled:Boolean(e.PassiveScheduled),PassiveMode:e.PassiveMode,PassiveStrategy:e.PassiveStrategy}:{}),{SpecialTime:t})})}));return JSON.stringify({format:"wiser-schedule",version:s?2:1,schedule:Object.assign(Object.assign(Object.assign({Name:e.Name,Type:e.Type,SubType:e.SubType},t?{PassiveRange:!0}:{}),i?{PassiveControl:!0}:{}),{ScheduleData:a})},null,2)}yi.styles=n`
    .device-heading {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .device-heading .details-toggle {
      flex: 0 0 44px;
      padding: 0;
      width: 44px;
      border: 0;
      background: transparent;
      color: var(--primary-color);
    }
    .device-heading .overview-device {
      border: 0;
      background: transparent;
      padding: 8px;
      min-width: 0;
    }
    .overview-grid {
      align-items: start;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
      gap: 12px;
    }
    .device-overview {
      border: 1px solid var(--divider-color);
      border-radius: 14px;
      padding: 16px;
      background: var(--card-background-color);
      min-width: 0;
    }
    .overview-device {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      text-align: start;
    }
    .device-summary {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .device-summary {
      flex: 1;
      overflow-wrap: anywhere;
    }
    .overview-device ha-icon {
      color: var(--primary-color);
    }
    dl {
      margin: 12px 0 0;
    }
    dl > div {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 8px 0;
    }
    dt {
      color: var(--secondary-text-color);
    }
    dd {
      margin: 0;
      text-align: end;
      overflow-wrap: anywhere;
    }

    :host {
      display: block;
      color: var(--primary-text-color);
      --wiser-schedule-picker-width: clamp(260px, 20vw, 420px);
    }
    section + section {
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid var(--divider-color, #ddd);
    }
    .room-heading {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .tools {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-inline-start: auto;
    }
    .tool {
      width: 44px;
      padding: 0;
      display: grid;
      place-items: center;
      color: var(--secondary-text-color);
    }
    .tool:disabled {
      color: var(--disabled-text-color);
      opacity: 1;
    }
    .tool:not(:disabled):hover {
      color: var(--primary-color);
    }
    @media (max-width: 600px) {
      .tools {
        width: 100%;
        flex-wrap: nowrap;
        justify-content: space-between;
        gap: 2px;
        margin-inline-start: 0;
      }
      .tool {
        flex: 1 1 0;
        width: auto;
        min-width: 0;
        max-width: 44px;
        min-height: 40px;
        padding: 0;
      }
    }

    h3 {
      margin: 16px 0 8px;
      font-size: calc(22px + 1pt);
    }
    h3[slot='heading'] {
      margin: 0;
    }
    input.editable-title {
      display: block;
      width: 420px;
      max-width: 100%;
      height: 28px;
      min-height: 28px;
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      color: var(--primary-text-color);
      font-size: calc(22px + 1pt);
      font-weight: 700;
      line-height: normal;
      border: 0;
      border-bottom: 1px solid var(--divider-color);
      border-radius: 0;
      background: transparent;
    }
    @media (min-width: 601px) and (max-width: 900px) {
      input.editable-title {
        width: 80px;
      }
    }
    @media (max-width: 600px) {
      input.editable-title {
        width: 100%;
      }
    }
    .section-heading {
      font-size: calc(15px + 1pt);
      font-weight: 600;
      margin: 0 0 8px;
    }
    .intro,
    .secondary {
      color: var(--secondary-text-color);
      font-size: calc(14px + 1pt);
      line-height: 1.5;
    }
    .intro {
      margin: 0 0 16px;
    }
    button,
    select {
      font: inherit;
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 12px;
      background: var(--card-background-color, white);
      min-height: 44px;
      padding: 10px 14px;
    }
    button {
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    button:not(:disabled):hover {
      border-color: var(--primary-color);
    }
    button:focus-visible,
    select:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 3px;
    }
    .back {
      border: 0;
      background: none;
      color: var(--primary-color);
      padding-inline-start: 0;
    }
    .schedule-picker {
      display: block;
      width: min(100%, var(--wiser-schedule-picker-width));
      max-width: none;
      margin: 20px 0 12px;
    }
    @media (max-width: 600px) {
      .schedule-picker {
        width: 100%;
      }
    }
    label {
      display: grid;
      gap: 8px;
      margin: 20px 0 12px;
      font-size: calc(14px + 1pt);
    }
    select {
      width: 100%;
      box-sizing: border-box;
    }
    .primary {
      background: var(--primary-color);
      color: var(--text-primary-color, white);
      border-color: transparent;
    }
    .schedule-link {
      margin-top: 24px;
      border-top: 1px solid var(--divider-color, #ddd);
      padding-top: 16px;
    }
    .status {
      padding: 24px;
      border-radius: 12px;
      background: var(--secondary-background-color);
      color: var(--secondary-text-color);
    }
    .save-actions {
      display: flex;
      justify-content: flex-end;
      margin-top: 24px;
    }
    ${At}
  `,e([me({attribute:!1})],yi.prototype,"config",void 0),e([ge()],yi.prototype,"roomControlEntities",void 0),e([ge()],yi.prototype,"sun",void 0),e([ge()],yi.prototype,"now",void 0),e([ge()],yi.prototype,"expandedDevices",void 0),e([me({attribute:!1})],yi.prototype,"room_id",void 0),e([me({attribute:!1})],yi.prototype,"target_type",void 0),e([me({attribute:!1})],yi.prototype,"created_schedule",void 0),e([ge()],yi.prototype,"devices",void 0),e([ge()],yi.prototype,"rooms",void 0),e([ge()],yi.prototype,"schedules",void 0),e([ge()],yi.prototype,"tariffsAvailable",void 0),e([ge()],yi.prototype,"loading",void 0),e([ge()],yi.prototype,"loaded",void 0),e([ge()],yi.prototype,"error",void 0),e([ge()],yi.prototype,"saving",void 0),e([ge()],yi.prototype,"selected",void 0),e([ge()],yi.prototype,"saved",void 0),e([ge()],yi.prototype,"editing",void 0),e([ge()],yi.prototype,"editorSaving",void 0),e([ge()],yi.prototype,"editorReady",void 0),e([ge()],yi.prototype,"editorCanUndo",void 0),e([ge()],yi.prototype,"editorCanRedo",void 0),e([ge()],yi.prototype,"editorCanAddPeriod",void 0),e([ge()],yi.prototype,"editorCanDeletePeriod",void 0),e([ge()],yi.prototype,"editorName",void 0),yi=e([t("wiser-room-schedules")],yi);const wi=new TextEncoder;function xi(e){let t=4294967295;for(const i of e){t^=i;for(let e=0;e<8;e++)t=t>>>1^(1&t?3988292384:0)}return(4294967295^t)>>>0}function ki(e){const t=new Uint8Array(new ArrayBuffer(e.reduce((e,t)=>e+t.length,0)));let i=0;for(const s of e)t.set(s,i),i+=s.length;return t}function Si(e){const t=[],i=[],s=(a=new Date,{date:Math.max(1980,a.getFullYear())-1980<<9|a.getMonth()+1<<5|a.getDate(),time:a.getHours()<<11|a.getMinutes()<<5|Math.floor(a.getSeconds()/2)});var a;let o=0;for(const a of e){const e=wi.encode(a.name),r=wi.encode(a.contents),n=xi(r),l=new Uint8Array(30+e.length),d=new DataView(l.buffer);d.setUint32(0,67324752,!0),d.setUint16(4,20,!0),d.setUint16(6,2048,!0),d.setUint16(8,0,!0),d.setUint16(10,s.time,!0),d.setUint16(12,s.date,!0),d.setUint32(14,n,!0),d.setUint32(18,r.length,!0),d.setUint32(22,r.length,!0),d.setUint16(26,e.length,!0),l.set(e,30),t.push(l,r);const c=new Uint8Array(46+e.length),h=new DataView(c.buffer);h.setUint32(0,33639248,!0),h.setUint16(4,20,!0),h.setUint16(6,20,!0),h.setUint16(8,2048,!0),h.setUint16(10,0,!0),h.setUint16(12,s.time,!0),h.setUint16(14,s.date,!0),h.setUint32(16,n,!0),h.setUint32(20,r.length,!0),h.setUint32(24,r.length,!0),h.setUint16(28,e.length,!0),h.setUint32(42,o,!0),c.set(e,46),i.push(c),o+=l.length+r.length}const r=ki(i),n=new Uint8Array(22),l=new DataView(n.buffer);l.setUint32(0,101010256,!0),l.setUint16(8,e.length,!0),l.setUint16(10,e.length,!0),l.setUint32(12,r.length,!0),l.setUint32(16,o,!0);const d=ki([...t,r,n]);return new Blob([d.buffer],{type:"application/zip"})}let $i=class extends(vi(ce)){constructor(){super(...arguments),this.schedules=[],this.tariffsAvailable=!1,this.loading=!0,this.exporting=!1,this.error="",this.request=0}localize(e,t="",i=""){return Ct(this.hass,e,t,i)}hassSubscribe(){return[this.hass.connection.subscribeMessage(e=>{"wiser_updated"!==e.event||this.config.hub&&e.hub!==this.config.hub||this.load()},{type:"wiser_updated"})]}updated(e){super.updated(e),(e.has("config")||e.has("hass")&&!e.get("hass"))&&this.load()}async load(){if(!this.hass||!this.config)return;const e=++this.request;this.error="";try{const[t,i]=await Promise.all([jt(this.hass,this.config.hub),Et(this.hass,this.config.hub).catch(()=>{})]);e===this.request&&(this.tariffsAvailable=!!(null==i?void 0:i.available),this.schedules=[...t].sort((e,t)=>e.Name.localeCompare(t.Name)))}catch(t){e===this.request&&(this.error=t.message||this.localize("common.load_failed"))}finally{e===this.request&&(this.loading=!1,await _i(this))}}category(e){if(1e3===e.Id||"hotwater"===e.Type.toLowerCase())return"hotwater";return{heating:"heating",lighting:"lighting",light:"lighting",shutters:"shutters",shutter:"shutters",onoff:"onoff"}[(e.SubType||e.Type).toLowerCase()]||"other"}async exportAllSchedules(){if(this.hass&&!this.exporting&&ci(this.hass,this.config)&&this.schedules.length){this.exporting=!0;try{const e=await Promise.all(this.schedules.map(e=>Mt(this.hass,this.config.hub,e.Type,e.Id))),t=new Map,i=e.map(e=>{const i=fi(e.Name,e.SubType||e.Type),s=(t.get(i.toLowerCase())||0)+1;t.set(i.toLowerCase(),s);return{name:1===s?i:i.replace(/\.json$/,`-${s}.json`),contents:bi(e)}}),s=URL.createObjectURL(Si(i)),a=document.createElement("a");a.href=s,a.download=`${(this.config.hub||"wiser").replace(/[^a-z0-9_-]/gi,"_")||"wiser"}-schedules.zip`,a.click(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}catch(e){Vt(this,this.localize("wiser.actions.export_all"),e.message)}finally{this.exporting=!1}}}render(){return this.hass?B`
      <wiser-card-header .config=${this.config}>
        <h2 slot="heading">${this.localize("wiser.rooms.schedules")}</h2>
        ${this.config.panel_mode?B`<p slot="subtitle">${this.localize("wiser.home.panel_subtitle")}</p>`:B``}
        <div class="home-tools" role="toolbar" aria-label="Home">
          <wiser-home-navigation
            .hass=${this.hass}
            active="schedules"
            .tariffsAvailable=${this.tariffsAvailable}
            .canAdd=${ci(this.hass,this.config)&&!this.loading&&!this.error}
            .canExport=${ci(this.hass,this.config)&&!this.loading&&!this.error&&!this.exporting&&this.schedules.length>0}
            @exportAllSchedulesClick=${this.exportAllSchedules}
          ></wiser-home-navigation></div
      ></wiser-card-header>
      ${this.error?B`<p role="alert">${this.error}</p>
              <button @click=${this.load}>${this.localize("common.retry")}</button>`:this.loading?B`<p role="status">${this.localize("common.loading")}</p>`:this.schedules.length?B`${["heating","hotwater","lighting","shutters","onoff","other"].map(e=>{const t=this.schedules.filter(t=>this.category(t)===e);return t.length?B`<section data-category=${e}>
                        <h4>${this.localize("wiser.home."+e)}</h4>
                        <div class=${"list"===this.config.view_type?"tiles list":"tiles"}>
                          ${t.map(e=>B`<button
                                class="schedule-tile"
                                @click=${()=>this.dispatchEvent(new CustomEvent("scheduleClick",{detail:e}))}
                              >
                                <ha-icon
                                  .icon=${1e3===e.Id||"hotwater"===e.Type.toLowerCase()?"mdi:water-boiler":"mdi:calendar-clock"}
                                ></ha-icon>
                                <span
                                  ><strong>${e.Name}</strong
                                  ><small
                                    >ID: ${e.Id} · ${e.Assignments}
                                    ${this.localize("wiser.home.assignments")}</small
                                  ></span
                                ><span aria-hidden="true">›</span>
                              </button>`)}
                        </div>
                      </section>`:""})}`:B`<p>${this.localize("wiser.home.no_schedules")}</p>`}
    `:B``}};function zi(e){const t=new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"});return e=>{const i=t.formatToParts(e);return["year","month","day"].map(e=>i.find(t=>t.type===e).value).join("-")}}function Ci(e,t,i,s=!1){const a={timeZone:t,hour:"2-digit",minute:"2-digit",hour12:i},o=new Intl.DateTimeFormat(e,a),r=new Intl.DateTimeFormat(e,Object.assign(Object.assign({},a),{second:"2-digit"})),n=new Intl.DateTimeFormat(e,Object.assign(Object.assign({},a),{second:"2-digit",timeZoneName:"short"})),l=new Intl.DateTimeFormat(e,Object.assign(Object.assign({},a),{timeZoneName:"short"})),d=new Intl.DateTimeFormat("en-GB",Object.assign(Object.assign({},a),{year:"numeric",month:"2-digit",day:"2-digit",hour12:!1})),c=new Map;return e=>{const t=c.get(e);if(void 0!==t)return t;const i=d.format(e),a=[-120,-90,-60,-30,30,60,90,120].some(t=>d.format(e+6e4*t)===i),h=s&&e%6e4!=0?(a?n:r).format(e):(a?l:o).format(e);return c.set(e,h),h}}function Ai(e,t){return zi(t)(e)}function Ti(e,t){return new Date(Date.parse(e+"T00:00:00Z")+864e5*t).toISOString().slice(0,10)}function Ei(e,t){if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||new Date(e+"T00:00:00Z").toISOString().slice(0,10)!==e)throw new Error("Invalid date");const i=zi(t),s=e=>{const t=Date.parse(e+"T00:00:00Z");let s=t-1296e5,a=t+1296e5;for(;a-s>1;){const t=Math.floor((s+a)/2);i(t)<e?s=t:a=t}return a};return{start:s(e),end:s(Ti(e,1))}}function Di(e){let t=1/0,i=-1/0;for(const s of e.intervals)t=Math.min(t,s.price),i=Math.max(i,s.price);const s=Math.max(i-t,.1*Math.abs(t),.01),a=10**Math.floor(Math.log10(s/4)),o=s/4/a,r=(o<=1?1:o<=2?2:o<=5?5:10)*a,n=Math.floor((t-.1*s)/r)*r,l=Math.ceil((i+.1*s)/r)*r,d=t=>1e3*(t-e.start)/(e.end-e.start),c=e=>220*(l-e)/(l-n),h=[];let u;for(const t of e.intervals){const e=d(t.start),i=d(t.end),s=c(t.price);(null==u?void 0:u.end)===t.start&&u.source===t.source?h[h.length-1].d+=` V ${s} H ${i}`:h.push({d:`M ${e} ${s} H ${i}`,source:t.source}),u=t}return{x:d,y:c,paths:h,ticks:Array.from({length:Math.round((l-n)/r)+1},(e,t)=>n+t*r)}}$i.styles=n`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    section + section {
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid var(--divider-color);
    }
    h4 {
      margin: 0 0 8px;
      font-size: calc(15px + 1pt);
      font-weight: 600;
    }
    .home-tools {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }
    h3 {
      margin: 0;
      font-size: calc(22px + 1pt);
    }
    button {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      padding: 14px;
      min-height: 44px;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 3px;
    }
    button:hover {
      border-color: var(--primary-color);
    }
    ha-icon {
      color: var(--primary-color);
      flex-shrink: 0;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr));
      gap: 10px;
    }
    .tiles.list {
      grid-template-columns: 1fr;
    }
    .schedule-tile {
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: start;
      min-height: 82px;
    }
    .schedule-tile span:first-of-type {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    strong {
      display: block;
      font-weight: 500;
    }
    small {
      display: block;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
  `,e([me({attribute:!1})],$i.prototype,"config",void 0),e([ge()],$i.prototype,"schedules",void 0),e([ge()],$i.prototype,"tariffsAvailable",void 0),e([ge()],$i.prototype,"loading",void 0),e([ge()],$i.prototype,"exporting",void 0),e([ge()],$i.prototype,"error",void 0),$i=e([t("wiser-schedules-home")],$i);let Pi,ji=class extends ce{constructor(){super(...arguments),this.unit=null,this.now=Date.now(),this.timeZone="UTC",this.range=!1}render(){var e,t,i,s,a,o,r,n;if(!(null===(e=this.day)||void 0===e?void 0:e.intervals.length))return B``;const l=(null===(i=null===(t=this.hass)||void 0===t?void 0:t.locale)||void 0===i?void 0:i.language)||"en",d=this.timeZone,c="24"!==(null===(a=null===(s=this.hass)||void 0===s?void 0:s.locale)||void 0===a?void 0:a.time_format)&&("12"===(null===(r=null===(o=this.hass)||void 0===o?void 0:o.locale)||void 0===r?void 0:r.time_format)||void 0),h=Ci(l,d,c),u=Ci(l,d,c,this.day.intervals.some(e=>"recorder"===e.source)),p=new Intl.DateTimeFormat(l,Object.assign({timeZone:d,month:"short",day:"numeric"},Ai(this.day.start,d).slice(0,4)!==Ai(this.day.end,d).slice(0,4)?{year:"numeric"}:{})),m=this.range&&Ai(this.day.start,d)!==Ai(this.day.end,d),g=e=>this.range?`${p.format(e)} ${u(e)}`:u(e),v=new Intl.NumberFormat(l,{minimumFractionDigits:2,maximumFractionDigits:6}).format,_=e=>Ct(this.hass,"wiser.tariffs."+e);(null===(n=this.geometry)||void 0===n?void 0:n.day)!==this.day&&(this.geometry={day:this.day,chart:Di(this.day)});const y=this.geometry.chart,f=36e5*(new Intl.DateTimeFormat(l,{hour:"numeric",hour12:c}).resolvedOptions().hour12?6:3),b=this.range?Array.from({length:5},(e,t)=>this.day.start+(this.day.end-this.day.start)*t/4):Array.from({length:Math.ceil((this.day.end-this.day.start)/f)},(e,t)=>this.day.start+t*f).filter(e=>this.day.end-e>=f/2).concat(this.day.end),w=this.now>=this.day.start&&this.now<this.day.end;return B` <p class="unit">${this.unit||_("unknown_unit")}</p>
      <div class="chart">
        <div class="y-axis">
          ${y.ticks.map(e=>B`<span style=${`top:${y.y(e)/220*100}%`}>${v(e)}</span>`)}
        </div>
        <div class="plot">
          <svg
            viewBox="0 0 1000 220"
            preserveAspectRatio="none"
            role="img"
            aria-label=${`${_("price")} · ${this.unit||_("unknown_unit")}`}
          >
            ${y.ticks.map(e=>q`<path class="grid" d=${`M 0 ${y.y(e)} H 1000`}></path>`)}
            ${y.paths.map(e=>q`<path class=${"price-line "+("statistics"===e.source?"statistics":"")} d=${e.d}></path>`)}
            ${w?q`<path class="now" d=${`M ${y.x(this.now)} 0 V 220`}></path>`:""}
            ${this.day.intervals.map(e=>q`<rect class="hit-area" x=${y.x(e.start)} y="0" width=${y.x(e.end)-y.x(e.start)} height="220">
              <title>${`${g(e.start)} – ${g(e.end)}: ${v(e.price)} ${this.unit||""} · ${_("statistics"===e.source?"hourly_averages":"recorder"===e.source?"recorded":"price")}`}</title>
            </rect>`)}
          </svg>
          <div class=${"time-axis "+(m?"range-axis":"")}>
            ${b.map(e=>B`<span
                  class=${e===this.day.start?"first":e===this.day.end?"last":""}
                  style=${`left:${y.x(e)/10}%`}
                  >${m?B`<small class="tick-date">${p.format(e)}</small>`:""}${h(e)}</span
                >`)}
          </div>
        </div>
      </div>
      <div class="legend">
        ${y.paths.some(e=>"statistics"!==e.source)?B`<span><i class="line"></i>${_(y.paths.some(e=>"recorder"===e.source)?"recorded":"price")}</span>`:""}
        ${y.paths.some(e=>"statistics"===e.source)?B`<span><i class="line statistics"></i>${_("hourly_averages")}</span>`:""}
        ${w?B`<span><i class="current"></i>${_("current")}</span>`:""}
      </div>`}};ji.styles=n`
    :host {
      display: block;
      --tariff-line: var(--wiser-tariff-color, var(--accent-color, #c933a0));
    }
    .unit {
      font-size: 0.8rem;
      color: var(--secondary-text-color);
      margin: 0 0 16px;
    }
    .chart {
      display: grid;
      grid-template-columns: max-content minmax(0, 1fr);
      gap: 8px;
      padding-top: 4px;
    }
    .y-axis {
      position: relative;
      height: 220px;
      min-width: 48px;
      font-size: 0.75rem;
      color: var(--secondary-text-color);
    }
    .y-axis span {
      position: absolute;
      right: 0;
      transform: translateY(-50%);
    }
    .plot {
      min-width: 0;
    }
    svg {
      display: block;
      width: 100%;
      height: 220px;
      overflow: visible;
    }
    path {
      fill: none;
      vector-effect: non-scaling-stroke;
    }
    .grid {
      stroke: var(--divider-color, #888);
      stroke-dasharray: 3 4;
      stroke-width: 1;
    }
    .price-line {
      stroke: var(--tariff-line);
      stroke-width: 2.5;
      stroke-linejoin: round;
    }
    .statistics {
      stroke-dasharray: 5 4;
    }
    .now {
      stroke: var(--primary-text-color, #fff);
      stroke-width: 1.5;
      stroke-dasharray: 6 5;
    }
    .hit-area {
      fill: transparent;
    }
    .hit-area:hover {
      fill: var(--primary-color);
      fill-opacity: 0.06;
    }
    .time-axis {
      position: relative;
      container-type: inline-size;
      height: 34px;
      color: var(--secondary-text-color);
      font-size: 0.7rem;
    }
    .tick-date {
      display: block;
      font: inherit;
    }
    .range-axis {
      height: 48px;
    }
    .time-axis span {
      position: absolute;
      padding-top: 8px;
      transform: translateX(-50%);
      white-space: nowrap;
    }
    .time-axis span::before {
      content: '';
      position: absolute;
      top: 0;
      left: 50%;
      height: 5px;
      border-left: 1px solid var(--disabled-text-color, #888);
    }
    .time-axis .first {
      transform: none;
    }
    .time-axis .first::before {
      left: 0;
    }
    .time-axis .last {
      transform: translateX(-100%);
    }
    .time-axis .last::before {
      left: 100%;
    }
    @container (max-width: 500px) {
      .time-axis span:nth-child(even):not(.last) {
        display: none;
      }
    }
    @container (max-width: 240px) {
      .time-axis span:not(.first):not(.last):not(:nth-child(5)) {
        display: none;
      }
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 10px 20px;
      margin: 4px 0 16px;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
    }
    .legend span {
      display: inline-flex;
      gap: 6px;
      align-items: center;
    }
    .legend i {
      width: 24px;
      display: inline-block;
      border-top: 2px solid var(--tariff-line);
    }
    .legend i.statistics {
      border-top-style: dashed;
    }
    .legend i.current {
      border-color: var(--primary-text-color);
      border-top-style: dashed;
    }
  `,e([me({attribute:!1})],ji.prototype,"hass",void 0),e([me({attribute:!1})],ji.prototype,"day",void 0),e([me({attribute:!1})],ji.prototype,"unit",void 0),e([me({attribute:!1})],ji.prototype,"now",void 0),e([me()],ji.prototype,"timeZone",void 0),e([me({type:Boolean})],ji.prototype,"range",void 0),ji=e([t("wiser-tariff-chart")],ji);const Mi=e=>void 0!==e.lu?1e3*e.lu:Date.parse(e.last_updated||e.last_changed||""),Ni=e=>{if("string"!=typeof e&&"number"!=typeof e||""===String(e).trim())return;const t=Number(e);return Number.isFinite(t)?t:void 0},Ii=e=>{const t=e.a||e.attributes||{};return"string"==typeof t.unit_of_measurement&&t.unit_of_measurement?t.unit_of_measurement:"string"==typeof t.currency&&/^[A-Z]{3}$/.test(t.currency)?`${t.currency}/kWh`:null};async function Hi(e,t,i,s,a=Date.now()){var o,r;if(!Number.isFinite(i)||!Number.isFinite(s)||s<=i)throw new Error("Invalid tariff history range");const n=Math.min(s,a);if(n<=i)return{entity:t,intervals:[],statisticsFailed:!1};const l=function(e,t,i){var s,a,o;const r=e.map(e=>({state:e,time:Mi(e)})).filter(e=>Number.isFinite(e.time)&&e.time<i).sort((e,t)=>e.time-t.time),n=r.length?Math.max(t,r[0].time):i,l=[];for(let e=0;e<r.length;e++){const n=r[e],d=Math.max(t,n.time),c=Math.min(i,null!==(a=null===(s=r[e+1])||void 0===s?void 0:s.time)&&void 0!==a?a:i),h=Ni(null!==(o=n.state.s)&&void 0!==o?o:n.state.state);c<=d||void 0===h||l.push({from:new Date(d).toISOString(),to:new Date(c).toISOString(),price:h,unit:Ii(n.state),source:"recorder"})}return{boundary:n,intervals:l}}((await e.callWS({type:"history/history_during_period",entity_ids:[t],start_time:new Date(i).toISOString(),end_time:new Date(n).toISOString(),include_start_time_state:!0,significant_changes_only:!1,minimal_response:!1,no_attributes:!1}))[t]||[],i,n);if(l.boundary<=i)return{entity:t,intervals:l.intervals,statisticsFailed:!1};try{const[s,a]=await Promise.all([e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t],start_time:new Date(i).toISOString(),end_time:new Date(l.boundary).toISOString(),period:"hour",types:["mean"]}),e.callWS({type:"recorder/get_statistics_metadata",statistic_ids:[t]})]),n=a.find(e=>e.statistic_id===t),d=null!==(r=null!==(o=null==n?void 0:n.statistics_unit_of_measurement)&&void 0!==o?o:null==n?void 0:n.unit_of_measurement)&&void 0!==r?r:null,c=function(e,t,i,s){return e.filter(e=>"number"==typeof e.mean&&Number.isFinite(e.mean)&&Number.isFinite(e.start)&&Number.isFinite(e.end)).map(e=>({from:Math.max(t,e.start),to:Math.min(i,e.end),price:e.mean})).filter(e=>e.to>e.from).map(e=>({from:new Date(e.from).toISOString(),to:new Date(e.to).toISOString(),price:e.price,unit:s,source:"statistics"}))}(s[t]||[],i,l.boundary,d);return{entity:t,intervals:[...c,...l.intervals],statisticsFailed:!1}}catch(e){if(!l.intervals.length)throw e;return{entity:t,intervals:l.intervals,statisticsFailed:!0}}}const Oi=["current_day","forecast","history"];let Li=class extends(vi(ce)){constructor(){super(...arguments),this.tab="current_day",this.loading=!0,this.error=!1,this.now=Date.now(),this.historyStart=0,this.historyEnd=0,this.pickerReady=!1,this.historyLoading=!1,this.historyError="",this.priceLocale="",this.priceFormats=new Map,this.averageCache=new WeakMap,this.request=0,this.historyRequest=0}averages(e){const t=this.averageCache.get(e);if((null==t?void 0:t.zone)===this.zone)return t.rows;const i=function(e,t,i,s,a=Date.now()){if(s=Math.min(s,a),!Number.isFinite(i)||!Number.isFinite(s)||s<=i)return[];const o=e.map(e=>({start:Date.parse(e.from),end:Date.parse(e.to),price:e.price,source:e.source})).filter(e=>Number.isFinite(e.start)&&Number.isFinite(e.end)&&Number.isFinite(e.price)&&e.end>e.start&&e.end>i&&e.start<s).sort((e,t)=>e.start-t.start),r=[];let n=Ai(i,t),l=0;for(;;){const e=Ei(n,t);if(e.start>=s)break;const a=e.end-e.start;if(a>0){for(;l<o.length&&o[l].end<=e.start;)l++;let t=0,d=0,c=Math.max(i,e.start),h=!1;for(let i=l;i<o.length;i++){const a=o[i];if(a.start>=Math.min(e.end,s))break;const r=Math.max(a.start,c),n=Math.min(a.end,e.end,s);n<=r||(d+=a.price*(n-r),t+=n-r,c=n,h||(h="statistics"===a.source))}r.push({date:n,start:e.start,average:t?d/t:null,coverage:t/a,partial:t<a-1,statistics:h})}n=Ti(n,1)}return r}(e.intervals,this.zone,e.start,e.end);return this.averageCache.set(e,{zone:this.zone,rows:i}),i}localize(e){return Ct(this.hass,e)}label(e){return this.localize("wiser.tariffs."+e)}get zone(){var e,t;return(null===(e=this.hass)||void 0===e?void 0:e.config.time_zone)||(null===(t=this.data)||void 0===t?void 0:t.time_zone)||"UTC"}get today(){return Ai(this.now,this.zone)}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>{this.now=Date.now()},3e4),this.hasUpdated&&(this.load(),"history"===this.tab&&this.loadHistory())}disconnectedCallback(){++this.request,++this.historyRequest,clearInterval(this.clock),super.disconnectedCallback()}hassSubscribe(){return[this.hass.connection.subscribeMessage(e=>{!this.config||"wiser_updated"!==e.event||this.config.hub&&e.hub!==this.config.hub||(this.load(),"history"===this.tab&&this.historyStart<=Date.now()&&this.historyEnd>=Date.now()&&this.loadHistory())},{type:"wiser_updated"})]}updated(e){super.updated(e),e.has("config")||e.has("hass")&&!e.get("hass")?(++this.historyRequest,this.data=void 0,this.history=void 0,this.historyError="",this.entity=void 0,this.historyStart=0,this.historyEnd=0,this.historyZone=void 0,this.tab="current_day",this.load()):"history"===this.tab&&this.historyStart&&this.historyZone&&this.historyZone!==this.zone&&(this.now=Date.now(),this.loadHistory())}async load(){if(!this.hass||!this.config)return;const e=++this.request;this.data||(this.loading=!0),this.error=!1;try{const t=await Et(this.hass,this.config.hub);e===this.request&&(this.data=t,this.now=Date.now())}catch(t){e===this.request&&(this.error=!0,this.data=void 0)}finally{e===this.request&&(this.loading=!1)}}selectTab(e){if(this.tab=e,"history"===e){if(!this.historyStart){const e=Ei(Ti(this.today,-1),this.zone);this.historyStart=e.start,this.historyEnd=e.end-1}this.loadHistory()}}handleTabKeydown(e,t){const i=Oi.indexOf(t);let s;if("ArrowRight"===e.key)s=(i+1)%Oi.length;else if("ArrowLeft"===e.key)s=(i+Oi.length-1)%Oi.length;else if("Home"===e.key)s=0;else{if("End"!==e.key)return;s=Oi.length-1}e.preventDefault();const a=Oi[s];this.tab!==a&&this.selectTab(a),this.updateComplete.then(()=>{var e;null===(e=this.renderRoot.querySelector(`#tariff-tab-${a}`))||void 0===e||e.focus()})}changeHistoryRange(e){var t,i,s;const a=null===(t=e.detail)||void 0===t?void 0:t.value,o=null===(i=null==a?void 0:a.startDate)||void 0===i?void 0:i.getTime(),r=null===(s=null==a?void 0:a.endDate)||void 0===s?void 0:s.getTime();!Number.isFinite(o)||!Number.isFinite(r)||r<=o||(this.historyStart=o,this.historyEnd=r,this.loadHistory())}async loadHistory(){if(!this.hass||!this.config||!this.historyStart)return;const e=++this.historyRequest,t=this.zone,i=this.historyStart,s=this.historyEnd;this.historyZone=t,this.historyLoading=!0,this.historyError="",this.history=void 0;try{if(await(customElements.get("ha-date-range-nav")?Promise.resolve():(Pi||(Pi=(async()=>{var e,t,i,s;const a=customElements.get("partial-panel-resolver"),o=null===(s=null===(i=null===(t=null==a?void 0:(e=a.prototype)._getRoutes)||void 0===t?void 0:t.call(e,{history:{component_name:"history",url_path:"history"}}).routes)||void 0===i?void 0:i.history)||void 0===s?void 0:s.load;if(!o)throw new Error("Home Assistant History picker loader is unavailable");if(await o(),!customElements.get("ha-date-range-nav"))throw new Error("Home Assistant History picker is unavailable")})().catch(e=>{throw Pi=void 0,e})),Pi)),e!==this.historyRequest)return;this.pickerReady=!0;const t=this.entity||await async function(e,t){const[i,s,a]=await Promise.all([e.callWS({type:"config/entity_registry/list"}),e.callWS({type:"config/device_registry/list"}),t?Promise.resolve([t]):e.callWS({type:"wiser/hubs"})]),o=t||a[0],r=new Set(s.filter(e=>e.identifiers.some(([e,t])=>"wiser"===e&&t===o)).map(e=>e.id)),n=i.filter(e=>"wiser"===e.platform&&e.entity_id.startsWith("sensor.")&&"energy_tariff_current_price"===e.translation_key&&e.device_id&&r.has(e.device_id));return 1===n.length?n[0].entity_id:void 0}(this.hass,this.config.hub);if(e!==this.historyRequest)return;if(!t)return void(this.historyError="history_sensor_missing");this.entity=t;const a=await Hi(this.hass,t,i,s);e===this.historyRequest&&(this.history=a)}catch(t){e===this.historyRequest&&(this.historyError="history_failed")}finally{e===this.historyRequest&&(this.historyLoading=!1)}}price(e,t){var i,s,a,o;void 0===t&&(t=null===(i=this.data)||void 0===i?void 0:i.unit);const r=(null===(a=null===(s=this.hass)||void 0===s?void 0:s.locale)||void 0===a?void 0:a.language)||"en",n=(null===(o=null==t?void 0:t.match(/^([A-Z]{3})\/kWh$/))||void 0===o?void 0:o[1])||{"€/kWh":"EUR","£/kWh":"GBP","$/kWh":"USD"}[t||""];this.priceLocale!==r&&(this.priceFormats.clear(),this.priceLocale=r);const l=n||"";let d=this.priceFormats.get(l);return d||(d=new Intl.NumberFormat(r,Object.assign({minimumFractionDigits:2,maximumFractionDigits:6},n?{style:"currency",currency:n}:{})),this.priceFormats.set(l,d)),d.format(e)}daysForView(e){var t,i,s;const a=e?null===(t=this.history)||void 0===t?void 0:t.intervals:null===(i=this.data)||void 0===i?void 0:i[this.tab],o=e?null:(null===(s=this.data)||void 0===s?void 0:s.unit)||null,r=this.zone,n=this.dayCache;if(n&&n.source===a&&n.unit===o&&n.zone===r&&n.historical===e&&n.start===this.historyStart&&n.end===this.historyEnd)return n.days;const l=new Map;if(e)for(const e of a||[]){const t=e.unit||null;l.has(t)||l.set(t,[]),l.get(t).push(e)}else l.set(o,a||[]);const d=[...l].map(([t,i])=>(e?function(e,t,i){if(!Number.isFinite(t)||!Number.isFinite(i)||i<=t)return[];const s=e.map(e=>Object.assign(Object.assign({},e),{start:Math.max(t,Date.parse(e.from)),end:Math.min(i,Date.parse(e.to))})).filter(e=>Number.isFinite(e.price)&&Number.isFinite(e.start)&&Number.isFinite(e.end)&&e.end>e.start).sort((e,t)=>e.start-t.start);return s.length?[{date:`${new Date(t).toISOString()} – ${new Date(i).toISOString()}`,start:t,end:i,intervals:s}]:[]}(i,this.historyStart,this.historyEnd):function(e,t){if(!e.length)return[];const i=zi(t),s=new Map;for(const a of e){let e=Date.parse(a.from);const o=Date.parse(a.to);if(Number.isFinite(a.price)&&Number.isFinite(e)&&Number.isFinite(o)&&!(o<=e)&&!(o-e>316224e5))for(;e<o;){const r=i(e),n=s.get(r)||Ei(r,t),l=n.end;if(l<=e)break;let d=s.get(r);d||(d={date:r,start:n.start,end:l,intervals:[]},s.set(r,d)),d.intervals.push(Object.assign(Object.assign({},a),{start:e,end:Math.min(o,l)})),e=Math.min(o,l)}}return[...s.values()].sort((e,t)=>e.start-t.start).map(e=>Object.assign(Object.assign({},e),{intervals:e.intervals.sort((e,t)=>e.start-t.start)}))}(i,this.zone)).map(e=>Object.assign(Object.assign({},e),{unit:t}))).reduce((e,t)=>e.concat(t),[]);return this.dayCache={source:a,unit:o,zone:r,historical:e,start:this.historyStart,end:this.historyEnd,days:d},d}renderDailyAverages(e,t,i){const s=e=>this.label(e);return B` <section class="daily-averages" aria-label=${s("daily_averages")}>
      <h4>${s("daily_averages")}</h4>
      <p class="average-help">${s("daily_averages_help")}</p>
      <table>
        <caption class="sr-only">
          ${s("daily_averages")} · ${e.unit||s("unknown_unit")}
        </caption>
        <thead>
          <tr>
            <th>${s("date")}</th>
            <th>${s("daily_average")}</th>
            <th>${s("coverage")}</th>
          </tr>
        </thead>
        <tbody>
          ${this.averages(e).map(a=>B`<tr>
                <td>${t.format(a.start)}</td>
                <td>
                  ${null===a.average?"—":this.price(a.average,e.unit)}
                  ${a.statistics?B`<span class="average-source">${s("hourly_averages")}</span>`:""}
                </td>
                <td>
                  ${i.format(a.coverage)}${a.partial?B`<span class="average-source">${s("partial")}</span>`:""}
                </td>
              </tr>`)}
        </tbody>
      </table>
    </section>`}renderIntervals(e,t,i){const s=e=>this.label(e);return B`<table class="intervals">
      <caption class="sr-only">
        ${s("title")} · ${e.date} · ${e.unit||s("unknown_unit")}
      </caption>
      <thead>
        <tr>
          <th>${this.localize("wiser.labels.start")}</th>
          <th>${this.localize("wiser.labels.end")}</th>
          <th>${s("price")}</th>
          ${t?B`<th>${s("source")}</th>`:""}
        </tr>
      </thead>
      <tbody>
        ${e.intervals.map(a=>{const o=!t&&a.start<=this.now&&this.now<a.end;return B`<tr class=${o?"current":""} aria-current=${o?"time":"false"}>
            <td>${i(a.start)}</td>
            <td>${i(a.end)}</td>
            <td>
              ${this.price(a.price,e.unit)}${o?B` <span class="badge">${s("current")}</span>`:""}
            </td>
            ${t?B`<td class="source">${s("statistics"===a.source?"hourly_averages":"recorded")}</td>`:""}
          </tr>`})}
      </tbody>
    </table>`}render(){var e,t,i,s,a,o,r,n,l,d,c;const h="history"===this.tab,u=e=>this.label(e),p=(null===(t=null===(e=this.hass)||void 0===e?void 0:e.locale)||void 0===t?void 0:t.language)||"en",m=Ci(p,this.zone,"24"!==(null===(s=null===(i=this.hass)||void 0===i?void 0:i.locale)||void 0===s?void 0:s.time_format)&&("12"===(null===(o=null===(a=this.hass)||void 0===a?void 0:a.locale)||void 0===o?void 0:o.time_format)||void 0),h),g=new Intl.DateTimeFormat(p,{timeZone:this.zone,year:"numeric",month:"short",day:"numeric"}),v=new Intl.DateTimeFormat(p,{timeZone:this.zone,year:"numeric",month:"long",day:"numeric"}),_=new Intl.NumberFormat(p,{style:"percent",maximumFractionDigits:1}),y=e=>h?`${g.format(e)} ${m(e)}`:m(e),f=this.daysForView(h),b=h?this.historyLoading:this.loading,w=h?this.historyError:this.error?"load_failed":"",x=new Set(null===(r=this.history)||void 0===r?void 0:r.intervals.map(e=>e.source));return B` <wiser-card-header .config=${this.config}>
        <h2 slot="heading">${u("title")}</h2>
        <p slot="subtitle">${u("read_only")}</p>
        <wiser-home-navigation
          .hass=${this.hass}
          active="tariffs"
          .tariffsAvailable=${!!(null===(n=this.data)||void 0===n?void 0:n.available)}
        ></wiser-home-navigation>
      </wiser-card-header>
      <nav class="tabs" role="tablist" aria-label=${u("title")}>
        ${Oi.map(e=>B`<button
              class="view-tab"
              id=${`tariff-tab-${e}`}
              type="button"
              role="tab"
              aria-controls="tariff-content"
              aria-selected=${this.tab===e}
              tabindex=${this.tab===e?0:-1}
              @click=${()=>this.selectTab(e)}
              @keydown=${t=>this.handleTabKeydown(t,e)}
            >
              ${u("current_day"===e?"today":e)}
            </button>`)}
      </nav>
      <section id="tariff-content" role="tabpanel" aria-labelledby=${`tariff-tab-${this.tab}`} tabindex="0">
        ${h&&this.pickerReady?B`<div class="date-controls">
                  <ha-date-range-nav
                    .hass=${this.hass}
                    .startDate=${new Date(this.historyStart)}
                    .endDate=${new Date(this.historyEnd)}
                    extended-presets
                    time-picker
                    @value-changed=${this.changeHistoryRange}
                  ></ha-date-range-nav>
                </div>`:""}
        ${b?B`<p role="status">${this.localize("common.loading")}</p>`:w?B` <p role="alert">${h?u(w):this.localize("common.load_failed")}</p>
                  <button type="button" @click=${()=>h?this.loadHistory():this.load()}>
                    ${this.localize("common.retry")}
                  </button>`:h||(null===(l=this.data)||void 0===l?void 0:l.available)?B`
                    <p class="unit">
                      ${h?u(x.has("statistics")?x.has("recorder")?"mixed_history":"hourly_averages":"recorded"):(null===(d=this.data)||void 0===d?void 0:d.unit)||u("no_currency")}
                      · ${this.zone}
                    </p>
                    ${h?"":B`<div class="summary">
                            ${["current_price","daily_average"].map(e=>{var t;return"number"==typeof(null===(t=this.data)||void 0===t?void 0:t[e])?B` <div>
                                    <span>${u(e)}</span><strong>${this.price(this.data[e])}</strong>
                                  </div>`:""})}
                          </div>`}
                    ${h&&(null===(c=this.history)||void 0===c?void 0:c.statisticsFailed)?B`<p role="alert">${u("statistics_failed")}</p>
                            <button type="button" @click=${this.loadHistory}>${this.localize("common.retry")}</button>`:""}
                    ${f.length?f.map(e=>B` <section>
                                <h3>
                                  ${h?`${v.format(e.start)} – ${v.format(e.end)}`:new Intl.DateTimeFormat(p,{timeZone:this.zone,weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(e.start)}
                                </h3>
                                <wiser-tariff-chart
                                  .hass=${this.hass}
                                  .day=${e}
                                  .range=${h}
                                  .timeZone=${this.zone}
                                  .unit=${e.unit}
                                  .now=${this.now}
                                ></wiser-tariff-chart>
                                ${h?this.renderDailyAverages(e,g,_):""}
                                ${this.renderIntervals(e,h,y)}
                              </section>`):B`<p role="status">${u(h?"history_empty":"empty")}</p>`}
                  `:B`<p role="status">${u("unavailable")}</p>`}
      </section>`}};function Ri(e){if(e.match(/^([0-9:]+)$/)){const t=e.split(":").map(Number);return 3600*t[0]+60*t[1]+(t[2]||0)}const t=new Date(e);return 3600*t.getHours()+60*t.getMinutes()+t.getSeconds()}function Vi(e){const t=Math.floor(e/3600);e-=3600*t;const i=Math.floor(e/60);e-=60*i;const s=Math.round(e);return String(t%24).padStart(2,"0")+":"+String(i).padStart(2,"0")+":"+String(s).padStart(2,"0")}function Ui(e){const t=Math.floor(e/3600);e-=3600*t;const i=Math.floor(e/60);return String(t%24).padStart(2,"0")+":"+String(i).padStart(2,"0")}function Wi(e,t,i={wrapAround:!0}){let s=e>=0?Math.floor(e/3600):Math.ceil(e/3600),a=Math.floor((e-3600*s)/60);a%t!=0&&(a=Math.round(a/t)*t),a>=60?(s++,a-=60):a<0&&(s--,a+=60),i.wrapAround&&(s>=24?s-=24:s<0&&(s+=24));const o=3600*s+60*a;if(i.maxHours){if(o>3600*i.maxHours)return 3600*i.maxHours;if(o<3600*-i.maxHours)return 3600*-i.maxHours}return o}Li.styles=n`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    h2 {
      margin: 0;
    }
    h3 {
      font-size: 1rem;
      margin: 24px 0 16px;
    }
    button {
      border: 1px solid var(--divider-color, #888);
      border-radius: 18px;
      padding: 10px 18px;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    button:disabled {
      color: var(--disabled-text-color, #888);
      cursor: default;
    }
    wiser-card-header {
      margin-bottom: 0;
    }
    .tabs {
      display: flex;
      flex-shrink: 0;
      min-width: 0;
      margin: 12px 0 16px;
      overflow-x: auto;
      border-bottom: 1px solid var(--divider-color);
    }
    .view-tab {
      flex: 0 0 auto;
      min-height: 44px;
      padding: 0 16px;
      border: 0;
      border-radius: 0;
      border-bottom: 3px solid transparent;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 17px;
      background: transparent;
      cursor: pointer;
      white-space: nowrap;
    }
    .view-tab[aria-selected='true'] {
      color: var(--primary-color);
      border-bottom-color: currentColor;
    }
    .view-tab:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -4px;
    }
    .unit {
      color: var(--secondary-text-color);
      font-size: 0.85rem;
    }
    .summary {
      display: flex;
      gap: 24px;
      flex-wrap: wrap;
    }
    .summary span,
    .summary strong {
      display: block;
    }
    .summary span {
      color: var(--secondary-text-color);
      font-size: 0.85rem;
    }
    .summary strong {
      margin-top: 6px;
      font-size: 1.25rem;
    }
    .date-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: 8px;
    }
    ha-date-range-nav {
      display: block;
      max-width: 100%;
    }
    ha-date-range-nav::part(range-input) {
      max-width: 100%;
    }
    .daily-averages {
      margin: 16px 0 24px;
    }
    h4 {
      font-size: 1rem;
      margin: 0 0 8px;
    }
    .average-help,
    .average-source {
      font-size: 0.8rem;
      color: var(--secondary-text-color);
    }
    .average-help {
      margin: 0 0 8px;
    }
    .average-source {
      display: block;
      margin-top: 4px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.85rem;
    }
    th,
    td {
      text-align: start;
      padding: 10px 4px;
      border-bottom: 1px solid var(--divider-color, #ddd);
    }
    th {
      color: var(--secondary-text-color);
      font-weight: 500;
    }
    th:last-child,
    td:last-child {
      text-align: end;
    }
    .source {
      font-size: 0.75rem;
      overflow-wrap: anywhere;
    }
    .current {
      background: var(--secondary-background-color, #eee);
      font-weight: 600;
    }
    .badge {
      display: block;
      color: var(--primary-color);
      font-size: 0.75rem;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `,e([me({attribute:!1})],Li.prototype,"config",void 0),e([ge()],Li.prototype,"data",void 0),e([ge()],Li.prototype,"tab",void 0),e([ge()],Li.prototype,"loading",void 0),e([ge()],Li.prototype,"error",void 0),e([ge()],Li.prototype,"now",void 0),e([ge()],Li.prototype,"historyStart",void 0),e([ge()],Li.prototype,"historyEnd",void 0),e([ge()],Li.prototype,"pickerReady",void 0),e([ge()],Li.prototype,"history",void 0),e([ge()],Li.prototype,"historyLoading",void 0),e([ge()],Li.prototype,"historyError",void 0),Li=e([t("wiser-tariff-schedule")],Li);const Fi=n`
  button {
    font: inherit;
    color: var(--primary-color, #16859a);
    background: transparent;
    border: 1px solid transparent;
    border-radius: 10px;
    min-height: 44px;
    padding: 8px 14px;
    margin: 3px 0;
    cursor: pointer;
  }
  button:not(:disabled):hover {
    background: var(--secondary-background-color, #eee);
  }
  button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  button[appearance='filled'],
  button.active {
    background: var(--primary-color);
    color: var(--text-primary-color, white);
  }
  button[variant='danger'] {
    color: var(--error-color, #c33);
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 3px;
  }
  input {
    font: inherit;
    accent-color: var(--primary-color);
  }
  input[type='text'] {
    box-sizing: border-box;
    width: 100%;
    min-height: 44px;
    border: 1px solid var(--divider-color, #aaa);
    border-radius: 10px;
    padding: 10px 12px;
    background: var(--card-background-color, white);
    color: var(--primary-text-color);
  }
  input[type='checkbox'] {
    width: 22px;
    height: 22px;
  }
  input[type='range'] {
    width: 100%;
    min-height: 44px;
  }
  label.schedule-name {
    display: grid;
    gap: 8px;
  }
  progress {
    width: 36px;
    height: 6px;
    accent-color: var(--primary-color);
  }
  button svg {
    width: 24px;
    height: 24px;
    fill: currentColor;
    pointer-events: none;
  }
`,Bi=n`
  ${Fi}
  :host {
    display: block;
    color: var(--primary-text-color);
  }
  ha-textfield {
    width: 100%;
  }
  ha-button {
    margin: 3px 0;
  }
  .card-actions {
    margin-top: 20px;
  }
  ha-button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 3px;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
  }
  .card-header .name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: flex;
  }
  .card-header ha-switch {
    padding: 5px;
  }
  .card-header ha-icon-button {
    position: absolute;
    right: 6px;
    top: 6px;
  }
  .card-content {
    flex: 1;
  }
  .card-content > *:first-child {
    margin-top: 0;
  }
  .card-content > *:last-child {
    margin-bottom: 0;
  }
  div.text-field,
  div.secondary {
    color: var(--secondary-text-color);
  }
  .disabled {
    color: var(--disabled-text-color);
  }
  div.header {
    color: var(--secondary-text-color);
    text-transform: uppercase;
    font-weight: 500;
    font-size: calc(12px + 1pt);
    margin: 20px 0px 0px 0px;
    display: flex;
    flex-direction: row;
  }
  div.header .switch {
    text-transform: none;
    font-weight: normal;
    font-size: calc(14px + 1pt);
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
  }
  div.header ha-switch {
    display: flex;
    align-self: center;
    margin: 0px 8px;
    line-height: 24px;
  }
  mwc-button {
    margin: 2px 0px;
  }
  mwc-button.active {
    background: var(--primary-color);
    --mdc-theme-primary: var(--text-primary-color);
    border-radius: 4px;
  }
  mwc-button ha-icon {
    margin-right: 11px;
  }
  mwc-button.warning {
    --mdc-theme-primary: var(--error-color);
  }
  div.checkbox-container {
    display: grid;
    grid-template-columns: max-content 1fr max-content;
    grid-template-rows: min-content;
    grid-template-areas: 'checkbox slider value';
    grid-gap: 0px 10px;
  }
  div.checkbox-container div.checkbox {
    grid-area: checkbox;
    display: flex;
    align-items: center;
  }
  div.checkbox-container div.slider {
    grid-area: slider;
    display: flex;
    align-items: center;
  }
  div.checkbox-container div.value {
    grid-area: value;
    min-width: 40px;
    display: flex;
    align-items: center;
  }
  a {
    color: var(--primary-color);
  }
  a:visited {
    color: var(--accent-color);
  }
`;var qi="M3.28,2L2,3.27L4.77,6.04L5.64,7.39L4.22,9.6L5.95,10.5L7.23,8.5L10.73,12H4A2,2 0 0,0 2,14V22H4V20H18.73L20,21.27V22H22V20.73L22,20.72V20.72L3.28,2M7,17A1,1 0 0,1 6,18A1,1 0 0,1 5,17V15A1,1 0 0,1 6,14A1,1 0 0,1 7,15V17M11,17A1,1 0 0,1 10,18A1,1 0 0,1 9,17V15A1,1 0 0,1 10,14A1,1 0 0,1 11,15V17M15,17A1,1 0 0,1 14,18A1,1 0 0,1 13,17V15C13,14.79 13.08,14.61 13.18,14.45L15,16.27V17M16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5M22,14V18.18L19,15.18V15A1,1 0 0,0 18,14C17.95,14 17.9,14 17.85,14.03L15.82,12H20C21.11,12 22,12.9 22,14M11.64,7.3L10.22,5.1L12.22,2L13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L12.84,9L11.44,7.62L11.64,7.3M7.5,3.69L6.1,2.28L6.22,2.09L7.95,3L7.5,3.69Z";let Zi=class extends ce{localize(e,t="",i=""){return Ct(this.hass,e,t,i)}async showDialog(e){this._params=e,await this.updateComplete}async closeDialog(){const e=this._params;this._params=void 0,null==e||e.cancel()}render(){var e;return this._params?B`
      <ha-dialog
        open
        header-title=${this.localize("wiser.headings.delete_schedule")}
        .heading=${this.localize("wiser.headings.delete_schedule")}
        @closed=${this.closeDialog}
        @close-dialog=${this.closeDialog}
      >
        <div class="wrapper">
          ${this.localize("wiser.helpers.delete_schedule_confirm")+" "+this._params.name+"?"}
        </div>
        <div
          class="actions"
          slot=${"headerTitle"in((null===(e=customElements.get("ha-dialog"))||void 0===e?void 0:e.prototype)||{})?"footer":K}
        >
          <ha-button appearance="plain" @click=${this.cancelClick}>${this.hass.localize("ui.common.cancel")}</ha-button>
          <ha-button variant="danger" @click=${this.confirmClick}>${this.hass.localize("ui.common.delete")}</ha-button>
        </div>
      </ha-dialog>
    `:B``}confirmClick(){const e=this._params;this._params=void 0,null==e||e.confirm()}cancelClick(){this.closeDialog()}static get styles(){return n`
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 16px;
      }
      div.wrapper {
        color: var(--primary-text-color);
      }
    `}};e([me({attribute:!1})],Zi.prototype,"hass",void 0),e([ge()],Zi.prototype,"_params",void 0),Zi=e([t("wiser-dialog-delete-confirm")],Zi);var Ki=Object.freeze({__proto__:null,get DialogDeleteConfirm(){return Zi}}),Gi=/d{1,4}|M{1,4}|YY(?:YY)?|S{1,3}|Do|ZZ|Z|([HhMsDm])\1?|[aA]|"[^"]*"|'[^']*'/g,Yi=/\[([^]*?)\]/gm;function Ji(e,t){for(var i=[],s=0,a=e.length;s<a;s++)i.push(e[s].substr(0,t));return i}function Qi(e){for(var t=[],i=1;i<arguments.length;i++)t[i-1]=arguments[i];for(var s=0,a=t;s<a.length;s++){var o=a[s];for(var r in o)e[r]=o[r]}return e}var Xi=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],es=["January","February","March","April","May","June","July","August","September","October","November","December"],ts=Ji(es,3),is=Qi({},{dayNamesShort:Ji(Xi,3),dayNames:Xi,monthNamesShort:ts,monthNames:es,amPm:["am","pm"],DoFn:function(e){return e+["th","st","nd","rd"][e%10>3?0:(e-e%10!=10?1:0)*e%10]}}),ss=function(e,t){for(void 0===t&&(t=2),e=String(e);e.length<t;)e="0"+e;return e},as={D:function(e){return String(e.getDate())},DD:function(e){return ss(e.getDate())},Do:function(e,t){return t.DoFn(e.getDate())},d:function(e){return String(e.getDay())},dd:function(e){return ss(e.getDay())},ddd:function(e,t){return t.dayNamesShort[e.getDay()]},dddd:function(e,t){return t.dayNames[e.getDay()]},M:function(e){return String(e.getMonth()+1)},MM:function(e){return ss(e.getMonth()+1)},MMM:function(e,t){return t.monthNamesShort[e.getMonth()]},MMMM:function(e,t){return t.monthNames[e.getMonth()]},YY:function(e){return ss(String(e.getFullYear()),4).substr(2)},YYYY:function(e){return ss(e.getFullYear(),4)},h:function(e){return String(e.getHours()%12||12)},hh:function(e){return ss(e.getHours()%12||12)},H:function(e){return String(e.getHours())},HH:function(e){return ss(e.getHours())},m:function(e){return String(e.getMinutes())},mm:function(e){return ss(e.getMinutes())},s:function(e){return String(e.getSeconds())},ss:function(e){return ss(e.getSeconds())},S:function(e){return String(Math.round(e.getMilliseconds()/100))},SS:function(e){return ss(Math.round(e.getMilliseconds()/10),2)},SSS:function(e){return ss(e.getMilliseconds(),3)},a:function(e,t){return e.getHours()<12?t.amPm[0]:t.amPm[1]},A:function(e,t){return e.getHours()<12?t.amPm[0].toUpperCase():t.amPm[1].toUpperCase()},ZZ:function(e){var t=e.getTimezoneOffset();return(t>0?"-":"+")+ss(100*Math.floor(Math.abs(t)/60)+Math.abs(t)%60,4)},Z:function(e){var t=e.getTimezoneOffset();return(t>0?"-":"+")+ss(Math.floor(Math.abs(t)/60),2)+":"+ss(Math.abs(t)%60,2)}},os={default:"ddd MMM DD YYYY HH:mm:ss",shortDate:"M/D/YY",mediumDate:"MMM D, YYYY",longDate:"MMMM D, YYYY",fullDate:"dddd, MMMM D, YYYY",isoDate:"YYYY-MM-DD",isoDateTime:"YYYY-MM-DDTHH:mm:ssZ",shortTime:"HH:mm",mediumTime:"HH:mm:ss",longTime:"HH:mm:ss.SSS"},rs=function(e,t,i){if(void 0===t&&(t=os.default),void 0===i&&(i={}),"number"==typeof e&&(e=new Date(e)),"[object Date]"!==Object.prototype.toString.call(e)||isNaN(e.getTime()))throw new Error("Invalid Date pass to format");var s=[];t=(t=os[t]||t).replace(Yi,function(e,t){return s.push(t),"@@@"});var a=Qi(Qi({},is),i);return(t=t.replace(Gi,function(t){return as[t](e,a)})).replace(/@@@/g,function(){return s.shift()})};const ns=e=>{if(e.time_format===_e.language||e.time_format===_e.system){const t=e.time_format===_e.language?e.language:void 0,i=(new Date).toLocaleString(t);return i.includes("AM")||i.includes("PM")}return e.time_format===_e.am_pm};function ls(e,t,i){return i===_e.am_pm||!i&&t.time_format===_e.am_pm?rs(e,"h:mm A"):i===_e.twenty_four||!i&&t.time_format===_e.twenty_four?rs(e,"shortTime"):(()=>{try{(new Date).toLocaleTimeString("i")}catch(e){return"RangeError"===e.name}return!1})()?e.toLocaleTimeString(t.language,{hour:"numeric",minute:"2-digit",hour12:ns(t)}):ns(t)?ls(e,t,_e.am_pm):ls(e,t,_e.twenty_four)}function ds(e){const t=new Date,i=(e||"").match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})/);null!==i&&t.setFullYear(Number(i[1]),Number(i[2])-1,Number(i[3]));const s=(e||"").match(/([0-9]{2}):([0-9]{2})(:([0-9]{2}))?$/);return null!==s&&t.setHours(Number(s[1]),Number(s[2]),s.length>4?Number(s[4]):t.getSeconds()),t}let cs=class extends ce{constructor(){super(...arguments),this.min=0,this.max=255,this.step=1,this.scaleFactor=1,this.unit="",this.optional=!1,this.disabled=!1,this.deferChange=!1,this._displayedValue=0,this.label="",this.minLabel="",this.maxLabel=""}set value(e){e=isNaN(e)?this.min:this._roundedValue(e/this.scaleFactor),this._displayedValue=e}render(){return B`
      <div class="checkbox-container">
        <div class="checkbox">${this.getCheckbox()}</div>
        <div class="slider">${this.getSlider()}</div>
        <div class="value${this.disabled?" disabled":""}">${this._displayedValue}${this.unit}</div>
        ${this.minLabel||this.maxLabel?B`<div class="end-labels${this.disabled?" disabled":""}"><span>${this.minLabel}</span><span>${this.maxLabel}</span></div>`:""}
      </div>
    `}getSlider(){return B`<input
      type="range"
      aria-label=${this.label}
      min=${this.min}
      max=${this.max}
      step=${this.step}
      .value=${String(this._displayedValue)}
      ?disabled=${this.disabled}
      @input=${this._updateValue}
      @change=${this._commitValue}
    />`}getCheckbox(){return this.optional?B`
      <input type="checkbox" aria-label="Enable value" @change=${this._toggleChecked} .checked=${!this.disabled} />
    `:B``}_toggleChecked(e){const t=e.target.checked;this.disabled=!t;const i=this.disabled?null:this._scaledValue(this._displayedValue);ye(this,"value-changed",{value:i})}_updateValue(e){let t=Number(e.target.value);this._displayedValue=t,t=this._scaledValue(this._displayedValue),this.deferChange?this.dispatchEvent(new CustomEvent("value-input",{detail:{value:t},bubbles:!0,composed:!0})):ye(this,"value-changed",{value:t})}_commitValue(){this.deferChange&&ye(this,"value-changed",{value:this._scaledValue(this._displayedValue)})}_roundedValue(e){return e=Math.round(e/this.step)*this.step,(e=parseFloat(e.toPrecision(12)))>this.max?e=this.max:e<this.min&&(e=this.min),e}_scaledValue(e){return e=this._roundedValue(e),e*=this.scaleFactor,e=parseFloat(e.toFixed(2))}};cs.styles=n`
    ${Bi} :host {
      width: 100%;
    }
    div.checkbox-container {
      grid-template-rows: 36px auto;
    }
    .end-labels {
      grid-column: 2;
      grid-row: 2;
      display: flex;
      justify-content: space-between;
      gap: 8px;
      color: var(--secondary-text-color);
      font-size: calc(12px + 1pt);
    }
    input[type='range'] {
      margin: 0;
      width: 100%;
    }
    input[type='range']:disabled {
      opacity: 0.38;
      cursor: default;
    }
    div.checkbox-container div.value {
      width: 6.5ch;
      min-width: 6.5ch;
      justify-content: flex-end;
    }
  `,e([me({type:Number})],cs.prototype,"min",void 0),e([me({type:Number})],cs.prototype,"max",void 0),e([me({type:Number})],cs.prototype,"step",void 0),e([me({type:Number})],cs.prototype,"value",null),e([me({type:Number})],cs.prototype,"scaleFactor",void 0),e([me({type:String})],cs.prototype,"unit",void 0),e([me({type:Boolean})],cs.prototype,"optional",void 0),e([me({type:Boolean})],cs.prototype,"disabled",void 0),e([me({type:Boolean})],cs.prototype,"deferChange",void 0),e([me({type:Number})],cs.prototype,"_displayedValue",void 0),e([me({type:String})],cs.prototype,"label",void 0),e([me({type:String})],cs.prototype,"minLabel",void 0),e([me({type:String})],cs.prototype,"maxLabel",void 0),cs=e([t("wiser-variable-slider")],cs);let hs=class extends ce{render(){return B` <div id="time-bar" class="time-wrapper">${this.renderTimes()}</div> `}renderTimes(){if(this.hass){const e=parseFloat(getComputedStyle(this).getPropertyValue("width"))||460,t=[1,2,3,4,6,8,12],i=ns(gi(this.hass))?55:40;let s=Math.ceil(24/(e/i));for(;!t.includes(s);)s++;const a=[0,...Array.from(Array(24/s-1).keys()).map(e=>(e+1)*s),24];return a.map(e=>{const t=0==e||24==e,i=t?s/48*100:s/24*100;return B`
          <div style="width: ${Math.floor(100*i)/100}%" class="${t?"":"time"}">
            ${t?"":ls(ds(Vi(3600*e)),gi(this.hass))}
          </div>
        `})}return B``}static get styles(){return n`
      :host {
        display: block;
        max-width: 100%;
        overflow: hidden;
      }
      div.outer {
        width: 100%;
        overflow-x: hidden;
        overflow-y: hidden;
        border-radius: 5px;
      }
      div.time-wrapper {
        white-space: nowrap;
        transition:
          width 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67),
          margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        overflow: auto;
      }
      div.time-wrapper div {
        float: left;
        display: flex;
        position: relative;
        height: 25px;
        line-height: 25px;
        font-size: calc(12px + 1pt);
        text-align: center;
        align-content: center;
        align-items: center;
        justify-content: center;
      }
      div.time-wrapper div.time:before {
        content: ' ';
        background: var(--disabled-text-color);
        position: absolute;
        left: 0px;
        top: 0px;
        width: 1px;
        height: 5px;
        margin-left: 50%;
        margin-top: 0px;
      }
      @keyframes fadeIn {
        99% {
          visibility: hidden;
        }
        100% {
          visibility: visible;
        }
      }
    `}};e([me({attribute:!1})],hs.prototype,"hass",void 0),hs=e([t("wiser-time-bar")],hs);let us=class extends ce{localize(e,t="",i=""){return Ct(this.hass,e,t,i)}constructor(){super(),this.editMode=!1,this.editable=!1,this.compactCopyPlacement=!1,this._activeSlot=-99,this._activeDay="",this._show_short_days=!1,this._dropDay="",this.schedule_type=$e[0],this.activeMarker=0,this.isDragging=!1,this.currentTime=0,this.timer=0,this.timeout=0,this.zoomFactor=1,this.rangeMin=0,this.rangeMax=be,this.stepSize=5,this.initialise()}async initialise(){return this.schedule&&(this.schedule_type=this.schedule.Type),!0}shouldUpdate(){return this.editMode||(this._activeSlot=-99,this._activeDay=""),!0}clearSelection(){this._activeSlot=-99,this._activeDay="",this._dropDay="",this._dragGhost=void 0,this.isDragging=!1}selectPeriod(e,t){var i;const s=null===(i=this.schedule)||void 0===i?void 0:i.ScheduleData.find(t=>t.day===e);!this.editMode||!s||t<0||t>=s.slots.length||(this._activeDay=e,this._activeSlot=t)}get scheduleTypeKey(){var e,t;for(const i of[this.schedule_type,null===(e=this.schedule)||void 0===e?void 0:e.SubType,null===(t=this.schedule)||void 0===t?void 0:t.Type]){const e=$e.find(e=>e.toLowerCase()===(null==i?void 0:i.toLowerCase()));if(e)return e}return $e[0]}get passiveTemperatureRange(){var e;return Boolean((null===(e=this.schedule)||void 0===e?void 0:e.PassiveRange)&&"Heating"===this.scheduleTypeKey)}get supportsScheduledPassiveControl(){var e,t;return Boolean((null===(t=null===(e=this.schedule)||void 0===e?void 0:e.Capabilities)||void 0===t?void 0:t.PassiveControl)&&"Heating"===this.scheduleTypeKey)}effectivePassiveMode(e){var t,i;return!!e&&(e.PassiveScheduled?Boolean(e.PassiveMode):Boolean(null===(i=null===(t=this.schedule)||void 0===t?void 0:t.PassiveControlDefaults)||void 0===i?void 0:i.Enabled))}effectivePassiveStrategy(e){var t,i;return(null==e?void 0:e.PassiveStrategy)||(null===(i=null===(t=this.schedule)||void 0===t?void 0:t.PassiveControlDefaults)||void 0===i?void 0:i.Strategy)||"modulating"}enableScheduledPassiveControl(e){var t,i,s,a,o,r,n;if(this.schedule){e.PassiveScheduled=!0,null!==(t=e.UpperSetpoint)&&void 0!==t||(e.UpperSetpoint=e.Setpoint),this.schedule.PassiveRange=!0,null!==(i=(o=this.schedule).PassiveRangeType)&&void 0!==i||(o.PassiveRangeType="scheduled"),null!==(s=(r=this.schedule).MinUpperSetpoint)&&void 0!==s||(r.MinUpperSetpoint=5),null!==(a=(n=this.schedule).MaxUpperSetpoint)&&void 0!==a||(n.MaxUpperSetpoint=30),this.schedule.PassiveControl=!0;for(const e of this.schedule.ScheduleData)for(const t of e.slots)t.PassiveScheduled=Boolean(t.PassiveScheduled)}}updateScheduledPassiveControl(e){const t=this.activeSlot();if(!t||!this.schedule||!this.supportsScheduledPassiveControl)return;const i="off"===e?this.effectivePassiveStrategy(t):e;this.enableScheduledPassiveControl(t),t.PassiveMode="off"!==e,t.PassiveStrategy=i,this.dispatchEvent(new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}})),this.requestUpdate()}scheduledPassiveOffTemperature(e){var t;return"temperature_limiter"===e.PassiveStrategy?e.Setpoint:null!==(t=e.UpperSetpoint)&&void 0!==t?t:e.Setpoint}get canAddPeriod(){var e;if(!this.editMode||!this._activeDay||this._activeSlot<-1)return!1;const t=null===(e=this.schedule)||void 0===e?void 0:e.ScheduleData.find(e=>e.day===this._activeDay);return Boolean(t&&t.slots.length<8)}get canDeletePeriod(){return Boolean(this.editMode&&this._activeDay&&this._activeSlot>=0)}addPeriod(){this.canAddPeriod&&this._addSlot()}deletePeriod(){this.canDeletePeriod&&this._removeSlot()}updated(){this.dispatchEvent(new CustomEvent("period-state",{detail:{canAdd:this.canAddPeriod,canDelete:this.canDeletePeriod}}))}render(){const e=parseFloat(getComputedStyle(this).getPropertyValue("width"));return this._show_short_days=e<500,this.hass&&this.config&&this.suntimes&&this.schedule?B`
            <div class = "slots-wrapper">
                ${Ee.map(e=>this.renderDay(this.schedule.ScheduleData.filter(t=>t.day==e)[0]?this.schedule.ScheduleData.filter(t=>t.day==e)[0]:{day:e,slots:[]}))}
                <div class="wrapper" style="display:flex; height:28px;">
                    <div class="day  ${this._show_short_days?"short":""}">&nbsp;</div>
                        <wiser-time-bar style="width:100%"
                            .hass=${this.hass}
                            ></wiser-time-bar>
                    </div>
                </div>
            </div>
            ${this.editMode?B`
                    <div class="schedule-editor-area ${this._show_short_days?"short":""}">
                      ${this.renderSelectedPeriod()}
                    </div>
                  `:null}
            ${this.editMode?this.renderCopyDay():null}
            ${this._dragGhost?B`<div
                    class="period-drag-ghost ${this._dragGhost.valid?"valid":""}"
                    style="left:${this._dragGhost.left}px; top:${this._dragGhost.top}px; width:${this._dragGhost.width}px; height:${this._dragGhost.height}px; background:${this._dragGhost.background}; color:${this._dragGhost.colour};"
                    aria-hidden="true"
                  >
                    ${this._dragGhost.label}
                  </div>`:""}
        `:B``}renderDay(e){return B`
      <div class="wrapper">
        ${this.computeDayLabel(e.day)}
        <div class="outer ${this._dropDay===e.day?"drop-target":""}" id="${e.day}">
          <div class="wrapper ${this.editMode||this.editable?"selectable":""}">
            ${e.slots.length>0?e.slots.map((t,i)=>this.renderSlot(t,i,e)):this.renderEmptySlot({Time:"23:59",Setpoint:"0",SpecialTime:""},-1,e,!0)}
          </div>
        </div>
      </div>
    `}renderEmptySlot(e,t,i,s=!1){const a="00:00",o=e.Time,r=pi(i,t,this.schedule),n=ui(i,this.schedule),l=(null==n?void 0:n.PassiveScheduled)&&!n.PassiveMode?this.scheduledPassiveOffTemperature(n):r,d=this.computeTemperatureRangeLabel(Object.assign(Object.assign({},e),{Setpoint:String(l),UpperSetpoint:null==n?void 0:n.UpperSetpoint,PassiveScheduled:null==n?void 0:n.PassiveScheduled,PassiveMode:null==n?void 0:n.PassiveMode,PassiveStrategy:null==n?void 0:n.PassiveStrategy})),c=parseFloat(getComputedStyle(this).getPropertyValue("width")),h=!this.config.theme_colors&&["Lighting","Shutters"].includes(this.schedule_type)&&0===Number(r)&&!this.hasCustomInactiveLevelColor(),u=this.config.theme_colors?"rgba(var(--rgb-primary-color), 0.7)":h?"var(--secondary-background-color, #eeeeee)":"rgba("+di(this,this.schedule_type,this.colourSetpoint(l),this.isNativeHotWaterTimer(),this.config)+")",p=this.config.theme_colors||h?"var(--primary-text-color)":this.contrastColour(u),m=(mi(o)-mi(a))/be*100,g=this.localize("wiser.labels.start")+" - "+a+"\n"+this.localize("wiser.labels.end")+" - "+o+"\n"+this.localize("wiser.labels.setting")+" - "+d+this.passiveControlTitle(n),v=m/100*c<35?"setpoint rotate":"setpoint";return B`
      <div
        id=${i.day+"|-1"}
        class="slot previous ${this.editMode&&s?"selectable":null} ${this._activeSlot==t&&this._activeDay==i.day?"selected":null} ${this.config.theme_colors?"theme-colors":null} ${h?"inactive-level":null}"
        style="width:${Math.floor(1e3*m)/1e3}%; background:${u}; --slot-label-color:${p};"
        title="${g}"
        @click=${s?this._slotClick:null}
        slot="${-1}"
      >
        <div class="slotoverlay previous">
          <span class="${v}">${d}</span>
        </div>
      </div>
    `}renderSlot(e,t,i){const s=e.Time,a=hi(i,t),o=e.PassiveScheduled&&!e.PassiveMode?this.scheduledPassiveOffTemperature(e):e.Setpoint,r=(mi(a)-mi(s))/be*100,n=!this.config.theme_colors&&["Lighting","Shutters"].includes(this.schedule_type)&&0===Number(o)&&!this.hasCustomInactiveLevelColor(),l=this.config.theme_colors?"rgba(var(--rgb-primary-color), 0.7)":n?"var(--secondary-background-color, #eeeeee)":"rgba("+di(this,this.schedule_type,this.colourSetpoint(o),this.isNativeHotWaterTimer(),this.config)+")",d=this.config.theme_colors||n?"var(--primary-text-color)":this.contrastColour(l),c=this._activeSlot==t&&this._activeDay==i.day,h=this.editMode||this.editable,u=this.editMode&&this._activeDay===i.day&&(t===this._activeSlot||t===this._activeSlot+1),p=c&&t<i.slots.length-1&&!De.includes(e.SpecialTime)&&!De.includes(i.slots[t+1].SpecialTime),m=r/100*parseFloat(getComputedStyle(this).getPropertyValue("width"))<35?"setpoint rotate":"setpoint",g=this.computeTemperatureRangeLabel(e),v=this.localize("wiser.labels.start")+" - "+(e.SpecialTime?e.SpecialTime+" ("+s+")":s)+"\n"+this.localize("wiser.labels.end")+" - "+a+"\n"+this.localize("wiser.labels.setting")+" - "+g+this.passiveControlTitle(e);return B`
      ${0==t&&"00:00"!=s&&"0:00"!=s?this.renderEmptySlot(e,-1,i,!1):""}
      <div
        id=${i.day+"|"+t}
        class="slot ${h?"selectable":null} ${c?"selected":null} ${p?"movable":null} ${n?"inactive-level":null}"
        style="width:${Math.floor(1e3*r)/1e3}%; background:${l}; --slot-label-color:${d};"
        title="${v}"
        @click=${h?this._slotClick:null}
        @pointerdown=${p?e=>this._handleSlotPointerStart(e,i,t):null}
        slot="${t}"
      >
        <div class="slotoverlay ${h?"selectable":null}">
          <span class="${m}">${g}</span>
        </div>
        ${De.includes(e.SpecialTime)&&!u?this.renderSpecialTimeMarker(e.SpecialTime):""}
        ${c?B`
                ${Ri(i.slots[t].Time)>0?this.renderBoundaryHandle(i,t,!1):""}
                ${t<i.slots.length-1?this.renderBoundaryHandle(i,t+1,!0):""}
              `:""}
      </div>
    `}renderBoundaryHandle(e,t,i){var s;const a=null===(s=e.slots[t])||void 0===s?void 0:s.SpecialTime;return De.includes(a)?this.renderTooltip(e,t,i):B`
      <div
        class=${i?"handle end-handle":"handle"}
        data-boundary=${t}
        @click=${e=>e.stopPropagation()}
        @pointerdown=${this._handlePointerStart}
      >
        <div class="button-holder">
          <ha-icon-button
            class="time-handle"
            .label=${i?"Adjust end time":"Adjust start time"}
            .path=${"M18.17,12L15,8.83L16.41,7.41L21,12L16.41,16.58L15,15.17L18.17,12M5.83,12L9,15.17L7.59,16.59L3,12L7.59,7.42L9,8.83L5.83,12Z"}
            @click=${e=>e.stopPropagation()}
          ></ha-icon-button>
        </div>
      </div>
      ${this.renderTooltip(e,t,i)}
    `}renderSpecialTimeMarker(e){const t=this.localize(`wiser.labels.${e.toLowerCase()}`);return B`<span class="special-time-marker" role="img" aria-label=${t} title=${t}>
      <ha-icon
        icon="hass:${e===De[0]?"weather-sunny":"weather-night"}"
        aria-hidden="true"
      ></ha-icon>
    </span>`}contrastColour(e){var t;const i=null===(t=e.match(/[\d.]+/g))||void 0===t?void 0:t.slice(0,3).map(Number);if(!i||i.length<3)return"var(--primary-text-color)";const[s,a,o]=i.map(e=>{const t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)});return.2126*s+.7152*a+.0722*o>.42?"#1c1c1c":"#ffffff"}activeSlot(){var e,t;if(this._activeDay&&!(this._activeSlot<0))return null===(t=null===(e=this.schedule)||void 0===e?void 0:e.ScheduleData.find(e=>e.day===this._activeDay))||void 0===t?void 0:t.slots[this._activeSlot]}presetOption(e){var t,i;const s=String(e).toLocaleLowerCase();return null===(i=null===(t=this.schedule)||void 0===t?void 0:t.PresetOptions)||void 0===i?void 0:i.find(e=>e.name.toLocaleLowerCase()===s)}setpointTemperature(e){var t,i;return null!==(i=null===(t=this.presetOption(e))||void 0===t?void 0:t.temperature)&&void 0!==i?i:Number(e)}colourSetpoint(e){var t,i;return String(null!==(i=null===(t=this.presetOption(e))||void 0===t?void 0:t.temperature)&&void 0!==i?i:e)}isNativeHotWaterTimer(){var e,t,i;return"OnOff"===this.scheduleTypeKey&&(1e3===Math.abs(Number(null===(e=this.schedule)||void 0===e?void 0:e.Id))||"hotwater"===(null===(i=null===(t=this.schedule)||void 0===t?void 0:t.SubType)||void 0===i?void 0:i.toLowerCase()))}hasCustomInactiveLevelColor(){var e,t;return oi(("Lighting"===this.scheduleTypeKey?null===(e=this.config)||void 0===e?void 0:e.lighting_off_color:null===(t=this.config)||void 0===t?void 0:t.shutter_closed_color)||"")}activePeriodLabel(){var e;const t=null===(e=this.schedule)||void 0===e?void 0:e.ScheduleData.find(e=>e.day===this._activeDay),i=this.activeSlot();if(!t||!i)return"";return`${ls(ds(Vi(Ri(i.Time))),gi(this.hass))}–${ls(ds(Vi(Ri(hi(t,this._activeSlot)))),gi(this.hass))}`}renderSelectedPeriod(){const e=this._activeSlot>=0;return B`
      <section
        class="selected-period ${e?"":"disabled"}"
        aria-label=${this.localize("wiser.labels.selected_period")}
        aria-disabled=${!e}
      >
        <div class="selected-period-header">
          <div>
            <h3>${this.localize("wiser.labels.selected_period")}</h3>
            <span>${this.activePeriodLabel()||" "}</span>
          </div>
        </div>
        <div class="selected-period-controls">
          ${ze.includes(this.schedule_type)?this.renderSpecialTimeButtons():null}
          ${this.renderScheduledPassivePeriodControl()} ${this.renderSetPointControl()}
        </div>
      </section>
    `}renderScheduledPassivePeriodControl(){if(!this.supportsScheduledPassiveControl)return null;const e=this.activeSlot(),t=this.effectivePassiveMode(e),i=this.effectivePassiveStrategy(e),s=t?i:"off";return B`
      <div class="editor-control-row state-control-row passive-strategy-row">
        <div class="section-header" aria-disabled=${!e}>${this.localize("wiser.heating.passive")}</div>
        <div
          class="control-content special-times passive-strategy-controls"
          role="radiogroup"
          aria-label=${this.localize("wiser.heating.passive")}
        >
          ${["off","modulating","temperature_limiter"].map(t=>B`<ha-button
                class=${s===t?"selected":""}
                appearance="plain"
                aria-pressed=${s===t}
                .disabled=${!e}
                @click=${()=>this.updateScheduledPassiveControl(t)}
              >
                ${"off"===t?this.localize("wiser.heating.off"):this.localize(`wiser.heating.strategy_${t}`)}
              </ha-button>`)}
        </div>
      </div>
    `}renderSpecialTimeButtons(){var e;const t=this._activeDay?this.schedule.ScheduleData.find(e=>e.day===this._activeDay):null,i=null==t?void 0:t.slots[this._activeSlot],s=null==t?void 0:t.slots[this._activeSlot+1],a="Sunrise"===(null==i?void 0:i.SpecialTime),o="Sunset"===(null===(e=s||i)||void 0===e?void 0:e.SpecialTime),r=!a&&!o;return B`
      <div class="editor-control-row">
        <div class="section-header" aria-disabled=${!i}>${this.localize("wiser.labels.time")}</div>
        <div
          class="control-content special-times"
          role="group"
          aria-label=${this.localize("wiser.labels.special_time")}
        >
          <ha-button
            id="fixed"
            class=${r?"selected":""}
            appearance="plain"
            @click=${this._setSpecialTime}
            .disabled=${!i}
          >
            ${this.localize("wiser.labels.fixed")}
          </ha-button>
          <ha-button
            id="sunrise"
            class=${a?"selected":""}
            appearance="plain"
            @click=${this._setSpecialTime}
            .disabled=${!i}
          >
            ${this.localize("wiser.labels.sunrise")}
          </ha-button>
          <ha-button
            id="sunset"
            class=${o?"selected":""}
            appearance="plain"
            @click=${this._setSpecialTime}
            .disabled=${!i}
          >
            ${this.localize("wiser.labels.sunset")}
          </ha-button>
        </div>
      </div>
    `}renderSetPointControl(){var e,t,i,s,a,o,r,n,l,d,c;let h={};if(this.editMode){this.schedule.ScheduleData.filter(e=>e.day==this._activeDay).length>0&&(h=this._activeDay?this.schedule.ScheduleData.filter(e=>e.day==this._activeDay)[0].slots:{});const u=this.scheduleTypeKey;if(["Heating","HotWater"].includes(u)){const p="HotWater"===u,m=this._activeSlot>=0?h[this._activeSlot]:void 0,g=Boolean((null==m?void 0:m.PassiveScheduled)&&!m.PassiveMode),v=m?g?this.scheduledPassiveOffTemperature(m):m.Setpoint:0,_=p?this.presetOption(v):void 0,y=p&&null!==(t=null===(e=this.schedule)||void 0===e?void 0:e.PresetOptions)&&void 0!==t?t:[];return B`
          ${y.length?B`
                  <div class="editor-control-row preset-control-row">
                    <div class="section-header" aria-disabled=${this._activeSlot<0}>
                      ${this.localize("wiser.labels.preset")}
                    </div>
                    <div
                      class="control-content preset-controls"
                      role="radiogroup"
                      aria-label=${this.localize("wiser.labels.preset")}
                    >
                      <label class="preset-choice">
                        <span>${this.localize("wiser.labels.custom_temperature")}</span>
                        <input
                          type="radio"
                          name="scheduled-hot-water-preset"
                          .checked=${this._activeSlot>=0&&!_}
                          .disabled=${this._activeSlot<0}
                          @change=${()=>this._updateSetPoint(this.setpointTemperature(v))}
                        />
                      </label>
                      ${y.map(e=>B`
                          <label class="preset-choice">
                            <ha-icon icon=${e.icon}></ha-icon>
                            <span>${e.name}</span>
                            <input
                              type="radio"
                              name="scheduled-hot-water-preset"
                              value=${e.name}
                              .checked=${(null==_?void 0:_.name)===e.name}
                              .disabled=${this._activeSlot<0}
                              @change=${()=>this._updateSetPoint(e.name)}
                            />
                          </label>
                        `)}
                    </div>
                  </div>
                `:""}
          <div class="editor-control-row heating-control-row">
            <div class="section-header" aria-disabled=${this._activeSlot<0}>
              ${this.passiveTemperatureRange&&!g?this.localize("wiser.labels.lower_temperature"):this.localize("wiser.labels.temperature")}
            </div>
            <div class="control-content temperature-input">
              ${p?"":B`<button
                      type="button"
                      aria-label=${this.localize("wiser.editor.frost_protection")}
                      class="set-off-button"
                      .disabled=${this._activeSlot<0}
                      @click=${()=>g?this._updateScheduledOffTemperature(-20):this._updateSetPoint("-20")}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${qi}></path></svg>
                    </button>`}
              <wiser-variable-slider
                min=${p?null!==(s=null===(i=this.schedule)||void 0===i?void 0:i.MinSetpoint)&&void 0!==s?s:35:5}
                max=${p?null!==(o=null===(a=this.schedule)||void 0===a?void 0:a.MaxSetpoint)&&void 0!==o?o:55:30}
                step="0.5"
                value=${this._activeSlot>=0?this.setpointTemperature(v):0}
                unit="°C"
                .label=${this.localize("wiser.labels.temperature")}
                .optional=${!1}
                .disabled=${this._activeSlot<0}
                .deferChange=${!0}
                @value-input=${e=>{g?this._previewScheduledOffTemperature(Number(e.detail.value)):this._previewSetPoint(Number(e.detail.value))}}
                @value-changed=${e=>{g?this._updateScheduledOffTemperature(Number(e.detail.value)):this._updateSetPoint(Number(e.detail.value))}}
              >
              </wiser-variable-slider>
            </div>
          </div>
          ${this.passiveTemperatureRange&&!g?B`
                  <div class="editor-control-row heating-control-row">
                    <div class="section-header" aria-disabled=${this._activeSlot<0}>
                      ${this.localize("wiser.labels.upper_temperature")}
                    </div>
                    <div class="control-content temperature-input">
                      <button
                        type="button"
                        class="set-off-button slider-leading-spacer"
                        disabled
                        aria-hidden="true"
                        tabindex="-1"
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${qi}></path></svg>
                      </button>
                      <wiser-variable-slider
                        min=${null!==(n=null===(r=this.schedule)||void 0===r?void 0:r.MinUpperSetpoint)&&void 0!==n?n:5}
                        max=${null!==(d=null===(l=this.schedule)||void 0===l?void 0:l.MaxUpperSetpoint)&&void 0!==d?d:30}
                        step="0.5"
                        value=${this._activeSlot>=0?Number(null!==(c=h[this._activeSlot].UpperSetpoint)&&void 0!==c?c:18):0}
                        unit="°C"
                        .label=${this.localize("wiser.labels.upper_temperature")}
                        .optional=${!1}
                        .disabled=${this._activeSlot<0}
                        .deferChange=${!0}
                        @value-input=${e=>{this._previewUpperSetPoint(Number(e.detail.value))}}
                        @value-changed=${e=>{this._updateUpperSetPoint(Number(e.detail.value))}}
                      >
                      </wiser-variable-slider>
                    </div>
                  </div>
                `:""}
        `}return"OnOff"===u?B`
          <div class="editor-control-row state-control-row">
            <div class="section-header" aria-disabled=${this._activeSlot<0}>
              ${this.localize("wiser.labels.state")}
            </div>
            <div
              class="control-content state-controls"
              role="radiogroup"
              aria-label=${this.localize("wiser.labels.state")}
            >
              ${["Off","On"].map(e=>B`
                  <label class="state-choice">
                    <span>${this.localize("wiser.labels."+e.toLowerCase())}</span>
                    <input
                      type="radio"
                      name="scheduled-state"
                      value=${e}
                      .checked=${this._activeSlot>=0&&h[this._activeSlot].Setpoint===e}
                      .disabled=${this._activeSlot<0}
                      @change=${()=>this._updateSetPoint(e)}
                    />
                  </label>
                `)}
            </div>
          </div>
        `:["Lighting","Shutters"].includes(u)?B`
          <div class="editor-control-row level-control-row">
            <div class="section-header" aria-disabled=${this._activeSlot<0}>
              ${this.localize("wiser.labels.level")}
            </div>
            <div class="control-content level-control">
              <wiser-variable-slider
                min="0"
                max="100"
                step="1"
                value=${this._activeSlot>=0?parseFloat(h[this._activeSlot].Setpoint):0}
                unit="%"
                .label=${this.localize("wiser.labels.level")}
                .minLabel=${"Shutters"===u?this.localize("wiser.labels.closed"):""}
                .maxLabel=${"Shutters"===u?this.localize("wiser.labels.open"):""}
                .optional=${!1}
                .disabled=${this._activeSlot<0}
                @value-changed=${e=>this._updateSetPoint(Number(e.detail.value))}
              ></wiser-variable-slider>
            </div>
          </div>
        `:B``}return B``}renderCopyDay(){return B`
      <div class="copy-section ${this.compactCopyPlacement?"compact":""}">
        <div>
          <div class="section-header" aria-disabled=${!this._activeDay}>
            ${this._activeDay?this.localize("wiser.actions.copy")+" "+this.localize("wiser.days."+this._activeDay.toLowerCase())+" "+this.localize("wiser.labels.to"):this.localize("wiser.actions.copy")+" "+this.localize("wiser.labels.to")}
          </div>
          <div class="copy-options">
            ${Ee.concat(Ce).concat("All").filter(e=>e!==this._activeDay).map(e=>this.renderCopyToButton(e))}
          </div>
        </div>
      </div>
    `}renderCopyToButton(e){return B`
      <ha-button
        appearance="plain"
        id=${e}
        @click=${this._copyDay}
        .disabled=${this._activeDay==e||!this._activeDay}
      >
        ${Ee.includes(e)&&this._show_short_days?this.localize("wiser.days.short."+e.toLowerCase()):this.localize("wiser.days."+e.toLowerCase())}
      </ha-button>
    `}renderTooltip(e,t,i=!1){const s=e.slots,a=De.includes(s[t].SpecialTime);return B`
      <div class=${i?"tooltip-container center end-time":"tooltip-container center"}>
        <div class="tooltip ${this._activeSlot===t?"active":""}">
          ${a?B`
                  <ha-icon
                    icon="hass:${s[t].SpecialTime==De[0]?"weather-sunny":"weather-night"}"
                  ></ha-icon>
                  ${s[t].SpecialTime}
                `:ls(ds(Vi(Ri(s[t].Time))),gi(this.hass))}
        </div>
      </div>
    `}_slotClick(e){if(this.isDragging)return;const t=e.currentTarget;if(t.id){const e=t.id.split("|")[0],i=parseInt(t.id.split("|")[1]);if(!this.editMode)return void(this.editable&&i>=0&&this.dispatchEvent(new CustomEvent("period-edit-requested",{detail:{day:e,slot:i}})));i!=this._activeSlot||e!=this._activeDay?(this._activeSlot=i,this._activeDay=e):(this._activeSlot=-99,this._activeDay="");const s=new CustomEvent("slotClicked",{detail:{day:this._activeDay,slot:this._activeSlot}});this.dispatchEvent(s)}}_copyDay(e){const t=e.currentTarget,i=JSON.stringify(this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots);Ee.includes(t.id)?this.schedule.ScheduleData[Ee.indexOf(t.id)].slots=JSON.parse(i):t.id==Ce[0]?Ae.map(e=>{this.schedule.ScheduleData[Ee.indexOf(e)].slots=JSON.parse(i)}):t.id==Ce[1]?Te.map(e=>{this.schedule.ScheduleData[Ee.indexOf(e)].slots=JSON.parse(i)}):"All"==t.id&&Ee.map(e=>{this.schedule.ScheduleData[Ee.indexOf(e)].slots=JSON.parse(i)}),this.requestUpdate()}_updateSetPoint(e){const t=this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots[this._activeSlot],i=Number(t.UpperSetpoint);this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots=Object.assign(this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots,{[this._activeSlot]:Object.assign(Object.assign({},this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots[this._activeSlot]),{Setpoint:e,UpperSetpoint:this.passiveTemperatureRange&&Number.isFinite(i)&&i<Number(e)?e:t.UpperSetpoint})});const s=new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}});this.dispatchEvent(s),this.requestUpdate()}_previewSetPoint(e){this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots[this._activeSlot].Setpoint=String(e)}_updateScheduledOffTemperature(e){const t=this.activeSlot();if(!t)return;const i=Number(e);"temperature_limiter"===t.PassiveStrategy?(t.Setpoint=String(e),-20!==i&&Number(t.UpperSetpoint)<i&&(t.UpperSetpoint=e)):(t.UpperSetpoint=e,(-20===i||Number(t.Setpoint)>i)&&(t.Setpoint=String(e))),this.dispatchEvent(new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}})),this.requestUpdate()}_previewScheduledOffTemperature(e){const t=this.activeSlot();t&&("temperature_limiter"===t.PassiveStrategy?this._previewSetPoint(e):this._previewUpperSetPoint(e))}_updateUpperSetPoint(e){const t=Number(this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots[this._activeSlot].Setpoint);this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots=Object.assign(this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots,{[this._activeSlot]:Object.assign(Object.assign({},this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots[this._activeSlot]),{Setpoint:Number(e)<t?e:t,UpperSetpoint:e})}),this.dispatchEvent(new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}})),this.requestUpdate()}_previewUpperSetPoint(e){this.schedule.ScheduleData[Ee.indexOf(this._activeDay)].slots[this._activeSlot].UpperSetpoint=e}getSunTime(e,t){var i,s;const a=t===De[0]?this.suntimes.Sunrises:this.suntimes.Sunsets;return(null===(i=a.find(t=>{var i;return(null===(i=t.day)||void 0===i?void 0:i.toLowerCase())===e.toLowerCase()}))||void 0===i?void 0:i.time)||(null===(s=a[Ee.indexOf(e)])||void 0===s?void 0:s.time)||"00:00"}convertScheduleDay(e){const t=e.slots.map(t=>De.includes(t.SpecialTime)?Object.assign(Object.assign({},t),{Time:this.getSunTime(e.day,t.SpecialTime),SpecialTime:t.SpecialTime}):Object.assign(Object.assign({},t),{Time:t.Time,SpecialTime:t.SpecialTime})).sort((e,t)=>Ri(e.Time)-Ri(t.Time)),i=new Set(t.map(e=>JSON.stringify(e))),s=Array.from(i).map(e=>JSON.parse(e));return{day:e.day,slots:s}}_setSpecialTime(e){const t=e.currentTarget.id.replace(/\w\S*/g,e=>e.charAt(0).toUpperCase()+e.substr(1).toLowerCase());if(this._activeDay&&this._activeSlot>=0){const e=Ee.indexOf(this._activeDay),i=this.schedule.ScheduleData[e],s=i.slots[this._activeSlot];if(!s)return;if("Fixed"===t)return i.slots[this._activeSlot]=Object.assign(Object.assign({},s),{SpecialTime:""}),i.slots[this._activeSlot+1]&&(i.slots[this._activeSlot+1]=Object.assign(Object.assign({},i.slots[this._activeSlot+1]),{SpecialTime:""})),this.dispatchEvent(new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}})),void this.requestUpdate();const a={Time:s.Time,Setpoint:s.Setpoint,SpecialTime:s.SpecialTime},o="Sunset"===t&&this._activeSlot===i.slots.length-1,r="Sunrise"===t||o?this._activeSlot:this._activeSlot+1,n=i.slots[r],l=Object.assign(Object.assign({},n||s),{Time:this.getSunTime(this._activeDay,t),SpecialTime:t}),d=n?i.slots.map((e,t)=>t===r?l:e):[...i.slots,l];i.slots=d.filter(e=>e===l||e.SpecialTime!==t),this.schedule.ScheduleData[e]=this.convertScheduleDay(i);const c=this.schedule.ScheduleData[e].slots,h=c.findIndex(e=>"Sunrise"===t||o?e.SpecialTime===t:e.Time===a.Time&&e.Setpoint===a.Setpoint&&e.SpecialTime===a.SpecialTime);this._activeSlot=h>=0?h:Math.min(this._activeSlot,c.length-1),this.dispatchEvent(new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}})),this.requestUpdate()}}_addSlot(){if(this._activeSlot<-1)return;const e=Ee.indexOf(this._activeDay);if(this._activeSlot<0)this.schedule.ScheduleData[e].slots=[{Time:Ui(Ri("06:00")),Setpoint:ke[this.scheduleTypeKey],UpperSetpoint:this.passiveTemperatureRange?Math.max(18,Number(ke[this.scheduleTypeKey])):void 0,SpecialTime:""}],this._activeSlot=0;else{const t=this.schedule.ScheduleData[e].slots[this._activeSlot];let i=Ri(t.Time),s=Ri(hi(this.schedule.ScheduleData[e],this._activeSlot));s<i&&(s+=be);const a=Wi(i+(s-i)/2,this.stepSize);t.SpecialTime?(i=Wi(i-Ri("01:00"),this.stepSize),this.schedule.ScheduleData[e].slots=[...this.schedule.ScheduleData[e].slots.slice(0,this._activeSlot),{Time:Ui(i),Setpoint:t.Setpoint,UpperSetpoint:t.UpperSetpoint,PassiveScheduled:t.PassiveScheduled,PassiveMode:t.PassiveMode,PassiveStrategy:t.PassiveStrategy,SpecialTime:""},...this.schedule.ScheduleData[e].slots.slice(this._activeSlot)]):(this.schedule.ScheduleData[e].slots=[...this.schedule.ScheduleData[e].slots.slice(0,this._activeSlot),{Time:Ui(i),Setpoint:t.Setpoint,UpperSetpoint:t.UpperSetpoint,PassiveScheduled:t.PassiveScheduled,PassiveMode:t.PassiveMode,PassiveStrategy:t.PassiveStrategy,SpecialTime:""},Object.assign(Object.assign({},this.schedule.ScheduleData[e].slots[this._activeSlot]),{Time:Ui(a)}),...this.schedule.ScheduleData[e].slots.slice(this._activeSlot+1)],this._activeSlot++)}const t=new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}});this.dispatchEvent(t),this.requestUpdate()}_removeSlot(){if(this._activeSlot<0)return;const e=Ee.indexOf(this._activeDay),t=this._activeSlot;this.schedule.ScheduleData[e].slots=0==t?[...this.schedule.ScheduleData[e].slots.slice(t+1)]:[...this.schedule.ScheduleData[e].slots.slice(0,t),...this.schedule.ScheduleData[e].slots.slice(t+1)],this._activeSlot==this.schedule.ScheduleData[e].slots.length&&this._activeSlot--;const i=new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}});this.dispatchEvent(i),this.requestUpdate()}_handlePointerStart(e){var t;if(0!==e.button)return;e.preventDefault(),e.stopPropagation();const i=Ee.indexOf(this._activeDay);let s=this.schedule.ScheduleData.filter(e=>e.day==this._activeDay)[0].slots;const a=e.currentTarget;let o=a;for(;!o.classList.contains("outer");)o=o.parentElement;const r=parseFloat(getComputedStyle(o).getPropertyValue("width")),n=be/(this.rangeMax-this.rangeMin)*r,l=-(-this.rangeMin/(this.rangeMax-this.rangeMin)*r)/n*be;let d=a;for(;!d.classList.contains("slot");)d=d.parentElement;const c=d,h=Number(a.dataset.boundary);if(!Number.isInteger(h)||h<0||h>=s.length)return;const u=h>0?Ri(s[h-1].Time)+60*this.stepSize:0,p=h<s.length-1?(Ri(hi(this.schedule.ScheduleData[i],h))||be)-60*this.stepSize:be-60*this.stepSize;this.isDragging=!0;const m=c.parentElement.parentElement.getBoundingClientRect(),g=e.pointerId;null===(t=a.setPointerCapture)||void 0===t||t.call(a,g);let v=e=>{if(e.pointerId!==g)return;e.preventDefault();let t=e.clientX-m.left;t>r-1&&(t=r-1),t<-18&&(t=-18);let a=Math.round(t/n*be+l);a<u&&(a=u),a>p&&(a=p),this.currentTime=a,a=Math.round(a)>=be?be:Wi(a,this.stepSize);const o=Ui(a);o!=hi(this.schedule.ScheduleData[i],h)&&(s=Object.assign(s,{[h]:Object.assign(Object.assign({},s[h]),{Time:o,SpecialTime:""})}),this.requestUpdate())};const _=e=>{var t;if(e&&e.pointerId!==g)return;window.removeEventListener("pointermove",v),window.removeEventListener("pointerup",_),window.removeEventListener("pointercancel",_),window.removeEventListener("blur",y),(null===(t=a.hasPointerCapture)||void 0===t?void 0:t.call(a,g))&&a.releasePointerCapture(g),v=()=>{},setTimeout(()=>{this.isDragging=!1},100),a.blur();const i=new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}});this.dispatchEvent(i)},y=()=>_();window.addEventListener("pointerup",_),window.addEventListener("pointercancel",_),window.addEventListener("blur",y),window.addEventListener("pointermove",v,{passive:!1})}_handleSlotPointerStart(e,t,i){var s,a,o;if(0!==e.button||i>=t.slots.length-1)return;e.preventDefault();const r=e.currentTarget,n=null===(s=r.parentElement)||void 0===s?void 0:s.parentElement;if(!n)return;const l=n.getBoundingClientRect().width,d=this.schedule.ScheduleData[Ee.indexOf(t.day)].slots,c=Ri(d[i].Time),h=Ri(d[i+1].Time),u=i>0?Ri(d[i-1].Time):60*-this.stepSize,p=i+2<d.length?Ri(d[i+2].Time):be,m=Math.max(0,u+60*this.stepSize),g=p-60*this.stepSize,v=m-c,_=g-h,y=e.pointerId,f=e.clientX,b=e.clientY,w=r.getBoundingClientRect(),x=this.getBoundingClientRect(),k=f-w.left,S=b-w.top,$=getComputedStyle(r),z=r.querySelector(".setpoint"),C={width:w.width,height:w.height,background:$.backgroundColor,colour:z?getComputedStyle(z).color:$.color,label:(null===(a=null==z?void 0:z.textContent)||void 0===a?void 0:a.trim())||""};let A=!1,T=!1;this.isDragging=!0,null===(o=r.setPointerCapture)||void 0===o||o.call(r,y);let E=e=>{var s,a,o,r,n;if(e.pointerId!==y)return;e.preventDefault();const u=null===(s=this.shadowRoot)||void 0===s?void 0:s.elementFromPoint(e.clientX,e.clientY),p=(null===(a=null==u?void 0:u.closest(".outer"))||void 0===a?void 0:a.id)||"",m=p&&p!==t.day&&Ee.includes(p)?p:"";if(m){const t=null===(o=this.shadowRoot)||void 0===o?void 0:o.querySelector(`.outer#${CSS.escape(m)}`),s=null==t?void 0:t.getBoundingClientRect();return T=!0,d[i]=Object.assign(Object.assign({},d[i]),{Time:Ui(c)}),d[i+1]=Object.assign(Object.assign({},d[i+1]),{Time:Ui(h)}),this._dropDay=m,this._dragGhost=Object.assign(Object.assign({},C),{left:e.clientX-k-x.left,top:(null!==(r=null==s?void 0:s.top)&&void 0!==r?r:e.clientY-S)-x.top,height:null!==(n=null==s?void 0:s.height)&&void 0!==n?n:C.height,valid:!0}),A=!0,void this.requestUpdate()}if(T&&p!==t.day)return this._dropDay="",this._dragGhost=Object.assign(Object.assign({},C),{left:e.clientX-k-x.left,top:e.clientY-S-x.top,valid:!1}),void this.requestUpdate();T=!1,this._dragGhost=void 0,this._dropDay&&(this._dropDay="",this.requestUpdate());const g=Wi((e.clientX-f)/l*be,this.stepSize,{wrapAround:!1,maxHours:24}),b=Math.min(_,Math.max(v,g));(0!==b||A)&&(d[i]=Object.assign(Object.assign({},d[i]),{Time:Ui(c+b),SpecialTime:""}),d[i+1]=Object.assign(Object.assign({},d[i+1]),{Time:Ui(h+b),SpecialTime:""}),A=!0,this.requestUpdate())};const D=e=>{var s;if(e&&e.pointerId!==y)return;window.removeEventListener("pointermove",E),window.removeEventListener("pointerup",D),window.removeEventListener("pointercancel",D),window.removeEventListener("blur",P),(null===(s=r.hasPointerCapture)||void 0===s?void 0:s.call(r,y))&&r.releasePointerCapture(y);const a=this._dropDay;this._dropDay="",this._dragGhost=void 0,E=()=>{},setTimeout(()=>{this.isDragging=!1},100),a?(d[i]=Object.assign(Object.assign({},d[i]),{Time:Ui(c)}),d[i+1]=Object.assign(Object.assign({},d[i+1]),{Time:Ui(h)}),this._copyPeriodToDay(t.day,i,a,c,h)):A&&this.dispatchEvent(new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}}))},P=()=>D();window.addEventListener("pointerup",D),window.addEventListener("pointercancel",D),window.addEventListener("blur",P),window.addEventListener("pointermove",E,{passive:!1})}_copyPeriodToDay(e,t,i,s,a){var o;const r=this.schedule.ScheduleData[Ee.indexOf(e)].slots[t],n=this.schedule.ScheduleData[Ee.indexOf(i)],l=[...n.slots].sort((e,t)=>Ri(e.Time)-Ri(t.Time));let d=ui(n,this.schedule);for(const e of l){if(!(Ri(e.Time)<=a))break;d=e}const c=l.filter(e=>{const t=Ri(e.Time);return t<s||t>=a});c.push(Object.assign(Object.assign(Object.assign(Object.assign({},r),{Time:Ui(s)}),this.schedule.PassiveControl?{PassiveScheduled:!0,PassiveMode:this.effectivePassiveMode(r),PassiveStrategy:this.effectivePassiveStrategy(r)}:{}),{SpecialTime:""})),a<be&&!c.some(e=>Ri(e.Time)===a)&&c.push(Object.assign(Object.assign({},d),{Time:Ui(a),Setpoint:null!==(o=null==d?void 0:d.Setpoint)&&void 0!==o?o:"Unknown",SpecialTime:""})),n.slots=c.sort((e,t)=>Ri(e.Time)-Ri(t.Time)),this.dispatchEvent(new CustomEvent("scheduleChanged",{detail:{schedule:this.schedule}})),this.requestUpdate()}computeDayLabel(e){return B`
      <div class="day  ${this._show_short_days?"short":""}">
        ${this._show_short_days?this.localize("wiser.days.short."+e.toLowerCase()):this.localize("wiser.days."+e.toLowerCase())}
      </div>
    `}computeSetpointLabel(e){var t;if("Unknown"==e)return e;const i=this.scheduleTypeKey;return"Heating"===i&&-20==e?this.localize("wiser.editor.frost_protection"):"HotWater"===i&&this.presetOption(e)?e:e+(null!==(t=Se[i])&&void 0!==t?t:"")}computeTemperatureRangeLabel(e){if(e.PassiveScheduled&&!e.PassiveMode)return this.computeSetpointLabel(this.scheduledPassiveOffTemperature(e));const t=this.computeSetpointLabel(e.Setpoint);return this.passiveTemperatureRange&&void 0!==e.UpperSetpoint?-20===Number(e.UpperSetpoint)?t:`${t}–${e.UpperSetpoint}°C`:t}passiveControlTitle(e){if(!(null==e?void 0:e.PassiveScheduled))return"";const t=e.PassiveMode?this.localize(`wiser.heating.strategy_${e.PassiveStrategy||"modulating"}`):this.localize("wiser.heating.off");return`\n${this.localize("wiser.heating.passive")} - ${t}`}static get styles(){return n`
      ${Fi}
      :host {
        display: flex;
        flex-direction: column;
        position: relative;
        max-width: 100%;
        container: schedule-editor / inline-size;
      }
      .copy-section {
        order: 3;
      }
      .slots-wrapper {
        order: 1;
      }
      .schedule-editor-area {
        order: 2;
      }
      div.outer {
        width: 100%;
        overflow: visible;
      }
      div.outer.drop-target {
        border-radius: 7px;
        outline: 3px solid var(--primary-color);
        outline-offset: 2px;
        background: color-mix(in srgb, var(--primary-color) 14%, transparent);
      }
      .period-drag-ghost {
        position: absolute;
        z-index: 1000;
        box-sizing: border-box;
        display: grid;
        place-items: center;
        overflow: hidden;
        border: 2px dashed var(--disabled-text-color);
        border-radius: 5px;
        opacity: 0.62;
        box-shadow: var(--ha-card-box-shadow, 0 4px 12px rgba(0, 0, 0, 0.3));
        font-size: calc(12px + 1pt);
        font-weight: 700;
        line-height: 1;
        pointer-events: none;
        user-select: none;
      }
      .period-drag-ghost.valid {
        border-color: var(--primary-color);
        opacity: 0.82;
      }
      div.wrapper,
      div.time-wrapper {
        white-space: nowrap;
        transition:
          width 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67),
          margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        display: flex;
      }
      div.sub-section {
        display: flex;
        justify-content: center;
        width: 100%;
      }
      .schedule-editor-area {
        box-sizing: border-box;
        width: 100%;
        margin-inline-start: 0;
      }
      .schedule-editor-area.short {
        width: 100%;
        margin-inline-start: 0;
      }
      .selected-period {
        box-sizing: border-box;
        width: min(100% - 24px, 780px);
        margin: 0 auto 14px;
        padding: 18px 22px 16px;
        border: 1px solid var(--divider-color);
        border-radius: 14px;
        background: var(--ha-card-background, var(--card-background-color));
        box-shadow: var(--ha-card-box-shadow, none);
      }
      .selected-period.disabled {
        opacity: 0.45;
      }
      .selected-period-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--divider-color);
      }
      .selected-period-controls {
        box-sizing: border-box;
        width: 100%;
        max-width: 736px;
        margin-inline: auto;
        padding-top: 2px;
      }
      .selected-period-header h3 {
        margin: 0 0 3px;
        color: var(--primary-text-color);
        font-size: var(--ha-font-size-l, 18px);
        line-height: 1.3;
      }
      .selected-period-header span {
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-m, 16px);
        line-height: 1.4;
      }
      .editor-control-row {
        display: grid;
        grid-template-columns: minmax(148px, 170px) minmax(0, 1fr);
        align-items: start;
        gap: 12px;
        width: 100%;
        padding-top: 4px;
      }
      .editor-control-row > .section-header {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        min-height: 44px;
        box-sizing: border-box;
        padding-inline: 0;
        text-align: end;
      }
      .heating-control-row > .section-header {
        transform: translateY(3px);
      }
      .level-control-row > .section-header {
        transform: translateY(-4px);
      }
      .control-content {
        min-width: 0;
      }
      .special-times,
      .state-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0;
        min-height: 44px;
      }
      .special-times {
        overflow: hidden;
        border: 1px solid var(--divider-color);
        border-radius: 12px;
        background: var(--secondary-background-color, var(--card-background-color));
      }
      .special-times ha-button {
        flex: 1 1 0;
        min-height: 46px;
        border: 0;
        border-radius: 0;
        color: var(--primary-text-color);
        background: transparent;
        --mdc-theme-primary: var(--primary-text-color);
        --ha-button-height: 46px;
      }
      .special-times ha-button:first-child {
        border-radius: 11px 0 0 11px;
      }
      .special-times ha-button + ha-button {
        border-left: 1px solid var(--divider-color);
      }
      .special-times ha-button.selected {
        color: var(--text-primary-color, #fff);
        background: var(--primary-color);
        --mdc-theme-primary: var(--text-primary-color, #fff);
        --ha-button-filled-container-color: var(--primary-color);
        --ha-button-filled-label-text-color: var(--text-primary-color, #fff);
      }
      .special-times ha-button::part(base) {
        min-height: 46px;
        border: 0;
        border-radius: 0;
        color: var(--primary-text-color);
        background: transparent;
      }
      .passive-strategy-controls ha-button::part(base) {
        padding-inline: 8px;
        white-space: normal;
      }
      .special-times ha-button.selected::part(base) {
        color: var(--text-primary-color, #fff);
        background: var(--primary-color);
      }
      .state-controls {
        gap: 20px;
      }
      .state-choice {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-height: 44px;
        cursor: pointer;
      }
      .state-choice:has(input:disabled) {
        opacity: 0.38;
        cursor: default;
      }
      .preset-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px 18px;
        min-height: 44px;
      }
      .preset-choice {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        min-height: 38px;
        cursor: pointer;
      }
      .preset-choice ha-icon {
        color: var(--primary-color);
      }
      .preset-choice:has(input:disabled) {
        opacity: 0.38;
        cursor: default;
      }
      .temperature-input {
        display: flex;
        align-items: center;
        width: 100%;
      }
      .temperature-input wiser-variable-slider,
      .level-control wiser-variable-slider {
        display: block;
        min-width: 0;
      }
      .slider-leading-spacer {
        visibility: hidden;
        pointer-events: none;
      }
      .section-header {
        color: var(--primary-text-color);
        text-transform: uppercase;
        font-weight: 500;
        font-size: calc(var(--material-small-font-size, 12px) + 1pt);
        padding: 5px 10px;
      }
      .copy-section {
        box-sizing: border-box;
        width: min(100% - 24px, 1040px);
        margin: 0 auto;
        padding-top: 2px;
      }
      .copy-section > div > .section-header {
        padding-inline: 0;
      }
      .copy-options {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .copy-options ha-button {
        border: 1px solid var(--primary-color);
        border-radius: 10px;
      }
      @container schedule-editor (min-width: 1350px) {
        .copy-section.compact {
          position: absolute;
          z-index: 4;
          bottom: calc(100% + 42px);
          right: 12px;
          left: calc(var(--wiser-schedule-picker-width, 420px) + 20px);
          width: auto;
          max-width: none;
          padding-top: 0;
        }
        .copy-section.compact .copy-options {
          flex-wrap: nowrap;
        }
        .copy-section.compact .copy-options ha-button {
          flex: 1 1 auto;
          min-width: 0;
        }
      }
      @media (max-width: 600px) {
        .copy-section,
        .copy-section.compact {
          order: 3;
        }
        .schedule-editor-area,
        .schedule-editor-area.short {
          width: 100%;
          margin-inline-start: 0;
        }
        .selected-period {
          width: 100%;
          padding: 14px 12px;
        }
        .selected-period-controls {
          max-width: none;
        }
        .editor-control-row {
          grid-template-columns: minmax(0, 1fr);
          gap: 4px;
        }
        .editor-control-row > .section-header {
          justify-content: flex-start;
          min-height: 28px;
          text-align: start;
        }
        .special-times {
          width: 100%;
          flex-wrap: nowrap;
          gap: 0;
        }
        .special-times ha-button,
        .special-times ha-button:first-child,
        .special-times ha-button:last-child {
          flex: 1 1 0;
          border: 0;
        }
        .special-times ha-button + ha-button {
          border-top: 0;
          border-left: 1px solid var(--divider-color);
        }
        .heating-control-row > .section-header,
        .level-control-row > .section-header {
          display: none;
        }
        .state-control-row {
          grid-template-columns: minmax(72px, 88px) minmax(0, 1fr);
          gap: 8px;
        }
        .state-control-row > .section-header {
          justify-content: flex-end;
          min-height: 44px;
          text-align: end;
        }
        .passive-strategy-row > .section-header {
          display: none;
        }
        .passive-strategy-controls {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          align-items: stretch;
          width: 100%;
        }
        .passive-strategy-controls ha-button {
          display: block;
          width: 100%;
          height: 56px;
          min-width: 0;
          --ha-button-height: 56px;
        }
      }
      .slot {
        float: left;
        background: rgba(var(--rgb-primary-color), 0.7);
        height: 60px;
        box-sizing: border-box;
        transition: background 0.1s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        position: relative;
        height: 40px;
        line-height: 40px;
        font-size: calc(10px + 1pt);
        text-align: center;
      }
      .slot:first-child {
        border-radius: 5px 0 0 5px;
      }
      .slot:last-child {
        border-radius: 0 5px 5px 0;
      }
      .slot:only-child {
        border-radius: 5px;
      }
      .slot.previous {
        cursor: default;
      }
      .slot.selected {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
      }
      .slot.selected.movable,
      .slot.selected.movable .slotoverlay {
        cursor: grab;
        touch-action: none;
        user-select: none;
      }
      .slot.selected.movable:active,
      .slot.selected.movable:active .slotoverlay {
        cursor: grabbing;
      }
      .setpoint {
        z-index: 3;
        position: relative;
        text-align: center;
      }
      .slotoverlay {
        position: absolute;
        display: hidden;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        /*background-color: rgba(0,0,0,0.5);*/
        z-index: 2;
      }
      div.slot.selectable {
        cursor: pointer;
      }

      .previous {
        display: block;
        background: repeating-linear-gradient(
          135deg,
          rgba(0, 0, 0, 0),
          rgba(0, 0, 0, 0) 7px,
          rgba(255, 255, 255, 0.12) 7px,
          rgba(255, 255, 255, 0.12) 12px
        );
        border-radius: 5px 0 0 5px;
      }
      .previous.selected {
        border: 2px solid var(--primary-color);
      }
      .previous.selected.theme-colors {
        border: 2px solid var(--warning-color);
      }
      .wrapper.selectable .slot:hover {
        background: rgba(var(--rgb-primary-color), 0.85);
      }
      .wrapper.selectable .slot.inactive-level:hover {
        background: var(--secondary-background-color, #eeeeee);
      }
      .slot:not(:first-child) {
        border-left: 1px solid var(--card-background-color);
      }
      .slot.active {
        background: rgba(var(--rgb-accent-color), 0.7);
      }
      .slot.noborder {
        border: none;
      }
      .wrapper.selectable .slot.active:hover {
        background: rgba(var(--rgb-accent-color), 0.85);
      }
      .wrapper .day.short {
        max-width: 50px;
      }
      .wrapper .day {
        line-height: 42px;
        float: left;
        width: 20%;
        max-width: 100px;
      }
      .wrapper .schedule {
        position: relative;
        width: 100%;
        height: 40px;
        border-radius: 5px;
        overflow: auto;
        margin-bottom: 2px;
        display: flex;
      }
      .setpoint.rotate {
        z-index: 3;
        transform: rotate(-90deg);
        position: absolute;
        top: 20px;
        height: 0px !important;
        width: 100%;
        overflow: visible !important;
      }
      div.time-wrapper div {
        float: left;
        display: flex;
        position: relative;
        height: 25px;
        line-height: 25px;
        font-size: calc(12px + 1pt);
        text-align: center;
        align-content: center;
        align-items: center;
        justify-content: center;
      }
      div.time-wrapper div.time:before {
        content: ' ';
        background: var(--disabled-text-color);
        position: absolute;
        left: 0px;
        top: 0px;
        width: 1px;
        height: 5px;
        margin-left: 50%;
        margin-top: 0px;
      }
      .slot span {
        font-size: calc(12px + 1pt);
        color: var(--slot-label-color, var(--text-primary-color));
        font-weight: 700;
        height: 100%;
        display: flex;
        align-content: center;
        align-items: center;
        justify-content: center;
        transition: margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        word-break: nowrap;
        white-space: normal;
        overflow: hidden;
        line-height: 1em;
      }
      div.handle {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 36px;
        transform: translateX(-50%);
        display: grid;
        place-items: center;
        z-index: 5;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      div.handle.end-handle {
        left: 100%;
      }
      div.tooltip-container.end-time {
        left: 100%;
      }
      div.button-holder {
        line-height: 0;
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        border-radius: 50%;
        width: 32px;
        height: 32px;
        display: grid;
        place-items: center;
      }
      ha-icon-button.time-handle {
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        --ha-button-height: 32px;
        --wa-form-control-height: 32px;
        --ha-icon-button-padding-inline: 0px;
        --mdc-icon-button-size: 32px;
        --mdc-icon-size: 24px;
        --ha-icon-button-size: 32px;
        width: 32px;
        height: 32px;
        margin: 0;
        padding: 0;
        color: var(--primary-color);
        cursor: ew-resize;
        touch-action: none;
        pointer-events: none;
      }
      .slot .special-time-marker {
        position: absolute;
        z-index: 4;
        top: 0;
        bottom: 0;
        left: -1px;
        width: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        transform: translateX(-50%);
        line-height: 0;
        --primary-color: var(--primary-text-color);
        color: var(--primary-text-color);
        filter: drop-shadow(0 0 1px var(--card-background-color));
        pointer-events: none;
      }
      .slot .special-time-marker ha-icon {
        display: block;
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        color: var(--primary-text-color) !important;
      }
      div.tooltip-container {
        position: absolute;
        margin-top: 0;
        margin-left: -40px;
        width: 80px;
        height: 0px;
        text-align: center;
        line-height: 35px;
        z-index: 3;
        top: -48px;
      }

      div.tooltip-container.visible {
        display: block;
      }
      div.tooltip-container.left {
        margin-left: -80px;
        text-align: right;
      }
      div.tooltip-container.right {
        margin-left: 0px;
        text-align: left;
      }
      div.tooltip {
        display: inline-flex;
        margin: 0px auto;
        border-radius: 5px;
        color: var(--text-primary-color);
        font-size: calc(18px + 1pt);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        padding: 4px 10px;
        text-align: center;
        line-height: 28px;
        z-index: 5;
        transition: all 0.1s ease-in;
        transform-origin: center bottom;
        --tooltip-color: var(--primary-color);
        background: var(--primary-color);
      }
      div.tooltip.active {
        --tooltip-color: rgba(var(--rgb-accent-color), 0.7);
      }
      div.tooltip-container.left div.tooltip {
        transform-origin: right bottom;
      }
      div.tooltip-container.right div.tooltip {
        transform-origin: left bottom;
      }
      div.tooltip-container.center div.tooltip:before {
        content: ' ';
        width: 0px;
        height: 0px;
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-top: 10px solid var(--primary-color);
        position: absolute;
        margin-top: 36px;
        margin-left: calc(50% - 6px);
        top: 0px;
        left: 0px;
      }
      div.tooltip-container.left div.tooltip:before {
        content: ' ';
        border-top: 10px solid transparent;
        border-bottom: 10px solid transparent;
        border-right: 8px solid var(--tooltip-color);
        opacity: 1;
        position: absolute;
        margin-top: 15px;
        margin-left: calc(100% - 8px);
        left: 0px;
        top: 0px;
        width: 0px;
        height: 0px;
      }
      div.tooltip-container.right div.tooltip:before {
        content: ' ';
        border-top: 10px solid transparent;
        border-bottom: 10px solid transparent;
        border-left: 8px solid var(--tooltip-color);
        opacity: 1;
        position: absolute;
        margin-top: 15px;
        margin-left: 0px;
        left: 0px;
        top: 0px;
        width: 0px;
        height: 0px;
      }
      div.tooltip ha-icon {
        --mdc-icon-size: 18px;
      }

      mwc-button.state-button {
        padding: 0px 10px;
        margin: 0 2px;
        max-width: 100px;
      }

      mwc-button.warning {
        --mdc-theme-primary: var(--error-color);
      }
      mwc-button.warning .mdc-button .mdc-button__label {
        color: var(--primary-text-color);
      }
      mwc-button.right {
        float: right;
      }
      ha-icon-button {
        --mdc-icon-button-size: 36px;
        margin-top: -6px;
        margin-left: -6px;
      }
      @keyframes fadeIn {
        99% {
          visibility: hidden;
        }
        100% {
          visibility: visible;
        }
      }

      mwc-button ha-icon {
        margin-right: 2px;
      }
      mwc-button.active {
        background: var(--primary-color);
        --mdc-theme-primary: var(--text-primary-color);
        border-radius: 4px;
      }
      ha-icon-button.set-off-button {
        margin-left: 0px;
      }
      .sub-heading {
        padding: 0px 10px 0px 10px;
        font-weight: 500;
      }
      .section-header[aria-disabled='true'] {
        color: var(--disabled-text-color);
      }
    `}};e([me({attribute:!1})],us.prototype,"hass",void 0),e([me({attribute:!1})],us.prototype,"config",void 0),e([me({attribute:!1})],us.prototype,"schedule",void 0),e([me({attribute:!1})],us.prototype,"suntimes",void 0),e([me({attribute:!1})],us.prototype,"editMode",void 0),e([me({attribute:!1})],us.prototype,"editable",void 0),e([me({attribute:!1})],us.prototype,"compactCopyPlacement",void 0),e([ge()],us.prototype,"_activeSlot",void 0),e([ge()],us.prototype,"_activeDay",void 0),e([ge()],us.prototype,"_show_short_days",void 0),e([ge()],us.prototype,"_dropDay",void 0),e([ge()],us.prototype,"_dragGhost",void 0),e([ge()],us.prototype,"rangeMin",void 0),e([ge()],us.prototype,"rangeMax",void 0),e([ge()],us.prototype,"stepSize",void 0),us=e([t("wiser-schedule-slot-editor")],us);let ps=class extends ce{async showDialog(e){this._params=e,await this.updateComplete}async closeDialog(){this._params=void 0}render(){var e;return this._params?B`
      <ha-dialog
        open
        header-title=${this._params.title||this.hass.localize("state_badge.default.error")}
        .heading=${this._params.title||this.hass.localize("state_badge.default.error")}
        @closed=${this.closeDialog}
        @close-dialog=${this.closeDialog}
      >
        <div class="wrapper">${this._params.error||""}</div>
        <div
          class="actions"
          slot=${"headerTitle"in((null===(e=customElements.get("ha-dialog"))||void 0===e?void 0:e.prototype)||{})?"footer":K}
        >
          <ha-button @click=${this.closeDialog}>${this.hass.localize("ui.dialogs.generic.ok")}</ha-button>
        </div>
      </ha-dialog>
    `:B``}static get styles(){return n`
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 16px;
      }
      div.wrapper {
        color: var(--primary-text-color);
      }
    `}};e([me({attribute:!1})],ps.prototype,"hass",void 0),e([ge()],ps.prototype,"_params",void 0),ps=e([t("wiser-dialog-error")],ps);var ms=Object.freeze({__proto__:null,get DialogError(){return ps}});let gs=class extends(vi(ce)){constructor(){var e;super(...arguments),this.schedule_id=0,this.use_heat_colors=!0,this.embedded=!1,this.assignmentSelection=[],this.assigningDevices=!1,this.rooms=[],this.entities=[],this.editMode=!1,this._current_user=null===(e=this.hass)||void 0===e?void 0:e.user,this._assigning_in_progress=0,this._save_in_progress=!1,this._delete_in_progress=!1,this._saveError="",this._undoHistory=[],this._redoHistory=[],this._canAddPeriod=!1,this._canDeletePeriod=!1,this.stepSize=5}localize(e,t="",i=""){return Ct(this.hass,e,t,i)}isFixedSchedule(e=this.schedule){return Boolean(e&&(1e3===Math.abs(Number(e.Id))||"hotwater"===e.Type.toLowerCase()))}async initialise(){return await this._isComponentLoaded()&&(this.component_loaded=!0,await this.loadData()),!0}hassSubscribe(){return this.initialise(),[this.hass.connection.subscribeMessage(e=>this.handleUpdate(e),{type:"wiser_updated"})]}async handleUpdate(e){this.assigningDevices||this._save_in_progress||this.config.hub&&e.hub!=this.config.hub||"wiser_updated"!=e.event||await this.loadData()}async _isComponentLoaded(){return Boolean(this.hass&&this.config&&this.hass.config.components.includes("wiser"))}getSunTime(e,t){var i,s;const a=t===De[0]?this.suntimes.Sunrises:this.suntimes.Sunsets;return(null===(i=a.find(t=>{var i;return(null===(i=t.day)||void 0===i?void 0:i.toLowerCase())===e.toLowerCase()}))||void 0===i?void 0:i.time)||(null===(s=a[Ee.indexOf(e)])||void 0===s?void 0:s.time)||"00:00"}convertLoadedSchedule(e){const t=e.ScheduleData.map(e=>this.convertLoadedScheduleDay(e));return e.ScheduleData=t,e}convertLoadedScheduleDay(e){const t=e.slots.map(t=>De.includes(t.Time)?Object.assign(Object.assign({},t),{Time:this.getSunTime(e.day,t.Time),SpecialTime:t.Time}):Object.assign(Object.assign({},t),{Time:t.Time,SpecialTime:""})).sort((e,t)=>Ri(e.Time)-Ri(t.Time)),i=new Set(t.map(e=>JSON.stringify(e))),s=Array.from(i).map(e=>JSON.parse(e));return{day:e.day,slots:s}}convertScheduleForSaving(e){const t=e.ScheduleData.map(e=>this.convertScheduleDayForSaving(e));return e.ScheduleData=t,e}convertScheduleDayForSaving(e){const t=e.slots.map(e=>De.includes(e.SpecialTime)?Object.assign(Object.assign({},e),{Time:e.SpecialTime,SpecialTime:e.SpecialTime}):Object.assign(Object.assign({},e),{Time:e.Time,SpecialTime:""})),i=new Set(t.map(e=>JSON.stringify(e))),s=Array.from(i).map(e=>JSON.parse(e));return{day:e.day,slots:s}}async loadData(){this.error=void 0,this.embedded||await Yt(),this.schedule_type&&this.schedule_id&&!this.editMode&&(await Pt(this.hass,this.config.hub).then(e=>{this.suntimes=e}).catch(e=>{this.error=e}),await Mt(this.hass,this.config.hub,this.schedule_type,this.schedule_id).then(e=>{this.schedule=this.convertLoadedSchedule(e)}).catch(e=>{this.schedule=void 0,this.error=e}),this.schedule&&await this.get_entity_list(this.hass,this.config.hub).then(e=>{this.entities=e,this.assignmentSelection=e.filter(e=>this.isAssigned(e)).map(e=>String(e.Id))}).catch(e=>{this.error=e})),await _i(this)}async get_entity_list(e,t){return this.isFixedSchedule()?[]:"heating"==this.schedule.Type.toLowerCase()?await Nt(e,t):await It(e,t,this.schedule.SubType||this.schedule.Type)}shouldUpdate(e){return!(!e.has("hass")&&!e.has("component_loaded"))||(e.has("schedule_id")||e.has("schedule_type")||e.has("config")||e.has("editMode")?(this.loadData(),!0):!!(e.has("schedule")||e.has("entities")||e.has("editMode")||e.has("_assigning_in_progress")||e.has("_save_in_progress")||e.has("_saveError")||e.has("_delete_in_progress")||e.has("_tempSchedule")||e.has("_undoHistory")||e.has("_redoHistory")||e.has("_canAddPeriod")||e.has("_canDeletePeriod")||e.has("assignmentSelection")||e.has("assigningDevices")||e.has("error")&&ai(this.error)))}updated(e){var t,i;super.updated(e),this.embedded&&this.dispatchEvent(new CustomEvent("editor-state",{detail:{editing:this.editMode,saving:this._save_in_progress,ready:Boolean(this.schedule&&this.schedule.Id===this.schedule_id&&this.suntimes&&!this.error),canUndo:this.editMode&&!this._save_in_progress&&this._undoHistory.length>0,canRedo:this.editMode&&!this._save_in_progress&&this._redoHistory.length>0,canAddPeriod:this.editMode&&!this._save_in_progress&&this._canAddPeriod,canDeletePeriod:this.editMode&&!this._save_in_progress&&this._canDeletePeriod,name:this.editMode?(null===(t=this._tempSchedule)||void 0===t?void 0:t.Name)||"":(null===(i=this.schedule)||void 0===i?void 0:i.Name)||""}}))}render(){var e;return this.hass&&this.config&&this.component_loaded?ai(this.error)?B` <div role="alert">${this.error.message}</div> `:this.schedule&&this.entities&&this.suntimes?B`
        <div>
          ${this.embedded?"":this.renderToolbar()}
          ${this.embedded||this.isFixedSchedule()?"":this.renderScheduleAssignment(this.entities,this.schedule.Assignments)}
          ${this.editMode&&this._saveError?B`<p role="alert">${this._saveError}</p>`:""}
          ${this._save_in_progress?B`<p class="operation-status" role="status" aria-live="polite">
                  <span class="operation-spinner" aria-hidden="true"></span>
                  ${this.localize(this._delete_in_progress?"wiser.actions.deleting_schedule":"wiser.actions.saving_schedule")}
                </p>`:""}
          <div class="wrapper">
            <div class="schedules">
              <div class="slots-wrapper">
                <wiser-schedule-slot-editor
                  .hass=${this.hass}
                  .config=${this.config}
                  .schedule=${this.editMode?this._tempSchedule:this.schedule}
                  .schedule_type=${this.schedule_type}
                  .suntimes=${this.suntimes}
                  .editMode=${this.editMode}
                  .editable=${ci(this.hass,this.config)}
                  .compactCopyPlacement=${this.embedded}
                  @scheduleChanged=${this.scheduleChanged}
                  @period-edit-requested=${this.periodEditRequested}
                  @period-state=${e=>{this._canAddPeriod=e.detail.canAdd,this._canDeletePeriod=e.detail.canDelete}}
                ></wiser-schedule-slot-editor>
              </div>
            </div>
          </div>
          ${this.editMode&&ci(this.hass,this.config)?B` <div class="save-actions">
                  <ha-button appearance="plain" .disabled=${this._save_in_progress} @click=${()=>this.cancelClick()}
                    >${this.hass.localize("ui.common.cancel")}</ha-button
                  >
                  <ha-button
                    .disabled=${this._save_in_progress||!(null===(e=this._tempSchedule)||void 0===e?void 0:e.Name.trim())}
                    @click=${()=>this.saveClick()}
                    >${this.hass.localize("ui.common.save")}</ha-button
                  >
                </div>`:""}
          ${this.embedded||this.editMode||this.isFixedSchedule()||!ci(this.hass,this.config)?"":B`<div class="save-actions">
                  <ha-button
                    .disabled=${this.assigningDevices||this._save_in_progress||!this.entities.some(e=>this.isAssigned(e)!==this.assignmentSelection.includes(String(e.Id)))}
                    @click=${()=>this.applyDeviceAssignments()}
                    >${this.hass.localize("ui.common.save")}</ha-button
                  >
                </div>`}
        </div>
      `:B``:B``}isAssigned(e){var t;return Boolean(null===(t=this.schedule)||void 0===t?void 0:t.Assignments.some(t=>{var i,s;const a=t,o=null!==(i=a.id)&&void 0!==i?i:a.Id;return void 0!==o?String(o)===String(e.Id):(null!==(s=a.name)&&void 0!==s?s:a.Name)===e.Name}))}renderScheduleAssignment(e,t){if(this.schedule&&!this.isFixedSchedule())return ci(this.hass,this.config)?B`<div class="device-assignment ${this.editMode?"disabled":""}" aria-disabled=${this.editMode}>
      <ha-selector
        .hass=${this.hass}
        .label=${this.localize("wiser.home.assign_devices")}
        .selector=${{select:{multiple:!0,mode:"dropdown",options:e.map(e=>({value:String(e.Id),label:e.Name}))}}}
        .value=${this.assignmentSelection}
        .required=${!1}
        .disabled=${this.assigningDevices||this.editMode||!e.length}
        @value-changed=${t=>{var i;if(t.stopPropagation(),this.assigningDevices||this.editMode)return;const s=null!==(i=t.detail.value)&&void 0!==i?i:[];Array.isArray(s)&&s.every(t=>e.some(e=>String(e.Id)===t))&&(this.assignmentSelection=s)}}
      ></ha-selector>
      ${e.length?"":B`<p>${this.localize("wiser.home.no_devices")}</p>`}
    </div>`:B`<p>
        ${e.filter(e=>this.isAssigned(e)).map(e=>e.Name).join(", ")||this.localize("wiser.headings.not_assigned")}
      </p>`}async applyDeviceAssignments(){if(!this.schedule||this.assigningDevices||this.editMode||this.isFixedSchedule()||!ci(this.hass,this.config))return;const e=(this.entities||[]).filter(e=>this.isAssigned(e)!==this.assignmentSelection.includes(String(e.Id)));this.assigningDevices=!0;try{for(const t of e)await Ht(this.hass,this.config.hub,this.schedule.Type,this.schedule.Id,String(t.Id),!this.assignmentSelection.includes(String(t.Id)));await this.loadData()}catch(e){await this.loadData(),Vt(this,"Schedule assignment",e.message||this.localize("common.load_failed"))}finally{this.assigningDevices=!1}}renderEntityButton(e,t){return B`
      <button
        type="button"
        id=${e.Id}
        class=${t?"active":""}
        appearance=${t?"accent":"plain"}
        size="small"
        ?disabled=${Boolean(this._assigning_in_progress)}
        aria-pressed=${t}
        @click=${this.entityAssignmentClick}
      >
        ${this._assigning_in_progress==e.Id?B`<span class="waiting"><progress aria-label="Working"></progress></span>`:null}
        ${e.Name}
      </button>
    `}tool(e,t,i,s=!1){return B`<button
      type="button"
      class="tool"
      title=${e}
      aria-label=${e}
      ?disabled=${s}
      @click=${i}
    >
      <ha-icon .icon=${t} aria-hidden="true"></ha-icon>
    </button>`}renderEditableTitle(){var e;return B`<input
      slot="heading"
      class="editable-title"
      type="text"
      required
      aria-label=${this.localize("wiser.headings.schedule_name")}
      .value=${(null===(e=this._tempSchedule)||void 0===e?void 0:e.Name)||""}
      ?disabled=${this._save_in_progress}
      @focus=${()=>this.beginNameEdit()}
      @input=${e=>{this.updateName(e.target.value)}}
      @change=${()=>this.commitNameEdit()}
    />`}renderToolbar(){var e;const t=ci(this.hass,this.config),i=this.assigningDevices||this._save_in_progress,s=this.isFixedSchedule();return B` <input
        class="import-file"
        type="file"
        accept=".json,application/json"
        hidden
        @change=${e=>{var t;const i=e.target,s=null===(t=i.files)||void 0===t?void 0:t[0];i.value="",s&&this.importSchedule(s)}}
      />
      <wiser-card-header .config=${this.config}>
        ${this.editMode&&!s?this.renderEditableTitle():B`<h3 slot="heading" class="schedule-title">
                ${this.editMode&&(null===(e=this._tempSchedule)||void 0===e?void 0:e.Name)||this.schedule.Name}
              </h3>`}
        <p slot="subtitle" class="schedule-id">${this.localize("wiser.home.schedule_id")}: ${this.schedule.Id}</p>
        <div class="tools" role="toolbar" aria-label=${this.localize("wiser.headings.schedule_actions")}>
          ${this.config.selected_schedule?"":this.tool(this.hass.localize("ui.common.back"),"mdi:arrow-left",()=>this.editMode?this.cancelClick():this.backClick(),i)}
          ${t?this.tool(this.localize("wiser.actions.export"),"mdi:download",()=>this.exportSchedule(),i||this.editMode):""}
          ${t?this.tool(this.localize("wiser.actions.import"),"mdi:upload",()=>{var e;return null===(e=this.renderRoot.querySelector(".import-file"))||void 0===e?void 0:e.click()},i||this.editMode):""}
          ${this.tool(this.hass.localize("ui.common.undo"),"mdi:undo",()=>this.undoClick(),!this.editMode||this._save_in_progress||!this._undoHistory.length)}
          ${this.tool(this.hass.localize("ui.common.redo"),"mdi:redo",()=>this.redoClick(),!this.editMode||this._save_in_progress||!this._redoHistory.length)}
          ${t?B`
                  ${this.tool(this.hass.localize("ui.common.edit"),"mdi:pencil",()=>this.editClick(),i||this.editMode)}
                  ${this.tool(this.localize("wiser.actions.copy"),"mdi:content-copy",()=>this.copyClick(),i||this.editMode||s)}
                  ${this.editMode?this.tool(this.localize("wiser.actions.delete_period"),"mdi:delete-outline",()=>this.deletePeriod(),i||!this._canDeletePeriod):this.tool(this.hass.localize("ui.common.delete"),"mdi:delete-outline",()=>this.deleteClick(),i||s)}
                  ${this.tool(this.localize("wiser.actions.add_period"),"mdi:plus",()=>this.addPeriod(),i||!this.editMode||!this._canAddPeriod)}
                `:""}
        </div>
      </wiser-card-header>`}async entityAssignmentClick(e){const t=e.currentTarget;if(!(this._assigning_in_progress||this.editMode||this.isFixedSchedule())&&ci(this.hass,this.config)){this._assigning_in_progress=parseInt(t.id);try{await Ht(this.hass,this.config.hub,this.schedule_type,this.schedule_id,t.id,t.classList.contains("active")),await this.loadData()}catch(e){Vt(this,"Schedule assignment",e.message||this.localize("common.load_failed"))}finally{this._assigning_in_progress=0}}}backClick(){const e=new CustomEvent("backClick");this.dispatchEvent(e)}editClick(){this.schedule&&this.schedule.Id===this.schedule_id&&ci(this.hass,this.config)&&(this._tempSchedule=this.cloneSchedule(this.schedule),this.resetHistory(this._tempSchedule),this.editMode=!this.editMode)}async periodEditRequested(e){var t,i;if(e.stopPropagation(),this.editMode||!ci(this.hass,this.config))return;const{day:s,slot:a}=e.detail;this.editClick(),await this.updateComplete,null===(i=null===(t=this.renderRoot.querySelector("wiser-schedule-slot-editor"))||void 0===t?void 0:t.selectPeriod)||void 0===i||i.call(t,s,a)}copyClick(){const e=new CustomEvent("copyClick");this.dispatchEvent(e)}exportSchedule(){if(!this.schedule)return;const e=URL.createObjectURL(new Blob([bi(this.schedule)],{type:"application/json"})),t=document.createElement("a");t.href=e,t.download=fi(this.schedule.Name,this.schedule.SubType||this.schedule.Type),t.click(),setTimeout(()=>URL.revokeObjectURL(e),1e3)}async importSchedule(e){if(this.schedule&&!this.editMode&&ci(this.hass,this.config))try{if(e.size>1048576)throw new Error("Schedule file is too large.");const t=function(e,t){var i,s,a,o,r;const n=JSON.parse(e);if("wiser-schedule"!==n.format||![1,2].includes(n.version))throw new Error("Unsupported schedule file.");const l=n.schedule,d=(t.SubType||t.Type).toLowerCase();if(!l||(null===(i=l.SubType||l.Type)||void 0===i?void 0:i.toLowerCase())!==d)throw new Error("This file is for a different schedule type.");const c=2===n.version&&!0===l.PassiveRange,h=2===n.version&&!0===l.PassiveControl,u=c||h;if(u&&"heating"!==d)throw new Error("Passive scheduling requires a heating schedule.");if(c&&!h&&!0!==t.PassiveRange)throw new Error("This schedule does not use a Passive Mode temperature range.");if(h&&!0!==(null===(s=t.Capabilities)||void 0===s?void 0:s.PassiveControl))throw new Error("This Wiser integration does not support Passive Mode scheduling.");if(!Array.isArray(l.ScheduleData)||7!==l.ScheduleData.length)throw new Error("The file must contain all seven days.");const p=new Set;let m=0;const g=l.ScheduleData.map(e=>{if(!Ee.includes(e.day)||p.has(e.day)||!Array.isArray(e.slots)||e.slots.length>8)throw new Error("Invalid schedule days or slots.");p.add(e.day);const t=new Set;return{day:e.day,slots:e.slots.map(e=>{const i=De.includes(e.Time)?e.Time:"",s=De.includes(e.SpecialTime)?e.SpecialTime:"";if(e.SpecialTime&&!s||i&&s&&i!==s)throw new Error("Invalid special time.");const a=s||i,o=Boolean(a),r=a||e.Time;if(!o&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(e.Time)||o&&!["lighting","shutters"].includes(d)||t.has(r))throw new Error("Invalid or duplicate slot time.");t.add(r);const n=String(e.Setpoint),l=Number(n);if(!("heating"===d?Number.isFinite(l)&&(-20===l||l>=5&&l<=30):["lighting","shutters"].includes(d)?Number.isFinite(l)&&l>=0&&l<=100:["On","Off"].includes(n)))throw new Error("Invalid schedule setting.");const p={Time:r,Setpoint:n,SpecialTime:a};if(u){const t=!!h&&e.PassiveScheduled,i=void 0!==e.UpperSetpoint&&null!==e.UpperSetpoint&&""!==e.UpperSetpoint,s=Number(e.UpperSetpoint);if(c&&!h&&!i||h&&"boolean"!=typeof t||i&&(!Number.isFinite(s)||-20!==s&&(s<5||s>30)||s<l)||t&&(!i||"boolean"!=typeof e.PassiveMode||!["modulating","temperature_limiter"].includes(e.PassiveStrategy)))throw new Error("Invalid passive schedule setting.");i&&(p.UpperSetpoint=s),h&&(p.PassiveScheduled=t,t&&(p.PassiveMode=e.PassiveMode,p.PassiveStrategy=e.PassiveStrategy))}return m++,p})}});if(!m)throw new Error("The schedule has no time slots.");const v=Object.assign(Object.assign({},t),{ScheduleData:g});return h?(v.PassiveControl=!0,v.PassiveRange=!0,null!==(a=v.PassiveRangeType)&&void 0!==a||(v.PassiveRangeType="scheduled"),null!==(o=v.MinUpperSetpoint)&&void 0!==o||(v.MinUpperSetpoint=5),null!==(r=v.MaxUpperSetpoint)&&void 0!==r||(v.MaxUpperSetpoint=30)):c?(delete v.PassiveControl,v.PassiveRange=!0):(delete v.PassiveControl,delete v.PassiveRange,delete v.PassiveRangeType,delete v.MinUpperSetpoint,delete v.MaxUpperSetpoint),v}(await e.text(),this.schedule);this._tempSchedule=this.convertLoadedSchedule(t),this.resetHistory(this._tempSchedule),this.editMode=!0}catch(e){Vt(this,"Import schedule",e.message)}}filesClick(){const e=new CustomEvent("filesClick");this.dispatchEvent(e)}async deleteClick(e){if(this._save_in_progress||!ci(this.hass,this.config))return;const t=(null==e?void 0:e.target)||this;if(await new Promise(e=>{ye(t,"show-dialog",{dialogTag:"wiser-dialog-delete-confirm",dialogImport:()=>Promise.resolve().then(function(){return Ki}),dialogParams:{cancel:()=>{e(!1)},confirm:()=>{e(!0)},name:this.schedule.Name}})})){this._delete_in_progress=!0,this._save_in_progress=!0,await this.updateComplete;try{await(i=this.hass,s=this.config.hub,a=this.schedule.Type,o=this.schedule.Id,i.callWS({type:"wiser/schedule/delete",hub:s,schedule_type:a,schedule_id:o})),this.dispatchEvent(new CustomEvent("scheduleDeleted"))}catch(e){Vt(this,this.localize("wiser.headings.delete_schedule"),this.operationError(e,"wiser.helpers.delete_schedule_failed"))}finally{this._delete_in_progress=!1,this._save_in_progress=!1}}var i,s,a,o}cancelClick(){this.editMode=!1,this._saveError="",this.resetHistory()}addPeriod(){var e,t;null===(t=null===(e=this.renderRoot.querySelector("wiser-schedule-slot-editor"))||void 0===e?void 0:e.addPeriod)||void 0===t||t.call(e)}deletePeriod(){var e,t;null===(t=null===(e=this.renderRoot.querySelector("wiser-schedule-slot-editor"))||void 0===e?void 0:e.deletePeriod)||void 0===t||t.call(e)}cloneSchedule(e){return JSON.parse(JSON.stringify(e))}resetHistory(e){this._undoHistory=[],this._redoHistory=[],this._historySnapshot=e?this.cloneSchedule(e):void 0,this._nameEditSnapshot=void 0}schedulesMatch(e,t){return Boolean(e&&t&&JSON.stringify(e)===JSON.stringify(t))}recordHistory(e){const t=this.cloneSchedule(e);if(!this._historySnapshot)return this._historySnapshot=t,void(this._tempSchedule=t);this.schedulesMatch(this._historySnapshot,t)||(this._undoHistory=[...this._undoHistory.slice(-99),this.cloneSchedule(this._historySnapshot)],this._redoHistory=[],this._historySnapshot=this.cloneSchedule(t),this._tempSchedule=t)}beginNameEdit(){this._tempSchedule&&!this._nameEditSnapshot&&(this._nameEditSnapshot=this.cloneSchedule(this._tempSchedule))}updateName(e){this._tempSchedule&&(this._tempSchedule=Object.assign(Object.assign({},this._tempSchedule),{Name:e}))}commitNameEdit(){if(!this._nameEditSnapshot||!this._tempSchedule)return;const e=this._nameEditSnapshot;this._nameEditSnapshot=void 0,this.schedulesMatch(e,this._tempSchedule)||(this._undoHistory=[...this._undoHistory.slice(-99),e],this._redoHistory=[],this._historySnapshot=this.cloneSchedule(this._tempSchedule))}clearEditorSelection(){var e,t;null===(t=null===(e=this.renderRoot.querySelector("wiser-schedule-slot-editor"))||void 0===e?void 0:e.clearSelection)||void 0===t||t.call(e)}undoClick(){this.commitNameEdit();const e=this._undoHistory[this._undoHistory.length-1];e&&this._tempSchedule&&(this._redoHistory=[...this._redoHistory,this.cloneSchedule(this._tempSchedule)],this._undoHistory=this._undoHistory.slice(0,-1),this._tempSchedule=this.cloneSchedule(e),this._historySnapshot=this.cloneSchedule(e),this.clearEditorSelection())}redoClick(){this.commitNameEdit();const e=this._redoHistory[this._redoHistory.length-1];e&&this._tempSchedule&&(this._undoHistory=[...this._undoHistory,this.cloneSchedule(this._tempSchedule)],this._redoHistory=this._redoHistory.slice(0,-1),this._tempSchedule=this.cloneSchedule(e),this._historySnapshot=this.cloneSchedule(e),this.clearEditorSelection())}validateSchedule(e){return e.ScheduleData.some(e=>e.slots.length>0)}scheduleValidationError(e){const t=e.ScheduleData.find(e=>e.slots.length>8);return t?this.localize("wiser.helpers.too_many_periods").replace("{day}",this.localize(`wiser.days.${t.day.toLowerCase()}`)).replace("{max}",String(8)):""}operationError(e,t){const i=null==e?void 0:e.message;return!i||/^unknown error\b/i.test(i)?this.localize(t):i}async saveClick(){var e,t,i;if(this._save_in_progress||!(null===(e=this._tempSchedule)||void 0===e?void 0:e.Name.trim())||!ci(this.hass,this.config))return;const s=this.scheduleValidationError(this._tempSchedule);if(s)this._saveError=s;else{this._save_in_progress=!0,this._saveError="";try{if(await this.updateComplete,this.validateSchedule(this._tempSchedule)){const e=JSON.parse(JSON.stringify(this._tempSchedule)),s=ze.includes((null===(t=this.schedule)||void 0===t?void 0:t.SubType)||this.schedule_type)?this.convertScheduleForSaving(e):e;await((e,t,i,s,a)=>e.callWS({type:"wiser/schedule/save",hub:t,schedule_type:i,schedule_id:s,schedule:a}))(this.hass,this.config.hub,this.schedule_type,this.schedule_id,s);const a=e.Name.trim();a!==(null===(i=this.schedule)||void 0===i?void 0:i.Name)&&await Rt(this.hass,this.config.hub,this.schedule_type,this.schedule_id,a),this.editMode=!1,this.resetHistory(),await this.loadData()}else Vt(this,"Error Saving Schedule","The schedule you are trying to save has no time slots.")}catch(e){this._saveError=this.operationError(e,"wiser.helpers.save_schedule_failed")}finally{this._save_in_progress=!1}}}scheduleChanged(e){this.recordHistory(e.detail.schedule)}static get styles(){return n`
      ${Bi}
      .schedule-heading {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .schedule-title {
        margin: 0;
        font-size: calc(22px + 1pt);
      }
      .tools {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-inline-start: auto;
      }
      .tool {
        width: 44px;
        height: 44px;
        padding: 0;
        display: grid;
        place-items: center;
        color: var(--secondary-text-color);
      }
      .tool:disabled {
        color: var(--disabled-text-color);
        opacity: 1;
      }
      .tool:not(:disabled):hover {
        color: var(--primary-color);
      }
      .operation-status {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 24px;
        margin: 12px 0;
        color: var(--secondary-text-color);
      }
      .operation-spinner {
        width: 18px;
        height: 18px;
        box-sizing: border-box;
        border: 2px solid currentColor;
        border-inline-end-color: transparent;
        border-radius: 50%;
        animation: operation-spin 0.8s linear infinite;
      }
      @keyframes operation-spin {
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .operation-spinner {
          animation: none;
        }
      }
      @media (max-width: 600px) {
        .tools {
          width: 100%;
          flex-wrap: nowrap;
          justify-content: flex-start;
          gap: 2px;
          margin-inline-start: 0;
        }
        .tool {
          flex: 1 1 0;
          width: auto;
          min-width: 0;
          max-width: 44px;
          height: 40px;
          min-height: 40px;
          padding: 0;
        }
      }

      .device-assignment {
        max-width: 420px;
        margin: 20px 0;
        display: grid;
        gap: 8px;
      }
      .device-assignment.disabled {
        opacity: 0.45;
        pointer-events: none;
      }
      .device-assignment button {
        justify-self: start;
      }
      :host {
        display: block;
        max-width: 100%;
      }
      div.outer {
        width: 100%;
        overflow-x: hidden;
        overflow-y: hidden;
        border-radius: 5px;
      }
      div.wrapper,
      div.time-wrapper {
        white-space: nowrap;
        transition:
          width 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67),
          margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
      }
      div.assignment-wrapper,
      div.actions-wrapper {
        border-top: 1px solid var(--divider-color, #e8e8e8);
        padding: 5px 0px;
        min-height: 40px;
      }
      div.mode {
        position: absolute;
        right: 10px;
        top: 64px;
        background: var(--primary-color);
        padding: 2px 10px;
        border-radius: 20px;
        font-size: smaller;
        color: var(--app-header-text-color);
      }
      div.action-buttons {
        display: flow-root;
      }
      span.assignment-label {
        color: var(--primary-color);
        text-transform: uppercase;
        font-weight: 500;
        font-size: calc(var(--material-small-font-size, 12px) + 1pt);
        padding: 5px 10px;
      }
      .slot {
        float: left;
        background: rgba(var(--rgb-primary-color), 0.7);
        height: 60px;
        cursor: pointer;
        box-sizing: border-box;
        transition: background 0.1s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        position: relative;
        height: 40px;
        line-height: 40px;
        font-size: calc(10px + 1pt);
        text-align: center;
        overflow: hidden;
      }
      .slot.previous {
        cursor: default;
      }
      .slot.selected {
        background: rgba(52, 143, 255, 1);
      }
      .setpoint {
        z-index: 3;
        position: relative;
        text-align: center;
      }
      .slotoverlay {
        position: absolute;
        display: hidden;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        /*background-color: rgba(0,0,0,0.5);*/
        z-index: 2;
        cursor: pointer;
      }
      .previous {
        display: block;
        background: repeating-linear-gradient(
          135deg,
          rgba(0, 0, 0, 0),
          rgba(0, 0, 0, 0) 5px,
          rgba(255, 255, 255, 0.2) 5px,
          rgba(255, 255, 255, 0.2) 10px
        );
      }
      .wrapper.selectable .slot:hover {
        background: rgba(var(--rgb-primary-color), 0.85);
      }
      .slot:not(:first-child) {
        border-left: 1px solid var(--card-background-color);
      }
      .slot:not(:last-child) {
        border-right: 1px solid var(--card-background-color);
      }
      .slot.active {
        background: rgba(var(--rgb-accent-color), 0.7);
      }
      .slot.noborder {
        border: none;
      }
      .wrapper.selectable .slot.active:hover {
        background: rgba(var(--rgb-accent-color), 0.85);
      }
      .wrapper .days .day {
        line-height: 42px;
        float: left;
        width: 100%;
      }
      .wrapper .schedules {
        position: relative;
        padding-top: 30px;
        width: 100%;
      }
      .wrapper .schedules .slots {
        height: 40px;
        border-radius: 5px;
        overflow: auto;
        margin-bottom: 2px;
        display: flex;
      }

      .setpoint.rotate {
        z-index: 3;
        transform: rotate(-90deg);
        position: absolute;
        top: 20px;
        height: 0px !important;
        width: 100%;
        overflow: visible !important;
      }
      div.schedule-action-wrapper {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      div.time-wrapper div {
        float: left;
        display: flex;
        position: relative;
        height: 25px;
        line-height: 25px;
        font-size: calc(12px + 1pt);
        text-align: center;
        align-content: center;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      div.time-wrapper div.time:before {
        content: ' ';
        background: var(--disabled-text-color);
        position: absolute;
        left: 0px;
        top: 0px;
        width: 1px;
        height: 5px;
        margin-left: 50%;
        margin-top: 0px;
      }
      .slot span {
        font-size: calc(10px + 1pt);
        color: var(--text-primary-color);
        height: 100%;
        display: flex;
        align-content: center;
        align-items: center;
        justify-content: center;
        transition: margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        word-break: nowrap;
        white-space: normal;
        overflow: hidden;
        line-height: 1em;
      }
      div.handle {
        display: flex;
        height: 100%;
        width: 36px;
        margin-left: -19px;
        margin-bottom: -60px;
        align-content: center;
        align-items: center;
        justify-content: center;
      }
      div.button-holder {
        background: var(--card-background-color);
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        visibility: hidden;
        animation: 0.2s fadeIn;
        animation-fill-mode: forwards;
      }
      .schedule-action-button {
        flex: 1 1 100px;
        padding: 0 5px;
      }
      ha-icon-button {
        --mdc-icon-button-size: 36px;
        margin-top: -6px;
        margin-left: -6px;
      }
      @keyframes fadeIn {
        99% {
          visibility: hidden;
        }
        100% {
          visibility: visible;
        }
      }
      .card-header ha-icon-button {
        position: absolute;
        right: 6px;
        top: 6px;
      }
      .sub-heading {
        padding-bottom: 10px;
        font-weight: 500;
      }
      span.waiting {
        position: absolute;
        height: 28px;
        width: 100%;
        margin: 4px;
      }
      div.schedule-info {
        margin: 3px 0;
      }
      input.editable-title {
        display: block;
        width: 420px;
        max-width: 100%;
        height: 28px;
        min-height: 28px;
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        font-size: calc(22px + 1pt);
        font-weight: 700;
        line-height: normal;
        border: 0;
        border-bottom: 1px solid var(--divider-color);
        border-radius: 0;
        background: transparent;
      }
      @media (min-width: 601px) and (max-width: 900px) {
        input.editable-title {
          width: 80px;
        }
      }
      @media (max-width: 600px) {
        input.editable-title {
          width: 100%;
        }
      }
      .save-actions {
        gap: 8px;
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        margin-top: 24px;
      }
      ${At}
    `}};e([me({attribute:!1})],gs.prototype,"config",void 0),e([me({attribute:!1})],gs.prototype,"schedule_id",void 0),e([me({attribute:!1})],gs.prototype,"schedule_type",void 0),e([me({attribute:!1})],gs.prototype,"use_heat_colors",void 0),e([me({attribute:!1})],gs.prototype,"embedded",void 0),e([ge()],gs.prototype,"assignmentSelection",void 0),e([ge()],gs.prototype,"assigningDevices",void 0),e([ge()],gs.prototype,"schedule",void 0),e([ge()],gs.prototype,"rooms",void 0),e([ge()],gs.prototype,"entities",void 0),e([ge()],gs.prototype,"suntimes",void 0),e([ge()],gs.prototype,"component_loaded",void 0),e([ge()],gs.prototype,"editMode",void 0),e([ge()],gs.prototype,"_current_user",void 0),e([ge()],gs.prototype,"_assigning_in_progress",void 0),e([ge()],gs.prototype,"_save_in_progress",void 0),e([ge()],gs.prototype,"_delete_in_progress",void 0),e([ge()],gs.prototype,"error",void 0),e([ge()],gs.prototype,"_tempSchedule",void 0),e([ge()],gs.prototype,"_saveError",void 0),e([ge()],gs.prototype,"_undoHistory",void 0),e([ge()],gs.prototype,"_redoHistory",void 0),e([ge()],gs.prototype,"_canAddPeriod",void 0),e([ge()],gs.prototype,"_canDeletePeriod",void 0),gs=e([t("wiser-schedule-edit-card")],gs);let vs=class extends ce{constructor(){super(...arguments),this.component_loaded=!1,this._saving=!1,this._schedule_types=[],this._schedule_info={Name:"",Type:""},this._loadError=""}localize(e,t="",i=""){return Ct(this.hass,e,t,i)}firstUpdated(){this.loadData().then(()=>{this.component_loaded=!0}).catch(e=>{this._loadError=(null==e?void 0:e.message)||this.localize("common.load_failed")}).then(()=>_i(this))}async loadData(){const e=await(t=this.hass,i=this.config.hub,t.callWS({type:"wiser/schedules/types",hub:i}));var t,i;if(this._schedule_types=e.filter(e=>"hotwater"!==e.toLowerCase()&&(!this.allowed_types||this.allowed_types.some(t=>t.toLowerCase()===e.toLowerCase()))),this._schedule_info={Name:"",Type:this._schedule_types[0]||""},!this._schedule_types.length)throw new Error(this.localize("wiser.helpers.no_supported_types"))}render(){var e,t,i;return this.hass&&this.config?this._loadError?B`<div role="alert">${this._loadError}</hui-warning
        ><button type="button" @click=${this.cancelClick}>${this.hass.localize("ui.common.back")}</button>`:this.component_loaded?B`
      <div>
        <div>${this.localize("wiser.actions.add_schedule")}</div>
        <div class="wrapper" style="white-space: normal">
          ${this.localize(1===this._schedule_types.length?"wiser.helpers.add_schedule_name":"wiser.helpers.add_schedule")}
        </div>
        ${this._schedule_types.length>1?B`<div class="wrapper">${this._schedule_types.map((e,t)=>this.renderScheduleTypeButtons(e,t))}</div>`:""}
        <label class="schedule-name">
          <span>${this.localize("wiser.headings.schedule_name")}</span>
          <input
            type="text"
            required
            autocomplete="off"
            .value=${(null===(e=this._schedule_info)||void 0===e?void 0:e.Name)||""}
            ?disabled=${this._saving}
            @input=${e=>{this._schedule_info=Object.assign(Object.assign({},this._schedule_info),{Name:e.target.value})}}
          />
        </label>
      </div>
      <div class="save-actions">
        <ha-button appearance="plain" .disabled=${this._saving} @click=${this.cancelClick}
          >${this.hass.localize("ui.common.cancel")}</ha-button
        >
        <ha-button
          .disabled=${this._saving||!(null===(t=this._schedule_info)||void 0===t?void 0:t.Name.trim())||!(null===(i=this._schedule_info)||void 0===i?void 0:i.Type)}
          @click=${this.confirmClick}
        >
          ${this.hass.localize("ui.common.save")}
        </ha-button>
      </div>
    `:B`<div role="status">${this.localize("common.loading")}</div>`:B``}renderScheduleTypeButtons(e,t){return B`
      <button
        type="button"
        id=${t}
        size="small"
        appearance=${this._schedule_info&&this._schedule_info.Type==e?"filled":"plain"}
        @click=${this._valueChanged}
        .configValue=${"Type"}
        .value=${e}
      >
        ${e}
      </button>
    `}async confirmClick(){await this.createSchedule()}async createSchedule(){const e=this._schedule_info;if(this.hass&&this.config&&ci(this.hass,this.config)&&!this._saving&&(null==e?void 0:e.Name.trim())&&this._schedule_types.includes(e.Type)){this._saving=!0;try{const t=await jt(this.hass,this.config.hub,e.Type);await Ot(this.hass,this.config.hub,e.Type,e.Name.trim());const i=(await jt(this.hass,this.config.hub,e.Type)).find(i=>i.Name===e.Name.trim()&&!t.some(e=>e.Id===i.Id&&e.Type===i.Type));i&&void 0!==this.assign_to&&await Ht(this.hass,this.config.hub,i.Type,i.Id,String(this.assign_to)),this.dispatchEvent(new CustomEvent("scheduleAdded",{detail:i}))}catch(e){this._loadError=(null==e?void 0:e.message)||this.localize("common.load_failed")}finally{this._saving=!1}}}cancelClick(){const e=new CustomEvent("backClick");this.dispatchEvent(e)}_valueChanged(e){const t=e.currentTarget;t.configValue&&(this._schedule_info=Object.assign(Object.assign({},this._schedule_info),{[t.configValue]:void 0!==t.checked?t.checked:t.value}))}static get styles(){return n`
      ${Bi}
      .save-actions {
        gap: 8px;
        display: flex;
        justify-content: flex-end;
        margin-top: 24px;
      }
      .header-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 6px;
      }
      div.wrapper {
        white-space: nowrap;
        transition:
          width 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67),
          margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        overflow: auto;
      }
      div.wrapper {
        color: var(--primary-text-color);
        padding: 5px 0;
      }
      .schedule-type-select {
        margin: 20px 0 0 0;
      }
      .schedule-name {
        max-width: 420px;
        display: grid;
        gap: 8px;
        color: var(--primary-text-color);
        margin: 20px 0 0 0;
        width: 100%;
      }
      input {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 10px 12px;
        border: 1px solid var(--divider-color, #aaa);
        border-radius: 10px;
        background: var(--card-background-color, white);
        color: var(--primary-text-color, #222);
        font: inherit;
      }
      input:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      ha-icon-button {
        --mdc-icon-button-size: 36px;
        margin-top: -6px;
        margin-left: -6px;
      }
      .card-header ha-icon-button {
        position: absolute;
        right: 6px;
        top: 6px;
      }
      mwc-button.active {
        background: var(--primary-color);
        --mdc-theme-primary: var(--text-primary-color);
        border-radius: 4px;
      }
    `}};e([me({attribute:!1})],vs.prototype,"hass",void 0),e([me({attribute:!1})],vs.prototype,"config",void 0),e([me({attribute:!1})],vs.prototype,"component_loaded",void 0),e([me({attribute:!1})],vs.prototype,"allowed_types",void 0),e([me({attribute:!1})],vs.prototype,"assign_to",void 0),e([ge()],vs.prototype,"_saving",void 0),e([ge()],vs.prototype,"_schedule_types",void 0),e([ge()],vs.prototype,"_schedule_info",void 0),e([ge()],vs.prototype,"_loadError",void 0),vs=e([t("wiser-schedule-add-card")],vs);let _s=class extends ce{constructor(){super(...arguments),this.schedule_id=0,this.component_loaded=!1,this._copy_in_progress=0,this._schedule_list=[],this._loadError="",this._name="",this._copyError="",this._creating=!1,this._createdName=""}localize(e,t="",i=""){return Ct(this.hass,e,t,i)}firstUpdated(){this.loadData().then(()=>{this.component_loaded=!0}).catch(e=>{this._loadError=(null==e?void 0:e.message)||this.localize("common.load_failed")}).then(()=>_i(this))}async loadData(){this.schedule=await Mt(this.hass,this.config.hub,this.schedule_type,this.schedule_id),this._schedule_list=await jt(this.hass,this.config.hub,this.schedule_type)}render(){return this.hass&&this.config?this._loadError?B`<div role="alert">${this._loadError}</hui-warning
        ><button type="button" @click=${this.cancelClick}>${this.hass.localize("ui.common.back")}</button>`:this.component_loaded&&this.schedule?B`
      <div>
        <div>${this.localize("wiser.headings.copy_schedule")}</div>
        <div class="schedule-info">
          <span class="sub-heading">${this.localize("wiser.headings.schedule_type")}:</span> ${this.schedule.Type}
        </div>
        <div class="schedule-info">
          <span class="sub-heading">${this.localize("wiser.headings.schedule_id")}:</span> ${this.schedule.Id}
        </div>
        <div class="schedule-info">
          <span class="sub-heading">${this.localize("wiser.headings.schedule_name")}:</span> ${this.schedule.Name}
        </div>
        <div class="wrapper" style="margin: 20px 0 0 0;">${this.localize("wiser.helpers.select_copy_schedule")}</div>
        <div class="assignment-wrapper">
          ${this._schedule_list.filter(e=>{var t;return e.Id!=(null===(t=this.schedule)||void 0===t?void 0:t.Id)}).map(e=>this.renderScheduleButtons(e))}
        </div>
      </div>
      <label class="new-name"
        >${this.localize("wiser.headings.new_copy_name")}
        <input
          type="text"
          .value=${this._name}
          ?disabled=${this._creating||!!this._copy_in_progress}
          @input=${e=>{this._name=e.target.value}}
        />
      </label>
      <wiser-schedule-edit-card
        .hass=${this.hass}
        .config=${Object.assign(Object.assign({},this.config),{display_only:!0})}
        .embedded=${!0}
        .schedule_id=${this.schedule_id}
        .schedule_type=${this.schedule_type}
      ></wiser-schedule-edit-card>
      ${this._copyError?B`<p role="alert">${this._copyError}</p>`:""}
      <div class="save-actions">
        <ha-button appearance="plain" .disabled=${this._creating||!!this._copy_in_progress} @click=${this.cancelClick}
          >${this.hass.localize("ui.common.cancel")}</ha-button
        >
        <ha-button
          .disabled=${this._creating||!!this._copy_in_progress||!this._name.trim()||!ci(this.hass,this.config)}
          @click=${this.duplicateNew}
          >${this.localize("wiser.actions.duplicate_new")}</ha-button
        >
      </div>
    `:B`<div role="status">${this.localize("common.loading")}</div>`:B``}async duplicateNew(){if(this.hass&&this.config&&ci(this.hass,this.config)&&!this._creating&&!this._copy_in_progress&&this._name.trim()){this._creating=!0,this._copyError="";try{if(!this._createdId){const e=await jt(this.hass,this.config.hub,this.schedule_type);await Ot(this.hass,this.config.hub,this.schedule_type,this._name.trim());const t=(await jt(this.hass,this.config.hub,this.schedule_type)).filter(t=>t.Name===this._name.trim()&&!e.some(e=>e.Id===t.Id));if(1!==t.length)throw new Error(this.localize("wiser.helpers.copy_target_missing"));this._createdId=t[0].Id,this._createdName=this._name.trim()}this._createdName!==this._name.trim()&&(await Rt(this.hass,this.config.hub,this.schedule_type,this._createdId,this._name.trim()),this._createdName=this._name.trim()),await Lt(this.hass,this.config.hub,this.schedule_type,this.schedule_id,this._createdId),this.dispatchEvent(new CustomEvent("scheduleCopied",{detail:{Id:this._createdId,Type:this.schedule_type}}))}catch(e){this._copyError=e.message||this.localize("common.load_failed")}finally{this._creating=!1}}}renderScheduleButtons(e){return B`
      <button
        type="button"
        class="schedule-button"
        id=${e.Id}
        size="small"
        .disabled=${this._creating||!!this._copy_in_progress||!ci(this.hass,this.config)}
        @click=${this._copySchedule}
        .value=${e.Name}
      >
        ${this._copy_in_progress==e.Id?B`<span class="waiting"><progress aria-label="Working"></progress></span>`:null}
        ${e.Name}
      </button>
    `}cancelClick(){const e=new CustomEvent("backClick",{detail:xe.ScheduleEdit});this.dispatchEvent(e)}async _copySchedule(e){if(!ci(this.hass,this.config)||this._creating||this._copy_in_progress)return;const t=e.currentTarget;if(t.id){this._copy_in_progress=parseInt(t.id),this._copyError="";try{await Lt(this.hass,this.config.hub,this.schedule_type,this.schedule_id,this._copy_in_progress),this.dispatchEvent(new CustomEvent("scheduleCopied",{detail:{Id:this._copy_in_progress,Type:this.schedule_type}}))}catch(e){this._copyError=(null==e?void 0:e.message)||this.localize("common.load_failed")}finally{this._copy_in_progress=0}}}static get styles(){return n`
      ${Bi}
      .new-name {
        display: grid;
        gap: 8px;
        width: 420px;
        max-width: 100%;
        margin: 20px 0;
      }
      .new-name input {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 10px 12px;
        font: inherit;
        color: var(--primary-text-color);
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        border-radius: 8px;
      }
      .save-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 24px;
      }

      .header-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 6px;
      }
      div.wrapper {
        white-space: nowrap;
        transition:
          width 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67),
          margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        overflow: auto;
      }
      div.card-actions {
        border-top: 1px solid var(--divider-color, #e8e8e8);
        padding: 5px 0px;
        min-height: 40px;
      }
      div.wrapper {
        color: var(--primary-text-color);
        padding: 5px 0;
      }
      .schedule-type-select {
        margin: 20px 0 0 0;
      }
      .schedule-name {
        margin: 20px 0 0 0;
        width: 100%;
      }
      .sub-heading {
        padding-bottom: 10px;
        font-weight: 500;
      }
      .schedule-button {
        padding: 5px;
      }
      span.waiting {
        position: absolute;
        height: 28px;
        width: 100%;
        margin: 4px;
      }
      div.schedule-info {
        margin: 3px 0;
      }
    `}};e([me({attribute:!1})],_s.prototype,"hass",void 0),e([me({attribute:!1})],_s.prototype,"config",void 0),e([me({attribute:!1})],_s.prototype,"schedule_id",void 0),e([me({attribute:!1})],_s.prototype,"schedule_type",void 0),e([ge()],_s.prototype,"schedule",void 0),e([ge()],_s.prototype,"component_loaded",void 0),e([ge()],_s.prototype,"_copy_in_progress",void 0),e([ge()],_s.prototype,"_schedule_list",void 0),e([ge()],_s.prototype,"_loadError",void 0),e([ge()],_s.prototype,"_name",void 0),e([ge()],_s.prototype,"_copyError",void 0),e([ge()],_s.prototype,"_creating",void 0),_s=e([t("wiser-schedule-copy-card")],_s);let ys=class extends ce{constructor(){super(...arguments),this.hideHubSelector=!1,this.hideVersion=!1,this.hideCardAppearance=!1,this._hubs=[],this._error="",this._requestId=0,this._dismissColorPicker=e=>{const t=this.renderRoot.querySelector('input[type="color"]:focus');t&&!e.composedPath().includes(t)&&t.blur()}}localize(e,t="",i=""){return Ct(this.hass,e,t,i)}connectedCallback(){super.connectedCallback(),this.ownerDocument.addEventListener("pointerdown",this._dismissColorPicker,!0)}disconnectedCallback(){this.ownerDocument.removeEventListener("pointerdown",this._dismissColorPicker,!0),super.disconnectedCallback()}setConfig(e){this._config=Object.assign({},e)}updated(e){var t;const i=e.get("_config");(e.has("hass")&&!e.get("hass")||e.has("_config")&&(!i||i.hub!==(null===(t=this._config)||void 0===t?void 0:t.hub)))&&this.loadData()}async loadData(){if(!this.hass||!this._config)return;const e=++this._requestId;this._error="";try{await Yt();const t=await Dt(this.hass);if(e!==this._requestId)return;this._hubs=t}catch(t){e===this._requestId&&(this._error=(null==t?void 0:t.message)||"Unable to load schedules.")}}change(e,t){if(!this._config)return;const i=Object.assign({},this._config);""===t?delete i[e]:i[e]=t,"home_screen"===e&&delete i.selected_schedule,"hub"===e&&delete i.selected_schedule,this._config=i,ye(this,"config-changed",{config:i})}toggle(e,t,i=!1){var s;return B`<label class="toggle">
      <span>${t}</span>
      <ha-switch
        aria-label=${t}
        .checked=${Boolean(null===(s=this._config)||void 0===s?void 0:s[e])}
        .disabled=${i}
        @change=${t=>this.change(e,t.target.checked)}
      ></ha-switch>
    </label>`}color(e,t,i){var s,a,o;const r=we[e.replace("_color","")],n=null===(s=this._config)||void 0===s?void 0:s[e];return B`<div class="color-field">
      <span>${t}</span>
      <span class="color-actions">
        <input
          type="color"
          aria-label=${`${i}: ${t}`}
          .value=${oi(n||"")?n:r}
          .disabled=${Boolean(null===(a=this._config)||void 0===a?void 0:a.theme_colors)}
          @input=${t=>this.change(e,t.currentTarget.value)}
        />
        <button
          class="color-reset"
          type="button"
          aria-label=${`${i}: ${t}: ${this.localize("wiser.editor.reset_color")}`}
          title=${this.localize("wiser.editor.reset_color")}
          ?disabled=${void 0===n||Boolean(null===(o=this._config)||void 0===o?void 0:o.theme_colors)}
          @click=${()=>this.change(e,"")}
        >
          <ha-icon icon="mdi:restore"></ha-icon>
        </button>
      </span>
    </div>`}render(){if(!this._config)return B``;const e=this._config;return B`
      <div class="fields">
        ${this.hideHubSelector?"":B`<ha-selector
                class="hub-picker"
                .hass=${this.hass}
                .label=${this.localize("wiser.editor.hub")}
                .selector=${{select:{mode:"dropdown",options:this._hubs.map(e=>({value:e,label:e}))}}}
                .value=${e.hub||this._hubs[0]}
                .required=${!0}
                .disabled=${this._hubs.length<2}
                @value-changed=${e=>{e.stopPropagation(),e.detail.value&&this._hubs.includes(e.detail.value)&&this.change("hub",e.detail.value)}}
              ></ha-selector>`}
        <div class="home-screen">
          <span>${this.localize("wiser.home.screen")}</span>
          <ha-selector
            .hass=${this.hass}
            .selector=${{button_toggle:{options:[{value:"schedules",label:this.localize("wiser.rooms.schedules")},{value:"overview",label:this.localize("wiser.home.overview")}]}}}
            .value=${"devices"===e.home_screen?"overview":e.home_screen||"schedules"}
            @value-changed=${e=>{e.stopPropagation(),["schedules","overview"].includes(e.detail.value)&&this.change("home_screen",e.detail.value)}}
          ></ha-selector>
        </div>
        ${"overview"===e.home_screen||"devices"===e.home_screen?B`
                <div class="home-screen">
                  <span>${this.localize("wiser.home.overview_details")}</span>
                  <ha-selector
                    .hass=${this.hass}
                    .selector=${{button_toggle:{options:[{value:"show",label:this.localize("wiser.home.show")},{value:"hide",label:this.localize("wiser.home.hide")}]}}}
                    .value=${!1===e.overview_details?"hide":"show"}
                    @value-changed=${e=>{e.stopPropagation(),["show","hide"].includes(e.detail.value)&&this.change("overview_details","show"===e.detail.value)}}
                  ></ha-selector>
                </div>
              `:""}
      </div>
      ${this._error?B`<div role="alert">${this._error} <button @click=${()=>this.loadData()}>${this.localize("common.retry")}</button></div>`:""}
      <fieldset>
        <legend>${this.localize("wiser.editor.permissions")}</legend>
        ${this.toggle("display_only",this.localize("wiser.editor.display_only"))}
        <p class="field-help">${this.localize("wiser.editor.display_only_help")}</p>
        ${this.toggle("admin_only",this.localize("wiser.editor.admin_only"),e.display_only)}
      </fieldset>
      <fieldset>
        <legend>${this.localize("wiser.editor.appearance")}</legend>
        ${this.toggle("theme_colors",this.localize("wiser.editor.theme_colors"))}
        <div class="color-fields">
          <section class="color-group">
            <h4>${this.localize("wiser.editor.temperature_colors")}</h4>
            ${this.color("frost_protection_color",this.localize("wiser.editor.frost_protection"),this.localize("wiser.editor.temperature_colors"))}
            ${this.color("low_color",this.localize("wiser.editor.low_color"),this.localize("wiser.editor.temperature_colors"))}
            ${this.color("high_color",this.localize("wiser.editor.high_color"),this.localize("wiser.editor.temperature_colors"))}
          </section>
          <section class="color-group">
            <h4>${this.localize("wiser.editor.control_colors")}</h4>
            ${this.color("off_color",this.localize("wiser.editor.off_color"),this.localize("wiser.editor.control_colors"))}
            ${this.color("on_color",this.localize("wiser.editor.on_color"),this.localize("wiser.editor.control_colors"))}
          </section>
          <section class="color-group">
            <h4>${this.localize("wiser.editor.hot_water_colors")}</h4>
            ${this.color("hot_water_off_color",this.localize("wiser.editor.off_color"),this.localize("wiser.editor.hot_water_colors"))}
            ${this.color("hot_water_on_color",this.localize("wiser.editor.on_color"),this.localize("wiser.editor.hot_water_colors"))}
          </section>
          <section class="color-group">
            <h4>${this.localize("wiser.editor.lighting_colors")}</h4>
            ${this.color("lighting_off_color",this.localize("wiser.editor.off_color"),this.localize("wiser.editor.lighting_colors"))}
            ${this.color("lighting_on_color",this.localize("wiser.editor.on_color"),this.localize("wiser.editor.lighting_colors"))}
          </section>
          <section class="color-group">
            <h4>${this.localize("wiser.editor.shutter_colors")}</h4>
            ${this.color("shutter_closed_color",this.localize("wiser.editor.closed_color"),this.localize("wiser.editor.shutter_colors"))}
            ${this.color("shutter_open_color",this.localize("wiser.editor.open_color"),this.localize("wiser.editor.shutter_colors"))}
          </section>
        </div>
        ${this.hideCardAppearance?"":B`
                ${this.toggle("hide_card_borders",this.localize("wiser.editor.hide_card_borders"))}
                ${this.toggle("hide_card_background",this.localize("wiser.editor.hide_card_background"))}
              `}
      </fieldset>
      ${this.hideVersion?"":B`<div class="version">Wiser Schedule Card · ${fe}</div>`}
    `}};ys.styles=n`
    .field-help {
      color: var(--secondary-text-color);
      font-size: 13px;
      margin: 0 0 12px;
    }
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    .home-screen {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .home-screen ha-selector {
      width: max-content;
      margin-inline-start: auto;
      display: flex;
      justify-content: flex-end;
      max-width: 100%;
    }
    .hub-picker {
      width: 420px;
      max-width: 100%;
    }
    .fields {
      display: grid;
      gap: 16px;
    }
    label {
      display: grid;
      gap: 8px;
      font-size: calc(14px + 1pt);
    }
    input[type='text'],
    select {
      box-sizing: border-box;
      width: 100%;
      min-height: 44px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 10px;
      padding: 10px 12px;
      background: var(--card-background-color, white);
      color: var(--primary-text-color);
      font: inherit;
    }
    fieldset {
      border: 0;
      border-top: 1px solid var(--divider-color, #ddd);
      padding: 16px 0 0;
      margin: 24px 0 0;
      min-width: 0;
    }
    legend {
      padding-right: 12px;
      color: var(--secondary-text-color);
      font-size: calc(13px + 1pt);
    }
    .toggle {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      min-height: 44px;
    }
    .color-fields {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 20px;
      margin-top: 8px;
    }
    .color-group {
      display: grid;
      align-content: start;
      gap: 4px;
      min-width: 0;
    }
    .color-group h4 {
      margin: 0 0 4px;
      color: var(--secondary-text-color);
      font-size: calc(13px + 1pt);
      font-weight: 500;
    }
    .color-field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 44px;
    }
    .color-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    input[type='color'] {
      box-sizing: border-box;
      width: 52px;
      height: 36px;
      padding: 2px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 8px;
      background: var(--card-background-color, white);
      cursor: pointer;
    }
    input[type='color']:disabled {
      cursor: default;
      opacity: 0.45;
    }
    .color-reset {
      display: grid;
      place-items: center;
      box-sizing: border-box;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .color-reset:hover:not(:disabled) {
      background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }
    .color-reset:disabled {
      opacity: 0.3;
      cursor: default;
    }
    @media (max-width: 720px) {
      .color-fields {
        grid-template-columns: 1fr;
        gap: 16px;
      }
    }
    ha-switch {
      flex-shrink: 0;
    }
    input:focus-visible,
    select:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .version {
      margin-top: 24px;
      color: var(--secondary-text-color);
      font-size: calc(12px + 1pt);
      text-align: right;
    }
  `,e([me({attribute:!1})],ys.prototype,"hass",void 0),e([me({attribute:!1})],ys.prototype,"hideHubSelector",void 0),e([me({attribute:!1})],ys.prototype,"hideVersion",void 0),e([me({attribute:!1})],ys.prototype,"hideCardAppearance",void 0),e([ge()],ys.prototype,"_config",void 0),e([ge()],ys.prototype,"_hubs",void 0),e([ge()],ys.prototype,"_error",void 0),ys=e([t("wiser-schedule-card-editor")],ys);class fs extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML=`\n      <style>\n        :host { display: flex; flex-direction: column; height: 100%; min-width: 0; overflow: auto;\n          color: var(--primary-text-color); background: var(--primary-background-color); }\n        header { display: flex; flex-shrink: 0; align-items: center; gap: 16px; height: 64px;\n          padding: 0 16px; background: var(--app-header-background-color);\n          color: var(--app-header-text-color); }\n        h1 { flex: 0 0 auto; font-size: 20px; font-weight: 400; margin: 0; }\n        #menu, #settings { flex-shrink: 0; }\n        #menu, #settings { color: inherit; }\n        #menu ha-icon, #settings ha-icon {\n          color: var(--app-header-text-color, var(--primary-text-color));\n        }\n        #settings[disabled] ha-icon { color: var(--disabled-text-color); }\n        ha-dialog { --ha-dialog-width-md: 600px;\n          --ha-dialog-surface-background: var(--primary-background-color, var(--ha-color-surface-default, #fff)); }\n        .dialog-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; width: 100%; }\n        .editor-version { margin-right: auto; color: var(--secondary-text-color); font-size: 12px; }\n        @media (max-width: 720px) { .editor-version { max-width: 42%; } }\n        #editor-error:empty { display: none; }\n        #editor-error { color: var(--error-color, #db4437); }\n        main { display: flex; flex-direction: column; flex: 1 0 auto;\n          box-sizing: border-box; width: 100%; min-width: 0; padding: 0; }\n        #hub-tabs { display: flex; flex: 1; min-width: 0; margin-inline-start: 24px; align-self: stretch; overflow-x: auto; }\n        :host([nested]) header { flex-basis:56px; height:56px; }\n        :host([nested]) #menu, :host([nested]) h1 { display:none; }\n        :host([nested]) #hub-tabs { margin-inline-start:0; }\n        :host([nested]) #settings { display:none; }\n        :host([nested][single-hub]) header { display:none; }\n        #hub-tabs[hidden], wiser-schedule-card[hidden] { display: none; }\n        .hub-tab { flex: 0 0 auto; min-height: 48px; padding: 0 24px;\n          border: 0; border-bottom: 2px solid transparent; background: transparent;\n          color: var(--secondary-text-color); font: inherit; cursor: pointer; }\n        .hub-tab[aria-selected="true"] { color: var(--app-header-text-color, var(--primary-text-color));\n          border-bottom-color: currentColor; }\n        .hub-tab:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }\n        @media (max-width: 600px) {\n          header { gap: 8px; padding: 0 8px; }\n          #hub-tabs { margin-inline-start: 0; }\n          h1 { flex: 0 1 auto; min-width: 0; max-width: 30%; font-size: 16px; }\n          .hub-tab { padding: 0 12px; }\n        }\n        wiser-schedule-card { display: flex; flex-direction: column; flex: 1; min-width: 0; }\n      </style>\n      <header><ha-button id="menu" appearance="plain" aria-label="Toggle sidebar"><ha-icon icon="mdi:menu"></ha-icon></ha-button>\n        <h1 id="panel-title">Wiser Schedules</h1>\n        <nav id="hub-tabs" role="tablist" aria-label="Wiser hubs" hidden></nav>\n        <ha-button id="settings" appearance="plain" aria-label="Edit schedule card settings" title="Edit schedule card settings" disabled>\n          <ha-icon icon="mdi:cog"></ha-icon>\n      </ha-button></header>\n      <ha-dialog id="editor-dialog" header-title="Panel settings" width="medium">\n        <div id="editors"></div><p id="editor-error" role="alert"></p>\n        <div class="dialog-actions" id="editor-actions" slot="footer">\n          <span class="editor-version">Wiser Schedule Card · ${fe}</span>\n          <ha-button id="cancel" appearance="plain">Cancel</ha-button>\n          <ha-button id="save">Save</ha-button>\n        </div>\n      </ha-dialog>\n      <main><p id="loading" role="status">Loading Wiser schedules…</p></main>`,this.shadowRoot.getElementById("menu").addEventListener("click",()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}),this.shadowRoot.getElementById("settings").addEventListener("click",()=>this._openEditor()),this.shadowRoot.getElementById("cancel").addEventListener("click",()=>this._closeEditor()),this.shadowRoot.getElementById("save").addEventListener("click",()=>this._saveEditor()),this.shadowRoot.getElementById("editor-dialog").addEventListener("closed",()=>this._closeEditor()),this.shadowRoot.getElementById("editor-dialog").addEventListener("close-dialog",()=>this._closeEditor()),this._editors=[],this._cards=[],this._generation=0}_t(e,t="",i=""){return Ct(this._hass,e,t,i)}_editorHeading(){const e=this._config?.hubs||[],t=e.includes(this._activeHub)?this._activeHub:e[0];return t?this._t("wiser.panel.settings_for_hub","{hub}",t):this._t("wiser.panel.settings")}_updateEditorHeading(){const e=this.shadowRoot.getElementById("editor-dialog"),t=this._editorHeading();e.setAttribute("header-title",t);try{e.headerTitle=t}catch{}e.heading=t}_localizeControls(){const e=this.shadowRoot;e.getElementById("panel-title").textContent=this._t("wiser.panel.title"),e.getElementById("hub-tabs").setAttribute("aria-label",this._t("wiser.panel.hubs"));for(const[t,i]of[["menu","wiser.panel.menu"],["settings","wiser.panel.edit_settings"]]){const s=e.getElementById(t);s.setAttribute("aria-label",this._t(i)),s.title=this._t(i)}const t=e.getElementById("loading");t&&(t.textContent=this._t("wiser.panel.loading")),e.getElementById("cancel").textContent=this._t("wiser.panel.cancel"),e.getElementById("save").textContent=this._t("wiser.panel.save"),this._updateEditorHeading()}set hass(e){this._hass=e,this._localizeControls();for(const t of this._cards)t.hass=e;for(const t of this._editors)t.hass=e;this.shadowRoot.getElementById("settings").hidden=!e?.user?.is_admin}set panel(e){const t=e.config;JSON.stringify(t)!==JSON.stringify(this._config)&&(this._config=t,this._loadCards())}_cardConfig(e){return{...this._storedCardConfig(e),panel_mode:!0}}_storedCardConfig(e){const{name:t,panel_mode:i,...s}=this._config.card_configs?.[e]||{};return{...s,type:"custom:wiser-schedule-card",hub:e}}_activeHubStorageKey(){return`wiser-schedules-panel:${this._config.panel_id}:active-hub`}_rememberActiveHub(e){try{window.sessionStorage?.setItem(this._activeHubStorageKey(),e)}catch{}}_restoredActiveHub(){if(this._activeHub)return this._activeHub;try{return window.sessionStorage?.getItem(this._activeHubStorageKey())}catch{return}}_selectHub(e){this._activeHub=e,this._rememberActiveHub(e),this._cards.forEach((t,i)=>{const s=this._config.hubs[i]===e;t.hidden=!s,this._tabs[i].setAttribute("aria-selected",String(s)),this._tabs[i].tabIndex=s?0:-1})}_renderHubTabs(){const e=this._config.hubs,t=this.shadowRoot.getElementById("hub-tabs");e.length<=1?this.setAttribute("single-hub",""):this.removeAttribute("single-hub"),t.hidden=e.length<=1,this._tabs=e.map((t,i)=>{const s=document.createElement("button");s.type="button",s.className="hub-tab",s.textContent=t,s.id=`hub-tab-${i}`,s.setAttribute("role","tab"),s.setAttribute("aria-controls",`hub-panel-${i}`),s.addEventListener("click",()=>this._selectHub(t)),s.addEventListener("keydown",t=>{let s;if("ArrowRight"===t.key)s=(i+1)%e.length;else if("ArrowLeft"===t.key)s=(i+e.length-1)%e.length;else if("Home"===t.key)s=0;else{if("End"!==t.key)return;s=e.length-1}t.preventDefault(),this._selectHub(e[s]),this._tabs[s].focus()});const a=this._cards[i];return a.id=`hub-panel-${i}`,a.setAttribute("role","tabpanel"),a.setAttribute("aria-labelledby",s.id),s}),t.replaceChildren(...this._tabs);const i=this._restoredActiveHub();this._selectHub(e.includes(i)?i:e[0])}_closeEditor(){this.shadowRoot.getElementById("editor-dialog").open=!1,this._editors=[]}async _openEditor(){const e=this.shadowRoot.getElementById("editor-dialog");if(e.open||!this._cards.length||!this._hass?.user?.is_admin)return;const t=this.shadowRoot.getElementById("editors"),i=this.shadowRoot.getElementById("editor-error"),s=this.shadowRoot.getElementById("save"),a=this._config.hubs.includes(this._activeHub)?this._activeHub:this._config.hubs[0];this._drafts=Object.fromEntries(this._config.hubs.map(e=>[e,this._storedCardConfig(e)])),this._editors=[],i.textContent="",t.replaceChildren(),s.disabled=!0,this._updateEditorHeading(),"headerTitle"in(customElements.get("ha-dialog")?.prototype||{})||this.shadowRoot.getElementById("editor-actions").removeAttribute("slot"),e.open=!0;try{if(!window.loadCardHelpers){const e=document.createElement("partial-panel-resolver"),t=e._getRoutes?.({lovelace:{component_name:"lovelace",url_path:"lovelace"}});await(t?.routes?.lovelace?.load?.())}const i=customElements.get("wiser-schedule-card"),o=await i.getConfigElement();if(!e.open)return;const r=this._drafts[a];o.hass=this._hass,o.hideHubSelector=!0,o.hideVersion=!0,o.hideCardAppearance=!0,o.setConfig({...r}),o.addEventListener("config-changed",e=>{e.stopPropagation();const{name:t,panel_mode:i,...s}=e.detail.config;this._drafts[a]={...s,type:"custom:wiser-schedule-card",hub:a}}),t.append(o),this._editors.push(o),s.disabled=!1}catch(e){i.textContent=this._t("wiser.panel.editor_error"),console.error("Unable to open Wiser editor",e)}}async _saveEditor(){const e=this.shadowRoot.getElementById("save");e.disabled=!0;try{await this._hass.callWS({type:"wiser/panel/configure",panel_id:this._config.panel_id,configs:this._drafts}),this._config={...this._config,card_configs:{...this._config.card_configs,...this._drafts}},this._closeEditor(),this._editors=[],this._loadCards()}catch(e){this.shadowRoot.getElementById("editor-error").textContent=this._t("wiser.panel.save_error"),console.error("Unable to save Wiser panel settings",e)}finally{e.disabled=!1}}async _loadCards(){const e=++this._generation,t=this._config,i=this.shadowRoot.querySelector("main");try{const s=customElements.get("wiser-schedule-card");if(1!==s?.panelApiVersion)throw new Error(this._t("wiser.panel.version_error"));if(e!==this._generation)return;const a=t.hubs.map(e=>{const t=document.createElement("wiser-schedule-card");return t.setAttribute("panel-mode",""),t.setConfig(this._cardConfig(e)),t.hass=this._hass,t});this._cards=a,i.replaceChildren(...a),this._renderHubTabs(),this.shadowRoot.getElementById("settings").disabled=!1}catch(t){if(e!==this._generation)return;this._cards=[],this.shadowRoot.getElementById("hub-tabs").hidden=!0,this.shadowRoot.getElementById("settings").disabled=!0;const s=document.createElement("p");s.setAttribute("role","alert"),s.textContent=t.message||this._t("wiser.panel.load_error");const a=document.createElement("ha-button");a.textContent=this._t("wiser.panel.retry"),a.addEventListener("click",()=>this._loadCards()),i.replaceChildren(s,a),console.error("Unable to load Wiser schedules",t)}}}customElements.get("wiser-schedules-panel")||customElements.define("wiser-schedules-panel",fs),console.info(`%c  WISER-SCHEDULE-CARD \n%c  ${zt("common.version")} ${fe}    `,"color: orange; font-weight: bold; background: black","color: white; font-weight: bold; background: dimgray"),window.customCards=window.customCards||[],window.customCards.some(e=>"wiser-schedule-card"===e.type)||window.customCards.push({type:"wiser-schedule-card",name:"Wiser Schedule Card",description:"A card to manage Wiser schedules",preview:!1});let bs=class extends ce{constructor(){super(...arguments),this._view=xe.Overview,this.component_loaded=!1,this._schedule_id=0,this._schedule_type="heating",this._homeView="schedules",this._schedulesHomeMounted=!0,this._overviewHomeMounted=!1,this._target_type="heating",this._returnView=xe.Overview,this._schedulesHomeReady=!1,this._overviewHomeReady=!1,this._preserveNavigationHeight=()=>{const e=Math.ceil(this.getBoundingClientRect().height);e>(Number.parseFloat(this.style.getPropertyValue("--wiser-navigation-min-height"))||0)&&this.style.setProperty("--wiser-navigation-min-height",`${e}px`)}}static async getConfigElement(){return document.createElement("wiser-schedule-card-editor")}static getStubConfig(){return{}}setConfig(e){var t;if(!e)throw new Error(zt("common.invalid_configuration"));e.test_gui&&function(){var e=document.querySelector("home-assistant");if(e=(e=(e=(e=(e=(e=(e=(e=e&&e.shadowRoot)&&e.querySelector("home-assistant-main"))&&e.shadowRoot)&&e.querySelector("app-drawer-layout partial-panel-resolver"))&&e.shadowRoot||e)&&e.querySelector("ha-panel-lovelace"))&&e.shadowRoot)&&e.querySelector("hui-root")){var t=e.lovelace;return t.current_view=e.___curView,t}return null}().setEditMode(!0),this.config=Object.assign(Object.assign({name:"Wiser Schedule"},e),{home_screen:"devices"===e.home_screen?"overview":null!==(t=e.home_screen)&&void 0!==t?t:"schedules"})}set hass(e){this._hass=e}processConfigSchedule(){var e,t,i;(null===(e=this.config)||void 0===e?void 0:e.selected_schedule)?(this._schedule_type=null===(t=this.config)||void 0===t?void 0:t.selected_schedule.split("|")[0],this._schedule_id=parseInt(null===(i=this.config)||void 0===i?void 0:i.selected_schedule.split("|")[1]),this._view=xe.ScheduleEdit):(this._schedule_type="",this._schedule_id=0,this._view=xe.Overview)}getCardSize(){return 9}willUpdate(e){var t,i,s;e.has("config")?(this.style.removeProperty("--wiser-navigation-min-height"),this._returnView=xe.Overview,this._homeView=(null===(t=this.config)||void 0===t?void 0:t.home_screen)||"schedules",this._resetHomeViews(),this.processConfigSchedule()):(e.has("_view")||e.has("_homeView"))&&(this._preserveNavigationHeight(),e.has("_view")&&this._view!==xe.Overview&&this._view!==xe.RoomSchedule&&this._resetHomeViews()),this.component_loaded=null!==(s=null===(i=this._hass)||void 0===i?void 0:i.config.components.includes("wiser"))&&void 0!==s&&s}render(){if(!this._hass||!this.config)return B``;const e=`${this.config.hide_card_borders?"border-width: 0px;":""}${this.config.hide_card_background?"background: transparent; box-shadow: none; backdrop-filter: none;":""}`;return this.component_loaded?this._view===xe.Tariffs?B`<ha-card style=${e}
        ><div class="card-content" @home-view-changed=${this._homeViewChanged}>
          <wiser-tariff-schedule .hass=${this._hass} .config=${this.config}></wiser-tariff-schedule></div
      ></ha-card>`:this._view===xe.Overview||this._view===xe.RoomSchedule?B`<ha-card style=${e}>
        <div class="card-content" @home-view-changed=${this._homeViewChanged}>
          ${this._view===xe.Overview&&this._schedulesHomeMounted?B`<div class="home-view" ?hidden=${"schedules"!==this._homeView}>
                  <wiser-schedules-home
                    .hass=${this._hass}
                    .config=${this.config}
                    @wiser-view-ready=${()=>this._homeViewReady("schedules")}
                    @addScheduleClick=${this._addScheduleClick}
                    @scheduleClick=${e=>{this._schedule_id=e.detail.Id,this._schedule_type=e.detail.Type,this._returnView=xe.Overview,this._view=xe.ScheduleEdit}}
                  ></wiser-schedules-home>
                </div>`:""}
          ${this._overviewHomeMounted||this._view===xe.RoomSchedule?B`<div class="home-view" ?hidden=${this._view===xe.Overview&&"overview"!==this._homeView}>
                  ${this._renderRoomSchedules()}
                </div>`:""}
        </div>
      </ha-card>`:this._view==xe.ScheduleEdit&&this._schedule_id?B`
        <ha-card style=${e}>
          <div
            class="card-content"
            @home-view-changed=${e=>{"schedules"!==e.detail&&"overview"!==e.detail||(this._homeView=e.detail)}}
          >
            <wiser-schedule-edit-card
              .hass=${this._hass}
              .config=${this.config}
              .schedule_id=${this._schedule_id}
              .schedule_type=${this._schedule_type}
              @backClick=${this._backClick}
              @editClick=${this._editClick}
              @copyClick=${this._copyClick}
              @scheduleDeleted=${this._scheduleDeleted}
            ></wiser-schedule-edit-card>
          </div>
        </ha-card>
      `:this._view==xe.ScheduleAdd?B`
        <ha-card style=${e}>
          <div
            class="card-content"
            @home-view-changed=${e=>{"schedules"!==e.detail&&"overview"!==e.detail||(this._homeView=e.detail)}}
          >
            <wiser-schedule-add-card
              .assign_to=${this._returnView===xe.RoomSchedule?this._room_id:void 0}
              .allowed_types=${this._returnView===xe.RoomSchedule?[this._target_type]:void 0}
              .hass=${this._hass}
              .config=${this.config}
              @backClick=${this._backClick}
              @scheduleAdded=${this._scheduleAdded}
            ></wiser-schedule-add-card>
          </div>
        </ha-card>
      `:this._view==xe.ScheduleCopy?B`
        <ha-card style=${e}>
          <div
            class="card-content"
            @home-view-changed=${e=>{"schedules"!==e.detail&&"overview"!==e.detail||(this._homeView=e.detail)}}
          >
            <wiser-schedule-copy-card
              .hass=${this._hass}
              .config=${this.config}
              .schedule_id=${this._schedule_id}
              .schedule_type=${this._schedule_type}
              @backClick=${this._backClick}
              @scheduleCopied=${this._scheduleCopied}
            ></wiser-schedule-copy-card>
          </div>
        </ha-card>
      `:B``:B`<ha-card style=${e}
        ><div class="status" role="status">${zt("common.integration_unavailable")}</div></ha-card
      >`}_resetHomeViews(){this._pendingHomeView=void 0,this._schedulesHomeMounted="schedules"===this._homeView,this._overviewHomeMounted="overview"===this._homeView,this._schedulesHomeReady=!1,this._overviewHomeReady=!1}_homeViewChanged(e){const t=e.detail;if("tariffs"===t)return void(this._view=xe.Tariffs);if(this._view===xe.Tariffs&&("schedules"===t||"overview"===t))return this._homeView=t,this._view=xe.Overview,void this._resetHomeViews();if("schedules"!==t&&"overview"!==t)return;if(t===this._homeView)return void(this._pendingHomeView=void 0);"schedules"===t?this._schedulesHomeMounted=!0:this._overviewHomeMounted=!0;("schedules"===t?this._schedulesHomeReady:this._overviewHomeReady)?(this._pendingHomeView=void 0,this._homeView=t):this._pendingHomeView=t}_homeViewReady(e){"schedules"===e?this._schedulesHomeReady=!0:this._overviewHomeReady=!0,this._pendingHomeView===e&&(this._pendingHomeView=void 0,this._homeView=e)}_renderRoomSchedules(){return B`<wiser-room-schedules
      .hass=${this._hass}
      .config=${this.config}
      .room_id=${this._view===xe.RoomSchedule?this._room_id:void 0}
      .target_type=${this._target_type}
      .created_schedule=${this._created_schedule}
      @wiser-view-ready=${()=>{this._view===xe.Overview&&this._homeViewReady("overview")}}
      @createdScheduleOpened=${()=>{this._created_schedule=void 0}}
      @roomClick=${e=>{this._room_id=e.detail.id,this._target_type=e.detail.kind,this._view=xe.RoomSchedule}}
      @roomsBack=${()=>{this._view=xe.Overview}}
      @scheduleAction=${e=>{this._schedule_id=e.detail.schedule_id,this._schedule_type=e.detail.schedule_type,this._returnView=xe.RoomSchedule,this._view=xe.ScheduleCopy}}
      @addScheduleClick=${this._addScheduleClick}
    ></wiser-room-schedules>`}_addScheduleClick(){this._returnView=this._view,this._view=xe.ScheduleAdd}_editClick(){this._view=xe.ScheduleEdit}_copyClick(){this._view=xe.ScheduleCopy}_backClick(e){e.detail?this._view=e.detail===xe.ScheduleEdit&&this._returnView===xe.RoomSchedule?xe.RoomSchedule:e.detail:this._view=this._returnView}_scheduleDeleted(){this._view=this._returnView}_scheduleAdded(e){var t;if(this._created_schedule=e.detail,"schedules"===(null===(t=this.config)||void 0===t?void 0:t.home_screen)&&e.detail)return this._schedule_id=e.detail.Id,this._schedule_type=e.detail.Type,void(this._view=xe.ScheduleEdit);this._view=this._returnView}_scheduleCopied(e){if(e.detail)return this._schedule_id=e.detail.Id,this._schedule_type=e.detail.Type,this._returnView=xe.Overview,void(this._view=xe.ScheduleEdit);this._view=this._returnView===xe.RoomSchedule?xe.RoomSchedule:xe.ScheduleEdit}};bs.panelApiVersion=1,bs.styles=n`
    :host {
      font-size: calc(14px + 1pt);
      --mdc-typography-body1-font-size: calc(16px + 1pt);
      --mdc-typography-subtitle1-font-size: calc(16px + 1pt);
      --ha-font-size-m: calc(14px + 1pt);
      display: block;
      min-height: var(--wiser-navigation-min-height, 0px);
      color: var(--primary-text-color);
    }
    ha-card {
      flex: 1;
      overflow: hidden;
    }
    :host([panel-mode]) ha-card {
      border-width: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
    }
    .card-content {
      box-sizing: border-box;
      padding: 22px 20px 20px;
    }
    :host([panel-mode]) .card-content {
      padding: 24px clamp(12px, 3vw, 32px) 40px;
    }
    .status {
      padding: 20px;
      color: var(--secondary-text-color);
    }
    @media (max-width: 400px) {
      .card-content {
        padding: 18px 12px 12px;
      }
      :host([panel-mode]) .card-content {
        padding: 20px 16px 32px;
      }
    }
    .home-view[hidden] {
      display: none;
    }
  `,e([me({attribute:!1})],bs.prototype,"_hass",void 0),e([ge()],bs.prototype,"config",void 0),e([ge()],bs.prototype,"_view",void 0),e([ge()],bs.prototype,"component_loaded",void 0),e([ge()],bs.prototype,"_schedule_id",void 0),e([ge()],bs.prototype,"_schedule_type",void 0),e([ge()],bs.prototype,"_room_id",void 0),e([ge()],bs.prototype,"_homeView",void 0),e([ge()],bs.prototype,"_schedulesHomeMounted",void 0),e([ge()],bs.prototype,"_overviewHomeMounted",void 0),e([ge()],bs.prototype,"_target_type",void 0),e([ge()],bs.prototype,"_created_schedule",void 0),bs=e([t("wiser-schedule-card")],bs);export{bs as WiserScheduleCard};
