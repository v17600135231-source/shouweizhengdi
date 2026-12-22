import {PlaneGeometry,BufferAttribute} from 'three'
import {bend,region,shore} from './region.js'
import {mid} from './map.js'

// Flat construction plateau, graded approaches and a low-poly perimeter.
const span=6144,step=128,n=span/step,half=span/2
export {scenes} from './region.js'
export function landscape(zone){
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
 const geometry=new PlaneGeometry(span+4*step,span+4*step,n+4,n+4)
 const {position,uv}=geometry.attributes
 const stride=n+5
 for(let j=0;j<stride;j++)for(let i=0;i<stride;i++){
  const k=i+j*stride,x=(i-2)*step-half,z=(j-2)*step-half
  const d=Math.hypot(x,z)
  const amp=Math.min(1,Math.max(0,(d-1500)/820))
  const hill=.52+.29*Math.sin(x/396+seed)*Math.cos(z/337)+.19*Math.sin((x+z)/233-seed)
  const lane=distance[(i-2)+(j-2)*(n+1)]??65535
  const valley=.12+.88*Math.min(1,Math.max(0,(lane-180)/280))
  const h=style===3&&x>shore(z)-160?0:[490,310,690,380,160,540][style]*hill*amp*valley
  const edge=i<2||i>n+2||j<2||j>n+2
  position.setXYZ(k,i===0?-12288:i===stride-1?12288:x,j===0?12288:j===stride-1?-12288:-z,edge?0:h)
  uv.setXY(k,.5+Math.max(-half,Math.min(half,x))/span,.5-Math.max(-half,Math.min(half,z))/span)
 }
 geometry.computeVertexNormals()
 // Collapse the flat inner plateau without changing the boundary vertices.
 // All samples and their one-ring neighbours here have zero elevation.
 const center=(stride-1)/2,lo=center-7,hi=center+7
 const indices=geometry.index.array
 let cursor=0
 for(let row=0;row<stride-1;row++)for(let col=0;col<stride-1;col++){
  if(row>=lo&&row<hi&&col>=lo&&col<hi)continue
  const src=(row*(stride-1)+col)*6
  for(let j=0;j<6;j++)indices[cursor++]=indices[src+j]
 }
 const pivot=center*(stride+1)
 for(const [start,delta] of [[lo*stride+lo,stride],[hi*stride+lo,1],[hi*stride+hi,-stride],[lo*stride+hi,-1]]){
  for(let i=0;i<hi-lo;i++){
   indices[cursor++]=pivot
   indices[cursor++]=start+i*delta
   indices[cursor++]=start+(i+1)*delta
  }
 }
 geometry.setIndex(new BufferAttribute(indices.subarray(0,cursor),1))
 // Same diagonal as PlaneGeometry. Trees, rocks and units use the exact mesh.
 function height(x,z){
  const a=(x-mid+half)/step,b=(z+half)/step
  if(a<0||b<0||a>=n||b>=n)return 0
  const i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j,k=i+2+(j+2)*stride
  const l=position.getZ(k+stride),r=position.getZ(k+1)
  return u+v<=1?position.getZ(k)*(1-u-v)+l*v+r*u:position.getZ(k+stride+1)*(u+v-1)+l*(1-u)+r*(1-v)
 }
 return {geometry,height,onRoad,roads,style}
}

// Bake all road paint into the terrain texture on zone entry. No road meshes
// or fragment shader branches, even at junctions or when looking down a hill.
export function paintSurface(canvas,source,{roads,style}){
 const size=canvas.width,c=canvas.getContext('2d')
 c.save()
 c.drawImage(source,0,size/4,size,size/2)
 for(const y of [size/2,size*1.5]){
  c.save();c.translate(0,y);c.scale(1,-1);c.drawImage(source,0,size/4,size,size/2);c.restore()
 }
 const tint=['#8c9c56','#c27039','#e5f3ff','#648f79','#7f8175','#567845'][style]
 c.globalAlpha=[.16,.37,.78,.35,.48,.43][style];c.fillStyle=tint;c.fillRect(0,0,size,size);c.globalAlpha=1
 c.translate(size/2,size/2);c.scale(size/span,size/span)
 function line(points,w,color,dash=[],off=0){
  c.strokeStyle=color;c.lineWidth=w;c.lineJoin='round';c.setLineDash?.(dash)
  c.beginPath()
  for(let i=0;i<points.length;i++){
   const p=points[i],q=points[Math.max(i-1,0)],r=points[Math.min(i+1,points.length-1)]
   const dx=r[0]-q[0],dz=r[1]-q[1],f=off/Math.hypot(dx,dz)
   const x=p[0]-dz*f,z=p[1]+dx*f
   if(i)c.lineTo(x,z);else c.moveTo(x,z)
  }
  c.stroke()
 }
 if(style===3){
  const coast=[]
  for(let z=-1200;z<=1200;z+=12)coast.push([shore(z),z])
  c.fillStyle='#21667e';c.beginPath()
  for(const [x,z] of coast)c.lineTo(x,z)
  c.closePath();c.fill()
  line(coast,152,'#b9ab79')
  line(coast,100,'#d4cba1')
  line(coast,83,'#439f9e',[],-45)
  line(coast,10,'#d6f2dd',[],-9)
  for(let i=0;i<300;i++){
   const z=925*Math.sin(i*4.2),x=shore(z)+110+(i*437%1700)
   if(x>3030)continue
   c.fillStyle=i%3?'#a1e1e538':'#144c6242';c.fillRect(x,z,20+i%63,3+i%4)
  }
 }
 const dust=style===1||style===5
 for(const [w,color] of [[228,'#563d2223'],[210,'#634e3644'],[186,'#baa583a0'],[170,'#3b3634c9'],[160,dust?'#ad8055de':'#535659ed']]){
  for(const {points} of roads)line(points,w,color)
 }
 for(const {points} of roads){
  for(const s of [-1,1]){
   line(points,19,'#151b211b',[],s*42)
   line(points,5,dust?'#efce8e88':'#e9e2c3ca',[],s*69)
   line(points,7,'#28231e2f',[],s*89)
  }
  if(style===4){
   for(const side of [-1,1])line(points,3,'#ffc952ed',[],side*5)
  }else line(points,6,dust?'#76543966':'#ffce68ee',[39,35])
 }
 if(style===3){
  for(const s of [-1,1])line([[1390,87*s],[3150,87*s]],8,'#f6de86',[28,25])
 }
 // Clear crossing stripes at road junctions. The asphalt stays textured.
 for(const {points,loop} of roads){
  if(loop)continue
  const [x,z]=points[0]
  if(Math.hypot(x,z)>1600)continue
  c.fillStyle=dust?'#aa8055':'#595b5b'
  c.beginPath();c.arc(x,z,74,0,Math.PI*2);c.fill()
 }
 c.restore()
}
