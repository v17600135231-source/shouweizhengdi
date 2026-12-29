// Track changes use streaming players, never the six short effect slots.
export function battleMusic(api){
 const players=new Map()
 let current=null,playing=false,version=0
 function configureOption(){
  try{api.setInnerAudioOption?.({obeyMuteSwitch:false,mixWithOther:true})}catch{}
 }
 function player(track){
  if(players.has(track))return players.get(track)
  const path='sfx/'+track+'.mp3'
  const volume=track==='home'?.42:.48
  let node
  if(api.createMusic)node=api.createMusic(path,volume)
  else{
   configureOption()
   node=api.createInnerAudioContext()
   node.obeyMuteSwitch=false
   node.loop=true
   node.volume=volume
   // WeChat mobile can drop a synchronous play() called right after assigning src.
   // Retry cleanly once the native file handle reports canplay.
   node.onCanplay?.(()=>{
    if(current===node&&playing&&node.paused!==false){
     try{node.play()}catch{}
    }
   })
   node.onError?.(err=>{
    console.warn('背景音乐播放失败',path,err)
    if(players.get(track)!==node)return
    if(current===node){current=null;playing=false}
    players.delete(track)
    node.destroy?.()
   })
   node.src=path
  }
  players.set(track,node)
  return node
 }
 function pause(){
  if(playing)try{current.pause()}catch{}
  playing=false
 }
 function stop(){
  playing=false
  for(const node of players.values())try{node.stop()}catch{}
  current=null
 }
 function play(track){
  if(!api.createMusic&&!api.createInnerAudioContext)return
  try{
   api.unlockAudio?.()
   const next=player(track)
   if(current===next&&playing)return
   if(current!==next){
    // Resume the battle phrase after a boss. Each boss gets a fresh entrance.
    if(current===players.get('boss'))current.stop()
    else pause()
    current=next
   }
   const token=++version
   playing=true
   next.play()?.catch?.(()=>{if(current===next&&version===token)playing=false})
  }catch{playing=false}
 }
 return {play,pause,stop}
}
