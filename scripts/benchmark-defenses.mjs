import {MeshStandardMaterial} from 'three'
import {defenses} from '../mini/defenses/catalog.js'
import {defenseArt} from '../battle/defenseArt.js'

export function measure(){
 const cache=new Map(),rows=[]
 let parts
 const draw=defenseArt((key,g)=>parts.push(g),new MeshStandardMaterial(),cache,new Set())
 for(const defense of defenses)for(let level=1;level<=5;level++){
  parts=[]
  draw({defense,level,x:0,y:0},0,1)
  const [base,cradle,head]=parts.map(g=>g.drawRange.count/3)
  const far=parts.reduce((n,g)=>n+g.userData.ranges.far/3,0)
  const shadow=parts.reduce((n,g)=>n+g.userData.ranges.shadow/3,0)
  const vertices=parts.reduce((n,g)=>n+g.attributes.position.count,0)
  rows.push({name:defense.name,level,base,cradle,head,total:base+cradle+head,far,shadow,vertices})
 }
 let bytes=0
 for(const g of cache.values()){
  bytes+=g.index.array.byteLength
  for(const a of Object.values(g.attributes))bytes+=a.array.byteLength
 }
 return {bytes,geometries:cache.size,rows}
}
const data=measure()
if(process.argv.includes('--json'))console.log(JSON.stringify(data))
else{
 for(let i=1;i<=5;i++){
  const level=data.rows.filter(r=>r.level===i)
  const peak=level.reduce((a,b)=>a.total>b.total?a:b)
  console.log('Lv',i,level.reduce((n,r)=>n+r.total,0),'near',level.reduce((n,r)=>n+r.far,0),'far',level.reduce((n,r)=>n+r.shadow,0),'shadows',level.reduce((n,r)=>n+r.vertices,0),'vertices, peak',peak.name,peak.total)
 }
 console.log(data.geometries,'geometries',data.bytes,'bytes')
}
