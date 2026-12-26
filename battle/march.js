import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {stepPose} from './motion.js'
import {joint} from './ik.js'
import {rig} from './rig.js'
import {blue,red,coloredPart} from './rigid.js'

const hipOrigin=[0,0],knee2d=[0,0]
// Use the same planted feet and knee solver for close-up IK and distant strides.
export function legPose(side,phase,gait,prone,level,brace=0,kneel=0,out){
 const step=stepPose(phase+(side<0?Math.PI:0))
 const res=out??{foot:[0,0,0],knee:[0,0,0],ankle:[0,0,0],roll:0}
 const {foot,knee,ankle}=res
 foot[0]=gait*step.x-side*(8.5+brace*2)*(1-gait)-prone*31
 foot[1]=3.1+gait*step.lift
 foot[2]=side*(6.6+brace-gait*(2.5+brace))
 if(kneel){
  foot[0]+=(side>0?-13:6)*kneel
  foot[1]+=(side>0?2.5:0)*kneel
 }
 hipOrigin[1]=level
 joint(hipOrigin,foot,19,1,knee2d)
 knee[0]=knee2d[0]+(-14-knee2d[0])*prone
 knee[1]=knee2d[1]+(7-knee2d[1])*prone
 knee[2]=side*5.6
 if(kneel&&side>0){
  knee[0]+=(-4-knee[0])*kneel
  knee[1]+=(5-knee[1])*kneel
 }
 ankle[0]=foot[0]+(knee[0]-foot[0])*.12
 ankle[1]=foot[1]+2.4
 ankle[2]=foot[2]
 res.roll=step.roll*gait-(side>0?kneel*.55:0)
 return res
}

// The wider stride atlas includes the hip, knee and kneecap. Adjacent rows are
// interpolated in the vertex shader, including the wrap from frame 31 to 0.
const frames=32
export function marchCycle(low,material,dark,pad){
 const matrix=new T.Matrix4(),up=new T.Vector3(0,1,0)
 const q=new T.Quaternion(),delta=new T.Vector3(),v=new T.Vector3(),scale=new T.Vector3()
 const normal=new T.Matrix3(),pieces=[]
 const parts=[low.limb,low.limb,low.boot]
 const colors=[blue[2],dark,dark]
 if(pad){
  parts.push(pad,pad,pad)
  colors.push(blue[2],dark,0x394758)
 }
 for(let side=0;side<2;side++)parts.forEach((shape,i)=>{
  const hex=colors[i]
  pieces.push(coloredPart(shape,matrix,new T.Color(hex),false,hex))
 })
 const geometry=mergeGeometries(pieces)
 const width=geometry.attributes.position.count
 const data=new Uint16Array(width*frames*8)
 let index=0
 function write(row){
  const offset=(row*width+index)*4
  data[offset]=T.DataUtils.toHalfFloat(v.x)
  data[offset+1]=T.DataUtils.toHalfFloat(v.y)
  data[offset+2]=T.DataUtils.toHalfFloat(v.z)
 }
 function rod(a,b,r){
  delta.set(b[0]-a[0],b[1]-a[1],b[2]-a[2])
  scale.set(r,delta.length(),r)
  q.setFromUnitVectors(up,delta.normalize())
  matrix.compose(v.set((a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5),q,scale)
 }
 for(let i=0;i<frames;i++){
  const phase=i*Math.PI*2/frames,level=rig({phase,gait:1,k:6}).hip+5
  index=0
  for(const side of [-1,1]){
   const {foot,knee,ankle,roll}=legPose(side,phase,1,0,level)
   for(let part=0;part<parts.length;part++){
    if(part===0)rod([0,level,side*5],knee,8.8)
    if(part===1)rod(knee,ankle,7.25)
    if(part===2)matrix.makeRotationZ(roll).setPosition(...foot)
    if(part===3)matrix.makeScale(9,9,8).setPosition(0,level,side*5)
    if(part>=4){
     const flex=(Math.atan2(knee[0],level-knee[1])+Math.atan2(ankle[0]-knee[0],knee[1]-ankle[1]))*.5
     matrix.makeRotationZ(flex).setPosition(...knee)
     if(part===4)matrix.scale(scale.set(6.9,7,6.3))
     else{
      matrix.setPosition(v.set(2.3,.05,0).applyMatrix4(matrix))
      matrix.scale(scale.set(3.8,6.6,5.9))
     }
    }
    normal.getNormalMatrix(matrix)
    const attrs=geometry.attributes,shape=parts[part]
    for(let j=0;j<shape.attributes.position.count;j++,index++){
     v.fromBufferAttribute(attrs.position,index).applyMatrix4(matrix);write(i)
     v.fromBufferAttribute(attrs.normal,index).applyNormalMatrix(normal);write(i+frames)
    }
   }
  }
 }
 const texture=new T.DataTexture(data,width,frames*2,T.RGBAFormat,T.HalfFloatType)
 texture.needsUpdate=true
 const surface=material.clone(),depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
 surface.vertexColors=true
 const enemy=new T.Color(red[2]).toArray().join(',')
 for(const mat of [surface,depth]){
  mat.onBeforeCompile=s=>{
   s.uniforms.strides={value:texture}
   s.vertexShader=`uniform highp sampler2D strides;
    vec3 strideAt(int offset){
     float t=fract(instanceColor.x)*${frames}.0;
     int a=int(t);
     return mix(texelFetch(strides,ivec2(gl_VertexID,a+offset),0).xyz,
      texelFetch(strides,ivec2(gl_VertexID,(a+1)%${frames}+offset),0).xyz,fract(t));
    }
   `+s.vertexShader
    .replace('#include <begin_vertex>','vec3 transformed=strideAt(0);')
    .replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(strideAt('+frames+'));')
    .replace('#include <color_vertex>',`vColor.rgb=uv.y==3.0?mix(color.rgb,vec3(${enemy}),instanceColor.y):color.rgb;`)
  }
 }
 return {geometry,surface,depth,texture}
}
