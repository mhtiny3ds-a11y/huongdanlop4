/* Gốc Vững 4 — phần điều khiển: màn hình, bài học, thang gợi ý 4 bậc, ôn gốc ngắt quãng, khu vực ba mẹ.
   Dữ liệu lưu trong trình duyệt (localStorage), không gửi đi đâu. */
(function () {
  'use strict';
  const GV = window.GV; const { shuffle, pick } = GV.LIB;
  const $app = document.getElementById('app');
  const KEY = 'gocvung4';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const addDays = (s, n) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const BOX = [0, 1, 3, 7, 15, 30, 60];

  /* ================= LƯU TRỮ ================= */
  const DEF = () => ({ v: 1, name: '', ava: '🐢', pin: null, done: {}, nen: {}, ex: {}, unlock: { toan: 0, tv: 0 }, openAll: false, wrong: [], days: {}, lastDay: null, streak: 0, set: { tts: true, qn: 5, lock: 'chat', hour: 20, wait: 60 }, onboard: false });
  /* Nhiều hồ sơ: F (gia đình / nhóm) giữ danh sách các con + mã PIN chung; mỗi con lưu riêng. */
  const FKEY = 'gocvung4_fam', KK = id => 'gocvung4_kid_' + id;
  const ld = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const st = (k, o) => { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) { } };
  const newId = () => 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const normS = o => { const s = Object.assign(DEF(), o || {}); s.set = Object.assign(DEF().set, (o && o.set) || {}); s.unlock = Object.assign({ toan: 0, tv: 0 }, s.unlock || {}); return s; };
  let F = ld(FKEY);
  if (!F || !Array.isArray(F.kids)) F = { v: 2, pin: null, kids: [], cur: null };
  { const old = ld(KEY); // chuyển dữ liệu bản cũ (1 con) sang một hồ sơ
    if (old && old.onboard) { const id = newId(); if (!F.pin) F.pin = old.pin || null; F.kids.push({ id, name: old.name || 'Con', ava: old.ava || '🐢' }); F.cur = id; st(KK(id), old); st(KEY + '_cu', old); localStorage.removeItem(KEY); }
    st(FKEY, F); }
  const saveF = () => st(FKEY, F);
  let S = normS({});
  function loadKid(id) { S = normS(ld(KK(id))); S.pin = F.pin; F.cur = id; saveF(); }
  const save = () => { if (!F.cur) return; S.pin = F.pin; st(KK(F.cur), S); const k = F.kids.find(x => x.id === F.cur); if (k && (k.name !== S.name || k.ava !== S.ava)) { k.name = S.name; k.ava = S.ava; saveF(); } };
  if (F.cur && F.kids.some(k => k.id === F.cur)) loadKid(F.cur); else F.cur = null;

  /* ================= DANH SÁCH BÀI ================= */
  const TL = GV.TOAN.L, VL = GV.TV.L;
  const LIST = { toan: TL, tv: VL };
  const BT = Object.assign({}, GV.BT_TOAN || {}, GV.BT_TV || {});
  Object.entries(GV.BT_HK1 || {}).forEach(([lid, o]) => { BT[lid] = BT[lid] || {}; ['sgk', 'vbt'].forEach(sr => { if (o[sr] && o[sr].length && !(BT[lid][sr] && BT[lid][sr].length)) BT[lid][sr] = o[sr]; }); if (o.trang && !BT[lid].trang) BT[lid].trang = o.trang; });
  /* ---------- Hướng dẫn tự lập cho mọi bài tập SGK/VBT (từ chỉ mục bt-auto.js) ---------- */
  const AUTO = GV.BT_AUTO || {};
  const B_GIAI = ['Đọc đề 2 lần. Gạch chân cái đề cho, khoanh câu hỏi.', 'Tóm tắt (vẽ sơ đồ đoạn thẳng nếu được).', 'Hỏi: muốn tìm cái cần tìm thì phải biết gì trước? Tính cái đó trước.', 'Viết vào vở: "Bài giải" → câu lời giải → phép tính (ghi đơn vị trong ngoặc) → "Đáp số".'];
  const TOAN_TPL = {
    dattinh: { dang: 'Đặt tính rồi tính', nhac: ['Đặt tính: các số thẳng cột, hàng đơn vị thẳng hàng đơn vị.', 'Cộng, trừ, nhân: tính từ PHẢI sang TRÁI. Chia: từ TRÁI sang PHẢI (chia → nhân → trừ → hạ).'], buoc: ['Chép từng phép tính vào vở, đặt tính thật thẳng cột.', 'Tính từng cột, ghi "nhớ 1" nhỏ phía trên.', 'Thử lại: phép trừ lấy hiệu + số trừ; phép chia lấy thương × số chia (+ số dư).'] },
    tinhnham: { dang: 'Tính nhẩm', nhac: ['Số tròn nghìn, tròn trăm: đọc theo "nghìn", "trăm" (8 000 = 8 nghìn) rồi tính với số nhỏ.'], buoc: ['Bỏ bớt các chữ số 0 giống nhau, tính với số nhỏ.', 'Thêm lại các chữ số 0 vào kết quả.', 'Có 3 số: tính lần lượt từ trái sang phải.'] },
    bieuthuc: { dang: 'Tính giá trị của biểu thức', nen: ['t3_bieuthuc'], nhac: ['Có ngoặc: tính trong ngoặc trước.', 'Không ngoặc: nhân, chia trước; cộng, trừ sau.', 'Chỉ có cộng, trừ (hoặc chỉ nhân, chia): tính từ trái sang phải.'], buoc: ['Gạch chân phép tính phải làm trước.', 'Viết từng bước xuống dòng, mỗi dòng bắt đầu bằng dấu "=".', 'Kiểm tra lại từng phép tính nhỏ.'] },
    thuantien: { dang: 'Tính bằng cách thuận tiện', nhac: ['Tìm các số "bạn" ghép với nhau ra số tròn: 25 + 75 = 100; 2 × 5 = 10; 4 × 25 = 100.', 'Dùng tính chất giao hoán, kết hợp, hoặc lấy thừa số chung ra ngoài: a × b + a × c = a × (b + c).'], buoc: ['Nhìn các số, tìm cặp "bạn tròn".', 'Đổi chỗ, đặt cặp đó vào trong ngoặc.', 'Tính trong ngoặc trước (ra số tròn), rồi tính tiếp.'] },
    sosanh: { dang: 'So sánh (>, <, =)', nen: ['t3_sosanh'], nhac: ['Có phép tính thì tính ra kết quả trước, rồi mới so sánh.', 'Số nào nhiều chữ số hơn thì lớn hơn; bằng nhau thì so từng hàng từ trái sang.'], buoc: ['Tính (hoặc đổi cùng đơn vị) ở cả hai vế.', 'So sánh hai kết quả.', 'Điền dấu: miệng dấu (>, <) há về phía số lớn.'] },
    chon: { dang: 'Trắc nghiệm', nhac: ['Làm ra nháp trước, rồi mới nhìn các đáp án A, B, C, D.', 'Loại dần những đáp án chắc chắn sai.'], buoc: ['Đọc kĩ câu hỏi, gạch chân điều cần tìm.', 'Tính ra nháp.', 'Khoanh đáp án trùng kết quả. Nếu không trùng, làm lại phép tính.'] },
    giaitoan: { dang: 'Bài toán có lời văn', nen: ['t3_giaitoan'], nhac: ['Từ khóa: "nhiều hơn, thêm" → cộng; "ít hơn, bớt, còn lại" → trừ; "gấp, mỗi … có …" → nhân; "chia đều, giảm … lần" → chia.'], buoc: B_GIAI, soat: ['Có dòng "Bài giải".', 'Mỗi phép tính có một câu lời giải đứng trên.', 'Kết quả có ghi đơn vị trong ngoặc ( ).', 'Có dòng "Đáp số" ghi cả đơn vị.', 'Con đã thử lại: kết quả có hợp lí không.'] },
    so: { dang: 'Điền số', nen: ['t3_timx'], nhac: ['Ô "?" (hoặc chỗ chấm) cần một số. Xem quy luật hoặc phép tính quanh ô đó.'], buoc: ['Đọc kĩ các số đã cho xung quanh ô trống.', 'Tìm quy luật (thêm mấy, gấp mấy) hoặc dùng quy tắc tìm thành phần chưa biết.', 'Điền số, rồi thử lại.'] },
    ve: { dang: 'Thực hành đo, vẽ', nhac: ['Chuẩn bị thước kẻ, ê-ke (hoặc thước đo góc), bút chì.'], buoc: ['Đọc yêu cầu: vẽ/đo cái gì, qua điểm nào.', 'Đặt dụng cụ đúng cách như trong phần "Học hiểu bài".', 'Vẽ nhẹ tay bằng bút chì, kiểm tra lại rồi mới tô đậm.'], soat: ['Con dùng đúng dụng cụ.', 'Hình vẽ đúng yêu cầu, có ghi tên điểm.', 'Ba mẹ đã xem hình vẽ.'] },
  };
  const TV_TPL = {
    doc: { dang: 'Đọc hiểu', nen: ['v3_doc'], nhac: ['Câu trả lời nằm trong bài đọc.'], buoc: ['Đọc câu hỏi, gạch chân từ để hỏi (Ai? Cái gì? Vì sao? Như thế nào?).', 'Tìm đoạn có chứa câu trả lời, gạch chân bằng bút chì.', 'Trả lời thành câu đầy đủ, dùng lại từ ngữ trong câu hỏi.'], soat: ['Con đã tìm được đoạn có câu trả lời.', 'Câu trả lời viết thành câu đầy đủ.', 'Viết hoa đầu câu, có dấu chấm cuối câu.'] },
    mc: { dang: 'Chọn câu trả lời đúng', nen: ['v3_doc'], nhac: ['Đọc từng phương án A, B, C, D, đối chiếu với bài đọc.'], buoc: ['Đọc lại đoạn văn liên quan.', 'Loại các phương án không đúng với bài.', 'Chọn phương án đúng nhất, giải thích vì sao cho ba mẹ nghe.'], soat: ['Con đã loại được ít nhất 2 phương án sai.', 'Con giải thích được vì sao chọn.'] },
    noi: { dang: 'Nói và nghe', nhac: ['Nói to, rõ ràng, nhìn vào người nghe.'], buoc: ['Ghi ra giấy 3 ý chính con định nói.', 'Nói thử với ba mẹ.', 'Nghe ba mẹ góp ý, nói lại lần nữa cho hay hơn.'], soat: ['Con nói đủ 3 ý.', 'Con nói thành câu, không ngập ngừng quá nhiều.', 'Con đã nghe góp ý và nói lại.'] },
  };
  const autoCache = {};
  function buildAuto(l, src) {
    const key = l.id + src; if (autoCache[key]) return autoCache[key];
    const rows = ((AUTO[l.id] || {})[src]) || []; const isT = l.id[0] === 'T'; const seen = {};
    const arr = rows.map((r, i) => {
      const [so, trang, phan, cue, k, kt, mc] = r;
      let tpl;
      if (isT) tpl = TOAN_TPL[k] || { dang: 'Bài tập trong bài "' + l.t + '"', nhac: l.y.slice(0, 2), buoc: l.b };
      else if (k === 'ltvc') { const t = GV.TV.KT[l.kt]; tpl = { dang: 'Luyện từ và câu: ' + (l.ltvc || t.ten), nen: t.nen, nhac: t.y, buoc: t.b, soat: ['Con đã làm đủ các ý của bài.', 'Con đã kiểm tra bằng "chìa khóa" trong phần nhắc bài.', 'Viết hoa đầu câu, có dấu câu.'], ex: t.vd, sinh: l.kt }; }
      else if (k === 'viet') { const v = GV.TV.VIET[l.viet]; tpl = { dang: 'Viết: ' + (l.vietTen || v.ten), nen: v.nen, nhac: v.y, buoc: v.dan, soat: ['Bài có đủ mở đầu – phần chính – kết thúc.', 'Mỗi câu nói một ý, viết hoa đầu câu, có dấu chấm.', 'Con đã đọc to lại bài 1 lần và sửa lỗi chính tả.'], ex: v.mau, exLabel: 'Đoạn mẫu do Rùa viết (tham khảo, không chép)' }; }
      else tpl = TV_TPL[k] || TV_TPL.doc;
      const nen = [...new Set((tpl.nen || []).concat(isT ? l.nen : []))].slice(0, 3);
      let id = `${l.id}|${src}|${trang}|${phan}|${so}`; if (seen[id]) id += '|' + i; seen[id] = 1;
      const e = { id, so, trang, phan, cue: cue || 'Bài ' + so, dang: tpl.dang, nhac: tpl.nhac, nen, buoc: tpl.buoc, auto: 1, sinh: tpl.sinh || (isT ? (l.g || [])[0] : l.kt) };
      const ktItems = [];
      (kt || []).forEach(([ex, q, rm]) => { if (rm) { ktItems.push({ h: ex + ' — thương', a: String(q) }, { h: ex + ' — số dư', a: String(rm) }); } else ktItems.push({ h: ex, a: String(q) }); });
      (mc || []).forEach(([t, L]) => ktItems.push({ h: 'Câu hỏi tìm ' + ({ tong: 'TỔNG', hieu: 'HIỆU', tich: 'TÍCH' }[t] || t), a: L, opts: ['A', 'B', 'C', 'D'] }));
      if (ktItems.length) {
        e.kt = ktItems;
        e.mau = (kt || []).map(([ex, q, rm]) => `${ex} = ${GV.LIB.fmt(q)}${rm ? ' (dư ' + rm + ')' : ''}`).concat((mc || []).map(([t, L]) => `Câu hỏi tìm ${({ tong: 'tổng', hieu: 'hiệu', tich: 'tích' }[t] || t)}: chọn ${L}`)).join('\n')
          + '\n\nKết quả do Gốc Vững tự tính từ đề trong sách. Nếu số trong sách của con khác với số ở đây, con báo ba mẹ nhé.';
        if (ktItems.length < (k === 'chon' ? 1 : 2) || k === 'chon') e.soatPlus = 1;
      } else {
        e.soat = tpl.soat || ['Con đã làm xong bài vào vở.', 'Con đã đọc lại đề và kiểm tra bài làm.', 'Con đã nhờ ba mẹ xem bài.'];
        e.mauFree = 1;
        e.mau = tpl.ex ? tpl.ex : (k === 'giaitoan' ? 'Cách trình bày mẫu:\nBài giải\n[Câu lời giải bước 1]:\n[phép tính] = … (đơn vị)\n[Câu lời giải bước 2]:\n[phép tính] = … (đơn vị)\nĐáp số: … (đơn vị).\n\nRùa chưa có đáp số cho bài này — ba mẹ cùng con kiểm tra theo các bước ở trên.' : 'Rùa chưa có đáp số cho bài này. Ba mẹ cùng con kiểm tra lại theo các bước gợi ý ở trên.');
        e.mauLabel = tpl.exLabel || (tpl.ex ? 'Ví dụ tham khảo' : 'Cách trình bày');
      }
      return e;
    });
    return autoCache[key] = arr;
  }
  // Bài soạn tay dạng gọn (bt-hk1.js): chỉ có k, kt, mau → bổ sung gợi ý từ mẫu theo dạng bài
  function fillManual(l, e) {
    if (e.buoc && e.nhac) return e;
    if (l.id[0] === 'V') return fillTV(l, e);
    const tpl = TOAN_TPL[e.k] || { dang: 'Bài tập trong bài "' + l.t + '"', nhac: l.y.slice(0, 2), buoc: l.b };
    e.dang = e.dang || tpl.dang; e.nhac = e.nhac || tpl.nhac; e.buoc = e.buoc || tpl.buoc;
    e.nen = e.nen || [...new Set((tpl.nen || []).concat(l.nen || []))].slice(0, 3);
    e.sinh = e.sinh || (l.g || [])[0];
    if (!e.kt) { e.mauFree = 1; e.mauLabel = 'Gợi ý cách làm'; }
    if (!e.kt && !e.soat) e.soat = tpl.soat || ['Con đã làm xong bài vào vở.', 'Con đã đọc lại đề và kiểm tra bài làm.', 'Con đã so với cách trình bày mẫu.'];
    return e;
  }
  // Tiếng Việt soạn tay dạng gọn: k = doc | mc | ltvc | viet | noi | vandung; goi = gợi ý riêng của câu (chỗ cần đọc lại…)
  function fillTV(l, e) {
    let t;
    if (e.k === 'ltvc' && !l.ltvc) t = { dang: 'Luyện từ và câu', nen: ['v2_tuloai', 'v3_nghiatu'], nhac: ['Đọc kĩ yêu cầu, gạch chân từ khoá: tìm, xếp, nối, đặt câu, thay thế…', 'Từ nào chưa hiểu nghĩa thì tra từ điển hoặc hỏi ba mẹ.'], buoc: ['Đọc yêu cầu và ví dụ mẫu (nếu có).', 'Làm từng ý ra nháp bằng bút chì.', 'Đọc lại cả câu xem đã hợp nghĩa chưa, rồi chép vào vở.'], sinh: l.kt || (l.kts || [])[0], soat: ['Con đã làm đủ các ý của bài.', 'Câu con đặt có nghĩa, viết hoa đầu câu, có dấu câu.'] };
    else if (e.k === 'ltvc') { const kk = l.kt || (l.kts || [])[0], k = GV.TV.KT[kk]; t = { dang: 'Luyện từ và câu' + (l.ltvc || !l.on ? ': ' + (l.ltvc || k.ten) : ''), nen: k.nen, nhac: k.y, buoc: k.b, sinh: kk, soat: ['Con đã làm đủ các ý của bài.', 'Con đã kiểm tra bằng "chìa khóa" trong phần nhắc bài.', 'Viết hoa đầu câu, có dấu câu.'] }; }
    else if (e.k === 'viet') { const v = GV.TV.VIET[l.viet] || GV.TV.VIET.doanvan; t = { dang: 'Viết' + (l.vietTen ? ': ' + l.vietTen : ''), nen: v.nen, nhac: v.y, buoc: v.dan, soat: ['Bài có đủ mở đầu – phần chính – kết thúc.', 'Mỗi câu nói một ý, viết hoa đầu câu, có dấu chấm.', 'Con đã đọc to lại bài 1 lần và sửa lỗi chính tả.'] }; }
    else if (e.k === 'vandung') t = { dang: 'Vận dụng', nhac: ['Làm cùng người thân, không cần viết dài.'], buoc: ['Đọc yêu cầu.', 'Chuẩn bị 2–3 ý.', 'Trao đổi hoặc thực hiện cùng người thân.'], soat: ['Con đã làm cùng người thân.'] };
    else t = TV_TPL[e.k] || TV_TPL.doc;
    e.dang = e.dang || t.dang; e.nhac = (e.goi ? [].concat(e.goi) : []).concat(e.nhac || t.nhac || []); e.buoc = e.buoc || t.buoc;
    e.nen = e.nen || (t.nen || ['v3_doc']).slice(0, 3); e.sinh = e.sinh || t.sinh || l.kt || (l.kts || [])[0];
    if (!e.kt && !e.soat) e.soat = t.soat || TV_TPL.doc.soat;
    if (e.k === 'noi' || e.k === 'vandung') { e.mauFree = 1; e.mauLabel = 'Gợi ý tham khảo (con viết bằng lời của mình, không chép)'; }
    else if (!e.kt) e.mauLabel = 'Gợi ý trả lời';
    return e;
  }
  const EX = (l, src) => { const m = (BT[l.id] || {})[src]; return m && m.length ? m.map(e => fillManual(l, e)) : buildAuto(l, src); };
  const lessonById = id => TL.find(l => l.id === id) || VL.find(l => l.id === id);
  const subjOf = l => l.id[0] === 'T' ? 'toan' : 'tv';
  const idxOf = l => LIST[subjOf(l)].indexOf(l);
  const lessonName = l => subjOf(l) === 'toan' ? `Bài ${l.n}. ${l.t}` : (l.on ? l.doc : `Bài ${l.n}. ${l.doc}`);
  const isUnlocked = l => { const s = subjOf(l), i = idxOf(l); return S.openAll || i === 0 || i <= (S.unlock[s] || 0) || !!S.done[l.id] || !!(LIST[s][i - 1] && S.done[LIST[s][i - 1].id]); };
  const nextLesson = s => LIST[s].find(l => !S.done[l.id] && isUnlocked(l)) || LIST[s].find(l => !S.done[l.id]) || LIST[s][LIST[s].length - 1];
  const cdOf = l => subjOf(l) === 'toan' ? GV.TOAN.CD[l.cd - 1] : GV.TV.CD[l.cd - 1];
  const totalStars = () => Object.values(S.done).reduce((a, d) => a + (d.stars || 0), 0);
  const plant = () => { const t = totalStars(); return t >= 200 ? ['🍎', 'Cây ra quả'] : t >= 100 ? ['🌳', 'Cây cổ thụ'] : t >= 40 ? ['🪴', 'Cây non'] : t >= 12 ? ['🌿', 'Cây con'] : t >= 1 ? ['🌱', 'Mầm xanh'] : ['🌰', 'Hạt giống']; };

  /* ================= GIỌNG ĐỌC ================= */
  /* Giọng đọc: luôn tiếng Việt. Ưu tiên giọng tiếng Việt có sẵn trên máy; máy không có thì dùng giọng tiếng Việt trực tuyến;
     không bao giờ để giọng tiếng Anh đọc chữ Việt. */
  let viVoice = null, ttsAudio = null, ttsSeq = 0;
  function pickVoice() {
    try {
      const v = speechSynthesis.getVoices();
      const vi = v.filter(x => /^vi([-_]|$)/i.test(x.lang || '') || /vietnam|việt|tiếng việt/i.test(x.name || ''));
      viVoice = vi.find(x => /google/i.test(x.name)) || vi.find(x => x.localService) || vi[0] || null;
    } catch (e) { }
  }
  try { pickVoice(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', pickVoice); else speechSynthesis.onvoiceschanged = pickVoice; } catch (e) { }
  function stopSpeak() { ttsSeq++; try { speechSynthesis.cancel(); } catch (e) { } if (ttsAudio) { try { ttsAudio.pause(); } catch (e) { } ttsAudio = null; } }
  function ttsText(t) {
    return String(t)
      .replace(/(\d)\s*[–—]\s*(\d)/g, '$1 đến $2')
      .replace(/(\d)\s*[−-]\s*(\d)/g, '$1 trừ $2').replace(/−/g, ' trừ ')
      .replace(/(\d)\s*[×x]\s*(\d)/g, '$1 nhân $2').replace(/×/g, ' nhân ')
      .replace(/(\d)\s*:\s*(\d)/g, '$1 chia $2')
      .replace(/(^|[\s=+×:(])\?(?=[\s=+×:)]|$)/g, '$1 mấy ')
      .replace(/(\d) (?=\d{3}\b)/g, '$1')
      .replace(/=/g, ' bằng ')
      .replace(/[*_#•→←▾▴]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function ttsChunks(t) {
    const out = []; let cur = '';
    t.split(/(?<=[.!?;:,])\s+/).forEach(w => {
      while (w.length > 180) { const k = w.lastIndexOf(' ', 180) > 40 ? w.lastIndexOf(' ', 180) : 180; if (cur) { out.push(cur); cur = ''; } out.push(w.slice(0, k)); w = w.slice(k).trim(); }
      if ((cur + ' ' + w).trim().length > 180) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
    });
    if (cur) out.push(cur); return out.filter(Boolean);
  }
  function speakOnline(t) {
    const parts = ttsChunks(t), my = ++ttsSeq; let i = 0;
    const next = () => {
      if (my !== ttsSeq || i >= parts.length) { ttsAudio = null; return; }
      const a = new Audio('https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&ttsspeed=0.9&q=' + encodeURIComponent(parts[i++]));
      ttsAudio = a; a.onended = next;
      const fail = () => { if (my === ttsSeq && !speak.warned) { speak.warned = 1; toast('Chưa đọc được bằng tiếng Việt. Ba mẹ cài giọng đọc tiếng Việt trong Cài đặt của máy nhé.'); } };
      a.onerror = fail; const pr = a.play(); if (pr && pr.catch) pr.catch(fail);
    };
    next();
  }
  function speak(t) {
    if (!S.set.tts) return;
    const txt = ttsText(t); if (!txt) return;
    stopSpeak(); if (!viVoice) pickVoice();
    if (viVoice) {
      try { const u = new SpeechSynthesisUtterance(txt); u.voice = viVoice; u.lang = viVoice.lang || 'vi-VN'; u.rate = .9; speechSynthesis.speak(u); return; } catch (e) { }
    }
    if (navigator.onLine !== false) { speakOnline(txt); return; }
    if (!speak.warned) { speak.warned = 1; toast('Máy chưa có giọng đọc tiếng Việt và đang mất mạng. Ba mẹ cài giọng tiếng Việt trong Cài đặt của máy nhé.'); }
  }

  /* ================= TIỆN ÍCH GIAO DIỆN ================= */
  let toastT;
  function toast(m) { clearTimeout(toastT); let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); } t.textContent = m; toastT = setTimeout(() => t.remove(), 2600); }
  function on(sel, ev, fn, root) { (root || $app).querySelectorAll(sel).forEach(el => el.addEventListener(ev, e => fn(e, el))); }
  function closeSheet() { document.querySelectorAll('.scrim').forEach(x => x.remove()); }
  function sheet(html, onMount) {
    closeSheet(); const sc = document.createElement('div'); sc.className = 'scrim';
    sc.innerHTML = `<div class="sheet" role="dialog"><div class="grip"></div>${html}</div>`;
    sc.addEventListener('click', e => { if (e.target === sc) closeSheet(); });
    document.body.appendChild(sc); if (onMount) onMount(sc); return sc;
  }
  function logDay(min) { const d = today(); S.days[d] = (S.days[d] || 0) + min; if (S.lastDay !== d) { S.streak = S.lastDay === addDays(d, -1) ? (S.streak || 0) + 1 : 1; S.lastDay = d; } save(); }

  /* ================= MÃ PIN BA MẸ ================= */
  let parentUntil = 0;
  const parentOpen = () => Date.now() < parentUntil;
  function askPin(reason) {
    return new Promise(res => {
      if (!F.pin) { res(true); return; }
      if (parentOpen()) { res(true); return; }
      let v = ''; let fails = 0;
      const sc = sheet(`<div class="lockpad"><div class="mascot-ic">🔐</div><h2 class="h3" style="text-align:center">Ba mẹ nhập mã PIN</h2>
        <p class="muted tiny" style="text-align:center">${esc(reason || 'Phần này dành cho ba mẹ.')}</p>
        <div class="dots" id="pd"><i></i><i></i><i></i><i></i></div>
        <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => `<button data-k="${k}" ${k === '' ? 'disabled style="visibility:hidden"' : ''}>${k}</button>`).join('')}</div>
        <button class="btn ghost sm" id="pc">Để sau</button></div>`, sc => {
        const dots = () => sc.querySelectorAll('#pd i').forEach((d, i) => d.classList.toggle('on', i < v.length));
        sc.querySelectorAll('.pad button').forEach(b => b.addEventListener('click', () => {
          const k = b.dataset.k; if (k === '⌫') v = v.slice(0, -1); else if (v.length < 4) v += k; dots();
          if (v.length === 4) {
            if (v === F.pin) { parentUntil = Date.now() + 10 * 60 * 1000; closeSheet(); res(true); }
            else { fails++; const pd = sc.querySelector('#pd'); pd.classList.add('bad'); setTimeout(() => { pd.classList.remove('bad'); v = ''; dots(); }, 400); if (fails >= 5) { closeSheet(); toast('Sai nhiều lần, thử lại sau nhé.'); res(false); } }
          }
        }));
        sc.querySelector('#pc').addEventListener('click', () => { closeSheet(); res(false); });
      });
      sc.addEventListener('click', e => { if (e.target === sc) res(false); });
    });
  }

  /* ================= ĐIỀU HƯỚNG ================= */
  let view = { tab: 'home' };
  let filter = { toan: { tap: 1, q: '' }, tv: { tap: 1, q: '' }, goc: { mon: 'toan' } };
  function go(v) { if (window.__gvReload && !P) { location.reload(); return; } view = v; closeSheet(); stopSpeak(); render(); window.scrollTo(0, 0); }
  function render() {
    if (!F.cur || !S.onboard) return ob.on ? renderOnboard() : renderLogin();
    if (view.player) return; // trình phát tự vẽ
    const tabs = { home: renderHome, toan: () => renderSubject('toan'), tv: () => renderSubject('tv'), goc: renderGoc, phu: renderParent };
    $app.className = ''; (tabs[view.tab] || renderHome)(); renderTabbar();
    on('#lo', 'click', logout);
  }
  function logout() { stopSpeak(); save(); F.cur = null; saveF(); S = normS({}); P = null; parentUntil = 0; ptab = 'tong'; view = { tab: 'home' }; closeSheet(); render(); window.scrollTo(0, 0); }
  function renderTabbar() {
    let tb = document.querySelector('.tabbar'); if (!tb) { tb = document.createElement('nav'); tb.className = 'tabbar'; document.body.appendChild(tb); }
    const T = [['home', '🏠', 'Hôm nay'], ['toan', '🔢', 'Toán'], ['tv', '📖', 'Tiếng Việt'], ['goc', '🌱', 'Gốc'], ['phu', '👪', 'Ba mẹ']];
    tb.innerHTML = `<div class="in">${T.map(t => `<button class="tab ${view.tab === t[0] ? 'on' : ''}" data-t="${t[0]}"><span class="i">${t[1]}</span>${t[2]}</button>`).join('')}</div>`;
    tb.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => go({ tab: b.dataset.t })));
    tb.hidden = false;
  }
  const hideTabbar = () => { const tb = document.querySelector('.tabbar'); if (tb) tb.hidden = true; };
  function topbar() {
    const p = plant();
    return `<div class="topbar"><div class="ava sm" style="--ac:var(--jade-soft)">${esc(S.ava)}</div><div class="who"><span class="mini">Chào con</span><b>${esc(S.name || 'bạn nhỏ')}</b></div>
      <span class="statpill" title="Chuỗi ngày học">🔥 ${S.streak || 0}</span><span class="statpill" title="${p[1]}">${p[0]} ${totalStars()}</span><button class="logout" id="lo" title="Đăng xuất, về màn hình chọn bạn" aria-label="Đăng xuất">🚪<span>Thoát</span></button></div>`;
  }

  /* ================= ĐĂNG NHẬP: CHỌN BẠN NHỎ + HƯỚNG DẪN ================= */
  const GUIDE = [
    ['👤', 'Tạo hồ sơ cho con', 'Bấm <b>Thêm bạn nhỏ</b>, nhập tên, chọn hình. Lần đầu, ba mẹ (hoặc thầy cô) đặt <b>mã PIN 4 số</b> — cả nhà / cả nhóm dùng chung một mã.'],
    ['📚', 'Chọn bài đang học trên lớp', 'Các bài từ đầu đến bài đó được mở sẵn. Bài sau mở dần khi con học xong, hoặc ba mẹ mở thêm.'],
    ['🏠', 'Mỗi ngày 10–15 phút', 'Vào tab <b>Hôm nay</b>: làm <b>Ôn gốc 3 phút</b> (kiến thức lớp 1, 2, 3), rồi học tiếp bài đang dở.'],
    ['✏️', 'Làm bài SGK, VBT', 'Mở bài → chọn <b>SGK</b> hoặc <b>Vở bài tập</b> → chọn bài theo trang. Con đọc đề trong sách giấy, viết vào vở; ứng dụng chỉ gợi ý.'],
    ['🪜', 'Thang gợi ý 4 bậc', '<b>Bậc 1</b> nhớ lại kiến thức · <b>Bậc 2</b> các bước làm · <b>Bậc 3</b> tự kiểm tra kết quả · <b>Bậc 4</b> xem đáp số (cần ba mẹ nhập PIN).'],
    ['🌱', 'Tab Gốc', 'Ôn lại kiến thức lớp dưới mà con còn hổng. Ứng dụng tự nhắc lại theo lịch ngắt quãng.'],
    ['👪', 'Tab Ba mẹ (cần PIN)', 'Xem tiến độ từng con, mở khóa bài, chọn mức khóa đáp số, xem đáp án để chấm vở, sao lưu dữ liệu.'],
    ['🚪', 'Nhiều con / nhóm học', 'Mỗi bạn một hồ sơ riêng. Học xong, bấm <b>Thoát</b> ở góc trên để về màn hình này cho bạn khác vào học.'],
    ['💾', 'Dữ liệu', 'Lưu ngay trên máy này, không gửi đi đâu. Nên tải <b>file sao lưu</b> trong Ba mẹ → Cài đặt định kỳ.'],
  ];
  const guideHtml = open => `<details class="card guide" ${open ? 'open' : ''}><summary><b class="h3">📘 Hướng dẫn sử dụng</b><span class="muted tiny">Ba mẹ, thầy cô đọc 1 phút</span></summary>
    <ol class="glist">${GUIDE.map(g => `<li><span class="gi">${g[0]}</span><span><b>${g[1]}</b><br><span class="tiny">${g[2]}</span></span></li>`).join('')}</ol></details>`;
  function kidStat(id) { const d = ld(KK(id)) || {}; const done = d.done || {}; const n = s => LIST[s].filter(l => done[l.id]).length; return { t: n('toan'), v: n('tv'), streak: d.streak || 0, last: d.lastDay || '' }; }
  function renderLogin() {
    hideTabbar(); $app.className = 'bare';
    const kids = F.kids;
    $app.innerHTML = `<div class="hero"><div class="mascot-ic lg bob">🐢</div><div class="brand">Gốc <b>Vững</b> 4</div>
      <p class="muted" style="font-weight:700">Toán & Tiếng Việt lớp 4 — học chậm mà chắc, từ gốc lớp 1, 2, 3.</p></div>
      ${kids.length ? `<div class="card stack"><b class="h3">Ai đang học hôm nay?</b><div class="kidgrid">${kids.map(k => { const t = kidStat(k.id); return `<button class="kidbtn" data-kid="${k.id}"><span class="ava">${esc(k.ava)}</span><b>${esc(k.name)}</b><span class="tiny muted">🔥 ${t.streak} · ${t.t + t.v} bài</span></button>`; }).join('')}
        <button class="kidbtn add" id="add"><span class="ava">＋</span><b>Thêm bạn nhỏ</b><span class="tiny muted">${F.pin ? 'cần mã PIN' : '&nbsp;'}</span></button></div></div>`
        : `<div class="card stack"><div class="say"><div class="mascot-ic">🐢</div><div class="bubble">Chào con! Mình là bạn Rùa. Mỗi ngày mình học một chút thôi, chậm mà chắc nhé!</div></div>
        <button class="btn block jade" id="add">Bắt đầu — tạo hồ sơ cho con</button><p class="tiny muted">Nhà có nhiều con, hoặc thầy cô dạy nhóm: tạo lần lượt từng hồ sơ.</p></div>`}
      ${guideHtml(!kids.length)}
      <p class="tiny muted" style="text-align:center">Ứng dụng độc lập, không phải sản phẩm của NXB Giáo dục Việt Nam. Con học kèm SGK, VBT giấy.</p>`;
    on('[data-kid]', 'click', (e, b) => { loadKid(b.dataset.kid); view = { tab: 'home' }; render(); window.scrollTo(0, 0); });
    on('#add', 'click', async () => { if (kids.length && !(await askPin('Thêm hồ sơ cho một bạn nhỏ mới.'))) return; ob = { on: true, step: 0, name: '', ava: '🐢', pin1: '' }; renderOnboard(); window.scrollTo(0, 0); });
  }

  /* ================= LÀM QUEN (lần đầu) ================= */
  let ob = { on: false, step: 0, name: '', ava: '🐢', pin1: '' };
  function renderOnboard() {
    hideTabbar(); $app.className = 'bare';
    if (ob.step === 0) {
      $app.innerHTML = `<div class="hero"><div class="mascot-ic lg bob">🐢</div><div class="brand">Gốc <b>Vững</b> 4</div>
        <p class="muted" style="font-weight:700">Toán & Tiếng Việt lớp 4 — học chậm mà chắc, từ gốc lớp 1, 2, 3.</p></div>
        <div class="card stack"><div class="say"><div class="mascot-ic">🐢</div><div class="bubble">Chào con! Mình là bạn Rùa. Mỗi ngày mình học một chút thôi, chậm mà chắc nhé!</div></div>
        <div class="field"><label for="nm">Tên của con</label><input class="input" id="nm" maxlength="20" placeholder="Ví dụ: Bin" value="${esc(ob.name)}"></div>
        <div class="field"><label>Chọn hình đại diện</label><div class="avpick">${['🐢', '🦊', '🐼', '🐯', '🐰', '🦁', '🐸', '🐧', '🦄', '🐶', '🐱', '🐻'].map(a => `<button data-a="${a}" class="${ob.ava === a ? 'on' : ''}">${a}</button>`).join('')}</div></div>
        <button class="btn block jade" id="nx">Tiếp tục</button><button class="btn block ghost sm" id="ob0">← Quay lại</button></div>
        <p class="tiny muted" style="text-align:center">Ứng dụng độc lập, không phải sản phẩm của NXB Giáo dục Việt Nam. Con học kèm SGK, VBT giấy.</p>`;
      on('.avpick button', 'click', (e, b) => { ob.ava = b.dataset.a; ob.name = document.getElementById('nm').value; renderOnboard(); });
      on('#nx', 'click', () => { ob.name = document.getElementById('nm').value.trim(); if (!ob.name) { toast('Con nhập tên nhé!'); return; } if (F.kids.some(k => k.name.toLowerCase() === ob.name.toLowerCase())) { toast('Đã có bạn tên này, thêm họ hoặc số để phân biệt nhé.'); return; } ob.step = F.pin ? 3 : 1; renderOnboard(); });
      on('#ob0', 'click', () => { ob = { on: false, step: 0, name: '', ava: '🐢', pin1: '' }; render(); });
      return;
    }
    if (ob.step === 1 || ob.step === 2) {
      const again = ob.step === 2; let v = '';
      $app.innerHTML = `<div class="hero"><div class="mascot-ic lg">🔐</div><h1 class="h2">${again ? 'Ba mẹ nhập lại mã PIN' : 'Ba mẹ đặt mã PIN'}</h1>
        <p class="muted" style="font-weight:700">Mã 4 số để mở khóa bài học và đáp số. Con không biết mã này. Cả nhà (hoặc cả nhóm) dùng chung một mã.</p></div>
        <div class="dots" id="pd"><i></i><i></i><i></i><i></i></div>
        <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => `<button data-k="${k}" ${k === '' ? 'style="visibility:hidden"' : ''}>${k}</button>`).join('')}</div>
        <button class="btn ghost sm" id="bk" style="align-self:center">Quay lại</button>`;
      const dots = () => $app.querySelectorAll('#pd i').forEach((d, i) => d.classList.toggle('on', i < v.length));
      on('.pad button', 'click', (e, b) => {
        const k = b.dataset.k; if (k === '⌫') v = v.slice(0, -1); else if (v.length < 4) v += k; dots();
        if (v.length === 4) {
          if (!again) { ob.pin1 = v; ob.step = 2; setTimeout(renderOnboard, 150); }
          else if (v === ob.pin1) { ob.step = 3; setTimeout(renderOnboard, 150); }
          else { toast('Hai lần nhập chưa giống nhau, đặt lại nhé.'); ob.step = 1; setTimeout(renderOnboard, 300); }
        }
      });
      on('#bk', 'click', () => { ob.step = 0; renderOnboard(); });
      return;
    }
    // bước 3: chọn bài đang học trên lớp
    const opt = (s, sel) => LIST[s].map((l, i) => `<option value="${i}" ${i === sel ? 'selected' : ''}>${esc(lessonName(l))}</option>`).join('');
    $app.innerHTML = `<div class="hero"><div class="mascot-ic lg">📚</div><h1 class="h2">Trên lớp con đang học đến bài nào?</h1>
      <p class="muted" style="font-weight:700">Các bài từ đầu đến bài này sẽ được mở sẵn. Sau này ba mẹ mở thêm trong mục 👪 Ba mẹ.</p></div>
      <div class="card stack"><div class="field"><label>🔢 Toán 4</label><select class="sel" id="ut">${opt('toan', 0)}</select></div>
      <div class="field"><label>📖 Tiếng Việt 4</label><select class="sel" id="uv">${opt('tv', 0)}</select></div>
      <button class="btn block jade" id="ok">Bắt đầu học 🚀</button></div>`;
    on('#ok', 'click', () => {
      const id = newId(); if (!F.pin) F.pin = ob.pin1;
      F.kids.push({ id, name: ob.name, ava: ob.ava }); F.cur = id; saveF();
      S = normS({ name: ob.name, ava: ob.ava, unlock: { toan: +document.getElementById('ut').value, tv: +document.getElementById('uv').value }, onboard: true }); save();
      ob = { on: false, step: 0, name: '', ava: '🐢', pin1: '' }; go({ tab: 'home' });
    });
  }

  /* ================= HÔM NAY ================= */
  function dueNen() {
    const d = today(); const due = Object.entries(S.nen).filter(([id, r]) => r.due <= d && GV.NEN_BY[id]).sort((a, b) => a[1].due < b[1].due ? -1 : 1).map(x => x[0]);
    const core = ['t3_bangnhan', 't2_conghn', 't2_truhn', 't3_bangchia', 'v2_tuloai', 'v1_ckg', 't3_hang'];
    core.forEach(c => { if (due.length < 5 && !due.includes(c) && (!S.nen[c] || S.nen[c].due <= addDays(d, 3))) due.push(c); });
    return due.slice(0, 5);
  }
  function renderHome() {
    const nt = nextLesson('toan'), nv = nextLesson('tv'); const due = dueNen(); const p = plant();
    const reviewList = Object.entries(S.ex).filter(([, r]) => r.seen && !r.twinOk).map(([id]) => id);
    const hello = ['Học 10 phút thôi là giỏi rồi!', 'Chậm mà chắc nhé con!', 'Sai cũng không sao, mình làm lại là được.', 'Mỗi ngày một chút, gốc sẽ vững!'];
    $app.innerHTML = `${topbar()}
      <div class="say"><div class="mascot-ic bob">🐢</div><div class="bubble">${esc(pick(hello))}</div></div>
      <button class="choice" id="hr"><span class="ic" style="background:var(--jade-soft)">🔁</span><span style="flex:1"><b>Ôn gốc 3 phút</b><span class="muted tiny">${due.length} câu nhắc lại kiến thức lớp 1, 2, 3</span></span><span class="pill jade">Bắt đầu</span></button>
      ${reviewList.length ? `<button class="choice" id="hw"><span class="ic" style="background:var(--gold-soft)">📒</span><span style="flex:1"><b>Sổ cần ôn</b><span class="muted tiny">${reviewList.length} bài con đã xem đáp số — làm bài sinh đôi nhé</span></span><span class="pill gold">Làm</span></button>` : ''}
      <div class="eyebrow">Học tiếp</div>
      ${[['toan', nt, '🔢'], ['tv', nv, '📖']].map(([s, l, ic]) => `<button class="lessonrow" data-l="${l.id}"><span class="ic" style="background:color-mix(in srgb,${cdOf(l).c} 18%,var(--surface))">${ic}</span><span class="tx"><span class="mini">${s === 'toan' ? 'Toán' : 'Tiếng Việt'} · Tập ${l.tap}</span><b>${esc(lessonName(l))}</b>${isUnlocked(l) ? '' : '<span class="tiny muted">🔒 Nhờ ba mẹ mở bài này</span>'}</span><span>›</span></button>`).join('')}
      <div class="card row"><div class="plant">${p[0]}</div><div style="flex:1"><b class="h3">${p[1]}</b><p class="muted tiny">Mỗi ⭐ con nhận được làm cây lớn thêm. Hiện có ${totalStars()} ⭐.</p></div></div>
      <div class="card tipcard"><p class="h3">🧘 Mẹo học</p><p class="muted">Ngồi thẳng lưng, để sẵn vở nháp và bút chì. Học xong một bài thì đứng dậy vươn vai 1 phút.</p></div>`;
    on('#hr', 'click', () => startNenReview(due));
    on('#hw', 'click', () => startTwinReview(reviewList));
    on('.lessonrow', 'click', (e, b) => openLessonSheet(lessonById(b.dataset.l)));
  }

  /* ================= MÔN HỌC (bản đồ lộ trình) ================= */
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  function renderSubject(s) {
    const F = filter[s]; const L = LIST[s]; const CD = s === 'toan' ? GV.TOAN.CD : GV.TV.CD;
    const doneN = L.filter(l => S.done[l.id]).length;
    const color = s === 'toan' ? '#D7263D' : '#3B82C4';
    let body = '';
    if (F.q.trim()) {
      const q = norm(F.q.trim()); const num = q.replace(/[^0-9]/g, '');
      const res = L.filter(l => (num && String(l.n) === num) || norm(lessonName(l)).includes(q) || (l.ltvc && norm(l.ltvc).includes(q)) || (l.vietTen && norm(l.vietTen).includes(q)));
      body = res.length ? res.map(l => lessonRow(l)).join('') : '<p class="muted" style="text-align:center">Không tìm thấy bài nào. Thử gõ số bài, ví dụ "25".</p>';
    } else {
      CD.filter(c => c.tap === F.tap).forEach(c => {
        const ls = L.filter(l => l.cd === c.n); if (!ls.length) return;
        body += `<div class="cdhead" style="--c:${c.c}"><span class="ic">${c.icon}</span><span><small>${s === 'toan' ? 'Chủ đề' : 'Chủ điểm'} ${c.n}</small><b>${esc(c.ten)}</b></span></div><div class="path">`;
        ls.forEach((l, k) => { body += pathNode(l, c, [0, 50, 0, -50][k % 4]); });
        body += '</div>';
      });
    }
    $app.innerHTML = `${topbar()}
      <div class="world" style="--c:${color}"><div style="font-size:44px">${s === 'toan' ? '🔢' : '📖'}</div><div style="flex:1;position:relative;z-index:1"><div class="t">${s === 'toan' ? 'Toán 4' : 'Tiếng Việt 4'}</div><div class="s">Kết nối tri thức với cuộc sống · ${doneN}/${L.length}&nbsp;bài</div><div class="bar"><i style="width:${Math.round(doneN / L.length * 100)}%"></i></div></div></div>
      <div class="search"><input class="input" id="q" placeholder="Tìm bài: gõ số bài hoặc tên bài" value="${esc(F.q)}"></div>
      ${F.q.trim() ? '' : `<div class="chips">${[1, 2].map(t => `<button class="chip ${F.tap === t ? 'on' : ''}" data-tap="${t}" style="--c:${color}">Tập ${t}</button>`).join('')}</div>`}
      <div class="stack">${body}</div>`;
    const qi = document.getElementById('q');
    qi.addEventListener('input', () => { F.q = qi.value; renderSubject(s); const n = document.getElementById('q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); });
    on('[data-tap]', 'click', (e, b) => { F.tap = +b.dataset.tap; renderSubject(s); });
    on('[data-l]', 'click', (e, b) => openLessonSheet(lessonById(b.dataset.l)));
  }
  function starsOf(l) { const d = S.done[l.id]; return d ? '★'.repeat(d.stars) + '☆'.repeat(3 - d.stars) : ''; }
  function pathNode(l, c, x) {
    const u = isUnlocked(l); const cur = nextLesson(subjOf(l)) === l; const manual = u && !S.done[l.id] && idxOf(l) <= (S.unlock[subjOf(l)] || 0) && idxOf(l) > 0;
    const label = subjOf(l) === 'toan' ? (l.n ? 'Bài ' + l.n : '') : (l.on ? 'Ôn tập' : 'Bài ' + l.n);
    const title = subjOf(l) === 'toan' ? l.t : l.doc;
    return `<button class="node ${u ? '' : 'locked'} ${cur ? 'current' : ''} ${l.on || l.ltc ? 'review' : ''}" style="--c:${c.c};--x:${x}" data-l="${l.id}">
      <span class="disc">${l.on ? '🏁' : `<span class="n">${l.n}</span>`}${cur ? '<span class="here">Học tiếp</span>' : ''}${u ? '' : '<span class="lock">🔒</span>'}${manual ? '<span class="unl">🔓</span>' : ''}</span>
      <span class="lbl">${esc(label)}<small>${esc(title).replace(/(\d) (?=\d{3})/g, '$1\u00a0')}</small></span><span class="st">${starsOf(l)}</span></button>`;
  }
  function lessonRow(l) { return `<button class="lessonrow" data-l="${l.id}"><span class="ic">${isUnlocked(l) ? (S.done[l.id] ? '✅' : '📘') : '🔒'}</span><span class="tx"><span class="mini">${subjOf(l) === 'toan' ? 'Toán' : 'Tiếng Việt'} · Tập ${l.tap}</span><b>${esc(lessonName(l))}</b><span class="st" style="color:var(--gold)">${starsOf(l)}</span></span><span>›</span></button>`; }

  /* ---------- Bảng chi tiết bài ---------- */
  function openLessonSheet(l) {
    const s = subjOf(l); const c = cdOf(l); const u = isUnlocked(l); const bt = { sgk: EX(l, 'sgk'), vbt: EX(l, 'vbt'), trang: (BT[l.id] || {}).trang };
    const nenIds = s === 'toan' ? l.nen : (l.kts || [l.kt]).flatMap(k => GV.TV.KT[k] ? GV.TV.KT[k].nen : []).concat(l.viet ? GV.TV.VIET[l.viet].nen : []);
    const nenNames = [...new Set(nenIds)].map(id => GV.NEN_BY[id]).filter(Boolean);
    const exCount = arr => (arr || []).length; const exDone = arr => (arr || []).filter(e => S.ex[e.id] && S.ex[e.id].ok).length;
    const sec = (key, ic, name, arr) => arr && arr.length ? `<button class="lessonrow" data-go="${key}" ${u ? '' : 'disabled'}><span class="ic">${ic}</span><span class="tx"><b>${name}</b><span class="tiny muted">${exDone(arr)}/${exCount(arr)} bài đã tự làm đúng · trang ${[...new Set(arr.map(e => e.trang))].join(', ')}</span></span><span>›</span></button>` : '';
    const info = s === 'toan' ? `<span class="pill">Toán 4 · Tập ${l.tap}</span> <span class="pill">Chủ đề ${c.n}: ${esc(c.ten)}</span>${bt.trang ? ` <span class="pill gold">SGK trang ${bt.trang}</span>` : ''}`
      : `<span class="pill">Tiếng Việt 4 · Tập ${l.tap}</span> <span class="pill">Tuần ${l.tuan}</span> <span class="pill">${esc(c.ten)}</span>`;
    const tvLines = s === 'tv' && !l.on ? `<div class="dang"><div class="d"><b>📖 Đọc${l.trang ? ' · SGK trang ' + l.trang : ''}</b><span>${esc(l.doc)}</span></div>${l.ltvc ? `<div class="d"><b>🧩 Luyện từ và câu</b><span>${esc(l.ltvc)}</span></div>` : `<div class="d"><b>🧩 Ôn Luyện từ và câu</b><span>Bài này không có phần Luyện từ và câu — Rùa cho con ôn lại: ${esc(GV.TV.KT[l.kt].ten)}</span></div>`}<div class="d"><b>✍️ Viết</b><span>${esc(l.vietTen)}</span></div>${l.them ? `<div class="d"><b>${/^Nói/.test(l.them) ? '🗣️' : '📚'} ${esc(l.them.split(':')[0])}</b>${l.them.includes(':') ? `<span>${esc(l.them.split(':').slice(1).join(':').trim())}</span>` : ''}</div>` : ''}</div>` : '';
    sheet(`<div class="row"><div class="mascot-ic" style="background:color-mix(in srgb,${c.c} 18%,var(--surface))">${c.icon}</div><div style="flex:1"><span class="mini">${s === 'toan' ? 'Bài ' + (l.n || '') : (l.on ? 'Ôn tập' : 'Bài ' + l.n)}</span><h2 class="h2">${esc(s === 'toan' ? l.t : l.doc)}</h2></div></div>
      <div class="chips">${info}</div>${tvLines}
      ${nenNames.length ? `<div><div class="eyebrow">Nhớ lại kiến thức gốc</div><div class="nenchips">${nenNames.map(n => `<span>${n.icon} ${esc(n.ten)} · lớp ${n.lop}</span>`).join('')}</div></div>` : ''}
      ${u ? '' : `<div class="hintbox">🔒 Bài này chưa mở. Con học bài trước cho xong, hoặc nhờ ba mẹ mở nhé.</div><button class="btn block gold" id="unl">👪 Ba mẹ mở bài này</button>`}
      <div class="stack">
        <button class="lessonrow" data-go="hoc" ${u ? '' : 'disabled'}><span class="ic">🎒</span><span class="tx"><b>Học hiểu bài (khoảng 10 phút)</b><span class="tiny muted">Nhớ gốc → hiểu bài → dạng bài → thử sức</span></span><span>›</span></button>
        ${sec('sgk', '📘', 'Làm bài tập SGK cùng Rùa', bt.sgk)}
        ${sec('vbt', '📒', 'Làm Vở bài tập cùng Rùa', bt.vbt)}
        ${!bt.sgk.length && !bt.vbt.length ? '<p class="tiny muted">📌 Bài này là bài ôn tập — con làm theo SGK, Rùa nhắc lại kiến thức trong phần Học hiểu bài.</p>' : ''}
      </div>`, sc => {
      sc.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
        const g = b.dataset.go; closeSheet(); if (g === 'hoc') startLesson(l); else openExList(l, g);
      }));
      const ub = sc.querySelector('#unl'); if (ub) ub.addEventListener('click', async () => { if (await askPin('Mở bài "' + lessonName(l) + '" cho con.')) { S.unlock[s] = Math.max(S.unlock[s] || 0, idxOf(l)); save(); toast('Đã mở đến ' + lessonName(l)); render(); openLessonSheet(l); } });
    });
  }

  /* ================= TRÌNH PHÁT BÀI HỌC ================= */
  // steps: {k:'card'|'q'|'dang'|'doc'|'viet'|'break', ...}
  let P = null;
  function startPlayer(o) { P = Object.assign({ i: 0, first: 0, total: 0, start: Date.now(), tries: 0 }, o); view = { tab: view.tab, player: true }; hideTabbar(); stepRender(); }
  function stepRender() {
    const st = P.steps[P.i]; if (!st) return finishPlayer();
    $app.className = ''; const pct = Math.round(P.i / P.steps.length * 100);
    let body = '';
    const stage = st.stage ? `<span class="stage" style="--c:${st.color || 'var(--jade)'}">${esc(st.stage)}</span>` : '';
    if (st.k === 'card') {
      body = `${stage}<h2 class="qtitle">${esc(st.title)}</h2>
        ${st.lines && st.lines.length ? `<div class="lines">${st.lines.map(x => `<p>${esc(x)}</p>`).join('')}</div>` : ''}
        ${st.steps ? `<div><div class="eyebrow" style="margin-bottom:6px">Cách làm</div><ol class="steps" style="padding:0;margin:0">${st.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>` : ''}
        ${st.ex ? `<div><div class="eyebrow" style="margin-bottom:6px">${esc(st.exLabel || 'Ví dụ')}</div><div class="ex ${st.exText ? 'text' : ''}">${esc(st.ex)}</div></div>` : ''}
        <button class="speak sm" id="sp">🔊 Nghe đọc</button>`;
    } else if (st.k === 'dang') {
      body = `${stage}<h2 class="qtitle">${esc(st.title)}</h2><div class="dang">${st.items.map(d => `<div class="d"><b>${esc(d[0])}</b>${d[1] ? `<span>${esc(d[1])}</span>` : ''}</div>`).join('')}</div>`;
    } else if (st.k === 'doc') {
      body = `${stage}<h2 class="qtitle">${esc(st.title)}</h2><p class="muted" style="font-weight:700">Mở SGK Tiếng Việt 4, tập ${st.tap}, bài "${esc(st.doc)}". Đánh dấu ✓ khi con làm xong từng việc.</p>
        <div class="stack">${GV.TV.DOC.b.map((x, i) => `<button class="check" data-c="${i}"><span class="bx"></span><span>${esc(x)}</span></button>`).join('')}</div>
        <div class="card"><b class="h3">⭐ 3 câu hỏi vàng</b><ol class="steps gold" style="padding:0;margin:10px 0 0">${GV.TV.DOC.vang.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="tiny muted" style="margin-top:8px">Con trả lời miệng cho ba mẹ nghe là được.</p></div>`;
    } else if (st.k === 'viet') {
      const v = st.v; body = `${stage}<h2 class="qtitle">✍️ ${esc(v.ten)}</h2><div class="lines">${v.y.map(x => `<p>${esc(x)}</p>`).join('')}</div>
        <div><div class="eyebrow" style="margin-bottom:6px">Dàn ý</div><ol class="steps" style="padding:0;margin:0">${v.dan.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
        <div><div class="eyebrow" style="margin-bottom:6px">Đoạn mẫu do Rùa viết (để tham khảo, không chép)</div><div class="ex text">${esc(v.mau)}</div></div>`;
    } else if (st.k === 'break') {
      body = `<div class="flash"><div class="big">🧘</div><h2 class="qtitle">Nghỉ một chút nào!</h2><p class="mean">Đứng dậy, vươn vai, hít thở thật sâu 3 lần.</p></div>`;
    } else if (st.k === 'q') { return qRender(st, stage); }
    $app.innerHTML = `<div class="player">${ptop(pct)}${body}</div>${footer(`<button class="btn block jade" id="nx">${st.k === 'break' ? 'Học tiếp 💪' : st.k === 'doc' ? 'Con đã đọc xong ✓' : 'Con hiểu rồi 👍'}</button>`)}`;
    bindTop();
    on('#nx', 'click', () => { P.i++; stepRender(); });
    on('#sp', 'click', () => speak([st.title].concat(st.lines || [], st.steps || []).join('. ')));
    on('.check', 'click', (e, b) => { b.classList.toggle('on'); b.querySelector('.bx').textContent = b.classList.contains('on') ? '✓' : ''; });
  }
  const ptop = pct => `<div class="ptop"><button class="x" id="px" aria-label="Thoát">✕</button><div class="prog"><i style="width:${pct}%"></i></div><span class="mini">${P.i + 1}/${P.steps.length}</span></div>`;
  const footer = inner => `<div class="feedback"><div class="in">${inner}</div></div>`;
  function bindTop() { on('#px', 'click', () => { if (confirm('Con muốn dừng bài này? Phần đã làm sẽ không được tính sao.')) { P = null; go({ tab: view.tab }); } }); }

  /* ---------- Câu hỏi: trắc nghiệm / điền số ---------- */
  function colHtml(col) { if (!col) return ''; const [a, b, op] = col; const A = GV.LIB.fmt(a), B = GV.LIB.fmt(b); const w = Math.max(A.length, B.length) + 2; return `\n  ${A.padStart(w)}\n${op} ${B.padStart(w)}\n  ${'─'.repeat(w)}`; }
  function qRender(q, stage) {
    P.tries = 0; let val = '';
    const isNum = q.t === 'num';
    const optsLong = !isNum && q.opts.some(o => o.length > 14);
    $app.innerHTML = `<div class="player">${ptop(Math.round(P.i / P.steps.length * 100))}${stage}
      <div class="row" style="align-items:flex-start"><div class="qbox" style="flex:1">${esc(q.q)}</div><button class="speak sm" id="sp" aria-label="Nghe">🔊</button></div>
      ${q.col ? `<div class="ex">${esc('Đặt tính ra vở nháp:' + colHtml(q.col))}</div>` : ''}
      ${isNum ? `<div class="numbox empty" id="nb">Bấm số bên dưới</div>
        <div class="keys">${['7', '8', '9', '⌫', '4', '5', '6', q.frac ? '/' : ' ', '1', '2', '3', '', '0', '000', ' ', ''].map((k, i) => k === '' ? (i === 11 ? '<button class="go" id="ok" style="grid-row:span 2">Xong ✓</button>' : '') : k === ' ' ? '<span></span>' : `<button class="${k === '⌫' ? 'fn' : ''}" data-k="${k}">${k}</button>`).join('')}</div>`
        : `<div class="opts ${optsLong ? 'one' : ''}">${q.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>`}
      <div id="hint"></div></div>`;
    bindTop();
    on('#sp', 'click', () => speak(q.q));
    if (S.set.tts && P.autoRead) speak(q.q);
    const nb = document.getElementById('nb');
    const show = () => { nb.textContent = val ? GV.LIB.fmt(+val) === 'NaN' || val.includes('/') ? val : GV.LIB.fmt(+val) : 'Bấm số bên dưới'; nb.classList.toggle('empty', !val); nb.classList.remove('ok', 'no'); };
    if (isNum) {
      on('[data-k]', 'click', (e, b) => { const k = b.dataset.k; if (k === '⌫') val = val.slice(0, -1); else if (val.length < 14) val += k; show(); });
      on('#ok', 'click', () => { if (!val) return; judge(String(val).replace(/\s/g, '') === String(q.a).replace(/\s/g, ''), q, () => { nb.classList.add('no'); }, () => { nb.classList.add('ok'); }); });
    } else {
      on('.opt', 'click', (e, b) => { const i = +b.dataset.o; const ok = i === q.a; judge(ok, q, () => { b.classList.add('no'); b.disabled = true; }, () => { b.classList.add('ok'); $app.querySelectorAll('.opt').forEach(x => x.disabled = true); }); });
    }
  }
  function judge(ok, q, onWrong, onRight) {
    P.tries++;
    if (q.nen) nenUpdate(q.nen, ok && P.tries === 1);
    if (ok) {
      onRight(); if (P.tries === 1) P.first++; P.total++;
      showFb(true, P.tries === 1 ? pick(['Giỏi quá!', 'Chính xác!', 'Đúng rồi!', 'Tuyệt vời!']) : 'Đúng rồi! Con đã tự sửa được 👏', q.exp);
      return;
    }
    onWrong();
    if (P.tries === 1) { document.getElementById('hint').innerHTML = `<div class="hintbox">💡 Gần đúng rồi! Gợi ý: ${esc(q.hint || 'Đọc lại đề thật chậm nhé.')}</div>`; speak('Thử lại nhé. ' + (q.hint || '')); return; }
    P.total++; logWrong(q);
    const ans = q.t === 'num' ? q.a : q.opts[q.a];
    showFb(false, 'Không sao, mình xem cách làm nhé', `Đáp án: ${ans}. ${q.exp || ''}`);
  }
  function showFb(ok, title, exp) {
    const f = document.createElement('div'); f.className = 'feedback ' + (ok ? 'ok' : 'no');
    f.innerHTML = `<div class="in"><div class="msg"><span style="font-size:30px">${ok ? '🎉' : '🤗'}</span><div><b>${esc(title)}</b>${exp ? `<span class="tiny" style="font-weight:700">${esc(exp)}</span>` : ''}</div></div><button class="btn block ${ok ? 'jade' : 'gold'}" id="cont">Tiếp tục</button></div>`;
    document.body.appendChild(f); speak(title);
    f.querySelector('#cont').addEventListener('click', () => { f.remove(); P.i++; stepRender(); });
  }
  function logWrong(q) { S.wrong.unshift({ q: q.q, a: q.t === 'num' ? q.a : q.opts[q.a], at: today() }); S.wrong = S.wrong.slice(0, 40); save(); }
  function nenUpdate(id, ok) { const r = S.nen[id] || { box: 0, due: today(), n: 0 }; r.n++; r.box = ok ? Math.min(6, r.box + 1) : Math.max(0, r.box - 2); r.due = addDays(today(), ok ? BOX[r.box] : 1); S.nen[id] = r; save(); }
  function finishPlayer() {
    const min = Math.max(1, Math.round((Date.now() - P.start) / 60000)); logDay(min);
    const ratio = P.total ? P.first / P.total : 1; const stars = ratio >= .8 ? 3 : ratio >= .5 ? 2 : 1;
    if (P.onDone) P.onDone(stars);
    document.querySelectorAll('.feedback').forEach(x => x.remove());
    $app.innerHTML = `<div class="result"><div class="mascot-ic lg bob">🐢</div><h1 class="h1">${esc(P.doneTitle || 'Xong rồi!')}</h1>
      ${P.noStars ? '' : `<div class="stars3">${[1, 2, 3].map(k => `<span class="${k <= stars ? '' : 'off'}">⭐</span>`).join('')}</div>`}
      <div class="statgrid"><div class="stat"><b>${P.first}/${P.total}</b><span>đúng ngay lần đầu</span></div><div class="stat"><b>${min}′</b><span>phút học</span></div><div class="stat"><b>🔥${S.streak}</b><span>ngày liên tiếp</span></div></div>
      <p class="muted" style="font-weight:700">${stars === 3 ? 'Con làm rất tốt! Ngày mai Rùa sẽ nhắc lại để con nhớ lâu nhé.' : 'Con đã cố gắng! Những chỗ sai Rùa sẽ nhắc lại vào những ngày tới.'}</p>
      <button class="btn block jade" id="bk">Về trang chính</button></div>`;
    on('#bk', 'click', () => { const t = P.backTab || 'home'; P = null; go({ tab: t }); });
  }

  /* ---------- Bài học hiểu bài ---------- */
  function startLesson(l) {
    const s = subjOf(l); const steps = []; const qn = S.set.qn;
    const nenIds = s === 'toan' ? l.nen : [...new Set((l.kts || [l.kt]).flatMap(k => GV.TV.KT[k].nen))];
    nenIds.slice(0, 2).forEach(id => { const n = GV.NEN_BY[id]; if (!n) return; S.nen[id] = S.nen[id] || { box: 0, due: today(), n: 0 };
      steps.push({ k: 'card', stage: `🌱 Nhớ lại gốc · lớp ${n.lop}`, title: n.icon + ' ' + n.ten, lines: n.ly, ex: n.vd });
      GV.askNenMany(id, 1).forEach(q => steps.push(Object.assign(q, { k: 'q', stage: '🌱 Nhớ lại gốc' }))); });
    // ôn 1 câu của bài cũ (mưa dầm thấm lâu)
    const old = LIST[s].filter(x => S.done[x.id] && x !== l); if (old.length) { const o = pick(old); const q = (s === 'toan' ? GV.TOAN.gen(o, 1) : GV.TV.gen(o, 1))[0]; if (q) steps.push(Object.assign(q, { k: 'q', stage: '🔁 Ôn bài cũ: ' + lessonName(o) })); }
    if (s === 'toan') {
      steps.push({ k: 'card', stage: '💡 Bài hôm nay', color: '#3B82C4', title: l.t, lines: l.y });
      steps.push({ k: 'card', stage: '💡 Bài hôm nay', color: '#3B82C4', title: 'Làm thế nào?', steps: l.b, ex: l.vd, exLabel: 'Ví dụ mẫu' });
      if (l.dang) steps.push({ k: 'dang', stage: '📘 Dạng bài trong SGK', color: '#7C5CC4', title: 'Trong SGK, VBT con sẽ gặp', items: l.dang.filter(d => d[0]) });
      steps.push({ k: 'break' });
      GV.TOAN.gen(l, qn).forEach(q => steps.push(Object.assign(q, { k: 'q', stage: '🎯 Thử sức' })));
    } else {
      if (!l.on) steps.push({ k: 'doc', stage: '📖 Đọc', color: '#3B82C4', title: 'Đọc bài: ' + l.doc, doc: l.doc, tap: l.tap });
      (l.kts || [l.kt]).forEach(k => { const t = GV.TV.KT[k]; steps.push({ k: 'card', stage: l.ltvc || l.on ? '🧩 Luyện từ và câu' : '🔁 Ôn Luyện từ và câu', color: '#7C5CC4', title: t.ten, lines: t.y, steps: t.b, ex: t.vd, exText: 1 }); });
      steps.push({ k: 'break' });
      if (l.viet) steps.push({ k: 'viet', stage: '✍️ Viết: ' + l.vietTen, color: '#D9822B', v: GV.TV.VIET[l.viet] });
      GV.TV.gen(l, qn).forEach(q => steps.push(Object.assign(q, { k: 'q', stage: '🎯 Thử sức' })));
    }
    startPlayer({ steps, backTab: s, doneTitle: 'Xong ' + lessonName(l) + '!', onDone: stars => { const d = S.done[l.id]; S.done[l.id] = { stars: Math.max(stars, d ? d.stars : 0), at: today() }; save(); } });
  }
  function startNenReview(ids) {
    const steps = []; ids.forEach(id => { const q = GV.askNen(id); if (q) steps.push(Object.assign(q, { k: 'q', stage: '🔁 Ôn gốc · ' + GV.NEN_BY[id].ten })); });
    startPlayer({ steps, doneTitle: 'Ôn gốc xong!', noStars: true, autoRead: true });
  }
  function startNenLesson(id) {
    const n = GV.NEN_BY[id]; S.nen[id] = S.nen[id] || { box: 0, due: today(), n: 0 };
    const steps = [{ k: 'card', stage: `🌱 Kiến thức gốc · lớp ${n.lop}`, title: n.icon + ' ' + n.ten, lines: n.ly, ex: n.vd, exText: n.mon === 'tv' }];
    GV.askNenMany(id, 5).forEach(q => steps.push(Object.assign(q, { k: 'q', stage: '🎯 Luyện tập' })));
    startPlayer({ steps, backTab: 'goc', doneTitle: n.ten, noStars: true });
  }

  /* ================= BÀI TẬP SGK / VBT — THANG GỢI Ý 4 BẬC ================= */
  function openExList(l, src) {
    const arr = EX(l, src); view = { tab: subjOf(l), ex: true }; hideTabbar(); $app.className = '';
    const groups = []; arr.forEach(e => { const g = `Trang ${e.trang}${e.phan ? ' · ' + e.phan : ''}`; let G = groups.find(x => x.g === g); if (!G) groups.push(G = { g, items: [] }); G.items.push(e); });
    $app.innerHTML = `<div class="ptop"><button class="x" id="bk">←</button><div style="flex:1"><span class="mini">${src === 'sgk' ? 'Sách giáo khoa' : 'Vở bài tập'} · ${subjOf(l) === 'toan' ? 'Toán 4' : 'Tiếng Việt 4'} tập ${l.tap}</span><b class="h3" style="display:block">${esc(lessonName(l))}</b></div></div>
      <div class="say"><div class="mascot-ic">🐢</div><div class="bubble">Con mở ${src === 'sgk' ? 'SGK' : 'VBT'} ra, làm vào vở trước nhé. Bí chỗ nào thì bấm vào bài đó, Rùa gợi ý từng bậc.</div></div>
      ${groups.map(G => `<div class="eyebrow">${esc(G.g)}</div>${G.items.map(e => { const r = S.ex[e.id] || {}; return `<button class="lessonrow" data-e="${e.id}"><span class="ic">${r.ok ? '✅' : r.seen ? '📒' : '✏️'}</span><span class="tx"><b>Bài ${e.so}</b><span class="tiny muted">${esc(e.cue)}</span></span><span>›</span></button>`; }).join('')}`).join('')}`;
    on('#bk', 'click', () => { go({ tab: subjOf(l) }); openLessonSheet(l); });
    on('[data-e]', 'click', (ev, b) => openEx(l, src, arr.find(x => x.id === b.dataset.e)));
  }
  function ansLocked() {
    if (S.set.lock === 'gio') return new Date().getHours() < S.set.hour;
    return S.set.lock === 'chat';
  }
  let EXT = null;
  function openEx(l, src, e) {
    const r = S.ex[e.id] = S.ex[e.id] || { lv: 0, step: 0, tries: 0 }; save();
    clearInterval(EXT);
    const nens = (e.nen || []).map(id => GV.NEN_BY[id]).filter(Boolean);
    const lv = r.lv;
    const waitLeft = () => Math.max(0, Math.ceil(((r.t1 || 0) + S.set.wait * 1000 - Date.now()) / 1000));
    const stepsDone = e.buoc ? r.step >= e.buoc.length : true;
    const canAns = r.ok || (stepsDone && (r.tries >= 3 || r.ok)) || r.seen;
    let html = `<div class="ptop"><button class="x" id="bk">←</button><div style="flex:1"><span class="mini">${src === 'sgk' ? 'SGK' : 'VBT'} trang ${e.trang}${e.phan ? ' · ' + esc(e.phan) : ''}</span><b class="h3" style="display:block">Bài ${e.so}: ${esc(e.cue)}</b></div></div>
      <div class="hintbox">📗 Mở ${src === 'sgk' ? 'SGK' : 'Vở bài tập'} ${subjOf(l) === 'toan' ? 'Toán' : 'Tiếng Việt'} 4 tập ${l.tap}, <b>trang ${e.trang}</b>, tìm <b>bài ${e.so}</b>. Đọc đề 2 lần, làm vào vở trước nhé!</div>`;
    // Bậc 1
    html += `<div class="card stack"><div class="row between"><b class="h3">💡 Bậc 1 · Nhắc bài</b>${lv >= 1 ? '<span class="pill jade">Đã mở</span>' : ''}</div>`;
    if (lv >= 1) html += `${e.dang ? `<p style="font-weight:800">Dạng bài: ${esc(e.dang)}</p>` : ''}<div class="lines">${(e.nhac || []).map(x => `<p>${esc(x)}</p>`).join('')}</div>${nens.length ? `<div class="nenchips">${nens.map(n => `<span data-nen="${n.id}">${n.icon} Ôn lại: ${esc(n.ten)}</span>`).join('')}</div>` : ''}`;
    else html += `<button class="btn block ghost" id="l1">Mở gợi ý bậc 1</button>`;
    html += `</div>`;
    // Bậc 2
    if (e.buoc && e.buoc.length) {
      html += `<div class="card stack"><div class="row between"><b class="h3">🪜 Bậc 2 · Từng bước</b>${lv >= 2 ? `<span class="pill">${Math.min(r.step, e.buoc.length)}/${e.buoc.length}</span>` : ''}</div>`;
      if (lv < 1) html += `<p class="muted tiny">Mở bậc 1 trước nhé.</p>`;
      else if (lv < 2) html += waitLeft() > 0 ? `<p class="muted" style="font-weight:700" id="wt">⏳ Con thử nghĩ thêm <b>${waitLeft()}</b> giây nữa nhé…</p>` : `<button class="btn block ghost" id="l2">Mở các bước</button>`;
      else { html += `<ol class="steps" style="padding:0;margin:0">${e.buoc.slice(0, Math.max(1, r.step + 1)).map(x => `<li>${esc(x)}</li>`).join('')}</ol>`; if (r.step + 1 < e.buoc.length) html += `<button class="btn block jade sm" id="ns">Con làm xong bước này ✓</button>`; else if (r.step < e.buoc.length) html += `<button class="btn block jade sm" id="ns">Con làm xong hết các bước ✓</button>`; }
      html += `</div>`;
    }
    // Bậc 3
    if (e.kt && e.kt.length) {
      html += `<div class="card stack"><div class="row between"><b class="h3">🔍 Bậc 3 · Tự kiểm tra</b>${r.ok ? '<span class="pill jade">Đúng hết ✓</span>' : `<span class="pill">Lần thử ${r.tries}/3</span>`}</div>
        <p class="muted tiny">Nhập kết quả con đã làm trong vở. Rùa chỉ báo đúng hay chưa đúng, không nói đáp số.${e.auto ? ' Rùa kiểm tra được những phép tính dưới đây; các câu còn lại con nhờ ba mẹ xem.' : ''}</p>
        ${e.kt.map((k, i) => `<div class="field"><label>${esc(k.h)}</label>${k.opts ? `<select class="sel" data-kt="${i}"><option value="">— chọn —</option>${k.opts.map(o => `<option ${((r.vals || [])[i] === o) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>` : `<input class="input" data-kt="${i}" inputmode="${k.txt ? 'text' : 'decimal'}" autocomplete="off" value="${esc((r.vals || [])[i] || '')}">`}<span class="tiny" id="kr${i}"></span></div>`).join('')}
        ${r.ok ? '' : `<button class="btn block jade" id="chk">Kiểm tra</button>`}</div>`;
    } else if (e.soat) {
      html += `<div class="card stack"><b class="h3">🔍 Bậc 3 · Tự soát bài</b><p class="muted tiny">Đọc lại bài của con, đánh dấu ✓ từng ý.</p>${e.soat.map((x, i) => `<button class="check ${(r.soat || [])[i] ? 'on' : ''}" data-so="${i}"><span class="bx">${(r.soat || [])[i] ? '✓' : ''}</span><span>${esc(x)}</span></button>`).join('')}</div>`;
    }
    // Bậc 4
    const needPin = ansLocked();
    html += `<div class="card stack"><div class="row between"><b class="h3">${e.mauFree ? '📝 Bậc 4 · Cách trình bày' : '🔐 Bậc 4 · Đáp số & cách trình bày'}</b>${r.seen ? '<span class="pill gold">Đã xem</span>' : ''}</div>`;
    if (e.mauFree) html += `<p class="muted tiny">${esc(e.mauLabel || 'Cách trình bày')} (không cần PIN)</p><div class="ex text">${esc(e.mau)}</div>`;
    else if (r.seen || r.ok && r.showMau) html += `<div class="ex text">${esc(e.mau)}</div>${r.seen && !r.twinOk && e.sinh ? `<button class="btn block gold" id="tw">Làm bài sinh đôi 👯</button>` : ''}`;
    else if (r.ok) html += `<p class="muted" style="font-weight:700">Con đã tự làm đúng! 🎉 Muốn so cách trình bày với Rùa không?</p><button class="btn block ghost" id="l4">Xem cách trình bày mẫu</button>`;
    else if (!canAns && S.set.lock !== 'chat') html += `<p class="muted tiny">Đi hết các bước và tự kiểm tra 3 lần thì mới mở được nhé.</p>`;
    else html += `<p class="muted tiny">${needPin ? '🔒 Cần ba mẹ nhập mã PIN để mở.' : S.set.lock === 'gio' ? 'Đã đến giờ ba mẹ cho phép xem.' : ''}</p><button class="btn block ghost" id="l4">${needPin ? '👪 Ba mẹ mở đáp số' : 'Mở đáp số'}</button>`;
    html += `</div>`;
    $app.innerHTML = html;
    on('#bk', 'click', () => { clearInterval(EXT); openExList(l, src); });
    on('#l1', 'click', () => { r.lv = 1; r.t1 = Date.now(); save(); openEx(l, src, e); });
    on('#l2', 'click', () => { r.lv = 2; r.step = 0; save(); openEx(l, src, e); });
    on('#ns', 'click', () => { r.step++; save(); openEx(l, src, e); });
    on('[data-nen]', 'click', (ev, b) => startNenLesson(b.dataset.nen));
    on('[data-so]', 'click', (ev, b) => { r.soat = r.soat || []; r.soat[+b.dataset.so] = !r.soat[+b.dataset.so]; if (e.soat.every((x, i) => r.soat[i])) { r.ok = true; markEx(l, src); } save(); openEx(l, src, e); });
    if (document.getElementById('wt')) EXT = setInterval(() => { const w = waitLeft(); const el = document.getElementById('wt'); if (!el) { clearInterval(EXT); return; } if (w <= 0) { clearInterval(EXT); openEx(l, src, e); } else el.querySelector('b').textContent = w; }, 1000);
    on('#chk', 'click', () => {
      const vals = e.kt.map((k, i) => (document.querySelector(`[data-kt="${i}"]`) || {}).value || ''); r.vals = vals;
      if (vals.some(v => !String(v).trim())) { toast('Con điền đủ các ô nhé.'); return; }
      r.tries++; let all = true;
      e.kt.forEach((k, i) => { const ok = matchAns(vals[i], k.a); all = all && ok; const el = document.getElementById('kr' + i); el.textContent = ok ? '✓ Đúng rồi' : '✗ Chưa đúng' + (k.loi ? ' — ' + k.loi : ', con xem lại nhé'); el.style.color = ok ? 'var(--jade)' : 'var(--wrong)'; });
      if (all) { r.ok = true; if (r.tries === 1 && r.lv === 0) r.gold = true; markEx(l, src); speak('Đúng hết rồi. Giỏi quá!'); toast(r.gold ? 'Tự làm đúng không cần gợi ý — thêm ⭐ vàng!' : 'Đúng hết rồi! 🎉'); }
      else speak('Có chỗ chưa đúng, con xem lại nhé.');
      save(); setTimeout(() => openEx(l, src, e), all ? 900 : 1600);
    });
    on('#l4', 'click', async () => {
      if (r.ok) { r.showMau = true; save(); openEx(l, src, e); return; }
      if (ansLocked() && !(await askPin('Mở đáp số bài ' + e.so + ' trang ' + e.trang + '. Sau khi xem, con sẽ làm một bài sinh đôi.'))) return;
      r.seen = true; save(); openEx(l, src, e);
    });
    on('#tw', 'click', () => startTwin([e.id]));
  }
  function matchAns(v, a) {
    const n = x => norm(String(x)).replace(/[\s.,;()]/g, '').replace(/[−–]/g, '-').replace(/×/g, 'x');
    return (Array.isArray(a) ? a : [a]).some(x => n(x) === n(v));
  }
  function markEx(l, src) {
    const all = ['sgk', 'vbt'].flatMap(k => EX(l, k)); const okN = all.filter(e => S.ex[e.id] && S.ex[e.id].ok).length;
    if (okN === all.length && all.length) { const d = S.done[l.id] || { stars: 0 }; S.done[l.id] = { stars: Math.max(d.stars, 2), at: today() }; }
    logDay(2); save();
  }
  const exById = id => { const l = lessonById(id.split('|')[0]); if (!l) return null; for (const s of ['sgk', 'vbt']) { const f = EX(l, s).find(e => e.id === id); if (f) return f; } return null; };
  function twinQ(e) { const g = GV.TOAN.G[e.sinh]; if (g) return g(); if (GV.NEN_BY[e.sinh]) return GV.askNen(e.sinh); const kt = GV.TV.KT[e.sinh]; if (kt) return GV.LIB.fromBank(pick(kt.bank)); return null; }
  function startTwin(ids) {
    const steps = []; ids.forEach(id => { const e = exById(id); if (!e) return; const q = twinQ(e); if (q) steps.push(Object.assign(q, { k: 'q', stage: '👯 Bài sinh đôi của bài ' + e.so + ' (trang ' + e.trang + ')', exid: id })); });
    if (!steps.length) { ids.forEach(id => { if (S.ex[id]) S.ex[id].twinOk = true; }); save(); toast('Đã ghi nhận!'); render(); return; }
    startPlayer({ steps, doneTitle: 'Bài sinh đôi xong!', noStars: true, onDone: () => { ids.forEach(id => { if (S.ex[id]) { S.ex[id].twinOk = true; S.ex[id].again = addDays(today(), 3); } }); save(); } });
  }
  const startTwinReview = ids => startTwin(ids.slice(0, 5));

  /* ================= GỐC (kho kiến thức lớp 1-3) ================= */
  function renderGoc() {
    const F = filter.goc; const list = GV.NEN.filter(n => n.mon === F.mon);
    $app.innerHTML = `${topbar()}<div class="say"><div class="mascot-ic">🌱</div><div class="bubble">Đây là kho kiến thức lớp 1, 2, 3. Chỗ nào con quên, vào đây ôn lại nhé — không bị tính điểm đâu!</div></div>
      <div class="chips">${[['toan', '🔢 Toán'], ['tv', '📖 Tiếng Việt']].map(m => `<button class="chip ${F.mon === m[0] ? 'on' : ''}" data-m="${m[0]}" style="--c:var(--jade)">${m[1]}</button>`).join('')}</div>
      ${[1, 2, 3].map(lop => { const ls = list.filter(n => n.lop === lop); return ls.length ? `<div class="eyebrow">Lớp ${lop}</div>${ls.map(n => { const r = S.nen[n.id]; const b = r ? r.box : 0; return `<button class="lessonrow nenrow" data-n="${n.id}"><span class="ic">${n.icon}</span><span class="tx"><b>${esc(n.ten)}</b><span class="lv">${[1, 2, 3, 4, 5, 6].map(k => `<i class="${k <= b ? 'on' : ''}"></i>`).join('')}</span></span><span>›</span></button>`; }).join('')}` : ''; }).join('')}`;
    on('[data-m]', 'click', (e, b) => { F.mon = b.dataset.m; renderGoc(); });
    on('[data-n]', 'click', (e, b) => startNenLesson(b.dataset.n));
  }

  /* ================= BA MẸ ================= */
  let ptab = 'tong';
  async function renderParent() {
    if (F.pin && !parentOpen()) {
      $app.innerHTML = `${topbar()}<div class="hero"><div class="mascot-ic lg">👪</div><h1 class="h2">Khu vực ba mẹ</h1><p class="muted" style="font-weight:700">Xem tiến độ, mở khóa bài, cài đặt đáp số.</p><button class="btn jade" id="op">Nhập mã PIN</button></div>`;
      on('#op', 'click', async () => { if (await askPin('Vào khu vực ba mẹ.')) renderParent(); });
      return;
    }
    const days = []; for (let i = 6; i >= 0; i--) { const d = addDays(today(), -i); days.push([d, S.days[d] || 0]); } const mx = Math.max(10, ...days.map(x => x[1]));
    const dn = s => LIST[s].filter(l => S.done[l.id]).length;
    const exs = Object.entries(S.ex); const seenN = exs.filter(([, r]) => r.seen).length, okN = exs.filter(([, r]) => r.ok).length, goldN = exs.filter(([, r]) => r.gold).length;
    const weakNen = Object.entries(S.nen).filter(([, r]) => r.n >= 2 && r.box <= 1).map(([id]) => GV.NEN_BY[id]).filter(Boolean);
    let body = '';
    const grp = F.kids.length > 1 ? `<div class="card"><b class="h3">👨‍👩‍👧‍👦 Cả nhà / cả nhóm</b><div class="tbl"><div class="tr th"><span>Bạn</span><span>Toán</span><span>TV</span><span>🔥</span><span>Gần nhất</span></div>${F.kids.map(k => { const t = kidStat(k.id); return `<div class="tr"><span>${esc(k.ava)} ${esc(k.name)}</span><span>${t.t}</span><span>${t.v}</span><span>${t.streak}</span><span>${t.last ? t.last.slice(8) + '/' + t.last.slice(5, 7) : '—'}</span></div>`; }).join('')}</div></div>` : '';
    if (ptab === 'tong') body = grp + `<div class="card kid"><div class="row"><div class="ava">${esc(S.ava)}</div><div style="flex:1"><b class="h3">${esc(S.name)}</b><p class="muted tiny">🔥 ${S.streak} ngày liên tiếp · ⭐ ${totalStars()}</p></div></div>
        <div class="kv"><div><b>${dn('toan')}/${TL.length}</b><span>bài Toán</span></div><div><b>${dn('tv')}/${VL.length}</b><span>bài Tiếng Việt</span></div><div><b>${Object.values(S.nen).filter(r => r.box >= 3).length}/${GV.NEN.length}</b><span>gốc đã vững</span></div></div>
        <div class="kv"><div><b>${okN}</b><span>bài SGK/VBT tự làm đúng</span></div><div><b>${goldN}</b><span>đúng không cần gợi ý</span></div><div><b>${seenN}</b><span>lần mở đáp số</span></div></div>
        <div><div class="eyebrow">Số phút học 7 ngày qua</div><div class="bars">${days.map(([d, m]) => `<div class="b ${d === today() ? 'today' : ''}"><i style="height:${Math.round(m / mx * 100)}%"></i><span>${d.slice(8)}</span></div>`).join('')}</div></div></div>
        ${weakNen.length ? `<div class="card"><b class="h3">🌱 Gốc con còn yếu</b><p class="muted tiny">Ba mẹ cho con ôn thêm trong tab 🌱 Gốc.</p><div class="nenchips" style="margin-top:8px">${weakNen.map(n => `<span>${n.icon} ${esc(n.ten)}</span>`).join('')}</div></div>` : ''}
        <div class="card"><b class="h3">📒 Câu con hay sai gần đây</b>${S.wrong.length ? S.wrong.slice(0, 12).map(w => `<div class="wrongitem">${esc(w.q)}<small>Đáp án: ${esc(w.a)} · ${esc(w.at)}</small></div>`).join('') : '<p class="muted tiny">Chưa có — tuyệt vời!</p>'}</div>`;
    if (ptab === 'mo') body = ['toan', 'tv'].map(s => `<div class="card stack"><b class="h3">${s === 'toan' ? '🔢 Toán 4' : '📖 Tiếng Việt 4'}</b><p class="muted tiny">Hiện mở đến: <b>${esc(lessonName(LIST[s][S.unlock[s] || 0]))}</b></p>
        <div class="row"><select class="sel" id="u-${s}">${LIST[s].map((l, i) => `<option value="${i}" ${i === (S.unlock[s] || 0) ? 'selected' : ''}>${esc(lessonName(l))}</option>`).join('')}</select><button class="btn sm jade" data-u="${s}">Mở đến bài này</button></div></div>`).join('')
        + `<div class="card row between"><div><b class="h3">Mở tất cả các bài</b><p class="muted tiny">Con chọn bài nào cũng được.</p></div><button class="switch ${S.openAll ? 'on' : ''}" id="oa" aria-label="Mở tất cả"></button></div>
        <button class="btn block ghost" id="rl">Khóa lại theo tiến độ của con</button>`;
    if (ptab === 'dap') body = `<div class="card stack"><b class="h3">🔐 Mức khóa đáp số (Bậc 4)</b>
        ${[['chat', 'Chặt (khuyên dùng)', 'Chỉ mở khi ba mẹ nhập PIN.'], ['vua', 'Vừa', 'Tự mở khi con đã đi hết các bước và tự kiểm tra 3 lần.'], ['gio', 'Theo giờ', 'Tự mở sau giờ ba mẹ chọn, để ba mẹ có mặt cùng con.']].map(m => `<button class="check ${S.set.lock === m[0] ? 'on' : ''}" data-lk="${m[0]}"><span class="bx">${S.set.lock === m[0] ? '✓' : ''}</span><span><b>${m[1]}</b><br><span class="tiny muted">${m[2]}</span></span></button>`).join('')}
        ${S.set.lock === 'gio' ? `<div class="row"><span style="font-weight:800">Mở sau</span><select class="sel" id="hr">${[16, 17, 18, 19, 20, 21].map(h => `<option ${S.set.hour === h ? 'selected' : ''} value="${h}">${h} giờ</option>`).join('')}</select></div>` : ''}
        <div class="row between"><span style="font-weight:800">Thời gian chờ trước bậc 2</span><select class="sel" id="wt" style="flex:none;width:130px">${[0, 30, 60, 120].map(w => `<option value="${w}" ${S.set.wait === w ? 'selected' : ''}>${w ? w + ' giây' : 'Không chờ'}</option>`).join('')}</select></div></div>
        <div class="card"><b class="h3">📋 Đáp án để ba mẹ chấm vở</b><p class="muted tiny">Chọn bài để xem toàn bộ đáp số và cách trình bày.</p><div class="row" style="margin-top:8px"><select class="sel" id="da">${TL.concat(VL).filter(l => EX(l, 'sgk').concat(EX(l, 'vbt')).some(e => !e.mauFree)).map(l => `<option value="${l.id}">${esc((subjOf(l) === 'toan' ? 'Toán · ' : 'TV · ') + lessonName(l))}</option>`).join('')}</select><button class="btn sm jade" id="dv">Xem</button></div><div id="dout"></div></div>`;
    if (ptab === 'cai') body = `<div class="card stack"><b class="h3">Cài đặt</b>
        <div class="row between"><span style="font-weight:800">Đọc to câu hỏi</span><button class="switch ${S.set.tts ? 'on' : ''}" id="tts"></button></div>
        <div class="row between"><span style="font-weight:800">Số câu "Thử sức" mỗi bài</span><select class="sel" id="qn" style="flex:none;width:110px">${[3, 5, 8].map(n => `<option ${S.set.qn === n ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <div class="field"><label>Tên của con</label><input class="input" id="nm" value="${esc(S.name)}"></div>
        <button class="btn sm ghost" id="pinc">Đổi mã PIN (chung cho cả nhà)</button></div>
        <div class="card stack"><b class="h3">👨‍👩‍👧‍👦 Các hồ sơ (${F.kids.length})</b><p class="muted tiny">Mỗi con / mỗi học sinh một hồ sơ, tiến độ riêng.</p>
        ${F.kids.map(k => `<div class="row between kidrow"><span><span class="ava sm" style="display:inline-grid">${esc(k.ava)}</span> <b>${esc(k.name)}</b>${k.id === F.cur ? ' <span class="pill jade">đang dùng</span>' : ''}</span><button class="btn sm ghost" data-del="${k.id}" style="color:var(--wrong)">Xóa</button></div>`).join('')}
        <button class="btn sm jade" id="addk">＋ Thêm bạn nhỏ</button></div>
        <div class="card stack"><b class="h3">Sao lưu</b><p class="muted tiny">Dữ liệu chỉ lưu trong trình duyệt của máy này. Nên tải file sao lưu định kỳ.</p>
        <p class="muted tiny">File sao lưu gồm tất cả các hồ sơ.</p><div class="row wrap"><button class="btn sm ghost" id="bk1">⬇️ Tải file sao lưu</button><label class="btn sm ghost">⬆️ Khôi phục<input type="file" id="bk2" accept=".json" hidden></label></div>
        <button class="btn sm ghost" id="rs" style="color:var(--wrong)">Xóa toàn bộ dữ liệu (tất cả các con)</button></div>`;
    if (ptab === 'hd') body = `<div class="card tipcard"><b class="h3">💛 Đồng hành cùng con "mất gốc"</b>
        <p>1. <b>Ngắn mà đều:</b> 10–15 phút mỗi ngày tốt hơn 2 tiếng cuối tuần. Đừng ép con làm thêm khi con đã mệt.</p>
        <p>2. <b>Về gốc trước:</b> mỗi bài đều bắt đầu bằng "Nhớ lại gốc". Nếu con vẫn sai, ba mẹ cho con ôn mục đó trong tab 🌱 Gốc vài ngày.</p>
        <p>3. <b>Khen nỗ lực, không khen "thông minh":</b> "Con đã kiên nhẫn làm lại, giỏi quá!"</p>
        <p>4. <b>Không đưa đáp số ngay:</b> hỏi con "Đề cho gì? Hỏi gì?" trước khi mở gợi ý. Khi mở đáp số, cùng con xem lại bước sai.</p>
        <p>5. <b>Học kèm sách giấy:</b> con đọc đề trong SGK, VBT và viết vào vở; ứng dụng chỉ là "người gợi ý".</p>
        <p>6. <b>Nhìn báo cáo:</b> mục "Gốc con còn yếu" cho biết con hổng kiến thức nào từ lớp dưới.</p></div>
        <p class="tiny muted">Bài học bám theo bộ sách Toán 4, Tiếng Việt 4 — Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam). Ứng dụng không chép nội dung sách; con cần SGK, VBT giấy để làm bài. Ứng dụng độc lập, không phải sản phẩm của NXB.</p>`;
    $app.innerHTML = `${topbar()}<div class="row between"><h1 class="h2">👪 Khu vực ba mẹ</h1><button class="btn sm ghost" id="lk">🔒 Khóa</button></div>
      <div class="chips gradebar">${[['tong', '📊 Tổng quan'], ['mo', '🔓 Mở bài'], ['dap', '🔐 Đáp số'], ['cai', '⚙️ Cài đặt'], ['hd', '💛 Hướng dẫn']].map(t => `<button class="chip ${ptab === t[0] ? 'on' : ''}" data-pt="${t[0]}" style="--c:var(--jade)">${t[1]}</button>`).join('')}</div>${body}`;
    on('#lk', 'click', () => { parentUntil = 0; go({ tab: 'home' }); });
    on('[data-pt]', 'click', (e, b) => { ptab = b.dataset.pt; renderParent(); });
    on('[data-u]', 'click', (e, b) => { const s = b.dataset.u; S.unlock[s] = +document.getElementById('u-' + s).value; save(); toast('Đã mở đến ' + lessonName(LIST[s][S.unlock[s]])); renderParent(); });
    on('#oa', 'click', () => { S.openAll = !S.openAll; save(); renderParent(); });
    on('#rl', 'click', () => { if (confirm('Khóa lại các bài ba mẹ đã mở thủ công?')) { S.unlock = { toan: 0, tv: 0 }; S.openAll = false; save(); renderParent(); } });
    on('[data-lk]', 'click', (e, b) => { S.set.lock = b.dataset.lk; save(); renderParent(); });
    on('#hr', 'change', (e, el) => { S.set.hour = +el.value; save(); });
    on('#wt', 'change', (e, el) => { S.set.wait = +el.value; save(); });
    on('#dv', 'click', () => { const id = document.getElementById('da').value; const L_ = lessonById(id); const bt = { sgk: EX(L_, 'sgk').filter(e => !e.mauFree), vbt: EX(L_, 'vbt').filter(e => !e.mauFree) }; document.getElementById('dout').innerHTML = ['sgk', 'vbt'].map(s => (bt[s] || []).length ? `<div class="eyebrow" style="margin-top:12px">${s.toUpperCase()}</div>` + bt[s].map(e => `<div class="wrongitem"><b>Trang ${e.trang} · Bài ${e.so}</b> — ${esc(e.cue)}<div class="ex text" style="margin-top:6px">${esc(e.mau)}</div></div>`).join('') : '').join(''); });
    on('#tts', 'click', () => { S.set.tts = !S.set.tts; save(); renderParent(); });
    on('#qn', 'change', (e, el) => { S.set.qn = +el.value; save(); });
    on('#nm', 'change', (e, el) => { S.name = el.value.trim() || S.name; save(); });
    on('#pinc', 'click', () => { const a = prompt('Nhập mã PIN mới (4 số):'); if (a && /^\d{4}$/.test(a)) { F.pin = a; saveF(); save(); toast('Đã đổi mã PIN'); } else if (a) toast('Mã PIN phải gồm 4 chữ số.'); });
    on('#addk', 'click', () => { logout(); ob = { on: true, step: 0, name: '', ava: '🐢', pin1: '' }; parentUntil = Date.now() + 60000; renderOnboard(); });
    on('[data-del]', 'click', (e, b) => { const k = F.kids.find(x => x.id === b.dataset.del); if (!k || !confirm('Xóa hồ sơ và toàn bộ tiến độ của ' + k.name + '? Không hoàn tác được.')) return; localStorage.removeItem(KK(k.id)); F.kids = F.kids.filter(x => x !== k); if (F.cur === k.id) { saveF(); logout(); return; } saveF(); toast('Đã xóa hồ sơ ' + k.name); renderParent(); });
    on('#bk1', 'click', () => { save(); const all = { v: 2, fam: F, kids: {} }; F.kids.forEach(k => { all.kids[k.id] = ld(KK(k.id)); }); const b = new Blob([JSON.stringify(all)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'gocvung4-' + today() + '.json'; a.click(); });
    on('#bk2', 'change', (e, el) => { const f = el.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (!o.v) throw 0;
      if (o.fam && o.kids) { if (!confirm('Khôi phục sẽ thay toàn bộ hồ sơ hiện có bằng dữ liệu trong file. Tiếp tục?')) return; F.kids.forEach(k => localStorage.removeItem(KK(k.id))); F = Object.assign({ v: 2, pin: null, kids: [], cur: null }, o.fam); Object.entries(o.kids).forEach(([id, d]) => d && st(KK(id), d)); F.cur = null; saveF(); toast('Đã khôi phục ' + F.kids.length + ' hồ sơ!'); logout(); }
      else { save(); const id = newId(); F.kids.push({ id, name: o.name || 'Con', ava: o.ava || '🐢' }); st(KK(id), Object.assign(o, { onboard: true })); saveF(); toast('Đã thêm hồ sơ ' + (o.name || 'Con') + ' từ file.'); renderParent(); } } catch (x) { toast('File không hợp lệ.'); } }); });
    on('#rs', 'click', () => { if (confirm('Xóa toàn bộ hồ sơ và tiến độ của TẤT CẢ các con? Không hoàn tác được.')) { F.kids.forEach(k => localStorage.removeItem(KK(k.id))); localStorage.removeItem(FKEY); localStorage.removeItem(KEY); location.reload(); } });
  }

  /* ================= KHỞI ĐỘNG ================= */
  render();
  /* Cập nhật ngay: luôn hỏi bản mới khi mở app / quay lại app; có bản mới thì tự tải lại (đợi con làm xong bài đang dở). */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const hadCtl = !!navigator.serviceWorker.controller; let reloaded = false;
    const doReload = () => { if (reloaded) return; if (P) { window.__gvReload = true; return; } reloaded = true; location.reload(); };
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtl) doReload(); });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      const chk = () => reg.update().catch(() => { });
      chk(); setInterval(chk, 30 * 60 * 1000);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') chk(); });
    }).catch(() => { });
  }
})();
