import test from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,MeshStandardMaterial,Scene,Vector3} from 'three'
import {defenses} from '../mini/defenses/catalog.js'
import {defenseArt} from '../battle/defenseArt.js'
import {structureScale} from '../battle/defense.js'
import {structures} from '../battle/structures.js'
import {structureBuilder} from '../battle/structureGeometry.js'
import {defenseFaces} from '../battle/defenseGeometry.js'

test('contact faces disappear only between touching solids, not on painted outer faces',()=>{
 function triangles(y){
  const b=structureBuilder(defenseFaces)
  b.box(0,0,0,0,10,10,10)
  b.box(0xff0000,0,y,0,10,10,10)
  return b.finish().index.count/3
 }
 assert.equal(triangles(10),20)
 assert.equal(triangles(10.1),24)
 assert.equal(triangles(0),24)
 for(const diameter of [12,32]){
  const b=structureBuilder(defenseFaces)
  b.tube(0,0,0,0,diameter,18,diameter,Math.PI/2)
  const g=b.finish(),p=g.attributes.position
  assert.equal(g.index.count/3,diameter===12?28:44)
  for(let i=0;i<g.index.count;i+=3){
   const [a,b,c]=g.index.array.subarray(i,i+3)
   if(p.getX(a)!==p.getX(b)||p.getX(a)!==p.getX(c))continue
   const det=(p.getY(b)-p.getY(a))*(p.getZ(c)-p.getZ(a))-(p.getZ(b)-p.getZ(a))*(p.getY(c)-p.getY(a))
   assert.ok(det*p.getX(a)>0)
  }
 }
})

test('all 150 tower variants retain packed geometry and stay inside geometry budgets',()=>{
 const cache=new Map()
 let full=0,far=0,shadows=0
 const draw=defenseArt((key,g,mat,x,y,z,w,h,d)=>{
  const t=g.userData.ranges
  assert.ok(Math.abs(w-structureScale/128)<1e-12)
  assert.equal(h,w);assert.equal(d,w)
  assert.ok(t.far>0&&t.far<=t.full&&t.start+t.full===g.index.count)
  assert.ok(t.shadow>0&&t.shadow<=g.index.count)
  full+=t.full/3;far+=t.far/3;shadows+=t.shadow/3
 },new MeshStandardMaterial(),cache,new Set())
 for(let level=1;level<=5;level++){
  full=far=shadows=0
  for(const defense of defenses)draw({x:0,y:0,level,defense},0,1)
  assert.ok(full<=39500&&far<=35000&&shadows<=33000)
 }
 assert.equal(cache.size,98)
 let bytes=0
 for(const g of cache.values()){
  const {position,color}=g.attributes
  assert.ok(position.array instanceof Int16Array)
  assert.equal(new Set(g.index.array).size,position.count)
  assert.ok(g.index.array.every(i=>i<position.count))
  bytes+=position.array.byteLength+color.array.byteLength+g.index.array.byteLength
 }
 assert.ok(bytes<620000)
})

test('near owners win regardless of order, shadow pass restores the correct LOD without rebaking',()=>{
 const scene=new Scene(),draw=structures(scene)
 const tower=z=>({x:0,y:z,level:5,defense:defenses[0],hp:1,kind:5,lift:150})
 const a=tower(-1000),b=tower(-1200),fort={core:{hp:0},radius:112,buildings:[a,b],sites:[]}
 const view=Array(16).fill(0)
 view[10]=1
 draw(fort,null,view,200)
 const batch=scene.children.filter(m=>m.geometry.userData.ranges)
 assert.equal(batch.length,3)
 function check(near){
  for(const mesh of batch){
   const g=mesh.geometry,t=g.userData.ranges
   assert.equal(mesh.count,2)
   const count=near?t.full:t.far
   assert.equal(g.drawRange.count,count)
   mesh.onBeforeShadow(null,mesh,null,null,g)
   assert.deepEqual(g.drawRange,{start:0,count:t.shadow})
   mesh.onAfterShadow(null,mesh,null,null,g)
   assert.deepEqual(g.drawRange,{start:t.start,count})
   assert.ok(scene.children.includes(mesh))
  }
 }
 check(false)
 a.y=-780;draw(fort,null,view,200);check(false)
 a.y=-740;draw(fort,null,view,200);check(true)
 fort.buildings.reverse()
 a.y=-780;draw(fort,null,view,200);check(true)
 a.y=-1000;draw(fort,null,view,200);check(false)
})

test('shared rotating towers retain every camera and light facing triangle, including delayed uploads',()=>{
 const scene=new Scene(),draw=structures(scene)
 const eye=new Vector3(),sun=new Vector3(-1500,2200,1340).normalize()
 const a=new Vector3(),b=new Vector3(),c=new Vector3(),n=new Vector3(),dir=new Vector3()
 const matrix=new Matrix4()
 const towers=[-1,1].map(s=>({x:s*330,y:s*75,level:5,defense:defenses[0],hp:1,kind:5,lift:150}))
 const fort={core:{hp:0},radius:112,buildings:towers,sites:[]}
 for(const defense of defenses){
  for(const unit of towers)unit.defense=defense
  draw(fort)
  const meshes=scene.children.filter(m=>m.visible&&m.geometry.userData.ranges)
  assert.equal(meshes.length,3)
  for(const mesh of meshes){
   const g=mesh.geometry
   mesh.userData.original=g.index.array.slice()
   g.index.clearUpdateRanges()
  }
  for(let i=0;i<6;i++){
   const angle=i*1.15
   eye.set(2400*Math.cos(angle),1000,2400*Math.sin(angle))
   for(const [j,unit] of towers.entries()){
    unit.yaw=angle*.4+(i%2?j*Math.PI:0)
    unit.pitch=i===2?Math.PI/2:.31*i-.5
    unit.recoil=i*2
    unit.construction=i===1?.36:1
   }
   draw(fort,null,null,null,eye,sun)
   for(const mesh of meshes){
    const g=mesh.geometry,t=g.userData.ranges,p=g.attributes.position
    const raw=mesh.userData.original,ids=g.index.array
    const key=(arr,k)=>arr[k]*4294967296+arr[k+1]*65536+arr[k+2]
    const color=new Set(),depth=new Set()
    for(let k=g.drawRange.start;k<g.drawRange.start+g.drawRange.count;k+=3)color.add(key(ids,k))
    for(let k=0;k<t.shadowCount;k+=3)depth.add(key(ids,k))
    for(let j=0;j<mesh.count;j++){
     mesh.getMatrixAt(j,matrix)
     for(let k=0;k<raw.length;k+=3){
      a.fromBufferAttribute(p,raw[k]).applyMatrix4(matrix)
      b.fromBufferAttribute(p,raw[k+1]).applyMatrix4(matrix)
      c.fromBufferAttribute(p,raw[k+2]).applyMatrix4(matrix)
      n.crossVectors(b.sub(a),c.sub(a)).normalize()
      if(k>=t.start&&n.dot(dir.subVectors(eye,a))>.001)assert.ok(color.has(key(raw,k)),defense.name)
      if(k<t.shadow&&n.dot(sun)<-.00001)assert.ok(depth.has(key(raw,k)),defense.name)
     }
    }
    for(let k=0;k<ids.length;k++)if(ids[k]!==raw[k]){
     assert.ok(k>=t.range.start&&k<t.range.start+t.range.count)
    }
   }
   const versions=meshes.map(m=>m.geometry.index.version)
   draw(fort,null,null,null,eye,sun)
   assert.deepEqual(meshes.map(m=>m.geometry.index.version),versions)
  }
 }
})
