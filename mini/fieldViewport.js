// The native canvas origin is the physical screen corner. HUD coordinates
// start inside the safe area, including any letterboxing on tablets.
export function fieldViewport(view,frame){
 function toHud(point){
  point[0]-=frame.x;point[1]-=frame.y
  return point
 }
 function translated(c,paint){
  c.save()
  try{
   c.translate(-frame.x,-frame.y)
   return paint()
  }finally{c.restore()}
 }
 return {...view,
  draw:(c,w,h,...args)=>translated(c,()=>view.draw(c,frame.width,frame.height,...args)),
  anchor:view.anchor&&((i)=>toHud(view.anchor(i))),
  screen:(u,feet,out)=>toHud(view.screen(u,feet,out)),
  pick:(x,y)=>view.pick(x+frame.x,y+frame.y),
  destination:(x,y)=>view.destination(x+frame.x,y+frame.y),
  coverage:(c,...args)=>translated(c,()=>view.coverage(c,...args))
 }
}
