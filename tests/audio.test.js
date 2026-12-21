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
