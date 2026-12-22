// Short, outlined tactical symbols in logical pixels. No font or image load.
export function signal(c,kind,x,y,tint){
 c.save()
 c.translate(x,y)
 c.lineCap='round';c.lineJoin='round'
 c.beginPath()
 if(kind==='bomb'){
  c.rotate(.68)
  c.moveTo(-3,-7);c.lineTo(3,-7);c.lineTo(1,-4)
  c.bezierCurveTo(7,1,2,7,0,7);c.bezierCurveTo(-2,7,-7,1,-1,-4);c.closePath()
 }else if(kind==='return'){
  c.moveTo(-5,-3);c.lineTo(2,-3);c.bezierCurveTo(8,-3,8,5,2,5);c.lineTo(-3,5)
  c.moveTo(-2,-7);c.lineTo(-6,-3);c.lineTo(-2,1)
 }else if(kind==='fuel'){
  c.moveTo(-6,6);c.lineTo(-6,-6);c.lineTo(1,-6);c.lineTo(1,6);c.closePath()
  c.moveTo(-6,-1);c.lineTo(1,-1);c.lineTo(4,0);c.lineTo(4,4)
  c.bezierCurveTo(4,6,7,6,7,4);c.lineTo(7,-3);c.lineTo(4,-6)
 }else if(kind==='smoke'){
  c.moveTo(-5,4);c.bezierCurveTo(-11,4,-10,-3,-5,-3)
  c.bezierCurveTo(-3,-9,4,-8,5,-3);c.bezierCurveTo(11,-3,11,4,5,4)
  c.closePath();c.moveTo(-3,7);c.lineTo(4,7)
 }else if(kind==='hidden'||kind==='seen'){
  c.moveTo(-8,0);c.bezierCurveTo(-4,-7,4,-7,8,0);c.bezierCurveTo(4,7,-4,7,-8,0)
  c.moveTo(2,0);c.arc(0,0,2,0,Math.PI*2)
  if(kind==='hidden'){c.moveTo(-6,-6);c.lineTo(6,6)}
 }else{
  c.arc(0,0,6,0,Math.PI*2);c.moveTo(0,-3);c.lineTo(0,0);c.lineTo(3,2)
 }
 c.strokeStyle='#13212c';c.lineWidth=3.8;c.stroke()
 c.strokeStyle=tint;c.lineWidth=1.9;c.stroke()
 c.restore()
}
