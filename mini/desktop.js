// Desktop (WeChat PC Windows/macOS & desktop browsers) detection and mouse/keyboard bridge.

export function isDesktop(api){
 if(!api)return false
 if(api.isDesktop!=null)return !!api.isDesktop
 const info=api.getDeviceInfo?.()||api.getSystemInfoSync?.()
 const platform=info?.platform
 if(platform==='windows'||platform==='mac')return true
 if(platform==='ios'||platform==='android'||platform==='ohos')return false
 return !!(api.onKeyDown||api.onWheel||api.onMouseDown)
}

const codeMap={
 KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',
 KeyQ:'q',KeyE:'e',KeyR:'r',KeyH:'h',KeyB:'b',
 ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',
 Space:'space',Escape:'escape',Home:'home',
 Digit1:'1',Digit2:'2',Numpad1:'1',Numpad2:'2',
 Equal:'+',NumpadAdd:'+',Minus:'-',NumpadSubtract:'-'
}

const keyMap={
 w:'w',a:'a',s:'s',d:'d',q:'q',e:'e',r:'r',h:'h',b:'b',
 arrowup:'up',up:'up',arrowdown:'down',down:'down',
 arrowleft:'left',left:'left',arrowright:'right',right:'right',
 ' ':'space',space:'space',spacebar:'space',
 escape:'escape',esc:'escape',home:'home',
 '1':'1','2':'2','+':'+','=':'+','-':'-',_:'-'
}

export function normalizeKey(event){
 if(!event||event.ctrlKey||event.metaKey||event.altKey)return null
 if(event.code&&codeMap[event.code])return codeMap[event.code]
 const raw=typeof event.key==='string'?event.key.toLowerCase():''
 return keyMap[raw]||null
}

const holdKeys=new Set(['w','a','s','d','up','down','left','right','q','e','+','-'])

// Normalize WeChat PC native mouse/wheel/keyboard APIs alongside Web desktop events.
export function desktopBridge(api,handlers){
 const held=new Set()
 const cursor={x:null,y:null}
 let drag=null

 function pointerPos(e){
  const x=e?.x??e?.clientX,y=e?.y??e?.clientY
  if(Number.isFinite(x)&&Number.isFinite(y)){cursor.x=x;cursor.y=y}
 }

 function wheelPoint(){
  if(cursor.x!=null&&cursor.y!=null)return {clientX:cursor.x,clientY:cursor.y}
  const size=handlers.windowSize?.()
  return {clientX:(size?.w||0)/2,clientY:(size?.h||0)/2}
 }

 function pair(x,y){
  const turn=drag.rotate?(x-drag.x)*.007:0
  const px=drag.rotate?drag.x:x,py=drag.rotate?drag.y:y
  return [-1,1].map(id=>({identifier:id,clientX:px+id*90*Math.cos(turn),clientY:py+id*90*Math.sin(turn)}))
 }

 // WeChat PC native wheel (res only carries deltaX/deltaY/deltaZ; reuse last mouse cursor).
 api.onWheel?.(res=>{
  const delta=Number(res?.deltaY)||0
  if(!delta)return
  handlers.onWheel?.(wheelPoint(),delta)
 })

 // WeChat PC native mouse events for middle-drag pan, right-drag rotate, and quick right-click cancel.
 // Left button (0) continues through standard touch events so there are no duplicate clicks.
 api.onMouseMove?.(res=>{
  pointerPos(res)
  if(!drag)return
  const x=res?.x??res?.clientX??drag.x,y=res?.y??res?.clientY??drag.y
  if(!drag.moved&&Math.hypot(x-drag.x,y-drag.y)>5){
   drag.moved=true
   handlers.onDragStart?.(pair(drag.x,drag.y))
  }
  if(drag.moved)handlers.onDragMove?.(pair(x,y))
 })

 api.onMouseDown?.(res=>{
  pointerPos(res)
  const button=res?.button
  if(button!==1&&button!==2)return
  const x=res?.x??res?.clientX??0,y=res?.y??res?.clientY??0
  drag={button,x,y,rotate:button===2,moved:false}
  if(button===1){
   drag.moved=true
   handlers.onDragStart?.(pair(x,y))
  }
 })

 api.onMouseUp?.(res=>{
  pointerPos(res)
  if(!drag)return
  const active=drag
  drag=null
  if(active.moved)handlers.onDragEnd?.()
  else if(active.button===2)handlers.onCancel?.()
 })

 api.onRightClick?.(()=>handlers.onCancel?.())

 api.onKeyDown?.(event=>{
  const key=normalizeKey(event)
  if(!key)return
  if(holdKeys.has(key)){
   const fresh=!held.has(key)
   held.add(key)
   if(fresh)handlers.onHoldStart?.(key)
   return
  }
  if(event.repeat)return
  handlers.onKey?.(key)
 })

 api.onKeyUp?.(event=>{
  const key=normalizeKey(event)
  if(key)held.delete(key)
 })

 function clear(){
  held.clear()
  if(drag){
   const moved=drag.moved
   drag=null
   if(moved)handlers.onDragEnd?.()
  }
 }

 function axes(){
  const right=(held.has('d')||held.has('right')?1:0)-(held.has('a')||held.has('left')?1:0)
  const forward=(held.has('w')||held.has('up')?1:0)-(held.has('s')||held.has('down')?1:0)
  const turn=(held.has('e')?1:0)-(held.has('q')?1:0)
  const zoom=(held.has('-')?1:0)-(held.has('+')?1:0)
  return {right,forward,turn,zoom,active:!!(right||forward||turn||zoom)}
 }

 return {
  get active(){return held.size>0},
  axes,
  clear,
  trackTouch(touch){pointerPos(touch)}
 }
}
