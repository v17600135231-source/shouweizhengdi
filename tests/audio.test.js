import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createMixer} from '../mini/audio/mixer.js'
import {cues,knownCue,weaponCue} from '../mini/audio/sounds.js'
import {prefabs} from '../mini/buildings/models.js'
import {buildings} from '../mini/buildings/configs.js'
import {compileFacilities} from '../mini/facilities/catalog.js'
import {fresh,byName} from '../mini/library.js'
import {enter,battle,deploy,acquire} from '../mini/campaign.js'

test('each building owns a model, a config and valid local sounds',()=>{
 assert.deepEqual(Object.keys(prefabs),['core',...buildings.map(b=>b.id)])
 for(const [id,model] of Object.entries(prefabs)){
  const config=JSON.parse(readFileSync('mini/buildings/'+id+'/'+id+'.json'))
  assert.equal(typeof model,'function')
  assert.equal(config.id,id)
  for(const event of id==='core'?['select','destroy','upgrade']:['select','build','destroy','repair','move']){
   assert.ok(knownCue(config.sounds[event]),id+' '+event)
  }
 }
 for(const key of Object.keys(cues)){
  const file='/sfx/'+key+'.mp3',source=readFileSync('public'+file)
  assert.ok(source.length>100)
  for(const target of ['minigames/wechat','minigames/douyin'])assert.deepEqual(readFileSync(target+file),source)
 }
})

test('operations sound overrides inherit defaults and reject unknown keys and URLs',()=>{
 const pack=JSON.parse(readFileSync('docs/buildings.example.json'))
 const def=pack.buildings[0]
 def.sounds={build:'engine'}
 const sounds=compileFacilities(pack).ids.get(def.id).sounds
 assert.equal(sounds.build,'engine')
 assert.equal(sounds.repair,'repair')
 for(const invalid of [null,{build:'https://invalid/'},{oops:'engine'},{move:'constructor'}]){
  def.sounds=invalid
  assert.throws(()=>compileFacilities(pack),/sounds/)
 }
})

test('native voices require interaction, throttle fire, reuse up to six slots and stop in background',()=>{
 const nodes=[],played=[]
 let time=0
 const audio=createMixer({createInnerAudioContext(){
  const node={play(){played.push(this.src)},onError(){},onEnded(cb){this.end=cb},stop(){this.stopped=true}}
  nodes.push(node)
  return node
 }},true,()=>time)
 audio.play('tap')
 assert.equal(nodes.length,0)
 audio.resume()
 for(let i=0;i<100;i++)audio.play('rifle')
 time=50
 audio.play('rocket')
 assert.equal(played.length,1)
 for(let i=0;i<12;i++){time+=110;audio.play('rifle')}
 assert.equal(nodes.length,6)
 audio.play('victory')
 assert.equal(played.at(-1),'sfx/victory.mp3')
 audio.hide()
 assert.ok(nodes.every(n=>n.stopped))
 audio.show()
 audio.play('tap')
 assert.equal(played.length,7)
 audio.resume()
 audio.play('tap')
 assert.equal(played.length,8)
 assert.equal(audio.toggle(),false)
 audio.resume()
 audio.play('wave')
 assert.equal(played.length,8)
 assert.equal(audio.toggle(),true)
 assert.equal(played.at(-1),'sfx/select.mp3')
 assert.equal(nodes.length,6)
})

test('campaign sends firing and impact cues without storing any audio state in a run',()=>{
 const p=fresh()
 enter(p,0)
 const r=p.run
 assert.ok(acquire(r,0))
 assert.ok(deploy(r,byName['兵工厂'],0))
 const events=[]
 const b=battle(r,key=>events.push(key))
 for(let i=0;i<600&&!events.includes('rifle');i++)b.step(1/30)
 assert.ok(events.includes('rifle'))
 b.fire({x:0,y:0,tier:4},b.enemies[0]??{x:5,y:5},true)
 for(let i=0;i<6;i++)b.step(1/30)
 assert.ok(events.includes('rocket')&&events.includes('blast'))
 assert.equal(weaponCue({army:0,item:byName['狙击兵']}),'sniper')
 assert.ok(!('play' in b.r))
})

test('battle music streams on its own looping channel and ships in both games',async()=>{
 const {battleMusic}=await import('../mini/audio/music.js')
 const log=[],node={play(){log.push('play')},pause(){log.push('pause')},stop(){log.push('stop')}}
 const music=battleMusic({createInnerAudioContext(){log.push('create');return node}})
 music.pause();music.stop()
 assert.deepEqual(log,[])
 music.play('battle');music.pause();music.play('battle');music.stop()
 assert.deepEqual(log,['create','play','pause','play','stop'])
 assert.equal(node.loop,true)
 assert.ok(node.volume>0&&node.volume<.5)
 assert.equal(node.src,'sfx/battle.mp3')
 const source=readFileSync('public/'+node.src)
 for(const target of ['wechat','douyin'])assert.deepEqual(readFileSync('minigames/'+target+'/'+node.src),source)
})

test('home, battle and boss share one audible channel and resume the battle phrase',async()=>{
 const {battleMusic}=await import('../mini/audio/music.js')
 const log=[]
 const music=battleMusic({createMusic(path){
  const name=path.split('/')[1].split('.')[0]
  const src=readFileSync('public/'+path)
  for(const target of ['wechat','douyin'])assert.deepEqual(readFileSync('minigames/'+target+'/'+path),src)
  return {pause:()=>log.push('-'+name),play:()=>log.push('+'+name),stop:()=>log.push('!'+name)}
 }})
 for(const key of ['home','home','battle','boss','boss','battle'])music.play(key)
 assert.deepEqual(log,['+home','-home','+battle','-battle','+boss','!boss','+battle'])
})

test('shared infantry rigs and specialized weapons retain distinct weapon sounds',()=>{
 for(const [name,key] of Object.entries({机枪兵:'machine',步枪兵:'rifle',磁轨射手:'electric',迫击炮兵:'mortar',脉冲步兵:'laser',重装外骨骼兵:'plasma',轰炸机:'bomb',自行高炮:'flak',战斗机:'gatling',火焰喷射塔:'flame',加特林炮塔:'gatling',轨道标定塔:'orbital'})){
  assert.equal(weaponCue({army:0,item:byName[name]}),key,name)
 }
 assert.equal(weaponCue({k:17}),'beast')
})

test('boss warning fires once before each boss, even when skipping the break',()=>{
 for(const skip of [true,false]){
  const p=fresh()
  enter(p,0)
  delete p.run.perkSeed
  const warnings=[]
  const b=battle(p.run,key=>{if(key==='warning')warnings.push([b.wave,!!b.boss])})
  for(let i=0;i<14000&&!b.won;i++){
   if(skip&&b.intermission)b.ready()
   b.step(.04)
   for(const e of b.enemies)b.ops.hit(e,1e5)
  }
  assert.ok(b.won)
  assert.deepEqual(warnings,[[5,false],[10,false]])
 }
})

test('native mixer reuses a matching idle source and reloads it on error',()=>{
 const nodes=[]
 let now=0
 const mixer=createMixer({createInnerAudioContext(){
  const node={loads:0,plays:0,onError(cb){this.fail=cb},onEnded(cb){this.finish=cb},
   set src(path){this.loads++;this.path=path},play(){this.plays++},seek(){},stop(){}}
  nodes.push(node)
  return node
 }},true,()=>now)
 mixer.resume();mixer.play('tap');mixer.play('rifle')
 for(const node of nodes)node.finish()
 now+=200;mixer.play('rifle')
 assert.equal(nodes[1].plays,2)
 assert.equal(nodes[1].loads,1)
 nodes[1].fail()
 now+=200;mixer.play('rifle')
 assert.equal(nodes[1].loads,2)
 assert.equal(nodes[1].plays,3)
})

test('a late music rejection cannot cancel the resumed playback state',async()=>{
 const {battleMusic}=await import('../mini/audio/music.js')
 let reject,plays=0
 const music=battleMusic({createMusic:()=>({pause(){},play(){
  if(++plays===1)return new Promise((_,fail)=>{reject=fail})
 }})})
 music.play('battle');music.pause();music.play('battle')
 reject(new Error('interrupted'));await Promise.resolve()
 music.play('battle')
 assert.equal(plays,2)
})

test('overlapping gunfire softens while isolated shots retain full volume',()=>{
 let time=0
 const levels=[]
 const mixer=createMixer({createAudioVoice:()=>({start(_,v){levels.push(v)},stop(){}})},true,()=>time)
 mixer.resume()
 for(time of [0,115,230,700])mixer.play('rifle')
 assert.ok(levels[0]>levels[1]&&levels[1]>levels[2])
 assert.equal(levels[3],levels[0])
})

test('WeChat audio disables mute-switch suppression, enables WebAudio SFX and retries on canplay',async()=>{
 const {battleMusic}=await import('../mini/audio/music.js')
 const options=[],created=[]
 const api={
  setInnerAudioOption:o=>options.push(o),
  createInnerAudioContext(cfg){
   const node={cfg,plays:0,paused:true,onEnded(f){this.ended=f},onError(f){this.err=f},
    onPlay(f){this.played=f},onCanplay(f){this.canplay=f},
    play(){this.plays++},pause(){this.paused=true},stop(){this.paused=true}}
   created.push(node)
   return node
  }
 }
 const music=battleMusic(api)
 music.play('home')
 assert.equal(created[0].obeyMuteSwitch,false)
 assert.equal(created[0].plays,1)
 created[0].canplay()
 assert.equal(created[0].plays,2)
 const mixer=createMixer(api,true,()=>1000)
 mixer.resume()
 mixer.play('tap')
 assert.deepEqual(created[1].cfg,{useWebAudioImplement:true})
 assert.equal(created[1].obeyMuteSwitch,false)
 assert.equal(created[1].plays,1)
 created[1].canplay()
 assert.equal(created[1].plays,2)
 assert.ok(options.some(o=>o.obeyMuteSwitch===false&&o.mixWithOther===true))
})
