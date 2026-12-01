/* Gốc Vững 4 — HƯỚNG DẪN TỪNG BÀI TẬP TIẾNG VIỆT 4 (SGK, bộ Kết nối tri thức).
   Không chép bài đọc: con đọc trong SGK giấy. Ở đây chỉ có trang, số câu, gợi ý 4 bậc và đáp án tham khảo. */
(function (W) {
  'use strict';
  const BT = {};
  function add(lesson, src, trang, phan, list) {
    BT[lesson] = BT[lesson] || {}; BT[lesson].sgk = BT[lesson].sgk || []; BT[lesson].vbt = BT[lesson].vbt || [];
    list.forEach(e => { e.trang = trang; e.phan = phan; e.id = `${lesson}|${src}|${trang}|${phan}|${e.so}`; BT[lesson][src].push(e); });
  }
  const ABCD = ['A', 'B', 'C', 'D'];
  const TRA_LOI = 'Trả lời thành câu đầy đủ, dùng lại từ ngữ trong câu hỏi, cuối câu có dấu chấm.';
  const NHOM = ['Từ chỉ người', 'Từ chỉ vật', 'Từ chỉ hiện tượng tự nhiên', 'Từ chỉ thời gian'];

  /* ===================== BÀI 1. ĐIỀU KÌ DIỆU ===================== */
  add('V1-1', 'sgk', 9, 'Đọc', [
    { so: 1, cue: 'Chi tiết cho thấy "mỗi đứa mình một khác"', dang: 'Đọc hiểu — tìm chi tiết', nen: ['v3_doc'],
      nhac: ['Câu trả lời nằm trong 2 khổ thơ đầu.'],
      buoc: ['Đọc lại khổ 1 và khổ 2.', 'Gạch chân những dòng nói các bạn KHÁC nhau thế nào (giọng hát, tính nết, sở thích).', TRA_LOI],
      soat: ['Con đã nêu được chi tiết về giọng hát.', 'Con đã nêu được các bạn khác nhau về tính nết, sở thích.', 'Câu trả lời viết thành câu, có dấu chấm.'],
      mau: 'Gợi ý: Các bạn cùng hát nhưng không giọng nào giống nhau; có bạn thích đứng đầu, có bạn hay giận dỗi, có bạn thích thay đổi, có bạn nhiều ước mơ.' },
    { so: 2, cue: 'Bạn nhỏ lo lắng điều gì?', dang: 'Đọc hiểu', nen: ['v3_doc'],
      nhac: ['Tìm dòng thơ có dấu chấm hỏi trong khổ 2.'],
      buoc: ['Đọc khổ thơ có chữ "nghĩ vu vơ".', 'Bạn nhỏ sợ điều gì sẽ xảy ra vì mọi người khác nhau?', TRA_LOI],
      soat: ['Câu trả lời nêu được nỗi lo "có cách xa nhau không".', 'Viết thành câu đầy đủ.'],
      mau: 'Gợi ý: Bạn nhỏ lo rằng vì mỗi người một vẻ, khác nhau nhiều quá thì các bạn có thể sẽ xa cách nhau.' },
    { so: 3, cue: 'Bạn nhỏ phát hiện điều gì khi ngắm vườn hoa của mẹ?', dang: 'Đọc hiểu', nen: ['v3_doc', 'v3_sosanh'],
      nhac: ['Tìm khổ thơ có "vườn hoa của mẹ" và chữ "Cũng giống như chúng mình".'],
      buoc: ['Vườn hoa có nhiều màu sắc khác nhau — các bông hoa thế nào?', 'Bạn nhỏ so sánh vườn hoa với ai?', TRA_LOI],
      soat: ['Nêu được: mỗi bông hoa một màu nhưng bông nào cũng đẹp.', 'Nêu được: giống như các bạn, ai cũng đáng mến.'],
      mau: 'Gợi ý: Vườn hoa lung linh nhiều màu sắc, mỗi bông một vẻ nhưng bông nào cũng tươi xinh; cũng như các bạn, mỗi người một khác nhưng ai cũng đáng mến.' },
    { so: 4, cue: 'Hình ảnh dàn đồng ca thể hiện điều gì? (chọn A–D)', dang: 'Trắc nghiệm đọc hiểu', nen: ['v3_doc'],
      nhac: ['Đọc 2 dòng cuối: "giọng hoà quyện" → các giọng khác nhau hợp lại làm một.'],
      buoc: ['Đọc từng phương án.', 'Chọn phương án nói về sự HOÀ HỢP, GẮN KẾT của mọi người.'],
      kt: [{ h: 'Câu 4', a: 'B', opts: ABCD }],
      mau: 'Đáp án B: Một tập thể thống nhất.' },
    { so: 5, cue: 'Bài thơ muốn nói đến điều kì diệu gì?', dang: 'Đọc hiểu — nêu ý kiến', nen: ['v3_doc'],
      nhac: ['Điều kì diệu: mỗi người một vẻ nhưng khi hoà hợp lại thì tạo nên điều tuyệt đẹp.', 'Phần sau: liên hệ lớp mình (mỗi bạn một tài).'],
      buoc: ['Nói ý chính của bài thơ trong 1 câu.', 'Kể 1–2 bạn trong lớp có điểm riêng (hát hay, vẽ đẹp, giỏi toán…).', 'Nói: khi cùng làm một việc, lớp mình thế nào?'],
      soat: ['Con nêu được điều kì diệu.', 'Con kể được ví dụ về các bạn trong lớp.'],
      mau: 'Gợi ý: Điều kì diệu là mỗi người một vẻ, không ai giống ai, nhưng khi đoàn kết lại thì tạo nên một tập thể đẹp. Ở lớp em, bạn Lan hát hay, bạn Minh vẽ giỏi…, khi cùng làm báo tường thì lớp em có tờ báo rất đẹp.' },
  ]);
  add('V1-1', 'sgk', 9, 'Luyện từ và câu', [
    { so: 1, cue: 'Xếp các từ in đậm vào nhóm thích hợp', dang: 'Phân loại danh từ', nen: ['v2_tuloai'],
      nhac: ['4 nhóm: người – vật – hiện tượng tự nhiên – thời gian.', 'Hiện tượng tự nhiên: nắng, mưa, gió…; thời gian: mùa, ngày, năm…'],
      buoc: ['Chép các từ in đậm ra nháp.', 'Hỏi từng từ: Là AI? Là CÁI GÌ? Là HIỆN TƯỢNG trời đất? Là KHI NÀO?', 'Xếp vào 4 cột.'],
      kt: [{ h: 'học sinh', a: NHOM[0], opts: NHOM }, { h: 'lá', a: NHOM[1], opts: NHOM }, { h: 'gió', a: NHOM[2], opts: NHOM }, { h: 'năm học', a: NHOM[3], opts: NHOM }, { h: 'ghế', a: NHOM[1], opts: NHOM }, { h: 'hè', a: NHOM[3], opts: NHOM }],
      mau: 'Từ chỉ người: học sinh, bố, mẹ, thầy giáo, cô giáo, bạn bè.\nTừ chỉ vật: lá, bàn, ghế.\nTừ chỉ hiện tượng tự nhiên: nắng, gió.\nTừ chỉ thời gian: hè, thu, hôm nay, năm học.', sinh: 'danhtu' },
    { so: 2, cue: 'Trò chơi: Đường đua kì thú', dang: 'Trò chơi tìm danh từ', nen: ['v2_tuloai'],
      nhac: ['Chơi với ba mẹ: đến ô nào nói 2 từ thuộc nhóm đó.'],
      buoc: ['Tung xúc xắc, đi số ô.', 'Nói 2 danh từ của ô đó, không trùng từ đã nói.'],
      soat: ['Con nói được 2 từ chỉ người.', 'Con nói được 2 từ chỉ vật.', 'Con nói được 2 từ chỉ hiện tượng tự nhiên.', 'Con nói được 2 từ chỉ thời gian.'],
      mau: 'Ví dụ: người — bác sĩ, công nhân; vật — cặp sách, quạt; hiện tượng tự nhiên — mưa, sấm; thời gian — buổi sáng, tháng Năm.' },
  ]);
  add('V1-1', 'sgk', 10, 'Luyện từ và câu', [
    { so: 3, cue: 'Tìm danh từ chỉ người, vật trong lớp học', dang: 'Tìm danh từ', nen: ['v2_tuloai'],
      nhac: ['Nhìn quanh lớp: có những ai? có những đồ vật gì?'],
      buoc: ['Viết 2 cột: người | vật.', 'Mỗi cột viết ít nhất 4 từ.'],
      soat: ['Có ít nhất 3 từ chỉ người.', 'Có ít nhất 4 từ chỉ vật.'],
      mau: 'Người: cô giáo, học sinh, lớp trưởng, bạn bè.\nVật: bảng, bàn, ghế, phấn, quạt, cửa sổ, sách vở.', sinh: 'danhtu' },
    { so: 4, cue: 'Đặt 3 câu, mỗi câu chứa 1 – 2 danh từ', dang: 'Đặt câu', nen: ['v2_kieucau', 'v2_hoa'],
      nhac: ['Câu: viết hoa chữ đầu, cuối câu có dấu chấm.'],
      buoc: ['Chọn danh từ ở bài 3.', 'Đặt câu kiểu Ai làm gì? hoặc Cái gì thế nào?', 'Gạch chân danh từ trong câu.'],
      soat: ['Con viết đủ 3 câu.', 'Mỗi câu có 1–2 danh từ đã gạch chân.', 'Viết hoa đầu câu, có dấu chấm cuối câu.'],
      mau: 'Ví dụ: Cô giáo đang viết bài lên bảng. Chiếc quạt quay vù vù. Lớp trưởng phát vở cho các bạn.' },
  ]);
  add('V1-1', 'sgk', 10, 'Viết', [
    { so: 1, cue: 'Đọc 2 đoạn văn: hình thức, ý chính, câu nêu ý chính', dang: 'Tìm hiểu đoạn văn', nen: ['v3_doanvan'],
      nhac: ['Đoạn văn: chữ đầu lùi vào, viết liền, nói một ý.', 'Câu nêu ý chính (câu chủ đề) thường ở ĐẦU hoặc CUỐI đoạn.'],
      buoc: ['a) Nhìn chữ đầu mỗi đoạn có lùi vào không?', 'b) Mỗi đoạn kể/tả về việc gì?', 'c) Câu nào "tóm" được cả đoạn? Nằm ở đầu hay cuối?'],
      kt: [{ h: 'Đoạn 1: câu nêu ý chính nằm ở', a: 'Đầu đoạn', opts: ['Đầu đoạn', 'Giữa đoạn', 'Cuối đoạn'] }, { h: 'Đoạn 2: câu nêu ý chính nằm ở', a: 'Cuối đoạn', opts: ['Đầu đoạn', 'Giữa đoạn', 'Cuối đoạn'] }],
      mau: 'a) Mỗi đoạn viết liền, chữ đầu lùi vào đầu dòng.\nb) Đoạn 1: mọi người chuẩn bị cho cuộc khiêu vũ. Đoạn 2: các con vật diệt sâu bọ, giữ gìn hoa lá.\nc) Đoạn 1: câu đầu "Mọi người bắt tay vào việc chuẩn bị cho cuộc khiêu vũ." Đoạn 2: câu cuối "Tất cả đều lo diệt trừ sâu bọ để giữ gìn hoa lá."' },
  ]);
  add('V1-1', 'sgk', 11, 'Viết', [
    { so: 2, cue: 'Chọn câu chủ đề cho từng đoạn và vị trí đặt', dang: 'Câu chủ đề', nen: ['v3_doanvan'],
      nhac: ['Đọc đoạn, hỏi: đoạn này nói về việc gì? Câu a hay câu b nói đúng việc đó?'],
      buoc: ['Đoạn 1 kể mọi người trong nhà làm việc ngày Tết.', 'Đoạn 2 kể các loài chim xây tổ.', 'Câu có "Cứ thế…" thường đặt CUỐI đoạn để tóm lại.'],
      kt: [{ h: 'Câu a hợp với', a: 'Đoạn 2', opts: ['Đoạn 1', 'Đoạn 2'] }, { h: 'Câu a đặt ở', a: 'Đầu đoạn', opts: ['Đầu đoạn', 'Cuối đoạn'] }, { h: 'Câu b đặt ở', a: 'Cuối đoạn', opts: ['Đầu đoạn', 'Cuối đoạn'] }],
      mau: 'Câu a là câu chủ đề của Đoạn 2, đặt ở đầu đoạn.\nCâu b là câu chủ đề của Đoạn 1, đặt ở cuối đoạn.' },
    { so: 3, cue: 'Viết câu chủ đề khác cho 1 trong 2 đoạn văn', dang: 'Viết câu chủ đề', nen: ['v3_doanvan'],
      nhac: ['Câu chủ đề nói ý chính bằng lời của con.'],
      buoc: ['Chọn 1 đoạn.', 'Viết 1 câu nói gọn ý chính của đoạn đó.'],
      soat: ['Câu của con nói đúng ý chính của đoạn.', 'Viết hoa đầu câu, có dấu chấm.'],
      mau: 'Ví dụ cho Đoạn 1: "Chiều Ba mươi Tết, cả nhà em ai cũng bận rộn."\nVí dụ cho Đoạn 2: "Mỗi loài chim chọn một nơi xây tổ khác nhau."' },
  ]);

  /* ===================== BÀI 2. THI NHẠC ===================== */
  add('V1-2', 'sgk', 13, 'Đọc', [
    { so: 1, cue: 'Câu chuyện có những nhân vật nào? Giống nhau ở điểm gì?', dang: 'Đọc hiểu — nhân vật', nen: ['v3_doc'],
      nhac: ['Liệt kê những ai lần lượt lên biểu diễn và ai chấm thi.'],
      buoc: ['Gạch chân tên các con vật trong bài.', 'Các nhân vật đều là học trò của ai? Đang làm gì?', TRA_LOI],
      soat: ['Con kể đủ: thầy vàng anh, ve sầu, gà trống, dế mèn, hoạ mi.', 'Con nêu được điểm giống: đều là học trò dự thi nhạc tốt nghiệp.'],
      mau: 'Gợi ý: Nhân vật: thầy giáo vàng anh, ve sầu, gà trống, dế mèn, hoạ mi. Các học trò giống nhau ở chỗ đều là học trò của thầy vàng anh, đều biểu diễn âm nhạc trong ngày thi tốt nghiệp.' },
    { so: 2, cue: 'Giới thiệu tiết mục của một nhân vật em thích', dang: 'Đọc hiểu — giới thiệu', nen: ['v3_doc'],
      nhac: ['Theo 3 ý trong SGK: tên bản nhạc và nhân vật – ngoại hình – hình ảnh bản nhạc gợi ra.'],
      buoc: ['Chọn 1 nhân vật (ví dụ ve sầu).', 'Tìm đoạn nói về nhân vật đó, gạch chân 3 ý.', 'Nói lại bằng lời của con.'],
      soat: ['Nêu tên bản nhạc và nhân vật.', 'Nêu ngoại hình nhân vật.', 'Nêu hình ảnh bản nhạc gợi ra.'],
      mau: 'Gợi ý (ve sầu): Ve sầu biểu diễn bản nhạc "Mùa hè". Ve mặc áo măng tô trong suốt, đôi mắt nâu lấp lánh. Tiếng nhạc gợi màu hoa phượng đỏ rực, nắng sáng trắng, bầu trời xanh mênh mông.' },
    { so: 3, cue: 'Vì sao thầy vàng anh vui và xúc động?', dang: 'Đọc hiểu — lí do', nen: ['v3_doc'],
      nhac: ['Đọc lời thầy nói ở cuối bài.'],
      buoc: ['Tìm câu thầy khen học trò.', 'Trả lời bắt đầu bằng "Thầy vàng anh rất vui và xúc động vì…"'],
      soat: ['Câu trả lời có chữ "vì".', 'Nêu được: học trò thành công, mỗi bạn có phong cách riêng.'],
      mau: 'Gợi ý: Thầy vàng anh rất vui và xúc động vì các học trò biểu diễn thành công, mỗi bạn tạo được phong cách độc đáo, không ai bắt chước ai.' },
    { so: 4, cue: 'Tác giả muốn nói điều gì? (chọn A–D)', dang: 'Trắc nghiệm đọc hiểu', nen: ['v3_doc'],
      nhac: ['Nhớ lời thầy: "phong cách độc đáo, không ai bắt chước ai".'],
      buoc: ['Loại các phương án chỉ nói về tiếng kêu hay việc luyện tập.', 'Chọn phương án nói về nét riêng của mỗi người.'],
      kt: [{ h: 'Câu 4', a: 'C', opts: ABCD }],
      mau: 'Đáp án C: Mỗi người hãy tạo cho mình nét đẹp riêng.' },
  ]);
  add('V1-2', 'sgk', 13, 'Luyện từ và câu (sau bài đọc)', [
    { so: 1, cue: 'Tìm danh từ trong các câu a, b, c', dang: 'Tìm danh từ', nen: ['v2_tuloai'],
      nhac: ['Danh từ chỉ người, con vật, đồ vật… Thử ghép "một/những" phía trước.'],
      buoc: ['Chép từng câu ra nháp.', 'Gạch chân từ chỉ con vật, đồ vật, bộ phận.', 'Kiểm tra: "một con gà trống", "một cái mũ"… nghe được → danh từ.'],
      kt: [{ h: 'Câu a có danh từ nào?', a: 'mũ', opts: ['đĩnh đạc', 'mũ', 'kiêu hãnh', 'đỏ chói'] }, { h: 'Câu b có danh từ nào?', a: 'áo', opts: ['khoẻ khoắn', 'trang nhã', 'áo', 'bước'] }, { h: 'Câu c có danh từ nào?', a: 'hoạ mi', opts: ['thướt tha', 'dịu dàng', 'hoạ mi', 'uyển chuyển'] }],
      mau: 'a. ve sầu, gà trống, đầu, mũ\nb. dế (dế mèn), áo\nc. tà áo dài (áo dài), hoạ mi', sinh: 'danhtu' },
    { so: 2, cue: 'Đặt 1 – 2 câu về nhân vật em thích, chỉ ra danh từ', dang: 'Đặt câu có danh từ', nen: ['v2_kieucau'],
      nhac: ['Câu nói về một nhân vật trong bài Thi nhạc.'],
      buoc: ['Chọn nhân vật.', 'Đặt câu nói nhân vật làm gì / trông thế nào.', 'Gạch chân danh từ.'],
      soat: ['Con viết 1–2 câu đúng về nhân vật.', 'Con đã gạch chân danh từ.', 'Viết hoa đầu câu, có dấu chấm.'],
      mau: 'Ví dụ: Chú gà trống đội chiếc mũ đỏ chói. (danh từ: gà trống, mũ)' },
  ]);
  add('V1-2', 'sgk', 14, 'Viết', [
    { so: 1, cue: 'Đọc đoạn văn về truyện Thi nhạc và trả lời câu hỏi', dang: 'Tìm hiểu đoạn văn nêu ý kiến', nen: ['v3_doanvan'],
      nhac: ['Đoạn nêu ý kiến: câu mở nêu cảm nhận chung → các câu giữa nêu lí do yêu thích → câu kết khẳng định lại.'],
      buoc: ['a) Người viết thuật lại, tả, hay nêu lí do yêu thích?', 'b) Câu mở đầu cho biết người viết cảm thấy thế nào về câu chuyện.', 'c) Gạch chân các lí do: con vật thành nghệ sĩ, âm thanh gợi cảnh vật, thầy vàng anh…', 'd) Câu kết: các nhân vật vẫn hiện mãi trong tâm trí.'],
      kt: [{ h: 'a) Người viết muốn nói', a: 'A', opts: ['A', 'B', 'C'] }],
      mau: 'a) A — nêu những lí do yêu thích câu chuyện Thi nhạc.\nb) Câu chuyện cuốn người viết vào một thế giới thú vị.\nc) Con vật quen thuộc hoá thành nghệ sĩ tài năng; tiếng kêu, tiếng hót gợi cảnh vật có âm thanh, màu sắc…; thầy vàng anh yêu thương, trân trọng học trò.\nd) Câu chuyện đã hết nhưng các nhân vật vẫn hiện mãi trong tâm trí người viết.' },
  ]);
  add('V1-2', 'sgk', 15, 'Viết', [
    { so: 2, cue: 'Đoạn văn về truyện Bà cháu — so sánh cách trình bày', dang: 'Tìm hiểu đoạn văn nêu ý kiến', nen: ['v3_doanvan'],
      nhac: ['So câu mở đầu hai đoạn: đều nêu cảm nhận chung về câu chuyện.', 'Cách 1: mở đầu + triển khai. Cách 2: mở đầu + triển khai + kết thúc khẳng định lại.'],
      buoc: ['a) Đọc câu mở đầu, tìm điểm giống bài 1.', 'b) Gạch chân các lí do người viết thích.', 'c) Đoạn này có câu kết khẳng định lại ý kiến không?'],
      kt: [{ h: 'c) Đoạn văn trình bày theo', a: 'Cách 1', opts: ['Cách 1', 'Cách 2'] }],
      mau: 'a) Cả hai câu mở đầu đều nêu cảm nhận chung: thích câu chuyện.\nb) Thích xứ sở thần tiên, cây đào trái vàng trái bạc, cô tiên; xúc động trước cuộc sống nghèo mà đầm ấm, tình yêu thương của bà; cái kết sum họp ấm áp.\nc) Cách 1: mở đầu nêu cảm nhận chung, triển khai nêu các lí do (không có câu kết khẳng định lại).' },
    { so: 3, cue: 'Trao đổi: lưu ý khi viết đoạn văn nêu ý kiến', dang: 'Ghi nhớ cách viết', nen: ['v3_doanvan'],
      nhac: ['Nói rõ mình thích hay không thích câu chuyện, và nêu rõ lí do.'],
      buoc: ['Cách sắp xếp ý: mở đầu → triển khai lí do → (kết thúc).', 'Mỗi lí do 1–2 câu, có ví dụ từ câu chuyện.', 'Trình bày: lùi đầu dòng, viết liền thành một đoạn.'],
      soat: ['Con nhớ: câu mở đầu nêu cảm nhận chung.', 'Con nhớ: phần giữa nêu lí do, có ví dụ.', 'Con nhớ: trình bày thành một đoạn, lùi đầu dòng.'],
      mau: 'Điều cần nhớ: viết đoạn văn nêu ý kiến về câu chuyện thì phải nói rõ em thích hay không thích, và giải thích rõ vì sao.' },
  ]);

  W.GV = Object.assign(W.GV || {}, { BT_TV: BT });
})(window);
