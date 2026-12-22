import test from 'node:test'
import assert from 'node:assert/strict'
import {campaignKey,defaults,seasonFor,stageTotal,zones,validateSeason} from '../battle/season.js'
import {chapter} from '../battle/campaign.js'
import {battle,enter,forecast,settle} from '../mini/campaign.js'
import {fresh} from '../mini/library.js'
import {migrateCampaign} from '../mini/records.js'
import {zoneMap} from '../mini/zoneMap.js'
import example from '../docs/game-design/season.example.json' with {type:'json'}

test('750 deterministic missions have bounded contiguous waves and reloadable saves',()=>{
 assert.equal(stageTotal,750)
 assert.equal(new Set(zones).size,150)
 let count=0,last=10
 for(let zone=0;zone<zones.length;zone++){
  const mission=chapter(zone)
  assert.deepEqual(mission,chapter(zone,structuredClone(defaults)))
  const p={...fresh(),rankings:{},run:{zone,mission}}
  assert.equal(migrateCampaign(JSON.parse(JSON.stringify(p))),false)
  for(const stage of mission.stages){
   assert.ok(stage.count>=last)
   last=stage.count
  }
  count+=mission.attack.length
 }
 assert.equal(last,28)
 assert.equal(count,15740)
 assert.throws(()=>chapter(150))
 assert.throws(()=>chapter(-1))
})

test('invalid or stale packs revert atomically',t=>{
 t.mock.method(console,'warn',()=>{})
 const load=raw=>seasonFor({getStorageSync:()=>raw})
 for(const raw of ['{','x'.repeat(65537),defaults,{...example,revision:0},{...example,seed:0},{...example,waveCounts:[2]},
  ...[{boss:'fake'},{elite:'vanguard'},{cash:959},{theme:8},{health:5},{specialty:15},{waveCounts:[9,11,12,13,14]},{waveCounts:[10,12,11,13,14]},{waveCounts:[10,11,12,13,15]},{script:'x'}].map(o=>({...example,overrides:{1:o}}))]){
  assert.equal(load(raw),defaults)
 }
 assert.equal(seasonFor({getStorageSync(){throw Error('storage')}}),defaults)
 assert.throws(()=>validateSeason({...example,overrides:{151:{}}}))
 assert.deepEqual(load(JSON.stringify(example)),example)
})

test('a new pack cannot change a saved battle, forecast or another revision’s ranking',()=>{
 let pack=example
 const api={getStorageSync:key=>{assert.equal(key,campaignKey);return pack}}
 const p={...fresh(),sandbox:true}
 enter(p,149,api)
 const r=p.run
 assert.equal(r.cash,1450)
 assert.equal(r.mission.lighting,2)
 r.stage=4
 assert.equal(forecast(r).elite,'荒原兽王')
 pack={...example,revision:9,overrides:{150:{boss:'foundry',waveCounts:[28,28,28,28,28]}}}
 const reload=JSON.parse(JSON.stringify(p))
 assert.equal(migrateCampaign(reload),false)
 const b=battle(reload.run)
 assert.equal(b.count,30)
 b.won=true;b.time=42
 settle(reload,b)
 assert.equal(reload.rankings['v2.8'].times['149-4'],42)
 const points=reload.points
 enter(reload,149,api)
 reload.run.stage=4
 assert.equal(forecast(reload.run).elite,'战争母机')
 const next=battle(reload.run)
 assert.equal(next.count,28)
 settle(reload,{...b,paid:false})
 assert.equal(reload.run.stage,4)
 next.won=true;next.time=81
 settle(reload,next)
 assert.equal(reload.rankings['v2.9'].times['149-4'],81)
 assert.equal(reload.times['149-4'],42)
 assert.equal(reload.points,points)
})

test('old runs retain assets and adopt the longer schedule while broken snapshots use bundled waves',()=>{
 const p=fresh()
 enter(p,0)
 delete p.run.mission;delete p.rankings
 p.run.stage=1;p.run.cash=78;p.stars['0-0']=2;p.times={'0-0':23}
 assert.ok(migrateCampaign(p))
 assert.equal(migrateCampaign(p),false)
 assert.equal(p.run.mission.version,'v2.7')
 assert.equal(p.rankings['v1.0'].times['0-0'],23)
 const b=battle(p.run)
 b.won=true;b.time=76;settle(p,b)
 assert.equal(p.run.stage,2)
 assert.ok(p.rankings['v2.7'].stars['0-1'])
 const cash=p.run.cash
 p.run.mission.attack[0][1]=[9999]
 assert.ok(migrateCampaign(p))
 assert.equal(p.run.cash,cash)
 assert.deepEqual(p.run.mission,chapter(0))
})

test('previewing locked chapters exposes no stage handlers',()=>{
 const c=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})})
 const hits=[]
 zoneMap(c,840,fresh(),140,()=>{},(x,y,w,h,fn)=>hits.push(fn),(_,open)=>assert.equal(open,false),()=>assert.fail())
 assert.equal(hits.length,10)
 for(const hit of hits)hit()
})
