// 物资调度站
export default function dispatch({blue,gold,pair,mast,cabin,crate}){
  cabin(0,-32,108,46,43,blue)
  for(const s of pair)crate(s*27,36,24,gold)
  mast(-47,-26,72,52,gold)
}

export function expand({blue,gold,cyan,pair,apron,bay,tower,array,dish},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    bay(s*82,-9,47,blue)
  }
  if(stage===4){
    array(0,75,-60,gold)
  }
  if(stage===5){
    tower(70,-48,123,cyan)
    dish(-71,43,84,gold)
  }
}
