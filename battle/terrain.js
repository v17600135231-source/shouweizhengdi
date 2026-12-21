import {terrainVisibility} from './visibility.js'
import {map,mid,half} from './map.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
export const river=x=>360*Math.sin((x-mid)/544)
export function terrain(scene,{mobile=false,createCanvas}={}){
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
 seed=13621
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;tex.repeat.set(3,3);tex.offset.set(-1,-1)
 const ground=new T.Mesh(new T.PlaneGeometry(18432,9216),new T.MeshStandardMaterial({map:tex,roughness:1}))
 ground.rotation.x=-Math.PI/2;ground.position.x=mid;ground.receiveShadow=true;scene.add(ground)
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
  const key=shape.uuid
  const g=groups[key]??={shape,items:[]}
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).scale(new T.Vector3(w,h,d)).setPosition(x,y,z)
  g.items.push([matrix,new T.Color(color)])
 }
 add(box,0x817955,mid,-12,0,14000,20,14000)
 for(let i=0;i<260;i++){
  const x=rand()*7200-2400,z=-1250-rand()*3200
  add(stone,i%2?0x66596a:0x4f5260,x*2,-160,z*2,1100+rand()*2760,700+(-z-720)*rand()*1.45,1100+rand()*900,rand(),rand()*.35)
 }
 for(let i=0;i<3600;i++){
  const x=rand()*9600-2400,z=rand()*6400-3460
  if(x>-135&&x<map.width+135&&Math.abs(z)<half+105)continue
  const h=(80+rand()*255)*(z>1700?1.25:z>1000?.50:1)
  if(mobile&&i%2&&Math.abs(z)>1700)continue
  add(pole,0x493426,x,h*.2,z,8,h*.45,8)
  add(pine,0xffffff,x,0,z,h,h,h,rand())
  rand();rand() // Preserve subsequent seeded placements.
 }
 for(let i=0;i<2800;i++){
  const x=rand()*5500-350,z=rand()*3000-1500
  if(Math.abs(z)<half-65&&rand()<.85)continue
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
  for(let j=0;j<5;j++){
   const x=mid+side*(510+j*305)
   add(box,0x594935,x,17,sign*830,6,34,6)
   add(box,0xc4b08a,x,33,sign*830,35,11,5)
  }
 }
 const cullers=[]
 for(const {shape,items} of Object.values(groups)){
  const batch=new T.InstancedMesh(shape,new T.MeshStandardMaterial({flatShading:true,vertexColors:!!shape.attributes.color}),items.length)
  if(mobile)cullers.push(terrainVisibility(batch,items))
  else items.forEach(([matrix,color],i)=>{batch.setMatrixAt(i,matrix);batch.setColorAt(i,color)})
  batch.castShadow=batch.receiveShadow=true;scene.add(batch)
 }
 // Shallow gravel channel for the dry river zone.
 const verts=[],colors=[],indices=[]
 for(let i=0;i<=128;i++){
  const x=mid+(i-64)*50,z=river(x),r=100+rand()*18
  for(const t of [-1,-.78,.78,1]){
   verts.push(x,.8,z+t*r)
   const shade=(Math.abs(t)===1?.63:.94)+rand()*.09
   colors.push(shade,shade*.69,shade*.38)
  }
  for(let j=0;i&&j<3;j++){
   const a=(i-1)*4+j
   indices.push(a,a+1,a+4,a+4,a+1,a+5)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals()
 const bed=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,transparent:true,opacity:.56,depthWrite:false}))
 bed.receiveShadow=true;scene.add(bed)
 let prev
 return (zone=0,bounds,projection)=>{
  for(const cull of cullers)cull(bounds,projection)
  if(prev===zone)return
  prev=zone;bed.visible=zone===1
  ground.material.color.set(zone?0xffc496:0xffffff)
 }
}
