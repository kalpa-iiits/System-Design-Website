const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const auth = require('../api/auth');
const progress = require('../api/progress');

test('authenticated progress lifecycle and isolation', async t => {
  const values = new Map(), hashes = new Map();
  process.env.KV_REST_API_URL = 'https://mock.redis';
  process.env.KV_REST_API_TOKEN = 'mock';
  const originalFetch = global.fetch;
  global.fetch = async (_url,opts) => {
    const [cmd,...args] = JSON.parse(opts.body);
    const [key,value,...rest] = args;
    let result;
    switch(cmd) {
      case 'GET': result = values.get(key) ?? null;break;
      case 'SET':
        if (rest.includes('NX') && values.has(key)) result = null;
        else {values.set(key,value);result = 'OK';}break;
      case 'DEL': result = Number(values.delete(key) || hashes.delete(key));break;
      case 'HSET': if (!hashes.has(key)) hashes.set(key,new Map());hashes.get(key).set(value,rest[0]);result = 1;break;
      case 'HGETALL': result = [...(hashes.get(key) || [])].flat();break;
      case 'EVAL': {
        const [script,,target,...items] = args;
        if (script.includes("'INCR'")) {
          result = Number(values.get(target)||0)+1;values.set(target,result);
        } else {
          const hash = hashes.get(target);
          result = hash?.has('created') ? 1 : 0;
          if (result) for(let i=0;i<items.length;i+=2) {
            const old = hash.get(items[i]);
            if (!old || JSON.parse(old)[0] <= JSON.parse(items[i+1])[0]) hash.set(items[i],items[i+1]);
          }
        }
        break;
      }
      default: throw new Error('Unexpected '+cmd);
    }
    return {ok:true,json:async()=>({result})};
  };
  t.after(()=>{global.fetch=originalFetch;delete process.env.KV_REST_API_URL;delete process.env.KV_REST_API_TOKEN;});
  async function call(handler,method='GET',body, cookie='',id='',extra={}) {
    const req = {method,body,headers:{cookie,'x-atlas-account':id,host:'atlas.test',...extra},socket:{remoteAddress:'127.0.0.1'}};
    const res = {code:200,headers:{},setHeader(k,v){this.headers[k]=v;},status(c){this.code=c;return this;},json(body){this.body=body;return this;},end(){return this;}};
    await handler(req,res);return res;
  }
  assert.equal((await call(progress)).code,401);
  assert.equal((await call(progress,'POST',{create:true})).code,401);
  const password='a secure password 123';
  const a=await call(auth,'POST',{action:'register',email:'A@example.com',password});
  assert.equal(a.code,201);
  const id=a.body.user.id,cookie=a.headers['Set-Cookie'].split(';')[0];
  assert.match(a.headers['Set-Cookie'],/HttpOnly; Secure; SameSite=Strict/);
  assert.equal((await call(auth,'GET',undefined,cookie)).body.user.email,'a@example.com');
  assert.equal((await call(auth,'POST',{action:'register',email:'a@example.com',password})).code,409);
  assert.equal((await call(auth,'POST',{action:'login',email:'a@example.com',password:'incorrect'})).code,401);
  const time = Date.now();
  const rows = [
    ['reviewed:1', time, true],
    ['study:last', time, {href:'#dsa/arrays/1', title:'Reverse an array'}],
    ['position:#dsa/arrays/1', time, {top:0, anchor:-1, offset:0, open:[0], windowTop:0,
      workspace:{caret:12, editorTop:20, editorLeft:0, panelTop:0, descriptionTop:32}}],
  ];
  assert.equal((await call(progress,'POST',{rows},cookie,id)).code,200);
  assert.deepEqual((await call(progress,'GET',undefined,cookie,id)).body.rows,rows);
  assert.equal((await call(progress,'POST',{rows},cookie,id,{origin:'https://evil.test'})).code,403);
  const b=await call(auth,'POST',{action:'register',email:'b@example.com',password});
  const bCookie=b.headers['Set-Cookie'].split(';')[0];
  assert.equal((await call(progress,'GET',undefined,bCookie,id)).code,401);
  assert.deepEqual((await call(progress,'GET',undefined,bCookie,b.body.user.id)).body.rows,[]);
  assert.equal((await call(auth,'POST',{action:'logout'},cookie)).body.user,null);
  assert.equal((await call(progress,'GET',undefined,cookie,id)).code,401);
  const again=await call(auth,'POST',{action:'login',email:'a@example.com',password});
  assert.equal(again.code,200);
  assert.equal(again.body.user.id,id);
  assert.deepEqual((await call(progress,'GET',undefined,again.headers['Set-Cookie'].split(';')[0],id)).body.rows,rows);
  const secondDevice = again.headers['Set-Cookie'].split(';')[0];
  const resetAt = Date.now();
  assert.equal((await call(progress,'POST',{rows:[['reset:dsa',resetAt,true]]},secondDevice,id)).code,200);
  // An offline draft is retained and a solve queued before reset remains cleared.
  const lateRows = [['dsa:arrays-1/code',time,'return arr'],['dsa:arrays-1/solved',time,true]];
  assert.equal((await call(progress,'POST',{rows:lateRows},secondDevice,id)).code,200);
  const fields = async () => Object.fromEntries((await call(progress,'GET',undefined,secondDevice,id)).body.rows.map(([key,,value])=>[key,value]));
  const cleared = await fields();
  assert.equal(cleared['reviewed:1'],true);
  assert.equal(cleared['study:last'],null);
  assert.equal(cleared['position:#dsa/arrays/1'],null);
  assert.equal(cleared['dsa:arrays-1/solved'],null);
  assert.equal(cleared['dsa:arrays-1/code'],'return arr');
  assert.equal((await call(progress,'POST',{rows:[['dsa:arrays-1/solved',resetAt+1,true]]},secondDevice,id)).code,200);
  assert.equal((await fields())['dsa:arrays-1/solved'],true);
  assert.ok(!JSON.stringify([...values]).includes(password),'password must not be stored in plaintext');
});

test('guest progress and account storage stay separate', () => {
  const data = new Map(), localStorage = {
    getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k),
    get length(){return data.size;},key:i=>[...data.keys()][i]
  };
  const code = readFileSync(require.resolve('../account-storage'),'utf8');
  const guest = vm.createContext({localStorage,window:{addEventListener(){}},location:{reload(){}}});
  vm.runInContext(code,guest);
  vm.runInContext("accountStorage.setItem('system-atlas.progress.v1','guest'); localStorage.setItem('system-atlas.review.v1:#backend/1','1')",guest);
  const id='a'.repeat(43);
  vm.runInContext("switchAccount({id:'"+id+"'},true)",guest);
  assert.equal(data.get('atlas.account.'+id+':system-atlas.progress.v1'),'guest');
  assert.equal(data.get('atlas.account.'+id+':system-atlas.review.v1:#backend/1'),'1');
  assert.equal(data.get('system-atlas.progress.v1'),'guest');
  const account = vm.createContext({localStorage,window:{addEventListener(){}},location:{reload(){}}});
  vm.runInContext(code,account);
  vm.runInContext("accountStorage.setItem('system-atlas.progress.v1','account');switchAccount(null)",account);
  assert.equal(data.get('system-atlas.progress.v1'),'guest');
  assert.equal(data.get('atlas.account.'+id+':system-atlas.progress.v1'),'account');
  assert.equal(data.has('atlas.activeAccount'),false);
});

test('client queues no guest changes and sends nothing until session confirmation', async () => {
  const code = readFileSync(require.resolve('../cloud-progress'),'utf8');
  for (const accountId of ['', 'a'.repeat(43)]) {
    const requests = [], persisted = new Map();
    const context = vm.createContext({
      accountId,
      accountStorage:{getItem:k=>persisted.get(k)||null,setItem:(k,v)=>persisted.set(k,v)},
      fetch:async (url,options)=>{
        requests.push({url,options});
        return {ok:true,json:async()=>({saved:true})};
      },
      document:{querySelector:()=>({textContent:'',lastChild:{textContent:''}})},
      setTimeout:()=>1,clearTimeout:()=>{}
    });
    vm.runInContext(code,context);
    await vm.runInContext("syncField('reviewed:1',true);synchronize(false)",context);
    assert.equal(requests.length,0);
    assert.equal(persisted.has('atlas.outbox'),!!accountId);
    if (accountId) {
      await vm.runInContext("cloud.user={id:accountId};synchronize(false)",context);
      assert.equal(requests.length,1);
      assert.equal(requests[0].options.headers['X-Atlas-Account'],accountId);
      assert.deepEqual(JSON.parse(requests[0].options.body).rows.map(r=>[r[0],r[2]]),[['reviewed:1',true]]);
    }
  }
});
