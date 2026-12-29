// Screen density is independent from the 3D workload and touch coordinates.
export function canvasRatio(width,height,dpr,native=false,desktop=false){
 const budget=desktop?(native?6200000:5200000):(native?3200000:2350000)
 return Math.min(dpr||1,desktop?2.5:3,Math.sqrt(budget/Math.max(1,width*height)))
}
export function renderScale(deviceRatio,width,height,quality=1){
 const limit=Math.sqrt(1450000/Math.max(1,width*height))
 return Math.min(deviceRatio,1.65,limit)*quality
}

// Keep thin outlines legible. Spread all tiers over the usable density range.
export function fieldDensity(width,height,density,quality,close=false,native=false,desktop=false){
 const closeBudget=desktop?5400000:(native?3100000:2350000)
 const normalBudget=desktop?4600000:(native?2600000:1700000)
 if(close){
  const limit=Math.sqrt(closeBudget/Math.max(1,width*height))
  const high=Math.min(limit,Math.max(1.55,density*1.18))
  // Avoid fractional upscaling on common 2x displays. Retain a cheaper
  // fallback tier when the native image already fills the pixel budget.
  const low=Math.min(high,Math.max(1.35,Math.min(density,limit*.90)))
  return high-(high-low)*Math.min(1,Math.max(0,(1-quality)/.36))
 }
 const ceiling=Math.min(density,Math.sqrt(normalBudget/Math.max(1,width*height)))
 const floor=Math.min(ceiling,Math.max(ceiling>=1.95?1.6:1.35,ceiling*.64))
 return ceiling-(ceiling-floor)*Math.min(1,Math.max(0,(1-quality)/.36))
}

export function qualityController(){
 let elapsed=0,frames=0,fastWindows=0,step=0,late=0,early=false,limited=false
 function reset(){elapsed=frames=fastWindows=late=0;early=false}
 function sample(ms){
  if(!(ms>0&&ms<=1000))return false
  // A single shader compile or dropped frame must not resize the framebuffer.
  elapsed+=Math.min(ms,100);frames++
  if(ms>26)late++
  const overloaded=frames>=8&&elapsed/frames>=60
  const sustained=frames>=30&&late>=frames*.8&&elapsed/frames>=30&&step===0
  if(elapsed<2400&&!overloaded){
   if(!sustained)return false
   step=1;early=true;fastWindows=0
   return true
  }
  // A pre-emptive drop already spent this window's adjustment.
  if(early){reset();return false}
  const mean=elapsed/frames,old=step
  const slow=mean>21.5||late>frames*.18
  fastWindows=mean<=20&&late<=frames*.03?fastWindows+1:0
  const sustainedLow=mean>=40&&late>=frames*.8
  elapsed=frames=late=0
  // One extra GPU-only tier after a full slow window at minimum detail.
  // Keep mesh LOD, touch scale and the HUD unchanged.
  if(step===3&&!limited&&sustainedLow){
   limited=true;fastWindows=0;return true
  }
  if(slow)step=Math.min(3,step+1)
  else if(fastWindows>=2){
   fastWindows=0
   if(limited){limited=false;return true}
   step=Math.max(0,step-1)
  }
  return step!==old
 }
 return {sample,reset,get limited(){return limited},get scale(){return 1-.12*step}}
}

// Same angular response at 30/60/120 Hz. Bound the first step after idle.
export function cameraBlend(ms){
 return 1-Math.pow(.78,Math.min(50,ms>0?ms:1000/60)*.06)
}

// Opt-in only. Fixed histogram, no per-frame sorting or growing arrays.
export function frameMeter(readHeap=()=>globalThis.performance?.memory?.usedJSHeapSize){
 const session=new Uint32Array(251)
 let frames=0,peak=0,nextSample=0
 function report(){
  if(!frames)return ''
  let p=0,sum=0
  while(p<250&&(sum+=session[p])<frames*.95)p++
  return frames+' 帧 · P95 '+(p===250?'250+':p)+' ms · JS 堆峰值 '+(peak?(peak/1048576).toFixed(1)+' MiB':'不可用')
 }
 const bins=new Uint16Array(251)
 let last=0,total=0,n=0,long=0,summary=''
 function suspend(){bins.fill(0);last=total=n=long=0;summary=''}
 function reset(){suspend();session.fill(0);frames=peak=nextSample=0}
 function sample(now){
  const ms=now-last,skip=!last||ms<=0
  last=now
  if(skip)return summary
  const bin=Math.min(250,Math.round(ms))
  bins[bin]++;session[bin]++;frames++
  if(now>=nextSample){
   nextSample=now+500
   try{
    const bytes=readHeap()
    if(Number.isFinite(bytes)&&bytes>peak)peak=bytes
   }catch{nextSample=Infinity}
  }
  total+=ms;n++
  if(ms>=50)long++
  if(total>=2000){
   let p=0,count=0
   while(p<250&&(count+=bins[p])<n*.95)p++
   summary=Math.round(n*1000/total)+' FPS   P95 '+(p===250?'250+':p)+' ms   ≥50 ms '+long
   total=n=long=0;bins.fill(0)
  }
  return summary
 }
 return {sample,reset,suspend,report}
}
