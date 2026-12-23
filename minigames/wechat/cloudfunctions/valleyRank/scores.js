function profile(p){
 const name=typeof p?.name==='string'?Array.from(p.name.replace(/[\x00-\x1f\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,24).join(''):''
 const avatar=p?.avatar
 if(!name||typeof avatar!=='string'||avatar.length>1024||!/^https:\/\/(?:[\w-]+\.)*qlogo\.cn\//i.test(avatar))throw Error('微信资料无效')
 return {name,avatar}
}
function merge(old,s){
 const valid=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 if(!s||!valid(s.stages,750)||!valid(s.stars,2250)||s.stars<s.stages||s.stars>s.stages*3||
    !valid(s.waves,99999)||!valid(s.kills,9999999))throw Error('成绩无效')
 return {world:Math.max(old?.world||0,s.stars*1000+s.stages),
  endless:Math.max(old?.endless||0,s.waves*10000000+s.kills)}
}
module.exports={profile,merge}
