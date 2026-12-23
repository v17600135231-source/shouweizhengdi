import {zones,stageTotal} from '../battle/season.js'

// Snapshot once on entry or revision change, never sort on touch redraws.
export function ranking(records,current,id=current,endless=false){
 const versions=[...new Set([current,...Object.keys(records)])]
 const source=records[id]
 if(endless)return {current,id,next:versions[(versions.indexOf(id)+1)%versions.length],endless:true,rows:source??[]}
 const rows=Object.entries(source?.stars??{}).map(([key,stars])=>{
  const [zone,stage]=key.split('-').map(Number)
  return {zone,stage,stars,seconds:source.times?.[key]}
 }).sort((a,b)=>b.stars-a.stars||(a.seconds??Infinity)-(b.seconds??Infinity)||a.zone-b.zone||a.stage-b.stage)
 return {current,id,next:versions[(versions.indexOf(id)+1)%versions.length],rows,
  total:id==='v1.0'?60:stageTotal,perfect:rows.filter(r=>r.stars===3).length}
}

const white='#eff8ff',mint='#78f1d6',gold='#ffd279',muted='#98b5c6'
function polygon(c,fill,...pts){
 c.beginPath()
 c.moveTo(pts[0],pts[1])
 for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
 c.closePath();c.fillStyle=fill;c.fill()
}
function star(c,x,y,r,color){
 c.beginPath()
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5,d=i%2?r*.48:r
  c.lineTo(x+Math.sin(a)*d,y-Math.cos(a)*d)
 }
 c.fillStyle=color;c.fill()
}
function emblem(c,x,y,grad,rect){
 c.save();c.translate(x,y)
 const glow=c.createRadialGradient?.(0,0,8,0,0,105)
 if(glow){
  glow.addColorStop(0,'#ffb73e52');glow.addColorStop(1,'#ffb73e00')
  rect(-105,-105,210,210,glow,0)
 }
 for(const r of [68,76]){
  c.strokeStyle='#ffd88333';c.lineWidth=.8
  c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()
 }
 for(const side of [-1,1]){
  c.save();c.scale(side,1)
  for(let i=0;i<7;i++){
   c.save();c.rotate(-.29*i-.22);c.translate(0,66)
   polygon(c,grad(-13,16,'#fff1a6','#c37a2a'),0,0,5,-6,20,-11,15,-3,9,0)
   c.restore()
  }
  polygon(c,'#b36620',29,-31,51,-31,48,-12,39,0,21,8,24,0,35,-6,41,-14,44,-25,29,-25)
  polygon(c,'#ffe99b',29,-31,51,-31,48,-12,39,0,43,-12,46,-28,29,-28)
  c.restore()
 }
 polygon(c,grad(9,24,'#a35919','#ffe89c'),-7,10,7,10,6,25,18,33,-18,33,-6,25)
 polygon(c,grad(-40,58,'#fff1a2','#e18d1e'),-36,-39,36,-39,31,-10,23,4,8,15,-8,15,-23,4,-31,-10)
 polygon(c,'#fff5b1',-32,-36,-23,-36,-20,-9,-14,4,-26,-9)
 polygon(c,'#b05b18',28,-36,36,-36,31,-10,23,4,8,15,17,2,24,-12)
 rect(-39,-42,78,7,grad(-42,7,'#ffffdb','#e29a32'),2)
 star(c,0,-13,16,'#a65b1d');star(c,0,-14,12,'#fff5b7')
 polygon(c,'#081927',-21,32,21,32,27,47,-27,47)
 rect(-22,32,44,4,gold,1);rect(-27,45,54,4,'#d88d32',1)
 rect(-11,38,22,5,'#ffe39a',1)
 c.restore()
}

export function drawRanking(c,W,{topWidth=W,viewport={x:0,y:0,width:W,height:420},board,index,text,rect,grad,hits,down,back,play,cycle,turn,mode}){
 const {rows,total,perfect,id,next,endless=false}=board
 const x=Math.round(W*.31)+26,w=W-x-20,mid=x+w/2,left=(x+4)/2
 const pages=Math.ceil(rows.length/5)
 function control(key,cx,cy,width,action){
  if(action)hits.push({id:key,x:cx-width/2,y:cy-23,w:width,h:46,action})
  return down===key?mint:action?white:'#496372'
 }
 function arrow(cx,cy,d,color){
  polygon(c,color,cx-4*d,cy-8,cx-1*d,cy-8,cx+6*d,cy,cx-1*d,cy+8,cx-4*d,cy+8,cx+3*d,cy)
 }
 c.save()
 const {x:sx,y:sy,width:sw,height:sh}=viewport
 rect(-sx,-sy,sw,sh,grad(0,420,'#122c3d','#071620'),0)
 for(let i=-Math.floor(sx/28)*28;i<sw-sx;i+=28)rect(i,-sy,.6,sh,'#6ecaff0a',0)
 for(let i=-Math.floor(sy/28)*28;i<sh-sy;i+=28)rect(-sx,i,sw,.6,'#6ecaff0a',0)
 const backColor=control('rank-back',52,31,92,back)
 arrow(29,31,-1,backColor);text('返回',61,31,15,backColor)
 rect(101,21,1,20,'#395666',0)
 text('排行榜',121,31,22,white,'left',true)
 for(const [i,label] of ['关卡榜','无尽榜'].entries()){
  const cx=241+i*84,active=endless===!!i
  const color=control('rank-mode'+i,cx,31,82,()=>mode(!!i))
  if(active)rect(cx-37,15,74,32,'#214654',6)
  text(label,cx,31,15,active?mint:color,'center',true)
 }
 text('本机',418,31,13,muted)
 const change=id!==next
 const extra=Math.max(0,id.length-5)*10
 const ink=control('rank-version',topWidth-92-extra/2,31,148+extra,change?cycle:null)
 text(id===board.current?'当前赛季':'历史赛季',topWidth-107-extra,31,13,muted,'right')
 text(id,topWidth-98-extra,31,15,change?ink:mint,'left',true)
 if(change)arrow(topWidth-30,31,1,ink)
 rect(20,60,W-40,1,'#385564',0)
 rect(120,59,61,2,mint,0)

 const width=x-36
 rect(20,76,width,322,grad(76,322,'#364751','#172f3e'),10)
 rect(21,77,width-2,320,grad(77,320,'#223747','#102431'),9)
 polygon(c,'#ffffff05',21,86,x-17,230,x-17,284,21,140)
 emblem(c,left,169,grad,rect)
 if(endless){
  text('最高守住',left,267,15,muted)
  text((rows[0]?.waves??0)+' 波',left,301,32,gold,'center',true)
  rect(43,328,width-46,1,'#324a59',0)
  text('本机最佳击杀',42,365,14,white,'left')
  text(rows.reduce((n,row)=>Math.max(n,row.kills),0),x-42,365,19,mint,'right',true)
 }else{
  text('通关进度',left,267,15,muted)
  text(rows.length,left-6,300,34,white,'right',true)
  text('/  '+total,left+4,303,18,muted,'left')
  rect(43,328,width-46,4,'#324a59',2)
  if(rows.length)rect(43,328,Math.max(4,(width-46)*rows.length/total),4,mint,2)
  star(c,52,365,10,gold)
  text('三星通关',70,365,14,white,'left')
  text(perfect,x-42,365,19,gold,'right',true)
 }
 const cols=[x+36,x+80,x+w*.64,x+w-60]
 rect(x,76,w,36,'#213d4e',6)
 ;(endless?['名次','守住波数','击杀','战斗用时']:['名次','关卡','星级','最佳用时']).forEach((label,i)=>text(label,cols[i],94,13,muted,i===1?'left':'center'))
 if(!rows.length){
  for(let i=-1;i<=1;i++)star(c,mid+i*36,185+Math.abs(i)*7,i?14:21,i?'#58798a':gold)
  text(endless?'暂无无尽成绩':'暂无通关记录',mid,235,20,white,'center',true)
  text(endless?'挑战结束后，保留本赛季前 50 名':'通关后，最佳成绩会自动上榜',mid,265,14,muted)
  const color=control('rank-play',mid,321,158,play)
  rect(mid-79,300,158,42,color===mint?'#49c5ad':mint,7)
  text(endless?'挑战无尽':'前往战区',mid-8,321,16,'#082d35','center',true)
  arrow(mid+48,321,1,'#082d35')
 }else{
  rows.slice(index*5,index*5+5).forEach((row,i)=>{
   const n=index*5+i+1,y=139+i*49,accent=[gold,'#c6e3ef','#eea379'][n-1]
   rect(x,y-22,w,44,n===1?'#393934':i%2?'#142c3b':'#172f3e',5)
   if(accent){
    const a=cols[0]
    rect(x,y-13,3,26,accent,1)
    polygon(c,accent,a-13,y-12,a+13,y-12,a+12,y+6,a,y+15,a-12,y+6)
    polygon(c,'#00000022',a,y-12,a+13,y-12,a+12,y+6,a,y+15)
   }
   text(n,cols[0],y,16,accent?'#162635':muted,'center',true)
   if(endless){
    text(row.waves+' 波',cols[1],y,16,white,'left',true)
    text(row.kills,cols[2],y,16,gold,'center',true)
   }else{
    text(zones[row.zone],cols[1],y,16,white,'left',true)
    text((row.zone+1)+'.'+(row.stage+1),cols[1]+91,y,14,muted,'left')
    for(let j=0;j<3;j++)star(c,cols[2]+(j-1)*19,y,9,j<row.stars?gold:'#395362')
   }
   const t=row.seconds==null?null:Math.round(row.seconds*10)
   const time=t==null?'—':String(Math.floor(t/600)).padStart(2,'0')+':'+String(Math.floor(t/10)%60).padStart(2,'0')+'.'+t%10
   text(time,cols[3],y,17,n===1?gold:mint,'center',true)
  })
  text(endless?'波数优先 · 再比击杀和用时':'星级优先 · 同星按用时',x+5,381,13,muted,'left')
  if(pages>1){
   const end=W-44
   arrow(end-126,381,-1,control('rank-prev',end-126,381,48,index?()=>turn(index-1):null))
   text((index+1)+' / '+pages,end-63,381,14,white)
   arrow(end,381,1,control('rank-next',end,381,48,index+1<pages?()=>turn(index+1):null))
  }
 }
 c.restore()
}
