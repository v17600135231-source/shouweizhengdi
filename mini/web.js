import {browserAudio} from './audio/web.js'
import {scene} from './scene.js'
import {webLayer} from './webLayer.js'
import {launch} from './launch.js'
import gameIcons from './game-icons.png'
import defenseSheet from './defenses.png'
import enemySheet from './enemies.png'
import atlas from './atlas.png'
import facilities from './facilities.png'
import fleet from './fleet.png'
import ground from './ground.jpg'
import front from './front.png'

const screen=document.createElement('canvas')
screen.style.cssText='position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block'
document.body.append(screen)
const safe=document.body
safe.style.cssText='position:fixed;margin:0;background:#0c1b25;inset:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'

const pointers=new Map(),callbacks={}
// Reuse the two-finger controller for mouse drags without emitting a left click.
// Quick right-click (no drag) triggers contextual cancel instead of rotating.
let drag=null,rightClick=null
function pair(event){
 const turn=drag.rotate?(event.clientX-drag.x)*.007:0
 const x=drag.rotate?drag.x:event.clientX,y=drag.rotate?drag.y:event.clientY
 return [-1,1].map(id=>({identifier:id,clientX:x+id*90*Math.cos(turn),clientY:y+id*90*Math.sin(turn)}))
}
screen.addEventListener('contextmenu',e=>e.preventDefault())
function pointer(type,cb){
 callbacks[type]=cb
 screen.addEventListener(type,event=>{
  if(type==='pointerdown')screen.setPointerCapture(event.pointerId)
  else if(!pointers.has(event.pointerId))return
  if(event.pointerType==='mouse'&&(drag||type==='pointerdown'&&event.button!==0)){
   event.preventDefault()
   if(type==='pointerdown'){
    drag={x:event.clientX,y:event.clientY,rotate:event.button===2,moved:event.button!==2}
    pointers.set(event.pointerId,event)
    if(drag.moved)cb({touches:pair(event),changedTouches:[]})
    return
   }
   if(type==='pointermove'){
    pointers.set(event.pointerId,event)
    if(!drag.moved){
     if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<=5)return
     drag.moved=true
     callbacks.pointerdown?.({touches:pair({clientX:drag.x,clientY:drag.y}),changedTouches:[]})
    }
    cb({touches:pair(event),changedTouches:[]})
    return
   }
   const active=drag
   drag=null
   pointers.delete(event.pointerId)
   if(active.moved)cb({touches:[],changedTouches:[]})
   else if(active.rotate&&type==='pointerup')rightClick?.()
   return
  }
  const touch={clientX:event.clientX,clientY:event.clientY,identifier:event.pointerId}
  if(type==='pointerup'||type==='pointercancel')pointers.delete(event.pointerId)
  else pointers.set(event.pointerId,touch)
  cb({touches:Array.from(pointers.values()),changedTouches:[touch]})
 })
}
launch({
 async loadFont(path){
  const face=await new FontFace('ValleyDisplay','url('+path+')').load()
  document.fonts.add(face)
  return face.family
 },
 ...browserAudio(),...webLayer(screen),
 createCanvas:()=>screen,createLayer:()=>document.createElement('canvas'),
 createImage:()=>new Image(),
 getWindowInfo:()=>({windowWidth:innerWidth,windowHeight:innerHeight,pixelRatio:devicePixelRatio,safeArea:safe.getBoundingClientRect()}),
 getStorageSync:key=>localStorage.getItem(key),
 setStorageSync:(key,data)=>localStorage.setItem(key,data),
 onWindowResize:cb=>window.addEventListener('resize',cb),
 offWindowResize:cb=>window.removeEventListener('resize',cb),
 onRetry:cb=>screen.addEventListener('pointerdown',cb),
 offRetry:cb=>screen.removeEventListener('pointerdown',cb),
 isDesktop:!window.matchMedia?.('(pointer: coarse)')?.matches,
 onRightClick:cb=>{rightClick=cb},
 onKeyDown:cb=>window.addEventListener('keydown',event=>{
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.code))event.preventDefault()
  cb(event)
 }),
 onKeyUp:cb=>window.addEventListener('keyup',cb),
 onBlur:cb=>window.addEventListener('blur',cb),
 onCameraWheel:cb=>screen.addEventListener('wheel',event=>{
  event.preventDefault()
  cb(event,event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1))
 },{passive:false}),
 onTouchStart:cb=>pointer('pointerdown',cb),
 onTouchMove:cb=>pointer('pointermove',cb),
 onTouchEnd:cb=>pointer('pointerup',cb),
 onTouchCancel:cb=>{pointer('pointercancel',cb);window.addEventListener('blur',()=>{pointers.clear();drag=null;cb()})},
 onHide:cb=>document.addEventListener('visibilitychange',()=>{if(document.hidden)cb()}),
 onShow:cb=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)cb()}),
 assets:{'game-icons.png':gameIcons,'enemies.png':enemySheet,'defenses.png':defenseSheet,'ground.jpg':ground,'fleet.png':fleet,'facilities.png':facilities,'atlas.png':atlas,'front.png':front}
},cb=>requestAnimationFrame(cb),scene)
