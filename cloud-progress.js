'use strict';

const cloud = {user:null, timer:0, busy:false, again:false, pending:new Map(), snapshot:new Map(), checking:false, signingOut:false};
try {
  if (accountId) cloud.pending = new Map(JSON.parse(accountStorage.getItem('atlas.outbox') || '[]'));
} catch {}
function syncMessage(message) {
  document.querySelector('#sync-status').textContent = message;
  document.querySelector('.local-status').lastChild.textContent = ' ' + message;
}
function persistOutbox() {
  accountStorage.setItem('atlas.outbox', JSON.stringify([...cloud.pending]));
}
function syncField(key,value) {
  if (!accountId) return;
  cloud.pending.set(key,[Date.now(), value]);
  try { persistOutbox(); } catch { syncMessage('Device storage full · keep this tab open'); }
  if (cloud.user && !cloud.signingOut) {
    clearTimeout(cloud.timer);
    cloud.timer = setTimeout(() => synchronize(false), 850);
  }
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
    const lesson = canonicalStudyLink(id);
    if (value) {studyReviewed.add(lesson); localStorage.setItem(reviewPrefix+lesson,'1');}
    else {studyReviewed.delete(lesson); localStorage.removeItem(reviewPrefix+lesson);
      if (id !== lesson) localStorage.removeItem(reviewPrefix+id);
      if (/^#lld\/interview\/(3[4-9]|4[0-6])$/.test(lesson)) localStorage.removeItem(reviewPrefix+'#lld/mock/'+(Number(lesson.split('/').pop())-33));}
  } else if (field === 'position' || field === 'card' || key === 'study:last') {
    if (value === null) readingPositions.delete(key); else readingPositions.set(key,value);
  }
  else if (field === 'dsa') {
    const cut = id.lastIndexOf('/'), problem = id.slice(0,cut), attr = id.slice(cut+1);
    if (['code','tests','solved'].includes(attr)) {
      const state = {...dsaProgress.get(problem)};
      if (value === null) delete state[attr]; else state[attr] = value;
      if (Object.keys(state).length) dsaProgress.set(problem,state); else dsaProgress.delete(problem);
    }
  }
}
function persistStudyState() {
  cloud.snapshot = studyFields();
  accountStorage.setItem(storageKey,JSON.stringify(progress));
  accountStorage.setItem(dsaProgressKey,JSON.stringify([...dsaProgress]));
  accountStorage.setItem('atlas.positions',JSON.stringify([...readingPositions]));
}

function resetSectionProgress(section) {
  for (const [key,value] of allFields()) {
    if (progressSection(key,value) === section) applyCloudField(key,null);
  }
  if (section === 'topics') { quiz = null; cardDeck = []; }
  persistStudyState();
  syncField('reset:' + section,true);
}

async function accountRequest(path, payload) {
  const headers = {'Content-Type':'application/json'};
  if (path === 'progress') headers['X-Atlas-Account'] = accountId;
  const response = await fetch('/api/'+path, {method:payload ? 'POST':'GET', headers, cache:'no-store',
    credentials:'same-origin', body:payload ? JSON.stringify(payload):undefined});
  const result = await response.json().catch(() => ({}));
  if (!response.ok || (path === 'auth' && !Object.hasOwn(result,'user'))) {
    const error = new Error(result.error || 'Account service unavailable');
    error.status = response.status;
    throw error;
  }
  return result;
}
async function synchronize(pull = true) {
  if (!cloud.user || cloud.user.id !== accountId || cloud.signingOut) return;
  if (cloud.busy) { cloud.again = true; return; }
  cloud.busy = true;
  try {
    while (cloud.pending.size && cloud.user && !cloud.signingOut) {
      const batch = [...cloud.pending].slice(0,30);
      await accountRequest('progress',{rows:batch.map(([key,row]) => [key,...row])});
      for (const [key,row] of batch) if (cloud.pending.get(key) === row) cloud.pending.delete(key);
      persistOutbox();
    }
    if (pull && cloud.user && !cloud.signingOut) {
      const {rows} = await accountRequest('progress');
      if (cloud.signingOut || !cloud.user) return;
      const existing = allFields();
      let changed = false;
      for (const [key,time,value] of rows) {
        const pendingReset = cloud.pending.get('reset:' + progressSection(key,value ?? existing.get(key)));
        if (pendingReset && time <= pendingReset[0]) continue;
        if (cloud.pending.has(key) || JSON.stringify(existing.get(key) ?? null) === JSON.stringify(value)) continue;
        applyCloudField(key,value); changed = true;
      }
      if (changed) {
        persistStudyState();
        if (!document.activeElement?.matches('textarea,input,select') && !activeReading?.dirty) {
          if (currentPage === 'topic' && !showInterviewQuestions) chapterCardIndex = savedChapterCard();
          render(...location.hash.slice(1).split('/').slice(1,3));
          startReadingPosition(location.hash.startsWith('#reader/') && location.hash.split('/').length > 2);
        }
      }
    }
    if (cloud.user && !cloud.signingOut) syncMessage('Progress synced');
  } catch (error) {
    if (cloud.signingOut) return;
    if (error.status === 401) {
      cloud.user = null;
      updateAccountControls();
      if (!cloud.checking) await verifyAccount();
      else syncMessage('Session expired · sign in to sync');
    } else {
      syncMessage(error.message + ' · retry sync');
      clearTimeout(cloud.timer);
      cloud.timer = setTimeout(() => synchronize(),30000);
    }
  } finally {
    cloud.busy = false;
    if (cloud.again) { cloud.again = false; synchronize(); }
  }
}
function savedChapterCard() {
  const index = readingPositions.get('card:'+currentTopic.id);
  return Number.isInteger(index) && chapterCards[index] ? index : 0;
}
let authMode = 'login';
function updateAccountControls() {
  const signedIn = !!cloud.user;
  document.querySelector('#sync-open').textContent = signedIn ? 'My account' : 'Sign in';
  document.querySelector('#sync-setup').hidden = signedIn;
  document.querySelector('#sync-device').hidden = !signedIn;
  document.querySelector('#sync-title').textContent = signedIn ? 'My account' : authMode === 'register' ? 'Create account' : 'Welcome back';
  document.querySelector('#account-email').textContent = cloud.user?.email || '';
}
async function verifyAccount() {
  if (cloud.checking || cloud.signingOut) return;
  cloud.checking = true;
  try {
    const {user} = await accountRequest('auth');
    if (cloud.signingOut) return;
    if (switchAccount(user)) return;
    cloud.user = user;
    updateAccountControls();
    if (user) {
      // Only registration's explicit opt-in seeds guest progress. Existing remote fields win.
      if (accountStorage.getItem('atlas.importGuest')) {
        for (const [key,value] of allFields()) if (!cloud.pending.has(key)) cloud.pending.set(key,[0,value]);
        persistOutbox();
        accountStorage.removeItem('atlas.importGuest');
      }
      await synchronize();
    } else syncMessage('Guest · progress saved on this device');
  } catch {
    cloud.user = null;
    updateAccountControls();
    syncMessage(accountId ? 'Offline · account progress saved locally' : 'Guest · progress saved locally');
  } finally {cloud.checking = false;}
}
function setAuthMode(mode) {
  authMode = mode;
  const register = mode === 'register';
  document.querySelector('#auth-login').setAttribute('aria-pressed',String(!register));
  document.querySelector('#auth-register').setAttribute('aria-pressed',String(register));
  document.querySelector('#auth-submit').textContent = register ? 'Create account' : 'Sign in';
  const password = document.querySelector('#auth-password');
  password.autocomplete = register ? 'new-password' : 'current-password';
  password.minLength = register ? 12 : 1;
  password.value = '';
  document.querySelector('#auth-import').hidden = !register;
  document.querySelector('#auth-password-hint').hidden = !register;
  document.querySelector('#auth-error').textContent = '';
  updateAccountControls();
}
function setupCloud() {
  cloud.snapshot = studyFields();
  const dialog = document.querySelector('#sync-dialog');
  const form = document.querySelector('#auth-form');
  const error = document.querySelector('#auth-error');
  document.querySelector('#sync-open').onclick = () => {updateAccountControls();dialog.showModal();};
  document.querySelector('#sync-close').onclick = () => dialog.close();
  document.querySelector('#sync-retry').onclick = () => synchronize();
  document.querySelector('#auth-login').onclick = () => setAuthMode('login');
  document.querySelector('#auth-register').onclick = () => setAuthMode('register');
  form.onsubmit = async event => {
    event.preventDefault();
    if (cloud.checking || cloud.signingOut) {error.textContent = 'Checking your session. Try again in a moment.';return;}
    const controls = [...form.elements, document.querySelector('#auth-login'), document.querySelector('#auth-register')];
    controls.forEach(control => control.disabled = true);
    error.textContent = '';
    try {
      rememberReading();
      const {user} = await accountRequest('auth',{action:authMode,email:form.email.value,password:form.password.value});
      if (switchAccount(user,authMode === 'register' && form.importGuest.checked)) return;
      cloud.user = user;
      form.reset();
      updateAccountControls();
      await synchronize();
    } catch (err) {error.textContent = err.message;}
    finally {controls.forEach(control => control.disabled = false);}
  };
  document.querySelector('#auth-logout').onclick = async () => {
    rememberReading();
    cloud.signingOut = true;
    clearTimeout(cloud.timer);
    const button = document.querySelector('#auth-logout');
    button.disabled = true;
    try {
      await accountRequest('auth',{action:'logout'});
      cloud.user = null;
      switchAccount(null);
    } catch (err) {syncMessage(err.message + ' · could not sign out');}
    finally {cloud.signingOut = false;button.disabled = false;}
  };
  dialog.addEventListener('close', () => {document.querySelector('#auth-password').value = '';error.textContent = '';});
  setAuthMode('login');
  syncMessage(accountId ? 'Checking account…' : 'Guest · progress saved on this device');
  window.addEventListener('online',verifyAccount);
  window.addEventListener('focus',verifyAccount);
  // No progress request is made until the server confirms the session.
  verifyAccount();
}
