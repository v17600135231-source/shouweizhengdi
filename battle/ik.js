import {Chain2D,Bone2D,V2} from 'ikts'
// Solve in the limb's local plane, then rotate the two bones onto the target.
// A common bend axis keeps knees and elbows from flipping near full extension.
const bends=new Map()
export function joint(a,b,length,side,out){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.max(.01,Math.hypot(dx,dy))
 const key=Math.max(4,Math.min(299,Math.round(d*150/length)))
 if(!bends.has(key)){
  // A fresh starting pose keeps the cached result independent of draw order.
  const chain=new Chain2D()
  const x=key<100?1:12,y=Math.sqrt(225-x*x)
  chain.addBone(new Bone2D(new V2(0,0),new V2(x,y)))
  chain.addConsecutiveBone(new V2(x/15,-y/15),15,180,180)
  chain.setMaxIterationAttempts(80)
  chain.setSolveDistanceThreshold(.01)
  chain.solveForTarget(new V2(key/10,0))
  bends.set(key,Math.abs(chain.bones[0].end.y)/15)
 }
 const bend=bends.get(key)*side*length/d
 const rx=a[0]+dx*.5-dy*bend,ry=a[1]+dy*.5+dx*bend
 if(out){out[0]=rx;out[1]=ry;return out}
 return [rx,ry]
}
