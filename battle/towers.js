import core from '../mini/buildings/core/core.json' with {type:'json'}

// Local muzzle heights and lengths measured from the deck and the yaw axis.
export const {mounts,arsenal}=core
export const sentry={range:560,damage:30,period:.17,speed:2400,ground:true}
export const flak={range:930,damage:85,period:.43,speed:1800,splash:120,aerial:true}
export function gun(b){
 return b.kind===0?arsenal[b.tier]:b.kind===5?sentry:b.kind===6?flak:null
}
