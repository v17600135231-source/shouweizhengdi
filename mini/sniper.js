import {air} from '../battle/catalog.js'
import {water} from '../battle/region.js'
import {padRadius} from './board.js'

const aspect=17/15
// Stagger scans and reserve endpoints via the ordinary route list. A short,
// clear escape segment avoids a map-wide flood fill for each marksman.
function firingPosition(b,u,threat){
 const x=u.x,z=u.y*aspect,away=Math.atan2(z-threat.y*aspect,x-threat.x)
 let best=0,bx,bz
 for(let i=0;i<24;i++){
  const angle=away+(i%12)*Math.PI/6,d=i<12?76:46
  const dx=d*Math.cos(angle),dz=d*Math.sin(angle),a=x+dx,c=z+dz
  if(a*a+c*c>(b.area.spawn-5)**2||b.terrain.crosses(x,z,a,c,9))continue
  if(b.area.style===3&&(water(a/.17,c/.17)||water((x+a)/.34,(z+c)/.34)))continue
  let safe=true
  for(const t of b.targets){
   if(t.hp<=0)continue
   const rx=t.x-x,rz=t.y*aspect-z,k=Math.max(0,Math.min(1,(rx*dx+rz*dz)/(d*d)))
   if((rx-k*dx)**2+(rz-k*dz)**2<(padRadius+8)**2){safe=false;break}
  }
  if(!safe)continue
  for(const v of b.units){
   if(u===v||v.flight||v.hp<=0)continue
   const dest=v.route?.[0]??v,r=(v.size||8)+13
   if((v.x-a)**2+(v.y*aspect-c)**2<r*r||(dest.x-a)**2+(dest.y*aspect-c)**2<r*r){safe=false;break}
  }
  if(!safe)continue
  let nearest=120**2
  for(const e of b.enemies){
   if(e.hp<=0||air(e.k))continue
   const rx=e.x-x,rz=e.y*aspect-z,k=Math.max(0,Math.min(1,(rx*dx+rz*dz)/(d*d)))
   if(k>0&&(rx-k*dx)**2+(rz-k*dz)**2<18**2){safe=false;break}
   nearest=Math.min(nearest,(rx-dx)**2+(rz-dz)**2)
  }
  if(!safe||nearest<56**2)continue
  const score=nearest-.035*(a*a+c*c)
  if(score>best){best=score;bx=a;bz=c}
 }
 if(!best)return
 u.route=[{x:bx,y:bz/aspect,size:8}]
 u.fallback=true;u.focus=u.lock=u.walk=null;u.braced=0
}
export function checkSniper(b,u,dt){
 if(u.route?.length){
  u.braced=0
  return
 }
 u.fallback=false
 if(b.time>=(u.scanAt??0)){
  u.scanAt=b.time+.22+(u.army%5)*.027
  let nearest=54**2,threat
  for(const e of b.enemies){
   if(e.hp<=0||air(e.k))continue
   const d=(e.x-u.x)**2+((e.y-u.y)*aspect)**2
   if(d<nearest){nearest=d;threat=e}
  }
  if(threat)firingPosition(b,u,threat)
 }
 if(u.route?.length||!(u.lock?.hp>0||u.fired>b.visualTime-.9))u.braced=0
 else u.braced=Math.min(1,(u.braced||0)+dt*5)
}
