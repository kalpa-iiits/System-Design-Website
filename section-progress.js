'use strict';

const resetSections = ['topics','lld','backend','dsa','ai-security','agentic-ai','ml','rag','mcp'];

// Shared by local resets and cloud reads, including writes queued before an offline reset.
function progressSection(key, value) {
  const [field, id] = key.split(':');
  if (['reviewed','revisit','chapter','interview','readInterview','stat'].includes(field)) return 'topics';
  if (field === 'card') return id.startsWith('lld') ? 'lld' : 'topics';
  if (field === 'dsa') return id.endsWith('/solved') ? 'dsa' : null;
  const href = key === 'study:last' ? value?.href : ['lesson','position'].includes(field) ? id : null;
  const section = href?.slice(1).split('/')[0];
  return ['topic','reader'].includes(section) ? 'topics' : section || null;
}

if (typeof module !== 'undefined') module.exports = {resetSections, progressSection};
