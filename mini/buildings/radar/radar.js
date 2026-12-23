// 雷达站
export default function radar({tube,dark,steel,blue,white,aqua,disk,cabin,part}){
  const y=106
  if(part!=='dish'){
   cabin(0,0,95,76,42,blue)
   disk(steel,0,y-25,0,26,49)
  }
  if(part==='stand')return
  tube(dark,0,y,0,100,12,100,.58);tube(white,-4,y+6,0,96,7,96,.58)
  tube(aqua,-12,y+20,0,9,44,9,.58)
}

export function expand({blue,cyan,pair,apron,tower,array,dish},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    dish(s*81,0,79,cyan,53)
  }
  if(stage===4){
    array(0,68,-71,blue)
  }
  if(stage===5){
    tower(-58,-63,135,cyan)
    array(0,145,-63,cyan,74)
    tower(58,-63,135,cyan)
  }
}
