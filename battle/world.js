import {groundFall} from './fall.js'
import {portalBatch} from './portals.js'
import {approachLights} from './approachLights.js'
import {ellipseShadows} from './ellipseShadows.js'
import {burningBatch} from './burning.js'
import {energyBatch} from './energy.js'
import {fireTrails} from './fireTrails.js'
import {tracerBatch} from './tracers.js'
import {wingTrails} from './wingTrails.js'
import {renderScale} from './performance.js'
import {distantModel,mediumInfantry} from './visibility.js'
import {plotLayer} from './plots.js'
import {structures} from './structures.js'
import {air} from './catalog.js'
import {mid,half} from './map.js'
import {effects} from './effects.js'
import * as T from 'three'
import {workshop} from './models.js'
import {terrain} from './terrain.js'


const scale=.85
export function battlefield(field,options){
 const {renderer}=options
 if(!renderer)return null
 const stage=new T.Scene(),actors=workshop(stage,true,!!renderer.extensions?.has('WEBGL_multi_draw'))
 const web=renderer.domElement
 if(field.before){web.id='landscape';field.before(web)}
 stage.background=new T.Color(0xd5dee8)
 stage.fog=new T.Fog(0xd8e0e8,7550,12300)
 const sun=new T.DirectionalLight(0xfff1dc,2.35)
 sun.position.set(1050,2400,1300);sun.target.position.set(mid,0,0)
 const sunlight=sun.position.clone().sub(sun.target.position).normalize()
 const sky=new T.HemisphereLight(0xf6faff,0x8d97a4,1.50)
 stage.add(sun,sun.target,sky)
 // Sky, direct light, reflected light and terrain multiplier. No extra passes.
 // Taur atmospheric planetary daylight & crisp mist palettes across zones.
 const palettes=[
  [0xd5dee8,0xfff1dc,0x8d97a4,0xffffff],
  [0xe4d5c4,0xffe4c4,0xa58c76,0xffead4],
  [0xd8eaf6,0xf0faff,0x9fb8cc,0xd8f0ff],
  [0xc8e0da,0xe8fff8,0x789892,0xdaf0ea],
  [0xdcc2b8,0xffdac8,0x98746c,0xffdfd2],
  [0x9baec6,0xdce8ff,0x6e7f98,0xc4d4f2],
  [0xe6dec8,0xfff0cc,0xa89b84,0xfff3dc],
  [0xd2cae2,0xf0e4ff,0x8c82a4,0xe4dcf8]
 ]
 let lastPalette
 renderer.shadowMap.enabled=false
 const roads=approachLights(stage),portals=portalBatch(stage)
 const shadows=ellipseShadows(stage,sunlight,(x,z)=>updateTerrain.height(x,z))
 const fx=new T.Group()
 fx.matrixAutoUpdate=false
 stage.add(fx)
 const fires=burningBatch(fx)
 const updateTerrain=terrain(stage,{...options,ellipses:shadows.terrain}),particles=effects(fx),facilities=structures(stage),plots=plotLayer(stage,options.createCanvas,options.font)
 const {cam,base,pose,project,ground,view,resize:fit}=tacticalCamera()
 let w,h
 function resize(W,H,quality=1){
  w=W;h=H;fit(W,H);cssHeight=field.clientHeight
  const scale=options.bufferScale??(options.mobile?renderScale(devicePixelRatio,field.clientWidth,cssHeight,quality):1)
  const width=options.mobile?Math.round(field.clientWidth*scale):field.width
  const height=options.mobile?Math.round(cssHeight*scale):field.height
  if(web.width!==width||web.height!==height)renderer.setSize(width,height,false)
 }
 const projection=new T.Matrix4(),bounds=new T.Frustum(),sphere=new T.Sphere()
 const frame=new T.Matrix4(),s=new T.Vector3(scale,scale,scale)
 const tracers=tracerBatch(fx,scale),energy=energyBatch(fx)
 const falling=new T.Matrix4(),fallAxis=new T.Vector3()
 let cssHeight
 const lines=new T.BufferGeometry()
 const buffer=new T.BufferAttribute(new Float32Array(130*2*18*6),3)
 const tint=new T.BufferAttribute(new Float32Array(buffer.array.length),3)
 lines.setAttribute('position',buffer);lines.setAttribute('color',tint)
 const wakes=new T.LineSegments(lines,new T.LineBasicMaterial({transparent:true,opacity:.68,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending}))
 wakes.frustumCulled=wakes.matrixAutoUpdate=false;fx.add(wakes)
 buffer.setUsage(T.DynamicDrawUsage);tint.setUsage(T.DynamicDrawUsage)
 let warmed=false
 web.addEventListener?.('webglcontextrestored',()=>{warmed=false})
 const sampleTrails=wingTrails(buffer,tint)
 function trails(list,time,combat,detail){
  const wings=sampleTrails(list,time,scale,options.enemyDetail)
  const n=fireTrails(buffer,tint,wings,combat,detail)
  wakes.visible=n>0
  lines.setDrawRange(0,n)
  if(n)for(const a of [buffer,tint]){
   a.clearUpdateRanges();a.addUpdateRange(0,n*3);a.needsUpdate=true
  }
 }
 function render(list,fallen,time,combat,fort,edit){
  const {shots}=combat
  const distance=pose.distance
  stage.fog.near=distance+400;stage.fog.far=distance+5150
  cam.copy(base)
  bounds.setFromProjectionMatrix(projection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  const palette=palettes[fort?.lighting]
  if(lastPalette!==palette){
   lastPalette=palette
   const [bg,light,bounce]=palette??palettes[0]
   stage.background.set(bg);stage.fog.color.set(palette?bg:0xd8e0e8)
   sun.color.set(light);sky.groundColor.set(bounce)
  }
  updateTerrain(fort?.zone,bounds,projection,palette?.[3])
  const focal=(options.displayHeight??web.height)*cam.projectionMatrix.elements[5]*.5
  const view=cam.matrixWorldInverse.elements
  facilities(fort,options.mobile?bounds:null,view,focal,cam.position,sunlight)
  plots(fort,edit,cam,cssHeight)
  portals(combat.portals,updateTerrain.height,cam.position)
  roads(combat.lanes,time,combat.early,fort,edit)
  // Base LOD on display size. A smaller framebuffer must not apply the tier twice.
  const detail=options.detail??1
  const enemyBias=options.enemyDetail?1.12:1
  fires.buildings(combat.targets,fort,combat.time,bounds,detail)
  shadows.begin(fort)
  actors.begin()
  for(const group of [list,fallen])for(const u of group){
   if(u.crashed||u.queued)continue
   u.world=true
   const flying=air(u.k),ground=flying?0:(fort?.groundHeight(u.x,u.y)||updateTerrain.height(u.x,u.y))
   const magnify=u.bossScale|| (u.mini?.56:u.t&&options.enemyDetail?(flying?1.12:u.k>=11&&u.k!==15?1.22:1.58):1)
   const size=u.bossScale||u.k===21||u.k===22?236:flying?192:u.k>=11&&u.k!==15?144:96
   // A plane can be off camera while its projection is still crossing the field.
   // Submit the single-triangle projection before culling the full model.
   const f=group===fallen?Math.min(1,u.age/u.fall):0
   if(f<1)shadows.actor(u,ground,flying,magnify,1-f)
   const altitude=(u.alt||44)*scale*(flying&&!u.mini?magnify:1)
   const landing=flying&&f&&u.t===0?updateTerrain.height(u.x,u.y):0
   const centerY=flying&&f?u.alt*scale*(1-f*f)+f*16+landing*f*f:altitude
   sphere.center.set(u.x,ground+centerY-(f?u.sink||0:0),u.y)
   sphere.radius=size*scale*magnify+(f?64:0)
   if(!bounds.intersectsSphere(sphere)){u.tip=null;continue}
   const depth=-(view[2]*u.x+view[6]*sphere.center.y+view[10]*u.y+view[14])
   const pixels=size*magnify*scale*focal/Math.max(1,depth)
   const apparent=pixels*(options.close?1:detail)*(u.t?enemyBias:1)
   u.distant=options.mobile&&distantModel(apparent,u.distant)
   u.medium=options.mobile&&!u.distant&&(size===96||u.t&&!u.spec?.hull)&&
    mediumInfantry(size===96?pixels:apparent,u.medium)
   u.small=u.distant&&apparent<(u.small?29:25)

   frame.identity()
   if(flying&&group===fallen){
    const drift=(u.buckle-.5)*3
    fallAxis.set(Math.sin(u.yaw)+drift*Math.cos(u.yaw),0,-Math.cos(u.yaw)+drift*Math.sin(u.yaw)).normalize()
    frame.makeRotationAxis(fallAxis,f*(u.k===13?1.25:.83)).setPosition(u.x,centerY,u.y)
    const pivot=u.spec?.hull?u.alt:u.k===13?65:49
    frame.scale(s).multiply(falling.makeTranslation(0,-pivot,0))
   }else{
    if(group===fallen)groundFall(frame,fallAxis,u,f,scale*magnify)
    else frame.setPosition(u.x,0,u.y)
    frame.scale(s)
   }
   frame.elements[13]+=ground
   if(f)frame.elements[13]-=u.sink??(Math.max(0,u.age-1.75)**2*100)
   if(magnify!==1){
    if(u.mini&&!f)frame.elements[13]+=u.alt*scale*(1-magnify)
    frame.scale(s.setScalar(magnify))
   }
   if(group===list&&(u.burning||u.smoking)){
    const r=u.bossScale||u.k===21||u.k===22?69:flying?45:size===96?26:37
    fires.add(u.x,ground+(flying?u.alt*scale*magnify:r*.95),u.y,r,bounds,u.smoking)
   }
   actors.model(u,time,frame,group===fallen)
   if(magnify!==1)s.setScalar(scale)
  }
  actors.finish()
  shadows.finish()
  fires.finish(time)
  tracers(shots)
  energy(combat,web.height,detail,fort?.buildings,bounds)
  trails(list,time,combat,detail)
  particles(combat,fallen,bounds,detail)
  renderer.render(stage,cam)
  // Link dormant combat materials during preparation, never block a live wave.
  if(!warmed&&edit){
   warmed=true
   if(renderer.extensions?.has('KHR_parallel_shader_compile')){
    renderer.compile(fx,cam,stage)
    renderer.compile(actors.marchMesh(),cam,stage)
   }
  }
 }
 // Pick against the same depth ordering used by the renderer, only on taps.
 const pickRay=new T.Raycaster()
 function plotHit(x,y){
  pickRay.setFromCamera({x:x/w*2-1,y:1-y/h*2},base)
  const objects=stage.children.filter(m=>m.visible&&(m.userData.structure||m.userData.badges))
  for(const hit of pickRay.intersectObjects(objects,false)){
   const {structure,badges}=hit.object.userData
   if(structure)return hit.object.userData.owners[hit.instanceId]??false
   if(hit.uv.y>.1&&hit.uv.y<.9&&Math.abs(hit.uv.x-.5)<.43)return badges[hit.instanceId]
  }
 }
 function landPoint(x,y){
  pickRay.setFromCamera({x:x/w*2-1,y:1-y/h*2},base)
  const hit=updateTerrain.pick(pickRay)
  return hit?[hit.x,hit.z]:ground(x,y)
 }
 return {entryPlanes:bounds.planes,resize,project,ground,landPoint,roads:updateTerrain.roads,height:updateTerrain.height,render,view,plotHit}
}

export function tacticalCamera(){
 const cam=new T.PerspectiveCamera(38,1,20,22000),base=cam.clone(),v=new T.Vector3()
 const plane=new T.Plane(new T.Vector3(0,1,0),0),ray=new T.Raycaster()
 const pose={x:mid,y:0,z:0,distance:7150}
 let w,h,pitch,angle=0,tilt=.52,distance=7150,targetY=0
 function resize(W,H,pin){
  w=W;h=H
  pitch=Math.min(1.22,tilt+Math.max(0,H/W-.54)*.41)
  base.aspect=W/H
  const focal=Math.min(W*.000166,H/(3100*Math.sin(pitch)+300))
  base.fov=T.MathUtils.radToDeg(2*Math.atan(H/(2*7150*focal)))
  const sin=Math.sin(angle),cos=Math.cos(angle),sp=Math.sin(pitch),cp=Math.cos(pitch)
  pose.distance=distance
  pose.y=targetY
  if(pin){
   // Inverse perspective on y=0 with the same principal point shift and target elevation.
   const dy=(pin.v-H*.5275)/(7150*focal)
   const depth=(distance*sp+targetY)/(sp+dy*cp)
   const forward=distance*cp-depth*(cp-dy*sp)
   const side=(pin.u-W/2)*depth/(7150*focal)
   const dx=pin.x-mid-cos*side-sin*forward,dz=pin.z+sin*side-cos*forward
   const len=Math.hypot(dx,dz)
   const factor=len>pin.limit?(pin.limit+120*Math.tanh((len-pin.limit)/320))/len:1
   pose.x=mid+dx*factor;pose.z=dz*factor
  }
  base.position.set(pose.x+sin*distance*cp,targetY+distance*sp,pose.z+cos*distance*cp)
  base.lookAt(pose.x,targetY,pose.z);base.updateMatrixWorld();base.updateProjectionMatrix()
  base.projectionMatrix.elements[9]=.055
  base.projectionMatrixInverse.copy(base.projectionMatrix).invert()
 }
 function project(x,z,y=0,out){
  v.set(x,y,z).project(base)
  if(out){out[0]=(v.x+1)*w/2;out[1]=(1-v.y)*h/2;return out}
  return [(v.x+1)*w/2,(1-v.y)*h/2,h*base.projectionMatrix.elements[5]/(2*(distance-(x-pose.x)*Math.sin(angle)*Math.cos(pitch)-(z-pose.z)*Math.cos(angle)*Math.cos(pitch)-(y-targetY)*Math.sin(pitch)))*scale/.48]
 }
 function ground(x,y){
  ray.setFromCamera({x:x/w*2-1,y:1-y/h*2},base)
  const point=ray.ray.intersectPlane(plane,v)
  return point?[point.x,point.z]:[mid,-half]
 }
 function view(a,t,d=7150,x=mid,z=0,pin=null,lift=0){
  angle=a;tilt=t;distance=d;pose.x=x;pose.z=z;targetY=lift;resize(w,h,pin)
  return pose
 }
 return {cam,base,pose,resize,project,ground,view}
}
