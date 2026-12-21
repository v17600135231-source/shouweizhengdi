// 信号中继站
export default function relay({box,light,blue,aqua,red,mast,cabin}){
  cabin(0,0,95,76,42,blue)
  for(const s of [0]){
    mast(31*s,0,72,88,red)
    for(let j=0;j<3;j++)box(j===1?light:aqua,31*s,96+j*20,0,36-j*5,6,8)
  }
}

export function expand({white,blue,cyan,pair,apron,array,dish,fin},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    fin(s*83,0,94,blue)
  }
  if(stage===4){
    array(0,83,-70,cyan)
  }
  if(stage===5){
    dish(-65,-52,130,white,58)
    dish(65,-52,130,white,58)
  }
}
