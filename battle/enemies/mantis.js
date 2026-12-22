// Only the feet vary. The six anchors and knee sockets are shared.
const sockets=[]
for(const side of [-1,1])for(let i=0;i<3;i++){
 const x=i*14-22
 sockets.push({side,sign:i===1?-side:side,hip:[x,24,0],knee:[x-7,29,side*20]})
}
const foot=[0,0,0]
export function mantis(u,time,body,kit,rigid,group,pos,lod,kick){
 const shell=group(body,kick*14,25+Math.sin(u.phase*2)*(u.gait||0)*2,0,0,-kick*.2)
 rigid('mantis'+lod,shell,()=>{
  const {rod,ball,box}=kit(shell)
  ball(0x235852,-16,1,0,51,23,23)
  rod(0x469b76,[1,0,0],[17,25,0],14)
  ball(0x174139,22,26,0,21,14,24)
  for(const s of [-1,1]){
   box(0xdbff48,28,28,s*8,9,7,7)
   rod(0x79d992,[23,30,s*6],[37,42,s*13],2)
   rod(0x3b9a74,[-10,7,s*6],[-45,18,s*9],10,'cone')
  }
 })
 const {rod}=kit(body),g=u.gait||0
 const step=Math.cos(u.phase)*g*10,lift=-Math.sin(u.phase)*g*7
 for(const {hip,knee,sign,side} of sockets){
  foot[0]=hip[0]+7+sign*step;foot[1]=1+Math.max(0,sign*lift);foot[2]=side*28
  rod(0x143634,hip,knee,6)
  rod(0x40765d,knee,foot,5,'cone')
 }
 for(const s of [-1,1]){
  const claw=kit(group(shell,11,16,s*10,0,.9*(u.charge||0)-1.1*kick))
  claw.rod(0x276053,[0,0,0],[20,6,s*11],8)
  claw.rod(0xf1e8bd,[20,6,s*11],[36,-24,s*4],10,'cone')
 }
}
