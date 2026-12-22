// Screen counts are relative playable areas at the same camera zoom.
export const scenes=['环山公路','赤沙弯道','雪岭回环','滨海公路','城市环线','林间岔道']
const profiles=new Map()
export function region(zone=0){
 let p=profiles.get(zone)
 if(!p){
  const style=zone%6,screens=[1,2,4,2,4,1][(style+Math.floor(zone/6))%6]
  const scale=Math.sqrt(screens)
  p={style,screens,scale,spawn:201*scale,limit:1450*scale,extent:1600*scale}
  profiles.set(zone,p)
 }
 return p
}

// The renderer and simulation sample the same eight curved approach lanes.
// In simulation units, 201 is just outside the last construction ring.
export function bend(zone,axis,r){
 if(zone%6===3&&axis===0)return 0
 const t=Math.min(1,Math.max(0,(r-201)/205))
 return (axis%2?1:-1)*(zone%6===4?0:1)*(.16+.035*Math.cos(zone+axis))*Math.sin(Math.PI*t)**2
}

// Two tidal inlets separated by the east causeway. Values in world space.
export function shore(z){
 return 1410+92*Math.sin(z*.007)+.0016*z*z
}
export function water(x,z){
 return x>1280&&Math.abs(z)>89&&x>shore(z)
}
