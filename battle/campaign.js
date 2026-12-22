import {invaders,bosses,elites,reinforcements} from './enemies/catalog.js'
import {defaults,seasonId,zones,perRegion,stageCounts} from './season.js'
import {waves} from './defense.js'
export function chapter(id,config=defaults){
 if(!Number.isInteger(id)||id<0||id>=zones.length)throw RangeError('无效战区')
 const extended=id>=12,region=Math.floor(id/perRegion)
 const level=extended?11+(id-11)*.048:id
 const override=config.overrides[id+1]??{}
 const theme=override.theme??(extended?[1,3,2,5,3,6,7,4,2,5,4,7,6,5,7][region]:id%8)
 const seed=override.seed??(config.seed-1+id*7919)%2147483646+1
 let state=seed
 const rand=()=>((state=state*16807%2147483647)/2147483647)
 const pick=list=>list[Math.floor(rand()*list.length)]
 const attack=[],stages=[]
 const pool=invaders.filter(d=>d.zone<=id+1)
 const choices=elites.filter(d=>d.zone<=id+1)
 // Region decks rotate independently of the seeded direction stream.
 const family=([0,0,3,1,2,0,5,1,4,3,1,2][id]??[0,2,3,4,1,5][region%6])
 const pair=[[22,54],[55,56],[57,58],[59,60],[21,61],[62,63]][family]
 const roster=bosses.filter(d=>pair.includes(d.k))
 let previous
 const counts=stageCounts(config,id)
 for(const [i,count] of counts.entries()){
  const start=attack.length
  for(let j=0;j<count;j++){
   const last=j===count-1&&i===counts.length-1
   const difficulty=(i+j/count)/counts.length
   const tier=last?7:Math.min(6,Math.floor(difficulty*7+level*.04))
   const [axes,base]=waves[tier],shift=Math.floor(rand()*8)
   const army=[...base]
   const extras=Math.min(9,Math.floor(level*.36+rand()*2))
   for(let n=0;n<extras;n++)army.push(pick(base))
   if((id||override.specialty!=null)&&i>0){
    const specialty=override.specialty??[10,11,12,8,9,13,14,16][theme]
    army.push(specialty)
   }
   // Substitute a single slot without changing wave size, bomber parity or RNG.
   if(j===count-1){
    if(pool.length)army[army.length-1]=pool[(pool.length-1+i+(extended?id:0))%pool.length].k
   }
   if(j===count-2){
    const elite='elite' in override?choices.find(e=>e.id===override.elite):
     choices[choices.length-1-(extended?i+id:i)%Math.max(1,choices.length)]
    if(elite)army[army.length-1]=elite.k
   }
   // Keep the first scout, last specialist and original wave size.
   if(j>0&&j%2===1&&army.length>=3){
    const slot=(i+Math.floor(j/2)+id)%4
    army[1]=reinforcements[family*4+slot].k
   }
   // Rotate the screened rear pair without changing scout, specialist,
   // elite, aircraft parity or the number of attackers.
   if(j>0&&army.length>=6){
    const pair=[[10,6],[6,8],[8,10]][(i+j+id)%3]
    let slot=0
    for(let n=2;n<army.length-1&&slot<2;n++){
     if(army[n]===6||army[n]===8||army[n]===10)army[n]=pair[slot++]
    }
   }
   // Keep the full escort, including the specialist in the last slot.
   const final=j===count-1
   if((final||(j+1)%5===0)&&bosses.length){
    const fixed=last&&override.boss?bosses.find(d=>d.id===override.boss):
     last&&!extended?bosses.find(d=>d.zones.includes(id+1)):null
    const rotation=roster.length?roster:bosses
    let boss=fixed??rotation[(id+i+Math.floor(j/5))%rotation.length]
    if(!fixed&&boss===previous)boss=rotation.find(d=>d!==previous)??boss
    previous=boss
    army.splice(2,0,boss.k)
   }
   attack.push([axes.map(a=>(a+shift)%8),army])
  }
  stages.push({start,end:attack.length,count})
 }
 return {bossSchedule:1,id,seed,theme,lighting:extended||override.theme!=null?theme:null,version:seasonId(config),name:zones[id],
  attack,stages,cash:override.cash??960+Math.min(id,12)*30,health:override.health??1+level*.044}
}
