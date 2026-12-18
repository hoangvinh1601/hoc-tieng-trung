'use strict';
/* Mode "Thế giới tu tiên": the cultivation world of Vân Thư mountain (original story).
   Each mode only changes words, characters and story. Lessons and progress are shared.
   story[unitId] = [stage name, npc key, intro, index of a lesson sentence to show or null, boss text, outro] */
MODES.tt = {
  id: 'tt',
  name: 'Thế giới tu tiên',
  pitch: 'Lên núi Vân Thư, mỗi chữ Hán là một đạo phù. Vượt ải, đột phá cảnh giới.',
  icon: '仙',
  npc: {
  mac: ['Mặc lão', '墨', 'a1', 'Sư phụ giữ núi Vân Thư'], mao: ['Tiểu Mao', '毛', 'a2', 'Linh bút nhỏ, bạn đồng hành'],
  lam: ['Lâm sư huynh', '林', 'a3', 'Đệ tử người Đài Loan'], ba: ['Bà Tư', '婆', 'a4', 'Người bán hàng ở chợ núi'],
  dong: ['Tiểu Chung', '童', 'a2', 'Đạo đồng giữ tháp chuông'], vuong: ['Quản sự Vương', '王', 'a1', 'Người giữ Tàng Thư Các'],
  thach: ['Thầy Thạch', '石', 'a4', 'Thợ cả xưởng giày mây'], me: ['Chú Mễ', '米', 'a3', 'Chủ quán cơm chân núi'],
  dien: ['Bác Điền', '田', 'a4', 'Người đánh xe ngựa'], chau: ['Sư tỷ Châu', '朱', 'a1', 'Đệ tử giỏi nhất môn'],
},
  realm: [['Tầng 1 · Luyện Âm', 'Nhập môn: nghe thanh điệu, đọc pinyin, viết nét chữ'], ['Tầng 2 · Ngưng Tự', 'Giao tiếp cơ bản trong Vân Thư Môn'], ['Tầng 3 · Hành Tẩu', 'Xuống núi: ăn uống, đi lại, hẹn lịch'], ['Tầng 4 · Nhập Thế', 'Sống giữa đời: gia đình, mua sắm, thời tiết, sở thích']],
  story: {
  zt: ['Bốn Tiếng Chuông', 'mac', 'Trên đỉnh núi Vân Thư treo bốn quả chuông, mỗi quả ngân một thanh điệu. Mặc lão nói: “Ở núi này, mỗi chữ Hán là một đạo phù. Nghe chưa đúng thanh thì chưa bước được bước nào.”', null, 'Mặc lão gõ chuông bất kỳ. Nghe đúng thì cổng mở. Con có 3 mạng.', 'Bốn quả chuông cùng ngân lên. Con đã nghe được tiếng của núi.'],
  zp: ['Đá Khắc Âm', 'mao', 'Dưới tháp chuông là những phiến đá khắc âm. Tiểu Mao, cây bút lông biết nói, nhảy lên từng phiến: “Ghép phụ âm với vần là gọi được tên vạn vật đó!”', null, 'Tiểu Mao đọc một âm, con chọn đúng phiến đá. Con có 3 mạng.', 'Các phiến đá sáng lên thành một con đường. Con đã đọc được pinyin.'],
  zs: ['Tám Nét Bút', 'mac', 'Mặc lão trao cho con một cây bút lông: “Mọi chữ trên đời đều từ tám nét này mà ra. Viết sai thứ tự, chữ sẽ không có hồn.”', null, 'Mặc lão hỏi nghĩa các bộ thủ. Hiểu bộ là hiểu nửa chữ. Con có 3 mạng.', 'Cây bút trong tay con khẽ rung. Con đã qua tầng Luyện Âm và được nhận vào Vân Thư Môn.'],
  l1: ['Cổng Mây', 'lam', 'Trước cổng Vân Thư Môn, Lâm sư huynh chặn lối: muốn vào môn phải tự giới thiệu được bằng tiếng Trung. Con tên là A Minh, đến từ phương nam.', 1, 'Lâm sư huynh khoanh tay: “Giới thiệu đi. Sai 3 lần thì mai quay lại.”', 'Lâm sư huynh cười, mở cổng: “Chào mừng sư đệ A Minh!”'],
  l2: ['Chợ Núi', 'ba', 'Muốn mua giấy mực, con xuống chợ núi. Bà Tư vừa đếm tiền vừa đọc to từng con số.', 0, 'Bà Tư đố con đếm và trả giá. Con có 3 mạng.', 'Bà Tư gật gù, bán cho con xấp giấy đẹp nhất với giá hời.'],
  l3: ['Tháp Chuông Giờ', 'dong', 'Tiểu Chung giữ tháp chuông báo giờ cho cả môn. Hôm nay cậu bị cảm, nhờ con báo giờ thay.', 0, 'Tiểu Chung hỏi giờ liên tục. Báo sai 3 lần thì cả môn đi muộn!', 'Chuông giờ vang đúng lúc. Cả môn không ai đi trễ.'],
  l4: ['Tàng Thư Các', 'vuong', 'Tàng Thư Các là nơi giữ sổ sách của môn. Quản sự Vương cần người giúp gọi tên đồ vật và chuyển văn thư.', 3, 'Quản sự Vương kiểm tra trí nhớ của con. Con có 3 mạng.', 'Quản sự Vương giao cho con chìa khóa một kệ sách.'],
  l5: ['Xưởng Giày Mây', 'thach', 'Vân Thư Môn nổi tiếng với giày mây, đôi giày giúp đệ tử đi trên mây. Thầy Thạch đang kiểm tra giày mẫu và nhíu mày.', 2, 'Thầy Thạch đưa ra từng đôi mẫu và hỏi con. Con có 3 mạng.', 'Thầy Thạch gật đầu: đôi giày mẫu đầu tiên của con đã đạt.'],
  l6: ['Bàn Trà Đêm', 'lam', 'Tối đó Lâm sư huynh rủ con uống trà, nói chuyện như bạn bè. Con chỉ biết chút ít, nên phải nhờ huynh nói chậm.', 3, 'Lâm sư huynh nói nhanh dần. Theo kịp thì qua ải. Con có 3 mạng.', 'Con đã qua tầng Ngưng Tự. Mặc lão cho phép con xuống núi.'],
  l7: ['Quán Cơm Chân Núi', 'me', 'Vừa xuống núi đã đói bụng. Chú Mễ đứng trước quán, mời khách vào.', 0, 'Quán đông khách, chú Mễ hỏi nhanh. Con có 3 mạng.', 'Bữa cơm no nê. Chú Mễ dặn lần sau rủ cả sư huynh đến.'],
  l8: ['Ngã Ba Sương Mù', 'dien', 'Sương mù phủ kín ngã ba. Bác Điền đánh xe ngang qua, con phải hỏi đường.', 2, 'Sương dày hơn, bác Điền chỉ đường liên tục. Con có 3 mạng.', 'Sương tan. Con tìm được đường về xưởng và sân bay của thị trấn.'],
  l9: ['Truyền Âm Phù', 'chau', 'Sư tỷ Châu gửi truyền âm phù từ trên núi xuống, hẹn con một buổi luyện chung.', 0, 'Sư tỷ Châu đổi lịch liên tục. Hẹn đúng thì qua ải. Con có 3 mạng.', 'Buổi hẹn đã chốt. Con đã đi vững ở chân núi, sẵn sàng nhập thế.'],
    l10: ['Thư Nhà', 'mao', 'Một con hạc giấy bay lên núi, mang thư nhà của con. Tiểu Mao tò mò muốn biết nhà con có những ai, đòi con kể bằng tiếng Trung.', 1, 'Tiểu Mao hỏi dồn về từng người trong nhà. Con có 3 mạng.', 'Tiểu Mao gấp lại hạc giấy, gửi lời chào cả nhà con bằng tiếng Trung.'],
    l11: ['Hội Chợ Pháp Bảo', 'ba', 'Mỗi năm chân núi mở hội chợ pháp bảo. Bà Tư bày bán áo choàng mây đủ màu, giá thì không rẻ chút nào.', 0, 'Bà Tư chỉ chịu bớt giá nếu con mặc cả trôi chảy. Con có 3 mạng.', 'Con mua được chiếc áo choàng mây với giá hời. Bà Tư cười: “Lần sau nhớ ghé nữa.”'],
    l12: ['Đỉnh Gió Bốn Mùa', 'chau', 'Trên Đỉnh Gió, trời đổi liên tục: lúc nắng, lúc mưa, lúc rét. Sư tỷ Châu rủ con luyện công và kể chuyện ngày nghỉ.', 0, 'Sư tỷ Châu gọi gió đổi mùa liên tục, hỏi con thời tiết và sở thích. Con có 3 mạng.', 'Gió lặng. Sư tỷ Châu hẹn con cuối tuần cùng xuống núi xem hội. Ải mới sẽ mở thêm sau.'],
},
  // cultivation ladder (js/core/cultivate.js): realms by lessons done, breakthrough exam, word mastery, mistakes
  // stages 16+ from data/stages.js: [intro, sentence, boss text, outro]
  gtx: (N, place, k, h) => [`${N} đứng chờ ở ${place}: “Nơi này giữ ${k} đạo phù của HSK ${h}. Thu hết chúng thì đường lên núi mở tiếp.”`, null, `${N} thử con bằng chính những đạo phù vừa học. Con có 3 mạng.`, `${N} gật đầu. ${place} sáng lên sau lưng con.`],
  cg: {
    title: 'Cảnh giới', realms: ['Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần', 'Luyện Hư', 'Hợp Thể', 'Đại Thừa', 'Độ Kiếp',
      'Chân Tiên', 'Huyền Tiên', 'Kim Tiên', 'Thái Ất', 'Đại La', 'Tiên Vương', 'Tiên Đế'],
    worlds: [[0, 'Nhân giới'], [9, 'Tiên giới']],
    sub: ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ'], peak: 'Đỉnh phong', exam: 'Thi đột phá', bottle: 'Đã tới bình cảnh',
    up: r => r === 'Chân Tiên' ? 'Độ kiếp thành công! Bạn đã phi thăng lên Tiên giới, bước vào Chân Tiên.' : `Đột phá thành công! Bước vào ${r}.`, fail: 'Đột phá thất bại',
    ladder: ['Chưa luyện', 'Nhập môn', 'Sơ khuy', 'Tiểu thành', 'Đại thành', 'Viên mãn', 'Xuất thần nhập hóa'],
    wrong: 'Luyện sai công pháp', mad: 'Tẩu hỏa nhập ma', fight: 'Đấu tâm ma', boost: 'Tăng cường luyện', foe: 'tâm ma',
    win: 'Tâm ma tan biến. Các từ này đã trở lại bình thường.', lose: 'Tâm ma còn đó',
  },
  w: {
    me: 'con', pts: 'linh lực', unit: 'Ải', boss: 'Thủ ải', story: 'Truyện', life: 'mạng',
    today: 'Tu luyện hôm nay', todayDone: 'Đã tu luyện đủ hôm nay', hitGoal: 'Bạn đã đạt mục tiêu tu luyện hôm nay.',
    bar: 'Tiến độ tầng', enter: 'Vào ải', start: 'Bắt đầu hành trình',
    allDone: 'Bạn đã qua mọi ải hiện có!', allDoneSub: 'Hãy ôn tập và luyện mỗi ngày. Ải mới sẽ được thêm sau.', more: 'Tàng Kinh Các: kho từ tới HSK 9',
    skip0: 'Đã biết pinyin? Bỏ qua tầng 1', realmUp: 'Lên tầng mới!', passed: n => `Qua ải ${n}!`,
    failTitle: 'Chưa qua ải lần này', failText: 'Hết 3 mạng rồi. Các bài trước vẫn giữ nguyên, từ sai sẽ được nhắc ôn. Nghỉ một chút rồi quay lại thử nhé.',
    back: 'Về bản đồ',
  },
  ob: {
    title: 'Núi Vân Thư',
    hello: ['mac', 'Ở ngọn núi này, mỗi chữ Hán là một đạo phù. Ai đọc đúng âm, viết đúng nét thì chữ ấy thuộc về người đó. Con là A Minh, từ phương nam tìm lên núi học chữ, phải không?'],
    note: 'Mỗi bài là một ải ngắn 3–5 phút. Học càng nhiều bài, cảnh giới càng cao; tới bình cảnh thì thi đột phá. Từ đã học sẽ tự quay lại đúng lúc để con nhớ lâu.',
    go: 'Vâng, con muốn học',
    level: ['mac', 'Con đã biết gì về tiếng Trung rồi?'], lvl0: 'Bắt đầu từ tầng 1: thanh điệu, pinyin, nét chữ', lvl1: 'Bỏ qua cảnh giới 1, vào thẳng Vân Thư Môn',
    goal: ['mao', 'Mỗi ngày mình tu luyện bao nhiêu bài đây? Đều đặn quan trọng hơn nhiều.'],
    script: ['mac', 'Chữ có hai lối viết. Con chọn một lối để luyện trước.'],
  },
};
