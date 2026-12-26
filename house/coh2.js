// ===== 러그 무늬 (12/27) =====
window.RUGPAT=function(G,x,y,w,d,c,s){
 const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),tx=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
 const Lt=(h,t)=>tx(hx(h).map(v=>v+(255-v)*t)),Dk=(h,t)=>tx(hx(h).map(v=>v*(1-t)));
 const a=Lt(c,.12),b=Dk(c,.12),e=Dk(c,.24),cr=Lt(c,.55);
 const F=(i,j,ww,hh,col)=>{if(ww>0&&hh>0){G.fillStyle=col;G.fillRect(x+i,y+j,ww,hh)}};
 const P=(i,j,col)=>F(i,j,1,1,col);const cx=(w-1)/2,cy=(d-1)/2;
 const ell=(rx,ry,col,inset=0)=>{for(let j=0;j<d;j++){const v=(j+.5-d/2)/(d/2-inset);if(Math.abs(v)>1)continue;const hw=Math.round((w/2-inset)*Math.sqrt(1-v*v));F(Math.round(w/2-hw),j,hw*2,1,col)}};
 switch(s){
 case 'plain':F(0,0,w,d,c);F(0,d-1,w,1,b);break;
 case 'stripe':F(0,0,w,d,c);for(let j=3;j<d-2;j+=4){const k=Math.round(j);F(0,k,w,1,(Math.floor(j/4)%2)?b:a)}F(0,0,w,1,b);F(0,d-1,w,1,b);break;
 case 'check':F(0,0,w,d,a);for(let i=0;i<w;i++)for(let j=0;j<d;j++){const ci=Math.floor(Math.abs(i-cx)/4)%2===0,cj=Math.floor(Math.abs(j-cy)/4)%2===0;if(ci&&cj)P(i,j,b);else if(ci||cj)P(i,j,c)}break;
 case 'persian':F(0,0,w,d,e);F(1,1,w-2,d-2,a);F(2,2,w-4,d-4,b);F(4,4,w-8,d-8,c);for(let i=4;i<w-4;i+=3){P(i,3,a);P(w-1-i,d-4,a)}for(let j=4;j<d-4;j+=3){P(3,j,a);P(w-4,d-1-j,a)}
  {const lr=w>=d,L0=lr?w-8:d-8,S0=lr?d-8:w-8,n=Math.max(1,Math.round(L0/S0/1.5)),r=Math.max(2,Math.floor(S0/2*.78));for(let k=0;k<n;k++){const mc=4+L0*(k+.5)/n-.5;const mx=lr?mc:cx,my=lr?cy:mc;for(let i=4;i<w-4;i++)for(let j=4;j<d-4;j++){const m=Math.abs(i-mx)+Math.abs(j-my);if(m<=r)P(i,j,m<=r*.45?b:(m>r-1.2?e:a))}}}
  [[5,5],[w-8,5],[5,d-8],[w-8,d-8]].forEach(([i,j])=>{F(i,j,3,3,a);P(i+1,j+1,e)});break;
 case 'round':ell(0,0,b);ell(0,0,c,1);ell(0,0,a,Math.max(3,Math.round(Math.min(w,d)*.16)));ell(0,0,c,Math.max(4,Math.round(Math.min(w,d)*.16))+1);ell(0,0,b,Math.round(Math.min(w,d)*.36));break;
 case 'beni':{const base='#ebe4d8';F(0,0,w,d,base);const p=8;for(let i=0;i<w;i++)for(let j=2;j<d-2;j++){const u=Math.round(i-cx),v=Math.round(j-cy);if(((u+v)%p+p)%p===0||((u-v)%p+p)%p===0)P(i,j,c)}for(let i=0;i<w;i+=2){P(i,0,base);P(i,1,Dk(base,.1));P(i,d-1,base);P(i,d-2,Dk(base,.1))}break}
 case 'zigzag':{F(0,0,w,d,c);const zz=(by,col)=>{for(let i=0;i<w;i++){const t=Math.abs(((Math.round(i-cx)%6)+6)%6-3);const yy=by-1+t-1;if(yy>=1&&yy<d-1)P(i,yy,col)}};const m=Math.round(cy);for(let k=0;;k++){const off=k*8;if(m-off<2&&m+off>d-3)break;const col=k===0?e:(k%2?a:b);if(m+off<=d-3)zz(m+off,col);if(k&&m-off>=2)zz(m-off,col)}F(0,0,w,1,b);F(0,d-1,w,1,b);break}
 case 'wave':{F(0,0,w,d,c);const m=Math.round(cy);const wv=(by,col)=>{for(let i=0;i<w;i++){const t=[0,0,1,1,1,0,0,-1,-1,-1][((Math.round(i-cx)%10)+10)%10];P(i,by+t,col)}};for(let k=0;;k++){const off=k*5;if(m-off<2&&m+off>d-3)break;const col=k%2?b:a;if(m+off<=d-3)wv(m+off,col);if(k&&m-off>=2)wv(m-off,col)}break}
 case 'dots':{F(0,0,w,d,c);const dc=Lt(c,.3);for(let i=0;i<w-1;i++)for(let j=0;j<d-1;j++){const u=Math.round(i-cx+.5),v=Math.round(j-cy+.5);if(((u%6)+6)%6===0&&((v%6)+6)%6===0&&(((u+v)/6)%2+2)%2===0)F(i,j,2,2,dc)}F(0,d-1,w,1,b);break}
 case 'fringe':{const lr=w>=d;if(lr){F(2,0,w-4,d,c);F(4,0,1,d,cr);F(5,0,1,d,b);F(w-5,0,1,d,cr);F(w-6,0,1,d,b);for(let j=0;j<d;j+=2){F(0,j,2,1,cr);F(w-2,j,2,1,cr)}}else{F(0,2,w,d-4,c);F(0,4,w,1,cr);F(0,5,w,1,b);F(0,d-5,w,1,cr);F(0,d-6,w,1,b);for(let i=0;i<w;i+=2){F(i,0,1,2,cr);F(i,d-2,1,2,cr)}}break}
 case 'grid':F(0,0,w,d,c);for(let i=0;i<w;i++)if(((Math.round(i-cx)%8)+8)%8===0)F(i,0,1,d,a);for(let j=0;j<d;j++)if(((Math.round(j-cy)%8)+8)%8===0)F(0,j,w,1,a);F(0,0,w,1,b);F(0,d-1,w,1,b);F(0,0,1,d,b);F(w-1,0,1,d,b);break;
 default:F(0,0,w,d,c);F(2,2,w-4,d-4,Lt(c,.06));}
};

(function(){
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function toHsl([r,g,b]){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b);let h=0,s=0,l=(M+m)/2;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function toHex(h,s,l){h=((h%360)+360)%360;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return'#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')}
const tw=(h,t,a)=>{const d=((t-h+540)%360)-180;return h+Math.sign(d)*Math.min(Math.abs(d),a)};
const cl=v=>Math.max(0,Math.min(1,v));
function L(c,a=.09){let[h,s,l]=toHsl(hx(c));return toHex(tw(h,55,a*70),cl(s-.02),cl(l+a))}
function D(c,a=.12){let[h,s,l]=toHsl(hx(c));return toHex(tw(h,(h<70||h>300)?15:250,a*60),cl(s*.92),cl(l-a))}

const P0={n:'쿨 모던',wall:'#dfe3e8',wall2:'#e2e0ec',wallL:'#e4e6ea',cap:'#4b4f57',fA:'#b9b2a8',fB:'#c4beb4',fC:'#bdb6ac',tile:'#d6e2e6',red:'#c84b4b',lil:'#9089d6',wood:'#8b7d70',wh:'#f2f3f5',gr:'#5e9a72',sk:'#f0c6a6',hA:'#33333a',hB:'#3d3640',gl:'#c4dcea',tv:'#34353d',met:'#9aa0aa',rug:'#7d8796',pat:'plain'};
const P={...P0,red:'#8f8f93',lil:'#c9c9cd',rug:'#a7a7ab',wood:'#8e8b88'};
window.COH2=function(cv,LY){
 const T=3,TI=2,wh=LY.wh||30,RD=2,dw=wh-18;
 const O=LY.rooms,ox=(p,q)=>p.x<q.x+q.w&&q.x<p.x+p.w,cnt=new Map();
 [...O].sort((p,q)=>p.y-q.y).forEach(r=>cnt.set(r,1+Math.max(0,...O.filter(a=>ox(a,r)&&a.y+a.d<=r.y).map(a=>cnt.get(a)||0))));
 const gm={};O.forEach(r=>gm[r.y]=Math.max(gm[r.y]||0,cnt.get(r)));O.forEach(r=>cnt.set(r,gm[r.y]));
 const rs=O.map(r=>({...r,o:r,y:r.y+dw*cnt.get(r)}));const mb=Math.max(...rs.map(r=>r.y+r.d));
 rs.forEach(r=>{const bl=rs.filter(q=>ox(q,r)&&q.o.y>=r.o.y+r.o.d);r.d=bl.length?Math.min(...bl.map(q=>q.y))-TI-wh-r.y:mb-r.y});
 LY={...LY,doors:LY.doors.map(d=>{if(d.h===20){const u=rs.find(r=>r.x<d.x+d.w&&d.x<r.x+r.w&&r.o.y+r.o.d===d.y);return{...d,y:u.y+u.d,h:TI+wh,k:u.t==='living'?'living':u.t}}
  const c=rs.filter(r=>d.x>=r.x-T&&d.x<=r.x+r.w&&d.y>=r.o.y&&d.y<r.o.y+r.o.d);const k=Math.max(...c.map(r=>cnt.get(r.o)));return{...d,y:d.y+dw*k}})};
 const minx=Math.min(...rs.map(r=>r.x))-T,miny=Math.min(...rs.map(r=>r.y))-wh-T,maxx=Math.max(...rs.map(r=>r.x+r.w))+T,maxy=Math.max(...rs.map(r=>r.y+r.d))+T;
 {const WR={sang:[36,-6,'L'],su:[6,-46,'R'],living:[64,156,'R']};for(const r of rs){const q=WR[r.t];if(!r.glass||!q)continue;const a=r.x+q[0],b=q[1]<0?r.x+r.w+q[1]:r.x+q[1];r.wr=[a,b];const mid=a+((b-a)>>1);
  const d=LY.doors.find(d=>d.k==='balcony'&&d.h===TI+wh&&Math.abs(d.y+d.h-r.y)<=1&&d.x>=r.x&&d.x<r.x+r.w);if(d){const sd=window.BSIDE||q[2];if(sd==='L'){d.x=a;d.w=mid-a;d.sl=1}else{d.x=mid+1;d.w=b-mid-1;d.sl=-1}}}}
 const W=maxx+4,H=maxy+4;cv.width=W;cv.height=H;const g=cv.getContext('2d');
 const R=(x,y,w,h,c,G=g)=>{if(w>0&&h>0){G.fillStyle=c;G.fillRect(x|0,y|0,w|0,h|0)}};
 const lay=document.createElement('canvas');lay.width=W;lay.height=H;const lg=lay.getContext('2d');
 function obj(fn,rim=0){lg.clearRect(0,0,W,H);fn(lg);
  if(rim){const im=lg.getImageData(0,0,W,H),d=im.data,o=new Uint8ClampedArray(d),cache={};
   for(let y=1;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]&&!d[i-W*4+3]){const c='#'+[d[i],d[i+1],d[i+2]].map(v=>v.toString(16).padStart(2,'0')).join('');const v=hx(cache[c]||(cache[c]=L(c,.1)));o[i]=v[0];o[i+1]=v[1];o[i+2]=v[2]}}
   im.data.set(o);lg.putImageData(im,0,0)}g.drawImage(lay,0,0)}
 function box(G,x,y,w,d,h,c,z=0,tp){R(x,y-h-z,w,d,tp||L(c),G);R(x,y+d-h-z,w,h,c,G);if(h>2)R(x,y+d-z-1,w,1,D(c,.06),G);
  }
 const shadow=(x,y,w,d)=>{g.globalAlpha=.16;R(x-1,y+1,w+2,d+1,'#2a2040');g.globalAlpha=1};
 const ell=(G,cx,cy,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const k=Math.round(rx*Math.sqrt(1-(j*j)/(ry*ry+.01)));R(cx-k,cy+j,k*2+1,1,c,G)}};
 const FL={sang:P.fA,su:P.fB,hall:P.fC,living:P.fC,kitchen:P.fC,bath:P.tile,entry:'#a9a49c',balcony:'#b4b1ab'},WL={sang:P.wall,su:P.wall2,hall:P.wallL,living:P.wallL,kitchen:L(P.tile,.02),bath:L(P.tile,.04),entry:P.wallL,balcony:P.wallL};
 const DSET=window.DECOSET&&window.DECO?window.DECOSET:null,PC={};
 const rkey=(k,r)=>k==='balcony'?'balcony_'+((r&&r.side)||'c'):k;
 const pat=(list,i,pi,tag,sc=1)=>{const id=tag+i+'_'+pi+'_'+sc;if(!PC[id]){const c=document.createElement('canvas');c.width=g.canvas.width;c.height=g.canvas.height;DECO.draw(list,i,c.getContext('2d'),0,0,c.width,c.height,pi,undefined,sc);PC[id]=c}return PC[id]};
 const TC={};function tileR(G,i,pi,sc,x,y,w,d,O){x|=0;y|=0;w|=0;d|=0;if(w<=0||d<=0)return;O=O||{x,y,w,d};const it=DECO.FLOOR[i],pp=it.p||[0,0],P=[pp[0]?Math.max(1,Math.round(pp[0]*sc)):0,pp[1]?Math.max(1,Math.round(pp[1]*sc)):0];
  const ng=!!it.ng,off=(len,p)=>{if(!p||p<2)return 0;const G2=ng?0:1;let best=null;for(let n=Math.floor(len/p);n>=0;n--){const r=len-G2-n*p;if(r<2)continue;const a=Math.floor(r/2);if(a<1||a>p-G2)continue;const sc2=Math.abs(a-(p-G2)/2);if(!best||sc2<best[1]-.01||(r%2===0&&best[2]%2&&sc2<=best[1]+1))best=[a,sc2,r]}if(!best)return 0;const a=best[0];return ng?(p-a)%p:(p-1-a+p)%p};const sx=off(O.w|0,P[0]),sy=off(O.d|0,P[1]),M=48;
  const id=i+'_'+pi+'_'+sc+'_'+(O.x|0)+'_'+(O.y|0)+'_'+(O.w|0)+'_'+(O.d|0);let c=TC[id];if(!c){c=document.createElement('canvas');c.width=(O.w|0)+sx+2*M;c.height=(O.d|0)+sy+2*M;
   const pc=Math.max(P[0]||1,1),pr=Math.max(P[1]||1,1),shx=M-Math.ceil(M/pc)*pc,shy=M-Math.ceil(M/pr)*pr;DECO.draw(DECO.FLOOR,i,c.getContext('2d'),0,0,c.width,c.height,pi,undefined,sc);
   if(shx||shy){const c2=document.createElement('canvas');c2.width=c.width;c2.height=c.height;c2.getContext('2d').drawImage(c,shx,shy);c=c2}TC[id]=c}
  G.drawImage(c,M+sx+(x-(O.x|0)),M+sy+(y-(O.y|0)),w,d,x,y,w,d)}
 function floor(x,y,w,d,k,rr){const q=DSET&&DSET[rkey(k,rr)];if(q&&q.floor!=null){const key=rkey(k,rr);const O=(rr&&rr.w&&rr.d)?rr:rs.find(r=>rkey(r.t,r)===key);tileR(g,q.floor,q.fp??-1,q.fs||1,x,y,w,d,O);return}const c=FL[k];R(x,y,w,d,c);
  const grid=(sz,ln)=>{for(let X=x;X<x+w;X++)if(X%sz===0)R(X,y,1,d,ln);for(let Y=y;Y<y+d;Y++)if(Y%sz===0)R(x,Y,w,1,ln)};
  if(k==='entry'){const e=window.ENT||1,c1=FL.entry,ln=D(c1,.08);
   if(e===1){for(let X=x;X<x+w;X++)if(X%8===0)R(X,y,1,d,ln);for(let Y=y;Y<y+d;Y++)if(Y%8===0)R(x,Y,w,1,ln)}
   if(e===2){for(let Y=y;Y<y+d;Y++)for(let X=x;X<x+w;X++)if(((X>>2)+(Y>>2))%2)R(X,Y,1,1,D(c1,.06))}
   if(e===3){for(let Y=y;Y<y+d;Y++){const row=Math.floor(Y/5);if(Y%5===4)R(x,Y,w,1,ln);else for(let X=x;X<x+w;X++)if((X+(row%2)*6)%12===0)R(X,Y,1,1,ln)}}
   if(e===4){R(x,y,w,d,'#c9c6c0');for(let Y=y;Y<y+d;Y++)for(let X=x;X<x+w;X++){const h=(X*73856093^Y*19349663)>>>0;if(h%23===0)R(X,Y,1,1,'#9d9a94');else if(h%31===0)R(X,Y,1,1,'#e6e3de')}}
   if(e===5){R(x,y,w,d,'#8f8d8a');for(let X=x;X<x+w;X++)if(X%10===0)R(X,y,1,d,'#7e7c79');for(let Y=y;Y<y+d;Y++)if(Y%10===0)R(x,Y,w,1,'#7e7c79')}
   if(e===6){for(let Y=y;Y<y+d;Y++)for(let X=x;X<x+w;X++)if((X+Y)%7===0||(X-Y+700)%7===0)R(X,Y,1,1,ln)}
   return}
  if(k==='balcony'){grid(6,D(c,.07));return}
  if(k==='bath'){grid(5,L(c,.06));return}
  const ln=D(c,.06);for(let Y=y;Y<y+d;Y++){if(Y%4===3)R(x,Y,w,1,ln);else{const row=Math.floor(Y/4),off=(row*11)%23;for(let X=x;X<x+w;X++)if((X-off+230)%23===0)R(X,Y,1,1,ln)}}}
 const balNear=(x,w,y)=>rs.filter(b=>b.t==='balcony'&&b.x<x+w&&x<b.x+b.w).sort((a,b)=>Math.abs(a.y+a.d-y)-Math.abs(b.y+b.d-y))[0];
 function wallF(x,y,w,k,glass,wr,rr){const c=WL[k];const q=DSET&&glass!=='out'&&DSET[rkey(k,rr)];if(q&&q.wall!=null)DECO.draw(DECO.WALL,q.wall,g,x,y,w,wh,q.wp??-1);else R(x,y,w,wh,c);
  if(glass==='out'){const fr='#e6e7ea',fd='#cfd1d6',gy=y+3,gh=wh-10,gc='#e4eef3',gl='#c8d2d9',n=Math.max(2,Math.round(w/44)),pw=Math.floor((w-4)/n);R(x+1,gy-1,w-2,gh+2,fr);
   for(let i=0;i<n;i++){const px=x+2+i*pw,ww=pw-2;R(px,gy,ww,gh,gc);for(let k=px+2;k<px+ww-1;k+=4)R(k,gy+3,1,gh-3,gl);R(px,gy+3,ww,1,gl);R(px,gy+gh-3,ww,1,gl);if(i%2)R(px,gy,1,gh,fd)}
   R(x+1,gy+gh+1,w-2,1,fd);R(x,y+wh-3,w,3,D(c,.16));R(x,y+wh-3,w,1,D(c,.1));return}
  if(glass){const fr='#e4e6e9',fd='#cfd2d7',gy=y+3,gh=wh-7,gx=wr?wr[0]:x+6,gw=wr?wr[1]-wr[0]:w-12,mid=gx+(gw>>1);floor(gx,gy-1,gw,gh+2,'balcony',balNear(gx,gw,y));
   const pane=(px,pw,ty,col)=>{R(px,ty,pw,1,col);R(px,gy+gh,pw,1,col);R(px,ty,1,gy+gh-ty,col);R(px+pw-1,ty,1,gy+gh-ty,col)};
   if(window.NODOOR){floor(gx,y-TI,gw,wh+TI,'balcony',balNear(gx,gw,y));const o0=y-TI,o1=y+wh,m=gx+(gw>>1),op=window.BST==='open',sh=op?Math.round((gw>>1)*.45):0;
   const sash=(sx,sw,top,bot,col)=>{R(sx,top,sw,2,col);R(sx,bot-1,sw,2,col);R(sx,top,2,bot-top+1,col);R(sx+sw-2,top,2,bot-top+1,col)};
   R(gx,o1-1,gw,1,'#c3c6cb');R(gx,o1,gw,1,'#d9dbdf');
   const ax=gx+sh,aw=m-gx+2,bx=m-1,bw=gx+gw-m+1;
   R(bx,o0,bw,1,'#b7bbc1');sash(bx,bw,o0+1,o1-2,'#e6e8eb');R(bx+2,o1-4,bw-4,1,'#e6e8eb');R(bx+2,o1-5,bw-4,1,'#b7bbc1');
   R(ax,o0+1,aw,1,'#b7bbc1');sash(ax,aw,o0+2,o1,'#f3f4f6');R(ax+2,o1-2,aw-4,1,'#f3f4f6');R(ax+2,o1-3,aw-4,1,'#b7bbc1');return}if(!window.NODOOR){pane(gx,mid-gx+2,gy-1,fd);pane(mid-1,gx+gw-mid+1,gy,fr);}R(x,y+wh-3,w,3,D(c,.16));R(x,y+wh-3,w,1,D(c,.1));return}if((!q||q.wall==null)&&(k==='kitchen'||k==='bath')){for(let i=1;i<w;i+=4)for(let j=1;j<wh-4;j+=4)R(x+i,y+j,Math.min(3,w-i),3,L(c,.03))}R(x,y+wh-3,w,3,D(c,.16));R(x,y+wh-3,w,1,D(c,.1))}
 function win(x,y,w){const h=wh-7;R(x-1,y,w+2,h+2,P.wh);R(x,y+1,w,h,P.gl);R(x+(w>>1),y+1,1,h,P.wh);R(x,y+(h>>1)+1,w,1,P.wh);R(x+1,y+2,2,1,L(P.gl,.1));R(x+1,y+3,1,1,L(P.gl,.1));R(x-2,y+h+2,w+4,2,P.wh)}
 // 집 틀
 R(minx,miny,maxx-minx,maxy-miny,P.cap);
 for(const r of rs){wallF(r.x,r.y-wh,r.w,r.t,r.glass?(r.t==='balcony'?'out':1):0,r.wr,r);floor(r.x,r.y,r.w,r.d,r.t,r);if(r.y-wh-T===miny&&!/bath|entry/.test(r.t)&&!r.glass)win(r.x+(r.w>>1)-10+(r.wx||0),r.y-wh+3,20);
  if(r.t==='entry'){if(r.fd==='b'){const dx=r.x+(r.w>>1)-9;R(dx,r.y+r.d,18,T,D(P.wood,.05));R(dx+1,r.y+r.d,16,2,L(P.wood,.1))}else{const dx=r.x+(r.w>>1)-8,dy=r.y-wh;R(dx-1,dy+1,18,wh-3,P.wh);R(dx,dy+2,16,wh-4,P.wood);R(dx+1,dy+3,14,1,L(P.wood,.1));R(dx+12,dy+9,2,2,P.met)}R(r.x,r.y+(r.fd==='b'?r.d-6:0),r.w,1,D(FL.entry,.12))}}
 for(const dr of LY.doors){if(window.NODOOR&&dr.k==='balcony'&&dr.h>=20)continue;if(window.BOPEN2&&dr.k==='balcony'&&dr.h>=20){const fr='#e4e6e9',top=dr.y+TI,gy=top+3,gh=wh-7;floor(dr.x-1,dr.y,dr.w+2,dr.h,'balcony',balNear(dr.x,dr.w,dr.y));const sl=dr.sl||1,px=sl>0?dr.x+dr.w-1:dr.x-dr.w+1,pw=dr.w+1,mc=sl>0?'#cfd2d7':fr,ty=sl>0?gy-2:gy+1;R(px,ty,pw,1,mc);R(px,gy+gh,pw,1,mc);R(px,ty,1,gy+gh-ty,mc);R(px+pw-1,ty,1,gy+gh-ty,mc);R(dr.x,dr.y+dr.h-2,dr.w,1,'#c3c6cb');continue}
  if(window.BCLOSED&&dr.k==='balcony'&&dr.h>=20)continue;floor(dr.x,dr.y,dr.w,dr.h,dr.k);if(dr.h>=20){if(dr.k==='balcony'){const fr='#e4e6e9',py=dr.y+TI+2,ph=dr.h-TI-6,pw=dr.w,px=dr.x+dr.w;R(px,py,pw,1,fr);R(px,py+ph,pw,1,fr);R(px+pw-1,py,1,ph,fr);R(px+1,py,1,ph,fr);R(dr.x,dr.y+dr.h-1,dr.w,1,'#c3c6cb')}}}
 if(DSET)for(const d of LY.doors){if(d.k==='balcony'||d.h<20||d.w<10)continue;const r=rs.find(r=>d.x>=r.x&&d.x+d.w<=r.x+r.w&&Math.abs(d.y+d.h-r.y)<=1);if(!r)continue;const q=DSET[rkey(r.t,r)];if(q&&q.door!=null)DECO.draw(DECO.DOOR,q.door,g,d.x+1,d.y+TI+3,d.w-2,d.h-TI-3,q.dp??-1)}
 // 문 디자인 (방문·욕실문·현관 가림막)
 const DS=window.DS||1,ND=window.NODOOR;
 const DV=[null,
  {rd:'#a08a74',bd:'#eeeff1',bw:'frost',en:'noren'},
  {rd:'#e9eaec',bd:'#a08a74',bw:'',en:'glass'},
  {rd:'#9a9ca1',bd:'#e9eaec',bw:'louver',en:'slat'},
  {rd:'#e9eaec',bd:'#a3a5aa',bw:'',en:'curtain',rw:1},
  {rd:'#8f7a66',bd:'#eeeff1',bw:'vglass',en:'louverp'},
  {rd:'#d6d7da',bd:'#8f7a66',bw:'frost',en:'acryl'}][DS];
 const bathR=rs.find(r=>r.t==='bath'),entR=rs.find(r=>r.t==='entry');
 const onTop=(r,d)=>r&&d.w>2&&d.x>=r.x&&d.x+d.w<=r.x+r.w&&Math.abs(d.y+d.h-r.y)<=1;
 const sideDoorsLater=[];
 for(const d of LY.doors){
  if(ND){}else if(onTop(bathR,d)){const x=d.x+1,y=d.y+TI,w=d.w-2,h=d.h-TI,c=DV.bd;R(x,y,w,h,c);R(x,y,w,1,L(c,.08));R(x,y,1,h,L(c,.05));R(x+w-1,y,1,h,D(c,.08));
   if(DV.bw==='frost'){R(x+3,y+3,w-6,8,'#dfe6ea');R(x+3,y+3,w-6,1,'#f4f7f8')}
   if(DV.bw==='louver'){for(let j=y+3;j<y+h-4;j+=3)R(x+3,j,w-6,1,D(c,.12))}
   if(DV.bw==='vglass'){R(x+w-7,y+3,3,h-8,'#dfe6ea')}
   R(x+3,y+(h>>1)+1,2,2,'#7d8087')}
  if(!ND&&onTop(entR,d)){const x=d.x,y=d.y+TI,w=d.w,h=d.h-TI;
   if(DV.en==='noren'){const c='#c9c9cd';for(let i=0;i<w;i+=6){R(x+i,y,5,Math.round(h*.6),c);R(x+i,y,5,1,L(c,.1));R(x+i+4,y+1,1,Math.round(h*.6)-1,D(c,.06))}R(x,y,w,1,'#8e8b88')}
   if(DV.en==='glass'){R(x,y,Math.round(w*.6),h,'#d9e1e5');R(x,y,Math.round(w*.6),1,'#f2f5f6');R(x+Math.round(w*.6)-1,y,1,h,'#b8c0c5');R(x,y,1,h,'#b8c0c5')}
   if(DV.en==='slat'){for(let i=0;i<Math.round(w*.65);i+=3)R(x+i,y,2,h,'#a08a74');R(x,y,Math.round(w*.65),1,'#b49c84')}
   if(DV.en==='curtain'){const cw=Math.round(w*.55);R(x,y,cw,h,'#cfcfd3');for(let i=1;i<cw;i+=3)R(x+i,y+1,1,h-1,'#bdbdc2');R(x,y,w,1,'#8e8b88')}
   if(DV.en==='louverp'){const cw=Math.round(w*.6);R(x,y,cw,h,'#dedfe2');for(let j=y+2;j<y+h;j+=3)R(x+1,j,cw-2,1,'#c3c5c9');R(x+cw-1,y,1,h,'#b2b4b9')}
   if(DV.en==='acryl'){const cw=Math.round(w*.6);R(x,y,cw,h,'#e6ecef');R(x,y,cw,1,'#8e8b88');R(x,y,1,h,'#8e8b88');R(x+cw-1,y,1,h,'#8e8b88');R(x,y+h-1,cw,1,'#8e8b88')}}
  if(d.w===TI&&d.k==='living'&&d.h<30)sideDoorsLater.push(d)}
 // 세로 내부벽: 위에서 본 윗면(진한색) + 끝 옆면(연한색, 벽 높이만큼)
 {const sc=L(P.cap,.14),cols={};
  for(const r of rs)for(const q of rs){if(q.x!==r.x+r.w+TI)continue;const a=Math.max(r.y,q.y),b=Math.min(r.y+r.d,q.y+q.d);if(b<=a)continue;(cols[q.x-TI]=cols[q.x-TI]||[]).push([a,b,r.t])}
  for(const k in cols){const x=+k,iv=cols[k].sort((u,v)=>u[0]-v[0]);const m=[];for(const v of iv){const l=m[m.length-1];if(l&&v[0]-l[1]<=TI+wh+1){l[1]=Math.max(l[1],v[1])}else m.push([v[0],v[1],v[2]])}
   const ds=LY.doors.filter(d=>d.w===TI&&d.x===x).sort((u,v)=>u.y-v.y);
   for(const [a,b,t] of m){let segs=[[a-TI,b,false]];for(const d of ds){const n=[];for(const [s0,e0,c] of segs){if(d.y>=e0||d.y+d.h<=s0){n.push([s0,e0,c]);continue}if(d.y>s0)n.push([s0,d.y,c]);if(d.y+d.h<e0)n.push([d.y+d.h,e0,true])}segs=n}
    const HB=Math.max(...rs.map(r=>r.y+r.d));for(const [s0,e0,clip] of segs){const top=clip?s0:s0-wh;const ce=e0>=HB-1?e0:e0-wh;if(ce>top)R(x,top,TI,ce-top,P.cap);const st=Math.max(ce,top);if(e0>st)R(x,st,TI,e0-st,sc)}}}}
 // 가구
 const items=[];const add=(x,y,w,d,fn,sh=1)=>items.push({y:y+d,fn,sh:sh?[x,y,w,d]:null,fp:[x,y,w,d],st:(new Error).stack.split('\n')[2]});const flat=[];
 const F={
  bed(x,y,c,head){add(x,y,26,40,G=>{box(G,x,y,26,40,4,P.wood);box(G,x+1,y+3,24,36,4,P.wh,4);box(G,x,y-2,26,4,13,head||P.wood);box(G,x+4,y+4,18,7,3,P.wh,8);box(G,x+1,y+15,24,24,2,c,8);R(x+1,y+15-10,24,1,L(c,.15),G)})},
  tv(x,y){add(x,y,26,8,G=>{box(G,x,y,26,8,8,P.wood);R(x+3,y+8-5,8,3,D(P.wood,.1),G);R(x+15,y+8-5,8,3,D(P.wood,.1),G);box(G,x+3,y+2,20,3,12,P.tv,8);R(x+5,y+5-8-10,16,8,L(P.tv,.12),G)})},
  bag(x,y){add(x,y,14,9,G=>{box(G,x,y,14,9,2,P.met);box(G,x+2,y+1,10,7,19,P.red,4);R(x+2,y+8-23+3,10,2,P.wh,G);R(x+2,y+8-23+13,10,2,P.wh,G);R(x+6,y+1-23-9,2,8,P.met,G);R(x+4,y+1-23-10,6,2,D(P.met,.1),G)})},
  dumb(x,y){add(x,y,12,5,G=>{box(G,x,y+1,12,3,2,P.met);box(G,x,y,3,5,4,P.tv);box(G,x+9,y,3,5,4,P.tv)})},
  pile(x,y){add(x,y,16,9,G=>{ell(G,x+8,y+5,8,3,D(P.red,.05));ell(G,x+5,y+4,4,2,P.met);ell(G,x+11,y+3,3,2,P.tv)},0)},
  rug(x,y,w,d,c){flat.push(()=>obj(G=>{R(x,y,w,d,c,G);R(x+2,y+2,w-4,d-4,L(c,.06),G)},0))},
  rugR(x,y,w,d,c){flat.push(()=>obj(G=>{R(x+3,y,w-6,d,c,G);R(x,y+3,w,d-6,c,G);R(x+4,y+4,w-8,d-8,L(c,.08),G)},0))},
  runner(x,y,w,d){flat.push(()=>obj(G=>{R(x,y,w,d,D(P.rug,.05),G);R(x+2,y+2,w-4,d-4,P.rug,G);if(d>w)for(let j=y+4;j<y+d-3;j+=6)R(x+4,j,w-8,1,L(P.rug,.08),G);else for(let i=x+4;i<x+w-3;i+=6)R(i,y+4,1,d-8,L(P.rug,.08),G)},0))},
  desk(x,y){add(x,y,26,10,G=>{box(G,x,y,2,10,8,P.wh);box(G,x+24,y,2,10,8,P.wh);box(G,x,y,26,10,2,P.wh,8);box(G,x+6,y+2,12,5,1,P.met,10);box(G,x+6,y+1,12,1,8,P.tv,11);R(x+7,y+2-11-7,10,6,P.gl,G);box(G,x+21,y+2,3,3,7,P.lil,10);box(G,x+19,y+1,6,4,2,L(P.lil,.15),17)})},
  chair(x,y,c){add(x,y,9,8,G=>{box(G,x,y,9,8,5,c);box(G,x,y+6,9,2,11,D(c,.04))})},
  shelf(x,y){add(x,y,17,6,G=>{box(G,x,y,17,6,24,P.wood);const bc=['#c9c9cd','#8f8f93','#6f6f74','#e4e4e6','#a7a7ab'];for(let r=0;r<3;r++){R(x+1,y+6-24+1+r*8,15,7,D(P.wood,.15),G);for(let i=0;i<5;i++)R(x+2+i*3,y+6-24+2+r*8,2,6,bc[(i+r)%5],G)}})},
  plant(x,y,big){if(window.NOPLANT!==false)return;const s=big?1:0;add(x,y,7+s*2,6+s,G=>{box(G,x,y,7+s*2,6+s,6+s*2,'#d8d6d3');ell(G,x+3+s,y-8-s*3,5+s*2,4+s*2,P.gr);ell(G,x+2,y-11-s*3,3,3,L(P.gr,.1))})},
  console(x,y,w){add(x,y,w,6,G=>{box(G,x,y,w,6,9,P.wood);ell(G,x+4,y-12,3,3,P.gr);box(G,x+2,y+1,4,3,3,P.wh,9)})},
  counter(x,y,w){add(x,y,w,10,G=>{box(G,x,y,w,10,12,P.wh,0,L(P.wood,.1));for(let i=3;i+12<=w;i+=16)R(x+i,y+10-12+3,13,6,D(P.wh,.06),G);box(G,x+w-16,y+2,10,6,1,P.met,12);box(G,x+5,y+2,8,5,1,P.tv,12)})},
  fridge(x,y){add(x,y,14,10,G=>{box(G,x,y,14,10,26,P.wh);R(x,y+10-15,14,1,D(P.wh,.12),G);R(x+10,y+10-24,1,5,P.met,G);R(x+10,y+10-12,1,7,P.met,G)})},
  table(x,y){add(x,y,26,14,G=>{box(G,x,y,26,14,9,P.wood);box(G,x+3,y+2,6,4,6,P.wh,9);ell(G,x+17,y+5-9,3,1,P.wh)});F.stool(x+4,y-8);F.stool(x+14,y+12)},
  stool(x,y){add(x,y,8,6,G=>{box(G,x,y,8,6,6,L(P.wood,.08))})},
  sofa(x,y,w){add(x,y,w,18,G=>{const s=P.lil;box(G,x,y,w,14,6,s);box(G,x,y+12,w,6,13,D(s,.04));box(G,x-3,y+1,5,17,10,D(s,.08));box(G,x+w-2,y+1,5,17,10,D(s,.08));box(G,x+5,y+3,9,6,4,P.red,6);box(G,x+w-14,y+3,9,6,4,P.wh,6)})},
  ctable(x,y){add(x,y,24,9,G=>{box(G,x,y,24,9,5,P.wood);box(G,x+4,y+2,4,3,3,P.wh,5);box(G,x+15,y+3,5,3,1,P.red,5)})},
  tvL(x,y,w){add(x,y,w,8,G=>{box(G,x,y,w,8,7,P.wood);box(G,x+6,y+2,w-12,3,14,P.tv,7);R(x+8,y+5-7-12,w-16,9,L(P.tv,.12),G)})},
  shoes(x,y,w){add(x,y,w,7,G=>{box(G,x,y,w,7,9,P.wood);for(let i=3;i+8<=w;i+=10)R(x+i,y+7-9+3,8,1,D(P.wood,.12),G);box(G,x+3,y+2,4,3,2,P.red,9);box(G,x+9,y+2,4,3,2,P.tv,9)})},
  umb(x,y){add(x,y,5,5,G=>{box(G,x,y,5,5,6,P.met);R(x+1,y-12,1,7,P.red,G);R(x+3,y-10,1,6,P.lil,G)})},
  washer(x,y){add(x,y,16,13,G=>{box(G,x,y,16,13,17,P.wh);R(x+3,y+13-17+3,10,10,D(P.wh,.08),G);R(x+5,y+13-17+5,6,6,L(P.gl,.0),G);R(x+3,y-17+1,10,2,P.met,G)})},
  rack(x,y,w){add(x,y,w,12,G=>{box(G,x,y+11,2,1,12,P.met);box(G,x+w-2,y+11,2,1,12,P.met);R(x,y+12-12,w,1,P.met,G);R(x,y+8-12,w,1,P.met,G);const cs=[P.wh,P.red,P.lil,P.rug];for(let i=3,k=0;i+6<w;i+=8,k++)R(x+i,y+1-12,6,7+(k%2)*2,cs[k%4],G)})},
  sofaV(x,y,len,left){add(x,y,18,len,G=>{const s2=P.lil;const ax=left?x+5:x;box(G,x,y,18,len,6,s2);box(G,left?x:x+13,y,5,len,14,D(s2,.04));box(G,ax,y,13,4,10,D(s2,.08));box(G,left?x+6:x+4,y+9,7,8,3,P.red,6);box(G,left?x+6:x+4,y+len-17,7,8,3,P.wh,6);box(G,ax,y+len-4,13,4,10,D(s2,.08))})},
  tvV(x,y,len,left){add(x,y,10,len,G=>{box(G,x,y,10,len,7,P.wood);box(G,left?x+1:x+5,y+3,4,len-6,11,P.tv,7);R(left?x+4:x+5,y+3-18,1,len-6,L(P.gl,0),G)})},
  counterV(x,y,len){add(x,y,13,len,G=>{box(G,x,y,13,len,12,P.wh,0,L(P.wood,.1));box(G,x+2,y+4,9,8,1,P.met,12);box(G,x+2,y+len-14,9,9,1,P.tv,12);R(x+4,y+6-13,5,1,L(P.gl,.1),G)})},
  island(x,y,w){add(x,y,w,10,G=>{box(G,x,y,w,10,11,P.wh,0,L(P.wood,.1));R(x+3,y+10-11+3,w-6,6,D(P.wh,.06),G)});for(let i=x+4;i+8<=x+w;i+=14)F.stool(i,y+12)},
  dtable(x,y){add(x,y,28,14,G=>{box(G,x,y,28,14,9,P.wood);box(G,x+4,y+3,5,4,3,P.wh,9);ell(G,x+19,y+6-9,3,1,P.wh)});F.stool(x+4,y-8);F.stool(x+16,y-8);F.stool(x+4,y+16);F.stool(x+16,y+16)},
  pcdesk(x,y){add(x,y,32,11,G=>{box(G,x,y,2,11,9,P.wood);box(G,x+30,y,2,11,9,P.wood);box(G,x,y,32,11,2,P.wood,9);box(G,x+8,y+2,16,3,1,P.met,11);box(G,x+9,y+1,14,2,10,P.tv,12);R(x+10,y+1-22+1,12,7,L(P.gl,-.05),G);box(G,x+10,y+7,12,3,1,'#e4e4e6',11);box(G,x+25,y+6,4,3,1,'#e4e4e6',11)});add(x+33,y+2,7,10,G=>{box(G,x+33,y+2,7,10,15,P.tv);R(x+38,y+12-15+3,1,1,L(P.gl,.1),G)});F.chair(x+11,y+9,P.red)},
  ac(x,y){add(x,y,18,9,G=>{box(G,x,y,18,9,12,'#e2e2e4');const cx=x+7,cy=y+9-12+5;ell(G,cx,cy,4,4,'#a9abb0');ell(G,cx,cy,3,3,'#c4c6ca');R(cx-3,cy,7,1,'#a9abb0',G);R(cx,cy-3,1,7,'#a9abb0',G);for(let j=0;j<6;j+=2)R(x+13,y+9-12+2+j,3,1,'#b8babe',G)})},
  tub(x,y){add(x,y,30,20,G=>{box(G,x,y,30,20,10,P.wh);R(x+3,y+3-10,24,14,L(P.gl,.06),G);R(x+3,y+3-10,24,2,D(P.wh,.1),G);box(G,x+25,y,3,3,4,P.met,10)})},
  toilet(x,y){add(x,y,10,13,G=>{box(G,x+1,y,8,4,11,P.wh);box(G,x,y+4,10,9,5,P.wh);R(x+2,y+5-5,6,5,D(P.wh,.12),G)})},
  sink(x,y){add(x,y,12,8,G=>{box(G,x,y,12,8,10,P.wh);R(x+2,y+2-10,8,4,L(P.gl,.06),G);R(x+5,y-11,2,2,P.met,G)})},
 };
 const furn={
  sang(r){const{x,y,w,d}=r;F.bed(x+3,y+2,P.red);F.pcdesk(x+w-46,y+1);F.bag(x+w-26,y+62);F.rug(x+34,y+Math.min(30,d-30),Math.min(40,w-50),24,P.rug);F.dumb(x+36,y+d-10);F.pile(x+w-24,y+d-14);if(d>120){F.rug(x+8,y+d-56,40,30,L(P.red,.18));F.dumb(x+w-30,y+d-40);F.plant(x+4,y+d-70,1)}if(w>220){F.dumb(x+w-70,y+20);F.rug(x+w-120,y+14,40,30,L(P.red,.18))}},
  su(r){const{x,y,w,d}=r;F.bed(x+w-29,y+2,P.lil,L(P.lil,.12));F.desk(x+3,y+1);F.chair(x+11,y+16,P.lil);F.shelf(x+32,y);F.rugR(x+28,y+Math.min(32,d-30),Math.min(40,w-62),24,L(P.rug,.06));if(d>120){F.shelf(x+3,y+d-40);F.plant(x+w-12,y+d-30,1);F.rugR(x+30,y+d-60,44,30,L(P.rug,.1))}if(w>220){F.plant(x+w-46,y+3,1);F.desk(x+w-90,y+1)}},
  hall(r){const{x,y,w,d}=r;if(d>w)F.runner(x+5,y+12,w-10,d-24);else F.runner(x+12,y+5,w-24,d-10);if(w>=40&&d>=30)F.console(x+w-20,y+1,16)},
  ldk(r){const{x,y,w,d}=r;if(r.wide){const hw=w>>1,v=r.lv||1,kit=()=>{F.counterV(x+w-15,y+2,44);F.fridge(x+w-16,y+48)};
    if(v===1){F.fridge(x+2,y+1);F.counter(x+18,y+1,44);F.dtable(x+30,y+40);F.rug(x+w-64,y+10,50,46,L(P.rug,.1));F.sofaV(x+w-62,y+12,42,true);F.ctable(x+w-40,y+28);F.tvV(x+w-12,y+12,42,false)}
    if(v===2){F.counterV(x+2,y+2,44);F.fridge(x+2,y+48);F.dtable(x+34,y+26);F.tvL(x+w-60,y+1,44);F.rug(x+w-68,y+16,64,30,L(P.rug,.1));F.ctable(x+w-52,y+22);F.sofa(x+w-62,y+38,48);F.plant(x+w-12,y+2,1)}
    if(v===3){F.tvL(x+14,y+1,44);F.rug(x+8,y+16,64,30,L(P.rug,.1));F.ctable(x+24,y+22);F.sofa(x+12,y+38,48);F.plant(x+2,y+2,1);kit();F.island(x+w-70,y+26,46)}
    if(v===4){F.rug(x+20,y+8,40,44,L(P.rug,.1));F.sofaV(x+3,y+8,42,true);F.ctable(x+28,y+22);F.tvV(x+62,y+10,38,false);kit();F.dtable(x+hw+12,y+26)}
    if(v===5){F.tvL(x+14,y+1,44);F.rug(x+8,y+16,64,30,L(P.rug,.1));F.ctable(x+24,y+22);F.sofa(x+12,y+38,48);add(x+100,y+40,52,10,G=>{box(G,x+100,y+40,52,10,12,P.wh,0,L(P.wood,.1));box(G,x+108,y+42,10,6,1,P.met,12);box(G,x+130,y+42,12,6,1,P.tv,12)});F.fridge(x+w-16,y+2);F.counterV(x+w-15,y+14,30);F.dtable(x+112,y+12)}
    if(v===6){F.tvL(x+18,y+1,52);F.rug(x+8,y+16,76,34,L(P.rug,.1));F.ctable(x+30,y+24);F.sofa(x+10,y+40,50);F.sofaV(x+60,y+24,28,false);F.plant(x+2,y+2,1);kit();add(x+104,y+18,24,14,G=>{box(G,x+104,y+18,24,14,9,P.wood)});F.stool(x+107,y+34);F.stool(x+117,y+34)}
    return}
   const kr=r.kx==='r';
   F.rug(x+18,y+12,w-36,44,L(P.rug,.1));F.sofaV(kr?x+3:x+w-21,y+12,40,kr);F.tvV(kr?x+w-12:x+2,y+14,36,!kr);F.ctable(x+(w>>1)-12,y+28);
   F.plant(kr?x+w-12:x+4,y+2,1);
   const dy=y+d-54;if(r.isl){F.island(x+(w>>1)-22,dy+16,44)}else F.dtable(x+(w>>1)-14,dy+10);
   const cx=kr?x+w-15:x+2;F.counterV(cx,y+d-34,32);F.fridge(kr?x+w-16:x+2,y+d-48)},
  living(r){if(r.ldk)return furn.ldk(r);const{x,y,w,d}=r;let tx=x+(w>>1)-20;if(r.kit){const cw=Math.min(48,(w*.42)|0);F.counter(x,y,cw);F.fridge(x+cw+2,y);tx=Math.max(x+cw+20,x+w-44);F.table(x+6,y+d-24)}
   const tw=Math.min(40,x+w-tx-4);F.tvL(tx,y,tw);const sw=Math.min(46,w-14);const sx=Math.min(Math.max(tx+(tw>>1)-(sw>>1),x+4),x+w-sw-4);F.rug(sx-4,y+16,sw+8,Math.min(26,d-22),L(P.rug,.1));F.ctable(sx+((sw-24)>>1),y+18);F.sofa(sx,y+Math.min(34,d-20),sw);F.plant(x+w-12,y+2,1)},
  kitchen(r){const{x,y,w,d}=r;F.counter(x,y,Math.min(60,w-20));F.fridge(x+Math.min(62,w-16),y);F.table(x+(w>>1)-13,y+(d>>1))},
  entry(r){const{x,y,w,d}=r;F.shoes(x+2,y+(r.fd==='b'?1:12),Math.min(r.fd==='b'?12:26,w-6));F.rug(x+(w>>1)-9,r.fd==='b'?y+d-12:y+3,18,8,P.red);F.umb(x+w-8,y+(r.fd==='b'?2:14))},
  balcony(r){const{x,y,w,d}=r;flat.push(()=>obj(G=>{const dx=r.side==='b'?x+w-9:x+3;R(dx,y+d-6,6,4,'#8c8e93',G);R(dx+1,y+d-5,1,2,'#6c6e73',G);R(dx+3,y+d-5,1,2,'#6c6e73',G)},0));if(r.side){const a=r.side==='a';F.chair(a?x+14:x+w-40,y+4,a?P.red:P.lil);if(a)F.ac(x+w-60,y+2);F.stool(a?x+26:x+w-28,y+6);F.plant(a?x+w-40:x+14,y+3);F.plant(a?x+w-30:x+24,y+4);return}F.washer(x+14,y+2);flat.push(()=>obj(G=>{const fy=y-7;R(x+34,fy,2,4,P.met,G);R(x+32,fy,6,1,P.met,G);R(x+31,fy-1,2,2,'#c8504a',G);R(x+37,fy-1,2,2,'#4a7ac8',G)},0));if(w>60)F.rack(x+44,y+3,22);for(let i=x+w-24;i>x+w-54&&i>x+110;i-=10)F.plant(i,y+3+(i%2))},
  bath(r){const{x,y,w,d}=r;F.toilet(x+3,y+2);F.sink(x+17,y+2);F.tub(x+w-32,y+2);F.rug(x+w-30,y+Math.min(28,d-14),20,10,P.lil)}};
 if(window.CAT&&window.NEWF){const C=CAT.C;
  const fp=(k,r=0)=>{const q=CAT.rot(C[k],r);return[q.W,q.D]};
  const PL=window.__PL=[];const put=(k,x,y,r=0,pi=-1)=>{PL.push({k,x,y,r,z:0});const[w,d]=fp(k,r);add(x,y,w,d,G=>CAT.draw(G,C[k],r,x,y,false,pi));return{x,y,w,d,top:Math.max(...CAT.rot(C[k],r).bs.map(b=>b.z+b.h))}};
  const on=(base,k,dx,dy,r=0)=>{const[w,d]=fp(k,r);const x=base.x+dx,y=base.y+dy,z=base.top;PL.push({k,x,y,r,z,sy:base.y+base.d+.01+dy*.001});items.push({y:base.y+base.d+.01+dy*.001,fn:G=>CAT.draw(G,C[k],r,x,y-z,false),sh:null,fp:[x,y,w,d]})};
  const mz=k=>{let z=0,a=0;for(const b of C[k].bs){if(b.c==='#eeebe6'||b.c==='#f2f3f5'||b.mt===null&&b.w*b.d>a&&b.w>=20){if(b.w*b.d>a){a=b.w*b.d;z=b.z+b.h}}}return z};
  const onZ=(bx,by,bd,k,x,y,z,r=0)=>{const[w,d]=fp(k,r);PL.push({k,x,y,r,z,sy:by+bd+.02+y*.0001});items.push({y:by+bd+.02+y*.0001,fn:G=>CAT.draw(G,C[k],r,x,y-z,false),sh:null,fp:[x,y,w,d]})};
  const bedset=(bk,x,y,dv,pl,pl2)=>{const B=put(bk,x,y);const z=mz(bk),[bw,bd]=fp(bk);onZ(x,y,bd,dv,x+((bw-24)>>1),y+bd-29,z);onZ(x,y,bd+.01,pl,x+((bw>>1)-9),y+5,z);onZ(x,y,bd+.01,pl2||pl,x+(bw>>1)+1,y+5,z)};
  const curt=(r,k)=>{if(!r.wr)return;const[a,b]=r.wr;const[w]=fp(k);put(k,a,r.y);put(C[k+'r']?k+'r':k,b-w,r.y)};
  const NF={
   sang(r){const{x,y,w,d}=r;bedset('bed',x+4,y+2,'duvet2','pillow5');curt(r,'curtain');const dk=put('pcdesk',x+w-14,y+40,1);on(dk,'monitor',6,7,1);on(dk,'keyboard',1,9,1);on(dk,'mouse',1,23,1);put('chair',x+w-27,y+49,3);put('shelf',x+w-8,y+80,1);F.rug(x+38,y+70,44,30,L(P.rug,.06));put('bag',x+6,y+60);put('dumb',x+40,y+d-12)},
   su(r){const{x,y,w,d}=r;bedset('bed5',x+w-32,y+2,'duvet8','pillow7');curt(r,'curtain6');put('shelf10',x+w-42,y+2);const dk=put('desk',x+2,y+40,3);on(dk,'laptop',1,8,3);on(dk,'lamp',2,19,3);put('chair3',x+16,y+48,1);put('shelf4',x+2,y+80,3);F.rug(x+40,y+70,44,30,L(P.rug,.1))},
   ldk(r){const{x,y,w,d}=r;curt(r,'curtain2');put('fridge',x+2,y+1);put('counter',x+21,y+1);put('dtable',x+20,y+42);put('chair3',x+23,y+32);put('chair3',x+37,y+32);put('chair3',x+23,y+59,2);put('chair3',x+37,y+59,2);
    const tv=put('tvstand',x+w-65,y+1);on(tv,'tvset',2,1);F.rug(x+w-89,y+24,56,40,L(P.rug,.1));put('ctable',x+w-73,y+38);put('sofa',x+w-83,y+64,2)},
   hall(r){},living(r){NF.ldk(r)},
   entry(r){const{x,y,w,d}=r;put('shoes',x+2,y+1);put('umb',x+w-9,y+2)},
   bath(r){const{x,y,w,d}=r;put('toilet',x+4,y+1);put('sink',x+18,y+1);put('tub',x+w-32,y+1)},
   balcony(r){const{x,y,w,d}=r;if(r.side==='a'){put('ac',x+w-22,y+1);put('stool',x+10,y+6)}else if(r.side==='b'){put('chair9',x+w-24,y+4)}else{put('washer',x+12,y+1);put('rack',x+34,y+3)}}};
  const rug0=F.rug;F.rug=(x,y,w,d,c)=>{PL.push({k:'_rug',x,y,w,d,c,r:0,z:0});rug0(x,y,w,d,c)};
  if(window.PLACED){F.rug=rug0;for(const it of window.PLACED){if(it.k==='_plat'){flat.push(()=>obj(G=>{tileR(G,it.f??3,it.fp??-1,it.fs||1,it.x,it.y,it.w,it.d);G.fillStyle='rgba(40,32,56,.16)';G.fillRect(it.x,it.y,it.w,1);G.fillRect(it.x,it.y+it.d-1,it.w,1);G.fillRect(it.x,it.y,1,it.d);G.fillRect(it.x+it.w-1,it.y,1,it.d)},0));continue}if(it.k==='_rug'){if(it.rs){const q=it;flat.push(()=>obj(G=>RUGPAT(G,q.x,q.y,q.w,q.d,q.c,q.rs),0))}else rug0(it.x,it.y,it.w,it.d,it.c);continue}if(!C[it.k])continue;const[w,d]=fp(it.k,it.r||0),pi=it.pi??-1;if(it.z>0)items.push({y:it.sy,fn:G=>CAT.draw(G,C[it.k],it.r||0,it.x,it.y-it.z,false,pi),sh:null,fp:[it.x,it.y,w,d]});else add(it.x,it.y,w,d,G=>CAT.draw(G,C[it.k],it.r||0,it.x,it.y,false,pi))}
    // 커튼 봉: 같은 벽에 나란히 걸린 커튼끼리 봉 하나로 잇기 (커튼 높이 맨 위 칸)
    const cur=window.PLACED.filter(it=>/^curtain[1-6]?r?$/.test(it.k)&&!(it.r||0)&&!it.z).sort((a,b)=>a.y-b.y||a.x-b.x),used=new Set();
    for(const a of cur){if(used.has(a))continue;const roomOf=it=>rs.find(r=>it.x>=r.x&&it.x<r.x+r.w&&it.y>=r.y-4&&it.y<r.y+r.d),ra=roomOf(a);const grp=cur.filter(b=>!used.has(b)&&b.y===a.y&&roomOf(b)===ra);if(grp.length<2)continue;grp.forEach(b=>used.add(b));
     const x0=Math.min(...grp.map(b=>b.x))-1,x1=Math.max(...grp.map(b=>b.x+fp(b.k,0)[0]))+1,len=x1-x0,y0=a.y;
     const m=CAT.M(len,2,'커튼 봉');m.mat='metal';m.b(1,0,28,len-2,2,1,'#9aa0aa');m.b(0,0,27,1,2,3,'#8a9099');m.b(len-1,0,27,1,2,3,'#8a9099');
     items.push({y:y0+2.5,fn:G=>CAT.draw(G,m,0,x0,y0,false,-1),sh:null,fp:[x0,y0,len,2]})}
   }
  else for(const r of rs)(r.ldk?NF.ldk:NF[r.t])(r);F.rug=rug0}
 else for(const r of rs)(r.ldk?furn.ldk:furn[r.t])(r);
 for(const d of (ND?[]:sideDoorsLater)){const room=rs.find(r=>(r.t==='sang'||r.t==='su')&&(r.x+r.w===d.x||r.x===d.x+TI));if(!room)continue;const left=room.x+room.w===d.x;const lw=d.h-2,x0=left?d.x-lw:d.x+TI,hy=d.y,c=DV.rd;
  add(x0,hy,lw,2,G=>{box(G,x0,hy,lw,2,wh,c);const kx=left?x0+2:x0+lw-4;R(kx,hy+2-14,2,2,'#7d8087',G);if(DV.rw)R(left?x0+5:x0+3,hy+2-wh+4,lw-8,8,'#dfe6ea',G)})}
 for(const f of flat)f();
 window.__C={items:items.map(i=>({fp:i.fp,st:i.st})),doors:LY.doors,rooms:rs.map(r=>({t:r.t,x:r.x,y:r.y,w:r.w,d:r.d,side:r.side,ldk:r.ldk,wr:r.wr})),W:cv.width,H:cv.height,wh};items.sort((a,b)=>a.y-b.y);for(const it of items){if(it.sh)shadow(...it.sh);obj(it.fn)}
};
window.COH2_L=[{"n": "가로형 판상 3베이", "rooms": [{"t": "balcony", "x": 8, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "a"}, {"t": "balcony", "x": 148, "y": 26, "w": 178, "d": 18, "glass": 1}, {"t": "balcony", "x": 328, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "b"}, {"t": "sang", "x": 8, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "living", "x": 148, "y": 64, "w": 178, "d": 104, "glass": 1, "ldk": 1, "wide": 1, "lv": 1}, {"t": "su", "x": 328, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "entry", "x": 148, "y": 188, "w": 60, "d": 40, "fd": "b"}, {"t": "bath", "x": 210, "y": 188, "w": 116, "d": 40}], "doors": [{"x": 66, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 219, "y": 44, "w": 36, "h": 20, "k": "balcony"}, {"x": 386, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 146, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 326, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 146, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 326, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 166, "y": 168, "w": 24, "h": 20, "k": "living"}, {"x": 256, "y": 168, "w": 24, "h": 20, "k": "bath"}]}, {"n": "가로형 판상 3베이", "rooms": [{"t": "balcony", "x": 8, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "a"}, {"t": "balcony", "x": 148, "y": 26, "w": 178, "d": 18, "glass": 1}, {"t": "balcony", "x": 328, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "b"}, {"t": "sang", "x": 8, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "living", "x": 148, "y": 64, "w": 178, "d": 104, "glass": 1, "ldk": 1, "wide": 1, "lv": 2}, {"t": "su", "x": 328, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "entry", "x": 148, "y": 188, "w": 60, "d": 40, "fd": "b"}, {"t": "bath", "x": 210, "y": 188, "w": 116, "d": 40}], "doors": [{"x": 66, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 219, "y": 44, "w": 36, "h": 20, "k": "balcony"}, {"x": 386, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 146, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 326, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 146, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 326, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 166, "y": 168, "w": 24, "h": 20, "k": "living"}, {"x": 256, "y": 168, "w": 24, "h": 20, "k": "bath"}]}, {"n": "가로형 판상 3베이", "rooms": [{"t": "balcony", "x": 8, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "a"}, {"t": "balcony", "x": 148, "y": 26, "w": 178, "d": 18, "glass": 1}, {"t": "balcony", "x": 328, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "b"}, {"t": "sang", "x": 8, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "living", "x": 148, "y": 64, "w": 178, "d": 104, "glass": 1, "ldk": 1, "wide": 1, "lv": 3}, {"t": "su", "x": 328, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "entry", "x": 148, "y": 188, "w": 60, "d": 40, "fd": "b"}, {"t": "bath", "x": 210, "y": 188, "w": 116, "d": 40}], "doors": [{"x": 66, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 219, "y": 44, "w": 36, "h": 20, "k": "balcony"}, {"x": 386, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 146, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 326, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 146, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 326, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 166, "y": 168, "w": 24, "h": 20, "k": "living"}, {"x": 256, "y": 168, "w": 24, "h": 20, "k": "bath"}]}, {"n": "가로형 판상 3베이", "rooms": [{"t": "balcony", "x": 8, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "a"}, {"t": "balcony", "x": 148, "y": 26, "w": 178, "d": 18, "glass": 1}, {"t": "balcony", "x": 328, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "b"}, {"t": "sang", "x": 8, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "living", "x": 148, "y": 64, "w": 178, "d": 104, "glass": 1, "ldk": 1, "wide": 1, "lv": 4}, {"t": "su", "x": 328, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "entry", "x": 148, "y": 188, "w": 60, "d": 40, "fd": "b"}, {"t": "bath", "x": 210, "y": 188, "w": 116, "d": 40}], "doors": [{"x": 66, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 219, "y": 44, "w": 36, "h": 20, "k": "balcony"}, {"x": 386, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 146, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 326, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 146, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 326, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 166, "y": 168, "w": 24, "h": 20, "k": "living"}, {"x": 256, "y": 168, "w": 24, "h": 20, "k": "bath"}]}, {"n": "가로형 판상 3베이", "rooms": [{"t": "balcony", "x": 8, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "a"}, {"t": "balcony", "x": 148, "y": 26, "w": 178, "d": 18, "glass": 1}, {"t": "balcony", "x": 328, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "b"}, {"t": "sang", "x": 8, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "living", "x": 148, "y": 64, "w": 178, "d": 104, "glass": 1, "ldk": 1, "wide": 1, "lv": 5}, {"t": "su", "x": 328, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "entry", "x": 148, "y": 188, "w": 60, "d": 40, "fd": "b"}, {"t": "bath", "x": 210, "y": 188, "w": 116, "d": 40}], "doors": [{"x": 66, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 219, "y": 44, "w": 36, "h": 20, "k": "balcony"}, {"x": 386, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 146, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 326, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 146, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 326, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 166, "y": 168, "w": 24, "h": 20, "k": "living"}, {"x": 256, "y": 168, "w": 24, "h": 20, "k": "bath"}]}, {"n": "가로형 판상 3베이", "rooms": [{"t": "balcony", "x": 8, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "a"}, {"t": "balcony", "x": 148, "y": 26, "w": 178, "d": 18, "glass": 1}, {"t": "balcony", "x": 328, "y": 26, "w": 138, "d": 18, "glass": 1, "side": "b"}, {"t": "sang", "x": 8, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "living", "x": 148, "y": 64, "w": 178, "d": 104, "glass": 1, "ldk": 1, "wide": 1, "lv": 6}, {"t": "su", "x": 328, "y": 64, "w": 138, "d": 164, "glass": 1}, {"t": "entry", "x": 148, "y": 188, "w": 60, "d": 40, "fd": "b"}, {"t": "bath", "x": 210, "y": 188, "w": 116, "d": 40}], "doors": [{"x": 66, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 219, "y": 44, "w": 36, "h": 20, "k": "balcony"}, {"x": 386, "y": 44, "w": 22, "h": 20, "k": "balcony"}, {"x": 146, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 326, "y": 28, "w": 2, "h": 14, "k": "balcony"}, {"x": 146, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 326, "y": 138, "w": 2, "h": 18, "k": "living"}, {"x": 166, "y": 168, "w": 24, "h": 20, "k": "living"}, {"x": 256, "y": 168, "w": 24, "h": 20, "k": "bath"}]}];
})();