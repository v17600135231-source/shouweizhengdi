import {defenseByName} from './defenses/catalog.js'
import {canIssueJeep} from './population.js'
import baseConfig from './buildings/core/core.json' with {type:'json'}
import {catalog} from './facilities/catalog.js'
import {canSwap} from './facilities/grid.js'
import {swapSites} from './board.js'
import {arsenal} from '../battle/towers.js'
import {plans} from '../battle/defense.js'
export {arsenal}
export const balance=r=>r.sandbox?Infinity:r.cash
export function spend(r,amount){
 if(!r.sandbox)r.cash-=amount
}
export function facilityMax(name,level=1){
 if(name===baseConfig.name)return baseConfig.hp
 const d=defenseByName.get(name)??catalog.names.get(name)
 return d?.upgradeHp?.[level-2]??d?.hp??plans.find(p=>p.name===name)?.hp??(name.includes('塔')?1040:1250)
}
export const movesLeft=r=>r.inBattle?0:r.moves??(r.stage>0?1:0)
export function relocate(r,from,to){
 if(r.inBattle||movesLeft(r)<=0||from===to||!r.land[from]?.name||!r.land[to])return false
 const b=r.land[to]
 if(b.name&&r.land.some(s=>s&&!s.name)||!canSwap(r,from,to))return false
 r.moves=movesLeft(r)-1
 swapSites(r,from,to)
 r.history??=[]
 r.history.push([from,to])
 return true
}
export function undoMove(r){
 if(r.inBattle||!r.history?.length)return false
 const [from,to]=r.history.pop()
 swapSites(r,from,to)
 r.moves=movesLeft(r)+1
 return true
}
export function upgradeCore(r){
 const next=arsenal[(r.tier??0)+1]
 if(!next||r.inBattle||balance(r)<next.cost)return false
 spend(r,next.cost)
 r.tier=(r.tier??0)+1
 return true
}
export function coreWeapon(tier){
 const w=arsenal[tier]
 return {...w,range:Math.round(143*w.range/arsenal[0].range),blast:!!w.splash}
}

export const orders={
 subsidy:['设备补贴','下次矿场升级少付 80 金'],
 funds:['战备补给','立即领取 60 金'],
 mobility:['快速转场','本次整备多 2 次迁移'],
 jeep:['试用吉普','下关免费增援一辆吉普'],
 smoke:['临时烟幕','首次遇袭后 15 秒减伤 50%'],
 armor:['强化工事','下关所有建筑减伤 20%'],
 salvo:['火力支援','下关主塔射速提高 25%']
}
export function prepareStage(r,completed=true){
 r.moves=r.stage?1:0
 r.history=[]
 r.directive=null
 r.options=null
 if(!completed||(r.stage!==2&&r.stage!==4))return
 const picked=r.decisions?.[r.stage]
 if(picked)return
 r.options=['subsidy','mobility',r.stage===2?'smoke':'armor']
 refreshOrders(r)
}
export function refreshOrders(r){
 if(!r.options)return
 const mine=r.land.some(s=>s?.name==='矿场'&&s.level<5)
 const movable=r.land.some(s=>s?.name)&&r.land.filter(Boolean).length>1
 if(!mine||r.discount)r.options[0]='funds'
 if(!movable&&r.options[1]==='mobility')r.options[1]='jeep'
 if(r.options[1]==='jeep'&&!canIssueJeep(r))r.options[1]='salvo'
}
export function chooseOrder(r,id){
 if(id==='jeep'&&!canIssueJeep(r))return false
 if(r.inBattle||!r.options?.includes(id)||r.decisions?.[r.stage])return false
 r.decisions??={}
 r.decisions[r.stage]=id
 r.directive=id
 r.options=null
 if(id==='mobility')r.moves+=2
 if(id==='funds')r.cash+=60
 if(id==='subsidy')r.discount=80
 return true
}
