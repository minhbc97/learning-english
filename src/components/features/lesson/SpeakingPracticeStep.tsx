'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Keyboard,
  Mic,
  SkipForward,
  Sparkles,
  Square,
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
import { APP_DEFAULTS, AUDIO_LIMITS } from '@/config/constants';
import type { SpeakingPrompt } from '@/content/schema';
import { VI_COPY } from '@/copy/vi';
import {
  isRecordingSupported,
  pickSupportedAudioMimeType,
  validateRecordingGuard,
} from '@/domain/audio/recorder';
import {
  useEvaluateSpeakingMutation,
  useEvaluateWritingMutation,
} from '@/hooks/useLearningQueries';
import type { SpeakingEvaluation, WritingEvaluation } from '@/providers/ai/schemas';
import { cn } from '@/lib/utils';

export type SpeakingOutcome =
  | { kind: 'audio'; clarityLevel: SpeakingEvaluation['clarityLevel'] }
  | { kind: 'typed'; isGood: boolean }
  | { kind: 'skipped' };

interface SpeakingPracticeStepProps {
  prompt: SpeakingPrompt;
  onEvaluated?: (outcome: SpeakingOutcome) => void;
}

const MAX_RECORDING_SECONDS = Math.round(AUDIO_LIMITS.MAX_DURATION_MS / 1000);

function getBrowserDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.min(MAX_RECORDING_SECONDS, totalSeconds));
  return `00:${String(clamped).padStart(2, '0')}`;
}

function getClarityBadge(clarityLevel: SpeakingEvaluation['clarityLevel']): {
  label: string;
  className: string;
} {
  if (clarityLevel === 'great') {
    return { label: 'Rõ ràng, tự nhiên', className: 'bg-success/15 text-success' };
  }
  if (clarityLevel === 'good') {
    return { label: 'Khá rõ, dễ hiểu', className: 'bg-accent text-accent-foreground' };
  }
  return {
    label: 'Thử đọc chậm thêm lần nữa nhé',
    className: 'bg-warning/15 text-warning-foreground',
  };
}

function resolveFileExtension(mimeType: string): string {
  if (mimeType.includes('mp4')) return 'm4a';
  if (mimeType.includes('ogg')) return 'ogg';
  return 'webm';
}

export function SpeakingPracticeStep({ prompt, onEvaluated }: SpeakingPracticeStepProps) {
  const [micSupported, setMicSupported] = useState(true);
  const [recording, setRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [speakingFeedback, setSpeakingFeedback] = useState<SpeakingEvaluation | null>(null);

  const [showSample, setShowSample] = useState(false);
  const [showFallbackInput, setShowFallbackInput] = useState(false);
  const [fallbackText, setFallbackText] = useState('');
  const [fallbackFeedback, setFallbackFeedback] = useState<WritingEvaluation | null>(null);
  const [skipped, setSkipped] = useState(false);

  const evaluateSpeakingMutation = useEvaluateSpeakingMutation();
  const evaluateFallbackMutation = useEvaluateWritingMutation();
  const evaluating = evaluateSpeakingMutation.isPending;
  const fallbackSubmitting = evaluateFallbackMutation.isPending;

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef<number>(0);
  const tickIntervalRef = useRef<number | null>(null);
  const autoStopTimeoutRef = useRef<number | null>(null);
  const unmountedRef = useRef(false);
  const acquiringMicRef = useRef(false);

  useEffect(() => {
    unmountedRef.current = false;
    setMicSupported(isRecordingSupported());

    return () => {
      unmountedRef.current = true;
      if (tickIntervalRef.current !== null) {
        window.clearInterval(tickIntervalRef.current);
      }
      if (autoStopTimeoutRef.current !== null) {
        window.clearTimeout(autoStopTimeoutRef.current);
      }
      if (recorderRef.current) {
        recorderRef.current.ondataavailable = null;
        recorderRef.current.onstop = null;
        if (recorderRef.current.state !== 'inactive') {
          try {
            recorderRef.current.stop();
          } catch {
            // Ignore recorder cleanup errors
          }
        }
        recorderRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  function clearTimers() {
    if (tickIntervalRef.current !== null) {
      window.clearInterval(tickIntervalRef.current);
      tickIntervalRef.current = null;
    }
    if (autoStopTimeoutRef.current !== null) {
      window.clearTimeout(autoStopTimeoutRef.current);
      autoStopTimeoutRef.current = null;
    }
  }

  function releaseStream() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }

  async function uploadRecording(blob: Blob, durationMs: number, mimeType: string) {
    const guard = validateRecordingGuard(durationMs, blob.size);
    if (!guard.ok) {
      setErrorText(guard.reasonVi);
      toast.info(guard.reasonVi);
      return;
    }

    setErrorText(null);

    try {
      const formData = new FormData();
      const extension = resolveFileExtension(mimeType);
      formData.append('audio', blob, `speaking.${extension}`);
      formData.append('targetText', prompt.targetText);
      formData.append('taskType', prompt.taskType);
      formData.append('dateKey', getBrowserDateKey());
      formData.append('contextPrompt', prompt.instructionVi);

      const data = await evaluateSpeakingMutation.mutateAsync(formData);
      if (unmountedRef.current) return;

      setSpeakingFeedback(data);
      setSkipped(false);
      onEvaluated?.({ kind: 'audio', clarityLevel: data.clarityLevel });
    } catch (error) {
      if (unmountedRef.current) return;
      const message = error instanceof Error ? error.message : VI_COPY.errors.aiUnavailable;
      setErrorText(message);
      toast.error(message);
    }
  }

  async function handleStartRecording() {
    if (acquiringMicRef.current || recording) {
      return;
    }
    if (!isRecordingSupported()) {
      setMicSupported(false);
      setErrorText(VI_COPY.errors.micUnsupported);
      return;
    }

    acquiringMicRef.current = true;
    setErrorText(null);
    setSkipped(false);
    setElapsedSeconds(0);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (unmountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;

      const preferredMime = pickSupportedAudioMimeType((mime) =>
        typeof MediaRecorder.isTypeSupported === 'function'
          ? MediaRecorder.isTypeSupported(mime)
          : false
      );
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      startedAtRef.current = Date.now();
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        clearTimers();
        releaseStream();
        if (unmountedRef.current) {
          chunksRef.current = [];
          return;
        }
        setRecording(false);

        const durationMs = Date.now() - startedAtRef.current;
        const mimeType = recorder.mimeType || preferredMime || AUDIO_LIMITS.RECORDER_MIME_PRIORITY[1];
        const blob = new Blob(chunksRef.current, { type: mimeType });
        chunksRef.current = [];

        void uploadRecording(blob, durationMs, mimeType);
      };

      recorder.start();
      setRecording(true);

      tickIntervalRef.current = window.setInterval(() => {
        const seconds = Math.floor((Date.now() - startedAtRef.current) / 1000);
        setElapsedSeconds(Math.min(seconds, MAX_RECORDING_SECONDS));
      }, 250);

      autoStopTimeoutRef.current = window.setTimeout(() => {
        if (recorderRef.current && recorderRef.current.state === 'recording') {
          recorderRef.current.stop();
        }
      }, AUDIO_LIMITS.MAX_DURATION_MS);
    } catch (err) {
      releaseStream();
      clearTimers();
      setRecording(false);

      const errorName = err instanceof Error ? err.name : '';
      if (errorName === 'NotAllowedError' || errorName === 'PermissionDeniedError') {
        setErrorText(VI_COPY.errors.micDenied);
      } else {
        setErrorText(VI_COPY.errors.micUnsupported);
      }
    } finally {
      acquiringMicRef.current = false;
    }
  }

  function handleStopRecording() {
    if (recorderRef.current && recorderRef.current.state === 'recording') {
      recorderRef.current.stop();
    }
  }

  async function handleFallbackSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = fallbackText.trim();
    if (!trimmed || fallbackSubmitting) return;

    setErrorText(null);

    try {
      const data = await evaluateFallbackMutation.mutateAsync({
        prompt: `${prompt.instructionVi} — Nội dung mẫu: ${prompt.targetText}`,
        requiredKeywords: [],
        userSentence: trimmed,
        cefrLevel: APP_DEFAULTS.DEFAULT_CEFR_LEVEL,
        dateKey: getBrowserDateKey(),
      });
      if (unmountedRef.current) return;

      setFallbackFeedback(data);
      setSkipped(false);
      onEvaluated?.({ kind: 'typed', isGood: data.isGood });
    } catch (error) {
      if (unmountedRef.current) return;
      const message = error instanceof Error ? error.message : VI_COPY.errors.aiUnavailable;
      setErrorText(message);
      toast.error(message);
    }
  }

  function handleSkipSpeaking() {
    setSkipped(true);
    setErrorText(null);
    onEvaluated?.({ kind: 'skipped' });
    toast.info('Đã ghi nhận bỏ qua bước nói hôm nay — lúc nào tiện chỗ yên tĩnh bạn tập lại sau nhé.');
  }

  const taskLabel =
    prompt.taskType === 'read_aloud' ? 'Đọc to câu mẫu' : 'Trả lời ngắn 1–2 câu';

  return (
    <div className="space-y-4">
      <Card className="bg-card">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="rounded-full font-normal">
              <Mic className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{prompt.toeicTag}</span>
            </Badge>
            <Badge variant="outline" className="rounded-full text-xs font-normal">
              {taskLabel}
            </Badge>
          </div>
          <CardTitle className="text-xl font-semibold tracking-tight text-foreground">
            Tập nói nhẹ nhàng trong {MAX_RECORDING_SECONDS} giây
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed text-muted-foreground">
            {prompt.instructionVi}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="space-y-3 rounded-lg border border-border bg-secondary/60 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {prompt.taskType === 'read_aloud' ? 'Câu mẫu cần đọc' : 'Câu hỏi gợi ý'}
            </p>
            <p className="text-base font-semibold leading-snug text-foreground">
              {prompt.targetText}
            </p>
            <AudioPlayButton text={prompt.targetText} audioUrl={prompt.audioUrl} />
          </div>

          <div className="rounded-lg border border-border bg-accent p-3.5 text-sm leading-relaxed text-accent-foreground">
            <span className="font-medium">Mẹo phát âm cần chú ý: </span>
            {prompt.pronunciationFocusVi}
          </div>

          {prompt.sampleResponseEn ? (
            <div className="space-y-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowSample((prev) => !prev)}
                className="min-h-9 px-2 text-xs text-muted-foreground"
              >
                <span>{showSample ? 'Ẩn câu trả lời mẫu' : 'Xem câu trả lời mẫu gợi ý'}</span>
                {showSample ? (
                  <ChevronUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ChevronDown className="size-4" strokeWidth={1.75} aria-hidden="true" />
                )}
              </Button>

              {showSample ? (
                <div className="space-y-2 rounded-lg border border-border bg-secondary/50 p-3.5">
                  <p className="text-sm font-medium text-foreground">{prompt.sampleResponseEn}</p>
                  <AudioPlayButton text={prompt.sampleResponseEn} compact />
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="space-y-3">
            <div className="flex flex-col items-center gap-3 py-2">
              {!recording ? (
                <Button
                  type="button"
                  size="icon"
                  disabled={evaluating || !micSupported}
                  onClick={() => void handleStartRecording()}
                  aria-label={VI_COPY.lesson.speakingStart}
                  className="size-22 touch-manipulation rounded-full ring-8 ring-primary/15 active:scale-[0.97]"
                >
                  <Mic
                    className={cn('size-7', evaluating && 'animate-pulse')}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Button>
              ) : (
                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  onClick={handleStopRecording}
                  aria-label={VI_COPY.lesson.speakingStop}
                  className="size-22 touch-manipulation rounded-full ring-8 ring-destructive/15 active:scale-[0.97]"
                >
                  <Square className="size-7" strokeWidth={1.75} aria-hidden="true" />
                </Button>
              )}

              {recording ? (
                <p className="flex flex-col items-center gap-1 text-center">
                  <span className="text-sm font-medium text-foreground">{VI_COPY.lesson.speakingStop}</span>
                  <span className="font-mono text-xs text-destructive">
                    Đang thu · {formatSeconds(elapsedSeconds)} / {formatSeconds(MAX_RECORDING_SECONDS)}
                  </span>
                </p>
              ) : (
                <p className="flex flex-col items-center gap-1 text-center">
                  <span className={cn('text-sm font-medium text-foreground', evaluating && 'animate-pulse')}>
                    {evaluating ? 'AI đang nghe và góp ý...' : VI_COPY.lesson.speakingStart}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Tự dừng gọn ở {MAX_RECORDING_SECONDS} giây
                  </span>
                </p>
              )}
            </div>

            {!micSupported ? (
              <p className="text-xs leading-relaxed text-muted-foreground">
                {VI_COPY.errors.micUnsupported}
              </p>
            ) : null}

            {errorText ? (
              <p role="alert" className="text-sm leading-relaxed text-destructive">
                {errorText}
              </p>
            ) : null}
          </div>

          <Separator />

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="subtle"
              size="sm"
              onClick={() => setShowFallbackInput((prev) => !prev)}
              className="min-h-10 text-xs"
            >
              <Keyboard className="size-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{VI_COPY.lesson.speakingFallbackType}</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleSkipSpeaking}
              className="min-h-10 text-xs text-muted-foreground"
            >
              <SkipForward className="size-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{VI_COPY.lesson.speakingSkip}</span>
            </Button>
          </div>

          {showFallbackInput ? (
            <form
              onSubmit={handleFallbackSubmit}
              className="space-y-3 rounded-lg border border-border bg-secondary/40 p-4"
            >
              <p className="text-xs leading-relaxed text-muted-foreground">
                Gõ lại câu bạn muốn nói bằng tiếng Anh để AI vẫn chấm ý và sửa giúp bạn nhé:
              </p>
              <Textarea
                value={fallbackText}
                onChange={(event) => setFallbackText(event.target.value)}
                placeholder="Gõ câu trả lời tiếng Anh của bạn..."
                disabled={fallbackSubmitting}
                rows={2}
                className="bg-background text-sm"
              />
              <Button
                type="submit"
                size="sm"
                disabled={fallbackSubmitting || !fallbackText.trim()}
                className="min-h-10 touch-manipulation active:scale-[0.99]"
              >
                <Sparkles
                  className={cn('size-4', fallbackSubmitting && 'animate-pulse')}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className={cn(fallbackSubmitting && 'animate-pulse')}>
                  {fallbackSubmitting ? 'AI đang xem...' : 'Gửi câu thay thế'}
                </span>
              </Button>
            </form>
          ) : null}

          {skipped ? (
            <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3.5 py-2.5 text-sm text-muted-foreground">
              <CheckCircle2 className="size-4 shrink-0 text-success" strokeWidth={1.75} />
              <span>Bạn đã chọn bỏ qua bước nói hôm nay — bấm hoàn thành bài ở dưới nhé.</span>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {evaluating ? (
        <Card
          aria-live="polite"
          aria-label="AI đang nghe và góp ý phát âm"
          className="bg-card"
        >
          <CardHeader className="space-y-3">
            <Skeleton className="h-6 w-40 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 rounded-lg border border-border bg-secondary/60 p-3.5">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-4 w-11/12" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-3 w-36" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </CardContent>
        </Card>
      ) : speakingFeedback ? (
        <Card className="bg-card">
          <CardHeader className="space-y-2">
            <Badge
              variant="secondary"
              className={cn('rounded-full', getClarityBadge(speakingFeedback.clarityLevel).className)}
            >
              <CheckCircle2 className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{getClarityBadge(speakingFeedback.clarityLevel).label}</span>
            </Badge>
            <p className="text-sm leading-relaxed text-foreground">{speakingFeedback.praiseVi}</p>
          </CardHeader>

          <CardContent className="space-y-4">
            {speakingFeedback.transcript ? (
              <div className="rounded-lg border border-border bg-secondary/60 p-3.5">
                <p className="text-xs font-medium text-muted-foreground">AI nghe được từ bạn</p>
                <p className="mt-1 font-mono text-sm text-foreground">
                  {speakingFeedback.transcript}
                </p>
              </div>
            ) : null}

            {speakingFeedback.tipsVi.length > 0 ? (
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Mẹo chỉnh phát âm nhẹ</p>
                <ul className="space-y-1.5 text-sm leading-relaxed text-foreground">
                  {speakingFeedback.tipsVi.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </CardContent>
        </Card>
      ) : null}

      {fallbackSubmitting ? (
        <Card
          aria-live="polite"
          aria-label="AI đang chấm câu thay thế"
          className="bg-card"
        >
          <CardHeader className="space-y-3">
            <Skeleton className="h-6 w-36 rounded-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2 rounded-lg border border-border bg-secondary/60 p-3.5">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-4 w-11/12" />
            </div>
          </CardContent>
        </Card>
      ) : fallbackFeedback ? (
        <Card className="bg-card">
          <CardHeader className="space-y-2">
            <Badge variant="secondary" className="rounded-full bg-success/15 text-success">
              <CheckCircle2 className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Đã chấm câu thay thế</span>
            </Badge>
            <p className="text-sm leading-relaxed text-foreground">{fallbackFeedback.praiseVi}</p>
          </CardHeader>

          <CardContent className="space-y-3">
            <div className="space-y-2 rounded-lg border border-border bg-secondary/60 p-3.5">
              <p className="text-xs font-medium text-muted-foreground">Câu gợi ý tự nhiên</p>
              <p className="text-sm font-medium text-foreground">
                {fallbackFeedback.correctedSentence}
              </p>
              <AudioPlayButton text={fallbackFeedback.correctedSentence} compact />
            </div>

            {fallbackFeedback.tipsVi.length > 0 ? (
              <ul className="space-y-1.5 text-sm leading-relaxed text-foreground">
                {fallbackFeedback.tipsVi.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
