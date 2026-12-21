// 折跃中继站
export default function warp({box,steel,light,violet,pair,disk,rim}){
  const color=violet
  rim(0,26,0,130,color)
  for(const s of pair){
   box(steel,s*48,84,0,23,94,43,s*.15)
   box(color,s*35,87,0,7,84,44,s*.15)
   box(light,s*43,130,0,31,13,49)
  }
  disk(color,0,43,0,49,6)
}

export function expand({box,disk,steel,violet,pair,apron,stack,fin},stage){
  if(stage===2)apron(violet)
  if(stage===3)for(const s of pair){
    fin(s*84,0,120,violet)
  }
  if(stage===4){
    stack(0,-67,81,violet,40)
  }
  if(stage===5){
    box(steel,0,144,0,122,19,43)
    box(violet,0,144,23,91,8,5)
    disk(violet,0,161,0,33,16)
  }
}
