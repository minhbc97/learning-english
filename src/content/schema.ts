import { z } from 'zod';

export const CefrLevelSchema = z.enum(['A0', 'A1', 'A2', 'B1', 'B2']);
export type CefrLevel = z.infer<typeof CefrLevelSchema>;

export const VocabItemSchema = z.object({
  frontEn: z.string().min(1),
  backVi: z.string().min(1),
  phonetic: z.string().min(1),
  stressGuide: z.string().min(1),
  pronunciationTipVi: z.string().min(1),
  exampleEn: z.string().min(1),
  exampleVi: z.string().min(1),
  cefrLevel: CefrLevelSchema,
  topic: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  audioUrl: z.string().min(1).optional(),
});
export type VocabItem = z.infer<typeof VocabItemSchema>;

export const ConfusedWordSchema = z.object({
  pair: z.string().min(1),
  explanationVi: z.string().min(1),
});
export type ConfusedWord = z.infer<typeof ConfusedWordSchema>;

export const GrammarPatternSchema = z.object({
  templateEn: z.string().min(1),
  meaningVi: z.string().min(1),
  exampleEn: z.string().min(1),
  exampleVi: z.string().min(1),
});
export type GrammarPattern = z.infer<typeof GrammarPatternSchema>;

export const GrammarTipSchema = z.object({
  titleVi: z.string().min(1),
  summaryVi: z.string().min(1),
  vietEnglishTrapVi: z.string().min(1),
  confusedWords: z.array(ConfusedWordSchema).optional(),
  patterns: z.array(GrammarPatternSchema).min(2),
});
export type GrammarTip = z.infer<typeof GrammarTipSchema>;

export const ListeningQuestionSchema = z.object({
  id: z.string().min(1),
  promptEn: z.string().min(1),
  audioUrl: z.string().min(1).optional(),
  options: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]),
  correctIndex: z.union([z.literal(0), z.literal(1), z.literal(2)]),
  transcriptEn: z.string().min(1),
  explanationVi: z.string().min(1),
  toeicTag: z.string().min(1),
});
export type ListeningQuestion = z.infer<typeof ListeningQuestionSchema>;

export const ReadingQuestionSchema = z.object({
  id: z.string().min(1),
  passageEn: z.string().min(1).optional(),
  questionEn: z.string().min(1),
  options: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]),
  correctIndex: z.union([z.literal(0), z.literal(1), z.literal(2)]),
  explanationVi: z.string().min(1),
  toeicTag: z.string().min(1),
});
export type ReadingQuestion = z.infer<typeof ReadingQuestionSchema>;

export const WritingPromptSchema = z.object({
  promptVi: z.string().min(1),
  contextEn: z.string().min(1),
  requiredKeywords: z.tuple([z.string().min(1), z.string().min(1)]),
  sampleAnswerEn: z.string().min(1),
  toeicTag: z.string().min(1),
});
export type WritingPrompt = z.infer<typeof WritingPromptSchema>;

export const SpeakingPromptSchema = z.object({
  taskType: z.enum(['read_aloud', 'respond']),
  instructionVi: z.string().min(1),
  targetText: z.string().min(1),
  audioUrl: z.string().min(1).optional(),
  sampleResponseEn: z.string().min(1).optional(),
  pronunciationFocusVi: z.string().min(1),
  toeicTag: z.string().min(1),
});
export type SpeakingPrompt = z.infer<typeof SpeakingPromptSchema>;

const BaseLessonFields = {
  id: z.string().min(1),
  trackId: z.string().min(1),
  stageId: z.string().min(1),
  order: z.number().int().positive(),
  unitLabel: z.string().min(1),
  titleVi: z.string().min(1),
  subtitleVi: z.string().min(1),
  cefrLevel: CefrLevelSchema,
  estimatedMinutes: z.number().int().positive(),
  grammarFocusEn: z.string().min(1),
  vocabTopicEn: z.string().min(1),
};

export const IpaGroupSchema = z.enum(['monophthong', 'diphthong', 'consonant']);
export type IpaGroup = z.infer<typeof IpaGroupSchema>;

export const IpaExampleSchema = z.object({
  word: z.string().min(1),
  phonetic: z.string().min(1),
  meaningVi: z.string().min(1),
  audioUrl: z.string().min(1).optional(),
});
export type IpaExample = z.infer<typeof IpaExampleSchema>;

export const IpaSoundSchema = z.object({
  symbol: z.string().min(1),
  group: IpaGroupSchema,
  labelVi: z.string().min(1),
  mouthGuideVi: z.string().min(1),
  vietTipVi: z.string().min(1),
  voiced: z.boolean().optional(),
  pairWith: z.string().min(1).optional(),
  examples: z.array(IpaExampleSchema).min(2),
});
export type IpaSound = z.infer<typeof IpaSoundSchema>;

export const StandardLessonSchema = z.object({
  ...BaseLessonFields,
  kind: z.literal('lesson'),
  ipaFocusSymbols: z.array(z.string().min(1)).optional(),
  vocab: z.array(VocabItemSchema).min(4).max(6),
  grammar: GrammarTipSchema,
  listening: z.array(ListeningQuestionSchema).min(1),
  reading: z.array(ReadingQuestionSchema).min(1),
  writing: WritingPromptSchema,
  speaking: SpeakingPromptSchema,
});
export type StandardLesson = z.infer<typeof StandardLessonSchema>;

export const MiniCheckLessonSchema = z.object({
  ...BaseLessonFields,
  kind: z.literal('mini_check'),
  listening: z.array(ListeningQuestionSchema).min(2),
  reading: z.array(ReadingQuestionSchema).min(2),
  writing: WritingPromptSchema,
  speaking: SpeakingPromptSchema,
});
export type MiniCheckLesson = z.infer<typeof MiniCheckLessonSchema>;

export const AnyLessonSchema = z.discriminatedUnion('kind', [
  StandardLessonSchema,
  MiniCheckLessonSchema,
]);
export type AnyLesson = z.infer<typeof AnyLessonSchema>;

export const LessonOutlineSchema = z.object({
  id: z.string().min(1),
  unitLabel: z.string().min(1),
  titleVi: z.string().min(1),
  grammarFocusEn: z.string().min(1),
  vocabTopicEn: z.string().min(1),
  kind: z.enum(['lesson', 'mini_check']),
  order: z.number().int().positive(),
});
export type LessonOutline = z.infer<typeof LessonOutlineSchema>;

export const StageOutlineSchema = z.object({
  id: z.string().min(1),
  order: z.number().int().nonnegative(),
  titleVi: z.string().min(1),
  cefrRange: z.string().min(1),
  toeicRange: z.string().min(1),
  referenceBook: z.string().min(1),
  referenceVideoUrl: z.string().url().optional(),
  descriptionVi: z.string().min(1),
  status: z.enum(['ready', 'coming_soon']),
  lessons: z.array(LessonOutlineSchema).min(1),
});
export type StageOutline = z.infer<typeof StageOutlineSchema>;

export const VocabTopicOutlineSchema = z.object({
  number: z.number().int().min(1).max(50),
  nameEn: z.string().min(1),
  nameVi: z.string().min(1),
  categoryEn: z.string().min(1),
  categoryVi: z.string().min(1),
  stageId: z.string().min(1),
  cefrLevel: CefrLevelSchema,
});
export type VocabTopicOutline = z.infer<typeof VocabTopicOutlineSchema>;

export const TrackDefinitionSchema = z.object({
  id: z.string().min(1),
  titleVi: z.string().min(1),
  subtitleVi: z.string().min(1),
  stages: z.array(StageOutlineSchema).min(1),
});
export type TrackDefinition = z.infer<typeof TrackDefinitionSchema>;
