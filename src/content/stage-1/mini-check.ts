import { APP_DEFAULTS } from '@/config/constants';
import type { MiniCheckLesson } from '@/content/schema';

export const STAGE_1_MINI_CHECK: MiniCheckLesson = {
  id: 's1-check',
  trackId: APP_DEFAULTS.TRACK_ID,
  stageId: 'stage-1',
  order: 13,
  kind: 'mini_check',
  unitLabel: 'Mini-Check 1',
  titleVi: 'Kiểm tra nhanh 4 kỹ năng Chặng 1',
  subtitleVi: 'Tổng ôn 12 chủ điểm ngữ pháp nền tảng và từ vựng công sở – đời sống A1 trong ~7 phút',
  cefrLevel: 'A1',
  estimatedMinutes: 7,
  grammarFocusEn: 'Stage 1 Review (Units 1–12)',
  vocabTopicEn: 'Stage 1 Core Workplace & Daily Life Review',
  listening: [
    {
      id: 's1-check-l1',
      promptEn: 'Did the travel office confirm our hotel reservation and airport rental car?',
      options: [
        'Yes, they emailed both confirmations with the receipts.',
        'The platform is quite crowded today.',
        'At the pharmacy across the street.',
      ],
      correctIndex: 0,
      transcriptEn:
        'Q: Did the travel office confirm our hotel reservation and airport rental car? — A: Yes, they emailed both confirmations with the receipts.',
      explanationVi:
        'Câu hỏi Yes/No ở quá khứ đơn ("Did ... confirm") được trả lời đầy đủ bằng "Yes, they emailed both confirmations with the receipts" — tổng ôn từ vựng Units 1, 2 và 8.',
      toeicTag: 'TOEIC Listening Part 2',
    },
    {
      id: 's1-check-l2',
      promptEn: 'Why did the IT team ask everyone to restart their computers before leaving?',
      options: [
        'Because the system is installing a security update tonight.',
        'I bought two tickets for the exhibit.',
        'Every Tuesday morning at nine.',
      ],
      correctIndex: 0,
      transcriptEn:
        'Q: Why did the IT team ask everyone to restart their computers before leaving? — A: Because the system is installing a security update tonight.',
      explanationVi:
        'Câu hỏi "Why..." khớp trực tiếp với mệnh đề nguyên nhân "Because the system is installing a security update tonight" — ôn lại thì tiếp diễn (Unit 1), công nghệ (Unit 5) và liên từ (Unit 10).',
      toeicTag: 'TOEIC Listening Part 2',
    },
  ],
  reading: [
    {
      id: 's1-check-r1',
      questionEn: 'The list of approved office supplies _____ attached to the memo that Ms. Lan sent yesterday.',
      options: ['are', 'is', 'were'],
      correctIndex: 1,
      explanationVi:
        'Chủ ngữ chính đứng trước "of" là "The list" (số ít) và câu mô tả tình trạng tệp đính kèm hiện có trong email → chọn "is" (ôn hòa hợp chủ ngữ–động từ Unit 4 và đại từ quan hệ Unit 6).',
      toeicTag: 'TOEIC Reading Part 5',
    },
    {
      id: 's1-check-r2',
      passageEn:
        'Notice: Staff Health & Travel Policy\nAlthough business trips can be tiring, our updated policy makes travel claims faster than before. Employees who submit their hotel receipt and boarding pass within ten days will receive reimbursement promptly. Neither late claims nor incomplete forms can be processed without manager approval.',
      questionEn: 'What must employees submit within ten days for fast reimbursement?',
      options: [
        'A doctor’s prescription and clinic badge.',
        'Their hotel receipt and boarding pass.',
        'A list of office supplies and a memo.',
      ],
      correctIndex: 1,
      explanationVi:
        'Đoạn thông báo nêu rõ "submit their hotel receipt and boarding pass within ten days" — đồng thời ôn liền 4 chủ điểm: Although (Unit 10), tiring (Unit 11), faster than (Unit 9), Neither...nor (Unit 12).',
      toeicTag: 'TOEIC Reading Part 7',
    },
  ],
  writing: {
    promptVi:
      'Viết 1 câu công sở hoàn chỉnh (dùng ít nhất 1 mẫu ngữ pháp Chặng 1 như should, because hoặc so sánh hơn) có chứa cả hai từ khóa bên dưới.',
    contextEn: 'Workplace wrap-up: write a clear reminder to a teammate about an upcoming schedule or deadline.',
    requiredKeywords: ['schedule', 'confirm'],
    sampleAnswerEn: 'You should confirm the meeting schedule early so everyone can prepare comfortably.',
    toeicTag: 'TOEIC Writing Q1–5',
  },
  speaking: {
    taskType: 'respond',
    instructionVi:
      'Trả lời tự nhiên trong 1–2 câu như khi trò chuyện với đồng nghiệp: Bạn thường chuẩn bị gì trước một buổi họp hoặc chuyến công tác?',
    targetText: 'What do you usually do to prepare before an important meeting or business trip?',
    sampleResponseEn:
      'I check my schedule carefully, confirm my reservations, and back up my files before the deadline.',
    pronunciationFocusVi:
      'Giữ nhịp nói đều, bật rõ đuôi /z/ ở "reservations", "files" và nhấn chuẩn "SKEJ-ool", "DED-lyn".',
    toeicTag: 'TOEIC Speaking Q5–7',
  },
};
