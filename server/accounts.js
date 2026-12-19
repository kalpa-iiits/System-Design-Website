const { createHash, randomBytes, scrypt, timingSafeEqual } = require('node:crypto');
const { promisify } = require('node:util');
const derive = promisify(scrypt);
const digest = value => createHash('sha256').update(value).digest('hex');
const random = () => randomBytes(32).toString('base64url');
const cookieName = 'atlas_session';
const sessionSeconds = 30 * 24 * 60 * 60;

function database() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error('Database unavailable');
  return async (...command) => {
    const reply = await fetch(url, {method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(command)});
    const data = await reply.json();
    if (!reply.ok || data.error) throw new Error('Database unavailable');
    return data.result;
  };
}
function sessionKey(req) {
  const token = (req.headers.cookie || '').split(';').map(part => part.trim()).find(part => part.startsWith(cookieName+'='))?.slice(cookieName.length+1);
  return /^[A-Za-z0-9_-]{43}$/.test(token || '') ? 'atlas:session:'+digest(token) : null;
}
async function sessionUser(req, redis) {
  const key = sessionKey(req);
  const data = key && await redis('GET',key);
  return data ? JSON.parse(data) : null;
}
function setCookie(res, token, age) {
  res.setHeader('Set-Cookie', cookieName+'='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+age);
}
async function startSession(req,res,redis,user) {
  const old = sessionKey(req);
  if (old) await redis('DEL',old);
  const token = random();
  await redis('SET','atlas:session:'+digest(token),JSON.stringify(user),'EX',sessionSeconds);
  setCookie(res,token,sessionSeconds);
}
async function endSession(req,res,redis) {
  const key = sessionKey(req);
  if (key) await redis('DEL',key);
  setCookie(res,'',0);
}
function sameOrigin(req) {
  if (req.headers['sec-fetch-site'] && !['same-origin','none'].includes(req.headers['sec-fetch-site'])) return false;
  if (!req.headers.origin) return !req.headers['sec-fetch-site'];
  try { return new URL(req.headers.origin).host === req.headers.host; }
  catch { return false; }
}
async function passwordHash(password,salt) {
  return (await derive(password,salt,64)).toString('hex');
}
async function checkPassword(password, record) {
  const calculated = await passwordHash(password,record?.salt || 'atlas-invalid-account-salt');
  return !!record && timingSafeEqual(Buffer.from(calculated,'hex'),Buffer.from(record.hash,'hex'));
}
async function rateLimit(redis,key,max,seconds) {
  const n = await redis('EVAL',"local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n",1,key,seconds);
  return Number(n) <= max;
}
module.exports = {database,digest,random,sessionUser,startSession,endSession,sameOrigin,passwordHash,checkPassword,rateLimit,
  profileKey: id => 'atlas:account-progress:'+id};
