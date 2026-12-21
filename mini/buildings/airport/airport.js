// 机场
export default function airport({box,tube,steel,blue,cyan,roof,gold,white,ink}){
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6
   tube(j%2?cyan:gold,Math.cos(a)*74,26,Math.sin(a)*74,6,6,6)
  }
  box(steel,61,37,-42,26,43,35)
  for(let j=0;j<4;j++)box(white,61,23+j*9,-23,23,4,3)
  tube(ink,-54,127,-47,30,4,30,.35)
  tube(cyan,-54,132,-47,7,9,7)
  tube(ink,63,54,39,3,72,3);box(gold,48,83,39,32,9,8,.18)
  tube(ink,0,18,0,161,5,161);tube(white,0,21,0,119,2,119);tube(steel,0,23,0,108,2,108)
  for(const s of [-1,1])box(white,s*20,25,0,9,2,64)
  box(white,0,25,0,42,2,9)
  box(blue,-54,48,-47,32,66,32);box(ink,-54,87,-47,46,20,46)
  box(cyan,-54,89,-47,47,8,47);box(roof,-54,101,-47,51,7,51)
  tube(gold,-54,114,-47,5,22,5)
}

export function expand({box,ink,blue,gold,cyan,pair,apron,bay,tower,array},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    bay(s*91,5,29,blue,27,88)
  }
  if(stage===4){
    array(57,81,-43,gold,40)
  }
  if(stage===5){
    tower(30,-85,118,cyan)
    box(ink,-10,104,-85,64,9,16)
    box(gold,-40,111,-85,9,9,9)
  }
}
