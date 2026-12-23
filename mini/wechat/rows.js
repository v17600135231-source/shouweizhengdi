// Shared by the two runtimes at build time. No friend records cross the boundary.
export function rows(ctx,createImage,refresh){
 const images=new Map()
 return (list,page,endless,message)=>{
  const c=ctx
  c.fillStyle='#0e2333';c.fillRect(0,0,680,302)
  function text(t,x,y,color,size=14,align='left'){
   c.fillStyle=color;c.font='500 '+size+'px sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(String(t),x,y)
  }
  const mint='#73f5df',gold='#ffd37b',white='#ecf5ff',dim='#98b6c9'
  if(message||!list.length){text(message||'暂无成绩，完成战斗后上榜',340,142,dim,16,'center');return}
  text('排名',20,14,dim,12);text('指挥官',106,14,dim,12)
  text(endless?'防守波次':'战役星数',478,14,dim,12,'right')
  text(endless?'击杀':'通关数',648,14,dim,12,'right')
  const start=page*5
  for(let i=start;i<Math.min(list.length,start+5);i++){
   const {name,avatar,mine,value}=list[i],y=53+(i-start)*49
   c.fillStyle=mine?'#164e58':i%2?'#132d40':'#19384a';c.fillRect(0,y-22,680,44)
   c.fillStyle=mine?mint:i<3?gold:'#365165';c.fillRect(0,y-17,3,34)
   text(i+1,32,y,i<3?gold:white,16,'center')
   c.save();c.beginPath();c.arc(79,y,16,0,Math.PI*2);c.clip()
   c.fillStyle='#346075';c.fillRect(63,y-16,32,32)
   if(avatar){
    let a=images.get(avatar)
    if(!a){
     const img=createImage()
     images.set(avatar,a={img})
     img.onload=()=>{a.ready=true;refresh()}
     img.onerror=()=>{}
     img.src=avatar
    }
    if(a.ready)c.drawImage(a.img,63,y-16,32,32)
   }
   c.restore()
   const chars=Array.from(name||'微信玩家')
   text((mine?'我 · ':'')+chars.slice(0,14).join('')+(chars.length>14?'…':''),106,y,mine?mint:white,15)
   const unit=endless?10000000:1000
   text(Math.floor(value/unit),478,y,gold,17,'right');text(value%unit,648,y,white,16,'right')
  }
  text((page+1)+'  /  '+Math.ceil(list.length/5),340,283,dim,13,'center')
 }
}
