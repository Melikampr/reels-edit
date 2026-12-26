// Generic engine: everything specific to one video lives in project.json, scenes.json and geom.json next to this file.
import {R,O,cl,eo,eio,back} from './obj.js';
const J=async(u,d)=>{const r=await fetch(u);return r.ok?r.json():d};
const PJ=await J('project.json'),GEO=await J('geom.json',{headTop:525,headX:735});
const fr=x=>x?Math.round(x*30)/30-1e-4:0; // snap to frames, so that a cut never lands between two source clips
const S=(await J('scenes.json')).map((s,i)=>({...s,i,a:fr(s.a),b:fr(s.b),y:s.y??372,opts:s.opts||{}}));
const $=id=>document.getElementById(id),root=$('r'),el=(c,p,h='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;p.append(e);return e};
const img=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s});
for(const w of [300,800,900])await document.fonts.load(w+' 50px V','کa');
const ICON=['<path d="M36 26 L78 50 L36 74 Z"/>','<path d="M50 80 C12 54 16 24 36 24 C44 24 50 32 50 36 C50 32 56 24 64 24 C84 24 88 54 50 80 Z"/>','<rect x="22" y="28" width="56" height="9" rx="4"/><rect x="22" y="46" width="56" height="9" rx="4"/><rect x="22" y="64" width="34" height="9" rx="4"/>','<path d="M20 74 L40 42 L54 62 L64 48 L82 74 Z"/><circle cx="68" cy="30" r="8"/>','<path d="M22 28 H78 V64 H48 L34 78 V64 H22 Z"/>','<rect x="24" y="54" width="13" height="22"/><rect x="44" y="40" width="13" height="36"/><rect x="64" y="24" width="13" height="52"/>'];
const PAL=[['#e6e2d6','#141312'],['#1b1a1a','#f3f0e6'],['#c8102e','#ffffff'],['#bdb8aa','#141312']];
const icon=(k,c,w,h)=>`<svg viewBox="0 0 100 100" width="${w}" height="${h}" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)" fill="${c}">${ICON[k%6]}</svg>`;
const thumbs=await Promise.all(ICON.map((p,k)=>Promise.all(PAL.map(c=>img('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="300" height="300" fill="${c[1]}">${p}</svg>`))))));
const D={
code(p,s,o){const w=el('',p);w.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:2;perspective:1800px';
 w.innerHTML=`<div class=bk style="position:absolute;left:330px;top:640px;width:690px;height:800px;background:#c8102e"></div><div class="wd mono" style="position:absolute;left:80px;top:700px;width:860px;height:760px;background:#151414;border-radius:22px;box-shadow:0 50px 90px #0007;padding:84px 40px 0 44px;color:#f1eee6;font-size:33px;line-height:1.72;font-weight:500;white-space:pre;overflow:hidden"><i style="position:absolute;left:34px;top:32px;width:20px;height:20px;border-radius:50%;background:#c8102e;box-shadow:34px 0 #555,68px 0 #555"></i><span class=cd></span></div>`;
 const src=o.code||`const day = 1;\n\nwhile (years < 5) {\n  learn();\n  build();\n  debug();\n  repeat();\n}\n\nexport default engineer;`;
 const hl=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\b(const|while|export|default)\b/g,'<b style="color:#ff3355">$1</b>');
 return t=>{w.querySelector('.cd').innerHTML=hl(src.slice(0,Math.floor(cl((t-.1)/1.5)*src.length)))+'<span style="background:#ff3355">&nbsp;</span>';w.querySelector('.wd').style.transform=`rotateY(${14-7*t}deg) rotateX(5deg)`;w.querySelector('.bk').style.transform=`translate(${20*t}px,${-8*t}px)`}},
chat(p,s,o){const A=o.askAt??1.1,F=o.dropAt??99;const w=el('',p);w.style.cssText='position:absolute;inset:0;z-index:2';w.innerHTML=`<div class=bk style="position:absolute;left:400px;top:880px;width:560px;height:760px;background:#c8102e"></div><div class=cd style="position:absolute;left:130px;top:820px;width:740px;height:760px;background:#fbfaf6;border-radius:44px;box-shadow:0 40px 90px #0005;transform-origin:0 0;color:#141312"><div class=q style="position:absolute;right:46px;top:60px;width:270px;height:270px;border-radius:70px 70px 14px 70px;background:#141312;color:#fff;font-weight:900;font-size:210px;text-align:center;line-height:290px">؟</div><div class=an style="position:absolute;left:46px;top:390px;width:470px">${[1,.86,.6].map(k=>`<div class=l style="height:30px;border-radius:15px;background:#d5d1c4;margin-bottom:24px;width:${k*100}%;transform-origin:0 50%"></div>`).join('')}</div><div style="position:absolute;left:40px;right:40px;bottom:36px;height:92px;border-radius:46px;border:3px solid #d5d1c4"><div style="position:absolute;left:12px;top:10px;width:66px;height:66px;border-radius:50%;background:#c8102e"></div></div></div>`;
 return t=>{const q=w.querySelector('.q'),k=back((t-A)/.35);q.style.transform=`scale(${Math.max(0,k)})`;w.querySelectorAll('.l').forEach((l,i)=>l.style.transform=`scaleX(${eo((t-A-.5-i*.12)/.25)})`);const f=cl((t-F)/.85);w.querySelector('.cd').style.transform=`rotate(${-2+t*.7+26*f*f}deg) translate(${60*f}px,${1300*f*f*f}px)`;w.querySelector('.bk').style.transform=`translate(0,${1300*Math.pow(cl((t-F-.2)/.75),3)}px)`;w.querySelector('.cd').style.filter=f>.3?`blur(${(f-.3)*9}px) grayscale(1)`:''}},
tiles(p){const w=el('',p);w.style.cssText='position:absolute;left:120px;top:660px;width:840px;height:1110px;z-index:2;direction:ltr';const bad=[1,5,6],A=[];
 for(let i=0;i<9;i++){const d=el('',w);d.style.cssText=`position:absolute;left:${i%3*284}px;top:${Math.floor(i/3)*374}px;width:272px;height:362px;overflow:hidden;background:${i%2?'#1b1a1a':'#bdb8aa'};box-shadow:0 14px 30px #0003`;const pl=PAL[[1,0,3,0,1,3,3,1,0][i]];d.style.background=pl[0];d.insertAdjacentHTML('beforeend',icon(i*5+1,pl[1],170,170));
  if(bad.includes(i)){const x=el('',d,`<svg viewBox="0 0 272 362" width=272 height=362 style="position:absolute;inset:0"><rect class=bg width=272 height=362 fill="#c8102e"/><path class=a pathLength=1 d="M50 95 L222 267" stroke="#fff" stroke-width=26 stroke-linecap=round /><path class=a pathLength=1 d="M222 95 L50 267" stroke="#fff" stroke-width=26 stroke-linecap=round /></svg>`);A.push(x)}}
 return t=>{[...w.children].forEach((d,i)=>{const k=eo((t+.1-i*.03)/.4);d.style.transform=`translateY(${(1-k)*120}px)`;d.style.opacity=k});A.forEach((x,i)=>{const u=t-.5-i*.22;x.querySelector('.bg').style.opacity=.86*cl(u/.08);x.querySelectorAll('.a').forEach((a,j)=>{a.style.strokeDasharray='1 2';a.style.strokeDashoffset=1-eo((u-.04-j*.08)/.14);a.style.opacity=u>.04+j*.08?1:0})})}},
todo(p){const w=el('',p);w.style.cssText='position:absolute;inset:0;z-index:2';w.innerHTML=`<div style="position:absolute;left:380px;top:740px;width:580px;height:940px;background:#c8102e"></div><div class=cd style="position:absolute;left:130px;top:800px;width:760px;height:940px;background:#f3f0e6;padding:70px 56px;box-shadow:0 40px 90px #000a">${[.9,.62,.78,.5,.7].map(k=>`<div class=ro style="display:flex;align-items:center;gap:38px;height:160px;border-bottom:2px solid #1413122a"><svg viewBox="0 0 84 84" width=84 height=84><rect x=4 y=4 width=76 height=76 rx=16 fill=none stroke="#141312" stroke-width=6 /><rect class=f x=1 y=1 width=82 height=82 rx=18 fill="#c8102e"/><path class=k pathLength=1 d="M20 44 L36 60 L64 26" stroke="#fff" stroke-width=10 fill=none stroke-linecap=round stroke-linejoin=round /></svg><div style="flex:1"><div class=b2 style="height:32px;border-radius:5px;background:#141312;width:${k*100}%"></div></div></div>`).join('')}</div>`;
 return t=>{w.querySelector('.cd').style.transform=`rotate(${-2.5+.8*t}deg)`;w.querySelectorAll('.ro').forEach((r,i)=>{const u=t-.35-i*.26;r.querySelector('.f').style.opacity=cl(u/.08);const k=r.querySelector('.k');k.style.strokeDasharray='1 2';k.style.strokeDashoffset=1-eo(u/.18);k.style.opacity=u>0?1:0;r.querySelector('.b2').style.opacity=1-.62*cl(u/.15)})}},
cap(p){const w=el('',p);w.style.cssText='position:absolute;inset:0;z-index:2';w.innerHTML=`<div style="position:absolute;left:420px;top:680px;width:560px;height:950px;background:#c8102e"></div><div class=cd style="position:absolute;left:130px;top:740px;width:760px;height:960px;background:#fbfaf6;box-shadow:0 40px 90px #0005"><div style="position:absolute;left:36px;right:36px;top:36px;height:520px;background:#171616;overflow:hidden"></div><div class=ls style="position:absolute;right:40px;left:40px;top:610px"></div></div>`;const f=w.querySelector('.cd').firstChild;f.innerHTML='<div style="position:absolute;left:50%;top:50%;width:290px;height:290px;margin:-145px;border-radius:50%;background:#c8102e"></div>'+icon(0,'#fff',250,250);
 const ls=w.querySelector('.ls'),W=[1,.93,.97,.55].map(k=>{const d=el('',ls);d.style.cssText=`height:34px;margin-bottom:36px;background:#1b1a1a;border-radius:4px`;return[d,k]});const cu=el('',ls);cu.style.cssText='position:absolute;width:9px;height:58px;background:#c8102e';
 return t=>{let left=cl((t-.15)/1.35)*3.45,px=0,py=0;W.forEach(([d,k],i)=>{const u=cl(left,0,k);if(left>0||i==0){px=u*680;py=i*70}d.style.width=u*680+'px';left-=k});cu.style.right=px+10+'px';cu.style.top=py-12+'px';w.querySelector('.cd').style.transform=`rotate(${-2.5+t}deg)`}}
};
function lines(p,y,L,al){const b=el('tx'+(al?'':' c'),p);b.style.top=y+'px';const out=[];
 for(const l of L){const k=l.s||'t',ln=el('ln '+k,b);if(l.size)ln.style.fontSize=l.size+'px';
  for(const[w,t,c]of l.w){const s=document.createElement('span');s.className='w '+(c&&c!='m'?c:'');if(c=='m')s.style.fontWeight=800;s.textContent=w;ln.append(s,' ');out.push({s,t:+t,o:l.out,big:k=='b'})}
  ln._st=l.strike;ln._y=y;out.push({ln})}
 return out}
// person placement: original camera distance (scale 1) unless project.json asks for further away
const PP=PJ.person||{},SC=Math.min(1,PP.scale??1),DX=PP.dx??cl(700-GEO.headX*SC,0,160),DY=PP.dy??Math.max(0,785-GEO.headTop*SC);
const HX=GEO.headX*SC+DX,HY=GEO.headTop*SC+DY;
const SHADOW={knot:1342,king:1325,cam:1298},BLOCK={phone:[590,860,310,580]},DOMFIT={code:[.72,95,100],chat:[.74,-36,95],cap:[.66,45,75],todo:[.66,5,75],tiles:[.64,42,75]};
for(const s of S){const d=s.d=el('s '+s.bg+' o-'+(s.obj||''),root),c=s.c=el('cam',d);
 if(s.hd)el('hd',c,`<span>${PJ.header?.[0]||''}</span><span>${PJ.header?.[1]||''}</span><span>${s.hd}</span>`);
 if(s.ghost){s.gh=el('gh',c,s.ghost[0]);const w=s.gh.offsetWidth;s.gh.style.fontSize=Math.min(330,300*820/w)+'px';s.gh.style.top='800px'}
 if(s.num){const[t,z=560,k=s.bg=='red'?'#6d0517':'#c8102e',x=100,y=772]=s.num;s.nm=el('',c,t);s.nm.style.cssText=`position:absolute;left:${x}px;font-weight:900;font-size:${z}px;line-height:1;color:${k};top:${y-z*.13}px;z-index:2`}
 const K=BLOCK[s.obj];if(K){s.bk=el('',c);s.bk.style.cssText=`position:absolute;left:${K[0]}px;top:${K[1]}px;width:${K[2]}px;height:${K[3]}px;background:#c8102e;z-index:1`}
 if(SHADOW[s.obj]&&s.bg!='black')el('',c).style.cssText=`position:absolute;left:425px;width:410px;height:54px;top:${SHADOW[s.obj]}px;border-radius:50%;background:#0006;filter:blur(26px);z-index:1`;
 if(s.obj){if(!O[s.obj])throw Error('unknown obj '+s.obj);s.cv=document.createElement('canvas');s.cv.className='g';s.cv.width=1080;s.cv.height=1920;c.append(s.cv);s.o=O[s.obj](s.opts);s.o.draw&&s.o.draw(thumbs,(PJ.handle||'•')[0])}
 if(s.dom){if(!D[s.dom])throw Error('unknown dom '+s.dom);const[k,dy,dx]=DOMFIT[s.dom],h=el('',c);h.style.cssText=`position:absolute;inset:0;z-index:2;transform:translate(${dx}px,${dy}px) scale(${k})`;s.dm=D[s.dom](h,s,s.opts)}
 if(s.person){let host=c,ox=0,oy=0,sc=SC,x=DX,y=DY;
  if(s.person=='disc'){const r=365,cx=cl(HX-40,665,693),cy=HY+370;s.ci=el('ci',c);s.ci.style.cssText=`left:${cx-r}px;top:${cy-r}px;width:${2*r}px;height:${2*r}px;z-index:1`}
  if(s.person=='ring'){sc=SC*.82;ox=330;oy=830;x=660-GEO.headX*sc;y=855-GEO.headTop*sc;s.acc=el('',c);s.acc.style.cssText='position:absolute;left:308px;top:808px;width:704px;height:704px;border-radius:50%;border:5px solid #c8102e;z-index:1';host=el('',c);host.style.cssText='position:absolute;left:330px;top:830px;width:660px;height:660px;border-radius:50%;overflow:hidden;background:radial-gradient(#4a4745,#171616);z-index:3'}
  const im=s.i1=new Image();im.style.cssText=`position:absolute;display:block;width:${1080*sc}px;left:${x-ox}px;top:${y-oy}px;z-index:3`;host.append(im)}
 if(!s.end&&PJ.handle)el('ft',c,PJ.handle);
 s.w=lines(c,s.y,s.lines||[],s.right);if(s.lines2)s.w.push(...lines(c,s.y2??372,s.lines2,s.right))}
for(const s of S)for(const w of s.w)if(w.ln){const f=parseFloat(getComputedStyle(w.ln).fontSize),W=w.ln.offsetWidth;if(W>860)w.ln.style.fontSize=f*860/W+'px'}
for(const s of S)for(const w of s.w)if(w.ln&&w.ln._st){const k=el('st',s.c),y=w.ln.offsetTop+w.ln.offsetHeight*.51+w.ln._y,W=w.ln.offsetWidth;k.style.cssText=`top:${y}px;left:${540-W/2-30}px;width:${W+60}px;height:20px`;s.st=[k,w.ln._st]}
// grain
{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),d=x.createImageData(256,256);let q=99;for(let i=0;i<65536;i++){q=(q*16807)%2147483647;const v=q%256;d.data.set([v,v,v,255],i*4)}x.putImageData(d,0,0);$('n').style.backgroundImage=`url(${c.toDataURL()})`}
const TD=.34;
function draw(s,t){const u=t-s.a;s.d.style.visibility='visible';s.c.style.transform=`scale(${1+.022*cl(u,0,4)})`;
 for(const w of s.w)if(w.s){const k=eo((t-w.t+.07)/.22),o=w.o?1-cl((t-w.o+.1)/.14):1;const v=cl(k)*o;w.s.style.opacity=v;w.s.style.filter=v<.995&&v>0?`blur(${(1-v)*16}px)`:'none';w.s.style.transform=`translateY(${(1-k)*26-(1-o)*20}px) scale(${w.big?1+.1*(1-k):1})`}
 if(s.gh){s.gh.style.left=110+12*u+'px';s.gh.style.opacity=cl((t-s.ghost[1]+.1)/.3)*({red:.2,black:.15}[s.bg]||.09)}
 if(s.nm)s.nm.style.transform=`scale(${.82+.18*back((u+.1)/.4)+.02*u})`;
 if(s.ci)s.ci.style.transform=`scale(${(s.tr=='circle'||!s.a?1:.55)+(s.tr=='circle'||!s.a?0:.45)*back((u+.05)/.45)})`;
 if(s.bk)s.bk.style.transform=`translate(${16*u}px,${-10*u}px)`;
 if(s.st)s.st[0].style.transform=`scaleX(${eo((t-s.st[1])/.2)})`;
 if(s.o){const b=s.o(u);if(s.obj!='bulbs'){b.c.zoom=.66;b.c.setViewOffset(1080,1920,-95,80,1080,1920)}R.render(b.s,b.c);const x=s.cv.getContext('2d');x.clearRect(0,0,1080,1920);x.drawImage(R.domElement,0,0)}
 if(s.dm)s.dm(u);
 if(s.acc)s.acc.style.transform=`scale(${.9+.1*back((u+.05)/.4)})`;
 if(s.i1){const u=`k/${s.i}_${Math.round(t*30)}.webp`;if(s._q!=u){s._q=u;s.i1.src=u;return s.i1.decode().catch(e=>{console.log('error missing '+u);throw e})}}}
window.seek=async t=>{for(const s of S){s.d.style.visibility='hidden';s.d.style.transform='';s.d.style.filter='';s.d.style.opacity=1;s.d.style.zIndex=1}
 const W=$('wipe');W.style.visibility='hidden';let i=S.findIndex(s=>t<s.b);if(i<0)i=S.length-1;const J=[];
 // nearest boundary
 let k=-1;for(const j of [i,i+1])if(S[j]&&j>0&&S[j].tr&&S[j].tr!='cut'&&Math.abs(t-S[j].a)<TD/2)k=j;
 if(k<0){J.push(draw(S[i],t))}else{const A=S[k-1],B=S[k],x=cl((t-B.a)/TD+.5),tr=B.tr;
  if(tr=='L'||tr=='U'){const e=eio(x),v=Math.sin(Math.PI*x)**2;J.push(draw(A,t),draw(B,t));const ax=tr=='L'?'X':'Y',sg=tr=='L'?1:-1; // rtl: next page comes from the left
   A.d.style.transform=`translate${ax}(${sg*e*100}%)`;B.d.style.transform=`translate${ax}(${sg*(e-1)*100}%)`;$('mbg').setAttribute('stdDeviation',tr=='L'?`${v*70} 0`:`0 ${v*70}`);if(v>.02)A.d.style.filter=B.d.style.filter='url(#mb)'}
  else if(tr=='fade'){J.push(draw(A,t),draw(B,t));B.d.style.zIndex=2;B.d.style.opacity=x}
  else{const h=x<.5;J.push(draw(h?A:B,t));const cy=1180;W.style.visibility='visible';if(h){const r=1450*eio(x*2);W.style.cssText+=`;left:${540-r}px;top:${cy-r}px;width:${2*r}px;height:${2*r}px;opacity:1`}else{const y=eo((x-.5)*2);const r=1450-y*1010;W.style.cssText+=`;left:${540-r}px;top:${cy-r}px;width:${2*r}px;height:${2*r}px;opacity:${1-y}`}}}
 const f=Math.round(t*30);$('n').style.backgroundPosition=`${f*97%256}px ${f*61%256}px`;await Promise.all(J)};

window.audit=async()=>{const bad=[];for(const s of S){const t=s.b-.18;await seek(t);for(const e of s.d.querySelectorAll('.tx .w,.hd span,.ft,.gh')){if(getComputedStyle(e).opacity<.05)continue;const b=e.getBoundingClientRect();if(b.left<65||b.right>1015||b.top<269||b.bottom>1248)bad.push([s.a,e.textContent,b.left|0,b.top|0,b.right|0,b.bottom|0])}}return bad};

window.DUR=S[S.length-1].b;await seek(0);window.READY=1;
