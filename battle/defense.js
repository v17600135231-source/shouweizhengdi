import {hexGrid} from './hex.js'
import {air,vehicle} from './catalog.js'
export const plans=[
 {name:'主基地',hp:3200,cost:0},
 {name:'矿场',hp:1200,cost:120,info:'每秒 +5 金 · 可升级'},
 {name:'兵工厂',hp:1450,cost:160,info:'训练现代步兵'},
 {name:'战车工厂',hp:1800,cost:220,info:'生产地面载具'},
 {name:'机场',hp:1400,cost:260,info:'部署直升机与战机'},
 {name:'哨戒炮',hp:1060,cost:190,info:'自动扫射地面'},
 {name:'防空炮',hp:980,cost:230,info:'对空范围爆破'}
]
export const required=k=>air(k)?4:vehicle(k)?3:2
export const directions=['东','东南','南','西南','西','西北','北','东北']
export const waves=[
 [[0],[6,6,6,10,6,6]],
 [[6,2],[6,6,8,6,10,6,6,8]],
 [[1,5],[11,11,6,6,10,10,9,9,6,6]],
 [[4,7,2],[14,11,13,6,6,8,9,6,6,10,8,10]],
 [[0,2,4,6],[12,14,11,13,6,6,6,6,9,8,9,8,10,10,10,10]],
 [[1,3,5,7],[16,16,13,13,14,11,14,11,9,9,9,9,6,8,6,8]],
 [[0,2,4,6],[12,12,12,12,14,14,13,13,9,9,8,8,6,6,6,6,10,10,10,10]],
 [[0,1,2,3,4,5,6,7],[12,16,12,16,12,13,12,13,14,11,14,11,14,11,14,11,9,8,9,8,9,8,9,8]]
]
export const structureScale=2/3
export const coreScale=structureScale*.8
export const pedestalRatio=1
export const deckHeight=(ring,count,outer)=>10+Math.max(0,outer-ring)*(88+4*Math.sqrt(count))
export function outpost(arena){
 const x=arena.width/2,radius=Math.min(118,arena.depth/19)
 const distance=(q,r)=>Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))
 const sites=[],buildings=[],grid=hexGrid(x,radius)
 for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++){
  const ring=distance(q,r)
  if(!ring||ring>3)continue
  const sx=x+radius*Math.sqrt(3)*(q+r/2),sy=radius*1.5*r
  sites.push({q,r,ring,x:sx,y:sy,price:40*ring,owned:false})
 }
 sites.sort((a,b)=>a.ring-b.ring)
 for(const s of sites)grid.add(s)
 const edges=[...grid.edges.values()]
 for(const s of sites)s.neighbors=sites.filter(v=>distance(v.q-s.q,v.r-s.r)===1)
 const available=s=>!s.owned&&(s.ring===1||s.neighbors.some(v=>v.owned))
 function unlock(site,money){
  if(!sites.includes(site)||!available(site)||money<site.price)return false
  site.owned=true
  return true
 }
 const core={x,y:0,t:0,kind:0,tier:0,ring:0,cd:0,hp:plans[0].hp,max:plans[0].hp,lift:deckHeight(0,0,0)}
 function elevate(){
  let count=0,outer=0
  for(const b of buildings)if(b.hp>0){count++;outer=Math.max(outer,b.ring)}
  for(const b of [core,...buildings])b.lift=deckHeight(b.ring,count,outer)
 }
 // Point-up hexagons with a shared edge. Use the animated deck height for walkers.
 // Index intersecting sites by horizontal strip. Preserve original
 // site order on shared edges and read animated heights at query time.
 const root=Math.sqrt(3),halfWidth=radius*root/2
 const rows=Array.from({length:12},(_,i)=>sites.filter(s=>
  s.y+radius>=(i-6)*radius&&s.y-radius<=(i-5)*radius))
 function groundHeight(px,py){
  if(Math.abs(px-x)>7*halfWidth||Math.abs(py)>5.5*radius)return 0
  const dx=Math.abs(px-x)
  if(dx<=halfWidth&&Math.abs(py)+dx/root<=radius)return (core.deck??core.lift)+1.5
  const row=rows[Math.floor(py/radius)+6]
  for(const site of row){
   if(!site.owned)continue
   const u=Math.abs(px-site.x)
   if(u<=halfWidth&&Math.abs(py-site.y)+u/root<=radius)
    return site.unit?.hp>0?(site.unit.deck??site.unit.lift)+1.5:3.5
  }
  return 0
 }
 function place(kind,site,money){
  const plan=plans[kind]
  if(!kind||!plan||money<plan.cost||!sites.includes(site)||!site.owned||site.unit?.hp>0)return null
  const building={x:site.x,y:site.y,ring:site.ring,site,kind,t:0,cd:0,hp:plan.hp,max:plan.hp,level:1,paid:plan.cost,credit:0}
  site.unit=building
  buildings.push(building)
  elevate()
  return building
 }
 return {edges,core,radius,sites,buildings,available,unlock,elevate,groundHeight,place,producer:k=>buildings.find(b=>b.kind===required(k)&&b.hp>0)}
}
