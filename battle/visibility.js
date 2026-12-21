import {Box3,Matrix4,Vector3,DynamicDrawUsage} from 'three'

// Keep one draw per shape. Repack only when the camera crosses a cell boundary.
export function terrainVisibility(mesh,items){
 const cells=new Map()
 const {geometry}=mesh
 geometry.computeBoundingBox()
 const center=new Vector3(),box=new Box3()
 for(const [matrix,tint] of items){
  center.setFromMatrixPosition(matrix)
  const key=Math.floor(center.x/640)+','+Math.floor(center.z/640)
  if(!cells.has(key))cells.set(key,{box:new Box3(),items:[],visible:false})
  const cell=cells.get(key)
  cell.box.union(box.copy(geometry.boundingBox).applyMatrix4(matrix))
  cell.items.push([matrix,tint])
 }
 for(const cell of cells.values()){
  // Retain offscreen trees that may cast shadows into the shot.
  cell.box.expandByScalar(240)
  cell.matrices=new Float32Array(cell.items.length*16)
  cell.colors=new Float32Array(cell.items.length*3)
  cell.items.forEach(([matrix,tint],i)=>{
   matrix.toArray(cell.matrices,i*16)
   tint.toArray(cell.colors,i*3)
  })
  delete cell.items
 }
 mesh.frustumCulled=false
 mesh.visible=false
 mesh.setColorAt(0,items[0][1])
 mesh.instanceMatrix.setUsage(DynamicDrawUsage)
 mesh.instanceColor.setUsage(DynamicDrawUsage)
 const last=new Matrix4()
 return (frustum,projection)=>{
  if(last.equals(projection))return
  last.copy(projection)
  let changed=false
  for(const cell of cells.values()){
   const visible=frustum.intersectsBox(cell.box)
   if(visible!==cell.visible){cell.visible=visible;changed=true}
  }
  if(!changed)return
  let count=0
  for(const cell of cells.values())if(cell.visible){
   mesh.instanceMatrix.array.set(cell.matrices,count*16)
   mesh.instanceColor.array.set(cell.colors,count*3)
   count+=cell.colors.length/3
  }
  mesh.count=count
  uploadVisible(mesh)
 }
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
export function distantModel(pixels,previous){
 return pixels<(previous===true?43:previous===false?36:40)
}
