import {invaders,bosses,elites,reinforcements} from '../../battle/enemies/catalog.js'
import modern from './modern.json' with {type:'json'}
import factions from './factions.json' with {type:'json'}
import {air,vehicle,unitStats} from '../../battle/catalog.js'

export {factions}
export const classes=['全部','步兵','装甲','空中','地兽','首领']
export const enemies=modern.concat(invaders,bosses,elites,reinforcements).map(d=>{
 const [,,hp,damage,,period]=unitStats(d.k)
 return {...d,faction:d.faction??'modern',type:d.kind??(d.boss?5:air(d.k)?3:d.faction?4:vehicle(d.k)?2:1),
  hp,damage,period}
})
const basic=[],armed=[]
for(const d of enemies)(d.bomber?armed:basic)[d.k]=d
export const identify=(k,bomber=false)=>bomber?armed[k]:basic[k]
export const thresholds=[0,10,50,100,300]
const bossThresholds=[0,1,3,5,10]
export const goals=record=>record?.boss?bossThresholds:thresholds
export const stages=['发现','识别','分析','研究','精通']
export function level(record){
 const steps=goals(record)
 if(record)for(let i=steps.length-1;i>=0;i--)if(record.kills>=steps[i])return i
 return -1
}
const boostsByLevel=[0,0,0,3,5]
export const bonus=record=>boostsByLevel[level(record)]??0
export const discovered=p=>enemies.reduce((n,d)=>n+Number(!!p.intel?.records?.[d.id]),0)
export const milestones=[3,6,10]
export function claim(p,n){
 if(!milestones.includes(n)||discovered(p)<n||p.intel?.claimed?.[n])return false
 const claimed=p.intel.claimed??={}
 claimed[n]=true
 p.points+=1
 return true
}

// Account progress survives restoring a pre-wave save. Freeze research
// bonuses at launch, so crossing a threshold cannot change a volley.
export function intelSession(p,run){
 const data=p.intel??={}
 const records=data.records??={}
 const boosts=Object.create(null)
 for(const d of enemies)boosts[d.id]=1+bonus(records[d.id])/100
 return {
  encounter(e){
   const d=identify(e.k,e.bomber)
   if(!d||e.intelId)return
   const row=records[d.id]??={zone:run.zone,stage:run.stage,seen:0,kills:0}
   if(d.boss)row.boss=true
   row.seen++
   e.intelId=d.id
   e.researchScale=boosts[d.id]
  },
  defeat(e){
   if(e.hp>0||!e.intelId||e.counted||!records[e.intelId])return
   e.counted=true
   records[e.intelId].kills++
  }
 }
}
