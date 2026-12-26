"""inspect_sources.py WORK video1 video2 ...   -> order by recording time, find speech blocks, transcribe, contact sheets."""
import sys,json,subprocess as sp,os,wave,numpy as np
from concurrent.futures import ProcessPoolExecutor
def load(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
def blocks(a,h=160):
    r=np.sqrt((a[:len(a)//h*h].reshape(-1,h)**2).mean(1)+1e-10);r=np.convolve(r,np.ones(3)/3,'same');d=20*np.log10(r);on=d>np.percentile(d,95)-17
    o=[];i=0
    while i<len(on):
        if on[i]:
            j=i
            while j<len(on) and on[j]:j+=1
            o.append([i*h/16000,j*h/16000]);i=j
        else:i+=1
    m=[]
    for b in o:
        if m and b[0]-m[-1][1]<.28:m[-1][1]=b[1]
        else:m.append(b)
    return [(round(max(0,s-.05),2),round(e+.07,2)) for s,e in m if e-s>.22]
def job(x):
    W,k,lang,prompt,th=x
    from faster_whisper import WhisperModel
    a=load(f'{W}/{k}.wav');B=blocks(a);a=a/max(1e-6,abs(a).max())*.9;m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=th);out=[]
    for s,e in B:
        c=np.concatenate([np.zeros(4800,np.float32),a[int(s*16000):int(e*16000)],np.zeros(8000,np.float32)])
        g,_=m.transcribe(c,language=lang,word_timestamps=True,beam_size=5,initial_prompt=prompt)
        w=[[t.word.strip(),round(max(s,t.start-.3+s),2),round(min(e,t.end-.3+s),2)] for q in g for t in q.words]
        out.append(dict(src=k,s=s,e=e,text=' '.join(t[0] for t in w),words=w))
    return out
if __name__=='__main__':
    W=sys.argv[1];os.makedirs(W,exist_ok=True);V=[]
    for f in sys.argv[2:]:
        f=os.path.abspath(f);j=json.loads(sp.run(['ffprobe','-v','error','-show_format','-show_streams','-of','json',f],capture_output=True,text=True).stdout);v=[s for s in j['streams'] if s['codec_type']=='video'][0]
        V.append((j['format'].get('tags',{}).get('creation_time') or str(os.path.getmtime(f)),f,float(j['format']['duration']),v['width'],v['height'],v['r_frame_rate']))
    V.sort();pj=f'{W}/project.json';P=json.load(open(pj)) if os.path.exists(pj) else dict(header=['',''],handle='',prop=None,lang='fa',prompt='')
    P['sources']={chr(65+i):v[1] for i,v in enumerate(V)};json.dump(P,open(pj,'w'),ensure_ascii=False,indent=1)
    for i,v in enumerate(V):
        k=chr(65+i);print('SOURCE',k,*v);sp.run(['ffmpeg','-v','error','-y','-i',v[1],'-ac','1','-ar','16000',f'{W}/{k}.wav'],check=True)
        sp.run(['ffmpeg','-v','error','-y','-i',v[1],'-vf',f'fps={12/v[2]:.5f},scale=270:-2,tile=6x2','-frames:v','1',f'{W}/sheet_{k}.jpg'],check=True)
    n=min(3,len(V))
    with ProcessPoolExecutor(n) as p:R=list(p.map(job,[(W,chr(65+i),P.get('lang','fa'),P.get('prompt') or None,max(3,(os.cpu_count() or 8)//n)) for i in range(len(V))]))
    R=sum(R,[]);json.dump(R,open(f'{W}/blocks.json','w'),ensure_ascii=False,indent=0)
    for i,b in enumerate(R):print(i,b['src'],b['s'],b['e'],'|',' '.join(f"{w[0]}[{w[1]}]" for w in b['words']))
    print(f"speech {sum(b['e']-b['s'] for b in R):.1f}s of {sum(v[2] for v in V):.1f}s")
