// 消防站
export default function fire({tube,steel,red,pair,disk,rim,cabin}){
  cabin(0,-10,119,78,53,red)
  for(const s of pair){
   disk(steel,s*30,50,45,24,51)
   tube(red,s*30,79,37,17,43,17,Math.PI/2)
  }
  rim(0,85,0,48,red);tube(steel,18,110,0,13,70,13,-1.17)
}

export function expand({box,red,pair,apron,stack,tower,array},stage){
  if(stage===2)apron(red)
  if(stage===3)for(const s of pair){
    stack(s*87,6,86,red,35)
  }
  if(stage===4){
    array(0,83,-57,red)
  }
  if(stage===5){
    tower(-65,-43,128,red)
    tower(65,-43,128,red)
    box(red,0,119,-43,109,11,14)
  }
}
