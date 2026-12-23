// Layered vector insignia. Drawn only on the stationary selection/inspect screen.
export function insignia(c,a,x,y,size){
 c.save();c.translate(x,y);c.scale(size/80,size/80)
 c.lineJoin='round';c.lineCap='round'
 const t=a.color,white='#f3fbff',edge='#081622',metal='#7594a9',shade='#274458'
 function path(coords,fill,width=2,stroke=edge){
  c.beginPath();c.moveTo(coords[0],coords[1])
  for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1])
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(width){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
 }
 const line=(pts,color=t,w=2)=>path(pts,null,w,color)
 function disc(x,y,r,fill,stroke=edge,w=2){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2)
  if(fill){c.fillStyle=fill;c.fill()}
  c.lineWidth=w;c.strokeStyle=stroke;c.stroke()
 }
 function shield(){
  path([-26,-20,0,-31,26,-20,22,10,13,24,0,33,-13,24,-22,10],metal,2.4)
  path([-23,-18,0,-27,23,-18,19,10,0,29,-19,10],shade)
  path([0,-25,21,-17,17,9,0,26],t,0)
  line([-20,-17,0,-25,19,-17],white)
 }
 function bolt(){
  path([3,-32,-21,5,-5,5,-12,32,22,-6,6,-6,17,-32],t,3)
  path([6,-29,-14,1,0,1,-6,20,9,-3,1,-3,12,-29],white,0)
 }
 function shell(x,y,color){
  c.save();c.translate(x,y)
  path([-8,19,-8,-10,-5,-18,0,-25,5,-18,8,-10,8,19],metal)
  path([-7,-10,-5,-17,0,-24,5,-17,7,-10],color)
  path([-6,-7,0,-7,0,13,-6,13],white,0)
  path([-9,14,9,14,9,21,-9,21],color)
  line([-6,-5,6,-5],shade)
  c.restore()
 }
 function plus(){
  path([-7,-18,7,-18,7,-7,18,-7,18,7,7,7,7,18,-7,18,-7,7,-18,7,-18,-7,-7,-7],white,3)
  line([-4,-14,-4,-4,-14,-4],t,3)
 }
 function reticle(){
  disc(0,0,23,null,t,3)
  for(let i=0;i<4;i++){
   line([0,-32,0,-16],edge,6);line([0,-32,0,-16],white,3);c.rotate(Math.PI/2)
  }
 }
 switch(a.id){
  case 'expand':
   for(const x of [-17,17,0]){
    const y=x?0:6
    disc(x,y-13,9,x?metal:white)
    path([x-12,y+17,x-10,y+2,x,y-2,x+10,y+2,x+12,y+17],x?shade:t)
   }
   disc(20,-18,12,t);line([14,-18,26,-18],edge,4);line([20,-24,20,-12],edge,4)
   break
  case 'surge':
   path([-32,-5,-26,-21,-13,-30,0,-33,13,-30,26,-21,32,-5,16,-10,0,-5,-16,-10],t)
   line([-16,-10,-9,10,9,10,16,-10],white)
   line([-31,-5,-12,10,12,10,31,-5],metal)
   path([-18,9,18,9,18,32,-18,32],shade)
   line([-16,12,16,29,-16,29,16,12],t,3);break
  case 'loader':
   c.rotate(.35);shell(-13,4,t);shell(4,-4,t)
   line([8,25,19,18,24,30],edge,8);line([8,25,19,18,24,30],t,4)
   line([9,14,20,7,25,19],white,3);break
  case 'fire':
   path([-13,29,-25,14,-26,-8,-15,-1,-13,-21,-6,-34,1,-19,12,-9,16,-20,26,0,25,14,13,29],t,2.5)
   path([-14,23,-19,8,-6,13,0,-11,8,10,17,3,14,22,0,31],'#ffda86',0)
   c.rotate(.58);shell(3,2,'#f77e51');break
  case 'armor':case 'bunker':case 'repair':case 'aegis':
   shield()
   if(a.id==='repair')plus()
   else if(a.id==='aegis'){c.scale(.72,.72);bolt()}
   else if(a.id==='bunker'){
    path([-24,9,-18,-8,18,-8,24,9],white)
    line([-12,0,12,0],shade,5)
   }else for(const j of [-8,3])path([-14,j-6,0,j,14,j-6,14,j,0,j+8,-14,j],white)
   break
  case 'scope':case 'execute':case 'hunter':
   reticle()
   if(a.id==='scope'){
    disc(0,0,12,shade,metal);disc(0,0,5,t);disc(-2,-2,1.5,white,white,1)
   }else if(a.id==='hunter'){
    path([-15,-11,-5,-4,0,-15,5,-4,15,-11,11,9,-11,9],t,2)
    line([-9,12,9,12],white,3)
   }else{
    path([0,-13,12,0,0,13,-12,0],white)
    disc(0,0,4,t)
   }
   break
  case 'pierce':
   c.rotate(.74)
   for(const j of [4,15])path([-26,j,-17,j-6,18,j-6,26,j,26,j+6,-26,j+6],metal)
   shell(0,-7,t)
   line([-15,-8,-25,-16],t,3);line([15,-8,25,-16],t,3);break
  case 'flak':case 'rocket':
   c.rotate(.55)
   if(a.id==='flak'){
    path([0,-36,5,-26,7,-10,29,9,29,16,6,9,5,20,13,28,13,32,0,28,-13,32,-13,28,-5,20,-6,9,-29,16,-29,9,-7,-10,-5,-26],white)
    path([0,-23,4,-8,2,20,-2,20,-4,-8],shade)
    line([-24,10,-9,5],t,4);line([24,10,9,5],t,4)
   }else{
    path([-8,11,-16,22,-16,2,-7,-7,7,-7,16,2,16,22,8,11],t)
    path([-5,15,0,36,5,15],'#ffda79')
    shell(0,-9,t);line([-23,0,-23,15],white);line([23,-3,23,9],t)
   }
   break
  case 'frost':case 'freeze':
   if(a.id==='freeze')disc(0,0,29,shade,t)
   for(let i=0;i<6;i++){
    line([0,0,0,-30],t,4);line([-9,-22,0,-14,9,-22],white,3);c.rotate(Math.PI/3)
   }
   path([0,-10,9,-5,9,5,0,10,-9,5,-9,-5],t);break
  case 'power':disc(0,0,24,shade,t,3);bolt();break
  case 'arc':
   for(const [u,v] of [[-28,-14],[28,13],[-22,26]]){
    line([u,v,u*.55,v*.25,0,0],t,3);disc(u,v,5,white,t,3)
   }
   bolt();break
  case 'jam':
   for(const r of [17,27])for(const s of [0,Math.PI]){
    c.beginPath();c.arc(0,0,r,s-.78,s+.78);c.strokeStyle=t;c.lineWidth=4;c.stroke()
   }
   path([-9,26,0,-10,9,26],metal)
   disc(0,-8,7,white);line([-22,29,22,-29],edge,8);line([-22,29,22,-29],t,4);break
 }
 c.restore()
}

// One lazy atlas per game. Keep a transparent gutter for bilinear filtering.
// Oversize screens and platforms without an offscreen canvas use vector paths.
export function insigniaCache(createLayer,screen,getDensity,count){
 const cols=Math.ceil(Math.sqrt(count)),rows=Math.ceil(count/cols)
 const slots=new Map()
 let layer,ctx,stride=0,disabled=false
 return function paint(c,a,x,y,size){
  const side=Math.ceil(79*getDensity())+4
  if(!disabled&&side*cols<=2048){
   try{
    if(stride!==side){
     layer??=createLayer()
     if(!layer||layer===screen)throw Error('no offscreen canvas')
     layer.width=cols*side;layer.height=rows*side
     ctx=layer.getContext('2d')
     if(!ctx||ctx===c)throw Error('no offscreen context')
     slots.clear();stride=side
    }
    const slot=slots.get(a.id)??slots.size
    const sx=slot%cols*side,sy=Math.floor(slot/cols)*side
    if(!slots.has(a.id)){
     insignia(ctx,a,sx+side/2,sy+side/2,side-4)
     slots.set(a.id,slot)
    }
    c.drawImage(layer,sx+2,sy+2,side-4,side-4,x-size/2,y-size/2,size,size)
    return
   }catch{
    disabled=true;ctx=layer=null;slots.clear()
   }
  }
  insignia(c,a,x,y,size)
 }
}
