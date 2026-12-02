import type { StandardLesson } from '@/content/schema';
import { STAGE_0_LESSONS_01_04 } from './lessons-01-04';
import { STAGE_0_LESSONS_05_08 } from './lessons-05-08';

export const STAGE_0_LESSONS: StandardLesson[] = [
  ...STAGE_0_LESSONS_01_04,
  ...STAGE_0_LESSONS_05_08,
];
