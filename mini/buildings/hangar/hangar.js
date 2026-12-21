// 航空维修库
export default function hangar({box,dark,light,blue,gold,pair,cabin}){
  cabin(0,-9,119,83,75,blue)
  box(dark,0,47,37,84,48,7)
  for(let i=0;i<4;i++)box(light,0,67-i*8,42,76,3,3)
  for(const s of pair)box(gold,s*48,47,39,6,44,5)
  for(let j=-2;j<=2;j++)box(light,24*j,114-4*j*j,-9,23,7,85)
}

export function expand({box,ink,steel,white,blue,gold,pair,apron,bay,gantry},stage){
  if(stage===2)apron(blue)
  if(stage===3)for(const s of pair){
    bay(s*87,-8,69,blue)
  }
  if(stage===4){
    gantry(-56,107,gold)
  }
  if(stage===5){
    for(const s of pair){
      box(steel,s*76,88,27,17,93,17)
      box(blue,s*38,143,27,86,12,39,-s*.25)
      box(white,s*38,149,27,64,4,32,-s*.25)
      box(gold,s*32,155,27,12,5,33,-s*.25)
    }
    box(ink,0,157,27,26,13,41)
  }
}
