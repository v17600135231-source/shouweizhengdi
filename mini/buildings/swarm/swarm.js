// 蜂群控制站
export default function swarm({box,steel,light,blue,disk,rim}){
  const color=0x61abff
  rim(0,26,0,130,color)
  const n=3
  for(let i=0;i<n;i++){
   disk(i%2?steel:blue,0,47+i*16,0,94-i*5,14)
   disk(color,0,55+i*16,0,96-i*5,5)
  }
  disk(color,0,46+16*n,0,58,14)
  const fins=6
  for(let i=0;i<fins;i++){
   const a=i*Math.PI*2/fins,x=59*Math.cos(a),z=59*Math.sin(a)
   box(light,x,66,z,16,56,16);box(color,x,97,z,16,8,16)
  }
}

export function expand({box,disk,ink,steel,blue,cyan,pair,apron,stack,array,halo},stage){
  if(stage===2)apron(blue)
  if(stage===3)for(const s of pair){
    stack(s*89,0,84,0x61abff)
  }
  if(stage===4){
    array(0,99,-78,cyan)
    for(const s of pair){
      box(ink,s*43,96,0,6,57,6)
      disk(blue,s*43,124,0,24,8)
      box(cyan,s*43,128,0,50,5,6,s*.25)
      box(ink,s*43,129,0,6,6,51)
    }
  }
  if(stage===5){
    disk(steel,0,117,0,23,39)
    halo(134,0x61abff,72)
  }
}
