import {BufferGeometry,Float32BufferAttribute,Uint8BufferAttribute,ShaderMaterial,DoubleSide} from 'three'

// Fixed geometry for both sides of a mobile gantry. The instance transform
// carries the deck position and its vertical scale carries the local clock.
export function scaffold(){
 const positions=[],colors=[],motion=[],index=[]
 function panel(mode,tint,x,y,z,w,h,depth=0){
  const base=positions.length/3
  for(let i=0;i<4;i++){
   const sign=i%2-.5
   positions.push(x+sign*w,y+(i<2?-.5:.5)*h,z+sign*depth)
   colors.push(tint>>16,tint>>8&255,tint&255)
   motion.push(mode)
  }
  index.push(base,base+1,base+2,base+2,base+1,base+3)
 }
 for(const side of [-1,1]){
  const z=side*107
  panel(1,0x142733,0,0,z,224,11)
  panel(1,0x668497,0,4,z+side*2,217,2)
  for(const hand of [-1,1]){
   const x=hand*106
   panel(0,0x182d3e,x,66,z,13,132)
   panel(0,0x5e7888,x+hand*6,66,z,0,132,11)
   panel(0,0x91b6bd,x,66,z+side*2,3,130)
   panel(0,0xffbc47,x,131,z+side*2,16,7)
   panel(1,0xe3922b,x,0,z+side*4,17,17)
   panel(1,0x192e3c,x,0,z+side*5,9,8)
   for(let j=0;j<5;j++)panel(1,0xffba43,hand*(14+19*j),0,z+side*2,10,7)
   panel(2,0xf7ffff,hand*62,0,z+side*7,11,7)
   for(let j=0;j<8;j++)panel(3+j,j%2?0xffb32a:0xffec9c,hand*62,0,z+side*7,3,7)
  }
 }
 const geometry=new BufferGeometry()
 geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
 geometry.setAttribute('paint',new Uint8BufferAttribute(colors,3,true))
 geometry.setAttribute('motion',new Uint8BufferAttribute(motion,1))
 geometry.setIndex(index)
 const material=new ShaderMaterial({
  side:DoubleSide,
  vertexShader:`
   attribute float motion;
   attribute vec3 paint;
   varying vec3 tint;
   void main(){
    float t=instanceMatrix[1][1];
    vec3 center=instanceMatrix[3].xyz;
    float open=smoothstep(0.,.17,t)*(1.-smoothstep(.83,1.,t));
    vec3 p=position;
    tint=paint;
    if(motion<.5)p.y*=open;
    else{
     float lift=12.+36.*(smoothstep(.10,.32,t)+smoothstep(.33,.58,t)+smoothstep(.59,.83,t));
     if(motion>1.5){
      if(t<.12||t>.84){gl_Position=vec4(2.,2.,2.,1.);return;}
      float phase=t*19.+dot(center.xz,vec2(.13,.07))+sign(p.x);
      p.x+=sin(phase)*27.;
      if(motion>2.5){
       float age=fract(phase*.38+motion*.618);
       p.x+=sin(motion*4.3)*age*24.;
       p.y+=age*(9.+15.*cos(3.*motion))-age*age*43.;
       tint*=1.-age*.48;
      }
     }
     p.y=(p.y+lift)*open;
    }
    gl_Position=projectionMatrix*viewMatrix*vec4(center+p,1.);
   }`,
  fragmentShader:`
   varying vec3 tint;
   void main(){gl_FragColor=vec4(tint,1.);}
  `
 })
 return {geometry,material}
}
