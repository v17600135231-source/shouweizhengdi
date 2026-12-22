import {Scene,Matrix4} from 'three'
import {workshop} from '../battle/models.js'
import {fleet} from '../mini/fleet.js'
import {air} from '../battle/catalog.js'
import {pathToFileURL} from 'node:url'

export function bench(multi,types){
 const scene=new Scene(),models=workshop(scene,true,multi),root=new Matrix4()
 const units=types.map((spec,i)=>({spec,k:spec.icon-5,world:true,phase:i,yaw:i*.3,direction:i*.5,gait:.8,alt:470}))
 function draw(distant,time){
  models.begin()
  for(let i=0;i<units.length;i++){
   units[i].distant=distant
   models.model(units[i],time,root.makeTranslation(i*120,0,0))
  }
  models.finish()
 }
 function measure(distant,iterations=0){
  draw(distant,0)
  const times=[]
  for(let i=0;i<iterations;i++){
   const start=performance.now()
   draw(distant,i/60)
   if(i>=50)times.push(performance.now()-start)
  }
  let batches=0,instances=0,triangles=0
  for(const mesh of scene.children){
   if(!mesh.visible)continue
   batches++
   if(mesh.isBatchedMesh){
    for(let i=0;i<mesh.instanceCount;i++)if(mesh.getVisibleAt(i)){
     instances++
     triangles+=mesh.getGeometryRangeAt(mesh.getGeometryIdAt(i),{}).indexCount/3
    }
   }else{
    instances+=mesh.count
    triangles+=mesh.count*mesh.geometry.index.count/3
   }
  }
  return {batches,instances,triangles,allocated:scene.children.length,medianMs:times.sort((a,b)=>a-b)[times.length>>1]?.toFixed(3)}
 }
 return {measure,units}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const mixed=[false,true].flatMap(f=>fleet.filter(t=>air(t.icon-5)===f).slice(0,12))
 const results=[]
 for(const multi of [false,true])for(const name of ['截击机','火箭炮车','混编']){
  const {measure}=bench(multi,name==='混编'?mixed:Array(24).fill(fleet.find(t=>t.name===name)))
  for(const far of [false,true])results.push({name,multi,far,...measure(far,250)})
 }
 console.table(results)
}
