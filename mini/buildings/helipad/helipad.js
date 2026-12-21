// 直升机坪
export default function helipad({box,steel,white,gold,red,pair,disk,rim,mast}){
  const y=34
  disk(steel,0,y/2+10,0,95,y-20);rim(0,y,0,146,gold)
  for(const s of pair){
   box(white,s*20,y+13,0,10,3,61)
   for(const t of pair)rim(s*54,y-4,t*49,14,gold)
  }
  box(white,0,y+13,0,42,3,10)
  mast(64,0,y+8,46,red);box(gold,51,y+48,0,28,11,4)
}

export function expand({steel,white,gold,pair,apron,bay,stack,tower,dish},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    stack(s*88,-28,36,gold,24)
  }
  if(stage===4){
    bay(0,-84,42,steel,84,23)
  }
  if(stage===5){
    tower(-72,-42,95,gold)
    dish(42,-76,81,white)
  }
}
