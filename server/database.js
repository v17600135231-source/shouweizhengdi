import mysql from 'mysql2/promise'

export function database(env){
 for(const field of ['MYSQL_HOST','MYSQL_USER','MYSQL_PASSWORD','MYSQL_DATABASE']){
  if(!env[field])throw Error('Missing '+field)
 }
 if(env.MYSQL_USER.trim().toLowerCase()==='root')throw Error('Use a dedicated game database user')
 const port=Number(env.MYSQL_PORT||3306)
 if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid MYSQL_PORT')
 return mysql.createPool({
  host:env.MYSQL_HOST,port,user:env.MYSQL_USER,
  password:env.MYSQL_PASSWORD,database:env.MYSQL_DATABASE,charset:'utf8mb4',
  connectionLimit:6,queueLimit:64,connectTimeout:5000,
  ssl:{rejectUnauthorized:true,verifyIdentity:true,ca:env.MYSQL_CA?.replace(/\\n/g,'\n')}
 })
}
