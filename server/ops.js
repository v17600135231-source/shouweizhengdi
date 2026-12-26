const today='DATE(UTC_TIMESTAMP()+INTERVAL 8 HOUR)'
export function operations(db){
 async function current(scope,version){
  if(version===0)return {version:0,settings:{}}
  const [rows]=await db.execute('SELECT version,settings FROM ops_versions WHERE sandbox=? '+
   (version==null?'ORDER BY version DESC LIMIT 1':'AND version=?'),version==null?[scope]:[scope,version])
  if(version!=null&&!rows.length)throw Error('版本不存在')
  return rows[0]??{version:0,settings:{}}
 }
 return {
  current,
  async publish(scope,base,settings,note){
   if((await current(scope)).version!==base)throw Error('版本已变化，请刷新后重新编辑')
   try{
    await db.execute('INSERT INTO ops_versions(sandbox,version,settings,note) VALUES(?,?,?,?)',
     [scope,base+1,JSON.stringify(settings),note])
   }catch(error){
    if(error?.code==='ER_DUP_ENTRY')throw Error('版本已变化，请刷新后重新编辑')
    throw error
   }
   return base+1
  },
  async loginMetrics(scope){
   await db.execute(`INSERT INTO ops_daily(sandbox,player_id,day) VALUES(?,?,${today})
    ON DUPLICATE KEY UPDATE logins=logins+1`,scope)
  },
  async report(scope,r){
   await db.execute(`INSERT INTO ops_results(sandbox,day,zone,stage,games,wins,kills,waves,gold,seconds) VALUES(?,${today},?,?,1,?,?,?,?,?)
    ON DUPLICATE KEY UPDATE games=games+1,wins=wins+?,kills=kills+?,waves=waves+?,gold=gold+?,seconds=seconds+?`,
    [scope,r.zone,r.stage,...[0,1].flatMap(()=>[r.win,r.kills,r.waves,r.gold,r.seconds])])
  },
  async summary(scope,days){
   const query=async(sql,args=[scope,days-1])=>(await db.execute(sql,args))[0]
   const where=' WHERE sandbox=? AND day>=DATE_SUB('+today+',INTERVAL ? DAY)'
   const [daily,results,history,total,active]=await Promise.all([
    query("SELECT DATE_FORMAT(day,'%Y-%m-%d') AS date,COUNT(*) AS users,SUM(logins) AS logins FROM ops_daily"+where+' GROUP BY day ORDER BY day'),
    query('SELECT zone,stage,SUM(games) games,SUM(wins) wins,SUM(kills) kills,SUM(waves) waves,SUM(gold) gold,SUM(seconds) seconds FROM ops_results'+where+' GROUP BY zone,stage ORDER BY zone,stage'),
    query("SELECT version,note,DATE_FORMAT(created,'%Y-%m-%d %H:%i') AS stamp FROM ops_versions WHERE sandbox=? ORDER BY version DESC LIMIT 50",[scope]),
    query('SELECT COUNT(*) n FROM players WHERE sandbox=?',[scope]),
    query('SELECT COUNT(DISTINCT player_id) n FROM ops_daily'+where)])
   return {daily,results,history,total:total[0].n,active:active[0].n}
  }
 }
}
