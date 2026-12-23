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
// Bake only static marks. Keep the view and actor positions live every frame.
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
// North stays fixed. Share the pooled scene actors and project only four ground
// corners when the camera moves, never the individual models.
export function minimap(createLayer){
 let layer,roads,mapScale
 const corners=new Float32Array(8)
 let scale=half/1600,frame,revision=-1,oldW,oldH
 const hit={id:'minimap',y:9,w:size,h:size}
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
  c.beginPath();c.moveTo(-48,-41);c.lineTo(-41,-48);c.lineTo(48,-48)
  c.lineTo(48,41);c.lineTo(41,48);c.lineTo(-48,48);c.closePath()
  c.fillStyle='#071f2bc2';c.fill();c.lineWidth=1;c.strokeStyle='#ade2edba';c.stroke();c.clip()
  if(!layer&&createLayer){
   layer=createLayer()
   layer.width=layer.height=size*2
   const ctx=layer.getContext('2d')
   ctx.scale(2,2);ctx.translate(half,half)
  }
  if(!layer)network(c,radar.roads,scale)
  else{
   if(roads!==radar.roads||mapScale!==scale){
    const ctx=layer.getContext('2d')
    ctx.clearRect(-half,-half,size,size)
    network(ctx,radar.roads,scale)
    roads=radar.roads;mapScale=scale
   }
   c.drawImage(layer,-half,-half,size,size)
  }
  c.beginPath();c.moveTo(corners[0],corners[1])
  for(let i=2;i<8;i+=2)c.lineTo(corners[i],corners[i+1])
  c.closePath();c.fillStyle='#ffffff29';c.fill();c.strokeStyle='#ffffffe0';c.lineWidth=1.1;c.stroke()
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
