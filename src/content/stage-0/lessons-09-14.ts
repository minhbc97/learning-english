import { APP_DEFAULTS } from '@/config/constants';
import type { StandardLesson } from '@/content/schema';

export const STAGE_0_LESSONS_09_14: StandardLesson[] = [
  {
    id: 's0-09',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 9,
    kind: 'lesson',
    unitLabel: 'Unit 0.9',
    titleVi: 'Ghép âm đọc từ dài & 3 cách đọc đuôi -s / -es',
    subtitleVi:
      'Bẻ nhỏ từ 2–3 âm tiết theo dấu trọng âm ˈ để đọc không bị vấp, và nắm gọn 3 cách đọc đuôi -s / -es (/s/, /z/, /ɪz/)',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'Multi-Syllable Word Stress (ˈ) & 3 -s/-es Endings (/s/, /z/, /ɪz/)',
    vocabTopicEn: 'Plural Nouns & Longer Everyday Words',
    vocab: [
      {
        frontEn: 'books',
        backVi: 'những quyển sách',
        phonetic: '/bʊks/',
        stressGuide: 'BOOKS (u ngắn + k + xì /s/)',
        pronunciationTipVi:
          'Âm /k/ không rung cổ họng nên đuôi -s đi sau đọc xì nhẹ /s/ — đọc gọn 1 hơi "bʊks", đừng nuốt mất âm /s/.',
        exampleEn: 'I have three books on my desk.',
        exampleVi: 'Tôi có ba quyển sách trên bàn làm việc.',
        cefrLevel: 'A0',
        topic: 'Plural Nouns & Longer Everyday Words',
        tags: ['Stage 0', 'Unit 0.9', 'Bridge'],
      },
      {
        frontEn: 'bags',
        backVi: 'những chiếc túi',
        phonetic: '/bæɡz/',
        stressGuide: 'BAGS (æ + g + rung /z/)',
        pronunciationTipVi:
          'Âm /ɡ/ làm cổ họng rung nên đuôi -s đi theo cũng rung êm thành /z/ (như tiếng ong vo ve rất nhẹ).',
        exampleEn: 'Two black bags are near the door.',
        exampleVi: 'Hai chiếc túi màu đen ở gần cửa.',
        cefrLevel: 'A0',
        topic: 'Plural Nouns & Longer Everyday Words',
        tags: ['Stage 0', 'Unit 0.9', 'Bridge'],
      },
      {
        frontEn: 'boxes',
        backVi: 'những chiếc hộp',
        phonetic: '/ˈbɒk.sɪz/',
        stressGuide: 'BOK-siz (2 âm tiết, thêm đuôi -iz)',
        pronunciationTipVi:
          'Từ gốc "box" đã kết thúc bằng tiếng xì /s/, nên khi thêm -es ta tách thêm hẳn 1 âm tiết nhẹ /ɪz/ → "BOK-siz".',
        exampleEn: 'Please put the pens in those boxes.',
        exampleVi: 'Vui lòng bỏ mấy cây bút vào những chiếc hộp kia nhé.',
        cefrLevel: 'A0',
        topic: 'Plural Nouns & Longer Everyday Words',
        tags: ['Stage 0', 'Unit 0.9', 'Bridge'],
      },
      {
        frontEn: 'computer',
        backVi: 'máy vi tính',
        phonetic: '/kəmˈpjuː.tə/',
        stressGuide: 'kơm-PYOO-tơ (3 âm tiết, nhấn âm 2)',
        pronunciationTipVi:
          'Đừng đọc ngang cả 3 tiếng! Lướt nhẹ "kơm", đẩy cao giọng vào "PYOO" sau dấu ˈ, rồi thả nhẹ xuống "tơ".',
        exampleEn: 'My new computer is on the desk.',
        exampleVi: 'Chiếc máy tính mới của tôi đang ở trên bàn.',
        cefrLevel: 'A0',
        topic: 'Plural Nouns & Longer Everyday Words',
        tags: ['Stage 0', 'Unit 0.9', 'Bridge'],
      },
      {
        frontEn: 'tomorrow',
        backVi: 'ngày mai',
        phonetic: '/təˈmɒr.əʊ/',
        stressGuide: 'tơ-MO-râu (3 âm tiết, nhấn âm 2)',
        pronunciationTipVi:
          'Tách thành 3 nhịp: "tơ" thật nhẹ, nhấn rõ "MO" ngay sau dấu ˈ, và chu nhẹ môi ở đuôi "râu" (/əʊ/).',
        exampleEn: 'We have a short meeting tomorrow.',
        exampleVi: 'Ngày mai chúng ta có một buổi họp ngắn.',
        cefrLevel: 'A0',
        topic: 'Plural Nouns & Longer Everyday Words',
        tags: ['Stage 0', 'Unit 0.9', 'Bridge'],
      },
    ],
    grammar: {
      titleVi: 'Bẻ nhỏ từ dài theo dấu ˈ & Quy tắc 3 cách đọc đuôi -s / -es',
      summaryVi:
        'Gặp từ dài 2–3 âm tiết, bạn chỉ cần chia nhịp theo dấu chấm (.) rồi nhấn mạnh duy nhất âm đứng sau dấu ˈ — các âm còn lại đọc nhẹ đi là nghe tự nhiên ngay.\nCòn với đuôi -s / -es (dùng cho số nhiều hoặc động từ đi với he/she/it), chỉ có 3 cách đọc:\n• /s/ sau các âm thổi hơi không rung cổ (/p, t, k, f, θ/): books, cups, desks.\n• /ɪz/ (thêm 1 âm tiết) sau các âm xì/chu môi (/s, z, ʃ, tʃ, dʒ/): boxes, buses, watches.\n• /z/ cho toàn bộ các âm còn lại (có rung cổ & nguyên âm): bags, pens, days.',
      vietEnglishTrapVi:
        'Nhiều bạn học tiếng Anh hay bỏ quên hẳn đuôi -s ở cuối từ (làm "three books" nghe như "three book"), hoặc từ nào cũng cố xì /s/ thật mạnh nghe rất cứng. Cứ sờ nhẹ cổ họng là biết ngay: âm cuối không rung → xì /s/ (books), âm cuối rung → ngân nhẹ /z/ (bags), còn vốn đã xì sẵn → tách thêm "-iz" (boxes).',
      confusedWords: [
        {
          pair: 'books /bʊks/ — bags /bæɡz/',
          explanationVi:
            'books kết thúc bằng /k/ không rung nên đuôi đọc /s/; bags kết thúc bằng /ɡ/ rung cổ nên đuôi đọc /z/.',
        },
        {
          pair: 'box /bɒks/ (1 âm tiết) — boxes /ˈbɒk.sɪz/ (2 âm tiết)',
          explanationVi:
            'Thêm -es vào sau "box" tạo thêm 1 âm tiết rõ ràng ("BOK-siz"), giúp người nghe biết ngay là nhiều chiếc hộp.',
        },
      ],
      patterns: [
        {
          templateEn: '3 cách đọc -s/-es: /s/ (books, cups) | /z/ (bags, pens) | /ɪz/ (boxes, watches)',
          meaningVi: 'Cổ họng không rung → /s/; rung → /z/; âm xì sẵn → thêm nhịp /ɪz/',
          exampleEn: 'She packs two books, three bags, and four boxes.',
          exampleVi: 'Cô ấy gói hai quyển sách, ba chiếc túi và bốn cái hộp.',
        },
        {
          templateEn: 'Tách từ dài theo dấu ˈ: kơm-PYOO-tơ (/kəmˈpjuː.tə/), tơ-MO-râu (/təˈmɒr.əʊ/)',
          meaningVi: 'Đọc nhẹ các âm có /ə/, chỉ nhấn rõ vào âm đứng ngay sau dấu ˈ',
          exampleEn: 'Bring your computer to the office tomorrow.',
          exampleVi: 'Ngày mai nhớ mang máy tính đến văn phòng nhé.',
        },
      ],
    },
    listening: [
      {
        id: 's0-09-l1',
        promptEn: 'Listen to the -s/-es endings: "Put the two books in the big boxes." Where should the books go?',
        options: ['In the big boxes', 'In the small bags', 'On the computer'],
        correctIndex: 0,
        transcriptEn: 'Put the two books in the big boxes.',
        explanationVi:
          'Bạn nghe rõ âm xì gọn /s/ ở "books" (/bʊks/) và âm thêm nhịp /ɪz/ ở "boxes" (/ˈbɒk.sɪz/) — bỏ hai quyển sách vào những chiếc hộp lớn.',
        toeicTag: 'Stage 0 — Nghe đuôi -s / -es',
      },
      {
        id: 's0-09-l2',
        promptEn: 'Listen to the 3-syllable word stress: "My computer arrives tomorrow." When does the computer arrive?',
        options: ['Yesterday', 'Today', 'Tomorrow'],
        correctIndex: 2,
        transcriptEn: 'My computer arrives tomorrow.',
        explanationVi:
          'Cả "computer" (kơm-PYOO-tơ) và "tomorrow" (tơ-MO-râu) đều nhấn vào âm tiết thứ 2 — máy tính sẽ đến vào ngày mai.',
        toeicTag: 'Stage 0 — Nghe trọng âm từ dài',
      },
    ],
    reading: [
      {
        id: 's0-09-r1',
        questionEn: 'Which plural word adds an extra syllable (/ɪz/) at the end?',
        options: ['books', 'bags', 'boxes'],
        correctIndex: 2,
        explanationVi:
          'Từ "box" đã kết thúc bằng âm xì /s/ nên "boxes" (/ˈbɒk.sɪz/) tách thêm 1 âm tiết /ɪz/. Còn "books" (/bʊks/) và "bags" (/bæɡz/) vẫn chỉ có 1 âm tiết.',
        toeicTag: 'Stage 0 — Quy tắc phát âm -s/-es',
      },
      {
        id: 's0-09-r2',
        passageEn: 'DESK REMINDER\nPlease move three paper boxes and two black bags before tomorrow.\nLeave the computer on the main desk.',
        questionEn: 'What should stay on the main desk?',
        options: ['The paper boxes.', 'The black bags.', 'The computer.'],
        correctIndex: 2,
        explanationVi:
          'Ghi chú dặn rõ "Leave the computer on the main desk" — hãy để chiếc máy tính lại trên bàn chính.',
        toeicTag: 'Stage 0 — Đọc ghi chú văn phòng',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu ngắn nói trên bàn hoặc trong phòng có sách và hộp, dùng đủ 2 từ số nhiều "books" và "boxes".',
      contextEn: 'Bridge practice: write a simple sentence using plural nouns with -s and -es.',
      requiredKeywords: ['books', 'boxes'],
      sampleAnswerEn: 'I put my books in two clean boxes.',
      toeicTag: 'Stage 0 — Viết câu với danh từ số nhiều',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc chậm và rõ câu sau — chú ý phân biệt đuôi /s/ ở "books", /z/ ở "bags", /ɪz/ ở "boxes" và nhấn đúng âm 2 của "computer", "tomorrow".',
      targetText: 'My books, bags, and boxes are near the computer tomorrow.',
      pronunciationFocusVi:
        'Xì gọn /s/ ("books"), rung nhẹ /z/ ("bags"), tách 2 nhịp "BOK-siz" ("boxes"), nhấn âm 2 ở "kơm-PYOO-tơ" và "tơ-MO-râu".',
      toeicTag: 'Stage 0 — Luyện đuôi -s/-es & từ dài',
    },
  },
  {
    id: 's0-10',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 10,
    kind: 'lesson',
    unitLabel: 'Unit 0.10',
    titleVi: 'Nối âm tự nhiên & 3 cách đọc đuôi -ed',
    subtitleVi:
      'Nghe ra cụm nối âm quen tai như "an apple", "pick up", "check it out" và chữa dứt điểm thói quen đọc mọi đuôi -ed thành "ịt"',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'Consonant-to-Vowel Linking & 3 -ed Endings (/t/, /d/, /ɪd/)',
    vocabTopicEn: 'Natural Connected Speech & Past Actions',
    vocab: [
      {
        frontEn: 'worked',
        backVi: 'đã làm việc',
        phonetic: '/wɜːkt/',
        stressGuide: 'WƠRKT (1 âm tiết, đuôi bật /t/)',
        pronunciationTipVi:
          'Âm /k/ không rung nên đuôi -ed đọc gọn thành /t/ ngay sau /k/ — tuyệt đối KHÔNG tách thành "wơ-kịt" nhé!',
        exampleEn: 'She worked at a small cafe last year.',
        exampleVi: 'Năm ngoái cô ấy đã làm việc ở một quán cà phê nhỏ.',
        cefrLevel: 'A0',
        topic: 'Natural Connected Speech & Past Actions',
        tags: ['Stage 0', 'Unit 0.10', 'Bridge'],
      },
      {
        frontEn: 'played',
        backVi: 'đã chơi',
        phonetic: '/pleɪd/',
        stressGuide: 'PLAYD (1 âm tiết, đuôi chạm /d/)',
        pronunciationTipVi:
          'Kết thúc bằng nguyên âm đôi /eɪ/ có rung cổ, nên chỉ cần chạm nhẹ đầu lưỡi thêm âm /d/ ở cuối.',
        exampleEn: 'We played music after dinner.',
        exampleVi: 'Chúng tôi đã mở nhạc chơi sau bữa tối.',
        cefrLevel: 'A0',
        topic: 'Natural Connected Speech & Past Actions',
        tags: ['Stage 0', 'Unit 0.10', 'Bridge'],
      },
      {
        frontEn: 'needed',
        backVi: 'đã cần',
        phonetic: '/ˈniː.dɪd/',
        stressGuide: 'NEE-did (2 âm tiết, thêm đuôi -id)',
        pronunciationTipVi:
          'Từ gốc "need" kết thúc sẵn bằng /d/, nên đây mới là lúc ta đọc tách thành 2 âm tiết: "NEE-did".',
        exampleEn: 'He needed an apple and some water.',
        exampleVi: 'Anh ấy đã cần một quả táo và chút nước.',
        cefrLevel: 'A0',
        topic: 'Natural Connected Speech & Past Actions',
        tags: ['Stage 0', 'Unit 0.10', 'Bridge'],
      },
      {
        frontEn: 'pick up',
        backVi: 'nhặt lên / ghé lấy / đón ai đó',
        phonetic: '/pɪk ʌp/',
        stressGuide: 'pi-KUP (nối /k/ sang /ʌ/)',
        pronunciationTipVi:
          'Khi nói tự nhiên, âm /k/ cuối "pick" nối thẳng sang "up" nghe mượt như "pi-kup" chứ không ngắt khựng giữa chừng.',
        exampleEn: 'I need to pick up my bag at noon.',
        exampleVi: 'Buổi trưa tôi cần ghé lấy túi xách của mình.',
        cefrLevel: 'A0',
        topic: 'Natural Connected Speech & Past Actions',
        tags: ['Stage 0', 'Unit 0.10', 'Bridge'],
      },
      {
        frontEn: 'check it out',
        backVi: 'xem thử đi / kiểm tra xem nào',
        phonetic: '/tʃek ɪt aʊt/',
        stressGuide: 'che-ki-TAUT (nối liền 3 từ)',
        pronunciationTipVi:
          'Nối /k/ vào "it", rồi nối /t/ vào "out" → nghe liền mạch như một cụm duy nhất "che-ki-taut".',
        exampleEn: 'This new shop is great — check it out!',
        exampleVi: 'Cửa hàng mới này hay lắm — ghé xem thử đi!',
        cefrLevel: 'A0',
        topic: 'Natural Connected Speech & Past Actions',
        tags: ['Stage 0', 'Unit 0.10', 'Bridge'],
      },
    ],
    grammar: {
      titleVi: 'Bí mật nghe mượt: Nối phụ âm sang nguyên âm & 3 cách đọc đuôi -ed',
      summaryVi:
        'Hai chìa khóa giúp bạn không còn "đơ tai" khi nghe băng TOEIC:\n1. Nối âm (Linking): Khi từ trước kết thúc bằng phụ âm và từ sau mở đầu bằng nguyên âm, người bản xứ kéo liền hơi qua luôn: "an apple" → "a-napple", "pick up" → "pi-kup", "check it out" → "che-ki-taut".\n2. 3 cách đọc đuôi -ed (quá khứ):\n• /ɪd/ (thêm 1 âm tiết) CHỈ dùng sau /t/ hoặc /d/: wanted, needed.\n• /t/ sau âm không rung cổ (/p, k, f, s, ʃ, tʃ/): worked, checked, stopped.\n• /d/ cho toàn bộ các âm có rung cổ & nguyên âm còn lại: played, called, cleaned.',
      vietEnglishTrapVi:
        'Rất nhiều bạn Việt Nam có thói quen thấy đuôi -ed là đọc thành "ịt" hết: "worked" thành "wơ-kịt", "played" thành "pờ-lây-ịt". Chỉ cần nhớ đúng 1 điều: ngoại trừ từ kết thúc bằng âm /t/ hoặc /d/ (như needed, wanted), tất cả các từ -ed khác KHÔNG bao giờ tăng thêm âm tiết!',
      confusedWords: [
        {
          pair: 'worked /wɜːkt/ (1 âm tiết) — needed /ˈniː.dɪd/ (2 âm tiết)',
          explanationVi:
            'worked chỉ bật nhẹ /t/ ở cuối trong đúng 1 nhịp; còn needed kết thúc bằng /d/ nên mới tách thêm nhịp /ɪd/.',
        },
        {
          pair: 'an apple → /əˈnæp.əl/ — pick up → /pɪˈkʌp/',
          explanationVi:
            'Người bản xứ không đọc rời từng chữ; khi nghe thấy âm "napple" hay "kup", hãy tách phụ âm đầu trả về từ đứng trước.',
        },
      ],
      patterns: [
        {
          templateEn: 'Phụ âm cuối + Nguyên âm đầu → Nối liền: an‿apple, pick‿up, check‿it‿out',
          meaningVi: 'Kéo phụ âm cuối từ trước bám sang nguyên âm đầu từ sau để nói mượt và nghe kịp tốc độ thật',
          exampleEn: 'Please pick up an apple and check it out.',
          exampleVi: 'Hãy cầm thử một quả táo lên và xem thử nhé.',
        },
        {
          templateEn: '3 cách đọc -ed: /t/ (worked, checked) | /d/ (played, called) | /ɪd/ (needed, wanted)',
          meaningVi: 'Chỉ thêm 1 âm tiết /ɪd/ khi từ gốc kết thúc bằng âm /t/ hoặc /d/',
          exampleEn: 'I worked late, called my friend, and needed a short rest.',
          exampleVi: 'Tôi đã làm việc muộn, gọi cho bạn và cần nghỉ một chút.',
        },
      ],
    },
    listening: [
      {
        id: 's0-10-l1',
        promptEn: 'Listen to the linked phrase: "Can you pick up an apple for me?" What does the speaker ask for?',
        options: ['A cup of tea', 'An apple', 'A notebook'],
        correctIndex: 1,
        transcriptEn: 'Can you pick up an apple for me?',
        explanationVi:
          'Cụm "pick up an apple" nối hơi rất mượt ("pi-ku-pa-napple"). Khi quen tai với nối âm, bạn bắt ngay được từ khóa "an apple" (một quả táo).',
        toeicTag: 'Stage 0 — Nghe nối âm tự nhiên',
      },
      {
        id: 's0-10-l2',
        promptEn: 'Listen to the -ed verbs: "He worked hard today and needed a quiet break." How does "worked" end?',
        options: ['With a quick /t/ sound (1 syllable)', 'With an extra /ɪd/ syllable', 'With an /s/ sound'],
        correctIndex: 0,
        transcriptEn: 'He worked hard today and needed a quiet break.',
        explanationVi:
          '"Worked" (/wɜːkt/) chỉ có 1 âm tiết với âm bật gọn /t/ ở cuối; chỉ có "needed" (/ˈniː.dɪd/) mới thêm âm tiết /ɪd/.',
        toeicTag: 'Stage 0 — Nghe đuôi -ed',
      },
    ],
    reading: [
      {
        id: 's0-10-r1',
        questionEn: 'Which past-tense verb is pronounced with TWO syllables (ending in /ɪd/)?',
        options: ['worked', 'played', 'needed'],
        correctIndex: 2,
        explanationVi:
          'Chỉ có "needed" (/ˈniː.dɪd/) có từ gốc kết thúc bằng /d/ nên mới đọc thêm 1 âm tiết /ɪd/. "Worked" (/wɜːkt/) và "played" (/pleɪd/) đều chỉ có 1 âm tiết.',
        toeicTag: 'Stage 0 — Quy tắc phát âm -ed',
      },
      {
        id: 's0-10-r2',
        passageEn: 'QUICK MESSAGE\nHi Linh, I worked near the station this morning and picked up an apple pie from the new bakery. Check it out when you get back!',
        questionEn: 'What did the writer pick up from the new bakery?',
        options: ['A cup of coffee.', 'An apple pie.', 'A box of pens.'],
        correctIndex: 1,
        explanationVi:
          'Tin nhắn ghi rõ "picked up an apple pie from the new bakery" — tác giả đã ghé mua một chiếc bánh táo ở tiệm bánh mới.',
        toeicTag: 'Stage 0 — Đọc tin nhắn ngắn',
      },
    ],
    writing: {
      promptVi:
        'Viết 1–2 câu ngắn kể một việc nhỏ bạn đã làm hôm qua, dùng đủ 2 động từ quá khứ "worked" và "needed".',
      contextEn: 'Bridge practice: write a short sentence about yesterday using -ed verbs.',
      requiredKeywords: ['worked', 'needed'],
      sampleAnswerEn: 'I worked all morning and needed a cup of warm tea.',
      toeicTag: 'Stage 0 — Viết câu quá khứ đơn giản',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc tự nhiên câu dưới đây — thử nối mượt "pick up an apple", "check it out" và nhớ đọc "worked" thật gọn 1 âm tiết nhé!',
      targetText: 'I worked late, picked up an apple, and needed to check it out.',
      pronunciationFocusVi:
        'Bật gọn /t/ ở "worked" (1 âm tiết), đọc 2 nhịp "NEE-did", và nối liền hơi ở "pick‿up‿an‿apple" và "check‿it‿out".',
      toeicTag: 'Stage 0 — Luyện nối âm & đuôi -ed',
    },
  },
  {
    id: 's0-11',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 11,
    kind: 'lesson',
    unitLabel: 'Unit 0.11',
    titleVi: '4 loại từ cốt lõi & Khung câu Ai + Làm gì + Cái gì',
    subtitleVi:
      'Nhận diện nhanh Danh – Động – Tính – Trạng và xếp đúng trật tự câu vàng S – V – O – Ở đâu – Khi nào của tiếng Anh',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: '4 Core Parts of Speech (N, V, Adj, Adv) & S–V–O–Place–Time Word Order',
    vocabTopicEn: 'Building Clear Sentences at Work & Home',
    vocab: [
      {
        frontEn: 'office',
        backVi: 'văn phòng (Danh từ)',
        phonetic: '/ˈɒf.ɪs/',
        stressGuide: 'OF-fis (nhấn âm 1 — Danh từ)',
        pronunciationTipVi:
          'Nhấn rõ âm đầu "OF", âm sau hạ nhẹ "fis" với tiếng xì /s/ gọn ở cuối.',
        exampleEn: 'I work at a small office.',
        exampleVi: 'Tôi làm việc tại một văn phòng nhỏ.',
        cefrLevel: 'A0',
        topic: 'Building Clear Sentences at Work & Home',
        tags: ['Stage 0', 'Unit 0.11', 'Bridge'],
      },
      {
        frontEn: 'write',
        backVi: 'viết (Động từ)',
        phonetic: '/raɪt/',
        stressGuide: 'RIGHT (chữ w câm — Động từ)',
        pronunciationTipVi:
          'Chữ "w" đứng đầu hoàn toàn câm! Đọc bắt đầu ngay từ /r/ cuộn lưỡi, giống hệt cách đọc từ "right".',
        exampleEn: 'We write short notes every day.',
        exampleVi: 'Chúng tôi viết các ghi chú ngắn mỗi ngày.',
        cefrLevel: 'A0',
        topic: 'Building Clear Sentences at Work & Home',
        tags: ['Stage 0', 'Unit 0.11', 'Bridge'],
      },
      {
        frontEn: 'email',
        backVi: 'thư điện tử (Danh từ)',
        phonetic: '/ˈiː.meɪl/',
        stressGuide: 'EE-mayl (nhấn âm 1 — Danh từ)',
        pronunciationTipVi:
          'Kéo dài âm /iː/ ở đầu cho rõ trọng âm, rồi lướt /eɪ/ và chạm lưỡi nhẹ lên lợi trên ở /l/.',
        exampleEn: 'She sends a quick email to her boss.',
        exampleVi: 'Cô ấy gửi một email nhanh cho sếp.',
        cefrLevel: 'A0',
        topic: 'Building Clear Sentences at Work & Home',
        tags: ['Stage 0', 'Unit 0.11', 'Bridge'],
      },
      {
        frontEn: 'quick',
        backVi: 'nhanh, ngắn gọn (Tính từ)',
        phonetic: '/kwɪk/',
        stressGuide: 'KWIK (chu môi /kw/ — Tính từ)',
        pronunciationTipVi:
          'Bật /k/ kèm chu môi /w/ thành "kw", rồi khép nhanh bằng /ɪk/ — dùng để đứng TRƯỚC danh từ (a quick email).',
        exampleEn: 'Let us have a quick lunch.',
        exampleVi: 'Chúng ta ăn một bữa trưa nhanh nhé.',
        cefrLevel: 'A0',
        topic: 'Building Clear Sentences at Work & Home',
        tags: ['Stage 0', 'Unit 0.11', 'Bridge'],
      },
      {
        frontEn: 'quickly',
        backVi: 'một cách nhanh chóng (Trạng từ)',
        phonetic: '/ˈkwɪk.li/',
        stressGuide: 'KWIK-li (thêm -ly — Trạng từ)',
        pronunciationTipVi:
          'Giữ nguyên trọng âm ở "KWIK", thả nhẹ đuôi "li" — dùng để tả CÁCH làm hành động (write quickly).',
        exampleEn: 'He writes emails very quickly.',
        exampleVi: 'Anh ấy viết email rất nhanh.',
        cefrLevel: 'A0',
        topic: 'Building Clear Sentences at Work & Home',
        tags: ['Stage 0', 'Unit 0.11', 'Bridge'],
      },
    ],
    grammar: {
      titleVi: '4 mảnh ghép của câu & Đường ray cố định S – V – O – Ở đâu – Khi nào',
      summaryVi:
        'Mọi câu tiếng Anh đều xoay quanh 4 loại từ dễ nhớ:\n• Danh từ (gọi tên người/vật/nơi): email, office, coffee.\n• Động từ (hành động): write, send, drink.\n• Tính từ (tả vật/người — đứng TRƯỚC danh từ): a quick email, hot coffee.\n• Trạng từ (tả cách làm — thường có đuôi -ly đứng sau hành động): write quickly.\nVà khi ghép thành câu dài, tiếng Anh đi theo đúng 1 đường ray cố định: Ai (S) → Làm gì (V) → Cái gì (O) → Ở đâu (Place) → Khi nào (Time).',
      vietEnglishTrapVi:
        'Tiếng Việt nói "email ngắn" (danh từ trước, tính từ sau) và hay chèn nơi chốn vào giữa câu ("Tôi ở văn phòng viết email mỗi sáng"). Sang tiếng Anh bạn nhớ 2 điều: (1) Đảo tính từ lên TRƯỚC danh từ ("a quick email", không nói "email quick"); (2) Đẩy nơi chốn và thời gian ra CUỐI câu ("I write a quick email at the office every morning").',
      confusedWords: [
        {
          pair: 'quick (tính từ) — quickly (trạng từ)',
          explanationVi:
            'quick mô tả sự vật (a quick email — một email nhanh gọn); quickly mô tả hành động (write quickly — viết nhanh).',
        },
        {
          pair: 'hot coffee (đúng) — coffee hot (sai trật tự)',
          explanationVi:
            'Trong cụm danh từ tiếng Anh, tính từ luôn đứng ngay trước danh từ: hot coffee, a small office, a new job.',
        },
      ],
      patterns: [
        {
          templateEn: 'Khung câu chuẩn: Ai (S) + Làm gì (V) + Cái gì (O) + Ở đâu (Place) + Khi nào (Time)',
          meaningVi: 'Nơi chốn và thời gian luôn đứng sau cụm "Ai + Làm gì + Cái gì"',
          exampleEn: 'I write a quick email at the office every morning.',
          exampleVi: 'Tôi viết một email nhanh tại văn phòng vào mỗi buổi sáng.',
        },
        {
          templateEn: 'a / an + [Tính từ] + [Danh từ]   |   [Động từ] + [Trạng từ (-ly)]',
          meaningVi: 'Tính từ đi kèm danh từ (đứng trước); trạng từ đi kèm động từ (đứng sau)',
          exampleEn: 'She reads the short email quickly.',
          exampleVi: 'Cô ấy đọc nhanh bức email ngắn đó.',
        },
      ],
    },
    listening: [
      {
        id: 's0-11-l1',
        promptEn: 'Listen to the S–V–O–Place–Time sentence: "Minh writes a quick email at the office every morning." Where does Minh write the email?',
        options: ['At home', 'At the office', 'At the cafe'],
        correctIndex: 1,
        transcriptEn: 'Minh writes a quick email at the office every morning.',
        explanationVi:
          'Câu theo đúng đường ray S–V–O–Place–Time: Minh (Ai) + writes (Làm gì) + a quick email (Cái gì) + at the office (Ở đâu) + every morning (Khi nào).',
        toeicTag: 'Stage 0 — Nghe trật tự câu S–V–O',
      },
      {
        id: 's0-11-l2',
        promptEn: 'Listen to how the action is done: "She drinks hot tea and types quickly." How does she type?',
        options: ['Slowly', 'Quickly', 'Quietly'],
        correctIndex: 1,
        transcriptEn: 'She drinks hot tea and types quickly.',
        explanationVi:
          'Từ "quickly" (trạng từ đuôi -ly) đứng sau động từ "types" để mô tả cách cô ấy gõ phím: rất nhanh.',
        toeicTag: 'Stage 0 — Phân biệt Tính từ & Trạng từ',
      },
    ],
    reading: [
      {
        id: 's0-11-r1',
        questionEn: 'Which sentence uses the correct English word order?',
        options: [
          'I at the office write an email quick.',
          'I write a quick email at the office.',
          'I write at the office a email quick.',
        ],
        correctIndex: 1,
        explanationVi:
          'Trật tự chuẩn là S (I) + V (write) + O (a quick email — tính từ "quick" đứng trước danh từ "email") + Place (at the office).',
        toeicTag: 'Stage 0 — Sắp xếp trật tự câu',
      },
      {
        id: 's0-11-r2',
        passageEn: 'DAILY ROUTINE\nNam arrives at his small office at 8:30.\nHe drinks warm tea, checks his messages, and writes two quick emails before lunch.',
        questionEn: 'When does Nam write two quick emails?',
        options: ['Before lunch.', 'Late at night.', 'On Sunday.'],
        correctIndex: 0,
        explanationVi:
          'Cuối câu ghi rõ phần thời gian "before lunch" (trước bữa trưa) — đúng vị trí Time nằm ở cuối câu tiếng Anh.',
        toeicTag: 'Stage 0 — Đọc lịch trình ngắn',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu đầy đủ theo khung "Ai + Làm gì + Cái gì + Ở đâu", có dùng đủ 2 từ "office" và "email".',
      contextEn: 'Bridge practice: build one clean S–V–O–Place sentence.',
      requiredKeywords: ['office', 'email'],
      sampleAnswerEn: 'I write a short email at the office every morning.',
      toeicTag: 'Stage 0 — Viết câu chuẩn trật tự S–V–O',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc liền mạch theo từng cụm ý (Ai — Làm gì Cái gì — Ở đâu — Khi nào), nhớ chữ "w" trong "write" là âm câm nhé!',
      targetText: 'I write a quick email at the office every morning, and I work quickly.',
      pronunciationFocusVi:
        'Đọc "write" là /raɪt/ (không đọc /w/), nhấn rõ "OF-fis", "EE-mayl", phân biệt gọn "KWIK" và "KWIK-li".',
      toeicTag: 'Stage 0 — Đọc ngắt cụm S–V–O',
    },
  },
  {
    id: 's0-12',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 12,
    kind: 'lesson',
    unitLabel: 'Unit 0.12',
    titleVi: 'Phân biệt am / is / are với Động từ thường (do / does / don’t)',
    subtitleVi:
      'Chữa dứt điểm 2 lỗi sai kinh điển nhất của người Việt mới học ("I am work" và "I no like") chỉ bằng 1 quy tắc chia đội siêu rõ',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'Verb To Be (am/is/are) vs Action Verbs (do / does / don’t / doesn’t)',
    vocabTopicEn: 'Daily Habits, Preferences & Work Status',
    vocab: [
      {
        frontEn: 'work',
        backVi: 'làm việc (Động từ thường)',
        phonetic: '/wɜːk/',
        stressGuide: 'WƠRK (chu môi /w/ + ơ dài + /k/)',
        pronunciationTipVi:
          'Chu môi tròn cho /w/ rồi ngân âm /ɜː/ (giống "ơ" kéo dài), kết thúc bằng âm bật /k/ rõ.',
        exampleEn: 'I work from Monday to Friday.',
        exampleVi: 'Tôi làm việc từ thứ Hai đến thứ Sáu.',
        cefrLevel: 'A0',
        topic: 'Daily Habits, Preferences & Work Status',
        tags: ['Stage 0', 'Unit 0.12', 'Bridge'],
      },
      {
        frontEn: 'like',
        backVi: 'thích (Động từ thường)',
        phonetic: '/laɪk/',
        stressGuide: 'LYK (lướt /aɪ/ + bật /k/)',
        pronunciationTipVi:
          'Lướt mượt nguyên âm đôi /aɪ/ rồi bật nhẹ /k/ ở cuối, đừng bỏ đuôi thành "lai".',
        exampleEn: 'I don’t like very sweet coffee.',
        exampleVi: 'Tôi không thích cà phê quá ngọt.',
        cefrLevel: 'A0',
        topic: 'Daily Habits, Preferences & Work Status',
        tags: ['Stage 0', 'Unit 0.12', 'Bridge'],
      },
      {
        frontEn: 'drink',
        backVi: 'uống (Động từ thường)',
        phonetic: '/drɪŋk/',
        stressGuide: 'DRINGK (rõ /dr/ + /ŋk/)',
        pronunciationTipVi:
          'Bật nhanh /d/ nối sang /r/ cuộn lưỡi, âm mũi /ŋ/ gọn rồi bật nhẹ /k/ ở cuối.',
        exampleEn: 'Does he drink green tea at work?',
        exampleVi: 'Anh ấy có uống trà xanh ở chỗ làm không?',
        cefrLevel: 'A0',
        topic: 'Daily Habits, Preferences & Work Status',
        tags: ['Stage 0', 'Unit 0.12', 'Bridge'],
      },
      {
        frontEn: 'busy',
        backVi: 'bận rộn (Tính từ — đi với am/is/are)',
        phonetic: '/ˈbɪz.i/',
        stressGuide: 'BIZ-i (nhấn âm 1, rung /z/)',
        pronunciationTipVi:
          'Chữ "u" trong "busy" đọc là /ɪ/ ngắn ("BIZ-i") chứ không phải "bu-si", chữ "s" ở giữa rung nhẹ /z/.',
        exampleEn: 'She is very busy this morning.',
        exampleVi: 'Sáng nay cô ấy rất bận.',
        cefrLevel: 'A0',
        topic: 'Daily Habits, Preferences & Work Status',
        tags: ['Stage 0', 'Unit 0.12', 'Bridge'],
      },
      {
        frontEn: 'free',
        backVi: 'rảnh rỗi / miễn phí (Tính từ — đi với am/is/are)',
        phonetic: '/friː/',
        stressGuide: 'FREE (răng-môi /f/ + /r/ + i dài)',
        pronunciationTipVi:
          'Thổi hơi /f/ nối liền vào /r/ cuộn lưỡi và kéo dài âm /iː/ — nhớ dùng kèm am/is/are ("I am free").',
        exampleEn: 'Are you free for lunch today?',
        exampleVi: 'Hôm nay bạn có rảnh đi ăn trưa không?',
        cefrLevel: 'A0',
        topic: 'Daily Habits, Preferences & Work Status',
        tags: ['Stage 0', 'Unit 0.12', 'Bridge'],
      },
    ],
    grammar: {
      titleVi: 'Chia 2 đội tách biệt: Đội am / is / are vs Đội Động từ thường (do / does)',
      summaryVi:
        'Hãy tưởng tượng câu tiếng Anh hiện tại đơn có 2 đội KHÔNG đi chung với nhau:\n• Đội 1 — To Be (am / is / are): Chỉ dùng khi câu có TÍNH TỪ, TÊN, NGHỀ, NƠI CHỐN (I am busy. / She is not free. / Are you ready?).\n• Đội 2 — Động từ thường (work, like, drink...): Dùng thẳng sau chủ ngữ (I work. / He works.). Khi muốn nói KHÔNG hoặc ĐẶT CÂU HỎI, ta gọi trợ thủ don’t / doesn’t và Do / Does đứng ra giúp: "I don’t like tea." / "Does she work here?" (đã có does/doesn’t thì động từ trả về nguyên gốc!).',
      vietEnglishTrapVi:
        'Hai lỗi phổ biến nhất ở người Việt mới học là nói "I am work" (nhét thừa am vào trước động từ thường) và "I no like coffee" (dịch chữ "không" thành no). Chỉ cần tự hỏi 1 giây: "Câu này có hành động không?" — Nếu có hành động (work, like, drink) thì dẹp ngay am/is/are, và muốn phủ định hãy dùng don’t / doesn’t!',
      confusedWords: [
        {
          pair: 'I work here (đúng) — I am work here (sai)',
          explanationVi:
            '"work" đã là động từ hành động nên đứng trực tiếp sau "I", không dùng thêm "am". Chỉ dùng "am" trước tính từ/danh từ (I am busy / I am a worker).',
        },
        {
          pair: 'I don’t like tea (đúng) — I no like tea (sai)',
          explanationVi:
            'Muốn phủ định động từ thường, tiếng Anh dùng "don’t" (với I/you/we/they) hoặc "doesn’t" (với he/she/it), không đặt "no" trước động từ.',
        },
      ],
      patterns: [
        {
          templateEn: 'Đội To Be (Tính từ/Nghề): I am busy. / She isn’t free. / Are you busy?',
          meaningVi: 'Mô tả trạng thái, tính chất — dùng am / is / are và thêm not để phủ định',
          exampleEn: 'I am busy now, but I am free at noon.',
          exampleVi: 'Bây giờ tôi đang bận, nhưng buổi trưa tôi rảnh.',
        },
        {
          templateEn: 'Đội Động từ thường: I/We/They + don’t + V  |  He/She/It + doesn’t + V',
          meaningVi: 'Nói về thói quen, sở thích — phủ định dùng don’t / doesn’t, hỏi dùng Do / Does',
          exampleEn: 'I don’t drink coffee, and she doesn’t work on Sunday.',
          exampleVi: 'Tôi không uống cà phê, còn cô ấy không làm việc vào Chủ nhật.',
        },
        {
          templateEn: 'Câu hỏi thói quen: Do you + V...?  |  Does he / she + V...?',
          meaningVi: 'Hỏi ai đó có làm việc gì hoặc có thích thứ gì không',
          exampleEn: 'Do you like green tea? — Yes, I do!',
          exampleVi: 'Bạn có thích trà xanh không? — Có, tôi thích lắm!',
        },
      ],
    },
    listening: [
      {
        id: 's0-12-l1',
        promptEn: 'Listen to the question and reply: "Do you drink coffee?" — "No, I don’t. I like warm tea." What does the speaker like?',
        options: ['Iced coffee', 'Warm tea', 'Orange juice'],
        correctIndex: 1,
        transcriptEn: 'A: Do you drink coffee? — B: No, I don’t. I like warm tea.',
        explanationVi:
          'Câu hỏi động từ thường dùng "Do you drink...?" và câu trả lời phủ định chuẩn là "No, I don’t." — người nói thích trà ấm (warm tea).',
        toeicTag: 'Stage 0 — Nghe câu hỏi Do / Does',
      },
      {
        id: 's0-12-l2',
        promptEn: 'Listen carefully: "Mai is busy now, and she doesn’t work on Saturday." When is Mai free from work?',
        options: ['Right now', 'On Saturday', 'Every morning'],
        correctIndex: 1,
        transcriptEn: 'Mai is busy now, and she doesn’t work on Saturday.',
        explanationVi:
          'Vế đầu dùng to be với tính từ ("Mai is busy now"), vế sau dùng doesn’t với động từ thường ("she doesn’t work on Saturday") — Mai nghỉ làm vào thứ Bảy.',
        toeicTag: 'Stage 0 — Phân biệt to be & doesn’t',
      },
    ],
    reading: [
      {
        id: 's0-12-r1',
        questionEn: 'Choose the correct sentence without the common "am + verb" or "no + verb" mistake:',
        options: [
          'I am work at a bank, and I no like late nights.',
          'I work at a bank, and I don’t like late nights.',
          'I working at a bank, and I am not like late nights.',
        ],
        correctIndex: 1,
        explanationVi:
          'Cả "work" và "like" đều là động từ thường → dùng trực tiếp "I work" (không có "am") và phủ định bằng "I don’t like" (không dùng "no like").',
        toeicTag: 'Stage 0 — Sửa lỗi to be vs động từ thường',
      },
      {
        id: 's0-12-r2',
        passageEn: 'TEAM CHAT\nHuy: Are you free at 12:00 for lunch?\nAn: Sorry, I am busy at 12:00. I finish my call at 12:30.\nHuy: No problem! Does Linh like noodle soup?\nAn: Yes, she does!',
        questionEn: 'Why can’t An eat lunch at 12:00?',
        options: [
          'She doesn’t like noodle soup.',
          'She is busy at 12:00.',
          'She doesn’t work today.',
        ],
        correctIndex: 1,
        explanationVi:
          'An nhắn rõ "Sorry, I am busy at 12:00" — cô ấy bận lúc 12 giờ và phải tới 12:30 mới xong cuộc gọi.',
        toeicTag: 'Stage 0 — Đọc tin nhắn đồng nghiệp',
      },
    ],
    writing: {
      promptVi:
        'Viết 2 câu ngắn kể về lịch làm việc hoặc mức độ bận rộn của bạn (nhớ phân biệt rõ to be và động từ thường), có dùng đủ 2 từ "work" và "busy".',
      contextEn: 'Bridge practice: use an action verb ("work") and a to-be adjective ("busy") accurately.',
      requiredKeywords: ['work', 'busy'],
      sampleAnswerEn: 'I work at a small office, and I am very busy on Monday.',
      toeicTag: 'Stage 0 — Viết câu với to be & động từ thường',
    },
    speaking: {
      taskType: 'respond',
      instructionVi:
        'Trả lời tự nhiên trong 2 câu ngắn: Bạn có uống cà phê không (dùng I like / I don’t drink), và hôm nay bạn đang bận hay rảnh (dùng I am busy / free)?',
      targetText: 'Do you drink coffee every morning, and are you busy today?',
      sampleResponseEn: 'No, I don’t drink coffee. I like tea, and I am a little busy today.',
      pronunciationFocusVi:
        'Đọc đúng "BIZ-i" (không phải "bu-si"), bật rõ /k/ ở "drink", "like" và giữ giọng tự nhiên ở "don’t".',
      toeicTag: 'Stage 0 — Phản xạ Do/Does & To be',
    },
  },
  {
    id: 's0-13',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 13,
    kind: 'lesson',
    unitLabel: 'Unit 0.13',
    titleVi: 'Số đếm, Giá tiền, Giờ – Thứ & Câu hỏi Wh-',
    subtitleVi:
      'Gỡ bẫy nghe TOEIC kinh điển "fifteen vs fifty", nói rành giờ giấc – thứ trong tuần – giá tiền và hỏi đáp gọn bằng What / Where / When / Who / How much',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'Numbers (-teen vs -ty), Prices, Time, Days & Wh-Questions',
    vocabTopicEn: 'Shopping Prices, Schedules & Everyday Questions',
    vocab: [
      {
        frontEn: 'fifteen',
        backVi: 'số 15',
        phonetic: '/ˌfɪfˈtiːn/',
        stressGuide: 'fif-TEEN (nhấn MẠNH đuôi TEEN dài)',
        pronunciationTipVi:
          'Nhấn cao giọng và kéo dài âm /iː/ ở đuôi "TEEN", kết thúc bằng âm mũi /n/ rõ — đây là cách phân biệt với số 50.',
        exampleEn: 'The lunch box is fifteen dollars.',
        exampleVi: 'Hộp cơm trưa có giá mười lăm đô la.',
        cefrLevel: 'A0',
        topic: 'Shopping Prices, Schedules & Everyday Questions',
        tags: ['Stage 0', 'Unit 0.13', 'Bridge'],
      },
      {
        frontEn: 'fifty',
        backVi: 'số 50',
        phonetic: '/ˈfɪf.ti/',
        stressGuide: 'FIF-ti (nhấn MẠNH đầu FIF, thả nhẹ -ti)',
        pronunciationTipVi:
          'Ngược lại với 15: nhấn mạnh ngay âm đầu "FIF", còn đuôi "ti" hạ giọng nhanh và ngắn gọn, không có âm /n/.',
        exampleEn: 'This new bag costs fifty dollars.',
        exampleVi: 'Chiếc túi mới này có giá năm mươi đô la.',
        cefrLevel: 'A0',
        topic: 'Shopping Prices, Schedules & Everyday Questions',
        tags: ['Stage 0', 'Unit 0.13', 'Bridge'],
      },
      {
        frontEn: 'dollar',
        backVi: 'đô la (đơn vị tiền tệ)',
        phonetic: '/ˈdɒl.ə/',
        stressGuide: 'DOL-ơ (nhấn âm 1)',
        pronunciationTipVi:
          'Nhấn rõ âm đầu "DOL", thả nhẹ âm cuối /ə/. Từ 2 đô trở lên nhớ thêm đuôi /z/: "fifteen dollars".',
        exampleEn: 'A small cup of tea is three dollars.',
        exampleVi: 'Một cốc trà nhỏ có giá ba đô la.',
        cefrLevel: 'A0',
        topic: 'Shopping Prices, Schedules & Everyday Questions',
        tags: ['Stage 0', 'Unit 0.13', 'Bridge'],
      },
      {
        frontEn: 'Monday',
        backVi: 'thứ Hai',
        phonetic: '/ˈmʌn.deɪ/',
        stressGuide: 'MUN-day (nhấn âm 1, luôn đi với "on")',
        pronunciationTipVi:
          'Đọc âm đầu là /ʌ/ ("MUN", không phải "môn"), nối sang "day" nhẹ nhàng; trước thứ trong tuần luôn dùng "on Monday".',
        exampleEn: 'Our English class starts on Monday at nine.',
        exampleVi: 'Lớp tiếng Anh của chúng ta bắt đầu vào thứ Hai lúc 9 giờ.',
        cefrLevel: 'A0',
        topic: 'Shopping Prices, Schedules & Everyday Questions',
        tags: ['Stage 0', 'Unit 0.13', 'Bridge'],
      },
      {
        frontEn: 'how much',
        backVi: 'bao nhiêu tiền',
        phonetic: '/haʊ mʌtʃ/',
        stressGuide: 'hau MUCH (chu môi bật /tʃ/)',
        pronunciationTipVi:
          'Hơi hà gió ở "how", nhấn rõ "MUCH" với âm bật chu môi /tʃ/ ở cuối để hỏi giá nhanh gọn.',
        exampleEn: 'Excuse me, how much is this book?',
        exampleVi: 'Xin lỗi cho tôi hỏi, quyển sách này bao nhiêu tiền ạ?',
        cefrLevel: 'A0',
        topic: 'Shopping Prices, Schedules & Everyday Questions',
        tags: ['Stage 0', 'Unit 0.13', 'Bridge'],
      },
    ],
    grammar: {
      titleVi: '5 từ hỏi Wh- "vạn năng" & Cách nghe không nhầm số – giờ – thứ',
      summaryVi:
        'Chỉ cần nghe trúng 1 từ mở đầu câu hỏi là bạn đã đoán được 80% câu trả lời cần tìm (cực kỳ có lợi cho TOEIC Part 2):\n• What (cái gì) → tên đồ vật, việc làm.\n• Where (ở đâu) → địa điểm (at the office, near the station).\n• When (khi nào) → thứ / giờ (on Monday, at 9:15).\n• Who (ai) → tên người hoặc chức vụ (Ms. Lan, my manager).\n• How much (bao nhiêu tiền) → giá tiền (fifteen dollars).\nMẹo nhớ giới từ siêu gọn: **on** + Thứ (on Monday), **at** + Giờ (at nine fifteen).',
      vietEnglishTrapVi:
        'Bẫy nghe số 1 của người Việt khi làm bài nghe là cặp "-teen" (13–19) và "-ty" (30–90) như fifteen vs fifty hay thirteen vs thirty. Đừng cố nghe từng chữ cái — hãy nghe TRỌNG ÂM: "-teen" kéo dài ở CUỐI (fif-TEEN), còn "-ty" đánh mạnh ở ĐẦU và tụt nhanh ở cuối (FIF-ti)!',
      confusedWords: [
        {
          pair: 'fifteen /ˌfɪfˈtiːn/ (15) — fifty /ˈfɪf.ti/ (50)',
          explanationVi:
            'fifteen nhấn mạnh và kéo dài âm cuối TEEN có /n/; fifty nhấn mạnh âm đầu FIF và đuôi ti đọc thật ngắn.',
        },
        {
          pair: 'When (khi nào) — Where (ở đâu)',
          explanationVi:
            'When hỏi thời gian (on Monday, at 2:30); Where hỏi địa điểm (in Room 3, at the cafe).',
        },
      ],
      patterns: [
        {
          templateEn: 'How much is [this / the + vật]?  →  It is [số tiền] dollars.',
          meaningVi: 'Hỏi và báo giá một món đồ nhanh gọn',
          exampleEn: 'How much is this blue notebook? — It is fifteen dollars.',
          exampleVi: 'Quyển sổ màu xanh này bao nhiêu tiền ạ? — Mười lăm đô la ạ.',
        },
        {
          templateEn: 'When / Where / Who + is + [sự kiện / người]?  →  on + Thứ / at + Giờ',
          meaningVi: 'Hỏi lịch hẹn, địa điểm và người phụ trách',
          exampleEn: 'When is the meeting? — It is on Monday at nine fifteen.',
          exampleVi: 'Buổi họp diễn ra khi nào vậy? — Vào thứ Hai lúc 9 giờ 15.',
        },
        {
          templateEn: 'Nói giờ nhanh: [giờ] + [phút] (at nine fifteen = 9:15, at two thirty = 2:30)',
          meaningVi: 'Đọc số giờ trước rồi đến số phút — đơn giản, rõ ràng và đúng chuẩn TOEIC',
          exampleEn: 'The shop opens at eight thirty and closes at six fifteen.',
          exampleVi: 'Cửa hàng mở cửa lúc 8 giờ 30 và đóng cửa lúc 6 giờ 15.',
        },
      ],
    },
    listening: [
      {
        id: 's0-13-l1',
        promptEn: 'Listen closely to the -teen vs -ty stress: "How much is this bag?" — "It is fifty dollars." How much is the bag?',
        options: ['15 dollars', '50 dollars', '5 dollars'],
        correctIndex: 1,
        transcriptEn: 'A: How much is this bag? — B: It is fifty dollars.',
        explanationVi:
          'Người bán nhấn mạnh vào âm đầu "FIF-ti" (/ˈfɪf.ti/) và thả ngắn âm cuối, không kéo dài "TEEN" → giá là 50 đô la.',
        toeicTag: 'Stage 0 — Bẫy nghe fifteen vs fifty',
      },
      {
        id: 's0-13-l2',
        promptEn: 'Listen to the Wh-question: "When is our short team meeting?" — "It is on Monday at ten fifteen." When is the meeting?',
        options: ['On Monday at 10:15', 'On Friday at 10:50', 'In Room 15'],
        correctIndex: 0,
        transcriptEn: 'A: When is our short team meeting? — B: It is on Monday at ten fifteen.',
        explanationVi:
          'Câu hỏi bắt đầu bằng "When" (khi nào) nên ta bắt ngay thứ và giờ: "on Monday at ten fifteen" (thứ Hai lúc 10:15 — nhấn rõ fif-TEEN).',
        toeicTag: 'Stage 0 — Nghe câu hỏi When + Giờ',
      },
    ],
    reading: [
      {
        id: 's0-13-r1',
        questionEn: 'Choose the right question word: "_____ is the new coffee shop?" — "It is near the train station."',
        options: ['When', 'Where', 'Who'],
        correctIndex: 1,
        explanationVi:
          'Câu trả lời nêu địa điểm ("near the train station" — gần ga tàu) nên từ để hỏi chính xác là "Where" (ở đâu).',
        toeicTag: 'Stage 0 — Chọn từ hỏi Wh-',
      },
      {
        id: 's0-13-r2',
        passageEn: 'CAFE SPECIAL\nMorning Combo (coffee + bread): $15\nOpen: Monday to Saturday, 7:30 – 18:15\nLocation: Next to the main office gate',
        questionEn: 'How much is the Morning Combo?',
        options: ['5 dollars.', '15 dollars.', '50 dollars.'],
        correctIndex: 1,
        explanationVi:
          'Bảng thực đơn ghi rõ "Morning Combo: $15" — 15 đô la (fifteen dollars).',
        toeicTag: 'Stage 0 — Đọc bảng giá & giờ mở cửa',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu ngắn thông báo lịch hoặc giá tiền của một lớp học / món đồ, có dùng đủ 2 từ "Monday" và "fifteen".',
      contextEn: 'Bridge practice: write a clear sentence with a day of the week and a number or price.',
      requiredKeywords: ['Monday', 'fifteen'],
      sampleAnswerEn: 'Our class is on Monday and the book is fifteen dollars.',
      toeicTag: 'Stage 0 — Viết lịch & giá tiền',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc rõ từng nhịp câu dưới đây — nhớ tách biệt thật rõ "fif-TEEN" (nhấn đuôi dài) với "FIF-ti" (nhấn đầu ngắn) nhé!',
      targetText: 'Excuse me, how much is this bag? Is it fifteen dollars or fifty dollars on Monday?',
      pronunciationFocusVi:
        'Kéo dài và nhấn mạnh "fif-TEEN" (/ˌfɪfˈtiːn/), nhấn mạnh âm đầu ở "FIF-ti" (/ˈfɪf.ti/), đọc "MUN-day" với /ʌ/ rõ.',
      toeicTag: 'Stage 0 — Luyện số -teen/-ty & Wh-',
    },
  },
  {
    id: 's0-14',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 14,
    kind: 'lesson',
    unitLabel: 'Unit 0.14',
    titleVi: 'There is / There are + Vị trí & can / want to / need to',
    subtitleVi:
      'Tả gọn căn phòng, bàn làm việc (nền tảng nhìn tranh TOEIC Part 1) và nói nhu cầu hằng ngày thật lịch sự để bước êm sang Chặng 1',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'There is / There are + Prepositions of Place & can / want to / need to',
    vocabTopicEn: 'Describing Rooms & Polite Daily Requests (Bridge to Stage 1)',
    vocab: [
      {
        frontEn: 'table',
        backVi: 'cái bàn (bàn ăn, bàn họp)',
        phonetic: '/ˈteɪ.bəl/',
        stressGuide: 'TAY-bơl (nhấn âm 1)',
        pronunciationTipVi:
          'Lướt mượt /eɪ/ ở "TAY" rồi thả nhẹ "bơl" với đầu lưỡi chạm lợi trên ở âm /l/ cuối.',
        exampleEn: 'There is a menu on the table.',
        exampleVi: 'Có một quyển thực đơn ở trên bàn.',
        cefrLevel: 'A0',
        topic: 'Describing Rooms & Polite Daily Requests (Bridge to Stage 1)',
        tags: ['Stage 0', 'Unit 0.14', 'Bridge'],
      },
      {
        frontEn: 'chair',
        backVi: 'cái ghế',
        phonetic: '/tʃeə/',
        stressGuide: 'CHAIR (chu môi bật /tʃ/)',
        pronunciationTipVi:
          'Chu môi bật rõ âm /tʃ/ ngay đầu từ rồi mở nhẹ sang /eə/ — rất hay gặp trong tranh tả phòng TOEIC Part 1.',
        exampleEn: 'There are four chairs around the table.',
        exampleVi: 'Có bốn chiếc ghế quanh bàn.',
        cefrLevel: 'A0',
        topic: 'Describing Rooms & Polite Daily Requests (Bridge to Stage 1)',
        tags: ['Stage 0', 'Unit 0.14', 'Bridge'],
      },
      {
        frontEn: 'next to',
        backVi: 'ngay bên cạnh',
        phonetic: '/nekst tuː/',
        stressGuide: 'NEKST too (sát bên cạnh)',
        pronunciationTipVi:
          'Khi nói nhanh, hai âm /t/ giữa "next" và "to" nhập lại thành một nhịp gọn: "neks-too".',
        exampleEn: 'The cafe is next to our office building.',
        exampleVi: 'Quán cà phê nằm ngay bên cạnh tòa nhà văn phòng của chúng tôi.',
        cefrLevel: 'A0',
        topic: 'Describing Rooms & Polite Daily Requests (Bridge to Stage 1)',
        tags: ['Stage 0', 'Unit 0.14', 'Bridge'],
      },
      {
        frontEn: 'near',
        backVi: 'ở gần',
        phonetic: '/nɪə/',
        stressGuide: 'NEE-ơ (lướt từ /ɪ/ sang /ə/)',
        pronunciationTipVi:
          'Đọc nhẹ từ /ɪ/ trượt sang /ə/ ("ni-ơ"), tránh đọc cứng thành "nia".',
        exampleEn: 'There is a nice table near the window.',
        exampleVi: 'Có một chiếc bàn đẹp ở gần cửa sổ.',
        cefrLevel: 'A0',
        topic: 'Describing Rooms & Polite Daily Requests (Bridge to Stage 1)',
        tags: ['Stage 0', 'Unit 0.14', 'Bridge'],
      },
      {
        frontEn: 'want',
        backVi: 'muốn',
        phonetic: '/wɒnt/',
        stressGuide: 'WONT (chu môi /w/ + bật /t/)',
        pronunciationTipVi:
          'Chu môi /w/ rõ rồi bật nhẹ /t/ cuối; khi đi với động từ phía sau nhớ thêm "to": "want to order".',
        exampleEn: 'I want to order a light lunch today.',
        exampleVi: 'Hôm nay tôi muốn gọi một bữa trưa nhẹ.',
        cefrLevel: 'A0',
        topic: 'Describing Rooms & Polite Daily Requests (Bridge to Stage 1)',
        tags: ['Stage 0', 'Unit 0.14', 'Bridge'],
      },
    ],
    grammar: {
      titleVi: 'Tả vị trí bằng There is / There are & Nói nhu cầu với can / want to / need to',
      summaryVi:
        'Hai mẫu câu cuối cùng giúp bạn sẵn sàng bước thẳng vào Chặng 1 (Very Easy TOEIC):\n1. Tả "có cái gì ở đâu":\n• There is + 1 vật (There is a cup on the table.)\n• There are + từ 2 vật trở lên (There are three chairs near the window.)\nKèm 5 từ chỉ vị trí hay gặp nhất: on (trên mặt), in (bên trong), under (bên dưới), next to (sát cạnh), near (ở gần).\n2. Nói khả năng, mong muốn, nhu cầu:\n• Can + V gốc (không có to): Can I see the menu? (Tôi xem thực đơn được không?)\n• want to + V / need to + V (có to): I want to order lunch. / I need to check my email.',
      vietEnglishTrapVi:
        'Người Việt hay dịch chữ "Có một cái bàn gần cửa sổ" thành "Have a table near the window" — câu này bị thiếu chủ ngữ và sai cách dùng! Nhớ nhé: nói ai đó sở hữu đồ mới dùng "have" (I have a pen), còn tả "trong phòng / trên bàn có vật gì" LUÔN dùng "There is / There are". Ngoài ra đừng thêm "to" sau "can" ("Can I order", không nói "Can I to order").',
      confusedWords: [
        {
          pair: 'There is a chair (tả phòng — đúng) — Have a chair in the room (sai)',
          explanationVi:
            'Dùng There is (số ít) / There are (số nhiều) khi nói một vật đang nằm ở đâu đó.',
        },
        {
          pair: 'can + V (không to) — want to + V / need to + V (có to)',
          explanationVi:
            'Sau can dùng ngay động từ nguyên mẫu (Can I sit here?); sau want và need phải có "to" trước động từ (I want to sit here).',
        },
      ],
      patterns: [
        {
          templateEn: 'There is a [1 vật] / There are [nhiều vật] + [on / in / next to / near] + [vị trí]',
          meaningVi: 'Mô tả đồ vật trong phòng, trên bàn làm việc hoặc trong quán ăn (chuẩn nền Part 1)',
          exampleEn: 'There is a laptop on the table, and there are two chairs next to it.',
          exampleVi: 'Có một chiếc laptop trên bàn, và có hai chiếc ghế ngay bên cạnh.',
        },
        {
          templateEn: 'Can I + [V]?   |   I want to + [V]   |   I need to + [V]',
          meaningVi: 'Đề nghị lịch sự, nói điều mình muốn làm hoặc việc cần làm ngay',
          exampleEn: 'Excuse me, can I see the lunch menu? I want to order warm soup.',
          exampleVi: 'Xin lỗi, cho tôi xem thực đơn bữa trưa được không ạ? Tôi muốn gọi súp nóng.',
        },
      ],
    },
    listening: [
      {
        id: 's0-14-l1',
        promptEn: 'Listen to the room description: "There is a small table near the window, and there are two chairs next to it." Where is the table?',
        options: ['Under the desk', 'Near the window', 'Outside the building'],
        correctIndex: 1,
        transcriptEn: 'There is a small table near the window, and there are two chairs next to it.',
        explanationVi:
          'Câu dùng mẫu "There is a small table near the window" — chiếc bàn nhỏ nằm ở gần cửa sổ (kiểu câu cực quen thuộc trong TOEIC Listening Part 1).',
        toeicTag: 'Stage 0 — Nghe tả vị trí (Nền Part 1)',
      },
      {
        id: 's0-14-l2',
        promptEn: 'Listen to the cafe request: "Can I see the lunch menu? I want to order tea and a sandwich." What does the guest want to do?',
        options: ['Order tea and a sandwich', 'Fix a computer', 'Move three boxes'],
        correctIndex: 0,
        transcriptEn: 'Can I see the lunch menu? I want to order tea and a sandwich.',
        explanationVi:
          'Khách lịch sự hỏi "Can I see the lunch menu?" rồi dùng "I want to order..." — cầu nối mượt mà dẫn thẳng vào Unit 1 của Chặng 1 (Đặt bữa trưa công sở)!',
        toeicTag: 'Stage 0 — Nghe đề nghị can / want to',
      },
    ],
    reading: [
      {
        id: 's0-14-r1',
        questionEn: 'Choose the right opening to describe two chairs in a room: "_____ two empty chairs next to the door."',
        options: ['Have', 'There is', 'There are'],
        correctIndex: 2,
        explanationVi:
          '"two empty chairs" là số nhiều (2 chiếc ghế) và đang tả vị trí đồ vật trong phòng nên phải dùng "There are".',
        toeicTag: 'Stage 0 — Chọn There is / There are',
      },
      {
        id: 's0-14-r2',
        passageEn: 'OFFICE LUNCH CORNER\nWelcome! There is a quiet table near the window and there are six chairs around it.\nYou can order lunch from the front desk before 11:30.\nNeed to heat your food? There is a microwave next to the sink.',
        questionEn: 'Where is the microwave?',
        options: ['Near the front gate.', 'Next to the sink.', 'Under the table.'],
        correctIndex: 1,
        explanationVi:
          'Dòng cuối ghi rõ "There is a microwave next to the sink" — lò vi sóng nằm ngay bên cạnh bồn rửa.',
        toeicTag: 'Stage 0 — Đọc hướng dẫn khu ăn trưa',
      },
    ],
    writing: {
      promptVi:
        'Viết 1–2 câu tả một chiếc bàn trong quán hoặc phòng làm việc và nói bạn muốn làm gì ở đó, dùng đủ 2 cụm "table" và "want to".',
      contextEn: 'Bridge practice: combine "There is/are" with "want to" before moving to Stage 1.',
      requiredKeywords: ['table', 'want to'],
      sampleAnswerEn: 'There is a quiet table near the window, and I want to order lunch there.',
      toeicTag: 'Stage 0 — Viết câu tả vị trí & mong muốn',
    },
    speaking: {
      taskType: 'respond',
      instructionVi:
        'Đóng vai bạn vừa bước vào quán ăn trưa cạnh công ty: hỏi xem thực đơn bằng "Can I...?" và nói bạn muốn ngồi ở bàn gần cửa sổ hoặc gọi món bằng "I want to...".',
      targetText: 'Welcome to Sunny Cafe! How can I help you today?',
      sampleResponseEn:
        'Hi! Can I see the lunch menu, please? There is a free table near the window, and I want to order a cup of tea.',
      pronunciationFocusVi:
        'Đọc rõ /tʃ/ ở "chair", nhấn chuẩn "TAY-bơl", nối nhẹ "neks-too" và giữ giọng thân thiện khi hỏi "Can I...?".',
      toeicTag: 'Stage 0 — Phản xạ giao tiếp sang Chặng 1',
    },
  },
];
