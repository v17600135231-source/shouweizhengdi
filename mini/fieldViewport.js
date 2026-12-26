// The native canvas origin is the physical screen corner. HUD coordinates
// start inside the safe area, including any letterboxing on tablets.
export function fieldViewport(view,frame){
 function toHud(point){
  point[0]-=frame.x;point[1]-=frame.y
  return point
 }
 return {...view,
  draw(c,w,h,r,fight,select,density,frameMs,lanes,reinforcing,cinema,stats){
   c.save()
   try{
    c.translate(-frame.x,-frame.y)
    return view.draw(c,frame.width,frame.height,r,fight,select,density,frameMs,lanes,reinforcing,cinema,stats)
   }finally{c.restore()}
  },
  anchor:view.anchor&&((i,out)=>toHud(view.anchor(i,out))),
  screen:(u,feet,out)=>toHud(view.screen(u,feet,out)),
  pick:(x,y)=>view.pick(x+frame.x,y+frame.y),
  destination:(x,y)=>view.destination(x+frame.x,y+frame.y),
  coverage(c,i,radius,tint){
   c.save()
   try{
    c.translate(-frame.x,-frame.y)
    return view.coverage(c,i,radius,tint)
   }finally{c.restore()}
  }
 }
}
