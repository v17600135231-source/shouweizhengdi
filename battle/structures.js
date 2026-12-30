import {worksite,ramp} from './construction.js'
import {structureScale,coreScale,pedestalRatio} from './defense.js'
import {defenseFaces,packStructure,structureRanges,beforeStructureShadow,afterStructureShadow} from './defenseGeometry.js'
import {defenseArt} from './defenseArt.js'
import {shadowBudget} from './shadowBudget.js'
import {foundation,deckPalette,citadelPalette,hexPlotGeometry} from './foundation.js'
import {expansion,assembly} from './expansion.js'
import {coreMotion} from './coreMotion.js'
import coreConfig from '../mini/buildings/core/core.json' with {type:'json'}
import {structureBuilder} from './structureGeometry.js'
import {barrel} from '../mini/buildings/core/core.js'
import {prefabs} from '../mini/buildings/models.js'
import {facilityArt} from './facilityArt.js'
import {gun,mounts} from './towers.js'
import * as T from 'three'

// Bake each facility once and reuse its colored mesh on all occupied pads.
export function structures(scene,shadowMode){
 const steel=0xd4dae0,blue=0xedf1f5,cyan=0x4bcbf0,ink=0x2a3038,roof=0x67727e,gold=0xe89c3e,white=0xf2f5f8
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.60,metalness:.12,flatShading:true})
 const hex=new T.CylinderGeometry(1,1,1,6)
 const plotShape=hexPlotGeometry()
 const wall=new T.MeshStandardMaterial({map:deckPalette(hex),roughness:.74,metalness:.08,flatShading:true})
 const pedMat=new T.MeshStandardMaterial({map:citadelPalette(),roughness:.74,metalness:.08})
 for(const mat of [material,wall,pedMat])shadowBudget(mat,shadowMode)
 const cache=new Map(),modules=new Map()
 const legacy=['core','mine','barracks','factory','airport']
 // Pin only baked demonstration assets, never an arbitrary player layout.
 const homeKeys=new Set(['homeDish','homeDrill'])
 let demo=false
 const facilityMeshes=new Set(),offscreen=new Set()
 const levels=new Map()
 function facilityKey(model,level){
  if(level<=1)return model
  let keys=levels.get(model)
  if(!keys){
   keys=[null,model,Symbol(),Symbol(),Symbol(),Symbol()]
   levels.set(model,keys)
  }
  return keys[level]
 }
 const moduleKey=b=>b.assemblyKey??b.site??b
 const deckKey=Symbol('coreDeck')
 const coreKeys=coreConfig.formByTier.map((_,i)=>i?Symbol('core'+i):0)
 function geometry(kind,tier=0,level=1,parts){
  const key=kind===0?(tier===-1?deckKey:coreKeys[tier]):facilityKey(kind,level)
  if(!parts&&(demo||kind==='homeStand'))homeKeys.add(key)
  if(!parts&&cache.has(key))return cache.get(key)
  const {box,tube,finish}=parts??structureBuilder(defenseFaces)
  const r=kind===0?245:196
  if(kind==='homeDish'||kind==='homeStand'){
   facilityArt('radar',box,tube,kind==='homeDish'?'dish':'stand')
  }else if(kind==='homeDrill'){
   tube(steel,0,0,0,12,53,12)
   tube(gold,0,-18,0,23,16,23)
   box(roof,0,20,0,46,10,10)
  }else if(typeof kind==='string'&&kind!=='coreBarrel'){
   facilityArt(kind,box,tube)
  }else if(kind==='coreBarrel'){
   barrel({tube,ink,roof,steel})
  }else if(kind>=10){
   // Rotating mount, local +X points down the barrel.
   const type=kind-10
   if(type>=5){tube(ink,0,2,0,69,12,69);tube(blue,0,10,0,63,9,63)}
   box(steel,-9,23,0,45,24,38)
   if(type===0||type===1){
    const heavy=type===1
    box(blue,-6,33,0,46,25,35)
    box(ink,4,49,0,21,10,20);box(cyan,15,49,0,2,6,14)
    for(const a of [-1,1]){
     box(steel,-4,30,a*24,39,28,11)
     box(gold,-5,37,a*30,27,4,2)
     if(!heavy)continue
     const z=a*10
     tube(ink,49,35,z,10,83,10,Math.PI/2)
     for(let j=0;j<5;j++)tube(roof,23+j*6,35,z,13,3,13,Math.PI/2)
     tube(steel,86,35,z,15,18,15,Math.PI/2)
    }
   }else if(type===4){
    for(const a of [-1,1]){
     box(steel,0,44,a*25,86,42,42,.28)
     box(blue,0,66,a*25,86,4,43,.28)
     for(const h of [0,17])for(const j of [-1,1]){
      tube(ink,44-h*.28,48+h,a*25+j*10,18,10,18,.28-Math.PI/2)
      tube(gold,49-h*.28,49+h,a*25+j*10,11,5,11,.28-Math.PI/2)
     }
    }
   }else{
    const elevated=type===6,rail=type===4
    for(const a of [-1,1]){
     box(blue,-7,27,a*24,42,32,12)
     box(white,0,33,a*31,18,6,3)
     box(ink,-17,42,a*22,20,6,9)
     if(type===2||type===5)continue
     const v=elevated?.58:0
     tube(ink,37,elevated?50:29,a*13,13,84,13,v-Math.PI/2)
     tube(steel,65,elevated?68:29,a*13,18,21,18,v-Math.PI/2)
     box(rail?cyan:gold,36,elevated?56:35,a*13,54,4,7,v)
    }
    if(type===2||type===5){
     tube(ink,42,30,0,15,86,15,Math.PI/2)
     for(let j=0;j<4;j++)tube(roof,22+j*10,30,0,18,4,18,Math.PI/2)
     box(ink,1,43,0,24,14,20);box(cyan,14,43,0,4,8,13)
    }
    box(rail?cyan:gold,-22,40,0,13,7,28)
   }
  }else{
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6
   tube(i%3?roof:gold,Math.cos(a)*r*.46,16,Math.sin(a)*r*.46,6,4,6)
  }
  tube(ink,0,5,0,r,10,r);tube(steel,0,12,0,r-10,7,r-10)
  for(const s of [-1,1]){
   box(cyan,0,16,s*r*.42,52,2,6)
   box(cyan,s*r*.42,16,0,6,2,52)
  }
  if(kind<=4&&tier!==-1){
   const name=legacy[kind]
   prefabs[name]({box,tube,steel,blue,cyan,roof,gold,white,ink},coreConfig.formByTier[tier],tier)
  }
  if(kind===5||kind===6){
   tube(ink,0,33,0,126,35,126);tube(steel,0,53,0,111,14,111)
   tube(kind===5?gold:cyan,0,62,0,100,6,100);tube(roof,0,70,0,94,11,94)
   for(const a of [-1,1])for(const b of [-1,1]){
    box(blue,a*48,34,b*48,24,37,24)
    box(white,a*48,51,b*48,25,6,25)
   }
  }
  }
  if(level>1){
   const id=kind==='homeStand'?'radar':legacy[kind]??kind
   for(let n=2;n<=level;n++)expansion(id,n,{box,tube})
  }
  if(parts)return
  if((kind>=1&&kind<=4)||(typeof kind==='string'&&kind!=='coreBarrel'))facilityMeshes.add(key)
  const body=kind!=='coreBarrel'&&!(kind>=10)
  const merged=packStructure(finish(),body,kind!=='coreBarrel')
  cache.set(key,merged)
  return merged
 }
 // Batch by geometry. Only upload matrices for a moving or changed batch.
 const batches=new Map(),pose=new T.Object3D()
 let owner=null,retract=0
 function place(key,shape,mat,x,y,z,w=1,h=1,d=1,yaw=0,pitch=0){
  const scale=shape.userData.ranges?.scale
  if(scale){w*=scale;h*=scale;d*=scale}
  submit(key,shape,mat,x,y,z,w,h,d,yaw,pitch)
 }
 function submit(key,shape,mat,x,y,z,w,h,d,yaw,pitch){
  y-=retract
  let batch=batches.get(key)
  if(!batch||batch.size===batch.mesh.instanceMatrix.count){
   // Only the shared foundations need a slot per tile. Grow repeated
   // models on demand, retaining capacity when the camera pans away.
   const old=batch?.mesh
   const slots=old?.instanceMatrix.count
   const capacity=slots?(slots===32?37:slots*2):shape===hex||shape===plotShape?37:1
   const mesh=new T.InstancedMesh(shape,mat,capacity)
   mesh.userData.owners=old?.userData.owners??[]
   mesh.userData.structure=key!=='plot'
   // The solid hex already casts the full silhouette. Small attached details
   // still receive light and shadows without a second geometry pass.
   if(shape.userData.ranges){
    mesh.onBeforeShadow=beforeStructureShadow
    mesh.onAfterShadow=afterStructureShadow
   }
   mesh.receiveShadow=true
   mesh.castShadow=!shape.attributes.motion&&key!=='plot'&&
    !(typeof key==='string'&&key.startsWith('ped'))
   mesh.frustumCulled=false
   mesh.matrixAutoUpdate=false
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   if(shape.userData.weld)mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3).setUsage(T.DynamicDrawUsage)
   if(old){
    mesh.instanceMatrix.array.set(old.instanceMatrix.array)
    if(mesh.instanceColor)mesh.instanceColor.array.set(old.instanceColor.array)
    scene.remove(old)
    old.dispose()
    batch.mesh=mesh
    batch.dirty=true
    if(mesh.instanceColor)batch.colorDirty=true
   }else{
    batch={mesh,size:0,count:0,dirty:false}
    batches.set(key,batch)
   }
   scene.add(mesh)
  }
  const {mesh}=batch,i=batch.size++
  if(shape.userData.ranges){
   // A shared batch uses the most detailed level needed by any owner.
   if(!i||!farTower)batch.far=farTower
  }
  if(mesh.material!==mat)mesh.material=mat
  mesh.userData.owners[i]=owner
  if(shape.userData.weld){
   const cut=Math.fround(shape.userData.weld.cut),sc=Math.fround(shape.userData.ranges.scale)
   const ca=mesh.instanceColor.array,ci=i*3
   if(ca[ci]!==cut||ca[ci+1]!==sc||ca[ci+2]!==0){
    ca[ci]=cut;ca[ci+1]=sc;ca[ci+2]=0
    batch.colorDirty=true
   }
  }
  // Most placements are translation + scale only. Avoid composing
  // quaternions and checking sixteen elements for every stationary tile.
  if(!yaw&&!pitch){
   const a=mesh.instanceMatrix.array,k=i*16
   x=Math.fround(x);y=Math.fround(y);z=Math.fround(z)
   w=Math.fround(w);h=Math.fround(h);d=Math.fround(d)
   if(a[k+12]===x&&a[k+13]===y&&a[k+14]===z&&
      a[k]===w&&a[k+5]===h&&a[k+10]===d&&
      !a[k+1]&&!a[k+2]&&!a[k+4]&&!a[k+6]&&!a[k+8]&&!a[k+9])return
   a[k]=w;a[k+5]=h;a[k+10]=d
   a[k+12]=x;a[k+13]=y;a[k+14]=z
   a[k+1]=a[k+2]=a[k+4]=a[k+6]=a[k+8]=a[k+9]=0
   batch.dirty=true
   return
  }
  pose.position.set(x,y,z);pose.scale.set(w,h,d);pose.rotation.set(0,yaw,pitch,'YXZ');pose.updateMatrix()
  const data=mesh.instanceMatrix.array,m=pose.matrix.elements
  for(let j=0;j<16;j++)if(data[i*16+j]!==Math.fround(m[j])){
   mesh.setMatrixAt(i,pose.matrix);batch.dirty=true;break
  }
 }
 let farTower=false
 const drawDefense=defenseArt(submit,material,cache,facilityMeshes)
 const works=worksite(place,material)
 let transform,facade
 const S=structureScale,C=coreScale
 function drawModel(b,tier,mat,h,t,clock){
   const {x,y:z,kind}=b,model=clock!=null&&b.model==='radar'?'homeStand':b.model??kind
   const sc=kind===0?C:S
   if(model==='homeStand')place('homeDish',geometry('homeDish'),mat,x,h+1,z,sc,sc,sc,clock*.95)
   if(clock!=null&&kind===1)place('homeDrill',geometry('homeDrill'),mat,x,h+(83+Math.sin(clock*3)*12)*sc,z+26*sc,sc,sc,sc)
   const level=kind>=1&&kind<=4?Math.max(1,Math.min(5,b.level||1)):1
   const shown=b.assembly!=null?level-1:level
   if(t<.86)works.assemble(facilityKey(model,shown),b,h,t,parts=>geometry(model,tier,shown,parts),sc)
   else place(model===0?coreKeys[tier]:facilityKey(model,shown),geometry(model,tier,shown),mat,x,h+1,z,sc,sc,sc)
   if(b.assembly!=null&&level>1){
    // Clip planes are local to a site: adjacent decks may have different heights.
    const key=moduleKey(b)
    const stage=facilityKey(model,level)
    let module=modules.get(key)
    if(module?.stage!==stage){
     if(module)releaseModule(module)
     module={stage,...assembly(legacy[model]??model,level,material)}
     modules.set(key,module)
    }
    module.active=true
    module.draw(place,b,h+1,sc)
   }
   const w=gun(b)
   if(w&&t>=.58){
    const k=10+(kind||tier),yaw=b.yaw??0
    const kick=k===10?0:6*Math.max(0,1-(w.period-(b.cd??0))/.1)
    const pitch=kind||k===10?0:b.pitch||0
    const pivot=pitch?(mounts[tier][0]-160)*sc:0
    const shift=pivot*Math.sin(pitch)-kick*sc*Math.cos(pitch)
    const height=h+((kind?76:160)+40*(1-ramp(t,.58,.84)))*sc+pivot*(1-Math.cos(pitch))-kick*sc*Math.sin(pitch)
    place(k,geometry(k),mat,x+shift*Math.cos(yaw),height,z+shift*Math.sin(yaw),sc,sc,sc,-yaw,pitch)
    if(k===10){
     const pitch=b.pitch||0,travel=(b.recoil||0)*sc,back=travel*Math.cos(pitch)
     place('coreBarrel',geometry('coreBarrel'),mat,x-back*Math.cos(yaw),
      h+195*sc-travel*Math.sin(pitch),z-back*Math.sin(yaw),sc,sc,sc,-yaw,pitch)
    }
   }
 }
 function retire(key){
  if(homeKeys.has(key))return
  const batch=batches.get(key)
  if(!batch)return
  scene.remove(batch.mesh)
  batch.mesh.dispose()
  batch.mesh.geometry.dispose()
  cache.delete(key);batches.delete(key);facilityMeshes.delete(key)
 }
 let settledTier
 function releaseShape(shape){
  const batch=batches.get(shape)
  if(batch){scene.remove(batch.mesh);batch.mesh.dispose();batches.delete(shape)}
  shape.dispose()
 }
 function releaseModule(module){
  for(const {shape} of module.parts)releaseShape(shape)
  module.mat.dispose()
 }
 const bounds=new T.Box3()
 const lastEye=new T.Vector3(),lastSun=new T.Vector3()
 let hadEye=false,hadSun=false
 return (base,frustum,view,focal,eye,sun)=>{
  if(!base)return
  const changed=hadEye!==!!eye||hadSun!==!!sun||
   (eye&&!lastEye.equals(eye))||(sun&&!lastSun.equals(sun))
  hadEye=!!eye;hadSun=!!sun
  if(eye)lastEye.copy(eye)
  if(sun)lastSun.copy(sun)
  offscreen.clear()
  const r=base.radius,pedestalR=r*pedestalRatio
  retract=0;demo=!!base.demo
  for(const s of base.sites)if(s.owned&&!(s.unit?.hp>0))place('plot',plotShape,pedMat,s.x,0,s.y,r,1,r)
  for(let bi=-1;bi<base.buildings.length;bi++){
   const b=bi<0?base.core:base.buildings[bi]
   if(b.hp<=0)continue
   owner=b.site
   // Retract only the demonstration layout. Keep the baked batches intact.
   if(base.retract)retract=bi<0?330*base.retract**2:285*base.retract
   const {x,y:z,kind}=b
   const prev=b.deck??b.lift
   const deck=b.deck=b.animatedHeight??(Math.abs(prev-b.lift)<.05?b.lift:prev+(b.lift-prev)*.12)
   const progress=b.construction??1
   const h=5+(deck-5)*ramp(progress,0,.19)
   if(frustum){
    bounds.min.set(x-r-50,0,z-r-50)
    bounds.max.set(x+r+50,h+260,z+r+50)
    if(!frustum.intersectsBox(bounds)){
     if(b.defense)drawDefense(b,h,1,offscreen)
     else if(kind>=1&&kind<=4){
      const level=b.level||1
      offscreen.add(facilityKey(b.model??kind,b.assembly!=null?level-1:level))
      if(b.assembly!=null){
       const module=modules.get(moduleKey(b))
       if(module&&module.stage===facilityKey(b.model??kind,level))module.active=true
      }
     }
     continue
    }
   }
   if(progress<1)works.scaffold(b,h,progress,kind===0?C:S)
   farTower=false
   const hasFacade=b.exposed!=null
   const shaftH=hasFacade?(h>26?h-13.5:Math.max(1,h-2.2)):h+1.5
   const shaftR=pedestalR*(hasFacade&&h>26?.996:.999)
   place('wall',hex,wall,x,shaftH/2,z,shaftR,shaftH,shaftR)
   if(hasFacade){
    facade??=foundation(place,pedMat)
    facade(b,h,pedestalR)
   }
   if(b.defense){
    const depth=view?-(view[2]*x+view[6]*(h+125)+view[10]*z+view[14]):0
    const pixels=depth>180?202*focal/(depth-180):Infinity
    farTower=b.farTower=pixels<(b.farTower?68:58)
    drawDefense(b,h,1,null,offscreen)
   }
   else if(kind===0&&b.upgradeFrom!=null){
    transform??=coreMotion(material,{steel,blue,cyan,roof,gold,white,ink},place,geometry,deckKey)
    transform(b,h)
   }else drawModel(b,b.tier??0,material,h,progress,base.showTime)
  }
  works.finish(releaseShape)
  for(const [key,module] of modules){
   if(module.active)module.active=false
   else{releaseModule(module);modules.delete(key)}
  }
  if(transform&&base.core.upgradeFrom==null){
   transform.dispose(releaseShape)
   transform=null
  }
  const tier=base.core.tier??0
  if(base.core.upgradeFrom==null&&settledTier!==tier){
   // Do this only at a level boundary. A hidden gun can still be needed
   // when the camera returns or during the next phase of a transformation.
   for(let i=0;i<coreKeys.length;i++)if(i!==tier){
    retire(coreKeys[i])
    retire(10+i)
   }
   if(tier!==0)retire('coreBarrel')
   retire(deckKey)
   settledTier=tier
  }else if(base.core.upgradeFrom!=null)settledTier=undefined
  for(const [key,batch] of batches){
   // Retire superseded level meshes after their final owner changes level.
   if(!batch.size&&facilityMeshes.has(key)&&!homeKeys.has(key)&&!offscreen.has(key)){
    retire(key)
    continue
   }
   batch.mesh.count=batch.size;batch.mesh.visible=batch.size>0
   if(batch.size&&batch.mesh.geometry.userData.ranges&&
      (changed||batch.dirty||batch.count!==batch.size||batch.lastFar!==batch.far)){
    structureRanges(batch.mesh,eye,sun,batch.far)
    batch.lastFar=batch.far
   }
   if(batch.colorDirty&&batch.size){
    batch.mesh.instanceColor.needsUpdate=true
    batch.colorDirty=false
   }
   if(batch.dirty||batch.count!==batch.size){
    if(batch.size<batch.count)batch.mesh.userData.owners.length=batch.size
    batch.mesh.boundingSphere=null;batch.count=batch.size
    if(batch.dirty&&batch.size)batch.mesh.instanceMatrix.needsUpdate=true
   }
   batch.dirty=false;batch.size=0
  }
 }
}

// Render the catalogue once, before the shared renderer is attached to the field.
export function buildingIcons(renderer,models){
 if(!renderer)return []
 const scene=new T.Scene(),show=structures(scene)
 const key=new T.DirectionalLight(0xfff1cc,3.2),rim=new T.DirectionalLight(0x9be5ff,3)
 key.position.set(250,500,300);rim.position.set(-280,170,-260)
 scene.add(key,rim,new T.HemisphereLight(0xe4f2ff,0xa2a2c4,2.1))
 const icons=[]
 renderer.setSize(240,176,false)
 for(let i=0;i<(models?.length??11);i++){
  const defense=models?.[i]?.mode?models[i]:null
  const kind=defense?5:models?2:i>6?0:i
  const b={model:models?.[i],x:0,y:0,lift:8,hp:1,cd:0,kind,tier:i>6?i-6:0}
  if(defense)Object.assign(b,{defense,level:3,yaw:2.92})
  show({core:b,sites:[],buildings:[],radius:(kind?112:129)*structureScale})
  const iconScale=kind===0?coreScale:structureScale
  const h=(defense?140:kind?119:163)*iconScale,mid=(defense?86:kind?60:97)*iconScale
  const camera=new T.OrthographicCamera(-h*240/176,h*240/176,h,-h,1,2400)
  camera.position.set(-235,mid+320,490);camera.lookAt(0,mid,0)
  renderer.render(scene,camera)
  const canvas=document.createElement('canvas')
  canvas.width=renderer.domElement.width;canvas.height=renderer.domElement.height
  canvas.getContext('2d').drawImage(renderer.domElement,0,0)
  icons.push(canvas)
 }
 for(const o of scene.children)if(o.isMesh){o.dispose();o.geometry.dispose();for(const m of [].concat(o.material))m.dispose()}
 return icons
}
