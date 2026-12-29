import {insideLoop} from './command.js'
import {glyph,lasso,unlockTag} from './fieldMarks.js'
import {byName} from './library.js'

const mint='#75ebd3',gold='#ffcb68',white='#f6f4e7',muted='#adc6d1'
const lessons=[
 ['解锁与建造','先点标价的六边形，再点锁头买地。','点空地上的加号打开建造栏。','左右滑动翻页，点卡片后确认建造。'],
 ['开局布防','矿场持续产金。首关首次建兵工厂，','会送 10 名步枪兵。再从防御库建','哨戒炮守地面，遇到飞机补防空炮。'],
 ['移动视角','双指一起拖动平移，分合调整远近，','转动两指旋转。建雷达站开启小地图，','点右侧定位图标回到主基地。'],
 ['选兵与指挥','战斗中点一名士兵，或单指画圈','选中多名士兵。再点空地移动，','点敌人集火。点已选人数旁的 × 取消。'],
 ['研发与搭配','通关首个战区后，在主页进入基地。','用研究点先升实验室图纸，再升级','生产图纸。新图纸下个战区生效。'],
 ['守住主基地','整备好后点右下角开始。雷达站用','路标提示来袭方向。守住主基地的','耐久，消灭本关所有波次就能过关。']
]
const builds=[
 ['步兵',['兵工厂','训练中心','步枪兵'],'训练中心紧邻兵工厂，步兵伤害提升 12%。','在兵种卡里点升级，同类士兵一起变强。'],
 ['战车',['科技实验室','战车工厂','悬浮侦察车'],'战车工厂图纸升到 Lv.2，解锁悬浮侦察车。','在战场建好实验室与战车工厂，再部署。'],
 ['防空',['雷达站','防空炮','战斗机'],'雷达站开启小地图和预警路标，射程 +20%。','另建机场部署战斗机，优先争夺制空权。']
]

// Local practice state only. No campaign commands or purchases are issued.
export function tutorial({c,text,rect,panel,button,hit,unitSprite,close,web}){
 let page=0,step=0,start=Date.now(),route=0
 let selected=[]
 const soldiers=[[-65,-18],[-95,22],[-35,22]]
 function turn(i){selected=[];page=i;step=route=0;start=Date.now()}
 function draw(W,hits,press){
  const cx=W/2,x=cx-336,y=57,mid=cx-156
  const [title,...lines]=lessons[page]
  const age=(Date.now()-start)/1000
  const pulse=(1-Math.cos(age*5))/2
  function ring(x,y,r,color,fill){
   c.beginPath();c.arc(x,y,r,0,Math.PI*2)
   if(fill){c.fillStyle=fill;c.fill()}
   c.strokeStyle=color;c.lineWidth=1.6;c.stroke()
  }
  function finger(x,y){
   ring(x,y,11+6*pulse,'#ffdd8788')
   ring(x,y,7,'#fff6d9','#ffbb42')
  }
  function unit(name,x,y,w){unitSprite(byName[name],x,y,w)}
  function trio(names){
   names.forEach((name,i)=>{
    const x=mid+(i-1)*102
    unit(name,x,175,94)
    text(name,x,218,14,white)
    if(i<2)text('+',x+51,177,17,mint)
   })
  }
  function hint(value){text(value,mid,285,14,mint)}
  panel(x,y,672,312,mint,'#173649')
  text('新手教程',x+24,84,17,mint,'left',true)
  text((page+1)+' / '+lessons.length,x+125,84,14,muted,'left')
  lessons.forEach((_,i)=>rect(x+186+i*48,82,42,4,i<=page?mint:'#395465',2))
  text('跳过教程',x+613,84,14,muted)
  hit(x+560,62,104,44,close)
  rect(x+18,111,324,201,'#0a202e',10)
  text(title,x+364,133,23,gold,'left',true)
  lines.forEach((line,i)=>text(line,x+364,174+i*24,15,white,'left'))
  function note(a,b){
   text(a,x+364,265,14,mint,'left')
   text(b,x+364,289,14,muted,'left')
  }
  if(page===0){
   const labels=['点地块','点锁头解锁','点加号','选择矿场','确认建造','矿场已建成，每秒增加 5 金']
   const act=()=>{step++}
   if(step<3){
    c.beginPath()
    for(let i=0;i<6;i++){
     const a=i*Math.PI/3
     c.lineTo(mid+65*Math.sin(a),201-51*Math.cos(a))
    }
    c.closePath();c.fillStyle=step===2?'#196457':'#514939';c.fill()
    c.strokeStyle=step===2?mint:gold;c.lineWidth=2;c.stroke()
    if(step===2)text('+',mid,201,32,mint)
    else if(step===1){
     unlockTag(c,mid,177,mid,212,true)
     text('40',mid+13,177,16,gold)
    }else{
     rect(mid-41,182,82,38,'#122936',6)
     glyph(c,'coin',mid-15,201)
     text('40',mid+17,201,18,gold)
    }
    finger(mid+24,step===1?189:217)
    hit(mid-65,150,130,102,act)
   }else if(step<5){
    panel(mid-61,122,122,139,step===4?gold:mint,'#294b59')
    unit('矿场',mid,165,106)
    text('矿场',mid,203,15)
    text(step===3?'120 金':'确认建造',mid,238,15,step===3?gold:mint)
    finger(mid+35,step===3?179:243)
    hit(mid-61,step===3?122:216,122,step===3?139:46,act)
   }else unit('矿场',mid,195,170)
   hint(labels[step])
   note('试一试，跟着金色触点建一座矿场。','演练不消耗金币，也不会改变布防。')
  }else if(page===1){
   trio(['矿场','兵工厂','哨戒炮'])
   hint('推荐开局  ·  经济、步兵、火力')
   note('点已建好的建筑升级、维修或迁移。','点中央主基地，可升级主塔武器。')
  }else if(page===2){
   const mode=Math.floor(age/2)%3,t=(1-Math.cos(age*Math.PI))/2
   const u=mid+(mode===0?90*(t-.5):0),r=mode===1?36+t*52:63,a=mode===2?t*1.5:0
   c.save();c.translate(u,192);c.rotate(a);unit('主基地',0,0,mode===1?90+t*80:126);c.restore()
   for(const sign of [-1,1])finger(u+sign*r*Math.cos(a),192+sign*r*Math.sin(a))
   hint(['双指平移','双指缩放','双指旋转'][mode])
   if(web)note('中键或 WASD 平移，滚轮缩放，H 回基地。','按住右键拖动旋转，短按右键或 Esc 取消。')
   else note('看金色触点，试着记住三种手势。','移动视角不会给部队下达命令。')
  }else if(page===3){
   const path=press?.id==='practice'?press.path:null
   for(const soldier of soldiers){
    const [dx,dy]=soldier
    if(selected.includes(soldier))ring(mid+dx,195+dy,22,mint,'#164847')
    unit('步枪兵',mid+dx,195+dy,61)
   }
   ring(mid+90,195,32,'#ff9075','#572b30')
   unit('坦克',mid+90,195,83)
   if(!step){
    if(path?.length>1)lasso(c,path)
    else{
     const a=age*3
     ring(mid-65,195,62,'#75ebd388')
     finger(mid-65+62*Math.cos(a),195+62*Math.sin(a))
    }
    hits.push({id:'practice',x:x+18,y:111,w:324,h:201,action:points=>{
     selected=soldiers.filter(([dx,dy])=>points.length>3?insideLoop(points,mid+dx,195+dy):
      Math.hypot(points[0].x-mid-dx,points[0].y-195-dy)<25)
     if(selected.length)step=1
    }})
   }else if(step===1){
    finger(mid+108,207);hit(mid+47,150,86,90,()=>step=2)
   }else{
    c.beginPath()
    for(const [dx,dy] of selected){c.moveTo(mid+dx,195+dy);c.lineTo(mid+55,195)}
    c.strokeStyle=gold;c.lineWidth=2;c.stroke()
   }
   hint(['在左边圈选或点选士兵','点红圈内的敌方坦克','集火命令已下达'][step])
   note('在左侧练习选兵和集火。','移动镜头用双指，单指拖动会圈选。')
  }else if(page===4){
   const [,names,a,b]=builds[route]
   trio(names)
   builds.forEach(([label],i)=>{
    const x=mid-147+i*100
    rect(x,251,94,42,route===i?'#21565a':'#173646',6)
    text(label,x+47,272,15,route===i?mint:white)
    hit(x,248,94,48,()=>route=i)
   })
   note(a,b)
  }else{
   if(!step){
    unit('主基地',mid,184,148)
    glyph(c,'deploy',mid-83,252,mint,1.3)
    rect(mid-49,234,149,36,gold,6)
    text('开始第 1 关',mid+25,252,15,'#132633')
    finger(mid-68,261)
    hit(mid-112,225,58,52,()=>step=1)
    hint('点头盔加号，练习增援')
   }else if(step===1){
    panel(mid-61,122,122,139,gold,'#294b59')
    unit('步枪兵',mid,165,106)
    text('步枪兵',mid,203,15)
    text('确认部署',mid,238,15,mint)
    finger(mid+35,243)
    hit(mid-61,216,122,46,()=>step=2)
    hint('先选兵种，再点确认部署')
   }else{
    unit('步枪兵',mid,193,156)
    hint('增援已到达  ·  点击人口查看扩军加成')
   }
   if(web)note('开战后可点 B 键开增援，空格暂停。','按 1 / 2 切换战斗倍速，Esc 返回或取消。')
   else note('开战后不能建造，仍可点头盔增援。','点左上角暂停，点倍速切换战斗速度。')
  }
  text('可从主页或战斗暂停菜单重看',x+25,340,13,muted,'left')
  if(page)button('上一步',x+398,317,110,46,()=>turn(page-1))
  const last=page===lessons.length-1
  button(last?'完成教程':'下一步',x+513,317,141,46,last?close:()=>turn(page+1),true,15,'attack')
 }
 return {draw,get animated(){return page===2||page===0&&step<5||(page===3||page===5)&&step<2}}
}
