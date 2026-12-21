// 航空浮台
export default function skydeck({box,steel,white,gold,aqua,red,pair,disk,rim,mast}){
  const y=74
  disk(steel,0,y/2+10,0,95,y-20);rim(0,y,0,146,aqua)
  for(const s of pair){
   box(white,s*20,y+13,0,10,3,61)
   for(const t of pair)rim(s*54,y-4,t*49,46,aqua)
  }
  box(white,0,y+13,0,42,3,10)
  mast(64,0,y+8,46,red);box(gold,51,y+48,0,28,11,4)
}

export function expand({box,blue,cyan,pair,apron,bay,tower,fin},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    fin(s*93,0,75,cyan)
  }
  if(stage===4){
    bay(0,-87,75,blue,76,22)
  }
  if(stage===5){
    tower(-73,-56,136,cyan)
    tower(73,-56,136,cyan)
    box(cyan,0,133,-56,115,8,12)
  }
}
