// One copy of each enemy rig. Counts exclude shadows, weapons FX and terrain.
import {Matrix4,Scene} from 'three'
import {workshop} from '../battle/models.js'
import {invader} from '../battle/enemies/catalog.js'
import {enemies} from '../mini/intel/catalog.js'

const ids=[...new Set(enemies.map(e=>e.k))].sort((a,b)=>a-b)
const root=new Matrix4()
const aggregate=[]
for(const group of [ids.filter(k=>k<17),ids.filter(k=>k>=17)]){
 const scene=new Scene(),draw=workshop(scene,true)
 const units=group.map(k=>({k,t:1,world:true,yaw:.57,gait:1,phase:.45,alt:300,charge:.6,stage:0}))
 const rows=units.map(u=>({k:u.k,name:invader[u.k]?.name??enemies.find(d=>d.k===u.k).name}))
 const totals=[]
 function render(list){
  draw.begin()
  for(const u of list)draw.model(u,.4,root)
  draw.finish()
 }
 function measure(){
  let triangles=0,vertices=0,instances=0,batches=0
  for(const m of scene.children)if(m.visible){
   triangles+=m.count*m.geometry.index.count/3
   vertices+=m.count*m.geometry.attributes.position.count
   instances+=m.count;batches++
  }
  return {triangles,vertices,instances,batches}
 }
 for(const tier of ['near','mid','far','tiny']){
  units.forEach((u,i)=>{
   u.medium=tier==='mid';u.small=tier==='tiny';u.distant=u.small||tier==='far'
   render([u])
   rows[i][tier]=measure().triangles
  })
  render(units)
  const stats=measure()
  const sum=aggregate[totals.length]??={tier,triangles:0,vertices:0,instances:0}
  for(const key of ['triangles','vertices','instances'])sum[key]+=stats[key]
  totals.push({tier,...stats})
 }
 console.table(rows);console.table(totals)
}

console.log(ids.length,'distinct enemy rigs (one instance per rig)')
console.table(aggregate)

// Isolate the cost of submitting a running squad, excluding WebGL and combat.
const scene=new Scene(),draw=workshop(scene,true)
const squad=Array.from({length:96},(_,i)=>({t:1,k:6,distant:true,phase:i,world:true,gait:1}))
const samples=[]
for(let frame=0;frame<260;frame++){
 const start=performance.now()
 draw.begin()
 for(const u of squad){
  u.phase+=.1
  draw.model(u,frame/60,root)
 }
 draw.finish()
 if(frame>=60)samples.push(performance.now()-start)
}
samples.sort((a,b)=>a-b)
const active=scene.children.filter(m=>m.visible)
console.table([{
 riflemen:squad.length,
 batches:active.length,
 instances:active.reduce((n,m)=>n+m.count,0),
 triangles:active.reduce((n,m)=>n+m.count*m.geometry.index.count/3,0),
 cpuMedianMs:+samples[100].toFixed(3),cpuP95Ms:+samples[189].toFixed(3)
}])
