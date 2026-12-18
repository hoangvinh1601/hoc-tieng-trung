'use strict';
/* The 54 ethnic groups of Vietnam (draft, "Bản thử": needs a reviewer before it counts as checked).
   Sources: names, other names and provinces from the government list "Danh sách các dân tộc Việt Nam" (chinhphu.vn; province names
   are the old ones used there); population from the 2019 census and language family as given in Wikipedia, "Demographics of Vietnam"
   (CC BY-SA). Rows: name|other names|provinces|language family|population 2019.
   Other names that are pejorative (Mọi, Mán, Mèo, Mẹo, Tàu, Khách, Hời) are left out on purpose. */
const DT_SRC = [['Danh sách các dân tộc Việt Nam, Cổng thông tin Chính phủ', 'https://chinhphu.vn'], ['Wikipedia: Demographics of Vietnam (Tổng điều tra 2019), CC BY-SA', 'https://en.wikipedia.org/wiki/Demographics_of_Vietnam']];
const DT_BAD = /^(Mọi|Mán|Mèo|Mẹo|Tàu|Khách|Hời)\b/;
const DTOC = `
Kinh|Việt|Cả nước|Việt-Mường|82085826
Tày|Thổ|Hà Giang, Tuyên Quang, Lào Cai, Yên Bái, Cao Bằng, Lai Châu, Bắc Thái, Hà Bắc|Tày-Thái|1845492
Thái|Táy|Sơn La, Lai Châu, Nghệ An, Thanh Hóa, Lào Cai, Yên Bái, Hòa Bình, Lâm Đồng|Tày-Thái|1820950
Mường|Mol, Mual, Mọi|Hòa Bình, Thanh Hóa, Vĩnh Phú, Yên Bái, Sơn La, Ninh Bình|Việt-Mường|1452095
Mông|HMông, Mèo, Mẹo, Mán, Miêu Tộc|Hà Giang, Yên Bái, Lào Cai, Lai Châu, Sơn La, Cao Bằng, Lạng Sơn, Nghệ An, Thanh Hóa, Hòa Bình, Bắc Thái|H'Mông-Dao|1393547
Khơ-me|-|Hậu Giang, Vĩnh Long, Trà Vinh, Kiên Giang, Minh Hải, Tây Ninh, TP Hồ Chí Minh, Sông Bé, An Giang|Môn-Khơme|1319652
Nùng|-|Cao Bằng, Lạng Sơn, Bắc Thái, Hà Giang, Tuyên Quang, Hà Bắc, Quảng Ninh, TP Hồ Chí Minh, Lâm Đồng, Đắc Lắc, Lào Cai|Tày-Thái|1083298
Dao|Mán, Động, Trại, Dìu, Miền, Kiềm, Kìm Mùn|Hà Giang, Tuyên Quang, Lào Cai, Yên Bái, Cao Bằng, Lạng Sơn, Bắc Thái, Lai Châu, Sơn La, Vĩnh Phú, Hà Bắc, Thanh Hóa, Quảng Ninh, Hòa Bình, Hà Tây|H'Mông-Dao|891151
Hoa|Hán, Khách, Tàu|Kiên Giang, Hải Phòng, Vĩnh Long, Trà Vinh, Quảng Ninh, Đồng Nai, Hậu Giang, Minh Hải, TP Hồ Chí Minh|Hán|749466
Gia-rai|Mọi, Chơ-rai|Gia Lai, Kon Tum, Đắc Lắc|Nam Đảo|513930
Ê-đê|Đe, Mọi|Đắc Lắc, Phú Yên, Khánh Hòa|Nam Đảo|398671
Ba-na|Bơ-nâm, Roh, Kon Kde, Ala Công, Kpang Công|Kon Tum, Bình Định, Phú Yên|Môn-Khơme|286910
Xơ-đăng|Kmrâng, Hđang, Con-lan, Brila|Kon Tum, Quảng Nam-Đà Nẵng, Quảng Ngãi|Môn-Khơme|212277
Sán Chay|Mán, Cao Lan-Sán Chỉ, Hờn Bạn, Hờn Chùng, Sơn Tử|Bắc Thái, Tuyên Quang, Quảng Ninh, Hà Bắc, Lạng Sơn, Vĩnh Phú, Yên Bái|Tày-Thái|201398
Cơ-ho|-|Lâm Đồng, Ninh Thuận, Bình Thuận, Khánh Hòa|Môn-Khơme|200800
Sán Dìu|Trại, Trại Đát, Sán Dợo, Mán quần Cộc, Mán Váy Xẻ|Quảng Ninh, Hà Bắc, Hải Hưng, Bắc Thái, Vĩnh Phú, Tuyên Quang|Hán|183004
Chăm|Chiêm Thành, Chăm Pa, Hời, Chàm|Ninh Thuận, Bình Thuận, An Giang, TP Hồ Chí Minh, Bình Định, Phú Yên, Châu Đốc, Khánh Hòa|Nam Đảo|178948
Hrê|Mọi Đá Vách, Chăm-rê, Mọi Luỹ, Thạch Bích, Mọi Sơn Phòng|Quảng Ngãi, Bình Định|Môn-Khơme|149460
Ra-glai|O-rang, Glai, Rô-glai, Radlai, Mọi|Ninh Thuận, Bình Thuận, Khánh Hòa, Lâm Đồng|Nam Đảo|146613
Mnông|-|Đắc Lắc, Lâm Đồng|Môn-Khơme|127334
Xtiêng|Xa-điêng, Mọi, Tà-mun|Sông Bé, Tây Ninh, Lâm Đồng, Đắc Lắc|Môn-Khơme|100752
Bru-Vân Kiều|-|Quảng Bình, Quảng Trị|Môn-Khơme|94598
Thổ|-|Nghệ An, Thanh Hóa|Việt-Mường|91430
Khơ-mú|Xá Cốu, Pu Thênh, Tày Hạy, Việt Cang, Khá Klậu, Tềnh|Sơn La, Lai Châu, Nghệ An, Yên Bái|Môn-Khơme|90612
Cơ-tu|Ca-tu, Ca-tang, Mọi, Cao, Hạ|Quảng Nam-Đà Nẵng, Thừa Thiên-Huế|Môn-Khơme|74173
Giáy|Nhắng, Giẳng, Sa Nhân, Pầu Thỉn, Chủng Chá, Pu Nắm|Lào Cai, Hà Giang, Lai Châu|Tày-Thái|67858
Giẻ-Triêng|Giang Rẫy, Brila, Cà-tang, Mọi, Doãn|Quảng Nam-Đà Nẵng, Kon Tum|Môn-Khơme|63322
Tà-ôi|Tôi-ôi, Ta-hoi, Ta-ôih, Tà-uất|Quảng Trị, Thừa Thiên-Huế|Môn-Khơme|52356
Mạ|-|Lâm Đồng, Đồng Nai|Môn-Khơme|50322
Co|Trầu, Cùa, Mọi, Col, Cor, Khùa|Quảng Ngãi, Quảng Nam-Đà Nẵng|Môn-Khơme|40442
Chơ-ro|Châu-ro, Dơ-ro, Mọi|Đồng Nai|Môn-Khơme|29520
Xinh-mun|Puộc, Pụa, Xá|Sơn La, Lai Châu|Môn-Khơme|29503
Hà Nhì|U Ní, Xá U Ní, Hà Nhì Già|Lai Châu, Lào Cai|Tạng-Miến|25539
Chu-ru|Chơ-ru, Kru, Mọi|Lâm Đồng, Ninh Thuận, Bình Thuận|Nam Đảo|23242
Lào|Lào Bốc, Lào Nọi|Lai Châu, Sơn La|Tày-Thái|17532
Kháng|Xá Khao, Xá Đón, Xá Tú Lăng|Lai Châu, Sơn La|Môn-Khơme|16180
La Chí|Thổ Đen, Cù Tê, Xá, La ti, Mán Chí|Hà Giang|Tày-Thái|15126
Phù Lá|-|Lào Cai, Lai Châu, Sơn La, Hà Giang|Tạng-Miến|12471
La Hủ|-|Lai Châu|Tạng-Miến|12113
La Ha|Xá Khao, Xá Cha, Xá La Nga|Yên Bái, Sơn La|Tày-Thái|10157
Pà Thẻn|Pà Hưng, Mán Pa Teng, Tống|Hà Giang, Tuyên Quang|H'Mông-Dao|8248
Chứt|Xá La Vàng, Chà Củi, Tu Vang, Pa Leng|Quảng Bình|Việt-Mường|7513
Lự|Lừ, Duôn, Nhuồn|Lai Châu|Tày-Thái|6757
Lô Lô|Mùn Di, Ô Man, Lu Lọc Màn, Di, Qua La, La La, Ma Di|Hà Giang, Cao Bằng, Lào Cai|Tạng-Miến|4827
Mảng|Mảng Ư, Xá Lá Vàng, Niễng O, Xa Mãng, Xá Cang Lai|Lai Châu|Môn-Khơme|4650
Cờ Lao|-|Hà Giang|Tày-Thái|4003
Bố Y|Chủng Chá, Trung Gia, Pầu Y, Pủ Dí|Hà Giang, Lào Cai|Tày-Thái|3232
Cống|-|Lai Châu|Tạng-Miến|2729
Ngái|Sán Ngái|Quảng Ninh, TP Hồ Chí Minh, Hải Phòng|Hán|1649
Si La|Cú Đề Xừ|Lai Châu|Tạng-Miến|909
Pu Péo|Ka Bẻo, Pen Ti Lô Lô, La Quả, Mán|Hà Giang|Tày-Thái|903
Rơ-măm|-|Kon Tum|Môn-Khơme|639
Brâu|Brao|Kon Tum|Môn-Khơme|525
Ơ-đu|Tày Hạt|Nghệ An|Môn-Khơme|428`.trim().split('\n').map(r => { const [n, o, pv, fam, pop] = r.split('|');
  return { n, o: o === '-' ? [] : o.split(', ').filter(x => !DT_BAD.test(x)), pv: pv.split(', '), fam, pop: +pop }; });
// Extra notes, each with its source; shown on the village page
const DT_NOTE = {
  'Tày': ['Phần lớn trồng lúa nước, thêm ngô và khoai.', 'Lễ hội Lồng tồng sau Tết cầu mùa màng tốt.', 'Đàn tính 2–3 dây; thực hành Then được UNESCO ghi danh năm 2019.', 'Wikipedia: Tay people'],
  'Khơ-me': ['Phần lớn theo Phật giáo Nam tông.', 'Đông nhất ở Sóc Trăng, Trà Vinh và Kiên Giang (Tổng điều tra 2019).', 'Wikipedia: Khmer Krom'],
};
