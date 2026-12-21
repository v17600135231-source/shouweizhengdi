// 蓄能站
export default function battery({dark,steel,light,aqua,disk,cabin}){
  const cells=3
  cabin(0,-34,106,38,45,steel)
  for(let i=0;i<cells;i++){
   const x=(i-(cells-1)/2)*120/cells,h=100,d=cells===3?34:45
   disk(dark,x,h/2+21,19,d,h)
   for(let j=0;j<4;j++)disk(j%2?light:aqua,x,35+j*h/5,19,d+4,8)
   disk(steel,x,h+22,19,d+2,9)
  }
}

export function expand({box,blue,cyan,pair,apron,stack,array,gantry},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    stack(s*86,0,114,cyan,34)
  }
  if(stage===4){
    array(0,95,-56,cyan)
  }
  if(stage===5){
    gantry(-31,149,blue)
    box(cyan,0,149,-20,98,6,3)
  }
}
