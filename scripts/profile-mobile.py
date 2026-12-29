"""Instrument a real WebGL scene with deterministic simulation, no player save or remote calls."""
import argparse
from playwright.sync_api import sync_playwright

args=argparse.ArgumentParser()
args.add_argument('--zone',type=int,default=1)
args.add_argument('--stage',type=int,choices=range(1,6),default=1)
args.add_argument('--port',type=int,default=5173)
args.add_argument('--frames',type=int,default=54)
args.add_argument('--dpr',type=float,default=3)
args.add_argument('--preview')
args.add_argument('--fire',action='store_true',help='Preview simultaneous building and moving enemy fires')
args.add_argument('--prepare',action='store_true',help='Draw the base before the first combat frame')
args.add_argument('--energy',action='store_true',help='Exercise beam, arc and plasma towers with a fixed camera')
args.add_argument('--towers',action='store_true',help='Field every defense type at level 5 with six mines')
args.add_argument('--bursts',action='store_true',help='Force 20 simultaneous explosions and warm up in preparation mode')
args.add_argument('--layer',action='store_true',help='Use the H5 compositor instead of the mini-game blit')
args.add_argument('--deploy',action='store_true',help='Deploy ten fighters at frame 20')
args.add_argument('--msaa',action=argparse.BooleanOptionalAction,default=True,help='Use --no-msaa for comparison')
args.add_argument('--invaders',action='store_true',help='Stress all four new enemy rigs in six simultaneous groups')
opts=args.parse_args()
if opts.frames<4: args.error('Use at least four frames')
with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--enable-unsafe-swiftshader','--enable-precise-memory-info'])
    page=browser.new_page(viewport={'width':844,'height':390},device_scale_factor=opts.dpr,is_mobile=True,has_touch=True)
    page.on('pageerror',lambda e: print(e.stack))
    page.on('console',lambda m: print(m.text[:700]) if m.type=='error' else None)
    url=f'http://localhost:{opts.port}/mobile-profile'
    page.route(url,lambda r:r.fulfill(content_type='text/html',body='<meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0">'))
    page.goto(url)
    print(page.evaluate("""async ({fire,zone,stage,frames,dpr,msaa,deploy,layer,bursts,prepare,towers,energy,invaders})=>{
 const {scene}=await import('/mini/scene.js')
 const {minimap}=await import('/mini/minimap.js')
 const radar=minimap()
 // Vite may have timestamped imports after hot reload. Reuse the same registry.
 const loaded=path=>import(performance.getEntriesByType('resource').find(e=>new URL(e.name).pathname===path).name)
 const [{fresh,items},{enter,battle,need},{canvasRatio}]=await Promise.all(
  ['/mini/library.js','/mini/campaign.js','/battle/performance.js'].map(loaded))
 const p=fresh();p.sandbox=true;enter(p,zone-1)
 if(!p.run)throw Error("Invalid zone")
 p.run.stage=stage-1
 const r=p.run
 const buildings=items.filter(t=>t.facility)
 r.land=r.land.map((_,i)=>({name:buildings[i%buildings.length].name,level:5}))
 r.squadIssued=true;r.tier=4
 r.army=['步枪兵','防空兵','机枪兵','火箭兵','狙击兵','防爆兵','坦克','武装吉普','装甲车','火箭炮车','堡垒机甲','雷达车','对地攻击机','直升机','战斗机','轰炸机','空中母舰','隐形轰炸机','倾转旋翼机','拦截蜂群','截击机','攻城蜂群','海上巡逻机','诱饵机群']
 if(deploy)r.army.length=14
 if(towers){
  const defs=items.filter(t=>t.defense)
  r.land=r.land.map((_,i)=>({name:defs[i]?.name??'矿场',level:5}))
  r.army=[]
 }
 if(energy){
  const names=['矿场','矿场','矿场','矿场','矿场','矿场','电弧塔','光束拦截塔','激光防空塔','粒子束炮','电弧塔','磁轨炮','等离子炮','光束拦截塔','粒子束炮','电弧塔','激光防空塔','量子歼灭塔']
  r.land=r.land.map((_,i)=>names[i]?{name:names[i],level:5}:null)
  r.army=[]
 }
 const b=battle(r)
 for(const u of b.units)if(u.flight)u.flight.age=2
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12,k=invaders?17+i%4:6+i%11
  b.enemies.push({k,x:208*Math.cos(a),y:182*Math.sin(a),d:208,hp:1e6,max:1e6,phase:i})
 }
 if(fire){
  for(const t of b.targets)if([0,3,9].includes(t.site)){t.burning=4;t.hp*=.7}
  for(let i=0;i<5;i++){b.enemies[i].burnUntil=4;b.enemies[i].burnRate=6}
 }
 const scale=canvasRatio(844,390,dpr),width=420*844/390
 const out=document.createElement('canvas');document.body.appendChild(out)
 out.width=Math.round(844*scale);out.height=Math.round(390*scale);out.style.width='844px'
 const c=out.getContext('2d'),density=scale*390/420;c.scale(density,density)
 const api={createLayer:()=>document.createElement('canvas'),createImage:()=>new Image(),assets:{'ground.jpg':'/mini/ground.jpg'}}
 let source,copy=0
 if(layer){
  const {webLayer}=await import('/mini/webLayer.js')
  const compositor=webLayer(out)
  compositor.setViewport({x:0,y:0,width:844,height:390})
  out.style.position='fixed'
  api.mountField=canvas=>{source=canvas;compositor.mountField(canvas)}
 }
 const now=()=>performance.now()
 const ground=new Image()
 ground.src=api.assets['ground.jpg']
 await ground.decode()
 const begin=now(),view=scene(api,undefined,ground,msaa),init=now()-begin
 const raf=()=>new Promise(resolve=>requestAnimationFrame(resolve))
 const blit=c.drawImage.bind(c)
 c.drawImage=(src,...args)=>{source=src;const start=now();blit(src,...args);copy=now()-start}
 const rows=[],sizes=[]
 if(prepare||bursts){
  view.draw(c,width,420,b.r,null,-1,density)
  await raf()
 }
 if(bursts){
  for(let i=0;i<20;i++)b.ruins.push({x:223*Math.cos(i),y:204*Math.sin(i),at:.04})
 }
 let prev=await raf()
 for(let i=0;i<=frames;i++){
  if(i===6&&!energy)view.camera.wheel(width/2,210,-262)
  if(i===16||i===32){
   const x=width/2
   view.camera.begin(x-100,210,x+100,210,0)
   view.camera.move(x-71,139,x+71,281,16)
   view.camera.end(17)
  }
  if(i===28&&!energy)view.camera.wheel(width/2,210,356)
  const t=now()
  if(deploy&&i===20&&!b.reinforce(items.find(t=>t.name==='战斗机'),10))throw Error(need(b.r,items.find(t=>t.name==='战斗机'),null,10)||'Cannot deploy')
  b.step(1/60)
  const t1=now()
  view.draw(c,width,420,b.r,b,-1,density)
  radar.draw(c,view,width,420)
  const t2=now(),stamp=await raf()
  if(sizes.at(-1)!==source.width+'x'+source.height)sizes.push(source.width+'x'+source.height)
  rows.push({heap:performance.memory?.usedJSHeapSize??0,gap:stamp-prev,sim:t1-t,draw:t2-t1-copy,copy})
  prev=stamp
 }
 const report={zone,stage,version:r.mission.version,peakSampledJSHeapMiB:Math.max(...rows.map(row=>row.heap))/1048576||null,energy:energy?b.defense.rounds.active.map(p=>p.mode):null,towers:towers?{sleeping:b.network.offline.size,fired:b.targets.filter(g=>g.fired!=null).length,rounds:b.defense.rounds.nodes.length}:null,init,sizes,peakFrame:rows.reduce((j,v,i)=>i>=4&&v.gap>rows[j].gap?i:j,4),cold:rows[0],deployed:deploy?rows[20]:null,screen:[out.width,out.height]}
 for(const key of ['gap','sim','draw','copy']){
  const values=rows.slice(4).map(t=>t[key]).sort((a,b)=>a-b)
  report[key]=[.5,.95,1].map(q=>+values[Math.ceil(values.length*q)-1].toFixed(2))
 }
 return report
}""",vars(opts)),flush=True)
    if opts.preview:
        page.screenshot(path=opts.preview)
    browser.close()
