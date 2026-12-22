const fallback='"PingFang SC","Microsoft YaHei",sans-serif'
// Keep the existing CJK stack. Mini-game hosts return their own local family name.
export function typeface(api,refresh){
 let family=''
 function accept(name){
  if(typeof name==='string'&&name){
   family='"'+name.replace(/["\\]/g,'')+'",'
   refresh()
  }
 }
 try{
  const result=api.loadFont?.('fonts/valley.ttf')
  if(result?.then)result.then(accept,()=>{})
  else if(typeof result==='string')family='"'+result.replace(/["\\]/g,'')+'",'
 }catch{/* System fallback for clients without custom font support. */}
 return (size,weight=400)=>weight+' '+size+'px '+family+fallback
}

// Source cells correspond to scripts/field-font.py. No measurements or temporary
// canvases on the render path. Only left-aligned HUD readouts use this fast path.
const chars='0123456789:/.%'
const advances=[32,32,32,32,32,32,32,32,32,32,15,26,14,40]
// Use the same advances for layout and drawing, including spaces and separators.
export function digitWidth(value,size){
 let width=0
 for(const ch of value)width+=ch===' '?10:advances[chars.indexOf(ch)]
 return width*size/60
}
export function drawDigits(c,sheet,value,x,y,size,color){
 if(!sheet.ready||!/^\d[\d :/.%]*$/.test(value))return false
 const row=color==='#f6f4e7'?0:color==='#75ebd3'?1:color==='#ffdc79'?2:-1
 if(row<0)return false
 const scale=size/60
 for(let i=0;i<value.length;i++){
  if(value[i]===' '){x+=10*scale;continue}
  const n=chars.indexOf(value[i]),advance=advances[n]*scale
  c.drawImage(sheet.img,n*40,row*56,40,56,x+advance/2-20*scale,y-28*scale,40*scale,56*scale)
  x+=advance
 }
 return true
}
