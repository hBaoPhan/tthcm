"use strict";

/**
 * Danh mục Chương 2 – Chương 6 (phân nhóm theo nội dung đề cương Tư tưởng Hồ Chí Minh, Câu 7 – Câu 190).
 */
const CHAPTERS = [
  {
    id: 2,
    title: "Chương 2",
    subtitle: "Độc lập dân tộc & CM giải phóng dân tộc (Câu 7–45)"
  },
  {
    id: 3,
    title: "Chương 3",
    subtitle: "Chủ nghĩa xã hội & Thời kỳ quá độ (Câu 46–75)"
  },
  {
    id: 4,
    title: "Chương 4",
    subtitle: "Đảng Cộng sản Việt Nam (Câu 76–112)"
  },
  {
    id: 5,
    title: "Chương 5",
    subtitle: "Nhà nước pháp quyền & Dân chủ (Câu 113–120)"
  },
  {
    id: 6,
    title: "Chương 6",
    subtitle: "Văn hóa, Đạo đức & Con người (Câu 121–190)"
  }
];

const QUESTIONS = [
  // ================= CHƯƠNG 2 (Câu 7 – 45) =================
  {
    id: "q7",
    origNum: "Câu 7",
    chapter: 2,
    difficulty: "TB",
    question: "Thực chất của vấn đề dân tộc thuộc địa trong tư tưởng Hồ Chí Minh là gì?",
    options: [
      "Đòi quyền bình đẳng giữa các dân tộc, thành lập nhà nước dân tộc độc lập, trong đó nhân dân là chủ thể tối cao của quyền lực nhà nước",
      "Đòi quyền tự do dân chủ cho nhân dân, thành lập nhà nước dân tộc độc lập, trong đó nhân dân là chủ thể tối cao của quyền lực nhà nước",
      "Đòi quyền tự trị dân tộc dưới sự bảo hộ của ngoại bang, thành lập nhà nước dân tộc độc lập, trong đó nhân dân là chủ thể tối cao của quyền lực nhà nước",
      "Đấu tranh giải phóng dân tộc, thành lập nhà nước dân tộc độc lập, trong đó nhân dân là chủ thể tối cao của quyền lực nhà nước"
    ],
    answer: 3
  },
  {
    id: "q8",
    origNum: "Câu 8",
    chapter: 2,
    difficulty: "TB",
    question: "Theo Nguyễn Ái Quốc, cách mạng giải phóng dân tộc trong thời đại mới muốn giành được thắng lợi phải đi theo:",
    options: [
      "Con đường cứu nước mà những bậc tiền bối đã đi",
      "Con đường giành độc lập của người Mỹ",
      "Con đường giành độc lập của nhân dân Ấn Độ",
      "Con đường cách mạng vô sản"
    ],
    answer: 3
  },
  {
    id: "q9",
    origNum: "Câu 9",
    chapter: 2,
    difficulty: "DỄ",
    question: "Cách mạng giải phóng dân tộc trong thời đại mới muốn giành được thắng lợi phải do:",
    options: [
      "Giai cấp tư sản lãnh đạo",
      "Phải do một cá nhân xuất chúng lãnh đạo",
      "Do tầng lớp trí thức lãnh đạo",
      "Phải do Đảng Cộng sản lãnh đạo"
    ],
    answer: 3
  },
  {
    id: "q10",
    origNum: "Câu 10",
    chapter: 2,
    difficulty: "TB",
    question: "Cách mạng giải phóng dân tộc là sự nghiệp đoàn kết của:",
    options: [
      "Giai cấp công nhân với giai cấp nông dân",
      "Giai cấp công nhân với tầng lớp trí thức",
      "Của toàn dân trên cơ sở liên minh của giai cấp công nhân với giai cấp nông dân và trí thức",
      "Giai cấp công nhân với các nhà công thương giàu có"
    ],
    answer: 2
  },
  {
    id: "q11",
    origNum: "Câu 11",
    chapter: 2,
    difficulty: "TB",
    question: "Cách mạng giải phóng dân tộc muốn giành được thắng lợi cần phải:",
    options: [
      "Dựa vào các nước có nền kinh tế phát triển cao",
      "Được tiến hành một cách chủ động và sáng tạo",
      "Dựa vào thắng lợi của cách mạng ở chính quốc",
      "Dựa vào thắng lợi ở các nước thuộc địa khác"
    ],
    answer: 1
  },
  {
    id: "q12",
    origNum: "Câu 12",
    chapter: 2,
    difficulty: "TB",
    question: "Biện pháp hàng đầu để giành thắng lợi trong cách mạng giải phóng dân tộc phải:",
    options: [
      "Dựa vào bạo lực vũ trang thuần túy",
      "Dùng phương pháp đàm phán hòa bình",
      "Kêu gọi quân đội nước ngoài trợ giúp",
      "Sử dụng bạo lực cách mạng, kết hợp bạo lực chính trị của quần chúng với bạo lực vũ trang"
    ],
    answer: 3
  },
  {
    id: "q13",
    origNum: "Câu 13",
    chapter: 2,
    difficulty: "KHÓ",
    question: "Theo tư tưởng Hồ Chí Minh, lực lượng giải phóng dân tộc, giải phóng giai cấp, giải phóng con người là:",
    options: [
      "Đảng Cộng sản, Khối đại đoàn kết dân tộc mà nòng cốt là liên minh công, nông, trí thức",
      "Các lực lượng cách mạng thế giới, Khối đại đoàn kết dân tộc mà nòng cốt là liên minh công, nông, trí thức",
      "Đảng Cộng sản, Các lực lượng cách mạng thế giới, Khối đại đoàn kết dân tộc mà nòng cốt là liên minh công, nông, trí thức",
      "Nhân loại tiến bộ thế giới, liên minh các lực lượng cách mạng trong nước và cách mạng thế giới"
    ],
    answer: 2
  },
  {
    id: "q14",
    origNum: "Câu 14",
    chapter: 2,
    difficulty: "KHÓ",
    question: "Theo Hồ Chí Minh, ai là người đầu tiên đã đặt cơ sở cho một thời đại mới, thật sự cách mạng trong các nước thuộc địa?",
    options: [
      "C. Mác",
      "Lênin",
      "Hô-xê-mác-ti",
      "Mao Trạch Đông"
    ],
    answer: 1
  },
  {
    id: "q15",
    origNum: "Câu 15",
    chapter: 2,
    difficulty: "KHÓ",
    question: "“Cách mạng là phá cái cũ đổi ra cái mới, cái xấu đổi ra cái tốt”. Câu trên được trích từ tác phẩm nào của Hồ Chí Minh?",
    options: [
      "Sửa đổi lề lối làm việc",
      "Bản án chế độ thực dân Pháp",
      "Đường Cách mệnh",
      "Đạo đức cách mạng"
    ],
    answer: 3
  },
  {
    id: "q16",
    origNum: "Câu 16",
    chapter: 2,
    difficulty: "KHÓ",
    question: "“Công-nông là gốc cách mệnh, còn học trò, nhà buôn nhỏ, điền chủ nhỏ… là bầu bạn cách mệnh của công – nông”. Câu trên được trích từ tác phẩm nào của Nguyễn Ái Quốc?",
    options: [
      "Thư gửi ủy ban hành chính các kỳ, bộ, tổng và làng",
      "Thư gửi đồng bào Nam bộ",
      "Sửa đổi lề lối làm việc",
      "Đường cách mệnh"
    ],
    answer: 3
  },
  {
    id: "q17",
    origNum: "Câu 17",
    chapter: 2,
    difficulty: "KHÓ",
    question: "Câu “chủ trương làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới một xã hội cộng sản” trích từ văn kiện nào?",
    options: [
      "Đường cách mệnh",
      "Chính cương, sách lược vắn tắt",
      "Chương trình tóm tắt của Đảng",
      "Chương trình của mặt trận Việt Minh"
    ],
    answer: 1
  },
  {
    id: "q18",
    origNum: "Câu 18",
    chapter: 2,
    difficulty: "TB",
    question: "“Trong lúc này, quyền lợi của dân tộc là cao hết thảy”. Kết luận trên là nội dung của hội nghị nào của Ban chấp hành Trung ương Đảng Cộng sản Đông Dương do Nguyễn Ái Quốc chủ trì?",
    options: [
      "Hội nghị Trung ương 6 (11/1939)",
      "Hội nghị Trung ương 7 (11/1940)",
      "Hội nghị Trung ương 8 (11/1941)",
      "Hội nghị toàn quốc của Đảng (8/1945)"
    ],
    answer: 2
  },
  {
    id: "q19",
    origNum: "Câu 19",
    chapter: 2,
    difficulty: "KHÓ",
    question: "“Hỡi đồng bào yêu quý! Giờ quyết định vận mệnh của dân tộc đã đến. Toàn quốc đồng bào hãy đứng dậy, đem sức ta mà giải phóng cho ta”. Lời kêu gọi trên được trích từ tác phẩm nào?",
    options: [
      "Quân lệnh số một của ủy ban khởi nghĩa toàn quốc",
      "Lời kêu gọi toàn quốc kháng chiến của Hồ Chủ tịch",
      "Hiệu triệu tổng khởi nghĩa",
      "Tuyên ngôn độc lập"
    ],
    answer: 2
  },
  {
    id: "q20",
    origNum: "Câu 20",
    chapter: 2,
    difficulty: "TB",
    question: "Bác Hồ căn dặn bộ đội “Ngày xưa, các vua Hùng đã có công dựng nước. Ngày nay, Bác cháu ta phải cùng nhau giữ lấy nước”. Đó là lời Bác dặn dò đơn vị nào trước khi về tiếp quản thủ đô?",
    options: [
      "Đại đoàn 312",
      "Đại đoàn 320",
      "Đại đoàn quân tiên phong",
      "Đơn vị bộ đội bảo vệ Bác"
    ],
    answer: 2
  },
  {
    id: "q21",
    origNum: "Câu 21",
    chapter: 2,
    difficulty: "DỄ",
    question: "“Không có gì quý hơn độc lập, tự do” được Bác Hồ khẳng định thời gian nào?",
    options: [
      "Năm 1945",
      "Năm 1954",
      "Năm 1966",
      "Năm 1968"
    ],
    answer: 2
  },
  {
    id: "q22",
    origNum: "Câu 22",
    chapter: 2,
    difficulty: "KHÓ",
    question: "Chọn phương án trả lời đúng với tư tưởng Hồ Chí Minh:",
    options: [
      "Cách mạng giải phóng dân tộc giành thắng lợi đồng thời với cách mạng vô sản ở chính quốc",
      "Cách mạng giải phóng dân tộc giành thắng lợi sau cách mạng vô sản ở chính quốc",
      "Cách mạng giải phóng dân tộc có khả năng giành thắng lợi trước cách mạng vô sản ở chính quốc",
      "Thắng lợi của cách mạng giải phóng dân tộc phụ thuộc vào thắng lợi của cách mạng vô sản ở chính quốc"
    ],
    answer: 2
  },
  {
    id: "q23",
    origNum: "Câu 23",
    chapter: 2,
    difficulty: "DỄ",
    question: "Hồ Chí Minh đã dùng hình ảnh nào dưới đây để chỉ chủ nghĩa tư bản?",
    options: [
      "Con bạch tuộc",
      "Con rồng tre",
      "Con đỉa 2 vòi",
      "Con voi"
    ],
    answer: 2
  },
  {
    id: "q24",
    origNum: "Câu 24",
    chapter: 2,
    difficulty: "DỄ",
    question: "Nội dung cốt lõi của tư tưởng Hồ Chí Minh là:",
    options: [
      "Chủ nghĩa yêu nước",
      "Chủ nghĩa xã hội",
      "Chủ nghĩa nhân đạo chiến đấu",
      "Độc lập dân tộc gắn liền với chủ nghĩa xã hội"
    ],
    answer: 3
  },
  {
    id: "q25",
    origNum: "Câu 25",
    chapter: 2,
    difficulty: "TB",
    question: "Hồ Chí Minh là “Người khởi xướng cuộc đấu tranh giải phóng của các dân tộc thuộc địa trong thế kỷ XX”. Ai đánh giá sự nghiệp của Hồ Chí Minh như trên?",
    options: [
      "Đảng Cộng sản Việt Nam",
      "Ủy ban bảo vệ hòa bình thế giới",
      "Hội chữ thập đỏ quốc tế",
      "Cơ quan văn hóa – giáo dục của Liên hợp quốc"
    ],
    answer: 3
  },
  {
    id: "q26",
    origNum: "Câu 26",
    chapter: 2,
    difficulty: "KHÓ",
    question: "“Phát động chủ nghĩa dân tộc bản xứ nhân danh Quốc tế cộng sản… khi chủ nghĩa dân tộc của họ thắng lợi, nhất định chủ nghĩa dân tộc ấy sẽ biến thành chủ nghĩa quốc tế”. Quan điểm trên của Bác Hồ được trích từ tác phẩm nào?",
    options: [
      "Hồ Chí Minh toàn tập, tập 1",
      "Hồ Chí Minh toàn tập, tập 2",
      "Hồ Chí Minh toàn tập, tập 3",
      "Hồ Chí Minh toàn tập, tập 4"
    ],
    answer: 0
  },
  {
    id: "q27",
    origNum: "Câu 27",
    chapter: 2,
    difficulty: "DỄ",
    question: "Chủ nghĩa dân tộc mà Hồ Chí Minh coi là động lực lớn của đất nước là chủ nghĩa dân tộc gì?",
    options: [
      "Chủ nghĩa dân tộc nước lớn",
      "Chủ nghĩa dân tộc nhược tiểu",
      "Chủ nghĩa quốc gia",
      "Chủ nghĩa dân tộc chân chính"
    ],
    answer: 3
  },
  {
    id: "q28",
    origNum: "Câu 28",
    chapter: 2,
    difficulty: "TB",
    question: "Hồ Chí Minh đứng trên quan điểm nào để giải quyết vấn đề dân tộc?",
    options: [
      "Quan điểm quốc gia dân tộc",
      "Quan điểm chủng tộc (huyết thống, màu da, tiếng nói,…)",
      "Quan điểm đại dân tộc",
      "Quan điểm giai cấp công nhân"
    ],
    answer: 3
  },
  {
    id: "q29",
    origNum: "Câu 29",
    chapter: 2,
    difficulty: "KHÓ",
    question: "“Chỉ có chủ nghĩa xã hội, chủ nghĩa cộng sản mới giải phóng được những dân tộc bị áp bức và những người lao động trên thế giới khỏi ách nô lệ”. Câu trên được Bác phát biểu năm nào?",
    options: [
      "Năm 1920",
      "Năm 1930",
      "Năm 1945",
      "Năm 1960"
    ],
    answer: 3
  },
  {
    id: "q30",
    origNum: "Câu 30",
    chapter: 2,
    difficulty: "KHÓ",
    question: "“Nước được độc lập mà dân không được hưởng hạnh phúc, tự do thì độc lập cũng chẳng có nghĩa lý gì”. Luận điểm trên được trích dẫn từ đâu?",
    options: [
      "Hồ Chí Minh toàn tập, tập 2",
      "Hồ Chí Minh toàn tập, tập 4",
      "Hồ Chí Minh toàn tập, tập 7",
      "Hồ Chí Minh toàn tập, tập 10"
    ],
    answer: 3
  },
  {
    id: "q31",
    origNum: "Câu 31",
    chapter: 2,
    difficulty: "TB",
    question: "Xác định đúng quan điểm của Hồ Chí Minh:",
    options: [
      "Giải phóng giai cấp là tiền đề để giải phóng dân tộc",
      "Giải phóng con người là tiền đề để giải phóng dân tộc",
      "Giải phóng dân tộc là tiền đề để giải phóng giai cấp",
      "Giải phóng xã hội là tiền đề để giải phóng giai cấp"
    ],
    answer: 2
  },
  {
    id: "q32",
    origNum: "Câu 32",
    chapter: 2,
    difficulty: "KHÓ",
    question: "“Trong lúc này, quyền lợi của bộ phận, của giai cấp phải đặt dưới sự sinh tử, sự tồn vong của quốc gia dân tộc. Trong lúc này nếu không giải quyết được vấn đề dân tộc giải phóng, không đòi được độc lập, tự do cho toàn thể dân tộc, thì chẳng những toàn thể quốc gia dân tộc còn chịu mãi kiếp ngựa trâu mà quyền lợi của bộ phận, của giai cấp đến vạn năm cũng không đòi lại được”. Bác nói câu này năm nào?",
    options: [
      "Năm 1945",
      "Năm 1948",
      "Năm 1960",
      "Năm 1941"
    ],
    answer: 3
  },
  {
    id: "q33",
    origNum: "Câu 33",
    chapter: 2,
    difficulty: "KHÓ",
    question: "“Những tư tưởng dân tộc chân chính trong phong trào công nhân bao giờ cũng là những tư tưởng quốc tế chân chính”. Ai nói câu trên?",
    options: [
      "C. Mác",
      "Ph. Ăng-ghen",
      "Hồ Chí Minh",
      "Lênin"
    ],
    answer: 1
  },
  {
    id: "q34",
    origNum: "Câu 34",
    chapter: 2,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, mâu thuẫn chủ yếu trong xã hội thuộc địa phương Đông là gì?",
    options: [
      "Mâu thuẫn giữa giai cấp công nhân với giai cấp tư sản dân tộc",
      "Mâu thuẫn giữa giai cấp công nhân với địa chủ phong kiến",
      "Mâu thuẫn giữa giai cấp nông dân, công nhân, trí thức với địa chủ phong kiến",
      "Mâu thuẫn giữa dân tộc bị áp bức với chủ nghĩa thực dân"
    ],
    answer: 3
  },
  {
    id: "q35",
    origNum: "Câu 35",
    chapter: 2,
    difficulty: "TB",
    question: "Đối tượng của cách mạng thuộc địa là:",
    options: [
      "Giai cấp tư sản bản địa",
      "Địa chủ phong kiến",
      "Bọn phản động, tay sai ôm chân đế quốc",
      "Chủ nghĩa thực dân và bọn tay sai phản động"
    ],
    answer: 3
  },
  {
    id: "q36",
    origNum: "Câu 36",
    chapter: 2,
    difficulty: "TB",
    question: "Vấn đề cơ bản của cách mạng thuộc địa là:",
    options: [
      "Ruộng đất cho nông dân",
      "Là vấn đề dân chủ xã hội",
      "Cải thiện dân sinh",
      "Độc lập dân tộc"
    ],
    answer: 3
  },
  {
    id: "q37",
    origNum: "Câu 37",
    chapter: 2,
    difficulty: "TB",
    question: "“Không có gì quý hơn độc lập, tự do” được Hồ Chí Minh nói vào ngày, tháng, năm nào?",
    options: [
      "Ngày 13/5/1955",
      "Ngày 14/10/1960",
      "Ngày 14/5/1963",
      "Ngày 17/7/1966"
    ],
    answer: 3
  },
  {
    id: "q38",
    origNum: "Câu 38",
    chapter: 2,
    difficulty: "TB",
    question: "Tên gọi Hồ Chí Minh có từ năm nào?",
    options: [
      "1930",
      "1942",
      "1945",
      "1960"
    ],
    answer: 1
  },
  {
    id: "q39",
    origNum: "Câu 39",
    chapter: 2,
    difficulty: "KHÓ",
    question: "Hai câu thơ:\n“Dân ta phải biết sử ta\nCho tường gốc tích nước nhà Việt Nam”.\nĐược Hồ Chí Minh viết vào năm nào?",
    options: [
      "1941",
      "1942",
      "1969",
      "1968"
    ],
    answer: 0
  },
  {
    id: "q40",
    origNum: "Câu 40",
    chapter: 2,
    difficulty: "TB",
    question: "Hồ Chí Minh viết: “Để che đậy sự xấu xa của chế độ bóc lột giết người,… luôn luôn điểm trang cho cái huy chương mục nát của nó bằng những câu châm ngôn lý tưởng: bác ái, bình đẳng, v.v.”. Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Chủ nghĩa dân tộc",
      "Chủ nghĩa tư bản",
      "Chủ nghĩa đế quốc",
      "Chủ nghĩa tư bản thực dân"
    ],
    answer: 3
  },
  {
    id: "q41",
    origNum: "Câu 41",
    chapter: 2,
    difficulty: "DỄ",
    question: "Các Mác bàn nhiều về cuộc đấu tranh chống chủ nghĩa tư bản, Lênin bàn nhiều về cuộc đấu tranh chống chủ nghĩa đế quốc, Hồ Chí Minh tập trung bàn nhiều về cuộc đấu tranh nào? Chống… Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Chống chủ nghĩa tư bản",
      "Chống chủ nghĩa dân tộc",
      "Chống chủ nghĩa thực dân",
      "Chống chủ nghĩa đế quốc"
    ],
    answer: 2
  },
  {
    id: "q42",
    origNum: "Câu 42",
    chapter: 2,
    difficulty: "TB",
    question: "Theo tư tưởng Hồ Chí Minh, đối tượng cần phải đánh đổ của cách mạng ở thuộc địa là gì?",
    options: [
      "Chủ nghĩa thực dân",
      "Tay sai",
      "Địa chủ",
      "Chủ nghĩa thực dân và tay sai phản động"
    ],
    answer: 3
  },
  {
    id: "q43",
    origNum: "Câu 43",
    chapter: 2,
    difficulty: "DỄ",
    question: "Hồ Chí Minh đến với học thuyết cách mạng của chủ nghĩa Mác – Lênin và Người khẳng định: “Cách mạng giải phóng dân tộc muốn thắng lợi phải đi theo con đường…”. Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Cách mạng thuộc địa",
      "Cách mạng tư sản",
      "Cách mạng giải phóng dân tộc",
      "Cách mạng vô sản"
    ],
    answer: 3
  },
  {
    id: "q44",
    origNum: "Câu 44",
    chapter: 2,
    difficulty: "TB",
    question: "Nguyễn Ái Quốc khẳng định: “Tất cả các đồng chí đều biết rằng hiện nay nọc độc và sức sống của con rắn độc…… đang tập trung ở các nước thuộc địa”. Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Đế quốc",
      "Xâm lược",
      "Thực dân",
      "Tư bản chủ nghĩa"
    ],
    answer: 3
  },
  {
    id: "q45",
    origNum: "Câu 45",
    chapter: 2,
    difficulty: "TB",
    question: "Hồ Chí Minh khẳng định: “Chỉ có……. mới cứu nhân loại, đem lại cho mọi người không phân biệt chủng tộc và nguồn gốc sự tự do, bình đẳng, bác ái, đoàn kết, ấm no”. Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Cách mạng vô sản",
      "Giải phóng giai cấp",
      "Chủ nghĩa cộng sản",
      "Giải phóng dân tộc"
    ],
    answer: 2
  },

  // ================= CHƯƠNG 3 (Câu 46 – 75) =================
  {
    id: "q46",
    origNum: "Câu 46",
    chapter: 3,
    difficulty: "DỄ",
    question: "“Chủ nghĩa xã hội là lấy nhà máy, xe lửa, ngân hàng…….. làm của chung. Ai làm nhiều thì ăn nhiều, ai làm ít thì ăn ít, ai không làm thì không ăn, tất nhiên là trừ những người già cả, đau yếu và trẻ con”. Định nghĩa này nhấn mạnh lĩnh vực nào?",
    options: [
      "Chính trị",
      "Xã hội",
      "Kinh tế",
      "Văn hóa"
    ],
    answer: 2
  },
  {
    id: "q47",
    origNum: "Câu 47",
    chapter: 3,
    difficulty: "TB",
    question: "Quan niệm khái quát của Chủ tịch Hồ Chí Minh về chủ nghĩa xã hội là gì?",
    options: [
      "Là chế độ chính trị do nhân dân lao động làm chủ, là chế độ không còn áp bức bóc lột, văn hóa, đạo đức phát triển cao, phát triển toàn diện về kinh tế, chính trị, văn hóa và xã hội.",
      "Là chế độ xã hội có nền kinh tế phát triển gắn với sự phát triển của khoa học kỹ thuật, là chế độ chính trị do nhân dân lao động làm chủ, có nền văn hóa đậm đà bản sắc văn hóa dân tộc.",
      "Là chế độ chính trị phục vụ nhân dân, là chế độ không còn áp bức bóc lột, văn hóa, đạo đức phát triển cao, chế độ xã hội có nền kinh tế phát triển gắn với sự phát triển của khoa học kỹ thuật.",
      "Là chế độ không còn áp bức bóc lột, văn hóa, đạo đức phát triển cao, chế độ xã hội có nền kinh tế phát triển gắn với sự phát triển của khoa học kỹ thuật. Là chế độ chính trị do nhân dân lao động làm chủ."
    ],
    answer: 3
  },
  {
    id: "q48",
    origNum: "Câu 48",
    chapter: 3,
    difficulty: "TB",
    question: "Trong quan niệm của Chủ tịch Hồ Chí Minh, chủ nghĩa xã hội có mấy mục tiêu cơ bản?",
    options: [
      "Hai mục tiêu",
      "Ba mục tiêu",
      "Bốn mục tiêu",
      "Năm mục tiêu"
    ],
    answer: 1
  },
  {
    id: "q49",
    origNum: "Câu 49",
    chapter: 3,
    difficulty: "TB",
    question: "Động lực quan trọng nhất của chủ nghĩa xã hội là gì?",
    options: [
      "Tiền vốn",
      "Tài nguyên thiên nhiên",
      "Khoa học – kỹ thuật",
      "Con người lao động"
    ],
    answer: 3
  },
  {
    id: "q50",
    origNum: "Câu 50",
    chapter: 3,
    difficulty: "TB",
    question: "Trong quan niệm của Bác, chủ nghĩa xã hội là chế độ chính trị mà trong đó:",
    options: [
      "Giai cấp công nhân là người làm chủ",
      "Giai cấp nông dân là người làm chủ",
      "Nhân dân lao động là người làm chủ",
      "Trí thức là người làm chủ"
    ],
    answer: 2
  },
  {
    id: "q51",
    origNum: "Câu 51",
    chapter: 3,
    difficulty: "DỄ",
    question: "Trong tư tưởng Hồ Chí Minh, nền kinh tế xã hội chủ nghĩa là nền kinh tế được tạo lập trên cơ sở đặc trưng nhất, đó là:",
    options: [
      "Nền công nghiệp hiện đại",
      "Nền nông nghiệp hiện đại",
      "Trên cơ sở công hữu về tư liệu sản xuất chủ yếu",
      "Nền công – nông nghiệp hiện đại"
    ],
    answer: 2
  },
  {
    id: "q52",
    origNum: "Câu 52",
    chapter: 3,
    difficulty: "TB",
    question: "Theo quan điểm Hồ Chí Minh, trong thời kỳ quá độ, thành phần kinh tế được ưu tiên phát triển là:",
    options: [
      "Kinh tế hợp tác xã",
      "Kinh tế quốc doanh",
      "Kinh tế tư bản tư nhân",
      "Kinh tế cá thể, tiểu chủ"
    ],
    answer: 1
  },
  {
    id: "q53",
    origNum: "Câu 53",
    chapter: 3,
    difficulty: "TB",
    question: "Quan niệm của Chủ tịch Hồ Chí Minh về cách làm chủ nghĩa xã hội:",
    options: [
      "Đem của dân, sức dân, tài dân làm lợi cho dân",
      "Quản lý nhà nước tập trung, bao cấp",
      "Phải dựa vào các nước xã hội chủ nghĩa",
      "Phải dựa vào các nước tiên tiến"
    ],
    answer: 0
  },
  {
    id: "q54",
    origNum: "Câu 54",
    chapter: 3,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, đâu là mâu thuẫn chủ yếu nhất trong thời kỳ quá độ ở nước ta?",
    options: [
      "Mâu thuẫn giai cấp trong xã hội",
      "Mâu thuẫn giữa cách mạng và phản cách mạng",
      "Mâu thuẫn giữa yêu cầu phát triển cao của đất nước với thực trạng nghèo nàn, lạc hậu",
      "Mâu thuẫn giữa các tầng lớp xã hội"
    ],
    answer: 2
  },
  {
    id: "q55",
    origNum: "Câu 55",
    chapter: 3,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, nguyên tắc phân phối chủ yếu trong chủ nghĩa xã hội là gì?",
    options: [
      "Làm theo năng lực, hưởng theo nhu cầu",
      "Làm theo năng lực hưởng theo lao động",
      "Phân phối bình quân",
      "Phân phối theo vốn và tài sản đóng góp"
    ],
    answer: 1
  },
  {
    id: "q56",
    origNum: "Câu 56",
    chapter: 3,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, đặc trưng nổi bật nhất về chính trị trong chủ nghĩa xã hội là gì?",
    options: [
      "Nhà nước được xây dựng và hoạt động theo pháp luật",
      "Quyền lực nhà nước thuộc về nhân dân",
      "Chế độ công hữu về tư liệu sản xuất chủ yếu",
      "Đảng Cộng sản lãnh đạo"
    ],
    answer: 3
  },
  {
    id: "q57",
    origNum: "Câu 57",
    chapter: 3,
    difficulty: "DỄ",
    question: "Trong cải tạo xã hội chủ nghĩa, Hồ Chí Minh chủ trương đối xử với giai cấp tư sản dân tộc như thế nào?",
    options: [
      "Xử bắn, xử tù họ",
      "Tịch thu tài sản của họ",
      "Cải tạo họ thành người lao động mới",
      "Coi họ là đối tượng nguy hiểm"
    ],
    answer: 2
  },
  {
    id: "q58",
    origNum: "Câu 58",
    chapter: 3,
    difficulty: "KHÓ",
    question: "“Toàn Đảng, toàn dân ta đoàn kết phấn đấu xây dựng một nước Việt Nam hòa bình, thống nhất, dân chủ, độc lập và giàu mạnh, và góp phần xứng đáng vào sự nghiệp cách mạng thế giới”. Câu nói trên trích trong văn kiện nào của Hồ Chí Minh?",
    options: [
      "Chính cương vắn tắt",
      "Tuyên ngôn độc lập",
      "Di chúc",
      "Lời kêu gọi toàn quốc kháng chiến"
    ],
    answer: 2
  },
  {
    id: "q59",
    origNum: "Câu 59",
    chapter: 3,
    difficulty: "TB",
    question: "Con đường cứu nước của Hồ Chí Minh là độc lập dân tộc gắn liền với chủ nghĩa xã hội. Năm 1960, Hồ Chí Minh nói: “Chỉ có chủ nghĩa xã hội, chủ nghĩa cộng sản mới giải phóng các dân tộc bị áp bức và… trên thế giới khỏi ách nô lệ”. Điền vào chỗ trống những từ còn thiếu (theo đáp án đề cương):",
    options: [
      "Chủ nghĩa xã hội",
      "Dân tộc",
      "Cộng sản chủ nghĩa",
      "Công nghiệp hóa, hiện đại hóa"
    ],
    answer: 0
  },
  {
    id: "q60",
    origNum: "Câu 60",
    chapter: 3,
    difficulty: "TB",
    question: "Hồ Chí Minh khẳng định: “Yêu Tổ quốc, yêu nhân dân phải gắn liền với yêu…, vì có tiến lên chủ nghĩa xã hội thì nhân dân mình mỗi ngày một no ấm thêm, Tổ quốc mỗi ngày một giàu mạnh thêm”. Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Chủ nghĩa xã hội",
      "Dân tộc",
      "Cộng sản chủ nghĩa",
      "Công nghiệp hóa, hiện đại hóa"
    ],
    answer: 0
  },
  {
    id: "q61",
    origNum: "Câu 61",
    chapter: 3,
    difficulty: "TB",
    question: "Theo quan điểm của Hồ Chí Minh: tiến lên… là bước phát triển tất yếu ở Việt Nam sau khi nước nhà đã giành độc lập theo con đường cách mạng vô sản. Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Chủ nghĩa xã hội",
      "Chủ nghĩa xã hội, chủ nghĩa cộng sản",
      "Chủ nghĩa cộng sản",
      "Giải phóng dân tộc, giải phóng giai cấp, giải phóng con người"
    ],
    answer: 0
  },
  {
    id: "q62",
    origNum: "Câu 62",
    chapter: 3,
    difficulty: "DỄ",
    question: "Hồ Chí Minh tiếp cận chủ nghĩa xã hội từ những phương diện nào?",
    options: [
      "Khát vọng giải phóng dân tộc Việt Nam",
      "Đạo đức",
      "Văn hóa",
      "Khát vọng giải phóng dân tộc Việt Nam, đạo đức và văn hóa"
    ],
    answer: 3
  },
  {
    id: "q63",
    origNum: "Câu 63",
    chapter: 3,
    difficulty: "DỄ",
    question: "Hồ Chí Minh nói: “Mục đích của chủ nghĩa xã hội là không ngừng nâng cao….... của nhân dân”. Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Lối sống",
      "Nếp sống",
      "Mức sống",
      "Đời sống"
    ],
    answer: 2
  },
  {
    id: "q64",
    origNum: "Câu 64",
    chapter: 3,
    difficulty: "TB",
    question: "Trong lý luận xây dựng con người xã hội chủ nghĩa, Hồ Chí Minh cho rằng: “Muốn có con người xã hội chủ nghĩa, phải có…”. Điền vào chỗ trống từ còn thiếu:",
    options: [
      "Lý luận chủ nghĩa Mác – Lênin",
      "Lý luận cách mạng xã hội chủ nghĩa",
      "Độc lập dân tộc",
      "Tư tưởng xã hội chủ nghĩa"
    ],
    answer: 3
  },
  {
    id: "q65",
    origNum: "Câu 65",
    chapter: 3,
    difficulty: "DỄ",
    question: "Theo tư tưởng Hồ Chí Minh, nguyên tắc phân phối chủ yếu trong chủ nghĩa xã hội là gì?",
    options: [
      "Làm theo năng lực, hưởng theo nhu cầu",
      "Làm theo năng lực, hưởng theo lao động",
      "Phân phối bình quân cho tất cả mọi người",
      "Phân phối ưu tiên lao động trí thức"
    ],
    answer: 1
  },
  {
    id: "q66",
    origNum: "Câu 66",
    chapter: 3,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, nguồn lực quan trọng nhất để xây dựng chủ nghĩa xã hội là gì?",
    options: [
      "Khoa học – kỹ thuật",
      "Kinh tế",
      "Con người",
      "Văn hóa"
    ],
    answer: 2
  },
  {
    id: "q67",
    origNum: "Câu 67",
    chapter: 3,
    difficulty: "KHÓ",
    question: "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội được thông qua tại Đại hội đại biểu toàn quốc của Đảng Cộng sản Việt Nam lần thứ mấy? Năm nào?",
    options: [
      "Đại hội đại biểu toàn quốc lần thứ V, năm 1982",
      "Đại hội đại biểu toàn quốc lần thứ VI, năm 1986",
      "Đại hội đại biểu toàn quốc lần thứ VII, năm 1991",
      "Đại hội đại biểu toàn quốc lần thứ VIII, năm 1992"
    ],
    answer: 2
  },
  {
    id: "q68",
    origNum: "Câu 68",
    chapter: 3,
    difficulty: "TB",
    question: "Hồ Chí Minh khẳng định thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là một thời kỳ lịch sử như thế nào?",
    options: [
      "Lâu dài",
      "Lâu dài, đầy khó khăn",
      "Gian khổ",
      "Gay go"
    ],
    answer: 1
  },
  {
    id: "q69",
    origNum: "Câu 69",
    chapter: 3,
    difficulty: "TB",
    question: "Trong xây dựng chủ nghĩa xã hội ở Việt Nam, Hồ Chí Minh đã đề ra hai nguyên tắc có tính chất phương pháp luận nhằm mục đích gì?",
    options: [
      "Xác định bước đi và tìm cách làm phù hợp với Việt Nam",
      "Phát huy tính sáng tạo của nhân dân",
      "Nâng cao đời sống của nhân dân",
      "Xây dựng nước Việt Nam giàu mạnh, góp phần vào sự nghiệp cách mạng thế giới"
    ],
    answer: 0
  },
  {
    id: "q70",
    origNum: "Câu 70",
    chapter: 3,
    difficulty: "TB",
    question: "Hồ Chí Minh đặt lên hàng đầu nhiệm vụ của cách mạng xã hội chủ nghĩa ở Việt Nam là gì?",
    options: [
      "Đào tạo con người",
      "Nâng cao đời sống nhân dân",
      "Phát triển kinh tế",
      "Phát triển khoa học – kỹ thuật"
    ],
    answer: 0
  },
  {
    id: "q71",
    origNum: "Câu 71",
    chapter: 3,
    difficulty: "TB",
    question: "Mâu thuẫn của nước ta trong thời kỳ quá độ lên chủ nghĩa xã hội được Hồ Chí Minh đặc biệt lưu ý là gì?",
    options: [
      "Mâu thuẫn giữa nhu cầu phát triển cao của đất nước theo xu hướng tiến bộ và thực trạng kinh tế - xã hội quá thấp kém của nước ta",
      "Mâu thuẫn giữa nhu cầu phát triển cao khoa học – kỹ thuật với trình độ yếu kém của nước ta",
      "Thực trạng kinh tế xã hội kém phát triển",
      "Mâu thuẫn giữa các tầng lớp trong xã hội"
    ],
    answer: 0
  },
  {
    id: "q72",
    origNum: "Câu 72",
    chapter: 3,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh để hoàn thành được những mục tiêu của chủ nghĩa xã hội cần phải làm gì?",
    options: [
      "Phát huy động lực, triệt tiêu trở lực",
      "Phát huy sức mạnh đoàn kết của cả cộng đồng – dân tộc",
      "Phát huy quyền làm chủ và ý thức làm chủ của người lao động",
      "Xây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc"
    ],
    answer: 0
  },
  {
    id: "q73",
    origNum: "Câu 73",
    chapter: 3,
    difficulty: "TB",
    question: "“Một dân tộc dốt là một dân tộc yếu”. Câu trên được trích từ bài viết nào của Hồ Chí Minh?",
    options: [
      "Chống nạn thất học",
      "Thư gửi các học sinh",
      "Những nhiệm vụ cấp bách của Nhà nước Việt Nam Dân chủ Cộng hòa",
      "A và B"
    ],
    answer: 2
  },
  {
    id: "q74",
    origNum: "Câu 74",
    chapter: 3,
    difficulty: "TB",
    question: "Điểm đặc sắc nhất trong tư tưởng Hồ Chí Minh về Nhà nước pháp quyền là gì?",
    options: [
      "Coi trọng luật pháp trong quản lý xã hội",
      "Đề cao đạo đức trong quản lý xã hội",
      "Đảm bảo tính nghiêm minh và hiệu lực của pháp luật",
      "Kết hợp nhuần nhuyễn cả pháp luật và đạo đức trong quản lý xã hội"
    ],
    answer: 2
  },
  {
    id: "q75",
    origNum: "Câu 75",
    chapter: 3,
    difficulty: "DỄ",
    question: "Hãy cho biết động lực bao trùm của chủ nghĩa xã hội theo tư tưởng Hồ Chí Minh:",
    options: [
      "Con người",
      "Kinh tế",
      "Dân chủ",
      "Tiến bộ, công bằng"
    ],
    answer: 0
  },

  // ================= CHƯƠNG 4 (Câu 76 – 112) =================
  {
    id: "q76",
    origNum: "Câu 76",
    chapter: 4,
    difficulty: "TB",
    question: "Đảng Cộng sản là sản phẩm của sự kết hợp giữa chủ nghĩa Mác và phong trào công nhân. Ai nói về quy luật ra đời của Đảng Cộng sản như trên?",
    options: [
      "C. Mác",
      "Lê-nin",
      "S. Talin",
      "Hồ Chí Minh"
    ],
    answer: 1
  },
  {
    id: "q77",
    origNum: "Câu 77",
    chapter: 4,
    difficulty: "TB",
    question: "Chủ nghĩa Mác – Lênin kết hợp với phong trào công nhân và phong trào yêu nước dẫn tới sự ra đời của Đảng Cộng sản Việt Nam. Câu trên trích từ tác phẩm nào của Chủ tịch Hồ Chí Minh?",
    options: [
      "Đường cách mệnh",
      "Thường thức chính trị",
      "Diễn văn chính trị đọc tại Đại hội III",
      "Ba mươi năm hoạt động của Đảng"
    ],
    answer: 3
  },
  {
    id: "q78",
    origNum: "Câu 78",
    chapter: 4,
    difficulty: "DỄ",
    question: "Ai soạn thảo “Chánh cương vắn tắt”, “Sách lược vắn tắt”, “Chương trình, điều lệ vắn tắt của Đảng”?",
    options: [
      "Trịnh Đình Cửu",
      "Nguyễn Ái Quốc",
      "Trần Phú",
      "Lê Hồng Phong"
    ],
    answer: 1
  },
  {
    id: "q79",
    origNum: "Câu 79",
    chapter: 4,
    difficulty: "DỄ",
    question: "Ai chủ trì hội nghị hợp nhất 3 tổ chức cộng sản của nước ta?",
    options: [
      "Trịnh Đình Cửu",
      "Trần Phú",
      "Nguyễn Ái Quốc",
      "Lê Hồng Phong"
    ],
    answer: 2
  },
  {
    id: "q80",
    origNum: "Câu 80",
    chapter: 4,
    difficulty: "KHÓ",
    question: "“Lực lượng của giai cấp công nhân và nhân dân lao động là rất to lớn, là vô cùng vô tận. Nhưng lực lượng ấy cần có Đảng lãnh đạo mới chắc chắn thắng lợi”. Câu trên trích từ sách nào?",
    options: [
      "Hồ Chí Minh toàn tập, tập 9",
      "Đường cách mạng",
      "Chính cương sách lược vắn tắt",
      "Di chúc"
    ],
    answer: 0
  },
  {
    id: "q81",
    origNum: "Câu 81",
    chapter: 4,
    difficulty: "TB",
    question: "Đảng Cộng sản Việt Nam, do Hồ Chí Minh sáng lập và lãnh đạo, hoạt động vì lợi ích của ai?",
    options: [
      "Vì lợi ích của bản thân Đảng",
      "Vì lợi ích của dân tộc Việt Nam",
      "Vì lợi ích của giai cấp công nhân",
      "Vì lợi ích của công nhân, nông dân, trí thức"
    ],
    answer: 1
  },
  {
    id: "q82",
    origNum: "Câu 82",
    chapter: 4,
    difficulty: "DỄ",
    question: "Đảng lãnh đạo là nhân tố có ý nghĩa thế nào đối với thắng lợi cách mạng nước ta?",
    options: [
      "Có ý nghĩa quan trọng",
      "Có ý nghĩa rất quan trọng",
      "Có ý nghĩa quan trọng đặc biệt",
      "Có ý nghĩa quyết định hàng đầu thắng lợi của cách mạng nước ta"
    ],
    answer: 3
  },
  {
    id: "q83",
    origNum: "Câu 83",
    chapter: 4,
    difficulty: "KHÓ",
    question: "Hồ Chí Minh diễn đạt như thế nào về vấn đề “Đảng của ai”?",
    options: [
      "Đảng Lao động Việt Nam là Đảng của giai cấp công nhân và nhân dân lao động, nên nó phải là Đảng của dân tộc Việt Nam. Đảng Lao động là tổ chức cao nhất của giai cấp công nhân và nhân dân lao động, nên nó phải là Đảng của giai cấp cần lao và đại biểu lợi ích của cả dân tộc. Đảng là Đảng của người lao động",
      "Đảng Lao động là tổ chức cao nhất của giai cấp công nhân và nhân dân lao động, nên nó phải là Đảng của giai cấp cần lao và đại biểu lợi ích của cả dân tộc. Đảng Lao động Việt Nam là Đảng của giai cấp công nhân và nhân dân lao động, nên nó phải là Đảng của dân tộc Việt Nam. Đảng là Đảng của người lao động",
      "Đảng là Đảng của giai cấp lao động, mà cũng là Đảng của toàn dân. Đảng Lao động Việt Nam là Đảng của giai cấp công nhân và nhân dân lao động, nên nó phải là Đảng của dân tộc Việt Nam. Đảng Lao động là tổ chức cao nhất của giai cấp công nhân và nhân dân lao động, nên nó phải là Đảng của đại biểu lợi ích của cả dân tộc Việt Nam.",
      "Đảng là Đảng của giai cấp lao động, mà cũng là Đảng của toàn dân. Đảng Lao động Việt Nam là Đảng của giai cấp công nhân và nhân dân lao động, nên nó phải là Đảng của dân tộc Việt Nam. Đảng Lao động là tổ chức cao nhất của giai cấp công nhân và nhân dân lao động, nên nó phải là Đảng của giai cấp cần lao và đại biểu lợi ích của cả dân tộc"
    ],
    answer: 3
  },
  {
    id: "q84",
    origNum: "Câu 84",
    chapter: 4,
    difficulty: "DỄ",
    question: "Vì sao số đông nhân dân Việt Nam coi Đảng Cộng sản Việt Nam là Đảng của mình?",
    options: [
      "Vì Đảng tự nhận như thế",
      "Vì Đảng đang là lực lượng lãnh đạo đất nước",
      "Vì sách báo nói nhiều nên trở thành thói quen",
      "Vì Đảng hoạt động vì lợi ích của họ"
    ],
    answer: 3
  },
  {
    id: "q85",
    origNum: "Câu 85",
    chapter: 4,
    difficulty: "TB",
    question: "Trong các thuật ngữ chỉ vai trò Đảng lãnh đạo mà Chủ tịch Hồ Chí Minh thường dùng sau đây thì thuật ngữ nào phản ánh rõ nhất, chính xác nhất vai trò lãnh đạo của Đảng?",
    options: [
      "Đảng nắm quyền, Đảng lãnh đạo chính quyền và Đảng phục vụ nhân dân",
      "Đảng nắm quyền, Đảng lãnh đạo chính quyền và Đảng cầm quyền",
      "Đảng lãnh đạo chính quyền, Đảng cầm quyền và Đảng phục vụ nhân dân",
      "Đảng cầm quyền, Đảng phục vụ nhân dân và Đảng lãnh đạo chính quyền"
    ],
    answer: 1
  },
  {
    id: "q86",
    origNum: "Câu 86",
    chapter: 4,
    difficulty: "TB",
    question: "Trong tư tưởng Hồ Chí Minh, là người lãnh đạo, Đảng phải có những phẩm chất gì?",
    options: [
      "Tư cách, đạo đức, năng lực cần thiết. Đảng phải gắn bó mật thiết với nhân dân, nghe ý kiến của dân, học nhân dân, chịu sự kiểm soát của nhân dân. Phải có khả năng thu hút nhân dân",
      "Phải có khả năng làm cho dân tin, dân mến, dân phục, dân theo. Đảng phải gắn bó mật thiết với nhân dân, nghe ý kiến của dân, học nhân dân, chịu sự kiểm soát của nhân dân",
      "Đảng phải gắn bó mật thiết với nhân dân, nghe ý kiến của dân, học nhân dân, chịu sự kiểm soát của nhân dân. Phải có khả năng làm cho dân tin, dân mến, dân phục, dân theo. Phải có khả năng thu hút nhân dân.",
      "Tư cách, đạo đức, năng lực cần thiết. Phải có khả năng làm cho dân tin, dân mến, dân phục, dân theo. Đảng phải gắn bó mật thiết với nhân dân, nghe ý kiến của dân, học nhân dân, chịu sự kiểm soát của nhân dân…"
    ],
    answer: 3
  },
  {
    id: "q87",
    origNum: "Câu 87",
    chapter: 4,
    difficulty: "TB",
    question: "Chọn đáp án SAI trong những đáp án được rút ra từ mệnh đề sau: “Đảng ta vừa là người lãnh đạo, vừa là người đầy tớ thật trung thành của nhân dân”:",
    options: [
      "Là tận tâm, tận lực phụng sự quần chúng",
      "Đầy tớ là tôi tớ, tôi đòi, theo đuôi quần chúng",
      "Là việc gì có lợi cho dân thì phải hết sức làm, việc gì có hại cho dân thì phải hết sức tránh",
      "Là khổ trước thiên hạ, vui sau thiên hạ"
    ],
    answer: 1
  },
  {
    id: "q88",
    origNum: "Câu 88",
    chapter: 4,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, nền tảng tư tưởng của Đảng Cộng sản Việt Nam là:",
    options: [
      "Tinh hoa văn hóa dân tộc Việt Nam",
      "Tinh hoa văn hóa nhân loại",
      "Là tinh hoa dân tộc và tinh hoa văn hóa nhân loại",
      "Là chủ nghĩa Mác – Lênin"
    ],
    answer: 3
  },
  {
    id: "q89",
    origNum: "Câu 89",
    chapter: 4,
    difficulty: "TB",
    question: "Trong tư tưởng Hồ Chí Minh, luận điểm: sự lãnh đạo của Đảng là nhân tố hàng đầu đưa cách mạng nước ta đến thắng lợi, là để:",
    options: [
      "Xác định vị thế cầm quyền của Đảng",
      "Xác định mục đích của Đảng",
      "Xác định vai trò lãnh đạo của Đảng",
      "Xác định nhiệm vụ của Đảng"
    ],
    answer: 2
  },
  {
    id: "q90",
    origNum: "Câu 90",
    chapter: 4,
    difficulty: "DỄ",
    question: "Bản chất của Đảng Cộng sản Việt Nam được thể hiện ở chỗ:",
    options: [
      "Số lượng Đảng viên của Đảng",
      "Năng lực lãnh đạo của Đảng viên",
      "Nền tảng tư tưởng, đường lối lãnh đạo, nguyên tắc tổ chức của Đảng",
      "Số lượng Đảng viên là công nhân chiếm đa số trong Đảng"
    ],
    answer: 2
  },
  {
    id: "q91",
    origNum: "Câu 91",
    chapter: 4,
    difficulty: "TB",
    question: "Trong tư tưởng Hồ Chí Minh, có mấy nội dung xây dựng Đảng?",
    options: [
      "2 nội dung",
      "3 nội dung",
      "4 nội dung",
      "5 nội dung"
    ],
    answer: 2
  },
  {
    id: "q92",
    origNum: "Câu 92",
    chapter: 4,
    difficulty: "TB",
    question: "“Đảng muốn vững, phải có chủ nghĩa làm cốt, trong Đảng ai cũng phải hiểu, ai cũng phải theo chủ nghĩa ấy. Đảng mà không có chủ nghĩa cũng như người không có trí khôn, tàu không có bàn chỉ nam”. Chủ nghĩa mà Hồ Chí Minh nói ở đây là chủ nghĩa gì?",
    options: [
      "Chủ nghĩa quốc gia – dân tộc",
      "Chủ nghĩa tam dân",
      "Chủ nghĩa quốc tế",
      "Chủ nghĩa Mác – Lênin"
    ],
    answer: 3
  },
  {
    id: "q93",
    origNum: "Câu 93",
    chapter: 4,
    difficulty: "TB",
    question: "Trong xây dựng Đảng về chính trị, vấn đề nào là “cốt tử”?",
    options: [
      "Xây dựng và thực hiện nghị quyết của Đảng",
      "Xây dựng đường lối chính trị",
      "Củng cố lập trường chính trị",
      "Nâng cao bản lĩnh chính trị của Đảng viên"
    ],
    answer: 1
  },
  {
    id: "q94",
    origNum: "Câu 94",
    chapter: 4,
    difficulty: "TB",
    question: "Trong tư tưởng Hồ Chí Minh, có mấy nguyên tắc xây dựng Đảng?",
    options: [
      "5 nguyên tắc",
      "6 nguyên tắc",
      "7 nguyên tắc",
      "4 nguyên tắc"
    ],
    answer: 0
  },
  {
    id: "q95",
    origNum: "Câu 95",
    chapter: 4,
    difficulty: "KHÓ",
    question: "“Đảng ta là một Đảng cầm quyền, các đồng chí từ chi bộ đến trung ương phải giữ gìn sự đoàn kết nhất trí trong Đảng như giữ gìn con ngươi của mắt mình”. Câu trên trích từ tác phẩm nào của Hồ Chí Minh?",
    options: [
      "Diễn văn chính trị tại Đại hội III của Đảng",
      "Bài nói chuyện tại trường Nguyễn Ái Quốc trung ương năm 1957",
      "Di chúc",
      "Bài nói chuyện với cán bộ cao cấp quân đội nhân dân Việt Nam"
    ],
    answer: 2
  },
  {
    id: "q96",
    origNum: "Câu 96",
    chapter: 4,
    difficulty: "TB",
    question: "Trong tư tưởng Hồ Chí Minh, đặc trưng nổi bật nhất của đạo đức cộng sản là gì?",
    options: [
      "Tình thương dành cho công nhân",
      "Tình thương dành cho người nghèo",
      "Tình thương dành cho con người",
      "Chủ nghĩa nhân đạo chiến đấu"
    ],
    answer: 3
  },
  {
    id: "q97",
    origNum: "Câu 97",
    chapter: 4,
    difficulty: "TB",
    question: "Trong lực lượng toàn dân tộc, Hồ Chí Minh hết sức nhấn mạnh vai trò động lực cách mạng của công nhân và nông dân, Người khẳng định: “công nông là…….”. Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Then chốt",
      "Gốc cách mệnh",
      "Nòng cốt",
      "Yếu tố quyết định"
    ],
    answer: 1
  },
  {
    id: "q98",
    origNum: "Câu 98",
    chapter: 4,
    difficulty: "KHÓ",
    question: "Đảng Cộng sản Việt Nam lấy Chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng và kim chỉ nam cho hành động. Quan điểm trên được đề ra tại Đại hội Đại biểu toàn quốc lần thứ mấy của Đảng?",
    options: [
      "Đại hội Đại biểu toàn quốc lần thứ VI (12/1986)",
      "Đại hội Đại biểu toàn quốc lần thứ VII (6/1991)",
      "Đại hội Đại biểu toàn quốc lần thứ VIII (6/1996)",
      "Đại hội Đại biểu toàn quốc lần thứ IX (4/2001)"
    ],
    answer: 1
  },
  {
    id: "q99",
    origNum: "Câu 99",
    chapter: 4,
    difficulty: "KHÓ",
    question: "Đảng Cộng sản Việt Nam đã vận dụng tư tưởng Hồ Chí Minh về xây dựng khối đại đoàn kết dân tộc trong công cuộc đổi mới hiện nay như thế nào?",
    options: [
      "Đại đoàn kết phải được củng cố và phát triển nhằm rửa được cái nhục đói nghèo, lạc hậu, cái nhục tụt hậu xa hơn về kinh tế, khoa học – công nghệ, so với các nước trong khu vực và trên thế giới",
      "Chăm lo xây dựng khối đoàn kết, giải quyết tốt mối quan hệ giữa các dân tộc anh em và trong cộng đồng dân tộc Việt Nam",
      "Khơi dậy sức mạnh đại đoàn kết dân tộc, tạo nên sức mạnh tổng hợp để chiến thắng nghèo nàn, lạc hậu",
      "Phát huy vai trò lãnh đạo của Đảng Cộng sản Việt Nam."
    ],
    answer: 0
  },
  {
    id: "q100",
    origNum: "Câu 100",
    chapter: 4,
    difficulty: "KHÓ",
    question: "Chủ tịch Hồ Chí Minh chỉ rõ: chủ nghĩa Mác – Lênin kết hợp với phong trào công nhân và phong trào yêu nước đã dẫn tới việc thành lập Đảng Cộng sản Đông Dương năm 1930 được thể hiện trong tác phẩm nào của Người?",
    options: [
      "Đường Kách mệnh",
      "Thường thức chính trị",
      "Nâng cao đạo đức cách mạng",
      "Sửa đổi lối làm việc"
    ],
    answer: 1
  },
  {
    id: "q101",
    origNum: "Câu 101",
    chapter: 4,
    difficulty: "TB",
    question: "Hồ Chí Minh được bầu làm Chủ tịch Đảng vào thời gian nào?",
    options: [
      "Tháng 8/1945",
      "Tháng 2/1951",
      "Tháng 9/1960",
      "Tháng 7/1954"
    ],
    answer: 1
  },
  {
    id: "q102",
    origNum: "Câu 102",
    chapter: 4,
    difficulty: "TB",
    question: "Phong trào công nhân kết hợp với phong trào yêu nước vì hai phong trào có mục tiêu chung. Mục tiêu đó là gì?",
    options: [
      "Độc lập dân tộc và chủ nghĩa xã hội",
      "Giải phóng nhân dân lao động khỏi áp bức bóc lột",
      "Giải phóng dân tộc làm cho Việt Nam hoàn toàn độc lập, xây dựng đất nước hùng cường",
      "Xóa bỏ giai cấp thống trị"
    ],
    answer: 2
  },
  {
    id: "q103",
    origNum: "Câu 103",
    chapter: 4,
    difficulty: "TB",
    question: "“Đảng ta xứng đáng là đội tiên phong, là bộ tham mưu của giai cấp vô sản, của nhân dân lao động và của cả dân tộc”. Điều đó được Hồ Chí Minh khẳng định vào năm nào?",
    options: [
      "1930",
      "1951",
      "1960",
      "1965"
    ],
    answer: 3
  },
  {
    id: "q104",
    origNum: "Câu 104",
    chapter: 4,
    difficulty: "TB",
    question: "Theo tư tưởng Hồ Chí Minh, nhân tố nào đảm bảo thắng lợi của cách mạng Việt Nam?",
    options: [
      "Giữ vững và tăng cường vai trò lãnh đạo của Đảng",
      "Nâng cao vai trò quản lý của Nhà nước",
      "Phát huy tính tích cực chủ động của các tổ chức chính trị - xã hội",
      "Đội ngũ cán bộ đủ đức, đủ tài, đáp ứng yêu cầu của sự nghiệp cách mạng xã hội chủ nghĩa"
    ],
    answer: 0
  },
  {
    id: "q105",
    origNum: "Câu 105",
    chapter: 4,
    difficulty: "TB",
    question: "Khi nói đến phong trào yêu nước, Hồ Chí Minh đã đề cập đến lực lượng chủ yếu nào?",
    options: [
      "Công nhân",
      "Nông dân",
      "Tiểu tư sản và nhà buôn",
      "Các tầng lớp trí thức khác"
    ],
    answer: 1
  },
  {
    id: "q106",
    origNum: "Câu 106",
    chapter: 4,
    difficulty: "TB",
    question: "Theo tư tưởng Hồ Chí Minh, giai cấp công nhân và giai cấp nông dân hợp thành đội quân nào của cách mạng?",
    options: [
      "Đội quân tiên phong của cách mạng",
      "Đội quân chủ lực của cách mạng",
      "Đội quân lãnh đạo cách mạng",
      "Đội quân số 1 của cách mạng"
    ],
    answer: 1
  },
  {
    id: "q107",
    origNum: "Câu 107",
    chapter: 4,
    difficulty: "TB",
    question: "Đảng ta trở thành Đảng cầm quyền từ năm nào?",
    options: [
      "1930",
      "1935",
      "1945",
      "1946"
    ],
    answer: 2
  },
  {
    id: "q108",
    origNum: "Câu 108",
    chapter: 4,
    difficulty: "TB",
    question: "Theo tư tưởng Hồ Chí Minh, công tác gốc của Đảng Cộng sản Việt Nam là gì?",
    options: [
      "Hoạch định đường lối đúng đắn",
      "Xây dựng đội ngũ cán bộ vừa “hồng” vừa “chuyên”",
      "Công tác cán bộ",
      "Giải phóng giai cấp"
    ],
    answer: 0
  },
  {
    id: "q109",
    origNum: "Câu 109",
    chapter: 4,
    difficulty: "TB",
    question: "Nội dung công tác xây dựng Đảng theo tư tưởng Hồ Chí Minh là gì?",
    options: [
      "Về tư tưởng, lý luận, chính trị, tổ chức, bộ máy, công tác cán bộ, đạo đức",
      "Về công tác tổ chức cán bộ",
      "Về lý luận và thực tiễn",
      "Về phương pháp đấu tranh cách mạng"
    ],
    answer: 0
  },
  {
    id: "q110",
    origNum: "Câu 110",
    chapter: 4,
    difficulty: "TB",
    question: "Mặt trận Việt Minh đầu tiên được Hồ Chí Minh xây dựng thí điểm ở đâu?",
    options: [
      "Thái Nguyên",
      "Cao Bằng",
      "Tuyên Quang",
      "Lạng Sơn"
    ],
    answer: 1
  },
  {
    id: "q111",
    origNum: "Câu 111",
    chapter: 4,
    difficulty: "KHÓ",
    question: "“Đảng là trí tuệ, lương tâm, danh dự cả dân tộc và thời đại”. Hãy cho biết luận điểm trên là của ai?",
    options: [
      "C. Mác",
      "V. I. Lênin",
      "J. Stalin",
      "Hồ Chí Minh"
    ],
    answer: 3
  },
  {
    id: "q112",
    origNum: "Câu 112",
    chapter: 4,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, trong sự nghiệp kháng chiến, kiến quốc “lực lượng chính là ở dân”. Người khẳng định: “Không dùng toàn lực của…...... về đủ mọi mặt để ứng phó, không thể nào thắng lợi được”. Điền vào chỗ trống những từ còn thiếu:",
    options: [
      "Nhân dân",
      "Cách mạng",
      "Dân tộc",
      "Tầng lớp trí thức"
    ],
    answer: 0
  },

  // ================= CHƯƠNG 5 (Câu 113 – 120) =================
  {
    id: "q113",
    origNum: "Câu 113",
    chapter: 5,
    difficulty: "TB",
    question: "Theo tư tưởng Hồ Chí Minh, dân chủ trong lĩnh vực nào là quan trọng nhất?",
    options: [
      "Kinh tế",
      "Văn hóa",
      "Chính trị",
      "Xã hội"
    ],
    answer: 2
  },
  {
    id: "q114",
    origNum: "Câu 114",
    chapter: 5,
    difficulty: "TB",
    question: "Thế nào là Nhà nước pháp quyền có hiệu lực pháp lý mạnh mẽ theo tư tưởng Hồ Chí Minh?",
    options: [
      "Là một Nhà nước hợp pháp, hợp hiến",
      "Hoạt động quản lý Nhà nước bằng hiến pháp, pháp luật và chú trọng đưa pháp luật vào cuộc sống",
      "Xây dựng đội ngũ cán bộ, công chức đủ đức và tài",
      "Là một Nhà nước hợp pháp, hợp hiến, hoạt động quản lý Nhà nước bằng hiến pháp, pháp luật và chú trọng đưa pháp luật vào cuộc sống, xây dựng đội ngũ cán bộ, công chức đủ đức và tài"
    ],
    answer: 3
  },
  {
    id: "q115",
    origNum: "Câu 115",
    chapter: 5,
    difficulty: "TB",
    question: "Theo tư tưởng Hồ Chí Minh, dân chủ được thể hiện và bảo đảm trong đạo luật cơ bản nào?",
    options: [
      "Hiến pháp",
      "Luật dân sự và tố tụng dân sự",
      "Luật kinh doanh",
      "Luật hôn nhân và gia đình"
    ],
    answer: 0
  },
  {
    id: "q116",
    origNum: "Câu 116",
    chapter: 5,
    difficulty: "TB",
    question: "Bản chất giai cấp công nhân của Nhà nước thể hiện ở nguyên tắc tổ chức hoạt động cơ bản nào?",
    options: [
      "Tập thể lãnh đạo, cá nhân phụ trách",
      "Tập trung dân chủ",
      "Tự phê bình và phê bình",
      "Đoàn kết thống nhất"
    ],
    answer: 1
  },
  {
    id: "q117",
    origNum: "Câu 117",
    chapter: 5,
    difficulty: "TB",
    question: "Để thực hành dân chủ rộng rãi, theo Hồ Chí Minh cần phải dựa trên nền tảng nào?",
    options: [
      "Khối đoàn kết nhất trí trong Đảng",
      "Khối đại đoàn kết toàn dân tộc, nòng cốt là liên minh công – nông – trí thức",
      "Hệ thống pháp luật",
      "Chủ nghĩa Mác – Lênin"
    ],
    answer: 1
  },
  {
    id: "q118",
    origNum: "Câu 118",
    chapter: 5,
    difficulty: "TB",
    question: "Dân chủ ở nước ta được thể hiện ở những hình thức nào?",
    options: [
      "Dân chủ trực tiếp",
      "Dân chủ gián tiếp",
      "Dân chủ trực tiếp và dân chủ gián tiếp",
      "Dân chủ cho mọi tầng lớp nhân dân"
    ],
    answer: 2
  },
  {
    id: "q119",
    origNum: "Câu 119",
    chapter: 5,
    difficulty: "KHÓ",
    question: "Hồ Chí Minh căn dặn: “Làm việc phải có công tâm, công đức. Mình có quyền dùng người thì phải dùng những người có tài năng, làm được việc. Chớ vì là con bầu bạn mà kéo vào chức nọ, chức kia. Chớ vì sợ mất địa vị mà dìm những kẻ có tài hơn mình, phải trung thành với Chính phủ, với đồng bào. Chớ lên mặt quan cách mạng”. Lời căn dặn trên được trích trong tác phẩm nào của Hồ Chí Minh?",
    options: [
      "Di chúc",
      "Đời sống mới",
      "Đường Kách mệnh",
      "Sửa đổi lối làm việc"
    ],
    answer: 3
  },
  {
    id: "q120",
    origNum: "Câu 120",
    chapter: 5,
    difficulty: "DỄ",
    question: "Biểu hiện của “Hiếu với dân” theo tư tưởng Hồ Chí Minh là gì?",
    options: [
      "Thương dân, tin dân, phục vụ nhân dân hết lòng",
      "Phải làm theo tất cả những điều dạy bảo của dân",
      "Trước tiên phải phụng dưỡng tốt cho cha mẹ",
      "Hiểu dân, lấy dân làm gốc, làm theo dân"
    ],
    answer: 0
  },

  // ================= CHƯƠNG 6 (Câu 121 – 190) =================
  {
    id: "q121",
    origNum: "Câu 121",
    chapter: 6,
    difficulty: "KHÓ",
    question: "Hồ Chí Minh trình bày khái niệm văn hóa năm nào?",
    options: [
      "8/1941",
      "8/1942",
      "8/1943",
      "8/1944"
    ],
    answer: 2
  },
  {
    id: "q122",
    origNum: "Câu 122",
    chapter: 6,
    difficulty: "KHÓ",
    question: "Định nghĩa văn hóa của Hồ Chí Minh đã khắc phục được những quan niệm phiến diện nào?",
    options: [
      "Coi văn hóa là hiện tượng thuần túy tinh thần. Đồng nhất văn hóa với văn học – nghệ thuật. Đồng nhất văn hóa với yếu tố truyền thống dân tộc.",
      "Đồng nhất văn hóa với văn học – nghệ thuật. Đồng nhất văn hóa với học vấn. Đồng nhất văn hóa với yếu tố truyền thống dân tộc.",
      "Đồng nhất văn hóa với học vấn. Coi văn hóa là hiện tượng thuần túy tinh thần. Đồng nhất văn hóa với yếu tố truyền thống dân tộc.",
      "Đồng nhất văn hóa với văn học – nghệ thuật. Đồng nhất văn hóa với học vấn. Coi văn hóa là hiện tượng thuần túy tinh thần"
    ],
    answer: 3
  },
  {
    id: "q123",
    origNum: "Câu 123",
    chapter: 6,
    difficulty: "TB",
    question: "Nội dung nền văn hóa mới, theo quan niệm của Hồ Chí Minh gồm mấy vấn đề?",
    options: [
      "3 vấn đề",
      "4 vấn đề",
      "5 vấn đề",
      "6 vấn đề"
    ],
    answer: 2
  },
  {
    id: "q124",
    origNum: "Câu 124",
    chapter: 6,
    difficulty: "TB",
    question: "Hồ Chí Minh quan niệm văn hóa phải ở trong chính trị và kinh tế. Điều đó có nghĩa là?",
    options: [
      "Văn hóa phải phục vụ chính trị",
      "Văn hóa phải thúc đẩy kinh tế phát triển",
      "Kinh tế và chính trị cũng phải có tính văn hóa",
      "Văn hóa phải phục vụ chính trị, văn hóa phải thúc đẩy kinh tế phát triển, kinh tế và chính trị cũng phải có tính văn hóa"
    ],
    answer: 3
  },
  {
    id: "q125",
    origNum: "Câu 125",
    chapter: 6,
    difficulty: "TB",
    question: "Trong quan niệm của Chủ tịch Hồ Chí Minh, nền văn hóa mới có mấy tính chất?",
    options: [
      "2 tính chất",
      "3 tính chất",
      "4 tính chất",
      "5 tính chất"
    ],
    answer: 1
  },
  {
    id: "q126",
    origNum: "Câu 126",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Văn hóa phục vụ ai? Cố nhiên, chúng ta phải nói là phục vụ công nông binh, tức là phục vụ đại đa số nhân dân”. Câu trên trích từ tác phẩm nào của Chủ tịch Hồ Chí Minh?",
    options: [
      "Hồ Chí Minh toàn tập, tập 7",
      "Nhật ký trong tù",
      "Hồ Chí Minh toàn tập, tập 9",
      "Di chúc"
    ],
    answer: 2
  },
  {
    id: "q127",
    origNum: "Câu 127",
    chapter: 6,
    difficulty: "TB",
    question: "Tính khoa học của nền văn hóa đối lập với những vấn đề gì trong văn hóa?",
    options: [
      "Phản tiến bộ. Quan niệm thần bí, mê tín, dị đoan. Quan điểm duy vật.",
      "Quan điểm duy tâm. Phản tiến bộ. Quan điểm duy vật.",
      "Quan niệm thần bí, mê tín, dị đoan. Quan điểm duy tâm. Quan điểm duy vật.",
      "Quan điểm duy tâm. Phản tiến bộ. Quan niệm thần bí, mê tín, dị đoan"
    ],
    answer: 3
  },
  {
    id: "q128",
    origNum: "Câu 128",
    chapter: 6,
    difficulty: "TB",
    question: "Theo quan niệm của Hồ Chí Minh, nền văn hóa mới có mấy chức năng?",
    options: [
      "1 chức năng",
      "2 chức năng",
      "3 chức năng",
      "4 chức năng"
    ],
    answer: 2
  },
  {
    id: "q129",
    origNum: "Câu 129",
    chapter: 6,
    difficulty: "DỄ",
    question: "Nội dung chức năng của văn hóa theo quan niệm của Hồ Chí Minh là gì?",
    options: [
      "Bồi dưỡng tư tưởng đúng đắn và tình cảm cao đẹp",
      "Nâng cao dân trí",
      "Bồi dưỡng phẩm chất, phong cách và lối sống đẹp, hướng con người đến chân, thiện, mỹ",
      "Bồi dưỡng tư tưởng đúng đắn và tình cảm cao đẹp, nâng cao dân trí, bồi dưỡng phẩm chất, phong cách và lối sống đẹp, hướng con người đến chân, thiện, mỹ."
    ],
    answer: 3
  },
  {
    id: "q130",
    origNum: "Câu 130",
    chapter: 6,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, văn hóa gồm mấy lĩnh vực?",
    options: [
      "2 lĩnh vực",
      "3 lĩnh vực",
      "4 lĩnh vực",
      "5 lĩnh vực"
    ],
    answer: 1
  },
  {
    id: "q131",
    origNum: "Câu 131",
    chapter: 6,
    difficulty: "TB",
    question: "Hồ Chí Minh chỉ ra những hạn chế nào của nền giáo dục phong kiến?",
    options: [
      "Từ chương, kinh viện. Xa rời thực tế. Không tạo ra cái mới",
      "Xa rời thực tế. Bất bình đẳng, trọng nam, khinh nữ. Không tạo ra cái mới",
      "Bất bình đẳng, trọng nam, khinh nữ. Xa rời thực tế. Không tạo ra cái mới",
      "Bất bình đẳng, trọng nam, khinh nữ. Xa rời thực tế. Từ chương, kinh viện"
    ],
    answer: 3
  },
  {
    id: "q132",
    origNum: "Câu 132",
    chapter: 6,
    difficulty: "DỄ",
    question: "Hồ Chí Minh đánh giá cao nhất yếu tố nào trong giá trị văn hóa dân tộc?",
    options: [
      "Ý thức đoàn kết cộng đồng",
      "Yêu lao động",
      "Lòng yêu nước",
      "Lòng thương người"
    ],
    answer: 2
  },
  {
    id: "q133",
    origNum: "Câu 133",
    chapter: 6,
    difficulty: "KHÓ",
    question: "Đặc trưng chủ yếu của tư tưởng đạo đức Hồ Chí Minh là gì?",
    options: [
      "Lòng thương yêu con người",
      "Lòng thương yêu nhân dân lao động",
      "Chủ nghĩa nhân đạo chiến đấu",
      "Sự thống nhất giữa nói và làm"
    ],
    answer: 2
  },
  {
    id: "q134",
    origNum: "Câu 134",
    chapter: 6,
    difficulty: "DỄ",
    question: "Trong tư tưởng Hồ Chí Minh, đạo đức cách mạng có vai trò gì?",
    options: [
      "Là nền tảng lý luận của người cách mạng",
      "Là phương châm hành động của người cách mạng",
      "Là cái gốc, là nền tảng của người cách mạng",
      "Là lẽ sống của người cách mạng"
    ],
    answer: 2
  },
  {
    id: "q135",
    origNum: "Câu 135",
    chapter: 6,
    difficulty: "TB",
    question: "Có mấy nguyên tắc xây dựng đạo đức mới?",
    options: [
      "2 nguyên tắc",
      "3 nguyên tắc",
      "4 nguyên tắc",
      "5 nguyên tắc"
    ],
    answer: 1
  },
  {
    id: "q136",
    origNum: "Câu 136",
    chapter: 6,
    difficulty: "TB",
    question: "Con người Việt Nam trong thời đại mới cần có mấy phẩm chất đạo đức?",
    options: [
      "3 phẩm chất",
      "4 phẩm chất",
      "5 phẩm chất",
      "6 phẩm chất"
    ],
    answer: 1
  },
  {
    id: "q137",
    origNum: "Câu 137",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Cũng như sông thì có nguồn mới có nước, không có nguồn thì sông cạn. Cây phải có gốc, không có gốc thì cây héo. Người cách mạng phải có đạo đức, không có đạo đức thì dù tài giỏi mấy cũng không lãnh đạo được nhân dân”. Câu trên trích từ tác phẩm nào?",
    options: [
      "Đường cách mạng",
      "Chính cương sách lược vắn tắt",
      "Di chúc",
      "Đạo đức cách mạng"
    ],
    answer: 3
  },
  {
    id: "q138",
    origNum: "Câu 138",
    chapter: 6,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, trong tình hình thực tế, yếu tố nào của chủ nghĩa xã hội có sức hấp dẫn đặc biệt?",
    options: [
      "Lý tưởng cao đẹp",
      "Mức sống vật chất dồi dào",
      "Những giá trị đạo đức cao đẹp",
      "Tư tưởng được tự do giải phóng"
    ],
    answer: 2
  },
  {
    id: "q139",
    origNum: "Câu 139",
    chapter: 6,
    difficulty: "KHÓ",
    question: "Nội dung của lòng trung với nước, hiếu với dân trong tư tưởng Hồ Chí Minh?",
    options: [
      "Suốt đời phấn đấu cho Đảng, cho cách mạng. Phục vụ lợi ích của nhân dân. Dựa vào dân",
      "Thương dân, tin dân, dựa vào dân. Suốt đời phấn đấu cho Đảng, cho cách mạng. Phục vụ lợi ích của nhân dân",
      "Dựa vào dân, coi dân là gốc của nước. Suốt đời phấn đấu cho Đảng, cho cách mạng. Phục vụ lợi ích của nhân dân",
      "Thương dân, tin dân, dựa vào dân. Dựa vào dân, coi dân là gốc của nước. Suốt đời phấn đấu cho Đảng, cho cách mạng"
    ],
    answer: 3
  },
  {
    id: "q140",
    origNum: "Câu 140",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Trời có bốn mùa: Xuân, Hạ, Thu, Đông\nĐất có bốn phương Đông, Tây, Nam, Bắc\nThiếu một mùa thì không thành trời\nThiếu một phương thì không thành đất\nThiếu một đức thì không thành người”\nNhững câu trên trích từ tác phẩm nào của Hồ Chí Minh?",
    options: [
      "Đạo đức cách mạng",
      "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân",
      "Bài nói chuyện tại trường Đại học nhân dân Việt Nam năm 1956",
      "Bài nói chuyện tại Đại học Bách khoa Hà Nội"
    ],
    answer: 2
  },
  {
    id: "q141",
    origNum: "Câu 141",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Hiểu chủ nghĩa Mác – Lênin là phải sống với nhau có nghĩa, có tình. Nếu thuộc bao nhiêu sách mà sống không có tình, có nghĩa thì sao gọi là hiểu chủ nghĩa Mác – Lênin được”. Câu trên trích từ tác phẩm nào?",
    options: [
      "Đạo đức cách mạng",
      "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân",
      "Hồ Chí Minh toàn tập, tập 12",
      "Di chúc"
    ],
    answer: 2
  },
  {
    id: "q142",
    origNum: "Câu 142",
    chapter: 6,
    difficulty: "DỄ",
    question: "Theo quan niệm của Hồ Chí Minh, trong mỗi con người chỉ có:",
    options: [
      "Cái thiện",
      "Cái ác",
      "Có tốt, có xấu",
      "Tùy thuộc từng người"
    ],
    answer: 2
  },
  {
    id: "q89_p21",
    origNum: "Câu 89* (tr.21)",
    chapter: 6,
    difficulty: "DỄ",
    question: "“Khi ngủ ai cũng như lương thiện\nTỉnh dậy phân ra kẻ dữ, hiền\nHiền dữ đâu phải là tính sẵn\nPhần nhiều do giáo dục mà nên”\nAi là tác giả bài thơ trên?",
    options: [
      "Khổng Tử",
      "Hồ Chí Minh",
      "Lý Bạch",
      "Văn Thiên Tường"
    ],
    answer: 1
  },
  {
    id: "q143",
    origNum: "Câu 143",
    chapter: 6,
    difficulty: "TB",
    question: "Hồ Chí Minh cho rằng, muốn xây dựng nền đạo đức mới, phải tuân thủ những nguyên tắc nào?",
    options: [
      "Nói đi đôi với làm. Tự rèn luyện đạo đức. Nói được làm được",
      "Xây đi đôi với chống. Tự rèn luyện đạo đức. Nói được làm được",
      "Tự rèn luyện đạo đức. Xây đi đôi với chống. Vừa hồng vừa chuyên",
      "Nói đi đôi với làm. Xây đi đôi với chống. Tự rèn luyện đạo đức"
    ],
    answer: 3
  },
  {
    id: "q144",
    origNum: "Câu 144",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Nói chung thì các dân tộc phương Đông đều giàu tình cảm, đối với họ một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền”. Câu trên trích từ tác phẩm nào của Hồ Chủ tịch?",
    options: [
      "Hồ Chí Minh toàn tập, tập 1",
      "Di chúc",
      "Đạo đức cách mạng",
      "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân"
    ],
    answer: 0
  },
  {
    id: "q145",
    origNum: "Câu 145",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Đạo đức cách mạng không phải ở trên trời sa xuống. Nó do đấu tranh, rèn luyện bền bỉ hàng ngày mà phát triển và củng cố. Cũng như ngọc càng mài càng sáng, vàng càng luyện càng trong”. Câu trên trích từ tác phẩm nào?",
    options: [
      "Di chúc",
      "Đạo đức cách mạng",
      "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân",
      "Hồ Chí Minh toàn tập, tập 9"
    ],
    answer: 3
  },
  {
    id: "q146",
    origNum: "Câu 146",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Chính tâm tu thân đức là cải tạo. Cải tạo cũng phải trường kỳ gian khổ. Vì đó là một cuộc cách mạng trong bản thân mỗi người. Bồi dưỡng tư tưởng mới để đánh thắng tư tưởng cũ để trở thành con người mới không phải là việc dễ dàng. Dù gian khổ nhưng muốn cải tạo thì nhất định thành công”. Câu trên trích từ đâu?",
    options: [
      "Di chúc",
      "Hồ Chí Minh toàn tập, tập 7",
      "Đạo đức cách mạng",
      "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân"
    ],
    answer: 1
  },
  {
    id: "q147",
    origNum: "Câu 147",
    chapter: 6,
    difficulty: "TB",
    question: "Sinh viên cần học những gì ở đạo đức Hồ Chí Minh?",
    options: [
      "Học trung với nước, hiếu với dân; cần, kiệm, liêm, chính. Học tấm gương về ý chí và nghị lực tinh thần to lớn, quyết tâm vượt qua mọi thử thách, gian nguy để đạt được mục đích cuộc sống. Học về đạo đức cách mạng của Bác.",
      "Học đức tin vào sức mạnh của nhân dân, luôn nhân ái, vị tha, khoan dung độ lượng, nhân hậu với con người. Học tấm gương về ý chí và nghị lực tinh thần to lớn, quyết tâm vượt qua mọi thử thách, gian nguy để đạt được mục đích cuộc sống. Học về đạo đức cách mạng của Bác",
      "Học tấm gương về ý chí và nghị lực tinh thần to lớn, quyết tâm vượt qua mọi thử thách, gian nguy để đạt được mục đích cuộc sống. Học trung với nước, hiếu với dân; cần, kiệm, liêm, chính. Học đức tính cần, kiệm, liêm, chính của Bác.",
      "Học trung với nước, hiếu với dân; cần, kiệm, liêm, chính. Học đức tin vào sức mạnh của nhân dân, luôn nhân ái, vị tha, khoan dung độ lượng, nhân hậu với con người. Học tấm gương về ý chí và nghị lực tinh thần to lớn, quyết tâm vượt qua mọi thử thách, gian nguy để đạt được mục đích cuộc sống"
    ],
    answer: 3
  },
  {
    id: "q148",
    origNum: "Câu 148",
    chapter: 6,
    difficulty: "TB",
    question: "Hồ Chí Minh nhìn nhận con người trên những bình diện nào?",
    options: [
      "Con người được nhìn nhận như một chỉnh thể, đa chiều. Con người cụ thể, lịch sử. Phần nhiều do giáo dục mà nên",
      "Bản chất con người mang tính xã hội. Con người được nhìn nhận như một chỉnh thể, đa chiều. Phần nhiều do giáo dục mà nên",
      "Bản chất con người mang tính xã hội. Con người được nhìn nhận như một chỉnh thể, đa chiều và có tính xã hội.",
      "Con người được nhìn nhận như một chỉnh thể, đa chiều. Con người cụ thể, lịch sử. Bản chất con người mang tính xã hội"
    ],
    answer: 3
  },
  {
    id: "q149",
    origNum: "Câu 149",
    chapter: 6,
    difficulty: "TB",
    question: "Trên bình diện chỉnh thể, đa chiều, con người trong quan niệm của Hồ Chí Minh là sự thống nhất giữa:",
    options: [
      "Đoàn kết các lực lượng cách mạng. Tâm lực, thể lực và các hoạt động của nó. Thống nhất trong đa dạng: đa dạng trong quan hệ xã hội; đa dạng trong tính cách, khát vọng, phẩm chất, hoàn cảnh xuất thân, điều kiện sống, làm việc…",
      "Đoàn kết các lực lượng cách mạng. Thống nhất trong đa dạng: đa dạng trong quan hệ xã hội; đa dạng trong tính cách, khát vọng, phẩm chất, hoàn cảnh xuất thân, điều kiện sống, làm việc…",
      "Thống nhất giữa hai mặt thiện – ác, tốt – xấu, hay – dở, mặt xã hội và bản năng sinh vật. Thống nhất trong đa dạng: đa dạng trong quan hệ xã hội; đa dạng trong tính cách, khát vọng, phẩm chất, hoàn cảnh xuất thân, điều kiện sống, làm việc…",
      "Tâm lực, thể lực và các hoạt động của nó. Thống nhất giữa hai mặt thiện – ác, tốt – xấu, hay – dở, mặt xã hội và bản năng sinh vật. Thống nhất trong đa dạng: đa dạng trong quan hệ xã hội; đa dạng trong tính cách, khát vọng, phẩm chất, hoàn cảnh xuất thân, điều kiện sống, làm việc…"
    ],
    answer: 3
  },
  {
    id: "q150",
    origNum: "Câu 150",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Trong bầu trời không có gì quý bằng nhân dân, trong thế giới không có gì mạnh bằng lực lượng đoàn kết của nhân dân”. Câu trên trích từ đâu?",
    options: [
      "Di chúc",
      "Hồ Chí Minh toàn tập, tập 5",
      "Đạo đức cách mạng",
      "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân"
    ],
    answer: 1
  },
  {
    id: "q151",
    origNum: "Câu 151",
    chapter: 6,
    difficulty: "TB",
    question: "Theo quan niệm của Hồ Chí Minh, việc đầu tiên cần làm sau chiến tranh là:",
    options: [
      "Ăn mừng chiến thắng",
      "Khôi phục kinh tế",
      "Công việc đối với con người",
      "Chỉnh đốn Đảng"
    ],
    answer: 2
  },
  {
    id: "q152",
    origNum: "Câu 152",
    chapter: 6,
    difficulty: "TB",
    question: "Theo quan niệm của Chủ tịch Hồ Chí Minh, trong sự nghiệp cách mạng nói chung và trong xây dựng CNXH nói riêng, vị trí của con người phải đặt ở chỗ nào trong quá trình phát triển?",
    options: [
      "Đầu tiên",
      "Sau cùng",
      "Vừa đầu tiên, vừa sau cùng của quá trình phát triển",
      "Vị trí trung tâm của quá trình phát triển"
    ],
    answer: 3
  },
  {
    id: "q154",
    origNum: "Câu 154",
    chapter: 6,
    difficulty: "TB",
    question: "Bài thơ sau của tác giả nào?\nGạo đem vào giã bao đau đớn\nGạo giã xong rồi trắng tựa bông\nSống ở trên đời người cũng vậy\nGian nan rèn luyện ắt thành công",
    options: [
      "Sóng Hồng",
      "Lê Đức Thọ",
      "Võ Nguyên Giáp",
      "Hồ Chí Minh"
    ],
    answer: 3
  },
  {
    id: "q155",
    origNum: "Câu 155",
    chapter: 6,
    difficulty: "TB",
    question: "“Những tư tưởng của người là hiện thân của những khát vọng của các dân tộc trong việc khẳng định bản sắc dân tộc của mình và tiêu biểu cho việc thúc đẩy sự hiểu biết lẫn nhau”. Ai đã nhận định về Bác Hồ như trên?",
    options: [
      "Đảng Cộng sản Việt Nam",
      "Ủy ban bảo vệ hòa bình thế giới",
      "UNESCO",
      "Hội nhân quyền quốc tế"
    ],
    answer: 2
  },
  {
    id: "q156",
    origNum: "Câu 156",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Nước mất mà không biết là bất trí, biết mà không chiến đấu cứu nước là bất trung, chiến đấu mà không quên mình vì nước là bất dũng”. Ai nói với Nguyễn Tất Thành câu trên?",
    options: [
      "Nguyễn Sinh Sắc",
      "Thầy giáo Vương Thúc Quý",
      "Thầy giáo Hoàng Thông",
      "Thầy Lê Văn Miến"
    ],
    answer: 3
  },
  {
    id: "q157",
    origNum: "Câu 157",
    chapter: 6,
    difficulty: "TB",
    question: "Ai là người Việt Nam đầu tiên, khi mất, được Bác Hồ viết văn tế?",
    options: [
      "Hồ Tùng Mậu – cán bộ cao cấp của Đảng",
      "Phùng Chí Kiên – cán bộ quân sự cao cấp của quân đội ta",
      "Nguyễn Thị Thanh – chị gái của Bác",
      "Một nữ hội viên bình thường của hội phụ nữ cứu quốc tỉnh Cao Bằng"
    ],
    answer: 3
  },
  {
    id: "q158",
    origNum: "Câu 158",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Ở trong xã hội, muốn thành công trong sự nghiệp phải có ba điều kiện “Thiên thời, địa lợi, nhân hòa”. Ba điều kiện ấy đều quan trọng cả, nhưng thiên thời không quan trọng bằng địa lợi, mà địa lợi không quan trọng bằng nhân hòa. Nhân hòa là tất cả mọi người đều nhất trí. Nhân hòa là quan trọng hơn hết”. Trên đây là phát biểu của Bác Hồ trong hội nghị nào?",
    options: [
      "Hội nghị quân sự toàn quốc lần thứ 2",
      "Hội nghị quân sự toàn quốc lần thứ 3",
      "Hội nghị quân sự toàn quốc lần thứ 4",
      "Hội nghị quân sự toàn quốc lần thứ 5"
    ],
    answer: 3
  },
  {
    id: "q159",
    origNum: "Câu 159",
    chapter: 6,
    difficulty: "TB",
    question: "Bức tâm thư gửi anh Hồ Chí Minh: “Thằng em của anh gửi thư này chúc anh khỏe mạnh… Thằng Bảy Viễn đã đầu Tây rồi, thằng em của anh rất lấy làm buồn vì không ngăn cản được nó. Nhưng thằng em của anh xin hứa chắc với anh là thằng em của anh quyết tâm kháng chiến cho tới thắng lợi cuối cùng. Dân giang hồ một khi đã theo cách mạng là nhất định sẽ đi tới cùng, không bao giờ sanh nhục tâm”. Thư trên của ai, xuất thân từ thành phần xã hội nào trước khi tham gia cách mạng?",
    options: [
      "Một người họ hàng của Bác Hồ",
      "Một người bạn thân của Bác",
      "Một người anh em kết nghĩa của Bác",
      "Một tay giang hồ khét tiếng trước khi gia nhập “Bộ đội cụ Hồ”"
    ],
    answer: 3
  },
  {
    id: "q160",
    origNum: "Câu 160",
    chapter: 6,
    difficulty: "TB",
    question: "“Mình và Bác Hồ có giống nhau vì cùng là người thợ. Nhưng mình chỉ bằng Bác Hồ về mặt lao động thôi. Về chính trị cũng như văn học, mình không sánh được. Bác Hồ là bậc thầy, mình chỉ là học trò”. Ai phát biểu câu trên?",
    options: [
      "Nguyễn Hữu Thọ - nguyên quyền Chủ tịch nước",
      "Trịnh Đình Thảo – một trí thức yêu nước nổi tiếng thời chống Mỹ",
      "Trần Văn Giàu – nguyên Chủ tịch Ủy ban hành chính kháng chiến Nam bộ",
      "Tôn Đức Thắng – nguyên Chủ tịch nước Cộng hòa xã hội chủ nghĩa Việt Nam"
    ],
    answer: 3
  },
  {
    id: "q161",
    origNum: "Câu 161",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Không phải tôi đã cứu sống Chủ tịch Hồ Chí Minh, mà chính chủ nghĩa nhân đạo của Người đã cứu Người, vì chủ nghĩa nhân đạo của Người nên các bạn của tôi ở Hạ Môn, Hồng Kông và cả trên nước Anh cũng nhiệt tình giúp tôi giải thoát cho Người”. Luật sư Lô-giơ-bai đã nói câu trên vào thời gian nào?",
    options: [
      "1931, khi Bác Hồ bị tù ở Hương Cảng",
      "1945, khi Cách mạng tháng Tám năm 1945 thành công",
      "1960, khi ông luật sư sang làm khách của Chính phủ ta",
      "1972, khi hồi ký của luật sư được xuất bản"
    ],
    answer: 2
  },
  {
    id: "q162",
    origNum: "Câu 162",
    chapter: 6,
    difficulty: "DỄ",
    question: "Theo Hồ Chí Minh, trong cách mạng xã hội chủ nghĩa, động lực nào quan trọng và quyết định nhất?",
    options: [
      "Tiền vốn",
      "Tài nguyên thiên nhiên",
      "Người lao động",
      "Khoa học – kỹ thuật tiên tiến"
    ],
    answer: 2
  },
  {
    id: "q163",
    origNum: "Câu 163",
    chapter: 6,
    difficulty: "DỄ",
    question: "Luận điểm “Học để làm việc, làm người, làm cán bộ. Học để phụng sự nhân dân và tổ quốc” là của ai?",
    options: [
      "Các Mác",
      "Lênin",
      "Hồ Chí Minh",
      "Stalin"
    ],
    answer: 2
  },
  {
    id: "q164",
    origNum: "Câu 164",
    chapter: 6,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, đạo đức con người được thể hiện ở mối quan hệ nào?",
    options: [
      "Trong quan hệ với công việc. Trong quan hệ với người khác. Trong quan hệ với cộng đồng",
      "Trong quan hệ với người khác. Trong quan hệ với bản thân mình. Trong quan hệ với cộng đồng",
      "Trong quan hệ với bản thân mình. Trong quan hệ với người khác. Trong quan hệ với cấp trên - dưới",
      "Trong quan hệ với công việc. Trong quan hệ với người khác. Trong quan hệ với bản thân mình"
    ],
    answer: 3
  },
  {
    id: "q165",
    origNum: "Câu 165",
    chapter: 6,
    difficulty: "KHÓ",
    question: "Các định nghĩa dưới đây, định nghĩa nào không phải của Hồ Chí Minh?",
    options: [
      "Chữ “người” theo nghĩa hẹp là gia đình, anh em, họ hàng, bè bạn",
      "Chữ “người” theo nghĩa rộng là đồng bào cả nước",
      "Rộng hơn nữa là cả loài người",
      "Là tổng hòa các mối quan hệ xã hội"
    ],
    answer: 3
  },
  {
    id: "q166",
    origNum: "Câu 166",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Việc gì có lợi cho dân, ta phải hết sức làm; việc gì có hại cho dân, ta phải hết sức tránh”. Câu trên trích từ bài viết nào của Bác Hồ?",
    options: [
      "Đường cách mệnh",
      "Sửa đổi lề lối làm việc",
      "Đạo đức cách mạng",
      "Thư gửi Ủy ban nhân dân các kỳ, tỉnh, huyện và làng 17/10/1945"
    ],
    answer: 3
  },
  {
    id: "q167",
    origNum: "Câu 167",
    chapter: 6,
    difficulty: "DỄ",
    question: "Năm điều dạy thiếu niên, nhi đồng:\n“Yêu tổ quốc, yêu đồng bào\nHọc tập tốt, lao động tốt\nĐoàn kết tốt, kỷ luật tốt\nGiữ gìn vệ sinh thật tốt\nKhiêm tốn thật thà dũng cảm”.\nĐược Bác Hồ viết vào dịp nào?",
    options: [
      "Thư gửi cho thiếu niên, nhi đồng toàn quốc nhân dịp kỷ niệm 20 năm ngày thành lập Đội Thiếu niên tiền phong",
      "Thư chúc Tết trung thu cho thiếu niên, nhi đồng toàn quốc",
      "Nhân dịp khai giảng đầu năm học",
      "Di chúc của Chủ tịch Hồ Chí Minh"
    ],
    answer: 0
  },
  {
    id: "q168",
    origNum: "Câu 168",
    chapter: 6,
    difficulty: "TB",
    question: "Muốn tiêu trừ sự tham ô, lãng phí trước tiên chúng ta phải làm gì?",
    options: [
      "Tẩy sạch quan liêu",
      "Tẩy sạch tư túng",
      "Tẩy sạch chia rẽ, kiêu ngạo",
      "Tẩy sạch đặc quyền, đặc lợi"
    ],
    answer: 0
  },
  {
    id: "q169",
    origNum: "Câu 169",
    chapter: 6,
    difficulty: "KHÓ",
    question: "Quan điểm nào của Hồ Chí Minh mang tính chất định hướng cho việc xây dựng một nền văn hóa mới ở Việt Nam?",
    options: [
      "Xây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc",
      "Văn hóa phải tham gia thực hiện những nhiệm vụ chính trị, thúc đẩy xây dựng và phát triển kinh tế",
      "Văn hóa phải mang bản chất của giai cấp công nhân",
      "Văn hóa soi đường cho quốc dân đi"
    ],
    answer: 1
  },
  {
    id: "q170",
    origNum: "Câu 170",
    chapter: 6,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, mục tiêu của giáo dục là gì?",
    options: [
      "Xóa nạn mù chữ, làm cho mọi người dân biết đọc, biết viết",
      "Hình thành đội ngũ trí thức cách mạng",
      "Đào tạo những con người tốt, những cán bộ tốt",
      "Phát triển nhân cách"
    ],
    answer: 2
  },
  {
    id: "q171",
    origNum: "Câu 171",
    chapter: 6,
    difficulty: "TB",
    question: "Hãy cho biết tác phẩm đầu tiên của Hồ Chí Minh đề cập đến đạo đức cách mạng:",
    options: [
      "Bản án chế độ thực dân Pháp",
      "Đường Kách mệnh",
      "Sửa đổi lối làm việc",
      "Đạo đức cách mạng"
    ],
    answer: 1
  },
  {
    id: "q172",
    origNum: "Câu 172",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Tham ô, lãng phí và bệnh quan liêu, dù cố ý hay không cũng là bạn đồng minh của thực dân phong kiến. Nó làm hỏng tinh thần trong sạch và ý chí khắc khổ của cán bộ ta, nó phá hoại đạo đức cách mạng của ta là cần, kiệm, liêm, chính”. Câu nói trên của Hồ Chí Minh được ra đời trong hoàn cảnh nào?",
    options: [
      "Buổi ra mắt Đảng Lao động Việt Nam",
      "Lời kêu gọi toàn quốc kháng chiến",
      "Bài nói nhân dịp phát động phong trào tăng gia sản xuất và thực hành tiết kiệm",
      "Phát động chống nạn thất học"
    ],
    answer: 3
  },
  {
    id: "q173",
    origNum: "Câu 173",
    chapter: 6,
    difficulty: "DỄ",
    question: "Theo tư tưởng Hồ Chí Minh, phẩm chất đạo đức quan trọng nhất, bao trùm nhất của con người Việt Nam mới là gì?",
    options: [
      "Trung với nước, hiếu với dân",
      "Yêu thương con người",
      "Cần, kiệm, liêm, chính, chí công vô tư",
      "Tinh thần quốc tế trong sáng"
    ],
    answer: 0
  },
  {
    id: "q174",
    origNum: "Câu 174",
    chapter: 6,
    difficulty: "DỄ",
    question: "Theo Hồ Chí Minh, “Chính” được thể hiện qua những mối quan hệ nào?",
    options: [
      "Quan hệ gia đình, làng, xã, quốc gia",
      "Quan hệ với mình, với người, với việc",
      "Quan hệ với đồng bào, đồng chí, anh em",
      "Quan hệ với mình, với việc"
    ],
    answer: 1
  },
  {
    id: "q175",
    origNum: "Câu 175",
    chapter: 6,
    difficulty: "DỄ",
    question: "Theo Hồ Chí Minh, để xây dựng nền tảng đạo đức mới cần phải dựa trên những nguyên tắc (lập trường)?",
    options: [
      "Lập trường dân chủ tư sản",
      "Lập trường dân tộc chủ nghĩa",
      "Lập trường giai cấp công nhân",
      "Lập trường yêu nước"
    ],
    answer: 2
  },
  {
    id: "q176",
    origNum: "Câu 176",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Chống tham ô, lãng phí, quan liêu cũng quan trọng và cần kíp như việc đánh giặc trên mặt trận”. Câu trên được Hồ Chí Minh nói năm nào?",
    options: [
      "1977",
      "1930",
      "1945",
      "1952"
    ],
    answer: 3
  },
  {
    id: "q177",
    origNum: "Câu 177",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Cũng như sông có nguồn thì mới có nước, không có nguồn thì sông cạn. Cây phải có gốc, không có gốc thì cây héo. Người cách mạng phải có đạo đức, không có đạo đức thì dù tài giỏi mấy cũng không lãnh đạo được nhân dân”. Câu nói trên được trích trong tác phẩm nào của Hồ Chí Minh?",
    options: [
      "Đường Kách mệnh",
      "Sửa đổi lối làm việc",
      "Nhật ký trong tù",
      "Đạo đức cách mạng"
    ],
    answer: 1
  },
  {
    id: "q178",
    origNum: "Câu 178",
    chapter: 6,
    difficulty: "TB",
    question: "Theo Hồ Chí Minh, phẩm chất đạo đức cách mạng nào gắn với hoạt động hằng ngày của mọi người và là thước đo sự giàu có về mặt vật chất, vững mạnh về tinh thần và là nền tảng của đời sống mới, của phong trào thi đua yêu nước?",
    options: [
      "Trung với nước, hiếu với dân",
      "Yêu thương con người",
      "Cần, kiệm, liêm, chính",
      "Tinh thần quốc tế trong sáng"
    ],
    answer: 2
  },
  {
    id: "q179",
    origNum: "Câu 179",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“Người mà không liêm, không bằng súc vật”. Câu nói trên là của ai?",
    options: [
      "Khổng Tử",
      "Mạnh Tử",
      "Các Mác",
      "Hồ Chí Minh"
    ],
    answer: 0
  },
  {
    id: "q180",
    origNum: "Câu 180",
    chapter: 6,
    difficulty: "TB",
    question: "Luận điểm “Đạo đức cách mạng không phải trên trời sa xuống. Nó do đấu tranh rèn luyện bền bỉ hàng ngày mà phát triển và củng cố. Cũng như ngọc càng mài càng sáng, vàng càng luyện càng trong” là của ai?",
    options: [
      "Các Mác",
      "Khổng Tử",
      "Mạnh Tử",
      "Hồ Chí Minh"
    ],
    answer: 3
  },
  {
    id: "q181",
    origNum: "Câu 181",
    chapter: 6,
    difficulty: "TB",
    question: "Ba thứ giặc nội xâm theo tư tưởng Hồ Chí Minh là gì?",
    options: [
      "Tay sai, bù nhìn, bọn ăn bám",
      "Bè phái, a dua, nịnh hót",
      "Tham ô, lãng phí, quan liêu",
      "Giặc đói, giặc dốt, giặc ngoại xâm"
    ],
    answer: 2
  },
  {
    id: "q182",
    origNum: "Câu 182",
    chapter: 6,
    difficulty: "TB",
    question: "“Cũng như ngọc càng mài càng sáng, vàng càng luyện càng trong”. Câu trên được trích trong tác phẩm nào của Hồ Chí Minh?",
    options: [
      "Đường Kách mệnh",
      "Đạo đức cách mạng",
      "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân",
      "Đời sống mới"
    ],
    answer: 1
  },
  {
    id: "q183",
    origNum: "Câu 183",
    chapter: 6,
    difficulty: "TB",
    question: "Tác phẩm “Đạo đức cách mạng” của Hồ Chí Minh được in lần đầu tiên trên tạp chí nào?",
    options: [
      "Tạp chí Quân đội nhân dân",
      "Tạp chí Học tập",
      "Tạp chí Những vấn đề hòa bình và chủ nghĩa xã hội",
      "Tạp chí Xây dựng Đảng"
    ],
    answer: 1
  },
  {
    id: "q184",
    origNum: "Câu 184",
    chapter: 6,
    difficulty: "TB",
    question: "Hãy cho biết câu nói dưới đây là của ai?\n“Việc học không bao giờ cùng, còn sống còn phải học”.",
    options: [
      "V. I. Lênin",
      "Hồ Chí Minh",
      "Quản Trọng",
      "Khổng Tử"
    ],
    answer: 1
  },
  {
    id: "q185",
    origNum: "Câu 185",
    chapter: 6,
    difficulty: "DỄ",
    question: "“Không có việc gì khó\nChỉ sợ lòng không bền\nĐào núi và lấp biển\nQuyết chí ắt làm nên”.\nBài thơ trên của Hồ Chí Minh ra đời trong hoàn cảnh nào?",
    options: [
      "Trong thư gửi cho thanh niên toàn quốc tháng 7/1947",
      "Trong buổi nói chuyện với đại biểu nhân dân thành phố Hải Phòng",
      "Thăm đơn vị thanh niên xung phong trong chiến dịch Biên Giới 1950",
      "Trong bài nói chuyện tại Đại hội Đại biểu Mặt trận Tổ quốc Việt Nam lần thứ II"
    ],
    answer: 2
  },
  {
    id: "q186",
    origNum: "Câu 186",
    chapter: 6,
    difficulty: "TB",
    question: "“Dân tộc ta, nhân dân ta, non sông đất nước ta đã sinh ra Hồ Chủ tịch, người anh hùng vĩ đại, và chính Người đã làm rạng rỡ dân tộc ta, nhân dân ta, non sông đất nước ta”. Nhận định trên ra đời vào thời gian và hoàn cảnh nào?",
    options: [
      "2/9/1969, bản thông cáo đặc biệt",
      "9/9/1969, lễ truy điệu Chủ tịch Hồ Chí Minh",
      "20/10 – 20/11/1987, NQ 24C/18.65, khóa họp Đại hội đồng UNESCO lần 24",
      "Ngày 2/9/1990, trong lễ kỷ niệm 100 năm ngày sinh Chủ tịch Hồ Chí Minh"
    ],
    answer: 1
  },
  {
    id: "q187",
    origNum: "Câu 187",
    chapter: 6,
    difficulty: "DỄ",
    question: "Trong thời đại ngày nay, nghiên cứu tư tưởng Hồ Chí Minh giúp chúng ta nhận thức về những vấn đề cơ bản gì?",
    options: [
      "Nhận thức về kẻ thù nội xâm và ngoại xâm",
      "Nhận thức đúng những vấn đề lớn có liên quan đến việc bảo vệ nền độc lập dân tộc, phát triển xã hội và bảo đảm quyền con người",
      "Nhận thức về xã hội cộng sản của tương lai",
      "Nhận thức về con đường cách mạng Việt Nam ta"
    ],
    answer: 1
  },
  {
    id: "q188",
    origNum: "Câu 188",
    chapter: 6,
    difficulty: "DỄ",
    question: "Điều mong muốn cuối cùng của Hồ Chí Minh được nêu trong Di chúc là gì?",
    options: [
      "Xây dựng một nước Việt Nam giàu mạnh",
      "Toàn Đảng, toàn dân ta đoàn kết phấn đấu xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ, giàu mạnh và góp phần xứng đáng vào sự nghiệp cách mạng thế giới",
      "Làm cho mọi người hạnh phúc",
      "Làm cho mọi người ai cũng có cơm ăn áo mặc, ai cũng được học hành"
    ],
    answer: 1
  },
  {
    id: "q189",
    origNum: "Câu 189",
    chapter: 6,
    difficulty: "KHÓ",
    question: "“… toàn Đảng, toàn dân ta đoàn kết phấn đấu, xây dựng nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh, và góp phần xứng đáng vào sự nghiệp cách mạng thế giới”. Đoạn văn trên được trích trong văn kiện nào của Hồ Chí Minh?",
    options: [
      "Đường Kách mệnh",
      "Lời kêu gọi ngày 17/7/1966",
      "Báo cáo Chính trị tại Đại hội III của Đảng năm 1960",
      "Di chúc"
    ],
    answer: 3
  },
  {
    id: "q190",
    origNum: "Câu 190",
    chapter: 6,
    difficulty: "DỄ",
    question: "Nhiệm vụ thực hiện 3 nội dung đạo đức của sinh viên trường Đại học Tôn Đức Thắng:",
    options: [
      "Gương mẫu trong hoạt động - học tập tốt - chăm lo cho tập thể và cộng đồng",
      "Học tập tốt - sống kỷ luật, nề nếp - Tinh thần vì tập thể",
      "Có tính kỷ luật – gương mẫu trong hoạt động phong trào – Tôn trọng tập thể",
      "Học tập tốt - Kỷ luật, nề nếp - Hoạt động phong trào tốt."
    ],
    answer: 1
  }
];
