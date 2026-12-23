import {weaponMode} from '../attackVisuals.js'
import {invader} from '../../battle/enemies/catalog.js'
import core from '../buildings/core/core.json' with {type:'json'}
// Relative gain, minimum spacing (ms), priority. High priority cues can interrupt fire.
export const cues={
 tap:[.14,55,2],select:[.19,90,2],deny:[.23,170,2],coin:[.19,170,2],
 transform:[.42,180,3],upgrade:[.32,200,3],tech:[.22,150,2],victory:[.42,900,4],defeat:[.40,900,4],
 warning:[.55,1200,4],machine:[.13,280,0],
 wave:[.32,600,3],alert:[.27,1500,3],build:[.38,220,3],repair:[.28,180,2],
 move:[.24,140,2],deploy:[.26,150,2],radio:[.17,140,2],radar:[.16,180,2],
 order:[.23,130,2],engine:[.28,400,2],takeoff:[.24,750,2],power:[.22,220,2],
 laser:[.15,150,0],electric:[.16,195,0],plasma:[.21,220,0],
 rifle:[.126,106,0],sniper:[.18,295,0],cannon:[.24,245,0],blast:[.26,330,1],
 collapse:[.32,460,2],rocket:[.19,310,0]
}
export const knownCue=name=>typeof name==='string'&&Object.prototype.hasOwnProperty.call(cues,name)
const byMode={
 machine:'machine',fighter:'machine',twin:'machine',sniper:'sniper',
 missile:'rocket',salvo:'rocket',pods:'rocket',drone:'rocket',
 long:'cannon',cannon:'cannon',mortar:'cannon',howitzer:'cannon',grenade:'cannon',bomb:'cannon',
 rail:'electric',jammer:'electric',pulse:'laser',prism:'laser',ion:'plasma',plasma:'plasma'
}
export function weaponCue(g,mode=weaponMode(g)){
 if(mode==='missile')return 'rocket'
 if(g.tier!=null)return core.arsenal[g.tier]?.sound??'rifle'
 if(g.k!=null&&invader[g.k])return invader[g.k].sound
 return g.item?.defense?.sound??byMode[mode]??(g.item?.blast?'cannon':'rifle')
}
