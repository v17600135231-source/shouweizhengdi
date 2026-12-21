// 回收站
export default function recycler({gold,green,pair,disk,crate,crane}){
  crane(gold,111)
  for(const s of pair)crate(s*21,36,37,green)
  disk(gold,4,89,-10,34,10)
}

export function expand({box,steel,green,gold,pair,apron,bay,stack},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    bay(s*87,17,49,steel)
  }
  if(stage===4){
    stack(0,-68,94,green,41)
  }
  if(stage===5){
    for(const s of pair){
      box(green,s*34,115,-62,17,79,48,s*.53)
      box(gold,s*47,149,-62,22,9,54)
    }
    box(steel,0,90,-62,54,37,44)
  }
}
