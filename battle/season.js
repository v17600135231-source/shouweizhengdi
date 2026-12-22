import bundled from './season.json' with {type:'json'}
import {bosses,elites} from './enemies/catalog.js'

export const regions='沙漠边境 废弃城市 冰雪基地 机械工厂 原始森林 生化废墟 地下虫巢 火山荒原 海上平台 月球基地 火星殖民地 星际空间站 破碎行星 虚空领域 宇宙边界'.split(' ')
const prefixes='沙海 残城 冰原 铸钢 林海 毒雾 虫巢 熔岩 深海 月面 赤星 轨道 碎星 虚空 终界'.split(' ')
const sectors='前哨 峡口 补给站 哨塔 隧道 枢纽 断桥 兵站 要塞 核心'.split(' ')
export const perRegion=sectors.length,perZone=5
export const zones=prefixes.flatMap(p=>sectors.map(s=>p+s))
zones.splice(0,12,...'暮谷隘口 赤沙干河 冰湖哨站 雨港群岛 钢铁城区 黑岩隧道 风暴高原 滨海湿地 炼钢厂 盐湖荒原 集装箱港 联合基地'.split(' '))
export const stageTotal=zones.length*perZone
export const campaignKey='valley.campaign.v2'
const object=o=>o&&typeof o==='object'&&!Array.isArray(o)
function check(ok,where){
 if(!ok)throw Error('战役配置无效 · '+where)
}
const integer=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi
const seed=n=>integer(n,1,2147483646)
export const minWaves=10,maxWaves=40
export function stageCounts(pack,id){
 const base=pack.waveCounts
 const count=base[perZone-1]+Math.floor(id/perRegion)
 return pack.overrides[id+1]?.waveCounts??(id===0?base:Array(perZone).fill(count))
}
const counts=v=>Array.isArray(v)&&v.length===perZone&&Array.from(v).every((n,i)=>integer(n,minWaves,maxWaves)&&(!i||n>=v[i-1]))
const validKeys=(o,keys)=>object(o)&&Object.keys(o).every(k=>keys.includes(k))
export function validateSeason(pack){
 check(validKeys(pack,['version','revision','seed','waveCounts','overrides'])&&pack.version===2,'version')
 check(integer(pack.revision,1,999999)&&seed(pack.seed)&&counts(pack.waveCounts),'revision / seed / waveCounts')
 check(object(pack.overrides),'overrides')
 for(const [id,d] of Object.entries(pack.overrides)){
  check(String(+id)===id&&integer(+id,1,zones.length)&&validKeys(d,['theme','seed','cash','health','waveCounts','boss','elite','specialty']),'战区 '+id)
  if('theme' in d)check(integer(d.theme,0,7),id+' theme')
  if('seed' in d)check(seed(d.seed),id+' seed')
  if('cash' in d)check(integer(d.cash,960,5000),id+' cash')
  if('health' in d)check(Number.isFinite(d.health)&&d.health>=.5&&d.health<=3,id+' health')
  if('waveCounts' in d)check(counts(d.waveCounts),id+' waveCounts')
  if('boss' in d)check(d.boss===null||bosses.some(b=>b.id===d.boss),id+' boss')
  if('elite' in d)check(d.elite===null||elites.some(e=>e.id===d.elite&&e.zone<=+id),id+' elite')
  if('specialty' in d)check([6,8,9,10,11,12,13,14,16].includes(d.specialty),id+' specialty')
 }
 let last=0
 for(let id=0;id<zones.length;id++){
  const values=stageCounts(pack,id)
  check(values[0]>=last&&values[perZone-1]<=maxWaves,'波次递增 · '+(id+1))
  last=values[perZone-1]
 }
 return pack
}
export const defaults=validateSeason(bundled)
export function seasonFor(api){
 try{
  const raw=api?.getStorageSync?.(campaignKey)
  if(!raw)return defaults
  const source=typeof raw==='string'?raw:JSON.stringify(raw)
  check(source.length<=65536,'包体')
  const pack=validateSeason(JSON.parse(source))
  check(pack.revision>defaults.revision,'运营修订号必须高于随包版本')
  return pack
 }catch(err){
  console.warn(err.message,'已回退随包战役')
  return defaults
 }
}
export const seasonId=pack=>'v'+pack.version+'.'+pack.revision
