// 战地医院
export default function hospital({box,steel,white,red,pair,cabin,cross}){
  cabin(0,-10,119,78,53,white)
  cross(0,86,-10,red)
  for(const s of pair)box(steel,s*35,40,40,33,34,26)
}

export function expand({box,steel,white,red,pair,apron,bay,tower,dish},stage){
  if(stage===2)apron(white)
  if(stage===3)for(const s of pair){
    bay(s*83,0,45,white)
  }
  if(stage===4){
    dish(-55,-60,98,white)
    box(red,0,41,61,32,5,9)
    box(red,0,41,61,9,5,30)
    box(steel,0,29,61,36,18,32)
  }
  if(stage===5){
    tower(52,-50,123,red)
    box(steel,0,85,-40,21,23,12)
    box(white,0,114,-40,59,49,14)
    box(red,0,114,-31,34,11,4)
    box(red,0,114,-31,11,34,4)
  }
}
