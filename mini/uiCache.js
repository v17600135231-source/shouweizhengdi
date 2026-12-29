// One atlas per layout. Keep a transparent pixel between cells for linear sampling.
// Painters use the same logical coordinates on the screen and in an atlas.
export function uiCache(create,screen,target,origin,budget=8*1024*1024){
 const sheets=new Map()
 let bytes=0,d=1,frame=0,disabled=false,lowMemory=false
 function release(name){
  if(name===undefined){
   for(const key of sheets.keys())release(key)
   return
  }
  const sheet=sheets.get(name)
  if(!sheet)return
  sheets.delete(name)
  bytes-=sheet.bytes
  sheet.canvas.width=sheet.canvas.height=1
 }
 function allocate(name,w,h,cols,rows){
  const width=w*cols,height=h*rows,size=width*height*4
  if(size>budget||width>4096||height>4096)return
  if(bytes+size>budget){
   for(const [key,s] of sheets){
    if(s.frame===frame)continue
    release(key)
    if(bytes+size<=budget)break
   }
   if(bytes+size>budget)return
  }
  const canvas=create()
  const ctx=canvas?.getContext('2d')
  if(!ctx?.setTransform||canvas===screen||ctx===target){
   disabled=true
   return
  }
  canvas.width=width;canvas.height=height
  ctx.imageSmoothingQuality='high'
  const sheet={canvas,ctx,w,h,cols,rows,bytes:size,slots:new Map(),frame}
  sheets.set(name,sheet)
  bytes+=size
  return sheet
 }
 function draw(name,key,x,y,width,height,cols,rows,paint){
  if(disabled||lowMemory)return paint(target)
  const w=Math.ceil(width*d)+2,h=Math.ceil(height*d)+2
  let sheet=sheets.get(name)
  if(sheet&&(sheet.w!==w||sheet.h!==h||sheet.cols!==cols||sheet.rows!==rows)){
   release(name);sheet=null
  }
  try{
   sheet??=allocate(name,w,h,cols,rows)
   if(sheet){
    sheet.frame=frame
    const {ctx,canvas,slots}=sheet
    let slot=slots.get(key)
    if(!slot){
     if(slots.size<cols*rows){
      slot={sx:(slots.size%cols)*w+1,sy:Math.floor(slots.size/cols)*h+1}
     }else{
      for(const candidate of slots.values()){
       if(!slot||candidate.frame<slot.frame)slot=candidate
      }
      if(slot.frame===frame)return paint(target)
      slots.delete(slot.key)
     }
     const {sx,sy}=slot
     ctx.save()
     try{
      ctx.setTransform(1,0,0,1,0,0)
      ctx.clearRect(sx-1,sy-1,w,h)
      ctx.beginPath();ctx.rect(sx,sy,w-2,h-2);ctx.clip()
      ctx.setTransform(d,0,0,d,sx-x*d,sy-y*d)
      paint(ctx)
     }finally{ctx.restore()}
     slot.key=key
     slots.set(key,slot)
    }
    slot.frame=frame
    const left=Math.round((x+origin.x)*d)/d-origin.x
    const top=Math.round((y+origin.y)*d)/d-origin.y
    target.drawImage(canvas,slot.sx,slot.sy,w-2,h-2,left,top,(w-2)/d,(h-2)/d)
    return
   }
  }catch{
   // Some mini-game runtimes expose a partial offscreen Canvas API.
   disabled=true
   release()
  }
  paint(target)
 }
 function has(name,key){
  return !!sheets.get(name)?.slots.has(key)
 }
 function prime(name,key,x,y,width,height,cols,rows,paint){
  if(disabled||lowMemory)return false
  const w=Math.ceil(width*d)+2,h=Math.ceil(height*d)+2
  const sheet=sheets.get(name)
  if(!sheet||sheet.w!==w||sheet.h!==h||sheet.cols!==cols||sheet.rows!==rows)return false
  const {ctx,slots}=sheet
  if(slots.has(key))return false
  let slot
  if(slots.size<cols*rows){
   slot={sx:(slots.size%cols)*w+1,sy:Math.floor(slots.size/cols)*h+1}
  }else{
   for(const candidate of slots.values()){
    if(!slot||candidate.frame<slot.frame)slot=candidate
   }
   if(!slot||slot.frame>=frame-1)return false
   slots.delete(slot.key)
  }
  const {sx,sy}=slot
  ctx.save()
  try{
   ctx.setTransform(1,0,0,1,0,0)
   ctx.clearRect(sx-1,sy-1,w,h)
   ctx.beginPath();ctx.rect(sx,sy,w-2,h-2);ctx.clip()
   ctx.setTransform(d,0,0,d,sx-x*d,sy-y*d)
   paint(ctx)
  }catch{
   disabled=true
   release()
   return false
  }finally{ctx.restore()}
  slot.key=key
  slot.frame=frame-1
  slots.set(key,slot)
  return true
 }
 return {draw,has,prime,release,get bytes(){return bytes},
  suspend(){lowMemory=true;release()},
  resume(){lowMemory=false},
  beginFrame(density){
   if(density!==d){release();d=density}
   frame++
  },
  reset(names){
   if(!names){for(const sheet of sheets.values())sheet.slots.clear();return}
   for(const name of names)sheets.get(name)?.slots.clear()
  }
 }
}
