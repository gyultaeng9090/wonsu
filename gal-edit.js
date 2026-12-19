// ── 갤러리 그리기 + 이미지 편집 (분류 이동 · 이름 수정 · 삭제 · 드래그 순서)
// 저장: QNA_URL(구글 시트)이 있으면 시트에, 없으면 이 브라우저에만 저장
(function(){
 const CATS=[['frame','인물'],['pair','공원'],['sang','상혁이네'],['su','수연이네'],['shop','소품샵 일러스트'],['token','소품샵 토큰'],['diy','DIY키트']];
 const DURL=id=>'https://lh3.googleusercontent.com/d/'+id+'=w2000';
 const TH=(src,w)=>String(src).replace(/=w2000$/,'=w'+(w||700));
 const QR=seed=>{const n=25;let h=0;for(const c of String(seed))h=(h*131+c.charCodeAt(0))>>>0;h=h||1;const rnd=()=>{h^=h<<13;h>>>=0;h^=h>>17;h^=h<<5;h>>>=0;return h/4294967296};
  const fin=(x,y,fx,fy,sz)=>{const dx=x-fx,dy=y-fy;if(dx<0||dy<0||dx>=sz||dy>=sz)return null;const e=sz-1;return dx==0||dx==e||dy==0||dy==e||(dx>=2&&dx<=e-2&&dy>=2&&dy<=e-2)};
  let r='';for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=null;for(const [fx,fy] of [[0,0],[n-7,0],[0,n-7]]){const t=fin(x,y,fx,fy,7);if(t!==null)v=t}
   if(v===null){const t=fin(x,y,n-9,n-9,5);if(t!==null)v=t}
   if(v===null){if((x<8&&y<8)||(x>=n-8&&y<8)||(x<8&&y>=n-8))v=false;else if(y==6)v=x%2==0;else if(x==6)v=y%2==0;else v=rnd()<.5}
   if(v)r+=`M${x} ${y}h1v1h-1z`}
  return `<svg viewBox="0 0 ${n} ${n}" aria-hidden="true"><path d="${r}" fill="#2a2a2a"/></svg>`};
 const BURST=(()=>{let p='';for(let i=0;i<=32;i++){const a=i/32*Math.PI*2-Math.PI/2,r=i%2?38:44;p+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}return p+'Z'})();
 const STK=a=>{if(!a)return'';const k=a.indexOf('@'),nm=k>0?a.slice(0,k).trim():a,id=k>0?a.slice(k).trim():'';return `<span class="stk"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${BURST}"/></svg><b><span>${esc(nm)}</span>${id?`<i>${esc(id)}</i>`:''}</b></span>`};
 const _cv=document.createElement('canvas').getContext('2d');
 const FITID=el=>el.querySelectorAll('.stk b i').forEach(it=>{it.style.cssText='';const mw=(matchMedia('(max-width:1100px)').matches?58:70)*.76,t=it.textContent;let f=7.5;const w=x=>{_cv.font=`600 ${x}px "JetBrains Mono",monospace`;return _cv.measureText(t).width};while(w(f)>mw&&f>6.2)f*=.95;if(f!==7.5)it.style.fontSize=f.toFixed(2)+'px';if(w(f)>mw){it.style.whiteSpace='normal';it.style.wordBreak='break-all';it.style.maxWidth=mw+'px'}});
 const LURL=u=>{u=String(u||'').trim();if(!u)return'';if(!/^https?:\/\//i.test(u))u='https://'+u;return esc(u)};
 const LS='wonsu_gal';
 const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 CATS.forEach(([k])=>{if(!GAL[k])GAL[k]=[]});
 let pf=0;

 // 같은 묶음(g)은 한 칸으로 — 첫 장만 보이고 누르면 묶음 안에서 넘겨 봄
 function tiles(arr){const seen=new Set(),out=[];arr.forEach(x=>{if(x.g){if(seen.has(x.g))return;seen.add(x.g);out.push(arr.filter(y=>y.g===x.g))}else out.push([x])});return out}
 const badge=m=>m.length>1?`<b class="gstack">${m.length}</b>`:'';
 function render(){
  document.querySelectorAll('.gal[data-g]').forEach(el=>{const T=tiles(GAL[el.dataset.g]||[]);
   el.innerHTML=T.length?T.map((m,i)=>{const x=m[0];return `<div class="gi${m.length>1?' grp':''}" data-i="${i}" data-n="No.${String(i+1).padStart(2,'0')}"><img src="${TH(x.src)}" alt="${esc(x.t)}" loading="lazy" decoding="async" width="${x.w}" height="${x.h}">${badge(m)}<span>${esc(x.t)}${m.length>1?` 외 ${m.length-1}장`:''}</span></div>`}).join(''):'<div class="gnone">아직 이미지가 없어요</div>';
   const F=T.flat(),st0=T.map(m=>F.indexOf(m[0]));el.querySelectorAll('.gi').forEach(g=>g.onclick=()=>openLB(F,st0[+g.dataset.i]))});
  const sh=document.querySelector('[data-shop]');
  if(sh){const T=tiles(GAL.shop);const nm=t=>esc(String(t||'').replace(/_.*$/,''));
   sh.innerHTML=T.length?T.map((m,i)=>{const a=String(m[0].a||'').trim(),u=LURL(m[0].u);return `<div class="bp${m.length>1?' grp':''}" data-i="${i}"><div class="bph"><span>WS-${String(i+1).padStart(2,'0')}</span><em>ARCHENEMY GOODS</em></div><div class="bpb"><img src="${TH(m[0].src,600)}" alt="${esc(m[0].t)}" loading="lazy" decoding="async">${badge(m)}${STK(a)}</div><div class="bpn"><b>${nm(m[0].t)}</b><small>${m.length>1?m.length+'EA':'1EA'}</small></div><div class="bpf"><i></i>${u?`<a class="qrl" href="${u}" target="_blank" rel="noopener" title="원본 보기">${QR(u)}</a>`:'<span>COMMISSION · 怨讐</span>'}</div></div>`}).join(''):'<div class="gnone">아직 이미지가 없어요</div>';
   sh.querySelectorAll('.qrl').forEach(a=>a.onclick=e=>e.stopPropagation());FITID(sh);if(document.fonts)document.fonts.ready.then(()=>FITID(sh));
   const F=T.flat(),st0=T.map(m=>F.indexOf(m[0]));sh.querySelectorAll('.bp').forEach(g=>g.onclick=()=>openLB(F,st0[+g.dataset.i]))}
  const tk=document.querySelector('[data-token]');
  if(tk){const T=tiles(GAL.token||[]);tk.innerHTML=T.length?T.map((m,i)=>`<div class="zb${m.length>1?' grp':''}" data-i="${i}"><div class="hc${LURL(m[0].u)?' hasq':''}"><b>TOKEN ${String(i+1).padStart(2,'0')}</b><span>${esc(String(m[0].t||'').replace(/_.*$/,''))}</span>${LURL(m[0].u)?`<a class="qrl" href="${LURL(m[0].u)}" target="_blank" rel="noopener" title="원본 보기">${QR(LURL(m[0].u))}</a>`:''}</div><div class="zp"></div><div class="pk"><img src="${TH(m[0].src,600)}" alt="${esc(m[0].t)}" loading="lazy" decoding="async">${badge(m)}${STK(String(m[0].a||'').trim())}</div></div>`).join(''):'<div class="gnone">아직 토큰이 없어요</div>';
   tk.querySelectorAll('.qrl').forEach(a=>a.onclick=e=>e.stopPropagation());FITID(tk);if(document.fonts)document.fonts.ready.then(()=>FITID(tk));
   const F=T.flat(),st0=T.map(m=>F.indexOf(m[0]));tk.querySelectorAll('.zb').forEach(g=>g.onclick=()=>openLB(F,st0[+g.dataset.i]))}
  const dy=document.querySelector('[data-diy]');
  if(dy){const T=tiles(GAL.diy||[]);const nm=t=>esc(String(t||'').replace(/_.*$/,''));dy.innerHTML=T.length?T.map((m,i)=>`<div class="tw"><div class="gtag${m.length>1?' grp':''}" data-i="${i}"><div class="im"><img src="${TH(m[0].src,600)}" alt="${esc(m[0].t)}" loading="lazy" decoding="async">${badge(m)}<span class="ds">DIY</span></div><b>${nm(m[0].t)}</b><div class="bc"><span>KIT-${String(i+1).padStart(2,'0')}${m.length>1?` · ${m.length}EA`:''}</span><i></i></div></div></div>`).join(''):'<div class="gnone">아직 이미지가 없어요</div>';
   const F=T.flat(),st0=T.map(m=>F.indexOf(m[0]));dy.querySelectorAll('.gtag').forEach(g=>g.onclick=()=>openLB(F,st0[+g.dataset.i]))}
  slide(0);
 }
 // 페어틀 넘겨보기
 const im=document.getElementById('pf-img'),n=document.getElementById('pf-n');
 function slide(d){if(!im)return;const L=GAL.frame;const box=im.closest('.pf');box.style.display=L.length?'':'none';if(!L.length)return;
  pf=(pf+d+L.length)%L.length;im.src=TH(L[pf].src,1400);im.alt=L[pf].t;n.textContent=(pf+1)+' / '+L.length;
  document.getElementById('pf-p').style.visibility=document.getElementById('pf-x').style.visibility=L.length>1?'':'hidden'}
 if(im){document.getElementById('pf-p').onclick=()=>slide(-1);document.getElementById('pf-x').onclick=()=>slide(1);im.onclick=()=>openLB(GAL.frame,pf)}

 function apply(g){if(!g)return;CATS.forEach(([k])=>{if(Array.isArray(g[k]))GAL[k]=g[k]})}
 function mergeDrive(D){const where={};Object.entries(D).forEach(([k,a])=>a.forEach(f=>where[f.id]={k,n:f.n}));const seen=new Set(),moved={};
  CATS.forEach(([k])=>{GAL[k]=(GAL[k]||[]).filter(x=>{if(!x.id)return true;const w=where[x.id];if(!w)return false;seen.add(x.id);if(w.k!==k){(moved[w.k]=moved[w.k]||[]).push(x);return false}return true})});
  Object.entries(moved).forEach(([k,a])=>GAL[k].push(...a));
  Object.entries(D).forEach(([k,a])=>{if(!GAL[k])return;a.forEach(f=>{if(!seen.has(f.id))GAL[k].push({id:f.id,src:DURL(f.id),t:f.n.replace(/\.[^.]+$/,'').replace(/^\d+_/,'')})})})}
 async function load(){
  try{if(typeof QNA_URL!=='undefined'&&QNA_URL){const r=await fetch(QNA_URL+'?type=gal');const j=await r.json();if(j.gal)apply(j.gal);if(j.drive)mergeDrive(j.drive)}
   else{const v=localStorage.getItem(LS);if(v)apply(JSON.parse(v))}}catch(e){}
  render()}

 // 편집 창
 const ov=document.createElement('div');ov.className='ge';ov.innerHTML=`<div class="ge-w">
  <div class="ge-h"><b>이미지 편집</b><div class="ge-tabs">${CATS.map(([k,l])=>`<button data-k="${k}">${l}</button>`).join('')}</div></div>
  <div class="ge-bar"><p class="ge-tip">드래그로 순서 바꾸기 · 묶음 안 순서는 ‹ › 로 · 동그라미로 골라 묶기</p><div class="ge-gb"><label class="ge-up">사진 올리기<input type="file" accept="image/*" multiple></label><button class="ge-grp">선택 묶기</button><button class="ge-ungrp">묶음 풀기</button></div></div>
  <div class="ge-list"></div>
  <div class="ge-f"><span class="ge-st"></span><button class="ge-x ghost">취소</button><button class="ge-s">저장</button></div>
  <div class="ge-pw"><div class="qpwb"><b>비밀번호</b><input type="password" placeholder="편집하려면 비밀번호"><div class="qpwr"><button class="ghost ge-pwx">취소</button><button class="ge-pwok">확인</button></div></div></div></div>`;
 document.body.appendChild(ov);
 const list=ov.querySelector('.ge-list'),st=ov.querySelector('.ge-st'),pwb=ov.querySelector('.ge-pw'),pwi=pwb.querySelector('input');
 let W=null,tab='frame',drag=null,sel=new Set();
 const gcol=g=>{let h=0;for(const c of g)h=h*31+c.charCodeAt(0)>>>0;return ['#b3121b','#4a6ab8','#3f8f6b','#b07a1e','#7a4ab0','#2f8d9c','#a8507a','#6b6b6b'][h%8]};

 function moveTo(arr,from,to){const src=arr[from],dst=arr[to];
  if(src.g&&dst.g===src.g){arr.splice(from,1);arr.splice(to,0,src);return}
  const blk=src.g?arr.filter(y=>y.g===src.g):[src];const rest=arr.filter(y=>!blk.includes(y));
  const tb=dst.g?rest.filter(y=>y.g===dst.g):[dst];let k=from<to?rest.indexOf(tb[tb.length-1])+1:rest.indexOf(tb[0]);
  rest.splice(k,0,...blk);arr.length=0;arr.push(...rest)}
 function draw(){
  ov.querySelectorAll('.ge-tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.k==tab);b.innerHTML=`<span>${CATS.find(c=>c[0]==b.dataset.k)[1]}</span><i>${W[b.dataset.k].length}</i>`});
  const arr=W[tab];
  list.innerHTML=arr.length?arr.map((x,i)=>`<div class="ge-c${x.g?' ing':''}${sel.has(x)?' sel':''}" draggable="true" data-i="${i}" style="${x.g?`--gc:${gcol(x.g)}`:''}">
   <div class="ge-t"><img src="${TH(x.src,400)}" alt="" draggable="false" loading="lazy" decoding="async"><span class="ge-no">${i+1}</span><button class="ge-sel${sel.has(x)?' on':''}" title="고르기"></button>${x.g?`<span class="ge-gt" style="background:${gcol(x.g)}">묶음 ${arr.filter(y=>y.g===x.g).indexOf(x)+1}</span><span class="ge-mvs"><button class="ge-mv" data-d="-1" title="묶음 안에서 앞으로"><svg viewBox="0 0 10 10" width="9" height="9"><path d="M6.75 1.5L3.25 5l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button><button class="ge-mv" data-d="1" title="묶음 안에서 뒤로"><svg viewBox="0 0 10 10" width="9" height="9"><path d="M3.25 1.5L6.75 5 3.25 8.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button></span>`:''}<button class="ge-del" title="삭제"><svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>
   <input class="ge-n" value="${esc(x.t)}" placeholder="제목"><input class="ge-d" value="${esc(x.d||'')}" placeholder="날짜 (예: 2026.12.11)"><input class="ge-a" value="${esc(x.a||'')}" placeholder="이름 (작가 닉네임)"><input class="ge-u" value="${esc(x.u||'')}" placeholder="링크 주소">
   <select class="ge-k">${CATS.map(([k,l])=>`<option value="${k}"${k==tab?' selected':''}>${l}</option>`).join('')}</select></div>`).join('')
   :'<div class="gnone">이 분류에는 이미지가 없어요</div>';
  list.querySelectorAll('.ge-c').forEach(c=>{const i=+c.dataset.i;
   c.querySelector('.ge-n').oninput=e=>arr[i].t=e.target.value;
   const ia=c.querySelector('.ge-a'),iu=c.querySelector('.ge-u'),id_=c.querySelector('.ge-d');const setF=(f,v)=>{v=v.trim();(arr[i].g?arr.filter(y=>y.g===arr[i].g):[arr[i]]).forEach(y=>{if(v)y[f]=v;else delete y[f]});if(arr[i].g)list.querySelectorAll('.ge-c').forEach(o=>{const y=arr[+o.dataset.i];if(y!==arr[i]&&y.g===arr[i].g){const el=o.querySelector('.ge-'+f);if(el)el.value=v}})};if(ia)ia.oninput=e=>setF('a',e.target.value);if(iu)iu.oninput=e=>setF('u',e.target.value);if(id_)id_.oninput=e=>setF('d',e.target.value);
   c.querySelector('.ge-k').onchange=e=>{const x=arr[i];const mv=x.g?arr.filter(y=>y.g===x.g):[x];W[tab]=arr.filter(y=>!mv.includes(y));W[e.target.value].push(...mv);sel.clear();draw()};
   c.querySelector('.ge-sel').onclick=e=>{e.stopPropagation();sel.has(arr[i])?sel.delete(arr[i]):sel.add(arr[i]);draw()};
   c.querySelector('.ge-del').onclick=()=>{if(confirm(`'${arr[i].t}' 이미지를 지울까요? (드라이브 사진도 휴지통으로 가요)`)){arr.splice(i,1);draw()}};
   c.addEventListener('pointerdown',e=>{c.draggable=!e.target.closest('input,select,textarea,button')});c.addEventListener('pointerup',()=>c.draggable=true);c.querySelectorAll('input,select').forEach(el=>el.addEventListener('blur',()=>c.draggable=true));
   c.ondragstart=e=>{if(e.target.closest&&e.target.closest('input,select')){e.preventDefault();return}drag=i;c.classList.add('dr');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',i)};
   c.ondragend=()=>{drag=null;c.classList.remove('dr');list.querySelectorAll('.ov').forEach(o=>o.classList.remove('ov'))};
   c.ondragover=e=>{if(drag===null)return;e.preventDefault();list.querySelectorAll('.ov').forEach(o=>o!==c&&o.classList.remove('ov'));if(drag!==i)c.classList.add('ov')};
   c.ondrop=e=>{e.preventDefault();if(drag===null||drag===i)return;moveTo(arr,drag,i);drag=null;draw()};
   c.querySelectorAll('.ge-mv').forEach(b=>b.onclick=e=>{e.stopPropagation();const d=+b.dataset.d,x=arr[i];let j=i+d;while(j>=0&&j<arr.length&&arr[j].g!==x.g)j+=d;if(j<0||j>=arr.length)return;arr[i]=arr[j];arr[j]=x;draw()})});
 }
 ov.querySelectorAll('.ge-tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.k;sel.clear();draw()});
 async function shrink(file){const url=URL.createObjectURL(file);const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
  const W0=img.naturalWidth,H0=img.naturalHeight,sc=Math.min(1,1600/Math.max(W0,H0)),w=Math.round(W0*sc),h=Math.round(H0*sc);
  const keep=(file.type=='image/gif'&&file.size<5e6)||(sc===1&&/image\/(jpeg|png|webp)/.test(file.type)&&file.size<1.2e6);
  let data,mime;if(keep){data=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(file)});mime=file.type}
  else{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);mime=file.type=='image/png'?'image/png':'image/jpeg';data=c.toDataURL(mime,.86)}
  URL.revokeObjectURL(url);return{b64:data.split(',')[1],mime,w,h}}
 ov.querySelector('.ge-up input').onchange=async e=>{const files=[...e.target.files];e.target.value='';if(!files.length)return;
  if(!sessionStorage.getItem('wonsu_pw')){pwb.classList.add('on');pwi.value='';setTimeout(()=>pwi.focus(),50);return}
  const k=tab,R=new Array(files.length);let done=0,next=0,flushed=0,bad=null;st.textContent=`올리는 중 0 / ${files.length}…`;
  const flush=()=>{while(flushed<R.length&&R[flushed]!==undefined){const x=R[flushed++];if(!x)continue;W[k].push(x);if(G0){(G0[k]=G0[k]||[]).push(JSON.parse(JSON.stringify(x)))}GAL[k].push(x)}if(tab==k)draw()};
  const one=async i=>{const f=files[i];
   try{const s0=await shrink(f);const name=f.name.replace(/\.[^.]+$/,'');const ext=s0.mime=='image/png'?'png':s0.mime=='image/gif'?'gif':s0.mime=='image/webp'?'webp':'jpg';
    const r=await fetch(QNA_URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({type:'gup',pw:sessionStorage.getItem('wonsu_pw')||'',k,name:name+'.'+ext,mime:s0.mime,b64:s0.b64})});const j=await r.json();
    if(!j.ok){bad='pw';R[i]=null}else R[i]={id:j.id,src:DURL(j.id),t:name,w:s0.w,h:s0.h}}
   catch(err){bad=bad||f.name;R[i]=null}
   done++;st.textContent=`올리는 중 ${done} / ${files.length}…`;flush()};
  const worker=async()=>{while(next<files.length&&bad!=='pw')await one(next++)};
  await Promise.all([worker(),worker(),worker()]);render();
  if(bad==='pw'){st.textContent='비밀번호가 달라요';sessionStorage.removeItem('wonsu_pw');pwb.classList.add('on');return}
  if(bad){st.textContent=`'${bad}' 올리기 실패 · 나머지는 올라갔어요`;return}
  st.textContent=`${files.length}장 올렸어요 · 드라이브 갤러리 폴더에 저장됨`;render()};
 ov.querySelector('.ge-grp').onclick=()=>{const arr=W[tab],picked=arr.filter(x=>sel.has(x));if(picked.length<2){st.textContent='두 장 이상 골라 주세요';return}
  const g='g'+Date.now().toString(36);const first=arr.indexOf(picked[0]);const rest=arr.filter(x=>!sel.has(x));picked.forEach(x=>x.g=g);
  const pos=rest.filter((x,k)=>arr.indexOf(x)<first).length;rest.splice(pos,0,...picked);W[tab]=rest;sel.clear();st.textContent='';draw()};
 ov.querySelector('.ge-ungrp').onclick=()=>{const arr=W[tab];const gs=new Set(arr.filter(x=>sel.has(x)&&x.g).map(x=>x.g));if(!gs.size){st.textContent='풀 묶음의 이미지를 골라 주세요';return}
  arr.forEach(x=>{if(gs.has(x.g))delete x.g});sel.clear();st.textContent='';draw()};
 let G0=null;
 async function openEd(k){tab=k||'frame';const snap=()=>{G0=JSON.parse(JSON.stringify(GAL));W=JSON.parse(JSON.stringify(GAL));sel=new Set()};snap();draw();ov.classList.add('on');st.textContent='최신 내용 확인 중…';
  load().then(()=>{if(!ov.classList.contains('on'))return;const same=JSON.stringify(W)===JSON.stringify(G0);if(same){snap();draw()}st.textContent=same?'':'다른 곳에서 바뀐 내용이 있어요 · 저장하면 합쳐져요'});
  if(!sessionStorage.getItem('wonsu_pw')&&typeof QNA_URL!=='undefined'&&QNA_URL){pwb.classList.add('on');pwi.value='';setTimeout(()=>pwi.focus(),50)}}
 const close=()=>ov.classList.remove('on');
 pwb.querySelector('.ge-pwx').onclick=()=>{pwb.classList.remove('on');close()};
 const pwok=()=>{if(!pwi.value)return;sessionStorage.setItem('wonsu_pw',pwi.value);pwb.classList.remove('on')};
 pwb.querySelector('.ge-pwok').onclick=pwok;pwi.onkeydown=e=>{if(e.key=='Enter')pwok()};
 ov.querySelector('.ge-x').onclick=close;
 ov.querySelector('.ge-s').onclick=async()=>{
  let g={};CATS.forEach(([k])=>{if(!G0||JSON.stringify(W[k])!==JSON.stringify(G0[k]))g[k]=W[k]});
  if(!Object.keys(g).length){close();return}
  if(!(typeof QNA_URL!=='undefined'&&QNA_URL)){localStorage.setItem(LS,JSON.stringify(g));apply(g);render();close();return}
  const pw=sessionStorage.getItem('wonsu_pw')||'';
  const pos=o=>{const m={};CATS.forEach(([k])=>(o[k]||[]).forEach(x=>{if(x.id)m[x.id]=k}));return m};const a=pos(G0||{}),b=pos(W);
  const del=Object.keys(a).filter(id=>!b[id]),mv=Object.keys(b).filter(id=>a[id]&&a[id]!==b[id]).map(id=>({id,k:b[id]}));
  const P=body=>fetch(QNA_URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({pw,...body})}).then(r=>r.json());
  apply(JSON.parse(JSON.stringify(g)));render();close();toast('저장 중…');
  try{const [j]=await Promise.all([P({type:'gal',gal:g}),del.length?P({type:'gdel',ids:del}):null,mv.length?P({type:'gmv',mv}):null]);
   if(!j||!j.ok){sessionStorage.removeItem('wonsu_pw');toast('비밀번호가 달라 저장되지 않았어요',1);load();return}
   if(j.gal){apply(j.gal);render()}toast('저장됐어요')}
  catch(e){toast('저장 실패 · 다시 열어 저장해 주세요',1);load()}};
 const tw=document.createElement('div');tw.className='gtoast';document.body.appendChild(tw);let tt;
 function toast(m,err){tw.textContent=m;tw.classList.toggle('err',!!err);tw.classList.add('on');clearTimeout(tt);if(m!=='저장 중…')tt=setTimeout(()=>tw.classList.remove('on'),err?4000:1800)}
 document.querySelectorAll('.ge-open').forEach(b=>b.onclick=()=>openEd(b.dataset.tab));
 addEventListener('keydown',e=>{if(e.key=='Escape'&&ov.classList.contains('on')&&!document.getElementById('lb').classList.contains('on'))close()});

 window.__galRender=render;render();load();
})();
