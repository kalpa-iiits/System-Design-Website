'use strict';

// Independent keys let two open lessons save progress without replacing each other.
const reviewPrefix = 'system-atlas.review.v1:';
const studyReviewed = new Set();
try {
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(reviewPrefix)) studyReviewed.add(key.slice(reviewPrefix.length));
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
  const key = event.key.slice(reviewPrefix.length);
  if (event.newValue === null) studyReviewed.delete(key);
  else studyReviewed.add(key);
  const control = document.querySelector('[data-study-review]');
  if (control?.dataset.studyReview === key) updateStudyReview(control);
});

function reviewButton(key) {
  const done = studyReviewed.has(key);
  return `<button type="button" class="btn" data-study-review="${plainText(key)}" aria-pressed="${done}">${done ? '✓ Reviewed' : 'Mark reviewed'}</button>`;
}

function updateStudyReview(control) {
  const done = studyReviewed.has(control.dataset.studyReview);
  control.setAttribute('aria-pressed', String(done));
  control.textContent = done ? '✓ Reviewed' : 'Mark reviewed';
}

document.querySelector('#main').addEventListener('click', event => {
  const control = event.target.closest('[data-study-review]');
  if (!control) return;
  const key = control.dataset.studyReview;
  const done = !studyReviewed.has(key);
  if (done) studyReviewed.add(key);
  else studyReviewed.delete(key);
  try {
    if (done) localStorage.setItem(reviewPrefix + key, '1');
    else localStorage.removeItem(reviewPrefix + key);
  } catch {
    document.querySelector('.local-status').lastChild.textContent = ' Progress available this session';
  }
  updateStudyReview(control);
});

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
    if (Object.hasOwn(progress.interview, topic.id + '/' + i)) revealed++;
  }
  return {done: reviewed + revealed, total: cards + questionsPerTopic};
}

function sourceProgress(topic, source) {
  return studyTally(source.cards, (_, index) => studyReviewed.has(structuredStudyLink(topic, source.mode, index)));
}

function sectionProgress(id) {
  if (id === 'topics') return combinedProgress(topics.map(sdTopicProgress));
  if (id === 'dsa') return combinedProgress(dsaTopics.map(topic => studyTally(topic.problems, p => dsaProgress.get(p.id)?.solved)));
  if (id === 'backend') return combinedProgress(backendChapters.map(chapter =>
    studyTally(chapter.questions, (_, i) => studyReviewed.has(backendLink(chapter, i)))));
  const topic = aiStudyTopics.find(item => item.id === id);
  return combinedProgress(aiSourceIndex[id].filter(source => source.mode).map(source => sourceProgress(topic, source)));
}
