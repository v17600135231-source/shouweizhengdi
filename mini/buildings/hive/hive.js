// 无人机巢
export default function hive({dark,blue,gold,aqua,disk,rim,mast}){
  rim(0,30,0,134,gold)
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3,x=43*Math.cos(a),z=43*Math.sin(a)
   disk(blue,x,60,z,37,42);rim(x,81,z,38,aqua);disk(dark,x,94,z,27,5)
  }
  mast(0,0,47,71,aqua)
}

export function expand({box,disk,ink,steel,blue,gold,cyan,pair,apron,stack,halo},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    stack(s*88,0,67,cyan,40)
  }
  if(stage===4){
    stack(0,-85,99,gold,31)
    for(const s of pair){
      box(steel,s*38,113,42,14,46,14)
      disk(blue,s*38,140,42,37,13)
      disk(cyan,s*38,149,42,32,5)
      disk(ink,s*38,153,42,23,4)
    }
  }
  if(stage===5){
    disk(steel,0,131,0,34,39)
    halo(148,cyan,72)
  }
}
