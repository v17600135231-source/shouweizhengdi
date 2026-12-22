import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,Vector3,DynamicDrawUsage} from 'three'
import {ellipseShadows} from '../battle/ellipseShadows.js'

test('soft shadows stretch away from the sun and stay on the receiving surface',()=>{
 const scene=new Scene(),s=ellipseShadows(scene,new Vector3(-1,1,0))
 const [trees,live]=scene.children
 s.terrain.add(0,0,0,30,87,.3)
 s.terrain.finish()
 const unit={x:0,y:0,k:6}
 s.actor(unit,100,false,1,1)
 s.actor({...unit,k:16,alt:500},0,true,1,1)
 s.finish()
 const {center,shape}=live.geometry.attributes
 assert.equal(live.geometry.instanceCount,2)
 assert.ok(center.getX(0)>0&&center.getX(1)>center.getX(0))
 assert.ok(center.getY(0)>100&&center.getY(1)<2)
 assert.ok(shape.getX(0)>shape.getY(0)&&shape.getZ(0)>shape.getZ(1))
 assert.equal(live.material.depthWrite,false)
 s.finish()
 assert.equal(live.visible,false)
 assert.ok(trees.visible)
})
test('large waves grow a shared buffer once and remove destroyed structures',()=>{
 const scene=new Scene(),s=ellipseShadows(scene,new Vector3(0,1,0))
 const live=scene.children[1]
 s.begin({core:{x:0,y:0,hp:1,lift:140},buildings:[{hp:0}]})
 for(let i=0;i<300;i++)s.actor({x:i,y:0,k:6},0,false,1,1)
 s.finish()
 const g=live.geometry
 assert.equal(g.instanceCount,302)
 assert.equal(g.attributes.center.getX(301),299)
 assert.equal(g.attributes.shape.getX(2),g.attributes.shape.getY(2))
 s.actor({x:1,y:2,k:6},0,false,1,1);s.finish()
 assert.equal(live.geometry,g)
 assert.equal(g.instanceCount,1)
})

test('each shadow uses one front-facing triangle enclosing the entire feather',()=>{
 const scene=new Scene()
 ellipseShadows(scene,new Vector3(-1,1,0))
 for(const {geometry:g} of scene.children){
  const p=g.attributes.position
  assert.equal(g.index,null)
  assert.equal(p.count,3)
  for(let i=0;i<3;i++){
   const j=(i+1)%3
   const dx=p.getX(j)-p.getX(i),dy=p.getY(j)-p.getY(i)
   const distance=(p.getX(i)*dy-p.getY(i)*dx)/Math.hypot(dx,dy)
   assert.ok(Math.abs(distance-1)<1e-6)
  }
 }
})

test('offscreen aircraft keep a continuous visible projection while crossing the frame',async()=>{
 const {battlefield}=await import('../battle/world.js')
 const {mid}=await import('../battle/map.js')
 const field={clientWidth:844,clientHeight:390}
 let layer
 const renderer={domElement:{width:844,height:390},shadowMap:{},render(scene){
  layer=scene.children.find(m=>m.geometry?.attributes.center?.usage===DynamicDrawUsage)
 }}
 const world=battlefield(field,{renderer,mobile:true,bufferScale:1,groundImage:{}})
 world.resize(844,390)
 world.view(0,.68,1500)
 const u={k:16,t:0,phase:0,yaw:0,alt:900,x:mid-520,y:450,gait:0}
 const combat={shots:[],events:[],time:0,targets:[]}
 let last
 for(let i=0;i<12;i++){
  u.x+=4
  world.render([u],[],i/60,combat)
  assert.ok(world.project(u.x,u.y,u.alt*.85)[1]<0)
  assert.equal(layer.geometry.instanceCount,1)
  const p=layer.geometry.attributes.center
  const [x,y]=world.project(p.getX(0),p.getZ(0),p.getY(0))
  assert.ok(x>0&&x<844&&y>0&&y<390)
  if(i)assert.ok(Math.abs(p.getX(0)-last-4)<.001)
  last=p.getX(0)
 }
})

test('strafe shadow stays attached without an altitude snap on target acquisition and loss',async()=>{
 const {patrol,launch}=await import('../mini/patrol.js')
 for(const hz of [30,60,120]){
  const f=launch({x:0,y:0},230,0,0)
  const scene=new Scene(),s=ellipseShadows(scene,new Vector3(-1,1,0))
  const unit={item:{role:'strafe'}}
  let prev
  for(let i=0;i<6*hz;i++){
   const active=i>=2*hz&&i<4*hz
   patrol(f,16,1/hz,active?{x:0,y:0,hp:1}:null,null,unit)
   s.actor({k:16,x:f.x/.17,y:f.y/.15,alt:f.alt},0,true,1,1)
   s.finish()
   const offset=scene.children[1].geometry.attributes.center.getX(0)-f.x/.17
   if(i>=2*hz)assert.ok(Math.abs(offset-prev)<=215*.85/hz+.001)
   if(i===4*hz-1)assert.ok(f.alt<211)
   prev=offset
  }
  assert.ok(f.alt>395)
 }
})

test('static shadows retain feather across screen edges and only repack on visibility changes',async()=>{
 const {shadowVisibility}=await import('../battle/visibility.js')
 const {Matrix4,Frustum}=await import('three')
 const scene=new Scene(),s=ellipseShadows(scene,new Vector3(0,1,0))
 s.terrain.add(35,0,0,20,40,.3)
 s.terrain.add(1500,0,0,30,20,.4)
 s.terrain.finish()
 const mesh=scene.children[0],cull=shadowVisibility(mesh)
 function pan(x){
  const m=new Matrix4().makeOrthographic(x-20,x+20,20,-20,-20,20)
  cull(new Frustum().setFromProjectionMatrix(m),m)
 }
 const {center,shape}=mesh.geometry.attributes
 pan(0)
 assert.equal(mesh.geometry.instanceCount,1)
 assert.equal(center.getX(0),35)
 const v=center.version
 pan(0);pan(1)
 assert.equal(center.version,v)
 pan(780)
 assert.equal(mesh.visible,false)
 pan(1500)
 assert.equal(mesh.geometry.instanceCount,1)
 assert.equal(center.getX(0),1500)
 assert.equal(shape.getX(0),30)
 pan(0)
 assert.equal(center.getX(0),35)
})
