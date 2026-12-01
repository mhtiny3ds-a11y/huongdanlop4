/* Gốc Vững 4 — HƯỚNG DẪN SOẠN TAY TOÁN HỌC KÌ 1 (SGK + VBT), dạng gọn.
   Mỗi bài tập: [trang, phần, số bài, vài chữ nhận ra đề, dạng (k), kiểm tra [[nhãn, đáp án, (lựa chọn)]], đáp số & trình bày].
   Gợi ý bậc 1–2 lấy theo dạng bài (k): dattinh, tinhnham, bieuthuc, thuantien, sosanh, chon, giaitoan, so, ve. Đáp số do Gốc Vững tự giải. */
(function (W) {
  'use strict';
  const H = {};
  const ABCD = ['A', 'B', 'C', 'D'], SS = ['>', '<', '='], DS = ['Đ', 'S'];
  function add(lid, src, rows) {
    H[lid] = H[lid] || {}; H[lid][src] = H[lid][src] || [];
    rows.forEach(r => { const [trang, phan, so, cue, k, kt, mau] = r;
      H[lid][src].push({ id: `${lid}|${src}|${trang}|${phan}|${so}`, trang, phan, so, cue, k, kt: kt && kt.length ? kt.map(x => ({ h: x[0], a: x[1], opts: x[2] })) : undefined, mau }); });
  }
  W.GV = Object.assign(W.GV || {}, { BT_HK1: H, HK1_ADD: add, HK1_C: { ABCD, SS, DS } });
})(window);

/* ===================== VBT BÀI 3–6 ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, SS, DS } = GV.HK1_C;
  const CL = ['Số chẵn', 'Số lẻ'];
  A('T3', 'vbt', [
    [12, 'Tiết 1', 1, 'Khoanh màu số chẵn, số lẻ', 'so', [['Có mấy số chẵn?', '5'], ['6 565 là', 'Số lẻ', CL], ['1 134 là', 'Số chẵn', CL]], 'Số chẵn (màu đỏ): 3 150; 5 108; 6 496; 872; 1 134.\nSố lẻ (màu xanh): 129; 371; 943; 6 565; 207.'],
    [12, 'Tiết 1', 2, 'Số chẵn, số lẻ trên tia số 10 → 22', 'so', [['Có mấy số chẵn?', '7'], ['Có mấy số lẻ?', '6']], 'Các số chẵn: 10; 12; 14; 16; 18; 20; 22.\nCác số lẻ: 11; 13; 15; 17; 19; 21.'],
    [12, 'Tiết 1', 3, 'Từ 110 đến 131 có … số chẵn, … số lẻ', 'so', [['Số chẵn', '11'], ['Số lẻ', '11']], 'Từ 110 đến 131 có 11 số chẵn (110, 112, …, 130) và 11 số lẻ (111, 113, …, 131).'],
    [12, 'Tiết 1', 4, 'Việt đếm cách đều 5 từ 0 đến 100', 'giaitoan', [['Số chẵn đếm được', '11'], ['Số lẻ đếm được', '10']], 'Việt đếm: 0; 5; 10; 15; …; 95; 100.\nSố chẵn (tận cùng 0): 0; 10; 20; …; 100 → 11 số.\nSố lẻ (tận cùng 5): 5; 15; …; 95 → 10 số.\nVậy Việt đếm được 11 số chẵn và 10 số lẻ.'],
    [12, 'Tiết 2', 1, 'Số nhà dãy chẵn, dãy lẻ', 'so', [['a) Ba số còn thiếu', ['124,126,128']], ['b) Ba số còn thiếu', ['125,127,129']]], 'a) 120; 122; 124; 126; 128; 130\nb) 121; 123; 125; 127; 129; 131'],
    [13, 'Tiết 2', 2, 'Con ong bay đến bông hoa nào', 'so', [['a) Toàn số chẵn', 'D', ABCD], ['b) Toàn số lẻ', 'A', ABCD], ['c) Chẵn rồi lẻ', 'C', ABCD], ['d) Lẻ rồi chẵn', 'B', ABCD]], 'a) 4 210 → 1 954: hoa D\nb) 2 107 → 361: hoa A\nc) 4 210 → 1 965: hoa C\nd) 2 107 → 6 408: hoa B'],
    [13, 'Tiết 2', 3, 'Hai số chẵn (lẻ) liên tiếp hơn kém nhau…', 'so', [['a) Hơn kém nhau mấy đơn vị?', '2'], ['b) Sau 112 là (hai số)', ['114,116']], ['b) Sau 261 là (hai số)', ['263,265']]], 'a) 2 đơn vị; 2 đơn vị.\nb) 112; 114; 116 — 261; 263; 265.\n(Ô "hoặc" con tự chọn một số chẵn/lẻ khác rồi viết tiếp, ví dụ 200; 202; 204.)'],
    [13, 'Tiết 2', 4, 'Thẻ số 9, 3, 0: số chẵn, số lẻ có ba chữ số', 'so', [['Có mấy số lẻ?', '2'], ['Có mấy số chẵn?', '2']], 'Số lẻ có ba chữ số: 903; 309.\nSố chẵn có ba chữ số: 930; 390.\n(Chữ số 0 không đứng đầu.)'],
  ]);
  A('T4', 'vbt', [
    [14, 'Tiết 1', 1, 'Tính giá trị của biểu thức (với a, b)', 'bieuthuc', [['a) 20 × (a + 6) với a = 3', '180'], ['b) 120 − 72 : b với b = 6', '108', undefined]], 'a) 20 × (a + 6) = 20 × (3 + 6) = 20 × 9 = 180\nb) 120 − 72 : b = 120 − 72 : 6 = 120 − 12 = 108'],
    [14, 'Tiết 1', 2, 'Chu vi hình vuông P = a × 4', 'bieuthuc', [['a = 6 m → P (m)', '24'], ['a = 7 dm → P (dm)', '28']], 'P = 6 × 4 = 24 (m)\nP = 7 × 4 = 28 (dm)'],
    [14, 'Tiết 1', 3, 'Nối giá trị 35 + 5 × a; chọn a lớn nhất', 'bieuthuc', [['a = 1', '40'], ['a = 3', '50'], ['a = 8', '75'], ['a = 4', '55'], ['b) Lớn nhất khi', 'C', ABCD]], 'a = 1: 40; a = 3: 50; a = 8: 75; a = 4: 55.\nb) C (a = 8).'],
    [15, 'Tiết 2', 1, 'Chu vi mảnh đất hình chữ nhật (bảng)', 'bieuthuc', [['Dài 16, rộng 9', '50'], ['Dài 42, rộng 29', '142'], ['Dài 75, rộng 50', '250']], '(16 + 9) × 2 = 50 (m)\n(42 + 29) × 2 = 142 (m)\n(75 + 50) × 2 = 250 (m)'],
    [15, 'Tiết 2', 2, 'a + b : 2 và (a + b) × 2', 'bieuthuc', [['a)', '42', undefined], ['b)', '140']], 'a) a + b : 2 = 34 + 16 : 2 = 34 + 8 = 42\nb) (a + b) × 2 = (28 + 42) × 2 = 70 × 2 = 140'],
    [15, 'Tiết 2', 3, 'Quãng đường ABCD, CD gấp 2 lần AB', 'giaitoan', [['Độ dài CD (km)', '10'], ['Quãng đường ABCD (km)', '23']], 'Bài giải\nĐộ dài đoạn CD là:\n5 × 2 = 10 (km)\nĐộ dài quãng đường ABCD là:\n5 + 8 + 10 = 23 (km)\nĐáp số: 23 km.'],
    [15, 'Tiết 2', 4, '12 : (3 − m) bé nhất khi…', 'chon', [['Đáp án', 'C', ['A', 'B', 'C']]], 'm = 2: 12 : 1 = 12; m = 1: 12 : 2 = 6; m = 0: 12 : 3 = 4.\nBé nhất khi m = 0 → C.'],
    [16, 'Tiết 3', 1, 'Chu vi tam giác P = a + b + c', 'bieuthuc', [['a) (cm)', '218'], ['b) (dm)', '183']], 'a) P = 62 + 75 + 81 = 218 (cm)\nb) P = 50 + 61 + 72 = 183 (dm)'],
    [16, 'Tiết 3', 2, 'Đ, S? (A), (B), (C), (D) với m, n, p', 'bieuthuc', [['a) (A) = (B)', 'S', DS], ['b) (A) = (C)', 'S', DS], ['c) (A) = (D)', 'Đ', DS], ['d) (B) = (C)', 'Đ', DS]], 'Đề không cho số → thử với m = 9, n = 6, p = 4 (như SGK): (A) = 7, (B) = 18, (C) = 18, (D) = 7.\nm − (n − p) luôn bằng m − n + p; m × (n − p) luôn bằng m × n − m × p.\na) S  b) S  c) Đ  d) Đ'],
    [16, 'Tiết 3', 3, 'Nối biểu thức với quả bưởi', 'bieuthuc', [['a + b (a = 8, b = 6)', '14'], ['(m − 3) × 9 (m = 8)', '45'], ['a × 2 + b × 2 (a = 7, b = 3)', '20'], ['a × 4 (a = 7)', '28'], ['a × a (a = 5)', '25'], ['a + b + c (15; 6; 7)', '28']], 'a + b = 14; (m − 3) × 9 = 45; a × 2 + b × 2 = 20;\na × 4 = 28; a × a = 25; a + b + c = 28.'],
  ]);
  A('T5', 'vbt', [
    [17, 'Tiết 1', 1, 'Mai mua hoa hồng và hoa cúc', 'giaitoan', [['Tiền hoa hồng', '54000'], ['Tiền hoa cúc', '60000'], ['Tất cả (đồng)', '114000']], 'Bài giải\nSố tiền mua 9 bông hoa hồng là:\n6 000 × 9 = 54 000 (đồng)\nSố tiền mua 2 bó hoa cúc là:\n30 000 × 2 = 60 000 (đồng)\nMai phải trả cô bán hàng tất cả số tiền là:\n54 000 + 60 000 = 114 000 (đồng)\nĐáp số: 114 000 đồng.'],
    [17, 'Tiết 1', 2, 'Hộp bánh nướng và hộp bánh dẻo', 'giaitoan', [['Số hộp bánh nướng', '12'], ['Số hộp bánh dẻo', '14'], ['Loại nhiều hơn', 'Bánh dẻo', ['Bánh nướng', 'Bánh dẻo']], ['Nhiều hơn mấy hộp?', '2']], 'Bài giải\nSố hộp bánh nướng là:\n48 : 4 = 12 (hộp)\nSố hộp bánh dẻo là:\n28 : 2 = 14 (hộp)\nVì 14 > 12 nên số hộp bánh dẻo nhiều hơn và nhiều hơn:\n14 − 12 = 2 (hộp)\nĐáp số: Số hộp bánh dẻo nhiều hơn 2 hộp.'],
    [17, 'Tiết 1', 3, 'Chu vi tam giác ABC (AB = 15 cm)', 'giaitoan', [['Cạnh AC (cm)', '30'], ['Cạnh BC (cm)', '25'], ['Chu vi (cm)', '70']], 'Bài giải\nĐộ dài cạnh AC là:\n15 × 2 = 30 (cm)\nĐộ dài cạnh BC là:\n15 + 10 = 25 (cm)\nChu vi hình tam giác ABC là:\n15 + 30 + 25 = 70 (cm)\nĐáp số: 70 cm.'],
    [18, 'Tiết 2', 1, 'Ba đàn vịt', 'giaitoan', [['Đàn thứ hai', '1900'], ['Đàn thứ ba', '1600'], ['Cả ba đàn', '5000']], 'Bài giải\nĐàn vịt thứ hai có số con là:\n1 500 + 400 = 1 900 (con)\nĐàn vịt thứ ba có số con là:\n1 900 − 300 = 1 600 (con)\nCả ba đàn vịt có số con là:\n1 500 + 1 900 + 1 600 = 5 000 (con)\nĐáp số: 5 000 con vịt.'],
    [18, 'Tiết 2', 2, 'Cửa hàng bán vải hoa 3 lần', 'giaitoan', [['Lần thứ hai (m)', '150'], ['Hai lần đầu (m)', '225'], ['Lần thứ ba (m)', '125']], 'Bài giải\nLần thứ hai bán được số mét vải hoa là:\n75 × 2 = 150 (m)\nHai lần đầu bán được số mét vải hoa là:\n75 + 150 = 225 (m)\nLần thứ ba cửa hàng bán được số mét vải hoa là:\n350 − 225 = 125 (m)\nĐáp số: 125 m vải hoa.'],
    [18, 'Tiết 2', 3, 'Đặt đề toán: ngỗng, vịt, gà', 'giaitoan', [['Số vịt', '36'], ['Số gà', '51'], ['Tất cả (con)', '105']], 'Nhìn sơ đồ: vịt gấp đôi ngỗng; gà nhiều hơn vịt 15 con.\nĐề: Nhà bác Hà nuôi 18 con ngỗng, số vịt gấp đôi số ngỗng, số gà nhiều hơn số vịt 15 con. Hỏi nhà bác nuôi tất cả bao nhiêu con?\nBài giải\nSố con vịt là: 18 × 2 = 36 (con)\nSố con gà là: 36 + 15 = 51 (con)\nTất cả có: 18 + 36 + 51 = 105 (con)\nĐáp số: 105 con.'],
    [19, 'Tiết 2', 4, 'Tóm tắt rồi giải: máy tính ngày Chủ nhật', 'giaitoan', [['Thứ Bảy (máy)', '17'], ['Chủ nhật (máy)', '27']], 'Tóm tắt:\nThứ Sáu: 12 máy\nThứ Bảy: nhiều hơn thứ Sáu 5 máy\nChủ nhật: nhiều hơn thứ Bảy 10 máy\nChủ nhật: … máy?\nBài giải\nNgày thứ Bảy bán được số máy tính là:\n12 + 5 = 17 (máy tính)\nNgày Chủ nhật bán được số máy tính là:\n17 + 10 = 27 (máy tính)\nĐáp số: 27 máy tính.'],
  ]);
  A('T6', 'vbt', [
    [20, 'Tiết 1', 1, 'Số chẵn, số lẻ, sắp xếp, làm tròn', 'so', [['a) Số chẵn là', '63968'], ['b) Số đứng đầu (lớn nhất)', '65607'], ['c) Làm tròn số bé nhất đến hàng trăm', '56900'], ['d) Làm tròn số lớn nhất đến hàng nghìn', '66000']], 'a) Số chẵn: 63 968. Số lẻ: 57 379; 56 949; 65 607.\nb) 65 607; 63 968; 57 379; 56 949.\nc) 56 949 → 56 900.\nd) 65 607 → 66 000.'],
    [20, 'Tiết 1', 2, 'Đặt tính rồi tính', 'dattinh', [['53 746 − 6 352', '47394'], ['48 207 + 39 568', '87775'], ['9 014 × 6', '54084'], ['67 219 : 8 — thương', '8402'], ['67 219 : 8 — số dư', '3']], '53 746 − 6 352 = 47 394\n48 207 + 39 568 = 87 775\n9 014 × 6 = 54 084\n67 219 : 8 = 8 402 (dư 3)'],
    [21, 'Tiết 1', 3, 'Biểu thức có giá trị lớn nhất, bé nhất', 'chon', [['a) Lớn nhất', 'B', ['A', 'B', 'C']], ['b) Bé nhất', 'C', ['A', 'B', 'C']]], 'a) A = 70 000; B = 88 000; C = 81 000 → B lớn nhất.\nb) A = 60 000; B = 32 000; C = 27 000 → C bé nhất.'],
    [21, 'Tiết 1', 4, 'Khán giả nữ ít hơn khán giả nam', 'giaitoan', [['Số khán giả nữ', '6354'], ['Nữ ít hơn nam', '13119']], 'Bài giải\nSố khán giả nữ là:\n25 827 − 19 473 = 6 354 (người)\nSố khán giả nữ ít hơn số khán giả nam là:\n19 473 − 6 354 = 13 119 (người)\nĐáp số: 13 119 người.'],
    [21, 'Tiết 1', 5, 'Tính giá trị của biểu thức', 'bieuthuc', [['a) 32 750 − 27 750 : 5', '27200'], ['b) 3 653 + 5 103 × 9', '49580']], 'a) 32 750 − 27 750 : 5 = 32 750 − 5 550 = 27 200\nb) 3 653 + 5 103 × 9 = 3 653 + 45 927 = 49 580'],
    [22, 'Tiết 2', 1, 'Đặt tính rồi tính và thử lại (theo mẫu)', 'dattinh', [['a) 13 107 × 9', '117963'], ['b) 61 237 : 7 — thương', '8748'], ['b) số dư', '1']], 'a) 13 107 × 9 = 117 963. Thử lại: 117 963 : 9 = 13 107.\nb) 61 237 : 7 = 8 748 (dư 1). Thử lại: 8 748 × 7 + 1 = 61 237.'],
    [22, 'Tiết 2', 2, 'a + b − 457 và 1 304 × m : n', 'bieuthuc', [['a)', '282'], ['b)', '1141']], 'a) a + b − 457 = 643 + 96 − 457 = 739 − 457 = 282\nb) 1 304 × m : n = 1 304 × 7 : 8 = 9 128 : 8 = 1 141'],
    [23, 'Tiết 2', 3, 'Việt mua vở và truyện, được trả lại', 'giaitoan', [['Tiền 8 quyển vở', '52000'], ['Tiền mua tất cả', '70000'], ['Tiền trả lại', '30000']], 'Bài giải\nSố tiền mua 8 quyển vở là:\n6 500 × 8 = 52 000 (đồng)\nSố tiền Việt phải trả là:\n52 000 + 18 000 = 70 000 (đồng)\nCô bán hàng phải trả lại Việt số tiền là:\n100 000 − 70 000 = 30 000 (đồng)\nĐáp số: 30 000 đồng.'],
    [23, 'Tiết 2', 4, 'Tính giá trị của biểu thức', 'bieuthuc', [['a) (13 528 − 7 425) × 5', '30515'], ['b) 18 463 + 7 520 + 4 380', '30363']], 'a) (13 528 − 7 425) × 5 = 6 103 × 5 = 30 515\nb) 18 463 + 7 520 + 4 380 = 25 983 + 4 380 = 30 363'],
    [23, 'Tiết 2', 5, 'Tuổi chị Lan: số lẻ bé nhất có hai chữ số khác nhau', 'so', [['Chị Lan (tuổi)', '13']], 'Số lẻ bé nhất có hai chữ số là 11, nhưng 11 có hai chữ số giống nhau.\nSố lẻ tiếp theo là 13 (hai chữ số khác nhau).\nNăm nay chị Lan 13 tuổi.'],
  ]);
})(window.GV);
