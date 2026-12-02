import { describe, expect, it } from 'vitest';
import { APP_DEFAULTS } from '@/config/constants';
import { AnyLessonSchema, IpaSoundSchema, type StandardLesson } from '@/content/schema';
import { createDb, ensureSchema } from '@/db';
import { contentRepository } from '@/repositories/contentRepository';
import { createAppServices } from '@/services';

describe('Stage 0 (Pre-A1 IPA & Fundamentals) and 44-sound IPA chart', () => {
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

  it('places stage-0 first in the track with 8 valid Pre-A1 lessons covering all 44 IPA sounds across s0-01..s0-06', () => {
    const stages = contentRepository.listStages(APP_DEFAULTS.TRACK_ID);
    expect(stages[0]?.id).toBe('stage-0');
    expect(stages[0]?.status).toBe('ready');

    const stage0Lessons = contentRepository.listLessons(APP_DEFAULTS.TRACK_ID, 'stage-0');
    expect(stage0Lessons).toHaveLength(8);
    expect(stage0Lessons.map((l) => l.id)).toEqual([
      's0-01',
      's0-02',
      's0-03',
      's0-04',
      's0-05',
      's0-06',
      's0-07',
      's0-08',
    ]);

    const allIpaSymbols = new Set(contentRepository.listIpaSounds().map((s) => s.symbol));
    const coveredIpaSymbols = new Set<string>();
    const seenQuestionIds = new Set<string>();

    for (const lesson of stage0Lessons) {
      expect(() => AnyLessonSchema.parse(lesson)).not.toThrow();
      expect(lesson.kind).toBe('lesson');
      const std = lesson as StandardLesson;
      expect(std.cefrLevel).toBe('A0');
      expect(std.vocab.length).toBeGreaterThanOrEqual(4);
      expect(std.vocab.length).toBeLessThanOrEqual(6);

      for (const q of [...std.listening, ...std.reading]) {
        expect(seenQuestionIds.has(q.id)).toBe(false);
        seenQuestionIds.add(q.id);
      }

      const sampleLower = std.writing.sampleAnswerEn.toLowerCase();
      for (const kw of std.writing.requiredKeywords) {
        expect(sampleLower).toContain(kw.toLowerCase());
      }

      if (['s0-01', 's0-02', 's0-03', 's0-04', 's0-05', 's0-06'].includes(std.id)) {
        expect(std.ipaFocusSymbols?.length).toBeGreaterThanOrEqual(6);
        for (const sym of std.ipaFocusSymbols ?? []) {
          expect(allIpaSymbols.has(sym)).toBe(true);
          coveredIpaSymbols.add(sym);
        }
      }
    }

    expect(coveredIpaSymbols.size).toBe(44);
  });

  it('recommends s0-01 for a brand-new learner and advances to s1-01 after completing Stage 0', async () => {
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
    expect(initial.totalStageLessons).toBe(8);

    const stage0Ids = ['s0-01', 's0-02', 's0-03', 's0-04', 's0-05', 's0-06', 's0-07', 's0-08'];
    for (const id of stage0Ids) {
      await services.lessonService.updateLessonProgress(
        owner.id,
        id,
        { status: 'completed', currentStep: 5, dateKey: '2026-12-02' },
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
