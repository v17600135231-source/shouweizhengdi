import {database} from './database.js'
import {createApp} from './app.js'
import {store} from './store.js'

const env=process.env
const pool=database(env)
const app=createApp(store(pool),env)
await pool.query('SELECT revision FROM players LIMIT 0')
await pool.query('SELECT season FROM scores LIMIT 0')
await pool.query('SELECT version FROM ops_versions LIMIT 0')
const server=app.listen(Number(env.PORT||80),'0.0.0.0')
process.once('SIGTERM',()=>server.close(()=>pool.end()))
