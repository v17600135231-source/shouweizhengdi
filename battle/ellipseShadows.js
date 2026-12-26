import {ramp} from './construction.js'
import {Float32BufferAttribute,InstancedBufferGeometry,InstancedBufferAttribute,ShaderMaterial,Mesh,Vector2,DynamicDrawUsage} from 'three'

// Project onto horizontal receivers. All ellipses share a circumscribed equilateral triangle and sunlight.
export function ellipseShadows(scene,sun,elevation){
 const slope=new Vector2(-sun.x,-sun.z).divideScalar(Math.max(.15,sun.y))
 const stretch=Math.min(2,slope.length())
 const axis=stretch?slope.normalize():new Vector2(1,0)
 const material=new ShaderMaterial({
  transparent:true,depthWrite:false,toneMapped:false,uniforms:{axis:{value:axis}},
  vertexShader:`
   attribute vec3 center;
   attribute vec3 shape;
   uniform vec2 axis;
   varying vec2 local;
   varying float opacity;
   void main(){
    local=position.xy;
    vec2 d=local*shape.xy;
    vec3 p=center;
    p.xz+=axis*d.x+vec2(axis.y,-axis.x)*d.y;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    opacity=shape.z;
   }`,
  fragmentShader:`
   varying vec2 local;
   varying float opacity;
   void main(){
    float fade=1.-smoothstep(.08,1.,dot(local,local));
    gl_FragColor=vec4(.065,.055,.105,fade*opacity);
   }`
 })
 // The incircle is exactly the feather boundary in local coordinates.
 const triangle=new Float32BufferAttribute([-Math.sqrt(3),-1,0, Math.sqrt(3),-1,0, 0,2,0],3)
 function batch(capacity,dynamic){
  let count=0,centers,shapes
  const mesh=new Mesh(geometry(capacity),material)
  mesh.frustumCulled=false;mesh.matrixAutoUpdate=false;mesh.renderOrder=-2;mesh.visible=false
  scene.add(mesh)
  function geometry(n){
   const g=new InstancedBufferGeometry()
   g.setAttribute('position',triangle)
   function attribute(name,prev){
    const a=new InstancedBufferAttribute(new Float32Array(n*3),3)
    if(dynamic)a.setUsage(DynamicDrawUsage)
    if(prev)a.array.set(prev.array)
    g.setAttribute(name,a)
    return a
   }
   centers=attribute('center',centers);shapes=attribute('shape',shapes)
   return g
  }
  function add(x,z,y,radius,height,alpha,alt=0){
   if(count===centers.count){
    const prev=mesh.geometry
    mesh.geometry=geometry(count*2);prev.dispose()
   }
   const extra=Math.min(radius*1.25,height*stretch*.52)
   const shift=extra*.84+alt*stretch
   const px=x+axis.x*shift,pz=z+axis.y*shift
   if(elevation&&(Math.abs(px)>3600||px<1200||Math.abs(pz)>1200))y=elevation(px,pz)
   centers.setXYZ(count,px,y+1.3,pz)
   shapes.setXYZ(count++,radius+extra,radius,alpha)
  }
  function finish(){
   mesh.visible=count>0
   mesh.geometry.instanceCount=count
   if(count&&dynamic)for(const attr of [centers,shapes]){
    attr.clearUpdateRanges();attr.addUpdateRange(0,count*3);attr.needsUpdate=true
   }
   count=0
  }
  return {add,finish,mesh}
 }
 const terrain=batch(4096,false),live=batch(192,true)
 function building(b,fade){
  if(!(b.hp>0))return
  const t=(b.construction??1)*fade
  const deck=5+((b.deck??b.lift)-5)*ramp(t,0,.19)
  live.add(b.x,b.y,0,189,deck,.39*t)
  // Keep the smaller contact patch inside the hexagon's inscribed circle.
  live.add(b.x,b.y,deck,106,51,.44*t)
 }
 function begin(fort){
  if(!fort)return
  const fade=1-(fort.retract||0)
  building(fort.core,fade)
  for(const b of fort.buildings)building(b,fade)
 }
 function actor(u,ground,flying,magnify,fade){
  const width=u.bossScale?78:u.k>=11&&u.k!==15?47:21
  const radius=width*magnify
  if(flying){
   const fall=1-fade
   const alt=Math.max(0,(u.alt||0)*.85*(u.mini?1:magnify)*(1-fall*fall))
   live.add(u.x,u.y,0,radius+alt*.039,22,.34*fade/(1+alt*.0028),alt)
  }else live.add(u.x,u.y,ground,radius,radius*1.5,.48*fade)
 }
 return {terrain,begin,actor,finish:live.finish}
}
