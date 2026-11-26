const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
const basePath = isLocal ? '../..' : '..';
const componentUrl = `${basePath}/dist/resize-observer.js`;

const { ResizeObserverElement } = await import(componentUrl);
ResizeObserverElement.define();

const toggleObserverButton = document.getElementById('toggleObserver');
const resizeObserverEl = document.querySelector('resize-observer');

function handleResize(evt) {
  console.log('resize-observer-change', evt.detail.entries);

  const entry = evt.detail.entries[0];
  const target = entry.target;
  const widthEl = target.querySelector('code.width');
  const heightEl = target.querySelector('code.height');

  if (widthEl) {
    widthEl.innerHTML = `width: ${Math.ceil(entry.contentRect.width)}px`;
  }

  if (heightEl) {
    heightEl.innerHTML = `height: ${Math.ceil(entry.contentRect.height)}px`;
  }
}

function handleToggleObserverButtonClick(evt) {
  resizeObserverEl.paused = !resizeObserverEl.paused;
  evt.target.textContent = `${resizeObserverEl.paused ? 'Enable' : 'Disable'} observer`;
}

resizeObserverEl.addEventListener('resize-observer-change', handleResize);
toggleObserverButton.addEventListener('click', handleToggleObserverButtonClick);
