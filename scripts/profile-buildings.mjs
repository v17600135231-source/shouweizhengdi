import {Scene} from 'three'
import {structures} from '../battle/structures.js'
import {models} from '../mini/facilities/catalog.js'

const level=Number(process.argv[2]||1)
const all=['core',...models].map((id,i)=>({
 id,level,kind:i<5?i:2,model:i<5?undefined:id,tier:i?0:level-1,hp:1,lift:8,x:i*240,y:0,site:{id}
}))
const base={core:all[0],buildings:all.slice(1),sites:[],radius:112}
function bake(){
 const scene=new Scene()
 structures(scene)(base)
 return scene.children
}
const meshes=bake()
const rows=Object.fromEntries(all.map(({id})=>[id,[0,0,0,0]]))
rows.platform=[0,0,0,0]
for(const mesh of meshes){
 const g=mesh.geometry,attrs=Object.values(g.attributes)
 const row=rows[mesh.count===1?mesh.userData.owners[0].id:'platform']
 row[0]+=g.attributes.position.count
 row[1]+=(g.index??g.attributes.position).count/3*mesh.count
 row[2]+=attrs.reduce((n,a)=>n+a.array.byteLength,g.index?.array.byteLength??0)
 row[3]+=Array.isArray(mesh.material)?g.groups.length:1
}
console.log('id vertices triangles bufferBytes draws')
for(const [id,row] of Object.entries(rows))console.log(id,...row)
console.log('total',...[0,1,2,3].map(i=>Object.values(rows).reduce((n,r)=>n+r[i],0)))
const times=[]
for(let i=0;i<25;i++){
 const start=performance.now()
 bake()
 times.push(performance.now()-start)
}
console.log('median bake ms',times.sort((a,b)=>a-b)[12].toFixed(2))
