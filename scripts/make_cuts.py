"""make_cuts.py WORK   cuts.json [["A",start,end],...] -> segs.json, and prints every word on the OUTPUT timeline."""
import sys,json
W=sys.argv[1];C=json.load(open(f'{W}/cuts.json'));B=json.load(open(f'{W}/blocks.json'));t=0;o=[]
for i,(f,s,e) in enumerate(C):
    n=round((e-s)*30);o.append(dict(i=i,f=f,s=s,n=n,f0=t));T=t/30
    ws=[w for b in B if b['src']==f for w in b['words'] if w[2]>s+.05 and w[1]<e-.03]
    print(f'#{i} {f} {T:.2f}-{(t+n)/30:.2f} |',' '.join(f"{w[0]}[{max(0,w[1]-s)+T:.2f}]" for w in ws));t+=n
json.dump(o,open(f'{W}/segs.json','w'));print(f'speech ends at {t/30:.2f}s ({t} frames)')
