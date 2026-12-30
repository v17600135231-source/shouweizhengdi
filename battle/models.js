import {shadowBudget} from './shadowBudget.js'
import {invaderModels} from './enemies/models.js'
import {actorGeometry,bakeAssembly} from './actorGeometry.js'
import {fleetModel} from './fleetModels.js'
import {blue,red,assemblyPart,rigidMaterial,rigidBatch} from './rigid.js'
import {uploadVisible} from './visibility.js'
import {anatomy} from './anatomy.js'
import {legPose,marchCycle} from './march.js'
import * as T from 'three'
import {joint} from './ik.js'
import {rig} from './rig.js'
// Local +X is forward, +Y is up. Pool geometry and instance each shape once.
const planform=new T.Shape()
planform.moveTo(39,8);planform.lineTo(-30,76);planform.lineTo(-44,76);planform.lineTo(-32,6);planform.closePath()
const geometry=templates({
 ...anatomy(),
 axle:new T.CylinderGeometry(.5,.5,1,8),
 wing:new T.ExtrudeGeometry(planform,{depth:3,bevelEnabled:false}).translate(0,0,-1.5).rotateX(Math.PI/2),
 box:new T.BoxGeometry(), ball:new T.SphereGeometry(.5,12,8),
 dome:new T.SphereGeometry(.5,20,9,0,Math.PI*2,0,Math.PI/2),
 tube:new T.CylinderGeometry(.5,.5,1,16),
 taper:new T.CylinderGeometry(.32,.5,1,12),
 cone:new T.ConeGeometry(.5,1,10),
 plate:new T.CylinderGeometry(.41,.54,1,8,1,false,Math.PI/8)
})
// Conservative squared inradius of each actual convex template. Cache by
// geometry, since the same part appears on many rigs and at different scales.
const radii=new WeakMap()
function coverRadius(shape,type){
 if(type==='box')return 0
 if(radii.has(shape))return radii.get(shape)
 let radius
 if(type==='ball'){
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
  const p=shape.attributes.position,ids=shape.index.array
  radius=.25
  for(let i=0;i<ids.length;i+=3){
   a.fromBufferAttribute(p,ids[i])
   b.fromBufferAttribute(p,ids[i+1]).sub(a)
   c.fromBufferAttribute(p,ids[i+2]).sub(a)
   radius=Math.min(radius,b.cross(c).normalize().dot(a)**2)
  }
 }else{
  const sides=shape.userData.sides
  radius=((type==='plate' ? .41 : .5)*Math.cos(Math.PI/sides))**2
 }
 radii.set(shape,radius-.00001)
 return radius-.00001
}
const lampBox=actorGeometry(new T.BoxGeometry(),true)
const dark=0x252b33,black=0x161b22,metal=0x8f9aa6,rim=0x6f7b87,glass=0x173244,
 ivory=0xf2f5f8,amber=0xe89c3e,olive=0x58626d
const imperionCache=new Map()
function imperionColor(hex){
 let out=imperionCache.get(hex)
 if(out!==undefined)return out
 const r=((hex>>16)&255)/255,g=((hex>>8)&255)/255,b=(hex&255)/255
 const lum=.299*r+.587*g+.114*b
 const sat=Math.max(r,g,b)-Math.min(r,g,b)
 out=lum>.55&&r>b+.15?0xff4c38:sat>.16&&(r>.22||g>.22)?0xb82830:lum>.18?0x3a414c:0x232830
 imperionCache.set(hex,out)
 return out
}
const colors=new Map(),up=new T.Vector3(0,1,0)
function templates(list){
 for(const key of Object.keys(list))list[key]=actorGeometry(list[key])
 return list
}
// Smooth vertex normals on the small, animated articulation and bolt meshes.
function smoothBolt(g=new T.IcosahedronGeometry(.5,0)){
 const {normal,position}=g.attributes
 for(let i=0;i<position.count;i++)normal.setXYZ(i,2*position.getX(i),2*position.getY(i),2*position.getZ(i))
 return actorGeometry(g)
}
// A subdivided octahedron keeps all six extremal points without pole fans.
const jointBall=smoothBolt(new T.OctahedronGeometry(.5,1))
// Uniform triangles keep small curved fittings round without dense pole rings.
const bolt=smoothBolt(),compactBall=smoothBolt(new T.IcosahedronGeometry(.5,1))

// Each stepped hub starts on the previous, wider disc. Its rear cap is
// internal, even when a wheel rotates. Always keep the rim and front cap.
function hubRing(sides){
 const g=new T.CylinderGeometry(.5,.5,1,sides)
 g.groups=g.groups.filter(part=>part.materialIndex!==2)
 return actorGeometry(g)
}
// Small fittings stay smooth through vertex normals, not extra cap segments.
const pin=actorGeometry(new T.CylinderGeometry(.5,.5,1,5))
// Two-unit studs have a smooth crown. The six rim normals are radial.
function stud(){
 const g=new T.ConeGeometry(.5,.5,6,1,true).translate(0,.25,0)
 const {position:p,normal:n}=g.attributes
 for(let i=0;i<p.count;i++){
  if(p.getY(i)>0)n.setXYZ(i,0,1,0)
  else n.setXYZ(i,p.getX(i)*2,0,p.getZ(i)*2)
 }
 return actorGeometry(g)
}
const boltHead=stud()
const rings=[hubRing(6),hubRing(8),hubRing(10),hubRing(16)]
const low=templates({
  cone:new T.ConeGeometry(.5,1,5),
  axle:new T.CylinderGeometry(.5,.5,1,6),
  ball:new T.SphereGeometry(.5,6,4),dome:new T.SphereGeometry(.5,7,4,0,Math.PI*2,0,Math.PI/2),
  tube:new T.CylinderGeometry(.5,.5,1,6),limb:new T.CylinderGeometry(.39,.44,1.1,5),
  boot:new T.SphereGeometry(.5,6,4).scale(10,7,6).translate(1.6,.4,0),plate:new T.CylinderGeometry(.41,.54,1,6)
})
const mid=templates({
  cone:new T.ConeGeometry(.5,1,7),axle:new T.CylinderGeometry(.5,.5,1,6),
  ball:new T.SphereGeometry(.5,8,5),dome:new T.SphereGeometry(.5,12,6,0,Math.PI*2,0,Math.PI/2),
  tube:new T.CylinderGeometry(.5,.5,1,10),...anatomy(6,7)
})

export function workshop(scene,world=false,multiDraw=false,shadowMode=null){
 let far=false,medium=false,creature=false,groupIndex=0
 const cycles=[]
 // Matrices are consumed immediately by add(). Only one actor's hierarchy is live.
 const groups=[],rodDelta=new T.Vector3(),rodRotation=new T.Quaternion(),localGrip=new T.Matrix4()
 const position=new T.Vector3()
 const pools={},batches=[],matrix=new T.Matrix4(),v=new T.Vector3(),q=new T.Quaternion(),size=new T.Vector3(),angles=new T.Euler()
 const material=new T.MeshStandardMaterial({roughness:.52,metalness:.20})
 const leather=new T.MeshStandardMaterial({roughness:.87,metalness:.02,vertexColors:true})
 const light=new T.MeshBasicMaterial()
 function begin(){for(const mesh of batches)mesh.count=0}
 function finish(){
  multi?.finish()
  for(const mesh of batches){
   uploadVisible(mesh,mesh.userData.tintChanged)
   mesh.userData.tintChanged=false
  }
 }
 // Colors are immutable palette entries. Reuse the uploaded values even as
 // the animation changes joint matrices and the visible prefix shrinks.
 function tint(mesh,color){
  const data=mesh.userData
  if(data.palette[mesh.count]===color)return
  data.palette[mesh.count]=color
  mesh.setColorAt(mesh.count,color)
  data.tintChanged=true
 }
 function batch(key,shape,mat){
  let mesh=pools[key]
  if(mesh&&mesh.count<mesh.instanceMatrix.count)return mesh
  const old=mesh
  const capacity=old?old.count*2:(mat===solid?16:128)
  mesh=pools[key]=new T.InstancedMesh(shape,mat,capacity)
  mesh.userData.palette=old?.userData.palette??[]
  mesh.userData.tintChanged=true
  mesh.castShadow=mesh.receiveShadow=world&&mat!==light
  mesh.frustumCulled=mesh.matrixAutoUpdate=false;mesh.count=0;scene.add(mesh)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  if(old){
   mesh.instanceMatrix.array.set(old.instanceMatrix.array)
   if(old.instanceColor){
    mesh.setColorAt(0,white)
    mesh.instanceColor.array.set(old.instanceColor.array)
   }
   mesh.count=old.count;batches[batches.indexOf(old)]=mesh
   scene.remove(old);old.dispose()
  }else batches.push(mesh)
  return mesh
 }
 let flag
 const hitFlag=new T.Color(1,1,0)
 const cloak=new T.Color(0,1,0),white=new T.Color(),zero=new T.Color(0),inverse=new T.Matrix4()
 const solid=rigidMaterial(material)
 for(const mat of [material,leather,solid])shadowBudget(mat,shadowMode)
 const multi=multiDraw?rigidBatch(scene,solid):null
 const parts=new Map()
 // Each rigid assembly shares one transform. Keep luminous surfaces in their original material.
 function rigid(key,frame,build){
  let part=parts.get(key)
  if(part===undefined){
   inverse.copy(frame).invert()
   baking=[]
   try{
    build()
    const shape=bakeAssembly(baking)
    part=multi?multi.register(shape):shape
    parts.set(key,part)
   }finally{baking=null}
  }
  if(multi)return multi.place(part,frame,flag)
  const mesh=batch(key,part,solid)
  tint(mesh,flag)
  mesh.setMatrixAt(mesh.count++,frame)
 }
 let baking=null
 function add(parent,type,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const simple=far?low[type]:medium&&mid[type]
  const lit=color===ivory||color===amber||color===0x48dcff||color===0x4bcbf0||color===0xff6945||color===0xff4c38
  if(creature)color=lit?0xff4c38:imperionColor(color)
  // Tiny wheel bolts, tubing and moving joints do not need the
  // tessellation of a cockpit. Baked pieces share their parent's draw.
  let shape=simple||geometry[type]
  if(lit&&type==='box')shape=lampBox
  if(type==='boltHead')shape=boltHead
  if(type==='hub')shape=rings[far?0:medium?(w<=12?0:2):w<=12?1:3]
  if(type==='ball'){
   if(!baking){
    // Preserve animated light cores and large creature joints at inspection scale.
    if(far)shape=bolt
    // Keep charge pulses on one mesh across their full animation.
    else if(creature)shape=lit?(medium?low.ball:mid.ball):jointBall
    else shape=medium?bolt:jointBall
   }else{
    const diameter=Math.max(w,h,d)
    if(diameter<=3||(far&&diameter<=24))shape=bolt
    else if(diameter<=9&&!far)shape=medium?bolt:jointBall
    else if(diameter<=30&&!far)shape=medium?jointBall:compactBall
    else if(creature&&diameter<=50&&!far&&!medium)shape=compactBall
   }
  }else if(type==='tube'){
   // Sub-pixel struts never need the resolution of a cockpit or a road wheel.
   if((far&&(!baking||w<=12))||(baking&&w<=3))shape=pin
   else if(!baking)shape=far||medium?low.tube:geometry.axle
   else if(w<=4||medium&&w<=12)shape=low.tube
   else if(w<=12&&!far)shape=geometry.axle
  }
  if(!colors.has(color))colors.set(color,new T.Color(color))
  if(typeof rx==='number')q.setFromEuler(angles.set(rx,ry,rz,'YXZ'))
  else q.copy(rx)
  matrix.compose(v.set(x,y,z),q,size.set(w,h,d)).premultiply(parent)
  if(baking){
   const part=assemblyPart(shape,matrix.premultiply(inverse),colors.get(color),lit,color)
   if((type==='box'||type==='tube'||type==='axle'||type==='plate'||type==='ball'||type==='hub')&&Math.abs(matrix.determinant())>1e-8){
    // Inverse transforms are only needed during the first bake. The back
    // of an open hub sits flush against a larger closed wheel.
    part.cover={inverse:matrix.clone().invert(),type,radius:coverRadius(shape,type)}
   }
   baking.push(part)
   return
  }
  // Key by the selected geometry so a reduced limb cannot poison another LOD.
  const key=shape.id*2+Number(lit)
  const mesh=batch(key,shape,type==='boot'&&!far?leather:lit?light:material)
  tint(mesh,colors.get(color))
  mesh.setMatrixAt(mesh.count++,matrix)
 }
 function group(parent,x,y,z,yaw=0,tilt=0,roll=0){
  const out=groups[groupIndex]??=new T.Matrix4()
  groupIndex++
  return out.makeRotationFromEuler(angles.set(roll,yaw,tilt,'YXZ')).setPosition(x,y,z).premultiply(parent)
 }
 function marchMesh(padded=false){
  const tier=padded?1:0
  let march=cycles[tier]
  if(!march){
   march=cycles[tier]=marchCycle(low,material,dark,padded?bolt:null)
   shadowBudget(march.surface,shadowMode)
  }
  const mesh=batch('march'+tier,march.geometry,march.surface)
  mesh.customDepthMaterial=march.depth
  if(!mesh.instanceColor){
   mesh.setColorAt(0,white)
   mesh.instanceColor.setUsage(T.DynamicDrawUsage)
  }
  if(!mesh.count)mesh.visible=false
  return mesh
 }
 const kits=new WeakMap()
 function kit(m){
  let tools=kits.get(m)
  if(tools)return tools
  tools={
   box:(c,x,y,z,w,h,d,a,b,r)=>add(m,'box',c,x,y,z,w,h,d,a,b,r),
   ball:(c,x,y,z,w,h,d,a,b,r)=>add(m,'ball',c,x,y,z,w,h,d,a,b,r),
   axle:(c,x,y,z,d,w)=>add(m,'axle',c,x,y,z,d,w,d,Math.PI/2),
   wing:(c,x,y,s,w,d)=>add(m,'wing',c,x,y,0,w,1,d,s<0?Math.PI:0),
   tube:(...a)=>add(m,'tube',...a),plate:(...a)=>add(m,'plate',...a),
   rod:(color,a,b,r,type='tube')=>{
    const delta=rodDelta.set(b[0]-a[0],b[1]-a[1],b[2]-a[2])
    const len=delta.length()
    add(m,type,color,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,len,r,rodRotation.setFromUnitVectors(up,delta.normalize()))
   },
   rodXYZ:(color,ax,ay,az,bx,by,bz,r,type='tube')=>{
    const delta=rodDelta.set(bx-ax,by-ay,bz-az)
    const len=delta.length()
    add(m,type,color,(ax+bx)/2,(ay+by)/2,(az+bz)/2,r,len,r,rodRotation.setFromUnitVectors(up,delta.normalize()))
   }
  }
  kits.set(m,tools)
  return tools
 }
 const rigScratch={hip:0,prone:0,h:0,length:0,brace:0}
 const legScratch={foot:[0,0,0],knee:[0,0,0],ankle:[0,0,0],roll:0}
 const shoulderScratch=[0,0,0],neckScratch=[0,0,0],handScratch=[0,0,0],startScratch=[0,0,0],elbowScratch=[0,0,0],bipodScratch=[0,0,0]
 const armOrigin=[0,0],armTarget=[0,0],armJoint=[0,0]
 let curU,curK,curLod,curSmall,curKick,curTeam,curMark,curArmor
 function helmet(parent,x,y,z,scale=1){
  const head=group(parent,x,y,z)
  head.scale(size.setScalar(scale))
  rigid('helmet'+curLod,head,()=>{
   const {box,ball,tube}=kit(head)
   ball(dark,0,0,0,22,23,22)
   if(far){
    // Helmet and visor stay distinct even on the smallest silhouettes.
    add(head,'dome',curArmor,-1,5,0,30,26,29)
    tube(curMark,0,5,0,33,4,31)
    box(glass,11,0,0,4,7,18)
    if(!curSmall)box(0x80cee0,13,2,0,1,2,15)
    return
   }
   box(black,8,1,0,7,8,19);box(glass,11,1,0,3,6,17)
   box(0x80cee0,12.6,2,0,1,1.4,15)
   add(head,'dome',curArmor,-1,5,0,30,26,29)
   tube(curTeam,-1,6,0,30,5,29)
   tube(black,.4,4,0,33,2.6,31)
   tube(curMark,-1,7,0,30.5,3.4,29.6)
   tube(curArmor,-1,9,0,29.6,1.3,28.6)
   if(medium)return
   box(curArmor,-9,14,0,9,4,14)
   box(black,1,15,0,11,3,8);box(curMark,3,17,0,6,1,4)
   box(black,10,-6,0,5,5,12)
   for(let i=-1;i<=1;i++)box(metal,12.6,-6,i*3,1,3,1.1)
   box(metal,13,10,0,4,6,6);box(dark,15,10,0,2,3,4)
   for(const s of [-1,1]){
    box(curArmor,-4,0,s*11,10,11,5);box(metal,-4,0,s*13,7,8,2)
    box(curMark,-4,1,s*14,5,2,1)
    box(dark,-3,10,s*12.6,12,2.8,2)
    for(let j=0;j<3;j++)box(rim,-7+j*4,10,s*13.7,1.2,1.3,.6)
   }
  })
 }
 function gun(m,L,heavy=false){
  const {box,rod,rodXYZ}=kit(m)
  const k=curK,kick=curKick
  const end=L-kick*(heavy?11:3)
  if(curU.world&&k>=11)curU.tip=position.set(end,0,0).applyMatrix4(m).toArray(curU.tipBuffer??=[])
  if(curSmall){
   const launcher=k===9||k===15
   const start=launcher?-19:k<=8?-14:0
   box(launcher?olive:dark,(start+end)/2,0,0,end-start,launcher?10:heavy?8:5,launcher?10:heavy?8:5)
   box(launcher?curMark:metal,end-4,0,0,7,launcher?12:heavy?10:6,launcher?12:heavy?10:6)
  }else if(heavy){
   rodXYZ(metal,0,0,0,end,0,0,7)
   rodXYZ(dark,14,0,0,22,0,0,10);rodXYZ(dark,31,0,0,39,0,0,10);rodXYZ(dark,end-9,0,0,end-1,0,0,10)
   rodXYZ(black,end,0,0,end+.7,0,0,5)
  }else if(k===9||k===15){
   if(k===9)rodXYZ(olive,-17,0,0,end-7,0,0,9)
   rodXYZ(dark,-18,0,0,-14,0,0,11);rodXYZ(dark,7,0,0,11,0,0,11);rodXYZ(dark,end-11,0,0,end-7,0,0,11)
   if(k===15){
    rodXYZ(curArmor,-22,0,0,end,0,0,10)
    rodXYZ(curMark,end-6,0,0,end-3,0,0,10.7)
    box(dark,7,7,0,10,5,7);box(curMark,12,7,0,1,3,5)
   }else rodXYZ(0x929451,end-7,0,0,end+3,0,0,11,'cone')
   if(kick>.15)rodXYZ(amber,-41,0,0,-41-34*kick,0,0,11,'cone')
  }else{
   rigid('receiver'+((k>=6&&k<=8)||k===11?k:0)+curLod,m,()=>{
    if(k>=6&&k<=8){
     if(far)box(black,-7,0,0,15,7,5)
     else{
      box(black,-12,-1,0,3,10,5)
      box(curArmor,-7,0,0,10,5,4)
      box(black,0,-5,0,3.5,9,4,0,0,-.2)
     }
    }
    box(black,2,0,0,22,6,5);box(metal,5,2,0,19,2,5.4)
    if(!far)box(dark,-8,-1,0,8,8,4)
    box(black,3,-6,0,5,9,4,0,0,.22)
    if(k===6||k===8){
     box(metal,17,0,0,13,5,5)
     if(!far)for(let j=0;j<4;j++)box(black,12+j*3,0,0,1.5,5.4,5.5)
     box(black,6,5,0,6,4,4);box(glass,9,5,0,1,3,3)
     if(!far)box(dark,23,2,0,2,6,2)
    }
    if(k===7){rod(black,[-1,6,0],[16,6,0],6);rod(0x62bed7,[16,6,0],[17,6,0],5)}
    if(k===8||k===11){box(olive,6,-5,4,11,10,9);if(!far)for(let i=0;i<5;i++)box(0xd9a24b,i*2+1,1,7,1.4,4,2)}
   })
   rodXYZ(dark,8,0,0,end,0,0,3)
   rodXYZ(black,end-6,0,0,end,0,0,4.6)
  }
  if(kick>.12){
   rodXYZ(amber,end,0,0,end+29*kick,0,0,15*kick,'cone')
   rodXYZ(ivory,end+1,0,0,end+20*kick,0,0,9*kick,'cone')
  }
 }
 function model(u,time,root,icon=false){
  groupIndex=0
  creature=!!invaderModels[u.k]
  far=world&&u.distant
  medium=world&&!far&&u.medium
  const small=far&&u.small
  const lod=small?'Small':far?'Far':medium?'Mid':'Near'
  flag=u.t?(u.hit?hitFlag:white):u.cloaked?cloak:zero
  const {k}=u,p=u.phase||0,g=u.gait||0,kick=(u.flash||0)/.13
  const [team,mark,armor]=u.t?red:blue
  const yaw=u.yaw??(u.heading||0)*Math.PI/4
  const aim=u.world?(u.direction??yaw):(u.barrel==null?yaw:Math.atan2(Math.sin(u.barrel)/.42,Math.cos(u.barrel)))
  const driving=g&&!icon&&k>=11&&k<=14&&k!==13&&u.spec?.hull!=='hover'
  const road=driving?Math.sin(p*1.7):0
  const body=driving?group(root,0,.68*road,0,-yaw,(u.pitchBody||0)+road*.009,
   (u.bankBody||0)+Math.sin(p*.91)*.012):group(root,0,0,0,-yaw)
  if(u.spec?.hull)return fleetModel(u,time,body,kit,rigid,group,position,yaw,aim,kick)
  if(invaderModels[k])return invaderModels[k](u,time,body,kit,rigid,group,position,small?'Far':lod,kick,icon)
  const {hip,prone,h,length,brace}=rig(u,icon,rigScratch)
  const {box,ball,tube,rod,rodXYZ,plate}=kit(body)
  curU=u;curK=k;curLod=lod;curSmall=small;curKick=kick;curTeam=team;curMark=mark;curArmor=armor
  if(k<11||k===15){
   const rocket=k===9||k===15,shield=k===10
   const ready=u.ready??1,carry=(1-ready)*(1-prone)
   const breath=.38*Math.sin(time*2.6+(u.breath||0))*(1-g)
   const lean=prone*20+3.2+g*2.8+brace*(rocket?1.3:shield?3.4:k===7?4.8:2.6)-kick*1.35
   const level=hip+5+breath,step=g*Math.sin(p)
   const sway=step*1.25
   const twist=step*.09-(shield?.18:rocket?.055:.14)*(1-prone)+Math.max(-.1,Math.min(.1,(u.turn||0)*.018))
   const reachX=9*Math.sin(twist),reachZ=9*Math.cos(twist)
   const sy=level+Math.sqrt(Math.max(1,23*23-lean*lean))-prone*14
   const shoulder=shoulderScratch
   shoulder[0]=lean+reachX;shoulder[1]=sy;shoulder[2]=reachZ+sway
   const torso=group(body,0,level,sway,twist,-Math.atan2(lean,sy-level),-.035*step)
   const vest=kit(torso)
   rigid('vest'+lod,torso,()=>{
    vest.plate(dark,0,10,0,16,26,22);vest.box(armor,2,13,0,11,18,20)
    vest.box(team,-7,12,0,6,18,17);vest.box(black,0,2,0,17,4,21)
    if(!u.distant){
     vest.box(dark,-10,14,0,9,20,16)
     vest.box(armor,-14,14,0,3,15,14)
     vest.box(mark,-16,17,0,1,3,9)
     vest.box(black,-10,27,-6,1,15,1)
     for(const side of [-1,1])vest.box(rim,-12,13,side*6,6,2,2)
    }
    if(!far)for(let j=-1;j<=1;j++)vest.box(olive,8,9,j*5.4,4,8,5)
    if(!small)for(const s of [-1,1]){
     if(!far)vest.box(metal,4,18,s*7,6,4,4)
     vest.box(olive,0,1,s*10,7,8,5)
     if(!far)vest.box(dark,0,3,s*10,7.3,1.5,5.4)
    }
   })
   const reload=u.reload?Math.sin(Math.PI*u.reload/u.reloadTime):0
   const tilt=(u.elevation||0)-reload*.38+(rocket?.06:shield?-.12:k===8?-.26:-.32)*carry
    +kick*(rocket?.016:k===7?.055:.032)+step*.025*carry
   const stock=group(body,...shoulder,yaw-aim,tilt)
   const offset=rocket?9:shield?18:13
   const weapon=group(stock,offset,rocket?7.4:1,0)
   const gunKit=kit(weapon)
   const local=localGrip.copy(body).invert().multiply(weapon)
   const grip=(x,y,z,out=handScratch)=>{position.set(x,y,z).applyMatrix4(local);out[0]=position.x;out[1]=position.y;out[2]=position.z;return out}
   const neck=neckScratch
   neck[0]=lean+2+prone*5+brace;neck[1]=sy+5;neck[2]=sway+(rocket?-2:brace*1.8)
   rodXYZ(dark,lean-1,sy-3,sway,neck[0],neck[1],neck[2],8.1,'limb')
   if(!far)ball(armor,lean,sy-1,sway,12,7,17)
   if(!far)ball(dark,lean+1,sy+1,sway,10,5.4,11)
   const head=group(body,neck[0]+1,sy+(rocket?12:10.7)-brace*1.5,neck[2],yaw-aim,tilt*.28-brace*.08,rocket?-.08:.09*ready)
   helmet(head,0,0,0,.49)
   const barrel=length-offset
   if(rocket)rigid('launcherStock'+k+lod,weapon,()=>{
    gunKit.rod(k===15?metal:olive,[-38,0,0],[0,0,0],9)
    gunKit.rod(dark,[-41,0,0],[-35,0,0],14)
    gunKit.box(black,-9,-6,0,13,3,9)
    gunKit.box(black,2,-8,0,4,10,4)
    gunKit.box(metal,3,4,-5,7,6,4)
   })
   gun(weapon,barrel)
   if(u.world){
    const tip=position.set(barrel-(rocket?0:3*kick),0,0).applyMatrix4(weapon)
    u.tip=tip.toArray(u.tipBuffer??=[])
   }
   const walking=far&&g===1&&!prone&&!u.stance&&!icon
   if(walking){
    const mesh=marchMesh(!small)
    mesh.instanceColor.setXYZ(mesh.count,(p/(2*Math.PI))%1,u.t?1:0,0)
    mesh.userData.tintChanged=true
    mesh.setMatrixAt(mesh.count++,body)
   }
   for(let si=0;si<2;si++){
    const s=si?1:-1
    if(!walking){
     const {foot,knee,ankle,roll}=legPose(s,p,g,prone,level,brace,u.kneel,legScratch)
     rodXYZ(armor,0,level,s*5,knee[0],knee[1],knee[2],8.8,'limb')
     rodXYZ(dark,knee[0],knee[1],knee[2],ankle[0],ankle[1],ankle[2],7.25,'limb')
     if(!small)ball(armor,0,level,s*5,9,9,8)
     if(!small){
      // Align the kneecap with the angle bisector of the thigh and shin.
      const flex=(Math.atan2(knee[0],level-knee[1])+Math.atan2(ankle[0]-knee[0],knee[1]-ankle[1]))*.5
      const pad=kit(group(body,knee[0],knee[1],knee[2],0,flex))
      pad.ball(dark,0,0,0,6.9,7,6.3)
      pad.ball(0x394758,2.3,.05,0,3.8,6.6,5.9)
     }
     const shoe=group(body,foot[0],foot[1],foot[2],0,roll)
     add(shoe,'boot',far?dark:0xffffff,0,0,0,1,1,1)
    }
    let hand
    if(shield&&s<0){hand=handScratch;hand[0]=21;hand[1]=sy-13;hand[2]=-7}
    else if(s>0)hand=grip(1,rocket?-10:-6,0)
    else hand=grip(rocket?12:(k===7?13:10)-reload*9,(rocket?-6:-3)-reload*6,-2)
    let start
    if(s>0)start=shoulder
    else{start=startScratch;start[0]=lean-reachX;start[1]=sy;start[2]=sway-reachZ}
    const dx=hand[0]-start[0],dz=hand[2]-start[2]
    const span=Math.hypot(dx,dz)||1
    armTarget[0]=span;armTarget[1]=hand[1]-sy
    joint(armOrigin,armTarget,15,-1,armJoint)
    const reach=armJoint[0],drop=armJoint[1]
    const elbow=elbowScratch
    elbow[0]=start[0]+dx*reach/span;elbow[1]=sy+drop;elbow[2]=start[2]+dz*reach/span+s*(1.6+brace*1.2)
    if(!small)ball(dark,elbow[0],elbow[1],elbow[2],7.6,7.6,7.6)
    rodXYZ(armor,start[0],start[1],start[2],elbow[0],elbow[1],elbow[2],7.2,'limb')
    rodXYZ(dark,elbow[0],elbow[1],elbow[2],hand[0],hand[1],hand[2],6.5,'limb')
    ball(team,start[0],start[1],start[2],8.4,8.7,8.4)
    if(!small)ball(black,hand[0],hand[1],hand[2],6.8,7.6,6.8)
    if(!u.distant&&(!shield||s>0)){
     const fingers=group(body,hand[0],hand[1]+1,hand[2]+s*2.8)
     rigid('fingers',fingers,()=>{
      for(let j=-1;j<=1;j++)add(fingers,'box',metal,j*1.45,0,0,1.2,3,1.4)
     })
    }
    if(k===8&&u.stance>.5){
     const bp=grip(14,0,0,bipodScratch)
     rodXYZ(metal,bp[0],bp[1],bp[2],lean+30,1,s*9,2)
    }
   }
   if(shield){
    rigid('shield'+lod,body,()=>{
     box(dark,23,34,-5,5,56,31,0,0,.08);box(team,26,32,-5,2,47,27,0,0,.08)
     box(black,26,49,-5,4,10,25);box(rim,28,49,-5,2,5,21);box(mark,28,18,-5,3,4,26)
    })
   }
   return
  }
  if(k===16){
   const pitch=u.pitch??0,bank=u.bank??0
   const plane=group(body,0,icon?49:u.alt??480,0,0,pitch,bank)
   rigid('jet'+lod,plane,()=>{
    const jet=kit(plane)
    jet.ball(armor,0,0,0,150,25,37)
    jet.rod(rim,[46,0,0],[93,0,0],21,'cone')
    jet.ball(glass,29,10,0,53,18,19)
    jet.rod(0x8bbbd0,[23,19,0],[43,16,0],2)
    jet.rod(team,[-56,11,0],[6,12,0],6)
    for(const s of [-1,1]){
     const wing=group(plane,0,0,0,0,0,s<0?Math.PI:0)
     add(wing,'wing',armor,0,0,0,1,1,1)
     add(wing,'wing',team,-56,4*s,0,.46,.72,.61)
     jet.box(team,-28,0,s*64,17,4,21,0,s*-.42)
     if(!u.distant){
      jet.rod(ivory,[-27,-6,s*46],[12,-6,s*46],5)
      jet.rod(amber,[12,-6,s*46],[20,-6,s*46],5,'cone')
      jet.box(s>0?0x62ffbb:0xff453a,-33,3,s*73,5,3,4)
     }
     jet.box(mark,-35,0,s*74,15,4.6,5)
     jet.rod(metal,[-66,0,s*11],[28,0,s*11],16)
     jet.rod(black,[-72,0,s*11],[-60,0,s*11],15)
     jet.rod(ivory,[-73,0,s*11],[-84,0,s*11],6,'cone')
     jet.box(armor,-56,15,s*18,19,34,4,s*.37,0,.43)
     jet.box(mark,-61,27,s*23,18,4,4.4,s*.37,0,.43)
     jet.rod(rim,[-31,-6,s*46],[7,-6,s*46],4)
     jet.rod(black,[6,-6,s*46],[14,-6,s*46],4,'cone')
    }
   })
   const exhaust=group(plane,-72,0,0)
   exhaust.scale(size.set(20+6*Math.sin(time*34),1,1))
   rigid('exhaust'+(far?'Far':lod),exhaust,()=>{
    const nozzle=kit(exhaust)
    for(const s of [-1,1])nozzle.rod(amber,[0,0,s*11],[-1,0,s*11],11,'cone')
   })
   if(u.world)u.tip=position.set(64,-5,0).applyMatrix4(plane).toArray(u.tipBuffer??=[])
   if(kick>.1)kit(plane).rod(amber,[64,-5,0],[64+30*kick,-5,0],8,'cone')
   return
  }
  if(k===13){
   const hull=group(body,0,h,0,0,u.pitch??(-g*.075),u.bank??0),b=kit(hull)
   rigid('helicopter'+lod,hull,()=>{
    b.ball(armor,0,0,0,99,46,44);b.ball(team,-12,9,0,66,37,42)
    b.ball(glass,23,6,0,54,37,43)
    b.rod(armor,[-24,3,0],[-95,13,0],18,'taper')
    b.box(team,-88,22,0,13,36,5,0,0,.37);b.box(mark,-93,37,0,13,5,5.5)
    b.box(armor,-76,14,0,15,4,39)
    function canopy(a,beta){
     return [23+27.2*Math.cos(a)*Math.cos(beta),6+18.8*Math.sin(a),21.9*Math.cos(a)*Math.sin(beta)]
    }
    if(!far)for(let j=0;j<9;j+=medium?2:1){
     const a=j*.21-.22,step=medium&&j<8?2:1
     b.rod(metal,canopy(a,0),canopy(a+.21*step,0),2.1)
     for(const s of [-1,1]){
      b.rod(armor,canopy(a,s*1.23),canopy(a+.21*step,s*1.23),2.8)
      b.rod(dark,canopy(-.22,s*j*.18),canopy(-.22,s*(j+step)*.18),2)
     }
    }
    b.ball(dark,39,-10,0,17,16,17);b.ball(ivory,46,-11,0,5,6,6)
    for(const s of [-1,1]){
     if(!far)b.rod(0x71afc1,canopy(.42,s*.72),canopy(.69,s*.74),1.5)
     b.rod(team,[0,0,s*21],[34,-3,s*19],4)
     b.box(armor,-9,0,s*29,21,4,33)
     b.rod(metal,[-25,-4,s*40],[11,-4,s*40],13)
     b.rod(black,[11,-4,s*40],[12,-4,s*40],10)
     b.rod(dark,[-33,16,s*13],[-7,16,s*13],14)
     b.rod(black,[-35,16,s*13],[-33,16,s*13],10)
     b.rod(black,[-32,-27,s*17],[36,-27,s*17],4)
     b.rod(black,[36,-27,s*17],[43,-22,s*17],4)
     for(const x of [-18,20])b.rod(metal,[x,-9,s*9],[x,-27,s*17],3)
     if(!far&&!medium)for(let j=0;j<6;j++){
      const a=j*Math.PI/3,y=-4+3.4*Math.sin(a),z=s*40+3.4*Math.cos(a)
      b.rod(rim,[12,y,z],[13,y,z],2.3)
     }
     b.box(mark,-12,8,s*22,16,4,3)
    }
    b.tube(metal,0,30,0,7,19,7);b.tube(dark,0,38,0,15,5,15)
   })
   const blades=group(hull,0,39,0,time*24),fan=group(hull,-89,24,6,0,time*36)
   rigid('rotor',blades,()=>{
    const rotor=kit(blades)
    for(const s of [-1,1]){
     rotor.box(black,s*49,0,0,91,2,7);rotor.box(amber,s*91,0,0,6,2.8,7)
     rotor.box(black,0,0,s*49,7,2,91);rotor.box(amber,0,0,s*91,7.5,2.8,6)
    }
   })
   rigid('tail',fan,()=>{
    const tail=kit(fan)
    tail.box(dark,0,0,0,32,4,2);tail.box(dark,0,0,0,4,32,2)
   })
   gun(group(hull,0,-17,0,yaw-aim,u.elevation||0),length)
   return
  }
  const tank=k===12
  // Opposite wheels rotate together. Their mounts share a single matrix.
  function axlePair(x,r){
   const axis=group(body,x,r,0,0,-p)
   rigid('pair'+r+(far?'Far':lod),axis,()=>{
    for(const s of [-1,1])wheel(group(axis,0,0,s*(tank?28:24)),s,r)
   })
  }
  function wheel(m,s,r){
    const hub=kit(m)
    hub.rod(black,[0,0,-7],[0,0,7],r*2)
    hub.rod(metal,[0,0,s*7],[0,0,s*8],r*1.42,'hub')
    if(far)return
    hub.rod(armor,[0,0,s*8],[0,0,s*9],r*.95,'hub')
    hub.rod(rim,[0,0,s*9],[0,0,s*10],r*.42,'hub')
    if(medium)return
    for(let i=0;i<(tank?4:12);i++){
     const a=i*Math.PI/(tank?2:6)
     if(!tank)hub.box(dark,r*Math.cos(a),r*Math.sin(a),0,2,5,14,0,0,a)
     if(tank||i%2===0)add(m,'boltHead',rim,r*.54*Math.cos(a),r*.54*Math.sin(a),s*8,2,2,2,s*Math.PI/2)
    }
  }
  if(k===14){
   rigid('carrier'+lod,body,()=>{
    box(dark,0,21,0,124,16,53)
    plate(armor,0,34,0,143,27,74)
    box(armor,53,32,0,17,21,54,0,0,-.56)
    box(team,0,44,0,96,7,57)
    for(const s of [-1,1]){
     box(metal,0,30,s*32,122,5,14)
     if(far)box(armor,0,38,s*31,99,13,6)
     else for(let i=-2;i<=2;i++)box(armor,i*20,38,s*31,19,13,6)
     box(mark,0,38,s*34.5,14,5,1)
     box(ivory,61,32,s*22,5,6,9)
     box(glass,41,48,s*13,9,6,16)
    }
    for(let i=0;i<6;i++)box(dark,-45+i*3,48,0,1.8,2,35)
    rod(black,[-40,45,21],[-46,85,21],1.4)
   })
   for(const x of [-46,-16,16,46])axlePair(x,14)
   const ring=group(body,-4,52,0,yaw-aim),turret=kit(ring)
   rigid('carrierTurret'+lod,ring,()=>{
    turret.plate(dark,0,0,0,46,9,39);turret.plate(armor,0,9,0,45,14,36)
    turret.box(team,0,16,0,26,4,26);turret.box(glass,9,20,4,8,6,10)
   })
   gun(group(ring,6,10,0,0,u.elevation||0),49)
   return
  }
  if(tank){
   rigid('tank'+lod,body,()=>{
    plate(armor,0,22,0,119,21,74)
    box(armor,50,21,0,16,18,46,0,0,-.36)
    box(dark,58,17,0,4,5,43,0,0,-.36)
    for(const s of [-1,1]){
     if(!far)for(let j=0;j<5;j++){
      const a=(j-2)*.59
      box(metal,45*s+11.5*s*Math.cos(a),12+11.5*Math.sin(a),s*28,3,6,16,0,0,a*s)
      box(metal,-45*s-11.5*s*Math.cos(a),12+11.5*Math.sin(a),s*28,3,6,16,0,0,-a*s)
     }
     if(!far)for(let j=-3;j<=3;j++)box(rim,j*15,28,s*38.8,2,2,1)
     box(dark,33,35,s*19,22,2,10)
     if(!far)for(let j=0;j<4;j++)box(metal,26+j*4,36,s*19,2,2,9)
    }
    box(team,-2,31,0,104,7,59)
    for(const s of [-1,1]){
     box(dark,0,13,s*28,96,22,15)
     if(far)box(armor,0,24,s*36,104,13,5)
     else for(let j=-3;j<=3;j++)box(j===1?team:armor,j*15,24,s*36,14,13,5,0,0,.04)
     box(mark,15,24,s*39,10,5,1)
     box(ivory,52,32,s*24,5,4,8)
    }
    if(!far)for(let i=0;i<6;i++)box(black,-49+3*i,35,0,1.8,2,36)
   })
   if(!small)for(let j=-3;j<=3;j++)axlePair(j*15,10)
   if(!far){
    const belt=group(body,(p*12/(2*Math.PI)%1)*7.5,0,0)
    rigid('tracks',belt,()=>{
     const track=kit(belt)
     for(const s of [-1,1])for(let j=0;j<14;j++)track.box(metal,-51+j*7.5,1,s*28,6,3,17)
    })
   }
   const mount=group(body,0,43,0,yaw-aim,u.elevation||0),b=kit(mount)
   rigid('tankTurret'+lod,mount,()=>{
    b.plate(dark,-4,-7,0,60,6,51);b.plate(armor,-4,1,0,77,17,57)
    b.plate(team,-6,9,0,59,3,43);b.tube(dark,-14,12,-6,21,5,21)
    b.tube(metal,-14,15,-6,17,2,17);b.box(metal,8,13,9,12,7,11)
    b.box(glass,14,14,9,2,5,9)
    b.rod(dark,[-28,5,-14],[-31,40,-14],1.6)
    for(const s of [-1,1]){
     b.box(mark,-6,2,s*26,15,5,2)
     if(!far)for(let i=0;i<3;i++)b.rod(metal,[10+i*5,1,s*21],[14+i*5,9,s*24],4)
    }
   })
   gun(mount,length,true)
  }else{
   rigid('jeep'+lod,body,()=>{
    box(dark,0,16,0,101,10,46);box(armor,21,26,0,55,17,48)
    box(team,32,34,0,32,7,47,0,0,-.08)
    box(glass,9,44,0,30,20,43);box(armor,9,55,0,34,5,48)
    box(black,49,27,0,3,15,31);box(metal,51,17,0,6,7,51)
    if(!far)for(let i=-3;i<=3;i++)box(rim,51,28,i*4,2,12,2)
    for(const s of [-1,1]){
     for(const x of [-32,32])box(metal,x,31,s*25,35,5,15)
     for(const x of [-5,9,21])box(armor,x,44,s*22,4,21,4)
     box(team,9,27,s*24,26,16,4);box(mark,9,27,s*26,13,4,1)
     box(ivory,49,31,s*19,4,7,8);box(amber,50,25,s*20,3,3,6)
     box(black,-48,26,s*17,4,14,9);box(0xeb4539,-50,29,s*17,2,5,7)
    }
    if(!far)for(const s of [-1,1]){
     rod(metal,[20,41,s*22],[18,45,s*30],2)
     box(black,18,46,s*30,4,7,6)
     box(dark,3,36,s*23,7,1.8,2)
     box(rim,18,49,s*21.7,2,8,1,0,0,-.5)
     box(black,32,38,s*14,12,2,4,0,0,-.08)
     box(dark,0,13,s*26,29,3,7)
     box(dark,24,45,s*10,2,1.6,18,.32)
    }
    box(armor,24,44,0,3,20,2)
    rod(black,[-51,30,-21],[-54,69,-21],1.6)
    rod(black,[-63,34,0],[-54,34,0],28);rod(rim,[-64,34,0],[-63,34,0],15)
    // Open rear bed with a standing gunner and independent pintle.
    box(black,-30,22,0,48,4,42)
    for(const s of [-1,1]){
     box(armor,-30,32,s*22,49,20,4)
     box(team,-30,42,s*22,50,3,5)
     box(mark,-30,35,s*24,12,4,1)
    }
    box(armor,-54,32,0,4,20,47)
    tube(metal,-24,45,0,5,46,5);tube(dark,-24,24,0,16,4,16)
   })
   axlePair(32,14);axlePair(-32,14)
   const mount=group(body,-24,68,0,yaw-aim)
   rigid('gunner'+lod,mount,()=>{
    const crew=kit(mount)
    crew.plate(armor,-11,-11,0,14,20,17)
    crew.box(team,-16,-10,0,6,16,14)
    for(const s of [-1,1]){
     if(!far){
      crew.rod(dark,[-11,-19,s*4],[-8,-30,s*6],6,'limb')
      crew.rod(armor,[-8,-30,s*6],[-11,-42,s*7],5,'limb')
      crew.box(black,-10,-42,s*7,9,4,6)
     }
     crew.ball(team,-10,-4,s*7,7,7,7)
     crew.rod(armor,[-10,-4,s*7],[-7,-12,s*10],5)
     crew.rod(dark,[-7,-12,s*10],[2,-3,s*4],5)
    }
   })
   helmet(mount,-10,6,0,.47)
   gun(group(mount,2,0,0,0,u.elevation||0),length)
  }
 }
 return {begin,model,finish,marchMesh}
}
