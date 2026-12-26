import {gameName} from './brand.js'
import selection from '../assets/game-icons/selection.json' with {type:'json'}

const names=Object.keys(selection)
const positions=Object.fromEntries(names.map((key,i)=>[key,[i%8*80,Math.floor(i/8)*80]]))

export function iconPainter(ctx,sheet){
 return (name,x,y,size)=>{
  const src=positions[name]
  if(!sheet.ready||!src)return false
  ctx.drawImage(sheet.img,src[0],src[1],80,80,x-size/2,y-size/2,size,size)
  return true
 }
}

export const categoryIcons=['building','defense','infantry','vehicle']
export const hudIcons=['zone','coin','waves','timer']
export const statIcons={
 部署费用:'coin',初始产金:'coin',满级产金:'coin',建筑耐久:'armor',基础耐久:'armor',
 基础防护值:'armor',建造上限:'building',单次伤害:'damage',基础单次伤害:'damage',
 作用目标:'range',占用地块:'tiles',图纸等级:'upgrade',图纸要求:'research',占用人口:'team'
}

const authors={valley:'Valley',lorc:'Lorc',delapouite:'Delapouite',skoll:'Skoll'}
const sources=[...new Map(names.map(key=>[selection[key][0],key])).values()]
export function attribution(W,page,{topWidth=W,text,button,icon,back,select}){
 const pages=Math.ceil(sources.length/12),width=(W-48)/3
 button('‹ 返回',14,9,90,44,back)
 text('图标署名   /   '+gameName,120,31,19,'#eef9ff','left',true)
 button('‹',topWidth-164,9,46,44,page?()=>select(page-1):null)
 text((page+1)+' / '+pages,topWidth-87,31)
 button('›',topWidth-58,9,46,44,page+1<pages?()=>select(page+1):null)
 sources.slice(page*12,page*12+12).forEach((key,i)=>{
  const [author,slug]=selection[key][0].split('/')
  const x=26+i%3*width,y=91+Math.floor(i/3)*62
  icon(key,x+17,y,36)
  text(slug.replace(/-/g,' '),x+46,y-8,13,'#f3f6ff','left',true)
  text(authors[author],x+46,y+10,12,'#83d9cf','left')
 })
 text('Valley 为游戏原创图标   /   其余图标来自 https://game-icons.net/',W/2,334,14)
 text('Game Icons   ·   CC BY 3.0   ·   https://creativecommons.org/licenses/by/3.0/',W/2,360,14,'#ffcf76')
 text('第三方图标已调整配色、描边和尺寸，并合入图集',W/2,389,13,'#a9c6d6')
}
