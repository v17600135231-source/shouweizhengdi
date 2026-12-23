import {items,fresh} from '../mini/library.js'
import {enter,battle} from '../mini/campaign.js'
import {air} from '../battle/catalog.js'

const fleet=items.filter(t=>t.group===3)
function setup(t,count=1,z=0){
 const p=fresh();p.sandbox=true;enter(p,z)
 p.run.army=Array(count).fill(t.name)
 return p.run
}
function probe(t,k,dt=.04,num=1,bomber=false){
 const r=setup(t)
 r.mission.attack[0]=[[0],[]]
 const b=battle(r),g=b.units[0]
 b.guns[0].cd=1e6
 g.x=110;g.y=0
 const enemies=Array.from({length:num},(_,i)=>({k,bomber,x:190,y:i*7,d:190,cd:1e6,hp:1e7,max:1e7,phase:1}))
 b.enemies.push(...enemies)
 let fired=0,behind=0
 for(let j=0;j<Math.round(40/dt);j++){
  for(const [i,e] of enemies.entries()){e.x=190;e.y=i*7;e.d=190}
  b.step(dt)
  if(g.fired===b.visualTime){
   fired++
   if(g.flight&&Math.cos(g.flight.yaw)*(190-g.x)+Math.sin(g.flight.yaw)*(-g.y)*17/15<0)behind++
  }
 }
 return [+(enemies.reduce((a,e)=>a+1e7-e.hp,0)/40).toFixed(1),fired,behind]
}
function trial(t,n){
 const r=setup(t,n,10),b=battle(r)
 for(let i=0;i<5000&&!b.lost&&!b.won;i++)b.step(.04)
 return [n,b.kills,b.wave,Math.round(b.r.hp)]
}
const all=[]
for(const t of fleet){
 const o={name:t.name,cost:t.cost,pop:t.population,hp:t.guard||t.health,air:air(t.icon-5),damage:t.damage,period:t.period,range:t.range,target:t.target,info:t.info,burst:t.burst||1}
 if(t.damage){
  const k=t.target==='空中'?13:6
  o.ground=probe(t,6);o.aa=probe(t,13);o.group=probe(t,k,.04,3)
  o.fast=probe(t,k,1/60)
  o.budget=trial(t,Math.floor(680/t.cost));o.slots=trial(t,Math.floor(6/t.population))
  if(t.armor)o.armored=probe(t,12)
  if(t.target==='空中')o.bomber=probe(t,16,.04,1,true)
 }
 all.push(o)
}

function direction(name){
 let fired=0,back=0
 for(const zone of [0,4,10]){
  const b=battle(setup({name},2,zone))
  for(let i=0;i<5000&&!b.lost&&!b.won;i++){
   b.step(.04)
   for(const s of b.shots){
    if(s.gun?.item?.name!==name||s.age!==0)continue
    const a=s.gun.flight.yaw,dx=s.u-s.x,dz=(s.v-s.y)*17/15
    fired++
    if(dx*Math.cos(a)+dz*Math.sin(a)<0)back++
   }
  }
 }
 return {name,fired,back}
}
const runs=['战斗机','倾转旋翼机','对地攻击机','轰炸机','隐形轰炸机'].map(direction)
console.log(JSON.stringify({runs,all},null,2))
if(runs.some(r=>!r.fired||r.back))process.exitCode=1
