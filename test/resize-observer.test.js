import { expect, fixture, fixtureCleanup, html, nextFrame, oneEvent } from '@open-wc/testing';
import sinon from 'sinon';
import { ResizeObserverElement } from '../src/resize-observer.js';

ResizeObserverElement.define();

const eventName = 'resize-observer-change';

async function waitForResizeCycle() {
  await nextFrame();
  await nextFrame();
}

describe('<resize-observer>', () => {
  afterEach(() => {
    fixtureCleanup();
    sinon.restore();
  });

  describe('definition', () => {
    it('is defined as a custom element', () => {
      expect(customElements.get('resize-observer')).to.equal(ResizeObserverElement);
    });

    it('can be defined multiple times without throwing', () => {
      expect(() => ResizeObserverElement.define()).not.to.throw();
    });

    it('can be defined with a custom prefix', () => {
      class PrefixedResizeObserverElement extends ResizeObserverElement {}

      PrefixedResizeObserverElement.define({ prefix: 'test' });

      expect(customElements.get('test-resize-observer')).to.equal(PrefixedResizeObserverElement);
    });

    it('passes accessibility test', async () => {
      const el = await fixture(html` <resize-observer></resize-observer> `);

      await expect(el).to.be.accessible();
    });
  });

  describe('attributes - properties', () => {
    it('has the expected default properties', async () => {
      const el = await fixture(html` <resize-observer></resize-observer> `);

      expect(el.paused).to.be.false;
      expect(el.hasAttribute('paused')).to.be.false;
    });

    it('initializes properties from attributes', async () => {
      const el = await fixture(html` <resize-observer paused></resize-observer> `);

      expect(el.paused).to.be.true;
      expect(el.hasAttribute('paused')).to.be.true;
    });

    it('reflects property changes to attributes', async () => {
      const el = await fixture(html` <resize-observer></resize-observer> `);

      el.paused = true;

      expect(el.paused).to.be.true;
      expect(el.hasAttribute('paused')).to.be.true;

      el.paused = false;

      expect(el.paused).to.be.false;
      expect(el.hasAttribute('paused')).to.be.false;
    });

    it('reflects attribute changes to properties', async () => {
      const el = await fixture(html` <resize-observer></resize-observer> `);

      el.setAttribute('paused', '');

      expect(el.paused).to.be.true;

      el.removeAttribute('paused');

      expect(el.paused).to.be.false;
    });

    it('treats paused as a boolean attribute regardless of its value', async () => {
      const el = await fixture(html` <resize-observer paused="false"></resize-observer> `);

      expect(el.paused).to.be.true;
    });

    it('upgrades properties set before the element is defined', async () => {
      const el = await fixture(html` <upgrade-test-resize-observer></upgrade-test-resize-observer> `);

      el.paused = true;

      class UpgradeTestResizeObserverElement extends ResizeObserverElement {}

      UpgradeTestResizeObserverElement.define({ prefix: 'upgrade-test' });

      expect(el.paused).to.be.true;
      expect(el.hasAttribute('paused')).to.be.true;
      expect(Object.hasOwn(el, 'paused')).to.be.false;
    });
  });

  describe('slots', () => {
    it('renders a default slot', async () => {
      const el = await fixture(html` <resize-observer></resize-observer> `);

      expect(el.shadowRoot.querySelector('slot:not([name])')).to.exist;
    });

    it('accepts multiple elements in the default slot', async () => {
      const el = await fixture(html`
        <resize-observer>
          <div>First element</div>
          <div>Second element</div>
        </resize-observer>
      `);

      const slot = el.shadowRoot.querySelector('slot');

      expect(slot.assignedElements()).to.have.lengthOf(2);
    });
  });

  describe('custom events', () => {
    it('dispatches a resize-observer-change event when observation starts', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      const target = el.firstElementChild;
      const event = oneEvent(el, eventName);

      el.paused = false;

      const { detail } = await event;

      expect(detail.entries).to.be.an('array');
      expect(detail.entries).to.have.lengthOf(1);
      expect(detail.entries[0]).to.be.instanceOf(ResizeObserverEntry);
      expect(detail.entries[0].target).to.equal(target);
    });

    it('dispatches a resize-observer-change event when an observed element is resized', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      const target = el.firstElementChild;
      const initialEvent = oneEvent(el, eventName);

      el.paused = false;

      await initialEvent;
      await nextFrame();

      const event = oneEvent(el, eventName);

      target.style.width = '200px';

      const { detail } = await event;

      expect(detail.entries[0].target).to.equal(target);
      expect(detail.entries[0].contentRect.width).to.equal(200);
    });

    it('dispatches resize entries for multiple observed elements', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
          <div style="width: 150px; height: 150px;"></div>
        </resize-observer>
      `);

      const event = oneEvent(el, eventName);

      el.paused = false;

      const { detail } = await event;
      const targets = detail.entries.map(entry => entry.target);

      expect(targets).to.have.members([...el.children]);
    });

    it('dispatches a bubbling and composed event', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      const event = oneEvent(el.parentElement, eventName);

      el.paused = false;

      const resizeEvent = await event;

      expect(resizeEvent).to.be.instanceOf(CustomEvent);
      expect(resizeEvent.bubbles).to.be.true;
      expect(resizeEvent.composed).to.be.true;
      expect(resizeEvent.cancelable).to.be.false;
    });

    it('does not dispatch resize events when initially paused', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      const handler = sinon.spy();

      el.addEventListener(eventName, handler);
      el.firstElementChild.style.width = '200px';

      await waitForResizeCycle();

      sinon.assert.notCalled(handler);
    });
  });

  describe('element behavior', () => {
    it('stops observation when paused', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      const initialEvent = oneEvent(el, eventName);

      el.paused = false;

      await initialEvent;

      const handler = sinon.spy();

      el.addEventListener(eventName, handler);
      el.paused = true;
      el.firstElementChild.style.width = '200px';

      await waitForResizeCycle();

      sinon.assert.notCalled(handler);
    });

    it('resumes observation when unpaused', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      const initialEvent = oneEvent(el, eventName);

      el.paused = false;

      await initialEvent;

      el.paused = true;
      el.firstElementChild.style.width = '200px';

      await waitForResizeCycle();

      const event = oneEvent(el, eventName);

      el.paused = false;

      const { detail } = await event;

      expect(detail.entries[0].contentRect.width).to.equal(200);
    });

    it('does not restart observation when the boolean state of paused is unchanged', async () => {
      const el = await fixture(html` <resize-observer paused></resize-observer> `);

      const disconnect = sinon.spy(ResizeObserver.prototype, 'disconnect');

      el.setAttribute('paused', 'true');
      el.setAttribute('paused', 'false');

      sinon.assert.notCalled(disconnect);
      expect(el.paused).to.be.true;
    });

    it('observes dynamically added elements', async () => {
      const el = await fixture(html` <resize-observer></resize-observer> `);

      const target = document.createElement('div');

      target.style.width = '100px';
      target.style.height = '100px';

      const event = oneEvent(el, eventName);

      el.appendChild(target);

      const { detail } = await event;

      expect(detail.entries[0].target).to.equal(target);
    });

    it('stops observing dynamically removed elements', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      const target = el.firstElementChild;
      const initialEvent = oneEvent(el, eventName);

      el.paused = false;

      await initialEvent;

      const slot = el.shadowRoot.querySelector('slot');
      const slotChange = oneEvent(slot, 'slotchange');

      // Keep the removed element connected to the document.
      el.parentElement.appendChild(target);

      await slotChange;
      await waitForResizeCycle();

      const handler = sinon.spy();

      el.addEventListener(eventName, handler);
      target.style.width = '200px';

      await waitForResizeCycle();

      sinon.assert.notCalled(handler);
    });

    it('does not observe text nodes', async () => {
      const el = await fixture(html` <resize-observer paused> Some text </resize-observer> `);

      const handler = sinon.spy();

      el.addEventListener(eventName, handler);
      el.paused = false;
      el.firstChild.textContent = 'Updated text';

      await waitForResizeCycle();

      sinon.assert.notCalled(handler);
    });

    it('observes the current slotted elements when resumed', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      const target = document.createElement('div');

      target.style.width = '200px';
      target.style.height = '200px';

      el.replaceChildren(target);

      await waitForResizeCycle();

      const event = oneEvent(el, eventName);

      el.paused = false;

      const { detail } = await event;

      expect(detail.entries).to.have.lengthOf(1);
      expect(detail.entries[0].target).to.equal(target);
    });

    it('disconnects the observer when removed from the DOM', async () => {
      const el = await fixture(html` <resize-observer></resize-observer> `);

      const disconnect = sinon.spy(ResizeObserver.prototype, 'disconnect');

      el.remove();

      sinon.assert.calledOnce(disconnect);
    });

    it('does not restart observation when properties change while disconnected', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      el.remove();

      const observe = sinon.spy(ResizeObserver.prototype, 'observe');

      el.paused = false;

      sinon.assert.notCalled(observe);
    });

    it('restarts observation when reconnected to the DOM', async () => {
      const el = await fixture(html`
        <resize-observer paused>
          <div style="width: 100px; height: 100px;"></div>
        </resize-observer>
      `);

      const parent = el.parentElement;
      const initialEvent = oneEvent(el, eventName);

      el.paused = false;

      await initialEvent;
      await nextFrame();

      el.remove();
      el.firstElementChild.style.width = '200px';

      const event = oneEvent(el, eventName);

      parent.appendChild(el);

      const { detail } = await event;

      expect(detail.entries[0].contentRect.width).to.equal(200);
    });

    it('preserves observation during state-preserving moves', async function () {
      if (typeof Element.prototype.moveBefore !== 'function') {
        this.skip();
        return;
      }

      const container = await fixture(html`
        <div>
          <div class="first">
            <resize-observer paused>
              <div style="width: 100px; height: 100px;"></div>
            </resize-observer>
          </div>
          <div class="second"></div>
        </div>
      `);

      const el = container.querySelector('resize-observer');
      const destination = container.querySelector('.second');
      const initialEvent = oneEvent(el, eventName);

      el.paused = false;

      await initialEvent;
      await waitForResizeCycle();

      const disconnect = sinon.spy(ResizeObserver.prototype, 'disconnect');
      const observe = sinon.spy(ResizeObserver.prototype, 'observe');

      destination.moveBefore(el, null);

      expect(el.parentElement).to.equal(destination);

      sinon.assert.notCalled(disconnect);
      sinon.assert.notCalled(observe);

      const event = oneEvent(el, eventName);

      el.firstElementChild.style.width = '200px';

      const { detail } = await event;

      expect(detail.entries[0].contentRect.width).to.equal(200);
    });
  });
});
