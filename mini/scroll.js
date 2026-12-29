// Smooth inertial scrolling and budget-safe card atlas sizing for trays and grids.
export function scroller(initial=0){
 return {pos:initial,vel:0,target:null,anchor:initial,lastPos:0,lastTime:0,dragging:false}
}

export function startDrag(s,pointerPos,now=Date.now()){
 s.dragging=true
 s.vel=0
 s.target=null
 s.anchor=s.pos
 s.lastPos=pointerPos
 s.lastTime=now
}

export function moveDrag(s,delta,pointerPos,max,now=Date.now()){
 const raw=s.anchor-delta
 s.pos=raw<0?raw*.28:raw>max?max+(raw-max)*.28:raw
 const dt=Math.max(4,Math.min(80,now-s.lastTime))
 const inst=-(pointerPos-s.lastPos)/(dt/1000)
 s.vel=Math.max(-2800,Math.min(2800,s.vel*.35+inst*.65))
 s.lastPos=pointerPos
 s.lastTime=now
}

export function endDrag(s,max,now=Date.now()){
 s.dragging=false
 if(now-s.lastTime>90)s.vel=0
 if(s.pos<0&&s.vel<0||s.pos>max&&s.vel>0)s.vel=0
 if(Math.abs(s.vel)<35)s.vel=0
 s.lastTime=now
}

export function scrollTo(s,target,max,immediate=false,now=Date.now()){
 const clamped=Math.max(0,Math.min(max,target))
 if(immediate){
  s.pos=clamped;s.vel=0;s.target=null;s.dragging=false;s.lastTime=now
  return
 }
 s.target=clamped;s.vel=0;s.lastTime=now
}

export function wheelScroll(s,delta,max,now=Date.now()){
 const base=s.target??s.pos
 scrollTo(s,base+delta,max,false,now)
}

export function stepScroll(s,max,now=Date.now()){
 const dt=Math.max(.001,Math.min(.05,(now-(s.lastTime||now))/1000))
 s.lastTime=now
 if(s.dragging)return false
 if(s.target!=null){
  const target=Math.max(0,Math.min(max,s.target))
  const diff=target-s.pos
  if(Math.abs(diff)<=.4){s.pos=target;s.target=null;return false}
  s.pos+=diff*(1-Math.exp(-dt*15))
  return true
 }
 if(s.pos<0||s.pos>max){
  const bound=s.pos<0?0:max
  if(s.vel){
   s.pos+=s.vel*dt
   s.vel*=Math.exp(-dt*18)
  }
  s.pos+=(bound-s.pos)*(1-Math.exp(-dt*16))
  if(Math.abs(bound-s.pos)<=.4&&Math.abs(s.vel)<12){
   s.pos=bound;s.vel=0;return false
  }
  return true
 }
 if(s.vel){
  s.pos+=s.vel*dt
  s.vel*=Math.exp(-dt*6.5)
  if(s.pos<0){s.pos*=.45;s.vel*=.35}
  else if(s.pos>max){s.pos=max+(s.pos-max)*.45;s.vel*=.35}
  if(Math.abs(s.vel)<14&&s.pos>=0&&s.pos<=max){s.vel=0;return false}
  return true
 }
 return false
}

export function pageScroll(page,pages,maxScroll,pageSpan){
 if(pages<=1||maxScroll<=0||page<=0)return 0
 if(page>=pages-1)return maxScroll
 return Math.min(maxScroll,page*pageSpan)
}

export function pageFromScroll(pos,pages,maxScroll){
 if(pages<=1||maxScroll<=0)return 0
 const ratio=Math.max(0,Math.min(1,pos/maxScroll))
 return Math.max(0,Math.min(pages-1,Math.round(ratio*(pages-1))))
}

// Fit up to maxSlots cached cards inside a safe memory and texture-size budget.
export function cardAtlasGrid(cellW,cellH,density,maxSlots=18,budget=5.5*1024*1024){
 const d=Math.max(.5,density||1)
 const pw=Math.ceil(cellW*d)+2,ph=Math.ceil(cellH*d)+2
 const maxCols=Math.max(1,Math.floor(4096/pw))
 const maxRows=Math.max(1,Math.floor(4096/ph))
 const cap=Math.max(1,Math.min(maxSlots,Math.floor(budget/(pw*ph*4))))
 let bestCols=1,bestRows=1
 for(let rows=1;rows<=Math.min(4,maxRows);rows++){
  const cols=Math.min(maxCols,Math.floor(cap/rows))
  if(cols<1)continue
  if(cols*rows>bestCols*bestRows||cols*rows===bestCols*bestRows&&Math.abs(cols-rows)<Math.abs(bestCols-bestRows)){
   bestCols=cols;bestRows=rows
  }
 }
 return {cols:bestCols,rows:bestRows}
}
