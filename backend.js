'use strict';

const backendPdf = 'backend-interview-textbook.pdf';

function backendLink(chapter, questionIndex = 0) {
  return `#backend/${chapter.id}/${questionIndex + 1}`;
}

function backendLibrary() {
  const total = backendChapters.reduce((count, chapter) => count + chapter.questions.length, 0);
  return `<header class="backend-page-heading">
    ${heading('Backend interview prep', `${total} questions with answers from the textbook.`)}
    <a class="btn" href="${backendPdf}" target="_blank" rel="noopener">Open textbook PDF ↗</a>
  </header>
  <label class="field backend-search">
    <span aria-hidden="true">⌕</span>
    <input id="backend-search" type="search" placeholder="Search backend questions…" aria-label="Search backend questions" aria-controls="backend-results">
  </label>
  <div id="backend-results">${backendChapterGrid()}</div>`;
}

function backendChapterGrid() {
  return `<div class="topic-grid revision-grid backend-grid">
    ${backendChapters.map(chapter => `<article class="topic-card tone-blue">
      <h2><a class="card-link" href="${backendLink(chapter)}">${plainText(chapter.title)}</a></h2>
      <div class="card-foot"><span>${chapter.questions.length} questions</span><span class="arrow" aria-hidden="true">↗</span></div>
    </article>`).join('')}
  </div>`;
}

function backendAnswer(body) {
  return body.split(/\n[ \t]*\n/).map(block => {
    const lines = block.split('\n').filter(line => line.trim());
    if (!lines.length) return '';
    const python = /^(?:from \S+ import |import \S|@\w|(?:async )?(?:def|class) \w|\w[\w.]*\s*=\s*\S|(?:with|for) .+:$)/;
    return lines.some(line => python.test(line.trim()))
      ? chapterCodeBlock(lines)
      : chapterTextBlock(lines);
  }).join('');
}

function backendQuestion(chapter, index) {
  const [title, page, answer] = chapter.questions[index];
  const previous = index > 0 ? backendLink(chapter, index - 1) : null;
  const next = index + 1 < chapter.questions.length ? backendLink(chapter, index + 1) : null;
  const questionArrow = (label, arrow, href) => href
    ? `<a class="btn" href="${href}" aria-label="${label}" title="${label}">${arrow}</a>`
    : `<button type="button" class="btn" aria-label="${label}" disabled>${arrow}</button>`;
  return `<article class="revision-card tone-blue">
    <header class="revision-header backend-question-header">
      <div class="revision-title"><div><h1>${plainText(chapter.title)}</h1><p>Backend interview prep</p></div></div>
      <div class="revision-header-tools">
        <a class="btn" href="${backendPdf}#page=${page}" target="_blank" rel="noopener" aria-label="Open source PDF" title="Open source PDF">↗</a>
      </div>
    </header>
    <section class="revision-panel-cards" aria-label="Backend question card">
      <div class="chapter-card-heading">
        <span class="interview-count" role="status">Question ${index + 1} of ${chapter.questions.length}</span>
        <label class="chapter-jump"><select id="backend-question-jump" aria-label="Jump to question">
          ${chapter.questions.map(([question], i) => `<option value="${backendLink(chapter, i)}"${i === index ? ' selected' : ''}>${plainText(question)}</option>`).join('')}
        </select></label>
      </div>
      <div class="chapter-fragment" role="region" aria-labelledby="backend-question-title" tabindex="0">
        <h2 id="backend-question-title">${plainText(title)}</h2>
        <details class="backend-answer">
          <summary>Reveal answer</summary>
          <div>${backendAnswer(answer)}</div>
        </details>
      </div>
    </section>
    <footer class="revision-footer">
      <a class="btn" href="#backend">All backend topics</a>
      <nav class="revision-adjacent" aria-label="Adjacent questions">
        ${questionArrow('Previous question', '←', previous)}
        ${questionArrow('Next question', '→', next)}
      </nav>
    </footer>
  </article>`;
}

function backendView(chapterId, questionNumber) {
  const chapter = backendChapters.find(item => item.id === chapterId);
  if (!chapter) return backendLibrary();
  const requested = Number(questionNumber) - 1;
  const index = Number.isInteger(requested) && chapter.questions[requested] ? requested : 0;
  return backendQuestion(chapter, index);
}

function backendSearch(query) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return backendChapters.flatMap(chapter => chapter.questions.flatMap(([question], index) => {
    const searchable = `${chapter.title} ${question}`.toLowerCase();
    return terms.every(term => searchable.includes(term))
      ? [{title: question, subtitle: `Backend · ${chapter.title}`, href: backendLink(chapter, index)}]
      : [];
  }));
}

function backendSearchResults(query) {
  if (!query.trim()) return backendChapterGrid();
  const matches = backendSearch(query);
  if (!matches.length) return '<p class="list-status" role="status">No matching backend questions.</p>';
  return `<div class="search-results">${matches.map(({title, subtitle, href}) =>
    `<a href="${href}"><span>${plainText(title)}</span><small>${plainText(subtitle)}</small></a>`).join('')}</div>`;
}

document.querySelector('#main').addEventListener('input', event => {
  if (event.target.id === 'backend-search') {
    document.querySelector('#backend-results').innerHTML = backendSearchResults(event.target.value);
  }
});

document.querySelector('#main').addEventListener('change', event => {
  if (event.target.id === 'backend-question-jump') location.hash = event.target.value;
});
