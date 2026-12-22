// Three.js constructs its LoadingManager at import time. Mini games load
// assets through platform APIs, so only local cancellation state is needed.
class LocalController {
 constructor(){this.signal={aborted:false}}
 abort(){this.signal.aborted=true}
}
const Controller=typeof AbortController==='function'?AbortController:LocalController
export {Controller as AbortController}
