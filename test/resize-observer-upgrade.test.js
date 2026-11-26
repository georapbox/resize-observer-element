import { expect, fixture, fixtureCleanup, html } from '@open-wc/testing';
import { ResizeObserverElement } from '../src/resize-observer.js';

describe('resize-observer upgrading', () => {
  afterEach(() => {
    fixtureCleanup();
  });

  it('should preserve properties set before the custom element is defined', async () => {
    const container = await fixture(html`<div></div>`);
    const el = document.createElement('resize-observer');

    // Set properties before upgrading
    el.paused = true;

    // Define and explicitly upgrade the custom element
    ResizeObserverElement.define();
    customElements.upgrade(el);

    // Connect the element so connectedCallback runs
    container.appendChild(el);

    expect(el.getAttribute('paused')).to.equal('');
  });
});
