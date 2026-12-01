import type { AnyLesson } from '@/content/schema';
import { STAGE_1_LESSONS_01_04 } from './lessons-01-04';
import { STAGE_1_LESSONS_05_08 } from './lessons-05-08';
import { STAGE_1_LESSONS_09_12 } from './lessons-09-12';
import { STAGE_1_MINI_CHECK } from './mini-check';

export const STAGE_1_LESSONS: AnyLesson[] = [
  ...STAGE_1_LESSONS_01_04,
  ...STAGE_1_LESSONS_05_08,
  ...STAGE_1_LESSONS_09_12,
  STAGE_1_MINI_CHECK,
];
