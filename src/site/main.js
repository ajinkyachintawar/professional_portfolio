import './style.css'
import DOTS from './dots.js'
import { DESK, MODELS } from './auction.js'

const $ = (id) => document.getElementById(id)

// The old site used #/work/<id>. Send those links to the same project here.
const old = location.hash.match(/^#\/work\/([\w-]+)/)
if (old) location.replace('#' + ($(old[1]) ? old[1] : 'work'))

const cv=$('c'),g=cv.getContext('webgl',{antialias:false,premultipliedAlpha:true}),secs=[...document.querySelectorAll('.s')],rm=matchMedia('(prefers-reduced-motion: reduce)');
const small=innerWidth<=820,N=small?4500:9000;
document.querySelectorAll('.n').forEach(e=>e.textContent=N.toLocaleString('en-IE'));
let W,H,D,S,cols,boxH;const U={},X=new Float32Array(N),Y=new Float32Array(N);
const ORD=[...Array(4500*2).keys()].slice(0,small?4500:9000);const rnd=(seed=>()=>(seed=seed*16807%2147483647)/2147483647)(11),late=Float32Array.from({length:N},rnd),u=Float32Array.from({length:N},rnd),v=Float32Array.from({length:N},rnd);
const d=(i,k)=>DOTS[i*4+k];
function build(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;cv.style.height='100lvh';H=cv.offsetHeight;cv.style.height=H+'px';boxH=secs[0].firstElementChild.offsetHeight;document.documentElement.classList.toggle('short',W<=820&&boxH<740);cv.width=W*D;cv.height=H*D;
 const m=W<=820,pad=Math.max(20,Math.min(64,W*.04)),mk=()=>({x:new Float32Array(N),y:new Float32Array(N),c:new Uint8Array(N)});S=[0,1,2,3,4].map(mk);
 
 // map: 320 km by 445 km box
 const mh=m?H*.43:H-124,ms=mh/445,mw=320*ms,mx0=m?(W-mw)/2:W-mw-Math.max(pad,W*.07),my0=m?H*.05:98;
 // Auction Desk forecast: 40% of dots trace the central price, the rest fill the range
 const L=pad+(m?38:46),R=W-pad,yt=m?H*.09:H*.12,yb=m?H*.4:H*.46,lo=200,hi=520,py1=v=>yb-(v-lo)/(hi-lo)*(yb-yt),cw=(R-L)/48;
 for(let i=0;i<N;i++){const line=i%5<2,q=Math.min(47,Math.floor(u[i]*48)),[a,b,c]=DESK[q];let x=L+(q+v[i])*cw,y=py1(b);
  if(line){const j=q<47?DESK[q+1][1]:b,h=Math.abs(py1(j)-py1(b)),z=late[i]*(cw+h);if(z<cw)x=L+q*cw+z;else{x=L+(q+1)*cw;y=py1(b)+(py1(j)-py1(b))*(z-cw)/h}y+=(v[i]-.5)*1.6}else y=py1(a+(c-a)*late[i]);
  S[1].x[i]=x;S[1].y[i]=y;S[1].c[i]=line?0:1}
 $('ax1').innerHTML=(m?[300,400,500]:[200,300,400,500]).map(t=>`<span style="left:${pad}px;top:${py1(t)-7}px">€${t}</span>`).join('')+[0,12,24,36].map(q=>`<span data-under="1" style="left:${L+(q+2)*cw}px;top:${yb+12}px">${['midnight','06:00','noon','18:00'][q/12]}</span>`).join('');
 // each model: length is the average miss, coloured part is what the British price removed
 const bl=m?pad+118:W*.47,br=W-pad-(m?80:0),bt=m?H*.08:H*.15,bh=(m?H*.4:H*.72)/MODELS.length,mx=Math.max(...MODELS.map(o=>o[2])),bar=bh*(m?.5:.4),sum=MODELS.reduce((a,o)=>a+o[2],0);let at=0;
 MODELS.forEach(([,w,wo],k)=>{const c=k<MODELS.length-1?Math.round(N*wo/sum):N-at,y0=bt+k*bh+bh*.42;for(let e=0;e<c;e++){const i=ORD[at+e],t=(e+.5)/c;S[2].x[i]=bl+t*wo/mx*(br-bl);S[2].y[i]=y0+v[i]*bar;S[2].c[i]=t*wo>w?1:0}at+=c});
 $('ax2').innerHTML=m?MODELS.map(([n,w,wo],k)=>{const y=bt+k*bh+bh*.42+bar/2-7;return`<span style="left:${pad}px;top:${y}px">${n}</span><span style="left:${W-pad}px;top:${y}px;transform:translateX(-100%)">${wo.toFixed(1)} → ${w.toFixed(1)}</span>`}).join(''):MODELS.map(([n,w,wo],k)=>`<span style="left:${bl}px;top:${bt+k*bh+bh*.42-20}px">${n}<i>€${wo.toFixed(1)} down to €${w.toFixed(1)}</i></span>`).join('');
 // opening: the same forecast as a landscape, edge to edge, thinning out towards the bottom
 const sky=secs[0].querySelector('.cap').getBoundingClientRect().bottom-secs[0].getBoundingClientRect().top+(m?34:H*.05),deep=H-sky,py0=v=>sky+(hi-v)/(hi-lo)*deep*.62,step=W/47;
 const at0=(t,k)=>{const q=Math.min(46,Math.floor(t*47)),f=t*47-q;return DESK[q][k]*(1-f)+DESK[q+1][k]*f};
 for(let i=0;i<N;i++){const t=(i+u[i])/N,mid=py0(at0(t,1)),k=i%9;S[0].x[i]=t*47*step;
  if(k<2){S[0].y[i]=py0(at0(t,0)+(at0(t,2)-at0(t,0))*late[i]);S[0].c[i]=1}else if(k<4)S[0].y[i]=mid+(v[i]-.5)*2;// Phones: thin to nothing above the browser toolbar, which would otherwise cut the dots in a straight line.
  else S[0].y[i]=mid+(m?Math.pow(late[i],1.6)*v[i]*(boxH-mid):Math.pow(late[i],2.7)*(H-mid))}
 // grid of questions, exactly 5% marked
 const gw=m?W-pad*2:Math.min(W-pad*2-430-W*.07,H*1.05),gh=m?H*.36:H*.72,cols=Math.round(Math.sqrt(N*gw/gh)),gs=gw/cols,rows=Math.ceil(N/cols),gy=m?H*.08:(H-rows*gs)/2;
 const mark=new Set([...Array(N).keys()].sort((a,b)=>u[a]-u[b]).slice(0,Math.round(N*.05)));
 const byX=[...Array(N).keys()].sort((a,b)=>d(a,0)-d(b,0));
 byX.forEach((i,q)=>{const c=Math.floor(q/rows),r=q%rows;S[4].x[i]=pad+(c+.5)*gs;S[4].y[i]=gy+(r+.5)*gs;S[4].c[i]=mark.has(i)?2:0});
 for(let i=0;i<N;i++){S[3].x[i]=mx0+(d(i,0)+u[i]-.5)*ms;S[3].y[i]=my0+(445-d(i,1)+v[i]-.5)*ms;}
 if(m)fit(pad)
 if(g){g.viewport(0,0,cv.width,cv.height);g.uniform2f(U.r,W,H);const z=m?2.7:Math.max(3.1,Math.min(4,W/440));g.uniform2f(U.k,z,D);g.uniform2f(U.kk,z,D)}tint()}
// Phones: each picture fills the space between the header and its text, whatever the screen height.
function fit(pad){for(const k of[1,2,3,4]){const box=secs[k].firstElementChild,o=S[k],from=k===2?88:92,end=secs[k].querySelector('.t').getBoundingClientRect().top-box.getBoundingClientRect().top-(k===1?42:22);
  let top=1e9,bot=0,l=1e9,r=0;for(let i=0;i<N;i++){top=Math.min(top,o.y[i]);bot=Math.max(bot,o.y[i]);l=Math.min(l,o.x[i]);r=Math.max(r,o.x[i])}
  const room=Math.max(60,end-from),tall=room/(bot-top),z=k<3?tall:Math.min(tall,(W-pad*2)/(r-l)),y0=from+(room-(bot-top)*z)/2,to=y=>y0+(y-top)*z;
  for(let i=0;i<N;i++){o.y[i]=to(o.y[i]);if(k>2)o.x[i]=W/2+(o.x[i]-(l+r)/2)*z}
  if(k<3)for(const e of $('ax'+k).children)e.style.top=e.dataset.under?end+10+'px':to(parseFloat(e.style.top)+7)-7+'px'}}
function tint(){const c=getComputedStyle(document.documentElement);cols=['--ink','--mark'].flatMap(n=>c.getPropertyValue(n).trim().match(/[0-9a-f]{2}/gi).map(h=>parseInt(h,16)/255));g?.uniform3fv(U.c,cols)}
let px=-1e4,py=-1e4;
// x, y, kind: 0 ink, 1 marked, 2 marked and larger
const V=new Float32Array(N*3);
if(g){const sh=(t,x)=>{const o=g.createShader(t);g.shaderSource(o,x);g.compileShader(o);return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,`attribute vec3 a;uniform vec2 r;uniform vec2 k;varying float m;void main(){m=a.z;gl_Position=vec4(a.x/r.x*2.-1.,1.-a.y/r.y*2.,0.,1.);gl_PointSize=(m<.5?k.x:m<1.5?k.x*1.2:k.x*2.1)*k.y;}`));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision mediump float;varying float m;uniform vec3 c[2];uniform vec2 kk;void main(){float d=length(gl_PointCoord-.5);float w=.5/max(1.,kk.x*kk.y);float a=1.-smoothstep(.5-w*1.6,.5,d);vec3 q=m<.5?c[0]:c[1];gl_FragColor=vec4(q*a,a);}`));
 g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,3,g.FLOAT,false,0,0);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
 for(const n of['r','k','c','kk'])U[n]=g.getUniformLocation(p,n)}else document.documentElement.classList.add('nogl');
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=e.clientX;py=e.clientY}});document.documentElement.addEventListener('pointerleave',()=>px=-1e4);
function where(){const y=scrollY;for(let k=0;k<secs.length;k++){const s=secs[k],h=s.offsetHeight,f=(y-s.offsetTop)/h;if(f<1)return k===secs.length-1?k:k+Math.max(0,Math.min(1,(f-.33)/.67))}return secs.length-1}
let was=0;
function frame(now){requestAnimationFrame(frame);const bot=secs.at(-1).getBoundingClientRect().bottom;if(bot<0)return;const k3=Math.min(3,(now-was)/16.7||1);was=now;
 let q=where();if(rm.matches)q=Math.round(q);const k=Math.min(3,Math.floor(q)),f=q-k,A=S[k],B=S[k+1];
 secs.forEach((s,i)=>{const o=i===k?Math.max(0,1-f*5.5):i===k+1?Math.max(0,f*9-8):0;s.style.setProperty('--o',o);s.classList.toggle('off',!o)});
 cv.style.transform=`translateY(${Math.min(0,bot-secs.at(-1).firstElementChild.offsetHeight)}px)`;
 $('ax1').style.opacity=Math.max(0,1-Math.abs(q-1)*7);$('ax2').style.opacity=Math.max(0,1-Math.abs(q-2)*7);
 const pull=1-Math.pow(1-.16,k3);
 for(let i=0;i<N;i++){const e=Math.max(0,Math.min(1,(f-late[i]*.4)/.6)),s=e*e*e*(e*(e*6-15)+10);let tx=A.x[i]+(B.x[i]-A.x[i])*s,ty=A.y[i]+(B.y[i]-A.y[i])*s-Math.sin(s*Math.PI)*(20+u[i]*70);
  if(!rm.matches){const dx=tx-px,dy=ty-py,r=dx*dx+dy*dy;if(r<4900){const l=Math.sqrt(r)||1,p=(70-l)*.45;tx+=dx/l*p;ty+=dy/l*p}X[i]+=(tx-X[i])*pull;Y[i]+=(ty-Y[i])*pull}else{X[i]=tx;Y[i]=ty}
  V[i*3]=X[i];V[i*3+1]=Y[i];V[i*3+2]=s>.5?B.c[i]:A.c[i]}
 g.bufferData(g.ARRAY_BUFFER,V,g.DYNAMIC_DRAW);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.POINTS,0,N)}
document.fonts.ready.then(()=>{if(!g)return;build();const q=Math.round(where());X.set(rm.matches||q?S[q].x:S[3].x);Y.set(rm.matches||q?S[q].y:S[3].y);let rw=innerWidth;addEventListener('resize',()=>{// The toolbar hiding on a phone changes neither the width nor the section height, so it never redraws.
 if(innerWidth!==rw||secs[0].firstElementChild.offsetHeight!==boxH){rw=innerWidth;build()}});requestAnimationFrame(frame)});

// Header: mark the section being read.
const links = [...document.querySelectorAll('header nav a')], marks = links.map((a) => $(a.hash.slice(1)))
const mark = () => {
  let on = -1
  marks.forEach((e, i) => { if (e.getBoundingClientRect().top < innerHeight * 0.5) on = i })
  links.forEach((a, i) => i === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
}
addEventListener('scroll', mark, { passive: true })
mark()

// Phone menu
const menu = $('menu'), open = (on) => menu.setAttribute('aria-expanded', on)
menu.addEventListener('click', () => open(menu.getAttribute('aria-expanded') !== 'true'))
document.addEventListener('click', (e) => { if (!menu.contains(e.target)) open(false) })
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { open(false); menu.focus() } })
