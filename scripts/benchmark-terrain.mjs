// Run with node scripts/benchmark-terrain.mjs. Counts submitted geometry and
// requested attribute transfers, not actual driver timings or phone FPS.
import {Scene,Vector3,Frustum,Matrix4} from 'three'
import {terrain} from '../battle/terrain.js'
import {ellipseShadows} from '../battle/ellipseShadows.js'
import {tacticalCamera} from '../battle/world.js'
import {elevation} from '../mini/fieldCamera.js'
import {mid} from '../battle/map.js'
const scene=new Scene(),cam=tacticalCamera(),matrix=new Matrix4(),bounds=new Frustum()
const shadows=ellipseShadows(scene,new Vector3(-1500,2200,1340),(x,z)=>draw.height(x,z))
const draw=terrain(scene,{mobile:true,groundImage:{},ellipses:shadows.terrain})
cam.resize(844,390)
const rows=[]
for(const range of [1550,3950,7450]){
 let triangles=0,vertices=0,instances=0,bytes=0,calls=0,frames=0
 for(let zone=0;zone<6;zone++){
  for(let i=0;i<=90;i++){
   const a=i*.018
   cam.view(a,elevation(range),range,mid+Math.sin(a)*800,Math.sin(2*a)*430)
   matrix.multiplyMatrices(cam.base.projectionMatrix,cam.base.matrixWorldInverse)
   draw(zone,bounds.setFromProjectionMatrix(matrix),matrix)
   if(i)frames++
   scene.traverseVisible(m=>{
    if(!m.isMesh)return
    const g=m.geometry,n=m.isInstancedMesh?m.count:g.instanceCount??1
    if(i){
     triangles+=n*(g.index?.count??g.attributes.position.count)/3
     vertices+=n*g.attributes.position.count;instances+=n;calls++
    }
    for(const attr of [m.instanceMatrix,m.instanceColor,g.attributes.center,g.attributes.shape])if(attr){
     if(i)for(const r of attr.updateRanges)bytes+=r.count*attr.array.BYTES_PER_ELEMENT
     attr.clearUpdateRanges()
    }
   })
  }
 }
 const avg=x=>Math.round(x/frames)
 rows.push({range,triangles:avg(triangles),vertices:avg(vertices),instances:avg(instances),calls:avg(calls),bytes:avg(bytes)})
}
console.table(rows)
