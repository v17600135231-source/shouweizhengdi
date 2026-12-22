"""Bake original, deterministic mono effects. Requires numpy and ffmpeg with libmp3lame."""
from pathlib import Path
import subprocess
import sys
import numpy as np

out=Path(__file__).resolve().parents[1]/'public'/'sfx'
out.mkdir(parents=True,exist_ok=True)
rate=24000
rng=np.random.default_rng(8429)
mix=np.zeros(rate*3)

def layer(at,duration,hz,end=None,gain=1,decay=4,attack=.001,air=0,pulse=0):
    t=np.arange(round(duration*rate))/rate
    u=t/duration
    amp=np.minimum(t/attack,1)*np.exp(-u*decay)*np.minimum(1,(1-u)*16)
    if pulse: amp*=.64+.36*np.cos(2*np.pi*pulse*t)
    if air:
        f=np.fft.rfftfreq(len(t),1/rate)
        noise=np.fft.rfft(rng.normal(size=len(t)))
        y=np.fft.irfft(noise*np.exp(-((f-hz)/air)**2),len(t))
        y/=np.std(y)+1e-6
    else:
        pitch=hz if end is None else hz*(end/hz)**u
        y=np.sin(np.cumsum(np.broadcast_to(pitch,t.shape))*2*np.pi/rate)
    start=round(rate*at)
    mix[start:start+len(t)]+=y*amp*gain

def latch(t,scale=1):
    layer(t,.065,2600,gain=.38,air=2600,decay=8)
    for f,a in [(330,.5),(925,.24),(2450,.11)]:
        layer(t,.092,f*scale,f*.8*scale,a,7)

def save(name):
    if '--defenses' in sys.argv and name not in {'laser','electric','plasma'}:
        mix.fill(0)
        return
    last=np.flatnonzero(abs(mix)>.00015)[-1]
    s=mix[:last+240].copy()
    s=np.tanh(s*1.25)
    s*=.78/(np.max(abs(s))+1e-6)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(rate),'-ac','1','-i','-',
      '-map_metadata','-1','-codec:a','libmp3lame','-b:a','64k',str(out/(name+'.mp3'))],input=s.astype('<f4').tobytes(),check=True)
    mix.fill(0)

latch(0);save('tap')
for name,notes,beat in [
    ('select',[590,890],.048),('deny',[235,174],.093),('coin',[1320,1760,2100],.054),
    ('upgrade',[392,587,784,1175],.084),('tech',[659,988,1318],.061),
    ('victory',[392,523,659,784,1046],.128),('defeat',[330,294,247,165],.18),
    ('wave',[392,392,523],.14),('alert',[650,880,650,880],.12)]:
    for j,n in enumerate(notes):
        for h,g in [(1,.55),(2,.17),(3,.06)]:
            layer(j*beat,beat*3.4,n*h,gain=g,attack=.007,decay=4)
        if beat>.10:layer(j*beat,.42,n*.5,gain=.44,attack=.012)
    save(name)
for name,freq in [('build',.73),('repair',1.55),('move',.94),('deploy',1.18)]:
    layer(0,.29,1200,gain=.21,air=600,attack=.045,decay=2,pulse=32)
    layer(0,.28,98*freq,265*freq,.26,2,.045)
    for j in range(3 if name=='repair' else 2):latch(.038+j*.092,freq+j*.15)
    layer(.27,.32,154*freq,66,.85,6)
    layer(.27,.21,480,gain=.29,air=520)
    save(name)
for name,f in [('radio',1060),('radar',1680),('order',780)]:
    layer(0,.24,2150,gain=.14,air=900,pulse=29)
    layer(.02,.13,f,gain=.42)
    layer(.11,.28,f*1.24,gain=.34,decay=6)
    if name=='radar':layer(.29,.3,f*1.24,gain=.17)
    save(name)
for name,f,top,d in [('engine',56,121,.84),('takeoff',174,960,1.12),('power',78,240,.65)]:
    latch(0,.7)
    for h in range(1,6):layer(0,d,f*h,top*h,.47/h,1.8,.16,pulse=20 if name=='engine' else 0)
    layer(0,d,680 if name=='takeoff' else 186,air=800,gain=.36,attack=.23,decay=1.55)
    if name=='power':layer(.31,.31,485,gain=.27)
    save(name)
for name,d,f in [('rifle',.22,227),('sniper',.46,189),('cannon',.58,127),('blast',.8,107),('collapse',1.16,87)]:
    layer(0,d*.65,f,f*.26,1,6)
    layer(.002,d,95,gain=.81,air=160,decay=4)
    layer(0,d*.55,1540,gain=.72,air=2350,decay=9)
    for i in range(1,5):
        layer(i*d*.085,d*.72,340,gain=.38/i,air=450)
    if name=='collapse':
        for i in range(8):latch(.09+i*.074,.62+rng.random())
    save(name)
layer(0,.4,858,129,.36,3,.015)
layer(0,.57,1600,gain=.46,air=1800,attack=.05,decay=3)
layer(0,.47,160,60,.64)
save('rocket')

# Core upgrade: hydraulic unlock, rotary drive, paired panel latches and final detent.
rng=np.random.default_rng(443)
for t,f in [(0,.65),(.068,1.15),(.32,.72),(.46,.91),(.69,.65),(.91,.95),(1.12,.72),(1.23,1.08),(1.34,.48),(1.39,.7)]:
    latch(t,f)
    layer(t,.145,168*f,46,.6,5)
for t,d,a,b in [(.03,.4,625,112),(.31,.53,98,550),(.72,.46,710,117),(.97,.35,168,830)]:
    layer(t,d,a,b,.26,1.2,.055,pulse=38)
    layer(t,d,a*2,b*2,.11,1.5,.055,pulse=66)
    layer(t,d,1180,gain=.36,air=1300,decay=1.8,attack=.032,pulse=26)
layer(.4,.75,72,124,.27,1.6,.11,pulse=15)
layer(1.32,.35,132,35,1.15,5)
layer(1.32,.27,300,gain=.68,air=820,decay=5)
save('transform')

# Defense bus. Short transients leave room for the next salvo.
rng=np.random.default_rng(117)
layer(0,.22,1780,370,.62,5)
layer(.007,.16,290,82,.62)
layer(0,.13,2330,gain=.22,air=900)
save('laser')
for t in [0,.032,.091]:
    layer(t,.1,3600,gain=.58,air=2700,decay=7)
    layer(t,.145,966,108,.5,5,pulse=83)
save('electric')
layer(0,.38,414,63,.65,4)
layer(.01,.44,146,48,.86,3)
layer(0,.21,1370,gain=.57,air=1200)
layer(.062,.31,480,gain=.33,air=620)
save('plasma')
