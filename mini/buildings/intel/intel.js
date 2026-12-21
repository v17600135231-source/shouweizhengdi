// 情报分析室
export default function intel({tube,dark,steel,blue,aqua,red,disk,mast,cabin}){
  cabin(0,0,95,76,73,blue)
  const y=130
  disk(steel,0,y-25,0,26,49)
  tube(dark,0,y,0,100,12,100,.58);tube(blue,-4,y+6,0,96,7,96,.58)
  tube(aqua,-12,y+20,0,9,44,9,.58)
  mast(50,32,24,118,red)
}

export function expand({blue,violet,pair,apron,bay,tower,array},stage){
  if(stage===2)apron(blue)
  if(stage===3)for(const s of pair){
    bay(s*79,0,81,blue)
  }
  if(stage===4){
    array(0,90,-72,violet)
  }
  if(stage===5){
    tower(-76,-42,142,violet)
    tower(76,-42,142,violet)
  }
}
