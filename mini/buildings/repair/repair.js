// 维修站
export default function repair({box,steel,blue,white,gold,pair,mast,cabin,cross}){
  cabin(0,-10,119,78,53,blue)
  cross(0,86,-10,white)
  for(const s of pair)box(steel,s*35,40,40,33,34,26)
  mast(49,-6,83,46,gold)
}

export function expand({box,steel,blue,gold,pair,apron,bay,array,gantry},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    bay(s*84,1,48,steel)
  }
  if(stage===4){
    array(0,88,-60,gold)
  }
  if(stage===5){
    gantry(-22,143,blue)
    box(gold,-20,116,-22,12,35,14)
    box(gold,-12,101,-22,24,9,14)
  }
}
