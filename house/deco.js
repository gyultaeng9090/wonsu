(function(){const {L,D,tintC,PRESET}=CAT;let TT=null;const NOT=new Set(['#c9d6dc','#9aa0aa','#c9b48a']);
const H=(x,y)=>{let h=(x*374761393+y*668265263)^0x5bd1e995;h=(h^(h>>>13))*1274126177;return((h^(h>>>16))>>>0)/4294967295};
const px=(G,x,y,w,h,c)=>{if(w>0&&h>0){G.fillStyle=(TT&&!NOT.has(c))?TT(c):c;G.fillRect(x,y,w,h)}};
// ── 바닥 (1칸=5cm)
let SC=1;const k=n=>Math.max(1,Math.round(n*SC));
const planks=(G,x0,y0,w,h,c,pw,pl,seed)=>{pw=k(pw);pl=k(pl);const tones=[c,D(c,.014),L(c,.01),D(c,.007)],gr=D(c,.065),sm=D(c,.045);let prev=-99,prev2=-99;
  for(let r=0;r*pw<h;r++){const y=y0+r*pw,fh=Math.min(pw-1,h-r*pw);let off=Math.floor(H(r,seed)*pl),tries=0;const far=(a,b)=>{const d=Math.abs(a-b)%pl;return Math.min(d,pl-d)};while((far(off,prev)<pl/4||far(off,prev2)<pl/8)&&tries<12){off=(off+Math.round(pl*.29))%pl;tries++}prev2=prev;prev=off;let n=0;
   for(let x=-off;x<w;x+=pl,n++){const a=Math.max(0,x),b=Math.min(w,x+pl);if(b<=a)continue;const t=tones[Math.floor(H(n*7+r,seed+11)*tones.length)];px(G,x0+a,y,b-a,fh,t);if(x>0)px(G,x0+x,y,1,fh,sm)}
   if(r*pw+pw-1<h)px(G,x0,y+pw-1,w,1,gr)}};
const grid=(G,x0,y0,w,h,c,tw,th,gc,stag,fix)=>{if(!fix){tw=k(tw);th=k(th)}px(G,x0,y0,w,h,c);for(let y=0;y<h;y+=th){px(G,x0,y0+y+th-1,w,1,gc);const o=stag&&((y/th)%2)?tw>>1:0;for(let x=-o;x<w;x+=tw)if(x+tw-1>=0&&x+tw-1<w)px(G,x0+x+tw-1,y0+y,1,th-1,gc)}};
const FLOOR=[
 {n:'강마루 일자 · 오크',p:[0,3],mt:'wood',base:'#c9ad8a',f:(G,x,y,w,h)=>planks(G,x,y,w,h,'#c9ad8a',3,16,1)},
 {n:'강마루 일자 · 월넛',p:[0,3],mt:'wood',base:'#7d5f49',f:(G,x,y,w,h)=>planks(G,x,y,w,h,'#7d5f49',3,16,2)},
 {n:'강마루 쉐브론',p:[0,0],mt:'wood',base:'#c4a481',f:(G,x0,y0,w,h)=>{const c='#c4a481',c2=D(c,.035),sm=D(c,.09);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const A=k(4),B=k(2),col=Math.floor(x/A),u=x%A,odd=col%2,q=odd?(y+u+600):(y-u+600);let cc=((Math.floor(q/B)+odd)%2)?c:c2;if(q%(2*B)===0)cc=sm;px(G,x0+x,y0+y,1,1,cc)}}},
 {n:'포세린 타일 600각',p:[6,6],mt:'paint',base:'#d9d8d4',f:(G,x,y,w,h)=>grid(G,x,y,w,h,'#d9d8d4',6,6,'#c3c1bc')},
 {n:'포세린 600×1200',p:[12,6],mt:'paint',base:'#cfcbc4',f:(G,x,y,w,h)=>grid(G,x,y,w,h,'#cfcbc4',12,6,'#bab5ad',1)},
 {n:'테라조',p:[0,0],mt:'paint',base:'#e3ded6',f:(G,x0,y0,w,h)=>{px(G,x0,y0,w,h,'#e3ded6');const cs=['#b9a99a','#9aa3a8','#c98f7a','#8f8a83'];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const r=H(x+7,y+3);if(r>.93)px(G,x0+x,y0+y,1,1,cs[Math.floor(H(x,y)*4)])}grid(G,x0,y0,0,0)}},
 {n:'체커 타일',p:[5,5],ng:1,mt:'paint',base:'#e8e4dc',f:(G,x0,y0,w,h)=>{const T=k(5);for(let y=0;y<h;y+=T)for(let x=0;x<w;x+=T)px(G,x0+x,y0+y,Math.min(T,w-x),Math.min(T,h-y),((x+y)/T)%2?'#e8e4dc':'#8e8a86')}},
 {n:'데코타일 우드',p:[0,3],mt:'wood',base:'#b89d82',f:(G,x,y,w,h)=>planks(G,x,y,w,h,'#b89d82',3,18,5)},
 {n:'욕실 모자이크',p:[3,3],mt:'paint',base:'#d6e2e6',f:(G,x,y,w,h)=>grid(G,x,y,w,h,'#d6e2e6',3,3,'#c2d0d5')},
 {n:'대리석',p:[8,8],mt:'metal',base:'#ecebe8',f:(G,x0,y0,w,h)=>{grid(G,x0,y0,w,h,'#ecebe8',8,8,'#dcdad5');const v='#d6d3cd',P=k(44);for(let off=-h;off<w+P;off+=P)for(const [a,b] of [[2,.55],[18,.6]]){for(let yy=0;yy<h;yy++){const xx=Math.round(off+a+yy*b*1.6+Math.sin(yy*.5)*1.2);if(xx>=0&&xx<w)px(G,x0+xx,y0+yy,1,1,v)}}}},
];
// ── 벽 (h = 벽 높이)
const base=(G,x,y,w,h,c)=>{px(G,x,y+h-3,w,3,D(c,.16));px(G,x,y+h-3,w,1,D(c,.1))};
const WALL=[
 {n:'실크 무지',mt:'paint',base:'#e4e3e0',f:(G,x,y,w,h)=>{const c='#e4e3e0';px(G,x,y,w,h,c);base(G,x,y,w,h,c)}},
 {n:'세로 스트라이프',mt:'paint',base:'#e2e0db',f:(G,x,y,w,h)=>{const c='#e2e0db';px(G,x,y,w,h,c);for(let i=0;i<w;i+=6)px(G,x+i,y,2,h,D(c,.03));base(G,x,y,w,h,c)}},
 {n:'웨인스코팅',mt:'paint',base:'#e3e1dc',f:(G,x,y,w,h)=>{const c='#e3e1dc',p='#d7d4cd';px(G,x,y,w,h,c);const t=y+Math.round(h*.45),bh=h-(t-y);px(G,x,t,w,bh,p);px(G,x,t,w,1,L(p,.06));px(G,x,t+1,w,1,D(p,.06));const pw=9,gap=3,n=Math.max(1,Math.floor((w-gap)/(pw+gap))),st=x+Math.floor((w-(n*pw+(n-1)*gap))/2);for(let k=0;k<n;k++){const i=st+k*(pw+gap),ph=bh-10;px(G,i,t+4,pw,1,D(p,.06));px(G,i,t+4+ph-1,pw,1,L(p,.05));px(G,i,t+5,1,ph-2,D(p,.03));px(G,i+pw-1,t+5,1,ph-2,D(p,.03))}base(G,x,y,w,h,p)}},
 {n:'화이트 벽돌',mt:'paint',base:'#e7e2da',f:(G,x,y,w,h)=>{grid(G,x,y,w,h-3,'#e7e2da',10,4,'#d2cbc0',1);for(let j=0;j<h-3;j++)for(let i=0;i<w;i++)if(H(i+40,j)>.95)px(G,x+i,y+j,1,1,D('#e7e2da',.03));base(G,x,y,w,h,'#ddd8d0')}},
 {n:'서브웨이 타일',mt:'paint',base:'#f0f1f0',f:(G,x,y,w,h)=>{grid(G,x,y,w,h-3,'#f0f1f0',6,3,'#d5d8d8',1);base(G,x,y,w,h,'#dcdcda')}},
 {n:'잔 체크',mt:'paint',base:'#e5e2dc',f:(G,x,y,w,h)=>{const c='#e5e2dc';px(G,x,y,w,h,c);for(let i=0;i<w;i+=5)px(G,x+i,y,1,h-3,D(c,.03));for(let j=0;j<h-3;j+=5)px(G,x,y+j,w,1,D(c,.03));base(G,x,y,w,h,c)}},
 {n:'도트',mt:'paint',base:'#e6e3dd',f:(G,x,y,w,h)=>{const c='#e6e3dd';px(G,x,y,w,h,c);for(let j=2;j<h-4;j+=4)for(let i=(j/4%2)?4:1;i<w;i+=6)px(G,x+i,y+j,1,1,D(c,.08));base(G,x,y,w,h,c)}},
 {n:'잔꽃 무늬',mt:'paint',base:'#e8e3da',f:(G,x,y,w,h)=>{const c='#e8e3da';px(G,x,y,w,h,c);for(let j=3;j<h-5;j+=7)for(let i=(j%2)?5:1;i<w-2;i+=8){const k=D('#c9a5a0',.0);px(G,x+i+1,y+j,1,1,k);px(G,x+i,y+j+1,3,1,k);px(G,x+i+1,y+j+2,1,1,k);px(G,x+i+1,y+j+1,1,1,'#d9c38f')}base(G,x,y,w,h,c)}},
 {n:'우드 루버',mt:'wood',base:'#b9997b',f:(G,x,y,w,h)=>{const c='#b9997b';px(G,x,y,w,h,c);for(let i=0;i<w;i+=3)px(G,x+i+2,y,1,h-3,D(c,.1));base(G,x,y,w,h,c)}},
 {n:'노출 콘크리트',mt:'metal',base:'#b8b6b2',f:(G,x,y,w,h)=>{const c='#b8b6b2';grid(G,x,y,w,h-3,c,18,10,D(c,.04));for(let j=4;j<h-3;j+=10)for(let i=4;i<w;i+=9)px(G,x+i,y+j,1,1,D(c,.08));base(G,x,y,w,h,c)}},
];
// ── 문 (폭 18칸 = 90cm, 높이 = 벽 높이-4)
const frame=(G,x,y,w,h,c)=>{px(G,x-1,y-1,w+2,h+1,D(c,.1))};
const knob=(G,x,y,c='#9aa0aa')=>{px(G,x,y,2,1,c);px(G,x,y+1,1,1,D(c,.15))};
const DOOR=[
 {n:'기본 ABS 도어',mt:'paint',base:'#ecebe8',f:(G,x,y,w,h)=>{const c='#ecebe8';frame(G,x,y,w,h,c);px(G,x,y,w,h,c);knob(G,x+w-4,y+Math.round(h*.52))}},
 {n:'3분할 판넬 도어',mt:'paint',base:'#e6e4df',f:(G,x,y,w,h)=>{const c='#e6e4df';frame(G,x,y,w,h,c);px(G,x,y,w,h,c);const ph=Math.floor((h-8)/3);for(let k=0;k<3;k++){const yy=y+2+k*(ph+2);px(G,x+3,yy,w-6,ph,D(c,.025));px(G,x+3,yy,w-6,1,D(c,.07));px(G,x+3,yy+ph-1,w-6,1,L(c,.04))}knob(G,x+w-4,y+Math.round(h*.52))}},
 {n:'유리 슬릿 도어',mt:'paint',base:'#e9e8e4',f:(G,x,y,w,h)=>{const c='#e9e8e4';frame(G,x,y,w,h,c);px(G,x,y,w,h,c);px(G,x+4,y+3,2,h-6,'#c9d6dc');knob(G,x+w-4,y+Math.round(h*.52))}},
 {n:'원목 도어',mt:'wood',base:'#9c7a5c',f:(G,x,y,w,h)=>{const c='#9c7a5c';frame(G,x,y,w,h,c);px(G,x,y,w,h,c);const iw=w-4,n=3,pw=Math.floor((iw-(n-1))/n),st=x+Math.floor((w-(n*pw+n-1))/2);for(let k=1;k<n;k++)px(G,st+k*(pw+1)-1,y+2,1,h-4,D(c,.06));px(G,x+2,y+2,w-4,1,D(c,.06));knob(G,x+w-4,y+Math.round(h*.52),'#c9b48a')}},
 {n:'아치 판넬 도어',mt:'paint',base:'#e5e1d9',f:(G,x,y,w,h)=>{const c='#e5e1d9';frame(G,x,y,w,h,c);px(G,x,y,w,h,c);const ax=x+3,aw=w-6,r=aw/2,top=y+3,bot=y+h-4;for(let yy=top;yy<bot;yy++){const dy=yy-top;let k=0;if(dy<r){const t=r-dy-.5;k=Math.max(0,Math.round(r-Math.sqrt(Math.max(0,r*r-t*t))))}px(G,ax+k,yy,aw-2*k,1,D(c,.025))}for(let yy=top;yy<top+r;yy++){const dy=yy-top,t=r-dy-.5,k=Math.max(0,Math.round(r-Math.sqrt(Math.max(0,r*r-t*t))));const nk=yy===top?k:Math.max(0,Math.round(r-Math.sqrt(Math.max(0,r*r-(t+1)*(t+1)))));px(G,ax+k,yy,Math.max(1,nk-k+1),1,D(c,.07));px(G,ax+aw-k-Math.max(1,nk-k+1),yy,Math.max(1,nk-k+1),1,D(c,.07))}px(G,ax,bot-1,aw,1,L(c,.04));knob(G,x+w-4,y+Math.round(h*.52))}},
 {n:'슬라이딩 도어',mt:'paint',base:'#e8e6e1',f:(G,x,y,w,h)=>{const c='#e8e6e1';px(G,x-2,y-2,w+4,1,'#9aa0aa');frame(G,x,y,w,h,c);px(G,x,y,w,h,c);px(G,x+2,y+Math.round(h*.4),1,6,'#9aa0aa')}},
 {n:'루버 도어',mt:'paint',base:'#e7e4dd',f:(G,x,y,w,h)=>{const c='#e7e4dd';frame(G,x,y,w,h,c);px(G,x,y,w,h,c);for(let j=y+3;j<y+h-3;j+=2)px(G,x+3,j,w-6,1,D(c,.07));knob(G,x+w-4,y+Math.round(h*.52))}},
 {n:'히든 도어',mt:'paint',base:'#e4e3e0',f:(G,x,y,w,h,wc)=>{const c=wc||'#e4e3e0';px(G,x,y,w,h,c);px(G,x,y,1,h,D(c,.08));px(G,x+w-1,y,1,h,D(c,.08));px(G,x,y,w,1,D(c,.08));px(G,x+w-4,y+Math.round(h*.52),1,3,D(c,.12))}},
 {n:'프렌치 유리 도어',mt:'paint',base:'#e6e4e0',f:(G,x,y,w,h)=>{const c='#e6e4e0';frame(G,x,y,w,h,c);px(G,x,y,w,h,c);const cols=3,rows=4,pw=Math.floor((w-4-(cols-1))/cols),gw=cols*pw+cols-1,gx=x+Math.floor((w-gw)/2),ph=Math.floor((h-8-(rows-1))/rows),gh=rows*ph+rows-1,gy=y+3;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)px(G,gx+i*(pw+1),gy+j*(ph+1),pw,ph,'#c9d6dc');knob(G,x+w-4,gy+gh+1)}},
 {n:'현관 3연동 중문',mt:'metal',base:'#5e6168',f:(G,x,y,w,h)=>{const c='#5e6168';frame(G,x,y,w,h,c);px(G,x,y,w,h,c);const n=3,pw=Math.floor((w-2-(n-1)*2)/n),tw=n*pw+(n-1)*2,st=x+Math.floor((w-tw)/2),mid=y+Math.round(h*.55);for(let k=0;k<n;k++){const xx=st+k*(pw+2);px(G,xx,y+2,pw,mid-y-2,'#c9d6dc');px(G,xx,mid+1,pw,y+h-2-mid-1,'#c9d6dc')}}},
];
const draw=(list,i,G,x,y,w,h,pi,extra,sc)=>{SC=sc||1;const it=list[i];const p=pi==null||pi<0?null:(typeof pi==='object'?pi:PRESET[pi]);TT=p?(c=>tintC(c,it.mt,it.base,p)):null;it.f(G,x,y,w,h,extra);TT=null;SC=1};
window.DECO={FLOOR,WALL,DOOR,draw};})();
