import { AI_CONFIG, APP_DEFAULTS } from '@/config/constants';

export interface TutorHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface TutorChatInput {
  lessonTitle: string;
  stepLabel: string;
  itemContext?: string;
  history: TutorHistoryMessage[];
  message: string;
}

export interface WritingEvalInput {
  prompt: string;
  requiredKeywords: string[];
  userSentence: string;
  cefrLevel?: string;
}

export interface SpeakingEvalInput {
  targetText: string;
  taskType: 'read_aloud' | 'respond';
  audioBase64: string;
  mimeType: string;
  contextPrompt?: string;
}

export interface GenerateCardInput {
  termEn: string;
}

export interface MnemonicInput {
  frontEn: string;
  backVi: string;
  phonetic?: string;
  stressGuide?: string | null;
  exampleEn?: string;
}

export interface BuiltPrompt {
  systemInstruction: string;
  prompt: string;
}

const TUTOR_TONE_RULES = [
  'Bạn là gia sư tiếng Anh thân thiện, kiên nhẫn dành cho người Việt mới bắt đầu học lại từ đầu.',
  'Giải thích bằng tiếng Việt tự nhiên, gần gũi như bạn bè chỉ bài, tránh thuật ngữ ngữ pháp hàn lâm.',
  'Luôn động viên nhẹ nhàng, câu trả lời ngắn gọn, dễ áp dụng ngay trong đời sống và công sở.',
].join(' ');

export function buildTutorPrompt(input: TutorChatInput): BuiltPrompt {
  const recentHistory = input.history.slice(-AI_CONFIG.MAX_TUTOR_HISTORY_TO_MODEL);
  const historyBlock =
    recentHistory.length > 0
      ? recentHistory
          .map((item) => `${item.role === 'user' ? 'Người học' : 'Gia sư'}: ${item.content}`)
          .join('\n')
      : '(Chưa có lịch sử hội thoại trước đó)';

  return {
    systemInstruction: [
      TUTOR_TONE_RULES,
      'Trả về đúng JSON hợp lệ dạng {"replyVi": "..."} và không thêm giải thích thừa ngoài JSON.',
      'Trong replyVi, trả lời súc tích trong khoảng 3–6 câu ngắn, có ví dụ tiếng Anh kèm nghĩa Việt nếu hữu ích.',
    ].join('\n'),
    prompt: [
      `Bài học hiện tại: ${input.lessonTitle}`,
      `Bước đang học: ${input.stepLabel}`,
      input.itemContext ? `Nội dung đang xem: ${input.itemContext}` : null,
      'Lịch sử trò chuyện gần đây:',
      historyBlock,
      `Câu hỏi mới của người học: ${input.message}`,
    ]
      .filter(Boolean)
      .join('\n'),
  };
}

export function buildWritingEvalPrompt(input: WritingEvalInput): BuiltPrompt {
  const level = input.cefrLevel ?? APP_DEFAULTS.DEFAULT_CEFR_LEVEL;
  const keywords =
    input.requiredKeywords.length > 0 ? input.requiredKeywords.join(', ') : '(không bắt buộc)';

  return {
    systemInstruction: [
      TUTOR_TONE_RULES,
      `Nhiệm vụ: Chấm 1 câu viết tiếng Anh ở trình độ ${level}.`,
      `Luôn khen trước 1 điểm làm được, đưa ra 1 câu sửa tự nhiên hơn (nếu câu đã ổn thì giữ nguyên hoặc tinh chỉnh nhẹ), và tối đa ${AI_CONFIG.MAX_WRITING_TIPS} góp ý ngắn bằng tiếng Việt dễ hiểu.`,
      'Trả về đúng JSON theo cấu trúc:',
      '{"isGood": boolean, "praiseVi": string, "correctedSentence": string, "tipsVi": string[]}',
    ].join('\n'),
    prompt: [
      `Đề bài: ${input.prompt}`,
      `Từ khóa gợi ý: ${keywords}`,
      `Câu người học viết: "${input.userSentence}"`,
    ].join('\n'),
  };
}

export function buildSpeakingEvalPrompt(input: SpeakingEvalInput): BuiltPrompt {
  const taskDescription =
    input.taskType === 'read_aloud'
      ? 'Đọc to câu mẫu tiếng Anh cho rõ ràng, tự nhiên.'
      : 'Trả lời ngắn bằng tiếng Anh theo tình huống giao tiếp.';

  return {
    systemInstruction: [
      TUTOR_TONE_RULES,
      'Nhiệm vụ: Nghe bản ghi âm tiếng Anh của người Việt mới bắt đầu và góp ý phát âm thân thiện.',
      `Chỉ đưa ra tối đa ${AI_CONFIG.MAX_SPEAKING_TIPS} mẹo sửa quan trọng nhất, ưu tiên lỗi trọng âm và âm cuối (/s/, /t/, /d/, /k/, /ed/) mà người Việt hay quên.`,
      'Không chê bai nặng nề. Đặt clarityLevel là "great" nếu đọc rõ và tự nhiên, "good" nếu hiểu được và chỉ cần chỉnh nhẹ, "try_again" nếu quá nhỏ/khó nghe hoặc lệch nhiều.',
      'Trả về đúng JSON theo cấu trúc:',
      '{"transcript": string, "clarityLevel": "great" | "good" | "try_again", "praiseVi": string, "tipsVi": string[]}',
    ].join('\n'),
    prompt: [
      `Dạng bài nói: ${taskDescription}`,
      `Câu mẫu / nội dung mục tiêu: "${input.targetText}"`,
      input.contextPrompt ? `Ngữ cảnh thêm: ${input.contextPrompt}` : null,
      'Hãy lắng nghe audio đính kèm và phản hồi theo đúng định dạng JSON.',
    ]
      .filter(Boolean)
      .join('\n'),
  };
}

export function buildGenerateCardPrompt(input: GenerateCardInput): BuiltPrompt {
  return {
    systemInstruction: [
      TUTOR_TONE_RULES,
      'Nhiệm vụ: Tạo 1 thẻ từ vựng tiếng Anh ngắn gọn cho người Việt học TOEIC và giao tiếp công sở/đời sống.',
      'Ghi rõ phiên âm IPA trong phonetic và cách đọc tách trọng âm viết hoa ở stressGuide (ví dụ: "ap-POINT-ment").',
      'Câu ví dụ tiếng Anh phải ngắn gọn, thực tế, dễ nhớ kèm bản dịch tiếng Việt tự nhiên.',
      'Trả về đúng JSON theo cấu trúc:',
      '{"frontEn": string, "backVi": string, "phonetic": string, "stressGuide": string, "exampleEn": string, "exampleVi": string, "cefrLevel": "A1" | "A2" | "B1" | "B2", "tags": string[]}',
    ].join('\n'),
    prompt: `Từ hoặc cụm tiếng Anh cần tạo thẻ: "${input.termEn.trim()}"`,
  };
}

export function buildMnemonicPrompt(input: MnemonicInput): BuiltPrompt {
  return {
    systemInstruction: [
      TUTOR_TONE_RULES,
      'Nhiệm vụ: Tạo 1 mẹo nhớ từ vựng bằng tiếng Việt thật ngắn gọn (1–2 câu), dễ hình dung bằng liên tưởng âm thanh, hình ảnh hoặc tình huống quen thuộc.',
      'Trả về đúng JSON theo cấu trúc: {"mnemonicVi": string}',
    ].join('\n'),
    prompt: [
      `Từ tiếng Anh: ${input.frontEn}`,
      `Nghĩa tiếng Việt: ${input.backVi}`,
      input.phonetic ? `Phiên âm: ${input.phonetic}` : null,
      input.stressGuide ? `Trọng âm: ${input.stressGuide}` : null,
      input.exampleEn ? `Ví dụ: ${input.exampleEn}` : null,
    ]
      .filter(Boolean)
      .join('\n'),
  };
}
