"""Render the building or vehicle sheet with a local Vite dev server and Playwright Chromium."""
import argparse
import base64
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--port', type=int, default=5173)
parser.add_argument('--output', type=Path)
mode = parser.add_mutually_exclusive_group()
mode.add_argument('--defenses',action='store_true')
mode.add_argument('--fleet', action='store_true')
mode.add_argument('--ground', action='store_true')
args = parser.parse_args()
output = args.output or Path('mini/ground.jpg' if args.ground else 'mini/fleet.png' if args.fleet else 'mini/defenses.png' if args.defenses else 'mini/facilities.png')
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page = browser.new_page()
    url = f'http://localhost:{args.port}/building-atlas'
    page.route(url, lambda route: route.fulfill(content_type='text/html', body='<body>'))
    page.goto(url)
    if args.ground:
        data = page.evaluate("""async () => {
            const {groundCanvas} = await import('/battle/terrain.js')
            return groundCanvas(true).toDataURL('image/jpeg', .94)
        }""")
    else:
        data = page.evaluate("async name=> (await import('/scripts/atlas.js'))[name]()", "fleetAtlas" if args.fleet else "defenseAtlas" if args.defenses else "facilityAtlas")
    if not data.startswith('data:image/jpeg;base64,' if args.ground else 'data:image/png;base64,'):
        raise RuntimeError('Unable to render asset')
    output.write_bytes(base64.b64decode(data.split(',')[1], validate=True))
    browser.close()
