export const strideLength=52
// The planted foot travels backward in local space at exactly ground speed.
// The swing leg comes forward with smooth toe-off and heel contact.
export function stepPose(phase){
 const t=(phase/(2*Math.PI)%1+1)%1
 const support=.55,reach=strideLength*support*.5
 if(t<support)return {x:reach-strideLength*t,lift:0,roll:0}
 const f=(t-support)/(1-support),arc=Math.sin(f*Math.PI)
 return {x:reach*(2*f*f*(3-2*f)-1),lift:7.7*arc*arc*(1.19-.42*f),roll:-.41*Math.sin(f*2*Math.PI)*arc}
}
