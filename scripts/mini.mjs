import {gameName} from '../mini/brand.js'
import {testMode} from '../mini/testing.js'
import './check-buildings.mjs'
import {build} from 'esbuild'
import {cpSync,copyFileSync,mkdirSync,writeFileSync,existsSync,readFileSync,readdirSync,statSync,renameSync} from 'node:fs'

const packs=[
 {name:'battle',label:'正在加载三维战场',images:['ground.jpg']},
 {name:'army',label:'正在加载作战部队',images:['atlas.png','fleet.png']},
 {name:'structures',label:'正在加载建筑与防御塔',images:['facilities.png','defenses.png']},
 {name:'intel',label:'正在加载敌人图鉴',images:['enemies.png','game-icons.png']},
 {name:'sfx',label:'正在加载音乐和音效',images:[]}
]
function bytes(dir,skip=[]){
 return readdirSync(dir,{recursive:true}).reduce((sum,path)=>{
  if(skip.includes(path.split('/')[0]))return sum
  const stat=statSync(dir+'/'+path)
  return sum+(stat.isFile()?stat.size:0)
 },0)
}
const scene=await build({write:false,entryPoints:['mini/scene.js'],inject:['mini/abortController.js'],bundle:true,platform:'browser',format:'cjs',target:'es2018',minify:true})
for(const [folder,api,env] of [['wechat','wx','WX_APPID'],['douyin','tt','TT_APPID']]){
 const dir='minigames/'+folder,wx=api==='wx'
 mkdirSync(dir,{recursive:true})
 const file=dir+'/project.config.json'
 const config=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{}
 const appid=process.env[env]||config.appid||(wx?'touristappid':'')
 writeFileSync(file,JSON.stringify({compileType:'game',setting:{es6:true},...config,projectname:gameName,...(wx?{cloudfunctionRoot:"cloudfunctions/"}:{}),appid},null,2))
 const game={deviceOrientation:'landscape'}
 if(wx){
  game.resizable=true
  game.openDataContext='openData'
  await build({stdin:{contents:"import {friends} from './mini/wechat/friends.js';friends(wx)",resolveDir:process.cwd()},
   bundle:true,minify:true,platform:'neutral',target:'es2018',outfile:dir+'/openData/index.js'})
 }
 if(wx)game.subpackages=packs.map(({name})=>({name,root:name+'/'}))
 writeFileSync(dir+'/game.json',JSON.stringify(game,null,2))
 cpSync('public/fonts',dir+'/fonts',{recursive:true})
 cpSync('public/sfx',dir+'/sfx',{recursive:true})
 copyFileSync('mini/front.png',dir+'/front.png')
 const manifest=[]
 for(const pkg of packs){
  const out=wx?dir+'/'+pkg.name:dir
  mkdirSync(out,{recursive:true})
  for(const asset of [...pkg.images,...(pkg.name==='battle'?['scene.js']:[])]){
   // Migrate the previous flat build without leaving duplicate main-package files.
   if(wx&&existsSync(dir+'/'+asset))renameSync(dir+'/'+asset,out+'/'+asset)
   if(asset==='scene.js')writeFileSync(out+'/'+asset,scene.outputFiles[0].contents)
   else copyFileSync('mini/'+asset,out+'/'+asset)
  }
  if(wx){
   // Only the loaded battle entry imports Three.js. Both sides share a main-package module.
   writeFileSync(out+'/game.js',pkg.name==='battle'?'require("../registry.js").scene=require("./scene.js").scene\n':'module.exports={}\n')
   manifest.push({...pkg,weight:bytes(out)})
  }
 }
 if(wx)writeFileSync(dir+'/registry.js','module.exports={}\n')
 const modulePath=wx?'./registry.js':'./scene.js'
 const useLogin=wx&&!testMode
 const gate=useLogin?`,(api,done,refresh)=>authenticate(api,done,refresh,${JSON.stringify(process.env.WX_CLOUD_ENV)},${JSON.stringify(process.env.WX_CLOUD_SERVICE)})`:''
 const login=useLogin?"import {authenticate} from './mini/wechat/account.js';":""
 await build({stdin:{contents:`${login}import {launch} from './mini/launch.js';launch(${api},cb=>requestAnimationFrame(cb),(...args)=>require("${modulePath}").scene(...args),${JSON.stringify(manifest)}${gate})`,resolveDir:process.cwd()},
  external:[modulePath],minify:true,bundle:true,platform:'neutral',format:'iife',target:'es2018',outfile:dir+'/game.js',legalComments:'none'})
 if(wx){
  const main=bytes(dir,['cloudfunctions',...packs.map(p=>p.name)])
  console.log('微信首包',Math.ceil(main/1024),'KiB')
  for(const {name,weight} of manifest)console.log(name,Math.ceil(weight/1024),'KiB')
  if(main>800*1024)throw Error('微信首包超出项目预算 800 KiB')
  if(manifest.some(p=>p.weight>3840*1024))throw Error('微信分包超出项目预算 3840 KiB')
 }
}
