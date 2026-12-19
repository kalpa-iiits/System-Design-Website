'use strict';

// Independent keys let two open lessons save progress without replacing each other.
const reviewPrefix = accountKey('system-atlas.review.v1:');
function canonicalStudyLink(key) {
  if (key === '#lld/mock') return '#lld';
  const match = /^#lld\/mock\/([1-9]|1[0-3])$/.exec(key);
  return match ? '#lld/interview/' + (33 + Number(match[1])) : key;
}

const studyReviewed = new Set();
try {
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(reviewPrefix)) studyReviewed.add(canonicalStudyLink(key.slice(reviewPrefix.length)));
  }
} catch { /* Session-only tracking when storage is unavailable. */ }

window.addEventListener('storage', event => {
  if (event.key === null) {
    studyReviewed.clear();
    const control = document.querySelector('[data-study-review]');
    if (control) updateStudyReview(control);
    return;
  }
  if (!event.key?.startsWith(reviewPrefix)) return;
  const key = canonicalStudyLink(event.key.slice(reviewPrefix.length));
  if (event.newValue === null) studyReviewed.delete(key);
  else studyReviewed.add(key);
  const control = document.querySelector('[data-study-review]');
  if (control?.dataset.studyReview === key) updateStudyReview(control);
});

function reviewStatus(key) {
  return `<span role="status" data-study-review="${plainText(key)}">${studyReviewed.has(key) ? '✓ Reviewed' : 'Reading'}</span>`;
}

function updateStudyReview(control) {
  control.textContent = studyReviewed.has(control.dataset.studyReview) ? '✓ Reviewed' : 'Reading';
}

function saveReadKey(key) {
  studyReviewed.add(key);
  syncField("lesson:"+key,true);
  try { localStorage.setItem(reviewPrefix + key, '1'); }
  catch { document.querySelector('.local-status').lastChild.textContent = ' Progress available this session'; }
}

function recordLessonRead(control) {
  saveReadKey(control.dataset.studyReview);
  updateStudyReview(control);
}

// Track visible vertical ranges so jumping straight to the end skips the unread middle.
const readingSessions = new WeakMap();
function hasReadContent(element, region) {
  const bounds = element.getBoundingClientRect();
  const frame = region.getBoundingClientRect();
  const top = Math.max(0, frame.top + region.clientTop, bounds.top);
  const bottom = Math.min(innerHeight, frame.top + region.clientTop + region.clientHeight, bounds.bottom);
  if (bottom <= top || bounds.width === 0) return false;
  let session = readingSessions.get(element);
  if (!session || Math.abs(session.height - bounds.height) > 2) {
    session = {ranges: [], height: bounds.height, elapsed: 0, last: 0};
    readingSessions.set(element, session);
  }
  const now = performance.now();
  if (session.last && now - session.last < 500) session.elapsed += now - session.last;
  session.last = now;
  const ranges = [...session.ranges, [top - bounds.top, bottom - bounds.top]].sort((a,b) => a[0] - b[0]);
  session.ranges = [];
  for (const range of ranges) {
    const previous = session.ranges.at(-1);
    if (previous && range[0] <= previous[1] + 2) previous[1] = Math.max(previous[1], range[1]);
    else session.ranges.push(range);
  }
  return session.elapsed >= 2000 && session.ranges.length === 1 && session.ranges[0][0] <= 2 &&
    session.ranges[0][1] >= bounds.height - 2 && bottom >= bounds.bottom - 2;
}

function checkReadingProgress() {
  if (document.hidden || !document.hasFocus()) return;
  const region = document.querySelector('#main .chapter-fragment');
  if (!region) return;
  const lesson = region.querySelector('[data-read-lesson]');
  const status = document.querySelector('[data-study-review]');
  if (region.dataset.lldSectionKey && lesson && status) {
    updateLldReading(region, lesson, status);
    return;
  }
  if (lesson && status && !studyReviewed.has(status.dataset.studyReview) &&
      !lesson.closest('details:not([open])') && hasReadContent(lesson, region)) recordLessonRead(status);
  const card = region.querySelector('[data-read-chapter]');
  if (card && !chapterIsReviewed(currentTopic.id, chapterCardIndex) && hasReadContent(card, region)) {
    const id = currentTopic.id;
    const cards = progress.chapterReviews[id] ||= [];
    cards.push(chapterCardIndex);
    setFlag('reviewed', id, cards.length === chapterCards.length);
    main.querySelector('[data-card-status]').textContent = '✓ Card reviewed';
    main.querySelector('[data-cards-done]').textContent = cards.length;
  }
  for (const answer of region.querySelectorAll('[data-interview-question][open]')) {
    if (!progress.readInterview[answer.dataset.interviewQuestion] && hasReadContent(answer.querySelector('p'), region)) {
      recordInterviewRead(answer);
    }
  }
}

let readingFrame = 0;
document.addEventListener('scroll', () => {
  if (!readingFrame) readingFrame = requestAnimationFrame(() => { readingFrame = 0; checkReadingProgress(); });
}, true);
setInterval(checkReadingProgress, 250);

function studyTally(items, isDone) {
  return {done: items.filter(isDone).length, total: items.length};
}

function combinedProgress(tallies) {
  return tallies.reduce((sum, item) => ({done: sum.done + item.done, total: sum.total + item.total}), {done: 0, total: 0});
}

function progressMeter({done, total}, label = 'Completed') {
  const percent = total ? Number((done * 100 / total).toFixed(1)) : 0;
  return `<span class="study-meter"><span>${done}/${total} · ${percent}%</span><progress value="${done}" max="${total || 1}" aria-label="${plainText(label)}"></progress></span>`;
}

function sdTopicProgress(topic) {
  const cards = sourceHeadings.length;
  const reviewed = progress.reviewed.includes(topic.id) ? cards : (progress.chapterReviews[topic.id] || []).length;
  let revealed = 0;
  for (let i = 1; i <= questionsPerTopic; i++) {
    if (Object.hasOwn(progress.readInterview, topic.id + '/' + i)) revealed++;
  }
  return {done: reviewed + revealed, total: cards + questionsPerTopic};
}

function sourceProgress(topic, source) {
  return studyTally(source.cards, (_, index) => studyReviewed.has(structuredStudyLink(topic, source.mode, index)));
}

function sectionProgress(id) {
  if (id === 'topics') return combinedProgress([...topics.map(sdTopicProgress), sourceProgress(hldStudyTopic, hldStudySource)]);
  if (id === 'dsa') return combinedProgress(dsaTopics.map(topic => studyTally(topic.problems, p => dsaProgress.get(p.id)?.solved)));
  if (id === 'backend') return combinedProgress(backendChapters.map(chapter =>
    studyTally(chapter.questions, (_, i) => studyReviewed.has(backendLink(chapter, i)))));
  const topic = aiStudyTopics.find(item => item.id === id);
  return combinedProgress(aiSourceIndex[id].filter(source => source.mode).map(source => sourceProgress(topic, source)));
}
