"""audio.py WORK   voice (levelled) + synthesised music bed + sound effects derived from scenes.json -> mix.wav (-14 LUFS)"""
import sys,json,subprocess,wave,numpy as np
D=sys.argv[1];PJ=json.load(open(f'{D}/project.json'));SC=json.load(open(f'{D}/scenes.json'));N=int(SC[-1]['b']*30+.5);SR=48000;T=N/30;L=int(T*SR)
v=np.zeros(L)
for s in json.load(open(f'{D}/segs.json')):
    n=round(s['n']/30*SR);a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(s['s']),'-t',str(s['n']/30),'-i',PJ['sources'][s['f']],'-vn','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
    a=np.pad(a,(0,max(0,n-len(a))))[:n];f=int(.012*SR);a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f)
    b=np.sqrt((a[:len(a)//960*960].reshape(-1,960)**2).mean(1));a*=.12/max(1e-5,np.percentile(b,80)) # takes differ in loudness
    p=round(s['f0']/30*SR);a=a[:max(0,L-p)];v[p:p+len(a)]+=a
def W(p,x):
    x=np.atleast_2d(x.T).T if x.ndim==1 else x
    if x.shape[1]==1:x=np.repeat(x,2,1)
    w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
W(f'{D}/voice.wav',v)
# ---- music + sfx
rng=np.random.default_rng(3);t=np.arange(L)/SR;M=np.zeros((L,2));X=np.zeros((L,2))
def put(B,x,at,g=1,pan=0):
    p=int(at*SR)
    if p<0:x=x[-p:];p=0
    x=x[:max(0,L-p)];B[p:p+len(x),0]+=x*g*(1-max(0,pan));B[p:p+len(x),1]+=x*g*(1+min(0,pan))
def lp(x,fc):
    S=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(S/np.sqrt(1+(f/fc)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
bpm=100;bt=60/bpm;bar=4*bt;mid=lambda m:440*2**((m-69)/12)
ch=[[45,57,60,64],[41,53,57,60],[48,55,60,64],[43,55,59,62]]
for i in range(int(T/bar)+1):
    c=ch[i%4];d=np.arange(int((bar+.6)*SR))/SR;e=np.minimum(1,d/.5)*np.minimum(1,np.maximum(0,(bar+.6-d)/.6))
    for m in c[1:]:
        for dt,pn in((-.12,-.5),(.11,.5)):
            put(M,sum(np.sin(2*np.pi*(mid(m)*2**(dt/12*.5))*k*d+k)/k**1.8 for k in range(1,6))*e,i*bar,.026,pn)
    for k in range(8):
        d2=np.arange(int(.28*SR))/SR;put(M,np.tanh(2*np.sin(2*np.pi*mid(c[0]-12+12*(k%4==3))*d2))*np.exp(-d2*9)*np.minimum(1,d2/.004),i*bar+k*bt/2,.075)
    for k in range(16):
        n=[c[1],c[2],c[3],c[2]+12][(k*3+i)%4]+12;d3=np.arange(int(.35*SR))/SR
        if (k+i)%8 not in(3,6):put(M,np.sin(2*np.pi*mid(n)*d3+1.2*np.sin(2*np.pi*mid(n)*2*d3)*np.exp(-d3*20))*np.exp(-d3*13),i*bar+k*bt/4,.022,.45*(-1)**k)
for i in range(int(T/bt)+1):
    d=np.arange(int(.32*SR))/SR;put(M,np.sin(2*np.pi*(46*d+13*(1-np.exp(-d*32))/3))*np.exp(-d*11),i*bt,.26)
    if i%2:
        d=np.arange(int(.18*SR))/SR;put(M,bp(rng.normal(size=len(d)),900,5200)*np.exp(-d*26),i*bt,.06)
    d=np.arange(int(.05*SR))/SR;put(M,(lambda z:z-lp(z,7000))(rng.normal(size=len(d)))*np.exp(-d*95),i*bt+bt/2,.05,.3)
def whoosh(D,a,b):
    n=int(D*SR);z=rng.normal(size=n);u=np.linspace(0,1,n);lo=bp(z,a,a*3);hi=bp(z,b/2,b*1.6);e=np.sin(np.pi*u)**2.2;return (lo*(1-u)+hi*u)*e
def boom():
    d=np.arange(int(.8*SR))/SR;return np.sin(2*np.pi*(42*d+20*(1-np.exp(-d*16))/4))*np.exp(-d*6)
def tick(f=1900):
    d=np.arange(int(.05*SR))/SR;return np.sin(2*np.pi*f*d)*np.exp(-d*110)
def thud():return bp(rng.normal(size=4000),600,3000)*np.exp(-np.arange(4000)/900)
for s in SC:
    a,tr,d=s['a'],s.get('tr',''),s['b']-s['a'];kind=s.get('dom') or s.get('obj');o=s.get('opts',{})
    if tr in('L','U'):put(X,whoosh(.42,300,2400),a-.23,.22,.35*(-1)**int(a*3))
    if tr=='circle':put(X,whoosh(.6,160,1500),a-.36,.3);put(X,boom(),a,.26)
    if tr=='cut':put(X,boom(),a,.3)
    seq=lambda n,t0,dt,fn,g:[put(X,fn(k),a+t0+k*dt,g) for k in range(n) if t0+k*dt<d]
    if kind=='code':seq(26,.12,.058,lambda k:tick(1500+500*rng.random()),.045)
    if kind=='todo':seq(5,.36,.26,lambda k:tick(1250),.12)
    if kind=='tiles':seq(3,.52,.22,lambda k:thud(),.16)
    if kind=='bars':seq(6,.14,.13,lambda k:tick(420+110*k),.12)
    if kind=='clock':seq(7,0,.25,lambda k:tick(2600),.06)
    if kind=='cap':seq(22,.17,.06,lambda k:tick(1500+400*rng.random()),.035)
    if kind=='chat':seq(1,o.get('askAt',1.1),1,lambda k:tick(900),.2)
    if kind=='follow':seq(2,.44,.06,lambda k:tick(700*(k+1)),.24)
    for l in s.get('lines',[])+s.get('lines2',[]):
        if l.get('strike'):put(X,whoosh(.16,900,4500),l['strike'],.3)
# duck music under voice
b=int(.02*SR);en=np.sqrt(np.convolve(v**2,np.ones(b)/b,'same'));en=lp(en,4);g=1-.42*np.clip(en/.08,0,1)
fo=np.clip((T-t)/1.0,0,1)
W(f'{D}/music.wav',M*(g*fo)[:,None]*.5);W(f'{D}/sfx.wav',X*fo[:,None]*.75)

F="[0]highpass=f=85,afftdn=nr=9:nf=-48,equalizer=f=280:t=q:w=1.1:g=-2,equalizer=f=3600:t=q:w=1:g=2.5,acompressor=threshold=-21dB:ratio=3:attack=6:release=110:makeup=1.8[v];[v][1][2]amix=inputs=3:normalize=0,alimiter=limit=.9,loudnorm=I=-14:TP=-1.2:LRA=8,aresample=48000[o]"
subprocess.run(['ffmpeg','-v','error','-y']+sum([['-i',f'{D}/{x}.wav'] for x in('voice','music','sfx')],[])+['-filter_complex',F,'-map','[o]',f'{D}/mix.wav'],check=True);print(f'mix.wav {T:.2f}s')
