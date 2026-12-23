// Preview time in seconds. Freeze the last frame briefly before restoring idle.
export const replayEnd=.82
const axis={x:0,y:0,z:0}
const clamp=x=>Math.max(0,Math.min(1,x))
export function defeatPose(root,u,t,flying,heavy,span){
 const impact=clamp(t/.09)
 if(flying){
  const dive=clamp(t/.32)
  root.makeRotationZ(-dive*.67).setPosition(-span*dive*.28,-span*dive*dive*.64,0)
 }else if(heavy){
  const kick=Math.sin(Math.PI*clamp(t/.22))
  root.makeRotationZ(.074*kick).setPosition(-span*kick*.06,span*kick*.046,0)
 }else{
  const drop=clamp((t-.045)/.28)
  const tilt=drop*drop*(3-2*drop)
  u.stance=impact
  u.prone=.1*tilt
  u.gait=.67*impact
  // In the gallery there is no attacker. Use a stable local direction per rig.
  const heading=(u.yaw??0)+(u.k??0)*2.39996
  axis.x=-Math.sin(heading);axis.z=Math.cos(heading)
  const offset=span*.29*tilt
  root.makeRotationAxis(axis,.12*impact+1.47*tilt)
   .setPosition(axis.z*offset,15*tilt+Math.sin(drop*Math.PI)*3,-axis.x*offset)
 }
 return 1-clamp((t-(heavy||flying?.16:.37))/.14)
}

// A bounded, deterministic burst on the inspection canvas. No combat FX pool
// or WebGL upload is needed after the model disappears.
export function burst(c,x,y,size,age,blast){
 if(age<0||age>=(blast?.56:.38))return
 c.save()
 c.translate(x,y);c.scale(size,size)
 const p=age/(blast?.56:.38),fade=1-p,ease=1-fade*fade
 if(blast){
  const smoke=c.createRadialGradient(0,0,0,0,0,1)
  smoke.addColorStop(0,'#242936');smoke.addColorStop(.6,'#41444cbb');smoke.addColorStop(1,'#57617000')
  for(let i=0;i<8;i++){
   const a=i*2.4,r=(.22+.22*(i%3))*ease
   const dx=Math.cos(a)*r,dy=Math.sin(a)*r*.62-p*.55
   c.save();c.translate(dx,dy);c.scale(.22+.4*ease,.22+.46*ease)
   c.globalAlpha=fade;c.fillStyle=smoke;c.fillRect(-1,-1,2,2);c.restore()
  }
 }
 const fire=clamp(1-p*1.65)
 if(fire){
  const radius=(blast?.56:.28)*(.56+Math.sin(fire*Math.PI))
  const glow=c.createRadialGradient(0,0,0,0,0,radius*1.6)
  glow.addColorStop(0,'#fffde4');glow.addColorStop(.22,'#ffce59')
  glow.addColorStop(.54,'#ff6517be');glow.addColorStop(1,'#ff420000')
  c.globalAlpha=fire;c.fillStyle=glow
  c.fillRect(-2,-2,4,4)
  if(blast){
   c.globalAlpha=Math.sqrt(fire)
   c.fillStyle=glow
   c.beginPath()
   for(let i=0;i<64;i++){
    const a=i*Math.PI/32,r=radius*(i%2?.29+.1*Math.cos(i*3):.72+.36*Math.sin(i*17+p*8))
    c.lineTo(Math.cos(a)*r,Math.sin(a)*r)
   }
   c.closePath();c.fill()
   const plume=c.createRadialGradient(0,0,0,0,0,1)
   plume.addColorStop(0,'#ffffdb');plume.addColorStop(.35,'#ffdf58')
   plume.addColorStop(.68,'#ff6812bb');plume.addColorStop(1,'#fe340000')
   for(let i=0;i<11;i++){
    const a=i*2.4,r=radius*(i%4)*.21
    c.save();c.translate(r*Math.cos(a),r*Math.sin(a)-p*.42)
    c.scale(radius*.42,radius*(.45+.22*Math.cos(i)))
    c.fillStyle=plume;c.fillRect(-1,-1,2,2);c.restore()
   }
  }
 }
 for(let i=0;i<(blast?22:10);i++){
  const a=i*2.4,v=.47+(i%5)*.23
  const dx=Math.cos(a)*v,dy=-Math.abs(Math.sin(a))*v
  const px=dx*ease,py=dy*ease+p*p*.86
  c.globalAlpha=fade;c.lineWidth=i%3?.02:.045
  c.strokeStyle=i%3?'#ffb03c':'#fff2b5'
  c.beginPath();c.moveTo(px,py);c.lineTo(px-dx*.16*fade,py-(dy*fade+p)*.14);c.stroke()
 }
 c.restore()
}
