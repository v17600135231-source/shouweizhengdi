import {invader} from '../../battle/enemies/catalog.js'
import core from '../buildings/core/core.json' with {type:'json'}
// Relative gain, minimum spacing (ms), priority. High priority cues can interrupt fire.
export const cues={
 tap:[.14,55,2],select:[.19,90,2],deny:[.23,170,2],coin:[.19,170,2],
 transform:[.42,180,3],upgrade:[.32,200,3],tech:[.22,150,2],victory:[.42,900,4],defeat:[.40,900,4],
 wave:[.32,600,3],alert:[.27,1500,3],build:[.34,160,2],repair:[.28,180,2],
 move:[.24,140,2],deploy:[.26,150,2],radio:[.17,140,2],radar:[.16,180,2],
 order:[.23,130,2],engine:[.28,400,2],takeoff:[.24,750,2],power:[.22,220,2],
 laser:[.15,150,0],electric:[.16,195,0],plasma:[.21,220,0],
 rifle:[.126,106,0],sniper:[.18,295,0],cannon:[.24,245,0],blast:[.26,330,1],
 collapse:[.32,460,2],rocket:[.19,310,0]
}
export const knownCue=name=>typeof name==='string'&&Object.prototype.hasOwnProperty.call(cues,name)
export function weaponCue(g){
 if(g.tier!=null)return core.arsenal[g.tier]?.sound??'rifle'
 const k=g.k??(g.army!=null?g.item.icon-5:null)
 if(['salvo','missile','drone'].includes(g.item?.payload))return 'rocket'
 if(invader[k])return invader[k].sound
 if(k===7)return 'sniper'
 if(k===9||k===15)return 'rocket'
 if(k===12||g.item?.blast)return 'cannon'
 return 'rifle'
}
