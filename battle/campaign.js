import config from './season.json' with {type:'json'}
import {waves} from './defense.js'
const themes=[
 [0xf3cf9f,0xffe4bc,0xb7abb0,0,0,0,0x43583a],
 [0xffd7a3,0xffd295,0xc78758,31,9,-14,0x947142],
 [0xdceeff,0xe9f9ff,0xb9daf6,34,64,120,0x88a7b7],
 [0xaedfc8,0xc9ffe8,0x589487,-55,-6,12,0x1a674f],
 [0xf49770,0xff9e63,0xa85243,-48,-70,-50,0x583837],
 [0x879bcc,0xa6bbff,0x7183ab,-43,1,95,0x47597b],
 [0xffde96,0xffe299,0xcb9870,16,9,-30,0xb48130],
 [0xdbc0ff,0xefcdff,0xa58aba,-15,-21,67,0x745887]
]
export function chapter(id){
 const override=config.overrides[id+1]??{}
 const theme=override.theme??id%themes.length
 const seed=override.seed??config.seed+id*7919
 let state=seed
 const rand=()=>((state=state*16807%2147483647)/2147483647)
 const pick=list=>list[Math.floor(rand()*list.length)]
 const attack=[],stages=[]
 const counts=override.waveCounts??config.waveCounts
 for(const [i,count] of counts.entries()){
  const start=attack.length
  for(let j=0;j<count;j++){
   const last=j===count-1&&i===counts.length-1
   const difficulty=(i+j/count)/counts.length
   const tier=last?7:Math.min(6,Math.floor(difficulty*7+id*.04))
   const [axes,base]=waves[tier],shift=Math.floor(rand()*8)
   const army=[...base]
   const extras=Math.min(9,Math.floor(id*.36+rand()*2))
   for(let n=0;n<extras;n++)army.push(pick(base))
   if(id&&i>0){
    const specialty=[10,11,12,8,9,13,14,16][theme]
    army.push(specialty)
   }
   attack.push([axes.map(a=>(a+shift)%8),army])
  }
  stages.push({start,end:attack.length,count})
 }
 return {id,seed,theme,palette:themes[theme],name:override.name??config.regions[theme]+' · '+config.campaigns[Math.floor(id/8)%config.campaigns.length],
  attack,stages,cash:override.cash??960+Math.min(id,12)*30,health:override.health??1+id*.044}
}
