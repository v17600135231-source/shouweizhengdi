import {defineConfig} from 'vite'

// Keep the standalone button preview out of the shipped game.
export default defineConfig(({mode})=>mode==='previews'?{
 build:{outDir:'dist-previews',rollupOptions:{input:['buttons.html']}}
}:{})
