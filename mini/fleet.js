// Presentation keys describe reusable chassis and payloads, independent of save names.
// name, hull, module, price, population, damage, firing interval, range, description, traits
const ground=[
 ['坦克歼击车','track','long',285,3,182,2.6,204,'驻停伏击，优先攻击装甲',{armor:true,stationary:true}],
 ['自行榴弹炮','track','howitzer',295,3,158,3.1,205,'远距炮击，近身有盲区',{splash:222,minRange:52}],
 ['火箭炮车','truck','salvo',320,3,49,4,194,'连续发射四枚范围火箭',{burst:4,splash:205,minRange:34}],
 ['自行高炮','wheel','twin',200,2,19,.19,166,'双联高炮拦截空中目标',{target:'空中'}],
 ['抢修车','truck','crane',155,2,0,0,0,'每秒恢复一辆战车 35 点生命与防护',{mechanic:35}],
 ['雷达车','truck','dish',175,2,0,0,0,'旋转天线，全军射程提高 15%',{sight:15}],
 ['布障车','wheel','barrier',145,2,10,.7,90,'阻滞近处地面敌人，减速 24%',{barrier:24}],
 ['两栖突击车','amphib','cannon',215,3,33,.62,116,'机动突击，短点射压制',{burst:2,pace:1.2}],
 ['履带运输车','track','cargo',180,2,0,0,0,'运送补给，步兵射速提高 15%',{reload:15}],
 ['重型步战车','track','cannon',300,5,42,.55,126,'重装掩护，建筑减伤 10%',{cover:10,health:920}],
 ['反坦克导弹车','wheel','missile',265,3,159,2.15,172,'优先锁定地面装甲，驻停发射',{armor:true,stationary:true,splash:112}],
 ['自行迫击炮','wheel','mortar',225,2,80,1.6,145,'机动范围火力，近身有盲区',{splash:175,minRange:30}],
 ['无人机发射车','truck','drone',245,3,52,1.2,194,'发射巡飞弹，优先攻击装甲',{armor:true}],
 ['防空导弹车','truck','missile',280,3,138,2.3,225,'远程导弹拦截密集机群',{target:'空中',splash:200}],
 ['装甲回收车','track','crane',185,3,0,0,0,'回收残骸，战后缴获提高 45%',{salvage:45}],
 ['电子战车','wheel','jammer',210,2,0,0,0,'敌军攻击间隔延长 18%',{delay:18}],
 ['架桥车','truck','bridge',190,3,0,0,0,'铺设通道，地面部队行军加速 18%',{mobility:18}],
 ['轻型侦察车','scout','sensor',120,2,11,.25,121,'高速侦察，全军射程提高 8%',{sight:8,pace:1.55}],
 ['轮式救护车','wheel','medical',150,2,0,0,0,'每秒恢复一名步兵 32 点防护',{medic:32}],
 ['消防车','truck','water',145,2,0,0,0,'每秒抢修一处重损设施 36 点',{emergency:36}],
 ['装甲推土车','track','blade',185,3,0,0,0,'前线重盾，为建筑分担伤害',{guard:990,cover:7}],
 ['机动指挥车','wheel','dish',240,3,0,0,0,'驻停后提升地面车辆射速 22%',{stationary:true,convoy:22}],
 ['履带防空车','track','twin',260,3,32,.29,180,'低空压制，降低敌机速度 12%',{target:'空中',jamAir:12}],
 ['重型运输车','truck','cargo',200,5,0,0,0,'每秒恢复一辆战车 64 点生命与防护',{mechanic:64}],
 ['自行架桥坦克','track','bridge',300,5,0,0,0,'重型通道，地面部队行军加速 30%',{mobility:30,guard:760}]
]
const aviation=[
 ['对地攻击机','swept','pods',290,1,36,1.7,135,'低空沿固定方向扫射五次',{role:'strafe',burst:5,pace:1.1}],
 ['轰炸机','heavy','bomb',390,2,119,3.8,147,'纵向地毯轰炸，连续投下五枚炸弹',{role:'carpet',pace:.76,splash:155}],
 ['侦察无人机','drone','sensor',105,1,0,0,0,'点地监视区域，区内敌人移动减慢 25%',{role:'watch'}],
 ['救援直升机','heli','medical',225,1,0,0,0,'每 5 秒抢救一人，恢复 65% 生命与防护',{role:'rescue'}],
 ['倾转旋翼机','tilt','pods',330,3,33,.38,141,'远程高速接敌，近距悬停射速提高 35%',{zone:1,health:295,role:'tilt',target:'全域',pace:1.38}],
 ['截击机','delta','missile',310,1,62,.64,191,'优先截杀轰炸机，对其造成双倍伤害',{zone:1,role:'intercept',target:'空中',pace:1.38}],
 ['电子战机','swept','jammer',265,1,12,.6,125,'干扰附近敌方雷达和导弹锁定',{zone:1,role:'jam',target:'全域'}],
 ['侦察机','swept','sensor',195,1,0,0,0,'标记高价值目标，使其受到额外 35% 伤害',{zone:1,role:'mark',pace:1.25}],
 ['巡飞无人机','drone','bomb',115,1,195,9,65,'俯冲自爆，命中后消耗并释放人口',{zone:2,role:'dive',splash:180}],
 ['通信中继机','drone','radar',210,1,0,0,0,'防御塔可协同攻击中继机附近的目标',{zone:2,role:'relay'}],
 ['消防直升机','heli','water',190,1,0,0,0,'灭火并每秒抢修一处建筑 48 点',{zone:2,role:'fire'}],
 ['无人运输机','drone','cargo',165,1,0,0,0,'每 3 秒为两支地面部队补弹，立即装填',{zone:2,role:'supply'}],
 ['海上巡逻机','heavy','pods',260,2,73,1.15,148,'范围炮击，沿航线布设感应炸弹',{zone:2,role:'mine',splash:135}],
]
const future=[
 ['悬浮侦察车','hover','sensor',170,2,20,.4,128,'高速侦察，全军射程提高 12%',{level:2,pace:1.55,sight:12}],
 ['磁轨坦克','hover','rail',340,6,210,2.5,185,'驻停穿甲，优先锁定装甲',{level:3,health:525,stationary:true,armor:true}],
 ['棱镜战车','hover','prism',390,6,105,1.45,158,'棱镜范围打击',{level:4,health:525,splash:225}],
 ['堡垒机甲','mech','twin',590,6,68,.52,150,'重型双炮，分担设施伤害',{level:5,health:755,guard:1350,target:'全域',splash:110}],
 ['离子截击机','delta','ion',290,2,71,.55,210,'离子电弧最多连锁三架敌机',{level:2,health:295,role:'chain',target:'空中',pace:1.5}],
 ['隐形轰炸机','stealth','bomb',420,2,285,3.45,128,'隐形避开雷达，投弹后暴露 2 秒',{level:3,role:'stealth',splash:345}],
 ['空中母舰','carrier','ion',650,4,90,.69,183,'自动释放两架舰载机独立索敌',{level:5,health:410,role:'carrier',target:'全域',splash:154}],
 ['维修蜂群','swarm','medical',120,1,0,0,0,'每秒修复附近最多三个受损目标',{level:2,role:'repair'}],
 ['诱饵机群','swarm','jammer',155,1,0,0,0,'吸引附近敌军火力，诱偏导弹',{level:2,role:'decoy'}],
 ['拦截蜂群','swarm','ion',220,1,0,0,0,'拦截飞行中的火箭和导弹，冷却 1.2 秒',{level:3,role:'shield'}],
 ['攻城蜂群','swarm','bomb',350,2,114,1.34,135,'附着地面装甲目标，令其承伤提高 30%',{level:4,role:'siege',armor:true}]
]
const retired=new Set(['侦察无人机','电子战机','侦察机','通信中继机','抢修车','轮式救护车','消防车','重型运输车','救援直升机','消防直升机','维修蜂群'])
const chassis={track:12,wheel:14,amphib:14,truck:14,scout:11,hover:14,mech:12}
const rotor=new Set(['heli','tilt','swarm'])
export const fleet=[...ground,...aviation,...future].map(([name,hull,payload,cost,population,damage,period,range,info,traits],i)=>{
 if(retired.has(name))return null
 const k=chassis[hull]??(rotor.has(hull)?13:16),flying=k===13||k===16
 const factory=hull==='swarm'?'无人机巢':flying?'机场':'战车工厂'
 const source=traits.level?factory:undefined
 return {name,hull,payload,cost,population,damage,period,range,info,factory,source,group:3,
  icon:k+5,sheet:i,zone:source||flying?0:Math.floor(i/6),
  target:damage?'地面':'支援',blast:!!traits.splash,health:180+population*115,
  pace:flying?1:k===12?.77:1,...traits}
}).filter(Boolean)
