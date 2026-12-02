import { APP_DEFAULTS } from '@/config/constants';
import type { StandardLesson } from '@/content/schema';

export const STAGE_0_LESSONS_01_04: StandardLesson[] = [
  {
    id: 's0-01',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 1,
    kind: 'lesson',
    unitLabel: 'Unit 0.1',
    titleVi: '6 Nguyên âm đơn dễ nhầm nhất',
    subtitleVi:
      'Làm quen 3 cặp nguyên âm dài – ngắn cốt lõi để không đọc nhầm sheep/ship, food/foot hay bad/bed',
    cefrLevel: 'A0',
    estimatedMinutes: 5,
    grammarFocusEn: 'Vowel Length & Mouth Shape: /iː/-/ɪ/, /uː/-/ʊ/, /æ/-/e/',
    vocabTopicEn: 'Core Minimal Pairs (6 Essential Vowels)',
    ipaFocusSymbols: ['iː', 'ɪ', 'uː', 'ʊ', 'æ', 'e'],
    vocab: [
      {
        frontEn: 'sheep',
        backVi: 'con cừu',
        phonetic: '/ʃiːp/',
        stressGuide: 'SHEEP (i kéo dài)',
        pronunciationTipVi:
          'Kéo khóe miệng cười nhẹ và giữ âm "i" dài hẳn một nhịp rồi mới mím môi bật /p/.',
        exampleEn: 'I see a white sheep.',
        exampleVi: 'Tôi thấy một con cừu trắng.',
        cefrLevel: 'A0',
        topic: 'Core Minimal Pairs (6 Essential Vowels)',
        tags: ['Stage 0', 'Unit 0.1', 'IPA'],
      },
      {
        frontEn: 'ship',
        backVi: 'con tàu thủy',
        phonetic: '/ʃɪp/',
        stressGuide: 'SHIP (i ngắn gọn)',
        pronunciationTipVi:
          'Thả lỏng miệng hoàn toàn (không cười), bật âm /ɪ/ thật ngắn giữa "i" và "ư".',
        exampleEn: 'This is a big ship.',
        exampleVi: 'Đây là một con tàu lớn.',
        cefrLevel: 'A0',
        topic: 'Core Minimal Pairs (6 Essential Vowels)',
        tags: ['Stage 0', 'Unit 0.1', 'IPA'],
      },
      {
        frontEn: 'food',
        backVi: 'đồ ăn, thức ăn',
        phonetic: '/fuːd/',
        stressGuide: 'FOOD (u chu môi dài)',
        pronunciationTipVi:
          'Chu môi tròn nhọn về phía trước, kéo dài âm "u" rồi chạm nhẹ đầu lưỡi kết thúc bằng /d/.',
        exampleEn: 'The food is good.',
        exampleVi: 'Đồ ăn rất ngon.',
        cefrLevel: 'A0',
        topic: 'Core Minimal Pairs (6 Essential Vowels)',
        tags: ['Stage 0', 'Unit 0.1', 'IPA'],
      },
      {
        frontEn: 'foot',
        backVi: 'bàn chân',
        phonetic: '/fʊt/',
        stressGuide: 'FOOT (u ngắn thả lỏng)',
        pronunciationTipVi:
          'Không chu môi nhọn — chỉ khum nhẹ rồi ngắt gọn âm /ʊ/ ngay trước khi bật /t/.',
        exampleEn: 'My left foot hurts.',
        exampleVi: 'Bàn chân trái của tôi bị đau.',
        cefrLevel: 'A0',
        topic: 'Core Minimal Pairs (6 Essential Vowels)',
        tags: ['Stage 0', 'Unit 0.1', 'IPA'],
      },
      {
        frontEn: 'bag',
        backVi: 'cái túi, ba lô',
        phonetic: '/bæg/',
        stressGuide: 'BAG (e bẹt mở to hàm)',
        pronunciationTipVi:
          'Mở rộng hàm dưới như sắp nói "a" nhưng kéo ngang khóe miệng để tạo âm /æ/ rõ ràng.',
        exampleEn: 'My bag is on the bed.',
        exampleVi: 'Cái túi của tôi ở trên giường.',
        cefrLevel: 'A0',
        topic: 'Core Minimal Pairs (6 Essential Vowels)',
        tags: ['Stage 0', 'Unit 0.1', 'IPA'],
      },
    ],
    grammar: {
      titleVi: 'Bí quyết dấu hai chấm (ː) & độ mở hàm trong tiếng Anh',
      summaryVi:
        'Trong bảng IPA, cứ thấy dấu hai chấm (ː) là âm kéo dài và khẩu hình căng hơn (/iː/, /uː/). Không có dấu hai chấm thì thả lỏng miệng và đọc gọn dứt khoát (/ɪ/, /ʊ/). Còn với cặp /æ/ – /e/, chỉ cần nhớ: /æ/ mở hàm thật to, /e/ mở vừa phải.',
      vietEnglishTrapVi:
        'Người Việt mới học hay đọc mọi chữ "i", "u", "e" đều ngắn bằng nhau giống tiếng Việt, khiến người nước ngoài nghe "sheep" thành "ship" hay "bad" thành "bed". Bạn cứ thoải mái phóng đại khẩu hình một chút khi tự luyện — nghe lại sẽ bất ngờ vì chuẩn hẳn ra.',
      confusedWords: [
        {
          pair: 'sheep /ʃiːp/ — ship /ʃɪp/',
          explanationVi:
            'sheep (con cừu) kéo dài âm "i" với miệng cười; ship (con tàu) thả lỏng môi đọc thật nhanh gọn.',
        },
        {
          pair: 'bad /bæd/ — bed /bed/',
          explanationVi:
            'bad (tệ) phải hạ hàm to như sắp nói "a"; bed (cái giường) mở miệng vừa giống "e" ngắn.',
        },
      ],
      patterns: [
        {
          templateEn: 'Âm dài có (ː): /iː/ (sheep, see) & /uː/ (food, blue)',
          meaningVi: 'Căng môi (cười hoặc chu tròn) và giữ âm dài hơn một nhịp',
          exampleEn: 'I see good food on the ship.',
          exampleVi: 'Tôi thấy đồ ăn ngon trên con tàu.',
        },
        {
          templateEn: 'Phân biệt mở hàm: /æ/ (bad, bag) vs /e/ (bed, pen)',
          meaningVi: 'Hạ hàm rộng cho /æ/, giữ hàm vừa cho /e/',
          exampleEn: 'Put the red bag on the bed.',
          exampleVi: 'Đặt chiếc túi màu đỏ lên giường nhé.',
        },
      ],
    },
    listening: [
      {
        id: 's0-01-l1',
        promptEn: 'Listen carefully to the vowel length: "Look at the big ship." Which word did you hear?',
        options: ['sheep /ʃiːp/', 'ship /ʃɪp/', 'shop /ʃɒp/'],
        correctIndex: 1,
        transcriptEn: 'Look at the big ship.',
        explanationVi:
          'Âm giữa trong câu rất ngắn và thả lỏng (/ɪ/), nên đó là "ship" (con tàu), không phải "sheep" (con cừu) kéo dài.',
        toeicTag: 'Stage 0 — Phân biệt nguyên âm',
      },
      {
        id: 's0-01-l2',
        promptEn: 'Listen to the sentence: "The bag is on the bed." Where is the bag?',
        options: ['On the bed.', 'On the ship.', 'Near the food.'],
        correctIndex: 0,
        transcriptEn: 'The bag is on the bed.',
        explanationVi:
          'Bạn nghe rõ "bag" (/bæg/ mở hàm to) và "bed" (/bed/ âm e ngắn gọn) — nghĩa là chiếc túi ở trên giường.',
        toeicTag: 'Stage 0 — Nghe từ khóa ngắn',
      },
    ],
    reading: [
      {
        id: 's0-01-r1',
        questionEn: 'Look at the IPA transcription /fuːd/. Which English word matches it?',
        options: ['foot', 'food', 'bed'],
        correctIndex: 1,
        explanationVi:
          'Ký hiệu /uː/ có dấu hai chấm là âm "u" kéo dài, kết thúc bằng /d/ — chính là từ "food" (đồ ăn). Còn "foot" là /fʊt/.',
        toeicTag: 'Stage 0 — Đọc phiên âm IPA',
      },
      {
        id: 's0-01-r2',
        passageEn: 'CAFE NOTE\nGood food. Hot tea. Sit here!',
        questionEn: 'What can you get at this cafe?',
        options: ['A big ship.', 'Good food and hot tea.', 'A red bed.'],
        correctIndex: 1,
        explanationVi:
          'Tấm biển ngắn ghi rõ "Good food" (đồ ăn ngon) và "Hot tea" (trà nóng). Bạn vừa đọc hiểu trọn vẹn thông báo tiếng Anh đầu tiên rồi đấy!',
        toeicTag: 'Stage 0 — Đọc biển báo ngắn',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu thật ngắn (3–5 từ thôi cũng được) để khen đồ ăn rất ngon, dùng đủ 2 từ "food" và "good".',
      contextEn: 'Beginner practice: write a simple 4-word sentence about food.',
      requiredKeywords: ['food', 'good'],
      sampleAnswerEn: 'The food is good.',
      toeicTag: 'Stage 0 — Ghép câu sơ khai',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc chậm rãi câu ngắn dưới đây, đừng vội! Hãy thử kéo dài âm "i" trong "see" và chu tròn môi ở "food".',
      targetText: 'I see good food on the big ship.',
      pronunciationFocusVi:
        'Phân biệt rõ "see" (/iː/ dài) với "big ship" (/ɪ/ ngắn), và "food" (/uː/ dài) với "good" (/ʊ/ ngắn).',
      toeicTag: 'Stage 0 — Luyện khẩu hình',
    },
  },
  {
    id: 's0-02',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 2,
    kind: 'lesson',
    unitLabel: 'Unit 0.2',
    titleVi: '6 Nguyên âm đơn còn lại & âm "lười" /ə/',
    subtitleVi:
      'Chinh phục 6 nguyên âm trầm ấm còn lại và làm quen âm /ə/ — "chìa khóa vàng" giúp nói tiếng Anh tự nhiên',
    cefrLevel: 'A0',
    estimatedMinutes: 5,
    grammarFocusEn: 'Back & Central Vowels: /ɑː/-/ʌ/, /ɔː/-/ɒ/, /ɜː/-/ə/',
    vocabTopicEn: 'Everyday Objects & The Schwa Sound',
    ipaFocusSymbols: ['ɑː', 'ʌ', 'ɔː', 'ɒ', 'ɜː', 'ə'],
    vocab: [
      {
        frontEn: 'car',
        backVi: 'xe ô tô',
        phonetic: '/kɑː/',
        stressGuide: 'CAR (a trầm kéo dài)',
        pronunciationTipVi:
          'Hạ hàm sâu như lúc nói "a" dài trong họng; nếu quen giọng Mỹ bạn có thể hơi cuộn nhẹ lưỡi ở cuối.',
        exampleEn: 'My car is at the park.',
        exampleVi: 'Xe ô tô của tôi đang ở công viên.',
        cefrLevel: 'A0',
        topic: 'Everyday Objects & The Schwa Sound',
        tags: ['Stage 0', 'Unit 0.2', 'IPA'],
      },
      {
        frontEn: 'cup',
        backVi: 'cái cốc, tách',
        phonetic: '/kʌp/',
        stressGuide: 'CUP (cắp — gọn nhẹ)',
        pronunciationTipVi:
          'Đừng nhìn chữ "u" mà đọc thành "cúp" nhé! Mở miệng vừa phải bật gọn âm /ʌ/ gần giống "ă".',
        exampleEn: 'I have a cup of tea.',
        exampleVi: 'Tôi có một tách trà.',
        cefrLevel: 'A0',
        topic: 'Everyday Objects & The Schwa Sound',
        tags: ['Stage 0', 'Unit 0.2', 'IPA'],
      },
      {
        frontEn: 'door',
        backVi: 'cánh cửa',
        phonetic: '/dɔː/',
        stressGuide: 'DOOR (o tròn kéo dài)',
        pronunciationTipVi:
          'Khum tròn hai môi tạo âm /ɔː/ ấm và ngân nhẹ một nhịp, đừng đọc dẹt miệng.',
        exampleEn: 'Please open the door.',
        exampleVi: 'Làm ơn mở cửa giúp tôi nhé.',
        cefrLevel: 'A0',
        topic: 'Everyday Objects & The Schwa Sound',
        tags: ['Stage 0', 'Unit 0.2', 'IPA'],
      },
      {
        frontEn: 'hot',
        backVi: 'nóng',
        phonetic: '/hɒt/',
        stressGuide: 'HOT (o ngắn dứt khoát)',
        pronunciationTipVi:
          'Đọc âm /ɒ/ thật ngắn gọn rồi bật nhẹ đầu lưỡi /t/ ở cuối từ.',
        exampleEn: 'This cup is very hot.',
        exampleVi: 'Cái tách này rất nóng.',
        cefrLevel: 'A0',
        topic: 'Everyday Objects & The Schwa Sound',
        tags: ['Stage 0', 'Unit 0.2', 'IPA'],
      },
      {
        frontEn: 'about',
        backVi: 'về, khoảng chừng',
        phonetic: '/əˈbaʊt/',
        stressGuide: 'ơ-BAUT (âm đầu siêu nhẹ)',
        pronunciationTipVi:
          'Âm đầu là âm "lười" /ə/ — thả lỏng miệng lướt thật nhẹ thành "ơ", dồn hết lực sang "BAUT".',
        exampleEn: 'Tell me about your work.',
        exampleVi: 'Kể cho tôi nghe về công việc của bạn đi.',
        cefrLevel: 'A0',
        topic: 'Everyday Objects & The Schwa Sound',
        tags: ['Stage 0', 'Unit 0.2', 'IPA'],
      },
    ],
    grammar: {
      titleVi: 'Âm "lười" /ə/ (schwa) & vì sao mặt chữ tiếng Anh hay "đánh lừa"',
      summaryVi:
        'Trong tiếng Anh, chữ "u" trong "cup" đọc là /ʌ/, chữ "ir/or" trong "bird/work" đều đọc là /ɜː/ ("ơ" dài). Đặc biệt nhất là âm "lười" /ə/: hễ một âm tiết KHÔNG được nhấn mạnh, người bản xứ thường thả lỏng đọc thành tiếng "ơ" siêu nhỏ để nói nhanh và mượt hơn.',
      vietEnglishTrapVi:
        'Người mới học hay cố đọc rõ mồn một từng chữ cái ("a-bao", "ti-chờ", "ba-na-na") nên nghe bị cứng và mệt hơi. Thử đọc nhẹ bẫng những chỗ có /ə/ như "ơ-BAUT", "TEA-chơ", "bơ-NA-nơ" — bạn sẽ thấy lưỡi nhẹ tênh ngay!',
      confusedWords: [
        {
          pair: 'cup /kʌp/ — car /kɑː/',
          explanationVi:
            'cup dùng /ʌ/ ngắn gọn như "cắp"; car dùng /ɑː/ mở sâu và kéo dài hơn hẳn.',
        },
        {
          pair: 'work /wɜːk/ — walk /wɔːk/',
          explanationVi:
            'work (làm việc) là âm "ơ" dài /ɜː/, còn walk (đi bộ) là âm "o" tròn kéo dài /ɔː/. Rất hay nhầm khi nghe!',
        },
      ],
      patterns: [
        {
          templateEn: 'Nhận diện âm "ơ" dài /ɜː/: bird, work, nurse',
          meaningVi: 'Dù viết là ir, or hay ur, cứ thấy /ɜː/ là kéo dài âm "ơ" êm tai',
          exampleEn: 'I walk to work every day.',
          exampleVi: 'Tôi đi bộ đi làm mỗi ngày.',
        },
        {
          templateEn: 'Thả lỏng âm "lười" /ə/: a-BOUT, TEA-cher, ba-NA-na',
          meaningVi: 'Âm nào có ký hiệu /ə/ thì đọc thật nhẹ, nhanh và thấp giọng',
          exampleEn: 'The teacher is in the park.',
          exampleVi: 'Cô giáo đang ở trong công viên.',
        },
      ],
    },
    listening: [
      {
        id: 's0-02-l1',
        promptEn: 'Listen to the short phrase: "A hot cup of tea." What is hot?',
        options: ['A car', 'A cup of tea', 'A door'],
        correctIndex: 1,
        transcriptEn: 'A hot cup of tea.',
        explanationVi:
          'Bạn nghe rõ cặp âm ngắn "hot" (/hɒt/) và "cup" (/kʌp/) — nghĩa là một tách trà nóng.',
        toeicTag: 'Stage 0 — Phân biệt nguyên âm',
      },
      {
        id: 's0-02-l2',
        promptEn: 'Listen carefully to /ɜː/ vs /ɔː/: "I go to work by bus." How does the speaker go to work?',
        options: ['By car', 'On foot', 'By bus'],
        correctIndex: 2,
        transcriptEn: 'I go to work by bus.',
        explanationVi:
          'Câu có hai âm cốt lõi của bài: "work" (/wɜːk/ — làm việc) và "bus" (/bʌs/ — xe buýt).',
        toeicTag: 'Stage 0 — Nghe từ khóa ngắn',
      },
    ],
    reading: [
      {
        id: 's0-02-r1',
        questionEn: 'Look at the IPA /ˈtiː.tʃə/. Notice the schwa /ə/ at the end. Which word is this?',
        options: ['teacher', 'door', 'car'],
        correctIndex: 0,
        explanationVi:
          '/ˈtiː.tʃə/ có âm đầu /tiː/ kéo dài và đuôi nhẹ /tʃə/ chứa âm "lười" /ə/ — đó là từ "teacher" (giáo viên).',
        toeicTag: 'Stage 0 — Đọc phiên âm IPA',
      },
      {
        id: 's0-02-r2',
        passageEn: 'OFFICE SIGN\nPark your car at the back door.\nCoffee shop is open.',
        questionEn: 'Where should you park your car?',
        options: ['Inside the shop.', 'At the back door.', 'In the bus.'],
        correctIndex: 1,
        explanationVi:
          'Biển báo ghi "Park your car at the back door" — nghĩa là đỗ xe ô tô ở cửa sau.',
        toeicTag: 'Stage 0 — Đọc biển báo ngắn',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu thật ngắn để nói rằng bạn muốn hoặc đang có một tách nước nóng, dùng 2 từ "cup" và "hot".',
      contextEn: 'Beginner practice: describe a hot cup of tea or coffee.',
      requiredKeywords: ['cup', 'hot'],
      sampleAnswerEn: 'I have a hot cup of tea.',
      toeicTag: 'Stage 0 — Ghép câu sơ khai',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc chậm câu dưới đây, nhớ thả lỏng nhẹ ở âm đầu từ "about" (/ə/) và giữ âm "ơ" dài ở "work" (/ɜː/).',
      targetText: 'Tell me about your work and your new car.',
      pronunciationFocusVi:
        'Âm "lười" /ə/ trong "about" đọc thật nhỏ; "work" (/wɜːk/) kéo dài âm "ơ" êm, không đọc thành "uốc".',
      toeicTag: 'Stage 0 — Luyện âm lười /ə/',
    },
  },
  {
    id: 's0-03',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 3,
    kind: 'lesson',
    unitLabel: 'Unit 0.3',
    titleVi: '8 Nguyên âm đôi (Diphthongs)',
    subtitleVi:
      'Học cách lướt miệng mượt mà qua 8 nguyên âm đôi để nói day, time, house, phone, chair nghe có nhạc điệu hẳn lên',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: '8 English Diphthongs: Gliding Smoothly Between Two Vowels',
    vocabTopicEn: 'Daily Time, Places & Simple Conversations',
    ipaFocusSymbols: ['eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'əʊ', 'ɪə', 'eə', 'ʊə'],
    vocab: [
      {
        frontEn: 'day',
        backVi: 'ngày, ban ngày',
        phonetic: '/deɪ/',
        stressGuide: 'DAY (lướt ê → i)',
        pronunciationTipVi:
          'Đừng dừng cứng ở chữ "đê" — hãy khép nhẹ hàm lướt lên /ɪ/ ở cuối để nghe mềm thành "đây".',
        exampleEn: 'Have a nice day!',
        exampleVi: 'Chúc bạn một ngày tốt lành!',
        cefrLevel: 'A0',
        topic: 'Daily Time, Places & Simple Conversations',
        tags: ['Stage 0', 'Unit 0.3', 'IPA'],
      },
      {
        frontEn: 'time',
        backVi: 'thời gian, giờ giấc',
        phonetic: '/taɪm/',
        stressGuide: 'TIME (lướt a → i + mím môi)',
        pronunciationTipVi:
          'Mở miệng rõ "a" lướt lên "i", rồi nhớ khép hai môi lại cho âm /m/ ở cuối từ.',
        exampleEn: 'It is time to go home.',
        exampleVi: 'Đến giờ về nhà rồi.',
        cefrLevel: 'A0',
        topic: 'Daily Time, Places & Simple Conversations',
        tags: ['Stage 0', 'Unit 0.3', 'IPA'],
      },
      {
        frontEn: 'house',
        backVi: 'ngôi nhà',
        phonetic: '/haʊs/',
        stressGuide: 'HOUSE (lướt a → u + xì s)',
        pronunciationTipVi:
          'Bắt đầu bằng miệng mở "a", chu tròn môi dần sang "u", rồi xì nhẹ âm /s/ ở cuối.',
        exampleEn: 'My house is near the park.',
        exampleVi: 'Nhà tôi ở gần công viên.',
        cefrLevel: 'A0',
        topic: 'Daily Time, Places & Simple Conversations',
        tags: ['Stage 0', 'Unit 0.3', 'IPA'],
      },
      {
        frontEn: 'phone',
        backVi: 'điện thoại',
        phonetic: '/fəʊn/',
        stressGuide: 'PHONE (lướt ơ → u tròn môi)',
        pronunciationTipVi:
          'Tránh đọc phẳng thành "phôn". Hãy chu nhẹ hai môi về phía trước ở nửa sau âm /əʊ/.',
        exampleEn: 'My phone is on the chair.',
        exampleVi: 'Điện thoại của tôi ở trên ghế.',
        cefrLevel: 'A0',
        topic: 'Daily Time, Places & Simple Conversations',
        tags: ['Stage 0', 'Unit 0.3', 'IPA'],
      },
      {
        frontEn: 'chair',
        backVi: 'cái ghế',
        phonetic: '/tʃeə/',
        stressGuide: 'CHAIR (lướt e → ơ)',
        pronunciationTipVi:
          'Chu môi bật /tʃ/, mở sang "e" rồi buông lỏng giọng trượt nhẹ xuống "ơ" (/ə/).',
        exampleEn: 'Please sit on this chair.',
        exampleVi: 'Mời bạn ngồi lên chiếc ghế này.',
        cefrLevel: 'A0',
        topic: 'Daily Time, Places & Simple Conversations',
        tags: ['Stage 0', 'Unit 0.3', 'IPA'],
      },
    ],
    grammar: {
      titleVi: 'Nguyên tắc vàng của nguyên âm đôi: Miệng PHẢI di chuyển!',
      summaryVi:
        'Nguyên âm đôi gồm 2 ký hiệu ghép liền nhau (như /eɪ/, /əʊ/, /aʊ/, /ɪə/). Bạn không tách chúng thành hai tiếng rời rạc, mà chỉ cần chuyển dáng môi liên tục từ âm thứ nhất (đọc rõ hơn) trượt nhẹ sang âm thứ hai (nhẹ hơn).',
      vietEnglishTrapVi:
        'Hai lỗi phổ biến nhất của người Việt là đọc /eɪ/ thành "ê" đứng im ("day" → "đê") và đọc /əʊ/ thành "ô" cứng ("go" → "gô", "home" → "hôm"). Chỉ cần nhớ thêm một động tác nhỏ ở cuối: khép hàm lên /ɪ/ hoặc chu môi ra /ʊ/ là giọng đổi khác liền.',
      confusedWords: [
        {
          pair: 'here /hɪə/ — hair /heə/',
          explanationVi:
            'here (ở đây) bắt đầu bằng /ɪ/ ngắn rồi trượt sang "ơ"; hair (mái tóc) bắt đầu bằng /e/ mở hơn rồi trượt sang "ơ".',
        },
        {
          pair: 'home /həʊm/ — house /haʊs/',
          explanationVi:
            'home lướt từ "ơ/ô" sang "u" (/əʊ/); house mở miệng to từ "a" sang "u" (/aʊ/).',
        },
      ],
      patterns: [
        {
          templateEn: 'Nhóm lướt lên /ɪ/ và /ʊ/: /eɪ/ (day), /aɪ/ (time), /ɔɪ/ (boy), /aʊ/ (house), /əʊ/ (phone)',
          meaningVi: 'Môi khép dần hoặc chu tròn dần ở nửa sau âm',
          exampleEn: 'The boy has a toy in the house.',
          exampleVi: 'Cậu bé có một món đồ chơi trong nhà.',
        },
        {
          templateEn: 'Nhóm lướt về "ơ" nhẹ /ə/: /ɪə/ (here), /eə/ (chair), /ʊə/ (tour)',
          meaningVi: 'Thả lỏng hàm trôi êm về âm "ơ" lười ở cuối',
          exampleEn: 'Come here! We are sure about the tour.',
          exampleVi: 'Lại đây nào! Chúng tôi chắc chắn về chuyến đi rồi.',
        },
      ],
    },
    listening: [
      {
        id: 's0-03-l1',
        promptEn: 'Listen to the diphthong /əʊ/: "Please go home now." What does the speaker ask?',
        options: ['Go to work now.', 'Go home now.', 'Buy a phone now.'],
        correctIndex: 1,
        transcriptEn: 'Please go home now.',
        explanationVi:
          'Cả "go" (/gəʊ/) và "home" (/həʊm/) đều dùng âm /əʊ/ lướt chu môi, còn "now" (/naʊ/) mở miệng "a" lướt "u".',
        toeicTag: 'Stage 0 — Nghe nguyên âm đôi',
      },
      {
        id: 's0-03-l2',
        promptEn: 'Listen carefully to /ɪə/ vs /eə/: "Sit on the chair near here." Where is the chair?',
        options: ['Near here.', 'On a tour.', 'At the shop.'],
        correctIndex: 0,
        transcriptEn: 'Sit on the chair near here.',
        explanationVi:
          'Câu kết hợp rất rõ "chair" (/tʃeə/) với cặp "near here" (/nɪə hɪə/) — nghĩa là chiếc ghế ở gần đây.',
        toeicTag: 'Stage 0 — Phân biệt nguyên âm đôi',
      },
    ],
    reading: [
      {
        id: 's0-03-r1',
        questionEn: 'Which English word matches the IPA /fəʊn/?',
        options: ['fun', 'phone', 'pen'],
        correctIndex: 1,
        explanationVi:
          'Âm đầu /f/, giữa là nguyên âm đôi /əʊ/ và kết thúc bằng /n/ — chính là từ "phone" (điện thoại).',
        toeicTag: 'Stage 0 — Đọc phiên âm IPA',
      },
      {
        id: 's0-03-r2',
        passageEn: 'TEXT MESSAGE\nHi! I am at home now. Call my phone when you are near the house.',
        questionEn: 'What should you do when you are near the house?',
        options: ['Go on a tour.', 'Call the sender’s phone.', 'Buy a new chair.'],
        correctIndex: 1,
        explanationVi:
          'Tin nhắn viết "Call my phone when you are near the house" — tức là gọi điện khi bạn đến gần nhà.',
        toeicTag: 'Stage 0 — Đọc tin nhắn ngắn',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu ngắn nói rằng bạn đang ở nhà hoặc để điện thoại ở nhà, có dùng 2 từ "home" và "phone".',
      contextEn: 'Beginner practice: write one short sentence about your phone at home.',
      requiredKeywords: ['home', 'phone'],
      sampleAnswerEn: 'My phone is at home.',
      toeicTag: 'Stage 0 — Ghép câu sơ khai',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc thong thả câu sau và để ý dáng miệng chuyển động rõ ở "nice", "day", "go", "home".',
      targetText: 'Have a nice day! It is time to go home now.',
      pronunciationFocusVi:
        'Lướt mượt miệng ở "nice" (/aɪ/), "day" (/eɪ/), "time" (/aɪ/), "go home" (/əʊ/) và "now" (/aʊ/).',
      toeicTag: 'Stage 0 — Luyện nguyên âm đôi',
    },
  },
  {
    id: 's0-04',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 4,
    kind: 'lesson',
    unitLabel: 'Unit 0.4',
    titleVi: 'Phụ âm bật hơi & trị lỗi nuốt âm cuối',
    subtitleVi:
      'Phân biệt 4 cặp phụ âm vô thanh – hữu thanh (/p-b/, /t-d/, /k-g/, /f-v/) và tập thói quen giữ trọn âm cuối',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'Voiceless vs Voiced Consonants & Final Consonants: /p,b,t,d,k,g,f,v/',
    vocabTopicEn: 'Desk Items & Clear Word Endings',
    ipaFocusSymbols: ['p', 'b', 't', 'd', 'k', 'g', 'f', 'v'],
    vocab: [
      {
        frontEn: 'pen',
        backVi: 'cây bút mực',
        phonetic: '/pen/',
        stressGuide: 'PEN (bật hơi /p/)',
        pronunciationTipVi:
          'Mím môi bật luồng hơi rõ ở /p/ đầu từ để không nghe giống "ben", cuối từ chạm lưỡi vào lợi cho /n/.',
        exampleEn: 'I need a blue pen.',
        exampleVi: 'Tôi cần một cây bút màu xanh.',
        cefrLevel: 'A0',
        topic: 'Desk Items & Clear Word Endings',
        tags: ['Stage 0', 'Unit 0.4', 'IPA'],
      },
      {
        frontEn: 'desk',
        backVi: 'bàn học, bàn làm việc',
        phonetic: '/desk/',
        stressGuide: 'DESK (đủ đuôi /s/ + /k/)',
        pronunciationTipVi:
          'Đừng bỏ đuôi đọc thành "đét"! Hãy xì nhẹ /s/ rồi bật khẽ /k/ ở cuối từ.',
        exampleEn: 'The book is on the desk.',
        exampleVi: 'Quyển sách đang ở trên bàn làm việc.',
        cefrLevel: 'A0',
        topic: 'Desk Items & Clear Word Endings',
        tags: ['Stage 0', 'Unit 0.4', 'IPA'],
      },
      {
        frontEn: 'book',
        backVi: 'quyển sách',
        phonetic: '/bʊk/',
        stressGuide: 'BOOK (u ngắn + bật /k/)',
        pronunciationTipVi:
          'Giữ âm /ʊ/ ngắn gọn rồi bật thật nhẹ âm /k/ ở cuống lưỡi, đừng nuốt mất đuôi.',
        exampleEn: 'This is a good book.',
        exampleVi: 'Đây là một quyển sách hay.',
        cefrLevel: 'A0',
        topic: 'Desk Items & Clear Word Endings',
        tags: ['Stage 0', 'Unit 0.4', 'IPA'],
      },
      {
        frontEn: 'safe',
        backVi: 'an toàn',
        phonetic: '/seɪf/',
        stressGuide: 'SAFE (răng trên chạm môi dưới)',
        pronunciationTipVi:
          'Cuối từ nhớ đặt nhẹ răng cửa trên lên môi dưới thổi gió /f/, tránh đọc thành "xếp" (/p/).',
        exampleEn: 'Your bag is safe here.',
        exampleVi: 'Túi của bạn để ở đây an toàn lắm.',
        cefrLevel: 'A0',
        topic: 'Desk Items & Clear Word Endings',
        tags: ['Stage 0', 'Unit 0.4', 'IPA'],
      },
      {
        frontEn: 'five',
        backVi: 'số năm (5)',
        phonetic: '/faɪv/',
        stressGuide: 'FIVE (đầu /f/ gió — cuối /v/ rung)',
        pronunciationTipVi:
          'Từ tuyệt vời để luyện cả cặp /f/ và /v/: đầu thổi gió không rung, cuối chạm răng-môi và rung nhẹ cổ họng.',
        exampleEn: 'I have five pens.',
        exampleVi: 'Tôi có năm cây bút.',
        cefrLevel: 'A0',
        topic: 'Desk Items & Clear Word Endings',
        tags: ['Stage 0', 'Unit 0.4', 'IPA'],
      },
    ],
    grammar: {
      titleVi: 'Mẹo "đặt tay lên cổ họng" & giữ âm cuối không bị cứng',
      summaryVi:
        '8 phụ âm hôm nay đi theo đúng 4 cặp anh em song sinh có khẩu hình giống hệt nhau: /p-b/, /t-d/, /k-g/, /f-v/. Điểm khác duy nhất: nhóm vô thanh (/p, t, k, f/) chỉ bật hơi gió (cổ họng đứng yên), còn nhóm hữu thanh (/b, d, g, v/) làm cổ họng rung lên rõ rệt.',
      vietEnglishTrapVi:
        'Trong tiếng Việt, chúng ta không bật âm cuối nên khi sang tiếng Anh rất hay nuốt mất chữ cuối — làm "safe" (an toàn), "save" (lưu lại), "say" (nói) nghe giống hệt nhau! Mẹo nhỏ: chỉ cần bật âm cuối nhẹ khoảng 30% lực thôi, đừng gắng sức thêm "-ờ" kiểu "búc-cờ".',
      confusedWords: [
        {
          pair: 'safe /seɪf/ — save /seɪv/',
          explanationVi:
            'safe (an toàn) kết thúc bằng hơi gió /f/ không rung; save (lưu lại / tiết kiệm) kết thúc bằng /v/ rung nhẹ cổ họng.',
        },
        {
          pair: 'back /bæk/ — bag /bæg/',
          explanationVi:
            'back (phía sau) bật hơi gọn /k/ ở cuối; bag (cái túi) kết thúc trầm và rung hơn ở /g/.',
        },
      ],
      patterns: [
        {
          templateEn: '4 cặp vô thanh (không rung) ↔ hữu thanh (rung cổ): p↔b, t↔d, k↔g, f↔v',
          meaningVi: 'Đặt 2 ngón tay lên cổ họng khi luyện để tự kiểm tra âm có rung đúng không',
          exampleEn: 'Put the big bag on the desk.',
          exampleVi: 'Đặt chiếc túi lớn lên bàn làm việc nhé.',
        },
        {
          templateEn: 'Giữ âm cuối gọn nhẹ: book (/k/), cat (/t/), safe (/f/), five (/v/)',
          meaningVi: 'Bật nhẹ âm cuối để người nghe phân biệt đúng từ mà không bị nặng nề',
          exampleEn: 'I have five books in my bag.',
          exampleVi: 'Tôi có năm quyển sách trong túi.',
        },
      ],
    },
    listening: [
      {
        id: 's0-04-l1',
        promptEn: 'Listen to the final sound: "Keep your bag safe." Which word is at the end?',
        options: ['say /seɪ/', 'safe /seɪf/', 'same /seɪm/'],
        correctIndex: 1,
        transcriptEn: 'Keep your bag safe.',
        explanationVi:
          'Cuối câu có tiếng thổi gió mảnh /f/ từ răng chạm môi — đó là "safe" (an toàn), không bị nuốt đuôi thành "say".',
        toeicTag: 'Stage 0 — Nghe âm cuối',
      },
      {
        id: 's0-04-l2',
        promptEn: 'Listen to the short sentence: "I have five red pens on my desk." How many pens are there?',
        options: ['Four', 'Five', 'Ten'],
        correctIndex: 1,
        transcriptEn: 'I have five red pens on my desk.',
        explanationVi:
          'Bạn nghe rõ từ "five" (/faɪv/ — số năm) cùng âm cuối /v/ rung nhẹ và âm /k/ cuối từ "desk".',
        toeicTag: 'Stage 0 — Nghe chi tiết ngắn',
      },
    ],
    reading: [
      {
        id: 's0-04-r1',
        questionEn: 'Decode this IPA: /faɪv/. Which word does it represent?',
        options: ['fine', 'five', 'life'],
        correctIndex: 1,
        explanationVi:
          'Bắt đầu bằng /f/, giữa là /aɪ/ và kết thúc bằng /v/ rung — chính là số 5 "five".',
        toeicTag: 'Stage 0 — Đọc phiên âm IPA',
      },
      {
        id: 's0-04-r2',
        passageEn: 'DESK CHECKLIST\n1. Blue pen\n2. Big book\n3. Safe key',
        questionEn: 'Which item is NOT on the checklist?',
        options: ['A blue pen.', 'A big book.', 'A hot cup.'],
        correctIndex: 2,
        explanationVi:
          'Danh sách chỉ có bút xanh (blue pen), sách lớn (big book) và chìa khóa tủ an toàn (safe key) — không có "hot cup".',
        toeicTag: 'Stage 0 — Đọc ghi chú ngắn',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu ngắn tả vị trí quyển sách của bạn trên bàn, dùng đủ 2 từ "book" và "desk".',
      contextEn: 'Beginner practice: describe where your book is.',
      requiredKeywords: ['book', 'desk'],
      sampleAnswerEn: 'My book is on the desk.',
      toeicTag: 'Stage 0 — Ghép câu sơ khai',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc chậm rãi câu sau, chú ý bật nhẹ đủ các âm cuối /v/, /k/, /p/ và /f/ — đừng bỏ quên chữ nào nhé!',
      targetText: 'I have five books and a pen on my desk.',
      pronunciationFocusVi:
        'Chạm răng trên vào môi dưới cho /v/ ở "have", "five"; bật hơi rõ /p/ ở "pen" và /k/ ở "desk".',
      toeicTag: 'Stage 0 — Luyện giữ âm cuối',
    },
  },
];
