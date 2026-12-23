import {mid} from '../battle/map.js'
import {ease} from './transitions.js'

// The anchor is in renderer coordinates, including the native safe-area offset.
// Use one lens track across the handoff, even if the two layouts differ.
export function baseTransition(home,field,returning=false){
 const start=home?.angle??-.24
 const end=field?.angle??0
 const turn=Math.atan2(Math.sin(end-start),Math.cos(end-start))
 const pin={x:mid,z:0,u:0,v:0,limit:1e8}
 const distance=home?.distance??5200
 const target=field?.distance??3950
 const duration=returning?740:home?.live?920:1160
 let last,elapsed=0
 return {pin,returning,base:home?.base,time:home?.time??0,
  advance(now,width,height){
   // A shader compilation or a foreground resume must not skip the entire pan.
   const dt=last==null?0:Math.min(66,Math.max(0,now-last))
   last=now;elapsed+=dt;this.time+=dt/1000
   const t=Math.min(1,elapsed/duration)
   const p=this.progress=returning?1-t:t
   const f=ease(p),lift=16*f*f*(1-f)*(1-f)
   this.angle=start+turn*f
   this.distance=distance+(target-distance)*f+lift*(home?425:0)
   const pitch=home ? .59 : .82
   this.pitch=pitch+((field?.pitch??.68)-pitch)*f+lift*.072
   pin.x=mid+((field?.x??mid)-mid)*f;pin.z=(field?.z??0)*f
   pin.u=width*.5+((home?.pin.u??width*.5)-width*.5)*(1-f)
   pin.v=height*.5275+((home?.pin.v??height*.5275)-height*.5275)*(1-f)
   this.menu=home?1-ease((p-.025)/.31):0
   this.plots=ease((p-.61)/.24)
   this.hud=ease((p-.73)/.26)
   this.onBase=!!home&&p<.41
   this.retract=home&&!home.live?ease((p-.08)/.33):0
   this.reveal=home?ease((p-.41)/.54):ease(p/.85)
   return t===1
  }}
}
