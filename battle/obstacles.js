import {mid} from './map.js'
import {region,water,bend} from './region.js'
import {roadPlan} from './roads.js'

// Circular footprints in movement space (z = campaign y * 17/15).
// Cache only the active zone. Simulation can run without loading Three.js.
let cached
export function obstacles(zone=0,onRoad){
 if(cached?.zone===zone)return cached
 onRoad??=roadPlan(zone).onRoad
 const {style,spawn}=region(zone),list=[],cells=new Map()
 let seed=13621+zone*107
 // Sample once per map. Account for the inside of a bend, not just the
 // bearing at the centre of a rock. Include both outer formation files.
 const lanes=[]
 if(spawn>201)for(let lane=0;lane<8;lane++){
  for(let r=spawn;r>=200;r-=3){
   const a=lane*Math.PI/4+bend(zone,lane,r)
   lanes.push(r*Math.cos(a),r*Math.sin(a),30+r*.016)
  }
 }
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function place(angle,distance,size,city=false){
  const x=Math.cos(angle)*distance,z=Math.sin(angle)*distance
  if(onRoad(mid+x,z,city?218:245)||style===3&&water(x,z))return
  const radius=(city?110:size*.61)*.17,d=distance*.17
  // Leave the building plateau and the eight approach roads open.
  if(d-radius<232)return
  // Keep a continuous gap through the outer belt for the largest hulls.
  const opening=bend(zone,0,spawn)
  if(Math.abs(Math.sin(angle-opening))*d<radius+36)return
  if(d-radius<spawn+40)for(let i=0;i<lanes.length;i+=3){
   const dx=lanes[i]-x*.17,dz=lanes[i+1]-z*.17
   if(dx*dx+dz*dz<(radius+lanes[i+2])**2)return
  }
  const item={x:x*.17,z:z*.17,radius,worldX:mid+x,worldZ:z,size,angle,city}
  list.push(item)
  const pad=radius+28
  for(let i=Math.floor((item.x-pad)/64);i<=Math.floor((item.x+pad)/64);i++)
   for(let j=Math.floor((item.z-pad)/64);j<=Math.floor((item.z+pad)/64);j++){
    const key=i*128+j
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(item)
   }
 }
 if(style===4)for(let i=0;i<64;i++)place(i*2.4%(Math.PI*2),1640+rand()*1320,85+rand()*155,true)
 for(let i=0;i<138;i++)place(rand()*Math.PI*2,1410+rand()*1320,80+rand()*215)
 function blocked(x,z,pad){
  if(x*x+z*z<196*196)return false
  const group=cells.get(Math.floor(x/64)*128+Math.floor(z/64))
  if(group)for(const p of group)if((x-p.x)**2+(z-p.z)**2<(pad+p.radius)**2)return true
  return false
 }
 function crosses(x,z,u,v,pad){
  const dx=u-x,dz=v-z,l=dx*dx+dz*dz||1
  if(Math.max(x*x+z*z,u*u+v*v)<196*196)return false
  for(const p of list){
   const a=p.x-x,b=p.z-z,r=pad+p.radius
   if(Math.abs(a)>Math.abs(dx)+r||Math.abs(b)>Math.abs(dz)+r)continue
   const t=Math.max(0,Math.min(1,(a*dx+b*dz)/l))
   if((a-t*dx)**2+(b-t*dz)**2<r*r)return true
  }
  return false
 }
 return cached={zone,list,blocked,crosses}
}
