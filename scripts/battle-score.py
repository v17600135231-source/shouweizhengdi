"""Render 暮谷出征 / Valley March. Python 3, NumPy and FFmpeg; no sample libraries."""
from pathlib import Path
from functools import lru_cache
import subprocess
import numpy as np

sr = 32000
beat = .5
bars = 40
length = int(sr * beat * 4 * bars)
rng = np.random.default_rng(2718)
tau = np.pi * 2
mix = np.zeros((2, length))
room = np.zeros(length)

def seconds(duration):
    return np.arange(round(sr * duration)) / sr

def place(at, wave, gain, pan=0, send=.35):
    start = round((at * beat + rng.normal(0, .003)) * sr) % length
    for bus, level in [(mix[0], np.sqrt(1-pan)), (mix[1], np.sqrt(1+pan)), (room, send)]:
        n = min(length-start, len(wave))
        bus[start:start+n] += gain * level * wave[:n]
        if n < len(wave):
            bus[:len(wave)-n] += gain * level * wave[n:]

def noise(t, lo, hi):
    x = rng.normal(size=len(t))
    f = np.fft.rfftfreq(len(t), 1/sr)
    color = (1-np.exp(-(f/lo)**2))*np.exp(-(f/hi)**2)
    return np.fft.irfft(np.fft.rfft(x)*color, n=len(t)) / np.sqrt((color**2).mean())

# Additive wavetable sections, with independent tuning, bow and breath envelopes.
@lru_cache(None)
def tone(kind, note, beats):
    freq = 440 * 2**((note-69)/12)
    dur = beats*beat
    attack, tail, players, vibrato = {
        'horn':(.054,.19,4,.0021), 'bow':(.078,.24,7,.0045),
        'short':(.011,.085,4,.0015), 'bass':(.018,.14,2,.0009),
        'pluck':(.002,.25,2,.001), 'choir':(.22,.4,6,.0035)
    }[kind]
    t = seconds(dur+tail)
    env = np.minimum(1,t/attack)**.8 * np.clip((dur+tail-t)/tail,0,1)**1.8
    if kind=='pluck':
        env *= np.exp(-4*t)
    if kind=='short':
        env *= np.exp(-8*t)
    if kind=='horn':
        env *= .8+.2*np.cos(t*8)
    h = np.arange(1, min(60, int(11200/freq))+1)
    f = freq*h
    def peak(at, width):
        return np.exp(-.5*((f-at)/width)**2)
    power = {
        'horn': (1+1.3*peak(550,230)+.9*peak(1450,360))*np.exp(-f/2700)/h**.78,
        'bow': (1+.75*peak(480,160)+1.8*peak(2700,550))*np.exp(-f/5500)/h**.98,
        'short': (1+peak(750,250)+1.1*peak(2300,600))*np.exp(-f/4000)/h**.87,
        'bass': np.exp(-h/3)/h**.8,
        'pluck': np.exp(-h/6)*(1.1+.5*np.sin(h*1.8))/h**.65,
        'choir': (.12+peak(715,104)+.43*peak(1120,120)+.19*peak(2750,155))/h**.45
    }[kind]
    y = np.zeros_like(t)
    for detune in np.linspace(-1,1,players):
        sp = np.zeros(4096,dtype=complex)
        sp[h] = power*np.exp(1j*rng.uniform(0,tau,len(h)))
        table = np.fft.ifft(sp).real
        speed = 1+detune*.004 + vibrato*np.sin(tau*rng.uniform(4.6,5.9)*t+rng.uniform(0,tau))
        speed -= (.017 if kind=='horn' else .005)*np.exp(-t/.027)
        phase = np.cumsum(speed*freq*4096/sr)
        y += table[phase.astype(int)%4096]
    y /= np.sqrt(np.mean(y*y))
    if kind in ('short','bow','pluck'):
        y += noise(t,900,6300)*(.022+.17*np.exp(-t/.024))
    return env*y

def play(kind, at, note, duration, gain, pan=0):
    send = {'bass':.035,'short':.24,'choir':.88,'horn':.53,'pluck':.55,'bow':.52}[kind]
    place(at,tone(kind,note,duration),gain,pan,send)

@lru_cache(None)
def drum(pitch):
    t = seconds(1.65)
    p = tau*pitch*(t+.009*(1-np.exp(-t/.026)))
    skin = np.sin(p)+.57*np.sin(1.53*p)*np.exp(-t*4)+.29*np.sin(2.18*p)*np.exp(-t*7)
    body = skin*np.exp(-t*5.6)+.31*noise(t,100,820)*np.exp(-t*13)
    return (body+.51*noise(t,850,4900)*np.exp(-t*56))*np.minimum(t*1100,1)

t = seconds(.46)
snare = (.7*noise(t,1100,9800)*np.exp(-t*15)+np.sin(tau*196*t)*np.exp(-t*24))*np.minimum(t*1500,1)
t = seconds(3)
crash = noise(t,4100,12800)*np.exp(-t*2.2)*np.minimum(t*70,1)
swell = noise(t,650,6800)*np.exp((t-3)*1.9)*np.minimum((3-t)*22,1)

# D minor. Each row gives the bass and three notes of the string voicing.
D=(38,53,57,62)
B=(34,53,58,62)
F=(41,53,57,60)
C=(36,52,55,60)
G=(31,50,55,58)
A=(33,52,57,61)
chords = [D,D,B,A]+[D,B,F,C,G,D,B,A]*2+[B,C,D,A]+[G,B,D,C,G,B,C,A]+[D,B,F,C,G,D,B,A]
# Call and answer: (pitch, length in quarter notes); 0 marks a breath.
theme = [
 [(62,1.5),(69,.5),(69,1),(67,.5),(65,.5)],
 [(65,2),(62,1),(60,.5),(62,.5)],
 [(65,1),(69,1),(72,1.5),(69,.5)],
 [(67,2.5),(64,.5),(62,.5),(60,.5)],
 [(58,1.5),(62,.5),(67,1),(65,1)],
 [(64,.5),(65,.5),(62,2),(57,.5),(60,.5)],
 [(62,1),(65,.5),(67,.5),(69,1.5),(67,.5)],
 [(64,1.5),(61,.5),(57,1),(0,.5),(61,.5)]]
bridge = [
 [(67,1),(70,1),(74,1.5),(72,.5)],[(70,1.5),(69,.5),(65,1),(62,1)],
 [(69,2),(67,.5),(65,.5),(64,.5),(62,.5)],[(64,1),(67,1),(72,2)],
 [(74,1.5),(70,.5),(67,1),(62,1)],[(65,.5),(67,.5),(70,1),(69,1),(65,1)],
 [(67,1),(72,1),(76,1),(74,.5),(72,.5)],[(73,2),(69,1),(61,.5),(64,.5)]]
for i,(root,a,b,c) in enumerate(chords):
    at = 4*i
    quiet = 20<=i<24
    big = 12<=i<20 or i>=28
    intensity = .46 if quiet else .75 if i<4 else 1.15 if big else .91
    for n,pan in zip([a,b,c],[-.56,.47,.12]):
        play('bow',at,n,3.91,.108*intensity,pan)
        if big or quiet:
            play('choir',at,n+12,3.86,.066 if big else .09,-pan)
    play('bass',at,root if root<40 else root-12,3.76,.235*intensity)
    if quiet:
        for j,n in enumerate([a,c,b,a,c+12,b,c,b]):
            play('pluck',at+j*.5,n+12,.86,.195 if j%3==0 else .108,.28)
    else:
        for j,n in enumerate([root,root+12,root+7,root,root+12,root+7,root,root+7]):
            level = [.35,.18,.21,.31,.2,.21,.32,.2][j]
            play('short',at+j*.5,n,.39,level*intensity,-.32)
            if big or i>=24:
                play('short',at+j*.5,[a,b,c,b,a,c,b,c][j]+12,.33,level*.47,.54)
        for offset,pitch,vol in [(0,54,1.28),(1.5,88,.66),(2,63,.91),(3,76,.74),(3.5,108,.47)]:
            if i<4 and offset in (1.5,3.5):continue
            place(at+offset,drum(pitch),vol*intensity*1.18,(pitch-67)/132,.25)
        if i>=4:
            for j in [1,3]:
                place(at+j,snare,.33*intensity,.17,.43)
                if big:place(at+j-.07,snare,.16,-.24,.47)
        if big:
            for j in range(8):place(at+j*.5,crash[:4000]*np.linspace(1,0,4000)**3,.052,.42)
    if i in (0,4,12,20,24,32,36):
        place(at,crash,.26,-.18,.57)
        place(at-6,swell,.21,.21,.56)
    if i in (3,11,19,23,31,39):
        for j in range(8):
            place(at+2+j*.25,snare,.11+j*.043,.22,.55)
            if j%2==0:place(at+2+j*.25,drum(122-8*j),.55,-.32)
    if i<4:
        play('horn',at,50 if i<3 else 45,1.42,.42,-.14)
        play('horn',at+1.5,57 if i!=2 else 58,.41,.31,.25)
        play('horn',at+2,62 if i!=3 else 61,1.56,.37,.17)
    elif quiet:
        play('bow',at,[74,72,69,73][i-20],3.74,.27,-.19)
    else:
        phrase=bridge[i-24] if 24<=i<32 else theme[(i-4)%8 if i<20 else i-32]
        offset=0
        for n,d in phrase:
            if n:
                play('horn',at+offset,n,d-.08,.385,-.1)
                play('bow',at+offset,n+12,d-.06,.22 if big else .137,.21)
                if d>=1 and big:play('horn',at+offset,n-12,d-.12,.21,.4)
                if i>=32:play('pluck',at+offset,n+12,.48,.14,-.45)
            offset+=d

# Circular convolution carries the hall tail across the loop point.
t = seconds(2.65)
wet = np.fft.rfft(room)
for channel in mix:
    impulse = noise(t,145,5600)*np.exp(-3.05*t)*np.clip((t-.028)*42,0,1)
    impulse /= np.linalg.norm(impulse)
    channel += .7*np.fft.irfft(wet*np.fft.rfft(impulse,length),length)
mix = .81*np.tanh(mix*.265)
out=Path(__file__).resolve().parents[1]/'public/sfx/valley-march.mp3'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-',
    '-metadata','title=暮谷出征','-metadata','album=开局一座基地','-c:a','libmp3lame','-b:a','128k',str(out)],
    input=mix.T.astype('<f4').tobytes(),check=True)
