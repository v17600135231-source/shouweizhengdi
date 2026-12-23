// 矿场
export default function mine({box,tube,steel,roof,gold,ink}){
  for(const a of [-1,1]){
   tube(steel,56*a,42,32,24,48,24)
   for(const h of [28,55,66])tube(gold,56*a,h,32,26,4,26)
   box(ink,39*a,41,30,6,43,5)
   for(let i=0;i<5;i++)box(roof,39*a,29+i*7,34,10,2,3)
  }
  box(ink,0,29,0,116,26,96)
  for(const a of [-1,1]){
   box(steel,0,66,a*18,68,6,6,a*.48)
   box(steel,0,80,a*18,58,6,6,-a*.48)
   tube(ink,a*51,54,-25,26,42,26);tube(gold,a*51,75,-25,28,6,28)
   tube(ink,a*15,117,0,27,10,27,Math.PI/2)
  }
  for(let i=0;i<5;i++)box(roof,0,19+i*4,86-i*6,60,4,7)
  for(const s of [-1,1]){
   box(gold,s*27,68,0,10,95,14,s*.38)
   box(roof,s*38,54,26,13,68,14)
  }
  box(steel,0,106,0,68,10,38);tube(gold,0,77,0,19,43,19)
  // Guide rails flank the reciprocating head, clear of the bullion stack.
  for(const s of [-1,1])box(steel,s*26,80,24,5,63,14)
  for(let j=0;j<6;j++)box(gold,(j%3-1)*23,48+Math.floor(j/3)*12,48,21,11,19)
}

export function expand({box,ink,steel,gold,pair,apron,stack,gantry},stage){
  if(stage===2)apron(gold)
  if(stage===3)for(const s of pair){
    stack(s*89,0,91,gold)
  }
  if(stage===4){
    gantry(-58,121,steel,69)
    for(const x of [-46,-22,2,26,50])box(gold,x,122,-47,13,12,5,.35)
  }
  if(stage===5){
    gantry(0,156,gold)
    box(ink,0,137,0,35,23,26)
    box(gold,0,137,14,24,9,4)
  }
}
