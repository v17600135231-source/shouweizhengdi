// Render the landing art once via Vite. Only the exported WebP ships on the home page.
import * as T from 'three'
import {workshop} from '../battle/models.js'
export function cover(){
 const scene=new T.Scene(), actors=workshop(scene,true)
 actors.begin()
 function unit(k,x,y,z,s,yaw,direction=yaw,bank=0){
  actors.model({k,t:0,world:true,yaw,direction,gait:0,phase:1,stance:0,breath:0,elevation:.09,alt:0,bank},1,new T.Matrix4().makeScale(s,s,s).setPosition(x,y,z))
 }
 unit(12,60,0,0,1.5,2.18,2.76)
 unit(6,-83,0,70,1.28,2.34)
 unit(9,-122,0,32,1,2.85)
 unit(16,55,160,-90,.51,2.8,2.8,.44)
 unit(16,117,148,-120,.31,2.8,2.8,.44)
 actors.finish()
 scene.add(new T.HemisphereLight(0xe2efff,0x654947,1.7))
 function light(c,n,x,y,z){const l=new T.DirectionalLight(c,n);l.position.set(x,y,z);scene.add(l)}
 light(0xffd593,4,-5,3,-4);light(0xa1dfff,2,4,3,3)
 const camera=new T.OrthographicCamera(-210,210,140,-140,1,2000)
 camera.position.set(0,205,700);camera.lookAt(0,80,0)
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 renderer.setSize(1600,1066);renderer.render(scene,camera)
 return renderer.domElement.toDataURL('image/webp',.94)
}
