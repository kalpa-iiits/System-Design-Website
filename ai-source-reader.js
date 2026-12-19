'use strict';

const aiSourceContent = new Map();
const aiSourceLoads = new Map();

function aiSourceLink(topic, source, part = 1) {
  return aiStudyLink(topic) + '/notes-' + source.id + '/' + part;
}

function loadAiSource(source) {
  if (aiSourceContent.has(source.id)) return Promise.resolve(aiSourceContent.get(source.id));
  if (!aiSourceLoads.has(source.id)) {
    const load = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const finish = content => {
        script.remove();
        if (content) resolve(content);
        else reject(new Error('Study notes could not be loaded.'));
      };
      script.onload = () => finish(aiSourceContent.get(source.id));
      script.onerror = () => finish();
      script.src = 'ai-notes/' + source.id + '.js?v=1';
      document.head.append(script);
    }).finally(() => aiSourceLoads.delete(source.id));
    aiSourceLoads.set(source.id, load);
  }
  return aiSourceLoads.get(source.id);
}

function aiSourceBlocks(blocks) {
  if (!blocks.length) return '<p>No extractable text on this page.</p>';
  return blocks.map(([kind, text]) => {
    if (kind === 'markdown') return '<div class="ai-note-markdown">' + text + '</div>';
    const types = {code: 'ai-note-code', output: 'ai-note-output', text: 'ai-note-text'};
    return `<pre class="source-pre ${types[kind]}" tabindex="0"><code>${plainText(text)}</code></pre>`;
  }).join('');
}

function aiSourceReader(topic, source, requestedPart) {
  const page = Number(requestedPart);
  const part = Number.isInteger(page) && page > 0 && page <= source.count ? page : 1;
  const key = source.id + '/' + part;
  const step = (delta, label, arrow) => {
    const next = part + delta;
    return next > 0 && next <= source.count
      ? `<a class="btn" href="${aiSourceLink(topic, source, next)}" aria-label="${label}">${arrow}</a>`
      : `<button class="btn" type="button" disabled aria-label="${label}">${arrow}</button>`;
  };
  const content = aiSourceContent.get(source.id);
  if (!content) {
    loadAiSource(source).then(sections => {
      const destination = document.querySelector('[data-ai-source-content]');
      if (destination?.dataset.aiSourceContent === key) destination.innerHTML = aiSourceBlocks(sections[part - 1]);
    }).catch(() => {
      const destination = document.querySelector('[data-ai-source-content]');
      if (destination?.dataset.aiSourceContent === key) {
        destination.innerHTML = '<p role="status">The notes could not be loaded. Reload this page to try again.</p>';
      }
    });
  }

  return `<article class="revision-card ai-study-card tone-${topic.tone}">
    <header class="revision-header"><div class="revision-title"><div>
      <h1 id="ai-source-title">${plainText(source.title)}</h1>
      <p>${plainText(topic.title)} · ${source.unit} ${part} of ${source.count}</p>
    </div></div></header>
    <section class="revision-panel-cards" aria-label="Full study notes">
      <div class="chapter-card-heading">
        <label class="chapter-jump">
          <select data-ai-study-jump aria-label="Jump to ${source.unit.toLowerCase()}">
            ${Array.from({length:source.count}, (_, i) => `<option value="${aiSourceLink(topic, source, i + 1)}"${i + 1 === part ? ' selected' : ''}>${source.unit} ${i + 1}</option>`).join('')}
          </select>
        </label>
        ${source.excerpt ? '<span class="interview-count">Defensive excerpts</span>' : ''}
      </div>
      <div class="chapter-fragment ai-note-fragment" role="region" aria-labelledby="ai-source-title" tabindex="0" data-ai-source-content="${key}">
        ${content ? aiSourceBlocks(content[part - 1]) : '<p role="status">Loading notes…</p>'}
      </div>
    </section>
    <footer class="revision-footer">
      <a class="btn" href="${aiStudyLink(topic)}">All notes and cards</a>
      <nav class="revision-adjacent" aria-label="Adjacent ${source.unit.toLowerCase()}s">
        ${step(-1, 'Previous ' + source.unit.toLowerCase(), '←')}${step(1, 'Next ' + source.unit.toLowerCase(), '→')}
      </nav>
    </footer>
  </article>`;
}
