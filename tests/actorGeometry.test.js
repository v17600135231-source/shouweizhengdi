import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,CylinderGeometry,Matrix4,Scene,Vector3} from 'three'
import {actorGeometry} from '../battle/actorGeometry.js'
import {workshop} from '../battle/models.js'
import {items} from '../mini/library.js'

test('lamp boxes merge only unlit corners, preserving the original faces',()=>{
 const box=new BoxGeometry()
 const light=actorGeometry(box,true),opaque=actorGeometry(box)
 assert.equal(light.attributes.position.count,8)
 assert.equal(opaque.attributes.position.count,24)
 const points=g=>Array.from(g.index.array,i=>new Vector3().fromBufferAttribute(g.attributes.position,i))
 assert.deepEqual(points(light),points(opaque))
})

test('actor cap fans preserve the silhouette, winding and split side normals',()=>{
 for(const sides of [6,8,10,16]){
  const g=actorGeometry(new CylinderGeometry(.5,.5,1,sides))
  const {position,normal}=g.attributes
  assert.equal(position.count,sides*4)
  assert.equal(g.index.count/3,sides*4-4)
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),n=new Vector3()
  for(let i=0;i<g.index.count;i+=3){
   a.fromBufferAttribute(position,g.index.getX(i))
   b.fromBufferAttribute(position,g.index.getX(i+1))
   c.fromBufferAttribute(position,g.index.getX(i+2))
   n.fromBufferAttribute(normal,g.index.getX(i))
   assert.ok(b.sub(a).cross(c.sub(a)).dot(n)>0)
  }
 }
 assert.equal(actorGeometry(new BoxGeometry()).attributes.position.count,24)
})

test('all 95 combat models retain muzzle coordinates, packed normals and identical multi-draw totals',()=>{
 const army=items.filter(x=>x.group>=2)
 const root=new Matrix4(),reference=[]
 for(const multi of [false,true]){
  const scene=new Scene(),w=workshop(scene,true,multi)
  for(const far of [false,true]){
   let triangles=0
   for(let first=0;first<army.length;first+=30){
    w.begin()
    for(let i=0;i<30&&i+first<army.length;i++){
     const spec=army[i+first],k=spec.icon-5
     const u={spec,k,world:true,distant:far,small:far,gait:1,phase:i*.43,
      yaw:.55,direction:.45,alt:40,stance:0,t:i%2}
     root.makeTranslation((i%6-2.5)*250,0,(Math.floor(i/6)-2)*290)
     root.scale(new Vector3().setScalar(k<11||k===15?2:1))
     w.model(u,.1,root)
     assert.ok(u.tip.every(Number.isFinite),spec.name)
     if(!multi)reference.push(u.tip)
     else assert.deepEqual(u.tip,reference.shift(),spec.name)
    }
    w.finish()
    for(const m of scene.children)if(m.visible){
     const g=m.geometry
     if(m.isBatchedMesh){
      for(let i=0;i<m.instanceCount;i++)if(m.getVisibleAt(i)){
       triangles+=m.getGeometryRangeAt(m.getGeometryIdAt(i),{}).indexCount/3
      }
     }else{
      triangles+=m.count*g.index.count/3
      assert.equal(new Set(g.index.array).size,g.attributes.position.count)
     }
     if(g.attributes.normal.normalized){
      assert.ok(g.attributes.normal.array instanceof Int16Array)
      assert.equal(g.attributes.uv.itemSize,2)
     }
    }
   }
   assert.equal(triangles,far?35311:173401)
  }
 }
})
