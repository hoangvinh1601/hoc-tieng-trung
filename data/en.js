'use strict';
/* English pack, v1. All words, sentences, explanations, readings, prompts and model answers are written for this app.
   Structure ideas only (IPA chart, topic vocabulary, IELTS-style tasks) were studied from forumflashstudy.com (user's
   screenshots), British Council LearnEnglish and Duolingo; no text, exercise, audio or image was copied. IPA is British.
   Word rows: word|IPA|Vietnamese meaning|optional note on a common mistake */
(() => {
const L = [
['e1', 1, 'Chào hỏi và giới thiệu', 'Chào, cảm ơn, xin lỗi, nói tên, quê và công việc.', ['g1', 'g16'], `
hello|həˈləʊ|xin chào
hi|haɪ|chào (thân mật)
goodbye|ɡʊdˈbaɪ|tạm biệt
name|neɪm|tên|Âm cuối /m/ phải ngậm môi lại, không đọc thành “nêm”.
meet|miːt|gặp
nice|naɪs|vui, dễ chịu|Âm cuối /s/ phải nghe rõ: nice khác night.
morning|ˈmɔːnɪŋ|buổi sáng
afternoon|ˌɑːftəˈnuːn|buổi chiều
evening|ˈiːvnɪŋ|buổi tối|Chỉ 2 âm tiết: /ˈiːv.nɪŋ/, không đọc “i-vơ-ning”.
thank|θæŋk|cảm ơn (thank you)|th đọc /θ/: đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi, không đọc “tanh”.
please|pliːz|làm ơn, vui lòng|Âm cuối là /z/ có rung, không phải /s/.
sorry|ˈsɒri|xin lỗi
excuse|ɪkˈskjuːz|xin phép (excuse me)|Động từ “excuse me” đọc /z/ ở cuối; danh từ “an excuse” đọc /s/.
from|frɒm|từ, đến từ
country|ˈkʌntri|đất nước
Vietnam|ˌvjetˈnæm|Việt Nam|Người nói tiếng Anh nhấn âm cuối: viet-NAM.
job|dʒɒb|công việc
friend|frend|bạn bè|Âm cuối /nd/: đừng bỏ /d/.
welcome|ˈwelkəm|chào mừng
again|əˈɡen|lại, lần nữa`, [
['Hello, my name is Minh.', 'Xin chào, tôi tên là Minh.'],
['Nice to meet you.', 'Rất vui được gặp bạn.'],
['I am from Vietnam.', 'Tôi đến từ Việt Nam.'],
['What is your job?', 'Bạn làm nghề gì?'],
['See you again tomorrow.', 'Hẹn gặp lại bạn ngày mai.']]],
['e2', 1, 'Số, giờ và ngày', 'Đếm số, nói giờ, ngày trong tuần, đúng giờ hay muộn.', ['g12', 'g17'], `
one|wʌn|một|Đọc /wʌn/ như “oăn”, không đọc “ôn”.
two|tuː|hai
three|θriː|ba
ten|ten|mười
hundred|ˈhʌndrəd|một trăm
thousand|ˈθaʊzənd|một nghìn
time|taɪm|thời gian, giờ
hour|ˈaʊə|giờ (60 phút)|Chữ h câm: an hour /ən ˈaʊə/.
minute|ˈmɪnɪt|phút
today|təˈdeɪ|hôm nay
tomorrow|təˈmɒrəʊ|ngày mai
yesterday|ˈjestədeɪ|hôm qua
week|wiːk|tuần
month|mʌnθ|tháng
year|jɪə|năm
Monday|ˈmʌndeɪ|thứ Hai
weekend|ˌwiːkˈend|cuối tuần
early|ˈɜːli|sớm
late|leɪt|muộn
o'clock|əˈklɒk|giờ đúng`, [
["It is nine o'clock.", 'Bây giờ là chín giờ.'],
['I start work at eight in the morning.', 'Tôi bắt đầu làm việc lúc tám giờ sáng.'],
['The meeting is on Monday.', 'Cuộc họp vào thứ Hai.'],
['I am never late for work.', 'Tôi không bao giờ đi làm muộn.']]],
['e3', 1, 'Văn phòng và đồng nghiệp', 'Đồ dùng văn phòng, việc hằng ngày, hỏi về công việc.', ['g2', 'g3'], `
office|ˈɒfɪs|văn phòng
colleague|ˈkɒliːɡ|đồng nghiệp|Nhấn âm đầu: COL-league. Chữ ue cuối câm.
manager|ˈmænɪdʒə|quản lý
boss|bɒs|sếp
desk|desk|bàn làm việc
computer|kəmˈpjuːtə|máy tính
printer|ˈprɪntə|máy in
file|faɪl|tệp, hồ sơ
report|rɪˈpɔːt|báo cáo
schedule|ˈʃedjuːl|lịch trình|Anh Anh đọc /ˈʃedjuːl/, Anh Mỹ đọc /ˈskedʒuːl/. Cả hai đều đúng.
task|tɑːsk|nhiệm vụ
deadline|ˈdedlaɪn|hạn chót
team|tiːm|nhóm
department|dɪˈpɑːtmənt|phòng ban
busy|ˈbɪzi|bận|u đọc /ɪ/: “bi-zi”, không đọc “bút-xi”.
check|tʃek|kiểm tra
send|send|gửi
finish|ˈfɪnɪʃ|hoàn thành
help|help|giúp đỡ
work|wɜːk|làm việc; công việc|or đọc /ɜː/, khác walk /wɔːk/ (đi bộ).`, [
['My colleague works in the sales department.', 'Đồng nghiệp của tôi làm ở phòng kinh doanh.'],
['Does your manager speak English?', 'Quản lý của bạn có nói tiếng Anh không?'],
['I check my email every morning.', 'Tôi kiểm tra email mỗi sáng.'],
['The deadline is on Friday.', 'Hạn chót là thứ Sáu.']]],
['e4', 1, 'Nhà máy giày', 'Từ dùng ở xưởng giày: mẫu, da, đế, chất lượng, đơn hàng.', ['g19', 'g9'], `
factory|ˈfæktri|nhà máy
shoe|ʃuː|giày
sole|səʊl|đế giày
leather|ˈleðə|da thuộc
sample|ˈsɑːmpl|mẫu
order|ˈɔːdə|đơn hàng
customer|ˈkʌstəmə|khách hàng
quality|ˈkwɒləti|chất lượng
material|məˈtɪəriəl|vật liệu
machine|məˈʃiːn|máy móc|ch đọc /ʃ/, nhấn âm sau: ma-CHINE.
worker|ˈwɜːkə|công nhân
line|laɪn|dây chuyền
size|saɪz|cỡ, kích thước
colour|ˈkʌlə|màu sắc|Anh Anh viết colour, Anh Mỹ viết color.
defect|ˈdiːfekt|lỗi sản phẩm
produce|prəˈdjuːs|sản xuất
ship|ʃɪp|giao hàng, gửi hàng|Nguyên âm ngắn /ɪ/; sheep /ʃiːp/ (con cừu) kéo dài.
warehouse|ˈweəhaʊs|kho hàng
safety|ˈseɪfti|an toàn
test|test|kiểm tra, thử nghiệm`, [
['These shoes are made of leather.', 'Những đôi giày này được làm bằng da.'],
['There are three samples on the table.', 'Có ba mẫu trên bàn.'],
['The customer wants a new colour.', 'Khách hàng muốn một màu mới.'],
['We test the quality before we ship the order.', 'Chúng tôi kiểm tra chất lượng trước khi giao đơn hàng.']]],
['e5', 1, 'Họp, email và điện thoại', 'Hẹn họp, viết email ngắn, gọi lại, xác nhận.', ['g7', 'g8'], `
meeting|ˈmiːtɪŋ|cuộc họp
email|ˈiːmeɪl|thư điện tử
phone|fəʊn|điện thoại
call|kɔːl|gọi điện
message|ˈmesɪdʒ|tin nhắn|Đuôi -age đọc /ɪdʒ/: MES-sidge, không đọc “mét-xây”.
attach|əˈtætʃ|đính kèm
reply|rɪˈplaɪ|trả lời
agree|əˈɡriː|đồng ý|Nói “I agree”, không nói “I am agree”.
idea|aɪˈdɪə|ý tưởng
plan|plæn|kế hoạch
problem|ˈprɒbləm|vấn đề
question|ˈkwestʃən|câu hỏi
answer|ˈɑːnsə|câu trả lời; trả lời|Chữ w câm.
discuss|dɪˈskʌs|thảo luận|Nói “discuss the plan”, không thêm about.
confirm|kənˈfɜːm|xác nhận
update|ˈʌpdeɪt|bản cập nhật
available|əˈveɪləbl|rảnh, có sẵn
soon|suːn|sớm, chẳng bao lâu
regards|rɪˈɡɑːdz|lời chào cuối thư
present|prɪˈzent|trình bày|Động từ nhấn sau: to preSENT; danh từ nhấn trước: a PREsent /ˈpreznt/.`, [
['I will send you the file this afternoon.', 'Tôi sẽ gửi bạn tệp chiều nay.'],
['Can you call me back later?', 'Bạn có thể gọi lại cho tôi sau không?'],
['Please find the report attached.', 'Báo cáo được đính kèm, mời bạn xem.'],
['Are you available for a meeting tomorrow?', 'Ngày mai bạn có rảnh để họp không?'],
['We are going to discuss the new plan.', 'Chúng ta sẽ thảo luận kế hoạch mới.']]],
['e6', 2, 'Ăn uống', 'Gọi món, nói về bữa ăn, đồ uống.', ['g10', 'g11'], `
food|fuːd|đồ ăn
rice|raɪs|cơm, gạo|rice /s/ (gạo) khác rise /z/ (tăng lên).
noodles|ˈnuːdlz|mì, bún, phở
bread|bred|bánh mì|ea đọc /e/ ngắn, không đọc “brít”.
egg|eɡ|trứng
chicken|ˈtʃɪkɪn|thịt gà; con gà
beef|biːf|thịt bò
fish|fɪʃ|cá
vegetable|ˈvedʒtəbl|rau|Chỉ 3 âm tiết: VEG-ta-ble.
fruit|fruːt|trái cây
water|ˈwɔːtə|nước
coffee|ˈkɒfi|cà phê
tea|tiː|trà
milk|mɪlk|sữa|Giữ âm /l/ trước /k/, đừng nuốt.
sugar|ˈʃʊɡə|đường|s đọc /ʃ/: “su-gơ” thành “shu-gơ”.
breakfast|ˈbrekfəst|bữa sáng
lunch|lʌntʃ|bữa trưa
dinner|ˈdɪnə|bữa tối
delicious|dɪˈlɪʃəs|ngon
hungry|ˈhʌŋɡri|đói|hungry (đói) khác angry (tức giận).`, [
['I would like a cup of coffee, please.', 'Cho tôi một tách cà phê.'],
['How much water do you drink every day?', 'Mỗi ngày bạn uống bao nhiêu nước?'],
['We have lunch at the canteen.', 'Chúng tôi ăn trưa ở căng tin.'],
['This chicken is delicious.', 'Món gà này ngon quá.']]],
['e7', 2, 'Mua sắm và tiền', 'Hỏi giá, so sánh, trả tiền, đổi hàng.', ['g13'], `
shop|ʃɒp|cửa hàng; mua sắm
buy|baɪ|mua
sell|sel|bán
price|praɪs|giá
cheap|tʃiːp|rẻ
expensive|ɪkˈspensɪv|đắt
money|ˈmʌni|tiền
cash|kæʃ|tiền mặt
card|kɑːd|thẻ
pay|peɪ|trả tiền
discount|ˈdɪskaʊnt|giảm giá
receipt|rɪˈsiːt|hóa đơn, biên lai|Chữ p câm: re-CEIPT /rɪˈsiːt/.
market|ˈmɑːkɪt|chợ, thị trường
clothes|kləʊðz|quần áo|Một âm tiết /kləʊðz/, không đọc “clô-thét”.
shirt|ʃɜːt|áo sơ mi
bag|bæɡ|túi
change|tʃeɪndʒ|tiền thối; thay đổi
try|traɪ|thử
big|bɪɡ|to
small|smɔːl|nhỏ`, [
['How much is this bag?', 'Cái túi này bao nhiêu tiền?'],
['This shirt is cheaper than that one.', 'Áo sơ mi này rẻ hơn cái kia.'],
['Can I pay by card?', 'Tôi trả bằng thẻ được không?'],
['It is the most expensive shop in town.', 'Đó là cửa hàng đắt nhất trong thành phố.']]],
['e8', 2, 'Đi lại và chỉ đường', 'Phương tiện, hỏi đường, rẽ trái phải, nên và phải.', ['g15'], `
bus|bʌs|xe buýt
taxi|ˈtæksi|taxi
motorbike|ˈməʊtəbaɪk|xe máy
car|kɑː|ô tô
train|treɪn|tàu hỏa
airport|ˈeəpɔːt|sân bay
station|ˈsteɪʃn|nhà ga, trạm
ticket|ˈtɪkɪt|vé
road|rəʊd|con đường
street|striːt|phố
left|left|bên trái
right|raɪt|bên phải; đúng
straight|streɪt|thẳng|Chữ gh câm: /streɪt/.
near|nɪə|gần
far|fɑː|xa
map|mæp|bản đồ
traffic|ˈtræfɪk|giao thông
drive|draɪv|lái xe
walk|wɔːk|đi bộ|Chữ l câm: /wɔːk/. Khác work /wɜːk/.
turn|tɜːn|rẽ`, [
['Turn left at the traffic lights.', 'Rẽ trái ở đèn giao thông.'],
['You should take a taxi to the airport.', 'Bạn nên đi taxi ra sân bay.'],
['I have to drive to the factory every day.', 'Ngày nào tôi cũng phải lái xe đến nhà máy.'],
['Is the station far from here?', 'Nhà ga có xa đây không?']]],
['e9', 2, 'Gia đình và bạn bè', 'Người thân, kể chuyện đã qua: thăm nhà, sinh nhật.', ['g5', 'g6'], `
family|ˈfæməli|gia đình
mother|ˈmʌðə|mẹ
father|ˈfɑːðə|bố
parents|ˈpeərənts|bố mẹ
brother|ˈbrʌðə|anh trai, em trai
sister|ˈsɪstə|chị gái, em gái
son|sʌn|con trai
daughter|ˈdɔːtə|con gái|Chữ gh câm: /ˈdɔːtə/.
husband|ˈhʌzbənd|chồng
wife|waɪf|vợ
child|tʃaɪld|đứa trẻ|Số nhiều bất quy tắc: children /ˈtʃɪldrən/.
baby|ˈbeɪbi|em bé
grandmother|ˈɡrænmʌðə|bà
married|ˈmærid|đã kết hôn|Nói “married to someone”, không nói “married with”.
young|jʌŋ|trẻ
old|əʊld|già, cũ
visit|ˈvɪzɪt|thăm
birthday|ˈbɜːθdeɪ|sinh nhật
party|ˈpɑːti|bữa tiệc
together|təˈɡeðə|cùng nhau`, [
['I visited my parents last weekend.', 'Cuối tuần trước tôi đã về thăm bố mẹ.'],
['My sister had a birthday party yesterday.', 'Hôm qua em gái tôi tổ chức tiệc sinh nhật.'],
['We went to the market together.', 'Chúng tôi đã cùng nhau đi chợ.'],
['My brother is married and has two children.', 'Anh trai tôi đã kết hôn và có hai con.']]],
['e10', 2, 'Nhà cửa và việc nhà', 'Các phòng, đồ đạc, việc đang làm ở nhà.', ['g4'], `
house|haʊs|ngôi nhà
room|ruːm|phòng
kitchen|ˈkɪtʃɪn|nhà bếp|kitchen (bếp) khác chicken (gà).
bedroom|ˈbedruːm|phòng ngủ
bathroom|ˈbɑːθruːm|phòng tắm
door|dɔː|cửa ra vào
window|ˈwɪndəʊ|cửa sổ
table|ˈteɪbl|cái bàn
chair|tʃeə|cái ghế
bed|bed|giường
clean|kliːn|lau dọn; sạch
cook|kʊk|nấu ăn; đầu bếp|cook là người nấu; cooker là cái bếp.
wash|wɒʃ|rửa, giặt
dishes|ˈdɪʃɪz|bát đĩa
laundry|ˈlɔːndri|quần áo cần giặt
rent|rent|tiền thuê nhà; thuê
neighbour|ˈneɪbə|hàng xóm|Chữ gh câm: /ˈneɪbə/.
quiet|ˈkwaɪət|yên tĩnh|quiet /ˈkwaɪət/ (yên tĩnh) khác quite /kwaɪt/ (khá).
noisy|ˈnɔɪzi|ồn ào
live|lɪv|sống|Động từ live /lɪv/; tính từ live (trực tiếp) /laɪv/.`, [
['I am cooking dinner now.', 'Tôi đang nấu bữa tối.'],
['My wife is washing the dishes.', 'Vợ tôi đang rửa bát.'],
['Our neighbours are very noisy tonight.', 'Tối nay hàng xóm rất ồn.'],
['I live in a small house near the factory.', 'Tôi sống trong một ngôi nhà nhỏ gần nhà máy.']]],
['e11', 3, 'Sức khỏe và thể thao', 'Thói quen tốt, tập luyện, bệnh nhẹ. Câu điều kiện loại 1.', ['g18'], `
health|helθ|sức khỏe
healthy|ˈhelθi|khỏe mạnh
exercise|ˈeksəsaɪz|tập thể dục; bài tập
sport|spɔːt|thể thao
football|ˈfʊtbɔːl|bóng đá
run|rʌn|chạy
swim|swɪm|bơi
gym|dʒɪm|phòng tập
sleep|sliːp|ngủ
tired|ˈtaɪəd|mệt|Một âm tiết dài /taɪəd/, không đọc “tai-rét”.
sick|sɪk|ốm
doctor|ˈdɒktə|bác sĩ
medicine|ˈmedsn|thuốc|Người Anh thường đọc 2 âm tiết: MED-sn.
headache|ˈhedeɪk|đau đầu|ch đọc /k/: HED-ake.
stress|stres|căng thẳng
diet|ˈdaɪət|chế độ ăn
weight|weɪt|cân nặng|weight (cân nặng) và wait (chờ) đọc giống nhau.
habit|ˈhæbɪt|thói quen
relax|rɪˈlæks|thư giãn
regularly|ˈreɡjələli|đều đặn`, [
['If you exercise regularly, you will feel better.', 'Nếu bạn tập thể dục đều đặn, bạn sẽ thấy khỏe hơn.'],
['I go to the gym three times a week.', 'Tôi đến phòng tập ba lần một tuần.'],
['If I sleep late, I will be tired at work.', 'Nếu tôi ngủ muộn, tôi sẽ mệt khi làm việc.'],
['Too much stress is bad for your health.', 'Căng thẳng quá nhiều có hại cho sức khỏe.']]],
['e12', 3, 'Thời tiết và môi trường', 'Thời tiết, ô nhiễm, tái chế. Thì hiện tại hoàn thành.', ['g14'], `
weather|ˈweðə|thời tiết|weather (thời tiết) và whether (liệu) đọc giống nhau.
sunny|ˈsʌni|nắng
rain|reɪn|mưa
wind|wɪnd|gió
hot|hɒt|nóng
cold|kəʊld|lạnh
season|ˈsiːzn|mùa
climate|ˈklaɪmət|khí hậu|-ate cuối đọc /ət/, không đọc “cli-mết”.
environment|ɪnˈvaɪrənmənt|môi trường|Nhấn âm 2: en-VI-ron-ment. Đừng bỏ âm n trước m.
pollution|pəˈluːʃn|ô nhiễm
plastic|ˈplæstɪk|nhựa
waste|weɪst|rác thải; lãng phí
recycle|ˌriːˈsaɪkl|tái chế
energy|ˈenədʒi|năng lượng|Nhấn âm đầu: EN-er-gy, g đọc /dʒ/.
air|eə|không khí
tree|triː|cái cây
river|ˈrɪvə|sông
protect|prəˈtekt|bảo vệ
reduce|rɪˈdjuːs|giảm
flood|flʌd|lũ lụt|oo ở đây đọc /ʌ/, không đọc /uː/.`, [
['The weather has become hotter in recent years.', 'Thời tiết đã trở nên nóng hơn trong những năm gần đây.'],
['Our factory has reduced plastic waste.', 'Nhà máy chúng tôi đã giảm rác thải nhựa.'],
['Have you ever seen a flood?', 'Bạn đã bao giờ thấy lũ lụt chưa?'],
['We should recycle more to protect the environment.', 'Chúng ta nên tái chế nhiều hơn để bảo vệ môi trường.']]],
['e13', 3, 'Học tập và kỹ năng', 'Khóa học, kỳ thi, cách tiến bộ. Mệnh đề quan hệ.', ['g20'], `
study|ˈstʌdi|học (nghiên cứu)
learn|lɜːn|học (để biết, để làm được)
teacher|ˈtiːtʃə|giáo viên
student|ˈstjuːdnt|học sinh, sinh viên
course|kɔːs|khóa học
lesson|ˈlesn|bài học
exam|ɪɡˈzæm|kỳ thi
practise|ˈpræktɪs|luyện tập|Anh Anh: practice là danh từ, practise là động từ.
skill|skɪl|kỹ năng
language|ˈlæŋɡwɪdʒ|ngôn ngữ
grammar|ˈɡræmə|ngữ pháp|Viết -ar, không phải -er.
vocabulary|vəˈkæbjələri|từ vựng
pronunciation|prəˌnʌnsiˈeɪʃn|cách phát âm|Viết pro-NUN-ciation, không phải pro-NOUN-ciation.
improve|ɪmˈpruːv|cải thiện
mistake|mɪˈsteɪk|lỗi sai|Nói “make a mistake”, không nói “do a mistake”.
knowledge|ˈnɒlɪdʒ|kiến thức|k câm, ow đọc /ɒ/: /ˈnɒlɪdʒ/. Không đếm được: không thêm s.
degree|dɪˈɡriː|bằng cấp
university|ˌjuːnɪˈvɜːsəti|đại học|u đầu đọc /juː/ nên dùng “a university”, không phải “an”.
online|ˌɒnˈlaɪn|trực tuyến
goal|ɡəʊl|mục tiêu`, [
['The teacher who helped me is from London.', 'Giáo viên đã giúp tôi đến từ London.'],
['This is the course that I told you about.', 'Đây là khóa học mà tôi đã kể với bạn.'],
['I practise speaking every day to improve my pronunciation.', 'Tôi luyện nói mỗi ngày để cải thiện phát âm.'],
['Making mistakes is part of learning a language.', 'Mắc lỗi là một phần của việc học ngôn ngữ.']]],
['e14', 3, 'Công nghệ và mạng xã hội', 'Thiết bị, internet, an toàn trên mạng, tương lai.', ['g7'], `
technology|tekˈnɒlədʒi|công nghệ|Nhấn âm 2: tech-NO-lo-gy.
internet|ˈɪntənet|mạng internet
website|ˈwebsaɪt|trang web
app|æp|ứng dụng
smartphone|ˈsmɑːtfəʊn|điện thoại thông minh
screen|skriːn|màn hình
password|ˈpɑːswɜːd|mật khẩu|Chữ w câm: /ˈpɑːswɜːd/.
download|ˌdaʊnˈləʊd|tải xuống
search|sɜːtʃ|tìm kiếm|Nói “search for information”, “search the internet”.
post|pəʊst|đăng bài; bài đăng
share|ʃeə|chia sẻ
video|ˈvɪdiəʊ|video
data|ˈdeɪtə|dữ liệu
device|dɪˈvaɪs|thiết bị|device (danh từ) đọc /s/; devise (động từ) đọc /z/.
social|ˈsəʊʃl|thuộc xã hội
media|ˈmiːdiə|truyền thông
connect|kəˈnekt|kết nối
news|njuːz|tin tức|Không đếm được, đi với động từ số ít: The news is good.
robot|ˈrəʊbɒt|rô bốt
future|ˈfjuːtʃə|tương lai`, [
['Robots will do many jobs in the future.', 'Trong tương lai, rô bốt sẽ làm nhiều công việc.'],
['I am going to download a new app.', 'Tôi định tải một ứng dụng mới.'],
['Never share your password with anyone.', 'Đừng bao giờ chia sẻ mật khẩu với ai.'],
['Social media connects people around the world.', 'Mạng xã hội kết nối mọi người trên khắp thế giới.']]],
['e15', 3, 'Cảm xúc và mô tả người', 'Gọi tên cảm xúc, tả tính cách, so sánh người.', ['g13'], `
happy|ˈhæpi|vui
sad|sæd|buồn
angry|ˈæŋɡri|tức giận
worried|ˈwʌrid|lo lắng|or đọc /ʌ/: WUR-rid.
excited|ɪkˈsaɪtɪd|hào hứng|excited (cảm thấy hào hứng) khác exciting (gây hào hứng).
bored|bɔːd|chán|bored (thấy chán) khác boring (gây chán): I am bored, the film is boring.
nervous|ˈnɜːvəs|hồi hộp
proud|praʊd|tự hào|Nói “proud of something”.
friendly|ˈfrendli|thân thiện|Là tính từ dù có đuôi -ly.
kind|kaɪnd|tốt bụng
shy|ʃaɪ|nhút nhát
honest|ˈɒnɪst|trung thực|Chữ h câm nên dùng “an honest person”.
patient|ˈpeɪʃnt|kiên nhẫn; bệnh nhân
confident|ˈkɒnfɪdənt|tự tin
tall|tɔːl|cao
short|ʃɔːt|thấp; ngắn
hair|heə|tóc|Không đếm được khi nói cả mái tóc: She has long hair.
smile|smaɪl|nụ cười; cười
personality|ˌpɜːsəˈnæləti|tính cách
feel|fiːl|cảm thấy`, [
['I feel nervous before every exam.', 'Tôi thấy hồi hộp trước mỗi kỳ thi.'],
['My best friend is more patient than me.', 'Bạn thân tôi kiên nhẫn hơn tôi.'],
['She is the friendliest person in our team.', 'Cô ấy là người thân thiện nhất trong nhóm chúng tôi.'],
['He was proud of his work.', 'Anh ấy tự hào về công việc của mình.']]],
];
const words = [], sents = [], lessons = [];
L.forEach(([id, lv, name, goal, grammar, block, ss]) => {
  const ws = block.trim().split('\n').map((row, i) => { const [t, p, v, m] = row.split('|'); const w = { id: `${id}_${i}`, t, s: t, p: `/${p}/`, v, l: id }; if (m) w.m = m; words.push(w); return w.id; });
  const sids = ss.map(([t, v], i) => { const s = { id: `${id}s${i}`, t, s: t, v, l: id }; sents.push(s); return s.id; });
  lessons.push({ id, lv, name, goal, words: ws, sents: sids, grammar });
});
window.ZH = { words, sents, lessons };
})();
(() => {
const Z = window.ZH, eg = (...rows) => rows.map(([t, v]) => ({ t, s: t, v }));
// ---------- grammar: [title, explanation in Vietnamese, examples] ----------
Z.grammar = Object.fromEntries([
['g1', 'Động từ to be: am, is, are', 'Dùng để nói ai là gì, ở đâu, thế nào. I đi với am; he, she, it đi với is; you, we, they đi với are. Phủ định thêm not: I am not busy.', ['I am a worker at a shoe factory.', 'Tôi là công nhân ở một nhà máy giày.'], ['They are not in the office.', 'Họ không ở văn phòng.']],
['g16', 'Câu hỏi với từ để hỏi', 'What (cái gì), Where (ở đâu), When (khi nào), Who (ai), Why (tại sao), How (thế nào). Từ để hỏi đứng đầu, rồi đảo to be hoặc do lên trước chủ ngữ.', ['Where are you from?', 'Bạn đến từ đâu?'], ['How do you go to work?', 'Bạn đi làm bằng gì?']],
['g12', 'Giới từ chỉ thời gian: in, on, at', 'at + giờ (at 8 o’clock); on + ngày, thứ (on Monday); in + tháng, năm, buổi (in May, in 2026, in the morning). Mẹo: từ nhỏ đến lớn là at → on → in.', ['The meeting starts at ten.', 'Cuộc họp bắt đầu lúc mười giờ.'], ['My birthday is in June.', 'Sinh nhật tôi vào tháng Sáu.']],
['g17', 'Trạng từ tần suất', 'always (luôn), usually (thường), often (hay), sometimes (thỉnh thoảng), never (không bao giờ). Đứng trước động từ thường, sau to be: I often walk; I am never late.', ['I usually have breakfast at home.', 'Tôi thường ăn sáng ở nhà.'], ['She is always on time.', 'Cô ấy luôn đúng giờ.']],
['g2', 'Thì hiện tại đơn', 'Nói thói quen, sự thật, lịch cố định. He, she, it: động từ thêm -s hoặc -es (works, watches). Phủ định: don’t hoặc doesn’t + động từ nguyên mẫu.', ['He works in the quality department.', 'Anh ấy làm ở phòng chất lượng.'], ['We don’t work on Sunday.', 'Chúng tôi không làm việc vào Chủ nhật.']],
['g3', 'Câu hỏi Có/Không với do, does', 'Do + I, you, we, they; Does + he, she, it. Sau does, động từ về nguyên mẫu (không thêm s). Trả lời ngắn: Yes, I do. / No, she doesn’t.', ['Do you speak English at work?', 'Bạn có nói tiếng Anh ở chỗ làm không?'], ['Does the factory open on Saturday?', 'Nhà máy có mở cửa thứ Bảy không?']],
['g19', 'Câu bị động: be + V3', 'Dùng khi việc quan trọng hơn người làm, rất hay gặp khi nói về sản xuất. Công thức: is, are, was, were + quá khứ phân từ (made, checked, sent).', ['The soles are made in Vietnam.', 'Đế giày được làm ở Việt Nam.'], ['All samples were checked yesterday.', 'Tất cả mẫu đã được kiểm tra hôm qua.']],
['g9', 'There is, there are', 'Nói có cái gì ở đâu. There is + danh từ số ít hoặc không đếm được; there are + số nhiều. Câu hỏi: Is there…? Are there…?', ['There is a printer near my desk.', 'Có một máy in gần bàn tôi.'], ['Are there any problems with the order?', 'Đơn hàng có vấn đề gì không?']],
['g7', 'Tương lai: will và be going to', 'will: quyết định ngay lúc nói, lời hứa, dự đoán. be going to: kế hoạch đã định trước, hoặc điều thấy rõ sắp xảy ra.', ['I will call you back in five minutes.', 'Tôi sẽ gọi lại cho bạn sau năm phút.'], ['We are going to visit the customer next week.', 'Tuần sau chúng tôi sẽ đi thăm khách hàng.']],
['g8', 'Can, could: khả năng và lời nhờ', 'can + động từ nguyên mẫu: có thể, biết làm. could lịch sự hơn khi nhờ: Could you…? Phủ định: can’t, couldn’t.', ['I can read English emails.', 'Tôi đọc được email tiếng Anh.'], ['Could you send me the price list?', 'Bạn có thể gửi tôi bảng giá được không?']],
['g10', 'Đếm được và không đếm được', 'many + danh từ đếm được số nhiều (many eggs); much + không đếm được (much water), thường trong câu hỏi và phủ định. a lot of dùng được cho cả hai. Không đếm được: water, rice, money, information, advice.', ['How many eggs do we need?', 'Chúng ta cần bao nhiêu quả trứng?'], ['I don’t drink much coffee.', 'Tôi không uống nhiều cà phê.']],
['g11', 'Mạo từ a, an, the', 'a, an: nói lần đầu, một cái bất kỳ. an đứng trước âm nguyên âm (an egg, an hour). the: cái đã biết, đã nhắc, hoặc duy nhất.', ['I had an egg and a banana.', 'Tôi đã ăn một quả trứng và một quả chuối.'], ['The banana was very sweet.', 'Quả chuối đó rất ngọt.']],
['g13', 'So sánh hơn và so sánh nhất', 'Tính từ ngắn: thêm -er, -est (cheap → cheaper → the cheapest). Tính từ dài: more, the most (more expensive, the most expensive). Bất quy tắc: good → better → the best; bad → worse → the worst.', ['This bag is bigger than mine.', 'Cái túi này to hơn của tôi.'], ['It was the best day of the year.', 'Đó là ngày tuyệt nhất trong năm.']],
['g15', 'Should, must, have to', 'should: lời khuyên. must: bắt buộc do người nói thấy cần, hoặc biển báo, luật. have to: bắt buộc do hoàn cảnh. don’t have to: không cần; mustn’t: cấm.', ['You should leave early because of the traffic.', 'Bạn nên đi sớm vì kẹt xe.'], ['Workers must wear safety shoes.', 'Công nhân phải đi giày bảo hộ.']],
['g5', 'Quá khứ đơn: động từ có quy tắc', 'Việc đã xong ở thời điểm xác định (yesterday, last week, in 2020). Thêm -ed: work → worked, visit → visited. Phủ định và câu hỏi dùng did + nguyên mẫu.', ['I worked late last night.', 'Tối qua tôi làm việc muộn.'], ['Did you visit your parents?', 'Bạn đã về thăm bố mẹ chưa?']],
['g6', 'Quá khứ đơn: động từ bất quy tắc', 'Nhiều động từ thông dụng đổi hẳn dạng: go → went, have → had, see → saw, buy → bought, make → made, get → got. Học theo nhóm và đặt câu để nhớ.', ['We went to the beach last summer.', 'Mùa hè năm ngoái chúng tôi đã đi biển.'], ['I bought a new phone yesterday.', 'Hôm qua tôi đã mua một chiếc điện thoại mới.']],
['g4', 'Thì hiện tại tiếp diễn', 'Việc đang xảy ra lúc nói hoặc quanh thời điểm này: am, is, are + V-ing. Thường đi với now, at the moment, this week.', ['I am writing a report at the moment.', 'Lúc này tôi đang viết báo cáo.'], ['They are not working today.', 'Hôm nay họ không làm việc.']],
['g18', 'Câu điều kiện loại 1', 'Nói điều có thể xảy ra trong tương lai: If + hiện tại đơn, will + động từ. Mệnh đề if không dùng will.', ['If it rains, we will stay at home.', 'Nếu trời mưa, chúng ta sẽ ở nhà.'], ['If you finish early, you can go home.', 'Nếu bạn xong sớm, bạn có thể về.']],
['g14', 'Thì hiện tại hoàn thành', 'have, has + V3. Việc đã xảy ra mà không nói rõ lúc nào, hoặc kéo dài đến nay (for, since), kinh nghiệm (ever, never). Có mốc quá khứ rõ thì dùng quá khứ đơn.', ['I have worked here for three years.', 'Tôi đã làm ở đây được ba năm.'], ['She has never been to London.', 'Cô ấy chưa bao giờ đến London.']],
['g20', 'Mệnh đề quan hệ: who, which, that', 'Nối hai câu, giải thích rõ danh từ đứng trước. who cho người, which cho vật, that dùng được cho cả hai.', ['This is the man who fixed the machine.', 'Đây là người đã sửa máy.'], ['I like the app that you showed me.', 'Tôi thích ứng dụng mà bạn chỉ cho tôi.']],
].map(([id, title, ex, ...egs]) => [id, { title, ex, eg: eg(...egs) }]));

// ---------- readings: lines are [text, meaning], questions [q, options, index of right one] ----------
Z.readings = [
['e1', 'A new colleague', [['Hi, I am Lan. I am from Da Nang.', 'Chào, tôi là Lan. Tôi đến từ Đà Nẵng.'], ['I am a new worker in the sample room.', 'Tôi là nhân viên mới ở phòng mẫu.'], ['My manager is from Taiwan. She is very kind.', 'Quản lý của tôi đến từ Đài Loan. Cô ấy rất tốt bụng.']],
  [['Where is Lan from?', ['Da Nang', 'Taiwan', 'Ha Noi'], 0], ['Who is from Taiwan?', ['Lan', 'Her manager', 'Her friend'], 1]]],
['e3', 'A busy Monday', [['On Monday I check my email first.', 'Thứ Hai tôi kiểm tra email trước tiên.'], ['Then I write a report for my boss.', 'Sau đó tôi viết báo cáo cho sếp.'], ['The deadline is at five, so I am very busy.', 'Hạn chót là năm giờ nên tôi rất bận.']],
  [['What does the writer do first?', ['Writes a report', 'Checks email', 'Calls the boss'], 1], ['Why is the writer busy?', ['Because of a deadline', 'Because of a party', 'Because the printer is broken'], 0]]],
['e4', 'A problem with the samples', [['The customer sent us an email this morning.', 'Sáng nay khách hàng gửi email cho chúng tôi.'], ['The colour of the new samples is too dark.', 'Màu của các mẫu mới quá đậm.'], ['We will make new samples and ship them on Friday.', 'Chúng tôi sẽ làm mẫu mới và gửi vào thứ Sáu.']],
  [['What is wrong with the samples?', ['The size', 'The colour', 'The price'], 1], ['When will they ship the new samples?', ['Today', 'On Monday', 'On Friday'], 2]]],
['e6', 'Lunch at the canteen', [['Every day we have lunch at twelve.', 'Ngày nào chúng tôi cũng ăn trưa lúc mười hai giờ.'], ['I usually eat rice with chicken and vegetables.', 'Tôi thường ăn cơm với gà và rau.'], ['My colleague never eats meat. She prefers fish.', 'Đồng nghiệp tôi không bao giờ ăn thịt. Cô ấy thích cá hơn.']],
  [['What does the writer usually eat?', ['Noodles', 'Rice with chicken', 'Bread'], 1], ['What does the colleague prefer?', ['Fish', 'Beef', 'Chicken'], 0]]],
['e8', 'Going to the airport', [['My flight is at seven in the morning.', 'Chuyến bay của tôi lúc bảy giờ sáng.'], ['The airport is far, and the traffic is bad at six.', 'Sân bay xa, và lúc sáu giờ thì kẹt xe.'], ['So I am going to take a taxi at five.', 'Vì vậy tôi sẽ đi taxi lúc năm giờ.']],
  [['Why will the writer leave early?', ['The traffic is bad', 'The taxi is cheap', 'The flight is late'], 0], ['How will the writer go?', ['By bus', 'By motorbike', 'By taxi'], 2]]],
['e9', 'A family weekend', [['Last Sunday my family visited my grandmother.', 'Chủ nhật tuần trước gia đình tôi về thăm bà.'], ['We cooked lunch together and talked a lot.', 'Chúng tôi cùng nấu bữa trưa và nói chuyện rất nhiều.'], ['It was her eightieth birthday, and she was very happy.', 'Đó là sinh nhật lần thứ tám mươi của bà, và bà rất vui.']],
  [['Who did the family visit?', ['Their neighbour', 'The grandmother', 'A teacher'], 1], ['Why was it a special day?', ['It was a birthday', 'It was a holiday', 'It was a wedding'], 0]]],
['e12', 'A greener factory', [['Our factory has changed a lot in the last two years.', 'Nhà máy chúng tôi đã thay đổi nhiều trong hai năm qua.'], ['We have reduced plastic bags and we recycle leather waste.', 'Chúng tôi đã giảm túi nhựa và tái chế phế liệu da.'], ['Solar panels on the roof now give us part of our energy.', 'Tấm pin mặt trời trên mái giờ cung cấp một phần năng lượng.']],
  [['What does the factory recycle?', ['Plastic bags', 'Leather waste', 'Old machines'], 1], ['Where does part of the energy come from?', ['The river', 'The wind', 'Solar panels'], 2]]],
['e14', 'Safe online', [['Many people share too much on social media.', 'Nhiều người chia sẻ quá nhiều trên mạng xã hội.'], ['Never post your address or your password.', 'Đừng bao giờ đăng địa chỉ hay mật khẩu của bạn.'], ['If a message asks for your password, it is probably a trick.', 'Nếu một tin nhắn hỏi mật khẩu của bạn, nhiều khả năng đó là lừa đảo.']],
  [['What should you never post?', ['Your photos', 'Your password', 'Your hobbies'], 1], ['A message that asks for your password is probably…', ['a trick', 'from your bank', 'a gift'], 0]]],
].map(([u, title, lines, qs]) => ({ u, title, lines: lines.map(([t, v]) => ({ t: t + ' ', s: t + ' ', v })), qs: qs.map(([q, o, a]) => ({ q, o, a })) }));

// ---------- 44 sounds of British English: [IPA, example word, its IPA, how to say it] ----------
const snd = (g, rows) => ({ g, items: rows.map(([k, c, p, tip]) => ({ k: `/${k}/`, c, cs: c, p: `/${p}/`, tip })) });
Z.snd = [
snd('Nguyên âm ngắn (7)', [
 ['ɪ', 'ship', 'ʃɪp', 'Ngắn và gọn, nằm giữa “i” và “ê”. Miệng hơi mở, lưỡi thả lỏng, không kéo dài.'],
 ['e', 'bed', 'bed', 'Gần “e” tiếng Việt nhưng miệng mở vừa, không bè ra.'],
 ['æ', 'cat', 'kæt', 'Hạ hàm thật thấp như sắp nói “a” nhưng giữ khẩu hình “e”. Âm nằm giữa “a” và “e”.'],
 ['ʌ', 'cup', 'kʌp', 'Gần “ă” tiếng Việt: ngắn, miệng mở vừa, lưỡi nằm giữa.'],
 ['ɒ', 'hot', 'hɒt', 'Gần “o” ngắn, môi hơi tròn, hàm hạ thấp.'],
 ['ʊ', 'book', 'bʊk', 'Gần “u” ngắn, môi tròn nhẹ, không chu ra nhiều.'],
 ['ə', 'the', 'ðə', 'Âm “ơ” rất nhẹ và lười, không nhấn. Đây là âm gặp nhiều nhất trong tiếng Anh.']]),
snd('Nguyên âm dài (5)', [
 ['iː', 'see', 'siː', 'Như “i” tiếng Việt nhưng kéo dài gấp đôi, khóe miệng kéo sang hai bên như cười.'],
 ['ɑː', 'car', 'kɑː', 'Như “a” kéo dài, miệng mở rộng, lưỡi thấp và lùi về sau. Anh Anh không đọc r.'],
 ['ɔː', 'door', 'dɔː', 'Như “o” kéo dài, môi tròn và hơi đưa ra trước.'],
 ['uː', 'blue', 'bluː', 'Như “u” kéo dài, chu môi tròn.'],
 ['ɜː', 'bird', 'bɜːd', 'Như “ơ” kéo dài, môi thả lỏng không tròn. Tiếng Việt không có âm dài này nên cần nghe nhiều.']]),
snd('Nguyên âm đôi (8)', [
 ['eɪ', 'day', 'deɪ', 'Trượt từ “e” sang “i”, gần “ây”. Đừng đọc thành “đê”.'],
 ['aɪ', 'my', 'maɪ', 'Trượt từ “a” sang “i”, gần “ai”.'],
 ['ɔɪ', 'boy', 'bɔɪ', 'Trượt từ “o” sang “i”, gần “oi”.'],
 ['aʊ', 'now', 'naʊ', 'Trượt từ “a” sang “u”, gần “ao”.'],
 ['əʊ', 'go', 'ɡəʊ', 'Trượt từ “ơ” sang “u”, gần “âu”. Không đọc “gô”.'],
 ['ɪə', 'near', 'nɪə', 'Trượt từ “i” sang “ơ”, gần “ia”.'],
 ['eə', 'hair', 'heə', 'Trượt từ “e” sang “ơ”, gần “e-ơ”, đọc liền một hơi.'],
 ['ʊə', 'pure', 'pjʊə', 'Trượt từ “u” sang “ơ”, gần “ua”. Ngày nay nhiều người Anh đọc âm này thành /ɔː/.']]),
snd('Cặp phụ âm: không rung và có rung (16)', [
 ['p', 'pen', 'pen', 'Mím môi rồi bật hơi mạnh, đặt tờ giấy trước miệng sẽ thấy giấy rung. Cuối từ vẫn phải nghe thấy: stop.'],
 ['b', 'bag', 'bæɡ', 'Cùng khẩu hình với /p/ nhưng rung dây thanh, bật nhẹ hơn.'],
 ['t', 'tea', 'tiː', 'Đầu lưỡi chạm nướu sau răng trên rồi bật hơi, mạnh hơn “t” tiếng Việt.'],
 ['d', 'dog', 'dɒɡ', 'Như /t/ nhưng rung dây thanh. Đầu lưỡi chạm nướu, không đọc thành “đ”.'],
 ['k', 'key', 'kiː', 'Cuống lưỡi chạm vòm mềm rồi bật hơi.'],
 ['ɡ', 'go', 'ɡəʊ', 'Như /k/ nhưng rung dây thanh.'],
 ['f', 'fish', 'fɪʃ', 'Răng trên chạm nhẹ môi dưới, thổi hơi. Như “ph”.'],
 ['v', 'van', 'væn', 'Như /f/ nhưng rung. Răng trên phải chạm môi dưới, đừng đọc thành “b”.'],
 ['θ', 'think', 'θɪŋk', 'Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi, không rung. Không đọc thành “th” tiếng Việt hay “t”.'],
 ['ð', 'this', 'ðɪs', 'Như /θ/ nhưng rung dây thanh. Không đọc thành “đ” hay “d”.'],
 ['s', 'sun', 'sʌn', 'Như “x” tiếng Việt. Âm /s/ ở cuối phải nghe rõ: bus, price.'],
 ['z', 'zoo', 'zuː', 'Như /s/ nhưng rung, giống tiếng ong “zzz”. Không đọc thành “d”.'],
 ['ʃ', 'she', 'ʃiː', 'Như “s” uốn lưỡi tiếng Việt, môi tròn và đưa ra trước.'],
 ['ʒ', 'vision', 'ˈvɪʒn', 'Như /ʃ/ nhưng rung dây thanh. Ít gặp, thường ở giữa từ: usually, television.'],
 ['tʃ', 'chair', 'tʃeə', 'Như “ch” nhưng môi tròn đưa ra trước, bật hơi mạnh.'],
 ['dʒ', 'job', 'dʒɒb', 'Như /tʃ/ nhưng rung. Gần “gi” đọc mạnh và bật ra.']]),
snd('Phụ âm còn lại (8)', [
 ['m', 'man', 'mæn', 'Mím môi, hơi đi ra mũi. Âm /m/ cuối phải ngậm môi lại: name, time.'],
 ['n', 'no', 'nəʊ', 'Đầu lưỡi chạm nướu răng trên, hơi đi ra mũi.'],
 ['ŋ', 'sing', 'sɪŋ', 'Như “ng” tiếng Việt, cuống lưỡi chạm vòm mềm. Không thêm “g” phía sau.'],
 ['h', 'hat', 'hæt', 'Thở nhẹ ra như “h”. Một số từ có h câm: hour, honest.'],
 ['l', 'leg', 'leɡ', 'Đầu lưỡi chạm nướu răng trên. Âm /l/ cuối (milk, school) phải giữ lưỡi lại, không bỏ.'],
 ['r', 'red', 'red', 'Cong lưỡi lùi vào trong, không chạm vòm miệng và không rung lưỡi như “r” tiếng Việt.'],
 ['w', 'wet', 'wet', 'Chu môi tròn rồi mở ra nhanh, gần “qu” đọc nhẹ.'],
 ['j', 'yes', 'jes', 'Lưỡi nâng sát vòm miệng rồi lướt nhanh sang nguyên âm, gần “d” miền Nam trong “dạ”.']]),
];
Z.sndIntro = [
 'Tiếng Anh có 44 âm nhưng chỉ có 26 chữ cái, nên cùng một chữ có thể đọc nhiều cách. Vì vậy người học dùng phiên âm <b>IPA</b>: mỗi ký hiệu là đúng một âm. Bài này học 7 nguyên âm ngắn.',
 'Năm nguyên âm dài có dấu <b>ː</b> sau ký hiệu. Dài hay ngắn có thể đổi nghĩa: ship /ʃɪp/ là con tàu, sheep /ʃiːp/ là con cừu.',
 'Nguyên âm đôi là hai âm đọc liền, trượt từ âm đầu sang âm sau trong một hơi.',
 'Phụ âm tiếng Anh đi theo cặp: cùng khẩu hình, chỉ khác có rung dây thanh hay không. Đặt tay lên cổ họng: thấy rung là âm có rung. Người Việt hay quên đọc âm cuối, hãy chú ý cả cuối từ.',
 'Tám phụ âm còn lại. Khó nhất với người Việt là /r/ và /l/ ở cuối từ.'];
Z.sndTip = [['e-vow', 'e-sch'], ['e-sch'], ['e-link'], ['e-th', 'e-fin'], ['e-silent', 'e-fin']];
Z.minpairs = [
 [0, 'cat', 'cut', '/æ/ – /ʌ/'], [0, 'bed', 'bad', '/e/ – /æ/'],
 [1, 'ship', 'sheep', '/ɪ/ – /iː/'], [1, 'full', 'fool', '/ʊ/ – /uː/'], [1, 'walk', 'work', '/ɔː/ – /ɜː/'],
 [2, 'pen', 'pain', '/e/ – /eɪ/'], [2, 'no', 'now', '/əʊ/ – /aʊ/'],
 [3, 'think', 'sink', '/θ/ – /s/'], [3, 'very', 'berry', '/v/ – /b/'], [3, 'sheep', 'cheap', '/ʃ/ – /tʃ/'], [3, 'they', 'day', '/ð/ – /d/'], [3, 'rice', 'rise', '/s/ – /z/'],
 [4, 'light', 'right', '/l/ – /r/'], [4, 'sin', 'sing', '/n/ – /ŋ/'], [4, 'like', 'light', 'âm cuối /k/ – /t/'],
].map(([g, a, b, n]) => ({ g, a, b, n }));

// ---------- tips (Mẹo): [id, group, title, text] ----------
Z.tipG = [['esnd', 'Phát âm'], ['eend', 'Âm cuối và đuôi từ'], ['estr', 'Trọng âm'], ['evoc', 'Từ vựng'], ['egram', 'Ngữ pháp'], ['eielts', 'Viết và nói IELTS'], ['estudy', 'Cách học']];
Z.tips = [
 ['e-vow', 'esnd', 'Anh Ốm Em Ú Ì', 'Năm chữ cái nguyên âm là a, o, e, u, i: “Anh Ốm Em Ú Ì”. Mỗi chữ đọc được nhiều cách, nên luôn xem phiên âm IPA đi kèm.'],
 ['e-th', 'esnd', 'th có hai cách đọc', '/θ/ trong think, three thổi hơi không rung; /ð/ trong this, mother có rung. Cả hai đều đặt lưỡi giữa răng. Soi gương xem lưỡi có thò ra không.'],
 ['e-sch', 'esnd', 'Âm “ơ” lười /ə/', 'Âm tiết không nhấn thường đọc thành /ə/ rất nhẹ: banana /bəˈnɑːnə/, about /əˈbaʊt/. Đọc đúng âm này giọng tự nhiên hơn hẳn.'],
 ['e-silent', 'esnd', 'Chữ câm', 'Có chữ viết mà không đọc: k trong know, w trong write, b trong climb, h trong hour, l trong walk, gh trong daughter.'],
 ['e-link', 'esnd', 'Nối âm', 'Phụ âm cuối nối sang nguyên âm đầu của từ sau: turn off nghe như “tơ-nóp”, pick it up nghe như “pi-ki-tắp”. Biết điều này nghe người bản xứ dễ hơn nhiều.'],
 ['e-fin', 'eend', 'Đừng nuốt âm cuối', 'Người Việt hay bỏ âm cuối. like và light chỉ khác âm cuối /k/ và /t/. Tập nói chậm cho rõ âm cuối rồi mới nhanh dần.'],
 ['e-ed', 'eend', 'Đuôi -ed: “Khi sang sông phải chờ phà”', 'Đọc /t/ sau các âm k, s, sh, p, ch, f (worked, stopped, washed). Đọc /ɪd/ sau t, d (wanted, needed). Còn lại đọc /d/ (played, called).'],
 ['e-s', 'eend', 'Đuôi -s: “Thời phong kiến phương Tây”', 'Đọc /s/ sau các âm th, p, k, f, t (books, cups). Đọc /ɪz/ sau s, z, sh, ch, ge (buses, watches, oranges). Còn lại đọc /z/ (dogs, plays).'],
 ['e-str1', 'estr', 'Danh từ nhấn trước, động từ nhấn sau', 'Từ hai âm tiết vừa là danh từ vừa là động từ: a PREsent (món quà), to preSENT (trình bày); a REcord, to reCORD.'],
 ['e-str2', 'estr', 'Đuôi -tion, -ic: nhấn ngay trước', 'Từ có đuôi -tion, -sion, -ic, -ical nhấn vào âm tiết ngay trước đuôi: inforMAtion, polLUtion, eLECtric.'],
 ['e-voc1', 'evoc', 'Học cả cụm, đừng học từ lẻ', 'Học “make a decision”, “do homework”, “take a photo” thay vì chỉ make, do, take. IELTS chấm cả cách kết hợp từ.'],
 ['e-voc2', 'evoc', 'Ôn đúng lúc sắp quên', 'Ôn lại sau 1, 2, 4, 7, 15 ngày. Ứng dụng tự đưa từ quay lại đúng lịch này ở tab Ôn tập.'],
 ['e-voc3', 'evoc', 'Gắn từ với chỗ làm', 'Dán nhãn tiếng Anh lên đồ vật quanh bàn làm việc: printer, sample, file. Mỗi lần nhìn là một lần ôn.'],
 ['e-g1', 'egram', 'He, she, it: thêm -s', 'Ngôi thứ ba số ít đi với động từ thêm -s: she works, it costs. Lỗi này rất hay gặp khi nói nhanh.'],
 ['e-g2', 'egram', 'Trật tự câu: Ai – làm gì – cái gì – ở đâu – khi nào', 'I meet my team in the office every Monday. Thời gian thường đứng cuối câu, khác tiếng Việt hay đặt đầu câu.'],
 ['e-g3', 'egram', 'Có mốc quá khứ thì dùng quá khứ đơn', 'Có yesterday, last week, in 2020 thì dùng quá khứ đơn (I went), không dùng hiện tại hoàn thành (I have gone).'],
 ['e-w1', 'eielts', 'Mở bài: viết lại đề, nêu ý kiến', 'Câu đầu viết lại đề bằng từ của bạn, câu sau nêu rõ ý kiến. Đừng chép nguyên câu hỏi.'],
 ['e-w2', 'eielts', 'Mỗi đoạn một ý', 'Câu chủ đề, giải thích, ví dụ. Dùng từ nối vừa đủ: Firstly, However, For example, As a result.'],
 ['e-s1', 'eielts', 'Part 1: ý chính, lý do, ví dụ', 'Đừng chỉ nói Yes hay No. Ví dụ: “Yes, I do. I work in a factory, so I write emails in English every day.”'],
 ['e-s2', 'eielts', 'Câu câu giờ tự nhiên', 'Khi cần nghĩ: “That’s an interesting question.” hoặc “Let me think about that for a second.” Tốt hơn im lặng hay “ừm” kéo dài.'],
 ['e-say', 'estudy', 'Nói đuổi (shadowing)', 'Nghe một câu, dừng, nói lại y hệt cả nhịp và ngữ điệu. Mỗi ngày 5 phút với một đoạn ngắn hiệu quả hơn một giờ đọc thầm.'],
 ['e-say2', 'estudy', 'Ghi âm giọng mình', 'Ghi âm rồi nghe lại cạnh câu mẫu. Tai nhận ra lỗi của mình nhanh hơn khi nghe từ bên ngoài.'],
].map(([id, g, t, x]) => ({ id, g, t, x }));

// ---------- IELTS-style writing: [title, level, minutes, min words, task, model answer, tip ids] ----------
Z.writing = [
['Email cho đồng nghiệp mới', 1, 10, 60, 'A new colleague starts in your team next week. Write an email to welcome them. Say who you are, what your team does, and one thing they should bring or know on the first day.',
 'Hi Mai,\n\nWelcome to the sample team! My name is Vinh and I will sit next to you. Our team makes the first samples of every new shoe and sends them to customers for approval.\n\nOn Monday, please come at 7:45 and bring your ID card, because security will make your staff card. Wear comfortable shoes, as we walk around the factory a lot.\n\nI am looking forward to working with you.\n\nBest regards,\nVinh', ['e-w2']],
['Xin nghỉ một ngày', 1, 10, 60, 'Write an email to your manager to ask for one day off next week. Explain why, say which day, and how your work will be covered.',
 'Dear Ms Lin,\n\nI would like to ask for a day off next Thursday, 24 December. My sister is getting married, and I need to help my family on that day.\n\nI will finish the colour report by Wednesday afternoon, and Hoa has agreed to answer my emails on Thursday. If anything is urgent, you can call me in the evening.\n\nThank you for considering my request.\n\nKind regards,\nVinh', ['e-w2']],
['Tả nơi làm việc', 1, 15, 100, 'Describe the place where you work. Write about what it looks like, the people, and what you like or would change about it.',
 'I work in the development office of a shoe factory near Ho Chi Minh City. The office is on the second floor, so from my desk I can see the production lines below. It is a large, bright room with about thirty desks, a meeting table and shelves full of samples.\n\nMost of my colleagues are Vietnamese, but our managers are from Taiwan, so we often mix three languages in one meeting. People are friendly and always ready to help, especially when a customer deadline is close.\n\nWhat I like most is that I can walk downstairs and see the shoes we designed being made. However, the office can be noisy, so I would add a small quiet room for calls and focused work.', ['e-w2', 'e-g1']],
['Thư phàn nàn: mẫu giao trễ (General Training)', 2, 20, 150, 'A supplier delivered materials for your samples one week late. Write a letter to the supplier. Explain what happened, describe the problems this caused, and say what you want them to do.',
 'Dear Mr Tran,\n\nI am writing about order SL-208 for black leather, which we expected on 3 December. The material arrived on 10 December, one week after the agreed date, and we did not receive any message about the delay.\n\nThis caused serious problems for our team. We could not finish the samples for an important customer meeting, so we had to ask the customer for a new date. Several workers also had to work overtime to recover the lost time.\n\nI would appreciate it if you could explain the reason for the delay and confirm how you will prevent it in future. For the next order, please send us an update as soon as you know that a date may change.\n\nI look forward to your reply.\n\nYours sincerely,\nPham Vinh', ['e-w1', 'e-w2']],
['Làm việc ở nhà (Task 2)', 2, 40, 250, 'Some people think working from home is better for employees, while others believe working in an office is more effective. Discuss both views and give your own opinion.',
 'Since the pandemic, many companies have allowed staff to work from home, and people now disagree about which arrangement works best. In my view, both have clear benefits, but a mix of the two is the most effective option.\n\nOn the one hand, working from home saves time and money. Employees do not spend hours in traffic, so they often start work less tired and can concentrate better on tasks such as writing reports. Parents in particular find it easier to balance work and family.\n\nOn the other hand, offices support teamwork and learning. New staff learn quickly by watching experienced colleagues, and problems can be solved in a five-minute conversation instead of a long chain of emails. In industries like manufacturing, many jobs simply cannot be done at home.\n\nIn conclusion, I believe companies should let employees work from home on days with focused individual tasks, but meet in the office when they need to collaborate. This way, they keep the advantages of both.', ['e-w1', 'e-w2']],
['Robot trong nhà máy (Task 2)', 3, 40, 250, 'More and more factories are using robots instead of workers. Do the advantages of this development outweigh the disadvantages?',
 'Robots are becoming common in factories around the world, from car plants to shoe production lines. Although this trend creates real problems for some workers, I believe its advantages are greater in the long term.\n\nThe main benefit is that robots can do dangerous and repetitive work. Jobs such as spraying glue or lifting heavy materials can harm workers’ health, while machines can do them all day without injury. Robots also make fewer mistakes, so products are more consistent and less material is wasted.\n\nHowever, automation can cause job losses, especially for workers with limited skills. A worker who has done one task for twenty years may find it difficult to move to a new type of job, and whole communities can suffer if a factory reduces its staff.\n\nThis disadvantage can be reduced if companies and governments invest in training, so that workers learn to operate and repair the new machines. With this support, robots can make factories safer and more productive while people move into better-paid roles. Therefore, I believe the advantages outweigh the disadvantages.', ['e-w1', 'e-w2']],
['Rác thải nhựa (Task 2)', 3, 40, 250, 'Plastic waste is a serious problem in many countries. What are the causes of this problem, and what can be done to solve it?',
 'Plastic waste can now be found in rivers, on beaches and even in the stomachs of sea animals. This problem has several causes, but there are also practical ways to reduce it.\n\nThe first cause is convenience. Plastic bags, bottles and food boxes are cheap and light, so shops give them away and customers throw them away after a few minutes. Another cause is weak waste collection: in many areas, rubbish is not sorted, and only a small part of plastic is recycled.\n\nTo solve this problem, governments can charge for plastic bags and ban some single-use items, as several countries have done successfully. Companies also have a role, for example by using paper packaging or offering refills. Finally, individuals can make small changes, such as carrying a water bottle and a cloth bag.\n\nIn conclusion, plastic waste is mainly caused by our habit of using things once and by poor recycling systems. If laws, businesses and individuals all act together, the amount of plastic in the environment can be reduced significantly.', ['e-w1', 'e-w2']],
['Học ngoại ngữ (Task 2)', 3, 40, 250, 'Some people say the best way to learn a foreign language is to live in a country where it is spoken. Others think people can learn just as well at home. Discuss both views and give your opinion.',
 'Many people dream of moving abroad to learn a language, but not everyone has that chance. In my opinion, living in another country helps a lot, but it is not the only way to become fluent.\n\nThose who support living abroad argue that learners must use the language every day, for example when shopping or making friends. This constant practice improves listening and speaking quickly, and learners also understand the culture behind the words.\n\nOn the other hand, technology now allows people to learn effectively at home. Learners can watch films, join online classes and talk to native speakers through video calls. Moreover, many people who move abroad still spend most of their time with people from their own country, so they make little progress.\n\nIn my view, what matters most is daily, active practice rather than location. A learner at home who practises for thirty minutes every day can progress faster than someone abroad who avoids speaking. Therefore, I believe people can learn just as well at home if they are disciplined.', ['e-w1', 'e-w2']],
].map(([title, lv, time, words, q, model, tips]) => ({ title, lv, time, words, q, model, tips }));

// ---------- IELTS-style speaking: [part, title, questions, seconds to prepare, seconds to speak, model answer, useful phrases] ----------
Z.speaking = [
[1, 'Công việc', ['Do you work or are you a student?', 'What do you like about your job?', 'Is there anything you would like to change about your job?'], 0, 90,
 'I work in the development department of a shoe factory. What I enjoy most is seeing a design become a real product, because I can hold the sample in my hand after a few weeks. If I could change one thing, I would like fewer meetings, so that I have more time to visit the production lines.', ['What I enjoy most is…', 'If I could change one thing, I would…', 'The main reason is that…']],
[1, 'Quê hương', ['Where is your hometown?', 'What is it famous for?', 'Would you like to live there in the future?'], 0, 90,
 'My hometown is a small town in the Mekong Delta. It is famous for fruit, especially mangoes, and for its floating market in the early morning. I would love to live there again when I am older, because life is quieter and my parents are there, but for now my career is in the city.', ['It is famous for…', 'I would love to…, but…', 'Compared to the city, …']],
[1, 'Thời gian rảnh', ['What do you do in your free time?', 'Do you prefer to spend free time alone or with others?', 'Did you have more free time when you were a child?'], 0, 90,
 'In my free time I usually go for a run or learn languages on my phone. I prefer spending time with a few close friends rather than big groups, because we can really talk. When I was a child I definitely had more free time, but I did not use it as wisely as I do now.', ['I usually…', 'I prefer… rather than…', 'When I was a child, I used to…']],
[1, 'Đồ ăn', ['What kind of food do you like?', 'Do you often cook at home?', 'Is there any food you did not like as a child but like now?'], 0, 90,
 'I love simple Vietnamese food like broken rice with grilled pork. On weekdays I rarely cook because I get home late, but on Sundays I cook for my family. As a child I hated bitter melon soup, but now I actually enjoy it, maybe because it reminds me of my grandmother.', ['On weekdays I rarely…', 'As a child I…, but now…', 'It reminds me of…']],
[2, 'Một kỹ năng học ở chỗ làm', ['Describe a skill you learned at work. You should say: what the skill is, who taught you, how you learned it, and explain why it is useful to you.'], 60, 120,
 'I would like to talk about reading technical drawings, which I learned in my first year at the factory. A senior technician called Mr Thach taught me. At first, the drawings looked like a mess of lines and numbers, so he gave me one simple shoe pattern every day and asked me to explain it back to him. After about two months I could read most drawings on my own. This skill is really useful because I can now spot mistakes before a sample is made, which saves both time and material. It also gave me the confidence to discuss problems directly with engineers from Taiwan.', ['I would like to talk about…', 'At first, … but after a while…', 'This skill is useful because…', 'Looking back, …']],
[2, 'Một nơi bạn thích đến', ['Describe a place you like to visit. You should say: where it is, how often you go there, what you do there, and explain why you like it.'], 60, 120,
 'One place I really like is a small café by the river, about ten minutes from my home. I go there almost every Saturday morning. Usually I order an iced coffee, sit at a table near the water and spend an hour reading or studying English. Sometimes I meet a friend there to chat. I like it because it is quiet and green, which is rare in a busy city. After a long week at the factory, it helps me relax and plan the week ahead. It feels like my own little escape.', ['One place I really like is…', 'I go there almost every…', 'What makes it special is…', 'It helps me…']],
[3, 'Công nghệ và việc làm', ['How has technology changed the way people work?', 'Will machines replace most workers in the future?', 'What skills will young people need for future jobs?'], 0, 150,
 'Technology has changed work enormously. For example, in my company we now approve samples through video calls instead of flying to meet customers. I do not think machines will replace most workers, but they will take over repetitive tasks, so people will move into jobs that need judgement and communication. That is why young people need to be good at learning new tools quickly, working in teams and, of course, speaking foreign languages.', ['For example, in my company…', 'I don’t think…, but…', 'That is why…', 'In the long run, …']],
[3, 'Môi trường', ['Whose responsibility is it to protect the environment?', 'Should companies pay more if they pollute?', 'What can ordinary people do every day?'], 0, 150,
 'I think protecting the environment is a shared responsibility, but governments and big companies have the most power. A factory can pollute a river far more than a family ever could, so yes, I believe companies that pollute should pay more, and that money should be used to clean up the damage. Ordinary people can still help with small habits, like sorting rubbish, saying no to plastic bags and using public transport when possible.', ['I think it is a shared responsibility, but…', 'A … can … far more than…', 'Small habits like…']],
].map(([part, title, q, prep, time, model, phrases]) => ({ part, title, q, prep, time, model, phrases }));

Z.res = [
 ['British Council LearnEnglish: tài nguyên miễn phí', 'https://learnenglish.britishcouncil.org/free-resources', 'Bài nghe, đọc, ngữ pháp và từ vựng theo trình độ A1 đến C1, hoàn toàn miễn phí.'],
 ['Forum Flash Study: công cụ', 'https://www.forumflashstudy.com/cong-cu', 'Tra từ, bảng IPA và luyện nói IELTS có chấm theo tiêu chí, giao diện tiếng Việt.'],
 ['Duolingo', '', 'Bài học ngắn mỗi ngày để giữ thói quen. Tải trên kho ứng dụng của điện thoại.'],
];

// ---------- words for the pet (animals) and the spirit tree (plants): [word, word, IPA, meaning, note] ----------
const gw = s => s.trim().split('\n').map(r => { const [t, p, v] = r.split('|'); return [t, t, `/${p}/`, v, '']; });
Z.pet = gw(`
cat|kæt|con mèo
dog|dɒɡ|con chó
bird|bɜːd|con chim
fish|fɪʃ|con cá
rabbit|ˈræbɪt|con thỏ
horse|hɔːs|con ngựa
cow|kaʊ|con bò
pig|pɪɡ|con lợn
chicken|ˈtʃɪkɪn|con gà
duck|dʌk|con vịt
tiger|ˈtaɪɡə|con hổ
monkey|ˈmʌŋki|con khỉ
elephant|ˈelɪfənt|con voi
snake|sneɪk|con rắn
frog|frɒɡ|con ếch
turtle|ˈtɜːtl|con rùa
bee|biː|con ong
butterfly|ˈbʌtəflaɪ|con bướm
dragon|ˈdræɡən|con rồng
fox|fɒks|con cáo`);
Z.plant = gw(`
tree|triː|cái cây
flower|ˈflaʊə|bông hoa
leaf|liːf|chiếc lá
root|ruːt|rễ cây
seed|siːd|hạt giống
grass|ɡrɑːs|cỏ
rose|rəʊz|hoa hồng
lotus|ˈləʊtəs|hoa sen
bamboo|bæmˈbuː|cây tre
rice|raɪs|lúa, gạo
mango|ˈmæŋɡəʊ|quả xoài
banana|bəˈnɑːnə|quả chuối
coconut|ˈkəʊkənʌt|quả dừa
pine|paɪn|cây thông
mushroom|ˈmʌʃrʊm|cây nấm
herb|hɜːb|cây thảo mộc`);

// ---------- story and labels per mode, merged into MODES by js/en/en-app.js ----------
Z.mode = {
 tt: {
  pitch: 'Vượt biển tới Hải Ngoại Các, học thứ ngôn ngữ của các tiên môn phương Tây. Vẫn cảnh giới, vẫn ải, vẫn đột phá.',
  npc: { el: ['Ellis tiên sinh', 'E', 'a3', 'Trưởng lão Hải Ngoại Các'] },
  realm: [['Tầng 1 · Luyện Âm', 'Nhập môn: 44 âm IPA của tiếng Anh'], ['Tầng 2 · Ngưng Ngữ', 'Chào hỏi, giờ giấc, văn phòng, nhà máy, họp'], ['Tầng 3 · Hành Tẩu', 'Ăn uống, mua sắm, đi lại, gia đình, nhà cửa'], ['Tầng 4 · Luận Đạo', 'Chủ đề IELTS: sức khỏe, môi trường, học tập, công nghệ']],
  w: { skip0: 'Đã đọc được IPA? Bỏ qua tầng 1', more: 'Tàng Kinh Các: viết và nói kiểu IELTS' },
  ob: { title: 'Hải Ngoại Các', hello: ['el', 'Bên kia biển là Hải Ngoại Các, nơi các tiên môn phương Tây truyền đạo bằng tiếng Anh. Mỗi âm là một câu chú, mỗi từ là một pháp khí. Con là A Minh, vượt biển tới đây để học, phải không?'],
   level: ['el', 'Con đã biết gì về tiếng Anh rồi?'], lvl0: 'Bắt đầu từ tầng 1: 44 âm IPA', lvl1: 'Bỏ qua tầng 1, vào thẳng Hải Ngoại Các' },
  story: {
   zv: ['Hai Mươi Tiếng Sóng', 'el', 'Ellis tiên sinh dẫn con ra bờ biển: “Tiếng Anh có 20 nguyên âm, như 20 tiếng sóng khác nhau. Nghe sai một tiếng sóng là ship hóa sheep, tàu hóa cừu.”', null, 'Tiên sinh đọc từng từ, con chọn đúng tiếng sóng.', 'Sóng đã thuận theo con. Tiếp theo là các phụ âm.'],
   zc: ['Hai Mươi Bốn Phù Ấn', 'el', '“Phụ âm là phù ấn, đi theo cặp: một ấn tĩnh, một ấn rung. Đặt tay lên cổ, thấy rung là ấn rung.” Ellis tiên sinh vẽ /θ/ lên cát.', null, 'Nghe phù ấn, chọn đúng ký hiệu.', 'Con đã đọc được bảng 44 âm. Cửa Hải Ngoại Các mở ra.'],
   e1: ['Cổng Các', 'el', 'Đệ tử giữ cổng hỏi tên và quê con. Ở đây, chào hỏi đúng lễ là bước đầu tu hành.', 0, 'Đệ tử giữ cổng thử con vài câu chào.', 'Con được ghi tên vào sổ môn.'],
   e2: ['Tháp Đồng Hồ', 'el', 'Trong Các có tháp đồng hồ đánh giờ tu luyện. Ai đọc sai giờ thì lỡ buổi giảng.', 0, 'Nghe giờ, nói số.', 'Con đã nắm giờ giấc trong Các.'],
   e3: ['Thư Phòng', 'el', 'Thư phòng đầy bút mực, sổ sách và thư tín gửi các tiên môn. Ellis tiên sinh giao con việc đầu tiên: trả lời một bức thư.', 0, 'Thử việc trong thư phòng.', 'Thư đã gửi đi đúng hạn.'],
   e4: ['Xưởng Luyện Hài', 'el', 'Hải Ngoại Các có xưởng luyện hài mây: đế, mũi, gót đều phải kiểm từng chiếc. Tiếng Anh của xưởng giống y như xưởng giày nơi con làm.', 0, 'Thợ cả kiểm tra con về đế, mẫu và màu.', 'Lô hài mây đầu tiên đạt chuẩn.'],
   e5: ['Nghị Sự Đường', 'el', 'Các trưởng lão họp ở Nghị Sự Đường. Muốn nói được, con phải biết đặt lịch, trình bày và hứa hẹn.', 0, 'Trình bày trước các trưởng lão.', 'Ý kiến của con được ghi vào biên bản.'],
   e6: ['Thực Đường', 'el', 'Xuống núi đói bụng, con ghé thực đường. Gọi món sai thì ăn nhầm món lạ.', 0, 'Gọi một bữa trọn vẹn.', 'Bụng no, đạo tâm vững.'],
   e7: ['Chợ Phiên', 'el', 'Chợ phiên ven cảng bán đủ thứ pháp khí. Mặc cả và so sánh là công phu của người đi chợ.', 0, 'Mua đúng món, đúng giá.', 'Con mua được món ưng ý.'],
   e8: ['Bến Cảng', 'el', 'Muốn đi tiên môn khác phải hỏi đường, mua vé, xem giờ thuyền.', 0, 'Hỏi đường và đặt chuyến đi.', 'Con lên thuyền đúng giờ.'],
   e9: ['Thư Nhà', 'el', 'Thư nhà gửi tới. Con kể với bạn đồng môn về gia đình và những ngày đã qua.', 0, 'Kể chuyện gia đình bằng thì quá khứ.', 'Bạn đồng môn hiểu thêm về con.'],
   e10: ['Động Phủ', 'el', 'Con được cấp một gian động phủ nhỏ. Sắp đặt và tả lại nơi ở của mình.', 0, 'Tả động phủ cho trưởng lão nghe.', 'Động phủ gọn gàng, tu luyện thuận lợi.'],
   e11: ['Y Các', 'el', 'Luyện công quá sức, con phải tới Y Các. Nói rõ chỗ đau thì mới được chữa đúng.', 0, 'Kể triệu chứng và nghe lời dặn.', 'Thân thể hồi phục, tu vi tăng.'],
   e12: ['Linh Mạch', 'el', 'Linh mạch quanh Các bị rác thải làm ô uế. Trưởng lão hỏi ý con về cách giữ gìn trời đất.', 0, 'Luận đạo về môi trường.', 'Linh mạch trong lành trở lại.'],
   e13: ['Tàng Thư Lâu', 'el', 'Tàng Thư Lâu giữ bí kíp học tập của muôn đời. Con chọn cách học hợp với mình.', 0, 'Bàn về cách học và thi cử.', 'Con tìm được con đường học của mình.'],
   e14: ['Thiên Cơ Các', 'el', 'Thiên Cơ Các chứa pháp bảo truyền tin ngàn dặm. Dùng đúng thì tiện, dùng sai thì mất bí mật.', 0, 'Luận về công nghệ và an toàn.', 'Con dùng pháp bảo một cách khôn ngoan.'],
   e15: ['Tâm Cảnh', 'el', 'Cửa ải cuối là tâm cảnh: nói được cảm xúc của mình bằng lời của người khác.', 0, 'Bày tỏ cảm xúc và ý kiến.', 'Tâm cảnh vững vàng. Con đã tốt nghiệp tầng này của Hải Ngoại Các.'],
  },
 },
 vd: {
  pitch: 'Từ email đầu tiên đến bài nói kiểu IELTS. Vượt từng chặng tiếng Anh ở chỗ làm, mở khóa thành tựu.',
  npc: { el: ['Cô Ellis', 'E', 'a3', 'Giáo viên tiếng Anh buổi tối'] },
  realm: [['Giai đoạn 1 · Phát âm', '44 âm IPA của tiếng Anh'], ['Giai đoạn 2 · Đi làm', 'Chào hỏi, giờ giấc, văn phòng, nhà máy, họp'], ['Giai đoạn 3 · Cuộc sống', 'Ăn uống, mua sắm, đi lại, gia đình, nhà cửa'], ['Giai đoạn 4 · Hướng tới IELTS', 'Sức khỏe, môi trường, học tập, công nghệ, cảm xúc']],
  w: { skip0: 'Đã đọc được IPA? Bỏ qua giai đoạn 1', more: 'Luyện viết và nói kiểu IELTS' },
  ob: { title: 'Hành trình tiếng Anh', hello: ['el', 'Chào bạn, mình là Ellis, giáo viên lớp tiếng Anh buổi tối. Bạn đi làm, cần viết email và họp với khách nước ngoài, và muốn hướng tới IELTS, đúng không?'],
   level: ['el', 'Bạn đã biết gì về tiếng Anh rồi?'], lvl0: 'Bắt đầu từ giai đoạn 1: 44 âm IPA', lvl1: 'Bỏ qua phát âm, vào thẳng bài đi làm' },
  story: {
   zv: ['Nguyên âm', 'el', 'Buổi đầu, cô Ellis viết ship và sheep lên bảng: “Hai từ chỉ khác độ dài nguyên âm mà nghĩa khác hẳn. Hôm nay mình học 20 nguyên âm.”', null, 'Nghe từ, chọn âm có trong từ.', 'Bạn đã nghe ra 20 nguyên âm.'],
   zc: ['Phụ âm', 'el', '“Phụ âm đi theo cặp, chỉ khác có rung hay không. Và nhớ đọc âm cuối nhé!”', null, 'Nghe từ, chọn đúng phụ âm.', 'Bạn đã đọc được cả bảng 44 âm.'],
   e1: ['Ngày đầu đi làm', 'el', 'Bạn gặp đồng nghiệp nước ngoài lần đầu và tự giới thiệu.', 0, 'Giới thiệu bản thân.', 'Mọi người đã biết tên bạn.'],
   e2: ['Đúng giờ', 'el', 'Lịch họp, giờ giao hàng, số đơn: số và giờ có mặt khắp nơi.', 0, 'Nghe và nói giờ, số.', 'Bạn không lỡ cuộc hẹn nào.'],
   e3: ['Văn phòng', 'el', 'Máy in, email, báo cáo: một ngày ở văn phòng bằng tiếng Anh.', 0, 'Xử lý việc văn phòng.', 'Báo cáo xong đúng hạn.'],
   e4: ['Xưởng giày', 'el', 'Khách hỏi về đế, mũi giày và màu mẫu. Bạn trả lời bằng tiếng Anh của ngành giày.', 0, 'Trả lời khách về mẫu giày.', 'Khách duyệt mẫu.'],
   e5: ['Họp và email', 'el', 'Đặt lịch họp, trình bày, hứa hẹn và nhắc việc qua email.', 0, 'Chủ trì một cuộc họp ngắn.', 'Cuộc họp kết thúc đúng giờ.'],
   e6: ['Bữa trưa', 'el', 'Đi ăn với khách: gọi món và nói chuyện nhỏ.', 0, 'Gọi món cho cả nhóm.', 'Bữa trưa vui vẻ.'],
   e7: ['Mua sắm', 'el', 'Mua quà cho đồng nghiệp: hỏi giá, so sánh, đổi size.', 0, 'Mua đúng món.', 'Quà được khen.'],
   e8: ['Công tác', 'el', 'Chuyến công tác đầu tiên: hỏi đường, đặt vé, ra sân bay.', 0, 'Lên kế hoạch chuyến đi.', 'Bạn tới nơi đúng giờ.'],
   e9: ['Gia đình', 'el', 'Đồng nghiệp hỏi về cuối tuần của bạn. Kể chuyện bằng thì quá khứ.', 0, 'Kể về cuối tuần.', 'Câu chuyện của bạn được lắng nghe.'],
   e10: ['Nhà mới', 'el', 'Bạn chuyển nhà và tả căn hộ mới cho bạn bè.', 0, 'Tả nhà của bạn.', 'Nhà mới đã ổn định.'],
   e11: ['Đi khám', 'el', 'Bị ốm khi đi công tác: nói triệu chứng và hiểu lời bác sĩ.', 0, 'Nói chuyện với bác sĩ.', 'Bạn khỏe lại.'],
   e12: ['Nhà máy xanh', 'el', 'Công ty muốn giảm rác thải. Bạn góp ý bằng tiếng Anh.', 0, 'Nêu ý kiến về môi trường.', 'Ý kiến của bạn được chọn.'],
   e13: ['Học tập', 'el', 'Bạn lên kế hoạch thi IELTS và nói về cách học.', 0, 'Bàn về học tập.', 'Kế hoạch học đã rõ ràng.'],
   e14: ['Công nghệ', 'el', 'Ứng dụng, mật khẩu, họp trực tuyến: an toàn khi làm việc trên mạng.', 0, 'Bàn về công nghệ.', 'Bạn dùng công nghệ khôn ngoan hơn.'],
   e15: ['Cảm xúc', 'el', 'Chặng cuối: nói về cảm xúc và bảo vệ ý kiến của mình.', 0, 'Bày tỏ cảm xúc và ý kiến.', 'Bạn đã đi hết chặng đường đầu tiên.'],
  },
 },
};
})();
