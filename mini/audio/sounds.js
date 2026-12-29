import {weaponMode} from '../attackVisuals.js'
import {invader} from '../../battle/enemies/catalog.js'
import core from '../buildings/core/core.json' with {type:'json'}
// Relative gain, minimum spacing (ms), priority. High priority cues can interrupt fire.
export const cues={
 tap:[.14,55,2],select:[.19,90,2],deny:[.23,170,2],coin:[.19,170,2],
 transform:[.42,180,3],upgrade:[.32,200,3],tech:[.22,150,2],victory:[.42,900,4],defeat:[.40,900,4],
 warning:[.58,1200,4],machine:[.18,240,0],
 wave:[.34,600,3],alert:[.30,1500,3],build:[.38,220,3],repair:[.28,180,2],
 move:[.24,140,2],deploy:[.26,150,2],radio:[.18,140,2],radar:[.17,180,2],
 order:[.23,130,2],engine:[.28,400,2],takeoff:[.24,750,2],power:[.22,220,2],
 laser:[.20,145,0],electric:[.21,185,0],plasma:[.25,210,0],
 flame:[.22,260,0],gatling:[.20,210,0],mortar:[.24,240,0],flak:[.22,210,0],
 bomb:[.22,280,0],orbital:[.28,340,1],beast:[.23,230,0],
 rifle:[.165,102,0],sniper:[.24,280,0],cannon:[.28,235,0],blast:[.30,300,1],
 collapse:[.34,440,2],rocket:[.24,290,0]
}
export const knownCue=name=>typeof name==='string'&&Object.prototype.hasOwnProperty.call(cues,name)
const byMode={
 machine:'machine',fighter:'gatling',twin:'flak',sniper:'sniper',
 missile:'rocket',salvo:'rocket',pods:'rocket',drone:'rocket',
 long:'cannon',cannon:'cannon',howitzer:'cannon',mortar:'mortar',grenade:'mortar',bomb:'bomb',
 rail:'electric',jammer:'electric',pulse:'laser',prism:'laser',ion:'plasma',plasma:'plasma'
}
export function weaponCue(g,mode=weaponMode(g)){
 if(mode==='missile')return 'rocket'
 if(g.tier!=null)return core.arsenal[g.tier]?.sound??'rifle'
 if(g.k!=null&&invader[g.k])return invader[g.k].sound
 return g.item?.defense?.sound??byMode[mode]??(g.item?.blast?'cannon':'rifle')
}
