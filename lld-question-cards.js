'use strict';

// The original six cards covered scope, estimates, contracts, architecture, implementation and failures.
const lldLegacyDestinations = [0, 0, 5, 3, 10, 9];

function lldStepReviewed(key, number) {
  if (studyReviewed.has(key + '/step/' + number)) return true;
  // Scope and estimates now share the first step. Credit it once both were read.
  const previous = lldLegacyDestinations.flatMap((step, index) => step === number - 1 ? [index + 1] : []);
  return previous.length > 0 && previous.every(index => studyReviewed.has(key + '/section/' + index));
}

function lldQuestionView(topic, source, index) {
  const question = aiSourceContent.get(source.id)[index];
  const href = structuredStudyLink(topic, source.mode, index);
  const legacy = readingPositions.get('card:lld/' + (index + 1));
  const saved = readingPositions.get('card:lld12/' + (index + 1)) ?? lldLegacyDestinations[legacy];
  const sectionIndex = Number.isInteger(saved) && question.sections[saved] ? saved : 0;
  const adjacent = (offset, label, arrow) => source.cards[index + offset]
    ? `<a class="btn" href="${structuredStudyLink(topic, source.mode, index + offset)}" aria-label="${label}" title="${label}">${arrow}</a>`
    : `<button class="btn" disabled aria-label="${label}">${arrow}</button>`;
  return `<article class="revision-card ai-study-card tone-blue" data-lld-question="${index}">
    <header class="revision-header"><div class="revision-title"><div>
      <h1>${plainText(question.title)}</h1><p>LLD · Question ${index + 1} of ${source.count}</p>
    </div></div><label class="chapter-jump"><select data-ai-study-jump aria-label="Jump to question">
      ${source.cards.map(({title}, i) => `<option value="${structuredStudyLink(topic, source.mode, i)}" ${i === index ? 'selected' : ''}>${plainText(title)}</option>`).join('')}
    </select></label></header>
    <section class="revision-panel-cards" data-lld-deck tabindex="0" aria-label="Design question cards">
      ${lldCardPanel(question, source, href, sectionIndex)}
    </section>
    <footer class="revision-footer"><a class="btn" href="#lld">All design questions</a>
      <span role="status" data-study-review="${href}">${lldReviewLabel(href, question.sections.length)}</span>
      <nav class="revision-adjacent" aria-label="Adjacent questions">${adjacent(-1,'Previous question','←')}${adjacent(1,'Next question','→')}</nav>
    </footer></article>`;
}

function lldCardPanel(question, source, href, index) {
  const {sections} = question;
  const section = sections[index];
  const key = href + '/step/' + (index + 1);
  const step = (offset, label, arrow) => `<button type="button" class="btn${offset === 1 ? ' primary' : ''}"
    data-lld-step="${offset}" aria-label="${label}" title="${label}" ${sections[index + offset] ? '' : 'disabled'}>${arrow}</button>`;
  return `<div class="chapter-card-heading"><h2 id="lld-section-title">${plainText(section.title)}</h2>
    <div class="chapter-heading-tools">
      <label class="chapter-jump"><select data-lld-jump aria-label="Jump to section">
        ${sections.map(({title}, i) => `<option value="${i}" ${i === index ? 'selected' : ''}>${plainText(title)}</option>`).join('')}
      </select></label>
      <nav class="chapter-card-nav" aria-label="Read cards in order">${step(-1,'Previous card','←')}
        <span role="status">Card ${index + 1} of ${sections.length}</span>${step(1,'Next card','→')}
      </nav>
    </div></div>
    <div class="chapter-fragment ai-note-fragment structured-study-fragment" tabindex="0" role="region"
      aria-labelledby="lld-section-title" data-lld-section-key="${key}" data-lld-section-count="${sections.length}">
      <div class="backend-answer-content structured-card-body" data-read-lesson>
        ${index === 0 ? '<p>' + plainText(question.prompt) + '</p>' : ''}
        ${structuredStudyBody(section, source)}
      </div>
    </div>`;
}

function changeLldCard(index, focusSelector) {
  const article = document.querySelector('[data-lld-question]');
  if (!article) return;
  const questionIndex = Number(article.dataset.lldQuestion);
  const source = aiSourceIndex.lld.find(entry => entry.mode === 'interview');
  const question = aiSourceContent.get(source.id)[questionIndex];
  if (!question.sections[index]) return;
  rememberReading();
  storePosition('card:lld12/' + (questionIndex + 1), index);
  const deck = article.querySelector('[data-lld-deck]');
  deck.innerHTML = lldCardPanel(question, source, article.querySelector('[data-study-review]').dataset.studyReview, index);
  startReadingPosition();
  const focus = deck.querySelector(focusSelector);
  (focus && !focus.disabled ? focus : deck).focus({preventScroll:true});
}

function lldReviewLabel(key, count) {
  if (studyReviewed.has(key)) return '✓ Reviewed';
  let read = 0;
  for (let i = 1; i <= count; i++) {
    if (lldStepReviewed(key, i)) read++;
  }
  return read + '/' + count + ' cards reviewed';
}

function updateLldReading(region, content, status) {
  const questionKey = status.dataset.studyReview;
  if (studyReviewed.has(questionKey)) return;
  const sectionKey = region.dataset.lldSectionKey;
  if (!studyReviewed.has(sectionKey)) {
    if (!hasReadContent(content, region)) return;
    saveReadKey(sectionKey);
    status.textContent = lldReviewLabel(questionKey, Number(region.dataset.lldSectionCount));
  }
  const count = Number(region.dataset.lldSectionCount);
  for (let i = 1; i <= count; i++) {
    if (!lldStepReviewed(questionKey, i)) return;
  }
  recordLessonRead(status);
}

const lldMain = document.querySelector('#main');
lldMain.addEventListener('click', event => {
  const control = event.target.closest('[data-lld-step]');
  if (!control) return;
  const select = control.closest('[data-lld-deck]').querySelector('[data-lld-jump]');
  changeLldCard(Number(select.value) + Number(control.dataset.lldStep), `[data-lld-step="${control.dataset.lldStep}"]`);
});
lldMain.addEventListener('change', ({target}) => {
  if (target.matches('[data-lld-jump]')) changeLldCard(Number(target.value), '[data-lld-jump]');
});
lldMain.addEventListener('keydown', event => {
  if (!event.target.matches('[data-lld-deck], [data-lld-deck] .chapter-fragment') || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const index = Number(lldMain.querySelector('[data-lld-jump]').value);
  changeLldCard(index + (event.key === 'ArrowRight' ? 1 : -1), '.chapter-fragment');
});
