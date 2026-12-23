import {battleSlots,capacity,maxPopulation} from './population.js'
import {ignite} from './burnDamage.js'
import {chainTarget} from './chainTargets.js'
import {air,vehicle} from '../battle/catalog.js'
import {perZone} from '../battle/season.js'

// IDs, not translated labels or functions, survive the next small stage.
export const upgrades=[
 ['fire','燃烧弹','主炮点燃目标 2 秒','每秒 +8 伤害','ff9664'],
 ['loader','高速装填','主炮射速','+12%','64e8cf'],
 ['scope','远程校准','全军与炮塔射程','+6%','71d7ff'],
 ['repair','纳米维修','主基地每秒恢复','+5 耐久','62eabc'],
 ['armor','复合装甲','所有建筑减伤','+6%','81c5ff'],
 ['frost','低温力场','敌军移动减速','+6%','87eaff'],
 ['flak','空域封锁','对空伤害','+18%','85caff'],
 ['pierce','穿甲弹芯','对地面载具伤害','+15%','ffb17a'],
 ['execute','弱点锁定','对半血以下敌人增伤','+12%','ff8484'],
 ['expand','扩军令','本战区人口上限','+10 人口','77ecd1'],
 ['arc','电磁连锁','主炮电弧跳向附近一敌','+35% 主炮伤害','baabff',1],
 ['rocket','追击导弹','主炮每 5 发追加导弹','+100% 主炮伤害','ff9961',1],
 ['hunter','首领猎手','对首领伤害','+24%','ff8e92',1],
 ['power','火力过载','全军与炮塔伤害','+10%','ffb55b',1],
 ['aegis','开局护盾','每波前 8 秒建筑减伤','+15%','74e5ff',1],
 ['jam','脉冲干扰','敌军攻击冷却延长','+12%','d2a1ff',1],
 // A long zone can outlast every permanent upgrade.
 ['surge','弹药空投','下一波全军增伤','+30%','ffac68',2],
 ['bunker','临时壁垒','下一波建筑减伤','+25%','85bdff',2],
 ['freeze','极寒风暴','下一波敌军减速','+25%','85edff',2]
].map(([id,name,desc,value,color,tier=0])=>({id,name,desc,value,color:'#'+color,tier}))
export const combos=[
 ['fire','arc','电弧传播燃烧'],
 ['loader','rocket','每 4 发追击一次'],
 ['armor','repair','基地自修翻倍'],
 ['scope','hunter','首领额外承伤 10%']
]
export function comboFor(id,ranks){
 for(const [a,b,label] of combos)if(a===id&&ranks[b]||b===id&&ranks[a])return label
 return ''
}

export function initAugments(b){
 const r=b.r
 if(!Number.isInteger(r.perkSeed))return
 // Copy only known, serializable ranks, even when an old save supplied an array.
 const ranks={}
 for(const a of upgrades){
  const n=r.perks?.[a.id]
  if(Number.isInteger(n)&&n>=1&&n<=(a.tier===2?1:3))ranks[a.id]=n
 }
 b.perks=r.perks=ranks
 compile(b)
}
function compile(b){
 const p=b.perks
 b.hasPerks=upgrades.some(a=>p[a.id])
 const byKind=b.mods?.byKind??[]
 byKind.length=0
 b.mods={
  byKind,hasExtras:!!(p.fire||p.arc||p.rocket),
  hasDamage:!!(p.power||p.surge||p.flak||p.pierce||p.hunter||p.execute),
  reload:1+(p.loader||0)*.12,range:1+(p.scope||0)*.06,
  heal:(p.repair||0)*5*(p.armor?2:1),
  armor:(1-(p.armor||0)*.06)*(p.bunker ? .75 : 1),aegis:1-(p.aegis||0)*.15,
  slow:(1-(p.frost||0)*.06)*(p.freeze ? .75 : 1),jam:1+(p.jam||0)*.12,
  power:(1+(p.power||0)*.1)*(p.surge?1.3:1),
  air:1+(p.flak||0)*.18,armorDamage:1+(p.pierce||0)*.15,
  weak:1+(p.execute||0)*.12,boss:1+(p.hunter||0)*.24+(p.scope&&p.hunter ? .1 : 0),
  fire:(p.fire||0)*8,arc:(p.arc||0)*.35,rocket:p.rocket||0,interval:p.loader?4:5
 }
}
export function offer(b,wave,boss){
 if(!b.perks||b.draft||b.lost||b.won||wave<=b.lastRewardWave)return
 b.lastRewardWave=wave
 const {r,perks}=b
 if(perks.surge||perks.bunker||perks.freeze){
  delete perks.surge;delete perks.bunker;delete perks.freeze;compile(b)
 }
 if(!boss&&wave%3||wave===b.count&&r.stage===perZone-1)return
 const pool=upgrades.filter(a=>a.tier===Number(boss)&&(perks[a.id]||0)<3&&
  (a.id!=='expand'||battleSlots(r)<=20&&capacity(r)<=maxPopulation-10))
 const remaining=pool.length<3?pool.splice(0):[]
 if(!pool.length)pool.push(...upgrades.filter(a=>a.tier===2))
 // A restart replays the same drop for the same zone and choices.
 let seed=(r.perkSeed^Math.imul(r.stage+1,2654435761)^Math.imul(wave,2246822519))>>>0
 for(let i=pool.length-1;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const j=Math.floor(seed/4294967296*(i+1))
  const tmp=pool[j];pool[j]=pool[i];pool[i]=tmp
 }
 b.draft={wave,boss,choices:remaining.concat(pool).slice(0,3)}
 b.play?.(boss?'tech':'upgrade')
}
export function chooseAugment(b,draft,id){
 if(b.lost||b.won||!draft||draft!==b.draft||!draft.choices.some(a=>a.id===id))return false
 b.perks[id]=(b.perks[id]||0)+1
 b.draft=null
 compile(b)
 b.play?.('transform')
 return true
}
export function outgoing(m,e){
 const base=m.byKind[e.k]??=m.power*(air(e.k)?m.air:vehicle(e.k)?m.armorDamage:1)
 return base*
  (e.boss?m.boss:1)*(e.hp<=e.max*.5?m.weak:1)
}
// Extra attacks share existing effect pools. No recursive procs or timers.
export function coreExtras(b,g,e,damage,origin){
 const m=b.mods
 if(m.fire)ignite(b,e,m.fire,true)
 if(m.arc){
  const nearest=chainTarget(b,e,e,78)
  if(nearest){
   b.ops.arc(e,nearest)
   b.ops.hit(nearest,damage*m.arc,0,e.x,e.y)
   if(m.fire)ignite(b,nearest,m.fire,true)
  }
 }
 if(m.rocket){
  g.rocketCount=(g.rocketCount||0)+1
  if(g.rocketCount>=m.interval){
   g.rocketCount=0
   const target=e.hp>0?e:b.enemies.find(q=>q.hp>0&&(q.x-e.x)**2+(q.y-e.y)**2<=78**2)
   if(target){
    b.fire(g,target,true,origin,'missile')
    b.ops.hit(target,damage*m.rocket,0,g.x,g.y)
   }
  }
 }
}
