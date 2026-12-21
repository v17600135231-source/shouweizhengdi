"""Render the building sheet with a local Vite dev server and Playwright Chromium."""
import argparse
import base64
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--port', type=int, default=5173)
parser.add_argument('--output', type=Path, default=Path('mini/facilities.png'))
args = parser.parse_args()
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page = browser.new_page()
    url = f'http://localhost:{args.port}/building-atlas'
    page.route(url, lambda route: route.fulfill(content_type='text/html', body='<body>'))
    page.goto(url)
    data = page.evaluate("async()=> (await import('/scripts/atlas.js')).facilityAtlas()")
    if not data.startswith('data:image/png;base64,'):
        raise RuntimeError('Unable to render atlas')
    args.output.write_bytes(base64.b64decode(data.split(',')[1], validate=True))
    browser.close()
