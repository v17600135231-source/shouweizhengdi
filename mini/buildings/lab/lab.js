// 科技实验室
export default function lab({box,steel,light,blue,aqua,disk,rim}){
  const color=aqua
  rim(0,26,0,130,color)
  const n=4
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

export function expand({box,disk,light,white,cyan,pair,apron,dish,fin,halo},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    fin(s*87,0,121,cyan)
  }
  if(stage===4){
    dish(0,-76,91,white)
    for(const s of pair){
      box(light,s*56,80,58,10,113,14,s*.16)
      box(cyan,s*46,137,58,17,11,20)
    }
  }
  if(stage===5){
    halo(122,cyan,77)
    disk(white,0,157,0,24,21)
  }
}
