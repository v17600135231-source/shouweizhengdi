"""Render red-team thumbnails from the same rig as the codex. Start Vite first."""
import argparse
import base64
from pathlib import Path
from playwright.sync_api import sync_playwright

args=argparse.ArgumentParser()
args.add_argument('--port',type=int,default=5173)
port=args.parse_args().port
with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page=browser.new_page()
    page.goto(f'http://localhost:{port}/')
    png=page.evaluate("""async()=>{
        const {inspection}=await import('/mini/intel/preview.js')
        const {enemies}=await import('/mini/intel/catalog.js')
        const {WebGLRenderer}=await import('/node_modules/three/build/three.module.js')
        const renderer=new WebGLRenderer({alpha:true,antialias:true})
        const render=inspection(renderer,true)
        const canvas=document.createElement('canvas')
        const w=112,h=84
        canvas.width=w*5;canvas.height=Math.ceil((Math.max(...enemies.map(d=>d.k))-5)/5)*h
        const c=canvas.getContext('2d')
        for(const k of new Set(enemies.map(e=>e.k))){
            const i=k-6
            if(i<0||i>=canvas.height/h*5)throw Error('Expand enemy atlas')
            render(c,i%5*w,Math.floor(i/5)*h,w,h,2,k,.57,1.12,0,0,true)
        }
        return canvas.toDataURL()
    }""")
    Path('mini/enemies.png').write_bytes(base64.b64decode(png.split(',')[1]))
    browser.close()
