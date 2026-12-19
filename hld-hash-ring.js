'use strict';

class HldHashRing extends HTMLElement {
  connectedCallback() {
    if (this.initialized) return;
    this.initialized = true;
    this.stages = ['Initial ring', 'C joins', 'B leaves'];
    this.tokens = [[10,'A'],[22,'C'],[35,'B'],[60,'A'],[73,'C'],[85,'B']];
    this.keys = [5,18,30,49,67,80,95];
    this.stage = 0;
    this.selection = 'key-18';
    this.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.stage !== undefined) this.stage = Number(button.dataset.stage);
      if (button.dataset.pick) this.selection = button.dataset.pick;
      this.draw();
      const selector = button.dataset.stage !== undefined
        ? `[data-stage="${this.stage}"]` : `[data-pick="${this.selection}"]`;
      this.querySelector(selector)?.focus({preventScroll:true});
    });
    this.draw();
  }

  members(stage) {
    const active = ['AB','ABC','AC'][stage];
    return this.tokens.filter(([,server]) => active.includes(server));
  }

  owner(key, ring) {
    return ring.find(([token]) => token >= key) || ring[0];
  }

  point(position, radius) {
    const angle = position * Math.PI / 50;
    return [160 + radius * Math.sin(angle), 160 - radius * Math.cos(angle)];
  }

  arc(start, end, radius) {
    const span = (end - start + 100) % 100;
    return `M ${this.point(start, radius)} A ${radius} ${radius} 0 ${span > 50 ? 1 : 0} 1 ${this.point(end, radius)}`;
  }

  marker(type, position, label, description, radius) {
    const [x,y] = this.point(position,radius);
    const id = type + '-' + position;
    return `<button type="button" class="ring-marker ring-${type}" data-pick="${id}"
      style="left:${x/3.2}%;top:${y/3.2}%" aria-pressed="${id === this.selection}"
      aria-label="${description}">${label}</button>`;
  }

  draw() {
    const ring = this.members(this.stage);
    const previous = this.members(Math.max(0, this.stage - 1));
    const moves = this.keys.flatMap(key => {
      const from = this.owner(key, previous)[1], to = this.owner(key, ring)[1];
      return from === to ? [] : [`K${key} (${from} → ${to})`];
    });
    const [kind, raw] = this.selection.split('-');
    let value = Number(raw);
    let isKey = kind === 'key';
    if (!isKey && !ring.some(([position]) => position === value)) {
      value = this.keys[0];
      this.selection = 'key-' + value;
      isKey = true;
    }
    const [token, server] = this.owner(value, ring);
    const predecessor = ring[(ring.findIndex(([p]) => p === token) + ring.length - 1) % ring.length][0];
    const ownedKeys = this.keys.filter(key => this.owner(key, ring)[0] === token);
    const note = isKey
      ? `K${value} starts at ${value}. Move clockwise${token < value ? ' across zero' : ''} to token ${token}. Its physical server is ${server}.`
      : `Token ${token} belongs to server ${server}. It owns positions after ${predecessor} through ${token} inclusive${predecessor > token ? ', wrapping across zero' : ''}. Sample keys here: ${ownedKeys.map(k => 'K'+k).join(', ') || 'none'}.`;
    const segments = ring.map(([end, owner], i) => {
      const start = ring[(i + ring.length - 1) % ring.length][0];
      return `<path class="ring-owner-${owner}" d="${this.arc(start,end,100)}"/>`;
    }).join('');
    const summary = this.stage === 0 ? 'A and B each own two virtual nodes.' :
      `${this.stage === 1 ? 'C adds tokens 22 and 73.' : 'B removes tokens 35 and 85.'} ${moves.length} of ${this.keys.length} sample keys move: ${moves.join(', ')}. All other sample keys keep their owner.`;
    this.innerHTML = `<section class="ring-panel panel" aria-label="Interactive consistent hash ring">
      <div class="ring-controls" role="group" aria-label="Ring membership">${this.stages.map((stage,i) =>
        `<button type="button" class="btn" data-stage="${i}" aria-pressed="${i===this.stage}">${i+1}. ${stage}</button>`).join('')}</div>
      <div class="ring-layout"><div class="ring-plot">
        <svg viewBox="0 0 320 320" aria-hidden="true"><g fill="none" stroke-width="7">${segments}</g>
        <path d="${this.arc(isKey ? value : predecessor, token, 88)}" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 3"/>
        <text x="160" y="159" text-anchor="middle">Clockwise ↻</text><text x="160" y="180" text-anchor="middle">0–99</text></svg>
        ${ring.map(([p,s]) => this.marker('token',p,s+'·'+p,`Server ${s}, virtual node ${p}`,131)).join('')}
        ${this.keys.map(k => this.marker('key',k,'K'+k,'Key at '+k,72)).join('')}
      </div><div class="ring-details"><p>Choose an inner key to trace its owner, or an outer virtual node to inspect its range.</p>
        <p role="status">${note}</p><p>${summary}</p></div></div></section>`;
  }
}

customElements.define('hld-hash-ring', HldHashRing);
