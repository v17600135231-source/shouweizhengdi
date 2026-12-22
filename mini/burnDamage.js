// Both weapons refresh a single timer per source. Keep only ignited enemies,
// not a timer or a particle emitter per hit.
export function ignite(b,e,rate,core=false){
 if(e.hp<=0)return
 if(!e.burnQueued){
  b.burnList??=[]
  b.burnList.push(e)
  e.burnQueued=true
  e.burnDue=b.time+.1
  e.unpaidBurn=0
 }
 if(core){
  e.emberUntil=b.time+2;e.emberRate=rate
 }else{
  e.burnRate=e.burnUntil>b.time?Math.max(e.burnRate,rate):rate
  e.burnUntil=b.time+1.6
 }
}
export function tickBurns(b,dt){
 const list=b.burnList
 if(!list?.length)return
 const now=b.time,start=now-dt
 let keep=0
 for(let i=0;i<list.length;i++){
  const e=list[i]
  if(e.hp>0){
   // Clip the last step of each source independently, including at 2x.
   const core=e.emberUntil>start?e.emberRate*Math.min(dt,e.emberUntil-start):0
   const tower=e.burnUntil>start?e.burnRate*Math.min(dt,e.burnUntil-start):0
   const active=e.emberUntil>now||e.burnUntil>now
   const damage=e.unpaidBurn+core+tower
   // Preserve per-step hit order for shared damage, shields and boss phases.
   if(e.boss||e.guardian||e.barrier>0||e.k===43||e.k===30){
    if(e.unpaidBurn)b.ops.hit(e,e.unpaidBurn)
    if(core)b.ops.hit(e,core)
    if(tower)b.ops.hit(e,tower)
    e.unpaidBurn=0
   }else if(!active||now+1e-9>=e.burnDue||damage>=e.hp){
    if(damage)b.ops.hit(e,damage)
    e.unpaidBurn=0
   }else e.unpaidBurn=damage
   if(now+1e-9>=e.burnDue)e.burnDue+=.1
   if(active&&e.hp>0){list[keep++]=e;continue}
  }
  e.burnQueued=false
 }
 list.length=keep
}
