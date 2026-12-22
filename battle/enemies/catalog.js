import hound from './hound.json' with {type:'json'}
import boar from './boar.json' with {type:'json'}
import wasp from './wasp.json' with {type:'json'}
import shuttle from './shuttle.json' with {type:'json'}

import foundry from './foundry.json' with {type:'json'}
import sovereign from './sovereign.json' with {type:'json'}
import vanguard from './vanguard.json' with {type:'json'}
import mantis from './mantis.json' with {type:'json'}
import mammoth from './mammoth.json' with {type:'json'}
import mutant from './mutant.json' with {type:'json'}
import saucer from './saucer.json' with {type:'json'}
import cluster from './cluster.json' with {type:'json'}
import tesseract from './tesseract.json' with {type:'json'}
export const elites=[vanguard,mantis,mammoth,mutant,saucer,cluster,tesseract]
// Switch off a single finale in its JSON without changing other zone slots.
export const deployedBosses=entries=>entries.filter(d=>d.enabled!==false)
import expansion from './expansion.json' with {type:'json'}
export const reinforcements=expansion.filter(d=>!d.boss)
export const bosses=deployedBosses([foundry,sovereign,...expansion.filter(d=>d.boss)])
export const invaders=[hound,boar,wasp,shuttle]
export const invader=[]
for(const d of [...invaders,...bosses,...elites,...reinforcements]){
 invader[d.k]={...d,stats:[d.name,0,d.hp,d.damage,d.reach,d.period]}
}
