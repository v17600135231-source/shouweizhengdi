import {Vector3,BufferAttribute,BufferGeometry,Float32BufferAttribute} from 'three'

// Actor shaders use paint and normals, never a texture seam. Index each
// template once, before either the rigid baker or the march texture sees it.
export function actorGeometry(shape,unlit=false){
 const {position:p,normal:n,color:c}=shape.attributes
 const ids=shape.index?.array
 const indices=[],positions=[],normals=[],colors=[],lookup=new Map()
 const remap=new Int32Array(p.count).fill(-1)
 function vertex(i){
  if(remap[i]>=0)return remap[i]
  const key=[p.getX(i),p.getY(i),p.getZ(i)]
  // The lamp pass ignores normals. Share corners across hard face seams.
  if(unlit)key.push(0,1,0)
  else key.push(n.getX(i),n.getY(i),n.getZ(i))
  if(c)key.push(c.getX(i),c.getY(i),c.getZ(i))
  const hash=key.map(x=>Math.round(x*1e6)).join(',')
  let id=lookup.get(hash)
  if(id===undefined){
   id=positions.length/3
   lookup.set(hash,id)
   positions.push(key[0],key[1],key[2])
   normals.push(key[3],key[4],key[5])
   if(c)colors.push(key[6],key[7],key[8])
  }
  return remap[i]=id
 }
 function face(a,b,d){
  const ux=p.getX(b)-p.getX(a),uy=p.getY(b)-p.getY(a),uz=p.getZ(b)-p.getZ(a)
  const vx=p.getX(d)-p.getX(a),vy=p.getY(d)-p.getY(a),vz=p.getZ(d)-p.getZ(a)
  if((uy*vz-uz*vy)**2+(uz*vx-ux*vz)**2+(ux*vy-uy*vx)**2<1e-22)return
  indices.push(vertex(a),vertex(b),vertex(d))
 }
 const drum=shape.type==='CylinderGeometry'||shape.type==='ConeGeometry'
 if(drum){
  // Cap normals stay separate from the side wall. The cap ring uses
  // the same winding as Three's fan, with no duplicated centre vertices.
  for(const {start,count,materialIndex} of shape.groups){
   if(!materialIndex){
    for(let i=start;i<start+count;i+=3)face(ids[i],ids[i+1],ids[i+2])
   }else{
    const rim=ids[start+(materialIndex===1?0:1)]
    for(let i=1;i<count/3-1;i++){
     if(materialIndex===1)face(rim,rim+i,rim+i+1)
     else face(rim,rim+i+1,rim+i)
    }
   }
  }
 }else if(ids){
  for(let i=0;i<ids.length;i+=3)face(ids[i],ids[i+1],ids[i+2])
 }else for(let i=0;i<p.count;i+=3)face(i,i+1,i+2)
 const g=new BufferGeometry()
 if(drum)g.userData.sides=shape.parameters.radialSegments
 g.setAttribute('position',new Float32BufferAttribute(positions,3))
 g.setAttribute('normal',new Float32BufferAttribute(normals,3))
 if(c)g.setAttribute('color',new Float32BufferAttribute(colors,3))
 g.setIndex(indices)
 return g
}

// Remove unreferenced vertices after occlusion. Pack each final stream
// directly so there is no full-size intermediate merged mesh.
export function bakeAssembly(pieces){
 trimAssembly(pieces)
 let vertices=0,count=0
 for(const part of pieces){
  count+=part.indices.length
  const map=part.remap=new Uint32Array(part.position.count)
  for(const id of part.indices)if(!map[id])map[id]=++vertices
 }
 const g=new BufferGeometry()
 const pos=new Float32Array(vertices*3),normal=new Int16Array(vertices*3)
 const color=new Uint16Array(vertices*3),uv=new Uint8Array(vertices*2)
 const ids=vertices>=65535?new Uint32Array(count):new Uint16Array(count)
 const n=new Vector3()
 let cursor=0
 for(const part of pieces){
  const map=part.remap
  for(const i of part.indices)ids[cursor++]=map[i]-1
  for(let i=0;i<map.length;i++){
   const j=map[i]-1
   if(j<0)continue
   const t=j*3,s=i*3,p=part.position.array
   pos[t]=p[s];pos[t+1]=p[s+1];pos[t+2]=p[s+2]
   n.fromBufferAttribute(part.normal,i).applyNormalMatrix(part.normalMatrix)
   normal[t]=Math.round(n.x*32767);normal[t+1]=Math.round(n.y*32767);normal[t+2]=Math.round(n.z*32767)
   color[t]=part.r;color[t+1]=part.g;color[t+2]=part.b
   uv[j*2]=part.lamp;uv[j*2+1]=part.slot
  }
 }
 g.setAttribute('position',new BufferAttribute(pos,3))
 g.setAttribute('normal',new BufferAttribute(normal,3,true))
 g.setAttribute('color',new BufferAttribute(color,3,true))
 g.setAttribute('uv',new BufferAttribute(uv,2))
 g.setIndex(new BufferAttribute(ids,1))
 return g
}

// Only remove triangles contained in a convex solid in this rigid assembly.
function trimAssembly(pieces){
 const covers=[]
 let max=0
 for(const part of pieces){
  if(part.cover)covers.push(part)
  max=Math.max(max,part.position.count)
 }
 if(!covers.length)return
 const inside=new Uint8Array(max)
 for(const part of pieces){
  const ids=part.indices,p=part.position.array
  let size=ids.length
  for(const cover of covers){
   if(part===cover||!part.boundingBox.intersectsBox(cover.boundingBox))continue
   const {inverse,radius,type}=cover.cover,m=inverse.elements,sphere=type==='ball'
   let count=0
   for(let i=0,j=0;i<p.length;i+=3,j++){
    const x=p[i],y=p[i+1],z=p[i+2]
    const u=m[0]*x+m[4]*y+m[8]*z+m[12]
    const v=m[1]*x+m[5]*y+m[9]*z+m[13]
    const w=m[2]*x+m[6]*y+m[10]*z+m[14]
    inside[j]=sphere?u*u+v*v+w*w<radius:Math.abs(v)<.4999&&(radius?u*u+w*w<radius:Math.abs(u)<.4999&&Math.abs(w)<.4999)
    count+=inside[j]
   }
   if(count<3)continue
   let end=0
   for(let i=0;i<size;i+=3){
    if(inside[ids[i]]&&inside[ids[i+1]]&&inside[ids[i+2]])continue
    ids[end++]=ids[i];ids[end++]=ids[i+1];ids[end++]=ids[i+2]
   }
   size=end
   if(!size)break
  }
  if(size!==ids.length)part.indices=ids.subarray(0,size)
 }
}
