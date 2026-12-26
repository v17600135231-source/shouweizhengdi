import {glowColor} from './energy.js'
import {burstBatch} from './bursts.js'
import {uploadVisible} from './visibility.js'
import * as T from 'three'
export function effects(scene){
 const matrix=new T.Matrix4()
 function batch(shape,material,count){
  const mesh=new T.InstancedMesh(shape,material,count)
  mesh.setColorAt(0,new T.Color())
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.instanceColor.setUsage(T.DynamicDrawUsage)
  mesh.frustumCulled=mesh.matrixAutoUpdate=false;scene.add(mesh)
  return mesh
 }
 const solid=new T.MeshStandardMaterial({roughness:.8})
 const flames=burstBatch(scene,66,false)
 const clouds=burstBatch(scene,100,true)
 const ring=batch(new T.RingGeometry(.97,1,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,opacity:.32,depthWrite:false}),128)
 const debris=batch(new T.BoxGeometry(),solid,640)
 const batches=[ring,debris],size=new T.Vector3(),color=new T.Color()
 function place(mesh,tint,x,y,z,w,h=w,d=w,a=0){
  if(mesh.count>=mesh.instanceMatrix.count)return
  matrix.makeRotationZ(a).scale(size.set(w,h,d)).setPosition(x,y,z)
  mesh.setMatrixAt(mesh.count,matrix);mesh.setColorAt(mesh.count++,color.set(tint))
 }
 const sphere=new T.Sphere()
 return ({events},fallen,bounds,detail=1)=>{
  for(const mesh of batches)mesh.count=0
  for(const e of events){
   const {x,y:z,age:t,radius:r}=e,alt=(e.alt||0)*1.77
   if(e.wreck){
    sphere.center.set(x,alt+16,z);sphere.radius=52
    if(bounds&&!bounds.intersectsSphere(sphere))continue
    place(debris,0x37343a,x,9+alt,z,77,17,40)
    place(debris,0x24232a,x-8,19+alt,z,43,18,33,-.23)
    place(debris,0x282532,x+15,27+alt,z,41,5,5,.25)
    continue
   }
   if(t<0||t>=1.3||e.impact&&r<57)continue
   sphere.center.set(x,alt+70,z)
   sphere.radius=Math.max(2.6*r,144+r)
   if(bounds&&!bounds.intersectsSphere(sphere))continue
   if(e.mode==='smoke'){
    clouds.add(x,alt,z,Math.min(1.3,t+.14),r*1.45)
    continue
   }
   if(t<.27&&r>=85&&alt<60)place(ring,0xffdc91,x,2,z,r*(.25+3.6*t))
   if(t<.48)flames.add(x,alt,z,t,r,glowColor(e.mode))
   if(t>.07&&(detail>=.8||r>=85))clouds.add(x,alt,z,t,r)
  }
  for(const u of fallen)if(u.crashed===false){
   const f=Math.min(1,u.age/u.fall)
   const height=u.alt*.85*(1-f*f)+15
   sphere.center.set(u.x,height+65,u.y);sphere.radius=320
   if(bounds&&!bounds.intersectsSphere(sphere))continue
   flames.add(u.x,height,u.y,.12,46)
   const age=Math.max(0,f-.14)
   clouds.add(u.x-Math.cos(u.yaw)*52,u.alt*.85*(1-age*age)+15,u.y-Math.sin(u.yaw)*52,.38,69)
  }
  flames.finish(detail);clouds.finish(detail)
  for(const mesh of batches)uploadVisible(mesh)
 }
}
