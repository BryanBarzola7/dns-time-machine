const $=id=>document.getElementById(id);
const ctx=document.querySelector('canvas').getContext('2d');
const val=id=>+$(id).value;
let timer;
function draw(){
 const settings={ttl:val('ttl'),resolvers:val('resolvers'),cutover:val('cutover')};
 for(const id of Object.keys(settings))$(id+'-val').textContent=settings[id];
 const time=val('time');$('time-val').textContent='t = '+time+' s';
 const all=simulate(settings),r=simulate({...settings,seconds:time});
 const x=t=>40+t/240*890,max=Math.ceil(settings.resolvers/15),y=n=>247-n*195/max;
 ctx.clearRect(0,0,960,290);
 ctx.font='15px monospace';ctx.textAlign='center';
 for(let t=0;t<=240;t+=30){ctx.strokeStyle='#32465f';ctx.beginPath();ctx.moveTo(x(t),35);ctx.lineTo(x(t),247);ctx.stroke();ctx.fillStyle='#c5d5e8';ctx.fillText(t+'s',x(t),273);}
 for(const s of all.samples){
  const a=x(s.now);ctx.fillStyle='#ff9d86';ctx.fillRect(a,y(s.old),3,247-y(s.old));
  ctx.fillStyle='#86e8bc';ctx.fillRect(a,y(s.old+s.fresh),3,y(s.old)-y(s.old+s.fresh));
 }
 ctx.strokeStyle='#79afff';ctx.beginPath();all.samples.forEach((s,i)=>i?ctx.lineTo(x(s.now),y(s.misses)):ctx.moveTo(x(s.now),y(s.misses)));ctx.stroke();
 ctx.strokeStyle='#ffd98f';ctx.setLineDash([7,6]);ctx.beginPath();ctx.moveTo(x(settings.cutover),20);ctx.lineTo(x(settings.cutover),247);ctx.stroke();ctx.setLineDash([]);
 ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x(time),10);ctx.lineTo(x(time),247);ctx.stroke();ctx.lineWidth=1;
 $('stats').innerHTML=[['Upstream queries',r.upstream],['Old replies since cutover',r.oldAfter],['Old cached IPs',r.samples.at(-1).oldCached],['Total queries since cutover',r.after]].map(([k,v])=>'<div><small>'+k+'</small><br><b>'+v+'</b></div>').join('');
 $('cohorts').innerHTML=r.cache.map((c,i)=>{const valid=c&&c.expires>time;return '<div class="'+(valid?c.address:'')+'"><small>Resolver '+(i+1)+'</small><br>'+(valid?(c.address==='old'?'OLD IP':'NEW IP')+' · '+(c.expires-time)+'s':'Expired / empty')+'</div>';}).join('');
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='Play timeline';}
$('play').onclick=()=>{if(timer)return stop();if(val('time')>=240)$('time').value=0;$('play').textContent='Pause';timer=setInterval(()=>{$('time').value=Math.min(240,val('time')+2);draw();if(val('time')===240)stop();},65);};
document.querySelectorAll('input').forEach(e=>e.oninput=draw);draw();
