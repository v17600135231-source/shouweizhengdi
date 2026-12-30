import * as T from 'three'

// Mark armour, insignia and paint once, then switch palette per instance.
// Untextured assemblies use their UVs for the lamp mask and palette index.
export const blue=[0xedf1f5,0x4bcbf0,0xc8d0d8],red=[0xb82830,0xff4c38,0x2a303a]
const paletteSwaps=blue.map((value,i)=>{
 const rgb=n=>'vec3('+new T.Color(n).toArray().join(',')+')'
 return 'if(uv.y=='+(i+1)+'.0) vColor.rgb=mix('+rgb(value)+','+rgb(red[i])+',sideFlag);'
}).join('\n')

export function rigidMaterial(base){
 const mat=base.clone()
 mat.vertexColors=true
 mat.metalness=Math.min(mat.metalness,.24)
 mat.roughness=Math.max(mat.roughness,.50)
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying float lamp; varying float cloak;\n'+shader.vertexShader.replace('#include <color_vertex>',`
   #include <color_vertex>
   lamp=uv.x;
   float sideFlag=0.; float hit=0.; cloak=0.;
   #ifdef USE_BATCHING_COLOR
    sideFlag=batchingColor.r; hit=sideFlag-batchingColor.b; cloak=batchingColor.g-sideFlag;
   #elif defined(USE_INSTANCING_COLOR)
    sideFlag=instanceColor.r; hit=sideFlag-instanceColor.b; cloak=instanceColor.g-sideFlag;
   #endif
   vColor.rgb=color.rgb;
   ${paletteSwaps}
   vColor.rgb+=hit*vec3(.42,.19,.08);
  `)
  shader.fragmentShader='varying float lamp; varying float cloak;\n'+shader.fragmentShader
   .replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    float rimFresnel=pow(1.0-clamp(abs(dot(normal,normalize(vViewPosition))),0.0,1.0),2.6);
    totalEmissiveRadiance+=vec3(.18,.22,.28)*rimFresnel*(1.0-lamp);
   `)
   .replace(
    '#include <opaque_fragment>','if(cloak>.5 && mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),3.)<1.) discard; outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.28,lamp);\n#include <opaque_fragment>')
 }
 return mat
}

// Only transformed positions and mutable indices are needed for occlusion.
// Share the template normals and paint until the final visible vertex pass.
export function assemblyPart(shape,matrix,color,lit,hex){
 const position=shape.attributes.position.clone().applyMatrix4(matrix)
 return {position,normal:shape.attributes.normal,normalMatrix:new T.Matrix3().getNormalMatrix(matrix),
  indices:shape.index.array.slice(),boundingBox:new T.Box3().setFromBufferAttribute(position),
  r:Math.round(color.r*65535),g:Math.round(color.g*65535),b:Math.round(color.b*65535),
  lamp:Number(lit),slot:Math.max(blue.indexOf(hex),red.indexOf(hex))+1}
}

export function coloredPart(shape,matrix,color,lit,hex){
 const piece=shape.clone().applyMatrix4(matrix)
 const n=piece.attributes.position.count
 if(!piece.index)piece.setIndex(Array.from({length:n},(_,i)=>i))
 const tint=new Uint16Array(n*3),mask=new Uint8Array(n*2)
 const r=Math.round(color.r*65535),g=Math.round(color.g*65535),b=Math.round(color.b*65535)
 const slot=Math.max(blue.indexOf(hex),red.indexOf(hex))+1
 for(let i=0;i<n;i++){
  tint[i*3]=r;tint[i*3+1]=g;tint[i*3+2]=b
  mask[i*2]=Number(lit);mask[i*2+1]=slot
 }
 piece.setAttribute('color',new T.BufferAttribute(tint,3,true))
 piece.setAttribute('uv',new T.BufferAttribute(mask,2))
 return piece
}

// Reuse a single geometry atlas and a dense prefix of matrix slots. Actor culling
// already happens in world.js, before any parts are submitted.
export function rigidBatch(scene,material){
 const flags=[]
 let mesh,used=0,previous=0,vertices=8192,indices=24576
 function register(shape){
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
