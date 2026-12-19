'use strict';

function structuredStudyLink(topic, mode, card) {
  return '#' + topic.id + '/' + mode + (card === undefined ? '' : '/' + (card + 1));
}

function structuredStudyHome(topic) {
  const sources = aiSourceIndex[topic.id];
  const guide = sources.find(source => source.mode === 'guide');
  const interview = sources.find(source => source.mode === 'interview');
  if (topic.id === 'ml') return structuredStudyCollection(topic, guide, true);
  if (!interview) return structuredStudyCollection(topic, guide, true);
  return `${heading(plainText(topic.title), plainText(topic.summary))}
    <div class="topic-grid revision-grid structured-study-library">
      <article class="topic-card tone-${topic.tone}">
        <h2><a class="card-link" href="${structuredStudyLink(topic, 'guide')}">Study topics</a></h2>
        <div class="card-foot">${guide.count} topic cards<span class="arrow" aria-hidden="true">↗</span></div>
      </article>
      <article class="topic-card tone-blue">
        <h2><a class="card-link" href="${structuredStudyLink(topic, 'interview')}">Interview questions</a></h2>
        <div class="card-foot">${interview.count} questions across ${interview.groups.length} topics<span class="arrow" aria-hidden="true">↗</span></div>
      </article>
    </div>`;
}

function structuredStudyEntries(topic, source, query = '') {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = value => terms.every(term => value.toLowerCase().includes(term));
  if (source.mode === 'guide') {
    const rows = cards => `<ul class="ai-study-index panel" aria-label="${plainText(topic.nav)} study topics">
      ${cards.map(card => `<li><a href="${structuredStudyLink(topic, source.mode, card.index)}"><span>${plainText(card.title)}</span><span aria-hidden="true">→</span></a></li>`).join('')}
    </ul>`;
    const cards = source.cards.map((card, index) => ({...card, index}));
    if (source.groups) {
      const sections = source.groups.map((group, index) => {
        const visible = cards.slice(group.start, group.start + group.count).filter(card => matches(group.title + ' ' + card.title));
        if (!visible.length) return '';
        if (topic.id === 'ml' || topic.id === 'agentic-ai') {
          const number = String(index + 1).padStart(2, '0');
          const title = group.title.replace(/^\d+\.\s+/, '');
          const count = visible.length;
          return `<details class="ml-topic-group panel"${terms.length ? ' open' : ''}>
            <summary><span class="ml-topic-number">${number}</span>
              <span class="ml-topic-title">${plainText(title)}</span>
              <small>${count} ${count === 1 ? 'lesson' : 'lessons'}</small><span class="ml-chevron" aria-hidden="true"></span>
            </summary>${rows(visible)}</details>`;
        }
        return `<section><h2 class="ai-study-heading">${plainText(group.title)}</h2>${rows(visible)}</section>`;
      }).join('');
      return sections || '<p class="list-status" role="status">No study topics match your search.</p>';
    }
    const visible = cards.filter(card => matches(card.title));
    return visible.length ? rows(visible) : '<p class="list-status" role="status">No study topics match your search.</p>';
  }
  const groups = source.groups.map(group => ({
    ...group,
    matchingQuestions: source.cards.slice(group.start, group.start + group.count)
      .map((card, offset) => ({...card, index: group.start + offset}))
      .filter(card => matches(group.title + ' ' + group.scope + ' ' + card.title)),
  })).filter(group => group.matchingQuestions.length);
  if (!groups.length) return '<p class="list-status" role="status">No interview questions match your search.</p>';
  if (terms.length) {
    return `<ul class="ai-study-index panel" aria-label="Matching ${plainText(topic.nav)} interview questions">
      ${groups.flatMap(group => group.matchingQuestions.map(card =>
        `<li><a href="${structuredStudyLink(topic, source.mode, card.index)}"><span>${plainText(card.title)}</span><small>${plainText(group.title)}</small></a></li>`)).join('')}
    </ul>`;
  }
  const scopes = [...new Set(groups.map(group => group.scope))];
  return scopes.map(scope => `<section class="structured-interview-group">
    <h2 class="ai-study-heading">${plainText(scope || 'Interview topics')}</h2>
    <div class="topic-grid revision-grid backend-grid">
      ${groups.filter(group => group.scope === scope).map(group => `<article class="topic-card tone-blue">
        <h2><a class="card-link" href="${structuredStudyLink(topic, source.mode, group.start)}">${plainText(group.title)}</a></h2>
        <div class="card-foot"><span>${group.count} questions</span><span class="arrow" aria-hidden="true">↗</span></div>
      </article>`).join('')}
    </div>
  </section>`).join('');
}

function structuredStudyCollection(topic, source, home = false) {
  const interview = source.mode === 'interview';
  const title = plainText(topic.nav) + (interview ? ' interview questions' : ' study topics');
  const description = interview
    ? `${source.count} ${source.practice ? 'practice ' : ''}questions with answers.` : `${source.count} topic cards.`;
  const ml = topic.id === 'ml';
  const tabs = ml ? `<nav class="topic-view-tabs" aria-label="Machine Learning views">
    <a href="#ml" ${interview ? '' : 'aria-current="page"'}>Study topics</a>
    <a href="#ml/interview" ${interview ? 'aria-current="page"' : ''}>Interview questions</a></nav>` : '';
  return `${heading(ml ? topic.title : title, ml && !interview ? '20 study topics' : description, ml || home ? '' : `<a class="back" href="#${topic.id}">← ${plainText(topic.nav)}</a>`)}
    ${tabs}
    <label class="field backend-search">
      <span aria-hidden="true">⌕</span>
      <input type="search" data-structured-study-search="${source.mode}" data-study-topic="${topic.id}" aria-label="Search ${title}" placeholder="Search ${interview ? 'interview questions' : 'study topics'}…" aria-controls="structured-study-results">
    </label>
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
    if (kind === 'heading') return '<h3 class="backend-section-label">' + backendInline(value) + '</h3>';
    if (kind === 'code-label') return '<p class="structured-code-label">' + plainText(value) + '</p>';
    if (kind === 'markdown') return aiNoteMarkdown(value);
    if (kind === 'code') return aiNoteCode(value);
    if ((kind === 'output-chart' || kind === 'demo-chart') && /^[a-f0-9]{24}\.(?:svg|webp)$/.test(value)) {
      const directory = source.id === 'agentic-ai-guide' ? 'agentic-outputs' : 'rag-outputs';
      return `<figure class="backend-example rag-chart"><figcaption class="backend-example-top"><span>${kind === 'demo-chart' ? 'Demo graph' : 'Output'}</span><a class="text-link" href="${directory}/${value}" target="_blank" rel="noopener">Enlarge ↗</a></figcaption><div class="rag-chart-stage"><img src="${directory}/${value}" alt="Diagram produced by the preceding code example" loading="lazy"></div></figure>`;
    }
    if (kind === 'output-status') return `<p class="rag-output-status">${plainText(value)}</p>`;
    if (kind === 'output-format' || kind === 'output-example') return `<div class="backend-example"><div class="backend-example-top"><span class="backend-code-language">${kind === 'output-example' ? 'Example output from the notes' : 'Output format · varies by run'}</span></div><pre class="backend-code" tabindex="0">${plainText(value)}</pre></div>`;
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
      if (element) element.innerHTML = structuredStudyBody(cards[index], source);
    }).catch(() => {
      const element = destination();
      if (element) element.textContent = 'These notes could not be loaded. Reload this page to try again.';
    });
  }
  const step = (offset, label, arrow) => source.cards[index + offset] && index + offset >= first && index + offset < first + count
    ? `<a class="btn" href="${structuredStudyLink(topic, source.mode, index + offset)}" aria-label="${label}">${arrow}</a>`
    : `<button class="btn" type="button" aria-label="${label}" disabled>${arrow}</button>`;
  const cardBody = `<div class="backend-answer-content structured-card-body" data-structured-card="${key}">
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
        ${interview ? '<details class="backend-answer"><summary>Reveal answer</summary>' + cardBody + '</details>' : cardBody}
      </div>
    </section>
    <footer class="revision-footer">
      <a class="btn" href="${structuredStudyLink(topic, source.mode)}">${interview ? 'All interview topics' : 'All study topics'}</a>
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
    return `${heading(plainText(group.title), group.count + ' lessons', '<a class="back" href="#ml">← ML topics</a>')}
      <ul class="ai-study-index panel" aria-label="Lessons">${guide.cards.slice(group.start, group.start + group.count).map((card, i) =>
        `<li><a href="${structuredStudyLink(topic, 'guide', group.start + i)}"><span>${plainText(card.title)}</span><span aria-hidden="true">→</span></a></li>`).join('')}</ul>`;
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
  return aiStudyTopics.flatMap(topic => aiSourceIndex[topic.id].filter(source => source.mode).flatMap(source =>
    source.cards.flatMap((card, i) => matches(card.title) ? [{
      title: card.title,
      label: topic.nav + (source.mode === 'interview' ? ' interview' : ' study notes'),
      href: structuredStudyLink(topic, source.mode, i),
    }] : [])));
}

document.querySelector('#main').addEventListener('input', ({target}) => {
  if (!target.matches('[data-structured-study-search]')) return;
  const topic = aiStudyTopics.find(item => item.id === target.dataset.studyTopic);
  const source = aiSourceIndex[topic.id].find(item => item.mode === target.dataset.structuredStudySearch);
  document.querySelector('#structured-study-results').innerHTML = structuredStudyEntries(topic, source, target.value);
});
