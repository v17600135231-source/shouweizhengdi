import {uploadVisible} from './visibility.js'
import * as T from 'three'
export function effects(scene){
 const matrix=new T.Matrix4()
 function batch(shape,material,count){
  const mesh=new T.InstancedMesh(shape,material,count)
  mesh.frustumCulled=false;scene.add(mesh)
  return mesh
 }
 const light=new T.MeshBasicMaterial(),solid=new T.MeshStandardMaterial({roughness:.8})
 const fire=batch(new T.IcosahedronGeometry(.5,1),light,800)
 const smoke=batch(new T.DodecahedronGeometry(.5),new T.MeshLambertMaterial({transparent:true,depthWrite:false,opacity:.49}),1200)
 const ring=batch(new T.RingGeometry(.97,1,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,opacity:.62}),128)
 const debris=batch(new T.BoxGeometry(),solid,640)
 const batches=[fire,smoke,ring,debris],size=new T.Vector3(),color=new T.Color()
 function place(mesh,tint,x,y,z,w,h=w,d=w,a=0){
  if(mesh.count>=mesh.instanceMatrix.count)return
  matrix.makeRotationZ(a).scale(size.set(w,h,d)).setPosition(x,y,z)
  mesh.setMatrixAt(mesh.count,matrix);mesh.setColorAt(mesh.count++,color.set(tint))
 }
 return ({events,shots},fallen)=>{
  for(const mesh of batches)mesh.count=0
  for(const e of events){
   const {x,y:z,age:t,radius:r}=e,alt=(e.alt||0)*1.77
   if(e.wreck){
    const sink=Math.max(0,t-2)*40
    place(debris,0x37343a,x,9-sink,z,77,17,40)
    place(debris,0x24232a,x-8,19-sink,z,43,18,33,-.23)
    place(debris,0x282532,x+15,27-sink,z,41,5,5,.25)
    continue
   }
   if(t<.35)place(ring,0xffdc91,x,2+alt,z,r*(.25+2.6*t))
   if(t<.16)place(fire,0xfffed6,x,15+alt,z,r*(1-t/.16))
   for(let j=0;j<12;j++){
    const a=j*2.4,d=r*(.08+Math.min(t,.48))*(.67+j%3*.16)
    const px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d,py=alt+14+t*(40+j*8)
    if(t<.48)place(fire,j%2?0xffbf23:0xff610f,px,py,pz,r*(.51-t))
    if(t>.07)place(smoke,j%2?0x493f3b:0x746658,px+t*22,py,pz,r*(.29+t*.54)*Math.min(1,(1.3-t)*2),r*(.3+t*.5)*Math.min(1,(1.3-t)*2),r*.34,j+t)
   }
  }
  for(const u of fallen)if(u.crashed===false){
   const f=u.age/u.fall
   for(let i=0;i<9;i++){
    const age=Math.max(0,f-i*.02)
    place(i<2?fire:smoke,i<2?0xff9625:0x423939,u.x-i*Math.cos(u.yaw)*8,u.alt*.85*(1-age*age)+15,u.y-i*Math.sin(u.yaw)*8,18+3*i)
   }
  }
  for(const s of shots)if(s.muzzle&&s.origin&&s.age<.085){
   const [x,y,z]=s.origin,f=1-s.age/.085
   place(fire,0xffa138,x,y,z,38*f)
   place(fire,0xfff5b5,x,y,z,24*f)
  }
  for(const s of shots)if(s.heavy&&s.origin){
   const [x,y,z]=s.origin
   for(let j=0;j<9;j++){
    const f=s.age/s.duration-j*.024
    if(f>0)place(smoke,0xb2a695,x+(s.x-x)*f,y+(s.end*1.77-y)*f,z+(s.y-z)*f,5+j*1.5)
   }
  }
  for(const mesh of batches)uploadVisible(mesh)
 }
}
