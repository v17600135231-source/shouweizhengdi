import * as T from 'three'

// Authored in display space. Premultiplied highlights add light while a small
// coverage term preserves the beam hue over pale sand. No fullscreen passes.
const amber=[1,.43,.055],red=[1,.13,.026],white=[.68,.91,1],gold=[1,.73,.18]
const rocket=new Set(['missile','longsam','salvo','drone'])
const colors={
 pulse:[.06,.87,1],ion:[.31,.21,1],prism:[1,.12,.54],jammer:[.64,.16,1],
 laser:[.025,.72,1],beam:[.065,.37,1],intercept:[.04,1,.83],
 particle:[.18,1,.89],rail:[.19,.69,1],arc:[.51,.15,1],
 repair:[.04,1,.38],orbital:[1,.48,.06],plasma:[.61,.12,1],quantum:[1,.085,.74]
}
export const glowColor=mode=>colors[mode]
const vertexShader=`
 attribute vec4 fromWidth, toKind, huePower;
 uniform float screenHeight;
 varying vec2 st;
 varying vec4 light;
 varying float kind;
 void main(){
  kind=toKind.w;
  light=huePower;
  st=position.xy;
  vec3 a=(modelViewMatrix*vec4(fromWidth.xyz,1.)).xyz;
  vec3 b=(modelViewMatrix*vec4(toKind.xyz,1.)).xyz;
  vec3 p=mix(a,b,position.x*.5+.5);
  float unit=max(0.,-2.*p.z/(projectionMatrix[1][1]*screenHeight));
  float w=fromWidth.w*clamp(unit/3.,1.,2.8);
  if(kind<.5){
   vec2 axis=b.xy*abs(a.z)-a.xy*abs(b.z);
   vec2 side=vec2(-axis.y,axis.x)/max(length(axis),.001);
   p.xy+=side*position.y*w;
  }else{
   p.xy+=position.xy*w;
   p.z+=min(42.,w*.58);
  }
  gl_Position=projectionMatrix*vec4(p,1.);
 }`
const fragmentShader=`
 uniform sampler2D glowLut;
 varying vec2 st;
 varying vec4 light;
 varying float kind;
 void main(){
  float halo,core;
  if(kind<.5){
   float d=abs(st.y);
   float aa=max(.065,min(.27,fwidth(st.y)*.55));
   core=1.-smoothstep(0.,aa+.052,d);
   halo=.82*exp2(-d*d*49.)+.36*exp2(-d*d*6.5);
  }else{
   vec3 lut=texture2D(glowLut,abs(st)).rgb;
   core=lut.r*1.9;
   halo=kind>1.5?lut.b*1.6:lut.g*1.4;
  }
  vec3 rgb=light.rgb*halo+vec3(core);
  gl_FragColor=vec4(rgb*light.a,clamp((halo*.49+core*.17)*light.a,0.,.92));
 }`

function buildGlowLut(){
 const n=128,data=new Uint8Array(n*n*4)
 const smoothstep=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
 for(let y=0;y<n;y++){
  const sy=(y+.5)/n
  for(let x=0;x<n;x++){
   const sx=(x+.5)/n
   const rr=sx*sx+sy*sy,radius=Math.sqrt(rr)
   const rays=Math.pow(2,-sy*130-sx*4)+.54*Math.pow(2,-sx*90-sy*7)
   const core=Math.pow(2,-rr*145)+.56*rays
   const fade=1-smoothstep(.68,1,radius)
   const base=(Math.pow(2,-rr*12)*.62+Math.pow(2,-rr*43)*.63)*fade
   const ring=(Math.pow(2,-rr*12)*.62+Math.pow(2,-rr*43)*.63+.29*Math.pow(2,-Math.abs(radius-.39)*54))*fade
   const i=(y*n+x)*4
   data[i]=Math.min(255,Math.round(core/1.9*255))
   data[i+1]=Math.min(255,Math.round(base/1.4*255))
   data[i+2]=Math.min(255,Math.round(ring/1.6*255))
   data[i+3]=255
  }
 }
 const tex=new T.DataTexture(data,n,n,T.RGBAFormat)
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter
 tex.wrapS=T.ClampToEdgeWrapping;tex.wrapT=T.ClampToEdgeWrapping
 tex.needsUpdate=true
 return tex
}
let sharedGlowLut=null

export function energyBatch(scene,capacity=640){
 const shape=new T.PlaneGeometry(2,2)
 const geo=new T.InstancedBufferGeometry()
 geo.index=shape.index
 geo.setAttribute('position',shape.attributes.position)
 const streams=['fromWidth','toKind','huePower'].map(name=>{
  const attr=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4)
  geo.setAttribute(name,attr.setUsage(T.DynamicDrawUsage))
  return attr
 })
 const [start,end,tint]=streams
 const screenHeight={value:1}
 const glowLut={value:sharedGlowLut??=buildGlowLut()}
 const mat=new T.ShaderMaterial({uniforms:{screenHeight,glowLut},vertexShader,fragmentShader,
  transparent:true,depthWrite:false,depthTest:true,side:T.DoubleSide,forceSinglePass:true,
  blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor})
 const mesh=new T.Mesh(geo,mat)
 mesh.frustumCulled=mesh.visible=mesh.matrixAutoUpdate=false
 mesh.renderOrder=5
 scene.add(mesh)
 let count=0,planes
 // Conservatively enclose the camera-facing quad at maximum zoom scaling.
 // A beam is outside only when both ends miss the same frustum plane.
 function outside(x,y,z,u,v,w,pad,kind){
  for(let i=0;i<planes.length;i++){
   const p=planes[i],n=p.normal,limit=-pad-p.constant
   if(n.x*x+n.y*y+n.z*z<limit&&(kind||n.x*u+n.y*v+n.z*w<limit))return true
  }
  return false
 }
 function put(x,y,z,u,v,w,width,kind,c,power){
  if(count>=capacity||power<=.002)return
  if(planes&&outside(x,y,z,u,v,w,kind?width*4+43:width*2.8+1,kind))return
  start.setXYZW(count,x,y,z,width)
  end.setXYZW(count,u,v,w,kind)
  tint.setXYZW(count++,c[0],c[1],c[2],power)
 }
 function flare(x,y,z,r,c,power,kind=1){
  put(x,y,z,x,y,z,r,kind,c,power)
 }
 function arc(x,y,z,u,v,w,c,power,age,detail){
  const dx=u-x,dy=v-y,dz=w-z
  // Reject the entire bolt before generating its jitter and side branches.
  if(planes&&outside(x,y,z,u,v,w,164,0))return
  const span=Math.min(31,Math.hypot(dx,dy,dz)*.069)
  const steps=detail<.8?6:10
  let seed=(x*227+z*331+Math.floor(age*34)*479)|0
  let a=x,b=y,d=z
  for(let i=1;i<=steps;i++){
   seed=Math.imul(seed,1664525)+1013904223|0
   const t=i/steps,r=i===steps?0:span
   const X=x+dx*t+r*((seed&255)/128-1)
   const Y=y+dy*t+r*((seed>>>8&255)/128-1)
   const Z=z+dz*t+r*((seed>>>16&255)/128-1)
   put(a,b,d,X,Y,Z,14,0,c,power)
   if(detail>=.8&&i%4===2&&i<steps)
    put(X,Y,Z,X+dx*.05,Y+r*1.8,Z-r,7,0,c,power*.52)
   a=X;b=Y;d=Z
  }
 }
 // Conventional rounds share the beam batch. All samples use the same
 // quadratic as the solid tracer, including the exhaust behind the projectile.
 function ballistic(s,rich){
  const o=s.origin,x=o[0],y=o[1],z=o[2]
  const dx=s.x-x,dy=s.end*.85/.48-y,dz=s.y-z,t=Math.min(1,s.age/s.duration)
  const boost=rocket.has(s.mode),hot=s.heavy||s.effect===1||boost
  const c=s.hostile?red:s.mode==='sniper'||s.mode==='long'?white:hot?amber:gold
  if(s.mode==='flame'){
   const n=rich?9:5
   for(let i=0;i<n;i++){
    const f=i/(n-1),a=f*Math.min(1,t*1.5)
    const wobble=Math.sin(i*12.75+t*16)*a*14
    flare(x+dx*a+wobble,y+dy*a+4*s.arc*a*(1-a)+a*a*19,z+dz*a-wobble,
     41+89*a,f<.32?gold:f<.67?amber:red,(1-.36*f)*(1-t*t*.65))
   }
   return
  }
  const X=x+dx*t,Y=y+dy*t+4*s.arc*t*(1-t),Z=z+dz*t
  if(s.muzzle&&s.age<.072)flare(x,y,z,hot?95:56,c,1.32*(1-s.age/.072))
  if(s.mode==='bomb'){
   flare(X,Y,Z,33,amber,.7)
   return
  }
  const span=boost ? .12 : hot ? .085 : .14
  const f=Math.max(0,t-span)
  put(x+dx*f,y+dy*f+4*s.arc*f*(1-f),z+dz*f,X,Y,Z,boost?16:hot?11:7,0,c,boost?1.12:.78)
  if(boost||hot&&rich)flare(X,Y,Z,boost?47:29,c,1.1)
  if(boost&&rich)for(let i=1;i<=3;i++){
   const a=t-i*.038
   if(a>0)flare(x+dx*a,y+dy*a+4*s.arc*a*(1-a),z+dz*a,31+i*7,c,.53-i*.13)
  }
 }
 return ({shots,events},height,detail=1,buildings,bounds)=>{
  planes=bounds?.planes
  screenHeight.value=height
  count=0
  // Reserve room for every live link before spending slots on branches.
  let links=0
  for(const s of shots)if(colors[s.mode])links++
  const dense=links*15>capacity
  for(const s of shots){
   const c=colors[s.mode]
   if(!c||!s.origin||!(s.duration>0))continue
   const origin=s.mount?.lensVisible?s.mount.optic:s.origin
   const x=origin[0],y=origin[1],z=origin[2],u=s.x,v=s.end*.85/.48,w=s.y
   const t=Math.min(1,s.age/s.duration),fade=1-t*t
   if(s.effect===5||s.effect===6){
    const X=x+(u-x)*t,Y=y+(v-y)*t+4*s.arc*t*(1-t),Z=z+(w-z)*t
    flare(X,Y,Z,s.effect===5?97:70,c,1.2)
    const f=Math.max(0,t-.14)
    put(x+(u-x)*f,y+(v-y)*f+4*s.arc*f*(1-f),z+(w-z)*f,X,Y,Z,23,0,c,.77)
    if(s.muzzle)flare(x,y,z,78,c,1-s.age*8)
    continue
   }
   const power=fade*(.98+.10*Math.cos(t*13))
   if((s.mode==='arc'||s.mode==='ion')&&links*8<=capacity)arc(x,y,z,u,v,w,c,power,s.age,dense ? .65 : detail)
   else{
    const width=s.mode==='repair'?13:s.mode==='rail'?28:s.mode==='particle'?26:20
    put(x,y,z,u,v,w,width,0,c,power)
    if(!dense&&detail>=.8&&s.mode!=='repair'){
     const t0=Math.max(0,t-.18)
     put(x+(u-x)*t0,y+(v-y)*t0,z+(w-z)*t0,x+(u-x)*t,y+(v-y)*t,z+(w-z)*t,width*1.6,0,c,power*.53)
    }
   }
   if(!dense)flare(x,y,z,84,c,power*1.24)
   flare(u,v,w,109,c,power*1.15)
  }
  const rich=detail>=.8&&shots.length<70&&!dense
  for(const s of shots){
   if(count>=capacity)break
   if(s.mode&&!colors[s.mode]&&s.origin&&s.duration>0)ballistic(s,rich)
  }
  for(const e of events){
   if(count>=capacity)break
   if(e.wreck||e.mode==='smoke'||e.age<0||e.age>=.24)continue
   const c=colors[e.mode],large=e.radius>=57
   const f=e.age/(c ? .24 : large ? .18 : .11)
   if(f>=1)continue
   const radius=c?e.radius+68:large?e.radius*1.46:e.radius+32
   flare(e.x,(e.alt||0)*1.77,e.y,radius*(.62+f),c||amber,(1-f)**2*1.36,c||large?2:1)
  }
  if(buildings&&detail>=.8&&!dense)for(const b of buildings){
   if(!b.lensVisible||b.hp<=0)continue
   const o=b.optic
   flare(o[0],o[1],o[2],40,colors[b.defense.mode],.36)
  }
  mesh.visible=count>0
  geo.instanceCount=count
  if(count)for(const a of streams){
   a.clearUpdateRanges();a.addUpdateRange(0,count*4);a.needsUpdate=true
  }
 }
}
