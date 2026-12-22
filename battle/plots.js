import {eachBorder,edgeColors,plotStyle} from './hex.js'
import * as T from 'three'

// Both layers use the scene depth buffer. The small markers face the camera.
export function plotLayer(scene,createCanvas,font){
 const batches=new Map(),pose=new T.Object3D(),plane=new T.PlaneGeometry()
 function batch(key,paint){
  if(batches.has(key))return batches.get(key)
  const canvas=createCanvas?createCanvas():document.createElement('canvas')
  canvas.width=256;canvas.height=96
  paint(canvas.getContext('2d'))
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mesh=new T.InstancedMesh(plane,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,fog:false}),36)
  mesh.count=0;mesh.userData.badges=[]
  mesh.frustumCulled=false;mesh.renderOrder=3
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh);batches.set(key,mesh)
  return mesh
 }
 const hex=new T.CircleGeometry(1,6,Math.PI/6)
 function layer(geometry,count,opacity,order){
  const mesh=new T.InstancedMesh(geometry,new T.MeshBasicMaterial({transparent:true,opacity,depthWrite:false,fog:false}),count)
  mesh.frustumCulled=false;mesh.renderOrder=order
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh)
  return mesh
 }
 const fill=layer(hex,36,.27,1),lines=layer(plane,216,.98,2)
 fill.visible=lines.visible=false
 const colors=edgeColors.map(c=>new T.Color(c))
 const fills=['#887d72','#f2b439','#13ba98','#1cffe1'].map(c=>new T.Color(c))
 let previous,chosen,priceTier,occupied,owned
 function redraw(fort,edit){
  if(!edit){previous=null;fill.visible=lines.visible=false;return true}
  // Camera changes only affect badges. Rebuild the grid on topology/style changes.
  let built=0,land=0
  for(const s of fort.sites){built=2*built+Number(s.unit?.hp>0);land=2*land+Number(s.owned)}
  const tier=Math.min(3,Math.floor(edit.cash/40))
  if(previous===fort&&chosen===edit.plot&&priceTier===tier&&occupied===built&&owned===land)return
  previous=fort;chosen=edit.plot;priceTier=tier;occupied=built;owned=land
  fill.count=lines.count=0
  const r=fort.radius
  pose.rotation.set(-Math.PI/2,0,0)
  pose.scale.set(r,r,1)
  for(const s of fort.sites){
   const style=plotStyle(fort,s,edit)
   if(style<0)continue
   pose.position.set(s.x,4.5,s.y);pose.updateMatrix()
   fill.setMatrixAt(fill.count,pose.matrix);fill.setColorAt(fill.count++,fills[style])
  }
  eachBorder(fort,edit,([x,y],[u,v],style)=>{
   pose.position.set((x+u)/2,5,(y+v)/2)
   pose.rotation.set(-Math.PI/2,0,Math.atan2(y-v,u-x))
   pose.scale.set(r,style===3?8:4,1);pose.updateMatrix()
   lines.setMatrixAt(lines.count,pose.matrix);lines.setColorAt(lines.count++,colors[style])
  })
  for(const mesh of [fill,lines]){
   mesh.visible=mesh.count>0
   if(mesh.visible){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}
  }
  return true
 }
 function badge(price,dim){
  return batch('cost'+price+dim,c=>{
   if(!price){
    c.translate(128,48);c.beginPath()
    for(let i=0;i<4;i++){
     c.moveTo(36,0);c.arc(0,0,36,0,Math.PI*.35);c.rotate(Math.PI/2)
    }
    c.strokeStyle='#95f7e2';c.lineWidth=4;c.stroke()
    c.beginPath();c.moveTo(-19,0);c.lineTo(19,0);c.moveTo(0,-19);c.lineTo(0,19)
    c.strokeStyle='#f1fffb';c.lineWidth=8;c.lineCap='round';c.stroke()
    return
   }
   const text=String(price)
   c.font=font?font(69,500):'500 61px system-ui';c.textAlign='center';c.lineJoin='round';c.lineWidth=7
   const x=163
   c.strokeStyle='#543e24';c.strokeText(text,x,70)
   c.fillStyle=dim?'#dfdacf':'#fff5cd';c.fillText(text,x,70)
   const px=115-c.measureText(text).width/2
   c.translate(px,48)
   const grad=c.createLinearGradient(-25,-28,23,32)
   grad.addColorStop(0,'#fff1a6');grad.addColorStop(.5,'#ffbd21');grad.addColorStop(1,'#da7d09')
   c.beginPath();c.arc(0,0,27,0,2*Math.PI)
   c.strokeStyle='#864910';c.lineWidth=7;c.stroke();c.fillStyle=dim?'#aca494':grad;c.fill()
   c.strokeStyle='#ffefa9';c.lineWidth=4;c.stroke()
   c.fillStyle='#fff5bf';c.beginPath();c.moveTo(0,-16);c.lineTo(10,0);c.lineTo(0,16);c.lineTo(-10,0);c.fill()
  })
 }
 const cameraMatrix=new T.Matrix4()
 let lastHeight,lastFocal
 return (fort,edit,cam,height)=>{
  if(!edit&&!previous)return
  const changed=redraw(fort,edit)
  const focal=cam.projectionMatrix.elements[5]
  if(!changed&&height===lastHeight&&focal===lastFocal&&cameraMatrix.equals(cam.matrixWorld))return
  lastHeight=height;lastFocal=focal;cameraMatrix.copy(cam.matrixWorld)
  for(const mesh of batches.values())mesh.count=0
  if(edit)for(const s of fort.sites){
   if(s.unit?.hp>0||!s.owned&&(edit.plot===s||!fort.available(s)))continue
   const dim=!s.owned&&edit.cash<s.price,r=fort.radius
   pose.position.set(s.x,5,s.y)
   const tag=badge(s.owned?0:s.price,dim)
   const size=Math.min(r*.49,41*pose.position.distanceTo(cam.position)/(height*cam.projectionMatrix.elements[5]))
   pose.position.y+=size*.49;pose.quaternion.copy(cam.quaternion)
   pose.scale.set(size*8/3,size,1);pose.updateMatrix()
   tag.userData.badges[tag.count]=s
   tag.setMatrixAt(tag.count++,pose.matrix)
  }
  for(const mesh of batches.values()){
   mesh.visible=mesh.count>0
   if(mesh.visible){mesh.instanceMatrix.needsUpdate=true;mesh.boundingSphere=null}
  }
 }
}
