'use strict';

function structuredStudyLink(topic, mode, card) {
  return '#' + topic.id + '/' + mode + (card === undefined ? '' : '/' + (card + 1));
}

function structuredStudyHome(topic) {
  const sources = aiSourceIndex[topic.id];
  const homeMode = topic.id === 'lld' ? 'interview' : 'guide';
  return structuredStudyCollection(topic, sources.find(source => source.mode === homeMode), true);
}

function structuredStudyEntries(topic, source, query = '') {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = value => terms.every(term => value.toLowerCase().includes(term));
  const groups = source.groups || [{title: source.title, start: 0, count: source.count}];
  const interview = source.mode === 'interview';
  const sections = groups.map((group, index) => {
    const items = source.cards.slice(group.start, group.start + group.count)
      .map((card, offset) => ({title: card.title, href: structuredStudyLink(topic, source.mode, group.start + offset)}))
      .filter(card => matches([group.scope, group.title, card.title].join(' ')));
    return studyGroup(index, group.title, items.length, interview ? 'question' : 'lesson', studyLinks(items), terms.length > 0,
      studyTally(source.cards.slice(group.start, group.start + group.count), (_, i) =>
        studyReviewed.has(structuredStudyLink(topic, source.mode, group.start + i))));
  }).join('');
  return sections || '<p class="list-status" role="status">No matches found.</p>';
}

function structuredStudyCollection(topic, source, home = false) {
  const interview = source.mode === 'interview';
  const title = plainText(topic.nav) + (interview ? ' interview questions' : ' study topics');
  const description = interview
    ? `${source.count} ${source.practice ? 'practice ' : ''}questions with answers.` : `${source.count} topic cards.`;
  const hasInterview = aiSourceIndex[topic.id].some(item => item.mode === 'interview');
  const questionFirst = topic.id === 'lld';
  const questionTab = `<a href="#${topic.id}${questionFirst ? '' : '/interview'}" ${interview ? 'aria-current="page"' : ''}>${questionFirst ? 'Design questions' : 'Interview questions'}</a>`;
  const guideTab = `<a href="#${topic.id}${questionFirst ? '/guide' : ''}" ${interview ? '' : 'aria-current="page"'}>Study topics</a>`;
  const tabs = topic === hldStudyTopic ? hldStudyTabs(true) : hasInterview ? `<nav class="topic-view-tabs" aria-label="${plainText(topic.title)} views">
    ${questionFirst ? questionTab + guideTab : guideTab + questionTab}</nav>` : '';
  let subtitle = description;
  if (topic === hldStudyTopic) subtitle = source.count + ' lessons';
  else if (!interview && source.groups) subtitle = source.groups.length + ' study topics';
  const back = tabs || home ? '' : `<a class="back" href="#${topic.id}">← ${plainText(topic.nav)}</a>`;
  return `<header class="topic-list-heading">
    ${heading(tabs ? topic.title : title, subtitle, back)}
    <label class="field backend-search">
      <span aria-hidden="true">⌕</span>
      <input type="search" data-structured-study-search="${source.mode}" data-study-topic="${topic.id}" aria-label="Search ${title}" placeholder="Search ${interview ? 'interview questions' : 'study topics'}…" aria-controls="structured-study-results">
    </label></header>
    ${tabs}
    ${progressMeter(sourceProgress(topic, source), title + ' progress')}
    <div id="structured-study-results">${structuredStudyEntries(topic, source)}</div>`;
}

function mcpReadingBlocks(blocks) {
  // The walkthrough already provides the figure title and clickable component names.
  const caption = /^Figure \d+(?:\.\d+)*:\s*/i;
  const genericTitle = /^(?:(?:final |system )?architecture|strategy|workflow|complete flow) diagram$/i;
  function cleanCaption(text) {
    if (!caption.test(text)) return text;
    const description = text.replace(caption, '');
    return /^diagram[.]?$/i.test(description) ? '' : description;
  }
  return blocks.flatMap(([kind, value]) => {
    if (kind === 'verified-image-text') return [];
    if (kind === 'list' || kind === 'numbered') {
      const items = value.map(cleanCaption).filter(Boolean);
      return items.length ? [[kind, items]] : [];
    }
    if (kind === 'heading' || kind === 'paragraph') {
      const text = cleanCaption(value);
      const title = text.replace(/^\d+(?:\.\d+)+\s+/, '');
      if (!text || genericTitle.test(title)) return [];
      return [[kind, kind === 'heading' ? title : text]];
    }
    return [[kind, value]];
  });
}

function structuredStudyBody(card, source) {
  if (source.id === 'ml-guide' || source.id === 'ml-interview') return aiSourceBlocks(card.blocks);
  const blocks = source.id === 'mcp-1' ? mcpReadingBlocks(card.blocks) : card.blocks;
  const body = blocks.map(([kind, value]) => {
    if (kind === 'study-links') return studyLinks(value);
    if (kind === 'heading') return '<h3 class="backend-section-label">' + backendInline(value) + '</h3>';
    if (kind === 'code-label') return '<p class="structured-code-label">' + plainText(value) + '</p>';
    if (kind === 'markdown') return aiNoteMarkdown(value);
    if (kind === 'code' && source.id === 'mcp-1' && Object.hasOwn(pdfEquations,value)) return aiNoteMarkdown(pdfEquations[value]);
    if (kind === 'code') return aiNoteCode(value);
    if ((kind === 'output-chart' || kind === 'demo-chart' || ['trace-waterfall', 'security-chart', 'security-illustration'].includes(kind)) && /^[a-f0-9]{24}\.(?:svg|webp)$/.test(value)) {
      const directory = source.id === 'ai-security-guide' ? 'security-outputs' : source.id === 'agentic-ai-guide' ? 'agentic-outputs' : 'rag-outputs';
      const trace = kind === 'trace-waterfall';
      const security = source.id === 'ai-security-guide';
      return `<figure class="backend-example rag-chart${security ? ' security-figure' : ''}${trace ? ' trace-chart' : ''}"><figcaption class="backend-example-top"><span>${kind === 'security-illustration' ? 'Diagram' : kind === 'demo-chart' ? 'Demo graph' : kind === 'security-chart' && value.endsWith('.svg') ? 'Example plot' : 'Output'}</span><a class="text-link" href="${directory}/${value}" target="_blank" rel="noopener">Enlarge ↗</a></figcaption><div class="rag-chart-stage"><img src="${directory}/${value}" alt="${trace ? 'Simulated RAG trace: ChatGroq takes 1.65 seconds of the 2.10-second chain.' : security ? plainText(card.title) + ' diagram' : 'Diagram produced by the preceding code example'}" loading="lazy"></div></figure>`;
    }
    if (kind === 'output-status') return `<p class="rag-output-status">${plainText(value)}</p>`;
    if (kind === 'output-format' || kind === 'output-example') return `<div class="backend-example"><div class="backend-example-top"><span class="backend-code-language">${kind === 'output-example' ? 'Example output from the notes' : 'Output format · varies by run'}</span></div><pre class="backend-code" tabindex="0">${plainText(value)}</pre></div>`;
    if (kind === 'hash-ring') return '<hld-hash-ring></hld-hash-ring>';
    if (kind === 'hld-walkthrough') return walkthroughMarkup(topics[value - 1], 3);
    if (kind === 'hld-reference') return `<p><a class="text-link" href="${plainText(value[1])}" target="_blank" rel="noopener">${plainText(value[0])} ↗</a></p>`;
    if (kind === 'interview-follow-up' || kind === 'lld-follow-up') return `<details class="backend-answer"><summary>Follow-up: ${plainText(value[0])}</summary><p>${plainText(value[1])}</p></details>`;
    if (kind === 'lld-reading-help') return `<details class="backend-answer">
      <summary>New to LLD? How to read this example</summary>
      <div class="backend-answer-content">
        <p>Low-level design describes how objects cooperate to handle one request. First identify what the caller wants. Then follow which object checks the rules, which data changes, and what the caller receives.</p>
        <ul class="backend-points">
          <li>A <strong>class</strong> defines a type. An <strong>object</strong> is one instance with its own values. A <strong>method</strong> is an operation on that object. Inside Python methods, <code>self</code> refers to that instance.</li>
          <li><code>__init__</code> sets starting values. <code>@dataclass</code> can generate that initialization from named fields. <code>return</code> gives a result back to a caller; <code>print</code> displays it.</li>
          <li>A <strong>contract</strong> states the accepted inputs, result and possible errors. An <strong>invariant</strong> is a rule that must stay true after every request.</li>
          <li>An <strong>atomic</strong> change succeeds as a whole or leaves the previous state intact. An <strong>idempotent</strong> request can be repeated with the same identity and terms without applying its effect twice.</li>
        </ul>
        <p>Click a box in the diagram to see its responsibility. In the code, start with the three numbered comments near the bottom, then look up the methods they call. To run it yourself, copy the entire block into <code>example.py</code> and run <code>python3 example.py</code> with Python 3.10 or later. Each example uses the standard library.</p>
      </div></details>`;
    if (kind === 'lld-class-diagram') return `<request-walkthrough data-lld="${plainText(value)}" data-level="3"></request-walkthrough>`;
    if (kind === 'pattern-diagram') return `<request-walkthrough data-pattern data-lld="${plainText(value)}" data-level="3"></request-walkthrough>`;
    if (kind === 'output' || kind === 'demo-output' || kind === 'output-png') {
      const result = kind !== 'output-png'
        ? `<pre class="backend-code" tabindex="0">${plainText(value)}</pre>`
        : `<img src="data:image/png;base64,${plainText(value)}" alt="Graph output showing the tool-calling model, tools, start, and end" style="max-width:100%;height:auto">`;
      return `<div class="backend-example"><div class="backend-example-top"><span class="backend-code-language">${kind === 'demo-output' ? 'Demo output · sample data' : 'Output'}</span></div>${result}</div>`;
    }
    if (kind === 'diagram' && /^figure-\d+\.webp$/.test(value)) {
      if (Object.hasOwn(mcpDiagrams, value)) {
        return `<request-walkthrough data-figure="${value}" data-level="3"></request-walkthrough>`;
      }
      return '';
    }
    if (kind === 'table') return backendTable(value);
    if (kind === 'image-text' || kind === 'verified-image-text') return aiNoteTranscript(value, kind === 'verified-image-text');
    if (kind === 'list' || kind === 'numbered') {
      const tag = kind === 'numbered' ? 'ol' : 'ul';
      return `<${tag} class="backend-points">${value.map(text => {
        const numbered = kind === 'numbered' ? /^(\d+)\.\s+(.*)$/.exec(text) : null;
        return `<li${numbered ? ' value="' + Number(numbered[1]) + '"' : ''}>${backendInline(numbered?.[2] ?? text)}</li>`;
      }).join('')}</${tag}>`;
    }
    return '<p>' + backendInline(value) + '</p>';
  }).join('');
  const reference = card.reference ? `<p><a class="text-link" href="${plainText(card.reference)}" target="_blank" rel="noopener">MCP specification ↗</a></p>` : '';
  return body + reference;
}

function structuredStudyCard(topic, source, index) {
  if (source.id === 'lld-interview') return lldQuestionView(topic, source, index);
  const card = source.cards[index];
  const interview = source.mode === 'interview';
  const group = source.groups?.find(entry => index >= entry.start && index < entry.start + entry.count);
  const first = group?.start ?? 0;
  const count = group?.count ?? source.count;
  const unit = interview ? 'question' : 'topic';
  const key = source.id + '/' + index;
  const content = aiSourceContent.get(source.id);
  if (!content) {
    const destination = () => {
      const element = document.querySelector('[data-structured-card]');
      return element?.dataset.structuredCard === key ? element : null;
    };
    loadAiSource(source).then(cards => {
      const element = destination();
      if (element) {
        element.innerHTML = structuredStudyBody(cards[index], source);
        element.dataset.readLesson = "";
      }
    }).catch(() => {
      const element = destination();
      if (element) element.textContent = 'These notes could not be loaded. Reload this page to try again.';
    });
  }
  const step = (offset, label, arrow) => source.cards[index + offset] && index + offset >= first && index + offset < first + count
    ? `<a class="btn" href="${structuredStudyLink(topic, source.mode, index + offset)}" aria-label="${label}">${arrow}</a>`
    : `<button class="btn" type="button" aria-label="${label}" disabled>${arrow}</button>`;
  const cardBody = `<div class="backend-answer-content structured-card-body" data-structured-card="${key}" ${content ? "data-read-lesson" : ""}>
    ${content ? structuredStudyBody(content[index], source) : '<p role="status">Loading notes…</p>'}
  </div>`;
  return `<article class="revision-card ai-study-card tone-${interview ? 'blue' : topic.tone}">
    <header class="revision-header">
      <div class="revision-title"><div><h1>${plainText(group?.title ?? topic.nav + ' study notes')}</h1>
      <p>${plainText(interview ? topic.nav + ' interview prep' : source.title)}</p></div></div>
    </header>
    <section class="revision-panel-cards" aria-label="${plainText(topic.nav)} ${unit} card">
      <div class="chapter-card-heading">
        <span class="interview-count" role="status">${interview ? 'Question' : 'Topic'} ${index - first + 1} of ${count}</span>
        <label class="chapter-jump"><select data-ai-study-jump aria-label="Jump to ${unit}">
          ${source.cards.slice(first, first + count).map(({title}, i) =>
            `<option value="${structuredStudyLink(topic, source.mode, first + i)}"${first + i === index ? ' selected' : ''}>${plainText(title)}</option>`).join('')}
        </select></label>
      </div>
      <div class="chapter-fragment ai-note-fragment structured-study-fragment" role="region" aria-labelledby="structured-card-title" tabindex="0">
        <h2 id="structured-card-title">${plainText(card.title)}</h2>
        ${card.prompt ? '<p>' + plainText(card.prompt) + '</p>' : ''}
        ${interview ? '<details class="backend-answer"><summary>Reveal answer</summary>' + cardBody + '</details>' : cardBody}
      </div>
    </section>
    <footer class="revision-footer">
      <a class="btn" href="${topic.id === 'lld' && interview ? '#lld' : structuredStudyLink(topic, source.mode)}">${interview ? 'All interview topics' : 'All study topics'}</a>
      ${reviewStatus(structuredStudyLink(topic, source.mode, index))}
      <nav class="revision-adjacent" aria-label="Adjacent ${unit}s">${step(-1, 'Previous ' + unit, '←')}${step(1, 'Next ' + unit, '→')}</nav>
    </footer>
  </article>`;
}

function structuredStudyView(topic, area, position) {
  if (!area) return structuredStudyHome(topic);
  if (topic.id === 'ml' && area === 'topic') {
    const guide = aiSourceIndex.ml.find(source => source.mode === 'guide');
    const group = guide.groups[Number(position) - 1];
    if (!group) return structuredStudyHome(topic);
    return `${heading(plainText(group.title), group.count + ' lessons', '<a class="back" href="#ml">← ML and DL topics</a>')}
      ${progressMeter(studyTally(guide.cards.slice(group.start, group.start + group.count), (_, i) =>
        studyReviewed.has(structuredStudyLink(topic, 'guide', group.start + i))), group.title + ' progress')}
      ${studyLinks(guide.cards.slice(group.start, group.start + group.count).map((card, i) =>
        ({title: card.title, href: structuredStudyLink(topic, 'guide', group.start + i)})))}`;
  }
  const source = aiSourceIndex[topic.id].find(entry => entry.mode && (entry.mode === area || 'notes-' + entry.id === area));
  if (!source) return null;
  if (area.startsWith('notes-')) {
    const page = Number(position) || 1;
    const index = Math.max(0, source.cards.findLastIndex(card => card.page <= page));
    return structuredStudyCard(topic, source, index);
  }
  const index = Number(position) - 1;
  return Number.isInteger(index) && source.cards[index] ? structuredStudyCard(topic, source, index) : structuredStudyCollection(topic, source);
}

function structuredStudySearch(matches) {
  return [hldStudyTopic, ...aiStudyTopics].flatMap(topic => aiSourceIndex[topic.id].filter(source => source.mode).flatMap(source =>
    source.cards.flatMap((card, i) => matches(card.title) ? [{
      title: card.title,
      label: topic.nav + (source.mode === 'interview' ? ' interview' : ' study notes'),
      href: structuredStudyLink(topic, source.mode, i),
    }] : [])));
}

document.querySelector('#main').addEventListener('input', ({target}) => {
  if (!target.matches('[data-structured-study-search]')) return;
  const topic = target.dataset.studyTopic === hldStudyTopic.id ? hldStudyTopic : aiStudyTopics.find(item => item.id === target.dataset.studyTopic);
  const source = aiSourceIndex[topic.id].find(item => item.mode === target.dataset.structuredStudySearch);
  document.querySelector('#structured-study-results').innerHTML = structuredStudyEntries(topic, source, target.value);
});
