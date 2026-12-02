import { describe, expect, it } from 'vitest';
import { APP_DEFAULTS } from '@/config/constants';
import {
  AnyLessonSchema,
  IpaSoundSchema,
  type MiniCheckLesson,
  type StandardLesson,
} from '@/content/schema';
import { createDb, ensureSchema } from '@/db';
import { contentRepository } from '@/repositories/contentRepository';
import { createAppServices } from '@/services';

const STAGE_0_EXPECTED_IDS = [
  's0-01',
  's0-02',
  's0-03',
  's0-04',
  's0-05',
  's0-06',
  's0-07',
  's0-08',
  's0-09',
  's0-10',
  's0-11',
  's0-12',
  's0-13',
  's0-14',
  's0-check',
];

describe('Stage 0 (Pre-A1 IPA + Bridge to Stage 1) and 44-sound IPA chart', () => {
  it('provides all 44 standard IPA sounds (12 monophthongs + 8 diphthongs + 24 consonants) with Vietnamese mouth guides', () => {
    const sounds = contentRepository.listIpaSounds();
    expect(sounds).toHaveLength(44);

    const symbols = new Set(sounds.map((s) => s.symbol));
    expect(symbols.size).toBe(44);

    const monophthongs = sounds.filter((s) => s.group === 'monophthong');
    const diphthongs = sounds.filter((s) => s.group === 'diphthong');
    const consonants = sounds.filter((s) => s.group === 'consonant');

    expect(monophthongs).toHaveLength(12);
    expect(diphthongs).toHaveLength(8);
    expect(consonants).toHaveLength(24);

    for (const sound of sounds) {
      expect(() => IpaSoundSchema.parse(sound)).not.toThrow();
      expect(sound.examples.length).toBeGreaterThanOrEqual(2);
    }

    const picked = contentRepository.getIpaSoundsBySymbols(['iː', 'ɪ', 'θ']);
    expect(picked.map((s) => s.symbol)).toEqual(['iː', 'ɪ', 'θ']);
  });

  it('places stage-0 first with 14 Pre-A1 lessons + s0-check covering all 44 IPA sounds and bridge skills', () => {
    const stages = contentRepository.listStages(APP_DEFAULTS.TRACK_ID);
    expect(stages[0]?.id).toBe('stage-0');
    expect(stages[0]?.status).toBe('ready');

    const stage0Lessons = contentRepository.listLessons(APP_DEFAULTS.TRACK_ID, 'stage-0');
    expect(stage0Lessons).toHaveLength(15);
    expect(stage0Lessons.map((l) => l.id)).toEqual(STAGE_0_EXPECTED_IDS);

    const allIpaSymbols = new Set(contentRepository.listIpaSounds().map((s) => s.symbol));
    const coveredIpaSymbols = new Set<string>();
    const seenQuestionIds = new Set<string>();

    for (const lesson of stage0Lessons) {
      expect(() => AnyLessonSchema.parse(lesson)).not.toThrow();
      expect(lesson.cefrLevel).toBe('A0');

      for (const q of [...lesson.listening, ...lesson.reading]) {
        expect(seenQuestionIds.has(q.id)).toBe(false);
        seenQuestionIds.add(q.id);
      }

      const sampleLower = lesson.writing.sampleAnswerEn.toLowerCase();
      for (const kw of lesson.writing.requiredKeywords) {
        expect(sampleLower).toContain(kw.toLowerCase());
      }

      if (lesson.kind === 'lesson') {
        const std = lesson as StandardLesson;
        expect(std.vocab.length).toBeGreaterThanOrEqual(4);
        expect(std.vocab.length).toBeLessThanOrEqual(6);

        if (['s0-01', 's0-02', 's0-03', 's0-04', 's0-05', 's0-06'].includes(std.id)) {
          expect(std.ipaFocusSymbols?.length).toBeGreaterThanOrEqual(6);
          for (const sym of std.ipaFocusSymbols ?? []) {
            expect(allIpaSymbols.has(sym)).toBe(true);
            coveredIpaSymbols.add(sym);
          }
        }
      } else {
        const check = lesson as MiniCheckLesson;
        expect(check.id).toBe('s0-check');
        expect(check.listening).toHaveLength(2);
        expect(check.reading).toHaveLength(2);
        expect(check.writing.requiredKeywords).toHaveLength(2);
        expect(check.speaking.targetText.length).toBeGreaterThan(5);
      }
    }

    expect(coveredIpaSymbols.size).toBe(44);
  });

  it('recommends s0-01 for a brand-new learner and advances to s1-01 after completing all 15 Stage 0 items', async () => {
    const db = createDb(':memory:');
    await ensureSchema(db);
    const services = createAppServices(db);
    const owner = await services.userRepo.ensureOwnerUser();
    const nowMs = Date.UTC(2026, 11, 2, 10, 0, 0);

    const initial = await services.dashboardService.getDashboardSummary(
      owner.id,
      APP_DEFAULTS.TRACK_ID,
      nowMs
    );
    expect(initial.activeStage?.id).toBe('stage-0');
    expect(initial.recommendedLesson?.id).toBe('s0-01');
    expect(initial.totalStageLessons).toBe(15);

    for (const id of STAGE_0_EXPECTED_IDS) {
      await services.lessonService.updateLessonProgress(
        owner.id,
        id,
        { status: 'completed', currentStep: id === 's0-check' ? 4 : 5, dateKey: '2026-12-02' },
        nowMs
      );
    }

    const afterStage0 = await services.dashboardService.getDashboardSummary(
      owner.id,
      APP_DEFAULTS.TRACK_ID,
      nowMs + 1000
    );
    expect(afterStage0.activeStage?.id).toBe('stage-1');
    expect(afterStage0.recommendedLesson?.id).toBe('s1-01');
    expect(afterStage0.completedLessonsCount).toBe(0);
    expect(afterStage0.totalStageLessons).toBe(13);
  });
});
