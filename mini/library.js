import {defenses} from './defenses/catalog.js'
import {fleet} from './fleet.js'
import {specialists} from './specialists.js'
import baseConfig from './buildings/core/core.json' with {type:'json'}
import {catalog,compileFacilities} from './facilities/catalog.js'
import {modern,vehicle,air} from '../battle/catalog.js'
import {plans,required} from '../battle/defense.js'
export const tabs=['建筑库','防御库','兵种库','载具库']
import {zones} from '../battle/season.js'
export {zones}
export const lines={
 兵工厂:'脉冲步兵 磁轨射手 相位突击兵 重装外骨骼兵',
 战车工厂:'悬浮侦察车 磁轨坦克 棱镜战车 堡垒机甲',
 机场:'离子截击机 隐形轰炸机 航空浮台 空中母舰',
 训练中心:'护盾卫士 纳米医疗兵 重力控制兵 蜂群指挥官',
 无人机巢:'维修蜂群 诱饵机群 拦截蜂群 攻城蜂群',
 雷达站:defenses.filter(d=>d.level).map(d=>d.name).join(' ')
}
const lab='科技实验室'
export const items=[]
function add(group,name,icon,cost,info,props={}){
 items.push({group,name,icon,cost,info,...props})
}
add(0,'主基地',0,0,'自动攻击最近的敌军',{damage:baseConfig.damage})
function buildingItem(d){
 const u=d.unlock
 return {group:0,name:d.name,icon:d.icon,cost:d.cost,info:d.info,facility:d,id:d.id,
  zone:u.clearZone,source:catalog.ids.get(u.blueprint)?.name,level:u.level}
}
for(const d of catalog.ids.values())items.push(buildingItem(d))
defenses.forEach((d,i)=>add(1,d.name,d.target==='空中'?6:5,d.cost,d.info,{
 defense:d,defenseIndex:i,damage:d.damage,period:d.period,target:d.target,range:d.range,
 blast:!!d.radius,boost:d.mode==='boost',armor:d.mode==='pierce',
 ...(d.level?{source:'雷达站',facilitySource:'radar',level:d.level}:{})
}))
const vehicleSlots={11:2,12:4,13:3,14:3,16:4}
// Player-only tuning. Enemy waves continue to use the shared modern table.
const playerWeapons={
 步枪兵:{period:.36},
 狙击兵:{damage:96,period:2.25,range:211,sniper:true,stationary:true,info:'远距蹲射 · 近敌时自动转移'},
 机枪兵:{period:.14,info:'中距持续压制'},
 火箭兵:{damage:82,period:2.45,range:124},
 坦克:{period:2.6,range:130},
 战斗机:{damage:48,period:.15}
}
modern.forEach(([name,cost,hp,d,r,t],i)=>{
 const k=i+6
 add(vehicle(k)?3:2,name,k+5,cost,'由'+plans[required(k)].name+'部署',{
  ...(k===13?{role:'hover',info:'近距悬停压制，命中地面敌人减速 35%'}:
     k===16?{role:'fighter',info:'优先缠斗 · 对空伤害 +30%，对地 −22%'}:{}),
  population:vehicleSlots[k]??1,health:hp,guard:k===10?hp:0,factory:plans[required(k)].name,target:k===15?'空中':air(k)?'全域':'地面',
  ...(k===15?{info:'对空直击增伤 15%，爆炸波及附近敌机'}:{}),
  ...(k===9?{armor:true,info:'优先打击地面装甲，命中装甲增伤 30%'}:{}),
  // Player fire intervals are independent of the shared enemy weapon table.
  damage:d,period:t,range:Math.round(65+r*.13),blast:[9,12,15].includes(k),...playerWeapons[name]
 })
})
items.push(...specialists)
for(const t of fleet){
 if(t.source)t.facilitySource=catalog.names.get(t.source).id
 items.push(t)
}
// Distinguish the two-slot weapons by reach, cadence, protection and target.
const advancedInfantry={
 脉冲步兵:{damage:22,period:.32,range:116,health:155,target:'全域',info:'中距脉冲连射 · 可对空'},
 磁轨射手:{damage:152,period:2.25,range:176,health:100,target:'地面',armor:true,info:'远距穿甲 · 对地面装甲伤害提高 30%'},
 相位突击兵:{damage:42,period:.55,range:111,health:205,target:'地面',blast:true,splash:132,pace:1.25,info:'高速突进 · 近距小范围压制'},
 重装外骨骼兵:{damage:144,period:1.6,range:138,health:355,target:'地面',blast:true,pace:.8,info:'重甲慢行 · 范围轰击'},
 护盾卫士:{damage:28,period:.62,range:101,guard:395,target:'地面',info:'高防护 · 分担附近设施受到的伤害'},
 纳米医疗兵:{heal:true,info:'每秒修复基地 14 点'},
 重力控制兵:{slow:true,info:'来敌减速 25% · 不叠加'},
 蜂群指挥官:{boost:true,info:'全军伤害增加 20% · 不叠加'}
}
for(const [source,icons,costs] of [
 ['兵工厂',[11,12,13,15],[110,160,210,330]],
 ['训练中心',[15,11,14,13],[135,170,230,310]],
]){
 lines[source].split(' ').forEach((name,j)=>{
  const stats=advancedInfantry[name]
  add(2,name,icons[j],costs[j],stats.info,{
   source,population:2,facilitySource:catalog.names.get(source).id,level:j+2,factory:source,damage:0,...stats})
 })
}
export const slotsFor=(r,t)=>t.population||1
export const population=r=>r.army.reduce((n,name)=>n+slotsFor(r,byName[name]),0)
export const byName=Object.fromEntries(items.map(x=>[x.name,x]))
if(Object.keys(byName).length!==items.length)throw Error('建筑名称与现有图鉴冲突')
// Installation runs at launch or zone boundaries, never during simulation.
export function installBuildings(pack){
 const next=compileFacilities(pack)
 const other=items.filter(t=>!t.facility)
 const buildings=Array.from(next.ids.values(),buildingItem)
 if(other.some(t=>next.names.has(t.name)))throw Error('建筑名称与现有图鉴冲突')
 const all=[other[0],...buildings,...other.slice(1)]
 Object.assign(catalog,next)
 items.splice(0,items.length,...all)
 for(const k of Object.keys(byName))delete byName[k]
 for(const t of all)byName[t.name]=t
}

export const fresh=()=>({points:0,cleared:0,stars:{},levels:{},run:null})
export function rank(p,name){
 const item=byName[name]
 if(p.sandbox)return name===lab||lines[name]?5:1
 if(item.zone>p.cleared)return 0
 if(item.source)return Number(rank(p,item.source)>=item.level)
 return p.levels[name]||1
}
export function condition(p,item){
 if(rank(p,item.name))return ''
 return item.source?item.source+'图纸 Lv.'+item.level:'通关'+zones[item.zone-1]
}
export function upgrade(p,name,buy=false){
 const lv=rank(p,name)
 if(!lv||lv===5||!(name===lab||lines[name]))return null
 const cost=(name===lab?[60,140,240,360]:[40,80,140,220])[lv-1]
 const zone=[1,3,6,9][lv-1]
 const reason=name===lab?(p.cleared<zone?'先通关'+zones[zone-1]:''):
  rank(p,lab)<=lv?'需要实验室图纸 Lv.'+(lv+1):''
 const blocked=reason||(p.points<cost?'研究点不足':'')
 if(buy&&!blocked){p.points-=cost;p.levels[name]=lv+1}
 const awards=items.filter(t=>t.source===name&&t.level===lv+1).map(t=>t.name)
 return {cost,blocked,reward:awards.join('、')||'生产图纸上限 Lv.'+(lv+1)}
}
