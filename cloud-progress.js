'use strict';

const cloud = {code:'', timer:0, busy:false, again:false, pending:new Map(), snapshot:new Map()};
try {
  cloud.code = localStorage.getItem('atlas.syncCode') || '';
  cloud.pending = new Map(JSON.parse(localStorage.getItem('atlas.outbox') || '[]'));
} catch {}
function syncMessage(message) {
  document.querySelector('#sync-status').textContent = message;
  document.querySelector('.local-status').lastChild.textContent = ' ' + message;
}
function persistOutbox() {
  localStorage.setItem('atlas.outbox', JSON.stringify([...cloud.pending]));
}
function syncField(key,value) {
  if (!cloud.code) return;
  cloud.pending.set(key,[Date.now(), value]);
  try { persistOutbox(); } catch { syncMessage('Device storage full · keep this tab open'); }
  clearTimeout(cloud.timer);
  cloud.timer = setTimeout(() => synchronize(false), 850);
}
function studyFields() {
  const fields = new Map();
  for (const field of ['saved','reviewed','revisit']) for (const id of progress[field]) fields.set(field+':'+id,true);
  for (const [id,cards] of Object.entries(progress.chapterReviews)) for (const i of cards) fields.set('chapter:'+id+'/'+i,true);
  for (const field of ['interview','readInterview']) for (const [key,value] of Object.entries(progress[field])) fields.set(field+':'+key,value);
  for (const field of ['last','best']) if (progress[field] !== null) fields.set('stat:'+field,progress[field]);
  return fields;
}
function queueStudyChanges() {
  const next = studyFields();
  for (const [k,v] of next) if (cloud.snapshot.get(k) !== v) syncField(k,v);
  for (const k of cloud.snapshot.keys()) if (!next.has(k)) syncField(k,null);
  cloud.snapshot = next;
}
function allFields() {
  const fields = studyFields();
  for (const key of studyReviewed) fields.set('lesson:'+key,true);
  for (const [id,state] of dsaProgress) for (const [field,v] of Object.entries(state)) fields.set('dsa:'+id+'/'+field,v);
  for (const [key,v] of readingPositions) fields.set(key,v);
  return fields;
}
function applyCloudField(key,value) {
  const split = key.indexOf(':'), field = key.slice(0,split), id = key.slice(split+1);
  if (['saved','reviewed','revisit'].includes(field)) {
    const ids = new Set(progress[field]);
    if (value) ids.add(Number(id)); else ids.delete(Number(id));
    progress[field] = [...ids];
  } else if (field === 'chapter') {
    const [topic,card] = id.split('/').map(Number);
    const cards = new Set(progress.chapterReviews[topic] || []);
    if (value) cards.add(card); else cards.delete(card);
    progress.chapterReviews[topic] = [...cards];
  } else if (field === 'interview' || field === 'readInterview') {
    if (!/^\d+\/\d+$/.test(id)) return;
    if (value === null) delete progress[field][id]; else progress[field][id] = value;
  } else if (field === 'stat' && ['last','best'].includes(id)) progress[id] = value;
  else if (field === 'lesson') {
    if (value) {studyReviewed.add(id); localStorage.setItem(reviewPrefix+id,'1');}
    else {studyReviewed.delete(id); localStorage.removeItem(reviewPrefix+id);}
  } else if (field === 'position' || field === 'card') readingPositions.set(key,value);
  else if (field === 'dsa') {
    const cut = id.lastIndexOf('/'), problem = id.slice(0,cut), attr = id.slice(cut+1);
    if (['code','tests','solved'].includes(attr)) dsaProgress.set(problem,{...dsaProgress.get(problem),[attr]:value});
  }
}
async function cloudRequest(code, payload) {
  const headers = {'Content-Type':'application/json'};
  if (code) headers.Authorization = 'Bearer ' + code;
  const response = await fetch('/api/progress', {method: payload ? 'POST':'GET', headers, cache:'no-store',
    body:payload ? JSON.stringify(payload):undefined});
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || 'Cloud sync unavailable');
  return result;
}
async function synchronize(pull = true) {
  if (!cloud.code) return;
  if (cloud.busy) { cloud.again = true; return; }
  cloud.busy = true;
  try {
    while (cloud.pending.size) {
      const batch = [...cloud.pending].slice(0,30);
      await cloudRequest(cloud.code,{rows:batch.map(([key,row]) => [key,...row])});
      for (const [key,row] of batch) if (cloud.pending.get(key) === row) cloud.pending.delete(key);
      persistOutbox();
    }
    if (pull) {
      const {rows} = await cloudRequest(cloud.code);
      const existing = allFields();
      let changed = false;
      for (const [key,,value] of rows) {
        if (cloud.pending.has(key) || JSON.stringify(existing.get(key) ?? null) === JSON.stringify(value)) continue;
        applyCloudField(key,value); changed = true;
      }
      if (changed) {
        cloud.snapshot = studyFields();
        localStorage.setItem(storageKey,JSON.stringify(progress));
        localStorage.setItem(dsaProgressKey,JSON.stringify([...dsaProgress]));
        localStorage.setItem('atlas.positions',JSON.stringify([...readingPositions]));
        if (!document.activeElement?.matches('textarea,input,select') && !activeReading?.dirty) {
          if (currentPage === 'topic' && !showInterviewQuestions) chapterCardIndex = savedChapterCard();
          render(...location.hash.slice(1).split('/').slice(1,3));
          startReadingPosition(location.hash.startsWith('#reader/') && location.hash.split('/').length > 2);
        }
      }
    }
    syncMessage('Progress synced');
  } catch (error) {
    syncMessage(error.message + ' · retry sync');
    clearTimeout(cloud.timer);
    cloud.timer = setTimeout(() => synchronize(),30000);
  } finally {
    cloud.busy = false;
    if (cloud.again) { cloud.again = false; synchronize(); }
  }
}
function savedChapterCard() {
  const index = readingPositions.get('card:'+currentTopic.id);
  return Number.isInteger(index) && chapterCards[index] ? index : 0;
}
function setupCloud() {
  cloud.snapshot = studyFields();
  const dialog = document.querySelector('#sync-dialog');
  const codeInput = dialog.querySelector('input');
  function updateControls() {
    dialog.querySelector('#sync-setup').hidden = !!cloud.code;
    dialog.querySelector('#sync-device').hidden = !cloud.code;
    if (cloud.code) dialog.querySelector('#profile-code').value = cloud.code;
  }
  document.querySelector('#sync-open').onclick = () => {updateControls();dialog.showModal();};
  document.querySelector('#sync-close').onclick = () => dialog.close();
  document.querySelector('#sync-retry').onclick = () => synchronize();
  async function connect(create) {
    const buttons = [...dialog.querySelectorAll('#sync-setup button')];
    buttons.forEach(btn => btn.disabled = true);
    try {
      const code = create ? (await cloudRequest('',{create:true})).code : codeInput.value.trim();
      const {rows} = await cloudRequest(code);
      const remote = new Set(rows.map(row => row[0]));
      cloud.code = code;
      localStorage.setItem('atlas.syncCode',code);
      for (const [key,v] of allFields()) if (!remote.has(key)) cloud.pending.set(key,[0,v]);
      persistOutbox();
      codeInput.value = '';
      updateControls();
      await synchronize();
    } catch (err) {syncMessage(err.message);}
    finally {buttons.forEach(btn => btn.disabled = false);}
  }
  document.querySelector('#sync-create').onclick = () => connect(true);
  document.querySelector('#sync-connect').onclick = () => connect(false);
  document.querySelector('#sync-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(cloud.code); dialog.querySelector('#sync-status').textContent = 'Sync code copied'; }
    catch { const input = dialog.querySelector('#profile-code'); input.type = 'text'; input.select(); }
  };
  dialog.addEventListener('close', () => { dialog.querySelector('#profile-code').type = 'password'; });
  updateControls();
  window.addEventListener('online',() => synchronize());
  window.addEventListener('focus',() => synchronize());
  if (cloud.code) synchronize();
}
