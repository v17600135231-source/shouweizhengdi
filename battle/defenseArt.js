import {ramp} from './construction.js'
import {structureScale} from './defense.js'
import {defenseFaces,packStructure} from './defenseGeometry.js'
import {glowColor} from './energy.js'
import {models} from '../mini/defenses/models.js'
import {towerPivot,restPitch} from '../mini/defenses/catalog.js'
import {structureBuilder} from './structureGeometry.js'

const ink=0x262c34,iron=0xd4dae0,frame=0x9aa4ae,edge=0x5c6672,blue=0xedf1f5,ice=0x4bcbf0,gold=0xe89c3e
const sides=[-1,1]
function base(level){
 const {tube,box,finish}=structureBuilder(defenseFaces)
 const h=12+(level-1)*6
 tube(ink,0,7,0,196,12,196)
 tube(frame,0,15,0,186,7,186)
 tube(iron,0,19+h*.5,0,158,h,158)
 tube(level>=4?gold:ice,0,20+h,0,156,4,156)
 tube(ink,0,27+h,0,149,11,149)
 tube(edge,0,34+h,0,136,4,136)
 for(const s of sides){
  box(blue,0,24,s*84,86,17,18)
  for(let i=0;i<level;i++)box(gold,(i-(level-1)/2)*11,27,s*94,7,8,2)
  box(ink,0,34,s*84,68,3,10)
  box(level===5?gold:ice,0,36,s*84,44,2,4)
  if(level>=3){
   box(frame,s*77,14+h*.5,0,24,h+9,64)
   for(let i=-2;i<=2;i++)box(ink,s*77,20+h,i*11,19,4,6)
  }
  if(level===5)for(const j of sides){
   box(ink,s*64,33,j*63,24,45,26,s*.21)
   box(frame,s*62,52,j*63,24,13,27,s*.21)
   box(gold,s*60,60,j*63,15,4,18,s*.21)
  }
 }
 return finish()
}
function cradle(stage){
 const {tube,box,finish}=structureBuilder(defenseFaces)
 tube(blue,0,-48,0,129,24,129)
 tube(iron,0,-33,0,116,11,116)
 for(const s of sides){
  box(iron,0,-14,s*43,53,62,16,.12)
  box(blue,0,-5,s*53,45,43,8,.12)
  box(ink,0,0,s*58,26,26,5,Math.PI/4)
  for(const j of sides)box(edge,18*j,-13,s*58,4,5,4)
  box(stage===3?gold:ice,0,0,s*61,14,14,3,Math.PI/4)
  if(stage>1)box(edge,-28,-12,s*45,9,40,14,.18)
  if(stage===3)box(gold,21,4,s*56,5,21,7,.12)
 }
 return finish()
}
function weapon(d,stage){
 const {tube,box,finish}=structureBuilder(defenseFaces),L=d.length
 const pipe=(c,a,b,y,z,r)=>tube(c,(a+b)/2,y,z,r,b-a,r,Math.PI/2)
 function housing(color){
  box(iron,-5,0,0,68,39,65)
  box(blue,-9,19,0,50,8,57)
  box(ink,-39,0,0,10,32,56)
  for(let i=-1;i<=1;i++)box(edge,-45,i*8,0,3,3,43)
  box(ink,4,28,-13,26,12,18);box(color,18,28,-13,3,7,13)
  if(stage>=2)for(const s of sides){
   box(edge,-15,24,s*28,42,6,10)
   box(color,-14,28,s*28,29,3,6)
  }
  if(stage===3){
   for(const s of sides){
    box(blue,-33,18,s*35,34,22,13,-.23)
    box(color,-34,27,s*37,20,6,11,-.23)
   }
   box(iron,-21,35,0,14,19,46)
   box(gold,-12,35,0,5,8,39)
  }
 }
 function gun(n,c){
  housing(c)
  const r=n===1?d.mode==='shell'?24:15:12
  for(let i=0;i<n;i++){
   const z=d.ports[i][1]
   pipe(ink,20,L,0,z,r)
   pipe(frame,26,L*.63,0,z,r+5)
   pipe(edge,L-16,L-3,0,z,r+4)
   pipe(c,L-19,L-15,0,z,r+5)
   if(n===1){
    for(const s of sides)box(ink,L-9,0,z+s*(r*.5+2),7,5,2)
    if(d.mode==='shell')for(const s of sides)box(frame,48,-10,s*18,42,9,8)
   }
  }
 }
 function rotary(n,c){
  housing(c)
  pipe(ink,24,L-7,0,0,13)
  for(let i=0;i<n;i++){
   pipe(frame,25,L,...d.ports[i],8)
  }
  for(const s of sides){
   box(iron,-12,8,36*s,36,24,12)
   for(let j=0;j<3;j++)box(gold,-21+j*9,21,36*s,5,4,10)
  }
  for(const x of [32,L-16]){
   pipe(ink,x,x+9,0,0,40);pipe(c,x+4,x+7,0,0,41)
  }
 }
 function pod(n,c){
  housing(c)
  for(const s of sides){
   box(ink,L*.3,0,s*37,L*.65,24,6)
   box(edge,L*.28,0,s*41,L*.46,17,3)
   box(c,L*.42,0,s*43,5,17,2)
  }
  for(let i=0;i<n;i++){
   const [y,z]=d.ports[i]
   box(frame,L/2-12,y,z,L+15,21,22)
   box(ink,L-4,y,z,7,20,20)
   pipe(c,L-1,L,y,z,14);pipe(ink,L,L+1,y,z,8)
   box(c,L-20,y+11,z,7,2,19)
  }
 }
 function mortar(n,c){
  housing(c)
  for(let i=0;i<n;i++){
   const z=d.ports[i][1],r=n===1?35:19
   pipe(frame,21,L-2,0,z,r)
   pipe(ink,L-13,L,0,z,r+3)
   pipe(edge,L-7,L-3,0,z,r+5)
   pipe(c,L-20,L-15,0,z,r+4)
  }
 }
 function rail(n,c){
  housing(c)
  box(ink,(L+20)/2,0,0,L-20,11,13)
  for(const s of sides){
   box(frame,L*.55,s*11,0,L*.83,9,17)
   box(c,L*.61,s*11,0,L*.58,5,18)
  }
  for(let i=0;i<n+1;i++)box(edge,37+i*16,0,0,7,35,24)
  if(d.mode==='sniper'){
   pipe(ink,-15,44,31,12,14);pipe(c,44,46,31,12,10)
   box(edge,5,23,12,16,7,10)
  }
 }
 function lens(n,c){
  housing(c)
  pipe(ink,20,L-5,0,0,32)
  for(let i=0;i<n+1;i++){
   const x=L-14-i*12
   pipe(edge,x,x+7,0,0,44);pipe(c,x-4,x,0,0,40)
  }
  pipe(blue,L-7,L,0,0,36);pipe(c,L,L+4,0,0,25)
  pipe(0xfffcea,L+4,L+6,0,0,12)
  // Leave the optical axis and the shared muzzle offset unobstructed.
  for(const s of sides){
   if(d.mode==='laser'){
    box(blue,L-25,s*25,0,44,9,24,s*.15)
    box(c,L-14,s*28,0,22,4,25,s*.15)
    box(edge,-10,37,s*27,18,24,7,.34)
   }else if(d.mode==='beam'){
    box(frame,L-34,0,s*25,70,19,9)
    box(c,L-30,0,s*30,56,5,3)
    box(edge,L-54,0,s*25,9,24,13)
   }else if(d.mode==='intercept'){
    box(iron,-12,32,s*33,24,32,12,-.25)
    box(c,-15,46,s*33,16,6,13,-.25)
    box(edge,L-21,0,s*25,34,16,8)
   }else{
    box(blue,L-45,s*26,0,80,10,26)
    box(c,L-45,s*31,0,72,3,18)
    for(let j=0;j<3;j++)box(edge,L-63+17*j,s*27,0,6,14,29)
   }
  }
 }
 function coil(n,c){
  housing(c)
  pipe(c,27,L,0,0,17)
  if(d.mode==='arc'){
   for(const s of sides){
    box(blue,24,31,s*21,13,51,14,.43)
    tube(edge,13,54,s*21,18,7,18)
    tube(c,13,62,s*21,13,11,13)
   }
  }else if(d.mode==='plasma'){
   for(const s of sides){
    box(iron,L-23,0,s*23,41,32,9)
    box(c,L-24,0,s*28,32,8,3)
   }
  }else{
   for(const s of sides)for(const z of sides){
    box(edge,L-35,s*22,z*22,48,12,12,s*.17)
    box(c,L-20,s*26,z*22,12,14,14)
   }
  }
  for(let i=0;i<4;i++){
   const x=30+i*(L-34)/3
   pipe(ink,x,x+4,0,0,33);pipe(c,x+4,x+6,0,0,30)
  }
  for(let i=0;i<n;i++){
   const a=i*2*Math.PI/n
   box(frame,L*.56,24*Math.cos(a),24*Math.sin(a),L*.78,9,9)
   box(c,L*.94,24*Math.cos(a),24*Math.sin(a),8,11,11)
  }
 }
 function dish(n,c){
  housing(c)
  box(ink,26,18,0,10,58,104)
  for(let j=-2;j<=2;j++){
   box(blue,33,18+j*10,0,6,8,98)
   for(let k=0;k<n;k++)box(c,37,18+j*10,(k-(n-1)/2)*32,2,4,77/n)
  }
  pipe(edge,34,L,18,0,6);pipe(c,L-6,L,18,0,12)
  if(n===3)for(const s of sides){
   box(edge,25,21,64*s,14,75,10)
   tube(gold,25,60,64*s,15,12,15)
  }
  if(n===2)for(const s of sides)box(c,18,46,45*s,6,48,7,.16)
 }
 function beacon(n,c){
  tube(ink,0,6,0,67,59,67)
  for(let i=0;i<n+1;i++){
   tube(c,0,6+i*12,0,72-i*6,6,72-i*6)
   tube(frame,0,12+i*12,0,70-i*6,6,70-i*6)
  }
  const h=20+n*12
  tube(c,0,h,0,37,17,37)
  for(const s of sides){
   box(blue,s*41,15,0,14,h+27,28,-s*.21)
   box(stage===3?gold:edge,s*49,25+h/2,0,16,12,30)
  }
  if(n===1){
   for(const s of sides){
    box(ink,0,49,26*s,5,68,5);tube(gold,0,84,26*s,9,12,9)
   }
  }else if(n===2){
   for(const s of sides){box(ice,0,6,s*38,31,10,6);box(ice,0,6,s*38,10,32,6)}
  }else if(n===3){
   for(const s of sides)box(c,0,45,s*40,80,6,8,s*.6)
   tube(ink,0,77,0,26,21,26)
  }else{
   for(const s of sides){
    box(edge,s*23,75,0,16,45,32,s*.82)
    box(c,s*22,79,0,10,40,34,s*.82)
   }
   tube(ice,0,95,0,28,9,28)
  }
  if(stage>1)tube(edge,0,-8,0,79,7,79)
 }
 models[d.id]({gun,rotary,pod,mortar,rail,lens,coil,dish,beacon})
 return finish()
}

// One cached pedestal per level and one yaw cradle per silhouette. Only
// the head pitches and recoils, independently of the armoured supports.
export function defenseArt(place,mat,cache,keys){
 // Emission is restricted to bright optical paint, independent of sun angle.
 // Reuse the shadow filter and packed vertex colours with no extra mesh.
 const headMat=mat.clone()
 headMat.metalness=.29;headMat.roughness=.47
 headMat.onBeforeCompile=shader=>{
  mat.onBeforeCompile(shader)
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   float powered=step(.78,max(vColor.b,vColor.g));
   totalEmissiveRadiance+=powered*vColor.rgb*.81;
  `)
 }
 const bases=[],frames=[],heads=new Map()
 const S=structureScale
 function submit(key,kind,step,b,y,yaw,pitch,kick,rise){
  let geo=cache.get(key)
  if(!geo){
   geo=kind===0?base(step):kind===1?cradle(step):weapon(b.defense,step)
   packStructure(geo,kind!==2)
   cache.set(key,geo);keys.add(key)
  }
  const shift=kick*S*Math.cos(pitch),scale=geo.userData.ranges.scale*S
  place(key,geo,kind===2?headMat:mat,b.x-shift*Math.cos(yaw),y-kick*S*Math.sin(pitch),b.y-shift*Math.sin(yaw),scale,rise*scale,scale,-yaw,pitch)
 }
 return (b,h,rise,offscreen,retain)=>{
  const d=b.defense,t=b.assembly??1,l=b.level||1
  const level=t<.45?Math.max(1,l-1):l,stage=Math.ceil(level/2)
  let variants=heads.get(d)
  if(!variants)heads.set(d,variants=[])
  b.lensVisible=false
  const keep=offscreen||(b.construction<.59&&retain)
  if(keep){
   keep.add(bases[level]);keep.add(frames[stage]);keep.add(variants[stage])
   if(offscreen)return
  }
  const fold=t===1?0:Math.sin(t*Math.PI),yaw=b.yaw||0
  const pitch=b.pitch??restPitch(d)
  const pivot=towerPivot(level)
  const progress=b.construction??1
  const y=h+(pivot-31*fold)*rise*S
  if(glowColor(d.mode)&&d.mode!=='repair'&&d.mode!=='orbital'&&!b.sleeping&&rise===1&&progress>=.86&&!fold){
   const r=(d.length+(d.tipExtension||0)-(b.recoil||0))*S,reach=r*Math.cos(pitch)
   b.lensVisible=true
   const tip=b.optic??=[]
   tip[0]=b.x+reach*Math.cos(yaw)
   tip[1]=y+r*Math.sin(pitch)
   tip[2]=b.y+reach*Math.sin(yaw)
  }
  if(progress>=.09)submit(bases[level]??=Symbol(),0,level,b,h+22*S*(1-ramp(progress,.09,.34)),0,0,0,rise)
  if(progress>=.34)submit(frames[stage]??=Symbol(),1,stage,b,y+36*S*(1-ramp(progress,.34,.58)),yaw,0,0,rise*(1-.34*fold))
  const mount=1-ramp(progress,.59,.86)
  if(progress>=.59)submit(variants[stage]??=Symbol(),2,stage,b,y+52*S*mount,yaw+.65*mount,pitch+.57*fold+.22*mount,b.recoil||0,rise)
 }
}
