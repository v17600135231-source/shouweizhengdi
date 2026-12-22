// Place feet on opposite phases of a stride. Reuse the rigid torso and
// only update the joints of the moving limbs.
const hip=[0,0,0],knee=[0,0,0],foot=[0,0,0]
export function biped(u,body,kit,group,infected){
 const g=u.gait||0,p=u.phase||0,h=34+g*Math.cos(2*p)*1.8
 const step=Math.cos(p)*g*14,lift=-Math.sin(p)*g*10
 const color=infected?0x664244:0x586478
 const {box,rod}=kit(body)
 for(const s of [-1,1]){
  const z=s*8,x=step*s,y=4+Math.max(0,s*lift)
  hip[1]=h;hip[2]=knee[2]=foot[2]=z
  foot[0]=x;foot[1]=y
  if(u.small)rod(color,hip,foot,12)
  else{
   knee[0]=x*.5+8+y*.18;knee[1]=(h+y)/2
   rod(color,hip,knee,13)
   rod(0x262533,knee,foot,10)
  }
  box(0x1a202c,x+4,y,z,17,8,11,0,0,-.08*y)
  if(!u.distant)box(color,knee[0]+4,knee[1],z,9,10,12)
 }
 return group(body,0,h,0,0,infected?-.42:-.11)
}
