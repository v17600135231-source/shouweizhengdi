import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {fresh,byName} from '../mini/library.js'
import {battle,enter,deploy,acquire,settle,improve} from '../mini/campaign.js'
import {upgradeCore,chooseOrder} from '../mini/strategy.js'
import {zones,defaults,validateSeason,seasonId,stageTotal} from '../battle/season.js'
import {chapter} from '../battle/campaign.js'

const args=process.argv.slice(2),path=args.find(v=>!v.startsWith('--'))
const source=path?readFileSync(path,'utf8'):null
if(path)assert.ok(source.length<=65536,'Pack too large')
const pack=path?validateSeason(JSON.parse(source)):defaults
if(path)assert.ok(pack.revision>defaults.revision,'Increment revision before release')
let total=0
for(let z=0;z<zones.length;z++){
 const mission=chapter(z,pack)
 assert.deepEqual(chapter(z,pack),mission)
 total+=mission.attack.length
}
console.log(seasonId(pack),zones.length,'zones',stageTotal,'stages',total,'waves')
if(args.includes('--replay')){
 const single=args.find(v=>v.startsWith('--zone='))
 const start=single?Number(single.slice(7))-1:0,end=single?start+1:zones.length
 assert.ok(Number.isInteger(start)&&start>=0&&end<=zones.length,'Invalid zone')
 let p=fresh(),waves=0
 p.cleared=start
 for(let z=start;z<end;z++){
  enter(p,z,{getStorageSync:()=>source})
  assert.equal(p.run.mission.version,seasonId(pack))
  for(const [i,name] of ['矿场','兵工厂','机场'].entries()){
   assert.ok(acquire(p.run,i))
   assert.ok(deploy(p.run,byName[name],i))
  }
  for(let i=0;i<5;i++){
   const r=p.run
   assert.equal(r.stage,i)
   if(r.options)assert.ok(chooseOrder(r,r.options[2]))
   if(i===0)assert.ok(improve(r,0))
   if(!r.land[2].name)assert.ok(deploy(r,byName['机场'],2))
   // Losing the only airfield now takes its entire fleet out of action.
   if(i>0&&args.includes('--guard-airport'))while(improve(r,2)){}
   while(deploy(r,byName['战斗机'],null)){}
   while(upgradeCore(r)){}
   // Spend earned income on perimeter defense after the opening stage.
   if(i>0)for(let site=3;site<6;site++){
    if(!r.land[site])acquire(r,site)
    if(!r.land[site]?.name)deploy(r,byName['哨戒炮'],site)
    if(r.land[site]?.name)improve(r,site)
   }
   const b=battle(r)
   let wave=1
   for(let j=0;j<b.count*1800&&!b.lost&&!b.won;j++){
    b.step(.04)
    if(b.wave!==wave){
     wave=b.wave
     if(i===0)b.reinforce(byName['战斗机'])
    }
   }
   assert.ok(b.won,'zone '+(z+1)+' stage '+(i+1)+' wave '+b.wave+' hp '+b.r.hp)
   waves+=b.count
   settle(p,b)
   p=JSON.parse(JSON.stringify(p))
  }
 }
 assert.equal(waves,single?chapter(start,pack).attack.length:total)
 assert.equal(Object.keys(p.stars).length,single?5:stageTotal)
 assert.equal(p.cleared,end)
 console.log('Normal economy replay passed',waves,'waves',p.points,'points')
}
