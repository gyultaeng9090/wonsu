// 원수 사이트 문답 저장용 — 구글 시트 > 확장 프로그램 > Apps Script 에 그대로 붙여 넣으세요.
// 프로젝트 설정 > 스크립트 속성에 PW 라는 이름으로 비밀번호를 하나 만들어 두세요.
const SHEET = '문답';
// 가능충 농도 체크리스트 (드라이브 원수/체크리스트 폴더의 사본)
const CHK_ID = '14xkmIW3xyabB4oh1wQFHPkoDPtJVDkbQExjihnkMrng';
const CHK_A = [4, 6, 8, 10, 12];   // D F H J L : 완전 가능 → 완전 불가능
const CHK_B = [37, 35, 33, 31, 29]; // AK AI AG AE AC
const CHK_ROWS = [[17, 41, 'MILD'], [44, 68, 'MEDIUM'], [71, 85, 'SPICY']];
const CHK_TXT = { a: 'M5', b: 'V5', rel: 'M12', pair: 'Z2' };
function doGet(e) {
  if (e && e.parameter && e.parameter.type === 'gal') { const v = galSh().getRange('A1').getValue(); return out({ gal: v ? JSON.parse(v) : null, drive: galListCached() }); }
  if (e && e.parameter && e.parameter.type === 'chk') return out(chkCached());
  if (e && e.parameter && e.parameter.type === 'house') return out({ house: houseRead() });
  const sh = getSh();
  const v = sh.getDataRange().getValues();
  const rows = v.slice(1).filter(r => r[0]).map(r => ({ id: String(r[0]), g: r[1], q: r[2], sang: r[3], su: r[4] }));
  const cv = cmtSh().getDataRange().getValues();
  const cmts = cv.slice(1).filter(r => r[0]).map(r => ({ id: String(r[0]), q: String(r[1]), k: r[2], w: r[3], t: r[4] }));
  return out({ rows, cmts });
}
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.pw !== PropertiesService.getScriptProperties().getProperty('PW')) return out({ ok: false });
  if (d.type === 'gal') { const lk = LockService.getScriptLock(); lk.waitLock(10000); try { const c = galSh().getRange('A1'); const old = c.getValue(); const g = Object.assign(old ? JSON.parse(old) : {}, d.gal); c.setValue(JSON.stringify(g)); return out({ ok: true, gal: g }); } finally { lk.releaseLock(); } }
  if (d.type === 'gup') { if (!GAL_FOLDERS[d.k] || !/^image\//.test(d.mime || '')) return out({ ok: false, err: 'bad' }); const blob = Utilities.newBlob(Utilities.base64Decode(d.b64), d.mime || 'image/jpeg', d.name || 'image.jpg'); const f = galFolder(d.k).createFile(blob); galBust(); return out({ ok: true, id: f.getId() }); }
  if (d.type === 'gdel') { (d.ids || []).forEach(id => { try { const f = DriveApp.getFileById(id); if (inGal(f)) f.setTrashed(true); } catch (x) {} }); galBust(); return out({ ok: true }); }
  if (d.type === 'gmv') { (d.mv || []).forEach(m => { try { const f = DriveApp.getFileById(m.id); if (inGal(f) && GAL_FOLDERS[m.k]) f.moveTo(galFolder(m.k)); } catch (x) {} }); galBust(); return out({ ok: true }); }
  if (d.type === 'house') { const lk = LockService.getScriptLock(); lk.waitLock(10000); try { const sh = houseSh(), v = sh.getDataRange().getValues(); Object.keys(d.areas || {}).forEach(k => { const row = [k, JSON.stringify(d.areas[k]), d.who || '', new Date()]; const i = v.findIndex((r, j) => j > 0 && String(r[0]) === k); if (i > 0) sh.getRange(i + 1, 1, 1, 4).setValues([row]); else { sh.appendRow(row); v.push(row); } }); return out({ ok: true, house: houseRead() }); } finally { lk.releaseLock(); } }
  if (d.type === 'chk') { chkWrite(d); const r = chkRead(); chkPut(r); return out(Object.assign({ ok: true }, r)); }
  if (d.type === 'chkt') { const k = CHK_TXT[d.k]; if (k) chkSh().getRange(k).setValue(d.t || ''); return out({ ok: true }); }
  if (d.type === 'chkm') { const c = cmSh(), cv = c.getDataRange().getValues(); const j = cv.findIndex((m, k) => k > 0 && Number(m[0]) === Number(d.r) && String(m[1]) === String(d.side)); if (j > 0) { if (d.t) c.getRange(j + 1, 1, 1, 4).setValues([[Number(d.r), d.side, d.t, new Date()]]); else c.deleteRow(j + 1); } else if (d.t) c.appendRow([Number(d.r), d.side, d.t, new Date()]); chkMemoCache(d); return out({ ok: true }); }
  if (d.type === 'cmt') { const id = 'c' + Date.now(); cmtSh().appendRow([id, d.q, d.k, d.w, d.t, new Date()]); return out({ ok: true, id }); }
  if (d.type === 'cmtdel') { const c = cmtSh(), cv = c.getDataRange().getValues(); const j = cv.findIndex((r, k) => k > 0 && String(r[0]) === String(d.id)); if (j > 0) c.deleteRow(j + 1); return out({ ok: true }); }
  const lk = LockService.getScriptLock(); lk.waitLock(10000);
  try {
  const sh = getSh();
  const v = sh.getDataRange().getValues();
  const i = v.findIndex((r, k) => k > 0 && String(r[0]) === String(d.id));
  // 보낸 칸만 바꿔서, 상대가 동시에 쓴 답을 덮어쓰지 않게
  const cur = i < 0 ? [d.id, '', '', '', '', ''] : v[i];
  const pick = (k, j) => (d[k] !== undefined ? d[k] : cur[j]);
  const row = [d.id, pick('g', 1), pick('q', 2), pick('sang', 3), pick('su', 4), new Date()];
  if (i < 0) sh.appendRow(row); else sh.getRange(i + 1, 1, 1, 6).setValues([row]);
  return out({ ok: true, row: { sang: row[3], su: row[4] } });
  } finally { lk.releaseLock(); }
}
function getSh() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(['id', '묶음', '질문', '원상혁', '오수연', '수정한 때']); }
  return sh;
}
// 한집 동거 꾸미기: 구역(방·거실 등)마다 따로 저장해서, 둘이 같이 꾸며도 서로 덮어쓰지 않게
function houseSh() { const ss = SpreadsheetApp.getActiveSpreadsheet(); let sh = ss.getSheetByName('한집동거'); if (!sh) { sh = ss.insertSheet('한집동거'); sh.appendRow(['구역', '꾸민 내용', '누가', '저장한 때']); } return sh; }
function houseRead() { const areas = {}; houseSh().getDataRange().getValues().slice(1).forEach(r => { if (!r[0]) return; try { areas[String(r[0])] = Object.assign(JSON.parse(r[1]), { who: String(r[2] || ''), t: r[3] ? new Date(r[3]).getTime() : 0 }); } catch (x) {} }); return { areas }; }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function galSh() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName('갤러리') || ss.insertSheet('갤러리');
}
function cmtSh() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('댓글');
  if (!sh) { sh = ss.insertSheet('댓글'); sh.appendRow(['id', '질문 id', '누구 답에', '쓴 사람', '댓글', '쓴 때']); }
  return sh;
}

function chkSh() { return SpreadsheetApp.openById(CHK_ID).getSheets()[0]; }
function chkRead() {
  const sh = chkSh(); const v = sh.getRange(1, 1, 85, 38).getValues(); const dv = sh.getRange(1, 1, 13, 38).getDisplayValues();
  const secs = CHK_ROWS.map(([r0, r1, n]) => {
    const items = [];
    for (let r = r0; r <= r1; r++) {
      const t = String(v[r - 1][13] || '').trim(); if (!t || t[0] === '@') continue;
      const lv = cols => { const i = cols.findIndex(c => v[r - 1][c - 1] === true); return i; };
      items.push({ r, t, a: lv(CHK_A), b: lv(CHK_B) });
    }
    return { n, items };
  });
  const mv = cmSh().getDataRange().getValues();
  const memos = mv.slice(1).filter(m => m[0] && m[2]).map(m => ({ r: Number(m[0]), side: String(m[1]), t: String(m[2]) }));
  return { chk: { secs, memos, a: dv[7][12], b: dv[7][23], all: dv[12][21], txt: { a: dv[4][12], b: dv[4][21], rel: dv[11][12], pair: dv[1][25] } } };
}
function chkWrite(d) {
  const sh = chkSh(); const cols = d.side === 'b' ? CHK_B : CHK_A; const r = Number(d.r);
  if (!CHK_ROWS.some(([a, b]) => r >= a && r <= b)) return;
  cols.forEach((c, i) => sh.getRange(r, c).setValue(i === Number(d.lv)));
}
function cmSh() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('체크메모');
  if (!sh) { sh = ss.insertSheet('체크메모'); sh.appendRow(['시트 줄', '누구(a=상혁,b=수연)', '메모', '쓴 때']); }
  return sh;
}
function chkCached() { const v = CacheService.getScriptCache().get('chk'); if (v) return JSON.parse(v); const r = chkRead(); chkPut(r); return r; }
function chkPut(r) { try { CacheService.getScriptCache().put('chk', JSON.stringify(r), 600); } catch (x) {} }
function chkMemoCache(d) { const c = CacheService.getScriptCache(), v = c.get('chk'); if (!v) return; const r = JSON.parse(v), m = r.chk.memos.filter(x => !(Number(x.r) === Number(d.r) && String(x.side) === String(d.side))); if (d.t) m.push({ r: Number(d.r), side: String(d.side), t: String(d.t) }); r.chk.memos = m; chkPut(r); }
function authorizeChecklist() { chkRead(); }

// ── 갤러리 사진: 드라이브 원수/갤러리/(인물·상혁이네·수연이네·공원·소품샵·DIY키트) 폴더
const GAL_FOLDERS = { frame: '인물', sang: '상혁이네', su: '수연이네', pair: '공원', shop: '소품샵', token: '토큰', diy: 'DIY키트' };
function galRoot() {
  const p = PropertiesService.getScriptProperties(); const id = p.getProperty('GAL_ROOT');
  if (id) { try { return DriveApp.getFolderById(id); } catch (x) {} }
  const parent = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId()).getParents().next();
  const it = parent.getFoldersByName('갤러리'); const f = it.hasNext() ? it.next() : parent.createFolder('갤러리');
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  p.setProperty('GAL_ROOT', f.getId()); return f;
}
// 갤러리 폴더(원수/갤러리/…) 안에 있는 파일인지 — 그 밖의 파일은 지우거나 옮기지 않음
function inGal(f) { const ids = Object.keys(GAL_FOLDERS).map(k => galFolder(k).getId()); const ps = f.getParents(); while (ps.hasNext()) { if (ids.indexOf(ps.next().getId()) >= 0) return true; } return false; }
function galFolder(k) { const r = galRoot(), n = GAL_FOLDERS[k] || GAL_FOLDERS.frame; const it = r.getFoldersByName(n); return it.hasNext() ? it.next() : r.createFolder(n); }
function galList() {
  const o = {};
  Object.keys(GAL_FOLDERS).forEach(k => { const fs = galFolder(k).getFiles(), a = []; while (fs.hasNext()) { const f = fs.next(); if (!/^image\//.test(f.getMimeType())) continue; a.push({ id: f.getId(), n: f.getName() }); } a.sort((x, y) => x.n.localeCompare(y.n)); o[k] = a; });
  return o;
}
function galListCached() { const c = CacheService.getScriptCache(); const v = c.get('galList'); if (v) return JSON.parse(v); const o = galList(); c.put('galList', JSON.stringify(o), 30); return o; }
function galBust() { CacheService.getScriptCache().remove('galList'); }
const GAL_URL = id => 'https://lh3.googleusercontent.com/d/' + id + '=w2000';
// 한 번만 실행: 깃허브에 있던 갤러리 사진을 드라이브 폴더로 옮기고 목록을 드라이브 주소로 바꿈
function migrateGallery() {
  const SITE = 'https://gyultaeng9780.github.io/wonsu/';
  const cur = galSh().getRange('A1').getValue();
  const G = cur ? JSON.parse(cur) : {"frame": [{"src": "gallery/pair/pair05.jpg", "w": 1600, "h": 686, "t": "페어틀 1"}, {"src": "gallery/pair/pair06.jpg", "w": 1600, "h": 1382, "t": "페어틀 2"}], "sang": [{"src": "gallery/sang/sang01.jpg", "w": 300, "h": 300, "t": "SD"}, {"src": "gallery/sang/sang02.png", "w": 1000, "h": 1000, "t": "나나곰 바게트"}, {"src": "gallery/sang/sang03.png", "w": 600, "h": 600, "t": "나나곰", "g": "g1"}, {"src": "gallery/sang/sang04.png", "w": 600, "h": 600, "t": "나나곰 2", "g": "g1"}, {"src": "gallery/sang/sang05.jpg", "w": 1080, "h": 1500, "t": "야구"}, {"src": "gallery/sang/sang06.jpg", "w": 1067, "h": 1600, "t": "전신"}, {"src": "gallery/sang/sang07.jpg", "w": 200, "h": 200, "t": "두상"}, {"src": "gallery/sang/sang08.jpg", "w": 1080, "h": 1500, "t": "증명사진", "g": "g2"}, {"src": "gallery/sang/sang09.jpg", "w": 1080, "h": 1500, "t": "증명사진 2", "g": "g2"}, {"src": "gallery/sang/sang10.jpg", "w": 1100, "h": 1500, "t": "증명사진 3", "g": "g2"}, {"src": "gallery/sang/sang11.jpg", "w": 1100, "h": 1414, "t": "증명사진 4", "g": "g2"}, {"src": "gallery/sang/sang12.jpg", "w": 1322, "h": 1600, "t": "학생증"}, {"src": "gallery/sang/sang13.png", "w": 1000, "h": 1110, "t": "부위별 터치 반응"}, {"src": "gallery/sang/sang14.jpg", "w": 700, "h": 900, "t": "성향표", "g": "g3"}, {"src": "gallery/sang/sang15.jpg", "w": 700, "h": 900, "t": "성향표 2", "g": "g3"}, {"src": "gallery/sang/sang16.jpg", "w": 400, "h": 400, "t": "도장", "g": "g4"}, {"src": "gallery/sang/sang17.jpg", "w": 500, "h": 500, "t": "도장 2", "g": "g4"}, {"src": "gallery/sang/sang18.jpg", "w": 1600, "h": 951, "t": "파닥파닥"}, {"src": "gallery/sang/sang19.jpg", "w": 600, "h": 600, "t": "이 고양이 놈", "g": "g5"}, {"src": "gallery/sang/sang20.jpg", "w": 600, "h": 600, "t": "이 고양이 놈 2", "g": "g5"}], "su": [{"src": "gallery/su/su01.jpg", "w": 340, "h": 340, "t": "아이콘"}, {"src": "gallery/su/su02.jpg", "w": 778, "h": 1600, "t": "전신"}, {"src": "gallery/su/su03.jpg", "w": 720, "h": 960, "t": "증명사진"}, {"src": "gallery/su/su04.jpg", "w": 800, "h": 945, "t": "리퀘스트"}, {"src": "gallery/su/su05.jpg", "w": 800, "h": 1355, "t": "의상 선물"}, {"src": "gallery/su/su06.jpg", "w": 1306, "h": 776, "t": "파닥파닥"}, {"src": "gallery/su/su07.jpg", "w": 600, "h": 600, "t": "이 표범 놈"}, {"src": "gallery/su/su08.jpg", "w": 1192, "h": 1600, "t": "그림"}, {"src": "gallery/su/su09.png", "w": 720, "h": 720, "t": "그림"}, {"src": "gallery/su/su10.png", "w": 600, "h": 600, "t": "그림"}, {"src": "gallery/su/su11.png", "w": 1000, "h": 1000, "t": "그림"}], "pair": [{"src": "gallery/pair/pair01.jpg", "w": 1600, "h": 1125, "t": "할로윈", "g": "g6"}, {"src": "gallery/pair/pair02.jpg", "w": 1600, "h": 1125, "t": "할로윈 2", "g": "g6"}, {"src": "gallery/pair/pair03.jpg", "w": 1600, "h": 1337, "t": "둘이"}, {"src": "gallery/pair/pair04.jpg", "w": 1200, "h": 600, "t": "고양이들"}], "shop": [{"src": "gallery/shop/shop01.png", "w": 680, "h": 680, "t": "Battle Archenemy 아이콘 1", "g": "g7"}, {"src": "gallery/shop/shop02.png", "w": 680, "h": 680, "t": "Battle Archenemy 아이콘 2", "g": "g7"}]};
  Object.keys(G).forEach(k => { const folder = galFolder(k); G[k].forEach((x, i) => {
    if (x.id || /^https?:/.test(x.src)) return;
    const blob = UrlFetchApp.fetch(SITE + x.src).getBlob();
    const ext = (x.src.match(/\.(\w+)$/) || [, 'jpg'])[1];
    blob.setName(String(i + 1).padStart(2, '0') + '_' + (x.t || k).replace(/[\\/:*?"<>|]/g, '') + '.' + ext);
    const f = folder.createFile(blob); x.id = f.getId(); x.src = GAL_URL(f.getId());
  }); });
  if (!G.diy) G.diy = [];
  galSh().getRange('A1').setValue(JSON.stringify(G)); galBust();
  Logger.log(JSON.stringify(Object.keys(G).map(k => k + ':' + G[k].length)));
}
