// Cost, hit points, per-shot damage, reach and interval are game units.
export const modern=[
 ['步枪兵',65,110,12,284,.32],
 ['狙击兵',105,82,85,490,2.55],
 ['机枪兵',115,152,9,335,.112],
 ['火箭兵',130,102,70,367,2.65],
 ['防爆兵',100,305,15,160,.58],
 ['武装吉普',165,305,14,325,.145],
 ['坦克',250,715,115,406,2.95],
 ['直升机',280,370,18,395,.20],
 ['装甲车',210,505,26,353,.32],
 ['防空兵',125,98,81,755,2.25],
 ['战斗机',320,288,38,830,.19]
]
// IDs 6–16 are shared by wave data, saved games and the sprite atlas.
export const unitStats=k=>modern[k-6]
const speeds=[78,57,56,64,51,139,47,155,103,61,485]
export const unitSpeed=k=>speeds[k-6]
export const air=k=>k===13||k===16
export const vehicle=k=>k>=11&&k!==15
