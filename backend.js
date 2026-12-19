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
    <input id="backend-search" type="search" placeholder="Search questions, answers, or code…" aria-label="Search backend questions, answers, or code" aria-controls="backend-results">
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

// Work with semantic blocks from the textbook instead of guessing a whole
// paragraph's type from its first Python-looking line.
function backendInline(text) {
  const inline = /(?:[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)+|[A-Za-z_]\w*\([^()]*\)|__[a-z_]+__|\b(?:[A-Z][A-Z0-9_]{1,}|QuerySet|ModelSerializer|APIView|ViewSet|asyncio|select_related|prefetch_related)\b)/g;
  let end = 0;
  const result = [...text.matchAll(inline)].map(match => {
    const before = plainText(text.slice(end, match.index));
    end = match.index + match[0].length;
    return before + '<code class="backend-inline-code">' + plainText(match[0]) + '</code>';
  }).join('');
  return result + plainText(text.slice(end));
}

function backendPoint(text) {
  const label = text.match(/^([^:]{1,48}):\s+(.+)$/);
  return label ? '<strong>' + backendInline(label[1]) + ':</strong> ' + backendInline(label[2]) : backendInline(text);
}

function backendCodeLanguage(code) {
  if (/^(?:SELECT|CREATE|UPDATE|ALTER|INSERT|DELETE FROM)\b/.test(code)) return 'SQL';
  if (/^(?:GET |POST |PATCH |PUT |DELETE |HTTP\/|Authorization:|\/api\/)/.test(code)) return 'HTTP';
  if (/^\s*\{/.test(code)) return 'JSON';
  if (/^python manage\.py/.test(code)) return 'Terminal';
  if (/^db\.users/.test(code)) return 'MongoDB';
  if (/^(?:https?:\/\/|PENDING\b|Order Service|Server 1|4 CPU)/.test(code)) return 'Example';
  return 'Python';
}

function backendHighlight(code, language) {
  if (language === 'Example') return plainText(code);
  const tokens = /#[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|@[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*|\b\d[\d_]*(?:\.[\d_]+)?\b|\b[A-Za-z_]\w*\b/g;
  const pythonKeywords = new Set('and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield'.split(' '));
  const otherKeywords = new Set('SELECT FROM WHERE ORDER BY CREATE INDEX CONCURRENTLY TABLE INSERT UPDATE DELETE SET VALUES JOIN LEFT INNER ON AND OR NOT NULL LIMIT INCLUDE PARTITION RANGE FOR PRIMARY KEY BIGINT DATE TIMESTAMP VARCHAR DESC ASC ALTER ADD GET POST PATCH PUT HTTP Authorization Content Type Bearer true false null'.split(' '));
  let end = 0;
  const rendered = [...code.matchAll(tokens)].map(match => {
    const token = match[0];
    const before = plainText(code.slice(end, match.index));
    end = match.index + token.length;
    const kind = token.startsWith('#') ? 'comment'
      : /^["']/.test(token) ? (/^\s*:/.test(code.slice(end)) ? 'key' : 'string')
      : /^\d/.test(token) ? 'number'
      : token.startsWith('@') ? 'decorator'
      : (language === 'Python' ? pythonKeywords : otherKeywords).has(token) ? 'keyword'
      : /^\s*\(/.test(code.slice(end)) ? 'function'
      : /^[A-Z][a-zA-Z_]/.test(token) ? 'type' : '';
    return before + (kind ? '<span class="backend-token-' + kind + '">' + plainText(token) + '</span>' : plainText(token));
  }).join('');
  return rendered + plainText(code.slice(end));
}

function backendExample(code, introduction, explanation) {
  const language = backendCodeLanguage(code);
  return `<div class="backend-example">
    <div class="backend-example-top">${introduction ? `<div class="backend-example-caption">${backendPoint(introduction)}</div>` : ''}<span class="backend-code-language">${language}</span></div>
    <pre class="backend-code" tabindex="0" aria-label="${language} example"><code>${backendHighlight(code, language)}</code></pre>
    ${explanation ? `<div class="backend-example-explanation">${backendPoint(explanation)}</div>` : ''}
  </div>`;
}

function backendTable(rows) {
  const row = (cells, header) => '<tr>' + cells.map((cell, i) => {
    const tag = header || i === 0 ? 'th' : 'td';
    const scope = header ? ' scope="col"' : i === 0 ? ' scope="row"' : '';
    return '<' + tag + scope + '>' + backendInline(cell) + '</' + tag + '>';
  }).join('') + '</tr>';
  return `<div class="chapter-table-wrap backend-comparison" tabindex="0" role="region" aria-label="Comparison table"><table class="chapter-table"><thead>${row(rows[0], true)}</thead><tbody>${rows.slice(1).map(cells => row(cells, false)).join('')}</tbody></table></div>`;
}

function backendAnswer(blocks) {
  const content = [];
  let points = [];
  const flushPoints = () => {
    if (!points.length) return;
    const numbered = points.every(point => /^\d+\.\s/.test(point));
    const tag = numbered ? 'ol' : 'ul';
    const start = numbered ? ' start="' + Number(points[0].match(/^\d+/)[0]) + '"' : '';
    content.push('<' + tag + ' class="backend-points"' + start + '>' + points.map(point => {
      const number = numbered ? ' value="' + Number(point.match(/^\d+/)[0]) + '"' : '';
      return '<li' + number + '>' + backendPoint(point.replace(/^(?:[•●▪]\s*|\d+\.\s+)/, '')) + '</li>';
    }).join('') + '</' + tag + '>');
    points = [];
  };
  const heading = text => /:$/.test(text) && text.length < 120 || /^Phase \d+ [—–-]/.test(text);
  const callout = text => /^(?:Interview (?:tip|trap|takeaway|detail)|Important(?: distinction| edge case)?|Critical detail|Never|Warning|Avoid|Do not)\b/i.test(text);
  for (let i = 0; i < blocks.length; i++) {
    const [kind, value] = blocks[i];
    if (kind === 'code') {
      let intro = '';
      if (points.length && !/^(?:[•●▪]|\d+\.)/.test(points.at(-1)) && !callout(points.at(-1))) intro = points.pop();
      flushPoints();
      let explanation = '';
      const next = blocks[i + 1];
      if (next?.[0] === 'text' && !heading(next[1]) && !/^(?:[•●▪]|\d+\.)/.test(next[1]) && !callout(next[1]) && blocks[i + 2]?.[0] !== 'code') {
        explanation = next[1];
        i++;
      }
      content.push(backendExample(value, intro, explanation));
    } else if (kind === 'table') {
      flushPoints();
      content.push(backendTable(value));
    } else if (kind === 'flow') {
      flushPoints();
      content.push(`<div class="backend-flow">${value.split(' → ').map(step => '<span>' + backendInline(step) + '</span>').join('<b aria-hidden="true">→</b>')}</div>`);
    } else if (kind === 'text') {
      if (callout(value)) {
        flushPoints();
        content.push(`<aside class="backend-callout">${backendPoint(value)}</aside>`);
      } else if (heading(value)) {
        if (blocks[i+1]?.[0] === 'code') { flushPoints(); points.push(value); }
        else { flushPoints(); content.push(`<h3 class="backend-section-label">${backendInline(value.replace(/:$/, ''))}</h3>`); }
      } else if (!i && blocks[i+1]?.[0] !== 'code' && !/^(?:[•●▪]|\d+\.)/.test(value)) {
        content.push(`<p class="backend-answer-lead">${backendPoint(value)}</p>`);
      } else {
        if (points.length && /^\d+\.\s/.test(points.at(-1)) !== /^\d+\.\s/.test(value)) flushPoints();
        points.push(value);
      }
    }
  }
  flushPoints();
  return content.join('');
}

function backendQuestion(chapter, index) {
  const [title, page, , blocks] = chapter.questions[index];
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
          <div class="backend-answer-content">${backendAnswer(blocks)}</div>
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
  return backendChapters.flatMap(chapter => chapter.questions.flatMap(([question, , , blocks], index) => {
    const title = `${chapter.title} ${question}`.toLowerCase();
    const searchable = title + ' ' + blocks.map(([, value]) =>
      (Array.isArray(value) ? value.flat().join(' ') : value)).join(' ').toLowerCase();
    return terms.every(term => searchable.includes(term))
      ? [{title: question, subtitle: `Backend · ${chapter.title}`, href: backendLink(chapter, index),
          score: terms.filter(term => title.includes(term)).length}]
      : [];
  })).sort((a, b) => b.score - a.score);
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
