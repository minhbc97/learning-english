import { APP_DEFAULTS } from '@/config/constants';
import type { StandardLesson } from '@/content/schema';

export const STAGE_1_LESSONS_01_04: StandardLesson[] = [
  {
    id: 's1-01',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 1,
    kind: 'lesson',
    unitLabel: 'Unit 1',
    titleVi: 'Thì hiện tại & Đặt bữa trưa công sở',
    subtitleVi: 'Nói về thói quen hằng ngày và việc đang diễn ra khi đi ăn trưa cùng đồng nghiệp',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Present Tense (Simple & Continuous)',
    vocabTopicEn: 'Eating Out / Ordering Lunch',
    vocab: [
      {
        frontEn: 'menu',
        backVi: 'thực đơn',
        phonetic: '/ˈmen.juː/',
        stressGuide: 'MEN-yoo',
        pronunciationTipVi: 'Nhấn âm đầu "MEN", âm sau đọc gọn "yoo", tránh đọc thành "mê-nu" ngang.',
        exampleEn: 'The lunch menu changes every Monday.',
        exampleVi: 'Thực đơn bữa trưa thay đổi vào mỗi thứ Hai.',
        cefrLevel: 'A1',
        topic: 'Eating Out / Ordering Lunch',
        tags: ['TOEIC 600', 'Unit 1', 'Dining Out'],
      },
      {
        frontEn: 'order',
        backVi: 'gọi món / đơn đặt hàng',
        phonetic: '/ˈɔːr.dər/',
        stressGuide: 'OR-der',
        pronunciationTipVi: 'Uốn nhẹ lưỡi ở âm /r/ cuối mỗi âm tiết, nhấn mạnh âm đầu "OR".',
        exampleEn: 'We usually order coffee from the shop downstairs.',
        exampleVi: 'Chúng tôi thường gọi cà phê từ quán ở tầng dưới.',
        cefrLevel: 'A1',
        topic: 'Eating Out / Ordering Lunch',
        tags: ['TOEIC 600', 'Unit 1', 'Dining Out'],
      },
      {
        frontEn: 'receipt',
        backVi: 'hóa đơn thanh toán',
        phonetic: '/rɪˈsiːt/',
        stressGuide: 'ri-SEET',
        pronunciationTipVi: 'Chữ "p" bị câm hoàn toàn, đừng đọc là "ri-xíp"; nhớ bật nhẹ âm /t/ ở cuối.',
        exampleEn: 'Please keep the receipt for the office expense report.',
        exampleVi: 'Vui lòng giữ lại hóa đơn để làm báo cáo chi phí văn phòng nhé.',
        cefrLevel: 'A1',
        topic: 'Eating Out / Ordering Lunch',
        tags: ['TOEIC 600', 'Unit 1', 'Dining Out'],
      },
      {
        frontEn: 'deliver',
        backVi: 'giao hàng / mang đến tận nơi',
        phonetic: '/dɪˈlɪv.ər/',
        stressGuide: 'di-LIV-er',
        pronunciationTipVi: 'Nhấn rõ vào âm giữa "LIV", chạm nhẹ răng trên vào môi dưới khi phát âm /v/.',
        exampleEn: 'This kitchen delivers hot meals to our building.',
        exampleVi: 'Bếp này giao cơm nóng tận tòa nhà của chúng tôi.',
        cefrLevel: 'A1',
        topic: 'Eating Out / Ordering Lunch',
        tags: ['TOEIC 600', 'Unit 1', 'Dining Out'],
      },
      {
        frontEn: 'crowded',
        backVi: 'đông đúc',
        phonetic: '/ˈkraʊ.dɪd/',
        stressGuide: 'KROW-did',
        pronunciationTipVi: 'Mở khẩu hình rõ âm /aʊ/ ("krao") rồi hạ giọng nhẹ ở âm cuối "did".',
        exampleEn: 'The food court is always crowded at noon.',
        exampleVi: 'Khu ẩm thực lúc nào cũng đông nghẹt vào buổi trưa.',
        cefrLevel: 'A1',
        topic: 'Eating Out / Ordering Lunch',
        tags: ['TOEIC 600', 'Unit 1', 'Dining Out'],
      },
    ],
    grammar: {
      titleVi: 'Thì hiện tại đơn & Hiện tại tiếp diễn',
      summaryVi:
        'Dùng hiện tại đơn (V / V-s) cho thói quen, lịch cố định; dùng hiện tại tiếp diễn (am/is/are + V-ing) cho việc đang xảy ra ngay lúc nói.',
      vietEnglishTrapVi:
        'Người Việt hay nói "Quán đông lắm" rồi dịch thẳng thành "The cafe crowded" mà quên động từ nối to-be. Trước tính từ luôn cần am / is / are: "The cafe is crowded."',
      confusedWords: [
        {
          pair: 'affect / effect',
          explanationVi:
            'affect là động từ ("ảnh hưởng đến"): Rain affects delivery time. Còn effect là danh từ ("tác động"): The discount has a great effect.',
        },
        {
          pair: 'other / another',
          explanationVi:
            'another đi với danh từ số ít ("một cái khác"): another cup of tea. Còn other đi với danh từ số nhiều: other dishes.',
        },
      ],
      patterns: [
        {
          templateEn: '[Chủ ngữ] + usually + [V / V-s] + [thời gian]',
          meaningVi: 'Diễn tả thói quen lặp lại đều đặn',
          exampleEn: 'Minh usually orders noodles at 12:00.',
          exampleVi: 'Minh thường gọi mì vào lúc 12 giờ.',
        },
        {
          templateEn: '[Chủ ngữ] + am / is / are + [V-ing] + right now',
          meaningVi: 'Diễn tả hành động đang diễn ra ngay lúc này',
          exampleEn: 'The staff are checking the lunch order right now.',
          exampleVi: 'Nhân viên đang kiểm tra đơn bữa trưa ngay lúc này.',
        },
      ],
    },
    listening: [
      {
        id: 's1-01-l1',
        promptEn: 'Where does your team usually have lunch?',
        options: [
          'At the noodle shop across the street.',
          'Yes, I ordered it yesterday.',
          'About twenty minutes ago.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Where does your team usually have lunch? — A: At the noodle shop across the street.',
        explanationVi:
          'Câu hỏi bắt đầu bằng "Where" (ở đâu) và dùng hiện tại đơn hỏi thói quen, nên đáp án chỉ địa điểm "At the noodle shop across the street" là khớp nhất.',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-01-l2',
        promptEn: 'Listen to the photo description: What is the woman doing at the counter?',
        options: [
          'She is handing a receipt to a customer.',
          'She is closing the restaurant door.',
          'She is driving a delivery truck.',
        ],
        correctIndex: 0,
        transcriptEn: 'She is handing a receipt to a customer at the front counter.',
        explanationVi:
          'Nghe cụm "at the counter" (ở quầy) và thì hiện tại tiếp diễn "is handing a receipt" — đây là mẫu tả hành động đang diễn ra quen thuộc ở TOEIC Part 1.',
        toeicTag: 'TOEIC Listening Part 1',
      },
    ],
    reading: [
      {
        id: 's1-01-r1',
        questionEn: 'Our neighborhood bakery _____ fresh bread every morning at six.',
        options: ['deliver', 'delivers', 'delivering'],
        correctIndex: 1,
        explanationVi:
          'Chủ ngữ "Our neighborhood bakery" là số ít và có dấu hiệu thói quen "every morning", nên động từ thêm -s thành "delivers".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-01-r2',
        passageEn:
          'From: Lan (Admin)\nTo: All Staff\nWe are ordering lunch from Green Bowl Cafe today. Please check the menu and send me your dish before 10:30 A.M. The shop delivers at 11:45 A.M.',
        questionEn: 'What should staff do before 10:30 A.M.?',
        options: [
          'Pay for the food downstairs.',
          'Tell Lan what they want to eat.',
          'Pick up the meals at Green Bowl Cafe.',
        ],
        correctIndex: 1,
        explanationVi:
          'Trong tin nhắn có câu "send me your dish before 10:30 A.M." — nghĩa là báo món mình chọn cho Lan trước 10:30 sáng.',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu hoàn chỉnh nói rằng nhà hàng đó đang giao đơn bữa trưa hoặc thường giao hàng vào buổi trưa.',
      contextEn: 'Office lunch situation: describe how a nearby shop sends food to your office.',
      requiredKeywords: ['deliver', 'menu'],
      sampleAnswerEn: 'The cafe on our street delivers every dish on the lunch menu.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi: 'Đọc to thông báo ngắn dưới đây với giọng tự nhiên, chú ý âm cuối /t/ và /s/.',
      targetText: 'The lunch room is crowded today, so we are ordering from the new menu.',
      pronunciationFocusVi: 'Nhấn rõ "KROW-did" và "MEN-yoo", không nuốt âm /s/ ở "is" và "orders".',
      toeicTag: 'TOEIC Speaking Q1–2',
    },
  },
  {
    id: 's1-02',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 2,
    kind: 'lesson',
    unitLabel: 'Unit 2',
    titleVi: 'Thì quá khứ đơn & Đặt phòng, đi công tác',
    subtitleVi: 'Kể lại chuyện đã xảy ra trong chuyến đi hoặc khi nhận phòng khách sạn',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Past Tense (Regular & Irregular Verbs)',
    vocabTopicEn: 'General Travel / Hotels',
    vocab: [
      {
        frontEn: 'reservation',
        backVi: 'đặt chỗ trước / đặt phòng',
        phonetic: '/ˌrez.ərˈveɪ.ʃən/',
        stressGuide: 'rez-er-VAY-shun',
        pronunciationTipVi: 'Nhấn mạnh âm thứ 3 "VAY", âm đầu đọc nhẹ "rez" có rung dây thanh ở /z/.',
        exampleEn: 'I made a hotel reservation last Friday.',
        exampleVi: 'Tôi đã đặt phòng khách sạn từ thứ Sáu tuần trước.',
        cefrLevel: 'A1',
        topic: 'General Travel / Hotels',
        tags: ['TOEIC 600', 'Unit 2', 'Travel'],
      },
      {
        frontEn: 'check in',
        backVi: 'làm thủ tục nhận phòng / lên máy bay',
        phonetic: '/tʃek ɪn/',
        stressGuide: 'chek IN',
        pronunciationTipVi: 'Nối mượt âm /k/ sang /ɪ/: đọc liền hơi nghe gần như "che-kin".',
        exampleEn: 'We checked in at the front desk at 8 P.M.',
        exampleVi: 'Chúng tôi làm thủ tục nhận phòng ở quầy lễ tân lúc 8 giờ tối.',
        cefrLevel: 'A1',
        topic: 'General Travel / Hotels',
        tags: ['TOEIC 600', 'Unit 2', 'Travel'],
      },
      {
        frontEn: 'luggage',
        backVi: 'hành lý',
        phonetic: '/ˈlʌɡ.ɪdʒ/',
        stressGuide: 'LUG-ij',
        pronunciationTipVi: 'Không thêm -s vì đây là danh từ không đếm được; kết thúc bằng âm /dʒ/ nhẹ ("ij").',
        exampleEn: 'The hotel porter carried my luggage to room 402.',
        exampleVi: 'Nhân viên hành lý đã mang vali của tôi lên phòng 402.',
        cefrLevel: 'A1',
        topic: 'General Travel / Hotels',
        tags: ['TOEIC 600', 'Unit 2', 'Travel'],
      },
      {
        frontEn: 'delay',
        backVi: 'trì hoãn / sự chậm trễ',
        phonetic: '/dɪˈleɪ/',
        stressGuide: 'di-LAY',
        pronunciationTipVi: 'Nhấn âm hai "LAY", kéo nhẹ nguyên âm đôi /eɪ/ thay vì đọc ngắn "lê".',
        exampleEn: 'Heavy rain delayed our evening flight by one hour.',
        exampleVi: 'Mưa lớn làm chuyến bay tối của chúng tôi bị trễ một tiếng.',
        cefrLevel: 'A1',
        topic: 'General Travel / Hotels',
        tags: ['TOEIC 600', 'Unit 2', 'Travel'],
      },
      {
        frontEn: 'confirm',
        backVi: 'xác nhận',
        phonetic: '/kənˈfɜːrm/',
        stressGuide: 'kun-FURM',
        pronunciationTipVi: 'Nhấn âm hai "FURM", khép hai môi lại ở cuối để ra rõ âm /m/.',
        exampleEn: 'The manager confirmed our room and sent the receipt.',
        exampleVi: 'Quản lý đã xác nhận phòng của chúng tôi và gửi hóa đơn.',
        cefrLevel: 'A1',
        topic: 'General Travel / Hotels',
        tags: ['TOEIC 600', 'Unit 2', 'Travel'],
      },
    ],
    grammar: {
      titleVi: 'Thì quá khứ đơn (Past Simple)',
      summaryVi:
        'Dùng cho sự việc đã xảy ra và chấm dứt ở một mốc thời gian trước đây (yesterday, last week, two days ago). Động từ có quy tắc thêm -ed, động từ bất quy tắc đổi dạng (go → went, keep → kept).',
      vietEnglishTrapVi:
        'Tiếng Việt chỉ cần thêm chữ "đã" rồi giữ nguyên động từ, nên nhiều bạn viết "Yesterday I check in". Trong tiếng Anh bạn phải đổi hẳn động từ thành "checked in", còn câu phủ định/hỏi thì mượn "did" rồi trả động từ về nguyên mẫu: "Did you confirm...?"',
      confusedWords: [
        {
          pair: 'already / yet',
          explanationVi:
            'already dùng trong câu khẳng định ("đã rồi"): I already confirmed the booking. Còn yet đứng cuối câu phủ định hoặc câu hỏi ("chưa"): The taxi has not arrived yet.',
        },
        {
          pair: 'quite / quiet',
          explanationVi:
            'quite (/kwaɪt/ - 1 âm tiết) nghĩa là "khá là": The lobby was quite crowded. Còn quiet (/ˈkwaɪ.ət/ - 2 âm tiết) là "yên tĩnh": Our hotel room was quiet.',
        },
      ],
      patterns: [
        {
          templateEn: '[Chủ ngữ] + [V-ed / V2] + [mốc quá khứ]',
          meaningVi: 'Kể lại việc đã làm xong ở một thời điểm cụ thể',
          exampleEn: 'We checked in late because the lobby was crowded.',
          exampleVi: 'Chúng tôi nhận phòng muộn vì sảnh khách sạn lúc đó khá đông.',
        },
        {
          templateEn: 'Did + [chủ ngữ] + [V nguyên mẫu] + ...?',
          meaningVi: 'Hỏi xác nhận xem ai đó đã làm việc gì chưa',
          exampleEn: 'Did you keep the hotel receipt from your trip?',
          exampleVi: 'Bạn có giữ lại hóa đơn khách sạn từ chuyến đi không?',
        },
      ],
    },
    listening: [
      {
        id: 's1-02-l1',
        promptEn: 'When did Ms. Park check in at the hotel?',
        options: [
          'Around seven o’clock last night.',
          'Yes, she booked a single room.',
          'Near the main train station.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: When did Ms. Park check in at the hotel? — A: Around seven o’clock last night.',
        explanationVi:
          'Câu hỏi "When did..." hỏi thời điểm trong quá khứ, nên câu trả lời "Around seven o’clock last night" (khoảng 7 giờ tối qua) là chính xác.',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-02-l2',
        promptEn: 'Did the travel agent confirm our flight reservation?',
        options: [
          'Yes, she emailed the details this morning.',
          'The luggage is quite heavy.',
          'At gate number four.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Did the travel agent confirm our flight reservation? — A: Yes, she emailed the details this morning.',
        explanationVi:
          'Câu hỏi Yes/No với "Did..." được trả lời trực tiếp bằng "Yes, she emailed..." (động từ chia quá khứ khớp hoàn toàn).',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-02-r1',
        questionEn: 'A sudden storm _____ our morning train by forty minutes yesterday.',
        options: ['delay', 'delayed', 'delaying'],
        correctIndex: 1,
        explanationVi:
          'Cuối câu có mốc thời gian quá khứ "yesterday", nên chọn động từ quá khứ đơn "delayed".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-02-r2',
        passageEn:
          'Subject: Hotel Stay Confirmation\nDear Mr. Tuan,\nThank you for staying at Harbor Inn. You checked out at 9:15 A.M. today, and we attached your payment receipt to this email. Please reply if you left any luggage in the room.',
        questionEn: 'What did Harbor Inn include with the email?',
        options: [
          'A lunch menu for next week.',
          'The payment receipt.',
          'A new flight reservation.',
        ],
        correctIndex: 1,
        explanationVi:
          'Email ghi rõ "we attached your payment receipt to this email" (chúng tôi đã đính kèm hóa đơn thanh toán — ôn lại từ "receipt" của Unit 1).',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu ở thì quá khứ đơn kể rằng bạn đã đặt phòng hoặc xác nhận chỗ ở vào hôm qua.',
      contextEn: 'Business trip recap: tell your coworker that your hotel booking is done.',
      requiredKeywords: ['reservation', 'confirm'],
      sampleAnswerEn: 'I called the hotel yesterday to confirm my room reservation.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'respond',
      instructionVi:
        'Trả lời ngắn trong 1–2 câu ở thì quá khứ: Chuyến đi gần nhất của bạn có bị trễ hay suôn sẻ không?',
      targetText: 'How was your last trip? Did your bus or flight arrive on time?',
      sampleResponseEn:
        'My last trip was great. The flight had a short delay, but I checked in easily.',
      pronunciationFocusVi: 'Bật nhẹ đuôi /t/ ở "checked" và nhấn rõ âm "LAY" trong "delay".',
      toeicTag: 'TOEIC Speaking Q5–7',
    },
  },
  {
    id: 's1-03',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 3,
    kind: 'lesson',
    unitLabel: 'Unit 3',
    titleVi: 'V-ing & to-V khi mua sắm, đặt vật tư',
    subtitleVi: 'Ghép 2 động từ liền nhau tự nhiên khi đặt đồ văn phòng và hỏi giá ưu đãi',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Gerunds (V-ing) & Infinitives (to-V)',
    vocabTopicEn: 'Shopping / Ordering Supplies',
    vocab: [
      {
        frontEn: 'supplies',
        backVi: 'vật tư / đồ dùng văn phòng',
        phonetic: '/səˈplaɪz/',
        stressGuide: 'suh-PLYZ',
        pronunciationTipVi: 'Nhấn âm hai "PLYZ", nhớ xì nhẹ âm /z/ ở cuối vì từ này hay dùng số nhiều.',
        exampleEn: 'We need to order new paper supplies this week.',
        exampleVi: 'Tuần này chúng tôi cần đặt thêm giấy in văn phòng.',
        cefrLevel: 'A1',
        topic: 'Shopping / Ordering Supplies',
        tags: ['TOEIC 600', 'Unit 3', 'Purchasing'],
      },
      {
        frontEn: 'discount',
        backVi: 'giảm giá / mức chiết khấu',
        phonetic: '/ˈdɪs.kaʊnt/',
        stressGuide: 'DIS-kownt',
        pronunciationTipVi: 'Khi là danh từ, nhấn âm đầu "DIS"; nhớ đọc đủ cả âm /s/ ở giữa lẫn /t/ ở cuối.',
        exampleEn: 'The store offers a ten-percent discount for bulk orders.',
        exampleVi: 'Cửa hàng giảm 10% cho các đơn đặt số lượng lớn.',
        cefrLevel: 'A1',
        topic: 'Shopping / Ordering Supplies',
        tags: ['TOEIC 600', 'Unit 3', 'Purchasing'],
      },
      {
        frontEn: 'exchange',
        backVi: 'đổi hàng / trao đổi',
        phonetic: '/ɪksˈtʃeɪndʒ/',
        stressGuide: 'iks-CHAYNJ',
        pronunciationTipVi: 'Nhấn âm hai "CHAYNJ", bật rõ âm /tʃ/ ("ch") sau cụm /ks/.',
        exampleEn: 'I want to exchange this chair for a smaller one.',
        exampleVi: 'Tôi muốn đổi chiếc ghế này sang một chiếc nhỏ hơn.',
        cefrLevel: 'A1',
        topic: 'Shopping / Ordering Supplies',
        tags: ['TOEIC 600', 'Unit 3', 'Purchasing'],
      },
      {
        frontEn: 'budget',
        backVi: 'ngân sách / khoản dự trù',
        phonetic: '/ˈbʌdʒ.ɪt/',
        stressGuide: 'BUJ-it',
        pronunciationTipVi: 'Chữ "d" đi cùng "g" đọc thành âm /dʒ/ ("bớt-jịt"), nhấn âm đầu "BUJ".',
        exampleEn: 'Our team tries to stay within the monthly budget.',
        exampleVi: 'Nhóm chúng tôi cố gắng chi tiêu gọn trong ngân sách hằng tháng.',
        cefrLevel: 'A1',
        topic: 'Shopping / Ordering Supplies',
        tags: ['TOEIC 600', 'Unit 3', 'Purchasing'],
      },
      {
        frontEn: 'in stock',
        backVi: 'còn hàng trong kho',
        phonetic: '/ɪn stɑːk/',
        stressGuide: 'in STOK',
        pronunciationTipVi: 'Mở miệng thoải mái âm /ɑː/ ở "STOK" và bật gọn âm /k/ ở cuối.',
        exampleEn: 'Please confirm that the ink cartridges are still in stock.',
        exampleVi: 'Vui lòng xác nhận xem hộp mực in có còn hàng không nhé.',
        cefrLevel: 'A1',
        topic: 'Shopping / Ordering Supplies',
        tags: ['TOEIC 600', 'Unit 3', 'Purchasing'],
      },
    ],
    grammar: {
      titleVi: 'Khi nào dùng to-V, khi nào dùng V-ing?',
      summaryVi:
        'Khi hai động từ đứng nối tiếp nhau, động từ thứ hai không đứng trơ mà đổi sang to-V (chỉ mục đích, dự định: want, need, plan, decide) hoặc V-ing (chỉ hoạt động, trải nghiệm, và sau mọi giới từ: enjoy, finish, avoid, thank you for).',
      vietEnglishTrapVi:
        'Người Việt dễ quên đổi dạng động từ sau giới từ (sai: "Thank you for confirm" → đúng: "Thank you for confirming") hoặc ghép nhầm "enjoy to shop" thay vì "enjoy shopping".',
      confusedWords: [
        {
          pair: 'borrow / lend',
          explanationVi:
            'borrow là "đi mượn về mình" (borrow from): Can I borrow your pen? Còn lend là "cho người khác mượn" (lend to): I can lend you my charger.',
        },
        {
          pair: 'appointment / promise',
          explanationVi:
            'appointment là "lịch hẹn cụ thể" (với bác sĩ, đối tác): I have a 2 P.M. appointment. Còn promise là "lời hứa": They kept their promise to deliver on time.',
        },
      ],
      patterns: [
        {
          templateEn: '[Chủ ngữ] + want / need / plan + to [V]',
          meaningVi: 'Nói về nhu cầu hoặc dự định sắp làm',
          exampleEn: 'We plan to confirm the supply order before noon.',
          exampleVi: 'Chúng tôi dự định xác nhận đơn đặt vật tư trước buổi trưa.',
        },
        {
          templateEn: '[Chủ ngữ] + avoid / finish / enjoy + [V-ing]',
          meaningVi: 'Nói về việc tránh, hoàn tất hoặc yêu thích hoạt động nào đó',
          exampleEn: 'Please avoid delaying the payment for office supplies.',
          exampleVi: 'Vui lòng tránh trì hoãn việc thanh toán đồ dùng văn phòng.',
        },
      ],
    },
    listening: [
      {
        id: 's1-03-l1',
        promptEn: 'Are the blue notebooks in stock today?',
        options: [
          'Yes, we just received ten boxes this morning.',
          'I finished writing the note.',
          'It is on the second floor.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Are the blue notebooks in stock today? — A: Yes, we just received ten boxes this morning.',
        explanationVi:
          'Câu hỏi kiểm tra tình trạng còn hàng ("in stock"), nên câu trả lời xác nhận "Yes, we just received ten boxes..." là hợp lý nhất.',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-03-l2',
        promptEn: 'Listen to the photo description: What are the two workers doing in the store?',
        options: [
          'They are packing office supplies into a box.',
          'They are painting the store window.',
          'They are reading a restaurant menu.',
        ],
        correctIndex: 0,
        transcriptEn: 'Two store clerks are packing office supplies into a cardboard box.',
        explanationVi:
          'Nghe cụm từ khóa "packing office supplies" (đóng gói vật tư văn phòng) khớp trực tiếp với phương án đầu tiên.',
        toeicTag: 'TOEIC Listening Part 1',
      },
    ],
    reading: [
      {
        id: 's1-03-r1',
        questionEn: 'Our office manager decided _____ printers from a local supplier.',
        options: ['buy', 'to buy', 'buying'],
        correctIndex: 1,
        explanationVi:
          'Động từ "decide" (quyết định) luôn đi kèm "to-V" → "decided to buy".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-03-r2',
        passageEn:
          'Notice to Customers:\nThank you for shopping at QuickOffice. Items on discount are final sale. For regular items, you may exchange them within 14 days by showing your original receipt.',
        questionEn: 'What do customers need to exchange a regular item?',
        options: [
          'A manager signature.',
          'The original receipt.',
          'A store membership card.',
        ],
        correctIndex: 1,
        explanationVi:
          'Câu cuối ghi "by showing your original receipt" (bằng cách xuất trình hóa đơn gốc — cũng ôn lại mẫu giới từ "by + V-ing").',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu dùng "need to" hoặc "plan to" nói rằng nhóm bạn cần đặt vật tư văn phòng trong ngân sách.',
      contextEn: 'Office purchasing: tell your supervisor about buying supplies for next month.',
      requiredKeywords: ['supplies', 'budget'],
      sampleAnswerEn: 'We need to order new office supplies within our monthly budget.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi: 'Đọc to câu đề nghị lịch sự này như khi bạn hỏi nhân viên cửa hàng.',
      targetText: 'I would like to exchange this item if a larger size is in stock.',
      pronunciationFocusVi: 'Nhấn rõ "iks-CHAYNJ" và đọc gọn cụm "in STOK" có bật âm cuối /k/.',
      toeicTag: 'TOEIC Speaking Q1–2',
    },
  },
  {
    id: 's1-04',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-1',
    order: 4,
    kind: 'lesson',
    unitLabel: 'Unit 4',
    titleVi: 'Hòa hợp Chủ ngữ – Động từ & Quy trình công sở',
    subtitleVi: 'Chia động từ chuẩn xác ngay cả khi câu công sở có chủ ngữ dài',
    cefrLevel: 'A1',
    estimatedMinutes: 7,
    grammarFocusEn: 'Subject–Verb Agreement',
    vocabTopicEn: 'Office Procedures / Correspondence',
    vocab: [
      {
        frontEn: 'schedule',
        backVi: 'lịch trình / thời gian biểu',
        phonetic: '/ˈskedʒ.uːl/',
        stressGuide: 'SKEJ-ool',
        pronunciationTipVi: 'Theo giọng Mỹ đọc âm đầu /sk/ ("skej-ool"), nhấn vào âm đầu tiên.',
        exampleEn: 'The meeting schedule is posted beside the elevator.',
        exampleVi: 'Lịch họp được dán ngay bên cạnh thang máy.',
        cefrLevel: 'A1',
        topic: 'Office Procedures / Correspondence',
        tags: ['TOEIC 600', 'Unit 4', 'Office Issues'],
      },
      {
        frontEn: 'memo',
        backVi: 'thông báo nội bộ',
        phonetic: '/ˈmem.oʊ/',
        stressGuide: 'MEM-oh',
        pronunciationTipVi: 'Nhấn âm đầu "MEM", âm sau tròn môi nhẹ thành /oʊ/.',
        exampleEn: 'Every department receives a weekly memo on Monday.',
        exampleVi: 'Mỗi phòng ban nhận một bản thông báo nội bộ vào sáng thứ Hai.',
        cefrLevel: 'A1',
        topic: 'Office Procedures / Correspondence',
        tags: ['TOEIC 600', 'Unit 4', 'Office Issues'],
      },
      {
        frontEn: 'attachment',
        backVi: 'tệp đính kèm',
        phonetic: '/əˈtætʃ.mənt/',
        stressGuide: 'uh-TACH-munt',
        pronunciationTipVi: 'Nhấn mạnh âm giữa "TACH", giữ âm /tʃ/ rõ trước khi sang "munt".',
        exampleEn: 'Please check the budget attachment in my email.',
        exampleVi: 'Vui lòng xem tệp ngân sách đính kèm trong email của tôi nhé.',
        cefrLevel: 'A1',
        topic: 'Office Procedures / Correspondence',
        tags: ['TOEIC 600', 'Unit 4', 'Office Issues'],
      },
      {
        frontEn: 'signature',
        backVi: 'chữ ký',
        phonetic: '/ˈsɪɡ.nə.tʃər/',
        stressGuide: 'SIG-nuh-cher',
        pronunciationTipVi: 'Nhấn âm đầu "SIG" (khác với từ "sign" đọc là "sain"), đuôi đọc nhẹ "cher".',
        exampleEn: 'This form needs the director’s signature before Friday.',
        exampleVi: 'Biểu mẫu này cần chữ ký của giám đốc trước thứ Sáu.',
        cefrLevel: 'A1',
        topic: 'Office Procedures / Correspondence',
        tags: ['TOEIC 600', 'Unit 4', 'Office Issues'],
      },
      {
        frontEn: 'deadline',
        backVi: 'hạn chót',
        phonetic: '/ˈded.laɪn/',
        stressGuide: 'DED-lyn',
        pronunciationTipVi: 'Nhấn âm đầu "DED", âm sau đọc rõ nguyên âm đôi /aɪ/ ("lain"), không đọc "lai" cụt.',
        exampleEn: 'The deadline for the supply request is 5 P.M.',
        exampleVi: 'Hạn chót gửi yêu cầu đặt vật tư là 5 giờ chiều.',
        cefrLevel: 'A1',
        topic: 'Office Procedures / Correspondence',
        tags: ['TOEIC 600', 'Unit 4', 'Office Issues'],
      },
    ],
    grammar: {
      titleVi: 'Hòa hợp Chủ ngữ – Động từ (Subject–Verb Agreement)',
      summaryVi:
        'Chủ ngữ số ít (He, She, The list, Everyone, Each person) đi với động từ số ít (is, has, V-s). Chủ ngữ số nhiều (They, Two memos, Managers) đi với động từ số nhiều (are, have, V nguyên thể).',
      vietEnglishTrapVi:
        'Bẫy kinh điển trong TOEIC: khi thấy cụm "The list of office supplies ____", nhiều bạn nhìn ngay chữ "supplies" số nhiều rồi chọn "are". Thực ra chủ ngữ chính nằm TRƯỚC chữ "of" là "The list" (số ít) → phải chọn "is"!',
      confusedWords: [
        {
          pair: 'although / despite',
          explanationVi:
            'although đi với cả mệnh đề (có chủ ngữ + động từ): Although it rained, we arrived on time. Còn despite chỉ đi với danh từ hoặc V-ing: Despite the rain, we arrived on time.',
        },
        {
          pair: 'beside / besides',
          explanationVi:
            'beside (không s) là "ở bên cạnh": Sit beside me. Còn besides (có s) là "ngoài ra / bên cạnh đó": Besides the memo, she sent a chart.',
        },
      ],
      patterns: [
        {
          templateEn: 'The [danh từ số ít] of [danh từ số nhiều] + is / has / [V-s]',
          meaningVi: 'Chia động từ theo danh từ chính đứng trước "of"',
          exampleEn: 'The list of office supplies is on my desk.',
          exampleVi: 'Danh sách đồ dùng văn phòng đang nằm trên bàn của tôi.',
        },
        {
          templateEn: 'Each / Every + [danh từ số ít] + [V-s / is]',
          meaningVi: 'Mỗi / mọi... luôn chia động từ ở dạng số ít',
          exampleEn: 'Every employee checks the schedule before work.',
          exampleVi: 'Mỗi nhân viên đều xem lịch trình trước khi làm việc.',
        },
      ],
    },
    listening: [
      {
        id: 's1-04-l1',
        promptEn: 'Who needs to sign the new budget form?',
        options: [
          'Ms. Hoa in the accounting office.',
          'Before five o’clock today.',
          'Yes, it is beside the printer.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: Who needs to sign the new budget form? — A: Ms. Hoa in the accounting office.',
        explanationVi:
          'Câu hỏi "Who" hỏi về người ký, nên đáp án nêu rõ tên người "Ms. Hoa in the accounting office" là chính xác.',
        toeicTag: 'TOEIC Listening Part 2',
      },
      {
        id: 's1-04-l2',
        promptEn: 'When is the deadline for the monthly memo?',
        options: [
          'This Thursday at four P.M.',
          'About twelve pages long.',
          'I opened the attachment already.',
        ],
        correctIndex: 0,
        transcriptEn:
          'Q: When is the deadline for the monthly memo? — A: This Thursday at four P.M.',
        explanationVi:
          'Câu hỏi "When is the deadline..." hỏi hạn chót, nên mốc thời gian "This Thursday at four P.M." trả lời đúng trọng tâm.',
        toeicTag: 'TOEIC Listening Part 2',
      },
    ],
    reading: [
      {
        id: 's1-04-r1',
        questionEn: 'The box of printed memos _____ waiting near the reception desk.',
        options: ['are', 'is', 'were'],
        correctIndex: 1,
        explanationVi:
          'Chủ ngữ chính đứng trước "of" là "The box" (1 cái hộp — số ít), không phải "memos", nên dùng động từ số ít "is".',
        toeicTag: 'TOEIC Reading Part 5',
      },
      {
        id: 's1-04-r2',
        passageEn:
          'Internal Memo\nTo: Sales Team\nFrom: Office Admin\nEach sales report needs a manager’s signature before we file it. Please send the signed PDF as an email attachment by 3:00 P.M. every Friday.',
        questionEn: 'How should the sales team submit the signed report?',
        options: [
          'By mailing a paper copy.',
          'By attaching a PDF file in an email.',
          'By handing it to reception on Monday.',
        ],
        correctIndex: 1,
        explanationVi:
          'Thông báo ghi rõ "send the signed PDF as an email attachment" — gửi file PDF đã ký dưới dạng tệp đính kèm qua email.',
        toeicTag: 'TOEIC Reading Part 7',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu công sở nhắc đồng nghiệp gửi tệp đính kèm trước hạn chót (nhớ chia đúng động từ số ít/nhiều).',
      contextEn: 'Office email: remind a colleague about sending a file on time.',
      requiredKeywords: ['attachment', 'deadline'],
      sampleAnswerEn: 'Each team member sends the report attachment before the Friday deadline.',
      toeicTag: 'TOEIC Writing Q1–5',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi: 'Đọc to câu thông báo dưới đây và chú ý bật rõ âm /s/ ở động từ chia ngôi thứ 3.',
      targetText: 'Every manager checks the schedule and signs the memo before the deadline.',
      pronunciationFocusVi: 'Bật rõ đuôi /s/ ở "checks" và đuôi /z/ ở "signs" — đây là lỗi rất hay bị nuốt âm.',
      toeicTag: 'TOEIC Speaking Q1–2',
    },
  },
];
