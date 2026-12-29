import {zones as campaignZones} from '../../battle/season.js'
import {knownCue} from '../audio/sounds.js'
import {buildings} from '../buildings/configs.js'
import operations from './operations.json' with {type:'json'}

// Model slots double as indexes in the baked sprite sheet. Append, never reorder.
export const models=buildings.map(d=>d.model)
const retired=new Set(['repair','hospital','fire','nano'])
const effects=new Set('income repair range flightRate coreRate supply salvage heal infantry infantryDiscount vehicle vehicleDiscount rotor airDiscount march rescue flightRange groundRange towerRange antiArmor slowGround shield nano swarm vehicleRate flight towerRate'.split(' '))
const blueprints=new Set('lab training barracks radar hive airport factory'.split(' '))
const fields=new Set('id name cost hp limit unlock model info effects neighbor requires zones sounds slot'.split(' '))
const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max
const object=v=>v&&typeof v==='object'&&!Array.isArray(v)
export function compileFacilities(pack=operations){
 if(!object(pack)||Object.keys(pack).some(k=>!['version','buildings','revision'].includes(k))||pack?.version!==1||!Array.isArray(pack.buildings)||pack.buildings.length>128)throw Error('建筑配置版本或条数错误')
 if(pack.revision!==undefined&&!integer(pack.revision,1,2147483647))throw Error('建筑配置 revision 无效')
 const ids=new Map(),names=new Map()
 const all=[...buildings,...pack.buildings]
 for(let idx=0;idx<all.length;idx++){
  const entry=all[idx]
  if(idx<buildings.length&&retired.has(entry?.id))continue
  if(!object(entry))throw Error('建筑条目无效')
  const {id,name,model,info,unlock:u,effects:fx,zones}=entry
  function check(ok,key){if(!ok)throw Error('建筑 '+id+' 配置错误 · '+key)}
  const extra=id==='mine'?['upgradeCosts','upgradeRates']:id==='barracks'?['initialSquad']:[]
  if(id!=='mine'&&('upgradeCosts' in entry||'upgradeHp' in entry))extra.push('upgradeCosts','upgradeHp')
  for(const k of extra)check(k==='initialSquad'?integer(entry[k],1,24):
   Array.isArray(entry[k])&&entry[k].length===4&&entry[k].every(n=>integer(n,1,99999)),k)
  if(extra.includes('upgradeHp'))check(entry.upgradeHp.every((hp,i)=>hp>(i?entry.upgradeHp[i-1]:entry.hp)),'upgradeHp')
  check(Object.keys(entry).every(k=>fields.has(k)||extra.includes(k)),'未知字段')
  check(typeof id==='string'&&/^[a-z][a-zA-Z0-9_]{0,47}$/.test(id)&&!ids.has(id),'id')
  check(typeof name==='string'&&name.trim()===name&&name.length>0&&name.length<=8&&!names.has(name)&&!(name in Object.prototype),'name')
  check(models.includes(model),'model')
  check(typeof info==='string'&&info.length>0&&info.length<=40,'info')
  for(const [key,min,max] of [['cost',1,99999],['hp',1,99999],['limit',1,36]])check(integer(entry[key],min,max),key)
  check(object(u)&&(Object.keys(u).length===1&&integer(u.clearZone,0,campaignZones.length)||
    Object.keys(u).length===2&&blueprints.has(u.blueprint)&&integer(u.level,2,5)),'unlock')
  check(zones===undefined||Array.isArray(zones)&&zones.length&&zones.every(z=>integer(z,1,campaignZones.length)),'zones')
  check(object(fx),'effects')
  const template=buildings[models.indexOf(model)]
  if('sounds' in entry){
   check(object(entry.sounds)&&Object.entries(entry.sounds).every(([key,value])=>
    ['select','build','move','repair','destroy','upgrade'].includes(key)&&knownCue(value)),'sounds')
  }
  for(const [key,v] of Object.entries(fx)){
   const max=['repair','rescue','heal','income'].includes(key)?1000:80
   check(effects.has(key)&&integer(v,1,max),key)
  }
  if(idx>=buildings.length){
   check(!('slot' in entry),'slot')
   check(Object.keys(fx).length>0,'建筑没有可用效果')
   check(!fx.income,'持续金币只允许主基地和矿场')
  }
  const growth=entry.upgradeHp?{upgradeHp:Object.freeze([...entry.upgradeHp])}:{}
  if(entry.upgradeRates)growth.upgradeRates=Object.freeze([...entry.upgradeRates])
  if(entry.upgradeCosts)growth.upgradeCosts=Object.freeze([...entry.upgradeCosts])
  const data=Object.freeze({...entry,...growth,sounds:Object.freeze({...template.sounds,...entry.sounds}),unlock:Object.freeze({...u}),effects:Object.freeze({...fx}),
   zones:zones?Object.freeze([...zones]):null,icon:models.indexOf(model)<4?models.indexOf(model)+1:30+models.indexOf(model)-4})
  ids.set(id,data);names.set(name,data)
 }
 for(const d of ids.values()){
  // Prerequisites are passive base facilities. No active dependency cycles.
  for(const key of ['neighbor','requires'])if(key in d){
   const dep=ids.get(d[key])
   if(!dep||dep===d||dep.neighbor||dep.requires)throw Error(d.id+' 无效前置 '+key)
  }
 }
 return {ids,names,pack:JSON.parse(JSON.stringify(pack))}

}
export const catalog=compileFacilities()
export const facility=s=>s?.name?(catalog.ids.get(s.id)??catalog.names.get(s.name)):undefined
export function normalizeSites(r){
 for(const s of r.land){
  if(!s?.name)continue
  const d=facility(s)
  if(d){s.id=d.id;s.name=d.name;if(s.hp!=null)s.hp=Math.min(s.hp,d.upgradeHp?.[s.level-2]??d.hp)}
 }
}
