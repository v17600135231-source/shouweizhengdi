import {bosses,invader} from '../battle/enemies/catalog.js'
import {waveDirections} from './battleTempo.js'

// Keep only the current and next formations, including their radar directions.
export function endlessWaves(data){
 const slots=[]
 return i=>{
  const slot=i%2
  if(slots[slot]?.index===i)return slots[slot]
  const n=i+1,[axes,army]=data.attack[i%data.attack.length]
  const units=army.filter(k=>!invader[k]?.boss)
  const size=units.length
  const extra=Math.min(15,Math.floor(i/4))
  if(size)for(let j=0;j<extra;j++)units.push(units[(i+j)%size])
  if(n%5===0)units.splice(2,0,bosses[(n/5-1)%bosses.length].k)
  const attack=[axes.map(a=>(a+Math.floor(i/data.attack.length)*3)%8),units]
  return slots[slot]={index:i,attack,directions:waveDirections(attack)}
 }
}
export function recordEndless(p,b){
 if(!b?.r.endless||b.paid)return
 b.paid=true
 const score={waves:b.clearedWaves,kills:b.kills,seconds:Math.round(b.time*10)/10}
 if(!score.waves&&!score.kills)return {...score,place:0}
 const id=b.r.mission.version
 const records=p.endlessScores??={}
 const rows=records[id]??=[]
 rows.push(score)
 rows.sort((a,b)=>b.waves-a.waves||b.kills-a.kills||a.seconds-b.seconds)
 const place=rows.indexOf(score)+1
 if(rows.length>50)rows.length=50
 return {...score,place:place>50?0:place}
}
