// Each group keeps roughly the original 0.58 s average interval. No RNG
// consumption, so the preview, wave roster and replay seed stay aligned.
export function spawnGap(pattern,index){
 switch(pattern%3){
  case 1:return index%3===2?1.06:.34
  case 2:return index%2?.87:.29
  default:return .58
 }
}

// Repeat the same bounded substeps at 2x. Input, camera and rendering stay
// on wall time. Never double the step length or skip a projectile impact.
export function advanceBattle(b,seconds){
 const dt=Math.min(.12,Math.max(0,seconds))
 for(let i=0;i<(b.speed===2?2:1);i++){
  for(let left=dt;left>1e-9;left-=.04)b.step(Math.min(left,.04))
 }
}

export function tallyKill(b,e){
 if(e.summoned)return
 b.streak=b.visualTime<b.streakUntil?b.streak+1:1
 b.streakUntil=b.visualTime+2.5
 b.bestStreak=Math.max(b.bestStreak,b.streak)
}

// Keep the original axis list intact: it assigns slots by spawn index.
// Only the presentation layer receives the deduplicated approach directions.
export function spawnAxis(axes,k,i){
 return axes[i%axes.length]+Number(k===31||k===37||k===38)
}
export function waveDirections([axes,units]){
 let mask=0
 const directions=[]
 for(let i=0;i<units.length;i++){
  const axis=spawnAxis(axes,units[i],i)%8
  if(!(mask&(1<<axis)))directions.push(axis)
  mask|=1<<axis
 }
 return directions
}
