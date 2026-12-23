"""Local speech activity map for PCM WAV. No transcription, uploads or extra packages."""
import argparse, json, math, wave
from pathlib import Path
from array import array
import sys

def analyze(filename):
    levels=[]
    with wave.open(str(filename),'rb') as w:
        rate=w.getframerate()
        step=max(1,round(rate*.02))
        size=w.getsampwidth()
        if size not in [1,2,3,4]:raise ValueError("PCM WAV required")
        duration=w.getnframes()/rate
        while True:
            buf=w.readframes(step)
            if not buf:break
            if size==1:samples=[n-128 for n in buf]
            elif size==3:samples=[int.from_bytes(buf[j:j+3],'little',signed=True) for j in range(0,len(buf),3)]
            else:
                samples=array('h' if size==2 else 'i',buf)
                if sys.byteorder=='big':samples.byteswap()
            levels.append(math.sqrt(sum(v*v for v in samples)/len(samples))/(1<<(8*size-1)))
    if not levels or max(levels)<1e-5:raise ValueError("No audible samples")
    threshold=max(.0003,sorted(levels)[int(.94*len(levels))]*.065)
    spans=[]
    for j,v in enumerate(levels):
        if v<threshold:continue
        if not spans or (j-spans[-1][1])*step/rate>=.22:spans.append([j,j+1])
        else:spans[-1][1]=j+1
    def seconds(k):return round(min(duration,k*step/rate),3)
    result=[]
    for a,b in spans:
        if (b-a)*step/rate<.08:continue
        result.append(dict(start=seconds(a),end=seconds(b),strongest=seconds(max(range(a,b),key=levels.__getitem__))))
    return dict(duration=duration,mode="estimated speech regions only",regions=result)
if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('wav')
    ap.add_argument('output')
    args=ap.parse_args()
    result=analyze(args.wav)
    with Path(args.output).open('x') as f:json.dump(result,f,indent=2)
    print(result['duration'],'seconds,',len(result['regions']),'candidate speech regions')
