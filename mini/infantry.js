import {byName,rank} from './library.js'
import {balance,spend} from './strategy.js'

// Local training belongs to the whole class, independent of blueprint unlocks.
const fees=[0,10,16,24,34]
export const infantryLevel=(r,item)=>item.group===2?Math.max(1,Math.min(5,r?.training?.[item.name]|0)):1
export function trainingCost(r,item){
 const level=infantryLevel(r,item)
 return item.group===2&&level<5?Math.ceil(item.cost*fees[level]/10):Infinity
}
export function train(r,item){
 if(item?.group!==2||byName[item.name]!==item||!rank(r,item.name))return false
 const fee=trainingCost(r,item)
 if(!Number.isFinite(fee)||balance(r)<fee)return false
 spend(r,fee)
 r.training??={}
 r.training[item.name]=infantryLevel(r,item)+1
 return true
}
export function trainingBonus(item){
 if(item.heal)return '治疗 +3/秒'
 if(item.slow)return '减速 +4%'
 if(item.boost)return '增伤 +5%'
 return item.damage?'伤害 +15% · 射速 +6%':'支援 +15% · 防护 +12%'
}

// Precompute each rank once so the archive and the simulation use the same values.
export const growth=Array.from({length:6},(_,level)=>{
 const n=Math.max(0,level-1)
 return {strength:1+n*.15,guard:1+n*.12,rate:1+n*.06,march:1+n*.05,reach:1+n*.025,
  heal:14+n*3,slow:25+n*4,boost:20+n*5}
})
export const protection=(item,level)=>Math.round((item.guard||item.health||(item.group===2?110:450))*growth[level].guard)
export function trainingInfo(t,level){
 const s=growth[level]
 if(t.armor||t.antiPersonnel||t.target==='空中'&&!t.jamAir)return t.info
 if(t.heal)return '每秒修复基地 '+s.heal+' 点'
 if(t.boost)return '全军伤害增加 '+s.boost+'% · 不叠加'
 if(t.slow)return '来敌减速 '+s.slow+'% · 不叠加'
 if(t.medic||t.mechanic||t.rescue||t.repair||t.emergency){
  const amount=t.medic||t.mechanic||t.rescue||t.repair||t.emergency
  return t.info+' · '+Math.round(amount*s.strength)+'/秒'
 }
 return t.info.replace(/(\d+)%/,(m,n)=>Number((n*s.strength).toFixed(1))+'%')
}
