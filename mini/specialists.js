// Each specialist uses an existing soldier rig and weapon. Numeric overrides are
// per class, never per recruited instance. zone counts completed campaigns.
export const specialists=[
 ['侦察兵',6,75,9,.4,126,'全军射程提高 6%',{sight:6}],
 ['医疗兵',6,90,0,0,0,'每秒恢复一名步兵的生命和防护',{medic:14}],
 ['工兵',6,95,0,0,0,'每秒抢修受损最重的外围设施',{repair:12}],
 ['迫击炮兵',9,150,84,2.8,182,'远程范围轰击，近身 48 内无法开火',{blast:true,minRange:48}],
 ['突击兵',8,85,14,.22,77,'短程连射，行军更快',{pace:1.25}],
 ['通信兵',6,100,8,.5,102,'主塔与防御设施射速提高 10%',{towerSpeed:10}],
 ['榴弹兵',9,120,47,1.35,113,'榴弹范围压制轻步兵',{blast:true,splash:148}],
 ['精确射手',7,115,49,1.24,125,'优先射击地面步兵',{antiPersonnel:true}],
 ['弹药兵',6,95,0,0,0,'步兵射速提高 12%，同类不叠加',{reload:12}],
 ['反坦克兵',9,145,112,2.5,138,'优先打击装甲，移动时停火',{armor:true,stationary:true}],
 ['警卫兵',10,110,18,.44,85,'高防护，分担附近设施受到的伤害',{guard:280}],
 ['反无人机兵',15,130,30,.72,166,'干扰敌军航空单位，降低飞行速度',{target:'空中',jamAir:15}],
 ['无人机操控员',6,125,11,.55,120,'远程观察，全军射程提高 10%',{sight:10}],
 ['救护兵',6,115,0,0,0,'每秒优先恢复防护耗尽的步兵',{medic:23}],
 ['维修兵',6,110,0,0,0,'每秒恢复一辆地面载具的生命和防护',{mechanic:26}],
 ['烟幕兵',9,125,12,1.4,110,'掩护基地，建筑减伤 12%，射程降低 4%',{cover:12,fog:4}],
 ['空降兵',6,120,20,.34,98,'出门后快速前进，机动增援',{pace:1.45}],
 ['电子战兵',6,140,8,.58,120,'干扰敌军火控，延长攻击间隔 12%',{delay:12}],
 ['前沿观察组',7,90,13,.92,147,'驻停时扩大范围武器射程 18%',{observer:18,stationary:true}],
 ['战地消防组',10,75,0,0,0,'抢修耐久不足一半的外围设施',{emergency:22}],
 ['机降步兵',6,115,21,.36,111,'快速转场，驻停后点射',{pace:1.5,stationary:true}],
 ['两栖侦察组',6,100,11,.35,110,'机动侦察，全军射程提高 8%',{pace:1.3,sight:8}],
 ['车辆引导组',6,80,7,.6,97,'地面车辆射速提高 15%',{convoy:15}],
 ['搜救组',6,85,0,0,0,'每秒恢复主基地耐久',{rescue:9}],
 ['信号保障组',6,95,9,.56,99,'主塔与防御设施射速提高 14%',{towerSpeed:14}],
 ['山地步兵',7,105,56,1.5,158,'远距射击，行军较慢',{pace:.9}]
].map(([name,k,cost,damage,period,range,info,traits],i)=>({
 name,icon:k+5,group:2,specialist:true,cost,damage,period,range,info,factory:'兵工厂',
 zone:i>=18?1:1+Math.floor(i/6),population:i>=18?2:1,target:'地面',...traits
}))

export const supportKeys=['sight','towerSpeed','reload','jamAir','cover','fog','delay','observer','convoy','mobility','salvage','barrier']
export function supportState(){
 return Object.fromEntries(supportKeys.map(key=>[key,0]))
}
const auras=new WeakMap()
export function supportTick(b,tick){
 const fx=b.support
 for(const key of supportKeys)fx[key]=0
 for(const u of b.units){
  const w=u.item
  if(u.offline||u.deploying||u.flight?.age<1||(!w.specialist&&!w.hull)||w.stationary&&u.moving)continue
  let keys=auras.get(w)
  if(!keys){
   keys=supportKeys.filter(key=>w[key])
   auras.set(w,keys)
  }
  for(const key of keys)fx[key]=Math.max(fx[key],w[key]*(key==='fog'?1:u.strength))
  if(!tick)continue
  if(w.medic||w.mechanic){
   let pick
   for(const v of b.units){
    if(!v.guardMax||v.deploying||v.hp<=0||v.guard>=v.guardMax&&v.hp>=v.max||(v.item.group===2)!==!!w.medic)continue
    if(!pick||Math.min(v.hp/v.max,v.guard/v.guardMax)<Math.min(pick.hp/pick.max,pick.guard/pick.guardMax))pick=v
   }
   if(pick){
    const amount=Math.round((w.medic||w.mechanic)*u.strength)
    pick.hp=Math.min(pick.max,pick.hp+amount)
    pick.guard=Math.min(pick.guardMax,pick.guard+amount)
   }
  }
  if(w.repair||w.emergency){
   let pick
   for(const t of b.targets)if(t.site!=null&&t.hp>0&&t.hp<t.max*(w.emergency ? .5 : 1)&&
    (!pick||t.hp/t.max<pick.hp/pick.max))pick=t
   if(pick)pick.hp=Math.min(pick.max,pick.hp+Math.round((w.repair||w.emergency)*u.strength))
  }
 }
}

// Soldiers and vehicles can absorb part of a nearby building hit until their
// protection is depleted. Support troops replenish it without changing rank.
export function guardHit(b,target,damage){
 let pick,best=Infinity
 for(const u of b.units||[]){
  if(!u.guard||u.deploying||u.hp<=0)continue
  const d=(u.x-target.x)**2+((u.y-target.y)*17/15)**2
  if(d>85**2)continue
  const score=d-(u.item.guard?85**2:0)
  if(score<best){best=score;pick=u}
 }
 if(!pick)return damage
 const share=Math.min(pick.guard,Math.round(damage*(pick.item.guard ? .38 : .16)))
 if(share&&pick.item.group===3&&pick.guard>=pick.guardMax*.32&&pick.guard-share<pick.guardMax*.32){
  pick.smokeUntil=b.visualTime+3
  b.defense?.flash(pick.x,pick.y,42,45,'cannon')
 }
 pick.guard-=share
 return damage-share
}
