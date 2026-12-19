const {database,sessionUser,sameOrigin,profileKey} = require('../server/accounts');
const {resetSections, progressSection} = require('../section-progress');
const update = `
if redis.call('HEXISTS',KEYS[1],'created') == 0 then return 0 end
for i=1,#ARGV,2 do
  local old = redis.call('HGET',KEYS[1],ARGV[i])
  if not old or cjson.decode(old)[1] <= cjson.decode(ARGV[i+1])[1] then
    redis.call('HSET',KEYS[1],ARGV[i],ARGV[i+1])
  end
end
return 1`;

function validField(key, value) {
  if (typeof key !== 'string' || key.length > 200) return false;
  if (key.startsWith('reset:')) return resetSections.includes(key.slice(6)) && value === true;
  if (key === 'study:last') return typeof value?.href === 'string' && /^#[a-z0-9/-]{1,199}$/.test(value.href) &&
    typeof value.title === 'string' && value.title.length > 0 && value.title.length <= 2000;
  if (/^(saved|reviewed|revisit):[1-9]\d*$/.test(key) ||
      /^(readInterview|chapter):\d+\/\d+$/.test(key) ||
      /^lesson:#[a-z0-9/-]+$/.test(key)) return value === true || value === null;
  if (/^interview:\d+\/\d+$/.test(key)) return ['correct','incorrect','unanswered',null].includes(value);
  if (/^(stat:(last|best)|card:(?:lld(?:12)?\/)?\d+)$/.test(key)) return Number.isSafeInteger(value) && value >= 0;
  if (/^dsa:[a-z0-9-]+\/solved$/.test(key)) return typeof value === 'boolean';
  if (/^dsa:[a-z0-9-]+\/(code|tests)$/.test(key)) return typeof value === 'string' && value.length <= 500000;
  if (!/^position:#[a-z0-9/-]+$/.test(key) || !value || typeof value !== 'object') return false;
  if (value.workspace && !['caret','editorTop','editorLeft','panelTop','descriptionTop'].every(k => Number.isFinite(value.workspace[k]))) return false;
  const coverage = value.coverage;
  return ['top','anchor','offset','windowTop'].every(k => Number.isFinite(value[k])) &&
    Array.isArray(value.open) && value.open.every(i => Number.isSafeInteger(i) && i >= 0) &&
    (!coverage || (Number.isFinite(coverage.height) && Number.isFinite(coverage.elapsed) &&
      Array.isArray(coverage.ranges) && coverage.ranges.every(r => Array.isArray(r) && r.length === 2 && r.every(Number.isFinite))));
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (!['GET','POST'].includes(req.method)) return res.status(405).end();
  if (req.method === 'POST' && !sameOrigin(req)) return res.status(403).json({error:'Request not allowed.'});
  try {
    const redis = database();
    const user = await sessionUser(req,redis);
    if (!user || req.headers['x-atlas-account'] !== user.id)
      return res.status(401).json({error:'Sign in to sync progress.'});
    const profile = profileKey(user.id);
    if (req.method === 'GET') {
      const pairs = await redis('HGETALL', profile);
      if (!pairs.length) return res.status(404).json({error:'Account progress was not found.'});
      const rows = [];
      for (let i=0; i<pairs.length; i+=2) {
        if (pairs[i] !== 'created') rows.push([pairs[i], ...JSON.parse(pairs[i+1])]);
      }
      const resets = new Map(rows.filter(([key]) => key.startsWith('reset:')).map(([key,time]) => [key.slice(6),time]));
      return res.json({rows:rows.filter(([key]) => !key.startsWith('reset:')).map(([key,time,value]) => {
        const reset = resets.get(progressSection(key,value));
        return reset !== undefined && time <= reset ? [key,reset,null] : [key,time,value];
      })});
    }
    if (req.method !== 'POST') return res.status(405).end();
    const rows = req.body?.rows;
    if (!Array.isArray(rows) || !rows.length || rows.length > 100 || rows.some(row =>
      !Array.isArray(row) || row.length !== 3 || !validField(row[0],row[2]) ||
      !Number.isSafeInteger(row[1]) || row[1] < 0 || row[1] > Date.now()+300000)) return res.status(400).json({error:'Invalid progress update.'});
    const ok = await redis('EVAL',update,1,profile,...rows.flatMap(([key,time,value]) => [key,JSON.stringify([time,value])]));
    return ok ? res.json({saved:true}) : res.status(404).json({error:'Account progress was not found.'});
  } catch {
    return res.status(503).json({error:'Cloud sync is temporarily unavailable.'});
  }
};
