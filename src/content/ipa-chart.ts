import type { IpaSound } from '@/content/schema';

export const IPA_SOUNDS: IpaSound[] = [
  // =========================================================================
  // 12 MONOPHTHONGS (Nguyên âm đơn)
  // =========================================================================
  {
    symbol: 'iː',
    group: 'monophthong',
    labelVi: 'Âm /iː/ — "i" dài, kéo căng khóe miệng',
    mouthGuideVi:
      'Kéo hai khóe miệng sang ngang như đang mỉm cười nhẹ, đầu lưỡi hơi nâng lên gần vòm miệng rồi ngân âm "i" dài và chắc hơn tiếng Việt một nhịp.',
    vietTipVi:
      'Đừng đọc ngắn cụt thành "i" kiểu Việt vì rất dễ biến "sheep" (con cừu) thành "ship" (con tàu). Hãy giữ miệng cười suốt lúc kéo dài âm.',
    pairWith: 'ɪ',
    examples: [
      { word: 'sheep', phonetic: '/ʃiːp/', meaningVi: 'con cừu' },
      { word: 'see', phonetic: '/siː/', meaningVi: 'nhìn thấy' },
      { word: 'tea', phonetic: '/tiː/', meaningVi: 'trà' },
    ],
  },
  {
    symbol: 'ɪ',
    group: 'monophthong',
    labelVi: 'Âm /ɪ/ — "i" ngắn, thả lỏng miệng',
    mouthGuideVi:
      'Thả lỏng hoàn toàn môi và lưỡi, mở miệng hé tự nhiên rồi bật một tiếng rất ngắn nằm giữa "i" và "ư" — nghe gọn, dứt khoát.',
    vietTipVi:
      'Nhiều bạn đọc "sit" hay "ship" y hệt "i" tiếng Việt. Bí quyết là đừng cười, cứ để môi buông lỏng rồi phát âm thật nhanh.',
    pairWith: 'iː',
    examples: [
      { word: 'ship', phonetic: '/ʃɪp/', meaningVi: 'con tàu' },
      { word: 'sit', phonetic: '/sɪt/', meaningVi: 'ngồi xuống' },
      { word: 'milk', phonetic: '/mɪlk/', meaningVi: 'sữa' },
    ],
  },
  {
    symbol: 'uː',
    group: 'monophthong',
    labelVi: 'Âm /uː/ — "u" dài, chu môi tròn',
    mouthGuideVi:
      'Chu hai môi về phía trước tạo thành lỗ tròn nhỏ như đang huýt sáo, đẩy nhẹ lưỡi về sau và ngân âm "u" dài, đều hơi.',
    vietTipVi:
      'Nếu không chu môi đủ tròn, "food" sẽ nghe lơ lớ giống "foot". Hãy nhìn gương thấy môi nhô hẳn ra trước là chuẩn.',
    pairWith: 'ʊ',
    examples: [
      { word: 'food', phonetic: '/fuːd/', meaningVi: 'đồ ăn' },
      { word: 'blue', phonetic: '/bluː/', meaningVi: 'màu xanh dương' },
      { word: 'room', phonetic: '/ruːm/', meaningVi: 'căn phòng' },
    ],
  },
  {
    symbol: 'ʊ',
    group: 'monophthong',
    labelVi: 'Âm /ʊ/ — "u" ngắn, hơi nghiêng về "ư"',
    mouthGuideVi:
      'Môi chỉ hơi khum tròn nhẹ và thả lỏng (không chu nhọn), đẩy một hơi ngắn gọn nằm giữa "u" và "ư" trong cổ họng.',
    vietTipVi:
      'Rất nhiều người đọc "book" hay "good" kéo dài thành "buúc / guút". Nhớ thả lỏng môi và ngắt âm thật gọn ngay lập tức.',
    pairWith: 'uː',
    examples: [
      { word: 'foot', phonetic: '/fʊt/', meaningVi: 'bàn chân' },
      { word: 'book', phonetic: '/bʊk/', meaningVi: 'quyển sách' },
      { word: 'good', phonetic: '/gʊd/', meaningVi: 'tốt, ngon' },
    ],
  },
  {
    symbol: 'e',
    group: 'monophthong',
    labelVi: 'Âm /e/ — "e" ngắn, mở miệng vừa phải',
    mouthGuideVi:
      'Mở hàm ở mức trung bình, khóe miệng hơi kéo nhẹ sang hai bên rồi phát ra âm "e" ngắn, gọn, gần giống "e" tiếng Việt nhưng dứt khoát hơn.',
    vietTipVi:
      'Giữ miệng mở vừa thôi để phân biệt với âm /æ/ mở to. Nhờ vậy "bed" (giường) sẽ khác hẳn "bad" (tệ).',
    pairWith: 'æ',
    examples: [
      { word: 'bed', phonetic: '/bed/', meaningVi: 'cái giường' },
      { word: 'pen', phonetic: '/pen/', meaningVi: 'cây bút' },
      { word: 'desk', phonetic: '/desk/', meaningVi: 'bàn làm việc' },
    ],
  },
  {
    symbol: 'æ',
    group: 'monophthong',
    labelVi: 'Âm /æ/ — "e bẹt", pha giữa "a" và "e"',
    mouthGuideVi:
      'Hạ hàm dưới xuống thật rộng như sắp đọc chữ "a", đồng thời kéo căng hai khóe miệng sang ngang rồi bật tiếng "e" bẹt ra.',
    vietTipVi:
      'Đây là âm hay làm người Việt ngại mở miệng to, dẫn đến đọc "bad" giống "bed" hay "bag" giống "béc". Cứ mạnh dạn mở rộng hàm là âm tự đúng.',
    pairWith: 'e',
    examples: [
      { word: 'bad', phonetic: '/bæd/', meaningVi: 'tệ, xấu' },
      { word: 'cat', phonetic: '/kæt/', meaningVi: 'con mèo' },
      { word: 'bag', phonetic: '/bæg/', meaningVi: 'cái túi' },
    ],
  },
  {
    symbol: 'ɑː',
    group: 'monophthong',
    labelVi: 'Âm /ɑː/ — "a" dài, mở sâu trong họng',
    mouthGuideVi:
      'Hạ hàm dưới sâu, mở miệng thoải mái như lúc bác sĩ bảo "há miệng nói a", hạ thấp cuống lưỡi và ngân âm "a" trầm, dài.',
    vietTipVi:
      'Âm này sâu và trầm hơn chữ "a" sáng của tiếng Việt. Đừng đọc quá ngắn để khỏi lẫn "heart" (trái tim) với "hut" (túp lều).',
    pairWith: 'ʌ',
    examples: [
      { word: 'car', phonetic: '/kɑː/', meaningVi: 'xe ô tô' },
      { word: 'park', phonetic: '/pɑːk/', meaningVi: 'công viên' },
      { word: 'father', phonetic: '/ˈfɑː.ðə/', meaningVi: 'bố, cha' },
    ],
  },
  {
    symbol: 'ʌ',
    group: 'monophthong',
    labelVi: 'Âm /ʌ/ — "ă" ngắn, bật gọn từ bụng',
    mouthGuideVi:
      'Mở miệng vừa phải, thả lỏng lưỡi ở giữa miệng rồi bật một tiếng thật ngắn gần giống "ă" hoặc "â" trong tiếng Việt.',
    vietTipVi:
      'Người Việt hay nhìn mặt chữ "u" trong "cup", "bus" rồi đọc thành "cúp", "bút". Thực ra chúng dùng âm /ʌ/ rất gọn, nghe gần "cắp", "bắt".',
    pairWith: 'ɑː',
    examples: [
      { word: 'cup', phonetic: '/kʌp/', meaningVi: 'cái cốc, tách' },
      { word: 'bus', phonetic: '/bʌs/', meaningVi: 'xe buýt' },
      { word: 'sun', phonetic: '/sʌn/', meaningVi: 'mặt trời' },
    ],
  },
  {
    symbol: 'ɔː',
    group: 'monophthong',
    labelVi: 'Âm /ɔː/ — "o" dài, tròn sâu',
    mouthGuideVi:
      'Khum hai môi tròn vừa phải và hơi đẩy về trước, hạ nhẹ hàm dưới rồi ngân âm "o" dài, ấm từ phía sau khoang miệng.',
    vietTipVi:
      'Khác với "o" dẹt miệng của tiếng Việt, âm /ɔː/ cần môi tròn hẳn lại và kéo dài thêm một chút để "walk" khác "wok".',
    pairWith: 'ɒ',
    examples: [
      { word: 'door', phonetic: '/dɔː/', meaningVi: 'cánh cửa' },
      { word: 'walk', phonetic: '/wɔːk/', meaningVi: 'đi bộ' },
      { word: 'call', phonetic: '/kɔːl/', meaningVi: 'gọi điện' },
    ],
  },
  {
    symbol: 'ɒ',
    group: 'monophthong',
    labelVi: 'Âm /ɒ/ — "o" ngắn, mở tròn dứt khoát',
    mouthGuideVi:
      'Mở miệng hơi tròn về phía dưới, lưỡi đặt thấp ở phía sau rồi bật một âm "o" thật ngắn, gọn gàng.',
    vietTipVi:
      'Trong tiếng Anh-Mỹ âm này thường mở rộng hơi gần "a" (như "hot" nghe gần "hát"), còn Anh-Anh tròn môi hơn. Điều quan trọng nhất là đọc ngắn, không kéo dài.',
    pairWith: 'ɔː',
    examples: [
      { word: 'hot', phonetic: '/hɒt/', meaningVi: 'nóng' },
      { word: 'box', phonetic: '/bɒks/', meaningVi: 'cái hộp' },
      { word: 'shop', phonetic: '/ʃɒp/', meaningVi: 'cửa hàng' },
    ],
  },
  {
    symbol: 'ɜː',
    group: 'monophthong',
    labelVi: 'Âm /ɜː/ — "ơ" dài, hơi cong lưỡi',
    mouthGuideVi:
      'Để miệng mở hé tự nhiên, kéo lưỡi lùi nhẹ vào giữa khoang miệng (có thể cong nhẹ đầu lưỡi nếu đọc giọng Mỹ) rồi ngân âm "ơ" dài, chắc.',
    vietTipVi:
      'Đừng nhìn chữ "ir / ur / or" trong "bird", "work" mà đọc thành "bi-ớt" hay "uốc". Tất cả đều là một âm "ơ" kéo dài êm tai.',
    pairWith: 'ə',
    examples: [
      { word: 'bird', phonetic: '/bɜːd/', meaningVi: 'con chim' },
      { word: 'work', phonetic: '/wɜːk/', meaningVi: 'làm việc' },
      { word: 'nurse', phonetic: '/nɜːs/', meaningVi: 'y tá' },
    ],
  },
  {
    symbol: 'ə',
    group: 'monophthong',
    labelVi: 'Âm /ə/ — âm "lười" (schwa), siêu nhẹ',
    mouthGuideVi:
      'Thả lỏng hoàn toàn môi, hàm và lưỡi — không gắng sức gì cả — chỉ khẽ thở ra một tiếng "ơ" cực ngắn và nhỏ.',
    vietTipVi:
      'Đây là âm xuất hiện nhiều nhất tiếng Anh ở các âm tiết KHÔNG nhấn trọng âm. Đọc nhẹ lướt qua "a-BOUT", "TEA-cher" giúp câu nói tự nhiên hơn hẳn thay vì nhấn đều từng chữ.',
    pairWith: 'ɜː',
    examples: [
      { word: 'about', phonetic: '/əˈbaʊt/', meaningVi: 'về, khoảng' },
      { word: 'teacher', phonetic: '/ˈtiː.tʃə/', meaningVi: 'giáo viên' },
      { word: 'banana', phonetic: '/bəˈnɑː.nə/', meaningVi: 'quả chuối' },
    ],
  },

  // =========================================================================
  // 8 DIPHTHONGS (Nguyên âm đôi — lướt miệng mượt từ âm 1 sang âm 2)
  // =========================================================================
  {
    symbol: 'eɪ',
    group: 'diphthong',
    labelVi: 'Âm /eɪ/ — lướt từ "ê" sang "i"',
    mouthGuideVi:
      'Bắt đầu bằng miệng mở vừa của âm /e/, rồi khép nhẹ hàm và nâng lưỡi lướt mượt sang /ɪ/ — nghe như "ây" nhưng mềm hơn.',
    vietTipVi:
      'Đừng đứng yên ở chữ "ê" kiểu "đê" cho "day" hay "tê-bồ" cho "table". Luôn nhớ trượt miệng lên /ɪ/ ở cuối âm.',
    examples: [
      { word: 'day', phonetic: '/deɪ/', meaningVi: 'ngày' },
      { word: 'name', phonetic: '/neɪm/', meaningVi: 'tên' },
      { word: 'rain', phonetic: '/reɪn/', meaningVi: 'cơn mưa' },
    ],
  },
  {
    symbol: 'aɪ',
    group: 'diphthong',
    labelVi: 'Âm /aɪ/ — lướt từ "a" sang "i"',
    mouthGuideVi:
      'Mở rộng miệng đọc "a" rõ ràng rồi khép dần hàm, nâng lưỡi lướt lên /ɪ/ trong cùng một hơi thở liền mạch.',
    vietTipVi:
      'Âm này rất thân thiện vì gần giống "ai" tiếng Việt, chỉ cần đừng đọc cụt quá ở từ một âm tiết như "time", "five" và nhớ giữ phụ âm cuối.',
    examples: [
      { word: 'time', phonetic: '/taɪm/', meaningVi: 'thời gian' },
      { word: 'five', phonetic: '/faɪv/', meaningVi: 'số năm' },
      { word: 'nice', phonetic: '/naɪs/', meaningVi: 'dễ chịu, tốt đẹp' },
    ],
  },
  {
    symbol: 'ɔɪ',
    group: 'diphthong',
    labelVi: 'Âm /ɔɪ/ — lướt từ "o" tròn sang "i"',
    mouthGuideVi:
      'Khum môi tròn đọc /ɔː/ ấm ở phần đầu, sau đó mở nhẹ khóe miệng sang ngang để lướt mượt sang /ɪ/.',
    vietTipVi:
      'Bắt đầu bằng môi tròn hẳn sẽ giúp "boy" và "voice" nghe dày và chuẩn Tây hơn nhiều so với đọc "oi" dẹt miệng.',
    examples: [
      { word: 'boy', phonetic: '/bɔɪ/', meaningVi: 'cậu bé' },
      { word: 'toy', phonetic: '/tɔɪ/', meaningVi: 'đồ chơi' },
      { word: 'voice', phonetic: '/vɔɪs/', meaningVi: 'giọng nói' },
    ],
  },
  {
    symbol: 'aʊ',
    group: 'diphthong',
    labelVi: 'Âm /aʊ/ — lướt từ "a" sang "u"',
    mouthGuideVi:
      'Mở miệng rộng bắt đầu bằng "a", sau đó thu môi tròn dần về phía trước để khép lại bằng âm /ʊ/.',
    vietTipVi:
      'Nhiều bạn đọc "house" hay "now" hơi dẹt thành "hao". Hãy chú ý chu tròn môi ở nửa sau để nghe rõ đuôi "u".',
    examples: [
      { word: 'now', phonetic: '/naʊ/', meaningVi: 'bây giờ' },
      { word: 'house', phonetic: '/haʊs/', meaningVi: 'ngôi nhà' },
      { word: 'down', phonetic: '/daʊn/', meaningVi: 'xuống dưới' },
    ],
  },
  {
    symbol: 'əʊ',
    group: 'diphthong',
    labelVi: 'Âm /əʊ/ — lướt từ "ơ/ô" sang "u"',
    mouthGuideVi:
      'Thả lỏng miệng bắt đầu từ âm "ơ" nhẹ (hoặc "ô" mở), rồi từ từ chu tròn hai môi về phía trước kết thúc bằng /ʊ/.',
    vietTipVi:
      'Lỗi kinh điển là đọc "go", "no", "phone" thành "gô, nô, phôn" đứng yên một chỗ. Cứ thêm động tác chu môi nhẹ ở cuối từ là nghe chuẩn ngay.',
    examples: [
      { word: 'go', phonetic: '/gəʊ/', meaningVi: 'đi' },
      { word: 'home', phonetic: '/həʊm/', meaningVi: 'nhà, tổ ấm' },
      { word: 'phone', phonetic: '/fəʊn/', meaningVi: 'điện thoại' },
    ],
  },
  {
    symbol: 'ɪə',
    group: 'diphthong',
    labelVi: 'Âm /ɪə/ — lướt từ "i" sang "ơ"',
    mouthGuideVi:
      'Bắt đầu bằng âm /ɪ/ ngắn, rồi thả lỏng hàm và lưỡi trôi nhẹ về âm "ơ" lười /ə/ ở giữa khoang miệng.',
    vietTipVi:
      'Đừng đọc cứng thành "i-a" tách rời hai tiếng ("hi-a"). Hãy nối thật mềm thành một nhịp duy nhất "hia" nhẹ nhàng.',
    examples: [
      { word: 'here', phonetic: '/hɪə/', meaningVi: 'ở đây' },
      { word: 'near', phonetic: '/nɪə/', meaningVi: 'gần' },
      { word: 'ear', phonetic: '/ɪə/', meaningVi: 'cái tai' },
    ],
  },
  {
    symbol: 'eə',
    group: 'diphthong',
    labelVi: 'Âm /eə/ — lướt từ "e" sang "ơ"',
    mouthGuideVi:
      'Mở miệng vừa ở vị trí âm /e/, sau đó thả lỏng hàm để lưỡi trượt nhẹ về vị trí giữa miệng tạo âm /ə/.',
    vietTipVi:
      'Tránh đọc "chair" hay "care" thành "che" cụt lủn mất đuôi. Hãy để giọng rơi nhẹ thêm chút "ơ" ở cuối âm tiết.',
    examples: [
      { word: 'chair', phonetic: '/tʃeə/', meaningVi: 'cái ghế' },
      { word: 'hair', phonetic: '/heə/', meaningVi: 'mái tóc' },
      { word: 'where', phonetic: '/weə/', meaningVi: 'ở đâu' },
    ],
  },
  {
    symbol: 'ʊə',
    group: 'diphthong',
    labelVi: 'Âm /ʊə/ — lướt từ "u" ngắn sang "ơ"',
    mouthGuideVi:
      'Khum nhẹ môi ở vị trí âm /ʊ/, rồi mở lỏng môi dần về tư thế nghỉ để kết thúc bằng âm "ơ" nhẹ /ə/.',
    vietTipVi:
      'Đừng đọc gãy đôi thành "tu-a" rõ hai tiếng cho từ "tour". Lướt thật êm trong một hơi ngắn "tua" là tự nhiên nhất.',
    examples: [
      { word: 'tour', phonetic: '/tʊə/', meaningVi: 'chuyến du lịch' },
      { word: 'pure', phonetic: '/pjʊə/', meaningVi: 'tinh khiết' },
      { word: 'sure', phonetic: '/ʃʊə/', meaningVi: 'chắc chắn' },
    ],
  },

  // =========================================================================
  // 24 CONSONANTS (Phụ âm)
  // =========================================================================
  {
    symbol: 'p',
    group: 'consonant',
    labelVi: 'Âm /p/ — bật hơi mạnh từ hai môi (vô thanh)',
    mouthGuideVi:
      'Mím chặt hai môi lại, nén nhẹ một chút hơi bên trong rồi bung môi bật mạnh luồng hơi ra ngoài; đặt tay lên cổ họng sẽ KHÔNG thấy rung.',
    vietTipVi:
      'Người Việt hay đọc "pen" gần giống "ben" vì thiếu luồng hơi bật ra. Thử giơ một mảnh giấy mỏng trước miệng: đọc đúng /p/ giấy sẽ khẽ bay.',
    voiced: false,
    pairWith: 'b',
    examples: [
      { word: 'pen', phonetic: '/pen/', meaningVi: 'cây bút' },
      { word: 'cup', phonetic: '/kʌp/', meaningVi: 'cái cốc' },
      { word: 'open', phonetic: '/ˈəʊ.pən/', meaningVi: 'mở ra' },
    ],
  },
  {
    symbol: 'b',
    group: 'consonant',
    labelVi: 'Âm /b/ — bật hai môi có rung cổ (hữu thanh)',
    mouthGuideVi:
      'Khẩu hình mím hai môi giống hệt /p/, nhưng thả ra nhẹ nhàng hơn và bật tiếng từ cổ họng — sờ tay vào cổ sẽ thấy rung rõ.',
    vietTipVi:
      'Khi /b/ đứng ở cuối từ như "job", "cab", đừng nuốt mất mà hãy khép hai môi lại một nhịp nhỏ để báo hiệu kết thúc âm.',
    voiced: true,
    pairWith: 'p',
    examples: [
      { word: 'bag', phonetic: '/bæg/', meaningVi: 'cái túi' },
      { word: 'job', phonetic: '/dʒɒb/', meaningVi: 'công việc' },
      { word: 'table', phonetic: '/ˈteɪ.bəl/', meaningVi: 'cái bàn' },
    ],
  },
  {
    symbol: 't',
    group: 'consonant',
    labelVi: 'Âm /t/ — bật hơi đầu lưỡi (vô thanh)',
    mouthGuideVi:
      'Chạm nhẹ đầu lưỡi lên phần lợi gồ ngay sau hàm răng trên, nén hơi rồi hạ lưỡi bật nhanh luồng gió "t" ra ngoài, cổ họng KHÔNG rung.',
    vietTipVi:
      'Đừng đặt lưỡi chạm vào răng như chữ "t" tiếng Việt và tuyệt đối đừng bỏ quên /t/ ở cuối từ ("cat", "hot"), nếu không người nghe rất dễ hiểu nhầm.',
    voiced: false,
    pairWith: 'd',
    examples: [
      { word: 'tea', phonetic: '/tiː/', meaningVi: 'trà' },
      { word: 'cat', phonetic: '/kæt/', meaningVi: 'con mèo' },
      { word: 'water', phonetic: '/ˈwɔː.tə/', meaningVi: 'nước' },
    ],
  },
  {
    symbol: 'd',
    group: 'consonant',
    labelVi: 'Âm /d/ — bật đầu lưỡi có rung cổ (hữu thanh)',
    mouthGuideVi:
      'Đặt đầu lưỡi lên phần lợi sau răng trên giống hệt /t/, nhưng khi hạ lưỡi xuống thì bật giọng làm rung nhẹ dây thanh ở cổ.',
    vietTipVi:
      'Ở cuối từ như "good", "red", chỉ cần chạm đầu lưỡi bật nhẹ tiếng /d/ là đủ — đừng cố đọc thành "gút-đờ" thêm âm thừa nhé.',
    voiced: true,
    pairWith: 't',
    examples: [
      { word: 'door', phonetic: '/dɔː/', meaningVi: 'cánh cửa' },
      { word: 'red', phonetic: '/red/', meaningVi: 'màu đỏ' },
      { word: 'desk', phonetic: '/desk/', meaningVi: 'bàn học, bàn làm việc' },
    ],
  },
  {
    symbol: 'k',
    group: 'consonant',
    labelVi: 'Âm /k/ — bật hơi cuống lưỡi (vô thanh)',
    mouthGuideVi:
      'Nâng phần cuống lưỡi chạm lên vòm họng phía sau để chặn hơi, rồi thả nhanh tạo tiếng "kh" bật gọn, cổ họng KHÔNG rung.',
    vietTipVi:
      'Đầu từ như "key", "cat" cần bật hơi rõ; còn cuối từ như "book", "desk" hãy bật nhẹ tiếng /k/ thay vì bỏ lửng thành "bú".',
    voiced: false,
    pairWith: 'g',
    examples: [
      { word: 'key', phonetic: '/kiː/', meaningVi: 'chìa khóa' },
      { word: 'book', phonetic: '/bʊk/', meaningVi: 'quyển sách' },
      { word: 'coffee', phonetic: '/ˈkɒf.i/', meaningVi: 'cà phê' },
    ],
  },
  {
    symbol: 'g',
    group: 'consonant',
    labelVi: 'Âm /g/ — bật cuống lưỡi có rung cổ (hữu thanh)',
    mouthGuideVi:
      'Giữ đúng vị trí cuống lưỡi chạm vòm họng như âm /k/, nhưng phát ra tiếng nặng hơn và cảm nhận cổ họng rung lên rõ rệt.',
    vietTipVi:
      'Khi gặp /g/ ở cuối từ như "bag", "big", nhiều người Việt bỏ luôn hoặc đọc thành /k/. Hãy giữ âm trầm và rung nhẹ cuối từ.',
    voiced: true,
    pairWith: 'k',
    examples: [
      { word: 'go', phonetic: '/gəʊ/', meaningVi: 'đi' },
      { word: 'big', phonetic: '/bɪg/', meaningVi: 'to lớn' },
      { word: 'green', phonetic: '/griːn/', meaningVi: 'màu xanh lá' },
    ],
  },
  {
    symbol: 'f',
    group: 'consonant',
    labelVi: 'Âm /f/ — răng trên chạm môi dưới, thổi gió (vô thanh)',
    mouthGuideVi:
      'Đặt nhẹ mép răng cửa trên chạm lên lòng môi dưới, rồi thổi một luồng gió mảnh qua khe răng-môi; cổ họng hoàn toàn KHÔNG rung.',
    vietTipVi:
      'Âm /f/ cuối từ như "off", "safe", "life" cực kỳ hay bị người Việt nuốt mất hoặc đọc thành /p/. Cứ chạm nhẹ răng lên môi dưới ở cuối từ là chuẩn.',
    voiced: false,
    pairWith: 'v',
    examples: [
      { word: 'five', phonetic: '/faɪv/', meaningVi: 'số năm' },
      { word: 'safe', phonetic: '/seɪf/', meaningVi: 'an toàn' },
      { word: 'office', phonetic: '/ˈɒf.ɪs/', meaningVi: 'văn phòng' },
    ],
  },
  {
    symbol: 'v',
    group: 'consonant',
    labelVi: 'Âm /v/ — răng trên chạm môi dưới, rung cổ (hữu thanh)',
    mouthGuideVi:
      'Đặt răng trên chạm nhẹ môi dưới y hệt /f/, rồi đẩy hơi đồng thời phát giọng từ cổ họng — bạn sẽ cảm thấy môi dưới hơi tê rung.',
    vietTipVi:
      'Ở cuối từ ("love", "have", "five"), đừng đọc thành "lớp", "hép", "phai". Nhớ chạm răng vào môi dưới và giữ rung một tích tắc.',
    voiced: true,
    pairWith: 'f',
    examples: [
      { word: 'very', phonetic: '/ˈver.i/', meaningVi: 'rất' },
      { word: 'love', phonetic: '/lʌv/', meaningVi: 'yêu thích' },
      { word: 'have', phonetic: '/hæv/', meaningVi: 'có' },
    ],
  },
  {
    symbol: 'θ',
    group: 'consonant',
    labelVi: 'Âm /θ/ — "th" thè lưỡi thổi gió (vô thanh)',
    mouthGuideVi:
      'Đưa nhẹ đầu lưỡi ló ra giữa hai hàm răng (chỉ chạm rất khẽ, không cắn đau), rồi thổi hơi êm qua khe lưỡi-răng; cổ họng KHÔNG rung.',
    vietTipVi:
      'Đừng biến "think" thành "thinh" hay "xinh", và "three" thành "tri". Mẹo dễ nhớ: cứ thấy "th" không rung thì thè nhẹ đầu lưỡi thổi gió trước khi đọc tiếp.',
    voiced: false,
    pairWith: 'ð',
    examples: [
      { word: 'think', phonetic: '/θɪŋk/', meaningVi: 'suy nghĩ' },
      { word: 'thank', phonetic: '/θæŋk/', meaningVi: 'cảm ơn' },
      { word: 'three', phonetic: '/θriː/', meaningVi: 'số ba' },
    ],
  },
  {
    symbol: 'ð',
    group: 'consonant',
    labelVi: 'Âm /ð/ — "th" thè lưỡi có rung cổ (hữu thanh)',
    mouthGuideVi:
      'Giữ đúng tư thế đặt đầu lưỡi nhẹ giữa hai hàm răng như /θ/, nhưng bật giọng làm rung cổ họng và thấy đầu lưỡi hơi buồn buồn.',
    vietTipVi:
      'Người Việt hay đọc "this", "that", "they" thành "dít, dát, dây". Chỉ cần đưa đầu lưỡi chạm nhẹ ra ngoài răng trước khi bật tiếng là khác hẳn ngay.',
    voiced: true,
    pairWith: 'θ',
    examples: [
      { word: 'this', phonetic: '/ðɪs/', meaningVi: 'cái này' },
      { word: 'that', phonetic: '/ðæt/', meaningVi: 'cái kia' },
      { word: 'mother', phonetic: '/ˈmʌð.ə/', meaningVi: 'mẹ' },
    ],
  },
  {
    symbol: 's',
    group: 'consonant',
    labelVi: 'Âm /s/ — xì hơi mảnh qua kẽ răng (vô thanh)',
    mouthGuideVi:
      'Khép gần sát hai hàm răng, kéo nhẹ khóe miệng, đặt đầu lưỡi gần lợi trên rồi xì một luồng hơi sắc và mảnh như tiếng rắn kêu "xì", cổ KHÔNG rung.',
    vietTipVi:
      'Nhớ xì nhẹ /s/ ở cuối từ số nhiều ("books", "cats") và từ như "yes", "nice". Đây là âm giữ nghĩa rất quan trọng trong tiếng Anh.',
    voiced: false,
    pairWith: 'z',
    examples: [
      { word: 'sun', phonetic: '/sʌn/', meaningVi: 'mặt trời' },
      { word: 'yes', phonetic: '/jes/', meaningVi: 'vâng, đúng vậy' },
      { word: 'bus', phonetic: '/bʌs/', meaningVi: 'xe buýt' },
    ],
  },
  {
    symbol: 'z',
    group: 'consonant',
    labelVi: 'Âm /z/ — tiếng ong bay rung cổ (hữu thanh)',
    mouthGuideVi:
      'Giữ miệng và lưỡi giống hệt /s/, nhưng bật dây thanh ở cổ để tạo âm rung "zzz" nghe như tiếng ong vo ve.',
    vietTipVi:
      'Nhiều chữ viết là "s" nhưng đọc là /z/ như "is", "his", "music", "please". Sờ tay vào cổ thấy rung nhẹ là bạn đang đọc rất tự nhiên.',
    voiced: true,
    pairWith: 's',
    examples: [
      { word: 'zoo', phonetic: '/zuː/', meaningVi: 'sở thú' },
      { word: 'please', phonetic: '/pliːz/', meaningVi: 'làm ơn, vui lòng' },
      { word: 'music', phonetic: '/ˈmjuː.zɪk/', meaningVi: 'âm nhạc' },
    ],
  },
  {
    symbol: 'ʃ',
    group: 'consonant',
    labelVi: 'Âm /ʃ/ — chu môi "suỵt" giữ trật tự (vô thanh)',
    mouthGuideVi:
      'Chu hai môi tròn ra phía trước, nâng nhẹ mặt lưỡi về phía vòm miệng rồi thổi hơi dày như khi bạn ra hiệu "shhh!" kêu mọi người im lặng.',
    vietTipVi:
      'Khác hoàn toàn với /s/ cười miệng: /ʃ/ bắt buộc phải chu môi! Nhờ vậy "she" (cô ấy) sẽ không bao giờ bị nghe nhầm thành "sea" (biển).',
    voiced: false,
    pairWith: 'ʒ',
    examples: [
      { word: 'she', phonetic: '/ʃiː/', meaningVi: 'cô ấy' },
      { word: 'shop', phonetic: '/ʃɒp/', meaningVi: 'cửa hàng' },
      { word: 'fish', phonetic: '/fɪʃ/', meaningVi: 'con cá' },
    ],
  },
  {
    symbol: 'ʒ',
    group: 'consonant',
    labelVi: 'Âm /ʒ/ — chu môi "suỵt" có rung cổ (hữu thanh)',
    mouthGuideVi:
      'Chu hai môi tròn y hệt âm /ʃ/, nhưng thay vì chỉ thổi gió thì bật giọng rung mạnh ở cổ họng tạo âm mềm, ấm.',
    vietTipVi:
      'Âm này hiếm khi đứng đầu từ, thường nằm ở giữa các từ quen thuộc như "television", "usually", "measure". Đừng đọc cứng thành "dờ" nhé.',
    voiced: true,
    pairWith: 'ʃ',
    examples: [
      { word: 'television', phonetic: '/ˈtel.ɪ.vɪʒ.ən/', meaningVi: 'ti vi' },
      { word: 'usually', phonetic: '/ˈjuː.ʒu.ə.li/', meaningVi: 'thường xuyên' },
      { word: 'beige', phonetic: '/beɪʒ/', meaningVi: 'màu be' },
    ],
  },
  {
    symbol: 'tʃ',
    group: 'consonant',
    labelVi: 'Âm /tʃ/ — bật "ch" chu môi đầy hơi (vô thanh)',
    mouthGuideVi:
      'Chu nhẹ môi giống /ʃ/, đặt đầu lưỡi chạm lợi trên như chuẩn bị đọc /t/, rồi bật dứt khoát luồng hơi mạnh ra ngoài; cổ họng KHÔNG rung.',
    vietTipVi:
      'Chữ "ch" tiếng Việt không chu môi và không bật hơi, nên đọc "chair", "watch" kiểu Việt nghe rất mỏng. Hãy chu môi và bật hơi mạnh tay hơn một chút.',
    voiced: false,
    pairWith: 'dʒ',
    examples: [
      { word: 'chair', phonetic: '/tʃeə/', meaningVi: 'cái ghế' },
      { word: 'lunch', phonetic: '/lʌntʃ/', meaningVi: 'bữa trưa' },
      { word: 'watch', phonetic: '/wɒtʃ/', meaningVi: 'đồng hồ đeo tay / xem' },
    ],
  },
  {
    symbol: 'dʒ',
    group: 'consonant',
    labelVi: 'Âm /dʒ/ — bật "gi" chu môi có rung cổ (hữu thanh)',
    mouthGuideVi:
      'Giữ nguyên khẩu hình chu môi và chạm lưỡi của /tʃ/, nhưng bật giọng trầm và rung rõ cổ họng khi thả lưỡi.',
    vietTipVi:
      'Tránh đọc "job", "orange", "page" thành "dóp", "o-ren", "pết". Cứ chu môi bật nhẹ có rung cổ ở cả đầu và cuối từ là nghe chuẩn ngay.',
    voiced: true,
    pairWith: 'tʃ',
    examples: [
      { word: 'job', phonetic: '/dʒɒb/', meaningVi: 'công việc' },
      { word: 'orange', phonetic: '/ˈɒr.ɪndʒ/', meaningVi: 'quả cam' },
      { word: 'page', phonetic: '/peɪdʒ/', meaningVi: 'trang giấy' },
    ],
  },
  {
    symbol: 'm',
    group: 'consonant',
    labelVi: 'Âm /m/ — mím môi, hơi đi qua mũi (hữu thanh)',
    mouthGuideVi:
      'Khép kín hai môi thật tự nhiên rồi ngân giọng êm để luồng hơi thoát ra qua mũi — sờ nhẹ cánh mũi sẽ thấy rung.',
    vietTipVi:
      'Âm /m/ đầu từ rất dễ, nhưng ở cuối từ như "time", "name", "room", nhiều bạn quên khép môi lại nên bị mất đuôi. Đọc xong nhớ mím môi một nhịp.',
    voiced: true,
    examples: [
      { word: 'man', phonetic: '/mæn/', meaningVi: 'người đàn ông' },
      { word: 'time', phonetic: '/taɪm/', meaningVi: 'thời gian' },
      { word: 'room', phonetic: '/ruːm/', meaningVi: 'căn phòng' },
    ],
  },
  {
    symbol: 'n',
    group: 'consonant',
    labelVi: 'Âm /n/ — đầu lưỡi chạm lợi, hơi qua mũi (hữu thanh)',
    mouthGuideVi:
      'Mở nhẹ môi, đưa đầu lưỡi áp sát vào phần lợi ngay sau răng trên và để giọng ngân ra qua đường mũi.',
    vietTipVi:
      'Khi /n/ ở cuối từ ("sun", "pen", "clean"), nhớ giữ đầu lưỡi chạm lợi trên một tích tắc để không nhầm với /m/ hay mất âm cuối.',
    voiced: true,
    examples: [
      { word: 'name', phonetic: '/neɪm/', meaningVi: 'tên' },
      { word: 'pen', phonetic: '/pen/', meaningVi: 'cây bút' },
      { word: 'nine', phonetic: '/naɪn/', meaningVi: 'số chín' },
    ],
  },
  {
    symbol: 'ŋ',
    group: 'consonant',
    labelVi: 'Âm /ŋ/ — âm "ng" mũi cuối từ (hữu thanh)',
    mouthGuideVi:
      'Mở miệng thoải mái, hạ đầu lưỡi xuống và nâng phần cuống lưỡi chạm vòm họng sau rồi cho tiếng ngân qua mũi — giống "ng" cuối trong "xong", "đang".',
    vietTipVi:
      'Trong "sing", "long", "morning", đừng bật chữ "g" thừa kiểu "sinh-gờ". Chỉ ngân nhẹ âm mũi "ng" rồi dừng gọn là đẹp.',
    voiced: true,
    examples: [
      { word: 'sing', phonetic: '/sɪŋ/', meaningVi: 'hát' },
      { word: 'long', phonetic: '/lɒŋ/', meaningVi: 'dài' },
      { word: 'morning', phonetic: '/ˈmɔː.nɪŋ/', meaningVi: 'buổi sáng' },
    ],
  },
  {
    symbol: 'l',
    group: 'consonant',
    labelVi: 'Âm /l/ — đầu lưỡi chạm lợi trên (hữu thanh)',
    mouthGuideVi:
      'Đặt chắc đầu lưỡi lên phần lợi ngay sau răng cửa trên, để giọng lách qua hai bên mép lưỡi rồi hạ lưỡi xuống khi nối sang nguyên âm.',
    vietTipVi:
      'Khó nhất là chữ "l" ở cuối từ như "call", "small", "milk". Đừng đọc thành "côn" hay "min" — hãy chạm đầu lưỡi lên sau răng trên ở cuối từ, nghe sẽ hơi trầm như "ồ" nhẹ.',
    voiced: true,
    examples: [
      { word: 'like', phonetic: '/laɪk/', meaningVi: 'thích' },
      { word: 'call', phonetic: '/kɔːl/', meaningVi: 'gọi điện' },
      { word: 'milk', phonetic: '/mɪlk/', meaningVi: 'sữa' },
    ],
  },
  {
    symbol: 'r',
    group: 'consonant',
    labelVi: 'Âm /r/ — chu nhẹ môi, cong lưỡi không chạm vòm (hữu thanh)',
    mouthGuideVi:
      'Hơi chu tròn hai môi về trước, cuộn nhẹ đầu lưỡi lùi về phía sau khoang miệng nhưng KHÔNG chạm vào vòm miệng hay răng, rồi phát giọng êm.',
    vietTipVi:
      'Đừng rung lưỡi "rờ-rờ" mạnh kiểu tiếng Việt hoặc đọc thành "dờ" ("red" thành "dét"). Môi hơi chu ra trước là lưỡi sẽ tự cuộn đúng vị trí.',
    voiced: true,
    examples: [
      { word: 'red', phonetic: '/red/', meaningVi: 'màu đỏ' },
      { word: 'rain', phonetic: '/reɪn/', meaningVi: 'mưa' },
      { word: 'read', phonetic: '/riːd/', meaningVi: 'đọc' },
    ],
  },
  {
    symbol: 'h',
    group: 'consonant',
    labelVi: 'Âm /h/ — hà hơi nhẹ nhàng (vô thanh)',
    mouthGuideVi:
      'Mở miệng sẵn theo nguyên âm đứng sau, thả lỏng lưỡi rồi hà một làn hơi nhẹ từ họng ra ngoài như đang hà hơi vào mặt kính, cổ họng KHÔNG rung.',
    vietTipVi:
      'Âm này giống "h" tiếng Việt và rất dễ đọc. Chỉ cần lưu ý vài từ có chữ "h" bị câm không đọc như "hour" (/aʊə/).',
    voiced: false,
    examples: [
      { word: 'hi', phonetic: '/haɪ/', meaningVi: 'xin chào' },
      { word: 'home', phonetic: '/həʊm/', meaningVi: 'nhà' },
      { word: 'happy', phonetic: '/ˈhæp.i/', meaningVi: 'vui vẻ' },
    ],
  },
  {
    symbol: 'w',
    group: 'consonant',
    labelVi: 'Âm /w/ — chu môi tròn rồi mở nhanh (hữu thanh)',
    mouthGuideVi:
      'Chu hai môi thật tròn nhỏ như sắp phát âm /uː/, rồi bung nhanh môi mở sang nguyên âm tiếp theo tạo tiếng lướt "u-ờ" rất mượt.',
    vietTipVi:
      'Đừng đọc "we", "work", "water" thành "gơ" hay "quơ" cứng. Chữ "w" chỉ dùng hai môi chu tròn bung ra, không hề chạm răng vào môi dưới như /v/.',
    voiced: true,
    examples: [
      { word: 'we', phonetic: '/wiː/', meaningVi: 'chúng tôi, chúng ta' },
      { word: 'work', phonetic: '/wɜːk/', meaningVi: 'làm việc' },
      { word: 'water', phonetic: '/ˈwɔː.tə/', meaningVi: 'nước' },
    ],
  },
  {
    symbol: 'j',
    group: 'consonant',
    labelVi: 'Âm /j/ — lướt nhẹ "y" (hữu thanh)',
    mouthGuideVi:
      'Kéo nhẹ khóe miệng như chuẩn bị nói âm /iː/, nâng giữa lưỡi lên gần vòm miệng rồi trượt thật nhanh sang nguyên âm đứng sau.',
    vietTipVi:
      'Cẩn thận nhất là mặt ký hiệu: trong bảng IPA, chữ /j/ KHÔNG đọc là "gi" mà đọc như chữ "y" trong "yes", "you"! Đừng nhầm với /dʒ/ của từ "job".',
    voiced: true,
    examples: [
      { word: 'yes', phonetic: '/jes/', meaningVi: 'vâng, có' },
      { word: 'you', phonetic: '/juː/', meaningVi: 'bạn' },
      { word: 'yellow', phonetic: '/ˈjel.əʊ/', meaningVi: 'màu vàng' },
    ],
  },
];
