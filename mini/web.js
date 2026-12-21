import {browserAudio} from './audio/web.js'
import {scene} from './scene.js'
import {boot} from './game.js'
import atlas from './atlas.png'
import facilities from './facilities.png'
import front from './front.png'

const screen=document.createElement('canvas')
screen.style.cssText='position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block'
document.body.append(screen)
const safe=document.body
safe.style.cssText='position:fixed;margin:0;background:#0c1b25;inset:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'

function pointer(type,cb){
 screen.addEventListener(type,event=>{
  if(!event.isPrimary)return
  if(type==='pointerdown')screen.setPointerCapture(event.pointerId)
  const touch={clientX:event.clientX,clientY:event.clientY,identifier:event.pointerId}
  cb({touches:[touch],changedTouches:[touch]})
 })
}
boot({
 ...browserAudio(),
 createCanvas:()=>screen,createLayer:()=>document.createElement('canvas'),
 createImage:()=>new Image(),
 getWindowInfo:()=>({windowWidth:innerWidth,windowHeight:innerHeight,pixelRatio:devicePixelRatio,safeArea:safe.getBoundingClientRect()}),
 getStorageSync:key=>localStorage.getItem(key),
 setStorageSync:(key,data)=>localStorage.setItem(key,data),
 onWindowResize:cb=>window.addEventListener('resize',cb),
 onTouchStart:cb=>pointer('pointerdown',cb),
 onTouchMove:cb=>pointer('pointermove',cb),
 onTouchEnd:cb=>pointer('pointerup',cb),
 onTouchCancel:cb=>{pointer('pointercancel',cb);window.addEventListener('blur',cb)},
 onHide:cb=>document.addEventListener('visibilitychange',()=>{if(document.hidden)cb()}),
 onShow:cb=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)cb()}),
 assets:{'facilities.png':facilities,'atlas.png':atlas,'front.png':front}
},cb=>requestAnimationFrame(cb),scene)
