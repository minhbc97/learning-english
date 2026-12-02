import type { AnyLesson } from '@/content/schema';
import { STAGE_0_LESSONS_01_04 } from './lessons-01-04';
import { STAGE_0_LESSONS_05_08 } from './lessons-05-08';
import { STAGE_0_LESSONS_09_14 } from './lessons-09-14';
import { STAGE_0_MINI_CHECK } from './mini-check';

export const STAGE_0_LESSONS: AnyLesson[] = [
  ...STAGE_0_LESSONS_01_04,
  ...STAGE_0_LESSONS_05_08,
  ...STAGE_0_LESSONS_09_14,
  STAGE_0_MINI_CHECK,
];
