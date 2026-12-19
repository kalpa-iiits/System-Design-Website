'use strict';

const dsaRoot = document.querySelector('#main');
const dsaProgressKey = 'system-atlas.dsa.v1';
const dsaProgress = new Map();
let dsaDescriptionHidden = false;
let dsaSidebarCollapsed = false;
let dsaMoveFocus = false;
const dsaIndentWidth = 4;
try {
  const entries = JSON.parse(accountStorage.getItem(dsaProgressKey) ?? '[]');
  for (const [id, state] of entries) {
    if (state && typeof state === 'object') dsaProgress.set(id, state);
  }
} catch {
  // Drafts and progress remain available for this session.
}

function saveDsaProgress(id, update) {
  dsaProgress.set(id, {...dsaProgress.get(id), ...update});
  for (const [field,value] of Object.entries(update)) syncField("dsa:"+id+"/"+field,value);
  try {
    accountStorage.setItem(dsaProgressKey, JSON.stringify([...dsaProgress]));
    return true;
  } catch {
    return false;
  }
}

function setDsaSolved(id, solved, button) {
  const saved = saveDsaProgress(id, {solved});
  button.setAttribute('aria-pressed', String(solved));
  button.textContent = solved ? '✓ Solved' : 'Mark solved';
  return saved;
}

function dsaLink(topic, index) {
  return `#dsa/${topic.id}${index === undefined ? '' : '/' + (index + 1)}`;
}

function dsaSidebarToggle() {
  const label = dsaSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
  return `<button class="btn dsa-sidebar-toggle" id="dsa-sidebar-toggle" type="button"
    aria-controls="site-sidebar" aria-expanded="${!dsaSidebarCollapsed}" aria-label="${label}" title="${label}">
    <span aria-hidden="true">☰</span>
  </button>`;
}

document.querySelector('#crumb').addEventListener('click', ({target}) => {
  const control = target.closest('#dsa-sidebar-toggle');
  if (!control) return;
  dsaSidebarCollapsed = !dsaSidebarCollapsed;
  const label = dsaSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
  control.setAttribute('aria-expanded', String(!dsaSidebarCollapsed));
  control.setAttribute('aria-label', label);
  control.title = label;
});

function dsaCatalogRows(topicId = '', query = '', status = '') {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  const groups = dsaTopics.flatMap((topic, groupIndex) => {
    if (topicId && topic.id !== topicId) return [];
    const rows = topic.problems.flatMap((problem, index) => {
      const solved = dsaProgress.get(problem.id)?.solved === true;
      if ((status === 'solved' && !solved) || (status === 'unsolved' && solved)) return [];
      const searchable = `${topic.title} ${problem.title}`.toLowerCase();
      if (!terms.every(term => searchable.includes(term))) return [];
      return [`<li><a href="${dsaLink(topic, index)}"${solved ? ' class="dsa-problem-solved"' : ''}>
        <span class="dsa-problem-state" aria-hidden="true">${solved ? '✓' : ''}</span>
        <span class="dsa-problem-name">${plainText(problem.title)}</span>
        ${solved ? '<small>Solved</small>' : ''}
        <span class="dsa-problem-arrow" aria-hidden="true">→</span>
      </a></li>`];
    });
    if (!rows.length) return [];
    count += rows.length;
    return [studyGroup(groupIndex, topic.title, rows.length, 'problem',
      `<ul class="dsa-problem-list">${rows.join('')}</ul>`, topicId || terms.length || status,
      studyTally(topic.problems, p => dsaProgress.get(p.id)?.solved))];
  });
  return `<p class="dsa-count dsa-result-count" role="status">${count} ${count === 1 ? 'problem' : 'problems'}</p>
    ${groups.length ? groups.join('') : '<p class="dsa-empty">No problems match these filters.</p>'}`;
}

function dsaCatalog(topicId = '') {
  const problems = dsaTopics.flatMap(topic => topic.problems);
  const solved = problems.filter(problem => dsaProgress.get(problem.id)?.solved === true).length;
  return `<section class="dsa-catalog" aria-labelledby="dsa-heading">
    <header class="dsa-catalog-header">
      <div class="topic-list-heading">
      <div><h1 id="dsa-heading">DSA practice</h1><p>${problems.length} problems across ${dsaTopics.length} topics</p></div>
      <label class="field"><span aria-hidden="true">⌕</span><input id="dsa-search" type="search" placeholder="Search problems…" aria-label="Search DSA problems"></label>
      </div>
      <div class="dsa-progress">
        <div><span>Practice progress</span><strong>${solved} of ${problems.length} solved</strong></div>
        <progress max="${problems.length}" value="${solved}" aria-label="DSA problems solved"></progress>
      </div>
    </header>
    <div class="dsa-filters">

      <label><span>Topic</span><select id="dsa-topic">
        <option value="">All topics</option>
        ${dsaTopics.map(topic => `<option value="${topic.id}"${topic.id === topicId ? ' selected' : ''}>${plainText(topic.title)}</option>`).join('')}
      </select></label>
      <label><span>Status</span><select id="dsa-status">
        <option value="">All statuses</option><option value="unsolved">Unsolved</option><option value="solved">Solved</option>
      </select></label>
    </div>
    <div class="dsa-catalog-content" id="dsa-catalog-results">${dsaCatalogRows(topicId)}</div>
  </section>`;
}

function dsaParagraph(text) {
  if (/\n.*(?: {4,}|^\s{4,})\S/m.test(text)) return `<pre class="source-pre" tabindex="0">${plainText(text)}</pre>`;
  return chapterProse(text.split('\n'));
}

const dsaPythonKeywords = new Set('and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return try while with yield'.split(' '));
const dsaPythonBuiltins = new Set('abs all any bool chr dict enumerate filter float frozenset getattr hasattr input int isinstance iter len list map max min next ord pow print range reversed round set sorted str sum super tuple type zip'.split(' '));
const dsaBracketPairs = new Map([['(', ')'], ['[', ']'], ['{', '}']]);
const dsaClosingBrackets = new Set(dsaBracketPairs.values());
const dsaPythonTokens = /(?<comment>#[^\n]*)|(?<string>(?:\b(?:br|rb|fr|rf|[burf]))?(?:"""(?:\\[\s\S]|(?!""")[\s\S])*(?:"""|$)|'''(?:\\[\s\S]|(?!''')[\s\S])*(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(?<number>\b0(?:x[\da-f_]+|b[01_]+|o[0-7_]+)\b|(?:\b\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:e[+-]?[\d_]+)?j?)|(?<name>[A-Z_]\w*)|(?<operator>[+\-*/%@&|^~=<>:]+)/gi;

function dsaInsideLiteral(source, caret) {
  for (const {0: token, index, groups: {comment, string}} of source.matchAll(dsaPythonTokens)) {
    if (index >= caret) break;
    const end = index + token.length;
    if (end < caret) continue;
    if (comment) return true;
    if (!string) continue;
    if (end > caret) return true;
    const [opening, quote] = string.match(/^[a-z]*("""|'''|["'])/i);
    const body = string.slice(opening.length);
    if (!body.endsWith(quote)) return true;
    const escapes = body.slice(0, -quote.length).match(/\\+$/)?.[0].length ?? 0;
    return escapes % 2 !== 0;
  }
  return false;
}

function dsaHighlightPython(source) {
  let position = 0;
  let previous = '';
  let markup = '';
  for (const match of source.matchAll(dsaPythonTokens)) {
    const [token] = match;
    const {comment, string, number, name} = match.groups;
    const kind = comment ? 'comment' : string ? 'string' : number ? 'number'
      : !name ? 'operator' : previous === 'def' || previous === 'class' ? 'definition'
      : dsaPythonKeywords.has(name) ? 'keyword' : /^(?:True|False|None)$/.test(name) ? 'number'
      : dsaPythonBuiltins.has(name) ? 'builtin' : '';
    markup += plainText(source.slice(position, match.index));
    const escaped = plainText(token);
    markup += kind ? '<span class="dsa-token-' + kind + '">' + escaped + '</span>' : escaped;
    position = match.index + token.length;
    previous = name ?? '';
  }
  return markup + plainText(source.slice(position));
}

function dsaEditorHighlightLayer(editor) {
  return editor.parentElement.querySelector('.dsa-code-highlight code');
}

function dsaEditorHighlight(editor, redraw = false) {
  const layer = dsaEditorHighlightLayer(editor);
  if (redraw) layer.innerHTML = dsaHighlightPython(editor.value) + '\n';
  layer.style.transform = 'translate(' + -editor.scrollLeft + 'px,' + -editor.scrollTop + 'px)';
}

function dsaNextIndent(source, cursor) {
  const prefix = source.slice(0, cursor);
  const lineStart = prefix.lastIndexOf('\n') + 1;
  const line = prefix.slice(lineStart);
  const indent = line.match(/^[ \t]*/)[0];
  const startsBlock = /^(?:async\s+)?(?:class|def|if|elif|else|for|while|try|except|finally|with|match|case)\b|^[)\]}]/;
  if (!startsBlock.test(line.slice(indent.length))) return indent;

  const tokens = [...prefix.matchAll(dsaPythonTokens)];
  const lastCodeToken = tokens.findLast(token => !token.groups.comment);
  return lastCodeToken?.index >= lineStart && lastCodeToken.groups.operator === ':'
    && /^\s*(?:#.*)?$/.test(source.slice(lastCodeToken.index + 1, cursor))
    ? indent + ' '.repeat(dsaIndentWidth) : indent;
}

function dsaReplaceSelection(editor, text) {
  // Native text insertion keeps indentation edits in the browser's undo history.
  if (!document.execCommand('insertText', false, text)) {
    editor.setRangeText(text, editor.selectionStart, editor.selectionEnd, 'end');
    editor.dispatchEvent(new Event('input', {bubbles: true}));
  }
}

function dsaTabIndent(editor, unindent) {
  const {value, selectionStart: start, selectionEnd: end} = editor;
  const lineStart = value.slice(0, start).lastIndexOf('\n') + 1;
  const selection = start !== end;
  if (!selection && !unindent) {
    let column = 0;
    for (const char of value.slice(lineStart, start)) {
      column += char === '\t' ? dsaIndentWidth - column % dsaIndentWidth : 1;
    }
    dsaReplaceSelection(editor, ' '.repeat(dsaIndentWidth - column % dsaIndentWidth));
    return;
  }

  const newline = value.indexOf('\n', selection ? end - 1 : start);
  const lineEnd = newline === -1 ? value.length : newline;
  const lines = value.slice(lineStart, lineEnd);
  const replacement = lines.split('\n').map(line => unindent
    ? line.replace(/^(?:\t| {1,4})/, '') : ' '.repeat(dsaIndentWidth) + line).join('\n');
  if (lines === replacement) return;

  editor.setSelectionRange(lineStart, lineEnd);
  dsaReplaceSelection(editor, replacement);
  if (selection) editor.setSelectionRange(lineStart, lineStart + replacement.length);
  else {
    const cursor = Math.max(lineStart, start + replacement.length - lines.length);
    editor.setSelectionRange(cursor, cursor);
  }
}

function dsaCodeEditor(id, source, attributes) {
  return `<div class="dsa-code-editor">
    <pre class="dsa-code-highlight" aria-hidden="true"><code>${dsaHighlightPython(source)}\n</code></pre>
    <textarea id="${id}" ${attributes} aria-autocomplete="list" aria-controls="${id}-suggestions"
      spellcheck="false" autocapitalize="off" wrap="off">\n${plainText(source)}</textarea>
    <ul class="dsa-suggestions" id="${id}-suggestions" role="listbox" aria-label="Python suggestions" hidden></ul>
    <div class="dsa-signature" role="status" hidden></div>
  </div>`;
}

function dsaTestCases(problemId) {
  const examples = (dsaExamples[problemId] ?? []).map((code, index) => ({label: `Example ${index + 1}`, code}));
  const edges = (dsaEdgeTests[problemId] ?? []).map(([label, code]) => ({label: `Edge case · ${label}`, code}));
  return [...examples, ...edges];
}

function dsaProblemView(topic, index) {
  const problem = topic.problems[index];
  const progress = dsaProgress.get(problem.id) ?? {};
  const starter = dsaStarterOverrides[problem.id] ?? problem.starter;
  const cases = dsaTestCases(problem.id);
  const testMarkup = cases.map(({label, code}) => `<details class="dsa-details">
    <summary>${plainText(label)}</summary><pre class="source-pre" tabindex="0"><code>${dsaHighlightPython(code)}</code></pre>
  </details>`).join('');
  const paragraphs = dsaPrompts[problem.id] ? [dsaPrompts[problem.id]] : problem.description;
  return `<section class="dsa-practice" data-dsa-problem="${problem.id}">
    <header class="dsa-practice-header">
      <div><a class="text-link" href="${dsaLink(topic)}">← ${plainText(topic.title)}</a><h1>${plainText(problem.title)}</h1></div>
      <div class="dsa-practice-actions">
        <button class="btn" type="button" data-dsa="toggle-description" aria-controls="dsa-problem-panel"
          aria-expanded="${!dsaDescriptionHidden}">${dsaDescriptionHidden ? 'Show problem' : 'Hide problem'}</button>
        <nav class="actions" aria-label="Adjacent DSA problems">
        ${index ? `<a class="btn" href="${dsaLink(topic, index - 1)}" aria-label="Previous problem" title="Previous problem">←</a>` : '<button class="btn" type="button" disabled aria-label="Previous problem">←</button>'}
        <span class="dsa-count">${index + 1} of ${topic.problems.length}</span>
        ${index + 1 < topic.problems.length ? `<a class="btn" href="${dsaLink(topic, index + 1)}" aria-label="Next problem" title="Next problem">→</a>` : '<button class="btn" type="button" disabled aria-label="Next problem">→</button>'}
        </nav>
      </div>
    </header>
    <div class="dsa-workspace">
      <article class="panel dsa-scroll dsa-description" id="dsa-problem-panel" aria-labelledby="dsa-description"${dsaDescriptionHidden ? ' hidden' : ''}>
        <div class="dsa-panel-heading"><h2 id="dsa-description">Problem</h2></div>
        ${paragraphs.map(dsaParagraph).join('')}
        ${testMarkup ? `<h3>Test cases</h3>${testMarkup}` : ''}
        ${problem.reference.length ? `<details class="dsa-details">
          <summary>Reveal notebook reference</summary>
          ${problem.reference.map(([kind, text]) => kind === 'code'
            ? `<pre class="source-pre" tabindex="0"><code>${dsaHighlightPython(text)}</code></pre>` : dsaParagraph(text)).join('')}
        </details>` : ''}
      </article>
      <section class="panel dsa-scroll dsa-editor-panel" aria-labelledby="dsa-editor-heading">
        <div class="dsa-panel-heading">
          <h2 id="dsa-editor-heading">Python editor</h2>
          <div class="actions">
            <button type="button" class="btn" data-dsa-suggest aria-controls="dsa-editor-suggestions">Suggestions</button>
            <button type="button" class="btn" data-dsa="reset">Reset starter</button>
          </div>
        </div>
        ${dsaCodeEditor('dsa-editor', progress.code ?? starter, 'aria-labelledby="dsa-editor-heading" aria-describedby="dsa-indent-help"')}
        <p id="dsa-indent-help" class="dsa-status"><kbd>Ctrl</kbd>+<kbd>Space</kbd> shows suggestions. <kbd>→</kbd> accepts the selected suggestion. <kbd>Tab</kbd> indents and <kbd>Shift</kbd>+<kbd>Tab</kbd> unindents. Press <kbd>Esc</kbd> then <kbd>Tab</kbd> to move focus.</p>
        <details class="dsa-details">
          <summary>Custom tests</summary>
          <label class="dsa-test-label" for="dsa-tests">Python statements or assertions to run after your solution</label>
          ${dsaCodeEditor('dsa-tests', progress.tests ?? '', 'aria-describedby="dsa-indent-help" placeholder="Add assertions or print the results of your own calls."')}
        </details>
        <div class="dsa-panel-heading">
          <div class="actions"><button class="btn primary" type="button" data-dsa="run">${cases.length ? 'Run tests' : 'Run code'}</button><button class="btn" type="button" data-dsa="stop" hidden>Stop</button></div>
          <button class="btn" type="button" data-dsa="solved" aria-pressed="${progress.solved === true}">${progress.solved ? '✓ Solved' : 'Mark solved'}</button>
        </div>
        <p id="dsa-status-message" class="dsa-status" role="status">Python runs in your browser and downloads the runtime on the first run.</p>
        <pre id="dsa-output" class="source-pre" tabindex="0" hidden></pre>
      </section>
    </div>
  </section>`;
}

function dsaView(topicId, number) {
  const topic = dsaTopics.find(item => item.id === topicId);
  if (!topic || !number) return dsaCatalog(topic?.id);
  const index = Number(number) - 1;
  return Number.isInteger(index) && topic.problems[index] ? dsaProblemView(topic, index) : dsaCatalog(topic.id);
}

function dsaActiveProblem() {
  const workspace = dsaRoot.querySelector('[data-dsa-problem]');
  if (!workspace) return undefined;
  return dsaTopics.flatMap(topic => topic.problems).find(problem => problem.id === workspace.dataset.dsaProblem);
}

function updateDsaCatalog() {
  const results = dsaRoot.querySelector('#dsa-catalog-results');
  if (results) results.innerHTML = dsaCatalogRows(
    dsaRoot.querySelector('#dsa-topic').value,
    dsaRoot.querySelector('#dsa-search').value,
    dsaRoot.querySelector('#dsa-status').value,
  );
}

dsaRoot.addEventListener('input', ({target}) => {
  if (target.id === 'dsa-search') updateDsaCatalog();
  if (target.id === 'dsa-editor' || target.id === 'dsa-tests') {
    dsaEditorHighlight(target, true);
    const problem = dsaActiveProblem();
    const field = target.id === 'dsa-editor' ? 'code' : 'tests';
    if (!saveDsaProgress(problem.id, {[field]: target.value})) {
      dsaRoot.querySelector('#dsa-status-message').textContent = 'Draft saved for this session only.';
    }
  }
});
dsaRoot.addEventListener('beforeinput', event => {
  const editor = event.target;
  if ((editor.id !== 'dsa-editor' && editor.id !== 'dsa-tests') || event.isComposing
    || !event.cancelable) return;

  const {value, selectionStart: start, selectionEnd: end} = editor;
  if (event.inputType === 'insertLineBreak' || event.inputType === 'insertParagraph') {
    event.preventDefault();
    dsaReplaceSelection(editor, '\n' + dsaNextIndent(value, start));
    return;
  }
  if (event.inputType !== 'insertText') return;

  const typed = event.data;
  const closing = dsaBracketPairs.get(typed);
  const skipClosing = start === end && dsaClosingBrackets.has(typed) && value[start] === typed;
  if ((!closing && !skipClosing) || dsaInsideLiteral(value, start)) return;

  event.preventDefault();
  if (skipClosing) {
    editor.setSelectionRange(start + 1, start + 1);
  } else {
    dsaReplaceSelection(editor, typed + value.slice(start, end) + closing);
    editor.setSelectionRange(start + 1, end + 1);
  }
});
dsaRoot.addEventListener('keydown', event => {
  const editor = event.target;
  if (editor.id !== 'dsa-editor' && editor.id !== 'dsa-tests') return;
  const moveFocus = dsaMoveFocus;
  dsaMoveFocus = event.key === 'Escape';
  if (event.key !== 'Tab' || moveFocus || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  event.preventDefault();
  dsaTabIndent(editor, event.shiftKey);
});
dsaRoot.addEventListener('focusout', () => { dsaMoveFocus = false; });
dsaRoot.addEventListener('scroll', ({target}) => {
  if (target.id === 'dsa-editor' || target.id === 'dsa-tests') dsaEditorHighlight(target);
}, true);
dsaRoot.addEventListener('change', ({target}) => {
  if (target.id === 'dsa-topic' || target.id === 'dsa-status') updateDsaCatalog();
});
dsaRoot.addEventListener('click', ({target}) => {
  const control = target.closest('[data-dsa]');
  if (!control) return;
  const problem = dsaActiveProblem();
  const editor = dsaRoot.querySelector('#dsa-editor');
  const status = dsaRoot.querySelector('#dsa-status-message');
  const output = dsaRoot.querySelector('#dsa-output');
  switch (control.dataset.dsa) {
    case 'toggle-description':
      dsaDescriptionHidden = !dsaDescriptionHidden;
      dsaRoot.querySelector('#dsa-problem-panel').hidden = dsaDescriptionHidden;
      control.setAttribute('aria-expanded', String(!dsaDescriptionHidden));
      control.textContent = dsaDescriptionHidden ? 'Show problem' : 'Hide problem';
      break;
    case 'solved': {
      const solved = !dsaProgress.get(problem.id)?.solved;
      const saved = setDsaSolved(problem.id, solved, control);
      if (!saved) status.textContent = 'Progress saved for this session only.';
      break;
    }
    case 'reset':
      editor.value = dsaStarterOverrides[problem.id] ?? problem.starter;
      dsaEditorHighlight(editor, true);
      saveDsaProgress(problem.id, {code: editor.value});
      editor.focus();
      break;
    case 'stop':
      stopDsaRun('Run stopped.');
      break;
    case 'run': {
      const stop = dsaRoot.querySelector('[data-dsa="stop"]');
      const solvedButton = dsaRoot.querySelector('[data-dsa="solved"]');
      const custom = dsaRoot.querySelector('#dsa-tests').value.trim();
      const cases = dsaTestCases(problem.id);
      const hasBuiltInTests = cases.length > 0;
      if (custom) cases.push({label: 'Custom tests', code: custom});
      control.disabled = true;
      stop.hidden = false;
      output.hidden = true;
      runDsaPython(editor.value, cases, message => { status.textContent = message; }, result => {
        control.disabled = false;
        stop.hidden = true;
        if (typeof result === 'string') {
          status.textContent = result;
          return;
        }
        const passed = result.results.filter(item => item.passed).length;
        let summary = !cases.length && passed ? 'Code ran. Add a custom assertion to check the result.'
          : `${passed} of ${result.results.length} ${cases.length ? 'test groups passed' : 'runs completed'}.`;
        if (hasBuiltInTests && passed === cases.length && result.results.length === cases.length
          && !dsaProgress.get(problem.id)?.solved) {
          const saved = setDsaSolved(problem.id, true, solvedButton);
          summary += saved ? ' Marked as solved.' : ' Marked as solved for this session only.';
        }
        status.textContent = summary;
        output.hidden = false;
        output.textContent = result.results.map(({label, passed: ok, message}) =>
          `${label}: ${ok ? 'OK' : 'Failed'}${message ? '\n' + message : ''}`).join('\n\n')
          + (result.output ? '\n\nOutput\n' + result.output : '');
      });
      break;
    }
  }
});

window.addEventListener('hashchange', () => {
  if (dsaPending) stopDsaRun();
});
