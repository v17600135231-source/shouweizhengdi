// 预备役营地
export default function reserve({box,green,pair,cabin,crate}){
  cabin(0,-32,108,46,43,green)
  for(const s of pair)crate(s*27,36,24,green)
  for(const s of pair)box(green,0,81,-32+s*15,113,7,36,s*.1)
}

export function expand({green,gold,pair,apron,bay,tower,array},stage){
  if(stage===2)apron(green)
  if(stage===3)for(const s of pair){
    bay(s*80,-22,33,green)
  }
  if(stage===4){
    array(0,100,-39,gold)
  }
  if(stage===5){
    tower(-72,42,101,gold)
    tower(72,42,101,gold)
  }
}
