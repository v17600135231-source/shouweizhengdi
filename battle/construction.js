import {scaffold as makeScaffold} from './scaffold.js'
import {structureBuilder} from './structureGeometry.js'
import {defenseFaces,packStructure} from './defenseGeometry.js'

export function ramp(t,start,end){
 const f=Math.max(0,Math.min(1,(t-start)/(end-start)))
 return f*f*(3-2*f)
}

// Record authored primitives once, keeping each panel, mast and pipe rigid.
// Per-layer face removal retains exposed surfaces until the next part lands.
function sections(bake){
 const parts=[]
 let top=0
 const record=type=>(...args)=>{
  parts.push({type,args})
  top=Math.max(top,args[2]+args[5]/2)
 }
 bake({box:record('box'),tube:record('tube')})
 const layers=Array.from({length:3},()=>structureBuilder(defenseFaces))
 for(const {type,args} of parts){
  const y=args[2],bottom=y-args[5]/2
  const level=y<19?0:bottom<24||y<top*.58?1:2
  layers[level][type](...args)
 }
 return layers.map(layer=>{
  const g=layer.finish()
  if(!g.index.count)return null
  g.computeBoundingBox()
  const {min,max}=g.boundingBox
  g.userData.weld={bottom:min.y-1,height:max.y-min.y+6}
  // Bounds must use the packed coordinate system after quantization.
  g.boundingBox=null
  return packStructure(g,true)
 })
}

export function worksite(place,material){
 let gear
 // The temporary batches use the instance colour channel to pass one cut
 // height per site. Completed meshes keep their original shader and buffers.
 const welding=material.clone()
 welding.onBeforeCompile=shader=>{
  shader.vertexShader='varying float seam;\n'+shader.vertexShader.replace('#include <color_vertex>',`
   vColor=color;
   seam=instanceColor.x-position.y*instanceColor.y;
  `)
  shader.fragmentShader='varying float seam;\n'+shader.fragmentShader
   .replace('#include <clipping_planes_fragment>', 'if(seam<0.)discard;\n#include <clipping_planes_fragment>')
   .replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=vec3(1.,.48,.07)*(1.-smoothstep(0.,4.,seam));
   `)
 }
 const models=new Map()
 function scaffold(b,h,t,s=1){
  if(t<=0)return
  gear??=makeScaffold()
  place(gear.geometry,gear.geometry,gear.material,b.x,h,b.y,s,t*s,s)
 }
 function assemble(key,b,h,t,bake,s=1){
  let model=models.get(key)
  if(!model){
   model={layers:sections(bake)}
   models.set(key,model)
  }
  model.used=true
  for(let i=0;i<3;i++){
   const shape=model.layers[i],start=.09+i*.25
   if(!shape||t<start)continue
   const offset=1-ramp(t,start,start+.22)
   const weld=shape.userData.weld
   weld.cut=weld.bottom+weld.height*ramp(t,start,start+.16)
   place(shape,shape,welding,b.x,h+1+offset*(i===0?0:i===1?5:14)*s,b.y,s,s,s,i===2?offset*.16:0)
  }
 }
 function finish(release){
  for(const [key,model] of models){
   if(model.used){model.used=false;continue}
   for(const shape of model.layers)if(shape)release(shape)
   models.delete(key)
  }
 }
 return {scaffold,assemble,finish}
}
