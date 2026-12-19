'use strict';

const walkthroughMarkup = (topic, level = 2) =>
  `<request-walkthrough data-topic="${topic.id}" data-level="${level}"></request-walkthrough>`;

const diagramWords = value => new Set(
  value.toLowerCase().match(/[a-z0-9]+/g)?.filter(word => !['the','a','an','and','of','to','or','for'].includes(word)) ?? []
);

function componentGuide(topic, name) {
  const words = diagramWords(name);
  const options = [
    ...architecturePaths(topic).flatMap(([,steps]) => steps),
    ...topic.flow.map((label, i) => [label, requestNotes[topic.page][i]]),
  ];
  let best = 0;
  let explanation = '';
  for (const [label, note] of options) {
    const target = diagramWords(label);
    const overlap = [...words].filter(term => target.has(term)).length;
    const score = 2 * overlap / (words.size + target.size);
    if (score > best && score >= .68) {
      best = score;
      explanation = note;
    }
  }
  return explanation;
}

function diagramAccent(name) {
  if (/\b(cache|cdn|shield|redis)\b/i.test(name)) return 'mint';
  if (/\b(gateway|balancer|router|routing|dispatcher|coordinator|proxy)\b/i.test(name)) return 'violet';
  if (/\b(queue|worker|consumer|stream|broker|scheduler|processor|replicator)\b/i.test(name)) return 'amber';
  return 'blue';
}

function walkthroughBox([x,y,w,h], width, height) {
  return `left:${x/width*100}%;top:${y/height*100}%;width:${w/width*100}%;height:${h/height*100}%`;
}

function walkthroughCanvas(canvas, width, height, id) {
  const {edges, group, footer} = canvas;
  const accents = [...new Set(edges.map(edge => edge.accent))];
  return `<svg class="walkthrough-connections" viewBox="0 0 ${width} ${height}" aria-hidden="true">
      <defs>${accents.map(accent => `<marker id="${id}-${accent}" viewBox="0 0 8 8" refX="7" refY="4"
        markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
        <path d="M0 0 8 4 0 8Z" fill="var(--${accent})"/>
      </marker>`).join('')}</defs>
      ${edges.map(({from,to,points,accent,both}) => `<polyline data-walk-edge="${from} ${to}" points="${points}"
        stroke="var(--${accent})" marker-end="url(#${id}-${accent})"
        ${both ? `marker-start="url(#${id}-${accent})"` : ''}/>`).join('')}
    </svg>
    ${group ? `<div class="walkthrough-node-group" style="${walkthroughBox(group.box,width,height)}">${plainText(group.label)}</div>` : ''}
    ${edges.filter(edge => edge.label).map(({label,labelAt:[x,y]}) => `<span class="walkthrough-transport"
      style="left:${x/width*100}%;top:${y/height*100}%">${plainText(label)}</span>`).join('')}
    ${footer ? `<p class="walkthrough-protocol">${plainText(footer)}</p>` : ''}`;
}

class RequestWalkthrough extends HTMLElement {
  connectedCallback() {
    if (this.diagram) return;
    let file, source, title, alt;
    if (this.dataset.lld) {
      this.diagram = lldClassDiagram(this.dataset.lld, this.hasAttribute('data-pattern'));
      file = 'lld-' + this.dataset.lld.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      title = this.diagram.title;
    } else if (this.dataset.figure) {
      const definition = mcpDiagrams[this.dataset.figure];
      this.alternatives = definition?.alternatives;
      this.variant = Number(this.dataset.variant ?? 0);
      this.diagram = this.alternatives ? this.alternatives[this.variant] : definition;
      if (!this.diagram) return;
      file = this.dataset.figure;
      title = this.diagram.title;
      alt = title;
    } else {
      this.topic = topics[Number(this.dataset.topic) - 1];
      const page = Array.from({length:this.topic.end - this.topic.page + 1}, (_,i) => this.topic.page+i)
        .find(number => sourcePages[number - 1][1].length);
      const [figure] = sourcePages[page - 1][1];
      this.diagram = diagramHotspots[page];
      file = figure.file;
      source = `source-figures/${file}`;
      title = 'Architecture diagram';
      alt = `${this.topic.title} architecture diagram from PDF page ${page}`;
    }
    const {size:[width,height], components, routes, canvas} = this.diagram;
    this.routes = routes;
    this.pathIndex = 0;
    this.stepIndex = 0;
    this.inspected = null;
    this.timer = null;

    const headingTag = this.dataset.level === '3' ? 'h3' : 'h2';
    this.readableWidth = Math.round(width * (file.endsWith('.jpg') ? .56 : .72));
    this.innerHTML = `<section class="walkthrough" aria-label="${plainText(this.topic ? this.topic.title + ' architecture diagram' : title)}">
      <div class="walkthrough-heading">
        <${headingTag}>${plainText(title)}</${headingTag}>
        <p>${this.hasAttribute('data-pattern') ? 'Choose a participant or use Next to trace the Python example.' : this.dataset.lld ? 'Click a class to inspect its role, or use Next to trace the request.' : this.diagram.reference ? 'Click an entry or use Next to review each one.' : 'Click a component or use Next to follow the selected path.'}</p>
      </div>
      ${this.alternatives?.length > 1 ? `<div class="walkthrough-scenarios" role="group" aria-label="Diagram paths">
        ${this.alternatives.map(({name},i) => `<button type="button" class="filter" data-variant="${i}" aria-pressed="${i === this.variant}">${plainText(name)}</button>`).join('')}
      </div>` : ''}
      ${routes.length > 1 ? `<div class="walkthrough-scenarios" role="group" aria-label="Request paths">
        ${routes.map(([name],i) => `<button type="button" class="filter" data-walk-path="${i}">${plainText(name)}</button>`).join('')}
      </div>` : ''}
      <div class="diagram-toolbar">
        <div class="actions" role="group" aria-label="Diagram zoom">
          <button type="button" class="filter" data-walk-zoom="out" aria-label="Zoom out">−</button>
          <button type="button" class="filter" data-walk-zoom="in" aria-label="Zoom in">+</button>
          <button type="button" class="filter" data-walk-zoom="fit" aria-pressed="false">Fit</button>
          <button type="button" class="filter" data-walk-zoom="read" aria-pressed="true">Readable</button>
        </div>
        ${source ? `<a class="text-link" href="${source}" target="_blank" rel="noopener">Original image ↗</a>` : ''}
      </div>
      <div class="diagram-viewport" data-diagram-view="read" role="group" tabindex="0" aria-label="${this.dataset.lld ? 'Scrollable class diagram' : 'Scrollable architecture diagram'}">
        <div class="diagram-image${canvas ? ' walkthrough-canvas' : ''}" style="--diagram-fit:${width < height ? '420px' : '100%'};--diagram-read-width:${this.readableWidth}px;${canvas ? `aspect-ratio:${width}/${height}` : ''}">
          ${canvas ? walkthroughCanvas(canvas,width,height,file.replace('.webp','')) :
            `<img src="${source}" alt="${plainText(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async">`}
          ${components.map(([x,y,w,h,name],index) => {
            const node = canvas?.nodes[index];
            return `<button type="button" class="diagram-hotspot${node ? ' walkthrough-node' : ''}" data-walk-step="${index}" data-accent="${node?.accent ?? diagramAccent(name)}"
              style="${walkthroughBox([x,y,w,h],width,height)}" aria-label="${plainText(name)}" title="${plainText(name)}">${node ?
                `<span>${plainText(name)}</span>${node.detail ? `<small>${plainText(node.detail)}</small>` : ''}` : ''}</button>`;
          }).join('')}
        </div>
      </div>
      <div class="walkthrough-inspector">
        <div class="walkthrough-stage" aria-live="polite" aria-atomic="true">
          <span class="walkthrough-counter"></span>
          <strong class="walkthrough-component"></strong>
          <p class="walkthrough-explanation" hidden></p>
          <span class="walkthrough-handoff" hidden></span>
        </div>
        <div class="walkthrough-controls" role="group" aria-label="Flow controls">
          <button type="button" class="btn" data-walk-control="previous">← Back</button>
          <button type="button" class="btn primary" data-walk-control="next">Next →</button>
          <button type="button" class="btn ghost" data-walk-control="play">Play</button>
          <button type="button" class="btn ghost" data-walk-control="reset">Reset</button>
        </div>
      </div>
    </section>`;

    this.viewport = this.querySelector('.diagram-viewport');
    this.image = this.querySelector('.diagram-image');
    this.fitControl = this.querySelector('[data-walk-zoom="fit"]');
    this.readControl = this.querySelector('[data-walk-zoom="read"]');
    this.nodes = [...this.querySelectorAll('[data-walk-step]')];
    this.edges = [...this.querySelectorAll('[data-walk-edge]')];
    this.pathButtons = [...this.querySelectorAll('[data-walk-path]')];
    this.previous = this.querySelector('[data-walk-control="previous"]');
    this.next = this.querySelector('[data-walk-control="next"]');
    this.play = this.querySelector('[data-walk-control="play"]');
    this.counter = this.querySelector('.walkthrough-counter');
    this.component = this.querySelector('.walkthrough-component');
    this.explanation = this.querySelector('.walkthrough-explanation');
    this.handoff = this.querySelector('.walkthrough-handoff');
    this.addEventListener('click', this.onClick);
    this.viewport.addEventListener('keydown', this.onDiagramKey);
    this.selectPath(0);
  }

  disconnectedCallback() {
    this.pause();
  }

  get steps() {
    return this.routes[this.pathIndex][1];
  }

  selectPath(index) {
    this.pathIndex = index;
    this.pathButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    this.showStep(0);
  }

  showStep(index, focus = false) {
    this.stepIndex = Math.max(0, Math.min(index, this.steps.length - 1));
    this.inspected = null;
    this.updateSelection(this.steps[this.stepIndex], focus);
  }

  inspect(index) {
    const following = this.steps.indexOf(index, this.stepIndex);
    const position = following === -1 ? this.steps.lastIndexOf(index) : following;
    if (position !== -1) {
      this.showStep(position);
    } else {
      this.inspected = index;
      this.updateSelection(index);
    }
  }

  updateSelection(index, focus = false) {
    const inPath = this.inspected === null;
    const [,,,,name, note] = this.diagram.components[index];
    const explanation = (inPath && this.diagram.stepNotes?.[this.stepIndex]) || note || (this.topic && componentGuide(this.topic, name));
    const completed = new Set(this.steps.slice(0,this.stepIndex));
    this.nodes.forEach((node, i) => {
      if (i === index) node.setAttribute('aria-current', 'step');
      else node.removeAttribute('aria-current');
      if (completed.has(i)) node.setAttribute('data-visited', '');
      else node.removeAttribute('data-visited');
    });
    this.counter.textContent = inPath ? `STEP ${this.stepIndex + 1} OF ${this.steps.length}` : 'COMPONENT · OUTSIDE SELECTED PATH';
    this.component.textContent = name;
    this.explanation.hidden = !explanation;
    this.explanation.textContent = explanation;
    const nextIndex = inPath ? this.steps[this.stepIndex + 1] : undefined;
    this.edges.forEach(edge => {
      const [from, to] = edge.dataset.walkEdge.split(' ').map(Number);
      edge.toggleAttribute('data-next', (from === index && to === nextIndex) || (to === index && from === nextIndex));
    });
    const nextComponent = this.diagram.components[nextIndex];
    this.handoff.hidden = !nextComponent;
    this.handoff.textContent = nextComponent ? `Next → ${nextComponent[4]}` : '';
    this.previous.setAttribute('aria-disabled', String(inPath && this.stepIndex === 0));
    this.next.setAttribute('aria-disabled', String(inPath && this.stepIndex === this.steps.length - 1));
    this.next.textContent = inPath ? 'Next →' : 'Resume path →';

    const active = this.nodes[index];
    if (focus) active.focus({preventScroll:true});
    this.revealHotspot(active);
  }

  revealHotspot(node) {
    const viewport = this.viewport.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    if (rect.left < viewport.left || rect.right > viewport.right) {
      this.viewport.scrollLeft += (rect.left + rect.right - viewport.left - viewport.right) / 2;
    }
    if (rect.top < viewport.top || rect.bottom > viewport.bottom) {
      this.viewport.scrollTop += (rect.top + rect.bottom - viewport.top - viewport.bottom) / 2;
    }
  }

  changeZoom(direction) {
    const [width,height] = this.diagram.size;
    const fitWidth = Math.max(1,Math.min(this.viewport.clientWidth - 16, width < height ? 420 : Infinity));
    let view = direction;
    if (direction === 'in' || direction === 'out') {
      const currentWidth = this.image.offsetWidth || Math.max(fitWidth,this.readableWidth);
      const factor = direction === 'in' ? 1.25 : .8;
      const nextWidth = Math.min(Math.max(fitWidth * 3,width * 1.5),currentWidth * factor);
      view = nextWidth <= fitWidth ? 'fit' : 'custom';
      this.image.style.width = view === 'custom' ? `${nextWidth}px` : '';
    } else this.image.style.width = '';
    this.viewport.dataset.diagramView = view;
    this.fitControl.setAttribute('aria-pressed', String(view === 'fit'));
    this.readControl.setAttribute('aria-pressed', String(view === 'read'));
    this.revealHotspot(this.nodes[this.inspected ?? this.steps[this.stepIndex]]);
  }

  pause() {
    if (this.timer != null) clearInterval(this.timer);
    this.timer = null;
    if (this.play) this.play.textContent = 'Play';
  }

  autoplay() {
    if (this.timer !== null) {
      this.pause();
      return;
    }
    if (this.stepIndex === this.steps.length - 1) this.showStep(0);
    else if (this.inspected !== null) this.showStep(this.stepIndex);
    this.play.textContent = 'Pause';
    this.timer = setInterval(() => {
      this.showStep(this.stepIndex + 1);
      if (this.stepIndex === this.steps.length - 1) this.pause();
    }, 3500);
  }

  onClick(event) {
    const button = event.target.closest('button');
    if (!button || !this.contains(button)) return;
    if (button.dataset.variant !== undefined) {
      if (Number(button.dataset.variant) === this.variant) return;
      const replacement = this.cloneNode(false);
      replacement.dataset.variant = button.dataset.variant;
      this.replaceWith(replacement);
      replacement.querySelector('[data-variant="' + button.dataset.variant + '"]').focus({preventScroll:true});
      return;
    }
    const {walkPath, walkStep, walkControl, walkZoom} = button.dataset;
    if (walkZoom) {
      this.changeZoom(walkZoom);
      return;
    }
    if (walkControl === 'play') {
      this.autoplay();
      return;
    }
    this.pause();
    if (walkPath !== undefined) this.selectPath(Number(walkPath));
    else if (walkStep !== undefined) this.inspect(Number(walkStep));
    else if (walkControl === 'reset') this.showStep(0);
    else if (this.inspected !== null) this.showStep(this.stepIndex);
    else if (walkControl === 'previous' && this.stepIndex > 0) this.showStep(this.stepIndex - 1);
    else if (walkControl === 'next' && this.stepIndex < this.steps.length - 1) this.showStep(this.stepIndex + 1);
  }

  onDiagramKey = event => {
    if (!event.target.matches('[data-walk-step]')) return;
    const targets = {ArrowLeft:this.stepIndex-1,ArrowRight:this.stepIndex+1,Home:0,End:this.steps.length-1};
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    this.pause();
    this.showStep(targets[event.key], true);
  };
}

customElements.define('request-walkthrough', RequestWalkthrough);
