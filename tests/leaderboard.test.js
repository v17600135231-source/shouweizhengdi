import test from 'node:test'
import assert from 'node:assert/strict'
import {ranking} from '../mini/leaderboard.js'
import {stageTotal} from '../battle/season.js'

test('local results prefer stars then time and keep untimed clears',()=>{
 const source={stars:{'0-0':2,'0-1':3,'0-2':3,'0-3':3},times:{'0-0':25,'0-2':55,'0-3':42}}
 const board=ranking({'v2.7':source},'v2.7')
 assert.deepEqual(board.rows.map(r=>r.stage),[3,2,1,0])
 assert.equal(board.perfect,3)
 assert.equal(board.next,board.id)
})

test('empty season and historical clears keep independent totals',()=>{
 const records={'v1.0':{stars:{'0-0':3}}}
 const current=ranking(records,'v2.7')
 assert.equal(current.rows.length,0)
 assert.equal(current.total,stageTotal)
 const old=ranking(records,current.current,current.next)
 assert.equal(old.total,60)
 assert.equal(old.rows.length,1)
 assert.equal(old.next,current.id)
})
