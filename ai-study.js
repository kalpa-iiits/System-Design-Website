'use strict';

function aiStudyLink(topic) {
  return '#' + topic.id;
}

function aiSourceListTitle(title) {
  return title.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u, '')
    .replace(/\s*(?:[—–:-]\s*)?\bcomplete(?:\s+[\w-]+){0,3}\s+notes\b/gi, '').trim() || 'Study notes';
}

function aiStudyCollection(topic) {
  return `<header class="topic-list-heading">${heading(plainText(topic.title), plainText(topic.summary))}
    <label class="field backend-search"><span aria-hidden="true">⌕</span>
      <input type="search" data-source-list-search="${topic.id}" aria-label="Search study notes" placeholder="Search study notes…"></label></header>
    <div id="ai-source-list">${aiSourceGroups(topic)}</div>`;
}

function aiSourceGroups(topic, query = '') {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return aiSourceIndex[topic.id].map((source, index) => {
    const title = aiSourceListTitle(source.title);
    const items = Array.from({length: source.count}, (_, i) => ({
      title: source.unit + ' ' + (i + 1), href: aiSourceLink(topic, source, i + 1),
    })).filter(item => terms.every(term => (title + ' ' + item.title).toLowerCase().includes(term)));
    return studyGroup(index, title + (source.excerpt ? ' · Defensive excerpts' : ''), items.length,
      source.unit.toLowerCase(), studyLinks(items), terms.length);
  }).join('') || '<p class="list-status" role="status">No study notes match your search.</p>';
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
  const sources = aiStudyTopics.flatMap(topic => aiSourceIndex[topic.id].filter(source => !['ml', 'ai-security'].includes(topic.id) || source.mode).flatMap(source =>
    matches(source.title + ' ' + source.source) ? [{title: aiSourceListTitle(source.title), label: topic.title,
      href: source.mode ? structuredStudyLink(topic, source.mode) : aiSourceLink(topic, source)}] : []));
  return [...topics, ...sources, ...structuredStudySearch(matches)].slice(0, 5);
}

document.querySelector('#main').addEventListener('change', ({target}) => {
  if (target.matches('[data-ai-study-jump]')) visit(target.value);
});

document.querySelector('#main').addEventListener('input', ({target}) => {
  if (!target.matches('[data-source-list-search]')) return;
  const topic = aiStudyTopics.find(item => item.id === target.dataset.sourceListSearch);
  document.querySelector('#ai-source-list').innerHTML = aiSourceGroups(topic, target.value);
});
