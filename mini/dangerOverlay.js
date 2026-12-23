import {mid} from '../battle/map.js'
import {shockRadius,sweepAngle} from './boss.js'

const tau=2*Math.PI
const dash=[6,5]
function stroke(c,color,width,alpha){
 c.strokeStyle=color;c.lineWidth=width;c.globalAlpha=alpha;c.stroke()
}

// Keep the outer perimeter fixed at the damage boundary. The smaller wave
// conveys time remaining, even if the camera rotates during a windup.
export function dangerOverlay(world){
 const point=[0,0],rim=new Float32Array(194)
 let cx,cz,steps,fan
 function project(i,scale){
  const x=cx+rim[2*i]*scale,z=cz+rim[2*i+1]*scale
  world.project(x,z,6,point)
 }
 function arc(c,scale,sector){
  c.beginPath()
  if(sector&&fan){
   world.project(cx,cz,6,point)
   c.moveTo(point[0],point[1])
  }
  for(let i=0;i<=steps;i++){
   project(i,scale)
   if(i||sector&&fan)c.lineTo(point[0],point[1])
   else c.moveTo(point[0],point[1])
  }
  if(sector)c.closePath()
 }
 return function draw(c,e){
  const t=e.target,p=Math.min(1,e.charge)
  const dx=t.x-e.x,dz=(t.y-e.y)*17/15
  fan=e.k===62
  const origin=fan?e:t
  cx=mid+origin.x/.17;cz=origin.y/.15
  const radius=(shockRadius+(fan?Math.hypot(dx,dz):0))/.17
  const start=fan?Math.atan2(dz,dx)-sweepAngle:-Math.PI/2
  steps=fan?48:96
  const delta=(fan?2*sweepAngle:tau)/steps
  const co=Math.cos(delta),si=Math.sin(delta)
  let x=Math.cos(start)*radius,z=Math.sin(start)*radius
  for(let i=0;i<=steps;i++){
   rim[2*i]=x;rim[2*i+1]=z
   const next=x*co-z*si
   z=x*si+z*co;x=next
  }
  const emp=e.k===61
  const edge=emp?'#ca55ff':'#ff4726',light=emp?'#ffe1ff':'#fff1bd'
  const pulse=.5-.5*Math.cos(tau*p*(1+p))
  c.save()
  c.lineJoin='round'
  arc(c,1,true)
  c.fillStyle=edge;c.globalAlpha=.065+.065*p+.035*pulse;c.fill()
  stroke(c,edge,7,.10+.09*p)
  stroke(c,edge,3,.48+.32*p)
  stroke(c,light,1,.8+.2*p)
  // A graduated inner scale stays inside the actual impact area.
  c.beginPath()
  for(let i=0;i<=steps;i+=fan?3:2){
   project(i,.967);c.moveTo(point[0],point[1])
   project(i,fan?(i%12===0?.922:.947):(i%12===0?.875:.933));c.lineTo(point[0],point[1])
  }
  stroke(c,light,1.15,.53+.36*p)
  arc(c,.1+.9*p,false)
  stroke(c,edge,5,.18+.24*p)
  stroke(c,light,1.35,.35+.6*p)
  c.restore()
 }
}

export function chargeLine(c,x,y,point,e){
 const p=Math.min(1,e.charge),color=e.k===20?'#62efff':'#ff7540'
 c.save()
 c.beginPath();c.moveTo(x,y);c.lineTo(point[0],point[1])
 stroke(c,color,e.k===54?7:4,.12+.24*p)
 stroke(c,color,1.5,.42+.44*p)
 c.setLineDash?.(dash);c.lineDashOffset=-p*66
 stroke(c,'#fff7d7',1,.4+.6*p)
 c.restore()
}
