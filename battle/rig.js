// Local coordinates are shared by the renderer and projectile launch points.
// Store transition weight on the moving unit, never on the shared draw slot.
// Reach exactly 0/1 so fully moving squads still use the baked stride atlas.
export function footBlend(unit,dt){
 const g=unit.strideWeight??0
 return unit.strideWeight=unit.moving?Math.min(1,g+dt*8):Math.max(0,g-dt*10)
}
const lengths=[40,56,46,42,28,52,80,38,49,47,86]
export function rig(u,icon=false,out){
 const k=u.k
 const g=u.gait||0,p=u.phase||0,pose=u.stance||0,prone=k===7?pose:u.prone||0
 const brace=(u.ready||0)*(1-g)*(1-pose)
 const crouch=k===7?4.4:k===8?3.4:k===10?3:2
 const hip=33-(u.kneel||0)*10-brace*crouch-g*1.85-g*2.45*Math.cos(2*p-.35)-pose*11-prone*14
 const h=icon?65:(u.alt??114)
 const length=lengths[k-6]
 if(out){out.hip=hip;out.prone=prone;out.h=h;out.length=length;out.brace=brace;return out}
 return {hip,prone,h,length,brace}
}
