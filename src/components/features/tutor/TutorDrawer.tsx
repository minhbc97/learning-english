'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Loader2, MessageCircleQuestion, SendHorizontal, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { VI_COPY } from '@/copy/vi';
import type { TutorMessageRow } from '@/db/schema';
import { cn } from '@/lib/utils';

interface TutorDrawerProps {
  lessonId: string;
  lessonTitle: string;
  stepLabel: string;
  itemContext?: string;
  initialMessages: TutorMessageRow[];
}

interface TutorApiResponse {
  data?: {
    replyVi: string;
    userMessage: TutorMessageRow;
    assistantMessage: TutorMessageRow;
  };
  error?: {
    code?: string;
    message?: string;
  };
}

export function TutorDrawer({
  lessonId,
  lessonTitle,
  stepLabel,
  itemContext,
  initialMessages,
}: TutorDrawerProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<TutorMessageRow[]>(initialMessages);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [open, messages, sending]);

  async function sendQuestion(rawMessage: string) {
    const trimmed = rawMessage.trim();
    if (!trimmed || sending) return;

    setErrorText(null);
    setSending(true);
    setInput('');

    const optimisticId = `pending-${Date.now()}`;
    const optimisticUser: TutorMessageRow = {
      id: optimisticId,
      userId: 'owner',
      lessonId,
      role: 'user',
      content: trimmed,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, optimisticUser]);

    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          lessonId,
          stepLabel,
          itemContext,
          message: trimmed,
        }),
      });

      const payload = (await response.json().catch(() => null)) as TutorApiResponse | null;
      if (!response.ok || !payload?.data) {
        const message = payload?.error?.message ?? VI_COPY.errors.aiUnavailable;
        setMessages((prev) => prev.filter((item) => item.id !== optimisticId));
        setInput(trimmed);
        setErrorText(message);
        toast.error(message);
        return;
      }

      const { userMessage, assistantMessage } = payload.data;
      setMessages((prev) => [
        ...prev.filter((item) => item.id !== optimisticId),
        userMessage,
        assistantMessage,
      ]);
    } catch {
      setMessages((prev) => prev.filter((item) => item.id !== optimisticId));
      setInput(trimmed);
      setErrorText(VI_COPY.errors.aiUnavailable);
      toast.error(VI_COPY.errors.aiUnavailable);
    } finally {
      setSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendQuestion(input);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          className="fixed bottom-20 right-4 z-40 min-h-11 rounded-full px-4 shadow-sm sm:bottom-6 sm:right-6"
        >
          <MessageCircleQuestion className="size-4" strokeWidth={1.75} aria-hidden="true" />
          <span>{VI_COPY.lesson.askTutor}</span>
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="flex h-[100dvh] w-full max-w-full flex-col gap-0 overflow-x-hidden p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border bg-card px-5 py-4">
          <div className="flex items-center gap-2 pr-6">
            <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-accent-foreground">
              <Sparkles className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <SheetTitle className="font-serif text-lg font-normal tracking-tight text-foreground">
              {VI_COPY.lesson.tutorTitle}
            </SheetTitle>
          </div>
          <SheetDescription className="flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground">
            <span className="truncate">{lessonTitle}</span>
            <Badge variant="secondary" className="rounded-full text-xs font-normal">
              {stepLabel}
            </Badge>
          </SheetDescription>
        </SheetHeader>

        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.length === 0 ? (
            <div className="rounded-xl border border-border bg-secondary/60 p-4 text-sm leading-relaxed text-muted-foreground">
              Bạn đang ở phần <strong className="font-medium text-foreground">{stepLabel}</strong>.
              Chỗ nào chưa rõ cách dùng, phát âm hay nghĩa câu, cứ bấm gợi ý bên dưới hoặc nhắn
              tiếng Việt hỏi mình nhé.
            </div>
          ) : (
            messages.map((message) => {
              const isUser = message.role === 'user';
              return (
                <div
                  key={message.id}
                  className={cn('flex', isUser ? 'justify-end' : 'justify-start')}
                >
                  <div
                    className={cn(
                      'max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap',
                      isUser
                        ? 'bg-secondary text-secondary-foreground'
                        : 'border border-border bg-card text-foreground'
                    )}
                  >
                    {message.content}
                  </div>
                </div>
              );
            })
          )}

          {sending ? (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
                <span>Gia sư đang trả lời...</span>
              </div>
            </div>
          ) : null}
        </div>

        <Separator />

        <div className="space-y-3 bg-card px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <div className="flex flex-wrap gap-1.5">
            {VI_COPY.lesson.tutorQuickPrompts.map((prompt) => (
              <Button
                key={prompt}
                type="button"
                variant="outline"
                size="sm"
                disabled={sending}
                onClick={() => void sendQuestion(prompt)}
                className="h-auto min-h-8 rounded-full px-3 py-1 text-xs font-normal"
              >
                {prompt}
              </Button>
            ))}
          </div>

          {errorText ? (
            <p role="alert" className="text-xs text-destructive">
              {errorText}
            </p>
          ) : null}

          <form onSubmit={handleSubmit} className="flex items-end gap-2">
            <Textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={VI_COPY.lesson.tutorPlaceholder}
              disabled={sending}
              rows={2}
              className="min-h-11 resize-none bg-background text-sm"
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault();
                  void sendQuestion(input);
                }
              }}
            />
            <Button
              type="submit"
              size="icon"
              disabled={sending || !input.trim()}
              aria-label="Gửi câu hỏi"
              className="size-11 shrink-0 rounded-lg"
            >
              {sending ? (
                <Loader2 className="size-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <SendHorizontal className="size-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </Button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
