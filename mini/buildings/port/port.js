// 港口调度台
export default function port({blue,white,pair,cabin,crate,crane}){
  crane(blue,111)
  for(const s of pair)crate(s*21,36,37,blue)
  cabin(53,-14,30,35,62,white)
}

export function expand({box,ink,steel,white,blue,red,gold,pair,apron,bay,tower},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    bay(s*87,12,40,blue)
  }
  if(stage===4){
    tower(-62,-48,102,gold)
  }
  if(stage===5){
    box(steel,61,95,-51,16,184,17)
    box(gold,-4,165,-51,174,14,15,-.09)
    box(blue,65,178,-51,42,23,31)
    box(ink,-48,137,-51,4,53,5)
    box(ink,-16,135,-51,4,53,5)
    box(red,-32,102,-51,56,29,28)
    for(const s of pair)box(white,-32+s*19,102,-36,5,27,3)
  }
}
