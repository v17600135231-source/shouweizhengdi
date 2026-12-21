// 备用机房
export default function backup({dark,steel,light,gold,red,green,disk,mast,cabin}){
  const cells=2
  cabin(0,-34,106,38,45,green)
  for(let i=0;i<cells;i++){
   const x=(i-(cells-1)/2)*120/cells,h=56,d=cells===3?34:45
   disk(dark,x,h/2+21,19,d,h)
   for(let j=0;j<4;j++)disk(j%2?light:gold,x,35+j*h/5,19,d+4,8)
   disk(steel,x,h+22,19,d+2,9)
  }
  mast(53,-22,60,48,red)
}

export function expand({green,gold,pair,apron,bay,stack,array,gantry},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    bay(s*80,9,53,green)
  }
  if(stage===4){
    stack(-21,-75,90,gold)
  }
  if(stage===5){
    gantry(-37,128,green)
    array(0,148,-37,gold,56)
  }
}
