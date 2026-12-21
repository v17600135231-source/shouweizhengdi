var I0=Object.create;var ko=Object.defineProperty;var P0=Object.getOwnPropertyDescriptor;var L0=Object.getOwnPropertyNames;var D0=Object.getPrototypeOf,U0=Object.prototype.hasOwnProperty;var Be=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},N0=(n,t)=>{for(var e in t)ko(n,e,{get:t[e],enumerable:!0})},$u=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of L0(t))!U0.call(n,s)&&s!==e&&ko(n,s,{get:()=>t[s],enumerable:!(i=P0(t,s))||i.enumerable});return n};var B0=(n,t,e)=>(e=n!=null?I0(D0(n)):{},$u(t||!n||!n.__esModule?ko(e,"default",{value:n,enumerable:!0}):e,n)),F0=n=>$u(ko({},"__esModule",{value:!0}),n);var f0=Be(()=>{"use strict";Number.EPSILON===void 0&&(Number.EPSILON=Math.pow(2,-52));Math.sign===void 0&&(Math.sign=function(n){return n<0?-1:n>0?1:+n});Function.prototype.name===void 0&&Object.defineProperty(Function.prototype,"name",{get:function(){return this.toString().match(/^\s*function\s*([^(\s]*)/)[1]}});Object.assign===void 0&&(function(){Object.assign=function(n){"use strict";if(n==null)throw new TypeError("Cannot convert undefined or null to object");for(var t=Object(n),e=1;e<arguments.length;e++){var i=arguments[e];if(i!=null)for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(t[s]=i[s])}return t}})()});var Bo=Be(el=>{"use strict";Object.defineProperty(el,"__esModule",{value:!0});el.Tools=void 0;var rb={error:function(n){console.error(n)}};el.Tools=rb});var Oi=Be(nl=>{"use strict";Object.defineProperty(nl,"__esModule",{value:!0});nl.V3=void 0;var ob=(function(){function n(t,e,i){this.x=t||0,this.y=e||0,this.z=i||0}return n.prototype.set=function(t,e,i){return this.x=t||0,this.y=e||0,this.z=i||0,this},n.prototype.distanceTo=function(t){return Math.sqrt(this.distanceToSquared(t))},n.prototype.distanceToSquared=function(t){var e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s},n.prototype.abs=function(){return new n(this.x<0?-this.x:this.x,this.y<0?-this.y:this.y,this.z<0?-this.z:this.z)},n.prototype.dot=function(t){return this.x*t.x+this.y*t.y+this.z*t.z},n.prototype.length=function(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)},n.prototype.lengthSq=function(){return this.x*this.x+this.y*this.y+this.z*this.z},n.prototype.normalize=function(){return this.divideScalar(this.length()||1)},n.prototype.normalised=function(){return new n(this.x,this.y,this.z).normalize()},n.prototype.add=function(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this},n.prototype.min=function(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this},n.prototype.plus=function(t){return new n(this.x+t.x,this.y+t.y,this.z+t.z)},n.prototype.minus=function(t){return new n(this.x-t.x,this.y-t.y,this.z-t.z)},n.prototype.divideBy=function(t){return new n(this.x/t,this.y/t,this.z/t)},n.prototype.multiply=function(t){return new n(this.x*t,this.y*t,this.z*t)},n.prototype.multiplyScalar=function(t){return this.x*=t,this.y*=t,this.z*=t,this},n.prototype.divideScalar=function(t){return this.multiplyScalar(1/t)},n.prototype.cross=function(t){return new n(this.y*t.z-this.z*t.y,this.z*t.x-this.x*t.z,this.x*t.y-this.y*t.x)},n.prototype.crossVectors=function(t,e){var i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this},n.prototype.negate=function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this},n.prototype.negated=function(){return new n(-this.x,-this.y,-this.z)},n.prototype.clone=function(){return new n(this.x,this.y,this.z)},n.prototype.copy=function(t){return this.x=t.x,this.y=t.y,this.z=t.z,this},n.prototype.approximatelyEquals=function(t,e){if(e<0)return!1;var i=Math.abs(this.x-t.x),s=Math.abs(this.y-t.y),r=Math.abs(this.z-t.z);return i<e&&s<e&&r<e},n.prototype.zero=function(){return this.x=0,this.y=0,this.z=0,this},n.prototype.rotate=function(t,e){var i=Math.cos(t),s=Math.sin(t),r,o,a;switch(e){case"X":r=this.x,o=this.y*i-this.z*s,a=this.y*s+this.z*i;break;case"Y":r=this.z*s+this.x*i,o=this.y,a=this.z*i-this.x*s;break;case"Z":r=this.x*i-this.y*s,o=this.x*s+this.y*i,a=this.z;break}return this.x=r,this.y=o,this.z=a,this},n.prototype.projectOnVector=function(t){var e=t.dot(this)/t.lengthSq();return this.copy(t).multiplyScalar(e)},Object.defineProperty(n.prototype,"projectOnPlane",{get:function(){var t=this,e=new n;return function(i){return e.copy(t).projectOnVector(i.normalised()),t.min(e).normalize()}},enumerable:!1,configurable:!0}),n.prototype.applyM3=function(t){var e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[1]*i+r[2]*s,this.y=r[3]*e+r[4]*i+r[5]*s,this.z=r[6]*e+r[7]*i+r[8]*s,this.normalize()},n.prototype.applyMatrix3=function(t){var e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this},n.prototype.applyQuaternion=function(t){var e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=c*e+o*s-a*i,h=c*i+a*e-r*s,u=c*s+r*i-o*e,f=-r*e-o*i-a*s;return this.x=l*c+f*-r+h*-a-u*-o,this.y=h*c+f*-o+u*-r-l*-a,this.z=u*c+f*-a+l*-o-h*-r,this},n.prototype.sign=function(t,e){var i=this.cross(t).dot(e);return i>=0?1:-1},n.prototype.angleTo=function(t){var e=this.dot(t)/Math.sqrt(this.lengthSq()*t.lengthSq());return e<=-1?Math.PI:e>=1?0:Math.acos(e)},n.prototype.getSignedAngle=function(t,e){var i=this.angleTo(t),s=this.sign(t,e);return s===1?i:-i},n.prototype.constrainedUV=function(t,e,i,s,r){var o=t.getSignedAngle(this,e);return o>r&&this.copy(i.rotateAboutAxis(t,r,e)),o<s&&this.copy(i.rotateAboutAxis(t,s,e)),this},n.prototype.limitAngle=function(t,e,i){var s=t.angleTo(this);if(s>i){var r=t.normalised().cross(this).normalize();this.copy(e.rotateAboutAxis(t,i,r))}return this},n.isVector3=!0,n})();nl.V3=ob});var il=Be(ui=>{"use strict";Object.defineProperty(ui,"__esModule",{value:!0});ui._Math=void 0;var d0=Bo(),p0=Oi();ui._Math={toRad:Math.PI/180,toDeg:180/Math.PI,pi90:Math.PI*.5,findAngle:function(n,t){var e=n.end.minus(t.end).lengthSq(),i=n.end.minus(n.start).lengthSq(),s=t.end.minus(n.start).lengthSq(),r,o=(e+i-s)/Math.sqrt(4*e*i);o<=-1?r=Math.PI:o>=1?r=0:r=Math.acos(o);var a=n.end.x*t.end.y-n.end.y*t.end.x;return a>=0?r:-r},clamp:function(n,t,e){return n=n<t?t:n,n=n>e?e:n,n},lerp:function(n,t,e){return(1-e)*n+e*t},rand:function(n,t){return n+Math.random()*(t-n)},randInt:function(n,t){return n+Math.floor(Math.random()*(t-n+1))},nearEquals:function(n,t,e){return Math.abs(n-t)<=e},perpendicular:function(n,t){return!!ui._Math.nearEquals(n.dot(t),0,.01)},genPerpendicularVectorQuick:function(n){var t=n.clone();return Math.abs(n.y)<.99?t.set(-n.z,0,n.x).normalize():t.set(0,n.z,-n.y).normalize()},genPerpendicularVectorFrisvad:function(n){var t=n.clone();if(n.z<-.9999999)return t.set(0,-1,0);var e=1/(1+n.z);return t.set(1-n.x*n.x*e,-n.x*n.y*e,-n.x).normalize()},rotateXDegs:function(n,t){return n.clone().rotate(t*ui._Math.toRad,"X")},rotateYDegs:function(n,t){return n.clone().rotate(t*ui._Math.toRad,"Y")},rotateZDegs:function(n,t){return n.clone().rotate(t*ui._Math.toRad,"Z")},withinManhattanDistance:function(n,t,e){return!(Math.abs(t.x-n.x)>e||Math.abs(t.y-n.y)>e||Math.abs(t.z-n.z)>e)},manhattanDistanceBetween:function(n,t){return Math.abs(t.x-n.x)+Math.abs(t.x-n.x)+Math.abs(t.x-n.x)},distanceBetween:function(n,t){var e=t.x-n.x,i=t.y-n.y,s=n instanceof p0.V3&&t instanceof p0.V3?t.z-n.z:0;return Math.sqrt(e*e+i*i+s*s)},rotateDegs:function(n,t){return n.clone().rotate(t*ui._Math.toRad)},validateDirectionUV:function(n){n.length()<0&&d0.Tools.error("vector direction unit vector cannot be zero.")},validateLength:function(n){n<0&&d0.Tools.error("Length must be a greater than or equal to zero.")}}});var Fo=Be(sl=>{"use strict";Object.defineProperty(sl,"__esModule",{value:!0});sl.V2=void 0;var ab=(function(){function n(t,e){this.x=t||0,this.y=e||0}return n.prototype.set=function(t,e){return this.x=t||0,this.y=e||0,this},n.prototype.distanceTo=function(t){return Math.sqrt(this.distanceToSquared(t))},n.prototype.distanceToSquared=function(t){var e=this.x-t.x,i=this.y-t.y;return e*e+i*i},n.prototype.multiplyScalar=function(t){return this.x*=t,this.y*=t,this},n.prototype.divideScalar=function(t){return this.multiplyScalar(1/t)},n.prototype.length=function(){return Math.sqrt(this.x*this.x+this.y*this.y)},n.prototype.normalize=function(){return this.divideScalar(this.length()||1)},n.prototype.normalised=function(){return new n(this.x,this.y).normalize()},n.prototype.lengthSq=function(){return this.x*this.x+this.y*this.y},n.prototype.add=function(t){return this.x+=t.x,this.y+=t.y,this},n.prototype.plus=function(t){return new n(this.x+t.x,this.y+t.y)},n.prototype.min=function(t){return this.x-=t.x,this.y-=t.y,this},n.prototype.minus=function(t){return new n(this.x-t.x,this.y-t.y)},n.prototype.divideBy=function(t){return new n(this.x,this.y).divideScalar(t)},n.prototype.dot=function(t){return this.x*t.x+this.y*t.y},n.prototype.negate=function(){return this.x=-this.x,this.y=-this.y,this},n.prototype.negated=function(){return new n(-this.x,-this.y)},n.prototype.clone=function(){return new n(this.x,this.y)},n.prototype.copy=function(t){return this.x=t.x,this.y=t.y,this},n.prototype.cross=function(t){return this.x*t.y-this.y*t.x},n.prototype.sign=function(t){var e=this.cross(t);return e>=0?1:-1},n.prototype.approximatelyEquals=function(t,e){if(e<0)return!1;var i=Math.abs(this.x-t.x),s=Math.abs(this.y-t.y);return i<e&&s<e},n.prototype.rotate=function(t){var e=Math.cos(t),i=Math.sin(t),s=this.x*e-this.y*i,r=this.x*i+this.y*e;return this.x=s,this.y=r,this},n.prototype.angleTo=function(t){var e=this.dot(t)/Math.sqrt(this.lengthSq()*t.lengthSq());return e<=-1?Math.PI:e>=1?0:Math.acos(e)},n.prototype.getSignedAngle=function(t){var e=this.angleTo(t),i=this.sign(t);return i===1?e:-e},n.prototype.constrainedUV=function(t,e,i){var s=t.getSignedAngle(this);return s>i&&this.copy(t).rotate(i),s<e&&this.copy(t).rotate(e),this},n.isVector2=!0,n})();sl.V2=ab});var ol=Be(rl=>{"use strict";Object.defineProperty(rl,"__esModule",{value:!0});rl.M3=void 0;var m0=Oi(),cb=(function(){function n(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("M3: the constructor no longer reads arguments. use .set() instead.")}return n.prototype.set=function(t,e,i,s,r,o,a,c,l){var h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this},n.prototype.identity=function(){return this.set(1,0,0,0,1,0,0,0,1),this},n.prototype.setV3=function(t,e,i){var s=this.elements;return s[0]=t.x,s[3]=t.y,s[6]=t.z,s[1]=e.x,s[4]=e.y,s[7]=e.z,s[2]=i.x,s[5]=i.y,s[8]=i.z,this},n.prototype.transpose=function(){var t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this},n.prototype.createRotationMatrix=function(t){var e=t,i=new m0.V3(1,0,0),s=new m0.V3(0,1,0);if(t.z<-.9999999)i.set(1,0,0),s.set(0,1,0);else{var r=1/(1+e.z),o=-e.x*e.y*r;i.set(1-e.x*e.x*r,o,-e.x).normalize(),s.set(o,1-e.y*e.y*r,-e.y).normalize()}return this.setV3(i,s,e)},n.prototype.rotateAboutAxis=function(t,e,i){var s=Math.sin(e),r=Math.cos(e),o=1-r,a=i.x*i.y*o,c=i.x*i.z*o,l=i.y*i.z*o,h=this.elements;return h[0]=i.x*i.x*o+r,h[3]=a+i.z*s,h[6]=c-i.y*s,h[1]=a-i.z*s,h[4]=i.y*i.y*o+r,h[7]=l+i.x*s,h[2]=c+i.y*s,h[5]=l-i.x*s,h[8]=i.z*i.z*o+r,t.clone().applyM3(this)},n.isMatrix3=!0,n})();rl.M3=cb});var qn=Be(Zt=>{"use strict";Object.defineProperty(Zt,"__esModule",{value:!0});Zt.RIGHT=Zt.LEFT=Zt.DOWN=Zt.UP=Zt.Z_NEG=Zt.Y_NEG=Zt.X_NEG=Zt.Z_AXE=Zt.Y_AXE=Zt.X_AXE=Zt.ConnectionType=Zt.JointType=Zt.BaseboneConstraintType=Zt.TODEG=Zt.TORAD=Zt.PI=Zt.MAX_VALUE=Zt.PRECISION_DEG=Zt.PRECISION=Zt.REVISION=void 0;var yr=Oi(),al=Fo();Zt.REVISION="1.3.3";Zt.PRECISION=.001;Zt.PRECISION_DEG=.01;Zt.MAX_VALUE=1/0;Zt.PI=Math.PI;Zt.TORAD=Math.PI/180;Zt.TODEG=180/Math.PI;var lb;(function(n){n[n.NONE=1]="NONE",n[n.GLOBAL_ROTOR=2]="GLOBAL_ROTOR",n[n.GLOBAL_HINGE=3]="GLOBAL_HINGE",n[n.LOCAL_ROTOR=4]="LOCAL_ROTOR",n[n.LOCAL_HINGE=5]="LOCAL_HINGE",n[n.GLOBAL_ABSOLUTE=6]="GLOBAL_ABSOLUTE",n[n.LOCAL_RELATIVE=7]="LOCAL_RELATIVE",n[n.LOCAL_ABSOLUTE=8]="LOCAL_ABSOLUTE"})(lb=Zt.BaseboneConstraintType||(Zt.BaseboneConstraintType={}));var hb;(function(n){n[n.J_BALL=10]="J_BALL",n[n.J_LOCAL=11]="J_LOCAL",n[n.J_GLOBAL=12]="J_GLOBAL"})(hb=Zt.JointType||(Zt.JointType={}));var ub;(function(n){n[n.START=20]="START",n[n.END=21]="END"})(ub=Zt.ConnectionType||(Zt.ConnectionType={}));Zt.X_AXE=new yr.V3(1,0,0);Zt.Y_AXE=new yr.V3(0,1,0);Zt.Z_AXE=new yr.V3(0,0,1);Zt.X_NEG=new yr.V3(-1,0,0);Zt.Y_NEG=new yr.V3(0,-1,0);Zt.Z_NEG=new yr.V3(0,0,-1);Zt.UP=new al.V2(0,1);Zt.DOWN=new al.V2(0,-1);Zt.LEFT=new al.V2(-1,0);Zt.RIGHT=new al.V2(1,0)});var Gu=Be(cl=>{"use strict";Object.defineProperty(cl,"__esModule",{value:!0});cl.Joint3D=void 0;var g0=Oi(),xn=qn(),fb=(function(){function n(){this.rotor=xn.PI,this.min=-xn.PI,this.max=xn.PI,this.freeHinge=!0,this.rotationAxisUV=new g0.V3,this.referenceAxisUV=new g0.V3,this.type=xn.JointType.J_BALL}return n.prototype.clone=function(){var t=new n;return t.type=this.type,t.rotor=this.rotor,t.max=this.max,t.min=this.min,t.freeHinge=this.freeHinge,t.rotationAxisUV.copy(this.rotationAxisUV),t.referenceAxisUV.copy(this.referenceAxisUV),t},n.prototype.testAngle=function(){this.max===xn.PI&&this.min===-xn.PI?this.freeHinge=!0:this.freeHinge=!1},n.prototype.validateAngle=function(t){return t=t<0?0:t,t=t>180?180:t,t},n.prototype.setAsBallJoint=function(t){this.rotor=this.validateAngle(t)*xn.TORAD,this.type=xn.JointType.J_BALL},n.prototype.setHinge=function(t,e,i,s,r){this.type=t,i<0&&(i*=-1),this.min=-this.validateAngle(i)*xn.TORAD,this.max=this.validateAngle(s)*xn.TORAD,this.testAngle(),this.rotationAxisUV.copy(e).normalize(),this.referenceAxisUV.copy(r).normalize()},n.prototype.getHingeReferenceAxis=function(){return this.referenceAxisUV},n.prototype.getHingeRotationAxis=function(){return this.rotationAxisUV},n.prototype.setBallJointConstraintDegs=function(t){this.rotor=this.validateAngle(t)*xn.TORAD},n.prototype.setHingeClockwise=function(t){t<0&&(t*=-1),this.min=-this.validateAngle(t)*xn.TORAD,this.testAngle()},n.prototype.setHingeAnticlockwise=function(t){this.max=this.validateAngle(t)*xn.TORAD,this.testAngle()},n.isJoint3D=!0,n})();cl.Joint3D=fb});var Wu=Be(ll=>{"use strict";Object.defineProperty(ll,"__esModule",{value:!0});ll.Bone3D=void 0;var db=qn(),pb=Gu(),x0=Oi(),mb=(function(){function n(t,e,i,s){this.joint=new pb.Joint3D,this.start=new x0.V3,this.end=new x0.V3,this.boneConnectionPoint=db.ConnectionType.END,this.length=0,this.name="",this.init(t,e,i,s)}return n.prototype.init=function(t,e,i,s){this.setStartLocation(t),e?(this.setEndLocation(e),this.length=this.getLength()):s&&i&&(this.setLength(s),this.setEndLocation(this.start.plus(i.normalised().multiplyScalar(s))))},n.prototype.clone=function(){var t=new n(this.start,this.end);return t.joint=this.joint.clone(),t},n.prototype.setBoneConnectionPoint=function(t){this.boneConnectionPoint=t},n.prototype.setHingeClockwise=function(t){this.joint.setHingeClockwise(t)},n.prototype.setHingeAnticlockwise=function(t){this.joint.setHingeAnticlockwise(t)},n.prototype.setBallJointConstraintDegs=function(t){this.joint.setBallJointConstraintDegs(t)},n.prototype.setStartLocation=function(t){this.start.copy(t)},n.prototype.setEndLocation=function(t){this.end.copy(t)},n.prototype.setLength=function(t){t>0&&(this.length=t)},n.prototype.setJoint=function(t){this.joint=t},n.prototype.getBoneConnectionPoint=function(){return this.boneConnectionPoint},n.prototype.getDirectionUV=function(){return this.end.minus(this.start).normalize()},n.prototype.getLength=function(){return this.start.distanceTo(this.end)},n.isBone3D=!0,n})();ll.Bone3D=mb});var y0=Be(ul=>{"use strict";Object.defineProperty(ul,"__esModule",{value:!0});ul.Chain3D=void 0;var Kt=qn(),hl=il(),fi=Oi(),gb=ol(),Xu=Wu(),_r=Bo(),xb=(function(){function n(){this.tmpTarget=new fi.V3,this.tmpMtx=new gb.M3,this.bones=[],this.name="",this.solveDistanceThreshold=1,this.minIterationChange=.01,this.maxIteration=20,this.precision=.001,this.chainLength=0,this.numBones=0,this.baseLocation=new fi.V3,this.fixedBaseMode=!0,this.baseboneConstraintType=Kt.BaseboneConstraintType.NONE,this.baseboneConstraintUV=new fi.V3,this.baseboneRelativeConstraintUV=new fi.V3,this.baseboneRelativeReferenceConstraintUV=new fi.V3,this.lastTargetLocation=new fi.V3(Kt.MAX_VALUE,Kt.MAX_VALUE,Kt.MAX_VALUE),this.lastBaseLocation=new fi.V3(Kt.MAX_VALUE,Kt.MAX_VALUE,Kt.MAX_VALUE),this.currentSolveDistance=Kt.MAX_VALUE,this.connectedChainNumber=-1,this.connectedBoneNumber=-1,this.boneConnectionPoint=Kt.ConnectionType.END,this.isFullForward=!1,this.embeddedTarget=new fi.V3,this.useEmbeddedTarget=!1}return n.prototype.clone=function(){var t=new n;return t.solveDistanceThreshold=this.solveDistanceThreshold,t.minIterationChange=this.minIterationChange,t.maxIteration=this.maxIteration,t.precision=this.precision,t.bones=this.cloneBones(),t.baseLocation.copy(this.baseLocation),t.lastTargetLocation.copy(this.lastTargetLocation),t.lastBaseLocation.copy(this.lastBaseLocation),this.baseboneConstraintType!==Kt.BaseboneConstraintType.NONE&&(t.baseboneConstraintUV.copy(this.baseboneConstraintUV),t.baseboneRelativeConstraintUV.copy(this.baseboneRelativeConstraintUV)),t.fixedBaseMode=this.fixedBaseMode,t.chainLength=this.chainLength,t.numBones=this.numBones,t.currentSolveDistance=this.currentSolveDistance,t.boneConnectionPoint=this.boneConnectionPoint,t.connectedChainNumber=this.connectedChainNumber,t.connectedBoneNumber=this.connectedBoneNumber,t.baseboneConstraintType=this.baseboneConstraintType,t.embeddedTarget=this.embeddedTarget.clone(),t.useEmbeddedTarget=this.useEmbeddedTarget,t},n.prototype.clear=function(){for(var t=this.numBones;t--;)this.removeBone(t);this.numBones=0},n.prototype.addBone=function(t){this.bones.push(t),this.numBones++,this.numBones===1&&(this.baseLocation.copy(t.start),this.baseboneConstraintUV.copy(t.getDirectionUV())),this.updateChainLength()},n.prototype.removeBone=function(t){t<this.numBones&&(this.bones.splice(t,1),this.numBones--,this.updateChainLength())},n.prototype.addConsecutiveBone=function(t,e){this.numBones>0&&this.addBone(new Xu.Bone3D(this.bones[this.numBones-1].end,void 0,t.normalised(),e))},n.prototype.addConsecutiveFreelyRotatingHingedBone=function(t,e,i,s){this.addConsecutiveHingedBone(t,e,i,s,180,180,hl._Math.genPerpendicularVectorQuick(s))},n.prototype.addConsecutiveHingedBone=function(t,e,i,s,r,o,a){if(this.numBones!==0){var c=t.normalised(),l=s.normalised(),h=new Xu.Bone3D(this.bones[this.numBones-1].end,void 0,c,e);i=i||"global",h.joint.setHinge(i==="global"?Kt.JointType.J_GLOBAL:Kt.JointType.J_LOCAL,l,r,o,a),this.addBone(h)}},n.prototype.addConsecutiveRotorConstrainedBone=function(t,e,i){if(this.numBones!==0){t=t.normalised();var s=new Xu.Bone3D(this.bones[this.numBones-1].end,void 0,t,e);s.joint.setAsBallJoint(i),this.addBone(s)}},n.prototype.getBoneConnectionPoint=function(){return this.boneConnectionPoint},n.prototype.getConnectedBoneNumber=function(){return this.connectedBoneNumber},n.prototype.getConnectedChainNumber=function(){return this.connectedChainNumber},n.prototype.getBaseboneConstraintType=function(){return this.baseboneConstraintType},n.prototype.getBaseboneConstraintUV=function(){if(this.baseboneConstraintType!==Kt.BaseboneConstraintType.NONE)return this.baseboneConstraintUV},n.prototype.getBaseLocation=function(){return this.bones[0].start},n.prototype.getEffectorLocation=function(){return this.bones[this.numBones-1].end},n.prototype.getLastTargetLocation=function(){return this.lastTargetLocation},n.prototype.getLiveChainLength=function(){for(var t=0,e=this.numBones;e--;)t+=this.bones[e].getLength();return t},n.prototype.getBaseboneRelativeReferenceConstraintUV=function(){return this.baseboneRelativeReferenceConstraintUV},n.prototype.setConnectedBoneNumber=function(t){this.connectedBoneNumber=t},n.prototype.setConnectedChainNumber=function(t){this.connectedChainNumber=t},n.prototype.setBoneConnectionPoint=function(t){this.boneConnectionPoint=t},n.prototype.setBaseboneRelativeConstraintUV=function(t){t&&(this.baseboneRelativeConstraintUV=t.normalised())},n.prototype.setBaseboneRelativeReferenceConstraintUV=function(t){this.baseboneRelativeReferenceConstraintUV=t.normalised()},n.prototype.setBaseboneConstraintUV=function(t){this.baseboneConstraintUV=t.normalised()},n.prototype.setRotorBaseboneConstraint=function(t,e,i){if(this.numBones===0){_r.Tools.error("Chain must contain a basebone before we can specify the basebone constraint type.");return}if(!(e.length()>0)){_r.Tools.error("Constraint axis cannot be zero.");return}t=t||"global",this.baseboneConstraintType=t==="global"?Kt.BaseboneConstraintType.GLOBAL_ROTOR:Kt.BaseboneConstraintType.LOCAL_ROTOR,this.baseboneConstraintUV=e.normalised(),this.baseboneRelativeConstraintUV.copy(this.baseboneConstraintUV),this.bones[0].joint.setAsBallJoint(i)},n.prototype.setHingeBaseboneConstraint=function(t,e,i,s,r){if(this.numBones===0){_r.Tools.error("Chain must contain a basebone before we can specify the basebone constraint type.");return}if(e.length()<=0){_r.Tools.error("Hinge rotation axis cannot be zero.");return}if(r.length()<=0){_r.Tools.error("Hinge reference axis cannot be zero.");return}if(!hl._Math.perpendicular(e,r)){_r.Tools.error("The hinge reference axis must be in the plane of the hinge rotation axis, that is, they must be perpendicular.");return}t=t||"global",this.baseboneConstraintType=t==="global"?Kt.BaseboneConstraintType.GLOBAL_HINGE:Kt.BaseboneConstraintType.LOCAL_HINGE,this.baseboneConstraintUV=e.normalised(),this.bones[0].joint.setHinge(t==="global"?Kt.JointType.J_GLOBAL:Kt.JointType.J_LOCAL,e,i,s,r)},n.prototype.setFreelyRotatingGlobalHingedBasebone=function(t){this.setHingeBaseboneConstraint("global",t,180,180,hl._Math.genPerpendicularVectorQuick(t))},n.prototype.setGlobalHingedBasebone=function(t,e,i,s){this.setHingeBaseboneConstraint("global",t,e,i,s)},n.prototype.setFreelyRotatingLocalHingedBasebone=function(t){this.setHingeBaseboneConstraint("local",t,180,180,hl._Math.genPerpendicularVectorQuick(t))},n.prototype.setLocalHingedBasebone=function(t,e,i,s){this.setHingeBaseboneConstraint("local",t,e,i,s)},n.prototype.setBaseLocation=function(t){this.baseLocation.copy(t)},n.prototype.setFixedBaseMode=function(t){!t&&this.connectedChainNumber!==-1||this.baseboneConstraintType===Kt.BaseboneConstraintType.GLOBAL_ROTOR&&!t||(this.fixedBaseMode=t)},n.prototype.setMaxIterationAttempts=function(t){t<1||(this.maxIteration=t)},n.prototype.setMinIterationChange=function(t){t<0||(this.minIterationChange=t)},n.prototype.setSolveDistanceThreshold=function(t){t<0||(this.solveDistanceThreshold=t)},n.prototype.solveForEmbeddedTarget=function(){if(this.useEmbeddedTarget)return this.solveForTarget(this.embeddedTarget)},n.prototype.resetTarget=function(){this.lastBaseLocation=new fi.V3(Kt.MAX_VALUE,Kt.MAX_VALUE,Kt.MAX_VALUE),this.currentSolveDistance=Kt.MAX_VALUE},n.prototype.solveForTarget=function(t){this.tmpTarget.set(t.x,t.y,t.z);var e=this.precision,i=this.lastBaseLocation.approximatelyEquals(this.baseLocation,e);if(this.lastTargetLocation.approximatelyEquals(this.tmpTarget,e)&&i)return this.currentSolveDistance;var s,r=null;i?(s=this.bones[this.numBones-1].end.distanceTo(this.tmpTarget),r=this.cloneBones()):s=Kt.MAX_VALUE;for(var o=[],a=Kt.MAX_VALUE,c=Kt.MAX_VALUE,l,h=this.maxIteration;h--;){if(l=this.solveIK(this.tmpTarget),l!==void 0&&l<a){if(a=l,o=this.cloneBones(),l<=this.solveDistanceThreshold)break}else if(l===void 0||Math.abs(l-c)<this.minIterationChange)break;c=l}return a<s?(this.currentSolveDistance=a,this.bones=o):(this.currentSolveDistance=s,this.bones=r||this.bones),this.lastBaseLocation.copy(this.baseLocation),this.lastTargetLocation.copy(this.tmpTarget),this.currentSolveDistance},n.prototype.solveIK=function(t){if(this.numBones!==0){for(var e,i,s,r,o,a,c=this.tmpMtx,l=this.numBones;l--;)if(e=this.bones[l],i=e.length,s=e.joint,r=s.type,l!==this.numBones-1){o=this.bones[l+1];var h=o.getDirectionUV().negate(),u=e.getDirectionUV().negate();switch(r){case Kt.JointType.J_BALL:u.limitAngle(h,c,s.rotor);break;case Kt.JointType.J_GLOBAL:a=s.getHingeRotationAxis(),u.projectOnPlane(a);break;case Kt.JointType.J_LOCAL:l>0?(c.createRotationMatrix(this.bones[l-1].getDirectionUV()),a=s.getHingeRotationAxis().clone().applyM3(c)):a=this.baseboneRelativeConstraintUV,u.projectOnPlane(a);break}var f=e.end.plus(u.multiplyScalar(i));e.setStartLocation(f),l>0&&this.bones[l-1].setEndLocation(f)}else{e.setEndLocation(t);var u=e.getDirectionUV().negated();switch(r){case Kt.JointType.J_BALL:break;case Kt.JointType.J_GLOBAL:a=s.getHingeRotationAxis(),u.projectOnPlane(a);break;case Kt.JointType.J_LOCAL:c.createRotationMatrix(this.bones[l-1].getDirectionUV()),a=s.getHingeRotationAxis().clone().applyM3(c),u.projectOnPlane(a);break}var f=t.plus(u.multiplyScalar(i));e.setStartLocation(f),l>0&&this.bones[l-1].setEndLocation(f)}for(l=0;l<this.numBones;l++)if(e=this.bones[l],i=e.length,s=e.joint,r=s.type,l!==0){var d=e.getDirectionUV(),g=this.bones[l-1].getDirectionUV(),x=void 0,p=void 0;switch(r){case Kt.JointType.J_BALL:d.limitAngle(g,c,s.rotor);break;case Kt.JointType.J_GLOBAL:x=s.getHingeRotationAxis(),p=s.getHingeReferenceAxis(),d.projectOnPlane(x),s.freeHinge||d.constrainedUV(p,x,c,s.min,s.max);break;case Kt.JointType.J_LOCAL:c.createRotationMatrix(g),x=s.getHingeRotationAxis().clone().applyM3(c),p=s.getHingeReferenceAxis().clone().applyM3(c),d.projectOnPlane(x),s.freeHinge||d.constrainedUV(p,x,c,s.min,s.max);break}var m=e.start.plus(d.multiplyScalar(i));e.setEndLocation(m),l<this.numBones-1&&this.bones[l+1].setStartLocation(m)}else{this.fixedBaseMode?e.setStartLocation(this.baseLocation):e.setStartLocation(e.end.minus(e.getDirectionUV().multiplyScalar(i)));var d=e.getDirectionUV(),v=void 0,p=void 0;switch(this.baseboneConstraintType){case Kt.BaseboneConstraintType.NONE:break;case Kt.BaseboneConstraintType.GLOBAL_ROTOR:d.limitAngle(this.baseboneConstraintUV,c,s.rotor);break;case Kt.BaseboneConstraintType.LOCAL_ROTOR:d.limitAngle(this.baseboneRelativeConstraintUV,c,s.rotor);break;case Kt.BaseboneConstraintType.GLOBAL_HINGE:v=s.getHingeRotationAxis(),p=s.getHingeReferenceAxis(),d.projectOnPlane(v),s.freeHinge||d.constrainedUV(p,v,c,s.min,s.max);break;case Kt.BaseboneConstraintType.LOCAL_HINGE:v=this.baseboneRelativeConstraintUV,p=this.baseboneRelativeReferenceConstraintUV,d.projectOnPlane(v),s.freeHinge||d.constrainedUV(p,v,c,s.min,s.max);break}var m=e.start.plus(d.multiplyScalar(i));e.setEndLocation(m),this.numBones>1&&this.bones[1].setStartLocation(m)}return this.lastTargetLocation.copy(t),this.bones[this.numBones-1].end.distanceTo(t)}},n.prototype.updateChainLength=function(){this.chainLength=0;for(var t=this.numBones;t--;)this.chainLength+=this.bones[t].length},n.prototype.cloneBones=function(){for(var t=[],e=0,i=this.bones.length;e<i;e++)t.push(this.bones[e].clone());return t},n.isChain3D=!0,n})();ul.Chain3D=xb});var _0=Be(fl=>{"use strict";Object.defineProperty(fl,"__esModule",{value:!0});fl.Structure3D=void 0;var di=qn(),yb=ol(),_b=(function(){function n(){this.fixedBaseMode=!0,this.chains=[],this.targets=[],this.numChains=0,this.tmpMtx=new yb.M3}return n.prototype.update=function(){for(var t,e,i,s,r,o,a=0;a<this.numChains;a++){if(e=this.chains[a],i=this.targets[a],s=e.getConnectedChainNumber(),s!==-1){r=this.chains[s].bones[e.getConnectedBoneNumber()],e.setBaseLocation(e.getBoneConnectionPoint()===di.ConnectionType.START?r.start:r.end),o=e.getBaseboneConstraintType();var c=void 0;switch(o){case di.BaseboneConstraintType.NONE:case di.BaseboneConstraintType.GLOBAL_ROTOR:case di.BaseboneConstraintType.GLOBAL_HINGE:break;case di.BaseboneConstraintType.LOCAL_ROTOR:case di.BaseboneConstraintType.LOCAL_HINGE:this.tmpMtx.createRotationMatrix(r.getDirectionUV()),c=(t=e.getBaseboneConstraintUV())===null||t===void 0?void 0:t.clone().applyM3(this.tmpMtx),e.setBaseboneRelativeConstraintUV(c),o===di.BaseboneConstraintType.LOCAL_HINGE&&e.setBaseboneRelativeReferenceConstraintUV(e.bones[0].joint.getHingeReferenceAxis().clone().applyM3(this.tmpMtx));break}}e.useEmbeddedTarget?e.solveForEmbeddedTarget():e.solveForTarget(i)}},n.prototype.clear=function(){var t;for(t=this.numChains;t--;)this.remove(t);this.chains=[],this.targets=[]},n.prototype.add=function(t,e){this.chains.push(t),this.targets.push(e),this.numChains++},n.prototype.remove=function(t){this.chains[t].clear(),this.chains.splice(t,1),this.targets.splice(t,1),this.numChains--},n.prototype.setFixedBaseMode=function(t){this.fixedBaseMode=t;for(var e=this.numChains,i;e--;)i=this.chains[e].getConnectedChainNumber(),i===-1&&this.chains[e].setFixedBaseMode(this.fixedBaseMode)},n.prototype.getNumChains=function(){return this.numChains},n.prototype.getChain=function(t){return this.chains[t]},n.prototype.connectChain=function(t,e,i,s,r){var o=e,a=i;if(!(e>this.numChains)&&!(i>this.chains[e].numBones)){var c=t.clone();c.setBoneConnectionPoint(s==="end"?di.ConnectionType.END:di.ConnectionType.START),c.setConnectedChainNumber(o),c.setConnectedBoneNumber(a);var l=s==="end"?this.chains[o].bones[a].end:this.chains[o].bones[a].start;c.setBaseLocation(l),c.setFixedBaseMode(!0);for(var h=0;h<c.numBones;h++)c.bones[h].start.add(l),c.bones[h].end.add(l);this.add(c,r)}},n})();fl.Structure3D=_b});var qu=Be(dl=>{"use strict";Object.defineProperty(dl,"__esModule",{value:!0});dl.Joint2D=void 0;var vs=qn(),vb=(function(){function n(t,e,i){t===void 0&&(t=0),this.isJoint2D=!0,this.coordinateSystem=i||vs.JointType.J_LOCAL,t<0&&(t*=-1),this.min=t!==void 0?-t*vs.TORAD:-vs.PI,this.max=e!==void 0?e*vs.TORAD:vs.PI}return n.prototype.clone=function(){var t=new n;return t.coordinateSystem=this.coordinateSystem,t.max=this.max,t.min=this.min,t},n.prototype.validateAngle=function(t){return t=t<0?0:t,t=t>180?180:t,t},n.prototype.set=function(t){this.max=t.max,this.min=t.min,this.coordinateSystem=t.coordinateSystem},n.prototype.setClockwiseConstraintDegs=function(t){t<0&&(t*=-1),this.min=-(this.validateAngle(t)*vs.TORAD)},n.prototype.setAnticlockwiseConstraintDegs=function(t){this.max=this.validateAngle(t)*vs.TORAD},n.prototype.setConstraintCoordinateSystem=function(t){this.coordinateSystem=t},n.prototype.getConstraintCoordinateSystem=function(){return this.coordinateSystem},n})();dl.Joint2D=vb});var Zu=Be(pl=>{"use strict";Object.defineProperty(pl,"__esModule",{value:!0});pl.Bone2D=void 0;var Mb=qn(),bb=qu(),Yu=Fo(),Sb=(function(){function n(t,e,i,s,r,o){this.isBone2D=!0,this.globalConstraintUV=new Yu.V2(1,0),this.boneConnectionPoint=Mb.ConnectionType.END,this.start=new Yu.V2,this.end=new Yu.V2,this.length=s||0,this.joint=new bb.Joint2D(r,o),this.name="",this.setStartLocation(t),e?(this.setEndLocation(e),this.length===0&&(this.length=this.getLength())):i&&this.setEndLocation(this.start.plus(i.normalised().multiplyScalar(this.length)))}return n.prototype.clone=function(){var t=new n(this.start,this.end);return t.length=this.length,t.globalConstraintUV=this.globalConstraintUV,t.boneConnectionPoint=this.boneConnectionPoint,t.joint=this.joint.clone(),t.name=this.name,t},n.prototype.setName=function(t){this.name=t},n.prototype.setBoneConnectionPoint=function(t){this.boneConnectionPoint=t},n.prototype.setStartLocation=function(t){this.start.copy(t)},n.prototype.setEndLocation=function(t){this.end.copy(t)},n.prototype.setLength=function(t){t>0&&(this.length=t)},n.prototype.setGlobalConstraintUV=function(t){this.globalConstraintUV=t},n.prototype.setJoint=function(t){this.joint=t},n.prototype.setClockwiseConstraintDegs=function(t){this.joint.setClockwiseConstraintDegs(t)},n.prototype.setAnticlockwiseConstraintDegs=function(t){this.joint.setAnticlockwiseConstraintDegs(t)},n.prototype.setJointConstraintCoordinateSystem=function(t){this.joint.setConstraintCoordinateSystem(t)},n.prototype.getGlobalConstraintUV=function(){return this.globalConstraintUV},n.prototype.getBoneConnectionPoint=function(){return this.boneConnectionPoint},n.prototype.getDirectionUV=function(){return this.end.minus(this.start).normalize()},n.prototype.getLength=function(){return this.start.distanceTo(this.end)},n})();pl.Bone2D=Sb});var M0=Be(ml=>{"use strict";Object.defineProperty(ml,"__esModule",{value:!0});ml.Chain2D=void 0;var we=qn(),Oo=il(),pi=Fo(),v0=Zu(),wb=Bo(),Tb=(function(){function n(){this.tmpTarget=new pi.V2,this.bones=[],this.name="",this.solveDistanceThreshold=1,this.minIterationChange=.01,this.maxIteration=15,this.precision=.001,this.chainLength=0,this.numBones=0,this.baseLocation=new pi.V2,this.fixedBaseMode=!0,this.baseboneConstraintType=we.BaseboneConstraintType.NONE,this.baseboneConstraintUV=new pi.V2,this.baseboneRelativeConstraintUV=new pi.V2,this.lastTargetLocation=new pi.V2(we.MAX_VALUE,we.MAX_VALUE),this.lastBaseLocation=new pi.V2(we.MAX_VALUE,we.MAX_VALUE),this.boneConnectionPoint=we.ConnectionType.END,this.currentSolveDistance=we.MAX_VALUE,this.connectedChainNumber=-1,this.connectedBoneNumber=-1,this.embeddedTarget=new pi.V2,this.useEmbeddedTarget=!1}return n.prototype.clone=function(){var t=new n;return t.solveDistanceThreshold=this.solveDistanceThreshold,t.minIterationChange=this.minIterationChange,t.maxIteration=this.maxIteration,t.precision=this.precision,t.bones=this.cloneBones(),t.baseLocation.copy(this.baseLocation),t.lastTargetLocation.copy(this.lastTargetLocation),t.lastBaseLocation.copy(this.lastBaseLocation),this.baseboneConstraintType!==we.BaseboneConstraintType.NONE&&(t.baseboneConstraintUV.copy(this.baseboneConstraintUV),t.baseboneRelativeConstraintUV.copy(this.baseboneRelativeConstraintUV)),t.fixedBaseMode=this.fixedBaseMode,t.chainLength=this.chainLength,t.numBones=this.numBones,t.currentSolveDistance=this.currentSolveDistance,t.boneConnectionPoint=this.boneConnectionPoint,t.connectedChainNumber=this.connectedChainNumber,t.connectedBoneNumber=this.connectedBoneNumber,t.baseboneConstraintType=this.baseboneConstraintType,t.embeddedTarget=this.embeddedTarget.clone(),t.useEmbeddedTarget=this.useEmbeddedTarget,t},n.prototype.clear=function(){for(var t=this.numBones;t--;)this.removeBone(t)},n.prototype.addBone=function(t){this.bones.push(t),this.numBones===0&&(this.baseLocation.copy(t.start),this.baseboneConstraintUV.copy(t.getDirectionUV())),this.numBones++,this.updateChainLength()},n.prototype.removeBone=function(t){t<this.numBones&&(this.bones.splice(t,1),this.numBones--,this.updateChainLength())},n.prototype.addConsecutiveBone=function(t,e,i,s){if(this.numBones===0){wb.Tools.error("Chain is empty ! need first bone");return}if(t instanceof v0.Bone2D){var r=t,o=r.getDirectionUV();Oo._Math.validateDirectionUV(o);var a=r.length;Oo._Math.validateLength(a);var c=this.bones[this.numBones-1].end;r.setStartLocation(c),r.setEndLocation(c.plus(o.multiplyScalar(a))),this.addBone(r)}else if(t instanceof pi.V2){Oo._Math.validateDirectionUV(t),Oo._Math.validateLength(e);var c=this.bones[this.numBones-1].end;this.addBone(new v0.Bone2D(c,void 0,t.normalised(),e,i,s))}},n.prototype.getBoneConnectionPoint=function(){return this.boneConnectionPoint},n.prototype.getConnectedBoneNumber=function(){return this.connectedBoneNumber},n.prototype.getConnectedChainNumber=function(){return this.connectedChainNumber},n.prototype.getEmbeddedTarget=function(){return this.embeddedTarget},n.prototype.getBaseboneConstraintType=function(){return this.baseboneConstraintType},n.prototype.getBaseboneConstraintUV=function(){if(this.baseboneConstraintType!==we.BaseboneConstraintType.NONE)return this.baseboneConstraintUV},n.prototype.getBaseLocation=function(){return this.bones[0].start},n.prototype.getEffectorLocation=function(){return this.bones[this.numBones-1].end},n.prototype.getLastTargetLocation=function(){return this.lastTargetLocation},n.prototype.getLiveChainLength=function(){for(var t=0,e=this.numBones;e--;)t+=this.bones[e].getLength();return t},n.prototype.setBaseboneRelativeConstraintUV=function(t){t&&(this.baseboneRelativeConstraintUV=t)},n.prototype.setConnectedBoneNumber=function(t){this.connectedBoneNumber=t},n.prototype.setConnectedChainNumber=function(t){this.connectedChainNumber=t},n.prototype.setBoneConnectionPoint=function(t){this.boneConnectionPoint=t},n.prototype.setBaseboneConstraintUV=function(t){Oo._Math.validateDirectionUV(t),this.baseboneConstraintUV.copy(t.normalised())},n.prototype.setBaseLocation=function(t){this.baseLocation.copy(t)},n.prototype.setBaseboneConstraintType=function(t){this.baseboneConstraintType=t},n.prototype.setFixedBaseMode=function(t){!t&&this.connectedChainNumber!==-1||this.baseboneConstraintType===we.BaseboneConstraintType.GLOBAL_ABSOLUTE&&!t||(this.fixedBaseMode=t)},n.prototype.setMaxIterationAttempts=function(t){t<1||(this.maxIteration=t)},n.prototype.setMinIterationChange=function(t){t<0||(this.minIterationChange=t)},n.prototype.setSolveDistanceThreshold=function(t){t<0||(this.solveDistanceThreshold=t)},n.prototype.solveForEmbeddedTarget=function(){if(this.useEmbeddedTarget)return this.solveForTarget(this.embeddedTarget)},n.prototype.resetTarget=function(){this.lastBaseLocation=new pi.V2(we.MAX_VALUE,we.MAX_VALUE),this.currentSolveDistance=we.MAX_VALUE},n.prototype.solveForTarget=function(t){this.tmpTarget.set(t.x,t.y);var e=this.precision,i=this.lastBaseLocation.approximatelyEquals(this.baseLocation,e);if(this.lastTargetLocation.approximatelyEquals(this.tmpTarget,e)&&i)return this.currentSolveDistance;var s,r=null;i?(s=this.bones[this.numBones-1].end.distanceTo(this.tmpTarget),r=this.cloneBones()):s=we.MAX_VALUE;for(var o=[],a=we.MAX_VALUE,c=we.MAX_VALUE,l,h=this.maxIteration;h--;){if(l=this.solveIK(this.tmpTarget),l!==void 0&&l<a){if(a=l,o=this.cloneBones(),l<=this.solveDistanceThreshold)break}else if(l===void 0||Math.abs(l-c)<this.minIterationChange)break;c=l}return a<s?(this.currentSolveDistance=a,this.bones=o):(this.currentSolveDistance=s,this.bones=r||this.bones),this.lastBaseLocation.copy(this.baseLocation),this.lastTargetLocation.copy(this.tmpTarget),this.currentSolveDistance},n.prototype.solveIK=function(t){if(this.numBones!==0){for(var e,i,s,r,o,a,c,l=this.numBones;l--;)e=this.bones[l],i=e.length,l!==this.numBones-1?(s=this.bones[l+1],a=e.getDirectionUV().negate(),c=e.joint.coordinateSystem===we.JointType.J_LOCAL?s.getDirectionUV().negate():e.getGlobalConstraintUV().negated(),a.constrainedUV(c,s.joint.min,s.joint.max),r=e.end.plus(a.multiplyScalar(i)),e.setStartLocation(r),l>0&&this.bones[l-1].setEndLocation(r)):(e.setEndLocation(t),a=e.getDirectionUV().negate(),l>0?(c=e.joint.coordinateSystem===we.JointType.J_LOCAL?this.bones[l-1].getDirectionUV().negate():e.getGlobalConstraintUV().negated(),a.constrainedUV(c,e.joint.min,e.joint.max)):e.joint.coordinateSystem!==we.JointType.J_LOCAL&&(c=e.getGlobalConstraintUV().negated(),a.constrainedUV(c,e.joint.min,e.joint.max)),r=e.end.plus(a.multiplyScalar(i)),e.setStartLocation(r),l>0&&this.bones[l-1].setEndLocation(r));for(l=0;l<this.numBones;l++)e=this.bones[l],i=e.length,l!==0?(a=e.getDirectionUV(),c=e.joint.coordinateSystem===we.JointType.J_LOCAL?this.bones[l-1].getDirectionUV():e.getGlobalConstraintUV(),a.constrainedUV(c,e.joint.min,e.joint.max),o=e.start.plus(a.multiplyScalar(i)),e.setEndLocation(o),l<this.numBones-1&&this.bones[l+1].setStartLocation(o)):(this.fixedBaseMode?e.setStartLocation(this.baseLocation):(r=e.end.minus(e.getDirectionUV().multiplyScalar(i)),e.setStartLocation(r)),a=e.getDirectionUV(),this.baseboneConstraintType===we.BaseboneConstraintType.NONE?(o=e.start.plus(a.multiplyScalar(i)),e.setEndLocation(o),this.numBones>1&&this.bones[1].setStartLocation(o)):(c=this.baseboneConstraintType===we.BaseboneConstraintType.LOCAL_ABSOLUTE?this.baseboneRelativeConstraintUV:this.baseboneConstraintUV,a.constrainedUV(c,e.joint.min,e.joint.max),o=e.start.plus(a.multiplyScalar(i)),e.setEndLocation(o),l<this.numBones-1&&this.bones[l+1].setStartLocation(o)));return this.lastTargetLocation.copy(t),this.bones[this.numBones-1].end.distanceTo(t)}},n.prototype.updateChainLength=function(){this.chainLength=0;for(var t=this.numBones;t--;)this.chainLength+=this.bones[t].length},n.prototype.cloneBones=function(){for(var t=[],e=0,i=this.bones.length;e<i;e++)t.push(this.bones[e].clone());return t},n.isChain2D=!0,n})();ml.Chain2D=Tb});var S0=Be(gl=>{"use strict";Object.defineProperty(gl,"__esModule",{value:!0});gl.Structure2D=void 0;var Ms=qn(),b0=Bo(),Ab=(function(){function n(){this.fixedBaseMode=!0,this.chains=[],this.targets=[],this.numChains=0}return n.prototype.update=function(){for(var t,e,i,s,r,o=0;o<this.numChains;o++){if(e=this.chains[o],i=this.targets[o]||null,s=e.getConnectedChainNumber(),r=e.getBaseboneConstraintType(),s!==-1&&r!==Ms.BaseboneConstraintType.GLOBAL_ABSOLUTE){var a=this.chains[s].bones[e.getConnectedBoneNumber()];e.setBaseLocation(e.getBoneConnectionPoint()===Ms.ConnectionType.START?a.start:a.end);var c=a.getDirectionUV();if(r===Ms.BaseboneConstraintType.LOCAL_RELATIVE)e.setBaseboneConstraintUV(c);else if(r===Ms.BaseboneConstraintType.LOCAL_ABSOLUTE){var l=Ms.UP.getSignedAngle(c),h=(t=e.getBaseboneConstraintUV())===null||t===void 0?void 0:t.clone().rotate(l);e.setBaseboneRelativeConstraintUV(h)}}e.useEmbeddedTarget?console.log("embed",e.solveForEmbeddedTarget()):e.solveForTarget(i)}},n.prototype.setFixedBaseMode=function(t){this.fixedBaseMode=t;for(var e=this.numChains,i;e--;)i=this.chains[e].getConnectedChainNumber(),i===-1&&this.chains[e].setFixedBaseMode(this.fixedBaseMode)},n.prototype.clear=function(){var t;for(t=this.numChains;t--;)this.remove(t);this.chains=[],this.targets=[]},n.prototype.add=function(t,e){this.chains.push(t),this.numChains++,e&&this.targets.push(e)},n.prototype.remove=function(t){this.chains[t].clear(),this.chains.splice(t,1),this.targets.splice(t,1),this.numChains--},n.prototype.getNumChains=function(){return this.numChains},n.prototype.getChain=function(t){return this.chains[t]},n.prototype.connectChain=function(t,e,i,s){var r=e,o=i;if(s=s||"end",r>this.numChains){b0.Tools.error("Chain does not exist!");return}if(o>this.chains[r].numBones){b0.Tools.error("Bone does not exist!");return}var a=t.clone();a.setBoneConnectionPoint(s==="end"?Ms.ConnectionType.END:Ms.ConnectionType.START),a.setConnectedChainNumber(r),a.setConnectedBoneNumber(o);var c=s==="end"?this.chains[r].bones[o].end:this.chains[r].bones[o].start;a.setBaseLocation(c),a.setFixedBaseMode(!0);for(var l=0;l<a.numBones;l++)a.bones[l].start.add(c),a.bones[l].end.add(c)},n.isStructure2D=!0,n})();gl.Structure2D=Ab});var w0=Be(ae=>{"use strict";var Eb=ae&&ae.__createBinding||(Object.create?(function(n,t,e,i){i===void 0&&(i=e);var s=Object.getOwnPropertyDescriptor(t,e);(!s||("get"in s?!t.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return t[e]}}),Object.defineProperty(n,i,s)}):(function(n,t,e,i){i===void 0&&(i=e),n[i]=t[e]})),Cb=ae&&ae.__exportStar||function(n,t){for(var e in n)e!=="default"&&!Object.prototype.hasOwnProperty.call(t,e)&&Eb(t,n,e)};Object.defineProperty(ae,"__esModule",{value:!0});ae.Structure2D=ae.Chain2D=ae.Bone2D=ae.Joint2D=ae.Structure3D=ae.Chain3D=ae.Bone3D=ae.Joint3D=ae.M3=ae.V3=ae.V2=ae._Math=void 0;f0();var Rb=il();Object.defineProperty(ae,"_Math",{enumerable:!0,get:function(){return Rb._Math}});var Ib=Fo();Object.defineProperty(ae,"V2",{enumerable:!0,get:function(){return Ib.V2}});var Pb=Oi();Object.defineProperty(ae,"V3",{enumerable:!0,get:function(){return Pb.V3}});var Lb=ol();Object.defineProperty(ae,"M3",{enumerable:!0,get:function(){return Lb.M3}});var Db=Gu();Object.defineProperty(ae,"Joint3D",{enumerable:!0,get:function(){return Db.Joint3D}});var Ub=Wu();Object.defineProperty(ae,"Bone3D",{enumerable:!0,get:function(){return Ub.Bone3D}});var Nb=y0();Object.defineProperty(ae,"Chain3D",{enumerable:!0,get:function(){return Nb.Chain3D}});var Bb=_0();Object.defineProperty(ae,"Structure3D",{enumerable:!0,get:function(){return Bb.Structure3D}});var Fb=qu();Object.defineProperty(ae,"Joint2D",{enumerable:!0,get:function(){return Fb.Joint2D}});var Ob=Zu();Object.defineProperty(ae,"Bone2D",{enumerable:!0,get:function(){return Ob.Bone2D}});var zb=M0();Object.defineProperty(ae,"Chain2D",{enumerable:!0,get:function(){return zb.Chain2D}});var kb=S0();Object.defineProperty(ae,"Structure2D",{enumerable:!0,get:function(){return kb.Structure2D}});Cb(qn(),ae)});var Yb={};N0(Yb,{scene:()=>qb});module.exports=F0(Yb);function Ku(n,t,e,i=1){let s=Math.sqrt(145e4/Math.max(1,t*e));return Math.min(n,1.65,s)*i}function Qu(){let n=0,t=0,e=0,i=0;function s(){n=t=e=0}function r(o){if(o<=0||o>250||(n+=o,t++,n<2400))return!1;let a=n/t,c=i;return n=t=0,e=a<23?e+1:0,a>36?i=Math.min(3,i+1):e>=2&&(i=Math.max(0,i-1),e=0),i!==c}return{sample:r,reset:s,get scale(){return 1-.12*i}}}function tf(n,t){let e=new Map,i=new Map,s=[[1,1],[0,2],[-1,1],[-1,-1],[0,-2],[1,-1]];function r(o){let a=s.map(([c,l])=>{let h=2*o.q+o.r+c,u=3*o.r+l,f=h+","+u;return e.has(f)||e.set(f,{id:e.size,xy:[n+t*Math.sqrt(3)*h/2,t*u/2]}),e.get(f)});o.corners=a.map(c=>c.xy),a.forEach((c,l)=>{let h=a[(l+1)%6],u=Math.min(c.id,h.id)+":"+Math.max(c.id,h.id);i.has(u)||i.set(u,{a:c.xy,b:h.xy,sites:[]}),i.get(u).sites.push(o)})}return{add:r,edges:i}}var ef=["#d6c8b1","#ffdb81","#76efd4","#ffffff"];function _l(n,t,e){var i;return!e||((i=t.unit)==null?void 0:i.hp)>0||!t.owned&&!n.available(t)?-1:e.plot===t?3:t.owned?2:e.cash>=t.price?1:0}function nf(n,t,e){if(t)for(let i of n.edges){let s=-1;for(let r of i.sites)s=Math.max(s,_l(n,r,t));s>=0&&e(i.a,i.b,s)}}var sf=[["\u6B65\u67AA\u5175",65,110,12,284,.32],["\u72D9\u51FB\u5175",105,82,85,490,2.55],["\u673A\u67AA\u5175",115,152,9,335,.112],["\u706B\u7BAD\u5175",130,102,70,367,2.65],["\u9632\u7206\u5175",100,305,15,160,.58],["\u6B66\u88C5\u5409\u666E",165,305,14,325,.145],["\u5766\u514B",250,715,115,406,2.95],["\u76F4\u5347\u673A",280,370,18,395,.2],["\u88C5\u7532\u8F66",210,505,26,353,.32],["\u9632\u7A7A\u5175",125,98,81,755,2.25],["\u6218\u6597\u673A",320,288,38,830,.19]];var Se=n=>n===13||n===16,vn=n=>n>=11&&n!==15;var Yn=[{name:"\u4E3B\u57FA\u5730",hp:3200,cost:0},{name:"\u77FF\u573A",hp:1200,cost:120,info:"\u6BCF\u79D2 +5 \u91D1 \xB7 \u53EF\u5347\u7EA7"},{name:"\u5175\u5DE5\u5382",hp:1450,cost:160,info:"\u8BAD\u7EC3\u73B0\u4EE3\u6B65\u5175"},{name:"\u6218\u8F66\u5DE5\u5382",hp:1800,cost:220,info:"\u751F\u4EA7\u5730\u9762\u8F7D\u5177"},{name:"\u673A\u573A",hp:1400,cost:260,info:"\u90E8\u7F72\u76F4\u5347\u673A\u4E0E\u6218\u673A"},{name:"\u54E8\u6212\u70AE",hp:1060,cost:190,info:"\u81EA\u52A8\u626B\u5C04\u5730\u9762"},{name:"\u9632\u7A7A\u70AE",hp:980,cost:230,info:"\u5BF9\u7A7A\u8303\u56F4\u7206\u7834"}],Vo=n=>Se(n)?4:vn(n)?3:2;var As=(n,t)=>132+(3-n)*(6+8*Math.sqrt(t));function Ho(n){let t=n.width/2,e=Math.min(176,n.depth/13),i=(g,x)=>Math.max(Math.abs(g),Math.abs(x),Math.abs(g+x)),s=[],r=[],o=tf(t,e);for(let g=-3;g<=3;g++)for(let x=-3;x<=3;x++){let p=i(g,x);if(!p||p>3)continue;let m=t+e*Math.sqrt(3)*(g+x/2),v=e*1.5*x;s.push({q:g,r:x,ring:p,x:m,y:v,price:40*p,owned:!1})}s.sort((g,x)=>g.ring-x.ring);for(let g of s)o.add(g);let a=[...o.edges.values()];for(let g of s)g.neighbors=s.filter(x=>i(x.q-g.q,x.r-g.r)===1);let c=g=>!g.owned&&(g.ring===1||g.neighbors.some(x=>x.owned));function l(g,x){return!s.includes(g)||!c(g)||x<g.price?!1:(g.owned=!0,!0)}let h={x:t,y:0,t:0,kind:0,tier:0,ring:0,cd:0,hp:Yn[0].hp,max:Yn[0].hp,lift:As(0,0)};function u(){let g=r.filter(x=>x.hp>0).length;for(let x of[h,...r])x.lift=As(x.ring,g)}function f(g,x){var v,y,_;let p=T=>{let b=Math.abs(g-T.x),R=Math.abs(x-T.y);return b<=e*Math.sqrt(3)/2&&R+b/Math.sqrt(3)<=e};if(p(h))return((v=h.deck)!=null?v:h.lift)+1.5;let m=s.find(T=>T.owned&&p(T));return m?((y=m.unit)==null?void 0:y.hp)>0?((_=m.unit.deck)!=null?_:m.unit.lift)+1.5:3.5:0}function d(g,x,p){var y;let m=Yn[g];if(!g||!m||p<m.cost||!s.includes(x)||!x.owned||((y=x.unit)==null?void 0:y.hp)>0)return null;let v={x:x.x,y:x.y,ring:x.ring,site:x,kind:g,t:0,cd:0,hp:m.hp,max:m.hp,level:1,paid:m.cost,credit:0};return x.unit=v,r.push(v),u(),v}return{edges:a,core:h,radius:e,sites:s,buildings:r,available:c,unlock:l,elevate:u,groundHeight:f,place:d,producer:g=>r.find(x=>x.kind===Vo(g)&&x.hp>0)}}var _i={width:4800,depth:2400},Es=_i.depth/2,Ce=_i.width/2;var Ar=Ho(_i),Zn=Ar.radius*.17,Tn=Ar.sites.map(n=>({x:(n.x-Ar.core.x)*.17,y:n.y*.15,price:n.price,near:n.neighbors.map(t=>Ar.sites.indexOf(t))}));function vl(n,t,e){var r,o,a;let i=As((o=(r=Ar.sites[t])==null?void 0:r.ring)!=null?o:0,n.land.filter(c=>c==null?void 0:c.name).length),s=t<0?245:((a=n.land[t])==null?void 0:a.name)==="\u673A\u573A"?0:175;return(i+s)/.85+(e===13?60:32)}var Ml=10,Cs=51,rf=25,Jn=n=>(n%Cs-rf)*Ml,vi=n=>(Math.floor(n/Cs)-rf)*Ml;function of(n,t){let e=new Uint8Array(Cs*Cs),i=Zn+t;for(let a=0;a<e.length;a++){let c=Jn(a),l=vi(a);e[a]=1;for(let h of n)if(h.hp>0&&(c-h.x)**2+(l-h.y*17/15)**2<(i+1)**2){e[a]=0;break}}function s(a,c,l,h){let u=l-a,f=h-c,d=u*u+f*f||1;for(let g of n)if(g.hp>0){let x=g.x-a,p=g.y*17/15-c,m=Math.max(0,Math.min(1,(x*u+p*f)/d));if((x-m*u)**2+(p-m*f)**2<i**2-.001)return!1}return!0}let r=new Int16Array(e.length),o=new Int16Array(e.length);return(a,c,l)=>{let h=a.x,u=a.y*17/15,f=-1,d=1/0;for(let y=0;y<e.length;y++)if(e[y]){let _=(Jn(y)-h)**2+(vi(y)-u)**2;_<d&&_<=900&&s(h,u,Jn(y),vi(y))&&(f=y,d=_)}if(f<0)return null;r.fill(-1),r[f]=f,o[0]=f;let g=1,x=-1,p=1/0;for(let y=0;y<g;y++){let _=o[y],T=Jn(_),b=vi(_),R=(T-c.x)**2+(b-c.y*17/15)**2;if(R<p&&!l.some(C=>(T-C.x)**2+(b-C.y*17/15)**2<(t+C.size)**2)&&(x=_,p=R,!R))break;for(let C of[_-1,_+1,_-Cs,_+Cs])e[C]&&r[C]<0&&Math.abs(Jn(C)-T)<=Ml&&(r[C]=_,o[g++]=C)}if(x<0)return null;let m=[],v=x;for(;m.push({x:Jn(v),y:vi(v)*15/17,size:t}),!(v===f||s(h,u,Jn(v),vi(v)));){let y=r[v];for(;y!==f&&s(Jn(v),vi(v),Jn(r[y]),vi(r[y]));)y=r[y];v=y}return m}}function An(n){return n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)}var af=n=>110*An((n-1.05)/(1.9-1.05));var cf={x:0,y:0},bl=n=>n<0?cf:Tn[n],Go=Array.from({length:6},(n,t)=>({x:Math.cos(t*Math.PI/3),z:Math.sin(t*Math.PI/3)})),wl=[cf,...Tn],Tl=Zn*Math.sqrt(3),Sl=wl.map(n=>Go.map(t=>wl.findIndex(e=>Math.hypot(e.x-n.x-Tl*t.x,(e.y-n.y)*17/15-Tl*t.z)<.01)));function Al(n){let t=[!0,...n.land.map(s=>!!(s!=null&&s.name))],e=new Set;for(let s=1;s<t.length;s++)!t[s]&&Sl[s].includes(-1)&&e.add(s);for(let s of e)for(let r of Sl[s])r>0&&!t[r]&&e.add(r);let i=[];for(let s=0;s<t.length;s++){if(!t[s])continue;let r=-1,o=0,a=-1/0,c=wl[s];Sl[s].forEach((l,h)=>{if(l>=0&&t[l]||(o|=1<<h,l>=0&&!e.has(l)))return;let u=Go[h],f=c.x*u.x+c.y*u.z*17/15;f>a&&(a=f,r=h)}),s===0&&(r=t.includes(!0,1)?-1:1),i.push({index:s-1,gate:r,exposed:o})}return i}var Wi=new WeakMap,Wo=n=>Wi.get(n);var lf=n=>n.land.map(t=>t!=null&&t.name?"1":"0").join("");function Xo(n){let t=Wi.get(n);if(!(t!=null&&t.size))return;let e=t.footprint!==lf(n),i=[],s=new Map;for(let[r,o]of t){let a=n.formation[r],c=o.route[0];!e&&(a==null?void 0:a.x)===c.x&&(a==null?void 0:a.y)===c.y||(t.delete(r),a&&(i.push(r),o.age>=0&&s.set(r,o)))}i.length&&hf(n,0,0,i,s)}function hf(n,t,e=0,i=null,s=null){var h,u,f,d;let r=Al(n),o=r.map(g=>({...bl(g.index),hp:1})),a=r.filter(g=>g.gate>=0),c={},l=(h=Wi.get(n))!=null?h:new Map;l.footprint=lf(n);for(let g=t;g<((u=i==null?void 0:i.length)!=null?u:n.army.length);g++){let x=i?i[g]:g,p=n.formation[x];if(!p)continue;let{size:m}=p,v=(f=c[m])!=null?f:c[m]=of(o,m),y=s==null?void 0:s.get(x);if(y){let A=v(y,p,[]);if(A){A.unshift(p),y.route=A,l.set(x,y);continue}}let _=1/0,T;for(let{index:A,gate:B}of a){let N=bl(A),k=Go[B],tt=Zn+m+2,K=N.x+tt*k.x,G=N.y+tt*k.z*15/17,nt=Math.hypot(K-p.x,(G-p.y)*17/15);nt>=_||o.some(ut=>Math.hypot(ut.x-K,(ut.y-G)*17/15)<tt-1)||(T={index:A,gate:B,x:K,y:G},_=nt)}if(!T)continue;let{index:b,gate:R}=T,C=Go[R],S=bl(b),M=(d=v(T,p,[]))!=null?d:[];M.unshift(p),M.push(T);let I=Tl/2+1,D=e+.24;for(let A of l.values())A.index===b&&(D=Math.max(D,(A.size+m+2)/51-A.age));l.set(x,{index:b,gate:R,age:-D,size:m,route:M,x:S.x+C.x*I,y:S.y+C.z*I*15/17,yaw:R*Math.PI/3})}l.size&&Wi.set(n,l)}function uf(n,t){let e=0,i=Wi.get(n);if(i)for(let s of i.values())s.index===t&&(e=Math.max(e,An((s.age+.24)/.24)*(1-An((s.age-.5)/.3))));return e}function El(n,t,e){let i=Wi.get(n);if(!i)return!1;e||(i.presented=!0);for(let[s,r]of i){let o=e==null?void 0:e[s];if(o!=null&&o.route||o!=null&&o.focus){i.delete(s),o&&(o.deploying=!1);continue}if(r.age+=t,r.age<0)continue;let a=51*Math.min(t,r.age);for(;r.route.length&&a>0;){let c=r.route.at(-1),l=c.x-r.x,h=(c.y-r.y)*17/15,u=Math.hypot(l,h);if(u>.001&&(r.yaw=Math.atan2(h,l)),a>=u)r.x=c.x,r.y=c.y,a-=u,r.route.pop();else{r.x+=l*a/u,r.y+=h*a/u*15/17;break}}o&&(o.x=r.x,o.y=r.y,o.yaw=r.yaw),r.route.length||(i.delete(s),o&&(o.deploying=!1))}return i.size||Wi.delete(n),i.size>0}var hn={id:"core",name:"\u4E3B\u57FA\u5730",transitionMs:1480,formByTier:[0,0,1,1,2],hp:3200,income:2,power:4,recovery:500,damage:20,period:.26666666666666666,sounds:{select:"radio",upgrade:"transform",destroy:"collapse"},mounts:[[195,95],[195,95],[190,85],[189,79],[209,49]],arsenal:[{name:"\u673A\u67AA",cost:0,range:620,damage:23,period:.19,speed:2400,sound:"rifle"},{name:"\u91CD\u673A\u67AA",cost:260,range:720,damage:38,period:.16,speed:2700,info:"\u7A7F\u7532\u91CD\u5F39",sound:"rifle"},{name:"\u81EA\u52A8\u69B4\u5F39",cost:420,range:800,damage:118,period:.49,speed:960,arc:145,splash:122,info:"\u66F2\u5C04\u8303\u56F4\u538B\u5236",sound:"cannon"},{name:"\u53CC\u8054\u673A\u70AE",cost:640,range:1020,damage:125,period:.215,speed:2500,splash:95,info:"\u53CC\u7BA1\u7206\u7834\u5F39",sound:"cannon"},{name:"\u5BFC\u5F39\u70AE\u5854",cost:950,range:1150,damage:505,period:.73,speed:1500,splash:165,info:"\u8FDC\u7A0B\u5236\u5BFC\u6253\u51FB",sound:"rocket"}]};var Xi=class{constructor(){this.nodes=[],this.active=[]}begin(){this.active.length=0}take(){var i,s;let t=this.active.length,e=(s=(i=this.nodes)[t])!=null?s:i[t]={};return this.active.push(e),e}release(t){let e=this.active.length-1,i=this.active[t];this.active[t]=this.nodes[t]=this.nodes[e],this.nodes[e]=i,this.active.pop()}};function ff(){let n=new Xi,t=new Xi,e=new Xi,i=new Xi,s={shots:e.active,events:i.active};function r(){n.begin(),t.begin(),e.begin(),i.begin()}function o(l,h,u,f,d,g,x){let p=n.take();return(p.k!==l||p.t!==f)&&(p.small=p.distant=void 0),p.k=l,p.x=h,p.y=u,p.t=f,p.phase=g,p.yaw=p.direction=d,p.alt=x,p.facing=Math.cos(d)>0?1:-1,p.gait=f,p.stance=p.breath=p.flash=0,p.bank=p.pitch=void 0,p.queued=!1,p.tip=null,p.flightKey=null,p}function a(l,h,u,f,d=0,g=!1){let x=i.take();x.x=l,x.y=h,x.age=u,x.radius=f,x.alt=d,x.wreck=g}function c(l,h,u,f,d,g,x,p,m,v){var T;let y=e.take();y.u=l,y.launched=!l,y.muzzle=!!v;let _=(T=y.start)!=null?T:y.start=[0,0,0];_[0]=h,_[1]=u,_[2]=f,y.origin=v||_,y.x=d,y.y=g,y.end=x,y.heavy=p,y.age=m,y.duration=.14}return{begin:r,actor:o,body:()=>t.take(),event:a,shot:c,combat:s,units:n.active,fallen:t.active}}var df=(n,t)=>Math.max(-t,Math.min(t,n));function pf(n,t,e,i,s){let r=s!=null?s:e*2.39996323,o={homeX:n.x,homeZ:n.y*17/15,height:t,slot:e,age:-i,phase:r,x:n.x,y:n.y,alt:t,bank:0,pitch:0,leg:0};return Cl(o),o.yaw=Math.atan2(o.gz-o.homeZ,o.gx-o.homeX),o}function Cl(n){let t=n.leg++,e=n.slot*1.71+t*2.71,i=n.phase+Math.floor(t/2)*2.13+(t%2?Math.PI:0)+.48*Math.sin(e),s=128+39*Math.cos(e*.83);n.gx=s*Math.cos(i),n.gz=s*.73*Math.sin(i),n.until=n.age+6+1.4*Math.sin(e)}function Rl(n,t,e,i=null,s=null){var o;let r=t===16;for(n.leg==null&&((o=n.phase)!=null||(n.phase=n.slot*2.39996323),n.leg=0,Cl(n),delete n.speed);e>0;){let a=Math.min(e,.05);if(e-=a,n.age+=a,n.age<=0)continue;let c=n.age,l=n.y*17/15,h=i&&i.hp>0;!h&&(n.engaged||c>=n.until||(n.gx-n.x)**2+(n.gz-l)**2<32**2)&&Cl(n),n.engaged=!!h;let u=n.gx,f=n.gz;if(h){let S=n.phase+n.slot*.11,M=r?27+n.slot%3*5:46+n.slot%4*7;u=i.x+M*Math.cos(S),f=i.y*17/15+M*Math.sin(S)}let d=u-n.x,g=f-l,x=d*d+g*g;h&&r&&x<22**2&&!(n.passUntil>c)&&(n.passUntil=c+.68+n.slot%4*.09);let m=h&&r&&n.passUntil>c?n.yaw:Math.atan2(g,d);if(s&&c>1.4){let S=0,M=Math.cos(n.yaw),I=Math.sin(n.yaw);for(let{flight:D}of s){if(D===n||D.age<1||Math.abs(D.alt-n.alt)>100)continue;let A=D.x-n.x,B=(D.y-n.y)*17/15,N=A*A+B*B;N>45**2||M*A+I*B<0||(S+=(M*B-I*A>0?-1:1)*(1-N/45**2))}m+=df(S,1.2)}h&&!r&&x<9&&(m=Math.atan2((i.y-n.y)*17/15,i.x-n.x)),n.x*n.x+l*l>228**2&&(m=Math.atan2(-l,-n.x));let v=m-n.yaw,y=df(Math.atan2(Math.sin(v),Math.cos(v))*2.6,r?1.55:1.9),_=An(c/1.15),T=(r?67:37)*(1+.08*Math.sin(c*.74+n.phase)+n.slot%5*.024),b=h&&!r?Math.min(1,Math.sqrt(x)/34):1,R=T*b*An((c-(r?0:.55))/1.2)*(1-.2*Math.abs(y));n.yaw+=y*a,n.x+=Math.cos(n.yaw)*R*a,n.y=(l+Math.sin(n.yaw)*R*a)*15/17;let C=Math.max(r?425:290,(n.clearance||0)+(r?100:0))+20*(n.slot%5)+23*Math.sin(c*.92+n.phase);n.alt=n.height+(C-n.height)*_,n.bank+=((r?.45:.13)*y*_-n.bank)*(1-Math.exp(-4*a)),n.pitch=(r?.27:-.09)*Math.sin(Math.PI*_)+.045*Math.cos(c*.92+n.phase)*_}return n}var{mounts:Il,arsenal:mf}=hn,z0={range:560,damage:30,period:.17,speed:2400,ground:!0},k0={range:930,damage:85,period:.43,speed:1800,splash:120,aerial:!0};function Er(n){return n.kind===0?mf[n.tier]:n.kind===5?z0:n.kind===6?k0:null}var Mi=n=>Se(n)?n===13?490:610:0,gf=n=>Se(n)?Mi(n)*.85:36;function xf(n){return n<0||n>=.17?0:12*(n<.03?n/.03:((.17-n)/.14)**2)}var yf=[["\u4FA6\u5BDF\u5175",6,75,9,.4,126,"\u5168\u519B\u5C04\u7A0B\u63D0\u9AD8 6%",{sight:6}],["\u533B\u7597\u5175",6,90,0,0,0,"\u6BCF\u79D2\u6062\u590D\u4E00\u540D\u6B65\u5175\u7684\u9632\u62A4\u503C",{medic:14}],["\u5DE5\u5175",6,95,0,0,0,"\u6BCF\u79D2\u62A2\u4FEE\u53D7\u635F\u6700\u91CD\u7684\u5916\u56F4\u8BBE\u65BD",{repair:12}],["\u8FEB\u51FB\u70AE\u5175",9,150,84,2.8,182,"\u8FDC\u7A0B\u8303\u56F4\u8F70\u51FB\uFF0C\u8FD1\u8EAB 48 \u5185\u65E0\u6CD5\u5F00\u706B",{blast:!0,minRange:48}],["\u7A81\u51FB\u5175",8,85,17,.18,77,"\u77ED\u7A0B\u8FDE\u5C04\uFF0C\u884C\u519B\u66F4\u5FEB",{pace:1.25}],["\u901A\u4FE1\u5175",6,100,8,.5,102,"\u4E3B\u5854\u4E0E\u9632\u5FA1\u8BBE\u65BD\u5C04\u901F\u63D0\u9AD8 10%",{towerSpeed:10}],["\u69B4\u5F39\u5175",9,120,47,1.35,113,"\u69B4\u5F39\u8303\u56F4\u538B\u5236\u8F7B\u6B65\u5175",{blast:!0,splash:148}],["\u7CBE\u786E\u5C04\u624B",7,115,49,1.24,125,"\u4F18\u5148\u5C04\u51FB\u5730\u9762\u6B65\u5175",{antiPersonnel:!0}],["\u5F39\u836F\u5175",6,95,0,0,0,"\u6B65\u5175\u5C04\u901F\u63D0\u9AD8 12%\uFF0C\u540C\u7C7B\u4E0D\u53E0\u52A0",{reload:12}],["\u53CD\u5766\u514B\u5175",9,145,112,2.5,138,"\u4F18\u5148\u6253\u51FB\u88C5\u7532\uFF0C\u79FB\u52A8\u65F6\u505C\u706B",{armor:!0,stationary:!0}],["\u8B66\u536B\u5175",10,110,18,.44,85,"\u9AD8\u9632\u62A4\uFF0C\u5206\u62C5\u9644\u8FD1\u8BBE\u65BD\u53D7\u5230\u7684\u4F24\u5BB3",{guard:280}],["\u53CD\u65E0\u4EBA\u673A\u5175",15,130,30,.72,166,"\u5E72\u6270\u654C\u519B\u822A\u7A7A\u5355\u4F4D\uFF0C\u964D\u4F4E\u98DE\u884C\u901F\u5EA6",{target:"\u7A7A\u4E2D",jamAir:15}],["\u65E0\u4EBA\u673A\u64CD\u63A7\u5458",6,125,11,.55,120,"\u8FDC\u7A0B\u89C2\u5BDF\uFF0C\u5168\u519B\u5C04\u7A0B\u63D0\u9AD8 10%",{sight:10}],["\u6551\u62A4\u5175",6,115,0,0,0,"\u6BCF\u79D2\u4F18\u5148\u6062\u590D\u9632\u62A4\u8017\u5C3D\u7684\u6B65\u5175",{medic:23}],["\u7EF4\u4FEE\u5175",6,110,0,0,0,"\u6BCF\u79D2\u6062\u590D\u4E00\u8F86\u5730\u9762\u8F7D\u5177\u7684\u9632\u62A4\u503C",{mechanic:26}],["\u70DF\u5E55\u5175",9,125,12,1.4,110,"\u63A9\u62A4\u57FA\u5730\uFF0C\u5EFA\u7B51\u51CF\u4F24 12%\uFF0C\u5C04\u7A0B\u964D\u4F4E 4%",{cover:12,fog:4}],["\u7A7A\u964D\u5175",6,120,20,.34,98,"\u51FA\u95E8\u540E\u5FEB\u901F\u524D\u8FDB\uFF0C\u673A\u52A8\u589E\u63F4",{pace:1.45}],["\u7535\u5B50\u6218\u5175",6,140,8,.58,120,"\u5E72\u6270\u654C\u519B\u706B\u63A7\uFF0C\u5EF6\u957F\u653B\u51FB\u95F4\u9694 12%",{delay:12}],["\u524D\u6CBF\u89C2\u5BDF\u7EC4",7,90,13,.92,147,"\u9A7B\u505C\u65F6\u6269\u5927\u8303\u56F4\u6B66\u5668\u5C04\u7A0B 18%",{observer:18,stationary:!0}],["\u6218\u5730\u6D88\u9632\u7EC4",10,75,0,0,0,"\u62A2\u4FEE\u8010\u4E45\u4E0D\u8DB3\u4E00\u534A\u7684\u5916\u56F4\u8BBE\u65BD",{emergency:22}],["\u673A\u964D\u6B65\u5175",6,115,21,.36,111,"\u5FEB\u901F\u8F6C\u573A\uFF0C\u9A7B\u505C\u540E\u70B9\u5C04",{pace:1.5,stationary:!0}],["\u4E24\u6816\u4FA6\u5BDF\u7EC4",6,100,11,.35,110,"\u673A\u52A8\u4FA6\u5BDF\uFF0C\u5168\u519B\u5C04\u7A0B\u63D0\u9AD8 8%",{pace:1.3,sight:8}],["\u8F66\u8F86\u5F15\u5BFC\u7EC4",6,80,7,.6,97,"\u5730\u9762\u8F66\u8F86\u5C04\u901F\u63D0\u9AD8 15%",{convoy:15}],["\u641C\u6551\u7EC4",6,85,0,0,0,"\u6BCF\u79D2\u6062\u590D\u4E3B\u57FA\u5730\u8010\u4E45",{rescue:9}],["\u4FE1\u53F7\u4FDD\u969C\u7EC4",6,95,9,.56,99,"\u4E3B\u5854\u4E0E\u9632\u5FA1\u8BBE\u65BD\u5C04\u901F\u63D0\u9AD8 14%",{towerSpeed:14}],["\u5C71\u5730\u6B65\u5175",7,105,56,1.5,158,"\u8FDC\u8DDD\u5C04\u51FB\uFF0C\u884C\u519B\u8F83\u6162",{pace:.9}]].map(([n,t,e,i,s,r,o,a],c)=>({name:n,icon:t+5,group:2,specialist:!0,cost:e,damage:i,period:s,range:r,info:o,factory:"\u5175\u5DE5\u5382",zone:c>=18?1:1+Math.floor(c/6),population:c>=18?2:1,target:"\u5730\u9762",...a}));var V0={tap:[.14,55,2],select:[.19,90,2],deny:[.23,170,2],coin:[.19,170,2],transform:[.42,180,3],upgrade:[.32,200,3],tech:[.22,150,2],victory:[.42,900,4],defeat:[.4,900,4],wave:[.32,600,3],alert:[.27,1500,3],build:[.34,160,2],repair:[.28,180,2],move:[.24,140,2],deploy:[.26,150,2],radio:[.17,140,2],radar:[.16,180,2],order:[.23,130,2],engine:[.28,400,2],takeoff:[.24,750,2],power:[.22,220,2],rifle:[.126,106,0],sniper:[.18,295,0],cannon:[.24,245,0],blast:[.26,330,1],collapse:[.32,460,2],rocket:[.19,310,0]},_f=n=>typeof n=="string"&&Object.prototype.hasOwnProperty.call(V0,n);var vf={id:"mine",name:"\u77FF\u573A",cost:120,hp:1200,power:0,limit:3,unlock:{clearZone:0},model:"mine",info:"\u81EA\u52A8\u4EA7\u91D1\uFF0C\u6700\u9AD8\u6BCF\u79D2 34 \u91D1",effects:{income:5},slot:0,sounds:{select:"coin",build:"coin",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeRates:[9,15,23,34],upgradeCosts:[180,270,400,550]};var qo={id:"barracks",name:"\u5175\u5DE5\u5382",cost:160,hp:1450,power:0,limit:2,unlock:{clearZone:0},model:"barracks",info:"\u8BAD\u7EC3\u6B65\u5175\uFF0C\u9996\u5173\u9996\u6B21\u8D60 10 \u540D\u6B65\u67AA\u5175",effects:{},slot:1,sounds:{select:"radio",build:"radio",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},initialSquad:10,upgradeCosts:[96,144,192,256],upgradeHp:[1668,1885,2102,2320]};var Mf={id:"factory",name:"\u6218\u8F66\u5DE5\u5382",cost:220,hp:1800,power:0,limit:2,unlock:{clearZone:0},model:"factory",info:"\u751F\u4EA7\u5409\u666E\u3001\u6218\u8F66\u53CA\u88C5\u7532\u5355\u4F4D",effects:{},slot:2,sounds:{select:"select",build:"engine",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[132,198,264,352],upgradeHp:[2070,2340,2610,2880]};var bf={id:"airport",name:"\u673A\u573A",cost:260,hp:1400,power:0,limit:2,unlock:{clearZone:0},model:"airport",info:"\u90E8\u7F72\u98DE\u673A\uFF0C\u79BB\u5730\u540E\u81EA\u52A8\u5DE1\u67E5",effects:{},slot:3,sounds:{select:"select",build:"takeoff",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[156,234,312,416],upgradeHp:[1610,1820,2030,2240]};var Sf={id:"lab",name:"\u79D1\u6280\u5B9E\u9A8C\u5BA4",cost:240,hp:1100,power:-2,limit:1,unlock:{clearZone:1},model:"lab",info:"\u5141\u8BB8\u672A\u6765\u88C5\u5907\u4E0E\u8BBE\u65BD\u6295\u5165\u6218\u573A",effects:{},slot:4,sounds:{select:"tech",build:"tech",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[144,216,288,384],upgradeHp:[1265,1430,1595,1760]};var wf={id:"training",name:"\u8BAD\u7EC3\u4E2D\u5FC3",cost:210,hp:1200,power:0,limit:1,unlock:{clearZone:2},model:"training",info:"\u89E3\u9501\u8FDB\u9636\u58EB\u5175\uFF0C\u6B65\u5175\u4F24\u5BB3\u63D0\u5347 12%",effects:{infantry:12},neighbor:"barracks",slot:5,sounds:{select:"radio",build:"radio",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[126,189,252,336],upgradeHp:[1380,1560,1740,1920]};var Tf={id:"radar",name:"\u96F7\u8FBE\u7AD9",cost:150,hp:920,power:0,limit:2,unlock:{clearZone:3},model:"radar",info:"\u5168\u519B\u4E0E\u9632\u5FA1\u5C04\u7A0B\u63D0\u5347 20%",effects:{range:20},slot:6,sounds:{select:"radar",build:"radar",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[90,135,180,240],upgradeHp:[1058,1196,1334,1472]};var Af={id:"hive",name:"\u65E0\u4EBA\u673A\u5DE2",cost:260,hp:1100,power:0,limit:2,unlock:{clearZone:4},model:"hive",info:"\u653E\u98DE\u65E0\u4EBA\u96C6\u7FA4\uFF0C\u7A7A\u519B\u5C04\u901F\u63D0\u5347 8%",effects:{flightRate:8},slot:7,sounds:{select:"select",build:"takeoff",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[156,234,312,416],upgradeHp:[1265,1430,1595,1760]};var Ef={id:"repair",name:"\u7EF4\u4FEE\u7AD9",cost:180,hp:1050,power:0,limit:2,unlock:{clearZone:1},model:"repair",info:"\u6BCF\u79D2\u4FEE\u590D\u6700\u8106\u5F31\u7684\u76F8\u90BB\u5EFA\u7B51 6 \u70B9",effects:{repair:6},slot:8,sounds:{select:"repair",build:"repair",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[108,162,216,288],upgradeHp:[1208,1365,1522,1680]};var Cf={id:"generator",name:"\u53D1\u7535\u7AD9",cost:140,hp:1050,power:6,limit:3,unlock:{clearZone:1},model:"generator",info:"\u6301\u7EED\u4E3A\u57FA\u5730\u63D0\u4F9B 6 \u70B9\u7535\u529B",effects:{},slot:9,sounds:{select:"power",build:"power",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[84,126,168,224],upgradeHp:[1208,1365,1522,1680]};var Rf={id:"battery",name:"\u84C4\u80FD\u7AD9",cost:170,hp:950,power:0,limit:2,unlock:{clearZone:2},model:"battery",info:"\u4E3B\u5854\u5C04\u901F\u63D0\u5347 12%",effects:{coreRate:12},slot:10,sounds:{select:"power",build:"power",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[102,153,204,272],upgradeHp:[1092,1235,1378,1520]};var If={id:"supply",name:"\u8865\u7ED9\u4ED3",cost:130,hp:1150,power:0,limit:2,unlock:{clearZone:1},model:"supply",info:"\u76F8\u90BB\u5175\u5DE5\u5382\u6216\u8F66\u5382\u4F7F\u5BF9\u5E94\u90E8\u961F\u5C04\u901F\u63D0\u5347 15%",effects:{supply:15},slot:11,sounds:{select:"select",build:"build",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[78,117,156,208],upgradeHp:[1322,1495,1668,1840]};var Pf={id:"recycler",name:"\u56DE\u6536\u7AD9",cost:160,hp:1e3,power:0,limit:1,unlock:{clearZone:2},model:"recycler",info:"\u8FC7\u5173\u56DE\u6536\u51FB\u6740\u8D4F\u91D1\u7684 15%\uFF0C\u4E0A\u9650 120 \u91D1",effects:{salvage:15},slot:12,sounds:{select:"coin",build:"coin",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[96,144,192,256],upgradeHp:[1150,1300,1450,1600]};var Lf={id:"hospital",name:"\u6218\u5730\u533B\u9662",cost:180,hp:1100,power:0,limit:2,unlock:{clearZone:1},model:"hospital",info:"\u6BCF\u79D2\u6062\u590D\u4E3B\u57FA\u5730 4 \u70B9\u8010\u4E45",effects:{heal:4},slot:13,sounds:{select:"repair",build:"repair",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[108,162,216,288],upgradeHp:[1265,1430,1595,1760]};var Df={id:"reserve",name:"\u9884\u5907\u5F79\u8425\u5730",cost:160,hp:1100,power:0,limit:1,unlock:{clearZone:1},model:"reserve",info:"\u6B65\u5175\u90E8\u7F72\u8D39\u51CF\u514D 10%",effects:{infantryDiscount:10},requires:"barracks",slot:14,sounds:{select:"radio",build:"radio",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[96,144,192,256],upgradeHp:[1265,1430,1595,1760]};var Uf={id:"garageMod",name:"\u8F66\u8F86\u6539\u88C5\u5382",cost:250,hp:1450,power:0,limit:1,unlock:{clearZone:2},model:"garageMod",info:"\u5730\u9762\u8F7D\u5177\u4F24\u5BB3\u63D0\u5347 15%",effects:{vehicle:15},neighbor:"factory",slot:15,sounds:{select:"select",build:"engine",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[150,225,300,400],upgradeHp:[1668,1885,2102,2320]};var Nf={id:"garage",name:"\u524D\u7EBF\u8F66\u5E93",cost:190,hp:1350,power:0,limit:2,unlock:{clearZone:1},model:"garage",info:"\u5730\u9762\u8F7D\u5177\u90E8\u7F72\u8D39\u51CF\u514D 10%",effects:{vehicleDiscount:10},requires:"factory",slot:16,sounds:{select:"select",build:"engine",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[114,171,228,304],upgradeHp:[1552,1755,1958,2160]};var Bf={id:"helipad",name:"\u76F4\u5347\u673A\u576A",cost:210,hp:1050,power:0,limit:2,unlock:{clearZone:2},model:"helipad",info:"\u76F4\u5347\u673A\u5C04\u901F\u63D0\u5347 20%",effects:{rotor:20},requires:"airport",slot:17,sounds:{select:"select",build:"takeoff",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[126,189,252,336],upgradeHp:[1208,1365,1522,1680]};var Ff={id:"hangar",name:"\u822A\u7A7A\u7EF4\u4FEE\u5E93",cost:230,hp:1250,power:0,limit:2,unlock:{clearZone:2},model:"hangar",info:"\u822A\u7A7A\u5355\u4F4D\u90E8\u7F72\u8D39\u51CF\u514D 15%",effects:{airDiscount:15},neighbor:"airport",slot:18,sounds:{select:"select",build:"takeoff",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[138,207,276,368],upgradeHp:[1438,1625,1812,2e3]};var Of={id:"dispatch",name:"\u7269\u8D44\u8C03\u5EA6\u7AD9",cost:170,hp:980,power:0,limit:1,unlock:{clearZone:2},model:"dispatch",info:"\u5730\u9762\u90E8\u961F\u884C\u519B\u901F\u5EA6\u63D0\u5347 20%",effects:{march:20},slot:19,sounds:{select:"select",build:"engine",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[102,153,204,272],upgradeHp:[1127,1274,1421,1568]};var zf={id:"fire",name:"\u6D88\u9632\u7AD9",cost:150,hp:1100,power:0,limit:2,unlock:{clearZone:1},model:"fire",info:"\u6BCF 25 \u79D2\u62A2\u4FEE\u53D7\u635F\u90BB\u5C45 150 \u70B9",effects:{rescue:150},slot:20,sounds:{select:"repair",build:"repair",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[90,135,180,240],upgradeHp:[1265,1430,1595,1760]};var kf={id:"weather",name:"\u6C14\u8C61\u7AD9",cost:140,hp:850,power:0,limit:1,unlock:{clearZone:2},model:"weather",info:"\u7A7A\u4E2D\u5355\u4F4D\u5C04\u7A0B\u63D0\u5347 15%",effects:{flightRange:15},slot:21,sounds:{select:"radar",build:"radar",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[84,126,168,224],upgradeHp:[978,1105,1232,1360]};var Vf={id:"comms",name:"\u901A\u4FE1\u4E2D\u5FC3",cost:220,hp:1150,power:0,limit:1,unlock:{clearZone:3},model:"comms",info:"\u5730\u9762\u90E8\u961F\u5C04\u7A0B\u63D0\u5347 10%",effects:{groundRange:10},slot:22,sounds:{select:"radio",build:"radio",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[132,198,264,352],upgradeHp:[1322,1495,1668,1840]};var Hf={id:"relay",name:"\u4FE1\u53F7\u4E2D\u7EE7\u7AD9",cost:150,hp:850,power:0,limit:2,unlock:{clearZone:3},model:"relay",info:"\u4E0E\u96F7\u8FBE\u7AD9\u534F\u540C\uFF0C\u9632\u5FA1\u5854\u5C04\u7A0B\u518D\u52A0 15%",effects:{towerRange:15},neighbor:"radar",slot:23,sounds:{select:"radar",build:"radar",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[90,135,180,240],upgradeHp:[978,1105,1232,1360]};var Gf={id:"intel",name:"\u60C5\u62A5\u5206\u6790\u5BA4",cost:240,hp:960,power:-2,limit:1,unlock:{clearZone:3},model:"intel",info:"\u5168\u519B\u9488\u5BF9\u88C5\u7532\u4E0E\u8F66\u8F86\u589E\u4F24 20%",effects:{antiArmor:20},slot:24,sounds:{select:"radar",build:"radar",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[144,216,288,384],upgradeHp:[1104,1248,1392,1536]};var Wf={id:"backup",name:"\u5907\u7528\u673A\u623F",cost:180,hp:1050,power:0,limit:1,unlock:{clearZone:3},model:"backup",info:"\u672C\u5173\u9996\u6B21\u7F3A\u7535\uFF0C\u4E34\u65F6\u4F9B\u7535 4 \u70B9 20 \u79D2",effects:{backup:4},slot:25,sounds:{select:"power",build:"power",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[108,162,216,288],upgradeHp:[1208,1365,1522,1680]};var Xf={id:"substation",name:"\u53D8\u7535\u7AD9",cost:190,hp:1150,power:0,limit:2,unlock:{clearZone:3},model:"substation",info:"\u76F8\u90BB\u4E24\u5EA7\u8FD0\u884C\u8D1F\u8F7D\u5408\u8BA1\u8282\u7535 1 \u70B9",effects:{pair:1},slot:26,sounds:{select:"power",build:"power",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[114,171,228,304],upgradeHp:[1322,1495,1668,1840]};var qf={id:"bridge",name:"\u6865\u6881\u63A7\u5236\u5BA4",cost:200,hp:1250,power:0,limit:1,unlock:{clearZone:4},model:"bridge",info:"\u963B\u6EDE\u5730\u9762\u654C\u519B\uFF0C\u79FB\u901F\u964D\u4F4E 15%",effects:{slowGround:15},zones:[2,3,4,5,8,11,12],slot:27,sounds:{select:"select",build:"build",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[120,180,240,320],upgradeHp:[1438,1625,1812,2e3]};var Yf={id:"pump",name:"\u6392\u6C34\u6CF5\u7AD9",cost:160,hp:1200,power:-1,limit:2,unlock:{clearZone:4},model:"pump",info:"\u52A0\u56FA\u57FA\u5730\uFF0C\u5EFA\u7B51\u53D7\u4F24\u964D\u4F4E 10%",effects:{shield:10},zones:[4,8,11,12],slot:28,sounds:{select:"repair",build:"repair",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[96,144,192,256],upgradeHp:[1380,1560,1740,1920]};var Zf={id:"port",name:"\u6E2F\u53E3\u8C03\u5EA6\u53F0",cost:210,hp:1300,power:0,limit:2,unlock:{clearZone:4},model:"port",info:"\u5730\u9762\u8F7D\u5177\u5C04\u901F\u63D0\u5347 15%",effects:{vehicleRate:15},requires:"factory",zones:[4,8,11,12],slot:29,sounds:{select:"select",build:"engine",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[126,189,252,336],upgradeHp:[1495,1690,1885,2080]};var Jf={id:"fusion",name:"\u805A\u53D8\u7535\u7AD9",cost:360,hp:1650,power:10,limit:2,unlock:{blueprint:"lab",level:3},model:"fusion",info:"\u72EC\u7ACB\u4F9B\u7535 10 \u70B9\uFF0C\u5B9E\u9A8C\u5BA4\u5931\u6548\u4ECD\u5DE5\u4F5C",effects:{},slot:30,sounds:{select:"tech",build:"tech",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[216,324,432,576],upgradeHp:[1898,2145,2392,2640]};var jf={id:"nano",name:"\u7EB3\u7C73\u4FEE\u590D\u5382",cost:290,hp:1100,power:-2,limit:1,unlock:{blueprint:"training",level:3},model:"nano",info:"\u6BCF\u6CE2\u4FEE\u590D\u4E00\u5EA7\u534A\u8840\u90BB\u5C45 25% \u8010\u4E45",effects:{nano:25},slot:31,sounds:{select:"repair",build:"repair",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[174,261,348,464],upgradeHp:[1265,1430,1595,1760]};var $f={id:"swarm",name:"\u8702\u7FA4\u63A7\u5236\u7AD9",cost:280,hp:1050,power:-2,limit:1,unlock:{blueprint:"hive",level:3},model:"swarm",info:"\u673A\u5DE2\u5355\u4F4D\u5C04\u901F\u63D0\u5347 30%",effects:{swarm:30},requires:"hive",slot:32,sounds:{select:"tech",build:"tech",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[168,252,336,448],upgradeHp:[1208,1365,1522,1680]};var Kf={id:"warp",name:"\u6298\u8DC3\u4E2D\u7EE7\u7AD9",cost:380,hp:1150,power:-3,limit:1,unlock:{blueprint:"factory",level:4},model:"warp",info:"\u5730\u9762\u90E8\u961F\u884C\u519B\u901F\u5EA6\u63D0\u5347 40%",effects:{march:40},slot:33,sounds:{select:"tech",build:"tech",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[228,342,456,608],upgradeHp:[1322,1495,1668,1840]};var Qf={id:"skydeck",name:"\u822A\u7A7A\u6D6E\u53F0",cost:350,hp:1300,power:-2,limit:1,unlock:{blueprint:"airport",level:4},model:"skydeck",info:"\u822A\u7A7A\u5355\u4F4D\u4F24\u5BB3\u63D0\u5347 18%",effects:{flight:18},requires:"airport",slot:34,sounds:{select:"select",build:"takeoff",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[210,315,420,560],upgradeHp:[1495,1690,1885,2080]};var td={id:"compute",name:"\u8D85\u7B97\u4E2D\u5FC3",cost:460,hp:1e3,power:-4,limit:1,unlock:{blueprint:"lab",level:5},model:"compute",info:"\u9884\u5224\u706B\u529B\uFF0C\u6240\u6709\u9632\u5FA1\u5854\u5C04\u901F\u63D0\u5347 25%",effects:{towerRate:25},slot:35,sounds:{select:"tech",build:"tech",move:"move",repair:"repair",destroy:"collapse",upgrade:"transform"},upgradeCosts:[276,414,552,736],upgradeHp:[1150,1300,1450,1600]};var Cr=[vf,qo,Mf,bf,Sf,wf,Tf,Af,Ef,Cf,Rf,If,Pf,Lf,Df,Uf,Nf,Bf,Ff,Of,zf,kf,Vf,Hf,Gf,Wf,Xf,qf,Yf,Zf,Jf,jf,$f,Kf,Qf,td];var ed={version:1,buildings:[]};var Rr=Cr.map(n=>n.model),Tg=new Set("income repair range flightRate coreRate supply salvage heal infantry infantryDiscount vehicle vehicleDiscount rotor airDiscount march rescue flightRange groundRange towerRange antiArmor backup pair slowGround shield nano swarm vehicleRate flight towerRate".split(" ")),Ag=new Set("lab training barracks radar hive airport factory".split(" ")),Eg=new Set("id name cost hp power limit unlock model info effects neighbor requires zones sounds slot".split(" ")),bi=(n,t,e)=>Number.isInteger(n)&&n>=t&&n<=e,Ir=n=>n&&typeof n=="object"&&!Array.isArray(n);function nd(n=ed){if(!Ir(n)||Object.keys(n).some(i=>!["version","buildings","revision"].includes(i))||(n==null?void 0:n.version)!==1||!Array.isArray(n.buildings)||n.buildings.length>128)throw Error("\u5EFA\u7B51\u914D\u7F6E\u7248\u672C\u6216\u6761\u6570\u9519\u8BEF");if(n.revision!==void 0&&!bi(n.revision,1,2147483647))throw Error("\u5EFA\u7B51\u914D\u7F6E revision \u65E0\u6548");let t=new Map,e=new Map;for(let i of[...Cr,...n.buildings]){let u=function(p,m){if(!p)throw Error("\u5EFA\u7B51 "+s+" \u914D\u7F6E\u9519\u8BEF \xB7 "+m)};if(!Ir(i))throw Error("\u5EFA\u7B51\u6761\u76EE\u65E0\u6548");let{id:s,name:r,model:o,info:a,unlock:c,effects:l,zones:h}=i,f=s==="mine"?["upgradeCosts","upgradeRates"]:s==="barracks"?["initialSquad"]:[];s!=="mine"&&("upgradeCosts"in i||"upgradeHp"in i)&&f.push("upgradeCosts","upgradeHp");for(let p of f)u(p==="initialSquad"?bi(i[p],1,24):Array.isArray(i[p])&&i[p].length===4&&i[p].every(m=>bi(m,1,99999)),p);f.includes("upgradeHp")&&u(i.upgradeHp.every((p,m)=>p>(m?i.upgradeHp[m-1]:i.hp)),"upgradeHp"),u(Object.keys(i).every(p=>Eg.has(p)||f.includes(p)),"\u672A\u77E5\u5B57\u6BB5"),u(typeof s=="string"&&/^[a-z][a-zA-Z0-9_]{0,47}$/.test(s)&&!t.has(s),"id"),u(typeof r=="string"&&r.trim()===r&&r.length>0&&r.length<=8&&!e.has(r)&&!(r in Object.prototype),"name"),u(Rr.includes(o),"model"),u(typeof a=="string"&&a.length>0&&a.length<=40,"info");for(let[p,m,v]of[["cost",1,99999],["hp",1,99999],["power",-100,100],["limit",1,36]])u(bi(i[p],m,v),p);u(Ir(c)&&(Object.keys(c).length===1&&bi(c.clearZone,0,12)||Object.keys(c).length===2&&Ag.has(c.blueprint)&&bi(c.level,2,5)),"unlock"),u(h===void 0||Array.isArray(h)&&h.length&&h.every(p=>bi(p,1,12)),"zones"),u(Ir(l),"effects");let d=Cr[Rr.indexOf(o)];"sounds"in i&&u(Ir(i.sounds)&&Object.entries(i.sounds).every(([p,m])=>["select","build","move","repair","destroy","upgrade"].includes(p)&&_f(m)),"sounds");for(let[p,m]of Object.entries(l)){let v=p==="pair"?1:["repair","rescue","heal","income"].includes(p)?1e3:80;u(Tg.has(p)&&bi(m,1,v),p)}t.size>=Cr.length&&(u(!("slot"in i),"slot"),u(i.power>0||Object.keys(l).length>0,"\u5EFA\u7B51\u6CA1\u6709\u53EF\u7528\u6548\u679C"),u(!l.income,"\u6301\u7EED\u91D1\u5E01\u53EA\u5141\u8BB8\u4E3B\u57FA\u5730\u548C\u77FF\u573A"),u(!l.backup||i.power===0,"\u5E94\u6025\u7535\u6E90\u4E0D\u80FD\u81EA\u4F9B\u7535"));let g=i.upgradeHp?{upgradeHp:Object.freeze([...i.upgradeHp])}:{};i.upgradeRates&&(g.upgradeRates=Object.freeze([...i.upgradeRates])),i.upgradeCosts&&(g.upgradeCosts=Object.freeze([...i.upgradeCosts]));let x=Object.freeze({...i,...g,sounds:Object.freeze({...d.sounds,...i.sounds}),unlock:Object.freeze({...c}),effects:Object.freeze({...l}),zones:h?Object.freeze([...h]):null,icon:Rr.indexOf(o)<4?Rr.indexOf(o)+1:30+Rr.indexOf(o)-4});t.set(s,x),e.set(r,x)}for(let i of t.values())for(let s of["neighbor","requires"])if(s in i){let r=t.get(i[s]);if(!r||r===i||r.neighbor||r.requires||r.power<0)throw Error(i.id+" \u65E0\u6548\u524D\u7F6E "+s)}return{ids:t,names:e,pack:JSON.parse(JSON.stringify(n))}}var qi=nd();var Cg="\u66AE\u8C37\u9698\u53E3 \u8D64\u6C99\u5E72\u6CB3 \u51B0\u6E56\u54E8\u7AD9 \u96E8\u6E2F\u7FA4\u5C9B \u94A2\u94C1\u57CE\u533A \u9ED1\u5CA9\u96A7\u9053 \u98CE\u66B4\u9AD8\u539F \u6EE8\u6D77\u6E7F\u5730 \u70BC\u94A2\u5382 \u76D0\u6E56\u8352\u539F \u96C6\u88C5\u7BB1\u6E2F \u8054\u5408\u57FA\u5730".split(" "),Rg={\u5175\u5DE5\u5382:"\u8109\u51B2\u6B65\u5175 \u78C1\u8F68\u5C04\u624B \u76F8\u4F4D\u7A81\u51FB\u5175 \u91CD\u88C5\u5916\u9AA8\u9ABC\u5175",\u6218\u8F66\u5DE5\u5382:"\u60AC\u6D6E\u4FA6\u5BDF\u8F66 \u78C1\u8F68\u5766\u514B \u68F1\u955C\u6218\u8F66 \u5821\u5792\u673A\u7532",\u673A\u573A:"\u79BB\u5B50\u622A\u51FB\u673A \u9690\u5F62\u8F70\u70B8\u673A \u6298\u8DC3\u8FD0\u8F93\u673A \u7A7A\u4E2D\u6BCD\u8230",\u8BAD\u7EC3\u4E2D\u5FC3:"\u62A4\u76FE\u536B\u58EB \u7EB3\u7C73\u533B\u7597\u5175 \u91CD\u529B\u63A7\u5236\u5175 \u8702\u7FA4\u6307\u6325\u5B98",\u65E0\u4EBA\u673A\u5DE2:"\u7EF4\u4FEE\u8702\u7FA4 \u8BF1\u9975\u673A\u7FA4 \u62E6\u622A\u8702\u7FA4 \u653B\u57CE\u8702\u7FA4",\u96F7\u8FBE\u7AD9:"\u76F8\u63A7\u9635\u5854 \u5149\u675F\u62E6\u622A\u5854 \u7535\u5F27\u5854 \u8F68\u9053\u6807\u5B9A\u5854"};var Pr=[];function Si(n,t,e,i,s,r={}){Pr.push({group:n,name:t,icon:e,cost:i,info:s,...r})}Si(0,"\u4E3B\u57FA\u5730",0,0,"\u81EA\u52A8\u653B\u51FB\u6700\u8FD1\u7684\u654C\u519B",{damage:hn.damage});function Ig(n){var e;let t=n.unlock;return{group:0,name:n.name,icon:n.icon,cost:n.cost,info:n.info,facility:n,id:n.id,zone:t.clearZone,source:(e=qi.ids.get(t.blueprint))==null?void 0:e.name,level:t.level}}for(let n of qi.ids.values())Pr.push(Ig(n));Si(1,"\u54E8\u6212\u70AE",5,190,Yn[5].info,{damage:28,target:"\u5730\u9762"});Si(1,"\u9632\u7A7A\u70AE",6,230,Yn[6].info,{damage:70,target:"\u7A7A\u4E2D",blast:!0});Si(1,"\u91CD\u70AE\u5854",8,310,"\u8303\u56F4\u8F70\u51FB\u5730\u9762\u90E8\u961F",{damage:112,blast:!0,target:"\u5730\u9762"});Si(1,"\u53CD\u88C5\u7532\u5854",9,290,"\u4F18\u5148\u653B\u51FB\u88C5\u7532\u76EE\u6807",{damage:145,armor:!0,target:"\u5730\u9762"});Si(1,"\u9AD8\u5C04\u5BFC\u5F39\u5854",10,380,"\u8FDC\u7A0B\u9632\u7A7A\u7206\u7834",{damage:176,target:"\u7A7A\u4E2D",blast:!0});sf.forEach(([n,t,e,i,s,r],o)=>{let a=o+6;Si(vn(a)?3:2,n,a+5,t,"\u7531"+Yn[Vo(a)].name+"\u90E8\u7F72",{health:e,guard:a===10?e:0,factory:Yn[Vo(a)].name,target:a===15?"\u7A7A\u4E2D":Se(a)?"\u5168\u57DF":"\u5730\u9762",damage:i,period:r,range:Math.round(65+s*.13),blast:[9,12,15].includes(a)})});Pr.push(...yf);var Pg={\u5175\u5DE5\u5382:[2,2,3,5],\u8BAD\u7EC3\u4E2D\u5FC3:[2,2,3,4]},Pl=[[[11,12,13,15],[110,160,210,330]],[[16,17,19,17],[170,340,390,590]],[[21,21,18,18],[290,420,370,650]],[[15,11,14,13],[135,170,230,310]],[[18,21,21,18],[120,155,220,350]],[[6,6,9,10],[210,330,380,520]]];Object.entries(Rg).forEach(([n,t],e)=>t.split(" ").forEach((i,s)=>{var l;let r=["\u7EF4\u4FEE\u8702\u7FA4","\u7EB3\u7C73\u533B\u7597\u5175"].includes(i),o=["\u76F8\u63A7\u9635\u5854","\u8702\u7FA4\u6307\u6325\u5B98"].includes(i),a=["\u91CD\u529B\u63A7\u5236\u5175","\u8BF1\u9975\u673A\u7FA4"].includes(i),c=[2,3,3,2,3,1][e];Si(c,i,Pl[e][0][s],Pl[e][1][s],r?"\u6BCF\u79D2\u4FEE\u590D\u57FA\u5730 14 \u70B9":o?"\u5168\u519B\u4F24\u5BB3\u589E\u52A0 20% \xB7 \u4E0D\u53E0\u52A0":a?"\u6765\u654C\u51CF\u901F 25% \xB7 \u4E0D\u53E0\u52A0":s>=2?"\u8303\u56F4\u6253\u51FB\u654C\u519B":"\u81EA\u52A8\u62E6\u622A\u6765\u654C",{source:n,population:(l=Pg[n])==null?void 0:l[s],facilitySource:qi.names.get(n).id,level:s+2,factory:c===1?null:n,heal:r,boost:o,slow:a,damage:r||o||a?0:Math.round(Pl[e][1][s]*.42),blast:s>=2})}));var Yi=Object.fromEntries(Pr.map(n=>[n.name,n]));if(Object.keys(Yi).length!==Pr.length)throw Error("\u5EFA\u7B51\u540D\u79F0\u4E0E\u73B0\u6709\u56FE\u9274\u51B2\u7A81");var Lr=n=>n.sandbox?1/0:n.cash;var id=Array.from({length:6},(n,t)=>{let e=Math.max(0,t-1);return{strength:1+e*.15,guard:1+e*.12,rate:1+e*.06,march:1+e*.05,reach:1+e*.025,heal:14+e*3,slow:25+e*4,boost:20+e*5}});var Lw=17/15;var Yo=qo.initialSquad;function Og(n){var r,o,a,c,l;let t=[],e=(As(0,n.land.filter(h=>h==null?void 0:h.name).length)+265)/.85,i=0,s=n.land.flatMap((h,u)=>h?[Tn[u]]:[]);for(let h=0;h<n.army.length;h++){let u=Yi[n.army[h]],f=u.icon-5;if(Se(f)){if((r=n.flights)!=null||(n.flights={}),n.flights[h])n.flights[h].kind=f,i=Math.max(i,.32-n.flights[h].age);else{let b=n.land.findIndex(C=>(C==null?void 0:C.name)===u.factory),R=pf((o=Tn[b])!=null?o:{x:0,y:0},vl(n,b,f),h,i,(a=n.bearings)==null?void 0:a[h]);R.pad=b,R.kind=f,n.flights[h]=R,i+=.32}let T=n.flights[h];T.clearance=e,T.age<=0&&(T.alt=T.height=vl(n,T.pad,f)),t.push(null);continue}let d=n.squadStart==null?-1:h-n.squadStart,g=d>=0&&d<Yo,x=g?d:h-(d>=Yo?Yo:0),p=g?x*Math.PI*2/Yo:(l=(c=n.bearings)==null?void 0:c[h])!=null?l:x*2.39996323+.31,m=vn(f)?16:8,v=g?Zn*3.2:110,y=Math.cos(p),_=Math.sin(p);for(;;){let T=v*y,b=v*_;if(!s.some(R=>(T-R.x)**2+(b-R.y*17/15)**2<(Zn+m)**2)&&!t.some(R=>R&&(T-R.x)**2+(b-R.y*17/15)**2<(m+R.size)**2)){t.push({x:T,y:b*15/17,size:m});break}v+=5}}n.formation=t,Xo(n)}function Ll(n,t){var e,i,s,r;return!((e=n.formation)!=null&&e[t])&&!((i=n.flights)!=null&&i[t])&&Og(n),(r=(s=n.flights)==null?void 0:s[t])!=null?r:n.formation[t]}var Od=0,Mh=1,zd=2;var So=1,kd=2,Hn=3,ii=0,Ke=1,Gn=2,ai=0,is=1,wo=2,bh=3,Sh=4,Vd=5,Li=100,Hd=101,Gd=102,Wd=103,Xd=104,qd=200,Yd=201,Zd=202,Jd=203,Ma=204,ba=205,jd=206,$d=207,Kd=208,Qd=209,tp=210,ep=211,np=212,ip=213,sp=214,Ka=0,Qa=1,tc=2,ss=3,ec=4,nc=5,ic=6,sc=7,rc=0,rp=1,op=2,ci=0,ap=1,cp=2,lp=3,hp=4,up=5,fp=6,dp=7;var wh=300,us=301,fs=302,oc=303,ac=304,To=306,Sa=1e3,Pi=1001,Ws=1002,sn=1003,pp=1004;var Ao=1005;var dn=1006,cc=1007;var Ni=1008;var Ln=1009,Th=1010,Ah=1011,cr=1012,lc=1013,li=1014,pn=1015,lr=1016,hc=1017,uc=1018,hr=1020,Eh=35902,Ch=35899,Rh=1021,Ih=1022,rn=1023,Xs=1026,ur=1027,fc=1028,Eo=1029,Ph=1030,dc=1031;var pc=1033,Co=33776,Ro=33777,Io=33778,Po=33779,mc=35840,gc=35841,xc=35842,yc=35843,_c=36196,vc=37492,Mc=37496,bc=37808,Sc=37809,wc=37810,Tc=37811,Ac=37812,Ec=37813,Cc=37814,Rc=37815,Ic=37816,Pc=37817,Lc=37818,Dc=37819,Uc=37820,Nc=37821,Bc=36492,Fc=36494,Oc=36495,zc=36283,kc=36284,Vc=36285,Hc=36286;var qr=2300,wa=2301,va=2302,ah=2400,ch=2401,lh=2402;var mp=3200,gp=3201;var Gc=0,xp=1,hi="",Re="srgb",rs="srgb-linear",Yr="linear",ue="srgb";var ts=7680;var hh=519,yp=512,_p=513,vp=514,Lh=515,Mp=516,bp=517,Sp=518,wp=519,uh=35044,Dn=35048;var Dh="300 es",bn=2e3,Zr=2001;var si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sd=1234567,Hr=Math.PI/180,qs=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Uh(n,t){return(n%t+t)%t}function zg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function kg(n,t,e){return n!==t?(e-n)/(t-n):0}function Gr(n,t,e){return(1-e)*n+e*t}function Vg(n,t,e,i){return Gr(n,t,1-Math.exp(-e*i))}function Hg(n,t=1){return t-Math.abs(Uh(n,t*2)-t)}function Gg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qg(n,t){return n+Math.random()*(t-n)}function Yg(n){return n*(.5-Math.random())}function Zg(n){n!==void 0&&(sd=n);let t=sd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jg(n){return n*Hr}function jg(n){return n*qs}function $g(n){return(n&n-1)===0&&n!==0}function Kg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function t1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ze(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Nh={DEG2RAD:Hr,RAD2DEG:qs,generateUUID:ds,clamp:ee,euclideanModulo:Uh,mapLinear:zg,inverseLerp:kg,lerp:Gr,damp:Vg,pingpong:Hg,smoothstep:Gg,smootherstep:Wg,randInt:Xg,randFloat:qg,randFloatSpread:Yg,seededRandom:Zg,degToRad:Jg,radToDeg:jg,isPowerOfTwo:$g,ceilPowerOfTwo:Kg,floorPowerOfTwo:Qg,setQuaternionFromProperEuler:t1,normalize:Ze,denormalize:Hs},It=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let p=1-a,m=c*f+l*d+h*g+u*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let T=Math.sqrt(y),b=Math.atan2(T,m*v);p=Math.sin(p*b)/T,a=Math.sin(a*b)/T}let _=a*v;if(c=c*p+f*_,l=l*p+d*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dl.copy(this).projectOnVector(t),this.sub(Dl)}reflect(t){return this.sub(Dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new z,rd=new on,$t=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],y=s[4],_=s[7],T=s[2],b=s[5],R=s[8];return r[0]=o*x+a*v+c*T,r[3]=o*p+a*y+c*b,r[6]=o*m+a*_+c*R,r[1]=l*x+h*v+u*T,r[4]=l*p+h*y+u*b,r[7]=l*m+h*_+u*R,r[2]=f*x+d*v+g*T,r[5]=f*p+d*y+g*b,r[8]=f*m+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new $t;function Bh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tp(){let n=Jr("canvas");return n.style.display="block",n}var od={};function Ys(n){n in od||(od[n]=!0,console.warn(n))}function Ap(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ad=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e1(){let n={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rs]:{primaries:t,whitePoint:i,transfer:Yr,toXYZ:ad,fromXYZ:cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:ad,fromXYZ:cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),n}var se=e1();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rs,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rs===void 0&&(Rs=Jr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ei(e[i]/255)*255):e[i]=ei(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n1=0,Zs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var i1=0,Bl=new z,je=class n extends si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=dn,o=Ni,a=rn,c=Ln,l=n.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=ds(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Ws:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Ws:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=wh;je.DEFAULT_ANISOTROPY=1;var Me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(d+1)/2,T=(m+1)/2,b=(h+f)/4,R=(u+x)/4,C=(g+p)/4;return y>_&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=R/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=C/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Aa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jr=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ie=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Jo.subVectors(this.max,Dr),Is.subVectors(t.a,Dr),Ps.subVectors(t.b,Dr),Ls.subVectors(t.c,Dr),wi.subVectors(Ps,Is),Ti.subVectors(Ls,Ps),Zi.subVectors(Is,Ls);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Zi.z,Zi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Zi.z,0,-Zi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Zi.y,Zi.x,0];return!Fl(e,Is,Ps,Ls,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,Is,Ps,Ls,Jo))?!1:(jo.crossVectors(wi,Ti),e=[jo.x,jo.y,jo.z],Fl(e,Is,Ps,Ls,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new z,new z,new z,new z,new z,new z,new z,new z],En=new z,Zo=new Ie,Is=new z,Ps=new z,Ls=new z,wi=new z,Ti=new z,Zi=new z,Dr=new z,Jo=new z,jo=new z,Ji=new z;function Fl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ji.fromArray(n,r);let a=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),c=t.dot(Ji),l=e.dot(Ji),h=i.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var s1=new Ie,Ur=new z,Ol=new z,Je=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):s1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Ol)),this.expandByPoint(Ur.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$n=new z,zl=new z,$o=new z,Ai=new z,kl=new z,Ko=new z,Vl=new z,Js=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zl.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,o=-this.direction.dot($o),a=Ai.dot(this.direction),c=-Ai.dot($o),l=Ai.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zl).addScaledVector($o,f),d}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,i,s,r){kl.subVectors(e,t),Ko.subVectors(i,t),Vl.crossVectors(kl,Ko);let o=this.direction.dot(Vl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);let c=a*this.direction.dot(Ko.crossVectors(Ai,Ko));if(c<0)return null;let l=a*this.direction.dot(kl.cross(Ai));if(l<0||c+l>o)return null;let h=-a*Ai.dot(Vl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r1,t,o1)}lookAt(t,e,i){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ei.crossVectors(i,un),Ei.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ei.crossVectors(i,un)),Ei.normalize(),Qo.crossVectors(un,Ei),s[0]=Ei.x,s[4]=Qo.x,s[8]=un.x,s[1]=Ei.y,s[5]=Qo.y,s[9]=un.y,s[2]=Ei.z,s[6]=Qo.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],y=i[7],_=i[11],T=i[15],b=s[0],R=s[4],C=s[8],S=s[12],M=s[1],I=s[5],D=s[9],A=s[13],B=s[2],N=s[6],k=s[10],tt=s[14],K=s[3],G=s[7],nt=s[11],ut=s[15];return r[0]=o*b+a*M+c*B+l*K,r[4]=o*R+a*I+c*N+l*G,r[8]=o*C+a*D+c*k+l*nt,r[12]=o*S+a*A+c*tt+l*ut,r[1]=h*b+u*M+f*B+d*K,r[5]=h*R+u*I+f*N+d*G,r[9]=h*C+u*D+f*k+d*nt,r[13]=h*S+u*A+f*tt+d*ut,r[2]=g*b+x*M+p*B+m*K,r[6]=g*R+x*I+p*N+m*G,r[10]=g*C+x*D+p*k+m*nt,r[14]=g*S+x*A+p*tt+m*ut,r[3]=v*b+y*M+_*B+T*K,r[7]=v*R+y*I+_*N+T*G,r[11]=v*C+y*D+_*k+T*nt,r[15]=v*S+y*A+_*tt+T*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=u*p*l-x*f*l+x*c*d-a*p*d-u*c*m+a*f*m,y=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*m+o*u*m,T=g*u*c-h*x*c-g*a*f+o*x*f+h*a*p-o*u*p,b=e*v+i*y+s*_+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return t[0]=v*R,t[1]=(x*f*r-u*p*r-x*s*d+i*p*d+u*s*m-i*f*m)*R,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*m+i*c*m)*R,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*R,t[4]=y*R,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*R,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*R,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*R,t[8]=_*R,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*m-e*u*m)*R,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*m+e*a*m)*R,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*R,t[12]=T*R,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*p+e*u*p)*R,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*R,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,v=c*l,y=c*h,_=c*u,T=i.x,b=i.y,R=i.z;return s[0]=(1-(x+m))*T,s[1]=(d+_)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(f+m))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(g+y)*R,s[9]=(p-v)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let l=1/r,h=1/o,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=bn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===bn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=bn,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===bn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ds=new z,Cn=new Yt,r1=new z(0,0,0),o1=new z(1,1,1),Ei=new z,Qo=new z,un=new z,ld=new Yt,hd=new on,He=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hd.setFromEuler(this),this.setFromQuaternion(hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a1=0,ud=new z,Us=new on,Kn=new Yt,ta=new z,Nr=new z,c1=new z,l1=new on,fd=new z(1,0,0),dd=new z(0,1,0),pd=new z(0,0,1),md={type:"added"},h1={type:"removed"},Ns={type:"childadded",child:null},Hl={type:"childremoved",child:null},Te=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new He,i=new on,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new $t}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(fd,t)}rotateY(t){return this.rotateOnAxis(dd,t)}rotateZ(t){return this.rotateOnAxis(pd,t)}translateOnAxis(t,e){return ud.copy(t).applyQuaternion(this.quaternion),this.position.add(ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fd,t)}translateY(t){return this.translateOnAxis(dd,t)}translateZ(t){return this.translateOnAxis(pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ta.copy(t):ta.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Nr,ta,this.up):Kn.lookAt(ta,Nr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Kn),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(md),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h1),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(md),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,c1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,l1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Te.DEFAULT_UP=new z(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new z,Qn=new z,Gl=new z,ti=new z,Bs=new z,Fs=new z,gd=new z,Wl=new z,Xl=new z,ql=new z,Yl=new Me,Zl=new Me,Jl=new Me,Ii=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),Qn.subVectors(i,e),Gl.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(Qn),c=Rn.dot(Gl),l=Qn.dot(Qn),h=Qn.dot(Gl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Yl.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,i),Jl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yl,r.x),o.addScaledVector(Zl,r.y),o.addScaledVector(Jl,r.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),Qn.subVectors(t,e),Rn.cross(Qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Rn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,i),Fs.subVectors(r,i),Wl.subVectors(t,i);let c=Bs.dot(Wl),l=Fs.dot(Wl);if(c<=0&&l<=0)return e.copy(i);Xl.subVectors(t,s);let h=Bs.dot(Xl),u=Fs.dot(Xl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Bs,o);ql.subVectors(t,r);let d=Bs.dot(ql),g=Fs.dot(ql);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Fs,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return gd.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(gd,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(Bs,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},ea={h:0,s:0,l:0};function jl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Uh(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=jl(o,r,t+1/3),this.g=jl(o,r,t),this.b=jl(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let i=Ep[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return se.workingToColorSpace(Oe.copy(this),t),Math.round(ee(Oe.r*255,0,255))*65536+Math.round(ee(Oe.g*255,0,255))*256+Math.round(ee(Oe.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Oe.copy(this),e);let i=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Re){se.workingToColorSpace(Oe.copy(this),t);let e=Oe.r,i=Oe.g,s=Oe.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(ea);let i=Gr(Ci.h,ea.h,e),s=Gr(Ci.s,ea.s,e),r=Gr(Ci.l,ea.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new zt;zt.NAMES=Ep;var u1=0,kn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=is,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=ba,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(i.blending=this.blending),this.side!==ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ma&&(i.blendSrc=this.blendSrc),this.blendDst!==ba&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$e=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new z,na=new It,f1=0,me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=uh,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ze(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uh&&(t.usage=this.usage),t}};var ri=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},d1=0,Mn=new Yt,$l=new Te,Os=new z,fn=new Ie,Br=new Ie,Ue=new z,le=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bh(t)?$r:ri)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,i){return Mn.makeTranslation(t,e,i),this.applyMatrix4(Mn),this}scale(t,e,i){return Mn.makeScale(t,e,i),this.applyMatrix4(Mn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ie);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(fn.min,Br.min),fn.expandByPoint(Ue),Ue.addVectors(fn.max,Br.max),fn.expandByPoint(Ue)):(fn.expandByPoint(Br.min),fn.expandByPoint(Br.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(t,l),Ue.add(Os)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new z,c[C]=new z;let l=new z,h=new z,u=new z,f=new It,d=new It,g=new It,x=new z,p=new z;function m(C,S,M){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(x),a[S].add(x),a[M].add(x),c[C].add(p),c[S].add(p),c[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,S=v.length;C<S;++C){let M=v[C],I=M.start,D=M.count;for(let A=I,B=I+D;A<B;A+=3)m(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let y=new z,_=new z,T=new z,b=new z;function R(C){T.fromBufferAttribute(s,C),b.copy(T);let S=a[C];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(b,S);let I=_.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,S=v.length;C<S;++C){let M=v[C],I=M.start,D=M.count;for(let A=I,B=I+D;A<B;A+=3)R(t.getX(A+0)),R(t.getX(A+1)),R(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new me(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new Yt,ji=new Js,ia=new Je,yd=new z,sa=new z,ra=new z,oa=new z,Kl=new z,aa=new z,_d=new z,ca=new z,Pe=class extends Te{constructor(t=new le,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){aa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Kl.fromBufferAttribute(u,t),o?aa.addScaledVector(Kl,h):aa.addScaledVector(Kl.sub(e),h))}e.add(aa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(ia.containsPoint(ji.origin)===!1&&(ji.intersectSphere(ia,yd)===null||ji.origin.distanceToSquared(yd)>(t.far-t.near)**2))&&(xd.copy(r).invert(),ji.copy(t.ray).applyMatrix4(xd),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let b=a.getX(_),R=a.getX(_+1),C=a.getX(_+2);s=la(this,m,t,i,l,h,u,b,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=la(this,o,t,i,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let b=_,R=_+1,C=_+2;s=la(this,m,t,i,l,h,u,b,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=p,y=p+1,_=p+2;s=la(this,o,t,i,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function p1(n,t,e,i,s,r,o,a){let c;if(t.side===Ke?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ii,a),c===null)return null;ca.copy(a),ca.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ca);return l<e.near||l>e.far?null:{distance:l,point:ca.clone(),object:n}}function la(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,sa),n.getVertexPosition(c,ra),n.getVertexPosition(l,oa);let h=p1(n,t,e,i,sa,ra,oa,_d);if(h){let u=new z;Ii.getBarycoord(_d,sa,ra,oa,u),s&&(h.uv=Ii.getInterpolatedAttribute(s,a,c,l,u,new It)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,c,l,u,new It)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};Ii.getNormal(sa,ra,oa,f.normal),h.face=f,h.barycoord=u}return h}var an=class n extends le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(x,p,m,v,y,_,T,b,R,C,S){let M=_/R,I=T/C,D=_/2,A=T/2,B=b/2,N=R+1,k=C+1,tt=0,K=0,G=new z;for(let nt=0;nt<k;nt++){let ut=nt*I-A;for(let ct=0;ct<N;ct++){let _t=ct*M-D;G[x]=_t*v,G[p]=ut*y,G[m]=B,l.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[m]=b>0?1:-1,h.push(G.x,G.y,G.z),u.push(ct/R),u.push(1-nt/C),tt+=1}}for(let nt=0;nt<C;nt++)for(let ut=0;ut<R;ut++){let ct=f+ut+N*nt,_t=f+ut+N*(nt+1),bt=f+(ut+1)+N*(nt+1),Et=f+(ut+1)+N*nt;c.push(ct,_t,Et),c.push(_t,bt,Et),K+=6}a.addGroup(d,K,S),d+=K,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ps(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let i=ps(n[e]);for(let s in i)t[s]=i[s]}return t}function m1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Fh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Cp={clone:ps,merge:Xe},g1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=m1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Kr=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new z,vd=new It,Md=new It,ke=class extends Kr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,vd,Md),e.subVectors(Md,vd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,ks=1,Ca=class extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new ke(zs,ks,t,e);r.layers=this.layers,this.add(r);let o=new ke(zs,ks,t,e);o.layers=this.layers,this.add(o);let a=new ke(zs,ks,t,e);a.layers=this.layers,this.add(a);let c=new ke(zs,ks,t,e);c.layers=this.layers,this.add(c);let l=new ke(zs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qr=class extends je{constructor(t=[],e=us,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ra=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new an(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:ai});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=dn),new Ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},es=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},y1={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new es;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var to=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ks=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ni=class extends je{constructor(t=null,e=1,i=1,s,r,o,a,c,l=sn,h=sn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qs=class extends me{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new Yt,bd=new Yt,ha=[],Sd=new Ie,_1=new Yt,Fr=new Pe,Or=new Je,Ge=class extends Pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ie),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Sd.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Je),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Or.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),bd.multiplyMatrices(i,Vs),Fr.matrixWorld=bd,Fr.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let c=ha[o];c.instanceId=r,c.object=this,e.push(c)}ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(s*this.count),s,this.count,fc,pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ql=new z,v1=new z,M1=new $t,Ve=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ql.subVectors(i,e).cross(v1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||M1.getNormalMatrix(t),s=this.coplanarPoint(Ql).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new Je,b1=new It(.5,.5),ua=new z,Vn=class{constructor(t=new Ve,e=new Ve,i=new Ve,s=new Ve,r=new Ve,o=new Ve){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,m-g,T-v).normalize(),s[1].setComponents(l+o,d+h,m+g,T+v).normalize(),s[2].setComponents(l+a,d+u,m+x,T+y).normalize(),s[3].setComponents(l-a,d-u,m-x,T-y).normalize(),i)s[4].setComponents(c,f,p,_).normalize(),s[5].setComponents(l-c,d-f,m-p,T-_).normalize();else if(s[4].setComponents(l-c,d-f,m-p,T-_).normalize(),e===bn)s[5].setComponents(l+c,d+f,m+p,T+_).normalize();else if(e===Zr)s[5].setComponents(c,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=b1.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fn=new Yt,On=new Vn,Ia=class n{constructor(){this.coordinateSystem=bn}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let s=e.cameras[i];if(Fn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),On.setFromProjectionMatrix(Fn,s.coordinateSystem,s.reversedDepth),On.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let s=e.cameras[i];if(Fn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),On.setFromProjectionMatrix(Fn,s.coordinateSystem,s.reversedDepth),On.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let s=e.cameras[i];if(Fn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),On.setFromProjectionMatrix(Fn,s.coordinateSystem,s.reversedDepth),On.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let s=e.cameras[i];if(Fn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),On.setFromProjectionMatrix(Fn,s.coordinateSystem,s.reversedDepth),On.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let s=e.cameras[i];if(Fn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),On.setFromProjectionMatrix(Fn,s.coordinateSystem,s.reversedDepth),On.containsPoint(t))return!0}return!1}clone(){return new n}};function th(n,t){return n-t}function S1(n,t){return n.z-t.z}function w1(n,t){return t.z-n.z}var fh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=i,a.index=s}reset(){this.list.length=0,this.index=0}},nn=new Yt,T1=new zt(1,1,1),wd=new Vn,A1=new Ia,fa=new Ie,Ki=new Je,zr=new z,Td=new z,E1=new z,eh=new fh,ze=new Pe,da=[];function C1(n,t,e=0){let i=t.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==t.array.constructor){let s=n.count;for(let r=0;r<s;r++)for(let o=0;o<i;o++)t.setComponent(r+e,o,n.getComponent(r,o))}else t.array.set(n.array,e*i);t.needsUpdate=!0}function Qi(n,t){if(n.constructor!==t.constructor){let e=Math.min(n.length,t.length);for(let i=0;i<e;i++)t[i]=n[i]}else{let e=Math.min(n.length,t.length);t.set(new n.constructor(n.buffer,0,e))}}var eo=class extends Pe{constructor(t,e,i=e*2,s){super(new le,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),i=new ni(e,t,t,rn,pn);this._matricesTexture=i}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),i=new ni(e,t,t,Eo,li);this._indirectTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),i=new ni(e,t,t,rn,pn);i.colorSpace=se.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){let e=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),u=new me(h,c,l);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=i>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new me(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let s=t.getAttribute(i),r=e.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ie);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,nn),this.getBoundingBoxAt(r,fa).applyMatrix4(nn),t.union(fa)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,nn),this.getBoundingSphereAt(r,Ki).applyMatrix4(nn),t.union(Ki)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(th),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;nn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(T1.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?o.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(th),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in i.attributes){let u=e.getAttribute(h),f=i.getAttribute(h);C1(u,f,c);let d=u.itemSize;for(let g=u.count,x=l;g<x;g++){let p=c+g;for(let m=0;m<d;m++)f.setComponent(p,m,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(s){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,c+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,i=this._geometryInfo,s=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),r=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=s[o],l=i[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=l,d=r.index,g=d.array,x=t-u;for(let p=h;p<h+f;p++)g[p]=g[p]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=l,f=r.attributes;for(let d in f){let g=f[d],{array:x,itemSize:p}=g;x.copyWithin(t*p,h*p,(h+u)*p),g.addUpdateRange(t*p,u*p)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new Ie,o=i.index,a=i.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(zr.fromBufferAttribute(a,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new Je;this.getBoundingBoxAt(t,fa),fa.getCenter(r.center);let o=i.index,a=i.attributes.position,c=0;for(let l=s.start,h=s.start+s.count;l<h;l++){let u=l;o&&(u=o.getX(u)),zr.fromBufferAttribute(a,u),c=Math.max(c,r.center.distanceToSquared(zr))}r.radius=Math.sqrt(c),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let i=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){let e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(th);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);Qi(this._multiDrawCounts,s),Qi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Qi(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Qi(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Qi(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new le,this._initializeGeometry(r));let o=this.geometry;r.index&&Qi(r.index.array,o.index.array);for(let a in r.attributes)Qi(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;ze.material=this.material,ze.geometry.index=o.index,ze.geometry.attributes=o.attributes,ze.geometry.boundingBox===null&&(ze.geometry.boundingBox=new Ie),ze.geometry.boundingSphere===null&&(ze.geometry.boundingSphere=new Je);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=s[l];ze.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,ze.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,ze.geometry.boundingBox),this.getBoundingSphereAt(l,ze.geometry.boundingSphere),ze.raycast(t,da);for(let u=0,f=da.length;u<f;u++){let d=da[u];d.object=this,d.batchId=a,e.push(d)}da.length=0}ze.material=null,ze.geometry.index=null,ze.geometry.attributes={},ze.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,i,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,g=d.image.data,x=i.isArrayCamera?A1:wd;f&&!i.isArrayCamera&&(nn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),wd.setFromProjectionMatrix(nn,i.coordinateSystem,i.reversedDepth));let p=0;if(this.sortObjects){nn.copy(this.matrixWorld).invert(),zr.setFromMatrixPosition(i.matrixWorld).applyMatrix4(nn),Td.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(nn);for(let y=0,_=c.length;y<_;y++)if(c[y].visible&&c[y].active){let T=c[y].geometryIndex;this.getMatrixAt(y,nn),this.getBoundingSphereAt(T,Ki).applyMatrix4(nn);let b=!1;if(f&&(b=!x.intersectsSphere(Ki,i)),!b){let R=u[T],C=E1.subVectors(Ki.center,zr).dot(Td);eh.push(R.start,R.count,C,y)}}let m=eh.list,v=this.customSort;v===null?m.sort(r.transparent?w1:S1):v.call(this,m,i);for(let y=0,_=m.length;y<_;y++){let T=m[y];l[p]=T.start*a,h[p]=T.count,g[p]=T.index,p++}eh.reset()}else for(let m=0,v=c.length;m<v;m++)if(c[m].visible&&c[m].active){let y=c[m].geometryIndex,_=!1;if(f&&(this.getMatrixAt(m,nn),this.getBoundingSphereAt(y,Ki).applyMatrix4(nn),_=!x.intersectsSphere(Ki,i)),!_){let T=u[y];l[p]=T.start*a,h[p]=T.count,g[p]=m,p++}}d.needsUpdate=!0,this._multiDrawCount=p,this._visibilityChanged=!1}onBeforeShadow(t,e,i,s,r,o){this.onBeforeRender(t,null,s,r,o)}},tr=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pa=new z,La=new z,Ad=new Yt,kr=new Js,pa=new Je,nh=new z,Ed=new z,Da=class extends Te{constructor(t=new le,e=new tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Pa.fromBufferAttribute(e,s-1),La.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Pa.distanceTo(La);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;Ad.copy(s).invert(),kr.copy(t.ray).applyMatrix4(Ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=h.getX(x),v=h.getX(x+1),y=ma(this,t,kr,c,m,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=ma(this,t,kr,c,x,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=ma(this,t,kr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=ma(this,t,kr,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ma(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Pa.fromBufferAttribute(a,s),La.fromBufferAttribute(a,r),e.distanceSqToSegment(Pa,La,nh,Ed)>i)return;nh.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(nh);if(!(l<t.near||l>t.far))return{distance:l,point:Ed.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Cd=new z,Rd=new z,no=class extends Da{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cd.fromBufferAttribute(e,s),Rd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cd.distanceTo(Rd);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var os=class extends je{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},io=class extends je{constructor(t,e,i=li,s,r,o,a=sn,c=sn,l,h=Xs,u=1){if(h!==Xs&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},so=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ro=class n extends le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ee=class n extends le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=i/2,m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function v(){let _=new z,T=new z,b=0,R=(e-t)/i;for(let C=0;C<=r;C++){let S=[],M=C/r,I=M*(e-t)+t;for(let D=0;D<=s;D++){let A=D/s,B=A*c+a,N=Math.sin(B),k=Math.cos(B);T.x=I*N,T.y=-M*i+p,T.z=I*k,u.push(T.x,T.y,T.z),_.set(N,R,k).normalize(),f.push(_.x,_.y,_.z),d.push(A,1-M),S.push(g++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let M=x[S][C],I=x[S+1][C],D=x[S+1][C+1],A=x[S][C+1];(t>0||S!==0)&&(h.push(M,I,A),b+=3),(e>0||S!==r-1)&&(h.push(I,D,A),b+=3)}l.addGroup(m,b,0),m+=b}function y(_){let T=g,b=new It,R=new z,C=0,S=_===!0?t:e,M=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let B=D/s*c+a,N=Math.cos(B),k=Math.sin(B);R.x=S*k,R.y=p*M,R.z=S*N,u.push(R.x,R.y,R.z),f.push(0,M,0),b.x=N*.5+.5,b.y=k*.5*M+.5,d.push(b.x,b.y),g++}for(let D=0;D<s;D++){let A=T+D,B=I+D;_===!0?h.push(B,B+1,A):h.push(B+1,B,A),C+=3}l.addGroup(m,C,_===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class n extends Ee{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oo=class n extends le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new z,_=new z,T=new z;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],_),d(e[b+2],T),c(y,_,T,v)}function c(v,y,_,T){let b=T+1,R=[];for(let C=0;C<=b;C++){R[C]=[];let S=v.clone().lerp(_,C/b),M=y.clone().lerp(_,C/b),I=b-C;for(let D=0;D<=I;D++)D===0&&C===b?R[C][D]=S:R[C][D]=S.clone().lerp(M,D/I)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){let M=Math.floor(S/2);S%2===0?(f(R[C][M+1]),f(R[C+1][M]),f(R[C][M])):(f(R[C][M+1]),f(R[C+1][M+1]),f(R[C+1][M]))}}function l(v){let y=new z;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new z;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(_,1-T)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],T=o[v+4],b=Math.max(y,_,T),R=Math.min(y,_,T);b>.9&&R<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let v=new z,y=new z,_=new z,T=new z,b=new It,R=new It,C=new It;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),b.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),T.copy(v).add(y).add(_).divideScalar(3);let I=p(T);x(b,M+0,v,I),x(R,M+2,y,I),x(C,M+4,_,I)}}function x(v,y,_,T){T<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},cs=class n extends oo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],a=new z,c=new Yt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},er=class extends mn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ua=class extends er{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ga=new z,ih=new Oh,sh=new Oh,rh=new Oh,Na=class extends mn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),l=ga);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ih.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),sh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),rh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),sh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),rh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(ih.calc(c),sh.calc(c),rh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Id(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function R1(n,t){let e=1-n;return e*e*t}function I1(n,t){return 2*(1-n)*n*t}function P1(n,t){return n*n*t}function Wr(n,t,e,i){return R1(n,t)+I1(n,e)+P1(n,i)}function L1(n,t){let e=1-n;return e*e*e*t}function D1(n,t){let e=1-n;return 3*e*e*n*t}function U1(n,t){return 3*(1-n)*n*n*t}function N1(n,t){return n*n*n*t}function Xr(n,t,e,i,s){return L1(n,t)+D1(n,e)+U1(n,i)+N1(n,s)}var ao=class extends mn{constructor(t=new It,e=new It,i=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new It){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends mn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y),Xr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends mn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends mn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends mn{constructor(t=new It,e=new It,i=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new It){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends mn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y),Wr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Id(a,c.x,l.x,h.x,u.x),Id(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:Ua,CatmullRomCurve3:Na,CubicBezierCurve:ao,CubicBezierCurve3:Ba,EllipseCurve:er,LineCurve:co,LineCurve3:Fa,QuadraticBezierCurve:lo,QuadraticBezierCurve3:Oa,SplineCurve:ho}),za=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new dh[s.type]().fromJSON(s))}return this}},uo=class extends za{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new co(this.currentPoint.clone(),new It(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new lo(this.currentPoint.clone(),new It(t,e),new It(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ao(this.currentPoint.clone(),new It(t,e),new It(i,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ho(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new er(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nr=class extends uo{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new uo().fromJSON(s))}return this}};function B1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Rp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=V1(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return fo(r,o,e,a,c,l,0),o}function Rp(n,t,e,i,s){let r;if(s===K1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Pd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Pd(o/i|0,n[o],n[o+1],r);return r&&ir(r,r.next)&&(mo(r),r=r.next),r}function ls(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ir(e,e.next)||ve(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&q1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?O1(n,i,s,r):F1(n)){t.push(c.i,n.i,l.i),mo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=z1(ls(n),t),fo(n,t,e,i,s,r,2)):o===2&&k1(n,t,e,i,s,r):fo(ls(n),t,e,i,s,r,1);break}}}function F1(n){let t=n.prev,e=n,i=n.next;if(ve(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Vr(s,a,r,c,o,l,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function O1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ve(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),p=Math.max(h,u,f),m=ph(d,g,t,e,i),v=ph(x,p,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Vr(a,h,c,u,l,f,y.x,y.y)&&ve(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Vr(a,h,c,u,l,f,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Vr(a,h,c,u,l,f,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Vr(a,h,c,u,l,f,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function z1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ir(i,s)&&Pp(i,e,e.next,s)&&po(i,s)&&po(s,i)&&(t.push(i.i,e.i,s.i),mo(e),mo(e.next),e=n=s),e=e.next}while(e!==n);return ls(e)}function k1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&J1(o,a)){let c=Lp(o,a);o=ls(o,o.next),c=ls(c,c.next),fo(o,t,e,i,s,r,0),fo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function V1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Rp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Z1(l))}s.sort(H1);for(let r=0;r<s.length;r++)e=G1(s[r],e);return e}function H1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function G1(n,t){let e=W1(n,t);if(!e)return t;let i=Lp(e,n);return ls(i,i.next),ls(e,e.next)}function W1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ir(n,e))return e;do{if(ir(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Ip(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);po(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&X1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function X1(n,t){return ve(n.prev,n,t.prev)<0&&ve(t.next,n,n.next)<0}function q1(n,t,e,i){let s=n;do s.z===0&&(s.z=ph(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y1(s)}function Y1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function ph(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Z1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ip(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Vr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Ip(n,t,e,i,s,r,o,a)}function J1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!j1(n,t)&&(po(n,t)&&po(t,n)&&$1(n,t)&&(ve(n.prev,n,t.prev)||ve(n,t.prev,t))||ir(n,t)&&ve(n.prev,n,n.next)>0&&ve(t.prev,t,t.next)>0)}function ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ir(n,t){return n.x===t.x&&n.y===t.y}function Pp(n,t,e,i){let s=ya(ve(n,t,e)),r=ya(ve(n,t,i)),o=ya(ve(e,i,n)),a=ya(ve(e,i,t));return!!(s!==r&&o!==a||s===0&&xa(n,e,t)||r===0&&xa(n,i,t)||o===0&&xa(e,n,i)||a===0&&xa(e,t,i))}function xa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ya(n){return n>0?1:n<0?-1:0}function j1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Pp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function po(n,t){return ve(n.prev,n,n.next)<0?ve(n,t,n.next)>=0&&ve(n,n.prev,t)>=0:ve(n,t,n.prev)<0||ve(n,n.next,t)<0}function $1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Lp(n,t){let e=mh(n.i,n.x,n.y),i=mh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Pd(n,t,e,i){let s=mh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function mo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var gh=class{static triangulate(t,e,i=2){return B1(t,e,i)}},ns=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ld(t),Dd(i,t);let o=t.length;e.forEach(Ld);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Dd(i,e[c]);let a=gh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ld(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Dd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var go=class n extends le{constructor(t=new nr([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Q1,y,_=!1,T,b,R,C;m&&(y=m.getSpacedPoints(h),_=!0,f=!1,T=m.computeFrenetFrames(h,!1),b=new z,R=new z,C=new z),f||(p=0,d=0,g=0,x=0);let S=a.extractPoints(l),M=S.shape,I=S.holes;if(!ns.isClockWise(M)){M=M.reverse();for(let V=0,rt=I.length;V<rt;V++){let W=I[V];ns.isClockWise(W)&&(I[V]=W.reverse())}}function A(V){let W=10000000000000001e-36,j=V[0];for(let vt=1;vt<=V.length;vt++){let mt=vt%V.length,wt=V[mt],Bt=wt.x-j.x,At=wt.y-j.y,E=Bt*Bt+At*At,w=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(j.x),Math.abs(j.y)),Y=W*w*w;if(E<=Y){V.splice(mt,1),vt--;continue}j=wt}}A(M),I.forEach(A);let B=I.length,N=M;for(let V=0;V<B;V++){let rt=I[V];M=M.concat(rt)}function k(V,rt,W){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(rt,W)}let tt=M.length;function K(V,rt,W){let j,vt,mt,wt=V.x-rt.x,Bt=V.y-rt.y,At=W.x-V.x,E=W.y-V.y,w=wt*wt+Bt*Bt,Y=wt*E-Bt*At;if(Math.abs(Y)>Number.EPSILON){let J=Math.sqrt(w),yt=Math.sqrt(At*At+E*E),pt=rt.x-Bt/J,Ut=rt.y+wt/J,St=W.x-E/yt,Nt=W.y+At/yt,Ot=((St-pt)*E-(Nt-Ut)*At)/(wt*E-Bt*At);j=pt+wt*Ot-V.x,vt=Ut+Bt*Ot-V.y;let Mt=j*j+vt*vt;if(Mt<=2)return new It(j,vt);mt=Math.sqrt(Mt/2)}else{let J=!1;wt>Number.EPSILON?At>Number.EPSILON&&(J=!0):wt<-Number.EPSILON?At<-Number.EPSILON&&(J=!0):Math.sign(Bt)===Math.sign(E)&&(J=!0),J?(j=-Bt,vt=wt,mt=Math.sqrt(w)):(j=wt,vt=Bt,mt=Math.sqrt(w/2))}return new It(j/mt,vt/mt)}let G=[];for(let V=0,rt=N.length,W=rt-1,j=V+1;V<rt;V++,W++,j++)W===rt&&(W=0),j===rt&&(j=0),G[V]=K(N[V],N[W],N[j]);let nt=[],ut,ct=G.concat();for(let V=0,rt=B;V<rt;V++){let W=I[V];ut=[];for(let j=0,vt=W.length,mt=vt-1,wt=j+1;j<vt;j++,mt++,wt++)mt===vt&&(mt=0),wt===vt&&(wt=0),ut[j]=K(W[j],W[mt],W[wt]);nt.push(ut),ct=ct.concat(ut)}let _t;if(p===0)_t=ns.triangulateShape(N,I);else{let V=[],rt=[];for(let W=0;W<p;W++){let j=W/p,vt=d*Math.cos(j*Math.PI/2),mt=g*Math.sin(j*Math.PI/2)+x;for(let wt=0,Bt=N.length;wt<Bt;wt++){let At=k(N[wt],G[wt],mt);lt(At.x,At.y,-vt),j===0&&V.push(At)}for(let wt=0,Bt=B;wt<Bt;wt++){let At=I[wt];ut=nt[wt];let E=[];for(let w=0,Y=At.length;w<Y;w++){let J=k(At[w],ut[w],mt);lt(J.x,J.y,-vt),j===0&&E.push(J)}j===0&&rt.push(E)}}_t=ns.triangulateShape(V,rt)}let bt=_t.length,Et=g+x;for(let V=0;V<tt;V++){let rt=f?k(M[V],ct[V],Et):M[V];_?(R.copy(T.normals[0]).multiplyScalar(rt.x),b.copy(T.binormals[0]).multiplyScalar(rt.y),C.copy(y[0]).add(R).add(b),lt(C.x,C.y,C.z)):lt(rt.x,rt.y,0)}for(let V=1;V<=h;V++)for(let rt=0;rt<tt;rt++){let W=f?k(M[rt],ct[rt],Et):M[rt];_?(R.copy(T.normals[V]).multiplyScalar(W.x),b.copy(T.binormals[V]).multiplyScalar(W.y),C.copy(y[V]).add(R).add(b),lt(C.x,C.y,C.z)):lt(W.x,W.y,u/h*V)}for(let V=p-1;V>=0;V--){let rt=V/p,W=d*Math.cos(rt*Math.PI/2),j=g*Math.sin(rt*Math.PI/2)+x;for(let vt=0,mt=N.length;vt<mt;vt++){let wt=k(N[vt],G[vt],j);lt(wt.x,wt.y,u+W)}for(let vt=0,mt=I.length;vt<mt;vt++){let wt=I[vt];ut=nt[vt];for(let Bt=0,At=wt.length;Bt<At;Bt++){let E=k(wt[Bt],ut[Bt],j);_?lt(E.x,E.y+y[h-1].y,y[h-1].x+W):lt(E.x,E.y,u+W)}}}Q(),H();function Q(){let V=s.length/3;if(f){let rt=0,W=tt*rt;for(let j=0;j<bt;j++){let vt=_t[j];it(vt[2]+W,vt[1]+W,vt[0]+W)}rt=h+p*2,W=tt*rt;for(let j=0;j<bt;j++){let vt=_t[j];it(vt[0]+W,vt[1]+W,vt[2]+W)}}else{for(let rt=0;rt<bt;rt++){let W=_t[rt];it(W[2],W[1],W[0])}for(let rt=0;rt<bt;rt++){let W=_t[rt];it(W[0]+tt*h,W[1]+tt*h,W[2]+tt*h)}}i.addGroup(V,s.length/3-V,0)}function H(){let V=s.length/3,rt=0;ft(N,rt),rt+=N.length;for(let W=0,j=I.length;W<j;W++){let vt=I[W];ft(vt,rt),rt+=vt.length}i.addGroup(V,s.length/3-V,1)}function ft(V,rt){let W=V.length;for(;--W>=0;){let j=W,vt=W-1;vt<0&&(vt=V.length-1);for(let mt=0,wt=h+p*2;mt<wt;mt++){let Bt=tt*mt,At=tt*(mt+1),E=rt+j+Bt,w=rt+vt+Bt,Y=rt+vt+At,J=rt+j+At;q(E,w,Y,J)}}}function lt(V,rt,W){c.push(V),c.push(rt),c.push(W)}function it(V,rt,W){ot(V),ot(rt),ot(W);let j=s.length/3,vt=v.generateTopUV(i,s,j-3,j-2,j-1);L(vt[0]),L(vt[1]),L(vt[2])}function q(V,rt,W,j){ot(V),ot(rt),ot(j),ot(rt),ot(W),ot(j);let vt=s.length/3,mt=v.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);L(mt[0]),L(mt[1]),L(mt[3]),L(mt[1]),L(mt[2]),L(mt[3])}function ot(V){s.push(c[V*3+0]),s.push(c[V*3+1]),s.push(c[V*3+2])}function L(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return tx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dh[s.type]().fromJSON(s)),new n(i,t.options)}},Q1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new It(r,o),new It(a,c),new It(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new It(o,1-c),new It(l,1-u),new It(f,1-g),new It(x,1-m)]:[new It(a,1-c),new It(h,1-u),new It(d,1-g),new It(p,1-m)]}};function tx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xo=class n extends oo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},yo=class n extends le{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new z,f=new It,d=new z,g=new z,x=new z,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){let y=i+v*h*s,_=Math.sin(y),T=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*T,o.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),a.push(f.x,f.y);let R=c[3*b+0]*_,C=c[3*b+1],S=c[3*b+0]*T;l.push(R,C,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,T=_,b=_+t.length,R=_+t.length+1,C=_+1;r.push(T,b,C),r.push(R,C,b)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Pn=class n extends le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let y=v+l*m,_=v+l*(m+1),T=v+1+l*(m+1),b=v+1+l*m;d.push(y,_,b),d.push(_,T,b)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class n extends le{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new z,g=new It;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let m=r+p/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(i+1);for(let m=0;m<i;m++){let v=m+p,y=v,_=v+i+1,T=v+i+2,b=v+1;a.push(y,_,b),a.push(_,T,b)}}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var oi=class n extends le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let v=[],y=m/i,_=0;m===0&&o===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let b=T/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(b+_,1-y),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let y=h[m][v+1],_=h[m][v],T=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&d.push(y,_,b),(m!==i-1||c<Math.PI)&&d.push(_,T,b)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var We=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vo=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ka=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _a(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ex(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=t,a=2*e-i;break;case lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ch:o=t,c=2*i-e;break;case lh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,_=d*p-d*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+v*o[l+T]+y*o[c+T]+_*o[u+T];return r}},Ga=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Wa=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_a(e,this.TimeBufferType),this.values=_a(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_a(t.times,Array),values:_a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ha(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ex(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===va,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=wa;var Di=class extends gn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=qr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)on.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mo=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends gn{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=qr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dp=new Ja,ja=class{constructor(t){this.manager=t!==void 0?t:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},sr=class extends bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oh=new Yt,Ud=new z,Nd=new z,xh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vn,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nd),e.updateMatrixWorld(),oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var rr=class extends Kr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yh=class extends xh{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $a=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var zh="\\[\\]\\.:\\/",nx=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",ix="[^"+zh.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",kh),rx=/(WCOD+)?/.source.replace("WCOD",ix),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),cx=new RegExp("^"+sx+rx+ox+ax+"$"),lx=["material","materials","bones","map"],_h=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(t){let e=cx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=_h;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LT=new Float32Array(1);var Bd=new Yt,ar=class{constructor(t,e,i=0,s=1/0){this.ray=new Js(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bd),this}intersectObject(t,e=!0,i=[]){return vh(t,this,i,e),i.sort(Fd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)vh(t[s],this,i,e);return i.sort(Fd),i}};function Fd(n,t){return n.distance-t.distance}function vh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)vh(r[o],t,e,!0)}}function Vh(n,t,e,i){let s=hx(i);switch(e){case Rh:return n*t;case fc:return n*t/s.components*s.byteLength;case Eo:return n*t/s.components*s.byteLength;case Ph:return n*t*2/s.components*s.byteLength;case dc:return n*t*2/s.components*s.byteLength;case Ih:return n*t*3/s.components*s.byteLength;case rn:return n*t*4/s.components*s.byteLength;case pc:return n*t*4/s.components*s.byteLength;case Co:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Io:case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gc:case yc:return Math.max(n,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(n,8)*Math.max(t,8)/2;case _c:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bc:case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zc:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hx(n){switch(n){case Ln:case Th:return{byteLength:1,components:1};case cr:case Ah:case lr:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case li:case lc:case pn:return{byteLength:4,components:1};case Eh:case Ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function im(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xx(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_x=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Px=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ry=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ly=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,hy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,my=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_y=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,My=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ey=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,By=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ky=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,n_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,f_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,w_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,A_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,L_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,B_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,O_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,z_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,H_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,J_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,j_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:yx,alphahash_pars_fragment:_x,alphamap_fragment:vx,alphamap_pars_fragment:Mx,alphatest_fragment:bx,alphatest_pars_fragment:Sx,aomap_fragment:wx,aomap_pars_fragment:Tx,batching_pars_vertex:Ax,batching_vertex:Ex,begin_vertex:Cx,beginnormal_vertex:Rx,bsdfs:Ix,iridescence_fragment:Px,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Bx,color_fragment:Fx,color_pars_fragment:Ox,color_pars_vertex:zx,color_vertex:kx,common:Vx,cube_uv_reflection_fragment:Hx,defaultnormal_vertex:Gx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:Zx,colorspace_pars_fragment:Jx,envmap_fragment:jx,envmap_common_pars_fragment:$x,envmap_pars_fragment:Kx,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:hy,envmap_vertex:ty,fog_vertex:ey,fog_pars_vertex:ny,fog_fragment:iy,fog_pars_fragment:sy,gradientmap_pars_fragment:ry,lightmap_pars_fragment:oy,lights_lambert_fragment:ay,lights_lambert_pars_fragment:cy,lights_pars_begin:ly,lights_toon_fragment:uy,lights_toon_pars_fragment:fy,lights_phong_fragment:dy,lights_phong_pars_fragment:py,lights_physical_fragment:my,lights_physical_pars_fragment:gy,lights_fragment_begin:xy,lights_fragment_maps:yy,lights_fragment_end:_y,logdepthbuf_fragment:vy,logdepthbuf_pars_fragment:My,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:Sy,map_fragment:wy,map_pars_fragment:Ty,map_particle_fragment:Ay,map_particle_pars_fragment:Ey,metalnessmap_fragment:Cy,metalnessmap_pars_fragment:Ry,morphinstance_vertex:Iy,morphcolor_vertex:Py,morphnormal_vertex:Ly,morphtarget_pars_vertex:Dy,morphtarget_vertex:Uy,normal_fragment_begin:Ny,normal_fragment_maps:By,normal_pars_fragment:Fy,normal_pars_vertex:Oy,normal_vertex:zy,normalmap_pars_fragment:ky,clearcoat_normal_fragment_begin:Vy,clearcoat_normal_fragment_maps:Hy,clearcoat_pars_fragment:Gy,iridescence_pars_fragment:Wy,opaque_fragment:Xy,packing:qy,premultiplied_alpha_fragment:Yy,project_vertex:Zy,dithering_fragment:Jy,dithering_pars_fragment:jy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Qy,shadowmap_pars_vertex:t_,shadowmap_vertex:e_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:c_,tonemapping_fragment:l_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:f_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:x_,background_frag:y_,backgroundCube_vert:__,backgroundCube_frag:v_,cube_vert:M_,cube_frag:b_,depth_vert:S_,depth_frag:w_,distanceRGBA_vert:T_,distanceRGBA_frag:A_,equirect_vert:E_,equirect_frag:C_,linedashed_vert:R_,linedashed_frag:I_,meshbasic_vert:P_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:U_,meshmatcap_vert:N_,meshmatcap_frag:B_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:z_,meshphong_frag:k_,meshphysical_vert:V_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:Z_,sprite_vert:J_,sprite_frag:j_},Dt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Wn={basic:{uniforms:Xe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Xe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Xe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Xe([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Xe([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Xe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Xe([Dt.points,Dt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Xe([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Xe([Dt.common,Dt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Xe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Xe([Dt.sprite,Dt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Xe([Dt.common,Dt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Xe([Dt.lights,Dt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Wn.physical={uniforms:Xe([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Wc={r:0,b:0,g:0},ms=new He,$_=new Yt;function K_(n,t,e,i,s,r,o){let a=new zt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,T=g(y);T===null?m(a,c):T&&T.isColor&&(m(T,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===To)?(h===void 0&&(h=new Pe(new an(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ps(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ms.copy(_.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($_.makeRotationFromEuler(ms)),h.material.toneMapped=se.getTransfer(T.colorSpace)!==ue,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Pe(new Pn(2,2),new In({name:"BackgroundMaterial",uniforms:ps(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=se.getTransfer(T.colorSpace)!==ue,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(Wc,Fh(n)),i.buffers.color.setClear(Wc.r,Wc.g,Wc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:p,dispose:v}}function Q_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,I,D,A,B){let N=!1,k=u(A,D,I);r!==k&&(r=k,l(r.object)),N=d(M,A,D,B),N&&g(M,A,D,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(M,I,D,A),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,I,D){let A=D.wireframe===!0,B=i[M.id];B===void 0&&(B={},i[M.id]=B);let N=B[I.id];N===void 0&&(N={},B[I.id]=N);let k=N[A];return k===void 0&&(k=f(c()),N[A]=k),k}function f(M){let I=[],D=[],A=[];for(let B=0;B<e;B++)I[B]=0,D[B]=0,A[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:A,object:M,attributes:{},index:null}}function d(M,I,D,A){let B=r.attributes,N=I.attributes,k=0,tt=D.getAttributes();for(let K in tt)if(tt[K].location>=0){let nt=B[K],ut=N[K];if(ut===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),nt===void 0||nt.attribute!==ut||ut&&nt.data!==ut.data)return!0;k++}return r.attributesNum!==k||r.index!==A}function g(M,I,D,A){let B={},N=I.attributes,k=0,tt=D.getAttributes();for(let K in tt)if(tt[K].location>=0){let nt=N[K];nt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));let ut={};ut.attribute=nt,nt&&nt.data&&(ut.data=nt.data),B[K]=ut,k++}r.attributes=B,r.attributesNum=k,r.index=A}function x(){let M=r.newAttributes;for(let I=0,D=M.length;I<D;I++)M[I]=0}function p(M){m(M,0)}function m(M,I){let D=r.newAttributes,A=r.enabledAttributes,B=r.attributeDivisors;D[M]=1,A[M]===0&&(n.enableVertexAttribArray(M),A[M]=1),B[M]!==I&&(n.vertexAttribDivisor(M,I),B[M]=I)}function v(){let M=r.newAttributes,I=r.enabledAttributes;for(let D=0,A=I.length;D<A;D++)I[D]!==M[D]&&(n.disableVertexAttribArray(D),I[D]=0)}function y(M,I,D,A,B,N,k){k===!0?n.vertexAttribIPointer(M,I,D,B,N):n.vertexAttribPointer(M,I,D,A,B,N)}function _(M,I,D,A){x();let B=A.attributes,N=D.getAttributes(),k=I.defaultAttributeValues;for(let tt in N){let K=N[tt];if(K.location>=0){let G=B[tt];if(G===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){let nt=G.normalized,ut=G.itemSize,ct=t.get(G);if(ct===void 0)continue;let _t=ct.buffer,bt=ct.type,Et=ct.bytesPerElement,Q=bt===n.INT||bt===n.UNSIGNED_INT||G.gpuType===lc;if(G.isInterleavedBufferAttribute){let H=G.data,ft=H.stride,lt=G.offset;if(H.isInstancedInterleavedBuffer){for(let it=0;it<K.locationSize;it++)m(K.location+it,H.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let it=0;it<K.locationSize;it++)p(K.location+it);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let it=0;it<K.locationSize;it++)y(K.location+it,ut/K.locationSize,bt,nt,ft*Et,(lt+ut/K.locationSize*it)*Et,Q)}else{if(G.isInstancedBufferAttribute){for(let H=0;H<K.locationSize;H++)m(K.location+H,G.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let H=0;H<K.locationSize;H++)p(K.location+H);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let H=0;H<K.locationSize;H++)y(K.location+H,ut/K.locationSize,bt,nt,ut*Et,ut/K.locationSize*H*Et,Q)}}else if(k!==void 0){let nt=k[tt];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(K.location,nt);break;case 3:n.vertexAttrib3fv(K.location,nt);break;case 4:n.vertexAttrib4fv(K.location,nt);break;default:n.vertexAttrib1fv(K.location,nt)}}}}v()}function T(){C();for(let M in i){let I=i[M];for(let D in I){let A=I[D];for(let B in A)h(A[B].object),delete A[B];delete I[D]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let D in I){let A=I[D];for(let B in A)h(A[B].object),delete A[B];delete I[D]}delete i[M.id]}function R(M){for(let I in i){let D=i[I];if(D[M.id]===void 0)continue;let A=D[M.id];for(let B in A)h(A[B].object),delete A[B];delete D[M.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function tv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ev(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==rn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ln&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==pn&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:b}}function nv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ve,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:i,y=v*4,_=m.clippingState||null;c.value=_,_=h(g,f,y,d);for(let T=0;T!==y;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function iv(n){let t=new WeakMap;function e(o,a){return a===oc?o.mapping=us:a===ac&&(o.mapping=fs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===oc||a===ac)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ra(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var dr=4,Up=[.125,.215,.35,.446,.526,.582],ys=20,Hh=new rr,Np=new zt,Gh=null,Wh=0,Xh=0,qh=!1,xs=(1+Math.sqrt(5))/2,fr=1/xs,Bp=[new z(-xs,fr,0),new z(xs,fr,0),new z(-fr,0,xs),new z(fr,0,xs),new z(0,xs,-fr),new z(0,xs,fr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],sv=new z,Yc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=sv}=r;Gh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gh,Wh,Xh),this._renderer.xr.enabled=qh,t.scissorTest=!1,Xc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:lr,format:rn,colorSpace:rs,depthBuffer:!1},s=Fp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rv(r)),this._blurMaterial=ov(r,t,e)}return s}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,Hh)}_sceneToCubeUV(t,e,i,s,r){let c=new ke(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Np),u.toneMapping=ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new $e({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),p=new Pe(new an,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(Np),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Xc(s,_*T,y>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===us||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Xc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Hh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bp[(s-r-1)%Bp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):ys;p>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ys}`);let m=[],v=0;for(let R=0;R<ys;++R){let C=R/x,S=Math.exp(-C*C/2);m.push(S),R===0?v+=S:R<p&&(v+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let _=this._sizeLods[s],T=3*_*(s>y-dr?s-y+dr:0),b=4*(this._cubeSize-_);Xc(e,T,b,3*_,2*_),c.setRenderTarget(e),c.render(u,Hh)}};function rv(n){let t=[],e=[],i=[],s=n,r=n-dr+1+Up.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-dr?c=Up[o-n+dr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*d),y=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let b=0;b<d;b++){let R=b%3*2/3-1,C=b>2?0:-1,S=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(S,x*g*b),y.set(f,p*g*b);let M=[b,b,b,b,b,b];_.set(M,m*g*b)}let T=new le;T.setAttribute("position",new me(v,x)),T.setAttribute("uv",new me(y,p)),T.setAttribute("faceIndex",new me(_,m)),t.push(T),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Fp(n,t,e){let i=new zn(n,t,e);return i.texture.mapping=To,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ov(n,t,e){let i=new Float32Array(ys),s=new z(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Op(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function zp(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function nu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function av(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===oc||c===ac,h=c===us||c===fs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yc(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Yc(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function cv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lv(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],b=v[y+1],R=v[y+2];f.push(T,b,b,R,R,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,b=y+1,R=y+2;f.push(T,b,b,R,R,T)}}else return;let p=new(Bh(f)?$r:ri)(f,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function hv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,i,1)}function u(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v]*x[v];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function uv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fv(n,t,e){let i=new WeakMap,s=new Me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*T*4*u),R=new jr(b,_,T,u);R.type=pn,R.needsUpdate=!0;let C=y*4;for(let M=0;M<u;M++){let I=p[M],D=m[M],A=v[M],B=_*T*4*M;for(let N=0;N<I.count;N++){let k=N*C;d===!0&&(s.fromBufferAttribute(I,N),b[B+k+0]=s.x,b[B+k+1]=s.y,b[B+k+2]=s.z,b[B+k+3]=0),g===!0&&(s.fromBufferAttribute(D,N),b[B+k+4]=s.x,b[B+k+5]=s.y,b[B+k+6]=s.z,b[B+k+7]=0),x===!0&&(s.fromBufferAttribute(A,N),b[B+k+8]=s.x,b[B+k+9]=s.y,b[B+k+10]=s.z,b[B+k+11]=A.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new It(_,T)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function dv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var sm=new je,kp=new io(1,1),rm=new jr,om=new Ea,am=new Qr,Vp=[],Hp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Jc(n,t){let e=Hp[t];e===void 0&&(e=new Int32Array(t),Hp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Xp.set(i),n.uniformMatrix2fv(this.addr,!1,Xp),De(e,i)}}function _v(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Wp.set(i),n.uniformMatrix3fv(this.addr,!1,Wp),De(e,i)}}function vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Gp.set(i),n.uniformMatrix4fv(this.addr,!1,Gp),De(e,i)}}function Mv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function Tv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function Rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kp.compareFunction=Lh,r=kp):r=sm,e.setTexture2D(t||r,s)}function Iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||om,s)}function Pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||am,s)}function Lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||rm,s)}function Dv(n){switch(n){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return yv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Av;case 36295:return Ev;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Uv(n,t){n.uniform1fv(this.addr,t)}function Nv(n,t){let e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function Bv(n,t){let e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function Fv(n,t){let e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ov(n,t){let e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zv(n,t){let e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function kv(n,t){let e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Vv(n,t){n.uniform1iv(this.addr,t)}function Hv(n,t){n.uniform2iv(this.addr,t)}function Gv(n,t){n.uniform3iv(this.addr,t)}function Wv(n,t){n.uniform4iv(this.addr,t)}function Xv(n,t){n.uniform1uiv(this.addr,t)}function qv(n,t){n.uniform2uiv(this.addr,t)}function Yv(n,t){n.uniform3uiv(this.addr,t)}function Zv(n,t){n.uniform4uiv(this.addr,t)}function Jv(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sm,r[o])}function jv(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||om,r[o])}function $v(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||am,r[o])}function Kv(n,t,e){let i=this.cache,s=t.length,r=Jc(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rm,r[o])}function Qv(n){switch(n){case 5126:return Uv;case 35664:return Nv;case 35665:return Bv;case 35666:return Fv;case 35674:return Ov;case 35675:return zv;case 35676:return kv;case 5124:case 35670:return Vv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Kv}}var Zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dv(e.type)}},Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qv(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function qp(n,t){n.seq.push(t),n.map[t.id]=t}function tM(n,t,e){let i=n.name,s=i.length;for(Yh.lastIndex=0;;){let r=Yh.exec(i),o=Yh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qp(e,l===void 0?new Zh(a,n,t):new Jh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new jh(a),qp(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);tM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Yp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var eM=37297,nM=0;function iM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Zp=new $t;function sM(n){se._getMatrix(Zp,se.workingColorSpace,n);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Yr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+iM(n.getShaderSource(t),a)}else return r}function rM(n,t){let e=sM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function oM(n,t){let e;switch(t){case ap:e="Linear";break;case cp:e="Reinhard";break;case lp:e="Cineon";break;case hp:e="ACESFilmic";break;case fp:e="AgX";break;case dp:e="Neutral";break;case up:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qc=new z;function aM(){se.getLuminanceCoefficients(qc);let n=qc.x.toFixed(4),t=qc.y.toFixed(4),e=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function lM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function hM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Lo(n){return n!==""}function jp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $p(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(n){return n.replace(uM,dM)}var fM=new Map;function dM(n,t){let e=Qt[t];if(e===void 0){let i=fM.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return $h(e)}var pM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(n){return n.replace(pM,mM)}function mM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===So?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function xM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fs&&(t="ENVMAP_MODE_REFRACTION"),t}function _M(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case rc:t="ENVMAP_BLENDING_MULTIPLY";break;case rp:t="ENVMAP_BLENDING_MIX";break;case op:t="ENVMAP_BLENDING_ADD";break}return t}function vM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function MM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=gM(e),l=xM(e),h=yM(e),u=_M(e),f=vM(e),d=cM(e),g=lM(r),x=s.createProgram(),p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lo).join(`
`),m.length>0&&(m+=`
`)):(p=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),m=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ci?oM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,rM("linearToOutputTexel",e.outputColorSpace),aM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),o=$h(o),o=jp(o,e),o=$p(o,e),a=$h(a),a=jp(a,e),a=$p(a,e),o=Kp(o),a=Kp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+p+o,_=v+m+a,T=Yp(s,s.VERTEX_SHADER,y),b=Yp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",A=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(b)||"",N=D.trim(),k=A.trim(),tt=B.trim(),K=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,b);else{let nt=Jp(s,T,"vertex"),ut=Jp(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+nt+`
`+ut)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||tt==="")&&(G=!1);G&&(I.diagnostics={runnable:K,programLog:N,vertexShader:{log:k,prefix:p},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(T),s.deleteShader(b),C=new pr(s,x),S=hM(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,eM)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var bM=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qh(t),e.set(t,i)),i}},Qh=class{constructor(t){this.id=bM++,this.code=t,this.usedTimes=0}};function SM(n,t,e,i,s,r,o){let a=new js,c=new Kh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,M,I,D,A){let B=D.fog,N=A.geometry,k=S.isMeshStandardMaterial?D.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),K=tt&&tt.mapping===To?tt.image.height:null,G=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ut=nt!==void 0?nt.length:0,ct=0;N.morphAttributes.position!==void 0&&(ct=1),N.morphAttributes.normal!==void 0&&(ct=2),N.morphAttributes.color!==void 0&&(ct=3);let _t,bt,Et,Q;if(G){let qt=Wn[G];_t=qt.vertexShader,bt=qt.fragmentShader}else _t=S.vertexShader,bt=S.fragmentShader,c.update(S),Et=c.getVertexShaderID(S),Q=c.getFragmentShaderID(S);let H=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),lt=A.isInstancedMesh===!0,it=A.isBatchedMesh===!0,q=!!S.map,ot=!!S.matcap,L=!!tt,V=!!S.aoMap,rt=!!S.lightMap,W=!!S.bumpMap,j=!!S.normalMap,vt=!!S.displacementMap,mt=!!S.emissiveMap,wt=!!S.metalnessMap,Bt=!!S.roughnessMap,At=S.anisotropy>0,E=S.clearcoat>0,w=S.dispersion>0,Y=S.iridescence>0,J=S.sheen>0,yt=S.transmission>0,pt=At&&!!S.anisotropyMap,Ut=E&&!!S.clearcoatMap,St=E&&!!S.clearcoatNormalMap,Nt=E&&!!S.clearcoatRoughnessMap,Ot=Y&&!!S.iridescenceMap,Mt=Y&&!!S.iridescenceThicknessMap,Ct=J&&!!S.sheenColorMap,Vt=J&&!!S.sheenRoughnessMap,st=!!S.specularMap,xt=!!S.specularColorMap,Rt=!!S.specularIntensityMap,U=yt&&!!S.transmissionMap,F=yt&&!!S.thicknessMap,Z=!!S.gradientMap,at=!!S.alphaMap,X=S.alphaTest>0,O=!!S.alphaHash,gt=!!S.extensions,Pt=ci;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Pt=n.toneMapping);let te={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:_t,fragmentShader:bt,defines:S.defines,customVertexShaderID:Et,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:it,batchingColor:it&&A._colorsTexture!==null,instancing:lt,instancingColor:lt&&A.instanceColor!==null,instancingMorph:lt&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:rs,alphaToCoverage:!!S.alphaToCoverage,map:q,matcap:ot,envMap:L,envMapMode:L&&tt.mapping,envMapCubeUVHeight:K,aoMap:V,lightMap:rt,bumpMap:W,normalMap:j,displacementMap:f&&vt,emissiveMap:mt,normalMapObjectSpace:j&&S.normalMapType===xp,normalMapTangentSpace:j&&S.normalMapType===Gc,metalnessMap:wt,roughnessMap:Bt,anisotropy:At,anisotropyMap:pt,clearcoat:E,clearcoatMap:Ut,clearcoatNormalMap:St,clearcoatRoughnessMap:Nt,dispersion:w,iridescence:Y,iridescenceMap:Ot,iridescenceThicknessMap:Mt,sheen:J,sheenColorMap:Ct,sheenRoughnessMap:Vt,specularMap:st,specularColorMap:xt,specularIntensityMap:Rt,transmission:yt,transmissionMap:U,thicknessMap:F,gradientMap:Z,opaque:S.transparent===!1&&S.blending===is&&S.alphaToCoverage===!1,alphaMap:at,alphaTest:X,alphaHash:O,combine:S.combine,mapUv:q&&x(S.map.channel),aoMapUv:V&&x(S.aoMap.channel),lightMapUv:rt&&x(S.lightMap.channel),bumpMapUv:W&&x(S.bumpMap.channel),normalMapUv:j&&x(S.normalMap.channel),displacementMapUv:vt&&x(S.displacementMap.channel),emissiveMapUv:mt&&x(S.emissiveMap.channel),metalnessMapUv:wt&&x(S.metalnessMap.channel),roughnessMapUv:Bt&&x(S.roughnessMap.channel),anisotropyMapUv:pt&&x(S.anisotropyMap.channel),clearcoatMapUv:Ut&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:St&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(S.sheenRoughnessMap.channel),specularMapUv:st&&x(S.specularMap.channel),specularColorMapUv:xt&&x(S.specularColorMap.channel),specularIntensityMapUv:Rt&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:F&&x(S.thicknessMap.channel),alphaMapUv:at&&x(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(j||At),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(q||at),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:A.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:q&&S.map.isVideoTexture===!0&&se.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:mt&&S.emissiveMap.isVideoTexture===!0&&se.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Gn,flipSided:S.side===Ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:gt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&S.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],I;if(M){let D=Wn[M];I=Cp.clone(D.uniforms)}else I=S.uniforms;return I}function T(S,M){let I;for(let D=0,A=h.length;D<A;D++){let B=h[D];if(B.cacheKey===M){I=B,++I.usedTimes;break}}return I===void 0&&(I=new MM(n,M,S,r),h.push(I)),I}function b(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:C}}function wM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function TM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function tm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function em(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||TM),i.length>1&&i.sort(f||tm),s.length>1&&s.sort(f||tm)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function AM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new em,n.set(i,[o])):s>=r.length?(o=new em,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function EM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new zt};break;case"SpotLight":e={position:new z,direction:new z,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function CM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var RM=0;function IM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function PM(n){let t=new EM,e=CM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new Yt,o=new Yt;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,y=0,_=0,T=0,b=0,R=0;l.sort(IM);for(let S=0,M=l.length;S<M;S++){let I=l[S],D=I.color,A=I.intensity,B=I.distance,N=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*A,u+=D.g*A,f+=D.b*A;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],A);R++}else if(I.isDirectionalLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,K=e.get(I);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=I.shadow.matrix,v++}i.directional[d]=k,d++}else if(I.isSpotLight){let k=t.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(D).multiplyScalar(A),k.distance=B,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[x]=k;let tt=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,tt.updateMatrices(I),I.castShadow&&b++),i.spotLightMatrix[x]=tt.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=N,_++}x++}else if(I.isRectAreaLight){let k=t.get(I);k.color.copy(D).multiplyScalar(A),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=k,p++}else if(I.isPointLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let tt=I.shadow,K=e.get(I);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,K.shadowCameraNear=tt.camera.near,K.shadowCameraFar=tt.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=k,g++}else if(I.isHemisphereLight){let k=t.get(I);k.skyColor.copy(I.color).multiplyScalar(A),k.groundColor.copy(I.groundColor).multiplyScalar(A),i.hemi[m]=k,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=R,i.version=RM++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let y=l[m];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function nm(n){let t=new PM(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function LM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nm(n),t.set(s,[a])):r>=o.length?(a=new nm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function NM(n,t,e){let i=new Vn,s=new It,r=new It,o=new Me,a=new ka({depthPacking:gp}),c=new Va,l={},h=e.maxTextureSize,u={[ii]:Ke,[Ke]:ii,[Gn]:Gn},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:DM,fragmentShader:UM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let m=this.type;this.render=function(b,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let A=m!==Hn&&this.type===Hn,B=m===Hn&&this.type!==Hn;for(let N=0,k=b.length;N<k;N++){let tt=b[N],K=tt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let G=K.getFrameExtents();if(s.multiply(G),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,K.mapSize.y=r.y)),K.map===null||A===!0||B===!0){let ut=this.type!==Hn?{minFilter:sn,magFilter:sn}:{};K.map!==null&&K.map.dispose(),K.map=new zn(s.x,s.y,ut),K.map.texture.name=tt.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let nt=K.getViewportCount();for(let ut=0;ut<nt;ut++){let ct=K.getViewport(ut);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),D.viewport(o),K.updateMatrices(tt,ut),i=K.getFrustum(),_(R,C,K.camera,tt,this.type)}K.isPointLightShadow!==!0&&this.type===Hn&&v(K,C),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(S,M,I)};function v(b,R){let C=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new zn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,C,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,C,d,x,null)}function y(b,R,C,S){let M=null,I=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=M.uuid,A=R.uuid,B=l[D];B===void 0&&(B={},l[D]=B);let N=B[A];N===void 0&&(N=M.clone(),B[A]=N,R.addEventListener("dispose",T)),M=N}if(M.visible=R.visible,M.wireframe=R.wireframe,S===Hn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=n.properties.get(M);D.light=C}return M}function _(b,R,C,S,M){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Hn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let A=t.update(b),B=b.material;if(Array.isArray(B)){let N=A.groups;for(let k=0,tt=N.length;k<tt;k++){let K=N[k],G=B[K.materialIndex];if(G&&G.visible){let nt=y(b,G,S,M);b.onBeforeShadow(n,b,R,C,A,nt,K),n.renderBufferDirect(C,null,A,nt,b,K),b.onAfterShadow(n,b,R,C,A,nt,K)}}}else if(B.visible){let N=y(b,B,S,M);b.onBeforeShadow(n,b,R,C,A,N,null),n.renderBufferDirect(C,null,A,N,b,null),b.onAfterShadow(n,b,R,C,A,N,null)}}let D=b.children;for(let A=0,B=D.length;A<B;A++)_(D[A],R,C,S,M)}function T(b){b.target.removeEventListener("dispose",T);for(let C in l){let S=l[C],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var BM={[Ka]:Qa,[tc]:ic,[ec]:sc,[ss]:nc,[Qa]:Ka,[ic]:tc,[sc]:ec,[nc]:ss};function FM(n,t){function e(){let U=!1,F=new Me,Z=null,at=new Me(0,0,0,0);return{setMask:function(X){Z!==X&&!U&&(n.colorMask(X,X,X,X),Z=X)},setLocked:function(X){U=X},setClear:function(X,O,gt,Pt,te){te===!0&&(X*=Pt,O*=Pt,gt*=Pt),F.set(X,O,gt,Pt),at.equals(F)===!1&&(n.clearColor(X,O,gt,Pt),at.copy(F))},reset:function(){U=!1,Z=null,at.set(-1,0,0,0)}}}function i(){let U=!1,F=!1,Z=null,at=null,X=null;return{setReversed:function(O){if(F!==O){let gt=t.get("EXT_clip_control");O?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),F=O;let Pt=X;X=null,this.setClear(Pt)}},getReversed:function(){return F},setTest:function(O){O?H(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(O){Z!==O&&!U&&(n.depthMask(O),Z=O)},setFunc:function(O){if(F&&(O=BM[O]),at!==O){switch(O){case Ka:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case tc:n.depthFunc(n.LESS);break;case ss:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case nc:n.depthFunc(n.GEQUAL);break;case ic:n.depthFunc(n.GREATER);break;case sc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=O}},setLocked:function(O){U=O},setClear:function(O){X!==O&&(F&&(O=1-O),n.clearDepth(O),X=O)},reset:function(){U=!1,Z=null,at=null,X=null,F=!1}}}function s(){let U=!1,F=null,Z=null,at=null,X=null,O=null,gt=null,Pt=null,te=null;return{setTest:function(qt){U||(qt?H(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(qt){F!==qt&&!U&&(n.stencilMask(qt),F=qt)},setFunc:function(qt,ce,Ne){(Z!==qt||at!==ce||X!==Ne)&&(n.stencilFunc(qt,ce,Ne),Z=qt,at=ce,X=Ne)},setOp:function(qt,ce,Ne){(O!==qt||gt!==ce||Pt!==Ne)&&(n.stencilOp(qt,ce,Ne),O=qt,gt=ce,Pt=Ne)},setLocked:function(qt){U=qt},setClear:function(qt){te!==qt&&(n.clearStencil(qt),te=qt)},reset:function(){U=!1,F=null,Z=null,at=null,X=null,O=null,gt=null,Pt=null,te=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,T=null,b=null,R=new zt(0,0,0),C=0,S=!1,M=null,I=null,D=null,A=null,B=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,tt=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=tt>=1):K.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=tt>=2);let G=null,nt={},ut=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),_t=new Me().fromArray(ut),bt=new Me().fromArray(ct);function Et(U,F,Z,at){let X=new Uint8Array(4),O=n.createTexture();n.bindTexture(U,O),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<Z;gt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(F,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,X):n.texImage2D(F+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,X);return O}let Q={};Q[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(ss),W(!1),j(Mh),H(n.CULL_FACE),V(ai);function H(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ft(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function lt(U,F){return u[U]!==F?(n.bindFramebuffer(U,F),u[U]=F,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=F),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=F),!0):!1}function it(U,F){let Z=d,at=!1;if(U){Z=f.get(F),Z===void 0&&(Z=[],f.set(F,Z));let X=U.textures;if(Z.length!==X.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let O=0,gt=X.length;O<gt;O++)Z[O]=n.COLOR_ATTACHMENT0+O;Z.length=X.length,at=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,at=!0);at&&n.drawBuffers(Z)}function q(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let ot={[Li]:n.FUNC_ADD,[Hd]:n.FUNC_SUBTRACT,[Gd]:n.FUNC_REVERSE_SUBTRACT};ot[Wd]=n.MIN,ot[Xd]=n.MAX;let L={[qd]:n.ZERO,[Yd]:n.ONE,[Zd]:n.SRC_COLOR,[Ma]:n.SRC_ALPHA,[tp]:n.SRC_ALPHA_SATURATE,[Kd]:n.DST_COLOR,[jd]:n.DST_ALPHA,[Jd]:n.ONE_MINUS_SRC_COLOR,[ba]:n.ONE_MINUS_SRC_ALPHA,[Qd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[ep]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[sp]:n.ONE_MINUS_CONSTANT_ALPHA};function V(U,F,Z,at,X,O,gt,Pt,te,qt){if(U===ai){x===!0&&(ft(n.BLEND),x=!1);return}if(x===!1&&(H(n.BLEND),x=!0),U!==Vd){if(U!==p||qt!==S){if((m!==Li||_!==Li)&&(n.blendEquation(n.FUNC_ADD),m=Li,_=Li),qt)switch(U){case is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFunc(n.ONE,n.ONE);break;case bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,T=null,b=null,R.set(0,0,0),C=0,p=U,S=qt}return}X=X||F,O=O||Z,gt=gt||at,(F!==m||X!==_)&&(n.blendEquationSeparate(ot[F],ot[X]),m=F,_=X),(Z!==v||at!==y||O!==T||gt!==b)&&(n.blendFuncSeparate(L[Z],L[at],L[O],L[gt]),v=Z,y=at,T=O,b=gt),(Pt.equals(R)===!1||te!==C)&&(n.blendColor(Pt.r,Pt.g,Pt.b,te),R.copy(Pt),C=te),p=U,S=!1}function rt(U,F){U.side===Gn?ft(n.CULL_FACE):H(n.CULL_FACE);let Z=U.side===Ke;F&&(Z=!Z),W(Z),U.blending===is&&U.transparent===!1?V(ai):V(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let at=U.stencilWrite;a.setTest(at),at&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function W(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function j(U){U!==Od?(H(n.CULL_FACE),U!==I&&(U===Mh?n.cullFace(n.BACK):U===zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),I=U}function vt(U){U!==D&&(k&&n.lineWidth(U),D=U)}function mt(U,F,Z){U?(H(n.POLYGON_OFFSET_FILL),(A!==F||B!==Z)&&(n.polygonOffset(F,Z),A=F,B=Z)):ft(n.POLYGON_OFFSET_FILL)}function wt(U){U?H(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Bt(U){U===void 0&&(U=n.TEXTURE0+N-1),G!==U&&(n.activeTexture(U),G=U)}function At(U,F,Z){Z===void 0&&(G===null?Z=n.TEXTURE0+N-1:Z=G);let at=nt[Z];at===void 0&&(at={type:void 0,texture:void 0},nt[Z]=at),(at.type!==U||at.texture!==F)&&(G!==Z&&(n.activeTexture(Z),G=Z),n.bindTexture(U,F||Q[U]),at.type=U,at.texture=F)}function E(){let U=nt[G];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(U){_t.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),_t.copy(U))}function Vt(U){bt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),bt.copy(U))}function st(U,F){let Z=l.get(F);Z===void 0&&(Z=new WeakMap,l.set(F,Z));let at=Z.get(U);at===void 0&&(at=n.getUniformBlockIndex(F,U.name),Z.set(U,at))}function xt(U,F){let at=l.get(F).get(U);c.get(F)!==at&&(n.uniformBlockBinding(F,at,U.__bindingPointIndex),c.set(F,at))}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},G=null,nt={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,T=null,b=null,R=new zt(0,0,0),C=0,S=!1,M=null,I=null,D=null,A=null,B=null,_t.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:ft,bindFramebuffer:lt,drawBuffers:it,useProgram:q,setBlending:V,setMaterial:rt,setFlipSided:W,setCullFace:j,setLineWidth:vt,setPolygonOffset:mt,setScissorTest:wt,activeTexture:Bt,bindTexture:At,unbindTexture:E,compressedTexImage2D:w,compressedTexImage3D:Y,texImage2D:Ot,texImage3D:Mt,updateUBOMapping:st,uniformBlockBinding:xt,texStorage2D:St,texStorage3D:Nt,texSubImage2D:J,texSubImage3D:yt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Ut,scissor:Ct,viewport:Vt,reset:Rt}}function OM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function g(E,w){return d?new OffscreenCanvas(E,w):Jr("canvas")}function x(E,w,Y){let J=1,yt=At(E);if((yt.width>Y||yt.height>Y)&&(J=Y/Math.max(yt.width,yt.height)),J<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let pt=Math.floor(J*yt.width),Ut=Math.floor(J*yt.height);u===void 0&&(u=g(pt,Ut));let St=w?g(pt,Ut):u;return St.width=pt,St.height=Ut,St.getContext("2d").drawImage(E,0,0,pt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+pt+"x"+Ut+")."),St}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),E;return E}function p(E){return E.generateMipmaps}function m(E){n.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,w,Y,J,yt=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pt=w;if(w===n.RED&&(Y===n.FLOAT&&(pt=n.R32F),Y===n.HALF_FLOAT&&(pt=n.R16F),Y===n.UNSIGNED_BYTE&&(pt=n.R8)),w===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(pt=n.R8UI),Y===n.UNSIGNED_SHORT&&(pt=n.R16UI),Y===n.UNSIGNED_INT&&(pt=n.R32UI),Y===n.BYTE&&(pt=n.R8I),Y===n.SHORT&&(pt=n.R16I),Y===n.INT&&(pt=n.R32I)),w===n.RG&&(Y===n.FLOAT&&(pt=n.RG32F),Y===n.HALF_FLOAT&&(pt=n.RG16F),Y===n.UNSIGNED_BYTE&&(pt=n.RG8)),w===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(pt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(pt=n.RG16UI),Y===n.UNSIGNED_INT&&(pt=n.RG32UI),Y===n.BYTE&&(pt=n.RG8I),Y===n.SHORT&&(pt=n.RG16I),Y===n.INT&&(pt=n.RG32I)),w===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),Y===n.UNSIGNED_INT&&(pt=n.RGB32UI),Y===n.BYTE&&(pt=n.RGB8I),Y===n.SHORT&&(pt=n.RGB16I),Y===n.INT&&(pt=n.RGB32I)),w===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(pt=n.RGBA32UI),Y===n.BYTE&&(pt=n.RGBA8I),Y===n.SHORT&&(pt=n.RGBA16I),Y===n.INT&&(pt=n.RGBA32I)),w===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),w===n.RGBA){let Ut=yt?Yr:se.getTransfer(J);Y===n.FLOAT&&(pt=n.RGBA32F),Y===n.HALF_FLOAT&&(pt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(pt=Ut===ue?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function _(E,w){let Y;return E?w===null||w===li||w===hr?Y=n.DEPTH24_STENCIL8:w===pn?Y=n.DEPTH32F_STENCIL8:w===cr&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===li||w===hr?Y=n.DEPTH_COMPONENT24:w===pn?Y=n.DEPTH_COMPONENT32F:w===cr&&(Y=n.DEPTH_COMPONENT16),Y}function T(E,w){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==sn&&E.minFilter!==dn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function b(E){let w=E.target;w.removeEventListener("dispose",b),C(w),w.isVideoTexture&&h.delete(w)}function R(E){let w=E.target;w.removeEventListener("dispose",R),M(w)}function C(E){let w=i.get(E);if(w.__webglInit===void 0)return;let Y=E.source,J=f.get(Y);if(J){let yt=J[w.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&S(E),Object.keys(J).length===0&&f.delete(Y)}i.remove(E)}function S(E){let w=i.get(E);n.deleteTexture(w.__webglTexture);let Y=E.source,J=f.get(Y);delete J[w.__cacheKey],o.memory.textures--}function M(E){let w=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let yt=0;yt<w.__webglFramebuffer[J].length;yt++)n.deleteFramebuffer(w.__webglFramebuffer[J][yt]);else n.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)n.deleteFramebuffer(w.__webglFramebuffer[J]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=E.textures;for(let J=0,yt=Y.length;J<yt;J++){let pt=i.get(Y[J]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),i.remove(Y[J])}i.remove(E)}let I=0;function D(){I=0}function A(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function B(E){let w=[];return w.push(E.wrapS),w.push(E.wrapT),w.push(E.wrapR||0),w.push(E.magFilter),w.push(E.minFilter),w.push(E.anisotropy),w.push(E.internalFormat),w.push(E.format),w.push(E.type),w.push(E.generateMipmaps),w.push(E.premultiplyAlpha),w.push(E.flipY),w.push(E.unpackAlignment),w.push(E.colorSpace),w.join()}function N(E,w){let Y=i.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&Y.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Y,E,w);return}}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+w)}function k(E,w){let Y=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){Q(Y,E,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+w)}function tt(E,w){let Y=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){Q(Y,E,w);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+w)}function K(E,w){let Y=i.get(E);if(E.version>0&&Y.__version!==E.version){H(Y,E,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+w)}let G={[Sa]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Ws]:n.MIRRORED_REPEAT},nt={[sn]:n.NEAREST,[pp]:n.NEAREST_MIPMAP_NEAREST,[Ao]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[cc]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},ut={[yp]:n.NEVER,[wp]:n.ALWAYS,[_p]:n.LESS,[Lh]:n.LEQUAL,[vp]:n.EQUAL,[Sp]:n.GEQUAL,[Mp]:n.GREATER,[bp]:n.NOTEQUAL};function ct(E,w){if(w.type===pn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===dn||w.magFilter===cc||w.magFilter===Ao||w.magFilter===Ni||w.minFilter===dn||w.minFilter===cc||w.minFilter===Ao||w.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,G[w.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,G[w.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,G[w.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,nt[w.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==Ao&&w.minFilter!==Ni||w.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function _t(E,w){let Y=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",b));let J=w.source,yt=f.get(J);yt===void 0&&(yt={},f.set(J,yt));let pt=B(w);if(pt!==E.__cacheKey){yt[pt]===void 0&&(yt[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),yt[pt].usedTimes++;let Ut=yt[E.__cacheKey];Ut!==void 0&&(yt[E.__cacheKey].usedTimes--,Ut.usedTimes===0&&S(w)),E.__cacheKey=pt,E.__webglTexture=yt[pt].texture}return Y}function bt(E,w,Y){return Math.floor(Math.floor(E/Y)/w)}function Et(E,w,Y,J){let pt=E.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Y,J,w.data);else{pt.sort((Mt,Ct)=>Mt.start-Ct.start);let Ut=0;for(let Mt=1;Mt<pt.length;Mt++){let Ct=pt[Ut],Vt=pt[Mt],st=Ct.start+Ct.count,xt=bt(Vt.start,w.width,4),Rt=bt(Ct.start,w.width,4);Vt.start<=st+1&&xt===Rt&&bt(Vt.start+Vt.count-1,w.width,4)===xt?Ct.count=Math.max(Ct.count,Vt.start+Vt.count-Ct.start):(++Ut,pt[Ut]=Vt)}pt.length=Ut+1;let St=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Mt=0,Ct=pt.length;Mt<Ct;Mt++){let Vt=pt[Mt],st=Math.floor(Vt.start/4),xt=Math.ceil(Vt.count/4),Rt=st%w.width,U=Math.floor(st/w.width),F=xt,Z=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Rt,U,F,Z,Y,J,w.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,St),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function Q(E,w,Y){let J=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=n.TEXTURE_3D);let yt=_t(E,w),pt=w.source;e.bindTexture(J,E.__webglTexture,n.TEXTURE0+Y);let Ut=i.get(pt);if(pt.version!==Ut.__version||yt===!0){e.activeTexture(n.TEXTURE0+Y);let St=se.getPrimaries(se.workingColorSpace),Nt=w.colorSpace===hi?null:se.getPrimaries(w.colorSpace),Ot=w.colorSpace===hi||St===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Mt=x(w.image,!1,s.maxTextureSize);Mt=Bt(w,Mt);let Ct=r.convert(w.format,w.colorSpace),Vt=r.convert(w.type),st=y(w.internalFormat,Ct,Vt,w.colorSpace,w.isVideoTexture);ct(J,w);let xt,Rt=w.mipmaps,U=w.isVideoTexture!==!0,F=Ut.__version===void 0||yt===!0,Z=pt.dataReady,at=T(w,Mt);if(w.isDepthTexture)st=_(w.format===ur,w.type),F&&(U?e.texStorage2D(n.TEXTURE_2D,1,st,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,st,Mt.width,Mt.height,0,Ct,Vt,null));else if(w.isDataTexture)if(Rt.length>0){U&&F&&e.texStorage2D(n.TEXTURE_2D,at,st,Rt[0].width,Rt[0].height);for(let X=0,O=Rt.length;X<O;X++)xt=Rt[X],U?Z&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,Ct,Vt,xt.data):e.texImage2D(n.TEXTURE_2D,X,st,xt.width,xt.height,0,Ct,Vt,xt.data);w.generateMipmaps=!1}else U?(F&&e.texStorage2D(n.TEXTURE_2D,at,st,Mt.width,Mt.height),Z&&Et(w,Mt,Ct,Vt)):e.texImage2D(n.TEXTURE_2D,0,st,Mt.width,Mt.height,0,Ct,Vt,Mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&F&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,st,Rt[0].width,Rt[0].height,Mt.depth);for(let X=0,O=Rt.length;X<O;X++)if(xt=Rt[X],w.format!==rn)if(Ct!==null)if(U){if(Z)if(w.layerUpdates.size>0){let gt=Vh(xt.width,xt.height,w.format,w.type);for(let Pt of w.layerUpdates){let te=xt.data.subarray(Pt*gt/xt.data.BYTES_PER_ELEMENT,(Pt+1)*gt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,Pt,xt.width,xt.height,1,Ct,te)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,Mt.depth,Ct,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,st,xt.width,xt.height,Mt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,Mt.depth,Ct,Vt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,st,xt.width,xt.height,Mt.depth,0,Ct,Vt,xt.data)}else{U&&F&&e.texStorage2D(n.TEXTURE_2D,at,st,Rt[0].width,Rt[0].height);for(let X=0,O=Rt.length;X<O;X++)xt=Rt[X],w.format!==rn?Ct!==null?U?Z&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,Ct,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,st,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Z&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,Ct,Vt,xt.data):e.texImage2D(n.TEXTURE_2D,X,st,xt.width,xt.height,0,Ct,Vt,xt.data)}else if(w.isDataArrayTexture)if(U){if(F&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,st,Mt.width,Mt.height,Mt.depth),Z)if(w.layerUpdates.size>0){let X=Vh(Mt.width,Mt.height,w.format,w.type);for(let O of w.layerUpdates){let gt=Mt.data.subarray(O*X/Mt.data.BYTES_PER_ELEMENT,(O+1)*X/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,O,Mt.width,Mt.height,1,Ct,Vt,gt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ct,Vt,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,Mt.width,Mt.height,Mt.depth,0,Ct,Vt,Mt.data);else if(w.isData3DTexture)U?(F&&e.texStorage3D(n.TEXTURE_3D,at,st,Mt.width,Mt.height,Mt.depth),Z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ct,Vt,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,st,Mt.width,Mt.height,Mt.depth,0,Ct,Vt,Mt.data);else if(w.isFramebufferTexture){if(F)if(U)e.texStorage2D(n.TEXTURE_2D,at,st,Mt.width,Mt.height);else{let X=Mt.width,O=Mt.height;for(let gt=0;gt<at;gt++)e.texImage2D(n.TEXTURE_2D,gt,st,X,O,0,Ct,Vt,null),X>>=1,O>>=1}}else if(Rt.length>0){if(U&&F){let X=At(Rt[0]);e.texStorage2D(n.TEXTURE_2D,at,st,X.width,X.height)}for(let X=0,O=Rt.length;X<O;X++)xt=Rt[X],U?Z&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Ct,Vt,xt):e.texImage2D(n.TEXTURE_2D,X,st,Ct,Vt,xt);w.generateMipmaps=!1}else if(U){if(F){let X=At(Mt);e.texStorage2D(n.TEXTURE_2D,at,st,X.width,X.height)}Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Vt,Mt)}else e.texImage2D(n.TEXTURE_2D,0,st,Ct,Vt,Mt);p(w)&&m(J),Ut.__version=pt.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function H(E,w,Y){if(w.image.length!==6)return;let J=_t(E,w),yt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+Y);let pt=i.get(yt);if(yt.version!==pt.__version||J===!0){e.activeTexture(n.TEXTURE0+Y);let Ut=se.getPrimaries(se.workingColorSpace),St=w.colorSpace===hi?null:se.getPrimaries(w.colorSpace),Nt=w.colorSpace===hi||Ut===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Ot=w.isCompressedTexture||w.image[0].isCompressedTexture,Mt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let O=0;O<6;O++)!Ot&&!Mt?Ct[O]=x(w.image[O],!0,s.maxCubemapSize):Ct[O]=Mt?w.image[O].image:w.image[O],Ct[O]=Bt(w,Ct[O]);let Vt=Ct[0],st=r.convert(w.format,w.colorSpace),xt=r.convert(w.type),Rt=y(w.internalFormat,st,xt,w.colorSpace),U=w.isVideoTexture!==!0,F=pt.__version===void 0||J===!0,Z=yt.dataReady,at=T(w,Vt);ct(n.TEXTURE_CUBE_MAP,w);let X;if(Ot){U&&F&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Rt,Vt.width,Vt.height);for(let O=0;O<6;O++){X=Ct[O].mipmaps;for(let gt=0;gt<X.length;gt++){let Pt=X[gt];w.format!==rn?st!==null?U?Z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt,0,0,Pt.width,Pt.height,st,Pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt,Rt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt,0,0,Pt.width,Pt.height,st,xt,Pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt,Rt,Pt.width,Pt.height,0,st,xt,Pt.data)}}}else{if(X=w.mipmaps,U&&F){X.length>0&&at++;let O=At(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Rt,O.width,O.height)}for(let O=0;O<6;O++)if(Mt){U?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Ct[O].width,Ct[O].height,st,xt,Ct[O].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Rt,Ct[O].width,Ct[O].height,0,st,xt,Ct[O].data);for(let gt=0;gt<X.length;gt++){let te=X[gt].image[O].image;U?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt+1,0,0,te.width,te.height,st,xt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt+1,Rt,te.width,te.height,0,st,xt,te.data)}}else{U?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,st,xt,Ct[O]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Rt,st,xt,Ct[O]);for(let gt=0;gt<X.length;gt++){let Pt=X[gt];U?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt+1,0,0,st,xt,Pt.image[O]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt+1,Rt,st,xt,Pt.image[O])}}}p(w)&&m(n.TEXTURE_CUBE_MAP),pt.__version=yt.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function ft(E,w,Y,J,yt,pt){let Ut=r.convert(Y.format,Y.colorSpace),St=r.convert(Y.type),Nt=y(Y.internalFormat,Ut,St,Y.colorSpace),Ot=i.get(w),Mt=i.get(Y);if(Mt.__renderTarget=w,!Ot.__hasExternalTextures){let Ct=Math.max(1,w.width>>pt),Vt=Math.max(1,w.height>>pt);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,pt,Nt,Ct,Vt,w.depth,0,Ut,St,null):e.texImage2D(yt,pt,Nt,Ct,Vt,0,Ut,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),mt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,yt,Mt.__webglTexture,0,vt(w)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,yt,Mt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(E,w,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,E),w.depthBuffer){let J=w.depthTexture,yt=J&&J.isDepthTexture?J.type:null,pt=_(w.stencilBuffer,yt),Ut=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=vt(w);mt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,pt,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,pt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,E)}else{let J=w.textures;for(let yt=0;yt<J.length;yt++){let pt=J[yt],Ut=r.convert(pt.format,pt.colorSpace),St=r.convert(pt.type),Nt=y(pt.internalFormat,Ut,St,pt.colorSpace),Ot=vt(w);Y&&mt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,Nt,w.width,w.height):mt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,Nt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let yt=J.__webglTexture,pt=vt(w);if(w.depthTexture.format===Xs)mt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,yt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,yt,0);else if(w.depthTexture.format===ur)mt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,yt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function q(E){let w=i.get(E),Y=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let yt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",yt)};J.addEventListener("dispose",yt),w.__depthDisposeCallback=yt}w.__boundDepthTexture=J}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let J=E.texture.mipmaps;J&&J.length>0?it(w.__webglFramebuffer[0],E):it(w.__webglFramebuffer,E)}else if(Y){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=n.createRenderbuffer(),lt(w.__webglDepthbuffer[J],E,!1);else{let yt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,pt)}}else{let J=E.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),lt(w.__webglDepthbuffer,E,!1);else{let yt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,pt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(E,w,Y){let J=i.get(E);w!==void 0&&ft(J.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&q(E)}function L(E){let w=E.texture,Y=i.get(E),J=i.get(w);E.addEventListener("dispose",R);let yt=E.textures,pt=E.isWebGLCubeRenderTarget===!0,Ut=yt.length>1;if(Ut||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=w.version,o.memory.textures++),pt){Y.__webglFramebuffer=[];for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[St]=[];for(let Nt=0;Nt<w.mipmaps.length;Nt++)Y.__webglFramebuffer[St][Nt]=n.createFramebuffer()}else Y.__webglFramebuffer[St]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let St=0;St<w.mipmaps.length;St++)Y.__webglFramebuffer[St]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let St=0,Nt=yt.length;St<Nt;St++){let Ot=i.get(yt[St]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&mt(E)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let St=0;St<yt.length;St++){let Nt=yt[St];Y.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[St]);let Ot=r.convert(Nt.format,Nt.colorSpace),Mt=r.convert(Nt.type),Ct=y(Nt.internalFormat,Ot,Mt,Nt.colorSpace,E.isXRRenderTarget===!0),Vt=vt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Ct,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Y.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(Y.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ct(n.TEXTURE_CUBE_MAP,w);for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)ft(Y.__webglFramebuffer[St][Nt],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt);else ft(Y.__webglFramebuffer[St],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);p(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let St=0,Nt=yt.length;St<Nt;St++){let Ot=yt[St],Mt=i.get(Ot),Ct=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ct=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,Mt.__webglTexture),ct(Ct,Ot),ft(Y.__webglFramebuffer,E,Ot,n.COLOR_ATTACHMENT0+St,Ct,0),p(Ot)&&m(Ct)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(St=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,J.__webglTexture),ct(St,w),w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)ft(Y.__webglFramebuffer[Nt],E,w,n.COLOR_ATTACHMENT0,St,Nt);else ft(Y.__webglFramebuffer,E,w,n.COLOR_ATTACHMENT0,St,0);p(w)&&m(St),e.unbindTexture()}E.depthBuffer&&q(E)}function V(E){let w=E.textures;for(let Y=0,J=w.length;Y<J;Y++){let yt=w[Y];if(p(yt)){let pt=v(E),Ut=i.get(yt).__webglTexture;e.bindTexture(pt,Ut),m(pt),e.unbindTexture()}}}let rt=[],W=[];function j(E){if(E.samples>0){if(mt(E)===!1){let w=E.textures,Y=E.width,J=E.height,yt=n.COLOR_BUFFER_BIT,pt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(E),St=w.length>1;if(St)for(let Ot=0;Ot<w.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let Nt=E.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);let Mt=i.get(w[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Mt,0)}n.blitFramebuffer(0,0,Y,J,0,0,Y,J,yt,n.NEAREST),c===!0&&(rt.length=0,W.length=0,rt.push(n.COLOR_ATTACHMENT0+Ot),E.depthBuffer&&E.resolveDepthBuffer===!1&&(rt.push(pt),W.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Ot=0;Ot<w.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);let Mt=i.get(w[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,Mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let w=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function vt(E){return Math.min(s.maxSamples,E.samples)}function mt(E){let w=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(E){let w=o.render.frame;h.get(E)!==w&&(h.set(E,w),E.update())}function Bt(E,w){let Y=E.colorSpace,J=E.format,yt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||Y!==rs&&Y!==hi&&(se.getTransfer(Y)===ue?(J!==rn||yt!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function At(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=tt,this.setTextureCube=K,this.rebindTextures=ot,this.setupRenderTarget=L,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=mt}function zM(n,t){function e(i,s=hi){let r,o=se.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ch)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Th)return n.BYTE;if(i===Ah)return n.SHORT;if(i===cr)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===pn)return n.FLOAT;if(i===lr)return n.HALF_FLOAT;if(i===Rh)return n.ALPHA;if(i===Ih)return n.RGB;if(i===rn)return n.RGBA;if(i===Xs)return n.DEPTH_COMPONENT;if(i===ur)return n.DEPTH_STENCIL;if(i===fc)return n.RED;if(i===Eo)return n.RED_INTEGER;if(i===Ph)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===Co||i===Ro||i===Io||i===Po)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===xc||i===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===vc||i===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===vc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bc||i===Sc||i===wc||i===Tc||i===Ac||i===Ec||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bc||i===Fc||i===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bc)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===kc||i===Vc||i===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var kM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new so(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new In({vertexShader:kM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends si{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding!="undefined",p=new tu,m={},v=e.getContextAttributes(),y=null,_=null,T=[],b=[],R=new It,C=null,S=new ke;S.viewport=new Me;let M=new ke;M.viewport=new Me;let I=[S,M],D=new $a,A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let H=T[Q];return H===void 0&&(H=new $s,T[Q]=H),H.getTargetRaySpace()},this.getControllerGrip=function(Q){let H=T[Q];return H===void 0&&(H=new $s,T[Q]=H),H.getGripSpace()},this.getHand=function(Q){let H=T[Q];return H===void 0&&(H=new $s,T[Q]=H),H.getHandSpace()};function N(Q){let H=b.indexOf(Q.inputSource);if(H===-1)return;let ft=T[H];ft!==void 0&&(ft.update(Q.inputSource,Q.frame,l||o),ft.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",tt);for(let Q=0;Q<T.length;Q++){let H=b[Q];H!==null&&(b[Q]=null,T[Q].disconnect(H))}A=null,B=null,p.reset();for(let Q in m)delete m[Q];t.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,lt=null,it=null;v.depth&&(it=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=v.stencil?ur:Xs,lt=v.stencil?hr:li);let q={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(q),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new zn(f.textureWidth,f.textureHeight,{format:rn,type:Ln,depthTexture:new io(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new zn(d.framebufferWidth,d.framebufferHeight,{format:rn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(Q){for(let H=0;H<Q.removed.length;H++){let ft=Q.removed[H],lt=b.indexOf(ft);lt>=0&&(b[lt]=null,T[lt].disconnect(ft))}for(let H=0;H<Q.added.length;H++){let ft=Q.added[H],lt=b.indexOf(ft);if(lt===-1){for(let q=0;q<T.length;q++)if(q>=b.length){b.push(ft),lt=q;break}else if(b[q]===null){b[q]=ft,lt=q;break}if(lt===-1)break}let it=T[lt];it&&it.connect(ft)}}let K=new z,G=new z;function nt(Q,H,ft){K.setFromMatrixPosition(H.matrixWorld),G.setFromMatrixPosition(ft.matrixWorld);let lt=K.distanceTo(G),it=H.projectionMatrix.elements,q=ft.projectionMatrix.elements,ot=it[14]/(it[10]-1),L=it[14]/(it[10]+1),V=(it[9]+1)/it[5],rt=(it[9]-1)/it[5],W=(it[8]-1)/it[0],j=(q[8]+1)/q[0],vt=ot*W,mt=ot*j,wt=lt/(-W+j),Bt=wt*-W;if(H.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Bt),Q.translateZ(wt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),it[10]===-1)Q.projectionMatrix.copy(H.projectionMatrix),Q.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let At=ot+wt,E=L+wt,w=vt-Bt,Y=mt+(lt-Bt),J=V*L/E*At,yt=rt*L/E*At;Q.projectionMatrix.makePerspective(w,Y,J,yt,At,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ut(Q,H){H===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(H.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let H=Q.near,ft=Q.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(ft=p.depthFar)),D.near=M.near=S.near=H,D.far=M.far=S.far=ft,(A!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),A=D.near,B=D.far),D.layers.mask=Q.layers.mask|6,S.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let lt=Q.parent,it=D.cameras;ut(D,lt);for(let q=0;q<it.length;q++)ut(it[q],lt);it.length===2?nt(D,S,M):D.projectionMatrix.copy(S.projectionMatrix),ct(Q,D,lt)};function ct(Q,H,ft){ft===null?Q.matrix.copy(H.matrixWorld):(Q.matrix.copy(ft.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(H.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(H.projectionMatrix),Q.projectionMatrixInverse.copy(H.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=qs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Q){return m[Q]};let _t=null;function bt(Q,H){if(h=H.getViewerPose(l||o),g=H,h!==null){let ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let lt=!1;ft.length!==D.cameras.length&&(D.cameras.length=0,lt=!0);for(let L=0;L<ft.length;L++){let V=ft[L],rt=null;if(d!==null)rt=d.getViewport(V);else{let j=u.getViewSubImage(f,V);rt=j.viewport,L===0&&(t.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(_))}let W=I[L];W===void 0&&(W=new ke,W.layers.enable(L),W.viewport=new Me,I[L]=W),W.matrix.fromArray(V.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(V.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(rt.x,rt.y,rt.width,rt.height),L===0&&(D.matrix.copy(W.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),lt===!0&&D.cameras.push(W)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let L=u.getDepthInformation(ft[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<ft.length;L++){let V=ft[L].camera;if(V){let rt=m[V];rt||(rt=new so,m[V]=rt);let W=u.getCameraImage(V);rt.sourceTexture=W}}}}for(let ft=0;ft<T.length;ft++){let lt=b[ft],it=T[ft];lt!==null&&it!==void 0&&it.update(lt,H,l||o)}_t&&_t(Q,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}let Et=new im;Et.setAnimationLoop(bt),this.setAnimationLoop=function(Q){_t=Q},this.dispose=function(){}}},gs=new He,HM=new Yt;function GM(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Fh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ke&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ke&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,gs.copy(_),gs.x*=-1,gs.y*=-1,gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),p.envMapRotation.value.setFromMatrix4(HM.makeRotationFromEuler(gs)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function WM(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",p));let T=y.program;i.updateUBOMapping(v,T);let b=t.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function h(v){let y=u();v.__bindingPointIndex=y;let _=n.createBuffer(),T=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,R=_.length;b<R;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,M=C.length;S<M;S++){let I=C[S];if(d(I,b,S,T)===!0){let D=I.__offset,A=Array.isArray(I.value)?I.value:[I.value],B=0;for(let N=0;N<A.length;N++){let k=A[N],tt=x(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,D+B,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,B),B+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,y,_,T){let b=v.value,R=y+"_"+_;if(T[R]===void 0)return typeof b=="number"||typeof b=="boolean"?T[R]=b:T[R]=b.clone(),!0;{let C=T[R];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[R]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(v){let y=v.uniforms,_=0,T=16;for(let R=0,C=y.length;R<C;R++){let S=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,I=S.length;M<I;M++){let D=S[M],A=Array.isArray(D.value)?D.value:[D.value];for(let B=0,N=A.length;B<N;B++){let k=A[B],tt=x(k),K=_%T,G=K%tt.boundary,nt=K+G;_+=G,nt!==0&&T-nt<tt.storage&&(_+=T-nt),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=tt.storage}}}let b=_%T;return b>0&&(_+=T-b),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Zc=class{constructor(t={}){let{canvas:e=Tp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Re;let b=0,R=0,C=null,S=-1,M=null,I=new Me,D=new Me,A=null,B=new zt(0),N=0,k=e.width,tt=e.height,K=1,G=null,nt=null,ut=new Me(0,0,k,tt),ct=new Me(0,0,k,tt),_t=!1,bt=new Vn,Et=!1,Q=!1,H=new Yt,ft=new z,lt=new Me,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function ot(){return C===null?K:1}let L=i;function V(P,$){return e.getContext(P,$)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",X,!1),L===null){let $="webgl2";if(L=V($,P),L===null)throw V($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let rt,W,j,vt,mt,wt,Bt,At,E,w,Y,J,yt,pt,Ut,St,Nt,Ot,Mt,Ct,Vt,st,xt,Rt;function U(){rt=new cv(L),rt.init(),st=new zM(L,rt),W=new ev(L,rt,t,st),j=new FM(L,rt),W.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),vt=new uv(L),mt=new wM,wt=new OM(L,rt,j,mt,W,st,vt),Bt=new iv(_),At=new av(_),E=new xx(L),xt=new Q_(L,E),w=new lv(L,E,vt,xt),Y=new dv(L,w,E,vt),Mt=new fv(L,W,wt),St=new nv(mt),J=new SM(_,Bt,At,rt,W,xt,St),yt=new GM(_,mt),pt=new AM,Ut=new LM(rt),Ot=new K_(_,Bt,At,j,Y,d,c),Nt=new NM(_,Y,W),Rt=new WM(L,vt,W,j),Ct=new tv(L,rt,vt),Vt=new hv(L,rt,vt),vt.programs=J.programs,_.capabilities=W,_.extensions=rt,_.properties=mt,_.renderLists=pt,_.shadowMap=Nt,_.state=j,_.info=vt}U();let F=new eu(_,L);this.xr=F,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=rt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=rt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(P){P!==void 0&&(K=P,this.setSize(k,tt,!1))},this.getSize=function(P){return P.set(k,tt)},this.setSize=function(P,$,ht=!0){if(F.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,tt=$,e.width=Math.floor(P*K),e.height=Math.floor($*K),ht===!0&&(e.style.width=P+"px",e.style.height=$+"px"),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(k*K,tt*K).floor()},this.setDrawingBufferSize=function(P,$,ht){k=P,tt=$,K=ht,e.width=Math.floor(P*ht),e.height=Math.floor($*ht),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(ut)},this.setViewport=function(P,$,ht,dt){P.isVector4?ut.set(P.x,P.y,P.z,P.w):ut.set(P,$,ht,dt),j.viewport(I.copy(ut).multiplyScalar(K).round())},this.getScissor=function(P){return P.copy(ct)},this.setScissor=function(P,$,ht,dt){P.isVector4?ct.set(P.x,P.y,P.z,P.w):ct.set(P,$,ht,dt),j.scissor(D.copy(ct).multiplyScalar(K).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(P){j.setScissorTest(_t=P)},this.setOpaqueSort=function(P){G=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,ht=!0){let dt=0;if(P){let et=!1;if(C!==null){let Tt=C.texture.format;et=Tt===pc||Tt===dc||Tt===Eo}if(et){let Tt=C.texture.type,Lt=Tt===Ln||Tt===li||Tt===cr||Tt===hr||Tt===hc||Tt===uc,kt=Ot.getClearColor(),Ft=Ot.getClearAlpha(),Ht=kt.r,Gt=kt.g,Wt=kt.b;Lt?(g[0]=Ht,g[1]=Gt,g[2]=Wt,g[3]=Ft,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ht,x[1]=Gt,x[2]=Wt,x[3]=Ft,L.clearBufferiv(L.COLOR,0,x))}else dt|=L.COLOR_BUFFER_BIT}$&&(dt|=L.DEPTH_BUFFER_BIT),ht&&(dt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",X,!1),Ot.dispose(),pt.dispose(),Ut.dispose(),mt.dispose(),Bt.dispose(),At.dispose(),Y.dispose(),xt.dispose(),Rt.dispose(),J.dispose(),F.dispose(),F.removeEventListener("sessionstart",Ne),F.removeEventListener("sessionend",de),qe.stop()};function Z(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function at(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=vt.autoReset,$=Nt.enabled,ht=Nt.autoUpdate,dt=Nt.needsUpdate,et=Nt.type;U(),vt.autoReset=P,Nt.enabled=$,Nt.autoUpdate=ht,Nt.needsUpdate=dt,Nt.type=et}function X(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function O(P){let $=P.target;$.removeEventListener("dispose",O),gt($)}function gt(P){Pt(P),mt.remove(P)}function Pt(P){let $=mt.get(P).programs;$!==void 0&&($.forEach(function(ht){J.releaseProgram(ht)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,ht,dt,et,Tt){$===null&&($=it);let Lt=et.isMesh&&et.matrixWorld.determinant()<0,kt=re(P,$,ht,dt,et);j.setMaterial(dt,Lt);let Ft=ht.index,Ht=1;if(dt.wireframe===!0){if(Ft=w.getWireframeAttribute(ht),Ft===void 0)return;Ht=2}let Gt=ht.drawRange,Wt=ht.attributes.position,ie=Gt.start*Ht,fe=(Gt.start+Gt.count)*Ht;Tt!==null&&(ie=Math.max(ie,Tt.start*Ht),fe=Math.min(fe,(Tt.start+Tt.count)*Ht)),Ft!==null?(ie=Math.max(ie,0),fe=Math.min(fe,Ft.count)):Wt!=null&&(ie=Math.max(ie,0),fe=Math.min(fe,Wt.count));let be=fe-ie;if(be<0||be===1/0)return;xt.setup(et,dt,kt,ht,Ft);let ge,pe=Ct;if(Ft!==null&&(ge=E.get(Ft),pe=Vt,pe.setIndex(ge)),et.isMesh)dt.wireframe===!0?(j.setLineWidth(dt.wireframeLinewidth*ot()),pe.setMode(L.LINES)):pe.setMode(L.TRIANGLES);else if(et.isLine){let Xt=dt.linewidth;Xt===void 0&&(Xt=1),j.setLineWidth(Xt*ot()),et.isLineSegments?pe.setMode(L.LINES):et.isLineLoop?pe.setMode(L.LINE_LOOP):pe.setMode(L.LINE_STRIP)}else et.isPoints?pe.setMode(L.POINTS):et.isSprite&&pe.setMode(L.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))pe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Xt=et._multiDrawStarts,ye=et._multiDrawCounts,oe=et._multiDrawCount,cn=Ft?E.get(Ft).bytesPerElement:1,Ts=mt.get(dt).currentProgram.getUniforms();for(let ln=0;ln<oe;ln++)Ts.setValue(L,"_gl_DrawID",ln),pe.render(Xt[ln]/cn,ye[ln])}else if(et.isInstancedMesh)pe.renderInstances(ie,be,et.count);else if(ht.isInstancedBufferGeometry){let Xt=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,ye=Math.min(ht.instanceCount,Xt);pe.renderInstances(ie,be,ye)}else pe.render(ie,be)};function te(P,$,ht){P.transparent===!0&&P.side===Gn&&P.forceSinglePass===!1?(P.side=Ke,P.needsUpdate=!0,Vi(P,$,ht),P.side=ii,P.needsUpdate=!0,Vi(P,$,ht),P.side=Gn):Vi(P,$,ht)}this.compile=function(P,$,ht=null){ht===null&&(ht=P),m=Ut.get(ht),m.init($),y.push(m),ht.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),P!==ht&&P.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),m.setupLights();let dt=new Set;return P.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Tt=et.material;if(Tt)if(Array.isArray(Tt))for(let Lt=0;Lt<Tt.length;Lt++){let kt=Tt[Lt];te(kt,ht,et),dt.add(kt)}else te(Tt,ht,et),dt.add(Tt)}),m=y.pop(),dt},this.compileAsync=function(P,$,ht=null){let dt=this.compile(P,$,ht);return new Promise(et=>{function Tt(){if(dt.forEach(function(Lt){mt.get(Lt).currentProgram.isReady()&&dt.delete(Lt)}),dt.size===0){et(P);return}setTimeout(Tt,10)}rt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let qt=null;function ce(P){qt&&qt(P)}function Ne(){qe.stop()}function de(){qe.start()}let qe=new im;qe.setAnimationLoop(ce),typeof self!="undefined"&&qe.setContext(self),this.setAnimationLoop=function(P){qt=P,F.setAnimationLoop(P),P===null?qe.stop():qe.start()},F.addEventListener("sessionstart",Ne),F.addEventListener("sessionend",de),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(F.cameraAutoUpdate===!0&&F.updateCamera($),$=F.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,$,C),m=Ut.get(P,y.length),m.init($),y.push(m),H.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),bt.setFromProjectionMatrix(H,bn,$.reversedDepth),Q=this.localClippingEnabled,Et=St.init(this.clippingPlanes,Q),p=pt.get(P,v.length),p.init(),v.push(p),F.enabled===!0&&F.isPresenting===!0){let Tt=_.xr.getDepthSensingMesh();Tt!==null&&bs(Tt,$,-1/0,_.sortObjects)}bs(P,$,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(G,nt),q=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,q&&Ot.addToRenderList(p,P),this.info.render.frame++,Et===!0&&St.beginShadows();let ht=m.state.shadowsArray;Nt.render(ht,P,$),Et===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let dt=p.opaque,et=p.transmissive;if(m.setupLights(),$.isArrayCamera){let Tt=$.cameras;if(et.length>0)for(let Lt=0,kt=Tt.length;Lt<kt;Lt++){let Ft=Tt[Lt];wn(dt,et,P,Ft)}q&&Ot.render(P);for(let Lt=0,kt=Tt.length;Lt<kt;Lt++){let Ft=Tt[Lt];xi(p,P,Ft,Ft.viewport)}}else et.length>0&&wn(dt,et,P,$),q&&Ot.render(P),xi(p,P,$);C!==null&&R===0&&(wt.updateMultisampleRenderTarget(C),wt.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(_,P,$),xt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],Et===!0&&St.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function bs(P,$,ht,dt){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)ht=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||bt.intersectsSprite(P)){dt&&lt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(H);let Lt=Y.update(P),kt=P.material;kt.visible&&p.push(P,Lt,kt,ht,lt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||bt.intersectsObject(P))){let Lt=Y.update(P),kt=P.material;if(dt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),lt.copy(P.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),lt.copy(Lt.boundingSphere.center)),lt.applyMatrix4(P.matrixWorld).applyMatrix4(H)),Array.isArray(kt)){let Ft=Lt.groups;for(let Ht=0,Gt=Ft.length;Ht<Gt;Ht++){let Wt=Ft[Ht],ie=kt[Wt.materialIndex];ie&&ie.visible&&p.push(P,Lt,ie,ht,lt.z,Wt)}}else kt.visible&&p.push(P,Lt,kt,ht,lt.z,null)}}let Tt=P.children;for(let Lt=0,kt=Tt.length;Lt<kt;Lt++)bs(Tt[Lt],$,ht,dt)}function xi(P,$,ht,dt){let et=P.opaque,Tt=P.transmissive,Lt=P.transparent;m.setupLightsView(ht),Et===!0&&St.setGlobalState(_.clippingPlanes,ht),dt&&j.viewport(I.copy(dt)),et.length>0&&Ss(et,$,ht),Tt.length>0&&Ss(Tt,$,ht),Lt.length>0&&Ss(Lt,$,ht),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function wn(P,$,ht,dt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[dt.id]===void 0&&(m.state.transmissionRenderTarget[dt.id]=new zn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?lr:Ln,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let Tt=m.state.transmissionRenderTarget[dt.id],Lt=dt.viewport||I;Tt.setSize(Lt.z*_.transmissionResolutionScale,Lt.w*_.transmissionResolutionScale);let kt=_.getRenderTarget(),Ft=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(Tt),_.getClearColor(B),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),q&&Ot.render(ht);let Gt=_.toneMapping;_.toneMapping=ci;let Wt=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),m.setupLightsView(dt),Et===!0&&St.setGlobalState(_.clippingPlanes,dt),Ss(P,ht,dt),wt.updateMultisampleRenderTarget(Tt),wt.updateRenderTargetMipmap(Tt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let fe=0,be=$.length;fe<be;fe++){let ge=$[fe],pe=ge.object,Xt=ge.geometry,ye=ge.material,oe=ge.group;if(ye.side===Gn&&pe.layers.test(dt.layers)){let cn=ye.side;ye.side=Ke,ye.needsUpdate=!0,ws(pe,ht,dt,Xt,ye,oe),ye.side=cn,ye.needsUpdate=!0,ie=!0}}ie===!0&&(wt.updateMultisampleRenderTarget(Tt),wt.updateRenderTargetMipmap(Tt))}_.setRenderTarget(kt,Ft,Ht),_.setClearColor(B,N),Wt!==void 0&&(dt.viewport=Wt),_.toneMapping=Gt}function Ss(P,$,ht){let dt=$.isScene===!0?$.overrideMaterial:null;for(let et=0,Tt=P.length;et<Tt;et++){let Lt=P[et],kt=Lt.object,Ft=Lt.geometry,Ht=Lt.group,Gt=Lt.material;Gt.allowOverride===!0&&dt!==null&&(Gt=dt),kt.layers.test(ht.layers)&&ws(kt,$,ht,Ft,Gt,Ht)}}function ws(P,$,ht,dt,et,Tt){P.onBeforeRender(_,$,ht,dt,et,Tt),P.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),et.onBeforeRender(_,$,ht,dt,P,Tt),et.transparent===!0&&et.side===Gn&&et.forceSinglePass===!1?(et.side=Ke,et.needsUpdate=!0,_.renderBufferDirect(ht,$,dt,et,P,Tt),et.side=ii,et.needsUpdate=!0,_.renderBufferDirect(ht,$,dt,et,P,Tt),et.side=Gn):_.renderBufferDirect(ht,$,dt,et,P,Tt),P.onAfterRender(_,$,ht,dt,et,Tt)}function Vi(P,$,ht){$.isScene!==!0&&($=it);let dt=mt.get(P),et=m.state.lights,Tt=m.state.shadowsArray,Lt=et.state.version,kt=J.getParameters(P,et.state,Tt,$,ht),Ft=J.getProgramCacheKey(kt),Ht=dt.programs;dt.environment=P.isMeshStandardMaterial?$.environment:null,dt.fog=$.fog,dt.envMap=(P.isMeshStandardMaterial?At:Bt).get(P.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",O),Ht=new Map,dt.programs=Ht);let Gt=Ht.get(Ft);if(Gt!==void 0){if(dt.currentProgram===Gt&&dt.lightsStateVersion===Lt)return br(P,kt),Gt}else kt.uniforms=J.getUniforms(P),P.onBeforeCompile(kt,_),Gt=J.acquireProgram(kt,Ft),Ht.set(Ft,Gt),dt.uniforms=kt.uniforms;let Wt=dt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Wt.clippingPlanes=St.uniform),br(P,kt),dt.needsLights=Hi(P),dt.lightsStateVersion=Lt,dt.needsLights&&(Wt.ambientLightColor.value=et.state.ambient,Wt.lightProbe.value=et.state.probe,Wt.directionalLights.value=et.state.directional,Wt.directionalLightShadows.value=et.state.directionalShadow,Wt.spotLights.value=et.state.spot,Wt.spotLightShadows.value=et.state.spotShadow,Wt.rectAreaLights.value=et.state.rectArea,Wt.ltc_1.value=et.state.rectAreaLTC1,Wt.ltc_2.value=et.state.rectAreaLTC2,Wt.pointLights.value=et.state.point,Wt.pointLightShadows.value=et.state.pointShadow,Wt.hemisphereLights.value=et.state.hemi,Wt.directionalShadowMap.value=et.state.directionalShadowMap,Wt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Wt.spotShadowMap.value=et.state.spotShadowMap,Wt.spotLightMatrix.value=et.state.spotLightMatrix,Wt.spotLightMap.value=et.state.spotLightMap,Wt.pointShadowMap.value=et.state.pointShadowMap,Wt.pointShadowMatrix.value=et.state.pointShadowMatrix),dt.currentProgram=Gt,dt.uniformsList=null,Gt}function zo(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=pr.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function br(P,$){let ht=mt.get(P);ht.outputColorSpace=$.outputColorSpace,ht.batching=$.batching,ht.batchingColor=$.batchingColor,ht.instancing=$.instancing,ht.instancingColor=$.instancingColor,ht.instancingMorph=$.instancingMorph,ht.skinning=$.skinning,ht.morphTargets=$.morphTargets,ht.morphNormals=$.morphNormals,ht.morphColors=$.morphColors,ht.morphTargetsCount=$.morphTargetsCount,ht.numClippingPlanes=$.numClippingPlanes,ht.numIntersection=$.numClipIntersection,ht.vertexAlphas=$.vertexAlphas,ht.vertexTangents=$.vertexTangents,ht.toneMapping=$.toneMapping}function re(P,$,ht,dt,et){$.isScene!==!0&&($=it),wt.resetTextureUnits();let Tt=$.fog,Lt=dt.isMeshStandardMaterial?$.environment:null,kt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rs,Ft=(dt.isMeshStandardMaterial?At:Bt).get(dt.envMap||Lt),Ht=dt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Gt=!!ht.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Wt=!!ht.morphAttributes.position,ie=!!ht.morphAttributes.normal,fe=!!ht.morphAttributes.color,be=ci;dt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(be=_.toneMapping);let ge=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,pe=ge!==void 0?ge.length:0,Xt=mt.get(dt),ye=m.state.lights;if(Et===!0&&(Q===!0||P!==M)){let Ye=P===M&&dt.id===S;St.setState(dt,P,Ye)}let oe=!1;dt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==ye.state.version||Xt.outputColorSpace!==kt||et.isBatchedMesh&&Xt.batching===!1||!et.isBatchedMesh&&Xt.batching===!0||et.isBatchedMesh&&Xt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Xt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Xt.instancing===!1||!et.isInstancedMesh&&Xt.instancing===!0||et.isSkinnedMesh&&Xt.skinning===!1||!et.isSkinnedMesh&&Xt.skinning===!0||et.isInstancedMesh&&Xt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Xt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Xt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Xt.instancingMorph===!1&&et.morphTexture!==null||Xt.envMap!==Ft||dt.fog===!0&&Xt.fog!==Tt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==St.numPlanes||Xt.numIntersection!==St.numIntersection)||Xt.vertexAlphas!==Ht||Xt.vertexTangents!==Gt||Xt.morphTargets!==Wt||Xt.morphNormals!==ie||Xt.morphColors!==fe||Xt.toneMapping!==be||Xt.morphTargetsCount!==pe)&&(oe=!0):(oe=!0,Xt.__version=dt.version);let cn=Xt.currentProgram;oe===!0&&(cn=Vi(dt,$,et));let Ts=!1,ln=!1,Tr=!1,_e=cn.getUniforms(),yn=Xt.uniforms;if(j.useProgram(cn.program)&&(Ts=!0,ln=!0,Tr=!0),dt.id!==S&&(S=dt.id,ln=!0),Ts||M!==P){j.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),_e.setValue(L,"projectionMatrix",P.projectionMatrix),_e.setValue(L,"viewMatrix",P.matrixWorldInverse);let en=_e.map.cameraPosition;en!==void 0&&en.setValue(L,ft.setFromMatrixPosition(P.matrixWorld)),W.logarithmicDepthBuffer&&_e.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&_e.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,ln=!0,Tr=!0)}if(et.isSkinnedMesh){_e.setOptional(L,et,"bindMatrix"),_e.setOptional(L,et,"bindMatrixInverse");let Ye=et.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),_e.setValue(L,"boneTexture",Ye.boneTexture,wt))}et.isBatchedMesh&&(_e.setOptional(L,et,"batchingTexture"),_e.setValue(L,"batchingTexture",et._matricesTexture,wt),_e.setOptional(L,et,"batchingIdTexture"),_e.setValue(L,"batchingIdTexture",et._indirectTexture,wt),_e.setOptional(L,et,"batchingColorTexture"),et._colorsTexture!==null&&_e.setValue(L,"batchingColorTexture",et._colorsTexture,wt));let _n=ht.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&Mt.update(et,ht,cn),(ln||Xt.receiveShadow!==et.receiveShadow)&&(Xt.receiveShadow=et.receiveShadow,_e.setValue(L,"receiveShadow",et.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(yn.envMap.value=Ft,yn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&$.environment!==null&&(yn.envMapIntensity.value=$.environmentIntensity),ln&&(_e.setValue(L,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&Sr(yn,Tr),Tt&&dt.fog===!0&&yt.refreshFogUniforms(yn,Tt),yt.refreshMaterialUniforms(yn,dt,K,tt,m.state.transmissionRenderTarget[P.id]),pr.upload(L,zo(Xt),yn,wt)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(pr.upload(L,zo(Xt),yn,wt),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&_e.setValue(L,"center",et.center),_e.setValue(L,"modelViewMatrix",et.modelViewMatrix),_e.setValue(L,"normalMatrix",et.normalMatrix),_e.setValue(L,"modelMatrix",et.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let Ye=dt.uniformsGroups;for(let en=0,yl=Ye.length;en<yl;en++){let Gi=Ye[en];Rt.update(Gi,cn),Rt.bind(Gi,cn)}}return cn}function Sr(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function Hi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,$,ht){let dt=mt.get(P);dt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),mt.get(P.texture).__webglTexture=$,mt.get(P.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ht,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){let ht=mt.get(P);ht.__webglFramebuffer=$,ht.__useDefaultFramebuffer=$===void 0};let yi=L.createFramebuffer();this.setRenderTarget=function(P,$=0,ht=0){C=P,b=$,R=ht;let dt=!0,et=null,Tt=!1,Lt=!1;if(P){let Ft=mt.get(P);if(Ft.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(L.FRAMEBUFFER,null),dt=!1;else if(Ft.__webglFramebuffer===void 0)wt.setupRenderTarget(P);else if(Ft.__hasExternalTextures)wt.rebindTextures(P,mt.get(P.texture).__webglTexture,mt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Wt=P.depthTexture;if(Ft.__boundDepthTexture!==Wt){if(Wt!==null&&mt.has(Wt)&&(P.width!==Wt.image.width||P.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(P)}}let Ht=P.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Lt=!0);let Gt=mt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Gt[$])?et=Gt[$][ht]:et=Gt[$],Tt=!0):P.samples>0&&wt.useMultisampledRTT(P)===!1?et=mt.get(P).__webglMultisampledFramebuffer:Array.isArray(Gt)?et=Gt[ht]:et=Gt,I.copy(P.viewport),D.copy(P.scissor),A=P.scissorTest}else I.copy(ut).multiplyScalar(K).floor(),D.copy(ct).multiplyScalar(K).floor(),A=_t;if(ht!==0&&(et=yi),j.bindFramebuffer(L.FRAMEBUFFER,et)&&dt&&j.drawBuffers(P,et),j.viewport(I),j.scissor(D),j.setScissorTest(A),Tt){let Ft=mt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ft.__webglTexture,ht)}else if(Lt){let Ft=$;for(let Ht=0;Ht<P.textures.length;Ht++){let Gt=mt.get(P.textures[Ht]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ht,Gt.__webglTexture,ht,Ft)}}else if(P!==null&&ht!==0){let Ft=mt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ft.__webglTexture,ht)}S=-1},this.readRenderTargetPixels=function(P,$,ht,dt,et,Tt,Lt,kt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=mt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){j.bindFramebuffer(L.FRAMEBUFFER,Ft);try{let Ht=P.textures[kt],Gt=Ht.format,Wt=Ht.type;if(!W.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-dt&&ht>=0&&ht<=P.height-et&&(P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+kt),L.readPixels($,ht,dt,et,st.convert(Gt),st.convert(Wt),Tt))}finally{let Ht=C!==null?mt.get(C).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(P,$,ht,dt,et,Tt,Lt,kt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=mt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft)if($>=0&&$<=P.width-dt&&ht>=0&&ht<=P.height-et){j.bindFramebuffer(L.FRAMEBUFFER,Ft);let Ht=P.textures[kt],Gt=Ht.format,Wt=Ht.type;if(!W.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ie),L.bufferData(L.PIXEL_PACK_BUFFER,Tt.byteLength,L.STREAM_READ),P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+kt),L.readPixels($,ht,dt,et,st.convert(Gt),st.convert(Wt),0);let fe=C!==null?mt.get(C).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,fe);let be=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ap(L,be,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ie),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Tt),L.deleteBuffer(ie),L.deleteSync(be),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,ht=0){let dt=Math.pow(2,-ht),et=Math.floor(P.image.width*dt),Tt=Math.floor(P.image.height*dt),Lt=$!==null?$.x:0,kt=$!==null?$.y:0;wt.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,ht,0,0,Lt,kt,et,Tt),j.unbindTexture()};let tn=L.createFramebuffer(),wr=L.createFramebuffer();this.copyTextureToTexture=function(P,$,ht=null,dt=null,et=0,Tt=null){Tt===null&&(et!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=et,et=0):Tt=0);let Lt,kt,Ft,Ht,Gt,Wt,ie,fe,be,ge=P.isCompressedTexture?P.mipmaps[Tt]:P.image;if(ht!==null)Lt=ht.max.x-ht.min.x,kt=ht.max.y-ht.min.y,Ft=ht.isBox3?ht.max.z-ht.min.z:1,Ht=ht.min.x,Gt=ht.min.y,Wt=ht.isBox3?ht.min.z:0;else{let _n=Math.pow(2,-et);Lt=Math.floor(ge.width*_n),kt=Math.floor(ge.height*_n),P.isDataArrayTexture?Ft=ge.depth:P.isData3DTexture?Ft=Math.floor(ge.depth*_n):Ft=1,Ht=0,Gt=0,Wt=0}dt!==null?(ie=dt.x,fe=dt.y,be=dt.z):(ie=0,fe=0,be=0);let pe=st.convert($.format),Xt=st.convert($.type),ye;$.isData3DTexture?(wt.setTexture3D($,0),ye=L.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(wt.setTexture2DArray($,0),ye=L.TEXTURE_2D_ARRAY):(wt.setTexture2D($,0),ye=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let oe=L.getParameter(L.UNPACK_ROW_LENGTH),cn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ts=L.getParameter(L.UNPACK_SKIP_PIXELS),ln=L.getParameter(L.UNPACK_SKIP_ROWS),Tr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ht),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);let _e=P.isDataArrayTexture||P.isData3DTexture,yn=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let _n=mt.get(P),Ye=mt.get($),en=mt.get(_n.__renderTarget),yl=mt.get(Ye.__renderTarget);j.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,yl.__webglFramebuffer);for(let Gi=0;Gi<Ft;Gi++)_e&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mt.get(P).__webglTexture,et,Wt+Gi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mt.get($).__webglTexture,Tt,be+Gi)),L.blitFramebuffer(Ht,Gt,Lt,kt,ie,fe,Lt,kt,L.DEPTH_BUFFER_BIT,L.NEAREST);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(et!==0||P.isRenderTargetTexture||mt.has(P)){let _n=mt.get(P),Ye=mt.get($);j.bindFramebuffer(L.READ_FRAMEBUFFER,tn),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,wr);for(let en=0;en<Ft;en++)_e?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_n.__webglTexture,et,Wt+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_n.__webglTexture,et),yn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ye.__webglTexture,Tt,be+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ye.__webglTexture,Tt),et!==0?L.blitFramebuffer(Ht,Gt,Lt,kt,ie,fe,Lt,kt,L.COLOR_BUFFER_BIT,L.NEAREST):yn?L.copyTexSubImage3D(ye,Tt,ie,fe,be+en,Ht,Gt,Lt,kt):L.copyTexSubImage2D(ye,Tt,ie,fe,Ht,Gt,Lt,kt);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else yn?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(ye,Tt,ie,fe,be,Lt,kt,Ft,pe,Xt,ge.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(ye,Tt,ie,fe,be,Lt,kt,Ft,pe,ge.data):L.texSubImage3D(ye,Tt,ie,fe,be,Lt,kt,Ft,pe,Xt,ge):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Tt,ie,fe,Lt,kt,pe,Xt,ge.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Tt,ie,fe,ge.width,ge.height,pe,ge.data):L.texSubImage2D(L.TEXTURE_2D,Tt,ie,fe,Lt,kt,pe,Xt,ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,cn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ts),L.pixelStorei(L.UNPACK_SKIP_ROWS,ln),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Tr),Tt===0&&$.generateMipmaps&&L.generateMipmap(ye),j.unbindTexture()},this.initRenderTarget=function(P){mt.get(P).__webglFramebuffer===void 0&&wt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?wt.setTextureCube(P,0):P.isData3DTexture?wt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?wt.setTexture2DArray(P,0):wt.setTexture2D(P,0),j.unbindTexture()},this.resetState=function(){b=0,R=0,C=null,j.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};function cm(n,t){let e=new WeakMap,i=0;function s(r,o,a){n.setXYZ(i,r.x+o*r.dx,r.h+o*r.dh,r.z+o*r.dz),t.setXYZ(i++,a*.8,a*.93,a)}return(r,o,a,c)=>{var l,h,u;i=0;for(let f of r){if(f.k!==16||f.queued||f.crashed)continue;let d=(l=f.flightKey)!=null?l:f,g=e.get(d);g||(g={head:0,length:0,points:[]},e.set(d,g));let x=g.points;(o<g.last||o-g.last>.88)&&(g.length=0),g.last=o,(!g.length||o-g.sample>=.88/18-1e-6)&&(g.head=(g.head+1)%19,g.sample=o,g.length=Math.min(19,g.length+1));let p=(u=x[h=g.head])!=null?u:x[h]={},m=f.yaw,v=f.bank||0,y=f.pitch||0,_=Math.cos(m),T=Math.sin(m),b=Math.cos(v),R=Math.sin(v),C=a*(c&&f.t?1.12:1),S=-36*C*Math.cos(y),M=-36*C*Math.sin(y);p.x=f.x+_*S-T*R*M,p.z=f.y+T*S+_*R*M,p.h=C*f.alt+b*M,p.dx=-T*b*73*C,p.dz=_*b*73*C,p.dh=-R*73*C,p.time=o;let I=p,D=1;for(let A=1;A<g.length&&i+4<=n.count;A++){let B=x[(g.head-A+18+1)%19],N=Math.max(0,1-(o-B.time)/.88);if(s(I,-1,D),s(B,-1,N),s(I,1,D),s(B,1,N),!N)break;I=B,D=N}}return i}}function hm(n,t){let e=new Map,{geometry:i}=n;i.computeBoundingBox();let s=new z,r=new Ie;for(let[a,c]of t){s.setFromMatrixPosition(a);let l=Math.floor(s.x/640)+","+Math.floor(s.z/640);e.has(l)||e.set(l,{box:new Ie,items:[],visible:!1});let h=e.get(l);h.box.union(r.copy(i.boundingBox).applyMatrix4(a)),h.items.push([a,c])}for(let a of e.values())a.box.expandByScalar(240),a.matrices=new Float32Array(a.items.length*16),a.colors=new Float32Array(a.items.length*3),a.items.forEach(([c,l],h)=>{c.toArray(a.matrices,h*16),l.toArray(a.colors,h*3)}),delete a.items;n.frustumCulled=!1,n.visible=!1,n.setColorAt(0,t[0][1]),n.instanceMatrix.setUsage(Dn),n.instanceColor.setUsage(Dn);let o=new Yt;return(a,c)=>{if(o.equals(c))return;o.copy(c);let l=!1;for(let u of e.values()){let f=a.intersectsBox(u.box);f!==u.visible&&(u.visible=f,l=!0)}if(!l)return;let h=0;for(let u of e.values())u.visible&&(n.instanceMatrix.array.set(u.matrices,h*16),n.instanceColor.array.set(u.colors,h*3),h+=u.colors.length/3);n.count=h,_s(n)}}function lm(n,t){n.clearUpdateRanges(),n.addUpdateRange(0,t*n.itemSize),n.needsUpdate=!0}function _s(n,t=!0){n.visible=n.count>0,n.visible&&(lm(n.instanceMatrix,n.count),t&&n.instanceColor&&lm(n.instanceColor,n.count))}function um(n,t){return n<(t===!0?43:t===!1?36:40)}function fm(n,t){let e=new Map,i=new Te,s=new Pn;function r(b,R){if(e.has(b))return e.get(b);let C=t?t():document.createElement("canvas");C.width=256,C.height=96,R(C.getContext("2d"));let S=new os(C);S.colorSpace=Re,S.anisotropy=4;let M=new Ge(s,new $e({map:S,transparent:!0,depthWrite:!1,fog:!1}),36);return M.count=0,M.userData.badges=[],M.frustumCulled=!1,M.renderOrder=3,M.instanceMatrix.setUsage(Dn),n.add(M),e.set(b,M),M}let o=new ro(1,6,Math.PI/6);function a(b,R,C,S){let M=new Ge(b,new $e({transparent:!0,opacity:C,depthWrite:!1,fog:!1}),R);return M.frustumCulled=!1,M.renderOrder=S,M.instanceMatrix.setUsage(Dn),n.add(M),M}let c=a(o,36,.27,1),l=a(s,216,.98,2);c.visible=l.visible=!1;let h=ef.map(b=>new zt(b)),u=["#887d72","#f2b439","#13ba98","#1cffe1"].map(b=>new zt(b)),f,d,g,x,p;function m(b,R){var D;if(!R)return f=null,c.visible=l.visible=!1,!0;let C=0,S=0;for(let A of b.sites)C=2*C+ +(((D=A.unit)==null?void 0:D.hp)>0),S=2*S+Number(A.owned);let M=Math.min(3,Math.floor(R.cash/40));if(f===b&&d===R.plot&&g===M&&x===C&&p===S)return;f=b,d=R.plot,g=M,x=C,p=S,c.count=l.count=0;let I=b.radius;i.rotation.set(-Math.PI/2,0,0),i.scale.set(I,I,1);for(let A of b.sites){let B=_l(b,A,R);B<0||(i.position.set(A.x,4.5,A.y),i.updateMatrix(),c.setMatrixAt(c.count,i.matrix),c.setColorAt(c.count++,u[B]))}nf(b,R,([A,B],[N,k],tt)=>{i.position.set((A+N)/2,5,(B+k)/2),i.rotation.set(-Math.PI/2,0,Math.atan2(B-k,N-A)),i.scale.set(I,tt===3?10:6,1),i.updateMatrix(),l.setMatrixAt(l.count,i.matrix),l.setColorAt(l.count++,h[tt])});for(let A of[c,l])A.visible=A.count>0,A.visible&&(A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0);return!0}function v(b,R){return r("cost"+b+R,C=>{let S=b?String(b):"+";C.font="900 74px system-ui",C.textAlign="center",C.lineJoin="round",C.lineWidth=12;let M=b?168:128;if(C.strokeStyle=b?"#734312":"#125547",C.strokeText(S,M,73),C.fillStyle=b?R?"#dfdacf":"#fff5ba":"#d1fff2",C.fillText(S,M,73),!b)return;let I=115-C.measureText(S).width/2;C.translate(I,48);let D=C.createLinearGradient(-25,-28,23,32);D.addColorStop(0,"#fff1a6"),D.addColorStop(.5,"#ffbd21"),D.addColorStop(1,"#da7d09"),C.beginPath(),C.arc(0,0,34,0,2*Math.PI),C.strokeStyle="#864910",C.lineWidth=10,C.stroke(),C.fillStyle=R?"#aca494":D,C.fill(),C.strokeStyle="#ffefa9",C.lineWidth=4,C.stroke(),C.fillStyle="#fff5bf",C.beginPath(),C.moveTo(0,-21),C.lineTo(14,0),C.lineTo(0,21),C.lineTo(-14,0),C.fill()})}let y=new Yt,_,T;return(b,R,C,S)=>{var D;if(!R&&!f)return;let M=m(b,R),I=C.projectionMatrix.elements[5];if(!(!M&&S===_&&I===T&&y.equals(C.matrixWorld))){_=S,T=I,y.copy(C.matrixWorld);for(let A of e.values())A.count=0;if(R)for(let A of b.sites){if(((D=A.unit)==null?void 0:D.hp)>0||!A.owned&&!b.available(A))continue;let B=!A.owned&&R.cash<A.price,N=b.radius;i.position.set(A.x,5,A.y);let k=v(A.owned?0:A.price,B),tt=Math.min(N*.49,41*i.position.distanceTo(C.position)/(S*C.projectionMatrix.elements[5]));i.position.y+=tt*.49,i.quaternion.copy(C.quaternion),i.scale.set(tt*8/3,tt,1),i.updateMatrix(),k.userData.badges[k.count]=A,k.setMatrixAt(k.count++,i.matrix)}for(let A of e.values())A.visible=A.count>0,A.visible&&(A.instanceMatrix.needsUpdate=!0,A.boundingSphere=null)}}}function jc(n){let t=[],e=new Map,i=[],s=n.attributes.position.array;for(let r of n.index.array){let o=[s[r*3],s[r*3+1],s[r*3+2]],a=o.map(c=>Math.abs(c)<1e-10?0:c).join(",");e.has(a)||(e.set(a,t.length),t.push(o)),i.push(e.get(a))}return{points:t,indices:i}}var XM=jc(new Pn),qM=jc(new an),iu=jc(new Ee(.5,.5,1,12)),dm=jc(new Ee(.5,.5,1,8));iu.inner=Math.cos(Math.PI/12)**2;dm.inner=Math.cos(Math.PI/8)**2;var Bi=Math.fround;function YM(n,t,e){let{start:i,end:s,left:r,right:o,bottom:a,top:c,front:l,back:h}=n;if(s-i>96)return 0;let u=0;for(let f of t){if(f===n||f.angle||r>=f.right||o<=f.left||a>=f.top||c<=f.bottom||l>=f.back||h<=f.front)continue;let d=0;for(let x=i,p=1;x<s;x+=3,p<<=1){let m=e[x],v=e[x+1],y=e[x+2];m<=f.left||m>=f.right||v<=f.bottom||v>=f.top||y<=f.front||y>=f.back||f.shape.inner&&((m-f.x)/f.rx)**2+((y-f.z)/f.rz)**2>=f.shape.inner||(d|=p)}if(!d)continue;let g=n.shape.indices;for(let x=0;x<g.length;x+=3)d>>g[x]&1&&d>>g[x+1]&1&&d>>g[x+2]&1&&(u||(u=new Uint8Array(g.length/3)),u[x/3]=1)}return u}function Nn(){let n=[],t=[],e=[],i=[],s=new zt;function r(c,l,h,u,f,d,g,x,p=0){c===iu&&Math.max(d,x)<=16&&(c=dm);let m=t.length,v=Math.cos(p),y=Math.sin(p),_=d/2-.001,T=x/2-.001,b=g/2-.001,R=p?Math.abs(v*d/2)+Math.abs(y*g/2):_,C=p?Math.abs(y*d/2)+Math.abs(v*g/2):b;s.setHex(l);let S=Math.round(s.r*65535),M=Math.round(s.g*65535),I=Math.round(s.b*65535);for(let D of c.points){let A=Bi(D[0]*d),B=Bi(D[1]*g);t.push(Bi(h+Bi(v*A-y*B)),Bi(u+Bi(y*A+v*B)),Bi(f+Bi(D[2]*x))),e.push(S,M,I)}n.push({shape:c,start:m,end:t.length,x:h,z:f,rx:_,rz:T,angle:p,left:h-R,right:h+R,bottom:u-C,top:u+C,front:f-T,back:f+T})}function o(){for(let u of n){let f=YM(u,n,t),d=u.shape.indices,g=u.start/3;for(let x=0;x<d.length;x+=3)f&&f[x/3]||i.push(g+d[x],g+d[x+1],g+d[x+2])}let c=new Uint32Array(t.length/3);for(let u of i)c[u]=1;let l=0;for(let u=0;u<c.length;u++)if(c[u]){if(c[u]=l,l!==u)for(let f=0;f<3;f++)t[l*3+f]=t[u*3+f],e[l*3+f]=e[u*3+f];l++}for(let u=0;u<i.length;u++)i[u]=c[i[u]];t.length=e.length=l*3;let h=new le;return h.setAttribute("position",new jt(t,3)),h.setAttribute("color",new ri(e,3,!0)),h.setIndex(i),h}function a(c,l,h,u,f,d,g=0){r(XM,c,l,h,u,f,d,0,g)}return{stripe:a,box:r.bind(null,qM),tube:r.bind(null,iu),finish:o}}var gr=1187625,Do=4348266,Fi=8559274,ru=16757822,su=5829614,Uo=[0,7974348,16757822,5561313,16757822,5308389],Xn=[-1,1];function ZM(n){let{box:t,stripe:e,finish:i}=Nn(),s=Uo[n];t(463900,0,49,2,134,98,4),t(Do,0,2,13,154,4,28);for(let r of Xn)e(1454916,r*53,48,4.6,9,88),e(su,r*51,44,5,3,43),e(2118757,r*40,65,4.6,3,39);e(2114647,0,87,4.8,94,4);for(let r of Xn){t(gr,r*70,54,5,25,108,13),t(Do,r*70,55,13,18,104,9),t(Fi,r*61,48,16,4,94,6),e(s,r*69,72,18,6,42),t(gr,r*72,19,17,23,36,12);for(let o=0;o<3;o++)e(ru,r*72,9+o*10,24,18,4,-r*.36);e(su,r*51,99,16,15,6),n>=3&&(t(Fi,r*70,105,10,30,13,15),t(s,r*70,113,11,26,5,14))}t(gr,0,102,8,127,20,14),t(Do,0,111,9,119,8,13);for(let r=0;r<n;r++)e(s,(r-(n-1)/2)*11,102,16,7,9,.32);if(n>=4&&t(s,0,116,9,88,3,12),n===5)for(let r of Xn)t(Fi,r*44,115,13,28,9,11,r*.18);return i()}function JM(){let{box:n,stripe:t,finish:e}=Nn();n(2505032,0,47,6,59,90,4);for(let i=0;i<5;i++)t(i%2?4611952:3952995,0,12+17*i,9,54,14),t(Fi,0,17+17*i,10,50,2);n(gr,0,47,12,12,87,3);for(let i of Xn)t(ru,0,49+i*6,14,9,8);return e()}function jM(n){let{box:t,stripe:e,finish:i}=Nn();for(let s of Xn)t(2307910,s*81,0,3,10,120,5),t(Do,s*76,0,5,6,119,6),t(2176065,s*49,0,2,46,78,4),e(Do,s*49,0,5.8,39,71),n>=2&&e(Uo[n],s*49,23,7,34,5);t(gr,0,0,4,48,54,6);for(let s=-2;s<=2;s++)e(Fi,0,s*9,8,38,3);if(n>=3)for(let s of Xn)t(Fi,s*26,0,9,7,75,4,s*.13);if(n>=4&&e(Uo[n],0,-39,8,104,5),n===5)for(let s of Xn)e(su,s*61,-9,9,5,40);return i()}var pm=Array.from({length:6},(n,t)=>{let e=t*Math.PI/3;return{x:Math.cos(e),z:Math.sin(e),yaw:Math.PI/2-e}});function $M(n,t){let e=[],i=[],s=[],r=new zt,o=t*Math.sqrt(3)/2;for(let{x:c,z:l}of pm){let h=function(u,f,d,g,x,p,m=p){let v=e.length/3;r.setHex(u);for(let y of Xn){let _=f+y*d*.5;for(let T of[g,x])e.push(c*(o-T)+l*_,T===g?p:m,l*(o-T)-c*_),i.push(Math.round(r.r*65535),Math.round(r.g*65535),Math.round(r.b*65535))}s.push(v,v+1,v+2,v+2,v+1,v+3)};h(gr,0,158,18,14,1.6,5),h(2900819,0,158,14,5,5),h(Fi,0,158,5,1,5,2);for(let u of Xn)h(Fi,u*67,18,14,5,5.8),n>=3&&h(Uo[n],u*44,19,12,6,5.8),n===5&&h(ru,u*66,5,14,5,6.6);for(let u=0;u<n;u++)h(Uo[n],(u-(n-1)/2)*11,8,13,6,5.8)}let a=new le;return a.setAttribute("position",new jt(e,3)),a.setAttribute("color",new ri(i,3,!0)),a.setIndex(s),a}function mm(n,t){let e=[],i=[],s=[],r=JM();return(o,a,c)=>{var d,g,x,p;if(a<8)return;let l=o.kind===0?((d=o.tier)!=null?d:0)+1:o.level||1,h=(g=e[l])!=null?g:e[l]=$M(l,c);n("rim:"+l,h,t,o.x,a,o.y);let u=c*Math.sqrt(3)/2,f=Math.min(1,(a-5)/120);for(let m=0;m<6;m++){if(!(o.exposed&1<<m))continue;let{x:v,z:y,yaw:_}=pm[m],T=o.x+v*u,b=o.y+y*u;if(m!==o.gate){let S=(x=s[l])!=null?x:s[l]=jM(l);n("panel:"+l,S,t,T,a*.5,b,1,(a-6)/120,1,_);continue}let R=(p=i[l])!=null?p:i[l]=ZM(l);n("portal:"+l,R,t,T,0,b,1,f,1,_);let C=o.door||0;if(C<1)for(let S of Xn){let M=1-C,I=S*(59-29.5*M);n("gateLeaf",r,t,T+y*I,0,b-v*I,M,f,1,_)}}}}function gm(n){let e=new Uint8Array(512),i=new zt;function s(h,u){for(let f=1;f<u.length;f++){let[d,g]=u[f-1],[x,p]=u[f];for(let m=d;m<=x;m++){i.setHex(g).lerp(r.setHex(p),(m-d)/(x-d)).convertLinearToSRGB();let v=(h+m)*4;e[v]=Math.round(i.r*255),e[v+1]=Math.round(i.g*255),e[v+2]=Math.round(i.b*255),e[v+3]=255}}}let r=new zt;s(0,[[0,1451570],[7,2768978],[21,3689822],[55,4414571],[60,3031375],[61,2176066],[62,6862532],[63,4348007]]),s(64,[[0,1649205],[34,3425875],[48,6651532],[55,7375252],[63,4544614]]);let{uv:o,position:a,normal:c}=n.attributes;for(let h=0;h<a.count;h++){let u=c.getY(h)>.5,f=u?Math.hypot(a.getX(h),a.getZ(h)):a.getY(h)+.5;o.setXY(h,(.5+f*63)/64,u?.75:.25)}let l=new ni(e,64,2);return l.colorSpace=Re,l.magFilter=l.minFilter=dn,l.needsUpdate=!0,l}function No(n,t=0,e=0){if(t){KM(n,t===2),e===3&&tb(n);return}e===1&&QM(n);let{box:i,tube:s,steel:r,blue:o,cyan:a,roof:c,white:l,ink:h}=n;s(o,0,32,0,192,34,192),s(h,0,57,0,157,22,157),s(a,0,71,0,155,6,155),s(r,0,85,0,166,22,166);for(let u of[-1,1])for(let f of[-1,1])i(r,u*65,58,f*59,38,86,38),i(o,u*65,106,f*59,40,12,40),i(l,u*65,114,f*59,16,4,16);s(h,0,110,0,100,32,100),s(o,0,131,0,116,14,116),s(a,0,142,0,96,8,96),s(c,0,153,0,102,14,102),s(h,-64,165,-58,5,120,5),i(o,-39,209,-58,50,28,4),i(l,-39,210,-55,12,12,3,.785);for(let u of[-1,1])for(let f=-2;f<=2;f++)i(h,f*20,47,u*86,16,22,7),i(a,f*20,51,u*90,11,7,3),i(c,u*78,86,f*20,13,12,16)}function xm({tube:n,ink:t,roof:e,steel:i}){n(t,49,0,0,10,83,10,Math.PI/2);for(let s=0;s<5;s++)n(e,23+s*6,0,0,13,3,13,Math.PI/2);n(i,86,0,0,15,18,15,Math.PI/2)}function KM({box:n,tube:t,steel:e,blue:i,cyan:s,roof:r,gold:o,white:a,ink:c},l){let f=l?4849635:o,d=(g,x,p,m)=>t(g,0,x,0,p,m,p);d(c,30,208,30),d(i,65,199,40),d(1321014,91,194,15),d(s,94,196,6),d(e,105,207,14),d(c,119,142,14),d(l?f:i,130,136,8),d(e,141,148,14),d(r,154,112,12);for(let g of[-1,1]){n(1321014,0,46,g*99,76,60,11);for(let x of[-1,1])n(e,x*15,42,g*106,27,47,5),n(r,x*15,55,g*109,23,4,2),n(f,x*32,43,g*106,4,32,4),n(i,x*11,76,g*106,28,9,5,x*.43),n(a,x*10,77,g*109,23,5,3,x*.43);for(let x=-2;x<=2;x++)n(s,x*18,93,g*99,14,7,5);n(e,g*98,60,0,20,87,74),n(1321014,g*109,63,0,5,50,57);for(let x=-1;x<=1;x++)n(r,g*113,65+x*12,0,6,5,50);n(i,g*99,107,0,29,13,80);for(let x of[-1,1]){let p=g*73,m=x*65;if(n(c,p,63,m,48,96,47),n(i,p,72,m,52,62,51),n(e,p,34,m,56,37,54),n(r,p,109,m,51,13,51),!l){n(c,p,118,m,36,6,34);for(let v=-1;v<=1;v++)n(e,p+v*10,123,m,6,6,29);n(o,p,91,x*92,36,7,4),n(o,g*100,91,m,4,7,36);continue}n(1321014,p,124,m,42,34,42),n(f,p,129,m,44,12,44),n(i,p,144,m,49,14,47),n(9549256,p,153,m,34,5,33),n(1321014,p,157,m,23,4,21),n(f,p,160,m,16,3,14),n(9549256,g*102,83,m,13,111,32,g*.12),n(c,g*111,73,m,9,85,18,g*.12),n(f,g*116,73,m,4,67,7,g*.12),n(1321014,p,76,x*92,25,78,8),n(f,p,80,x*97,9,60,4),n(o,p,50,x*100,22,7,4)}if(l){n(c,g*98,122,0,24,18,71);for(let x=-2;x<=2;x++)n(f,g*111,122,x*13,4,9,8);n(i,0,115,g*93,94,10,23),n(o,0,122,g*94,40,4,10)}}t(c,-88,178,-71,5,116,5),n(i,-63,218,-71,50,29,4),n(a,-63,218,-68,12,12,3,.785)}function QM({box:n,ink:t,roof:e,gold:i,blue:s}){for(let r of[-1,1]){n(s,r*95,66,0,12,49,76),n(i,r*102,82,0,4,6,70);for(let o of[-1,1])n(e,r*65,67,o*81,32,65,8),n(t,r*65,73,o*86,24,28,3),n(i,r*65,80,o*89,25,8,4),n(i,r*65,116,o*59,30,6,13)}}function tb({box:n,ink:t,gold:e,cyan:i,steel:s}){for(let r of[-1,1]){n(t,r*96,119,0,27,18,69);for(let o=-2;o<=2;o++)n(s,r*96,130,o*13,29,16,7);for(let o of[-1,1])n(t,r*73,128,o*65,33,11,32),n(i,r*73,136,o*65,29,6,28),n(s,r*73,142,o*65,24,6,23),n(e,r*73,76,o*92,36,6,4)}}function ou({box:n,tube:t,steel:e,roof:i,gold:s,ink:r}){for(let o of[-1,1]){t(e,56*o,42,32,24,48,24);for(let a of[28,55,66])t(s,56*o,a,32,26,4,26);n(r,39*o,41,30,6,43,5);for(let a=0;a<5;a++)n(i,39*o,29+a*7,34,10,2,3)}n(r,0,29,0,116,26,96);for(let o of[-1,1])n(e,0,66,o*18,68,6,6,o*.48),n(e,0,80,o*18,58,6,6,-o*.48),t(r,o*51,54,-25,26,42,26),t(s,o*51,75,-25,28,6,28),t(r,o*15,117,0,27,10,27,Math.PI/2);for(let o=0;o<5;o++)n(i,0,19+o*4,86-o*6,60,4,7);for(let o of[-1,1])n(s,o*27,68,0,10,95,14,o*.38),n(i,o*38,54,26,13,68,14);n(e,0,106,0,68,10,38),t(s,0,77,0,19,43,19);for(let o=0;o<6;o++)n(s,(o%3-1)*23,48+Math.floor(o/3)*12,42,21,11,19)}function ym({box:n,ink:t,steel:e,gold:i,pair:s,apron:r,stack:o,gantry:a},c){if(c===2&&r(i),c===3)for(let l of s)o(l*89,0,91,i);if(c===4){a(-58,121,e,69);for(let l of[-46,-22,2,26,50])n(i,l,122,-47,13,12,5,.35)}c===5&&(a(0,156,i),n(t,0,137,0,35,23,26),n(i,0,137,14,24,9,4))}function au({box:n,steel:t,blue:e,cyan:i,roof:s,gold:r,white:o,ink:a}){n(e,0,42,0,125,52,96);for(let c of[-1,1]){n(t,c*60,43,0,9,56,103);for(let l=-1;l<=1;l++)n(a,c*65,48,26*l,4,23,20),n(i,c*68,48,26*l,3,15,14),n(t,c*(14+l*13+20),78-l*4,0,3,12,110);n(r,c*23,41,53,4,42,6)}n(a,0,90,0,11,6,114),n(t,0,66,57,64,5,20);for(let c=0;c<3;c++)n(s,0,19+c*5,76-c*8,46,5,9);for(let c of[-1,1])n(s,c*32,77,0,72,9,107,-c*.31);n(a,0,39,50,38,47,6);for(let c of[-1,1])n(i,c*43,48,49,22,12,5);n(o,0,74,56,34,8,4),n(o,0,74,56,8,32,4)}function _m({box:n,steel:t,white:e,blue:i,cyan:s,pair:r,apron:o,bay:a,tower:c,array:l},h){if(h===2&&o(i),h===3)for(let u of r)a(u*87,0,55,i);if(h===4){l(0,111,-30,s);for(let u of r)n(t,u*46,90,37,5,63,6),n(i,u*36,116,37,23,17,5),n(e,u*36,116,40,7,7,3,.785)}h===5&&(c(-79,-50,124,s),c(79,-50,124,s),n(i,0,129,-50,127,13,13))}function cu({box:n,tube:t,steel:e,blue:i,roof:s,gold:r,ink:o}){n(e,0,48,0,134,64,102),n(i,0,82,0,141,10,108);for(let a of[-1,1]){for(let c=0;c<4;c++)n(s,a*69,50,c*25-38,6,64,6);n(o,a*33,88,18,54,5,39);for(let c=0;c<6;c++)n(s,a*33,93,c*6+3,46,6,3);t(r,a*38,113,-28,21,8,21),t(o,a*38,128,-28,16,5,16),n(o,a*32,43,52,52,49,5),n(r,a*32,70,55,52,5,3),t(o,a*38,100,-28,20,56,20),t(s,a*38,122,-28,22,8,22);for(let c=0;c<5;c++)n(s,a*32,25+c*8,55,46,2,2)}}function vm({box:n,ink:t,steel:e,gold:i,pair:s,apron:r,bay:o,stack:a,gantry:c},l){if(l===2&&r(i),l===3)for(let h of s)o(h*91,5,71,e);l===4&&(a(-38,-64,124,i,19),a(38,-64,124,i,19)),l===5&&(c(19,151,i,94),n(t,18,132,19,35,23,23),n(i,18,116,19,12,18,11))}function lu({box:n,tube:t,steel:e,blue:i,cyan:s,roof:r,gold:o,white:a,ink:c}){for(let l=0;l<12;l++){let h=l*Math.PI/6;t(l%2?s:o,Math.cos(h)*74,26,Math.sin(h)*74,6,6,6)}n(e,61,37,-42,26,43,35);for(let l=0;l<4;l++)n(a,61,23+l*9,-23,23,4,3);t(c,-54,127,-47,30,4,30,.35),t(s,-54,132,-47,7,9,7),t(c,63,54,39,3,72,3),n(o,48,83,39,32,9,8,.18),t(c,0,18,0,161,5,161),t(a,0,21,0,119,2,119),t(e,0,23,0,108,2,108);for(let l of[-1,1])n(a,l*20,25,0,9,2,64);n(a,0,25,0,42,2,9),n(i,-54,48,-47,32,66,32),n(c,-54,87,-47,46,20,46),n(s,-54,89,-47,47,8,47),n(r,-54,101,-47,51,7,51),t(o,-54,114,-47,5,22,5)}function Mm({box:n,ink:t,blue:e,gold:i,cyan:s,pair:r,apron:o,bay:a,tower:c,array:l},h){if(h===2&&o(s),h===3)for(let u of r)a(u*91,5,29,e,27,88);h===4&&l(57,81,-43,i,40),h===5&&(c(30,-85,118,s),n(t,-10,104,-85,64,9,16),n(i,-40,111,-85,9,9,9))}function hu({box:n,steel:t,light:e,blue:i,aqua:s,disk:r,rim:o}){let a=s;o(0,26,0,130,a);let c=4;for(let h=0;h<c;h++)r(h%2?t:i,0,47+h*16,0,94-h*5,14),r(a,0,55+h*16,0,96-h*5,5);r(a,0,46+16*c,0,58,14);let l=3;for(let h=0;h<l;h++){let u=h*Math.PI*2/l,f=59*Math.cos(u),d=59*Math.sin(u);n(e,f,66,d,16,56,16),n(a,f,97,d,16,8,16)}}function bm({box:n,disk:t,light:e,white:i,cyan:s,pair:r,apron:o,dish:a,fin:c,halo:l},h){if(h===2&&o(s),h===3)for(let u of r)c(u*87,0,121,s);if(h===4){a(0,-76,91,i);for(let u of r)n(e,u*56,80,58,10,113,14,u*.16),n(s,u*46,137,58,17,11,20)}h===5&&(l(122,s,77),t(i,0,157,0,24,21))}function uu({box:n,dark:t,light:e,white:i,gold:s,red:r,green:o,pair:a,disk:c,cabin:l}){l(0,-9,119,83,51,o),n(t,0,47,37,84,48,7);for(let h=0;h<4;h++)n(e,0,67-h*8,42,76,3,3);for(let h of a)n(s,h*48,47,39,6,44,5);for(let h of a)c(i,h*31,84,0,44,5),c(r,h*31,88,0,23,5)}function Sm({disk:n,white:t,red:e,green:i,pair:s,apron:r,bay:o,array:a,gantry:c},l){if(l===2&&r(i),l===3)for(let h of s)o(h*84,-9,38,i);l===4&&a(0,109,-40,e),l===5&&(c(-55,116,i),n(t,0,133,-55,50,16),n(e,0,144,-55,28,7))}function fu({tube:n,dark:t,steel:e,blue:i,white:s,aqua:r,disk:o,cabin:a}){a(0,0,95,76,42,i);let c=106;o(e,0,c-25,0,26,49),n(t,0,c,0,100,12,100,.58),n(s,-4,c+6,0,96,7,96,.58),n(r,-12,c+20,0,9,44,9,.58)}function wm({blue:n,cyan:t,pair:e,apron:i,tower:s,array:r,dish:o},a){if(a===2&&i(t),a===3)for(let c of e)o(c*81,0,79,t,53);a===4&&r(0,68,-71,n),a===5&&(s(-58,-63,135,t),r(0,145,-63,t,74),s(58,-63,135,t))}function du({dark:n,blue:t,gold:e,aqua:i,disk:s,rim:r,mast:o}){r(0,30,0,134,e);for(let a=0;a<6;a++){let c=a*Math.PI/3,l=43*Math.cos(c),h=43*Math.sin(c);s(t,l,60,h,37,42),r(l,81,h,38,i),s(n,l,94,h,27,5)}o(0,0,47,71,i)}function Tm({box:n,disk:t,ink:e,steel:i,blue:s,gold:r,cyan:o,pair:a,apron:c,stack:l,halo:h},u){if(u===2&&c(r),u===3)for(let f of a)l(f*88,0,67,o,40);if(u===4){l(0,-85,99,r,31);for(let f of a)n(i,f*38,113,42,14,46,14),t(s,f*38,140,42,37,13),t(o,f*38,149,42,32,5),t(e,f*38,153,42,23,4)}u===5&&(t(i,0,131,0,34,39),h(148,o,72))}function pu({box:n,steel:t,blue:e,white:i,gold:s,pair:r,mast:o,cabin:a,cross:c}){a(0,-10,119,78,53,e),c(0,86,-10,i);for(let l of r)n(t,l*35,40,40,33,34,26);o(49,-6,83,46,s)}function Am({box:n,steel:t,blue:e,gold:i,pair:s,apron:r,bay:o,array:a,gantry:c},l){if(l===2&&r(i),l===3)for(let h of s)o(h*84,1,48,t);l===4&&a(0,88,-60,i),l===5&&(c(-22,143,e),n(i,-20,116,-22,12,35,14),n(i,-12,101,-22,24,9,14))}function mu({box:n,dark:t,steel:e,light:i,gold:s,disk:r,cabin:o}){o(0,-34,106,38,45,e);for(let c=0;c<2;c++){let l=(c-.5)*120/2,h=100,u=45;r(t,l,h/2+21,19,u,h);for(let f=0;f<4;f++)r(f%2?i:s,l,35+f*h/5,19,u+4,8);r(e,l,h+22,19,u+2,9)}n(s,0,133,19,74,9,9)}function Em({box:n,steel:t,red:e,gold:i,pair:s,apron:r,stack:o,array:a},c){if(c===2&&r(i),c===3)for(let l of s)o(l*80,14,92,i);c===4&&a(0,94,-46,i),c===5&&(o(-51,-67,152,e,23),o(51,-67,152,e,23),n(t,0,94,-67,106,12,14))}function gu({dark:n,steel:t,light:e,aqua:i,disk:s,cabin:r}){r(0,-34,106,38,45,t);for(let a=0;a<3;a++){let c=(a-1)*120/3,l=100,h=34;s(n,c,l/2+21,19,h,l);for(let u=0;u<4;u++)s(u%2?e:i,c,35+u*l/5,19,h+4,8);s(t,c,l+22,19,h+2,9)}}function Cm({box:n,blue:t,cyan:e,pair:i,apron:s,stack:r,array:o,gantry:a},c){if(c===2&&s(e),c===3)for(let l of i)r(l*86,0,114,e,34);c===4&&o(0,95,-56,e),c===5&&(a(-31,149,t),n(e,0,149,-20,98,6,3))}function xu({steel:n,gold:t,green:e,pair:i,cabin:s,crate:r}){s(0,-32,108,46,43,e);for(let o of i)r(o*27,36,24,t);r(0,63,24,n)}function Rm({box:n,ink:t,steel:e,green:i,gold:s,pair:r,apron:o,bay:a,tower:c,gantry:l},h){if(h===2&&o(s),h===3)for(let u of r)a(u*81,-17,42,i);if(h===4){l(-62,88,s,52),n(e,0,78,-17,96,7,38);for(let u of r)n(s,u*22,93,-17,38,24,32),n(t,u*22,93,-17,8,26,34)}h===5&&(c(-77,36,103,s),a(76,40,68,i,31,40))}function yu({gold:n,green:t,pair:e,disk:i,crate:s,crane:r}){r(n,111);for(let o of e)s(o*21,36,37,t);i(n,4,89,-10,34,10)}function Im({box:n,steel:t,green:e,gold:i,pair:s,apron:r,bay:o,stack:a},c){if(c===2&&r(i),c===3)for(let l of s)o(l*87,17,49,t);if(c===4&&a(0,-68,94,e,41),c===5){for(let l of s)n(e,l*34,115,-62,17,79,48,l*.53),n(i,l*47,149,-62,22,9,54);n(t,0,90,-62,54,37,44)}}function _u({box:n,steel:t,white:e,red:i,pair:s,cabin:r,cross:o}){r(0,-10,119,78,53,e),o(0,86,-10,i);for(let a of s)n(t,a*35,40,40,33,34,26)}function Pm({box:n,steel:t,white:e,red:i,pair:s,apron:r,bay:o,tower:a,dish:c},l){if(l===2&&r(e),l===3)for(let h of s)o(h*83,0,45,e);l===4&&(c(-55,-60,98,e),n(i,0,41,61,32,5,9),n(i,0,41,61,9,5,30),n(t,0,29,61,36,18,32)),l===5&&(a(52,-50,123,i),n(t,0,85,-40,21,23,12),n(e,0,114,-40,59,49,14),n(i,0,114,-31,34,11,4),n(i,0,114,-31,11,34,4))}function vu({box:n,green:t,pair:e,cabin:i,crate:s}){i(0,-32,108,46,43,t);for(let r of e)s(r*27,36,24,t);for(let r of e)n(t,0,81,-32+r*15,113,7,36,r*.1)}function Lm({green:n,gold:t,pair:e,apron:i,bay:s,tower:r,array:o},a){if(a===2&&i(n),a===3)for(let c of e)s(c*80,-22,33,n);a===4&&o(0,100,-39,t),a===5&&(r(-72,42,101,t),r(72,42,101,t))}function Mu({box:n,light:t,gold:e,red:i,crane:s}){s(e,83),n(t,0,44,27,87,11,53),n(i,0,56,27,66,14,40)}function Dm({box:n,ink:t,steel:e,gold:i,cyan:s,pair:r,apron:o,stack:a,gantry:c},l){if(l===2&&o(i),l===3)for(let h of r)a(h*85,8,63,i,34);if(l===4&&c(-51,122,e,75),l===5)for(let h of r)n(e,h*63,93,37,14,109,15,h*.24),n(i,h*42,148,37,37,13,19),n(t,h*27,128,37,12,39,17),n(s,h*27,106,37,9,6,12)}function bu({box:n,dark:t,light:e,blue:i,gold:s,pair:r,rim:o,cabin:a}){a(0,-9,119,83,51,i),n(t,0,47,37,84,48,7);for(let c=0;c<4;c++)n(e,0,67-c*8,42,76,3,3);for(let c of r)n(s,c*48,47,39,6,44,5);o(0,84,0,38,s)}function Um({box:n,steel:t,white:e,blue:i,gold:s,cyan:r,pair:o,apron:a,bay:c,array:l,gantry:h},u){if(u===2&&a(i),u===3)for(let f of o)c(f*85,0,58,i);if(u===4&&l(0,105,-30,e),u===5){h(47,105,i,73),n(s,0,105,58,62,8,4);for(let f of o)n(t,f*42,90,29,39,13,59),n(i,f*42,100,29,42,9,61),n(r,f*42,93,60,31,5,4)}}function Su({box:n,steel:t,white:e,gold:i,red:s,pair:r,disk:o,rim:a,mast:c}){o(t,0,34/2+10,0,95,14),a(0,34,0,146,i);for(let h of r){n(e,h*20,47,0,10,3,61);for(let u of r)a(h*54,30,u*49,14,i)}n(e,0,47,0,42,3,10),c(64,0,42,46,s),n(i,51,82,0,28,11,4)}function Nm({steel:n,white:t,gold:e,pair:i,apron:s,bay:r,stack:o,tower:a,dish:c},l){if(l===2&&s(e),l===3)for(let h of i)o(h*88,-28,36,e,24);l===4&&r(0,-84,42,n,84,23),l===5&&(a(-72,-42,95,e),c(42,-76,81,t))}function wu({box:n,dark:t,light:e,blue:i,gold:s,pair:r,cabin:o}){o(0,-9,119,83,75,i),n(t,0,47,37,84,48,7);for(let a=0;a<4;a++)n(e,0,67-a*8,42,76,3,3);for(let a of r)n(s,a*48,47,39,6,44,5);for(let a=-2;a<=2;a++)n(e,24*a,114-4*a*a,-9,23,7,85)}function Bm({box:n,ink:t,steel:e,white:i,blue:s,gold:r,pair:o,apron:a,bay:c,gantry:l},h){if(h===2&&a(s),h===3)for(let u of o)c(u*87,-8,69,s);if(h===4&&l(-56,107,r),h===5){for(let u of o)n(e,u*76,88,27,17,93,17),n(s,u*38,143,27,86,12,39,-u*.25),n(i,u*38,149,27,64,4,32,-u*.25),n(r,u*32,155,27,12,5,33,-u*.25);n(t,0,157,27,26,13,41)}}function Tu({blue:n,gold:t,pair:e,mast:i,cabin:s,crate:r}){s(0,-32,108,46,43,n);for(let o of e)r(o*27,36,24,t);i(-47,-26,72,52,t)}function Fm({blue:n,gold:t,cyan:e,pair:i,apron:s,bay:r,tower:o,array:a,dish:c},l){if(l===2&&s(t),l===3)for(let h of i)r(h*82,-9,47,n);l===4&&a(0,75,-60,t),l===5&&(o(70,-48,123,e),c(-71,43,84,t))}function Au({tube:n,steel:t,red:e,pair:i,disk:s,rim:r,cabin:o}){o(0,-10,119,78,53,e);for(let a of i)s(t,a*30,50,45,24,51),n(e,a*30,79,37,17,43,17,Math.PI/2);r(0,85,0,48,e),n(t,18,110,0,13,70,13,-1.17)}function Om({box:n,red:t,pair:e,apron:i,stack:s,tower:r,array:o},a){if(a===2&&i(t),a===3)for(let c of e)s(c*87,6,86,t,35);a===4&&o(0,83,-57,t),a===5&&(r(-65,-43,128,t),r(65,-43,128,t),n(t,0,119,-43,109,11,14))}function Eu({box:n,light:t,white:e,gold:i,red:s,pair:r,disk:o,mast:a,cabin:c}){c(0,0,95,76,42,e),a(0,0,73,80,i),n(t,0,141,0,87,4,5);for(let l of r)o(e,l*43,142,0,21,15);n(s,-19,120,0,37,12,6)}function zm({box:n,tube:t,disk:e,steel:i,white:s,red:r,cyan:o,pair:a,apron:c,tower:l,array:h,dish:u},f){if(f===2&&c(s),f===3)for(let d of a)u(d*81,4,80,s);if(f===4&&h(0,87,-59,o),f===5){l(-57,-58,121,o),n(i,58,86,-58,11,159,11);for(let d of[-1,0,1])t(s,58,152,-58,8,75,8,d*Math.PI/3);e(r,58,175,-58,13,10)}}function Cu({box:n,light:t,blue:e,aqua:i,red:s,pair:r,mast:o,cabin:a}){a(0,0,95,76,42,e);for(let c of r){o(31*c,0,72,88,s);for(let l=0;l<3;l++)n(l===1?t:i,31*c,96+l*20,0,36-l*5,6,8)}}function km({box:n,steel:t,white:e,blue:i,cyan:s,pair:r,apron:o,tower:a,array:c,dish:l},h){if(h===2&&o(s),h===3)for(let u of r)c(u*80,66,14,i,34),n(t,u*80,27,14,13,49,16);h===4&&l(0,-67,107,e),h===5&&(a(0,-83,139,s),c(0,170,-83,s,76))}function Ru({box:n,light:t,blue:e,aqua:i,red:s,mast:r,cabin:o}){o(0,0,95,76,42,e);for(let a of[0]){r(31*a,0,72,88,s);for(let c=0;c<3;c++)n(c===1?t:i,31*a,96+c*20,0,36-c*5,6,8)}}function Vm({white:n,blue:t,cyan:e,pair:i,apron:s,array:r,dish:o,fin:a},c){if(c===2&&s(e),c===3)for(let l of i)a(l*83,0,94,t);c===4&&r(0,83,-70,e),c===5&&(o(-65,-52,130,n,58),o(65,-52,130,n,58))}function Iu({tube:n,dark:t,steel:e,blue:i,aqua:s,red:r,disk:o,mast:a,cabin:c}){c(0,0,95,76,73,i);let l=130;o(e,0,l-25,0,26,49),n(t,0,l,0,100,12,100,.58),n(i,-4,l+6,0,96,7,96,.58),n(s,-12,l+20,0,9,44,9,.58),a(50,32,24,118,r)}function Hm({blue:n,violet:t,pair:e,apron:i,bay:s,tower:r,array:o},a){if(a===2&&i(n),a===3)for(let c of e)s(c*79,0,81,n);a===4&&o(0,90,-72,t),a===5&&(r(-76,-42,142,t),r(76,-42,142,t))}function Pu({dark:n,steel:t,light:e,gold:i,red:s,green:r,disk:o,mast:a,cabin:c}){c(0,-34,106,38,45,r);for(let h=0;h<2;h++){let u=(h-.5)*120/2,f=56,d=45;o(n,u,f/2+21,19,d,f);for(let g=0;g<4;g++)o(g%2?e:i,u,35+g*f/5,19,d+4,8);o(t,u,f+22,19,d+2,9)}a(53,-22,60,48,s)}function Gm({green:n,gold:t,pair:e,apron:i,bay:s,stack:r,array:o,gantry:a},c){if(c===2&&i(t),c===3)for(let l of e)s(l*80,9,53,n);c===4&&r(-21,-75,90,t),c===5&&(a(-37,128,n),o(0,148,-37,t,56))}function Lu({dark:n,steel:t,light:e,gold:i,disk:s,mast:r,cabin:o}){o(0,-34,106,38,45,t);for(let c=0;c<2;c++){let l=(c-.5)*120/2,h=100,u=45;s(n,l,h/2+21,19,u,h);for(let f=0;f<4;f++)s(f%2?e:i,l,35+f*h/5,19,u+4,8);s(t,l,h+22,19,u+2,9),r(l,19,h+25,36,i)}}function Wm({disk:n,steel:t,cyan:e,pair:i,apron:s,array:r,gantry:o,fin:a},c){if(c===2&&s(e),c===3)for(let l of i)a(l*84,0,98,e);if(c===4&&r(0,97,-41,e),c===5){o(-56,132,t,69);for(let l of[-2,-1,0,1,2])n(e,l*25,151,-56,14,28)}}function Du({box:n,dark:t,light:e,blue:i,gold:s,red:r,pair:o,cabin:a}){a(0,-9,119,83,51,i),n(t,0,47,37,84,48,7);for(let c=0;c<4;c++)n(e,0,67-c*8,42,76,3,3);for(let c of o)n(s,c*48,47,39,6,44,5);for(let c of o)n(r,c*38,103,25,8,61,9,c*.42)}function Xm({box:n,steel:t,white:e,blue:i,red:s,gold:r,pair:o,apron:a,tower:c,gantry:l},h){if(h===2&&a(s),h===3)for(let u of o)c(u*86,-21,66,r);if(h===4&&l(-55,95,t,46),h===5)for(let u of o)n(i,u*72,89,-54,15,173,16),n(e,u*72,177,-54,17,8,18),n(r,u*39,132,-54,93,6,7,u*.74),n(t,u*50,124,-54,67,4,6,u*.95)}function Uu({tube:n,steel:t,blue:e,aqua:i,pair:s,disk:r,rim:o,cabin:a}){a(0,-10,119,78,53,e);for(let c of s)r(t,c*30,50,45,24,51),n(i,c*30,79,37,17,43,17,Math.PI/2);o(0,84,-15,55,i)}function qm({disk:n,steel:t,blue:e,cyan:i,pair:s,apron:r,stack:o,array:a,gantry:c},l){if(l===2&&r(e),l===3)for(let h of s)o(h*86,3,69,i,36);l===4&&a(0,93,-59,e),l===5&&(c(-56,122,i,65),n(t,0,136,-56,49,21),n(i,0,149,-56,36,6))}function Nu({blue:n,white:t,pair:e,cabin:i,crate:s,crane:r}){r(n,111);for(let o of e)s(o*21,36,37,n);i(53,-14,30,35,62,t)}function Ym({box:n,ink:t,steel:e,white:i,blue:s,red:r,gold:o,pair:a,apron:c,bay:l,tower:h},u){if(u===2&&c(o),u===3)for(let f of a)l(f*87,12,40,s);if(u===4&&h(-62,-48,102,o),u===5){n(e,61,95,-51,16,184,17),n(o,-4,165,-51,174,14,15,-.09),n(s,65,178,-51,42,23,31),n(t,-48,137,-51,4,53,5),n(t,-16,135,-51,4,53,5),n(r,-32,102,-51,56,29,28);for(let f of a)n(i,-32+f*19,102,-36,5,27,3)}}function Bu({box:n,steel:t,light:e,blue:i,gold:s,disk:r,rim:o}){let a=s;o(0,26,0,130,a);let c=6;for(let h=0;h<c;h++)r(h%2?t:i,0,47+h*16,0,94-h*5,14),r(a,0,55+h*16,0,96-h*5,5);r(a,0,46+16*c,0,58,14);let l=3;for(let h=0;h<l;h++){let u=h*Math.PI*2/l,f=59*Math.cos(u),d=59*Math.sin(u);n(e,f,66,d,16,56,16),n(a,f,97,d,16,8,16)}}function Zm({disk:n,white:t,gold:e,pair:i,apron:s,stack:r,fin:o,halo:a},c){if(c===2&&s(e),c===3)for(let l of i)o(l*89,0,114,e);c===4&&r(0,-85,107,e),c===5&&(a(141,e,96),n(t,0,174,0,24,20))}function Fu({box:n,steel:t,light:e,blue:i,white:s,disk:r,rim:o,cross:a}){o(0,26,0,130,6553518);let l=3;for(let u=0;u<l;u++)r(u%2?t:i,0,47+u*16,0,94-u*5,14),r(6553518,0,55+u*16,0,96-u*5,5);r(6553518,0,46+16*l,0,58,14),a(0,55+16*l,0,s);let h=3;for(let u=0;u<h;u++){let f=u*Math.PI*2/h,d=59*Math.cos(f),g=59*Math.sin(f);n(e,d,66,g,16,56,16),n(6553518,d,97,g,16,8,16)}}function Jm({box:n,white:t,cyan:e,pair:i,apron:s,dish:r,fin:o,halo:a},c){if(c===2&&s(e),c===3)for(let l of i)o(l*86,0,98,6553518);c===4&&r(0,-80,101,6553518),c===5&&(a(115,6553518,87),n(t,0,150,0,49,9,11),n(t,0,150,0,10,9,49))}function Ou({box:n,steel:t,light:e,blue:i,disk:s,rim:r}){r(0,26,0,130,6401023);let a=3;for(let l=0;l<a;l++)s(l%2?t:i,0,47+l*16,0,94-l*5,14),s(6401023,0,55+l*16,0,96-l*5,5);s(6401023,0,46+16*a,0,58,14);let c=6;for(let l=0;l<c;l++){let h=l*Math.PI*2/c,u=59*Math.cos(h),f=59*Math.sin(h);n(e,u,66,f,16,56,16),n(6401023,u,97,f,16,8,16)}}function jm({box:n,disk:t,ink:e,steel:i,blue:s,cyan:r,pair:o,apron:a,stack:c,array:l,halo:h},u){if(u===2&&a(s),u===3)for(let f of o)c(f*89,0,84,6401023);if(u===4){l(0,99,-78,r);for(let f of o)n(e,f*43,96,0,6,57,6),t(s,f*43,124,0,24,8),n(r,f*43,128,0,50,5,6,f*.25),n(e,f*43,129,0,6,6,51)}u===5&&(t(i,0,117,0,23,39),h(134,6401023,72))}function zu({box:n,steel:t,light:e,violet:i,pair:s,disk:r,rim:o}){let a=i;o(0,26,0,130,a);for(let c of s)n(t,c*48,84,0,23,94,43,c*.15),n(a,c*35,87,0,7,84,44,c*.15),n(e,c*43,130,0,31,13,49);r(a,0,43,0,49,6)}function $m({box:n,disk:t,steel:e,violet:i,pair:s,apron:r,stack:o,fin:a},c){if(c===2&&r(i),c===3)for(let l of s)a(l*84,0,120,i);c===4&&o(0,-67,81,i,40),c===5&&(n(e,0,144,0,122,19,43),n(i,0,144,23,91,8,5),t(i,0,161,0,33,16))}function ku({box:n,steel:t,white:e,gold:i,aqua:s,red:r,pair:o,disk:a,rim:c,mast:l}){a(t,0,74/2+10,0,95,54),c(0,74,0,146,s);for(let u of o){n(e,u*20,87,0,10,3,61);for(let f of o)c(u*54,70,f*49,46,s)}n(e,0,87,0,42,3,10),l(64,0,82,46,r),n(i,51,122,0,28,11,4)}function Km({box:n,blue:t,cyan:e,pair:i,apron:s,bay:r,tower:o,fin:a},c){if(c===2&&s(e),c===3)for(let l of i)a(l*93,0,75,e);c===4&&r(0,-87,75,t,76,22),c===5&&(o(-73,-56,136,e),o(73,-56,136,e),n(e,0,133,-56,115,8,12))}function Vu({box:n,dark:t,light:e,aqua:i,rim:s}){let r=i;s(0,26,0,130,r);for(let o=-2;o<=2;o++){let a=105-17*Math.abs(o);n(t,24*o,40+a/2,0,20,a,72);for(let c=0;c<5;c++)n(r,24*o,a+31-c*8,37,13,3,3);n(e,24*o,a+40,0,19,4,66)}}function Qm({box:n,steel:t,blue:e,cyan:i,pair:s,apron:r,bay:o,array:a},c){if(c===2&&r(i),c===3)for(let l of s)o(l*84,-3,99,e);if(c===4&&a(0,110,-71,i),c===5){for(let l of s){n(t,l*65,92,-42,21,177,32);for(let h of[124,141,158,175])n(i,l*65,h,-42,23,7,33)}n(e,0,181,-42,152,12,33),n(i,0,188,-42,92,5,22)}}var $c={core:No,mine:ou,barracks:au,factory:cu,airport:lu,lab:hu,training:uu,radar:fu,hive:du,repair:pu,generator:mu,battery:gu,supply:xu,recycler:yu,hospital:_u,reserve:vu,garageMod:Mu,garage:bu,helipad:Su,hangar:wu,dispatch:Tu,fire:Au,weather:Eu,comms:Cu,relay:Ru,intel:Iu,backup:Pu,substation:Lu,bridge:Du,pump:Uu,port:Nu,fusion:Bu,nano:Fu,swarm:Ou,warp:zu,skydeck:ku,compute:Vu},t0={mine:ym,barracks:_m,factory:vm,airport:Mm,lab:bm,training:Sm,radar:wm,hive:Tm,repair:Am,generator:Em,battery:Cm,supply:Rm,recycler:Im,hospital:Pm,reserve:Lm,garageMod:Dm,garage:Um,helipad:Nm,hangar:Bm,dispatch:Fm,fire:Om,weather:zm,comms:km,relay:Vm,intel:Hm,backup:Gm,substation:Wm,bridge:Xm,pump:qm,port:Ym,fusion:Zm,nano:Jm,swarm:jm,warp:$m,skydeck:Km,compute:Qm};function Hu(n,t,{box:e,tube:i}){var S,M;let g=[-1,1],x=(I,D,A,B,N,k)=>i(I,D,A,B,N,k,N);function p(I,D=82){e(4480368,0,15,D,102,12,29);for(let A of g)e(1386550,A*42,25,D,18,15,26),e(I,A*42,34,D,16,4,22),e(10335164,A*18,22,D,24,3,4)}if(t===4)for(let I of g)e(1386550,I*42,42,82,12,13,13),e(3667693,I*42,51,82,14,6,14),e(10335164,I*42,56,82,13,4,13);function m(I,D,A,B,N=36,k=54){e(1386550,I,10,D,N+6,13,k+5),e(B,I,A/2+10,D,N,A,k),e(10335164,I,A+11,D,N+3,5,k+3),e(1386550,I,A+15,D,N-5,4,k-5);for(let tt=-1;tt<=1;tt++)e(4480368,I+tt*N*.23,A+18,D,N*.14,4,k-11);e(1386550,I,A*.66+8,D+k/2,N-4,14,5),e(3667693,I,A*.66+8,D+k/2+3,N-10,6,2)}function v(I,D,A,B,N=29){x(1386550,I,A/2+5,D,N,A);for(let k of[18,A-8])x(B,I,k,D,N+3,9);x(4480368,I,A+5,D,N+5,7),x(B,I,A+11,D,N-6,6)}function y(I,D,A,B){e(4480368,I,A/2,D,19,A,21),e(1386550,I,A,D,38,25,34),e(B,I,A+2,D,39,9,35),e(10335164,I,A+16,D,43,6,40),e(1386550,I+10,A+29,D,4,24,4),e(14370870,I+10,A+43,D,7,6,7)}function _(I,D,A,B,N=62){e(4480368,I,D/2,A,10,D,10),e(1386550,I,D,A,N,30,10);for(let k=-2;k<=2;k++)e(B,I+k*N*.19,D,A+6,N*.14,22,3);e(10335164,I,D+17,A,N+3,4,13)}function T(I,D,A,B=84){for(let N of g)e(4480368,N*B,D/2,I,13,D,17),e(A,N*B,D*.65,I,16,25,19),e(1386550,N*B,14,I,27,21,30);e(A,0,D,I,B*2+21,17,19),e(1386550,0,D-12,I,B*2,7,16);for(let N of g)e(15069165,N*(B-12),D,I+10,18,6,3)}function b(I,D,A,B,N=44){e(4480368,I,A/2,D,11,A,11),i(1386550,I,A,D,N,10,N,.63),i(B,I-4,A+6,D,N-3,6,N-3,.63),i(10335164,I-10,A+15,D,5,22,5,.63)}function R(I,D,A,B){let N=Math.sign(I);e(1386550,I,13,D,34,18,31),e(4480368,I,A/2,D,23,A,24,N*.13),e(B,I,A/2,D+13,9,A-12,4,N*.13),e(10335164,I-N*A*.06,A,D,30,9,29),e(B,I-N*A*.06,A+8,D,19,7,20)}function C(I,D,A){x(1386550,0,I,0,A,11),x(D,0,I+7,0,A+2,6),x(4480368,0,I+14,0,A-6,8),x(D,0,I+22,0,A*.53,10)}(M=(S=t0)[n])==null||M.call(S,{box:e,tube:i,disk:x,ink:1386550,steel:4480368,light:10335164,white:15069165,blue:2188427,red:14370870,green:4944995,gold:16756521,cyan:3667693,violet:11109887,pair:g,apron:p,bay:m,stack:v,tower:y,array:_,gantry:T,dish:b,fin:R,halo:C},t)}function Kc(n,t,e){let i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)}function e0(n,t,e){let i=new Map,s=e.clone();s.clippingPlanes=[new Ve(new z(0,1,0),0)],s.clipShadows=!0;function r(c){return(l,h,...u)=>{let f=t===3?Math.sign(h):0;i.has(f)||i.set(f,Nn()),i.get(f)[c](l,h,...u)}}Hu(n,t,{box:r("box"),tube:r("tube")});let o=Array.from(i,([c,l])=>{let h=l.finish();h.computeBoundingBox();let u=h.boundingBox.getCenter(new z);return h.translate(-u.x,-u.y,-u.z),{shape:h,side:c,pivot:u}});return{draw:(c,l,h)=>{let u=l.assembly;s.clippingPlanes[0].constant=-h-2;let f=Kc(u,.83,.9)-Kc(u,.9,.99);for(let{shape:d,side:g,pivot:x}of o){let p=g>0?.09:0,m=Kc(u,.04+p,.69+p),v=1-Kc(u,.56+p,.88+p),y=(1-m)*(x.y*2+46),_=l.x+x.x+g*(10*v-3*f),T=l.y+x.z+(t===2?19:t===4?-5:0)*v,b=h+x.y-y+v*13-f*3;c(d,d,s,_,b,T,1,1,1,t===5?.28*v:0,-g*.26*v)}},parts:o,mat:s}}function Qe(n,t,e){let i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)}function eb(n,t){let e=new Map;function i(s){return(r,o,a,c,...l)=>{let h=Math.abs(o),u=Math.abs(c),f=a>=165,d=o===0&&c===0,g=h>=48?Math.sign(o):0,x=u>=48?Math.sign(c):0,p=f?"mast":d?"drum":g+":"+x,m=e.get(p);m||(m={name:p,sx:g,sz:x,builder:Nn()},e.set(p,m)),m.builder[s](r,o,a,c,...l)}}return No({...t,box:i("box"),tube:i("tube")},hn.formByTier[n],n),Array.from(e.values(),({builder:s,...r})=>{let o=s.finish();return o.computeBoundingBox(),{...r,shape:o}})}function nb({steel:n,ink:t,cyan:e,gold:i,roof:s}){let{box:r,tube:o,finish:a}=Nn();o(t,0,54,0,123,100,123),o(n,0,26,0,149,17,149),o(i,0,39,0,134,5,134),o(n,0,87,0,141,12,141);for(let c of[-1,1]){for(let l=-1;l<=1;l++)r(l?n:e,c*62,62,14*l,7,33,8),r(l?n:e,14*l,62,c*62,8,33,7);r(i,c*67,88,0,18,18,23),r(i,0,88,c*67,23,18,18)}for(let c=0;c<4;c++)o(n,0,103+c*13,0,108-c*10,9,108-c*10),o(e,0,109+c*13,0,96-c*10,4,96-c*10);o(s,0,155,0,65,10,65),o(e,0,163,0,48,6,48);for(let c of[-1,1])for(let l of[-1,1])r(n,c*47,70,l*47,17,86,17),r(i,c*47,112,l*47,20,10,20),o(s,c*47,126,l*47,10,18,10);return a()}function n0(n,t,e,i,s){let r=new Map,o=nb(t),a=n.clone();a.clippingPlanes=[new Ve(new z(0,1,0),0)],a.clipShadows=!0;function c(l,h){let u=l.upgradeProgress,f=h+1;a.clippingPlanes[0].constant=-f-15,e(s,i(0,-1),n,l.x,f,l.y);let d=Qe(u,.14,.44)-Qe(u,.55,.82);d>0&&e(o,o,a,l.x,f-166+186*d,l.y,1,1,1,Math.PI*1.5*Qe(u,.24,.78));let g=Qe(u,.84,.9)-Qe(u,.9,.98);for(let x of[!1,!0]){let p=x?l.tier:l.upgradeFrom;r.has(p)||r.set(p,eb(p,t));for(let v of r.get(p)){let{shape:y,name:_,sx:T,sz:b}=v,R=0,C=0,S=0,M=0,I=0;if(_==="mast")C=-245*(x?1-Qe(u,.65,.94):Qe(u,0,.24));else if(_==="drum"){let B=x?1-Qe(u,.48,.74):Qe(u,.22,.48);if(B===1)continue;C=-164*B-4*g,M=(x?-1:1)*B*Math.PI*.67}else{let B=T&&b,N=B?T===b?.05:.1:0,k=x?1-Qe(u,.46+N,.72+N):Qe(u,.14+N,.37+N);if(k===1)continue;let tt=x?1-Qe(u,.7+N*.6,.91+N*.4):Qe(u,.02+N,.2+N),K=(B?4:9)*tt-3*g-28*k;I=-T*tt*(B?.32:.39);let G=T*(B?72:96);R=T*K+G*(1-Math.cos(I))+78*Math.sin(I),C=78*(1-Math.cos(I))-G*Math.sin(I)-204*k+7*tt,S=b*K,T||(C+=16*tt)}let{min:D,max:A}=y.boundingBox;C+A.y*Math.cos(I)+(I<0?D.x:A.x)*Math.sin(I)<=15||e(y,y,a,l.x+R,f+C,l.y+S,1,1,1,M,I)}let m=x?1-Qe(u,.64,.91):Qe(u,0,.23);if(m<1){let v=-(l.yaw||0)+(x?-1:1)*m*Math.PI*.8,y=h+160-242*m-7*g;e(10+p,i(10+p),a,l.x,y,l.y,1,1,1,v),p||e("coreBarrel",i("coreBarrel"),a,l.x,y+35,l.y,1,1,1,v)}}}return c.dispose=l=>{for(let h of r.values())for(let{shape:u}of h)l(u);l(o),a.dispose()},c}function i0(n,t,e){let d=[-1,1],g=(T,b,R,C,S,M)=>e(T,b,R,C,S,M,S),x=(T,b,R,C,S)=>{g(1451571,T,b,R,C,10),g(S,T,b+5,R,C+2,4),g(4281700,T,b+9,R,C-5,5)},p=(T,b,R,C,S)=>{g(1451571,T,R+6,b,22,12),g(8492449,T,R+C/2,b,7,C),g(S,T,R+C,b,10,9)},m=(T,b,R,C,S,M)=>{t(1451571,T,24+S/2,b,R+4,S,C+4),t(M,T,24+S*.35,b,R,S*.7,C+6),t(8492449,T,S+24,b,R+8,5,C+8),t(4281700,T,S+28,b,R,4,C);for(let I of d){t(4320238,T,S+16,b+I*(C/2+2),R-9,6,3);for(let D=-1;D<2;D++)t(1451571,T+D*R*.25,S+16,b+I*(C/2+3),3,9,3);t(4281700,T+I*R*.5,S*.5+24,b,6,S,C+2)}},v=(T,b,R,C)=>{t(C,T,b,R,37,26,30);for(let S of d)t(1451571,T+S*11,b,R,4,28,32);t(16757293,T,b,R+16,9,5,2)},y=(T,b,R,C)=>{t(C,T,b,R,39,3,12),t(C,T,b,R,12,3,39)},_=(T,b)=>{for(let R of d)t(T,R*53,b/2+21,-12,13,b,19),t(4281700,R*53,31,-12,25,20,37);t(1451571,0,b+21,-12,137,17,23),t(T,0,b+24,1,139,9,6),t(8492449,4,b+2,-10,6,30,6),g(1451571,4,b-11,-10,36,12)};for(let[T,b,R]of[[5,184,1451571],[12,176,4281700],[18,164,1451571]])g(R,0,T,0,b,8);for(let T of d)for(let b=-1;b<=1;b++)t(b?16757293:8492449,b*18,22,75*T,12,3,5);$c[n]({box:t,tube:e,dark:1451571,steel:4281700,light:8492449,blue:2124948,white:13755102,gold:16757293,aqua:4320238,red:13517621,green:5075557,violet:9666815,pair:d,disk:g,rim:x,mast:p,cabin:m,crate:v,cross:y,crane:_})}function s0(n){let c=new We({vertexColors:!0,roughness:.72,metalness:.17,flatShading:!0}),l=new Ee(1,1,1,6),h=new We({map:gm(l),roughness:.77,flatShading:!0}),u=new We({color:5466993,roughness:.95}),f=new Map,d=new Map,g=["core","mine","barracks","factory","airport"],x=new Set,p=new Set,m=new Map;function v(G,nt){if(nt<=1)return G;let ut=m.get(G);return ut||(ut=[null,G,Symbol(),Symbol(),Symbol(),Symbol()],m.set(G,ut)),ut[nt]}let y=G=>{var nt,ut;return(ut=(nt=G.assemblyKey)!=null?nt:G.site)!=null?ut:G},_=Symbol("coreDeck"),T=hn.formByTier.map((G,nt)=>nt?Symbol("core"+nt):0);function b(G,nt=0,ut=1){var ft;let ct=G===0?nt===-1?_:T[nt]:v(G,ut);if(f.has(ct))return f.get(ct);let{box:_t,tube:bt,finish:Et}=Nn(),Q=G===0?245:194;if(typeof G=="string"&&G!=="coreBarrel")i0(G,_t,bt);else if(G==="coreBarrel")xm({tube:bt,ink:2108728,roof:9544876,steel:4347497});else if(G>=10){let lt=G-10;if(bt(2108728,0,2,0,69,12,69),bt(2325667,0,10,0,63,9,63),_t(4347497,-9,23,0,45,24,38),lt===0||lt===1){let it=lt===1;_t(2325667,-6,33,0,46,25,35),_t(2108728,4,49,0,21,10,20),_t(6806255,15,49,0,2,6,14);for(let q of[-1,1]){if(_t(4347497,-4,30,q*24,39,28,11),_t(15840329,-5,37,q*30,27,4,2),!it)continue;let ot=q*10;bt(2108728,49,35,ot,10,83,10,Math.PI/2);for(let L=0;L<5;L++)bt(9544876,23+L*6,35,ot,13,3,13,Math.PI/2);bt(4347497,86,35,ot,15,18,15,Math.PI/2)}}else if(lt===4)for(let it of[-1,1]){_t(4347497,0,44,it*25,86,42,42,.28),_t(2325667,0,66,it*25,86,4,43,.28);for(let q of[0,17])for(let ot of[-1,1])bt(2108728,44-q*.28,48+q,it*25+ot*10,18,10,18,.28-Math.PI/2),bt(15840329,49-q*.28,49+q,it*25+ot*10,11,5,11,.28-Math.PI/2)}else{let it=lt===6,q=lt===4;for(let ot of[-1,1]){if(_t(2325667,-7,27,ot*24,42,32,12),_t(15919814,0,33,ot*31,18,6,3),_t(2108728,-17,42,ot*22,20,6,9),lt===2||lt===5)continue;let L=it?.58:0;bt(2108728,37,it?50:29,ot*13,13,84,13,L-Math.PI/2),bt(4347497,65,it?68:29,ot*13,18,21,18,L-Math.PI/2),_t(q?6806255:15840329,36,it?56:35,ot*13,54,4,7,L)}if(lt===2||lt===5){bt(2108728,42,30,0,15,86,15,Math.PI/2);for(let ot=0;ot<4;ot++)bt(9544876,22+ot*10,30,0,18,4,18,Math.PI/2);_t(2108728,1,43,0,24,14,20),_t(6806255,14,43,0,4,8,13)}_t(q?6806255:15840329,-22,40,0,13,7,28)}}else{for(let lt=0;lt<12;lt++){let it=lt*Math.PI/6;bt(lt%3?9544876:15840329,Math.cos(it)*Q*.46,16,Math.sin(it)*Q*.46,6,4,6)}bt(2108728,0,5,0,Q,10,Q),bt(4347497,0,12,0,Q-10,7,Q-10);for(let lt of[-1,1])_t(6806255,0,16,lt*Q*.42,52,2,6),_t(6806255,lt*Q*.42,16,0,6,2,52);for(let lt of[-1,1]){for(let it of[-42,42]){_t(2108728,it,18,lt*69,27,5,9);for(let q=-1;q<=1;q++)_t(q===0?15919814:15840329,it+8*q,21,lt*69,5,2,7)}_t(4347497,lt*76,22,0,9,12,52);for(let it=-3;it<=3;it++)_t(2108728,lt*76,29,it*6,7,2,3);bt(15840329,lt*75,31,29,5,15,5),bt(15919814,lt*75,40,29,6,4,6)}if(G<=4&&nt!==-1){let lt=g[G];$c[lt]({box:_t,tube:bt,steel:4347497,blue:2325667,cyan:6806255,roof:9544876,gold:15840329,white:15919814,ink:2108728},hn.formByTier[nt],nt)}if(G===5||G===6){bt(2108728,0,33,0,126,35,126),bt(4347497,0,53,0,111,14,111),bt(G===5?15840329:6806255,0,62,0,100,6,100),bt(9544876,0,70,0,94,11,94);for(let lt of[-1,1])for(let it of[-1,1])_t(2325667,lt*48,34,it*48,24,37,24),_t(15919814,lt*48,51,it*48,25,6,25)}}if(ut>1){let lt=(ft=g[G])!=null?ft:G;for(let it=2;it<=ut;it++)Hu(lt,it,{box:_t,tube:bt})}(G>=1&&G<=4||typeof G=="string"&&G!=="coreBarrel")&&x.add(ct);let H=Et();return f.set(ct,H),H}let R=new Map,C=new Te,S=null;function M(G,nt,ut,ct,_t,bt,Et=1,Q=1,H=1,ft=0,lt=0){var rt;let it=R.get(G);if(!it||it.size===it.mesh.instanceMatrix.count){let W=it==null?void 0:it.mesh,j=W==null?void 0:W.instanceMatrix.count,vt=j?j===32?37:j*2:nt===l?37:G==="gateLeaf"||typeof G=="string"&&G.startsWith("panel:")?8:1,mt=new Ge(nt,ut,vt);mt.userData.owners=(rt=W==null?void 0:W.userData.owners)!=null?rt:[],mt.userData.structure=G!=="plot",mt.receiveShadow=!0,mt.castShadow=G!=="gateLeaf"&&G!=="plot"&&!(typeof G=="string"&&/^(rim|portal|panel):/.test(G)),mt.frustumCulled=!1,mt.matrixAutoUpdate=!1,mt.instanceMatrix.setUsage(Dn),W?(mt.instanceMatrix.array.set(W.instanceMatrix.array),n.remove(W),W.dispose(),it.mesh=mt,it.dirty=!0):(it={mesh:mt,size:0,count:0,dirty:!1},R.set(G,it)),n.add(mt)}let{mesh:q}=it,ot=it.size++;if(q.material!==ut&&(q.material=ut),q.userData.owners[ot]=S,!ft&&!lt){let W=q.instanceMatrix.array,j=ot*16;if(ct=Math.fround(ct),_t=Math.fround(_t),bt=Math.fround(bt),Et=Math.fround(Et),Q=Math.fround(Q),H=Math.fround(H),W[j+12]===ct&&W[j+13]===_t&&W[j+14]===bt&&W[j]===Et&&W[j+5]===Q&&W[j+10]===H&&!W[j+1]&&!W[j+2]&&!W[j+4]&&!W[j+6]&&!W[j+8]&&!W[j+9])return;W[j]=Et,W[j+5]=Q,W[j+10]=H,W[j+12]=ct,W[j+13]=_t,W[j+14]=bt,W[j+1]=W[j+2]=W[j+4]=W[j+6]=W[j+8]=W[j+9]=0,it.dirty=!0;return}C.position.set(ct,_t,bt),C.scale.set(Et,Q,H),C.rotation.set(0,ft,lt,"YXZ"),C.updateMatrix();let L=q.instanceMatrix.array,V=C.matrix.elements;for(let W=0;W<16;W++)if(L[ot*16+W]!==Math.fround(V[W])){q.setMatrixAt(ot,C.matrix),it.dirty=!0;break}}let I,D;function A(G,nt,ut,ct,_t){var q,ot,L;let{x:bt,y:Et,kind:Q}=G,H=(q=G.model)!=null?q:Q,ft=Q>=1&&Q<=4?Math.max(1,Math.min(5,G.level||1)):1,lt=G.assembly!=null?ft-1:ft;if(M(H===0?T[nt]:v(H,lt),b(H,nt,lt),ut,bt,ct+1,Et,1,_t,1),G.assembly!=null&&ft>1){let V=y(G),rt=v(H,ft),W=d.get(V);(W==null?void 0:W.stage)!==rt&&(W&&tt(W),W={stage:rt,...e0((ot=g[H])!=null?ot:H,ft,c)},d.set(V,W)),W.active=!0,W.draw(M,G,ct+1)}let it=Er(G);if(it){let V=10+(Q||nt),rt=(L=G.yaw)!=null?L:0,W=V===10?0:6*Math.max(0,1-(it.period-G.cd)/.1),j=Q||V===10?0:G.pitch||0,vt=j?Il[nt][0]-160:0,mt=vt*Math.sin(j)-W*Math.cos(j),wt=ct+(Q?76:160)*_t+vt*(1-Math.cos(j))-W*Math.sin(j);if(M(V,b(V),ut,bt+mt*Math.cos(rt),wt,Et+mt*Math.sin(rt),1,_t,1,-rt,j),V===10){let Bt=G.pitch||0,At=G.recoil||0,E=At*Math.cos(Bt);M("coreBarrel",b("coreBarrel"),ut,bt-E*Math.cos(rt),ct+195-At*Math.sin(Bt),Et-E*Math.sin(rt),1,1,1,-rt,Bt)}}}function B(G){let nt=R.get(G);nt&&(n.remove(nt.mesh),nt.mesh.dispose(),nt.mesh.geometry.dispose(),f.delete(G),R.delete(G),x.delete(G))}let N;function k(G){let nt=R.get(G);nt&&(n.remove(nt.mesh),nt.mesh.dispose(),R.delete(G)),G.dispose()}function tt(G){for(let{shape:nt}of G.parts)k(nt);G.mat.dispose()}let K=new Ie;return(G,nt)=>{var _t,bt,Et,Q,H,ft,lt,it;if(!G)return;p.clear();let ut=G.radius;for(let q of G.sites)q.owned&&!(((_t=q.unit)==null?void 0:_t.hp)>0)&&M("plot",l,u,q.x,1,q.y,ut,5,ut);for(let q=-1;q<G.buildings.length;q++){let ot=q<0?G.core:G.buildings[q];if(ot.hp<=0)continue;S=ot.site;let{x:L,y:V,kind:rt}=ot,W=(bt=ot.deck)!=null?bt:ot.lift,j=ot.deck=(Et=ot.animatedHeight)!=null?Et:Math.abs(W-ot.lift)<.05?ot.lift:W+(ot.lift-W)*.12,vt=(Q=ot.construction)!=null?Q:1,mt=5+(j-5)*Math.min(1,vt*2.5),wt=Math.max(.001,(vt-.1)/.9);if(nt&&(K.min.set(L-ut-50,0,V-ut-50),K.max.set(L+ut+50,mt+260,V+ut+50),!nt.intersectsBox(K))){if(rt>=1&&rt<=4){let Bt=ot.level||1;if(p.add(v((H=ot.model)!=null?H:rt,ot.assembly!=null?Bt-1:Bt)),ot.assembly!=null){let At=d.get(y(ot));At&&At.stage===v((ft=ot.model)!=null?ft:rt,Bt)&&(At.active=!0)}}continue}M("wall",l,h,L,(mt+1.5)/2,V,ut,mt+1.5,ut),ot.exposed!=null&&(D!=null||(D=mm(M,c)),D(ot,mt,ut)),rt===0&&ot.upgradeFrom!=null?(I!=null||(I=n0(c,{steel:4347497,blue:2325667,cyan:6806255,roof:9544876,gold:15840329,white:15919814,ink:2108728},M,b,_)),I(ot,mt)):A(ot,(lt=ot.tier)!=null?lt:0,c,mt,wt)}for(let[q,ot]of d)ot.active?ot.active=!1:(tt(ot),d.delete(q));I&&G.core.upgradeFrom==null&&(I.dispose(k),I=null);let ct=(it=G.core.tier)!=null?it:0;if(G.core.upgradeFrom==null&&N!==ct){for(let q=0;q<T.length;q++)q!==ct&&(B(T[q]),B(10+q));ct!==0&&B("coreBarrel"),B(_),N=ct}else G.core.upgradeFrom!=null&&(N=void 0);for(let[q,ot]of R){if(!ot.size&&x.has(q)&&!p.has(q)){B(q);continue}ot.mesh.count=ot.size,ot.mesh.visible=ot.size>0,(ot.dirty||ot.count!==ot.size)&&(ot.size<ot.count&&(ot.mesh.userData.owners.length=ot.size),ot.mesh.boundingSphere=null,ot.count=ot.size,ot.dirty&&(ot.mesh.instanceMatrix.needsUpdate=!0)),ot.dirty=!1,ot.size=0}}}function r0(n){let t=new Yt;function e(d,g,x){let p=new Ge(d,g,x);return p.frustumCulled=!1,n.add(p),p}let i=new $e,s=new We({roughness:.8}),r=e(new xo(.5,1),i,800),o=e(new cs(.5),new vo({transparent:!0,depthWrite:!1,opacity:.49}),1200),a=e(new _o(.97,1,40).rotateX(-Math.PI/2),new $e({transparent:!0,opacity:.62}),128),c=e(new an,s,640),l=[r,o,a,c],h=new z,u=new zt;function f(d,g,x,p,m,v,y=v,_=v,T=0){d.count>=d.instanceMatrix.count||(t.makeRotationZ(T).scale(h.set(v,y,_)).setPosition(x,p,m),d.setMatrixAt(d.count,t),d.setColorAt(d.count++,u.set(g)))}return({events:d,shots:g},x)=>{for(let p of l)p.count=0;for(let p of d){let{x:m,y:v,age:y,radius:_}=p,T=(p.alt||0)*1.77;if(p.wreck){let b=Math.max(0,y-2)*40;f(c,3617850,m,9-b,v,77,17,40),f(c,2368298,m-8,19-b,v,43,18,33,-.23),f(c,2630962,m+15,27-b,v,41,5,5,.25);continue}y<.35&&f(a,16768145,m,2+T,v,_*(.25+2.6*y)),y<.16&&f(r,16776918,m,15+T,v,_*(1-y/.16));for(let b=0;b<12;b++){let R=b*2.4,C=_*(.08+Math.min(y,.48))*(.67+b%3*.16),S=m+Math.cos(R)*C,M=v+Math.sin(R)*C,I=T+14+y*(40+b*8);y<.48&&f(r,b%2?16760611:16736527,S,I,M,_*(.51-y)),y>.07&&f(o,b%2?4800315:7628376,S+y*22,I,M,_*(.29+y*.54)*Math.min(1,(1.3-y)*2),_*(.3+y*.5)*Math.min(1,(1.3-y)*2),_*.34,b+y)}}for(let p of x)if(p.crashed===!1){let m=p.age/p.fall;for(let v=0;v<9;v++){let y=Math.max(0,m-v*.02);f(v<2?r:o,v<2?16750117:4340025,p.x-v*Math.cos(p.yaw)*8,p.alt*.85*(1-y*y)+15,p.y-v*Math.sin(p.yaw)*8,18+3*v)}}for(let p of g)if(p.muzzle&&p.origin&&p.age<.085){let[m,v,y]=p.origin,_=1-p.age/.085;f(r,16752952,m,v,y,38*_),f(r,16774581,m,v,y,24*_)}for(let p of g)if(p.heavy&&p.origin){let[m,v,y]=p.origin;for(let _=0;_<9;_++){let T=p.age/p.duration-_*.024;T>0&&f(o,11708053,m+(p.x-m)*T,v+(p.end*1.77-v)*T,y+(p.y-y)*T,5+_*1.5)}}for(let p of l)_s(p)}}function xr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new le,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=o0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=o0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function o0(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new me(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Qc=[2520473,4775167,4217456],tl=[11879216,16738629,7685953],ib=Qc.map((n,t)=>{let e=i=>"vec3("+new zt(i).toArray().join(",")+")";return"if(uv.y=="+(t+1)+".0) vColor.rgb=mix("+e(n)+","+e(tl[t])+",sideFlag);"}).join(`
`);function a0(n){let t=n.clone();return t.vertexColors=!0,t.onBeforeCompile=e=>{e.vertexShader=`varying float lamp;
`+e.vertexShader.replace("#include <color_vertex>",`
   #include <color_vertex>
   lamp=uv.x;
   float sideFlag=0.;
   #ifdef USE_BATCHING_COLOR
    sideFlag=batchingColor.r;
   #elif defined(USE_INSTANCING_COLOR)
    sideFlag=instanceColor.r;
   #endif
   vColor.rgb=color.rgb;
   ${ib}
  `),e.fragmentShader=`varying float lamp;
`+e.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,lamp);
#include <opaque_fragment>`)},t}function c0(n,t,e,i,s){let r=n.clone().applyMatrix4(t),o=r.attributes.position.count;r.index||r.setIndex(Array.from({length:o},(h,u)=>u));let a=new Float32Array(o*3),c=new Float32Array(o*2),l=Math.max(Qc.indexOf(s),tl.indexOf(s))+1;for(let h=0;h<o;h++)e.toArray(a,h*3),c[h*2]=Number(i),c[h*2+1]=l;return r.setAttribute("color",new me(a,3)),r.setAttribute("uv",new me(c,2)),r}function l0(n,t){let e=[],i,s=0,r=0,o=8192,a=24576;function c(u){let f=xr(u);i||(i=new eo(128,o,a,t),i.castShadow=i.receiveShadow=!0,i.frustumCulled=i.perObjectFrustumCulled=i.sortObjects=!1,n.add(i));let d=f.attributes.position.count,g=f.index.count;return(d>i.unusedVertexCount||g>i.unusedIndexCount)&&(o=Math.max(o*2,o+d),a=Math.max(a*2,a+g),i.setGeometrySize(o,a)),i.addGeometry(f)}function l(u,f,d){s===i.maxInstanceCount&&i.setInstanceCount(s*2),s===i.instanceCount?i.addInstance(u):i.getGeometryIdAt(s)!==u?(i.setVisibleAt(s,!1),i.setGeometryIdAt(s,u),i.setVisibleAt(s,!0)):s>=r&&i.setVisibleAt(s,!0),e[s]!==d&&(i.setColorAt(s,d),e[s]=d),i.setMatrixAt(s++,f)}function h(){if(i){for(let u=s;u<r;u++)i.setVisibleAt(u,!1);i.visible=s>0,r=s,s=0}}return{register:c,place:l,finish:h}}function sb(n){let t=[],e=[],i=[];function s(o){let a=t.length/3;for(let[c,[l,h,u,f,d]]of o.entries()){let g=new zt(d);for(let x=0;x<n;x++){let p=x*2*Math.PI/n,m=h+u*Math.cos(p),v=Math.max(0,m-4.1),y=Math.max(0,1-Math.abs(m-.8)/2.1),_=l<0?.105*v*v+.38*y*Math.max(0,-l-2):0;if(t.push(m,l+_,f*Math.sin(p)*(1+.075*Math.cos(p))),e.push(...g.toArray()),c){let T=a+(c-1)*n+x,b=a+(c-1)*n+(x+1)%n;i.push(T,T+n,b,b,T+n,b+n)}}}}s([[-3.1,1.85,0,0,527635],[-3.1,1.85,4.78,2.62,725017],[-2.83,1.85,5.05,2.88,1054240],[-2.05,1.85,5.05,2.88,1515563],[-1.83,1.85,4.9,2.79,4477274],[-1.8,1.85,0,0,1251875]]),s([[-2,1.85,4.83,2.72,1120548],[-.91,1.82,4.85,2.77,2108216],[-.27,1.63,4.48,2.63,2831681],[.33,.94,3.64,2.51,2042677],[1.61,.08,2.8,2.32,1646893],[3.54,-.08,2.49,2.39,2240057],[4.14,-.1,2.73,2.65,3555916],[4.88,-.1,2.62,2.54,2107187],[5,-.1,0,0,1120292]]);let r=new le;return r.setAttribute("position",new jt(t,3)),r.setAttribute("color",new jt(e,3)),r.setIndex(i),r.computeVertexNormals(),r}function h0(){return{limb:new yo([[0,-.59],[.37,-.53],[.47,-.44],[.5,-.24],[.45,.035],[.36,.27],[.32,.47],[.26,.54],[0,.58]].map(([t,e])=>new It(t,e)),9),boot:sb(10)}}function u0(n){let t=(n/(2*Math.PI)%1+1)%1,e=.55,i=52*e*.5;if(t<e)return{x:i-52*t,lift:0,roll:0};let s=(t-e)/(1-e),r=Math.sin(s*Math.PI);return{x:i*(2*s*s*(3-2*s)-1),lift:7.7*r*r*(1.19-.42*s),roll:-.41*Math.sin(s*2*Math.PI)*r}}var mi=B0(w0(),1),Ju=new Map;function ju(n,t,e,i){let s=t[0]-n[0],r=t[1]-n[1],o=Math.max(.01,Math.hypot(s,r)),a=Math.max(4,Math.min(299,Math.round(o*150/e)));if(!Ju.has(a)){let l=new mi.Chain2D,h=a<100?1:12,u=Math.sqrt(225-h*h);l.addBone(new mi.Bone2D(new mi.V2(0,0),new mi.V2(h,u))),l.addConsecutiveBone(new mi.V2(h/15,-u/15),15,180,180),l.setMaxIterationAttempts(80),l.setSolveDistanceThreshold(.01),l.solveForTarget(new mi.V2(a/10,0)),Ju.set(a,Math.abs(l.bones[0].end.y)/15)}let c=Ju.get(a)*i*e/o;return[n[0]+s*.5-r*c,n[1]+r*.5+s*c]}function T0(n,t=!1){var h;let e=n.k,i=n.gait||0,s=n.phase||0,r=n.stance||0,o=e===7?r:n.prone||0,a=33-i*1.2-i*1.05*Math.cos(2*s-.35)-r*11-o*14,c=t?65:(h=n.alt)!=null?h:114,l=[40,56,46,42,28,52,80,38,49,47,86][e-6];return{hip:a,prone:o,h:c,length:l}}var Mr=new nr;Mr.moveTo(39,8);Mr.lineTo(-30,76);Mr.lineTo(-44,76);Mr.lineTo(-32,6);Mr.closePath();var Vb={wing:new go(Mr,{depth:3,bevelEnabled:!1}).translate(0,0,-1.5).rotateX(Math.PI/2),box:new an,ball:new oi(.5,12,8),dome:new oi(.5,20,9,0,Math.PI*2,0,Math.PI/2),tube:new Ee(.5,.5,1,16),taper:new Ee(.32,.5,1,12),cone:new as(.5,1,10),plate:new Ee(.41,.54,1,8,1,!1,Math.PI/8)},Jt=1515049,ne=790553,he=4740196,Sn=8622229,zi=1192519,ki=16773051,gi=16756274,vr=7107417,xl=new Map,Hb=new z(0,1,0);function A0(n,t=!1,e=!1){let i={...Vb,...h0()},s={ball:new oi(.5,6,4),dome:new oi(.5,7,4,0,Math.PI*2,0,Math.PI/2),tube:new Ee(.5,.5,1,6),limb:new Ee(.39,.44,1.1,6),boot:new oi(.5,6,4).scale(10,7,6).translate(1.6,.4,0),plate:new Ee(.41,.54,1,6)},r=!1,o=0,a=[],c=new z,l=new on,h=new Yt,u=new z,f={},d=[],g=new Yt,x=new z,p=new on,m=new z,v=new He,y=new We({roughness:.62,metalness:.22}),_=new We({roughness:.87,metalness:.02,vertexColors:!0}),T=new $e;function b(){for(let ct of d)ct.count=0}function R(){N==null||N.finish();for(let ct of d)_s(ct,ct.userData.tintChanged),ct.userData.tintChanged=!1}function C(ct,_t){let bt=ct.userData;bt.palette[ct.count]!==_t&&(bt.palette[ct.count]=_t,ct.setColorAt(ct.count,_t),bt.tintChanged=!0)}function S(ct,_t,bt){var ft;let Et=f[ct];if(Et&&Et.count<Et.instanceMatrix.count)return Et;let Q=Et,H=Q?Q.count*2:bt===B?16:128;return Et=f[ct]=new Ge(_t,bt,H),Et.userData.palette=(ft=Q==null?void 0:Q.userData.palette)!=null?ft:[],Et.userData.tintChanged=!0,Et.castShadow=Et.receiveShadow=t,Et.frustumCulled=!1,Et.count=0,n.add(Et),Et.instanceMatrix.setUsage(Dn),Q?(Et.instanceMatrix.array.set(Q.instanceMatrix.array),Q.instanceColor&&(Et.setColorAt(0,I),Et.instanceColor.array.set(Q.instanceColor.array)),Et.count=Q.count,d[d.indexOf(Q)]=Et,n.remove(Q),Q.dispose()):d.push(Et),Et}let M,I=new zt,D=new zt(0),A=new Yt,B=a0(y),N=e?l0(n,B):null,k=new Map;function tt(ct,_t,bt){let Et=k.get(ct);if(Et===void 0){A.copy(_t).invert(),K=[];try{bt(),Et=N?N.register(K):xr(K),k.set(ct,Et)}finally{K=null}}if(N)return N.place(Et,_t,M);let Q=S(ct,Et,B);C(Q,M),Q.setMatrixAt(Q.count++,_t)}let K=null;function G(ct,_t,bt,Et,Q,H,ft,lt,it,q=0,ot=0,L=0){let V=r&&s[_t],rt=bt===ki||bt===gi||bt===4775167||bt===16738629,W=V||i[_t];if(xl.has(bt)||xl.set(bt,new zt(bt)),typeof q=="number"?p.setFromEuler(v.set(q,ot,L,"YXZ")):p.copy(q),g.compose(x.set(Et,Q,H),p,m.set(ft,lt,it)).premultiply(ct),K){K.push(c0(W,g.premultiply(A),xl.get(bt),rt,bt));return}let j=_t+(V?"Far":"")+(rt?"Light":""),vt=S(j,W,_t==="boot"&&!V?_:rt?T:y);C(vt,xl.get(bt)),vt.setMatrixAt(vt.count++,g)}function nt(ct,_t,bt,Et,Q=0,H=0,ft=0){var it;let lt=(it=a[o])!=null?it:a[o]=new Yt;return o++,lt.makeRotationFromEuler(v.set(ft,Q,H,"YXZ")).setPosition(_t,bt,Et).premultiply(ct)}function ut(ct,_t,bt,Et=!1){var Ot,Mt,Ct,Vt,st,xt,Rt;o=0,r=t&&ct.distant;let Q=r&&ct.small,H=Q?"Small":r?"Far":"Near";M=ct.t?I:D;let{k:ft}=ct,lt=ct.phase||0,it=ct.gait||0,q=(ct.flash||0)/.13,[ot,L,V]=ct.t?tl:Qc,rt=(Ot=ct.yaw)!=null?Ot:(ct.heading||0)*Math.PI/4,W=ct.world?(Mt=ct.direction)!=null?Mt:rt:ct.barrel==null?rt:Math.atan2(Math.sin(ct.barrel)/.42,Math.cos(ct.barrel)),j=nt(bt,0,0,0,-rt),{hip:vt,prone:mt,h:wt,length:Bt}=T0(ct,Et),At=U=>({box:(...F)=>G(U,"box",...F),ball:(...F)=>G(U,"ball",...F),tube:(...F)=>G(U,"tube",...F),plate:(...F)=>G(U,"plate",...F),rod:(F,Z,at,X,O="tube")=>{let gt=c.set(at[0]-Z[0],at[1]-Z[1],at[2]-Z[2]),Pt=gt.length();G(U,O,F,(Z[0]+at[0])/2,(Z[1]+at[1])/2,(Z[2]+at[2])/2,X,Pt,X,l.setFromUnitVectors(Hb,gt.normalize()))}}),{box:E,ball:w,tube:Y,rod:J,plate:yt}=At(j);function pt(U,F,Z,at,X=1){let O=nt(U,F,Z,at);O.scale(m.setScalar(X)),tt("helmet"+H,O,()=>{let{box:gt,ball:Pt,tube:te}=At(O);if(Pt(Jt,0,0,0,22,23,22),gt(ne,8,1,0,7,8,19),gt(zi,11,1,0,3,6,17),gt(8441568,12.6,2,0,1,1.4,15),G(O,"dome",V,-1,5,0,30,26,29),te(ot,-1,6,0,30,5,29),te(ne,.4,4,0,33,2.6,31),te(L,-1,7,0,30.5,3.4,29.6),te(V,-1,9,0,29.6,1.3,28.6),!ct.distant){gt(V,-9,14,0,9,4,14),gt(ne,1,15,0,11,3,8),gt(L,3,17,0,6,1,4),gt(ne,10,-6,0,5,5,12);for(let qt=-1;qt<=1;qt++)gt(he,12.6,-6,qt*3,1,3,1.1);gt(he,13,10,0,4,6,6),gt(Jt,15,10,0,2,3,4);for(let qt of[-1,1]){gt(V,-4,0,qt*11,10,11,5),gt(he,-4,0,qt*13,7,8,2),gt(L,-4,1,qt*14,5,2,1),gt(Jt,-3,10,qt*12.6,12,2.8,2);for(let ce=0;ce<3;ce++)gt(Sn,-7+ce*4,10,qt*13.7,1.2,1.3,.6)}}})}function Ut(U,F,Z=!1){let{box:at,rod:X}=At(U),O=F-q*(Z?11:3);if(ct.world&&ft>=11&&(ct.tip=u.set(O,0,0).applyMatrix4(U).toArray()),Q){let gt=ft===9||ft===15,Pt=gt?-19:0;at(gt?vr:Jt,(Pt+O)/2,0,0,O-Pt,gt?10:Z?8:5,gt?10:Z?8:5),at(gt?L:he,O-4,0,0,7,gt?12:Z?10:6,gt?12:Z?10:6)}else if(Z){X(he,[0,0,0],[O,0,0],7);for(let gt of[18,35,O-5])X(Jt,[gt-4,0,0],[gt+4,0,0],10);X(ne,[O,0,0],[O+.7,0,0],5)}else if(ft===9||ft===15){ft===9&&X(vr,[-17,0,0],[O-7,0,0],9);for(let gt of[-16,9,O-9])X(Jt,[gt-2,0,0],[gt+2,0,0],11);ft===15?(X(V,[-22,0,0],[O,0,0],10),X(L,[O-6,0,0],[O-3,0,0],10.7),at(Jt,7,7,0,10,5,7),at(L,12,7,0,1,3,5)):X(9606225,[O-7,0,0],[O+3,0,0],11,"cone"),q>.15&&X(gi,[-41,0,0],[-41-34*q,0,0],11,"cone")}else tt("receiver"+(ft>=6&&ft<=8||ft===11?ft:0)+H,U,()=>{if(at(ne,2,0,0,22,6,5),at(he,5,2,0,19,2,5.4),at(Jt,-8,-1,0,8,8,4),at(ne,3,-6,0,5,9,4,0,0,.22),ft===6||ft===8){at(he,17,0,0,13,5,5);for(let gt=0;gt<4;gt++)at(ne,12+gt*3,0,0,1.5,5.4,5.5);at(ne,6,5,0,6,4,4),at(zi,9,5,0,1,3,3),at(Jt,23,2,0,2,6,2)}if(ft===7&&(X(ne,[-1,6,0],[16,6,0],6),X(6471383,[16,6,0],[17,6,0],5)),ft===8||ft===11){at(vr,6,-5,4,11,10,9);for(let gt=0;gt<5;gt++)at(14262859,gt*2+1,1,7,1.4,4,2)}}),X(Jt,[8,0,0],[O,0,0],3),X(ne,[O-6,0,0],[O,0,0],4.6);q>.12&&(X(gi,[O,0,0],[O+29*q,0,0],15*q,"cone"),X(ki,[O+1,0,0],[O+20*q,0,0],9*q,"cone"))}if(ft<11||ft===15){let U=ft===9||ft===15,F=ft===10,Z=.55*Math.sin(_t*2.6+(ct.breath||0))*(1-it),at=mt*20+4+it*3-q*2,X=vt+5+Z,O=it*Math.sin(lt)*1.25,gt=it*.085*Math.sin(lt)+Math.max(-.1,Math.min(.1,(ct.turn||0)*.018)),Pt=X+23-mt*18,te=[at,Pt,8.8+O],qt=nt(j,0,X,O,gt,-Math.atan2(at,Pt-X),-.035*it*Math.sin(lt)),ce=At(qt);tt("vest"+H,qt,()=>{if(ce.plate(Jt,0,10,0,16,26,22),ce.box(V,2,13,0,11,18,20),ce.box(ot,-7,12,0,6,18,17),ce.box(ne,0,2,0,17,4,21),!ct.distant){ce.box(Jt,-10,14,0,9,20,16),ce.box(V,-14,14,0,3,15,14),ce.box(L,-16,17,0,1,3,9),ce.box(ne,-10,27,-6,1,15,1);for(let re of[-1,1])ce.box(Sn,-12,13,re*6,6,2,2)}if(!Q)for(let re=-1;re<=1;re++)ce.box(vr,8,9,re*5.4,4,8,5);if(!Q)for(let re of[-1,1])ce.box(he,4,18,re*7,6,4,4),ce.box(vr,0,1,re*10,7,8,5),ce.box(Jt,0,3,re*10,7.3,1.5,5.4)});let Ne=ct.reload?Math.sin(Math.PI*ct.reload/ct.reloadTime):0,de=(ct.elevation||0)-Ne*.38-(U?.025:.17)*it,qe=nt(j,...te,rt-W,de),bs=U?9:F?18:13,xi=nt(qe,bs,U?7.4:1,0),wn=At(xi),Ss=h.copy(j).invert().multiply(xi),ws=(re,Sr,Hi)=>u.set(re,Sr,Hi).applyMatrix4(Ss).toArray(),Vi=[at+3+mt*5,Pt+5,O-1.5];J(Jt,[at-1,Pt-3,O],Vi,8.1,"limb"),w(V,at,Pt-1,O,12,7,17),w(Jt,at+1,Pt+1,O,10,5.4,11);let zo=nt(j,Vi[0]+1,Pt+(U?11:9.4),O+(U?-3:0),rt-W,de*.55,.12);pt(zo,0,0,0,.49);let br=Bt-bs;if(F||tt((U?"launcherStock"+ft:"rifleStock")+H,xi,()=>{U?(wn.rod(ft===15?he:vr,[-38,0,0],[0,0,0],9),wn.rod(Jt,[-41,0,0],[-35,0,0],14),wn.box(ne,-9,-6,0,13,3,9),wn.box(ne,2,-8,0,4,10,4),wn.box(he,3,4,-5,7,6,4)):(wn.box(ne,-12,-1,0,3,10,5),wn.box(V,-7,0,0,10,5,4),wn.box(ne,0,-5,0,3.5,9,4,0,0,-.2))}),Ut(xi,br),ct.world){let re=u.set(br-(U?0:3*q),0,0).applyMatrix4(xi);ct.tip=[re.x,re.y,re.z]}for(let re of[-1,1]){let Sr=lt+(re<0?Math.PI:0),Hi=u0(Sr),yi=[it*Hi.x-re*6*(1-it)-mt*31,3.1+it*Hi.lift,re*(5.6-it*1.5)],tn=[...ju([0,X],yi,19,1),re*5.6];tn[0]+=(-14-tn[0])*mt,tn[1]+=(7-tn[1])*mt;let wr=[yi[0]+(tn[0]-yi[0])*.12,yi[1]+2.4,yi[2]];if(J(V,[0,X,re*5],tn,8.8,"limb"),J(Jt,tn,wr,7.25,"limb"),Q||w(V,0,X,re*5,9,9,8),!Q){let Ht=(Math.atan2(tn[0],X-tn[1])+Math.atan2(wr[0]-tn[0],tn[1]-wr[1]))*.5,Gt=At(nt(j,...tn,0,Ht));Gt.ball(Jt,0,0,0,6.9,7,6.3),Gt.ball(3753816,2.3,.05,0,3.8,6.6,5.9)}let P=nt(j,...yi,0,Hi.roll*it);G(P,"boot",r?Jt:16777215,0,0,0,1,1,1);let $=F&&re<0?[22,Pt-13,-7]:re>0?ws(1,U?-10:-6,0):ws(U?12:10-Ne*9,(U?-6:-3)-Ne*6,-2),ht=[at,Pt,re*9+O],dt=$[0]-at,et=$[2]-re*9,Tt=Math.hypot(dt,et)||1,[Lt,kt]=ju([0,0],[Tt,$[1]-Pt],15,-1),Ft=[at+dt*Lt/Tt,Pt+kt,re*9+et*Lt/Tt+re*3];if(w(Jt,...Ft,7.6,7.6,7.6),J(V,ht,Ft,7.2,"limb"),J(Jt,Ft,$,6.5,"limb"),w(ot,...ht,8.4,8.7,8.4),w(ne,...$,6.8,7.6,6.8),!ct.distant&&(!F||re>0)){let Ht=nt(j,$[0],$[1]+1,$[2]+re*2.8);tt("fingers",Ht,()=>{for(let Gt=-1;Gt<=1;Gt++)G(Ht,"box",he,Gt*1.45,0,0,1.2,3,1.4)})}ft===8&&ct.stance>.5&&J(he,ws(14,0,0),[at+30,1,re*9],2)}F&&tt("shield"+H,j,()=>{E(Jt,23,34,-5,5,56,31,0,0,.08),E(ot,26,32,-5,2,47,27,0,0,.08),E(ne,26,49,-5,4,10,25),E(Sn,28,49,-5,2,5,21),E(L,28,18,-5,3,4,26)});return}if(ft===16){let U=(Ct=ct.pitch)!=null?Ct:0,F=(Vt=ct.bank)!=null?Vt:0,Z=nt(j,0,Et?49:(st=ct.alt)!=null?st:480,0,0,U,F);tt("jet"+H,Z,()=>{let X=At(Z);X.ball(V,0,0,0,150,25,37),X.rod(Sn,[46,0,0],[93,0,0],21,"cone"),X.ball(zi,29,10,0,53,18,19),X.rod(9157584,[23,19,0],[43,16,0],2),X.rod(ot,[-56,11,0],[6,12,0],6);for(let O of[-1,1]){let gt=nt(Z,0,0,0,0,0,O<0?Math.PI:0);G(gt,"wing",V,0,0,0,1,1,1),G(gt,"wing",ot,-56,4*O,0,.46,.72,.61),X.box(ot,-28,0,O*64,17,4,21,0,O*-.42),ct.distant||(X.rod(ki,[-27,-6,O*46],[12,-6,O*46],5),X.rod(gi,[12,-6,O*46],[20,-6,O*46],5,"cone"),X.box(O>0?6487995:16729402,-33,3,O*73,5,3,4)),X.box(L,-35,0,O*74,15,4.6,5),X.rod(he,[-66,0,O*11],[28,0,O*11],16),X.rod(ne,[-72,0,O*11],[-60,0,O*11],15),X.rod(ki,[-73,0,O*11],[-84,0,O*11],6,"cone"),X.box(V,-56,15,O*18,19,34,4,O*.37,0,.43),X.box(L,-61,27,O*23,18,4,4.4,O*.37,0,.43),X.rod(Sn,[-31,-6,O*46],[7,-6,O*46],4),X.rod(ne,[6,-6,O*46],[14,-6,O*46],4,"cone")}});let at=nt(Z,-72,0,0);at.scale(m.set(20+6*Math.sin(_t*34),1,1)),tt("exhaust",at,()=>{let X=At(at);for(let O of[-1,1])X.rod(gi,[0,0,O*11],[-1,0,O*11],11,"cone")}),ct.world&&(ct.tip=u.set(64,-5,0).applyMatrix4(Z).toArray()),q>.1&&At(Z).rod(gi,[64,-5,0],[64+30*q,-5,0],8,"cone");return}if(ft===13){let U=nt(j,0,wt,0,0,(xt=ct.pitch)!=null?xt:-it*.075,(Rt=ct.bank)!=null?Rt:0),F=At(U);tt("helicopter"+H,U,()=>{F.ball(V,0,0,0,99,46,44),F.ball(ot,-12,9,0,66,37,42),F.ball(zi,23,6,0,54,37,43),F.rod(V,[-24,3,0],[-95,13,0],18,"taper"),F.box(ot,-88,22,0,13,36,5,0,0,.37),F.box(L,-93,37,0,13,5,5.5),F.box(V,-76,14,0,15,4,39);function X(O,gt){return[23+27.2*Math.cos(O)*Math.cos(gt),6+18.8*Math.sin(O),21.9*Math.cos(O)*Math.sin(gt)]}if(!r)for(let O=0;O<9;O++){let gt=O*.21-.22;F.rod(he,X(gt,0),X(gt+.21,0),2.1);for(let Pt of[-1,1])F.rod(V,X(gt,Pt*1.23),X(gt+.21,Pt*1.23),2.8),F.rod(Jt,X(-.22,Pt*O*.18),X(-.22,Pt*(O+1)*.18),2)}F.ball(Jt,39,-10,0,17,16,17),F.ball(ki,46,-11,0,5,6,6);for(let O of[-1,1]){F.rod(7450561,X(.42,O*.72),X(.69,O*.74),1.5),F.rod(ot,[0,0,O*21],[34,-3,O*19],4),F.box(V,-9,0,O*29,21,4,33),F.rod(he,[-25,-4,O*40],[11,-4,O*40],13),F.rod(ne,[11,-4,O*40],[12,-4,O*40],10),F.rod(Jt,[-33,16,O*13],[-7,16,O*13],14),F.rod(ne,[-35,16,O*13],[-33,16,O*13],10),F.rod(ne,[-32,-27,O*17],[36,-27,O*17],4),F.rod(ne,[36,-27,O*17],[43,-22,O*17],4);for(let gt of[-18,20])F.rod(he,[gt,-9,O*9],[gt,-27,O*17],3);if(!r)for(let gt=0;gt<6;gt++){let Pt=gt*Math.PI/3,te=-4+3.4*Math.sin(Pt),qt=O*40+3.4*Math.cos(Pt);F.rod(Sn,[12,te,qt],[13,te,qt],2.3)}F.box(L,-12,8,O*22,16,4,3)}F.tube(he,0,30,0,7,19,7),F.tube(Jt,0,38,0,15,5,15)});let Z=nt(U,0,39,0,_t*24),at=nt(U,-89,24,6,0,_t*36);tt("rotor",Z,()=>{let X=At(Z);for(let O of[-1,1])X.box(ne,O*49,0,0,91,2,7),X.box(gi,O*91,0,0,6,2.8,7),X.box(ne,0,0,O*49,7,2,91),X.box(gi,0,0,O*91,7.5,2.8,6)}),tt("tail",at,()=>{let X=At(at);X.box(Jt,0,0,0,32,4,2),X.box(Jt,0,0,0,4,32,2)}),Ut(nt(U,0,-17,0,rt-W,ct.elevation||0),Bt);return}let St=ft===12;function Nt(U,F,Z){let at=F*(St?28:24),X=nt(j,U,Z,at,0,-lt),O=At(X);tt("wheel"+Z+":"+F+H,X,()=>{if(O.rod(ne,[0,0,-7],[0,0,7],Z*2),O.rod(he,[0,0,F*7],[0,0,F*8],Z*1.42),!Q&&(O.rod(V,[0,0,F*8],[0,0,F*9],Z*.95),O.rod(Sn,[0,0,F*9],[0,0,F*10],Z*.42),!ct.distant))for(let gt=0;gt<(St?4:12);gt++){let Pt=gt*Math.PI/(St?2:6);St||O.box(Jt,Z*Math.cos(Pt),Z*Math.sin(Pt),0,2,5,14,0,0,Pt),(St||gt%2===0)&&O.ball(Sn,Z*.54*Math.cos(Pt),Z*.54*Math.sin(Pt),F*8,2,2,2)}})}if(ft===14){tt("carrier"+H,j,()=>{E(Jt,0,21,0,124,16,53),yt(V,0,34,0,143,27,74),E(V,53,32,0,17,21,54,0,0,-.56),E(ot,0,44,0,96,7,57);for(let Z of[-1,1]){E(he,0,30,Z*32,122,5,14);for(let at=-2;at<=2;at++)E(V,at*20,38,Z*31,19,13,6);E(L,0,38,Z*34.5,14,5,1),E(ki,61,32,Z*22,5,6,9),E(zi,41,48,Z*13,9,6,16)}for(let Z=0;Z<6;Z++)E(Jt,-45+Z*3,48,0,1.8,2,35);J(ne,[-40,45,21],[-46,85,21],1.4)});for(let Z of[-1,1])for(let at of[-46,-16,16,46])Nt(at,Z,14);let U=nt(j,-4,52,0,rt-W),F=At(U);tt("carrierTurret"+H,U,()=>{F.plate(Jt,0,0,0,46,9,39),F.plate(V,0,9,0,45,14,36),F.box(ot,0,16,0,26,4,26),F.box(zi,9,20,4,8,6,10)}),Ut(nt(U,6,10,0,0,ct.elevation||0),49);return}if(St){if(tt("tank"+H,j,()=>{yt(V,0,22,0,119,21,74),E(V,50,21,0,16,18,46,0,0,-.36),E(Jt,58,17,0,4,5,43,0,0,-.36);for(let Z of[-1,1]){if(!r)for(let at=0;at<5;at++){let X=(at-2)*.59;E(he,45*Z+11.5*Z*Math.cos(X),12+11.5*Math.sin(X),Z*28,3,6,16,0,0,X*Z),E(he,-45*Z-11.5*Z*Math.cos(X),12+11.5*Math.sin(X),Z*28,3,6,16,0,0,-X*Z)}for(let at=-3;at<=3;at++)E(Sn,at*15,28,Z*38.8,2,2,1);E(Jt,33,35,Z*19,22,2,10);for(let at=0;at<4;at++)E(he,26+at*4,36,Z*19,2,2,9)}E(ot,-2,31,0,104,7,59);for(let Z of[-1,1]){if(E(Jt,0,13,Z*28,96,22,15),Q)E(V,0,24,Z*36,104,13,5);else for(let at=-3;at<=3;at++)E(at===1?ot:V,at*15,24,Z*36,14,13,5,0,0,.04);E(L,15,24,Z*39,10,5,1),E(ki,52,32,Z*24,5,4,8)}for(let Z=0;Z<6;Z++)E(ne,-49+3*Z,35,0,1.8,2,36)}),!Q)for(let Z of[-1,1])for(let at=-3;at<=3;at++)Nt(at*15,Z,10);if(!r){let Z=nt(j,lt*12/(2*Math.PI)%1*7.5,0,0);tt("tracks",Z,()=>{let at=At(Z);for(let X of[-1,1])for(let O=0;O<14;O++)at.box(he,-51+O*7.5,1,X*28,6,3,17)})}let U=nt(j,0,43,0,rt-W,ct.elevation||0),F=At(U);tt("tankTurret"+H,U,()=>{F.plate(Jt,-4,-7,0,60,6,51),F.plate(V,-4,1,0,77,17,57),F.plate(ot,-6,9,0,59,3,43),F.tube(Jt,-14,12,-6,21,5,21),F.tube(he,-14,15,-6,17,2,17),F.box(he,8,13,9,12,7,11),F.box(zi,14,14,9,2,5,9),F.rod(Jt,[-28,5,-14],[-31,40,-14],1.6);for(let Z of[-1,1]){F.box(L,-6,2,Z*26,15,5,2);for(let at=0;at<3;at++)F.rod(he,[10+at*5,1,Z*21],[14+at*5,9,Z*24],4)}}),Ut(U,Bt,!0)}else{tt("jeep"+H,j,()=>{E(Jt,0,16,0,101,10,46),E(V,21,26,0,55,17,48),E(ot,32,34,0,32,7,47,0,0,-.08),E(zi,9,44,0,30,20,43),E(V,9,55,0,34,5,48),E(ne,49,27,0,3,15,31),E(he,51,17,0,6,7,51);for(let F=-3;F<=3;F++)E(Sn,51,28,F*4,2,12,2);for(let F of[-1,1]){for(let Z of[-32,32])E(he,Z,31,F*25,35,5,15);for(let Z of[-5,9,21])E(V,Z,44,F*22,4,21,4);E(ot,9,27,F*24,26,16,4),E(L,9,27,F*26,13,4,1),E(ki,49,31,F*19,4,7,8),E(gi,50,25,F*20,3,3,6),E(ne,-48,26,F*17,4,14,9),E(15418681,-50,29,F*17,2,5,7)}for(let F of[-1,1])J(he,[20,41,F*22],[18,45,F*30],2),E(ne,18,46,F*30,4,7,6),E(Jt,3,36,F*23,7,1.8,2),E(Sn,18,49,F*21.7,2,8,1,0,0,-.5),E(ne,32,38,F*14,12,2,4,0,0,-.08),E(Jt,0,13,F*26,29,3,7),E(Jt,24,45,F*10,2,1.6,18,.32);E(V,24,44,0,3,20,2),J(ne,[-51,30,-21],[-54,69,-21],1.6),J(ne,[-63,34,0],[-54,34,0],28),J(Sn,[-64,34,0],[-63,34,0],15),E(ne,-30,22,0,48,4,42);for(let F of[-1,1])E(V,-30,32,F*22,49,20,4),E(ot,-30,42,F*22,50,3,5),E(L,-30,35,F*24,12,4,1);E(V,-54,32,0,4,20,47),Y(he,-24,45,0,5,46,5),Y(Jt,-24,24,0,16,4,16)});for(let F of[-1,1])Nt(32,F,14),Nt(-32,F,14);let U=nt(j,-24,68,0,rt-W);tt("gunner"+H,U,()=>{let F=At(U);F.plate(V,-11,-11,0,14,20,17),F.box(ot,-16,-10,0,6,16,14);for(let Z of[-1,1])F.rod(Jt,[-11,-19,Z*4],[-8,-30,Z*6],6,"limb"),F.rod(V,[-8,-30,Z*6],[-11,-42,Z*7],5,"limb"),F.box(ne,-10,-42,Z*7,9,4,6),F.ball(ot,-10,-4,Z*7,7,7,7),F.rod(V,[-10,-4,Z*7],[-7,-12,Z*10],5),F.rod(Jt,[-7,-12,Z*10],[2,-3,Z*4],5)}),pt(U,-10,6,0,.47),Ut(nt(U,2,0,0,0,ct.elevation||0),Bt)}}return{begin:b,model:ut,finish:R}}var Gb=n=>360*Math.sin((n-Ce)/544);function E0(n,{mobile:t=!1,createCanvas:e}={}){let i=2134,s=()=>(i=i*16807%2147483647)/2147483647,r=e?e():document.createElement("canvas"),o=t?2:1;r.width=3072/o,r.height=1536/o;let a=r.getContext("2d"),c=a.createImageData(r.width,r.height),l=Float32Array.from({length:65536},()=>s()-.5);function h(A,B){let N=Math.floor(A),k=Math.floor(B),tt=A-N,K=B-k,G=(nt,ut)=>l[(nt&255)+((ut&255)<<8)];return(1-K)*((1-tt)*G(N,k)+tt*G(N+1,k))+K*((1-tt)*G(N,k+1)+tt*G(N+1,k+1))}for(let A=0;A<1536;A+=o)for(let B=0;B<3072;B+=o){let N=A-768,k=B-1536,tt=h(B/132,A/132),K=h(B/38,A/38),G=Math.min(Math.abs(N-45*Math.sin(k/290)),Math.abs(Math.abs(N)-322-60*Math.cos(k/230))+28,Math.abs(Math.abs(k)-641+N*.43)+32),nt=Math.min(1,Math.max(0,(Math.abs(N)-490)/120+tt*1.9+K*.52+.34+Math.sin(k*.012)*.27)),ut=tt*29+K*23+h(B/7,A/7)*17+s()*19-10,ct=Math.max(0,Math.min(1,(83-G+K*27)/42)),_t=4*(A/o*r.width+B/o);c.data[_t]=181+ut-66*nt+17*ct,c.data[_t+1]=149+ut-29*nt+12*ct,c.data[_t+2]=102+ut-33*nt+9*ct,c.data[_t+3]=255}a.putImageData(c,0,0),a.scale(1/o,1/o);for(let A of[-1,1])for(let B=0;B<3072;B+=5)a.fillStyle="rgba(93,61,39,"+(.09+s()*.13)+")",a.fillRect(B,768+45*Math.sin((B-1536)/290)+A*29,4,11);for(let A=0;A<21e3;A++)a.fillStyle=A%2?"#584a352b":"#fff2c835",a.fillRect(s()*3072,s()*1536,s()*5,s()*2);for(let A of[-1,1])for(let B of[-1,1]){a.strokeStyle="#77593945",a.lineWidth=4,a.setLineDash([4,2]),a.beginPath();for(let N=-1536;N<1536;N+=5)a.lineTo(N+1536,768+A*(322+60*Math.cos(N/230))+B*11);a.stroke()}i=13621;let u=new os(r);u.colorSpace=Re,u.anisotropy=4,u.wrapS=u.wrapT=Ws,u.repeat.set(3,3),u.offset.set(-1,-1);let f=new Pe(new Pn(18432,9216),new We({map:u,roughness:1}));f.rotation.x=-Math.PI/2,f.position.x=Ce,f.receiveShadow=!0,n.add(f);let d={},g=new an,x=new as(.5,1,t?5:7,1,t),p=new cs(.5),m=new Ee(.5,.5,1,t?4:8,1,t);function v(A){return xr(A.map(([B,N,k,tt,K])=>{let G=x.clone().scale(k,tt,k).rotateY(K).translate(0,N,0),nt=new zt(B),ut=new Float32Array(G.attributes.position.count*3);for(let ct=0;ct<ut.length;ct+=3)nt.toArray(ut,ct);return G.setAttribute("color",new me(ut,3))}))}let y=v([[2771260,.42,.52,.56,0],[4020547,.59,.42,.56,.43],[5334855,.76,.32,.56,-.31]]),_=v([[4413498,.8,1,1.45,0],[5993282,1.23,.68,1.16,0]]);function T(A,B,N,k,tt,K,G,nt,ut=0,ct=0,_t=0){var H;let bt=A.uuid,Et=(H=d[bt])!=null?H:d[bt]={shape:A,items:[]},Q=new Yt().makeRotationFromEuler(new He(_t,ut,ct,"YXZ")).scale(new z(K,G,nt)).setPosition(N,k,tt);Et.items.push([Q,new zt(B)])}T(g,8485205,Ce,-12,0,14e3,20,14e3);for(let A=0;A<260;A++){let B=s()*7200-2400,N=-1250-s()*3200;T(p,A%2?6707562:5198432,B*2,-160,N*2,1100+s()*2760,700+(-N-720)*s()*1.45,1100+s()*900,s(),s()*.35)}for(let A=0;A<3600;A++){let B=s()*9600-2400,N=s()*6400-3460;if(B>-135&&B<_i.width+135&&Math.abs(N)<Es+105)continue;let k=(80+s()*255)*(N>1700?1.25:N>1e3?.5:1);t&&A%2&&Math.abs(N)>1700||(T(m,4797478,B,k*.2,N,8,k*.45,8),T(y,16777215,B,0,N,k,k,k,s()),s(),s())}for(let A=0;A<2800;A++){let B=s()*5500-350,N=s()*3e3-1500;if(!(Math.abs(N)<Es-65&&s()<.85))if(A%4===0){let k=s()*(Math.abs(N)>Es?68:9)+3;T(p,A%3?9010022:6643282,B,0,N,k*1.5,k,k,s())}else for(let k=0;k<(t?1:3);k++)T(x,k%2?8684355:11641437,B+k*3,3,N,4,6+s()*11,5,s(),k*.4-.4)}for(let A=0;A<36;A++)s();for(let A of[-1,1])for(let B of[-1,1]){for(let N=0;N<6;N++){let k=Ce+A*(420+N*310),tt=B*(1070+s()*80);for(let K=0;K<11;K++){let G=k+s()*195-90,nt=tt+s()*110-55,ut=s()*68+22;K%3===0?T(p,7957591,G,0,nt,ut*1.4,ut,ut,s()):(T(m,5718321,G,ut*.5,nt,6,ut,6),T(_,16777215,G,0,nt,ut,ut,ut))}}for(let N=0;N<5;N++){let k=Ce+A*(510+N*305);T(g,5851445,k,17,B*830,6,34,6),T(g,12890250,k,33,B*830,35,11,5)}}let b=[];for(let{shape:A,items:B}of Object.values(d)){let N=new Ge(A,new We({flatShading:!0,vertexColors:!!A.attributes.color}),B.length);t?b.push(hm(N,B)):B.forEach(([k,tt],K)=>{N.setMatrixAt(K,k),N.setColorAt(K,tt)}),N.castShadow=N.receiveShadow=!0,n.add(N)}let R=[],C=[],S=[];for(let A=0;A<=128;A++){let B=Ce+(A-64)*50,N=Gb(B),k=100+s()*18;for(let tt of[-1,-.78,.78,1]){R.push(B,.8,N+tt*k);let K=(Math.abs(tt)===1?.63:.94)+s()*.09;C.push(K,K*.69,K*.38)}for(let tt=0;A&&tt<3;tt++){let K=(A-1)*4+tt;S.push(K,K+1,K+4,K+4,K+1,K+5)}}let M=new le;M.setAttribute("position",new jt(R,3)),M.setAttribute("color",new jt(C,3)),M.setIndex(S),M.computeVertexNormals();let I=new Pe(M,new We({vertexColors:!0,roughness:1,transparent:!0,opacity:.56,depthWrite:!1}));I.receiveShadow=!0,n.add(I);let D;return(A=0,B,N)=>{for(let k of b)k(B,N);D!==A&&(D=A,I.visible=A===1,f.material.color.set(A?16762006:16777215))}}var Bn=.85;function C0(n,t){var lt;let{renderer:e}=t;if(!e)return null;let i=new Ks,s=A0(i,!0,!!((lt=e.extensions)!=null&&lt.has("WEBGL_multi_draw"))),r=e.domElement;n.before&&(r.id="landscape",n.before(r)),i.background=new zt(15978399),i.fog=new to(16111278,7550,12300);let o=new or(16770236,2.22);o.position.set(900,2200,1340),o.target.position.set(Ce,0,0),i.add(o,o.target,new sr(16775663,12037040,1.55)),o.castShadow=!0,Object.assign(o.shadow.camera,{left:-3080,right:3080,top:2760,bottom:-2760,near:5,far:6600}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.setScalar(t.mobile?1024:2048),o.shadow.normalBias=1.2,o.shadow.bias=-24e-5,e.shadowMap.enabled=!0,e.shadowMap.type=So;let a=E0(i,t),c=r0(i),l=s0(i),h=fm(i,t.createCanvas),{cam:u,base:f,project:d,ground:g,view:x,resize:p}=Wb(),m,v;function y(it,q,ot=1){var W;m=it,v=q,p(it,q),G=n.clientHeight;let L=(W=t.bufferScale)!=null?W:t.mobile?Ku(devicePixelRatio,n.clientWidth,G,ot):1,V=t.mobile?Math.round(n.clientWidth*L):n.width,rt=t.mobile?Math.round(G*L):n.height;(r.width!==V||r.height!==rt)&&e.setSize(V,rt,!1)}let _=new Yt,T=new Vn,b=new Je,R=new Yt,C=new z(Bn,Bn,Bn),S=new Ge(new Ee(1,1,1,7),new $e,300);S.frustumCulled=!1,i.add(S);let M=new z(0,1,0),I=new z,D=new z,A=new z,B=new z,N=new on,k=new zt(16744736),tt=new zt(16773015),K=new Yt,G,nt=new le,ut=new me(new Float32Array(260*18*6),3),ct=new me(new Float32Array(ut.array.length),3);nt.setAttribute("position",ut),nt.setAttribute("color",ct);let _t=new no(nt,new tr({transparent:!0,opacity:.68,vertexColors:!0,depthWrite:!1,blending:wo}));_t.frustumCulled=!1,i.add(_t);let bt=cm(ut,ct);function Et(it,q){let ot=bt(it,q,Bn,t.enemyDetail);if(_t.visible=ot>0,nt.setDrawRange(0,ot),ot)for(let L of[ut,ct])L.clearUpdateRanges(),L.addUpdateRange(0,ot*3),L.needsUpdate=!0}function Q(it,q,ot,L,V,rt){var At,E,w;let{shots:W}=L,j=f.position.distanceTo(o.target.position);i.fog.near=j+400,i.fog.far=j+5150,u.copy(f),T.setFromProjectionMatrix(_.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),a(V==null?void 0:V.zone,T,_),l(V,t.mobile?T:null),h(V,rt,u,G);let vt=r.height*u.projectionMatrix.elements[5]*.5,mt=u.matrixWorldInverse.elements,wt=(At=t.detail)!=null?At:1,Bt=t.enemyDetail?1.12:1;s.begin();for(let Y of[it,q])for(let J of Y){if(J.crashed||J.queued)continue;J.world=!0;let yt=Se(J.k),pt=V&&!yt?V.groundHeight(J.x,J.y):0,Ut=J.t&&t.enemyDetail?yt?1.12:J.k>=11&&J.k!==15?1.22:1.58:1,St=yt?192:J.k>=11&&J.k!==15?144:96;if(b.center.set(J.x,pt+(J.alt||44)*Bn,J.y),b.radius=St*Bn,Y!==q&&!T.intersectsSphere(b)){J.tip=null;continue}let Nt=-(mt[2]*J.x+mt[6]*b.center.y+mt[10]*J.y+mt[14]),Mt=St*Ut*Bn*vt/Math.max(1,Nt)*wt*(J.t?Bt:1);J.distant=t.mobile&&um(Mt,J.distant),J.small=J.distant&&Mt<(J.small?29:25);let Ct=Y===q?Math.min(1,J.age/J.fall):0;if(R.identity(),Se(J.k)&&Ct)R.makeRotationZ(J.k===13?Ct*1.3*J.facing:0).setPosition(J.x,J.alt*Bn*(1-Ct*Ct)+Ct*16,J.y),R.scale(C).multiply(K.makeTranslation(0,J.k===13?-65:-49,0));else{let Vt=Ct*Math.PI*.49;R.makeRotationZ(-Vt).setPosition(J.x,Math.sin(Vt)*9,J.y),R.scale(C)}R.elements[13]+=pt,Ct&&(R.elements[13]-=(E=J.sink)!=null?E:Math.max(0,J.age-1.75)**2*100),Ut!==1&&R.scale(C.setScalar(Ut)),s.model(J,ot,R,!!Ct),Ut!==1&&C.setScalar(Bn)}s.finish(),S.count=0;for(let Y of W){if(!Y.launched&&Y.u.tip&&(Y.origin=Y.u.tip,Y.launched=!0),!Y.origin||S.count>=300)continue;I.fromArray(Y.origin),D.set(Y.x,Y.end*Bn/.48,Y.y),A.subVectors(D,I);let J=Math.min(A.length(),Y.heavy?23:32);I.lerp(D,Y.age/Y.duration);let yt=Y.heavy?3:1.15;R.compose(I,N.setFromUnitVectors(M,A.normalize()),B.set(yt,J,yt)),S.setMatrixAt(S.count,R),S.setColorAt(S.count++,Y.heavy?k:tt)}if(_s(S),Et(it,ot),c(L,q),t.mobile){e.shadowMap.autoUpdate=!1;let Y=(w=rt==null?void 0:rt.shadowTime)!=null?w:ot;e.shadowMap.needsUpdate=!V||V.shadowAt==null||Math.abs(Y-V.shadowAt)>.075/wt,V&&e.shadowMap.needsUpdate&&(V.shadowAt=Y)}e.render(i,u)}let H=new ar;function ft(it,q){var L;H.setFromCamera({x:it/m*2-1,y:1-q/v*2},f);let ot=i.children.filter(V=>V.visible&&(V.userData.structure||V.userData.badges));for(let V of H.intersectObjects(ot,!1)){let{structure:rt,badges:W}=V.object.userData;if(rt)return(L=V.object.userData.owners[V.instanceId])!=null?L:!1;if(V.uv.y>.1&&V.uv.y<.9&&Math.abs(V.uv.x-.5)<.43)return W[V.instanceId]}}return{resize:y,project:d,ground:g,render:Q,view:x,plotHit:ft}}function Wb(){let n=new ke(38,1,20,22e3),t=n.clone(),e=new z,i=new Ve(new z(0,1,0),0),s=new ar,r,o,a,c=0,l=.52,h=7150;function u(x,p,m=1){r=x,o=p,a=Math.min(1.22,l+Math.max(0,p/x-.54)*.41),t.aspect=x/p;let v=Math.min(x*166e-6,p/(3100*Math.sin(a)+300));t.fov=Nh.radToDeg(2*Math.atan(p/(2*7150*v))),t.position.set(Ce+Math.sin(c)*h*Math.cos(a),h*Math.sin(a),h*Math.cos(c)*Math.cos(a)),t.lookAt(Ce,0,0),t.updateMatrixWorld(),t.updateProjectionMatrix(),t.projectionMatrix.elements[9]=.055,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}function f(x,p,m=0){return e.set(x,m,p).project(t),[(e.x+1)*r/2,(1-e.y)*o/2,o*t.projectionMatrix.elements[5]/(2*(h-(x-Ce)*Math.sin(c)*Math.cos(a)-p*Math.cos(c)*Math.cos(a)))*Bn/.48]}function d(x,p){s.setFromCamera({x:x/r*2-1,y:1-p/o*2},t);let m=s.ray.intersectPlane(i,e);return m?[m.x,m.z]:[Ce,-Es]}function g(x,p,m=7150){c=x,l=p,h=m,u(r,o)}return{cam:n,base:t,resize:u,project:f,ground:d,view:g}}function qb(n,t=Yi){let e=()=>{var H;return((H=n.createLayer)==null?void 0:H.call(n))||n.createCanvas()},i=e(),s=i.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!0});if(!(s!=null&&s.createVertexArray))throw Error("\u5F53\u524D\u8BBE\u5907\u672A\u63D0\u4F9B WebGL 2");i.addEventListener||(i.addEventListener=i.removeEventListener=()=>{});let r=new Zc({canvas:i,context:s,antialias:!0});r.localClippingEnabled=!0;let o={},a=Qu(),c={renderer:r,createCanvas:e,mobile:!0,enemyDetail:!0,detail:1},l=C0(o,c),h=ff(),{units:u,combat:f,fallen:d}=h,g=[],x={cash:0,plot:null,shadowTime:0,moving:!1},p=0,m=0,v=null,y=0;function _(){v=null}i.addEventListener("webglcontextrestored",_);let T,b,R,C,S=[],M=new Map,I=new Map,D=[],A,B=0,N=3950,k=0,tt=3950;function K(H,ft){var it;if(T!==H&&(T=H,b=(it=H.tier)!=null?it:0,C=null,S.length=0,M.clear(),I.clear(),A=null),(A==null?void 0:A.zone)===H.zone&&H.land.every((q,ot)=>{let L=A.sites[ot];return L.owned===!!q&&L.name===(q==null?void 0:q.name)&&L.level===(q==null?void 0:q.level)}))return;let lt=A;A=Ho(_i),A.zone=H.zone,D.length=0,lt&&(A.core.deck=lt.core.deck),H.land.forEach((q,ot)=>{var wt,Bt,At,E;if(!q)return;let L=A.sites[ot];if(L.owned=!0,L.name=q.name,L.level=q.level,!q.name)return;let V=t[q.name],rt=(wt=V.facility)==null?void 0:wt.model,W=["","mine","barracks","factory","airport"].indexOf(rt),j=W>0?W:V.group===1?V.target==="\u7A7A\u4E2D"?6:5:2,vt=A.place(j,L,1/0);rt&&W<0&&(vt.model=rt),V.facility&&(vt.hp=vt.max=(At=(Bt=V.facility.upgradeHp)==null?void 0:Bt[q.level-2])!=null?At:V.facility.hp),vt.level=q.level,vt.assemblyKey=q;let mt=lt==null?void 0:lt.sites[ot];V.facility&&(mt==null?void 0:mt.name)===q.name&&mt.level+1===q.level&&!H.inBattle&&(I.set(ot,{tile:q,start:ft}),M.delete(ot)),lt&&!H.inBattle&&lt.sites[ot].name!==q.name?M.set(ot,ft):vt.deck=(E=lt==null?void 0:lt.sites[ot].unit)==null?void 0:E.deck}),Xo(H),A.facades=Al(H);for(let q of A.facades){let ot=q.index<0?A.core:A.sites[q.index].unit;ot.exposed=q.exposed,ot.gate=q.gate}if(lt&&!H.inBattle)for(let q of[A.core,...A.buildings])q.deck!=null&&q.deck!==q.lift&&D.push({b:q,from:q.deck,start:ft})}function G(H,ft){let lt=l.plotHit(H,ft);if(lt===!1)return-2;if(lt!==void 0)return A.sites.indexOf(lt);let[it,q]=l.ground(H,ft);return Math.hypot(it-Ce,q)<A.radius*.9?-2:A.sites.findIndex(ot=>{let L=Math.abs(it-ot.x),V=Math.abs(q-ot.y);return L<=A.radius*.866&&V+L/Math.sqrt(3)<=A.radius})}let nt=H=>Ce+H/.17,ut=H=>H/.15;function ct(H,ft,lt,it,q,ot,L){var Y,J,yt,pt,Ut,St,Nt,Ot,Mt,Ct,Vt;let V=Date.now(),rt=V-p,W=Math.min(.12,Math.max(0,rt/1e3));v||rt>250||T!==it?a.reset():a.sample(rt)&&(c.detail=a.scale),p=V,!q&&it.flights&&(m+=W),K(it,V);let j=o.clientWidth!==ft||o.clientHeight!==lt||c.bufferScale!==L,vt=(Y=it.tier)!=null?Y:0,mt=Lr(it),wt=A.sites[ot];if(!q&&v===A&&!j&&B===k&&tt===N&&vt===b&&x.cash===mt&&x.plot===wt&&y===it.army.length&&!Wo(it)&&!((J=s.isContextLost)!=null&&J.call(s)))return H.drawImage(i,0,0,ft,lt),!1;v=null;let Bt=!q&&El(it,W);for(let st of A.facades){let xt=st.index<0?A.core:A.sites[st.index].unit;xt.door=uf(it,st.index)}for(let st=D.length-1;st>=0;st--){let{b:xt,from:Rt,start:U}=D[st],F=An((V-U)/750);F===1?(xt.deck=xt.lift,delete xt.animatedHeight,D.splice(st,1)):(xt.animatedHeight=Rt+(xt.lift-Rt)*F,Bt=!0)}for(let[st,{tile:xt,start:Rt}]of I){let U=A.sites[st].unit,F=(V-Rt)/hn.transitionMs;F>=1||q||it.land[st]!==xt||!U?(U&&delete U.assembly,I.delete(st)):(U.assembly=Math.max(0,F),Bt=!0)}for(let[st,xt]of M){let Rt=A.sites[st].unit,U=An((V-xt)/750);Rt&&(Rt.construction=U),!Rt||U===1?M.delete(st):Bt=!0}j&&(c.bufferScale=L,o.clientWidth=ft,o.clientHeight=lt,l.resize(ft,lt)),(j||B!==k||tt!==N)&&(B+=(k-B)*.22,N+=(tt-N)*.22,Math.abs(k-B)<=.002&&(B=k),Math.abs(tt-N)<=1&&(N=tt),l.view(B,.68,N)),h.begin();let At=(pt=(yt=q==null?void 0:q.visualTime)!=null?yt:q==null?void 0:q.time)!=null?pt:m,E=q==null?void 0:q.guns[0];b!==vt&&(C=vt>b?b:null,R=V,b=vt),(q||V-R>=hn.transitionMs)&&(C=null),A.core.tier=vt,A.core.upgradeFrom=C,C!=null&&(A.core.upgradeProgress=(V-R)/hn.transitionMs,Bt=!0),A.core.pitch=(E==null?void 0:E.pitch)||0,A.core.recoil=xf(At-((Ut=E==null?void 0:E.fired)!=null?Ut:-10));for(let st of(q==null?void 0:q.targets)||g){let xt=st.site==null?A.core:A.sites[st.site].unit;!xt||!Er(xt)||(xt.yaw=(St=st.yaw)!=null?St:0,xt.cd=Math.max(0,Er(xt).period-(At-((Nt=st.fired)!=null?Nt:-10))))}it.army.forEach((st,xt)=>{var gt,Pt,te,qt,ce,Ne;let Rt=q==null?void 0:q.units[xt],U=Yi[st].icon-5;if(Se(U)){let de=(gt=Rt==null?void 0:Rt.flight)!=null?gt:Rl(Ll(it,xt),U,W);q||(Bt=!0);let qe=h.actor(U,nt(de.x),ut(de.y),0,de.yaw,xt+At*9,de.alt);qe.pitch=de.pitch,qe.bank=de.bank,qe.queued=de.age<0,qe.flightKey=de,qe.flash=Math.max(0,.13-At+((Pt=Rt==null?void 0:Rt.fired)!=null?Pt:-10));return}let F=(te=Wo(it))==null?void 0:te.get(xt);if(F){let de=h.actor(U,nt(F.x),ut(F.y),0,F.yaw,xt+At*12,0);de.queued=F.age<0,de.gait=1,de.phase=xt+F.age*13;return}let{x:Z,y:at}=Rt!=null?Rt:Ll(it,xt);if(Rt){let de=h.actor(U,nt(Z),ut(at),0,(qt=Rt.yaw)!=null?qt:Math.atan2(at/.15,Z/.17),xt+At*9,0);de.gait=Rt.moving?1:0,de.flash=Math.max(0,.13-At+((ce=Rt.fired)!=null?ce:-10)),de.flash&&Rt.aim!=null&&(de.direction=Rt.aim);return}let X=S[xt];X||(X=S[xt]={x:Z,y:at,tx:Z,ty:at}),(X.tx!==Z||X.ty!==at)&&(X=S[xt]={x:X.x,y:X.y,fromX:X.x,fromY:X.y,tx:Z,ty:at,start:V});let O=Math.atan2(at/.15,Z/.17);if(X.start!=null){let de=An((V-X.start)/460);X.x=X.fromX+(Z-X.fromX)*de,X.y=X.fromY+(at-X.fromY)*de,de===1?X.start=null:(Bt=!0,O=Math.atan2((at-X.fromY)/.15,(Z-X.fromX)/.17))}h.actor(U,nt(X.x),ut(X.y),0,O,xt+At*9,0),X.start!=null&&(u[xt].gait=1,u[xt].phase=xt+(V-X.start)*.018),u[xt].flash=Math.max(0,.13-At+((Ne=Rt==null?void 0:Rt.fired)!=null?Ne:-10))});for(let st of(q==null?void 0:q.enemies)||g){st.renderIndex=u.length;let xt=h.actor(st.k,nt(st.x),ut(st.y),1,(Ot=st.yaw)!=null?Ot:st.a+Math.PI,st.phase,Mi(st.k));xt.flightKey=st,xt.gait=st.moving?1:0,xt.flash=Math.max(0,.13-At+((Mt=st.fired)!=null?Mt:-10)),xt.stance=st.moving?0:.42}for(let st of(q==null?void 0:q.ruins)||g)At-st.at<1.3&&h.event(nt(st.x),ut(st.y),At-st.at,225);for(let st of(q==null?void 0:q.fallen)||g){let xt=(Ct=st.yaw)!=null?Ct:st.a+Math.PI,Rt=nt(st.x),U=ut(st.y);if(vn(st.k)&&(h.event(Rt,U,st.age,135,Mi(st.k)*.48),Se(st.k)||h.event(Rt,U,st.age,0,0,!0)),!vn(st.k)||Se(st.k)){let F=h.body();F.k!==st.k&&(F.small=F.distant=void 0),F.k=st.k,F.x=Rt,F.y=U,F.t=1,F.facing=1,F.yaw=F.direction=xt,F.age=st.age,F.sink=af(st.age),F.phase=st.phase,F.fall=Se(st.k)?.9:.32,F.alt=Mi(st.k),F.crashed=Se(st.k)?!1:void 0}}for(let st of(q==null?void 0:q.shots)||g){let xt=nt(st.x),Rt=ut(st.y),U=.14-st.life,F=st.gun;if(st.enemy){let O=st.enemy.hp>0?u[st.enemy.renderIndex]:null,gt=st.building.site==null?A.core:A.sites[st.building.site].unit,Pt=(((gt==null?void 0:gt.lift)||0)+73)*.48/.85;h.shot(O,xt,Mi(st.enemy.k)*.85+65,Rt,nt(st.u),ut(st.v),Pt,st.blast,U),h.event(nt(st.u),ut(st.v),U,st.blast?96:33,Pt);continue}let Z=u[F.army],at=gf(st.k)*.48/.85,X=Z?st.alt!=null?st.alt*.85:Z.alt*.85+48:A.groundHeight(xt,Rt)+(F.site==null?170:98);h.shot(Z,xt,X,Rt,nt(st.u),ut(st.v),at,st.blast,U,st.origin),st.blast&&h.event(nt(st.u),ut(st.v),U,65,at)}A.core.hp=it.hp,x.cash=mt,x.plot=wt;let w=Bt||Math.abs(k-B)>.002||Math.abs(tt-N)>1;if(q||(w&&(x.shadowTime+=W),x.moving&&!w&&(A.shadowAt=null),x.moving=w),l.render(u,d,At,f,A,q?null:x),H.drawImage(i,0,0,ft,lt),q){for(let st of q.enemies){let[xt,Rt]=l.project(nt(st.x),ut(st.y),Mi(st.k)*.85+(Se(st.k)?93:133));H.fillStyle="#5c1816",H.fillRect(xt-10,Rt-1,20,4),H.fillStyle="#ff6350",H.fillRect(xt-9,Rt,18*st.hp/st.max,2)}for(let st of q.targets){if(!st.hp||st.hp===st.max||st.site==null)continue;let[xt,Rt]=l.project(nt(st.x),ut(st.y),(((Vt=A.sites[st.site].unit)==null?void 0:Vt.lift)||0)+166);H.fillStyle="#182229",H.fillRect(xt-21,Rt,42,5),H.fillStyle=st.hp<st.max*.35?"#ff7250":"#67ebce",H.fillRect(xt-20,Rt+1,40*st.hp/st.max,3)}}return!q&&!w&&(v=A,y=it.army.length),w}function _t(H){var lt;if(H===-2)return l.project(Ce,0,A.core.lift+120);let ft=A.sites[H];return l.project(ft.x,ft.y,((lt=ft.unit)==null?void 0:lt.lift)||5)}function bt(H){var lt,it;let ft=(it=(lt=H.flight)==null?void 0:lt.alt)!=null?it:H.k!=null?Mi(H.k):0;return l.project(nt(H.x),ut(H.y),ft*.85+(ft||H.item==null&&H.k==null?0:32))}function Et(H,ft){let[lt,it]=l.ground(H,ft);return{x:(lt-Ce)*.17,y:it*.15}}function Q(H,ft,lt,it){let q=Tn[ft];H.beginPath();for(let ot=0;ot<64;ot++){let L=ot*Math.PI/32,[V,rt]=l.project(nt(q.x+lt*Math.cos(L)),ut(q.y+lt*Math.sin(L)),3);ot?H.lineTo(V,rt):H.moveTo(V,rt)}H.closePath(),H.fillStyle=it+"10",H.fill(),H.strokeStyle=it,H.lineWidth=1.5,H.stroke()}return{draw:ct,invalidate:_,pick:G,anchor:_t,screen:bt,coverage:Q,destination:Et,reset(){k=0,tt=3950},rotate:H=>k+=H,zoom:H=>tt=Math.min(7800,Math.max(1500,tt+H))}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
