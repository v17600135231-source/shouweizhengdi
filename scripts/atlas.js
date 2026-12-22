import * as T from 'three'
import {buildingIcons} from '../battle/structures.js'
import {workshop} from '../battle/models.js'
export function atlas(){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 const canvas=document.createElement('canvas')
 canvas.width=5*400;canvas.height=6*296
 const ctx=canvas.getContext('2d');ctx.scale(2,2);renderer.setPixelRatio(2)
 function add(i,img){ctx.drawImage(img,i%5*200,Math.floor(i/5)*148,200,148)}
 renderer.setSize(200,148,false);buildingIcons(renderer).forEach((img,i)=>add(i,img))
 const scene=new T.Scene(),actors=workshop(scene,true)
 const light=new T.DirectionalLight(0xfff6df,3)
 light.position.set(-4,7,4)
 scene.add(light,new T.HemisphereLight(0xe2efff,0x958782,2))
 for(let k=6;k<=16;k++){
  actors.begin()
  actors.model({k,t:0,world:true,yaw:2.55,direction:2.74,gait:0,phase:1,stance:0,breath:0,elevation:.09,alt:0},1,new T.Matrix4())
  actors.finish()
  const vehicle=k>=11&&k!==15,h=vehicle?82:52,y=vehicle?28:39
  const cam=new T.OrthographicCamera(-h*200/148,h*200/148,h,-h,1,2000)
  cam.position.set(0,y+(vehicle?290:130),700);cam.lookAt(0,y,0)
  renderer.render(scene,cam);add(k+5,renderer.domElement)
 }
 for(let i=0;i<5;i++)add(22+i,facility(renderer,i))
 return canvas.toDataURL()
}

function facility(renderer,id){
 const scene=new T.Scene()
 const blue=0x227daf,steel=0x44576a,black=0x192e41,white=0xdfebee,teal=0x44f3ed,gold=0xffbd3b
 const key=new T.DirectionalLight(0xffefcc,3.2)
 key.position.set(-2,4,3);scene.add(key,new T.HemisphereLight(0xddefff,0xb2afba,2))
 function part(shape,tint,x,y,z,w,h,d){
  const mesh=new T.Mesh(shape,new T.MeshStandardMaterial({color:tint,flatShading:true}))
  mesh.position.set(x,y,z);mesh.scale.set(w,h,d);scene.add(mesh);return mesh
 }
 const box=(...a)=>part(new T.BoxGeometry(),...a)
 const ring=(...a)=>part(new T.CylinderGeometry(.5,.5,1,12),...a)
 for(const [y,w,col] of [[4,216,black],[10,214,blue],[17,206,steel]])part(new T.CylinderGeometry(.5,.5,1,6),col,0,y,0,w,7,w)
 if(id===0){
  for(let i=0;i<4;i++){
   ring(i%2?white:blue,0,32+i*15,0,120-i*6,15,120-i*6)
   ring(teal,0,39+i*15,0,122-i*6,4,122-i*6)
  }
  part(new T.SphereGeometry(.5,12,9),teal,0,83,0,85,85,85)
  for(const s of [-1,1]){
   box(steel,61*s,68,0,15,96,32);box(white,61*s,114,0,22,13,33)
   box(teal,61*s,80,17,7,38,3)
  }
 }else if(id===1){
  for(const s of [-1,1]){
   box(blue,39*s,43,0,62,46,112);box(white,39*s,69,0,66,9,118)
   for(let j=-2;j<=2;j++)box(steel,39*s,77,j*22,55,8,12)
   box(black,39*s,38,57,32,32,3);box(gold,39*s,56,58,33,4,5)
  }
  box(steel,0,80,-40,7,126,7);box(gold,24,129,-40,45,28,4)
 }else if(id===2){
  ring(black,0,34,0,125,25,125);ring(blue,0,57,0,78,22,78)
  ring(steel,0,86,0,32,52,32)
  ring(white,0,112,0,131,17,131).rotation.z=.67
  ring(blue,-7,121,0,115,5,115).rotation.z=.67
  ring(black,-17,133,0,6,48,6).rotation.z=.67
  ring(gold,-32,152,0,16,12,16)
 }else if(id===3){
  ring(blue,0,44,0,150,46,150);ring(black,0,69,0,157,9,157)
  for(const s of [-1,1])for(const t of [-1,1]){
   ring(teal,s*35,75,t*35,54,5,54);ring(black,s*35,79,t*35,48,5,48)
   box(white,s*35,85,t*35,46,6,7).rotation.y=t*.6
   ring(gold,s*35,90,t*35,11,9,11)
  }
 }else{
  box(white,0,52,0,132,65,113);box(blue,0,87,0,141,10,118)
  for(const s of [-1,1]){
   box(steel,s*34,42,57,52,43,5)
   for(let j=0;j<4;j++)box(gold,s*34,30+j*8,61,47,3,3)
  }
  box(white,0,95,0,79,8,24);box(white,0,95,0,24,8,79)
 }
 const cam=new T.OrthographicCamera(-158,158,117,-117,1,1500)
 cam.position.set(-235,390,490);cam.lookAt(0,63,0)
 renderer.render(scene,cam);return renderer.domElement
}

import {models} from '../mini/facilities/catalog.js'
import {defenses} from '../mini/defenses/catalog.js'
export const defenseAtlas=()=>facilityAtlas(defenses)
export function facilityAtlas(list=models.slice(4)){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 const images=buildingIcons(renderer,list)
 const sheet=document.createElement('canvas')
 sheet.width=8*240;sheet.height=Math.ceil(images.length/8)*176
 const ctx=sheet.getContext('2d')
 images.forEach((img,i)=>ctx.drawImage(img,i%8*240,Math.floor(i/8)*176,240,176))
 renderer.dispose()
 return sheet.toDataURL()
}

import {fleet} from '../mini/fleet.js'
export function fleetAtlas(){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
 const sheet=document.createElement('canvas'),w=208,h=152
 sheet.width=w*8;sheet.height=h*Math.ceil(fleet.length/8)
 const ctx=sheet.getContext('2d')
 const scene=new T.Scene(),models=workshop(scene,true)
 const sun=new T.DirectionalLight(0xfff3dc,3.4)
 sun.position.set(3,7,4)
 scene.add(sun,new T.HemisphereLight(0xe2faff,0x8f99b2,2.2))
 renderer.setSize(w,h,false)
 const camera=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,1,2000)
 const root=new T.Matrix4()
 for(const spec of fleet){
  const k=spec.icon-5,fly=k===13||k===16
  const yaw=.63,aim=.42
  models.begin()
  models.model({k,spec,phase:0,world:true,yaw,direction:aim,gait:0,alt:0},spec.payload==='dish'?0:.65,root)
  models.finish()
  const bounds=new T.Box3()
  for(const mesh of scene.children)if(mesh.visible&&mesh.isInstancedMesh){
   mesh.computeBoundingBox()
   bounds.union(mesh.boundingBox)
  }
  const center=bounds.getCenter(new T.Vector3())
  camera.position.copy(center).add(new T.Vector3(0,fly?590:340,650))
  camera.lookAt(center);camera.updateMatrixWorld()
  const box=bounds.applyMatrix4(camera.matrixWorldInverse)
  camera.zoom=Math.min((w-14)/(box.max.x-box.min.x),(h-10)/(box.max.y-box.min.y))
  camera.updateProjectionMatrix()
  renderer.render(scene,camera)
  ctx.drawImage(renderer.domElement,spec.sheet%8*w,Math.floor(spec.sheet/8)*h)
 }
 renderer.dispose()
 return sheet.toDataURL()
}
