// Deterministic gallery. The same all-visible formations are used by the
// WebGL capture and this geometry-only check; neither measures phone FPS.
import {Scene,Matrix4,Vector3} from 'three'
import {workshop} from '../battle/models.js'
import {structures} from '../battle/structures.js'
import {models} from '../mini/facilities/catalog.js'
import {items} from '../mini/library.js'

const army=items.filter(x=>x.group>=2)
const root=new Matrix4(),scale=new Vector3()
const eye=new Vector3(0,2400,1800),sun=new Vector3(1,2,1)
const fort={sites:[],buildings:[],core:{kind:0,x:-600,y:-600,hp:1,lift:8,tier:4},radius:112}
for(let i=0;i<models.length;i++){
 fort.buildings.push({kind:i<4?i+1:2,model:i<4?undefined:models[i],
  x:(i%6-2.5)*250,y:(Math.floor(i/6)-2.5)*255,hp:1,lift:8,level:5})
}
const scene=new Scene(),draw=structures(scene)
draw(fort,null,null,null,eye,sun)
let total=0,shadow=0,batches=0
for(const m of scene.children)if(m.visible){
 const g=m.geometry
 total+=m.count*Math.min(g.index.count,g.drawRange.count)/3
 if(m.castShadow)shadow+=m.count*(g.userData.ranges?.shadowCount??g.index.count)/3
 batches++
}
console.log('Buildings including core and deck walls, no facade panels',{total,shadow,batches})
for(const multi of [false,true])for(const far of [false,true]){
 const scene=new Scene(),units=workshop(scene,true,multi)
 let total=0,batches=0
 for(let first=0;first<army.length;first+=30){
  units.begin()
  army.slice(first,first+30).forEach((spec,i)=>{
   const k=spec.icon-5
   root.makeTranslation((i%6-2.5)*250,0,(Math.floor(i/6)-2)*290)
   root.scale(scale.setScalar(k<11||k===15?2:1))
   units.model({spec,k,world:true,distant:far,small:far,gait:1,phase:i*.43,yaw:.55,
    direction:.45,alt:40,stance:0,t:i%2},.1,root)
  })
  units.finish()
  for(const m of scene.children)if(m.visible){
   batches++
   if(m.isBatchedMesh){
    for(let i=0;i<m.instanceCount;i++)if(m.getVisibleAt(i)){
     total+=m.getGeometryRangeAt(m.getGeometryIdAt(i),{}).indexCount/3
    }
   }else total+=m.count*m.geometry.index.count/3
  }
 }
 console.log('Army across gallery pages',{units:army.length,multi,far,total,batches})
}
