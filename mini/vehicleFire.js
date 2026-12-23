import {nearby} from './chainTargets.js'
import {air} from '../battle/catalog.js'
import {targetHeight} from './mount.js'
import {weaponMode} from './attackVisuals.js'
import {canAttack} from './command.js'

const aspect=17/15
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const traverse={long:2.2,cannon:2.85,howitzer:1.85,mortar:2.35,salvo:2.15,rail:2.1,missile:3.4}
const speed={long:780,cannon:590,howitzer:350,mortar:310,salvo:435,missile:500,drone:375,bomb:370}
const spread=[-1,.48,1,-.32]

// A forward strafe or bomb run needs room to complete its pass. Guided
// interceptors have a wider launch cone. Swarms and rotating mounts are free.
export function inSector(u,e){
 const role=u.item.role
 const run=role==='carpet'||role==='strafe'
 const cone=run?.94:role==='stealth'?.84:role==='fighter'?.66:
  role==='intercept'?-.32:role==='tilt'||role==='hover'?.05:null
 if(cone==null)return true
 const dx=e.x-u.x,dz=(e.y-u.y)*aspect
 const f=u.flight
 if(f.sectorYaw!==f.yaw){
  f.sectorYaw=f.yaw;f.sectorX=Math.cos(f.yaw);f.sectorZ=Math.sin(f.yaw)
 }
 const forward=dx*f.sectorX+dz*f.sectorZ
 if(run&&forward<(role==='carpet'?70:42))return false
 return forward>=cone*Math.hypot(dx,dz)
}

export function traverseGun(u,e,dt){
 const mode=u.weaponMode??=weaponMode(u)
 const dx=e.x-u.x,dz=(e.y-u.y)*aspect,d=Math.hypot(dx,dz)
 const desired=Math.atan2(dz,dx)
 const angle=u.aim??u.yaw??Math.atan2(u.y*aspect,u.x)
 const delta=Math.atan2(Math.sin(desired-angle),Math.cos(desired-angle))
 const step=(traverse[mode]??5.4)*dt
 u.aim=angle+clamp(delta,-step,step)
 const arc=mode==='howitzer'?65+d*.62:mode==='mortar'?108+d*.74:mode==='salvo'?48+d*.32:mode==='missile'?55:0
 u.arc=arc
 const pitch=clamp(Math.atan2(targetHeight(e.k,e.bossScale)-38+4*arc,Math.max(40,d/.17-36)),-.15,1.22)
 const rise=pitch-(u.pitch??0)
 u.pitch=(u.pitch??0)+clamp(rise,-dt*3,dt*3)
 return Math.abs(delta)<=step+.055&&Math.abs(rise)<=dt*3+.055
}

// Attach the payload to the existing pooled visual shot. No timers or
// secondary projectile list. Guided shots keep the last live destination.
export function armRound(s,u,e,damage){
 const mode=s.mode,velocity=speed[mode]
 if(!velocity)return false
 const dx=e.x-u.x,dz=(e.y-u.y)*aspect,d=Math.hypot(dx,dz)
 s.damage=damage;s.victim=e;s.guided=mode==='missile'||mode==='drone'
 s.duration=clamp(d/velocity,.12,.72)
 if(!u.flight)s.arc=u.arc??s.arc
 if(mode==='bomb'){s.arc=0;s.duration=.32}
 if(mode==='salvo'){
  const offset=spread[(u.salvoIndex??0)%4]*Math.min(10,d*.09)
  u.salvoIndex=((u.salvoIndex??0)+1)%4
  s.u-=offset*dz/(d||1);s.v+=offset*dx/(d||1)/aspect
 }
 return true
}
export function splash(b,w,primary,x,y,damage){
 const r=w.splash?w.splash*.17:35
 for(const e of nearby(b,x,y,r)){
  if(e===primary||e.hp<=0||!canAttack(w,e))continue
  if((e.x-x)**2+((e.y-y)*aspect)**2<r*r)b.ops.hit(e,damage*.6,0,x,y)
 }
}
export function landRound(b,s){
 if(s.runRadius){
  for(const e of nearby(b,s.u,s.v,s.runRadius))if(e.hp>0&&!air(e.k)&&(e.x-s.u)**2+((e.y-s.v)*aspect)**2<=s.runRadius**2)b.ops.hit(e,s.damage,0,s.u,s.v)
  return
 }
 const e=s.victim,w=s.gun.item
 const radius=e.boss?32:18
 const direct=e.hp>0&&(e.x-s.u)**2+((e.y-s.v)*aspect)**2<=radius*radius
 if(direct)b.ops.attack(s.gun,e,s.damage,s)
 if(w.blast)splash(b,w,direct?e:null,s.u,s.v,s.damage)
}
