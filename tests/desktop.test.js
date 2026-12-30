import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {isDesktop,normalizeKey,desktopBridge} from '../mini/desktop.js'
import {canvasRatio,fieldDensity} from '../battle/performance.js'
import {fieldCamera} from '../mini/fieldCamera.js'
import {tacticalCamera} from '../battle/world.js'
import {boot} from '../mini/game.js'
import {homeEdge} from '../mini/homeBase.js'
import {mid} from '../battle/map.js'

test('isDesktop detects WeChat PC windows/mac while keeping mobile false',()=>{
 assert.equal(isDesktop({getDeviceInfo:()=>({platform:'windows'})}),true)
 assert.equal(isDesktop({getDeviceInfo:()=>({platform:'mac'})}),true)
 assert.equal(isDesktop({getSystemInfoSync:()=>({platform:'ios'})}),false)
 assert.equal(isDesktop({getSystemInfoSync:()=>({platform:'android'})}),false)
 assert.equal(isDesktop({isDesktop:true,getSystemInfoSync:()=>({platform:'ios'})}),true)
 assert.equal(isDesktop({onWheel:()=>{}}),true)
 assert.equal(isDesktop({}),false)
})

test('desktop pixel budgets keep 1080p and 1440p sharp without altering mobile',()=>{
 // Mobile defaults remain identical.
 assert.equal(canvasRatio(844,390,2,false,false),2)
 // 1440p desktop monitor must stay at full 1.0x native resolution (no blurry downscale).
 assert.equal(canvasRatio(2560,1440,1,true,true),1)
 assert.ok(canvasRatio(1920,1080,2,true,true)>=1.7)
 // 3D field density on 1080p desktop stays crisp.
 assert.ok(fieldDensity(1920,1080,1.5,1,false,true,true)>=1.4)
 assert.ok(fieldDensity(1920,1080,1.5,1,true,true,true)>=1.5)
})

test('normalizeKey handles DOM and WeChat key payloads and ignores system shortcuts',()=>{
 assert.equal(normalizeKey({code:'KeyW',key:'w'}),'w')
 assert.equal(normalizeKey({key:'W'}),'w')
 assert.equal(normalizeKey({key:'ArrowLeft'}),'left')
 assert.equal(normalizeKey({key:' '}),'space')
 assert.equal(normalizeKey({code:'Escape',key:'Escape'}),'escape')
 assert.equal(normalizeKey({key:'='}),'+')
 assert.equal(normalizeKey({key:'-'}),'-')
 assert.equal(normalizeKey({code:'Digit2',key:'2'}),'2')
 assert.equal(normalizeKey({code:'KeyR',key:'r',ctrlKey:true}),null)
 assert.equal(normalizeKey({code:'KeyQ',key:'q',metaKey:true}),null)
})

test('desktopBridge maps WeChat PC wheel, middle/right drag, quick right-click and keys',()=>{
 const listeners={}
 const api={
  onWheel:fn=>listeners.wheel=fn,
  onMouseDown:fn=>listeners.down=fn,
  onMouseMove:fn=>listeners.move=fn,
  onMouseUp:fn=>listeners.up=fn,
  onKeyDown:fn=>listeners.keydown=fn,
  onKeyUp:fn=>listeners.keyup=fn
 }
 const events=[]
 const bridge=desktopBridge(api,{
  windowSize:()=>({w:1280,h:720}),
  onWheel:(pt,delta)=>events.push(['wheel',pt.clientX,pt.clientY,delta]),
  onDragStart:t=>events.push(['dragStart',t.length]),
  onDragMove:t=>events.push(['dragMove',t.length]),
  onDragEnd:()=>events.push(['dragEnd']),
  onCancel:()=>events.push(['cancel']),
  onHoldStart:k=>events.push(['hold',k]),
  onKey:k=>events.push(['key',k])
 })
 // Wheel before any mouse move falls back to window center.
 listeners.wheel({deltaY:120})
 assert.deepEqual(events.pop(),['wheel',640,360,120])
 // Mouse move updates wheel anchor.
 listeners.move({x:300,y:200})
 listeners.wheel({deltaY:-60})
 assert.deepEqual(events.pop(),['wheel',300,200,-60])
 // Left button is ignored (handled by touch events).
 listeners.down({button:0,x:100,y:100})
 listeners.move({x:160,y:100})
 listeners.up({button:0,x:160,y:100})
 assert.equal(events.length,0)
 // Quick right-click triggers cancel, not camera drag.
 listeners.down({button:2,x:200,y:200})
 listeners.move({x:202,y:201})
 listeners.up({button:2,x:202,y:201})
 assert.deepEqual(events.splice(0),[['cancel']])
 // Right-button drag (>5px) starts rotate drag and ends cleanly without cancel.
 listeners.down({button:2,x:200,y:200})
 listeners.move({x:240,y:200})
 listeners.up({button:2,x:240,y:200})
 assert.deepEqual(events.splice(0),[['dragStart',2],['dragMove',2],['dragEnd']])
 // Middle-button drag immediately begins pan drag.
 listeners.down({button:1,x:400,y:300})
 listeners.move({x:420,y:310})
 listeners.up({button:1,x:420,y:310})
 assert.deepEqual(events.splice(0),[['dragStart',2],['dragMove',2],['dragEnd']])
 // Keyboard hold + one-shot shortcuts + clear on hide/blur.
 listeners.keydown({code:'KeyW',key:'w'})
 listeners.keydown({code:'KeyW',key:'w',repeat:true})
 assert.equal(bridge.active,true)
 assert.deepEqual(bridge.axes(),{right:0,forward:1,turn:0,zoom:0,active:true})
 listeners.keydown({code:'Space',key:' '})
 listeners.keydown({code:'Space',key:' ',repeat:true})
 assert.deepEqual(events.splice(0),[['hold','w'],['key','space']])
 bridge.clear()
 assert.equal(bridge.active,false)
})

test('fieldCamera.nudge pans in screen space, rotates, zooms and respects bounds',()=>{
 const world=tacticalCamera()
 world.resize(1280,720)
 const cam=fieldCamera(world)
 cam.bounds(1450)
 cam.update(16,true)
 const start=cam.pose()
 // W moves forward (-Z when angle=0), D moves right (+X when angle=0).
 cam.nudge(1,0,0,0,.05)
 cam.update(16,false)
 assert.ok(cam.pose().x>start.x)
 cam.reset(true);cam.update(16,false)
 cam.nudge(0,1,0,0,.05)
 cam.update(16,false)
 assert.ok(cam.pose().z<start.z)
 // Rotate +90deg and zoom in.
 const before=cam.pose()
 cam.nudge(0,0,1,-1,.05)
 cam.update(16,false)
 const after=cam.pose()
 assert.ok(after.angle>before.angle)
 assert.ok(after.distance<before.distance)
 // Repeated panning never exceeds limit.
 for(let i=0;i<120;i++){cam.nudge(1,1,0,0,.05);cam.update(16,false)}
 assert.ok(Math.hypot(cam.x-mid,cam.z)<=1450.5)
})

test('WeChat PC boot handles keyboard shortcuts, wheel zoom, right-click cancel and resizable manifest',()=>{
 const listeners={},frames=[],noop=()=>{}
 let texts=[],wheelCalls=0,resetCalls=0,nudgeCalls=0,now=1000
 const ctx=new Proxy({
  measureText:s=>({width:String(s).length*8,actualBoundingBoxAscent:8,actualBoundingBoxDescent:2}),
  createLinearGradient:()=>({addColorStop:noop}),
  createRadialGradient:()=>({addColorStop:noop}),
  fillText(label){texts.push(String(label))}
 },{get:(o,k)=>o[k]||noop})
 const canvas={width:1280,height:720,getContext:()=>ctx}
 const api={
  getDeviceInfo:()=>({platform:'windows'}),
  getWindowInfo:()=>({windowWidth:1280,windowHeight:720,pixelRatio:1}),
  createCanvas:()=>canvas,
  createLayer:()=>({width:1,height:1,getContext:()=>ctx}),
  createImage:()=>{const img={};img.onload?.();return img},
  getStorageSync:()=>null,setStorageSync:noop,
  onWindowResize:fn=>listeners.resize=fn,
  onTouchStart:fn=>listeners.touchStart=fn,
  onTouchMove:fn=>listeners.touchMove=fn,
  onTouchEnd:fn=>listeners.touchEnd=fn,
  onTouchCancel:fn=>listeners.touchCancel=fn,
  onWheel:fn=>listeners.wheel=fn,
  onMouseDown:fn=>listeners.mouseDown=fn,
  onMouseMove:fn=>listeners.mouseMove=fn,
  onMouseUp:fn=>listeners.mouseUp=fn,
  onKeyDown:fn=>listeners.keyDown=fn,
  onKeyUp:fn=>listeners.keyUp=fn,
  onHide:fn=>listeners.hide=fn,
  onShow:fn=>listeners.show=fn
 }
 const scene=()=>({
  supportsHome:false,
  draw:()=>false,
  pick:()=>-1,
  anchor:()=>[640,360],
  screen:()=>[640,360],
  destination:()=>({x:mid,y:0}),
  coverage:noop,
  camera:{
   stop:noop,
   reset:()=>{resetCalls++},
   wheel:()=>{wheelCalls++},
   nudge:()=>{nudgeCalls++;return true},
   begin:noop,move:noop,end:noop,pose:()=>({x:mid,z:0,angle:0,distance:3950,pitch:.68})
  },
  radar:{units:[],enemies:[],revision:0}
 })
 function flush(n=6){
  for(let i=0;i<n&&frames.length;i++){
   now+=16
   for(const cb of frames.splice(0))cb(now)
  }
 }
 // Helper to click logical HUD coordinates on 1280x720 (scale = 1280/760).
 const scale=1280/760,dy=(720-420*scale)/2
 function tap(lx,ly){
  const t={identifier:1,clientX:lx*scale,clientY:dy+ly*scale}
  listeners.touchStart({touches:[t],changedTouches:[t]})
  listeners.touchEnd({touches:[],changedTouches:[t]})
  flush()
 }
 boot(api,fn=>frames.push(fn),scene)
 flush()
 // 1. Open archive ("基地") via home shortcut, then press Escape to return home.
 const edge=homeEdge(760)
 tap(edge+40,260)
 texts=[];flush()
 // Press Escape to go back to home.
 listeners.keyDown({code:'Escape',key:'Escape'})
 flush()
 // 2. Enter battlefield by tapping the primary "进入战区" tile (row 0, col 0, y=171).
 tap(edge+40,171)
 // Close first-run tutorial with Escape.
 listeners.keyDown({code:'Escape',key:'Escape'})
 flush()
 // 3. Wheel zooms battlefield camera, H resets camera, WASD nudges camera.
 listeners.mouseMove({x:640,y:360})
 listeners.wheel({deltaY:-120})
 assert.equal(wheelCalls,1)
 listeners.keyDown({code:'KeyH',key:'h'})
 assert.equal(resetCalls,1)
 listeners.keyDown({code:'KeyW',key:'w'})
 flush(3)
 listeners.keyUp({code:'KeyW',key:'w'})
 assert.ok(nudgeCalls>=1)
 // 4. Press B to open reinforcement drawer, quick right-click closes it.
 listeners.keyDown({code:'KeyB',key:'b'})
 texts=[];flush()
 assert.ok(texts.some(t=>t.includes('步兵')||t.includes('载具')))
 listeners.mouseDown({button:2,x:640,y:200})
 listeners.mouseUp({button:2,x:641,y:200})
 texts=[];flush()
 assert.ok(texts.some(t=>t.includes('开始第 1 关')))
 // 5. Start battle, toggle 2x speed with '2', pause with Space, resume with Space.
 tap(760-80,420-35)
 texts=[];flush()
 listeners.keyDown({code:'Digit2',key:'2'})
 texts=[];flush()
 assert.ok(texts.includes('2×'))
 listeners.keyDown({code:'Space',key:' '})
 texts=[];flush()
 assert.ok(texts.includes('战斗暂停'))
 listeners.keyDown({code:'Space',key:' '})
 texts=[];flush()
 assert.ok(!texts.includes('战斗暂停'))
 // 6. Single-finger drag pans battlefield camera in combat without selecting troops.
 let panBegins=0,panMoves=0,panEnds=0
 const dragApi={
  ...api,
  getDeviceInfo:()=>({platform:'ios'}),
  getWindowInfo:()=>({windowWidth:844,windowHeight:390,pixelRatio:2})
 }
 const mobileListeners={},mobileFrames=[]
 dragApi.onTouchStart=fn=>mobileListeners.start=fn
 dragApi.onTouchMove=fn=>mobileListeners.move=fn
 dragApi.onTouchEnd=fn=>mobileListeners.end=fn
 dragApi.onTouchCancel=fn=>mobileListeners.cancel=fn
 dragApi.onWindowResize=fn=>mobileListeners.resize=fn
 dragApi.onHide=noop;dragApi.onShow=noop
 const panScene=()=>({
  supportsHome:false,draw:()=>false,pick:()=>-1,anchor:()=>[422,195],screen:()=>[422,195],
  destination:()=>({x:mid,y:0}),coverage:noop,
  camera:{
   stop:noop,reset:noop,wheel:noop,nudge:()=>false,
   begin:()=>{panBegins++},move:()=>{panMoves++},end:()=>{panEnds++},
   pose:()=>({x:mid,z:0,angle:0,distance:3950,pitch:.68})
  },
  radar:{units:[],enemies:[],revision:0}
 })
 boot(dragApi,fn=>mobileFrames.push(fn),panScene)
 const mFlush=()=>{for(let i=0;i<6&&mobileFrames.length;i++)for(const cb of mobileFrames.splice(0))cb(now+=16)}
 mFlush()
 const mScale=390/420,mW=Math.min(1060,844/mScale),mDx=(844-mW*mScale)/2
 const mTap=(lx,ly)=>{
  const t={identifier:1,clientX:mDx+lx*mScale,clientY:ly*mScale}
  mobileListeners.start({touches:[t],changedTouches:[t]})
  mobileListeners.end({touches:[],changedTouches:[t]})
  mFlush()
 }
 // Enter field & dismiss tutorial
 mTap(homeEdge(mW)+40,171)
 mTap(mW/2+277,84)
 // Single-finger drag in pre-battle pans camera smoothly.
 mobileListeners.start({touches:[{identifier:1,clientX:400,clientY:200}],changedTouches:[{identifier:1,clientX:400,clientY:200}]})
 mobileListeners.move({touches:[{identifier:1,clientX:440,clientY:210}],changedTouches:[{identifier:1,clientX:440,clientY:210}]})
 mobileListeners.end({touches:[],changedTouches:[{identifier:1,clientX:440,clientY:210}]})
 mFlush()
 assert.equal(panBegins,1);assert.equal(panMoves,1);assert.equal(panEnds,1)
 // Start battle and verify single-finger drag still pans (no troop lasso/selection).
 mTap(mW-80,420-35)
 mobileListeners.start({touches:[{identifier:1,clientX:400,clientY:200}],changedTouches:[{identifier:1,clientX:400,clientY:200}]})
 mobileListeners.move({touches:[{identifier:1,clientX:435,clientY:205}],changedTouches:[{identifier:1,clientX:435,clientY:205}]})
 mobileListeners.end({touches:[],changedTouches:[{identifier:1,clientX:435,clientY:205}]})
 mFlush()
 assert.equal(panBegins,2);assert.equal(panMoves,2);assert.equal(panEnds,2)
 // 7. Window resize handles desktop free-resizing cleanly without crashing.
 listeners.resize()
 flush()
 // 8. Verify WeChat manifest declares resizable: true for PC big-screen windows.
 const manifest=JSON.parse(readFileSync('minigames/wechat/game.json','utf8'))
 assert.equal(manifest.deviceOrientation,'landscape')
 assert.equal(manifest.resizable,true)
})
