'use strict';

function studyGroup(index, title, count, unit, content, open = false, tally) {
  if (!count) return '';
  return `<details class="ml-topic-group panel"${open ? ' open' : ''}>
    <summary><span class="ml-topic-number">${String(index + 1).padStart(2, '0')}</span>
      <span class="ml-topic-title">${plainText(title.replace(/^\d+\.\s+/, ''))}</span>
      <small>${count} ${plainText(unit)}${count === 1 ? '' : 's'}${tally ? progressMeter(tally, title + ' progress') : ''}</small><span class="ml-chevron" aria-hidden="true"></span>
    </summary>${content}</details>`;
}

function studyLinks(items) {
  return `<ul class="ai-study-index panel">${items.map(({title, href}) =>
    `<li><a href="${plainText(href)}"><span>${plainText(title)}</span><span aria-label="${studyReviewed.has(href) ? 'Reviewed' : 'Open'}">${studyReviewed.has(href) ? '✓' : '→'}</span></a></li>`).join('')}</ul>`;
}
