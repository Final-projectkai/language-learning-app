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
    id: 'numbers', title: 'Numbers', description: 'Practice the first ten numbers here; the full flashcard deck continues counting from 11 to 706.',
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

const expandedLessons = [
  {
    id: 'fruits', title: 'Fruit', description: 'Name sweet, familiar fruit you may find at a market.',
    words: [
      { vietnamese: 'Táo', english: 'Apple', pronunciation: 'tow', exampleVi: 'Tôi ăn một quả táo.', exampleEn: 'I eat an apple.' },
      { vietnamese: 'Chuối', english: 'Banana', pronunciation: 'choo-oh-ee', exampleVi: 'Quả chuối này chín rồi.', exampleEn: 'This banana is ripe.' },
      { vietnamese: 'Cam', english: 'Orange', pronunciation: 'kahm', exampleVi: 'Tôi uống nước cam.', exampleEn: 'I drink orange juice.' },
      { vietnamese: 'Xoài', english: 'Mango', pronunciation: 'swhy', exampleVi: 'Xoài ngọt và ngon.', exampleEn: 'Mango is sweet and delicious.' },
      { vietnamese: 'Dưa hấu', english: 'Watermelon', pronunciation: 'zoo-uh how', exampleVi: 'Dưa hấu rất mát.', exampleEn: 'Watermelon is very refreshing.' },
      { vietnamese: 'Nho', english: 'Grapes', pronunciation: 'nyaw', exampleVi: 'Tôi mua một chùm nho.', exampleEn: 'I buy a bunch of grapes.' }
    ]
  },
  {
    id: 'vegetables', title: 'Vegetables', description: 'Learn the names of vegetables used in everyday meals.',
    words: [
      { vietnamese: 'Cà rốt', english: 'Carrot', pronunciation: 'kah zot', exampleVi: 'Tôi cho cà rốt vào canh.', exampleEn: 'I put carrots in the soup.' },
      { vietnamese: 'Khoai tây', english: 'Potato', pronunciation: 'khwhy tay', exampleVi: 'Khoai tây ở trên bàn.', exampleEn: 'The potatoes are on the table.' },
      { vietnamese: 'Cà chua', english: 'Tomato', pronunciation: 'kah choo-uh', exampleVi: 'Tôi cắt cà chua.', exampleEn: 'I cut the tomato.' },
      { vietnamese: 'Hành tây', english: 'Onion', pronunciation: 'hahn tay', exampleVi: 'Mẹ thái hành tây.', exampleEn: 'Mom slices the onion.' },
      { vietnamese: 'Dưa chuột', english: 'Cucumber', pronunciation: 'zoo-uh choo-uht', exampleVi: 'Dưa chuột này tươi.', exampleEn: 'This cucumber is fresh.' },
      { vietnamese: 'Bắp cải', english: 'Cabbage', pronunciation: 'bahp guy', exampleVi: 'Tôi nấu bắp cải.', exampleEn: 'I cook cabbage.' }
    ]
  },
  {
    id: 'clothing', title: 'Clothes', description: 'Talk about clothes and what you wear.',
    words: [
      { vietnamese: 'Áo sơ mi', english: 'Shirt', pronunciation: 'ow suh mee', exampleVi: 'Tôi mặc áo sơ mi trắng.', exampleEn: 'I wear a white shirt.' },
      { vietnamese: 'Quần dài', english: 'Trousers / pants', pronunciation: 'kwuhn zye', exampleVi: 'Quần dài màu đen.', exampleEn: 'The trousers are black.' },
      { vietnamese: 'Váy', english: 'Skirt / dress', pronunciation: 'vye', exampleVi: 'Chiếc váy này đẹp.', exampleEn: 'This dress is pretty.' },
      { vietnamese: 'Giày', english: 'Shoes', pronunciation: 'zye', exampleVi: 'Giày của tôi ở đây.', exampleEn: 'My shoes are here.' },
      { vietnamese: 'Tất', english: 'Socks', pronunciation: 'tuht', exampleVi: 'Tôi cần một đôi tất.', exampleEn: 'I need a pair of socks.' },
      { vietnamese: 'Áo khoác', english: 'Jacket / coat', pronunciation: 'ow khwahk', exampleVi: 'Trời lạnh, tôi mặc áo khoác.', exampleEn: 'It is cold, so I wear a coat.' }
    ]
  },
  {
    id: 'body', title: 'Parts of the body', description: 'Learn simple words for parts of the body.',
    words: [
      { vietnamese: 'Đầu', english: 'Head', pronunciation: 'duh-uh', exampleVi: 'Tôi bị đau đầu.', exampleEn: 'I have a headache.' },
      { vietnamese: 'Mắt', english: 'Eye', pronunciation: 'maht', exampleVi: 'Mắt tôi màu nâu.', exampleEn: 'My eyes are brown.' },
      { vietnamese: 'Tai', english: 'Ear', pronunciation: 'tie', exampleVi: 'Tai tôi nghe rõ.', exampleEn: 'My ears hear clearly.' },
      { vietnamese: 'Mũi', english: 'Nose', pronunciation: 'moo-ee', exampleVi: 'Mũi của em bé nhỏ.', exampleEn: 'The baby’s nose is small.' },
      { vietnamese: 'Miệng', english: 'Mouth', pronunciation: 'mee-uhng', exampleVi: 'Mở miệng, làm ơn.', exampleEn: 'Open your mouth, please.' },
      { vietnamese: 'Tay', english: 'Hand / arm', pronunciation: 'tie', exampleVi: 'Tôi rửa tay.', exampleEn: 'I wash my hands.' }
    ]
  },
  {
    id: 'classroom', title: 'In the classroom', description: 'Recognize useful objects you may use in class.',
    words: [
      { vietnamese: 'Bút', english: 'Pen', pronunciation: 'boot', exampleVi: 'Đây là bút của tôi.', exampleEn: 'This is my pen.' },
      { vietnamese: 'Bút chì', english: 'Pencil', pronunciation: 'boot chee', exampleVi: 'Tôi viết bằng bút chì.', exampleEn: 'I write with a pencil.' },
      { vietnamese: 'Vở', english: 'Notebook', pronunciation: 'vuh', exampleVi: 'Quyển vở ở trong cặp.', exampleEn: 'The notebook is in the bag.' },
      { vietnamese: 'Thước', english: 'Ruler', pronunciation: 'too-uhk', exampleVi: 'Tôi có một cái thước.', exampleEn: 'I have a ruler.' },
      { vietnamese: 'Bảng', english: 'Board', pronunciation: 'bahng', exampleVi: 'Cô giáo viết lên bảng.', exampleEn: 'The teacher writes on the board.' },
      { vietnamese: 'Cặp sách', english: 'School bag', pronunciation: 'kahp sahk', exampleVi: 'Cặp sách của tôi nặng.', exampleEn: 'My school bag is heavy.' }
    ]
  },
  {
    id: 'school-subjects', title: 'School subjects', description: 'Say which subjects you study at school.',
    words: [
      { vietnamese: 'Toán', english: 'Math', pronunciation: 'twahn', exampleVi: 'Tôi học toán vào thứ Hai.', exampleEn: 'I study math on Monday.' },
      { vietnamese: 'Tiếng Anh', english: 'English language', pronunciation: 'tee-uhng ahn', exampleVi: 'Tiếng Anh rất thú vị.', exampleEn: 'English is very interesting.' },
      { vietnamese: 'Lịch sử', english: 'History', pronunciation: 'lik soo', exampleVi: 'Chúng tôi học lịch sử.', exampleEn: 'We study history.' },
      { vietnamese: 'Khoa học', english: 'Science', pronunciation: 'khwah hawk', exampleVi: 'Em thích môn khoa học.', exampleEn: 'I like science.' },
      { vietnamese: 'Nghệ thuật', english: 'Art', pronunciation: 'ngeh thoo-uht', exampleVi: 'Lớp nghệ thuật bắt đầu lúc hai giờ.', exampleEn: 'Art class starts at two.' },
      { vietnamese: 'Bài tập', english: 'Homework / exercise', pronunciation: 'by tuh-p', exampleVi: 'Tôi làm bài tập ở nhà.', exampleEn: 'I do my homework at home.' }
    ]
  },
  {
    id: 'jobs', title: 'Jobs and work', description: 'Learn the names of common jobs.',
    words: [
      { vietnamese: 'Giáo viên', english: 'Teacher', pronunciation: 'zow vee-un', exampleVi: 'Cô ấy là giáo viên.', exampleEn: 'She is a teacher.' },
      { vietnamese: 'Kỹ sư', english: 'Engineer', pronunciation: 'kee soo', exampleVi: 'Anh tôi là kỹ sư.', exampleEn: 'My older brother is an engineer.' },
      { vietnamese: 'Đầu bếp', english: 'Chef / cook', pronunciation: 'duh-uh bep', exampleVi: 'Đầu bếp nấu phở.', exampleEn: 'The chef cooks phở.' },
      { vietnamese: 'Y tá', english: 'Nurse', pronunciation: 'ee tah', exampleVi: 'Y tá làm việc ở bệnh viện.', exampleEn: 'The nurse works at the hospital.' },
      { vietnamese: 'Nông dân', english: 'Farmer', pronunciation: 'nawng zuhn', exampleVi: 'Bác ấy là nông dân.', exampleEn: 'He is a farmer.' },
      { vietnamese: 'Nghệ sĩ', english: 'Artist / performer', pronunciation: 'ngeh see', exampleVi: 'Nghệ sĩ hát rất hay.', exampleEn: 'The performer sings very well.' }
    ]
  },
  {
    id: 'hobbies', title: 'Hobbies and free time', description: 'Share a few things you enjoy doing in your free time.',
    words: [
      { vietnamese: 'Đọc sách', english: 'Read books', pronunciation: 'dawk sahk', exampleVi: 'Tôi thích đọc sách.', exampleEn: 'I like reading books.' },
      { vietnamese: 'Xem phim', english: 'Watch a movie', pronunciation: 'sem feem', exampleVi: 'Chúng tôi xem phim tối nay.', exampleEn: 'We are watching a movie tonight.' },
      { vietnamese: 'Chụp ảnh', english: 'Take photos', pronunciation: 'choop ahn', exampleVi: 'Tôi chụp ảnh hoa.', exampleEn: 'I take photos of flowers.' },
      { vietnamese: 'Vẽ', english: 'Draw / paint', pronunciation: 'veh', exampleVi: 'Em bé thích vẽ.', exampleEn: 'The child likes to draw.' },
      { vietnamese: 'Làm vườn', english: 'Garden', pronunciation: 'lam vuhn', exampleVi: 'Bố làm vườn vào cuối tuần.', exampleEn: 'Dad gardens on the weekend.' },
      { vietnamese: 'Nấu ăn', english: 'Cook', pronunciation: 'now-uhk uhn', exampleVi: 'Tôi học nấu ăn.', exampleEn: 'I am learning to cook.' }
    ]
  },
  {
    id: 'sports', title: 'Sports and exercise', description: 'Talk about sports and healthy activities.',
    words: [
      { vietnamese: 'Bóng đá', english: 'Soccer / football', pronunciation: 'bawng dah', exampleVi: 'Chúng tôi chơi bóng đá.', exampleEn: 'We play soccer.' },
      { vietnamese: 'Bơi', english: 'Swim', pronunciation: 'buh-ee', exampleVi: 'Tôi bơi vào buổi sáng.', exampleEn: 'I swim in the morning.' },
      { vietnamese: 'Chạy', english: 'Run', pronunciation: 'chye', exampleVi: 'Cô ấy chạy trong công viên.', exampleEn: 'She runs in the park.' },
      { vietnamese: 'Bóng rổ', english: 'Basketball', pronunciation: 'bawng zuh', exampleVi: 'Anh ấy chơi bóng rổ.', exampleEn: 'He plays basketball.' },
      { vietnamese: 'Cầu lông', english: 'Badminton', pronunciation: 'kuh-ow lawng', exampleVi: 'Tôi chơi cầu lông với bạn.', exampleEn: 'I play badminton with a friend.' },
      { vietnamese: 'Tập thể dục', english: 'Exercise', pronunciation: 'tahp teh zook', exampleVi: 'Mẹ tập thể dục mỗi ngày.', exampleEn: 'Mom exercises every day.' }
    ]
  },
  {
    id: 'music', title: 'Music and performing', description: 'Talk about music, instruments, and performing.',
    words: [
      { vietnamese: 'Bài hát', english: 'Song', pronunciation: 'by haht', exampleVi: 'Bài hát này rất hay.', exampleEn: 'This song is very good.' },
      { vietnamese: 'Đàn ghi-ta', english: 'Guitar', pronunciation: 'dahn gee-tah', exampleVi: 'Bạn tôi chơi đàn ghi-ta.', exampleEn: 'My friend plays guitar.' },
      { vietnamese: 'Đàn piano', english: 'Piano', pronunciation: 'dahn pee-ah-noh', exampleVi: 'Em gái học đàn piano.', exampleEn: 'My younger sister learns piano.' },
      { vietnamese: 'Hát', english: 'Sing', pronunciation: 'haht', exampleVi: 'Chúng tôi hát cùng nhau.', exampleEn: 'We sing together.' },
      { vietnamese: 'Nhảy', english: 'Dance / jump', pronunciation: 'nye', exampleVi: 'Họ nhảy theo nhạc.', exampleEn: 'They dance to the music.' },
      { vietnamese: 'Buổi hòa nhạc', english: 'Concert', pronunciation: 'boo-ee hwah nyahk', exampleVi: 'Tối nay có buổi hòa nhạc.', exampleEn: 'There is a concert tonight.' }
    ]
  },
  {
    id: 'technology', title: 'Technology and communication', description: 'Use everyday words for phones, computers, and messages.',
    words: [
      { vietnamese: 'Điện thoại', english: 'Phone', pronunciation: 'dee-un thwhy', exampleVi: 'Điện thoại của tôi ở đây.', exampleEn: 'My phone is here.' },
      { vietnamese: 'Máy tính', english: 'Computer', pronunciation: 'my ting', exampleVi: 'Tôi làm việc trên máy tính.', exampleEn: 'I work on the computer.' },
      { vietnamese: 'Internet', english: 'Internet', pronunciation: 'in-ter-net', exampleVi: 'Ở đây có Internet không?', exampleEn: 'Is there internet here?' },
      { vietnamese: 'Tin nhắn', english: 'Text message', pronunciation: 'tin nyahn', exampleVi: 'Tôi gửi tin nhắn cho bạn.', exampleEn: 'I send you a text message.' },
      { vietnamese: 'Email', english: 'Email', pronunciation: 'ee-mayl', exampleVi: 'Tôi gửi email hôm nay.', exampleEn: 'I send an email today.' },
      { vietnamese: 'Sạc pin', english: 'Charge the battery', pronunciation: 'sahk pin', exampleVi: 'Tôi cần sạc pin điện thoại.', exampleEn: 'I need to charge my phone.' }
    ]
  },
  {
    id: 'chores', title: 'Household chores', description: 'Describe a few small jobs you do around the home.',
    words: [
      { vietnamese: 'Dọn nhà', english: 'Clean the house', pronunciation: 'zawn nya', exampleVi: 'Tôi dọn nhà vào thứ Bảy.', exampleEn: 'I clean the house on Saturday.' },
      { vietnamese: 'Quét nhà', english: 'Sweep the floor', pronunciation: 'kwet nya', exampleVi: 'Em quét nhà giúp mẹ.', exampleEn: 'I help Mom sweep the floor.' },
      { vietnamese: 'Rửa bát', english: 'Wash the dishes', pronunciation: 'zoo-uh baht', exampleVi: 'Anh rửa bát sau bữa tối.', exampleEn: 'He washes the dishes after dinner.' },
      { vietnamese: 'Giặt quần áo', english: 'Wash clothes', pronunciation: 'zaht kwuhn ow', exampleVi: 'Tôi giặt quần áo hôm nay.', exampleEn: 'I wash clothes today.' },
      { vietnamese: 'Lau nhà', english: 'Mop the floor', pronunciation: 'low nya', exampleVi: 'Bố lau nhà buổi sáng.', exampleEn: 'Dad mops the floor in the morning.' },
      { vietnamese: 'Đổ rác', english: 'Take out the trash', pronunciation: 'duh zuh-ahk', exampleVi: 'Làm ơn đổ rác.', exampleEn: 'Please take out the trash.' }
    ]
  },
  {
    id: 'bathroom', title: 'In the bathroom', description: 'Name common bathroom items and routines.',
    words: [
      { vietnamese: 'Bàn chải đánh răng', english: 'Toothbrush', pronunciation: 'bahn chai dahng rahng', exampleVi: 'Bàn chải đánh răng ở trong phòng tắm.', exampleEn: 'The toothbrush is in the bathroom.' },
      { vietnamese: 'Kem đánh răng', english: 'Toothpaste', pronunciation: 'kem dahng rahng', exampleVi: 'Tôi cần kem đánh răng.', exampleEn: 'I need toothpaste.' },
      { vietnamese: 'Xà phòng', english: 'Soap', pronunciation: 'sah fohng', exampleVi: 'Xà phòng ở cạnh bồn rửa.', exampleEn: 'The soap is beside the sink.' },
      { vietnamese: 'Khăn tắm', english: 'Bath towel', pronunciation: 'kahn tahm', exampleVi: 'Khăn tắm sạch ở đây.', exampleEn: 'The clean towel is here.' },
      { vietnamese: 'Vòi sen', english: 'Shower', pronunciation: 'voy sen', exampleVi: 'Vòi sen ở trong phòng tắm.', exampleEn: 'The shower is in the bathroom.' },
      { vietnamese: 'Dầu gội', english: 'Shampoo', pronunciation: 'zow goy', exampleVi: 'Tôi mua dầu gội mới.', exampleEn: 'I buy new shampoo.' }
    ]
  },
  {
    id: 'bedroom', title: 'In the bedroom', description: 'Learn the names of a few things in a bedroom.',
    words: [
      { vietnamese: 'Giường', english: 'Bed', pronunciation: 'zuh-uhng', exampleVi: 'Con mèo ngủ trên giường.', exampleEn: 'The cat sleeps on the bed.' },
      { vietnamese: 'Gối', english: 'Pillow', pronunciation: 'goy', exampleVi: 'Cái gối mềm.', exampleEn: 'The pillow is soft.' },
      { vietnamese: 'Chăn', english: 'Blanket', pronunciation: 'chahn', exampleVi: 'Tôi cần một cái chăn.', exampleEn: 'I need a blanket.' },
      { vietnamese: 'Tủ quần áo', english: 'Wardrobe', pronunciation: 'too kwuhn ow', exampleVi: 'Áo ở trong tủ quần áo.', exampleEn: 'The shirt is in the wardrobe.' },
      { vietnamese: 'Cửa sổ', english: 'Window', pronunciation: 'koo-uh suh', exampleVi: 'Mở cửa sổ, làm ơn.', exampleEn: 'Open the window, please.' },
      { vietnamese: 'Đèn', english: 'Light / lamp', pronunciation: 'den', exampleVi: 'Tắt đèn trước khi ngủ.', exampleEn: 'Turn off the light before sleeping.' }
    ]
  },
  {
    id: 'cooking', title: 'Cooking tools', description: 'Recognize simple kitchen tools and dishes.',
    words: [
      { vietnamese: 'Nhà bếp', english: 'Kitchen', pronunciation: 'nya bep', exampleVi: 'Mẹ đang ở trong nhà bếp.', exampleEn: 'Mom is in the kitchen.' },
      { vietnamese: 'Nồi', english: 'Pot', pronunciation: 'noy', exampleVi: 'Canh ở trong nồi.', exampleEn: 'The soup is in the pot.' },
      { vietnamese: 'Chảo', english: 'Pan', pronunciation: 'chow', exampleVi: 'Trứng ở trong chảo.', exampleEn: 'The eggs are in the pan.' },
      { vietnamese: 'Dao', english: 'Knife', pronunciation: 'zow', exampleVi: 'Con dao ở trên bàn.', exampleEn: 'The knife is on the table.' },
      { vietnamese: 'Thìa', english: 'Spoon', pronunciation: 'thee-uh', exampleVi: 'Tôi ăn súp bằng thìa.', exampleEn: 'I eat soup with a spoon.' },
      { vietnamese: 'Đũa', english: 'Chopsticks', pronunciation: 'doo-uh', exampleVi: 'Tôi dùng đũa để ăn.', exampleEn: 'I use chopsticks to eat.' }
    ]
  },
  {
    id: 'breakfast', title: 'Breakfast foods', description: 'Talk about simple foods you might have for breakfast.',
    words: [
      { vietnamese: 'Trứng', english: 'Egg', pronunciation: 'choong', exampleVi: 'Tôi ăn trứng vào buổi sáng.', exampleEn: 'I eat eggs in the morning.' },
      { vietnamese: 'Bánh bao', english: 'Steamed bun', pronunciation: 'bahn bow', exampleVi: 'Tôi mua một cái bánh bao.', exampleEn: 'I buy a steamed bun.' },
      { vietnamese: 'Cháo', english: 'Rice porridge', pronunciation: 'chow', exampleVi: 'Cháo nóng rất ngon.', exampleEn: 'Hot rice porridge is delicious.' },
      { vietnamese: 'Bơ', english: 'Butter / avocado', pronunciation: 'buh', exampleVi: 'Tôi ăn bánh mì với bơ.', exampleEn: 'I eat bread with butter.' },
      { vietnamese: 'Đường', english: 'Sugar', pronunciation: 'zuh-uhng', exampleVi: 'Tôi cho đường vào trà.', exampleEn: 'I put sugar in my tea.' },
      { vietnamese: 'Muối', english: 'Salt', pronunciation: 'moo-oh-ee', exampleVi: 'Món ăn cần thêm muối.', exampleEn: 'The dish needs more salt.' }
    ]
  },
  {
    id: 'seasons', title: 'Months and seasons', description: 'Talk about the months of the year and the seasons.',
    words: [
      { vietnamese: 'Tháng Một', english: 'January', pronunciation: 'thahng moht', exampleVi: 'Sinh nhật tôi vào tháng Một.', exampleEn: 'My birthday is in January.' },
      { vietnamese: 'Tháng Hai', english: 'February', pronunciation: 'thahng high', exampleVi: 'Tháng Hai có ít ngày.', exampleEn: 'February has fewer days.' },
      { vietnamese: 'Tháng Ba', english: 'March', pronunciation: 'thahng bah', exampleVi: 'Trường học mở cửa vào tháng Ba.', exampleEn: 'School opens in March.' },
      { vietnamese: 'Tháng Tư', english: 'April', pronunciation: 'thahng tuh', exampleVi: 'Tháng Tư thường ấm.', exampleEn: 'April is often warm.' },
      { vietnamese: 'Mùa xuân', english: 'Spring', pronunciation: 'moo-uh shoo-uhn', exampleVi: 'Mùa xuân có nhiều hoa.', exampleEn: 'There are many flowers in spring.' },
      { vietnamese: 'Mùa hè', english: 'Summer', pronunciation: 'moo-uh heh', exampleVi: 'Mùa hè trời nóng.', exampleEn: 'It is hot in summer.' },
      { vietnamese: 'Mùa thu', english: 'Autumn / fall', pronunciation: 'moo-uh too', exampleVi: 'Mùa thu có gió mát.', exampleEn: 'There is a cool breeze in autumn.' },
      { vietnamese: 'Mùa đông', english: 'Winter', pronunciation: 'moo-uh dawm', exampleVi: 'Mùa đông tôi mặc áo khoác.', exampleEn: 'I wear a coat in winter.' }
    ]
  },
  {
    id: 'city-services', title: 'Around the city', description: 'Find helpful places and services in a town.',
    words: [
      { vietnamese: 'Công viên', english: 'Park', pronunciation: 'kawng vee-un', exampleVi: 'Chúng tôi đi bộ trong công viên.', exampleEn: 'We walk in the park.' },
      { vietnamese: 'Ngân hàng', english: 'Bank', pronunciation: 'nguhn hahng', exampleVi: 'Ngân hàng mở cửa lúc tám giờ.', exampleEn: 'The bank opens at eight.' },
      { vietnamese: 'Bưu điện', english: 'Post office', pronunciation: 'boo dee-un', exampleVi: 'Bưu điện ở gần chợ.', exampleEn: 'The post office is near the market.' },
      { vietnamese: 'Thư viện', english: 'Library', pronunciation: 'thoo vee-un', exampleVi: 'Tôi đọc sách ở thư viện.', exampleEn: 'I read books at the library.' },
      { vietnamese: 'Rạp chiếu phim', english: 'Movie theater', pronunciation: 'rahp chee-u feem', exampleVi: 'Rạp chiếu phim ở trung tâm.', exampleEn: 'The movie theater is downtown.' },
      { vietnamese: 'Siêu thị', english: 'Supermarket', pronunciation: 'see-u thee', exampleVi: 'Tôi mua thức ăn ở siêu thị.', exampleEn: 'I buy food at the supermarket.' }
    ]
  },
  {
    id: 'money', title: 'Money and paying', description: 'Use simple phrases when paying for something.',
    words: [
      { vietnamese: 'Tiền mặt', english: 'Cash', pronunciation: 'tee-un maht', exampleVi: 'Tôi trả bằng tiền mặt.', exampleEn: 'I pay with cash.' },
      { vietnamese: 'Thẻ ngân hàng', english: 'Bank card', pronunciation: 'theh nguhn hahng', exampleVi: 'Bạn có nhận thẻ ngân hàng không?', exampleEn: 'Do you accept bank cards?' },
      { vietnamese: 'Hóa đơn', english: 'Bill / receipt', pronunciation: 'hwah duhn', exampleVi: 'Tôi cần hóa đơn.', exampleEn: 'I need a receipt.' },
      { vietnamese: 'Tiền lẻ', english: 'Small change', pronunciation: 'tee-un leh', exampleVi: 'Bạn có tiền lẻ không?', exampleEn: 'Do you have small change?' },
      { vietnamese: 'Trả tiền', english: 'Pay money', pronunciation: 'chah tee-un', exampleVi: 'Tôi trả tiền ở đây.', exampleEn: 'I pay here.' },
      { vietnamese: 'Miễn phí', english: 'Free of charge', pronunciation: 'mee-un fee', exampleVi: 'Nước ở đây miễn phí.', exampleEn: 'The water here is free.' }
    ]
  },
  {
    id: 'beach', title: 'At the beach', description: 'Describe a day by the sea.',
    words: [
      { vietnamese: 'Bãi biển', english: 'Beach', pronunciation: 'by bee-un', exampleVi: 'Bãi biển rất đẹp.', exampleEn: 'The beach is beautiful.' },
      { vietnamese: 'Biển', english: 'Sea', pronunciation: 'bee-un', exampleVi: 'Biển hôm nay xanh.', exampleEn: 'The sea is blue today.' },
      { vietnamese: 'Cát', english: 'Sand', pronunciation: 'kaht', exampleVi: 'Cát rất nóng.', exampleEn: 'The sand is very hot.' },
      { vietnamese: 'Vỏ sò', english: 'Seashell', pronunciation: 'vaw saw', exampleVi: 'Em bé nhặt một cái vỏ sò.', exampleEn: 'The child picks up a seashell.' },
      { vietnamese: 'Đảo', english: 'Island', pronunciation: 'dow', exampleVi: 'Con đảo này nhỏ.', exampleEn: 'This island is small.' },
      { vietnamese: 'Áo tắm', english: 'Swimsuit', pronunciation: 'ow tahm', exampleVi: 'Tôi mang áo tắm đi biển.', exampleEn: 'I bring a swimsuit to the beach.' }
    ]
  },
  {
    id: 'personality', title: 'Personality and character', description: 'Use kind, simple words to describe someone.',
    words: [
      { vietnamese: 'Thân thiện', english: 'Friendly', pronunciation: 'thuhn tee-un', exampleVi: 'Cô giáo rất thân thiện.', exampleEn: 'The teacher is very friendly.' },
      { vietnamese: 'Tốt bụng', english: 'Kind-hearted', pronunciation: 'toht boomg', exampleVi: 'Bạn tôi rất tốt bụng.', exampleEn: 'My friend is very kind.' },
      { vietnamese: 'Vui tính', english: 'Cheerful / fun', pronunciation: 'voo-ee ting', exampleVi: 'Anh ấy vui tính.', exampleEn: 'He is cheerful.' },
      { vietnamese: 'Chăm chỉ', english: 'Hardworking', pronunciation: 'chahm chee', exampleVi: 'Chị tôi chăm chỉ học bài.', exampleEn: 'My older sister studies hard.' },
      { vietnamese: 'Nhút nhát', english: 'Shy', pronunciation: 'nyoot nyaht', exampleVi: 'Lúc đầu tôi hơi nhút nhát.', exampleEn: 'At first, I am a little shy.' },
      { vietnamese: 'Thông minh', english: 'Smart', pronunciation: 'thawng meen', exampleVi: 'Bạn ấy rất thông minh.', exampleEn: 'That person is very smart.' }
    ]
  },
  {
    id: 'directions', title: 'Giving directions', description: 'Understand a few more helpful direction words.',
    words: [
      { vietnamese: 'Đi thẳng', english: 'Go straight', pronunciation: 'dee thahng', exampleVi: 'Đi thẳng đến ngã tư.', exampleEn: 'Go straight to the intersection.' },
      { vietnamese: 'Rẽ trái', english: 'Turn left', pronunciation: 'zeh chai', exampleVi: 'Rẽ trái ở đây.', exampleEn: 'Turn left here.' },
      { vietnamese: 'Rẽ phải', english: 'Turn right', pronunciation: 'zeh fy', exampleVi: 'Rẽ phải sau ngân hàng.', exampleEn: 'Turn right after the bank.' },
      { vietnamese: 'Gần', english: 'Near', pronunciation: 'guhn', exampleVi: 'Bưu điện ở gần đây.', exampleEn: 'The post office is nearby.' },
      { vietnamese: 'Xa', english: 'Far', pronunciation: 'sah', exampleVi: 'Sân bay khá xa.', exampleEn: 'The airport is quite far.' },
      { vietnamese: 'Đối diện', english: 'Opposite / across from', pronunciation: 'doy zee-un', exampleVi: 'Quán cà phê đối diện công viên.', exampleEn: 'The café is across from the park.' }
    ]
  },
  {
    id: 'workplace', title: 'At work', description: 'Practice common words for a workplace and a workday.',
    words: [
      { vietnamese: 'Văn phòng', english: 'Office', pronunciation: 'vuhn fohng', exampleVi: 'Tôi làm việc ở văn phòng.', exampleEn: 'I work in an office.' },
      { vietnamese: 'Đồng nghiệp', english: 'Coworker', pronunciation: 'dawng ngee-up', exampleVi: 'Đồng nghiệp của tôi thân thiện.', exampleEn: 'My coworker is friendly.' },
      { vietnamese: 'Cuộc họp', english: 'Meeting', pronunciation: 'koo-uhk hawp', exampleVi: 'Cuộc họp bắt đầu lúc chín giờ.', exampleEn: 'The meeting starts at nine.' },
      { vietnamese: 'Dự án', english: 'Project', pronunciation: 'zoo-uh ahn', exampleVi: 'Dự án này rất thú vị.', exampleEn: 'This project is very interesting.' },
      { vietnamese: 'Nghỉ giải lao', english: 'Take a break', pronunciation: 'nghee zye low', exampleVi: 'Chúng tôi nghỉ giải lao lúc mười giờ.', exampleEn: 'We take a break at ten.' },
      { vietnamese: 'Tan làm', english: 'Finish work', pronunciation: 'tahn lam', exampleVi: 'Tôi tan làm lúc năm giờ.', exampleEn: 'I finish work at five.' }
    ]
  },
  {
    id: 'polite-phrases', title: 'Helpful polite phrases', description: 'Ask someone to repeat or explain something politely.',
    words: [
      { vietnamese: 'Bạn nói lại được không?', english: 'Could you say that again?', pronunciation: 'ban noy lie duhk khawng', exampleVi: 'Xin lỗi, bạn nói lại được không?', exampleEn: 'Sorry, could you say that again?' },
      { vietnamese: 'Nói chậm thôi', english: 'Speak slowly, please', pronunciation: 'noy chahm thoy', exampleVi: 'Làm ơn nói chậm thôi.', exampleEn: 'Please speak slowly.' },
      { vietnamese: 'Tôi hiểu', english: 'I understand', pronunciation: 'toy hew', exampleVi: 'Vâng, tôi hiểu rồi.', exampleEn: 'Yes, I understand now.' },
      { vietnamese: 'Tôi không hiểu', english: 'I do not understand', pronunciation: 'toy khawng hew', exampleVi: 'Xin lỗi, tôi không hiểu.', exampleEn: 'Sorry, I do not understand.' },
      { vietnamese: 'Bạn có thể giúp tôi không?', english: 'Can you help me?', pronunciation: 'ban gaw teh yoop toy khawng', exampleVi: 'Bạn có thể giúp tôi tìm đường không?', exampleEn: 'Can you help me find the way?' },
      { vietnamese: 'Rất vui được gặp bạn', english: 'Nice to meet you', pronunciation: 'zuht voo-ee duhk gap ban', exampleVi: 'Rất vui được gặp bạn hôm nay.', exampleEn: 'It is nice to meet you today.' }
    ]
  },
  {
    id: 'appliances', title: 'Home appliances', description: 'Name a few useful appliances around the home.',
    words: [
      { vietnamese: 'Tủ lạnh', english: 'Refrigerator', pronunciation: 'too lahnh', exampleVi: 'Sữa ở trong tủ lạnh.', exampleEn: 'The milk is in the refrigerator.' },
      { vietnamese: 'Bếp', english: 'Stove', pronunciation: 'bep', exampleVi: 'Nồi ở trên bếp.', exampleEn: 'The pot is on the stove.' },
      { vietnamese: 'Máy giặt', english: 'Washing machine', pronunciation: 'my zaht', exampleVi: 'Máy giặt đang chạy.', exampleEn: 'The washing machine is running.' },
      { vietnamese: 'Điều hòa', english: 'Air conditioner', pronunciation: 'dee-u hwah', exampleVi: 'Bật điều hòa, làm ơn.', exampleEn: 'Please turn on the air conditioner.' },
      { vietnamese: 'Lò vi sóng', english: 'Microwave', pronunciation: 'law vee sawng', exampleVi: 'Tôi hâm nóng thức ăn bằng lò vi sóng.', exampleEn: 'I heat food in the microwave.' },
      { vietnamese: 'Tivi', english: 'Television', pronunciation: 'tee-vee', exampleVi: 'Ông xem tivi buổi tối.', exampleEn: 'Grandpa watches television in the evening.' }
    ]
  },
  {
    id: 'rail-travel', title: 'Traveling by train', description: 'Use practical words for a train journey.',
    words: [
      { vietnamese: 'Tàu hỏa', english: 'Train', pronunciation: 'tow hwah', exampleVi: 'Tôi đi Huế bằng tàu hỏa.', exampleEn: 'I travel to Huế by train.' },
      { vietnamese: 'Sân ga', english: 'Train platform', pronunciation: 'suhn gah', exampleVi: 'Tàu ở sân ga số hai.', exampleEn: 'The train is at platform two.' },
      { vietnamese: 'Ghế ngồi', english: 'Seat', pronunciation: 'gheh ngoy', exampleVi: 'Ghế ngồi của tôi ở đây.', exampleEn: 'My seat is here.' },
      { vietnamese: 'Khởi hành', english: 'Depart', pronunciation: 'khoy hahn', exampleVi: 'Tàu khởi hành lúc sáu giờ.', exampleEn: 'The train departs at six.' },
      { vietnamese: 'Đến nơi', english: 'Arrive', pronunciation: 'den nuh-ee', exampleVi: 'Chúng tôi đến nơi vào buổi trưa.', exampleEn: 'We arrive around noon.' },
      { vietnamese: 'Trễ', english: 'Late / delayed', pronunciation: 'cheh', exampleVi: 'Tàu hôm nay bị trễ.', exampleEn: 'The train is delayed today.' }
    ]
  },
  {
    id: 'weather-more', title: 'More weather words', description: 'Describe clouds, wind, and a stormy day.',
    words: [
      { vietnamese: 'Nhiều mây', english: 'Cloudy', pronunciation: 'nye-u may', exampleVi: 'Hôm nay trời nhiều mây.', exampleEn: 'It is cloudy today.' },
      { vietnamese: 'Có gió', english: 'Windy', pronunciation: 'gaw zaw', exampleVi: 'Trời có gió ở ngoài biển.', exampleEn: 'It is windy by the sea.' },
      { vietnamese: 'Cơn bão', english: 'Storm', pronunciation: 'kuhn bow', exampleVi: 'Cơn bão đến vào buổi tối.', exampleEn: 'The storm arrives in the evening.' },
      { vietnamese: 'Sấm', english: 'Thunder', pronunciation: 'sahm', exampleVi: 'Tôi nghe thấy tiếng sấm.', exampleEn: 'I hear thunder.' },
      { vietnamese: 'Chớp', english: 'Lightning', pronunciation: 'chuhp', exampleVi: 'Có chớp trên bầu trời.', exampleEn: 'There is lightning in the sky.' },
      { vietnamese: 'Cầu vồng', english: 'Rainbow', pronunciation: 'kuh-ow vawng', exampleVi: 'Có cầu vồng sau cơn mưa.', exampleEn: 'There is a rainbow after the rain.' }
    ]
  },
  {
    id: 'wild-animals', title: 'Wild animals', description: 'Learn the names of a few animals you may see at a zoo.',
    words: [
      { vietnamese: 'Voi', english: 'Elephant', pronunciation: 'voy', exampleVi: 'Con voi rất to.', exampleEn: 'The elephant is very big.' },
      { vietnamese: 'Hổ', english: 'Tiger', pronunciation: 'hoh', exampleVi: 'Con hổ đang ngủ.', exampleEn: 'The tiger is sleeping.' },
      { vietnamese: 'Khỉ', english: 'Monkey', pronunciation: 'khee', exampleVi: 'Con khỉ ở trên cây.', exampleEn: 'The monkey is in the tree.' },
      { vietnamese: 'Thỏ', english: 'Rabbit', pronunciation: 'thaw', exampleVi: 'Con thỏ ăn cà rốt.', exampleEn: 'The rabbit eats a carrot.' },
      { vietnamese: 'Gấu', english: 'Bear', pronunciation: 'gow', exampleVi: 'Con gấu đang uống nước.', exampleEn: 'The bear is drinking water.' },
      { vietnamese: 'Khỉ đột', english: 'Gorilla', pronunciation: 'khee duht', exampleVi: 'Khỉ đột sống trong rừng.', exampleEn: 'Gorillas live in the forest.' }
    ]
  },
  {
    id: 'garden', title: 'In the garden', description: 'Describe plants and simple gardening activities.',
    words: [
      { vietnamese: 'Khu vườn', english: 'Garden', pronunciation: 'khoo vuhn', exampleVi: 'Bà có một khu vườn nhỏ.', exampleEn: 'Grandma has a small garden.' },
      { vietnamese: 'Cỏ', english: 'Grass', pronunciation: 'gaw', exampleVi: 'Cỏ xanh sau cơn mưa.', exampleEn: 'The grass is green after the rain.' },
      { vietnamese: 'Lá', english: 'Leaf', pronunciation: 'lah', exampleVi: 'Chiếc lá rơi xuống đất.', exampleEn: 'The leaf falls to the ground.' },
      { vietnamese: 'Hạt giống', english: 'Seed', pronunciation: 'haht zawng', exampleVi: 'Tôi trồng hạt giống trong vườn.', exampleEn: 'I plant seeds in the garden.' },
      { vietnamese: 'Tưới cây', english: 'Water the plants', pronunciation: 'too-uh-ee guy', exampleVi: 'Em tưới cây mỗi sáng.', exampleEn: 'I water the plants every morning.' },
      { vietnamese: 'Bông hồng', english: 'Rose', pronunciation: 'bawng hawng', exampleVi: 'Bông hồng màu đỏ.', exampleEn: 'The rose is red.' }
    ]
  },
  {
    id: 'flavors', title: 'Flavors and taste', description: 'Describe how food tastes with these useful words.',
    words: [
      { vietnamese: 'Ngọt', english: 'Sweet', pronunciation: 'ngawt', exampleVi: 'Xoài này rất ngọt.', exampleEn: 'This mango is very sweet.' },
      { vietnamese: 'Chua', english: 'Sour', pronunciation: 'choo-uh', exampleVi: 'Quả chanh có vị chua.', exampleEn: 'Lemon tastes sour.' },
      { vietnamese: 'Cay', english: 'Spicy', pronunciation: 'guy', exampleVi: 'Món này hơi cay.', exampleEn: 'This dish is a little spicy.' },
      { vietnamese: 'Mặn', english: 'Salty', pronunciation: 'mahn', exampleVi: 'Canh hơi mặn.', exampleEn: 'The soup is a little salty.' },
      { vietnamese: 'Đắng', english: 'Bitter', pronunciation: 'dahng', exampleVi: 'Cà phê đen hơi đắng.', exampleEn: 'Black coffee is a little bitter.' },
      { vietnamese: 'Béo', english: 'Rich / creamy', pronunciation: 'beh-oh', exampleVi: 'Món này thơm và béo.', exampleEn: 'This dish is fragrant and rich.' }
    ]
  }
];

lessons.push(...expandedLessons);

lessons.forEach((lesson) => {
  lesson.words.forEach((word) => {
    if (!vocabulary.some((item) => item.vietnamese === word.vietnamese)) {
      vocabulary.push({ ...word, category: lesson.title });
    }
  });
});

const TARGET_VOCABULARY_SIZE = 1000;
const numberDigits = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
const numberPronunciations = {
  một: 'moht', hai: 'high', ba: 'bah', bốn: 'bohn', năm: 'nahm',
  sáu: 'sow', bảy: 'buy', tám: 'tahm', chín: 'cheen',
  mười: 'muh-ee', mươi: 'muh-ee', lăm: 'lahm', mốt: 'moht',
  tư: 'tuh', trăm: 'chahm', lẻ: 'leh'
};
const englishNumberDigits = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen'
];
const englishNumberTens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function numberUnderOneHundred(value) {
  if (value < 20) return englishNumberDigits[value];
  const tens = englishNumberTens[Math.floor(value / 10)];
  return value % 10 ? `${tens}-${englishNumberDigits[value % 10]}` : tens;
}

function englishNumberName(value) {
  if (value < 100) return numberUnderOneHundred(value);
  const hundreds = englishNumberDigits[Math.floor(value / 100)];
  const remainder = value % 100;
  return remainder ? `${hundreds} hundred and ${numberUnderOneHundred(remainder)}` : `${hundreds} hundred`;
}

function vietnameseNumberUnderOneHundred(value) {
  if (value < 10) return numberDigits[value];
  if (value < 20) return `mười ${value === 15 ? 'lăm' : numberDigits[value - 10]}`;
  const tens = numberDigits[Math.floor(value / 10)];
  const ones = value % 10;
  const finalDigit = ones === 1 ? 'mốt' : ones === 4 ? 'tư' : ones === 5 ? 'lăm' : numberDigits[ones];
  return ones ? `${tens} mươi ${finalDigit}` : `${tens} mươi`;
}

function vietnameseNumberName(value) {
  if (value < 100) return vietnameseNumberUnderOneHundred(value);
  const hundreds = numberDigits[Math.floor(value / 100)];
  const remainder = value % 100;
  if (remainder === 0) return `${hundreds} trăm`;
  const ending = remainder < 10
    ? `lẻ ${numberDigits[remainder]}`
    : vietnameseNumberUnderOneHundred(remainder);
  return `${hundreds} trăm ${ending}`;
}

if (vocabulary.length > TARGET_VOCABULARY_SIZE) {
  throw new Error(`Vocabulary already exceeds the ${TARGET_VOCABULARY_SIZE}-card limit.`);
}

const existingVietnameseWords = new Set(vocabulary.map((word) => word.vietnamese));
for (let value = 11; value <= 999 && vocabulary.length < TARGET_VOCABULARY_SIZE; value += 1) {
  const vietnamese = vietnameseNumberName(value);
  if (existingVietnameseWords.has(vietnamese)) continue;
  const english = englishNumberName(value);
  vocabulary.push({
    vietnamese,
    english,
    pronunciation: vietnamese.split(' ').map((syllable) => numberPronunciations[syllable]).join(' '),
    exampleVi: `Có ${vietnamese} quyển sách.`,
    exampleEn: `There are ${english} books.`,
    category: 'Numbers'
  });
  existingVietnameseWords.add(vietnamese);
}

if (vocabulary.length !== TARGET_VOCABULARY_SIZE) {
  throw new Error(`Expected ${TARGET_VOCABULARY_SIZE} vocabulary cards, found ${vocabulary.length}.`);
}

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
  },
  {
    title: 'Buying fruit', setting: 'At a fruit stand',
    lines: [
      { speaker: 'Linh', vi: 'Bạn muốn mua trái cây gì?', pronunciation: 'ban moon moo-uh chai guy zee?', en: 'What fruit would you like to buy?' },
      { speaker: 'Alex', vi: 'Tôi muốn mua xoài và chuối.', pronunciation: 'toy moon moo-uh swhy vah choo-oh-ee.', en: 'I would like to buy mangoes and bananas.' },
      { speaker: 'Linh', vi: 'Bạn muốn bao nhiêu quả?', pronunciation: 'ban moon bow nyew kwah?', en: 'How many would you like?' },
      { speaker: 'Alex', vi: 'Ba quả xoài, làm ơn.', pronunciation: 'bah kwah swhy, lam uhn.', en: 'Three mangoes, please.' }
    ]
  },
  {
    title: 'Shopping for clothes', setting: 'In a clothing shop',
    lines: [
      { speaker: 'Alex', vi: 'Áo sơ mi này có màu xanh không?', pronunciation: 'ow suh mee nai gaw mow sahng khawng?', en: 'Does this shirt come in blue?' },
      { speaker: 'Linh', vi: 'Có. Bạn muốn thử không?', pronunciation: 'gaw. ban moon choo khawng?', en: 'Yes. Would you like to try it on?' },
      { speaker: 'Alex', vi: 'Vâng, phòng thử đồ ở đâu?', pronunciation: 'vuhng, fohng choo daw uh dow?', en: 'Yes, where is the fitting room?' },
      { speaker: 'Linh', vi: 'Ở bên phải, gần cửa.', pronunciation: 'uh ben fy, guhhn koo-uh.', en: 'On the right, near the door.' }
    ]
  },
  {
    title: 'In the classroom', setting: 'Asking a classmate for supplies',
    lines: [
      { speaker: 'Alex', vi: 'Bạn có bút chì không?', pronunciation: 'ban gaw boot chee khawng?', en: 'Do you have a pencil?' },
      { speaker: 'Linh', vi: 'Có, đây là bút chì của tôi.', pronunciation: 'gaw, day lah boot chee kuh toy.', en: 'Yes, here is my pencil.' },
      { speaker: 'Alex', vi: 'Cảm ơn. Tôi cần viết bài tập.', pronunciation: 'kahm uhn. toy kuhn vee-uht by tuh-p.', en: 'Thank you. I need to write my homework.' },
      { speaker: 'Linh', vi: 'Không có gì!', pronunciation: 'khawng gaw zee!', en: 'You are welcome!' }
    ]
  },
  {
    title: 'At the library', setting: 'Finding a book',
    lines: [
      { speaker: 'Alex', vi: 'Xin lỗi, sách tiếng Việt ở đâu?', pronunciation: 'sin loy, sahk tee-uhng vee-uht uh dow?', en: 'Excuse me, where are the Vietnamese books?' },
      { speaker: 'Linh', vi: 'Ở trên tầng hai.', pronunciation: 'uh chun tahng high.', en: 'They are on the second floor.' },
      { speaker: 'Alex', vi: 'Tôi có thể mượn sách không?', pronunciation: 'toy gaw teh muh-uhn sahk khawng?', en: 'Can I borrow a book?' },
      { speaker: 'Linh', vi: 'Có, bạn cần thẻ thư viện.', pronunciation: 'gaw, ban kuhn theh thoo vee-un.', en: 'Yes, you need a library card.' }
    ]
  },
  {
    title: 'Talking about hobbies', setting: 'Getting to know a new friend',
    lines: [
      { speaker: 'Linh', vi: 'Bạn thích làm gì vào cuối tuần?', pronunciation: 'ban thik lam zee vah-oh koo-ee tuhn?', en: 'What do you like to do on weekends?' },
      { speaker: 'Alex', vi: 'Tôi thích đọc sách và chụp ảnh.', pronunciation: 'toy thik dawk sahk vah choop ahn.', en: 'I like reading and taking photos.' },
      { speaker: 'Linh', vi: 'Bạn có thích xem phim không?', pronunciation: 'ban gaw thik sem feem khawng?', en: 'Do you like watching movies?' },
      { speaker: 'Alex', vi: 'Có, tôi thường xem phim ở nhà.', pronunciation: 'gaw, toy thuh-uhng sem feem uh nya.', en: 'Yes, I usually watch movies at home.' }
    ]
  },
  {
    title: 'Playing sports', setting: 'Making plans to exercise',
    lines: [
      { speaker: 'Alex', vi: 'Bạn có muốn chơi cầu lông không?', pronunciation: 'ban gaw moon chuh-ee kuh-ow lawng khawng?', en: 'Would you like to play badminton?' },
      { speaker: 'Linh', vi: 'Có, chúng ta chơi ở đâu?', pronunciation: 'gaw, choong tah chuh-ee uh dow?', en: 'Yes, where shall we play?' },
      { speaker: 'Alex', vi: 'Ở công viên, lúc bốn giờ.', pronunciation: 'uh kawng vee-un, look bohn zuh.', en: 'At the park, at four o’clock.' },
      { speaker: 'Linh', vi: 'Được, hẹn gặp bạn ở đó.', pronunciation: 'duhk, hen gap ban uh daw.', en: 'Sure, see you there.' }
    ]
  },
  {
    title: 'Using the internet', setting: 'Asking for the Wi-Fi password',
    lines: [
      { speaker: 'Alex', vi: 'Xin lỗi, ở đây có Internet không?', pronunciation: 'sin loy, uh day gaw in-ter-net khawng?', en: 'Excuse me, is there internet here?' },
      { speaker: 'Linh', vi: 'Có, bạn cần mật khẩu Wi-Fi không?', pronunciation: 'gaw, ban kuhn maht khow why-fy khawng?', en: 'Yes, do you need the Wi-Fi password?' },
      { speaker: 'Alex', vi: 'Vâng, làm ơn.', pronunciation: 'vuhng, lam uhn.', en: 'Yes, please.' },
      { speaker: 'Linh', vi: 'Tôi viết mật khẩu ở đây nhé.', pronunciation: 'toy vee-uht maht khow uh day nyeh.', en: 'I will write the password here.' }
    ]
  },
  {
    title: 'At the train station', setting: 'Checking a departure',
    lines: [
      { speaker: 'Alex', vi: 'Tàu đi Hà Nội khởi hành lúc mấy giờ?', pronunciation: 'tow dee hah noy khoy hahn look may zuh?', en: 'What time does the train to Hà Nội depart?' },
      { speaker: 'Linh', vi: 'Tàu khởi hành lúc chín giờ.', pronunciation: 'tow khoy hahn look cheen zuh.', en: 'The train departs at nine.' },
      { speaker: 'Alex', vi: 'Sân ga ở đâu?', pronunciation: 'suhn gah uh dow?', en: 'Where is the platform?' },
      { speaker: 'Linh', vi: 'Sân ga số ba. Đi thẳng rồi rẽ trái.', pronunciation: 'suhn gah soh bah. dee thahng roy zeh chai.', en: 'Platform three. Go straight and turn left.' }
    ]
  },
  {
    title: 'At the beach', setting: 'Planning a swim',
    lines: [
      { speaker: 'Linh', vi: 'Bạn có muốn bơi không?', pronunciation: 'ban gaw moon buh-ee khawng?', en: 'Would you like to swim?' },
      { speaker: 'Alex', vi: 'Có, biển hôm nay đẹp quá!', pronunciation: 'gaw, bee-un hohm nai dep kwah!', en: 'Yes, the sea is so beautiful today!' },
      { speaker: 'Linh', vi: 'Bạn có mang áo tắm không?', pronunciation: 'ban gaw mahng ow tahm khawng?', en: 'Did you bring a swimsuit?' },
      { speaker: 'Alex', vi: 'Có. Tôi để khăn tắm trong túi.', pronunciation: 'gaw. toy deh kahn tahm chuhng too-ee.', en: 'Yes. I put a towel in my bag.' }
    ]
  },
  {
    title: 'Choosing a meal', setting: 'At lunch with a friend',
    lines: [
      { speaker: 'Alex', vi: 'Món này có cay không?', pronunciation: 'mawn nai gaw guy khawng?', en: 'Is this dish spicy?' },
      { speaker: 'Linh', vi: 'Hơi cay, nhưng rất ngon.', pronunciation: 'huh-ee guy, nyung zuht ngon.', en: 'A little spicy, but very delicious.' },
      { speaker: 'Alex', vi: 'Tôi thích món ăn ngọt hơn.', pronunciation: 'toy thik mawn uhn ngawt huhn.', en: 'I prefer sweeter food.' },
      { speaker: 'Linh', vi: 'Vậy bạn thử món này nhé.', pronunciation: 'vuhy ban choo mawn nai nyeh.', en: 'Then try this dish.' }
    ]
  },
  {
    title: 'Meeting a coworker', setting: 'At the office',
    lines: [
      { speaker: 'Linh', vi: 'Xin chào, bạn làm việc ở đây à?', pronunciation: 'sin chow, ban lam vee-uht uh day ah?', en: 'Hello, do you work here?' },
      { speaker: 'Alex', vi: 'Vâng, tôi là nhân viên mới.', pronunciation: 'vuhng, toy lah nyuhn vee-un muh-ee.', en: 'Yes, I am a new employee.' },
      { speaker: 'Linh', vi: 'Rất vui được gặp bạn. Tôi là Linh.', pronunciation: 'zuht voo-ee duhk gap ban. toy lah Linh.', en: 'Nice to meet you. I am Linh.' },
      { speaker: 'Alex', vi: 'Rất vui được gặp bạn nữa.', pronunciation: 'zuht voo-ee duhk gap ban nuh-uh.', en: 'Nice to meet you too.' }
    ]
  },
  {
    title: 'Asking someone to repeat', setting: 'Practicing Vietnamese together',
    lines: [
      { speaker: 'Linh', vi: 'Bạn muốn đi đâu vào ngày mai?', pronunciation: 'ban moon dee dow vah-oh ngai my?', en: 'Where would you like to go tomorrow?' },
      { speaker: 'Alex', vi: 'Xin lỗi, bạn nói lại được không?', pronunciation: 'sin loy, ban noy lie duhk khawng?', en: 'Sorry, could you say that again?' },
      { speaker: 'Linh', vi: 'Bạn muốn đi đâu vào ngày mai?', pronunciation: 'ban moon dee dow vah-oh ngai my?', en: 'Where would you like to go tomorrow?' },
      { speaker: 'Alex', vi: 'Tôi muốn đi công viên.', pronunciation: 'toy moon dee kawng vee-un.', en: 'I would like to go to the park.' }
    ]
  }
];

const STORAGE_KEY = 'xin-chao-progress-v1';
const QUIZ_LENGTH = 20;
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
  const query = normalizeSearchText(document.querySelector('#vocabulary-search').value);
  const filteredWords = query
    ? allWords.filter(({ word }) => normalizeSearchText(`${word.vietnamese} ${word.english} ${word.category}`).includes(query))
    : allWords;
  document.querySelector('#word-list').innerHTML = renderCards(allWords.slice(0, 8));
  document.querySelector('#all-word-list').innerHTML = renderCards(filteredWords) || '<p class="search-empty">No words found. Try a different search.</p>';
  document.querySelector('#vocabulary-count').textContent = query
    ? `${filteredWords.length} of ${vocabulary.length} words`
    : `${vocabulary.length} words`;
  document.querySelector('#browse-vocabulary-link').innerHTML = `Browse all ${vocabulary.length} words <span aria-hidden="true">→</span>`;
}

function normalizeSearchText(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase();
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
            <button class="sound-button" data-speak-text="${word.vietnamese}" data-pronunciation="${word.pronunciation}" aria-label="Hear ${word.vietnamese}">▶</button>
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
          <button class="sound-button" data-speak-text="${line.vi}" data-pronunciation="${line.pronunciation}" aria-label="Hear ${line.vi}">▶</button>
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

let browserSpeechRequestId = 0;

function useBrowserSpeech(text, pronunciation, requestId) {
  if (requestId !== speechRequestId || browserSpeechRequestId === requestId) return;
  browserSpeechRequestId = requestId;
  window.clearTimeout(speechTimeout);
  if (activeSpeechAudio) {
    activeSpeechAudio.pause();
    activeSpeechAudio.removeAttribute('src');
    activeSpeechAudio.load();
    activeSpeechAudio = null;
  }
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance !== 'function') {
    showToast('Vietnamese speech is unavailable in this browser.');
    return;
  }

  const voices = window.speechSynthesis.getVoices();
  const vietnameseVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith('vi'));
  const englishVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith('en'));
  if (!vietnameseVoice && !pronunciation) {
    showToast('Online audio failed and no pronunciation guide is available.');
    return;
  }

  const utterance = new SpeechSynthesisUtterance(vietnameseVoice ? text : pronunciation);
  utterance.lang = vietnameseVoice ? 'vi-VN' : 'en-US';
  if (vietnameseVoice || englishVoice) utterance.voice = vietnameseVoice || englishVoice;
  utterance.rate = vietnameseVoice ? 0.9 : 0.85;
  utterance.onstart = () => {
    if (requestId === speechRequestId) {
      showToast(vietnameseVoice ? 'Playing Vietnamese pronunciation.' : 'Reading the pronunciation guide (approximate).');
    }
  };
  utterance.onerror = () => {
    if (requestId === speechRequestId) showToast('Could not play speech. Check your browser sound settings.');
  };

  try {
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    showToast(vietnameseVoice ? 'Playing Vietnamese pronunciation.' : 'Reading the pronunciation guide…');
  } catch (error) {
    console.error('Browser speech synthesis could not start.', error);
    showToast('Could not play speech. Check your browser sound settings.');
  }
}

function speak(text, pronunciation) {
  const requestId = ++speechRequestId;
  window.clearTimeout(speechTimeout);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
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
      console.error('Vietnamese speech audio could not be loaded.', audio.error);
      useBrowserSpeech(text, pronunciation, requestId);
    }, { once: true });

    showToast('Loading Vietnamese pronunciation…');
    speechTimeout = window.setTimeout(() => {
      if (requestId !== speechRequestId) return;
      useBrowserSpeech(text, pronunciation, requestId);
    }, 20000);
    audio.play().catch((error) => {
      if (requestId !== speechRequestId) return;
      console.error('Vietnamese speech audio could not play.', error);
      useBrowserSpeech(text, pronunciation, requestId);
    });
  } catch (error) {
    console.error('Could not start Vietnamese speech audio.', error);
    useBrowserSpeech(text, pronunciation, requestId);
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
document.querySelector('#vocabulary-search').addEventListener('input', renderVocabulary);
['#word-list', '#all-word-list'].forEach((selector) => document.querySelector(selector).addEventListener('click', (event) => {
  const button = event.target.closest('[data-speak]');
  if (button) {
    const word = vocabulary[Number(button.dataset.speak)];
    speak(word.vietnamese, word.pronunciation);
  }
}));
document.querySelector('#conversation-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-speak-text]');
  if (button) speak(button.dataset.speakText, button.dataset.pronunciation);
});
document.querySelector('#lesson-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-speak-text]');
  if (button) speak(button.dataset.speakText, button.dataset.pronunciation);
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
