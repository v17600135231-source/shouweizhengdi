import {qualityController} from '../battle/performance.js'
import {replan,perimeter,gateOpening,departures,travel} from './egress.js'
import coreConfig from './buildings/core/core.json' with {type:'json'}
import {renderQueues} from './nodePool.js'
import {patrol} from './patrol.js'
import {buildDuration,moveDuration,ease,sinkDepth} from './transitions.js'
import {recoil,targetHeight,enemyAltitude as altitude} from './mount.js'
import {balance,post,tiles} from './campaign.js'
import {WebGLRenderer} from 'three'
import {battlefield} from '../battle/world.js'
import {outpost} from '../battle/defense.js'
import {map,mid} from '../battle/map.js'
import {gun} from '../battle/towers.js'
import {air,vehicle} from '../battle/catalog.js'
import {byName} from './library.js'

// Share the same scene graph and camera across platforms. Only the platform HUD is composited in 2D.
export function scene(api,book=byName){
 const createCanvas=()=>api.createLayer?.()||api.createCanvas()
 const canvas=createCanvas()
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:true})
 if(!gl?.createVertexArray)throw Error('当前设备未提供 WebGL 2')
 if(!canvas.addEventListener)canvas.addEventListener=canvas.removeEventListener=()=>{}
 const renderer=new WebGLRenderer({canvas,context:gl,antialias:true})
 renderer.localClippingEnabled=true
 const field={}
 const performanceLevel=qualityController()
 const options={renderer,createCanvas,mobile:true,enemyDetail:true,detail:1}
 const world=battlefield(field,options)
 const queue=renderQueues()
 const {units,combat,fallen}=queue
 const empty=[],edit={cash:0,plot:null,shadowTime:0,moving:false}
 let lastFrame=0,previewTime=0
 // The offscreen GL canvas preserves its color buffer. When the camera and
 // formation are at rest, drawer animations only need the 2D composite.
 let resting=null,shownCount=0
 function invalidate(){resting=null}
 canvas.addEventListener('webglcontextrestored',invalidate)
 let currentRun,previousTier,upgradeStart,upgradeFrom
 const motion=[],builds=new Map(),upgrades=new Map(),lifts=[]
 let fort,angle=0,distance=3950,goal=0,range=3950
 function sync(r,now){
  if(currentRun!==r){
   currentRun=r
   previousTier=r.tier??0
   upgradeFrom=null
   motion.length=0
   builds.clear();upgrades.clear()
   fort=null
  }
  if(fort?.zone===r.zone&&r.land.every((tile,i)=>{
   const site=fort.sites[i]
   return site.owned===!!tile&&site.name===tile?.name&&site.level===tile?.level
  }))return
  const previous=fort
  fort=outpost(map);fort.zone=r.zone
  lifts.length=0
  if(previous)fort.core.deck=previous.core.deck
  r.land.forEach((tile,i)=>{
   if(!tile)return
   const s=fort.sites[i];s.owned=true;s.name=tile.name;s.level=tile.level
   if(!tile.name)return
   const item=book[tile.name]
   const model=item.facility?.model
   const baseKind=['','mine','barracks','factory','airport'].indexOf(model)
   const kind=baseKind>0?baseKind:item.group===1?(item.target==='空中'?6:5):2
   const building=fort.place(kind,s,Infinity)
   if(model&&baseKind<0)building.model=model
   if(item.facility)building.hp=building.max=item.facility.upgradeHp?.[tile.level-2]??item.facility.hp
   building.level=tile.level
   building.assemblyKey=tile
   const old=previous?.sites[i]
   if(item.facility&&old?.name===tile.name&&old.level+1===tile.level&&!r.inBattle){
    upgrades.set(i,{tile,start:now})
    builds.delete(i)
   }
   if(previous&&!r.inBattle&&previous.sites[i].name!==tile.name)builds.set(i,now)
   else building.deck=previous?.sites[i].unit?.deck
  })
  replan(r)
  fort.facades=perimeter(r)
  for(const face of fort.facades){
   const unit=face.index<0?fort.core:fort.sites[face.index].unit
   unit.exposed=face.exposed;unit.gate=face.gate
  }
  if(previous&&!r.inBattle){
   for(const b of [fort.core,...fort.buildings]){
    if(b.deck!=null&&b.deck!==b.lift)lifts.push({b,from:b.deck,start:now})
   }
  }
 }
 function pick(x,y){
  const hit=world.plotHit(x,y)
  if(hit===false)return -2
  if(hit!==undefined)return fort.sites.indexOf(hit)
  const [u,v]=world.ground(x,y)
  if(Math.hypot(u-mid,v)<fort.radius*.9)return -2
  return fort.sites.findIndex(s=>{
   const dx=Math.abs(u-s.x),dy=Math.abs(v-s.y)
   return dx<=fort.radius*.866&&dy+dx/Math.sqrt(3)<=fort.radius
  })
 }
 const X=x=>mid+x/.17,Z=y=>y/.15
 function draw(c,width,height,r,fight,select,density){
  const now=Date.now()
  const elapsed=now-lastFrame
  const dt=Math.min(.12,Math.max(0,elapsed/1000))
  // Sample continuous animation only. A long pause in the menu is not GPU load.
  if(resting||elapsed>250||currentRun!==r)performanceLevel.reset()
  else if(performanceLevel.sample(elapsed))options.detail=performanceLevel.scale
  lastFrame=now
  if(!fight&&r.flights)previewTime+=dt
  sync(r,now)
  const resized=field.clientWidth!==width||field.clientHeight!==height||options.bufferScale!==density
  const tier=r.tier??0,cash=balance(r),plot=fort.sites[select]
  if(!fight&&resting===fort&&!resized&&angle===goal&&range===distance&&
    tier===previousTier&&edit.cash===cash&&edit.plot===plot&&shownCount===r.army.length&&
    !departures(r)&&!gl.isContextLost?.()){
   c.drawImage(canvas,0,0,width,height)
   return false
  }
  resting=null
  let transitioning=!fight&&travel(r,dt)
  for(const face of fort.facades){
   const unit=face.index<0?fort.core:fort.sites[face.index].unit
   unit.door=gateOpening(r,face.index)
  }
  for(let i=lifts.length-1;i>=0;i--){
   const {b,from,start}=lifts[i]
   const t=ease((now-start)/buildDuration)
   if(t===1){
    b.deck=b.lift
    delete b.animatedHeight
    lifts.splice(i,1)
   }else{
    b.animatedHeight=from+(b.lift-from)*t
    transitioning=true
   }
  }
  for(const [i,{tile,start}] of upgrades){
   const unit=fort.sites[i].unit,t=(now-start)/coreConfig.transitionMs
   if(t>=1||fight||r.land[i]!==tile||!unit){
    if(unit)delete unit.assembly
    upgrades.delete(i)
   }else{
    unit.assembly=Math.max(0,t)
    transitioning=true
   }
  }
  for(const [i,start] of builds){
   const building=fort.sites[i].unit
   const progress=ease((now-start)/buildDuration)
   if(building)building.construction=progress
   if(!building||progress===1)builds.delete(i)
   else transitioning=true
  }
  if(resized){
   options.bufferScale=density
   field.clientWidth=width;field.clientHeight=height;world.resize(width,height)
  }
  if(resized||angle!==goal||range!==distance){
   angle+=(goal-angle)*.22;distance+=(range-distance)*.22
   if(Math.abs(goal-angle)<=.002)angle=goal
   if(Math.abs(range-distance)<=1)distance=range
   world.view(angle,.68,distance)
  }
  queue.begin()
  const time=fight?.visualTime??fight?.time??previewTime
  const core=fight?.guns[0]
  if(previousTier!==tier){
   upgradeFrom=tier>previousTier?previousTier:null
   upgradeStart=now
   previousTier=tier
  }
  if(fight||now-upgradeStart>=coreConfig.transitionMs)upgradeFrom=null
  fort.core.tier=tier
  fort.core.upgradeFrom=upgradeFrom
  if(upgradeFrom!=null){
   fort.core.upgradeProgress=(now-upgradeStart)/coreConfig.transitionMs
   transitioning=true
  }
  fort.core.pitch=core?.pitch||0
  fort.core.recoil=recoil(time-(core?.fired??-10))
  for(const g of fight?.targets||empty){
   const b=g.site==null?fort.core:fort.sites[g.site].unit
   if(!b||!gun(b))continue
   b.yaw=g.yaw??0
   b.cd=Math.max(0,gun(b).period-(time-(g.fired??-10)))
  }
  r.army.forEach((name,i)=>{
   const g=fight?.units[i]
   const k=byName[name].icon-5
   if(air(k)){
    const f=g?.flight??patrol(post(r,i),k,dt)
    if(!fight)transitioning=true
    const plane=queue.actor(k,X(f.x),Z(f.y),0,f.yaw,i+time*9,f.alt)
    plane.pitch=f.pitch;plane.bank=f.bank
    plane.queued=f.age<0
    plane.flightKey=f
    plane.flash=Math.max(0,.13-time+(g?.fired??-10))
    return
   }
   const exit=departures(r)?.get(i)
   if(exit){
    const actor=queue.actor(k,X(exit.x),Z(exit.y),0,exit.yaw,i+time*12,0)
    actor.queued=exit.age<0
    actor.gait=1
    actor.phase=i+exit.age*13
    return
   }
   const {x,y}=g??post(r,i)
   if(g){
    const model=queue.actor(k,X(x),Z(y),0,g.yaw??Math.atan2(y/.15,x/.17),i+time*9,0)
    model.gait=g.moving?1:0
    model.flash=Math.max(0,.13-time+(g.fired??-10))
    if(model.flash&&g.aim!=null)model.direction=g.aim
    return
   }
   let m=motion[i]
   if(!m)m=motion[i]={x,y,tx:x,ty:y}
   if(m.tx!==x||m.ty!==y){
    m=motion[i]={x:m.x,y:m.y,fromX:m.x,fromY:m.y,tx:x,ty:y,start:now}
   }
   let yaw=Math.atan2(y/.15,x/.17)
   if(m.start!=null){
    const t=ease((now-m.start)/moveDuration)
    m.x=m.fromX+(x-m.fromX)*t
    m.y=m.fromY+(y-m.fromY)*t
    if(t===1)m.start=null
    else{
     transitioning=true
     yaw=Math.atan2((y-m.fromY)/.15,(x-m.fromX)/.17)
    }
   }
   queue.actor(k,X(m.x),Z(m.y),0,yaw,i+time*9,0)
   if(m.start!=null){
    units[i].gait=1
    units[i].phase=i+(now-m.start)*.018
   }
   units[i].flash=Math.max(0,.13-time+(g?.fired??-10))
  })
  for(const e of fight?.enemies||empty){
   e.renderIndex=units.length
   const model=queue.actor(e.k,X(e.x),Z(e.y),1,e.yaw??e.a+Math.PI,e.phase,altitude(e.k))
   model.flightKey=e
   model.gait=e.moving?1:0
   model.flash=Math.max(0,.13-time+(e.fired??-10))
   model.stance=e.moving?0:.42
  }
  for(const ruin of fight?.ruins||empty){
   if(time-ruin.at<1.3)queue.event(X(ruin.x),Z(ruin.y),time-ruin.at,225)
  }
  for(const e of fight?.fallen||empty){
   const yaw=e.yaw??e.a+Math.PI
   const x=X(e.x),y=Z(e.y)
   if(vehicle(e.k)){
    queue.event(x,y,e.age,135,altitude(e.k)*.48)
    if(!air(e.k))queue.event(x,y,e.age,0,0,true)
   }
   if(!vehicle(e.k)||air(e.k)){
    const body=queue.body()
    if(body.k!==e.k)body.small=body.distant=undefined
    body.k=e.k;body.x=x;body.y=y;body.t=1;body.facing=1
    body.yaw=body.direction=yaw;body.age=e.age;body.sink=sinkDepth(e.age)
    body.phase=e.phase;body.fall=air(e.k)?.9:.32
    body.alt=altitude(e.k);body.crashed=air(e.k)?false:undefined
   }
  }
  for(const s of fight?.shots||empty){
   const x=X(s.x),z=Z(s.y),age=.14-s.life,g=s.gun
   if(s.enemy){
    const source=s.enemy.hp>0?units[s.enemy.renderIndex]:null
    const tower=s.building.site==null?fort.core:fort.sites[s.building.site].unit
    const end=((tower?.lift||0)+73)*.48/.85
    queue.shot(source,x,altitude(s.enemy.k)*.85+65,z,X(s.u),Z(s.v),end,s.blast,age)
    queue.event(X(s.u),Z(s.v),age,s.blast?96:33,end)
    continue
   }
   const source=units[g.army],end=targetHeight(s.k)*.48/.85
   const height=source?s.alt!=null?s.alt*.85:source.alt*.85+48:fort.groundHeight(x,z)+(g.site==null?170:98)
   queue.shot(source,x,height,z,X(s.u),Z(s.v),end,s.blast,age,s.origin)
   if(s.blast)queue.event(X(s.u),Z(s.v),age,65,end)
  }
  fort.core.hp=r.hp
  edit.cash=cash;edit.plot=plot
  const moving=transitioning||Math.abs(goal-angle)>.002||Math.abs(range-distance)>1
  if(!fight){
   // The simulation clock can be stopped throughout construction.
   if(moving)edit.shadowTime+=dt
   if(edit.moving&&!moving)fort.shadowAt=null
   edit.moving=moving
  }
  world.render(units,fallen,time,combat,fort,fight?null:edit)
  c.drawImage(canvas,0,0,width,height)
  if(fight){
   for(const e of fight.enemies){
    const [x,y]=world.project(X(e.x),Z(e.y),altitude(e.k)*.85+(air(e.k)?93:133))
    c.fillStyle='#5c1816'
    c.fillRect(x-10,y-1,20,4)
    c.fillStyle='#ff6350'
    c.fillRect(x-9,y,18*e.hp/e.max,2)
   }
   for(const t of fight.targets){
    if(!t.hp||t.hp===t.max||t.site==null)continue
    const [x,y]=world.project(X(t.x),Z(t.y),(fort.sites[t.site].unit?.lift||0)+166)
    c.fillStyle='#182229';c.fillRect(x-21,y,42,5)
    c.fillStyle=t.hp<t.max*.35?'#ff7250':'#67ebce';c.fillRect(x-20,y+1,40*t.hp/t.max,3)
   }
  }
  if(!fight&&!moving){
   resting=fort
   shownCount=r.army.length
  }
  return moving
 }
 function anchor(i){
  if(i===-2)return world.project(mid,0,fort.core.lift+120)
  const site=fort.sites[i]
  return world.project(site.x,site.y,site.unit?.lift||5)
 }
 function screen(u){
  const alt=u.flight?.alt??(u.k!=null?altitude(u.k):0)
  return world.project(X(u.x),Z(u.y),alt*.85+(alt||u.item==null&&u.k==null?0:32))
 }
 function destination(x,y){
  const [u,v]=world.ground(x,y)
  return {x:(u-mid)*.17,y:v*.15}
 }
 function coverage(c,i,radius,tint){
  const t=tiles[i]
  c.beginPath()
  for(let j=0;j<64;j++){
   const a=j*Math.PI/32
   const [x,y]=world.project(X(t.x+radius*Math.cos(a)),Z(t.y+radius*Math.sin(a)),3)
   if(j)c.lineTo(x,y)
   else c.moveTo(x,y)
  }
  c.closePath()
  c.fillStyle=tint+'10';c.fill()
  c.strokeStyle=tint;c.lineWidth=1.5;c.stroke()
 }
 return {draw,invalidate,pick,anchor,screen,coverage,destination,reset(){goal=0;range=3950},rotate:d=>goal+=d,zoom:d=>range=Math.min(7800,Math.max(1500,range+d))}
}
