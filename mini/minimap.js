import {mid} from '../battle/map.js'

const size=96,half=size/2
// Capsule coordinates use window pixels, the HUD uses scaled safe-area units.
export function capsuleMap(menu,dx,dy,scale){
 const right=(menu.right-dx)/scale
 const top=Math.max(9,(menu.bottom+10-dy)/scale)
 return {right,top,bottom:top+size}
}
function diamond(c,x,y,r){
 c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y);c.closePath()
}
function paint(c,color){
 c.lineWidth=1.5;c.strokeStyle='#071521c9';c.stroke()
 c.fillStyle=color;c.fill()
}
// Terrain and unit markers have separate lifetimes. The camera stays live.
function network(c,roads,scale){
 c.beginPath()
 for(let i=-32;i<=32;i+=16){
  c.moveTo(i,-48);c.lineTo(i,48);c.moveTo(-48,i);c.lineTo(48,i)
 }
 c.strokeStyle='#b5eff626';c.lineWidth=.65;c.stroke()
 if(!roads?.length)return
 c.beginPath()
 for(const {points} of roads){
  c.moveTo(points[0][0]*scale,points[0][1]*scale)
  for(let i=6;i<points.length-1;i+=6)c.lineTo(points[i][0]*scale,points[i][1]*scale)
  const last=points[points.length-1]
  c.lineTo(last[0]*scale,last[1]*scale)
 }
 c.strokeStyle='#bccbc650';c.lineWidth=1.4;c.stroke()
}
function markers(c,radar,scale){
 for(let team=0;team<2;team++){
  c.beginPath()
  for(const a of radar.units){
   if(a.queued||a.t!==team||a.flightKey?.boss)continue
   const x=(a.x-mid)*scale,y=a.y*scale
   c.moveTo(x+1.85,y);c.arc(x,y,1.85,0,Math.PI*2)
  }
  paint(c,team?'#ff645b':'#53b9ff')
 }
 c.beginPath();diamond(c,0,0,5);paint(c,'#ffcd54')
 c.fillStyle='#784518';c.fillRect(-1.5,-1.5,3,3)
 for(const a of radar.units)if(a.t&&a.flightKey?.boss){
  const x=(a.x-mid)*scale,y=a.y*scale
  c.beginPath();diamond(c,x,y,5);paint(c,'#ff3649')
  c.lineWidth=1;c.strokeStyle='#fff2db';c.stroke()
 }
}
// North stays fixed. Share the pooled scene actors and project only four ground
// corners when the camera moves, never the individual models.
export function minimap(createLayer,clock=Date.now){
 const interval=1000/15
 let dots,dotsCtx,next=0,lastBoss,lastCount,lastScale,lastRoads,lastRadar
 let layer,layerCtx,roads,mapScale
 const corners=new Float32Array(8)
 let scale=half/1600,frame,revision=-1,oldW,oldH
 const hit={id:'minimap',y:9,w:size,h:size}
 function octagon(c){
  c.beginPath();c.moveTo(-48,-41);c.lineTo(-41,-48);c.lineTo(48,-48)
  c.lineTo(48,41);c.lineTo(41,48);c.lineTo(-48,48);c.closePath()
 }
 function draw(c,view,w,h,viewport,position){
  const width=viewport?.width??w,height=viewport?.height??h
  const radar=view.radar
  if(!radar)return
  if(scale!==half/(radar.extent||1600)||frame!==radar||revision!==radar.revision||oldW!==width||oldH!==height){
   scale=half/(radar.extent||1600)
   frame=radar;revision=radar.revision;oldW=width;oldH=height
   for(let i=0;i<4;i++){
    const p=radar.ground(i===1||i===2?width:0,i>=2?height:0)
    corners[i*2]=(p[0]-mid)*scale;corners[i*2+1]=p[1]*scale
   }
  }
  hit.x=(position?.right??w-13)-size
  hit.y=position?.top??9
  c.save();c.translate(hit.x+half,hit.y+half)
  if(!layer&&createLayer){
   layer=createLayer()
   layer.width=layer.height=size*2
   layerCtx=layer.getContext('2d')
   layerCtx.scale(2,2);layerCtx.translate(half,half)
   octagon(layerCtx);layerCtx.clip()
  }
  if(!layer){
   octagon(c)
   c.fillStyle='#071f2bc2';c.fill();c.lineWidth=1;c.strokeStyle='#ade2edba';c.stroke();c.clip()
   network(c,radar.roads,scale)
  }else{
   if(roads!==radar.roads||mapScale!==scale){
    layerCtx.clearRect(-half,-half,size,size)
    octagon(layerCtx)
    layerCtx.fillStyle='#071f2bc2';layerCtx.fill()
    network(layerCtx,radar.roads,scale)
    roads=radar.roads;mapScale=scale
   }
   c.drawImage(layer,-half,-half,size,size)
  }
  let needClip=false
  for(let i=0;i<8;i++)if(corners[i]<-41||corners[i]>41){needClip=true;break}
  if(needClip&&layer){c.save();octagon(c);c.clip()}
  c.beginPath();c.moveTo(corners[0],corners[1])
  for(let i=2;i<8;i+=2)c.lineTo(corners[i],corners[i+1])
  c.closePath();c.fillStyle='#ffffff29';c.fill();c.strokeStyle='#ffffffe0';c.lineWidth=1.1;c.stroke()
  if(needClip&&layer)c.restore()
  if(layer&&radar.units.length&&!dots){
   const canvas=createLayer()
   if(canvas&&canvas!==layer){
    canvas.width=canvas.height=size*2
    dotsCtx=canvas.getContext('2d')
    dotsCtx.scale(2,2);dotsCtx.translate(half,half)
    octagon(dotsCtx);dotsCtx.clip()
    dots=canvas
   }
  }
  if(!dots)markers(c,radar,scale)
  else{
   const now=clock()
   const changed=lastCount!==radar.units.length||lastBoss!==radar.boss||
    lastScale!==scale||lastRoads!==radar.roads||lastRadar!==radar
   if(changed||now>=next||now<next-interval){
    dotsCtx.clearRect(-half,-half,size,size)
    markers(dotsCtx,radar,scale)
    lastScale=scale;lastRoads=radar.roads;lastRadar=radar
    lastBoss=radar.boss;lastCount=radar.units.length
    next=(!changed&&now>=next&&now-next<interval?next:now)+interval
   }
   c.drawImage(dots,-half,-half,size,size)
  }
  if(layer){
   octagon(c);c.lineWidth=1;c.strokeStyle='#ade2edba';c.stroke()
  }
  c.restore()
  return hit
 }
 // The projected viewport is a trapezoid. Grab it at the contact point,
 // even when the visible part is clipped by the map border.
 function grab(camera,touch){
  camera.stop()
  const u=touch.start-hit.x-half,v=touch.top-hit.y-half
  let left=false,right=false
  for(let i=0;i<8;i+=2){
   const j=(i+2)%8
   const cross=(corners[j]-corners[i])*(v-corners[i+1])-(corners[j+1]-corners[i+1])*(u-corners[i])
   if(cross<0)left=true
   if(cross>0)right=true
  }
  const inside=left!==right
  touch.originX=inside?camera.x:mid+u/scale
  touch.originZ=inside?camera.z:v/scale
 }
 function drag(camera,touch,x,y){
  const dx=x-touch.start,dy=y-touch.top
  if(!touch.dragged&&dx*dx+dy*dy<16)return false
  touch.dragged=true
  camera.focus(touch.originX+dx/scale,touch.originZ+dy/scale,true)
  return true
 }
 function jump(camera,x,y){
  camera.focus(mid+(x-hit.x-half)/scale,(y-hit.y-half)/scale)
 }
 return {draw,jump,grab,drag}
}
