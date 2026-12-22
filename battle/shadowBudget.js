import {ShaderChunk} from 'three'

// Keep full PCF at normal load. Under sustained pressure, interpolate the four
// nearest shadow tests instead. A uniform avoids relinking during a battle.
const marker='#if defined( SHADOWMAP_TYPE_PCF )'
const end='#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'
const chunk=ShaderChunk.shadowmap_pars_fragment
const start=chunk.indexOf(marker),stop=chunk.indexOf(end,start)
const filtered=start<0||stop<0?null:chunk.slice(0,start)+marker+`
 if(lightShadows){
  vec2 p=shadowCoord.xy*shadowMapSize-.5;
  vec2 f=fract(p),texel=1./shadowMapSize;
  vec2 uv=(floor(p)+.5)*texel;
  shadow=mix(
   mix(texture2DCompare(shadowMap,uv,shadowCoord.z),
       texture2DCompare(shadowMap,uv+vec2(texel.x,0.),shadowCoord.z),f.x),
   mix(texture2DCompare(shadowMap,uv+vec2(0.,texel.y),shadowCoord.z),
       texture2DCompare(shadowMap,uv+texel,shadowCoord.z),f.x),f.y);
 }else{
`+chunk.slice(start+marker.length,stop)+'}\n'+chunk.slice(stop)

export function shadowBudget(mat,uniform){
 if(!filtered||!uniform)return
 // Preserve the actor's palette, lamps or stride shader and its cache identity.
 const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey()
 mat.customProgramCacheKey=()=>key+'-adaptive-shadows'
 mat.onBeforeCompile=(shader,renderer)=>{
  compile.call(mat,shader,renderer)
  shader.uniforms.lightShadows=uniform
  shader.fragmentShader='uniform bool lightShadows;\n'+shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',filtered)
 }
}
