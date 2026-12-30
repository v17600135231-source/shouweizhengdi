import {invader} from '../battle/enemies/catalog.js'
import {deckHeight,structureScale,coreScale} from '../battle/defense.js'
import {targetHeight} from './mount.js'

// Resolve the weapon once, at launch. Names are only needed for infantry
// variants that share a rig but do not have their own payload key.
const infantry={
 脉冲步兵:'pulse',磁轨射手:'rail',相位突击兵:'pulse',重装外骨骼兵:'plasma',
 迫击炮兵:'mortar',榴弹兵:'grenade',反坦克兵:'missile',反无人机兵:'pulse',
 烟幕兵:'smoke',电子战兵:'pulse'
}
const arcs={mortar:218,howitzer:158,grenade:96,smoke:96,missile:55,salvo:55,bomb:38}
const beams=new Set(['rail','prism','ion','jammer'])
const sizes={smoke:96,bomb:122,howitzer:108}
const standard=['rifle','sniper','machine','missile','rifle','machine','cannon','machine','cannon','missile','fighter']
const core=['machine','pierce','grenade','twin','missile']
export const shotLife=.14
export const missileLife=.56
export function weaponMode(g){
 if(g.tier!=null)return core[g.tier]
 const w=g.item
 const kind=g.k??(w?.icon-5)
 if(invader[kind]?.weapon)return invader[kind].weapon
 if(kind===21)return 'cannon'
 if(kind===19)return 'pulse'
 if(kind===20)return 'ion'
 return w?.payload||infantry[w?.name]||standard[kind-6]||'rifle'
}
export function structureHeight(b,t){
 if(t.army!=null)return t.flight?t.flight.alt*.85:t.item.group===3?48:32
 return deckHeight(t.site==null?0:t.price/40,b.targets.length-1-b.ruins.length,b.outerRing)+(t.pivot!=null?t.pivot*structureScale:t.site==null?155*coreScale:83*structureScale)
}
export function prepareShot(s,g,target,b,override){
 const mode=s.mode=override??weaponMode(g)
 s.age=0;s.damage=s.runRadius=0;s.victim=null;s.guided=false
 s.life=shotLife;s.arrived=false;s.fixed=false
 s.end=s.enemy?structureHeight(b,target):targetHeight(target.k,target.bossScale)
 s.beam=beams.has(mode)
 s.arc=override?arcs[mode]??0:g.item?.arc??arcs[mode]??0
 if(s.beam)s.duration=.105
 else if(s.arc||s.blast)s.duration=shotLife
 else s.duration=mode==='sniper' ? .052 : .075
 const heavy=s.blast||mode==='missile'
 const lightSize=mode==='sniper'||mode==='long'?41:24
 s.size=sizes[mode]??(heavy?(s.enemy?95:79):lightSize)
}
export function missileHeight(m){
 const t=Math.min(1,m.age/missileLife)
 return (1-t)*m.startHeight+t*m.endHeight+4*m.arc*t*(1-t)
}
