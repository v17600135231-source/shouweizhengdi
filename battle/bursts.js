import * as T from 'three'

// Bake turbulence once. Each fragment then needs just one filtered sample.
let cloud
function texture(){
 if(cloud)return cloud
 const n=64,pixels=new Uint8Array(n*n*4)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=(2*i+1)/n-1,y=(2*j+1)/n-1,k=(j*n+i)*4
  const noise=.5+.2*Math.sin(x*9+y*4)*Math.cos(y*11-x*6)+.12*Math.sin(x*21-y*17)+.07*Math.cos(x*39+y*23)
  const density=Math.max(0,1-Math.hypot(x,y)*(1.35-.36*noise))
  pixels[k]=255*density
  pixels[k+1]=255*noise
  pixels[k+2]=255*Math.max(0,.5+.48*y)
  pixels[k+3]=255
 }
 cloud=new T.DataTexture(pixels,n,n)
 cloud.generateMipmaps=true
 cloud.minFilter=T.LinearMipmapLinearFilter;cloud.magFilter=T.LinearFilter;cloud.needsUpdate=true
 return cloud
}

// Index a plume as one instance. A shorter draw range skips the six
// invisible outer sprites at peak load without changing the live ones.
const petals=12
export function burstBatch(scene,capacity,smoke){
 const geo=new T.InstancedBufferGeometry(),shape=new T.PlaneGeometry(2,2)
 const positions=new Float32Array(petals*12),indices=[]
 for(let j=0;j<petals;j++){
  positions.set(shape.attributes.position.array,j*12)
  for(const index of shape.index.array)indices.push(index+4*j)
 }
 geo.setIndex(indices)
 geo.setAttribute('position',new T.BufferAttribute(positions,3))
 const attribute=(name,n)=>{
  const a=new T.InstancedBufferAttribute(new Float32Array(capacity*n),n)
  a.setUsage(T.DynamicDrawUsage)
  geo.setAttribute(name,a)
  return a
 }
 const center=attribute('burst',4),radius=attribute('radius',1)
 const tint=smoke?null:attribute('hue',3)
 const coverage={value:1}
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{coverage,cloud:{value:texture()}},
  vertexShader:`
   uniform float coverage;
   attribute vec4 burst;
   attribute float radius;
   ${smoke?'':'attribute vec3 hue; varying vec3 hot;'}
   varying vec2 coord;
   varying vec2 phase;
   void main(){
    float j=float(gl_VertexID / 4);
    float t=burst.w;
    float angle=j*2.4+mod(burst.x*.18+burst.z*.31,6.28);
    vec2 dir=vec2(cos(angle),sin(angle));
    float speed=.55+mod(j,4.)*.21;
    float spread=speed*(.08+.55*(1.-exp2(-t*6.)));
    vec3 drift=vec3(dir.x*spread,.08+t*(.42+.10*mod(j,6.)),dir.y*spread);
    ${smoke?`
      drift.x+=t*.29;
      float size=.23+.33*t;
      phase=vec2(1.-smoothstep(.06,.44,t), smoothstep(.07,.26,t)*(1.-smoothstep(.38,1.3,t))*.46);
    `:`
      hot=hue;
      float life=min(1.,t*(2.09+mod(j,4.)*.35));
      float size=(.32+.16*speed)*(1.-life*life);
      phase=vec2(life,1.-life*life);
    `}
    vec4 mv=modelViewMatrix*vec4(burst.xyz+drift*radius,1.);
    if(j>=6.)size*=coverage;
    mv.xy+=mat2(dir.x,dir.y,-dir.y,dir.x)*position.xy*radius*size;
    coord=position.xy*.5+.5;
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   uniform sampler2D cloud;
   ${smoke?'':'varying vec3 hot;'}
   varying vec2 coord;
   varying vec2 phase;
   void main(){
    vec3 v=texture2D(cloud,coord).rgb;
    ${smoke?`
     vec3 rgb=vec3(.13,.12,.115)+v.g*.18+v.b*.07;
     rgb+=vec3(.51,.19,.035)*phase.x*v.r;
     gl_FragColor=vec4(rgb,phase.y*smoothstep(0.,.52,v.r));
    `:`
     float heat=clamp(v.r+.52*v.g+.32-phase.x,0.,1.);
     vec3 rgb=mix(hot*hot*.68,hot,smoothstep(.05,.62,heat));
     rgb=mix(rgb,mix(hot,vec3(1.),.74),smoothstep(.59,1.,heat));
     gl_FragColor=vec4(rgb,phase.y*smoothstep(0.,.48,v.r));
    `}
   }`
 })
 const mesh=new T.Mesh(geo,mat)
 mesh.frustumCulled=mesh.visible=mesh.matrixAutoUpdate=false
 mesh.renderOrder=smoke?1:2
 scene.add(mesh)
 const uploads=smoke?[center,radius]:[center,radius,tint]
 const amber=[1,.44,.032]
 let count=0
 function add(x,y,z,t,r,c=amber){
  if(count>=capacity)return
  center.setXYZW(count,x,y,z,t)
  if(tint)tint.setXYZ(count,c[0],c[1],c[2])
  radius.setX(count++,r)
 }
 function finish(detail){
  const pressure=Math.max(0,count-8)/16
  coverage.value=Math.max(0,Math.min(1,(detail-.62)*3.6)-pressure)

  mesh.visible=count>0
  geo.setDrawRange(0,coverage.value<.01?36:72)
  geo.instanceCount=count
  if(count)for(const a of uploads){
   a.clearUpdateRanges();a.addUpdateRange(0,count*a.itemSize);a.needsUpdate=true
  }
  count=0
 }
 return {add,finish}
}
