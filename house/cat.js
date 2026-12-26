(function(){
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function toHsl([r,g,b]){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b);let h=0,s=0,l=(M+m)/2;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function toHex(h,s,l){h=((h%360)+360)%360;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return'#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')}
const tw=(h,t,a)=>{const d=((t-h+540)%360)-180;return h+Math.sign(d)*Math.min(Math.abs(d),a)};
const cl=v=>Math.max(0,Math.min(1,v));
const L=(c,a=.09)=>{let[h,s,l]=toHsl(hx(c));return toHex(tw(h,55,a*70),cl(s-.02),cl(l+a))};
const D=(c,a=.12)=>{let[h,s,l]=toHsl(hx(c));return toHex(tw(h,(h<70||h>300)?15:250,a*60),cl(s*.92),cl(l-a))};
const P={wh:'#f2f3f5',red:'#8f8f93',lil:'#c9c9cd',rug:'#a7a7ab',wood:'#8e8b88',gl:'#c4dcea',tv:'#34353d',met:'#9aa0aa',fl:'#c4beb4'};
// 모델: 앞=아래(남쪽). b(x,y,z,w,d,h,색,윗면색) / .s(면,u,v,w,h,색) 옆면 무늬 / .t(x,y,w,d,색) 윗면 무늬
function M(W,Dp,nm){const bs=[];const o={W,D:Dp,nm,bs,mat:null,base:{},b(x,y,z,w,d,h,c,tp){const B={x,y,z,w,d,h,c,tp,mt:o.mat,dec:[],top:[]};if(o.mat&&!o.base[o.mat])o.base[o.mat]=c;bs.push(B);const r={s(f,u,v,w,h,c){B.dec.push({f,u,v,w,h,c});return r},t(x,y,w,d,c){B.top.push({x,y,w,d,c});return r}};return r}};return o}
const C={};
const cK=(rad,j)=>Math.floor(Math.sqrt(Math.max(0,(rad+.5)*(rad+.5)-j*j)));
const cS=(r,f,cu,cv,rad,c)=>{for(let j=-rad;j<=rad;j++){const k=cK(rad,j);r.s(f,cu-k,cv+j,k*2+1,1,c)}return r};
const cT=(r,cx,cy,rad,c)=>{for(let j=-rad;j<=rad;j++){const k=cK(rad,j);r.t(cx-k,cy+j,k*2+1,1,c)}return r};
const WD=P.wood,WH=P.wh,TV=P.tv,MT=P.met,GR=P.red,LI=P.lil;
// ===== 가구 =====
const CO={blue:'#7f9bb8',sage:'#8fae94',terra:'#c9826b',mus:'#d6b25e',blush:'#e0a9a6',navy:'#4f5f86',lav:'#a99bd0',mint:'#9fd0c4',cream:'#efe3c8',wine:'#9c4f5a',forest:'#5f7f6a',kraft:'#c9a982'};
// 침대: 매트리스+이불 공통
function mattress(m,x,y,z,w,d,h=4){const k=m.mat;m.mat=null;m.b(x,y,z,w,d,h,WH).t(0,0,w,1,D(WH,.04)).s('S',0,h-1,w,1,L(WH,.02));m.mat=k}
// 1 높은 헤드보드 (MALM형)
{const m=C.bed=M(26,42,'침대1 높은 헤드보드');m.mat='wood';m.b(0,0,0,26,3,16,WD).s('S',2,9,22,1,D(WD,.08));m.b(0,3,0,2,37,6,WD);m.b(24,3,0,2,37,6,WD);m.b(2,40,0,22,2,6,WD).s('S',0,2,22,1,D(WD,.08));m.b(0,40,0,2,2,6,WD);m.b(24,40,0,2,2,6,WD);mattress(m,2,3,2,22,37)}
// 2 저상형 (낮은 평상형 프레임, 테두리 넓게)
{const m=C.bed2=M(30,44,'침대2 저상형');m.mat='wood';m.b(0,0,0,30,3,8,'#c8a882').s('S',1,4,28,1,D('#c8a882',.08));m.b(0,3,0,30,41,2,'#c8a882',L('#c8a882',.06));mattress(m,3,4,2,24,37)}
// 3 수납형 (옆 서랍 2칸, 선반 헤드보드)
{const m=C.bed3=M(28,42,'침대3 수납형');m.mat='wood';const hb=m.b(0,0,0,28,5,13,'#7a5a44');hb.t(1,1,26,3,D('#7a5a44',.1));m.b(0,5,0,28,37,5,'#7a5a44',L('#7a5a44',.06)).s('E',3,1,15,4,L('#7a5a44',.05)).s('E',20,1,15,4,L('#7a5a44',.05)).s('E',10,3,2,1,D('#7a5a44',.25)).s('E',27,3,2,1,D('#7a5a44',.25)).s('W',3,1,15,4,L('#7a5a44',.05)).s('W',20,1,15,4,L('#7a5a44',.05)).s('W',4,3,2,1,D('#7a5a44',.25)).s('W',21,3,2,1,D('#7a5a44',.25)).s('S',0,0,28,1,D('#7a5a44',.1));mattress(m,2,5,5,24,36)}
// 4 철제 프레임 (가는 프레임·살 헤드보드·다리 사이 빈 공간)
{const m=C.bed4=M(26,42,'침대4 철제 프레임');m.mat='metal';const k='#3a3b40';[[0,0],[25,0],[0,41],[25,41]].forEach(([x,y])=>m.b(x,y,0,1,1,y?8:16,k));m.b(1,0,15,24,1,1,k);m.b(1,0,8,24,1,1,k);[4,8,12,13,17,21].forEach(x=>m.b(x,0,9,1,1,6,k));m.b(1,41,7,24,1,1,k);m.b(0,1,4,1,40,1,k);m.b(25,1,4,1,40,1,k);m.b(1,1,4,24,40,1,'#8f9196');mattress(m,1,1,5,24,40)}
// 5 패브릭 헤드보드 (두툼한 쿠션 헤드보드·세로 누빔)
{const m=C.bed5=M(28,43,'침대5 패브릭 헤드보드');m.mat='fabric';const f='#d3aea4';const h=m.b(0,0,0,28,4,18,f,L(f,.1));[3,7,11,16,20,24].forEach(u=>h.s('S',u,6,1,11,D(f,.08)));h.s('S',0,0,28,1,D(f,.1));m.b(0,4,0,28,39,4,f,L(f,.08)).s('S',0,0,28,1,D(f,.1)).s('E',0,0,39,1,D(f,.1)).s('W',0,0,39,1,D(f,.1));mattress(m,2,4,4,24,37)}
// 6 바닥 매트리스 (프레임 없이 토퍼+매트리스)
{const m=C.bed6=M(26,40,'침대6 바닥 매트리스');m.mat='fabric';m.b(0,0,0,26,40,1,'#e6dccb');mattress(m,1,1,1,24,38,3)}

{const m=C.pcdesk=M(32,13,'컴퓨터 책상');m.mat='wood';m.b(0,0,0,2,13,9,WD);m.b(30,0,0,2,13,9,WD);m.b(2,0,4,28,1,5,D(WD,.06));m.b(0,0,9,32,13,1,WD,L(WD,.08))}
{const m=C.desk=M(26,12,'책상');m.mat='paint';m.b(0,0,0,8,12,8,WH).s('S',1,5,6,2,D(WH,.05)).s('S',1,1,6,3,D(WH,.05)).s('S',3,6,2,1,MT).s('S',3,2,2,1,MT);m.b(24,0,0,2,12,8,WH);m.b(8,0,4,16,1,4,D(WH,.04));m.b(0,0,8,26,12,1,WH)}
function chair(k,nm,c){const m=C[k]=M(13,13,nm);const lg='#4a4b51',cs='#2f3035',cx=6,cy=6;
 const tips=[[6,12],[0,8],[2,1],[10,1],[12,8]];const seen=new Set();
 for(const [tx,ty] of tips){const n=Math.max(Math.abs(tx-cx),Math.abs(ty-cy));for(let i=1;i<=n;i++){const x=Math.round(cx+(tx-cx)*i/n),y=Math.round(cy+(ty-cy)*i/n),key=x+','+y;if(seen.has(key))continue;seen.add(key);const tip=i===n;m.b(x,y,tip?0:1,1,1,1,tip?cs:lg)}}
 m.b(5,5,1,3,3,1,lg);m.b(6,6,2,1,1,4,'#8f9196');m.b(4,4,6,5,5,1,lg);
 m.mat='fabric';m.b(1,3,7,11,9,2,c,L(c,.08)).t(1,1,9,7,L(c,.03)).s('S',0,0,11,1,D(c,.08));
 m.b(6,1,6,1,2,4,lg);m.b(2,1,10,9,1,11,D(c,.04)).s('S',1,1,7,9,D(c,.1)).s('S',2,4,5,2,D(c,.04)).t(0,0,9,1,L(D(c,.04),.1));
 m.mat=null;m.b(0,6,7,1,1,4,lg);m.b(12,6,7,1,1,4,lg);m.b(0,4,11,1,5,1,'#5a5b62');m.b(12,4,11,1,5,1,'#5a5b62')}
chair('chair','의자1 사무용',GR);chair('chair6','의자6 메쉬 사무용','#4a4b51');{const m=C.chair6;m.mat='fabric';m.b(3,1,21,7,1,3,'#4a4b51').s('S',1,1,5,1,L('#4a4b51',.08));m.mat=null;m.b(6,1,20,1,1,1,'#3f4046')}
{const m=C.shelf=M(18,7,'책장');m.mat='wood';const r=m.b(0,0,0,18,7,30,WD);for(let k=0;k<4;k++){const v=22-7*k;r.s('S',1,v,16,6,D(WD,.22)).s('S',1,v+5,16,1,D(WD,.3)).s('S',1,v,16,1,L(WD,.05))}r.s('S',0,29,18,1,L(WD,.04))}
{const m=C.counter=M(43,12,'조리대');kit(m,43,12,WH,{sinks:[[26,4]]});hob(m,3,2);m.mat=null}
{const m=C.fridge=M(17,17,'냉장고');m.mat='paint';m.b(0,0,0,17,17,24,WH).s('S',0,9,17,1,D(WH,.14)).s('S',8,10,1,14,D(WH,.14)).s('S',8,0,1,9,D(WH,.14)).s('S',0,4,17,1,D(WH,.14)).s('S',6,12,1,8,MT).s('S',10,12,1,8,MT).s('S',3,7,11,1,MT).s('S',3,2,11,1,MT).s('S',2,20,3,2,'#c9cdd6')}
{const m=C.dtable=M(30,16,'식탁');m.mat='wood';[[1,1],[28,1],[1,14],[28,14]].forEach(([x,y])=>m.b(x,y,0,1,1,9,D(WD,.06)));m.b(0,0,9,30,16,1,WD,L(WD,.06))}
{const m=C.stool=M(8,8,'스툴');m.mat='wood';[[0,0],[7,0],[0,7],[7,7]].forEach(([x,y])=>m.b(x,y,0,1,1,6,D(WD,.06)));m.b(1,0,2,6,1,1,D(WD,.1));m.b(1,7,2,6,1,1,D(WD,.1));m.b(0,1,2,1,6,1,D(WD,.1));m.b(7,1,2,1,6,1,D(WD,.1));m.b(0,0,6,8,8,1,L(WD,.08))}
{const m=C.sofa=M(44,19,'소파');sofaF(m,44,19,LI,{n:3})}
{const m=C.ctable=M(24,12,'커피 테이블');m.mat='wood';[[0,0],[23,0],[0,11],[23,11]].forEach(([x,y])=>m.b(x,y,0,1,1,6,D(WD,.06)));m.b(1,0,2,22,12,1,D(WD,.04));m.b(0,0,6,24,12,1,WD,L(WD,.06))}
{const m=C.tvstand=M(32,8,'거실장');m.mat='wood';m.b(0,0,0,32,8,6,WD).s('S',1,1,14,4,L(WD,.05)).s('S',17,1,14,4,L(WD,.05)).s('S',14,2,1,1,D(WD,.2)).s('S',17,2,1,1,D(WD,.2)).s('S',0,0,32,1,D(WD,.12))}
{const m=C.shoes=M(25,8,'신발장');m.mat='wood';m.b(0,0,1,25,8,10,WD).s('S',12,0,1,10,D(WD,.14)).s('S',10,6,1,3,D(WD,.25)).s('S',14,6,1,3,D(WD,.25)).s('S',0,9,25,1,L(WD,.05));m.b(1,1,0,23,7,1,D(WD,.25))}
{const m=C.umb=M(6,6,'우산꽂이');m.mat='metal';m.b(0,0,0,6,6,7,MT).s('S',0,6,6,1,L(MT,.06)).t(1,1,4,4,D(MT,.2))}
{const m=C.washer=M(15,15,'세탁기');m.mat='paint';const c='#d7d9dd';const r=m.b(0,0,0,15,15,13,c);r.s('S',0,10,15,3,'#e4e6e9').s('S',0,10,15,1,D(c,.06)).s('S',1,11,4,1,D('#e4e6e9',.08)).s('S',7,11,1,1,'#3a3b40').s('S',11,11,2,1,'#9aa0aa');drum(r,7,5,4,c);r.s('S',0,0,15,1,D(c,.1));r.t(1,1,13,2,L(c,.04))}
{const m=C.rack=M(28,11,'빨래 건조대');m.mat='metal';m.b(0,4,0,1,3,14,MT);m.b(27,4,0,1,3,14,MT);m.b(1,5,6,26,1,1,MT);[0,3,5,7,10].forEach(y=>m.b(0,y,13,28,1,1,MT));m.b(0,0,13,1,11,1,MT);m.b(27,0,13,1,11,1,MT)}
{const m=C.ac=M(18,8,'실외기');m.mat='paint';const r=m.b(0,0,1,18,8,11,'#e2e2e4');m.b(1,1,0,2,6,1,'#8f9196');m.b(15,1,0,2,6,1,'#8f9196');cS(r,'S',7,5,5,'#b5b7bc');cS(r,'S',7,5,4,'#d0d2d6');cS(r,'S',7,5,2,'#b5b7bc');cS(r,'S',7,5,1,'#d0d2d6');r.s('S',2,5,11,1,'#a2a4a9').s('S',7,0,1,11,'#a2a4a9').s('S',6,4,3,3,'#8f9196');for(let j=1;j<11;j+=2)r.s('S',14,j,3,1,'#c4c6ca');for(let j=1;j<11;j+=2)r.s('E',1,j,6,1,'#c4c6ca').s('W',1,j,6,1,'#c4c6ca').s('N',1,j,16,1,'#c4c6ca');r.s('S',14,9,3,1,'#9aa0aa')}
function tubWalls(m,W,Dp,h,c,t){const _v=parseInt(c.slice(1),16),dk=((_v>>16)+(_v>>8&255)+(_v&255))/765<.35?'#c3c8cf':D(c,.2);m.b(0,0,0,W,t,h,c).s('S',0,2,W,h-2,dk);m.b(0,t,0,t,Dp-2*t,h,c).s('E',0,2,Dp-2*t,h-2,dk);m.b(W-t,t,0,t,Dp-2*t,h,c).s('W',0,2,Dp-2*t,h-2,dk);m.b(0,Dp-t,0,W,t,h,c).s('N',0,2,W,h-2,dk).s('S',0,0,W,1,D(c,.06))}
{const m=C.tub=M(30,15,'욕조1 기본');m.mat='paint';tubWalls(m,30,15,9,WH,2);m.mat=null;m.b(2,2,0,26,11,2,'#e1e8ee','#e1e8ee').t(0,0,26,1,D('#e1e8ee',.16)).t(4,8,2,1,MT);m.b(24,0,9,4,2,2,MT);m.b(25,2,9,2,1,1,MT)}
{const m=C.toilet=M(9,14,'변기');m.mat='paint';m.b(0,0,0,9,4,12,WH).t(3,1,3,2,'#c9ccd2').s('S',0,0,9,1,D(WH,.06));m.b(1,4,0,7,9,3,D(WH,.04));slab(m,0,4,3,9,10,2,WH,L(WH,.02),[[1,6,7,7]]);m.mat=null;bowl(m,1,6,5,7,7,2,WH,'#d3e1ed');m.mat='paint'}
{const m=C.sink=M(13,9,'세면대1 하부장');m.mat='paint';m.b(0,0,0,13,9,9,WH).s('S',6,1,1,7,D(WH,.1)).s('S',4,4,1,2,MT).s('S',8,4,1,2,MT);m.mat=null;slab(m,0,0,9,13,9,1,WH,L(WH,.02),[[3,3,7,5]]);bowl(m,3,3,10,7,5,2,'#e4e6e9','#d3e1ed');m.b(6,0,10,1,2,3,MT);m.b(6,2,12,1,1,1,MT)}

// ===== 가구 변형 =====
const legs=(m,x,y,w,d,h,c,t=1)=>[[x,y],[x+w-t,y],[x,y+d-t],[x+w-t,y+d-t]].forEach(([a,b])=>m.b(a,b,0,t,t,h,c));
const RT='#c9a86e',GL='#cfe0ea';
// 침대 7~10
{const m=C.bed7=M(28,44,'침대7 캐노피');m.mat='wood';[[0,0],[27,0],[0,43],[27,43]].forEach(([x,y])=>m.b(x,y,0,1,1,26,'#7a5a44'));m.b(1,0,25,26,1,1,'#7a5a44');m.b(1,43,25,26,1,1,'#7a5a44');m.b(0,1,25,1,42,1,'#7a5a44');m.b(27,1,25,1,42,1,'#7a5a44');m.b(1,0,0,26,1,10,'#7a5a44').s('S',2,4,22,1,D('#7a5a44',.08));m.b(0,1,0,28,42,4,'#7a5a44',L('#7a5a44',.06));mattress(m,2,2,4,24,40)}
{const m=C.bed8=M(28,42,'침대8 라탄 헤드보드');m.mat='wood';const h=m.b(0,0,0,28,3,15,'#c8a882');h.s('S',2,4,24,9,RT);for(let u=2;u<26;u++)if((u<14?u%2===1:u%2===0))h.s('S',u,4,1,9,D(RT,.12));for(let v=5;v<13;v+=2)h.s('S',2,v,24,1,D(RT,.08));m.b(0,3,0,28,39,4,'#c8a882',L('#c8a882',.06));mattress(m,2,3,4,24,38)}
{const m=C.bed9=M(28,42,'침대9 곡선 헤드보드');m.mat='fabric';const f='#c9b8a8';for(let x=0;x<28;x++){const t=(x-13.5)/14;const h=12+Math.round(6*Math.sqrt(Math.max(0,1-t*t)));m.b(x,0,0,1,4,h,f,L(f,.1))}m.b(0,4,0,28,38,4,f,L(f,.08)).s('S',0,0,28,1,D(f,.1));mattress(m,2,4,4,24,37)}
{const m=C.bed10=M(28,42,'침대10 책장 헤드보드');m.mat='wood';const c='#c8a882';const h=m.b(0,0,0,28,5,17,c,L(c,.06));h.s('S',1,9,8,6,D(c,.2)).s('S',10,9,8,6,D(c,.2)).s('S',19,9,8,6,D(c,.2)).s('S',1,9,26,1,D(c,.28));m.b(0,5,0,28,37,4,c,L(c,.06)).s('S',0,0,28,1,D(c,.08));mattress(m,2,5,4,24,36)}
// 책상 2~10 (책상1=컴퓨터 책상, 책상1b=서랍 책상)
{const m=C.desk2=M(34,22,'책상2 L자 코너');m.mat='wood';m.b(0,0,9,34,12,1,'#c8a882',L('#c8a882',.08));m.b(0,12,9,12,10,1,'#c8a882',L('#c8a882',.08));legs(m,0,0,34,12,9,'#c8a882',2);m.b(0,20,0,2,2,9,'#c8a882');m.b(10,20,0,2,2,9,'#c8a882')}
{const m=C.desk3=M(34,14,'책상3 게이밍');m.mat='metal';const k='#3a3b40';m.b(1,2,0,3,10,1,k);m.b(30,2,0,3,10,1,k);m.b(2,6,1,1,2,8,k);m.b(31,6,1,1,2,8,k);m.b(3,6,6,28,2,1,k);m.mat='paint';m.b(0,0,9,34,14,1,'#45464c','#45464c').t(2,2,30,10,'#3a3b40');m.mat=null;m.b(0,13,9,34,1,1,'#45464c').s('S',0,0,34,1,'#7fd6e8')}
{const m=C.desk4=M(30,13,'책상4 모션데스크');m.mat='metal';const k='#8f9196';m.b(2,1,0,2,11,1,k);m.b(26,1,0,2,11,1,k);m.b(2,5,1,2,3,9,k).s('S',0,4,2,1,D(k,.08));m.b(26,5,1,2,3,9,k).s('S',0,4,2,1,D(k,.08));m.b(4,6,8,22,1,1,k);m.mat='paint';m.b(0,0,10,30,13,1,WH,L(WH,.02));m.mat=null;m.b(24,11,9,4,2,1,'#55565c').t(1,0,1,1,'#7ad28a')}
{const m=C.desk5=M(32,13,'책상5 양쪽 서랍');m.mat='wood';[0,23].forEach(x=>{const r=m.b(x,0,0,9,13,9,'#7a5a44');r.s('S',1,6,7,2,L('#7a5a44',.05)).s('S',1,3,7,2,L('#7a5a44',.05)).s('S',1,0,7,2,L('#7a5a44',.05));[7,4,1].forEach(v=>r.s('S',4,v,1,1,D('#7a5a44',.25)))});m.b(9,0,5,14,1,4,D('#7a5a44',.06));m.b(0,0,9,32,13,1,'#7a5a44',L('#7a5a44',.08))}
{const m=C.desk6=M(30,13,'책상6 철제+원목');m.mat='metal';const k='#3a3b40';m.b(0,0,0,1,13,9,k);m.b(29,0,0,1,13,9,k);m.b(0,0,0,1,13,1,k);m.b(1,0,8,28,1,1,k);m.b(1,12,8,28,1,1,k);m.mat='wood';m.b(0,0,9,30,13,1,'#c8a882',L('#c8a882',.06)).s('S',0,0,30,1,D('#c8a882',.08))}
{const m=C.desk7=M(30,13,'책상7 상단 선반');m.mat='wood';legs(m,0,0,30,13,9,'#a88563',2);m.b(2,0,4,26,1,5,D('#a88563',.06));m.b(0,0,9,30,13,1,'#a88563',L('#a88563',.08));m.b(0,0,10,1,4,12,'#a88563');m.b(29,0,10,1,4,12,'#a88563');m.b(1,0,15,28,4,1,'#a88563');m.b(1,0,21,28,4,1,'#a88563');m.b(1,0,10,28,1,11,D('#a88563',.08))}
{const m=C.desk8=M(30,13,'책상8 모니터 받침');m.mat='paint';legs(m,0,0,30,13,9,WH,2);m.b(0,0,9,30,13,1,WH,L(WH,.02));m.b(3,0,10,24,5,1,WH);m.b(3,0,10,1,5,3,WH);m.b(26,0,10,1,5,3,WH);m.b(3,0,13,24,5,1,WH,L(WH,.02))}
{const m=C.desk9=M(26,12,'책상9 접이식');m.mat='paint';const c='#d9d6cf';m.b(1,1,0,1,10,8,c);m.b(24,1,0,1,10,8,c);m.b(1,5,3,24,1,1,c);m.b(0,0,8,26,12,1,c,L(c,.04)).s('S',0,0,26,1,D(c,.08))}
{const m=C.desk10=M(30,13,'책상10 유리 상판');m.mat='metal';const k='#b9bcc2';m.b(0,0,0,1,13,9,k);m.b(29,0,0,1,13,9,k);m.b(0,0,8,30,1,1,k);m.mat=null;m.b(0,0,9,30,13,1,GL,L(GL,.04)).s('S',0,0,30,1,'#a9c4d4')}
// 의자 2~10
{const m=C.chair3=M(10,10,'의자3 원목 의자');m.mat='wood';legs(m,0,0,10,10,6,'#b89a74');m.b(1,0,2,8,1,1,D('#b89a74',.1));m.b(0,0,6,10,10,1,'#b89a74',L('#b89a74',.08));m.b(0,0,7,1,1,8,'#b89a74');m.b(9,0,7,1,1,8,'#b89a74');m.b(1,0,10,8,1,4,'#b89a74');m.b(1,0,12,8,1,1,D('#b89a74',.06))}
{const m=C.chair4=M(9,10,'의자4 철제 카페 의자');m.mat='metal';const k='#3a3b40';legs(m,0,0,9,10,6,k);m.b(0,0,6,9,10,1,k,L(k,.1));m.b(0,0,7,1,1,8,k);m.b(8,0,7,1,1,8,k);for(let x=2;x<7;x+=2)m.b(x,0,7,1,1,7,k);m.b(1,0,14,7,1,1,k)}
{const m=C.chair5=M(13,12,'의자5 패브릭 암체어');m.mat='wood';legs(m,1,1,11,10,2,'#8a6a52');m.mat='fabric';const f='#b9b6b0';m.b(0,0,2,13,3,12,D(f,.04),L(D(f,.04),.06)).s('S',2,6,9,1,D(f,.1));m.b(0,3,2,2,9,7,D(f,.06),L(D(f,.06),.08));m.b(11,3,2,2,9,7,D(f,.06),L(D(f,.06),.08));m.b(2,3,2,9,9,3,D(f,.08));m.b(2,3,5,9,9,2,f,L(f,.08)).s('S',0,0,9,1,D(f,.08));m.b(3,3,7,7,2,4,D(f,.02),L(f,.04))}
{const m=C.chair7=M(9,10,'의자7 라탄 의자');m.mat='wood';legs(m,0,0,9,10,6,'#7a5a44');const s=m.b(0,0,6,9,10,1,RT,L(RT,.06));for(let x=1;x<8;x+=2)s.t(x,1,1,8,D(RT,.08));const b=m.b(0,0,7,9,2,9,RT);for(let u=1;u<8;u+=2)b.s('S',u,0,1,9,D(RT,.1));m.b(0,0,16,9,2,1,'#7a5a44')}
{const m=C.chair8=M(10,10,'의자8 등받이 없는 의자');m.mat='wood';legs(m,0,0,10,10,6,'#c8a882');m.b(0,0,6,10,10,2,'#c8a882',L('#c8a882',.08)).s('S',0,0,10,1,D('#c8a882',.08))}
{const m=C.chair9=M(10,10,'의자9 플라스틱 의자');m.mat='paint';const c='#e4e4e6';m.b(0,0,0,1,1,6,c);m.b(9,0,0,1,1,6,c);m.b(0,9,0,1,1,6,c);m.b(9,9,0,1,1,6,c);m.b(0,0,6,10,10,1,c,L(c,.03));m.b(0,0,7,10,2,8,c).s('S',3,4,4,2,D(c,.1))}
{const m=C.chair10=M(10,10,'의자10 접이식 의자');m.mat='metal';const k='#5f6b78';m.b(0,1,0,1,1,6,k);m.b(9,1,0,1,1,6,k);m.b(0,8,0,1,1,6,k);m.b(9,8,0,1,1,6,k);m.b(0,1,3,1,8,1,k);m.b(9,1,3,1,8,1,k);m.b(0,0,6,1,1,10,k);m.b(9,0,6,1,1,10,k);m.mat='paint';const c='#c27f69';m.b(0,1,6,10,8,1,c,L(c,.06));m.b(1,0,10,8,1,5,c).s('S',0,0,8,1,D(c,.08))}

const disk=(m,cx,cy,r,z,h,c,tp)=>{for(let j=-r;j<=r;j++){const k=cK(r,j);m.b(cx-k,cy+j,z,k*2+1,1,h,c,tp)}};
// 책장·수납 2~10
{const m=C.shelf2=M(25,7,'수납2 낮은 2단 책장');m.mat='wood';const c='#c8a882';const r=m.b(0,0,0,25,7,14,c);[1,8].forEach(v=>r.s('S',1,v,23,5,D(c,.22)).s('S',1,v+4,23,1,D(c,.3)).s('S',1,v,23,1,L(c,.05)));r.s('S',12,1,1,12,c)}
{const m=C.shelf3=M(20,8,'수납3 철제 오픈 선반');m.mat='metal';const k='#3a3b40';legs(m,0,0,20,8,31,k);[3,12,21].forEach(z=>m.b(1,7,z,18,1,1,k));m.mat='wood';[0,9,18,27].forEach(z=>m.b(1,0,z+1,18,8,1,'#b89a74',L('#b89a74',.06)).s('S',0,0,18,1,D('#b89a74',.08)))}
{const m=C.shelf4=M(19,8,'수납4 큐브 수납장');m.mat='paint';const r=m.b(0,0,0,19,8,19,WH);for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.s('S',1+i*6,1+j*6,5,5,D(WH,.16)).s('S',1+i*6,5+j*6,5,1,D(WH,.24)).s('S',1+i*6,1+j*6,5,1,L(WH,.05))}
{const m=C.shelf5=M(16,8,'수납5 유리문 장식장');m.mat='wood';const c='#7a5a44';const r=m.b(0,0,0,16,8,28,c);r.s('S',1,1,14,6,L(c,.04)).s('S',7,2,2,1,D(c,.25));r.s('S',1,9,6,17,'#b9ccd6').s('S',9,9,6,17,'#b9ccd6').s('S',8,9,1,17,c).s('S',1,17,6,1,c).s('S',9,17,6,1,c)}
{const m=C.shelf6=M(16,9,'수납6 사다리 선반');m.mat='wood';const c='#c8a882';m.b(0,0,0,1,9,28,c);m.b(15,0,0,1,9,28,c);[[0,9,0],[2,7,9],[4,5,17],[6,3,25]].forEach(([y,d,z])=>m.b(1,y,z,14,d,1,c,L(c,.06)).s('S',0,0,14,1,D(c,.06)))}
{const m=C.shelf7=M(16,9,'수납7 5단 서랍장');m.mat='wood';const c='#b89a74';const r=m.b(0,0,1,16,9,19,c);for(let k=0;k<5;k++){r.s('S',1,1+k*4-1+1,14,3,L(c,.05)).s('S',7,2+k*4,2,1,D(c,.25))}m.b(1,1,0,14,7,1,D(c,.2))}
{const m=C.shelf8=M(21,12,'수납8 옷장 2도어');m.mat='paint';const c='#e4e4e6';const r=m.b(0,0,1,21,12,34,c);r.s('S',10,0,1,34,D(c,.12)).s('S',8,14,1,6,MT).s('S',12,14,1,6,MT).s('S',0,33,21,1,D(c,.06));m.b(1,1,0,19,10,1,D(c,.2))}
{const m=C.shelf9=M(22,9,'수납9 행거');m.mat='metal';const k='#9a9ca2';m.b(0,3,0,1,3,24,k);m.b(21,3,0,1,3,24,k);m.b(1,4,23,20,1,1,k);m.b(0,0,0,22,9,1,k,L(k,.04));m.b(0,0,4,22,9,1,k,L(k,.04));[[0,0],[21,0],[0,8],[21,8]].forEach(([x,y])=>m.b(x,y,1,1,1,3,k))}
{const m=C.shelf10=M(9,8,'수납10 협탁');m.mat='wood';const c='#b89a74';legs(m,0,0,9,8,2,c);const r=m.b(0,0,2,9,8,7,c,L(c,.06));r.s('S',1,3,7,3,L(c,.05)).s('S',4,4,1,1,D(c,.25))}
// 조리대 2~10

// 오목 구조 공통: 판에 구멍을 내고 안쪽 벽·바닥을 실제로 낮춰 깊이가 보이게 함
function slab(m,x,y,z,w,d,h,c,tp,holes){holes=holes||[];const xs=[x,x+w],ys=[y,y+d];holes.forEach(([hx_,hy,hw,hd])=>{xs.push(hx_,hx_+hw);ys.push(hy,hy+hd)});const X=[...new Set(xs)].sort((a,b)=>a-b),Y=[...new Set(ys)].sort((a,b)=>a-b);
 for(let j=0;j<Y.length-1;j++){let run=null;for(let i=0;i<X.length-1;i++){const cx=X[i],cy=Y[j];const inHole=holes.some(([hx_,hy,hw,hd])=>cx>=hx_&&cx<hx_+hw&&cy>=hy&&cy<hy+hd);if(!inHole){if(run&&run[1]===cx)run[1]=X[i+1];else{if(run)m.b(run[0],cy,z,run[1]-run[0],Y[j+1]-cy,h,c,tp);run=[cx,X[i+1]]}}else if(run){m.b(run[0],cy,z,run[1]-run[0],Y[j+1]-cy,h,c,tp);run=null}}if(run)m.b(run[0],Y[j],z,run[1]-run[0],Y[j+1]-Y[j],h,c,tp)}}
function bowl(m,x,y,zTop,w,d,dep,wc,fc){const _v=parseInt(wc.slice(1),16),dk=((_v>>16)+(_v>>8&255)+(_v&255))/765<.35?D(wc,.08):D(wc,.2);m.b(x,y,zTop-dep,w,1,dep,wc,wc).s('S',0,0,w,dep,dk);m.b(x,y+d-1,zTop-dep,w,1,dep,wc,wc).s('N',0,0,w,dep,dk);m.b(x,y+1,zTop-dep,1,d-2,dep,wc,wc).s('E',0,0,d-2,dep,dk);m.b(x+w-1,y+1,zTop-dep,1,d-2,dep,wc,wc).s('W',0,0,d-2,dep,dk);m.b(x,y,zTop-dep-1,w,d,1,wc,fc).t(1,1,w-2,1,D(fc,.16)).t(Math.floor(w/2),Math.floor(d/2),1,1,'#8f9196')}
function kit(m,W,D_,c,o={}){m.mat=o.mat||'paint';const r=m.b(0,0,1,W,D_-1,11,c);r.s('S',0,10,W,1,D(c,.04));const n=o.doors||Math.round(W/12),p=(W-(n-1))/n;for(let i=0;i<n;i++){const a=Math.round(i*(p+1)),b=a+Math.round(p);if(i<n-1)r.s('S',b,1,1,9,D(c,.12));r.s('S',i%2?a+2:b-3,6,1,2,o.hd||MT)}m.b(1,0,0,W-2,D_-2,1,D(c,.25));m.mat=null;const tc=o.top||L(WD,.12);const holes=(o.sinks||[]).map(([x,y])=>[x,y,12,6]);slab(m,0,0,12,W,D_,1,tc,tc,holes);(o.sinks||[]).forEach(([x,y])=>sink_(m,x,y));return r}
function sink_(m,x,y){bowl(m,x,y,13,12,6,3,'#b9bcc2','#d3d6db');m.b(x+5,y-2,13,2,2,5,MT);m.b(x+5,y,17,2,2,1,MT)}
function hob(m,x,y,gas){const h=m.b(x,y,13,16,9,0,TV);h.t(0,0,16,9,gas?'#55565c':TV);[[4,4],[11,4]].forEach(([a,b])=>cT(h,a,b,2,gas?'#8f9196':'#5a5b62'));if(gas){h.t(1,4,14,1,'#3a3b40').t(7,1,2,7,'#3a3b40')}}
{const m=C.counter2=M(43,12,'조리대2 네이비 하부장');kit(m,43,12,'#46557a',{top:'#eeeeee',hd:'#c9b48a',sinks:[[26,4]]});hob(m,3,2)}
{const m=C.counter3=M(43,12,'조리대3 원목 하부장');kit(m,43,12,'#b89a74',{mat:'wood',top:'#e4e2de',sinks:[[26,4]]});hob(m,3,2)}
{const m=C.counter4=M(43,12,'조리대4 가스레인지형');kit(m,43,12,WH,{sinks:[[26,4]]});hob(m,3,2,1)}
{const m=C.counter5=M(43,12,'조리대5 오픈 선반');m.mat='paint';const c='#9db5a1';m.b(0,0,0,1,12,12,c);m.b(42,0,0,1,12,12,c);m.b(21,0,0,1,12,12,c);m.b(1,0,1,41,12,1,c,L(c,.06));m.b(1,0,6,41,12,1,c,L(c,.06));m.mat=null;slab(m,0,0,12,43,12,1,L(WD,.12),L(WD,.12),[[26,4,12,6]]);sink_(m,26,4);hob(m,3,2)}
{const m=C.counter6=M(25,12,'조리대6 미니 주방');kit(m,25,12,WH,{doors:2,sinks:[[12,4]]});const h=m.b(2,3,13,9,7,0,TV);h.t(0,0,9,7,TV);cT(h,4,3,2,'#5a5b62')}
{const m=C.counter7=M(43,12,'조리대7 빌트인 오븐');const r=kit(m,43,12,'#e4e4e6',{sinks:[[26,4]]});r.s('S',2,2,17,7,'#3a3b40').s('S',4,3,13,4,'#55565c').s('S',4,8,13,1,MT);hob(m,2,2)}
{const m=C.counter8=M(43,12,'조리대8 식기세척기');const r=kit(m,43,12,'#5f6b78',{top:'#d9d6cf',sinks:[[18,4]]});r.s('S',33,1,10,9,'#c9ccd2').s('S',34,8,8,1,'#8f9196').s('S',41,9,1,1,'#7ad28a');hob(m,1,2)}
{const m=C.counter9=M(32,18,'조리대9 아일랜드');m.mat='paint';const c='#45464c';const r=m.b(0,2,1,32,14,11,c);r.s('S',0,10,32,1,D(c,.04));for(let i=1;i<3;i++)r.s('S',i*11-1,1,1,9,D(c,.12));m.b(1,3,0,30,12,1,D(c,.25));m.mat=null;m.b(0,0,12,32,18,1,'#eeeeee','#eeeeee').s('S',0,0,32,1,'#d9d9db')}
{const m=C.counter10=M(30,10,'조리대10 홈바');m.mat='wood';const c='#7a5a44';const r=m.b(0,0,0,30,8,13,c);for(let u=1;u<30;u+=3)r.s('S',u,1,1,11,D(c,.08));m.mat=null;m.b(0,0,13,30,10,1,'#3a3b40','#45464c')}
// 냉장고 2~10
{const m=C.fridge2=M(17,17,'냉장고2 양문형');m.mat='paint';const c='#c9ccd2';m.b(0,0,0,17,17,24,c).s('S',8,0,1,24,D(c,.14)).s('S',6,6,1,12,MT).s('S',10,6,1,12,MT).s('S',2,13,3,6,D(c,.18)).s('S',3,14,1,3,'#3a3b40')}
{const m=C.fridge3=M(16,15,'냉장고3 일반 2도어');m.mat='paint';const c=WH;m.b(0,0,0,16,15,24,c).s('S',0,17,16,1,D(c,.14)).s('S',13,19,1,4,MT).s('S',13,10,1,6,MT)}
{const m=C.fridge4=M(16,15,'냉장고4 상냉장 하냉동');m.mat='paint';const c='#e4e4e6';m.b(0,0,0,16,15,24,c).s('S',0,8,16,1,D(c,.14)).s('S',3,6,10,1,MT).s('S',13,12,1,7,MT)}
{const m=C.fridge5=M(10,10,'냉장고5 미니 1도어');m.mat='paint';const c='#9fb2c2';m.b(0,0,0,10,10,12,c).s('S',8,3,1,6,MT).s('S',0,0,10,1,D(c,.12))}
{const m=C.fridge6=M(18,13,'냉장고6 김치냉장고');m.mat='paint';const c='#e4e2de';const r=m.b(0,0,0,18,13,12,c);r.t(1,1,7,11,L(c,.03)).t(10,1,7,11,L(c,.03)).t(8,1,2,11,D(c,.06));r.s('S',2,9,14,1,D(c,.12)).s('S',7,10,4,1,'#3a3b40')}
{const m=C.fridge7=M(17,17,'냉장고7 비스포크 3도어');m.mat='paint';const c='#dcb3aa';m.b(0,0,0,17,17,24,c).s('S',0,9,17,1,D(c,.16)).s('S',8,0,1,9,D(c,.16))}
{const m=C.fridge8=M(14,13,'냉장고8 레트로');m.mat='paint';const c='#9db5a1';m.b(0,0,0,14,13,22,c).s('S',0,15,14,1,D(c,.14)).s('S',11,17,1,4,'#e2e3e5').s('S',11,9,1,4,'#e2e3e5').s('S',5,1,4,1,'#e2e3e5');m.b(1,1,0,12,11,1,'#8f9196')}
{const m=C.fridge9=M(12,14,'냉장고9 키친핏 슬림');m.mat='paint';const c='#eeebe6';m.b(0,0,0,12,14,26,c).s('S',1,5,1,16,D(c,.12)).s('S',0,0,10,1,D(c,.1))}
{const m=C.fridge10=M(10,11,'냉장고10 와인셀러');m.mat='paint';const c='#3a3b40';const r=m.b(0,0,0,10,11,18,c);r.s('S',1,2,8,15,'#2f3a44');for(let v=4;v<16;v+=4){r.s('S',1,v,8,1,'#55565c');for(let u=2;u<9;u+=2)r.s('S',u,v+1,1,2,'#7c3a44')}r.s('S',8,8,1,4,MT)}
// 식탁 2~10
{const m=C.dtable2=M(21,21,'식탁2 원형 4인');m.mat='wood';const c='#c8a882';[[4,4],[16,4],[4,16],[16,16]].forEach(([x,y])=>m.b(x,y,0,1,1,8,D(c,.06)));disk(m,10,10,10,8,1,c,L(c,.06))}
{const m=C.dtable3=M(18,14,'식탁3 2인 소형');m.mat='wood';const c='#b89a74';legs(m,0,0,18,14,9,D(c,.06));m.b(0,0,9,18,14,1,c,L(c,.06))}
{const m=C.dtable4=M(40,18,'식탁4 6인 긴 테이블');m.mat='wood';const c='#7a5a44';legs(m,1,1,38,16,9,D(c,.06));m.b(0,0,9,40,18,1,c,L(c,.06))}
{const m=C.dtable5=M(30,16,'식탁5 철제 다리');m.mat='metal';const k='#3a3b40';[[1,1],[1,14]].forEach(([x,y])=>{});m.b(2,1,0,1,14,1,k);m.b(27,1,0,1,14,1,k);m.b(2,7,1,1,2,8,k);m.b(27,7,1,1,2,8,k);m.b(2,7,8,26,2,1,k);m.mat='wood';m.b(0,0,9,30,16,1,'#c8a882',L('#c8a882',.06))}
{const m=C.dtable6=M(30,16,'식탁6 대리석 상판');m.mat='metal';legs(m,1,1,28,14,9,'#b9bcc2');m.mat='paint';const r=m.b(0,0,9,30,16,1,'#eeeeee','#eeeeee');r.t(4,3,6,1,'#d4d4d8').t(9,4,5,1,'#d4d4d8').t(18,9,7,1,'#d4d4d8').t(24,10,3,1,'#d4d4d8')}
{const m=C.dtable7=M(30,16,'식탁7 트레슬 다리');m.mat='wood';const c='#a88563';[2,26].forEach(x=>{m.b(x,1,0,2,14,1,D(c,.06));m.b(x,6,1,2,4,8,D(c,.06));m.b(x,2,8,2,12,1,D(c,.06))});m.b(4,7,4,22,2,1,D(c,.06));m.b(0,0,9,30,16,1,c,L(c,.06))}
{const m=C.dtable8=M(17,17,'식탁8 원형 카페 테이블');m.mat='metal';const k='#3a3b40';[[3,3],[13,3],[3,13],[13,13]].forEach(([x,y])=>m.b(x,y,0,1,1,8,k));m.mat='paint';disk(m,8,8,8,8,1,WH,L(WH,.02))}
{const m=C.dtable9=M(24,14,'식탁9 접이식 날개');m.mat='wood';const c='#c8a882';legs(m,4,1,16,12,9,D(c,.06));m.b(4,0,9,16,14,1,c,L(c,.06));m.b(3,0,3,1,14,7,c,L(c,.06));m.b(20,0,3,1,14,7,c,L(c,.06))}
{const m=C.dtable10=M(28,16,'식탁10 좌식 테이블');m.mat='wood';const c='#7a5a44';legs(m,1,1,26,14,3,D(c,.06),2);m.b(0,0,3,28,16,1,c,L(c,.06)).s('S',0,0,28,1,D(c,.08))}
// 스툴 2~10
{const m=C.stool2=M(9,9,'스툴2 원형 스툴');m.mat='wood';const c='#c8a882';legs(m,1,1,7,7,6,D(c,.06));disk(m,4,4,4,6,1,c,L(c,.06))}
{const m=C.stool3=M(9,9,'스툴3 바 스툴');m.mat='metal';const k='#3a3b40';legs(m,0,0,9,9,13,k);m.b(1,0,5,7,1,1,k);m.b(1,8,5,7,1,1,k);m.b(0,1,5,1,7,1,k);m.b(8,1,5,1,7,1,k);m.mat='wood';m.b(0,0,13,9,9,1,'#b89a74',L('#b89a74',.06))}
{const m=C.stool4=M(8,8,'스툴4 철제 스툴');m.mat='metal';const k='#5f6b78';legs(m,0,0,8,8,6,k);m.b(0,0,6,8,8,1,k,L(k,.1))}
{const m=C.stool5=M(9,9,'스툴5 사각 푸프');m.mat='fabric';const c='#dcd2bf';m.b(0,0,0,9,9,6,c,L(c,.06)).s('S',0,0,9,1,D(c,.08)).t(4,1,1,7,D(c,.04)).t(1,4,7,1,D(c,.04))}
{const m=C.stool6=M(9,9,'스툴6 원형 푸프');m.mat='fabric';const c='#9db5a1';disk(m,4,4,4,0,6,c,L(c,.06))}
{const m=C.stool7=M(8,8,'스툴7 플라스틱 스택');m.mat='paint';const c='#c27f69';m.b(0,0,0,8,8,6,c,L(c,.06)).s('S',2,0,4,4,D(c,.2)).t(3,3,2,2,D(c,.1))}
{const m=C.stool8=M(10,10,'스툴8 스텝 스툴');m.mat='paint';const c=WH;m.b(0,0,0,10,5,8,c,L(c,.03));m.b(0,5,0,10,5,4,c,L(c,.03)).s('S',3,1,4,2,D(c,.14))}
{const m=C.stool9=M(9,9,'스툴9 라탄 스툴');m.mat='wood';const c='#c9a86e';const r=m.b(0,0,0,9,9,6,c,L(c,.06));for(let u=1;u<9;u+=2)r.s('S',u,0,1,6,D(c,.1));r.t(1,1,7,7,L(c,.1))}
{const m=C.stool10=M(9,9,'스툴10 통나무 스툴');m.mat='wood';const c='#a88563';disk(m,4,4,4,0,7,c,'#d8c3a0');m.b(3,3,7,3,3,0,'#d8c3a0').t(0,0,3,3,'#c4ab86').t(1,1,1,1,'#d8c3a0')}

// 소파 2~10
function eqSplit(T,n){const b=Math.floor(T/n),w=Array(n).fill(b);let r=T-b*n;const mid=(n-1)/2;const ord=[...Array(n).keys()].sort((a,c)=>Math.abs(a-mid)-Math.abs(c-mid));if(r%2&&n%2===0){w[n/2]++;r--}let i=n%2?0:0;if(n%2&&r%2){w[Math.floor(mid)]++;r--}let a=0,c=n-1;while(r>0){w[a]++;w[c]++;r-=2;a++;c--}return w}
function sofaF(m,W,Dp,f,o={}){const sd=D(f,.06),sa=D(f,.1),aw=o.arm??4,bh=o.bh??13,lg=o.legs??1;if(lg){m.mat=o.legMat||null;[[1,1],[W-3,1],[1,Dp-3],[W-3,Dp-3]].forEach(([x,y])=>m.b(x,y,0,2,2,lg,o.legC||'#6e6f75'))}m.mat='fabric';const z0=lg;m.b(0,0,z0,W,4,bh,sa);if(aw){m.b(0,4,z0,aw,Dp-4,o.ah??9,sa);m.b(W-aw,4,z0,aw,Dp-4,o.ah??9,sa)}m.b(aw,4,z0,W-2*aw,Dp-4,3,sd);const n=o.n??Math.max(1,Math.round((W-2*aw)/12));const IW=W-2*aw;const cws=eqSplit(IW-(n-1),n);const cuts=[];{let x=aw;for(let i=0;i<n-1;i++){x+=cws[i]+1;cuts.push(x)}}let prev=aw;[...cuts,W-aw].forEach((cx,i)=>{const w=cx-prev;const isCut=i<cuts.length;const ww=isCut?w-1:w;m.b(prev,9,z0+3,ww,Dp-9,3,f,L(f,.06)).s('S',0,0,ww,1,sd);if(o.back!==false)m.b(prev,4,z0+3,ww,5,bh-4,sd,L(sd,.08)).t(0,0,ww,1,L(sd,.14));if(isCut){m.b(cx-1,9,z0+3,1,Dp-9,2,D(f,.04),D(f,.04));if(o.back!==false)m.b(cx-1,4,z0+3,1,5,bh-5,D(sd,.04),D(sd,.04))}prev=cx})}
{const m=C.sofa2=M(31,19,'소파2 2인용');sofaF(m,31,19,'#9fb2c2')}
{const m=C.sofa3=M(44,28,'소파3 L자 카우치');sofaF(m,44,19,'#a2a2a6');m.mat='fabric';const f='#a2a2a6';m.b(28,19,1,16,9,3,D(f,.06));m.b(28,19,4,16,9,3,f,L(f,.06)).s('S',0,0,16,1,D(f,.06));m.b(40,19,1,4,9,9,D(f,.1));m.mat=null;m.b(41,26,0,2,2,1,'#6e6f75');m.b(29,26,0,2,2,1,'#6e6f75')}
{const m=C.sofa4=M(44,19,'소파4 체스터필드');const f='#a8644f';sofaF(m,44,19,f,{bh:11,ah:11,arm:5,legC:'#5e4030',n:3});const b=m.bs[m.bs.length-1];for(const B of m.bs)if(B.h===11&&B.y===0)for(let u=3;u<41;u+=4)B.dec.push({f:'S',u,v:3,w:1,h:1,c:D(f,.18)},{f:'S',u:u+2,v:6,w:1,h:1,c:D(f,.18)})}
{const m=C.sofa5=M(42,18,'소파5 모듈 소파');sofaF(m,42,18,'#dcd2bf',{arm:0,n:3,legs:0,bh:11})}
{const m=C.sofa6=M(44,19,'소파6 원목 프레임');const w='#b89a74';m.mat='wood';[[0,0,13],[42,0,13],[0,17,9],[42,17,9]].forEach(([x,y,h])=>m.b(x,y,0,2,2,h,w));[0,42].forEach(x=>{const p=m.b(x,2,2,2,15,7,w,L(w,.06));for(let u=2;u<15;u+=3)p.s('W',u,0,1,6,D(w,.1)).s('E',u,0,1,6,D(w,.1))});m.b(2,1,2,40,17,1,w);m.b(2,0,3,40,2,1,w);m.b(2,0,12,40,2,1,w);[9,17,25,33].forEach(x=>m.b(x,0,3,2,2,9,w));m.mat='fabric';const f='#9db5a1';[[2,13],[16,12],[29,13]].forEach(([a,ww],i)=>{m.b(a,7,3,ww,11,3,f,L(f,.06)).s('S',0,0,ww,1,D(f,.06));m.b(a,2,3,ww,5,8,D(f,.06),L(f,.02));if(i<2){const b=a+ww;m.b(b,7,3,1,11,2,D(f,.04),D(f,.04));m.b(b,2,3,1,5,7,D(f,.1),D(f,.1))}})}
{const m=C.sofa7=M(16,19,'소파7 1인 리클라이너');sofaF(m,16,19,'#55565c',{arm:3,n:1,ah:10,bh:15,legs:0})}
{const m=C.sofa8=M(42,20,'소파8 좌식 소파');sofaF(m,42,20,'#c27f69',{arm:0,legs:0,bh:9,n:3})}
{const m=C.sofa9=M(43,19,'소파9 벨벳 채널');const f='#46557a';sofaF(m,43,19,f,{arm:4,ah:9,bh:13,n:2,legC:'#c9b48a'});for(const B of m.bs)if(B.y===4&&B.h===9&&B.w>2){const w=B.w,p=[4,3,5,6].find(p=>(w+1)%(p+1)===0)||4;for(let u=p;u<w-1;u+=p+1)B.dec.push({f:'S',u,v:1,w:1,h:8,c:D(f,.1)})}}
{const m=C.sofa10=M(40,20,'소파10 소파베드');m.mat='wood';const w='#c8a882';legs(m,0,0,40,20,3,w,2);m.b(0,0,3,40,20,2,w,L(w,.06));m.mat='fabric';const f='#b4b3ae';m.b(1,1,5,38,18,3,f,L(f,.06)).s('S',0,0,38,1,D(f,.06)).t(0,9,38,1,D(f,.06));m.b(1,0,5,38,3,7,D(f,.04))}
// 커피테이블 2~10
{const m=C.ctable2=M(15,15,'커피테이블2 원형');m.mat='wood';const c='#c8a882';[[3,3],[11,3],[3,11],[11,11]].forEach(([x,y])=>m.b(x,y,0,1,1,5,D(c,.06)));disk(m,7,7,7,5,1,c,L(c,.06))}
{const m=C.ctable3=M(26,12,'커피테이블3 통원목');m.mat='wood';const c='#8a6a52';m.b(1,1,0,3,10,4,D(c,.06));m.b(22,1,0,3,10,4,D(c,.06));m.b(0,0,4,26,12,2,c,L(c,.06)).t(3,4,8,1,D(c,.05)).t(14,7,9,1,D(c,.05))}
{const m=C.ctable4=M(24,12,'커피테이블4 유리 상판');m.mat='metal';const k='#b9bcc2';m.b(0,0,0,1,12,6,k);m.b(23,0,0,1,12,6,k);m.b(1,0,0,22,1,1,k);m.b(1,11,0,22,1,1,k);m.mat=null;m.b(0,0,6,24,12,1,GL,L(GL,.04)).s('S',0,0,24,1,'#a9c4d4')}
{const m=C.ctable5=M(24,12,'커피테이블5 서랍 수납형');m.mat='wood';const c='#c8a882';const r=m.b(0,0,1,24,12,6,c,L(c,.06));r.s('S',1,1,10,3,L(c,.05)).s('S',13,1,10,3,L(c,.05)).s('S',5,2,2,1,D(c,.25)).s('S',17,2,2,1,D(c,.25));m.b(1,1,0,22,10,1,D(c,.2))}
{const m=C.ctable6=M(15,15,'커피테이블6 대리석 원형');m.mat='metal';const k='#c9b48a';[[3,3],[11,3],[3,11],[11,11]].forEach(([x,y])=>m.b(x,y,0,1,1,5,k));m.mat='paint';disk(m,7,7,7,5,1,'#eeeeee','#eeeeee');m.b(4,5,6,5,1,0,'#d4d4d8').t(0,0,5,1,'#d4d4d8')}
{const m=C.ctable7=M(31,12,'커피테이블7 네스팅 2개');m.mat='wood';const c='#7a5a44',c2='#87664e';legs(m,0,0,22,12,7,D(c,.06));m.b(0,0,7,22,12,1,c,L(c,.06)).s('S',0,0,22,1,D(c,.1));[[30,1],[30,10]].forEach(([x,y])=>m.b(x,y,0,1,1,5,D(c2,.08)));m.b(18,1,5,4,10,1,c2,L(c2,.06)).s('S',0,0,4,1,D(c2,.12));m.b(22,1,5,9,10,1,c2,L(c2,.06)).s('S',0,0,9,1,D(c2,.12))}
{const m=C.ctable8=M(22,12,'커피테이블8 트레이형');m.mat='wood';const c='#c9a86e';legs(m,1,1,20,10,5,D(c,.06));m.b(0,0,5,22,12,1,c,L(c,.06));m.b(0,0,6,22,1,1,c);m.b(0,11,6,22,1,1,c);m.b(0,1,6,1,10,1,c);m.b(21,1,6,1,10,1,c)}
{const m=C.ctable9=M(22,14,'커피테이블9 접이식 좌식');m.mat='wood';const c='#a88563';m.b(1,2,0,1,10,3,D(c,.06));m.b(20,2,0,1,10,3,D(c,.06));m.b(0,0,3,22,14,1,c,L(c,.06)).s('S',0,0,22,1,D(c,.08))}
{const m=C.ctable10=M(24,13,'커피테이블10 트렁크형');m.mat='wood';const c='#7a5a44';const r=m.b(0,0,0,24,13,7,c,L(c,.06));r.s('S',0,2,24,1,'#5e4030').s('S',0,5,24,1,'#5e4030').s('S',11,3,2,2,'#c9b48a');r.t(3,0,1,13,D(c,.08)).t(20,0,1,13,D(c,.08))}

// 거실장 2~10
{const m=C.tvstand2=M(32,9,'거실장2 낮은 원목 다리형');m.mat='wood';const c='#c8a882';legs(m,1,1,30,7,3,D(c,.06));const r=m.b(0,0,3,32,9,5,c,L(c,.06));r.s('S',1,1,14,3,D(c,.2)).s('S',17,1,14,3,L(c,.05)).s('S',23,2,2,1,D(c,.25))}
{const m=C.tvstand3=M(35,8,'거실장3 화이트 롱');m.mat='paint';const r=m.b(0,0,1,35,8,5,WH,L(WH,.02));[8,17,26].forEach(u=>r.s('S',u,0,1,5,D(WH,.1)));m.b(1,1,0,33,6,1,D(WH,.2))}
{const m=C.tvstand4=M(32,9,'거실장4 철제+원목 선반');m.mat='metal';legs(m,0,0,32,9,8,'#3a3b40');m.mat='wood';const c='#a88563';m.b(0,0,1,32,9,1,c,L(c,.06));m.b(0,0,7,32,9,1,c,L(c,.06))}
{const m=C.tvstand5=M(31,9,'거실장5 3단 서랍');m.mat='wood';const c='#7a5a44';const r=m.b(0,0,1,31,9,7,c,L(c,.06));for(let i=0;i<3;i++){r.s('S',1+i*10,1,9,5,L(c,.05)).s('S',4+i*10,3,3,1,D(c,.25))}m.b(1,1,0,29,7,1,D(c,.2))}
{const m=C.tvstand6=M(32,9,'거실장6 라탄 도어');m.mat='wood';const c='#c8a882';legs(m,1,1,30,7,2,D(c,.06));const r=m.b(0,0,2,32,9,6,c,L(c,.06));r.s('S',1,1,14,4,RT).s('S',17,1,14,4,RT);for(let k=2;k<15;k+=2){r.s('S',k,1,1,4,D(RT,.12)).s('S',31-k,1,1,4,D(RT,.12))}}
{const m=C.tvstand7=M(33,8,'거실장7 벽걸이형');m.mat='paint';const c='#45464c';const r=m.b(0,0,4,33,8,5,c,L(c,.06));r.s('S',0,0,33,1,D(c,.1)).s('S',12,1,9,3,D(c,.12)).s('S',12,3,9,1,D(c,.18)).s('S',3,2,6,1,D(c,.1)).s('S',24,2,6,1,D(c,.1))}
{const m=C.tvstand8=M(32,9,'거실장8 상단 선반형');m.mat='wood';const c='#b89a74';const r=m.b(0,0,0,32,9,6,c,L(c,.06));r.s('S',1,1,14,4,L(c,.05)).s('S',17,1,14,4,L(c,.05));m.b(0,0,6,2,9,14,c);m.b(30,0,6,2,9,14,c);m.b(2,0,19,28,9,1,c,L(c,.06))}
{const m=C.tvstand9=M(32,9,'거실장9 슬라이딩 도어');m.mat='paint';const c='#9db5a1';const r=m.b(0,0,1,32,9,6,c,L(c,.06));r.s('S',0,0,16,6,L(c,.05)).s('S',13,2,1,2,D(c,.2)).s('S',18,2,1,2,D(c,.2));m.b(1,1,0,30,7,1,D(c,.2))}
{const m=C.tvstand10=M(32,9,'거실장10 빈티지 다리');m.mat='wood';const c='#8a6a52';[[2,2],[29,2],[2,6],[29,6]].forEach(([x,y])=>m.b(x,y,0,1,1,3,D(c,.06)));const r=m.b(0,0,3,32,9,5,c,L(c,.06));r.s('S',1,1,9,3,L(c,.05)).s('S',11,1,10,3,D(c,.15)).s('S',22,1,9,3,L(c,.05)).s('S',5,2,1,1,'#c9b48a').s('S',26,2,1,1,'#c9b48a')}
// 신발장 2~10
{const m=C.shoes2=M(17,9,'신발장2 높은 2도어');m.mat='paint';const c=WH;const r=m.b(0,0,1,17,9,26,c);r.s('S',8,0,1,26,D(c,.12)).s('S',6,10,1,4,MT).s('S',10,10,1,4,MT);m.b(1,1,0,15,7,1,D(c,.2))}
{const m=C.shoes3=M(22,7,'신발장3 오픈 신발 선반');m.mat='metal';legs(m,0,0,22,7,12,'#3a3b40');[2,6,10].forEach(z=>m.b(1,0,z,20,7,1,'#3a3b40',L('#3a3b40',.1)))}
{const m=C.shoes4=M(22,9,'신발장4 벤치형');m.mat='wood';const c='#c8a882';const r=m.b(0,0,0,22,9,7,c,L(c,.06));r.s('S',1,1,20,2,D(c,.2)).s('S',1,4,20,2,D(c,.2));m.mat='fabric';const f='#9fb2c2';m.b(0,0,7,22,9,2,f,L(f,.06)).s('S',0,0,22,1,D(f,.06))}
{const m=C.shoes5=M(24,5,'신발장5 슬림 틸트형');m.mat='paint';const c='#e4e2de';const r=m.b(0,0,1,24,5,18,c);[1,7,13].forEach(v=>r.s('S',0,v+4,24,1,D(c,.12)).s('S',10,v+2,4,1,MT));m.b(1,1,0,22,3,1,D(c,.2))}
{const m=C.shoes6=M(22,8,'신발장6 원목 사다리 선반');m.mat='wood';const c='#a88563';m.b(0,0,0,1,8,12,c);m.b(21,0,0,1,8,12,c);[[0,8,1],[1,6,5],[2,4,9]].forEach(([y,d,z])=>m.b(1,y,z,20,d,1,c,L(c,.06)))}
{const m=C.shoes7=M(20,9,'신발장7 거울 도어');m.mat='wood';const c='#7a5a44';const r=m.b(0,0,1,20,9,24,c);r.s('S',1,1,8,22,'#c9d6dd').s('S',11,1,8,22,L(c,.04)).s('S',12,10,1,4,MT);m.b(1,1,0,18,7,1,D(c,.2))}
{const m=C.shoes8=M(21,9,'신발장8 루버 도어');m.mat='paint';const c='#dcd2bf';const r=m.b(0,0,1,21,9,12,c);r.s('S',10,0,1,12,D(c,.12));for(let v=1;v<11;v+=2)r.s('S',1,v,9,1,D(c,.1)).s('S',11,v,9,1,D(c,.1));m.b(1,1,0,19,7,1,D(c,.2))}
{const m=C.shoes9=M(22,8,'신발장9 큐브 수납');m.mat='paint';const c=WH;const r=m.b(0,0,0,22,8,15,c);for(let i=0;i<3;i++)for(let j=0;j<2;j++)r.s('S',1+i*7,1+j*7,6,6,D(c,.16)).s('S',1+i*7,6+j*7,6,1,D(c,.24)).s('S',1+i*7,1+j*7,6,1,L(c,.05))}
{const m=C.shoes10=M(24,9,'신발장10 패브릭 정리함');m.mat='metal';const k='#8f9196';legs(m,0,0,24,9,16,k);m.b(0,0,7,24,9,1,k);m.mat='fabric';const f='#dcd2bf';[1,13].forEach(x=>{m.b(x,0,1,10,9,6,f,L(f,.06)).s('S',3,4,4,1,D(f,.12));m.b(x,0,9,10,9,6,f,L(f,.06)).s('S',3,4,4,1,D(f,.12))})}
// 우산꽂이 2~10
function umbs(m,x,y,z){m.mat=null;m.b(x,y,z,1,1,6,TV);m.b(x,y-1,z+6,3,1,1,TV);m.b(x+2,y+1,z,1,1,8,'#c84b4b');m.b(x+1,y+1,z+8,2,1,1,'#c84b4b')}
{const m=C.umb2=M(5,5,'우산꽂이2 철제 메쉬');m.mat='metal';const r=m.b(0,0,0,5,5,8,'#45464c');for(let v=1;v<7;v+=2)for(let u=1;u<4;u+=2)r.s('S',u,v,1,1,D('#45464c',.08));r.t(1,1,3,3,D('#45464c',.1))}
{const m=C.umb3=M(6,6,'우산꽂이3 원목 사각');m.mat='wood';const r=m.b(0,0,0,6,6,8,'#b89a74');r.t(1,1,4,4,D('#b89a74',.25))}
{const m=C.umb4=M(7,7,'우산꽂이4 세라믹');m.mat='paint';disk(m,3,3,3,0,8,'#9fb2c2');m.b(2,2,8,3,3,0,'#5f6b78').t(0,0,3,3,'#5f6b78')}
{const m=C.umb5=M(8,6,'우산꽂이5 프레임+물받이');m.mat='metal';const k='#3a3b40';m.b(0,0,0,8,6,1,k,L(k,.1));legs(m,0,0,8,6,9,k);m.b(0,0,8,8,1,1,k);m.b(0,5,8,8,1,1,k)}
{const m=C.umb6=M(7,7,'우산꽂이6 라탄 바구니');m.mat='wood';const r=m.b(0,0,0,7,7,7,RT);for(let u=0;u<7;u+=2)r.s('S',u,0,1,7,D(RT,.12));r.t(1,1,5,5,D(RT,.25))}
{const m=C.umb7=M(7,7,'우산꽂이7 철제 링 스탠드');m.mat='metal';const k='#3a3b40';m.b(0,0,0,7,7,1,k,L(k,.1)).t(1,1,5,5,D(k,.15));legs(m,0,0,7,7,10,k);m.b(0,0,9,7,1,1,k);m.b(0,6,9,7,1,1,k);m.b(0,1,9,1,5,1,k);m.b(6,1,9,1,5,1,k)}
{const m=C.umb8=M(6,6,'우산꽂이8 투명 아크릴');m.mat=null;m.b(0,0,0,6,6,8,'#d9e6ee').t(1,1,4,4,'#c3d4de')}
{const m=C.umb9=M(7,7,'우산꽂이9 콘크리트');m.mat='paint';const r=m.b(0,0,0,7,7,7,'#a2a2a6');r.t(1,1,5,5,D('#a2a2a6',.2)).s('S',2,3,1,1,D('#a2a2a6',.06)).s('S',5,1,1,1,D('#a2a2a6',.06))}
{const m=C.umb10=M(5,5,'우산꽂이10 슬림 원통');m.mat='paint';disk(m,2,2,2,0,11,'#c27f69');m.b(1,1,11,3,3,0,D('#c27f69',.2)).t(0,0,3,3,D('#c27f69',.2))}

// 세탁기 2~10
function drum(r,cx,cv,rad,c){c=c||'#d7d9dd';cS(r,'S',cx,cv,rad,D(c,.07));cS(r,'S',cx,cv,rad-1,'#4f5660')}
{const m=C.washer2=M(14,14,'세탁기2 통돌이');m.mat='paint';const c=WH;const r=m.b(0,0,0,14,14,13,c);r.s('S',0,0,14,1,D(c,.1));r.t(1,4,12,9,L(c,.02)).t(3,6,8,1,D(c,.1)).t(6,11,2,1,MT);m.b(0,0,13,14,4,2,c).s('S',2,0,3,1,'#3a3b40').s('S',9,0,3,1,'#7ad28a')}
{const m=C.washer3=M(15,15,'세탁기3 세탁+건조 스택');m.mat='paint';const c='#d7d9dd';[0,13].forEach(z=>{const a=m.b(0,0,z,15,15,13,c);drum(a,7,5,4,c);a.s('S',0,11,15,2,'#e4e6e9').s('S',6,11,3,1,'#3a3b40')})}
{const m=C.washer4=M(11,11,'세탁기4 미니 세탁기');m.mat='paint';const c='#9fb2c2';const r=m.b(0,0,0,11,11,10,c);drum(r,5,4,3,c);r.s('S',0,8,11,2,L(c,.06)).s('S',4,8,3,1,'#3a3b40')}
{const m=C.washer5=M(15,15,'세탁기5 그리지오');m.mat='paint';const c='#5a5d63';const r=m.b(0,0,0,15,15,13,c);drum(r,7,5,4,c);r.s('S',0,10,15,3,D(c,.06)).s('S',2,11,3,1,'#2f3035').s('S',10,11,3,1,'#7fd6e8')}
{const m=C.washer6=M(14,15,'세탁기6 건조기');m.mat='paint';const c='#e4e2de';const r=m.b(0,0,0,14,15,13,c);r.s('S',3,2,8,7,'#b5b8be').s('S',4,3,6,5,'#4a4f58').s('S',5,4,4,3,'#7f97aa').s('S',0,10,14,3,L(c,.04)).s('S',8,11,3,1,'#3a3b40').s('S',2,11,3,1,D(c,.1))}
{const m=C.washer7=M(15,15,'세탁기7 워시타워');m.mat='paint';const c='#d7d9dd';const r=m.b(0,0,0,15,15,28,c);drum(r,7,5,4,c);r.s('S',0,12,15,4,D(c,.04)).s('S',4,13,7,2,'#3a3b40').s('S',7,14,1,1,'#7fd6e8');drum(r,7,21,4,c)}
{const m=C.washer8=M(15,15,'세탁기8 트윈워시');m.mat='paint';const c=WH;const a=m.b(0,0,0,15,15,5,c);a.s('S',1,1,13,3,D(c,.06)).s('S',6,2,3,1,MT);const b=m.b(0,0,5,15,15,13,c);drum(b,7,5,4,c);b.s('S',0,10,15,3,L(c,.02)).s('S',6,11,3,1,'#3a3b40')}
{const m=C.washer9=M(13,13,'세탁기9 레트로');m.mat='paint';const c='#9db5a1';const r=m.b(0,0,0,13,13,12,c);drum(r,6,5,4,c);r.s('S',0,10,13,2,L(c,.06)).s('S',2,10,2,1,'#e2e3e5').s('S',9,10,2,1,'#e2e3e5')}
{const m=C.washer10=M(12,14,'세탁기10 의류관리기');m.mat='paint';const c='#45464c';const r=m.b(0,0,0,12,14,32,c);r.s('S',1,2,10,28,'#2f3035').s('S',2,26,1,3,'#55565c').s('S',9,14,1,6,'#8f9196').s('S',4,30,4,1,'#7fd6e8')}
// 빨래건조대 2~10
{const m=C.rack2=M(16,8,'건조대2 X자 소형');m.mat='metal';const k='#9aa0aa';let py=null;for(let z=0;z<10;z++){const y=Math.round(z*7/9);[[y],[7-y]].forEach(([yy])=>{m.b(0,yy,z,1,1,1,k);m.b(15,yy,z,1,1,1,k)});if(py!==null&&py!==y){m.b(0,py,z,1,1,1,k);m.b(15,py,z,1,1,1,k);m.b(0,7-py,z,1,1,1,k);m.b(15,7-py,z,1,1,1,k)}py=y}m.b(0,0,10,1,8,1,k);m.b(15,0,10,1,8,1,k);[0,2,4,6,7].forEach(y=>m.b(1,y,10,14,1,1,k))}
{const m=C.rack3=M(34,14,'건조대3 날개형 대형');m.mat='metal';const k='#9aa0aa';m.b(8,5,0,1,4,14,k);m.b(25,5,0,1,4,14,k);m.b(8,2,14,18,1,1,k);m.b(8,11,14,18,1,1,k);m.b(8,3,14,1,8,1,k);m.b(25,3,14,1,8,1,k);[5,7,9].forEach(y=>m.b(9,y,14,16,1,1,k));m.b(0,2,11,8,1,1,k);m.b(0,11,11,8,1,1,k);m.b(26,2,11,8,1,1,k);m.b(26,11,11,8,1,1,k);[0,2,4,6].forEach(x=>{m.b(x,3,11,1,8,1,k);m.b(33-x,3,11,1,8,1,k)});m.b(7,2,12,1,1,3,k);m.b(7,11,12,1,1,3,k);m.b(26,2,12,1,1,3,k);m.b(26,11,12,1,1,3,k)}
{const m=C.rack4=M(8,8,'건조대4 스탠드 옷걸이');m.mat='metal';const k='#3a3b40';m.b(1,3,0,6,2,1,k);m.b(3,1,0,2,6,1,k);m.b(3,3,1,2,2,26,k);[[1,3,2,1],[5,3,2,1],[3,1,2,2],[3,5,2,2]].forEach(([x,y,w,d])=>m.b(x,y,25,w,d,1,k))}
{const m=C.rack5=M(12,9,'건조대5 원목 사다리');m.mat='wood';const c='#c8a882';const Y=z=>Math.round(8-z*6/23);let py=null;for(let z=0;z<24;z++){const y=Y(z);m.b(0,y,z,1,1,1,c);m.b(11,y,z,1,1,1,c);if(py!==null&&py!==y){m.b(0,py,z,1,1,1,c);m.b(11,py,z,1,1,1,c)}py=y}[4,10,16,22].forEach(z=>m.b(1,Y(z),z,10,1,1,c))}
{const m=C.rack6=M(23,9,'건조대6 3단 건조대');m.mat='metal';const k='#d9dade';legs(m,0,0,23,9,16,k);[5,10,15].forEach(z=>{m.b(0,0,z,23,1,1,k);m.b(0,8,z,23,1,1,k);for(let x=2;x<22;x+=3)m.b(x,1,z,1,7,1,k)})}
{const m=C.rack7=M(25,9,'건조대7 행거형');m.mat='metal';const k='#9aa0aa';m.b(0,3,0,1,3,22,k);m.b(24,3,0,1,3,22,k);m.b(0,0,0,1,9,1,k);m.b(24,0,0,1,9,1,k);m.b(1,4,21,23,1,1,k);for(let x=4;x<22;x+=4){m.b(x,4,19,1,1,2,'#c9ccd2');m.b(x-1,4,18,3,1,1,'#c9ccd2')}}
{const m=C.rack8=M(10,10,'건조대8 원형 집게');m.mat='metal';const k='#9aa0aa';m.b(4,4,0,2,2,1,k);m.b(4,4,1,2,2,22,k);m.b(1,1,22,8,8,1,k,L(k,.05)).t(1,1,6,6,'#6e6e73');[1,3,6,8].forEach(i=>{m.b(i,1,20,1,1,2,'#e0a9a6');m.b(i,8,20,1,1,2,'#9fd0c4')})}
{const m=C.rack9=M(14,6,'건조대9 수건 건조대');m.mat='metal';const k='#c9ccd2';m.b(0,1,0,1,4,1,k);m.b(13,1,0,1,4,1,k);m.b(0,2,1,1,2,16,k);m.b(13,2,1,1,2,16,k);[6,11,16].forEach(z=>m.b(1,2,z,12,2,1,k))}
{const m=C.rack10=M(24,10,'건조대10 바퀴 이동식');m.mat='metal';const k='#9aa0aa';[[0,0],[23,0],[0,9],[23,9]].forEach(([x,y])=>{m.b(x,y,0,1,1,1,'#3a3b40');m.b(x,y,1,1,1,13,k)});[0,4,9].forEach(y=>m.b(0,y,14,24,1,1,k));[0,23].forEach(x=>m.b(x,1,14,1,8,1,k));m.b(0,0,4,24,10,1,k,L(k,.05))}
// 실외기 2~10
function fan(r,cx,cv,rad){cS(r,'S',cx,cv,rad,'#b5b7bc');cS(r,'S',cx,cv,rad-1,'#d0d2d6');cS(r,'S',cx,cv,Math.max(1,rad-3),'#b5b7bc');r.s('S',cx-rad+1,cv,rad*2-1,1,'#a2a4a9').s('S',cx,cv-rad+1,1,rad*2-1,'#a2a4a9').s('S',cx-1,cv-1,3,3,'#8f9196')}
{const m=C.ac2=M(20,9,'실외기2 대형 2팬');m.mat='paint';const r=m.b(0,0,1,20,9,22,'#e2e2e4');fan(r,9,6,5);fan(r,9,16,5);for(let j=1;j<21;j+=2)r.s('S',16,j,3,1,'#c4c6ca');m.b(1,1,0,18,7,1,'#8f9196')}
{const m=C.ac3=M(14,6,'실외기3 소형');m.mat='paint';const r=m.b(0,0,1,14,6,9,'#e2e2e4');fan(r,6,4,4);for(let j=1;j<8;j+=2)r.s('S',11,j,2,1,'#c4c6ca');m.b(1,1,0,12,4,1,'#8f9196')}
{const m=C.ac4=M(17,8,'실외기4 수직 2팬');m.mat='paint';const r=m.b(0,0,1,17,8,24,'#d9d6cf');fan(r,8,6,5);fan(r,8,17,5);m.b(1,1,0,15,6,1,'#8f9196')}
{const m=C.ac5=M(20,10,'실외기5 앵글 받침대');m.mat='metal';const k='#5f6b78';legs(m,0,0,20,10,6,k);m.b(0,0,5,20,10,1,k);m.mat='paint';const r=m.b(1,1,6,18,8,11,'#e2e2e4');fan(r,7,5,5);for(let j=1;j<11;j+=2)r.s('S',14,j,3,1,'#c4c6ca')}
{const m=C.ac6=M(19,9,'실외기6 덮개 씌운');m.mat='fabric';const c='#8a8a52';m.b(0,0,0,19,9,12,c,L(c,.06)).s('S',0,0,19,1,D(c,.1)).s('S',3,4,13,1,D(c,.06)).s('S',8,1,3,1,L(c,.1))}
{const m=C.ac7=M(19,19,'실외기7 시스템형(상부팬)');m.mat='paint';const r=m.b(0,0,1,19,19,14,'#e2e2e4');for(let j=1;j<13;j+=2)r.s('S',1,j,17,1,'#c4c6ca');const t=m.b(2,2,15,15,15,0,'#b5b7bc');cT(t,7,7,6,'#b5b7bc');cT(t,7,7,5,'#d0d2d6');cT(t,7,7,2,'#b5b7bc');t.t(1,7,13,1,'#a2a4a9').t(7,1,1,13,'#a2a4a9');m.b(1,1,0,17,17,1,'#8f9196')}
{const m=C.ac8=M(18,10,'실외기8 벽 앵글 거치');m.mat='metal';const k='#5f6b78';m.b(1,0,6,1,10,1,k);m.b(16,0,6,1,10,1,k);m.b(1,0,2,1,1,4,k);m.b(16,0,2,1,1,4,k);m.mat='paint';const r=m.b(0,1,7,18,8,11,'#e2e2e4');fan(r,7,5,5)}
{const m=C.ac9=M(18,8,'실외기9 오래된 베이지');m.mat='paint';const c='#d6cdb8';const r=m.b(0,0,1,18,8,11,c);for(let j=1;j<11;j+=2)r.s('S',1,j,11,1,D(c,.1));for(let u=13;u<17;u++)r.s('S',u,2,1,7,D(c,.06));r.s('S',2,1,2,1,'#a8644f').s('S',9,6,1,2,'#a8644f');m.b(1,1,0,16,6,1,'#8f9196')}
{const m=C.ac10=M(22,8,'실외기10 배관 커버');m.mat='paint';const r=m.b(0,0,1,18,8,11,'#e2e2e4');fan(r,7,5,5);for(let j=1;j<11;j+=2)r.s('S',14,j,3,1,'#c4c6ca');m.b(1,1,0,16,6,1,'#8f9196');m.b(18,2,0,4,4,24,'#eeebe6').s('S',0,8,4,1,D('#eeebe6',.06))}
// 욕조 2~10
{const m=C.tub2=M(26,26,'욕조2 코너형');m.mat='paint';tubWalls(m,26,26,9,WH,3);m.mat=null;m.b(3,3,0,20,20,2,'#e1e8ee','#e1e8ee').t(0,0,20,1,D('#e1e8ee',.16));m.b(22,0,9,3,3,2,MT)}
{const m=C.tub3=M(22,15,'욕조3 반신욕조');m.mat='paint';tubWalls(m,22,15,11,WH,2);m.mat=null;m.b(2,2,0,18,11,2,'#e1e8ee','#e1e8ee').t(0,0,18,1,D('#e1e8ee',.16));m.b(17,0,11,3,2,2,MT)}
{const m=C.tub4=M(30,15,'욕조4 독립형');m.mat='paint';const c=WH;[[1,1],[27,1],[1,12],[27,12]].forEach(([x,y])=>m.b(x,y,0,2,2,2,'#c9b48a'));m.b(1,0,2,28,2,9,c).s('S',0,3,28,6,D(c,.2));m.b(0,2,2,2,11,9,c).s('E',0,3,11,6,D(c,.2));m.b(28,2,2,2,11,9,c).s('W',0,3,11,6,D(c,.2));m.b(1,13,2,28,2,9,c).s('S',0,0,28,1,D(c,.06)).s('N',0,3,28,6,D(c,.2));m.mat=null;m.b(2,2,2,26,11,2,'#e1e8ee','#e1e8ee').t(0,0,26,1,D('#e1e8ee',.16));m.b(14,0,11,2,1,3,'#c9b48a')}
{const m=C.tub5=M(26,15,'욕조5 히노키 원목');m.mat='wood';tubWalls(m,26,15,10,'#d8c3a0',2);m.mat=null;m.b(2,2,0,22,11,2,'#e2d2b4','#e2d2b4').t(0,0,22,1,D('#e2d2b4',.16))}
{const m=C.tub6=M(18,18,'욕조6 샤워부스');m.mat=null;m.b(0,0,0,18,18,1,'#e4e6e9',L('#e4e6e9',.02)).t(8,8,2,2,MT);m.b(0,0,1,18,1,24,'#d9e6ee').s('S',0,0,18,1,'#c9ccd2');m.b(0,1,1,1,17,24,'#d9e6ee');m.b(17,1,1,1,17,24,'#d9e6ee');m.b(8,1,22,2,3,1,MT);m.b(8,1,23,1,1,1,MT)}
{const m=C.tub7=M(30,16,'욕조7 원목 앞판');m.mat='paint';tubWalls(m,30,15,9,WH,2);m.mat='wood';const c='#c8a882';const f=m.b(0,15,0,30,1,9,c,L(c,.06));for(let u=2;u<30;u+=5)f.s('S',u,0,1,9,D(c,.08));m.mat=null;m.b(2,2,0,26,11,2,'#e1e8ee','#e1e8ee').t(0,0,26,1,D('#e1e8ee',.16));m.b(24,0,9,4,2,2,MT)}
{const m=C.tub8=M(30,15,'욕조8 블랙 욕조');m.mat='paint';tubWalls(m,30,15,9,'#3f4046',2);m.mat=null;m.b(2,2,0,26,11,2,'#e1e8ee','#e1e8ee').t(0,0,26,1,D('#e1e8ee',.16));m.b(24,0,9,4,2,2,'#c9b48a')}
{const m=C.tub9=M(30,15,'욕조9 앞판 타일');m.mat='paint';const c='#9db5a1';tubWalls(m,30,15,9,WH,2);const f=m.bs[m.bs.length-1];for(let u=0;u<30;u+=3)f.dec.push({f:'S',u,v:1,w:2,h:3,c},{f:'S',u:Math.min(u+1,28),v:5,w:2,h:3,c});m.mat=null;m.b(2,2,0,26,11,2,'#e1e8ee','#e1e8ee').t(0,0,26,1,D('#e1e8ee',.16));m.b(24,0,9,4,2,2,MT)}
{const m=C.tub10=M(30,16,'욕조10 월풀');m.mat='paint';tubWalls(m,30,16,10,WH,3);m.mat=null;const fl=m.b(3,3,0,24,10,2,'#e1e8ee','#e1e8ee').t(0,0,24,1,D('#e1e8ee',.16));[[3,3],[20,3],[3,7],[20,7]].forEach(([x,y])=>fl.t(x,y,1,1,MT));m.b(26,0,10,3,3,1,MT).t(1,1,1,1,'#7ad28a')}
// 변기 2~10
{const m=C.toilet2=M(9,14,'변기2 원피스');m.mat='paint';m.b(0,0,0,9,5,10,WH).s('S',0,0,9,1,D(WH,.06));m.b(1,5,0,7,8,3,D(WH,.04));slab(m,0,5,3,9,9,2,WH,L(WH,.02),[[1,7,7,6]]);m.mat=null;bowl(m,1,7,5,7,6,2,WH,'#d3e1ed');m.mat='paint'}
{const m=C.toilet3=M(9,13,'변기3 벽걸이형');m.mat='paint';m.b(1,0,5,7,2,10,WH).s('S',2,6,3,2,'#c9ccd2');m.b(1,2,3,7,9,3,D(WH,.04));slab(m,0,2,6,9,11,1,WH,L(WH,.02),[[1,4,7,7]]);m.mat=null;bowl(m,1,4,7,7,7,2,WH,'#d3e1ed');m.mat='paint'}
{const m=C.toilet4=M(11,14,'변기4 비데 부착');m.mat='paint';m.b(1,0,0,9,4,12,WH).t(3,1,3,2,'#c9ccd2');m.b(2,4,0,7,9,3,D(WH,.04));slab(m,1,4,3,9,10,2,WH,L(WH,.02),[[2,6,7,7]]);m.mat=null;bowl(m,2,6,5,7,7,2,WH,'#d3e1ed');m.mat='paint';m.b(10,5,3,1,5,3,'#e4e4e6').s('S',0,1,1,1,'#7fd6e8')}
{const m=C.toilet5=M(9,14,'변기5 스마트 일체형');m.mat='paint';m.b(0,0,0,9,5,7,WH).s('S',2,4,5,1,'#7fd6e8');m.b(1,5,0,7,8,3,D(WH,.04));m.b(0,5,3,9,9,3,WH,L(WH,.02)).s('S',0,0,9,1,D(WH,.06))}
{const m=C.toilet6=M(9,14,'변기6 블랙 매트');m.mat='paint';const c='#3f4046';m.b(0,0,0,9,4,12,c).t(3,1,3,2,'#8f9196');m.b(1,4,0,7,9,3,D(c,.04));slab(m,0,4,3,9,10,2,c,L(c,.06),[[1,6,7,7]]);m.mat=null;bowl(m,1,6,5,7,7,2,c,'#6c6e75');m.mat='paint'}
{const m=C.toilet7=M(9,14,'변기7 사각 모던');m.mat='paint';m.b(0,0,0,9,4,12,WH).t(1,1,7,2,D(WH,.04));m.b(0,4,0,9,10,3,WH);slab(m,0,4,3,9,10,2,WH,L(WH,.02),[[1,6,7,7]]);m.mat=null;bowl(m,1,6,5,7,7,2,WH,'#d3e1ed');m.mat='paint'}
{const m=C.toilet8=M(9,14,'변기8 레트로 하이탱크');m.mat='paint';m.b(1,0,20,7,3,5,WH).s('S',5,2,2,1,'#c9b48a');m.b(4,0,6,1,1,14,'#c9b48a');m.b(4,1,5,1,3,2,'#c9b48a');m.b(1,4,0,7,9,3,D(WH,.04));slab(m,0,3,3,9,11,2,WH,L(WH,.02),[[1,5,7,8]]);m.mat=null;bowl(m,1,5,5,7,8,2,WH,'#d3e1ed');m.mat='paint'}
{const m=C.toilet9=M(9,14,'변기9 뚜껑 열림');m.mat='paint';m.b(0,0,0,9,4,12,WH).t(3,1,3,2,'#c9ccd2');m.b(0,4,5,9,1,10,WH).s('S',1,1,7,8,D(WH,.04));m.b(1,5,0,7,8,3,D(WH,.04));slab(m,0,5,3,9,9,2,WH,L(WH,.02),[[1,7,7,6]]);m.mat=null;bowl(m,1,7,5,7,6,2,WH,'#d3e1ed');m.mat='paint'}
{const m=C.toilet10=M(9,12,'변기10 원형 컴팩트');m.mat='paint';m.b(1,0,0,7,3,10,WH);m.b(2,3,0,5,7,3,D(WH,.04));slab(m,0,3,3,9,9,2,WH,L(WH,.02),[[1,5,7,6]]);m.mat=null;bowl(m,1,5,5,7,6,2,WH,'#d3e1ed');m.mat='paint'}
// 세면대 2~10
function basinTop(m,x,y,z,r){bowl(m,x-r,y-r+1,z,2*r+1,2*r-1,3,'#e4e6e9','#d3e1ed')}
{const m=C.sink2=M(13,9,'세면대2 탁상 볼');m.mat='wood';const c='#b89a74';m.b(0,0,0,13,9,8,c).s('S',6,1,1,6,D(c,.12)).s('S',4,4,1,2,D(c,.25)).s('S',8,4,1,2,D(c,.25));m.b(0,0,8,13,9,1,c,L(c,.06));m.mat=null;bowl(m,3,2,12,7,6,2,WH,'#d3e1ed');m.b(6,0,9,1,1,6,MT);m.b(6,1,14,1,1,1,MT)}
{const m=C.sink3=M(11,9,'세면대3 페데스탈');m.mat='paint';m.b(4,3,0,3,4,7,WH);m.mat=null;slab(m,0,0,7,11,9,3,WH,L(WH,.02),[[2,2,7,5]]);bowl(m,2,2,10,7,5,2,'#e4e6e9','#d3e1ed');m.b(5,0,10,1,1,3,MT);m.b(5,1,12,1,1,1,MT)}
{const m=C.sink4=M(11,8,'세면대4 벽걸이');m.mat=null;slab(m,0,0,6,11,8,4,WH,L(WH,.02),[[2,2,7,5]]);bowl(m,2,2,10,7,5,2,'#e4e6e9','#d3e1ed');m.b(5,0,10,1,1,3,MT);m.b(5,1,12,1,1,1,MT);m.b(4,1,0,3,2,6,'#c9ccd2')}
{const m=C.sink5=M(23,9,'세면대5 2구 세면대');m.mat='paint';const r=m.b(0,0,0,23,9,9,WH);[5,11,17].forEach(u=>r.s('S',u,1,1,7,D(WH,.1)));[3,7,15,19].forEach(u=>r.s('S',u,4,1,2,MT));m.mat=null;slab(m,0,0,9,23,9,1,WH,L(WH,.02),[[2,3,7,5],[14,3,7,5]]);bowl(m,2,3,10,7,5,2,'#e4e6e9','#d3e1ed');bowl(m,14,3,10,7,5,2,'#e4e6e9','#d3e1ed');[5,17].forEach(x=>{m.b(x,0,10,1,2,3,MT);m.b(x,2,12,1,1,1,MT)})}
{const m=C.sink6=M(15,9,'세면대6 원목+사각볼');m.mat='wood';const c='#7a5a44';m.b(0,0,0,15,9,9,c).s('S',1,1,13,3,L(c,.05)).s('S',1,5,13,3,L(c,.05)).s('S',6,6,3,1,D(c,.25)).s('S',6,2,3,1,D(c,.25));m.mat=null;slab(m,0,0,9,15,9,1,'#eeeeee','#eeeeee',[[3,3,9,5]]);bowl(m,3,3,10,9,5,3,'#e4e6e9','#d3e1ed');m.b(7,0,10,1,2,3,MT);m.b(7,2,12,1,1,1,MT)}
{const m=C.sink7=M(13,9,'세면대7 철제 다리');m.mat='metal';const k='#3a3b40';legs(m,0,0,13,9,9,k);m.b(0,0,3,13,9,1,k,L(k,.1));m.mat=null;slab(m,0,0,9,13,9,2,WH,L(WH,.02),[[3,3,7,5]]);bowl(m,3,3,11,7,5,2,'#e4e6e9','#d3e1ed');m.b(6,0,11,1,1,3,MT);m.b(6,1,13,1,1,1,MT)}
{const m=C.sink8=M(15,9,'세면대8 대리석 상판');m.mat='paint';const c='#45464c';m.b(0,0,0,15,9,9,c).s('S',7,1,1,7,D(c,.1)).s('S',5,4,1,2,'#c9b48a').s('S',9,4,1,2,'#c9b48a');m.mat=null;slab(m,0,0,9,15,9,1,'#eeeeee','#eeeeee',[[4,3,7,5]]);bowl(m,4,3,10,7,5,2,'#e4e6e9','#d3e1ed');m.b(7,0,10,1,2,3,'#c9b48a');m.b(7,2,12,1,1,1,'#c9b48a')}
{const m=C.sink9=M(11,11,'세면대9 코너형');m.mat=null;for(let y=0;y<11;y++){const w=11-y;if(y>=2&&y<=5){m.b(0,y,7,2,1,3,WH,L(WH,.02));if(w>7)m.b(7,y,7,w-7,1,3,WH,L(WH,.02))}else m.b(0,y,7,w,1,3,WH,L(WH,.02))}bowl(m,2,2,10,5,4,2,'#e4e6e9','#d3e1ed');m.b(1,1,0,2,2,7,'#c9ccd2');m.b(0,0,10,1,1,3,MT)}
{const m=C.sink10=M(13,9,'세면대10 오픈 선반');m.mat='wood';const c='#c8a882';m.b(0,0,0,1,9,9,c);m.b(12,0,0,1,9,9,c);m.b(1,0,1,11,9,1,c,L(c,.06));m.b(1,0,5,11,9,1,c,L(c,.06));m.mat=null;slab(m,0,0,9,13,9,1,WH,L(WH,.02),[[3,3,7,5]]);bowl(m,3,3,10,7,5,2,'#e4e6e9','#d3e1ed');m.b(6,0,10,1,1,3,MT);m.b(6,1,12,1,1,1,MT)}
// ===== 소품 =====
{const m=C.pillow=M(8,6,'베개1 기본');m.b(0,0,0,8,6,2,'#dfe7f1').t(0,5,8,1,D('#dfe7f1',.06))}
// ── 베개 2~10
{const pw=(k,nm,c,fn,w=8,d=6,h=2)=>{const m=C[k]=M(w,d,nm);m.mat='fabric';const b=m.b(0,0,0,w,d,h,c,L(c,.04));b.t(0,d-1,w,1,D(c,.06));fn&&fn(b,c,w,d,h,m)};
 pw('pillow2','베개2 스트라이프','#e8e6e2',(b,c)=>{for(let y=1;y<5;y+=2)b.t(0,y,8,1,CO.navy)});
 pw('pillow3','베개3 깅엄 체크','#eef0f2',(b)=>{const cx=x=>x===1||x===2||x===5||x===6,cy=y=>y===1||y===2||y===4;for(let y=0;y<6;y++)for(let x=0;x<8;x++)if(cx(x)||cy(y))b.t(x,y,1,1,(cx(x)&&cy(y))?D(CO.blue,.05):L(CO.blue,.12))});
 pw('pillow4','베개4 경추 베개','#e6e8ec',(b,c,w,d,h,m)=>{m.b(0,0,2,8,2,1,c,L(c,.04));m.b(0,4,2,8,2,1,c,L(c,.04))});
 pw('pillow5','베개5 리넨','#c9c6bf',(b,c)=>{b.t(0,0,8,1,L(c,.04));b.s('S',0,1,8,1,D(c,.05))});
 pw('pillow6','베개6 바디필로우','#efe9e0',(b,c)=>{b.t(0,0,6,1,L(c,.04))},6,16,3);
 pw('pillow7','베개7 프릴','#f1ece6',(b,c,w,d,h,m)=>{const f=D(c,.04);for(const x of [1,3,4,6])b.t(x,0,1,1,f);for(const x of [0,2,5,7])b.t(x,5,1,1,f);b.t(0,2,1,2,f);b.t(7,2,1,2,f)});
 pw('pillow8','베개8 도트','#f0ece4',(b)=>{for(const y of [1,3])for(const x of [2,5])b.t(x,y,1,1,CO.terra)});
 pw('pillow9','베개9 메모리폼','#cfd8e3',(b,c)=>{b.s('S',0,1,8,1,D(c,.05))},8,6,3);
 pw('pillow10','베개10 호텔 구스','#fbfaf7',(b,c)=>{b.t(1,1,6,4,L(c,.0));b.s('S',0,2,8,1,D(c,.03))},8,6,3);}
// ── 이불 1~10 (매트리스 위, 24×28, 위쪽 접힌 시트 띠)
{const dv=(k,nm,c,fn,h=1)=>{const m=C[k]=M(24,28,nm);m.mat='fabric';const b=m.b(0,0,0,24,28,h,c,L(c,.03));b.t(0,0,24,3,'#f6f5f2');b.t(0,3,24,1,D(c,.05));b.s('S',0,0,24,1,D(c,.05));fn&&fn(b,c,m)};
 dv('duvet','이불1 호텔 화이트','#f3f2ee',(b,c)=>{b.t(0,3,24,1,D(c,.04));b.t(0,24,24,1,D(c,.03))});
 dv('duvet2','이불2 그레이 리넨','#b9b7b2',(b,c)=>{for(let y=6;y<28;y+=5)b.t(0,y,24,1,L(c,.03))});
 dv('duvet3','이불3 체크','#e9e4da',(b)=>{for(let y=4;y<28;y+=5)b.t(0,y,24,1,CO.sage);for(let x=4;x<24;x+=5)b.t(x,4,1,24,CO.sage)});
 dv('duvet4','이불4 스트라이프','#eeeae2',(b)=>{for(let x=1;x<24;x+=3)b.t(x,4,1,24,CO.blue)});
 dv('duvet5','이불5 와플','#ece7de',(b,c)=>{for(let y=4;y<28;y+=2)for(let x=0;x<24;x++)if(Math.min(x,23-x)%2===0)b.t(x,y,1,1,D(c,.05))});
 dv('duvet6','이불6 퀼트','#d9c7b7',(b,c)=>{for(let y=4;y<28;y++)for(let x=0;x<24;x++){const xx=Math.min(x,23-x);if((xx+y)%6===0||(xx-y+60)%6===0)b.t(x,y,1,1,D(c,.06))}});
 dv('duvet7','이불7 패치워크','#e4d9c8',(b)=>{const cs=[CO.blush,CO.sage,CO.cream,CO.blue,CO.mus,CO.cream];for(let y=4,r=0;y<28;y+=6,r++)for(let x=0,i=0;x<24;x+=6,i++)b.t(x,y,6,Math.min(6,28-y),cs[(r*2+Math.min(i,3-i))%cs.length])});
 dv('duvet8','이불8 꽃무늬','#f1ebe3',(b)=>{for(let y=6,r=0;y<26;y+=5,r++)for(const x of (r%2?[6,17]:[3,9,14,20])){b.t(x,y,1,1,CO.blush);b.t(x-1,y+1,3,1,CO.blush);b.t(x,y+2,1,1,CO.blush);b.t(x,y+1,1,1,CO.mus)}});
 dv('duvet9','이불9 니트 블랭킷','#f3f2ee',(b,c,m)=>{const k='#c9b89c';const t=m.b(0,14,1,24,14,1,k,L(k,.03)).t(0,0,24,1,D(k,.06));for(let y=1;y<14;y+=2)for(let x=0;x<24;x++)if(Math.min(x,23-x)%2===(y%4===1?0:1))t.t(x,y,1,1,D(k,.05))});
 dv('duvet10','이불10 극세사','#d8cfc6',(b,c)=>{b.s('S',0,1,24,1,L(c,.03))},2);}
// ── 커튼·블라인드 (창문 앞에 서는 것, 폭 12 · 깊이 2 · 높이 26)
{const cw=(k,nm,c,fn,w=11,h=29)=>{const m=C[k]=M(w,2,nm);m.mat='fabric';const b=m.b(0,1,0,w,1,h-1,c,L(c,.04));m.mat='metal';m.b(0,0,h-1,w,2,1,'#9aa0aa');m.mat='fabric';fn&&fn(b,c,w,h,m);return b};
 const folds=(b,c,w,h,st=3,c2)=>{const s0=((w-1)/2)%st;for(let u=s0||st;u<w-1;u+=st)b.s('S',u,0,1,h-1,c2||D(c,.07))};
 cw('curtain','커튼1 암막 무지','#bdb9b2',(b,c,w,h)=>folds(b,c,w,h));
 cw('curtain2','커튼2 쉬어 린넨','#eeebe5',(b,c,w,h)=>folds(b,c,w,h,2));
 cw('curtain3','커튼3 나비주름','#d8cfc3',(b,c,w,h)=>{folds(b,c,w,h,4);for(const u of [1,5,9])b.s('S',u===9?9:Math.max(0,u-1),h-4,u===5?3:2,2,D(c,.05))});
 cw('curtain4','커튼4 아일렛','#a9b4bf',(b,c,w,h)=>{folds(b,c,w,h,3);for(const u of [2,5,8])b.s('S',u,h-3,1,1,'#8f9196')});
 cw('curtain5','커튼5 체크','#e7e1d6',(b,c,w,h)=>{for(let v=2;v<h-1;v+=4)b.s('S',0,v,w,1,CO.wine);for(const u of [1,5,9])b.s('S',u,0,1,h-1,CO.wine)});
 {const m=C.curtain6=M(11,2,'커튼6 타이백');m.mat='fabric';const c='#c9b8a8',TV=9,G=4,TOP=27;for(let v=0;v<=TOP;v++){let ww;if(v>=TV-1&&v<=TV+1)ww=G;else if(v>TV+1){const t=(v-TV-1)/(TOP-TV-1);ww=G+Math.round(7*Math.pow(t,1.7))}else{const t=(TV-1-v)/(TV-1);ww=G+Math.round(3*Math.pow(t,.8))}const b=m.b(0,1,v,ww,1,1,v===0?D(c,.04):c,L(c,.04));for(let k=1;k<3;k++){const u=Math.round(k*ww/3);if(u>0&&u<ww)b.s('S',u,0,1,1,D(c,.08))}}const tie=m.b(0,1,TV,G+1,1,1,CO.mus,L(CO.mus,.05));m.mat='metal';m.b(0,0,TOP+1,11,2,1,'#9aa0aa')}
 cw('curtain7','블라인드1 롤스크린','#e3ded5',(b,c,w,h)=>{b.s('S',0,0,w,1,D(c,.15))},24,14);
 cw('curtain8','블라인드2 우드','#a98666',(b,c,w,h,m)=>{for(let v=1;v<h-1;v+=2)b.s('S',0,v,w,1,D(c,.1))},24,26);
 cw('curtain9','블라인드3 콤비','#ece8e1',(b,c,w,h)=>{for(let v=1;v<h-1;v+=4)b.s('S',0,v,w,2,D(c,.1))},24,26);
 {const m=C.curtain10=M(23,2,'커튼10 카페 커튼');m.mat='fabric';const c='#f0e9de',b=m.b(0,1,0,23,1,11,c,L(c,.04));for(let u=1;u<22;u+=2)b.s('S',u,0,1,11,D(c,.06));for(let u=0;u<23;u+=2)b.s('S',u,0,1,1,CO.terra);m.mat='metal';m.b(0,0,11,23,2,1,'#9aa0aa')}
 {const o=C.curtain6,m=C.curtain6r=M(o.W,o.D,'커튼6 타이백 (오른쪽용)');m.mat=null;for(const b of o.bs){const nb={...b,x:o.W-b.x-b.w,dec:b.dec.map(d=>(d.f==='S'||d.f==='N')?{...d,u:b.w-d.u-d.w}:{...d}),top:b.top.map(t=>({...t,x:b.w-t.x-t.w}))};m.bs.push(nb)}m.base={...o.base}}
C.curtain7.bs.forEach(b=>{if(b.mt==='fabric')b.z+=12;else b.z=25});C.curtain8.bs.forEach(b=>{if(b.c==='#a98666')b.mt='wood'});C.curtain8.base.wood='#a98666';}

// 쿠션: 1픽셀 기둥을 쌓아 만듦. 가운데는 두껍고(4) 가장자리는 얇게(2) → 옆에서 보면 가운데가 볼록
function cush(k,nm,c,pat,extra,mask){const m=C[k]=M(9,4,nm);mask=mask||((X,Z)=>!((X===0||X===8)&&(Z===0||Z===6)));
 for(let Z=0;Z<7;Z++)for(let X=0;X<9;X++){if(!mask(X,Z))continue;const edge=!mask(X-1,Z)||!mask(X+1,Z)||!mask(X,Z-1)||!mask(X,Z+1)||X===0||X===8||Z===0||Z===6;const t=edge?2:4,y0=edge?1:0;
  let col=(pat&&pat(X,Z))||(Z===0?D(c,.07):c);m.b(X,y0,Z,1,t,1,col,L(col,.1))}
 extra&&extra(m);return m}
cush('cushion','쿠션(단추)',CO.mus,(X,Z)=>X===4&&Z===3?D(CO.mus,.22):((X===3||X===5)&&Z===3)||(X===4&&(Z===2||Z===4))?D(CO.mus,.07):null);
cush('cushion2','쿠션(체크)',CO.sage,(X,Z)=>{const a=X%3===1,b=Z%3===1;return a&&b?L(CO.sage,.2):(a||b)?L(CO.sage,.1):null});
cush('cushion3','쿠션(술 장식)',CO.terra,(X,Z)=>(Z===1||Z===5)&&X>=1&&X<=7?D(CO.terra,.1):null,m=>[[0,0],[8,0],[0,6],[8,6]].forEach(([x,z])=>m.b(x,1,z,1,2,1,CO.cream,L(CO.cream,.05))));
cush('cushion4','쿠션(줄무늬)',CO.cream,(X,Z)=>Z===1||Z===3||Z===5?CO.navy:null);
cush('cushion5','쿠션(동그란)',CO.blush,(X,Z)=>X===4&&Z===3?D(CO.blush,.16):null,null,(X,Z)=>{const dx=X-4,dz=Z-3;return dx*dx*0.75+dz*dz<=11});
{const m=C.cushion6=M(12,4,'쿠션(롤)');const c=CO.blue;m.b(1,0,0,10,4,3,c,L(c,.12)).s('S',0,0,10,1,D(c,.08));m.b(1,1,3,10,2,1,L(c,.06),L(c,.14));m.b(0,1,1,1,2,2,D(c,.1));m.b(11,1,1,1,2,2,D(c,.1));m.b(0,1,3,1,1,1,CO.cream);m.b(11,1,3,1,1,1,CO.cream)}
cush('cushion7','쿠션(니트)','#e9e2d4',(X,Z)=>{if(X===4)return Z%2?D('#e9e2d4',.12):D('#e9e2d4',.05);if(X===2||X===6)return D('#e9e2d4',.08);return null});
{const m=C.monitor=M(18,6,'모니터');m.b(5,0,0,8,6,1,TV);m.b(8,1,1,2,1,3,TV);m.b(0,2,3,18,1,10,TV).s('S',1,1,16,8,L(P.gl,-.04)).s('S',8,0,2,1,L(TV,.2))}
{const m=C.keyboard=M(13,4,'키보드');m.b(0,0,0,13,4,1,'#e4e4e6').t(1,1,11,1,'#c9cace').t(1,2,11,1,'#c9cace')}
{const m=C.mouse=M(7,6,'마우스·패드');m.b(0,0,0,7,6,0,CO.navy).t(0,0,7,6,CO.navy);m.b(2,1,0,2,3,1,'#e4e4e6')}
{const m=C.speaker=M(3,4,'스피커');m.b(0,0,0,3,4,4,'#e4e4e6').s('S',1,1,1,1,'#8f8f93')}
{const m=C.laptop=M(11,8,'노트북');m.b(0,1,0,11,7,1,'#b8bcc4').t(1,1,9,3,'#a7abb3').t(4,5,3,1,'#a7abb3');m.b(0,0,0,11,1,8,'#b8bcc4').s('S',1,2,9,5,P.gl)}
{const m=C.lamp=M(5,4,'스탠드');m.b(1,0,0,3,3,1,'#55565c');m.b(2,1,1,1,1,7,'#55565c');m.b(0,0,8,5,4,2,CO.cream).s('S',0,0,5,1,CO.mus)}
{const m=C.mug=M(3,3,'머그');m.b(0,0,0,3,3,3,CO.terra).t(1,1,1,1,'#6b4a3a')}
{const m=C.plate=M(9,5,'접시·매트');m.b(0,0,0,9,5,0,CO.sage).t(0,0,9,5,CO.sage);m.b(2,1,0,5,3,1,WH).t(1,1,3,1,D(WH,.08))}
{const m=C.cup=M(2,2,'물컵');m.b(0,0,0,2,2,3,WH).t(0,0,2,1,P.gl)}
{const m=C.pot=M(3,4,'물병');m.b(0,0,0,3,4,4,CO.mint).t(1,1,1,1,L(CO.mint,.1))}
{const m=C.bookrow=M(12,5,'책(세운 줄)');const bc=[CO.navy,CO.cream,CO.wine,CO.mus,CO.forest,CO.blush,CO.blue];const ws=[1,2,1,1,2,1,1,2,1];const hs=[5,6,4,5,6,5,4,6,5];let x=0;ws.forEach((w,i)=>{if(x+w>12)return;m.b(x,0,0,w,5,hs[i],bc[i%7]);x+=w})}
{const m=C.bookone=M(3,5,'책(한 권)');m.b(0,0,0,3,5,6,CO.navy).s('S',0,4,3,1,CO.mus)}
{const m=C.bookend=M(6,5,'기댄 책');m.b(0,0,0,1,5,6,CO.wine);m.b(1,0,0,2,5,5,CO.cream);m.b(3,0,0,2,5,4,CO.mus)}
const PG='#ece9e2';
// 책 한 권: 등(spine) 면은 표지색, 나머지 세 옆면은 종이색(두꺼우면 위아래 표지선)
function bk(m,x,y,z,w,d,h,cv,sp,lab){const r=m.b(x,y,z,w,d,h,PG,cv);const fs=['S','N','E','W'];for(const f of fs){const len=(f==='S'||f==='N')?w:d;if(f===sp){r.s(f,0,0,len,h,cv);if(lab&&h>=2)r.s(f,lab[0],Math.floor(h/2),lab[1],1,lab[2])}else if(h>=3){r.s(f,0,0,len,1,cv).s(f,0,h-1,len,1,cv)}else r.s(f,0,0,len,1,cv)}return r}
{const m=C.magpile=M(10,7,'잡지 더미');[[0,1,CO.blue],[1,0,CO.blush],[0,0,CO.mus],[1,1,'#f3eee4']].forEach(([dx,dy,c],k)=>{const r=m.b(dx,dy,k,9,6,1,PG,c);r.s('W',0,0,6,1,c)});const t=m.b(1,1,4,9,6,0,'#e4e4e6');t.t(1,1,7,1,CO.wine).t(1,3,4,2,CO.blue).t(6,3,2,1,CO.terra)}
{const m=C.novelpile=M(7,8,'소설책 더미');bk(m,0,1,0,6,7,2,CO.forest,'S',[1,4,CO.cream]);bk(m,1,0,2,5,7,2,CO.blush,'S',[1,3,CO.wine]);bk(m,0,1,4,6,6,2,CO.mus,'E');bk(m,1,1,6,5,6,1,CO.blue,'S')}
{const m=C.setrow=M(12,6,'세트 책');for(let i=0;i<6;i++){const r=bk(m,i*2,0,0,2,6,7,CO.navy,'S');r.s('S',0,5,2,1,CO.mus).s('S',0,1,2,1,CO.mus).s('S',0,3,1,1,CO.cream);if(i)r.s('S',1,3,1,1,i%2?CO.cream:CO.navy)}}
{const m=C.setpile=M(6,8,'세트 책 더미');for(let k=0;k<4;k++){const r=bk(m,0,0,k*2,6,8,2,CO.wine,'S');r.s('S',1,1,2,1,CO.mus).s('S',4,1,1,1,CO.mus)}}
{const m=C.comicpile=M(4,6,'만화책 더미');const cs=[CO.mint,CO.blush,CO.mint,CO.blush,CO.mint];cs.forEach((c,k)=>{const r=bk(m,k%2?0:0,0,k,4,6,1,c,'S');r.s('S',1,0,1,1,'#55565c')})}
{const m=C.thickpile=M(9,11,'두꺼운 책 더미');bk(m,0,0,0,9,11,3,CO.forest,'S',[2,5,CO.mus]);bk(m,1,1,3,8,9,3,CO.wine,'S',[2,4,CO.cream]);bk(m,0,1,6,7,10,2,CO.cream,'W')}
{const m=C.photobook=M(11,9,'화보집');bk(m,0,0,0,11,9,1,CO.terra,'S');const r=bk(m,0,0,1,11,9,1,'#f3eee4','S');r.t(1,1,9,5,CO.blue).t(1,4,9,2,CO.sage).t(1,7,6,1,CO.navy)}
{const m=C.remote=M(2,5,'리모컨');m.b(0,0,0,2,5,1,TV).t(0,1,2,1,'#c84b4b')}
{const m=C.tvset=M(28,5,'TV');m.b(9,0,0,10,5,1,'#55565c');m.b(13,1,1,2,1,2,'#55565c');m.b(0,2,2,28,1,15,TV).s('S',1,1,26,13,'#40424c').s('S',13,0,2,1,L(TV,.18))}
{const m=C.soundbar=M(16,3,'사운드바');m.b(0,0,0,16,3,2,'#45464b').s('S',1,0,14,1,'#5a5b62').t(7,1,2,1,'#7ad28a')}
{const m=C.settop=M(6,5,'셋톱박스');m.b(0,0,0,6,5,2,'#45464b').s('S',1,0,1,1,'#7ad28a')}
{const m=C.tray=M(6,4,'열쇠 트레이');m.b(0,0,0,6,4,1,CO.terra).t(1,1,1,1,'#d6b25e').t(3,2,1,1,'#9aa0aa')}
{const m=C.box=M(5,4,'수납 상자');m.b(0,0,0,5,4,2,CO.kraft).t(0,1,5,1,D(CO.kraft,.08))}
{const m=C.board=M(4,6,'도마');m.b(0,0,0,4,6,1,'#c9b8a4')}
{const m=C.towel=M(8,1,'수건(걸린)');m.b(0,0,0,8,1,7,CO.blue).s('S',0,1,8,1,L(CO.blue,.12))}
{const m=C.tshirt=M(7,1,'티셔츠(걸린)');m.b(0,0,0,7,1,4,CO.mus);m.b(0,0,2,1,1,2,CO.mus);m.b(6,0,2,1,1,2,CO.mus);m.b(1,0,4,5,1,1,CO.mus)}
{const m=C.socks=M(3,1,'양말(걸린)');m.b(0,0,0,1,1,3,CO.blush);m.b(2,0,0,1,1,3,CO.navy)}
{const m=C.tower=M(5,10,'본체');const r=m.b(0,0,0,5,10,10,TV);r.s('S',1,8,3,1,D(TV,.08)).s('S',2,6,1,1,L(P.gl,.15)).s('S',1,1,3,1,D(TV,.08)).s('S',1,3,3,1,D(TV,.08));r.s('E',2,2,6,6,'#4a5361').s('W',2,2,6,6,D(TV,.04)).s('E',3,4,2,2,'#7d8fa3');r.t(1,1,3,8,D(TV,.04))}
{const m=C.bag=M(12,7,'백팩');m.b(1,1,0,10,6,13,CO.navy,L(CO.navy,.08)).s('S',1,1,8,6,D(CO.navy,.06)).s('S',2,6,6,1,TV).s('S',1,11,8,1,TV).s('N',2,1,2,11,D(CO.navy,.12)).s('N',6,1,2,11,D(CO.navy,.12));m.b(4,3,13,4,1,2,D(CO.navy,.12))}
{const m=C.dumb=M(12,5,'아령');m.b(3,2,1,6,1,1,MT,L(MT,.1));m.b(0,0,0,3,5,3,TV).t(1,0,1,5,L(TV,.18)).s('S',1,0,1,3,L(TV,.06));m.b(9,0,0,3,5,3,TV).t(1,0,1,5,L(TV,.18)).s('S',1,0,1,3,L(TV,.06))}
{const m=C.pile=M(16,10,'옷 더미');m.b(0,3,0,10,6,1,CO.blue).t(1,1,8,1,D(CO.blue,.06));m.b(5,0,1,10,7,2,CO.sage,L(CO.sage,.08)).t(1,1,3,2,D(CO.sage,.08)).t(3,5,4,1,D(CO.sage,.08));m.b(2,7,1,3,2,1,WH);m.b(11,7,0,3,2,1,'#55565c')}
// ── 추가 오브젝트 (침실·책상·거실·주방·현관·욕실·베란다·상혁·수연) ──
{const G2='#7fa46a',G3='#5f8a55',G4='#9cc08a',BR='#8a6a52',GD='#d6b25e',DK='#4a4b52',RD='#b8453f';
const O=(k,W,D,nm,mt,f)=>{const m=C[k]=M(W,D,nm);if(mt)m.mat=mt;f(m);return m};
// 링(바퀴 등): 앞면이 둥근 고리 — 줄마다 상자를 나눠 쌓음
const ring=(m,x0,y,z0,R,th,c)=>{for(let v=0;v<2*R+1;v++){const dy=v-R,ro=Math.floor(Math.sqrt(Math.max(0,R*R-dy*dy))+.5),ri=R-th>0&&Math.abs(dy)<R-th?Math.floor(Math.sqrt((R-th)*(R-th)-dy*dy)+.5):-1;if(ro<=0&&Math.abs(dy)!==R)continue;const L0=x0+R-ro,L1=x0+R+ro+1;if(ri<0)m.b(L0,y,z0+v,L1-L0,1,1,c);else{m.b(L0,y,z0+v,ro-ri,1,1,c);m.b(x0+R+ri+1,y,z0+v,ro-ri,1,1,c)}}};
// 화분 공통
const pot=(m,x,y,w,d,h,c)=>m.b(x,y,0,w,d,h,c,L(c,.06)).t(1,1,w-2,d-2,'#6b5444');
// ---- 침실·개인방 ----
O('moodlamp',4,4,'무드등','paint',m=>{m.b(0,0,0,4,4,1,BR);m.b(0,0,1,4,4,3,'#f3e2b8',L('#f3e2b8',.04))});
O('floorlamp',5,5,'플로어 스탠드','metal',m=>{m.b(0,0,0,5,5,1,DK);m.b(2,2,1,1,1,18,DK);m.mat='fabric';m.b(0,0,19,5,5,5,CO.cream).s('S',0,0,5,1,D(CO.cream,.06))});
O('mirror',8,3,'전신거울','wood',m=>{m.b(0,0,0,8,2,25,'#c9a982').s('S',1,1,6,23,'#c9d6dc');m.b(3,2,0,2,1,6,D('#c9a982',.06))});
O('tmirror',6,3,'탁상 거울','metal',m=>{m.b(0,0,0,6,3,1,GD);m.b(1,1,1,4,1,6,GD).s('S',1,1,2,4,'#c9d6dc')});
O('clock',4,2,'알람시계','paint',m=>{m.b(0,0,0,4,2,3,CO.mint).s('S',1,1,2,1,WH)});
O('calendar',5,2,'탁상 달력','paint',m=>{m.b(0,0,0,5,2,3,WH,L(WH,.02)).s('S',0,2,5,1,RD).s('S',1,0,1,1,LI).s('S',3,0,1,1,LI)});
O('diffuser',3,3,'디퓨저','paint',m=>{m.b(0,0,0,3,3,3,'#b9a6d0',L('#b9a6d0',.06));m.b(1,1,3,1,1,3,BR)});
O('candle',3,3,'캔들','paint',m=>{m.b(0,0,0,3,3,2,CO.cream).t(1,1,1,1,'#6b5444')});
O('cosmetic',8,4,'화장품 세트','paint',m=>{m.b(0,1,0,2,2,3,CO.blush);m.b(3,0,0,2,2,4,WH).t(0,0,2,1,GD);m.b(6,1,0,2,2,2,GD)});
O('perfume',3,3,'향수','paint',m=>{m.b(0,0,0,3,3,2,'#e6d3c2');m.b(1,1,2,1,1,1,GD)});
O('coatstand',7,7,'모자·가방 걸이','wood',m=>{m.b(0,3,0,7,1,1,BR);m.b(3,0,0,1,7,1,BR);m.b(3,3,1,1,1,24,BR);m.b(1,3,23,5,1,1,BR);m.mat='fabric';m.b(1,2,14,2,2,9,CO.terra);m.b(4,3,19,2,1,4,CO.navy)});
O('acctray',6,4,'액세서리 트레이','paint',m=>{m.b(0,0,0,6,4,1,CO.blush).t(1,1,2,2,'#9aa0aa').t(4,1,1,2,GD)});


O('console',7,3,'게임기','paint',m=>{m.b(0,1,0,7,2,4,'#e4e4e6').s('S',1,1,5,2,'#40424c');m.b(0,1,1,1,2,3,'#5fa8d3');m.b(6,1,1,1,2,3,'#d35f5f')});
O('pad',5,3,'콘솔 패드','paint',m=>{m.b(0,0,0,5,3,1,'#55565c').t(1,1,1,1,'#7d8fa3').t(3,1,1,1,'#c84b4b')});
O('hangrack',20,9,'행거','metal',m=>{m.b(0,0,0,1,9,1,DK);m.b(19,0,0,1,9,1,DK);m.b(0,4,1,1,1,24,DK);m.b(19,4,1,1,1,24,DK);m.b(0,4,25,20,1,1,DK);m.mat='fabric';const cs=[CO.sage,WH,CO.navy,CO.terra,'#c9b8a8'];cs.forEach((c,i)=>{m.b(2+i*3,3,11,3,3,14,c)})});
O('hanger',8,1,'옷걸이','wood',m=>{m.b(0,0,0,8,1,1,'#c9a982');m.b(1,0,1,2,1,1,'#c9a982');m.b(5,0,1,2,1,1,'#c9a982');m.b(3,0,2,2,1,1,'#c9a982');m.mat='metal';m.b(3,0,3,2,1,1,MT)});
// ---- 책상 ----
O('pencup',3,3,'펜꽂이','paint',m=>{m.b(0,0,0,3,3,3,CO.sage).t(0,0,1,1,RD).t(2,1,1,1,'#5fa8d3').t(1,2,1,1,DK)});
O('pencase',6,2,'필통','fabric',m=>{m.b(0,0,0,6,2,1,CO.blush).t(1,0,4,1,D(CO.blush,.06))});
O('memo',3,3,'포스트잇','paint',m=>{m.b(0,0,0,3,3,1,'#f2dc6b').t(0,0,3,1,D('#f2dc6b',.05))});
O('diary',5,6,'다이어리','paint',m=>{m.b(0,0,0,5,6,1,CO.wine).t(4,0,1,6,GD)});
O('tablet',8,5,'태블릿','metal',m=>{m.b(0,0,0,8,5,1,'#b4b3ae').t(1,1,6,3,'#40424c')});
O('headset',5,4,'헤드셋','paint',m=>{m.b(0,0,0,5,1,1,DK);m.b(0,1,0,2,3,1,DK).t(0,0,2,3,'#55565c');m.b(3,1,0,2,3,1,DK).t(0,0,2,3,'#55565c')});
O('webcam',3,2,'웹캠','paint',m=>{m.b(0,0,0,3,2,2,DK).s('S',1,0,1,1,'#7d8fa3')});
O('deskfan',5,4,'탁상 선풍기','paint',m=>{m.b(1,1,0,3,3,1,WH);m.b(2,2,1,1,1,2,WH);const h=m.b(0,1,3,5,2,5,WH,L(WH,.02));h.s('S',1,1,3,3,'#c9d6dc').s('S',2,2,1,1,'#aab4ba');h.s('N',1,1,3,3,'#e4e6e9')});
O('humid',4,4,'가습기','paint',m=>{m.b(0,0,0,4,4,5,WH,L(WH,.02)).t(1,1,2,2,'#c9d6dc').s('S',1,1,2,1,'#7fd6e8')});
O('fileholder',8,3,'파일 꽂이','paint',m=>{m.b(0,0,0,8,3,4,CO.blue);m.b(1,1,4,2,1,1,WH);m.b(3,1,4,2,1,1,'#f2dc6b');m.b(5,1,4,2,1,1,CO.blush)});
O('docpile',6,8,'서류 더미','paint',m=>{m.b(0,0,0,6,8,2,WH,L(WH,.02)).s('S',0,0,6,1,LI).t(1,1,3,1,LI).t(1,3,4,1,LI)});
O('calc',5,3,'계산기','paint',m=>{m.b(0,0,0,5,3,1,'#55565c').t(1,0,3,1,'#b9ccd6').t(1,2,1,1,'#9aa0aa').t(3,2,1,1,'#d68a5e')});
// ---- 거실 ----
O('monstera',8,8,'몬스테라','paint',m=>{pot(m,1,1,6,6,5,'#e4e1da');m.b(3,3,5,2,2,2,G3);m.b(0,1,7,8,6,3,G2,G4).t(3,0,2,6,G3);m.b(1,2,10,6,4,3,G2,G4).t(2,0,2,4,G3);m.b(2,3,13,4,2,2,G2,G4)});
O('rubber',6,6,'고무나무','paint',m=>{pot(m,0,0,6,6,4,'#c9826b');m.b(2,2,4,2,2,6,BR);m.b(0,1,10,6,4,4,G3,'#7a9c6a');m.b(1,1,14,4,4,5,G3,'#7a9c6a');m.b(2,2,19,2,2,3,G3,'#7a9c6a')});
O('succulent',3,3,'다육이','paint',m=>{pot(m,0,0,3,3,1,'#c9826b');m.b(0,0,1,3,3,1,'#9cc0a8').t(1,1,1,1,'#7fa48e')});
O('vase',3,3,'꽃병','paint',m=>{m.b(0,0,0,3,3,4,'#9fb2c2');m.b(1,1,4,1,1,1,G3);m.b(0,0,5,3,3,1,CO.blush).t(1,1,1,1,GD)});
O('frame',6,2,'액자','wood',m=>{m.b(0,0,0,6,1,6,'#c9a982').s('S',1,1,4,4,'#b9ccd6');m.b(2,1,0,2,1,3,D('#c9a982',.06))});
O('wallclock',6,1,'벽시계','paint',m=>{m.b(0,0,18,6,1,6,WH).s('S',1,1,4,4,'#f5f3ef').s('S',2,3,1,1,DK).s('S',3,2,1,1,DK)});
O('zabuton',12,12,'좌식 방석','fabric',m=>{m.b(0,0,0,12,12,1,CO.sage).t(5,5,2,2,D(CO.sage,.08))});
O('trash',5,5,'휴지통','paint',m=>{m.b(0,0,0,5,5,5,'#e4e1da').t(1,1,3,3,'#9a958d')});
O('tissue',7,4,'휴지곽','paint',m=>{m.b(0,0,0,7,4,2,CO.blue).t(2,1,3,2,WH)});
O('robot',7,7,'로봇청소기','paint',m=>{m.b(1,0,0,5,7,1,WH);m.b(0,1,0,1,5,1,WH);m.b(6,1,0,1,5,1,WH);m.b(3,1,1,1,1,1,'#9aa0aa')});
// ---- 주방 ----
O('ricecooker',5,7,'전기밥솥','paint',m=>{m.b(0,0,0,5,7,4,WH,L(WH,.02)).t(1,1,3,3,LI).s('S',1,1,3,1,'#7d8fa3')});
O('microwave',9,7,'전자레인지','paint',m=>{m.b(0,0,0,9,7,4,'#e4e4e6').s('S',1,1,5,2,'#40424c').s('S',7,1,1,2,'#9aa0aa')});
O('airfryer',6,7,'에어프라이어','paint',m=>{m.b(0,0,0,6,7,5,DK).s('S',1,1,4,2,'#55565c').s('S',2,3,2,1,'#7d8fa3')});
O('kettle',4,3,'전기포트','paint',m=>{m.b(0,0,0,4,3,1,DK);m.b(0,0,1,4,3,3,WH).t(1,1,2,1,LI)});
O('cookpot',7,6,'냄비','metal',m=>{m.b(1,0,0,5,6,3,'#b4b3ae').t(1,1,3,4,'#9a9a98');m.b(0,2,2,1,2,1,DK);m.b(6,2,2,1,2,1,DK)});
O('pan',11,6,'프라이팬','metal',m=>{m.b(0,0,0,6,6,1,'#55565c').t(1,1,4,4,'#40424c');m.mat='wood';m.b(6,2,0,5,2,1,BR)});
O('coffeem',4,7,'커피머신','paint',m=>{m.b(0,0,0,4,7,5,'#c9826b').s('S',1,1,2,2,'#40424c');m.b(1,0,0,2,1,1,'#9aa0aa')});
O('beancan',3,3,'원두통','paint',m=>{m.b(0,0,0,3,3,3,'#e4e1da').t(0,0,3,3,'#c9a982')});
O('spice',8,3,'양념통 세트','wood',m=>{m.b(0,0,0,8,3,1,'#c9a982');m.mat='paint';m.b(0,1,1,2,2,2,WH).t(0,0,2,1,RD);m.b(3,1,1,2,2,2,WH).t(0,0,2,1,G3);m.b(6,1,1,2,2,2,WH).t(0,0,2,1,DK)});
O('fruit',6,6,'과일 바구니','wood',m=>{m.b(0,0,0,6,6,2,'#c9a982').t(1,1,4,4,'#a98a66');m.mat='paint';m.b(1,1,2,2,2,1,'#d35f5f');m.b(3,2,2,2,2,1,'#e6c45e');m.b(2,3,2,2,2,1,'#9cc07a')});
O('delivery',6,4,'배달 음식','paint',m=>{m.b(0,0,0,6,4,4,WH,L(WH,.02)).s('S',2,3,2,1,'#d68a5e');m.b(2,1,4,2,1,1,WH)});
O('cupnoodle',3,3,'컵라면','paint',m=>{m.b(0,0,0,3,3,2,'#d35f5f').t(0,0,3,3,WH).s('S',0,0,3,1,WH)});
// ---- 현관 ----
O('sneakers',5,6,'운동화','fabric',m=>{m.b(0,0,0,2,6,1,WH).t(0,1,2,2,LI);m.b(3,0,0,2,6,1,WH).t(0,1,2,2,LI)});
O('dressshoes',5,6,'구두','paint',m=>{m.b(0,0,0,2,6,1,'#5a4a42').t(0,0,2,1,L('#5a4a42',.1));m.b(3,0,0,2,6,1,'#5a4a42').t(0,0,2,1,L('#5a4a42',.1))});
O('slippers',5,5,'슬리퍼','fabric',m=>{m.b(0,0,0,2,5,1,CO.mint).t(0,0,2,2,D(CO.mint,.08));m.b(3,0,0,2,5,1,CO.mint).t(0,0,2,2,D(CO.mint,.08))});
O('parcels',8,6,'택배 상자','paint',m=>{m.b(0,0,0,8,6,3,CO.kraft).t(0,2,8,1,'#d8cbb3');m.b(1,1,3,6,4,2,CO.kraft).t(0,1,6,1,'#d8cbb3')});
O('mail',4,3,'우편물','paint',m=>{m.b(0,0,0,4,3,1,WH).t(0,0,4,1,'#c9d6dc').t(1,2,2,1,RD)});
O('keyhook',5,1,'열쇠걸이','wood',m=>{m.b(0,0,14,5,1,2,'#c9a982');m.mat='metal';m.b(1,0,12,1,1,2,GD);m.b(3,0,12,1,1,2,MT)});
// ---- 욕실 ----
O('toothcup',2,2,'칫솔컵','paint',m=>{m.b(0,0,0,2,2,2,CO.mint);m.b(0,0,2,1,1,2,'#5fa8d3');m.b(1,1,2,1,1,2,CO.blush)});
O('shampoo',6,2,'샴푸 세트','paint',m=>{m.b(0,0,0,2,2,4,WH).t(0,0,2,1,DK);m.b(2,0,0,2,2,3,CO.mint);m.b(4,0,0,2,2,3,CO.blush)});
O('soap',3,2,'비누','paint',m=>{m.b(0,0,0,3,2,1,'#f2e6c6')});
O('bathmat',10,14,'욕실 매트','fabric',m=>{m.b(0,0,0,10,14,0,CO.blue).t(0,0,10,14,CO.blue).t(1,1,8,12,L(CO.blue,.05))});
O('bscale',6,6,'체중계','paint',m=>{m.b(0,0,0,6,6,1,WH).t(2,1,2,1,'#40424c')});
O('tpholder',3,2,'휴지 걸이','metal',m=>{m.b(0,0,9,3,1,2,MT);m.mat='paint';m.b(0,1,8,3,1,3,WH)});
// ---- 베란다 ----
O('bigplant',8,8,'큰 화분','paint',m=>{pot(m,1,1,6,6,6,'#9a958d');m.b(3,3,6,2,2,5,BR);m.b(0,0,11,8,8,4,'#7a9c6a','#9cc08a');m.b(1,1,15,6,6,3,'#7a9c6a','#9cc08a');m.b(2,2,18,4,4,2,'#7a9c6a','#9cc08a')});
O('plantshelf',12,6,'화분 선반','wood',m=>{m.b(0,0,0,1,6,12,BR);m.b(11,0,0,1,6,12,BR);m.b(1,0,3,10,6,1,'#c9a982');m.b(1,0,7,10,6,1,'#c9a982');m.b(1,0,11,10,6,1,'#c9a982');m.mat='paint';m.b(2,2,4,3,3,2,'#c9826b');m.b(7,2,4,3,3,2,'#e4e1da');m.b(4,2,8,4,3,2,'#c9826b');m.b(2,2,12,3,3,2,'#e4e1da');m.b(7,2,12,3,3,2,'#c9826b')});
O('campchair',10,10,'캠핑 의자','fabric',m=>{m.b(0,1,0,1,8,5,DK);m.b(9,1,0,1,8,5,DK);m.b(1,2,4,8,7,1,'#6f8f6a');m.b(1,1,4,8,1,8,'#6f8f6a');m.b(0,1,5,1,1,7,DK);m.b(9,1,5,1,1,7,DK)});
O('bike',27,9,'자전거','metal',m=>{const px=new Map(),put=(x,z,c,y=4,d=1)=>{const k=x+','+z+','+y;if(!px.has(k))px.set(k,[x,z,c,y,d])},line=(x0,z0,x1,z1,c,y,d)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(z1-z0))||1;for(let i=0;i<=n;i++)put(Math.round(x0+(x1-x0)*i/n),Math.round(z0+(z1-z0)*i/n),c,y,d)};
 const TY='#4a4b52',FR='#5f8a7a',SE='#3c3d43',ME='#9aa0aa';
 for(const cx of[5,21])for(let a=0;a<120;a++){const t=a/120*6.2832;put(Math.round(cx+Math.cos(t)*5),Math.round(5+Math.sin(t)*5),TY,3,2)}
 for(const cx of[5,21])put(cx,5,ME,3,2);
 line(5,5,12,4,FR);line(12,4,10,10,FR);line(10,10,18,10,FR);line(12,4,18,9,FR);line(18,10,21,5,ME,3,2);line(5,5,10,10,FR);
 line(18,11,18,12,ME);
 const L=[...px.values()];const rows={};for(const p of L){const k=p[1]+'|'+p[3]+'|'+p[4];(rows[k]=rows[k]||[]).push(p)}
 for(const k in rows){const r=rows[k].sort((a,b)=>a[0]-b[0]);let s=0;for(let i=1;i<=r.length;i++){if(i===r.length||r[i][0]!==r[i-1][0]+1||r[i][2]!==r[s][2]){m.b(r[s][0],r[s][3],r[s][1],r[i-1][0]-r[s][0]+1,r[s][4],1,r[s][2]);s=i}}}
 m.b(8,3,12,4,3,1,SE);m.b(9,4,11,1,1,1,ME);
 m.b(18,0,13,1,9,1,ME);m.b(18,0,13,1,2,1,SE);m.b(18,7,13,1,2,1,SE);
 m.b(12,2,3,1,5,1,SE);m.b(11,1,3,2,1,1,SE);m.b(12,7,3,2,1,1,SE)});
O('broom',4,2,'청소도구','paint',m=>{m.b(0,0,0,4,2,2,'#d6b25e');m.b(1,0,2,1,1,18,BR);m.b(2,1,0,2,1,1,'#7d8fa3');m.b(3,1,1,1,1,19,MT)});
O('recycle',15,6,'분리수거함','paint',m=>{m.b(0,0,0,5,6,8,'#7fa4c9').t(1,1,3,1,D('#7fa4c9',.15));m.b(5,0,0,5,6,8,'#8fbf8a').t(1,1,3,1,D('#8fbf8a',.15));m.b(10,0,0,5,6,8,'#e0b25e').t(1,1,3,1,D('#e0b25e',.15))});
// ---- 상혁 ----
O('sandbag',10,10,'샌드백','fabric',m=>{m.b(0,0,0,10,10,3,DK,'#55565c');m.b(2,2,3,6,6,22,RD).s('S',0,2,6,1,D(RD,.12)).s('S',0,19,6,1,D(RD,.12))});
O('kettlebell',3,3,'케틀벨','metal',m=>{m.b(0,0,0,3,3,2,'#55565c');m.b(0,1,2,1,1,1,'#55565c');m.b(2,1,2,1,1,1,'#55565c');m.b(0,1,3,3,1,1,'#55565c')});
O('foamroller',9,3,'폼롤러','fabric',m=>{m.b(0,0,0,9,3,2,'#5fa8d3').t(2,0,1,3,D('#5fa8d3',.08)).t(6,0,1,3,D('#5fa8d3',.08))});
O('yogamat',12,3,'요가매트(말림)','fabric',m=>{m.b(0,0,0,12,3,2,'#a99bd0').s('S',0,0,1,2,D('#a99bd0',.1))});
O('glovehook',8,2,'글러브 걸이','wood',m=>{m.b(0,0,16,8,1,2,BR);m.mat='fabric';m.b(0,1,10,3,1,5,RD);m.b(5,1,10,3,1,5,RD);m.b(1,1,15,1,1,1,DK);m.b(6,1,15,1,1,1,DK);m.b(3,1,12,2,1,3,'#e4e1da')});
O('protein',4,4,'프로틴 통','paint',m=>{m.b(0,0,0,4,4,4,DK).t(0,0,4,4,'#55565c').s('S',0,1,4,2,'#e6c45e')});
O('shaker',2,2,'쉐이커','paint',m=>{m.b(0,0,0,2,2,3,'#c9d6dc');m.b(0,0,3,2,2,1,DK)});
// ---- 수연 ----
O('binder',6,8,'결재 서류철','paint',m=>{m.b(0,0,0,6,8,2,CO.navy).t(1,1,4,2,WH)});
O('receipts',5,4,'영수증 더미','paint',m=>{m.b(0,0,0,5,4,1,'#f5f3ef').t(1,0,1,4,LI).t(3,0,1,4,LI)});
O('tumbler',2,2,'텀블러','metal',m=>{m.b(0,0,0,2,2,3,'#9fb2c2');m.b(0,0,3,2,2,1,DK)});
O('ecan',2,2,'에너지드링크','metal',m=>{m.b(0,0,0,2,2,2,'#5fa8d3').s('S',0,1,2,1,'#e6c45e')});
O('idcard',4,5,'사원증 목걸이','paint',m=>{m.b(1,0,0,2,1,0,CO.navy).t(0,0,2,1,CO.navy);m.b(0,1,0,4,4,1,WH).t(1,1,2,2,'#b9ccd6')});
}

// ── 크리스마스 오브젝트 ──
{const GR='#4f7a5a',GT='#6a9a72',RD2='#c2413b',GD2='#e0b54a',WH2='#f3f1ec',BR2='#8a6a52',DK2='#4a4b52';
const O=(k,W,D,nm,mt,f)=>{const m=C[k]=M(W,D,nm);if(mt)m.mat=mt;f(m);return m};
O('xtree',15,15,'크리스마스 트리','paint',m=>{m.b(5,5,0,5,5,1,RD2,L(RD2,.06));m.b(7,7,1,1,1,2,BR2);const orn=[RD2,GD2,'#6f9fcf',WH2];let seed=5;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
 const disc=(r,z,last)=>{for(let dy=-r;dy<=r;dy++){const hw=Math.round(Math.sqrt(Math.max(0,r*r-dy*dy+r*.6)));if(hw<0)continue;const w=Math.min(15,2*hw+1),x=7-Math.floor(w/2);const b=m.b(x,7+dy,z,w,1,2,GR,L(GR,.03));
   if(dy===r||dy===-r)for(const f of['S','N'])if(rnd()<.55)b.s(f,Math.floor(rnd()*w),Math.floor(rnd()*2),1,1,orn[Math.floor(rnd()*4)]);
   if(last){b.s('S',0,0,w,1,D(GR,.06));b.s('N',0,0,w,1,D(GR,.06))}
   if(Math.abs(dy)<r)for(const f of['E','W'])if(rnd()<.25)b.s(f,0,Math.floor(rnd()*2),1,1,orn[Math.floor(rnd()*4)])}};
 [[7,3],[6,5],[5,7],[4,9]].forEach(([r,z],i)=>disc(r,z,i===0));[[5,10],[4,12],[3,14],[2,16]].forEach(([r,z],i)=>disc(r,z,i===0));[[3,16],[2,18],[1,20]].forEach(([r,z],i)=>disc(r,z,i===0));
 m.b(7,7,22,1,1,1,GD2);m.b(6,7,23,3,1,1,GD2);m.b(7,7,24,1,1,1,GD2)});
O('xtreefull',15,15,'장식 가득 트리','paint',m=>{m.b(3,3,0,9,9,1,'#a93a3a',L('#a93a3a',.06)).t(0,0,9,1,WH2).t(0,8,9,1,WH2).t(0,0,1,9,WH2).t(8,0,1,9,WH2);m.b(7,7,1,1,1,2,BR2);
 const orn=[RD2,GD2,'#6f9fcf','#c46aa0',WH2,'#d9893a'],LT='#f6dc8a',GL='#e2bb4e';let seed=11;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};const pk=()=>orn[Math.floor(rnd()*orn.length)];
 const disc=(r,z,last,ti)=>{for(let dy=-r;dy<=r;dy++){const hw=Math.round(Math.sqrt(Math.max(0,r*r-dy*dy+r*.6)));const w=Math.min(15,2*hw+1),x=7-Math.floor(w/2);const b=m.b(x,7+dy,z,w,1,2,GR,L(GR,.03));
   for(const f of(dy>=0?['S']:[]).concat(dy<=0?['N']:[])){for(let u=(ti*2+Math.abs(dy))%3;u<w;u+=3)b.s(f,u,1,1,1,pk());for(let u=(ti*2+Math.abs(dy)+1)%3;u<w;u+=3)b.s(f,u,0,1,1,((u/3|0)+ti)%2?'@b1':'@b2');if(last&&Math.abs(dy)===r)b.s(f,0,1,w,1,GL)}
   if(Math.abs(dy)<r&&(dy+ti+30)%3===0)for(const f of['E','W'])b.s(f,0,1,1,1,pk());if(Math.abs(dy)<r&&(dy+ti+30)%3===1)for(const f of['E','W'])b.s(f,0,0,1,1,(dy+ti)%2?'@b1':'@b2');if(last)for(const f of['E','W'])b.s(f,0,0,1,1,GL);if(last&&dy===r){b.t(0,0,1,1,GL);b.t(w-1,0,1,1,GL)}if(last&&dy>=0&&dy<r){const n=Math.min(15,2*Math.round(Math.sqrt(Math.max(0,r*r-(dy+1)*(dy+1)+r*.6)))+1);if(n<w){b.t(0,0,1,1,GL);b.t(w-1,0,1,1,GL)}if(n<w-2){b.t(1,0,1,1,GL);b.t(w-2,0,1,1,GL)}}
   }};
 let ti=0;[[7,3],[6,5],[5,7],[4,9]].forEach(([r,z],i)=>disc(r,z,i===0,ti++));[[5,10],[4,12],[3,14],[2,16]].forEach(([r,z],i)=>disc(r,z,i===0,ti++));[[3,16],[2,18],[1,20]].forEach(([r,z],i)=>disc(r,z,i===0,ti++));
 m.b(7,7,22,1,1,1,GD2);m.b(6,7,23,3,1,1,GD2).s('S',1,0,1,1,L(GD2,.25));m.b(7,7,24,1,1,1,GD2)});
O('xtreemini',5,5,'미니 트리','paint',m=>{m.b(1,1,0,3,3,1,WH2);m.b(0,0,1,5,5,2,GR,GT).s('S',1,1,1,1,RD2).s('S',3,0,1,1,GD2);m.b(1,1,3,3,3,2,GR,GT).s('S',1,1,1,1,GD2);m.b(2,2,5,1,1,1,GD2)});
O('wreath',7,1,'리스','paint',m=>{m.b(1,0,13,5,1,1,GR);m.b(0,0,14,1,1,5,GR);m.b(6,0,14,1,1,5,GR);m.b(1,0,19,5,1,1,GR);m.b(1,0,14,1,1,1,GR);m.b(5,0,14,1,1,1,GR);m.b(1,0,18,1,1,1,GR);m.b(5,0,18,1,1,1,GR);m.b(2,0,13,3,1,1,RD2);m.b(3,0,12,1,1,1,RD2);m.b(3,0,19,1,1,1,GD2)});
O('garland',21,1,'전구 가랜드','paint',m=>{for(let x=0;x<21;x++){const z=22-Math.round(Math.sin(x/20*Math.PI)*2);m.b(x,0,z,1,1,1,GR);if(x%3===1){const bb=m.b(x,0,z-1,1,1,1,[RD2,GD2,'#6f9fcf','#f3f1ec'][(x/3|0)%4]);const gk=['@gr','@gg','@gb','@gw'][(x/3|0)%4]+((x/3|0)%2?'1':'2');['S','N','E','W'].forEach(f=>bb.s(f,0,0,1,1,gk));bb.t(0,0,1,1,gk)}}});
O('gifts',9,6,'선물 상자','paint',m=>{m.b(0,1,0,5,5,3,RD2).s('S',2,0,1,3,GD2).t(2,0,1,5,GD2);m.b(5,2,0,4,4,2,'#5f8a7a').s('S',1,0,1,2,WH2).t(1,0,1,4,WH2);m.b(1,2,3,3,3,2,'#6f9fcf').s('S',1,0,1,2,RD2).t(1,0,1,3,RD2)});
O('stocking',3,1,'양말 장식','fabric',m=>{m.b(0,0,16,2,1,1,WH2);m.b(0,0,12,2,1,4,RD2);m.b(0,0,11,3,1,1,RD2);m.b(2,0,12,1,1,1,RD2)});
O('snowman',4,4,'눈사람 인형','paint',m=>{m.b(0,0,0,4,4,3,WH2).s('S',1,1,2,1,'#9aa0aa');m.b(1,1,3,2,2,2,WH2).s('S',0,1,2,1,'#d68a5e');m.b(1,1,5,2,2,1,DK2);m.b(0,1,3,4,2,1,RD2)});
O('poinsettia',5,5,'포인세티아','paint',m=>{m.b(1,1,0,3,3,3,GD2,L(GD2,.06));m.b(0,0,3,5,5,1,'#5a8a5e','#6f9a72');m.b(1,0,4,3,5,1,RD2,'#d9534c');m.b(0,1,4,1,3,1,RD2,'#d9534c');m.b(4,1,4,1,3,1,RD2,'#d9534c');m.b(2,2,5,1,1,1,GD2)});
O('xcandle',5,3,'크리스마스 캔들','paint',m=>{m.b(0,0,0,5,3,1,GR);m.b(0,1,1,1,1,3,RD2);m.b(2,1,1,1,1,4,WH2);m.b(4,1,1,1,1,3,RD2);[[0,4,'@c1'],[2,5,'@c2'],[4,4,'@c1']].forEach(([x,z,k])=>{const f=m.b(x,1,z,1,1,1,GD2);['S','N','E','W'].forEach(q=>f.s(q,0,0,1,1,k));f.t(0,0,1,1,k)})});
O('ginger',5,4,'과자 집','paint',m=>{m.b(0,0,0,5,4,3,'#b0764f').s('S',2,0,1,2,'#7a4a33').s('S',0,2,5,1,WH2);m.b(0,0,3,5,4,1,WH2);m.b(1,1,4,3,2,1,'#b0764f').t(1,0,1,2,RD2)});
O('nutcracker',3,2,'호두까기 인형','paint',m=>{m.b(0,0,0,3,2,1,DK2);m.b(1,0,1,1,2,2,DK2);m.b(0,0,3,3,2,2,RD2).s('S',1,0,1,2,GD2);m.b(1,0,5,1,2,1,'#e6c9a8');m.b(1,0,6,1,2,2,DK2)});
O('santahat',3,3,'산타 모자','fabric',m=>{m.b(0,0,0,3,3,1,WH2);m.b(1,0,1,1,3,1,RD2);m.b(1,1,2,1,1,1,WH2)});
O('cocoa',2,2,'코코아 머그','paint',m=>{m.b(0,0,0,2,2,2,RD2).t(0,0,2,2,'#7a4a33')});
O('xfireplace',25,6,'크리스마스 벽난로','paint',m=>{const c='#ebe4d8',st='#a59d93';m.b(3,5,0,19,1,1,st,L(st,.05));const r=m.b(1,0,0,23,5,15,c);r.s('S',6,1,11,9,'#4a4044').s('S',6,9,11,1,D(c,.12)).s('S',7,1,9,1,BR2);[[2,[['@fa',9],['@f1',10],['@f2',11],['@f1',12],['@fb',13]]],[3,[['@fb',9],['@f2',10],['@f3',11],['@f2',12],['@fa',13]]],[4,[['@fa',10],['@f2',11],['@fb',12]]],[5,[['@t2',10],['@f3',11],['@t1',12]]],[6,[['@t1',11]]],[7,[['@t3',11]]]].forEach(([v,row])=>row.forEach(([k,u])=>r.s('S',u,v,1,1,k)));r.s('S',2,0,1,14,D(c,.06)).s('S',20,0,1,14,D(c,.06));m.b(0,0,15,25,6,1,L(c,.03),L(c,.06)).s('S',0,0,25,1,D(c,.08))});
O('reindeer',10,5,'루돌프 인형','fabric',m=>{const b='#a0704e',dk='#6e4a33';[[2,1],[6,1],[2,3],[6,3]].forEach(([x,y])=>m.b(x,y,0,1,1,3,dk));m.b(1,2,5,1,1,1,WH2);m.b(2,1,3,5,3,3,b,L(b,.05)).s('S',0,0,5,1,L(b,.12)).s('N',0,0,5,1,L(b,.12));m.b(6,2,6,1,1,2,b);m.b(6,1,8,3,3,2,b,L(b,.05)).s('S',1,1,1,1,DK2).s('N',1,1,1,1,DK2);m.b(9,2,8,1,1,1,RD2);m.b(6,1,10,1,1,1,dk);m.b(6,3,10,1,1,1,dk);m.b(5,1,11,1,1,1,dk);m.b(7,1,11,1,1,1,dk);m.b(5,3,11,1,1,1,dk);m.b(7,3,11,1,1,1,dk)});
O('santa',5,5,'산타 인형','fabric',m=>{m.b(0,0,0,5,5,4,RD2,L(RD2,.05)).s('S',0,0,5,1,WH2).s('S',0,2,5,1,DK2).s('S',2,2,1,1,GD2);m.b(1,1,4,3,3,2,'#f0c9a8').s('S',0,0,3,1,WH2).s('S',0,1,1,1,WH2).s('S',2,1,1,1,WH2);m.b(1,1,6,3,3,1,WH2);m.b(2,2,7,1,1,1,RD2);m.b(2,2,8,1,1,1,WH2)});
O('snowglobe',5,5,'스노글로브','paint',m=>{const g='#cfe1e8';m.b(0,0,0,5,5,1,BR2,L(BR2,.05)).s('S',0,0,5,1,D(BR2,.1));m.b(0,1,1,5,3,3,g);m.b(1,0,1,3,5,3,g).s('S',1,0,1,2,GR).s('S',1,2,1,1,GD2).s('S',0,2,1,1,WH2).s('S',2,1,1,1,WH2);m.b(1,1,4,3,3,1,g)});
O('candycane',5,3,'지팡이 사탕 장식','paint',m=>{m.b(0,0,0,5,3,1,'#e4e4e6',L('#e4e4e6',.03));const sh=m.b(2,1,1,1,1,12,WH2);for(let v=0;v<12;v+=3){sh.s('S',0,v,1,1,RD2);sh.s('N',0,v,1,1,RD2);sh.s('E',0,v,1,1,RD2);sh.s('W',0,v,1,1,RD2)}m.b(0,1,13,3,1,1,WH2,RD2).s('S',1,0,1,1,RD2);m.b(0,1,12,1,1,1,RD2);m.b(0,1,11,1,1,1,WH2)});
O('sled',14,7,'장식 썰매','wood',m=>{const w='#b8875a';[1,5].forEach(y=>{m.b(0,y,0,13,1,1,RD2);m.b(13,y,0,1,1,3,RD2);m.b(12,y,3,1,1,1,RD2);[2,10].forEach(x=>m.b(x,y,1,1,1,1,BR2))});const t=m.b(0,1,2,12,5,1,w,L(w,.05));t.s('S',0,0,12,1,D(w,.08));[3,7].forEach(x=>t.t(x,0,1,5,D(w,.1)))});
O('lantern',4,4,'크리스마스 랜턴','metal',m=>{const k='#4a4b52',g='#f3d89a';m.b(0,0,0,4,4,1,k);const r=m.b(0,0,1,4,4,4,g);['S','N','E','W'].forEach(f=>r.s(f,1,1,2,3,'@lg').s(f,0,0,1,4,k).s(f,3,0,1,4,k).s(f,1,0,2,1,'@lw'));m.b(0,0,5,4,4,1,k);m.b(1,1,6,2,2,1,k)});
O('cookies',7,7,'쿠키 접시','paint',m=>{disk(m,3,3,3,0,1,WH2,L(WH2,.02));const g='#b0764f';[[1,1],[4,1],[1,4],[4,4]].forEach(([x,y])=>m.b(x,y,1,2,2,1,g).t(0,0,1,1,WH2).t(1,1,1,1,WH2));m.b(3,3,1,1,1,1,RD2)});
O('buche',9,5,'부쉬 드 노엘','paint',m=>{m.b(0,0,0,9,5,1,WH2,L(WH2,.02));const c='#6b4a3a',r=m.b(1,1,1,7,3,2,c,L(c,.05));r.s('S',0,0,7,1,D(c,.1)).s('S',2,1,1,1,D(c,.1)).s('S',5,1,1,1,D(c,.1));['E','W'].forEach(f=>r.s(f,0,0,3,2,'#e9d7c0').s(f,1,0,1,1,c));r.t(2,1,1,1,GR).t(3,1,1,1,RD2).t(4,1,1,1,GR)});
O('pinebasket',6,6,'솔방울 바구니','wood',m=>{const c='#b0875a',p1='#7a5638',p2='#8a6444';m.b(0,0,0,6,6,2,c,D(c,.2)).s('S',0,1,6,1,D(c,.08)).s('N',0,1,6,1,D(c,.08)).s('E',0,1,6,1,D(c,.08)).s('W',0,1,6,1,D(c,.08));[[1,1,p1],[3,1,p2],[1,3,p2],[3,3,p1]].forEach(([x,y,col])=>m.b(x,y,2,2,2,1,col,L(col,.08)))});
O('xpillow',8,4,'크리스마스 쿠션','fabric',m=>{m.b(0,0,0,8,4,3,RD2,L(RD2,.05)).s('S',3,1,2,1,WH2).t(3,1,2,2,WH2)});
}



// 수납가구 옆·뒤 구분: 앞에 무늬가 있는 큰 상자는 옆면 앞쪽 모서리를 밝게, 뒤쪽 모서리를 어둡게, 뒷면엔 뒷판 테두리
for(const k in C){for(const b of C[k].bs){const sd=b.dec.filter(d=>d.f==='S').length;if(sd<2||b.h<5||b.d<5||b.w<5)continue;if(b.dec.some(d=>d.f!=='S'))continue;const c=b.c,h=b.h,d=b.d,w=b.w;b.dec.push({f:'E',u:0,v:0,w:1,h,c:L(c,.05)},{f:'E',u:d-1,v:0,w:1,h,c:D(c,.07)},{f:'W',u:d-1,v:0,w:1,h,c:L(c,.05)},{f:'W',u:0,v:0,w:1,h,c:D(c,.07)},{f:'N',u:1,v:1,w:w-2,h:h-2,c:D(c,.05)})}}
// 색 프리셋: 재질별로 어울리는 색을 따로 정해 둠 (원목은 원목 느낌, 천은 패브릭 느낌, 철제는 도장 느낌)
function mix(a,b,t){const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function mkPreset(nm,hex,wood){return{nm,hex,fabric:hex,woodHex:wood||null}}
const PRESET=[['화이트','#eeebe6'],['라이트 오크','#d8c1a0','#d2b48c'],['월넛','#8a6a52','#7a5a44'],['애쉬 그레이','#b4b3ae'],['세이지','#9db5a1'],['포그 블루','#9fb2c2'],['네이비','#55648c'],['블러시','#dcb3aa'],['테라코타','#c27f69'],['크림','#efe4c8'],['올리브','#8a8a52'],['버건디','#7c3a44'],['틸','#3f7a7a'],['슬레이트','#5f6b78'],['딥 그레이','#45464c']].map(a=>mkPreset(...a));
// 재질별 색 입히기: 천·도장=고른 색 그대로 / 원목=갈색 계열 안에서 톤만 / 철제=회색 계열 안에서 살짝 물듦
function matTarget(p,mt){const [hp,sp,lp]=toHsl(hx(p.hex));
 if(mt==='wood'){if(p.woodHex)return p.woodHex;const [r,g,b]=hx(p.hex),Y=(.299*r+.587*g+.114*b)/255;const warm=sp>.08&&(hp<60||hp>330);let d=((hp-32+540)%360)-180;const h=warm?32+Math.max(-8,Math.min(8,d*.35)):32;const sat=sp<=.08?.18:(warm?.36:.24);return toHex(h,sat,.2+Y*.55)}
 if(mt==='metal'){return toHex(hp,Math.min(sp,.5)*.22,.2+lp*.55)}
 return p.hex}
function tintC(col,mt,base,p){if(!p||!mt||!base||!col)return col;const t=matTarget(p,mt);const [h0,s0,l0]=toHsl(hx(col)),[hb,sb,lb]=toHsl(hx(base)),[ht,st,lt]=toHsl(hx(t));
 return toHex(ht,cl(st),cl(lt+(l0-lb)))}const FR={S:'W',W:'N',N:'E',E:'S'};
function rot(m,r){let W=m.W,Dp=m.D;let bs=m.bs.map(b=>({...b,dec:b.dec.map(d=>({...d})),top:b.top.map(t=>({...t}))}));
 for(let i=0;i<r;i++){bs=bs.map(b=>({...b,x:Dp-b.y-b.d,y:b.x,w:b.d,d:b.w,dec:b.dec.map(d=>({...d,f:FR[d.f]})),top:b.top.map(t=>({...t,x:b.d-t.y-t.d,y:t.x,w:t.d,d:t.w}))}));[W,Dp]=[Dp,W]}
 return{W,D:Dp,bs}}
function order(bs){const n=bs.length,before=bs.map(()=>new Set());
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(i===j)continue;const a=bs[i],b=bs[j];if(a.x>=b.x+b.w||b.x>=a.x+a.w)continue;
  const yo=a.y<b.y+b.d&&b.y<a.y+a.d;let ab;if(yo&&a.z+a.h<=b.z)ab=true;else if(yo&&b.z+b.h<=a.z)ab=false;else if(a.y+a.d<=b.y)ab=true;else if(b.y+b.d<=a.y)ab=false;else ab=(a.y+a.d)<(b.y+b.d)||((a.y+a.d)===(b.y+b.d)&&a.z<b.z);if(ab)before[j].add(i)}
 const out=[],done=new Set();while(out.length<n){let k=-1;for(let i=0;i<n;i++)if(!done.has(i)&&[...before[i]].every(q=>done.has(q))){k=i;break}if(k<0)k=[...Array(n).keys()].find(i=>!done.has(i));done.add(k);out.push(bs[k])}return out}
const NOTINT=new Set([P.gl,L(P.gl,-.04),'#c9d6dc','#40424c','#7fd6e8','#7ad28a','#b9ccd6','#cfe0ea']);
const isDarkDetail=(c,base)=>{if(!base||typeof c!=='string'||c.length!==7)return false;const l=toHsl(hx(c))[2],lb=toHsl(hx(base))[2];return l<.42&&lb>.55};
const STYLE={detail:1,soft:1,hue:1,noise:{pat:3,t:.08,mat:['fabric','wood']}};
const _hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const MIX=(a,b,t)=>{const A=_hx(a),B=_hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const ANIM={'@gr1':['#c2413b','#c2413b','#7e3a38','#7e3a38'],'@gr2':['#7e3a38','#7e3a38','#c2413b','#c2413b'],'@gg1':['#e0b54a','#e0b54a','#8f7a44','#8f7a44'],'@gg2':['#8f7a44','#8f7a44','#e0b54a','#e0b54a'],'@gb1':['#6f9fcf','#6f9fcf','#4f6a84','#4f6a84'],'@gb2':['#4f6a84','#4f6a84','#6f9fcf','#6f9fcf'],'@gw1':['#f3f1ec','#f3f1ec','#a9a7a2','#a9a7a2'],'@gw2':['#a9a7a2','#a9a7a2','#f3f1ec','#f3f1ec'],'@fa':['#e0883a','#4a4044','#d9733a','#4a4044'],'@fb':['#4a4044','#e0883a','#4a4044','#d9733a'],'@f1':['#e0883a','#f2c25a','#d9733a','#f2c25a'],'@f2':['#f2c25a','#f6dc8a','#f2c25a','#e0883a'],'@f3':['#f6dc8a','#f2c25a','#f6dc8a','#f6dc8a'],'@t1':['#f2c25a','#4a4044','#4a4044','#f6dc8a'],'@t2':['#4a4044','#f6dc8a','#f2c25a','#4a4044'],'@t3':['#4a4044','#4a4044','#f6dc8a','#4a4044'],'@lg':['#f3d89a','#f6e2ae','#efcf86','#f6e2ae'],'@lw':['#f6e7b8','#faf0cc','#f3e0a6','#faf0cc'],'@b1':['#f6dc8a','#f6dc8a','#b8984e','#b8984e'],'@b2':['#b8984e','#b8984e','#f6dc8a','#f6dc8a'],'@c1':['#e0b54a','#f6dc8a','#e0b54a','#f2c25a'],'@c2':['#f6dc8a','#e0b54a','#f2c25a','#e0b54a']};window.ANIM=ANIM;
const NB=c=>{if(typeof c==='string'&&c[0]==='@'){const a=ANIM[c];return a?a[(window.AF||0)%a.length]:'#f00'}if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;const v=_hx(c);return Math.max(...v)<50?MIX(c,'#3c3d43',.6):c};
function draw(g,m,r,ox,oy,shadow=true,pi=-1,o=STYLE){const p=typeof pi==='object'?pi:(pi>=0?PRESET[pi]:null);const R=(x,y,w,h,c)=>{if(w>0&&h>0){g.fillStyle=NB(c);g.fillRect(ox+x,oy+y,w,h);if(window.__AP&&typeof c==='string'&&c[0]==='@')window.__AP.push([g,ox+x,oy+y,w,h,c])}};const P1=(x,y,c)=>R(x,y,1,1,c);const q=rot(m,r);
 const Lf=o.hue?(c,a)=>MIX(L(c,a),'#fff0c8',.1):L,Df=o.hue?(c,a)=>MIX(D(c,a),'#2c3a78',.1):D;
 if(shadow){g.globalAlpha=.16;R(-1,1,q.W+2,q.D+1,'#2a2040');g.globalAlpha=1}
 for(const b of order(q.bs)){const T=c=>((typeof c==='string'&&c[0]==='@')||NOTINT.has(c)||(p&&isDarkDetail(c,m.base[b.mt])))?c:tintC(c,b.mt,m.base[b.mt],p);const bc=T(b.c);const top=b.y-b.z-b.h,fy=b.y+b.d-b.z-b.h;const tc=b.tp?T(b.tp):Lf(bc);
  const soft=o.soft&&b.mt==='fabric'&&b.w>=4&&b.h>=3;let snap=null;
  if(soft)snap=[[b.x,top],[b.x+b.w-1,top],[b.x,fy+b.h-1],[b.x+b.w-1,fy+b.h-1]].map(([x,y])=>[x,y,g.getImageData(ox+x,oy+y,1,1)]);
  R(b.x,top,b.w,b.d,tc);R(b.x,fy,b.w,b.h,bc);
  const n=o.noise;if(n&&(!n.mat||n.mat.includes(b.mt))){const ck=(x0,y0,w,h,base)=>{const c=MIX(base,D(base,.12),n.t);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((x0+x+y0+y)%2===0)P1(x0+x,y0+y,c)};ck(b.x,fy,b.w,b.h,bc);ck(b.x,top,b.w,b.d,tc)}
  for(const t of b.top)R(b.x+t.x,top+t.y,t.w,t.d,T(t.c));
  if(b.h>2)R(b.x,fy+b.h-1,b.w,1,Df(bc,.06));
  for(const d of b.dec)if(d.f==='S')R(b.x+d.u,b.y+b.d-b.z-d.v-d.h,d.w,d.h,T(d.c));
  if(o.detail){if(b.w<=2&&b.h>=3&&b.z===0)R(b.x,fy+b.h-1,b.w,1,Df(bc,.2));
   if(b.mt==='fabric'&&b.w>=4&&b.h>=3)for(let x=1;x<b.w-1;x++)if(Math.min(x,b.w-1-x)%2===1)P1(b.x+x,fy+1,Df(bc,.07));
   if(b.mt==='fabric'&&b.w>=4&&b.d>=3)R(b.x,top+b.d-1,b.w,1,Df(tc,.03));
   for(const d of b.dec)if(d.f==='S'&&d.w>=3&&d.h>=3&&d.c!==b.c){const dc=T(d.c),x0=b.x+d.u,y0=b.y+b.d-b.z-d.v-d.h;R(x0,y0,d.w,1,Lf(dc,.06));R(x0,y0+d.h-1,d.w,1,Df(dc,.06))}
   if(b.dec.filter(d=>d.f==='S').length>=2&&b.w>=6&&b.h>=5){R(b.x,fy,1,b.h,Df(bc,.04));R(b.x+b.w-1,fy,1,b.h,Df(bc,.04))}}
  if(soft)for(const [x,y,id] of snap)g.putImageData(id,ox+x,oy+y);
 }
 return q}

// 모든 가구·물건 색 바꾸기 가능하게: 재질 없는 부품에 재질 지정
// ===== 추가 가구 (12/26): 준비대·음료 냉장고·가벽·주방 선반·욕실 선반 + 소품 =====
{const SS='#b4b9c0',SSd='#8a9098',BK='#3a3b40',KR='#c9a982',GL='#b9ccd6',GLd='#9fb6c4';
const BOT=['#7fa46a','#c9826b','#d6b25e','#7f9bb8','#e0a9a6','#9fd0c4','#efe3c8','#a99bd0'];
// 유리문 안 음료 칸: 앞면(S)에 선반+병 무늬
const bev=(r,u,v,w,h,rows,seed=0)=>{r.s('S',u,v,w,h,GLd);const gap=Math.floor(h/rows);const xs=[];for(let x=0;x<Math.ceil(w/2);x+=2){xs.push(x);if(w-1-x!==x)xs.push(w-1-x)}for(let i=0;i<rows;i++){const sv=v+i*gap;r.s('S',u,sv+gap-1,w,1,SSd);for(const x of xs){const c=BOT[(Math.min(x,w-1-x)/2+i*3+seed)%BOT.length];r.s('S',u+x,sv+gap-3,1,2,c);if(gap>4)r.s('S',u+x,sv+gap-4,1,1,L(c,.08))}}};
const NOFLIP=new Set(['prep4','prep7']);const O2=(k,W,D,nm,mt,f)=>{const m=C[k]=M(W,D,nm);if(mt)m.mat=mt;f(m);if(!NOFLIP.has(k))m.bs.forEach(B=>B.dec.forEach(d=>{d.v=B.h-d.v-d.h}));return m};
// ---- 준비대(프렙 테이블): 조리대와 같은 높이(13칸=83cm), 깊이 12칸(60cm) ----
O2('prep',26,12,'준비대1 스테인리스 작업대','metal',m=>{legs(m,0,0,26,12,12,SSd);m.b(1,0,3,24,12,1,SS,L(SS,.05)).s('S',0,0,24,1,D(SS,.08));m.b(0,0,12,26,12,1,SS,L(SS,.06)).s('S',0,0,26,1,D(SS,.1))});
O2('prep2',26,12,'준비대2 백가드 작업대','metal',m=>{legs(m,0,0,26,12,12,SSd);m.b(1,0,3,24,12,1,SS,L(SS,.05));m.b(1,0,7,24,12,1,SS,L(SS,.05));m.b(0,0,12,26,12,1,SS,L(SS,.06)).s('S',0,0,26,1,D(SS,.1));m.b(0,0,13,26,1,3,SS,L(SS,.04))});
O2('prep3',20,10,'준비대3 원목 상판 카트','metal',m=>{[[0,0],[19,0],[0,9],[19,9]].forEach(([x,y])=>{m.b(x,y,0,1,1,1,BK);m.b(x,y,1,1,1,10,'#55565c')});m.mat='wood';m.b(1,0,3,18,10,1,'#c8a882',L('#c8a882',.06));m.b(0,0,11,20,10,2,'#b89a74',L('#b89a74',.08)).s('S',0,0,20,1,D('#b89a74',.08)).t(0,3,20,1,D('#b89a74',.05)).t(0,6,20,1,D('#b89a74',.05))});
O2('prep4',25,12,'준비대4 하부장 2도어','paint',m=>{kit(m,25,12,WH,{doors:2,top:'#d9c6a5'})});
O2('prep5',20,12,'준비대5 서랍 3단','wood',m=>{const c='#b89a74';const r=m.b(0,0,1,20,11,11,c);for(let k=0;k<3;k++){r.s('S',1,1+k*3,18,2,L(c,.05)).s('S',9,2+k*3,2,1,D(c,.25))}r.s('S',0,10,20,1,D(c,.06));m.b(1,0,0,18,9,1,D(c,.2));m.mat=null;slab(m,0,0,12,20,12,1,'#e4e2de',L('#e4e2de',.02))});
O2('prep6',24,12,'준비대6 오픈 선반 바구니','wood',m=>{const c='#c8a882';m.b(0,0,0,1,12,12,c);m.b(23,0,0,1,12,12,c);m.b(1,0,1,22,12,1,c,L(c,.06));m.b(1,0,6,22,12,1,c,L(c,.06));m.mat='fabric';[2,9,16].forEach(x=>{m.b(x,3,2,6,8,4,KR,L(KR,.06)).s('S',0,0,6,1,D(KR,.12)).s('S',2,1,2,1,D(KR,.2))});[2,14].forEach(x=>m.b(x,4,7,8,7,3,'#efe3c8',L('#efe3c8',.04)).s('S',0,0,8,1,D('#efe3c8',.1)));m.mat='wood';m.b(0,0,12,24,12,1,c,L(c,.08)).s('S',0,0,24,1,D(c,.08))});
O2('prep7',25,12,'준비대7 대리석 상판','paint',m=>{kit(m,25,12,'#46557a',{doors:2,top:'#ebe9e6',hd:'#c9b48a'});m.b(0,0,13,25,12,0,'#ebe9e6').t(3,2,6,1,'#d3d0cc').t(8,3,4,1,'#d3d0cc').t(14,7,7,1,'#d3d0cc').t(19,8,3,1,'#d3d0cc')});
O2('prep8',12,8,'준비대8 3단 키친 트롤리','metal',m=>{const c='#9fd0c4';[[0,0],[11,0],[0,7],[11,7]].forEach(([x,y])=>{m.b(x,y,0,1,1,1,BK);m.b(x,y,1,1,1,12,D(c,.1))});[1,6,11].forEach(z=>{m.b(1,0,z,10,8,1,c,L(c,.06)).s('S',0,0,10,1,D(c,.1));m.b(1,0,z+1,10,1,1,c);m.b(1,7,z+1,10,1,1,c)})});
O2('prep9',29,12,'준비대9 드롭리프 확장형','wood',m=>{const c='#e4e2de';m.mat='paint';const r=m.b(6,0,1,17,11,11,c);r.s('S',8,1,1,9,D(c,.12)).s('S',6,5,1,2,MT).s('S',10,5,1,2,MT).s('S',0,10,17,1,D(c,.06));m.b(7,0,0,15,9,1,D(c,.2));m.b(6,5,4,1,1,8,D(c,.15));m.b(22,5,4,1,1,8,D(c,.15));m.mat='wood';m.b(0,0,12,29,12,1,'#b89a74',L('#b89a74',.08)).s('S',0,0,29,1,D('#b89a74',.08)).t(6,0,1,12,D('#b89a74',.06)).t(22,0,1,12,D('#b89a74',.06))});
O2('prep10',25,12,'준비대10 콘크리트 블록','paint',m=>{const c='#9a9ca2';const r=m.b(0,0,0,25,12,12,c);for(let v=0;v<12;v+=4)r.s('S',0,v+3,25,1,D(c,.1));for(let v=0;v<12;v+=4){const xs=(v/4)%2?[6,18]:[12];xs.forEach(u=>r.s('S',u,v,1,3,D(c,.1)))}m.mat='wood';m.b(0,0,12,25,12,1,'#7a5a44',L('#7a5a44',.08)).s('S',0,0,25,1,D('#7a5a44',.08))});
// ---- 음료 냉장고(쇼케이스) ----
O2('bevf',12,12,'음료 냉장고1 1도어 화이트','paint',m=>{const c=WH;const r=m.b(0,0,0,12,12,28,c);bev(r,1,2,10,20,5,0);r.s('S',0,23,12,5,D(c,.04)).s('S',1,24,10,3,'#8f9196').s('S',10,8,1,6,MT);[2,4,7,9].forEach(u=>r.s('S',u,25,1,1,'#55565c'))});
O2('bevf2',12,12,'음료 냉장고2 1도어 블랙','paint',m=>{const c='#45464c';const r=m.b(0,0,0,12,12,28,c);bev(r,1,2,10,20,5,3);r.s('S',0,23,12,5,D(c,.04)).s('S',1,24,10,3,'#2f3035').s('S',10,8,1,6,'#8f9196')});
O2('bevf3',23,12,'음료 냉장고3 2도어 쇼케이스','paint',m=>{const c=WH;const r=m.b(0,0,0,23,12,30,c);r.s('S',0,0,23,3,'#e4e6e9').s('S',4,1,15,1,'#c9ccd2');bev(r,1,4,10,20,5,1);bev(r,12,4,10,20,5,5);r.s('S',11,3,1,22,D(c,.08)).s('S',9,10,1,6,MT).s('S',13,10,1,6,MT);r.s('S',0,25,23,5,D(c,.04)).s('S',1,26,21,3,'#8f9196')});
O2('bevf4',9,10,'음료 냉장고4 미니 유리문','paint',m=>{const c='#45464c';const r=m.b(0,0,0,9,10,13,c);bev(r,1,1,7,9,2,2);r.s('S',0,11,9,2,D(c,.06)).s('S',7,3,1,4,'#8f9196')});
O2('bevf5',12,11,'음료 냉장고5 레트로 레드','paint',m=>{const c='#b8564a';const r=m.b(0,0,0,12,11,24,c);m.b(1,1,24,10,9,2,c,L(c,.06)).s('S',0,0,10,2,L(c,.04));bev(r,2,3,8,14,4,4);r.s('S',1,2,10,1,'#e2e3e5').s('S',1,18,10,1,'#e2e3e5').s('S',1,2,1,17,'#e2e3e5').s('S',10,2,1,17,'#e2e3e5');r.s('S',0,20,12,4,D(c,.08)).s('S',2,21,8,1,'#e2e3e5')});
O2('bevf6',12,12,'음료 냉장고6 상단 라이트','paint',m=>{const c='#e4e4e6';const r=m.b(0,0,0,12,12,30,c);r.s('S',0,0,12,4,'#f4f1e6').s('S',0,4,12,1,D(c,.1)).s('S',2,1,8,2,'#e8dcc0');bev(r,1,6,10,18,4,6);r.s('S',0,25,12,5,D(c,.04)).s('S',1,26,10,3,'#8f9196').s('S',10,11,1,6,MT)});
O2('bevf7',8,10,'음료 냉장고7 슬림','paint',m=>{const c='#c9ccd2';const r=m.b(0,0,0,8,10,26,c);bev(r,1,2,6,19,5,7);r.s('S',0,22,8,4,D(c,.06)).s('S',1,23,6,2,'#8f9196').s('S',6,8,1,6,'#55565c')});
O2('bevf8',20,12,'음료 냉장고8 아이스크림 냉동고','paint',m=>{const c=WH;const r=m.b(0,0,0,20,12,13,c);r.s('S',0,0,20,1,D(c,.06)).s('S',0,11,20,2,D(c,.08)).s('S',2,4,16,4,'#e4e6e9');m.mat=null;const g=m.b(0,0,13,20,12,0,GL);g.t(0,0,20,12,'#c8d6df').t(1,1,18,10,GL);const P2=['#e0a9a6','#efe3c8','#9fd0c4','#d6b25e','#c9826b','#a99bd0'];for(let y=2;y<10;y+=3)for(let x=2;x<18;x+=3)g.t(x,y,2,2,P2[(x+y)%P2.length]);g.t(9,1,2,10,'#aebfca')});
O2('bevf9',16,12,'음료 냉장고9 오픈 쇼케이스','paint',m=>{const c='#45464c';const r=m.b(0,0,0,16,12,28,c);r.s('S',0,0,16,3,'#2f3035').s('S',2,1,12,1,'#f4f1e6');r.s('S',1,3,14,20,'#55565c');const xs=[1,3,5,7,8,10,12,14];for(let i=0;i<4;i++){const v=3+i*5;r.s('S',1,v+4,14,1,'#9aa0aa');xs.forEach(x=>{const cc=BOT[(Math.min(x,15-x)+i*2)%BOT.length];if(x!==7&&x!==8)r.s('S',x,v+1,1,3,cc)})}r.s('S',0,23,16,5,D(c,.04));[2,4,6,9,11,13].forEach(u=>r.s('S',u,25,1,2,'#2f3035'))});
O2('bevf10',34,12,'음료 냉장고10 3도어 대형','paint',m=>{const c=WH;const r=m.b(0,0,0,34,12,30,c);r.s('S',0,0,34,3,'#e4e6e9');[1,12,23].forEach((u,i)=>bev(r,u,4,10,20,5,i*2));r.s('S',11,3,1,22,D(c,.08)).s('S',22,3,1,22,D(c,.08));r.s('S',0,25,34,5,D(c,.04)).s('S',1,26,32,3,'#8f9196')});
// ---- 가벽(구멍 뚫린 파티션): 두께 2칸(10cm), 높이 28칸 ----
const PW=(k,nm,c,mt,fn,W,dep=2)=>O2(k,W,dep,nm,mt,m=>{fn(m,c)});
const rowHole=(m,c,W,z,h,a,b,dep=2)=>{if(a>0)m.b(0,0,z,a,dep,h,c,L(c,.06));if(b<W)m.b(b,0,z,W-b,dep,h,c,L(c,.06))};
PW('pwall','가벽1 아치 구멍','#e4e2de','paint',(m,c)=>{const W=24,cx=12,R=6;rowHole(m,c,W,0,16,cx-R,cx+R);for(let z=16;z<22;z++){const k=cK(R,z-16);rowHole(m,c,W,z,1,cx-k,cx+k)}m.b(0,0,22,W,2,6,c,L(c,.06)).s('S',0,5,W,1,D(c,.06))},24);
PW('pwall2','가벽2 원형 구멍','#d9cfc2','paint',(m,c)=>{const W=25,cx=12,cz=14,R=6;m.b(0,0,0,W,2,cz-R,c,L(c,.06));for(let z=cz-R;z<=cz+R;z++){const k=cK(R,z-cz);rowHole(m,c,W,z,1,cx-k,cx+k+1)}m.b(0,0,cz+R+1,W,2,28-(cz+R+1),c,L(c,.06))},25);
PW('pwall3','가벽3 사각 창','#f2f3f5','paint',(m,c)=>{const W=24;m.b(0,0,0,W,2,12,c,L(c,.06));rowHole(m,c,W,12,10,7,17);m.b(0,0,22,W,2,6,c,L(c,.06));m.mat='wood';m.b(7,0,12,10,2,1,'#b89a74',L('#b89a74',.06))},24);
PW('pwall4','가벽4 세로 루버','#b89a74','wood',(m,c)=>{const W=25;m.b(0,0,0,W,2,1,c,L(c,.06));for(let x=0;x<W;x+=3)m.b(x,0,1,1,2,26,c,L(c,.06));m.b(0,0,27,W,2,1,c,L(c,.06))},25);
PW('pwall5','가벽5 철제 격자','#3a3b40','metal',(m,c)=>{const W=25;m.b(0,0,0,1,1,28,c);m.b(W-1,0,0,1,1,28,c);m.b(1,0,0,W-2,1,1,c);m.b(1,0,27,W-2,1,1,c);for(let x=4;x<W-1;x+=4)m.b(x,0,1,1,1,26,c);for(let z=4;z<27;z+=4)m.b(1,0,z,W-2,1,1,c)},25);
PW('pwall6','가벽6 유리블록','#c4dcea','paint',(m,c)=>{const W=25;const r=m.b(0,0,0,W,2,28,c,L(c,.04));for(let u=0;u<W;u+=4)r.s('S',u,0,1,28,'#e4e6e9');for(let v=0;v<28;v+=4)r.s('S',0,v,W,1,'#e4e6e9');r.s('S',0,27,W,1,'#e4e6e9')},25);
PW('pwall7','가벽7 하프월 기둥','#e4e2de','paint',(m,c)=>{const W=24;m.b(0,0,0,W,2,14,c,L(c,.06));m.mat='wood';m.b(0,0,14,W,2,1,'#b89a74',L('#b89a74',.06));m.mat='paint';m.b(0,0,15,2,2,13,c,L(c,.06));m.b(W-2,0,15,2,2,13,c,L(c,.06));m.b(2,0,26,W-4,2,2,c,L(c,.06))},24);
PW('pwall8','가벽8 타공 패턴','#c9a982','paint',(m,c)=>{const W=24,seg=[[0,3],[5,7],[9,11],[13,15],[17,19],[21,24]];m.b(0,0,0,W,2,4,c,L(c,.06));for(let z=4;z<24;z+=4){seg.forEach(([a,b])=>m.b(a,0,z,b-a,2,2,c,L(c,.06)));m.b(0,0,z+2,W,2,2,c,L(c,.06))}m.b(0,0,24,W,2,4,c,L(c,.06))},24);
PW('pwall9','가벽9 문틀형 오픈','#f2f3f5','paint',(m,c)=>{const W=30;m.b(0,0,0,9,2,28,c,L(c,.06));m.b(21,0,0,9,2,28,c,L(c,.06));m.b(9,0,24,12,2,4,c,L(c,.06));m.mat='wood';m.b(9,0,23,12,2,1,'#b89a74')},30);
PW('pwall10','가벽10 오픈 칸 선반형','#b89a74','wood',(m,c)=>{const W=23;for(let x=0;x<W;x+=11)m.b(x,0,0,1,4,28,c,L(c,.06));for(let x=0;x<W;x+=11)if(x+11<=W);[0,9,18,27].forEach(z=>m.b(1,0,z,W-2,4,1,c,L(c,.06)).s('S',0,0,W-2,1,D(c,.08)))},23,4);
// ---- 주방 선반 ----
O2('kshelf',12,8,'주방 선반1 렌지대 4단','metal',m=>{legs(m,0,0,12,8,23,BK);m.mat='wood';[1,7,13,19,22].forEach(z=>m.b(1,0,z,10,8,1,'#b89a74',L('#b89a74',.06)).s('S',0,0,10,1,D('#b89a74',.08)))});
O2('kshelf2',19,9,'주방 선반2 크롬 5단 랙','metal',m=>{const c='#c4c8ce';legs(m,0,0,19,9,30,c);[1,8,15,22,29].forEach(z=>{const s2=m.b(1,0,z,17,9,1,c,L(c,.04));for(let x=1;x<17;x+=2)s2.t(x,0,1,9,D(c,.08))})});
O2('kshelf3',17,8,'주방 선반3 유리문 그릇장','wood',m=>{const c='#7a5a44';const r=m.b(0,0,0,17,8,28,c);r.s('S',1,18,15,8,L(c,.04)).s('S',7,21,3,1,D(c,.25)).s('S',1,23,15,1,D(c,.1));r.s('S',1,1,7,16,GL).s('S',9,1,7,16,GL);[6,12].forEach(v=>{r.s('S',1,v,7,1,c).s('S',9,v,7,1,c)});[[2,14],[4,12],[6,10]].forEach(([a,b])=>{r.s('S',a,3,1,3,'#f2f3f5').s('S',b,3,1,3,'#f2f3f5');r.s('S',a,9,1,3,'#e0a9a6').s('S',b,9,1,3,'#e0a9a6')})});
O2('kshelf4',20,4,'주방 선반4 벽걸이 2단','wood',m=>{const c='#c8a882';[18,24].forEach(z=>{m.b(0,0,z,20,4,1,c,L(c,.06)).s('S',0,0,20,1,D(c,.08));m.mat='metal';m.b(2,0,z-3,1,3,3,BK);m.b(17,0,z-3,1,3,3,BK);m.mat='wood'})});
O2('kshelf5',25,6,'주방 선반5 벽걸이 상부장','paint',m=>{const c=WH;const r=m.b(0,0,20,25,6,9,c);r.s('S',12,0,1,9,D(c,.12)).s('S',10,6,1,2,MT).s('S',14,6,1,2,MT).s('S',0,8,25,1,D(c,.08))});
O2('kshelf6',11,12,'주방 선반6 키큰 팬트리장','paint',m=>{const c='#e4e4e6';const r=m.b(0,0,1,11,12,31,c);r.s('S',0,13,11,1,D(c,.12)).s('S',5,0,1,13,D(c,.12)).s('S',5,14,1,17,D(c,.12)).s('S',4,9,1,3,MT).s('S',6,9,1,3,MT).s('S',4,15,1,4,MT).s('S',6,15,1,4,MT);m.b(1,1,0,9,10,1,D(c,.2))});
O2('kshelf7',10,3,'주방 선반7 벽걸이 양념 선반','wood',m=>{const c='#b89a74';m.b(0,0,16,1,3,11,c);m.b(9,0,16,1,3,11,c);[16,21,26].forEach((z,i)=>{m.b(1,0,z,8,3,1,c,L(c,.06));m.b(1,2,z+1,8,1,1,c);m.mat='paint';[1,4,7].forEach((x,j)=>m.b(x,0,z+1,2,2,3,WH).t(0,0,2,1,BOT[(i*3+j)%BOT.length]));m.mat='wood'})});
O2('kshelf8',20,3,'주방 선반8 걸이 레일','metal',m=>{m.b(0,0,22,20,1,1,SSd);m.b(0,0,21,1,1,2,SSd);m.b(19,0,21,1,1,2,SSd);m.mat='wood';m.b(0,0,26,20,3,1,'#c8a882',L('#c8a882',.06));m.mat='metal';m.b(1,0,23,1,3,3,BK);m.b(18,0,23,1,3,3,BK);[[2,4,3,'#55565c'],[7,3,8,'#9aa0aa'],[10,3,11,'#9aa0aa'],[14,4,16,'#55565c']].forEach(([x,w,hk,c])=>{m.b(hk,1,20,1,1,2,SSd);m.b(x,1,20-w-1,w,1,w,c)})});
O2('kshelf9',16,8,'주방 선반9 원목 찬장','wood',m=>{const c='#c8a882';const r=m.b(0,0,0,16,8,12,c);r.s('S',1,1,6,4,L(c,.05)).s('S',9,1,6,4,L(c,.05)).s('S',3,2,2,1,D(c,.25)).s('S',11,2,2,1,D(c,.25)).s('S',1,6,14,5,L(c,.05)).s('S',7,8,2,1,D(c,.25));m.b(0,0,12,1,6,16,c);m.b(15,0,12,1,6,16,c);m.b(1,0,12,14,1,16,D(c,.06));[19,27].forEach(z=>m.b(1,0,z,14,6,1,c,L(c,.06)));m.mat='paint';[[2,'#e0a9a6'],[5,'#f2f3f5'],[9,'#f2f3f5'],[12,'#e0a9a6']].forEach(([x,cc])=>m.b(x,2,12,2,2,3,cc));[3,10].forEach(x=>m.b(x,2,20,3,3,2,'#f2f3f5').t(1,1,1,1,'#d3d6db'))});
O2('kshelf10',8,8,'주방 선반10 코너 3단','metal',m=>{const c='#c4c8ce';m.b(0,0,0,1,1,20,c);m.b(7,0,0,1,1,20,c);m.b(0,7,0,1,1,20,c);[1,10,19].forEach(z=>{for(let y=0;y<8;y++){const w=8-y;m.b(0,y,z,w,1,1,c,L(c,.04))}})});
// ---- 욕실 선반·찬장 ----
O2('bshelf',13,3,'욕실 선반1 거울 수납장','paint',m=>{const c=WH;const r=m.b(0,0,16,13,3,10,c);r.s('S',1,1,11,8,'#c4d4dc').s('S',6,1,1,8,D(c,.1)).s('S',0,9,13,1,D(c,.08))});
O2('bshelf2',8,6,'욕실 선반2 슬림 수건장','paint',m=>{const c=WH;const r=m.b(0,0,1,8,6,27,c);r.s('S',0,13,8,1,D(c,.12)).s('S',6,6,1,3,MT).s('S',6,16,1,3,MT);m.b(1,1,0,6,4,1,D(c,.2))});
O2('bshelf3',6,6,'욕실 선반3 코너 스테인리스','metal',m=>{m.b(0,0,0,1,1,20,SSd);m.b(5,0,0,1,1,20,SSd);m.b(0,5,0,1,1,20,SSd);[2,9,16].forEach(z=>{for(let y=0;y<6;y++)m.b(0,y,z,6-y,1,1,SS,L(SS,.04))})});
O2('bshelf4',8,6,'욕실 선반4 수납 트롤리','paint',m=>{const c='#e0a9a6';[[0,0],[7,0],[0,5],[7,5]].forEach(([x,y])=>{m.b(x,y,0,1,1,1,BK);m.b(x,y,1,1,1,13,D(c,.08))});[1,6,13].forEach(z=>{m.b(1,0,z,6,6,1,c,L(c,.06));m.b(1,0,z+1,6,1,1,c);m.b(1,5,z+1,6,1,1,c)})});
O2('bshelf5',15,3,'욕실 선반5 벽걸이 2단','metal',m=>{[14,20].forEach(z=>{const s2=m.b(0,0,z,15,3,1,SS,L(SS,.04));for(let x=1;x<15;x+=2)s2.t(x,0,1,3,D(SS,.06));m.b(0,0,z+1,1,3,1,SSd);m.b(14,0,z+1,1,3,1,SSd)});m.b(0,0,14,1,1,7,SSd);m.b(14,0,14,1,1,7,SSd);m.b(1,2,11,13,1,1,SSd)});
O2('bshelf6',12,2,'욕실 선반6 유리 선반','paint',m=>{m.b(0,0,16,12,2,1,GL,L(GL,.06)).s('S',0,0,12,1,GLd);m.mat='metal';m.b(1,0,15,1,2,1,SSd);m.b(10,0,15,1,2,1,SSd)});
O2('bshelf7',8,4,'욕실 선반7 사다리 수건걸이','wood',m=>{const c='#c8a882';m.b(0,0,0,1,4,26,c);m.b(7,0,0,1,4,26,c);[5,11,17,23].forEach(z=>m.b(1,1,z,6,1,1,c));m.mat='fabric';m.b(1,2,14,6,1,4,'#9fd0c4').s('S',0,3,6,1,L('#9fd0c4',.1));m.b(1,2,8,6,1,4,'#efe3c8')});
O2('bshelf8',12,6,'욕실 선반8 라탄 바구니','wood',m=>{const c='#b89a74';m.b(0,0,0,1,6,18,c);m.b(11,0,0,1,6,18,c);[0,6,12,17].forEach(z=>m.b(1,0,z,10,6,1,c,L(c,.06)));m.mat='fabric';[1,7].forEach(z=>{m.b(2,1,z,8,4,4,KR,L(KR,.06)).s('S',0,0,8,1,D(KR,.12));[2,5].forEach(u=>m.bs[m.bs.length-1].dec.push({f:'S',u,v:2,w:1,h:1,c:D(KR,.16)}))})});
O2('bshelf9',15,6,'욕실 선반9 원목 찬장','wood',m=>{const c='#7a5a44';const r=m.b(0,0,1,15,6,23,c);r.s('S',1,1,5,21,L(c,.04)).s('S',9,1,5,21,L(c,.04)).s('S',7,0,1,23,D(c,.12)).s('S',5,10,1,3,'#c9b48a').s('S',9,10,1,3,'#c9b48a');m.b(1,1,0,13,4,1,D(c,.2))});
O2('bshelf10',10,8,'욕실 선반10 서랍·오픈 수납장','paint',m=>{const c='#e4e4e6';const r=m.b(0,0,1,10,8,12,c);r.s('S',1,1,8,4,L(c,.03)).s('S',1,6,8,4,L(c,.03)).s('S',4,2,2,1,MT).s('S',4,7,2,1,MT);m.b(1,1,0,8,6,1,D(c,.2));m.b(0,0,13,1,8,14,c);m.b(9,0,13,1,8,14,c);m.b(1,0,13,8,1,14,D(c,.05));[19,26].forEach(z=>m.b(1,0,z,8,8,1,c,L(c,.04)));m.mat='fabric';m.b(2,2,13,6,4,3,'#7f9bb8',L('#7f9bb8',.08)).s('S',0,1,6,1,L('#7f9bb8',.12))});
// ---- 소품 ----
O2('bottles',5,2,'음료 병 묶음','paint',m=>{[[0,'#7fa46a',5],[2,'#c9826b',4],[4,'#d6b25e',5]].forEach(([x,c,h])=>{m.b(x,0,0,1,2,h,c,L(c,.08));m.b(x,0,h,1,1,1,'#e2e3e5')})});
O2('cans',4,2,'캔 음료 팩','paint',m=>{for(let x=0;x<4;x++)for(let y=0;y<2;y++)m.b(x,y,0,1,1,2,['#7fa46a','#c9826b'][(x+y)%2],'#c9ccd2');m.mat='fabric';m.b(0,1,0,4,1,1,KR).s('S',0,0,4,1,D(KR,.1))});
O2('bowls',4,4,'그릇 더미','paint',m=>{m.b(0,0,0,4,4,1,'#f2f3f5');m.b(0,0,1,4,4,1,'#e4e6e9');m.b(0,0,2,4,4,1,'#f2f3f5').t(1,1,2,2,'#d3d6db')});
O2('mugtree',3,3,'머그 걸이','wood',m=>{m.b(0,0,0,3,3,1,'#b89a74');m.b(1,1,1,1,1,4,'#b89a74');m.mat='paint';m.b(0,1,3,1,1,1,CO.terra);m.b(2,1,3,1,1,1,CO.terra);m.b(1,1,5,1,1,1,CO.sage)});
O2('jars',5,2,'저장 유리병 세트','paint',m=>{[[0,3,'#d6b25e'],[2,4,'#efe3c8'],[4,3,'#d6b25e']].forEach(([x,h,cc])=>{m.b(x,0,0,1,2,h,GL,L(GL,.06)).s('S',0,1,1,h-1,cc);m.b(x,0,h,1,2,1,'#b89a74')})});
O2('dishrack',8,5,'식기 건조대','metal',m=>{m.b(0,0,0,8,5,1,SS,L(SS,.04));m.b(0,0,1,1,5,2,SSd);m.b(7,0,1,1,5,2,SSd);m.mat='paint';[2,3,4,5].forEach(x=>m.b(x,1,1,1,3,3,'#f2f3f5'))});
O2('knifeblock',2,3,'칼꽂이','wood',m=>{m.b(0,0,0,2,3,3,'#7a5a44',D('#7a5a44',.1)).t(0,0,2,1,'#3a3b40');m.mat='paint';m.b(0,0,3,1,1,1,BK);m.b(1,0,3,1,1,1,BK)});
O2('utensil',2,2,'조리도구 통','paint',m=>{m.b(0,0,0,2,2,2,'#e4e2de');m.b(0,0,2,1,1,2,'#7a5a44');m.b(1,1,2,1,1,3,'#55565c');m.b(1,0,2,1,1,2,'#b89a74')});
O2('waterpack',6,4,'생수 묶음','paint',m=>{for(let x=0;x<6;x+=2)for(let y=0;y<4;y+=2){m.b(x,y,0,2,2,4,'#c4dcea',L('#c4dcea',.06)).s('S',0,1,2,1,'#7f9bb8');m.b(x,y,4,2,2,1,'#7f9bb8')}});
O2('towelstack',4,3,'접은 수건 더미','fabric',m=>{m.b(0,0,0,4,3,1,'#efe3c8');m.b(0,0,1,4,3,1,'#9fd0c4');m.b(0,0,2,4,3,1,WH).s('S',0,0,4,1,L(WH,.02))});
O2('tproll',4,4,'휴지 롤 더미','paint',m=>{for(let x=0;x<4;x+=2)for(let y=0;y<4;y+=2)m.b(x,y,0,2,2,2,WH);m.b(1,1,2,2,2,2,WH)});
O2('detergent',3,2,'세제병','paint',m=>{m.b(0,0,0,3,2,3,'#7f9bb8',L('#7f9bb8',.08)).s('S',0,1,3,1,WH);m.b(1,0,3,1,1,1,'#f2f3f5')});
O2('basket',5,4,'라탄 바구니','fabric',m=>{const r=m.b(0,0,0,5,4,3,KR,D(KR,.2));r.s('S',0,0,5,1,D(KR,.1)).s('S',1,1,1,1,D(KR,.16)).s('S',3,1,1,1,D(KR,.16));r.t(1,1,3,2,'#efe3c8')});
O2('lotion',4,2,'바디로션 세트','paint',m=>{m.b(0,0,0,2,2,3,'#efe3c8').t(0,0,2,1,'#c9a982');m.b(2,0,0,2,2,2,CO.blush);m.b(2,0,2,1,1,1,'#f2f3f5')});
O2('minibev',6,6,'탁상 미니 음료 냉장고','paint',m=>{const c='#45464c';const r=m.b(0,0,0,6,6,7,c);bev(r,1,1,4,5,2,1);r.s('S',4,2,1,2,'#8f9196')});
}

// ===== 벽 장식·인형·화분 (12/26) =====
{
const O2=(k,W,D,nm,mt,f)=>{const m=C[k]=M(W,D,nm);if(mt)m.mat=mt;f(m);m.bs.forEach(B=>B.dec.forEach(d=>{d.v=B.h-d.v-d.h}));return m};
const RD2='#c2413b',GD2='#e0b54a',WH2='#f3f1ec',G2='#7fa46a',G3='#5f8a55',G4='#9cc08a',BR='#8a6a52';
const pot=(m,x,y,w,d,h,c)=>m.b(x,y,0,w,d,h,c,L(c,.06)).t(1,1,w-2,d-2,'#6b5444');
const RP='#e8dcc4',FW='#b89a74',PK='#e0a9a6',EY='#4a4b52',MR='#cfdde3';
const disc=(m,cx,cz,r,c,ic,ir)=>{const rows={};for(let j=-r;j<=r;j++){const k=cK(r,j);const b=m.b(cx-k,0,cz+j,2*k+1,1,1,c);rows[j]=b;if(ic&&Math.abs(j)<=ir){const k2=cK(ir,j);b.s('S',k-k2,0,2*k2+1,1,ic)}}return rows};
// --- 벽 장식 (뒤 벽에 거는 것) ---
O2('frame2',13,1,'가로 풍경 액자','wood',m=>{m.b(0,0,13,13,1,9,'#a8845e').s('S',1,1,11,7,'#cfe0ea').s('S',1,5,11,3,'#9fb89a').s('S',2,3,3,2,'#8aa38a').s('S',6,2,4,3,'#7f9a80').s('S',9,1,2,1,'#f3e3b0')});
O2('frame3',7,1,'세로 아트 포스터','paint',m=>{m.b(0,0,12,7,1,11,'#f3f1ec').s('S',1,1,5,9,'#e9d9c4').s('S',2,2,3,3,CO.terra).s('S',1,6,5,1,CO.navy).s('S',3,7,1,2,CO.navy)});
O2('frame4',17,1,'3연 미니 액자','paint',m=>{[[0,CO.blush],[6,CO.sage],[12,CO.mus]].forEach(([x,c])=>m.b(x,0,15,5,1,6,'#5a5b62').s('S',1,1,3,4,'#f3f1ec').s('S',1,3,3,2,c))});
O2('wmirror',9,1,'원형 벽거울','metal',m=>{disc(m,4,18,4,'#c9a96e',MR,3)});
O2('wmirror2',9,1,'아치 벽거울','wood',m=>{m.b(0,0,10,9,1,10,FW).s('S',1,0,7,9,MR);m.b(0,0,20,9,1,1,FW).s('S',1,0,7,1,MR);m.b(1,0,21,7,1,1,FW).s('S',1,0,5,1,MR);m.b(2,0,22,5,1,1,FW).s('S',1,0,3,1,MR);m.b(3,0,23,3,1,1,FW)});
O2('corkboard',13,1,'코르크 메모판','wood',m=>{m.b(0,0,13,13,1,8,FW).s('S',1,1,11,6,'#c9a77c').s('S',2,2,3,3,'#f3e3a0').s('S',6,1,3,2,PK).s('S',8,4,3,2,'#9fd0c4').s('S',6,4,1,2,'#f3f1ec').s('S',3,2,1,1,RD2).s('S',7,1,1,1,'#6f9fcf').s('S',9,4,1,1,GD2)});
O2('pegboard',15,1,'타공판','paint',m=>{const b=m.b(0,0,12,15,1,11,'#e4e1da');for(let u=1;u<15;u+=2)for(let v=1;v<11;v+=2)b.s('S',u,v,1,1,'#b9b6ae')});
O2('pegboard2',15,1,'타공판 (민트)','paint',m=>{const b=m.b(0,0,12,15,1,11,CO.mint);for(let u=1;u<15;u+=2)for(let v=1;v<11;v+=2)b.s('S',u,v,1,1,D(CO.mint,.16))});
O2('hangplant',7,3,'행잉 플랜트','fabric',m=>{m.b(3,1,27,1,1,1,BR);m.b(1,1,26,5,1,1,RP);m.b(1,1,18,1,1,8,RP);m.b(5,1,18,1,1,8,RP);m.mat='paint';m.b(1,0,14,5,3,4,'#e4e1da',L('#e4e1da',.04)).t(1,1,3,1,'#6b5444');m.b(2,0,18,3,3,2,G2,G4);m.b(0,2,11,1,1,5,G3);m.b(6,2,11,1,1,5,G3);m.b(2,2,12,1,1,2,G3);m.b(4,2,12,1,1,2,G3)});
O2('wallplant',5,3,'벽걸이 화분','paint',m=>{m.b(1,0,12,3,1,7,'#c9a982');m.b(0,1,13,5,2,3,'#c9826b',L('#c9826b',.06));m.b(1,1,16,3,2,2,G2,G4);m.b(0,2,9,1,1,4,G3);m.b(4,2,9,1,1,4,G3)});
O2('tapestry',15,1,'태피스트리','fabric',m=>{m.mat='wood';m.b(0,0,24,15,1,1,BR);m.mat='fabric';m.b(1,0,10,13,1,14,'#efe3c8').s('S',4,3,5,1,CO.terra).s('S',3,4,7,2,CO.terra).s('S',0,8,13,1,CO.sage).s('S',0,10,13,1,CO.mus).s('S',0,12,13,1,CO.sage);for(let x=2;x<=12;x+=2)m.b(x,0,9,1,1,1,'#efe3c8')});
O2('neon',11,1,'네온 하트','paint',m=>{const P=['.XXX...XXX.','XX.XX.XX.XX','X...XXX...X','X.........X','XX.......XX','.XX.....XX.','..XX...XX..','...XX.XX...','....XXX....','.....X.....'];P.forEach((row,r)=>{let x=0;while(x<11){if(row[x]==='X'){let e=x;while(row[e+1]==='X')e++;m.b(x,0,24-r,e-x+1,1,1,'#f08aa8');x=e+1}else x++}})});
O2('bunting',21,1,'깃발 가랜드','fabric',m=>{const cs=[CO.blush,CO.mint,CO.mus,CO.blue,CO.mus,CO.mint,CO.blush];for(let x=0;x<21;x++){const z=23-Math.round(Math.sin(x/20*Math.PI)*2);m.b(x,0,z,1,1,1,RP)}for(let i=0;i<7;i++){const x=i*3,z=23-Math.round(Math.sin((x+1)/20*Math.PI)*2);m.b(x,0,z-1,3,1,1,cs[i]);m.b(x+1,0,z-2,1,1,1,cs[i])}});
O2('wallclock2',7,1,'원목 벽시계','wood',m=>{const r=disc(m,3,19,3,'#a8845e','#f5f0e6',2);r[0].s('S',3,0,2,1,EY);r[1].s('S',3,0,1,1,EY);r[2].s('S',2,0,1,1,EY)});
O2('record',9,1,'레코드판 액자','paint',m=>{const b=m.b(0,0,13,9,1,9,'#f3f1ec');cS(b,'S',4,4,3,'#46474d');cS(b,'S',4,4,1,CO.terra);b.s('S',4,4,1,1,'#f3f1ec')});
O2('dreamcatcher',7,1,'드림캐처','fabric',m=>{const sp={3:[[2,3]],2:[[1,2],[4,2]],1:[[0,2],[5,2]],0:[[0,1],[6,1]]};for(let j=-3;j<=3;j++)sp[Math.abs(j)].forEach(([x,w])=>m.b(x,0,19+j,w,1,1,BR));m.b(3,0,17,1,1,5,RP);m.b(2,0,18,3,1,1,RP);[[1,13,4],[3,11,5],[5,13,4]].forEach(([x,z,h])=>m.b(x,0,z,1,1,h,'#f1ece2').s('S',0,h-1,1,1,CO.lav))});
O2('wallcal',7,1,'벽걸이 달력','paint',m=>{const b=m.b(0,0,12,7,1,10,WH2).s('S',0,0,7,2,RD2);for(let u=1;u<7;u+=2)for(let v=3;v<9;v+=2)b.s('S',u,v,1,1,'#b9b6ae');m.b(3,0,22,1,1,1,MT)});
O2('hatrack',11,2,'모자 걸이','wood',m=>{m.b(0,0,19,11,1,2,BR);[2,5,8].forEach(x=>m.b(x,1,19,1,1,1,D(BR,.1)));m.mat='fabric';m.b(1,1,15,3,1,4,CO.navy).s('S',0,3,3,1,D(CO.navy,.15));m.b(7,1,15,3,1,4,CO.mus).s('S',0,3,3,1,D(CO.mus,.15))});
O2('mapframe',15,1,'세계지도 액자','paint',m=>{m.b(0,0,13,15,1,9,'#5a5b62').s('S',1,1,13,7,'#a9c6d8').s('S',2,2,3,2,'#c9c2a0').s('S',3,4,2,2,'#c9c2a0').s('S',6,2,2,4,'#c9c2a0').s('S',9,2,4,2,'#c9c2a0').s('S',11,5,2,1,'#c9c2a0')});
O2('medal',11,2,'메달 걸이','metal',m=>{m.b(0,0,20,11,1,1,'#a8acb3');[[2,RD2,GD2],[5,CO.navy,'#c9ccd2'],[8,CO.sage,'#c08a5a']].forEach(([x,rc,mc])=>{m.mat='fabric';m.b(x,1,15,1,1,6,rc);m.mat='metal';m.b(x-1,1,13,3,1,2,mc)})});
O2('guitarw',7,2,'벽걸이 기타','wood',m=>{const w='#c99a62',n='#6b4a35';m.mat='metal';m.b(3,0,24,1,1,2,MT);m.mat='wood';m.b(3,1,18,1,1,8,n);m.b(2,1,26,3,1,2,n);m.b(0,1,9,7,1,4,w).s('S',2,1,3,1,EY);m.b(1,1,13,5,1,1,w);m.b(1,1,14,5,1,4,w).s('S',1,1,3,2,'#4a3a2e')});
// --- 인형 ---
O2('bunny',5,4,'토끼 인형','paint',m=>{const c='#f1ece6',e='#e6dcd2';m.b(0,0,0,5,3,3,c).s('S',1,1,3,2,L(c,.03));m.b(1,0,3,3,3,3,c).s('S',0,1,1,1,EY).s('S',2,1,1,1,EY).s('S',1,2,1,1,PK);m.b(1,1,6,1,1,3,c).s('S',0,1,1,2,L(PK,.06));m.b(3,1,6,1,1,3,c).s('S',0,1,1,2,L(PK,.06));m.b(1,3,0,1,1,1,c).s('S',0,0,1,1,PK);m.b(3,3,0,1,1,1,c).s('S',0,0,1,1,PK)});
O2('duck',5,5,'오리 인형','paint',m=>{const c='#f2d46b',w=D('#f2d46b',.08),o='#e8954f';m.b(0,0,0,5,4,3,c).s('S',0,0,1,2,w).s('S',4,0,1,2,w);m.b(2,0,3,1,1,1,c);m.b(1,1,3,3,3,3,c).s('S',0,0,1,1,EY).s('S',2,0,1,1,EY);m.b(1,4,4,3,1,1,o,L(o,.06))});
O2('penguin',7,4,'펭귄 인형','paint',m=>{const c='#5a606b',w='#f1f0ec',o='#e8954f';m.b(1,0,0,5,3,6,c).s('S',1,1,3,2,w).s('S',1,3,3,3,w).s('S',1,1,1,1,EY).s('S',3,1,1,1,EY);m.b(0,1,1,1,1,3,c);m.b(6,1,1,1,1,3,c);m.b(3,3,3,1,1,1,o);m.b(2,3,0,1,1,1,o);m.b(4,3,0,1,1,1,o)});
O2('puppy',7,5,'강아지 인형','paint',m=>{const c='#e6d2b5',e='#b8956e',mz='#f3e7d6';m.b(1,0,0,5,3,3,c);m.b(1,3,0,2,1,1,mz);m.b(4,3,0,2,1,1,mz);m.b(1,0,3,5,4,4,c).s('S',1,1,1,1,EY).s('S',3,1,1,1,EY);m.b(2,4,3,3,1,2,mz).s('S',1,0,1,1,EY);m.b(0,1,3,1,2,4,e);m.b(6,1,3,1,2,4,e)});
O2('teddy',7,5,'곰인형','paint',m=>{const c='#b08a66',mz='#d9bf9f';m.b(1,0,0,5,4,3,c);m.b(1,3,0,2,2,2,c).s('S',0,0,2,1,mz);m.b(4,3,0,2,2,2,c).s('S',0,0,2,1,mz);m.b(0,1,1,1,2,2,c);m.b(6,1,1,1,2,2,c);m.b(1,0,3,5,4,4,c).s('S',1,1,1,1,EY).s('S',3,1,1,1,EY);m.b(2,4,3,3,1,2,mz).s('S',1,0,1,1,EY);m.b(1,1,7,1,1,1,c);m.b(5,1,7,1,1,1,c)});
O2('bigbear',11,8,'큰 곰 인형','paint',m=>{const c='#e2d3c0',mz='#f3ebe0',pd='#cdb79d';m.b(1,0,0,9,6,5,c).s('S',2,1,5,3,mz);m.b(1,4,0,4,4,3,c).s('S',1,1,2,2,pd);m.b(6,4,0,4,4,3,c).s('S',1,1,2,2,pd);m.b(0,1,2,1,3,3,c);m.b(10,1,2,1,3,3,c);m.b(2,0,5,7,6,5,c).s('S',2,1,1,1,EY).s('S',4,1,1,1,EY);m.b(4,6,5,3,1,2,mz).s('S',1,0,1,1,EY).s('S',1,1,1,1,D(mz,.2));m.b(2,1,10,2,2,1,c).t(0,0,1,1,pd);m.b(7,1,10,2,2,1,c).t(1,0,1,1,pd)});
O2('giantbear',13,12,'거대 곰인형','paint',m=>{const c='#c9a27e',p='#e9d6c2',pd='#a98564';m.b(2,1,0,9,7,7,c).s('S',2,1,5,4,p);m.b(1,6,0,5,6,3,c).s('S',1,1,3,2,p);m.b(7,6,0,5,6,3,c).s('S',1,1,3,2,p);m.b(0,3,2,2,4,5,c);m.b(11,3,2,2,4,5,c);m.b(2,1,7,9,7,6,c).s('S',2,2,1,1,EY).s('S',6,2,1,1,EY);m.b(5,8,7,3,1,2,p).s('S',1,0,1,1,EY).s('S',1,1,1,1,D(p,.22));m.b(2,3,13,3,2,2,c).s('S',1,1,1,1,pd);m.b(8,3,13,3,2,2,c).s('S',1,1,1,1,pd);m.b(4,8,6,5,1,1,RD2).s('S',2,0,1,1,D(RD2,.15))});
O2('giantbunny',9,8,'거대 토끼 인형','paint',m=>{const c='#f1ece6',e='#e6dcd2';m.b(2,0,0,5,6,7,c).s('S',1,2,3,4,L(c,.03));m.b(2,4,0,2,4,2,c).s('S',0,1,2,1,PK);m.b(5,4,0,2,4,2,c).s('S',0,1,2,1,PK);m.b(1,2,2,1,3,4,c);m.b(7,2,2,1,3,4,c);m.b(2,1,7,5,5,5,c).s('S',1,2,1,1,EY).s('S',3,2,1,1,EY).s('S',2,3,1,1,PK);m.b(2,3,12,2,2,5,c).s('S',1,1,1,3,L(PK,.06));m.b(5,3,12,2,2,5,c).s('S',0,1,1,3,L(PK,.06))});
O2('longcat',27,5,'롱 고양이 쿠션','paint',m=>{const c='#b9b6ae',st=D('#b9b6ae',.14),pw='#ecebe6';const b=m.b(5,1,0,22,4,3,c).s('S',0,2,2,1,pw).s('S',3,2,2,1,pw);[5,10,15].forEach(x=>{b.s('S',x,0,2,2,st);b.t(x,0,2,4,st)});m.b(25,2,3,2,2,1,st);m.b(0,0,0,5,5,4,c).s('S',1,1,1,1,EY).s('S',3,1,1,1,EY).s('S',2,2,1,1,PK);m.b(0,1,4,1,2,1,c);m.b(4,1,4,1,2,1,c)});
O2('shark',20,9,'상어 인형','paint',m=>{const c='#7f9cb5',b='#eef0f2';m.b(2,2,0,14,5,3,c,L(c,.05)).s('S',0,2,14,1,b).s('S',1,0,1,1,EY).s('S',0,1,2,1,D(c,.2)).s('N',12,0,1,1,EY);m.b(0,3,0,2,3,2,c).s('S',0,1,2,1,b);m.b(16,3,0,2,3,2,c).s('S',0,1,2,1,b);m.b(18,4,0,2,1,4,c);m.b(8,4,3,3,1,1,c);m.b(9,4,4,1,1,1,c);m.b(5,0,0,4,2,1,c,L(c,.05));m.b(5,7,0,4,2,1,c,L(c,.05))});
O2('dino',16,6,'공룡 인형','paint',m=>{const c='#8fb88a',b='#e3efd8',sp=D('#8fb88a',.12);const bd=m.b(5,1,1,7,4,4,c).s('S',0,3,7,1,b);bd.t(1,1,1,1,sp);bd.t(4,2,1,1,sp);bd.t(6,1,1,1,sp);[[5,1],[10,1],[5,4],[10,4]].forEach(([x,y])=>m.b(x,y,0,2,1,1,c));m.b(3,2,3,2,2,4,c);m.b(0,2,6,3,2,2,c).s('S',1,0,1,1,EY).s('S',0,1,2,1,D(c,.15)).s('N',1,0,1,1,EY);m.b(12,2,2,2,2,2,c);m.b(14,2,2,2,2,1,c)});
// --- 화분 ---
O2('olive',9,9,'올리브 나무','paint',m=>{pot(m,2,2,5,5,6,'#d9d4ca');m.b(4,4,6,1,1,8,BR);const g='#8fa58a',gt='#aabda3';m.b(1,1,14,7,7,4,g,gt);m.b(2,2,18,5,5,3,g,gt);m.b(3,3,21,3,3,2,g,gt)});
O2('sansevieria',5,5,'산세베리아','paint',m=>{pot(m,0,0,5,5,5,'#efece6');const g='#4f7a5a',e='#c9c27a';[[1,2,8],[2,1,11],[3,2,8],[2,3,9]].forEach(([x,y,h])=>m.b(x,y,5,1,1,h,g,e).s('S',0,0,1,h,D(g,.05)))});
O2('cactus',5,5,'기둥 선인장','paint',m=>{pot(m,0,0,5,5,4,'#c9826b');const g='#6f9a6a',gt='#8fb88a';m.b(1,1,4,3,3,14,g,gt).s('S',1,0,1,14,D(g,.08));m.b(0,2,9,1,1,4,g,gt);m.b(4,2,12,1,1,4,g,gt)});
O2('fern',9,9,'보스턴 고사리','paint',m=>{pot(m,2,2,5,5,5,'#e4e1da');m.b(1,1,5,7,7,2,G2,G4);m.b(0,1,3,1,7,3,G3,G2);m.b(8,1,3,1,7,3,G3,G2);const f=m.b(1,0,3,7,1,3,G3,G2);for(let u=0;u<7;u+=2)f.s('S',u,2,1,1,G4);m.b(1,8,3,7,1,3,G3,G2);m.b(2,2,7,5,5,2,G2,G4).s('S',1,0,1,1,G4).s('S',3,0,1,1,G4);m.b(3,3,9,3,3,1,G4,L(G4,.06))});
O2('areca',11,11,'아레카 야자','paint',m=>{pot(m,3,3,5,5,6,'#9a958d');m.b(4,4,6,3,3,5,'#7a8f5a');const t1=m.b(1,1,11,9,9,2,G3,G2),t2=m.b(2,2,13,7,7,3,G2,G4);for(let u=1;u<9;u+=2)t1.s('S',u,0,1,2,D(G3,.1));for(let u=1;u<7;u+=2)t2.s('S',u,0,1,3,D(G2,.1));m.b(3,3,16,5,5,3,G2,G4).s('S',2,0,1,3,D(G2,.1));m.b(4,4,19,3,3,2,G4,L(G4,.06));m.b(0,4,10,1,3,2,G3);m.b(10,4,10,1,3,2,G3);m.b(4,0,10,3,1,2,G3);m.b(4,10,10,3,1,2,G3)});
O2('pothos',5,5,'스킨답서스','paint',m=>{pot(m,1,1,3,3,3,'#efe3c8');m.b(0,0,3,5,5,2,'#8fb86a','#b5d08a').s('S',0,0,1,1,'#b5d08a').s('S',2,1,1,1,'#6f9a55').s('S',4,0,1,1,'#b5d08a');m.b(1,1,5,3,3,1,'#8fb86a','#b5d08a');m.b(0,0,1,1,1,2,'#6f9a55');m.b(4,0,1,1,1,2,'#6f9a55')});
O2('bonsai',7,5,'분재','paint',m=>{m.b(0,0,0,7,5,1,'#5a5b62',L('#5a5b62',.06)).t(1,1,5,3,'#6b5444');m.b(3,2,1,1,1,4,BR);m.b(1,2,3,2,1,1,BR);m.b(4,2,4,2,1,1,BR);m.b(0,1,4,3,3,2,G3,G2);m.b(4,1,5,3,3,2,G3,G2);m.b(2,1,7,3,3,1,G3,G2)});
O2('herbs',11,4,'허브 화분 3종','paint',m=>{m.mat='wood';m.b(0,0,0,11,4,1,FW);m.mat='paint';[[0,2,'#7fa46a'],[4,3,'#9cc08a'],[8,2,'#6f8a6a']].forEach(([x,h,g])=>{m.b(x,0,1,3,3,3,'#c9826b',L('#c9826b',.06)).t(1,1,1,1,'#6b5444');m.b(x,0,4,3,3,h,g,L(g,.08))})});
O2('tulips',5,5,'튤립 화분','paint',m=>{pot(m,1,1,3,3,4,'#e4e1da');m.b(1,1,4,3,1,2,G2);m.b(2,2,4,1,1,4,G3);m.b(1,2,4,1,1,3,G3);m.b(3,2,4,1,1,3,G3);m.b(2,2,8,1,1,2,'#e07a7a');m.b(1,2,7,1,1,2,'#f0c05a');m.b(3,2,7,1,1,2,'#f0c05a')});
}

{const FAB=/^(pillow|cushion\d*|towel|tshirt|socks|pile|bag)$/;for(const k in C){const m=C[k];let a=0,at=0;for(const b of m.bs){const s=b.w*b.d+b.w*b.h;a+=s;if(b.mt)at+=s}if(at/a>=.4)continue;const mt=FAB.test(k)?'fabric':'paint';let big=null;for(const b of m.bs)if(!b.mt){b.mt=mt;if(!big||b.w*b.h+b.w*b.d>big.w*big.h+big.w*big.d)big=b}if(big&&!m.base[mt])m.base[mt]=big.c}}

function adjH(k,cut,dz){const m=C[k];if(!m)return;const band=dz<0?-dz:0;for(const b of m.bs){const z0=b.z,z1=b.z+b.h;
 if(dz>0){if(z0>=cut)b.z+=dz;else if(z1>cut){b.h+=dz;for(const d of b.dec){const a=z0+d.v,e=a+d.h;if(a>=cut)d.v+=dz;else if(e>cut)d.h+=dz}}}
 else{if(z0>=cut+band)b.z-=band;else if(z0>=cut){b.z=cut}else if(z1>cut){const cutH=Math.min(band,z1-cut);if(b.h-cutH>=1){b.h-=cutH;for(const d of b.dec){const a=z0+d.v,e=a+d.h;if(a>=cut+band)d.v-=band;else if(e>cut)d.h=Math.max(1,d.h-Math.min(band,e-cut))}}}}}}
// 높이 기준 1칸=6.4cm 맞춤
[['desk',2,2],['desk9',2,2],['pcdesk',2,1],['desk2',2,1],['desk3',2,1],['desk5',2,1],['desk6',2,1],['desk7',2,1],['desk8',2,1],['desk10',2,1],
 ['dtable',2,1],['dtable2',2,2],['dtable3',2,1],['dtable4',2,1],['dtable5',2,1],['dtable6',2,1],['dtable7',2,1],['dtable8',2,2],['dtable9',2,1],['dtable10',1,1],
 ['counter9',3,1],['counter10',3,2],['stool3',4,-2],
 ['tvstand',2,1],['tvstand3',2,1],['tvstand8',2,1],
 ['fridge',12,4],['fridge2',12,4],['fridge3',12,4],['fridge4',12,4],['fridge7',12,4],['fridge8',10,1],['fridge9',12,3],['fridge5',6,1],['fridge6',6,1],['fridge10',9,2]
].forEach(a=>adjH(...a));
{const lift=c=>{if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;const[r,g,b]=hx(c);const[h,s2,l]=toHsl([r,g,b]);return l<.2?toHex(h,Math.min(s2,.25),.22):c};for(const k in C){for(const b of C[k].bs){b.c=lift(b.c);if(b.tp)b.tp=lift(b.tp);b.dec.forEach(d=>d.c=lift(d.c));b.top.forEach(t=>t.c=lift(t.c))}}}
window.CAT={C,draw,rot,order,STYLE,tintC,P,L,D,PRESET,mkPreset,M};
})();
