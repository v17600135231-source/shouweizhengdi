import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Mark armour, insignia and paint once, then switch palette per instance.
// Untextured assemblies use their UVs for the lamp mask and palette index.
export const blue=[0x267599,0x48dcff,0x405a70],red=[0xb54330,0xff6945,0x754741]
const paletteSwaps=blue.map((value,i)=>{
 const rgb=n=>'vec3('+new T.Color(n).toArray().join(',')+')'
 return 'if(uv.y=='+(i+1)+'.0) vColor.rgb=mix('+rgb(value)+','+rgb(red[i])+',sideFlag);'
}).join('\n')

export function rigidMaterial(base){
 const mat=base.clone()
 mat.vertexColors=true
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying float lamp;\n'+shader.vertexShader.replace('#include <color_vertex>',`
   #include <color_vertex>
   lamp=uv.x;
   float sideFlag=0.;
   #ifdef USE_BATCHING_COLOR
    sideFlag=batchingColor.r;
   #elif defined(USE_INSTANCING_COLOR)
    sideFlag=instanceColor.r;
   #endif
   vColor.rgb=color.rgb;
   ${paletteSwaps}
  `)
  shader.fragmentShader='varying float lamp;\n'+shader.fragmentShader.replace(
   '#include <opaque_fragment>','outgoingLight=mix(outgoingLight,diffuseColor.rgb,lamp);\n#include <opaque_fragment>')
 }
 return mat
}

export function coloredPart(shape,matrix,color,lit,hex){
 const piece=shape.clone().applyMatrix4(matrix)
 const n=piece.attributes.position.count
 if(!piece.index)piece.setIndex(Array.from({length:n},(_,i)=>i))
 const tint=new Float32Array(n*3),mask=new Float32Array(n*2)
 const slot=Math.max(blue.indexOf(hex),red.indexOf(hex))+1
 for(let i=0;i<n;i++){
  color.toArray(tint,i*3)
  mask[i*2]=Number(lit);mask[i*2+1]=slot
 }
 piece.setAttribute('color',new T.BufferAttribute(tint,3))
 piece.setAttribute('uv',new T.BufferAttribute(mask,2))
 return piece
}

// Reuse a single geometry atlas and a dense prefix of matrix slots. Actor culling
// already happens in world.js, before any parts are submitted.
export function rigidBatch(scene,material){
 const flags=[]
 let mesh,used=0,previous=0,vertices=8192,indices=24576
 function register(pieces){
  const shape=mergeGeometries(pieces)
  if(!mesh){
   mesh=new T.BatchedMesh(128,vertices,indices,material)
   mesh.castShadow=mesh.receiveShadow=true
   mesh.frustumCulled=mesh.perObjectFrustumCulled=mesh.sortObjects=false
   scene.add(mesh)
  }
  const nv=shape.attributes.position.count,ni=shape.index.count
  if(nv>mesh.unusedVertexCount||ni>mesh.unusedIndexCount){
   vertices=Math.max(vertices*2,vertices+nv)
   indices=Math.max(indices*2,indices+ni)
   mesh.setGeometrySize(vertices,indices)
  }
  return mesh.addGeometry(shape)
 }
 function place(id,frame,flag){
  if(used===mesh.maxInstanceCount)mesh.setInstanceCount(used*2)
  if(used===mesh.instanceCount)mesh.addInstance(id)
  else{
   if(mesh.getGeometryIdAt(used)!==id){
    // In r180 setGeometryIdAt alone does not refresh cached multi-draw ranges.
    mesh.setVisibleAt(used,false)
    mesh.setGeometryIdAt(used,id)
    mesh.setVisibleAt(used,true)
   }else if(used>=previous)mesh.setVisibleAt(used,true)
  }
  if(flags[used]!==flag){
   mesh.setColorAt(used,flag)
   flags[used]=flag
  }
  mesh.setMatrixAt(used++,frame)
 }
 function finish(){
  if(!mesh)return
  for(let i=used;i<previous;i++)mesh.setVisibleAt(i,false)
  mesh.visible=used>0
  previous=used;used=0
 }
 return {register,place,finish}
}
