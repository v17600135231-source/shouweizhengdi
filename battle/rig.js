// Local coordinates are shared by the renderer and projectile launch points.
export function rig(u,icon=false){
 const k=u.k
 const g=u.gait||0,p=u.phase||0,pose=u.stance||0,prone=k===7?pose:u.prone||0
 const hip=33-g*1.85-g*2.45*Math.cos(2*p-.35)-pose*11-prone*14
 const h=icon?65:(u.alt??114)
 const length=[40,56,46,42,28,52,80,38,49,47,86][k-6]
 return {hip,prone,h,length}
}
