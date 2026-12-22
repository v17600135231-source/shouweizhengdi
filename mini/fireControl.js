// Count current engagements, not bullets. Rebuild each step so destroyed
// weapons, spent drones and removed targets never leave stale reservations.
export function fireAssignments(b){
 for(const e of b.enemies)e.engaged=0
 for(const g of b.guns){
  const e=g.lock
  if(!e)continue
  if(e.hp<=0||g.hp===0||g.sleeping||g.offline||g.deploying||(!g.item.defense&&g.cd<=0)){
   if(g.item.defense)g.scanned=-1
   g.lock=null
  }else e.engaged++
 }
}

export function assign(g,e){
 if(g.lock===e)return
 if(g.lock)g.lock.engaged--
 g.lock=e
 if(e)e.engaged++
}

// Keep weapon class priorities and allow concentration on urgent threats.
export function fireCost(g,e,distance2){
 const own=g.lock===e
 const others=e.engaged-(own?1:0)
 const penalty=e.boss?2:e.d<55?6:17
 return Math.min(48,others*penalty)+Math.min(22,distance2*.00075)-(own?5:0)
}

// Only stagger simultaneous openers of the same weapon. The first responder
// fires immediately. A lone weapon and the rest of a burst never wait here.
export function waitForOpening(b,g,period,dt){
 if(g.opening){g.opening=false;return false}
 if(g.volley||g.fired!=null&&g.cd>=-dt*1.01)return false
 if(b.openers.get(g.item)!==b.time){
  b.openers.set(g.item,b.time)
  return false
 }
 const slot=g.army??g.site
 g.opening=true
 g.cd=Math.min(.18,period*.55)*(.12+.88*((slot+1)*.61803398875%1))
 return true
}

// Equal and opposite deviations per pair preserve the nominal mean period.
// A stable phase per unit avoids random draws and keeps replays repeatable.
export function reload(g,period,slot=g.army??g.site){
 const cycle=g.reloadCycle??0
 g.reloadCycle=cycle+1
 const phase=(slot+1)*.61803398875+Math.floor(cycle/2)*.38196601125
 const delta=(phase%1-.5)*Math.min(.16*period,.14)
 return period+(cycle%2?-delta:delta)
}
