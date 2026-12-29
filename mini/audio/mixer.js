import {cues,knownCue} from './sounds.js'

function nativeVoice(api){
 const node=api.createInnerAudioContext({useWebAudioImplement:true})
 node.obeyMuteSwitch=false
 let finish=null,last='',pending=false
 const end=()=>{pending=false;finish?.();finish=null}
 node.onEnded(end)
 node.onPlay?.(()=>{pending=false})
 node.onCanplay?.(()=>{
  if(pending&&finish){
   pending=false
   try{node.play()}catch{last='';end()}
  }
 })
 node.onError(err=>{console.warn('音效播放失败',last,err);last='';end()})
 return {
  stop(){pending=false;finish=null;node.stop()},
  start(key,volume,done){
   node.volume=volume
   finish=done
   try{
    if(key!==last){
     last=key;pending=true
     node.src='sfx/'+key+'.mp3'
    }else{
     pending=false
     node.seek?.(0)
    }
    if(finish){
     const res=node.play()
     if(!pending||node.paused===false)pending=false
     res?.catch?.(()=>{})
    }
   }catch(error){last='';pending=false;finish=null;throw error}
  }
 }
}
export function createMixer(api,enabled=true,now=Date.now){
 const pool=[],last=Object.create(null)
 let armed=false,hidden=false,lastFire=-Infinity,quietUntil=0
 const available=!!(api.createAudioVoice||api.createInnerAudioContext)
 function resume(){
  if(hidden||!enabled||!available)return
  try{
   api.setInnerAudioOption?.({obeyMuteSwitch:false,mixWithOther:true})
   api.unlockAudio?.();armed=true
  }catch{}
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
  // Prefer a warm voice for repeated fire instead of reloading its source.
  let slot,overlap=0
  for(const s of pool){
   if(priority===0&&s.busy&&s.priority===0&&t-s.time<360)overlap++
   if(!s.busy&&s.key===key){slot=s;if(priority!==0)break}
   if(!slot&&(!s.busy||t-s.time>2400))slot=s
  }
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
   slot.key=key;slot.busy=true;slot.priority=priority;slot.time=t
   last[key]=t
   if(!priority)lastFire=t
   if(key==='warning')quietUntil=t+1400
   const volume=gain*(t<quietUntil&&priority<2 ? .46 : 1)/Math.sqrt(1+overlap)
   slot.voice.start(key,volume,()=>{if(serial===slot.serial)slot.busy=false})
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
