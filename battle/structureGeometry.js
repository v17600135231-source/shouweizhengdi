import * as T from 'three'

// Flat shading derives face normals from screen-space derivatives. With one
// solid colour per part, its edges can share positions without smoothing.
function template(shape){
 const points=[],lookup=new Map(),indices=[]
 const a=shape.attributes.position.array
 for(const id of shape.index.array){
  const xyz=[a[id*3],a[id*3+1],a[id*3+2]]
  const key=xyz.map(v=>Math.abs(v)<1e-10?0:v).join(',')
  if(!lookup.has(key)){lookup.set(key,points.length);points.push(xyz)}
  indices.push(lookup.get(key))
 }
 return {points,indices}
}
const plate=template(new T.PlaneGeometry())
const cube=template(new T.BoxGeometry())
const drum=template(new T.CylinderGeometry(.5,.5,1,12))
// A 12-sided drum has 26 unique vertices, so one 32-bit mask suffices.
const bolt=template(new T.CylinderGeometry(.5,.5,1,8))
drum.inner=Math.cos(Math.PI/12)**2
bolt.inner=Math.cos(Math.PI/8)**2
const round=Math.fround

// Only discard a triangle if all three corners are strictly inside the
// same convex solid. Keep coplanar details, seams and moving parts intact.
function interior(part,parts,positions){
 const {start,end,left,right,bottom,top,front,back}=part
 if(end-start>32*3)return 0
 let hidden=0
 for(const q of parts){
  if(q===part||q.angle||left>=q.right||right<=q.left||bottom>=q.top||
     top<=q.bottom||front>=q.back||back<=q.front)continue
  let mask=0
  for(let i=start,bit=1;i<end;i+=3,bit<<=1){
   const x=positions[i],y=positions[i+1],z=positions[i+2]
   if(x<=q.left||x>=q.right||y<=q.bottom||y>=q.top||z<=q.front||z>=q.back)continue
   if(q.shape.inner&&((x-q.x)/q.rx)**2+((z-q.z)/q.rz)**2>=q.shape.inner)continue
   mask|=bit
  }
  if(!mask)continue
  const ids=part.shape.indices
  for(let j=0;j<ids.length;j+=3){
   if((mask>>ids[j]&1)&&(mask>>ids[j+1]&1)&&(mask>>ids[j+2]&1)){
    hidden||=new Uint8Array(ids.length/3)
    hidden[j/3]=1
   }
  }
 }
 return hidden
}

export function structureBuilder(){
 const parts=[],positions=[],colors=[],indices=[]
 const color=new T.Color()
 function add(shape,tint,x,y,z,w,h,d,angle=0){
  if(shape===drum&&Math.max(w,d)<=16)shape=bolt
  const start=positions.length,c=Math.cos(angle),s=Math.sin(angle)
  const rx=w/2-.001,rz=d/2-.001,ry=h/2-.001
  const dx=angle?Math.abs(c*w/2)+Math.abs(s*h/2):rx
  const dy=angle?Math.abs(s*w/2)+Math.abs(c*h/2):ry
  color.setHex(tint)
  const red=Math.round(color.r*65535),green=Math.round(color.g*65535),blue=Math.round(color.b*65535)
  for(const point of shape.points){
   const u=round(point[0]*w),v=round(point[1]*h)
   positions.push(round(x+round(c*u-s*v)),round(y+round(s*u+c*v)),round(z+round(point[2]*d)))
   colors.push(red,green,blue)
  }
  parts.push({shape,start,end:positions.length,x,z,rx,rz,angle,
   left:x-dx,right:x+dx,bottom:y-dy,top:y+dy,front:z-rz,back:z+rz})
 }
 function finish(){
  for(const part of parts){
   const hidden=interior(part,parts,positions),ids=part.shape.indices,offset=part.start/3
   for(let i=0;i<ids.length;i+=3){
    if(hidden&&hidden[i/3])continue
    indices.push(offset+ids[i],offset+ids[i+1],offset+ids[i+2])
   }
  }
  // Compact in place after visibility testing so removed caps leave no orphan vertices.
  const remap=new Uint32Array(positions.length/3)
  for(const index of indices)remap[index]=1
  let size=0
  for(let i=0;i<remap.length;i++){
   if(!remap[i])continue
   remap[i]=size
   if(size!==i)for(let j=0;j<3;j++){
    positions[size*3+j]=positions[i*3+j]
    colors[size*3+j]=colors[i*3+j]
   }
   size++
  }
  for(let i=0;i<indices.length;i++)indices[i]=remap[indices[i]]
  positions.length=colors.length=size*3
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new T.Uint16BufferAttribute(colors,3,true))
  geometry.setIndex(indices)
  return geometry
 }
 // Flush markings have no volume and cannot occlude neighboring parts.
 function stripe(tint,x,y,z,w,h,angle=0){
  add(plate,tint,x,y,z,w,h,0,angle)
 }
 return {stripe,box:add.bind(null,cube),tube:add.bind(null,drum),finish}
}
