/* Gốc Vững 4 — HƯỚNG DẪN SOẠN TAY TOÁN HỌC KÌ 1 (SGK + VBT), dạng gọn.
   Mỗi bài tập: [trang, phần, số bài, vài chữ nhận ra đề, dạng (k), kiểm tra [[nhãn, đáp án, (lựa chọn)]], đáp số & trình bày].
   Gợi ý bậc 1–2 lấy theo dạng bài (k): dattinh, tinhnham, bieuthuc, thuantien, sosanh, chon, giaitoan, so, ve. Đáp số do Gốc Vững tự giải. */
(function (W) {
  'use strict';
  const H = {};
  const ABCD = ['A', 'B', 'C', 'D'], SS = ['>', '<', '='], DS = ['Đ', 'S'];
  function add(lid, src, rows) {
    H[lid] = H[lid] || {}; H[lid][src] = H[lid][src] || [];
    rows.forEach(r => { const [trang, phan, so, cue, k, kt, mau, goi] = r;
      H[lid][src].push({ id: `${lid}|${src}|${trang}|${phan}|${so}`, trang, phan, so, cue, k, goi, kt: kt && kt.length ? kt.map(x => ({ h: x[0], a: x[1], opts: x[2] })) : undefined, mau }); });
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

/* ===================== BÀI 7–9: GÓC ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, DS } = GV.HK1_C;
  const G = ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'];
  const DO = 'Đặt tâm thước đo góc trùng đỉnh góc, một cạnh nằm đúng vạch 0. Đọc số ở vạch mà cạnh còn lại đi qua — đọc theo hàng số bắt đầu từ 0 của cạnh thứ nhất.';
  A('T7', 'sgk', [
    [24, 'Hoạt động', 1, 'Quan sát thước đo góc, nêu số đo', 've', [['Góc đỉnh O; cạnh OC, OD (độ)', '90'], ['Góc đỉnh O; cạnh OE, OM (độ)', '120'], ['Góc đỉnh O; cạnh ON, OP (độ)', '180']], DO + '\nOC, OD: 90°; OE, OM: 120°; ON, OP: 180°.'],
    [24, 'Hoạt động', 2, 'Quan sát tranh, nêu số đo các góc', 've', [['Góc đỉnh N (độ)', '60'], ['Góc đỉnh H (độ)', '90'], ['Góc đỉnh C (độ)', '120'], ['Góc đỉnh D (độ)', '60']], 'Số đo đã ghi trên tranh: góc đỉnh N = 60°; góc đỉnh H = 90°; góc đỉnh C = 120°; góc đỉnh D = 60°.'],
    [25, 'Luyện tập', 1, 'Nêu số đo góc (bảng)', 've', [['Góc đỉnh B (độ)', '60'], ['Góc đỉnh C (độ)', '90'], ['Góc đỉnh D (độ)', '120']], 'Đọc số ghi ở mỗi đỉnh trên hình: B = 60°; C = 90°; D = 120°.'],
    [25, 'Luyện tập', 2, 'Dùng thước đo góc đỉnh B', 've', null, DO + '\nCon đo rồi nhờ ba mẹ đo lại để so.'],
    [25, 'Luyện tập', 3, 'Góc tạo bởi hai kim đồng hồ', 've', [['A — 3 giờ (độ)', '90'], ['B — 4 giờ (độ)', '120'], ['C — 6 giờ (độ)', '180'], ['D — 2 giờ (độ)', '60']], 'Mỗi khoảng giữa hai số liền nhau trên mặt đồng hồ là 30°.\n3 giờ: 90°; 4 giờ: 120°; 6 giờ: 180°; 2 giờ: 60°.'],
  ]);
  A('T7', 'vbt', [
    [24, 'Tiết 1', 1, 'Đọc số đo góc trên thước', 've', [['OA, OB (độ)', '70'], ['OC, OD (độ)', '90'], ['OE, OG (độ)', '60', undefined], ['OM, ON (độ)', '180']], DO + '\nOA, OB: 70°; OC, OD: 90°.\nOE, OG: cạnh OG nằm bên TRÁI nên đọc hàng số bắt đầu từ 0 bên trái → 60° (không phải 120°).\nOM, ON: 180°.'],
    [25, 'Tiết 1', 2, 'Quan sát tranh, nêu số đo; góc bé nhất', 've', null, 'Đọc các số đo được ghi ngay trên tranh, rồi so sánh để tìm góc bé nhất.'],
    [25, 'Tiết 2', 1, 'Viết số đo góc vào ô trống (hình ABCD)', 've', [['Góc đỉnh A', '120'], ['Góc đỉnh B', '90'], ['Góc đỉnh C', '90'], ['Góc đỉnh D', '60']], 'A = 120°; B = 90°; C = 90°; D = 60°.'],
    [26, 'Tiết 2', 2, 'Đo các góc của tam giác ABC', 've', null, DO],
    [26, 'Tiết 2', 3, 'Góc tạo bởi hai kim đồng hồ', 've', [['Đồng hồ A — 3 giờ', '90'], ['Đồng hồ B — 2 giờ', '60'], ['Đồng hồ C — 4 giờ', '120'], ['Đồng hồ D — 6 giờ', '180'], ['b) Góc lớn nhất ở đồng hồ', 'D', ABCD]], 'A: 90°; B: 60°; C: 120°; D: 180°.\nb) Khoanh D.'],
  ]);
  A('T8', 'sgk', [
    [26, 'Hoạt động', 1, 'Tìm góc nhọn, góc tù, góc bẹt', 've', [['Góc đỉnh O; cạnh OM, ON', 'Góc nhọn', G], ['Góc đỉnh B; cạnh BP, BQ', 'Góc tù', G], ['Góc đỉnh C; cạnh CI, CK', 'Góc vuông', G], ['Góc đỉnh E; cạnh EX, EY', 'Góc bẹt', G], ['Góc đỉnh D; cạnh DV, DU', 'Góc nhọn', G], ['Góc đỉnh A; cạnh AG, AH', 'Góc tù', G]], 'Ướm góc vuông của ê-ke vào từng góc.\nGóc nhọn: đỉnh O; đỉnh D. Góc tù: đỉnh B; đỉnh A. Góc bẹt: đỉnh E. (Góc đỉnh C là góc vuông.)'],
    [27, 'Hoạt động', 2, 'Hai cái kéo: góc tù, góc nhọn', 've', [['Kéo tạo góc tù', 'Kéo màu đỏ', ['Kéo màu xanh', 'Kéo màu đỏ']]], 'Hai lưỡi kéo màu đỏ mở rộng → góc tù. Hai lưỡi kéo màu xanh mở ít → góc nhọn.'],
    [27, 'Hoạt động', 3, 'Miếng bánh bạn An chọn', 've', [['An chọn miếng', '2', ['1', '2', '3']]], 'Miếng 1 là miếng bé nhất → loại. Miếng 3 có góc ở O là góc bẹt → loại. Vậy An chọn miếng 2.'],
    [27, 'Luyện tập', 1, 'Tìm góc nhọn, góc tù, góc bẹt', 've', [['Góc đỉnh O; cạnh OC, OD', 'Góc tù', G], ['Góc đỉnh I; cạnh IE, IH', 'Góc nhọn', G], ['Góc đỉnh I; cạnh IP, IR', 'Góc nhọn', G], ['Góc đỉnh O; cạnh OA, OB', 'Góc vuông', G], ['Góc đỉnh I; cạnh IK, IL', 'Góc tù', G], ['Góc đỉnh V; cạnh VU, VX', 'Góc bẹt', G]], 'Góc nhọn: đỉnh I (IE, IH); đỉnh I (IP, IR).\nGóc tù: đỉnh O (OC, OD); đỉnh I (IK, IL).\nGóc bẹt: đỉnh V (VU, VX). (Góc đỉnh O cạnh OA, OB là góc vuông.)'],
    [28, 'Luyện tập', 2, 'Đường đi của nhện có góc tù', 've', [['a) Đường đi', 'Màu xanh', ['Màu đỏ', 'Màu xanh']]], 'a) Đường màu đỏ chỉ có góc vuông và góc nhọn; đường màu xanh có góc đỉnh O là góc tù → nhện đi đường màu xanh.\nb) Đo góc đỉnh O bằng thước đo góc (con đo, ba mẹ kiểm tra).'],
    [28, 'Luyện tập', 3, 'Kim đồng hồ: góc nhọn, tù, bẹt, vuông', 've', [['6 giờ', 'Góc bẹt', G], ['2 giờ', 'Góc nhọn', G], ['9 giờ', 'Góc vuông', G], ['4 giờ', 'Góc tù', G]], 'a) 6 giờ: góc bẹt; 2 giờ: góc nhọn; 9 giờ: góc vuông; 4 giờ: góc tù.\nb) Ví dụ: 3 giờ (cũng là góc vuông).'],
    [28, 'Luyện tập', 4, 'Nan xe con mọt gỗ đang gặm', 've', [['Nan xe', 'B', ['A', 'B']]], 'Nan A tạo với các nan xanh góc nhọn hoặc góc vuông. Nan B tạo với nan xanh phía trên một góc tù → con mọt gặm nan B.'],
    [29, 'Luyện tập', 1, 'Biểu đồ góc của các chiếc quạt — cột bị nhầm', 've', null, 'Đếm lại từng chiếc quạt: xòe nửa vòng tròn → góc bẹt; xòe ít → góc nhọn; như góc vở → góc vuông; còn lại → góc tù.\nSo số đếm với số chấm của từng cột để tìm cột sai.'],
    [29, 'Luyện tập', 2, 'Số góc nhọn, vuông, tù trong hình', 've', [['Góc nhọn', '4'], ['Góc vuông', '2'], ['Góc tù', '1']], 'Góc nhọn: đỉnh B, đỉnh C, góc BAH, góc HAC → 4 góc.\nGóc vuông: AHB, AHC → 2 góc.\nGóc tù: góc BAC → 1 góc.'],
  ]);
  A('T8', 'vbt', [
    [27, 'Tiết 1', 1, 'Viết tên loại góc (theo mẫu)', 've', [['Góc đỉnh N (cạnh NB, NT)', 'Góc nhọn', G], ['Góc đỉnh A (cạnh AL, AG)', 'Góc bẹt', G], ['Góc đỉnh L (cạnh LS, LC)', 'Góc tù', G]], 'Dùng ê-ke ướm vào từng góc. Góc đỉnh N: nhọn; góc đỉnh A: bẹt (L, A, G thẳng hàng); góc đỉnh L: tù. Hai góc còn lại con tự ướm ê-ke rồi nhờ ba mẹ kiểm tra.'],
    [27, 'Tiết 1', 2, 'Mũi tàu góc tù (A), góc nhọn (B)', 've', null, 'Ướm ê-ke vào mũi mỗi con tàu: mũi rộng hơn góc vuông là góc tù → ghi A; mũi hẹp hơn là góc nhọn → ghi B.'],
    [28, 'Tiết 1', 3, 'Miếng bánh Linh lấy', 've', null, 'Loại miếng lớn nhất (nửa hình tròn) và miếng có góc ở H là góc nhọn. Miếng còn lại là miếng Linh lấy.'],
    [28, 'Tiết 1', 4, 'Tứ giác có 2 góc nhọn, 2 góc tù / 2 góc vuông', 've', [['Có 2 góc nhọn và 2 góc tù', 'Hình có các đỉnh A, T, H, N', ['Hình có các đỉnh A, T, H, N', 'Hình có các đỉnh S, G, L, D']], ['Có 2 góc vuông', 'Hình có các đỉnh S, G, L, D', ['Hình có các đỉnh A, T, H, N', 'Hình có các đỉnh S, G, L, D']]], 'Tứ giác ATHN có 2 góc nhọn (A, N) và 2 góc tù (T, H).\nTứ giác SGLD có 2 góc vuông (D, L).'],
    [28, 'Tiết 1', 5, 'Vẽ thêm đoạn thẳng tạo góc nhọn, tù, bẹt', 've', null, 'a) Vẽ XZ hẹp hơn góc vuông. b) Vẽ OA rộng hơn góc vuông. c) Vẽ IH nối dài thẳng hàng với IK (về phía bên kia I).'],
    [29, 'Tiết 2', 1, 'Góc nhọn, tù, bẹt, vuông trong các góc', 've', [['Góc bẹt là góc đỉnh', 'M', ['O', 'T', 'A', 'S', 'M', 'E']], ['Góc vuông là góc đỉnh', 'A', ['O', 'T', 'A', 'S', 'M', 'E']]], 'Góc bẹt: đỉnh M (C, M, H thẳng hàng). Góc vuông: đỉnh A.\nCác góc còn lại con ướm ê-ke: hẹp hơn → nhọn; rộng hơn → tù.'],
    [29, 'Tiết 2', 2, 'Số góc nhọn, vuông, tù trong hình (đếm, ghi bảng)', 've', null, 'Đếm từng loại góc ở đỉnh G, mỗi góc tìm được gạch một vạch vào bảng.'],
    [30, 'Tiết 2', 3, 'Kim đồng hồ tạo góc (theo mẫu)', 've', [['Góc nhọn lúc', '2 giờ', ['2 giờ', '4 giờ', '6 giờ']], ['Góc tù lúc', '4 giờ', ['2 giờ', '4 giờ', '6 giờ']], ['Góc bẹt lúc', '6 giờ', ['2 giờ', '4 giờ', '6 giờ']]], 'Lúc 2 giờ: góc nhọn. Lúc 4 giờ: góc tù. Lúc 6 giờ: góc bẹt.'],
    [30, 'Tiết 2', 4, 'Miệng hộp đựng dế', 've', null, 'Ướm ê-ke vào 4 góc của từng hình, đếm số góc nhọn, vuông, tù rồi trả lời.'],
    [31, 'Tiết 2', 5, 'Ngã tư: em út đi đến vương quốc nào', 'chon', [['Đáp án', 'A', ['A', 'B', 'C']]], 'Anh cả đi đường Rồng (xuống dưới). Đường Bếp Sắt tạo với nó góc bẹt; đường Hoa Đỏ tạo góc nhọn. Đường Suối Ếch tạo góc vuông → em út đi Suối Ếch. Khoanh A.'],
    [31, 'Tiết 3', 1, 'Tìm 1 góc tù, 1 góc nhọn, 1 góc bẹt', 've', null, 'Góc bẹt: tìm ba điểm thẳng hàng. Góc nhọn, góc tù: ướm ê-ke.'],
    [31, 'Tiết 3', 2, 'Số góc nhọn, vuông, tù của hình', 've', null, 'Đếm từng góc ở mỗi đỉnh, đánh dấu góc đã đếm để không đếm trùng.'],
    [32, 'Tiết 3', 3, 'Vẽ đoạn thẳng OP, OQ', 've', null, 'a) Vẽ OP nằm ngoài góc AOB, phía trên. b) Vẽ OQ nằm trong góc AOB.'],
    [32, 'Tiết 3', 4, 'Gấp giấy: góc vuông, góc tù ở các đỉnh', 've', [['Số góc vuông', '3'], ['Số góc tù', '2']], 'Hình ở bước 5 có 5 đỉnh: 2 góc vuông ở đáy, 1 góc vuông ở đỉnh trên, 2 góc tù ở hai bên → 3 góc vuông và 2 góc tù.'],
    [32, 'Tiết 3', 5, 'Hai bạn đi thẳng ngược chiều: góc gì', 'chon', [['Đáp án', 'D', ABCD]], 'Hai bạn đi ngược hướng nhau trên một đường thẳng → tạo thành góc bẹt. Khoanh D.'],
  ]);
  A('T9', 'sgk', [
    [31, 'Luyện tập', 1, 'Đo rồi nêu số đo các góc', 've', [['Góc đỉnh O (độ)', '90'], ['Góc đỉnh I (độ)', '180'], ['Góc đỉnh E (độ)', '120', undefined], ['Góc đỉnh K (độ)', '60']], DO + '\nO: 90°; I: 180°; E: 120°; K: 60°.'],
    [31, 'Luyện tập', 2, 'Dùng thước đo các góc S, D, G, L', 've', [['a) Góc đỉnh S (độ)', '90'], ['b) Góc đỉnh D (độ)', '90']], 'a) 90°; b) 90°.\nc), d): con đo bằng thước — góc đỉnh G (GS, GL) và góc đỉnh L (LG, LC) có số đo bằng nhau.'],
    [31, 'Luyện tập', 3, 'Hình Rô-bốt đã vẽ (60° và 90°)', 'chon', [['Đáp án', 'B', ['A', 'B', 'C']]], 'Hình A: góc MON = 90° (sai). Hình C: góc MON quá nhỏ. Hình B: góc MON = 60°, góc NOP = 90° → chọn B.'],
    [31, 'Luyện tập', 4, 'Tìm hình ảnh góc nhọn, tù, vuông quanh em', 've', null, 'Ví dụ: góc bàn (vuông), com pa mở hẹp (nhọn), quyển sách mở rộng (tù).'],
    [32, 'Luyện tập', 1, 'Vẽ góc tù (theo mẫu)', 've', null, 'Dựa vào ô vuông: chọn đỉnh, kẻ hai cạnh tỏa ra rộng hơn góc vuông.'],
    [32, 'Luyện tập', 2, 'Hình nào có góc 90°', 've', null, 'Ướm góc vuông của ê-ke vào các góc trong từng hình để tìm góc 90°.'],
    [32, 'Luyện tập', 3, 'Đo các góc đỉnh G', 've', [['b) Cạnh GA, GE (độ)', '90']], 'b) GA thẳng đứng, GE nằm ngang → 90°. a), c): con đo bằng thước đo góc.'],
    [32, 'Luyện tập', 4, 'Đ, S: góc trong hình lục giác', 've', null, 'Ướm ê-ke vào các góc của hình, tìm xem có góc nhọn, góc tù, góc vuông, góc bẹt không.'],
  ]);
})(window.GV);

(function (GV) {
  const A = GV.HK1_ADD, { ABCD } = GV.HK1_C;
  const L4 = ['A', 'E', 'F', 'H', 'I', 'L', 'M', 'N', 'T', 'W', 'Z'];
  A('T9', 'vbt', [
    [33, 'Tiết 1', 1, 'Nối mỗi góc với số đo', 've', [['Hình 1 (thẳng hàng)', '180'], ['Hình 2', '120'], ['Hình 3', '60'], ['Hình 4 (như góc vở)', '90']], 'Hình 1: 180° (góc bẹt). Hình 2: 120° (góc tù). Hình 3: 60° (góc nhọn). Hình 4: 90° (góc vuông).'],
    [33, 'Tiết 1', 2, 'Đo rồi viết số đo góc', 've', null, 'Đặt tâm thước đo góc trùng đỉnh, một cạnh ở vạch 0, đọc số ở cạnh còn lại.'],
    [33, 'Tiết 1', 3, 'Góc đỉnh O; cạnh OM, OQ là góc gì', 'chon', [['Đáp án', 'C', ['A', 'B', 'C']]], 'Góc MOQ = 90° + 30° + 60° = 180° → góc bẹt. Khoanh C.'],
    [34, 'Tiết 1', 4, 'Chữ cái có góc nhọn, góc vuông', 've', [['Đúng hai góc nhọn: chữ thứ nhất', 'N', L4], ['Đúng hai góc nhọn: chữ thứ hai', 'Z', L4], ['Nhiều góc vuông nhất: chữ thứ nhất', 'E', L4], ['Nhiều góc vuông nhất: chữ thứ hai', 'H', L4]], 'Chữ N và Z có đúng hai góc nhọn.\nChữ E và H có nhiều góc vuông nhất (12 góc vuông).\nCâu góc tù: con tìm chữ có nhiều nét nghiêng mở rộng nhất, nhờ ba mẹ kiểm tra.'],
    [34, 'Tiết 2', 1, 'Nối ba điểm tạo góc nhọn', 've', null, 'Chọn một điểm làm đỉnh, nối với hai điểm kia. Ướm ê-ke: nếu hẹp hơn góc vuông là đúng.'],
    [35, 'Tiết 2', 2, 'Tiệc trà lúc kim tạo góc bẹt', 'chon', [['Đáp án', 'C', ABCD]], 'Hai kim tạo góc bẹt khi chúng thẳng hàng, ngược nhau (ví dụ 6 giờ). Khoanh C.'],
    [35, 'Tiết 2', 3, 'Đo chiều cao cây: số đo góc', 've', [['Góc đỉnh A (độ)', '90']], 'Cây mọc thẳng đứng trên mặt đất nằm ngang → góc đỉnh A = 90°. Góc đỉnh B: con đo bằng thước đo góc.'],
    [35, 'Tiết 2', 4, 'Số góc nhọn, vuông, tù trong hình', 've', null, 'Đếm lần lượt các góc ở ngôi sao bên trong và ở các đỉnh hình bên ngoài, ướm ê-ke để xếp loại.'],
  ]);
})(window.GV);

/* ===================== BÀI 10–11 ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD } = GV.HK1_C;
  const HANG = ['hàng đơn vị', 'hàng chục', 'hàng trăm', 'hàng nghìn', 'hàng chục nghìn', 'hàng trăm nghìn', 'hàng triệu', 'hàng chục triệu', 'hàng trăm triệu'];
  A('T10', 'sgk', [
    [34, 'Hoạt động', 1, 'Hoàn thành bảng (viết số, đọc số)', 'so', [['Dòng 1 — viết số', '650032'], ['Dòng 3 — viết số', '938021']], 'Dòng 1: 650 032 — sáu trăm năm mươi nghìn không trăm ba mươi hai.\nDòng 2: 300 475 = 3 | 0 | 0 | 4 | 7 | 5 — ba trăm nghìn bốn trăm bảy mươi lăm.\nDòng 3: 938 021 = 9 | 3 | 8 | 0 | 2 | 1.'],
    [34, 'Hoạt động', 2, 'Nêu số tiền ở mỗi hình (theo mẫu)', 'so', null, 'Đếm từng loại tờ tiền: tờ 100 000, tờ 10 000, tờ 1 000, tờ 100… rồi cộng lại như mẫu 313 300 đồng.'],
    [34, 'Hoạt động', 3, 'Tê giác năm 1900 và ngày nay', 'so', [['a) Năm 1900 (con)', '500000'], ['b) Ngày nay (con)', '27000']], 'a) Khoảng 500 000 con. b) Khoảng 27 000 con.'],
    [35, 'Hoạt động', 1, 'Số? (tia số đến 1 000 000)', 'so', [['a) Ba số còn thiếu', ['300000,400000,600000']], ['b) Hai số còn thiếu', ['700000,900000']]], 'a) 300 000; 400 000; 600 000 (mỗi vạch thêm 100 000).\nb) 700 000; 900 000.'],
    [35, 'Hoạt động', 2, 'Số? (viết số theo cách đọc)', 'so', [['Sáu trăm linh ba nghìn…', '603409'], ['Một triệu', '1000000'], ['Tám trăm hai mươi ba nghìn…', '823017']], '603 409; 1 000 000; 823 017.'],
    [36, 'Luyện tập', 1, 'Số? (viết số thành tổng)', 'so', [['a) ô thứ nhất', '80000'], ['a) ô thứ hai', '30'], ['b)', '100000'], ['c)', '1000'], ['d)', '50000']], 'a) 882 936 = 800 000 + 80 000 + 2 000 + 900 + 30 + 6\nb) 100 001 = 100 000 + 1\nc) 101 101 = 100 000 + 1 000 + 100 + 1\nd) 750 000 = 700 000 + 50 000'],
    [36, 'Luyện tập', 2, 'Vòng quay may mắn: các sự kiện', 'so', null, 'Mũi tên có thể chỉ vào bất kì ô nào. Liệt kê: "Mũi tên chỉ vào số …" với từng số ghi trên vòng quay.'],
    [36, 'Luyện tập', 3, 'Thẻ 3, 0, 0, 4, 7, 5: lập số chẵn, số lẻ', 'so', null, 'Số chẵn: chữ số cuối là 0 hoặc 4. Ví dụ: 754 300; 375 400; 573 004; 734 500; 703 054.\nSố lẻ: chữ số cuối là 3, 5 hoặc 7. Ví dụ: 740 035; 403 057; 700 345; 504 073; 400 753.\n(Chữ số 0 không đứng đầu; mỗi số dùng đủ 6 thẻ.)'],
  ]);
  A('T11', 'sgk', [
    [37, 'Hoạt động', 1, 'Hoàn thành bảng hàng, lớp', 'so', [['Dòng 2 — viết số', '92340'], ['Dòng 4 — viết số', '454004']], 'Dòng 1: 377 931 → 3 | 7 | 7 | 9 | 3 | 1.\nDòng 2: 92 340.\nDòng 3: 6 030 → nghìn 6, trăm 0, chục 3, đơn vị 0.\nDòng 4: 454 004.'],
    [38, 'Hoạt động', 2, 'Chữ số 3 thuộc hàng nào, lớp nào', 'so', [['172 938', 'hàng chục', HANG], ['827 389', 'hàng trăm', HANG], ['163 222', 'hàng nghìn', HANG], ['390 227', 'hàng trăm nghìn', HANG], ['862 003', 'hàng đơn vị', HANG]], '172 938: hàng chục, lớp đơn vị. 827 389: hàng trăm, lớp đơn vị. 163 222: hàng nghìn, lớp nghìn. 390 227: hàng trăm nghìn, lớp nghìn. 862 003: hàng đơn vị, lớp đơn vị.'],
    [38, 'Hoạt động', 3, 'Giá trị chữ số được gạch chân (theo mẫu)', 'so', [['810 003 (chữ số 1)', '10000'], ['736 772 (chữ số 7 đầu)', '700000'], ['256 837 (chữ số 7)', '7']], '810 003: 10 000. 736 772: 700 000. 256 837: 7.'],
    [39, 'Hoạt động', 1, 'Đọc giá tiền mỗi đồ vật', 'so', null, '6 000 000: sáu triệu đồng. 17 000 000: mười bảy triệu đồng. 450 000 000: bốn trăm năm mươi triệu đồng.'],
    [39, 'Hoạt động', 2, 'Số? (hai cầu thang)', 'so', [['Cầu thang trái: ba số còn thiếu', ['3000000,4000000,6000000']], ['Cầu thang phải: số giữa 910 triệu và 930 triệu', '920000000']], 'Trái: 1 000 000; 2 000 000; 3 000 000; 4 000 000; 5 000 000; 6 000 000.\nPhải: mỗi bậc thêm 10 000 000: …; 900 000 000; 910 000 000; 920 000 000; 930 000 000; 940 000 000 (hai bậc dưới cùng: 880 000 000; 890 000 000).'],
    [39, 'Hoạt động', 3, 'Chữ số 2 thuộc hàng nào, lớp nào', 'so', [['162 000 000', 'hàng triệu', HANG], ['258 000 000', 'hàng trăm triệu', HANG], ['920 000 000', 'hàng chục triệu', HANG]], 'Cả ba đều thuộc lớp triệu: hàng triệu; hàng trăm triệu; hàng chục triệu.'],
    [39, 'Luyện tập', 1, 'Chữ số 8 thuộc hàng nào, lớp nào', 'so', [['16 182', 'hàng chục', HANG], ['538 772', 'hàng nghìn', HANG], ['800 000', 'hàng trăm nghìn', HANG], ['32 238', 'hàng đơn vị', HANG]], '16 182: hàng chục, lớp đơn vị. 538 772: hàng nghìn, lớp nghìn. 800 000: hàng trăm nghìn, lớp nghìn. 32 238: hàng đơn vị, lớp đơn vị.'],
    [39, 'Luyện tập', 2, 'Số thỏa mãn đồng thời các điều kiện', 'chon', [['Đáp án', 'D', ABCD]], 'A có hai chữ số 0 giống nhau. B: lớp nghìn 207 không có chữ số 5. C: lớp đơn vị 905 có chữ số 0. D: 405 239 thỏa mãn cả ba điều kiện → chọn D.'],
    [40, 'Luyện tập', 3, 'Số? (cân: triệu)', 'so', [['Chín triệu', '9000000'], ['Hai trăm triệu', '200000000'], ['Chín trăm triệu', '900000000']], '9 000 000; 200 000 000; 900 000 000.'],
    [40, 'Luyện tập', 4, 'Giá mỗi giỏ quà', 'giaitoan', null, 'Đếm số bông hoa (1 000 đồng), số hộp quà (100 000 đồng), số lon nước (10 000 đồng) trong mỗi giỏ, nhân với giá rồi cộng lại.'],
    [40, 'Luyện tập', 5, 'Lập số chẵn: lớp nghìn 0, 0, 3; lớp đơn vị 8, 1, 1', 'so', [['Số cần lập', '300118']], 'Lớp nghìn phải bắt đầu bằng 3 (0 không đứng đầu): 300. Số chẵn → chữ số cuối là 8: lớp đơn vị 118. Số: 300 118.'],
  ]);
})(window.GV);

(function (GV) {
  const A = GV.HK1_ADD, { ABCD } = GV.HK1_C;
  A('T10', 'vbt', [
    [36, 'Tiết 1', 1, 'Hoàn thành bảng (các hàng – viết số)', 'so', [['Dòng 1 — viết số', '140421'], ['Dòng 3 — viết số', '500030']], 'Dòng 1: 140 421. Dòng 2: 370 280 → 3 | 7 | 0 | 2 | 8 | 0. Dòng 3: 500 030. Dòng 4: 700 046 → 7 | 0 | 0 | 0 | 4 | 6.'],
    [36, 'Tiết 1', 2, 'Viết số tiền ở mỗi hình', 'so', null, 'Đếm từng loại tờ tiền (100 000, 50 000, 20 000, 10 000, …), nhân với số tờ rồi cộng lại.'],
    [36, 'Tiết 1', 3, 'Viết số thành tổng (chỗ chấm)', 'so', [['a)', '80000'], ['b) chỗ chấm thứ nhất', '100000'], ['c) hai chỗ chấm', ['70000,80']]], 'a) 384 200 = 300 000 + 80 000 + 4 000 + 200\nb) 180 455 = 100 000 + 80 000 + 400 + 50 + 5\nc) 470 080 = 400 000 + 70 000 + 80'],
    [37, 'Tiết 1', 4, 'Nối bông nói với thẻ giá', 'so', [['Ba trăm nghìn đồng', '300000'], ['Một trăm chín mươi chín nghìn đồng', '199000'], ['Hai trăm bảy mươi lăm nghìn đồng', '275000']], '300 000 đồng; 199 000 đồng; 275 000 đồng.'],
    [37, 'Tiết 1', 5, 'Số có hai chữ số và số có bốn chữ số ghép thành 140 293', 'so', [['Số có bốn chữ số', '1402'], ['Số có hai chữ số', '93']], 'Nếu số hai chữ số đứng trước (14), số bốn chữ số sẽ là 0293 — không được (0 không đứng đầu). Vậy An viết 1 402 và 93.'],
    [37, 'Tiết 2', 1, 'Số? (tia số)', 'so', [['b) Số giữa 350 000 và 450 000', '400000'], ['b) Số giữa 500 000 và 600 000', '550000']], 'a) Mỗi vạch thêm 1: 99 999; 100 000; 100 001; 100 002; 100 003; 100 004; 100 005; …\nb) Mỗi vạch thêm 50 000: 300 000; 350 000; 400 000; 450 000; 500 000; 550 000; 600 000; 650 000.'],
    [37, 'Tiết 2', 2, 'Số? (viết số theo cách đọc)', 'so', [['Bảy trăm nghìn ba trăm hai mươi tư', '700324'], ['Một triệu', '1000000']], '700 324; 1 000 000. Câu thứ nhất: con đọc kĩ lời trong sách rồi viết số theo từng lớp.'],
    [38, 'Tiết 2', 3, 'Viết số thành tổng (theo mẫu)', 'so', null, 'a) 394 001 = 300 000 + 90 000 + 4 000 + 1\nb) 500 600 = 500 000 + 600\nc) 341 504 = 300 000 + 40 000 + 1 000 + 500 + 4\nd) 123 456 = 100 000 + 20 000 + 3 000 + 400 + 50 + 6'],
    [38, 'Tiết 2', 4, 'Viết số theo cách đọc của các bạn', 'so', [['Hai trăm nghìn', '200000'], ['Một triệu', '1000000'], ['Ba trăm hai mươi nghìn', '320000']], '200 000; 1 000 000; 320 000. Bạn thứ tư: con đọc lời trong sách rồi viết.'],
    [38, 'Tiết 2', 5, 'Ghép thẻ 36, 03, 45 thành số có sáu chữ số', 'so', [['Có mấy số ghép được?', '4']], '360 345; 364 503; 450 336; 453 603.\n(Thẻ 03 không được đứng đầu.)'],
  ]);
  A('T11', 'vbt', [
    [39, 'Tiết 1', 1, 'Hoàn thành bảng hàng, lớp', 'so', null, 'Viết mỗi chữ số vào đúng cột hàng; ngược lại, ghép các chữ số theo thứ tự các hàng để viết số.'],
    [39, 'Tiết 1', 2, 'Số có chữ số 3 thuộc lớp nghìn', 'chon', [['Đáp án', 'C', ABCD]], '3 000: chữ số 3 ở hàng nghìn (lớp nghìn). Khoanh C.'],
    [39, 'Tiết 1', 3, 'Giá trị chữ số được gạch chân', 'so', null, 'Giá trị = chữ số × giá trị của hàng (đơn vị 1, chục 10, trăm 100, nghìn 1 000, …).'],
    [39, 'Tiết 1', 4, 'Viết số thành tổng', 'so', null, 'Mỗi chữ số kèm đủ số chữ số 0 theo hàng của nó; chữ số 0 thì bỏ qua.'],
    [40, 'Tiết 1', 5, 'Ghép thẻ: lớp nghìn không có 4, lớp đơn vị không có 3', 'so', null, 'Đặt thẻ có chữ số 4 vào lớp đơn vị, thẻ có chữ số 3 vào lớp nghìn, rồi kiểm tra lại hai điều kiện.'],
    [40, 'Tiết 2', 1, 'Số? (tia số)', 'so', null, 'Tìm khoảng cách giữa hai vạch liền nhau, rồi đếm thêm đều.'],
    [40, 'Tiết 2', 2, 'Số? (viết số theo cách đọc)', 'so', [['Chín triệu', '9000000'], ['Tám trăm linh tư triệu', '804000000']], '9 000 000; 804 000 000.'],
    [41, 'Tiết 2', 3, 'Viết số vào chỗ trống (theo mẫu bảng hàng)', 'so', null, 'Đọc chữ số ở mỗi hàng, viết thành số (mỗi lớp 3 chữ số).'],
    [41, 'Tiết 2', 4, 'Số có chữ số 2 thuộc lớp triệu', 'chon', [['Đáp án', 'C', ABCD]], '2 000 000: chữ số 2 ở hàng triệu (lớp triệu). Khoanh C.'],
    [41, 'Tiết 3', 1, 'Giá trị chữ số được gạch chân', 'so', null, 'Giá trị = chữ số × giá trị của hàng.'],
    [42, 'Tiết 3', 2, 'Viết số vào ô trống (theo cách đọc)', 'so', null, 'Đọc từng lớp: triệu – nghìn – đơn vị, viết đủ 3 chữ số cho mỗi lớp sau lớp đầu.'],
    [42, 'Tiết 3', 3, 'Lớp nghìn giống nhau, lớp đơn vị khác nhau', 'chon', [['Đáp án', 'D', ABCD]], '111 385: lớp nghìn 111 (giống nhau), lớp đơn vị 385 (khác nhau). Khoanh D.'],
    [42, 'Tiết 3', 4, 'Viết số thành tổng (theo mẫu)', 'so', null, 'Mỗi chữ số kèm đủ số chữ số 0 theo hàng; chữ số 0 thì bỏ qua.'],
    [42, 'Tiết 3', 5, 'Xóa 2 chữ số trong dãy 8 5 7 2 5 3 1 7', 'so', [['Số cần tìm', '852317']], 'Các chữ số phải khác nhau → xóa một chữ số 5 và một chữ số 7.\nThử các cách: 852 317 thỏa mãn (7 ở hàng đơn vị, 5 ở hàng chục nghìn). Các cách khác đều sai điều kiện.\nSố đó là 852 317.'],
  ]);
})(window.GV);

/* ===================== BÀI 12–16 (SGK) ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, SS, DS } = GV.HK1_C;
  const HANG = ['hàng đơn vị', 'hàng chục', 'hàng trăm', 'hàng nghìn', 'hàng chục nghìn', 'hàng trăm nghìn', 'hàng triệu', 'hàng chục triệu', 'hàng trăm triệu'];
  const LT = 'Mỗi lớp có 3 hàng. Đếm từ phải sang: lớp đơn vị (đơn vị, chục, trăm) → lớp nghìn (nghìn, chục nghìn, trăm nghìn) → lớp triệu (triệu, chục triệu, trăm triệu).';
  A('T12', 'sgk', [
    [42, 'Hoạt động', 1, 'Đọc số dân các nước', 'so', null, '126 476 461: Một trăm hai mươi sáu triệu bốn trăm bảy mươi sáu nghìn bốn trăm sáu mươi mốt.\n97 338 579: Chín mươi bảy triệu ba trăm ba mươi tám nghìn năm trăm bảy mươi chín.\n273 523 615: Hai trăm bảy mươi ba triệu năm trăm hai mươi ba nghìn sáu trăm mười lăm.'],
    [42, 'Hoạt động', 2, 'Viết số thành tổng (theo mẫu)', 'so', null, '109 140 903 = 100 000 000 + 9 000 000 + 100 000 + 40 000 + 900 + 3\n3 045 302 = 3 000 000 + 40 000 + 5 000 + 300 + 2'],
    [42, 'Hoạt động', 3, 'Chữ số gạch chân thuộc hàng nào, lớp nào', 'so', null, LT],
    [42, 'Hoạt động', 4, 'Đ, S? Số 14 021 983', 'so', [['a) Chữ số 4 thuộc lớp triệu', 'Đ', DS], ['b) Chữ số 0 ở hàng chục nghìn', 'S', DS], ['c) Chữ số 9 thuộc lớp đơn vị', 'Đ', DS], ['d) Chữ số 3 thuộc lớp nghìn', 'S', DS]], '14 | 021 | 983: chữ số 0 ở hàng trăm nghìn (không phải chục nghìn); chữ số 3 ở hàng đơn vị (lớp đơn vị).\na) Đ  b) S  c) Đ  d) S'],
    [43, 'Luyện tập', 1, 'Số? (bảng lớp triệu – nghìn – đơn vị)', 'so', [['Dòng 1 — viết số', '200198261'], ['Dòng 4 — viết số', '714000106']], 'Dòng 1: 200 198 261. Dòng 2: 1 999 371 → điền từng chữ số vào hàng. Dòng 3: 28 111 031 → điền từng chữ số. Dòng 4: 714 000 106.'],
    [43, 'Luyện tập', 2, 'Ghép mảnh giấy tìm hai số ban đầu', 'so', null, 'Ghép các mảnh sao cho mỗi số đủ các lớp (lớp triệu – nghìn – đơn vị), mỗi lớp 3 chữ số.'],
    [43, 'Luyện tập', 3, 'Giải ô chữ', 'so', [['Ô chữ là', 'CỔ LOA', ['CỔ LOA', 'CÔ LAO', 'LOA CÔ']]], 'A = 968 000 000; C = 980 000 000; L = 2 152 000; O = 999 999 (liền trước 1 000 000); Ô = 1 000 000 000 (liền sau 999 999 999).\nĐặt chữ dưới các số theo thứ tự: 980 000 000 (C) – 1 000 000 000 (Ô) – 2 152 000 (L) – 999 999 (O) – 968 000 000 (A) → CỔ LOA.'],
    [44, 'Luyện tập', 1, 'Số? (tách số theo lớp)', 'so', [['Lớp triệu của 372 100 425', '372'], ['Lớp nghìn', '100'], ['Lớp đơn vị', '425']], '372 100 425: lớp triệu 372, lớp nghìn 100, lớp đơn vị 425. Ngược lại, ghép ba lớp thành số.'],
    [44, 'Luyện tập', 2, 'Chữ số gạch chân thuộc hàng nào, lớp nào', 'so', null, LT],
    [44, 'Luyện tập', 3, 'Mật khẩu mở két sắt', 'chon', [['Đáp án', 'D', ABCD]], 'A: lớp triệu 190 có chữ số 0 → loại. B: có chữ số 0 ở lớp triệu → loại. C: hàng trăm nghìn là 3 → loại. Chọn D.'],
    [44, 'Luyện tập', 4, 'Mảnh ghép nào ở lớp triệu, nghìn, đơn vị', 'so', null, 'Mảnh đứng đầu (không bắt đầu bằng 0) là lớp triệu. Ghép sao cho số có đủ 9 chữ số.'],
  ]);
  A('T13', 'sgk', [
    [45, 'Hoạt động', 1, 'Làm tròn giá tiền đến hàng trăm nghìn', 'so', [['18 490 000', '18500000'], ['2 125 000', '2100000'], ['2 890 000', '2900000']], 'Nhìn chữ số hàng chục nghìn: < 5 làm tròn xuống, ≥ 5 làm tròn lên.\n18 490 000 → 18 500 000; 2 125 000 → 2 100 000; 2 890 000 → 2 900 000.'],
    [46, 'Hoạt động', 2, 'Chữ số 5 thuộc hàng nào; làm tròn đến chục nghìn', 'so', [['a) 189 835 388', 'hàng nghìn', HANG], ['a) 5 122 381', 'hàng triệu', HANG], ['a) 531 278 000', 'hàng trăm triệu', HANG], ['b) 189 835 388 →', '189840000'], ['b) 5 122 381 →', '5120000'], ['b) 531 278 000 →', '531280000']], 'a) 189 835 388: hàng nghìn, lớp nghìn. 5 122 381: hàng triệu, lớp triệu. 531 278 000: hàng trăm triệu, lớp triệu.\nb) 189 840 000; 5 120 000; 531 280 000.'],
    [46, 'Hoạt động', 3, 'Làm tròn số xe máy bán ra đến hàng trăm nghìn', 'so', [['3 121 023', '3100000'], ['3 272 353', '3300000'], ['3 386 097', '3400000'], ['3 254 964', '3300000']], '3 121 023 → 3 100 000; 3 272 353 → 3 300 000; 3 386 097 → 3 400 000; 3 254 964 → 3 300 000.'],
    [46, 'Luyện tập', 1, 'Làm tròn số dân các tỉnh', 'so', [['Hải Dương 1 916 800', '1900000'], ['Bà Rịa – Vũng Tàu 1 167 900', '1200000'], ['Nghệ An 3 365 200', '3400000']], '1 916 800 → 1 900 000; 1 167 900 → 1 200 000; 3 365 200 → 3 400 000.'],
    [46, 'Luyện tập', 2, 'Số làm tròn được hai trăm nghìn', 'chon', [['Đáp án', 'B', ABCD]], 'A → 100 000; B 190 001 → 200 000; C → 300 000; D → 300 000. Chọn B.'],
  ]);
  A('T14', 'sgk', [
    [47, 'Hoạt động', 1, '>; <; = ? (số có nhiều chữ số)', 'sosanh', [['278 992 000 … 278 999 200', '<', SS], ['200 000 000 … 99 999 999', '>', SS], ['37 338 449 … 37 839 449', '<', SS], ['3 405 000 … 3 000 000 + 400 000 + 5 000', '=', SS], ['3 004 000 … 3 400 000', '<', SS], ['650 700 … 6 000 000 + 500 000 + 7 000', '<', SS]], '278 992 000 < 278 999 200; 200 000 000 > 99 999 999; 37 338 449 < 37 839 449;\n3 405 000 = 3 405 000; 3 004 000 < 3 400 000; 650 700 < 6 507 000.'],
    [48, 'Hoạt động', 2, 'So sánh giá hai căn nhà', 'sosanh', [['Nhà đắt hơn', 'Nhà chú Sáu', ['Nhà bác Ba', 'Nhà chú Sáu']]], '950 000 000 có 9 chữ số, 1 000 000 000 có 10 chữ số → 950 000 000 < 1 000 000 000. Nhà chú Sáu đắt hơn.'],
    [48, 'Hoạt động', 3, 'Việt nói sai ở đâu', 'sosanh', null, 'Việt so chữ số tận cùng là sai. Phải so từ TRÁI sang: hàng chục triệu 3 > 2 nên 37 003 847 > 23 938 399.'],
    [48, 'Luyện tập', 1, 'Gia súc nuôi nhiều nhất, ít nhất', 'sosanh', [['a) Nhiều nhất', 'Lợn', ['Trâu', 'Bò', 'Lợn']], ['b) Ít nhất', 'Trâu', ['Trâu', 'Bò', 'Lợn']]], 'Lợn 22 027 900 (8 chữ số) nhiều nhất. Trâu 2 332 800 < Bò 6 230 500 → trâu ít nhất.'],
    [49, 'Luyện tập', 2, 'Sắp xếp đoàn tàu từ lớn đến bé', 'chon', null, 'So số chữ số trước: 1 000 000 000 (10 chữ số) > 380 000 982 (9 chữ số) > 99 999 999 (8 chữ số). Chọn đoàn tàu xếp đúng thứ tự này.'],
    [49, 'Luyện tập', 3, 'Thẻ số: lập số lớn nhất, bé nhất có chín chữ số', 'so', null, 'Lớn nhất: xếp chữ số từ lớn đến bé. Bé nhất: chữ số nhỏ nhất khác 0 đứng đầu, sau đó các chữ số 0, rồi xếp từ bé đến lớn.'],
    [49, 'Luyện tập', 4, 'Xếp 12 chiếc vòng: lập số lớn nhất', 'so', null, 'Muốn số lớn nhất: dồn nhiều vòng nhất vào hàng cao nhất (hàng trăm triệu), mỗi cột tối đa 9 vòng.'],
  ]);
  A('T15', 'sgk', [
    [50, 'Hoạt động', 1, 'Đ, S? về dãy số tự nhiên', 'so', [['a) 1 000 000 là số tự nhiên lớn nhất', 'S', DS], ['b) 1, 2, 3, 4, 5, … là dãy số tự nhiên', 'S', DS], ['c) Số đầu tiên của dãy là 0', 'Đ', DS], ['d) Liền trước bé hơn liền sau 2 đơn vị', 'Đ', DS]], 'a) S (không có số tự nhiên lớn nhất). b) S (thiếu số 0). c) Đ. d) Đ.'],
    [51, 'Hoạt động', 2, 'Tìm số liền trước', 'so', null, 'Số liền trước = số đó − 1.'],
    [51, 'Hoạt động', 3, 'Sắp xếp từ bé đến lớn', 'sosanh', null, 'So số chữ số trước, rồi so từng hàng từ trái sang.'],
    [51, 'Luyện tập', 1, 'Tìm số liền sau', 'so', null, 'Số liền sau = số đó + 1.'],
    [51, 'Luyện tập', 2, 'Ba số tự nhiên liên tiếp', 'so', [['a) 6, 7, ?', '8'], ['b) 98, ?, 100', '99'], ['c) số đầu', '99999'], ['c) số cuối', '100001']], 'a) 6, 7, 8  b) 98, 99, 100  c) 99 999, 100 000, 100 001'],
    [51, 'Luyện tập', 3, 'Số? (dãy số theo quy luật)', 'so', [['a) ba số tiếp', ['1973,1974,1975']], ['b) ba số tiếp', ['10,12,14']], ['c) ba số tiếp', ['11,13,15']], ['d) ba số tiếp', ['30,35,40']]], 'a) thêm 1: 1 973; 1 974; 1 975\nb) số chẵn, thêm 2: 10; 12; 14\nc) số lẻ, thêm 2: 11; 13; 15\nd) thêm 5: 30; 35; 40'],
    [51, 'Luyện tập', 4, '7 tấm thẻ số 1 951 890: lấy ra một thẻ', 'so', [['a) Số lớn nhất', '951890'], ['b) Số bé nhất', '151890']], 'a) Bỏ thẻ 1 đầu tiên → 951 890 (lớn nhất).\nb) Bỏ thẻ 9 → 151 890 (bé nhất).'],
  ]);
  A('T16', 'sgk', [
    [52, 'Luyện tập', 1, 'Hoàn thành bảng (lớp triệu – nghìn – đơn vị)', 'so', null, 'Viết mỗi chữ số vào đúng hàng; ngược lại ghép các chữ số để viết số. 34 938 060 → 3 | 4 | 9 | 3 | 8 | 0 | 6 | 0 (từ hàng chục triệu).'],
    [52, 'Luyện tập', 2, 'Chữ số gạch chân thuộc hàng nào, lớp nào', 'so', null, LT],
    [52, 'Luyện tập', 3, 'Tìm chữ số thích hợp', 'sosanh', [['a) 92 881 992 < 92 ?51 000', '9'], ['b) 931 201 > 93? 300', '0']], 'a) Cần 92 ?51 000 > 92 881 992 → chữ số ? > 8 → 9.\nb) 930 300 < 931 201 (đúng); 931 300 > 931 201 (sai) → chữ số 0.'],
    [52, 'Luyện tập', 4, 'Giá trị của chữ số 7', 'so', [['182 729 119', '700000'], ['74 810 331', '70000000'], ['3 037 933', '7000'], ['981 381 070', '70']], '182 729 119: 700 000. 74 810 331: 70 000 000. 3 037 933: 7 000. 981 381 070: 70.'],
    [52, 'Luyện tập', 5, 'Di chuyển 2 que tính để có số chín chữ số', 'so', null, 'Thử bớt que ở chữ số có nhiều que để tạo thêm chữ số 1 (2 que). Đếm lại cho đủ 9 chữ số.'],
    [53, 'Luyện tập', 1, '>; <; = ?', 'sosanh', [['73 882 919 … 39 113 031', '>', SS], ['2 500 300 … 2 000 000 + 500 000 + 300', '=', SS], ['22 222 222 … 1 000 000 000', '<', SS], ['4 300 000 … 3 000 000 + 400 000', '>', SS]], '73 882 919 > 39 113 031; 2 500 300 = 2 500 300; 22 222 222 < 1 000 000 000; 4 300 000 > 3 400 000.'],
    [53, 'Luyện tập', 2, 'Số? (dãy số cách đều)', 'so', [['a) hai số tiếp', ['2700000,2800000']], ['b) số còn thiếu ở giữa', '10000000'], ['b) số cuối', '12000000'], ['c) hai số tiếp', ['900000000,1000000000']]], 'a) thêm 100 000: 2 700 000; 2 800 000\nb) thêm 1 000 000: 10 000 000; 12 000 000\nc) thêm 100 000 000: 900 000 000; 1 000 000 000'],
    [53, 'Luyện tập', 3, 'Nêu số mỗi bạn lập được (bàn tính)', 'so', null, 'Đếm số hạt ở từng hàng, viết số theo lớp triệu – nghìn – đơn vị, rồi so sánh.'],
    [54, 'Luyện tập', 4, 'Làm tròn số tiền đến hàng trăm nghìn', 'so', null, 'Nhìn chữ số hàng chục nghìn: < 5 làm tròn xuống, ≥ 5 làm tròn lên; các hàng sau thành 0.'],
    [54, 'Luyện tập', 5, '7 tấm thẻ: lập số bảy chữ số', 'so', null, 'Lớp nghìn không có chữ số 0 và 2 → đặt 0 và 2 vào lớp đơn vị (hoặc hàng triệu nếu được). Thử rồi kiểm tra lại điều kiện.'],
    [54, 'Luyện tập', 6, 'Hai chữ số ở lớp nghìn, ở lớp triệu', 'so', [['Hai chữ số ở lớp nghìn', '45000'], ['Hai chữ số ở lớp triệu', '99405207']], '45 000: lớp nghìn là 45 (hai chữ số). 99 405 207: lớp triệu là 99 (hai chữ số).'],
    [55, 'Luyện tập', 7, 'Số học sinh tiểu học tăng dần', 'sosanh', [['2016 – 2017', '7801560'], ['2017 – 2018', '8041842'], ['2018 – 2019', '8541451'], ['2019 – 2020', '8741545']], 'Xếp bốn số từ bé đến lớn rồi điền lần lượt: 7 801 560; 8 041 842; 8 541 451; 8 741 545.'],
    [55, 'Luyện tập', 8, 'Viên đá ghi 0, 2, 4 để được kết quả đúng', 'sosanh', null, 'So sánh từng hàng từ trái sang; thử đặt 0, 2, 4 vào ô "?" sao cho dấu so sánh đúng.'],
    [55, 'Luyện tập', 9, 'Đếm số cọc từ hải âu đến vẹt biển', 'so', null, 'Đọc số trên cọc đầu và cọc cuối. Số cọc = số cuối − số đầu + 1 (nếu mỗi cọc hơn nhau 1).'],
  ]);
})(window.GV);

/* ===================== VBT BÀI 12–16 ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, SS, DS } = GV.HK1_C;
  const LT = 'Mỗi lớp có 3 hàng. Đếm từ phải sang: lớp đơn vị (đơn vị, chục, trăm) → lớp nghìn → lớp triệu.';
  A('T12', 'vbt', [
    [43, 'Tiết 1', 1, 'Vòng quay: các sự kiện có thể xảy ra', 'so', null, 'Viết theo mẫu: "Nam quay vào vùng ghi số …" cho từng số trên vòng quay.'],
    [43, 'Tiết 1', 2, 'Viết số thành tổng (theo mẫu)', 'so', null, 'Mỗi chữ số kèm đủ chữ số 0 theo hàng; chữ số 0 thì bỏ qua.'],
    [43, 'Tiết 1', 3, 'Chữ số gạch chân thuộc hàng nào, lớp nào', 'so', null, LT],
    [44, 'Tiết 1', 4, 'Giá trị chữ số được gạch chân', 'so', null, 'Giá trị = chữ số × giá trị của hàng.'],
    [44, 'Tiết 2', 1, 'Đ, S? Số 39 064 178', 'so', [['a) Chữ số 3 thuộc lớp triệu', 'Đ', DS], ['b) Chữ số 1 thuộc lớp đơn vị', 'Đ', DS], ['c) Chữ số 6 ở hàng nghìn', 'S', DS], ['d) Chữ số 9 ở hàng triệu', 'Đ', DS]], '39 | 064 | 178: chữ số 6 ở hàng chục nghìn (không phải hàng nghìn).\na) Đ  b) Đ  c) S  d) Đ'],
    [44, 'Tiết 2', 2, 'Số? (bảng các hàng)', 'so', null, 'Viết từng chữ số vào đúng hàng, hoặc ghép các chữ số để viết số.'],
    [44, 'Tiết 2', 3, 'Số? (dãy so sánh)', 'so', null, 'Các số giảm dần theo dấu ">", con tìm số tròn trăm triệu phù hợp.'],
    [45, 'Tiết 2', 4, 'Số thỏa mãn đồng thời ba điều kiện', 'chon', [['Đáp án', 'D', ABCD]], 'A: lớp nghìn 038 có chữ số 3 → loại. B, C: lớp triệu không có chữ số 8 → loại. D: 8 000 000 thỏa mãn cả ba điều kiện.'],
    [45, 'Tiết 2', 5, 'Số lớn nhất, số liền sau, số bé nhất', 'so', [['a) Số lớn nhất có sáu chữ số', '999999'], ['b) Liền sau 999 999 999', '1000000000'], ['c) Số bé nhất có chín chữ số', '100000000']], 'a) 999 999  b) 1 000 000 000  c) 100 000 000'],
    [45, 'Tiết 3', 1, 'Viết số vào chỗ trống (theo lớp)', 'so', null, 'Tách số thành 3 lớp, mỗi lớp 3 chữ số (lớp đầu có thể ít hơn).'],
    [46, 'Tiết 3', 2, 'Chữ số gạch chân thuộc hàng nào, lớp nào', 'so', null, LT],
    [46, 'Tiết 3', 3, 'Số thỏa mãn các điều kiện (chữ số khác nhau…)', 'chon', null, 'Kiểm tra lần lượt từng số với cả ba điều kiện; số nào sai một điều kiện thì loại. Ba mẹ cùng con kiểm tra lại đáp án.'],
    [46, 'Tiết 3', 4, 'Ghép mảnh bìa thành số có chín chữ số', 'so', null, 'Mảnh đứng đầu không được bắt đầu bằng 0; ghép đủ 9 chữ số.'],
  ]);
  A('T13', 'vbt', [
    [47, 'Tiết 1', 1, 'Hàng của chữ số gạch chân; làm tròn', 'so', null, 'a) ' + LT + '\nb) Làm tròn đến hàng đó: nhìn chữ số ngay bên phải, < 5 giữ nguyên, ≥ 5 cộng thêm 1.'],
    [47, 'Tiết 1', 2, '3 873 918 làm tròn đến trăm nghìn; nối', 'chon', [['a)', 'C', ABCD]], 'a) Hàng chục nghìn là 7 ≥ 5 → 3 900 000. Khoanh C.\nb) Nhìn chữ số hàng chục nghìn của từng số để nối.'],
    [48, 'Tiết 1', 3, 'Số tiền bác Ba có thể đã tiêu (khoảng 700 000)', 'chon', [['Đáp án', 'D', ABCD]], '740 000 làm tròn đến hàng trăm nghìn được 700 000. Các số khác làm tròn ra 1 000 000; 600 000; 800 000. Khoanh D.'],
    [48, 'Tiết 1', 4, 'Đánh dấu vị trí số trên tia số', 'so', null, 'Số càng gần đầu nào thì đánh dấu gần đầu đó; nhìn chữ số hàng trăm nghìn để ước lượng.'],
    [48, 'Tiết 1', 5, 'Làm tròn số dân các huyện', 'so', null, 'Nhìn chữ số hàng chục nghìn của mỗi số: < 5 làm tròn xuống, ≥ 5 làm tròn lên.'],
  ]);
  A('T14', 'vbt', [
    [49, 'Tiết 1', 1, 'Đ, S? So sánh số', 'sosanh', [['b) 17 000 000 = 10 000 000 + 7 000 000', 'Đ', DS], ['c) 187 281 399 < 200 000 000', 'Đ', DS], ['d) 1 007 000 > 7 001 000', 'S', DS]], 'b) Đ  c) Đ  d) S (1 007 000 < 7 001 000). Câu a: so từng hàng từ trái sang.'],
    [49, 'Tiết 1', 2, '>; <; = ?', 'sosanh', [['17 837 881 … 17 937 881', '<', SS], ['410 039 339 … 399 999 999', '>', SS], ['40 200 000 … 40 + 200 000', '>', SS], ['780 000 000 … 700 000 000 + 80 000 000', '=', SS]], '17 837 881 < 17 937 881; 410 039 339 > 399 999 999; 40 200 000 > 200 040; 780 000 000 = 780 000 000.'],
    [49, 'Tiết 1', 3, 'Khoanh số lớn hơn trong mỗi cặp', 'sosanh', [['10 000 000 và 99 999 999', '99 999 999', ['10 000 000', '99 999 999']], ['81 716 771 và 81 761 771', '81 761 771', ['81 716 771', '81 761 771']], ['376 727 119 và 187 177 918', '376 727 119', ['376 727 119', '187 177 918']]], 'Số nhiều chữ số hơn thì lớn hơn; bằng nhau thì so từ trái sang.'],
    [49, 'Tiết 1', 4, 'Giá du lịch công ty nào rẻ hơn', 'giaitoan', [['Công ty rẻ hơn', 'Công ty B', ['Công ty A', 'Công ty B']], ['Rẻ hơn (đồng)', '2501000']], 'Bài giải\nVì 15 999 000 < 18 500 000 nên giá dịch vụ của công ty B rẻ hơn.\nCông ty B rẻ hơn số tiền là:\n18 500 000 − 15 999 000 = 2 501 000 (đồng)\nĐáp số: Công ty B; 2 501 000 đồng.'],
    [50, 'Tiết 2', 1, 'Sắp xếp các số', 'sosanh', [['a) Số lớn nhất', '198837881'], ['a) Số bé nhất', '983918']], 'a) 198 837 881; 80 000 281; 8 000 281; 983 918.\nb) 983 918; 8 000 281; 80 000 281; 198 837 881.'],
    [50, 'Tiết 2', 2, 'Sản phẩm bán nhiều nhất, ít nhất', 'sosanh', null, 'So các số trong bảng: số chữ số trước, rồi từng hàng từ trái sang.'],
    [50, 'Tiết 2', 3, 'Ghép ba tấm thẻ: số chín chữ số lớn nhất', 'so', null, 'Thử đặt thẻ có chữ số đầu lớn nhất lên trước, rồi so các cách ghép.'],
    [50, 'Tiết 2', 4, 'Cắt, ghép tờ giấy: số chín chữ số bé nhất', 'so', null, 'Cố gắng để mảnh bắt đầu bằng chữ số nhỏ nhất (khác 0) đứng đầu. Thử vài cách cắt rồi so sánh.'],
  ]);
  A('T15', 'vbt', [
    [51, 'Tiết 1', 1, 'Dãy số tự nhiên (điền chỗ chấm)', 'so', [['b) Số tự nhiên bé nhất', '0'], ['c) Hơn kém nhau mấy đơn vị', '1']], 'a) từ bé đến lớn  b) 0  c) 1'],
    [51, 'Tiết 1', 2, 'Số thích hợp vào chỗ chấm (dãy liên tiếp)', 'so', [['a) hai số', ['1981,1985']], ['b) hai số', ['2023,2026']]], 'a) 1 981; 1 982; 1 983; 1 984; 1 985; 1 986\nb) 2 021; 2 022; 2 023; 2 024; 2 025; 2 026'],
    [51, 'Tiết 1', 3, 'Viết từ lớn đến bé', 'sosanh', [['Số lớn nhất', '818000'], ['Số bé nhất', '10873']], '818 000; 193 039; 19 381; 10 873.'],
    [51, 'Tiết 1', 4, 'Dãy 2, 12, 22, …: hơn mấy đơn vị; số thứ 10', 'so', [['a) Hơn số trước', '10'], ['b) Số thứ 10', '92']], 'a) 10 đơn vị.\nb) 62 (thứ 7), 72 (thứ 8), 82 (thứ 9), 92 (thứ 10).'],
    [52, 'Tiết 2', 1, 'Viết số liền sau', 'so', null, 'Số liền sau = số đó + 1.'],
    [52, 'Tiết 2', 2, 'Số thích hợp (theo quy luật)', 'so', [['a) hai số tiếp', ['14,16']], ['c) hai số tiếp', ['56,67']]], 'a) thêm 2: 14; 16.  c) thêm 11: 56; 67.  b) con tìm quy luật rồi viết tiếp.'],
    [52, 'Tiết 2', 3, 'Xóa 2 chữ số của 8 192 022', 'so', [['a) Số lớn nhất', '92022'], ['b) Số bé nhất', '12022']], 'a) Xóa 8 và 1 → 92 022 (lớn nhất).\nb) Xóa 8 và 9 → 12 022 (bé nhất).'],
    [52, 'Tiết 2', 4, 'Hai số trên bảng', 'so', [['Số bé', '999'], ['Số lớn', '1001']], 'Thêm 1 000 vào giữa thì được ba số liên tiếp: 999; 1 000; 1 001. Hai số trên bảng là 999 và 1 001.'],
  ]);
  A('T16', 'vbt', [
    [53, 'Tiết 1', 1, 'Số? (bảng các hàng)', 'so', null, 'Viết từng chữ số vào đúng hàng, hoặc ghép các chữ số để viết số.'],
    [53, 'Tiết 1', 2, 'Giá trị chữ số được gạch chân', 'so', null, 'Giá trị = chữ số × giá trị của hàng.'],
    [53, 'Tiết 1', 3, 'Chữ số thích hợp (so sánh)', 'sosanh', [['a) 85 178 663 < 85 17… 662', '9'], ['b) chỗ chấm thứ nhất', '9'], ['b) chỗ chấm thứ hai', '9']], 'a) 85 179 662 > 85 178 663 → chữ số 9.\nb) 1 829 831 < 1 829 908 < 1 922 000 → cả hai chỗ đều là 9.'],
    [53, 'Tiết 1', 4, 'Ghép ba tấm thẻ thành số chín chữ số', 'so', null, 'Thẻ đứng đầu không bắt đầu bằng 0; ghép đủ 9 chữ số.'],
    [53, 'Tiết 1', 5, 'Di chuyển một que tính: số lớn nhất', 'so', null, 'Thử chuyển que để chữ số hàng cao nhất to lên (ví dụ 1 → 7). Xếp que thật để thử.'],
    [54, 'Tiết 2', 1, '>; <; = ?', 'sosanh', [['73 817 199 … 83 716 190', '<', SS], ['1 800 003 … 1 000 000 + 800 000 + 3', '=', SS], ['9 068 817 … 9 100 000', '<', SS], ['5 000 009 … 9 000 000 + 5', '<', SS]], '73 817 199 < 83 716 190; 1 800 003 = 1 800 003; 9 068 817 < 9 100 000; 5 000 009 < 9 000 005.'],
    [54, 'Tiết 2', 2, 'Số thích hợp (dãy cách đều)', 'so', [['a) số thứ hai', '1500000'], ['a) số thứ năm', '3000000'], ['b) số thứ ba', '2999998'], ['b) số thứ năm', '3000000']], 'a) thêm 500 000: 1 000 000; 1 500 000; 2 000 000; 2 500 000; 3 000 000; 3 500 000.\nb) thêm 1: …; 2 999 998; 2 999 999; 3 000 000; 3 000 001.'],
    [54, 'Tiết 2', 3, 'Bác Ba làm tròn tiền công đến hàng nào', 'chon', [['Đáp án', 'D', ABCD]], '485 000 làm tròn đến hàng trăm nghìn được 500 000 (đến hàng chục nghìn chỉ được 490 000). Khoanh D.'],
    [54, 'Tiết 2', 4, 'Ghép 8 mảnh giấy thành 4 số', 'so', null, 'Ghép sao cho mỗi số có đủ các lớp, mảnh đầu không bắt đầu bằng 0.'],
    [55, 'Tiết 2', 5, 'Hai số tự nhiên liên tiếp viết cạnh nhau thành số bảy chữ số', 'so', [['Số thứ nhất', '999'], ['Số thứ hai', '1000']], '999 và 1 000 viết cạnh nhau được 9 991 000 (bảy chữ số).'],
    [55, 'Tiết 3', 1, 'Một chữ số ở lớp triệu; hai chữ số ở lớp nghìn', 'so', [['Một chữ số ở lớp triệu', '1372695'], ['Hai chữ số ở lớp nghìn', '17695']], '1 372 695: lớp triệu là 1. 17 695: lớp nghìn là 17.'],
    [55, 'Tiết 3', 2, 'Sắp xếp số lít nước máy bay chở', 'sosanh', null, 'Đọc số trên từng máy bay, xếp từ bé đến lớn.'],
    [56, 'Tiết 3', 3, 'Chữ số thích hợp vào chỗ chấm', 'sosanh', [['2 345 …01 = 23… 5 701: chỗ thứ nhất', '7'], ['chỗ thứ hai', '4'], ['456 218 > 456 2…8', '0'], ['1 000 000 < 1 000 00… < 1 000 002', '1']], '2 345 701 = 2 345 701; 456 218 > 456 208; 1 000 000 < 1 000 001 < 1 000 002.'],
    [56, 'Tiết 3', 4, 'Số bị lấp trên cột cây số', 'so', null, 'Các cột cách đều nhau: tìm khoảng cách giữa hai cột đã biết rồi suy ra số ở giữa.'],
    [56, 'Tiết 3', 5, 'Ghép chữ số theo vòng đời chuồn chuồn', 'so', null, 'Sắp xếp theo thứ tự thời gian, chữ số 3 đứng ngay trước 7, chữ số 5 đứng cuối.'],
  ]);
})(window.GV);

/* ===================== BÀI 17–21 (SGK) ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD } = GV.HK1_C;
  const TK = ['Thế kỉ X', 'Thế kỉ XIII', 'Thế kỉ XIV', 'Thế kỉ XVII', 'Thế kỉ XIX', 'Thế kỉ XX', 'Thế kỉ XXI', 'Thế kỉ XXIII'];
  const DOI = 'Bậc thang khối lượng: tấn → tạ → yến → kg, mỗi bậc gấp 10. Lớn → nhỏ: nhân; nhỏ → lớn: chia. "4 yến 5 kg": đổi 4 yến ra kg rồi cộng thêm 5 kg.';
  const DT = 'Đơn vị diện tích: m² → dm² → cm² → mm², mỗi bậc gấp 100.';
  A('T17', 'sgk', [
    [56, 'Hoạt động', 1, 'Chọn số cân nặng thích hợp với mỗi con vật', 'so', null, 'Con vật nhỏ (như mèo) khoảng 4 kg; con vật to dần chọn 4 yến (40 kg), 4 tạ (400 kg); con voi khoảng 4 tấn.'],
    [57, 'Hoạt động', 2, 'Số? (đổi yến, tạ, tấn)', 'so', [['2 yến = ? kg', '20'], ['20 kg = ? yến', '2'], ['3 tạ = ? kg', '300'], ['4 tạ = ? yến', '40'], ['2 tấn = ? kg', '2000'], ['3 tấn = ? tạ', '30']], DOI + '\na) 20 kg; 2 yến  b) 300 kg; 3 tạ; 40 yến; 4 tạ  c) 2 000 kg; 2 tấn; 30 tạ; 3 tấn'],
    [57, 'Hoạt động', 3, 'Tính (có đơn vị đo)', 'so', [['a) 45 tấn − 18 tấn', '27'], ['b) 17 tạ + 36 tạ', '53'], ['c) 25 yến × 4', '100'], ['d) 138 tấn : 3', '46']], 'Tính như số bình thường, viết thêm đơn vị.\na) 27 tấn  b) 53 tạ  c) 100 yến  d) 46 tấn'],
    [57, 'Hoạt động', 4, 'Voi con nặng khoảng 120 kg (làm tròn đến chục)', 'chon', [['Đáp án', 'B', ABCD]], 'A = 130 kg; B = 117 kg → làm tròn 120 kg; C = 102 kg → 100 kg; D = 109 kg → 110 kg. Chọn B.'],
    [57, 'Luyện tập', 1, 'Xác định cân nặng mỗi con vật', 'so', null, '1 tấn = 1 000 kg < 1 300 kg < 2 tấn = 2 000 kg. Hươu cao cổ ở giữa → 1 300 kg. Con "nhẹ hơn hươu" nặng 1 tấn; con "nặng hơn hươu" nặng 2 tấn.'],
    [58, 'Luyện tập', 2, 'Số? (đổi đơn vị kép)', 'so', [['a) 4 yến 5 kg', '45'], ['b) 5 tạ 5 kg', '505'], ['c) 6 tấn 40 kg', '6040'], ['d) 3 tạ 2 yến (yến)', '32'], ['e) 5 tấn 2 tạ (tạ)', '52'], ['g) 4 tấn 50 yến (yến)', '450']], DOI + '\na) 45 kg  b) 505 kg  c) 6 040 kg  d) 32 yến  e) 52 tạ  g) 450 yến'],
    [58, 'Luyện tập', 3, 'Câu đúng về con vật sau ô cửa', 'chon', [['Đáp án', 'C', ['A', 'B', 'C']]], 'A sai (bò nặng 2 tạ = 200 kg, và chỉ "có thể"). B sai (dê đen 30 kg). C đúng: dê trắng 6 yến = 60 kg.'],
    [58, 'Luyện tập', 4, 'Xe chở thêm 90 thùng na dai được không', 'giaitoan', [['Xe còn chở thêm được (kg)', '400'], ['90 thùng nặng (kg)', '450'], ['Chở được không?', 'Không', ['Có', 'Không']]], 'Bài giải\nĐổi: 7 tạ = 700 kg.\nXe còn chở thêm được số ki-lô-gam là:\n700 − 300 = 400 (kg)\n90 thùng na dai cân nặng là:\n5 × 90 = 450 (kg)\nVì 450 > 400 nên xe không chở thêm được 90 thùng na dai.'],
    [59, 'Luyện tập', 5, 'Cân nặng chim cánh cụt con', 'giaitoan', [['Chim con (kg)', '20']], '1 tạ = 100 kg. Chim cánh cụt con nặng: 100 − 80 = 20 (kg).'],
    [59, 'Luyện tập', 6, 'Tính (yến, tạ, tấn)', 'so', [['a) 124 tấn + 76 tấn', '200'], ['b) 365 yến − 199 yến', '166'], ['c) 20 tấn × 5', '100'], ['d) 2 400 tạ : 8', '300']], 'a) 200 tấn  b) 166 yến  c) 100 tấn  d) 300 tạ'],
    [59, 'Luyện tập', 7, 'Voi con 150 kg đi qua cây cầu nào', 'so', null, 'Đổi số ghi trên mỗi cầu ra kg. Voi chỉ đi qua cầu chịu được từ 150 kg trở lên; nối các cầu đó thành đường đi.'],
    [59, 'Luyện tập', 8, 'Ba người qua sông, thuyền chở tối đa 1 tạ', 'so', null, '1 tạ = 100 kg. Ghép đôi được: 50 + 45 = 95; 52 + 45 = 97 (52 + 50 = 102 thì quá).\nCách đi: người 50 kg và 45 kg sang trước; người 45 kg quay về; người 52 kg sang một mình; người 50 kg quay về; người 50 kg và 45 kg sang. Xong!'],
  ]);
  A('T18', 'sgk', [
    [60, 'Hoạt động', 1, 'Hoàn thành bảng đọc – viết (dm²)', 'so', [['Ba trăm bốn mươi đề-xi-mét vuông', '340'], ['Năm nghìn đề-xi-mét vuông', '5000']], '340 dm²; 1 005 dm² đọc là "Một nghìn không trăm linh năm đề-xi-mét vuông"; 5 000 dm².'],
    [61, 'Hoạt động', 2, 'Số? (dm² và cm²)', 'so', [['3 dm² = ? cm²', '300'], ['300 cm² = ? dm²', '3'], ['6 dm² = ? cm²', '600'], ['6 dm² 50 cm² = ? cm²', '650']], DT + '\n300 cm²; 3 dm²; 600 cm²; 6 dm²; 650 cm².'],
    [61, 'Hoạt động', 3, 'So sánh diện tích hình vuông và hình chữ nhật', 'chon', null, 'Đổi cạnh về cùng đơn vị (2 dm = 20 cm), tính diện tích từng hình rồi so sánh.'],
    [62, 'Hoạt động', 1, 'Chọn số đo phù hợp với cách đọc', 'so', [['Bốn mươi ba mét vuông', '43 m²', ['43 m²', '43 dm²', '43 cm²', '260 m²']], ['Hai trăm sáu mươi mét vuông', '260 m²', ['43 m²', '43 dm²', '43 cm²', '260 m²']], ['Bốn mươi ba đề-xi-mét vuông', '43 dm²', ['43 m²', '43 dm²', '43 cm²', '260 m²']]], '43 m²; 260 m²; 43 dm²; 43 cm².'],
    [62, 'Hoạt động', 2, 'Số đo diện tích phù hợp với đồ vật', 'so', [['Mặt bàn', '1 m²', ['3 dm²', '1 m²', '6 cm²']], ['Cục tẩy', '6 cm²', ['3 dm²', '1 m²', '6 cm²']], ['Bìa sách', '3 dm²', ['3 dm²', '1 m²', '6 cm²']]], 'Mặt bàn: 1 m². Cục tẩy: 6 cm². Bìa sách: 3 dm².'],
    [62, 'Hoạt động', 3, 'Số? (m² và dm²)', 'so', [['1 m² = ? dm²', '100'], ['5 m² = ? dm²', '500'], ['500 dm² = ? m²', '5'], ['1 m² 50 dm² = ? dm²', '150'], ['4 m² 20 dm² = ? dm²', '420'], ['3 m² 9 dm² = ? dm²', '309']], DT + '\na) 100; 500; 5  b) 150; 420; 309'],
    [63, 'Hoạt động', 1, 'Hoàn thành bảng đọc – viết (mm²)', 'so', [['Hai trăm linh tư mi-li-mét vuông', '204'], ['Mười nghìn mi-li-mét vuông', '10000']], '204 mm²; 2 040 mm² đọc là "Hai nghìn không trăm bốn mươi mi-li-mét vuông"; 10 000 mm².'],
    [63, 'Hoạt động', 2, 'Số? (cm² và mm²)', 'so', [['1 cm² = ? mm²', '100'], ['2 cm² = ? mm²', '200'], ['200 mm² = ? cm²', '2'], ['1 cm² 30 mm² = ? mm²', '130'], ['8 cm² 5 mm² = ? mm²', '805'], ['7 cm² 14 mm² = ? mm²', '714']], 'a) 100; 200; 2  b) 130; 805; 714'],
    [63, 'Hoạt động', 3, 'Diện tích một nhãn vở khoảng', 'chon', [['Đáp án', 'B', ABCD]], 'Nhãn vở to cỡ vài ngón tay → khoảng 15 cm². Chọn B.'],
    [64, 'Luyện tập', 1, 'Diện tích tấm pin ghép từ hai tấm 1 m²', 'chon', [['Đáp án', 'B', ABCD]], 'Hai tấm vuông cạnh 1 m có diện tích 1 m² + 1 m² = 2 m² = 200 dm². Chọn B.'],
    [64, 'Luyện tập', 2, 'Hình nào là phòng khách nhà Nam', 'so', null, 'Tính diện tích từng hình. Hai hình có diện tích bằng nhau là nhà Mai và nhà Việt; hình còn lại là nhà Nam.'],
    [64, 'Luyện tập', 3, 'Số tấm gỗ lát sàn phòng 3 m × 3 m', 'giaitoan', [['Diện tích sàn (dm²)', '900'], ['Diện tích 1 tấm gỗ (dm²)', '5'], ['Số tấm gỗ', '180']], 'Bài giải\nĐổi: 3 m = 30 dm.\nDiện tích mặt sàn là:\n30 × 30 = 900 (dm²)\nDiện tích một tấm gỗ là:\n5 × 1 = 5 (dm²)\nSố tấm gỗ cần dùng là:\n900 : 5 = 180 (tấm)\nĐáp số: 180 tấm gỗ.'],
  ]);
  A('T19', 'sgk', [
    [67, 'Hoạt động', 1, 'Số? (giây, phút, thế kỉ, năm)', 'so', [['3 phút = ? giây', '180'], ['180 giây = ? phút', '3'], ['4 thế kỉ = ? năm', '400'], ['400 năm = ? thế kỉ', '4']], 'a) 60 giây; 180 giây; 1 phút; 3 phút  b) 100 năm; 400 năm; 1 thế kỉ; 4 thế kỉ'],
    [67, 'Hoạt động', 2, 'Năm sinh nhân vật thuộc thế kỉ nào', 'so', [['Trần Hưng Đạo (1228)', 'Thế kỉ XIII', TK], ['Nguyễn Trãi (1380)', 'Thế kỉ XIV', TK], ['Phan Bội Châu (1867)', 'Thế kỉ XIX', TK], ['Đinh Bộ Lĩnh (924)', 'Thế kỉ X', TK]], 'Bỏ hai chữ số cuối rồi cộng thêm 1: 1228 → 12 + 1 = XIII; 1380 → XIV; 1867 → XIX; 924 → 9 + 1 = X.'],
    [67, 'Hoạt động', 3, 'Năm Canh Tý tiếp theo sau 1900', 'so', [['Năm đó', '1960'], ['Thế kỉ', 'Thế kỉ XX', TK]], '1900 + 60 = 1960. Năm 1960 thuộc thế kỉ XX.'],
    [67, 'Luyện tập', 1, 'Số? (ngày, giờ, tuần, phút, giây)', 'so', [['5 ngày = ? giờ', '120'], ['2 tuần = ? ngày', '14'], ['4 giờ 10 phút = ? phút', '250'], ['2 giờ = ? phút', '120'], ['28 ngày = ? tuần', '4'], ['2 phút 11 giây = ? giây', '131']], '1 ngày = 24 giờ; 1 tuần = 7 ngày; 1 giờ = 60 phút; 1 phút = 60 giây.\na) 120 giờ; 14 ngày; 250 phút  b) 120 phút; 4 tuần; 131 giây'],
    [68, 'Luyện tập', 2, 'Năm thành lập Sài Gòn, thuộc thế kỉ nào', 'giaitoan', [['Năm thành lập', '1698'], ['Thế kỉ', 'Thế kỉ XVII', TK]], 'Thành phố được thành lập năm: 1998 − 300 = 1698. Năm 1698 thuộc thế kỉ XVII.'],
    [68, 'Luyện tập', 3, 'Chọn thời gian cho mỗi sự việc', 'so', [['Nam chạy 100 m', '20 giây', ['20 giây', '1 giờ', '78 năm']], ['Chuyến bay Hà Nội – Đà Nẵng', '1 giờ', ['20 giây', '1 giờ', '78 năm']], ['Tuổi cây gỗ đỏ', '78 năm', ['20 giây', '1 giờ', '78 năm']]], 'Nam chạy 100 m: 20 giây. Chuyến bay: 1 giờ. Tuổi cây gỗ đỏ: 78 năm.'],
    [68, 'Luyện tập', 4, 'Số chuyến bay từ 2001 đến hết 2009', 'giaitoan', [['Số năm', '9'], ['Số chuyến bay', '3600']], 'Từ đầu năm 2001 đến hết năm 2009 có 9 năm.\nSố chuyến bay: 400 × 9 = 3 600 (chuyến).'],
    [68, 'Luyện tập', 5, 'Năm nhuận của thế kỉ XXI', 'so', [['a) Số năm nhuận', '24'], ['b) Năm cuối thế kỉ XX', '2000']], 'a) 2004, 2008, …, 2096: cứ 4 năm một lần → (2096 − 2004) : 4 + 1 = 24 năm nhuận.\nb) Năm cuối cùng của thế kỉ XX là năm 2000.'],
  ]);
  A('T20', 'sgk', [
    [69, 'Luyện tập 1', 1, 'Cân nặng cát mịn; tổng có đủ 1 tạ không', 'chon', null, 'Đọc số trên mỗi bao, đổi về cùng đơn vị (1 yến = 10 kg; 1 tạ = 100 kg) rồi cộng và so sánh.'],
    [69, 'Luyện tập 1', 2, 'Diện tích tấm bìa vuông cạnh 3 dm', 'chon', [['Đáp án', 'C', ABCD]], '3 × 3 = 9 (dm²). Chọn C (9 dm²).'],
    [69, 'Luyện tập 1', 3, 'Chai nào lọc nước nhanh nhất', 'so', [['Chai cần ít thời gian nhất', 'Chai C', ['Chai A', 'Chai B', 'Chai C']]], 'Đổi ra giây: A = 250 giây; B = 4 phút = 240 giây; C = 3 phút 50 giây = 230 giây. Chai C nhanh nhất.'],
    [70, 'Luyện tập 1', 4, 'Tự làm chai lọc nước ở nhà', 've', null, 'Làm cùng ba mẹ, bấm giờ xem lọc 100 ml nước hết bao nhiêu giây.'],
    [70, 'Luyện tập 2', 1, 'Tấm gỗ biển tên trại; vị trí dựng trại', 'chon', [['a) Diện tích tấm gỗ khoảng', 'C', ABCD]], 'a) Biển tên trại cỡ một mặt bàn nhỏ → khoảng 40 dm². Chọn C.\nb) Tính diện tích từng vị trí (dài × rộng) rồi chọn vị trí lớn nhất.'],
    [70, 'Luyện tập 2', 2, 'Mua 3 bộ dây đèn: dùng tờ tiền nào', 'chon', [['Tổng tiền (đồng)', '100000']], '30 000 + 34 000 + 36 000 = 100 000 (đồng). Chọn tờ 100 000 đồng.'],
    [71, 'Luyện tập 2', 3, 'Trò chơi mua bán', 've', null, 'Cộng giá các đồ chọn mua, đưa tiền và tính tiền thừa = tiền đưa − tiền phải trả.'],
    [72, 'Luyện tập 3', 1, 'Giá vé trò chơi cho cả gia đình', 'giaitoan', null, 'Giá vé 1 lượt × số người trong gia đình = tổng số tiền.'],
    [72, 'Luyện tập 3', 2, 'Cân nặng con vật em thích (đổi ra kg)', 'so', [['6 yến 6 kg = ? kg', '66'], ['1 tấn 200 kg = ? kg', '1200']], '6 yến 6 kg = 66 kg; 1 tấn 200 kg = 1 200 kg.'],
    [72, 'Luyện tập 3', 3, 'Diện tích khu vườn hoa hồng', 'chon', null, 'Đọc các kích thước trên hình, tính diện tích (dài × rộng), chọn đáp án đúng.'],
    [72, 'Luyện tập 3', 4, 'Cây trồng năm 1864 thuộc thế kỉ nào', 'so', [['Thế kỉ', 'Thế kỉ XIX', TK]], '1864 → 18 + 1 = XIX.'],
  ]);
  A('T21', 'sgk', [
    [73, 'Luyện tập 1', 1, 'Số? (đổi đơn vị diện tích)', 'so', [['8 m² = ? dm²', '800'], ['800 dm² = ? m²', '8'], ['2 dm² = ? cm²', '200'], ['3 cm² = ? mm²', '300']], 'a) 800 dm²; 8 m²  b) 200 cm²; 2 dm²  c) 300 mm²; 3 cm²'],
    [73, 'Luyện tập 1', 2, 'Số? (đổi đơn vị khối lượng)', 'so', [['7 yến 3 kg', '73'], ['2 yến 5 kg', '25'], ['4 tạ 15 kg', '415'], ['3 tạ 3 yến (yến)', '33'], ['5 tấn (yến)', '500'], ['1 tấn 89 kg', '1089']], 'a) 73 kg; 25 kg  b) 415 kg; 33 yến  c) 500 yến; 1 089 kg'],
    [73, 'Luyện tập 1', 3, 'Thửa ruộng 4 000 m² chia bốn phần', 'giaitoan', [['a) Mỗi phần (m²)', '1000'], ['b) Thu hoạch (tạ)', '28']], 'a) 4 000 : 4 = 1 000 (m²).\nb) 4 000 m² gồm 4 lần 1 000 m², thu được 7 × 4 = 28 (tạ thóc).'],
    [74, 'Luyện tập 1', 4, 'Nam chạy hai vòng hết bao nhiêu giây', 'giaitoan', [['Một vòng (giây)', '150'], ['Hai vòng (giây)', '300']], '2 phút 30 giây = 120 + 30 = 150 giây. Hai vòng: 150 × 2 = 300 (giây).'],
    [74, 'Luyện tập 1', 5, 'Chọn cân nặng thích hợp cho đồ vật', 'so', null, 'Nghĩ thật: gói nhỏ khoảng 500 g; bao gạo khoảng 5 yến; xe tải lớn 50 tạ; con tàu thủy khoảng 5 000 tấn.'],
    [74, 'Luyện tập 2', 1, 'Số? (thế kỉ – năm, phút – giây)', 'so', [['5 thế kỉ = ? năm', '500'], ['500 năm = ? thế kỉ', '5'], ['5 phút = ? giây', '300'], ['300 giây = ? phút', '5']], '500 năm; 5 thế kỉ; 300 giây; 5 phút.'],
    [74, 'Luyện tập 2', 2, 'Cân nặng con vật trong thực tế', 'so', null, 'Con vật nhỏ xíu (côn trùng, chim sâu) chỉ vài gam; mèo khoảng vài ki-lô-gam; voi vài tấn.'],
    [75, 'Luyện tập 2', 3, 'Diện tích bảng mạch máy tính', 'giaitoan', null, 'Đọc chiều dài, chiều rộng trên hình (cùng đơn vị cm), diện tích = dài × rộng (cm²).'],
    [75, 'Luyện tập 2', 4, 'Số đo diện tích phù hợp với bề mặt', 'so', null, 'Bề mặt nhỏ (con tem) → mm²; mặt bàn → dm²; sân bóng, mảnh vườn lớn → m².'],
    [75, 'Luyện tập 2', 5, 'Kỉ niệm 500 năm động cơ hơi nước (1782)', 'giaitoan', [['Năm kỉ niệm', '2282'], ['Thế kỉ', 'Thế kỉ XXIII', TK]], '1782 + 500 = 2282. Năm 2282 thuộc thế kỉ XXIII.'],
  ]);
})(window.GV);

/* ===================== VBT BÀI 17–20 ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, DS } = GV.HK1_C;
  const TK = ['Thế kỉ I', 'Thế kỉ X', 'Thế kỉ XIII', 'Thế kỉ XIV', 'Thế kỉ XIX', 'Thế kỉ XX', 'Thế kỉ XXI'];
  A('T17', 'vbt', [
    [57, 'Tiết 1', 1, 'Nối con vật với số đo cân nặng', 'so', null, 'Con vật nhỏ → số đo nhỏ (kg); con vật to → yến, tạ; con vật rất to → tấn.'],
    [57, 'Tiết 1', 2, 'Đổi yến, tạ, tấn', 'so', [['3 yến = ? kg', '30'], ['2 tạ = ? kg', '200'], ['6 tạ = ? yến', '60'], ['8 tấn = ? kg', '8000'], ['23 tấn = ? tạ', '230'], ['6 tấn = ? yến', '600']], 'a) 30 kg; 3 yến  b) 200 kg; 2 tạ; 60 yến; 6 tạ  c) 8 000 kg; 8 tấn; 230 tạ; 600 yến'],
    [57, 'Tiết 1', 3, 'Tính (có đơn vị đo)', 'so', [['a) 25 tấn + 75 tấn', '100'], ['b) 100 tạ − 42 tạ', '58'], ['c) 125 yến × 4', '500'], ['d) 384 yến : 3', '128']], 'a) 100 tấn  b) 58 tạ  c) 500 yến  d) 128 yến'],
    [57, 'Tiết 1', 4, 'Hà mã nặng bằng 2 tấn và nửa cân nặng của nó', 'chon', [['Đáp án', 'D', ABCD]], 'Một nửa cân nặng của hà mã là 2 tấn → cả con nặng 2 × 2 = 4 tấn = 4 000 kg. Khoanh D.'],
    [58, 'Tiết 2', 1, 'Xác định cân nặng ba con vật (200 kg, 6 tạ, 5 tấn)', 'so', null, 'Đổi về kg: 200 kg < 600 kg (6 tạ) < 5 000 kg (5 tấn). Đọc lời các con vật để biết con nào nhẹ nhất, nặng nhất.'],
    [58, 'Tiết 2', 2, 'Đổi đơn vị kép', 'so', [['a) 5 yến 5 kg', '55'], ['b) 8 tạ 20 kg', '820'], ['c) 4 tấn 60 kg', '4060'], ['d) 3 tạ 17 yến (yến)', '47'], ['e) 7 tấn 3 tạ (tạ)', '73'], ['g) 3 tấn 70 yến (yến)', '370']], 'a) 55 kg  b) 820 kg  c) 4 060 kg  d) 30 + 17 = 47 yến  e) 73 tạ  g) 300 + 70 = 370 yến'],
    [58, 'Tiết 2', 3, 'Câu đúng về vòng quay may mắn', 'chon', [['Đáp án', 'C', ['A', 'B', 'C']]], 'A sai (2 yến = 20 kg). B sai (không chắc chắn). C đúng: không có táo xanh nên không thể nhận được. Khoanh C.'],
    [58, 'Tiết 2', 4, 'Xe chở nhiều nhất bao nhiêu thùng sách', 'giaitoan', [['4 tạ = ? kg', '400'], ['Số thùng nhiều nhất', '50']], 'Bài giải\nĐổi: 4 tạ = 400 kg.\nChiếc xe có thể chở được nhiều nhất số thùng sách là:\n400 : 8 = 50 (thùng)\nĐáp số: 50 thùng sách.'],
    [59, 'Tiết 3', 1, 'Khỉ và ngựa vằn nặng 3 tạ 3 yến', 'giaitoan', [['Khỉ nặng (kg)', '35']], '3 tạ 3 yến = 330 kg. Khỉ nặng: 330 − 295 = 35 (kg).'],
    [59, 'Tiết 3', 2, 'Tính (có đơn vị đo)', 'so', [['a) 215 tạ − 47 tạ', '168'], ['b) 150 yến + 75 yến', '225'], ['c) 500 kg × 4', '2000'], ['d) 1 204 tấn : 4', '301']], 'a) 168 tạ  b) 225 yến  c) 2 000 kg  d) 301 tấn'],
    [59, 'Tiết 3', 3, 'Bò 225 kg đi qua cây cầu nào', 'so', null, 'Đổi số trên mỗi cầu ra kg; tô các cầu ghi số lớn hơn 225 kg và nối được từ bờ này sang bờ kia.'],
    [59, 'Tiết 3', 4, 'Bốn người qua sông, thuyền tối đa 1 tạ', 'so', null, '1 tạ = 100 kg. Cặp đi được: 45 + 46; 45 + 54; 45 + 55; 46 + 54.\nCách đi: 45 kg và 46 kg sang; 45 kg quay về; 45 kg và 54 kg sang; 45 kg quay về; 45 kg và 55 kg sang. Xong!'],
  ]);
  A('T18', 'vbt', [
    [60, 'Tiết 1', 1, 'Hoàn thành bảng đọc – viết (dm²)', 'so', null, 'Đọc số trước rồi đọc "đề-xi-mét vuông"; viết số rồi viết "dm²".'],
    [60, 'Tiết 1', 2, 'So sánh diện tích hình P và Q', 'chon', null, 'Đếm số ô vuông của mỗi hình (hoặc tính dài × rộng) rồi so sánh.'],
    [61, 'Tiết 1', 3, 'Đổi dm² và cm²', 'so', [['4 dm² = ? cm²', '400'], ['400 cm² = ? dm²', '4'], ['3 dm² 27 cm² = ? cm²', '327']], '1 dm² = 100 cm².\n4 dm² = 400 cm²; 400 cm² = 4 dm²; 3 dm² 27 cm² = 327 cm².'],
    [61, 'Tiết 1', 4, 'Diện tích mỗi tấm bìa hình vuông', 'giaitoan', [['Cạnh hình vuông (cm)', '10'], ['Diện tích (cm²)', '100']], 'Bài giải\nCắt tấm bìa dài 30 cm, rộng 10 cm thành 3 hình vuông bằng nhau thì cạnh mỗi hình vuông là:\n30 : 3 = 10 (cm)\nDiện tích mỗi tấm bìa hình vuông là:\n10 × 10 = 100 (cm²)\nĐáp số: 100 cm².'],
    [61, 'Tiết 2', 1, 'Nối số đo với cách đọc', 'so', null, '46 dm²: bốn mươi sáu đề-xi-mét vuông; 346 m²: ba trăm bốn mươi sáu mét vuông; 46 cm²: bốn mươi sáu xăng-ti-mét vuông.'],
    [62, 'Tiết 2', 2, 'Nối đồ vật với số đo diện tích', 'so', null, 'Đồ vật nhỏ → cm²; đồ vật vừa → dm²; mặt rộng như sàn, bảng → m².'],
    [62, 'Tiết 2', 3, 'Đổi m² và dm²', 'so', [['3 m² = ? dm²', '300'], ['400 dm² = ? m²', '4'], ['2 m² 5 dm² = ? dm²', '205'], ['4 m² 39 dm² = ? dm²', '439'], ['6 m² 14 dm² = ? dm²', '614']], '1 m² = 100 dm².\na) 300 dm²; 4 m²  b) 205 dm²; 439 dm²; 614 dm²'],
    [62, 'Tiết 2', 4, 'Diện tích vườn dưa hấu', 'giaitoan', [['50 dm = ? m', '5'], ['Diện tích (m²)', '100']], 'Bài giải\nĐổi: 50 dm = 5 m.\nDiện tích khu vườn dưa hấu là:\n20 × 5 = 100 (m²)\nĐáp số: 100 m².'],
    [62, 'Tiết 3', 1, 'Hoàn thành bảng đọc – viết (mm²)', 'so', [['Hai mươi tám mi-li-mét vuông', '28'], ['Sáu trăm hai mươi sáu mi-li-mét vuông', '626'], ['Hai nghìn không trăm năm mươi…', '2050']], '28 mm²; 626 mm²; 2 050 mm².'],
    [63, 'Tiết 3', 2, 'Đổi cm² và mm²', 'so', [['8 cm² = ? mm²', '800'], ['800 mm² = ? cm²', '8'], ['2 cm² 20 mm² = ? mm²', '220'], ['3 cm² 15 mm² = ? mm²', '315']], '1 cm² = 100 mm².\na) 800 mm²; 8 cm²  b) 220 mm²; 315 mm²'],
    [63, 'Tiết 3', 3, 'Diện tích mặt trên chiếc gọt bút chì', 'chon', [['Đáp án', 'B', ABCD]], 'Gọt bút chì nhỏ cỡ đầu ngón tay → khoảng 8 cm². Khoanh B.'],
    [63, 'Tiết 3', 4, 'Diện tích chi tiết máy', 'giaitoan', null, 'Chia hình thành các hình chữ nhật nhỏ, tính diện tích từng hình (mm²) rồi cộng lại.'],
    [63, 'Tiết 4', 1, 'Ghép hai hình vuông cạnh 2 cm', 'so', [['Diện tích hình chữ nhật (cm²)', '8']], 'Hình chữ nhật dài 4 cm, rộng 2 cm: 4 × 2 = 8 (cm²). (Hoặc 4 + 4 = 8 cm².)'],
    [64, 'Tiết 4', 2, 'Phòng khách nhà Bình', 'chon', null, 'Tính diện tích và chu vi từng hình. Hai phòng có diện tích bằng nhau; phòng có chu vi bé hơn là nhà Bình.'],
    [64, 'Tiết 4', 3, 'Diện tích phần không tô màu', 'giaitoan', null, 'Diện tích phần không tô màu = diện tích cả hình − diện tích phần tô màu.'],
    [65, 'Tiết 4', 4, 'Số lít sơn để sơn bức tường 5 m × 4 m', 'giaitoan', [['Diện tích tường (m²)', '20'], ['Số lít sơn', '4']], 'Bài giải\nDiện tích bức tường là:\n5 × 4 = 20 (m²)\nChú Tư cần dùng số lít sơn là:\n20 : 5 = 4 (l)\nĐáp số: 4 l sơn.'],
  ]);
  A('T19', 'vbt', [
    [66, 'Tiết 1', 1, 'Đổi phút – giây, thế kỉ – năm', 'so', [['2 phút = ? giây', '120'], ['120 giây = ? phút', '2'], ['3 thế kỉ = ? năm', '300'], ['300 năm = ? thế kỉ', '3']], 'a) 60 giây; 1 phút; 120 giây; 2 phút  b) 100 năm; 1 thế kỉ; 300 năm; 3 thế kỉ'],
    [66, 'Tiết 1', 2, 'Nối sự kiện với thế kỉ', 'so', [['Lên Mặt Trăng (1969)', 'Thế kỉ XX', TK], ['Đào kênh nhà Lê (983)', 'Thế kỉ X', TK], ['Hai Bà Trưng khởi nghĩa (40)', 'Thế kỉ I', TK]], '1969 → XX; 983 → X; năm 40 → I.'],
    [66, 'Tiết 1', 3, 'Năm Ất Dậu tiếp theo sau 1225', 'so', [['Năm đó', '1285'], ['Thế kỉ', 'Thế kỉ XIII', TK]], '1225 + 60 = 1285 → thế kỉ XIII.'],
    [66, 'Tiết 1', 4, 'Rô-bốt vặn 24 con ốc vít', 'chon', [['Đáp án', 'B', ['A', 'B', 'C']]], '2 × 24 = 48 (giây). Khoanh B.'],
    [66, 'Tiết 1', 5, '365 ngày = … tuần … ngày', 'so', [['Số tuần', '52'], ['Số ngày dư', '1']], '365 : 7 = 52 (dư 1) → 365 ngày = 52 tuần 1 ngày.'],
    [67, 'Tiết 2', 1, 'Đổi tuần, ngày, giờ, phút, giây', 'so', [['6 tuần = ? ngày', '42'], ['6 giờ 5 phút = ? phút', '365'], ['1 phút 45 giây = ? giây', '105'], ['26 giờ = … ngày … giờ (số ngày)', '1'], ['26 giờ: số giờ dư', '2']], '6 tuần = 42 ngày; 6 giờ 5 phút = 365 phút; 1 phút 45 giây = 105 giây; 26 giờ = 1 ngày 2 giờ.\n(1 tuần = 7 ngày = 168 giờ.)'],
    [67, 'Tiết 2', 2, 'Năm vùng đất Thuận Hoá được đặt tên', 'giaitoan', [['Năm', '1306'], ['Thế kỉ', 'Thế kỉ XIV', TK]], '2006 − 700 = 1306 → thế kỉ XIV.'],
    [67, 'Tiết 2', 3, 'Nối thời gian với sự việc', 'so', [['Gấp xong áo sơ mi', '25 giây', ['4 giờ', '5 thế kỉ', '25 giây']], ['Lái xe Hà Nội – Cao Bằng', '4 giờ', ['4 giờ', '5 thế kỉ', '25 giây']], ['Tuổi cá mập Greenland già nhất', '5 thế kỉ', ['4 giờ', '5 thế kỉ', '25 giây']]], 'Gấp áo: 25 giây. Lái xe: 4 giờ. Cá mập: 5 thế kỉ.'],
    [67, 'Tiết 2', 4, 'Thu hoạch bông từ 2009 đến hết 2023', 'giaitoan', [['Số năm', '15'], ['Số tạ bông', '45']], 'Từ đầu 2009 đến hết 2023 có: 2023 − 2009 + 1 = 15 (năm). Thu được: 3 × 15 = 45 (tạ bông).'],
    [67, 'Tiết 2', 5, 'Tổng số ngày năm 2024, 2025, 2026', 'giaitoan', [['Tổng số ngày', '1096']], '366 + 365 + 365 = 1 096 (ngày).'],
  ]);
  A('T20', 'vbt', [
    [68, 'Tiết 1', 1, 'Cân nặng bốn bao đất mùn; Đ, S', 'chon', [['a)', 'B', ABCD], ['b) Hai túi sỏi và ba bao vụn gỗ là 7 yến 5 kg', 'Đ', DS]], 'a) 120 kg = 1 tạ 2 yến. Khoanh B.\nb) 30 + 45 = 75 kg = 7 yến 5 kg → Đ.'],
    [68, 'Tiết 1', 2, 'Chọn khu đất, tính diện tích', 'giaitoan', null, 'Đọc kích thước khu đất em chọn, tính diện tích = dài × rộng (m²).'],
    [69, 'Tiết 1', 3, 'Giàn tưới chậm nhất', 'chon', [['Đáp án', 'B', ['A', 'B', 'C']]], 'Đổi ra giây: giàn 1 = 360 giây; giàn 2 = 500 giây; giàn 3 = 370 giây. Chậm nhất là giàn 2. Khoanh B.'],
    [69, 'Tiết 1', 4, 'Năm 1854: thế kỉ nào; có phải năm nhuận', 'so', [['a) Thế kỉ', 'Thế kỉ XIX', TK], ['b) 1854 là năm nhuận', 'S', DS]], 'a) 1854 → thế kỉ XIX.\nb) 1854 : 4 = 463 (dư 2), không chia hết cho 4 → không phải năm nhuận → S.'],
    [69, 'Tiết 2', 1, 'Diện tích cái sân khoảng', 'chon', [['Đáp án', 'D', ABCD]], 'Cái sân rộng như một căn phòng lớn → khoảng 40 m². Khoanh D.'],
    [69, 'Tiết 2', 2, 'Bể nước xây năm 2018', 'so', [['a) Thế kỉ', 'Thế kỉ XXI', TK]], 'a) 2018 → thế kỉ XXI.\nb) Lấy năm nay trừ 2018.'],
    [70, 'Tiết 2', 3, 'Mua ống nhựa tưới vườn', 'giaitoan', [['a) Số mét ống', '10'], ['Số tiền (đồng)', '100000']], 'a) 2 + 4 + 1 + 3 = 10 (m).\nb) 10 000 × 10 = 100 000 (đồng) → khoanh tờ tiền đủ 100 000 đồng.'],
    [70, 'Tiết 2', 4, 'Việc làm trong 90 giây', 've', null, 'Ví dụ: gấp 2 chiếc áo, cất gọn giày dép, so đũa, lau bàn.'],
    [70, 'Tiết 3', 1, 'Chọn mua lon hay chai nước ngọt', 'giaitoan', null, 'Lựa chọn 1: 8 lon × 375 ml = 3 000 ml = 3 l, giá 18 000 × 8 = 144 000 đồng.\nLựa chọn 2: 3 chai × 1 250 ml = 3 750 ml, giá 29 000 × 3 = 87 000 đồng.'],
    [71, 'Tiết 3', 2, 'Sàn nhà chịu được tối đa 18 yến', 'so', [['Số ki-lô-gam', '180']], '18 yến = 180 kg.'],
    [71, 'Tiết 3', 3, 'Diện tích cánh cửa và phần bị khoét', 'giaitoan', null, 'Diện tích cánh cửa = dài × rộng. Phần khoét = diện tích 1 ô × 4.'],
    [71, 'Tiết 3', 4, 'Thời gian gấp 8 chú ngựa và 6 chú vẹt', 'giaitoan', [['Tổng số giây', '1200']], '8 × 90 + 6 × 80 = 720 + 480 = 1 200 (giây).'],
  ]);
})(window.GV);

(function (GV) {
  const A = GV.HK1_ADD;
  A('T21', 'vbt', [
    [72, 'Tiết 1', 1, 'Đổi đơn vị diện tích', 'so', [['6 m² = ? dm²', '600'], ['600 dm² = ? m²', '6'], ['4 cm² = ? mm²', '400'], ['7 m² 15 dm² = ? dm²', '715'], ['5 cm² 4 mm² = ? mm²', '504']], 'a) 600 dm²; 6 m²  b) 400 mm²; 4 cm²  c) 715 dm²; 504 mm²'],
    [72, 'Tiết 1', 2, 'Đổi đơn vị khối lượng', 'so', [['8 yến 7 kg', '87'], ['5 yến 2 kg', '52'], ['1 tạ 30 kg', '130'], ['2 tạ 5 yến (yến)', '25'], ['9 tấn (tạ)', '90'], ['2 tấn 13 kg', '2013']], 'a) 87 kg; 52 kg  b) 130 kg; 25 yến  c) 90 tạ; 2 013 kg'],
    [72, 'Tiết 1', 3, 'Vườn 5 000 m² chia năm phần; thu đậu nành', 'giaitoan', [['a) Mỗi phần (m²)', '1000'], ['b) Số yến đậu nành', '80']], 'a) 5 000 : 5 = 1 000 (m²).\nb) 5 phần, mỗi phần thu 160 kg: 160 × 5 = 800 (kg) = 80 yến.'],
    [72, 'Tiết 1', 4, 'Lột vỏ 7 con tôm', 'giaitoan', [['Số giây', '42']], 'Bài giải\nChị Dung cần số giây để lột vỏ 7 con tôm là:\n6 × 7 = 42 (giây)\nĐáp số: 42 giây.'],
    [73, 'Tiết 1', 5, 'Đo và tính diện tích nhãn vở', 've', null, 'Dùng thước đo chiều dài, chiều rộng (cm), diện tích = dài × rộng (cm²).'],
    [73, 'Tiết 2', 1, 'Đổi thế kỉ – năm, phút – giây', 'so', [['9 thế kỉ = ? năm', '900'], ['3 phút = ? giây', '180'], ['900 năm = ? thế kỉ', '9'], ['67 giây: số phút', '1'], ['67 giây: số giây dư', '7']], 'a) 900 năm; 180 giây  b) 9 thế kỉ; 67 giây = 1 phút 7 giây'],
    [73, 'Tiết 2', 2, 'Thóc còn lại và tiền bán vịt', 'giaitoan', [['Thóc còn lại (kg)', '90'], ['Tiền bán vịt (đồng)', '170000']], '2 tạ = 200 kg; 8 yến = 80 kg. Sau khi bán: 200 − 80 = 120 (kg).\n10 con vịt ăn hết: 3 × 10 = 30 (kg). Còn lại: 120 − 30 = 90 (kg thóc).\nTiền bán 2 con vịt: 85 000 × 2 = 170 000 (đồng).'],
    [74, 'Tiết 2', 3, 'Diện tích chi tiết máy', 'giaitoan', null, 'Chia hình thành các hình chữ nhật, tính diện tích từng phần (mm²) rồi cộng (hoặc trừ phần bị khuyết).'],
    [74, 'Tiết 2', 4, 'Nối diện tích với mỗi vật', 'so', null, 'Sổ tay → cm²; màn hình ti vi → dm²; mảnh đất → m².'],
    [74, 'Tiết 2', 5, 'Kỉ niệm 500 năm bộ sách (1809)', 'giaitoan', [['Năm kỉ niệm', '2309']], '1809 + 500 = 2309 → thế kỉ XXIV.'],
  ]);
})(window.GV);

/* ===================== BÀI 22–26 (SGK) ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, DS } = GV.HK1_C;
  const TH = 'Số lớn = (Tổng + Hiệu) : 2; Số bé = (Tổng − Hiệu) : 2. Vẽ sơ đồ hai đoạn thẳng, đoạn dài hơn một khúc bằng hiệu.';
  A('T22', 'sgk', [
    [77, 'Hoạt động', 1, 'Xô nào chứa nhiều sữa nhất, ít nhất', 'so', null, 'Tính kết quả phép cộng trên từng chiếc xô, rồi so sánh các kết quả.'],
    [77, 'Hoạt động', 2, 'Đặt tính rồi tính', 'dattinh', [['3 246 + 4 721', '7967'], ['47 282 + 2 514', '49796'], ['139 820 + 240 134', '379954'], ['482 824 + 420 546', '903370']], '3 246 + 4 721 = 7 967\n47 282 + 2 514 = 49 796\n139 820 + 240 134 = 379 954\n482 824 + 420 546 = 903 370'],
    [77, 'Hoạt động', 3, 'Vệ tinh màu đỏ bay được bao nhiêu mét', 'giaitoan', [['201 km = ? m', '201000'], ['Vệ tinh đỏ (m)', '675000']], 'Bài giải\nĐổi: 201 km = 201 000 m.\nTrong 1 phút, vệ tinh màu đỏ bay được quãng đường dài là:\n474 000 + 201 000 = 675 000 (m)\nĐáp số: 675 000 m.'],
    [78, 'Luyện tập', 1, 'Đặt tính rồi tính', 'dattinh', [['5 839 + 712', '6551'], ['548 393 + 28 110', '576503'], ['319 256 + 378 028', '697284']], '5 839 + 712 = 6 551\n548 393 + 28 110 = 576 503\n319 256 + 378 028 = 697 284'],
    [78, 'Luyện tập', 2, 'Với 100 000 đồng mua cặp sách và đồ dùng nào', 'chon', [['Đáp án', 'B', ['A', 'B', 'C']]], 'Cặp 90 000 + vở 9 500 = 99 500 ≤ 100 000 ✓. Cặp + bút máy = 114 600; cặp + thước = 105 000 (quá). Chọn B.'],
    [78, 'Luyện tập', 3, 'Tìm chữ số thích hợp (phép cộng đặt tính)', 'so', null, 'Đi từ hàng đơn vị sang trái, mỗi cột tìm chữ số còn thiếu, nhớ cộng "nhớ 1".'],
    [78, 'Luyện tập', 4, 'Cào cào nhảy: tổng các số trên đốt tre', 'so', null, 'Mỗi bước nhảy qua hai đốt → đánh dấu các đốt cào cào dừng lại, cộng các số trên những đốt đó.'],
  ]);
  A('T23', 'sgk', [
    [80, 'Hoạt động', 1, 'Đặt tính rồi tính (trừ)', 'dattinh', [['36 724 − 3 291', '33433'], ['637 891 − 412 520', '225371'], ['895 332 − 282 429', '612903']], '36 724 − 3 291 = 33 433\n637 891 − 412 520 = 225 371\n895 332 − 282 429 = 612 903'],
    [80, 'Hoạt động', 2, 'Muỗi đập cánh nhiều hơn ong bao nhiêu lần', 'giaitoan', [['Số lần nhiều hơn', '120000']], 'Bài giải\nTrong 5 phút, muỗi đập cánh nhiều hơn ong số lần là:\n180 000 − 60 000 = 120 000 (lần)\nĐáp số: 120 000 lần.'],
    [80, 'Hoạt động', 3, 'Máy bay nào chứa nhiều nhiên liệu hơn', 'giaitoan', [['Máy bay nhiều hơn', 'Màu xanh', ['Màu xanh', 'Màu hồng']], ['Nhiều hơn (lít)', '215023']], 'Bài giải\nVì 240 373 > 25 350 nên khoang của máy bay màu xanh chứa nhiều hơn và nhiều hơn:\n240 373 − 25 350 = 215 023 (l)\nĐáp số: Máy bay màu xanh; 215 023 l.'],
    [81, 'Luyện tập', 1, 'Số? (số bị trừ, số trừ, hiệu)', 'so', [['Hiệu cột 1', '511221'], ['Hiệu cột 2', '327261'], ['Số trừ cột 3', '201000'], ['Số bị trừ cột 4', '679000']], 'Hiệu = số bị trừ − số trừ; số trừ = số bị trừ − hiệu; số bị trừ = hiệu + số trừ.\n538 239 − 27 018 = 511 221; 347 287 − 20 026 = 327 261; 432 000 − 231 000 = 201 000; 452 000 + 227 000 = 679 000.'],
    [81, 'Luyện tập', 2, 'Tìm chữ số thích hợp (phép trừ đặt tính)', 'so', null, 'Đi từ hàng đơn vị sang trái; nhớ "mượn 10" và "trả 1" ở hàng kế bên.'],
    [81, 'Luyện tập', 3, 'Tiền vé xem phim, trả lại Rô-bốt', 'giaitoan', [['Tiền vé cả năm bạn', '370000'], ['Tiền trả lại', '130000']], 'Bài giải\nTiền vé của cả năm bạn là:\n320 000 + 50 000 = 370 000 (đồng)\nNgười bán vé phải trả lại Rô-bốt số tiền là:\n500 000 − 370 000 = 130 000 (đồng)\nĐáp số: 130 000 đồng.'],
    [81, 'Luyện tập', 4, 'Xóa một chữ số của 2 130 574', 'so', [['a) Số lớn nhất', '230574'], ['a) Số bé nhất', '130574'], ['b) Hiệu', '100000']], 'a) Xóa chữ số 1 → 230 574 (lớn nhất). Xóa chữ số 2 → 130 574 (bé nhất).\nb) 230 574 − 130 574 = 100 000.'],
  ]);
  A('T24', 'sgk', [
    [83, 'Hoạt động', 1, 'Số? (đổi chỗ các số hạng)', 'so', [['279 + 450', '729'], ['462 + 7 142', '7604'], ['4 763 + 56', '4819']], 'Đổi chỗ các số hạng, tổng không đổi: 729; 7 604; 4 819.'],
    [83, 'Hoạt động', 2, 'Những thanh nào dài bằng nhau', 'so', null, 'Thanh nào gồm cùng các đoạn a, b, c (dù xếp thứ tự khác) thì dài bằng nhau.'],
    [83, 'Hoạt động', 3, 'Tính bằng cách thuận tiện (theo mẫu)', 'thuantien', [['a) 30 + 192 + 70', '292'], ['b) 50 + 794 + 50', '894'], ['c) 75 + 219 + 25', '319'], ['d) 425 + 199 + 175', '799']], 'a) 30 + 70 + 192 = 100 + 192 = 292\nb) 50 + 50 + 794 = 100 + 794 = 894\nc) 75 + 25 + 219 = 100 + 219 = 319\nd) 425 + 175 + 199 = 600 + 199 = 799'],
    [85, 'Luyện tập', 1, 'Tính bằng cách thuận tiện', 'thuantien', [['a) 68 + 207 + 3', '278'], ['b) 25 + 159 + 75', '259'], ['c) 1 + 99 + 340', '440'], ['d) 372 + 290 + 10 + 28', '700']], 'a) 68 + (207 + 3) = 68 + 210 = 278\nb) (25 + 75) + 159 = 100 + 159 = 259\nc) (1 + 99) + 340 = 100 + 340 = 440\nd) (372 + 28) + (290 + 10) = 400 + 300 = 700'],
    [85, 'Luyện tập', 2, '(a + b) + c với a = 1 975, b = 1 991, c = 2 025', 'bieuthuc', [['Giá trị', '5991']], 'Mẹo: (a + b) + c = a + (b + c) hoặc ghép 1 975 + 2 025 = 4 000.\n1 975 + 2 025 + 1 991 = 4 000 + 1 991 = 5 991.'],
    [85, 'Luyện tập', 3, 'Tìm số hoặc chữ thích hợp', 'so', [['a)', '487'], ['b)', '1975'], ['c)', 'b'], ['d)', '74']], 'a) 746 + 487 = 487 + 746  b) 1 975 + 304 = 304 + 1 975\nc) a + b + 23 = a + (b + 23)  d) 26 + c + 74 = (26 + 74) + c'],
    [85, 'Luyện tập', 4, 'Tính bằng cách thuận tiện', 'thuantien', [['a) 92 + 74 + 26', '192'], ['b) 12 + 14 + 16 + 18', '60'], ['c) 592 + 99 + 208', '899'], ['d) 60 + 187 + 40 + 13', '300']], 'a) 92 + (74 + 26) = 92 + 100 = 192\nb) (12 + 18) + (14 + 16) = 30 + 30 = 60\nc) (592 + 208) + 99 = 800 + 99 = 899\nd) (60 + 40) + (187 + 13) = 100 + 200 = 300'],
    [85, 'Luyện tập', 5, 'Biểu thức với mỗi sơ đồ (a = 15, b = 7)', 'bieuthuc', [['a + b + 5', '27'], ['a + (b + 5)', '27']], 'a + b + 5 = 15 + 7 + 5 = 27; a + (b + 5) = 15 + 12 = 27. Hai biểu thức bằng nhau (tính chất kết hợp).'],
    [85, 'Luyện tập', 6, 'Quãng đường từ nhà Việt đến nhà Nam', 'giaitoan', [['Quãng đường (m)', '475']], 'Bài giải\nQuãng đường Việt cần đi dài là:\n182 + 75 + 218 = 475 (m)\n(Mẹo: 182 + 218 = 400, rồi cộng 75.)\nĐáp số: 475 m.'],
  ]);
  A('T25', 'sgk', [
    [87, 'Luyện tập', 1, 'Trứng gà, trứng vịt (tổng 80, hiệu 10)', 'giaitoan', [['Trứng gà', '45'], ['Trứng vịt', '35']], TH + '\nBài giải\nSố quả trứng gà là:\n(80 + 10) : 2 = 45 (quả)\nSố quả trứng vịt là:\n45 − 10 = 35 (quả)\nĐáp số: Trứng gà 45 quả; trứng vịt 35 quả.'],
    [87, 'Luyện tập', 2, 'Tuổi Mai và em Mi (tổng 15, hơn 3)', 'giaitoan', [['Mai (tuổi)', '9'], ['Mi (tuổi)', '6']], 'Bài giải\nTuổi của Mai là:\n(15 + 3) : 2 = 9 (tuổi)\nTuổi của Mi là:\n9 − 3 = 6 (tuổi)\nĐáp số: Mai 9 tuổi; Mi 6 tuổi.'],
    [87, 'Luyện tập', 3, 'Lớp học võ: bạn nữ, bạn nam', 'giaitoan', [['Bạn nữ', '15'], ['Bạn nam', '25']], 'Bài giải\nSố bạn nữ là:\n(40 − 10) : 2 = 15 (bạn)\nSố bạn nam là:\n15 + 10 = 25 (bạn)\nĐáp số: 15 bạn nữ; 25 bạn nam.'],
    [87, 'Luyện tập', 4, 'Hai đợt tham quan làng nghề', 'giaitoan', [['Đợt thứ nhất', '95'], ['Đợt thứ hai', '80']], 'Bài giải\nSố học sinh đợt thứ nhất là:\n(175 + 15) : 2 = 95 (học sinh)\nSố học sinh đợt thứ hai là:\n95 − 15 = 80 (học sinh)\nĐáp số: Đợt 1: 95 học sinh; đợt 2: 80 học sinh.'],
    [87, 'Luyện tập', 5, 'Hình chữ nhật chu vi 40 cm, dài hơn rộng 4 cm', 'giaitoan', [['Nửa chu vi (cm)', '20'], ['Chiều dài (cm)', '12'], ['Chiều rộng (cm)', '8']], 'Bài giải\nNửa chu vi (tổng chiều dài và chiều rộng) là:\n40 : 2 = 20 (cm)\nChiều dài hình chữ nhật là:\n(20 + 4) : 2 = 12 (cm)\nChiều rộng hình chữ nhật là:\n12 − 4 = 8 (cm)\nĐáp số: Chiều dài 12 cm; chiều rộng 8 cm.'],
    [87, 'Luyện tập', 6, 'Hai số lẻ liên tiếp có tổng 20', 'giaitoan', [['Số bé', '9'], ['Số lớn', '11']], 'Hai số lẻ liên tiếp hơn kém nhau 2 (hiệu = 2).\nSố lớn: (20 + 2) : 2 = 11. Số bé: 11 − 2 = 9.'],
  ]);
  A('T26', 'sgk', [
    [88, 'Luyện tập 1', 1, 'Tính nhẩm', 'tinhnham', [['1 000 000 + 600 000 − 200 000', '1400000'], ['200 000 + 400 000 − 30 000', '570000'], ['20 000 000 + (4 000 + 400 000)', '20404000'], ['1 000 000 + (90 000 − 70 000)', '1020000']], 'a) 1 400 000; 570 000  b) 20 404 000; 1 020 000'],
    [88, 'Luyện tập 1', 2, 'Đ, S? (các phép tính đặt sẵn)', 'dattinh', [['a) 298 391 220 + 200 000 = 498 391 220', 'S', DS], ['b) 8 685 920 − 685 920 = 8 000 000', 'Đ', DS], ['c) 3 123 000 + 209 000 = 3 126 000', 'S', DS], ['d) 83 881 329 + 109 452 = 83 990 781', 'Đ', DS]], 'a) S — đặt tính lệch cột; đúng là 298 591 220.\nb) Đ.\nc) S — đúng là 3 332 000.\nd) Đ.\n(Con nhìn lại các số trong sách: nếu dấu phép tính khác, tính lại theo đúng dấu trong sách.)'],
    [88, 'Luyện tập 1', 3, 'Giải ô số: năm sinh nhà toán học Lê Văn Thiêm', 'bieuthuc', null, 'Tính lần lượt từng biểu thức (trong ngoặc trước, cộng trừ từ trái sang). Mỗi kết quả cho một chữ số của năm sinh.'],
    [88, 'Luyện tập 1', 4, 'Mai và Mi tiết kiệm (tổng 80 000, hiệu 10 000)', 'giaitoan', [['Mai (đồng)', '45000'], ['Mi (đồng)', '35000']], 'Bài giải\nSố tiền Mai tiết kiệm được là:\n(80 000 + 10 000) : 2 = 45 000 (đồng)\nSố tiền em Mi tiết kiệm được là:\n45 000 − 10 000 = 35 000 (đồng)\nĐáp số: Mai 45 000 đồng; Mi 35 000 đồng.'],
    [89, 'Luyện tập 2', 1, 'Đặt tính rồi tính', 'dattinh', [['83 738 + 12 533', '96271'], ['137 736 + 902 138', '1039874'], ['96 271 − 83 738', '12533'], ['1 039 874 − 902 138', '137736']], '96 271; 1 039 874; 12 533; 137 736.\n(Để ý: phép trừ chính là "thử lại" của phép cộng ở trên!)'],
    [89, 'Luyện tập 2', 2, 'Tính bằng cách thuận tiện', 'thuantien', [['a) 73 833 + 3 992 − 3 833', '73992'], ['b) 85 600 + 2 500 − 5 600', '82500'], ['c) 30 254 + 10 698 + 1 646', '42598']], 'a) (73 833 − 3 833) + 3 992 = 70 000 + 3 992 = 73 992\nb) (85 600 − 5 600) + 2 500 = 80 000 + 2 500 = 82 500\nc) (30 254 + 1 646) + 10 698 = 31 900 + 10 698 = 42 598'],
    [89, 'Luyện tập 2', 3, 'Quỹ nhân ái nhận trong ba ngày', 'giaitoan', [['Tổng số tiền', '156000000']], 'Bài giải\nCả ba ngày quỹ nhận được số tiền là:\n28 500 000 + 47 250 000 + 80 250 000 = 156 000 000 (đồng)\nĐáp số: 156 000 000 đồng.'],
    [89, 'Luyện tập 2', 4, 'Lập đề toán theo sơ đồ (30 kg, hơn 8 kg)', 'giaitoan', [['Số lớn (kg)', '19'], ['Số bé (kg)', '11']], 'Ví dụ đề: Hai bao gạo nặng tất cả 30 kg, bao thứ nhất nặng hơn bao thứ hai 8 kg. Hỏi mỗi bao nặng bao nhiêu ki-lô-gam?\nBao thứ nhất: (30 + 8) : 2 = 19 (kg). Bao thứ hai: 19 − 8 = 11 (kg).'],
    [89, 'Luyện tập 2', 5, 'Đổi chỗ thẻ: từ 178 265 thành 268 157', 'so', [['Số lượt ít nhất', '3']], 'Lượt 1: đổi thẻ 1 và 2 → 278 165. Lượt 2: đổi thẻ 7 và 6 → 268 175. Lượt 3: đổi thẻ 7 và 5 → 268 157. Cần ít nhất 3 lượt.'],
  ]);
})(window.GV);

/* ===================== VBT BÀI 22–25 ===================== */
(function (GV) {
  const A = GV.HK1_ADD;
  const TH = 'Số lớn = (Tổng + Hiệu) : 2; Số bé = (Tổng − Hiệu) : 2.';
  A('T22', 'vbt', [
    [75, 'Tiết 1', 1, 'Tính rồi tô màu kết quả lớn nhất, bé nhất', 'so', null, 'Tính kết quả phép cộng trên từng trang giấy, so sánh rồi tô màu.'],
    [75, 'Tiết 1', 2, 'Đặt tính rồi tính', 'dattinh', [['5 218 + 4 071', '9289'], ['53 728 + 6 251', '59979'], ['152 367 + 437 432', '589799'], ['360 738 + 582 352', '943090']], '9 289; 59 979; 589 799; 943 090.'],
    [75, 'Tiết 1', 3, 'Lượt truy cập trang web hai ngày', 'giaitoan', [['a) Ngày thứ hai', '235595'], ['b) Cả hai ngày', '450977']], 'Bài giải\na) Ngày thứ hai có số lượt truy cập là:\n215 382 + 20 213 = 235 595 (lượt)\nb) Cả hai ngày có số lượt truy cập là:\n215 382 + 235 595 = 450 977 (lượt)\nĐáp số: a) 235 595 lượt; b) 450 977 lượt.'],
    [76, 'Tiết 1', 4, 'Rô-bốt đi trên bảng vuông: số lớn nhất, bé nhất', 'so', null, 'Từ ô trung tâm, mỗi bước đi sang ô chung cạnh. Muốn số lớn nhất: chọn ô có chữ số lớn nhất ở mỗi bước; số bé nhất: chọn chữ số bé nhất (khác 0 ở bước đầu nếu cần).'],
    [77, 'Tiết 2', 1, 'Đặt tính rồi tính', 'dattinh', [['6 705 + 826', '7531'], ['625 280 + 26 342', '651622'], ['627 924 + 128 036', '755960']], '7 531; 651 622; 755 960.'],
    [77, 'Tiết 2', 2, 'Mua đồ chơi với 100 000 đồng', 'chon', null, 'a) Lấy 100 000 trừ giá xe buýt, xem còn đủ mua đồ chơi nào. b) Cộng giá từng cặp, chọn cặp có tổng lớn nhất.'],
    [78, 'Tiết 2', 3, 'Viết chữ số vào ô trống (phép cộng)', 'so', null, 'Đi từ hàng đơn vị sang trái, nhớ "nhớ 1".'],
    [78, 'Tiết 2', 4, 'Chuột túi nhảy bậc thang', 'so', null, 'Mỗi bước nhảy qua hai bậc → đánh dấu các bậc chuột túi dừng, cộng các số trên đó.'],
  ]);
  A('T23', 'vbt', [
    [79, 'Tiết 1', 1, 'Đặt tính rồi tính (trừ)', 'dattinh', [['74 825 − 3 562', '71263'], ['627 395 − 416 343', '211052'], ['687 240 − 563 513', '123727']], '71 263; 211 052; 123 727.'],
    [79, 'Tiết 1', 2, 'Máy bay đi nhiều hơn ô tô bao nhiêu mét', 'giaitoan', [['Số mét', '720000']], '800 000 − 80 000 = 720 000 (m).'],
    [79, 'Tiết 1', 3, 'Tàu nào chở nhiều dầu hơn', 'giaitoan', [['Tàu nhiều hơn', 'Tàu màu trắng', ['Tàu màu trắng', 'Tàu màu đỏ']], ['Nhiều hơn (lít)', '162060']], 'Bài giải\nVì 247 560 > 85 500 nên tàu màu trắng chở nhiều dầu hơn và nhiều hơn:\n247 560 − 85 500 = 162 060 (l)\nĐáp số: Tàu màu trắng; 162 060 l.'],
    [80, 'Tiết 1', 4, 'Cá voi xanh nặng hơn voi bao nhiêu', 'chon', [['Đáp án', 'A', ['A', 'B', 'C']]], '188 230 − 4 500 = 183 730 (kg). Khoanh A.'],
    [80, 'Tiết 2', 1, 'Số? (số bị trừ, số trừ, hiệu)', 'so', [['Hiệu cột 1 (67 232 − 41 320)', '25912']], 'Hiệu = số bị trừ − số trừ; số trừ = số bị trừ − hiệu; số bị trừ = hiệu + số trừ.'],
    [80, 'Tiết 2', 2, 'Viết chữ số vào ô trống (phép trừ)', 'so', null, 'Đi từ hàng đơn vị sang trái, nhớ "mượn 10 – trả 1".'],
    [81, 'Tiết 2', 3, 'Cô Lan mua hoa quả, được trả lại', 'giaitoan', [['Tiền mua (đồng)', '270000'], ['Tiền trả lại (đồng)', '230000']], 'Bài giải\nCô Lan mua hoa quả hết số tiền là:\n150 000 + 120 000 = 270 000 (đồng)\nNgười bán hàng phải trả lại cô Lan số tiền là:\n500 000 − 270 000 = 230 000 (đồng)\nĐáp số: 230 000 đồng.'],
    [81, 'Tiết 2', 4, 'Xóa một chữ số của 7 132 956', 'so', [['Số lớn nhất', '732956'], ['Số bé nhất', '132956'], ['Hiệu', '600000']], 'Xóa chữ số 1 → 732 956 (lớn nhất). Xóa chữ số 7 → 132 956 (bé nhất).\nHiệu: 732 956 − 132 956 = 600 000.'],
  ]);
  A('T24', 'vbt', [
    [82, 'Tiết 1', 1, 'Viết kết quả không cần tính (đổi chỗ số hạng)', 'so', [['918 + 871', '1789'], ['1 949 + 6 311', '8260'], ['8 371 + 84', '8455']], 'Đổi chỗ các số hạng, tổng không đổi: 1 789; 8 260; 8 455.'],
    [82, 'Tiết 1', 2, 'Tô màu biểu thức bằng a + b + c', 'so', null, 'Biểu thức có đúng ba chữ a, b, c cộng với nhau (thứ tự nào cũng được) thì bằng a + b + c.'],
    [82, 'Tiết 1', 3, 'Nối các biểu thức có giá trị bằng nhau', 'so', null, '1 + 2 + … + 7 = 7 + 6 + … + 1; 1 935 + a = a + 1 935; a + b + c + 1 935 = 1 935 + b + a + c; 76 + 54 + 321 = 321 + 76 + 54.'],
    [83, 'Tiết 1', 4, 'Tính bằng cách thuận tiện', 'thuantien', [['a) 8 + 9 + 2', '19'], ['b) 28 + 93 + 72', '193'], ['c) 90 + 76 + 10', '176']], 'a) (8 + 2) + 9 = 19  b) (28 + 72) + 93 = 193  c) (90 + 10) + 76 = 176  d) cộng lần lượt.'],
    [83, 'Tiết 2', 1, 'Tính giá trị biểu thức (theo mẫu bảng)', 'bieuthuc', null, 'Tính (a + b) + c và a + (b + c) với từng dòng, thấy hai kết quả luôn bằng nhau.'],
    [83, 'Tiết 2', 2, 'Tính bằng cách thuận tiện', 'thuantien', [['83 + 450 + 50', '583'], ['25 + 982 + 75', '1082'], ['800 + 381 + 200', '1381'], ['70 + 75 + 30 + 25', '200']], '83 + (450 + 50) = 583; (25 + 75) + 982 = 1 082; (800 + 200) + 381 = 1 381; (70 + 30) + (75 + 25) = 200.'],
    [83, 'Tiết 2', 3, 'Viết số hoặc chữ thích hợp', 'so', [['81 + 3 + a = … + 3 + 81', 'a'], ['a + (b + c) = (a + …) + c', 'b'], ['(92 + 73) + 8 = … + (8 + 92)', '73'], ['a + b + c + d = a + b + (… + d)', 'c']], 'a; b; 73; c.'],
    [84, 'Tiết 2', 4, 'Tính tổng bằng cách thuận tiện', 'thuantien', null, 'Ghép các số "bạn" cho tròn chục, tròn trăm trước.'],
    [84, 'Tiết 3', 1, 'Viết số hoặc chữ thích hợp', 'so', [['a)', '817'], ['b)', '2021'], ['c)', 'a'], ['d)', '13']], 'a) 817 + 819 = 819 + 817  b) 2 021 + 2 022 = 2 022 + 2 021\nc) a + b + c = b + (c + a)  d) 87 + 15 + 13 + 85 = (87 + 13) + (15 + 85)'],
    [84, 'Tiết 3', 2, 'Tính bằng cách thuận tiện', 'thuantien', [['b) 31 + 34 + 36 + 39', '140'], ['c) 700 + 983 + 300', '1983'], ['d) 30 + 40 + 60 + 70', '200']], 'b) (31 + 39) + (34 + 36) = 70 + 70 = 140\nc) (700 + 300) + 983 = 1 983\nd) (30 + 70) + (40 + 60) = 200'],
    [85, 'Tiết 3', 3, 'Giá trị a + b + c + d', 'bieuthuc', [['a)', '2000'], ['b)', '200']], 'a) 400 + 999 + 600 + 1 = (400 + 600) + (999 + 1) = 2 000\nb) 75 + 80 + 20 + 25 = (75 + 25) + (80 + 20) = 200'],
    [85, 'Tiết 3', 4, 'Số ô bán được trong ba ngày', 'giaitoan', [['Tổng số ô', '219']], 'Bài giải\nTrong ba ngày cửa hàng bán được số chiếc ô là:\n75 + 119 + 25 = 219 (chiếc)\n(Mẹo: 75 + 25 = 100.)\nĐáp số: 219 chiếc ô.'],
  ]);
  A('T25', 'vbt', [
    [86, 'Tiết 1', 1, 'Gà và vịt trên sân (tổng 120, hiệu 40)', 'giaitoan', [['Số gà', '80'], ['Số vịt', '40']], TH + '\nBài giải\nSố con gà là:\n(120 + 40) : 2 = 80 (con)\nSố con vịt là:\n80 − 40 = 40 (con)\nĐáp số: 80 con gà; 40 con vịt.'],
    [86, 'Tiết 1', 2, 'Tuổi mẹ và con (tổng 35, hơn 25)', 'giaitoan', [['Mẹ (tuổi)', '30'], ['Con (tuổi)', '5']], 'Bài giải\nTuổi mẹ năm nay là:\n(35 + 25) : 2 = 30 (tuổi)\nTuổi con năm nay là:\n30 − 25 = 5 (tuổi)\nĐáp số: Mẹ 30 tuổi; con 5 tuổi.'],
    [86, 'Tiết 1', 3, 'Chim đậu cành dưới (tổng 28, hiệu 8)', 'giaitoan', [['Cành dưới (con)', '18']], 'Bài giải\nSố chim đậu ở cành dưới là:\n(28 + 8) : 2 = 18 (con)\nĐáp số: 18 con chim.'],
    [87, 'Tiết 2', 1, 'Lớp học võ: nữ nhiều hơn nam 2 bạn', 'giaitoan', [['Bạn nữ', '22'], ['Bạn nam', '20']], 'Bài giải\nSố bạn nữ là:\n(42 + 2) : 2 = 22 (bạn)\nSố bạn nam là:\n22 − 2 = 20 (bạn)\nĐáp số: 22 bạn nữ; 20 bạn nam.'],
    [87, 'Tiết 2', 2, 'Diện tích hình chữ nhật (nửa chu vi 15 cm)', 'giaitoan', [['Chiều dài (cm)', '9'], ['Chiều rộng (cm)', '6'], ['Diện tích (cm²)', '54']], 'Bài giải\nChiều dài hình chữ nhật là:\n(15 + 3) : 2 = 9 (cm)\nChiều rộng hình chữ nhật là:\n9 − 3 = 6 (cm)\nDiện tích hình chữ nhật là:\n9 × 6 = 54 (cm²)\nĐáp số: 54 cm².'],
    [88, 'Tiết 2', 3, 'Ba đợt tham quan (170 học sinh)', 'giaitoan', [['Hai đợt đầu', '120'], ['Đợt thứ nhất', '65'], ['Đợt thứ hai', '55']], 'Bài giải\nSố học sinh đi đợt một và đợt hai là:\n170 − 50 = 120 (học sinh)\nSố học sinh đợt thứ nhất là:\n(120 + 10) : 2 = 65 (học sinh)\nSố học sinh đợt thứ hai là:\n65 − 10 = 55 (học sinh)\nĐáp số: Đợt 1: 65; đợt 2: 55; đợt 3: 50 học sinh.'],
    [88, 'Tiết 2', 4, 'Hai số chẵn liên tiếp có tổng 46', 'giaitoan', [['Số lớn', '24'], ['Số bé', '22']], 'Hai số chẵn liên tiếp hơn kém nhau 2.\nSố lớn: (46 + 2) : 2 = 24. Số bé: 24 − 2 = 22.'],
  ]);
})(window.GV);

(function (GV) {
  const A = GV.HK1_ADD, { DS } = GV.HK1_C;
  A('T26', 'vbt', [
    [89, 'Tiết 1', 1, 'Tính nhẩm', 'tinhnham', [['a) 20 000 000 + 500 000 − 6 000 000', '14500000'], ['b) 7 000 000 + (3 000 000 − 500 000)', '9500000'], ['c) 300 000 − 50 000 + 700 000', '950000'], ['d) 5 000 000 − (40 000 − 30 000)', '4990000']], 'a) 14 500 000  b) 9 500 000  c) 950 000  d) 4 990 000'],
    [89, 'Tiết 1', 2, 'Đ, S? (phép tính đặt sẵn)', 'dattinh', [['a) 9 841 000 − 5 000 = 4 841 000', 'S', DS], ['c) 4 281 004 + 1 205 019 = 5 486 023', 'Đ', DS]], 'a) S — đặt tính lệch cột (đúng: 9 836 000).\nb) Con tự tính lại theo dấu trong sách và so với kết quả.\nc) Đ.'],
    [89, 'Tiết 1', 3, 'Tính rồi tô màu ô số (hình bí ẩn)', 'dattinh', [['81 − 58', '23'], ['16 183 + 39 141', '55324'], ['1 000 000 − 999 905', '95'], ['100 000 000 − 99 999 992', '8'], ['8 279 476 − 7 565 942', '713534']], '81 − 58 = 23; 16 183 + 39 141 = 55 324; 1 000 000 − 999 905 = 95; 100 000 000 − 99 999 992 = 8; 8 279 476 − 7 565 942 = 713 534.\nCác phép tính khác con tính tương tự rồi tô màu.'],
    [90, 'Tiết 1', 4, 'Mai mua hai cuốn sách được giảm giá', 'giaitoan', [['Giá hai cuốn chưa giảm', '250000'], ['Mai phải trả', '220000']], 'Bài giải\nGiá hai cuốn sách khi chưa giảm là:\n125 000 × 2 = 250 000 (đồng)\nMai cần phải trả cửa hàng số tiền là:\n250 000 − 30 000 = 220 000 (đồng)\nĐáp số: 220 000 đồng.'],
    [90, 'Tiết 2', 1, 'Đặt tính rồi tính', 'dattinh', [['87 172 + 18 383', '105555'], ['183 991 + 283 807', '467798'], ['1 824 449 − 482 729', '1341720'], ['48 182 183 − 17 529 092', '30653091']], '105 555; 467 798; 1 341 720; 30 653 091.'],
    [90, 'Tiết 2', 2, 'Tính bằng cách thuận tiện', 'thuantien', [['a)', '959498118'], ['b) 78 000 + 18 298 + 2 000', '98298']], 'a) (981 827 110 − 81 827 110) + 59 498 118 = 900 000 000 + 59 498 118 = 959 498 118\nb) (78 000 + 2 000) + 18 298 = 80 000 + 18 298 = 98 298'],
    [91, 'Tiết 2', 3, 'Lập đề toán theo sơ đồ (tổng 42 tuổi, anh hơn em 12)', 'giaitoan', [['Tuổi anh', '27'], ['Tuổi em', '15']], 'Ví dụ đề: Tổng số tuổi của hai anh em là 42 tuổi, anh hơn em 12 tuổi. Hỏi mỗi người bao nhiêu tuổi?\nTuổi anh: (42 + 12) : 2 = 27 (tuổi). Tuổi em: 27 − 12 = 15 (tuổi).'],
    [91, 'Tiết 2', 4, 'Cô Huyền mua rồi bán máy', 'giaitoan', [['Sau khi mua còn', '8750000'], ['Sau khi bán có', '12000000']], 'Bài giải\nSau khi mua máy, cô Huyền còn lại số tiền là:\n11 500 000 − 2 750 000 = 8 750 000 (đồng)\nSau khi bán máy, cô Huyền có số tiền là:\n8 750 000 + 3 250 000 = 12 000 000 (đồng)\nĐáp số: 12 000 000 đồng.'],
    [92, 'Tiết 2', 5, 'Đổi chỗ thẻ: 20 150 808 thành 80 080 215', 'so', [['Số lượt ít nhất', '3']], 'Có thể làm trong 3 lượt, ví dụ:\n20 150 808 → đổi thẻ 2 (đầu) với thẻ 8 (cuối): 80 150 802\n→ đổi thẻ 1 với thẻ 0: 80 050 812 … con thử tiếp sao cho mỗi lượt đưa ít nhất một thẻ về đúng chỗ. Ít nhất cần 3 lượt.'],
    [92, 'Tiết 3', 1, 'Đặt tính rồi tính', 'dattinh', [['87 819 993 − 17 903 987', '69916006'], ['9 813 441 − 807 290', '9006151']], '69 916 006; 9 006 151.'],
    [92, 'Tiết 3', 2, 'Hóa đơn nào tính sai giá tiền', 'chon', null, 'Cộng lại giá các món trong từng hóa đơn, so với tổng tiền ghi trên hóa đơn.'],
  ]);
})(window.GV);

/* ===================== BÀI 27–30 (SGK) ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { DS } = GV.HK1_C;
  const EK = 'Đặt góc vuông của ê-ke trùng với chỗ hai đường cắt nhau, một cạnh ê-ke trùng một đường. Nếu cạnh kia của ê-ke trùng đường còn lại → vuông góc.';
  const VE_VG = 'Bước 1: đặt một cạnh góc vuông của ê-ke trùng đường thẳng AB, cạnh góc vuông thứ hai đi qua điểm H. Bước 2: kẻ theo cạnh góc vuông thứ hai.';
  const VE_SS = 'Bước 1: vẽ đường MN qua H, vuông góc với AB. Bước 2: vẽ đường CD qua H, vuông góc với MN → CD song song với AB.';
  A('T27', 'sgk', [
    [91, 'Hoạt động', 1, 'Dùng ê-ke kiểm tra hai đường vuông góc', 've', [['a)', 'Không vuông góc', ['Vuông góc', 'Không vuông góc']], ['b)', 'Vuông góc', ['Vuông góc', 'Không vuông góc']]], EK + '\na) Không vuông góc. b) Vuông góc.'],
    [92, 'Hoạt động', 2, 'Cặp đoạn thẳng vuông góc trong hình ABCDE', 've', null, EK + '\nGóc vuông ở đỉnh C và đỉnh D: BC ⊥ CD; CD ⊥ DE.'],
    [92, 'Hoạt động', 3, 'Hình ảnh hai đường vuông góc trong tranh', 've', null, 'Ví dụ: cánh quạt gió bắt chéo nhau; thân tháp đứng và mặt đất.'],
    [92, 'Luyện tập', 1, 'Hình ảnh hai đường vuông góc quanh em', 've', null, 'Ví dụ: hai mép của trang vở, khung cửa sổ, mép bàn.'],
    [92, 'Luyện tập', 2, 'Tứ giác ABCD có góc A, D vuông', 've', null, 'a) AB ⊥ AD; AD ⊥ DC.\nb) Cắt nhau mà không vuông góc: AB và BC; BC và CD.'],
    [93, 'Luyện tập', 3, 'Nối ống nước M ⊥ N, N ⊥ P', 've', [['Các phương án phù hợp', 'A và B', ['Chỉ A', 'A và B', 'B và C', 'Cả A, B, C']]], 'Phương án C: ống M và ống N nằm cùng hướng (không vuông góc) → loại. Chọn A và B.'],
    [93, 'Luyện tập', 4, 'Không dùng ê-ke tìm đường vuông góc với AB', 've', null, 'Gấp tờ giấy sao cho đường AB chồng khít lên chính nó. Nếp gấp tạo ra là đường vuông góc với AB.'],
    [93, 'Luyện tập', 5, 'Đu quay: ca-bin đặt gọt bút chì', 've', null, 'Tìm thanh nan hoa tạo với nan hoa của ca-bin vàng một góc vuông (dùng ê-ke ướm ở tâm). Có hai ca-bin như vậy: ca-bin 2 và ca-bin 6 (ở hai đầu của nan hoa vuông góc).'],
  ]);
  A('T28', 'sgk', [
    [94, 'Hoạt động 1', 1, 'Vẽ CD qua H vuông góc với AB', 've', null, VE_VG + '\nCâu b) làm tương tự với đường CD và điểm M.'],
    [95, 'Hoạt động 1', 2, 'Làm khung tranh từ que gỗ', 've', null, 'Đặt và dán các que gỗ vuông góc với nhau theo các bước trong sách, dùng ê-ke kiểm tra từng góc.'],
    [96, 'Hoạt động 2', 1, 'Vẽ CD qua H vuông góc với AB', 've', null, VE_VG],
    [96, 'Hoạt động 2', 2, 'Vẽ bản thiết kế con diều', 've', null, 'AB dài 20 cm, H là trung điểm (AH = HB = 10 cm). Vẽ CD qua H vuông góc với AB: HC = 6 cm, HD = 18 cm. Nối A–C, C–B, B–D, D–A.'],
    [97, 'Hoạt động 2', 3, 'Làm diều', 've', null, 'Buộc hai thanh tre vuông góc, đặt lên giấy, vẽ – cắt – dán theo các bước trong sách. Làm cùng ba mẹ, cẩn thận khi dùng kéo.'],
  ]);
  A('T29', 'sgk', [
    [99, 'Hoạt động', 1, 'Cặp cạnh song song trong hình chữ nhật, hình vuông', 've', null, 'a) AB // DC; AD // BC.\nb) MN // QP; MQ // NP.'],
    [99, 'Hoạt động', 2, 'Cạnh MN song song với những cạnh nào', 've', null, 'MN song song với AD và BC.'],
    [99, 'Hoạt động', 3, 'Hình ảnh hai đường song song trong tranh', 've', null, 'Ví dụ: hai cạnh đối diện của cửa sổ tên lửa, hai mép thân tên lửa.'],
    [99, 'Luyện tập', 1, 'Hình ảnh hai đường song song quanh em', 've', null, 'Ví dụ: hai mép đối diện của bảng, hai thanh ray tàu, các dòng kẻ trong vở.'],
    [99, 'Luyện tập', 2, 'Đ, S? (hình ngôi nhà ABCDE)', 've', [['a) CD và AE song song', 'Đ', DS], ['b) AB và CD song song', 'S', DS], ['c) AE và ED vuông góc', 'Đ', DS]], 'AE và CD đều thẳng đứng → song song (Đ). AB nghiêng, CD thẳng đứng → không song song (S). AE thẳng đứng, ED nằm ngang → vuông góc (Đ).'],
    [100, 'Luyện tập', 3, 'Chữ cái vừa có song song vừa có vuông góc', 've', [['Chữ cái', 'E', ['V', 'I', 'E', 'T']]], 'Chữ E: ba que nằm ngang song song nhau, và vuông góc với que đứng. (Chữ T chỉ có vuông góc.)'],
    [100, 'Luyện tập', 4, 'Nhà của Mai trên bản đồ', 've', null, 'Tìm con đường nhà Rô-bốt (nhà vàng) nằm trên; tìm con đường song song với nó (không bao giờ cắt nhau); ngôi nhà trên đường đó là nhà Mai.'],
    [100, 'Luyện tập', 5, 'Hình có cặp cạnh song song, vuông góc', 've', null, 'a) Có cặp cạnh song song: hình 1, 2, 5, 6.\nb) Có cặp cạnh vuông góc: hình 1, 4, 6.\nCon dùng ê-ke kiểm tra lại từng hình.'],
  ]);
  A('T30', 'sgk', [
    [101, 'Hoạt động 1', 1, 'Vẽ CD qua H song song với AB', 've', null, VE_SS],
    [102, 'Hoạt động 1', 2, 'Làm bộ đồ chơi ghép hình từ hình vuông', 've', null, 'Vẽ hình vuông trên giấy ô vuông, xác định các trung điểm, vẽ các đoạn thẳng (PQ song song với AM) rồi cắt theo các bước trong sách.'],
    [103, 'Hoạt động 1', 3, 'Ghép đồ vật, con vật từ bộ đồ chơi', 've', null, 'Ghép thử mèo, máy bay, lạc đà, cá như hình trong sách, rồi tự sáng tạo hình mới.'],
    [103, 'Hoạt động 2', 1, 'Vẽ CD qua H song song với AB', 've', null, VE_SS],
    [103, 'Hoạt động 2', 2, 'Thiết kế đường chạy', 've', null, 'MN dài 2 cm, H là trung điểm. MP ⊥ MN, MP = 10 cm. Vẽ HK, NQ song song với MP, dài 10 cm. Nối P với Q làm vạch đích.'],
    [105, 'Hoạt động 2', 3, 'Vẽ đường chạy ngoài sân', 've', null, 'Làm cùng thầy cô, các bạn: dùng thước dây, phấn; kiểm tra các vạch song song, vuông góc.'],
  ]);
})(window.GV);

(function (GV) {
  const A = GV.HK1_ADD;
  const BH = 'Hình bình hành: hai cặp cạnh đối diện song song và bằng nhau. Hình thoi: hai cặp cạnh đối diện song song và bốn cạnh bằng nhau.';
  A('T31', 'sgk', [
    [106, 'Hoạt động', 1, 'Những hình nào là hình bình hành', 've', null, BH + '\nTrên giấy ô vuông: đếm số ô để kiểm tra hai cạnh đối diện có bằng nhau và cùng hướng (song song) không.'],
    [106, 'Hoạt động', 2, 'Đỉnh C bị con vật nào che', 've', null, 'Từ A, B, D: đi từ D theo đúng hướng và số ô như từ A đến B (DC song song và bằng AB) → tìm được C.'],
    [106, 'Hoạt động', 3, 'Hai hình bình hành ABCD và CDEG (AB = 3 dm)', 've', [['a) Cạnh EG (dm)', '3']], 'a) Trong hình bình hành, cạnh đối diện bằng nhau: CD = AB = 3 dm; EG = CD = 3 dm.\nb) Các cạnh song song với CD: AB và EG.'],
    [107, 'Hoạt động', 1, 'Những hình nào là hình thoi', 've', null, BH + '\nĐếm ô để kiểm tra bốn cạnh có bằng nhau không.'],
    [108, 'Hoạt động', 2, 'Dãy hình theo quy luật: hình thoi hay hình bình hành', 've', null, 'Tìm quy luật lặp lại của dãy hình, rồi suy ra hình ở vị trí dấu "?".'],
    [108, 'Hoạt động', 3, 'Nối bốn điểm để được hình thoi', 'chon', null, 'Thử nối từng bộ bốn điểm, kiểm tra bốn cạnh có bằng nhau (đếm ô) và hai cặp cạnh đối song song.'],
    [108, 'Luyện tập', 1, 'Hai đường chéo hình thoi có vuông góc không', 've', [['Hai đường chéo AC và BD', 'Vuông góc', ['Vuông góc', 'Không vuông góc']]], 'Dùng ê-ke ướm ở điểm O: hai đường chéo của hình thoi vuông góc với nhau.'],
    [108, 'Luyện tập', 2, 'Ghép miếng ghép thành hình', 've', null, 'Cắt giấy thành các miếng giống trong sách, xếp thử từng hình.'],
    [109, 'Luyện tập', 3, 'Hình ảnh thực tế có dạng hình thoi', 've', null, 'Ví dụ: diều hình thoi, kim la bàn, hoa văn trên gạch, mắt lưới hàng rào.'],
    [109, 'Luyện tập', 4, 'Gấp giấy và cắt tạo hình thoi', 've', null, 'Gấp đôi tờ giấy hai lần theo nét đứt, cắt chéo ở góc gấp, mở ra được hình thoi.'],
  ]);
})(window.GV);

/* ===================== BÀI 32–34 (SGK) ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, SS, DS } = GV.HK1_C;
  A('T32', 'sgk', [
    [110, 'Luyện tập 1', 1, 'Sản phẩm dán hình của Việt', 'chon', null, 'Thứ tự dán: hình vuông → hình bình hành → hình tam giác. Hình dán sau nằm đè lên hình dán trước — tìm sản phẩm có thứ tự chồng như vậy.'],
    [110, 'Luyện tập 1', 2, 'Chỉ ra đoạn thẳng song song, vuông góc', 've', null, 'Dùng ê-ke để tìm cặp vuông góc; tìm hai đoạn cùng hướng, không bao giờ cắt nhau để được cặp song song.'],
    [111, 'Luyện tập 1', 3, 'Vẽ đường vuông góc, song song qua H', 've', null, 'b) Ê-ke: một cạnh góc vuông trùng AB, cạnh kia qua H → kẻ CD.\nc) Vẽ EG qua H vuông góc với CD → EG song song với AB.'],
    [111, 'Luyện tập 1', 4, 'Di chuyển 2 que tính được 2 hình thoi', 've', null, 'Xếp que tính thật, thử di chuyển để có hai hình 4 cạnh bằng nhau, cạnh đối song song.'],
    [111, 'Luyện tập 1', 5, 'Đ, S? (song song, vuông góc trên hình)', 've', null, 'Dùng ê-ke kiểm tra từng cặp đoạn thẳng; song song là hai đoạn cùng hướng, cách đều nhau.'],
    [112, 'Luyện tập 2', 1, 'Hai đoạn thẳng song song có cùng độ dài không', 've', null, 'Đoán trước, rồi dùng thước đo để kiểm tra.'],
    [112, 'Luyện tập 2', 2, 'Cắt hình bình hành ghép thành hình chữ nhật', 've', null, 'Kẻ một đường vuông góc với cạnh đáy từ một đỉnh, cắt tam giác ra rồi ghép sang phía bên kia.'],
    [112, 'Luyện tập 2', 3, 'Di chuyển 3 que tính được 3 hình thoi', 've', null, 'Xếp que tính thật để thử.'],
    [112, 'Luyện tập 3', 1, 'Giờ khác mà kim giờ, kim phút vuông góc', 've', null, 'Ví dụ: 9 giờ (kim giờ chỉ số 9, kim phút chỉ số 12).'],
    [113, 'Luyện tập 3', 2, 'Hai đường màu đỏ có song song không', 've', null, 'Dùng thước đo khoảng cách giữa hai đường ở nhiều chỗ: luôn bằng nhau thì song song (mắt có thể bị "lừa"!).'],
    [113, 'Luyện tập 3', 3, 'Tìm hình thích hợp đặt vào ô "?"', 'chon', null, 'Quan sát quy luật theo hàng, theo cột rồi chọn hình phù hợp.'],
    [113, 'Luyện tập 3', 4, 'Cắt hình vuông theo đường chéo, ghép hình', 've', null, 'Cắt theo AC được hai hình tam giác bằng nhau; ghép lại thành hình bình hành hoặc hình tam giác lớn.'],
  ]);
  A('T33', 'sgk', [
    [114, 'Luyện tập', 1, 'Đọc số dân các tỉnh, thành phố', 'so', null, 'Tách số theo lớp rồi đọc. Ví dụ: 14 002 598: Mười bốn triệu không trăm linh hai nghìn năm trăm chín mươi tám. 6 807 529: Sáu triệu tám trăm linh bảy nghìn năm trăm hai mươi chín.'],
    [115, 'Luyện tập', 2, 'Số 517 906 384: các lớp, đọc số', 'so', [['a) Lớp triệu', '517'], ['b) Lớp nghìn', '906'], ['c) Lớp đơn vị', '384']], 'a) 5; 1; 7  b) 9; 0; 6  c) 3; 8; 4\nd) Năm trăm mười bảy triệu chín trăm linh sáu nghìn ba trăm tám mươi tư.'],
    [115, 'Luyện tập', 3, 'Viết số thành tổng; số?', 'so', null, '608 292 = 600 000 + 8 000 + 200 + 90 + 2\n815 036 = 800 000 + 10 000 + 5 000 + 30 + 6\n5 240 601 = 5 000 000 + 200 000 + 40 000 + 600 + 1\nb) So từng hàng giữa tổng và số để tìm số còn thiếu.'],
    [115, 'Luyện tập', 4, 'Giá trị của chữ số 4', 'so', [['9 724', '4'], ['46 875', '40000'], ['703 410', '400'], ['4 297 603', '4000000']], '4; 40 000; 400; 4 000 000.'],
    [115, 'Luyện tập', 5, 'Đố em: viết thêm chữ số 2 trước số có ba chữ số', 'so', [['Số mới lớn hơn', '2000']], 'Viết 2 vào trước số có ba chữ số là thêm 2 nghìn → số mới lớn hơn số cũ 2 000 đơn vị. (Ví dụ: 345 → 2 345.)'],
    [115, 'Luyện tập', 6, '>; <; = ?', 'sosanh', [['98 979 … 701 352', '<', SS], ['651 410 … 639 837', '>', SS], ['4 785 696 … 5 460 315', '<', SS], ['37 020 … 30 000 + 7 000 + 20', '=', SS], ['200 895 … 200 000 + 900 + 5', '<', SS], ['8 100 300 … 7 000 000 + 900 000', '>', SS]], 'a) <; >; <  b) =; < (200 905); > (7 900 000)'],
    [116, 'Luyện tập', 7, 'Khách du lịch các nước đến Việt Nam', 'sosanh', null, 'So sánh các số trong bảng (số chữ số trước, rồi từng hàng từ trái sang).'],
    [116, 'Luyện tập', 8, 'Làm tròn số học sinh 8 891 344', 'so', [['a) Bạn nói đúng', 'Việt', ['Nam', 'Việt']]], 'a) Làm tròn đến hàng trăm: nhìn hàng chục là 4 < 5 → 8 891 300. Việt đúng.\nb) 8 900 000: làm tròn đến hàng trăm nghìn. 8 891 000: làm tròn đến hàng nghìn.'],
    [117, 'Luyện tập', 9, 'Xác định đúng giá bốn máy tính', 'sosanh', [['Máy A', '18700000'], ['Máy B', '21900000'], ['Máy C', '17800000'], ['Máy D', '22300000']], 'Xếp giá từ thấp đến cao: 17 800 000 < 18 700 000 < 21 900 000 < 22 300 000.\nC thấp nhất; A < B < D → A = 18 700 000; B = 21 900 000; D = 22 300 000.'],
  ]);
  A('T34', 'sgk', [
    [118, 'Luyện tập 1', 1, 'Tính nhẩm', 'tinhnham', [['70 000 + 60 000', '130000'], ['160 000 − 90 000', '70000'], ['500 000 + 700 000', '1200000'], ['90 000 + 50 000 − 80 000', '60000'], ['150 000 − 70 000 + 40 000', '120000'], ['800 000 + 700 000 − 900 000', '600000']], 'a) 130 000; 70 000; 1 200 000  b) 60 000; 120 000; 600 000'],
    [118, 'Luyện tập 1', 2, 'Đặt tính rồi tính', 'dattinh', [['9 658 + 6 290', '15948'], ['56 204 + 74 539', '130743'], ['14 709 − 5 234', '9475'], ['159 570 − 81 625', '77945']], '15 948; 130 743; 9 475; 77 945.'],
    [118, 'Luyện tập 1', 3, 'Biểu thức có giá trị lớn nhất, bé nhất', 'bieuthuc', [['90 000 + 30 000 + 5 473', '125473'], ['387 568 − (200 000 − 40 000)', '227568'], ['456 250 + 200 000 − 500 000', '156250'], ['210 000 − 90 000 + 4 975', '124975']], 'Lớn nhất: 387 568 − (200 000 − 40 000) = 227 568.\nBé nhất: 210 000 − 90 000 + 4 975 = 124 975.'],
    [118, 'Luyện tập 1', 4, 'Giá quần áo, giày, tất', 'giaitoan', [['Đôi tất', '8000'], ['Đôi giày', '115000'], ['Bộ quần áo', '191000']], 'Bài giải\nGiá tiền đôi tất là:\n314 000 − 306 000 = 8 000 (đồng)\nGiá tiền đôi giày là:\n8 000 + 107 000 = 115 000 (đồng)\nGiá tiền bộ quần áo đồng phục là:\n306 000 − 115 000 = 191 000 (đồng)\nĐáp số: Quần áo 191 000 đồng; giày 115 000 đồng; tất 8 000 đồng.'],
    [119, 'Luyện tập 2', 1, 'Tính nhẩm (triệu)', 'tinhnham', [['8 000 000 + 4 000 000', '12000000'], ['15 000 000 − 9 000 000', '6000000'], ['60 000 000 + 50 000 000', '110000000'], ['140 000 000 − 80 000 000', '60000000'], ['6 000 000 + 9 000 000 − 7 000 000', '8000000'], ['130 000 000 − 60 000 000 + 50 000 000', '120000000']], 'a) 12 000 000; 6 000 000; 110 000 000; 60 000 000  b) 8 000 000; 120 000 000'],
    [119, 'Luyện tập 2', 2, 'Đặt tính rồi tính', 'dattinh', [['370 528 + 85 706', '456234'], ['435 290 + 208 651', '643941'], ['251 749 − 6 052', '245697'], ['694 851 − 365 470', '329381']], '456 234; 643 941; 245 697; 329 381.'],
    [119, 'Luyện tập 2', 3, 'Mua đồ, tiền trả lại; mua ba món', 'giaitoan', null, 'a) Cộng giá đôi dép và hộp đồ chơi xếp hình, lấy 200 000 trừ đi.\nb) Cộng giá từng bộ ba món, chọn bộ có tổng không quá 200 000 đồng.'],
    [119, 'Luyện tập 2', 4, 'Tính bằng cách thuận tiện', 'thuantien', [['Kết quả', '29000']], '(16 370 + 2 530) + (6 090 + 4 010) = 18 900 + 10 100 = 29 000.'],
    [120, 'Luyện tập 3', 1, 'Đặt tính rồi tính', 'dattinh', [['245 489 + 32 601', '278090'], ['760 802 + 239 059', '999861'], ['566 345 − 7 123', '559222'], ['800 693 − 750 148', '50545']], '278 090; 999 861; 559 222; 50 545.'],
    [120, 'Luyện tập 3', 2, 'Đ, S? (tính nhẩm)', 'tinhnham', [['a) 80 000 + 40 000 = 100 000', 'S', DS], ['b) 175 000 − 25 000 = 50 000', 'S', DS], ['c) 9 000 000 + 3 000 000 − 2 000 000 = 10 000 000', 'Đ', DS]], 'a) S (đúng là 120 000)  b) S (đúng là 150 000)  c) Đ'],
    [120, 'Luyện tập 3', 3, 'Đường sắt Hà Nội – Đồng Hới – Đà Nẵng', 'giaitoan', [['Hà Nội – Đồng Hới (km)', '522'], ['Đồng Hới – Đà Nẵng (km)', '269']], 'Bài giải\nTuyến Hà Nội – Đồng Hới dài là:\n(791 + 253) : 2 = 522 (km)\nTuyến Đồng Hới – Đà Nẵng dài là:\n522 − 253 = 269 (km)\nĐáp số: 522 km; 269 km.'],
    [120, 'Luyện tập 3', 4, '>; <; = ? (biểu thức)', 'sosanh', [['a)', '<', SS], ['b)', '>', SS]], 'a) 135 900 − 120 850 = 15 050 và 26 000 − 4 500 + 14 000 = 35 500 → <.\nb) 34 785 + 20 300 − 2 785 = 52 300 và 20 350 + 18 127 + 8 450 = 46 927 → >.'],
  ]);
})(window.GV);

/* ===================== BÀI 35–37 (SGK) ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { SS } = GV.HK1_C;
  const HANG = ['hàng đơn vị', 'hàng chục', 'hàng trăm', 'hàng nghìn', 'hàng chục nghìn', 'hàng trăm nghìn', 'hàng triệu'];
  A('T35', 'sgk', [
    [121, 'Luyện tập 1', 1, 'Hai kim đồng hồ tạo góc tù', 'chon', null, 'Góc tù rộng hơn góc vuông (lúc 3 giờ) nhưng chưa thẳng hàng (lúc 6 giờ). Ví dụ 4 giờ, 5 giờ, 7 giờ, 8 giờ.'],
    [121, 'Luyện tập 1', 2, 'Tên các góc nhọn, vuông, tù trong hình', 've', null, 'Ướm ê-ke vào từng góc: hẹp hơn → nhọn; khít → vuông; rộng hơn → tù.'],
    [121, 'Luyện tập 1', 3, 'Đo các góc của tứ giác MNPQ', 've', null, 'Đặt tâm thước đo góc trùng mỗi đỉnh, đọc số đo; tìm các cặp góc có số đo bằng nhau.'],
    [121, 'Luyện tập 1', 4, 'Số góc nhọn, vuông, tù trong hình', 've', null, 'Đếm lần lượt ở từng đỉnh, đánh dấu góc đã đếm.'],
    [122, 'Luyện tập 2', 1, 'Tứ giác ABCD có góc A, góc C vuông', 've', null, 'a) AB ⊥ AD; CB ⊥ CD.\nb) Cắt nhau mà không vuông góc: AB và BC; AD và DC.'],
    [122, 'Luyện tập 2', 2, 'Vẽ hình chữ nhật, đường qua M song song AD', 've', null, 'MN song song với AD; vì AD ⊥ CD nên MN cũng vuông góc với CD (kiểm tra bằng ê-ke).'],
    [122, 'Luyện tập 2', 3, 'Que tính: số hình thoi; que song song', 'chon', null, 'Đếm các hình 4 cạnh bằng nhau; tìm que cùng hướng với que màu đỏ.'],
    [122, 'Luyện tập 2', 4, 'Vẽ hình rồi tô màu (theo mẫu)', 've', null, 'Đếm ô để vẽ đúng như mẫu.'],
    [123, 'Luyện tập 3', 1, 'Hình bình hành; hình có song song và vuông góc', 'chon', null, 'Hình bình hành: hai cặp cạnh đối song song. Hình vừa song song vừa vuông góc: thường là hình chữ nhật, hình vuông, hình thang vuông.'],
    [123, 'Luyện tập 3', 2, 'Độ dài cạnh hình bình hành, hình thoi', 've', [['DC (cm)', '5']], 'a) Hình bình hành có cạnh đối bằng nhau: DC = AB = 5 cm; BC = AD.\nb) Hình thoi có bốn cạnh bằng nhau: NP = PQ = QM = MN.'],
    [123, 'Luyện tập 3', 3, 'Vẽ góc nhọn, góc tù (theo mẫu)', 've', null, 'Vẽ trên giấy ô vuông, kiểm tra bằng ê-ke.'],
    [124, 'Trò chơi', 1, 'Rút que tính', 've', null, 'Chơi cùng ba mẹ; trước mỗi lượt, nhìn xem hình còn lại có hình thoi, hình bình hành nào.'],
  ]);
  A('T36', 'sgk', [
    [125, 'Luyện tập 1', 1, 'Số? (yến, tạ, tấn)', 'so', [['1 tạ = ? kg', '100'], ['1 tấn = ? kg', '1000'], ['3 tạ 60 kg = ? kg', '360'], ['4 tấn = ? tạ', '40'], ['1 tấn 7 tạ = ? tạ', '17']], 'a) 10 kg; 1 yến; 10 yến = 100 kg; 1 tạ; 10 tạ = 1 000 kg; 1 tấn\nb) 200 kg; 360 kg; 40 tạ = 4 000 kg; 17 tạ'],
    [125, 'Luyện tập 1', 2, 'Tính (yến, tạ, tấn)', 'so', [['5 yến + 7 yến', '12'], ['43 tấn − 25 tấn', '18'], ['3 tạ × 5', '15'], ['15 tạ : 3', '5'], ['15 tạ : 5', '3']], 'a) 12 yến; 18 tấn  b) 15 tạ; 5 tạ; 3 tạ'],
    [125, 'Luyện tập 1', 3, '>; <; = ? (khối lượng)', 'sosanh', [['3 kg 250 g … 3 250 g', '=', SS], ['5 tạ 4 yến … 538 kg', '>', SS], ['2 tấn 2 tạ … 2 220 kg', '<', SS]], 'Đổi về cùng đơn vị: 3 250 g = 3 250 g; 540 kg > 538 kg; 2 200 kg < 2 220 kg.'],
    [125, 'Luyện tập 1', 4, 'Con bò, con bê, con voi', 'giaitoan', [['Con bê (kg)', '140'], ['Con bò (kg)', '360'], ['a) Cả hai (kg)', '500'], ['b) Con voi (tấn)', '1']], 'a) 1 tạ 40 kg = 140 kg. Con bò: 140 + 220 = 360 (kg). Cả hai: 140 + 360 = 500 (kg).\nb) Con voi: 500 × 2 = 1 000 (kg) = 1 tấn.'],
    [126, 'Luyện tập 2', 1, 'Số? (diện tích, thời gian)', 'so', [['1 m² = ? cm²', '10000'], ['5 m² = ? cm²', '50000'], ['1 dm² 6 cm² = ? cm²', '106'], ['1 m² 5 dm² = ? dm²', '105'], ['1 phút 30 giây = ? giây', '90']], 'a) 100 mm²; 1 cm²; 100 cm²; 1 dm²; 100 dm²; 10 000 cm²\nb) 200 mm²; 50 000 cm²; 400 cm²; 106 cm²; 300 dm² = 30 000 cm²; 105 dm²\nc) 60 giây; 100 năm; 90 giây; 1 thế kỉ'],
    [126, 'Luyện tập 2', 2, 'Tính (đơn vị diện tích)', 'so', [['20 mm² + 30 mm²', '50'], ['36 cm² − 17 cm²', '19'], ['6 m² × 4', '24'], ['30 dm² : 5', '6']], '50 mm²; 19 cm²; 24 m²; 6 dm².'],
    [126, 'Luyện tập 2', 3, '>; <; = ? (diện tích)', 'sosanh', [['2 cm² 50 mm² … 250 mm²', '=', SS], ['3 dm² 90 cm² … 4 dm²', '<', SS], ['2 m² 25 dm² … 250 dm²', '<', SS]], '250 mm² = 250 mm²; 390 cm² < 400 cm²; 225 dm² < 250 dm².'],
    [126, 'Luyện tập 2', 4, 'Đo góc đỉnh B và đỉnh M', 've', null, 'Đặt tâm thước đo góc trùng đỉnh, một cạnh ở vạch 0, đọc số ở cạnh còn lại.'],
    [126, 'Luyện tập 2', 5, 'Diện tích mảnh đất trồng rau', 'giaitoan', [['Chiều rộng (m)', '9'], ['Diện tích (m²)', '135']], 'Bài giải\nChiều rộng mảnh đất là:\n15 − 6 = 9 (m)\nDiện tích mảnh đất là:\n15 × 9 = 135 (m²)\nĐáp số: 135 m².'],
  ]);
  A('T37', 'sgk', [
    [127, 'Luyện tập 1', 1, 'Nêu số và cách đọc số (bảng)', 'so', null, 'Ghép các chữ số theo thứ tự các hàng để viết số, rồi đọc theo từng lớp như dòng mẫu.'],
    [127, 'Luyện tập 1', 2, 'Chữ số 7 thuộc hàng nào; giá trị chữ số 6', 'so', [['5 343 627 (chữ số 7)', 'hàng đơn vị', HANG], ['1 571 210', 'hàng chục nghìn', HANG], ['2 180 764', 'hàng chục', HANG], ['7 042 500', 'hàng triệu', HANG], ['Giá trị 6 trong 12 631', '600'], ['Giá trị 6 trong 1 263 015', '60000'], ['Giá trị 6 trong 41 263', '60'], ['Giá trị 6 trong 6 314 508', '6000000'], ['Giá trị 6 trong 276 310', '6000']], 'a) hàng đơn vị (lớp đơn vị); hàng chục nghìn (lớp nghìn); hàng chục (lớp đơn vị); hàng triệu (lớp triệu).\nb) 600; 60 000; 60; 6 000 000; 6 000.'],
    [127, 'Luyện tập 1', 3, 'Sắp xếp các số', 'sosanh', [['a) Số bé nhất', '5216'], ['b) Số lớn nhất', '21025']], 'a) 5 216; 5 612; 6 251; 6 521.\nb) 21 025; 20 152; 12 509; 9 999.'],
    [127, 'Luyện tập 1', 4, 'Đặt tính rồi tính', 'dattinh', [['3 675 + 2 918', '6593'], ['40 613 + 47 519', '88132'], ['7 641 − 2 815', '4826'], ['62 748 − 35 261', '27487']], '6 593; 88 132; 4 826; 27 487.'],
    [128, 'Luyện tập 1', 5, 'Hàng rào vườn ươm (để cửa 4 m)', 'giaitoan', [['Chiều dài (m)', '90'], ['Chu vi (m)', '270'], ['Hàng rào (m)', '266']], 'Bài giải\nChiều dài khu vườn là:\n45 × 2 = 90 (m)\nChu vi khu vườn là:\n(90 + 45) × 2 = 270 (m)\nHàng rào khu vườn dài là:\n270 − 4 = 266 (m)\nĐáp số: 266 m.'],
    [128, 'Luyện tập 2', 1, 'Đặt tính rồi tính (nhân, chia)', 'dattinh', [['23 152 × 4', '92608'], ['6 071 × 3', '18213'], ['24 185 : 5', '4837'], ['5 208 : 4', '1302']], '92 608; 18 213; 4 837; 1 302.'],
    [128, 'Luyện tập 2', 2, 'Hình có diện tích lớn nhất; ô tô chở nhẹ nhất', 'chon', null, 'Đổi tất cả về cùng một đơn vị (mm² hoặc kg) rồi so sánh.'],
    [129, 'Luyện tập 2', 3, 'Lớp học bơi nhiều hơn lớp bóng đá', 'giaitoan', [['Một lớp bơi', '24'], ['Một lớp bóng đá', '12'], ['Nhiều hơn', '12']], 'Bài giải\nMột lớp học bơi có số học sinh là:\n120 : 5 = 24 (học sinh)\nMột lớp học bóng đá có số học sinh là:\n60 : 5 = 12 (học sinh)\nMột lớp học bơi nhiều hơn một lớp học bóng đá số học sinh là:\n24 − 12 = 12 (học sinh)\nĐáp số: 12 học sinh.'],
    [129, 'Luyện tập 2', 4, 'Bảng huy chương ASEAN Para Games 11', 'so', [['Tổng HCV', '65'], ['Tổng HCB', '62'], ['Tổng HCĐ', '56'], ['Môn nhiều HCV nhất', 'Bơi', ['Bơi', 'Điền kinh', 'Cờ vua', 'Cử tạ']]], 'Dòng "Tổng" của bảng: 65 HCV; 62 HCB; 56 HCĐ. Môn có nhiều HCV nhất: Bơi (27).'],
    [129, 'Luyện tập 2', 5, 'Hai ô tô chở 5 tấn muối', 'giaitoan', [['Ô tô thứ nhất (tạ)', '27'], ['Ô tô thứ hai (tạ)', '23']], 'Bài giải\nĐổi: 5 tấn = 50 tạ.\nÔ tô thứ nhất chở được số tạ muối là:\n(50 + 4) : 2 = 27 (tạ)\nÔ tô thứ hai chở được số tạ muối là:\n27 − 4 = 23 (tạ)\nĐáp số: Ô tô thứ nhất 27 tạ; ô tô thứ hai 23 tạ.'],
    [129, 'Luyện tập 3', 1, 'Băng giấy có bao nhiêu số chẵn', 'chon', null, 'Tìm quy luật của dãy số trên băng giấy, điền các ô "?" rồi đếm số chẵn.'],
    [130, 'Luyện tập 3', 2, '>; <; = ? (đổi đơn vị)', 'sosanh', null, 'Đổi hai vế về cùng đơn vị rồi so sánh.'],
    [130, 'Luyện tập 3', 3, 'Tính giá trị của biểu thức', 'bieuthuc', [['a) 78 060 : (10 − 7) + 300 045', '326065'], ['b) 26 000 + 9 015 × 6', '80090']], 'a) 78 060 : 3 + 300 045 = 26 020 + 300 045 = 326 065\nb) 26 000 + 54 090 = 80 090'],
    [130, 'Luyện tập 3', 4, 'Đ, S? hình thoi, hình bình hành; đoạn vuông góc', 've', null, 'Kiểm tra từng hình: 4 cạnh bằng nhau → hình thoi; hai cặp cạnh đối song song → hình bình hành. Dùng ê-ke tìm đoạn vuông góc.'],
    [130, 'Luyện tập 3', 5, 'Cây ổi và cây chuối (tổng 760, hơn 40)', 'giaitoan', [['Cây chuối', '360'], ['Cây ổi', '400']], 'Bài giải\nSố cây chuối là:\n(760 − 40) : 2 = 360 (cây)\nSố cây ổi là:\n360 + 40 = 400 (cây)\nĐáp số: 360 cây chuối; 400 cây ổi.'],
  ]);
})(window.GV);

/* ===================== VBT BÀI 26 (tiết 3), 33, 34, 36 ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, SS, DS } = GV.HK1_C;
  A('T26', 'vbt', [
    [93, 'Tiết 3', 3, 'Bảo Ngọc mua sách tô màu và hộp bút màu', 'giaitoan', [['Giá hộp bút màu', '50000'], ['Cần trả (đồng)', '95000']], 'Bài giải\nGiá hộp bút màu là:\n45 000 + 5 000 = 50 000 (đồng)\nBảo Ngọc cần trả cho cửa hàng số tiền là:\n45 000 + 50 000 = 95 000 (đồng)\nĐáp số: 95 000 đồng.'],
    [93, 'Tiết 3', 4, 'Nam và Việt quyên góp giấy vụn (30 kg, ít hơn 6 kg)', 'giaitoan', [['Việt (kg)', '18'], ['Nam (kg)', '12']], 'Bài giải\nSố giấy vụn Việt quyên góp được là:\n(30 + 6) : 2 = 18 (kg)\nSố giấy vụn Nam quyên góp được là:\n18 − 6 = 12 (kg)\nĐáp số: Việt 18 kg; Nam 12 kg.'],
    [93, 'Tiết 3', 5, 'Đổi chỗ hai tấm thẻ để phép tính đúng', 'so', null, 'Tính thử kết quả khi đổi chỗ từng cặp thẻ, chọn cặp làm phép tính đúng.'],
  ]);
  A('T33', 'vbt', [
    [115, 'Tiết 1', 1, 'Nối số dân với cách đọc', 'so', null, 'Tách số theo lớp rồi đọc, so với lời đọc trong các thẻ.'],
    [115, 'Tiết 1', 2, 'Số 805 713 354: các lớp', 'so', [['Lớp triệu', '805'], ['Lớp nghìn', '713'], ['Lớp đơn vị', '354']], 'Lớp triệu: 8; 0; 5. Lớp nghìn: 7; 1; 3. Lớp đơn vị: 3; 5; 4.\nĐọc: Tám trăm linh năm triệu bảy trăm mười ba nghìn ba trăm năm mươi tư.'],
    [116, 'Tiết 1', 3, 'Số? (viết số thành tổng)', 'so', [['40 000 + 8 000 + 600 + 50 + ? = 48 652', '2'], ['900 000 + 30 000 + ? + 70 + 4 = 930 574', '500'], ['2 000 000 + 60 000 + 1 000 + ? = 2 061 080', '80']], '2; 500; 80.'],
    [116, 'Tiết 2', 1, '>; <; = ?', 'sosanh', [['99 879 … 102 300', '<', SS], ['382 846 … 379 957', '>', SS], ['5 036 120 … 4 988 210', '>', SS], ['46 710 … 40 000 + 5 000 + 700 + 10', '>', SS], ['650 802 … 600 000 + 60 000 + 800', '<', SS], ['9 070 005 … 9 000 000 + 70 000 + 50', '<', SS]], 'a) <; >; >  b) 46 710 > 45 710; 650 802 < 660 800; 9 070 005 < 9 070 050'],
    [117, 'Tiết 2', 2, 'Làm tròn số học sinh 1 484 598', 'so', [['Khoảng 1 484 600', 'Đ', DS], ['Khoảng 1 484 500', 'S', DS]], 'Làm tròn đến hàng trăm: hàng chục là 9 ≥ 5 → 1 484 600 (Đ); 1 484 500 (S).\nHàng nghìn → 1 485 000; hàng trăm nghìn → 1 500 000; hàng chục nghìn → 1 480 000.'],
    [118, 'Tiết 2', 3, 'Viết thêm chữ số 0 vào bên phải 3 852', 'chon', [['Số mới gấp', 'A', ABCD]], '3 852 → 38 520: viết thêm một chữ số 0 bên phải là gấp lên 10 lần. Khoanh A.'],
  ]);
  A('T34', 'vbt', [
    [119, 'Tiết 1', 1, 'Tính nhẩm', 'tinhnham', [['80 000 + 40 000', '120000'], ['600 000 + 900 000', '1500000'], ['130 000 − 60 000', '70000'], ['1 400 000 − 800 000', '600000'], ['60 000 + 70 000 − 50 000', '80000'], ['170 000 − 90 000 + 30 000', '110000'], ['800 000 − 500 000 + 700 000', '1000000']], 'a) 120 000; 1 500 000; 70 000; 600 000  b) 80 000; 110 000; 1 000 000'],
    [119, 'Tiết 1', 2, 'Đặt tính rồi tính', 'dattinh', [['8 273 + 7 464', '15737'], ['9 359 + 85 426', '94785'], ['13 947 − 6 573', '7374'], ['167 285 − 96 546', '70739']], '15 737; 94 785; 7 374; 70 739.'],
    [120, 'Tiết 1', 3, 'Nối biểu thức với giá trị', 'bieuthuc', [['80 000 + 50 000 + 7 350', '137350'], ['573 264 − 400 000 − 50 000', '123264'], ['200 000 − 80 000 + 5 462', '125462'], ['632 187 + 200 000 − 700 000', '132187']], '137 350; 123 264; 125 462; 132 187.'],
    [120, 'Tiết 1', 4, 'Số dân ba xã', 'giaitoan', [['Xã Hoà Bình', '10340'], ['Xã Chiến Thắng', '10800'], ['Xã Đoàn Kết', '11390']], 'Bài giải\nSố dân xã Hoà Bình là:\n32 530 − 22 190 = 10 340 (người)\nSố dân xã Chiến Thắng là:\n10 340 + 460 = 10 800 (người)\nSố dân xã Đoàn Kết là:\n22 190 − 10 800 = 11 390 (người)\nĐáp số: Hoà Bình 10 340; Chiến Thắng 10 800; Đoàn Kết 11 390 người.'],
    [120, 'Tiết 1', 5, 'Tính giá trị của biểu thức', 'bieuthuc', [['171 928 − (123 382 + 7 546) − 900', '40100']], '171 928 − 130 928 − 900 = 41 000 − 900 = 40 100'],
    [121, 'Tiết 2', 1, 'Tính nhẩm (triệu)', 'tinhnham', [['7 000 000 + 6 000 000', '13000000'], ['90 000 000 + 70 000 000', '160000000'], ['170 000 000 − 90 000 000', '80000000'], ['7 000 000 + 8 000 000 − 9 000 000', '6000000'], ['150 000 000 − 70 000 000 + 40 000 000', '120000000']], '13 000 000; 160 000 000; 80 000 000; 6 000 000; 120 000 000.'],
    [121, 'Tiết 2', 2, 'Đặt tính rồi tính', 'dattinh', [['75 849 + 581 736', '657585'], ['827 394 + 458 231', '1285625'], ['324 685 − 190 567', '134118'], ['1 261 609 − 635 342', '626267']], '657 585; 1 285 625; 134 118; 626 267.'],
    [121, 'Tiết 2', 3, 'Mua đồ, tiền trả lại; đủ tiền mua ba món nào', 'giaitoan', null, 'Cộng giá các món, lấy 500 000 trừ đi; với câu b, cộng từng bộ ba món, chọn bộ không quá 500 000 đồng.'],
    [122, 'Tiết 2', 4, 'Tính bằng cách thuận tiện', 'thuantien', [['a)', '39900'], ['b)', '3500']], 'a) (25 360 + 4 540) + (5 300 + 4 700) = 29 900 + 10 000 = 39 900\nb) (4 800 + 2 450) + 3 500 − 7 250 = 7 250 + 3 500 − 7 250 = 3 500'],
    [122, 'Tiết 3', 1, 'Đặt tính rồi tính', 'dattinh', [['187 250 + 16 593', '203843'], ['307 864 − 146 160', '161704'], ['746 237 + 24 253', '770490']], '203 843; 161 704; 770 490.'],
    [123, 'Tiết 3', 2, 'Đ, S? (tính nhẩm)', 'tinhnham', [['a) 130 000 + 170 000 = 300 000', 'Đ', DS], ['b) 800 000 − 250 000 = 450 000', 'S', DS], ['c) 12 000 000 − 5 000 000 − 2 000 000 = 5 000 000', 'Đ', DS]], 'a) Đ  b) S (đúng là 550 000)  c) Đ'],
    [123, 'Tiết 3', 3, 'Thuỷ thu dọn 43 ghế xanh và đỏ', 'giaitoan', [['Ghế xanh', '24'], ['Ghế đỏ', '19']], 'Bài giải\nSố ghế màu xanh là:\n(43 + 5) : 2 = 24 (cái)\nSố ghế màu đỏ là:\n24 − 5 = 19 (cái)\nĐáp số: 24 ghế xanh; 19 ghế đỏ.'],
    [123, 'Tiết 3', 4, '>; <; = ? (biểu thức)', 'sosanh', [['a)', '>', SS], ['b)', '<', SS]], 'a) 91 080 + 2 050 − 4 000 = 89 130 và 186 013 − 100 000 = 86 013 → >.\nb) 27 569 + 200 124 − 5 569 = 222 124 và 1 034 400 + 200 651 + 2 600 = 1 237 651 → <.'],
  ]);
  A('T36', 'vbt', [
    [129, 'Tiết 1', 1, 'Số? (tạ, tấn, yến, kg)', 'so', [['2 tạ = ? yến', '20'], ['2 tạ = ? kg', '200'], ['2 tấn = ? tạ', '20'], ['2 tấn = ? kg', '2000']], '2 tạ = 20 yến = 200 kg; 200 kg = 2 tạ; 2 tấn = 20 tạ = 2 000 kg; 2 000 kg = 2 tấn.'],
    [129, 'Tiết 1', 2, 'Số? (cộng, trừ, nhân, chia đơn vị khối lượng)', 'tinhnham', [['15 yến + 8 yến', '23'], ['25 tấn − 17 tấn', '8'], ['4 tạ × 6', '24'], ['45 tạ : 5', '9']], 'Tính như với số tự nhiên rồi viết tên đơn vị: 23 yến; 8 tấn; 24 tạ; 9 tạ.'],
    [129, 'Tiết 1', 3, '>; <; = ? (khối lượng)', 'sosanh', [['a) 4 kg 120 g … 4 125 g', '<', SS], ['b) 6 tạ 5 yến … 649 kg', '>', SS], ['c) 3 tấn 70 kg … 3 700 kg', '<', SS]], 'Đổi về cùng đơn vị rồi so sánh.\na) 4 120 g < 4 125 g  b) 650 kg > 649 kg  c) 3 070 kg < 3 700 kg'],
    [129, 'Tiết 1', 4, 'Con bò 4 tạ 20 kg, con trâu nặng hơn 160 kg; con voi', 'giaitoan', [['a) Bò và trâu (kg)', '1000'], ['b) Con voi (tấn)', '2']], 'Bài giải\na) Đổi: 4 tạ 20 kg = 420 kg\nCon trâu cân nặng là:\n420 + 160 = 580 (kg)\nCon bò và con trâu cân nặng tất cả là:\n420 + 580 = 1 000 (kg)\nb) Con voi cân nặng là:\n1 000 × 2 = 2 000 (kg)\n2 000 kg = 2 tấn\nĐáp số: a) 1 000 kg; b) 2 tấn.'],
    [130, 'Tiết 2', 1, 'Số? (diện tích, thời gian)', 'so', [['2 cm² = ? mm²', '200'], ['300 mm² = ? cm²', '3'], ['2 dm² = ? cm²', '200'], ['300 cm² = ? dm²', '3'], ['2 m² = ? dm²', '200'], ['3 m² = ? cm²', '30000'], ['2 dm² 4 cm² = ? cm²', '204'], ['3 m² 7 dm² = ? dm²', '307'], ['4 phút 15 giây = ? giây', '255'], ['500 năm = ? thế kỉ', '5']], 'Nhớ: 1 cm² = 100 mm²; 1 dm² = 100 cm²; 1 m² = 100 dm² = 10 000 cm²; 1 phút = 60 giây; 1 thế kỉ = 100 năm.\na) 200; 3; 200; 3; 200; 30 000  b) 300; 60 000; 500; 204; 700 và 70 000; 307  c) 60; 200; 255; 5'],
    [130, 'Tiết 2', 2, 'Số? (tính với đơn vị diện tích)', 'tinhnham', [['70 mm² + 20 mm²', '90'], ['42 cm² − 23 cm²', '19'], ['8 m² × 5', '40'], ['42 dm² : 7', '6']], '90 mm²; 19 cm²; 40 m²; 6 dm².'],
    [131, 'Tiết 2', 3, '>; <; = ? (diện tích)', 'sosanh', [['a) 4 cm² 30 mm² … 430 mm²', '=', SS], ['b) 5 dm² 60 mm² … 8 dm²', '<', SS]], 'a) 430 mm² = 430 mm²  b) 5 dm² 60 mm² chưa tới 6 dm² nên < 8 dm²  c) đổi cả hai vế về dm² rồi so sánh.'],
    [131, 'Tiết 2', 4, 'Đo góc đỉnh A, góc đỉnh M', 've', null, 'Đặt tâm thước đo góc trùng đỉnh, một cạnh trùng vạch 0°, đọc số ở cạnh còn lại.'],
    [131, 'Tiết 2', 5, 'Mảnh đất trồng rau dài 15 m, hơn rộng 6 m', 'giaitoan', [['Chiều rộng (m)', '9'], ['Diện tích hình vuông (m²)', '81']], 'Bài giải\nChiều rộng mảnh đất trồng rau là:\n15 − 6 = 9 (m)\nDiện tích mảnh đất hình vuông là:\n9 × 9 = 81 (m²)\nĐáp số: 81 m².'],
  ]);
})(window.GV);

/* ===================== VBT BÀI 27–32, 35, 37 ===================== */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, SS, DS } = GV.HK1_C;
  const EKE = 'Đặt góc vuông của ê ke trùng đỉnh, một cạnh ê ke sát một đường. Đường kia sát cạnh còn lại của ê ke → vuông góc; hở ra → không vuông góc.';
  const VEVG = 'Đặt một cạnh góc vuông của ê ke trùng đường thẳng cho trước, cạnh góc vuông còn lại đi qua điểm đã cho, rồi kẻ theo cạnh đó.';
  const VESS = 'Bước 1: vẽ đường thẳng đi qua điểm và vuông góc với đường cho trước. Bước 2: vẽ tiếp đường đi qua điểm và vuông góc với đường vừa vẽ. Đường thứ hai song song với đường cho trước.';
  const SS2 = 'Hai đường thẳng song song thì kéo dài mãi cũng không cắt nhau. Trong hình chữ nhật, hình vuông: các cạnh đối diện song song.';
  A('T27', 'vbt', [
    [94, 'Tiết 1', 1, 'Viết vuông góc hoặc không vuông góc', 've', null, EKE],
    [94, 'Tiết 1', 2, 'Nêu tên các cặp đoạn thẳng vuông góc', 've', null, EKE + ' Ghi từng cặp, ví dụ: AB và BC.'],
    [95, 'Tiết 1', 3, 'Khoanh hình ảnh có hai đoạn thẳng vuông góc', 've', null, 'Tìm chỗ hai cạnh gặp nhau tạo thành góc vuông (như góc bảng, góc cửa sổ, góc vở).'],
    [95, 'Tiết 1', 4, 'Hai đường kẻ màu xanh có vuông góc không', 've', null, EKE],
    [95, 'Tiết 2', 1, 'Các cặp cạnh vuông góc của tứ giác MNPQ', 've', null, 'Góc đỉnh N vuông → hai cạnh tạo nên góc N vuông góc với nhau; góc đỉnh P vuông → hai cạnh tạo nên góc P vuông góc với nhau.\nCác cặp cạnh vuông góc: MN và NP; NP và PQ.'],
    [95, 'Tiết 2', 2, 'Hình vẽ của Rô-bốt', 'chon', null, 'Kiểm tra từng hình: đoạn xanh vuông góc đoạn đen thứ nhất, đoạn đen thứ hai vuông góc đoạn xanh.'],
    [96, 'Tiết 2', 3, 'Hai thanh sắt sơn màu đỏ', 've', null, EKE + ' Tìm hai thanh tạo thành góc vuông.'],
    [96, 'Tiết 2', 4, 'Đường đi của hai con vật vuông góc', 'chon', null, 'Nối dấu chân của mỗi con thành một đường, rồi dùng ê ke kiểm tra từng cặp.'],
  ]);
  A('T28', 'vbt', [
    [97, 'Tiết 1', 1, 'Vẽ MN qua O, vuông góc với PQ', 've', null, VEVG],
    [97, 'Tiết 1', 2, 'Vẽ đường kính AB vuông góc với bán kính OM', 've', null, 'Vẽ đường thẳng qua tâm O vuông góc với OM (dùng ê ke), cắt đường tròn tại A và B.'],
    [97, 'Tiết 1', 3, 'Hình vuông MNPQ, vẽ đường qua E vuông góc với NP', 've', null, VEVG + '\nb) Ghi tên hai hình chữ nhật mới, ví dụ: MNEG và GEPQ.'],
    [98, 'Tiết 1', 4, 'Vẽ đường thẳng để cắt ra 1 hình chữ nhật', 've', null, 'Vẽ đường vuông góc với hai cạnh song song của hình, phần cắt ra có 4 góc vuông.'],
    [98, 'Tiết 2', 1, 'Vẽ AB qua H, vuông góc với MN', 've', null, VEVG],
    [98, 'Tiết 2', 2, 'Vẽ MN ⊥ MC, NP ⊥ AB; ghép hình', 've', null, VEVG + '\nb) Cắt thử bằng giấy rồi ghép, hoặc so hình dạng các phần với từng hình.'],
    [99, 'Tiết 2', 3, 'Vẽ hình theo mẫu; hai đường kẻ màu xanh', 've', null, 'Đếm ô vuông như hình mẫu. ' + EKE],
  ]);
  A('T29', 'vbt', [
    [100, 'Tiết 1', 1, 'Viết song song hoặc không song song', 've', null, SS2],
    [100, 'Tiết 1', 2, 'Cạnh RS song song với các cạnh nào', 've', null, SS2 + '\nRS song song với PQ (hình PQRS) và với MN (hình MNSR).'],
    [100, 'Tiết 1', 3, 'Tô hình ảnh hai đường thẳng song song', 've', null, 'Tìm hai đường thẳng đi cạnh nhau, không bao giờ gặp nhau (đường ray, hai mép thước…).'],
    [101, 'Tiết 1', 4, 'Hình có hai cặp cạnh song song', 'chon', null, 'Xem từng hình: cạnh trên với cạnh dưới, cạnh trái với cạnh phải có song song không.'],
    [101, 'Tiết 2', 1, 'Đ, S? (hình vuông ABCD)', 've', [['a) AB song song DC', 'Đ', DS], ['b) AD song song AC', 'S', DS], ['c) AC vuông góc BD', 'Đ', DS]], 'a) Đ (cạnh đối diện của hình vuông)  b) S (AD và AC cắt nhau tại A)  c) Đ (hai đường chéo hình vuông vuông góc)'],
    [101, 'Tiết 2', 2, 'Chữ cái xếp bằng que tính', 've', null, 'Que song song: hai que cùng hướng, không chạm nhau. Que vuông góc: hai que gặp nhau tạo góc vuông.'],
    [102, 'Tiết 2', 3, 'Nhà của Nam', 've', null, 'Tìm con đường song song với đường có nhà Việt, nhà nằm trên đường đó là nhà Nam.'],
    [102, 'Tiết 2', 4, 'Hình có cặp cạnh song song, vuông góc', 've', null, SS2 + ' ' + EKE],
  ]);
  A('T30', 'vbt', [
    [103, 'Tiết 1', 1, 'Vẽ AB qua O, song song với CD', 've', null, VESS],
    [103, 'Tiết 1', 2, 'Tam giác vuông ABC, vẽ BM ∥ AC, CN ∥ AB', 've', null, VESS + '\nb) ABDC là hình chữ nhật: AB và CD; AC và BD.'],
    [103, 'Tiết 1', 3, 'Vẽ đường qua B song song AD', 've', null, VESS + '\nb) Góc đỉnh E là góc vuông (BE song song AD nên vuông góc với DC).'],
    [104, 'Tiết 2', 1, 'Vẽ MN qua K, song song với PQ', 've', null, VESS],
    [104, 'Tiết 2', 2, 'Vẽ đường tròn, OA ⊥ OB; đường qua B ∥ OA', 've', null, 'Vẽ đường tròn bằng com-pa; dùng ê ke vẽ OB vuông góc OA. ' + VESS],
    [104, 'Tiết 2', 3, 'Vẽ BC song song AD', 've', null, 'Đếm ô vuông: BC đi theo cùng hướng và cùng số ô như AD.'],
  ]);
  A('T31', 'vbt', [
    [105, 'Tiết 1', 1, 'Tìm các hình bình hành', 've', null, 'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau. Đếm ô để kiểm tra.'],
    [105, 'Tiết 1', 2, 'Xác định điểm D, Q để có hình bình hành', 've', null, 'Từ A đi giống như từ B đến C (bao nhiêu ô ngang, bao nhiêu ô dọc) để được D. Làm tương tự với Q.'],
    [106, 'Tiết 1', 3, 'Hình bình hành BMAN và ANHE', 've', null, 'Cạnh đối diện của hình bình hành bằng nhau: EH = AN = MB = 3 dm.\nCác đoạn song song với AN: MB và EH.'],
    [106, 'Tiết 1', 4, 'Hình trên có mấy hình bình hành', 'chon', null, 'Đếm các hình nhỏ trước, rồi các hình ghép từ hai, ba hình nhỏ.'],
    [107, 'Tiết 2', 1, 'Tìm các hình thoi', 've', null, 'Hình thoi có bốn cạnh bằng nhau và hai cặp cạnh đối diện song song.'],
    [107, 'Tiết 2', 2, 'Dãy hình theo quy luật', 'chon', null, 'Tìm nhóm hình lặp lại, rồi đếm đến vị trí dấu ?.'],
    [107, 'Tiết 2', 3, 'Xác định điểm D, I để có hình thoi', 've', null, 'Bốn cạnh phải bằng nhau: đếm ô từ đỉnh đối diện để tìm điểm còn thiếu.'],
    [108, 'Tiết 2', 4, 'Hình trên có mấy hình thoi', 'chon', null, 'Đếm hình nhỏ trước, rồi hình ghép.'],
    [108, 'Tiết 3', 1, 'Hai đường chéo của hình thoi', 'chon', [['a) Vuông góc?', 'A', ABCD], ['b) Cắt nhau tại trung điểm?', 'B', ABCD]], 'Hai đường chéo của hình thoi vuông góc với nhau và cắt nhau tại trung điểm mỗi đường.\na) A  b) B'],
    [109, 'Tiết 3', 2, 'Chuỗi vòng Mai không thể xâu', 'chon', null, 'Mai chỉ có 3 hạt thoi và 3 hạt chữ nhật: đếm từng loại trong mỗi chuỗi, chuỗi nào cần nhiều hơn 3 hạt một loại là không xâu được.'],
    [109, 'Tiết 3', 3, 'Tô màu các hình thoi', 've', null, 'Hình thoi: bốn cạnh bằng nhau.'],
    [109, 'Tiết 3', 4, 'Vẽ và trang trí hình có hình thoi, hình bình hành', 've', null, 'Tự sáng tạo, dùng thước và lưới ô vuông.'],
  ]);
  A('T32', 'vbt', [
    [110, 'Tiết 1', 1, 'Thứ tự lấy các hình', 've', null, 'Hình nằm trên cùng (không bị hình nào che) lấy trước, rồi lần lượt xuống dưới.'],
    [110, 'Tiết 1', 2, 'Tô đoạn vuông góc, đoạn song song', 've', null, EKE + ' ' + SS2],
    [111, 'Tiết 1', 3, 'Hình tròn tâm O, MN qua C ∥ AB', 've', null, VESS],
    [111, 'Tiết 1', 4, 'Xếp nhiều nhất bao nhiêu hình thoi', 'chon', null, 'Vẽ thử các hình thoi vào hình, xếp sát nhau không chồng lên nhau rồi đếm.'],
    [111, 'Tiết 2', 1, 'Hai đoạn song song có cùng độ dài không', 've', null, 'Dự đoán trước, rồi đo bằng thước, ghi số đo.'],
    [112, 'Tiết 2', 2, 'Đ, S? (hình chữ nhật ABCD, điểm H)', 've', [['a) AD song song BC', 'Đ', DS], ['d) AH song song BC', 'S', DS]], 'a) Đ (cạnh đối diện hình chữ nhật)  d) S (AH nằm trên AB, vuông góc với BC). Câu b, c dùng ê ke kiểm tra.'],
    [112, 'Tiết 2', 3, 'Vẽ MN ∥ AC; hình không ghép được', 've', null, VESS],
    [113, 'Tiết 2', 4, 'Di chuyển 2 que tính được 3 hình thoi', 've', null, 'Thử bằng que tính thật trước rồi vẽ lại.'],
    [113, 'Tiết 3', 1, 'Vẽ hình vào ô (mỗi hàng, mỗi cột một lần)', 've', null, 'Mỗi hàng, mỗi cột đủ các hình, không lặp. Điền ô nào chỉ còn thiếu một hình trước.'],
    [113, 'Tiết 3', 2, 'Hai đường thẳng màu xanh', 've', null, EKE],
  ]);
  A('T35', 'vbt', [
    [124, 'Tiết 1', 1, 'Số đo các góc của tứ giác ABCD', 've', null, 'Đặt tâm thước đo góc trùng đỉnh, một cạnh trùng vạch 0°, đọc số ở cạnh kia.\nGóc nhọn: bé hơn 90°; góc vuông: 90°; góc tù: lớn hơn 90°.'],
    [124, 'Tiết 1', 2, 'Đo các góc đỉnh O', 've', null, 'Đọc số trên cùng một vòng số với vạch 0° mà cạnh thứ nhất đang trùng.'],
    [124, 'Tiết 1', 3, 'Tên các góc nhọn, vuông, tù', 've', null, 'So từng góc với góc vuông của ê ke: nhỏ hơn → nhọn, vừa khít → vuông, lớn hơn → tù.'],
    [125, 'Tiết 1', 4, 'Hai góc nhọn, hai góc tù bằng nhau', 've', null, 'Đo bằng thước đo góc. Hai góc nhọn bằng nhau, hai góc tù bằng nhau, góc nhọn + góc tù = 180°.'],
    [125, 'Tiết 2', 1, 'Cặp cạnh vuông góc, cặp cạnh cắt nhau', 've', null, 'Góc đỉnh A, D, G vuông → hai cạnh tại mỗi đỉnh đó vuông góc. Các cặp còn lại cắt nhau nhưng không vuông góc.'],
    [125, 'Tiết 2', 2, 'Hình vuông ABCD, MN ∥ AB', 've', null, VESS + '\nc) MN vuông góc với cạnh AD và cạnh BC.'],
    [126, 'Tiết 2', 3, 'Hình xếp bằng que tính', 'chon', null, 'Đếm hình thoi nhỏ, rồi hình ghép. Que song song với que xanh: cùng hướng, không chạm nhau.'],
    [126, 'Tiết 2', 4, 'Vẽ hình theo mẫu rồi tô màu', 've', null, 'Đếm ô vuông như mẫu.'],
    [126, 'Tiết 3', 1, 'Tô hình thoi; tứ giác có cạnh song song và vuông góc', 've', null, 'a) Hình thoi: bốn cạnh bằng nhau. b) Tứ giác có một cặp cạnh song song và có góc vuông.'],
    [127, 'Tiết 3', 2, 'Cạnh hình bình hành, hình thoi', 'so', [['CD (cm)', '4'], ['NP (cm)', '3'], ['MQ (cm)', '3']], 'Hình bình hành: cạnh đối diện bằng nhau → CD = AB = 4 cm, AD = BC.\nHình thoi: bốn cạnh bằng nhau → NP = MQ = MN = 3 cm.'],
    [127, 'Tiết 3', 3, 'Vẽ thêm đoạn để có góc vuông, nhọn, tù', 've', null, 'Góc vuông: dùng ê ke. Góc nhọn: hẹp hơn góc vuông. Góc tù: rộng hơn góc vuông.'],
    [128, 'Tiết 3', 4, 'Vẽ hình chữ nhật ABCD từ AB = 5 cm', 've', null, 'Dùng ê ke vẽ AD, BC vuông góc với AB, dài 3 cm, nối D với C.\nb) AD và BC là cặp cạnh song song. AB và DC song song, AB = DC = 5 cm.'],
    [128, 'Tiết 3', 5, 'Đếm góc vuông, nhọn, tù, bẹt', 've', null, 'Đánh dấu từng góc bằng bút chì, so với ê ke rồi đếm. Góc bẹt: hai cạnh thẳng hàng (180°).'],
  ]);
  A('T37', 'vbt', [
    [132, 'Tiết 1', 1, 'Viết số theo bảng các hàng', 'so', null, 'Đọc các chữ số từ hàng cao nhất đến hàng đơn vị; hàng nào trống viết 0.'],
    [132, 'Tiết 1', 2, 'Chữ số 9 thuộc hàng nào, lớp nào; giá trị chữ số 8', 'so', [['9 trong 9 343 625: hàng', 'triệu'], ['9 trong 1 571 910: hàng', 'trăm'], ['9 trong 2 189 764: hàng', 'chục nghìn'], ['Giá trị 8 trong 12 831', '800'], ['Giá trị 8 trong 1 283 015', '80000'], ['Giá trị 8 trong 41 283', '80'], ['Giá trị 8 trong 6 314 508', '8']], 'a) 9 343 625: hàng triệu, lớp triệu; 1 571 910: hàng trăm, lớp đơn vị; 2 189 764: hàng chục nghìn, lớp nghìn.\nb) 800; 80 000; 80; 8.'],
    [132, 'Tiết 1', 3, 'Sắp xếp các số', 'so', [['a) Bé đến lớn', '4105; 4501; 5140; 5410'], ['b) Lớn đến bé', '32136; 31263; 23619; 9999']], 'a) 4 105; 4 501; 5 140; 5 410.\nb) 32 136; 31 263; 23 619; 9 999.'],
    [133, 'Tiết 1', 4, 'Đặt tính rồi tính', 'dattinh', [['7 641 − 2 815', '4826'], ['62 748 − 35 261', '27487']], 'Viết các chữ số thẳng cột, tính từ phải sang trái. 7 641 − 2 815 = 4 826; 62 748 − 35 261 = 27 487. Hai phép cộng làm tương tự rồi thử lại bằng phép trừ.'],
    [133, 'Tiết 1', 5, 'Hàng rào vườn ươm rộng 25 m, dài gấp 3, cửa 8 m', 'giaitoan', [['Chiều dài (m)', '75'], ['Hàng rào dài (m)', '192']], 'Bài giải\nChiều dài khu vườn là:\n25 × 3 = 75 (m)\nChu vi khu vườn là:\n(75 + 25) × 2 = 200 (m)\nHàng rào khu vườn dài là:\n200 − 8 = 192 (m)\nĐáp số: 192 m.'],
    [133, 'Tiết 2', 1, 'Đặt tính rồi tính (nhân, chia)', 'dattinh', [['12 043 × 5', '60215'], ['8 206 × 6', '49236'], ['67 015 : 3', '22338 dư 1'], ['9 024 : 4', '2256']], '60 215; 49 236; 22 338 (dư 1); 2 256.'],
    [134, 'Tiết 2', 2, 'Hình diện tích bé nhất; ô tô chở nặng nhất', 'chon', null, 'Đổi tất cả về cùng một đơn vị (mm² hoặc kg) rồi so sánh. Ví dụ 270 yến = 2 700 kg; 25 tạ 7 yến = 2 570 kg.'],
    [134, 'Tiết 2', 3, '250 kg gạo, 200 kg ngô chia đều 5 bao', 'giaitoan', [['Một bao gạo (kg)', '50'], ['Nhiều hơn (kg)', '10']], 'Bài giải\nMột bao tải gạo nặng là:\n250 : 5 = 50 (kg)\nMột bao tải ngô nặng là:\n200 : 5 = 40 (kg)\nMột bao tải gạo nhiều hơn một bao tải ngô là:\n50 − 40 = 10 (kg)\nĐáp số: 10 kg.'],
    [135, 'Tiết 2', 4, 'Thống kê huy chương ASEAN Para Games 11', 'so', null, 'Cộng số huy chương vàng, bạc, đồng ở dòng tổng. So sánh cột HCV của từng môn để tìm môn nhiều nhất.'],
    [135, 'Tiết 2', 5, '6 tấn 5 tạ muối, hai ô tô, hơn 500 kg', 'giaitoan', [['Ô tô thứ nhất (tạ)', '35'], ['Ô tô thứ hai (tạ)', '30']], 'Bài giải\nĐổi: 6 tấn 5 tạ = 65 tạ; 500 kg = 5 tạ\nÔ tô thứ nhất chở được là:\n(65 + 5) : 2 = 35 (tạ)\nÔ tô thứ hai chở được là:\n35 − 5 = 30 (tạ)\nĐáp số: Ô tô thứ nhất 35 tạ; ô tô thứ hai 30 tạ.'],
  ]);
})(window.GV);
