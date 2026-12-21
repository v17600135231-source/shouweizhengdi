// 聚变电站
export default function fusion({box,steel,light,blue,gold,disk,rim}){
  const color=gold
  rim(0,26,0,130,color)
  const n=6
  for(let i=0;i<n;i++){
   disk(i%2?steel:blue,0,47+i*16,0,94-i*5,14)
   disk(color,0,55+i*16,0,96-i*5,5)
  }
  disk(color,0,46+16*n,0,58,14)
  const fins=3
  for(let i=0;i<fins;i++){
   const a=i*Math.PI*2/fins,x=59*Math.cos(a),z=59*Math.sin(a)
   box(light,x,66,z,16,56,16);box(color,x,97,z,16,8,16)
  }
}

export function expand({disk,white,gold,pair,apron,stack,fin,halo},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    fin(s*89,0,114,gold)
  }
  if(stage===4){
    stack(0,-85,107,gold)
  }
  if(stage===5){
    halo(141,gold,96)
    disk(white,0,174,0,24,20)
  }
}
