import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R.setSize(1080,1920,false);R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const env=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const RED=0xc4061f;
const mat=(c,r=.45,m=0,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...o});
const white=()=>mat(0xd8d6d0,.5),red=()=>mat(RED,.5,0,{clearcoat:.25,clearcoatRoughness:.3});
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},
back=x=>{x=cl(x);const c=1.6;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function base(envI=.5,key=3){const s=new T.Scene();s.environment=env;s.environmentIntensity=envI;const c=new T.PerspectiveCamera(30,1080/1920,.1,100);c.position.z=14;
 const l=new T.DirectionalLight(0xffffff,key);l.position.set(-4,7,6);l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.radius=5;Object.assign(l.shadow.camera,{left:-6,right:6,top:7,bottom:-7});l.shadow.bias=-.0006;l.shadow.normalBias=.03;s.add(l);
 const g=new T.Group();s.add(g);return{s,c,g,l}}
const add=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
// t = seconds since scene start. canvas world height ≈ 7.5, width ≈ 4.2
export const O={
aster({dimAt}={}){const b=base(.55,3.4),m=red();for(let i=0;i<12;i++){const a=i/12*Math.PI*2,L=1.35+.35*rnd();const p=new T.Group();p.rotation.z=a+.08*(rnd()-.5);
  const o=add(p,new T.CapsuleGeometry(.15,L,8,20),m,0,L/2+.05,0);o.scale.set(1.15,1,.9);b.g.add(p)}add(b.g,new T.SphereGeometry(.36,32,32),m);
 b.g.position.y=-1.4;return t=>{b.g.rotation.set(-.25+.1*t,.55-.35*t,.25*t);b.g.scale.setScalar(.88*(.25+.75*back(t/.5)));const k=dimAt==null?1:1-.82*eio((t-dimAt)/.35);b.l.intensity=3.4*k;b.s.environmentIntensity=.55*k;return b}},
net(){const b=base(.3,1.5),N=170,P=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;P.push(new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r).multiplyScalar(1.75+.12*rnd()))}
 const im=new T.InstancedMesh(new T.SphereGeometry(.035,12,12),new T.MeshBasicMaterial({color:0xffffff}),N),M=new T.Matrix4();P.forEach((p,i)=>{const k=i%9==0?2.1:1;M.makeScale(k,k,k);M.setPosition(p);im.setMatrixAt(i,M);im.setColorAt(i,new T.Color(i%9==0?0xff1238:0xe8e8e8))});b.g.add(im);
 const v=[];P.forEach((p,i)=>P.forEach((q,j)=>{if(j>i&&p.distanceTo(q)<.62)v.push(p,q)}));b.g.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(v),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.33})));
 add(b.g,new T.SphereGeometry(.62,48,48),red());b.g.position.y=-1.35;return t=>{b.g.rotation.set(.25,.5*t,.1);b.g.scale.setScalar(.6+.4*eo(t/.6)+.03*Math.sin(t*5));return b}},
knot(){const b=base(.55,3),pts=[];for(let i=0;i<26;i++){const y=1-2*(i+.5)/26,r=Math.sqrt(1-y*y),a=i*5.1;const k=.75+.55*rnd();pts.push(new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r).multiplyScalar(k*1.25))}
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts,true,'catmullrom',.6),700,.135,18,true);add(b.g,g,mat(0x1a1919,.38,0,{clearcoat:.4}));
 const g2=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p.z,p.x,p.y).multiplyScalar(1.02)),true,'catmullrom',.6),700,.1,18,true);add(b.g,g2,red());
 b.g.position.y=-1.2;return t=>{b.g.rotation.set(.3+.3*t,.9*t,.2);b.g.scale.setScalar(.5+.5*back(t/.45));return b}},
lock(){const b=base(.5,3.2);add(b.g,new RoundedBoxGeometry(2.3,1.9,.8,8,.24),mat(0x9a9894,.32,.75));
 const sh=new T.Group();b.g.add(sh);const c=new T.CurvePath();const pts=[];pts.push(new T.Vector3(-.75,0,0),new T.Vector3(-.75,.9,0));for(let i=1;i<16;i++){const a=Math.PI-i/16*Math.PI;pts.push(new T.Vector3(.75*Math.cos(a),.9+.8*Math.sin(a),0))}pts.push(new T.Vector3(.75,.9,0),new T.Vector3(.75,0,0));
 add(sh,new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'catmullrom',.2),160,.17,24),mat(0xd5d3cf,.2,.9));sh.position.y=.75;
 const k=new T.CylinderGeometry(.24,.24,.1,40);k.rotateX(Math.PI/2);add(b.g,k,red(),0,.12,.4);add(b.g,new RoundedBoxGeometry(.18,.6,.1,4,.05),red(),0,-.18,.4);
 b.g.position.y=-1.7;return t=>{b.g.rotation.set(.12,-.55+.32*t,0);b.g.scale.setScalar(.9+.1*eo(t/.4));sh.position.y=.75+.5*(1-eio((t-.55)/.18));return b}},
phone(){const b=base(.6,2.4);const W=1.95,H=4.0;add(b.g,new RoundedBoxGeometry(W+.14,H+.14,.24,10,.12),mat(0x111111,.25,.8));
 const c=document.createElement('canvas');c.width=780;c.height=1600;const x=c.getContext('2d');const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const m=add(b.g,new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:tex,toneMapped:false}),0,0,.125);m.castShadow=false;
 b.draw=(im,ch)=>{const rr=(X,Y,w,h,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(X,Y,w,h,r);x.fill()};rr(0,0,780,1600,0,'#fff');
  rr(290,34,200,46,23,'#111');x.save();x.beginPath();x.arc(170,260,104,0,7);x.fillStyle='#c8102e';x.fill();x.clip();x.restore();x.fillStyle='#fff';x.font='800 150px V';x.textAlign='center';x.fillText(ch,170,306);
  x.strokeStyle='#c8102e';x.lineWidth=8;x.beginPath();x.arc(170,260,118,0,7);x.stroke();
  for(let i=0;i<3;i++){rr(338+i*140,215,92,34,12,'#1a1a1a');rr(350+i*140,268,68,18,9,'#bbb')}
  rr(500,415,226,30,12,'#1a1a1a');rr(300,465,426,20,10,'#c9c9c9');rr(380,502,346,20,10,'#c9c9c9');rr(54,560,672,74,20,'#c8102e');
  for(let i=0;i<12;i++){const X=6+(i%3)*258,Y=690+Math.floor(i/3)*304;const p=(i*2+Math.floor(i/3))%4;rr(X,Y,250,296,0,['#e6e2d6','#1b1a1a','#c8102e','#bdb8aa'][p]);x.drawImage(im[(i*5+2)%6][p],X+45,Y+68,160,160)}tex.needsUpdate=true};
 b.g.position.y=-1.35;b.g.scale.setScalar(.86);return Object.assign(t=>{b.g.rotation.set(-.08,.75-.45*eo(t/1.2)-.06*t,.06);b.g.position.y=-1.5-3*(1-eo(t/.5));return b},{draw:b.draw})},
bars(){const b=base(.45,3.4),h=[.7,1.15,.95,1.6,2.1,2.9],o=h.map((v,i)=>{const q=add(b.g,new RoundedBoxGeometry(.44,1,.44,6,.05),i==5?red():white(),(i-2.5)*.6,0,0);return q});
 const f=add(b.g,new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.5}));f.rotation.x=-Math.PI/2;
 b.g.position.y=-2.75;return t=>{o.forEach((q,i)=>{const k=Math.max(.02,h[i]*back((t-.12-i*.13)/.45));q.scale.y=k;q.position.y=k/2});b.g.rotation.set(.32,-.5+.16*t,0);return b}},
clock(){const b=base(.5,3);const cy=(r,h,m,z)=>{const g=new T.CylinderGeometry(r,r,h,96);g.rotateX(Math.PI/2);return add(b.g,g,m,0,0,z)};cy(1.75,.3,mat(0x1b1a1a,.3,.6),0);cy(1.6,.1,mat(0xe6e3da,.7),.12);
 for(let i=0;i<60;i++){const a=i/60*Math.PI*2,B=i%5==0,q=add(b.g,new T.BoxGeometry(B?.07:.025,B?.3:.1,.03),mat(0x151414,.6),Math.sin(a)*(B?1.32:1.42),Math.cos(a)*(B?1.32:1.42),.18);q.rotation.z=-a}
 const hand=(w,L,m,z)=>{const p=new T.Group();b.g.add(p);p.position.z=z;add(p,new RoundedBoxGeometry(w,L,.05,3,.02),m,0,L/2-.15,0);return p};const H=hand(.13,.95,mat(0x151414,.4),.24),M=hand(.09,1.4,mat(0x151414,.4),.3),S=hand(.05,1.6,red(),.36);cy(.12,.1,red(),.4);
 b.g.position.y=-1.55;return t=>{const e=eio(t/1.55);b.g.rotation.set(-.1,.5-.3*t,0);M.rotation.z=-(Math.PI*2)*(2.15*e);H.rotation.z=-(Math.PI*2)*(.58+.18*e);S.rotation.z=-(1+6.2*e+t);b.g.scale.setScalar(.8+.2*eo(t/.4));return b}},
plane(){const b=base(.75,3.2);const v=(a)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a.flat(),3));g.computeVertexNormals();return g};
 const m=mat(0xf2efe6,.75,0,{side:T.DoubleSide}),n=[0,0,2.1],tl=[-.16,.12,-1.3],tr=[.16,.12,-1.3],L=[-1.45,.25,-1.3],r=[1.45,.25,-1.3],k=[0,-.62,-1.2];
 [[n,tl,L],[n,r,tr],[n,k,tl],[n,tr,k]].forEach(f=>add(b.g,v(f),m));
 return t=>{const e=eo(t/.55),x=eio((t-1.15)/.7);b.g.position.set(-4.9*(1-e)+6.5*x,-3+1.6*e+.12*Math.sin(t*4)+4*x,-1+x*3);b.g.rotation.set(-.35+.08*Math.sin(t*3),1.0,.42+.12*Math.sin(t*2.6),'YXZ');return b}},
bulbs(){const b=base(.7,3.2);const pr=[[0,1],[.22,.98],[.45,.86],[.56,.62],[.54,.36],[.42,.1],[.3,-.12],[.26,-.3]].map(p=>new T.Vector2(...p));const gl=new T.LatheGeometry(new T.SplineCurve(pr).getPoints(30),32),cp=new T.CylinderGeometry(.27,.2,.42,24);cp.translate(0,-.5,0);
 const N=190,A=new T.InstancedMesh(gl,mat(0x4a4847,.3,0,{clearcoat:1,side:T.DoubleSide}),N),C=new T.InstancedMesh(cp,mat(0x232222,.35,.7),N);A.castShadow=C.castShadow=A.receiveShadow=true;b.g.add(A,C);
 const P=[];for(let i=0;i<N;i++){const row=Math.floor(i/8);P.push({x:(i%8-3.5+(row%2)*.5)*.62+.2*(rnd()-.5),y:-4+row*.37,z:-1.2+1.6*rnd(),r:[rnd()*6,rnd()*6,rnd()*6],s:.42+.16*rnd(),d:row*.018+.14*rnd()})}
 const M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();return t=>{P.forEach((p,i)=>{const k=cl((t+.12-p.d)/.42);const y=p.y+9*(1-k*k);const dx=Math.abs(p.x)<1.9&&Math.abs(p.y-.4)<.95?-2.4:0;e.set(p.r[0]+(1-k)*4+t*.12,p.r[1],p.r[2]+t*.1);q.setFromEuler(e);M.compose(new T.Vector3(p.x,y,p.z+dx),q,new T.Vector3(p.s,p.s,p.s));A.setMatrixAt(i,M);C.setMatrixAt(i,M)});A.instanceMatrix.needsUpdate=C.instanceMatrix.needsUpdate=true;return b}},
hook(){const b=base(.7,3.6);const p=[[0,6,0],[0,2.2,0],[0,1.2,0],[0,0,0],[.12,-.75,0],[.7,-1.25,0],[1.35,-.9,0],[1.5,-.25,0]].map(a=>new T.Vector3(...a));const m=mat(0xd9d7d2,.18,.95);
 add(b.g,new T.TubeGeometry(new T.CatmullRomCurve3(p.slice(2)),200,.13,24),m);const cn=add(b.g,new T.ConeGeometry(.17,.6,24),m,1.5,.0,0);const br=add(b.g,new T.ConeGeometry(.1,.42,20),m,1.33,-.2,0);br.rotation.z=2.6;
 add(b.g,new T.TorusGeometry(.2,.07,16,40),m,0,1.38,0);add(b.g,new T.CylinderGeometry(.025,.025,6,10),red(),0,4.5,0);
 b.g.position.set(-.45,-1.2,0);return t=>{b.g.position.y=-1.75+4*(1-back(t/.3));b.g.rotation.set(0,-.5+.5*t,.1*Math.sin(t*7));return b}},
king(){const b=base(.55,3.3);const p=[[0,-2],[1.05,-2],[1.08,-1.8],[.95,-1.62],[.98,-1.5],[.72,-1.32],[.5,-.9],[.4,-.2],[.38,.45],[.62,.55],[.64,.66],[.42,.74],[.46,.95],[.62,1.45],[.6,1.55],[.3,1.72],[0,1.76]].map(a=>new T.Vector2(...a));
 add(b.g,new T.LatheGeometry(p,96),red());add(b.g,new RoundedBoxGeometry(.15,.62,.13,4,.04),red(),0,2.02,0);add(b.g,new RoundedBoxGeometry(.44,.15,.13,4,.04),red(),0,2.08,0);
 const pw=[[0,-1],[.62,-1],[.64,-.85],[.5,-.7],[.26,-.35],[.2,.1],[.36,.18],[.36,.25],[.18,.3]].map(a=>new T.Vector2(...a));for(const[x,z,h]of[[-1.45,.5,1],[1.5,.2,1],[-1.0,-1.5,1]]){const m=mat(0x1d1c1c,.35);add(b.g,new T.LatheGeometry(pw,64),m,x,-1,z);add(b.g,new T.SphereGeometry(.33,40,40),m,x,-.46,z)}
 b.g.position.y=-1.45;return t=>{b.g.rotation.set(.2,-.4+.35*t,0);b.g.scale.setScalar(.6+.4*back(t/.4));return b}},
web(){const b=base(.6,3);const W=new T.Group();b.g.add(W);add(W,new RoundedBoxGeometry(3.3,2.5,.16,6,.08),mat(0xe9e6dd,.6));add(W,new RoundedBoxGeometry(3.3,.36,.18,6,.08),mat(0x201f1f,.4),0,1.08,.01);
 [red(),white(),white()].forEach((m,i)=>add(W,new T.SphereGeometry(.07,20,20),m,-1.42+i*.22,1.08,.1));add(W,new RoundedBoxGeometry(1.35,1.1,.1,4,.04),red(),-.8,.08,.1);
 for(let i=0;i<4;i++)add(W,new RoundedBoxGeometry(i==3?.8:1.35,.13,.06,3,.03),mat(0x232222,.5),i==3?.52:.8,.5-i*.27,.1);for(let i=0;i<3;i++)add(W,new RoundedBoxGeometry(.88,.42,.08,4,.04),mat(0x8d8a82,.6),-1.02+i*1.02,-.87,.1);
 const F=new T.Group();b.g.add(F);add(F,new RoundedBoxGeometry(1.15,2.3,.18,8,.09),mat(0x141313,.25,.6));add(F,new RoundedBoxGeometry(1.03,2.16,.05,4,.025),mat(0xf1eee6,.6),0,0,.08);
 for(let i=0;i<12;i++)add(F,new RoundedBoxGeometry(.24,.24,.07,5,.03),[red(),mat(0x232222,.4),mat(0xa7a398,.5)][(i*2+(i/3|0))%3],-.31+(i%3)*.31,.78-Math.floor(i/3)*.36,.12);
 return t=>{const k=eo(t/.5),q=back((t-.4)/.4);b.g.position.y=-1.4;W.rotation.set(-.05,.5-.12*t,.02);W.position.set(-.1,-2*(1-k),0);F.position.set(1.0,-.75-5*(1-q),1.35);F.rotation.set(-.05,-.35+.1*t,-.05);b.g.scale.setScalar(.95);return b}},
cam(){const b=base(.6,3.2),d=mat(0x1c1b1b,.35,.25);add(b.g,new RoundedBoxGeometry(2.1,1.5,.95,8,.14),d,.15,0,0);const R1=[];for(const[x,r]of[[-.35,.62],[.8,.5]]){const p=new T.Group();p.position.set(x,.75+r,0);b.g.add(p);const g=new T.CylinderGeometry(r,r,.3,64);g.rotateX(Math.PI/2);add(p,g,d);for(let i=0;i<5;i++){const h=new T.CylinderGeometry(r*.2,r*.2,.32,24);h.rotateX(Math.PI/2);const a=i/5*6.283;add(p,h,mat(0xe6e2d8,.6),Math.cos(a)*r*.6,Math.sin(a)*r*.6,.01)}R1.push(p)}
 const L=new T.CylinderGeometry(.42,.6,.75,48);L.rotateZ(Math.PI/2);add(b.g,L,d,-1.25,0,0);const l2=new T.CylinderGeometry(.5,.5,.06,48);l2.rotateZ(Math.PI/2);add(b.g,l2,mat(0x777470,.1,.9),-1.62,0,0);const rl=add(b.g,new T.SphereGeometry(.12,24,24),new T.MeshBasicMaterial({color:0xff1238}),.85,.38,.48);add(b.g,new RoundedBoxGeometry(.9,.12,.06,3,.03),red(),.1,-.35,.48);
 b.g.position.y=-1.75;return t=>{b.g.rotation.set(.12,.55-.3*t,0);b.g.scale.setScalar(.6+.4*back(t/.4));R1.forEach((r,i)=>r.rotation.z=-t*(3+i));rl.visible=(t*3%1)<.65;return b}},
follow(){const b=base(.3,2.2);const g=new RoundedBoxGeometry(3.3,1.15,.6,14,.3),B=new T.Group();b.g.add(B);add(B,g,mat(0xa80018,.6));const w=mat(0xffffff,.5);
 const A=add(B,new RoundedBoxGeometry(.62,.15,.12,4,.05),w,0,0,.33),V=add(B,new RoundedBoxGeometry(.15,.62,.12,4,.05),w,0,0,.33);const ck=new T.Group();B.add(ck);const k1=add(ck,new RoundedBoxGeometry(.42,.15,.12,4,.05),w,-.24,-.08,.33);k1.rotation.z=-.8;const k2=add(ck,new RoundedBoxGeometry(.8,.15,.12,4,.05),w,.14,.05,.33);k2.rotation.z=.85;
 const s=new T.Shape();[[0,0],[0,-1.25],[.3,-.97],[.5,-1.42],[.7,-1.33],[.5,-.89],[.9,-.86]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));s.closePath();const c=add(b.g,new T.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:4}),mat(0xf0ede5,.4));
 b.g.position.y=-1.3;return t=>{const pr=Math.sin(Math.PI*cl((t-.36)/.2));B.position.z=-.35*pr;B.scale.setScalar((.7+.3*back(t/.3))*(1-.05*pr));const d=t>.46;A.visible=V.visible=!d;ck.visible=d;const e=eio(t/.36);c.position.set(2.2-1.75*e,-2.6+2.25*e,1.0-.4*pr);b.g.rotation.set(-.22,-.35+.35*t,.03);return b}}
};
