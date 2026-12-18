'use strict';
/* Vietnamese pack (for learners from abroad), v1. All words, sentences, explanations, readings, prompts and model answers
   are written for this app; explanations are in English. Word rows: word|English meaning|optional note.
   The p field shows each syllable's tone name, worked out from the tone marks. */
const toneOf = syl => { const d = syl.normalize('NFD');
  return ([['\u0300', 'huyền'], ['\u0301', 'sắc'], ['\u0309', 'hỏi'], ['\u0303', 'ngã'], ['\u0323', 'nặng']].find(([m]) => d.includes(m)) || [0, 'ngang'])[1]; };
const tonesOf = t => t.split(/\s+/).map(toneOf).join(' · ');
(() => {
const L = [
['v1', 1, 'Greetings', 'Say hello, thank you and sorry; give your name and country.', ['vg1', 'vg2'], `
xin chào|hello
chào|hi|Usually followed by a kinship word: chào anh, chào chị.
tạm biệt|goodbye
cảm ơn|thank you
xin lỗi|sorry; excuse me
không có gì|you're welcome (lit. it's nothing)
tên|name
tôi|I, me (neutral, polite)
bạn|you (a friend, someone your age)
là|to be (before a noun)|Only before nouns: Tôi là Anna. Never before adjectives.
người|person, people
Việt Nam|Vietnam
nước|country; water|The same word: context tells you which.
đến từ|to come from
rất vui|very glad
gặp|to meet
vâng|yes (polite, North)
dạ|yes (polite, South); also a polite “pardon?”
không|no; not`, [
['Xin chào, tôi tên là Minh.', 'Hello, my name is Minh.'],
['Rất vui được gặp bạn.', 'Nice to meet you.'],
['Bạn là người nước nào?', 'Which country are you from?'],
['Tôi đến từ Úc.', 'I come from Australia.'],
['Cảm ơn bạn. Tạm biệt!', 'Thank you. Goodbye!']]],
['v2', 1, 'Numbers and money', 'Count to a thousand, ask the price, read the money.', ['vg3'], `
một|one
hai|two
ba|three
bốn|four|After mươi, 4 is often tư: năm mươi tư (54).
năm|five; year
sáu|six
bảy|seven
tám|eight
chín|nine
mười|ten
mươi|tens (hai mươi = 20)|Ten alone is mười (falling tone); in 20, 30… it is mươi (level tone).
lăm|five (after mười or mươi: 15 = mười lăm)
mốt|one (after mươi: 21 = hai mươi mốt)
trăm|hundred
nghìn|thousand|In the South: ngàn.
bao nhiêu|how many, how much
tiền|money
đồng|dong (the currency)`, [
['Cái này bao nhiêu tiền?', 'How much is this?'],
['Năm mươi nghìn đồng.', 'Fifty thousand dong.'],
['Mười lăm cộng sáu là hai mươi mốt.', 'Fifteen plus six is twenty-one.'],
['Số điện thoại của bạn là gì?', 'What is your phone number?'],
['Một trăm nghìn, cảm ơn chị.', 'One hundred thousand, thank you.']]],
['v3', 1, 'Family', 'Name your family and use the right word for “you”.', ['vg4'], `
gia đình|family
bố|father|In the South: ba.
mẹ|mother|In the South: má.
anh|older brother; you (to a young man)
chị|older sister; you (to a young woman)
em|younger sibling; you (to someone younger)
ông|grandfather; Mr; you (to an old man)
bà|grandmother; Mrs; you (to an old woman)
con|child; I (speaking to your parents)
vợ|wife
chồng|husband
trai|male (con trai = son)
gái|female (con gái = daughter)
tuổi|years old, age
có|to have; there is
của|of, belonging to`, [
['Gia đình tôi có bốn người.', 'My family has four people.'],
['Đây là mẹ của tôi.', 'This is my mother.'],
['Chị ấy là chị gái tôi.', 'She is my older sister.'],
['Anh có con chưa?', 'Do you have children yet?'],
['Em trai tôi mười tám tuổi.', 'My younger brother is eighteen.']]],
['v4', 1, 'Time and days', 'Tell the time, name the days, say past and future.', ['vg5'], `
giờ|hour; o'clock
phút|minute
mấy|how many (small numbers); mấy giờ = what time
bây giờ|now
hôm nay|today
ngày mai|tomorrow
hôm qua|yesterday
sáng|morning
trưa|noon
chiều|afternoon
tối|evening
tuần|week
tháng|month
thứ hai|Monday (lit. day two)|Days are counted: thứ ba Tuesday … thứ bảy Saturday.
chủ nhật|Sunday
đã|past marker (before a verb)
đang|in progress (-ing)
sẽ|will (future)`, [
['Bây giờ là mấy giờ?', 'What time is it now?'],
['Bây giờ là ba giờ chiều.', 'It is three in the afternoon.'],
['Hôm qua tôi đã đi làm.', 'Yesterday I went to work.'],
['Ngày mai tôi sẽ nghỉ.', 'Tomorrow I will rest.'],
['Tôi đang ăn sáng.', 'I am having breakfast.']]],
['v5', 1, 'Food and drink', 'Order food, say what you like and how it tastes.', ['vg6', 'vg7'], `
ăn|to eat
uống|to drink
cơm|cooked rice; a meal
phở|pho (rice noodle soup)
bánh mì|bread; Vietnamese sandwich
cà phê|coffee
trà|tea|In the North also chè.
sữa|milk
đá|ice; stone
ngon|delicious
cay|spicy
ngọt|sweet
muốn|to want
cho|to give; cho tôi… = I'll have…
món|dish
bát|bowl|In the South: tô.
đói|hungry
no|full (after eating)`, [
['Cho tôi một bát phở.', 'One bowl of pho, please.'],
['Món này ngon quá!', 'This dish is so tasty!'],
['Tôi không ăn cay.', 'I don’t eat spicy food.'],
['Bạn muốn uống gì?', 'What would you like to drink?'],
['Một cà phê sữa đá, cảm ơn.', 'One iced milk coffee, thanks.']]],
['v6', 2, 'Shopping', 'Ask prices, bargain, choose size and colour.', ['vg8', 'vg3'], `
mua|to buy
bán|to sell
đắt|expensive
rẻ|cheap
bớt|to lower the price
chợ|market
cửa hàng|shop
áo|shirt, top
quần|trousers
giày|shoes
đôi|pair
cái|classifier for most objects
chiếc|classifier for single items (vehicles, one shoe)
màu|colour
đỏ|red
xanh|blue; green|One word for both: xanh dương (blue), xanh lá (green).
trắng|white
đen|black`, [
['Cái áo này bao nhiêu?', 'How much is this shirt?'],
['Đắt quá! Bớt cho tôi được không?', 'Too expensive! Can you lower the price?'],
['Tôi muốn mua một đôi giày đen.', 'I want to buy a pair of black shoes.'],
['Chợ Bến Thành ở đâu?', 'Where is Ben Thanh market?'],
['Có màu khác không?', 'Do you have another colour?']]],
['v7', 2, 'Directions and transport', 'Ask the way, take a bus or a motorbike taxi.', ['vg9'], `
đi|to go
đến|to arrive, to come to
ở|at, in; to live, to be located
đâu|where
đường|road, street
rẽ|to turn
trái|left
phải|right; must
thẳng|straight
gần|near
xa|far
xe máy|motorbike
xe buýt|bus
tàu hỏa|train
máy bay|plane
sân bay|airport
dừng|to stop
bằng|by, with (đi bằng xe buýt)`, [
['Nhà vệ sinh ở đâu?', 'Where is the toilet?'],
['Đi thẳng rồi rẽ trái.', 'Go straight, then turn left.'],
['Sân bay có xa không?', 'Is the airport far?'],
['Tôi đi làm bằng xe máy.', 'I go to work by motorbike.'],
['Anh dừng ở đây nhé.', 'Please stop here.']]],
['v8', 2, 'House and home', 'Describe your home and the things in it.', ['vg10'], `
nhà|house, home
phòng|room
bếp|kitchen
giường|bed
bàn|table
ghế|chair
cửa|door
cửa sổ|window
tầng|floor, storey
căn hộ|apartment
sống|to live
thuê|to rent
sạch|clean
bẩn|dirty
rộng|spacious, wide
nhỏ|small
này|this (after the noun)
kia|that (over there)`, [
['Nhà tôi có ba phòng.', 'My house has three rooms.'],
['Phòng này rộng và sạch.', 'This room is spacious and clean.'],
['Tôi đang thuê một căn hộ nhỏ.', 'I am renting a small apartment.'],
['Cái ghế kia của ai?', 'Whose chair is that?'],
['Tôi sống ở tầng năm.', 'I live on the fifth floor.']]],
['v9', 2, 'Weather and seasons', 'Talk about the weather and the seasons, north and south.', ['vg7'], `
trời|sky; the weather
thời tiết|weather
nóng|hot
lạnh|cold
mát|cool
ấm|warm
mưa|rain; to rain
nắng|sunny; sunshine
gió|wind
bão|storm
khô|dry
mùa|season
mùa xuân|spring
mùa hè|summer
mùa thu|autumn
mùa đông|winter
sắp|about to
độ|degree`, [
['Hôm nay trời nóng quá!', 'It is so hot today!'],
['Trời sắp mưa.', 'It is about to rain.'],
['Miền Nam có hai mùa: mùa mưa và mùa khô.', 'The South has two seasons: rainy and dry.'],
['Mùa đông ở Hà Nội khá lạnh.', 'Winter in Hanoi is quite cold.'],
['Ba mươi lăm độ, nóng lắm.', 'Thirty-five degrees, very hot.']]],
['v10', 2, 'Body and health', 'Say where it hurts and understand the doctor.', ['vg12'], `
đầu|head
bụng|stomach, belly
tay|hand, arm
chân|leg, foot
mắt|eye
răng|tooth
đau|to hurt, ache
ốm|sick|In the South: bệnh.
bị|to suffer (something bad): bị ốm = be sick
sốt|fever
ho|cough
thuốc|medicine
bác sĩ|doctor
bệnh viện|hospital
khỏe|healthy, well
mệt|tired
nghỉ|to rest; day off`, [
['Tôi bị đau đầu.', 'I have a headache.'],
['Bạn có khỏe không?', 'How are you? (lit. Are you well?)'],
['Tôi khỏe, cảm ơn.', 'I am well, thank you.'],
['Hôm nay em mệt, em xin nghỉ một ngày ạ.', 'I am tired today, may I take a day off? (respectful)'],
['Bác sĩ cho tôi thuốc ho.', 'The doctor gave me cough medicine.']]],
['v11', 3, 'Feelings and opinions', 'Say how you feel and what you think.', ['vg11', 'vg7'], `
vui|happy, fun
buồn|sad
giận|angry
sợ|afraid
thích|to like
yêu|to love
ghét|to hate
nhớ|to miss; to remember
lo|to worry
ngạc nhiên|surprised
hy vọng|to hope
nghĩ|to think
thấy|to see; to feel, find
hạnh phúc|happy (deep, lasting)
chán|bored; boring
tiếc|to regret; what a pity
vì|because
nhưng|but`, [
['Tôi rất thích tiếng Việt.', 'I really like Vietnamese.'],
['Tôi nhớ gia đình.', 'I miss my family.'],
['Bạn thấy thế nào?', 'How do you find it? / What do you think?'],
['Đừng lo!', 'Don’t worry!'],
['Tôi nghĩ là ngày mai trời đẹp.', 'I think the weather will be nice tomorrow.']]],
['v12', 3, 'Work and study', 'Talk about your job, your school and your week.', ['vg2', 'vg9'], `
làm việc|to work
công ty|company
văn phòng|office
học|to study, learn
trường|school
lớp|class
giáo viên|teacher
sinh viên|university student
học sinh|school pupil
nghề|job, profession
họp|meeting; to meet
bận|busy
rảnh|free (not busy)
bài tập|exercise, homework
thi|exam; to take an exam
kỳ nghỉ|holiday break`, [
['Bạn làm nghề gì?', 'What do you do for a living?'],
['Tôi là giáo viên tiếng Anh.', 'I am an English teacher.'],
['Hôm nay tôi bận, ngày mai tôi rảnh.', 'I am busy today; tomorrow I am free.'],
['Chiều nay công ty có họp.', 'The company has a meeting this afternoon.'],
['Tuần sau tôi thi.', 'I have an exam next week.']]],
['v13', 3, 'Travel and regions', 'North, Centre and South: plan a trip around Vietnam.', ['vg10'], `
du lịch|to travel; tourism
miền|region
miền Bắc|the North
miền Trung|the Centre
miền Nam|the South
biển|sea
núi|mountain
sông|river
đảo|island
vịnh|bay
thành phố|city
làng|village
bản|village (of upland peoples)
khách sạn|hotel
vé|ticket
đặt|to book
đẹp|beautiful
nổi tiếng|famous`, [
['Vịnh Hạ Long rất nổi tiếng.', 'Ha Long Bay is very famous.'],
['Tôi muốn đi du lịch miền Trung.', 'I want to travel to the Centre.'],
['Huế ở miền Trung.', 'Hue is in the Centre.'],
['Tôi đặt vé đi Đà Lạt.', 'I booked a ticket to Da Lat.'],
['Ở đây có núi, có biển, đẹp lắm.', 'There are mountains and sea here, very beautiful.']]],
['v14', 3, 'Tết and festivals', 'Wish people well and understand Tết customs.', ['vg12', 'vg7'], `
Tết|Lunar New Year
lễ hội|festival
chúc|to wish
năm mới|new year
chúc mừng|congratulations; to congratulate
lì xì|lucky money (in a red envelope)
bánh chưng|square sticky rice cake
hoa đào|peach blossom (North)
hoa mai|yellow apricot blossom (South)
pháo hoa|fireworks
về quê|to go back to your home town
thăm|to visit
may mắn|luck; lucky
sức khỏe|health
gói|to wrap`, [
['Chúc mừng năm mới!', 'Happy New Year!'],
['Chúc bạn sức khỏe và may mắn.', 'I wish you health and luck.'],
['Tết này tôi về quê.', 'This Tết I am going back to my home town.'],
['Trẻ em được lì xì.', 'Children get lucky money.'],
['Cả nhà cùng gói bánh chưng.', 'The whole family wraps bánh chưng together.']]],
['v15', 3, 'Peoples and culture', 'Words to meet the 54 ethnic groups: clothing, houses, music, custom.', ['vg8', 'vg1'], `
dân tộc|ethnic group, people
văn hóa|culture
trang phục|traditional clothing
thổ cẩm|brocade (hand-woven patterned cloth)
dệt|to weave
nhà sàn|stilt house
cồng chiêng|gongs
khèn|khèn, a bamboo mouth organ
ruộng bậc thang|terraced rice fields
phong tục|custom
truyền thống|tradition; traditional
tiếng|language; sound|tiếng Việt = the Vietnamese language.
ngôn ngữ|language
chợ phiên|weekly market (in the uplands)
già làng|village elder
cộng đồng|community
kể chuyện|to tell a story`, [
['Việt Nam có năm mươi tư dân tộc.', 'Vietnam has 54 ethnic groups.'],
['Nhiều dân tộc ở vùng núi sống trong nhà sàn.', 'Many peoples in the mountains live in stilt houses.'],
['Chị ấy mặc trang phục truyền thống.', 'She is wearing traditional clothing.'],
['Thổ cẩm được dệt bằng tay.', 'Brocade is woven by hand.'],
['Già làng kể chuyện cho chúng tôi nghe.', 'The village elder tells us a story.']]],
];
const words = [], sents = [], lessons = [];
L.forEach(([id, lv, name, goal, grammar, block, ss]) => {
  const ws = block.trim().split('\n').map((row, i) => { const [t, v, m] = row.split('|'); const w = { id: `${id}_${i}`, t, s: t, p: tonesOf(t), v, l: id }; if (m) w.m = m; words.push(w); return w.id; });
  const sids = ss.map(([t, v], i) => { const s = { id: `${id}s${i}`, t, s: t, v, l: id }; sents.push(s); return s.id; });
  lessons.push({ id, lv, name, goal, words: ws, sents: sids, grammar });
});
window.ZH = { words, sents, lessons };
})();
(() => {
const Z = window.ZH, eg = (...rows) => rows.map(([t, v]) => ({ t, s: t, v }));
Z.grammar = Object.fromEntries([
['vg1', 'là: “to be” before a noun', 'Use là to link two nouns: Tôi là sinh viên (I am a student). Never put là before an adjective: Tôi mệt (I am tired), not Tôi là mệt. Negative: không phải là.', ['Tôi là người Anh.', 'I am English.'], ['Anh ấy không phải là bác sĩ.', 'He is not a doctor.']],
['vg2', 'Questions: có … không?, gì, ai, đâu', 'Yes/no questions wrap the verb or adjective: có … không? Answer có (yes) or không (no). Question words stay where the answer goes: Bạn tên là gì? (lit. you name is what?)', ['Bạn có đói không?', 'Are you hungry?'], ['Anh ấy là ai?', 'Who is he?']],
['vg3', 'Numbers: mười, mươi, lăm, mốt, tư', 'Ten is mười, but the tens are mươi: hai mươi (20). After mười or mươi, 5 becomes lăm (15 mười lăm). After mươi, 1 becomes mốt (21) and 4 is often tư (54 năm mươi tư).', ['Mười lăm nghìn đồng.', 'Fifteen thousand dong.'], ['Việt Nam có năm mươi tư dân tộc.', 'Vietnam has 54 ethnic groups.']],
['vg4', 'Pronouns are family words', 'Vietnamese picks “I” and “you” by age: an older man is anh, an older woman chị, someone younger em, much older ông or bà. You call yourself by the matching word (em when speaking to an anh). Add ấy for he or she: anh ấy, chị ấy.', ['Chị ơi, cho em hỏi.', 'Excuse me (to an older woman), may I ask?'], ['Anh ấy là bạn tôi.', 'He is my friend.']],
['vg5', 'Time markers: đã, đang, sẽ', 'Verbs never change form. Put đã (past), đang (in progress) or sẽ (future) before the verb, or simply use a time word: Hôm qua tôi đi chợ.', ['Tôi đã ăn rồi.', 'I have already eaten.'], ['Ngày mai tôi sẽ gọi bạn.', 'I will call you tomorrow.']],
['vg6', 'Adjectives come after the noun', 'The describing word follows the noun: cà phê đen (black coffee), nhà lớn (big house). Adjectives act like verbs, so they need no là: Phở ngon (Pho is tasty).', ['Tôi thích áo trắng.', 'I like white shirts.'], ['Món này rất cay.', 'This dish is very spicy.']],
['vg7', 'Very: rất, quá, lắm', 'rất goes before the adjective: rất ngon. quá goes after, often as an exclamation: ngon quá! lắm goes after in everyday speech: ngon lắm. Use only one at a time.', ['Hôm nay nóng quá!', 'It is so hot today!'], ['Phở này ngon lắm.', 'This pho is really good.']],
['vg8', 'Classifiers: cái, con, chiếc, quyển', 'Between a number (or này, kia) and a noun, put a classifier: cái for most objects, con for animals, chiếc for single items such as vehicles, quyển for books: hai con mèo (two cats).', ['Tôi muốn mua hai cái áo.', 'I want to buy two shirts.'], ['Chiếc xe này của tôi.', 'This motorbike is mine.']],
['vg9', 'Where and how: ở, bằng', 'ở means at or in and comes after the verb: Tôi sống ở Hà Nội. bằng means by or with: đi bằng xe buýt. Ask with ở đâu (where) and bằng gì (by what).', ['Bạn làm việc ở đâu?', 'Where do you work?'], ['Tôi đi bằng tàu hỏa.', 'I go by train.']],
['vg10', 'This and that: này, kia, đó', 'Pointing words go after the noun: nhà này (this house), người kia (that person over there), ngày đó (that day).', ['Quyển sách này hay lắm.', 'This book is really good.'], ['Ai ở trong phòng kia?', 'Who is in that room?']],
['vg11', 'Not yet and already: chưa, rồi', 'chưa means not yet; rồi means already. Ask with … chưa?: Bạn ăn cơm chưa? Answer Rồi (yes, already) or Chưa (not yet).', ['Bạn có gia đình chưa?', 'Are you married yet?'], ['Tôi đến rồi.', 'I have arrived.']],
['vg12', 'Polite words: ạ, nhé, nhỉ, ơi', 'ạ at the end makes a sentence respectful: Cảm ơn bác ạ. nhé softens a suggestion: Đi nhé! nhỉ asks for agreement: Đẹp nhỉ? ơi calls someone: Em ơi!', ['Chào cô ạ.', 'Hello, madam (respectful).'], ['Mai gặp nhé!', 'See you tomorrow!']],
].map(([id, title, ex, ...egs]) => [id, { title, ex, eg: eg(...egs) }]));

Z.readings = [
['v1', 'At the café', [['Chào chị, em tên là Anna.', 'Hello (to an older woman), my name is Anna.'], ['Em đến từ Đức.', 'I come from Germany.'], ['Cho em một cà phê sữa đá nhé.', 'One iced milk coffee for me, please.']],
  [['Where is Anna from?', ['Germany', 'France', 'Vietnam'], 0], ['What does Anna order?', ['Tea', 'Iced milk coffee', 'Pho'], 1]]],
['v3', 'My family', [['Gia đình tôi có năm người.', 'My family has five people.'], ['Bố mẹ tôi sống ở Đà Nẵng.', 'My parents live in Da Nang.'], ['Tôi có một chị gái và một em trai.', 'I have an older sister and a younger brother.']],
  [['How many people are in the family?', ['Three', 'Four', 'Five'], 2], ['Where do the parents live?', ['Hà Nội', 'Đà Nẵng', 'Huế'], 1]]],
['v7', 'The way to the market', [['Xin lỗi, chợ ở đâu ạ?', 'Excuse me, where is the market?'], ['Chị đi thẳng, rồi rẽ phải.', 'Go straight, then turn right.'], ['Chợ gần lắm, đi bộ năm phút.', 'The market is very near, a five-minute walk.']],
  [['Which way do you turn?', ['Left', 'Right', 'Back'], 1], ['How far is the market?', ['A five-minute walk', 'Five kilometres', 'Fifty minutes'], 0]]],
['v14', 'Tết at home', [['Tết này tôi về quê.', 'This Tết I am going back to my home town.'], ['Mẹ tôi gói bánh chưng.', 'My mother wraps bánh chưng.'], ['Trẻ em được lì xì và rất vui.', 'The children get lucky money and are very happy.']],
  [['What does the mother make?', ['Bánh chưng', 'Phở', 'Bánh mì'], 0], ['Who gets lucky money?', ['Parents', 'Children', 'Teachers'], 1]]],
['v15', 'A visit to the uplands', [['Chúng tôi đến một bản ở vùng núi.', 'We came to a village in the mountains.'], ['Người dân sống trong nhà sàn.', 'The people live in stilt houses.'], ['Các chị dệt thổ cẩm rất đẹp.', 'The women weave beautiful brocade.']],
  [['Where do the people live?', ['Stilt houses', 'Apartments', 'Boats'], 0], ['What do the women weave?', ['Brocade', 'Baskets', 'Fishing nets'], 0]]],
].map(([u, title, lines, qs]) => ({ u, title, lines: lines.map(([t, v]) => ({ t: t + ' ', s: t + ' ', v })), qs: qs.map(([q, o, a]) => ({ q, o, a })) }));

// ---------- sounds: [symbol, example word, tip]; the app reads the example word aloud ----------
const snd = (g, rows) => ({ g, items: rows.map(([k, c, tip]) => ({ k: `/${k}/`, c, cs: c, p: `/${k}/`, tip })) });
Z.snd = [
snd('Six tones', [
 ['ngang', 'ma', 'Level: flat and mid, no mark. ma = ghost.'], ['huyền', 'mà', 'Falling: low and soft (grave mark). mà = but.'],
 ['sắc', 'má', 'Rising: goes up high (acute mark). má = mother (South), cheek.'], ['hỏi', 'mả', 'Dipping: falls then rises (hook mark). mả = tomb.'],
 ['ngã', 'mã', 'Broken rising: rises with a catch in the voice (tilde). mã = horse (in old words), code.'], ['nặng', 'mạ', 'Heavy: short, low, cut off (dot below). mạ = rice seedling.']]),
snd('Single vowels', [
 ['a', 'ba', 'Open a as in “father”. ba = three.'], ['ă', 'ăn', 'A short, clipped a. ăn = to eat.'], ['â', 'cần', 'Short, like the u in “but”. cần = to need.'],
 ['e', 'em', 'Open e as in “bed”. em = younger sibling.'], ['ê', 'đêm', 'Closed e as in “they”, without the glide. đêm = night.'], ['i', 'đi', 'ee as in “see”. đi = to go.'],
 ['y', 'ly', 'The same sound as i. ly = glass.'], ['o', 'to', 'Open o as in “law”. to = big.'], ['ô', 'cô', 'Closed o as in “go”, without the glide. cô = aunt, Miss.'],
 ['ơ', 'mơ', 'Like the e in “the”, held. mơ = to dream.'], ['u', 'thu', 'oo as in “too”. thu = autumn.'], ['ư', 'thư', 'Say oo with flat, unrounded lips. thư = letter.']]),
snd('Vowel pairs', [
 ['ai', 'hai', 'hai = two.'], ['ao', 'cao', 'cao = tall.'], ['au', 'sau', 'sau = after.'], ['ay', 'tay', 'Shorter a than ai. tay = hand.'], ['âu', 'đâu', 'đâu = where.'],
 ['ây', 'đây', 'đây = here.'], ['oi', 'nói', 'nói = to speak.'], ['ôi', 'tôi', 'tôi = I.'], ['ơi', 'bơi', 'bơi = to swim.'], ['ui', 'vui', 'vui = happy.'],
 ['ưa', 'mưa', 'mưa = rain.'], ['ia', 'kia', 'kia = that.'], ['iê', 'tiền', 'iê before a final consonant. tiền = money.'], ['uô', 'muốn', 'muốn = to want.'], ['ươ', 'nước', 'nước = water.']]),
snd('First consonants', [
 ['b', 'ba', 'Like English b, a little softer.'], ['c', 'cá', 'k without a puff of air. cá = fish.'], ['d', 'da', 'z in the North, y in the South. da = skin.'],
 ['đ', 'đi', 'A firm d, as in “dog”.'], ['g', 'gà', 'A soft g from the throat. gà = chicken.'], ['h', 'hai', 'As in “hi”.'], ['k', 'kem', 'Same as c, used before e, ê, i, y. kem = ice cream.'],
 ['l', 'lá', 'lá = leaf.'], ['m', 'mẹ', 'mẹ = mother.'], ['n', 'nam', 'nam = south; male.'], ['r', 'ra', 'z in the North; a rolled or English-like r in much of the South. ra = to go out.'],
 ['s', 'sáu', 's in the North; often sh in the South. sáu = six.'], ['t', 'tôi', 't without a puff of air.'], ['v', 'vui', 'v in the North; often y in the South.'], ['x', 'xa', 'Always s. xa = far.']]),
snd('Two-letter consonants and endings', [
 ['ch', 'cha', 'Like ch in “church” but softer. cha = father.'], ['gh', 'ghế', 'Same as g, used before e, ê, i. ghế = chair.'], ['gi', 'giờ', 'z in the North, y in the South. giờ = hour.'],
 ['kh', 'không', 'A breathy k, like ch in Scottish “loch”.'], ['ng', 'ngủ', 'The ng of “sing”, but at the start. ngủ = to sleep.'], ['ngh', 'nghe', 'Same as ng, before e, ê, i. nghe = to listen.'],
 ['nh', 'nhà', 'Like ny in “canyon”. nhà = house.'], ['ph', 'phở', 'Always f.'], ['qu', 'quê', 'kw. quê = home town.'], ['th', 'thư', 't with a puff of air, never the English th.'],
 ['tr', 'trà', 'ch in the North; a retroflex tr in the South.'], ['-c', 'các', 'Final c: stop the sound at the back, no release.'], ['-ch', 'sách', 'Final ch: stop the sound further forward. sách = book.'],
 ['-nh', 'anh', 'Final nh after a, ê, i.'], ['-ng', 'sông', 'Final ng. sông = river.'], ['-p', 'đẹp', 'Close the lips and stop, no puff. đẹp = beautiful.'], ['-t', 'một', 'Touch the tongue and stop, no puff. một = one.']]),
];
Z.sndIntro = [
 'Vietnamese has <b>six tones</b>. The same syllable with a different tone is a different word, so the tone mark is part of the spelling. In much of the South, hỏi and ngã sound the same.',
 'Vietnamese writes vowels with extra marks: ă â ê ô ơ ư are separate letters, not tones. Each letter keeps one sound wherever it appears.',
 'Two vowels together glide from the first to the second in one beat.',
 'Most first consonants sound close to English. Watch d, đ, r, s and v: they differ between North and South.',
 'Two-letter consonants count as one sound. Final p, t and c are never released: stop the air and let the silence finish the word.'];
Z.sndTip = [['v-tone', 'v-hn'], ['v-vow'], ['v-vow'], ['v-dz', 'v-hn'], ['v-end']];
Z.minpairs = [
 [0, 'ma', 'má', 'ngang – sắc'], [0, 'mả', 'mã', 'hỏi – ngã'], [0, 'bàn', 'bán', 'table – to sell'], [0, 'tôi', 'tối', 'I – evening'],
 [1, 'thu', 'thư', 'u – ư'], [1, 'cô', 'co', 'ô – o'], [1, 'tem', 'têm', 'e – ê'],
 [3, 'tôi', 'đôi', 't – đ'], [3, 'xa', 'sa', 'x – s'], [3, 'ba', 'va', 'b – v'],
 [4, 'tan', 'tang', 'final n – ng'], [4, 'mát', 'mác', 'final t – c'], [4, 'nhà', 'ngà', 'nh – ng'],
].map(([g, a, b, n]) => ({ g, a, b, n }));

// ---------- tips: [id, group, title, text] ----------
Z.tipG = [['vsnd', 'Pronunciation'], ['vgram', 'Grammar'], ['vtalk', 'Speaking'], ['vstudy', 'How to learn']];
Z.tips = [
 ['v-tone', 'vsnd', 'Six tones in one chant', 'ma, mà, má, mả, mã, mạ: ghost, but, mother, tomb, horse, rice seedling. Say the six as one chant every day until the melody sticks.'],
 ['v-hn', 'vsnd', 'North and South', 'Hanoi speech keeps all six tones; in the South hỏi and ngã merge, and d, gi, v often sound like y. Both are correct: pick one model and stay with it.'],
 ['v-vow', 'vsnd', 'Hats and hooks are letters', 'The marks on ă â ê ô ơ ư make new letters, not tones. One syllable can carry one of them plus one tone mark: ở, ướt, tiếng.'],
 ['v-dz', 'vsnd', 'đ or d?', 'đ with a bar is a firm d as in “dog”. Plain d sounds like z in the North and y in the South: da = skin.'],
 ['v-end', 'vsnd', 'Silent endings', 'Final p, t and c are not released: close your lips or tongue and stop the air. If you can hear a puff, it is too strong.'],
 ['e-g2', 'vgram', 'No tenses, just time words', 'Verbs never change. Add a time word (hôm qua, ngày mai) or đã, đang, sẽ before the verb.'],
 ['v-pron', 'vgram', 'Choosing “you”', 'When unsure, say anh to a man and chị to a woman about your age, and em to someone clearly younger, such as a waiter. bạn works among friends.'],
 ['v-adj', 'vgram', 'No là before adjectives', 'Tôi đói, not Tôi là đói. là only links two nouns.'],
 ['e-s1', 'vtalk', 'Answer, then add one detail', 'Give the short answer, then a reason: Tôi thích Hà Nội, vì đồ ăn ngon.'],
 ['e-s2', 'vtalk', 'Linking words keep you going', 'Join ideas with vì (because), nhưng (but), nên (so), sau đó (then). Còn tôi thì… (as for me…) buys time to think.'],
 ['e-say', 'vtalk', 'Shadowing', 'Play a sentence, then speak at the same time as the voice. Copy the melody of the tones, not only the words.'],
 ['e-say2', 'vtalk', 'Record yourself', 'Record, listen back, and compare each tone with the model. Fix one tone a day.'],
 ['v-ask', 'vtalk', 'Ask politely', 'Start with Cho tôi hỏi… (may I ask…) and end with ạ when you speak to older people.'],
 ['v-daily', 'vstudy', 'Ten minutes a day', 'Short daily practice beats one long session a week. The daily set takes about ten minutes.'],
 ['v-label', 'vstudy', 'Label your room', 'Put notes on things at home: cửa, bàn, ghế, giường. You read them every day without trying.'],
].map(([id, g, t, x]) => ({ id, g, t, x }));

Z.writing = [
['Introduce yourself', 1, 8, 30, 'Write four or five sentences in Vietnamese: your name, where you are from, your job, and why you learn Vietnamese.',
 'Xin chào, tôi tên là Anna. Tôi là người Đức. Tôi là giáo viên tiếng Anh ở Hà Nội. Tôi học tiếng Việt vì tôi muốn nói chuyện với học sinh và hàng xóm. Tôi rất thích đồ ăn Việt Nam.', ['v-adj']],
['A message to a friend', 1, 8, 30, 'Write a message inviting a friend to eat phở this Saturday. Say the time and the place.',
 'Chào Minh, thứ bảy này bạn rảnh không? Mình đi ăn phở nhé. Mười hai giờ trưa ở quán phở gần nhà mình. Mình mời! Hẹn gặp bạn nhé.', ['v-pron']],
['My weekend', 2, 12, 50, 'Write about last weekend: where you went, what you ate and how you felt. Use đã or time words.',
 'Cuối tuần trước tôi đã đi Ninh Bình với hai người bạn. Chúng tôi đi xe buýt khoảng hai tiếng. Ở đó có núi, sông và ruộng lúa rất đẹp. Buổi trưa chúng tôi ăn cơm dê, hơi lạ nhưng ngon lắm. Tôi thấy mệt nhưng rất vui.', ['e-g2']],
['A festival in my country', 3, 15, 70, 'Describe a festival from your country for a Vietnamese friend: when it is, what people do and eat, and how it compares with Tết.',
 'Ở nước tôi, lễ hội lớn nhất là Giáng sinh, vào ngày hai mươi lăm tháng mười hai. Mọi người về nhà với gia đình, trang trí cây thông và tặng quà cho nhau. Chúng tôi ăn gà tây và bánh ngọt. Giống như Tết, đây là dịp gia đình đoàn tụ. Nhưng Tết dài hơn và có lì xì, còn Giáng sinh thì có quà.', ['e-s2']],
].map(([title, lv, time, words, q, model, tips]) => ({ title, lv, time, words, q, model, tips }));
Z.speaking = [
[1, 'About you', ['Bạn tên là gì?', 'Bạn đến từ đâu?', 'Bạn làm nghề gì?'], 0, 60,
 'Tôi tên là Tom. Tôi đến từ Úc. Tôi làm kỹ sư ở Thành phố Hồ Chí Minh.', ['Tôi tên là…', 'Tôi đến từ…', 'Tôi làm…']],
[1, 'Food', ['Bạn thích món ăn Việt Nam nào?', 'Bạn có ăn cay được không?', 'Bạn thường ăn sáng ở đâu?'], 0, 60,
 'Tôi thích bún chả nhất. Tôi ăn cay được một chút. Buổi sáng tôi thường ăn bánh mì ở gần nhà.', ['Tôi thích … nhất.', '… được một chút.', 'Tôi thường…']],
[2, 'A place you like in Vietnam', ['Describe a place in Vietnam you like: where it is, what you can do there, and why you like it.'], 60, 120,
 'Tôi rất thích Hội An. Hội An ở miền Trung, gần Đà Nẵng. Ở đó có phố cổ với nhiều đèn lồng, buổi tối rất đẹp. Bạn có thể đi bộ, ăn cao lầu và may áo dài. Tôi thích Hội An vì yên tĩnh và người dân rất thân thiện.', ['… ở miền…', 'Ở đó có…', 'Tôi thích … vì…']],
[2, 'A custom you find interesting', ['Talk about a Vietnamese custom, or a custom of one of the ethnic groups, that you find interesting.'], 60, 120,
 'Tôi thấy chợ phiên ở vùng núi phía Bắc rất thú vị. Mỗi tuần một lần, người dân nhiều bản đến chợ để mua bán, gặp bạn bè và ăn uống. Nhiều người mặc trang phục truyền thống rất đẹp. Với tôi, chợ phiên không chỉ để mua bán mà còn là nơi gặp gỡ.', ['Tôi thấy … rất thú vị.', 'Mỗi tuần một lần…', '… không chỉ … mà còn…']],
].map(([part, title, q, prep, time, model, phrases]) => ({ part, title, q, prep, time, model, phrases }));
Z.res = [
 ['Wikipedia: Vietnamese alphabet', 'https://en.wikipedia.org/wiki/Vietnamese_alphabet', 'Letters, tone marks and spelling rules, in English.'],
 ['Wikipedia: Vietnamese language', 'https://en.wikipedia.org/wiki/Vietnamese_language', 'History, dialects and grammar overview, in English.'],
];

// ---------- words for the pet (animals) and the spirit tree (plants): [word, word, tones, meaning, note] ----------
const gw = s => s.trim().split('\n').map(r => { const [t, v] = r.split('|'); return [t, t, tonesOf(t), v, '']; });
Z.pet = gw(`
con chó|dog
con mèo|cat
con gà|chicken
con vịt|duck
con trâu|water buffalo
con bò|cow
con lợn|pig
con cá|fish
con chim|bird
con ngựa|horse
con voi|elephant
con khỉ|monkey
con rùa|turtle
con hổ|tiger
con thỏ|rabbit
con ong|bee
con bướm|butterfly
con rồng|dragon`);
Z.plant = gw(`
cây|tree, plant
hoa|flower
lúa|rice plant
tre|bamboo
sen|lotus
hoa đào|peach blossom
hoa mai|yellow apricot blossom
chuối|banana
dừa|coconut
xoài|mango
cam|orange
rau|vegetables
cỏ|grass
lá|leaf
rễ|root
quả|fruit
chè|tea plant
ngô|corn`);

// ---------- labels that differ from the English pack ----------
Z.lab = { 'Từ tiếng Anh': 'Vietnamese word', 'Bảng IPA': 'Tones and letters', 'IELTS': 'Write and speak', 'IE': 'Vi',
  'Viết kiểu IELTS': 'Timed writing', 'Nói kiểu IELTS': 'Timed speaking', 'Nghe âm IPA': 'Hear the tone', 'Viết và nói kiểu IELTS': 'Timed writing and speaking',
  'Đề IELTS chỉ có 1 bài mỗi lượt.': 'Writing and speaking come one prompt per round.', 'Gõ từ tiếng Anh hoặc nghĩa tiếng Việt.': 'Type a Vietnamese word or an English meaning.',
  'Tự chấm theo 4 tiêu chí IELTS': 'Check yourself on 4 points', 'học tiếng Anh': 'học tiếng Việt', 'Đã đọc được phiên âm IPA': 'Đã biết 6 thanh và bảng chữ',
  ielts: 'Writing and speaking prompts written for this app, timed, with a model answer. Speaking is not scored by the app: record yourself, listen back and compare with the model.' };
Z.crit = ['Answers every part of the task', 'Ideas joined with vì, nhưng, nên, sau đó', 'Right word, right classifier, right “you”', 'Tone mark on every syllable; no là before adjectives'];
Z.timeRe = /(hôm qua|hôm nay|ngày mai|đã|đang|sẽ|rồi|tuần|sáng|tối)/i;

const story = o => Object.fromEntries(Object.entries(o).map(([k, [t, x, g, d]]) => [k, [t, 'my', x, /^z/.test(k) ? null : 0, g, d]]));
Z.mode = {
 tt: {
  pitch: 'Xuống núi vào Bách Tộc Giới: học tiếng Việt từ thanh điệu đầu tiên, rồi đi qua các bản làng của 54 dân tộc.',
  npc: { my: ['Mây tiên cô', 'M', 'a3', 'Người dẫn đường Bách Tộc Giới'] },
  realm: [['Tầng 1 · Luyện Âm', 'Sounds: six tones, vowels, consonants'], ['Tầng 2 · Nhập Môn', 'Greetings, numbers, family, time, food'], ['Tầng 3 · Hành Tẩu', 'Shopping, travel, home, weather, health'], ['Tầng 4 · Bách Tộc', 'Feelings, work, regions, Tết, peoples and culture']],
  w: { skip0: 'Know the six tones? Skip floor 1', more: 'Timed writing and speaking' },
  ob: { title: 'Bách Tộc Giới', hello: ['my', 'Welcome to Bách Tộc Giới, the world of a hundred peoples. Every tone is a spell, every word a key to a village. I am Mây, your guide. Shall we start with the six tones?'],
   level: ['my', 'How much Vietnamese do you know already?'], lvl0: 'Start from floor 1: the six tones', lvl1: 'Skip floor 1, go straight to greetings' },
  story: story({
   zt: ['Six Winds', 'Mây plays one note six ways: ma, mà, má, mả, mã, mạ. “Six winds, six meanings. Hear them and the gate will open.”', 'Hear each word and name its tone.', 'The six winds answer you. Next come the letters.'],
   zv: ['Twelve Springs', '“Vowels are springs; each letter keeps one sound wherever it flows.”', 'Hear the word, pick its vowel.', 'You can read every vowel now.'],
   zc: ['Gate Seals', '“Consonants seal each word at its start and its end. Endings p, t, c are silent seals: stop the air.”', 'Hear the word, pick its consonant.', 'The gate of Bách Tộc Giới opens.'],
   v1: ['The Gate', 'A guard at the gate asks your name and land. Greeting well is the first step.', 'Greet the guard.', 'Your name is written in the book of guests.'],
   v2: ['The Ferry', 'The ferryman counts coins in dong. Say the price or you stay on the bank.', 'Pay the ferry.', 'You cross the river.'],
   v3: ['The Long House', 'A family welcomes you. Everyone is anh, chị, em, ông or bà; choose well.', 'Meet the family.', 'They call you em now: you are family.'],
   v4: ['The Water Clock', 'The village runs on its water clock. Miss the hour, miss the meal.', 'Tell the time.', 'You arrive on time.'],
   v5: ['The Kitchen Fire', 'Smoke and phở. Order well and eat well.', 'Order a full meal.', 'Full and happy, your spirit is steady.'],
   v6: ['Market Day', 'Brocade, shoes, colours everywhere. Bargain kindly.', 'Buy what you need.', 'A good deal, and a new friend at the stall.'],
   v7: ['Crossroads', 'Five paths, one map. Ask the way.', 'Find the road.', 'You reach the next village.'],
   v8: ['A House on Stilts', 'You are given a room under a high roof. Describe it to the elder.', 'Describe your room.', 'The house feels like home.'],
   v9: ['Rain and Sun', 'The North has four seasons, the South two. Read the sky.', 'Talk about the weather.', 'You travel with the seasons.'],
   v10: ['The Herb Doctor', 'Long roads, tired legs. Tell the herb doctor where it hurts.', 'See the doctor.', 'Healed and ready.'],
   v11: ['Fireside Talk', 'At night people share how they feel. Speak your heart.', 'Share your feelings.', 'They understand you.'],
   v12: ['The School House', 'Children and teachers ask about your work.', 'Talk about work and study.', 'You are invited to teach a class.'],
   v13: ['Three Regions', 'North, Centre, South: plan your journey through the land.', 'Plan a trip.', 'The map of Vietnam is in your hands.'],
   v14: ['Tết', 'Peach and apricot blossoms, bánh chưng, red envelopes: the new year arrives.', 'Wish everyone well.', 'Luck and health for the year.'],
   v15: ['A Hundred Peoples', 'Gongs, khèn and brocade. The elders tell you about the 54 peoples of Vietnam.', 'Speak about culture.', 'The road to the villages of Bách Tộc is open.'],
  }),
 },
 vd: {
  pitch: 'Learn Vietnamese from the six tones to real conversations, then meet the 54 ethnic groups of Vietnam.',
  npc: { my: ['Cô Mây', 'M', 'a3', 'Your Vietnamese teacher'] },
  realm: [['Stage 1 · Sounds', 'Six tones, vowels, consonants'], ['Stage 2 · First steps', 'Greetings, numbers, family, time, food'], ['Stage 3 · Daily life', 'Shopping, travel, home, weather, health'], ['Stage 4 · People and culture', 'Feelings, work, regions, Tết, peoples']],
  w: { skip0: 'Know the tones? Skip stage 1', more: 'Timed writing and speaking' },
  ob: { title: 'Your Vietnamese journey', hello: ['my', 'Xin chào! I am Mây, your Vietnamese teacher. We start with the six tones, then real conversations, and later the cultures of Vietnam’s 54 ethnic groups.'],
   level: ['my', 'How much Vietnamese do you know already?'], lvl0: 'Start from stage 1: the six tones', lvl1: 'Skip the sounds, start with greetings' },
  story: story({
   zt: ['Tones', 'Mây writes ma six ways on the board: “Same letters, six words. Today: the tones.”', 'Hear the word, name the tone.', 'You can hear all six tones.'],
   zv: ['Vowels', '“Twelve vowels, each with one sound.”', 'Hear the word, pick the vowel.', 'You can read the vowels.'],
   zc: ['Consonants', '“And now the consonants, at the start and the end.”', 'Hear the word, pick the consonant.', 'You can read Vietnamese aloud.'],
   v1: ['First hello', 'Your first day in Vietnam: introduce yourself.', 'Introduce yourself.', 'People know your name.'],
   v2: ['Numbers', 'Prices, phone numbers, bus numbers: numbers are everywhere.', 'Use numbers.', 'You pay the right price.'],
   v3: ['Family', 'A friend shows you family photos.', 'Talk about family.', 'You know who is who.'],
   v4: ['Time', 'Meet at three, leave at five.', 'Tell the time.', 'You are never late.'],
   v5: ['Street food', 'Your first bowl of phở.', 'Order food.', 'Delicious!'],
   v6: ['Shopping', 'At the market, bargain politely.', 'Buy something.', 'Good price!'],
   v7: ['Getting around', 'Bus, train or motorbike?', 'Ask the way.', 'You arrive.'],
   v8: ['Home', 'Your new apartment.', 'Describe your home.', 'Home sweet home.'],
   v9: ['Weather', 'Rainy season or dry season?', 'Talk about weather.', 'You pack the right clothes.'],
   v10: ['Health', 'A cold on the road.', 'See a doctor.', 'You feel better.'],
   v11: ['Feelings', 'Say how you really feel.', 'Share feelings.', 'Friends understand you.'],
   v12: ['Work and study', 'Colleagues and classmates.', 'Talk about work.', 'You fit in.'],
   v13: ['Travel', 'North, Centre and South.', 'Plan a trip.', 'Bags packed.'],
   v14: ['Tết', 'The biggest holiday of the year.', 'Wish people well.', 'Happy New Year!'],
   v15: ['Peoples and culture', 'Vietnam has 54 ethnic groups, each with its own language and dress.', 'Talk about culture.', 'Stage complete. The Bách tộc tab is waiting.'],
  }),
 },
};
})();
