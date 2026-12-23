import assert from 'node:assert/strict'
import {obstacles} from '../battle/obstacles.js'
import {region,bend} from '../battle/region.js'
import {zones} from '../battle/season.js'
import {assault,assaultSpeed} from '../mini/assault.js'
import {bodyRadius,clearSpawn} from '../mini/terrainRoute.js'

// Exercise both distant and close camera edges, including off-road entrances.
let cases=0
for(let zone=0;zone<zones.length;zone++){
 const terrain=obstacles(zone),area=region(zone)
 const b={area,terrain,targets:[{x:0,y:0,hp:1000,max:1000,item:{}}],enemies:[],r:{zone},units:[],time:0}
 for(let axis=0;axis<8;axis++)for(const slot of [-1,0,1])for(const k of [6,12,21]){
  const end=area.spawn,angle=axis*Math.PI/4+(end>201?bend(zone,axis,end)+slot*.016:slot*Math.PI/16)
  const dx=Math.cos(angle),dy=Math.sin(angle)*15/17
  for(const d of [565,end+5+((cases/2)*37%(540-end))]){
   const e={k,boss:k===21,hp:200,x:dx*d,y:dy*d,entryX:dx,entryY:dy,entryEnd:end,phase:0,d,cd:999}
   if(end>201){e.lane=axis;e.offset=slot*.016}
   clearSpawn(b,e);b.enemies[0]=e
   const label=[zone,axis,slot,k,d].join('/'),radius=bodyRadius(e),step=assaultSpeed(k)*.05
   for(let j=0;j<3200&&(e.lane!=null||e.entryEnd!=null);j++){
    const x=e.x,z=e.y*17/15
    b.time+=.05;assault(e,b,.05,1)
    assert.ok(!terrain.blocked(e.x,e.y*17/15,radius),'collision '+label)
    assert.ok(Math.hypot(x-e.x,z-e.y*17/15)<=step+1e-6,'jump '+label)
   }
   assert.ok(e.entryEnd==null&&e.lane==null&&Math.abs(Math.hypot(e.x,e.y*17/15)-201)<.001,'stall '+label)
   cases++
  }
 }
}
console.log(cases,'ground approaches passed')
