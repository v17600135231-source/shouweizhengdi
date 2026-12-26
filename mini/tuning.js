// Live tuning is data-only. New IDs and behaviours ship in the game bundle.
import {items,zones} from './library.js'
import {catalog} from './facilities/catalog.js'
import core from './buildings/core/core.json' with {type:'json'}
import {defaults,stageCounts,validateSeason} from '../battle/season.js'
import {unitStats,enemyBalance} from '../battle/catalog.js'
import {invader} from '../battle/enemies/catalog.js'

export const limits={cost:[1,50000],health:[1,1000000],damage:[1,50000],period:[.05,60],range:[1,2000],
 income:[0,500],lv2:[1,500],lv3:[1,500],lv4:[1,500],lv5:[1,500],kill:[0,1000],bonus:[0,10000],endless:[960,50000],cash:[960,5000],waves:[10,40],strength:[.5,3]}
const economy={income:core.income,kill:7,bonus:120,endless:1600}
export let rates=economy
let patch={},pack
export const liveSeason=()=>pack
export const stageRules=r=>r.endless?null:patch['s'+r.zone+'-'+r.stage]
const original=new Map(),growth=new Map()
function unit(t){
 const d=t.facility||t.defense
 const v={}
 if(t.cost)v.cost=t.cost
 if(t.group>=2)v.health=t.guard||t.health||(t.group===2?110:450)
 else if(d)v.health=d.hp
 for(const k of ['damage','period','range'])if(t[k]>0)v[k]=t[k]
 if(t.id==='mine'){
  v.income=t.facility.effects.income
  t.facility.upgradeRates.forEach((n,i)=>v['lv'+(i+2)]=n)
 }
 return v
}
export function definitions(){
 const rows=[['eco','金币收益',0,economy]]
 for(const t of items)rows.push(['u'+t.name,t.name,t.group+1,original.get(t.name)??unit(t)])
 for(const k of [...Array.from({length:11},(_,i)=>i+6),...Object.keys(invader)]){
  const [name,,health,damage,,period]=unitStats(k)
  rows.push(['e'+k,name,invader[k]?.boss?6:5,{health,...(damage>0?{damage}:{}),...(period>=.05?{period}:{})}])
 }
 zones.forEach((name,i)=>{
  rows.push(['z'+i,(i+1)+' · '+name,7,{cash:defaults.overrides[i+1]?.cash??960+Math.min(i,12)*30}])
  stageCounts(defaults,i).forEach((waves,j)=>rows.push(['s'+i+'-'+j,(i+1)+'-'+(j+1)+' '+name,7,{waves,strength:1,kill:economy.kill,bonus:economy.bonus}]))
 })
 return rows
}
export function validatePatch(data){
 if(!data||typeof data!=='object'||Array.isArray(data)||JSON.stringify(data).length>48000)throw Error('配置格式或大小异常')
 const rows=new Map(definitions().map(([id,,,v])=>[id,v]))
 const overrides=JSON.parse(JSON.stringify(defaults.overrides))
 for(const [id,values] of Object.entries(data)){
  const v=rows.get(id)
  if(!v||!values||typeof values!=='object'||Array.isArray(values))throw Error('未知配置 '+id)
  for(const [k,n] of Object.entries(values)){
   if(!Object.prototype.hasOwnProperty.call(v,k)||!Number.isFinite(n)||n<limits[k][0]||n>limits[k][1]||
    (!['period','strength'].includes(k)&&!Number.isInteger(n)))throw Error(id+' '+k+' 数值无效')
  }
  if(v.lv2){
   const m={...v,...values}
   if(!(m.income>0&&m.income<m.lv2&&m.lv2<m.lv3&&m.lv3<m.lv4&&m.lv4<m.lv5))throw Error('矿场 1 至 5 级收益需为正数并逐级增加')
  }
  if(id[0]==='s'||id[0]==='z'){
   const [zone,stage]=id.slice(1).split('-').map(Number)
   const row=overrides[zone+1]??={}
   if(values.cash!=null)row.cash=values.cash
   if(values.waves!=null)(row.waveCounts??=[...stageCounts(defaults,zone)])[stage]=values.waves
  }
 }
 return validateSeason({...defaults,overrides})
}
export function configure(data={}){
 const valid=Object.keys(data).length?validatePatch(data):defaults
 patch=data;pack=Object.keys(data).length?valid:null
 rates={...economy,...data.eco}
 core.income=rates.income
 for(const k of Object.keys(enemyBalance))delete enemyBalance[k]
 for(const [id,v] of Object.entries(data))if(/^e\d+$/.test(id)){
  const k=+id.slice(1),s=unitStats(k)
  enemyBalance[k]=[s[0],s[1],v.health??s[2],v.damage??s[3],s[4],v.period??s[5]]
 }
}
export function applyUnits(){
 for(const t of items){
  const changes=patch['u'+t.name]
  if(!changes&&!original.has(t.name))continue
  if(!original.has(t.name))original.set(t.name,unit(t))
  const v={...original.get(t.name),...changes}
  for(const k of ['damage','period','range','cost'])if(v[k]!=null){
   t[k]=v[k]
   if(t.defense)t.defense[k]=v[k]
  }
  if(t.group>=2){
   if(t.guard)t.guard=v.health
   else t.health=v.health
  }
  const building=t.facility||t.defense
  if(building?.upgradeHp&&!growth.has(t.name))growth.set(t.name,building.upgradeHp)
  const upgrades=growth.get(t.name)?.map((hp,i)=>Math.max(v.health+i+1,Math.round(hp*v.health/original.get(t.name).health)))
  if(t.facility){
   const d={...t.facility,cost:v.cost,hp:v.health}
   if(upgrades)d.upgradeHp=upgrades
   if(v.income!=null){
    d.effects={...d.effects,income:v.income}
    d.upgradeRates=[v.lv2,v.lv3,v.lv4,v.lv5]
    t.info=d.info='自动产金，最高每秒 '+v.lv5+' 金'
   }
   t.facility=d;catalog.ids.set(d.id,d);catalog.names.set(d.name,d)
  }
  if(t.defense){t.defense.hp=v.health;if(upgrades)t.defense.upgradeHp=upgrades}
 }
}
