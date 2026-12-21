// 变电站
export default function substation({dark,steel,light,gold,disk,mast,cabin}){
  const cells=2
  cabin(0,-34,106,38,45,steel)
  for(let i=0;i<cells;i++){
   const x=(i-(cells-1)/2)*120/cells,h=100,d=cells===3?34:45
   disk(dark,x,h/2+21,19,d,h)
   for(let j=0;j<4;j++)disk(j%2?light:gold,x,35+j*h/5,19,d+4,8)
   disk(steel,x,h+22,19,d+2,9)
   mast(x,19,h+25,36,gold)
  }
}

export function expand({disk,steel,cyan,pair,apron,array,gantry,fin},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    fin(s*84,0,98,cyan)
  }
  if(stage===4){
    array(0,97,-41,cyan)
  }
  if(stage===5){
    gantry(-56,132,steel,69)
    for(const j of [-2,-1,0,1,2])disk(cyan,j*25,151,-56,14,28)
  }
}
