import {clearSpawn} from './terrainRoute.js'
import {air} from '../battle/catalog.js'
// Mobile wave skills. Spawned escorts never grant cash, intel or more escorts.
export function escort(b,e,k,count=1){
 const radius=Math.max(201,e.d||201)
 for(let i=0;i<count&&b.enemies.length<32;i++){
  const a=e.a+((i+(e.waves||0))%2?-.34:.34)
  const hp=e.max/(e.boss?.hp||e.max)*(k===40?95:78)
  b.enemies.push({k,summoned:true,hp,max:hp,a,phase:e.phase+i,d:radius,x:radius*Math.cos(a),y:radius*Math.sin(a)*15/17})
  clearSpawn(b,b.enemies.at(-1))
 }
}
export function supportEnemy(b,e){
 if(b.time<(e.nextSupport||0))return
 e.nextSupport=b.time+.75
 for(const q of b.enemies){
  if(e===q||q.hp<=0||q.boss||(e.x-q.x)**2+(e.y-q.y)**2>62**2)continue
  if(e.k===36)q.coverUntil=b.time+1
  if((e.k===30||e.k===39)&&q.k!==30&&q.k!==39&&!air(q.k)&&
    (q.x-e.x)**2+(q.y-e.y)**2<38**2&&e.d<q.d)q.coverUntil=b.time+.8
  if(e.k===46)q.hp=Math.min(q.max,q.hp+12)
  if(e.k===49)q.barrier=Math.max(q.barrier||0,20)
  if(e.k===51&&q.k!==51){q.guardian=e;q.guardedUntil=b.time+1}
 }
}
export function enemyTick(b,e){
 switch(e.k){
  case 35:
   if(!e.unloaded&&b.enemies.length<32&&(e.d<157||e.target&&!e.moving)){e.unloaded=true;escort(b,e,34)}
   break
  case 30:case 39:case 36:case 46:case 49:case 51:supportEnemy(b,e);break
  case 34:e.marchRate=e.d<135?1.55:1;break
  case 42:e.marchRate=(b.time+e.phase*.01)%2<.6?2:1;break
  case 50:e.marchRate=e.d<165&&e.d>115?3.2:1;break
  case 59:e.marchRate=(e.finalBoss?.46:.69)*(e.stage?1.65:1);break
  case 55:case 58:
   if(e.waves<3&&b.time>=e.dropAt&&b.enemies.length+(e.k===55?1:2)<=32){
    escort(b,e,e.k===55?34:40,e.k===55?1:2)
    e.waves++;e.dropAt=b.time+(e.hp<=e.max*.5?3.4:5)
    b.play?.('deploy')
   }
 }
}
export function armorHit(b,e,damage){
 if(e.k===43&&!e.cracked){e.cracked=true;return 0}
 if(e.coverUntil>b.time)damage*=.75
 if(e.guardedUntil>b.time&&e.guardian?.hp>0){
  const shared=Math.min(e.guardian.hp,damage*.35)
  e.guardian.hp-=shared;damage-=shared
 }
 switch(e.k){
  case 30:if(!e.shielded){e.shielded=true;e.barrier=80}break
  case 56:if(!e.charge)damage*=.65;break
  case 60:if(e.moving)damage*=.65;break
  case 63:if(e.charge)damage*=1.65;break
 }
 return damage
}
