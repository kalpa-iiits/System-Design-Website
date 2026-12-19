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
      const version = source.id === 'mcp-1' ? '6' : source.id.startsWith('rag-') ? '8' : source.id === 'agentic-ai-guide' ? '4' : source.mode ? '3' : '2';
      script.src = 'ai-notes/' + source.id + '.js?v=' + version;
      document.head.append(script);
    }).finally(() => aiSourceLoads.delete(source.id));
    aiSourceLoads.set(source.id, load);
  }
  return aiSourceLoads.get(source.id);
}

function aiNoteCode(text, hint = '', example = text) {
  const formats = {py: 'Python', python: 'Python', python3: 'Python', js: 'JavaScript',
    javascript: 'JavaScript', ts: 'TypeScript', sql: 'SQL', json: 'JSON',
    bash: 'Shell', sh: 'Shell', shell: 'Shell', console: 'Shell', yaml: 'YAML',
    yml: 'YAML', html: 'HTML', css: 'CSS', http: 'HTTP'};
  const language = formats[hint.toLowerCase()] ?? backendCodeLanguage(example.trimStart());
  return `<div class="backend-example ai-note-code">
    <div class="backend-example-top"><span class="backend-code-language">${plainText(language)}</span></div>
    <pre class="backend-code" aria-label="${plainText(language)} code" tabindex="0"><code>${backendHighlight(text, language)}</code></pre>
  </div>`;
}

function aiNoteMarkdown(text) {
  const template = document.createElement('template');
  template.innerHTML = text;
  for (const code of template.content.querySelectorAll('pre > code')) {
    const hint = Array.from(code.classList).find(name => name.startsWith('language-'))?.slice(9);
    code.parentElement.outerHTML = aiNoteCode(code.textContent, hint);
  }
  return '<div class="ai-note-markdown">' + template.innerHTML + '</div>';
}

function aiNotePlainText(text, kind = 'text') {
  return `<pre class="source-pre ai-note-${kind}" tabindex="0"><code>${plainText(text)}</code></pre>`;
}

function aiNotePage(text) {
  const parts = [];
  let start = 0;
  for (const match of text.matchAll(/(?:^[ \t]*\d{1,3} {2,}\S[^\n]*(?:\n|$)){2,}/gm)) {
    const code = match[0];
    if (!/(?:[{}=]|\b(?:import|def|pip|npm|print\(|uv add|export|return)\b)/i.test(code)) continue;
    if (match.index > start) parts.push(aiNotePlainText(text.slice(start, match.index)));
    parts.push(aiNoteCode(code, '', code.replace(/^[ \t]*\d{1,3} {2,}/gm, '')));
    start = match.index + code.length;
  }
  if (start < text.length) parts.push(aiNotePlainText(text.slice(start)));
  return parts.join('');
}

function aiNoteTranscript(text, verified) {
  if (!verified) {
    const compact = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean).join('\n');
    return `<details class="ai-note-transcript">
      <summary>Image and diagram text <small>(automatically extracted)</small></summary>
      <p class="ai-note-ocr">${plainText(compact)}</p>
    </details>`;
  }
  const rows = text.split('\n').map(line => {
    const [label, ...details] = line.split('\t');
    return `<li><span>${plainText(label)}</span>${details.map(detail => `<span>${plainText(detail)}</span>`).join('')}</li>`;
  }).join('');
  return `<section class="ai-note-transcript">
    <h3>Diagram labels</h3><ul class="ai-note-labels">${rows}</ul>
  </section>`;
}

function aiSourceBlocks(blocks) {
  if (!blocks.length) return '<p>No extractable text on this page.</p>';
  return blocks.map(([kind, text]) => {
    if (kind === 'markdown') return aiNoteMarkdown(text);
    if (kind === 'code') return aiNoteCode(text);
    if (kind === 'image-text' || kind === 'verified-image-text') return aiNoteTranscript(text, kind === 'verified-image-text');
    if (kind === 'text') return aiNotePage(text);
    return aiNotePlainText(text, 'output');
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
      <a class="btn" href="${aiStudyLink(topic)}">All study notes</a>
      <nav class="revision-adjacent" aria-label="Adjacent ${source.unit.toLowerCase()}s">
        ${step(-1, 'Previous ' + source.unit.toLowerCase(), '←')}${step(1, 'Next ' + source.unit.toLowerCase(), '→')}
      </nav>
    </footer>
  </article>`;
}
