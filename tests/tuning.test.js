import test from 'node:test'
import assert from 'node:assert/strict'
import {configure,applyUnits,validatePatch,definitions} from '../mini/tuning.js'
import {byName,fresh} from '../mini/library.js'
import {unitStats} from '../battle/catalog.js'
import {enter,income,settle} from '../mini/campaign.js'
import {useBuildingPack} from '../mini/facilities/operations.js'
import {facilityMax} from '../mini/strategy.js'

test('operator catalogue and live parameters reach real gameplay and restore on rollback',()=>{
 const list=definitions()
 assert.equal(new Set(list.map(r=>r[0])).size,list.length)
 assert.equal(list.filter(r=>r[0][0]==='s').length,750)
 for(const data of [{u虚构:{cost:1}},{u矿场:{income:10}},{s0_1:{waves:9}},{'s0-0':{waves:20}},{u坦克:{cost:-1}}])assert.throws(()=>validatePatch(data))
 const old=facilityMax('哨戒炮',4)
 configure({eco:{income:6},u步枪兵:{cost:95,damage:24},u矿场:{income:8,lv5:50},u哨戒炮:{health:2120},e6:{health:220},z0:{cash:1250},'s0-0':{waves:11,bonus:555}})
 useBuildingPack({})
 const p=fresh();enter(p,0)
 assert.equal(p.run.cash,1250)
 assert.equal(p.run.mission.stages[0].count,11)
 assert.equal(byName.步枪兵.damage,24)
 assert.equal(byName.步枪兵.cost,95)
 assert.equal(unitStats(6)[2],220)
 assert.equal(facilityMax('哨戒炮',4),old*2)
 p.run.land[0]={name:'矿场',level:5}
 assert.equal(income(p.run),56)
 settle(p,{r:structuredClone(p.run),won:true})
 assert.equal(p.run.cash,1805)
 configure();applyUnits()
 assert.equal(facilityMax('哨戒炮',4),old)
 assert.equal(income(p.run),36)
 assert.equal(byName.步枪兵.cost,65)
})
