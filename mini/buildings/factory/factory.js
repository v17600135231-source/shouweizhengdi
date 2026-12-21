// 战车工厂
export default function factory({box,tube,steel,blue,roof,gold,ink}){
  box(steel,0,48,0,134,64,102);box(blue,0,82,0,141,10,108)
  for(const s of [-1,1]){
   for(let j=0;j<4;j++)box(roof,s*69,50,j*25-38,6,64,6)
   box(ink,s*33,88,18,54,5,39)
   for(let j=0;j<6;j++)box(roof,s*33,93,j*6+3,46,6,3)
   tube(gold,s*38,113,-28,21,8,21);tube(ink,s*38,128,-28,16,5,16)
   box(ink,s*32,43,52,52,49,5);box(gold,s*32,70,55,52,5,3)
   tube(ink,s*38,100,-28,20,56,20);tube(roof,s*38,122,-28,22,8,22)
   for(let j=0;j<5;j++)box(roof,s*32,25+j*8,55,46,2,2)
  }
}

export function expand({box,ink,steel,gold,pair,apron,bay,stack,gantry},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    bay(s*91,5,71,steel)
  }
  if(stage===4){
    stack(-38,-64,124,gold,19)
    stack(38,-64,124,gold,19)
  }
  if(stage===5){
    gantry(19,151,gold,94)
    box(ink,18,132,19,35,23,23)
    box(gold,18,116,19,12,18,11)
  }
}
