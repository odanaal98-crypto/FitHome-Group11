/* Pure metric functions; retained event window only. No network or user identifiers. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FitHomeMetrics=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const labels={workout:'Home workout',booking:'Nutrition booking',shopping:'Product purchase'};
const screens={workouts:'Workouts',recommend:'Workout finder',workout:'Workout details',session:'Workout session',consult:'Consultations',profile:'Specialist profile',booking:'Appointment',payment:'Payment',store:'Fitness store',product:'Product details',cart:'Cart & checkout'};
const names=Object.keys(labels);
const validTask=t=>names.includes(t);
const pct=(n,d)=>d?Math.round(n/d*100):null;
const avg=values=>values.length?values.reduce((a,b)=>a+b,0)/values.length:null;
function countBy(items,key){const m=new Map();for(const e of items){const k=key(e);m.set(k,(m.get(k)||0)+1);}return [...m].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0]))).map(([name,count])=>({name,count}));}
function calculate(records){
 const events=(Array.isArray(records?.log)?records.log:[]).filter(e=>e&&typeof e.type==='string').sort((a,b)=>String(b.t||'').localeCompare(String(a.t||''))).slice(0,50);
 // Identifiers are scoped to the anonymous user's retained log. Deduplicate terminal events per attempt.
 const closed=new Map(),starts=new Map(),visits=new Map();
 for(const e of events){
  if(typeof e.attempt==='string'&&validTask(e.task)){
   if((e.type==='ux_complete'||e.type==='ux_exit')&&!closed.has(e.attempt))closed.set(e.attempt,e);
   if(e.type==='ux_start'&&!starts.has(e.attempt))starts.set(e.attempt,e);
   if((e.type==='ux_visit'||e.type==='ux_exit')&&screens[e.page]){
    if(!visits.has(e.page))visits.set(e.page,new Set());visits.get(e.page).add(e.attempt);
   }
  }
 }
 const terminal=[...closed.values()],complete=terminal.filter(e=>e.type==='ux_complete'),exits=terminal.filter(e=>e.type==='ux_exit');
 const validTime=e=>typeof e.seconds==='number'&&Number.isFinite(e.seconds)&&e.seconds>=0;
 const times=complete.filter(validTime).map(e=>e.seconds);
 const tasks=names.map(task=>{const all=terminal.filter(e=>e.task===task),done=all.filter(e=>e.type==='ux_complete');return {name:labels[task],completed:done.length,resolved:all.length,rate:pct(done.length,all.length),average:avg(done.filter(validTime).map(e=>e.seconds))}});
 const dropoffs=[...visits].map(([page,set])=>{const count=exits.filter(e=>e.page===page).length;return {name:screens[page],count,visits:set.size,rate:pct(count,set.size)}}).filter(x=>x.count>0).sort((a,b)=>b.rate-a.rate||b.count-a.count).slice(0,4);
 const errors=events.filter(e=>e.type==='error');
 const groups=countBy(errors,e=>(e.page||'unknown')+'|'+(e.detail||'unspecified'));
 const repeated=groups.reduce((a,g)=>a+Math.max(0,g.count-1),0);
 const errorBy=countBy(errors,e=>screens[e.page]||'Other screen').slice(0,3);
 const hesitations=events.filter(e=>e.type==='hesitation');
 const hesitateBy=countBy(hesitations,e=>screens[e.page]||'Other screen').slice(0,3);
 const sentimentEvents=events.filter(e=>e.type==='ux_feedback'&&['positive','neutral','negative'].includes(e.sentiment));
 const sentiment=['positive','neutral','negative'].map(k=>({name:k,count:sentimentEvents.filter(e=>e.sentiment===k).length}));
 const sus=events.filter(e=>e.type==='ux_sus'&&typeof e.score==='number'&&Number.isFinite(e.score)&&e.score>=0&&e.score<=100).slice(0,10);
 const adaptationEvents=events.filter(e=>e.type==='adaptation'&&typeof e.detail==='string');
 const simplified=adaptationEvents.filter(e=>e.detail.startsWith('Simplified ')).length;
 const contrast=adaptationEvents.filter(e=>e.detail==='High-contrast mode enabled automatically').length;
 return {completionPct:pct(complete.length,terminal.length),completed:complete.length,resolved:terminal.length,exits:exits.length,unresolved:[...starts.keys()].filter(id=>!closed.has(id)).length,average:avg(times),timeN:times.length,sus:avg(sus.map(e=>e.score)),susN:sus.length,tasks,dropoffs,errors:errors.length,repeated,errorBy,hesitations:hesitations.length,hesitateBy,sentiment,sentimentN:sentimentEvents.length,adaptations:simplified+contrast,simplified,contrast,eventCount:events.length,
  history:{workouts:Array.isArray(records?.workouts)?records.workouts.length:0,bookings:Array.isArray(records?.bookings)?records.bookings.length:0,orders:Array.isArray(records?.orders)?records.orders.length:0},
  newest:events.find(e=>e.t)?.t||null,oldest:[...events].reverse().find(e=>e.t)?.t||null};
}
function sample(){return {
 completionPct:78,completed:25,resolved:32,exits:7,unresolved:2,average:(9*43+8*68+8*58)/25,timeN:25,sus:82.5,susN:8,
 tasks:[{name:labels.workout,completed:9,resolved:11,rate:82,average:43},{name:labels.booking,completed:8,resolved:10,rate:80,average:68},{name:labels.shopping,completed:8,resolved:11,rate:73,average:58}],
 dropoffs:[{name:'Cart & checkout',count:3,visits:11,rate:27},{name:'Appointment',count:2,visits:10,rate:20},{name:'Payment',count:1,visits:8,rate:13},{name:'Workouts',count:1,visits:11,rate:9}],
 errors:14,repeated:6,errorBy:[{name:'Appointment',count:8},{name:'Cart & checkout',count:6}],
 hesitations:9,hesitateBy:[{name:'Appointment',count:4},{name:'Workouts',count:3},{name:'Cart & checkout',count:2}],
 sentiment:[{name:'positive',count:15},{name:'neutral',count:4},{name:'negative',count:1}],sentimentN:20,
 adaptations:8,simplified:6,contrast:2,eventCount:null,history:{workouts:16,bookings:12,orders:9},newest:null,oldest:null
};}
return {calculate,sample,pct};
});
