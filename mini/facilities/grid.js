import baseConfig from '../buildings/core/core.json' with {type:'json'}
import {catalog,facility} from './catalog.js'
import {tiles} from '../board.js'

const defensePower=new Map([['高射导弹塔',2],['相控阵塔',1],['光束拦截塔',2],['电弧塔',3],['轨道标定塔',4]])
function missing(def,defs,i){
 if(def?.requires&&!defs.some(d=>d?.id===def.requires))return '需建'+catalog.ids.get(def.requires).name
 if(def?.neighbor&&!tiles[i].near.some(j=>defs[j]?.id===def.neighbor))return '需邻接'+catalog.ids.get(def.neighbor).name
 return ''
}
// A pure projection for both command validation and simulation. No state written to the save.
export function grid(land,extra=0){
 const defs=land.map(facility),offline=new Map(),loads=[],pairs=new Map()
 let supply=baseConfig.power+extra,used=0
 const fx=Object.create(null),active=new Set()
 for(let i=0;i<land.length;i++){
  const site=land[i],d=defs[i]
  if(!site?.name)continue
  const reason=missing(d,defs,i)
  if(reason){offline.set(i,reason);continue}
  const power=d?.power??-(defensePower.get(site.name)||0)
  if(power<0)loads.push({i,cost:-power,priority:!d?0:d.id==='lab'?1:2})
  else supply+=power
 }
 for(let i=0;i<defs.length;i++)if(defs[i]?.effects.pair&&!offline.has(i)){
  const near=loads.filter(l=>tiles[i].near.includes(l.i)&&!pairs.has(l.i))
  if(near.length<2){offline.set(i,'需相邻两座用电设施');continue}
  const [a,b]=near
  pairs.set(a.i,b.i);pairs.set(b.i,a.i)
 }
 const powered=new Set()
 let shortage=false
 loads.sort((a,b)=>a.priority-b.priority||a.i-b.i)
 for(const {i,cost} of loads){
  const draw=cost-Number(powered.has(pairs.get(i)))
  if(used+draw>supply){shortage=true;offline.set(i,'缺电 '+(used+draw-supply));continue}
  used+=draw;powered.add(i)
 }
 for(let i=0;i<defs.length;i++){
  const d=defs[i]
  if(!d||offline.has(i))continue
  active.add(d.id)
  for(const key in d.effects)fx[key]=Math.max(fx[key]||0,d.effects[key])
  if(d.effects.supply)for(const j of tiles[i].near){
   const id=defs[j]?.id
   if(id==='barracks'||id==='factory')fx[id]=Math.max(fx[id]||0,d.effects.supply)
  }
 }
 return {supply,used,shortage,offline,fx,active,defs}
}
export function placement(r,item,i){
 const d=item.facility
 if(!d&&!defensePower.has(item.name))return ''
 if(d){
  if(d.zones&&!d.zones.includes(r.zone+1))return '不适用当前战区'
  if(r.land.filter(t=>facility(t)?.id===d.id).length>=d.limit)return '建造上限 '+d.limit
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
 if(state&&state.ids===catalog.ids&&state.extra===(r.emergencyPower||0)&&r.land.every((s,i)=>state.names[i]===s?.name))return state
 const extra=r.emergencyPower||0
 state={...grid(r.land,extra),ids:catalog.ids,extra,names:r.land.map(s=>s?.name),previews:new Map()}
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
