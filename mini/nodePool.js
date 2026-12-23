// Retain capacity across frames, expose only active entries. Order is not stable on release.
export class NodePool{
 constructor(){
  this.nodes=[]
  this.active=[]
 }
 begin(){
  this.active.length=0
 }
 take(){
  const i=this.active.length
  const node=this.nodes[i]??={}
  this.active.push(node)
  return node
 }
 release(i){
  const last=this.active.length-1
  const old=this.active[i]
  this.active[i]=this.nodes[i]=this.nodes[last]
  this.nodes[last]=old
  this.active.pop()
 }
}

export function renderQueues(){
 const actors=new NodePool(),bodies=new NodePool(),shots=new NodePool(),events=new NodePool()
 const combat={shots:shots.active,events:events.active}
 function begin(){
  actors.begin();bodies.begin();shots.begin();events.begin()
 }
 function actor(k,x,y,t,yaw,phase,alt){
  const u=actors.take()
  if(u.k!==k||u.t!==t)u.small=u.medium=u.distant=undefined
  u.bossScale=undefined;u.burning=u.smoking=false;u.charge=0;u.rage=false
  u.hit=false;u.mini=false;u.cloaked=false;u.tilt=false
  u.spec=null;u.k=k;u.x=x;u.y=y;u.t=t;u.phase=phase;u.yaw=u.direction=yaw
  u.alt=alt;u.facing=Math.cos(yaw)>0?1:-1
  u.gait=t;u.stance=u.breath=u.flash=u.elevation=u.kneel=0;u.ready=1
  u.bankBody=u.pitchBody=0;u.bank=u.pitch=undefined;u.queued=false;u.tip=null;u.flightKey=null
  return u
 }
 function event(x,y,age,radius,alt=0,wreck=false,impact=false,mode=null){
  const e=events.take()
  e.x=x;e.y=y;e.age=age;e.radius=radius;e.alt=alt;e.wreck=wreck;e.impact=impact;e.mode=mode
 }
 function shot(source,x,y,z,tx,tz,end,heavy,age,origin){
  const s=shots.take()
  s.u=source;s.launched=!source;s.muzzle=!!origin
  const start=s.start??=[0,0,0]
  start[0]=x;start[1]=y;start[2]=z
  s.origin=origin||start
  s.x=tx;s.y=tz;s.end=end;s.heavy=heavy;s.age=age;s.duration=.14;s.arc=0;s.effect=0;s.mode=null;s.mount=null;s.owner=null;s.hostile=false
  return s
 }
 return {begin,actor,body:()=>bodies.take(),event,shot,combat,units:actors.active,fallen:bodies.active}
}
