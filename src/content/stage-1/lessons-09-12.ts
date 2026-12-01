import { APP_DEFAULTS } from '@/config/constants';
import type { StandardLesson } from '@/content/schema';

export const STAGE_1_LESSONS_09_12: StandardLesson[] = [
  {
    id: 's1-09',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 9,
    kind: 'lesson',
    unitLabel: 'Unit 9',
    titleVi: 'So sánh hơn / nhất & Giải trí, phim ảnh, bảo tàng',
    subtitleVi: 'So sánh giá vé, không gian rạp hát, bảo tàng và gợi ý lựa chọn tốt nhất',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Comparisons (Comparative & Superlative)',
    vocabTopicEn: 'Movies / Theater / Music / Museums',
    vocab: [
      {
        frontEn: 'exhibit',
        backVi: 'cuộc triển lãm / hiện vật trưng bày',
        phonetic: '/ɪɡˈzɪb.ɪt/',
        stressGuide: 'ig-ZIB-it',
        pronunciationTipVi: 'Chữ "h" bị câm hoàn toàn — nhấn âm hai "ZIB", đọc mượt "ig-ZIB-it".',
        exampleEn: 'The modern art exhibit is larger than last year’s show.',
        exampleVi: 'Triển lãm nghệ thuật đương đại lớn hơn buổi trưng bày năm ngoái.',
        cefrLevel: 'A1',
        topic: 'Movies / Theater / Music / Museums',
        tags: ['TOEIC 600', 'Unit 9', 'Entertainment'],
      },
      {
        frontEn: 'ticket',
        backVi: 'vé vào cửa / vé xem',
        phonetic: '/ˈtɪk.ɪt/',
        stressGuide: 'TIK-it',
        pronunciationTipVi: 'Nhấn âm đầu "TIK", bật nhẹ âm /t/ ở cuối để không nghe thành "tích-kị".',
        exampleEn: 'Online tickets are cheaper than tickets at the box office.',
        exampleVi: 'Vé đặt trực tuyến rẻ hơn vé mua tại quầy.',
        cefrLevel: 'A1',
        topic: 'Movies / Theater / Music / Museums',
        tags: ['TOEIC 600', 'Unit 9', 'Entertainment'],
      },
      {
        frontEn: 'performance',
        backVi: 'buổi biểu diễn / màn trình diễn',
        phonetic: '/pərˈfɔːr.məns/',
        stressGuide: 'per-FOR-muns',
        pronunciationTipVi: 'Nhấn âm giữa "FOR", khép nhẹ âm /s/ ở cuối "muns".',
        exampleEn: 'Tonight’s jazz performance was the best show of the month.',
        exampleVi: 'Buổi biểu diễn nhạc jazz tối nay là chương trình hay nhất trong tháng.',
        cefrLevel: 'A1',
        topic: 'Movies / Theater / Music / Museums',
        tags: ['TOEIC 600', 'Unit 9', 'Entertainment'],
      },
      {
        frontEn: 'audience',
        backVi: 'khán giả',
        phonetic: '/ˈɔː.di.əns/',
        stressGuide: 'AW-dee-uns',
        pronunciationTipVi: 'Nhấn âm đầu "AW" (tròn miệng), nối mượt sang "dee-uns" có âm /s/ cuối.',
        exampleEn: 'The audience applauded warmly at the end of the play.',
        exampleVi: 'Khán giả vỗ tay nồng nhiệt khi vở kịch kết thúc.',
        cefrLevel: 'A1',
        topic: 'Movies / Theater / Music / Museums',
        tags: ['TOEIC 600', 'Unit 9', 'Entertainment'],
      },
      {
        frontEn: 'admission',
        backVi: 'vé / phí vào cửa',
        phonetic: '/ədˈmɪʃ.ən/',
        stressGuide: 'ud-MISH-un',
        pronunciationTipVi: 'Nhấn âm giữa "MISH", chu nhẹ môi cho âm /ʃ/ ("sh").',
        exampleEn: 'Museum admission is free for students every Sunday.',
        exampleVi: 'Phí vào cửa bảo tàng được miễn phí cho sinh viên mỗi Chủ nhật.',
        cefrLevel: 'A1',
        topic: 'Movies / Theater / Music / Museums',
        tags: ['TOEIC 600', 'Unit 9', 'Entertainment'],
      },
    ],
    grammar: {
      titleVi: 'So sánh hơn (-er / more ... than) & So sánh nhất (the -est / the most)',
      summaryVi:
        'Tính từ ngắn 1 âm tiết thêm -er / the -est (cheaper, the largest). Tính từ dài từ 2 âm tiết trở lên dùng more ... than / the most ... (more popular than, the most famous). Một vài từ bất quy tắc cần nhớ: good → better → the best.',
      vietEnglishTrapVi:
        'Hai lỗi phổ biến nhất: (1) ghép thừa cả "more" lẫn đuôi "-er" (sai: "more cheaper" → đúng: "cheaper"), và (2) quên chữ "than" khi so sánh hai đối tượng ("better than the old theater").',
      confusedWords: [
        {
          pair: 'farther / further',
          explanationVi:
            'farther thường chỉ khoảng cách địa lý xa hơn (The museum is farther from the station). Còn further mang nghĩa "thêm nữa / sâu hơn" (Call us for further information).',
        },
        {
          pair: 'elder / older',
          explanationVi:
            'older dùng cho cả người lẫn vật và đứng được trước "than" (This theater is older than the cinema). Còn elder chủ yếu đứng trước danh từ chỉ người trong gia đình (my elder sister).',
        },
      ],
      patterns: [
        {
          templateEn: '[A] + is + [tính từ ngắn-er / more + tính từ dài] + than + [B]',
          meaningVi: 'So sánh hơn giữa hai lựa chọn',
          exampleEn: 'The evening train is faster and more punctual than the bus.',
          exampleVi: 'Chuyến tàu buổi tối nhanh và đúng giờ hơn xe buýt.',
        },
        {
          templateEn: '[A] + is + the + [tính từ ngắn-est / most + tính từ dài] + in/of ...',
          meaningVi: 'Nêu bật lựa chọn nổi trội nhất trong một nhóm',
          exampleEn: 'This gallery has the most popular exhibit in the city.',
          exampleVi: 'Phòng trưng bày này có cuộc triển lãm hút khách nhất thành phố.',
        },
      ],
    },
    listening: [
      {
        id: 's1-09-l1',
        promptEn: 'Is the new city cinema closer than the old theater?',
        options: [
          'Yes, it is only five minutes from the train platform.',
          'The movie starts at eight.',
          'Admission includes a free snack.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Is the new city cinema closer than the old theater? — A: Yes, it is only five minutes from the train platform.',
        explanationVi:
          'Câu hỏi so sánh khoảng cách ("closer than"), nên câu đáp khẳng định kèm khoảng cách ngắn "only five minutes from the train platform" (ôn lại từ Unit 8) là chuẩn xác.',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-09-l2',
        promptEn: 'Which concert seat gives the best view of the stage?',
        options: [
          'The front row in the balcony is the clearest.',
          'We bought two tickets online.',
          'The audience arrived early.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Which concert seat gives the best view of the stage? — A: The front row in the balcony is the clearest.',
        explanationVi:
          'Câu hỏi "Which concert seat gives the best view" hỏi vị trí ngồi đẹp nhất, khớp trực tiếp với đáp án so sánh nhất "is the clearest".',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-09-r1',
        questionEn: 'Booking theater seats online is usually _____ than waiting at the counter.',
        options: ['convenient', 'more convenient', 'most convenient'],
        correctIndex: 1,
        explanationVi:
          'Trong câu có chữ "than" (so sánh giữa hai cách đặt vé) và "convenient" là tính từ dài → chọn "more convenient".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-09-r2',
        passageEn:
          'City Art Museum — Weekend Pass\nRegular weekday admission is $12, while our new Saturday evening pass is $8 and includes the special photography exhibit. The museum stays open until 9:00 P.M., when galleries are much quieter than in the afternoon.',
        questionEn: 'What is one advantage of visiting on Saturday evening?',
        options: [
          'Admission is cheaper and the galleries are quieter.',
          'There is a live jazz performance every hour.',
          'Tickets are only sold to tour groups.',
        ],
        correctIndex: 0,
        explanationVi:
          'Đoạn thông báo so sánh rõ: vé tối thứ Bảy chỉ $8 (rẻ hơn $12 ngày thường) và phòng trưng bày yên tĩnh hơn buổi chiều ("much quieter than in the afternoon").',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu so sánh hơn hoặc so sánh nhất nói về giá vé hoặc chất lượng một buổi biểu diễn / triển lãm.',
      contextEn: 'Weekend plan: recommend a show or museum visit to a friend.',
      requiredKeywords: ['ticket', 'performance'],
      sampleAnswerEn: 'The Friday ticket is cheaper, and the live performance is better than a movie.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'respond',
      instructionVi:
        'Trả lời ngắn trong 1–2 câu có dùng so sánh hơn: Bạn thích xem phim ở rạp hay xem ở nhà hơn?',
      targetText: 'Do you prefer watching a movie at a theater or at home? Why?',
      sampleResponseEn:
        'I prefer watching at a theater because the screen is bigger and the sound is clearer.',
      pronunciationFocusVi: 'Nhấn âm đầu "THEE-uh-ter" và bật rõ âm /r/ ở cuối "bigger", "clearer".',
      toeicTag: 'TOEIC Speaking Q5–7',
    },
  },
  {
    id: 's1-10',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 10,
    kind: 'lesson',
    unitLabel: 'Unit 10',
    titleVi: 'Liên từ cơ bản & Phòng khám, bệnh viện, hiệu thuốc',
    subtitleVi: 'Ghép 2 mệnh đề nguyên nhân – kết quả, tương phản và thời gian khi đi khám bệnh',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Conjunctions (and / but / because / although / when)',
    vocabTopicEn: "Doctor's Office / Hospitals / Pharmacy",
    vocab: [
      {
        frontEn: 'appointment',
        backVi: 'lịch hẹn khám / cuộc hẹn',
        phonetic: '/əˈpɔɪnt.mənt/',
        stressGuide: 'uh-POYNT-munt',
        pronunciationTipVi: 'Nhấn âm hai "POYNT", đọc tròn nguyên âm đôi /ɔɪ/ ("oi") và nhẹ âm cuối "munt".',
        exampleEn: 'I booked a morning appointment with Dr. Minh.',
        exampleVi: 'Tôi đã đặt lịch hẹn khám buổi sáng với bác sĩ Minh.',
        cefrLevel: 'A1',
        topic: "Doctor's Office / Hospitals / Pharmacy",
        tags: ['TOEIC 600', 'Unit 10', 'Health'],
      },
      {
        frontEn: 'symptom',
        backVi: 'triệu chứng bệnh',
        phonetic: '/ˈsɪmp.təm/',
        stressGuide: 'SIMP-tum',
        pronunciationTipVi: 'Nhấn âm đầu "SIMP", khép môi nhẹ ở âm /m/ và kết thúc gọn "tum".',
        exampleEn: 'Please tell the nurse if your symptoms get worse.',
        exampleVi: 'Hãy báo với y tá nếu các triệu chứng của bạn nặng hơn nhé.',
        cefrLevel: 'A1',
        topic: "Doctor's Office / Hospitals / Pharmacy",
        tags: ['TOEIC 600', 'Unit 10', 'Health'],
      },
      {
        frontEn: 'prescription',
        backVi: 'đơn thuốc của bác sĩ',
        phonetic: '/prɪˈskrɪp.ʃən/',
        stressGuide: 'pri-SKRIP-shun',
        pronunciationTipVi: 'Nhấn mạnh âm giữa "SKRIP", đọc liền cụm /skr/ rồi chu môi nhẹ âm "shun".',
        exampleEn: 'Take this prescription to the pharmacy on the first floor.',
        exampleVi: 'Hãy mang đơn thuốc này xuống hiệu thuốc ở tầng một.',
        cefrLevel: 'A1',
        topic: "Doctor's Office / Hospitals / Pharmacy",
        tags: ['TOEIC 600', 'Unit 10', 'Health'],
      },
      {
        frontEn: 'pharmacist',
        backVi: 'dược sĩ',
        phonetic: '/ˈfɑːr.mə.sɪst/',
        stressGuide: 'FAR-muh-sist',
        pronunciationTipVi: 'Cụm "ph" đọc là /f/ ("FAR"), nhấn âm đầu và bật rõ đuôi /st/.',
        exampleEn: 'The pharmacist explained when to take each tablet.',
        exampleVi: 'Dược sĩ đã giải thích thời điểm uống từng viên thuốc.',
        cefrLevel: 'A1',
        topic: "Doctor's Office / Hospitals / Pharmacy",
        tags: ['TOEIC 600', 'Unit 10', 'Health'],
      },
      {
        frontEn: 'recover',
        backVi: 'hồi phục / bình phục',
        phonetic: '/rɪˈkʌv.ər/',
        stressGuide: 'ri-KUV-er',
        pronunciationTipVi: 'Nhấn âm hai "KUV", chạm nhẹ răng trên môi dưới cho âm /v/.',
        exampleEn: 'Drink plenty of water so you can recover quickly.',
        exampleVi: 'Uống nhiều nước để bạn có thể hồi phục nhanh nhé.',
        cefrLevel: 'A1',
        topic: "Doctor's Office / Hospitals / Pharmacy",
        tags: ['TOEIC 600', 'Unit 10', 'Health'],
      },
    ],
    grammar: {
      titleVi: 'Liên từ ghép câu (because / although / when / but)',
      summaryVi:
        'Liên từ nối hai mệnh đề hoàn chỉnh (có chủ ngữ + động từ): because (vì), although (mặc dù), when / until (khi / cho đến khi), and / but / so (và / nhưng / nên).',
      vietEnglishTrapVi:
        'Bẫy kinh điển của người Việt: hay viết "Although he was tired, BUT he came to work" hoặc "Because she had a fever, SO she stayed home". Tiếng Anh cực kỵ ghép đôi kiểu này — chỉ giữ ĐÚNG 1 liên từ: "Although he was tired, he came to work."',
      confusedWords: [
        {
          pair: 'because / because of',
          explanationVi:
            'because đi với cả mệnh đề: She missed the performance because she had a fever. Còn because of đi với danh từ/cụm danh từ: She missed the performance because of a fever.',
        },
        {
          pair: 'during / while',
          explanationVi:
            'during đi với danh từ ("trong suốt"): Wait quietly during the exam. Còn while đi với mệnh đề (chủ ngữ + động từ): Read this leaflet while you wait.',
        },
      ],
      patterns: [
        {
          templateEn: '[Mệnh đề kết quả] + because + [mệnh đề nguyên nhân]',
          meaningVi: 'Giải thích lý do của một việc',
          exampleEn: 'Hoa missed the concert performance because she had a sore throat.',
          exampleVi: 'Hoa lỡ buổi hòa nhạc vì cô ấy bị đau họng.',
        },
        {
          templateEn: 'Although + [mệnh đề 1], [mệnh đề 2] (KHÔNG thêm "but")',
          meaningVi: 'Diễn tả hai vế tương phản trong một câu chuẩn mực',
          exampleEn: 'Although the pharmacy was crowded, the pharmacist helped me quickly.',
          exampleVi: 'Mặc dù hiệu thuốc đông khách, dược sĩ vẫn hỗ trợ tôi rất nhanh.',
        },
      ],
    },
    listening: [
      {
        id: 's1-10-l1',
        promptEn: 'Why did Quang leave the office early today?',
        options: [
          'Because he has a doctor’s appointment at three.',
          'At the hospital near his house.',
          'Yes, he recovered last week.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Why did Quang leave the office early today? — A: Because he has a doctor’s appointment at three.',
        explanationVi:
          'Câu hỏi "Why..." hỏi lý do, nên câu đáp bắt đầu bằng "Because he has a doctor’s appointment..." trả lời trúng đích.',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-10-l2',
        promptEn: 'When should I take the medicine from this prescription?',
        options: [
          'Right after breakfast and dinner.',
          'The pharmacist works until eight.',
          'No, the ticket was refunded.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: When should I take the medicine from this prescription? — A: Right after breakfast and dinner.',
        explanationVi:
          'Câu hỏi "When should I take..." hỏi thời điểm uống thuốc, khớp chính xác với "Right after breakfast and dinner".',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-10-r1',
        questionEn: '_____ the waiting room was busy, Dr. Lin saw every patient on schedule.',
        options: ['Because', 'Although', 'But'],
        correctIndex: 1,
        explanationVi:
          'Hai vế có nghĩa tương phản ("phòng chờ đông" ↔ "bác sĩ vẫn khám đúng lịch") và không có "but" ở giữa → chọn "Although".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-10-r2',
        passageEn:
          'Sunrise Pharmacy — Patient Note\nPlease take one pill after meals until your symptoms disappear. Do not drive when you feel sleepy. If you do not recover after three days, call your doctor for a new appointment.',
        questionEn: 'When should the patient call the doctor?',
        options: [
          'Before taking the first pill.',
          'If they still do not recover after three days.',
          'Whenever they finish eating breakfast.',
        ],
        correctIndex: 1,
        explanationVi:
          'Câu cuối hướng dẫn rõ "If you do not recover after three days, call your doctor for a new appointment."',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu ghép có dùng "because", "although" hoặc "when" nói về lịch hẹn khám hoặc việc lấy đơn thuốc.',
      contextEn: 'Message to your team lead: explain why you are stepping out to see a doctor.',
      requiredKeywords: ['appointment', 'prescription'],
      sampleAnswerEn: 'I have a morning appointment because I need a new prescription from my doctor.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi: 'Đọc to lời dặn của dược sĩ, ngắt nhịp nhẹ sau dấu phẩy.',
      targetText: 'Although your symptoms are mild, you should rest well until you recover.',
      pronunciationFocusVi: 'Nhấn rõ "SIMP-tumz" và "ri-KUV-er", nhớ giữ âm /ð/ rung nhẹ ở "although".',
      toeicTag: 'TOEIC Speaking Q1–2',
    },
  },
  {
    id: 's1-11',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 11,
    kind: 'lesson',
    unitLabel: 'Unit 11',
    titleVi: 'Bổ ngữ & Phân từ -ing / -ed · Nha khoa & Bảo hiểm y tế',
    subtitleVi: 'Dùng đúng tính từ đuôi -ing và -ed khi trao đổi về khám định kỳ và hồ sơ bảo hiểm',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Modifiers & Participles (-ing vs -ed)',
    vocabTopicEn: "Dentist's Office / Health Insurance",
    vocab: [
      {
        frontEn: 'checkup',
        backVi: 'buổi kiểm tra sức khỏe / khám định kỳ',
        phonetic: '/ˈtʃek.ʌp/',
        stressGuide: 'CHEK-up',
        pronunciationTipVi: 'Nhấn âm đầu "CHEK", nối mượt /k/ sang "up" nghe gọn như "ché-kắp".',
        exampleEn: 'I schedule a dental checkup every six months.',
        exampleVi: 'Tôi đặt lịch khám răng định kỳ sáu tháng một lần.',
        cefrLevel: 'A1',
        topic: "Dentist's Office / Health Insurance",
        tags: ['TOEIC 600', 'Unit 11', 'Health'],
      },
      {
        frontEn: 'coverage',
        backVi: 'phạm vi bảo hiểm chi trả',
        phonetic: '/ˈkʌv.ər.ɪdʒ/',
        stressGuide: 'KUV-er-ij',
        pronunciationTipVi: 'Nhấn âm đầu "KUV" (cùng gốc với "recover" ở Unit 10), kết thúc gọn bằng "ij".',
        exampleEn: 'Our company plan includes basic dental coverage.',
        exampleVi: 'Gói bảo hiểm công ty chúng tôi có bao gồm chi trả nha khoa cơ bản.',
        cefrLevel: 'A1',
        topic: "Dentist's Office / Health Insurance",
        tags: ['TOEIC 600', 'Unit 11', 'Health'],
      },
      {
        frontEn: 'claim',
        backVi: 'hồ sơ yêu cầu bồi thường bảo hiểm',
        phonetic: '/kleɪm/',
        stressGuide: 'KLAYM',
        pronunciationTipVi: 'Đọc liền cụm /kl/, kéo nhẹ nguyên âm /eɪ/ rồi khép môi lại ở âm /m/.',
        exampleEn: 'Submit your insurance claim along with the clinic receipt.',
        exampleVi: 'Hãy nộp hồ sơ yêu cầu chi trả bảo hiểm cùng hóa đơn phòng khám.',
        cefrLevel: 'A1',
        topic: "Dentist's Office / Health Insurance",
        tags: ['TOEIC 600', 'Unit 11', 'Health'],
      },
      {
        frontEn: 'clinic',
        backVi: 'phòng khám chuyên khoa',
        phonetic: '/ˈklɪn.ɪk/',
        stressGuide: 'KLIN-ik',
        pronunciationTipVi: 'Nhấn âm đầu "KLIN", bật gọn âm /k/ ở cuối.',
        exampleEn: 'The dental clinic sent a helpful reminder yesterday.',
        exampleVi: 'Phòng khám nha khoa đã gửi tin nhắn nhắc lịch rất chu đáo hôm qua.',
        cefrLevel: 'A1',
        topic: "Dentist's Office / Health Insurance",
        tags: ['TOEIC 600', 'Unit 11', 'Health'],
      },
      {
        frontEn: 'policy',
        backVi: 'hợp đồng / chính sách bảo hiểm',
        phonetic: '/ˈpɑː.lə.si/',
        stressGuide: 'PAH-luh-see',
        pronunciationTipVi: 'Nhấn âm đầu "PAH" (tránh nhầm sang "police" nhấn âm hai "puh-LEES").',
        exampleEn: 'Please read the updated health policy before signing.',
        exampleVi: 'Vui lòng đọc kỹ chính sách bảo hiểm mới cập nhật trước khi ký.',
        cefrLevel: 'A1',
        topic: "Dentist's Office / Health Insurance",
        tags: ['TOEIC 600', 'Unit 11', 'Health'],
      },
    ],
    grammar: {
      titleVi: 'Phân từ làm tính từ (-ing vs -ed) & Bổ ngữ',
      summaryVi:
        'Tính từ đuôi -ing mô tả BẢN CHẤT của sự vật/sự việc gây ra cảm giác (a confusing policy, a relaxing clinic). Tính từ đuôi -ed mô tả CẢM XÚC của người trải nghiệm hoặc trạng thái đã hoàn thành (a satisfied patient, a signed claim).',
      vietEnglishTrapVi:
        'Rất dễ nói nhầm "I am boring" (nghe thành "Tôi là người tẻ nhạt") thay vì "I am bored" ("Tôi thấy chán"). Cứ nhớ mẹo: vật/tình huống gây cảm giác → -ing; cảm xúc của người → -ed ("The form is confusing, so I feel confused").',
      confusedWords: [
        {
          pair: 'boring / bored',
          explanationVi:
            'boring mô tả thứ gây chán: Waiting in line is boring. Còn bored mô tả người cảm thấy chán: The patients looked bored.',
        },
        {
          pair: 'tiring / tired',
          explanationVi:
            'tiring là "gây mệt mỏi": Filling out ten forms is tiring. Còn tired là "cảm thấy mệt": She felt tired after the long appointment.',
        },
      ],
      patterns: [
        {
          templateEn: '[Sự vật / Hồ sơ] + is + [V-ing: confusing / helpful / exciting]',
          meaningVi: 'Đánh giá đặc điểm của một tài liệu, dịch vụ hay trải nghiệm',
          exampleEn: 'The new insurance policy is surprising because it covers dental checkups.',
          exampleVi: 'Chính sách bảo hiểm mới thật bất ngờ vì có chi trả khám răng định kỳ.',
        },
        {
          templateEn: '[Người] + feel / be + [V-ed: satisfied / pleased / confused]',
          meaningVi: 'Nói về cảm nhận của khách hàng hoặc bản thân',
          exampleEn: 'Patients are very satisfied with the service at Bright Clinic.',
          exampleVi: 'Bệnh nhân rất hài lòng với dịch vụ tại phòng khám Bright.',
        },
      ],
    },
    listening: [
      {
        id: 's1-11-l1',
        promptEn: 'Was the insurance claim form easy to complete?',
        options: [
          'At first it looked confusing, but HR helped me finish it.',
          'My checkup is next Tuesday.',
          'The dentist is on vacation.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Was the insurance claim form easy to complete? — A: At first it looked confusing, but HR helped me finish it.',
        explanationVi:
          'Câu hỏi hỏi mẫu đơn bảo hiểm có dễ điền không; đáp án dùng chính xác tính từ -ing "confusing" để mô tả mẫu đơn ("rối rắm").',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-11-l2',
        promptEn: 'Does our health policy cover regular dental checkups?',
        options: [
          'Yes, it covers two visits per year.',
          'Please bring your prescription.',
          'The clinic closes at six.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Does our health policy cover regular dental checkups? — A: Yes, it covers two visits per year.',
        explanationVi:
          'Câu hỏi Yes/No về quyền lợi bảo hiểm được trả lời rõ ràng "Yes, it covers two visits per year".',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-11-r1',
        questionEn: 'Most employees were _____ with the faster online claim process.',
        options: ['satisfying', 'satisfied', 'satisfy'],
        correctIndex: 1,
        explanationVi:
          'Chủ ngữ là người ("Most employees") nói về cảm nhận hài lòng của họ → dùng phân từ đuôi -ed "satisfied".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-11-r2',
        passageEn:
          'HR Benefits Update\nStarting next month, our updated health policy offers wider dental coverage. To file a claim after your checkup, upload your signed receipt from the clinic within 15 days. Contact HR if any step seems confusing.',
        questionEn: 'What must employees upload to submit a dental claim?',
        options: [
          'A copy of their appointment reminder.',
          'A signed receipt from the clinic.',
          'A list of covered pharmacies.',
        ],
        correctIndex: 1,
        explanationVi:
          'Thông báo yêu cầu rõ "upload your signed receipt from the clinic within 15 days" — cũng là ví dụ dùng phân từ "signed" bổ nghĩa cho danh từ "receipt".',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu có dùng tính từ đuôi -ing hoặc -ed (như satisfied, confusing, helpful) nói về buổi khám hoặc chính sách bảo hiểm.',
      contextEn: 'Feedback note: share your experience with a clinic or insurance claim.',
      requiredKeywords: ['clinic', 'checkup'],
      sampleAnswerEn: 'I was very satisfied with my quick dental checkup at the new clinic.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'respond',
      instructionVi:
        'Trả lời ngắn trong 1–2 câu: Bạn thấy thủ tục khám sức khỏe hay làm hồ sơ bảo hiểm có dễ hiểu không?',
      targetText: 'How do you feel about filling out health insurance forms?',
      sampleResponseEn:
        'Some policy rules look confusing at first, so I am always pleased when staff explain them clearly.',
      pronunciationFocusVi: 'Phân biệt rõ "PAH-luh-see" (chính sách) và bật nhẹ đuôi /d/ ở "pleased", "satisfied".',
      toeicTag: 'TOEIC Speaking Q5–7',
    },
  },
  {
    id: 's1-12',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 12,
    kind: 'lesson',
    unitLabel: 'Unit 12',
    titleVi: 'Phủ định & Phủ định ẩn · Nghề bếp & Ôn tổng Chặng 1',
    subtitleVi: 'Diễn đạt câu phủ định chuẩn xác với never, hardly, neither và tổng ôn Chặng 1',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Negation & Hidden Negatives (never / hardly / neither)',
    vocabTopicEn: 'Cooking as a Career / Stage 1 Review',
    vocab: [
      {
        frontEn: 'ingredient',
        backVi: 'nguyên liệu nấu ăn',
        phonetic: '/ɪnˈɡriː.di.ənt/',
        stressGuide: 'in-GREE-dee-unt',
        pronunciationTipVi: 'Nhấn mạnh âm hai "GREE", đọc liền /gr/ và bật nhẹ âm /t/ ở cuối.',
        exampleEn: 'Good chefs never use old ingredients in their kitchen.',
        exampleVi: 'Đầu bếp giỏi không bao giờ dùng nguyên liệu cũ trong bếp của mình.',
        cefrLevel: 'A1',
        topic: 'Cooking as a Career',
        tags: ['TOEIC 600', 'Unit 12', 'Dining Out'],
      },
      {
        frontEn: 'recipe',
        backVi: 'công thức nấu ăn',
        phonetic: '/ˈres.ə.pi/',
        stressGuide: 'RES-uh-pee',
        pronunciationTipVi: 'Chữ "e" cuối đọc rõ là "pee" (3 âm tiết: RES-uh-pee), đừng nhầm với "receipt" (hóa đơn)!',
        exampleEn: 'She wrote down the soup recipe so no one would forget a step.',
        exampleVi: 'Cô ấy ghi lại công thức nấu súp để không ai quên bước nào.',
        cefrLevel: 'A1',
        topic: 'Cooking as a Career',
        tags: ['TOEIC 600', 'Unit 12', 'Dining Out'],
      },
      {
        frontEn: 'chef',
        backVi: 'đầu bếp trưởng / đầu bếp',
        phonetic: '/ʃef/',
        stressGuide: 'SHEF',
        pronunciationTipVi: 'Chữ "ch" ở đây đọc mềm là /ʃ/ ("sh" — như "shef"), không đọc cứng thành "chép".',
        exampleEn: 'The head chef checks every dish before it leaves the kitchen.',
        exampleVi: 'Bếp trưởng kiểm tra từng món trước khi mang ra khỏi bếp.',
        cefrLevel: 'A1',
        topic: 'Cooking as a Career',
        tags: ['TOEIC 600', 'Unit 12', 'Dining Out'],
      },
      {
        frontEn: 'flavor',
        backVi: 'hương vị',
        phonetic: '/ˈfleɪ.vər/',
        stressGuide: 'FLAY-ver',
        pronunciationTipVi: 'Nhấn âm đầu "FLAY", chạm nhẹ môi răng ở âm /v/ ("ver").',
        exampleEn: 'Fresh herbs add natural flavor without too much salt.',
        exampleVi: 'Rau thơm tươi tạo hương vị tự nhiên mà không cần quá nhiều muối.',
        cefrLevel: 'A1',
        topic: 'Cooking as a Career',
        tags: ['TOEIC 600', 'Unit 12', 'Dining Out'],
      },
      {
        frontEn: 'hygiene',
        backVi: 'vệ sinh (an toàn thực phẩm)',
        phonetic: '/ˈhaɪ.dʒiːn/',
        stressGuide: 'HY-jeen',
        pronunciationTipVi: 'Nhấn âm đầu "HY" (/haɪ/), âm hai đọc mềm "jeen" giống tên vải quần "jean".',
        exampleEn: 'Kitchen hygiene is just as important as great taste.',
        exampleVi: 'Vệ sinh nhà bếp cũng quan trọng không kém hương vị ngon.',
        cefrLevel: 'A1',
        topic: 'Cooking as a Career',
        tags: ['TOEIC 600', 'Unit 12', 'Dining Out'],
      },
    ],
    grammar: {
      titleVi: 'Câu phủ định & Từ phủ định ẩn (hardly / never / neither)',
      summaryVi:
        'Trong tiếng Anh chuẩn, mỗi mệnh đề chỉ dùng MỘT yếu tố phủ định. Các từ như never (không bao giờ), hardly (hầu như không), no (không có), neither ... nor (không cái này cũng không cái kia) tự thân đã mang nghĩa phủ định nên đi với động từ dạng khẳng định.',
      vietEnglishTrapVi:
        'Người học hay mắc lỗi phủ định kép như "I don’t have no time" hoặc "The kitchen doesn’t hardly close early". Hãy bỏ "don’t / doesn’t" khi đã có từ phủ định ẩn: "I have no time" (hoặc "I don’t have any time") và "The kitchen hardly ever closes early."',
      confusedWords: [
        {
          pair: 'hear / listen',
          explanationVi:
            'hear là âm thanh tự lọt vào tai (I heard the timer ring). Còn listen là chủ động lắng nghe và luôn có "to" trước tân ngữ (Listen to the head chef carefully).',
        },
        {
          pair: 'look / seem',
          explanationVi:
            'look dựa trên điều mắt thấy (This dish looks fresh). Còn seem là cảm nhận chung/ấn tượng tổng thể (The schedule seems tight today).',
        },
        {
          pair: 'either / too',
          explanationVi:
            'Cả hai đều nghĩa là "cũng vậy", nhưng too dùng cuối câu KHẲNG ĐỊNH (I like spicy food, too), còn either dùng cuối câu PHỦ ĐỊNH (I do not eat meat, either).',
        },
      ],
      patterns: [
        {
          templateEn: '[Chủ ngữ] + hardly / never + [V khẳng định]',
          meaningVi: 'Diễn tả việc hầu như không hoặc không bao giờ xảy ra',
          exampleEn: 'Our head chef hardly ever misses a morning inspection.',
          exampleVi: 'Bếp trưởng của chúng tôi hầu như không bao giờ bỏ lỡ buổi kiểm tra sáng.',
        },
        {
          templateEn: 'Neither [A] nor [B] + [động từ khẳng định]',
          meaningVi: 'Không [A] mà cũng không [B]',
          exampleEn: 'Neither the chef nor the server forgot the lunch order.',
          exampleVi: 'Cả đầu bếp lẫn nhân viên phục vụ đều không quên đơn bữa trưa.',
        },
      ],
    },
    listening: [
      {
        id: 's1-12-l1',
        promptEn: 'Does the restaurant kitchen ever skip its evening hygiene check?',
        options: [
          'No, the chef never skips it, even on busy nights.',
          'The recipe is on the shelf.',
          'Yes, I ordered coffee too.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Does the restaurant kitchen ever skip its evening hygiene check? — A: No, the chef never skips it, even on busy nights.',
        explanationVi:
          'Câu hỏi có "ever" ("có bao giờ bỏ qua không?") được trả lời tự nhiên bằng từ phủ định "never skips it" (chú ý không dùng "doesn’t never").',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-12-l2',
        promptEn: 'I do not like overly salty soup.',
        options: [
          'I do not like it either — fresh herbs give better flavor.',
          'Yes, the clinic opens at eight.',
          'At table number five.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Statement: I do not like overly salty soup. — Response: I do not like it either — fresh herbs give better flavor.',
        explanationVi:
          'Câu nói ở dạng phủ định ("do not like"), nên khi đồng tình người đáp dùng "either" ở cuối câu ("I do not like it either").',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-12-r1',
        questionEn: 'Because the delivery arrived late, the kitchen staff _____ had time to prep lunch.',
        options: ['hardly', 'not hardly', 'did not hardly'],
        correctIndex: 0,
        explanationVi:
          '"hardly" tự nó đã mang nghĩa phủ định ("hầu như không"), nên không đi chung với "not" hay "did not" → chọn "hardly".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-12-r2',
        passageEn:
          'Bistro Kitchen Standards\n1. Never store raw meat beside washed vegetables.\n2. Follow the posted recipe so every dish keeps the same flavor.\n3. Neither new interns nor senior staff may enter the kitchen without a clean apron.',
        questionEn: 'Who must wear a clean apron before entering the kitchen?',
        options: [
          'Only new interns.',
          'Only the head chef.',
          'Both interns and senior staff.',
        ],
        correctIndex: 2,
        explanationVi:
          'Mục 3 dùng cấu trúc "Neither new interns nor senior staff may enter ... without a clean apron" — nghĩa là cả thực tập sinh lẫn nhân viên lâu năm đều không được vào nếu thiếu tạp dề sạch.',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu phủ định dùng "never", "hardly" hoặc "not ... either" nói về nguyên liệu hoặc công thức nấu ăn.',
      contextEn: 'Kitchen handbook: write one clear rule for restaurant cooks.',
      requiredKeywords: ['ingredient', 'recipe'],
      sampleAnswerEn: 'Our chef never changes a key ingredient in the signature soup recipe.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi: 'Đọc to nguyên tắc nhà bếp dưới đây, chú ý phân biệt rõ âm /ʃ/ của "chef" và 3 âm tiết của "recipe".',
      targetText: 'A careful chef never ignores kitchen hygiene and hardly ever forgets a recipe.',
      pronunciationFocusVi: 'Đọc mềm "SHEF", rõ 3 âm tiết "RES-uh-pee" và nhấn "HY-jeen".',
      toeicTag: 'TOEIC Speaking Q1–2',
    },
  },
];
