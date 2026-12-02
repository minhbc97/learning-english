import { APP_DEFAULTS } from '@/config/constants';
import type { StandardLesson } from '@/content/schema';

export const STAGE_0_LESSONS_05_08: StandardLesson[] = [
  {
    id: 's0-05',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 5,
    kind: 'lesson',
    unitLabel: 'Unit 0.5',
    titleVi: 'Các phụ âm "đặc sản" dễ sợ nhất',
    subtitleVi:
      'Gỡ bỏ nỗi sợ âm thè lưỡi /θ, ð/ và làm chủ bộ âm xì – chu môi /s, z, ʃ, ʒ, tʃ, dʒ/ chỉ bằng 2 mẹo đơn giản',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'Dental & Sibilant Consonants: /θ/-/ð/, /s/-/z/, /ʃ/-/ʒ/, /tʃ/-/dʒ/',
    vocabTopicEn: 'Tricky English Consonants in Daily Words',
    ipaFocusSymbols: ['θ', 'ð', 's', 'z', 'ʃ', 'ʒ', 'tʃ', 'dʒ'],
    vocab: [
      {
        frontEn: 'think',
        backVi: 'suy nghĩ, cho rằng',
        phonetic: '/θɪŋk/',
        stressGuide: 'THINK (thè lưỡi thổi gió)',
        pronunciationTipVi:
          'Đưa nhẹ đầu lưỡi ra giữa hai hàm răng, thổi gió êm (cổ họng không rung) rồi nối sang "ink".',
        exampleEn: 'I think this is nice.',
        exampleVi: 'Tôi nghĩ cái này hay đấy.',
        cefrLevel: 'A0',
        topic: 'Tricky English Consonants in Daily Words',
        tags: ['Stage 0', 'Unit 0.5', 'IPA'],
      },
      {
        frontEn: 'this',
        backVi: 'cái này, điều này',
        phonetic: '/ðɪs/',
        stressGuide: 'THIS (thè lưỡi rung cổ + xì s)',
        pronunciationTipVi:
          'Cũng đặt đầu lưỡi giữa hai răng nhưng bật rung cổ họng tạo /ð/, cuối từ xì nhẹ /s/.',
        exampleEn: 'This is my desk.',
        exampleVi: 'Đây là bàn làm việc của tôi.',
        cefrLevel: 'A0',
        topic: 'Tricky English Consonants in Daily Words',
        tags: ['Stage 0', 'Unit 0.5', 'IPA'],
      },
      {
        frontEn: 'she',
        backVi: 'cô ấy, chị ấy',
        phonetic: '/ʃiː/',
        stressGuide: 'SHE (chu môi suỵt + i dài)',
        pronunciationTipVi:
          'Nhớ chu hai môi tròn ra trước cho âm /ʃ/ để "she" (cô ấy) khác hẳn "see" (nhìn thấy).',
        exampleEn: 'She is at the shop.',
        exampleVi: 'Cô ấy đang ở cửa hàng.',
        cefrLevel: 'A0',
        topic: 'Tricky English Consonants in Daily Words',
        tags: ['Stage 0', 'Unit 0.5', 'IPA'],
      },
      {
        frontEn: 'lunch',
        backVi: 'bữa trưa',
        phonetic: '/lʌntʃ/',
        stressGuide: 'LUNCH (cuối từ chu môi bật ch)',
        pronunciationTipVi:
          'Đừng đọc cụt thành "lăn"! Cuối từ chu nhẹ môi bật gọn âm /tʃ/ đầy hơi.',
        exampleEn: 'Let us have lunch now.',
        exampleVi: 'Chúng ta ăn trưa bây giờ nhé.',
        cefrLevel: 'A0',
        topic: 'Tricky English Consonants in Daily Words',
        tags: ['Stage 0', 'Unit 0.5', 'IPA'],
      },
      {
        frontEn: 'job',
        backVi: 'công việc',
        phonetic: '/dʒɒb/',
        stressGuide: 'JOB (chu môi rung cổ + mím b)',
        pronunciationTipVi:
          'Bắt đầu bằng môi chu tròn có rung cổ (/dʒ/), đừng đọc thẳng thành "dóp" bẹt miệng.',
        exampleEn: 'She likes her new job.',
        exampleVi: 'Cô ấy thích công việc mới của mình.',
        cefrLevel: 'A0',
        topic: 'Tricky English Consonants in Daily Words',
        tags: ['Stage 0', 'Unit 0.5', 'IPA'],
      },
    ],
    grammar: {
      titleVi: 'Hai động tác nhỏ giải quyết trọn 8 phụ âm "khó nhằn"',
      summaryVi:
        'Nghe có vẻ nhiều nhưng thực ra bạn chỉ cần nhớ đúng 2 động tác: (1) Thấy "th" (/θ, ð/) thì đưa nhẹ đầu lưỡi ra giữa hai răng; (2) Thấy nhóm âm dày (/ʃ, ʒ, tʃ, dʒ/) thì chu hai môi ra phía trước, còn /s, z/ thì kéo khóe miệng hơi cười.',
      vietEnglishTrapVi:
        'Rất nhiều bạn ngại thè lưỡi vì thấy "kỳ kỳ" nên đọc "thank you" thành "thanh kiu" hay "this" thành "dít". Thật ra đầu lưỡi chỉ cần ló ra đúng 2 milimét là đủ — người đối diện còn không thấy rõ, nhưng tiếng phát ra lại nghe chuẩn Tây ngay lập tức!',
      confusedWords: [
        {
          pair: 'she /ʃiː/ — see /siː/',
          explanationVi:
            'she (cô ấy) phải chu môi tròn như ra hiệu "suỵt!"; see (nhìn thấy) kéo khóe miệng cười và xì hơi mảnh.',
        },
        {
          pair: 'three /θriː/ — tree /triː/',
          explanationVi:
            'three (số ba) thè nhẹ đầu lưỡi thổi gió trước; tree (cái cây) đặt lưỡi ở lợi trên bật /t/.',
        },
      ],
      patterns: [
        {
          templateEn: 'Cặp thè lưỡi: /θ/ không rung (think, thank, three) ↔ /ð/ rung cổ (this, that, they)',
          meaningVi: 'Đầu lưỡi chạm khẽ giữa hai hàm răng — một bên thổi gió, một bên rung giọng',
          exampleEn: 'Thank you for this nice lunch.',
          exampleVi: 'Cảm ơn bạn vì bữa trưa ngon miệng này.',
        },
        {
          templateEn: 'Phân biệt cười (/s, z/) vs chu môi (/ʃ, ʒ, tʃ, dʒ/)',
          meaningVi: 'Miệng cười tạo âm mảnh ("sun, zoo"); chu môi tạo âm dày ("she, television, chair, job")',
          exampleEn: 'She usually watches television after lunch.',
          exampleVi: 'Cô ấy thường xem ti vi sau bữa trưa.',
        },
      ],
    },
    listening: [
      {
        id: 's0-05-l1',
        promptEn: 'Listen to the opening sound (/ʃ/ vs /s/): "She is at the shop." Who is at the shop?',
        options: ['A sea bird', 'She (a woman)', 'Three boys'],
        correctIndex: 1,
        transcriptEn: 'She is at the shop.',
        explanationVi:
          'Cả "She" (/ʃiː/) và "shop" (/ʃɒp/) đều bắt đầu bằng âm chu môi dày /ʃ/ — nghĩa là cô ấy đang ở cửa hàng.',
        toeicTag: 'Stage 0 — Phân biệt /ʃ/ và /s/',
      },
      {
        id: 's0-05-l2',
        promptEn: 'Listen carefully to /θ/ and /tʃ/: "We have lunch at three." What time is lunch?',
        options: ['At two', 'At three', 'At six'],
        correctIndex: 1,
        transcriptEn: 'We have lunch at three.',
        explanationVi:
          'Bạn nghe rõ tiếng thổi gió thè lưỡi /θ/ ở "three" (/θriː/ — 3 giờ) và âm bật chu môi /tʃ/ cuối từ "lunch".',
        toeicTag: 'Stage 0 — Nghe âm /θ/ và /tʃ/',
      },
    ],
    reading: [
      {
        id: 's0-05-r1',
        questionEn: 'Look at the IPA /θriː/. Which word does it match?',
        options: ['tree', 'three', 'free'],
        correctIndex: 1,
        explanationVi:
          'Ký hiệu /θ/ là âm "th" thè lưỡi thổi gió — ghép với /riː/ tạo thành "three" (số ba).',
        toeicTag: 'Stage 0 — Đọc phiên âm IPA',
      },
      {
        id: 's0-05-r2',
        passageEn: 'QUICK NOTE\nShe has a new job at the orange juice shop.\nLunch break is at 12:30.',
        questionEn: 'Where is her new job?',
        options: ['At a fish ship.', 'At the orange juice shop.', 'At the zoo.'],
        correctIndex: 1,
        explanationVi:
          'Ghi chú nói rõ "a new job at the orange juice shop" — cửa hàng nước cam (luyện trọn 3 âm /dʒ/ liên tiếp: job, orange, juice!).',
        toeicTag: 'Stage 0 — Đọc ghi chú ngắn',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu thật ngắn bày tỏ bạn thích công việc này, có dùng đủ 2 từ "this" và "job".',
      contextEn: 'Beginner practice: write a simple sentence about a job you like.',
      requiredKeywords: ['this', 'job'],
      sampleAnswerEn: 'I like this new job.',
      toeicTag: 'Stage 0 — Ghép câu sơ khai',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc chậm rãi câu sau — nhớ thè nhẹ lưỡi ở "Thank" và "this", chu môi ở "she", "lunch" và "job" nhé!',
      targetText: 'Thank you! She likes this lunch and her new job.',
      pronunciationFocusVi:
        'Đưa đầu lưỡi nhẹ cho /θ/ ("Thank") và /ð/ ("this"); chu môi rõ ở /ʃ/ ("She"), /tʃ/ ("lunch") và /dʒ/ ("job").',
      toeicTag: 'Stage 0 — Luyện phụ âm đặc biệt',
    },
  },
  {
    id: 's0-06',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 6,
    kind: 'lesson',
    unitLabel: 'Unit 0.6',
    titleVi: 'Phụ âm mũi/lỏng & Trọng âm từ (ˈ)',
    subtitleVi:
      'Hoàn tất 8 phụ âm cuối cùng trong bảng 44 âm và biết cách tự tra – tự đọc bất kỳ từ mới nào nhờ dấu trọng âm ˈ',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'Nasals, Liquids, Glides (/m,n,ŋ,l,r,h,w,j/) & Word Stress (ˈ)',
    vocabTopicEn: 'Reading Any IPA Dictionary Entry with Confidence',
    ipaFocusSymbols: ['m', 'n', 'ŋ', 'l', 'r', 'h', 'w', 'j'],
    vocab: [
      {
        frontEn: 'morning',
        backVi: 'buổi sáng',
        phonetic: '/ˈmɔː.nɪŋ/',
        stressGuide: 'MOR-ning (nhấn âm 1)',
        pronunciationTipVi:
          'Dấu ˈ đứng trước "mɔː" nên đọc to và rõ "MOR", hạ nhẹ giọng ở "ning" với âm mũi /ŋ/ gọn gàng.',
        exampleEn: 'Good morning, everyone!',
        exampleVi: 'Chào buổi sáng mọi người!',
        cefrLevel: 'A0',
        topic: 'Reading Any IPA Dictionary Entry with Confidence',
        tags: ['Stage 0', 'Unit 0.6', 'IPA'],
      },
      {
        frontEn: 'water',
        backVi: 'nước uống',
        phonetic: '/ˈwɔː.tə/',
        stressGuide: 'WAW-tơ (chu môi /w/, nhấn âm 1)',
        pronunciationTipVi:
          'Chu môi thật tròn cho /w/ rồi mở sang "o" dài, âm thứ hai là /ə/ nên đọc thật nhẹ.',
        exampleEn: 'I drink warm water every morning.',
        exampleVi: 'Tôi uống nước ấm vào mỗi buổi sáng.',
        cefrLevel: 'A0',
        topic: 'Reading Any IPA Dictionary Entry with Confidence',
        tags: ['Stage 0', 'Unit 0.6', 'IPA'],
      },
      {
        frontEn: 'read',
        backVi: 'đọc (sách, báo)',
        phonetic: '/riːd/',
        stressGuide: 'REED (chu môi cuộn lưỡi /r/)',
        pronunciationTipVi:
          'Hơi chu môi và cuộn đầu lưỡi nhẹ (không rung mạnh như chữ "r" tiếng Việt), giữ /iː/ dài rồi bật /d/.',
        exampleEn: 'I read a short book at night.',
        exampleVi: 'Tôi đọc một quyển sách ngắn vào buổi tối.',
        cefrLevel: 'A0',
        topic: 'Reading Any IPA Dictionary Entry with Confidence',
        tags: ['Stage 0', 'Unit 0.6', 'IPA'],
      },
      {
        frontEn: 'yellow',
        backVi: 'màu vàng',
        phonetic: '/ˈjel.əʊ/',
        stressGuide: 'YEL-lâu (âm /j/ đọc là y)',
        pronunciationTipVi:
          'Ký hiệu /j/ trong IPA đọc là "y" (YEL-lâu), nhấn rõ âm đầu rồi chu nhẹ môi ở đuôi /əʊ/.',
        exampleEn: 'She has a yellow bag.',
        exampleVi: 'Cô ấy có một chiếc túi màu vàng.',
        cefrLevel: 'A0',
        topic: 'Reading Any IPA Dictionary Entry with Confidence',
        tags: ['Stage 0', 'Unit 0.6', 'IPA'],
      },
      {
        frontEn: 'happy',
        backVi: 'vui vẻ, hạnh phúc',
        phonetic: '/ˈhæp.i/',
        stressGuide: 'HAP-pi (nhấn âm 1)',
        pronunciationTipVi:
          'Hà hơi nhẹ ở /h/, mở to hàm cho /æ/ ở âm đầu mạnh, rồi hạ giọng nhẹ xuống "pi".',
        exampleEn: 'We are very happy today.',
        exampleVi: 'Hôm nay chúng tôi rất vui.',
        cefrLevel: 'A0',
        topic: 'Reading Any IPA Dictionary Entry with Confidence',
        tags: ['Stage 0', 'Unit 0.6', 'IPA'],
      },
    ],
    grammar: {
      titleVi: 'Dấu trọng âm (ˈ): Công thức 3 bước đọc mọi từ lạ trong từ điển',
      summaryVi:
        'Chúc mừng bạn đã đi hết cả 44 âm IPA! Để tự đọc được một từ tiếng Anh hoàn toàn xa lạ trên từ điển, bạn chỉ cần làm 3 bước: (1) Tìm dấu phẩy trên ˈ — âm tiết đứng NGAY SAU dấu đó phải đọc to hơn, cao hơn và dài hơn một chút; (2) Các âm còn lại đọc nhẹ, thấp giọng (nhất là chỗ có /ə/); (3) Nhớ đọc ký hiệu /j/ là "y" (như "yes, you, yellow") chứ không phải "gi".',
      vietEnglishTrapVi:
        'Tiếng Việt có 6 thanh điệu nên mỗi chữ đứng đều nhau, còn tiếng Anh lại có nhịp lên – xuống theo trọng âm. Nếu đọc "MOR-NING" to đều cả hai âm hoặc nhấn nhầm sang âm sau ("mò-NING"), người nghe sẽ phải mất vài giây mới đoán ra bạn đang nói từ gì.',
      confusedWords: [
        {
          pair: 'IPA /j/ (yes, yellow) — IPA /dʒ/ (job, juice)',
          explanationVi:
            'Trong bảng IPA, /j/ là âm "y" mềm ("yes" /jes/); còn âm "gi" chu môi viết là /dʒ/ ("job" /dʒɒb/). Đừng nhầm mặt chữ nhé!',
        },
        {
          pair: 'light /laɪt/ — right /raɪt/',
          explanationVi:
            'light chạm đầu lưỡi lên lợi sau răng trên (/l/); right chu nhẹ môi và cuộn lưỡi không chạm vòm miệng (/r/).',
        },
      ],
      patterns: [
        {
          templateEn: 'Nhấn âm 1 (ˈ ở đầu): /ˈmɔː.nɪŋ/ (MOR-ning), /ˈwɔː.tə/ (WAW-tơ), /ˈhæp.i/ (HAP-pi)',
          meaningVi: 'Đọc mạnh – rõ âm đầu, thả nhẹ giọng xuống âm sau',
          exampleEn: 'Good morning! Here is your warm water.',
          exampleVi: 'Chào buổi sáng! Nước ấm của bạn đây.',
        },
        {
          templateEn: 'Nhấn âm 2 (ˈ ở giữa): /əˈbaʊt/ (ơ-BAUT), /həˈləʊ/ (hơ-LÂU)',
          meaningVi: 'Lướt thật nhẹ âm đầu rồi đẩy giọng rõ ràng vào âm đứng sau dấu ˈ',
          exampleEn: 'Hello! Tell me about your morning.',
          exampleVi: 'Xin chào! Kể cho tôi nghe về buổi sáng của bạn đi.',
        },
      ],
    },
    listening: [
      {
        id: 's0-06-l1',
        promptEn: 'Listen to the word stress in "MOR-ning" (/ˈmɔː.nɪŋ/): "Good morning! I need some water." Which syllable is stronger?',
        options: ['The first syllable (MOR)', 'The second syllable (ning)', 'Both are silent'],
        correctIndex: 0,
        transcriptEn: 'Good morning! I need some water.',
        explanationVi:
          'Dấu ˈ đứng trước /mɔː/ nên âm đầu "MOR" được nhấn cao và rõ hơn hẳn, còn "ning" hạ giọng nhẹ kết thúc bằng âm mũi /ŋ/.',
        toeicTag: 'Stage 0 — Nghe trọng âm từ',
      },
      {
        id: 's0-06-l2',
        promptEn: 'Listen carefully to /j/ and /r/: "Yes, I read a yellow book." What color is the book?',
        options: ['Red', 'Yellow', 'Blue'],
        correctIndex: 1,
        transcriptEn: 'Yes, I read a yellow book.',
        explanationVi:
          'Cả "Yes" (/jes/) và "yellow" (/ˈjel.əʊ/) đều bắt đầu bằng âm /j/ lướt nhẹ như "y" — quyển sách có màu vàng.',
        toeicTag: 'Stage 0 — Phân biệt /j/, /r/, /l/',
      },
    ],
    reading: [
      {
        id: 's0-06-r1',
        questionEn: 'Look at the dictionary entry /ˈhæp.i/. Where does the stress mark (ˈ) tell you to put the main stress?',
        options: ['On the first syllable (HAP).', 'On the second syllable (pi).', 'Do not stress any syllable.'],
        correctIndex: 0,
        explanationVi:
          'Quy tắc tra từ điển rất đơn giản: dấu ˈ đứng ngay trước âm tiết nào thì nhấn mạnh vào âm tiết đó — ở đây là âm đầu "HAP".',
        toeicTag: 'Stage 0 — Đọc dấu trọng âm IPA',
      },
      {
        id: 's0-06-r2',
        passageEn: 'MORNING CARD\nGood morning! Drink warm water, read one short page, and have a happy day.',
        questionEn: 'What are you encouraged to drink in the morning?',
        options: ['Cold milk.', 'Warm water.', 'Orange juice.'],
        correctIndex: 1,
        explanationVi:
          'Tấm thẻ viết "Drink warm water" — hãy uống nước ấm vào buổi sáng.',
        toeicTag: 'Stage 0 — Đọc thông điệp ngắn',
      },
    ],
    writing: {
      promptVi:
        'Viết 1–2 câu ngắn gửi lời chào buổi sáng và nói bạn thấy vui hôm nay, dùng đủ 2 từ "morning" và "happy".',
      contextEn: 'Beginner practice: write a friendly morning greeting.',
      requiredKeywords: ['morning', 'happy'],
      sampleAnswerEn: 'Good morning! I am very happy today.',
      toeicTag: 'Stage 0 — Ghép câu sơ khai',
    },
    speaking: {
      taskType: 'read_aloud',
      instructionVi:
        'Đọc tự nhiên câu chào buổi sáng dưới đây — nhấn rõ vào âm đầu của "MOR-ning", "WAW-ter" và "HAP-py".',
      targetText: 'Good morning! I drink warm water and I am happy today.',
      pronunciationFocusVi:
        'Chu môi /w/ ở "warm water", nhấn mạnh âm đầu "MOR-ning", "WAW-ter", "HAP-py" và hạ nhẹ giọng ở âm sau.',
      toeicTag: 'Stage 0 — Luyện trọng âm từ',
    },
  },
  {
    id: 's0-07',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 7,
    kind: 'lesson',
    unitLabel: 'Unit 0.7',
    titleVi: 'Ghép câu sơ khai đầu tiên (I am / He is / We are)',
    subtitleVi:
      'Làm chủ 7 đại từ nhân xưng cùng động từ nối am / is / are để tự tin giới thiệu bản thân trong 3 câu siêu ngắn',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'Subject Pronouns (I, you, we, they, he, she, it) + Verb To Be (am / is / are)',
    vocabTopicEn: 'Simple Self-Introduction in 3 Sentences',
    vocab: [
      {
        frontEn: 'name',
        backVi: 'tên',
        phonetic: '/neɪm/',
        stressGuide: 'NAME (lướt ê → i + mím môi)',
        pronunciationTipVi:
          'Lướt mượt nguyên âm đôi /eɪ/ rồi khép hai môi lại cho âm /m/ ở cuối — đừng đọc thành "nêm" cứng.',
        exampleEn: 'My name is Minh.',
        exampleVi: 'Tên tôi là Minh.',
        cefrLevel: 'A0',
        topic: 'Simple Self-Introduction in 3 Sentences',
        tags: ['Stage 0', 'Unit 0.7', 'Basics'],
      },
      {
        frontEn: 'from',
        backVi: 'đến từ (quê quán, nơi xuất phát)',
        phonetic: '/frɒm/',
        stressGuide: 'FROM (răng-môi /f/ + /r/ + mím /m/)',
        pronunciationTipVi:
          'Thổi nhẹ /f/ nối liền vào /r/ cuộn lưỡi, cuối từ khép môi cho /m/.',
        exampleEn: 'I am from Vietnam.',
        exampleVi: 'Tôi đến từ Việt Nam.',
        cefrLevel: 'A0',
        topic: 'Simple Self-Introduction in 3 Sentences',
        tags: ['Stage 0', 'Unit 0.7', 'Basics'],
      },
      {
        frontEn: 'student',
        backVi: 'học sinh, sinh viên, người học',
        phonetic: '/ˈstjuː.dənt/',
        stressGuide: 'STYOO-đơnt (nhấn âm 1)',
        pronunciationTipVi:
          'Xì nhẹ /s/ nối /t/, nhấn rõ âm đầu, âm sau hạ giọng nhẹ với /ə/ và bật khẽ /t/ ở cuối.',
        exampleEn: 'She is a new student.',
        exampleVi: 'Cô ấy là một học viên mới.',
        cefrLevel: 'A0',
        topic: 'Simple Self-Introduction in 3 Sentences',
        tags: ['Stage 0', 'Unit 0.7', 'Basics'],
      },
      {
        frontEn: 'worker',
        backVi: 'nhân viên, người đi làm',
        phonetic: '/ˈwɜː.kə/',
        stressGuide: 'WƠR-kơ (nhấn âm 1)',
        pronunciationTipVi:
          'Chu môi /w/ nối âm "ơ" dài /ɜː/ ở âm đầu mạnh, đuôi "kơ" đọc thật nhẹ.',
        exampleEn: 'I am an office worker.',
        exampleVi: 'Tôi là nhân viên văn phòng.',
        cefrLevel: 'A0',
        topic: 'Simple Self-Introduction in 3 Sentences',
        tags: ['Stage 0', 'Unit 0.7', 'Basics'],
      },
      {
        frontEn: 'friend',
        backVi: 'người bạn',
        phonetic: '/frend/',
        stressGuide: 'FREND (đủ âm cuối /d/)',
        pronunciationTipVi:
          'Đọc gọn âm /e/ ở giữa và chạm nhẹ đầu lưỡi kết thúc bằng /d/ — đừng bỏ mất đuôi thành "phen".',
        exampleEn: 'He is my good friend.',
        exampleVi: 'Anh ấy là bạn thân của tôi.',
        cefrLevel: 'A0',
        topic: 'Simple Self-Introduction in 3 Sentences',
        tags: ['Stage 0', 'Unit 0.7', 'Basics'],
      },
    ],
    grammar: {
      titleVi: 'Động từ "to be" (am / is / are) — Cầu nối bắt buộc của câu tiếng Anh',
      summaryVi:
        'Chỉ cần nhớ đúng 3 nhóm ghép cặp, bạn đã đặt được hàng trăm câu tiếng Anh chuẩn ngữ pháp:\n• I đi một mình với am → I am...\n• He / She / It (1 người, 1 vật) đi với is → She is...\n• You / We / They (bạn, chúng tôi, họ) đi với are → We are...',
      vietEnglishTrapVi:
        'Trong tiếng Việt ta nói "Tôi vui" hay "Anh ấy từ Hà Nội" không cần từ nối, nên người mới học hay viết thiếu thành "I happy" hay "He from Hanoi". Hãy nhớ: trong tiếng Anh, giữa chủ ngữ và tên/nghề/nơi chốn/tính từ LUÔN phải có am, is hoặc are!',
      confusedWords: [
        {
          pair: 'I am / I’m — He is / He’s — We are / We’re',
          explanationVi:
            'Dạng viết tắt ("I’m, He’s, We’re") có nghĩa giống hệt dạng đầy đủ, chỉ đọc nhanh và thân mật hơn khi nói chuyện.',
        },
        {
          pair: 'he (anh ấy) — she (cô ấy) — it (nó / vật đó)',
          explanationVi:
            'Tiếng Việt hay gọi chung là "nó" hoặc "bạn ấy", nhưng tiếng Anh phân biệt rõ nam (he), nữ (she) và đồ vật/con vật (it).',
        },
      ],
      patterns: [
        {
          templateEn: 'Công thức giới thiệu 3 câu: My name is [tên]. I am from [nơi]. I am a [nghề].',
          meaningVi: 'Bộ 3 câu "cứu cánh" khi gặp người nước ngoài lần đầu',
          exampleEn: 'My name is Lan. I am from Hue. I am a worker.',
          exampleVi: 'Tên tôi là Lan. Tôi đến từ Huế. Tôi là người đi làm.',
        },
        {
          templateEn: 'He / She / It + is + [tên / tính từ]  |  You / We / They + are + [tính từ]',
          meaningVi: 'Giới thiệu bạn bè, đồng nghiệp hoặc nói về cảm xúc',
          exampleEn: 'He is my friend. We are very happy.',
          exampleVi: 'Anh ấy là bạn của tôi. Chúng tôi rất vui.',
        },
      ],
    },
    listening: [
      {
        id: 's0-07-l1',
        promptEn: 'Listen to the short introduction: "Hi! My name is Hoa. I am from Da Nang." Where is Hoa from?',
        options: ['Hanoi', 'Da Nang', 'Ho Chi Minh City'],
        correctIndex: 1,
        transcriptEn: 'Hi! My name is Hoa. I am from Da Nang.',
        explanationVi:
          'Hoa giới thiệu rất gọn theo đúng mẫu bài học: "My name is Hoa. I am from Da Nang."',
        toeicTag: 'Stage 0 — Nghe giới thiệu bản thân',
      },
      {
        id: 's0-07-l2',
        promptEn: 'Listen to the sentence: "They are my friends. They are students." Who are they?',
        options: ['Office workers', 'Teachers', 'Students'],
        correctIndex: 2,
        transcriptEn: 'They are my friends. They are students.',
        explanationVi:
          'Người nói dùng "They are..." (họ là...) và nhấn rõ từ "students" (học sinh/sinh viên).',
        toeicTag: 'Stage 0 — Nghe am/is/are',
      },
    ],
    reading: [
      {
        id: 's0-07-r1',
        questionEn: 'Choose the right word to complete the sentence: "She _____ a nice friend."',
        options: ['am', 'is', 'are'],
        correctIndex: 1,
        explanationVi:
          'Chủ ngữ là "She" (cô ấy — 1 người) nên luôn đi với "is": She is a nice friend.',
        toeicTag: 'Stage 0 — Ghép am/is/are',
      },
      {
        id: 's0-07-r2',
        passageEn: 'HELLO CARD\nHi! I am Nam.\nI am from Vietnam.\nI am an office worker. Nice to meet you!',
        questionEn: 'What is Nam’s job?',
        options: ['A student.', 'An office worker.', 'A teacher.'],
        correctIndex: 1,
        explanationVi:
          'Dòng thứ ba ghi rõ "I am an office worker" — Nam là nhân viên văn phòng.',
        toeicTag: 'Stage 0 — Đọc thẻ giới thiệu',
      },
    ],
    writing: {
      promptVi:
        'Hãy tự giới thiệu bản thân bằng 2 câu siêu ngắn (tên bạn và nơi bạn đến từ), dùng đủ 2 từ "name" và "from".',
      contextEn: 'Beginner practice: introduce your name and hometown in 2 short sentences.',
      requiredKeywords: ['name', 'from'],
      sampleAnswerEn: 'My name is Nam. I am from Vietnam.',
      toeicTag: 'Stage 0 — Tự giới thiệu bản thân',
    },
    speaking: {
      taskType: 'respond',
      instructionVi:
        'Hãy bấm ghi âm và giới thiệu bản thân thật tự nhiên bằng 3 câu ngắn theo mẫu: tên bạn, quê bạn và bạn là học viên hay người đi làm.',
      targetText: 'Hi! What is your name, and where are you from?',
      sampleResponseEn: 'Hi! My name is Minh. I am from Vietnam. I am a worker.',
      pronunciationFocusVi:
        'Nhớ giữ đủ động từ "am / is" và đọc rõ âm cuối /m/ trong "name", "am", "from".',
      toeicTag: 'Stage 0 — Phản xạ giới thiệu',
    },
  },
  {
    id: 's0-08',
    trackId: APP_DEFAULTS.TRACK_ID,
    stageId: 'stage-0',
    order: 8,
    kind: 'lesson',
    unitLabel: 'Unit 0.8',
    titleVi: 'Câu hỏi & cụm sinh tồn sơ khai (Bridge to Stage 1)',
    subtitleVi:
      'Dùng chuẩn this/that, a/an/the và 3 câu sinh tồn "What is this?", "I need...", "Excuse me" để sẵn sàng bước vào Chặng 1',
    cefrLevel: 'A0',
    estimatedMinutes: 6,
    grammarFocusEn: 'Demonstratives (this/that), Articles (a/an/the) & Basic Survival Phrases',
    vocabTopicEn: 'Polite Questions & Everyday Survival Requests',
    vocab: [
      {
        frontEn: 'excuse me',
        backVi: 'xin lỗi cho tôi hỏi / phiền một chút ạ',
        phonetic: '/ɪkˈskjuːz miː/',
        stressGuide: 'ik-SKYOOZ mi (nhấn SKYOOZ)',
        pronunciationTipVi:
          'Bắt đầu nhẹ ở "ik", nhấn rõ "SKYOOZ" với âm cuối /z/ rung nhẹ rồi nối sang "mi".',
        exampleEn: 'Excuse me, what is this?',
        exampleVi: 'Xin lỗi cho tôi hỏi, đây là cái gì vậy ạ?',
        cefrLevel: 'A0',
        topic: 'Polite Questions & Everyday Survival Requests',
        tags: ['Stage 0', 'Unit 0.8', 'Survival'],
      },
      {
        frontEn: 'need',
        backVi: 'cần',
        phonetic: '/niːd/',
        stressGuide: 'NEED (i dài + bật nhẹ /d/)',
        pronunciationTipVi:
          'Kéo dài âm /iː/ rõ ràng rồi chạm đầu lưỡi bật nhẹ /d/ ở cuối.',
        exampleEn: 'I need a pen, please.',
        exampleVi: 'Làm ơn cho tôi xin một cây bút.',
        cefrLevel: 'A0',
        topic: 'Polite Questions & Everyday Survival Requests',
        tags: ['Stage 0', 'Unit 0.8', 'Survival'],
      },
      {
        frontEn: 'help',
        backVi: 'sự giúp đỡ / giúp đỡ',
        phonetic: '/help/',
        stressGuide: 'HELP (chạm lưỡi /l/ + bật /p/)',
        pronunciationTipVi:
          'Đọc xong âm /e/, đưa đầu lưỡi chạm lợi trên cho /l/ rồi mím môi bật nhẹ /p/ cuối từ.',
        exampleEn: 'Excuse me, I need help.',
        exampleVi: 'Xin lỗi, tôi cần giúp đỡ một chút ạ.',
        cefrLevel: 'A0',
        topic: 'Polite Questions & Everyday Survival Requests',
        tags: ['Stage 0', 'Unit 0.8', 'Survival'],
      },
      {
        frontEn: 'please',
        backVi: 'làm ơn, vui lòng',
        phonetic: '/pliːz/',
        stressGuide: 'PLEEZ (i dài + rung /z/)',
        pronunciationTipVi:
          'Bật nhẹ /p/ nối /l/, kéo dài /iː/ và kết thúc bằng tiếng rung nhẹ /z/ (không phải /s/).',
        exampleEn: 'A cup of water, please.',
        exampleVi: 'Cho tôi một cốc nước với ạ.',
        cefrLevel: 'A0',
        topic: 'Polite Questions & Everyday Survival Requests',
        tags: ['Stage 0', 'Unit 0.8', 'Survival'],
      },
      {
        frontEn: 'thank you',
        backVi: 'cảm ơn bạn',
        phonetic: '/ˈθæŋk juː/',
        stressGuide: 'THÆNGK yoo (thè lưỡi /θ/)',
        pronunciationTipVi:
          'Áp dụng ngay âm /θ/ đã học: thè nhẹ đầu lưỡi thổi gió ở "Thank", nối êm sang "you" (/juː/).',
        exampleEn: 'Thank you for your help!',
        exampleVi: 'Cảm ơn bạn đã giúp tôi nhé!',
        cefrLevel: 'A0',
        topic: 'Polite Questions & Everyday Survival Requests',
        tags: ['Stage 0', 'Unit 0.8', 'Survival'],
      },
    ],
    grammar: {
      titleVi: 'Bộ công cụ mở lời: this / that, a / an / the và 3 câu hỏi sinh tồn',
      summaryVi:
        'Chỉ cần nắm 2 quy tắc nhỏ này là bạn tự tin giao tiếp những tình huống cơ bản nhất:\n• Chỉ đồ vật: this = cái này (ở gần tầm tay), that = cái kia (ở xa hơn).\n• Mạo từ: a / an = "một cái" (dùng an trước từ bắt đầu bằng âm nguyên âm như an apple, an office; còn lại dùng a); the = "cái đó" khi cả hai người đều biết đang nói đến vật nào.',
      vietEnglishTrapVi:
        'Người mới học tiếng Anh rất hay quên dùng "a / an" trước danh từ số ít ("I need pen" thay vì "I need a pen") hoặc dùng "Sorry" khi muốn nhờ ai đó. Nhớ nhé: muốn mở lời nhờ giúp hay hỏi đường thì dùng "Excuse me", còn làm sai gì mới nói "Sorry"!',
      confusedWords: [
        {
          pair: 'a cup / a book — an apple / an orange',
          explanationVi:
            'a đi với phụ âm (a cup, a desk); an đi với âm nguyên âm u, e, o, a, i để dễ nối hơi hơn (an orange, an office).',
        },
        {
          pair: 'Excuse me — Sorry',
          explanationVi:
            'Excuse me dùng để lịch sự thu hút sự chú ý ("Cho tôi hỏi chút..."); Sorry dùng để xin lỗi khi mình làm phiền hoặc mắc lỗi.',
        },
      ],
      patterns: [
        {
          templateEn: 'Excuse me, what is this / that?  →  This is a / an [đồ vật].',
          meaningVi: 'Hỏi tên một đồ vật ở gần (this) hoặc ở xa (that)',
          exampleEn: 'Excuse me, what is that? — That is an office key.',
          exampleVi: 'Cho tôi hỏi, cái kia là gì vậy ạ? — Đó là chìa khóa văn phòng.',
        },
        {
          templateEn: 'Excuse me, I need [a / an / the + đồ vật], please.',
          meaningVi: 'Nhờ lấy giúp đồ hoặc yêu cầu lịch sự ở quán ăn, văn phòng',
          exampleEn: 'Excuse me, I need a menu, please. Thank you!',
          exampleVi: 'Cho tôi xin thực đơn với ạ. Cảm ơn bạn!',
        },
      ],
    },
    listening: [
      {
        id: 's0-08-l1',
        promptEn: 'Listen to the polite question: "Excuse me, what is this?" — "That is a lunch menu." What is the item?',
        options: ['A lunch menu', 'A blue pen', 'A room key'],
        correctIndex: 0,
        transcriptEn: 'A: Excuse me, what is this? — B: That is a lunch menu.',
        explanationVi:
          'Câu mở đầu bằng "Excuse me, what is this?" và đáp án cho biết đó là "a lunch menu" (thực đơn bữa trưa — cầu nối sang ngay Bài 1 của Chặng 1!).',
        toeicTag: 'Stage 0 — Nghe câu hỏi sinh tồn',
      },
      {
        id: 's0-08-l2',
        promptEn: 'Listen to the request: "Excuse me, I need an orange and a cup of water, please." What does the speaker need?',
        options: ['A book and a pen.', 'An orange and a cup of water.', 'A hot cup of tea.'],
        correctIndex: 1,
        transcriptEn: 'Excuse me, I need an orange and a cup of water, please.',
        explanationVi:
          'Bạn nghe rõ mẫu câu "I need..." kèm "an orange" (dùng an trước nguyên âm) và "a cup of water".',
        toeicTag: 'Stage 0 — Nghe yêu cầu lịch sự',
      },
    ],
    reading: [
      {
        id: 's0-08-r1',
        questionEn: 'Choose the right article: "I have _____ orange in my bag."',
        options: ['a', 'an', 'am'],
        correctIndex: 1,
        explanationVi:
          'Từ "orange" bắt đầu bằng nguyên âm /ɒ/ nên ta dùng "an" → "an orange" để đọc nối miệng cho mượt.',
        toeicTag: 'Stage 0 — Chọn mạo từ a/an',
      },
      {
        id: 's0-08-r2',
        passageEn: 'FRONT DESK\nGuest: Excuse me. I need help.\nStaff: Sure! What do you need?\nGuest: That blue book on the desk, please.\nStaff: Here you are!\nGuest: Thank you!',
        questionEn: 'What does the guest ask for?',
        options: ['A cup of tea.', 'That blue book on the desk.', 'A new phone.'],
        correctIndex: 1,
        explanationVi:
          'Khách lịch sự mở lời bằng "Excuse me. I need help." rồi chỉ vào "That blue book on the desk, please." (quyển sách xanh ở trên bàn kia).',
        toeicTag: 'Stage 0 — Đọc hội thoại ngắn',
      },
    ],
    writing: {
      promptVi:
        'Viết 1 câu lịch sự nhờ ai đó lấy giúp bạn một thứ gì đó (như nước, bút hoặc thực đơn), dùng đủ 2 cụm "excuse me" và "need".',
      contextEn: 'Beginner practice: make a polite request using "Excuse me" and "I need...".',
      requiredKeywords: ['excuse me', 'need'],
      sampleAnswerEn: 'Excuse me, I need a cup of water, please.',
      toeicTag: 'Stage 0 — Viết câu sinh tồn',
    },
    speaking: {
      taskType: 'respond',
      instructionVi:
        'Tưởng tượng bạn đang ở quán cà phê hoặc quầy lễ tân: hãy mở lời bằng "Excuse me", nói thứ bạn cần với "I need..." và kết thúc bằng "please".',
      targetText: 'Hello! How can I help you today?',
      sampleResponseEn: 'Excuse me, I need a cup of tea and a menu, please. Thank you!',
      pronunciationFocusVi:
        'Đọc mượt "ik-SKYOOZ mi", giữ âm /iː/ dài ở "need" và "please", rồi thè nhẹ lưỡi ở "Thank you".',
      toeicTag: 'Stage 0 — Phản xạ sinh tồn',
    },
  },
];
