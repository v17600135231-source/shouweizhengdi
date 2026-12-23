// 主基地
export default function core(tools,form=0,tier=0){
  // Bake the bearing into the stationary roof, below the recoil pivot.
  const {box,tube,steel,blue,cyan,roof,white,ink}=tools
  tube(ink,0,163,0,69,8,69)
  tube(blue,0,170,0,63,9,63)
  // Keep the pennant outside the entire barrel sweep at every elevation.
  const top=form?218:209
  box(steel,-91,103,-51,34,10,12)
  tube(ink,-105,165,-51,5,124,5)
  box(blue,-105,top,-26,4,28,50)
  box(white,-102,top,-26,3,12,12)
  if(form){
    fortress(tools,form===2)
    if(tier===3)radiators(tools)
    return
  }
  if(tier===1)reinforce(tools)
  tube(blue,0,32,0,192,34,192)
  tube(ink,0,57,0,157,22,157)
  tube(cyan,0,71,0,155,6,155)
  tube(steel,0,85,0,166,22,166)
  for(const s of [-1,1])for(const j of [-1,1]){
   box(steel,s*65,58,j*59,38,86,38)
   box(blue,s*65,106,j*59,40,12,40)
   box(white,s*65,114,j*59,16,4,16)
  }
  tube(ink,0,110,0,100,32,100);tube(blue,0,131,0,116,14,116)
  tube(cyan,0,142,0,96,8,96);tube(roof,0,153,0,102,14,102)
  for(const side of [-1,1])for(let j=-2;j<=2;j++){
   box(ink,j*20,47,side*86,16,22,7);box(cyan,j*20,51,side*90,11,7,3)
   box(roof,side*78,86,j*20,13,12,16)
  }
}

// Separate batch for elevation and recoil.
export function barrel({tube,ink,roof,steel}){
   tube(ink,49,0,0,10,83,10,Math.PI/2)
   for(let j=0;j<5;j++)tube(roof,23+j*6,0,0,13,3,13,Math.PI/2)
   tube(steel,86,0,0,15,18,15,Math.PI/2)
}

// Keep the rotating gun deck at y=160 for every weapon. All corner
// armour stays below its swept volume. The flag sits outside the barrel.
function fortress({box,tube,steel,blue,cyan,roof,gold,white,ink},elite){
  const deep=0x142836,edge=0x91b5c8,signal=elite?0x49ffe3:gold
  const ring=(c,y,d,h)=>tube(c,0,y,0,d,h,d)
  ring(ink,30,208,30)
  ring(blue,65,199,40)
  ring(deep,91,194,15)
  ring(cyan,94,196,6)
  ring(steel,105,207,14)
  ring(ink,119,142,14)
  ring(elite?signal:blue,130,136,8)
  ring(steel,141,148,14)
  ring(roof,154,112,12)
  for(const side of [-1,1]){
    // Recessed blast doors and lit observation windows.
    box(deep,0,46,side*99,76,60,11)
    for(const sign of [-1,1]){
      box(steel,sign*15,42,side*106,27,47,5)
      box(roof,sign*15,55,side*109,23,4,2)
      box(signal,sign*32,43,side*106,4,32,4)
      box(blue,sign*11,76,side*106,28,9,5,sign*.43)
      box(white,sign*10,77,side*109,23,5,3,sign*.43)
    }
    for(let j=-2;j<=2;j++)box(cyan,j*18,93,side*99,14,7,5)
    box(steel,side*98,60,0,20,87,74)
    box(deep,side*109,63,0,5,50,57)
    for(let j=-1;j<=1;j++)box(roof,side*113,65+j*12,0,6,5,50)
    box(blue,side*99,107,0,29,13,80)
    for(const sign of [-1,1]){
      const x=side*73,z=sign*65
      box(ink,x,63,z,48,96,47)
      box(blue,x,72,z,52,62,51)
      box(steel,x,34,z,56,37,54)
      box(roof,x,109,z,51,13,51)
      if(!elite){
        box(ink,x,118,z,36,6,34)
        for(let j=-1;j<=1;j++)box(steel,x+j*10,123,z,6,6,29)
        box(gold,x,91,sign*92,36,7,4)
        box(gold,side*100,91,z,4,7,36)
        continue
      }
      // Four power pylons with exposed cores and swept outer shields.
      box(deep,x,124,z,42,34,42)
      box(signal,x,129,z,44,12,44)
      box(blue,x,144,z,49,14,47)
      box(edge,x,153,z,34,5,33)
      box(deep,x,157,z,23,4,21)
      box(signal,x,160,z,16,3,14)
      box(edge,side*102,83,z,13,111,32,side*.12)
      box(ink,side*111,73,z,9,85,18,side*.12)
      box(signal,side*116,73,z,4,67,7,side*.12)
      box(deep,x,76,sign*92,25,78,8)
      box(signal,x,80,sign*97,9,60,4)
      box(gold,x,50,sign*100,22,7,4)
    }
    if(elite){
      box(ink,side*98,122,0,24,18,71)
      for(let j=-2;j<=2;j++)box(signal,side*111,122,j*13,4,9,8)
      box(blue,0,115,side*93,94,10,23)
      box(gold,0,122,side*94,40,4,10)
    }
  }
}

function reinforce({box,ink,roof,gold,blue}){
  for(const side of [-1,1]){
    box(blue,side*95,66,0,12,49,76)
    box(gold,side*102,82,0,4,6,70)
    for(const sign of [-1,1]){
      box(roof,side*65,67,sign*81,32,65,8)
      box(ink,side*65,73,sign*86,24,28,3)
      box(gold,side*65,80,sign*89,25,8,4)
      box(gold,side*65,116,sign*59,30,6,13)
    }
  }
}

function radiators({box,ink,gold,cyan,steel}){
  for(const side of [-1,1]){
    box(ink,side*96,119,0,27,18,69)
    for(let i=-2;i<=2;i++)box(steel,side*96,130,i*13,29,16,7)
    for(const sign of [-1,1]){
      box(ink,side*73,128,sign*65,33,11,32)
      box(cyan,side*73,136,sign*65,29,6,28)
      box(steel,side*73,142,sign*65,24,6,23)
      box(gold,side*73,76,sign*92,36,6,4)
    }
  }
}
