import { APP_DEFAULTS } from '@/config/constants';
import type { MiniCheckLesson } from '@/content/schema';

export const STAGE_0_MINI_CHECK: MiniCheckLesson = {
  id: 's0-check',
  trackId: APP_DEFAULTS.TRACK_ID,
  stageId: 'stage-0',
  order: 15,
  kind: 'mini_check',
  unitLabel: 'Mini-Check 0',
  titleVi: 'Kiểm tra nhanh 4 kỹ năng Chặng 0',
  subtitleVi:
    'Tổng ôn 44 âm IPA, nối âm, khung câu S–V–O, to be / do-does và số đếm trong ~6 phút để tự tin bước vào Chặng 1',
  cefrLevel: 'A0',
  estimatedMinutes: 6,
  grammarFocusEn: 'Stage 0 Review (IPA, Linking, S–V–O, To Be vs Do/Does, Numbers & Wh-Questions)',
  vocabTopicEn: 'Stage 0 Pre-A1 Core Foundations Review',
  listening: [
    {
      id: 's0-check-l1',
      promptEn:
        'Listen to the linked speech and price: "Excuse me, how much is an apple juice and a sandwich?" — "It is fifteen dollars." How much is the total?',
      options: ['15 dollars', '50 dollars', '5 dollars'],
      correctIndex: 0,
      transcriptEn:
        'A: Excuse me, how much is an apple juice and a sandwich? — B: It is fifteen dollars.',
      explanationVi:
        'Câu tổng ôn cả nối âm ("an‿apple"), từ hỏi giá ("How much") và trọng âm số đếm: người bán nhấn dài đuôi "fif-TEEN" (/ˌfɪfˈtiːn/) → tổng là 15 đô la.',
      toeicTag: 'Stage 0 — Tổng ôn nối âm & số đếm',
    },
    {
      id: 's0-check-l2',
      promptEn:
        'Listen to the office note: "There are two boxes near the computer. Please pick them up on Monday at nine." When should you pick up the boxes?',
      options: ['On Sunday at five', 'On Monday at nine', 'Tonight at ten'],
      correctIndex: 1,
      transcriptEn:
        'There are two boxes near the computer. Please pick them up on Monday at nine.',
      explanationVi:
        'Câu kết hợp đuôi /ɪz/ ("boxes"), trọng âm 3 âm tiết ("kơm-PYOO-tơ"), "There are + near" và lịch "on Monday at nine" (thứ Hai lúc 9 giờ).',
      toeicTag: 'Stage 0 — Tổng ôn IPA, vị trí & lịch hẹn',
    },
  ],
  reading: [
    {
      id: 's0-check-r1',
      questionEn:
        'Choose the correct form to complete the sentence: "Nam _____ work on Sunday, so he is free to meet his friends."',
      options: ['isn’t', 'doesn’t', 'no'],
      correctIndex: 1,
      explanationVi:
        '"work" là động từ thường và chủ ngữ là "Nam" (ngôi thứ 3 số ít) nên phủ định chuẩn phải dùng "doesn’t" — tuyệt đối không dùng "isn’t work" hay "no work".',
      toeicTag: 'Stage 0 — Tổng ôn To be vs Do/Does',
    },
    {
      id: 's0-check-r2',
      passageEn:
        'WELCOME TO SUNNY OFFICE CAFE\nWe open from Monday to Friday, 7:30 – 17:00.\nThere is a quiet table near the window for small meetings.\nA quick lunch combo (soup and warm tea) is fifteen dollars.\nYou can check it out on the first floor, next to the front desk!',
      questionEn: 'Where is Sunny Office Cafe located?',
      options: [
        'On the first floor, next to the front desk.',
        'Outside the train station.',
        'In a computer shop.',
      ],
      correctIndex: 0,
      explanationVi:
        'Dòng cuối nêu rõ địa điểm "on the first floor, next to the front desk" (tầng 1, ngay bên cạnh quầy lễ tân) — ôn lại "There is", "near", "next to", "check it out" và số đếm.',
      toeicTag: 'Stage 0 — Đọc hiểu thông báo ngắn',
    },
  ],
  writing: {
    promptVi:
      'Viết 2 câu ngắn giới thiệu nhanh về công việc hoặc thói quen ở văn phòng của bạn (giữ đúng khung S–V–O), dùng đủ 2 cụm từ "office" và "need to".',
    contextEn: 'Stage 0 wrap-up: write two short, clear sentences about your daily routine.',
    requiredKeywords: ['office', 'need to'],
    sampleAnswerEn: 'I work in a small office, and I need to write two quick emails on Monday.',
    toeicTag: 'Stage 0 — Tổng ôn viết câu hoàn chỉnh',
  },
  speaking: {
    taskType: 'respond',
    instructionVi:
      'Chúc mừng bạn sắp hoàn thành Chặng 0! Hãy bấm ghi âm và trả lời thoải mái trong 2–3 câu ngắn: giới thiệu tên bạn, bạn làm gì hoặc thích uống gì mỗi sáng, và một việc bạn muốn làm hôm nay.',
    targetText: 'Hi! What is your name, what do you like to drink in the morning, and what do you want to do today?',
    sampleResponseEn:
      'Hi! My name is Minh. I work at an office, I like warm tea in the morning, and I want to study English today.',
    pronunciationFocusVi:
      'Nói chậm rãi, tự tin; nhớ đủ âm cuối (/m/ ở "name", /k/ ở "work, like"), giữ đúng to be vs động từ thường và nối nhẹ "at‿an‿office".',
    toeicTag: 'Stage 0 — Tổng ôn phản xạ nói',
  },
};
