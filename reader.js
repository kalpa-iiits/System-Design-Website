'use strict';

const sourceHeadings = [
  [/^(?:[1-9][.)]\s*)?requirements\s*&\s*scope$/i, 'Requirements'],
  [/^(?:[1-9][.)]\s*)?back[- ]of[- ]the[- ]envelope\s+estimat(?:ion|ions|es)$/i, 'Estimates'],
  [/^(?:[1-9][.)]\s*)?api\s*&\s*data\s+contracts?$/i, 'API & data contract'],
  [/^(?:[1-9][.)]\s*)?high[- ]level\s+architecture\s*&\s*core\s+building\s+blocks$/i, 'Architecture'],
  [/^(?:[1-9][.)]\s*)?deep\s+dives?\s*&\s*bottleneck\s+solutions$/i, 'Deep dives'],
  [/^(?:[1-9][.)]\s*)?failure\s+handling\s*&\s*trade[- ]?offs?$/i, 'Failure handling'],
];

const chapterText = topics.map(t => sourcePages.slice(t.page - 1, t.end)
  .map(([body]) => body.toLowerCase().replace(/\s+/g, ' ')));

function sourceMatch(topic, terms) {
  if (!terms.length) return null;
  const pages = chapterText[topic.id - 1];
  const match = pages.findIndex(text => terms.every(term => text.includes(term)));
  return match < 0 ? null : topic.page + match;
}

function plainText(value) {
  return value.replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
  })[char]);
}

function readerLink(topic, page, line) {
  return `#reader/${topic.id}${page ? `/${page}` : ''}${line === undefined ? '' : `/${line}`}`;
}

function isAlignedSource(lines) {
  return lines.some(line => /\S {4,}\S/.test(line)
    || /^\s*(?:[{}[\]](?:,)?\s*$|"[^"]+"\s*:|(?:curl|CREATE TABLE)\s)/.test(line));
}

function sourceBlock(lines, aligned = isAlignedSource(lines)) {
  if (!lines.length) return '';
  if (aligned) {
    const indents = lines.filter(line => line.trim()).map(line => line.match(/^\s*/)[0].length);
    const indent = Math.min(...indents);
    return `<pre class="source-pre" tabindex="0">${plainText(lines.map(line => line.slice(indent)).join('\n'))}</pre>`;
  }
  const items = [];
  const listMarker = /^(?:\d+[.)]|[a-z][.)]|[•●▪*-])\s+/i;
  for (const line of lines) {
    const text = line.trim();
    const list = listMarker.test(text);
    if (list || !items.length) items.push({text, list});
    else items.at(-1).text += ` ${text}`;
  }
  return items.map(({text, list}) => `<p${list ? ' class="source-item"' : ''}>${plainText(text)}</p>`).join('');
}

function sourcePage(topic, page, outline) {
  const [text, figures] = sourcePages[page - 1];
  const lines = text.split('\n');
  const blocks = [];
  let pending = [];
  const flush = () => {
    if (pending.length) blocks.push(sourceBlock(pending));
    pending = [];
  };
  for (let line = 0; line <= lines.length; line++) {
    if (figures.some(figure => figure.line === line)) {
      flush();
      blocks.push(`<div class="source-diagram" id="source-diagram-${page}" tabindex="-1">
      ${walkthroughMarkup(topic,3)}
      </div>`);
    }
    if (line === lines.length) break;
    const title = lines[line].trim();
    const heading = sourceHeadings.find(([pattern]) => pattern.test(title));
    if (heading) {
      flush();
      outline.push([heading[1], page, line]);
      blocks.push(`<h3 id="source-line-${page}-${line}" tabindex="-1">${plainText(title)}</h3>`);
    } else if (!title) flush();
    else pending.push(lines[line]);
  }
  flush();
  return `<section class="source-page panel" aria-label="PDF page ${page}" id="source-page-${page}" tabindex="-1">
    <div class="source-page-label"><span>PDF PAGE ${page}</span><a href="System_design_final.pdf#page=${page}" target="_blank" rel="noopener">Original page ↗</a></div>
    ${blocks.join('')}
  </section>`;
}

function readerView(topic) {
  const outline = [];
  const pages = Array.from({length:topic.end - topic.page + 1}, (_,i) => topic.page+i);
  const content = pages.map(page => sourcePage(topic, page, outline)).join('');
  const diagramPage = pages.find(page => sourcePages[page - 1][1].length);
  const previous = topics[topic.id - 2];
  const next = topics[topic.id];
  return `<div class="page-heading reader-heading">
    <a class="back" href="#topics">← Topic home</a>
    <span class="eyebrow">PDF READER · CHAPTER ${topic.id} OF ${topics.length}</span>
    <h1>${plainText(topic.title)}</h1>
    <p>Full chapter · PDF pages ${topic.page}–${topic.end}</p>
    <div class="actions detail-actions">${diagramPage ? `<a class="btn primary" href="${readerLink(topic,diagramPage,'flow')}">Trace request flow →</a>` : ''}<a class="btn" href="#topic/${topic.id}">Open revision card →</a></div>
  </div>
  <div class="reader-layout">
    <aside class="reader-menu panel" aria-label="Reader navigation">
      <label for="reader-select">Jump to chapter</label>
      <select id="reader-select">${topics.map(t => `<option value="${t.id}"${t.id === topic.id ? ' selected' : ''}>${t.id}. ${plainText(t.title)}</option>`).join('')}</select>
      ${outline.length ? `<nav class="source-outline" aria-label="Chapter sections"><strong>In this chapter</strong>${outline.map(([title,page,line]) => `<a href="${readerLink(topic,page,line)}">${title}</a>`).join('')}</nav>` : ''}
      <nav class="source-pages" aria-label="Jump to PDF page"><strong>PDF pages</strong><div>${pages.map(page => `<a class="filter" href="${readerLink(topic,page)}" aria-label="Page ${page}">${page}</a>`).join('')}</div></nav>
    </aside>
    <article class="source-content" aria-label="Full PDF chapter">${content}
      <nav class="page-nav" aria-label="Adjacent PDF chapters">
        ${previous ? `<a class="btn" href="${readerLink(previous)}">← Previous chapter</a>` : '<span></span>'}
        ${next ? `<a class="btn primary" href="${readerLink(next)}">Next chapter →</a>` : ''}
      </nav>
    </article>
  </div>`;
}
