// One recursive resolver per cohort, no prefetch, positive A records only.
// Querying an expired cache entry refreshes it from the authoritative record.
function resolve(cache, now, ttl, cutover) {
  if(cache&&now<cache.expires)return {...cache,hit:true};
  return {address:now<cutover?'old':'new',expires:now+ttl,hit:false};
}
function simulate({ttl=60,resolvers=18,queryEvery=15,cutover=90,seconds=240}={}) {
  const cache=Array(resolvers).fill(null),samples=[];
  let upstream=0,oldAfter=0,after=0;
  for(let now=0;now<=seconds;now++){
    let old=0,fresh=0,hits=0,misses=0;
    for(let i=0;i<resolvers;i++){
      if(now%queryEvery!==i%queryEvery)continue;
      const r=resolve(cache[i],now,ttl,cutover);cache[i]=r;
      if(r.hit)hits++;else{misses++;upstream++;}
      if(r.address==='old')old++;else fresh++;
      if(now>=cutover){after++;if(r.address==='old')oldAfter++;}
    }
    samples.push({now,old,fresh,hits,misses,oldCached:cache.filter(c=>c&&c.address==='old'&&now<c.expires).length});
  }
  return {samples,upstream,oldAfter,after,cache};
}
if(typeof module!=='undefined')module.exports={resolve,simulate};
