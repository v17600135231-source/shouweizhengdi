import {PlaneGeometry,BufferAttribute} from 'three'
import {shore} from './region.js'
import {mid} from './map.js'

import {roadPlan,span,step,n,half} from './roads.js'
export {scenes} from './region.js'
export function landscape(zone){
 const {roads,onRoad,style,seed,distance}=roadPlan(zone)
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

// Bake all terrain gradients and sleek Taur armored causeways into the ground texture on zone entry.
// No road meshes or fragment shader branches, even at junctions or when looking down a hill.
export function paintSurface(canvas,source,{roads,style}){
 const size=canvas.width,c=canvas.getContext('2d')
 c.save()
 // Clean, low-noise Taur alien steppe ground per biome (replaces muddy dirt noise).
 const biomePalettes=[
  ['#cfc8b8','#c2bda9','#9ea89e'], // 0: Sunlit sandstone-sage plateau (flagship Taur biome)
  ['#d4bea8','#c3a286','#9c7d68'], // 1: Arid sandstone-ochre mesa
  ['#dbe4ec','#c8d6e2','#9eb1c2'], // 2: Arctic frost-slate steppe
  ['#c5d0c8','#b2c2ba','#8aa29c'], // 3: Coastal mist-stone cliff
  ['#b8bec4','#a4acb4','#838c96'], // 4: Brutalist monolith sector
  ['#c0c6b6','#acb6a2','#869684']  // 5: Highland mossy-slate plateau
 ]
 const [inner,midTone,outer]=biomePalettes[style]??biomePalettes[0]
 const bgGrad=c.createRadialGradient(size/2,size/2,size*.06,size/2,size/2,size*.66)
 bgGrad.addColorStop(0,inner)
 bgGrad.addColorStop(.46,midTone)
 bgGrad.addColorStop(1,outer)
 c.fillStyle=bgGrad
 c.fillRect(0,0,size,size)
 // Subtle low-noise geometric micro-grain so the plateau feels crisp and tactile without visual clutter.
 let seed=4219+style*97
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<5000;i++){
  c.fillStyle=i%2?'rgba(84,96,108,0.042)':'rgba(255,250,238,0.05)'
  c.fillRect(rand()*size,rand()*size,(4+rand()*14)*size/2048,(2+rand()*6)*size/2048)
 }
 c.translate(size/2,size/2);c.scale(size/span,size/span)
 function line(points,w,color,dash=[],off=0){
  c.strokeStyle=color;c.lineWidth=w;c.lineJoin='round';c.setLineDash?.(dash)
  c.beginPath()
  for(let i=0;i<points.length;i++){
   const p=points[i],q=points[Math.max(i-1,0)],r=points[Math.min(i+1,points.length-1)]
   const dx=r[0]-q[0],dz=r[1]-q[1],f=off/(Math.hypot(dx,dz)||1)
   const x=p[0]-dz*f,z=p[1]+dx*f
   if(i)c.lineTo(x,z);else c.moveTo(x,z)
  }
  c.stroke()
 }
 if(style===3){
  const coast=[]
  for(let z=-1200;z<=1200;z+=12)coast.push([shore(z),z])
  c.fillStyle='#2a6274';c.beginPath()
  for(const [x,z] of coast)c.lineTo(x,z)
  c.closePath();c.fill()
  line(coast,152,'#b8b49d')
  line(coast,100,'#cfd0c2')
  line(coast,83,'#4d8e94',[],-45)
  line(coast,10,'#d4eae8',[],-9)
  for(let i=0;i<300;i++){
   const z=925*Math.sin(i*4.2),x=shore(z)+110+(i*437%1700)
   if(x>3030)continue
   c.fillStyle=i%3?'#b4e0e638':'#19485a38';c.fillRect(x,z,20+i%63,3+i%4)
  }
 }
 // Subtle recessed tactical perimeter ring framing the central citadel plateau.
 c.strokeStyle='rgba(84,96,108,0.20)'
 c.lineWidth=18
 c.beginPath();c.arc(0,0,1020,0,Math.PI*2);c.stroke()
 // Sleek Taur matte-slate armored approach causeways (zero city yellow street paint).
 const arid=style===1
 const shoulder=arid?'#b8aa98':'#9aa3ac'
 const deckOuter=arid?'#6d6a67':'#56606b'
 const deckInner=arid?'#7c7874':'#626d78'
 for(const [w,color] of [[216,'rgba(62,72,82,0.12)'],[188,shoulder],[164,deckOuter],[132,deckInner]]){
  for(const {points} of roads)line(points,w,color)
 }
 for(const {points} of roads){
  for(const s of [-1,1]){
   line(points,4,'rgba(218,226,234,0.70)',[],s*68)
   line(points,6,'rgba(40,48,56,0.22)',[],s*84)
  }
  line(points,4,'rgba(210,222,232,0.56)',[44,48])
 }
 if(style===3){
  for(const s of [-1,1])line([[1390,87*s],[3150,87*s]],7,'#dce6ee',[28,25])
 }
 // Clean armored junctions.
 for(const {points,loop} of roads){
  if(loop)continue
  const [x,z]=points[0]
  if(Math.hypot(x,z)>1600)continue
  c.fillStyle=deckInner
  c.beginPath();c.arc(x,z,74,0,Math.PI*2);c.fill()
 }
 c.restore()
}
