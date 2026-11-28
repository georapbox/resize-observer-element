// @ts-check

const styles = /* css */ `
  :host {
    display: contents;
  }
`;

const template = document.createElement('template');

template.innerHTML = /* html */ `
  <style>${styles}</style>
  <slot></slot>
`;

/**
 * A custom element that provides a declarative interface to the ResizeObserver API.
 *
 * @documentation https://github.com/georapbox/resize-observer-element
 *
 * @tagname resize-observer
 * @extends HTMLElement
 *
 * @slot - The elements to observe for size changes.
 *
 * @event resize-observer-change - Dispatched when the ResizeObserver reports resize observations.
 */
export class ResizeObserverElement extends HTMLElement {
  /** @type {HTMLSlotElement | null} */
  #slotEl = null;

  /** @type {ResizeObserver | null} */
  #resizeObserver = null;

  constructor() {
    super();

    let shadowRoot = this.shadowRoot;

    if (!shadowRoot) {
      shadowRoot = this.attachShadow({ mode: 'open' });
      shadowRoot.appendChild(template.content.cloneNode(true));
    }

    this.#slotEl = shadowRoot.querySelector('slot');
  }

  static get observedAttributes() {
    return ['paused'];
  }

  /**
   * Lifecycle method that is called when attributes are changed, added, removed, or replaced.
   *
   * @param {string} name - The name of the attribute.
   * @param {string | null} oldValue - The old value of the attribute.
   * @param {string | null} newValue - The new value of the attribute.
   */
  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'paused' && (oldValue === null) !== (newValue === null)) {
      this.paused ? this.#stopObserver() : this.#startObserver();
    }
  }

  /**
   * Pauses observation when enabled.
   * Removing the attribute or setting the property to false resumes observation.
   *
   * @type {boolean}
   * @attribute paused
   * @reflect
   * @default false
   */
  get paused() {
    return this.hasAttribute('paused');
  }

  set paused(value) {
    this.toggleAttribute('paused', !!value);
  }

  /**
   * Lifecycle method that is called when the element is added to the DOM.
   */
  connectedCallback() {
    if (!this.isConnected) {
      return;
    }

    this.#upgradeProperty('paused');

    if (typeof ResizeObserver === 'function') {
      this.#resizeObserver = new ResizeObserver(this.#handleResize);

      if (!this.paused) {
        this.#startObserver();
      }

      this.#slotEl?.addEventListener('slotchange', this.#handleSlotChange);
    }
  }

  /**
   * Lifecycle method that is called when the element is removed from the DOM.
   */
  disconnectedCallback() {
    this.#stopObserver();
    this.#resizeObserver = null;
    this.#slotEl?.removeEventListener('slotchange', this.#handleSlotChange);
  }

  /**
   * Lifecycle method that is called when the element is moved to a different
   * place in the DOM via `Element.moveBefore()`.
   *
   * Preserves the active ResizeObserver during state-preserving moves.
   */
  connectedMoveCallback() {}

  /**
   * Observes all elements currently assigned to the default slot,
   * replacing any previously observed elements.
   */
  #startObserver() {
    if (!this.#resizeObserver || !this.#slotEl) {
      return;
    }

    this.#resizeObserver.disconnect();

    for (const el of this.#slotEl.assignedElements()) {
      this.#resizeObserver.observe(el);
    }
  }

  /**
   * Stops observing all currently observed elements.
   */
  #stopObserver() {
    this.#resizeObserver?.disconnect();
  }

  /**
   * Updates the observed elements when the slot assignment changes,
   * unless observation is paused.
   */
  #handleSlotChange = () => {
    if (!this.paused) {
      this.#startObserver();
    }
  };

  /**
   * Dispatches a custom event with the reported resize entries.
   *
   * @param {ResizeObserverEntry[]} entries - The reported resize entries.
   */
  #handleResize = entries => {
    this.#emit('resize-observer-change', { entries });
  };

  /**
   * Dispatches an event, using CustomEvent when detail is provided.
   *
   * @template T
   * @param {string} type - The event type.
   * @param {T} [detail] - Optional event detail.
   * @param {{ cancelable?: boolean }} [options] - Event options.
   * @returns {boolean} Whether the event was not canceled.
   */
  #emit(type, detail, { cancelable = false } = {}) {
    const options = { bubbles: true, composed: true, cancelable };
    const event = detail === undefined ? new Event(type, options) : new CustomEvent(type, { ...options, detail });
    return this.dispatchEvent(event);
  }

  /**
   * Re-applies a property value that may have been set on the element
   * instance before the custom element was defined.
   *
   * This handles cases where a framework sets a property on the element
   * before its definition is loaded. Without this step, the own property
   * on the instance would shadow the class setter and prevent it from
   * running after upgrade.
   *
   * @see https://web.dev/articles/custom-elements-best-practices#make_properties_lazy
   *
   * @param {'paused'} prop - The property name to upgrade.
   */
  #upgradeProperty(prop) {
    const instance = /** @type {HTMLElement & Record<string, unknown>} */ (this);

    if (Object.hasOwn(instance, prop)) {
      const value = instance[prop];
      delete instance[prop];
      instance[prop] = value;
    }
  }

  /**
   * Registers the custom element in the specified registry, unless already defined.
   *
   * @param {{ prefix?: string, registry?: CustomElementRegistry }} [options] - Registration options.
   */
  static define(options = {}) {
    const { prefix = '', registry = globalThis.customElements } = options;

    if (!registry) {
      return;
    }

    const tagName = prefix ? `${prefix}-resize-observer` : 'resize-observer';

    if (!registry.get(tagName)) {
      registry.define(tagName, this);
    }
  }
}
