import test from 'node:test'
import assert from 'node:assert/strict'
import {tacticalCamera} from '../battle/world.js'
import {fieldCamera,elevation} from '../mini/fieldCamera.js'
import {mid} from '../battle/map.js'

function setup(hz=60){
 const world=tacticalCamera()
 world.resize(840,420)
 const camera=fieldCamera(world)
 const step=()=>camera.update(1000/hz)
 const settle=()=>{
  for(let i=0;i<hz*2&&camera.moving;i++)step()
  assert.equal(camera.moving,false)
 }
 settle()
 return {world,camera,step,settle}
}
function near(a,b){assert.ok(Math.abs(a-b)<1e-4,a+' vs '+b)}

test('pan, pinch and twist keep the ground point under the fingers at different frame rates',()=>{
 for(const hz of [30,60,120]){
  const {world,camera,settle}=setup(hz)
  const point=world.ground(515,190)
  camera.begin(415,190,615,190,0)
  camera.move(280,105,600,345,16)
  settle()
  near(camera.range,1975)
  const [x,y]=world.project(...point)
  near(x,440);near(y,225)
  const [a,b]=world.ground(x,y)
  near(a,point[0]);near(b,point[1])
  camera.end(200);settle()
  camera.reset();settle()
  near(world.pose.x,mid);near(world.pose.z,0);near(camera.range,3950)
  near(world.base.position.x,mid)
 }
})
test('small touch jitter stays still, pinch limits drive pitch and edge stretch settles',()=>{
 const {world,camera,settle}=setup()
 camera.begin(300,210,500,210,0)
 camera.move(301,211,499,209,15)
 assert.equal(camera.moving,false)
 camera.move(390,210,410,210,25);settle()
 assert.equal(camera.range,7800)
 near(elevation(camera.range),65*Math.PI/180)
 camera.move(795,210,815,210,70);settle()
 assert.ok(world.pose.x<mid-1450&&world.pose.x>=mid-1570)
 camera.end(300);settle()
 near(Math.hypot(world.pose.x-mid,world.pose.z),1450)
 camera.reset();settle()
 for(let i=0;i<3;i++)camera.wheel(420,210,-400)
 settle()
 near(camera.range,1500);near(elevation(camera.range),25*Math.PI/180)
})
test('released pan coasts immediately and a fresh touch stops it',()=>{
 const {world,camera,step}=setup()
 camera.begin(300,200,500,200,0)
 camera.move(315,200,515,200,16);step()
 const start=world.pose.x
 camera.end(20);step()
 assert.ok(world.pose.x<start)
 camera.stop()
 const x=world.pose.x
 step();near(x,world.pose.x)
})
test('map jumps preserve zoom and orientation and reuse the cached viewport polygon',async()=>{
 const {minimap}=await import('../mini/minimap.js')
 const {camera,world,settle}=setup()
 camera.begin(340,200,500,200,0)
 camera.move(325,155,515,245,20)
 camera.end(30);settle()
 const heading=world.base.quaternion.clone(),range=camera.range
 let projections=0
 const view={radar:{units:[],revision:1,ground(x,y){projections++;return world.ground(x,y)}}}
 const c=new Proxy({},{get:()=>()=>{}})
 const map=minimap(),hit=map.draw(c,view,840,420)
 map.draw(c,view,840,420)
 assert.equal(projections,4)
 map.jump(camera,hit.x+hit.w/2+21,hit.y+hit.h/2-15)
 settle()
 near(world.pose.x,mid+700);near(world.pose.z,-500)
 near(camera.range,range);near(heading.angleTo(world.base.quaternion),0)
 view.radar.revision++
 map.draw(c,view,840,420)
 assert.equal(projections,8)
})

test('four-screen radar jumps reach the outer ring and reset to the compact limit',async()=>{
 const {minimap}=await import('../mini/minimap.js')
 const {camera,world,settle}=setup()
 camera.bounds(2900)
 const view={radar:{units:[],revision:1,extent:3200,ground:world.ground}}
 const c=new Proxy({},{get:()=>()=>{}})
 const map=minimap(),hit=map.draw(c,view,840,420)
 map.jump(camera,hit.x+84,hit.y+48);settle()
 near(world.pose.x,mid+2400)
 camera.bounds(1450);settle()
 near(world.pose.x,mid+1450)
})

test('minimap redraws static roads only on map or scale change',async()=>{
 const {minimap}=await import('../mini/minimap.js')
 let paints=0,images=0
 const ctx=new Proxy({clearRect(){paints++},drawImage(){images++}},{get:(o,k)=>o[k]??(()=>{})})
 const map=minimap(()=>({getContext:()=>ctx}))
 const radar={ground:()=>[mid,0],units:[],roads:[],revision:1}
 const draw=()=>map.draw(ctx,{radar},840,420)
 draw();radar.revision++;draw()
 assert.equal(paints,1)
 radar.roads=[{points:[[0,0],[1,1]]}];draw()
 radar.extent=3200;draw()
 assert.equal(paints,3)
 assert.equal(images,4)
})

test('capsule and minimap share a right edge and a ten-pixel gap across scales',async()=>{
 const {minimap,capsuleMap}=await import('../mini/minimap.js')
 const map=minimap(),c=new Proxy({},{get:()=>()=>{}})
 const view={radar:{units:[],ground:()=>[mid,0]}}
 for(const scale of [.8,1,1.4]){
  const menu={right:833,bottom:44}
  const position=capsuleMap(menu,47,3,scale)
  const hit=map.draw(c,view,800,420,null,position)
  near((hit.x+hit.w)*scale+47,menu.right)
  near(hit.y*scale+3,menu.bottom+10)
  map.jump({focus(x,z){near(x,mid);near(z,0)}},hit.x+48,hit.y+48)
 }
 const hit=map.draw(c,view,800,420)
 assert.equal(hit.y,9)
 assert.equal(hit.x+hit.w,787)
})

test('dragging the viewport holds its grab offset, clamps at the boundary and stays still on release',async()=>{
 const {minimap}=await import('../mini/minimap.js')
 const {camera,world,step,settle}=setup()
 camera.focus(mid+200,-100);settle()
 const map=minimap(),c=new Proxy({},{get:()=>()=>{}})
 const radar={units:[],extent:2400,ground:world.ground,revision:1}
 const hit=map.draw(c,{radar},840,420,null,{right:800,top:44})
 const touch={start:hit.x+58,top:hit.y+50}
 map.grab(camera,touch)
 assert.equal(map.drag(camera,touch,touch.start+2,touch.top+2),false)
 map.drag(camera,touch,touch.start+6,touch.top-4)
 map.drag(camera,touch,touch.start+8,touch.top-6)
 near(world.pose.x,mid+200)
 step()
 near(world.pose.x,mid+600);near(world.pose.z,-400)
 assert.equal(camera.moving,false)
 map.drag(camera,touch,-100,900);settle()
 near(Math.hypot(world.pose.x-mid,world.pose.z),1450)
 near(camera.range,3950)
 radar.extent=12000
 map.draw(c,{radar},840,420,null,{right:800,top:44})
 const outside={start:hit.x+90,top:hit.y+48}
 map.grab(camera,outside)
 map.drag(camera,outside,hit.x+51,hit.y+49);step()
 near(world.pose.x,mid+750);near(world.pose.z,250)
})
