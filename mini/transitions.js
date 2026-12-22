// Time-based curves shared by the renderer and simulation.
export const removalAge=1.9
export const buildDuration=1650
export const moveDuration=460
export function ease(t){
 t=Math.max(0,Math.min(1,t))
 return t*t*(3-2*t)
}
export const sinkDepth=age=>110*ease((age-1.05)/(removalAge-1.05))
