import {bend,region} from './region.js'
import {mid} from './map.js'
// Flat construction plateau, graded approaches and a low-poly perimeter.
const span=6144,step=128,n=span/step,half=span/2
export {span,step,n,half}
export function roadPlan(zone){
 const {style,screens}=region(zone)
 const seed=zone*1.73,roads=[]
 const angle=zone<6?0:Math.floor(zone/6)*.61
 const cos=Math.cos(angle),sin=Math.sin(angle)
 function route(count,fn,loop=false){
  const points=[]
  for(let i=0;i<=count;i++){
   const [x,z]=fn(i/count)
   points.push([cos*x-sin*z,sin*x+cos*z])
  }
  roads.push({points,loop})
 }
 function spoke(a,r,bend){
  route(48,t=>{
   const x=r+t*(3150-r),z=bend*Math.sin(t*t*5)
   return [x*Math.cos(a)-z*Math.sin(a),x*Math.sin(a)+z*Math.cos(a)]
  })
 }
 if(screens>1||style===3){
  // Join all ingress roads to the inner belt, leaving the buildable hexes free.
  const ring=a=>style===4?1130/(Math.cos(a)**6+Math.sin(a)**6)**(1/6):
   1160+Math.sin(a*(style===2?3:2)+seed)*(style===0?0:66)
  route(144,t=>{
   const a=t*2*Math.PI
   return [ring(a)*Math.cos(a),ring(a)*Math.sin(a)]
  },true)
  for(let axis=0;axis<8;axis++){
   const a=axis*Math.PI/4-angle,start=Math.min(201/.17,ring(a))
   route(56,t=>{
    const r=start+(3300-start)*t,q=a+bend(zone,axis,r*.17)
    return [r*Math.cos(q),r*Math.sin(q)]
   })
  }
  if(screens===4&&style!==3)route(176,t=>{
   const a=t*2*Math.PI,r=style===4?2120:2150+120*Math.sin(a*4+seed)
   return [r*Math.cos(a),r*Math.sin(a)]
  },true)
 }else if(style===0||style===2||style===4){
  const r=style===2?1220:1130
  route(160,t=>{
   const a=t*Math.PI*2,x=Math.cos(a),z=Math.sin(a)
   const d=style===4?r/(x**6+z**6)**(1/6):style===2?r+125*Math.sin(3*a):r
   return [d*x,d*z]
  },true)
  for(let i=0;i<4;i++){
   const a=i*Math.PI/2+(style===2?.35:0)
   spoke(a,style===2?r+125*Math.sin(3*a):r,style===4?0:320*Math.sin(i*2+1))
  }
 }else if(style===1){
  route(150,t=>{const x=t*6400-3200;return [x,540*Math.sin(x/655)+340]})
  route(100,t=>{const z=t*3750-2900;return [1030+290*Math.sin(z/564),z]})
 }else{
  for(const sign of [-1,1])route(128,t=>{
   const x=6400*t-3200
   return [x,sign*(550+460*Math.cos(x/590))+x*.12]
  })
 }
 const distance=new Uint16Array((n+1)*(n+1)).fill(65535)
 // Bucket sampled road centres once for fast vegetation rejection.
 const cells=Array.from({length:n*n},()=>[])
 for(const {points} of roads)for(const p of points){
  const ix=Math.floor((p[0]+half)/step),iz=Math.floor((p[1]+half)/step)
  for(let i=Math.max(0,ix-2);i<=Math.min(n,ix+2);i++)
   for(let j=Math.max(0,iz-2);j<=Math.min(n,iz+2);j++){
    const k=i+(n+1)*j
    if(i<n&&j<n)cells[i+n*j].push(p)
    distance[k]=Math.min(distance[k],Math.hypot(i*step-half-p[0],j*step-half-p[1]))
   }
 }
 function onRoad(x,z,r=105){
  const i=Math.floor((x-mid+half)/step),j=Math.floor((z+half)/step)
  if(i<0||i>=n||j<0||j>=n)return false
  for(const p of cells[i+j*n])if((x-mid-p[0])**2+(z-p[1])**2<r*r)return true
  return false
 }
 return {roads,onRoad,style,seed,distance}
}
