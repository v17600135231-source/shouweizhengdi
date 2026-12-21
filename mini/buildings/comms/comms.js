// 通信中心
export default function comms({box,light,blue,aqua,red,pair,mast,cabin}){
  cabin(0,0,95,76,42,blue)
  for(const s of pair){
    mast(31*s,0,72,88,red)
    for(let j=0;j<3;j++)box(j===1?light:aqua,31*s,96+j*20,0,36-j*5,6,8)
  }
}

export function expand({box,steel,white,blue,cyan,pair,apron,tower,array,dish},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    array(s*80,66,14,blue,34); box(steel,s*80,27,14,13,49,16)
  }
  if(stage===4){
    dish(0,-67,107,white)
  }
  if(stage===5){
    tower(0,-83,139,cyan)
    array(0,170,-83,cyan,76)
  }
}
