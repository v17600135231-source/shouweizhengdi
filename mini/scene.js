import {footBlend} from '../battle/rig.js'
import {region} from '../battle/region.js'
import {beginPreview,wander,patrolGrid} from './groundPatrol.js'
import {dangerOverlay,chargeLine} from './dangerOverlay.js'
import {hasShock} from './boss.js'
import {inspection} from './intel/preview.js'
import {fieldCamera} from './fieldCamera.js'
import {fieldDensity,qualityController} from '../battle/performance.js'
import {isDesktop} from './desktop.js'
import {replan,perimeter,departures,travel} from './egress.js'
import coreConfig from './buildings/core/core.json' with {type:'json'}
import {layout} from './facilities/grid.js'
import {renderQueues} from './nodePool.js'
import {patrol} from './patrol.js'
import {buildDuration,moveDuration,ease,sinkDepth} from './transitions.js'
import {missileLife} from './attackVisuals.js'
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
export function scene(api,book=byName,groundImage=null,antialias=true,font){
 const createCanvas=()=>api.createLayer?.()||api.createCanvas()
 const canvas=createCanvas()
 // Keep hardware MSAA for crisp 3D hard-surface silhouettes.
 // Native mini-games composite the offscreen WebGL canvas via 2D drawImage(),
 // which requires exact {alpha:false, antialias, preserveDrawingBuffer:true}.
 const params=api.mountField?{alpha:false,antialias,preserveDrawingBuffer:false,powerPreference:'high-performance'}:{alpha:false,antialias,preserveDrawingBuffer:true}
 const gl=canvas.getContext('webgl2',params)||(antialias&&canvas.getContext('webgl2',{...params,antialias:false}))
 if(!gl?.createVertexArray)throw Error('当前设备未提供 WebGL 2')
 if(!canvas.addEventListener)canvas.addEventListener=canvas.removeEventListener=()=>{}
 const renderer=new WebGLRenderer({canvas,context:gl,antialias})
 renderer.localClippingEnabled=true
 const field={}
 const battleLevel=qualityController(),homeLevel=qualityController()
 let lastLens
 const desktop=isDesktop(api)
 const options={renderer,createCanvas,font,groundImage,sharpTerrain:(desktop||!api.mountField)&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096,mobile:true,enemyDetail:true,detail:1}
 const world=battlefield(field,options)
 api.mountField?.(canvas)
 const queue=renderQueues()
 const {units,combat,fallen}=queue
 const radar={units,ground:world.ground,revision:0}
 const empty=[],edit={cash:0,plot:null}
 let lastFrame=0,previewTime=0,lastLights=0
 // The offscreen GL canvas preserves its color buffer on native mini-games.
 // When the camera and formation are at rest, drawer animations only need the 2D composite.
 let resting=null,shownCount=0
 function invalidate(){resting=null;lastFrame=0;battleLevel.reset();homeLevel.reset();lastLens=null}
 canvas.addEventListener('webglcontextrestored',()=>{inspect=null;invalidate()})
 let cameraOverride=false,currentRun,previousTier,upgradeStart,upgradeFrom
 let motion
 const builds=new Map(),upgrades=new Map(),lifts=[]
 let fort,lastStats
 const camera=fieldCamera(world)
 function sync(r,now,stats){
  if(currentRun===r&&fort&&stats&&stats===lastStats)return
  lastStats=stats
  const switched=currentRun!==r
  if(switched){
   const wasShowcase=!!currentRun?.showcase
   const sameZone=fort?.zone===r.zone&&!wasShowcase
   if(wasShowcase)camera.reset(true)
   else if(currentRun&&currentRun.zone!==r.zone)camera.reset()
   const area=region(r.zone)
   camera.bounds(area.limit);radar.extent=area.extent
   currentRun=r
   previousTier=r.tier??0
   upgradeFrom=null
   motion=beginPreview(r)
   builds.clear();upgrades.clear()
   if(!sameZone)fort=null
  }
  if(fort?.zone===r.zone&&r.land.every((tile,i)=>{
   const site=fort.sites[i]
   return site.owned===!!tile&&site.name===tile?.name&&site.level===tile?.level
  }))return
  if(fort&&r.land.some((tile,i)=>tile&&!fort.sites[i].owned)){
   for(const u of motion)if(u?.walk){u.walk=null;u.tx=null}
  }
  const previous=switched?null:fort
  fort=outpost(map);fort.demo=r.demo;fort.zone=r.zone;fort.lighting=r.mission?.lighting
  lifts.length=0
  if(previous)fort.core.deck=previous.core.deck
  let offline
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
   if(item.defense){
    building.defense=item.defense
    offline??=layout(r).offline
    building.sleeping=offline.has(i)
    building.hp=building.max=item.defense.upgradeHp[tile.level-2]??item.defense.hp
    building.yaw=Math.atan2(s.y,s.x-mid)
   }
   building.level=tile.level
   building.assemblyKey=tile
   const old=previous?.sites[i]
   if((item.facility||item.defense)&&old?.name===tile.name&&old.level+1===tile.level&&!r.inBattle){
    upgrades.set(i,{tile,start:now})
    builds.delete(i)
   }
   if(previous&&!r.inBattle&&previous.sites[i].name!==tile.name)builds.set(i,now)
   else if(!r.inBattle)building.deck=previous?.sites[i].unit?.deck
  })
  replan(r)
  for(const face of perimeter(r)){
   const unit=face.index<0?fort.core:fort.sites[face.index].unit
   unit.exposed=face.exposed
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
 const hudPoint=[0,0],hudPoint2=[0,0]
 const unitBars=[],enemyBars=[],targetBars=[]
 const danger=dangerOverlay(world)
 const X=x=>mid+x/.17,Z=y=>y/.15
 // Shot heights are expressed in effect-space units. Air altitude is absolute.
 function raised(x,y,h){
  return h>=300?h:h+world.height(X(x),Z(y))
 }
 function composite(c,width,height){
  if(api.mountField){c.clearRect(0,0,width,height);return}
  c.drawImage(canvas,0,0,width,height)
 }
 function draw(c,width,height,r,fight,select,density,frameMs,lanes=0,reinforcing=false,cinema=null,stats=null){
  const home=cinema?.base===r
  const showcase=home&&cinema.progress==null
  const performanceLevel=showcase?homeLevel:battleLevel
  const now=Date.now()
  const elapsed=lastFrame&&currentRun===r?(frameMs??(now-lastFrame)):0
  const dt=Math.min(.12,Math.max(0,elapsed/1000))
  // Sample continuous animation only. A long pause in the menu is not GPU load.
  if(!lastFrame||resting||elapsed>1000||currentRun!==r)performanceLevel.reset()
  else if(!cinema||showcase)performanceLevel.sample(elapsed)
  options.detail=api.mountField?performanceLevel.scale:Math.sqrt(performanceLevel.scale)
  lastFrame=now
  if(!fight)previewTime+=dt
  sync(r,now,stats)
  // Defer the expensive close-up buffer upgrade until the pinch ends.
  if(showcase){
   options.close=density<1.5||cinema.distance<(options.close?2650:2450)
  }else if(cinema)options.close=cinema.distance<2500||home&&density<1.5
  else if(!camera.touching||camera.range>2600)options.close=camera.range<=(options.close?2600:2500)
  const normalScale=fieldDensity(width,height,density,performanceLevel.scale,options.close,!api.mountField,desktop)
  const bufferScale=performanceLevel.limited?Math.min(normalScale,options.close?1.55:1.2):normalScale
  const resized=field.clientWidth!==width||field.clientHeight!==height||options.bufferScale!==bufferScale
  const tier=r.tier??0,cash=balance(r),plot=fort.sites[select]
  if(!cinema&&!fight&&edit.reinforcing===reinforcing&&resting===fort&&!resized&&!camera.moving&&lanes===combat.lanes&&(!lanes||now-lastLights<40)&&
    tier===previousTier&&edit.cash===cash&&edit.plot===plot&&shownCount===r.army.length&&
    !departures(r)&&!gl.isContextLost?.()){
   // Advance patrol timers on the cached frame without submitting another 3D pass.
   let wake=false
   for(const m of motion)if(m?.walk&&(m.walk.wait-=dt)<=0)wake=true
   if(wake)resting=null
   composite(c,width,height)
   return !!lanes||motion.length>0
  }
  resting=null
  let transitioning=!fight&&travel(r,dt)
  const exits=departures(r)
  combat.portals=exits?.portals
  for(let i=lifts.length-1;i>=0;i--){
   const {b,from,start}=lifts[i]
   const t=ease((now-start)/750)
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
   const progress=fight?1:Math.min(1,(now-start)/buildDuration)
   if(building)building.construction=progress
   if(!building||progress===1)builds.delete(i)
   else transitioning=true
  }
  if(resized){
   options.bufferScale=bufferScale
   options.displayHeight=height*density
   field.clientWidth=width;field.clientHeight=height;world.resize(width,height)
  }
  let peakDeck=fort.core.animatedHeight??fort.core.deck??fort.core.lift??10
  for(const b of fort.buildings)if(b.hp>0)peakDeck=Math.max(peakDeck,b.animatedHeight??b.deck??b.lift??10)
  const cameraLift=Math.max(0,(peakDeck-10)*.48)
  camera.setHeight(cameraLift,!!cinema)
  if(cinema){
   if(!showcase||resized||lastLens!==cinema||cinema.lensDirty){
    world.view(cinema.angle,cinema.pitch??.59,cinema.distance,mid,0,cinema.pin,cameraLift)
    lastLens=showcase?cinema:null
   }
   // A saved base is already assembled. Only stage the empty starting HQ.
   if(!home&&!cinema.returning&&!fort.buildings.length)fort.core.construction=cinema.reveal
   cameraOverride=true
  }else if(camera.moving||resized||cameraOverride){
   cameraOverride=false;lastLens=null
   delete fort.core.construction
   camera.update(elapsed,true);radar.revision++
  }
  queue.begin()
  combat.time=fight?.time??0;combat.targets=fight?.targets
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
   if(b.defense){
    b.sleeping=g.sleeping
    b.pitch=g.pitch
    b.recoil=recoil(time-(g.fired??-10))*(b.defense.radius?1.24:.58)
   }
   b.yaw=g.yaw??b.yaw??0
   b.cd=Math.max(0,gun(b).period-(time-(g.fired??-10)))
  }
  if(home){
   fort.retract=cinema.retract||0
   fort.showTime=cinema.time
   fort.core.yaw=.92+Math.sin(cinema.time*.42)*.92
   fort.core.pitch=.09+.07*Math.sin(cinema.time*.57)
  }
  let grid=fight?null:patrolGrid(motion)
  for(let i=0;i<r.army.length;i++){
   const name=r.army[i]
   const g=fight?.units[i]
   const spec=byName[name],k=spec.icon-5
   if(air(k)){
    const wing=home?r.wings[i-r.squadCount]:null
    const f=g?.flight??patrol(post(r,i),k,dt,null,r.wings,wing,r.patrolBound)
    if(!fight)transitioning=true
    const plane=queue.actor(k,X(f.x),Z(f.y),0,f.yaw,i+time*9,f.alt)
    plane.cloaked=spec.role==='stealth'&&!(g?.exposed>fight?.time)
    plane.tilt=!!(g??wing)?.tilt
    plane.spec=spec;plane.pitch=f.pitch;plane.bank=f.bank
    plane.queued=f.age<0
    plane.flightKey=f
    plane.hit=time-(g?.hitAt??-1)<.078
    plane.flash=Math.max(0,.13-time+(g?.fired??-10))
    continue
   }
   const exit=exits?.get(i)
   if(exit&&(!g||g.deploying)){
    const actor=queue.actor(k,X(exit.x),Z(exit.y),0,exit.yaw,i+time*12,0)
    actor.spec=spec;actor.queued=exit.age<0
    actor.gait=spec.group===2?footBlend(exit,dt):exit.moving?1:0
    actor.phase=exit.motionPhase??i
    actor.ready=0;actor.breath=i*2.4
    actor.bankBody=exit.bankBody;actor.pitchBody=exit.pitchBody
    continue
   }
   const {x,y}=g??post(r,i)
   if(g){
    const model=queue.actor(k,X(x),Z(y),0,g.yaw??Math.atan2(y/.15,x/.17),g.motionPhase??i,0)
    model.hit=time-(g.hitAt??-1)<.078
    model.smoking=g.smokeUntil>time&&(g.guard<g.guardMax*.32||g.hp<g.max*.32)
    model.spec=spec;model.gait=spec.group===2?footBlend(g,dt):g.moving?1:0
    model.bankBody=g.bankBody;model.pitchBody=g.pitchBody
    model.flash=Math.max(0,.13-time+(g.fired??-10))
    if(spec.group===2){
     model.breath=i*2.4
     const since=time-(g.fired??-10)
     const aiming=spec.sniper&&!g.moving&&!g.route?.length&&(g.lock?.hp>0||since<.9)
     const ready=model.ready=spec.sniper?(aiming?g.braced||0:0):Math.min(1,Math.max(0,(.94-since)/.34))
     if(spec.sniper)model.kneel=ready
     if(ready&&g.aim!=null){
      const delta=g.aim-model.yaw
      const turn=Math.atan2(Math.sin(delta),Math.cos(delta))*ready
      // Pivot the feet for rear targets instead of folding the arms through the chest.
      model.direction=model.yaw+turn
      model.yaw=model.direction-Math.max(-.34,Math.min(.34,turn))
      model.elevation=(g.pitch||0)*ready
     }
    }else if(g.aim!=null){
     model.direction=g.aim;model.elevation=g.pitch??0
    }
    continue
   }
   let m=motion[i]
   if(!m){
    grid=null
    m=motion[i]={x,y,tx:x,ty:y,size:r.formation[i].size}
   }
   if(m.tx!==x||m.ty!==y){
    m=motion[i]={size:r.formation[i].size,x:m.x,y:m.y,fromX:m.x,fromY:m.y,tx:x,ty:y,start:now}
   }
   let yaw=Math.atan2(y/.15,x/.17)
   if(m.start!=null){
    grid=null
    const t=ease((now-m.start)/moveDuration)
    m.x=m.fromX+(x-m.fromX)*t
    m.y=m.fromY+(y-m.fromY)*t
    if(t===1)m.start=null
    else{
     transitioning=true
     yaw=Math.atan2((y-m.fromY)/.15,(x-m.fromX)/.17)
    }
   }
   if(m.start==null){
    wander(r,motion,m,i,dt,grid)
    yaw=m.yaw??yaw
   }
   if(m.moving||m.walk?.remaining)transitioning=true
   const actor=queue.actor(k,X(m.x),Z(m.y),0,yaw,m.motionPhase??i,0)
   actor.spec=spec;actor.gait=spec.group===2?footBlend(m,dt):m.moving?1:0
   actor.ready=0;actor.breath=i*2.4
   if(actor.gait)transitioning=true
   actor.bankBody=m.bankBody;actor.pitchBody=m.pitchBody
   if(m.start!=null){
    actor.gait=1
    actor.phase=i+(now-m.start)*.018
   }
  }
  for(const h of fight?.ops?.helpers.active||empty){
   if(h.kind==='mine')continue
   h.renderIndex=units.length
   const a=queue.actor(16,X(h.x),Z(h.y),0,h.yaw,time,h.alt)
   a.mini=true
   a.flash=Math.max(0,.13-time+h.fired)
   a.flightKey=h
  }
  for(const m of fight?.ops?.missiles.active||empty){
   const s=queue.shot(null,X(m.sx),m.startHeight,Z(m.sy),X(m.target.x),Z(m.target.y),m.endHeight*.48/.85,true,m.age)
   s.mode='missile';s.hostile=true;s.arc=m.arc;s.duration=missileLife;s.effect=1;s.muzzle=true
  }
  for(const fx of fight?.ops?.effects.active||empty){
   const age=time-fx.start
   if(fx.kind!=='arc'||age>=.15||!fx.to)continue
   const to=fx.to,end=to.flight?to.flight.alt*.85:targetHeight(to.k,to.bossScale)
   const s=queue.shot(null,X(fx.x),fx.height??targetHeight(fx.k,fx.bossScale),Z(fx.y),X(to.x),Z(to.y),raised(to.x,to.y,end)*.48/.85,false,age)
   s.mode='arc';s.effect=4;s.duration=.15
  }
  for(const e of fight?.enemies||empty){
   e.renderIndex=units.length
   const model=queue.actor(e.k,X(e.x),Z(e.y),1,e.yaw??e.a+Math.PI,e.walkPhase??e.phase,altitude(e.k))
   model.burning=e.hp>0&&(e.burnUntil>fight.time||e.emberUntil>fight.time)
   model.smoking=!model.burning&&vehicle(e.k)&&e.hp<e.max*.32
   model.bossScale=e.bossScale;model.stage=e.stage||0
   model.detach=e.boss?Math.min(1,(time-e.partsAt)/.38):1
   model.charge=e.charge||0
   model.rage=e.k===18&&e.hp<=e.max*.5
   model.hit=time-(e.hitAt??-1)<.078
   model.flightKey=e
   model.bankBody=e.bankBody;model.pitchBody=e.pitchBody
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
   const flying=air(e.k),sink=sinkDepth(e.age)
   if(vehicle(e.k)&&!(flying&&e.ally)){
    // Events use effect-space altitude. The wreck shares the body's
    // disappearance curve and stops submitting once below the surface.
    const ground=flying?0:fort.groundHeight(x,y)||world.height(x,y)
    if(e.age<1.3)queue.event(x,y,e.age,135,flying?(e.alt??altitude(e.k))*.48:ground/1.77)
    if(!flying&&sink<33)queue.event(x,y,e.age,0,(ground-sink)/1.77,true)
   }
   if(!vehicle(e.k)||flying){
    const body=queue.body()
    if(body.k!==e.k)body.small=body.medium=body.distant=undefined
    body.bossScale=e.bossScale;body.stage=e.stage||0;body.detach=1;body.gait=0;body.k=e.k;body.x=x;body.y=y;body.t=e.ally?0:1;body.spec=e.spec;body.facing=1
    body.yaw=body.direction=yaw;body.age=e.age;body.sink=sink
    body.mini=!!(flying&&e.ally&&e.mini)
    body.phase=e.phase;body.fall=flying&&!e.ally ? .9 : e.fallTime??.33
    body.fallX=e.fallX;body.fallZ=e.fallZ;body.buckle=e.buckle??.5
    body.kneel=0;body.ready=1
    body.alt=e.alt??altitude(e.k);body.crashed=flying?false:undefined
   }
  }
  for(const s of fight?.shots||empty){
   const age=s.age
   if(age>=s.duration)continue
   const x=X(s.x),z=Z(s.y),g=s.gun
   const source=s.fixed?null:s.enemy?(s.enemy.hp>0?units[s.enemy.renderIndex]:null):g.spent?null:units[g.army??g.renderIndex]
   const y=s.enemy?targetHeight(s.enemy.k,s.enemy.bossScale):s.alt!=null?s.alt*.85:source?48+world.height(x,z):fort.groundHeight(x,z)+(g.site==null?170:98)
   const draw=queue.shot(source,x,y,z,X(s.u),Z(s.v),raised(s.u,s.v,s.end)*.48/.85,s.blast,age,s.fixed?s.launch:s.origin)
   draw.owner=s;draw.mode=s.mode;draw.arc=s.arc;draw.duration=s.duration;draw.hostile=!!s.enemy
   draw.effect=s.beam?(s.mode==='ion'?4:2):s.mode==='plasma'||s.mode==='pulse'?6:s.blast?1:0
   draw.muzzle=!s.beam&&s.mode!=='bomb'
  }
  if(fight?.defense){
   for(const p of fight.defense.rounds.active){
    if(p.age>=p.duration)continue
    const s=queue.shot(null,0,0,0,X(p.x),Z(p.y),raised(p.x,p.y,p.end)*.48/.85,false,p.age,p.origin)
    s.mode=p.mode;s.duration=p.duration;s.arc=p.arc
    s.effect=p.beam?(p.mode==='repair'?3:p.mode==='arc'?4:2):p.orbital?5:p.mode==='plasma'||p.mode==='quantum'?6:p.g.item.blast?1:0
    if(p.beam&&p.damage>0)s.mount=fort.sites[p.g.site]?.unit
    if(p.beam||p.orbital)s.muzzle=false
   }
   for(const hit of fight.defense.hits.active)queue.event(X(hit.x),Z(hit.y),time-hit.time,hit.size,raised(hit.x,hit.y,hit.end)*.48/.85,false,true,hit.mode)
  }
  fort.core.hp=r.hp
  edit.cash=cash;edit.plot=plot;edit.reinforcing=reinforcing
  const moving=!!cinema||transitioning||camera.moving
  combat.lanes=lanes;combat.early=!!fight&&!fight.intermission
  lastLights=now
  edit.opacity=cinema?.plots??1
  world.render(units,fallen,time,combat,fort,fight||reinforcing||home||!edit.opacity?null:edit)
  if(!api.mountField)gl.flush?.()
  radar.roads=world.roads()
  radar.boss=!!fight?.boss
  composite(c,width,height)
  if(fight){
   unitBars.length=enemyBars.length=targetBars.length=0
   for(const u of fight.units){
    if(u.deploying||!(u.hp<u.max))continue
    const [x,y]=screen(u,false,hudPoint)
    if(x< -12||x>width+12||y<0||y>height+30)continue
    unitBars.push(x-10,y-(u.flight?19:15),u.hp/u.max)
   }
   if(unitBars.length){
    c.fillStyle='#102733'
    for(let i=0;i<unitBars.length;i+=3)c.fillRect(unitBars[i],unitBars[i+1],20,4)
    c.fillStyle='#63e8df'
    for(let i=0;i<unitBars.length;i+=3)if(unitBars[i+2]>=.3)c.fillRect(unitBars[i]+1,unitBars[i+1]+1,18*unitBars[i+2],2)
    c.fillStyle='#ffc869'
    for(let i=0;i<unitBars.length;i+=3)if(unitBars[i+2]<.3)c.fillRect(unitBars[i]+1,unitBars[i+1]+1,18*unitBars[i+2],2)
   }
   for(const e of fight.enemies){
    if(e.boss&&!e.charge)continue
    const ex=X(e.x),ez=Z(e.y)
    const [x,y]=world.project(ex,ez,(air(e.k)?altitude(e.k)*.85:world.height(ex,ez))+(e.finalBoss?335:e.boss?238:air(e.k)?93:133),hudPoint)
    // Charged attacks can still draw a line into view from off screen.
    if(!e.charge&&(x< -12||x>width+12||y< -8||y>height+26))continue
    if(!e.boss)enemyBars.push(x-10,y-1,e.hp/e.max,e.affix==='shield'&&e.barrier>0?e.barrier/e.barrierMax:0)
    else if(e.affix==='shield'&&e.barrier>0)enemyBars.push(x-10,y-1,-1,e.barrier/e.barrierMax)
    if(e.charge>0&&e.target?.hp>0){
     if(hasShock(e))danger(c,e)
     else{
      const aim=e.pierce?.hp>0?e.pierce:e.target
      const point=aim.army!=null?screen(aim,false,hudPoint2):anchor(aim.site??-2,hudPoint2)
      chargeLine(c,x,y,point,e)
     }
    }
   }
   if(enemyBars.length){
    c.fillStyle='#5c1816'
    for(let i=0;i<enemyBars.length;i+=4)if(enemyBars[i+2]>=0)c.fillRect(enemyBars[i],enemyBars[i+1],20,4)
    c.fillStyle='#ff6350'
    for(let i=0;i<enemyBars.length;i+=4)if(enemyBars[i+2]>=0)c.fillRect(enemyBars[i]+1,enemyBars[i+1]+1,18*enemyBars[i+2],2)
    c.fillStyle='#84edff'
    for(let i=0;i<enemyBars.length;i+=4)if(enemyBars[i+3]>0)c.fillRect(enemyBars[i]+1,enemyBars[i+1]-3,18*enemyBars[i+3],2)
   }
   for(const t of fight.targets){
    if(!t.hp||t.hp===t.max||t.site==null)continue
    const [x,y]=world.project(X(t.x),Z(t.y),(fort.sites[t.site].unit?.lift||0)+166,hudPoint)
    if(x< -22||x>width+22||y< -5||y>height)continue
    targetBars.push(x-21,y,t.hp/t.max)
   }
   if(targetBars.length){
    c.fillStyle='#182229'
    for(let i=0;i<targetBars.length;i+=3)c.fillRect(targetBars[i],targetBars[i+1],42,5)
    c.fillStyle='#67ebce'
    for(let i=0;i<targetBars.length;i+=3)if(targetBars[i+2]>=.35)c.fillRect(targetBars[i]+1,targetBars[i+1]+1,40*targetBars[i+2],3)
    c.fillStyle='#ff7250'
    for(let i=0;i<targetBars.length;i+=3)if(targetBars[i+2]<.35)c.fillRect(targetBars[i]+1,targetBars[i+1]+1,40*targetBars[i+2],3)
   }
  }
  if(!fight&&!moving){
   resting=fort
   shownCount=r.army.length
  }
  return moving||(!fight&&(!!lanes||motion.length>0))
 }
 function anchor(i,out){
  if(i===-2)return world.project(mid,0,fort.core.lift+120,out)
  const site=fort.sites[i]
  return world.project(site.x,site.y,site.unit?.lift||5,out)
 }
 function screen(u,feet=false,out){
  if(u.a!=null&&u.k!=null&&air(u.k)&&!u.flight)return world.project(X(u.x),Z(u.y),altitude(u.k)*.85*1.12,out)
  const alt=u.flight?.alt??u.alt??(u.k!=null?altitude(u.k):0)
  return world.project(X(u.x),Z(u.y),(alt?alt*.85:world.height(X(u.x),Z(u.y)))+(feet||alt||u.item==null&&u.k==null?0:32),out)
 }
 // Only sampled when choosing a reinforcement exit, never in the frame loop.
 function portalCost(x,y,width,bottom){
  const [u,v]=world.project(X(x),Z(y),world.height(X(x),Z(y))+90,hudPoint)
  const clipped=Math.max(0,36-u,u-width+36,74-v,v-bottom+42)
  // A gate facing sideways projects as a sliver. Prefer a readable opening.
  const dx=X(x)-mid,dz=Z(y),scale=100/Math.hypot(dx,dz)
  const [edge]=world.project(X(x)-dz*scale,Z(y)+dx*scale,world.height(X(x),Z(y))+90,hudPoint)
  return Math.min(240,clipped*7)+Math.max(0,14-Math.abs(edge-u))*4
 }
 function destination(x,y){
  const [u,v]=world.landPoint(x,y)
  return {x:(u-mid)*.17,y:v*.15}
 }
 function coverage(c,i,radius,tint){
  const t=tiles[i]
  c.beginPath()
  for(let j=0;j<64;j++){
   const a=j*Math.PI/32
   const [x,y]=world.project(X(t.x+radius*Math.cos(a)),Z(t.y+radius*Math.sin(a)),3,hudPoint)
   if(j)c.lineTo(x,y)
   else c.moveTo(x,y)
  }
  c.closePath()
  c.fillStyle=tint+'10';c.fill()
  c.strokeStyle=tint;c.lineWidth=1.5;c.stroke()
 }
 let inspect
 function preview(...args){
  inspect??=inspection(renderer)
  resting=null
  const fromField=!!field.clientWidth
  field.clientWidth=0
  inspect(...args,fromField)
 }
 return {supportsHome:true,draw,preview,invalidate,pick,anchor,screen,coverage,destination,portalCost,
  resolution:()=>canvas.width+'×'+canvas.height,
  camera,radar,entryPlanes:world.entryPlanes}
}
