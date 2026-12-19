'use strict';

const readingPositions = new Map();
try {
  for (const [key, value] of JSON.parse(accountStorage.getItem('atlas.positions') || '[]')) readingPositions.set(key, value);
} catch { /* Fresh session. */ }
let activeReading = null;
let positionTimer;
let positionObserver;
function storePosition(key, value) {
  readingPositions.set(key, value);
  try { accountStorage.setItem('atlas.positions', JSON.stringify([...readingPositions])); } catch {}
  syncField(key, value);
}

function rememberReading() {
  clearTimeout(positionTimer);
  const view = activeReading;
  if (!view?.dirty || !view.root.isConnected || view.waiting) return;
  view.dirty = false;
  const top = view.scroller.scrollTop;
  const edge = view.scroller === document.scrollingElement ? 0 : view.root.getBoundingClientRect().top + view.root.clientTop;
  const blocks = [...view.root.querySelectorAll('h2,h3,p,pre,tr,li,figure,summary,.source-page-label')];
  const anchor = blocks.findIndex(el => el.getClientRects().length && el.getBoundingClientRect().bottom > edge);
  const offset = anchor < 0 ? 0 : edge - blocks[anchor].getBoundingClientRect().top;
  const open = [...view.root.querySelectorAll('details')].flatMap((el,i) => el.open ? [i] : []);
  const content = view.root.querySelector('[data-read-chapter],[data-read-lesson]');
  const coverage = content && readingSessions.get(content);
  storePosition(view.key, {top, anchor, offset, open, windowTop:window.scrollY,
    coverage: coverage ? {height:coverage.height,ranges:coverage.ranges,elapsed:coverage.elapsed} : undefined});
}

function startReadingPosition(explicit = false) {
  clearTimeout(positionTimer);
  positionObserver?.disconnect();
  activeReading = null;
  const region = main.querySelector('.chapter-fragment');
  const root = region || main.querySelector('.source-content');
  if (!root) return;
  const key = 'position:' + (currentPage === 'reader' ? '#reader/' + currentTopic.id :
    currentPage === 'topic' && !showInterviewQuestions ? '#topic/' + currentTopic.id + '/' + chapterCardIndex :
    region?.dataset.lldSectionKey || main.querySelector('[data-study-review]')?.dataset.studyReview || location.hash);
  const view = {key, root, scroller: region || document.scrollingElement, dirty:false, waiting:false};
  activeReading = view;
  const saved = readingPositions.get(key);
  if (explicit || !saved) return;
  function restore() {
    if (activeReading !== view) return;
    if (root.querySelector('[data-structured-card]:not([data-read-lesson])')) {
      view.waiting = true;
      return;
    }
    positionObserver?.disconnect();
    view.waiting = false;
    if (region) window.scrollTo(0,saved.windowTop || 0);
    const details = root.querySelectorAll('details');
    for (const i of saved.open || []) if (details[i]) details[i].open = true;
    const content = root.querySelector('[data-read-chapter],[data-read-lesson]');
    if (content && saved.coverage?.height > 0) {
      const height = content.getBoundingClientRect().height;
      if (height > 0) {
        const scale = height / saved.coverage.height;
        readingSessions.set(content, {height, ranges:saved.coverage.ranges.map(([a,b]) => [a*scale,b*scale]),
          elapsed:saved.coverage.elapsed, last:0});
      }
    }
    const block = root.querySelectorAll('h2,h3,p,pre,tr,li,figure,summary,.source-page-label')[saved.anchor];
    const edge = region ? root.getBoundingClientRect().top + root.clientTop : 0;
    view.scroller.scrollTop = block?.getClientRects().length
      ? view.scroller.scrollTop + block.getBoundingClientRect().top - edge + saved.offset : saved.top;
  }
  restore();
  if (view.waiting) {
    positionObserver = new MutationObserver(restore);
    positionObserver.observe(root, {childList:true, subtree:true, attributes:true, attributeFilter:['data-read-lesson']});
  }
}

function readingMoved(event) {
  if (!activeReading || activeReading.waiting ||
      !(event.target === document || event.target === activeReading.root || (event.type === 'toggle' && activeReading.root.contains(event.target)))) return;
  activeReading.dirty = true;
  clearTimeout(positionTimer);
  positionTimer = setTimeout(rememberReading, 250);
}
document.addEventListener('scroll', readingMoved, true);
document.addEventListener('toggle', readingMoved, true);
window.addEventListener('pagehide', rememberReading);
document.addEventListener('visibilitychange', () => { if (document.hidden) rememberReading(); });
