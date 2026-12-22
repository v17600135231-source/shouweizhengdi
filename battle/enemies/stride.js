// Diagonal trot. Solve two equal links in the sagittal plane. The stance
// foot stays on the ground while its opposite pair is in the swing phase.
const a=[0,0,0],b=[0,0,0],c=[0,0,0]
export function stride(u,body,kit,group,heavy,kick){
 const gait=u.gait||0,phase=u.phase||0
 const reach=Math.cos(phase)*gait*12,lift=-Math.sin(phase)*gait*10
 const hip=(heavy?32:35)+Math.cos(2*phase)*gait*1.6-(u.charge||0)*5
 const surge=kick*(heavy?10:14)
 const hull=group(body,surge,hip,0,0,-.12*kick)
 const {rod,box,ball}=kit(body)
 for(const front of [-1,1])for(const side of [-1,1]){
  const x=front*(heavy?24:21)+surge,z=side*(heavy?14:10)
  const dx=front*side*reach-surge
  const y=4+Math.max(0,front*side*lift)
  a[0]=x;a[1]=hip
  c[0]=x+dx;c[1]=y
  a[2]=b[2]=c[2]=z
  if(u.small)rod(0x493537,a,c,10)
  else{
   const dy=y-hip,d2=dx*dx+dy*dy
   const bend=-front*Math.sqrt(Math.max(0,340/d2-.25))
   b[0]=x+dx*.5-dy*bend;b[1]=hip+dy*.5+dx*bend
   rod(heavy?0x643c30:0xb43722,a,b,heavy?16:10)
   rod(0x27303c,b,c,heavy?10:6)
   if(!u.distant)ball(0x171e28,b[0],b[1],b[2],10,10,11)
  }
  box(0x22202a,c[0]+2,y,z,heavy?14:12,7,9,0,0,-.1)
 }
 return hull
}
