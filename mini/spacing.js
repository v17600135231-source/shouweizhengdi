import {vehicle} from '../battle/catalog.js'

// Attackers move in sequence. Keep one bit per roster slot so candidates
// are still visited in roster order, even across cell boundaries.
const aspect=17/15
const cell=e=>(Math.floor(e.x/42)&15)+((Math.floor(e.y*aspect/42)&15)<<4)
export function spacingGrid(b){
 const list=b.enemies,n=list.length
 if(n<32)return null
 const g=b.spacing??={time:-Infinity}
 if(g.time===b.time&&g.length===n&&g.last===list[n-1])return g
 g.time=b.time;g.length=n;g.last=list[n-1]
 const words=g.words=(n+31)>>>5
 if(!g.bits||g.bits.length<words*256)g.bits=new Int32Array(words*256)
 else g.bits.fill(0,0,words*256)
 for(let i=0;i<n;i++){
  const e=list[i]
  e.spacingSlot=i;e.spacingCell=cell(e)
  g.bits[(i>>>5)*256+e.spacingCell]|=1<<i
 }
 return g
}
export function moved(g,e){
 if(!g)return
 const next=cell(e)
 if(next===e.spacingCell)return
 const i=e.spacingSlot,base=(i>>>5)*256
 g.bits[base+e.spacingCell]&=~(1<<i)
 g.bits[base+next]|=1<<i
 e.spacingCell=next
}
function neighbors(bits,word,c){
 const base=word*256,x=c&15,y=c&240
 const l=(x-1)&15,r=(x+1)&15
 const top=base+((y-16)&240),bottom=base+((y+16)&240),mid=base+y
 return bits[top+l]|bits[top+x]|bits[top+r]|bits[mid+l]|bits[mid+x]|bits[mid+r]|
  bits[bottom+l]|bits[bottom+x]|bits[bottom+r]
}

// Small encounters need only one mask and no index. Preserve the original
// addition order for steering so ties and replay paths remain deterministic.
export function separation(grid,enemies,e,dx,dy,large,turn){
 if(enemies.length<2)return turn
 const walking=e.moving
 for(let word=0;word<(grid?grid.words:1);word++){
  let mask=grid?neighbors(grid.bits,word,e.spacingCell):0xffffffff>>>(32-enemies.length)
  while(mask){
   const i=word*32+31-Math.clz32(mask&-mask)
   mask&=mask-1
   const q=enemies[i],x=q.x-e.x
   if(x<=-42||x>=42||q===e)continue
   const y=(q.y-e.y)*aspect
   if(y<=-42||y>=42||q.hp<=0)continue
   const heavy=large||vehicle(q.k)
   const space=e.finalBoss||q.finalBoss?(walking?39:42):heavy?(walking?25:27):(walking?14:17)
   if(x*x+y*y>=space*space)continue
   if(walking){
    if(x*dx+y*dy>0)turn+=x*dy-y*dx>=0?.52:-.52
   }else turn+=(x*dy-y*dx>=0?-1:1)*(space-Math.hypot(x,y))
  }
 }
 return turn
}
