import {fresh} from '../mini/library.js'
import {battle,enter} from '../mini/campaign.js'
import {patrolIdle} from '../mini/groundPatrol.js'
const p=fresh();enter(p,0)
const r=p.run;r.endless=true;r.perkSeed=42;r.army=Array(100).fill('步枪兵')
// Isolate collision work, then run a complete wave with distant enemies
// to measure the cost of idle targeting. One warmup and five timed runs.
function bench(test){
 const t=[]
 for(let j=0;j<6;j++){
  const b=battle(r)
  if(test==='scan')for(let i=0;i<24;i++)b.enemies.push({k:6,x:400,y:i*3,d:400,hp:1e6,max:1e6,phase:1,cd:9999})
  const start=performance.now()
  for(let i=0;i<2500;i++){
   if(test==='patrol')patrolIdle(b,1/60)
   else {
    b.step(1/60)
    for(const e of b.enemies){e.x=400;e.d=400}
   }
  }
  t.push(Math.round(performance.now()-start))
  if(j===5)console.log({test,steps:2500,medianMs:t.slice(1).sort((x,y)=>x-y)[2],
   allies:b.units.length,enemies:b.enemies.length,firstX:b.units[0].x})
 }
}
bench('patrol');bench('scan')
