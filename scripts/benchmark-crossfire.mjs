// Renderer submission counts only, independent of GPU and wall-clock timing.
import {Frustum,Matrix4,Scene} from 'three'
import {effects} from '../battle/effects.js'
import {energyBatch} from '../battle/energy.js'
import {renderQueues} from '../mini/nodePool.js'
const scene=new Scene(),queue=renderQueues(),draw=effects(scene),energy=energyBatch(scene)
const bounds=new Frustum().setFromProjectionMatrix(new Matrix4().makeOrthographic(-850,850,500,-500,1,4000))
for(const separated of [false,true]){
 queue.begin()
 for(let i=0;i<96;i++){
  const x=separated&&i%2?2700:i*13-620
  const s=queue.shot(null,x,160,-400,x+160,-980,40,false,.05)
  s.mode='laser';s.effect=2
  if(i<64)queue.event(x,-980,.12,95,0,false,true,'laser')
 }
 energy(queue.combat,900,1,[],bounds)
 draw(queue.combat,[],bounds)
 let triangles=0,glows=0,sprites=0,calls=0
 for(const m of scene.children)if(m.visible){
  const g=m.geometry,n=g.instanceCount??m.count
  const indices=Math.min(g.index.count,g.drawRange.count)
  if(g.attributes.burst)sprites+=indices*n/6
  if(g.attributes.huePower)glows=n
  triangles+=indices*n/3;calls++
 }
 console.log({separated,sprites,glows,triangles,calls})
}
