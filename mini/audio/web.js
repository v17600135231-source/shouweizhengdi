// One decoded buffer per sound, shared across the six mixer slots.
const varied=new Set(['rifle','machine','gatling','flak','sniper','cannon','mortar','rocket','blast','laser','electric','plasma','flame','bomb','beast'])
export function browserAudio(){
 const cache=new Map()
 let context
 function buffer(key){
  if(!cache.has(key)){
   const path=import.meta.env.BASE_URL+'sfx/'+key+'.mp3'
   cache.set(key,fetch(path).then(r=>r.arrayBuffer()).then(bytes=>context.decodeAudioData(bytes)))
  }
  return cache.get(key)
 }
 return {
  unlockAudio(){
   context??=new AudioContext()
   if(context.state==='suspended')context.resume().catch(()=>{})
  },
  suspendAudio(){context?.suspend().catch(()=>{})},
  createMusic(path,volume){
   const song=new Audio(import.meta.env.BASE_URL+path)
   song.loop=true
   const gain=context.createGain()
   gain.gain.value=volume
   context.createMediaElementSource(song).connect(gain)
   gain.connect(context.destination)
   return {
    play:()=>song.play(),
    pause:()=>song.pause(),
    stop(){song.pause();song.currentTime=0}
   }
  },
  createAudioVoice(){
   const gain=context.createGain()
   gain.connect(context.destination)
   let current,version=0
   return {
    stop(){version++;if(current){current.stop();current.disconnect();current=null}},
    start(key,volume,done){
     const token=++version
     buffer(key).then(data=>{
      if(token!==version)return
      const source=context.createBufferSource()
      current=source
      source.buffer=data
      if(varied.has(key))source.playbackRate.value=.95+Math.random()*.1
      source.connect(gain);gain.gain.value=volume
      source.onended=()=>{source.disconnect();if(token===version){current=null;done()}}
      source.start()
     }).catch(()=>{cache.delete(key);done()})
    }
   }
  }
 }
}
