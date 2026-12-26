import {operations} from './ops.js'
export function store(db){
 async function read(scope){
  const [rows]=await db.execute('SELECT revision,payload FROM players WHERE sandbox=? AND player_id=?',scope)
  return rows[0]
 }
 return {
  ...operations(db),read,
  async login(scope,{name,avatar}){
   await db.execute(`INSERT INTO players (sandbox,player_id,nickname,avatar) VALUES (?,?,?,?)
    ON DUPLICATE KEY UPDATE nickname=?,avatar=?`,[...scope,name,avatar,name,avatar])
   return read(scope)
  },
  async save(scope,revision,payload){
   const [r]=await db.execute(`UPDATE players SET payload=?,revision=revision+1
    WHERE sandbox=? AND player_id=? AND revision=?`,[payload,...scope,revision])
   if(r.affectedRows)return {revision:revision+1}
   // A retry after a lost response can acknowledge the same bytes safely.
   const current=await read(scope)
   if(current?.payload===payload)return {revision:current.revision}
   return {conflict:true}
  },
  async sync(scope,season,{world,endless}){
   await db.execute(`INSERT INTO scores(sandbox,player_id,season,world,endless) VALUES(?,?,?,?,?)
    ON DUPLICATE KEY UPDATE world=GREATEST(world,?),endless=GREATEST(endless,?)`,
    [...scope,season,world,endless,world,endless])
   const [rows]=await db.execute('SELECT world,endless FROM scores WHERE sandbox=? AND player_id=? AND season=?',[...scope,season])
   return rows[0]
  },
  async list([sandbox,user],season,mode){
   const column=mode==='world'?'world':'endless'
   const [rows]=await db.execute(`SELECT p.nickname AS name,p.avatar,s.player_id=? AS mine,s.${column} AS value
    FROM scores s JOIN players p USING (sandbox,player_id)
    WHERE s.sandbox=? AND s.season=? AND s.${column}>0
    ORDER BY s.${column} DESC,s.player_id LIMIT 100`,[user,sandbox,season])
   return rows.map(r=>({...r,mine:!!r.mine}))
  }
 }
}
