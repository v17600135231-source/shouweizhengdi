import {rank,byName} from '../library.js'
import {materials,plans,blocked,develop,traits} from './research.js'

const white='#edf8ff',dim='#9fbacc'
function insignia(c,x,y,id,color){
 c.save();c.translate(x,y)
 const glow=c.createRadialGradient(0,0,4,0,0,68)
 glow.addColorStop(0,color+'66');glow.addColorStop(1,color+'00')
 c.fillStyle=glow;c.fillRect(-68,-68,136,136)
 c.lineJoin='round';c.lineCap='round'
 function line(col,width,...points){
  c.beginPath()
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.strokeStyle=col;c.lineWidth=width;c.stroke()
 }
 function face(col,...points){
  line(col,.6,...points);c.fillStyle=col;c.fill()
 }
 for(let i=0;i<6;i++){
  c.rotate(Math.PI/3)
  line(color+'68',1,-22,-42,22,-42)
  line(color,2,-5,-42,5,-42)
  line(color+'66',1,0,-47,0,-50)
 }
 const light=c.createLinearGradient(-20,-25,20,26)
 light.addColorStop(0,white);light.addColorStop(.48,color);light.addColorStop(1,color+'66')
 if(id==='shield'){
  face(light,-27,-20,0,-30,27,-20,24,7,15,21,0,32,-15,21,-24,7)
  face('#113c57',-22,-16,0,-24,22,-16,19,5,12,16,0,26,-12,16,-19,5)
  face('#267ba1',0,-24,22,-16,19,5,12,16,0,26)
  line(color,2,-8,-25,-3,-14,-8,-8,1,0,5,8,0,14,7,25)
  line(white,2,1,0,14,-4,19,-1)
  c.rotate(-.72)
  face('#ffbd54',-42,-4,-13,-4,-2,0,-13,4,-42,4,-24,0)
  face(white,-26,-3,-10,-3,1,0,-24,1)
  face(white,0,-14,3,-3,12,0,3,3,0,13,-2,2,-12,0,-2,-2)
 }else if(id==='regen'){
  for(const side of [-1,1]){
   for(let j=0;j<5;j++){
    const yy=side*(8+j*5),r=17*Math.sin(Math.abs(yy)*.097)
    line(color+'99',2,-r,yy,r,yy)
   }
   c.beginPath();c.moveTo(-17*side,-29)
   c.bezierCurveTo(-17*side,-8,17*side,-8,17*side,-1)
   c.bezierCurveTo(17*side,10,-17*side,10,-17*side,29)
   c.strokeStyle=side>0?light:color;c.lineWidth=4;c.stroke()
  }
  for(const [col,width] of [['#0c3030',8],[white,3]])line(col,width,-34,0,-13,0,-7,-9,0,11,7,-14,13,0,34,0)
 }else{
  for(let i=0;i<3;i++){
   const a=-29+i*16
   face(i===2?white:i?light:'#d99032',a,-19,a+11,-19,a+25,0,a+11,19,a,19,a+14,0)
  }
  line(color,3,-28,-10,-19,-10)
  line(color,2,-35,0,-15,0)
  line(color,3,-28,10,-19,10)
  line(white,3,34,-18,34,18)
 }
 c.restore()
}

export function blueprints(p,ui,W){
 const {c,rect,text,icon,hit,save,toast,facility}=ui
 const step=(W-28)/3,w=step-10
 plans.forEach((d,i)=>{
  const x=19+i*step,mid=x+w/2,right=x+w
  const reason=blocked(p,d),learned=p.intel?.plans?.[d.id],color=traits[d.id].color
  const stock=p.intel?.materials?.[d.material]||0
  rect(x,70,w,315,color+'66',9)
  rect(x+1,71,w-2,313,'#102736',8)
  rect(x+1,71,w-2,110,color+'0b',8)
  for(let j=-4;j<=4;j++)rect(mid+j*22,72,.6,108,color+'12',0)
  for(let j=0;j<5;j++)rect(x+2,82+j*22,w-4,.6,color+'12',0)
  text('0'+(i+1),x+13,88,13,color,'left',true)
  if(c)insignia(c,mid,126,d.id,color)
  else icon?.(d.id,mid,126,66)
  text(d.name,mid,201,20,white,'center',true)
  text(d.stat,mid-9,230,13,dim,'right')
  text(d.before+'%',mid+14,230,14,white)
  text('→',mid+42,230,15,dim)
  text(d.after+'%',mid+72,230,18,color,'center',true)
  rect(x+14,249,w-28,1,'#30505e',0)
  icon?.(d.material,x+30,270,29)
  text(materials[d.material],x+51,270,14,white,'left')
  text(stock+' / '+d.cost,right-16,270,15,stock>=d.cost?color:'#ffc779','right',true)
  rect(x+17,288,w-34,3,'#345260',1)
  if(stock)rect(x+17,288,(w-34)*Math.min(1,stock/d.cost),3,color,1)
  for(const [j,name] of ['科技实验室',d.source].entries()){
   const cx=x+13+j*(w-22)/2
   facility?.(byName[name],cx+20,315,48)
   text('Lv.'+d.level,cx+46,315,14,rank(p,name)>=d.level?color:'#ffac85','left',true)
   hit(cx,294,(w-22)/2,41,()=>toast(name+'   Lv.'+rank(p,name)+' / '+d.level))
  }
  rect(x+12,338,w-24,36,learned?color+'20':reason?'#213e50':color,5)
  text(learned?'✓  已研发':reason||'研发',mid,356,15,learned?color:reason?dim:'#102635','center',true)
  hit(x+10,335,w-20,46,()=>{
   if(learned)return
   if(reason){toast(reason==='材料不足'?d.from:'需要 '+reason+' 图纸');return}
   if(develop(p,d)){save();toast(d.name+'已研发，下场战斗生效')}
  })
  hit(x+4,249,w-8,44,()=>toast(d.from))
 })
 text('点击材料查看掉落来源   ·   点击建筑查看图纸等级   ·   研发永久生效',W/2,402,12,dim)
}
