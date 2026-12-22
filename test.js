const test=require('node:test'),assert=require('node:assert/strict');
const {resolve,simulate}=require('./model');
test('DNS record remains cached until expiry',()=>{
 const c=resolve(null,0,60,30);
 assert.equal(resolve(c,59,60,30).address,'old');
 assert.equal(resolve(c,60,60,30).address,'new');
});
test('lower TTL increases upstream queries',()=>assert.ok(simulate({ttl:10}).upstream>simulate({ttl:90}).upstream));
test('no stale answers beyond old-record TTL',()=>{
 const {samples}=simulate({ttl:60});
 assert.ok(samples.filter(s=>s.now>=150).every(s=>s.old===0));
});
test('queries account for all hits and misses',()=>{
 const r=simulate();assert.equal(r.samples.reduce((a,s)=>a+s.hits+s.misses,0),r.samples.reduce((a,s)=>a+s.old+s.fresh,0));
});
