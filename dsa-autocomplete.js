'use strict';

const dsaLoopSnippets = {
  for: ['for item in iterable:', 'item'],
  while: ['while condition:', 'condition'],
  if: ['if condition:', 'condition'],
  elif: ['elif condition:', 'condition'],
  else: ['else:', ''],
};
const dsaCommonClasses = ['Counter', 'defaultdict', 'deque', 'ListNode', 'TreeNode', 'Node'];
const dsaPythonMethods = new Map(Object.entries({
  list: {
    append: 'value', pop: 'index=-1', sort: '*, key=None, reverse=False', extend: 'iterable',
    insert: 'index, value', remove: 'value', reverse: '', clear: '', copy: '', count: 'value',
    index: 'value, start=0, stop=…',
  },
  dict: {
    get: 'key, default=None', items: '', keys: '', values: '', pop: 'key, default=…',
    update: 'other=…, **kwargs', setdefault: 'key, default=None', clear: '', copy: '',
    fromkeys: 'iterable, value=None', popitem: '',
  },
  set: {
    add: 'element', discard: 'element', remove: 'element', pop: '', union: '*others',
    intersection: '*others', difference: '*others', update: '*others', clear: '', copy: '',
    difference_update: '*others', intersection_update: '*others', isdisjoint: 'other',
    issubset: 'other', issuperset: 'other', symmetric_difference: 'other',
    symmetric_difference_update: 'other',
  },
  str: {
    split: 'sep=None, maxsplit=-1', join: 'iterable', strip: 'chars=None',
    replace: 'old, new, count=-1', startswith: 'prefix, start=0, end=…',
    endswith: 'suffix, start=0, end=…', lower: '', upper: '', find: 'sub, start=0, end=…',
    count: 'sub, start=0, end=…', capitalize: '', casefold: '', center: "width, fillchar=' '",
    encode: "encoding='utf-8', errors='strict'", expandtabs: 'tabsize=8',
    format: '*args, **kwargs', format_map: 'mapping', index: 'sub, start=0, end=…',
    isalnum: '', isalpha: '', isascii: '', isdecimal: '', isdigit: '', isidentifier: '',
    islower: '', isnumeric: '', isprintable: '', isspace: '', istitle: '', isupper: '',
    ljust: "width, fillchar=' '", lstrip: 'chars=None', partition: 'sep', removeprefix: 'prefix',
    removesuffix: 'suffix', rfind: 'sub, start=0, end=…', rindex: 'sub, start=0, end=…',
    rjust: "width, fillchar=' '", rpartition: 'sep', rsplit: 'sep=None, maxsplit=-1',
    rstrip: 'chars=None', splitlines: 'keepends=False', swapcase: '', title: '',
    translate: 'table', zfill: 'width',
  },
  tuple: {count: 'value', index: 'value, start=0, stop=…'},
  deque: {
    append: 'value', appendleft: 'value', pop: '', popleft: '', extend: 'iterable', extendleft: 'iterable',
    rotate: 'n=1', clear: '', copy: '', count: 'value', index: 'value, start=0, stop=…',
    insert: 'index, value', remove: 'value', reverse: '',
  },
}));

let dsaCompletion;
let dsaApplyingCompletion = false;
let dsaSignature;
let dsaDismissedSignature;

function dsaMaskedCode(source, preserveStrings = false) {
  return source.replace(dsaPythonTokens, (token, ...args) => {
    const {string, comment} = args.at(-1);
    if (string && preserveStrings) return '""' + token.slice(2).replace(/[^\n]/g, ' ');
    return string || comment ? token.replace(/[^\n]/g, ' ') : token;
  });
}

function dsaCompletionContext(source, cursor, manual) {
  const before = source.slice(0, cursor);
  const member = before.match(/\b([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)\.([A-Za-z_]\w*)?$/);
  const receiver = member?.[1] ?? '';
  const prefix = (member ? member[2] : before.match(/\b[A-Za-z_]\w*$/)?.[0]) ?? '';
  if (!prefix && !receiver && !manual) return null;
  const start = cursor - prefix.length;
  const end = cursor + (prefix || member ? source.slice(cursor).match(/^\w*/)[0].length : 0);
  if (dsaInsideLiteral(source, cursor)) return null;
  const precedingCode = dsaMaskedCode(before.slice(0, member?.index ?? start), true);
  const lineBeforePrefix = before.slice(before.lastIndexOf('\n') + 1, start);
  return {prefix, receiver, start, end, precedingCode, lineBeforePrefix};
}

function dsaLocalCompletions(source) {
  const names = new Map();
  const add = (name, kind) => {
    if (name && (!names.has(name) || kind !== 'variable')) names.set(name, kind);
  };

  for (const [, name] of source.matchAll(/^[ \t]*class[ \t]+([A-Za-z_]\w*)[ \t]*[(:]/gm)) add(name, 'class');
  for (const [, name, parameters] of source.matchAll(/^[ \t]*(?:async[ \t]+)?def[ \t]+([A-Za-z_]\w*)[ \t]*\(([^)]*)\)/gm)) {
    add(name, 'function');
    for (const parameter of parameters.split(',')) {
      add(parameter.trim().match(/^\**([A-Za-z_]\w*)/)?.[1], 'variable');
    }
  }
  for (const [, targets] of source.matchAll(/^\s*([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)(?:\s*:[^=\n]+)?\s*=(?!=)/gm)) {
    for (const target of targets.split(',')) add(target.trim(), 'variable');
  }
  for (const [, targets] of source.matchAll(/\bfor\s+([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s+in\b/g)) {
    for (const target of targets.split(',')) add(target.trim(), 'variable');
  }
  for (const [, name] of source.matchAll(/^\s*(?:from\s+\S+\s+)?import\s+([A-Za-z_]\w*)/gm)) add(name, 'import');
  return names;
}

function dsaMethodType(name) {
  const type = name?.split('.').at(-1).toLowerCase();
  if (type === 'defaultdict' || type === 'counter') return 'dict';
  return type;
}

function dsaValueType(value, types) {
  const methodCall = value.match(/^(""|[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)[ \t]*\.([A-Za-z_]\w*)[ \t]*\(/);
  if (methodCall) {
    const [, receiver, method] = methodCall;
    const type = receiver === '""' ? 'str' : types.get(receiver);
    if (type === 'str' && ['split', 'rsplit', 'splitlines'].includes(method)) return 'list';
    if (type === 'str' && ['strip', 'lstrip', 'rstrip', 'lower', 'upper', 'replace', 'join'].includes(method)) return 'str';
    if (method === 'copy' && Object.hasOwn(dsaPythonMethods.get(type) ?? {}, method)) return type;
    if (type === 'str') return undefined;
  }
  if (value.startsWith('[')) return 'list';
  if (value.startsWith('""')) return 'str';
  if (value.startsWith('{')) {
    const body = value.slice(1).trimStart();
    if (/^(?:\}|\*\*)/.test(body)) return 'dict';
    let depth = 0;
    for (const char of body) {
      if (depth === 0 && char === ':') return 'dict';
      if (depth === 0 && (char === ',' || char === '}')) break;
      if ('([{'.includes(char)) depth++;
      if (')]}'.includes(char)) depth--;
    }
    return 'set';
  }
  if (/^-?(?:\d|\.\d)|^(?:True|False|None)\b/.test(value)) return 'scalar';
  const constructor = value.match(/^([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)\s*\(/)?.[1];
  if (constructor) {
    if (constructor === 'sorted') return 'list';
    if (constructor === 'input') return 'str';
    if (['bool', 'int', 'float', 'complex', 'len'].includes(constructor)) return 'scalar';
    const type = dsaMethodType(constructor);
    return dsaPythonMethods.has(type) ? type : undefined;
  }
  const alias = value.match(/^([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)$/)?.[1];
  return types.get(alias);
}

function dsaReceiverType(source, receiver) {
  const types = new Map();
  const bindings = /^[ \t]*(?<name>(?:self\.)?[A-Za-z_]\w*)(?:[ \t]*:[ \t]*(?<annotation>[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)[^=\n]*)?(?:[ \t]*=(?!=)[ \t]*(?<value>.*)|[ \t]*$)/gm;
  const definitions = /^[ \t]*(?:async[ \t]+)?def[ \t]+[A-Za-z_]\w*[ \t]*\((?<parameters>[^)]*)\)/gm;
  const declarations = [...source.matchAll(bindings), ...source.matchAll(definitions)]
    .sort((a, b) => a.index - b.index);
  for (const {groups: {name, annotation, value, parameters}} of declarations) {
    if (parameters !== undefined) {
      for (const [, parameter, hint] of parameters.matchAll(/(?:^|,)\s*\**([A-Za-z_]\w*)\s*(?::\s*([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*))?/g)) {
        types.set(parameter, dsaMethodType(hint));
      }
    } else if (annotation || value?.trim()) {
      types.set(name, dsaMethodType(annotation) ?? dsaValueType(value, types));
    }
  }
  return types.get(receiver);
}

function dsaMethodGroups(source, receiver) {
  const type = dsaReceiverType(source, receiver);
  if (type) return dsaPythonMethods.has(type) ? [[type, dsaPythonMethods.get(type)]] : [];
  return dsaLocalCompletions(source).get(receiver) === 'variable' ? dsaPythonMethods : [];
}

function dsaSuggestionsFor(context) {
  const {prefix, receiver, precedingCode, lineBeforePrefix} = context;
  const options = new Map();
  const add = (name, kind, text = name, selection) => {
    if (name.toLowerCase().startsWith(prefix.toLowerCase()) && text !== prefix && !options.has(name)) {
      options.set(name, {name, kind, text, selection});
    }
  };
  if (receiver) {
    if (receiver === 'self') {
      for (const [, name] of precedingCode.matchAll(/\bself\.([A-Za-z_]\w*)\b/g)) add(name, 'attribute');
    } else {
      for (const [owner, methods] of dsaMethodGroups(precedingCode, receiver)) {
        for (const name of Object.keys(methods)) add(name, owner + ' method', name + '()', [name.length + 1, name.length + 1]);
      }
    }
    return [...options.values()].sort((a, b) => (b.name === prefix) - (a.name === prefix));
  }

  const indent = lineBeforePrefix.match(/^[ \t]*/)[0];
  const afterDef = /^[ \t]*def[ \t]+$/.test(lineBeforePrefix);
  if ((afterDef || (prefix.startsWith('_') && !lineBeforePrefix.trim()))
    && ('__init__'.startsWith(prefix) || 'init'.startsWith(prefix))) {
    const text = (afterDef ? '' : 'def ') + '__init__(self):';
    return [{name: '__init__', kind: 'constructor', text}];
  }
  if (afterDef) return [];
  for (const [name, kind] of dsaLocalCompletions(precedingCode)) {
    const callable = kind === 'class' || kind === 'function';
    add(name, kind, callable ? name + '()' : name, callable ? [name.length + 1, name.length + 1] : undefined);
  }
  if (!lineBeforePrefix.trim()) {
    for (const [name, [text, placeholder]] of Object.entries(dsaLoopSnippets)) {
      const start = placeholder ? text.indexOf(placeholder) : -1;
      add(name, 'snippet', text + '\n' + indent + ' '.repeat(dsaIndentWidth),
        start < 0 ? undefined : [start, start + placeholder.length]);
    }
  }
  for (const name of dsaCommonClasses) add(name, 'class', name + '()', [name.length + 1, name.length + 1]);
  for (const name of dsaPythonBuiltins) add(name, 'built-in', name + '()', [name.length + 1, name.length + 1]);
  for (const name of dsaPythonKeywords) add(name, 'keyword');
  for (const name of ['True', 'False', 'None']) add(name, 'constant');
  return [...options.values()].sort((a, b) => (b.name === prefix) - (a.name === prefix)).slice(0, 8);
}

function closeDsaCompletion() {
  if (!dsaCompletion) return;
  const {editor, popup} = dsaCompletion;
  popup.hidden = true;
  editor.removeAttribute('aria-activedescendant');
  dsaCompletion = undefined;
}

function positionDsaPopup(editor, popup, preferAbove = false, companion) {
  const wrapper = editor.parentElement;
  const layer = dsaEditorHighlightLayer(editor);
  const walker = document.createTreeWalker(layer, NodeFilter.SHOW_TEXT);
  let offset = editor.selectionStart;
  let node = walker.nextNode();
  while (node && offset >= node.length && walker.nextNode()) {
    offset -= node.length;
    node = walker.currentNode;
  }
  const box = wrapper.getBoundingClientRect();
  let caret = box;
  if (node) {
    const range = document.createRange();
    range.setStart(node, Math.min(offset, node.length));
    caret = range.getBoundingClientRect();
  }
  const panel = editor.closest('.dsa-scroll').getBoundingClientRect();
  const popupWidth = popup.offsetWidth;
  const popupHeight = popup.offsetHeight;
  const left = Math.max(0, Math.min(caret.left - box.left, box.width - popupWidth));
  const companionBox = companion?.getBoundingClientRect();
  const above = Math.min(caret.top, companionBox?.top ?? Infinity) - popupHeight - 4;
  const below = Math.max(caret.bottom, companionBox?.bottom ?? -Infinity) + 4;
  const minTop = Math.max(0, panel.top);
  const maxTop = Math.min(window.innerHeight, panel.bottom) - popupHeight;
  const top = (preferAbove && above >= minTop) || below > maxTop
    ? Math.max(minTop, above) : below;
  popup.style.left = left + 'px';
  popup.style.top = top - box.top + 'px';
}

function selectDsaCompletion(index) {
  const {editor, popup, options} = dsaCompletion;
  dsaCompletion.index = (index + options.length) % options.length;
  for (const [i, item] of Array.from(popup.children).entries()) {
    item.setAttribute('aria-selected', String(i === dsaCompletion.index));
  }
  const active = popup.children[dsaCompletion.index];
  editor.setAttribute('aria-activedescendant', active.id);
  if (active.offsetTop < popup.scrollTop) popup.scrollTop = active.offsetTop;
  if (active.offsetTop + active.offsetHeight > popup.scrollTop + popup.clientHeight) {
    popup.scrollTop = active.offsetTop + active.offsetHeight - popup.clientHeight;
  }
}

function showDsaCompletions(editor, manual = false) {
  if (editor.selectionStart !== editor.selectionEnd) return closeDsaCompletion();
  const context = dsaCompletionContext(editor.value, editor.selectionStart, manual);
  const options = context ? dsaSuggestionsFor(context) : [];
  if (!options.length) return closeDsaCompletion();
  const popup = document.getElementById(editor.getAttribute('aria-controls'));
  dsaCompletion = {editor, popup, options, context, index: 0};
  popup.innerHTML = options.map((item, index) =>
    `<li role="option" id="${popup.id}-${index}" data-dsa-option="${index}"><code>${plainText(item.name)}</code><small>${plainText(item.kind)}</small></li>`).join('');
  popup.hidden = false;
  positionDsaPopup(editor, popup);
  selectDsaCompletion(0);
}

function acceptDsaCompletion(index) {
  const {editor, options, context} = dsaCompletion;
  let {text, selection} = options[index];
  if (text.endsWith('()') && editor.value[context.end] === '(') {
    text = text.slice(0, -2);
  }
  closeDsaCompletion();
  editor.setSelectionRange(context.start, context.end);
  dsaApplyingCompletion = true;
  try {
    dsaReplaceSelection(editor, text);
  } finally {
    dsaApplyingCompletion = false;
  }
  if (selection) editor.setSelectionRange(context.start + selection[0], context.start + selection[1]);
  showDsaSignature(editor);
}

function isDsaCompletionEditor(target) {
  return target.id === 'dsa-editor' || target.id === 'dsa-tests';
}

function dsaCallAt(source, cursor) {
  const code = dsaMaskedCode(source.slice(0, cursor));
  const groups = [];
  const opening = {'}': '{', ']': '[', ')': '('};
  for (const {0: token, index} of code.matchAll(/[()[\]{},]/g)) {
    const group = groups.at(-1);
    if ('([{'.includes(token)) {
      groups.push({token, start: index, argumentStart: index + 1, argument: 0});
    } else if (group && token === ',') {
      group.argument++;
      group.argumentStart = index + 1;
    } else if (group && opening[token] === group.token) {
      groups.pop();
    }
  }

  for (const group of groups.reverse()) {
    if (group.token !== '(') continue;
    const callee = code.slice(0, group.start).match(/\b([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)\.([A-Za-z_]\w*)[ \t]*$/);
    if (!callee) continue;
    const [, receiver, method] = callee;
    const precedingCode = dsaMaskedCode(source.slice(0, callee.index), true);
    const signatures = new Map();
    for (const [owner, methods] of dsaMethodGroups(precedingCode, receiver)) {
      if (Object.hasOwn(methods, method) && !signatures.has(methods[method])) {
        signatures.set(methods[method], owner);
      }
    }
    if (signatures.size) {
      const keyword = code.slice(group.argumentStart).match(/^\s*([A-Za-z_]\w*)\s*=(?!=)/)?.[1];
      return {method, signatures, argument: group.argument, keyword};
    }
  }
  return null;
}

function dsaSignatureMarkup({method, signatures, argument, keyword}) {
  return [...signatures].map(([signature, owner]) => {
    const params = signature ? signature.split(', ') : [];
    const parameterIndices = params.flatMap((param, index) => param === '*' ? [] : [index]);
    const variadic = params.findIndex(param => keyword
      ? param.startsWith('**') : /^\*[A-Za-z_]/.test(param));
    const named = keyword ? params.findIndex(param => param.split('=')[0] === keyword) : -1;
    const active = keyword ? (named === -1 ? variadic : named)
      : (variadic !== -1 && argument >= variadic ? variadic : parameterIndices[argument]);
    const args = params.map((param, index) => index === active
      ? '<strong>' + plainText(param) + '</strong>' : plainText(param)).join(', ');
    return '<div><code>' + plainText(method) + '(' + args + ')</code>'
      + (signatures.size > 1 ? '<small>' + plainText(owner) + '</small>' : '') + '</div>';
  }).join('');
}

function closeDsaSignature() {
  if (!dsaSignature) return;
  dsaSignature.popup.hidden = true;
  dsaSignature = undefined;
}

function showDsaSignature(editor) {
  const cursor = editor.selectionStart;
  if (editor.selectionEnd !== cursor) return closeDsaSignature();
  if (dsaDismissedSignature?.editor === editor && dsaDismissedSignature.cursor === cursor) return;
  dsaDismissedSignature = undefined;
  const call = dsaCallAt(editor.value, cursor);
  if (!call) return closeDsaSignature();
  const popup = editor.parentElement.querySelector('.dsa-signature');
  const markup = dsaSignatureMarkup(call);
  if (popup.innerHTML !== markup) popup.innerHTML = markup;
  popup.hidden = false;
  dsaSignature = {editor, popup};
  positionDsaPopup(editor, popup, true, dsaCompletion?.popup);
}

dsaRoot.addEventListener('input', ({target, isComposing, inputType}) => {
  if (!isDsaCompletionEditor(target) || dsaApplyingCompletion || isComposing) return;
  dsaDismissedSignature = undefined;
  if (!inputType || inputType.startsWith('delete') || (inputType.startsWith('insert')
    && inputType !== 'insertLineBreak' && inputType !== 'insertParagraph')) showDsaCompletions(target);
  else closeDsaCompletion();
  showDsaSignature(target);
});
dsaRoot.addEventListener('compositionend', ({target}) => {
  if (isDsaCompletionEditor(target)) showDsaCompletions(target);
});
dsaRoot.addEventListener('selectionchange', ({target}) => {
  if (!isDsaCompletionEditor(target) || target !== document.activeElement) return;
  if (dsaCompletion?.editor === target) {
    const {start, prefix} = dsaCompletion.context;
    const caret = start + prefix.length;
    if (target.selectionStart !== caret || target.selectionEnd !== caret) closeDsaCompletion();
  }
  showDsaSignature(target);
});
dsaRoot.addEventListener('keydown', event => {
  if (!isDsaCompletionEditor(event.target) || event.isComposing) return;
  const {key, ctrlKey, altKey, metaKey, shiftKey} = event;
  if (ctrlKey && !altKey && !metaKey && (key === ' ' || event.code === 'Space')) {
    event.preventDefault();
    event.stopPropagation();
    showDsaCompletions(event.target, true);
    showDsaSignature(event.target);
    return;
  }
  if (key === 'Escape') {
    closeDsaCompletion();
    closeDsaSignature();
    dsaDismissedSignature = {editor: event.target, cursor: event.target.selectionStart};
    return;
  }
  if (dsaCompletion?.editor !== event.target || ctrlKey || altKey || metaKey) return;
  if (key === 'ArrowDown' || key === 'ArrowUp' || (!shiftKey && key === 'ArrowRight')) {
    event.preventDefault();
    event.stopPropagation();
    if (key === 'ArrowDown' || key === 'ArrowUp') selectDsaCompletion(dsaCompletion.index + (key === 'ArrowDown' ? 1 : -1));
    else acceptDsaCompletion(dsaCompletion.index);
  } else if (['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown', 'Tab', 'Enter'].includes(key)) closeDsaCompletion();
}, true);
dsaRoot.addEventListener('pointerdown', event => {
  if (event.target.closest('[data-dsa-option]')) event.preventDefault();
  else if (!event.target.closest('.dsa-suggestions')) closeDsaCompletion();
});
dsaRoot.addEventListener('click', ({target}) => {
  if (target.closest('[data-dsa-suggest]')) {
    const editor = dsaRoot.querySelector('#dsa-editor');
    editor.focus();
    showDsaCompletions(editor, true);
    showDsaSignature(editor);
    return;
  }
  const option = target.closest('[data-dsa-option]');
  if (option && dsaCompletion) acceptDsaCompletion(Number(option.dataset.dsaOption));
});
dsaRoot.addEventListener('focusout', () => {
  closeDsaCompletion();
  closeDsaSignature();
  dsaDismissedSignature = undefined;
});
dsaRoot.addEventListener('scroll', ({target}) => {
  if (target === dsaCompletion?.editor) positionDsaPopup(target, dsaCompletion.popup);
  if (target === dsaSignature?.editor) positionDsaPopup(target, dsaSignature.popup, true, dsaCompletion?.popup);
}, true);
for (const event of ['resize', 'hashchange']) {
  window.addEventListener(event, () => {
    closeDsaCompletion();
    closeDsaSignature();
  });
}
