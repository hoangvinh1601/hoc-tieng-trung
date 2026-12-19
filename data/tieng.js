'use strict';
/* Language lessons for 3 ethnic groups (draft: not yet checked by a native speaker; every lesson says so).
   Rows: word|reading hint|Vietnamese meaning|? (a "?" marks a word not found in the sources below, kept for a reviewer to confirm).
   Tày: words, tones and numerals from Wikipedia "Tày language" (CC BY-SA 4.0), orthography and lexicon sections.
   Mông: White Hmong in the international Latin script (RPA), checked against Wikivoyage "Hmong phrasebook" (CC BY-SA).
   Khmer: script and greetings checked against Omniglot "Useful phrases in Khmer"; other words are common basic vocabulary marked "?" where unchecked. */
const TG = {
  'Tày': { lang: 'tiếng Tày', src: [['Wikipedia: Tày language (CC BY-SA 4.0)', 'https://en.wikipedia.org/wiki/T%C3%A0y_language']],
    intro: 'Chữ Tày viết bằng chữ cái La-tinh gần giống chữ Việt (31 chữ cái, có thêm f, j, z). Tiếng Tày có 6 thanh.',
    miss: 'Bài chào hỏi và đi chợ tiếng Tày chưa có, vì mình chưa tìm được nguồn mở đáng tin. Sẽ thêm khi có người nói tiếng Tày duyệt.',
    ls: [
      ['Chữ và 6 thanh điệu', 'Cùng chữ "ma", mỗi thanh là một nghĩa khác. Thanh "lương" viết bằng gạch dưới chữ (a̱).', `ma||con chó (thanh khoang, không dấu)
mà||đến (thanh pàn, dấu huyền)
mả||mộ (thanh thỏi, dấu hỏi)
má||ngâm (thanh pắc, dấu sắc)
mạ||con ngựa (thanh lộm, dấu nặng)
ma̱||mờ (thanh lương, gạch dưới)`],
      ['Số đếm 1 đến 5', 'Số một có nhiều cách nói: nâng, đeo, êt. Số hai có sloong và nhỉ.', `nâng||một
êt||một (cách khác)
sloong||hai
nhỉ||hai (cách khác)
slam||ba
slí||bốn
hả||năm`],
      ['Số đếm 6 đến 10 và số lớn', 'Ghép số: pac lình êt là một trăm lẻ một.', `hốc||sáu
chêt||bảy
pet||tám
cẩu||chín
slip||mười
pac||một trăm
xiên||một nghìn
fản||mười nghìn (một vạn)
pac lình êt||một trăm lẻ một`],
      ['Trời đất quanh bản', '', `fạ||trời
bân||trời, bầu trời
phân||mưa
phja||núi
ta̱||sông
ngườm||hang
nhả||cỏ
bjoóc||hoa
co||cây`],
      ['Nhà và người', '', `rườn||nhà
cần||người
mjề||vợ
slao||cô gái
mường||vùng, nơi chốn
tu||cửa
te||anh ấy, chị ấy, nó
tiểng||tiếng nói`],
      ['Con vật', 'Để ý: ma là con chó, mạ là con ngựa, chỉ khác thanh.', `ma||con chó
mạ||con ngựa
pja||con cá
lình||con khỉ
mi||con gấu
xao||con nhện`],
      ['Thân thể, màu và thời gian', '', `tha||mắt
mừ||tay
châư||hơi thở
đeng||màu đỏ
khao||màu trắng
nặm||nước
vằn||ngày
bươn||tháng
pi||năm`]] },
  'Mông': { lang: 'tiếng Mông', src: [['Wikivoyage: Hmong phrasebook (CC BY-SA)', 'https://en.wikivoyage.org/wiki/Hmong_phrasebook']],
    intro: 'Bài dùng chữ Mông La-tinh quốc tế (RPA) của nhóm Mông Trắng. Chữ Mông ở Việt Nam (bộ chữ năm 1961) viết khác, sẽ thêm khi có người duyệt.',
    miss: '',
    ls: [
      ['Chữ và thanh điệu', 'Chữ cái cuối âm tiết không đọc, nó cho biết thanh điệu: b là thanh cao, s là thanh thấp, không có chữ cuối là thanh ngang. Hai nguyên âm đôi như oo, ee đọc có âm mũi, gần như "ông", "eng".', `pob||quả bóng (cuối b: thanh cao)
po||lá lách (không chữ cuối: thanh ngang)
pos||cái gai (cuối s: thanh thấp)
zoo||tốt, khỏe (oo đọc gần như "ông")
ntses||con cá
nqaij||thịt`],
      ['Chào hỏi', 'Kuv là tôi, koj là bạn.', `Nyob zoo||xin chào
Ua tsaug||cảm ơn
Koj puas nyab xeeb?||bạn có khỏe không?
Yog||đúng, phải
Tsis yog||không phải
Kuv lub npe yog…||tên tôi là…
Kuv tsis nkag siab||tôi không hiểu
Sib ntsib dua||tạm biệt`],
      ['Số đếm', 'Hai mươi là nees nkaum, một trăm là ib puas.', `ib||một
ob||hai
peb||ba
plaub||bốn
tsib||năm
rau||sáu
xya||bảy
yim||tám
cuaj||chín
kaum||mười
nees nkaum||hai mươi
ib puas||một trăm
ib txhiab||một nghìn`],
      ['Gia đình', 'Các từ bài này chưa có trong nguồn đã đối chiếu, cần người nói tiếng Mông xác nhận.', `kuv||tôi
koj||bạn
niam||mẹ|?
txiv||bố|?
me nyuam||con|?
tsev neeg||gia đình|?`],
      ['Ăn uống', '', `noj tshais||ăn sáng
noj su||ăn trưa
noj hmo||ăn tối
pluas mov||bữa cơm
qaib||con gà
ntses||con cá
qe||quả trứng
nqaij||thịt
zaub||rau
dej||nước|?`],
      ['Đi chợ', '', `Tus nqi yog li cas?||giá bao nhiêu?
Kim ua luab||đắt quá
Pheej yig ua luab||trông rẻ quá
qhov no||cái này
Qhov no puas muaj luv nqi?||cái này có giảm giá không?
yuav||mua|?
muag||bán|?
nyiaj||tiền|?`],
      ['Câu giao tiếp ngắn', 'Ghép lại những câu đã học thành một lần gặp mặt.', `Nyob zoo!||xin chào!
Koj puas nyab xeeb?||bạn có khỏe không?
zoo||khỏe, tốt
Kuv lub npe yog…||tên tôi là…
Koj lub npe yog dab tsi?||tên bạn là gì?|?
Kuv tsis nkag siab||tôi không hiểu
Ua tsaug||cảm ơn
Sib ntsib dua||tạm biệt`]] },
  'Khơ-me': { lang: 'tiếng Khmer', src: [['Omniglot: Useful phrases in Khmer (đối chiếu)', 'https://www.omniglot.com/language/phrases/khmer.php']],
    intro: 'Người Khơ-me ở Nam Bộ viết chữ Khmer, cùng chữ với Campuchia. Dòng chữ La-tinh dưới mỗi từ chỉ để đọc gần đúng.',
    miss: '',
    ls: [
      ['Chữ cái đầu tiên', 'Phụ âm Khmer chia hai nhóm: nhóm đọc với âm "â" và nhóm đọc với âm "ô". Bài này có 8 phụ âm đầu.', `ក|kâ|phụ âm k (nhóm â)
ខ|khâ|phụ âm kh (nhóm â)
គ|kô|phụ âm k (nhóm ô)
ឃ|khô|phụ âm kh (nhóm ô)
ង|ngô|phụ âm ng
ច|châ|phụ âm ch (nhóm â)
ឆ|chhâ|phụ âm chh (nhóm â)
ជ|chô|phụ âm ch (nhóm ô)`],
      ['Chào hỏi', 'Ở chùa hay với người lớn tuổi, dùng ជំរាបសួរ và chắp tay chào.', `ជំរាបសួរ|chum-reap suor|xin chào (lịch sự)
សួស្ដី|suos-dei|chào (thân mật)
អ្នកសុខសប្បាយទេ?|neak sok-sabay te?|bạn có khỏe không?
អរគុណ|ar-kun|cảm ơn
សុំទោស|som tos|xin lỗi
ខ្ញុំឈ្មោះ…|khnhom chhmuoh…|tôi tên là…
អ្នកឈ្មោះអី?|neak chhmuoh ei?|bạn tên gì?
លាសិនហើយ|lea sen haey|tạm biệt`],
      ['Số đếm', 'Từ 6 đến 9 ghép với ប្រាំ (năm): năm-một là sáu, năm-hai là bảy.', `មួយ|muoy|một|?
ពីរ|pir|hai|?
បី|bei|ba|?
បួន|buon|bốn|?
ប្រាំ|pram|năm|?
ប្រាំមួយ|pram-muoy|sáu|?
ប្រាំពីរ|pram-pir|bảy|?
ប្រាំបី|pram-bei|tám|?
ប្រាំបួន|pram-buon|chín|?
ដប់|dap|mười|?`],
      ['Gia đình', '', `ម្ដាយ|mdai|mẹ|?
ឪពុក|ov-puk|bố|?
កូន|kon|con|?
ប្ដី|pdei|chồng|?
ប្រពន្ធ|pra-pon|vợ|?
បង|bong|anh, chị|?
ប្អូន|p'aun|em|?
គ្រួសារ|kruo-sar|gia đình|?`],
      ['Ăn uống', '', `បាយ|bay|cơm|?
ទឹក|tuek|nước|?
ត្រី|trei|cá|?
សាច់|sach|thịt|?
មាន់|moan|gà|?
ញ៉ាំ|nham|ăn|?
ផឹក|phoek|uống|?
ឆ្ងាញ់|chhnganh|ngon|?`],
      ['Đi chợ', '', `នេះថ្លៃប៉ុន្មាន?|nih thlay ponman?|cái này giá bao nhiêu?
ផ្សារ|phsar|chợ|?
ទិញ|tinh|mua|?
លក់|luek|bán|?
លុយ|luy|tiền|?
ថ្លៃ|thlay|đắt|?
ថោក|thaok|rẻ|?`],
      ['Câu giao tiếp ngắn', 'Ghép lại những câu đã học thành một lần gặp mặt.', `ជំរាបសួរ|chum-reap suor|xin chào
អ្នកសុខសប្បាយទេ?|neak sok-sabay te?|bạn có khỏe không?
សុខសប្បាយ|sok-sabay|khỏe|?
អ្នកឈ្មោះអី?|neak chhmuoh ei?|bạn tên gì?
ខ្ញុំឈ្មោះ…|khnhom chhmuoh…|tôi tên là…
មិនយល់ទេ|min yol te|không hiểu
ជួបគ្នាថ្ងៃក្រោយ|chuob knea thngai kraoy|hẹn gặp lại
អរគុណ|ar-kun|cảm ơn`]] }
};
Object.values(TG).forEach(g => g.ls = g.ls.map(([t, tip, rows]) => ({ t, tip, w: rows.split('\n').map(r => { const [w, y, v, q] = r.split('|'); return { w, y, v, q: !!q }; }) })));
