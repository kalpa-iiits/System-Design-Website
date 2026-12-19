const { createHash, randomBytes } = require('node:crypto');

const digest = value => createHash('sha256').update(value).digest('hex');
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
  if (/^(saved|reviewed|revisit):[1-9]\d*$/.test(key) ||
      /^(readInterview|chapter):\d+\/\d+$/.test(key) ||
      /^lesson:#[a-z0-9/-]+$/.test(key)) return value === true || value === null;
  if (/^interview:\d+\/\d+$/.test(key)) return ['correct','incorrect','unanswered',null].includes(value);
  if (/^(stat:(last|best)|card:\d+)$/.test(key)) return Number.isSafeInteger(value) && value >= 0;
  if (/^dsa:[a-z0-9-]+\/solved$/.test(key)) return typeof value === 'boolean';
  if (/^dsa:[a-z0-9-]+\/(code|tests)$/.test(key)) return typeof value === 'string' && value.length <= 500000;
  if (!/^position:#[a-z0-9/-]+$/.test(key) || !value || typeof value !== 'object') return false;
  const coverage = value.coverage;
  return ['top','anchor','offset','windowTop'].every(k => Number.isFinite(value[k])) &&
    Array.isArray(value.open) && value.open.every(i => Number.isSafeInteger(i) && i >= 0) &&
    (!coverage || (Number.isFinite(coverage.height) && Number.isFinite(coverage.elapsed) &&
      Array.isArray(coverage.ranges) && coverage.ranges.every(r => Array.isArray(r) && r.length === 2 && r.every(Number.isFinite))));
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return res.status(503).json({error: 'Cloud database setup is pending.'});
  async function redis(...command) {
    const reply = await fetch(url, {method: 'POST', headers: {Authorization: 'Bearer ' + token, 'Content-Type': 'application/json'}, body: JSON.stringify(command)});
    const data = await reply.json();
    if (!reply.ok || data.error) throw new Error('Database unavailable');
    return data.result;
  }
  try {
    if (req.method === 'POST' && req.body?.create === true) {
      const ip = req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress || '';
      const limit = 'atlas:create:' + digest(String(ip)) + ':' + Math.floor(Date.now()/3600000);
      if (await redis('INCR', limit) === 1) await redis('EXPIRE', limit, 7200);
      else if (Number(await redis('GET', limit)) > 10) return res.status(429).json({error:'Try again later.'});
      const code = randomBytes(24).toString('base64url');
      await redis('HSET', 'atlas:' + digest(code), 'created', Date.now());
      return res.status(201).json({code});
    }
    const code = /^Bearer ([A-Za-z0-9_-]{32})$/.exec(req.headers.authorization || '')?.[1];
    if (!code) return res.status(401).json({error:'Enter a valid sync code.'});
    const profile = 'atlas:' + digest(code);
    if (req.method === 'GET') {
      const pairs = await redis('HGETALL', profile);
      if (!pairs.length) return res.status(404).json({error:'Sync code was not found.'});
      const rows = [];
      for (let i=0; i<pairs.length; i+=2) {
        if (pairs[i] !== 'created') rows.push([pairs[i], ...JSON.parse(pairs[i+1])]);
      }
      return res.json({rows});
    }
    if (req.method !== 'POST') return res.status(405).end();
    const rows = req.body?.rows;
    if (!Array.isArray(rows) || !rows.length || rows.length > 100 || rows.some(row =>
      !Array.isArray(row) || row.length !== 3 || !validField(row[0],row[2]) ||
      !Number.isSafeInteger(row[1]) || row[1] < 0 || row[1] > Date.now()+300000)) return res.status(400).json({error:'Invalid progress update.'});
    const ok = await redis('EVAL',update,1,profile,...rows.flatMap(([key,time,value]) => [key,JSON.stringify([time,value])]));
    return ok ? res.json({saved:true}) : res.status(404).json({error:'Sync code was not found.'});
  } catch {
    return res.status(503).json({error:'Cloud sync is temporarily unavailable.'});
  }
};
