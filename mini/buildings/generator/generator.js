// 发电站
export default function generator({box,dark,steel,light,gold,disk,cabin}){
  const cells=2
  cabin(0,-34,106,38,45,steel)
  for(let i=0;i<cells;i++){
   const x=(i-(cells-1)/2)*120/cells,h=100,d=cells===3?34:45
   disk(dark,x,h/2+21,19,d,h)
   for(let j=0;j<4;j++)disk(j%2?light:gold,x,35+j*h/5,19,d+4,8)
   disk(steel,x,h+22,19,d+2,9)
  }
  box(gold,0,133,19,74,9,9)
}

export function expand({box,steel,red,gold,pair,apron,stack,array},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    stack(s*80,14,92,gold)
  }
  if(stage===4){
    array(0,94,-46,gold)
  }
  if(stage===5){
    stack(-51,-67,152,red,23)
    stack(51,-67,152,red,23)
    box(steel,0,94,-67,106,12,14)
  }
}
