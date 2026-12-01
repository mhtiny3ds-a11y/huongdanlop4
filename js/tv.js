/* Gốc Vững 4 — TIẾNG VIỆT 4 (bộ Kết nối tri thức với cuộc sống, 2 tập, 8 chủ điểm, mỗi tập 32 bài + ôn tập).
   Mỗi bài: doc = tên bài đọc · kt = trọng tâm Luyện từ và câu · viet = dạng bài viết · nen = kiến thức gốc lớp 1-3.
   kt/viet có dấu ✓ (ok) là đã đối chiếu mục lục; còn lại ghi theo trọng tâm của giai đoạn đó trong sách. */
(function (W) {
  'use strict';

  /* ---------- 1. Trọng tâm Luyện từ và câu ---------- */
  const KT = {
    danhtu: { ten: 'Danh từ', nen: ['v2_tuloai'],
      y: ['DANH TỪ là từ chỉ SỰ VẬT: người, con vật, đồ vật, cây cối, hiện tượng (mưa, gió), thời gian (buổi sáng, mùa hè).', 'Lớp 2–3 con đã gặp với tên "từ chỉ sự vật" — chính là danh từ đó!', 'Thử đặt "những", "các", "một" phía trước: "những cái bàn", "một cơn mưa" → nghe được thì là danh từ.'],
      b: ['Đọc câu, hỏi: "Có những ai, những cái gì, con gì ở đây?"', 'Gạch chân các từ đó.', 'Thử ghép "những/một" phía trước để kiểm tra.'],
      vd: 'Buổi sáng, đàn chim hót trên cành cây.\n→ Danh từ: buổi sáng, đàn chim, cành cây.',
      bank: [
        ['Từ nào là DANH TỪ?', ['cầu vồng', 'chạy nhảy', 'xinh xắn', 'vui vẻ'], 'Danh từ chỉ sự vật, hiện tượng.', 'cầu vồng là hiện tượng thiên nhiên → danh từ.'],
        ['Nhóm nào toàn DANH TỪ?', ['học sinh, bảng, mùa xuân', 'học sinh, viết, đẹp', 'đi, chạy, nhảy', 'xanh, đỏ, tím'], 'Kiểm tra từng từ: có phải người, vật, hiện tượng, thời gian không?', 'học sinh (người), bảng (đồ vật), mùa xuân (thời gian).'],
        ['Trong câu "Cơn mưa rào làm mát cánh đồng.", danh từ là:', ['cơn mưa, cánh đồng', 'làm mát', 'rào, mát', 'làm, cánh'], 'Tìm cái gì, hiện tượng gì.', 'cơn mưa (hiện tượng), cánh đồng (sự vật).'],
        ['Từ nào KHÔNG phải danh từ?', ['ngoan ngoãn', 'cô giáo', 'quyển vở', 'con mèo'], 'Danh từ ghép được với "một" phía trước.', '"một ngoan ngoãn" nghe không được → không phải danh từ (là tính từ).'],
        ['"Buổi chiều" là danh từ chỉ gì?', ['Thời gian', 'Người', 'Con vật', 'Đồ vật'], 'Khi nào?', 'buổi chiều chỉ thời gian.'],
        ['Danh từ chỉ HIỆN TƯỢNG tự nhiên là:', ['sấm sét', 'bàn ghế', 'bác sĩ', 'con cá'], 'Hiện tượng xảy ra trong thiên nhiên.', 'sấm sét là hiện tượng tự nhiên.']] },
    dtchung: { ten: 'Danh từ chung, danh từ riêng', nen: ['v2_hoa', 'v2_tuloai'],
      y: ['DANH TỪ CHUNG: tên gọi chung của một loại sự vật: sông, núi, thành phố, cô giáo. → viết thường.', 'DANH TỪ RIÊNG: tên riêng của MỘT sự vật cụ thể: sông Hồng, núi Ba Vì, Hà Nội, cô Lan. → luôn VIẾT HOA.', 'Mẹo: hỏi "con sông NÀO?" → câu trả lời là danh từ riêng.'],
      b: ['Tìm danh từ trong câu.', 'Hỏi "…nào?": nếu từ đó là TÊN cụ thể → danh từ riêng.', 'Danh từ riêng: viết hoa chữ cái đầu mỗi tiếng.'],
      vd: 'Em sống ở thành phố (chung) Đà Nẵng (riêng), cạnh sông (chung) Hàn (riêng).',
      bank: [
        ['Từ nào là DANH TỪ RIÊNG?', ['Phú Quốc', 'hòn đảo', 'biển cả', 'bãi cát'], 'Tên riêng của một nơi cụ thể.', 'Phú Quốc là tên của một hòn đảo cụ thể.'],
        ['Từ nào là DANH TỪ CHUNG?', ['dòng sông', 'Cửu Long', 'Hồng Hà', 'Sài Gòn'], 'Tên gọi chung cho cả một loại.', 'dòng sông là tên chung.'],
        ['Cách viết nào ĐÚNG?', ['núi Bà Đen', 'Núi bà đen', 'núi bà Đen', 'Núi Bà đen'], '"núi" là danh từ chung, "Bà Đen" là tên riêng.', 'Tên riêng Bà Đen viết hoa từng tiếng.'],
        ['Câu nào viết hoa danh từ riêng ĐÚNG?', ['Bạn Minh quê ở Nghệ An.', 'Bạn minh quê ở nghệ an.', 'Bạn Minh quê ở nghệ An.', 'bạn Minh Quê ở Nghệ An.'], 'Tên người, tên tỉnh đều viết hoa.', 'Minh, Nghệ An là danh từ riêng.'],
        ['"học sinh" là:', ['Danh từ chung', 'Danh từ riêng', 'Động từ', 'Tính từ'], 'Có phải tên riêng của một bạn cụ thể không?', 'học sinh là tên gọi chung.']] },
    dongtu: { ten: 'Động từ', nen: ['v2_tuloai'],
      y: ['ĐỘNG TỪ là từ chỉ HOẠT ĐỘNG (chạy, viết, hát) hoặc TRẠNG THÁI (ngủ, vui, nhớ, thích, buồn…).', 'Lớp 2–3 gọi là "từ chỉ hoạt động" — giờ gọi là động từ.', 'Kiểm tra: thêm "đang", "đã", "sẽ" phía trước: "đang chạy", "đã ngủ" → động từ.'],
      b: ['Hỏi: "Ai/con gì đang LÀM GÌ?"', 'Gạch chân từ chỉ việc làm.', 'Thử thêm "đang/đã/sẽ" để kiểm tra.'],
      vd: 'Mẹ đang nấu cơm, bé ngồi đọc truyện.\n→ Động từ: nấu, ngồi, đọc.',
      bank: [
        ['Từ nào là ĐỘNG TỪ?', ['tưới cây', 'cái cây', 'xanh tốt', 'cây xanh'], 'Thêm "đang" phía trước thử xem.', '"đang tưới" → tưới là động từ.'],
        ['Trong câu "Chú gà trống gáy vang.", động từ là:', ['gáy', 'chú gà', 'trống', 'vang'], 'Chú gà làm gì?', 'gáy là hoạt động.'],
        ['Nhóm nào toàn ĐỘNG TỪ?', ['đọc, viết, vẽ', 'bút, mực, vở', 'đỏ, đẹp, xinh', 'buổi sáng, mùa đông, ngày'], 'Toàn việc làm.', 'đọc, viết, vẽ đều là hoạt động.'],
        ['Từ chỉ TRẠNG THÁI (cũng là động từ) là:', ['ngủ', 'giường', 'êm', 'chăn'], 'Trạng thái: ngủ, thức, vui, nhớ…', 'ngủ là trạng thái.'],
        ['Từ nào có thể đứng sau "đang"?', ['múa', 'cái quạt', 'ngọn gió', 'chiếc lá'], 'Chỉ động từ mới đi với "đang".', '"đang múa" → múa là động từ.']] },
    nhanhoa: { ten: 'Biện pháp nhân hoá', nen: ['v3_sosanh', 'v2_tuloai'],
      y: ['NHÂN HOÁ: gọi, tả con vật, đồ vật, cây cối bằng những từ dùng cho NGƯỜI.', 'Ba cách: gọi như người (chị Mây, bác Gió) · tả bằng từ của người (cây lúa "thì thầm") · nói chuyện với vật như với người.', 'Tác dụng: làm sự vật sinh động, gần gũi như con người.'],
      b: ['Tìm sự vật KHÔNG phải người trong câu.', 'Xem nó có được gọi/tả/nói như người không.', 'Gạch chân từ ngữ "của người" đó.'],
      vd: 'Ông Mặt Trời vươn vai thức dậy.\n→ "Ông", "vươn vai", "thức dậy" là từ dùng cho người.',
      bank: [
        ['Câu nào có biện pháp NHÂN HOÁ?', ['Chị gió nhẹ nhàng ru cành cây ngủ.', 'Gió thổi mạnh.', 'Trời có gió.', 'Gió làm lá rơi.'], 'Gió được gọi, tả như người.', '"Chị gió", "ru… ngủ" là từ dành cho người.'],
        ['Trong câu "Những bông hoa đang mỉm cười.", từ nhân hoá là:', ['mỉm cười', 'bông hoa', 'những', 'đang'], 'Hoa có thật sự cười không?', '"mỉm cười" là hoạt động của người.'],
        ['Câu nào dùng cách GỌI sự vật như người?', ['Bác xe lu chậm rãi lăn bánh.', 'Chiếc xe lu lăn bánh.', 'Xe lu rất nặng.', 'Xe lu màu vàng.'], 'Tìm từ xưng hô dành cho người.', '"Bác" là từ gọi người.'],
        ['Nhân hoá khác so sánh ở chỗ:', ['Nhân hoá làm sự vật giống CON NGƯỜI', 'Nhân hoá luôn có chữ "như"', 'Nhân hoá chỉ dùng cho người', 'Không khác gì'], 'So sánh dùng "như"; nhân hoá dùng từ của người.', 'Nhân hoá: biến sự vật thành "người".']] },
    tinhtu: { ten: 'Tính từ', nen: ['v2_tuloai'],
      y: ['TÍNH TỪ là từ chỉ ĐẶC ĐIỂM của sự vật, hoạt động: màu sắc (đỏ), hình dáng (tròn), kích thước (cao), tính nết (hiền), mức độ (nhanh).', 'Lớp 2–3 gọi là "từ chỉ đặc điểm".', 'Kiểm tra: thêm "rất", "quá", "lắm": "rất đẹp", "hiền quá" → tính từ.'],
      b: ['Hỏi: "… như thế nào?"', 'Gạch chân từ trả lời.', 'Thử thêm "rất" phía trước.'],
      vd: 'Chú mèo mướp có bộ lông mềm mại và đôi mắt tròn xoe.\n→ Tính từ: mềm mại, tròn xoe.',
      bank: [
        ['Từ nào là TÍNH TỪ?', ['thông minh', 'học bài', 'cô giáo', 'quyển sách'], 'Thêm "rất" phía trước.', '"rất thông minh" → tính từ.'],
        ['Trong câu "Bầu trời cao và xanh thẳm.", tính từ là:', ['cao, xanh thẳm', 'bầu trời', 'và', 'trời'], 'Bầu trời thế nào?', 'cao, xanh thẳm chỉ đặc điểm.'],
        ['Nhóm nào toàn TÍNH TỪ?', ['nhỏ bé, xinh xắn, hiền lành', 'nhỏ bé, chạy, cái bàn', 'ăn, uống, ngủ', 'mẹ, bố, anh'], 'Thêm "rất" vào từng từ.', 'Cả ba đều thêm được "rất".'],
        ['Từ chỉ MÀU SẮC là:', ['vàng óng', 'chiếc lá', 'rơi', 'gió'], 'Tính từ chỉ màu.', 'vàng óng là màu sắc.'],
        ['Từ chỉ TÍNH NẾT của người là:', ['chăm chỉ', 'cao lớn', 'đỏ au', 'tròn trịa'], 'Tính nết: tốt, xấu, siêng, lười…', 'chăm chỉ là tính nết.']] },
    gachngang: { ten: 'Dấu gạch ngang', nen: ['v2_dauchamc', 'v3_dauphay'],
      y: ['Dấu gạch ngang (–) dùng để:', '① Đánh dấu chỗ bắt đầu LỜI NÓI của nhân vật (đầu dòng).', '② Đánh dấu các Ý LIỆT KÊ (đầu dòng).', '③ Nối các từ trong một LIÊN DANH: tuyến đường Hà Nội – Hải Phòng.'],
      b: ['Gặp gạch ngang ở đầu dòng: xem sau nó là lời nói hay một ý liệt kê.', 'Gặp gạch ngang giữa câu nối 2 tên: là liên danh.'],
      vd: '– Con chào mẹ! (lời nói)\nCần chuẩn bị: – bút; – thước. (liệt kê)\nchuyến tàu Hà Nội – Lào Cai (nối)',
      bank: [
        ['Trong "– Bạn đi đâu đấy?", dấu gạch ngang dùng để:', ['Đánh dấu lời nói của nhân vật', 'Liệt kê', 'Nối các từ', 'Kết thúc câu'], 'Sau dấu là một câu ai đó nói.', 'Dấu gạch ngang đầu dòng báo hiệu lời nói.'],
        ['"Cầu Hà Nội – Hải Phòng" dùng gạch ngang để:', ['Nối các tên trong một liên danh', 'Bắt đầu lời nói', 'Liệt kê', 'Thay dấu phẩy'], 'Nối hai địa danh.', 'Gạch ngang nối hai tên.'],
        ['Dấu gạch ngang KHÁC dấu gạch nối (-) ở điểm:', ['Gạch ngang dài hơn và có khoảng trống hai bên', 'Gạch ngang ngắn hơn', 'Không khác', 'Gạch ngang chỉ dùng cuối câu'], 'Nhìn độ dài.', 'Gạch ngang (–) dài hơn gạch nối (-) trong "ki-lô-mét".']] },
    tonghop: { ten: 'Ôn danh từ, động từ, tính từ', nen: ['v2_tuloai'],
      y: ['DANH TỪ: người, vật, hiện tượng — ghép được với "một, những".', 'ĐỘNG TỪ: hoạt động, trạng thái — ghép được với "đang, đã, sẽ".', 'TÍNH TỪ: đặc điểm — ghép được với "rất, quá, lắm".'],
      b: ['Gặp một từ, lần lượt thử 3 "chìa khóa": một/những · đang · rất.', 'Chìa nào mở được → từ đó thuộc loại ấy.'],
      vd: 'Con chim (DT) hót (ĐT) rất hay (TT).',
      bank: [
        ['"Nhảy" là từ loại gì?', ['Động từ', 'Danh từ', 'Tính từ', 'Không phải từ'], 'Thử "đang nhảy".', 'nhảy là động từ.'],
        ['"Ngôi trường" là từ loại gì?', ['Danh từ', 'Động từ', 'Tính từ', 'Dấu câu'], 'Thử "một ngôi trường".', 'ngôi trường là danh từ.'],
        ['"Rực rỡ" là từ loại gì?', ['Tính từ', 'Danh từ', 'Động từ', 'Liên danh'], 'Thử "rất rực rỡ".', 'rực rỡ là tính từ.'],
        ['Câu "Bé Na hát rất hay." có tính từ là:', ['hay', 'Bé Na', 'hát', 'rất'], 'Hát như thế nào?', 'hay là tính từ.']] },
    cau: { ten: 'Câu — chủ ngữ và vị ngữ', nen: ['v2_kieucau', 'v2_dauchamc'],
      y: ['Câu diễn đạt một ý trọn vẹn, đầu câu viết hoa, cuối câu có dấu câu.', 'CHỦ NGỮ trả lời câu hỏi: Ai? Cái gì? Con gì? (thường đứng đầu câu).', 'VỊ NGỮ trả lời: Làm gì? Thế nào? Là gì? (đứng sau chủ ngữ).', 'Lớp 2–3: phần "Ai?" chính là chủ ngữ đó!'],
      b: ['Hỏi "Ai/cái gì/con gì?" → khoanh chủ ngữ.', 'Hỏi "làm gì/thế nào/là gì?" → gạch chân vị ngữ.', 'Kẻ một vạch | giữa hai phần.'],
      vd: 'Đàn cò trắng | bay lả bay la trên cánh đồng.\n(chủ ngữ)       (vị ngữ)',
      bank: [
        ['Chủ ngữ của câu "Những chú ong chăm chỉ hút mật." là:', ['Những chú ong', 'chăm chỉ', 'hút mật', 'mật'], 'Con gì hút mật?', 'Những chú ong → chủ ngữ.'],
        ['Vị ngữ của câu "Bầu trời mùa thu xanh ngắt." là:', ['xanh ngắt', 'Bầu trời', 'mùa thu', 'Bầu trời mùa thu'], 'Bầu trời mùa thu thế nào?', 'xanh ngắt → vị ngữ.'],
        ['Chủ ngữ trả lời câu hỏi nào?', ['Ai? Cái gì? Con gì?', 'Làm gì?', 'Thế nào?', 'Khi nào?'], 'Chủ ngữ là người/vật được nói đến.', 'Chủ ngữ trả lời Ai/Cái gì/Con gì.'],
        ['Câu nào có VỊ NGỮ trả lời câu hỏi "Là gì?"', ['Mẹ em là giáo viên.', 'Mẹ em nấu cơm.', 'Mẹ em rất hiền.', 'Mẹ em đi chợ.'], 'Tìm chữ "là".', '"là giáo viên" trả lời Là gì?'],
        ['Tập hợp từ nào là một CÂU?', ['Chú mèo nằm sưởi nắng.', 'Chú mèo nằm', 'nằm sưởi nắng', 'chú mèo'], 'Câu phải đủ ý, có viết hoa và dấu chấm.', 'Đủ chủ ngữ + vị ngữ, có dấu chấm.']] },
    trangngu: { ten: 'Trạng ngữ', nen: ['v3_khinao', 'v3_dauphay'],
      y: ['TRẠNG NGỮ là phần thêm vào (thường ở ĐẦU câu) để nói rõ: thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện.', 'Sau trạng ngữ đầu câu có DẤU PHẨY.', 'Bỏ trạng ngữ đi, câu vẫn còn đủ chủ ngữ – vị ngữ.', 'Lớp 3 con đã gặp: bộ phận trả lời "Khi nào? Ở đâu? Vì sao?"'],
      b: ['Tìm dấu phẩy đầu câu → phần đứng trước thường là trạng ngữ.', 'Hỏi: Khi nào? Ở đâu? Vì sao? Để làm gì? Bằng gì?', 'Thử bỏ phần đó đi — câu vẫn đúng → đúng là trạng ngữ.'],
      vd: 'Sáng nay, (thời gian) trên sân trường, (nơi chốn) chúng em | tập thể dục.',
      bank: [
        ['Trạng ngữ của câu "Vì trời mưa, buổi cắm trại bị hoãn." là:', ['Vì trời mưa', 'buổi cắm trại', 'bị hoãn', 'trời'], 'Đứng trước dấu phẩy.', '"Vì trời mưa" — trạng ngữ chỉ nguyên nhân.'],
        ['"Trong vườn, hoa hồng nở đỏ thắm." Trạng ngữ chỉ:', ['Nơi chốn', 'Thời gian', 'Nguyên nhân', 'Mục đích'], 'Hỏi: Ở đâu?', '"Trong vườn" chỉ nơi chốn.'],
        ['Câu nào có trạng ngữ chỉ THỜI GIAN?', ['Mùa xuân, cây cối đâm chồi.', 'Cây cối đâm chồi.', 'Ở quê, cây cối đâm chồi.', 'Nhờ mưa, cây cối đâm chồi.'], 'Hỏi: Khi nào?', '"Mùa xuân" chỉ thời gian.'],
        ['"Để có sức khỏe, em tập thể dục mỗi sáng." Trạng ngữ chỉ:', ['Mục đích', 'Nơi chốn', 'Thời gian', 'Phương tiện'], 'Hỏi: Để làm gì?', '"Để có sức khỏe" — mục đích.'],
        ['Sau trạng ngữ đứng ở đầu câu, ta thường đặt dấu gì?', ['Dấu phẩy', 'Dấu chấm', 'Dấu hai chấm', 'Dấu chấm hỏi'], 'Ngăn cách trạng ngữ với phần chính.', 'Dấu phẩy.']] },
    ngoacdon: { ten: 'Dấu ngoặc đơn', nen: ['v3_dauphay'],
      y: ['DẤU NGOẶC ĐƠN ( ) dùng để đánh dấu phần GIẢI THÍCH, chú thích thêm.', 'DẤU NGOẶC KÉP " " dùng để đánh dấu LỜI NÓI trực tiếp, tên tác phẩm, hoặc từ dùng với nghĩa đặc biệt.'],
      b: ['Thấy phần giải thích thêm → đặt trong ( ).', 'Thấy lời ai đó nói, hay tên bài, tên sách → đặt trong " ".'],
      vd: 'Hà Nội (thủ đô của Việt Nam) có Hồ Gươm.\nEm thích bài thơ "Bầu trời mùa thu".',
      bank: [
        ['"Phố cổ Hội An (Quảng Nam) rất đẹp." Dấu ngoặc đơn dùng để:', ['Giải thích thêm', 'Đánh dấu lời nói', 'Liệt kê', 'Kết thúc câu'], 'Phần trong ngoặc nói thêm Hội An ở đâu.', 'Ngoặc đơn chứa phần chú thích.'],
        ['Tên bài thơ trong câu nên đặt trong dấu gì?', ['Dấu ngoặc kép', 'Dấu ngoặc đơn', 'Dấu gạch ngang', 'Dấu chấm phẩy'], 'Tên tác phẩm.', 'Tên tác phẩm đặt trong ngoặc kép.']] },
    tenCQ: { ten: 'Quy tắc viết tên cơ quan, tổ chức', nen: ['v2_hoa'],
      y: ['Tên cơ quan, tổ chức (trường học, công ty, đoàn thể…) được VIẾT HOA chữ cái đầu của mỗi BỘ PHẬN tạo thành tên đó.', 'Bộ phận là một cụm có nghĩa: Trường | Tiểu học | Kim Đồng → Trường Tiểu học Kim Đồng.', 'Không viết hoa tất cả các tiếng: viết "Tiểu học", không viết "Tiểu Học".'],
      b: ['Tách tên thành các bộ phận (mỗi bộ phận trả lời: là gì? cấp gì? tên gì?).', 'Viết hoa chữ cái đầu của mỗi bộ phận.', 'Tên riêng người, địa danh bên trong thì viết hoa từng tiếng như cũ.'],
      vd: 'Trường Tiểu học Nguyễn Trãi\nBộ Giáo dục và Đào tạo\nNhà xuất bản Giáo dục Việt Nam',
      bank: [
        ['Tên nào viết ĐÚNG quy tắc?', ['Trường Tiểu học Kim Đồng', 'trường tiểu học Kim Đồng', 'Trường Tiểu Học Kim Đồng', 'Trường tiểu học kim đồng'], 'Viết hoa chữ đầu mỗi bộ phận: Trường | Tiểu học | Kim Đồng.', '"Tiểu học" là một bộ phận → chỉ viết hoa chữ T.'],
        ['Tên nào viết ĐÚNG?', ['Bộ Giáo dục và Đào tạo', 'Bộ giáo dục và đào tạo', 'Bộ Giáo Dục Và Đào Tạo', 'bộ Giáo dục và Đào tạo'], 'Bộ | Giáo dục | và | Đào tạo.', 'Viết hoa chữ đầu bộ phận Giáo dục, Đào tạo; "và" viết thường.'],
        ['Tên nào viết ĐÚNG?', ['Đội Thiếu niên Tiền phong Hồ Chí Minh', 'Đội thiếu niên tiền phong Hồ Chí Minh', 'Đội Thiếu Niên Tiền Phong Hồ Chí Minh', 'đội Thiếu niên Tiền phong hồ chí minh'], 'Tên người Hồ Chí Minh viết hoa từng tiếng.', 'Mỗi bộ phận viết hoa chữ đầu; tên người viết hoa từng tiếng.']] },
    tudien: { ten: 'Cách dùng và công dụng của từ điển', nen: ['v3_chinhta'],
      y: ['TỪ ĐIỂN giúp tra nghĩa của từ, cách viết đúng chính tả và cách dùng từ.', 'Các từ trong từ điển được xếp theo thứ tự BẢNG CHỮ CÁI (a, ă, â, b, c, d, đ, e…).'],
      b: ['Xem chữ cái ĐẦU của từ cần tra → mở đến phần của chữ cái đó.', 'Dò tiếp theo chữ cái thứ hai, thứ ba…', 'Đọc nghĩa và ví dụ, chọn nghĩa hợp với câu văn.'],
      vd: 'Tra từ "chăm chỉ": mở phần chữ C → tìm "ch" → "chăm" → "chăm chỉ".',
      bank: [
        ['Các từ trong từ điển được sắp xếp theo:', ['Thứ tự bảng chữ cái', 'Độ dài của từ', 'Từ dễ đến khó', 'Ngẫu nhiên'], 'Giống thứ tự a, ă, â, b, c…', 'Từ điển xếp theo bảng chữ cái.'],
        ['Muốn tra từ "nghỉ ngơi", con mở phần chữ cái nào?', ['N', 'G', 'Ơ', 'I'], 'Nhìn chữ cái đầu tiên.', 'Chữ cái đầu là N.'],
        ['Từ điển KHÔNG giúp con việc nào?', ['Giải bài toán', 'Biết nghĩa của từ', 'Viết đúng chính tả', 'Biết cách dùng từ'], 'Từ điển tiếng Việt nói về từ ngữ.', 'Từ điển không dùng để giải toán.']] },
    ngoackep: { ten: 'Dấu ngoặc kép', nen: ['v3_dauphay'],
      y: ['DẤU NGOẶC KÉP " " dùng để đánh dấu: lời nói trực tiếp của nhân vật; tên tác phẩm, tên bài; từ ngữ dùng với nghĩa đặc biệt.'],
      b: ['Gặp lời ai đó nói nguyên văn → đặt trong " ".', 'Gặp tên bài thơ, tên truyện, tên bài hát → đặt trong " ".', 'Từ được dùng với nghĩa khác thường (ví dụ "hiệp sĩ" diệt sâu) → đặt trong " ".'],
      vd: 'Em rất thích bài thơ "Điều kì diệu".\nNhững chú ruồi trâu là "hiệp sĩ" diệt sâu róm.',
      bank: [
        ['Trong câu: Em thích truyện "Thi nhạc". Dấu ngoặc kép dùng để:', ['Đánh dấu tên tác phẩm', 'Đánh dấu lời nói', 'Giải thích thêm', 'Liệt kê'], 'Thi nhạc là gì?', 'Thi nhạc là tên một câu chuyện.'],
        ['Những bác ong là "kĩ sư" xây tổ. Dấu ngoặc kép đánh dấu:', ['Từ dùng với nghĩa đặc biệt', 'Tên tác phẩm', 'Lời nói trực tiếp', 'Phần giải thích'], 'Ong có phải kĩ sư thật không?', '"kĩ sư" được dùng với nghĩa đặc biệt.']] },
    luachon: { ten: 'Lựa chọn từ ngữ', nen: ['v3_nghiatu'],
      y: ['Cùng một ý có nhiều từ để nói; cần CHỌN từ hợp nhất với câu văn.', 'Từ được chọn phải đúng nghĩa, hợp với sự vật được nói đến và làm câu văn hay, sinh động.'],
      b: ['Đọc cả câu, hiểu câu muốn nói gì.', 'Thay lần lượt từng từ vào chỗ trống, đọc thầm.', 'Chọn từ đúng nghĩa và nghe hay nhất.'],
      vd: 'Đàn voi … băng qua đồng cỏ. (đi / thong thả bước / chạy)\n→ "thong thả bước" gợi dáng voi chậm rãi, nặng nề.',
      bank: [
        ['Chọn từ hợp nhất: "Mặt hồ … như một tấm gương."', ['phẳng lặng', 'ồn ào', 'nhộn nhịp', 'vội vã'], 'Tấm gương thế nào?', 'Mặt hồ phẳng lặng như tấm gương.'],
        ['Chọn từ hợp nhất: "Chú chim sâu … nhảy từ cành này sang cành khác."', ['nhanh nhẹn', 'chậm chạp', 'nặng nề', 'uể oải'], 'Chim sâu nhỏ bé, hoạt bát.', 'nhanh nhẹn hợp với chim sâu.']] },
    daucau: { ten: 'Luyện tập về dấu câu', nen: ['v2_dauchamc', 'v3_dauphay'],
      y: ['Dấu chấm (.), chấm hỏi (?), chấm than (!) đặt cuối câu.', 'Dấu phẩy (,) ngăn cách các từ cùng loại, ngăn trạng ngữ với chủ ngữ – vị ngữ.', 'Dấu hai chấm (:), gạch ngang (–), ngoặc kép (" "), ngoặc đơn ( ) — mỗi dấu một công dụng riêng.'],
      b: ['Đọc to câu văn, chỗ nào ngắt hơi → có thể là dấu phẩy.', 'Xem câu kể, hỏi hay cảm để chọn dấu cuối câu.', 'Có lời nói, tên tác phẩm, phần giải thích → chọn đúng dấu.'],
      vd: 'Sáng nay, lớp em đi tham quan. Ôi, đẹp quá! Bạn có thích không?',
      bank: [
        ['"Ngày mai bạn có đi lễ hội không…" cần dấu gì?', ['?', '.', '!', ':'], 'Câu hỏi.', 'Câu hỏi dùng dấu chấm hỏi.'],
        ['Câu nào đặt dấu phẩy ĐÚNG?', ['Ở lễ hội, mọi người mặc áo đẹp.', 'Ở, lễ hội mọi người mặc áo đẹp.', 'Ở lễ hội mọi người, mặc áo đẹp.', 'Ở lễ hội mọi, người mặc áo đẹp.'], 'Trạng ngữ đầu câu.', 'Dấu phẩy sau trạng ngữ "Ở lễ hội".']] },
    onTV: { ten: 'Ôn tập: từ loại, câu, dấu câu, biện pháp tu từ', nen: ['v2_tuloai', 'v3_sosanh'],
      y: ['Từ loại: danh từ – động từ – tính từ.', 'Câu: chủ ngữ – vị ngữ – trạng ngữ.', 'Dấu câu: chấm, phẩy, hai chấm, gạch ngang, ngoặc đơn, ngoặc kép.', 'Biện pháp: so sánh (như), nhân hoá (tả vật như người).'],
      b: ['Đọc câu hỏi, xác định đang hỏi về "từ", "câu" hay "dấu".', 'Dùng đúng "chìa khóa" của phần đó.'],
      vd: 'Sáng sớm, | chị gió | nhẹ nhàng đánh thức hàng cây.\n(trạng ngữ) (chủ ngữ, nhân hoá) (vị ngữ)',
      bank: [
        ['Câu "Mặt trăng tròn như cái đĩa." dùng biện pháp gì?', ['So sánh', 'Nhân hoá', 'Liệt kê', 'Không có'], 'Có chữ "như".', 'So sánh mặt trăng với cái đĩa.'],
        ['Câu "Cô mèo đỏng đảnh soi gương." dùng biện pháp gì?', ['Nhân hoá', 'So sánh', 'Điệp từ', 'Không có'], 'Mèo được gọi là "cô" và soi gương như người.', 'Nhân hoá.'],
        ['Trong câu "Hôm qua, lớp em đi tham quan.", "Hôm qua" là:', ['Trạng ngữ', 'Chủ ngữ', 'Vị ngữ', 'Động từ'], 'Trả lời Khi nào?', 'Trạng ngữ chỉ thời gian.'],
        ['Từ nào là động từ?', ['suy nghĩ', 'suy nghĩ hay', 'ý nghĩ', 'nghĩ ngợi nhiều'], 'Thử "đang …".', '"đang suy nghĩ" → động từ.']] },
  };

  /* ---------- 2. Dạng bài viết ---------- */
  const VIET = {
    doanvan: { ten: 'Đoạn văn và câu chủ đề', nen: ['v3_doanvan'],
      y: ['Mỗi đoạn văn nói về MỘT ý chính.', 'CÂU CHỦ ĐỀ nêu ý chính của cả đoạn — thường đứng ĐẦU (hoặc cuối) đoạn.', 'Các câu khác giải thích, làm rõ cho câu chủ đề.'],
      dan: ['Câu 1 (câu chủ đề): nói ý chính.', 'Câu 2–5: kể/tả chi tiết làm rõ ý chính.', 'Câu cuối: nhận xét, cảm nghĩ.'],
      mau: 'Mẹ là người em yêu quý nhất. (câu chủ đề) Mẹ dậy sớm nấu cơm cho cả nhà. Tối nào mẹ cũng kèm em học. Khi em ốm, mẹ thức trắng đêm chăm em. Em mong mẹ luôn khỏe mạnh.' },
    ykien: { ten: 'Đoạn văn nêu ý kiến', nen: ['v3_doanvan'],
      y: ['Nêu ý kiến = nói rõ em THÍCH/KHÔNG THÍCH, ĐỒNG Ý/KHÔNG ĐỒNG Ý điều gì, và VÌ SAO.', 'Mỗi lí do là 1–2 câu, nên có ví dụ.'],
      dan: ['Mở: Nêu ý kiến của em (Em rất thích…).', 'Thân: Lí do 1 (Vì…). Lí do 2 (Ngoài ra…).', 'Kết: Khẳng định lại ý kiến.'],
      mau: 'Em rất thích câu chuyện "…". Vì nhân vật … rất dũng cảm. Ngoài ra, câu chuyện dạy em biết … Vì vậy, đây là câu chuyện em nhớ mãi.' },
    thuatlai: { ten: 'Thuật lại một sự việc', nen: ['v3_doanvan', 'v3_khinao'],
      y: ['Kể lại một việc CON ĐÃ THAM GIA hoặc chứng kiến, theo đúng THỨ TỰ thời gian.', 'Dùng từ nối thứ tự: Đầu tiên – Sau đó – Tiếp theo – Cuối cùng.'],
      dan: ['Mở: Giới thiệu sự việc (Khi nào? Ở đâu? Có ai?).', 'Thân: Kể diễn biến: đầu tiên… sau đó… cuối cùng…', 'Kết: Cảm nghĩ của em.'],
      mau: 'Sáng chủ nhật vừa rồi, lớp em tổ chức trồng cây ở sân trường. Đầu tiên, cô chia lớp thành 4 nhóm. Sau đó, chúng em đào hố, đặt cây và lấp đất. Cuối cùng, cả lớp cùng tưới nước. Em thấy rất vui vì đã góp phần làm trường thêm xanh.' },
    kechuyen: { ten: 'Kể lại một câu chuyện', nen: ['v3_doanvan', 'v3_doc'],
      y: ['Kể lại câu chuyện đã đọc/nghe bằng lời của mình.', 'Nhớ: nhân vật là ai, chuyện gì xảy ra (đầu – giữa – cuối), kết thúc ra sao.'],
      dan: ['Mở: Giới thiệu câu chuyện và nhân vật.', 'Thân: Kể lần lượt các sự việc chính (3–4 việc).', 'Kết: Kết thúc câu chuyện + điều em học được.'],
      mau: 'Em đã đọc câu chuyện "…". Chuyện kể về … Một hôm, … Sau đó, … Cuối cùng, … Câu chuyện giúp em hiểu rằng …' },
    tuongtuong: { ten: 'Đoạn văn tưởng tượng', nen: ['v3_doanvan', 'v3_sosanh'],
      y: ['Tưởng tượng = sáng tạo thêm: viết tiếp câu chuyện, đổi kết thúc, hoặc tưởng tượng mình là một nhân vật/đồ vật.', 'Tưởng tượng vẫn phải HỢP LÍ, có đầu có cuối.'],
      dan: ['Mở: Em tưởng tượng điều gì? (Nếu em là…)', 'Thân: Chuyện gì xảy ra? Em/nhân vật làm gì, cảm thấy thế nào?', 'Kết: Kết thúc + điều em mong muốn.'],
      mau: 'Nếu em là một đám mây, em sẽ bay khắp đất nước. Em sẽ dừng lại ở những cánh đồng khô hạn và đổ mưa xuống. Cây lúa sẽ reo vui cảm ơn em. Em mong mọi miền quê đều xanh tươi.' },
    don: { ten: 'Viết đơn', nen: ['v2_hoa'],
      y: ['Đơn viết theo MẪU, có đủ các phần, không được thiếu.', 'Lời lẽ lễ phép, rõ ràng, ngắn gọn.'],
      dan: ['Quốc hiệu, tiêu ngữ: CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM / Độc lập – Tự do – Hạnh phúc.', 'Địa điểm, ngày tháng năm.', 'Tên đơn: ĐƠN …', 'Kính gửi: …', 'Em tên là …, học lớp …', 'Lí do viết đơn, nguyện vọng.', 'Lời hứa, cảm ơn; chữ kí và họ tên.'],
      mau: 'Kính gửi: Ban phụ trách Câu lạc bộ Vẽ.\nEm tên là …, học sinh lớp 4A. Em làm đơn này xin được tham gia Câu lạc bộ Vẽ. Em xin hứa sẽ tham gia đầy đủ các buổi sinh hoạt. Em xin chân thành cảm ơn!' },
    thu: { ten: 'Viết thư', nen: ['v2_hoa', 'v3_doanvan'],
      y: ['Thư có 3 phần: ĐẦU THƯ – PHẦN CHÍNH – CUỐI THƯ.', 'Xưng hô phù hợp với người nhận (ông bà, bạn bè, thầy cô).'],
      dan: ['Đầu thư: địa điểm, ngày tháng; lời xưng hô (Bà kính yêu!).', 'Phần chính: hỏi thăm sức khỏe; kể chuyện của em; tình cảm, mong ước.', 'Cuối thư: lời chúc, lời hứa; kí tên.'],
      mau: 'Đà Nẵng, ngày … tháng … năm …\nBà kính yêu!\nDạo này bà có khỏe không ạ? Cháu vẫn học tốt, tuần này cháu được 2 điểm 10… Cháu chúc bà luôn mạnh khỏe. Cháu của bà, …' },
    camxuc: { ten: 'Đoạn văn nêu tình cảm, cảm xúc', nen: ['v3_doanvan'],
      y: ['Nói về một người, một việc, một câu chuyện… và bộc lộ TÌNH CẢM, CẢM XÚC của em.', 'Dùng từ cảm xúc: yêu quý, biết ơn, xúc động, tự hào, thương…'],
      dan: ['Mở: Giới thiệu người/sự việc em muốn nói đến.', 'Thân: Kỉ niệm, chi tiết làm em xúc động.', 'Kết: Tình cảm của em, mong ước.'],
      mau: 'Người em biết ơn nhất là cô giáo lớp 3. Cô đã kiên nhẫn dạy em từng phép tính. Có lần em làm sai, cô không mắng mà nhẹ nhàng chỉ lại. Em rất yêu quý và biết ơn cô.' },
    tacaycoi: { ten: 'Miêu tả cây cối', nen: ['v3_doanvan', 'v2_tuloai', 'v3_sosanh'],
      y: ['Tả cây theo thứ tự: từ XA đến GẦN, từ GỐC lên NGỌN, hoặc theo từng MÙA.', 'Dùng giác quan: mắt nhìn (màu, hình), mũi ngửi (hương), tay sờ (thân sần sùi), tai nghe (lá xào xạc).', 'Thêm so sánh, nhân hoá cho sinh động.'],
      dan: ['Mở: Giới thiệu cây (cây gì, ở đâu, ai trồng).', 'Thân: Tả bao quát (to, cao…) → tả chi tiết: thân, cành, lá, hoa, quả.', 'Kết: Lợi ích của cây, tình cảm của em.'],
      mau: 'Trước sân nhà em có một cây khế. Thân cây sần sùi, to bằng bắp chân người lớn. Lá khế nhỏ, xanh mướt. Mùa hoa, những chùm hoa tím nhỏ li ti như những ngôi sao. Em rất yêu cây khế vì nó gắn với tuổi thơ của em.' },
    tacovat: { ten: 'Miêu tả con vật', nen: ['v3_doanvan', 'v2_tuloai', 'v3_sosanh'],
      y: ['Tả HÌNH DÁNG (lông, đầu, mắt, tai, chân, đuôi) và HOẠT ĐỘNG, thói quen của con vật.', 'Dùng tính từ (mượt, tròn xoe) và động từ (vẫy, vồ, nhảy).'],
      dan: ['Mở: Giới thiệu con vật (con gì, của ai, từ khi nào).', 'Thân: Tả hình dáng → tả hoạt động, thói quen.', 'Kết: Tình cảm của em với con vật.'],
      mau: 'Nhà em có một chú chó tên là Vàng. Bộ lông của Vàng mượt như nhung. Đôi mắt tròn xoe, lúc nào cũng nhìn theo em. Mỗi chiều em đi học về, Vàng chạy ra vẫy đuôi mừng rối rít. Em rất yêu chú chó Vàng.' },
    baocao: { ten: 'Báo cáo thảo luận nhóm', nen: ['v3_doanvan'],
      y: ['Báo cáo thảo luận nhóm: ghi lại nhóm đã bàn về việc gì, kết quả ra sao, đề xuất gì.', 'Trình bày ngắn gọn, đúng sự thật, theo từng mục; có thể dùng gạch đầu dòng.'],
      dan: ['Quốc hiệu, tiêu ngữ; tên báo cáo (BÁO CÁO THẢO LUẬN NHÓM).', 'Kính gửi (cô giáo/lớp); nhóm báo cáo, thời gian thảo luận.', 'Nội dung: vấn đề thảo luận; kết quả (các ý kiến thống nhất).', 'Đề xuất (nếu có); người viết báo cáo kí tên.'],
      mau: 'BÁO CÁO THẢO LUẬN NHÓM\nKính gửi: Cô giáo lớp 4A.\nNhóm 2 xin báo cáo kết quả thảo luận về việc giữ gìn lớp học sạch đẹp:\n– Phân công trực nhật mỗi ngày 2 bạn.\n– Không xả rác, bỏ rác đúng nơi quy định.\nĐề xuất: cả lớp cùng trang trí góc học tập.\nNgười viết báo cáo: …' },
    huongdan: { ten: 'Viết hướng dẫn (thực hiện công việc / sử dụng sản phẩm)', nen: ['v3_doanvan'],
      y: ['Bài hướng dẫn giúp người đọc LÀM THEO được.', 'Viết từng bước theo đúng thứ tự, mỗi bước một câu ngắn, bắt đầu bằng động từ (Gấp…, Cắt…, Dán…).', 'Có thể dùng số thứ tự 1, 2, 3 hoặc gạch đầu dòng.'],
      dan: ['Tên công việc/sản phẩm và những thứ cần chuẩn bị.', 'Các bước thực hiện (bước 1, bước 2, …).', 'Lưu ý khi làm/khi sử dụng.'],
      mau: 'Cách gấp chiếc thuyền giấy\nChuẩn bị: một tờ giấy hình chữ nhật.\nBước 1: Gấp đôi tờ giấy theo chiều dài.\nBước 2: Gấp hai góc trên xuống thành hình tam giác.\nBước 3: Gấp hai mép dưới lên, rồi mở rộng ra thành thuyền.\nLưu ý: miết thật kĩ các nếp gấp.' },
    giaymoi: { ten: 'Viết giấy mời', nen: ['v2_hoa'],
      y: ['Giấy mời cần ghi rõ: MỜI AI, ĐẾN DỰ VIỆC GÌ, THỜI GIAN, ĐỊA ĐIỂM.', 'Lời lẽ lịch sự, trân trọng.'],
      dan: ['Tiêu đề: GIẤY MỜI.', 'Kính gửi: (người được mời).', 'Nội dung: Mời đến dự … ; Thời gian: … ; Địa điểm: …', 'Lời mong được đón tiếp; ngày tháng, người mời kí tên.'],
      mau: 'GIẤY MỜI\nKính gửi: Cô giáo chủ nhiệm lớp 4A.\nLớp 4A trân trọng kính mời cô đến dự buổi liên hoan cuối năm.\nThời gian: 8 giờ sáng thứ Bảy.\nĐịa điểm: Phòng học lớp 4A.\nChúng em rất mong cô đến dự.' },
  };
  const VIET_BANK = [
    ['Một đoạn văn thường có mấy phần?', ['3 phần: mở – thân – kết', '1 phần', '2 phần', '5 phần'], 'Nhớ lại lớp 3.', 'Mở đầu – thân đoạn – kết đoạn.'],
    ['Chữ đầu tiên của đoạn văn phải:', ['Lùi vào 1 ô và viết hoa', 'Viết sát lề', 'Viết thường', 'Gạch chân'], 'Cách trình bày đoạn văn.', 'Lùi 1 ô, viết hoa.'],
    ['Câu nào hợp làm câu KẾT của đoạn văn?', ['Em mong sẽ được đi chơi như thế nữa.', 'Sáng hôm ấy trời đẹp.', 'Đầu tiên, chúng em xếp hàng.', 'Sau đó, cả lớp lên xe.'], 'Câu kết nói cảm nghĩ, mong ước.', 'Câu kết bộc lộ mong ước.'],
    ['Từ nào dùng để nối các việc theo thứ tự?', ['Sau đó', 'Bởi vì', 'Tuy nhiên', 'Nhưng mà'], 'Kể lần lượt.', '"Đầu tiên – Sau đó – Cuối cùng".'],
  ];

  /* ---------- 3. Chủ điểm ---------- */
  const CD = [
    { n: 1, tap: 1, ten: 'Mỗi người một vẻ', icon: '🌈', c: '#D7263D', thong: 'Mỗi người có một vẻ đẹp, một tài năng riêng — và ai cũng đáng quý.' },
    { n: 2, tap: 1, ten: 'Trải nghiệm và khám phá', icon: '🔭', c: '#3B82C4', thong: 'Tò mò, dám thử, dám hỏi là cách học hay nhất.' },
    { n: 3, tap: 1, ten: 'Niềm vui sáng tạo', icon: '🎨', c: '#7C5CC4', thong: 'Sáng tạo mang lại niềm vui và làm đẹp cuộc sống.' },
    { n: 4, tap: 1, ten: 'Chắp cánh ước mơ', icon: '🪁', c: '#1F9E78', thong: 'Ước mơ giúp ta cố gắng mỗi ngày.' },
    { n: 5, tap: 2, ten: 'Sống để yêu thương', icon: '💗', c: '#D7263D', thong: 'Yêu thương, chia sẻ, giúp đỡ người khác.' },
    { n: 6, tap: 2, ten: 'Uống nước nhớ nguồn', icon: '🏯', c: '#B7791F', thong: 'Biết ơn tổ tiên, người có công với đất nước.' },
    { n: 7, tap: 2, ten: 'Quê hương trong tôi', icon: '🌾', c: '#1F9E78', thong: 'Yêu cảnh đẹp, con người quê hương.' },
    { n: 8, tap: 2, ten: 'Vì một thế giới bình yên', icon: '🕊️', c: '#3B82C4', thong: 'Bảo vệ thiên nhiên, sống hòa bình, thân thiện.' },
  ];

  /* ---------- 4. Danh sách bài (theo đúng MỤC LỤC SGK Tiếng Việt 4, Kết nối tri thức) ---------- */
  // [bài, tên bài đọc, trang SGK, tên mục Luyện từ và câu (null nếu bài không có), khóa hướng dẫn LTVC, tên mục Viết, khóa dạng viết, Nói và nghe / Đọc mở rộng]
  const T1 = [
    [1, 'Điều kì diệu', 8, 'Danh từ', 'danhtu', 'Tìm hiểu đoạn văn và câu chủ đề', 'doanvan', ''],
    [2, 'Thi nhạc', 12, null, 'danhtu', 'Tìm hiểu cách viết đoạn văn nêu ý kiến', 'ykien', 'Nói và nghe: Tôi và bạn'],
    [3, 'Anh em sinh đôi', 16, 'Danh từ chung, danh từ riêng', 'dtchung', 'Tìm ý cho đoạn văn nêu ý kiến', 'ykien', ''],
    [4, 'Công chúa và người dẫn chuyện', 20, null, 'dtchung', 'Viết đoạn văn nêu ý kiến', 'ykien', 'Đọc mở rộng'],
    [5, 'Thằn lằn xanh và tắc kè', 23, 'Luyện tập về danh từ', 'danhtu', 'Trả bài viết đoạn văn nêu ý kiến', 'ykien', ''],
    [6, 'Nghệ sĩ trống', 26, null, 'danhtu', 'Tìm hiểu cách viết báo cáo thảo luận nhóm', 'baocao', 'Nói và nghe: Kể chuyện Bốn anh tài'],
    [7, 'Những bức chân dung', 30, 'Quy tắc viết tên cơ quan, tổ chức', 'tenCQ', 'Lập dàn ý cho báo cáo thảo luận nhóm', 'baocao', ''],
    [8, 'Đò ngang', 34, null, 'tenCQ', 'Viết báo cáo thảo luận nhóm', 'baocao', 'Đọc mở rộng'],
    [9, 'Bầu trời trong quả trứng', 39, 'Động từ', 'dongtu', 'Tìm hiểu cách viết bài văn thuật lại một sự việc', 'thuatlai', ''],
    [10, 'Tiếng nói của cỏ cây', 44, null, 'dongtu', 'Lập dàn ý cho bài văn thuật lại một sự việc', 'thuatlai', 'Nói và nghe: Trải nghiệm đáng nhớ'],
    [11, 'Tập làm văn', 48, 'Luyện tập về động từ', 'dongtu', 'Viết bài văn thuật lại một sự việc', 'thuatlai', ''],
    [12, 'Nhà phát minh 6 tuổi', 51, null, 'dongtu', 'Tìm hiểu cách viết bài văn kể lại một câu chuyện', 'kechuyen', 'Đọc mở rộng'],
    [13, 'Con vẹt xanh', 55, 'Luyện tập về động từ', 'dongtu', 'Luyện viết mở bài, kết bài cho bài văn kể lại một câu chuyện', 'kechuyen', ''],
    [14, 'Chân trời cuối phố', 59, null, 'dongtu', 'Lập dàn ý cho bài văn kể lại một câu chuyện', 'kechuyen', 'Nói và nghe: Việc làm có ích'],
    [15, 'Gặt chữ trên non', 63, 'Cách dùng và công dụng của từ điển', 'tudien', 'Viết bài văn kể lại một câu chuyện', 'kechuyen', ''],
    [16, 'Trước ngày xa quê', 66, null, 'tudien', 'Trả bài văn kể lại một câu chuyện', 'kechuyen', 'Đọc mở rộng'],
    [17, 'Vẽ màu', 77, 'Biện pháp nhân hoá', 'nhanhoa', 'Tìm hiểu cách viết đoạn văn tưởng tượng', 'tuongtuong', ''],
    [18, 'Đồng cỏ nở hoa', 81, null, 'nhanhoa', 'Tìm ý cho đoạn văn tưởng tượng', 'tuongtuong', 'Nói và nghe: Chúng em sáng tạo'],
    [19, 'Thanh âm của núi', 85, 'Luyện tập về biện pháp nhân hoá', 'nhanhoa', 'Viết đoạn văn tưởng tượng', 'tuongtuong', ''],
    [20, 'Bầu trời mùa thu', 89, null, 'nhanhoa', 'Trả bài viết đoạn văn tưởng tượng', 'tuongtuong', 'Đọc mở rộng'],
    [21, 'Làm thỏ con bằng giấy', 93, 'Tính từ', 'tinhtu', 'Tìm hiểu cách viết hướng dẫn thực hiện một công việc', 'huongdan', ''],
    [22, 'Bức tường có nhiều phép lạ', 97, null, 'tinhtu', 'Viết hướng dẫn thực hiện một công việc', 'huongdan', 'Nói và nghe: Kể chuyện Nhà phát minh và bà cụ'],
    [23, 'Bét-tô-ven và bản xô-nát Ánh trăng', 101, 'Luyện tập về tính từ', 'tinhtu', 'Tìm hiểu cách viết đơn', 'don', ''],
    [24, 'Người tìm đường lên các vì sao', 105, null, 'tinhtu', 'Viết đơn', 'don', 'Đọc mở rộng'],
    [25, 'Bay cùng ước mơ', 109, 'Luyện tập về tính từ', 'tinhtu', 'Tìm hiểu cách viết bài văn miêu tả con vật', 'tacovat', ''],
    [26, 'Con trai người làm vườn', 114, null, 'tinhtu', 'Quan sát con vật', 'tacovat', 'Nói và nghe: Ước mơ của em'],
    [27, 'Nếu em có một khu vườn', 118, 'Dấu gạch ngang', 'gachngang', 'Luyện viết đoạn văn miêu tả con vật', 'tacovat', ''],
    [28, 'Bốn mùa mơ ước', 122, null, 'gachngang', 'Lập dàn ý cho bài văn miêu tả con vật', 'tacovat', 'Đọc mở rộng'],
    [29, 'Ở Vương quốc Tương Lai', 125, 'Luyện tập về dấu gạch ngang', 'gachngang', 'Viết bài văn miêu tả con vật', 'tacovat', ''],
    [30, 'Cánh chim nhỏ', 129, null, 'gachngang', 'Trả bài văn miêu tả con vật', 'tacovat', 'Nói và nghe: Kể chuyện Đôi cánh của ngựa trắng'],
    [31, 'Nếu chúng mình có phép lạ', 132, 'Luyện tập về danh từ, động từ, tính từ', 'tonghop', 'Tìm hiểu cách viết thư', 'thu', ''],
    [32, 'Anh Ba', 135, null, 'tonghop', 'Viết thư', 'thu', 'Đọc mở rộng'],
  ];
  const T2 = [
    [1, 'Hải Thượng Lãn Ông', 8, 'Câu', 'cau', 'Tìm hiểu cách viết đoạn văn nêu tình cảm, cảm xúc', 'camxuc', ''],
    [2, 'Vệt phấn trên mặt bàn', 12, null, 'cau', 'Tìm ý cho đoạn văn nêu tình cảm, cảm xúc về một người gần gũi, thân thiết', 'camxuc', 'Nói và nghe: Giúp bạn'],
    [3, 'Ông Bụt đã đến', 16, 'Hai thành phần chính của câu', 'cau', 'Viết đoạn văn nêu tình cảm, cảm xúc về một người gần gũi, thân thiết', 'camxuc', ''],
    [4, 'Quả ngọt cuối mùa', 20, null, 'cau', 'Tìm ý cho đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong văn học', 'camxuc', 'Đọc mở rộng'],
    [5, 'Tờ báo tường của tôi', 24, 'Luyện tập về chủ ngữ', 'cau', 'Viết đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong văn học', 'camxuc', ''],
    [6, 'Tiếng ru', 28, null, 'cau', 'Trả bài viết đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong văn học', 'camxuc', 'Nói và nghe: Kể chuyện Bài học quý'],
    [7, 'Con muốn làm một cái cây', 31, 'Luyện tập về vị ngữ', 'cau', 'Tìm hiểu cách viết hướng dẫn sử dụng một sản phẩm', 'huongdan', ''],
    [8, 'Trên khóm tre đầu ngõ', 35, null, 'cau', 'Viết hướng dẫn sử dụng một sản phẩm', 'huongdan', 'Đọc mở rộng'],
    [9, 'Sự tích con Rồng cháu Tiên', 40, 'Luyện tập về hai thành phần chính của câu', 'cau', 'Lập dàn ý cho bài văn kể lại một câu chuyện', 'kechuyen', ''],
    [10, 'Cảm xúc Trường Sa', 44, null, 'cau', 'Viết bài văn kể lại một câu chuyện', 'kechuyen', 'Nói và nghe: Những tấm gương sáng'],
    [11, 'Sáng tháng Năm', 48, 'Trạng ngữ', 'trangngu', 'Trả bài văn kể lại một câu chuyện', 'kechuyen', ''],
    [12, 'Chàng trai làng Phù Ủng', 51, null, 'trangngu', 'Viết đoạn văn nêu ý kiến', 'ykien', 'Đọc mở rộng'],
    [13, 'Vườn của ông tôi', 55, 'Trạng ngữ chỉ thời gian, nơi chốn', 'trangngu', 'Trả bài viết đoạn văn nêu ý kiến', 'ykien', ''],
    [14, 'Trong lời mẹ hát', 59, null, 'trangngu', 'Lập dàn ý cho bài văn thuật lại một sự việc', 'thuatlai', 'Nói và nghe: Truyền thống Uống nước nhớ nguồn'],
    [15, 'Người thầy đầu tiên của bố tôi', 63, 'Trạng ngữ chỉ nguyên nhân, mục đích', 'trangngu', 'Viết bài văn thuật lại một sự việc', 'thuatlai', ''],
    [16, 'Ngựa biên phòng', 67, null, 'trangngu', 'Trả bài văn thuật lại một sự việc', 'thuatlai', 'Đọc mở rộng'],
    [17, 'Cây đa quê hương', 80, 'Trạng ngữ chỉ phương tiện', 'trangngu', 'Tìm hiểu cách viết bài văn miêu tả cây cối', 'tacaycoi', ''],
    [18, 'Bước mùa xuân', 85, null, 'trangngu', 'Tìm hiểu cách viết bài văn miêu tả cây cối (tiếp theo)', 'tacaycoi', 'Nói và nghe: Những miền quê yêu dấu'],
    [19, 'Đi hội chùa Hương', 89, 'Dấu ngoặc kép', 'ngoackep', 'Quan sát cây cối', 'tacaycoi', ''],
    [20, 'Chiều ngoại ô', 93, null, 'ngoackep', 'Luyện viết đoạn văn miêu tả cây cối', 'tacaycoi', 'Đọc mở rộng'],
    [21, 'Những cánh buồm', 98, 'Dấu ngoặc đơn', 'ngoacdon', 'Luyện viết mở bài, kết bài cho bài văn miêu tả cây cối', 'tacaycoi', ''],
    [22, 'Cái cầu', 102, null, 'ngoacdon', 'Lập dàn ý cho bài văn miêu tả cây cối', 'tacaycoi', 'Nói và nghe: Kể chuyện Về quê ngoại'],
    [23, 'Đường đi Sa Pa', 106, 'Luyện tập viết tên cơ quan, tổ chức', 'tenCQ', 'Viết bài văn miêu tả cây cối', 'tacaycoi', ''],
    [24, 'Quê ngoại', null, null, 'tenCQ', 'Trả bài văn miêu tả cây cối', 'tacaycoi', 'Đọc mở rộng'],
    [25, 'Khu bảo tồn động vật hoang dã Ngô-rông-gô-rô', 113, 'Lựa chọn từ ngữ', 'luachon', 'Viết đoạn văn tưởng tượng', 'tuongtuong', ''],
    [26, 'Ngôi nhà của yêu thương', 117, null, 'luachon', 'Trả bài viết đoạn văn tưởng tượng', 'tuongtuong', 'Nói và nghe: Chung tay bảo vệ động vật'],
    [27, 'Băng tan', 120, 'Luyện tập lựa chọn từ ngữ', 'luachon', 'Viết đoạn văn tưởng tượng', 'tuongtuong', ''],
    [28, 'Chuyến du lịch thú vị', 123, null, 'luachon', 'Hướng dẫn cách viết thư', 'thu', 'Đọc mở rộng'],
    [29, 'Lễ hội ở Nhật Bản', 127, 'Luyện tập về dấu câu', 'daucau', 'Viết thư', 'thu', ''],
    [30, 'Ngày hội', 131, null, 'daucau', 'Viết giấy mời', 'giaymoi', 'Nói và nghe: Cuộc sống xanh'],
  ];
  const L = [];
  function push(tap, row) {
    const [n, doc, trang, ltvc, kt, vietTen, viet, them] = row; const half = tap === 1 ? 16 : 16; const cd = tap === 1 ? Math.ceil(n / 8) : 4 + (n <= 8 ? 1 : n <= 16 ? 2 : n <= 24 ? 3 : 4);
    L.push({ id: `V${tap}-${n}`, tap, n, cd, doc, trang, ltvc, kt, vietTen, viet, them, tuan: (tap === 1 ? 0 : 18) + Math.ceil(n / 2) + (n > half ? 1 : 0) });
  }
  function onTap(tap, kind, tuan, ten, kts, cd) { L.push({ id: `V${tap}-${kind}`, tap, n: null, on: true, cd, doc: ten, kts, viet: null, tuan }); }
  T1.slice(0, 16).forEach(r => push(1, r)); onTap(1, 'GK', 9, 'Ôn tập và đánh giá giữa học kì I', ['danhtu', 'dtchung', 'tenCQ', 'dongtu', 'tudien'], 2);
  T1.slice(16).forEach(r => push(1, r)); onTap(1, 'CK', 18, 'Ôn tập và đánh giá cuối học kì I', ['nhanhoa', 'tinhtu', 'gachngang', 'tonghop'], 4);
  T2.slice(0, 16).forEach(r => push(2, r)); onTap(2, 'GK', 27, 'Ôn tập và đánh giá giữa học kì II', ['cau', 'trangngu'], 6);
  T2.slice(16).forEach(r => push(2, r)); onTap(2, 'CK', 35, 'Ôn tập và đánh giá cuối năm học', ['tonghop', 'cau', 'trangngu', 'ngoackep', 'ngoacdon', 'luachon', 'daucau'], 8);

  /* ---------- 5. Đọc hiểu: chiến lược dùng chung cho mọi bài đọc ---------- */
  const DOC = {
    b: ['Lần 1 — BA MẸ ĐỌC MẪU (hoặc con nghe), con dò theo bằng ngón tay.', 'Lần 2 — CON ĐỌC TO từng đoạn. Từ nào khó, khoanh bút chì, đọc lại 3 lần.', 'Lần 3 — Đọc thầm, trả lời 3 câu hỏi vàng bên dưới.', 'Làm câu hỏi trong SGK: đọc câu hỏi → tìm đoạn chứa câu trả lời → gạch chân → trả lời thành câu đầy đủ.'],
    vang: ['Bài đọc nói về AI (hoặc cái gì)?', 'Chuyện gì xảy ra / Tác giả tả điều gì?', 'Con thích chi tiết nào nhất? Vì sao?'],
  };

  function genLesson(l, k) {
    const out = []; const { shuffle, fromBank, mc } = W.GV.LIB;
    const kts = l.kts || [l.kt];
    const pool = []; kts.forEach(key => (KT[key] ? KT[key].bank : []).forEach(b => pool.push(b)));
    shuffle(pool).slice(0, Math.max(2, k - 1)).forEach(b => out.push(fromBank(b)));
    if (l.viet) { const v = VIET[l.viet]; out.push(mc(`Bài viết "${v.ten}" — phần MỞ ĐẦU cần làm gì?`, v.dan[0].replace(/^[^:]*:\s*/, ''), shuffle(Object.values(VIET).filter(x => x !== v).map(x => x.dan[0].replace(/^[^:]*:\s*/, ''))), { hint: 'Xem lại dàn ý của dạng bài này.', exp: v.dan[0] })); }
    else out.push(fromBank(W.GV.LIB.pick(VIET_BANK)));
    return out.slice(0, k);
  }
  W.GV = Object.assign(W.GV || {}, { TV: { CD, L, KT, VIET, DOC, gen: genLesson } });
})(window);
