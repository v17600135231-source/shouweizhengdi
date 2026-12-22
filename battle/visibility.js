import {Box3,Matrix4,Vector3,DynamicDrawUsage} from 'three'

const cellSize=384

// Keep one draw per shape. Repack only when the camera crosses a cell boundary.
export function terrainVisibility(mesh,items){
 const cells=new Map()
 const {geometry}=mesh
 geometry.computeBoundingBox()
 const center=new Vector3(),box=new Box3()
 for(let i=0;i<items.length;i++){
  const [matrix,tint]=items[i]
  mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,tint)
  center.setFromMatrixPosition(matrix)
  const key=Math.floor(center.x/cellSize)+','+Math.floor(center.z/cellSize)
  if(!cells.has(key))cells.set(key,{box:new Box3(),items:[],visible:false})
  const cell=cells.get(key)
  cell.box.union(box.copy(geometry.boundingBox).applyMatrix4(matrix))
  cell.items.push(i)
 }
 for(const cell of cells.values()){
  // Shadows have independent bounds. Keep a small margin for edge pixels.
  cell.box.expandByScalar(16)
 }
 mesh.frustumCulled=false
 mesh.instanceMatrix.setUsage(DynamicDrawUsage)
 mesh.instanceColor.setUsage(DynamicDrawUsage)
 return cellVisibility(cells,mesh,[mesh.instanceMatrix,mesh.instanceColor])
}

// Permute in place: the visible prefix is drawn, and the hidden suffix doubles
// as the source for future entries. Only slots inside the new prefix upload.
function cellVisibility(cells,mesh,streams){
 const last=new Matrix4().multiplyScalar(0)
 const capacity=streams[0].count,dirty=new Uint8Array(capacity)
 const slots=new Uint32Array(capacity),owners=new Uint32Array(capacity)
 for(let i=0;i<capacity;i++)slots[i]=owners[i]=i
 const groups=Array.from(cells.values())
 const instanced=mesh.isInstancedMesh
 function publish(n){
  mesh.visible=n>0
  if(instanced)mesh.count=n
  else mesh.geometry.instanceCount=n
 }
 publish(0)
 let count=0
 return (frustum,projection)=>{
  if(last.equals(projection))return
  last.copy(projection)
  let lo=capacity,hi=-1,changed=false
  for(const cell of groups){
   const visible=frustum.intersectsBox(cell.box)
   if(visible===cell.visible)continue
   changed=true;cell.visible=visible
   for(const id of cell.items){
    const src=slots[id],dst=visible?count++:--count
    if(src!==dst){
     const other=owners[dst]
     slots[other]=src;owners[src]=other
     slots[id]=dst;owners[dst]=id
     for(const {array,itemSize:n} of streams){
      for(let a=src*n,b=dst*n,end=a+n;a<end;a++,b++){
       const tmp=array[a];array[a]=array[b];array[b]=tmp
      }
     }
    }
    // Reintroductions must upload even when the CPU slot stayed in place.
    const slot=visible?dst:src
    dirty[slot]=1;lo=Math.min(lo,slot);hi=Math.max(hi,slot)
   }
  }
  if(!changed)return
  publish(count)
  // Coalesce short gaps to avoid paying for many tiny bufferSubData calls.
  if(lo<=hi){
   for(const stream of streams)stream.clearUpdateRanges()
   let start=-1,end=-1
   function flush(){
    for(const stream of streams)stream.addUpdateRange(start*stream.itemSize,(end-start+1)*stream.itemSize)
   }
   for(let i=lo;i<=hi&&i<count;i++)if(dirty[i]){
    if(start<0||i-end>16){
     if(start>=0)flush()
     start=i
    }
    end=i
   }
   if(start>=0){
    flush()
    for(const stream of streams)stream.needsUpdate=true
   }
   dirty.fill(0,lo,hi+1)
  }
 }
}

// Use projected centers, not caster positions. The major radius encloses the
// whole feather at any sun angle, including shadows cast into the viewport.
export function shadowVisibility(mesh){
 const {center,shape}=mesh.geometry.attributes
 const cells=new Map(),p=new Vector3(),box=new Box3()
 for(let i=0;i<mesh.geometry.instanceCount;i++){
  p.fromBufferAttribute(center,i)
  const key=Math.floor(p.x/cellSize)+','+Math.floor(p.z/cellSize)
  if(!cells.has(key))cells.set(key,{box:new Box3(),items:[],visible:false})
  const cell=cells.get(key)
  cell.box.union(box.set(p,p).expandByScalar(shape.getX(i)+1))
  cell.items.push(i)
 }
 return cellVisibility(cells,mesh,[center,shape])
}

function uploadPrefix(attr,count){
 attr.clearUpdateRanges()
 attr.addUpdateRange(0,count*attr.itemSize)
 attr.needsUpdate=true
}

export function uploadVisible(mesh,updateColor=true){
 mesh.visible=mesh.count>0
 if(!mesh.visible)return
 uploadPrefix(mesh.instanceMatrix,mesh.count)
 if(updateColor&&mesh.instanceColor)uploadPrefix(mesh.instanceColor,mesh.count)
}

// Hysteresis avoids toggling detail when the camera shakes on impact.
export function mediumInfantry(pixels,previous){
 return pixels<(previous===true?98:previous===false?82:90)
}

export function distantModel(pixels,previous){
 return pixels<(previous===true?43:previous===false?36:40)
}
