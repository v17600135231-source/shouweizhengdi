import './check-buildings.mjs'
import {build} from 'esbuild'
import {cpSync,copyFileSync,mkdirSync,writeFileSync,existsSync,readFileSync} from 'node:fs'
const scene=await build({write:false,entryPoints:['mini/scene.js'],bundle:true,platform:'browser',format:'cjs',target:'es2018',minify:true})
for(const [folder,api,env] of [['wechat','wx','WX_APPID'],['douyin','tt','TT_APPID']]){
 const dir='minigames/'+folder
 mkdirSync(dir,{recursive:true})
 cpSync('public/fonts',dir+'/fonts',{recursive:true})
 cpSync('public/sfx',dir+'/sfx',{recursive:true})
 writeFileSync(dir+'/scene.js',scene.outputFiles[0].contents)
 const file=dir+'/project.config.json'
 const config=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{}
 const appid=process.env[env]||config.appid||(api==='wx'?'touristappid':'')
 writeFileSync(file,JSON.stringify({projectname:'valley-front',compileType:'game',setting:{es6:true},...config,appid},null,2))
 writeFileSync(dir+'/game.json',JSON.stringify({deviceOrientation:'landscape'},null,2))
 for(const asset of ['game-icons.png','enemies.png','defenses.png','atlas.png','front.png','ground.jpg','facilities.png','fleet.png'])copyFileSync('mini/'+asset,dir+'/'+asset)
 await build({stdin:{contents:`import {boot} from './mini/game.js';boot(${api},cb=>requestAnimationFrame(cb),(...args)=>require("./scene.js").scene(...args))`,resolveDir:process.cwd()},
  external:['./scene.js'],minify:true,bundle:true,platform:'neutral',format:'iife',target:'es2018',outfile:dir+'/game.js',legalComments:'none'})
}
