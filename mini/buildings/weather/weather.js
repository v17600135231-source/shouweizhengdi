// 气象站
export default function weather({box,light,white,gold,red,pair,disk,mast,cabin}){
  cabin(0,0,95,76,42,white)
  mast(0,0,73,80,gold)
  box(light,0,141,0,87,4,5)
  for(const s of pair)disk(white,s*43,142,0,21,15)
  box(red,-19,120,0,37,12,6)
}

export function expand({box,tube,disk,steel,white,red,cyan,pair,apron,tower,array,dish},stage){
  if(stage===2)apron(white)
  if(stage===3)for(const s of pair){
    dish(s*81,4,80,white)
  }
  if(stage===4){
    array(0,87,-59,cyan)
  }
  if(stage===5){
    tower(-57,-58,121,cyan)
    box(steel,58,86,-58,11,159,11)
    for(const j of [-1,0,1])tube(white,58,152,-58,8,75,8,j*Math.PI/3)
    disk(red,58,175,-58,13,10)
  }
}
