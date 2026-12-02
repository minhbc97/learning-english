'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch, apiPatchJson, apiPostJson } from '@/lib/api/client';
import type { LessonProgressRow, TutorMessageRow } from '@/db/schema';
import type { SrsRating } from '@/domain/srs';
import type {
  GeneratedCard,
  SpeakingEvaluation,
  WritingEvaluation,
} from '@/providers/ai/schemas';
import type { Flashcard, FlashcardFilter } from '@/repositories/flashcardRepository';

export const learningQueryKeys = {
  flashcards: (filter: FlashcardFilter) => ['flashcards', filter] as const,
  flashcardsAllPrefix: ['flashcards'] as const,
};

export function useFlashcardsQuery(
  filter: FlashcardFilter,
  options?: { initialData?: Flashcard[]; enabled?: boolean }
) {
  return useQuery({
    queryKey: learningQueryKeys.flashcards(filter),
    queryFn: () => apiFetch<Flashcard[]>(`/api/flashcards?filter=${encodeURIComponent(filter)}`),
    initialData: options?.initialData,
    enabled: options?.enabled ?? true,
  });
}

export function useToggleStarMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ cardId, starred }: { cardId: string; starred: boolean }) =>
      apiPatchJson<Flashcard>(`/api/flashcards/${encodeURIComponent(cardId)}`, { starred }),
    onSuccess: (updated) => {
      queryClient.setQueriesData<Flashcard[]>(
        { queryKey: learningQueryKeys.flashcardsAllPrefix },
        (prev) => prev?.map((item) => (item.id === updated.id ? updated : item))
      );
      void queryClient.invalidateQueries({ queryKey: learningQueryKeys.flashcards('starred') });
    },
  });
}

export function useReviewFlashcardMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      cardId,
      rating,
      dateKey,
      tzOffsetMinutes,
    }: {
      cardId: string;
      rating: SrsRating;
      dateKey: string;
      tzOffsetMinutes: number;
    }) =>
      apiPostJson<Flashcard>(`/api/flashcards/${encodeURIComponent(cardId)}/review`, {
        rating,
        dateKey,
        tzOffsetMinutes,
      }),
    onSuccess: (updated) => {
      queryClient.setQueriesData<Flashcard[]>(
        { queryKey: learningQueryKeys.flashcardsAllPrefix },
        (prev) => prev?.map((item) => (item.id === updated.id ? updated : item))
      );
      void queryClient.invalidateQueries({ queryKey: learningQueryKeys.flashcards('due') });
    },
  });
}

export function useCreateFlashcardMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      frontEn: string;
      backVi: string;
      phonetic: string;
      stressGuide?: string;
      exampleEn: string;
      exampleVi: string;
      cefrLevel: string;
    }) => apiPostJson<{ card: Flashcard; created: boolean }>('/api/flashcards', payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: learningQueryKeys.flashcardsAllPrefix });
    },
  });
}

export function useDeleteFlashcardMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (cardId: string) =>
      apiFetch<{ deleted: true; id: string }>(`/api/flashcards/${encodeURIComponent(cardId)}`, {
        method: 'DELETE',
      }),
    onSuccess: (_data, cardId) => {
      queryClient.setQueriesData<Flashcard[]>(
        { queryKey: learningQueryKeys.flashcardsAllPrefix },
        (prev) => prev?.filter((item) => item.id !== cardId)
      );
    },
  });
}

export function useLessonProgressMutation(lessonId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      status: 'not_started' | 'in_progress' | 'completed';
      currentStep: number;
      miniCheckScore?: number;
      dateKey: string;
    }) =>
      apiPostJson<{ progress: LessonProgressRow; seededCardsCount: number }>(
        `/api/lessons/${encodeURIComponent(lessonId)}/progress`,
        payload
      ),
    onSuccess: (_data, variables) => {
      if (variables.status === 'completed') {
        void queryClient.invalidateQueries({ queryKey: learningQueryKeys.flashcardsAllPrefix });
      }
    },
  });
}

export function useTutorChatMutation() {
  return useMutation({
    mutationFn: (payload: {
      lessonId: string;
      stepLabel: string;
      itemContext: string;
      message: string;
    }) =>
      apiPostJson<{
        replyVi: string;
        userMessage: TutorMessageRow;
        assistantMessage: TutorMessageRow;
      }>('/api/ai/tutor', payload),
  });
}

export function useEvaluateWritingMutation() {
  return useMutation({
    mutationFn: (payload: {
      prompt: string;
      requiredKeywords: string[];
      userSentence: string;
      cefrLevel: string;
      dateKey: string;
    }) => apiPostJson<WritingEvaluation>('/api/ai/evaluate-writing', payload),
  });
}

export function useEvaluateSpeakingMutation() {
  return useMutation({
    mutationFn: (formData: FormData) =>
      apiFetch<SpeakingEvaluation>('/api/ai/evaluate-speaking', {
        method: 'POST',
        body: formData,
      }),
  });
}

export function useGenerateCardMutation() {
  return useMutation({
    mutationFn: (termEn: string) =>
      apiPostJson<GeneratedCard>('/api/ai/generate-card', { termEn }),
  });
}

export function useMnemonicMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (cardId: string) =>
      apiPostJson<{ card: Flashcard; mnemonicVi: string }>('/api/ai/mnemonic', { cardId }),
    onSuccess: ({ card }) => {
      queryClient.setQueriesData<Flashcard[]>(
        { queryKey: learningQueryKeys.flashcardsAllPrefix },
        (prev) => prev?.map((item) => (item.id === card.id ? card : item))
      );
    },
  });
}
