'use strict';

// Summaries and drill-downs use the same leaves, so a section total always equals
// the sum of the activities underneath it.
function progressBranch(title, children, extra = {}) {
  return {title, children, ...combinedProgress(children), ...extra};
}

function overviewLesson(title, href, verb = 'Reviewed', completed = studyReviewed.has(href)) {
  const inProgress = readingPositions.has('position:' + href);
  return {title, href, done:Number(completed), total:1, verb, inProgress};
}

function overviewStudySource(topic, source) {
  const isDesign = source.id === 'lld-interview';
  const title = isDesign ? 'Design questions' : source.mode === 'guide' ? 'Study topics' : 'Interview questions';
  const groups = source.groups || [{title:source.title, start:0, count:source.count}];
  return progressBranch(title, groups.map(group => {
    const items = source.cards.slice(group.start, group.start + group.count).map((card, offset) => {
      const index = group.start + offset;
      const href = structuredStudyLink(topic, source.mode, index);
      if (!isDesign) return overviewLesson(card.title, href);
      const completed = studyReviewed.has(href);
      const steps = aiSourceContent.get(source.id)[index].sections.map((step, i) =>
        ({title:step.title, total:1, done:Number(completed || lldStepReviewed(href,i + 1)), verb:'Reviewed',
          inProgress:readingPositions.has('position:' + href + '/step/' + (i + 1))}));
      return progressBranch(card.title, steps, {href});
    });
    return progressBranch(group.title, items);
  }));
}

function overviewHld() {
  const categories = Object.entries(groups).map(([key, group]) => progressBranch(group.name,
    topics.filter(topic => topic.group === key).map(topic => {
      const href = '#topic/' + topic.id;
      const cards = sourceHeadings.length;
      const reviewed = progress.reviewed.includes(topic.id) ? cards : (progress.chapterReviews[topic.id] || []).length;
      const total = sdTopicProgress(topic);
      return progressBranch(topic.title, [
        {title:'Chapter cards reviewed', href, done:reviewed, total:cards},
        {title:'Interview answers read', href:href + '/questions', done:total.done - reviewed, total:total.total - cards},
      ]);
    })));
  return [progressBranch('Design questions',categories), overviewStudySource(hldStudyTopic,hldStudySource)];
}

function overviewSections() {
  return navigation.slice(1).map(([id, title]) => {
    let children;
    if (id === 'topics') children = overviewHld();
    else if (id === 'dsa') children = dsaTopics.map(topic => progressBranch(topic.title,
      topic.problems.map((problem, i) => {
        const state = dsaProgress.get(problem.id);
        return {title:problem.title, href:dsaLink(topic,i), verb:'Solved', total:1,
          done:Number(!!state?.solved), inProgress:readingPositions.has('position:' + dsaLink(topic,i)), hasDraft:!!(state?.code || state?.tests)};
      })));
    else if (id === 'backend') children = backendChapters.map(chapter => progressBranch(chapter.title,
      chapter.questions.map(([question], i) => overviewLesson(question, backendLink(chapter,i)))));
    else {
      const topic = aiStudyTopics.find(item => item.id === id);
      children = aiSourceIndex[id].filter(source => source.mode).map(source => overviewStudySource(topic, source));
    }
    return progressBranch(title, children, {id, href:'#' + id});
  });
}

let overviewTree = [];
function overviewNode(node, path, expanded) {
  if (!node.children) {
    const label = node.href ? `<a href="${plainText(node.href)}">${plainText(node.title)}</a>` : plainText(node.title);
    let status = progressMeter(node, node.title);
    if (node.verb) {
      status = node.verb === 'Solved' ? 'Unsolved' : 'Not reviewed';
      if (node.hasDraft) status = 'Draft saved';
      if (node.inProgress) status = 'In progress';
      if (node.done) status = '✓ ' + node.verb;
    }
    return `<li class="overview-progress-row"><span>${label}</span><span>${status}</span></li>`;
  }
  const open = expanded?.has(path);
  return `<li><details class="overview-progress-group" data-progress-path="${path}"${open ? ' open' : ''}>
    <summary><span>${plainText(node.title)}</span>${progressMeter(node,node.title)}</summary>
    <div class="overview-progress-children">${open ? overviewChildren(node,path,expanded) : ''}</div>
  </details></li>`;
}

function overviewChildren(node, path, expanded) {
  const link = node.href ? `<a class="back" href="${plainText(node.href)}">Open ${plainText(node.title)} →</a>` : '';
  const practice = node.id === 'topics' ? overviewHldPractice() : '';
  return `${link}${practice}<ul>${node.children.map((child,i) => overviewNode(child,path + '/' + i,expanded)).join('')}</ul>`;
}

function overviewHldPractice() {
  const results = Object.values(progress.interview);
  const attempted = results.filter(result => result !== 'unanswered').length;
  const correct = results.filter(result => result === 'correct').length;
  const accuracy = attempted ? number.format(correct / attempted * 100) + '%' : '—';
  return `<p class="overview-hld-stats">First-attempt accuracy <strong>${accuracy}</strong> · ${correct} correct of ${attempted} attempted · ${results.length - attempted} revealed without a selection · ${progress.saved.length} saved topics</p>`;
}

function overviewResume() {
  const recent = readingPositions.get('study:last');
  const route = recent?.href?.slice(1).split('/');
  const sectionId = ['topic','reader'].includes(route?.[0]) ? 'topics' : route?.[0];
  const section = navigation.find(([id]) => id === sectionId);
  const resume = section && /^#[a-z0-9/-]+$/.test(recent.href);
  let detail = section?.[1];
  if (route?.[0] === 'topic') {
    const index = readingPositions.get('card:' + route[1]) || 0;
    detail += route[2] === 'questions' ? ' · Interview questions' : ' · Card ' + (index + 1) + ' of ' + sourceHeadings.length;
  } else if (route?.[0] === 'lld' && route[1] === 'interview') {
    const index = readingPositions.get('card:lld12/' + route[2]) ?? lldLegacyDestinations[readingPositions.get('card:lld/' + route[2])] ?? 0;
    detail += ' · Card ' + (index + 1) + ' of 12';
  }
  return `<section class="overview-resume" aria-labelledby="resume-heading">
    <div><p>${resume ? plainText(detail) : 'Study workspace'}</p>
      <h2 id="resume-heading">${resume ? plainText(recent.title) : 'Choose your first topic'}</h2></div>
    ${action(resume ? 'Continue studying →' : 'Start studying →', resume ? recent.href : '#topics', true)}
  </section>`;
}

const studyPicker = {section:null, choices:{}};
const studyModes = [
  {id:'resume', title:'Finish a topic', action:'Pick up here', empty:'Your unfinished topics will appear here.'},
  {id:'review', title:'Test your recall', action:'Revisit topic', empty:'Complete a topic to add it to your recall pool.'},
  {id:'explore', title:'Try something new', action:'Explore topic', empty:'You’ve explored every topic in this section.'},
];

function studyCandidates(section) {
  const pools = {resume:[], review:[], explore:[]};
  const recent = readingPositions.get('study:last')?.href;
  function collect(node, trail) {
    if (!node.href) {
      for (const child of node.children || []) collect(child, [...trail, node.title]);
      return;
    }
    const chapter = /^#topic\/(\d+)$/.exec(node.href);
    const started = node.done || node.inProgress || node.children?.some(child => child.inProgress) ||
      recent === node.href || readingPositions.has('position:' + node.href) ||
      (chapter && (readingPositions.has('card:' + chapter[1]) || sourceHeadings.some((_,i) =>
        readingPositions.has('position:' + node.href + '/' + i))));
    const mode = node.done === node.total ? 'review' : started ? 'resume' : 'explore';
    const isHldQuestion = node.href.startsWith('#topic/');
    pools[mode].push({
      title:isHldQuestion ? trail[trail.length - 1] : node.title,
      context:isHldQuestion ? (chapter ? 'Chapter cards' : 'Interview questions') : trail[trail.length - 1],
      href:node.href,
    });
  }
  for (const child of section.children) collect(child, []);
  return pools;
}

function studyPickerBody() {
  const section = overviewTree.find(item => item.id === studyPicker.section);
  const pools = studyCandidates(section);
  return studyModes.map(mode => {
    const items = pools[mode.id];
    const key = section.id + '/' + mode.id;
    const current = items.find(item => item.href === studyPicker.choices[key]) || items[0];
    return `<article class="study-pick pick-${mode.id}">
      <header><h3>${mode.title}</h3>${items.length > 1 ? `<button type="button" data-another="${mode.id}" aria-label="Another pick for ${mode.title.toLowerCase()}" title="Another pick">↻</button>` : ''}</header>
      ${current ? `<p class="pick-context">${plainText(current.context || section.title)}</p>
        <strong>${plainText(current.title)}</strong><a class="back" href="${plainText(current.href)}">${mode.action} →</a>` :
        `<p class="pick-empty">${mode.empty}</p>`}
    </article>`;
  }).join('');
}

function studyPickerView() {
  return `<section class="study-picker" aria-labelledby="study-picker-title">
    <h2 id="study-picker-title">What do you want to study next?</h2>
    <div class="pick-sections" role="group" aria-label="Choose a study section">${navigation.slice(1).map(([id,title]) =>
      `<button type="button" data-pick-section="${id}" aria-pressed="${studyPicker.section === id}">${plainText(title)}</button>`).join('')}</div>
    <div class="pick-grid" aria-live="polite">${studyPickerBody()}</div></section>`;
}

document.querySelector('#main').addEventListener('click', event => {
  const control = event.target.closest('[data-pick-section],[data-another]');
  if (!control) return;
  const picker = control.closest('.study-picker');
  const mode = control.dataset.another;
  if (mode) {
    const section = overviewTree.find(item => item.id === studyPicker.section);
    const items = studyCandidates(section)[mode];
    const key = section.id + '/' + mode;
    const index = Math.max(0, items.findIndex(item => item.href === studyPicker.choices[key]));
    studyPicker.choices[key] = items[(index + 1) % items.length].href;
  } else {
    studyPicker.section = control.dataset.pickSection;
    for (const button of picker.querySelectorAll('[data-pick-section]')) button.setAttribute('aria-pressed', String(button === control));
  }
  picker.querySelector('.pick-grid').innerHTML = studyPickerBody();
  if (mode) picker.querySelector('[data-another="' + mode + '"]')?.focus({preventScroll:true});
});

function overview() {
  const expanded = new Set(Array.from(document.querySelectorAll('details[data-progress-path][open]'), el => el.dataset.progressPath));
  overviewTree = overviewSections();
  if (!studyPicker.section) {
    const lastSection = readingPositions.get('study:last')?.href.split('/')[0];
    studyPicker.section = overviewTree.find(section => section.href === lastSection)?.id || 'topics';
  }
  const total = combinedProgress(overviewTree);
  const percent = total.total ? number.format(100 * total.done / total.total) : '0';
  const started = overviewTree.filter(section => section.done > 0).length;
  return `${heading('Overview','Resume your last topic or choose your next study session.')}
    ${overviewResume()}
    ${studyPickerView()}
    <section class="metrics" aria-label="Workspace progress">
      ${[[percent+'%','Overall completion'],[number.format(total.done)+' / '+number.format(total.total),'Study items completed'],
        [started+' / '+overviewTree.length,'Sections with progress']].map(([value,label]) =>
          `<div class="metric"><div><strong>${value}</strong><small>${label}</small></div></div>`).join('')}
    </section>
    <details class="overview-progress panel" ${document.querySelector("details.overview-progress")?.open ? "open" : ""}>
      <summary>Detailed progress by section</summary>
      <p>Expand a section to see its topics. Each reviewed card, lesson, or answer and each solved problem counts once.</p>
      <ul>${overviewTree.map((node,i) => overviewNode(node,String(i),expanded)).join('')}</ul>
    </details>`;
}

// Create a branch's rows when opened. Large catalogs can stay collapsed without
// constructing thousands of links on each visit or account sync.
document.querySelector('#main').addEventListener('toggle', ({target}) => {
  if (!target.open || !target.matches('details[data-progress-path]')) return;
  const container = target.querySelector(':scope > .overview-progress-children');
  if (container.childElementCount) return;
  const path = target.dataset.progressPath;
  const node = path.split('/').reduce((parent, index) => parent.children[index], {children:overviewTree});
  container.innerHTML = overviewChildren(node,path);
}, true);
