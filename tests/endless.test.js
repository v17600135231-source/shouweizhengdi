import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh} from '../mini/library.js'
import {enter,battle,settle} from '../mini/campaign.js'
import {endlessWaves,recordEndless} from '../mini/endless.js'
import {ranking} from '../mini/leaderboard.js'
import {invader} from '../battle/enemies/catalog.js'

test('endless wraps the mission without changing authored waves or boss cadence',()=>{
 const p=fresh();enter(p,0)
 const data=p.run.mission,original=JSON.stringify(data),get=endlessWaves(data)
 for(let i=0;i<1000;i++){
  const [axes,units]=get(i).attack
  assert.ok(axes.every(n=>n>=0&&n<8))
  assert.equal(units.filter(k=>invader[k]?.boss).length,Number((i+1)%5===0))
 }
 assert.equal(JSON.stringify(data),original)
})
test('endless passes the campaign final wave and ranks completed waves only',()=>{
 const p=fresh();enter(p,0)
 const saved=JSON.stringify(p.run)
 const b=battle({...p.run,endless:true})
 const bosses=[]
 for(let i=0;i<18000&&b.wave<12;i++){
  if(b.intermission)b.ready()
  b.step(.04)
  for(const e of b.enemies){
   if(e.boss&&e.hp>0)bosses.push([b.wave,e.finalBoss])
   b.ops.hit(e,1e6)
  }
 }
 assert.equal(b.wave,12)
 assert.deepEqual(bosses,[[5,false],[10,true]])
 b.ready();b.step(.04)
 b.r.hp=0;b.step(.04)
 assert.ok(b.lost&&!b.won&&b.kills>0)
 const score=recordEndless(p,b)
 assert.equal(score.waves,11)
 assert.equal(recordEndless(p,b),undefined)
 settle(p,b)
 assert.equal(JSON.stringify(p.run),saved)
 assert.equal(p.endlessScores[b.r.mission.version].length,1)
})
test('top 50 local endless results use kills then shorter combat time for ties',()=>{
 const p=fresh(),r={endless:true,mission:{version:'v2.1'}}
 for(let i=0;i<80;i++)recordEndless(p,{r,clearedWaves:i,kills:2,time:20})
 for(const kills of [3,1,2])recordEndless(p,{r,clearedWaves:79,kills,time:12})
 const board=ranking(p.endlessScores,'v2.2','v2.1',true)
 assert.equal(board.next,'v2.2')
 assert.equal(board.rows.length,50)
 assert.deepEqual(board.rows.slice(0,4).map(e=>[e.kills,e.seconds]),[[3,12],[2,12],[2,20],[1,12]])
})

test('quitting without any progress cannot place on the board',()=>{
 const p=fresh()
 const result=recordEndless(p,{r:{endless:true},clearedWaves:0,kills:0,time:2})
 assert.equal(result.place,0)
 assert.equal(p.endlessScores,undefined)
})
