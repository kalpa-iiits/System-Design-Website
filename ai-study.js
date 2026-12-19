'use strict';

function aiStudyLink(topic, card) {
  return '#' + topic.id + (card === undefined ? '' : '/' + (card + 1));
}

function aiSourceListTitle(title) {
  return title.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u, '')
    .replace(/\s*(?:[—–:-]\s*)?\bcomplete(?:\s+[\w-]+){0,3}\s+notes\b/gi, '').trim() || 'Study notes';
}

function aiStudyCollection(topic) {
  const sources = aiSourceIndex[topic.id];
  return `${heading(plainText(topic.title), plainText(topic.summary))}
    <h2 class="ai-study-heading">Study notes</h2>
    <ul class="ai-study-index panel" aria-label="${plainText(topic.title)} study notes">
      ${sources.map(source => `<li><a href="${aiSourceLink(topic, source)}">
        <span>${plainText(aiSourceListTitle(source.title))}</span>
        <small>${source.count} ${source.unit.toLowerCase()}${source.count === 1 ? '' : 's'}${source.excerpt ? ' · Defensive excerpts' : ''}</small>
      </a></li>`).join('')}
    </ul>
    ${aiRevisionIndex(topic)}`;
}

function aiRevisionIndex(topic) {
  return `<h2 class="ai-study-heading">Revision cards</h2>
    <ul class="ai-study-index panel" aria-label="${plainText(topic.title)} revision cards">
      ${topic.cards.map(([title], index) => `<li><a href="${aiStudyLink(topic, index)}">${plainText(title)}<span aria-hidden="true">→</span></a></li>`).join('')}
    </ul>`;
}

function aiStudyCard(topic, index) {
  const [title, points, question, answer] = topic.cards[index];
  const step = (offset, label, arrow) => topic.cards[index + offset]
    ? `<a class="btn" href="${aiStudyLink(topic, index + offset)}" aria-label="${label}" title="${label}">${arrow}</a>`
    : `<button class="btn" type="button" disabled aria-label="${label}">${arrow}</button>`;

  return `<article class="revision-card ai-study-card tone-${topic.tone}">
    <header class="revision-header">
      <div class="revision-title"><div><h1>${plainText(topic.title)}</h1><p>Card ${index + 1} of ${topic.cards.length}</p></div></div>
    </header>
    <section class="revision-panel-cards" aria-label="Revision card">
      <div class="chapter-card-heading">
        <h2 id="ai-study-card-title">${plainText(title)}</h2>
        <label class="chapter-jump">
          <select data-ai-study-jump aria-label="Jump to card">
            ${topic.cards.map(([name], i) => `<option value="${aiStudyLink(topic, i)}"${i === index ? ' selected' : ''}>${plainText(name)}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="chapter-fragment" role="region" aria-labelledby="ai-study-card-title" tabindex="0">
        <ul class="ai-study-points">${points.map(point => `<li>${plainText(point)}</li>`).join('')}</ul>
        <h3>Check your recall</h3>
        <p>${plainText(question)}</p>
        <details class="ai-study-answer"><summary>Reveal answer</summary><p>${plainText(answer)}</p></details>
      </div>
    </section>
    <footer class="revision-footer">
      <a class="btn" href="${aiStudyLink(topic)}">All cards</a>
      <nav class="revision-adjacent" aria-label="Adjacent cards">
        ${step(-1, 'Previous card', '←')}${step(1, 'Next card', '→')}
      </nav>
    </footer>
  </article>`;
}

function aiStudyView(id, card, part) {
  const topic = aiStudyTopics.find(item => item.id === id);
  const structured = aiSourceIndex[id].some(source => source.mode);
  if (structured) {
    const view = structuredStudyView(topic, card, part);
    if (view !== null) return view;
  }
  const source = aiSourceIndex[id].find(item => card === 'notes-' + item.id);
  if (source) return aiSourceReader(topic, source, part);
  const index = Number(card) - 1;
  if (Number.isInteger(index) && topic.cards[index]) return aiStudyCard(topic, index);
  return structured ? structuredStudyHome(topic) : aiStudyCollection(topic);
}

function aiStudySearch(query) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const matches = title => terms.every(term => title.toLowerCase().includes(term));
  const topics = aiStudyTopics.filter(topic => matches(topic.title + ' ' + topic.id))
    .map(topic => ({title: topic.title, label: 'Notes and revision cards', href: aiStudyLink(topic)}));
  const sources = aiStudyTopics.flatMap(topic => aiSourceIndex[topic.id].flatMap(source =>
    matches(source.title + ' ' + source.source) ? [{title: aiSourceListTitle(source.title), label: topic.title,
      href: source.mode ? structuredStudyLink(topic, source.mode) : aiSourceLink(topic, source)}] : []));
  const cards = aiStudyTopics.flatMap(topic => topic.cards.flatMap(([title], i) =>
    matches(title) ? [{title, label: topic.title, href: aiStudyLink(topic, i)}] : []));
  return [...topics, ...sources, ...structuredStudySearch(matches), ...cards].slice(0, 5);
}

document.querySelector('#main').addEventListener('change', ({target}) => {
  if (target.matches('[data-ai-study-jump]')) visit(target.value);
});
