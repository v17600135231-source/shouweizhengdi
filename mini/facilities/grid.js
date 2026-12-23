import {catalog,facility} from './catalog.js'
import {tiles} from '../board.js'

function missing(def,defs,i){
 if(def?.requires&&!defs.some(d=>d?.id===def.requires))return '需建'+catalog.ids.get(def.requires).name
 if(def?.neighbor&&!tiles[i].near.some(j=>defs[j]?.id===def.neighbor))return '需邻接'+catalog.ids.get(def.neighbor).name
 return ''
}
// A pure projection for both command validation and simulation. No state written to the save.
export function grid(land){
 const defs=land.map(facility),offline=new Map()
 const fx=Object.create(null),active=new Set()
 for(let i=0;i<defs.length;i++){
  const reason=missing(defs[i],defs,i)
  if(reason){offline.set(i,reason);continue}
  const d=defs[i]
  if(!d)continue
  active.add(d.id)
  for(const key in d.effects)fx[key]=Math.max(fx[key]||0,d.effects[key])
  if(d.effects.supply)for(const j of tiles[i].near){
   const id=defs[j]?.id
   if(id==='barracks'||id==='factory')fx[id]=Math.max(fx[id]||0,d.effects.supply)
  }
 }
 return {offline,fx,active,defs}
}
export function placement(r,item,i){
 const d=item.facility
 if(!d&&!item.defense)return ''
 if(d?.limit===1&&layout(r).defs.includes(d))return '建造上限 1'
 if(r.sandbox)return ''
 if(d){
  if(d.zones&&!d.zones.includes(r.zone+1))return '不适用当前战区'
  if(d.limit>1&&r.land.filter(t=>facility(t)?.id===d.id).length>=d.limit)return '建造上限 '+d.limit
 }
 const {after:g}=preview(r,item,i)
 if(g.offline.has(i))return g.offline.get(i)
 if(item.source&&!g.active.has('lab'))return '需运行中的实验室'
 return ''
}
export function canSwap(r,a,b){
 if(r.sandbox)return true
 const next=r.land.slice()
 next[a]=r.land[b];next[b]=r.land[a]
 const g=grid(next)
 return !g.offline.has(b)&&!g.offline.has(a)
}

// The panel may redraw at 60 Hz while aircraft patrol. Cache only immutable layout facts.
const layouts=new WeakMap()
export function layout(r){
 let state=layouts.get(r)
 if(state&&state.ids===catalog.ids&&r.land.every((s,i)=>state.names[i]===s?.name))return state
 state={...grid(r.land),ids:catalog.ids,names:r.land.map(s=>s?.name),previews:new Map()}
 layouts.set(r,state)
 return state
}
export function preview(r,item,i){
 const state=layout(r),key=i+'-'+item.name
 if(!state.previews.has(key)){
  const next=r.land.slice()
  next[i]={id:item.id,name:item.name}
  const after=grid(next)
  const stopped=[]
  for(const j of after.offline.keys())if(j!==i&&!state.offline.has(j))stopped.push(next[j].name)
  state.previews.set(key,{after,stopped})
 }
 return state.previews.get(key)
}
