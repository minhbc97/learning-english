import { APP_DEFAULTS } from '@/config/constants';
import type { StandardLesson } from '@/content/schema';

export const STAGE_1_LESSONS_05_08: StandardLesson[] = [
  {
    id: 's1-05',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 5,
    kind: 'lesson',
    unitLabel: 'Unit 5',
    titleVi: 'Trợ động từ & Máy tính, công nghệ văn phòng',
    subtitleVi: 'Đưa ra lời khuyên, yêu cầu lịch sự và hướng dẫn xử lý sự cố máy tính',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Auxiliaries & Modal Verbs (can / will / should / must)',
    vocabTopicEn: 'Computers / Office Technology',
    vocab: [
      {
        frontEn: 'password',
        backVi: 'mật khẩu',
        phonetic: '/ˈpæs.wɜːrd/',
        stressGuide: 'PAS-wurd',
        pronunciationTipVi: 'Nhấn âm đầu "PAS", nhớ xì nhẹ âm /s/ ở giữa rồi tròn môi đọc "wurd".',
        exampleEn: 'You must change your office password every ninety days.',
        exampleVi: 'Bạn phải đổi mật khẩu công ty sau mỗi 90 ngày.',
        cefrLevel: 'A1',
        topic: 'Computers / Office Technology',
        tags: ['TOEIC 600', 'Unit 5', 'Office Technology'],
      },
      {
        frontEn: 'update',
        backVi: 'cập nhật / bản cập nhật',
        phonetic: '/ʌpˈdeɪt/',
        stressGuide: 'up-DAYT',
        pronunciationTipVi: 'Khi là động từ nhấn âm hai "DAYT", bật rõ âm /t/ ở cuối.',
        exampleEn: 'Staff should update the software before the deadline.',
        exampleVi: 'Nhân viên nên cập nhật phần mềm trước hạn chót.',
        cefrLevel: 'A1',
        topic: 'Computers / Office Technology',
        tags: ['TOEIC 600', 'Unit 5', 'Office Technology'],
      },
      {
        frontEn: 'backup',
        backVi: 'bản sao lưu dự phòng',
        phonetic: '/ˈbæk.ʌp/',
        stressGuide: 'BAK-up',
        pronunciationTipVi: 'Nhấn âm đầu "BAK", nối âm /k/ sang "up" nghe gọn như "bá-kắp".',
        exampleEn: 'Always keep a backup of every important attachment.',
        exampleVi: 'Luôn giữ một bản sao lưu cho mọi tệp đính kèm quan trọng.',
        cefrLevel: 'A1',
        topic: 'Computers / Office Technology',
        tags: ['TOEIC 600', 'Unit 5', 'Office Technology'],
      },
      {
        frontEn: 'printer',
        backVi: 'máy in',
        phonetic: '/ˈprɪn.tər/',
        stressGuide: 'PRIN-ter',
        pronunciationTipVi: 'Bật nhẹ âm /p/ có hơi kèm /r/ ("prin"), không đọc thành "bơ-rin-tơ".',
        exampleEn: 'Can someone check why the color printer stopped?',
        exampleVi: 'Ai đó xem giúp tại sao máy in màu bị dừng được không?',
        cefrLevel: 'A1',
        topic: 'Computers / Office Technology',
        tags: ['TOEIC 600', 'Unit 5', 'Office Technology'],
      },
      {
        frontEn: 'restart',
        backVi: 'khởi động lại',
        phonetic: '/ˌriːˈstɑːrt/',
        stressGuide: 'ree-START',
        pronunciationTipVi: 'Nhấn âm hai "START", giữ âm /s/ rõ trước /t/ và uốn nhẹ /r/ ở cuối.',
        exampleEn: 'Your laptop will restart automatically in two minutes.',
        exampleVi: 'Máy tính xách tay của bạn sẽ tự khởi động lại sau hai phút nữa.',
        cefrLevel: 'A1',
        topic: 'Computers / Office Technology',
        tags: ['TOEIC 600', 'Unit 5', 'Office Technology'],
      },
    ],
    grammar: {
      titleVi: 'Động từ khuyết thiếu (can / will / should / must)',
      summaryVi:
        'Các trợ động từ can (có thể), will (sẽ), should (nên), must (phải) giữ nguyên hình thức cho mọi ngôi và luôn kéo theo động từ NGUYÊN MẪU KHÔNG TO.',
      vietEnglishTrapVi:
        'Rất nhiều bạn quen tay chia -s hoặc thêm "to" sau động từ khuyết thiếu: sai "She can updates" hay "You must to restart". Chỉ cần nhớ 1 câu: sau can/will/should/must, động từ đứng trơ nguyên mẫu — "She can update", "You must restart".',
      confusedWords: [
        {
          pair: 'advice / advise',
          explanationVi:
            'advice (đuôi -ce, âm /s/) là danh từ không đếm được ("lời khuyên"): Thank you for your advice. Còn advise (đuôi -se, âm /z/) là động từ ("khuyên bảo"): IT advises us to back up files.',
        },
        {
          pair: 'talk / speak',
          explanationVi:
            'speak thường dùng cho ngôn ngữ hoặc bối cảnh trang trọng (speak English, speak to the manager). Còn talk mang sắc thái trò chuyện thân mật hơn (talk with a coworker).',
        },
      ],
      patterns: [
        {
          templateEn: 'You + should / must + [V nguyên mẫu] + before ...',
          meaningVi: 'Đưa ra lời khuyên hoặc quy định bắt buộc ở công sở',
          exampleEn: 'You should save a backup before you restart the computer.',
          exampleVi: 'Bạn nên lưu một bản dự phòng trước khi khởi động lại máy tính.',
        },
        {
          templateEn: 'Could / Can + you + [V nguyên mẫu] + ...?',
          meaningVi: 'Nhờ đồng nghiệp hỗ trợ một cách lịch sự',
          exampleEn: 'Could you help me connect to the office printer?',
          exampleVi: 'Bạn giúp tôi kết nối với máy in văn phòng được không?',
        },
      ],
    },
    listening: [
      {
        id: 's1-05-l1',
        promptEn: 'Could you reset my email password this afternoon?',
        options: [
          'Sure, send me your staff ID first.',
          'The deadline was last Monday.',
          'I printed twenty copies.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Could you reset my email password this afternoon? — A: Sure, send me your staff ID first.',
        explanationVi:
          'Đây là câu nhờ vả lịch sự bằng "Could you...", nên câu đáp đồng ý kèm bước tiếp theo "Sure, send me your staff ID first" là tự nhiên nhất.',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-05-l2',
        promptEn: 'Should we restart the shared printer now?',
        options: [
          'Wait a minute, Tuan is still printing his memo.',
          'Yes, it is a black keyboard.',
          'In the IT storage room.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Should we restart the shared printer now? — A: Wait a minute, Tuan is still printing his memo.',
        explanationVi:
          'Câu hỏi "Should we...?" hỏi ý kiến xem có nên làm ngay không; đáp án khuyên chờ một chút vì có người đang in dở ("still printing his memo" — ôn lại từ Unit 4).',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-05-r1',
        questionEn: 'All team members must _____ their passwords before logging in tomorrow.',
        options: ['update', 'updates', 'updating'],
        correctIndex: 0,
        explanationVi:
          'Ngay sau động từ khuyết thiếu "must" luôn dùng động từ nguyên mẫu không chia → chọn "update".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-05-r2',
        passageEn:
          'IT Support Notice\nTonight at 9:00 P.M., our system will install a security update. Please save your open files and create a backup before leaving the office. Your desktop may restart automatically.',
        questionEn: 'What are employees advised to do before going home?',
        options: [
          'Turn off the office printer.',
          'Save their work and make a backup.',
          'Change their desk location.',
        ],
        correctIndex: 1,
        explanationVi:
          'Thông báo yêu cầu rõ "save your open files and create a backup before leaving the office".',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu khuyên đồng nghiệp nên khởi động lại máy tính hoặc máy in sau khi cập nhật.',
      contextEn: 'IT helpdesk chat: give a quick troubleshooting tip to a teammate.',
      requiredKeywords: ['restart', 'update'],
      sampleAnswerEn: 'You should restart your computer after you finish the system update.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'respond',
      instructionVi:
        'Trả lời ngắn trong 1–2 câu dùng "should" hoặc "can": Khi máy in công ty bị kẹt, bạn nên làm gì?',
      targetText: 'What should staff do when the office printer stops working?',
      sampleResponseEn:
        'First, you should check the paper tray. Then you can call IT support for help.',
      pronunciationFocusVi: 'Nhấn âm đầu "PRIN-ter" và không đọc âm /l/ câm trong "should" (/ʃʊd/).',
      toeicTag: 'TOEIC Speaking Q5–7',
    },
  },
  {
    id: 's1-06',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 6,
    kind: 'lesson',
    unitLabel: 'Unit 6',
    titleVi: 'Đại từ quan hệ & Thiết bị điện tử, truyền thông',
    subtitleVi: 'Nối 2 ý rời rạc thành 1 câu mô tả gọn gàng bằng who, which và that',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Relative Pronouns (who / which / that)',
    vocabTopicEn: 'Electronics / Media',
    vocab: [
      {
        frontEn: 'device',
        backVi: 'thiết bị điện tử',
        phonetic: '/dɪˈvaɪs/',
        stressGuide: 'di-VYSS',
        pronunciationTipVi: 'Nhấn âm hai "VYSS", kết thúc bằng âm /s/ nhẹ không rung (khác với động từ "devise").',
        exampleEn: 'This small device charges two phones at once.',
        exampleVi: 'Thiết bị nhỏ này sạc được hai điện thoại cùng lúc.',
        cefrLevel: 'A1',
        topic: 'Electronics / Media',
        tags: ['TOEIC 600', 'Unit 6', 'Electronics'],
      },
      {
        frontEn: 'battery',
        backVi: 'pin',
        phonetic: '/ˈbæt.ər.i/',
        stressGuide: 'BAT-er-ee',
        pronunciationTipVi: 'Nhấn âm đầu "BAT", đọc mượt nhanh 3 âm tiết (giọng Mỹ thường lướt gần như "BA-də-ree").',
        exampleEn: 'I need a tablet that has a long battery life.',
        exampleVi: 'Tôi cần một chiếc máy tính bảng có thời lượng pin dài.',
        cefrLevel: 'A1',
        topic: 'Electronics / Media',
        tags: ['TOEIC 600', 'Unit 6', 'Electronics'],
      },
      {
        frontEn: 'screen',
        backVi: 'màn hình',
        phonetic: '/skriːn/',
        stressGuide: 'SKREEN',
        pronunciationTipVi: 'Đọc liền cụm 3 phụ âm đầu /skr/ rồi kéo dài nguyên âm /iː/, tránh đọc rời "sờ-cơ-rin".',
        exampleEn: 'The wide screen makes reading reports much easier.',
        exampleVi: 'Màn hình rộng giúp việc đọc báo cáo dễ chịu hơn nhiều.',
        cefrLevel: 'A1',
        topic: 'Electronics / Media',
        tags: ['TOEIC 600', 'Unit 6', 'Electronics'],
      },
      {
        frontEn: 'article',
        backVi: 'bài báo / bài viết',
        phonetic: '/ˈɑːr.tɪ.kəl/',
        stressGuide: 'AR-ti-kul',
        pronunciationTipVi: 'Nhấn âm đầu "AR", hai âm sau đọc rất nhẹ "ti-kul".',
        exampleEn: 'Did you read the article that Linh shared online?',
        exampleVi: 'Bạn có đọc bài báo mà Linh chia sẻ trên mạng không?',
        cefrLevel: 'A1',
        topic: 'Electronics / Media',
        tags: ['TOEIC 600', 'Unit 6', 'Media'],
      },
      {
        frontEn: 'broadcast',
        backVi: 'phát sóng / chương trình phát sóng',
        phonetic: '/ˈbrɔːd.kæst/',
        stressGuide: 'BRAWD-kast',
        pronunciationTipVi: 'Nhấn âm đầu "BRAWD", âm sau mở miệng rộng đọc /æ/ và bật rõ cụm /st/.',
        exampleEn: 'The morning news broadcast starts at seven sharp.',
        exampleVi: 'Bản tin phát sóng buổi sáng bắt đầu đúng 7 giờ.',
        cefrLevel: 'A1',
        topic: 'Electronics / Media',
        tags: ['TOEIC 600', 'Unit 6', 'Media'],
      },
    ],
    grammar: {
      titleVi: 'Đại từ quan hệ who / which / that',
      summaryVi:
        'Dùng who để bổ nghĩa cho NGƯỜI, which cho VẬT/SỰ VIỆC, và that thay được cho cả hai trong câu mô tả thông thường — giúp câu văn công sở liền mạch thay vì cắt vụn nhiều câu ngắn.',
      vietEnglishTrapVi:
        'Người Việt hay dịch sát nghĩa nên lặp thừa tân ngữ ở cuối: sai "The device which I bought it yesterday". Vì "which" đã đứng thay cho "the device" rồi, bỏ hẳn "it" đi: "The device which I bought yesterday."',
      confusedWords: [
        {
          pair: 'desert / dessert',
          explanationVi:
            'desert (1 chữ s, nhấn âm đầu DEZ-ert) là "sa mạc". Còn dessert (2 chữ s, nhấn âm hai di-ZURT) là "món tráng miệng" — mẹo nhớ: 2 chữ s giống như ăn tráng miệng muốn thêm 2 phần!',
        },
      ],
      patterns: [
        {
          templateEn: 'The person + who + [động từ] + ...',
          meaningVi: 'Chỉ rõ người nào đang được nhắc tới',
          exampleEn: 'The engineer who fixed our printer works on the third floor.',
          exampleVi: 'Kỹ sư người đã sửa máy in của chúng tôi làm việc ở tầng 3.',
        },
        {
          templateEn: 'The [đồ vật] + which / that + [chủ ngữ + động từ]',
          meaningVi: 'Mô tả chi tiết một đồ vật hoặc nội dung cụ thể',
          exampleEn: 'The article that you sent explains the new software update.',
          exampleVi: 'Bài viết mà bạn gửi giải thích về bản cập nhật phần mềm mới.',
        },
      ],
    },
    listening: [
      {
        id: 's1-06-l1',
        promptEn: 'Who is the technician that repaired the conference screen?',
        options: [
          'That is Mr. Nam from the media team.',
          'The battery is fully charged.',
          'At three thirty this afternoon.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Who is the technician that repaired the conference screen? — A: That is Mr. Nam from the media team.',
        explanationVi:
          'Câu hỏi "Who is the technician..." hỏi về người thợ kỹ thuật, khớp với đáp án giới thiệu "Mr. Nam from the media team".',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-06-l2',
        promptEn: 'Which device should I bring to the client presentation?',
        options: [
          'Bring the silver tablet that has the new slides.',
          'Yes, I watched the evening broadcast.',
          'The screen is very clean.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Which device should I bring to the client presentation? — A: Bring the silver tablet that has the new slides.',
        explanationVi:
          'Câu hỏi "Which device" cần chỉ đích danh thiết bị; đáp án dùng mệnh đề quan hệ "the silver tablet that has the new slides" mô tả cực rõ.',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-06-r1',
        questionEn: 'The reporter _____ wrote this tech article will visit our office on Monday.',
        options: ['which', 'who', 'what'],
        correctIndex: 1,
        explanationVi:
          'Danh từ phía trước là "The reporter" (phóng viên — chỉ người), nên chọn đại từ quan hệ "who".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-06-r2',
        passageEn:
          'Product Review — AeroTab Mini\nThis lightweight device has a bright screen that works well outdoors. The battery lasts up to twelve hours, making it great for staff who travel often.',
        questionEn: 'Why is the AeroTab Mini useful for frequent travelers?',
        options: [
          'It comes with a free printer.',
          'Its battery lasts up to twelve hours.',
          'It broadcasts live radio channels.',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn đánh giá nêu rõ "The battery lasts up to twelve hours, making it great for staff who travel often."',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu có dùng "who", "which" hoặc "that" mô tả một thiết bị có màn hình đẹp hoặc pin bền.',
      contextEn: 'Tech recommendation: describe a useful gadget to a coworker.',
      requiredKeywords: ['device', 'screen'],
      sampleAnswerEn: 'I bought a compact device that has a very clear screen.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi: 'Đọc to câu giới thiệu ngắn này, giữ nhịp liền mạch qua từ nối "that".',
      targetText: 'We read an article that reviewed a new device with a bright screen.',
      pronunciationFocusVi: 'Đọc rõ cụm /skr/ trong "screen" và nhấn mạnh âm đầu "AR-ti-kul".',
      toeicTag: 'TOEIC Speaking Q1–2',
    },
  },
  {
    id: 's1-07',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 7,
    kind: 'lesson',
    unitLabel: 'Unit 7',
    titleVi: 'Danh từ, Đại từ & Tổ chức sự kiện, nhà hàng',
    subtitleVi: 'Phân biệt danh từ đếm được / không đếm được và dùng đúng đại từ sở hữu',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Nouns (Countable / Uncountable) & Pronouns',
    vocabTopicEn: 'Selecting a Restaurant / Events',
    vocab: [
      {
        frontEn: 'venue',
        backVi: 'địa điểm tổ chức sự kiện',
        phonetic: '/ˈven.juː/',
        stressGuide: 'VEN-yoo',
        pronunciationTipVi: 'Nhấn âm đầu "VEN", âm sau đọc gọn "yoo" giống đuôi từ "menu" ở Unit 1.',
        exampleEn: 'We found a quiet venue for our year-end dinner.',
        exampleVi: 'Chúng tôi tìm được một địa điểm yên tĩnh cho tiệc cuối năm.',
        cefrLevel: 'A1',
        topic: 'Selecting a Restaurant / Events',
        tags: ['TOEIC 600', 'Unit 7', 'Dining Out'],
      },
      {
        frontEn: 'guest',
        backVi: 'khách mời',
        phonetic: '/ɡest/',
        stressGuide: 'GEST',
        pronunciationTipVi: 'Chữ "u" bị câm — đọc gọn 1 âm tiết "gest" và bật rõ cụm /st/ ở cuối.',
        exampleEn: 'Each guest received a welcome badge at the entrance.',
        exampleVi: 'Mỗi khách mời đều nhận được thẻ chào mừng ở lối vào.',
        cefrLevel: 'A1',
        topic: 'Selecting a Restaurant / Events',
        tags: ['TOEIC 600', 'Unit 7', 'Events'],
      },
      {
        frontEn: 'beverage',
        backVi: 'đồ uống / thức uống',
        phonetic: '/ˈbev.ər.ɪdʒ/',
        stressGuide: 'BEV-er-ij',
        pronunciationTipVi: 'Nhấn âm đầu "BEV", chạm nhẹ môi răng ở âm /v/ và kết thúc gọn bằng "ij".',
        exampleEn: 'The ticket includes lunch and one free beverage.',
        exampleVi: 'Vé đã bao gồm bữa trưa và một đồ uống miễn phí.',
        cefrLevel: 'A1',
        topic: 'Selecting a Restaurant / Events',
        tags: ['TOEIC 600', 'Unit 7', 'Dining Out'],
      },
      {
        frontEn: 'atmosphere',
        backVi: 'bầu không khí / không gian',
        phonetic: '/ˈæt.məs.fɪər/',
        stressGuide: 'AT-mus-feer',
        pronunciationTipVi: 'Nhấn âm đầu "AT", cụm "ph" đọc thành âm /f/ ("feer").',
        exampleEn: 'Our clients loved the warm atmosphere of that restaurant.',
        exampleVi: 'Khách hàng của chúng tôi rất thích không khí ấm cúng của nhà hàng đó.',
        cefrLevel: 'A1',
        topic: 'Selecting a Restaurant / Events',
        tags: ['TOEIC 600', 'Unit 7', 'Dining Out'],
      },
      {
        frontEn: 'information',
        backVi: 'thông tin',
        phonetic: '/ˌɪn.fərˈmeɪ.ʃən/',
        stressGuide: 'in-fer-MAY-shun',
        pronunciationTipVi: 'Nhấn vào âm "MAY"; luôn nhớ từ này KHÔNG BAO GIỜ có đuôi -s.',
        exampleEn: 'Thank you for sending all the event information early.',
        exampleVi: 'Cảm ơn bạn đã gửi sớm toàn bộ thông tin sự kiện.',
        cefrLevel: 'A1',
        topic: 'Selecting a Restaurant / Events',
        tags: ['TOEIC 600', 'Unit 7', 'Events'],
      },
    ],
    grammar: {
      titleVi: 'Danh từ đếm được / Không đếm được & Đại từ',
      summaryVi:
        'Danh từ đếm được có dạng số nhiều (guests, venues, beverages). Danh từ không đếm được (information, advice, luggage, equipment) luôn ở số ít, dùng "much / some / a piece of". Đại từ sở hữu (my, their, our) luôn đứng trước danh từ.',
      vietEnglishTrapVi:
        'Tiếng Việt nói "nhiều thông tin", "một lời khuyên" nên người học hay viết "many informations" hoặc "an advice". Hãy đổi thành "a lot of information" / "some useful advice" để ghi điểm tuyệt đối trong TOEIC.',
      confusedWords: [
        {
          pair: 'almost / most',
          explanationVi:
            'almost là trạng từ ("gần như"), phải đi kèm all / every / số lượng: Almost all guests arrived. Còn most dùng trực tiếp trước danh từ ("phần lớn"): Most guests enjoyed the dinner.',
        },
      ],
      patterns: [
        {
          templateEn: 'much / some / a lot of + [danh từ không đếm được]',
          meaningVi: 'Nói về lượng thông tin, hành lý hoặc thiết bị',
          exampleEn: 'The article gave us useful information about the new venue.',
          exampleVi: 'Bài viết đã cho chúng tôi thông tin hữu ích về địa điểm mới.',
        },
        {
          templateEn: '[Đại từ sở hữu: my / our / their] + [danh từ]',
          meaningVi: 'Chỉ rõ đồ vật hoặc công việc thuộc về ai',
          exampleEn: 'The guests checked their table numbers on the screen.',
          exampleVi: 'Các khách mời xem số bàn của họ trên màn hình.',
        },
      ],
    },
    listening: [
      {
        id: 's1-07-l1',
        promptEn: 'Listen to the photo description: What is happening in the dining hall?',
        options: [
          'A server is pouring a beverage for a guest.',
          'Guests are leaving the parking lot.',
          'Workers are cleaning the street outside.',
        ],
        correctIndex: 0,
        transcriptEn: 'A server is pouring a cold beverage for a guest at a round table.',
        explanationVi:
          'Nghe cụm từ khóa "pouring a cold beverage for a guest" (rót đồ uống cho khách) khớp hoàn toàn với phương án A.',
        toeicTag: 'TOEIC Listening Part 1',
      },
      {
        id: 's1-07-l2',
        promptEn: 'Did you get enough information about the banquet venue?',
        options: [
          'Yes, the event planner emailed their floor map.',
          'No, I prefer hot green tea.',
          'There were twenty chairs.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Did you get enough information about the banquet venue? — A: Yes, the event planner emailed their floor map.',
        explanationVi:
          'Câu hỏi xác nhận xem đã nhận đủ thông tin địa điểm chưa, nên câu đáp "Yes, the event planner emailed their floor map" khớp ý trực tiếp.',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-07-r1',
        questionEn: 'Please ask the guests to confirm _____ meal choices by Wednesday.',
        options: ['they', 'them', 'their'],
        correctIndex: 2,
        explanationVi:
          'Đứng trước cụm danh từ "meal choices" (lựa chọn bữa ăn) cần tính từ sở hữu "their" (của họ).',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-07-r2',
        passageEn:
          'Event Update — Annual Team Dinner\nWe moved our dinner to Riverview Hall because it offers a relaxing atmosphere and plenty of parking. Free beverages will be served from 6:30 P.M. Please check the venue map on our intranet for more information.',
        questionEn: 'Why was the team dinner moved to Riverview Hall?',
        options: [
          'It is closer to the airport.',
          'It has a relaxing atmosphere and good parking.',
          'The old restaurant ran out of beverages.',
        ],
        correctIndex: 1,
        explanationVi:
          'Câu đầu nêu rõ lý do "because it offers a relaxing atmosphere and plenty of parking".',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu chia sẻ thông tin về địa điểm tổ chức tiệc hoặc mời khách đến sự kiện của công ty.',
      contextEn: 'Event invitation email: share venue details with invited guests.',
      requiredKeywords: ['venue', 'guest'],
      sampleAnswerEn: 'Every guest will receive clear directions to our dinner venue tomorrow.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'respond',
      instructionVi:
        'Trả lời ngắn trong 1–2 câu: Khi chọn nhà hàng cho bữa tiệc công ty, bạn quan tâm nhất điều gì?',
      targetText: 'What matters most to you when selecting a restaurant for a team event?',
      sampleResponseEn:
        'I look for a comfortable atmosphere and good food so every guest feels welcome.',
      pronunciationFocusVi: 'Đọc rõ "AT-mus-feer" và bật đủ âm cuối /st/ trong "guest".',
      toeicTag: 'TOEIC Speaking Q5–7',
    },
  },
  {
    id: 's1-08',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 8,
    kind: 'lesson',
    unitLabel: 'Unit 8',
    titleVi: 'Tính từ vs Trạng từ & Hàng không, tàu xe, thuê xe',
    subtitleVi: 'Mô tả chính xác đặc điểm chuyến đi và cách mọi thứ vận hành',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Adjectives & Adverbs (-ly)',
    vocabTopicEn: 'Airlines / Trains / Car Rentals',
    vocab: [
      {
        frontEn: 'boarding pass',
        backVi: 'thẻ lên máy bay',
        phonetic: '/ˈbɔːr.dɪŋ pæs/',
        stressGuide: 'BOR-ding pas',
        pronunciationTipVi: 'Nhấn mạnh âm "BOR", bật nhẹ âm /s/ ở cuối "pass".',
        exampleEn: 'Please keep your boarding pass ready at the gate.',
        exampleVi: 'Vui lòng cầm sẵn thẻ lên máy bay ở cửa ra tàu bay nhé.',
        cefrLevel: 'A1',
        topic: 'Airlines / Trains / Car Rentals',
        tags: ['TOEIC 600', 'Unit 8', 'Travel'],
      },
      {
        frontEn: 'departure',
        backVi: 'giờ khởi hành / sự khởi hành',
        phonetic: '/dɪˈpɑːr.tʃər/',
        stressGuide: 'di-PAR-cher',
        pronunciationTipVi: 'Nhấn âm hai "PAR", đuôi "-ture" đọc nhẹ thành "cher" (như trong "signature").',
        exampleEn: 'Check the screen for any changes to your departure time.',
        exampleVi: 'Hãy xem màn hình để kiểm tra thay đổi về giờ khởi hành.',
        cefrLevel: 'A1',
        topic: 'Airlines / Trains / Car Rentals',
        tags: ['TOEIC 600', 'Unit 8', 'Travel'],
      },
      {
        frontEn: 'platform',
        backVi: 'sân ga (đường tàu)',
        phonetic: '/ˈplæt.fɔːrm/',
        stressGuide: 'PLAT-form',
        pronunciationTipVi: 'Nhấn âm đầu "PLAT", đọc liền phụ âm /pl/ và uốn nhẹ /r/ ở cuối "form".',
        exampleEn: 'The express train leaves promptly from platform three.',
        exampleVi: 'Chuyến tàu tốc hành rời bến đúng giờ tại sân ga số 3.',
        cefrLevel: 'A1',
        topic: 'Airlines / Trains / Car Rentals',
        tags: ['TOEIC 600', 'Unit 8', 'Travel'],
      },
      {
        frontEn: 'rental',
        backVi: 'dịch vụ cho thuê / xe thuê',
        phonetic: '/ˈren.təl/',
        stressGuide: 'REN-tul',
        pronunciationTipVi: 'Nhấn âm đầu "REN", đưa đầu lưỡi chạm chân răng trên ở âm /l/ cuối.',
        exampleEn: 'We picked up our rental car right outside the terminal.',
        exampleVi: 'Chúng tôi nhận xe thuê ngay bên ngoài nhà ga sân bay.',
        cefrLevel: 'A1',
        topic: 'Airlines / Trains / Car Rentals',
        tags: ['TOEIC 600', 'Unit 8', 'Travel'],
      },
      {
        frontEn: 'punctual',
        backVi: 'đúng giờ',
        phonetic: '/ˈpʌŋk.tʃu.əl/',
        stressGuide: 'PUNK-choo-ul',
        pronunciationTipVi: 'Nhấn âm đầu "PUNK", âm giữa bật nhẹ "choo" rồi hạ giọng "ul".',
        exampleEn: 'The airport shuttle is usually very punctual.',
        exampleVi: 'Xe trung chuyển sân bay thường rất đúng giờ.',
        cefrLevel: 'A1',
        topic: 'Airlines / Trains / Car Rentals',
        tags: ['TOEIC 600', 'Unit 8', 'Travel'],
      },
    ],
    grammar: {
      titleVi: 'Phân biệt Tính từ (Adjective) & Trạng từ (Adverb)',
      summaryVi:
        'Tính từ mô tả DANH TỪ hoặc đứng sau động từ nối (be, look, feel, seem): "clear information", "The train is fast." Trạng từ (thường thêm -ly) mô tả ĐỘNG TỪ THƯỜNG (làm như thế nào) hoặc đứng trước tính từ: "drive safely", "very punctual".',
      vietEnglishTrapVi:
        'Tiếng Việt dùng chung một chữ cho cả hai ("lái xe cẩn thận" và "tài xế cẩn thận"). Sang tiếng Anh phải tách rõ: "a careful driver" (tính từ trước danh từ) nhưng "drive carefully" (trạng từ -ly bổ nghĩa cho động từ "drive").',
      confusedWords: [
        {
          pair: 'late / lately',
          explanationVi:
            'late vừa là tính từ vừa là trạng từ nghĩa là "muộn": The flight arrived late. Còn lately nghĩa là "gần đây": I have traveled a lot lately.',
        },
        {
          pair: 'hard / hardly',
          explanationVi:
            'hard nghĩa là "chăm chỉ / vất vả": The crew worked hard. Còn hardly nghĩa là "hầu như không": We hardly had time to eat.',
        },
      ],
      patterns: [
        {
          templateEn: '[Tính từ] + [danh từ]  /  be + [tính từ]',
          meaningVi: 'Mô tả tính chất của người, vật hoặc dịch vụ',
          exampleEn: 'The staff gave every guest clear departure information.',
          exampleVi: 'Nhân viên cung cấp cho mọi khách thông tin khởi hành rõ ràng.',
        },
        {
          templateEn: '[Động từ thường] + [trạng từ -ly]',
          meaningVi: 'Mô tả cách thức thực hiện hành động',
          exampleEn: 'The shuttle driver drove safely in the heavy rain.',
          exampleVi: 'Tài xế xe trung chuyển đã lái xe an toàn dưới cơn mưa lớn.',
        },
      ],
    },
    listening: [
      {
        id: 's1-08-l1',
        promptEn: 'Which platform does the 8:15 train depart from?',
        options: [
          'Platform six, just down the stairs.',
          'Yes, it is a very punctual driver.',
          'I returned the rental key.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Which platform does the 8:15 train depart from? — A: Platform six, just down the stairs.',
        explanationVi:
          'Câu hỏi "Which platform..." hỏi số sân ga, nên đáp án "Platform six, just down the stairs" trả lời trực tiếp và chính xác.',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-08-l2',
        promptEn: 'How quickly can we get our rental car after landing?',
        options: [
          'The counter moves fast, so about ten minutes.',
          'Your boarding pass is on the desk.',
          'It leaves at noon.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: How quickly can we get our rental car after landing? — A: The counter moves fast, so about ten minutes.',
        explanationVi:
          'Câu hỏi "How quickly..." hỏi mất bao lâu để lấy xe thuê, nên đáp án nêu thời lượng "about ten minutes" là đúng nhất.',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-08-r1',
        questionEn: 'Passengers should check the platform sign _____ before boarding the express train.',
        options: ['careful', 'carefully', 'carefulness'],
        correctIndex: 1,
        explanationVi:
          'Cần một trạng từ để bổ nghĩa cho động từ thường "check" (kiểm tra một cách cẩn thận) → chọn "carefully".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-08-r2',
        passageEn:
          'Airline Gate Reminder\nFlight VN204 to Da Nang is ready for boarding at Gate 12. Please hold your boarding pass and ID card clearly so our crew can scan them quickly. Departure is scheduled for 10:20 A.M.',
        questionEn: 'What are passengers asked to have ready at Gate 12?',
        options: [
          'Their rental car receipt.',
          'Their boarding pass and ID card.',
          'Their luggage tag only.',
        ],
        correctIndex: 1,
        explanationVi:
          'Thông báo nhắc rõ "hold your boarding pass and ID card clearly" (cầm rõ thẻ lên máy bay và giấy tờ tùy thân).',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu có dùng ít nhất 1 trạng từ đuôi -ly (như quickly, safely, clearly) nói về việc khởi hành hoặc nhận xe thuê.',
      contextEn: 'Travel tip for coworkers: explain how to catch a train or flight smoothly.',
      requiredKeywords: ['departure', 'platform'],
      sampleAnswerEn: 'Please walk quickly to platform five before our departure time.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi: 'Đọc to thông báo nhà ga dưới đây với tốc độ đều, rõ ràng từng từ khóa.',
      targetText: 'The morning train is punctual and leaves smoothly from platform four.',
      pronunciationFocusVi: 'Nhấn âm đầu "PUNK-choo-ul" và đọc nhẹ âm /ð/ ở "smoothly" (/ˈsmuːð.li/).',
      toeicTag: 'TOEIC Speaking Q1–2',
    },
  },
];
