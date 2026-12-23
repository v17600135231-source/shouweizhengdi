// Capture only the impact bearing. A pooled body must not retain the attacker.
export function impactBearing(victim,x,y){
 if(x==null||y==null)return
 const dx=victim.x-x,dz=(victim.y-y)*17/15
 if(dx*dx+dz*dz>.01)return Math.atan2(dz,dx)
}

export function prepareFall(body,unit,bearing,time){
 const yaw=body.yaw??0
 const seed=(unit.army??unit.phase??0)*2.39996+body.k*.71+time*4.13+body.x*.17+body.y*.13
 const twist=Math.sin(seed),weight=Math.cos(seed*1.79)
 const momentum=unit.moving ? .36 : 0
 // Unsupported deaths (fire, attrition) follow the stride or buckle sideways.
 const a=bearing??(yaw+(unit.moving ? .45 : 1.86)*twist)
 const dx=Math.cos(a)+momentum*Math.cos(yaw)
 const dz=Math.sin(a)+momentum*Math.sin(yaw)
 const direction=Math.atan2(dz,dx)+twist*.74
 body.fallX=Math.cos(direction);body.fallZ=Math.sin(direction)
 body.fallTime=.33+.045*weight
 body.buckle=.53+.31*twist
}

// Rotate about a horizontal axis perpendicular to the impact, keeping the
// original facing. The first contact is followed by one small settling motion.
export function groundFall(frame,axis,u,f,scale){
 const drop=Math.min(1,f/.82),settle=Math.max(0,(f-.82)/.18)
 const bend=drop*drop*(2-drop),bounce=Math.sin(settle*Math.PI)
 const x=u.fallX??1,z=u.fallZ??0
 const tilt=1.54*bend-.075*bounce
 const slip=(8+u.buckle*8)*bend
 u.kneel=u.buckle*Math.min(1,f*3.6)*(1-.55*bend)
 u.gait=.46*u.buckle*(1-bend)
 u.ready=1-Math.min(1,f*3)
 axis.set(z,0,-x)
 frame.makeRotationAxis(axis,tilt).setPosition(u.x+x*slip*scale,(12*bend+2*bounce)*scale,u.y+z*slip*scale)
}
