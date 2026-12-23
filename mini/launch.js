import {boot} from './game.js'
import {canvasRatio} from '../battle/performance.js'
import {cover} from './loadingCover.js'

const art=['front.png','game-icons.png','fonts/digits.png','ground.jpg','atlas.png','fleet.png','facilities.png','defenses.png','enemies.png']

// One task per package. Download progress stops short of completion until
// the host executes game.js and all images in that package have decoded.
export function launch(api,frame,scene,packages=[],authenticate){
 const canvas=api.createCanvas(),c=canvas.getContext('2d'),images={}
 const paths=new Map()
 for(const pkg of packages)for(const file of pkg.images)paths.set(file,pkg.name+'/'+file)
 const tasks=packages.map(pkg=>({...pkg,progress:0,loaded:false}))
 tasks.unshift({images:art.filter(file=>!paths.has(file)),weight:1,progress:0,loaded:true})
 const total=tasks.reduce((n,t)=>n+t.weight,0)
 let cursor=0,completed=0,error=false,finished=false,attempt=0,shown=0
 let start=Date.now(),last=start,deadline=0,info
 function resize(){
  if(finished)return
  info=api.getWindowInfo?.()||api.getSystemInfoSync()
  const w=info.windowWidth||info.screenWidth,h=info.windowHeight||info.screenHeight
  const ratio=canvasRatio(w,h,info.pixelRatio,true)
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
 }
 function fail(token,reason){
  if(token!==attempt||finished)return
  attempt++;error=true
  console.warn('资源加载失败',tasks[cursor]?.name||'首页',reason)
 }
 function next(){
  if(cursor===tasks.length)return
  const t=tasks[cursor],token=++attempt
  deadline=Date.now()+45000
  function update(value){
   if(token!==attempt)return
   deadline=Date.now()+45000
   t.progress=Math.max(t.progress,Math.min(.99,value))
  }
  function decode(){
   if(token!==attempt)return
   t.loaded=true
   const files=t.images.filter(file=>!images[file])
   let pending=files.length
   function done(){
    if(token!==attempt)return
    completed+=t.weight;cursor++
    next()
   }
   if(!pending)return done()
   const base=t.name ? .85 : 0
   update(base)
   for(const file of files){
    const img=api.createImage()
    img.onerror=()=>fail(token,file)
    img.onload=()=>{
     if(token!==attempt)return
     img.onload=img.onerror=null
     images[file]=img
     pending--;update(base+(1-base)*(1-pending/files.length))
     if(!pending)done()
    }
    try{img.src=paths.get(file)||api.assets?.[file]||file}catch(e){fail(token,e);return}
   }
  }
  try{
   if(t.loaded)return decode()
   const job=api.loadSubpackage({name:t.name,success:decode,fail:e=>fail(token,e)})
   job?.onProgressUpdate?.(({progress})=>{if(!t.loaded&&Number.isFinite(progress))update(progress*.0085)})
  }catch(e){fail(token,e)}
 }
 function retry(){
  if(!error||finished)return
  error=false;next()
 }
 function draw(){
  const now=Date.now(),dt=Math.max(0,Math.min(80,now-last))
  last=now
  const task=tasks[cursor]
  if(task&&!error&&now>deadline)fail(attempt,'timeout')
  const target=task?(completed+task.weight*task.progress)/total:1
  shown=Math.min(target,shown+dt/950,shown+Math.max(.003,(target-shown)*.21))
  cover(c,canvas,info,images['front.png'],shown,now-start,error,task?.label)
  if(!task&&shown===1){
   finished=true
   if(api.offRetry)api.offRetry(retry)
   else api.offTouchStart?.(retry)
   api.offWindowResize?.(resize)
   frame(()=>boot(api,frame,scene,{canvas,images,authenticate}))
  }else frame(draw)
 }
 resize()
 api.onWindowResize?.(resize)
 if(api.onRetry)api.onRetry(retry)
 else api.onTouchStart(retry)
 frame(draw)
 next()
}
