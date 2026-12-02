/* Gốc Vững 4 — HƯỚNG DẪN SOẠN TAY TOÁN HỌC KÌ 2 (SGK + VBT), dạng gọn như bt-hk1.js.
   Mỗi bài tập: [trang, phần, số bài, vài chữ nhận ra đề, dạng (k), kiểm tra, đáp số & trình bày]. Đáp số do Gốc Vững tự giải. */
(function (GV) {
  const A = GV.HK1_ADD, { ABCD, SS, DS } = GV.HK1_C;
  const DUD = (q, r) => [q + ' dư ' + r, q + 'du' + r, q + ',' + r];
  /* ===== BÀI 38. NHÂN VỚI SỐ CÓ MỘT CHỮ SỐ ===== */
  A('T38', 'sgk', [
    [4, 'Hoạt động', 1, 'Đặt tính rồi tính (nhân)', 'dattinh', [['27 283 × 3', '81849'], ['40 819 × 5', '204095'], ['374 519 × 2', '749038']], '81 849; 204 095; 749 038.'],
    [5, 'Hoạt động', 2, 'Số? (bảng nhân)', 'so', null, 'Lấy thừa số nhân với số ở cột, nhân từ phải sang trái, nhớ sang hàng bên trái.'],
    [5, 'Hoạt động', 3, 'Tuổi thọ bóng đèn đường gấp 3 lần 12 250 giờ', 'giaitoan', [['Tuổi thọ bóng đèn đường (giờ)', '36750']], 'Bài giải\nTuổi thọ của bóng đèn đường là:\n12 250 × 3 = 36 750 (giờ)\nĐáp số: 36 750 giờ.'],
    [5, 'Luyện tập', 1, 'Đặt tính rồi tính', 'dattinh', [['48 102 × 5', '240510'], ['32 419 × 4', '129676'], ['172 923 × 3', '518769']], '240 510; 129 676; 518 769.'],
    [5, 'Luyện tập', 2, 'Rô-bốt có 200 000 đồng, mua 2 bộ cờ vua', 'chon', [['Đáp án', 'B', ABCD]], '200 000 − 80 000 × 2 = 200 000 − 160 000 = 40 000 (đồng). Chọn B.'],
    [5, 'Luyện tập', 3, 'Tính giá trị của biểu thức', 'bieuthuc', [['a) 460 839 + 29 210 × 3', '548469'], ['b) 648 501 − 20 810 × 4', '565261']], 'a) = 460 839 + 87 630 = 548 469\nb) = 648 501 − 83 240 = 565 261'],
    [5, 'Luyện tập', 4, 'Hạt thóc trên bàn cờ: ô thứ hai mươi', 'giaitoan', [['Ô thứ hai mươi (hạt)', '524288']], 'Bài giải\nSố hạt thóc ở ô thứ mười chín là:\n131 072 × 2 = 262 144 (hạt)\nSố hạt thóc ở ô thứ hai mươi là:\n262 144 × 2 = 524 288 (hạt)\nĐáp số: 524 288 hạt thóc.'],
  ]);
  A('T38', 'vbt', [
    [4, 'Tiết 1', 1, 'Đặt tính rồi tính', 'dattinh', [['12 305 × 4', '49220'], ['20 318 × 5', '101590'], ['391 507 × 2', '783014']], '49 220; 101 590; 783 014.'],
    [4, 'Tiết 1', 2, 'Số? (a, b, c)', 'so', null, 'Nhân thừa số với số đã cho rồi điền kết quả; kiểm tra lại bằng cách đặt tính.'],
    [4, 'Tiết 1', 3, '2 xe bồn, mỗi xe 20 000 l nước', 'giaitoan', [['Cả hai xe (l)', '40000']], 'Bài giải\nCả hai xe bồn chở được số lít nước là:\n20 000 × 2 = 40 000 (l)\nĐáp số: 40 000 l nước.'],
    [4, 'Tiết 1', 4, 'Bác Dương mua 6 bình nước, phí giao 30 000 đồng', 'chon', [['Đáp án', 'B', ABCD]], '60 000 × 6 + 30 000 = 360 000 + 30 000 = 390 000 (đồng). Chọn B.'],
    [5, 'Tiết 2', 1, 'Đặt tính rồi tính', 'dattinh', [['16 015 × 4', '64060'], ['71 206 × 5', '356030'], ['191 832 × 3', '575496']], '64 060; 356 030; 575 496.'],
    [5, 'Tiết 2', 2, 'Cô Hoa có 250 000 đồng, mua 3 khăn trải bàn', 'chon', [['Đáp án', 'B', ABCD]], '250 000 − 70 000 × 3 = 250 000 − 210 000 = 40 000 (đồng). Chọn B.'],
    [5, 'Tiết 2', 3, 'Tính giá trị của biểu thức', 'bieuthuc', [['a) 214 728 + 391 028 × 2', '996784'], ['b) 920 312 − 18 021 × 5', '830207']], 'a) = 214 728 + 782 056 = 996 784\nb) = 920 312 − 90 105 = 830 207'],
    [5, 'Tiết 2', 4, 'Anh Khoai khắc số lên đốt tre thứ hai mươi', 'giaitoan', [['Đốt thứ hai mươi', '524288']], 'Bài giải\nSố khắc ở đốt tre thứ mười chín là:\n131 072 × 2 = 262 144\nSố khắc ở đốt tre thứ hai mươi là:\n262 144 × 2 = 524 288\nĐáp số: 524 288.'],
  ]);
  /* ===== BÀI 39. CHIA CHO SỐ CÓ MỘT CHỮ SỐ ===== */
  A('T39', 'sgk', [
    [7, 'Hoạt động', 1, 'Đặt tính rồi tính (chia)', 'dattinh', [['38 295 : 3', '12765'], ['729 316 : 4', '182329'], ['872 905 : 6', DUD('145484', 1)]], '12 765; 182 329; 145 484 (dư 1).'],
    [7, 'Hoạt động', 2, 'Bạn Nam tính đúng hay sai?', 'so', [['32 024 : 7 Nam tính', 'S', DS], ['135 612 : 6 Nam tính', 'S', DS]], 'Cả hai phép Nam đều sai.\n32 024 : 7 = 4 574 (dư 6) — Nam quên hạ tiếp và để số dư 34 lớn hơn số chia.\n135 612 : 6 = 22 602 — Nam thiếu chữ số 0 ở thương.'],
    [7, 'Hoạt động', 3, 'Cô Lan 150 000 đồng, mua 3 kg xoài còn 15 000', 'giaitoan', [['Giá 1 kg xoài (đồng)', '45000']], 'Bài giải\nSố tiền mua 3 kg xoài là:\n150 000 − 15 000 = 135 000 (đồng)\nMỗi ki-lô-gam xoài giá là:\n135 000 : 3 = 45 000 (đồng)\nĐáp số: 45 000 đồng.'],
    [8, 'Luyện tập', 1, 'Đặt tính rồi tính', 'dattinh', [['489 325 : 5', '97865'], ['542 827 : 6', DUD('90471', 1)], ['826 391 : 7', DUD('118055', 6)]], '97 865; 90 471 (dư 1); 118 055 (dư 6).'],
    [8, 'Luyện tập', 2, 'Tổng 34 500, hiệu 4 500', 'giaitoan', [['Số lớn', '19500'], ['Số bé', '15000']], 'Số lớn: (34 500 + 4 500) : 2 = 19 500\nSố bé: 19 500 − 4 500 = 15 000'],
    [8, 'Luyện tập', 3, '819 635 hộp sữa, 4 hộp một vỉ', 'giaitoan', [['Số vỉ', '204908'], ['Thừa (hộp)', '3']], '819 635 : 4 = 204 908 (dư 3).\nĐóng được nhiều nhất 204 908 vỉ, còn thừa 3 hộp sữa.'],
    [8, 'Luyện tập', 4, 'A-li-ba-ba 250 000 đồng tiền vàng chia 5 phần', 'chon', [['Đáp án', 'B', ABCD]], 'Một phần: 250 000 : 5 = 50 000. Còn lại: 250 000 − 50 000 = 200 000 đồng tiền vàng. Chọn B.'],
    [8, 'Luyện tập', 5, 'Xe nào qua được cầu (≤ 20 tấn)', 'chon', null, 'Tính phép chia trên mỗi xe (kết quả là ki-lô-gam), đổi 20 tấn = 20 000 kg. Xe nào ra số không quá 20 000 thì qua được. Ví dụ: 137 550 : 7 = 19 650 kg < 20 000 kg.'],
  ]);
  A('T39', 'vbt', [
    [6, 'Tiết 1', 1, 'Đặt tính rồi tính', 'dattinh', [['253 719 : 3', '84573'], ['721 520 : 4', '180380'], ['809 516 : 7', DUD('115645', 1)]], '84 573; 180 380; 115 645 (dư 1).'],
    [6, 'Tiết 1', 2, 'Bạn Việt tính đúng hay sai; sửa lại', 'so', null, 'Thử lại: thương × số chia + số dư phải bằng số bị chia; số dư phải bé hơn số chia. Phép nào sai thì đặt tính chia lại cẩn thận.'],
    [7, 'Tiết 1', 3, 'Bác Vân 150 000 đồng, mua 4 kg cam còn 30 000', 'giaitoan', [['Giá 1 kg cam (đồng)', '30000']], 'Bài giải\nSố tiền mua 4 kg cam là:\n150 000 − 30 000 = 120 000 (đồng)\nMỗi ki-lô-gam cam giá là:\n120 000 : 4 = 30 000 (đồng)\nĐáp số: 30 000 đồng.'],
    [7, 'Tiết 1', 4, 'Sóng vô tuyến đi A → B → A hết 982 250 km', 'chon', [['Đáp án', 'A', ABCD]], '982 250 : 2 = 491 125 (km). Chọn A.'],
    [8, 'Tiết 2', 1, 'Đặt tính rồi tính', 'dattinh', [['382 820 : 5', '76564'], ['301 537 : 4', DUD('75384', 1)], ['281 972 : 6', DUD('46995', 2)]], '76 564; 75 384 (dư 1); 46 995 (dư 2).'],
    [8, 'Tiết 2', 2, 'Tổng 23 400, hiệu 3 400', 'chon', [['a) Số bé', 'C', ABCD], ['b) Số lớn', 'B', ABCD]], 'Số bé: (23 400 − 3 400) : 2 = 10 000 → C.\nSố lớn: 10 000 + 3 400 = 13 400 → B.'],
    [8, 'Tiết 2', 3, '412 739 viên thuốc, 6 viên một vỉ', 'giaitoan', [['Số vỉ', '68789'], ['Thừa (viên)', '5']], '412 739 : 6 = 68 789 (dư 5).\nĐóng được nhiều nhất 68 789 vỉ, còn thừa 5 viên.'],
    [9, 'Tiết 2', 4, '300 000 kg hàng chia 3 phần, tàu trắng', 'chon', [['Đáp án', 'C', ABCD]], 'Một phần: 300 000 : 3 = 100 000 kg. Tàu trắng: 300 000 − 100 000 = 200 000 kg. Chọn C.'],
    [9, 'Tiết 2', 5, 'Nam có 20 000 đồng mua được món quà nào', 'chon', null, 'Tính phép chia ghi bên mỗi món (giá tiền), chọn món có giá không quá 20 000 đồng. Ví dụ: 115 200 : 6 = 19 200 đồng.'],
  ]);
  /* ===== BÀI 40. TÍNH CHẤT GIAO HOÁN VÀ KẾT HỢP CỦA PHÉP NHÂN ===== */
  A('T40', 'sgk', [
    [10, 'Hoạt động', 1, 'Tìm các cặp phép tính có cùng kết quả', 'so', null, 'Đổi chỗ các thừa số thì tích không đổi: a × b = b × a. Ghép các phép nhân có cùng hai thừa số.'],
    [10, 'Hoạt động', 2, 'Số? (giao hoán)', 'so', null, 'a × b = b × a: số còn thiếu chính là thừa số ở vế kia.'],
    [10, 'Hoạt động', 3, '15 bàn, mỗi bàn 6 người: 6 × 15', 'tinhnham', [['6 × 15', '90']], '6 × 15 = 15 × 6 = 90.'],
    [12, 'Luyện tập', 1, 'Tính bằng hai cách (theo mẫu)', 'thuantien', [['4 × 2 × 5', '40'], ['8 × 3 × 3', '72'], ['6 × 2 × 4', '48']], 'Ví dụ: 4 × 2 × 5 = (4 × 2) × 5 = 8 × 5 = 40; hoặc 4 × (2 × 5) = 4 × 10 = 40.\n8 × 3 × 3 = 72; 6 × 2 × 4 = 48.'],
    [12, 'Luyện tập', 2, 'Hai đội: biểu thức có giá trị bằng nhau', 'so', null, 'Tính giá trị từng miếng bìa (hoặc dùng tính chất giao hoán, kết hợp), bạn nào có kết quả bằng nhau thì cùng đội.'],
    [12, 'Luyện tập', 3, '3 bánh kem, mỗi bánh 5 phần, mỗi phần 2 quả dâu', 'giaitoan', [['Số quả dâu tây', '30']], 'Bài giải\nRô-bốt đã dùng tất cả số quả dâu tây là:\n3 × 5 × 2 = 30 (quả)\nĐáp số: 30 quả dâu tây.'],
    [13, 'Luyện tập', 4, 'Biết 9 × 68 130 = 613 170…, không tính', 'so', null, 'Dùng giao hoán, kết hợp: 68 130 × 9 = 613 170; 9 × 68 130 × 5 = 613 170 × 5 = 3 065 850.'],
    [13, 'Luyện tập', 5, 'Giải ô chữ', 'so', null, 'Tính giá trị mỗi biểu thức, tìm chữ cái tương ứng rồi ghép thành ô chữ.'],
    [13, 'Luyện tập', 6, 'Số? (kết hợp)', 'so', [['c) (6 × 15) × 21 = 6 × (? × 21)', '15']], 'c) 15 (tính chất kết hợp). Các câu khác làm tương tự: giữ nguyên các thừa số, chỉ đổi cách nhóm.'],
  ]);
  A('T40', 'vbt', [
    [10, 'Tiết 1', 1, 'Nối hai phép tính có cùng kết quả', 'so', null, 'a × b = b × a: nối các phép nhân có cùng thừa số.'],
    [10, 'Tiết 1', 2, 'Viết số thích hợp (giao hoán)', 'so', [['c) 632 × 2 = … × 632', '2'], ['d) 31 140 × 7 = 7 × …', '31140']], 'c) 2  d) 31 140'],
    [10, 'Tiết 1', 3, 'Dùng giao hoán tính 3 × 215', 'dattinh', [['3 × 215', '645']], '3 × 215 = 215 × 3 = 645.'],
    [10, 'Tiết 1', 4, '12 hàng, mỗi hàng 8 học sinh', 'chon', [['Đáp án', 'C', ABCD]], '12 × 8 = 8 × 12 = 96 (học sinh). Chọn C.'],
    [11, 'Tiết 2', 1, 'Tính bằng hai cách (theo mẫu)', 'thuantien', [['8 × 3 × 2', '48']], '8 × 3 × 2 = (8 × 3) × 2 = 24 × 2 = 48; hoặc 8 × (3 × 2) = 8 × 6 = 48. Các phép còn lại làm tương tự.'],
    [11, 'Tiết 2', 2, 'Tô cùng màu đám mây có giá trị bằng nhau', 'so', null, 'Tính giá trị từng biểu thức rồi tô cùng màu những đám mây có kết quả bằng nhau.'],
    [12, 'Tiết 2', 3, 'Hoạt náo: 8 hàng × 5 người × 2 bông tua', 'giaitoan', [['Số bông tua', '80']], 'Bài giải\nĐội hoạt náo viên cầm tất cả số bông tua là:\n8 × 5 × 2 = 80 (bông tua)\nĐáp số: 80 bông tua.'],
    [12, 'Tiết 2', 4, 'Biểu thức có giá trị lớn nhất, bé nhất', 'chon', [['a) Lớn nhất', 'A', ABCD], ['b) Bé nhất', 'B', ABCD]], '12 × 9 = 108; 8 × 5 × 2 = 80; 4 × 3 × 8 = 96.\na) A  b) B'],
    [12, 'Tiết 3', 1, 'Số? (giao hoán, kết hợp)', 'so', null, 'Giữ nguyên các thừa số, chỉ đổi chỗ hoặc đổi cách nhóm.'],
    [12, 'Tiết 3', 2, 'Biết 8 × 35 610 = 284 880…, viết ngay giá trị', 'so', [['a) 35 610 × 8', '284880']], 'a) 284 880 (đổi chỗ thừa số). Câu sau: (8 × 35 610) × 3 = 284 880 × 3 = 854 640.'],
    [13, 'Tiết 3', 3, 'Ô chữ: mỗi chữ cái ứng với một biểu thức', 'so', [['A: 20 × 3 × 3', '180'], ['N: 50 × 2 × 4', '400']], 'Tính từng biểu thức (A = 180, N = 400, …), viết chữ cái vào ô có số bằng giá trị đó rồi đọc ô chữ.'],
    [13, 'Tiết 3', 4, 'Viết số thích hợp', 'so', null, 'Dùng tính chất giao hoán và kết hợp để tìm số còn thiếu.'],
  ]);
  /* ===== BÀI 41. NHÂN, CHIA VỚI 10, 100, 1 000,… ===== */
  A('T41', 'sgk', [
    [15, 'Hoạt động', 1, 'Tính nhẩm (nhân, chia với 10, 100, 1 000)', 'tinhnham', [['18 390 : 10', '1839'], ['328 000 : 100', '3280'], ['378 000 : 1 000', '378']], 'Nhân với 10, 100, 1 000: viết thêm 1, 2, 3 chữ số 0. Chia: bỏ bớt 1, 2, 3 chữ số 0.\n18 390 : 10 = 1 839; 328 000 : 100 = 3 280; 378 000 : 1 000 = 378.'],
    [15, 'Hoạt động', 2, 'Rô-bốt chạy 10 vòng, mỗi vòng 375 m', 'giaitoan', [['Quãng đường (m)', '3750']], 'Bài giải\nRô-bốt đã chạy được số mét là:\n375 × 10 = 3 750 (m)\nĐáp số: 3 750 m.'],
    [15, 'Hoạt động', 3, 'Hội trường: ghế hai bên lối đi, mỗi hàng 8 chỗ', 'giaitoan', null, 'Đếm số hàng ghế mỗi bên trong tranh. Số chỗ = số hàng × 8 × 2 (hai bên). Ví dụ 10 hàng mỗi bên: 10 × 8 × 2 = 160 chỗ.'],
    [16, 'Luyện tập', 1, 'Số? (số bị chia, số chia, thương)', 'so', null, 'Thương = số bị chia : số chia. Chia cho 10, 100, 1 000 thì bỏ bớt chữ số 0.'],
    [16, 'Luyện tập', 2, 'Đổi đơn vị khối lượng', 'so', [['500 kg = ? tạ', '5'], ['400 yến = ? tạ', '40'], ['80 kg = ? yến', '8'], ['200 kg = ? tạ', '2']], '1 tạ = 100 kg = 10 yến; 1 yến = 10 kg.\na) 5 tạ; 40 tạ  b) 8 yến; 2 tạ'],
    [16, 'Luyện tập', 3, 'Tính bằng cách thuận tiện', 'thuantien', [['a) 2 136 × 5 × 2', '21360'], ['b) 5 × 2 × 33 613', '336130']], 'a) 2 136 × (5 × 2) = 2 136 × 10 = 21 360\nb) (5 × 2) × 33 613 = 10 × 33 613 = 336 130'],
    [16, 'Luyện tập', 4, 'Toa 16 đến toa 25 chở hàng, mỗi toa 12 tấn', 'giaitoan', [['Số toa chở hàng', '10'], ['Số tấn hàng', '120']], 'Bài giải\nSố toa chở hàng là:\n25 − 16 + 1 = 10 (toa)\nĐoàn tàu chở tất cả số tấn hàng là:\n12 × 10 = 120 (tấn)\nĐáp số: 120 tấn hàng.'],
    [16, 'Luyện tập', 5, 'Đường 500 m, cứ 10 m một cột đèn, hai đầu có cột', 'giaitoan', [['Số cột đèn', '51']], 'Bài giải\nSố khoảng cách là:\n500 : 10 = 50 (khoảng)\nSố cột đèn là:\n50 + 1 = 51 (cột)\nĐáp số: 51 cột đèn.'],
  ]);
  A('T41', 'vbt', [
    [14, 'Tiết 1', 1, 'Tính nhẩm', 'tinhnham', null, 'Nhân với 10, 100, 1 000 thêm 1, 2, 3 chữ số 0; chia thì bỏ bớt 1, 2, 3 chữ số 0.'],
    [14, 'Tiết 1', 2, 'Chú Hải chạy 10 vòng, mỗi vòng 350 m', 'chon', [['Đáp án', 'A', ABCD]], '350 × 10 = 3 500 (m). Chọn A.'],
    [14, 'Tiết 1', 3, 'Mỗi bên 10 hàng, mỗi hàng 6 học sinh', 'giaitoan', [['Số học sinh', '120']], 'Bài giải\nSố học sinh ở một bên lối đi là:\n6 × 10 = 60 (học sinh)\nCó tất cả số học sinh là:\n60 × 2 = 120 (học sinh)\nĐáp số: 120 học sinh.'],
    [15, 'Tiết 2', 1, 'Chạy tiếp sức 4 bạn, mỗi bạn 100 m', 'chon', [['Đáp án', 'B', ABCD]], '100 × 4 = 400 (m). Chọn B.'],
    [15, 'Tiết 2', 2, 'Viết số thích hợp (đổi khối lượng)', 'so', [['400 kg = … tạ', '4'], ['600 yến = … tạ', '60'], ['12 000 kg = … tấn', '12'], ['90 kg = … yến', '9'], ['300 kg = … tạ', '3'], ['10 000 kg = … tấn', '10']], 'a) 4 tạ; 60 tạ; 12 tấn  b) 9 yến; 3 tạ; 10 tấn'],
    [15, 'Tiết 2', 3, 'Tính bằng cách thuận tiện', 'thuantien', null, 'Nhóm 5 × 2 = 10 (hoặc 25 × 4 = 100) trước rồi nhân với số còn lại.'],
    [16, 'Tiết 2', 4, 'Lạc đà con thứ 3 đến 12 chở hàng, mỗi con 150 kg', 'giaitoan', [['Số lạc đà chở hàng', '10'], ['Số kg hàng', '1500']], 'Bài giải\nSố con lạc đà chở hàng là:\n12 − 3 + 1 = 10 (con)\nĐoàn lạc đà chở tất cả là:\n150 × 10 = 1 500 (kg)\nĐáp số: 1 500 kg hàng.'],
    [16, 'Tiết 2', 5, 'Dây đèn 2 m, cứ 10 cm một bóng', 'chon', [['Đáp án', 'C', ABCD]], '2 m = 200 cm; 200 : 10 = 20 khoảng; 20 + 1 = 21 bóng đèn. Chọn C.'],
  ]);
  /* ===== BÀI 42. TÍNH CHẤT PHÂN PHỐI CỦA PHÉP NHÂN ĐỐI VỚI PHÉP CỘNG ===== */
  A('T42', 'sgk', [
    [17, 'Hoạt động', 1, 'Tính bằng hai cách (theo mẫu)', 'bieuthuc', null, 'Cách 1: tính trong ngoặc trước rồi nhân. Cách 2: a × (b + c) = a × b + a × c.\nVí dụ: 26 × (5 + 4) = 26 × 9 = 234; 26 × 5 + 26 × 4 = 130 + 104 = 234.'],
    [18, 'Hoạt động', 2, 'Tính với m = 4, n = 5, p = 3', 'bieuthuc', [['m × (n + p)', '32'], ['m × n + m × p', '32']], 'm × (n + p) = 4 × 8 = 32; m × n + m × p = 20 + 12 = 32. Hai biểu thức này bằng nhau.'],
    [18, 'Hoạt động', 3, 'Khối Bốn 2 lớp, khối Ba 3 lớp vẽ, mỗi lớp 12 bạn', 'giaitoan', [['Số bạn học vẽ', '60']], 'Bài giải\nCả hai khối có số bạn học vẽ là:\n12 × (2 + 3) = 60 (bạn)\nĐáp số: 60 bạn.'],
    [18, 'Luyện tập', 1, 'Tính bằng hai cách (theo mẫu)', 'bieuthuc', null, '(a + b) × c = a × c + b × c. Tính cả hai cách, kết quả phải bằng nhau.'],
    [18, 'Luyện tập', 2, 'Tính bằng cách thuận tiện', 'thuantien', [['b) 45 × 66 + 45 × 4', '3150']], 'b) 45 × 66 + 45 × 4 = 45 × (66 + 4) = 45 × 70 = 3 150. Câu còn lại: lấy thừa số chung ra ngoài tương tự.'],
    [19, 'Luyện tập', 3, 'Hai đợt chuyển hàng: 3 chuyến × 44 và 3 chuyến × 56', 'giaitoan', [['Số thùng hàng', '300']], 'Bài giải\nCả hai đợt chuyển được số thùng hàng là:\n3 × 44 + 3 × 56 = 3 × (44 + 56) = 3 × 100 = 300 (thùng)\nĐáp số: 300 thùng hàng.'],
    [19, 'Luyện tập 2', 1, 'Tính rồi so sánh (nhân với một hiệu)', 'sosanh', null, 'a × (b − c) = a × b − a × c: hai biểu thức luôn bằng nhau.'],
    [19, 'Luyện tập 2', 2, 'Tính giá trị biểu thức (theo mẫu)', 'bieuthuc', null, 'Tính a × (b − c) và a × b − a × c rồi so sánh; điền dấu =.'],
    [19, 'Luyện tập 2', 3, 'Tính bằng cách thuận tiện', 'thuantien', null, 'Lấy thừa số chung ra ngoài: a × b − a × c = a × (b − c), cho ra số tròn chục, tròn trăm.'],
    [19, 'Luyện tập 2', 4, '9 tấm vải, mỗi tấm 36 m, bán 5 tấm', 'giaitoan', [['Còn lại (m)', '144']], 'Bài giải\nCửa hàng còn lại số mét vải hoa là:\n36 × (9 − 5) = 36 × 4 = 144 (m)\nĐáp số: 144 m.'],
  ]);
  A('T42', 'vbt', [
    [17, 'Tiết 1', 1, 'Tính bằng hai cách (theo mẫu)', 'bieuthuc', null, 'Cách 1: tính trong ngoặc trước. Cách 2: nhân từng số hạng rồi cộng.'],
    [17, 'Tiết 1', 2, 'Tính với m, n, p cho trước', 'bieuthuc', null, 'Thay chữ bằng số rồi tính; m × (n + p) luôn bằng m × n + m × p.'],
    [18, 'Tiết 1', 3, '5 túi cam và 4 túi xoài, mỗi túi 12 quả', 'giaitoan', [['Số quả', '108']], 'Bài giải\nCả cam và xoài có số quả là:\n12 × (5 + 4) = 12 × 9 = 108 (quả)\nĐáp số: 108 quả.'],
    [18, 'Tiết 1', 4, 'Viết số thích hợp', 'so', null, 'a × (b + c) = a × b + a × c: tìm số còn thiếu ở vế kia.'],
    [18, 'Tiết 2', 1, 'Tính bằng hai cách (theo mẫu)', 'bieuthuc', null, '(a + b) × c = a × c + b × c.'],
    [19, 'Tiết 2', 2, 'Tính bằng cách thuận tiện', 'thuantien', null, 'Lấy thừa số chung ra ngoài cho ra số tròn chục, tròn trăm.'],
    [19, 'Tiết 2', 3, 'Tính', 'thuantien', [['a) 417 × 5 + 417 × 2 + 417 × 3', '4170'], ['b) 87 × 3 + 87 × 6 + 87', '870']], 'a) 417 × (5 + 2 + 3) = 417 × 10 = 4 170\nb) 87 × (3 + 6 + 1) = 87 × 10 = 870'],
    [19, 'Tiết 2', 4, '5 hộp bút 55 000 đồng và 5 hộp 45 000 đồng', 'giaitoan', [['Số tiền (đồng)', '500000']], 'Bài giải\nCô giáo đã mua hết số tiền là:\n5 × (55 000 + 45 000) = 5 × 100 000 = 500 000 (đồng)\nĐáp số: 500 000 đồng.'],
    [20, 'Tiết 3', 1, 'Tính giá trị (nhân với một hiệu)', 'bieuthuc', null, 'a × (b − c) = a × b − a × c.'],
    [20, 'Tiết 3', 2, 'So sánh; nối biểu thức với giá trị', 'sosanh', [['(41 − 35) × 8', '48']], 'a) Điền dấu =. b) (41 − 35) × 8 = 6 × 8 = 48; các biểu thức khác tính tương tự rồi nối.'],
    [20, 'Tiết 3', 3, 'Tính bằng cách thuận tiện', 'thuantien', null, 'a × b − a × c = a × (b − c).'],
    [20, 'Tiết 3', 4, '100 hộp bút màu, bán 90 hộp, mỗi hộp 12 chiếc', 'giaitoan', [['Còn lại (chiếc)', '120']], 'Bài giải\nCửa hàng còn lại số bút màu là:\n12 × (100 − 90) = 12 × 10 = 120 (chiếc)\nĐáp số: 120 chiếc bút màu.'],
  ]);
  /* ===== BÀI 43. NHÂN VỚI SỐ CÓ HAI CHỮ SỐ ===== */
  A('T43', 'sgk', [
    [21, 'Hoạt động', 1, 'Đặt tính rồi tính', 'dattinh', [['87 × 23', '2001'], ['134 × 32', '4288']], '87 × 23 = 2 001; 134 × 32 = 4 288. Phép thứ ba làm tương tự: tích riêng thứ hai lùi sang trái một cột.'],
    [21, 'Hoạt động', 2, 'Chọn kết quả thích hợp cho mỗi phép tính', 'dattinh', [['45 × 13', '585'], ['36 × 14', '504']], '45 × 13 = 585; 36 × 14 = 504. Các phép khác đặt tính rồi nối.'],
    [21, 'Hoạt động', 3, '18 bao ngô, mỗi bao 35 kg', 'giaitoan', [['Số kg ngô', '630']], 'Bài giải\nCửa hàng có tất cả số ki-lô-gam ngô là:\n35 × 18 = 630 (kg)\nĐáp số: 630 kg ngô.'],
    [21, 'Luyện tập 1', 1, 'Số? (thừa số, tích)', 'dattinh', [['340 × 12', '4080'], ['270 × 63', '17010'], ['49 × 25', '1225'], ['66 × 58', '3828']], '4 080; 17 010; 1 225; 3 828.'],
    [21, 'Luyện tập 1', 2, 'Tính nhẩm (số tròn chục, tròn trăm)', 'tinhnham', [['24 × 30', '720'], ['36 × 40', '1440'], ['72 × 90', '6480'], ['89 × 50', '4450'], ['130 × 20', '2600'], ['450 × 70', '31500'], ['2 300 × 50', '115000'], ['17 000 × 30', '510000']], 'Nhân các số khác 0 trước rồi viết thêm các chữ số 0.\na) 720; 1 440; 6 480; 4 450  b) 2 600; 31 500; 115 000; 510 000'],
    [21, 'Luyện tập 1', 3, 'Diện tích hình chữ nhật S = a × b', 'so', [['b) a = 25 m, b = 18 m: S (m²)', '450']], 'S = a × b. b) S = 25 × 18 = 450 (m²). Câu a làm tương tự.'],
    [22, 'Luyện tập 1', 4, '12 kg xoài (30 000 đồng/kg) và 20 kg cam (25 000 đồng/kg)', 'giaitoan', [['Số tiền (đồng)', '860000']], 'Bài giải\nTiền bán xoài là:\n30 000 × 12 = 360 000 (đồng)\nTiền bán cam là:\n25 000 × 20 = 500 000 (đồng)\nCửa hàng bán được tất cả là:\n360 000 + 500 000 = 860 000 (đồng)\nĐáp số: 860 000 đồng.'],
    [22, 'Luyện tập 2', 1, 'Đặt tính rồi tính', 'dattinh', [['34 × 47', '1598'], ['62 × 19', '1178'], ['425 × 34', '14450']], '1 598; 1 178; 14 450.'],
    [22, 'Luyện tập 2', 2, 'Lập phép nhân từ thừa số và tích', 'so', null, 'Thử nhân từng cặp thừa số, cặp nào ra đúng tích đã cho thì lập phép nhân đó. Ví dụ: 72 × 60 = 4 320.'],
    [22, 'Luyện tập 2', 3, 'Hộp A 18 gói × 25 kẹo, hộp B 22 gói × 20 kẹo', 'giaitoan', [['Hộp A (cái)', '450'], ['Hộp B (cái)', '440'], ['Hơn kém (cái)', '10']], 'Bài giải\nHộp A có: 25 × 18 = 450 (cái kẹo)\nHộp B có: 20 × 22 = 440 (cái kẹo)\nHai hộp hơn kém nhau: 450 − 440 = 10 (cái kẹo)\nĐáp số: 10 cái kẹo.'],
    [22, 'Luyện tập 2', 4, 'Nhân với 11; Nam đặt hai tích riêng thẳng cột được 36', 'so', [['a) 27 × 11', '297'], ['b) Số đó là', '18']], 'a) 27 × 11 = 297.\nb) Đặt hai tích riêng thẳng cột là lấy số đó cộng với chính nó: số đó × 2 = 36, nên số đó là 36 : 2 = 18.'],
  ]);
  A('T43', 'vbt', [
    [21, 'Tiết 1', 1, 'Đặt tính rồi tính', 'dattinh', [['48 × 32', '1536'], ['208 × 44', '9152'], ['3 207 × 26', '83382']], '1 536; 9 152; 83 382.'],
    [21, 'Tiết 1', 2, 'Nối phép tính với kết quả', 'dattinh', null, 'Đặt tính từng phép ra nháp rồi nối.'],
    [21, 'Tiết 1', 3, '25 bao gạo × 45 kg, đã bán 12 bao', 'giaitoan', [['Còn lại (kg)', '585']], 'Bài giải\nSố bao gạo còn lại là:\n25 − 12 = 13 (bao)\nCửa hàng còn lại số gạo là:\n45 × 13 = 585 (kg)\nĐáp số: 585 kg gạo.'],
    [22, 'Tiết 2', 1, 'Tính nhẩm (số tròn chục)', 'tinhnham', null, 'Nhân các chữ số khác 0 rồi viết thêm các chữ số 0.'],
    [22, 'Tiết 2', 2, 'Diện tích hình chữ nhật', 'so', [['b) a = 76 m, b = 470 dm: S (m²)', '3572']], 'b) 470 dm = 47 m; S = 76 × 47 = 3 572 (m²). Nhớ đổi về cùng đơn vị.'],
    [22, 'Tiết 2', 3, '35 trứng gà × 4 000 và 45 trứng vịt × 3 500', 'giaitoan', [['Số tiền (đồng)', '297500']], 'Bài giải\nTiền bán trứng gà: 4 000 × 35 = 140 000 (đồng)\nTiền bán trứng vịt: 3 500 × 45 = 157 500 (đồng)\nTất cả: 140 000 + 157 500 = 297 500 (đồng)\nĐáp số: 297 500 đồng.'],
    [23, 'Tiết 3', 1, 'Đặt tính rồi tính', 'dattinh', [['62 × 37', '2294'], ['45 × 29', '1305'], ['315 × 46', '14490']], '2 294; 1 305; 14 490.'],
    [23, 'Tiết 3', 2, 'Lập phép nhân từ thừa số và tích', 'so', null, 'Nhân thử từng cặp thừa số, cặp nào ra đúng tích thì viết phép nhân đó.'],
    [24, 'Tiết 3', 3, 'Hộp A 22 gói × 24 kẹo, hộp B 18 gói × 25 kẹo', 'giaitoan', [['Hộp A', '528'], ['Hộp B', '450'], ['Hơn kém', '78']], 'Bài giải\nHộp A: 24 × 22 = 528 (cái kẹo)\nHộp B: 25 × 18 = 450 (cái kẹo)\nHơn kém nhau: 528 − 450 = 78 (cái kẹo)\nĐáp số: 78 cái kẹo.'],
    [24, 'Tiết 3', 4, 'Nhân với 11; Nam đặt thẳng cột được 42', 'so', [['Số đó', '21'], ['Kết quả đúng', '231']], 'Đặt thẳng cột là lấy số đó × 2 = 42, nên số đó là 21. Kết quả đúng: 21 × 11 = 231.'],
  ]);
  /* ===== BÀI 44. CHIA CHO SỐ CÓ HAI CHỮ SỐ ===== */
  A('T44', 'sgk', [
    [24, 'Hoạt động', 1, 'Đặt tính rồi tính', 'dattinh', [['322 : 14', '23'], ['325 : 14', DUD('23', 3)], ['1 557 : 42', DUD('37', 3)]], '322 : 14 = 23; 325 : 14 = 23 (dư 3); 1 557 : 42 = 37 (dư 3).\nMẹo ước lượng thương: che bớt chữ số cuối, ví dụ 32 : 14 → khoảng 2.'],
    [24, 'Hoạt động', 2, 'Tính nhẩm (cùng xoá chữ số 0)', 'tinhnham', [['450 : 90', '5'], ['560 : 70', '8'], ['320 : 80', '4'], ['45 000 : 900', '50'], ['62 700 : 300', '209'], ['6 000 : 500', '12']], 'Cùng xoá bớt số chữ số 0 ở tận cùng của số bị chia và số chia rồi chia.\na) 5; 8; 4  b) 50; 209; 12'],
    [25, 'Hoạt động', 3, '384 ghế, mỗi dãy 24 ghế', 'giaitoan', [['Số dãy', '16']], 'Bài giải\nXếp được số dãy ghế là:\n384 : 24 = 16 (dãy)\nĐáp số: 16 dãy ghế.'],
    [25, 'Luyện tập 1', 1, 'Đặt tính rồi tính (theo mẫu)', 'dattinh', [['2 294 : 62', '37'], ['27 360 : 36', '760']], '2 294 : 62 = 37; 27 360 : 36 = 760. Nhớ: lần chia nào số bị chia nhỏ hơn số chia thì viết 0 ở thương.'],
    [26, 'Luyện tập 1', 2, 'Tính rồi so sánh giá trị các biểu thức', 'bieuthuc', [['a) 60 : (2 × 5)', '6'], ['a) 60 : 2 : 5', '6'], ['b) (24 × 48) : 12', '96'], ['b) 24 × (48 : 12)', '96']], 'a) Cả ba biểu thức đều bằng 6. b) Cả ba biểu thức đều bằng 96.\nNhận xét: chia một số cho một tích = chia lần lượt cho từng thừa số.'],
    [26, 'Luyện tập 1', 3, 'Sân bóng diện tích 7 140 m², chiều rộng 68 m', 'giaitoan', [['Chiều dài (m)', '105'], ['Chu vi (m)', '346']], 'Bài giải\nChiều dài sân bóng là:\n7 140 : 68 = 105 (m)\nChu vi sân bóng là:\n(105 + 68) × 2 = 346 (m)\nĐáp số: 346 m.'],
    [26, 'Luyện tập 2', 1, 'Số? (thừa số, tích)', 'dattinh', [['86 × 45', '3870'], ['126 × 18', '2268']], '86 × 45 = 3 870; 126 × 18 = 2 268. Ô thiếu thừa số: lấy tích chia cho thừa số đã biết.'],
    [26, 'Luyện tập 2', 2, 'Viết theo mẫu (số dư)', 'so', null, 'Chia số bị chia cho số chia, ghi thương và số dư; thử lại: thương × số chia + số dư = số bị chia.'],
    [26, 'Luyện tập 2', 3, '28 hàng × 15 người, xếp lại mỗi hàng 20 người', 'chon', [['Đáp án', 'C', ABCD]], '15 × 28 = 420 (người); 420 : 20 = 21 (hàng). Chọn C.'],
    [26, 'Luyện tập 2', 4, '2 115 nan hoa, mỗi bánh 36 nan, xe hai bánh', 'giaitoan', [['Số xe đạp', '29'], ['Thừa (nan hoa)', '27']], 'Bài giải\nMỗi xe đạp cần số nan hoa là:\n36 × 2 = 72 (nan hoa)\n2 115 : 72 = 29 (dư 27)\nVậy lắp được nhiều nhất cho 29 xe đạp và còn thừa 27 nan hoa.\nĐáp số: 29 xe đạp, thừa 27 nan hoa.'],
  ]);
  A('T44', 'vbt', [
    [25, 'Tiết 1', 1, 'Đặt tính rồi tính', 'dattinh', [['1 288 : 28', '46'], ['1 554 : 42', '37'], ['3 109 : 35', DUD('88', 29)]], '46; 37; 88 (dư 29).'],
    [25, 'Tiết 1', 2, 'Nối phép tính với kết quả', 'dattinh', null, 'Đặt tính từng phép ra nháp rồi nối.'],
    [26, 'Tiết 1', 3, '432 ghế xếp đều 36 dãy', 'giaitoan', [['Mỗi dãy (ghế)', '12']], 'Bài giải\nMỗi dãy xếp số ghế là:\n432 : 36 = 12 (cái)\nĐáp số: 12 cái ghế.'],
    [26, 'Tiết 1', 4, '>; <; = ?', 'sosanh', [['a) 384 : 24 … 384 : 12', '<', SS], ['b) 960 : 24 … 480 : 12', '=', SS]], 'a) 16 < 32  b) 40 = 40'],
    [26, 'Tiết 2', 1, 'Đặt tính rồi tính', 'dattinh', [['2 294 : 31', '74'], ['4 896 : 24', '204'], ['17 850 : 34', '525']], '74; 204; 525.'],
    [26, 'Tiết 2', 2, 'Tính giá trị của biểu thức', 'bieuthuc', [['a) 84 : (2 × 3)', '14'], ['a) 84 : 2 : 3', '14'], ['b) (64 × 48) : 16', '192'], ['b) 64 × (48 : 16)', '192']], 'a) Cả ba biểu thức bằng 14. b) Cả ba biểu thức bằng 192.'],
    [27, 'Tiết 2', 3, 'Vườn 792 m², chiều dài 36 m', 'giaitoan', [['Chiều rộng (m)', '22'], ['a) Chu vi (m)', '116'], ['b) Diện tích tăng (m²)', '108']], 'Bài giải\na) Chiều rộng: 792 : 36 = 22 (m)\nChu vi: (36 + 22) × 2 = 116 (m)\nb) Diện tích tăng thêm: 36 × 3 = 108 (m²)\nĐáp số: a) 116 m; b) 108 m².'],
    [27, 'Tiết 3', 1, 'Số? (thừa số, tích)', 'dattinh', null, 'Tích = thừa số × thừa số; thừa số chưa biết = tích : thừa số đã biết.'],
    [28, 'Tiết 3', 2, 'Viết số thích hợp vào ô trống (theo mẫu)', 'so', null, 'Ghi thương và số dư; viết là: số bị chia : số chia = thương (dư …).'],
    [28, 'Tiết 3', 3, 'Đội đồng diễn xếp lại thành 24 hàng', 'chon', null, 'Tính tổng số người = số hàng × số người mỗi hàng, rồi chia cho 24 hàng.'],
    [28, 'Tiết 3', 4, 'Mỗi xe 16 người vừa đủ 11 xe; xếp mỗi xe 24 người', 'giaitoan', [['Số ô tô', '7'], ['Thừa (người)', '8']], 'Bài giải\nTổng số người là:\n16 × 11 = 176 (người)\n176 : 24 = 7 (dư 8)\nVậy cần nhiều nhất 7 ô tô và còn thừa 8 người.\nĐáp số: 7 ô tô, thừa 8 người.'],
  ]);
  /* ===== BÀI 45. ƯỚC LƯỢNG TRONG TÍNH TOÁN ===== */
  A('T45', 'sgk', [
    [27, 'Thực hành', 1, 'Ước lượng: khoảng mấy nghìn, mấy chục nghìn', 'tinhnham', [['7 960 + 1 980 (nghìn)', '10'], ['5 985 − 3 897 (nghìn)', '2'], ['19 870 + 30 480 (chục nghìn)', '5'], ['50 217 − 21 052 (chục nghìn)', '3']], 'Làm tròn rồi tính: 8 000 + 2 000 = 10 000 (khoảng 10 nghìn); 6 000 − 4 000 = 2 000 (2 nghìn); 20 000 + 30 000 = 50 000 (5 chục nghìn); 50 000 − 20 000 = 30 000 (3 chục nghìn).'],
    [27, 'Thực hành', 2, 'Khẳng định đúng hay sai (vườn thảo mộc)', 'so', null, 'Làm tròn các cạnh như Rô-bốt (39 → 40, 19 → 20). Khi làm tròn lên thì kết quả thật nhỏ hơn kết quả ước lượng; xét từng khẳng định theo ý đó.'],
    [28, 'Thực hành', 3, 'Trò chơi đua ngựa: Đúng hay sai?', 'so', null, 'Ước lượng nhanh kết quả phép tính trọng tài đưa ra để giơ cờ xanh (đúng) hay đỏ (sai).'],
  ]);
  A('T45', 'vbt', [
    [29, 'Tiết 1', 1, 'Ước lượng kết quả phép tính', 'tinhnham', [['3 890 + 2 950 (nghìn)', '7'], ['7 025 + 4 870 (nghìn)', '12'], ['8 952 − 2 095 (nghìn)', '7'], ['38 971 + 19 458 (chục nghìn)', '6'], ['60 813 − 21 344 (chục nghìn)', '4']], 'a) 4 000 + 3 000 = khoảng 7 nghìn.\nb) 7 000 + 5 000 = 12 nghìn; 9 000 − 2 000 = 7 nghìn; 40 000 + 20 000 = 6 chục nghìn; 60 000 − 20 000 = 4 chục nghìn.'],
    [29, 'Tiết 1', 2, 'Ước lượng diện tích, chiều rộng; tích, thương', 'tinhnham', [['c) 713 × 29 khoảng … nghìn', '21'], ['c) 804 : 41 khoảng … chục', '2']], 'Làm tròn các số đến hàng chục (hoặc trăm) rồi tính.\nc) 700 × 30 = 21 000 (khoảng 21 nghìn); 800 : 40 = 20 (khoảng 2 chục).'],
    [30, 'Tiết 1', 3, 'Đúng hay sai (ước lượng)', 'so', null, 'Làm tròn từng thừa số, số chia rồi tính nhẩm để kiểm tra khẳng định.'],
    [30, 'Tiết 1', 4, 'Cân nặng trâu, bò, bê (khoảng mấy tạ)', 'so', null, 'Làm tròn mỗi cân nặng đến hàng trăm ki-lô-gam (tạ) rồi cộng, trừ hoặc chia.'],
    [30, 'Tiết 1', 5, '10 vệ tinh 69 kg và 20 vệ tinh 71 kg', 'so', [['Khoảng … tạ', '21']], 'Làm tròn 69 → 70, 71 → 70. 70 × 30 = 2 100 kg = 21 tạ.'],
  ]);
  /* ===== BÀI 46. TÌM SỐ TRUNG BÌNH CỘNG ===== */
  A('T46', 'sgk', [
    [29, 'Hoạt động', 1, 'Tìm số trung bình cộng', 'tinhnham', [['a) 20 và 30', '25'], ['b) 10, 20 và 30', '20'], ['c) 5, 12 và 19', '12']], 'Trung bình cộng = tổng các số : số các số hạng.\na) (20 + 30) : 2 = 25  b) 60 : 3 = 20  c) 36 : 3 = 12'],
    [29, 'Hoạt động', 2, 'b) 4 lớp có 35, 37, 43 và 45 học sinh', 'giaitoan', [['Trung bình mỗi lớp', '40']], 'Bài giải\nTrung bình mỗi lớp có số học sinh là:\n(35 + 37 + 43 + 45) : 4 = 40 (học sinh)\nĐáp số: 40 học sinh.'],
    [30, 'Hoạt động', 3, 'Trung bình mỗi chặng đua xe đạp', 'giaitoan', [['Trung bình (km)', '111']], 'Bài giải\nTrung bình mỗi chặng dài là:\n(60 + 188 + 42 + 154) : 4 = 111 (km)\nĐáp số: 111 km.'],
    [30, 'Luyện tập', 1, 'Số ở nhuỵ hoa = TBC các số ở cánh hoa', 'so', null, 'Cộng các số ở cánh hoa rồi chia cho số cánh.'],
    [30, 'Luyện tập', 2, '8 bao tẻ 400 kg và 4 bao nếp 224 kg', 'giaitoan', [['Trung bình mỗi bao (kg)', '52']], 'Bài giải\nTổng số bao thóc: 8 + 4 = 12 (bao)\nTổng cân nặng: 400 + 224 = 624 (kg)\nTrung bình mỗi bao nặng: 624 : 12 = 52 (kg)\nĐáp số: 52 kg.'],
    [30, 'Luyện tập', 3, 'Ngày 1 làm 20 bánh, ngày 2 nhiều hơn 4 bánh', 'giaitoan', [['Trung bình mỗi ngày', '22']], 'Bài giải\nNgày thứ hai làm được: 20 + 4 = 24 (cái)\nTrung bình mỗi ngày: (20 + 24) : 2 = 22 (cái)\nĐáp số: 22 cái bánh giầy.'],
    [30, 'Luyện tập', 4, 'Rô-bốt đã viết số nào? (TBC = 15)', 'so', null, 'Tổng các số = 15 × số các số. Lấy tổng đó trừ đi các số đã biết (của Nam, Mai) được số Rô-bốt viết.'],
  ]);
  A('T46', 'vbt', [
    [31, 'Tiết 1', 1, 'Số trung bình cộng của các số', 'tinhnham', [['a) 10 và 20', '15']], 'a) (10 + 20) : 2 = 15. Các câu sau: cộng các số rồi chia cho số các số hạng.'],
    [31, 'Tiết 1', 2, '4 học sinh nặng 27, 30, 32, 35 kg', 'giaitoan', [['Trung bình (kg)', '31']], 'Bài giải\nTrung bình mỗi bạn nặng là:\n(27 + 30 + 32 + 35) : 4 = 31 (kg)\nĐáp số: 31 kg.'],
    [31, 'Tiết 1', 3, 'Số học sinh xuất sắc các lớp khối Bốn', 'giaitoan', null, 'Cộng số học sinh xuất sắc của các lớp trong bảng rồi chia cho số lớp.'],
    [32, 'Tiết 1', 4, 'Chiều cao cầu thủ hai trường (không tính)', 'so', null, 'So từng cặp chiều cao: nếu cầu thủ của trường này đều cao hơn (hoặc tổng lớn hơn) thì trung bình cũng cao hơn, vì cùng chia cho 5.'],
    [33, 'Tiết 2', 1, 'Số ở hình tròn = TBC số ở hình vuông', 'so', null, 'Cộng các số ở hình vuông rồi chia cho số hình vuông.'],
    [33, 'Tiết 2', 2, '6 chai xanh 1 320 ml, 8 chai trắng 1 480 ml', 'chon', [['Đáp án', 'C', ABCD]], '(1 320 + 1 480) : (6 + 8) = 2 800 : 14 = 200 (ml). Chọn C.'],
    [33, 'Tiết 2', 3, 'Ngày 1 đạp 1 500 m, ngày 2 nhiều hơn 500 m', 'giaitoan', [['Trung bình (m)', '1750']], 'Bài giải\nNgày thứ hai: 1 500 + 500 = 2 000 (m)\nTrung bình mỗi ngày: (1 500 + 2 000) : 2 = 1 750 (m)\nĐáp số: 1 750 m.'],
    [33, 'Tiết 2', 4, 'Ngăn trên 15 quyển, TBC mỗi ngăn 20 quyển', 'chon', [['Đáp án', 'C', ABCD]], 'Tổng hai ngăn: 20 × 2 = 40 (quyển). Ngăn dưới: 40 − 15 = 25 (quyển). Chọn C.'],
  ]);
  /* ===== BÀI 47. BÀI TOÁN LIÊN QUAN ĐẾN RÚT VỀ ĐƠN VỊ ===== */
  A('T47', 'sgk', [
    [31, 'Hoạt động 1', 1, '20 kg đường chia đều 10 túi; 3 túi', 'giaitoan', [['Mỗi túi (kg)', '2'], ['3 túi (kg)', '6']], 'Bài giải\nMỗi túi có số ki-lô-gam đường là:\n20 : 10 = 2 (kg)\n3 túi như vậy có số ki-lô-gam đường là:\n2 × 3 = 6 (kg)\nĐáp số: 6 kg đường.'],
    [31, 'Hoạt động 1', 2, '60 quả trứng xếp đều 6 khay; 4 khay', 'giaitoan', [['4 khay (quả)', '40']], 'Bài giải\nMỗi khay có: 60 : 6 = 10 (quả)\n4 khay có: 10 × 4 = 40 (quả)\nĐáp số: 40 quả trứng.'],
    [31, 'Hoạt động 1', 3, 'Số? (số tiền tương ứng)', 'so', null, 'Tìm giá của 1 vật trước (chia), rồi nhân với số vật cần tìm.'],
    [32, 'Hoạt động 2', 1, 'Mua 5 thước hết 40 000 đồng; 24 000 đồng mua mấy chiếc', 'giaitoan', [['Giá 1 thước (đồng)', '8000'], ['Số thước', '3']], 'Bài giải\nGiá tiền một chiếc thước là:\n40 000 : 5 = 8 000 (đồng)\nMai mua được số thước là:\n24 000 : 8 000 = 3 (chiếc)\nĐáp số: 3 chiếc thước.'],
    [32, 'Hoạt động 2', 2, '24 hộp sữa chua vào 6 vỉ; 16 hộp được mấy vỉ', 'giaitoan', [['Số vỉ', '4']], 'Bài giải\nMỗi vỉ có: 24 : 6 = 4 (hộp)\n16 hộp đóng được: 16 : 4 = 4 (vỉ)\nĐáp số: 4 vỉ.'],
    [32, 'Luyện tập', 1, 'Đổi 9 kg giấy được 3 cây; 12 kg được mấy cây', 'giaitoan', [['Số cây', '4']], 'Bài giải\nĐổi 1 cây cần: 9 : 3 = 3 (kg giấy)\nMai đổi được: 12 : 3 = 4 (cây)\nĐáp số: 4 cây.'],
    [32, 'Luyện tập', 2, '4 que tính thành hình vuông chu vi 60 cm', 'giaitoan', [['Độ dài 1 que (cm)', '15']], 'Mỗi que dài: 60 : 4 = 15 (cm). Đếm số que tạo nên đường bao của mỗi hình rồi nhân với 15 cm để được chu vi.'],
  ]);
  A('T47', 'vbt', [
    [34, 'Tiết 1', 1, '72 hộp sữa chua chia đều 12 vỉ; 5 vỉ', 'giaitoan', [['5 vỉ (hộp)', '30']], 'Bài giải\nMỗi vỉ có: 72 : 12 = 6 (hộp)\n5 vỉ có: 6 × 5 = 30 (hộp)\nĐáp số: 30 hộp sữa chua.'],
    [34, 'Tiết 1', 2, '54 hoa cúc vào 6 lọ, 45 hoa hồng vào 9 lọ', 'giaitoan', [['a) 5 lọ cúc', '45'], ['b) 4 lọ hồng', '20']], 'Bài giải\na) Mỗi lọ cúc: 54 : 6 = 9 (bông); 5 lọ: 9 × 5 = 45 (bông)\nb) Mỗi lọ hồng: 45 : 9 = 5 (bông); 4 lọ: 5 × 4 = 20 (bông)\nĐáp số: a) 45 bông; b) 20 bông.'],
    [35, 'Tiết 1', 3, 'Số? (giá tiền vở)', 'so', [['b) 6 quyển gấp … lần 2 quyển', '3']], 'Tìm giá 1 quyển trước. b) 6 : 2 = 3 nên số tiền gấp 3 lần.'],
    [35, 'Tiết 2', 1, '4 kg cam 100 000 đồng; 125 000 đồng mua mấy kg', 'giaitoan', [['Số kg', '5']], 'Bài giải\nGiá 1 kg cam: 100 000 : 4 = 25 000 (đồng)\nMua được: 125 000 : 25 000 = 5 (kg)\nĐáp số: 5 kg cam.'],
    [35, 'Tiết 2', 2, '84 bánh vào 14 hộp; 54 bánh được mấy hộp', 'giaitoan', [['Số hộp', '9']], 'Bài giải\nMỗi hộp: 84 : 14 = 6 (chiếc)\n54 chiếc đóng được: 54 : 6 = 9 (hộp)\nĐáp số: 9 hộp.'],
    [35, 'Tiết 2', 3, 'Dây nhôm 52 cm gấp hình vuông; gấp ngôi sao', 'giaitoan', [['Cạnh hình vuông (cm)', '13']], 'Cạnh hình vuông: 52 : 4 = 13 (cm). Đếm số cạnh của hình ngôi sao rồi nhân với 13 cm (ví dụ ngôi sao 10 cạnh: 13 × 10 = 130 cm).'],
    [36, 'Tiết 2', 4, 'Đội đỏ 100 người 20 hàng; đội xanh 85, vàng hơn 50', 'giaitoan', [['Mỗi hàng (người)', '5'], ['a) Đội xanh (hàng)', '17'], ['b) Nhiều hơn (hàng)', '10']], 'Bài giải\nMỗi hàng có: 100 : 20 = 5 (người)\na) Đội áo xanh xếp được: 85 : 5 = 17 (hàng)\nb) 50 người hơn thì xếp được nhiều hơn: 50 : 5 = 10 (hàng)\nĐáp số: a) 17 hàng; b) 10 hàng.'],
  ]);
  /* ===== BÀI 48. LUYỆN TẬP CHUNG ===== */
  A('T48', 'sgk', [
    [33, 'Luyện tập 1', 1, 'Tính nhẩm (nhân, chia với 10, 100, 1 000)', 'tinhnham', [['48 256 × 10', '482560'], ['5 437 × 100', '543700'], ['7 192 × 1 000', '7192000'], ['625 400 : 100', '6254'], ['395 800 : 10', '39580'], ['960 000 : 1 000', '960']], 'a) 482 560; 543 700; 7 192 000  b) 6 254; 39 580; 960'],
    [33, 'Luyện tập 1', 2, 'Đặt tính rồi tính', 'dattinh', [['91 207 × 8', '729656'], ['37 872 : 9', '4208'], ['2 615 × 63', '164745']], '729 656; 4 208; 164 745. Phép chia cho số có hai chữ số làm tương tự Bài 44.'],
    [33, 'Luyện tập 1', 3, 'Vườn hoa hồng 14 m × 10 m, vườn cúc cạnh 12 m: Đ, S', 'so', [['a) Chu vi bằng nhau', 'Đ', DS], ['b) Diện tích bằng nhau', 'S', DS], ['c) Diện tích hồng bé hơn cúc', 'Đ', DS]], 'Hồng: chu vi (14 + 10) × 2 = 48 m; diện tích 140 m². Cúc: chu vi 12 × 4 = 48 m; diện tích 144 m².\na) Đ  b) S  c) Đ'],
    [33, 'Luyện tập 1', 4, '1 lớp 27 học sinh và 6 lớp, mỗi lớp 34', 'giaitoan', [['Trung bình mỗi lớp', '33']], 'Bài giải\nSố học sinh khối 4: 27 + 34 × 6 = 231 (học sinh)\nSố lớp: 1 + 6 = 7 (lớp)\nTrung bình mỗi lớp: 231 : 7 = 33 (học sinh)\nĐáp số: 33 học sinh.'],
    [34, 'Luyện tập 2', 1, 'Tính nhẩm (theo mẫu)', 'tinhnham', [['20 × 40', '800'], ['70 × 60', '4200'], ['400 × 20', '8000'], ['900 × 30', '27000'], ['900 : 30', '30'], ['240 : 80', '3'], ['3 600 : 600', '6'], ['28 000 : 400', '70']], '800; 4 200; 8 000; 27 000; 30; 3; 6; 70.'],
    [34, 'Luyện tập 2', 2, '15 thùng xoài 675 kg, bán 8 thùng', 'giaitoan', [['Mỗi thùng (kg)', '45'], ['Còn lại (kg)', '315']], 'Bài giải\nMỗi thùng nặng: 675 : 15 = 45 (kg)\nSố thùng còn lại: 15 − 8 = 7 (thùng)\nCòn lại: 45 × 7 = 315 (kg)\nĐáp số: 315 kg xoài.'],
    [34, 'Luyện tập 2', 3, 'Ô cửa có phép tính kết quả lớn nhất', 'so', null, 'Tính kết quả ở 4 ô cửa A, B, C, D; ô lớn nhất là ô có quà. Mai – A, Việt – B, Nam – C, Rô-bốt – D.'],
    [34, 'Luyện tập 2', 4, 'Tính bằng cách thuận tiện', 'thuantien', null, 'Ghép các thừa số thành 10, 100 hoặc lấy thừa số chung ra ngoài.'],
    [35, 'Luyện tập 3', 1, 'Số? (phép tính đã đặt sẵn)', 'dattinh', null, 'Thực hiện lại từng bước nhân, chia để tìm chữ số còn thiếu.'],
    [35, 'Luyện tập 3', 2, '72 bút vào 6 hộp; 760 bút xếp được mấy hộp', 'giaitoan', [['Số hộp', '63'], ['Thừa (bút)', '4']], 'Bài giải\nMỗi hộp có: 72 : 6 = 12 (cái)\n760 : 12 = 63 (dư 4)\nXếp được 63 hộp, còn thừa 4 cái bút chì.\nĐáp số: 63 hộp, thừa 4 cái.'],
    [35, 'Luyện tập 3', 3, 'Đường đến kho báu: kết quả là số lẻ', 'so', null, 'Tính từng phép, đi theo các đoạn có kết quả lẻ (tận cùng 1, 3, 5, 7, 9). Ví dụ 163 × 7 = 1 141 là số lẻ.'],
    [35, 'Luyện tập 3', 4, 'Tính bằng cách thuận tiện', 'thuantien', null, 'a × b + a × c = a × (b + c); a × b − a × c = a × (b − c).'],
  ]);
  A('T48', 'vbt', [
    [37, 'Tiết 1', 1, 'Tính nhẩm', 'tinhnham', null, 'Nhân với 10, 100, 1 000: thêm chữ số 0; chia: bỏ bớt chữ số 0.'],
    [37, 'Tiết 1', 2, 'Đặt tính rồi tính', 'dattinh', [['81 207 × 6', '487242'], ['41 072 : 8', '5134'], ['3 512 × 54', '189648'], ['159 200 : 67', DUD('2376', 8)]], '487 242; 5 134; 189 648; 2 376 (dư 8).'],
    [38, 'Tiết 1', 3, 'Vườn hồng 18 m × 10 m, vườn cúc cạnh 13 m: Đ, S', 'so', [['a) Chu vi bằng nhau', 'S', DS], ['b) Diện tích bằng nhau', 'S', DS], ['c) Diện tích hồng bé hơn cúc', 'S', DS]], 'Hồng: chu vi 56 m, diện tích 180 m². Cúc: chu vi 52 m, diện tích 169 m². Cả ba ý đều S.'],
    [38, 'Tiết 1', 4, '6 lớp × 35 và 3 lớp × 32 học sinh', 'giaitoan', [['Trung bình mỗi lớp', '34']], 'Bài giải\nTổng số học sinh: 35 × 6 + 32 × 3 = 306 (học sinh)\nSố lớp: 6 + 3 = 9 (lớp)\nTrung bình mỗi lớp: 306 : 9 = 34 (học sinh)\nĐáp số: 34 học sinh.'],
    [38, 'Tiết 1', 5, 'Tính giá trị của biểu thức', 'bieuthuc', null, 'Nhân, chia trước; cộng, trừ sau.'],
    [38, 'Tiết 2', 1, 'Tính nhẩm (theo mẫu)', 'tinhnham', [['270 : 90', '3'], ['35 000 : 500', '70']], 'Cùng xoá chữ số 0 ở số bị chia và số chia: 270 : 90 = 27 : 9 = 3; 35 000 : 500 = 350 : 5 = 70.'],
    [39, 'Tiết 2', 2, '765 kg vú sữa vào 17 thùng, bán 9 thùng', 'giaitoan', [['Còn lại (kg)', '360']], 'Bài giải\nMỗi thùng: 765 : 17 = 45 (kg)\nCòn lại: 17 − 9 = 8 (thùng)\nSố vú sữa còn lại: 45 × 8 = 360 (kg)\nĐáp số: 360 kg.'],
    [39, 'Tiết 2', 3, 'Ô cửa có kết quả bé nhất', 'so', null, 'Tính kết quả ở 4 ô cửa; ô bé nhất có quà. Mai – A, Việt – B, Nam – C, Rô-bốt – D.'],
    [40, 'Tiết 2', 4, 'Tính bằng cách thuận tiện', 'thuantien', null, 'Ghép thừa số tròn chục, tròn trăm hoặc lấy thừa số chung ra ngoài.'],
    [40, 'Tiết 3', 1, 'Số? (phép tính đặt sẵn)', 'dattinh', null, 'Làm lại từng bước để tìm chữ số còn thiếu; thử lại bằng phép ngược.'],
    [40, 'Tiết 3', 2, '56 áo vào 7 hộp; 765 áo xếp được mấy hộp', 'giaitoan', [['Số hộp', '95'], ['Thừa (áo)', '5']], 'Bài giải\nMỗi hộp có: 56 : 7 = 8 (cái)\n765 : 8 = 95 (dư 5)\nXếp được 95 hộp, còn thừa 5 cái áo.\nĐáp số: 95 hộp, thừa 5 cái áo.'],
    [41, 'Tiết 3', 3, 'Đường đến kho báu: kết quả là số chẵn', 'so', null, 'Tính từng phép, tô các đoạn có kết quả chẵn (tận cùng 0, 2, 4, 6, 8).'],
    [41, 'Tiết 3', 4, 'Tính bằng cách thuận tiện', 'thuantien', [['b) 79 × 65 − 79 × 55 + 21', '811']], 'b) 79 × (65 − 55) + 21 = 790 + 21 = 811. Câu a: lấy thừa số chung ra ngoài tương tự.'],
  ]);
  /* ===== BÀI 49. DÃY SỐ LIỆU THỐNG KÊ ===== */
  A('T49', 'sgk', [
    [37, 'Hoạt động', 1, 'Bàn thắng: 7, 6, 2, 4', 'so', [['a) Dũng ghi', '4'], ['b) Nhiều nhất', '7'], ['c) Số bạn hơn 5 bàn', '2']], 'a) 4 bàn  b) 7 bàn  c) 2 bạn (Nam, Việt)'],
    [37, 'Hoạt động', 2, 'Số sách mỗi bạn đọc: xếp thứ tự', 'so', null, 'Đọc số sách dưới mỗi bạn, viết dãy số từ bé đến lớn, rồi từ lớn đến bé.'],
    [37, 'Hoạt động', 3, 'Số chữ cái tên các bạn: 4, 3, 2, 3, 4, 5, 3, 5', 'so', [['a) Có bao nhiêu số', '8'], ['a) Số đầu tiên', '4'], ['b) Nhiều nhất', '5'], ['b) Ít nhất', '2'], ['c) Có bạn tên Nguyệt?', 'Không', ['Có', 'Không']]], 'a) 8 số; số đầu là 4. b) Nhiều nhất 5 chữ cái, ít nhất 2. c) Không, vì "Nguyệt" có 6 chữ cái mà dãy không có số 6.'],
    [38, 'Luyện tập', 1, 'Dâu tây: 2, 3, 4, 5, 7, 8, 10, 13', 'so', [['a) Số ngày', '8'], ['b) Ngày hái ít nhất', 'Chủ nhật', ['Chủ nhật', 'Thứ Hai', 'Chủ nhật tuần này']], ['c) Tăng hay giảm', 'Tăng', ['Tăng', 'Giảm']]], 'a) 8 ngày  b) Chủ nhật tuần trước (ngày đầu tiên)  c) Tăng sau mỗi ngày.'],
    [38, 'Luyện tập', 2, 'Tập thể dục: 20, 40, 10, 50, 30 phút', 'so', [['a) Số thành viên', '5'], ['b) Trung bình (phút)', '30']], 'a) 5 người. b) (20 + 40 + 10 + 50 + 30) : 5 = 30 (phút).'],
    [38, 'Luyện tập', 3, 'Khảo sát số giờ ngủ của nhóm', 've', null, 'Hỏi từng bạn, ghi thành dãy số liệu; đếm số bạn, tìm số nhỏ nhất, đếm số bạn ngủ từ 9 đến 12 giờ.'],
  ]);
  A('T49', 'vbt', [
    [42, 'Tiết 1', 1, 'Bóng rổ: 13, 7, 8, 21 điểm', 'so', [['a) Điểm lớn nhất', '21'], ['b) Số bạn hơn 10 điểm', '2']], 'a) 21 điểm  b) 2 bạn (Hùng 13, Hoàng 21)'],
    [42, 'Tiết 1', 2, 'Câu đố: 27, 31, 28, 19 câu', 'so', [['a) Từ bé đến lớn', '19; 27; 28; 31'], ['b) Từ lớn đến bé', '31; 28; 27; 19']], 'a) 19, 27, 28, 31  b) 31, 28, 27, 19'],
    [42, 'Tiết 1', 3, 'Số cá: 5, 2, 6, 4, 3, 7, 4, 4', 'so', [['a) Số các số', '8'], ['b) Nhiều nhất (con)', '7'], ['b) Ít nhất (con)', '2'], ['c) Có loài chỉ 1 con?', 'Không', ['Có', 'Không']]], 'a) 8 số  b) 7 con; 2 con  c) Không, vì dãy không có số 1.'],
    [43, 'Tiết 1', 4, 'Bánh bán: 90, 87, 85, 79, 75, 72, 70 — Đ, S', 'so', [['a) Dãy có 8 số', 'S', DS], ['b) Nhiều nhất vào ngày đầu tuần', 'Đ', DS], ['c) Tăng dần', 'S', DS]], 'a) S (7 số)  b) Đ  c) S (giảm dần)'],
    [43, 'Tiết 2', 1, 'Giấy loại: 35, 40, 42, 56, 61 kg', 'so', [['a) Ít nhất vào ngày thứ', '1'], ['b) Tăng hay giảm', 'Tăng', ['Tăng', 'Giảm']], ['c) Tổng (kg)', '234']], 'a) Ngày đầu tiên (35 kg)  b) Tăng  c) 35 + 40 + 42 + 56 + 61 = 234 (kg)'],
    [44, 'Tiết 2', 2, 'Số diều: 8, 3, 2, 7, 5, 5, 5, 5, 6, 4', 'so', [['a) Số bạn', '10'], ['b) Trung bình mỗi bạn', '5']], 'a) 10 bạn  b) Tổng 50 con diều; 50 : 10 = 5 (con)'],
    [44, 'Tiết 2', 3, 'Khảo sát số giờ tự học', 've', null, 'Ghi số giờ tự học của từng bạn thành dãy số liệu, đếm số bạn và số bạn học hơn 1 giờ.'],
    [44, 'Tiết 2', 4, 'Điểm của Mai: 14, 8, 19, 11', 'so', [['a) Trung bình', '13'], ['b) Lượt thứ năm', '23']], 'a) (14 + 8 + 19 + 11) : 4 = 52 : 4 = 13 (điểm)\nb) Tổng 5 lượt cần: 15 × 5 = 75; lượt thứ năm: 75 − 52 = 23 (điểm)'],
  ]);
  /* ===== BÀI 50. BIỂU ĐỒ CỘT ===== */
  const BDC = 'Đọc biểu đồ cột: hàng dưới là tên (lớp, ngày, tháng…), số ở đỉnh cột (hoặc dóng ngang sang trục bên trái) là số lượng. Cột cao hơn là nhiều hơn.';
  A('T50', 'sgk', [
    [40, 'Hoạt động', 1, 'Số sách các lớp 4A–4E đóng góp', 'so', null, BDC + '\na) Đọc số ở đỉnh từng cột. b) Cột cao nhất, thấp nhất. c) Đếm các cột có số lớn hơn 50.'],
    [40, 'Hoạt động', 2, 'Học sinh mượn sách: 35, 50, 50, 70, 115', 'so', [['b) Hai ngày bằng nhau', 'Thứ Ba và Thứ Tư', ['Thứ Hai và Thứ Ba', 'Thứ Ba và Thứ Tư', 'Thứ Tư và Thứ Năm']], ['c) Trung bình mỗi ngày', '64']], 'a) Vẽ cột theo bảng: 35; 50; 50; 70; 115.\nb) Thứ Ba và Thứ Tư (cùng 50 học sinh).\nc) (35 + 50 + 50 + 70 + 115) : 5 = 320 : 5 = 64 (học sinh).'],
    [41, 'Hoạt động', 3, 'Số ngày mưa ba tháng đầu năm', 'so', null, BDC + '\nb) Lấy số ngày tháng 2 trừ tháng 1. c) Cộng ba tháng rồi chia 3.'],
    [42, 'Luyện tập', 1, 'Quãng đường chạy của Rô-bốt 5 ngày', 'so', null, BDC + '\nb) Cộng 5 cột rồi chia 5. c) So từng cột với cột ngày trước: cao hơn là tăng.'],
    [42, 'Luyện tập', 2, 'Vé xem phim: 285, 540, 2 150, 410, 1 105, 1 200, 1 610', 'so', [['Ngày bán nhiều nhất', 'Thứ Tư', ['Thứ Hai', 'Thứ Tư', 'Thứ Bảy', 'Chủ nhật']]], 'a) Vẽ cột theo dãy số liệu.\nb) Nhiều hơn 1 000 vé: Thứ Tư, Thứ Sáu, Thứ Bảy, Chủ nhật. Nhiều nhất: Thứ Tư (2 150 vé) — có thể hôm đó có phim mới hoặc giảm giá vé.'],
  ]);
  A('T50', 'vbt', [
    [45, 'Tiết 1', 1, 'Số thí nghiệm khoa học tháng 9–12', 'so', null, BDC],
    [46, 'Tiết 1', 2, 'Số con sâu bắt được', 'so', null, 'a) Ghi số ở đỉnh mỗi cột theo bảng thống kê. b) Tìm các cột bằng nhau; cộng các ngày rồi chia cho số ngày để tìm trung bình.'],
    [47, 'Tiết 1', 3, 'Thành viên câu lạc bộ bơi 6 năm', 'so', null, BDC + ' So cột mỗi năm với năm trước, lấy hiệu để biết tăng (giảm) bao nhiêu.'],
    [48, 'Tiết 2', 1, 'Số mét vải bán trong 4 quý', 'so', null, BDC + '\nb) Quý 4 trừ quý 3. c) Tổng 4 quý chia 4.'],
    [48, 'Tiết 2', 2, 'Giỏ tre đan trong 5 ngày', 'so', null, BDC + '\nb) Tổng 5 ngày chia 5. c) So từng ngày với ngày trước.'],
    [49, 'Tiết 2', 3, 'Que kem: 460, 600, 380, 570, 600, 1 280, 1 500', 'so', [['Ngày nhiều hơn 1 000 que', 'Thứ Bảy và Chủ nhật', ['Thứ Hai và Thứ Ba', 'Thứ Sáu và Thứ Bảy', 'Thứ Bảy và Chủ nhật']]], 'a) Ghi số lên các cột theo dãy số liệu.\nb) Thứ Bảy (1 280) và Chủ nhật (1 500) — ngày nghỉ cuối tuần nhiều người đi chơi, mua kem.'],
  ]);
  /* ===== BÀI 51. SỐ LẦN XUẤT HIỆN CỦA MỘT SỰ KIỆN ===== */
  const KD = 'Làm thí nghiệm thật, mỗi lần gạch một vạch vào bảng kiểm đếm (5 vạch thành một bó). Cuối cùng đếm số vạch của từng sự kiện; sự kiện có nhiều vạch hơn là xuất hiện nhiều lần hơn.';
  A('T51', 'sgk', [
    [43, 'Hoạt động', 1, '3 bóng xanh, 1 bóng vàng: lấy 1 quả', 've', null, 'a) Hai sự kiện có thể xảy ra: lấy được bóng xanh; lấy được bóng vàng.\nb), c) ' + KD + ' Thường bóng xanh xuất hiện nhiều hơn vì có nhiều bóng xanh hơn.'],
    [44, 'Hoạt động', 2, 'Thỏ Chẵn, thỏ Lẻ: tích số chấm hai xúc xắc', 've', null, 'Gieo hai xúc xắc, nhân số chấm. Chẵn → thỏ Chẵn tiến 1 ô; lẻ → thỏ Lẻ tiến. Tích chỉ lẻ khi cả hai mặt đều lẻ, nên thỏ Chẵn thường về đích trước.'],
    [45, 'Luyện tập', 1, 'Mặt 5 chấm xuất hiện bao nhiêu lần', 'chon', null, 'Đếm số vạch ở dòng "5 chấm" trong bảng kiểm đếm rồi chọn đáp án.'],
    [45, 'Luyện tập', 2, '2 bút xanh, 1 bút vàng: lấy 2 chiếc', 've', null, 'a) Sự kiện có thể xảy ra: lấy được 2 bút xanh; lấy được 1 bút xanh và 1 bút vàng.\nb), c) ' + KD],
    [46, 'Luyện tập', 3, '11 chú rùa từ 2 đến 12: tổng hai xúc xắc', 've', null, 'Gieo hai xúc xắc, cộng số chấm. Tổng 7 có nhiều cách ra nhất nên rùa số 7 thường về nhất; rùa số 2 và 12 khó tiến nhất.'],
  ]);
  A('T51', 'vbt', [
    [50, 'Tiết 1', 1, '4 bút xanh, 2 bút đen: lấy 1 chiếc', 've', null, 'a) Lấy được bút mực xanh; lấy được bút mực đen.\nb) Đếm số vạch trong bảng; sự kiện nhiều vạch hơn là xuất hiện nhiều hơn.'],
    [50, 'Tiết 1', 2, 'Gieo xúc xắc: mặt chẵn, mặt lẻ (20 lần)', 've', null, KD],
    [51, 'Tiết 1', 3, '2 bi vàng, 2 bi đỏ: lấy 2 viên', 'chon', [['b) Câu đúng', 'B', ABCD]], 'a) Đếm vạch trong bảng kiểm đếm, chọn sự kiện nhiều vạch nhất.\nb) B. Mai có thể lấy được 2 viên bi cùng màu.'],
    [51, 'Tiết 1', 4, 'Gieo xúc xắc 20 lần, sự kiện ít nhất', 've', null, KD],
    [52, 'Tiết 2', 1, 'Cắt 2 thỏ đen, 2 thỏ trắng; lấy 2 con', 've', null, 'b) Sự kiện: 2 thỏ trắng; 2 thỏ đen; 1 thỏ trắng và 1 thỏ đen.\nc), d) ' + KD],
    [52, 'Tiết 2', 2, 'Mê cung ngẫu nhiên A, B, C', 've', null, 'Gieo xúc xắc hai lần: lẻ đi phải, chẵn đi trái. Ghi điểm kết thúc vào bảng, làm 10 lần rồi so sánh.'],
  ]);
  /* ===== BÀI 52. LUYỆN TẬP CHUNG ===== */
  A('T52', 'sgk', [
    [47, 'Luyện tập 1', 1, 'Số ngày thu hơn 100 000 đồng', 'chon', [['Đáp án', 'B', ABCD]], 'Các ngày nhiều hơn 100 000 đồng: 180 000 và 125 000 (100 000 không tính vì bằng). Có 2 ngày. Chọn B.'],
    [47, 'Luyện tập 1', 2, 'Biểu đồ số câu đố 6 bạn giải', 'so', null, BDC + '\nb) Cộng số câu của 6 bạn. c) Lấy tổng chia 6.'],
    [48, 'Luyện tập 1', 3, 'Số chậu cây Mai và Mi làm mỗi ngày', 'so', null, 'a) Tìm số lớn nhất trong dãy. b) Cộng tất cả các số rồi chia cho số ngày.'],
    [48, 'Luyện tập 2', 1, '1 hộp kẹo, 3 hộp tẩy: chọn 1 hộp', 've', null, 'a) Sự kiện: chọn được hộp đựng kẹo; chọn được hộp đựng tẩy bút chì.\nb), c) ' + KD + ' Thường chọn được hộp tẩy nhiều lần hơn vì có 3 hộp tẩy.'],
  ]);
  A('T52', 'vbt', [
    [53, 'Tiết 1', 1, 'Điểm 6 trận (thắng 3, hoà 1, thua 0)', 'chon', null, 'Đếm số lần xuất hiện số 3 (điểm thắng) trong dãy số liệu, đó là số trận thắng.'],
    [53, 'Tiết 1', 2, 'Biểu đồ số củ cà rốt thỏ ăn', 'so', null, 'a) Ghi số lên cột. b) Cột cao nhất là ngày ăn nhiều nhất; tổng 5 ngày chia 5 là trung bình.'],
    [54, 'Tiết 1', 3, 'Quãng đường rùa con tập luyện', 'so', null, 'a) Đọc số mỗi cột. b) Tìm hai ngày liên tiếp có hiệu lớn nhất. c) Tổng chia 5.'],
    [55, 'Tiết 1', 4, 'Lá thăm 5, 5, 10, 10, 10: tổng hai lá', 've', null, 'Các tổng có thể: 10 (5 + 5), 15 (5 + 10), 20 (10 + 10). ' + KD],
  ]);
  /* ===== BÀI 53. KHÁI NIỆM PHÂN SỐ ===== */
  const PS = 'Mẫu số (số dưới gạch ngang) = số phần bằng nhau của cả hình; tử số (số trên) = số phần được tô màu. Đọc: "tử số" phần "mẫu số", ví dụ 2/6 đọc là hai phần sáu.';
  A('T53', 'sgk', [
    [50, 'Hoạt động', 1, 'Phân số chỉ phần đã tô màu', 'so', null, PS],
    [50, 'Hoạt động', 2, 'Chọn phân số phù hợp với cách đọc', 'so', null, PS],
    [51, 'Luyện tập', 1, 'Viết rồi đọc phân số (theo mẫu)', 'so', null, PS],
    [51, 'Luyện tập', 2, 'Viết phân số', 'so', [['a) Bảy phần mười chín', '7/19'], ['b) Chín phần mười', '9/10'], ['c) Mười bảy phần hai mươi ba', '17/23'], ['d) Hai mươi lăm phần năm mươi tám', '25/58']], 'a) 7/19  b) 9/10  c) 17/23  d) 25/58 (viết tử số trên, mẫu số dưới gạch ngang).'],
    [51, 'Luyện tập', 3, 'Hình nào đã tô màu đúng phân số số bông hoa', 'so', null, 'Đếm tất cả bông hoa (mẫu số) và số bông đã tô (tử số) ở mỗi hình rồi so với phân số đề cho.'],
    [51, 'Luyện tập', 4, 'Phân số phần bức tường đã sơn, chưa sơn', 'chon', null, 'Đếm số ô của cả bức tường (mẫu số). Đã sơn: số ô đã sơn trên tổng; chưa sơn: số ô còn lại trên tổng.'],
  ]);
  A('T53', 'vbt', [
    [56, 'Tiết 1', 1, 'Viết phân số chỉ phần tô màu (theo mẫu)', 'so', null, PS],
    [56, 'Tiết 1', 2, 'Nối phân số với cách đọc', 'so', [['Bảy phần mười một', '7/11'], ['Tám phần mười ba', '8/13'], ['Bốn phần bảy', '4/7'], ['Năm phần tám', '5/8']], 'Bảy phần mười một – 7/11; Tám phần mười ba – 8/13; Bốn phần bảy – 4/7; Năm phần tám – 5/8.'],
    [57, 'Tiết 1', 3, 'Phân số chỉ phần tô màu của hình', 'chon', null, PS],
    [57, 'Tiết 2', 1, 'Viết phân số và cách đọc (theo mẫu)', 'so', null, PS],
    [57, 'Tiết 2', 2, 'Viết phân số', 'so', [['a) Tám phần mười lăm', '8/15'], ['b) Bảy phần mười bảy', '7/17'], ['c) Mười một phần hai mươi lăm', '11/25'], ['d) Hai mươi ba phần bốn mươi tám', '23/48']], 'a) 8/15  b) 7/17  c) 11/25  d) 23/48'],
    [58, 'Tiết 2', 3, 'Đánh dấu hình đã tô màu đúng phân số', 'so', null, 'Đếm số hình tròn cả hình và số hình đã tô, so với phân số.'],
    [58, 'Tiết 2', 4, 'Phân số phần tô màu, chưa tô màu', 'chon', null, 'Chưa tô màu = (tổng số phần − số phần đã tô) / tổng số phần.'],
    [58, 'Tiết 2', 5, 'Tô màu một phần số con cá', 'so', null, 'Chia số con cá thành số phần bằng mẫu số, tô số phần bằng tử số.'],
  ]);
  /* ===== BÀI 54. PHÂN SỐ VÀ PHÉP CHIA SỐ TỰ NHIÊN ===== */
  const PC = 'Thương của a : b (b khác 0) viết thành phân số a/b: số bị chia là tử số, số chia là mẫu số. Mọi số tự nhiên viết được thành phân số có mẫu số 1.';
  A('T54', 'sgk', [
    [53, 'Hoạt động', 1, 'Viết thương dưới dạng phân số; viết theo mẫu', 'so', [['20 : 5 = 20/5 =', '4'], ['42 : 42 = 42/42 =', '1'], ['0 : 6 = 0/6 =', '0']], PC + '\nb) 20 : 5 = 20/5 = 4; 42 : 42 = 42/42 = 1; 0 : 6 = 0/6 = 0.'],
    [53, 'Hoạt động', 2, '2 thùng nước chia đều 5 can', 'chon', [['Mỗi can bằng (thùng)', '2/5']], '2 : 5 = 2/5. Mỗi can bằng 2/5 thùng nước.'],
    [53, 'Luyện tập', 1, 'Viết thương dưới dạng phân số', 'so', [['21 : 25', '21/25'], ['30 : 43', '30/43'], ['61 : 69', '61/69'], ['17 : 100', '17/100'], ['9 : 4', '9/4'], ['60 : 39', '60/39'], ['200 : 163', '200/163']], 'a) 21/25; 30/43; 61/69; 17/100  b) 9/4; …; 60/39; 200/163'],
    [54, 'Luyện tập', 2, 'Chọn phân số là thương của mỗi phép chia', 'so', null, PC],
    [54, 'Luyện tập', 3, 'Số đo (cân hộp kẹo, túi gạo, rót nước)', 'so', null, 'Cân nặng một vật = tổng cân nặng : số vật, viết dưới dạng phân số. Ví dụ rót 8 l nước vào 5 ca: mỗi ca 8/5 l.'],
    [55, 'Luyện tập', 4, 'Chọn số đo với cách đọc', 'so', [['Ba phần tư ki-lô-gam', '3/4 kg'], ['Hai phần năm mét vuông', '2/5 m²']], 'Ba phần tư ki-lô-gam: 3/4 kg; Hai phần năm mét vuông: 2/5 m².'],
    [55, 'Luyện tập', 5, 'Đoạn AB chia 5 phần bằng nhau, AB = 1 m', 'so', [['AC', '1/5'], ['AD', '2/5'], ['AE', '3/5'], ['AG', '4/5']], 'AC = 1/5 m; AD = 2/5 m; AE = 3/5 m; AG = 4/5 m.'],
  ]);
  A('T54', 'vbt', [
    [59, 'Tiết 1', 1, 'Viết thương dưới dạng phân số; theo mẫu', 'so', [['68 : 34 = 68/34 =', '2']], PC + ' 68 : 34 = 68/34 = 2.'],
    [59, 'Tiết 1', 2, 'Số? (phân số – phép chia)', 'so', null, PC],
    [59, 'Tiết 1', 3, '4 quả cam chia đều', 'so', [['a) 3 người', '4/3'], ['b) 5 người', '4/5']], 'a) 4 : 3 = 4/3 quả cam  b) 4 : 5 = 4/5 quả cam'],
    [59, 'Tiết 1', 4, '3 thùng nước chia đều 5 can', 'chon', [['Mỗi can (thùng)', '3/5']], '3 : 5 = 3/5 thùng. Khoanh đáp án 3/5 thùng.'],
    [60, 'Tiết 2', 1, 'Viết thương dưới dạng phân số', 'so', null, PC],
    [60, 'Tiết 2', 2, 'Nối (theo mẫu)', 'so', [['86 : 15', '86/15'], ['121 : 18', '121/18']], '86 : 15 = 86/15; 121 : 18 = 121/18.'],
    [60, 'Tiết 2', 3, 'Cân gói lạc, túi gạo; rót 10 l vào 7 ca', 'so', [['Mỗi ca (l)', '10/7']], 'Cân nặng 1 gói (túi) = tổng : số gói (túi), viết thành phân số. Mỗi ca: 10 : 7 = 10/7 l.'],
    [61, 'Tiết 2', 4, 'Nối số đo với cách đọc', 'so', [['Năm phần sáu ki-lô-gam', '5/6 kg'], ['Bảy phần mười lít', '7/10 l'], ['Bốn phần năm mét vuông', '4/5 m²'], ['Chín phần tư tấn', '9/4 tấn']], '5/6 kg; 7/10 l; 4/5 m²; 9/4 tấn.'],
    [61, 'Tiết 2', 5, 'AB = 1 m chia 5 đoạn bằng nhau', 'so', [['AC', '1/5'], ['CD', '1/5'], ['CE', '2/5'], ['CG', '3/5']], 'AC = 1/5 m; CD = 1/5 m; CE = 2/5 m; CG = 3/5 m.'],
  ]);
  /* ===== BÀI 55. TÍNH CHẤT CƠ BẢN CỦA PHÂN SỐ ===== */
  const TCPS = 'Nhân (hoặc chia hết) cả tử số và mẫu số với cùng một số khác 0 thì được phân số bằng phân số đã cho. Muốn biết hai phân số có bằng nhau không: rút gọn cả hai về phân số tối giản rồi so.';
  A('T55', 'sgk', [
    [57, 'Hoạt động', 1, 'Số? (nhân, chia cả tử và mẫu)', 'so', [['2/5 = (2×3)/(5×3) =', '6/15'], ['4/7 = (4×2)/(7×2) =', '8/14'], ['13/54 = (13×3)/(54×3) =', '39/162'], ['8/20 = (8:4)/(20:4) =', '2/5'], ['10/16 = (10:2)/(16:2) =', '5/8'], ['25/65 = (25:5)/(65:5) =', '5/13']], 'a) 6/15; 8/14; 39/162  b) 2/5; 5/8; 5/13'],
    [57, 'Hoạt động', 2, 'Số? (tìm số nhân, chia)', 'so', [['2/5 = (2×?)/(5×?) = 10/25', '5'], ['4/7 = (4×7)/(7×7) =', '28/49'], ['36/40 = (36:?)/(40:?) = 9/10', '4'], ['24/32 = (24:8)/(32:8) =', '3/4']], 'a) 5; 28/49  b) 4; 3/4'],
    [57, 'Hoạt động', 3, 'Cùng giảm 3 lần tử và mẫu của 6/9', 'chon', [['Đáp án', 'C', ABCD]], '6 : 3 = 2; 9 : 3 = 3 → 2/3. Chọn C.'],
    [57, 'Luyện tập', 1, 'Chọn số cho thành phần còn thiếu (củ cà rốt)', 'so', [['2/3 = ?/6', '4'], ['6/15 = ?/5', '2'], ['12/18 = 2/?', '3'], ['7/9 = ?/54', '42']], '2/3 = 4/6; 6/15 = 2/5; 12/18 = 2/3; 7/9 = 42/54.'],
    [58, 'Luyện tập', 2, 'Tính với a = 12, b = 4; so sánh', 'bieuthuc', [['12 : 4', '3'], ['(12 × 3) : (4 × 3)', '3'], ['(12 : 2) : (4 : 2)', '3'], ['a : b … (a × 3) : (b × 3)', '=', SS], ['a : b … (a : 2) : (b : 2)', '=', SS]], 'a) 3; 3; 3  b) =; ='],
    [58, 'Luyện tập', 3, 'Con bướm, con ong; ba bông hoa', 'so', [['Bướm che', '2'], ['Ong che', '6'], ['Tổng ba số bị che', '51']], 'a) 8/12 = 2/3 = 4/6: bướm che 2, ong che 6.\nb) 2/3 = 6/9 = 12/18 = 30/45: các số bị che là 9, 12, 30; tổng 9 + 12 + 30 = 51.'],
  ]);
  A('T55', 'vbt', [
    [62, 'Tiết 1', 1, 'Số? (nhân, chia cả tử và mẫu)', 'so', [['3/7 = (3×4)/(7×4) =', '12/28'], ['2/9 = (2×3)/(9×3) =', '6/27'], ['15/46 = (15×7)/(46×7) =', '105/322'], ['28/60 = (28:4)/(60:4) =', '7/15'], ['48/56 = (48:8)/(56:8) =', '6/7'], ['125/75 = (125:25)/(75:25) =', '5/3']], 'a) 12/28; 6/27; 105/322  b) 7/15; 6/7; 5/3'],
    [62, 'Tiết 1', 2, 'Số? (tìm số nhân, chia)', 'so', [['3/7 = (3×?)/(7×5) = ?/35', '15/35'], ['5/9 = (5×7)/(9×?) =', '35/63'], ['72/80 = (72:8)/(80:?) =', '9/10'], ['26/52 = (26:?)/(52:13) =', '2/4']], 'a) 3 × 5 = 15 → 15/35; 5 × 7 / 9 × 7 = 35/63\nb) 72 : 8 / 80 : 8 = 9/10; 26 : 13 / 52 : 13 = 2/4'],
    [62, 'Tiết 1', 3, 'Cùng giảm 5 lần tử và mẫu của 60/95', 'chon', [['Đáp án', 'C', ABCD]], '60 : 5 = 12; 95 : 5 = 19 → 12/19. Chọn C.'],
    [62, 'Tiết 1', 4, 'Khoanh các phân số bằng nhau: 4/6, 3/2, 8/12, 2/3', 'so', [['3/2 có bằng 2/3?', 'Không', ['Có', 'Không']]], 'Khoanh 4/6, 8/12, 2/3 (đều bằng 2/3). 3/2 không bằng.'],
    [63, 'Tiết 2', 1, 'Số?', 'so', [['a) 5/8 = ?/16', '10'], ['b) 24/30 = ?/5', '4'], ['c) ?/18 = 5/6', '15'], ['d) 7/12 = ?/48', '28']], 'a) 10  b) 4  c) 15  d) 28'],
    [63, 'Tiết 2', 2, 'Nối hai phép tính có thương bằng nhau', 'so', [['27 : 9 nối với', '81 : 27', ['33 : 3', '136 : 2', '81 : 27']], ['165 : 15 nối với', '33 : 3', ['33 : 3', '136 : 2', '81 : 27']], ['1 088 : 16 nối với', '136 : 2', ['33 : 3', '136 : 2', '81 : 27']]], '27 : 9 = 81 : 27 = 3; 165 : 15 = 33 : 3 = 11; 1 088 : 16 = 136 : 2 = 68.'],
    [63, 'Tiết 2', 3, 'Con bướm, con ong (18/72)', 'so', [['Bướm che', '2'], ['Ong che', '24']], '18/72 = 2/8 = 6/24: bướm che 2, ong che 24.'],
    [63, 'Tiết 2', 4, 'Hình vuông, tam giác, tròn che số nào; tổng', 'so', [['Tổng', '102']], '3/5 = 6/10 = 12/20 = 48/80: các số bị che là 10, 12, 80; tổng 102.'],
  ]);
  /* ===== BÀI 56. RÚT GỌN PHÂN SỐ ===== */
  const RG = 'Rút gọn: tìm số tự nhiên lớn hơn 1 mà cả tử số và mẫu số cùng chia hết (thử 2, 3, 5, 7…), chia cả hai cho số đó. Làm đến khi được phân số tối giản (tử và mẫu không còn cùng chia hết cho số nào lớn hơn 1).';
  const TG = ['Tối giản', 'Chưa tối giản'];
  A('T56', 'sgk', [
    [60, 'Hoạt động', 1, 'Phân số tối giản: 2/3, 9/21, 5/17, 1/10, 10/15, 7/14', 'so', [['2/3', TG[0], TG], ['9/21', TG[1], TG], ['5/17', TG[0], TG], ['1/10', TG[0], TG], ['10/15', TG[1], TG], ['7/14', TG[1], TG], ['b) Rút gọn 10/15', '2/3'], ['b) Rút gọn 7/14', '1/2']], 'a) Tối giản: 2/3; 5/17; 1/10. Chưa tối giản: 9/21; 10/15; 7/14.\nb) 9/21 = 3/7; 10/15 = 2/3; 7/14 = 1/2.'],
    [60, 'Hoạt động', 2, 'Rút gọn phân số ở bông hoa → lọ hoa', 'so', [['4/6', '2/3'], ['10/12', '5/6'], ['9/15', '3/5'], ['5/20', '1/4']], '4/6 = 2/3; 10/12 = 5/6; 9/15 = 3/5; 5/20 = 1/4.'],
    [61, 'Luyện tập', 1, 'Số?; rút gọn 12/48, 80/100, 75/125', 'so', [['a) 12/18 = 6/?', '9'], ['a) 12/18 = ?/3', '2'], ['12/48', '1/4'], ['80/100', '4/5'], ['75/125', '3/5']], 'a) 12/18 = 6/9 = 2/3  b) 1/4; 4/5; 3/5'],
    [61, 'Luyện tập', 2, 'Rút gọn 48/60 được phân số tối giản', 'chon', [['Đáp án', 'D', ABCD]], '48/60 = 4/5 (chia cho 12). Chọn D.'],
    [61, 'Luyện tập', 3, 'Tính (gạch thừa số giống nhau)', 'so', [['a) (12×11×13)/(13×17×11)', '12/17'], ['b) (49×16×31)/(16×49×37)', '31/37']], 'a) Gạch 11 và 13 → 12/17. b) Gạch 49 và 16 → 31/37.'],
    [61, 'Luyện tập', 4, 'Thỏ nâu 5/10, xám 1/4, trắng 25/100 giỏ', 'so', [['Hai thỏ được bằng nhau', 'Thỏ xám và thỏ trắng', ['Thỏ nâu và thỏ xám', 'Thỏ xám và thỏ trắng', 'Thỏ nâu và thỏ trắng']]], '5/10 = 1/2; 25/100 = 1/4. Thỏ xám và thỏ trắng cùng được 1/4 giỏ.'],
  ]);
  A('T56', 'vbt', [
    [64, 'Tiết 1', 1, 'Phân số tối giản: 2/6, 19/21, 25/17, 13/42, 20/35, 27/57', 'so', [['2/6', TG[1], TG], ['19/21', TG[0], TG], ['25/17', TG[0], TG], ['13/42', TG[0], TG], ['20/35', TG[1], TG], ['27/57', TG[1], TG]], 'a) Tối giản: 19/21; 25/17; 13/42. Chưa tối giản: 2/6; 20/35; 27/57.\nb) 2/6 = 1/3; 20/35 = 4/7; 27/57 = 9/19.'],
    [64, 'Tiết 1', 2, 'Nối hai phân số bằng nhau', 'so', [['14/18', '7/9', ['12/52', '7/9', '20/100', '3/4']], ['27/36', '3/4', ['12/52', '7/9', '20/100', '3/4']], ['3/13', '12/52', ['12/52', '7/9', '20/100', '3/4']], ['1/5', '20/100', ['12/52', '7/9', '20/100', '3/4']]], '14/18 – 7/9; 27/36 – 3/4; 3/13 – 12/52; 1/5 – 20/100.'],
    [64, 'Tiết 1', 3, 'Đ, S (rút gọn 42/36; 24/48)', 'so', [['42/36 = 7/6', 'Đ', DS], ['42/36 = 6/7', 'S', DS], ['24/48 tối giản là 12/24', 'S', DS], ['24/48 tối giản là 6/12', 'S', DS], ['24/48 tối giản là 1/2', 'Đ', DS]], 'a) 7/6 Đ; 6/7 S.  b) Tối giản là 1/2 (Đ); 12/24 và 6/12 chưa tối giản (S).'],
    [65, 'Tiết 2', 1, 'Số?; rút gọn 16/40, 100/125, 34/64', 'so', [['60/45 = 12/?', '9'], ['60/45 = 4/?', '3'], ['16/40', '2/5'], ['100/125', '4/5'], ['34/64', '17/32']], 'a) 60/45 = 12/9 = 4/3  b) 2/5; 4/5; 17/32'],
    [65, 'Tiết 2', 2, 'Rút gọn 60/75 được phân số tối giản', 'chon', [['Đáp án', 'C', ABCD]], '60/75 = 4/5 (chia cho 15). Chọn C.'],
    [65, 'Tiết 2', 3, 'Tính (gạch thừa số giống nhau)', 'so', [['a) (15×16×17)/(17×18×15)', '8/9'], ['b) (51×53×55×44)/(44×53×55×24)', '17/8']], 'a) 16/18 = 8/9  b) 51/24 = 17/8'],
    [65, 'Tiết 2', 4, 'Ba bạn tô màu bằng nhau: 6/12, 3/4, 3/6, 1/2', 'chon', [['Đáp án', 'C', ABCD]], '6/12 = 1/2 (Việt); 3/6 = 1/2 (Mai); 1/2 (Rô-bốt). Chọn C.'],
  ]);
  /* ===== BÀI 57. QUY ĐỒNG MẪU SỐ CÁC PHÂN SỐ ===== */
  const QD = 'Quy đồng (khi mẫu lớn chia hết cho mẫu bé): lấy mẫu lớn làm mẫu số chung; chia mẫu lớn cho mẫu bé được số k; nhân cả tử và mẫu của phân số có mẫu bé với k; giữ nguyên phân số kia. Nếu không chia hết: mẫu chung = tích hai mẫu.';
  A('T57', 'sgk', [
    [63, 'Hoạt động', 1, 'Quy đồng: 5/9 và 11/18; 13/60 và 9/20', 'so', [['a) 5/9 =', '10/18'], ['b) 9/20 =', '27/60']], QD + '\na) 10/18 và 11/18  b) 13/60 và 27/60'],
    [63, 'Hoạt động', 2, 'Hai phân số bằng 2/3; 3/4, mẫu chung 12', 'so', [['2/3 =', '8/12'], ['3/4 =', '9/12']], '2/3 = 8/12; 3/4 = 9/12.'],
    [63, 'Luyện tập', 1, 'Quy đồng: 5/6 và 11/24; 7/15 và 19/45; 2/3 và 77/300', 'so', [['a) 5/6 =', '20/24'], ['b) 7/15 =', '21/45'], ['c) 2/3 =', '200/300']], 'a) 20/24 và 11/24  b) 21/45 và 19/45  c) 200/300 và 77/300'],
    [63, 'Luyện tập', 2, 'Rút gọn rồi quy đồng: 2/36 và 8/12; 10/25 và 14/40', 'so', [['a) 2/36 =', '1/18'], ['a) 8/12 =', '12/18'], ['b) 10/25 =', '8/20'], ['b) 14/40 =', '7/20']], 'a) 2/36 = 1/18; 8/12 = 2/3 = 12/18 → 1/18 và 12/18.\nb) 10/25 = 2/5 = 8/20; 14/40 = 7/20 → 8/20 và 7/20.'],
    [63, 'Luyện tập', 3, 'Quy đồng ba phân số (theo mẫu)', 'so', [['a) 3/5 =', '21/35'], ['a) 4/7 =', '20/35'], ['b) 5/6 =', '45/54'], ['b) 7/9 =', '42/54']], 'a) Mẫu chung 35: 21/35; 20/35; 9/35.\nb) Mẫu chung 54: 45/54; 42/54; 19/54.'],
    [63, 'Luyện tập', 4, 'Phân số mẫu 72 bằng 2/9', 'chon', [['Đáp án', 'C', ABCD]], '72 : 9 = 8; 2 × 8 = 16 → 16/72. Chọn C.'],
  ]);
  A('T57', 'vbt', [
    [66, 'Tiết 1', 1, 'Quy đồng: 15/19 và 17/38; 23/60 và 11/15; 12/13 và 16/39', 'so', [['a) 15/19 =', '30/38'], ['b) 11/15 =', '44/60'], ['c) 12/13 =', '36/39']], 'a) 30/38 và 17/38  b) 23/60 và 44/60  c) 36/39 và 16/39'],
    [66, 'Tiết 1', 2, 'Số? (quy đồng về mẫu 15, 28)', 'so', [['a) 4/5 = ?/15', '12/15'], ['b) 2/3 = ?/15', '10/15'], ['c) 2/7 = ?/28', '8/28'], ['d) 3/4 = ?/28', '21/28']], 'a) 4 × 3 / 5 × 3 = 12/15  b) 2 × 5 / 3 × 5 = 10/15  c) 2 × 4 / 7 × 4 = 8/28  d) 3 × 7 / 4 × 7 = 21/28'],
    [66, 'Tiết 1', 3, 'Hai phân số bằng 1/3; 4/5, mẫu chung 15', 'so', [['1/3 =', '5/15'], ['4/5 =', '12/15']], 'Bài giải\n1/3 = (1 × 5)/(3 × 5) = 5/15; 4/5 = (4 × 3)/(5 × 3) = 12/15.'],
    [67, 'Tiết 2', 1, 'Quy đồng: 7/8 và 13/32; 17/35 và 19/70; 23/33 và 67/330', 'so', [['a) 7/8 =', '28/32'], ['b) 17/35 =', '34/70'], ['c) 23/33 =', '230/330']], 'a) 28/32 và 13/32  b) 34/70 và 19/70  c) 230/330 và 67/330'],
    [67, 'Tiết 2', 2, 'Rút gọn rồi quy đồng: 20/72 và 12/36; 35/75 và 22/60', 'so', [['a) 20/72 =', '5/18'], ['a) 12/36 =', '6/18'], ['b) 35/75 =', '14/30'], ['b) 22/60 =', '11/30']], 'a) 20/72 = 5/18; 12/36 = 1/3 = 6/18.\nb) 35/75 = 7/15 = 14/30; 22/60 = 11/30.'],
    [67, 'Tiết 2', 3, 'Quy đồng ba phân số', 'so', [['a) 4/9 =', '16/36'], ['a) 5/4 =', '45/36'], ['b) 6/19 =', '24/76'], ['b) 11/38 =', '22/76']], 'a) Mẫu chung 36: 16/36; 45/36; 7/36.\nb) Mẫu chung 76: 24/76; 25/76; 22/76.'],
    [67, 'Tiết 2', 4, 'Phân số mẫu 75 bằng 4/15', 'chon', [['Đáp án', 'C', ABCD]], '75 : 15 = 5; 4 × 5 = 20 → 20/75. Chọn C.'],
  ]);
  /* ===== BÀI 58. SO SÁNH PHÂN SỐ ===== */
  const SSPS = 'Cùng mẫu số: tử lớn hơn thì lớn hơn. Cùng tử số: mẫu bé hơn thì lớn hơn. Khác mẫu: quy đồng rồi so tử. So với 1: tử bé hơn mẫu thì bé hơn 1, tử lớn hơn mẫu thì lớn hơn 1, tử bằng mẫu thì bằng 1.';
  A('T58', 'sgk', [
    [65, 'Hoạt động 1', 1, 'So sánh hai phân số chỉ phần tô màu (theo mẫu)', 'so', null, 'Đếm số phần bằng nhau của mỗi hình (mẫu số) và số phần tô màu (tử số), viết hai phân số rồi so sánh tử số. ' + SSPS],
    [65, 'Hoạt động 1', 2, 'So sánh với 1', 'sosanh', [['a) 12/15 … 1', '<', SS], ['b) 9/7 … 1', '>', SS], ['c) 3/3 … 1', '=', SS], ['d) 99/100 … 1', '<', SS]], 'a) <  b) >  c) =  d) <'],
    [65, 'Hoạt động 1', 3, 'Sắp xếp 15/19, 7/19, 17/19, 5/19', 'so', [['a) Bé đến lớn', '5/19; 7/19; 15/19; 17/19'], ['b) Lớn đến bé', '17/19; 15/19; 7/19; 5/19']], 'Cùng mẫu số, so tử số.\na) 5/19; 7/19; 15/19; 17/19  b) 17/19; 15/19; 7/19; 5/19'],
    [67, 'Hoạt động 2', 1, 'So sánh (theo mẫu): 4/5 và 7/10; 3/4 và 6/8; 4/7 và 9/14', 'sosanh', [['a) 4/5 … 7/10', '>', SS], ['b) 3/4 … 6/8', '=', SS], ['c) 4/7 … 9/14', '<', SS]], 'a) 4/5 = 8/10 > 7/10  b) 3/4 = 6/8  c) 4/7 = 8/14 < 9/14'],
    [67, 'Hoạt động 2', 2, 'Ốc sên nâu 3/5 m, vàng 1/2 m, đen 7/10 m', 'so', [['Ốc sên bò xa nhất', 'Ốc sên đen', ['Ốc sên nâu', 'Ốc sên vàng', 'Ốc sên đen']]], '3/5 = 6/10; 1/2 = 5/10; 7/10. Ốc sên đen bò đoạn đường dài nhất.'],
    [67, 'Luyện tập', 1, '>; <; =', 'sosanh', [['4/7 … 6/7', '<', SS], ['15/23 … 12/23', '>', SS], ['45/60 … 3/4', '=', SS], ['8/9 … 11/18', '>', SS], ['13/18 … 2/3', '>', SS], ['27/25 … 1', '>', SS]], 'a) <; >; = (45/60 = 3/4)\nb) 8/9 = 16/18 > 11/18; 2/3 = 12/18 < 13/18; 27/25 > 1'],
    [68, 'Luyện tập', 2, 'Việt tô 3/8, Mai tô 3/4; so sánh cùng tử', 'sosanh', [['5/6 … 5/12', '>', SS], ['9/20 … 9/10', '<', SS]], 'a) 3/4 > 3/8: Mai tô nhiều hơn.\nb) Cùng tử số, mẫu bé hơn thì lớn hơn: 5/6 > 5/12; 9/20 < 9/10.'],
    [68, 'Luyện tập', 3, 'Bình A 3/4 l, B 5/4 l, C 5/8 l, D 6/8 l', 'so', [['Bình ít nước nhất', 'C', ABCD]], '3/4 = 6/8; 5/4 = 10/8. So 6/8, 10/8, 5/8, 6/8: bình C (5/8 l) ít nhất.'],
    [68, 'Luyện tập', 4, 'Thỏ trên cầu thăng bằng: thỏ trắng nặng bao nhiêu', 'chon', [['Đáp án', 'C', ABCD]], 'Đổi về mẫu 6: 13/2 = 39/6; 21/6; 37/6. Hình 1: thỏ đen nặng hơn thỏ trắng; hình 2: thỏ nâu nhẹ hơn thỏ trắng. Vậy thỏ trắng nặng ở giữa: 37/6 kg. Chọn C.'],
  ]);
  A('T58', 'vbt', [
    [68, 'Tiết 1', 1, 'So sánh phân số chỉ phần tô màu', 'so', null, 'Viết phân số của mỗi hình (số phần tô / tổng số phần) rồi so sánh. ' + SSPS],
    [68, 'Tiết 1', 2, 'So sánh với 1', 'sosanh', [['a) 12/15 … 1', '<', SS], ['b) 27/19 … 1', '>', SS], ['c) 13/13 … 1', '=', SS], ['d) 999/1 000 … 1', '<', SS]], 'a) <  b) >  c) =  d) <'],
    [68, 'Tiết 1', 3, 'Sắp xếp 19/23, 13/23, 39/23, 7/23', 'so', [['a) Bé đến lớn', '7/23; 13/23; 19/23; 39/23'], ['b) Lớn đến bé', '39/23; 19/23; 13/23; 7/23']], 'a) 7/23; 13/23; 19/23; 39/23  b) ngược lại.'],
    [68, 'Tiết 1', 4, 'Phân số lớn nhất: 15/16, 31/30, 99/100, 47/48', 'chon', [['Đáp án', 'B', ABCD]], 'Chỉ có 31/30 lớn hơn 1, các phân số kia bé hơn 1. Chọn B.'],
    [69, 'Tiết 2', 1, 'So sánh: 14/15 và 17/45; 21/48 và 7/12; 14/27 và 19/54', 'sosanh', [['a) 14/15 … 17/45', '>', SS], ['b) 21/48 … 7/12', '<', SS], ['c) 14/27 … 19/54', '>', SS]], 'a) 14/15 = 42/45 > 17/45  b) 7/12 = 28/48 > 21/48  c) 14/27 = 28/54 > 19/54'],
    [69, 'Tiết 2', 2, 'Sắp xếp 7/5, 13/15, 47/60, 23/30 từ bé đến lớn', 'so', [['Bé đến lớn', '23/30; 47/60; 13/15; 7/5']], 'Quy đồng mẫu 60: 84/60; 52/60; 47/60; 46/60. Bé đến lớn: 23/30; 47/60; 13/15; 7/5.'],
    [69, 'Tiết 2', 3, 'Ốc sên 1: 14/25 m, 2: 51/100 m, 3: 3/5 m', 'so', [['a) Dài nhất: ốc sên số', '3'], ['b) Ngắn nhất: ốc sên số', '2']], 'Đổi mẫu 100: 56/100; 51/100; 60/100. a) 3  b) 2'],
    [70, 'Tiết 3', 1, '>; <; =', 'sosanh', [['24/173 … 26/173', '<', SS], ['45/100 … 9/20', '=', SS], ['43/63 … 16/21', '<', SS], ['18/19 … 37/38', '<', SS], ['32/48 … 2/3', '=', SS], ['126/125 … 4/5', '>', SS], ['35/39 … 1', '<', SS], ['19/19 … 35/36', '>', SS], ['27/29 … 29/27', '<', SS]], 'a) <; = (9/20 = 45/100); < (16/21 = 48/63)\nb) < (18/19 = 36/38); = ; > (126/125 > 1 > 4/5)\nc) <; > (19/19 = 1 > 35/36); < (27/29 < 1 < 29/27)'],
    [70, 'Tiết 3', 2, 'Việt 75/100, Mai 3/4, Nam 7/10 tờ giấy: ai bé nhất', 'chon', [['Đáp án', 'C', ABCD]], '75/100 = 3/4; 7/10 = 70/100 < 75/100. Nam tô ít nhất. Chọn C.'],
    [70, 'Tiết 3', 3, 'Bình A 7/10, B 4/5, C 7/6, D 51/60 l', 'so', [['Từ ít đến nhiều', 'A; B; D; C']], 'Mẫu 60: 42/60; 48/60; 70/60; 51/60. Thứ tự: A, B, D, C.'],
    [70, 'Tiết 3', 4, 'Thỏ A, B, C nặng 25/4, 13/2, 49/8 kg', 'so', null, 'Đổi về mẫu 8: 25/4 = 50/8; 13/2 = 52/8; 49/8. Nhìn cầu thăng bằng: bên thấp hơn là thỏ nặng hơn, xếp thứ tự nặng nhẹ rồi ghép với ba số đo.'],
  ]);
  /* ===== BÀI 59. LUYỆN TẬP CHUNG ===== */
  A('T59', 'sgk', [
    [69, 'Luyện tập 1', 1, 'Số?; rút gọn 40/25, 63/81, 36/60', 'so', [['56/42 = 28/?', '21'], ['56/42 = ?/3', '4'], ['16/24 = 2/?', '3'], ['16/24 = ?/12', '8'], ['16/24 = 40/?', '60'], ['40/25', '8/5'], ['63/81', '7/9'], ['36/60', '3/5']], 'a) 56/42 = 28/21 = 4/3; 16/24 = 2/3 = 8/12 = 40/60\nb) 8/5; 7/9; 3/5'],
    [69, 'Luyện tập 1', 2, 'Hình tô 2/5 số ngôi sao; phân số bằng 5/6', 'chon', [['b) Phân số bằng 5/6', 'C', ABCD]], 'a) 2/5 của 10 ngôi sao là 4 ngôi sao: chọn hình có đúng 4 ngôi sao tô màu.\nb) 5/6 = 25/30. Chọn C.'],
    [69, 'Luyện tập 1', 3, 'Tính (gạch thừa số giống nhau)', 'so', [['a) (5×6×12)/(6×12×7)', '5/7'], ['b) (9×8×15)/(15×9×16)', '1/2']], 'a) 5/7  b) 8/16 = 1/2'],
    [71, 'Luyện tập 2', 1, 'Quy đồng: 1/6 và 7/18; 4/5 và 11/60; 7/25 và 3/100', 'so', [['a) 1/6 =', '3/18'], ['b) 4/5 =', '48/60'], ['c) 7/25 =', '28/100']], 'a) 3/18 và 7/18  b) 48/60 và 11/60  c) 28/100 và 3/100'],
    [71, 'Luyện tập 2', 2, 'Quy đồng ba, bốn phân số', 'so', [['a) 2/5 =', '18/45'], ['a) 13/15 =', '39/45'], ['b) 1/2 =', '8/16'], ['b) 3/8 =', '6/16'], ['b) 5/4 =', '20/16']], 'a) Mẫu 45: 18/45; 39/45; 19/45.\nb) Mẫu 16: 8/16; 6/16; 20/16; 7/16.'],
    [71, 'Luyện tập 2', 3, 'Phân số thích hợp trên đoạn thẳng (theo mẫu)', 'so', [['a) BC = ? AC', '3/4']], 'a) AC chia 4 phần bằng nhau, AB = 1/4 AC nên BC = 3/4 AC.\nb) Đếm số phần bằng nhau của HK và số phần của HI, IK để viết phân số.'],
    [71, 'Luyện tập 2', 4, 'Viết 2; 1/6; 3/4 thành phân số mẫu 12', 'so', [['2 =', '24/12'], ['1/6 =', '2/12'], ['3/4 =', '9/12']], '2 = 24/12; 1/6 = 2/12; 3/4 = 9/12.'],
    [71, 'Luyện tập 2', 5, 'Lấy 1/4 m dây từ 1 m không dùng thước', 'so', null, 'Gập đôi đoạn dây 1 m (được 1/2 m), gập đôi thêm lần nữa (được 1/4 m), rồi cắt.'],
    [72, 'Luyện tập 3', 1, '>; <; =', 'sosanh', [['21/23 … 19/23', '>', SS], ['8/5 … 49/30', '<', SS], ['20/36 … 5/9', '=', SS], ['11/15 … 11/17', '>', SS], ['26/13 … 2', '=', SS], ['3 … 16/5', '<', SS], ['8/9 … 1', '<', SS], ['1 … 31/27', '<', SS], ['8/9 … 31/27', '<', SS]], 'a) >; < (8/5 = 48/30); =  b) >; = (26/13 = 2); < (3 = 15/5)  c) <; <; <'],
    [72, 'Luyện tập 3', 2, 'Rô-bốt được 1/3, Việt được 4/9 số bi: Đ, S', 'so', [['a) Rô-bốt nhiều hơn Việt', 'S', DS], ['b) Việt nhiều hơn Rô-bốt', 'Đ', DS]], '1/3 = 3/9 < 4/9. a) S  b) Đ'],
    [73, 'Luyện tập 3', 3, 'Việt 1/2, Mi 1/6, Mai 1/3 cái bánh: ai ít nhất', 'chon', [['Đáp án', 'B', ABCD]], 'Cùng tử số 1, mẫu lớn nhất thì bé nhất: 1/6. Mi ăn ít nhất. Chọn B.'],
    [73, 'Luyện tập 3', 4, 'Sắp xếp các phân số trong hàng rào', 'so', [['Bé đến lớn', '21/32; 11/16; 3/4; 25/32; 17/16; 9/8']], 'Quy đồng mẫu 32: 21/32; 22/32; 24/32; 25/32; 34/32; 36/32.\nThứ tự: 21/32; 11/16; 3/4; 25/32; 17/16; 9/8.'],
    [73, 'Luyện tập 3', 5, 'Bưởi 9/8 kg, thanh long 31/32 kg: Cuội nói đúng?', 'so', [['Cuội nói', 'Sai', ['Đúng', 'Sai']]], '9/8 > 1 còn 31/32 < 1, nên quả bưởi của Bờm nặng hơn. Cuội nói sai.'],
  ]);
  A('T59', 'vbt', [
    [71, 'Tiết 1', 1, 'Số?; rút gọn 84/32, 15/27, 96/120', 'so', [['60/48 = ?/24', '30'], ['60/48 = 5/?', '4'], ['15/25 = 3/?', '5'], ['15/25 = ?/15', '9'], ['15/25 = 27/?', '45'], ['84/32', '21/8'], ['15/27', '5/9'], ['96/120', '4/5']], 'a) 60/48 = 30/24 = 5/4; 15/25 = 3/5 = 9/15 = 27/45\nb) 21/8; 5/9; 4/5'],
    [71, 'Tiết 1', 2, 'Hình tô 4/9; hình tô 3/10 ngôi sao; phân số bằng 4/7', 'chon', [['c) Phân số bằng 4/7', 'C', ABCD]], 'a) Chọn hình 9 ô có 4 ô tô màu. b) Chọn hình 10 ngôi sao có 3 ngôi sao tô màu. c) 4/7 = 16/28 → C.'],
    [72, 'Tiết 1', 3, 'Tính (gạch thừa số giống nhau)', 'so', [['a) (4×8×13)/(13×7×8)', '4/7'], ['b) (6×17×11)/(17×11×9)', '2/3']], 'a) 4/7  b) 6/9 = 2/3'],
    [72, 'Tiết 1', 4, 'Từ hai số 13 và 9 lập phân số', 'so', [['a) Bé hơn 1', '9/13'], ['b) Lớn hơn 1', '13/9']], 'a) 9/13  b) 13/9  c) 13/13; 9/9'],
    [72, 'Tiết 1', 5, 'Phân số không bằng 64/96', 'chon', [['Đáp án', 'C', ABCD]], '64/96 = 2/3. 16/24, 32/48, 8/12 đều bằng 2/3; 3/4 thì không. Chọn C.'],
    [72, 'Tiết 2', 1, 'Quy đồng; rút gọn rồi quy đồng', 'so', [['1/7 =', '3/21'], ['5/6 =', '60/72'], ['13/20 =', '65/100'], ['9/12 → mẫu 20', '15/20'], ['8/24 → mẫu 27', '9/27']], 'a) 3/21 và 5/21; 60/72 và 7/72; 65/100 và 43/100\nb) 9/12 = 3/4 = 15/20 và 11/20; 8/24 = 1/3 = 9/27 và 8/27'],
    [72, 'Tiết 2', 2, 'Quy đồng ba, bốn phân số', 'so', [['a) 1/6 =', '9/54'], ['a) 17/18 =', '51/54'], ['b) 3/4 =', '27/36'], ['b) 5/6 =', '30/36'], ['b) 7/9 =', '28/36']], 'a) Mẫu 54: 9/54; 51/54; 11/54.\nb) Mẫu 36: 27/36; 30/36; 28/36; 17/36.'],
    [73, 'Tiết 2', 3, 'Phân số trên đoạn thẳng (theo mẫu)', 'so', [['a) BC = … AC', '1/4']], 'a) AB = 3/4 AC nên BC = 1/4 AC. b) Đếm số phần bằng nhau của MP, MN, NP để viết phân số.'],
    [73, 'Tiết 2', 4, 'Viết 3; 7/8; 5/6 thành phân số mẫu 24', 'so', [['3 =', '72/24'], ['7/8 =', '21/24'], ['5/6 =', '20/24']], '72/24; 21/24; 20/24'],
    [73, 'Tiết 2', 5, 'Lấy 1/6 m từ đoạn dây 2/3 m', 'so', null, '2/3 m = 4/6 m. Gập đôi đoạn dây hai lần (chia thành 4 phần bằng nhau), mỗi phần dài 1/6 m.'],
    [73, 'Tiết 3', 1, '>; <; =', 'sosanh', [['32/37 … 31/37', '>', SS], ['5/6 … 17/24', '>', SS], ['35/56 … 5/8', '=', SS], ['13/17 … 13/18', '>', SS], ['45/15 … 3', '=', SS], ['2 … 15/7', '<', SS], ['12/13 … 1', '<', SS], ['1 … 43/39', '<', SS], ['12/13 … 43/39', '<', SS]], 'a) >; > (5/6 = 20/24); = (35/56 = 5/8)\nb) >; = (45/15 = 3); < (2 = 14/7)\nc) <; <; <'],
    [74, 'Tiết 3', 2, 'Nam 1/2, Việt 3/8 số bi: Đ, S', 'so', [['a) Việt nhiều hơn Nam', 'S', DS], ['b) Nam nhiều hơn Việt', 'Đ', DS]], '1/2 = 4/8 > 3/8. a) S  b) Đ'],
    [74, 'Tiết 3', 3, 'Nam 1/2, Mai 1/5, Việt 3/10 bánh: ai nhiều nhất', 'chon', [['Đáp án', 'A', ABCD]], 'Mẫu 10: 5/10; 2/10; 3/10. Nam ăn nhiều nhất. Chọn A.'],
    [74, 'Tiết 3', 4, 'Phân số ngoài và trong hàng rào', 'so', null, 'Các phân số có mẫu 19 so tử số: 5/19 < 8/19 < 12/19 < 13/19. Các phân số 4/7, 9/14, 23/28, 45/56 quy đồng mẫu 56: 32/56, 36/56, 46/56, 45/56 → từ lớn đến bé: 23/28, 45/56, 9/14, 4/7. Con xem phân số nào ở ngoài, ở trong hàng rào rồi viết theo yêu cầu.'],
    [74, 'Tiết 3', 5, 'Thanh long 9/11 kg, bưởi 7/6 kg', 'so', [['Quả nặng hơn', 'Quả bưởi', ['Quả thanh long', 'Quả bưởi']]], '9/11 < 1 < 7/6. Quả bưởi nặng hơn.'],
  ]);
})(window.GV);
