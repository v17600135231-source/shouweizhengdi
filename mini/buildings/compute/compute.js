// 超算中心
export default function compute({box,dark,light,aqua,rim}){
  const color=aqua
  rim(0,26,0,130,color)
  for(let i=-2;i<=2;i++){
   const h=105-17*Math.abs(i)
   box(dark,24*i,40+h/2,0,20,h,72)
   for(let j=0;j<5;j++)box(color,24*i,h+31-j*8,37,13,3,3)
   box(light,24*i,h+40,0,19,4,66)
  }
}

export function expand({box,steel,blue,cyan,pair,apron,bay,array},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    bay(s*84,-3,99,blue)
  }
  if(stage===4){
    array(0,110,-71,cyan)
  }
  if(stage===5){
    for(const s of pair){
      box(steel,s*65,92,-42,21,177,32)
      for(const y of [124,141,158,175])box(cyan,s*65,y,-42,23,7,33)
    }
    box(blue,0,181,-42,152,12,33)
    box(cyan,0,188,-42,92,5,22)
  }
}
