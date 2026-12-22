import {hound} from './hound.js'
import {boar} from './boar.js'
import {wasp} from './wasp.js'
import {shuttle} from './shuttle.js'
import {foundry} from './foundry.js'
import {sovereign} from './sovereign.js'
import {vanguard} from './vanguard.js'
import {mantis} from './mantis.js'
import {mammoth} from './mammoth.js'
import {mutant} from './mutant.js'
import {saucer} from './saucer.js'
import {cluster} from './cluster.js'
import {tesseract} from './tesseract.js'
export const invaderModels={23:vanguard,24:mantis,25:mammoth,26:mutant,27:saucer,28:cluster,29:tesseract,21:foundry,22:sovereign,17:hound,18:boar,19:wasp,20:shuttle}
import {expansionModel} from './expansion.js'
import expansion from './expansion.json' with {type:'json'}
for(const {k} of expansion)invaderModels[k]=expansionModel
