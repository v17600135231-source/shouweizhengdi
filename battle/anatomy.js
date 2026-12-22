import * as T from 'three'

// Sweep elliptical sections from heel level up to the ankle. Shared vertices
// smooth each surface. Separate rings at the welt keep a crisp rubber edge.
function boot(segments){
 const positions=[],colors=[],indices=[]
 function shell(profile){
  const start=positions.length/3
  for(const [j,[y,center,length,width,tint]] of profile.entries()){
   const color=new T.Color(tint)
   for(let i=0;i<segments;i++){
    const a=i*2*Math.PI/segments,x=center+length*Math.cos(a)
    const toe=Math.max(0,x-4.1),arch=Math.max(0,1-Math.abs(x-.8)/2.1)
    const lift=y<0?.105*toe*toe+.38*arch*Math.max(0,-y-2):0
    positions.push(x,y+lift,width*Math.sin(a)*(1+.075*Math.cos(a)))
    colors.push(...color.toArray())
    if(j){
     const lo=start+(j-1)*segments+i,next=start+(j-1)*segments+(i+1)%segments
     indices.push(lo,lo+segments,next,next,lo+segments,next+segments)
    }
   }
  }
 }
 shell([
  [-3.1,1.85,0,0,0x080d13],[-3.1,1.85,4.78,2.62,0x0b1019],
  [-2.83,1.85,5.05,2.88,0x101620],[-2.05,1.85,5.05,2.88,0x17202b],
  [-1.83,1.85,4.9,2.79,0x44515a],[-1.8,1.85,0,0,0x131a23]
 ])
 shell([
  [-2,1.85,4.83,2.72,0x111924],[-.91,1.82,4.85,2.77,0x202b38],
  [-.27,1.63,4.48,2.63,0x2b3541],[.33,.94,3.64,2.51,0x1f2b35],
  [1.61,.08,2.8,2.32,0x19212d],[3.54,-.08,2.49,2.39,0x222e39],
  [4.14,-.1,2.73,2.65,0x36424c],[4.88,-.1,2.62,2.54,0x202733],
  [5,-.1,0,0,0x111824]
 ])
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 return geo
}
export function anatomy(sides=8,shoeSides=10){
 const limb=new T.LatheGeometry([
  [0,-.59],[.37,-.53],[.47,-.44],[.5,-.24],[.36,.27],
  ...(sides>6?[[.32,.47]]:[]),[.26,.54],[0,.58]
 ].map(([x,y])=>new T.Vector2(x,y)),sides)
 return {limb,boot:boot(shoeSides)}
}
