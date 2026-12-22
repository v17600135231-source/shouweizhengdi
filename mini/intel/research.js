import {rank} from '../library.js'

export const materials={core:'机械核心',tissue:'异化组织',prism:'高维晶体'}
export const traits={
 shield:{name:'护盾',color:'#72dffa'},
 haste:{name:'急速',color:'#ffca62'},
 regen:{name:'再生',color:'#92e68c'}
}
export const plans=[
 {id:'shield',name:'破盾弹头',cost:3,material:'core',level:2,source:'兵工厂',stat:'初始护盾',before:30,after:15,from:'第 3 战区起 · 外骨骼突击兵'},
 {id:'regen',name:'抑制脉冲',cost:3,material:'tissue',level:3,source:'训练中心',stat:'每秒回复',before:4,after:2,from:'第 4 战区起 · 刀锋虫等'},
 {id:'haste',name:'相位阻尼',cost:1,material:'prism',level:4,source:'雷达站',stat:'移速加成',before:25,after:10,from:'第 10 战区起 · 分形机械体'}
]
const planById=Object.fromEntries(plans.map(d=>[d.id,d]))
export function blocked(p,d){
 if(!plans.includes(d))return '未知蓝图'
 if(p.intel?.plans?.[d.id])return '已研发'
 for(const name of ['科技实验室',d.source]){
  if(rank(p,name)<d.level)return name+' Lv.'+d.level
 }
 if((p.intel?.materials?.[d.material]||0)<d.cost)return '材料不足'
 return ''
}
export function develop(p,d){
 if(blocked(p,d))return false
 p.intel.materials[d.material]-=d.cost
 const learned=p.intel.plans??={}
 learned[d.id]=true
 return true
}
export function affixFor(d,r){
 return d.affixes[(r.zone*7+r.stage+d.k)%d.affixes.length]
}
export function equipElite(e,d,r,plans){
 const key=e.affix=affixFor(d,r)
 const plan=planById[key]
 const ratio=(plans?.[key]?plan.after:plan.before)/100
 if(key==='shield')e.barrier=e.barrierMax=e.max*ratio
 if(key==='haste')e.haste=1+ratio
 if(key==='regen')e.regen=e.max*ratio
 e.material=d.drop
}
export function collect(b,e){
 if(!e.material||e.summoned||e.looted||e.hp>0)return
 e.looted=true
 const loot=b.loot??={}
 loot[e.material]=(loot[e.material]||0)+1
}
export function payMaterials(p,b){
 if(!b.loot)return
 const intel=p.intel??={}
 const bag=intel.materials??={}
 for(const [id,n] of Object.entries(b.loot))bag[id]=(bag[id]||0)+n
}
