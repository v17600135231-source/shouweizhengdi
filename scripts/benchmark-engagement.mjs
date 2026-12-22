// Node CPU microbench. No graphics, timers, adaptive resolution or device FPS.
import {fresh} from '../mini/library.js'
import {enter,battle} from '../mini/campaign.js'
import {assault} from '../mini/assault.js'
import {performance} from 'node:perf_hooks'
const p=fresh()
enter(p,0)
const r=p.run
r.army=Array.from({length:24},(_,i)=>['坦克','步枪兵','狙击兵','战斗机'][i%4])
r.land=r.land.map(()=>({name:'矿场',level:1}))
function setup(n){
 const b=battle(r)
 for(const u of b.units)if(u.flight)u.flight.age=2
 for(let i=0;i<n;i++){
  const a=i*2.4,d=166+i%8*4
  b.enemies.push({x:d*Math.cos(a),y:d*Math.sin(a)*15/17,k:[6,8,9,12,15,7][i%6],d,phase:i*.37,hp:500,max:500,cd:100})
 }
 return b
}
function measure(name,iterations,prepare,step){
 const samples=[]
 let checksum=0
 for(let i=-300;i<iterations;i++){
  const b=prepare()
  const start=performance.now()
  step(b,i)
  const time=performance.now()-start
  if(i>=0)samples.push(time)
  for(const e of b.enemies)checksum+=e.x+e.y+(e.target?.army??-1)
  checksum+=b.units.length+b.fallen.length
 }
 samples.sort((a,b)=>a-b)
 console.log(name,'median/p95 µs',...[.5,.95].map(p=>(samples[Math.floor(p*iterations)]*1000).toFixed(2)),'check',checksum.toFixed(4))
}
for(const n of [16,32,96]){
 for(const force of [false,true]){
  const b=setup(n)
  measure((force?'retarget ':'movement ')+n,1800,()=>b,(b,i)=>{
   b.time=b.visualTime=(i+301)/60
   for(let j=n-1;j>=0;j--){
    const e=b.enemies[j]
    if(force)e.review=0
    assault(e,b,1/60,1)
   }
  })
 }
}
measure('12 simultaneous losses + step',1000,()=>setup(0),b=>{
 for(let i=0;i<b.units.length;i+=2)b.impact(b.units[i],9999)
 b.step(.02)
})
