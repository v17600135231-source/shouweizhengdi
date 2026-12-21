// 补给仓
export default function supply({steel,gold,green,pair,cabin,crate}){
  cabin(0,-32,108,46,43,green)
  for(const s of pair)crate(s*27,36,24,gold)
  crate(0,63,24,steel)
}

export function expand({box,ink,steel,green,gold,pair,apron,bay,tower,gantry},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    bay(s*81,-17,42,green)
  }
  if(stage===4){
    gantry(-62,88,gold,52)
    box(steel,0,78,-17,96,7,38)
    for(const s of pair){
      box(gold,s*22,93,-17,38,24,32)
      box(ink,s*22,93,-17,8,26,34)
    }
  }
  if(stage===5){
    tower(-77,36,103,gold)
    bay(76,40,68,green,31,40)
  }
}
