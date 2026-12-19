'use strict';

const chapterSubheading = /^(?:functional requirements|non[- ]functional requirements|out of scope|[1-9]\.\d+\s+.+|traffic(?: \(qps\))?|storage|bandwidth|core components|schema(?: \([^)]+\))?|(?:GET|POST|PUT|PATCH|DELETE|WS|SSE|HEAD)\s+\/.+)$/i;

function chapterFrontMatterLength(lines) {
  const byline = lines.slice(1,3).findIndex(line =>
    /^(?:\d{4}-\d{2}-\d{2}|[A-Z][a-z]{2} \d{1,2}, \d{4})\s*·\s*@\S+$/.test(line.trim()));
  if (byline >= 0) return byline + 2;
  return lines[0].endsWith('— System') && lines[1]?.trim() === 'Design' ? 2 : 1;
}

function chapterBlocks(topic) {
  const blocks = [];
  let section = sourceHeadings[0][1];
  let started = false;
  for (let page = topic.page; page <= topic.end; page++) {
    const [body, figures] = sourcePages[page - 1];
    const lines = body.split('\n');
    const firstContentLine = page === topic.page ? chapterFrontMatterLength(lines) : 0;
    if (firstContentLine) {
      blocks.push({page,section,kind:'front-matter',lines:lines.slice(0,firstContentLine)});
    }
    const headings = sourceSubtopics[page] ?? {};
    const tables = new Map((sourceTables[page] ?? []).map(table => [table[0],table]));
    let pending = [];
    let lead = '';
    const flush = () => {
      if (!pending.length) return;
      blocks.push({page,section,kind:'text',lines:pending,lead});
      pending = [];
      lead = '';
    };

    for (let line = firstContentLine; line <= lines.length; line++) {
      if (figures.some(figure => figure.line === line)) {
        flush();
        blocks.push({page,section,kind:'diagram',lines:[]});
      }
      const raw = (lines[line] ?? '').replace(/^\\geq\s+c\s+\.$/, '≥ c.');
      const text = raw.trim();
      if (!text) {
        flush();
        continue;
      }
      const equation = Object.hasOwn(hldEquations, text) && hldEquations[text];
      if (equation) {
        flush();
        blocks.push({page, section, kind:'equation', markup:equation[1]});
        line += equation[0] - 1;
        continue;
      }
      const table = tables.get(line);
      if (table) {
        flush();
        const [start,end,header,rows] = table;
        const rawLines = lines.slice(start,end + 1).filter(value => value.trim());
        blocks.push({page,section,kind:'table',lines:rawLines,header,rows,startsPage:start === 0});
        line = end;
        continue;
      }
      const major = sourceHeadings.find(([pattern]) => pattern.test(text));
      const subtopic = started && (headings[line]
        || (/^\s{0,3}\S/.test(raw) && !isAlignedSource([raw]) && chapterSubheading.test(text)));
      if (major || subtopic) {
        flush();
        if (major) {
          section = major[1];
          started = true;
        }
        const label = headings[line];
        const tail = label && text.startsWith(label) ? text.slice(label.length).trim() : '';
        if (!major && tail.replace(/^[:—–]\s*/,'').trim()) {
          lead = text.slice(0,label.length + (text[label.length] === ':' ? 1 : 0));
          pending.push(raw);
        } else blocks.push({page,section,kind:major ? 'section-title' : 'heading',lines:[raw]});
        continue;
      }
      pending.push(raw);
    }
  }
  return blocks;
}

function makeChapterCards(topic) {
  const blocks = chapterBlocks(topic);
  return sourceHeadings.map(([,title]) => ({
    title, blocks:blocks.filter(block => block.section === title),
  }));
}

function chapterHeading(text) {
  const endpoint = text.match(/^((?:GET|POST|PUT|PATCH|DELETE|WS|SSE|HEAD)\s+\/\S+)(.*)$/);
  return `<h3>${endpoint ? `<code class="chapter-endpoint">${plainText(endpoint[1])}</code>${plainText(endpoint[2])}` : plainText(text)}</h3>`;
}

function chapterListText(text) {
  const split = text.match(/^([^:—.!?]{2,50})(\s*(?::|—)\s+)(.+)$/s);
  if (!split) return plainText(text);
  return `<strong>${plainText(split[1])}</strong>${plainText(split[2] + split[3])}`;
}

function chapterProse(lines) {
  const blocks = [];
  const pattern = /^(?:([0-9]+|[A-Za-z])[.)]|([•●▪*+-]))\s+(.+)$/;
  for (const raw of lines) {
    const text = raw.trim();
    if (!text) continue;
    const item = text.match(pattern);
    let last = blocks.at(-1);
    if (item) {
      const [,mark,,content] = item;
      const type = !mark ? 'bullet' : /^\d/.test(mark) ? '1' : mark === mark.toUpperCase() ? 'A' : 'a';
      const number = type === '1' ? Number(mark) : mark?.toLowerCase().charCodeAt(0) - 96;
      if (last?.type !== type) {
        last = {type,items:[]};
        blocks.push(last);
      }
      last.items.push({number,text:content});
    } else if (last?.items) last.items.at(-1).text += ` ${text}`;
    else if (last) last.text += ` ${text}`;
    else blocks.push({text});
  }
  return blocks.map(block => {
    if (!block.items) return `<p>${plainText(block.text)}</p>`;
    const bullet = block.type === 'bullet';
    const tag = bullet ? 'ul' : 'ol';
    const attributes = bullet ? '' : ` type="${block.type}" start="${block.items[0].number}"`;
    const items = block.items.map((item,index) => {
      const value = !bullet && index && item.number !== block.items[index-1].number + 1 ? ` value="${item.number}"` : '';
      return `<li${value}>${chapterListText(item.text)}</li>`;
    }).join('');
    return `<${tag} class="chapter-list"${attributes}>${items}</${tag}>`;
  }).join('');
}

const chapterCodeLine = /^(?:(?:\{|\[)(?:\s*["{}\]]|\s*$)|[}\]][,;]?\s*$|"[^"]+"\s*:|(?:Request|Response|Payload|Body)\s*:\s*[\[{]|(?:curl|CREATE TABLE|SELECT|INSERT INTO|UPDATE|DELETE FROM|FROM|WHERE|ORDER BY)\s)/;
const chapterCodeLabel = /^(?:Request|Response|Payload|Body|Example(?: request| response)?)\b[^{}\[\]]{0,45}:?$/i;

function chapterCodeBlock(lines) {
  const indent = Math.min(...lines.filter(line => line.trim()).map(line => line.match(/^\s*/)[0].length));
  const code = lines.map(line => line.slice(indent)).join('\n');
  const tokens = /"(?:[^"\\]|\\.)*"|\b(?:true|false|null|SELECT|FROM|WHERE|ORDER BY|CREATE|INSERT|UPDATE|DELETE|VALUES)\b|-?\d+(?:\.\d+)?/g;
  let end = 0;
  const formatted = [...code.matchAll(tokens)].map(match => {
    const [token] = match;
    const before = plainText(code.slice(end,match.index));
    end = match.index + token.length;
    const kind = token.startsWith('"') ? (/^\s*:/.test(code.slice(end)) ? 'key' : 'string')
      : /^-?\d/.test(token) ? 'number' : 'keyword';
    return `${before}<span class="code-${kind}">${plainText(token)}</span>`;
  }).join('') + plainText(code.slice(end));
  return `<pre class="source-pre chapter-code" tabindex="0"><code>${formatted}</code></pre>`;
}

function chapterTextBlock(lines) {
  const first = lines.findIndex(line => chapterCodeLine.test(line.trim()));
  if (first === -1) {
    return isAlignedSource(lines) && !lines.some(line => /^(?:\d+[.)]|[•●▪*])\s+/.test(line.trim()))
      ? chapterCodeBlock(lines) : chapterProse(lines);
  }
  const start = first > 0 && chapterCodeLabel.test(lines[first-1].trim()) ? first-1 : first;
  const end = lines.findLastIndex(line => chapterCodeLine.test(line.trim())) + 1;
  return chapterProse(lines.slice(0,start)) + chapterCodeBlock(lines.slice(start,end)) + chapterProse(lines.slice(end));
}

function chapterTable(rows, headings) {
  const thead = headings ? `<thead><tr>${headings.map(cell => `<th scope="col">${plainText(cell)}</th>`).join('')}</tr></thead>` : '';
  const body = rows.map(row => `<tr>${row.map((cell,index) =>
    index === 0 && cell ? `<th scope="row">${plainText(cell)}</th>` : `<td>${plainText(cell)}</td>`).join('')}</tr>`).join('');
  return `<div class="chapter-table-wrap" tabindex="0" role="region" aria-label="${headings ? plainText(headings.join(', ')) : 'Chapter table'}"><table class="chapter-table">${thead}<tbody>${body}</tbody></table></div>`;
}

function chapterCardPanel(topic, card) {
  const pages = new Map();
  let previousTable;
  for (const [index,block] of card.blocks.entries()) {
    const {page,kind,lines,lead} = block;
    if (kind === 'front-matter') continue;
    if (!pages.has(page)) pages.set(page,[]);
    const pageBlocks = pages.get(page);
    if (kind === 'table') {
      const continuation = !block.header && block.startsPage && previousTable?.page === page - 1
        && previousTable.headings?.length === block.rows[0].length;
      const headings = block.header ? block.rows[0] : continuation ? previousTable.headings : null;
      const rows = block.header ? block.rows.slice(1) : block.rows;
      const next = card.blocks[index+1];
      const defersHeader = headings && !rows.length && next?.kind === 'table' && next.page === page + 1
        && next.startsPage && !next.header && next.rows[0].length === headings.length;
      if (!defersHeader) pageBlocks.push(chapterTable(rows,headings));
      previousTable = {page,headings};
      continue;
    }
    previousTable = null;
    if (kind === 'section-title') continue; // The card header already names this section.
    if (kind === 'equation') pageBlocks.push(`<div class="chapter-equation">${block.markup}</div>`);
    else if (kind === 'diagram') pageBlocks.push(`<div class="chapter-inline-diagram">${walkthroughMarkup(topic, 3)}</div>`);
    else if (kind === 'heading') {
      if (lines[0].trim() !== card.title) pageBlocks.push(chapterHeading(lines[0].trim()));
    } else if (lead) {
      pageBlocks.push(chapterHeading(lead),chapterTextBlock([lines[0].trim().slice(lead.length),...lines.slice(1)]));
    } else pageBlocks.push(chapterTextBlock(lines));
  }
  return [...pages].map(([page,blocks]) => `<div class="chapter-source-page" data-chapter-page="${page}">${blocks.join('')}</div>`).join('');
}

function chapterJumpOptions(cards) {
  return cards.map((card,index) => `<option value="${index}">${plainText(card.title)}</option>`).join('');
}
