import {Int16BufferAttribute,DynamicDrawUsage} from 'three'

// All checks stay within one rigid part. Never use the barrel to remove
// cradle faces: recoil and elevation can uncover them at any time.
const planes=new Map()
function hull(shape){
 let edges=planes.get(shape)
 if(edges)return edges
 edges=[]
 if(shape.inner){
  const n=(shape.points.length-2)/2
  for(let i=0;i<n;i++){
   const a=(i+.5)*2*Math.PI/n
   edges.push([Math.sin(a),Math.cos(a),Math.cos(Math.PI/n)])
  }
 }
 planes.set(shape,edges)
 return edges
}

// A point on a contact plane is covered only if moving along the face
// normal enters the neighbour. This keeps flush paint and exposed seams.
const eps=.00008
function covers(q,x,y,z,nx,ny,nz){
 const u=q.c*x+q.s*y,v=q.c*y-q.s*x
 const du=q.c*nx+q.s*ny,dv=q.c*ny-q.s*nx
 if(Math.abs(v)>q.hy+eps||Math.abs(v)>=q.hy-eps&&v*dv>eps)return false
 if(!q.shape.inner){
  return Math.abs(u)<=q.hx+eps&&Math.abs(z)<=q.hz+eps&&
    (Math.abs(u)<q.hx-eps||u*du<=eps)&&(Math.abs(z)<q.hz-eps||z*nz<=eps)
 }
 for(const [a,b,edge] of hull(q.shape)){
  const gap=edge*q.hx-a*u-b*z*q.hx/q.hz
  if(gap < -eps||gap<=eps&&a*du+b*nz*q.hx/q.hz>eps)return false
 }
 return true
}

export function defenseFaces(p,parts,pos){
 const ids=p.shape.indices
 let hidden
 for(const q of parts){
  if(q===p||p.left>q.right+eps||p.right<q.left-eps||p.bottom>q.top+eps||
     p.top<q.bottom-eps||p.front>q.back+eps||p.back<q.front-eps)continue
  let possible=0
  for(let i=p.start,bit=1;i<p.end;i+=3,bit<<=1){
   const x=pos[i],y=pos[i+1],z=pos[i+2]
   if(x>=q.left-eps&&x<=q.right+eps&&y>=q.bottom-eps&&y<=q.top+eps&&z>=q.front-eps&&z<=q.back+eps)possible|=bit
  }
  if(!possible)continue
  for(let j=0;j<ids.length;j+=3){
   if(hidden?.[j/3]||!(possible>>ids[j]&1)||!(possible>>ids[j+1]&1)||!(possible>>ids[j+2]&1))continue
   const a=p.start+3*ids[j],b=p.start+3*ids[j+1],c=p.start+3*ids[j+2]
   const x=pos[b]-pos[a],y=pos[b+1]-pos[a+1],z=pos[b+2]-pos[a+2]
   const u=pos[c]-pos[a],v=pos[c+1]-pos[a+1],w=pos[c+2]-pos[a+2]
   const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u
   let k=j
   for(;k<j+3;k++){
    const i=p.start+3*ids[k]
    if(!covers(q,pos[i]-q.x,pos[i+1]-q.y,pos[i+2]-q.z,nx,ny,nz))break
   }
   if(k<j+3)continue
   hidden??=new Uint8Array(ids.length/3)
   hidden[j/3]=1
  }
 }
 return hidden
}

// Bits are -X,+X,-Y,+Y,-Z,+Z. For an angled face all nonzero
// components must point away for every instance before it can be culled.
const ALL=63
const BOTTOM=1,TRIM=2,TOP=3,SOLID=4
export function packStructure(g,upright,quantize=true){
 const pos=g.attributes.position,ids=g.index.array
 const buckets=new Map()
 let scale=1
 if(quantize&&pos.array.every(v=>Math.abs(v)<255.99)){
  const packed=new Int16Array(pos.array.length)
  for(let i=0;i<packed.length;i++)packed[i]=Math.round(pos.array[i]*128)
  g.setAttribute('position',new Int16BufferAttribute(packed,3))
  scale=1/128
 }
 // Classify the final quantized triangles, including the cylinder caps.
 const p=g.attributes.position.array
 for(let i=0;i<ids.length;i+=3){
  const a=3*ids[i],b=3*ids[i+1],c=3*ids[i+2]
  const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
  const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2]
  const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u
  const axis=(nx<0?1:nx>0?2:0)|(ny<0?4:ny>0?8:0)|(nz<0?16:nz>0?32:0)
  const underside=upright&&axis===4
  const trim=!underside&&g.userData.trim?.[i/3]
  const pass=underside?BOTTOM:trim?TRIM:upright&&axis===8?TOP:SOLID
  const key=pass*64+axis
  let bucket=buckets.get(key)
  if(!bucket)buckets.set(key,bucket=[])
  bucket.push(ids[i],ids[i+1],ids[i+2])
 }
 delete g.userData.trim
 const blocks=[]
 let start=0,shadow=0,trim=0,offset=0
 // Initial order supports still renders and catalogue icons without a camera.
 for(const pass of [BOTTOM,SOLID,TOP,TRIM])for(const [key,list] of buckets){
  if((key>>6)!==pass)continue
  const count=list.length
  blocks.push({axis:key&63,pass,offset,count,slot:0})
  ids.set(list,offset);offset+=count
  if(pass===BOTTOM)start+=count
  if(pass===BOTTOM||pass===SOLID)shadow+=count
  if(pass===TRIM)trim+=count
 }
 const full=ids.length-start
 g.index.setUsage(DynamicDrawUsage)
 g.computeBoundingBox()
 g.userData.ranges={start,full,far:full-trim,shadow,scale,blocks,mask:-1,shadowCount:shadow,range:{start:0,count:0}}
 g.setDrawRange(start,full)
 return g
}

// Partition in place only when a direction or LOD changes. Reuse one
// scratch buffer across all structures, with no second index buffer on the GPU.
let scratch=new Uint32Array(0)
export function structureRanges(mesh,eye,sun,far){
 const g=mesh.geometry,t=g.userData.ranges
 const a=mesh.instanceMatrix.array
 let cameraMask=eye?ALL:0,shadowMask=sun?ALL:0
 const {min,max}=g.boundingBox
 for(let i=0;i<mesh.count&&(cameraMask||shadowMask);i++){
  const k=i*16
  const dx=eye?eye.x-a[k+12]:0,dy=eye?eye.y-a[k+13]:0,dz=eye?eye.z-a[k+14]:0
  // Orthogonal instance axes include the construction and fixed-point scales.
  // Project into local space without inverting a matrix for each instance.
  for(let j=0;j<3;j++){
   const m=k+4*j,x=a[m],y=a[m+1],z=a[m+2],shift=2*j
   if(cameraMask&(3<<shift)){
    const side=dx*x+dy*y+dz*z,len2=x*x+y*y+z*z
    const lo=j===0?min.x:j===1?min.y:min.z
    const hi=j===0?max.x:j===1?max.y:max.z
    const skip=side>hi*len2+.0001?1:side<lo*len2-.0001?2:0
    cameraMask&=~((3^skip)<<shift)
   }
   if(shadowMask&(3<<shift)){
    // PCF shadow maps render back faces of these single-sided solids.
    const side=sun.x*x+sun.y*y+sun.z*z
    const skip=side>.0001?2:side<-.0001?1:0
    shadowMask&=~((3^skip)<<shift)
   }
  }
 }
 const mask=cameraMask|(shadowMask<<6)|(far?4096:0)
 if(t.mask===mask)return
 t.mask=mask
 const ids=g.index.array
 if(scratch.length<ids.length)scratch=new Uint32Array(ids.length)
 let start=0,shared=0,visible=0
 for(const b of t.blocks){
  const main=b.pass!==BOTTOM&&!(far&&b.pass===TRIM)&&(cameraMask&b.axis)!==b.axis
  const depth=(b.pass===BOTTOM||b.pass===SOLID)&&(shadowMask&b.axis)!==b.axis
  b.slot=depth?(main?1:0):(main?2:3)
  if(main)visible+=b.count
  if(depth){if(main)shared+=b.count;else start+=b.count}
 }
 let offset=0,first=ids.length,last=0
 for(let slot=0;slot<4;slot++)for(const b of t.blocks){
  if(b.slot!==slot)continue
  if(b.offset!==offset){
   first=Math.min(first,offset)
   last=offset+b.count
  }
  for(let i=0;i<b.count;i++)scratch[offset+i]=ids[b.offset+i]
  b.offset=offset;offset+=b.count
 }
 if(first<last){
  for(let i=first;i<last;i++)ids[i]=scratch[i]
  // Three clears the range after upload. Merge any pending edits if
  // a frame was skipped; reuse the same range object on the next change.
  if(g.index.updateRanges.length){
   first=Math.min(first,t.range.start)
   last=Math.max(last,t.range.start+t.range.count)
  }else g.index.updateRanges.push(t.range)
  t.range.start=first;t.range.count=last-first
  g.index.needsUpdate=true
 }
 t.shadowCount=start+shared
 g.setDrawRange(start,visible)
}

export function beforeStructureShadow(renderer,object,camera,light,g){
 const t=g.userData.ranges
 t.restoreStart=g.drawRange.start;t.restoreCount=g.drawRange.count
 g.setDrawRange(0,t.shadowCount)
}
export function afterStructureShadow(renderer,object,camera,light,g){
 const t=g.userData.ranges
 g.setDrawRange(t.restoreStart,t.restoreCount)
}
