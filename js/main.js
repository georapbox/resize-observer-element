const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
const basePath = isLocal ? '../..' : '..';
const componentUrl = `${basePath}/dist/resize-observer.js`;

const { ResizeObserverElement } = await import(componentUrl);
ResizeObserverElement.define();

const resizeObserverEl = document.getElementById('resizeObserver');
const resizableEl = document.getElementById('resizeElement');

const widthRange = document.getElementById('widthRange');
const heightRange = document.getElementById('heightRange');

const widthValue = document.getElementById('widthValue');
const heightValue = document.getElementById('heightValue');

const resizeWidth = document.getElementById('resizeWidth');
const resizeHeight = document.getElementById('resizeHeight');

const observerStatus = document.getElementById('observerStatus');
const toggleObserverButton = document.getElementById('toggleObserver');
const resetSizeButton = document.getElementById('resetSize');

function updateSize() {
  const width = `${widthRange.value}px`;
  const height = `${heightRange.value}px`;

  resizableEl.style.width = width;
  resizableEl.style.height = height;

  widthValue.value = width;
  heightValue.value = height;
}

function handleResize(evt) {
  console.log('resize-observer-change', evt.detail.entries);

  const { width, height } = evt.detail.entries[0].contentRect;

  resizeWidth.textContent = `${Math.round(width)}px`;
  resizeHeight.textContent = `${Math.round(height)}px`;
}

function toggleObserver() {
  resizeObserverEl.paused = !resizeObserverEl.paused;

  const paused = resizeObserverEl.paused;

  toggleObserverButton.textContent = paused ? 'Resume observer' : 'Pause observer';

  observerStatus.textContent = paused ? 'Paused' : 'Observing';

  observerStatus.toggleAttribute('data-paused', paused);
}

function resetSize() {
  widthRange.value = widthRange.defaultValue;
  heightRange.value = heightRange.defaultValue;

  updateSize();
}

widthRange.addEventListener('input', updateSize);
heightRange.addEventListener('input', updateSize);

resizeObserverEl.addEventListener('resize-observer-change', handleResize);
toggleObserverButton.addEventListener('click', toggleObserver);
resetSizeButton.addEventListener('click', resetSize);
