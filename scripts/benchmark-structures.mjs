import {perimeter} from '../mini/egress.js'
import {Scene,Vector3} from 'three'
import {structures} from '../battle/structures.js'
import {models} from '../mini/facilities/catalog.js'
import {map} from '../battle/map.js'
import {outpost} from '../battle/defense.js'

const base=outpost(map),scene=new Scene(),draw=structures(scene)
base.core.tier=4
base.sites.forEach((site,i)=>{
 site.owned=true
 const b=base.place(i<4?i+1:2,site,Infinity)
 b.level=5
 if(i>=4)b.model=models[4+(i-4)%(models.length-4)]
})
for(const {index,exposed} of perimeter({land:base.sites.map(()=>({name:'occupied'}))})){
 const unit=index<0?base.core:base.sites[index].unit
 Object.assign(unit,{exposed})
}
const median=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)]
function run(label,frame){
 const samples=[]
 for(let pass=0;pass<11;pass++){
  const time=performance.now()
  for(let j=0;j<1000;j++)frame(j)
  samples.push(performance.now()-time)
 }
 const bytes=scene.children.reduce((n,m)=>n+m.instanceMatrix.array.byteLength,0)
 console.log(label,median(samples).toFixed(2),'us/frame,',bytes,'instance bytes')
}
run('Static',()=>draw(base))
run('Tracking',i=>{base.core.yaw=i*.01;draw(base)})
const frustum={intersectsBox:box=>box.max.x>base.core.x}
run('Alternating views',i=>draw(base,i%2?frustum:null))

function report(label){
 const visible=scene.children.filter(m=>m.visible&&m.count)
 const triangles=m=>m.count*Math.min(m.geometry.drawRange.count,m.geometry.index.count)/3
 console.log(label,{
  draws:visible.reduce((n,m)=>n+(Array.isArray(m.material)?m.geometry.groups.length:1),0),
  triangles:visible.reduce((n,m)=>n+triangles(m),0),
  shadowTriangles:visible.reduce((n,m)=>n+(m.castShadow?m.count*(m.geometry.userData.ranges?.shadowCount??m.geometry.index.count)/3:0),0)
 })
}
draw(base)
report('37 buildings, full view')
const eye=new Vector3(base.core.x,2480,3070),sun=new Vector3(900-base.core.x,2200,1340).normalize()
draw(base,null,null,null,eye,sun)
report('37 buildings, direction filtering')
