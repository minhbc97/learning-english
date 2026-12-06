'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Headphones,
  Layers,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import { AudioPlayButton } from '@/components/features/audio/AudioPlayButton';
import { IpaSoundBoard } from '@/components/features/ipa/IpaSoundBoard';
import {
  SpeakingPracticeStep,
  type SpeakingOutcome,
} from '@/components/features/lesson/SpeakingPracticeStep';
import { WritingPracticeStep } from '@/components/features/lesson/WritingPracticeStep';
import { TutorDrawer } from '@/components/features/tutor/TutorDrawer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LinkPendingBar } from '@/components/ui/link-pending';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import type {
  AnyLesson,
  IpaSound,
  ListeningQuestion,
  ReadingQuestion,
} from '@/content/schema';
import { VI_COPY } from '@/copy/vi';
import type { LessonProgressRow, TutorMessageRow } from '@/db/schema';
import { useLessonProgressMutation } from '@/hooks/useLearningQueries';
import type { WritingEvaluation } from '@/providers/ai/schemas';
import { cn } from '@/lib/utils';

interface LessonRunnerProps {
  lesson: AnyLesson;
  initialProgress: LessonProgressRow | null;
  initialTutorMessages: TutorMessageRow[];
  ipaFocusSounds?: IpaSound[];
}

const OPTION_LETTERS = ['A', 'B', 'C'] as const;

function getBrowserDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function clampStep(step: number, totalSteps: number): number {
  return Math.min(Math.max(1, step), totalSteps);
}

export function LessonRunner({
  lesson,
  initialProgress,
  initialTutorMessages,
  ipaFocusSounds = [],
}: LessonRunnerProps) {
  const stepLabels =
    lesson.kind === 'mini_check' ? VI_COPY.lesson.miniCheckSteps : VI_COPY.lesson.steps;
  const totalSteps = stepLabels.length;

  const initialStep =
    initialProgress && initialProgress.status === 'in_progress'
      ? clampStep(initialProgress.currentStep, totalSteps)
      : 1;

  const [currentStep, setCurrentStep] = useState<number>(initialStep);
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>({});
  const [writingResult, setWritingResult] = useState<WritingEvaluation | null>(null);
  const [speakingOutcome, setSpeakingOutcome] = useState<SpeakingOutcome | null>(null);

  const [completed, setCompleted] = useState(false);
  const [seededCardsCount, setSeededCardsCount] = useState(0);
  const [finalScore, setFinalScore] = useState<number | null>(null);

  const stepProgressMutation = useLessonProgressMutation(lesson.id);
  const completeLessonMutation = useLessonProgressMutation(lesson.id);
  const completing = completeLessonMutation.isPending;

  const currentStepLabel = stepLabels[currentStep - 1] ?? stepLabels[0];
  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  const itemContext = useMemo(() => {
    if (lesson.kind === 'lesson') {
      if (currentStep === 1) {
        return `Từ vựng: ${lesson.vocab.map((item) => `${item.frontEn} (${item.backVi})`).join(', ')}`;
      }
      if (currentStep === 2) {
        return `Ngữ pháp: ${lesson.grammar.titleVi}. ${lesson.grammar.summaryVi}`;
      }
      if (currentStep === 3) {
        return `Nghe & Đọc: ${lesson.grammarFocusEn} / ${lesson.vocabTopicEn}`;
      }
      if (currentStep === 4) {
        return `Tập viết: ${lesson.writing.promptVi} (${lesson.writing.requiredKeywords.join(', ')})`;
      }
      return `Tập nói: ${lesson.speaking.instructionVi} — "${lesson.speaking.targetText}"`;
    }

    if (currentStep === 1) {
      return `Mini-Check Nghe: ${lesson.listening.map((q) => q.promptEn).join(' | ')}`;
    }
    if (currentStep === 2) {
      return `Mini-Check Đọc: ${lesson.reading.map((q) => q.questionEn).join(' | ')}`;
    }
    if (currentStep === 3) {
      return `Mini-Check Viết: ${lesson.writing.promptVi}`;
    }
    return `Mini-Check Nói: ${lesson.speaking.instructionVi} — "${lesson.speaking.targetText}"`;
  }, [lesson, currentStep]);

  function computeMiniCheckScore(): number {
    const listeningTotal = lesson.listening.length;
    const listeningCorrect = lesson.listening.filter(
      (q) => listeningAnswers[q.id] === q.correctIndex
    ).length;
    const listeningPoints =
      listeningTotal > 0 ? Math.round((listeningCorrect / listeningTotal) * 25) : 25;

    const readingTotal = lesson.reading.length;
    const readingCorrect = lesson.reading.filter(
      (q) => readingAnswers[q.id] === q.correctIndex
    ).length;
    const readingPoints = readingTotal > 0 ? Math.round((readingCorrect / readingTotal) * 25) : 25;

    const writingPoints = writingResult ? (writingResult.isGood ? 25 : 18) : 15;

    let speakingPoints = 15;
    if (speakingOutcome?.kind === 'audio') {
      speakingPoints =
        speakingOutcome.clarityLevel === 'great'
          ? 25
          : speakingOutcome.clarityLevel === 'good'
            ? 20
            : 15;
    } else if (speakingOutcome?.kind === 'typed') {
      speakingPoints = speakingOutcome.isGood ? 22 : 18;
    }

    return Math.min(100, listeningPoints + readingPoints + writingPoints + speakingPoints);
  }

  function handleStepChange(targetStep: number) {
    const next = clampStep(targetStep, totalSteps);
    setCurrentStep(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    stepProgressMutation.mutate({
      status: 'in_progress',
      currentStep: next,
      dateKey: getBrowserDateKey(),
    });
  }

  async function handleComplete() {
    if (completing) return;

    const score = lesson.kind === 'mini_check' ? computeMiniCheckScore() : undefined;
    try {
      const data = await completeLessonMutation.mutateAsync({
        status: 'completed',
        currentStep: totalSteps,
        miniCheckScore: score,
        dateKey: getBrowserDateKey(),
      });

      setSeededCardsCount(data.seededCardsCount);
      setFinalScore(score ?? null);
      setCompleted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      const message = error instanceof Error ? error.message : VI_COPY.errors.internal;
      toast.error(message);
    }
  }

  function renderListeningSection(questions: ListeningQuestion[]) {
    return (
      <div className="space-y-4">
        {questions.map((question, idx) => {
          const selected = listeningAnswers[question.id];
          const answered = selected !== undefined;
          const isCorrect = selected === question.correctIndex;

          return (
            <Card key={question.id} className="bg-card">
              <CardHeader className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary" className="rounded-full font-normal">
                    <Headphones className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>{question.toeicTag}</span>
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Câu nghe {idx + 1}/{questions.length}
                  </span>
                </div>
                <CardTitle className="text-lg font-semibold tracking-tight text-foreground">
                  Nghe câu hỏi và chọn đáp án phù hợp nhất
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="rounded-lg border border-border bg-secondary/60 p-4">
                  <AudioPlayButton text={question.promptEn} audioUrl={question.audioUrl} />
                </div>

                <div className="space-y-2">
                  {question.options.map((option, optionIdx) => {
                    const isPicked = selected === optionIdx;
                    const isRightOption = optionIdx === question.correctIndex;

                    return (
                      <Button
                        key={optionIdx}
                        type="button"
                        variant="subtle"
                        onClick={() =>
                          setListeningAnswers((prev) => ({ ...prev, [question.id]: optionIdx }))
                        }
                        className={cn(
                          'h-auto min-h-11 w-full justify-start gap-3 whitespace-normal rounded-lg px-4 py-3 text-left text-sm font-normal',
                          answered &&
                            isRightOption &&
                            'border-success bg-success/10 text-foreground hover:bg-success/10',
                          answered &&
                            isPicked &&
                            !isRightOption &&
                            'border-warning bg-warning/10 text-foreground hover:bg-warning/10'
                        )}
                      >
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-xs font-medium text-foreground">
                          {OPTION_LETTERS[optionIdx]}
                        </span>
                        <span className="leading-snug">{option}</span>
                      </Button>
                    );
                  })}
                </div>

                {answered ? (
                  <div className="space-y-2.5 rounded-lg border border-border bg-secondary/50 p-4 text-sm">
                    <p
                      className={cn(
                        'font-medium',
                        isCorrect ? 'text-success' : 'text-accent-foreground'
                      )}
                    >
                      {isCorrect
                        ? 'Chính xác rồi! Tai bạn bắt ý rất tốt.'
                        : `Chưa khớp một chút — đáp án đúng là ${OPTION_LETTERS[question.correctIndex]}.`}
                    </p>
                    <p className="font-mono text-xs leading-relaxed text-muted-foreground">
                      {question.transcriptEn}
                    </p>
                    <p className="leading-relaxed text-foreground">{question.explanationVi}</p>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  }

  function renderReadingSection(questions: ReadingQuestion[]) {
    return (
      <div className="space-y-4">
        {questions.map((question, idx) => {
          const selected = readingAnswers[question.id];
          const answered = selected !== undefined;
          const isCorrect = selected === question.correctIndex;

          return (
            <Card key={question.id} className="bg-card">
              <CardHeader className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary" className="rounded-full font-normal">
                    <BookOpen className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>{question.toeicTag}</span>
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Câu đọc {idx + 1}/{questions.length}
                  </span>
                </div>
                {question.passageEn ? (
                  <div className="rounded-lg border border-border bg-secondary/60 p-4 text-sm leading-relaxed whitespace-pre-line text-foreground">
                    {question.passageEn}
                  </div>
                ) : null}
                <CardTitle className="pt-1 text-base font-semibold leading-snug text-foreground">
                  {question.questionEn}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {question.options.map((option, optionIdx) => {
                    const isPicked = selected === optionIdx;
                    const isRightOption = optionIdx === question.correctIndex;

                    return (
                      <Button
                        key={optionIdx}
                        type="button"
                        variant="subtle"
                        onClick={() =>
                          setReadingAnswers((prev) => ({ ...prev, [question.id]: optionIdx }))
                        }
                        className={cn(
                          'h-auto min-h-11 w-full justify-start gap-3 whitespace-normal rounded-lg px-4 py-3 text-left text-sm font-normal',
                          answered &&
                            isRightOption &&
                            'border-success bg-success/10 text-foreground hover:bg-success/10',
                          answered &&
                            isPicked &&
                            !isRightOption &&
                            'border-warning bg-warning/10 text-foreground hover:bg-warning/10'
                        )}
                      >
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-xs font-medium text-foreground">
                          {OPTION_LETTERS[optionIdx]}
                        </span>
                        <span className="leading-snug">{option}</span>
                      </Button>
                    );
                  })}
                </div>

                {answered ? (
                  <div className="space-y-1.5 rounded-lg border border-border bg-secondary/50 p-4 text-sm">
                    <p
                      className={cn(
                        'font-medium',
                        isCorrect ? 'text-success' : 'text-accent-foreground'
                      )}
                    >
                      {isCorrect
                        ? 'Chuẩn rồi! Bạn nắm chắc điểm ngữ pháp này.'
                        : `Gần đúng rồi — đáp án đúng là ${OPTION_LETTERS[question.correctIndex]}.`}
                    </p>
                    <p className="leading-relaxed text-foreground">{question.explanationVi}</p>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  }

  if (completed) {
    return (
      <div className="space-y-6">
        <Card className="bg-card">
          <CardHeader className="items-start space-y-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 className="size-6" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <Badge variant="secondary" className="rounded-full font-normal">
                {lesson.unitLabel} · {lesson.cefrLevel}
              </Badge>
              <CardTitle className="text-2xl font-semibold tracking-tight text-foreground">
                {VI_COPY.lesson.completedTitle}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                {lesson.kind === 'mini_check'
                  ? 'Bạn đã hoàn thành bài kiểm tra nhanh đủ cả 4 kỹ năng Nghe – Đọc – Viết – Nói.'
                  : VI_COPY.lesson.completedSeeded(seededCardsCount)}
              </CardDescription>
            </div>
          </CardHeader>

          {finalScore !== null ? (
            <CardContent>
              <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/60 px-4 py-3.5">
                <span className="text-sm text-muted-foreground">Điểm tổng hợp Mini-Check</span>
                <span className="text-2xl font-semibold text-foreground">
                  {finalScore}/100
                </span>
              </div>
            </CardContent>
          ) : null}

          <CardFooter className="flex flex-wrap gap-3">
            <Button
              asChild
              className="min-h-11 flex-1 touch-manipulation active:scale-[0.99] sm:flex-none"
            >
              <Link href="/flashcards">
                <LinkPendingBar />
                <Layers className="size-4" strokeWidth={1.75} aria-hidden="true" />
                <span>{VI_COPY.lesson.goToFlashcards}</span>
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="min-h-11 flex-1 touch-manipulation active:scale-[0.99] sm:flex-none"
            >
              <Link href="/">
                <LinkPendingBar />
                <span>{VI_COPY.lesson.backHome}</span>
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-w-0 pb-24 sm:pb-12 lg:grid lg:grid-cols-[256px_minmax(0,1fr)] lg:items-start lg:gap-12">
      <aside className="hidden lg:sticky lg:top-24 lg:flex lg:flex-col lg:gap-5" aria-label="Các bước bài học">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="-ml-3 self-start text-muted-foreground"
        >
          <Link href="/roadmap">
            <LinkPendingBar />
            <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{VI_COPY.nav.roadmap}</span>
          </Link>
        </Button>
        <div className="space-y-1.5">
          <p className="text-xs text-muted-foreground">
            {lesson.unitLabel} · <span className="font-mono">{lesson.cefrLevel}</span>
          </p>
          <h1 className="text-xl font-medium leading-snug tracking-tight">{lesson.titleVi}</h1>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Bước {currentStep}/{totalSteps}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <Progress value={progressPercent} aria-label="Tiến độ bài học" className="h-1.5" />
        </div>
        <ol className="flex flex-col gap-0.5">
          {stepLabels.map((label, index) => {
            const stepNumber = index + 1;
            const isCurrent = stepNumber === currentStep;
            const isPast = stepNumber < currentStep;
            return (
              <li key={label}>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => handleStepChange(stepNumber)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'h-11 w-full justify-start gap-2.5 px-3.5 text-sm font-normal',
                    isCurrent && 'bg-accent font-semibold text-accent-foreground hover:bg-accent hover:text-accent-foreground',
                    !isCurrent && 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  )}
                >
                  <span
                    className={cn(
                      'flex size-5.5 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                      isCurrent && 'bg-primary text-primary-foreground',
                      !isCurrent && isPast && 'bg-success/15 text-success',
                      !isCurrent && !isPast && 'bg-secondary text-muted-foreground'
                    )}
                  >
                    {isPast ? <CheckCircle2 className="size-3.5" strokeWidth={1.75} aria-hidden="true" /> : stepNumber}
                  </span>
                  {label}
                </Button>
              </li>
            );
          })}
        </ol>
      </aside>

      <div className="min-w-0 space-y-6">
      <div className="space-y-4 lg:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="-ml-2 min-h-9 touch-manipulation text-muted-foreground active:scale-[0.98]"
          >
            <Link href="/roadmap">
              <LinkPendingBar />
              <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{VI_COPY.nav.roadmap}</span>
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="rounded-full font-normal">
              {lesson.unitLabel}
            </Badge>
            <Badge variant="outline" className="rounded-full font-mono text-xs">
              {lesson.cefrLevel}
            </Badge>
          </div>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">
            {lesson.titleVi}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">{lesson.subtitleVi}</p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Bước {currentStep}/{totalSteps} ·{' '}
              <strong className="font-medium text-foreground">{currentStepLabel}</strong>
            </span>
            <span>{progressPercent}%</span>
          </div>
          <Progress value={progressPercent} aria-label="Tiến độ bài học" />
          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pt-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
            {stepLabels.map((label, index) => {
              const stepNumber = index + 1;
              const isCurrent = stepNumber === currentStep;
              const isPast = stepNumber < currentStep;
              return (
                <Button
                  key={label}
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() => handleStepChange(stepNumber)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'min-h-11 shrink-0 touch-manipulation whitespace-nowrap rounded-full px-3.5 text-xs sm:min-h-9',
                    isCurrent && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground',
                    !isCurrent && isPast && 'bg-secondary text-foreground',
                    !isCurrent && !isPast && 'text-muted-foreground'
                  )}
                >
                  {stepNumber}. {label}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {lesson.kind === 'lesson' && currentStep === 1 ? (
        <section className="space-y-4">
          {ipaFocusSounds.length > 0 ? (
            <IpaSoundBoard
              sounds={ipaFocusSounds}
              mode="lesson"
              titleVi={`Các âm IPA của bài hôm nay (${ipaFocusSounds.length} âm)`}
              subtitleVi="Chạm vào từng ký hiệu để nghe mẫu, xem cách đặt môi lưỡi rồi đọc theo nhé."
            />
          ) : null}

          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight text-heading">
              Từ vựng trọng tâm hôm nay ({lesson.vocab.length} từ)
            </h2>
            <p className="text-sm text-muted-foreground">
              Nghe chậm 0.75x trước, đọc nhẩm theo mẹo nhấn trọng âm rồi lướt qua câu ví dụ nhé.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            {lesson.vocab.map((item) => (
              <Card key={item.frontEn} className="min-w-0 bg-card">
                <CardHeader className="space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <CardTitle className="text-2xl font-semibold tracking-tight text-foreground">
                          {item.frontEn}
                        </CardTitle>
                        <span className="font-mono text-sm text-muted-foreground">
                          {item.phonetic}
                        </span>
                      </div>
                      <p className="text-base font-medium text-primary">{item.backVi}</p>
                    </div>
                    <Badge variant="secondary" className="rounded-full font-mono text-xs">
                      {item.stressGuide}
                    </Badge>
                  </div>
                  <AudioPlayButton text={item.frontEn} audioUrl={item.audioUrl} compact />
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="rounded-lg border border-border bg-accent p-3 text-xs leading-relaxed text-accent-foreground">
                    <span className="font-medium">Mẹo phát âm: </span>
                    {item.pronunciationTipVi}
                  </div>

                  <div className="space-y-1.5 rounded-lg border border-border bg-secondary/50 p-3.5">
                    <p className="text-sm font-medium leading-snug text-foreground">
                      {item.exampleEn}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">{item.exampleVi}</p>
                    <AudioPlayButton text={item.exampleEn} compact showSlow={false} className="pt-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      {lesson.kind === 'lesson' && currentStep === 2 ? (
        <section className="space-y-4">
          <Card className="bg-card">
            <CardHeader className="space-y-2">
              <Badge variant="secondary" className="rounded-full font-normal">
                {lesson.grammarFocusEn}
              </Badge>
              <CardTitle className="text-xl font-semibold tracking-tight text-foreground">
                {lesson.grammar.titleVi}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed text-foreground">
                {lesson.grammar.summaryVi}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg border border-border bg-accent p-4 text-sm leading-relaxed text-accent-foreground">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="font-medium">Bẫy người Việt hay gặp</p>
                  <p className="mt-1">{lesson.grammar.vietEnglishTrapVi}</p>
                </div>
              </div>

              {lesson.grammar.confusedWords && lesson.grammar.confusedWords.length > 0 ? (
                <div className="space-y-2.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Cặp từ dễ nhầm trong TOEIC
                  </p>
                  <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
                    {lesson.grammar.confusedWords.map((pair) => (
                      <div
                        key={pair.pair}
                        className="min-w-0 rounded-lg border border-border bg-secondary/60 p-3.5 text-sm"
                      >
                        <p className="break-words font-mono text-xs font-medium text-primary">
                          {pair.pair}
                        </p>
                        <p className="mt-1 leading-relaxed text-foreground">{pair.explanationVi}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <Separator />

              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Mẫu câu dùng ngay
                </p>
                <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
                  {lesson.grammar.patterns.map((pattern) => (
                    <div
                      key={pattern.templateEn}
                      className="min-w-0 space-y-2 rounded-lg border border-border bg-background p-4"
                    >
                      <p className="break-words font-mono text-sm font-medium text-primary">
                        {pattern.templateEn}
                      </p>
                      <p className="text-xs text-muted-foreground">{pattern.meaningVi}</p>
                      <div className="space-y-1 pt-1">
                        <p className="text-sm font-medium text-foreground">{pattern.exampleEn}</p>
                        <p className="text-xs text-muted-foreground">{pattern.exampleVi}</p>
                        <AudioPlayButton
                          text={pattern.exampleEn}
                          compact
                          showSlow={false}
                          className="pt-1"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}

      {lesson.kind === 'lesson' && currentStep === 3 ? (
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight text-heading">
              Luyện nhanh Nghe & Đọc
            </h2>
            <p className="text-sm text-muted-foreground">
              Chọn đáp án để xem giải thích ngay — sai cũng không sao, xem giải thích là nhớ luôn.
            </p>
          </div>
          <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
            <div className="min-w-0">{renderListeningSection(lesson.listening)}</div>
            <div className="min-w-0">{renderReadingSection(lesson.reading)}</div>
          </div>
        </section>
      ) : null}

      {lesson.kind === 'lesson' && currentStep === 4 ? (
        <div className="max-w-4xl">
          <WritingPracticeStep
            prompt={lesson.writing}
            cefrLevel={lesson.cefrLevel}
            onEvaluated={setWritingResult}
          />
        </div>
      ) : null}

      {lesson.kind === 'lesson' && currentStep === 5 ? (
        <div className="max-w-4xl">
          <SpeakingPracticeStep prompt={lesson.speaking} onEvaluated={setSpeakingOutcome} />
        </div>
      ) : null}

      {lesson.kind === 'mini_check' && currentStep === 1 ? (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight text-heading">
              Phần 1 · Nghe hiểu ngắn
            </h2>
            <p className="text-sm text-muted-foreground">
              Bấm nghe từng câu rồi chọn câu trả lời tự nhiên nhất.
            </p>
          </div>
          {renderListeningSection(lesson.listening)}
        </section>
      ) : null}

      {lesson.kind === 'mini_check' && currentStep === 2 ? (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight text-heading">
              Phần 2 · Đọc hiểu & Ngữ pháp
            </h2>
            <p className="text-sm text-muted-foreground">
              Đọc kỹ ngữ cảnh và chọn phương án chính xác nhất.
            </p>
          </div>
          {renderReadingSection(lesson.reading)}
        </section>
      ) : null}

      {lesson.kind === 'mini_check' && currentStep === 3 ? (
        <div className="max-w-4xl">
          <WritingPracticeStep
            prompt={lesson.writing}
            cefrLevel={lesson.cefrLevel}
            onEvaluated={setWritingResult}
          />
        </div>
      ) : null}

      {lesson.kind === 'mini_check' && currentStep === 4 ? (
        <div className="max-w-4xl">
          <SpeakingPracticeStep prompt={lesson.speaking} onEvaluated={setSpeakingOutcome} />
        </div>
      ) : null}

      <div className="space-y-2.5 pt-2">
        {completing ? (
          <Skeleton
            aria-live="polite"
            aria-label="Đang lưu tiến độ bài học"
            className="h-1.5 w-full rounded-full"
          />
        ) : null}
        <div className="flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={currentStep === 1}
            onClick={() => handleStepChange(currentStep - 1)}
            className="min-h-11 touch-manipulation px-4 active:scale-[0.99]"
          >
            <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{VI_COPY.lesson.prevStep}</span>
          </Button>

          {currentStep < totalSteps ? (
            <Button
              type="button"
              onClick={() => handleStepChange(currentStep + 1)}
              className="min-h-11 touch-manipulation px-6 active:scale-[0.99]"
            >
              <span>{VI_COPY.lesson.nextStep}</span>
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          ) : (
            <Button
              type="button"
              disabled={completing}
              onClick={() => void handleComplete()}
              className="min-h-11 touch-manipulation px-6 active:scale-[0.99]"
            >
              <Sparkles
                className={cn('size-4', completing && 'animate-pulse')}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className={cn(completing && 'animate-pulse')}>
                {completing ? 'Đang lưu tiến độ...' : VI_COPY.lesson.completeLesson}
              </span>
            </Button>
          )}
        </div>
      </div>

      </div>

      <TutorDrawer
        lessonId={lesson.id}
        lessonTitle={`${lesson.unitLabel}: ${lesson.titleVi}`}
        stepLabel={currentStepLabel}
        itemContext={itemContext}
        initialMessages={initialTutorMessages}
      />
    </div>
  );
}
