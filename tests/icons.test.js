import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {attribution,iconPainter,hudIcons,categoryIcons,statIcons} from '../mini/icons.js'
import selection from '../assets/game-icons/selection.json' with {type:'json'}

test('icon sheet is identical on all platforms and every cell has a source',()=>{
 const png=readFileSync('mini/game-icons.png')
 for(const target of ['wechat/intel','douyin'])assert.deepEqual(readFileSync('minigames/'+target+'/game-icons.png'),png)
 const sheet={ready:false,img:{}},calls=[]
 const draw=iconPainter({drawImage:(...args)=>calls.push(args)},sheet)
 assert.equal(draw('coin',10,10,20),false)
 sheet.ready=true
 assert.equal(draw('missing',10,10,20),false)
 for(const [key,[source]] of Object.entries(selection)){
  assert.match(readFileSync('assets/game-icons/'+source+'.svg','utf8'),/<svg/)
  assert.ok(draw(key,10,10,20))
  const [image,x,y,w,h,...target]=calls.at(-1)
  assert.equal(image,sheet.img)
  assert.ok(x+w<=png.readUInt32BE(16)&&y+h<=png.readUInt32BE(20))
  assert.deepEqual(target,[0,0,20,20])
 }
 assert.equal(new Set(calls.map(a=>a[1]+'/'+a[2])).size,Object.keys(selection).length)
 for(const key of [...hudIcons,...categoryIcons,...Object.values(statIcons)])assert.ok(selection[key])
})
test('credits enumerate every distinct Game Icons source with its creator',()=>{
 const labels=[]
 for(let page=0;page<Math.ceil(Object.keys(selection).length/12);page++){
  attribution(760,page,{text:t=>labels.push(t),button:()=>{},icon:()=>{}})
 }
 for(const [path] of Object.values(selection)){
  const [author,name]=path.split('/')
  const i=labels.indexOf(name.replace(/-/g,' '))
  assert.ok(i>=0)
  assert.equal(labels[i+1].toLowerCase(),author)
 }
 assert.ok(labels.some(t=>t.includes('creativecommons.org/licenses/by/3.0/')))
})

import {intelligence} from '../mini/intel/view.js'
test('attribute captions stay inside the selected entry and clear when changing tabs',()=>{
 const noop=()=>{},actions={},labels=[]
 let tap
 const ui=intelligence({sandbox:true},{rect:noop,panel:noop,lock:noop,sprite:noop,
  icon:()=>true,preview:()=>false,text:t=>labels.push(t),
  hit:(x,y,w,h,action)=>{if(w===84&&h===22&&!tap)tap=action},
  button:(label,x,y,w,h,fn)=>{actions[label]=fn}})
 const draw=()=>{labels.length=0;ui.draw(760)}
 draw();tap();draw()
 assert.ok(labels.some(t=>t.includes('基础生命')))
 actions['科技蓝图']();draw()
 actions['敌人图鉴']();draw()
 assert.ok(!labels.some(t=>t.includes('基础生命')))
})

test('Valley symbols keep their native palettes on the HUD and in the library',()=>{
 for(const name of [...hudIcons,...categoryIcons,'base','trophy','intel','core','boss']){
  assert.deepEqual(selection[name],['valley/'+name,'original'])
  const svg=readFileSync('assets/game-icons/valley/'+name+'.svg','utf8')
  assert.ok(new Set(svg.match(/#[0-9a-f]{6}/gi)).size>=2)
 }
})
