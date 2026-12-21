import {wingTrails} from './wingTrails.js'
import {renderScale} from './performance.js'
import {uploadVisible,distantModel} from './visibility.js'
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
 stage.background=new T.Color(0xf3cf9f)
 stage.fog=new T.Fog(0xf5d6ae,7550,12300)
 const sun=new T.DirectionalLight(0xffe4bc,2.22)
 sun.position.set(900,2200,1340);sun.target.position.set(mid,0,0)
 stage.add(sun,sun.target,new T.HemisphereLight(0xfff9ef,0xb7abb0,1.55))
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-3080,right:3080,top:2760,bottom:-2760,near:5,far:6600})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.setScalar(options.mobile?1024:2048)
 sun.shadow.normalBias=1.2;sun.shadow.bias=-.00024
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 const updateTerrain=terrain(stage,options),particles=effects(stage),facilities=structures(stage),plots=plotLayer(stage,options.createCanvas)
 const {cam,base,project,ground,view,resize:fit}=tacticalCamera()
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
 const tracers=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,7),new T.MeshBasicMaterial(),300)
 tracers.frustumCulled=false;stage.add(tracers)
 const up=new T.Vector3(0,1,0)
 const src=new T.Vector3(),end=new T.Vector3(),dir=new T.Vector3(),extent=new T.Vector3(),rotation=new T.Quaternion()
 const heavyTint=new T.Color(0xff8120),lightTint=new T.Color(0xffef97)
 const falling=new T.Matrix4()
 let cssHeight
 const lines=new T.BufferGeometry()
 const buffer=new T.BufferAttribute(new Float32Array(130*2*18*6),3)
 const tint=new T.BufferAttribute(new Float32Array(buffer.array.length),3)
 lines.setAttribute('position',buffer);lines.setAttribute('color',tint)
 const wakes=new T.LineSegments(lines,new T.LineBasicMaterial({transparent:true,opacity:.68,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending}))
 wakes.frustumCulled=false;stage.add(wakes)
 const sampleTrails=wingTrails(buffer,tint)
 function trails(list,time){
  const n=sampleTrails(list,time,scale,options.enemyDetail)
  wakes.visible=n>0
  lines.setDrawRange(0,n)
  if(n)for(const a of [buffer,tint]){
   a.clearUpdateRanges();a.addUpdateRange(0,n*3);a.needsUpdate=true
  }
 }
 function render(list,fallen,time,combat,fort,edit){
  const {shots}=combat
  const distance=base.position.distanceTo(sun.target.position)
  stage.fog.near=distance+400;stage.fog.far=distance+5150
  cam.copy(base)
  bounds.setFromProjectionMatrix(projection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  updateTerrain(fort?.zone,bounds,projection)
  facilities(fort,options.mobile?bounds:null)
  plots(fort,edit,cam,cssHeight)
  const focal=web.height*cam.projectionMatrix.elements[5]*.5
  const view=cam.matrixWorldInverse.elements
  // Preserve native pixels, animation, hit points and near models on every tier.
  const detail=options.detail??1
  const enemyBias=options.enemyDetail?1.12:1
  actors.begin()
  for(const group of [list,fallen])for(const u of group){
   if(u.crashed||u.queued)continue
   u.world=true
   const flying=air(u.k),ground=fort&&!flying?fort.groundHeight(u.x,u.y):0
   const magnify=u.t&&options.enemyDetail?(flying?1.12:u.k>=11&&u.k!==15?1.22:1.58):1
   const size=flying?192:u.k>=11&&u.k!==15?144:96
   sphere.center.set(u.x,ground+(u.alt||44)*scale,u.y)
   sphere.radius=size*scale
   if(group!==fallen&&!bounds.intersectsSphere(sphere)){u.tip=null;continue}
   const depth=-(view[2]*u.x+view[6]*sphere.center.y+view[10]*u.y+view[14])
   const pixels=size*magnify*scale*focal/Math.max(1,depth)
   const apparent=pixels*detail*(u.t?enemyBias:1)
   u.distant=options.mobile&&distantModel(apparent,u.distant)
   u.small=u.distant&&apparent<(u.small?29:25)

   const f=group===fallen?Math.min(1,u.age/u.fall):0
   frame.identity()
   if(air(u.k)&&f){
    frame.makeRotationZ(u.k===13?f*1.3*u.facing:0).setPosition(u.x,u.alt*scale*(1-f*f)+f*16,u.y)
    frame.scale(s).multiply(falling.makeTranslation(0,u.k===13?-65:-49,0))
   }else{
    const r=f*Math.PI*.49
    frame.makeRotationZ(-r).setPosition(u.x,Math.sin(r)*9,u.y)
    frame.scale(s)
   }
   frame.elements[13]+=ground
   if(f)frame.elements[13]-=u.sink??(Math.max(0,u.age-1.75)**2*100)
   if(magnify!==1)frame.scale(s.setScalar(magnify))
   actors.model(u,time,frame,!!f)
   if(magnify!==1)s.setScalar(scale)
  }
  actors.finish()
  tracers.count=0
  for(const shot of shots){
   if(!shot.launched&&shot.u.tip){shot.origin=shot.u.tip;shot.launched=true}
   if(!shot.origin||tracers.count>=300)continue
   src.fromArray(shot.origin);end.set(shot.x,shot.end*scale/.48,shot.y)
   dir.subVectors(end,src)
   const len=Math.min(dir.length(),shot.heavy?23:32)
   src.lerp(end,shot.age/shot.duration)
   const r=shot.heavy?3:1.15
   frame.compose(src,rotation.setFromUnitVectors(up,dir.normalize()),extent.set(r,len,r))
   tracers.setMatrixAt(tracers.count,frame);tracers.setColorAt(tracers.count++,shot.heavy?heavyTint:lightTint)
  }
  uploadVisible(tracers)
  trails(list,time)
  particles(combat,fallen)
  if(options.mobile){
   renderer.shadowMap.autoUpdate=false
   const shadowTime=edit?.shadowTime??time
   renderer.shadowMap.needsUpdate=!fort||fort.shadowAt==null||Math.abs(shadowTime-fort.shadowAt)>.075/detail
   if(fort&&renderer.shadowMap.needsUpdate)fort.shadowAt=shadowTime
  }
  renderer.render(stage,cam)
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
 return {resize,project,ground,render,view,plotHit}
}

export function tacticalCamera(){
 const cam=new T.PerspectiveCamera(38,1,20,22000),base=cam.clone(),v=new T.Vector3()
 const plane=new T.Plane(new T.Vector3(0,1,0),0),ray=new T.Raycaster()
 let w,h,pitch,angle=0,tilt=.52,distance=7150
 function resize(W,H,quality=1){
  w=W;h=H
  pitch=Math.min(1.22,tilt+Math.max(0,H/W-.54)*.41)
  base.aspect=W/H
  const focal=Math.min(W*.000166,H/(3100*Math.sin(pitch)+300))
  base.fov=T.MathUtils.radToDeg(2*Math.atan(H/(2*7150*focal)))
  base.position.set(mid+Math.sin(angle)*distance*Math.cos(pitch),distance*Math.sin(pitch),distance*Math.cos(angle)*Math.cos(pitch))
  base.lookAt(mid,0,0);base.updateMatrixWorld();base.updateProjectionMatrix()
  base.projectionMatrix.elements[9]=.055
  base.projectionMatrixInverse.copy(base.projectionMatrix).invert()
 }
 function project(x,z,y=0){
  v.set(x,y,z).project(base)
  return [(v.x+1)*w/2,(1-v.y)*h/2,h*base.projectionMatrix.elements[5]/(2*(distance-(x-mid)*Math.sin(angle)*Math.cos(pitch)-z*Math.cos(angle)*Math.cos(pitch)))*scale/.48]
 }
 function ground(x,y){
  ray.setFromCamera({x:x/w*2-1,y:1-y/h*2},base)
  const point=ray.ray.intersectPlane(plane,v)
  return point?[point.x,point.z]:[mid,-half]
 }
 function view(a,t,d=7150){angle=a;tilt=t;distance=d;resize(w,h)}
 return {cam,base,resize,project,ground,view}
}
