import {defeatPose,burst} from './defeat.js'
import {Scene,OrthographicCamera,DirectionalLight,HemisphereLight,Color,Matrix4} from 'three'
import {invader} from '../../battle/enemies/catalog.js'
import {workshop} from '../../battle/models.js'
import {air,vehicle} from '../../battle/catalog.js'

// Share the field's WebGL context. Only this isolated scene is drawn and
// no simulation, snapshots, sounds or discovery events are triggered.
export function inspection(renderer,transparent=false){
 const scene=new Scene(),cam=new OrthographicCamera(-1,1,1,-1,1,1500)
 const key=new DirectionalLight(0xfff1d4,2.8),rim=new DirectionalLight(0x89d7ff,2.5)
 key.position.set(180,270,180);rim.position.set(-150,140,-160)
 scene.add(key,rim,new HemisphereLight(0xe2f5ff,0x91a1af,1.8))
 if(!transparent)scene.background=new Color(0x102838)
 const units=workshop(scene,true),root=new Matrix4()
 const u={t:1,world:true,alt:0,phase:.45,gait:0,flash:0}
 let previous=''
 return (c,x,y,w,h,density,k,yaw,zoom,pose,elapsed=0,force)=>{
  const canvas=renderer.domElement
  const ratio=Math.min(2.4,density)
  const width=Math.round(w*ratio),height=Math.round(h*ratio)
  const id=[width,height,k,yaw,zoom,pose,elapsed].join('/')
  const flying=air(k),heavy=vehicle(k),death=pose===4
  const blast=flying||heavy
  const radius=(invader[k]?.span??(k===21?146:k===22?149:k===19?68:k===20?97:k===18?78:flying?136:heavy?106:61))
  const span=radius/zoom
  root.identity()
  u.stance=u.prone=u.gait=0
  const opacity=death?defeatPose(root,u,elapsed,flying,heavy,radius):1
  if(opacity&&(force||previous!==id||canvas.width!==width||canvas.height!==height)){
   if(canvas.width!==width||canvas.height!==height)renderer.setSize(width,height,false)
   const center=k>=54?60:k===25?58:k===21?59:k===22?79:flying?0:heavy?33:39
   cam.left=-(cam.right=span*w/h);cam.bottom=-(cam.top=span)
   cam.position.set(0,center+(flying?310:heavy?210:95),460)
   cam.lookAt(0,center,0);cam.updateProjectionMatrix()
   const t=elapsed,skill=pose===3,attack=pose===2||skill
   const cycle=t%1.5
   if(pose===1&&!flying)root.elements[12]=Math.sin(t*2.1)*span*.19
   u.k=k;u.yaw=u.direction=yaw
   u.phase=.45+(pose===1?t*10:0)
   u.stage=skill?Math.min(2,Math.floor(t*1.35)):0
   u.detach=u.stage?Math.min(1,(t-u.stage/1.35)/.38):1
   u.rage=skill&&t>1
   u.flash=attack?Math.max(0,.13-Math.abs(cycle-1)):0
   if(pose===1)u.gait=1
   u.charge=attack&&cycle<1?cycle:0
   u.bank=flying&&pose===1?.42*Math.sin(t*3):0
   units.begin();units.model(u,t+.1,root);units.finish()
   const enabled=renderer.shadowMap.enabled
   renderer.shadowMap.enabled=false
   try{renderer.render(scene,cam);previous=id}
   finally{renderer.shadowMap.enabled=enabled}
  }
  if(!death){c.drawImage(canvas,x,y,w,h);return}
  c.save()
  c.beginPath();c.rect(x,y,w,h);c.clip()
  c.fillStyle='#102838';c.fillRect(x,y,w,h)
  if(opacity){c.globalAlpha=opacity;c.drawImage(canvas,x,y,w,h);c.globalAlpha=1}
  const size=h*Math.min(1.24,zoom)
  if(blast)burst(c,x+w/2-(flying?size*.1:0),y+h*.5+(flying?size*.12:0),size*.4,elapsed-(flying?.13:.045),true)
  else{
   burst(c,x+w/2,y+h*.5-size*.13,size*.18,elapsed,false)
   burst(c,x+w/2-size*.13,y+h*.5+size*.18,size*.16,elapsed-.31,false)
  }
  c.restore()
 }
}
