// Independent of simulation time. Adjust only the 3D buffer, not text or pointer coordinates.
export function renderScale(deviceRatio,width,height,quality=1){
 const limit=Math.sqrt(1450000/Math.max(1,width*height))
 return Math.min(deviceRatio,1.65,limit)*quality
}

export function qualityController(){
 let elapsed=0,frames=0,fastWindows=0,step=0
 function reset(){elapsed=frames=fastWindows=0}
 function sample(ms){
  if(ms<=0||ms>250)return false
  elapsed+=ms;frames++
  if(elapsed<2400)return false
  const mean=elapsed/frames,old=step
  elapsed=frames=0
  fastWindows=mean<23?fastWindows+1:0
  if(mean>36)step=Math.min(3,step+1)
  else if(fastWindows>=2){step=Math.max(0,step-1);fastWindows=0}
  return step!==old
 }
 return {sample,reset,get scale(){return 1-.12*step}}
}


// Both mobile canvases share a single physical pixel budget. Never upscale
// a smaller 3D frame into a higher-resolution 2D canvas.
export function canvasRatio(width,height,dpr){
 return Math.min(dpr||1,3,Math.sqrt(2350000/(width*height)))
}
