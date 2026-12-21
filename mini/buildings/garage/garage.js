// 前线车库
export default function garage({box,dark,light,blue,gold,pair,rim,cabin}){
  cabin(0,-9,119,83,51,blue)
  box(dark,0,47,37,84,48,7)
  for(let i=0;i<4;i++)box(light,0,67-i*8,42,76,3,3)
  for(const s of pair)box(gold,s*48,47,39,6,44,5)
  rim(0,84,0,38,gold)
}

export function expand({box,steel,white,blue,gold,cyan,pair,apron,bay,array,gantry},stage){
  if(stage===2)apron(blue)
  if(stage===3)for(const s of pair){
    bay(s*85,0,58,blue)
  }
  if(stage===4){
    array(0,105,-30,white)
  }
  if(stage===5){
    gantry(47,105,blue,73)
    box(gold,0,105,58,62,8,4)
    for(const s of pair){
      box(steel,s*42,90,29,39,13,59)
      box(blue,s*42,100,29,42,9,61)
      box(cyan,s*42,93,60,31,5,4)
    }
  }
}
