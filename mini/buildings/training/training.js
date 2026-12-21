// 训练中心
export default function training({box,dark,light,white,gold,red,green,pair,disk,cabin}){
  cabin(0,-9,119,83,51,green)
  box(dark,0,47,37,84,48,7)
  for(let i=0;i<4;i++)box(light,0,67-i*8,42,76,3,3)
  for(const s of pair)box(gold,s*48,47,39,6,44,5)
  for(const s of pair){disk(white,s*31,84,0,44,5);disk(red,s*31,88,0,23,5)}
}

export function expand({disk,white,red,green,pair,apron,bay,array,gantry},stage){
  if(stage===2)apron(green)
  if(stage===3)for(const s of pair){
    bay(s*84,-9,38,green)
  }
  if(stage===4){
    array(0,109,-40,red)
  }
  if(stage===5){
    gantry(-55,116,green)
    disk(white,0,133,-55,50,16)
    disk(red,0,144,-55,28,7)
  }
}
