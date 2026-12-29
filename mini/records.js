import {chapter} from '../battle/campaign.js'
import {invader} from '../battle/enemies/catalog.js'
import {minWaves,maxWaves,perZone,seasonFor} from '../battle/season.js'
function valid(m,zone){
 const list=(a,fn)=>Array.isArray(a)&&a.length>0&&a.length<=64&&a.every(fn)
 if(m?.bossSchedule!==1||m.id!==zone||!/^v(1\.0|2\.[1-9]\d{0,5})$/.test(m.version)||!(Number.isFinite(m.health)&&m.health>=.5&&m.health<=3)||
  !Array.isArray(m.stages)||m.stages.length!==perZone||!Array.isArray(m.attack)||m.attack.length>maxWaves*perZone)return false
 let next=0,minimum=minWaves
 for(const s of m.stages){
  if(s?.start!==next||!Number.isInteger(s.count)||s.count<minimum||s.count>maxWaves||s.end!==next+s.count)return false
  minimum=s.count
  next=s.end
 }
 return next===m.attack.length&&m.attack.every(w=>Array.isArray(w)&&
  list(w[0],x=>Number.isInteger(x)&&x>=0&&x<8)&&list(w[1],k=>Number.isInteger(k)&&([6,8,9,10,11,12,13,14,16].includes(k)||invader[k])))
}
// Legacy ids are only used here, before any facility lookup or roster rebuild.
const retired=new Set(['generator','battery','backup','substation','fusion','发电站','蓄能站','备用机房','变电站','聚变电站','repair','hospital','fire','nano','维修站','战地医院','消防站','纳米修复厂'])
export function migrateBuildings(p){
 const r=p.run
 let changed=false
 const removed=new Set(retired)
 const pack=r?.buildingPack
 if(Array.isArray(pack?.buildings)){
  // A pinned extension can refer to a retired prefab or depend on one.
  for(const d of pack.buildings){
   if(!d?.effects)continue
   if('power' in d){delete d.power;changed=true}
   for(const k of ['backup','pair'])if(k in d.effects){delete d.effects[k];changed=true}
   if(retired.has(d.model)||!Object.keys(d.effects).length){
    removed.add(d.id);removed.add(d.name)
   }
  }
  for(const d of pack.buildings)if(removed.has(d?.requires)||removed.has(d?.neighbor)){
   removed.add(d.id);removed.add(d.name)
  }
  const retained=pack.buildings.filter(d=>!removed.has(d?.id))
  if(retained.length!==pack.buildings.length){pack.buildings=retained;changed=true}
 }
 for(const levels of [p.levels,r?.levels])if(levels)for(const key of removed){
  if(Object.prototype.hasOwnProperty.call(levels,key)){delete levels[key];changed=true}
 }
 if(!r)return changed
 if('emergencyPower' in r){delete r.emergencyPower;changed=true}
 for(let i=0;i<(r.land?.length||0);i++){
  const s=r.land[i]
  if(!s||!removed.has(s.id)&&!removed.has(s.name))continue
  if(!r.sandbox&&Number.isSafeInteger(s.paid)&&s.paid>0)r.cash+=s.paid
  r.land[i]={name:'',level:1}
  r.history=[]
  changed=true
 }
 return changed
}
export function migrateCampaign(p,api){
 let changed=migrateBuildings(p)
 if(!p.rankings){
  p.rankings={}
  if(Object.keys(p.stars).length){
   p.rankings['v1.0']={stars:{...p.stars},times:{...p.times}}
   changed=true
  }
 }
 const r=p.run
 if(r&&!valid(r.mission,r.zone)){
  r.mission=chapter(r.zone,seasonFor(api))
  changed=true
 }
 return changed
}
export function recordResult(p,key,stars,time){
 const version=p.run.mission.version
 const board=p.rankings[version]??={stars:{},times:{}}
 for(const target of [p,board]){
  const best=target.stars[key]||0
  if(stars<best)continue
  target.times??={}
  if(stars>best)delete target.times[key]
  if(Number.isFinite(time))target.times[key]=Math.min(target.times[key]??Infinity,time)
  target.stars[key]=stars
 }
}
