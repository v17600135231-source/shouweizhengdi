// 桥梁控制室
export default function bridge({box,dark,light,blue,gold,red,pair,cabin}){
  cabin(0,-9,119,83,51,blue)
  box(dark,0,47,37,84,48,7)
  for(let i=0;i<4;i++)box(light,0,67-i*8,42,76,3,3)
  for(const s of pair)box(gold,s*48,47,39,6,44,5)
  for(const s of pair)box(red,s*38,103,25,8,61,9,s*.42)
}

export function expand({box,steel,white,blue,red,gold,pair,apron,tower,gantry},stage){
  if(stage===2)apron(red)
  if(stage===3)for(const s of pair){
    tower(s*86,-21,66,gold)
  }
  if(stage===4){
    gantry(-55,95,steel,46)
  }
  if(stage===5){
    for(const s of pair){
      box(blue,s*72,89,-54,15,173,16)
      box(white,s*72,177,-54,17,8,18)
      box(gold,s*39,132,-54,93,6,7,s*.74)
      box(steel,s*50,124,-54,67,4,6,s*.95)
    }
  }
}
