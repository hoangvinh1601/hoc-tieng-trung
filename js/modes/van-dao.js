'use strict';
/* Mode "Hành trình vấn đạo": a grounded growth story. A Minh starts a new job at a Taiwanese shoe company
   and learns Chinese stage by stage. Same lessons and progress as every other mode.
   story[unitId] = [stage name, npc key, intro, index of a lesson sentence to show or null, boss text, outro] */
MODES.vd = {
  id: 'vd',
  name: 'Hành trình vấn đạo',
  pitch: 'Câu chuyện trưởng thành ở chỗ làm mới. Vượt từng chặng, mở khóa thành tựu.',
  icon: '道',
  npc: {
    mac: ['Thầy Mặc', '墨', 'a1', 'Giáo viên lớp tiếng Trung buổi tối'], mao: ['Mao Mao', '毛', 'a2', 'Bạn cùng lớp, học trước bạn một khóa'],
    lam: ['Anh Lâm', '林', 'a3', 'Đồng nghiệp người Đài Loan'], ba: ['Bà Tư', '婆', 'a4', 'Chủ tiệm tạp hóa gần công ty'],
    dong: ['Tiểu Chung', '童', 'a2', 'Bạn thực tập cùng phòng'], vuong: ['Chị Vương', '王', 'a1', 'Trưởng phòng hành chính'],
    thach: ['Chú Thạch', '石', 'a4', 'Thợ cả xưởng mẫu giày'], me: ['Chú Mễ', '米', 'a3', 'Chủ quán cơm trưa'],
    dien: ['Bác Điền', '田', 'a4', 'Tài xế xe đưa đón'], chau: ['Chị Châu', '朱', 'a1', 'Trưởng dự án, người hướng dẫn bạn'],
  },
  realm: [['Giai đoạn 1 · Làm quen', 'Nghe thanh điệu, đọc pinyin, viết nét chữ'], ['Giai đoạn 2 · Hòa nhập', 'Giao tiếp cơ bản ở công ty mới'], ['Giai đoạn 3 · Tự tin', 'Ăn uống, đi lại, hẹn lịch bằng tiếng Trung'], ['Giai đoạn 4 · Vững vàng', 'Gia đình, mua sắm, thời tiết và cuối tuần']],
  story: {
    zt: ['Bốn thanh điệu', 'mac', 'Tối thứ Hai, bạn bước vào buổi học tiếng Trung đầu tiên. Thầy Mặc viết lên bảng bốn chữ ma: “Tiếng Trung có bốn thanh. Nghe đúng thanh là bước đầu để người khác hiểu bạn.”', null, 'Bài kiểm tra cuối buổi: thầy đọc, bạn nghe và chọn đúng thanh. Bạn có 3 lượt sai.', 'Thầy Mặc gật đầu: “Tai bạn nhạy đấy.” Buổi học đầu tiên đã xong.'],
    zp: ['Ghép âm pinyin', 'mao', 'Mao Mao ngồi cạnh bạn, chỉ lên bảng: “Pinyin giống cách ghép vần tiếng Việt. Ghép phụ âm với vần là đọc được mọi chữ.”', null, 'Mao Mao đố bạn nghe một âm rồi chọn đúng pinyin. Bạn có 3 lượt sai.', 'Bạn đọc được tên mình bằng pinyin. Mao Mao giơ ngón cái.'],
    zs: ['Tám nét cơ bản', 'mac', 'Thầy Mặc phát cho mỗi người một tờ giấy ô vuông: “Mọi chữ Hán đều ghép từ vài nét cơ bản. Viết đúng thứ tự thì chữ đẹp và dễ nhớ.”', null, 'Thầy hỏi bạn nghĩa các bộ thủ. Hiểu bộ là đoán được nửa nghĩa của chữ. Bạn có 3 lượt sai.', 'Bạn đã xong giai đoạn Làm quen. Thầy Mặc nói: “Giờ bạn sẵn sàng dùng tiếng Trung ở chỗ làm rồi.”'],
    l1: ['Ngày đầu nhận việc', 'lam', 'Sáng thứ Hai, bạn nhận việc ở một công ty giày của Đài Loan. Anh Lâm ngồi bàn bên chìa tay chào. Bạn muốn tự giới thiệu bằng tiếng Trung.', 1, 'Trong buổi họp sáng, chị Châu mời bạn giới thiệu bản thân với cả phòng. Bạn có 3 lượt sai.', 'Anh Lâm vỗ vai bạn: “Nói tốt lắm, chào mừng bạn vào nhóm!”'],
    l2: ['Tiệm tạp hóa gần công ty', 'ba', 'Giờ nghỉ trưa, bạn ghé tiệm của Bà Tư mua nước. Bà đọc giá bằng tiếng Trung rất nhanh.', 0, 'Bà Tư đố bạn đếm số tiền thối lại. Bạn có 3 lượt sai.', 'Bà Tư cười: “Lần sau bà bớt giá cho.”'],
    l3: ['Lịch họp đầu tuần', 'dong', 'Tiểu Chung, bạn thực tập cùng phòng, hay quên giờ họp. Cậu nhờ bạn nhắc giờ mỗi sáng.', 0, 'Ngày bận rộn, Tiểu Chung hỏi giờ liên tục. Bạn có 3 lượt sai.', 'Cả nhóm vào họp đúng giờ. Tiểu Chung mời bạn ly trà sữa.'],
    l4: ['Phòng hành chính', 'vuong', 'Chị Vương ở phòng hành chính nhờ bạn kiểm đồ văn phòng và chuyển tài liệu.', 3, 'Chị Vương kiểm tra xem bạn đã nhớ tên đồ vật chưa. Bạn có 3 lượt sai.', 'Chị Vương giao cho bạn quản lý tủ tài liệu của nhóm.'],
    l5: ['Xưởng mẫu giày', 'thach', 'Chú Thạch ở xưởng mẫu đang xem đôi giày mẫu mới và nhíu mày. Chú cần người hỏi lại khách về màu và cỡ.', 2, 'Chú Thạch đưa từng đôi mẫu và hỏi bạn. Bạn có 3 lượt sai.', 'Đôi giày mẫu đầu tiên bạn theo dõi đã được khách duyệt.'],
    l6: ['Bữa trà sau giờ làm', 'lam', 'Tan ca, anh Lâm rủ bạn uống trà và trò chuyện như bạn bè. Bạn mới biết chút ít nên nhờ anh nói chậm.', 3, 'Anh Lâm nói nhanh dần. Theo kịp là bạn thắng. Bạn có 3 lượt sai.', 'Bạn đã xong giai đoạn Hòa nhập. Chị Châu nói sẽ cho bạn đi gặp khách cùng nhóm.'],
    l7: ['Quán cơm trưa', 'me', 'Chú Mễ mở quán cơm ngay cổng công ty, trưa nào cũng đông. Hôm nay bạn tự gọi món bằng tiếng Trung.', 0, 'Quán đông khách, chú Mễ hỏi nhanh. Bạn có 3 lượt sai.', 'Bữa trưa ngon miệng. Chú Mễ nhớ luôn món bạn thích.'],
    l8: ['Chuyến xe xuống nhà máy', 'dien', 'Bạn theo nhóm xuống nhà máy. Đường lạ, bạn phải hỏi Bác Điền, tài xế xe đưa đón.', 2, 'Bác Điền chỉ đường liên tục. Bạn có 3 lượt sai.', 'Cả nhóm đến nhà máy đúng giờ, rồi ra sân bay đón khách.'],
    l9: ['Hẹn lịch với khách', 'chau', 'Chị Châu nhờ bạn gọi điện hẹn lịch với khách hàng Đài Loan.', 0, 'Khách đổi lịch liên tục. Chốt đúng lịch là xong việc. Bạn có 3 lượt sai.', 'Lịch hẹn đã chốt. Chị Châu khen bạn đã tự tin hơn nhiều.'],
      l10: ['Kể chuyện gia đình', 'mao', 'Giờ giải lao ở lớp tối, Mao Mao cho bạn xem ảnh gia đình và hỏi nhà bạn có những ai.', 1, 'Mao Mao hỏi dồn về từng người trong nhà bạn. Bạn có 3 lượt sai.', 'Mao Mao nói lần sau muốn gặp cả nhà bạn.'],
    l11: ['Mua áo cho buổi gặp khách', 'ba', 'Tuần sau có khách Đài Loan đến thăm, bạn cần một chiếc áo sơ mi mới. Bà Tư dẫn bạn tới tiệm quần áo quen.', 0, 'Người bán chỉ bớt giá nếu bạn mặc cả trôi chảy. Bạn có 3 lượt sai.', 'Bạn mua được chiếc áo vừa ý với giá tốt, kịp cho buổi gặp khách.'],
    l12: ['Cuối tuần cùng đồng nghiệp', 'chau', 'Chị Châu rủ cả nhóm cuối tuần đi chơi. Trước tiên phải xem thời tiết và hỏi mỗi người thích làm gì.', 0, 'Mỗi người một ý, chị Châu hỏi bạn liên tục. Bạn có 3 lượt sai.', 'Cả nhóm có một cuối tuần vui. Chặng mới sẽ được thêm sau.'],
},
  w: {
    me: 'bạn', pts: 'điểm kinh nghiệm', unit: 'Chặng', boss: 'Thử thách', story: 'Câu chuyện', life: 'lượt',
    today: 'Mục tiêu hôm nay', todayDone: 'Đã xong mục tiêu hôm nay', hitGoal: 'Bạn đã đạt mục tiêu hôm nay.',
    bar: 'Tiến độ giai đoạn', enter: 'Đi tiếp', start: 'Bắt đầu hành trình',
    allDone: 'Bạn đã đi hết các chặng hiện có!', allDoneSub: 'Hãy ôn tập và luyện mỗi ngày. Chặng mới sẽ được thêm sau.', more: 'Mở rộng vốn từ tới HSK 9',
    skip0: 'Đã biết pinyin? Bỏ qua giai đoạn 1', realmUp: 'Lên giai đoạn mới!', passed: n => `Xong chặng ${n}!`,
    failTitle: 'Chưa vượt qua thử thách lần này', failText: 'Hết 3 lượt rồi. Các bài trước vẫn giữ nguyên, từ sai sẽ được nhắc ôn. Nghỉ một chút rồi thử lại nhé.',
    back: 'Về hành trình',
  },
  ob: {
    title: 'Hành trình vấn đạo',
    hello: ['chau', 'Chào bạn, mình là Châu, người hướng dẫn của bạn ở công ty. Bạn là A Minh, nhân viên mới, muốn học tiếng Trung để làm việc với đồng nghiệp Đài Loan, đúng không?'],
    note: 'Mỗi bài là một chặng ngắn 3–5 phút. Xong mỗi chặng là một cột mốc, kèm thành tựu để bạn nhìn lại. Từ đã học sẽ tự quay lại đúng lúc để bạn nhớ lâu.',
    go: 'Đúng vậy, bắt đầu thôi',
    level: ['chau', 'Bạn đã biết gì về tiếng Trung rồi?'], lvl0: 'Bắt đầu từ giai đoạn 1: thanh điệu, pinyin, nét chữ', lvl1: 'Bỏ qua giai đoạn 1, vào thẳng ngày đầu đi làm',
    goal: ['mao', 'Mỗi ngày bạn muốn học bao nhiêu bài? Đều đặn quan trọng hơn học nhiều.'],
    script: ['chau', 'Chữ Hán có hai kiểu viết. Bạn chọn một kiểu để luyện trước.'],
  },
};
