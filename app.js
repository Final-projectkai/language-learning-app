const vocabulary = [
  { vietnamese: 'Xin chào', english: 'Hello', pronunciation: 'sin chow', exampleVi: 'Xin chào, tôi tên là Lan.', exampleEn: 'Hello, my name is Lan.', category: 'Greetings' },
  { vietnamese: 'Cảm ơn', english: 'Thank you', pronunciation: 'kahm uhn', exampleVi: 'Cảm ơn bạn đã giúp tôi.', exampleEn: 'Thank you for helping me.', category: 'Greetings' },
  { vietnamese: 'Tạm biệt', english: 'Goodbye', pronunciation: 'tahm byet', exampleVi: 'Tạm biệt, hẹn gặp lại!', exampleEn: 'Goodbye, see you again!', category: 'Greetings' },
  { vietnamese: 'Vâng', english: 'Yes', pronunciation: 'vuhng', exampleVi: 'Vâng, tôi hiểu.', exampleEn: 'Yes, I understand.', category: 'Basics' },
  { vietnamese: 'Không', english: 'No', pronunciation: 'khawng', exampleVi: 'Không, cảm ơn.', exampleEn: 'No, thank you.', category: 'Basics' },
  { vietnamese: 'Xin lỗi', english: 'Sorry / Excuse me', pronunciation: 'sin loy', exampleVi: 'Xin lỗi, tôi đến muộn.', exampleEn: 'Sorry, I am late.', category: 'Basics' },
  { vietnamese: 'Nước', english: 'Water', pronunciation: 'nuh-uhk', exampleVi: 'Tôi uống nước.', exampleEn: 'I drink water.', category: 'Food & drink' },
  { vietnamese: 'Cà phê', english: 'Coffee', pronunciation: 'kah feh', exampleVi: 'Tôi uống cà phê.', exampleEn: 'I drink coffee.', category: 'Food & drink' },
  { vietnamese: 'Ngon', english: 'Delicious', pronunciation: 'ngawn', exampleVi: 'Phở rất ngon.', exampleEn: 'Phở is delicious.', category: 'Food & drink' },
  { vietnamese: 'Ở đâu?', english: 'Where is it?', pronunciation: 'uh dow', exampleVi: 'Nhà ga ở đâu?', exampleEn: 'Where is the train station?', category: 'Getting around' },
  { vietnamese: 'Bao nhiêu?', english: 'How much?', pronunciation: 'bow nyew', exampleVi: 'Cái này bao nhiêu tiền?', exampleEn: 'How much is this?', category: 'Getting around' },
  { vietnamese: 'Giúp tôi', english: 'Help me', pronunciation: 'yoop toy', exampleVi: 'Bạn có thể giúp tôi không?', exampleEn: 'Can you help me?', category: 'Getting around' }
];

const lessons = [
  {
    id: 'greetings', title: 'Greetings', description: 'Say hello and goodbye in a friendly, simple way.',
    words: [
      { vietnamese: 'Xin chào', english: 'Hello', pronunciation: 'sin chow', exampleVi: 'Xin chào, tôi tên là Lan.', exampleEn: 'Hello, my name is Lan.' },
      { vietnamese: 'Tạm biệt', english: 'Goodbye', pronunciation: 'tahm byet', exampleVi: 'Tạm biệt, hẹn gặp lại!', exampleEn: 'Goodbye, see you again!' }
    ]
  },
  {
    id: 'introductions', title: 'Introductions', description: 'Share your name and ask someone else’s.',
    words: [
      { vietnamese: 'Tôi tên là...', english: 'My name is...', pronunciation: 'toy ten la', exampleVi: 'Tôi tên là Anna.', exampleEn: 'My name is Anna.' },
      { vietnamese: 'Bạn tên là gì?', english: 'What is your name?', pronunciation: 'ban ten la zee', exampleVi: 'Xin chào, bạn tên là gì?', exampleEn: 'Hello, what is your name?' }
    ]
  },
  {
    id: 'numbers', title: 'Numbers', description: 'Count from one to ten. Try saying each number out loud.',
    words: [
      { vietnamese: 'Một', english: 'One (1)', pronunciation: 'moht', exampleVi: 'Tôi có một quả cam.', exampleEn: 'I have one orange.' },
      { vietnamese: 'Hai', english: 'Two (2)', pronunciation: 'high', exampleVi: 'Tôi có hai quyển sách.', exampleEn: 'I have two books.' },
      { vietnamese: 'Ba', english: 'Three (3)', pronunciation: 'bah', exampleVi: 'Có ba người ở đây.', exampleEn: 'There are three people here.' },
      { vietnamese: 'Bốn', english: 'Four (4)', pronunciation: 'bohn', exampleVi: 'Có bốn cái ghế.', exampleEn: 'There are four chairs.' },
      { vietnamese: 'Năm', english: 'Five (5)', pronunciation: 'nahm', exampleVi: 'Tôi có năm quả táo.', exampleEn: 'I have five apples.' },
      { vietnamese: 'Sáu', english: 'Six (6)', pronunciation: 'sow', exampleVi: 'Có sáu cái bàn.', exampleEn: 'There are six tables.' },
      { vietnamese: 'Bảy', english: 'Seven (7)', pronunciation: 'buy', exampleVi: 'Một tuần có bảy ngày.', exampleEn: 'A week has seven days.' },
      { vietnamese: 'Tám', english: 'Eight (8)', pronunciation: 'tahm', exampleVi: 'Bây giờ là tám giờ.', exampleEn: 'It is eight o’clock now.' },
      { vietnamese: 'Chín', english: 'Nine (9)', pronunciation: 'cheen', exampleVi: 'Có chín quả cam.', exampleEn: 'There are nine oranges.' },
      { vietnamese: 'Mười', english: 'Ten (10)', pronunciation: 'muh-ee', exampleVi: 'Tôi đếm đến mười.', exampleEn: 'I count to ten.' }
    ]
  },
  {
    id: 'food', title: 'Food', description: 'Recognize a few familiar Vietnamese foods.',
    words: [
      { vietnamese: 'Cơm', english: 'Rice / a meal', pronunciation: 'kuhm', exampleVi: 'Tôi ăn cơm.', exampleEn: 'I eat rice.' },
      { vietnamese: 'Phở', english: 'Vietnamese noodle soup', pronunciation: 'fuh', exampleVi: 'Tôi thích ăn phở.', exampleEn: 'I like eating phở.' },
      { vietnamese: 'Bánh mì', english: 'Vietnamese baguette sandwich', pronunciation: 'bahn mee', exampleVi: 'Tôi ăn bánh mì.', exampleEn: 'I eat bánh mì.' },
      { vietnamese: 'Rau', english: 'Vegetables', pronunciation: 'row', exampleVi: 'Tôi ăn rau.', exampleEn: 'I eat vegetables.' },
      { vietnamese: 'Gà', english: 'Chicken', pronunciation: 'gah', exampleVi: 'Tôi thích ăn gà.', exampleEn: 'I like eating chicken.' },
      { vietnamese: 'Cá', english: 'Fish', pronunciation: 'kah', exampleVi: 'Tôi ăn cá.', exampleEn: 'I eat fish.' },
      { vietnamese: 'Trà', english: 'Tea', pronunciation: 'chah', exampleVi: 'Tôi uống trà.', exampleEn: 'I drink tea.' },
      { vietnamese: 'Sữa', english: 'Milk', pronunciation: 'suh-uh', exampleVi: 'Tôi uống sữa.', exampleEn: 'I drink milk.' }
    ]
  },
  {
    id: 'family', title: 'Family', description: 'Learn common family words. These can also be used respectfully to address people.',
    words: [
      { vietnamese: 'Bố', english: 'Father / dad', pronunciation: 'boh', exampleVi: 'Bố tôi ở nhà.', exampleEn: 'My dad is at home.' },
      { vietnamese: 'Mẹ', english: 'Mother / mom', pronunciation: 'meh', exampleVi: 'Mẹ tôi nấu cơm.', exampleEn: 'My mom cooks rice.' },
      { vietnamese: 'Anh', english: 'Older brother', pronunciation: 'ahn', exampleVi: 'Anh tôi tên là Nam.', exampleEn: 'My older brother’s name is Nam.' },
      { vietnamese: 'Chị', english: 'Older sister', pronunciation: 'chee', exampleVi: 'Chị tôi tên là Lan.', exampleEn: 'My older sister’s name is Lan.' }
    ]
  },
  {
    id: 'expressions', title: 'Everyday expressions', description: 'Use these polite phrases in everyday situations.',
    words: [
      { vietnamese: 'Cảm ơn', english: 'Thank you', pronunciation: 'kahm uhn', exampleVi: 'Cảm ơn bạn đã giúp tôi.', exampleEn: 'Thank you for helping me.' },
      { vietnamese: 'Xin lỗi', english: 'Sorry / excuse me', pronunciation: 'sin loy', exampleVi: 'Xin lỗi, tôi đến muộn.', exampleEn: 'Sorry, I am late.' },
      { vietnamese: 'Không sao', english: 'It’s okay / no problem', pronunciation: 'khawng sow', exampleVi: 'Không sao, tôi có thời gian.', exampleEn: 'No problem, I have time.' }
    ]
  },
  {
    id: 'colors', title: 'Colors', description: 'Name a few colors you might see around you.',
    words: [
      { vietnamese: 'Đỏ', english: 'Red', pronunciation: 'daw', exampleVi: 'Áo này màu đỏ.', exampleEn: 'This shirt is red.' },
      { vietnamese: 'Xanh lá cây', english: 'Green', pronunciation: 'sang lah kay', exampleVi: 'Cây có lá màu xanh lá cây.', exampleEn: 'The tree has green leaves.' },
      { vietnamese: 'Xanh dương', english: 'Blue', pronunciation: 'sang zuong', exampleVi: 'Bầu trời màu xanh dương.', exampleEn: 'The sky is blue.' },
      { vietnamese: 'Vàng', english: 'Yellow', pronunciation: 'vahng', exampleVi: 'Quả chuối màu vàng.', exampleEn: 'The banana is yellow.' },
      { vietnamese: 'Trắng', english: 'White', pronunciation: 'trahng', exampleVi: 'Con mèo màu trắng.', exampleEn: 'The cat is white.' },
      { vietnamese: 'Đen', english: 'Black', pronunciation: 'den', exampleVi: 'Con chó màu đen.', exampleEn: 'The dog is black.' }
    ]
  },
  {
    id: 'days', title: 'Days of the week', description: 'Learn the Vietnamese names for the days, starting with Monday.',
    words: [
      { vietnamese: 'Thứ Hai', english: 'Monday', pronunciation: 'too high', exampleVi: 'Hôm nay là thứ Hai.', exampleEn: 'Today is Monday.' },
      { vietnamese: 'Thứ Ba', english: 'Tuesday', pronunciation: 'too bah', exampleVi: 'Hôm nay là thứ Ba.', exampleEn: 'Today is Tuesday.' },
      { vietnamese: 'Thứ Tư', english: 'Wednesday', pronunciation: 'too tuh', exampleVi: 'Hôm nay là thứ Tư.', exampleEn: 'Today is Wednesday.' },
      { vietnamese: 'Thứ Năm', english: 'Thursday', pronunciation: 'too nahm', exampleVi: 'Hôm nay là thứ Năm.', exampleEn: 'Today is Thursday.' },
      { vietnamese: 'Thứ Sáu', english: 'Friday', pronunciation: 'too sow', exampleVi: 'Hôm nay là thứ Sáu.', exampleEn: 'Today is Friday.' },
      { vietnamese: 'Thứ Bảy', english: 'Saturday', pronunciation: 'too buy', exampleVi: 'Hôm nay là thứ Bảy.', exampleEn: 'Today is Saturday.' },
      { vietnamese: 'Chủ nhật', english: 'Sunday', pronunciation: 'choo nyuht', exampleVi: 'Hôm nay là Chủ nhật.', exampleEn: 'Today is Sunday.' }
    ]
  },
  {
    id: 'weather', title: 'Weather', description: 'Talk about sunshine, rain, and how the day feels.',
    words: [
      { vietnamese: 'Trời nắng', english: 'It is sunny', pronunciation: 'choy nahng', exampleVi: 'Hôm nay trời nắng.', exampleEn: 'It is sunny today.' },
      { vietnamese: 'Trời mưa', english: 'It is raining', pronunciation: 'choy moo-uh', exampleVi: 'Hôm nay trời mưa.', exampleEn: 'It is raining today.' },
      { vietnamese: 'Nóng', english: 'Hot', pronunciation: 'nawng', exampleVi: 'Hôm nay trời nóng.', exampleEn: 'It is hot today.' },
      { vietnamese: 'Lạnh', english: 'Cold', pronunciation: 'lahng', exampleVi: 'Hôm nay trời lạnh.', exampleEn: 'It is cold today.' },
      { vietnamese: 'Mát', english: 'Cool (temperature)', pronunciation: 'maht', exampleVi: 'Buổi tối trời mát.', exampleEn: 'It is cool in the evening.' },
      { vietnamese: 'Thời tiết', english: 'Weather', pronunciation: 'toy tee-uht', exampleVi: 'Thời tiết hôm nay đẹp.', exampleEn: 'The weather is nice today.' }
    ]
  },
  {
    id: 'places', title: 'Places and directions', description: 'Find everyday places and understand simple directions.',
    words: [
      { vietnamese: 'Trường học', english: 'School', pronunciation: 'choong hawk', exampleVi: 'Trường học ở gần đây.', exampleEn: 'The school is nearby.' },
      { vietnamese: 'Bệnh viện', english: 'Hospital', pronunciation: 'ben vee-un', exampleVi: 'Bệnh viện ở gần đây.', exampleEn: 'The hospital is nearby.' },
      { vietnamese: 'Chợ', english: 'Market', pronunciation: 'chuh', exampleVi: 'Tôi đi đến chợ.', exampleEn: 'I go to the market.' },
      { vietnamese: 'Nhà ga', english: 'Train station', pronunciation: 'nya gah', exampleVi: 'Nhà ga ở bên trái.', exampleEn: 'The train station is on the left.' },
      { vietnamese: 'Nhà vệ sinh', english: 'Restroom', pronunciation: 'nya veh sing', exampleVi: 'Nhà vệ sinh ở đâu?', exampleEn: 'Where is the restroom?' },
      { vietnamese: 'Bên trái', english: 'On the left', pronunciation: 'ben chai', exampleVi: 'Quán cà phê ở bên trái.', exampleEn: 'The café is on the left.' },
      { vietnamese: 'Bên phải', english: 'On the right', pronunciation: 'ben fy', exampleVi: 'Nhà ga ở bên phải.', exampleEn: 'The train station is on the right.' }
    ]
  },
  {
    id: 'transport', title: 'Getting around', description: 'Learn common ways to travel around town.',
    words: [
      { vietnamese: 'Xe buýt', english: 'Bus', pronunciation: 'seh bweet', exampleVi: 'Tôi đi xe buýt đến trường.', exampleEn: 'I take the bus to school.' },
      { vietnamese: 'Xe máy', english: 'Motorbike', pronunciation: 'seh my', exampleVi: 'Anh ấy đi xe máy.', exampleEn: 'He goes by motorbike.' },
      { vietnamese: 'Xe đạp', english: 'Bicycle', pronunciation: 'seh dap', exampleVi: 'Tôi đi xe đạp.', exampleEn: 'I ride a bicycle.' },
      { vietnamese: 'Taxi', english: 'Taxi', pronunciation: 'tak-see', exampleVi: 'Tôi đi taxi đến sân bay.', exampleEn: 'I take a taxi to the airport.' },
      { vietnamese: 'Sân bay', english: 'Airport', pronunciation: 'suhn buy', exampleVi: 'Sân bay ở đâu?', exampleEn: 'Where is the airport?' },
      { vietnamese: 'Đi bộ', english: 'Walk / go on foot', pronunciation: 'dee boh', exampleVi: 'Tôi đi bộ đến chợ.', exampleEn: 'I walk to the market.' }
    ]
  },
  {
    id: 'shopping', title: 'Shopping', description: 'Use a few useful words when looking at things in a shop or market.',
    words: [
      { vietnamese: 'Cái này', english: 'This one', pronunciation: 'guy nai', exampleVi: 'Cái này đẹp.', exampleEn: 'This one is pretty.' },
      { vietnamese: 'Giá', english: 'Price', pronunciation: 'zah', exampleVi: 'Giá bao nhiêu?', exampleEn: 'How much is it?' },
      { vietnamese: 'Tiền', english: 'Money', pronunciation: 'tee-un', exampleVi: 'Tôi có tiền.', exampleEn: 'I have money.' },
      { vietnamese: 'Rẻ', english: 'Cheap / inexpensive', pronunciation: 'zeh', exampleVi: 'Cái áo này rẻ.', exampleEn: 'This shirt is inexpensive.' },
      { vietnamese: 'Đắt', english: 'Expensive', pronunciation: 'daht', exampleVi: 'Cái túi này đắt.', exampleEn: 'This bag is expensive.' },
      { vietnamese: 'Làm ơn', english: 'Please', pronunciation: 'lam uhn', exampleVi: 'Làm ơn, giúp tôi.', exampleEn: 'Please help me.' },
      { vietnamese: 'Tôi muốn', english: 'I want / I would like', pronunciation: 'toy moon', exampleVi: 'Tôi muốn mua cái này.', exampleEn: 'I would like to buy this.' }
    ]
  },
  {
    id: 'actions', title: 'Everyday actions', description: 'Practice simple verbs for things you do every day.',
    words: [
      { vietnamese: 'Ăn', english: 'Eat', pronunciation: 'uhn', exampleVi: 'Tôi ăn cơm.', exampleEn: 'I eat rice.' },
      { vietnamese: 'Uống', english: 'Drink', pronunciation: 'oong', exampleVi: 'Tôi uống nước.', exampleEn: 'I drink water.' },
      { vietnamese: 'Đi', english: 'Go', pronunciation: 'dee', exampleVi: 'Tôi đi học.', exampleEn: 'I go to school.' },
      { vietnamese: 'Học', english: 'Study / learn', pronunciation: 'hawk', exampleVi: 'Tôi học tiếng Việt.', exampleEn: 'I study Vietnamese.' },
      { vietnamese: 'Nghe', english: 'Listen', pronunciation: 'ngheh', exampleVi: 'Tôi nghe nhạc.', exampleEn: 'I listen to music.' },
      { vietnamese: 'Nói', english: 'Speak / say', pronunciation: 'noy', exampleVi: 'Tôi nói tiếng Việt.', exampleEn: 'I speak Vietnamese.' }
    ]
  },
  {
    id: 'feelings', title: 'Feelings and needs', description: 'Say how you feel and what you need.',
    words: [
      { vietnamese: 'Vui', english: 'Happy', pronunciation: 'voo-ee', exampleVi: 'Hôm nay tôi vui.', exampleEn: 'I am happy today.' },
      { vietnamese: 'Buồn', english: 'Sad', pronunciation: 'boon', exampleVi: 'Hôm nay tôi hơi buồn.', exampleEn: 'I am a little sad today.' },
      { vietnamese: 'Mệt', english: 'Tired', pronunciation: 'meht', exampleVi: 'Tôi hơi mệt.', exampleEn: 'I am a little tired.' },
      { vietnamese: 'Khỏe', english: 'Well / healthy', pronunciation: 'khweh', exampleVi: 'Hôm nay bạn khỏe không?', exampleEn: 'Are you well today?' },
      { vietnamese: 'Bận', english: 'Busy', pronunciation: 'buhn', exampleVi: 'Hôm nay tôi bận.', exampleEn: 'I am busy today.' },
      { vietnamese: 'Đói', english: 'Hungry', pronunciation: 'doy', exampleVi: 'Tôi đói rồi.', exampleEn: 'I am hungry now.' },
      { vietnamese: 'Khát', english: 'Thirsty', pronunciation: 'khaht', exampleVi: 'Tôi khát nước.', exampleEn: 'I am thirsty.' }
    ]
  },
  {
    id: 'restaurant', title: 'At a restaurant', description: 'Read a menu and order a meal politely.',
    words: [
      { vietnamese: 'Nhà hàng', english: 'Restaurant', pronunciation: 'nya hahng', exampleVi: 'Nhà hàng ở gần đây.', exampleEn: 'The restaurant is nearby.' },
      { vietnamese: 'Thực đơn', english: 'Menu', pronunciation: 'tuhk duhn', exampleVi: 'Đây là thực đơn.', exampleEn: 'This is the menu.' },
      { vietnamese: 'Gọi món', english: 'Order food', pronunciation: 'goy mawn', exampleVi: 'Chúng tôi muốn gọi món.', exampleEn: 'We would like to order.' },
      { vietnamese: 'Món này', english: 'This dish', pronunciation: 'mawn nai', exampleVi: 'Món này ngon.', exampleEn: 'This dish is delicious.' },
      { vietnamese: 'Tính tiền', english: 'Ask for the bill', pronunciation: 'ting tee-un', exampleVi: 'Tính tiền, làm ơn.', exampleEn: 'The bill, please.' }
    ]
  },
  {
    id: 'travel', title: 'Travel and hotels', description: 'Use essential words for checking in and getting your tickets.',
    words: [
      { vietnamese: 'Khách sạn', english: 'Hotel', pronunciation: 'kahk sahn', exampleVi: 'Khách sạn ở gần sân bay.', exampleEn: 'The hotel is near the airport.' },
      { vietnamese: 'Đặt phòng', english: 'Book a room', pronunciation: 'daht fohng', exampleVi: 'Tôi muốn đặt phòng.', exampleEn: 'I would like to book a room.' },
      { vietnamese: 'Hộ chiếu', english: 'Passport', pronunciation: 'hoh chee-u', exampleVi: 'Đây là hộ chiếu của tôi.', exampleEn: 'This is my passport.' },
      { vietnamese: 'Vé', english: 'Ticket', pronunciation: 'veh', exampleVi: 'Tôi có một vé.', exampleEn: 'I have a ticket.' },
      { vietnamese: 'Bến xe', english: 'Bus station', pronunciation: 'ben seh', exampleVi: 'Bến xe ở đâu?', exampleEn: 'Where is the bus station?' },
      { vietnamese: 'Chìa khóa', english: 'Key', pronunciation: 'chee-ah khwah', exampleVi: 'Đây là chìa khóa phòng.', exampleEn: 'This is the room key.' }
    ]
  },
  {
    id: 'home', title: 'At home', description: 'Learn names for familiar rooms and things around the house.',
    words: [
      { vietnamese: 'Nhà', english: 'House / home', pronunciation: 'nya', exampleVi: 'Nhà tôi ở gần đây.', exampleEn: 'My home is nearby.' },
      { vietnamese: 'Phòng', english: 'Room', pronunciation: 'fohng', exampleVi: 'Phòng này rất đẹp.', exampleEn: 'This room is very nice.' },
      { vietnamese: 'Cửa', english: 'Door', pronunciation: 'kuh-uh', exampleVi: 'Cửa ở bên trái.', exampleEn: 'The door is on the left.' },
      { vietnamese: 'Bàn', english: 'Table / desk', pronunciation: 'bahn', exampleVi: 'Sách ở trên bàn.', exampleEn: 'The book is on the table.' },
      { vietnamese: 'Ghế', english: 'Chair', pronunciation: 'gheh', exampleVi: 'Đây là cái ghế.', exampleEn: 'This is a chair.' }
    ]
  },
  {
    id: 'nature', title: 'Nature and animals', description: 'Talk about trees, flowers, and a few familiar animals.',
    words: [
      { vietnamese: 'Cây', english: 'Tree', pronunciation: 'guy', exampleVi: 'Cây này rất cao.', exampleEn: 'This tree is very tall.' },
      { vietnamese: 'Hoa', english: 'Flower', pronunciation: 'hwah', exampleVi: 'Hoa này rất đẹp.', exampleEn: 'This flower is very pretty.' },
      { vietnamese: 'Chó', english: 'Dog', pronunciation: 'chaw', exampleVi: 'Tôi có một con chó.', exampleEn: 'I have a dog.' },
      { vietnamese: 'Mèo', english: 'Cat', pronunciation: 'meh-oh', exampleVi: 'Con mèo đang ngủ.', exampleEn: 'The cat is sleeping.' },
      { vietnamese: 'Con chim', english: 'Bird', pronunciation: 'gawn chim', exampleVi: 'Con chim ở trên cây.', exampleEn: 'The bird is in the tree.' }
    ]
  },
  {
    id: 'time', title: 'Time and routine', description: 'Talk about today, yesterday, tomorrow, and your daily plans.',
    words: [
      { vietnamese: 'Bây giờ', english: 'Now', pronunciation: 'buy zuh', exampleVi: 'Bây giờ là tám giờ.', exampleEn: 'It is eight o’clock now.' },
      { vietnamese: 'Hôm qua', english: 'Yesterday', pronunciation: 'hohm kwah', exampleVi: 'Hôm qua tôi ở nhà.', exampleEn: 'I was at home yesterday.' },
      { vietnamese: 'Hôm nay', english: 'Today', pronunciation: 'hohm nai', exampleVi: 'Hôm nay trời nắng.', exampleEn: 'It is sunny today.' },
      { vietnamese: 'Ngày mai', english: 'Tomorrow', pronunciation: 'ngai my', exampleVi: 'Ngày mai tôi đi học.', exampleEn: 'I am going to school tomorrow.' },
      { vietnamese: 'Buổi sáng', english: 'Morning', pronunciation: 'boo-ee sahng', exampleVi: 'Buổi sáng tôi uống trà.', exampleEn: 'I drink tea in the morning.' },
      { vietnamese: 'Buổi tối', english: 'Evening', pronunciation: 'boo-ee toy', exampleVi: 'Buổi tối tôi ở nhà.', exampleEn: 'I am at home in the evening.' },
      { vietnamese: 'Rảnh', english: 'Free / available', pronunciation: 'rahnh', exampleVi: 'Ngày mai bạn có rảnh không?', exampleEn: 'Are you free tomorrow?' }
    ]
  },
  {
    id: 'health', title: 'Health and emergencies', description: 'Ask for help and talk about simple health needs.',
    words: [
      { vietnamese: 'Đau', english: 'Pain / hurt', pronunciation: 'dow', exampleVi: 'Tôi bị đau đầu.', exampleEn: 'I have a headache.' },
      { vietnamese: 'Bác sĩ', english: 'Doctor', pronunciation: 'bahk see', exampleVi: 'Tôi muốn gặp bác sĩ.', exampleEn: 'I would like to see a doctor.' },
      { vietnamese: 'Thuốc', english: 'Medicine', pronunciation: 'thook', exampleVi: 'Tôi cần thuốc.', exampleEn: 'I need medicine.' },
      { vietnamese: 'Nhà thuốc', english: 'Pharmacy', pronunciation: 'nya thook', exampleVi: 'Nhà thuốc ở đâu?', exampleEn: 'Where is the pharmacy?' },
      { vietnamese: 'Cứu tôi', english: 'Help me / save me', pronunciation: 'koo-u toy', exampleVi: 'Làm ơn, cứu tôi!', exampleEn: 'Please help me!' }
    ]
  }
];

lessons.forEach((lesson) => {
  lesson.words.forEach((word) => {
    if (!vocabulary.some((item) => item.vietnamese === word.vietnamese)) {
      vocabulary.push({ ...word, category: lesson.title });
    }
  });
});

const conversations = [
  {
    title: 'Meeting someone', setting: 'A friendly hello',
    lines: [
      { speaker: 'Linh', vi: 'Xin chào! Bạn tên là gì?', pronunciation: 'sin chow! ban ten la zee?', en: 'Hello! What is your name?' },
      { speaker: 'Alex', vi: 'Mình tên là Alex. Còn bạn?', pronunciation: 'mee-ng ten la Alex. kawn ban?', en: 'My name is Alex. And you?' },
      { speaker: 'Linh', vi: 'Mình tên là Linh. Rất vui được gặp bạn!', pronunciation: 'min ten la Linh. zut voy duhk gap ban!', en: 'My name is Linh. Nice to meet you!' }
    ]
  },
  {
    title: 'At a café', setting: 'Ordering a drink',
    lines: [
      { speaker: 'Alex', vi: 'Cho tôi một ly cà phê, làm ơn.', pronunciation: 'cho toy moht lee kah feh, lam uhn.', en: 'One coffee, please.' },
      { speaker: 'Linh', vi: 'Bạn muốn cà phê nóng hay đá?', pronunciation: 'ban moon kah feh nong high da?', en: 'Would you like hot or iced coffee?' },
      { speaker: 'Alex', vi: 'Cà phê đá, cảm ơn!', pronunciation: 'kah feh da, kahm uhn!', en: 'Iced coffee, thank you!' }
    ]
  },
  {
    title: 'Finding your way', setting: 'Asking for directions',
    lines: [
      { speaker: 'Alex', vi: 'Xin lỗi, nhà ga ở đâu?', pronunciation: 'sin loy, nya ga uh dow?', en: 'Excuse me, where is the train station?' },
      { speaker: 'Linh', vi: 'Ở đằng kia, bên trái.', pronunciation: 'uh dang kee-ah, ben chai.', en: 'Over there, on the left.' },
      { speaker: 'Alex', vi: 'Cảm ơn bạn nhiều!', pronunciation: 'kahm uhn ban nyew!', en: 'Thank you so much!' }
    ]
  },
  {
    title: 'At a restaurant', setting: 'Ordering a meal',
    lines: [
      { speaker: 'Alex', vi: 'Cho tôi một bàn cho hai người, làm ơn.', pronunciation: 'chaw toy moht bahn chaw high ngoo-ee, lam uhn.', en: 'A table for two, please.' },
      { speaker: 'Linh', vi: 'Vâng, mời bạn ngồi. Đây là thực đơn.', pronunciation: 'vuhng, muh-ee ban ngoy. day lah tuhk duhn.', en: 'Sure, please have a seat. Here is the menu.' },
      { speaker: 'Linh', vi: 'Bạn muốn gọi món gì?', pronunciation: 'ban moon goy mawn zee?', en: 'What would you like to order?' },
      { speaker: 'Alex', vi: 'Tôi muốn phở và trà.', pronunciation: 'toy moon fuh vah chah.', en: 'I would like phở and tea.' },
      { speaker: 'Linh', vi: 'Bạn muốn thêm gì không?', pronunciation: 'ban moon them zee khawng?', en: 'Would you like anything else?' },
      { speaker: 'Alex', vi: 'Không, cảm ơn. Tính tiền, làm ơn.', pronunciation: 'khawng, kahm uhn. ting tee-un, lam uhn.', en: 'No, thank you. The bill, please.' }
    ]
  },
  {
    title: 'Checking into a hotel', setting: 'At the front desk',
    lines: [
      { speaker: 'Alex', vi: 'Xin chào, tôi đã đặt phòng.', pronunciation: 'sin chow, toy dah daht fohng.', en: 'Hello, I booked a room.' },
      { speaker: 'Linh', vi: 'Bạn có hộ chiếu không?', pronunciation: 'ban gaw hoh chee-u khawng?', en: 'Do you have your passport?' },
      { speaker: 'Alex', vi: 'Vâng, đây là hộ chiếu của tôi.', pronunciation: 'vuhng, day lah hoh chee-u kuh toy.', en: 'Yes, this is my passport.' },
      { speaker: 'Linh', vi: 'Cảm ơn. Đây là chìa khóa phòng.', pronunciation: 'kahm uhn. day lah chee-ah khwah fohng.', en: 'Thank you. Here is your room key.' }
    ]
  },
  {
    title: 'Buying a bus ticket', setting: 'At the bus station',
    lines: [
      { speaker: 'Alex', vi: 'Cho tôi một vé đi Đà Nẵng, làm ơn.', pronunciation: 'chaw toy moht veh dee dah nahng, lam uhn.', en: 'One ticket to Đà Nẵng, please.' },
      { speaker: 'Linh', vi: 'Bạn muốn đi lúc mấy giờ?', pronunciation: 'ban moon dee look may zuh?', en: 'What time would you like to leave?' },
      { speaker: 'Alex', vi: 'Tôi muốn đi lúc tám giờ.', pronunciation: 'toy moon dee look tahm zuh.', en: 'I would like to leave at eight.' },
      { speaker: 'Linh', vi: 'Đây là vé của bạn.', pronunciation: 'day lah veh kuh ban.', en: 'Here is your ticket.' }
    ]
  },
  {
    title: 'At the pharmacy', setting: 'Asking for medicine',
    lines: [
      { speaker: 'Alex', vi: 'Xin lỗi, tôi bị đau đầu.', pronunciation: 'sin loy, toy bee dow dow.', en: 'Excuse me, I have a headache.' },
      { speaker: 'Linh', vi: 'Bạn cần gặp bác sĩ không?', pronunciation: 'ban kuhn gap bahk see khawng?', en: 'Do you need to see a doctor?' },
      { speaker: 'Alex', vi: 'Không. Tôi cần thuốc.', pronunciation: 'khawng. toy kuhn thook.', en: 'No. I need medicine.' },
      { speaker: 'Linh', vi: 'Thuốc này có thể giúp bạn.', pronunciation: 'thook nai gaw teh yoop ban.', en: 'This medicine may help you.' },
      { speaker: 'Alex', vi: 'Cảm ơn bạn.', pronunciation: 'kahm uhn ban.', en: 'Thank you.' }
    ]
  },
  {
    title: 'Making weekend plans', setting: 'Meeting a friend',
    lines: [
      { speaker: 'Linh', vi: 'Ngày mai bạn có rảnh không?', pronunciation: 'ngai my ban gaw rahnh khawng?', en: 'Are you free tomorrow?' },
      { speaker: 'Alex', vi: 'Vâng, tôi rảnh.', pronunciation: 'vuhng, toy rahnh.', en: 'Yes, I am free.' },
      { speaker: 'Linh', vi: 'Chúng ta đi uống cà phê nhé?', pronunciation: 'choong tah dee oong kah feh nyeh?', en: 'Shall we go for coffee?' },
      { speaker: 'Alex', vi: 'Được. Hẹn gặp bạn ngày mai!', pronunciation: 'duhk. hen gap ban ngai my!', en: 'Sure. See you tomorrow!' }
    ]
  },
  {
    title: 'At the market', setting: 'Choosing what to buy',
    lines: [
      { speaker: 'Linh', vi: 'Xin chào, bạn muốn mua gì?', pronunciation: 'sin chow, ban moon moo-uh zee?', en: 'Hello, what would you like to buy?' },
      { speaker: 'Alex', vi: 'Cái này bao nhiêu tiền?', pronunciation: 'guy nai bow nyew tee-un?', en: 'How much is this?' },
      { speaker: 'Linh', vi: 'Một trăm nghìn đồng.', pronunciation: 'moht chahm ngeen dong.', en: 'One hundred thousand dong.' },
      { speaker: 'Alex', vi: 'Cái kia rẻ hơn không?', pronunciation: 'guy kee-uh zeh huhn khawng?', en: 'Is that one cheaper?' },
      { speaker: 'Linh', vi: 'Vâng, cái kia rẻ hơn.', pronunciation: 'vuhng, guy kee-uh zeh huhn.', en: 'Yes, that one is cheaper.' },
      { speaker: 'Alex', vi: 'Được, tôi lấy cái kia. Cảm ơn!', pronunciation: 'duhk, toy lay guy kee-uh. kahm uhn!', en: 'Okay, I will take that one. Thank you!' }
    ]
  },
  {
    title: 'At the airport', setting: 'Finding the check-in desk',
    lines: [
      { speaker: 'Alex', vi: 'Xin lỗi, quầy làm thủ tục ở đâu?', pronunciation: 'sin loy, kway lam thoo took uh dow?', en: 'Excuse me, where is the check-in desk?' },
      { speaker: 'Linh', vi: 'Ở phía trước, bên phải.', pronunciation: 'uh fee-uh chuok, ben fy.', en: 'It is ahead, on the right.' },
      { speaker: 'Alex', vi: 'Cảm ơn. Đây là hộ chiếu và vé của tôi.', pronunciation: 'kahm uhn. day lah hoh chee-u vah veh kuh toy.', en: 'Thank you. Here are my passport and ticket.' },
      { speaker: 'Linh', vi: 'Được rồi. Chúc bạn đi vui vẻ!', pronunciation: 'duhk roy. chook ban dee voo-ee veh!', en: 'All right. Have a nice trip!' }
    ]
  },
  {
    title: 'Taking a taxi', setting: 'Getting to the airport',
    lines: [
      { speaker: 'Alex', vi: 'Bạn có thể đưa tôi đến sân bay không?', pronunciation: 'ban gaw teh doo-uh toy den suhn buy khawng?', en: 'Can you take me to the airport?' },
      { speaker: 'Linh', vi: 'Được. Mời bạn lên xe.', pronunciation: 'duhk. muh-ee ban len seh.', en: 'Sure. Please get in.' },
      { speaker: 'Alex', vi: 'Đi mất bao lâu?', pronunciation: 'dee maht bow low?', en: 'How long will it take?' },
      { speaker: 'Linh', vi: 'Khoảng ba mươi phút.', pronunciation: 'khwahng bah moo-ee foot.', en: 'About thirty minutes.' },
      { speaker: 'Alex', vi: 'Cảm ơn bạn.', pronunciation: 'kahm uhn ban.', en: 'Thank you.' }
    ]
  },
  {
    title: 'Talking about the weather', setting: 'Making friendly conversation',
    lines: [
      { speaker: 'Linh', vi: 'Hôm nay trời nắng.', pronunciation: 'hohm nai choy nahng.', en: 'It is sunny today.' },
      { speaker: 'Alex', vi: 'Vâng, nhưng trời hơi nóng.', pronunciation: 'vuhng, nyung choy huh-ee nawng.', en: 'Yes, but it is a little hot.' },
      { speaker: 'Linh', vi: 'Bạn muốn uống nước không?', pronunciation: 'ban moon oong nuh-uhk khawng?', en: 'Would you like some water?' },
      { speaker: 'Alex', vi: 'Vâng, cảm ơn.', pronunciation: 'vuhng, kahm uhn.', en: 'Yes, thank you.' }
    ]
  },
  {
    title: 'Visiting a friend', setting: 'At someone’s home',
    lines: [
      { speaker: 'Alex', vi: 'Xin chào, tôi đến thăm bạn.', pronunciation: 'sin chow, toy den thahm ban.', en: 'Hello, I came to visit you.' },
      { speaker: 'Linh', vi: 'Mời bạn vào nhà.', pronunciation: 'muh-ee ban vah-oh nya.', en: 'Please come inside.' },
      { speaker: 'Alex', vi: 'Nhà bạn đẹp quá!', pronunciation: 'nya ban dep kwah!', en: 'Your home is so nice!' },
      { speaker: 'Linh', vi: 'Cảm ơn. Mời bạn ngồi.', pronunciation: 'kahm uhn. muh-ee ban ngoy.', en: 'Thank you. Please have a seat.' },
      { speaker: 'Alex', vi: 'Được. Cảm ơn bạn.', pronunciation: 'duhk. kahm uhn ban.', en: 'Okay. Thank you.' }
    ]
  }
];

const STORAGE_KEY = 'xin-chao-progress-v1';
const QUIZ_LENGTH = 10;
const defaultProgress = { known: [], quizzes: 0, bestScore: null, bestScoreLength: QUIZ_LENGTH, streak: 0, lastPractice: null };
let cardIndex = 0;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let toastTimer;
let activeSpeechAudio = null;
let speechRequestId = 0;
let speechTimeout;
let progress = loadProgress();

function emptyProgress() {
  return { ...defaultProgress, known: [] };
}

function loadProgress() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return emptyProgress();
    const saved = JSON.parse(stored);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
      showToast('Saved progress was invalid and has been reset.');
      return emptyProgress();
    }
    const savedQuizLength = Number.isInteger(saved.bestScoreLength) && saved.bestScoreLength > 0 && saved.bestScoreLength <= QUIZ_LENGTH
      ? saved.bestScoreLength
      : 5;
    const savedBestScore = Number.isInteger(saved.bestScore) && saved.bestScore >= 0 && saved.bestScore <= savedQuizLength
      ? saved.bestScore
      : null;
    return {
      known: Array.isArray(saved.known)
        ? [...new Set(saved.known.filter((index) => Number.isInteger(index) && index >= 0 && index < vocabulary.length))]
        : [],
      quizzes: Number.isSafeInteger(saved.quizzes) && saved.quizzes >= 0 ? saved.quizzes : 0,
      bestScore: savedBestScore === null ? null : Math.round(savedBestScore * QUIZ_LENGTH / savedQuizLength),
      bestScoreLength: QUIZ_LENGTH,
      streak: Number.isSafeInteger(saved.streak) && saved.streak >= 0 ? saved.streak : 0,
      lastPractice: isDateKey(saved.lastPractice) ? saved.lastPractice : null
    };
  } catch (error) {
    showToast('Saved progress could not be loaded. Starting fresh.');
    return emptyProgress();
  }
}

function isDateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    showToast('Progress could not be saved in this browser.');
  }
  updateProgress();
}

function practiceToday() {
  const today = dateKey(new Date());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (progress.lastPractice !== today) {
    progress.streak = progress.lastPractice === dateKey(yesterday) ? progress.streak + 1 : 1;
    progress.lastPractice = today;
  }
  saveProgress();
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

function renderVocabulary() {
  const renderCards = (items) => items.map(({ word, index }) => `
    <article class="word-card">
      <div class="word-card-top"><span class="category">${word.category}</span><button class="sound-button" data-speak="${index}" aria-label="Hear ${word.vietnamese}">▶</button></div>
      <h3>${word.vietnamese}</h3><p>${word.english}</p><p class="pronunciation">Sounds like: ${word.pronunciation}</p>
    </article>
  `).join('');
  const allWords = vocabulary.map((word, index) => ({ word, index }));
  document.querySelector('#word-list').innerHTML = renderCards(allWords.slice(0, 8));
  document.querySelector('#all-word-list').innerHTML = renderCards(allWords);
  document.querySelector('#vocabulary-count').textContent = `${vocabulary.length} words`;
  document.querySelector('#browse-vocabulary-link').innerHTML = `Browse all ${vocabulary.length} words <span aria-hidden="true">→</span>`;
}

function renderLessons() {
  document.querySelector('#browse-lessons-link').innerHTML = `Browse all ${lessons.length} lessons <span aria-hidden="true">→</span>`;
  document.querySelector('#lesson-list').innerHTML = lessons.map((lesson, index) => `
    <section class="lesson-topic" id="topic-${lesson.id}" aria-labelledby="topic-${lesson.id}-title">
      <div class="lesson-topic-heading">
        <span class="topic-index">${String(index + 1).padStart(2, '0')}</span>
        <div><h2 id="topic-${lesson.id}-title">${lesson.title}</h2><p>${lesson.description}</p></div>
        <span class="topic-count">${lesson.words.length} ${lesson.words.length === 1 ? 'phrase' : 'words'}</span>
      </div>
      <div class="lesson-word-grid">${lesson.words.map((word) => `
        <article class="lesson-word">
          <div class="lesson-word-heading"><div><h3>${word.vietnamese}</h3><span class="lesson-meaning">${word.english}</span></div>
            <button class="sound-button" data-speak-text="${word.vietnamese}" aria-label="Hear ${word.vietnamese}">▶</button>
          </div>
          <p class="lesson-pronunciation">Sounds like: <span>${word.pronunciation}</span></p>
          <div class="example-sentence"><span>EXAMPLE</span><strong>${word.exampleVi}</strong><p>${word.exampleEn}</p></div>
        </article>
      `).join('')}</div>
    </section>
  `).join('');
}

function renderConversations() {
  document.querySelector('#conversation-count').textContent = `Practice with ${conversations.length} short, beginner-friendly dialogues.`;
  document.querySelector('#conversation-list').innerHTML = conversations.map((conversation) => `
    <article class="conversation-card">
      <div class="conversation-title"><h2>${conversation.title}</h2><span>${conversation.setting}</span></div>
      ${conversation.lines.map((line) => `
        <div class="dialogue-line">
          <span class="speaker">${line.speaker}</span>
          <div class="dialogue-copy"><strong>${line.vi}</strong><p>${line.en}</p><small>Sounds like: ${line.pronunciation}</small></div>
          <button class="sound-button" data-speak-text="${line.vi}" aria-label="Hear ${line.vi}">▶</button>
        </div>
      `).join('')}
    </article>
  `).join('');
}

function updateProgress() {
  const learned = progress.known.length;
  const percent = Math.round((learned / vocabulary.length) * 100);
  document.querySelector('#home-learned-label').textContent = `${learned} of ${vocabulary.length} words`;
  document.querySelector('#home-learned-meter').style.width = `${percent}%`;
  document.querySelector('#home-stat-learned').textContent = learned;
  document.querySelector('#home-stat-quizzes').textContent = progress.quizzes;
  document.querySelector('#home-stat-best').textContent = progress.bestScore === null ? '—' : `${progress.bestScore}/${QUIZ_LENGTH}`;
  document.querySelector('#learned-label').textContent = `${learned} of ${vocabulary.length}`;
  document.querySelector('#learned-meter').style.width = `${percent}%`;
  document.querySelector('#stat-learned').textContent = learned;
  document.querySelector('#stat-quizzes').textContent = progress.quizzes;
  document.querySelector('#stat-best').textContent = progress.bestScore === null ? '—' : `${progress.bestScore}/${QUIZ_LENGTH}`;
  const streakLabel = progress.streak === 0 ? 'Start a streak' : progress.streak === 1 ? '1 day streak' : `${progress.streak}-day streak`;
  document.querySelector('#streak-count').textContent = streakLabel;
  const note = learned === vocabulary.length
    ? 'Amazing work — you have practiced every word in this set!'
    : learned > 0
      ? `${vocabulary.length - learned} more ${vocabulary.length - learned === 1 ? 'word' : 'words'} to explore. Keep going!`
      : 'Practice a few flashcards to get started. You’ve got this!';
  document.querySelector('#progress-note').textContent = note;
}

function showView(name) {
  const lessonId = name.startsWith('lesson-') ? name.slice('lesson-'.length) : null;
  const viewName = name === 'lessons-section' ? 'learn' : lessonId ? 'lessons' : name;
  const navName = name === 'lessons-section' ? 'learn' : lessonId ? 'lessons' : name;
  document.querySelectorAll('.view').forEach((view) => {
    const active = view.id === `${viewName}-view`;
    view.classList.toggle('active', active);
    view.hidden = !active;
  });
  document.querySelectorAll('.nav-link').forEach((link) => {
    const active = link.dataset.view === navName;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const targetId = name === 'lessons-section' ? 'lessons-section'
      : lessonId ? `topic-${lessonId}` : null;
  if (targetId) {
    document.querySelector(`#${targetId}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderFlashcard() {
  const word = vocabulary[cardIndex];
  const known = progress.known.includes(cardIndex);
  document.querySelector('#card-counter').textContent = `WORD ${cardIndex + 1} OF ${vocabulary.length}${known ? ' · LEARNED ✓' : ''}`;
  document.querySelector('#card-category').textContent = word.category;
  document.querySelector('#card-word').textContent = word.vietnamese;
  document.querySelector('#card-pronunciation').textContent = `Sounds like: ${word.pronunciation}`;
  document.querySelector('#card-meaning').textContent = word.english;
  document.querySelector('#card-example-sentence').textContent = word.exampleVi;
  document.querySelector('#card-example-translation').textContent = word.exampleEn;
  ['#card-pronunciation', '#card-meaning', '#card-example'].forEach((selector) => {
    document.querySelector(selector).hidden = true;
  });
  document.querySelector('#flashcard').setAttribute('aria-expanded', 'false');
  document.querySelector('#flashcard').setAttribute('aria-label', `Reveal answer for ${word.vietnamese}`);
  document.querySelector('#card-hint').textContent = 'Tap to reveal the meaning, pronunciation, and an example';
  document.querySelector('#mark-known').textContent = known ? 'Learned ✓' : 'Mark as Learned ✓';
}

function flipFlashcard() {
  const isRevealed = document.querySelector('#card-meaning').hidden;
  ['#card-pronunciation', '#card-meaning', '#card-example'].forEach((selector) => {
    document.querySelector(selector).hidden = !isRevealed;
  });
  document.querySelector('#flashcard').setAttribute('aria-expanded', String(isRevealed));
  document.querySelector('#flashcard').setAttribute('aria-label', isRevealed ? 'Hide answer' : 'Reveal answer');
  document.querySelector('#card-hint').textContent = isRevealed ? 'Tap again to hide the answer' : 'Tap to reveal the meaning, pronunciation, and an example';
}

function moveCard(direction) {
  cardIndex = (cardIndex + direction + vocabulary.length) % vocabulary.length;
  renderFlashcard();
}

function speak(text) {
  const requestId = ++speechRequestId;
  window.clearTimeout(speechTimeout);
  if (activeSpeechAudio) {
    activeSpeechAudio.pause();
    activeSpeechAudio.removeAttribute('src');
    activeSpeechAudio.load();
  }

  try {
    const query = new URLSearchParams({ ie: 'UTF-8', client: 'tw-ob', tl: 'vi', q: text });
    const audio = new Audio(`https://translate.google.com/translate_tts?${query}`);
    activeSpeechAudio = audio;
    audio.preload = 'auto';
    audio.addEventListener('playing', () => {
      if (requestId === speechRequestId) {
        window.clearTimeout(speechTimeout);
        showToast('Playing Vietnamese pronunciation.');
      }
    }, { once: true });
    audio.addEventListener('ended', () => {
      if (requestId === speechRequestId) {
        window.clearTimeout(speechTimeout);
        activeSpeechAudio = null;
      }
    }, { once: true });
    audio.addEventListener('error', () => {
      if (requestId !== speechRequestId) return;
      window.clearTimeout(speechTimeout);
      activeSpeechAudio = null;
      console.error('Vietnamese speech audio could not be loaded.', audio.error);
      showToast('Vietnamese voice could not load. Check your internet connection and try again.');
    }, { once: true });

    showToast('Loading Vietnamese pronunciation…');
    speechTimeout = window.setTimeout(() => {
      if (requestId !== speechRequestId) return;
      audio.pause();
      activeSpeechAudio = null;
      showToast('Vietnamese voice is taking too long to load. Check your internet connection and try again.');
    }, 20000);
    audio.play().catch((error) => {
      if (requestId !== speechRequestId) return;
      window.clearTimeout(speechTimeout);
      activeSpeechAudio = null;
      console.error('Vietnamese speech audio could not play.', error);
      showToast('Vietnamese voice could not play. Check your internet connection and try again.');
    });
  } catch (error) {
    console.error('Could not start Vietnamese speech audio.', error);
    showToast('Vietnamese audio is not supported in this browser.');
  }
}

function startQuiz() {
  quizQuestions = shuffle([...vocabulary.keys()]).slice(0, Math.min(QUIZ_LENGTH, vocabulary.length));
  quizIndex = 0;
  quizScore = 0;
  renderQuizQuestion();
}

function shuffle(items) {
  const shuffled = items.slice();
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function renderQuizQuestion() {
  quizAnswered = false;
  const wordIndex = quizQuestions[quizIndex];
  const word = vocabulary[wordIndex];
  const wrongOptions = shuffle(vocabulary.map((item, index) => index).filter((index) => index !== wordIndex)).slice(0, 3);
  const options = shuffle([wordIndex, ...wrongOptions]);
  document.querySelector('#quiz-panel').innerHTML = `
    <div class="quiz-content">
      <div class="quiz-progress"><span>QUESTION ${quizIndex + 1} OF ${quizQuestions.length}</span><span>Score: ${quizScore}</span></div>
      <h2 class="quiz-word">${word.english}</h2><p class="quiz-pronunciation">Type the Vietnamese answer or choose from the four options.</p>
      <form class="typed-answer-form" id="typed-answer-form">
        <label for="quiz-answer">Your Vietnamese answer</label>
        <div class="typed-answer-controls"><input id="quiz-answer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the Vietnamese word or phrase">
          <button class="button button-outline" id="submit-typed-answer" type="submit">Check answer</button></div>
      </form>
      <p class="quiz-or">or choose an answer</p>
      <div class="answer-list">${options.map((index) => `<button class="answer-button" data-answer="${index}">${vocabulary[index].vietnamese}</button>`).join('')}</div>
      <p class="quiz-feedback" id="quiz-feedback" aria-live="polite"></p>
      <div class="quiz-next"><button class="button button-dark" id="quiz-next" hidden>${quizIndex === quizQuestions.length - 1 ? 'See results' : 'Next question'} →</button></div>
    </div>
  `;
}

function normalizeAnswer(value) {
  return typeof value === 'string' ? value.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase() : '';
}

function answerQuiz(answer) {
  if (quizAnswered) return;
  const correctIndex = quizQuestions[quizIndex];
  const correctWord = vocabulary[correctIndex].vietnamese;
  const submittedAnswer = normalizeAnswer(answer);
  if (!submittedAnswer) {
    document.querySelector('#quiz-feedback').textContent = 'Type an answer or choose one of the options.';
    return;
  }
  quizAnswered = true;
  const normalizedCorrect = normalizeAnswer(correctWord);
  const correct = submittedAnswer === normalizedCorrect;
  if (correct) quizScore += 1;
  document.querySelectorAll('.answer-button').forEach((button) => {
    button.disabled = true;
    const option = normalizeAnswer(vocabulary[Number(button.dataset.answer)].vietnamese);
    if (option === normalizedCorrect) button.classList.add('correct');
    else if (!correct && option === submittedAnswer) button.classList.add('incorrect');
  });
  document.querySelector('#quiz-answer').disabled = true;
  document.querySelector('#submit-typed-answer').disabled = true;
  const feedback = document.querySelector('#quiz-feedback');
  feedback.textContent = correct ? 'That’s right — nicely done!' : `Not quite — the answer is ${correctWord}.`;
  feedback.classList.toggle('incorrect', !correct);
  const next = document.querySelector('#quiz-next');
  next.hidden = false;
  next.addEventListener('click', () => {
    quizIndex += 1;
    if (quizIndex < quizQuestions.length) renderQuizQuestion();
    else finishQuiz();
  }, { once: true });
}

function finishQuiz() {
  progress.quizzes += 1;
  progress.bestScore = progress.bestScore === null ? quizScore : Math.max(progress.bestScore, quizScore);
  progress.bestScoreLength = QUIZ_LENGTH;
  practiceToday();
  const totalQuestions = quizQuestions.length;
  document.querySelector('#quiz-panel').innerHTML = `
    <div class="quiz-result"><span class="quiz-icon" aria-hidden="true">✦</span><h2>${quizScore === totalQuestions ? 'Perfect score!' : 'Quiz complete!'}</h2>
      <p>You got <strong>${quizScore} out of ${totalQuestions}</strong> correct. ${quizScore >= Math.ceil(totalQuestions * 0.8) ? 'Wonderful work!' : 'A little more practice and you’ll get there.'}</p>
      <button class="button button-dark" id="start-quiz">Try another quiz <span aria-hidden="true">↗</span></button>
    </div>`;
}

document.querySelectorAll('.nav-link').forEach((button) => button.addEventListener('click', () => showView(button.dataset.view)));
document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => showView(button.dataset.go)));
['#word-list', '#all-word-list'].forEach((selector) => document.querySelector(selector).addEventListener('click', (event) => {
  const button = event.target.closest('[data-speak]');
  if (button) speak(vocabulary[Number(button.dataset.speak)].vietnamese);
}));
document.querySelector('#conversation-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-speak-text]');
  if (button) speak(button.dataset.speakText);
});
document.querySelector('#lesson-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-speak-text]');
  if (button) speak(button.dataset.speakText);
});
document.querySelector('#flashcard').addEventListener('click', flipFlashcard);
document.querySelector('#previous-card').addEventListener('click', () => moveCard(-1));
document.querySelector('#next-card').addEventListener('click', () => moveCard(1));
document.querySelector('#mark-known').addEventListener('click', () => {
  if (!progress.known.includes(cardIndex)) {
    progress.known.push(cardIndex);
    practiceToday();
    showToast('Added to your learned words!');
  } else showToast('You’ve already learned this word.');
  renderFlashcard();
});
document.querySelector('#quiz-panel').addEventListener('click', (event) => {
  const answer = event.target.closest('[data-answer]');
  if (answer) answerQuiz(vocabulary[Number(answer.dataset.answer)].vietnamese);
  else if (event.target.closest('#start-quiz')) startQuiz();
});
document.querySelector('#quiz-panel').addEventListener('submit', (event) => {
  if (event.target.id !== 'typed-answer-form') return;
  event.preventDefault();
  answerQuiz(document.querySelector('#quiz-answer').value);
});

renderVocabulary();
renderLessons();
renderConversations();
renderFlashcard();
updateProgress();
