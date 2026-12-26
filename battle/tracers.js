import * as T from 'three'

// The simulation owns hits and launch positions. The GPU aligns the cylinder
// and interpolates flight from two vec4 attributes, with no per-shot matrix.
export function tracerBatch(scene,scale,capacity=300){
 const shape=new T.CylinderGeometry(1,1,1,7)
 const geo=new T.InstancedBufferGeometry()
 geo.index=shape.index
 geo.setAttribute('position',shape.attributes.position)
 const stream=name=>{
  const attr=new T.InstancedBufferAttribute(new Float32Array(4*capacity),4)
  attr.setUsage(T.DynamicDrawUsage)
  geo.setAttribute(name,attr)
  return attr
 }
 const source=stream('launch'),end=stream('destination')
 const path=new T.InstancedBufferAttribute(new Float32Array(2*capacity),2)
 path.setUsage(T.DynamicDrawUsage)
 geo.setAttribute('pathData',path)
 const material=new T.MeshBasicMaterial()
 const rgb=n=>'vec3('+new T.Color(n).toArray().join(',')+')'
 material.onBeforeCompile=s=>{
  s.vertexShader='attribute vec4 launch,destination; attribute vec2 pathData; varying vec3 tint;\n'+s.vertexShader
   .replace('#include <begin_vertex>',`
    vec3 delta=destination.xyz-launch.xyz;
    float t=launch.w;
    float effect=pathData.y;
    vec3 center=launch.xyz+delta*t;
    center.y+=4.*pathData.x*t*(1.-t);
    delta.y+=4.*pathData.x*(1.-2.*t);
    float distanceToEnd=length(delta);
    vec3 axis=distanceToEnd>0.00001?delta/distanceToEnd:vec3(0.,1.,0.);
    vec3 ref=abs(axis.y)>.99?vec3(1.,0.,0.):vec3(0.,1.,0.);
    vec3 side=normalize(cross(axis,ref));
    float heavy=destination.w;
    vec3 transformed=center
     +axis*position.y*min(distanceToEnd,effect==5.?240.:mix(32.,effect>0.?54.:23.,heavy))
     +(side*position.x+cross(side,axis)*position.z)*(effect>=5.?10.:mix(1.15,effect>0.?5.:3.,heavy));
    tint=mix(${rgb(0xffef97)},${rgb(0xff8120)},heavy);
    if(effect>=5.)tint=vec3(1.,.96,.89);
   `)
  s.fragmentShader='varying vec3 tint;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=tint;')
 }
 const mesh=new T.Mesh(geo,material)
 mesh.frustumCulled=mesh.visible=mesh.matrixAutoUpdate=false
 scene.add(mesh)
 return shots=>{
  let count=0
  for(const shot of shots){
   if(!shot.launched&&shot.u?.tip){
    const tip=shot.u.tip
    if(!shot.owner&&tip===shot.u.tipBuffer){
     const saved=shot.savedTip??=[]
     saved[0]=tip[0];saved[1]=tip[1];saved[2]=tip[2]
     shot.origin=saved
    }else shot.origin=tip
    shot.launched=true
   }
   // The render queue is rebuilt every frame. The simulated projectile owns
   // the launch snapshot, so the tracer cannot follow a moving gun or reused slot.
   const owner=shot.owner
   if(owner&&!owner.fixed&&shot.origin){
    const start=owner.launch??=[]
    start[0]=shot.origin[0];start[1]=shot.origin[1];start[2]=shot.origin[2]
    shot.origin=start
    owner.fixed=true
   }
   if(shot.effect>=2&&shot.effect<=4||shot.mode==='flame')continue
   if(!shot.origin||count>=capacity||!(shot.duration>0))continue
   const p=shot.origin
   source.setXYZW(count,p[0],p[1],p[2],shot.age/shot.duration)
   path.setXY(count,shot.arc||0,shot.effect||0)
   end.setXYZW(count++,shot.x,shot.end*scale/.48,shot.y,shot.heavy||shot.effect===1?1:0)
  }
  mesh.visible=count>0
  geo.instanceCount=count
  if(count)for(const a of [source,end,path]){
   a.clearUpdateRanges();a.addUpdateRange(0,count*a.itemSize);a.needsUpdate=true
  }
 }
}
