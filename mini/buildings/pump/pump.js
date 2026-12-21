// 排水泵站
export default function pump({tube,steel,blue,aqua,pair,disk,rim,cabin}){
  cabin(0,-10,119,78,53,blue)
  for(const s of pair){
   disk(steel,s*30,50,45,24,51)
   tube(aqua,s*30,79,37,17,43,17,Math.PI/2)
  }
  rim(0,84,-15,55,aqua)
}

export function expand({disk,steel,blue,cyan,pair,apron,stack,array,gantry},stage){
  if(stage===2)apron(blue)
  if(stage===3)for(const s of pair){
    stack(s*86,3,69,cyan,36)
  }
  if(stage===4){
    array(0,93,-59,blue)
  }
  if(stage===5){
    gantry(-56,122,cyan,65)
    disk(steel,0,136,-56,49,21)
    disk(cyan,0,149,-56,36,6)
  }
}
