import {outpost,deckHeight} from '../battle/defense.js'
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

export function launchHeight(r,index,k){
 const height=deckHeight(board.sites[index]?.ring??0,r.land.filter(t=>t?.name).length,outerRing(r))
 const roof=index<0?245:r.land[index]?.name==='机场'?0:175
 return (height+roof)/.85+(k===13?60:32)
}

export function swapSites(r,from,to){
 const a=r.land[from],b=r.land[to]
 r.land[from]=b
 r.land[to]=a
 if(!r.flights)return
 for(const f of Object.values(r.flights)){
  const old=f.pad??tiles.findIndex(t=>t.x===f.homeX&&t.y*17/15===f.homeZ)
  if(old!==from&&old!==to)continue
  f.pad=old===from?to:from
  const t=tiles[f.pad]
  f.homeX=t.x;f.homeZ=t.y*17/15
  if(f.age>0)continue
  f.x=t.x;f.y=t.y
  f.alt=f.height=launchHeight(r,f.pad,f.kind)
  f.yaw=Math.atan2(f.gz-f.homeZ,f.gx-f.homeX)
 }
}
