// Simulation cost only. Keep a fixed number of durable practice targets for comparable runs.
import {battle,enter} from '../mini/campaign.js'
import {fresh,items} from '../mini/library.js'
import {air} from '../battle/catalog.js'

const all=items.filter(t=>t.group===3&&air(t.icon-5)&&t.role!=='dive')
for(const kind of ['混编','母舰','拦截']){
 const p=fresh();p.sandbox=true;enter(p,0)
 p.run.army=Array.from({length:24},(_,i)=>kind==='混编'?all[(i+3)%all.length].name:kind==='母舰'?'空中母舰':'拦截蜂群')
 const b=battle(p.run)
 for(const u of b.units)Object.assign(u.flight,{age:3,alt:440})
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12,k=[9,12,15,16][i%4]
  b.enemies.push({k,x:98*Math.cos(a),y:94*Math.sin(a),d:95,hp:1e7,max:1e7,phase:i,bomber:k===16})
 }
 const samples=[]
 let peak=0
 for(let i=0;i<2000;i++){
  b.r.hp=b.targets[0].hp=3200
  const t=performance.now()
  b.step(.04)
  const elapsed=performance.now()-t
  if(i>=200)samples.push(elapsed)
  peak=Math.max(peak,b.ops.helpers.active.length)
 }
 if(b.lost||b.won||b.units.length!==24||peak>16)throw Error(kind+' invalid simulation')
 samples.sort((a,b)=>a-b)
 console.log(kind, 'p50',samples[900].toFixed(3),'ms, p95',samples[1710].toFixed(3),'ms, peak helpers',peak,'missile pool',b.ops.missiles.nodes.length)
}
