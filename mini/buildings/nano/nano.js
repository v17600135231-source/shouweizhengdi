// 纳米修复厂
export default function nano({box,steel,light,blue,white,disk,rim,cross}){
  const color=0x63ffae
  rim(0,26,0,130,color)
  const n=3
  for(let i=0;i<n;i++){
   disk(i%2?steel:blue,0,47+i*16,0,94-i*5,14)
   disk(color,0,55+i*16,0,96-i*5,5)
  }
  disk(color,0,46+16*n,0,58,14)
  cross(0,55+16*n,0,white)
  const fins=3
  for(let i=0;i<fins;i++){
   const a=i*Math.PI*2/fins,x=59*Math.cos(a),z=59*Math.sin(a)
   box(light,x,66,z,16,56,16);box(color,x,97,z,16,8,16)
  }
}

export function expand({box,white,cyan,pair,apron,dish,fin,halo},stage){
  if(stage===2)apron(cyan)
  if(stage===3)for(const s of pair){
    fin(s*86,0,98,0x63ffae)
  }
  if(stage===4){
    dish(0,-80,101,0x63ffae)
  }
  if(stage===5){
    halo(115,0x63ffae,87)
    box(white,0,150,0,49,9,11)
    box(white,0,150,0,10,9,49)
  }
}
