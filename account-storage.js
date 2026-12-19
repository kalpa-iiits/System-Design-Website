'use strict';

// Guest keys retain existing device-local progress. Account keys are isolated.
const accountMarker = 'atlas.activeAccount';
let accountId = '';
try {
  const stored = localStorage.getItem(accountMarker);
  if (/^[A-Za-z0-9_-]{43}$/.test(stored || '')) accountId = stored;
} catch {}
const accountKey = key => accountId ? 'atlas.account.'+accountId+':'+key : key;
const accountStorage = {
  getItem: key => localStorage.getItem(accountKey(key)),
  setItem: (key,value) => localStorage.setItem(accountKey(key),value),
  removeItem: key => localStorage.removeItem(accountKey(key))
};
function switchAccount(user, importGuest = false) {
  const id = user?.id || '';
  if (id === accountId && !importGuest) return false;
  if (importGuest && id) {
    const keys = ['system-atlas.progress.v1','system-atlas.dsa.v1','atlas.positions'];
    for (let i=0;i<localStorage.length;i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('system-atlas.review.v1:')) keys.push(key);
    }
    for (const key of keys) {
      const value = localStorage.getItem(key);
      if (value !== null) localStorage.setItem('atlas.account.'+id+':'+key,value);
    }
    localStorage.setItem('atlas.account.'+id+':atlas.importGuest','1');
  }
  if (id) localStorage.setItem(accountMarker,id);
  else localStorage.removeItem(accountMarker);
  location.reload();
  return true;
}
window.addEventListener('storage', event => {
  if (event.key === accountMarker && (event.newValue || '') !== accountId) location.reload();
});
