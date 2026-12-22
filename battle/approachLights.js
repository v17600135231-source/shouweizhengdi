import {InstancedMesh,PlaneGeometry,ShaderMaterial,Matrix4,DynamicDrawUsage} from 'three'
import {mid} from './map.js'

// A single depth-tested strip per approach. The repeated V's stay fixed on
// the ground while a highlight travels from the spawn edge to the perimeter.
export function approachLights(scene){
 const uniforms={clock:{value:0},early:{value:0}}
 const material=new ShaderMaterial({
  uniforms,transparent:true,depthTest:true,depthWrite:false,
  vertexShader:`
   varying vec2 road;
   void main(){
    road=uv;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec2 road;
   uniform float clock,early;
   void main(){
    float x=road.x*8.;
    float y=abs(road.y-.5)*2.;
    // Distance to the nearest arm, including its tip and tail.
    vec2 q=vec2(.72-fract(x),y);
    vec2 arm=vec2(.42,.53);
    float t=clamp(dot(q,arm)/dot(arm,arm),0.,1.);
    float d=length(q-t*arm);
    float aa=clamp(.55*fwidth(d),.014,.11);
    float phase=fract((x-clock*5.)/9.+.5)-.5;
    float pulse=exp2(-82.*phase*phase);
    float width=.083+.022*pulse-.034*t;
    float core=1.-smoothstep(width-aa,width+aa,d);
    float glow=exp2(-50.*d*d);
    float cap=smoothstep(0.,.12,road.x)*smoothstep(0.,.09,1.-road.x);
    vec3 hot=mix(vec3(1.,.23,.035),vec3(.015,.79,1.),early);
    vec3 light=mix(vec3(1.,1.,.81),vec3(.82,1.,1.),early);
    vec3 color=mix(hot*.76,hot,glow);
    color=mix(color,mix(hot,light,.18+.82*pulse),core);
    float opacity=core*(.72+.28*pulse)+glow*(.26+.54*pulse);
    gl_FragColor=vec4(color,cap*min(1.,opacity));
   }`
 })
 const batch=new InstancedMesh(new PlaneGeometry(),material,8)
 batch.instanceMatrix.setUsage(DynamicDrawUsage)
 batch.frustumCulled=false;batch.visible=false;batch.count=0
 batch.renderOrder=2
 scene.add(batch)
 const matrix=new Matrix4()
 let previous=0,lastFort,lastEdit
 return (mask,time,early,fort,edit)=>{
  batch.visible=!!mask
  if(!mask)return
  uniforms.clock.value=time%180
  uniforms.early.value=early?1:0
  if(previous===mask&&lastFort===fort&&lastEdit===!!edit)return
  lastFort=fort;lastEdit=!!edit
  let count=0
  for(let axis=0;axis<8;axis++){
   if(!(mask&(1<<axis)))continue
   const a=axis*Math.PI/4,dx=Math.cos(a),dz=Math.sin(a)
   let end=420
   for(const site of fort.sites){
    if(!site.unit?.hp&&!site.owned&&!(edit&&fort.available(site)))continue
    const u=site.x-mid,v=site.y
    if(Math.abs(u*dz-v*dx)<fort.radius+55)end=Math.max(end,u*dx+v*dz+fort.radius+22)
   }
   const length=Math.max(510,1250-end),r=end+length/2
   matrix.set(-dx*length,-dz*164,0,mid+dx*r,
               0,0,1,7,
               -dz*length,dx*164,0,dz*r,
               0,0,0,1)
   batch.setMatrixAt(count++,matrix)
  }
  batch.count=count;previous=mask
  batch.instanceMatrix.needsUpdate=true
 }
}
