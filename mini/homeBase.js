import {mid} from '../battle/map.js'
import {region} from '../battle/region.js'
import {tiles,outerRing} from './board.js'
import {arrange} from './campaign.js'
import {byName} from './library.js'
import {ease} from './transitions.js'

const demo=['机场','矿场','雷达站','兵工厂','战车工厂','哨戒炮']
const garrison=['步枪兵','武装吉普','机枪兵','步枪兵','防空兵','坦克','步枪兵','步枪兵']
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const homeEdge=w=>w-Math.max(266,Math.min(304,w*.322))

// Use the field's formation and patrol simulation on an isolated, bounded roster.
export function homeBase(run){
 const live=run?.land.some(t=>t?.name)
 const land=tiles.map((_,i)=>live?(run.land[i]?.name?{...run.land[i]}:null):
  demo[i]?{name:demo[i],level:i===2?2:3}:null)
 const army=garrison.slice()
 if(land.some(t=>t?.name==='机场'))army.push('直升机','战斗机')
 const base={showcase:true,demo:!live,zone:live?run.zone:0,mission:live?run.mission:null,land,army,cash:0,hp:3200,tier:live?run.tier??0:3,
  squadStart:0,squadCount:garrison.length}
 arrange(base)
 if(base.flights){
  base.patrolBound=region(base.zone).spawn+27
  base.wings=Object.values(base.flights).map(flight=>({flight,item:byName[army[flight.slot]]}))
 }
 const ring=outerRing(base)
 const pin={x:mid,z:0,limit:12000}
 let last,angle=-.48
 const state={base,pin,live:!!live,time:0,
  pose(now,u,v,edge){
   const dt=last==null?0:clamp((now-last)/1000,0,.1)
   last=now;state.time+=dt
   angle+=.045*dt*ease(state.time/1.2)
   const distance=(2740+Math.max(0,ring-1)*1300)*clamp(510/edge,.99,1.18)
   state.lensDirty=pin.u!==u||pin.v!==v||state.angle!==angle||state.distance!==distance
   pin.u=u;pin.v=v
   state.angle=angle;state.distance=distance
  }
 }
 return state
}
