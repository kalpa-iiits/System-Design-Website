'use strict';

const main = document.querySelector('#main');
const nav = document.querySelector('#nav');
const dialog = document.querySelector('#search-dialog');
const search = document.querySelector('#search-input');
const results = document.querySelector('#search-results');
const storageKey = 'system-atlas.progress.v1';
const number = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });
const navigation = [
  ['overview','Overview','▦'], ['topics','Topic home','▤'], ['backend','Backend','⌘'], ['dsa','DSA','◇'],
  ...aiStudyTopics.map(({id, nav, icon}) => [id, nav, icon]),
];
const supportingViews = {reader:'Chapter reader', flashcards:'Flashcards', quiz:'Quiz mode', lab:'Architecture lab', saved:'Saved topics'};
const questionsPerTopic = interviewQuestionGroups(topics[0]).reduce((count, [, questions]) => count + questions.length, 0);

const progress = { reviewed: [], saved: [], revisit: [], best: null, last: null, interview: {}, chapterReviews: {} };
try {
  const cached = JSON.parse(localStorage.getItem(storageKey));
  if (cached) {
    for (const field of ['reviewed', 'saved', 'revisit']) {
      if (Array.isArray(cached[field])) progress[field] = topics.filter(t => cached[field].includes(t.id)).map(t => t.id);
    }
    for (const topic of topics) {
      const stored = cached.chapterReviews?.[topic.id];
      if (Array.isArray(stored)) progress.chapterReviews[topic.id] =
        [...new Set(stored.filter(i => Number.isInteger(i) && i >= 0 && i < sourceHeadings.length))];
    }
    if (Number.isFinite(cached.best)) progress.best = cached.best;
    if (topics.some(t => t.id === cached.last)) progress.last = cached.last;
    for (const [key, result] of Object.entries(cached.interview ?? {})) {
      const match = /^(\d+)\/(\d+)$/.exec(key);
      if (match && topics[Number(match[1]) - 1] && Number(match[2]) >= 1 && Number(match[2]) <= questionsPerTopic
        && ['correct', 'incorrect', 'unanswered'].includes(result)) {
        progress.interview[key] = result;
      }
    }
  }
} catch {
  document.querySelector('.local-status').lastChild.textContent = ' Progress available this session';
}

let currentPage;
let currentTopic;
let activeGroup = 'all';
let listQuery = '';
let savedOffset = 0;
let pageSize = topicPageSize();
let chapterCards = [];
let chapterCardIndex = 0;
let showInterviewQuestions = false;
let cardMode = 'all';
let cardDeck = [];
let cardIndex = 0;
let cardRevealed = false;
let quiz = null;
let labMode = 'cache';
let labValues = {};

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    document.querySelector('.local-status').lastChild.textContent = ' Progress available this session';
  }
}

function setFlag(field, id, enabled) {
  const ids = progress[field];
  if (enabled && !ids.includes(id)) ids.push(id);
  if (!enabled && ids.includes(id)) ids.splice(ids.indexOf(id), 1);
  saveProgress();
}

function visit(hash) {
  location.hash = hash;
}

function route() {
  const [name, id, page, line] = location.hash.slice(1).split('/');
  const nextTopic = ['topic', 'reader'].includes(name)
    ? topics.find(t => t.id === Number(id)) ?? (name === 'reader' ? topics[(progress.last ?? 1) - 1] : undefined)
    : undefined;
  const alreadyReading = currentPage === 'reader' && name === 'reader' && nextTopic === currentTopic;
  const sameTopic = currentPage === 'topic' && name === 'topic' && nextTopic === currentTopic;
  currentTopic = nextTopic;
  const hasRoute = navigation.some(([key]) => key === name) || Object.hasOwn(supportingViews,name);
  currentPage = currentTopic ? name : hasRoute ? name : 'overview';
  if (currentPage === 'topic') {
    showInterviewQuestions = page === 'questions';
    if (!sameTopic) {
      chapterCards = makeChapterCards(currentTopic);
      chapterCardIndex = 0;
    }
    if (page === 'flow' || page === 'cards') {
      const initialCard = page === 'flow' ? card => card.blocks.some(block => block.kind === 'diagram')
        : card => card.blocks.some(block => block.page === Number(line));
      chapterCardIndex = Math.max(0,chapterCards.findIndex(initialCard));
    }
  }
  if (currentTopic) {
    progress.last = currentTopic.id;
    saveProgress();
  }
  if (!alreadyReading) render(id, page);
  if (currentPage === 'reader' && page) {
    const suffix = line === 'flow' ? `diagram-${Number(page)}`
      : line === undefined ? `page-${Number(page)}` : `line-${Number(page)}-${Number(line)}`;
    const target = document.querySelector(`#source-${suffix}`);
    if (target) {
      target.scrollIntoView({ block: 'start' });
      target.focus({ preventScroll: true });
      return;
    }
  }
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
  if (currentPage === 'topic' && (page === 'flow' || (page === 'cards' && line))) {
    const scroller = main.querySelector('.chapter-fragment');
    const selector = page === 'flow' ? '.chapter-inline-diagram' : `[data-chapter-page="${Number(line)}"]`;
    const anchor = scroller?.querySelector(selector);
    if (anchor) scroller.scrollTop = anchor.offsetTop;
  }
}

function renderNavigation() {
  const navPage = ['topic','reader'].includes(currentPage) ? 'topics' : currentPage;
  const label = supportingViews[currentPage] ?? navigation.find(([id]) => id === navPage)[1];
  document.querySelector('#crumb').innerHTML = `${navPage === 'dsa' ? dsaSidebarToggle() : ''}<span>Workspace</span><b aria-hidden="true">/</b>${label}`;
  document.title = `${currentTopic?.title ?? label} · System Atlas`;
  nav.innerHTML = navigation.map(([id, name, icon]) => `<a href="#${id}" aria-label="${name}" ${navPage === id ? 'aria-current="page"' : ''}><span class="nav-icon" aria-hidden="true">${icon}</span><span class="nav-label">${name}</span></a>`).join('');
}

function render(id, page) {
  main.dataset.view = currentPage;
  renderNavigation();
  const views = { overview, topics: library, topic: detail, backend: () => backendView(id, page), dsa: () => dsaView(id, page),
    reader: () => readerView(currentTopic), saved, flashcards, quiz: quizPage, lab };
  main.innerHTML = Object.hasOwn(views, currentPage) ? views[currentPage]() : aiStudyView(currentPage, id, page);
  if (currentPage === 'lab') renderLabReadout();
  if (currentPage === 'topics') document.querySelector('#library-search').value = listQuery;
}

const heading = (title, intro, extra = '') => `<div class="page-heading">${extra}<h1>${title}</h1><p>${intro}</p></div>`;
const action = (label, href, primary = false) => `<a class="btn ${primary ? 'primary' : ''}" href="${href}">${label}</a>`;
const button = (label, name, value = '', style = '') => `<button type="button" class="btn ${style}" data-action="${name}" data-value="${value}">${label}</button>`;
const progressBar = (value, max) => `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${value}" aria-label="Quiz progress"><span style="width:${value / max * 100}%"></span></div>`;

function filters(selected) {
  return `<div class="filters" aria-label="Filter by category">${[['all','All topics'], ...Object.entries(groups).map(([id, group]) => [id, group.short])].map(([id, title]) => `<button type="button" class="filter" data-action="group" data-value="${id}" aria-pressed="${selected === id}">${title}</button>`).join('')}</div>`;
}

function bookmark(t) {
  const enabled = progress.saved.includes(t.id);
  return `<button type="button" class="bookmark" data-action="bookmark" data-value="${t.id}" aria-pressed="${enabled}" aria-label="Save ${t.title}" title="${enabled ? 'Remove from saved topics' : 'Save topic'}">${enabled ? '★' : '☆'}</button>`;
}

function topicGrid(items, revision = false) {
  if (!items.length) return `<div class="empty"><p>No topics match your search.</p>${button('Clear filters','clear-library')}</div>`;
  return `<div class="topic-grid${revision ? ' revision-grid' : ''}">${items.map(t => `<article class="topic-card tone-${groups[t.group].tone}">
    <div class="card-top"><span class="icon-tile" aria-hidden="true">${t.icon}</span>${bookmark(t)}</div>
    <h3><a class="card-link" href="#topic/${t.id}">${t.title}</a></h3><p class="card-meta">${t.pattern}</p>
    ${revision ? `<p class="card-summary">${t.summary}</p>` : ''}
    <div class="card-foot"><span class="${progress.reviewed.includes(t.id) ? 'is-reviewed' : ''}">${progress.reviewed.includes(t.id) ? '✓ Reviewed' : groups[t.group].short}</span><span class="arrow" aria-hidden="true">↗</span></div>
  </article>`).join('')}</div>`;
}

function overview() {
  const results = Object.values(progress.interview);
  const attempted = results.filter(result => result !== 'unanswered').length;
  const correct = results.filter(result => result === 'correct').length;
  const stats = [
    [`${progress.reviewed.length} / ${topics.length}`, 'Topics reviewed', '✓', 'mint'],
    [number.format(results.length), 'Answers revealed', '◇', 'blue'],
    [attempted ? `${number.format(correct / attempted * 100)}%` : '—', 'First-attempt accuracy', '◎', 'violet'],
    [progress.saved.length, 'Saved topics', '☆', 'amber'],
  ];
  const reviewedIds = new Set(progress.reviewed);
  return `<header class="overview-heading">
    ${heading('Overview', 'Track your revision progress and interview question practice.')}
    ${progress.last ? action('Continue revision →', `#topic/${progress.last}`, true) : action('Browse topics →', '#topics', true)}
  </header>
  <section class="panel section-progress"><h2>Section progress</h2>
    <ul class="overview-categories">${navigation.slice(1).map(([id, label]) =>
      `<li><a href="#${id}">${id === 'topics' ? 'System Design' : plainText(label)}</a>${progressMeter(sectionProgress(id), label + ' progress')}</li>`).join('')}</ul></section>
  <section class="metrics" aria-label="Study analytics">${stats.map(([value,label,icon,tone]) => `<div class="metric tone-${tone}"><span class="icon-tile" aria-hidden="true">${icon}</span><div><strong>${value}</strong><small>${label}</small></div></div>`).join('')}</section>
  <div class="overview-breakdown">
    <section class="panel" aria-labelledby="review-breakdown">
      <h2 id="review-breakdown">Review progress by category</h2>
      <ul class="overview-categories">${Object.entries(groups).map(([id, group]) => {
        const category = topics.filter(topic => topic.group === id);
        const count = category.filter(topic => reviewedIds.has(topic.id)).length;
        return `<li class="tone-${group.tone}">
          <div><span>${group.name}</span><span>${count} of ${category.length}</span></div>
          <progress max="${category.length}" value="${count}" aria-label="${group.name} topics reviewed"></progress>
        </li>`;
      }).join('')}</ul>
    </section>
    <section class="panel overview-practice" aria-labelledby="practice-breakdown">
      <h2 id="practice-breakdown">Interview question results</h2>
      <dl>
        <div><dt>Correct on first reveal</dt><dd>${number.format(correct)}</dd></div>
        <div><dt>Incorrect on first reveal</dt><dd>${number.format(attempted - correct)}</dd></div>
        <div><dt>Revealed without a selection</dt><dd>${number.format(results.length - attempted)}</dd></div>
      </dl>
      <p>Choose an option before revealing the answer to count it toward accuracy.</p>
    </section>
  </div>`;
}

function topicMatches(query, group = 'all') {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const primary = [];
  const fromSource = [];
  for (const t of topics) {
    if (group !== 'all' && t.group !== group) continue;
    const searchable = [t.title, t.pattern, t.summary, t.failure, ...t.flow, groups[t.group].name].join(' ').toLowerCase();
    if (terms.every(term => searchable.includes(term))) primary.push({topic:t});
    else {
      const page = sourceMatch(t, terms);
      if (page !== null) fromSource.push({topic:t,page});
    }
  }
  return [...primary, ...fromSource];
}

function topicPageSize() {
  const width = window.innerWidth || 1024;
  const height = window.innerHeight || 768;
  const columns = width <= 850 ? 2 : 3;
  const rows = height >= 850 ? 3 : height >= 600 ? 2 : 1;
  return columns * rows;
}

function pagedTopics(items, offset) {
  if (!items.length) return topicGrid(items, true);
  const start = Math.min(Math.floor(offset / pageSize), Math.ceil(items.length / pageSize) - 1) * pageSize;
  const end = Math.min(start + pageSize, items.length);
  return `${topicGrid(items.slice(start, end), true)}
    <nav class="topic-pager" aria-label="Topic pages">
      <button class="btn" type="button" data-action="topic-page" data-value="${start-pageSize}" ${start === 0 ? 'disabled' : ''}>← Previous</button>
      <span role="status">${start+1}–${end} of ${items.length} topics</span>
      <button class="btn" type="button" data-action="topic-page" data-value="${end}" ${end === items.length ? 'disabled' : ''}>Next →</button>
    </nav>`;
}

function filteredLibrary() {
  const matches = topicMatches(listQuery, activeGroup).map(result => result.topic);
  if (!matches.length) return topicGrid([], true);
  return Object.entries(groups).map(([key, group], index) => {
    const items = matches.filter(topic => topic.group === key);
    const content = `<ul class="ai-study-index panel system-topic-links">${items.map(topic =>
      `<li><a href="#topic/${topic.id}"><span>${plainText(topic.title)}</span><small>${progress.reviewed.includes(topic.id) ? '✓ Reviewed · ' : ''}${plainText(topic.pattern)}</small>${progressMeter(sdTopicProgress(topic), topic.title + ' progress')}</a>${bookmark(topic)}</li>`).join('')}</ul>`;
    return studyGroup(index, group.name, items.length, 'topic', content, listQuery.trim() || activeGroup !== 'all',
      combinedProgress(topics.filter(topic => topic.group === key).map(sdTopicProgress)));
  }).join('');
}

function library() {
  return `<div class="topic-list-heading">
      <h1>Topic home</h1>
      <label class="field"><span aria-hidden="true">⌕</span><input id="library-search" type="search" placeholder="Search topics or chapter text…" aria-label="Search topics or chapter text"></label>
    </div>
    ${progressMeter(sectionProgress('topics'), 'System Design progress')}${filters(activeGroup)}<div id="library-results">${filteredLibrary()}</div>`;
}

function savedTopics() {
  const items = topics.filter(t => progress.saved.includes(t.id));
  return items.length ? pagedTopics(items, savedOffset)
    : `<div class="empty"><p>Save any case study using its star button.</p>${action('Browse topic home','#topics',true)}</div>`;
}

function saved() {
  return `<div class="topic-list-heading"><h1>Saved topics</h1></div><div id="saved-results">${savedTopics()}</div>`;
}

function chapterIsReviewed(id, index) {
  return progress.reviewed.includes(id) || (progress.chapterReviews[id] || []).includes(index);
}

function chapterDeck(topic) {
  const card = chapterCards[chapterCardIndex];
  return `<div class="chapter-card-heading">
      <h2 id="chapter-card-title">${plainText(card.title)}</h2>
      <div class="chapter-heading-tools">
        <button class="btn" data-action="review-card" aria-pressed="${chapterIsReviewed(topic.id, chapterCardIndex)}">${chapterIsReviewed(topic.id, chapterCardIndex) ? '✓ Card reviewed' : 'Mark card reviewed'}</button>
        <label class="chapter-jump"><select id="chapter-jump" aria-label="Jump to section">
          <option value="" selected disabled>Jump to section</option>${chapterJumpOptions(chapterCards)}
        </select></label>
        <nav class="chapter-card-nav" aria-label="Read chapter in order">
          <button type="button" class="btn" data-action="chapter-step" data-value="-1" aria-label="Previous card" aria-disabled="${chapterCardIndex === 0}" title="Previous card">←</button>
          <span role="status">Card ${chapterCardIndex + 1} of ${chapterCards.length}</span>
          <button type="button" class="btn primary" data-action="chapter-step" data-value="1" aria-label="Next card" aria-disabled="${chapterCardIndex === chapterCards.length - 1}" title="Next card">→</button>
        </nav>
      </div>
    </div>
    <div class="chapter-fragment" role="region" aria-labelledby="chapter-card-title" tabindex="0">${chapterCardPanel(topic,card)}</div>`;
}

function updateChapterCard(index, focusSelector) {
  chapterCardIndex = index;
  const panel = main.querySelector('#revision-panel-cards');
  panel.innerHTML = chapterDeck(currentTopic);
  if (focusSelector) panel.querySelector(focusSelector)?.focus({preventScroll:true});
}

function readChapterStep(direction, focusSelector) {
  const next = chapterCardIndex + direction;
  if (chapterCards[next]) updateChapterCard(next,focusSelector);
}

function detail() {
  const t = currentTopic;
  const reviewed = progress.reviewed.includes(t.id);
  const cardsDone = chapterCards.filter((_, i) => chapterIsReviewed(t.id, i)).length;
  const questionsDone = sdTopicProgress(t).done - cardsDone;
  const questionsPath = showInterviewQuestions ? '/questions' : '';
  return `<article class="revision-card tone-${groups[t.group].tone}">
    <header class="revision-header">
      <div class="revision-title">
        <span class="icon-tile" aria-hidden="true">${t.icon}</span>
        <div><h1>${t.title}</h1><p>${t.pattern} · Topic ${t.id} of ${topics.length}</p></div>
      </div>
      <nav class="topic-view-tabs" aria-label="Topic views">
        <a href="#topic/${t.id}" ${showInterviewQuestions ? '' : 'aria-current="page"'}>Chapter cards · ${cardsDone}/${chapterCards.length}</a>
        <a href="#topic/${t.id}/questions" ${showInterviewQuestions ? 'aria-current="page"' : ''}>Interview questions · <span data-sd-questions-done>${questionsDone}</span>/${questionsPerTopic}</a>
      </nav>
      <div class="revision-header-tools">
        <a class="btn" href="${readerLink(t)}" aria-label="Read chapter" title="Read chapter">↗</a>
        ${bookmark(t)}
      </div>
    </header>
    ${showInterviewQuestions ? interviewQuestionsView(t)
      : `<section class="revision-panel-cards" id="revision-panel-cards" aria-label="Chapter cards" tabindex="0">${chapterDeck(t)}</section>`}
    <footer class="revision-footer">
      <nav class="revision-adjacent" aria-label="Adjacent topics">
        ${t.id > 1 ? `<a class="btn" href="#topic/${t.id-1}${questionsPath}" aria-label="Previous topic" title="Previous topic">←</a>`
          : '<button class="btn" type="button" aria-label="Previous topic" disabled>←</button>'}
        ${t.id < topics.length ? `<a class="btn" href="#topic/${t.id+1}${questionsPath}" aria-label="Next topic" title="Next topic">→</a>`
          : '<button class="btn" type="button" aria-label="Next topic" disabled>→</button>'}
      </nav>
      <button type="button" class="btn primary" data-action="review" data-value="${t.id}" aria-pressed="${reviewed}">${reviewed ? '✓ Cards reviewed' : 'Mark all cards reviewed'}</button>
    </footer>
  </article>`;
}

function shuffled(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDeck(shuffle = false) {
  const filtered = topics.filter(t => cardMode === 'all' || progress[cardMode].includes(t.id));
  cardDeck = shuffle ? shuffled(filtered) : filtered;
  cardIndex = 0;
  cardRevealed = false;
}

function refreshDeck() {
  if (cardMode === 'all') return;
  const previous = cardDeck[cardIndex]?.id;
  buildDeck();
  const index = cardDeck.findIndex(t => t.id === previous);
  if (index >= 0) cardIndex = index;
}

function flashcards() {
  const t = cardDeck[cardIndex];
  const modes = [['all','All topics'],['revisit','Needs practice'],['saved','Saved topics']];
  return `${heading('Flashcards','Answer from memory, then check your reasoning.')}
    <div class="card-area"><div class="deck-toolbar"><div class="actions" aria-label="Flashcard deck">${modes.map(([id,label]) => `<button type="button" class="filter" data-action="deck" data-value="${id}" aria-pressed="${cardMode === id}">${label}</button>`).join('')}</div>${t ? button('⤨ Shuffle','shuffle') : ''}</div>
    ${t ? `<section class="panel flash"><span class="eyebrow">${t.title}</span><h2>${t.question}</h2>
      ${cardRevealed ? `<p class="reveal-answer">${t.answer}</p><div class="actions">${button('Needs practice','grade','again')}${button('Got it','grade','known','primary')}</div>` : `<div class="actions">${button('Reveal answer','flip','','primary')}</div>`}
    </section><div class="page-nav"><button class="btn" data-action="card-move" data-value="-1" ${cardIndex === 0 ? 'disabled' : ''}>← Previous</button><span class="deck-count">Card ${cardIndex+1} of ${cardDeck.length}</span><button class="btn" data-action="card-move" data-value="1" ${cardIndex+1 === cardDeck.length ? 'disabled' : ''}>Next →</button></div>` : `<div class="empty"><p>${cardMode === 'saved' ? 'Save a topic to add it to this deck.' : 'Missed quiz questions and cards marked “Needs practice” appear here.'}</p>${button('Open full deck','deck','all')}</div>`}</div>`;
}

function startQuiz(group, retry) {
  const items = retry ?? shuffled(topics.filter(t => group === 'all' || t.group === group)).slice(0, 8);
  quiz = { group, index: 0, chosen: null, done: false, misses: [], score: 0,
    questions: items.map(t => ({ t, options: shuffled([t.answer, ...t.distractors]) })) };
}

function quizPage() {
  const title = heading('Quiz mode','Choose the best design decision for each scenario.');
  if (!quiz) return `${title}<section class="panel width-narrow"><h2>Start a practice round</h2><p>Get up to eight questions with immediate feedback. Missed questions go into your Needs practice deck.</p><div class="actions">${button('Start mixed quiz →','quiz-start','all','primary')}</div><p>Practice a category</p><div class="actions">${Object.entries(groups).map(([id,group]) => button(group.short,'quiz-start',id)).join('')}</div></section>`;
  if (quiz.done) return `${title}<section class="panel width-narrow"><div class="eyebrow">ROUND COMPLETE</div><h2>${quiz.score} of ${quiz.questions.length} correct</h2><p>${quiz.misses.length ? `${quiz.misses.length} missed ${quiz.misses.length === 1 ? 'topic added' : 'topics added'} to your Needs practice deck.` : 'You answered every question correctly.'}</p>
    ${quiz.misses.length ? `<ul>${quiz.misses.map(t => `<li><a class="text-link" href="#topic/${t.id}">${t.title} ↗</a></li>`).join('')}</ul>` : ''}
    <div class="actions">${quiz.misses.length ? button('Retry missed questions','quiz-retry','','primary') : ''}${button('Choose another round','quiz-reset')}</div></section>`;
  const {t,options} = quiz.questions[quiz.index];
  const answered = quiz.chosen !== null;
  const correct = answered && options[quiz.chosen] === t.answer;
  return `${title}<section class="panel width-narrow"><div class="deck-toolbar"><span class="eyebrow">${t.title}</span><span class="deck-count">Question ${quiz.index+1} of ${quiz.questions.length}</span></div>
  ${progressBar(quiz.index + Number(answered), quiz.questions.length)}<h2>${t.question}</h2>
  <div class="quiz-options">${options.map((option,index) => `<button type="button" class="quiz-option ${answered ? option === t.answer ? 'correct' : index === quiz.chosen ? 'incorrect' : '' : ''}" data-action="quiz-answer" data-value="${index}" ${answered ? 'disabled' : ''}><span>${'ABC'[index]}</span>${option}</button>`).join('')}</div>
  ${answered ? `<p class="feedback" role="status"><strong>${correct ? 'Correct.' : 'Best answer.'}</strong> ${t.answer}</p>` : ''}
  <div class="actions">${answered ? button(quiz.index+1 === quiz.questions.length ? 'See results →' : 'Next question →','quiz-next','','primary') : ''}${button('End round','quiz-reset','','ghost')}</div></section>`;
}

const labScenarios = {
  cache: {
    name: 'Cache-aside', topic: 1,
    fields: [['traffic','Incoming requests',100,10000,100,5000,' req/s'],['hit','Cache hit rate',0,100,1,90,'%'],['capacity','Origin capacity',100,10000,100,1000,' req/s']],
    model: ({traffic,hit,capacity}) => {
      const misses = traffic * (100-hit) / 100;
      return [[['Cache serves',traffic - misses,' req/s'],['Origin receives',misses,' req/s'],['Origin utilization',misses/capacity*100,'%']],
        misses > capacity ? 'Origin overload. Raising the hit rate or adding origin capacity helps absorb the miss traffic.' : 'Origin demand fits the configured capacity. Lower the hit rate to model a cold cache or widespread expiry.'];
    },
  },
  limiter: {
    name: 'Token bucket', topic: 4,
    fields: [['burst','One-second burst',10,2000,10,400,' requests'],['bucket','Initial bucket capacity',10,1000,10,250,' tokens'],['refill','Refill rate',0,1000,10,100,' tokens/s']],
    model: ({burst,bucket,refill}) => {
      const admitted = Math.min(burst,bucket);
      return [[['Admitted at burst arrival',admitted,' requests'],['Throttled at burst arrival',burst-admitted,' requests'],['Tokens after 1 second',Math.min(bucket,bucket-admitted+refill),' tokens']],
        'Assumes the bucket starts full and the burst arrives at once. Every admitted request spends one token. Refill restores capacity for later requests.'];
    },
  },
  fanout: {
    name: 'Feed fan-out', topic: 38,
    fields: [['followers','Followers per author',100,1000000,100,100000,''],['posts','New posts',1,100,1,10,''],['reads','Followers opening feed',0,100,1,15,'%']],
    model: ({followers,posts,reads}) => [
      [['Push timeline writes',followers*posts,''],['Pull feed merges',Math.round(followers*reads/100),''],['New records per pull merge',posts,'']],
      'Push writes each post to each follower’s timeline. Pull shifts work to the followers who open their feeds. Each pull merge may examine the author’s new posts.'],
  },
};

function lab() {
  const scenario = labScenarios[labMode];
  return `${heading('Architecture lab','Change the assumptions and watch the request path respond.')}
    <div class="filters" aria-label="Select a simulation">${Object.entries(labScenarios).map(([id,s]) => `<button class="filter" data-action="lab" data-value="${id}" aria-pressed="${labMode === id}">${s.name}</button>`).join('')}</div>
    <div class="lab-grid"><section class="panel"><h2>Inputs</h2>${scenario.fields.map(([key,label,min,max,step,initial]) => {
      const value = labValues[key] ?? initial;
      labValues[key] = value;
      return `<label class="slider" for="lab-${key}"><span>${label}</span><output id="out-${key}" for="lab-${key}"></output><input id="lab-${key}" type="range" data-lab="${key}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
    }).join('')}<button type="button" class="btn" data-action="lab-reset">Reset inputs</button></section>
    <section class="panel"><h2>Estimated load</h2><div id="lab-output" class="lab-output" aria-live="polite"></div><p id="lab-note" class="lab-note"></p></section></div>
    <div class="panel lab-walkthrough">${walkthroughMarkup(topics[scenario.topic-1])}</div>
    <div class="actions detail-actions">${action(`Open ${topics[scenario.topic-1].title} ↗`,`#topic/${scenario.topic}`)}</div>`;
}

function renderLabReadout() {
  const scenario = labScenarios[labMode];
  for (const [key,,,,,unit] of scenario.fields) {
    document.querySelector(`#out-${key}`).textContent = number.format(labValues[key]) + unit;
  }
  const [values, note] = scenario.model(labValues);
  document.querySelector('#lab-output').innerHTML = values.map(([label,v,unit]) => `<div class="reading"><span>${label}</span><strong>${number.format(v)}${unit}</strong></div>`).join('');
  document.querySelector('#lab-note').textContent = note;
}

function renderSearch() {
  const aiItems = aiStudySearch(search.value);
  const systemItems = topicMatches(search.value).slice(0, 10 - aiItems.length).map(({topic: t, page}) => ({
    href: page ? `#topic/${t.id}/cards/${page}` : `#topic/${t.id}`,
    title: t.title,
    label: page ? `Page ${page}` : t.pattern,
  }));
  const items = [...aiItems, ...systemItems];
  results.innerHTML = items.length ? items.map(({href, title, label}) =>
    `<a href="${href}"><span>${plainText(title)}</span><small>${plainText(label)}</small></a>`).join('')
    : '<p class="list-status" role="status">No matching topics.</p>';
}

function openSearch() {
  if (dialog.open) return;
  search.value = '';
  renderSearch();
  dialog.showModal();
  search.focus();
}

function rerenderFrom(control) {
  const {action: name, value} = control.dataset;
  render();
  const replacement = [...main.querySelectorAll('[data-action]')].find(el => el.dataset.action === name && el.dataset.value === value && !el.disabled);
  const next = replacement
    ?? main.querySelector('.flash [data-action], .quiz-options button:not(:disabled), [data-action="quiz-next"]')
    ?? main.querySelector('.page-heading h1') ?? main;
  if (next.tagName === 'H1') next.tabIndex = -1;
  next.focus({ preventScroll: true });
}

main.addEventListener('click', event => {
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const {action: name, value} = control.dataset;
  const id = Number(value);
  switch (name) {
    case 'group':
      activeGroup = value;
      break;
    case 'clear-library':
      listQuery = '';
      activeGroup = 'all';
      break;
    case 'chapter-step':
      readChapterStep(id,`[data-action="chapter-step"][data-value="${id}"]`);
      return;
    case 'topic-page': {
      const previous = savedOffset;
      savedOffset = id;
      document.querySelector('#saved-results').innerHTML = savedTopics();
      const controls = [...main.querySelectorAll('.topic-pager button')];
      const preferred = controls[id < previous ? 0 : 1];
      (preferred && !preferred.disabled ? preferred : controls.find(item => !item.disabled))?.focus({preventScroll:true});
      return;
    }
    case 'bookmark': {
      const enabled = !progress.saved.includes(id);
      setFlag('saved', id, enabled);
      if (currentPage === 'topic' || currentPage === 'topics') {
        control.setAttribute('aria-pressed', String(enabled));
        control.textContent = enabled ? '★' : '☆';
        control.title = enabled ? 'Remove from saved topics' : 'Save topic';
        refreshDeck();
        renderNavigation();
        return;
      }
      break;
    }
    case 'review-card': {
      const topicId = currentTopic.id;
      const marked = chapterCards.map((_, i) => chapterIsReviewed(topicId, i));
      marked[chapterCardIndex] = !marked[chapterCardIndex];
      progress.chapterReviews[topicId] = marked.flatMap((done, i) => done ? [i] : []);
      setFlag('reviewed', topicId, marked.every(Boolean));
      render();
      main.querySelector('[data-action="review-card"]').focus({preventScroll:true});
      return;
    }
    case 'review': {
      const reviewed = !progress.reviewed.includes(id);
      delete progress.chapterReviews[id];
      setFlag('reviewed', id, reviewed);
      if (!showInterviewQuestions) updateChapterCard(chapterCardIndex);
      control.setAttribute('aria-pressed', String(reviewed));
      control.textContent = reviewed ? '✓ Cards reviewed' : 'Mark all cards reviewed';
      main.querySelector('.topic-view-tabs a').textContent = 'Chapter cards · ' + (reviewed ? chapterCards.length : 0) + '/' + chapterCards.length;
      return;
    }
    case 'deck': cardMode = value; buildDeck(); break;
    case 'shuffle': buildDeck(true); break;
    case 'flip': cardRevealed = true; break;
    case 'card-move': cardIndex += id; cardRevealed = false; break;
    case 'grade': {
      const t = cardDeck[cardIndex];
      setFlag('revisit', t.id, value === 'again');
      if (value === 'known') setFlag('reviewed', t.id, true);
      if (cardMode === 'revisit' && value === 'known') cardDeck.splice(cardIndex, 1);
      else cardIndex++;
      if (cardIndex >= cardDeck.length) cardIndex = 0;
      cardRevealed = false;
      break;
    }
    case 'quiz-start': startQuiz(value); break;
    case 'quiz-retry': startQuiz(quiz.group, quiz.misses); break;
    case 'quiz-reset': quiz = null; break;
    case 'quiz-answer': {
      if (quiz.chosen !== null) return;
      quiz.chosen = id;
      const {t, options} = quiz.questions[quiz.index];
      if (options[id] === t.answer) quiz.score++;
      else {
        quiz.misses.push(t);
        setFlag('revisit', t.id, true);
      }
      break;
    }
    case 'quiz-next':
      if (quiz.index + 1 === quiz.questions.length) {
        quiz.done = true;
        const score = Math.round(quiz.score / quiz.questions.length * 100);
        progress.best = Math.max(progress.best ?? 0, score);
        saveProgress();
      } else {
        quiz.index++;
        quiz.chosen = null;
      }
      break;
    case 'lab': labMode = value; labValues = {}; break;
    case 'lab-reset': labValues = {}; break;
    default: return;
  }
  if (name === 'bookmark' || name === 'quiz-answer') refreshDeck();
  rerenderFrom(control);
});

main.addEventListener('input', event => {
  if (event.target.id === 'library-search') {
    listQuery = event.target.value;
    document.querySelector('#library-results').innerHTML = filteredLibrary();
  }
  const key = event.target.dataset.lab;
  if (key) {
    labValues[key] = Number(event.target.value);
    renderLabReadout();
  }
});

main.addEventListener('keydown', event => {
  if (event.target.id !== 'revision-panel-cards' || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  readChapterStep(event.key === 'ArrowLeft' ? -1 : 1);
});

main.addEventListener('toggle', event => {
  const answer = event.target;
  const key = answer.dataset.interviewQuestion;
  if (!key || !answer.open || Object.hasOwn(progress.interview, key)) return;
  const selected = answer.closest('.interview-question')?.querySelector('input:checked');
  progress.interview[key] = selected
    ? (selected.closest('[data-correct]') ? 'correct' : 'incorrect')
    : 'unanswered';
  saveProgress();
  answer.querySelector('summary').textContent = '✓ Answer reviewed';
  const section = answer.closest('.interview-section');
  const entries = [...section.querySelectorAll('[data-interview-question]')];
  section.querySelector('[data-question-section-progress]').innerHTML = progressMeter(
    studyTally(entries, entry => Object.hasOwn(progress.interview, entry.dataset.interviewQuestion)), 'Questions reviewed');
  main.querySelector('[data-sd-questions-done]').textContent = Object.keys(progress.interview)
    .filter(k => k.startsWith(currentTopic.id + '/')).length;
}, true);

main.addEventListener('change', event => {
  if (event.target.id === 'reader-select') visit(readerLink(topics[Number(event.target.value) - 1]));
  if (event.target.id === 'chapter-jump' && event.target.value !== '') {
    updateChapterCard(Number(event.target.value),'#chapter-jump');
  }
  if (event.target.id === 'interview-jump' && event.target.value !== '') {
    const content = main.querySelector('.interview-content');
    const section = content.querySelector(`#interview-section-${Number(event.target.value)}`);
    if (section) {
      content.scrollTop = section.offsetTop;
      section.focus({preventScroll:true});
    }
    event.target.value = '';
  }
});

document.querySelector('#search-trigger').addEventListener('click', openSearch);
search.addEventListener('input', renderSearch);
dialog.addEventListener('click', event => {
  if (event.target.closest('.search-results a')) dialog.close();
  else if (event.target === dialog) dialog.close();
});
dialog.addEventListener('keydown', event => {
  const links = [...results.querySelectorAll('a')];
  const index = links.indexOf(document.activeElement);
  if (event.key === 'ArrowDown' && links.length) {
    event.preventDefault();
    links[(index + 1) % links.length].focus();
  } else if (event.key === 'ArrowUp' && index >= 0) {
    event.preventDefault();
    (links[index - 1] ?? search).focus();
  } else if (event.key === 'Enter' && event.target === search) {
    event.preventDefault();
    if (links.length) {
      visit(links[0].hash);
      dialog.close();
    }
  }
});
if (/Mac/.test(navigator.platform)) document.querySelector('#shortcut').textContent = '⌘ K';
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openSearch();
  }
});
window.addEventListener('hashchange', route);
window.addEventListener('resize', () => {
  const next = topicPageSize();
  if (next === pageSize) return;
  pageSize = next;
  if (currentPage === 'saved') document.querySelector('#saved-results').innerHTML = savedTopics();
});
buildDeck();
route();
