// 车辆改装厂
export default function garageMod({box,light,gold,red,crane}){
  crane(gold,83)
  box(light,0,44,27,87,11,53);box(red,0,56,27,66,14,40)
}

export function expand({box,ink,steel,gold,cyan,pair,apron,stack,gantry},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    stack(s*85,8,63,gold,34)
  }
  if(stage===4){
    gantry(-51,122,steel,75)
  }
  if(stage===5){
    for(const s of pair){
      box(steel,s*63,93,37,14,109,15,s*.24)
      box(gold,s*42,148,37,37,13,19)
      box(ink,s*27,128,37,12,39,17)
      box(cyan,s*27,106,37,9,6,12)
    }
  }
}
