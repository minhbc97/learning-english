'use client';

import { type FormEvent, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  PenLine,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import { AudioPlayButton } from '@/components/features/audio/AudioPlayButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import type { CefrLevel, WritingPrompt } from '@/content/schema';
import { VI_COPY } from '@/copy/vi';
import { useEvaluateWritingMutation } from '@/hooks/useLearningQueries';
import type { WritingEvaluation } from '@/providers/ai/schemas';
import { cn } from '@/lib/utils';

interface WritingPracticeStepProps {
  prompt: WritingPrompt;
  cefrLevel: CefrLevel;
  onEvaluated?: (evaluation: WritingEvaluation) => void;
}

function getBrowserDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function WritingPracticeStep({
  prompt,
  cefrLevel,
  onEvaluated,
}: WritingPracticeStepProps) {
  const [sentence, setSentence] = useState('');
  const [evaluation, setEvaluation] = useState<WritingEvaluation | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [showSample, setShowSample] = useState(false);

  const evaluateWritingMutation = useEvaluateWritingMutation();
  const submitting = evaluateWritingMutation.isPending;

  const normalizedSentence = sentence.toLowerCase();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = sentence.trim();
    if (!trimmed || submitting) return;

    setErrorText(null);

    try {
      const data = await evaluateWritingMutation.mutateAsync({
        prompt: `${prompt.promptVi} — ${prompt.contextEn}`,
        requiredKeywords: [...prompt.requiredKeywords],
        userSentence: trimmed,
        cefrLevel,
        dateKey: getBrowserDateKey(),
      });

      setEvaluation(data);
      onEvaluated?.(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : VI_COPY.errors.aiUnavailable;
      setErrorText(message);
      toast.error(message);
    }
  }

  return (
    <div className="space-y-4">
      <Card className="border-border bg-card shadow-xs">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="secondary" className="rounded-full font-normal">
              <PenLine className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{prompt.toeicTag}</span>
            </Badge>
            <Badge variant="outline" className="rounded-full font-mono text-xs">
              {cefrLevel}
            </Badge>
          </div>
          <CardTitle className="font-serif text-xl font-normal tracking-tight text-foreground">
            Viết 1 câu ứng dụng thực tế
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed text-muted-foreground">
            {prompt.promptVi}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="rounded-xl border border-border bg-secondary/60 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Tình huống
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground">{prompt.contextEn}</p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              Từ khóa cần có trong câu của bạn:
            </p>
            <div className="flex flex-wrap gap-2">
              {prompt.requiredKeywords.map((keyword) => {
                const matched = normalizedSentence.includes(keyword.toLowerCase());
                return (
                  <Badge
                    key={keyword}
                    variant={matched ? 'secondary' : 'outline'}
                    className={cn(
                      'rounded-full px-3 py-1 font-mono text-xs',
                      matched && 'border-success/40 bg-success/10 text-success'
                    )}
                  >
                    {matched ? (
                      <Check className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                    ) : null}
                    <span>{keyword}</span>
                  </Badge>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <Textarea
              value={sentence}
              onChange={(event) => setSentence(event.target.value)}
              placeholder="Gõ 1 câu tiếng Anh ngắn gọn của bạn ở đây..."
              aria-label="Câu tiếng Anh của bạn"
              disabled={submitting}
              rows={3}
              className="min-h-24 bg-background text-base leading-relaxed"
            />

            {errorText ? (
              <p role="alert" className="text-sm text-destructive">
                {errorText}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="submit"
                disabled={submitting || !sentence.trim()}
                className="min-h-11 flex-1 touch-manipulation active:scale-[0.99] sm:flex-none"
              >
                <Sparkles
                  className={cn('size-4', submitting && 'animate-pulse')}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className={cn(submitting && 'animate-pulse')}>
                  {submitting ? 'AI đang xem câu...' : VI_COPY.lesson.writingSubmit}
                </span>
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowSample((prev) => !prev)}
                className="min-h-11 text-muted-foreground"
              >
                <span>{showSample ? 'Ẩn câu mẫu' : 'Xem câu mẫu tham khảo'}</span>
                {showSample ? (
                  <ChevronUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ChevronDown className="size-4" strokeWidth={1.75} aria-hidden="true" />
                )}
              </Button>
            </div>
          </form>

          {showSample ? (
            <div className="space-y-2.5 rounded-xl border border-border bg-secondary/50 p-4">
              <p className="text-xs font-medium text-muted-foreground">Câu mẫu gợi ý</p>
              <p className="text-base font-medium leading-snug text-foreground">
                {prompt.sampleAnswerEn}
              </p>
              <AudioPlayButton text={prompt.sampleAnswerEn} compact />
            </div>
          ) : null}
        </CardContent>
      </Card>

      {submitting ? (
        <Card
          aria-live="polite"
          aria-label="AI đang chấm câu viết của bạn"
          className="border-border bg-card shadow-xs"
        >
          <CardHeader className="space-y-3">
            <Skeleton className="h-6 w-36 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2.5 rounded-xl border border-border bg-secondary/60 p-4">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-5 w-11/12" />
              <Skeleton className="h-8 w-28 rounded-lg" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </CardContent>
        </Card>
      ) : evaluation ? (
        <Card className="border-border bg-card shadow-xs">
          <CardHeader className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Badge
                variant="secondary"
                className={cn(
                  'rounded-full',
                  evaluation.isGood
                    ? 'bg-success/15 text-success'
                    : 'bg-accent text-accent-foreground'
                )}
              >
                <CheckCircle2 className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{evaluation.isGood ? 'Câu tự nhiên rồi!' : 'Gợi ý chỉnh nhẹ'}</span>
              </Badge>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEvaluation(null)}
                className="min-h-9 text-xs text-muted-foreground"
              >
                <RotateCcw className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{VI_COPY.lesson.writingRetry}</span>
              </Button>
            </div>
            <p className="text-sm leading-relaxed text-foreground">{evaluation.praiseVi}</p>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2.5 rounded-xl border border-border bg-secondary/60 p-4">
              <p className="text-xs font-medium text-muted-foreground">Câu gợi ý tự nhiên</p>
              <p className="text-base font-semibold leading-snug text-foreground">
                {evaluation.correctedSentence}
              </p>
              <AudioPlayButton text={evaluation.correctedSentence} compact />
            </div>

            {evaluation.tipsVi.length > 0 ? (
              <>
                <Separator />
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">Mẹo nhỏ để nhớ lâu</p>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-foreground">
                    {evaluation.tipsVi.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : null}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
