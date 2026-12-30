import {clearSpawn} from './terrainRoute.js'
import {startIngress} from './ingress.js'
import {unitStats,air} from '../battle/catalog.js'
import {invader} from '../battle/enemies/catalog.js'

export function startBoss(b,e,final){
 if(final!=null){
  e.finalBoss=final
  e.hp=e.max=Math.round(e.max*(final?1.72:.86))
  e.bossScale=final?1.92:1.36
  e.marchRate=final ? .48 : .72
 }
 e.boss=invader[e.k]
 e.stage=0
 e.partsAt=-10
 e.repairAt=b.time+2
 e.dropAt=b.time+1.8
 e.waves=0
 b.boss=e
}

// Resolve threshold crossings on the hit itself, including overkill. Healing
// never restores detached assemblies or re-arms a completed phase.
export function breakParts(b,e){
 if(e.k===21)e.repairAt=b.time+2
 while(e.stage<2&&e.hp<=e.max*(e.stage===0 ? .7 : .35)){
  e.stage++
  e.partsAt=b.visualTime
  b.play?.('collapse')
  b.defense?.flash(e.x,e.y,75,124,'cannon')
 }
}
export function repairing(b,e){
 return e.k===21&&e.stage<2&&e.hp>0&&b.time>=e.repairAt&&e.hp<e.max*(e.stage?.7:1)
}
export function bossTick(b,e,dt){
 if(e.k!==21||e.stage===2)return
 if(repairing(b,e)){
  e.hp=Math.min(e.max*(e.stage ? .7 : 1),e.hp+dt*e.max*.018)
 }
 if(!e.stage&&e.waves<2&&b.time>=e.dropAt&&b.enemies.length<32){
  const a=e.a+(e.waves?-.17:.17)
  const hp=invader[17].hp*e.max/e.boss.hp
  const d=Math.max(201,e.d)
  b.enemies.push({k:17,summoned:true,hp,max:hp,phase:e.phase,a,d,x:d*Math.cos(a),y:d*Math.sin(a)*15/17})
  clearSpawn(b,b.enemies.at(-1))
  e.waves++
  e.dropAt=b.time+5
  b.play?.('deploy')
 }
}
const fallbackEscorts=[6,8]
export function bossEscortConfig(zone,finalBoss,endless=false,wave=0){
 const tier=endless?Math.max(zone,wave*2):zone
 if(tier<5)return {cap:finalBoss?7:5,batch:2,interval:4.2}
 if(tier<30)return {cap:finalBoss?12:8,batch:finalBoss?3:2,interval:2.8}
 return {cap:finalBoss?18:12,batch:finalBoss?4:3,interval:2.2}
}
export function bossEscort(b,e,list,durability,endless,wave,entryPlanes){
 if(!(e.hp>0)||!e.boss)return
 if(e.escortAt==null)e.escortAt=b.time+2.2
 if(b.time<e.escortAt)return
 const {cap,batch,interval}=bossEscortConfig(b.r.zone,!!e.finalBoss,!!endless,wave)
 e.escortAt=b.time+interval
 let live=0
 for(const q of b.enemies)if(q.hp>0&&!q.boss)live++
 const room=Math.min(batch,cap-live,28-b.enemies.length)
 if(room<=0)return
 if(!e.escortPool){
  const pool=[]
  for(const k of list||[]){
   if(invader[k]?.boss||air(k))continue
   if(unitStats(k)[2]<=170)pool.push(k)
  }
  e.escortPool=pool.length?pool:fallbackEscorts
 }
 const pool=e.escortPool
 const scale=durability*(endless?1+.095*wave+.0025*wave*wave:1)*.56
 const d=Math.max(b.area?.spawn??220,(e.d||201)+22)
 e.escortCursor??=0
 for(let i=0;i<room;i++){
  const idx=e.escortCursor++
  const k=pool[idx%pool.length]
  const spread=((i%2?1:-1)*(Math.floor(i/2)+1))*.14
  const a=(e.a??0)+spread
  const hp=Math.max(1,Math.round(unitStats(k)[2]*scale))
  const minion={phase:(e.phase||0)+idx*1.7,k,summoned:true,hp,max:hp,a,d,x:d*Math.cos(a),y:d*Math.sin(a)*15/17}
  startIngress(minion,a,entryPlanes)
  clearSpawn(b,minion)
  b.enemies.push(minion)
 }
}
export const shockRadius=67
export const sweepAngle=Math.PI/4
// A phase change must not expand an almost-finished attack without warning.
export const hasShock=e=>e.k===61||e.k===62||(e.k===22||e.k===59)&&(e.chargeStage??e.stage)>0
export function shockTargets(e,b,visit){
 const dx=e.target.x-e.x,dy=(e.target.y-e.y)*17/15
 const length=Math.hypot(dx,dy)
 for(const q of b.targets){
  if(q===e.target||q.hp<=0)continue
  if(e.k===62){
   const x=q.x-e.x,y=(q.y-e.y)*17/15,d=Math.hypot(x,y)
   if(d<=length+shockRadius&&x*dx+y*dy>=d*length*Math.cos(sweepAngle))visit(q)
   continue
  }
  if(Math.hypot(q.x-e.target.x,(q.y-e.target.y)*17/15)<=shockRadius)visit(q)
 }
}
