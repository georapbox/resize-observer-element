/*!
 * @georapbox/resize-observer-element
 * A custom element that provides a declarative interface to the ResizeObserver API.
 *
 * @version 3.0.0
 * @homepage https://github.com/georapbox/resize-observer-element#readme
 * @author George Raptis <georapbox@gmail.com>
 * @license MIT
 */
var a=`
  :host {
    display: contents;
  }
`,o=document.createElement("template");o.innerHTML=`
  <style>${a}</style>
  <slot></slot>
`;var i=class extends HTMLElement{#t=null;#e=null;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"}),e.appendChild(o.content.cloneNode(!0))),this.#t=e.querySelector("slot")}static get observedAttributes(){return["paused"]}attributeChangedCallback(e,t,s){e==="paused"&&t===null!=(s===null)&&(this.paused?this.#n():this.#s())}get paused(){return this.hasAttribute("paused")}set paused(e){this.toggleAttribute("paused",!!e)}connectedCallback(){this.isConnected&&(this.#a("paused"),typeof ResizeObserver=="function"&&(this.#e=new ResizeObserver(this.#o),this.paused||this.#s(),this.#t?.addEventListener("slotchange",this.#i)))}disconnectedCallback(){this.#n(),this.#e=null,this.#t?.removeEventListener("slotchange",this.#i)}connectedMoveCallback(){}#s(){if(!(!this.#e||!this.#t)){this.#e.disconnect();for(let e of this.#t.assignedElements())this.#e.observe(e)}}#n(){this.#e?.disconnect()}#i=()=>{this.paused||this.#s()};#o=e=>{this.#r("resize-observer-change",{entries:e})};#r(e,t,{cancelable:s=!1}={}){let n={bubbles:!0,composed:!0,cancelable:s},r=t===void 0?new Event(e,n):new CustomEvent(e,{...n,detail:t});return this.dispatchEvent(r)}#a(e){let t=this;if(Object.hasOwn(t,e)){let s=t[e];delete t[e],t[e]=s}}static define(e={}){let{prefix:t="",registry:s=globalThis.customElements}=e;if(!s)return;let n=t?`${t}-resize-observer`:"resize-observer";s.get(n)||s.define(n,this)}};export{i as ResizeObserverElement};
//# sourceMappingURL=resize-observer.js.map
