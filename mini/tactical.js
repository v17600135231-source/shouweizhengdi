import {facility} from './facilities/catalog.js'

const isRadar=site=>facility(site)?.id==='radar'&&site.hp!==0
export function radarOnline(r,b){
 // During refit the live network still represents the previous wave.
 return b&&!b.refit?b.network.active.has('radar'):r.land.some(isRadar)
}

export function approachMask(axes){
 let mask=0
 if(axes)for(const axis of axes)mask|=1<<axis
 return mask
}

function fieldPulse(c,x,y,t,color){
 c.save();c.translate(x,y);c.scale(1,.57)
 c.lineWidth=2;c.strokeStyle=color
 for(let i=0;i<2;i++){
  const f=(t*1.3+i*.5)%1,r=10+f*31
  c.globalAlpha=.86*(1-f)
  c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()
 }
 c.restore()
}

// Short, stepped interference arcs use simulation time so pause freezes
// every spark. Two strokes give a bright core without per-unit blur filters.
function disruption(c,x,y,t,hostile){
 const frame=Math.floor(t*15),color=hostile?'#ff507a':'#9958ff'
 c.save();c.translate(x,y)
 if(!hostile)c.scale(.76,.76)
 c.lineJoin='round';c.lineCap='round'
 c.beginPath()
 for(let side=0;side<2;side++){
  const start=t*3.2+side*Math.PI
  for(let i=0;i<9;i++){
   const a=start+i*.28,r=11+((i*13+frame*7+side*3)%9)*.69
   const dx=Math.cos(a)*r,dy=Math.sin(a)*r*.76
   if(i)c.lineTo(dx,dy)
   else c.moveTo(dx,dy)
  }
 }
 const offset=frame%5-2
 c.moveTo(-11,offset);c.lineTo(-3,offset-1);c.lineTo(-1,-6)
 c.lineTo(2,5);c.lineTo(5,offset);c.lineTo(12,offset)
 c.strokeStyle=color;c.globalAlpha=.78;c.lineWidth=3.8;c.stroke()
 c.strokeStyle=hostile?'#fff1cd':'#dcffff';c.globalAlpha=1;c.lineWidth=1.25;c.stroke()
 c.restore()
}

const pt=[0,0]
export function interference(c,view,b,w,h){
 if(!view?.screen)return
 const {time,visualTime:t}=b
 let budget=24
 for(const u of b.units){
  if(!u.flight||u.flight.age<1||u.returning||u.spent)continue
  const disabled=u.disabled>time
  if(!disabled&&u.item.role!=='jam')continue
  const [x,y]=view.screen(u,false,pt)
  if(x< -42||x>w+42||y< -42||y>h+42)continue
  if(disabled)disruption(c,x,y,t,true)
  else if(!u.offline)fieldPulse(c,x,y,t,'#df9aff')
 }
 for(const g of b.targets){
  if(g.hp<=0||g.sleeping||!(g.jamPulse>time))continue
  const [x,y]=view.anchor(g.site,pt)
  fieldPulse(c,x,y-17,t,'#e295ff')
 }
 for(const e of b.enemies){
  if(e.hp<=0||!(e.jam>0||e.scrambledUntil>time||b.support?.delay&&t-e.fired<.42))continue
  const clock=t+(e.phase||0)
  if(e.jam>0&&!(e.scrambledUntil>time)&&clock%.78>.36)continue
  const [x,y]=view.screen(e,false,pt)
  if(x< -20||x>w+20||y< -20||y>h+20)continue
  disruption(c,x,y,clock,false)
  if(!--budget)break
 }
}
