const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const http = require('node:http');
const {once} = require('node:events');
(async () => {
  const mock = http.createServer((req,res) => {
    res.setHeader('Content-Type','application/json');
    if(req.url === '/api') return res.end(JSON.stringify([{id:'docker',title:'Docker'}]));
    if(req.url === '/submit') {res.statusCode=201; return res.end(JSON.stringify({id:1}));}
    res.statusCode=404; res.end('{}');
  });
  mock.listen(0,'127.0.0.1'); await once(mock,'listening');
  const child = spawn(process.execPath,['server.js'],{
    env:{...process.env,PORT:'13000',BACKEND_URL:'http://127.0.0.1:'+mock.address().port},stdio:'inherit'
  });
  try {
    const base='http://127.0.0.1:13000';
    for(let i=0;i<30;i++){
      try { await fetch(base+'/health'); break; }
      catch { await new Promise(r=>setTimeout(r,200)); }
    }
    assert.equal((await fetch(base+'/health')).status,200);
    assert.match(await (await fetch(base+'/')).text(),/Join a workshop/);
    assert.equal((await (await fetch(base+'/api')).json())[0].id,'docker');
    const r=await fetch(base+'/register',{method:'POST',body:new URLSearchParams({name:'Demo Student',email:'demo@example.test',workshop:'docker'}),redirect:'manual'});
    assert.equal(r.status,303); assert.equal(r.headers.get('location'),'/success');
    console.log('PASS: frontend health, form, API proxy, registration redirect');
  } finally {
    child.kill(); mock.close();
  }
})().catch(err=>{console.error(err);process.exitCode=1;});
