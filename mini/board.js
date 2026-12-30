import {outpost,deckHeight,structureScale,coreScale} from '../battle/defense.js'
import {map} from '../battle/map.js'
const board=outpost(map)
export const padRadius=board.radius*.17
export const tiles=board.sites.map(s=>({
 x:(s.x-board.core.x)*.17,y:s.y*.15,price:s.price,
 near:s.neighbors.map(n=>board.sites.indexOf(n))
}))

export function outerRing(r){
 for(let i=r.land.length-1;i>=0;i--)if(r.land[i]?.name)return board.sites[i].ring
 return 0
}

export function launchHeight(r,index,k,count=r.land.filter(t=>t?.name).length,outer=outerRing(r)){
 const height=deckHeight(board.sites[index]?.ring??0,count,outer)
 const roof=index<0?245*coreScale:(r.land[index]?.name==='机场'?0:175*structureScale)
 return (height+roof)/.85+(k===13?60:32)
}

// Live aircraft keep their position. Only queued aircraft move with the pad.
export function setHome(r,f,index){
 const t=tiles[index]
 f.pad=index;f.homeX=t?.x??0;f.homeZ=(t?.y??0)*17/15
 f.height=launchHeight(r,index,f.kind)
 if(f.age>0)return
 f.x=f.homeX;f.y=t?.y??0;f.alt=f.height
 if(f.gx!=null&&f.gz!=null)f.yaw=Math.atan2(f.gz-f.homeZ,f.gx-f.homeX)
}
// Never serialize cache keys into a campaign save.
const versions=new WeakMap()
export const baseVersion=r=>versions.get(r)??0
export function invalidateBase(r){versions.set(r,baseVersion(r)+1)}

export function swapSites(r,from,to){
 const a=r.land[from],b=r.land[to]
 r.land[from]=b
 r.land[to]=a
 invalidateBase(r)
 if(!r.flights)return
 for(const f of Object.values(r.flights)){
  const old=f.pad??tiles.findIndex(t=>t.x===f.homeX&&t.y*17/15===f.homeZ)
  if(old!==from&&old!==to)continue
  setHome(r,f,old===from?to:from)
 }
}
