import {factions,enemies,milestones,claim,thresholds,goals,bonus} from './catalog.js'

const white='#eaf7ff',dim='#9eb9cb',gold='#ffce76',mint='#76efcf'
const inks=['#72cbff','#85f1df','#ffac70','#ffce64','#ff877d','#b3ea75','#81c8f3','#78e6b9','#c09bff','#80ddff','#ffbc82','#acacff']
const groups=factions.map(f=>{
 const units=enemies.filter(e=>e.faction===f.id)
 return {units,bosses:units.filter(e=>e.boss)}
})
function face(c,color,...points){
 c.beginPath()
 for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
 c.closePath();c.fillStyle=color;c.fill()
}
function ring(c,x,y,r,color,line=1){
 c.beginPath();c.arc(x,y,r,0,Math.PI*2)
 c.strokeStyle=color;c.lineWidth=line;c.stroke()
}
function halo(c,size,color){
 const g=c.createRadialGradient(0,0,1,0,0,size)
 g.addColorStop(0,color+'56');g.addColorStop(1,color+'00')
 c.fillStyle=g;c.fillRect(-size,-size,size*2,size*2)
}
// Half crests mirrored about the vertical axis.
function crest(c,x,y,id,color,scale){
 c.save();c.translate(x,y);c.scale(scale,scale)
 halo(c,33,color)
 for(const side of [-1,1]){
  c.save();c.scale(side,1)
  const plate=(...pts)=>face(c,color,...pts)
  const edge=(...pts)=>face(c,side===1?white:color,...pts)
  switch(id){
   case 'modern':
    plate(3,-6,24,-14,20,-5,6,0);plate(5,3,18,-2,14,5,5,9)
    edge(0,-17,6,-8,0,17)
    break
   case 'future':
    plate(4,1,22,-17,14,7,3,15);edge(0,-20,6,-6,0,8)
    break
   case 'machine':
    plate(2,-16,12,-16,20,-6,20,8,12,8,12,-4,2,-10)
    edge(0,-6,9,-1,6,14,0,18);face(c,'#173043',0,0,6,3,0,6)
    break
   case 'swarm':
    plate(2,-6,12,-12,21,-8,18,1,7,4)
    plate(8,6,17,4,12,13,5,11);edge(0,-6,5,4,0,18)
    edge(0,-18,6,-14,0,-10)
    break
   case 'beast':
    plate(3,-9,20,-17,16,-1,9,4,12,-7)
    edge(0,-6,7,1,15,-1,9,11,0,18)
    face(c,'#1d293c',3,6,10,2,8,7)
    break
   case 'insect':
    plate(2,-7,15,-20,9,-7,16,1,11,14,10,3)
    edge(0,-5,8,6,0,19);plate(13,-4,22,-9,19,6)
    break
   case 'colossus':
    plate(7,2,19,-17,17,6,7,13)
    edge(0,-16,8,-10,3,17,0,20)
    break
   case 'infected':
    plate(3,-4,6,-13,14,-17,8,-8,11,0,20,4,15,12,9,6,3,8)
    edge(0,-9,6,0,0,18)
    break
   case 'alien':
    plate(2,-15,20,-2,14,8,5,14,11,1)
    edge(0,-11,6,1,0,18)
    break
   case 'nano':
    for(const [a,b] of [[6,-11],[15,0],[6,11]])plate(a,b-6,a+6,b,a,b+6,a-6,b)
    edge(0,-6,6,0,0,6)
    break
   case 'stellar':
    plate(3,-3,22,-8,10,1,4,3,14,13,3,7)
    edge(0,-21,5,0,0,19)
    break
   default:
    plate(0,-19,17,-10,17,10,0,20,0,15,13,7,13,-7,0,-14)
    edge(0,-10,10,-4,0,2);plate(2,4,10,-1,10,5,2,10)
  }
  c.restore()
 }
 c.restore()
}

export function archive(p,ui,W,state){
 const {c,text,rect,hit,icon}=ui
 const x=Math.round(W*.56),w=W-x-16,mid=x+w/2,step=(x-22)/3
 factions.forEach((f,i)=>{
  const a=16+i%3*step,b=70+Math.floor(i/3)*85,active=state.index===i
  const ink=inks[i],units=groups[i].units
  const seen=units.reduce((n,u)=>n+Number(!!p.intel?.records?.[u.id]),0)
  rect(a,b,step-8,78,active?ink:'#2a4758',7)
  rect(a+1,b+1,step-10,76,active?'#204358':'#132b3b',6)
  if(c)crest(c,a+(step-8)/2,b+28,f.id,ink,.98)
  text(seen+'/'+units.length,a+step-15,b+12,11,active?white:dim,'right')
  text(f.name,a+(step-8)/2,b+61,14,active?ink:white,'center',true)
  if(active)rect(a+step/2-20,b+76,32,2,ink,1)
  hit(a,b,step-8,78,()=>{state.index=i;state.boss=0})
 })
 const f=factions[state.index],ink=inks[state.index],list=groups[state.index].bosses
 const boss=list[state.boss],known=boss&&(p.sandbox||p.intel?.records?.[boss.id])
 rect(x,70,w,333,'#315065',9);rect(x+1,71,w-2,331,'#102838',8)
 const ok=known&&ui.preview?.(x+6,120,w-12,159,boss.k,.64,1.02,0,0)
 if(c){
  c.save();c.translate(mid,199)
  for(const r of [65,75])ring(c,0,0,r,ink+'30')
  for(let i=0;i<24;i++){
   c.rotate(Math.PI/12)
   rect(-.65,-75,1.3,i%3?3:7,ink+'85',0)
  }
  c.restore()
  if(!known)crest(c,mid,199,f.id,ink,2.25)
 }
 if(known&&!ok)ui.sprite(boss.k,mid,200,162)
 text(f.name,x+15,91,18,white,'left',true)
 text(!boss?'首领预告':known?'首领档案':'尚未遭遇',x+w-15,91,13,ink,'right')
 text(f.style,x+15,113,13,dim,'left')
 if(list.length>1){
  for(const dir of [-1,1]){
   const cx=mid+dir*(w/2-29)
   rect(cx-19,176,38,46,'#1b3a4c',7)
   text(dir<0?'‹':'›',cx,198,27,ink)
   hit(cx-24,168,48,62,()=>state.boss=(state.boss+dir+list.length)%list.length)
  }
  list.forEach((_,i)=>rect(mid+(i-(list.length-1)/2)*16-5,309,10,3,i===state.boss?ink:'#385469',1))
 }
 text(boss?.name??f.boss,mid,289,19,white,'center',true)
 rect(x+14,320,w-28,1,'#305161',0)
 for(const [i,line] of [boss?.threat??f.mechanic,boss?.tip??f.counter].entries()){
  const y=343+34*i
  const marked=icon?.(i?'range':'damage',x+27,y,22)
  text(line,x+(marked?47:16),y,14,i?mint:'#ffad96','left')
 }
}

function medal(c,x,y,i,color,ready){
 c.save();c.translate(x,y)
 halo(c,76,color)
 const light=c.createLinearGradient(0,-38,0,34)
 light.addColorStop(0,'#fff4d9');light.addColorStop(.4,color);light.addColorStop(1,color+'88')
 for(const s of [-1,1]){
  c.save();c.scale(s,1)
  face(c,color,3,15,28,21,27,49,15,41,4,54)
  face(c,'#081f32aa',8,21,23,23,23,41,15,35,8,45)
  for(let j=0;j<=i;j++){
   const a=66-j*6,b=-19+j*12
   face(c,light,27,b+5,a,b-6,a-7,b+4,30,b+14)
  }
  c.restore()
 }
 ring(c,0,0,37,color+'70',1)
 c.beginPath();c.arc(0,0,33,0,Math.PI*2);c.fillStyle='#102637';c.fill()
 ring(c,0,0,31,light,4);ring(c,0,0,24,color+'99',1)
 if(ready)ring(c,0,0,43,color+'88',1)
 for(let j=0;j<10;j++){
  const a=j*Math.PI/5,b=a+Math.PI/5,r=j%2?10:22,t=j%2?22:10
  face(c,j%2?color:light,0,0,r*Math.sin(a),-r*Math.cos(a),t*Math.sin(b),-t*Math.cos(b))
 }
 c.restore()
}

const normal=thresholds.slice(-2),bossGoals=goals({boss:true}).slice(-2)
export function rewards(p,ui,W,count){
 const {c,text,rect,icon,button,save,toast}=ui
 const step=(W-40)/milestones.length
 const next=milestones.find(n=>count<n)
 text('图鉴收集',24,87,19,white,'left',true)
 text(count+' / '+enemies.length,120,87,17,mint,'left',true)
 text(next?'再发现 '+(next-count)+' 种敌人解锁下一档':'全部收集奖励已解锁',W-24,87,14,dim,'right')
 const start=20+step/2,end=W-start
 rect(start,172,end-start,3,'#2b4a5e',1)
 milestones.forEach((n,i)=>{
  const x=start+i*step
  if(i&&count>milestones[i-1]){
   const f=Math.min(1,(count-milestones[i-1])/(n-milestones[i-1]))
   rect(x-step,172,step*f,3,mint,1)
  }
 })
 milestones.forEach((n,i)=>{
  const x=start+i*step,done=!!p.intel?.claimed?.[n],ready=!done&&count>=n
  const color=['#ffa977','#a6dfff',gold][i]
  if(c)medal(c,x,171,i,color,ready)
  text('发现 '+n+' 种敌人',x,245,16,white,'center',true)
  const marked=icon?.('research',x-43,272,22)
  text('研究点 +1',x+(marked?12:0),272,15,color,'center',true)
  button(done?'已领取':ready?'领取奖励':'未达成',x-76,287,152,46,ready?()=>{
   if(claim(p,n)){save();toast('已获得 1 研究点')}
  }:null,ready,15,'reward')
 })
 rect(20,349,W-40,54,'#142e3e',7)
 text('击杀增伤',36,376,15,white,'left',true)
 text('下场生效',W-36,376,13,dim,'right')
 for(let i=0;i<2;i++){
  const x=W/2+(i-.5)*(W-244)/2
  for(let row=0;row<2;row++){
   const y=365+row*22
   const marked=icon?.(row?'boss':'infantry',x-82,y,19)
   text(row?'首领':'普通',x-(marked?65:82),y,13,dim,'left')
   text((row?bossGoals[i]:normal[i])+' 次',x+24,y,13,white,'right')
  }
  text('+'+bonus({kills:normal[i]})+'%',x+46,376,20,mint,'left',true)
 }
}
