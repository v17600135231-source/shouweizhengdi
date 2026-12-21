import {cues,knownCue} from '../mini/audio/sounds.js'
import core from '../mini/buildings/core/core.json' with {type:'json'}
import {readFileSync} from 'node:fs'
import {installBuildings} from '../mini/library.js'
import {catalog} from '../mini/facilities/catalog.js'

try{
 for(const key of Object.keys(cues))if(!readFileSync('public/sfx/'+key+'.mp3').length)throw Error('空音效 '+key)
 if(!Object.values(core.sounds).every(knownCue)||!core.arsenal.every(w=>knownCue(w.sound)))throw Error('主基地音效错误')
 const path=process.argv[2]
 if(path)installBuildings(JSON.parse(readFileSync(path,'utf8')))
 console.log('建筑配置通过校验，共 '+catalog.ids.size+' 座，含运营扩展 '+catalog.pack.buildings.length+' 座。')
}catch(error){
 console.error(error.message)
 process.exitCode=1
}
