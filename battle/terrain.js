import {water} from './region.js'
import {landscape,paintSurface} from './landscape.js'
import {terrainVisibility,shadowVisibility} from './visibility.js'
import {map,mid,half} from './map.js'
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
export const river=x=>360*Math.sin((x-mid)/544)
// Source for the packaged mobile texture, also used if local image loading fails.
export function groundCanvas(mobile,createCanvas){
 let seed=2134
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const canvas=createCanvas?createCanvas():document.createElement('canvas')
 const stride=mobile?2:1
 canvas.width=3072/stride;canvas.height=1536/stride
 const c=canvas.getContext('2d')
 const data=c.createImageData(canvas.width,canvas.height)
 const grid=Float32Array.from({length:65536},()=>rand()-.5)
 function noise(x,y){
  const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b
  const at=(i,j)=>grid[(i&255)+((j&255)<<8)]
  return (1-v)*((1-u)*at(a,b)+u*at(a+1,b))+v*((1-u)*at(a,b+1)+u*at(a+1,b+1))
 }
 for(let j=0;j<1536;j+=stride)for(let i=0;i<3072;i+=stride){
  const z=j-768,x=i-1536,n=noise(i/132,j/132),m=noise(i/38,j/38)
  const road=Math.min(Math.abs(z-45*Math.sin(x/290)),Math.abs(Math.abs(z)-322-60*Math.cos(x/230))+28,Math.abs(Math.abs(x)-641+z*.43)+32)
  const grass=Math.min(1,Math.max(0,(Math.abs(z)-490)/120+n*1.9+m*.52+.34+Math.sin(x*.012)*.27))
  const b=n*29+m*23+noise(i/7,j/7)*17+rand()*19-10
  const dirt=Math.max(0,Math.min(1,(83-road+m*27)/42))
  const offset=4*((j/stride)*canvas.width+i/stride)
  data.data[offset]=181+b-66*grass+17*dirt
  data.data[offset+1]=149+b-29*grass+12*dirt
  data.data[offset+2]=102+b-33*grass+9*dirt
  data.data[offset+3]=255
 }
 c.putImageData(data,0,0);c.scale(1/stride,1/stride)
 for(let s of [-1,1])for(let i=0;i<3072;i+=5){
  c.fillStyle='rgba(93,61,39,'+(.09+rand()*.13)+')'
  c.fillRect(i,768+45*Math.sin((i-1536)/290)+s*29,4,11)
 }
 for(let i=0;i<21000;i++){
  c.fillStyle=i%2?'#584a352b':'#fff2c835'
  c.fillRect(rand()*3072,rand()*1536,rand()*5,rand()*2)
 }
 for(const sign of [-1,1])for(const side of [-1,1]){
  c.strokeStyle='#77593945';c.lineWidth=4;c.setLineDash([4,2]);c.beginPath()
  for(let x=-1536;x<1536;x+=5)c.lineTo(x+1536,768+sign*(322+60*Math.cos(x/230))+side*11)
  c.stroke()
 }
 return canvas
}
export function terrain(scene,{mobile=false,createCanvas,groundImage,ellipses,sharpTerrain=false}={}){
 const canvas=groundImage||groundCanvas(mobile,createCanvas)
 const surface=createCanvas?.()
 if(surface)surface.width=surface.height=mobile&&!sharpTerrain?1536:2048
 const tex=new T.CanvasTexture(surface||canvas)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=sharpTerrain?8:4
 const root=new T.Group()
 scene.add(root)
 let current,zoneId,ground,prevTint,cullers
 function update(zone=0,bounds,projection,tint){
  if(zoneId!==zone){
   for(const m of root.children){
    m.geometry.dispose();m.material.dispose()
    if(m.isInstancedMesh)m.dispose()
   }
   root.clear()
   zoneId=zone;current=landscape(zone)
   if(surface){paintSurface(surface,canvas,current);tex.needsUpdate=true}
   ground=new T.Mesh(current.geometry,new T.MeshStandardMaterial({map:tex,roughness:1}))
   ground.rotation.x=-Math.PI/2;ground.position.x=mid;ground.receiveShadow=true;root.add(ground)
   cullers=decorate(root,current,zone,mobile,ellipses)
   prevTint=null
  }
  if(prevTint!==tint){
   ground.material.color.set(tint??0xffffff)
   prevTint=tint
  }
  for(const cull of cullers)cull(bounds,projection)
 }
 update.roads=()=>current?.roads
 update.pick=ray=>ground&&ray.intersectObject(ground,false)[0]?.point
 update.height=(x,z)=>current?.height(x,z)??0
 return update
}
function decorate(scene,{height,onRoad,roads,style},zone,mobile,ellipses){
 let seed=13621+zone*107
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const groups={},box=new T.BoxGeometry(),tree=new T.ConeGeometry(.5,1,mobile?5:7,1,mobile),stone=new T.DodecahedronGeometry(.5),pole=new T.CylinderGeometry(.5,.5,1,mobile?4:8,1,mobile)
 // Foliage layers share a transform. Keep the trunks separate for constant width.
 function crown(layers){
  return mergeGeometries(layers.map(([color,y,w,h,angle])=>{
   const g=tree.clone().scale(w,h,w).rotateY(angle).translate(0,y,0)
   const tint=new T.Color(color),data=new Float32Array(g.attributes.position.count*3)
   for(let i=0;i<data.length;i+=3)tint.toArray(data,i)
   return g.setAttribute('color',new T.BufferAttribute(data,3))
  }))
 }
 const pine=crown([[0x2a493c,.42,.52,.56,0],[0x3d5943,.59,.42,.56,.43],[0x516747,.76,.32,.56,-.31]])
 const shrub=crown([[0x43583a,.8,1,1.45,0],[0x5b7342,1.23,.68,1.16,0]])
 function add(shape,color,x,y,z,w,h,d,ry=0,rz=0,rx=0){
  if(style===3&&shape!==box&&water(x-mid,z))return
  if(shape!==box&&d<400&&onRoad(x,z,102+Math.min(85,d*.28)))return
  const level=height(x,z)
  y+=level
  if(shape===pine||shape===shrub)ellipses?.add(x,z,level,h*.34,h*.83,.32)
  else if(shape===stone&&d>22&&d<140)ellipses?.add(x,z,level,d*.74,h*.45,.36)
  const key=shape.uuid
  const g=groups[key]??={shape,items:[]}
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).scale(new T.Vector3(w,h,d)).setPosition(x,y,z)
  g.items.push([matrix,new T.Color(color)])
 }
 // Edge reflectors reuse the same instance batch as roadside barriers.
 for(const {points,loop} of roads)for(let i=2;i<points.length-2;i+=loop?5:4){
  const [x,z]=points[i],dx=points[i+1][0]-x,dz=points[i+1][1]-z
  const a=Math.atan2(dz,dx),side=i%3===0?-1:1
  const px=mid+x-Math.sin(a)*side*109,pz=z+Math.cos(a)*side*109
  if(Math.hypot(px-mid,pz)<1090||onRoad(px,pz,85))continue
  add(box,0x373c40,px,13,pz,11,36,11,-a)
  add(box,0xffcb58,px,33,pz,12,8,12,-a)
 }
 for(let i=0;i<260;i++){
  const x=mid/2+rand()*5400-2700,z=-2300-rand()*3200
  add(stone,i%2?0x66596a:0x4f5260,x*2,-160,z*2,1100+rand()*2760,700+(-z-720)*rand()*1.45,1100+rand()*900,rand(),rand()*.35)
 }
 for(let i=0;i<3600;i++){
  const x=rand()*9600-2400,z=rand()*6400-3460
  if(x>-135&&x<map.width+135&&Math.abs(z)<half+105)continue
  if(style===1&&i%5||style===4&&i%3||onRoad(x,z,192))continue
  const h=(80+rand()*255)*(Math.hypot(x-mid,z)<2460?.52:1)
  if(mobile&&i%2&&Math.abs(z)>1700)continue
  add(pole,0x493426,x,h*.2,z,8,h*.45,8)
  add(pine,style===2?0xddefff:0xffffff,x,0,z,h,h,h,rand())
  rand();rand() // Preserve subsequent seeded placements.
 }
 for(let i=0;i<2800;i++){
  const x=rand()*5500-350,z=rand()*3000-1500
  if(Math.abs(z)<half-65&&rand()<.85||onRoad(x,z,116))continue
  if(i%4===0){
   const d=rand()*(Math.abs(z)>half?68:9)+3
   add(stone,i%3?0x897b66:0x655e52,x,0,z,d*1.5,d,d,rand())
  }else for(let j=0;j<(mobile?1:3);j++)add(tree,j%2?0x848343:0xb1a25d,x+j*3,3,z,4,6+rand()*11,5,rand(),j*.4-.4)
 }
 // Keep the seeded woodland positions stable.
 for(let i=0;i<36;i++)rand()
 // Sparse outer landmarks frame the two flanking routes.
 for(const side of [-1,1])for(const sign of [-1,1]){
  for(let j=0;j<6;j++){
   const x=mid+side*(420+j*310),z=sign*(1070+rand()*80)
   for(let n=0;n<11;n++){
    const a=x+rand()*195-90,b=z+rand()*110-55,r=rand()*68+22
    if(n%3===0)add(stone,0x796c57,a,0,b,r*1.4,r,r,rand())
    else {
     add(pole,0x574131,a,r*.5,b,6,r,6)
     add(shrub,0xffffff,a,0,b,r,r,r)
    }
   }
  }
 }
 if(style===3)for(const s of [-1,1]){
  add(box,0x455260,mid+2220,6,s*94,1620,13,8)
  for(let x=1430;x<3000;x+=140){
   add(box,0x344651,mid+x,18,s*94,15,40,14)
   add(box,0xf6cf72,mid+x,38,s*94,16,8,15)
  }
 }
 // A few modular blocks outside the asphalt, sharing the existing box batch.
 if(style===4)for(let i=0;i<64;i++){
  const a=i*2.4,r=1640+rand()*1320,x=mid+r*Math.cos(a),z=r*Math.sin(a)
  if(onRoad(x,z,218))continue
  const h=85+rand()*155
  add(box,0x616769,x,h*.5-24,z,162,h+48,136)
  add(box,0xb9b5a3,x,h+4,z,167,9,142)
  add(box,0x444d52,x-28,h+16,z,56,18,43)
  for(let j=28;j<h-10;j+=38)add(box,0x263a45,x,j,z,164,13,138)
 }
 // Low rock outcrops frame the approaches without hiding the central grid.
 for(let i=0;i<105;i++){
  const angle=rand()*Math.PI*2,r=1530+rand()*1200
  const x=mid+r*Math.cos(angle),z=r*Math.sin(angle)
  const size=80+rand()*215
  if(onRoad(x,z,245))continue
  add(stone,[0x908265,0xbc7350,0xc9d5da,0x738987,0x777677,0x737667][style],x,-6,z,size*1.2,size*.88,size,angle)
 }
 ellipses?.finish()
 const cullers=[]
 if(mobile&&ellipses?.mesh)cullers.push(shadowVisibility(ellipses.mesh))
 for(const {shape,items} of Object.values(groups)){
  // Flat materials derive normals in the fragment shader. UVs are unused.
  // Retain vertex paint so the three canopy layers keep their separate tones.
  shape.deleteAttribute('normal');shape.deleteAttribute('uv')
  const indexed=mergeVertices(shape)
  indexed.clearGroups()
  const batch=new T.InstancedMesh(indexed,new T.MeshStandardMaterial({flatShading:true,vertexColors:!!shape.attributes.color}),items.length)
  if(mobile)cullers.push(terrainVisibility(batch,items))
  else items.forEach(([matrix,color],i)=>{batch.setMatrixAt(i,matrix);batch.setColorAt(i,color)})
  batch.castShadow=batch.receiveShadow=true;scene.add(batch)
 }
 return cullers
}
