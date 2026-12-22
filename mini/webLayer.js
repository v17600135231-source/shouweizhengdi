// Let the browser composite WebGL under the transparent HUD. Keep the same
// logical viewport (including safe-area offsets and portrait rotation) as input.
export function webLayer(screen){
 let field,viewport
 function layout(){
  if(!field||!viewport)return
  const {x,y,width,height,rotated}=viewport
  field.style.cssText='position:fixed;pointer-events:none;transform-origin:0 0;'+
   'left:'+x+'px;top:'+y+'px;width:'+width+'px;height:'+height+'px;'+
   'transform:rotate('+(rotated?90:0)+'deg)'
 }
 return {
  setViewport(v){viewport=v;layout()},
  mountField(canvas){field=canvas;layout();screen.before(field)},
  showField(active){if(field&&field.hidden===active)field.hidden=!active}
 }
}
