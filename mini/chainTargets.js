import {air} from '../battle/catalog.js'

// The longest jump is 110. A 3x3 neighborhood covers every jump.
// Hash collisions are harmless because candidates still pass the distance test.
const width=110,aspect=17/15
const cell=(x,y)=>(x&15)|((y&15)<<4)
export function chainTarget(b,source,first,radius,airOnly=false){
 const list=b.enemies,n=list.length
 let best=radius*radius,found=-1
 const x=source.x,y=source.y
 // Most waves only need one or two jumps. No allocation or grid maintenance.
 if(n<48||(b.chainQueries=(b.chainQueries||0)+1)<4){
  for(let i=0;i<n;i++){
   const q=list[i],dx=q.x-x
   if(dx*dx>=best||q===source||q===first||q.hp<=0)continue
   const dy=(q.y-y)*aspect,d=dx*dx+dy*dy
   if(d<best&&(!airOnly||air(q.k))){best=d;found=i}
  }
 }else{
  const grid=indexEnemies(b,list,n)
  const cx=Math.floor(x/width),cy=Math.floor(y*aspect/width)
  for(let j=cy-1;j<=cy+1;j++)for(let k=cx-1;k<=cx+1;k++){
   for(let i=grid.heads[cell(k,j)];i>=0;i=grid.next[i]){
    const q=list[i]
    if(q===source||q===first||q.hp<=0)continue
    const dx=q.x-x,dy=(q.y-y)*aspect,d=dx*dx+dy*dy
    if((d<best||d===best&&i<found)&&(!airOnly||air(q.k))){best=d;found=i}
   }
  }
 }
 return found<0?null:list[found]
}

function indexEnemies(b,list,n){
  const grid=b.chainGrid??={heads:new Int32Array(256),next:new Int32Array(n)}
  // During the firing phase positions stay fixed, but spawn can append enemies.
  if(grid.frame!==b.visualTime||grid.length!==n){
   grid.frame=b.visualTime;grid.length=n
   if(grid.next.length<n)grid.next=new Int32Array(n*2)
   grid.heads.fill(-1)
   for(let i=n-1;i>=0;i--){
    const q=list[i],key=cell(Math.floor(q.x/width),Math.floor(q.y*aspect/width))
    grid.next[i]=grid.heads[key];grid.heads[key]=i
   }
  }
  return grid
}

// Scratch view valid until the next area query. Callers perform exact hit tests.
export function nearby(b,px,py,radius){
 const list=b.enemies,n=list.length
 if(radius>width||n<48||(b.chainQueries=(b.chainQueries||0)+1)<4)return list
 const grid=indexEnemies(b,list,n),out=grid.near??=[]
 out.length=0
 const ax=Math.floor((px-radius)/width),bx=Math.floor((px+radius)/width)
 const ay=Math.floor((py*aspect-radius)/width),by=Math.floor((py*aspect+radius)/width)
 for(let y=ay;y<=by;y++)for(let x=ax;x<=bx;x++){
  for(let i=grid.heads[cell(x,y)];i>=0;i=grid.next[i])out.push(list[i])
 }
 return out
}
