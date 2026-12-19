'use strict';

function ragStudyLink(mode, card) {
  return '#rag/' + mode + (card === undefined ? '' : '/' + (card + 1));
}

function ragStudyHome(topic) {
  const [guide, interview] = aiSourceIndex.rag;
  return `${heading(plainText(topic.title), plainText(topic.summary))}
    <div class="topic-grid revision-grid rag-study-library">
      <article class="topic-card tone-amber">
        <h2><a class="card-link" href="${ragStudyLink('guide')}">Study topics</a></h2>
        <div class="card-foot">${guide.count} topic cards<span class="arrow" aria-hidden="true">↗</span></div>
      </article>
      <article class="topic-card tone-blue">
        <h2><a class="card-link" href="${ragStudyLink('interview')}">Interview questions</a></h2>
        <div class="card-foot">${interview.count} questions across ${interview.groups.length} topics<span class="arrow" aria-hidden="true">↗</span></div>
      </article>
    </div>
    ${aiRevisionIndex(topic)}`;
}

function ragStudyEntries(source, query = '') {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = value => terms.every(term => value.toLowerCase().includes(term));
  if (source.mode === 'guide') {
    const cards = source.cards.map((card, index) => ({...card, index})).filter(card => matches(card.title));
    return cards.length ? `<ul class="ai-study-index panel" aria-label="RAG study topics">
      ${cards.map(card => `<li><a href="${ragStudyLink(source.mode, card.index)}"><span>${plainText(card.title)}</span><span aria-hidden="true">→</span></a></li>`).join('')}
    </ul>` : '<p class="list-status" role="status">No study topics match your search.</p>';
  }
  const groups = source.groups.map(group => ({
    ...group,
    matchingQuestions: source.cards.slice(group.start, group.start + group.count)
      .map((card, offset) => ({...card, index: group.start + offset}))
      .filter(card => matches(group.title + ' ' + group.scope + ' ' + card.title)),
  })).filter(group => group.matchingQuestions.length);
  if (!groups.length) return '<p class="list-status" role="status">No interview questions match your search.</p>';
  if (terms.length) {
    return `<ul class="ai-study-index panel" aria-label="Matching RAG interview questions">
      ${groups.flatMap(group => group.matchingQuestions.map(card =>
        `<li><a href="${ragStudyLink(source.mode, card.index)}"><span>${plainText(card.title)}</span><small>${plainText(group.title)}</small></a></li>`)).join('')}
    </ul>`;
  }
  const scopes = [...new Set(groups.map(group => group.scope))];
  return scopes.map(scope => `<section class="rag-interview-group">
    <h2 class="ai-study-heading">${plainText(scope || 'Interview topics')}</h2>
    <div class="topic-grid revision-grid backend-grid">
      ${groups.filter(group => group.scope === scope).map(group => `<article class="topic-card tone-blue">
        <h2><a class="card-link" href="${ragStudyLink(source.mode, group.start)}">${plainText(group.title)}</a></h2>
        <div class="card-foot"><span>${group.count} questions</span><span class="arrow" aria-hidden="true">↗</span></div>
      </article>`).join('')}
    </div>
  </section>`).join('');
}

function ragStudyCollection(source) {
  const interview = source.mode === 'interview';
  const title = interview ? 'RAG interview questions' : 'RAG study topics';
  const description = interview ? `${source.count} questions with answers.` : `${source.count} topic cards.`;
  return `${heading(title, description, '<a class="back" href="#rag">← RAG</a>')}
    <label class="field backend-search">
      <span aria-hidden="true">⌕</span>
      <input type="search" data-rag-study-search="${source.id}" aria-label="Search ${title}" placeholder="Search ${interview ? 'interview questions' : 'study topics'}…" aria-controls="rag-study-results">
    </label>
    <div id="rag-study-results">${ragStudyEntries(source)}</div>`;
}

function ragStudyBody(blocks) {
  if (!blocks.length) return '';
  return blocks.map(([kind, value]) => {
    if (kind === 'heading') return '<h3 class="backend-section-label">' + backendInline(value) + '</h3>';
    if (kind === 'code-label') return '<p class="rag-code-label">' + plainText(value) + '</p>';
    if (kind === 'code') return aiNoteCode(value);
    if (kind === 'table') return backendTable(value);
    if (kind === 'image-text') return `<section class="ai-note-transcript"><h3>Image and diagram text</h3>${aiNotePlainText(value, 'transcription')}</section>`;
    if (kind === 'list' || kind === 'numbered') {
      const tag = kind === 'numbered' ? 'ol' : 'ul';
      return `<${tag} class="backend-points">${value.map(text => {
        const numbered = kind === 'numbered' ? /^(\d+)\.\s+(.*)$/.exec(text) : null;
        return `<li${numbered ? ' value="' + Number(numbered[1]) + '"' : ''}>${backendInline(numbered?.[2] ?? text)}</li>`;
      }).join('')}</${tag}>`;
    }
    return '<p>' + backendInline(value) + '</p>';
  }).join('');
}

function ragStudyCard(source, index) {
  const card = source.cards[index];
  const interview = source.mode === 'interview';
  const group = interview ? source.groups.find(entry => index >= entry.start && index < entry.start + entry.count) : null;
  const first = group?.start ?? 0;
  const count = group?.count ?? source.count;
  const unit = interview ? 'question' : 'topic';
  const key = source.id + '/' + index;
  const content = aiSourceContent.get(source.id);
  if (!content) {
    const destination = () => {
      const element = document.querySelector('[data-rag-card]');
      return element?.dataset.ragCard === key ? element : null;
    };
    loadAiSource(source).then(cards => {
      const element = destination();
      if (element) element.innerHTML = ragStudyBody(cards[index].blocks);
    }).catch(() => {
      const element = destination();
      if (element) element.textContent = 'These notes could not be loaded. Reload this page to try again.';
    });
  }
  const step = (offset, label, arrow) => source.cards[index + offset] && index + offset >= first && index + offset < first + count
    ? `<a class="btn" href="${ragStudyLink(source.mode, index + offset)}" aria-label="${label}">${arrow}</a>`
    : `<button class="btn" type="button" aria-label="${label}" disabled>${arrow}</button>`;
  const cardBody = `<div class="backend-answer-content rag-card-body" data-rag-card="${key}">
    ${content ? ragStudyBody(content[index].blocks) : '<p role="status">Loading notes…</p>'}
  </div>`;
  return `<article class="revision-card ai-study-card tone-${interview ? 'blue' : 'amber'}">
    <header class="revision-header">
      <div class="revision-title"><div><h1>${plainText(group?.title ?? 'RAG study notes')}</h1>
      <p>${interview ? 'RAG interview prep' : 'RAG 1'}</p></div></div>
    </header>
    <section class="revision-panel-cards" aria-label="RAG ${unit} card">
      <div class="chapter-card-heading">
        <span class="interview-count" role="status">${interview ? 'Question' : 'Topic'} ${index - first + 1} of ${count}</span>
        <label class="chapter-jump"><select data-ai-study-jump aria-label="Jump to ${unit}">
          ${source.cards.slice(first, first + count).map(({title}, i) =>
            `<option value="${ragStudyLink(source.mode, first + i)}"${first + i === index ? ' selected' : ''}>${plainText(title)}</option>`).join('')}
        </select></label>
      </div>
      <div class="chapter-fragment ai-note-fragment rag-study-fragment" role="region" aria-labelledby="rag-card-title" tabindex="0">
        <h2 id="rag-card-title">${plainText(card.title)}</h2>
        ${interview ? '<details class="backend-answer"><summary>Reveal answer</summary>' + cardBody + '</details>' : cardBody}
      </div>
    </section>
    <footer class="revision-footer">
      <a class="btn" href="${ragStudyLink(source.mode)}">${interview ? 'All interview topics' : 'All study topics'}</a>
      <nav class="revision-adjacent" aria-label="Adjacent ${unit}s">${step(-1, 'Previous ' + unit, '←')}${step(1, 'Next ' + unit, '→')}</nav>
    </footer>
  </article>`;
}

function ragStudyView(topic, area, position) {
  if (!area) return ragStudyHome(topic);
  const source = aiSourceIndex.rag.find(entry => entry.mode === area || 'notes-' + entry.id === area);
  if (!source) return null;
  if (area.startsWith('notes-')) {
    const page = Number(position) || 1;
    const index = Math.max(0, source.cards.findLastIndex(card => card.page <= page));
    return ragStudyCard(source, index);
  }
  const index = Number(position) - 1;
  return Number.isInteger(index) && source.cards[index] ? ragStudyCard(source, index) : ragStudyCollection(source);
}

function ragStudySearch(matches) {
  return aiSourceIndex.rag.flatMap(source => source.cards.flatMap((card, i) =>
    matches(card.title) ? [{title: card.title, label: source.mode === 'interview' ? 'RAG interview' : 'RAG study notes',
      href: ragStudyLink(source.mode, i)}] : []));
}

document.querySelector('#main').addEventListener('input', ({target}) => {
  if (!target.matches('[data-rag-study-search]')) return;
  const source = aiSourceIndex.rag.find(item => item.id === target.dataset.ragStudySearch);
  document.querySelector('#rag-study-results').innerHTML = ragStudyEntries(source, target.value);
});
