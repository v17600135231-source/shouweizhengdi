// Deterministic CPU stress test. No WebGL, frame pacing or adaptive quality.
import {assault} from '../mini/assault.js'
import {outpost} from '../battle/defense.js'
import {map,mid} from '../battle/map.js'
import {battlefield,tacticalCamera} from '../battle/world.js'
import {performance} from 'node:perf_hooks'
import {StaticDrawUsage} from 'three'
const fort=outpost(map),camera=tacticalCamera()
camera.resize(844,390)
camera.view(.52,.68,2450)
for(const s of fort.sites){s.owned=true;fort.place(1,s,Infinity)}
const targets=[fort.core,...fort.buildings].map(s=>({x:(s.x-mid)*.17,y:s.y*.15,hp:5000,max:5000,item:{}}))
const enemies=Array.from({length:96},(_,i)=>({k:i%4?6:12,phase:i*.38,hp:500,cd:100}))
const b={enemies,targets,time:0}
const point=[]
function run(frame){
 let sum=0
 for(let i=0;i<enemies.length;i++){
  const e=enemies[i],a=i*2.4+frame*.001,r=150+i%7*10
  e.x=r*Math.cos(a);e.y=r*Math.sin(a)*15/17
  e.cd=100;e.phase=i*.38;e.yaw=a;e.target=null;e.review=0
 }
 for(const e of enemies){
  assault(e,b,1/60,1)
  const x=mid+e.x/.17,z=e.y/.15
  const p=camera.project(x,z,133,point)
  sum+=e.x+e.y+p[0]+p[1]+fort.groundHeight(x,z)
 }
 return sum
}
const samples=[]
let checksum=0
for(let i=-400;i<1600;i++){
 b.time=i/60
 const t=performance.now()
 checksum+=run(i)
 if(i>=0)samples.push(performance.now()-t)
}
samples.sort((a,b)=>a-b)
console.log({median:samples[800],p95:samples[1520],checksum})

const renderer={domElement:{width:844,height:390},shadowMap:{},render(scene){
 const layer=scene.children.find(m=>m.geometry?.attributes.center?.usage===StaticDrawUsage)
 console.log('terrain shadows',layer.visible?layer.geometry.instanceCount:0)
 console.log('terrain instances',scene.children.reduce((n,m)=>n+(m.isInstancedMesh&&m.visible?m.count:0),0))
}}
const world=battlefield({clientWidth:844,clientHeight:390},{renderer,mobile:true,bufferScale:1,groundImage:{}})
world.resize(844,390)
for(const distance of [7150,3950,1800]){
 world.view(0,.68,distance)
 world.render([],[],0,{shots:[],events:[],time:0,targets:[]})
}
