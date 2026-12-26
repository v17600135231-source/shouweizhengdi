import {applyUnits} from '../tuning.js'
import {installBuildings} from '../library.js'
import {catalog,normalizeSites} from './catalog.js'

export const buildingPackKey='valley.buildings.v1'

// Platform adapters can deliver a validated JSON pack before the next zone.
// No network dependencies. Active campaigns retain the exact add-on snapshot.
export function useBuildingPack(api,run){
 try{
  const raw=run?.buildingPack??api.getStorageSync?.(buildingPackKey)
  installBuildings(typeof raw==='string'&&raw?JSON.parse(raw):raw||undefined)
 }catch(error){
  console.warn('建筑扩展包无效，使用随包配置',error.message)
  installBuildings()
 }
 applyUnits()
 if(run){
  run.buildingPack=catalog.pack
  normalizeSites(run)
 }
}
