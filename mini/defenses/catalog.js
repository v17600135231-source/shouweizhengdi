import d0 from './sentry.json' with {type:'json'}
import d1 from './flak.json' with {type:'json'}
import d2 from './heavy.json' with {type:'json'}
import d3 from './hunter.json' with {type:'json'}
import d4 from './sam.json' with {type:'json'}
import d5 from './twin.json' with {type:'json'}
import d6 from './gatling.json' with {type:'json'}
import d7 from './sniper.json' with {type:'json'}
import d8 from './flame.json' with {type:'json'}
import d9 from './mortar.json' with {type:'json'}
import d10 from './rocket.json' with {type:'json'}
import d11 from './howitzer.json' with {type:'json'}
import d12 from './ciws.json' with {type:'json'}
import d13 from './longsam.json' with {type:'json'}
import d14 from './laser.json' with {type:'json'}
import d15 from './minefield.json' with {type:'json'}
import d16 from './jammer.json' with {type:'json'}
import d17 from './decoy.json' with {type:'json'}
import d18 from './medic.json' with {type:'json'}
import d19 from './intercept.json' with {type:'json'}
import d20 from './array.json' with {type:'json'}
import d21 from './beam.json' with {type:'json'}
import d22 from './arc.json' with {type:'json'}
import d23 from './rail.json' with {type:'json'}
import d24 from './plasma.json' with {type:'json'}
import d25 from './orbital.json' with {type:'json'}
import d26 from './gravity.json' with {type:'json'}
import d27 from './shield.json' with {type:'json'}
import d28 from './particle.json' with {type:'json'}
import d29 from './quantum.json' with {type:'json'}
export const defenses=[d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,d10,d11,d12,d13,d14,d15,d16,d17,d18,d19,d20,d21,d22,d23,d24,d25,d26,d27,d28,d29]
export const defenseByName=new Map(defenses.map(d=>[d.name,d]))
export const restPitch=d=>d.target==='空中' ? .58 : d.mode==='mortar' ? .95 : d.damage ? .19 : 0
export const towerPivot=level=>108+(level-1)*6
export function towerStats(d,level=1){
 const n=level-1
 return {strength:1+n*.22,rate:1+n*.09,reach:1+n*.055,
  pivot:towerPivot(level),turn:(d.radius?3.9:6.9)+n*.45}
}
