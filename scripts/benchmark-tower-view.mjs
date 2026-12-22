import {Scene,Vector3} from 'three'
import {outpost} from '../battle/defense.js'
import {map,mid} from '../battle/map.js'
import {structures} from '../battle/structures.js'
import {defenses,restPitch} from '../mini/defenses/catalog.js'

// Same models, transforms and batch ownership for the control and measured runs.
// Force both detail levels independently to isolate the direction filter.
const scene=new Scene(),draw=structures(scene),fort=outpost(map)
fort.core.hp=0
const eye=new Vector3(),sun=new Vector3(900-mid,2200,1340).normalize()
const view=new Float32Array(16)
view[14]=-3950
for(const [i,defense] of defenses.entries()){
 const site=fort.sites[i]
 site.owned=true
 const b=fort.place(5,site,Infinity)
 Object.assign(b,{defense,level:5,pitch:restPitch(defense),yaw:Math.atan2(site.y,site.x-mid)})
}
for(const far of [false,true]){
 let min=Infinity,max=0,sum=0,bytes=0,old=0,shadow=0,depth=0,groups=0
 const frames=72
 for(let i=0;i<frames;i++){
  const a=2*Math.PI*i/frames,d=far?7800:3950
  eye.set(mid+d*Math.sin(a)*Math.cos(.68),d*Math.sin(.68),d*Math.cos(a)*Math.cos(.68))
  draw(fort,null,view,far?500:2000,eye,sun)
  let triangles=0
  for(const m of scene.children){
   const g=m.geometry,t=g.userData.ranges
   if(!t||!m.visible)continue
   if(!i){
    old+=m.count*(far?t.far:t.full)/3
    shadow+=m.count*t.shadow/3
    groups++
   }else if(m.userData.version!==g.index.version)bytes+=t.range.count*g.index.array.BYTES_PER_ELEMENT
   g.index.clearUpdateRanges()
   m.userData.version=g.index.version
   triangles+=m.count*g.drawRange.count/3
   depth+=m.count*t.shadowCount/3
  }
  min=Math.min(min,triangles);max=Math.max(max,triangles);sum+=triangles
 }
 console.log({far,groups,old,min,max,mean:Math.round(sum/frames),shadow,depth:Math.round(depth/frames),indexBytesPerStep:Math.round(bytes/(frames-1))})
}
