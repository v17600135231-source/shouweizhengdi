"""python3 scripts/field-font.py /path/to/Rajdhani-SemiBold.ttf (fonttools, Pillow)
Source: https://github.com/google/fonts/tree/main/ofl/rajdhani
Keep upstream OFL.txt alongside the derived font.
"""
import hashlib
import sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
from PIL import Image, ImageFont, ImageDraw

src = Path(sys.argv[1])
if hashlib.sha256(src.read_bytes()).hexdigest() != '94bbd25a18ca665999feb05a537de9fd2b860dcfb78bbe9ca00270825bf235da':
    raise ValueError('Check source font version and OFL before regenerating')
out = Path(__file__).resolve().parents[1] / 'public/fonts'
font = TTFont(src, recalcTimestamp=False)
opts = subset.Options()
opts.hinting = False
opts.layout_features = []
opts.name_IDs += [13, 14]
sub = subset.Subsetter(options=opts)
sub.populate(unicodes=[*range(32,127), 215, 183])
sub.subset(font)
# Tabular figures, including the narrow 1. Keep alphabetic advances proportional.
for ch in '0123456789':
    key = font.getBestCmap()[ord(ch)]
    glyph = font['glyf'][key]
    offset = round((540 - glyph.xMax - glyph.xMin)/2)
    glyph.coordinates.translate((offset, 0))
    font['hmtx'][key] = (540, glyph.xMin + offset)
for rec in font['name'].names:
    name = {1:'Valley Display',2:'Regular',3:'ValleyDisplay-1',4:'Valley Display',6:'ValleyDisplay'}.get(rec.nameID)
    if name:
        rec.string = name.encode(rec.getEncoding())
font['OS/2'].usWeightClass = 400
font.save(out/'valley.ttf')

# 3x HUD glyphs with outline baked in. Each row is one foreground colour.
face = ImageFont.truetype(str(out/'valley.ttf'), 60)
chars = '0123456789:/.%'
img = Image.new('RGBA',(40*len(chars),56*3))
draw = ImageDraw.Draw(img)
for row, color in enumerate(('#f6f4e7','#75ebd3','#ffdc79')):
    for i, ch in enumerate(chars):
        draw.text((i*40+20,row*56+47),ch,font=face,anchor='ms',fill=color,
                  stroke_width=3,stroke_fill=(9,24,31,221))
img.save(out/'digits.png',optimize=True)
