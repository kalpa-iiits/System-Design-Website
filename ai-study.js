'use strict';

function aiStudyLink(topic) {
  return '#' + topic.id;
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
    </ul>`;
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
  return structured ? structuredStudyHome(topic) : aiStudyCollection(topic);
}

function aiStudySearch(query) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const matches = title => terms.every(term => title.toLowerCase().includes(term));
  const topics = aiStudyTopics.filter(topic => matches(topic.title + ' ' + topic.id))
    .map(topic => ({title: topic.title, label: 'Study notes', href: aiStudyLink(topic)}));
  const sources = aiStudyTopics.flatMap(topic => aiSourceIndex[topic.id].filter(source => topic.id !== 'ml' || source.mode).flatMap(source =>
    matches(source.title + ' ' + source.source) ? [{title: aiSourceListTitle(source.title), label: topic.title,
      href: source.mode ? structuredStudyLink(topic, source.mode) : aiSourceLink(topic, source)}] : []));
  return [...topics, ...sources, ...structuredStudySearch(matches)].slice(0, 5);
}

document.querySelector('#main').addEventListener('change', ({target}) => {
  if (target.matches('[data-ai-study-jump]')) visit(target.value);
});
