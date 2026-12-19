const {database,digest,random,sessionUser,startSession,endSession,sameOrigin,passwordHash,checkPassword,rateLimit,profileKey} = require('../server/accounts');

module.exports = async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  if (!['GET','POST'].includes(req.method)) return res.status(405).end();
  if (req.method === 'POST' && !sameOrigin(req)) return res.status(403).json({error:'Request not allowed.'});
  try {
    const redis = database();
    if (req.method === 'GET') return res.json({user:await sessionUser(req,redis)});
    const {action,email:rawEmail,password} = req.body || {};
    if (action === 'logout') {
      await endSession(req,res,redis);
      return res.json({user:null});
    }
    if (!['login','register'].includes(action)) return res.status(400).json({error:'Invalid request.'});
    const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : '';
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof password !== 'string' || password.length < (action === 'register' ? 12 : 1) || password.length > 128)
      return res.status(400).json({error:'Enter a valid email and password'+(action === 'register' ? ' (at least 12 characters).' : '.')});
    const ip = String(req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress || 'unknown');
    if (!await rateLimit(redis,'atlas:auth:ip:'+digest(ip),30,900) ||
        !await rateLimit(redis,'atlas:auth:email:'+digest(email),10,900))
      return res.status(429).json({error:'Too many attempts. Try again in 15 minutes.'});
    const key = 'atlas:account:'+digest(email);
    let user;
    if (action === 'register') {
      user = {id:random(),email};
      const salt = random();
      const record = {...user,salt,hash:await passwordHash(password,salt)};
      // Initialize before publishing the account so concurrent sign-in can use it.
      await redis('HSET',profileKey(user.id),'created',Date.now());
      if (await redis('SET',key,JSON.stringify(record),'NX') !== 'OK') {
        await redis('DEL',profileKey(user.id));
        return res.status(409).json({error:'Unable to create an account with this email. Try signing in.'});
      }
    } else {
      const stored = await redis('GET',key);
      const record = stored ? JSON.parse(stored) : null;
      if (!await checkPassword(password,record)) return res.status(401).json({error:'Incorrect email or password.'});
      user = {id:record.id,email:record.email};
    }
    await startSession(req,res,redis,user);
    return res.status(action === 'register' ? 201 : 200).json({user});
  } catch {
    return res.status(503).json({error:'Account service temporarily unavailable.'});
  }
};
