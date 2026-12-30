import * as T from 'three'
import {structureScale,coreScale} from './defense.js'

// Seamless turbulence, baked once for every fire. Two scrolling octaves
// break up the flame fronts without a noise loop in the fragment shader.
let noise
function turbulence(){
 if(noise)return noise
 const n=64,data=new Uint8Array(n*n*4)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const a=x*2*Math.PI/n,b=y*2*Math.PI/n,i=4*(x+y*n)
  data[i]=128+55*Math.sin(3*a+2*b)+39*Math.sin(5*a-3*b)+26*Math.cos(8*a+b)
  data[i+1]=128+66*Math.cos(a-2*b)+39*Math.sin(4*a+3*b)+20*Math.sin(6*a-b)
  data[i+2]=128+54*Math.cos(2*b+Math.sin(3*a))+68*Math.sin(3*a-3*b)
  data[i+3]=255
 }
 noise=new T.DataTexture(data,n,n)
 noise.wrapS=noise.wrapT=T.RepeatWrapping
 noise.generateMipmaps=true
 noise.minFilter=T.LinearMipmapLinearFilter;noise.magFilter=T.LinearFilter;noise.needsUpdate=true
 return noise
}

// One depth-tested billboard per plume, including soot, glow and embers.
// Reserve slots for all 36 buildings before submitting variable-size waves.
export function burningBatch(scene){
 const capacity=192
 const geometry=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry(2,2)
 geometry.index=quad.index
 geometry.setAttribute('position',quad.attributes.position)
 const source=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage)
 geometry.setAttribute('source',source)
 const clock={value:0}
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{clock,turbulence:{value:turbulence()}},
  vertexShader:`
   attribute vec4 source;
   uniform float clock;
   varying vec2 p;
   varying float t;
   varying float soot;
   void main(){
    soot=step(source.w,0.);
    p=vec2(position.x,position.y*1.48+1.18);
    t=clock+float(gl_InstanceID)*.371;
    vec4 mv=modelViewMatrix*vec4(source.xyz,1.);
    mv.xy+=p*abs(source.w);
    mv.z+=abs(source.w)*.47;
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   uniform sampler2D turbulence;
   varying vec2 p;
   varying float t;
   varying float soot;
   void main(){
    vec2 uv=vec2(p.x*.42+t*.055,p.y*.24-t*.61);
    vec3 a=texture2D(turbulence,uv).rgb;
    vec3 b=texture2D(turbulence,uv*1.86+vec2(.3,-t*.27)).rgb;
    float y=p.y,x=p.x-.09*y-(a.g-.5)*(.1+.22*y);
    float edge=(1.-smoothstep(.72,1.,abs(p.x)))*smoothstep(-.30,.06,y+.14*abs(p.x)+.13*(a.b-.5));
    float smoke=(1.-smoothstep(.10,.65,abs(x)+.15*(b.r-.5)))*
      smoothstep(.48,1.16,y)*(1.-smoothstep(1.42,2.66,y))*(.39+.58*a.b);
    if(soot>.5){
     gl_FragColor=vec4(vec3(.105+.16*a.b),smoke*edge);
     return;
    }
    float d=abs(x)+.37*max(0.,y)+.18*max(0.,-y);
    float heat=.60-d+(a.r-.5)*.39+(b.g-.5)*.24;
    float fire=smoothstep(-.055,.085,heat);
    float bloom=max(0.,1.-d*1.04);
    float glow=bloom*bloom*.82;
    vec3 flame=mix(vec3(1.,.18,.015),vec3(1.,.67,.048),smoothstep(.01,.23,heat));
    flame=mix(flame,vec3(1.,.99,.72),smoothstep(.23,.50,heat));
    vec3 rgb=mix(vec3(.14,.115,.12)+a.b*.13,vec3(1.,.26,.02),glow*1.6);
    rgb=mix(rgb,flame,fire);
    vec2 cell=vec2(p.x*5.+a.g,p.y*2.6-t*3.8);
    vec2 q=fract(cell)-.5;
    float spark=(1.-smoothstep(.045,.17,length(q*vec2(1.,.6))))*
     smoothstep(.4,.73,b.b)*(1.-smoothstep(1.1,2.36,y));
    float alpha=max(max(smoke,glow),max(fire,spark))*edge;
    gl_FragColor=vec4(mix(rgb,vec3(1.,.86,.29),spark),alpha);
   }`
 })
 const mesh=new T.Mesh(geometry,material),sphere=new T.Sphere()
 mesh.frustumCulled=mesh.matrixAutoUpdate=false;mesh.renderOrder=3;mesh.visible=false
 scene.add(mesh)
 let count=0
 function add(x,y,z,r,bounds,soot=false){
  if(count===capacity)return
  sphere.center.set(x,y+r,z);sphere.radius=r*2.25
  if(bounds&&!bounds.intersectsSphere(sphere))return
  source.setXYZW(count++,x,y,z,soot?-r:r)
 }
 function buildings(targets,fort,time,bounds,detail){
  if(!targets||!fort)return
  for(const target of targets){
   if(target.hp<=0)continue
   const soot=!(target.burning>time)
   if(soot&&!(target.hp<target.max*.45))continue
   if(target.site==null){
    if(fort.core)add(fort.core.x,fort.core.lift+116*coreScale,fort.core.y,85*coreScale,bounds,true)
    continue
   }
   const site=fort.sites[target.site],unit=site?.unit
   if(!unit)continue
   const y=(unit.animatedHeight??unit.lift)+(unit.kind===4?26:(target.pivot??83)*.88)*structureScale
   add(site.x-21*structureScale,y,site.y,74*structureScale,bounds,soot)
   if(soot)continue
   if(detail>=.8)add(site.x+39*structureScale,y-9*structureScale,site.y+18*structureScale,49*structureScale,bounds)
  }
 }
 function finish(time){
  mesh.visible=count>0;geometry.instanceCount=count
  if(count){
   clock.value=time
   source.clearUpdateRanges();source.addUpdateRange(0,count*4);source.needsUpdate=true
  }
  count=0
 }
 return {add,buildings,finish}
}
