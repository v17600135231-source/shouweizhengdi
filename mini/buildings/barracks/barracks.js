// 兵工厂
export default function barracks({box,steel,blue,cyan,roof,gold,white,ink}){
  box(blue,0,42,0,125,52,96)
  for(const a of [-1,1]){
   box(steel,a*60,43,0,9,56,103)
   for(let j=-1;j<=1;j++){
    box(ink,a*65,48,26*j,4,23,20);box(cyan,a*68,48,26*j,3,15,14)
    box(steel,a*(14+j*13+20),78-j*4,0,3,12,110)
   }
   box(gold,a*23,41,53,4,42,6)
  }
  box(ink,0,90,0,11,6,114)
  box(steel,0,66,57,64,5,20)
  for(let j=0;j<3;j++)box(roof,0,19+j*5,76-j*8,46,5,9)
  for(const s of [-1,1])box(roof,s*32,77,0,72,9,107,-s*.31)
  box(ink,0,39,50,38,47,6)
  for(const s of [-1,1])box(cyan,s*43,48,49,22,12,5)
  box(white,0,74,56,34,8,4);box(white,0,74,56,8,32,4)
}

export function expand({box,steel,white,blue,cyan,pair,apron,bay,tower,array},stage){
  if(stage===2)apron(blue)
  if(stage===3)for(const s of pair){
    bay(s*87,0,55,blue)
  }
  if(stage===4){
    array(0,111,-30,cyan)
    for(const s of pair){
      box(steel,s*46,90,37,5,63,6)
      box(blue,s*36,116,37,23,17,5)
      box(white,s*36,116,40,7,7,3,.785)
    }
  }
  if(stage===5){
    tower(-79,-50,124,cyan)
    tower(79,-50,124,cyan)
    box(blue,0,129,-50,127,13,13)
  }
}
