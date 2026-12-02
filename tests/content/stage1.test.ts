import { describe, expect, it } from 'vitest';
import { APP_DEFAULTS } from '@/config/constants';
import {
  AnyLessonSchema,
  TrackDefinitionSchema,
  VocabTopicOutlineSchema,
  type StandardLesson,
} from '@/content/schema';
import { contentRepository } from '@/repositories/contentRepository';

describe('Stage 1 curriculum, 4-stage roadmap & ContentRepository', () => {
  it('validates the full 4-stage TOEIC track against TrackDefinitionSchema', () => {
    const track = contentRepository.getTrack(APP_DEFAULTS.TRACK_ID);
    expect(track).toBeDefined();
    expect(() => TrackDefinitionSchema.parse(track)).not.toThrow();

    const stages = contentRepository.listStages(APP_DEFAULTS.TRACK_ID);
    expect(stages).toHaveLength(5);
    expect(stages.map((s) => s.id)).toEqual(['stage-0', 'stage-1', 'stage-2', 'stage-3', 'stage-4']);
    expect(stages[0].status).toBe('ready');
    expect(stages[1].status).toBe('ready');
    expect(stages[2].status).toBe('coming_soon');
    expect(stages[3].status).toBe('coming_soon');
    expect(stages[4].status).toBe('coming_soon');

    // Stage outlines match Stage 0 (Pre-A1 IPA + Bridge) + Spec Section 2.3
    expect(stages[0].lessons).toHaveLength(15); // s0-01..s0-14 + s0-check
    expect(stages[1].lessons).toHaveLength(13); // s1-01..s1-12 + s1-check
    expect(stages[2].lessons).toHaveLength(12); // s2-01..s2-11 + s2-check
    expect(stages[3].lessons).toHaveLength(16); // s3-01..s3-15 + s3-check
    expect(stages[4].lessons).toHaveLength(14); // s4-01..s4-10 + s4-test-1..4

    expect(contentRepository.getTrack('unknown-track')).toBeUndefined();
    expect(contentRepository.listStages('unknown-track')).toEqual([]);
  });

  it('lists all 50 official 600 Essential Words topics distributed across the 4 stages', () => {
    const topics = contentRepository.listVocabTopics();
    expect(topics).toHaveLength(50);

    for (const topic of topics) {
      expect(() => VocabTopicOutlineSchema.parse(topic)).not.toThrow();
    }

    const numbers = topics.map((t) => t.number).sort((a, b) => a - b);
    expect(numbers).toEqual(Array.from({ length: 50 }, (_, idx) => idx + 1));

    expect(contentRepository.listVocabTopics('stage-1')).toHaveLength(25);
    expect(contentRepository.listVocabTopics('stage-2')).toHaveLength(10);
    expect(contentRepository.listVocabTopics('stage-3')).toHaveLength(10);
    expect(contentRepository.listVocabTopics('stage-4')).toHaveLength(5);
  });

  it('exposes 12 standard Stage 1 lessons plus s1-check with valid schemas and unique IDs', () => {
    const lessons = contentRepository.listLessons(APP_DEFAULTS.TRACK_ID, 'stage-1');
    expect(lessons).toHaveLength(13);

    const expectedIds = [
      's1-01',
      's1-02',
      's1-03',
      's1-04',
      's1-05',
      's1-06',
      's1-07',
      's1-08',
      's1-09',
      's1-10',
      's1-11',
      's1-12',
      's1-check',
    ];
    expect(lessons.map((l) => l.id)).toEqual(expectedIds);
    expect(new Set(lessons.map((l) => l.id)).size).toBe(13);

    const seenQuestionIds = new Set<string>();

    for (const lesson of lessons) {
      expect(() => AnyLessonSchema.parse(lesson)).not.toThrow();
      expect(lesson.trackId).toBe(APP_DEFAULTS.TRACK_ID);
      expect(lesson.stageId).toBe('stage-1');

      for (const q of [...lesson.listening, ...lesson.reading]) {
        expect(seenQuestionIds.has(q.id)).toBe(false);
        seenQuestionIds.add(q.id);
      }

      // Writing sample answer must include both required keywords
      const sampleLower = lesson.writing.sampleAnswerEn.toLowerCase();
      for (const kw of lesson.writing.requiredKeywords) {
        expect(sampleLower).toContain(kw.toLowerCase());
      }
    }

    const standardLessons = lessons.filter(
      (l): l is StandardLesson => l.kind === 'lesson'
    );
    expect(standardLessons).toHaveLength(12);

    for (const lesson of standardLessons) {
      expect(lesson.vocab.length).toBeGreaterThanOrEqual(4);
      expect(lesson.vocab.length).toBeLessThanOrEqual(5);
      for (const item of lesson.vocab) {
        expect(item.cefrLevel).toBe('A1');
      }
      expect(lesson.grammar.vietEnglishTrapVi.length).toBeGreaterThan(10);
      expect(lesson.grammar.patterns.length).toBeGreaterThanOrEqual(2);
      expect(lesson.listening).toHaveLength(2);
      expect(lesson.reading).toHaveLength(2);
      expect(lesson.reading.some((r) => Boolean(r.passageEn))).toBe(true);
    }

    const miniCheck = contentRepository.getLessonById('s1-check');
    expect(miniCheck).toBeDefined();
    expect(miniCheck?.kind).toBe('mini_check');
    if (miniCheck?.kind === 'mini_check') {
      expect(miniCheck.listening).toHaveLength(2);
      expect(miniCheck.reading).toHaveLength(2);
      expect(miniCheck.writing.requiredKeywords).toHaveLength(2);
      expect(miniCheck.speaking.targetText.length).toBeGreaterThan(5);
    }

    expect(contentRepository.getLessonById('s1-01')?.id).toBe('s1-01');
    expect(contentRepository.getLessonById('does-not-exist')).toBeUndefined();
  });
});
