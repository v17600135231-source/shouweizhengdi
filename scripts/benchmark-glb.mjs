// Geometry-only round trip. Runtime keeps its own materials, animation and instance transforms.
import assert from 'node:assert/strict'
import {Scene,Matrix4,Mesh,MeshStandardMaterial,Float32BufferAttribute} from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {structures} from '../battle/structures.js'
import {outpost} from '../battle/defense.js'
import {map} from '../battle/map.js'
import {perimeter} from '../mini/egress.js'
import {models} from '../mini/facilities/catalog.js'
import {workshop} from '../battle/models.js'
import {fleet} from '../mini/fleet.js'
import {air} from '../battle/catalog.js'

// Three's binary exporter expects browser FileReader even for an in-memory Blob.
globalThis.FileReader??=class {
 async readAsArrayBuffer(blob){
  this.result=await blob.arrayBuffer()
  this.onloadend()
 }
}
function buildings(){
 const base=outpost(map),scene=new Scene(),draw=structures(scene)
 base.core.tier=4
 base.sites.forEach((site,i)=>{
  site.owned=true
  const b=base.place(i<4?i+1:2,site,Infinity)
  b.level=5
  if(i>=4)b.model=models[4+(i-4)%(models.length-4)]
 })
 for(const {index,gate,exposed} of perimeter({land:base.sites.map(()=>({name:'occupied'}))})){
  Object.assign(index<0?base.core:base.sites[index].unit,{gate,exposed})
 }
 return {scene,draw:()=>draw(base)}
}
function actors(types,medium=false){
 const scene=new Scene(),m=workshop(scene,true,false),matrix=new Matrix4()
 const units=types.map((spec,i)=>({medium,k:spec.icon-5,spec,phase:i,world:true,alt:470,t:0,yaw:.2,direction:.7,gait:.9}))
 return {scene,draw(){
  m.begin()
  for(const u of units)m.model(u,1,matrix)
  m.finish()
 }}
}
const mixed=[false,true].flatMap(f=>fleet.filter(t=>air(t.icon-5)===f).slice(0,12))
const bytes=g=>[g.index,...Object.values(g.attributes)].reduce((n,a)=>n+(a?.array.byteLength||0),0)
const triangles=g=>(g.index??g.attributes.position).count/3
const median=a=>+a.sort((a,b)=>a-b)[a.length>>1].toFixed(3)
const results=[]
for(const [label,make] of [
 ['37 buildings',buildings],
 ['24 infantry',()=>actors(Array(24).fill({icon:11}))],
 ['24 infantry mid',()=>actors(Array(24).fill({icon:11}),true)],
 ['24 interceptors',()=>actors(Array(24).fill(fleet.find(t=>t.name==='截击机')))],
 ['24 mixed',()=>actors(mixed)]
]){
 const {scene,draw}=make()
 draw()
 const active=scene.children.filter(m=>m.visible&&m.count)
 const geometries=[...new Set(active.map(m=>m.geometry))]
 const library=new Scene(),mat=new MeshStandardMaterial({vertexColors:true})
 for(const [i,src] of geometries.entries()){
  const mesh=new Mesh(src,mat)
  // Export packed shader attributes as valid float NORMAL and TEXCOORD_0.
  for(const name of ['normal','uv']){
   const attr=src.attributes[name]
   if(!attr||attr.array instanceof Float32Array)continue
   if(mesh.geometry===src)mesh.geometry=src.clone()
   const out=new Float32BufferAttribute(attr.count*attr.itemSize,attr.itemSize)
   for(let j=0;j<attr.count;j++)for(let c=0;c<attr.itemSize;c++)out.setComponent(j,c,attr.getComponent(j,c))
   mesh.geometry.setAttribute(name,out)
  }
  mesh.name='part_'+i
  library.add(mesh)
 }
 const data=await new GLTFExporter().parseAsync(library,{binary:true})
 const loader=new GLTFLoader(),parse=()=>loader.parseAsync(data,'')
 const decoded=(await parse()).scene
 let native=0,loaded=0,instances=0
 for(const mesh of active){
  const g=decoded.getObjectByName('part_'+geometries.indexOf(mesh.geometry)).geometry
  assert.equal(triangles(g),triangles(mesh.geometry))
  assert.deepEqual(g.attributes.position.array,mesh.geometry.attributes.position.array)
  native+=triangles(mesh.geometry)*mesh.count
  loaded+=triangles(g)*mesh.count
  instances+=mesh.count
 }
 const init=[],load=[]
 for(let i=0;i<11;i++){
  const fresh=make()
  const t=performance.now()
  fresh.draw();init.push(performance.now()-t)
  const start=performance.now()
  await parse();load.push(performance.now()-start)
 }
 results.push({label,instances,batches:active.length,native,loaded,
  geometryBytes:geometries.reduce((n,g)=>n+bytes(g),0),glbBytes:data.byteLength,
  buildMs:median(init),parseMs:median(load)})
}
console.table(results)
