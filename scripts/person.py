"""person.py WORK [--force]   Cut the speaker (and a hand-held prop) out of the footage for every scene that shows them.
Writes k/<scene>_<frame>.webp with untouched source colours, including live frames for the transitions, plus geom.json."""
import sys,json,os,subprocess as sp,hashlib,time,glob,shutil
import cv2,numpy as np
C=os.path.expanduser('~/.cache/reels-edit');FPS=30;PAD=6
COCO=dict(laptop=63,phone=67,cup=41,book=73,bottle=39,tablet=63)
r30=lambda x:int(x*FPS+.5)
def plan(W):
    S=json.load(open(f'{W}/scenes.json'));G=json.load(open(f'{W}/segs.json'));J=[]
    for i,s in enumerate(S):
        if not s.get('person'):continue
        a,b=r30(s['a']),r30(s['b']);P=[]
        for g in G:
            x,y=max(a,g['f0']),min(b,g['f0']+g['n'])
            if x<y:P.append([g,x,y])
        if not P or P[0][1]!=a or P[-1][2]!=b:sys.exit(f'scene {i} ({s["a"]}-{s["b"]}) shows the person where there is no footage; end it with the speech')
        # live handles so that nobody is ever held on a frozen frame while a transition runs
        if s.get('tr') in('L','U','fade'):P[0][1]-=PAD
        if i+1<len(S) and S[i+1].get('tr') in('L','U','fade'):P[-1][2]+=PAD+1
        for g,x,y in P:J.append(dict(scene=i,src=g['f'],t=max(0,g['s']+(x-g['f0'])/FPS),n0=x,n=y-x))
    return J
def frames(W,j):
    src=json.load(open(f'{W}/project.json'))['sources'][j['src']]
    raw=sp.run(['ffmpeg','-v','error','-ss',f"{j['t']:.4f}",'-i',src,'-vf','fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920','-frames:v',str(j['n']),'-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout
    f=np.frombuffer(raw,np.uint8).reshape(-1,1920,1080,3)
    if len(f)<j['n']:f=np.concatenate([f,np.repeat(f[-1:],j['n']-len(f),0)]);print('WARNING source ended early in scene',j['scene'])
    return f
def matte(W,ids):
    import torch;sys.path.insert(0,f'{C}/rvm');from model import MattingNetwork
    dev='mps' if torch.backends.mps.is_available() else 'cpu';net=MattingNetwork('resnet50').eval().to(dev);net.load_state_dict(torch.load(f'{C}/models/rvm_resnet50.pth',map_location=dev))
    from concurrent.futures import ThreadPoolExecutor;pool=ThreadPoolExecutor(4);J=plan(W)
    for q in ids:
        rec=[None]*4;fu=[]
        for n,f in enumerate(frames(W,J[q])):
            with torch.no_grad():
                x=torch.from_numpy(f[...,::-1].copy()).to(dev).permute(2,0,1)[None].float()/255
                for _ in range(8 if n==0 else 1):fg,al,*rec=net(x,*rec,downsample_ratio=.3)
                z=((al-.85)/.13).clamp(0,1);c=(torch.cat([fg*(1-z)+x*z,al],1)[0].permute(1,2,0).clamp(0,1)*255).round().byte().cpu().numpy()[...,[2,1,0,3]]
            fu.append(pool.submit(cv2.imwrite,f'{W}/tmp/c{q}_{n}.webp',c.copy(),[cv2.IMWRITE_WEBP_QUALITY,95]));fu.append(pool.submit(cv2.imwrite,f'{W}/tmp/o{q}_{n}.jpg',f.copy(),[cv2.IMWRITE_JPEG_QUALITY,97]))
        [x.result() for x in fu]
def track(W,ids,prop):
    import torch;from ultralytics import YOLO;from ultralytics.models.sam import SAM2VideoPredictor
    dev='mps' if torch.backends.mps.is_available() else 'cpu';y=YOLO(f'{C}/models/yolo11x-seg.pt');J=plan(W);cid=COCO[prop]
    for q in ids:
        f=frames(W,J[q]);keys=sorted(set(range(0,len(f),3))|{len(f)-1});clip=f'{W}/tmp/t{q}.mp4'
        e=sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-vf','scale=720:1280','-c:v','libx264','-preset','veryfast','-crf','12','-pix_fmt','yuv420p',clip],stdin=sp.PIPE)
        for k in keys:e.stdin.write(f[k].tobytes())
        e.stdin.close();e.wait();bx={}
        r=y(cv2.resize(f[0],(720,1280)),device=dev,verbose=False,conf=.1)[0]
        for c,v in zip(r.boxes.cls.tolist(),r.boxes.xyxy.tolist()):
            if int(c) in(0,cid):bx.setdefault(int(c),v)
        if cid not in bx or 0 not in bx:print(f"NOTE scene {J[q]['scene']}: no {prop} found, using the person matte only",flush=True);continue
        p=SAM2VideoPredictor(overrides=dict(conf=.1,task='segment',mode='predict',imgsz=1024,model=f'{C}/models/sam2.1_s.pt',device=dev,save=False,verbose=False))
        for k,res in zip(keys,p(source=clip,bboxes=[bx[cid],bx[0]],stream=True)):
            o=np.zeros((1280,720,3),np.uint8)
            if res.masks is not None:
                for z,m in enumerate(res.masks.data.cpu().numpy()[:2]):o[...,z]=m*255
            cv2.imwrite(f'{W}/tmp/m{q}_{k}.png',o)
def sdf(m):
    m=(m>127).astype(np.uint8);return cv2.distanceTransform(m,cv2.DIST_L2,3)-cv2.distanceTransform(1-m,cv2.DIST_L2,3)
def blend(o,c,L,P,laptop):
    """matte for hair and hands + tracked masks for the prop and everything below it"""
    rv=c[...,3]/255;fg=c[...,:3];yy=np.arange(1920)[:,None]
    lid=np.clip((L-1.2)/2+.5,0,1);per=np.clip((P-1.6)/2+.5,0,1);rv=rv*np.clip((P+46)/16,0,1)
    lm=L>0;has=lm.any(0)
    if not has.any():return rv,fg
    top=np.where(has,lm.argmax(0),1920);ly=float(np.median(top[has]))
    low=per*np.clip((yy-np.minimum(top[None]-30,ly))/40,0,1);fill=np.zeros_like(rv)
    if laptop: # the keyboard deck is visible between body and lid, neither mask owns it
        pb=cv2.morphologyEx((P>0).astype(np.uint8),cv2.MORPH_OPEN,np.ones((25,25)));rows=np.where((pb>0)&(yy<top[None]-2),yy,-1).max(0)
        for x in np.where(has&(rows>0))[0]:
            if 0<top[x]-rows[x]<120:fill[max(0,rows[x]-4):top[x]+4,x]=1
        s=(o.max(2)>58).astype(np.float32);k=np.ones;fill*=cv2.morphologyEx(cv2.morphologyEx(s,cv2.MORPH_CLOSE,k((15,15))),cv2.MORPH_OPEN,k((9,9)))
        u=((fill>0)|(L>0)|(rv>.75)|(P>0)).astype(np.uint8)
        for q in cv2.findContours(1-u,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)[0]:
            X,Y,w,h=cv2.boundingRect(q)
            if 3<cv2.contourArea(q)<14000 and Y>ly-250 and X>2 and X+w<1078 and np.median(np.abs(q[:,0,1]-top[q[:,0,0]]))<150:cv2.drawContours(fill,[q],-1,1,-1);cv2.drawContours(fill,[q],-1,1,3)
        fill=cv2.GaussianBlur(cv2.morphologyEx(fill,cv2.MORPH_CLOSE,k((5,9))),(0,0),1)
    un=((lid>.4)|(low>.4)).astype(np.uint8);cl=cv2.morphologyEx(un,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17))).astype(np.float32);cl[:int(ly)]=0;cl=cv2.GaussianBlur(cl,(0,0),.8)
    hard=np.maximum.reduce([lid,low,fill,cl]).astype(np.float32);t=np.clip(hard,0,1)[...,None]
    return np.maximum(hard,rv),o*t+fg*(1-t)
def compose(x):
    W,q,j,laptop=x;cv2.setNumThreads(1);keys=sorted(int(os.path.basename(p)[:-4].split('_')[1]) for p in glob.glob(f'{W}/tmp/m{q}_*.png'));M={};H=[]
    def K(k):
        if k not in M:
            m=cv2.imread(f'{W}/tmp/m{q}_{k}.png');M[k]=[cv2.resize(cv2.GaussianBlur(sdf(m[...,z]),(0,0),1.6),(1080,1920),interpolation=cv2.INTER_CUBIC)*1.5 for z in(0,1)]
        return M[k]
    for n in range(j['n']):
        c=cv2.imread(f'{W}/tmp/c{q}_{n}.webp',-1).astype(np.float32)
        if keys:
            lo=max(k for k in keys if k<=n);hi=min(k for k in keys if k>=n);w=0 if hi==lo else (n-lo)/(hi-lo);L,P=[(1-w)*a+w*b for a,b in zip(K(lo),K(hi))]
            for k in [k for k in M if k<lo]:del M[k]
            al,rgb=blend(cv2.imread(f'{W}/tmp/o{q}_{n}.jpg').astype(np.float32),c,L,P,laptop)
        else:al,rgb=c[...,3]/255,c[...,:3]
        cv2.imwrite(f"{W}/k/{j['scene']}_{j['n0']+n}.webp",np.clip(np.dstack([rgb,al*255]).round(),0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
        if n%10==0:
            big=cv2.morphologyEx((al>.6).astype(np.uint8),cv2.MORPH_OPEN,np.ones((21,21)));ys=np.where(big.sum(1)>40)[0]
            if len(ys):h=big[ys[0]:ys[0]+260];H.append((int(ys[0]),float(np.where(h)[1].mean())))
    return H
if __name__=='__main__':
    W=os.path.abspath(sys.argv[1])
    if len(sys.argv)>3 and sys.argv[2] in('matte','track'):
        ids=[int(v) for v in sys.argv[3].split(',')];matte(W,ids) if sys.argv[2]=='matte' else track(W,ids,sys.argv[4]);sys.exit()
    J=plan(W);prop=json.load(open(f'{W}/project.json')).get('prop');sig=hashlib.md5((json.dumps([J,prop])+open(__file__).read()).encode()).hexdigest()
    if '--force' not in sys.argv and os.path.exists(f'{W}/k/.sig') and open(f'{W}/k/.sig').read()==sig:print('person layer is up to date');sys.exit()
    for d in('k','tmp'):shutil.rmtree(f'{W}/{d}',ignore_errors=True);os.makedirs(f'{W}/{d}')
    def split(k):
        B=[[] for _ in range(k)];load=[0]*k
        for i in sorted(range(len(J)),key=lambda i:-J[i]['n']):z=load.index(min(load));B[z].append(i);load[z]+=J[i]['n']+30
        return [','.join(map(str,b)) for b in B if b]
    t=time.time();ps=[('matte',sp.Popen([sys.executable,__file__,W,'matte',b])) for b in split(2)]
    if prop:ps+=[('track',sp.Popen([sys.executable,__file__,W,'track',b,prop],stderr=sp.DEVNULL)) for b in split(3)]
    if any([p.wait() for _,p in ps]):sys.exit('a worker failed')
    from multiprocessing import Pool
    with Pool(max(2,(os.cpu_count() or 8)*2//3)) as p:H=sum(p.map(compose,[(W,q,j,prop in('laptop','tablet')) for q,j in enumerate(J)],chunksize=1),[])
    g=dict(headTop=float(np.median([h[0] for h in H])),headX=float(np.median([h[1] for h in H])));json.dump(g,open(f'{W}/geom.json','w'))
    rows=[]
    for j in J:
        i=cv2.imread(f"{W}/k/{j['scene']}_{j['n0']+j['n']//2}.webp",-1).astype(float);a=i[...,3:]/255;v=cv2.resize((i[...,:3]*a+np.array([80,230,120])*(1-a)).astype(np.uint8),(270,480));cv2.putText(v,str(j['scene']),(8,30),0,1,(0,0,0),2);rows.append(v)
    while len(rows)%8:rows.append(np.zeros_like(rows[0]))
    cv2.imwrite(f'{W}/person_check.jpg',np.vstack([np.hstack(rows[i:i+8]) for i in range(0,len(rows),8)]));shutil.rmtree(f'{W}/tmp');open(f'{W}/k/.sig','w').write(sig)
    print(f"{sum(j['n'] for j in J)} frames, {time.time()-t:.0f}s, {g} -> look at person_check.jpg")
