// Compare initial squads under a shared gold ceiling. No facilities, manual
// orders, extra recruits or purchases. These are probes, not campaign win rates.
import {enter,battle} from '../mini/campaign.js'
import {byName,fresh,population} from '../mini/library.js'
import {capacity} from '../mini/population.js'

const budget=680,zones=[0,4,10],seconds=200
const names=process.argv.slice(2)
if(!names.length)names.push('步枪兵','狙击兵','机枪兵','突击兵','火箭兵','脉冲步兵','磁轨射手','相位突击兵','重装外骨骼兵','护盾卫士','坦克','战斗机')
function probe(name,zone){
 const t=byName[name]
 if(!t||t.group<2||!t.cost||t.cost>budget)throw Error('无法按预算部署 '+name)
 const p=fresh()
 p.sandbox=true
 enter(p,zone)
 const count=Math.floor(budget/t.cost)
 p.run.army=Array(count).fill(name)
 const slots=population(p.run)
 if(slots>capacity(p.run))throw Error(name+' 超出人口上限')
 const b=battle(p.run)
 for(let i=0;i<seconds*25&&!b.won&&!b.lost;i++){
  if(b.draft)throw Error('测试场景意外进入增益选择')
  b.step(.04)
 }
 return {战区:zone+1,单位:name,数量:count,花费:count*t.cost,人口:slots,击杀:b.kills,波次:b.wave,
  基地耐久:Math.round(b.r.hp),结果:b.won?'胜利':b.lost?'失守':'到时'}
}
console.table(zones.flatMap(zone=>names.map(name=>probe(name,zone))))
