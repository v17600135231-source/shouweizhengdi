import {population,byName,slotsFor} from './library.js'

export const maxPopulation=120
export function baseSlots(zone=0){
 return zone<5?24:zone<15?32:zone<30?40:zone<60?50:zone<100?60:80
}
export const capacityRates={主基地:4,兵工厂:2,战车工厂:2,机场:2,通信中心:5}
export function buildingSlots(r,upgrade){
 // Only the highest surviving instance of each type contributes.
 let barracks=0,factory=0,airport=0,comms=0
 for(const s of r.land??[]){
  if(!s?.name||s.hp===0)continue
  const lv=(s.level||1)+Number(s===upgrade)
  switch(s.name){
   case '兵工厂':barracks=Math.max(barracks,lv);break
   case '战车工厂':factory=Math.max(factory,lv);break
   case '机场':airport=Math.max(airport,lv);break
   case '通信中心':comms=Math.max(comms,lv);break
  }
 }
 return ((r.tier||0)+1)*capacityRates.主基地+barracks*capacityRates.兵工厂+
  factory*capacityRates.战车工厂+airport*capacityRates.机场+comms*capacityRates.通信中心
}
export const battleSlots=r=>Math.min(30,(r.battleSlots||0)+10*(r.perks?.expand||0))
export const waveSlots=r=>r.endless?(Math.floor((r.defended||0)/5)+Math.floor((r.defended||0)/10))*5:0
export const capacity=(r,upgrade)=>Math.min(maxPopulation,baseSlots(r.zone)+buildingSlots(r,upgrade)+battleSlots(r)+waveSlots(r))
export function freeSlots(r){
 const reserve=r.directive==='jeep'&&!r.inBattle?slotsFor(r,byName.武装吉普):0
 return Math.max(0,capacity(r)-population(r)-reserve)
}
export const canIssueJeep=r=>capacity(r)-population(r)>=slotsFor(r,byName.武装吉普)
export function rewardKill(b,e){
 if(e.summoned)return
 const delta=(b.streak%30===0?2:0)+(e.boss?(e.finalBoss?5:3):0)
 if(delta)b.r.battleSlots=Math.min(30,(b.r.battleSlots||0)+delta)
}
