"""Bake original Valley artwork and tinted Game-icons.net SVGs. No network needed."""
from pathlib import Path
from PIL import Image
from io import BytesIO
from playwright.sync_api import sync_playwright
import json,base64,shutil,subprocess
root=Path(__file__).resolve().parents[1]
src=root/'assets/game-icons'
selection=json.loads((src/'selection.json').read_text())
palette=dict(gold='#ffd16e',white='#f2f7fa',mint='#75ebce',red='#ff947a',cyan='#80ddff',purple='#cfacff',gray='#acc1cd')
icons=[]
for name,color in selection.values():
    svg=(src/(name+'.svg')).read_text()
    icons.append([base64.b64encode(svg.encode()).decode(),None if color=="original" else palette[color]])
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page()
    data=page.evaluate("""async icons=>{
      const out=document.createElement('canvas'),s=80
      out.width=s*8;out.height=s*Math.ceil(icons.length/8)
      const c=out.getContext('2d')
      for(const [i,[svg,tint]] of icons.entries()){
        const img=new Image()
        img.src='data:image/svg+xml;base64,'+svg
        await img.decode()
        const x=i%8*s,y=Math.floor(i/8)*s
        c.save()
        c.translate(x,y)
        c.beginPath();c.rect(0,0,s,s);c.clip()
        c.drawImage(img,5,5,70,70)
        if(!tint){c.restore();continue}
        c.globalCompositeOperation='source-in'
        c.fillStyle=tint;c.fillRect(0,0,s,s)
        c.globalCompositeOperation='destination-over'
        c.fillStyle='#091824'
        const mask=document.createElement('canvas')
        mask.width=mask.height=s
        const m=mask.getContext('2d')
        m.drawImage(img,5,5,70,70)
        m.globalCompositeOperation='source-in';m.fillStyle='#091824';m.fillRect(0,0,s,s)
        for(let j=0;j<8;j++)c.drawImage(mask,2*Math.cos(j*Math.PI/4),1+2*Math.sin(j*Math.PI/4))
        c.restore()
      }
      return out.toDataURL().split(',')[1]
    }""",icons)
    browser.close()
out=root/'mini/game-icons.png'
rgba=Image.open(BytesIO(base64.b64decode(data))).convert('RGBA')
rgba.quantize(colors=256,method=Image.Quantize.FASTOCTREE).save(out,optimize=True)
if shutil.which('oxipng'):
    subprocess.run(['oxipng','-q','-o','3',str(out)],check=True)
print(len(icons),'icons,',out.stat().st_size,'bytes')
