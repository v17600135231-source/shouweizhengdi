import {cues,knownCue} from './sounds.js'

function nativeVoice(api){
 const node=api.createInnerAudioContext()
 let finish=null,last=''
 const end=()=>{finish?.();finish=null}
 node.onEnded(end)
 node.onError(end)
 return {
  stop(){finish=null;node.stop()},
  start(key,volume,done){
   node.volume=volume
   if(key!==last){node.src='sfx/'+key+'.mp3';last=key}
   else node.seek?.(0)
   finish=done
   node.play()
  }
 }
}
export function createMixer(api,enabled=true,now=Date.now){
 const pool=[],last=Object.create(null)
 let armed=false,hidden=false,lastFire=-Infinity,quietUntil=0
 const available=!!(api.createAudioVoice||api.createInnerAudioContext)
 function resume(){
  if(hidden||!enabled||!available)return
  try{api.unlockAudio?.();armed=true}catch{}
 }
 function stop(){
  for(const slot of pool){
   slot.busy=false
   try{slot.voice.stop()}catch{}
  }
  for(const key in last)delete last[key]
  lastFire=-Infinity;quietUntil=0
 }
 function play(key){
  if(!enabled||!armed||hidden||!knownCue(key))return
  const [gain,interval,priority]=cues[key],t=now()
  if(t-last[key]<interval||priority===0&&t-lastFire<75)return
  let slot=pool.find(s=>!s.busy||t-s.time>2400)
  try{
   if(!slot&&pool.length<6){
    slot={voice:api.createAudioVoice?.()??nativeVoice(api),serial:0}
    pool.push(slot)
   }
   if(!slot){
    for(const candidate of pool)if(candidate.priority<priority&&(!slot||candidate.priority<slot.priority))slot=candidate
    if(!slot)return
   }
   if(slot.busy)slot.voice.stop()
   const serial=++slot.serial
   slot.busy=true;slot.priority=priority;slot.time=t
   last[key]=t
   if(!priority)lastFire=t
   if(key==='warning')quietUntil=t+1400
   slot.voice.start(key,t<quietUntil&&priority<2?gain*.46:gain,()=>{if(serial===slot.serial)slot.busy=false})
  }catch{if(slot)slot.busy=false}
 }
 return {
  play,resume,stop,
  toggle(){enabled=!enabled;if(enabled){resume();play('select')}else stop();return enabled},
  hide(){hidden=true;armed=false;stop();api.suspendAudio?.()},
  show(){hidden=false},
  get enabled(){return enabled}
 }
}
