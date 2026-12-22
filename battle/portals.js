import {Mesh,ShaderMaterial,InstancedBufferGeometry,InstancedBufferAttribute,Float32BufferAttribute,DynamicDrawUsage,DoubleSide} from 'three'
import {mid} from './map.js'

// One fixed world-space frame, with front and rear bevels and a recessed
// energy membrane. Only the opening and direction are streamed per portal.
function arch(){
 const geo=new InstancedBufferGeometry(),vertices=[],parts=[],indices=[]
 const add=(x,y,z,part)=>{vertices.push(x,y,z);parts.push(part)}
 const quad=()=>{const i=parts.length-4;indices.push(i,i+1,i+2,i+2,i+1,i+3)}
 const ring=(a,r,z,part)=>add(Math.cos(a)*r,Math.sin(a)*r,z,part)
 const segments=32
 for(let i=0;i<segments;i++){
  const a=i*Math.PI*2/segments,b=(i+1)*Math.PI*2/segments
  // The segmented casing and the inner luminous wall share a draw.
  for(const [r,z,R,Z,part] of [[.88,-.105,.88,.105,1],[.88,.105,1.04,.07,2],[.88,-.105,1.04,-.07,2],[1.04,-.07,1.04,.07,3]]){
   ring(a,r,z,part);ring(b,r,z,part);ring(a,R,Z,part);ring(b,R,Z,part);quad()
  }
 }
 for(const y of [-1.27,1.27])for(const x of [-1.27,1.27])add(x,y,0,0)
 quad()
 geo.setAttribute('position',new Float32BufferAttribute(vertices,3))
 geo.setAttribute('part',new Float32BufferAttribute(parts,1))
 geo.setIndex(indices)
 return geo
}
export function portalBatch(scene){
 const geo=arch()
 function stream(name,size){
  const attr=new InstancedBufferAttribute(new Float32Array(3*size),size).setUsage(DynamicDrawUsage)
  geo.setAttribute(name,attr)
  return attr
 }
 const data=stream('exitData',4),heading=stream('heading',2)
 const mat=new ShaderMaterial({
  transparent:true,depthTest:true,depthWrite:false,side:DoubleSide,forceSinglePass:true,
  vertexShader:`
   attribute vec4 exitData;
   attribute vec2 heading;
   attribute float part;
   varying vec2 uvp;
   varying vec4 state;
   void main(){
    float wide=step(0.,exitData.z);
    float open=exitData.w;
    float h=mix(89.,115.,wide)*open;
    float w=mix(62.,119.,wide)*open;
    vec3 p=vec3(exitData.x,2.,exitData.y);
    uvp=position.xy;
    state=vec4(part,abs(exitData.z),open,wide);
    p.xz+=vec2(-heading.y,heading.x)*position.x*w+heading*position.z*h;
    p.y+=h*(.87+position.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 uvp;
   varying vec4 state;
   void main(){
    float r=length(uvp),t=state.y;
    float a=atan(uvp.y,uvp.x+.00001);
    vec3 tint=mix(vec3(.09,1.,.69),vec3(.17,.61,1.),state.w);
    float aa=max(fwidth(r),.008);
    float d=abs(r-.85);
    float glow=exp2(-21.*d*d);
    float pulse=.5+.5*cos(a*5.-t*5.);
    vec3 rgb;
    float alpha=1.;
    if(state.x<.5){
     float wave=.5+.5*sin(22.*r-7.*t+sin(3.*a+8.*r-t*3.)*2.);
     float streak=pow(wave,4.)*r;
     float core=1.-smoothstep(.022,.022+aa,d);
     rgb=tint*(.16+.34*streak+glow*(.65+.3*pulse))+vec3(.88)*core;
     alpha=mix(.84,.44+.26*pulse,smoothstep(.78,.99,r))*(1.-smoothstep(1.,1.26,r));
    }else if(state.x<1.5){
     rgb=tint+vec3(.45+.45*pulse);
    }else{
     float slot=smoothstep(.05,.24,abs(sin(8.*a)));
     float edge=1.-smoothstep(.018,.018+aa,abs(r-.976));
     rgb=mix(vec3(.025,.07,.12),vec3(.23,.34,.41),slot);
     rgb+=tint*slot*(edge+.45*pulse)*1.4;
     if(state.x>2.5)rgb=tint*(.23+slot*(.5+.5*pulse));
    }
    gl_FragColor=vec4(rgb,alpha*state.z);
   }`
 })
 const mesh=new Mesh(geo,mat)
 mesh.visible=mesh.frustumCulled=false
 mesh.renderOrder=3
 scene.add(mesh)
 return portals=>{
  let count=0
  if(portals)for(const p of portals){
   const f=Math.min(1,p.age/.46,(p.until-p.age)/.32)
   if(f<=0||count>=data.count)continue
   heading.setXY(count,p.dx,p.dz)
   data.setXYZW(count++,mid+p.x/.17,p.y/.15,p.age*(p.size>8?1:-1),f*f*(3-2*f))
  }
  geo.instanceCount=count
  mesh.visible=count>0
  if(count){data.needsUpdate=true;heading.needsUpdate=true}
 }
}
