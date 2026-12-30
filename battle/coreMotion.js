import * as T from 'three'
import {coreScale} from './defense.js'
import {structureBuilder} from './structureGeometry.js'
import core from '../mini/buildings/core/core.js'
import config from '../mini/buildings/core/core.json' with {type:'json'}

function ramp(t,a,b){
 const u=Math.max(0,Math.min(1,(t-a)/(b-a)))
 return u*u*(3-2*u)
}

// Bake rigid pieces only when a level actually participates in a change.
// Work in the same local space as the merged idle model.
function split(tier,palette){
 const groups=new Map()
 function route(type){
  return (color,x,y,z,...rest)=>{
   const ax=Math.abs(x),az=Math.abs(z)
   const mast=y>=165
   const drum=x===0&&z===0
   const sx=ax>=48?Math.sign(x):0,sz=az>=48?Math.sign(z):0
   const name=drum?'drum':mast?'mast':sx+':'+sz
   let part=groups.get(name)
   if(!part){
    part={name,sx,sz,builder:structureBuilder()}
    groups.set(name,part)
   }
   part.builder[type](color,x,y,z,...rest)
  }
 }
 core({...palette,box:route('box'),tube:route('tube')},config.formByTier[tier],tier)
 return Array.from(groups.values(),({builder,...part})=>{
  const shape=builder.finish()
  shape.computeBoundingBox()
  return {...part,shape}
 })
}

function gearbox({steel,ink,cyan,gold,roof}){
 const {box,tube,finish}=structureBuilder()
 tube(ink,0,54,0,123,100,123)
 tube(steel,0,26,0,149,17,149)
 tube(gold,0,39,0,134,5,134)
 tube(steel,0,87,0,141,12,141)
 for(const sign of [-1,1]){
  for(let i=-1;i<=1;i++){
   box(i?steel:cyan,sign*62,62,14*i,7,33,8)
   box(i?steel:cyan,14*i,62,sign*62,8,33,7)
  }
  box(gold,sign*67,88,0,18,18,23)
  box(gold,0,88,sign*67,23,18,18)
 }
 for(let i=0;i<4;i++){
  tube(steel,0,103+i*13,0,108-i*10,9,108-i*10)
  tube(cyan,0,109+i*13,0,96-i*10,4,96-i*10)
 }
 tube(roof,0,155,0,65,10,65)
 tube(cyan,0,163,0,48,6,48)
 for(const x of [-1,1])for(const z of [-1,1]){
  box(steel,x*47,70,z*47,17,86,17)
  box(gold,x*47,112,z*47,20,10,20)
  tube(roof,x*47,126,z*47,10,18,10)
 }
 return finish()
}

export function coreMotion(material,palette,place,geometry,deckKey){
 const pieces=new Map(),drive=gearbox(palette),moving=material.clone()
 // Sliding rails disappear into the fixed deck, including their shadows.
 moving.clippingPlanes=[new T.Plane(new T.Vector3(0,1,0),0)]
 moving.clipShadows=true
 const S=coreScale
 function transform(b,h){
  const t=b.upgradeProgress,deck=h+1
  moving.clippingPlanes[0].constant=-deck-15*S
  place(deckKey,geometry(0,-1),material,b.x,deck,b.y,S,S,S)
  const lift=ramp(t,.14,.44)-ramp(t,.55,.82)
  if(lift>0)place(drive,drive,moving,b.x,deck+(-166+186*lift)*S,b.y,S,S,S,Math.PI*1.5*ramp(t,.24,.78))
  const snap=ramp(t,.84,.90)-ramp(t,.90,.98)
  for(const incoming of [false,true]){
   const tier=incoming?b.tier:b.upgradeFrom
   if(!pieces.has(tier))pieces.set(tier,split(tier,palette))
   for(const part of pieces.get(tier)){
    const {shape,name,sx,sz}=part
    let x=0,y=0,z=0,yaw=0,roll=0
    if(name==='mast'){
     y=-245*(incoming?1-ramp(t,.65,.94):ramp(t,0,.24))
    }else if(name==='drum'){
     const drop=incoming?1-ramp(t,.48,.74):ramp(t,.22,.48)
     if(drop===1)continue
     y=-164*drop-4*snap
     yaw=(incoming?-1:1)*drop*Math.PI*.67
    }else{
     const corner=sx&&sz
     const delay=corner?(sx===sz ? .05 : .10):0
     const drop=incoming?1-ramp(t,.46+delay,.72+delay):ramp(t,.14+delay,.37+delay)
     if(drop===1)continue
     const open=incoming?1-ramp(t,.70+delay*.6,.91+delay*.4):ramp(t,.02+delay,.20+delay)
     const reach=(corner?4:9)*open-3*snap-28*drop
     // Hinge near the armour centre to keep the sweep inside the tile.
     roll=-sx*open*(corner?.32:.39)
     const px=sx*(corner?72:96)
     x=sx*reach+px*(1-Math.cos(roll))+78*Math.sin(roll)
     y=78*(1-Math.cos(roll))-px*Math.sin(roll)-204*drop+7*open
     z=sz*reach
     if(!sx)y+=16*open
    }
    // Skip a whole assembly if even the highest rotated corner is below deck.
    const {min,max}=shape.boundingBox
    if(y+max.y*Math.cos(roll)+(roll<0?min.x:max.x)*Math.sin(roll)<=15)continue
    place(shape,shape,moving,b.x+x*S,deck+y*S,b.y+z*S,S,S,S,yaw,roll)
   }
   const retract=incoming?1-ramp(t,.64,.91):ramp(t,0,.23)
   if(retract<1){
    const yaw=-(b.yaw||0)+(incoming?-1:1)*retract*Math.PI*.8
    const y=h+(160-242*retract-7*snap)*S
    place(10+tier,geometry(10+tier),moving,b.x,y,b.y,S,S,S,yaw)
    if(!tier)place('coreBarrel',geometry('coreBarrel'),moving,b.x,y+35*S,b.y,S,S,S,yaw)
   }
  }
 }
 transform.dispose=release=>{
  for(const parts of pieces.values())for(const {shape} of parts)release(shape)
  release(drive)
  moving.dispose()
 }
 return transform
}
